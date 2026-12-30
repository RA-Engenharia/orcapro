/* =====================================================================
 * familiasincsis.js — AS FAMÍLIAS DE INCÊNDIO QUE FALTAVAM (Fase 3 das folhas nas normas, 29/12/2026)
 *
 * Já existiam: placa S12/S1/S2/E5/S17/E12, luminária de emergência, extintores ABC/BC/água/CO2 (js/familiasinc.js), porta
 * corta-fogo (js/familiasesq.js), abrigo de hidrante e sprinkler do hidro (js/hidfamilias.js). Aqui entram: TODAS as placas da
 * IT 15, extintores de espuma, pó D, classe K e sobre rodas, hidrantes e mangotinho, recalque, hidrante urbano, botoeira, detecção
 * e alarme, balizamento e farol duplo, compartimentação (selo e dâmper), central de GLP e acesso de viatura.
 *
 * COMO: a mesma máquina do mobiliário (geometria "mob", js/mobgeo.js): o gerador desenha com parâmetros. O pictograma da placa é o
 * MESMO desenho da folha e da legenda (js/incsimbolos.js), então planta, legenda e 3D nunca divergem.
 *
 * ⚠ REGRAS (cada uma por um defeito que ela impede):
 *  1. MEDIDA COM FONTE. Medida_fonte diz de onde veio; o que não foi lido sai "PENDENTE: conferir" e a conferência avisa. Nada de
 *     medida "de cabeça" passando por catálogo.
 *  2. PREÇO: composição SINAPI quando existe com preço; senão, o MAIOR preço público lido, marcado como provisório, com a fonte.
 *     Sem preço lido, o tipo sai SEM preço (a planilha diz "sem código"), nunca com número inventado.
 *  3. Simbolo_IT03 = o símbolo do Anexo D da IT 03 que a planta do PSCIP usa. Família nova sem ele some da folha do Bombeiro.
 *  4. Peça de parede: origem no piso, na face da parede (Z = 0), frente em +Z. Peça de teto: origem no piso, Altura_montagem = teto.
 * ES5, IIFE, sem DOM.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var FM = dep("FamiliasMob", "./familiasmob.js"), IS = dep("IncSimbolos", "./incsimbolos.js"), Mob = dep("Mob", "./mobgeo.js");
  if (!FM || !IS || !Mob) return;
  var P = FM.P, DATA = "2026-12-29", PI = Math.PI, IDS = [];
  var PEND = "PENDENTE: conferir";
  var M = { verde: "sinalização verde", vermelho: "sinalização vermelha", amarelo: "sinalização amarela", preto: "sinalização preta", branco: "sinalização branca", foto: "fotoluminescente" };
  var VM = "vermelho", PT = "preto", CR = "metal cromado", BR = "branco", INOX = "aço inox", LAT = "latão", GALV = "aço galvanizado", VID = "vidro", CONC = "concreto", FOFO = "ferro fundido", BORR = "borracha preta";
  /* cor das miniaturas (o 3D usa a tabela do js/bim.js, conferida pelo teste: as duas têm de dizer a mesma cor) */
  var NOVAS = { "sinalização verde": "#003d00", "sinalização vermelha": "#ff0017", "sinalização amarela": "#ffff00", "sinalização preta": "#000000", "sinalização branca": "#ffffff", "fotoluminescente": "#f2f7dc" };
  Object.keys(NOVAS).forEach(function (k) { FM.CORES[k] = NOVAS[k]; });
  [["vermelho", "#b3201f"], ["preto", "#222428"], ["branco", "#f0f0ee"], ["ferro fundido", "#3a3d42"], ["latão", "#c9a24a"], ["aço galvanizado", "#aab0b4"], ["concreto", "#9c9b97"], ["vidro", "#c6dde6"], ["aço inox", "#c6cacf"], ["metal cromado", "#fafbfc"]].forEach(function (c) { if (!FM.CORES[c[0]]) FM.CORES[c[0]] = c[1]; });

  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  /* ------------------------------------------------------------ parâmetros comuns */
  var PRECO = [
    P("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, SEM BDI, só quando o tipo não tem composição SINAPI com preço (provisório = o maior preço público lido)"),
    P("Fonte_preco", "texto", "", "Catálogo e preço", "De onde veio o preço"), P("Data_preco", "texto", "", "Catálogo e preço", "Data da consulta (AAAA-MM-DD)"),
    P("Peca_catalogo", "texto", "", "Catálogo e preço", "Identificador da peça na referência de mercado"), P("Preco_provisorio", "simnao", false, "Catálogo e preço", "Preço provisório: cotar com o fornecedor"),
    P("Motivo_preco", "texto", "", "Catálogo e preço", "Por que o preço é provisório")
  ];
  function comuns(simb) {
    return [P("Simbolo_IT03", "texto", simb || "", "Norma", "Símbolo da peça na planta do PSCIP (CBMMG IT 03, Anexo D)"), P("Medida_fonte", "texto", PEND, "Catálogo e preço", "De onde vieram as medidas (documento, página)"), P("Medida_pendente", "simnao", true, "Catálogo e preço", "Medida ainda não conferida em catálogo"),
      P("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha de onde saíram as medidas (referência: pode ser outro equivalente)"), P("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"), P("Link_ficha", "texto", "", "Catálogo e preço", "Endereço da ficha do fabricante")].concat(PRECO);
  }
  /* AS FICHAS LIDAS (29/12/2026): fabricante, modelo, medida lida e endereço. Peça nova copia daqui; medida que não está em ficha nenhuma sai pendente.
     ⚠ falta = o que a ficha NÃO diz: a peça continua marcada como pendente, com o texto do que falta. */
  var IBR = "https://backend.intelbras.com/sites/default/files/", TAB = IBR + "2025-04/tabela_comparativa_incendio_portugues_2024_1_1.pdf", KD = "https://www.kidde.com/fire-safety/pt/br/";
  var FICHA = {
    dfl: ["Intelbras", "DFL 3100", "190 × 94 × 127 mm, 0,7 kg; alcance de 8 a 100 m", IBR + "2023-04/Datasheet%20DFL%203100.pdf"],
    amb: ["Intelbras", "AMB 3201", "100 × 130 × 56 mm (tabela comparativa de incêndio)", TAB],
    cic: ["Intelbras", "CIC 24L", "240 × 290 × 100 mm, 1,2 kg, 24 laços", IBR + "2019-05/Manual_do_usuario_CIC_24L_%2001-17.pdf"],
    bosch: ["Bosch", "016589", "142 × 108 × 79 mm, 1,75 kg, ângulo de 90°", "https://cdn.commerce.boschsecurity.com/public/documents/016589_Flame_detecto_Data_sheet_ptBR_122932109067.pdf"],
    bla12: ["Intelbras", "BLA 1200", "275 × 260 × 70 mm, 1,26 kg", "https://www.dicomp.com.br/downloads/materiais_apoio/datasheet/17237.pdf"],
    bla22: ["Intelbras", "BLA 2200", "275 × 260 × 70 mm, 1,26 kg", "https://www.dicomp.com.br/downloads/materiais_apoio/datasheet/17237.pdf"],
    lume: ["Intelbras", "Lume 1000", "227 × 252 × 110 mm, 1 kg", "https://www.aecweb.com.br/produto/lume-1000/39461"],
    slim: ["Intelbras", "New Slim LED", "260 × 205 × 31 mm, 24 Vdc, 3 W", "https://www.aecweb.com.br/produto/39456"],
    ipr: ["Intelbras", "IPR 1010, módulo interno", "89,3 × 173,5 × 59 mm, 263 g", "https://backend.intelbras.com/api/product/4801/datasheet"],
    em10: ["Kidde Brasil", "KB-EM10", "Ø 177 × 705 mm, 15,5 kg", KD + "media/Catalogo-Kidde-Final-December-2021_tcm530-65133.pdf"],
    p20: ["Kidde Brasil", "KB-P20BCK95", "Ø 177 × 1.060 mm, 29,7 kg", "folha de dados Kidde 13, P20"],
    p55: ["Kidde Brasil", "KB-P55ABC90", "Ø 360 × 1.350 mm, 167 kg", "folha de dados Kidde 03, P25 e P55"],
    em50: ["Kidde Brasil", "KB-EM50", "Ø 360 × 1.155 mm, 98 kg", "folha de dados Kidde 17, espuma"],
    co25: ["Kidde Brasil", "KB-CO2-25", "Ø 219 × 1.360 mm, 90 kg", "folha de dados Kidde 16, CO2"],
    co10: ["Kidde Brasil", "KB-CO2-10", "Ø 165 × 975 mm", "folha de dados Kidde 16, CO2"],
    c260: ["Amerex", "C260", "482 × 229 × 178 mm, 10,2 kg", "https://amerex-fire.com/upl/downloads/library/kp-marketing-brochure-2021-portuguese.pdf"],
    b570: ["Amerex", "B570", "35 × 13 × 8 pol (889 × 330 × 203 mm), 24 kg", "catálogo Amerex de extintores"],
    casty: ["Metalcasty", "Abrigo para extintor", "75 × 30 × 25 cm", "https://www.aecweb.com.br/produto/abrigo-para-extintor-de-incendio/50037"],
    kcol: ["Kidde Brasil", "Coluna de hidrante, tipo industrial", "tubo 4 pol sch 40, 1 m, 2 saídas a 45°, flange classe 150", KD + "media/coluna%20de%20hidrante_tcm530-65100.pdf"],
    cp670: ["Hilti", "CP 670", "placa de lã de rocha de 50 mm, 160 kg/m³, com pintura ablativa", "https://www.hilti.com.br/content/dam/documents/w2/Manual-selagem-resistente-ao-fogo-PT.pdf"],
    p45: ["Mangels", "P-45 (NBR 8460)", "Ø 373,3 × 1.292 mm, 108 L, tara de 38,2 kg", "https://mangels.com.br/en/cilindros-para-glp/"]
  };
  function fic(k, falta) { return { ficha: FICHA[k], falta: falta || "" }; }
  /* m = fonte da medida: texto, fic(...) ou null (pendente); p = [preço, fonte] ou null; cod = SINAPI com preço */
  function T(id, nome, v, m, p, cod) {
    var q = m && m.ficha; if (q) { v.Fabricante = q[0]; v.Modelo = q[1]; v.Link_ficha = /^https/.test(q[3]) ? q[3] : ""; }
    v.Medida_fonte = q ? (m.falta ? PEND + " " + m.falta + ". " : "") + q[0] + " " + q[1] + ": " + q[2] : (m || PEND); v.Medida_pendente = !m || !!(q && m.falta);
    var t = { id: id, nome: nome, valores: v };
    if (cod) { t.codigo = cod[0]; t.fonte = cod[1]; }
    else if (p) { v.Preco_unitario = p[0]; v.Fonte_preco = "PROVISÓRIO: maior preço público lido, " + p[1]; v.Data_preco = DATA; v.Peca_catalogo = "INC-SIS-" + id.toUpperCase(); v.Preco_provisorio = true; v.Motivo_preco = p[2] || "sem composição SINAPI com preço para esta peça"; }
    return t;
  }
  function fam(o) {
    var f = FM.def({ id: o.id, nome: o.nome, categoria: o.categoria || "equipamento", descricao: o.descricao, semOrigem: true, parametros: o.parametros.concat(comuns(o.simbolo)), tipos: o.tipos, gerar: o.gerar, moveis: o.moveis });
    f.descricao = o.descricao; f.disciplina = "incendio"; f.previa = undefined; delete f.previa;
    f.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: o.quant || o.nome };
    if (o.avisos) f.avisos = o.avisos;
    IDS.push(o.id); return f;
  }
  var ALT = function (nome, v, d) { return P(nome, "comprimento", v, "Restrições", d, "instancia"); };
  var PAREDE = " Origem no piso, na face da parede; a frente aponta para dentro do ambiente.";

  /* ------------------------------------------------------------ PLACA: polígonos chapados, uma camada por cor */
  /* desenha a placa `cod` com a base em y0, largura L e altura H (m), na face z. deitada = no piso (E12) */
  function placa3d(c, cod, L, H, x0, y0, z, o) {
    var z0 = IS.placa(cod), k = z0.forma === "ret" ? H : L, W = z0.forma === "ret" ? z0.prop : 1, kx = L / W; o = o || {};
    if (z0.forma === "ret") k = H;
    IS.partes(cod, o).forEach(function (g) {
      var v = [], f = [], zz = z + 0.0022 + g.camada * 0.0006;
      if (g.camada === 0) {   /* a chapa: 2 mm de espessura, com lateral */
        g.polys.forEach(function (p) { var q = p.map(function (a) { return [x0 + (a[0] - W / 2) * kx, a[1] * k]; }); c.prisma(M[g.cor], 0, 0, 0, q.map(function (a) { return [a[0], -a[1]]; }), 0.002, o.deitada ? { y: 0 } : { rotX: 90, y: 0 }); });
        /* prisma nasce deitado (contorno em x,z, altura em y): girado 90° em X o contorno sobe na parede. A translação vem no grupo do chamador */
        return;
      }
      g.polys.forEach(function (p) {
        var b = v.length / 3; p.forEach(function (a) { var X = x0 + (a[0] - W / 2) * kx, Y = a[1] * k; if (o.deitada) v.push(X, zz, -Y); else v.push(X, Y, zz); });
        Mob.orelha(p).forEach(function (t) { var a = p[t[0]], d = p[t[1]], e = p[t[2]], s = (d[0] - a[0]) * (e[1] - a[1]) - (d[1] - a[1]) * (e[0] - a[0]); if (s >= 0) f.push(b + t[0], b + t[1], b + t[2]); else f.push(b + t[0], b + t[2], b + t[1]); });
      });
      c._add(M[g.cor], v, f, { aberta: true, volume: 0 });
    });
  }
  function noPlano(c, x, y, z, fn) { c.empilhar(x, y, z, 0); try { fn(); } finally { c.desempilhar(); } }

  var USOS = { proibicao: "Proibição", alerta: "Alerta", orientacao: "Orientação e salvamento", equipamento: "Equipamento", mensagem: "Mensagem escrita", continuada: "Rota de fuga continuada", obstaculo: "Obstáculo" };
  function precoPlaca(z) {
    if (z.cod === "M1") return [76.88, "ORSE-SE 05/2026 14022 (placa M1 45 × 45 cm)"];
    if (z.tipo === "proibicao" || z.tipo === "alerta") return [44.89, "AGESUL-MS 06/2026 1401000173 (placa de sinalização); ORSE-SE 13580 R$ 14,50"];
    if (z.solo) return [44.89, "AGESUL-MS 06/2026 1401000173 (placa de sinalização; a pintura de piso não tem composição lida)", "pintura de piso E12 sem composição lida: cotar"];
    return [44.89, "AGESUL-MS 06/2026 1401000173 (placa fotoluminescente); CPOS-SP 08/2026 004078 R$ 37,79"];
  }
  fam({
    id: "inc-placa-it15", nome: "Placa de sinalização de emergência (IT 15 CBMMG, todos os códigos)", simbolo: "",
    descricao: "Placa de sinalização de emergência com o código da IT 15 do CBMMG: proibição P1 a P5, alerta A1 a A7, orientação S1 a S21, equipamento E1 a E16, mensagens M1 a M5, rota continuada C1 a C7 e obstáculo O1 e O2. O tamanho sai da distância de leitura pela Tabela 1 (de 4 a 30 m)." + PAREDE,
    avisos: ["O pictograma é desenho nosso a partir da figura do Anexo B da IT 15; a placa comprada tem de ter o símbolo da instrução.", "M1 e M2: escreva o texto real da edificação no parâmetro Mensagem (linhas separadas por ponto e vírgula)."],
    parametros: [
      P("Codigo_simbolo", "texto", "S2", "Sinalização", "Código da IT 15, Anexo B"), P("Funcao", "texto", "", "Sinalização", "O que a placa diz"), P("Tipo_sinalizacao", "texto", "", "Sinalização", "Grupo da IT 15"),
      P("Distancia_leitura", "numero", 10, "Sinalização", "Distância de leitura em metros: define o tamanho (IT 15, Anexo A, Tabela 1)", "instancia"),
      P("Largura", "comprimento", 0, "Dimensões", "0 = calculada pela distância de leitura"), P("Altura", "comprimento", 0, "Dimensões", "0 = calculada pela distância de leitura"),
      P("Area_minima", "numero", 0, "Norma", "Área mínima pela distância de leitura, em m² (A > L²/2000)"),
      ALT("Altura_base", 1.8, "Do piso à base da placa. IT 15: proibição, alerta e equipamento a 1,80 m; saída logo acima da verga"),
      P("Texto", "texto", "", "Sinalização", "Número do pavimento (S17) ou do extintor (E6)", "instancia"), P("Mensagem", "texto", "", "Sinalização", "Linhas da mensagem escrita (M1 e M2), separadas por ponto e vírgula", "instancia")
    ],
    tipos: IS.placas().map(function (c) {
      var z = IS.placa(c), base = z.solo ? 0 : (z.tipo === "continuada" && c === "C1" ? 0.35 : (c === "M3" || c === "M4" || c === "S19" || c === "S20" ? 1.2 : (z.tipo === "obstaculo" ? 0 : 1.8)));
      return T(c.toLowerCase(), c + " " + z.significado, { Codigo_simbolo: c, Funcao: z.significado, Tipo_sinalizacao: USOS[z.tipo], Altura_base: base }, z.fonte + "; tamanho pela Tabela 1 do Anexo A", precoPlaca(z));
    }),
    quant: "Placa de sinalização de emergência",
    gerar: function (c, v) {
      var cod = String(v.Codigo_simbolo || "").toUpperCase(), z = IS.placa(cod); if (!z) throw new Error("código \"" + v.Codigo_simbolo + "\" não existe na IT 15");
      var d = IS.dimPlaca(cod, num(v.Distancia_leitura, 10)); if (d.erro) throw new Error(d.erro);
      var L = num(v.Largura, 0) || d.larg / 1000, H = num(v.Altura, 0) || d.alt / 1000;
      if (L < d.larg / 1000 - 1e-6 || H < d.alt / 1000 - 1e-6) { c.avisos = ["placa " + cod + " menor que o mínimo da IT 15 para " + d.distancia + " m (" + d.larg + " × " + d.alt + " mm)"]; }
      v.Largura = L; v.Altura = H; v.Area_minima = Math.max(4, num(v.Distancia_leitura, 10)); v.Area_minima = v.Area_minima * v.Area_minima / 2000;
      var o = { texto: v.Texto || null, linhas: v.Mensagem ? String(v.Mensagem).toUpperCase().split(";").map(function (s) { return s.trim(); }).filter(Boolean) : null, deitada: !!z.solo };
      noPlano(c, 0, z.solo ? 0 : num(v.Altura_base, 1.8), z.solo ? L / 2 + 0.05 : 0, function () { placa3d(c, cod, L, H, 0, 0, 0, o); });
      if (z.solo) c._soloE12 = true;
    }
  });

  /* ------------------------------------------------------------ EXTINTORES */
  /* letra que acompanha a curva do cilindro (rótulo): x vira arco, então não atravessa nem descola da chapa */
  function escritaCil(c, mat, t, x0, y0, z0, r, h, larg) {
    var v = [], f = []; IS.tracosTexto(0, 0, h, t, larg).forEach(function (q) { IS.pontos(q).forEach(function (p) { var b = v.length / 3, j; p.forEach(function (a) { var g = a[0] / r; v.push(x0 + Math.sin(g) * r, y0 + a[1], z0 + Math.cos(g) * r); }); for (j = 1; j + 1 < p.length; j++) { var s = (p[j][0] - p[0][0]) * (p[j + 1][1] - p[0][1]) - (p[j][1] - p[0][1]) * (p[j + 1][0] - p[0][0]); if (s >= 0) f.push(b, b + j, b + j + 1); else f.push(b, b + j + 1, b + j); } }); });
    c._add(mat, v, f, { aberta: true, volume: 0 });
  }
  function garrafa(c, mat, x, y, z, D, H, rot) {
    var r = D / 2, perf = [[r * 0.62, 0], [r * 0.92, H * 0.012], [r, H * 0.05], [r, H * 0.72]], k, hc = Math.min(H * 0.15, r * 1.1);
    for (k = 1; k <= 8; k++) { var a = k / 8 * PI / 2 * 0.86; perf.push([r * (0.12 + 0.88 * Math.cos(a)), H * 0.72 + hc * Math.sin(a)]); }   /* calota */
    var yt = H * 0.72 + hc * Math.sin(PI / 2 * 0.86), hv = H - yt, rg = Math.min(0.02, r * 0.3); c.torno(mat, x, y, z, perf, { seg: 36 });
    c.torno(BR, x, y + H * 0.26, z, [[r + 0.0006, 0], [r + 0.0006, H * 0.34]], { seg: 36, aberto: true });   /* rótulo */
    if (rot) { var rr = r + 0.0014; escritaCil(c, "sinalização vermelha", "EXTINTOR", x, y + H * 0.545, z, rr, H * 0.028, r * 1.5); escritaCil(c, PT, rot[0], x, y + H * 0.5, z, rr, H * 0.018, r * 1.7); escritaCil(c, PT, rot[1], x, y + H * 0.46, z, rr, H * 0.024, r * 1.2);
      var L = String(rot[2] || "").split(""), px = r * 0.62; L.forEach(function (q, n) { var X = (n - (L.length - 1) / 2) * px; IS.tracosTexto(0, 0, H * 0.05, q, px * 0.8).length && escritaCil2(q, X); }); }
    function escritaCil2(q, X) { var g = X / rr; c.grupo(x + Math.sin(g) * 0, 0, z + Math.cos(g) * 0, g * 180 / PI, function (w) { escritaCil(w, "sinalização vermelha", q, 0, y + H * 0.33, 0, rr, H * 0.06, px); }); }
    c.cil(LAT, x, y + yt - 0.004, z, rg, hv * 0.55, { seg: 18 }); c.caixaR(LAT, x, y + yt + hv * 0.42, z, rg * 1.7, hv * 0.2, rg * 2.4, 0.003);
    c.caixa(PT, x, y + yt + hv * 0.82, z + r * 0.35, 0.024, 0.008, Math.min(0.13, D * 0.75), { rotX: -9 }); c.caixa(PT, x, y + yt + hv * 0.56, z + r * 0.35, 0.022, 0.008, Math.min(0.12, D * 0.7), { rotX: 4 }); c.cil(CR, x, y + yt + hv * 0.56, z + 0.004, 0.0025, hv * 0.3, { seg: 8 });
    c.cilH(CR, x + rg + 0.012, y + yt + hv * 0.45, z, 0.015, 0.016, "x", { seg: 20 }); c.cilH("sinalização verde", x + rg + 0.0205, y + yt + hv * 0.45, z, 0.011, 0.001, "x", { seg: 18 });   /* manômetro */
    return y + yt + hv * 0.45;
  }
  /* mangueira de verdade: sai da válvula, faz a curva por cima do ombro e desce até o esguicho preso na lateral. */
  function mangueira(c, x0, z0, yv, y0, r, bico, R) { var p = [[x0 - 0.01, yv, z0], [x0 - 0.05, yv + 0.012, z0], [x0 - R * 0.95 - 0.01, yv - 0.05, z0 + R * 0.12], [x0 - R - r - 0.006, yv - 0.16, z0 + R * 0.2], [x0 - R - r - 0.006, y0 + 0.09, z0 + R * 0.2]]; Mob.tubo(c, BORR, p, r, { seg: 12, suave: 8 }); c.cil(PT, x0 - R - r - 0.006, y0, z0 + R * 0.2, bico, 0.1, { r2: r * 1.15, seg: 18 }); }
  fam({
    id: "inc-extintor-esp", nome: "Extintor especial e sobre rodas (IT 16 CBMMG)", simbolo: "ext-espuma",
    descricao: "Extintores que não estavam na biblioteca: espuma mecânica, pó classe D, classe K e os modelos sobre rodas. O de parede tem a alça na Altura_alca (IT 16 5.2.2.2: no máximo 1,60 m; base a pelo menos 0,20 m do piso)." + PAREDE,
    parametros: [P("Agente", "texto", "Espuma mecânica", "Extintor", "Agente extintor"), P("Carga", "texto", "10 L", "Extintor", "Carga nominal"), P("Capacidade_extintora", "texto", PEND, "Extintor", "Capacidade extintora do rótulo"), P("Classe", "texto", "AB", "Extintor", "Classes de fogo"), P("Peso_total", "texto", "", "Extintor", "Peso do extintor carregado, da ficha"),
      P("Sobre_rodas", "simnao", false, "Extintor", "Modelo sobre rodas (carreta)"), P("Diametro", "comprimento", 0.18, "Dimensões", "Diâmetro do cilindro"), P("Altura_total", "comprimento", 0.6, "Dimensões", "Altura total com a válvula"), P("Cor_corpo", "material", VM, "Materiais", "Pintura do cilindro"),
      ALT("Altura_alca", 1.5, "Do piso à alça de manuseio (IT 16 5.2.2.2: no máximo 1,60 m; 1,50 m é critério RA)"), P("Base", "comprimento", 0, "Norma", "Do piso à parte de baixo do extintor")],
    tipos: [
      T("espuma10", "Espuma mecânica 10 L", { Agente: "Espuma mecânica", Carga: "10 L", Classe: "AB", Capacidade_extintora: "2-A:10-B", Peso_total: "15,5 kg", Diametro: 0.177, Altura_total: 0.705, Simbolo_IT03: "ext-espuma" }, fic("em10"), null),
      T("po-d", "Pó classe D 13,6 kg (30 lb)", { Agente: "Pó D (cloreto de sódio)", Carga: "13,6 kg", Classe: "D", Peso_total: "24 kg", Diametro: 0.203, Altura_total: 0.889, Cor_corpo: "sinalização amarela", Simbolo_IT03: "ext-d" }, fic("b570"), null),
      T("classe-k", "Classe K 6 L (cozinha industrial)", { Agente: "Classe K (acetato de potássio)", Carga: "6 L", Classe: "K", Peso_total: "10,2 kg", Diametro: 0.178, Altura_total: 0.482, Cor_corpo: INOX, Simbolo_IT03: "ext-k" }, fic("c260"), [2430.09, "CPOS-SP 08/2026 155950 (extintor classe K 6 L)"]),
      T("rodas-pqs20", "Sobre rodas, pó BC 20 kg", { Agente: "Pó BC", Carga: "20 kg", Classe: "BC", Capacidade_extintora: "30-B:C", Peso_total: "29,7 kg", Sobre_rodas: true, Diametro: 0.177, Altura_total: 1.06, Simbolo_IT03: "rod-bc" }, fic("p20"), [2447.21, "ORSE-SE 05/2026 08752 (extintor PQS 20 kg sobre rodas)"]),
      T("rodas-abc55", "Sobre rodas, pó ABC 55 kg", { Agente: "Pó ABC", Carga: "55 kg", Classe: "ABC", Capacidade_extintora: "30-A:160-B:C", Peso_total: "167 kg", Sobre_rodas: true, Diametro: 0.36, Altura_total: 1.35, Simbolo_IT03: "rod-abc" }, fic("p55"), null),
      T("rodas-agua75", "Sobre rodas, água 75 L", { Agente: "Água", Carga: "75 L", Classe: "A", Sobre_rodas: true, Diametro: 0.38, Altura_total: 1.2, Simbolo_IT03: "rod-agua" }, null, null),
      T("rodas-espuma50", "Sobre rodas, espuma 50 L", { Agente: "Espuma mecânica", Carga: "50 L", Classe: "AB", Capacidade_extintora: "6-A:80-B", Peso_total: "98 kg", Sobre_rodas: true, Diametro: 0.36, Altura_total: 1.155, Simbolo_IT03: "rod-espuma" }, fic("em50"), null),
      T("rodas-co2-10", "Sobre rodas, CO2 10 kg", { Agente: "CO2", Carga: "10 kg", Classe: "BC", Capacidade_extintora: "5-B:C", Sobre_rodas: true, Diametro: 0.165, Altura_total: 0.975, Simbolo_IT03: "rod-co2" }, fic("co10"), null),
      T("rodas-co2", "Sobre rodas, CO2 25 kg", { Agente: "CO2", Carga: "25 kg", Classe: "BC", Capacidade_extintora: "10-B:C", Peso_total: "90 kg", Sobre_rodas: true, Diametro: 0.219, Altura_total: 1.36, Simbolo_IT03: "rod-co2" }, fic("co25"), null)
    ],
    quant: "Extintor de incêndio",
    gerar: function (c, v) {
      var D = num(v.Diametro, 0.18), H = num(v.Altura_total, 0.6), mat = v.Cor_corpo || VM, r = D / 2;
      var rot = [String(v.Agente || "").replace(/ \(.*/, "").toUpperCase(), String(v.Carga || "").toUpperCase(), String(v.Classe || "")];
      if (!v.Sobre_rodas) {
        var B = num(v.Altura_alca, 1.5) - H, z = r + 0.02; v.Base = B; if (B < 0.2 - 1e-6) c.avisos = ["a base do extintor fica a " + B.toFixed(2).replace(".", ",") + " m do piso (IT 16 5.2.2.2: no mínimo 0,20 m)"];
        c.caixa(PT, 0, B + H * 0.55, 0.003, 0.06, 0.2, 0.006); c.torno(PT, 0, B + H * 0.6, z, [[r + 0.003, 0], [r + 0.003, 0.03]], { seg: 28, aberto: true });
        var yv = garrafa(c, mat, 0, B, z, D, H, rot); mangueira(c, 0, z, yv, B + H * 0.2, 0.0085, v.Classe === "K" ? 0.022 : 0.0135, r); return;
      }
      /* CARRETA: Altura_total é a alça de empurrar (a medida da ficha); o cilindro fica apoiado na base entre as rodas */
      var R = Math.max(0.1, D * 0.4), zc = R + 0.12, yb = R * 0.62, Hc = H * 0.93 - yb, zt = zc - r - 0.022; v.Base = 0;
      var y2 = garrafa(c, mat, 0, yb, zc, D, Hc, rot);
      [-1, 1].forEach(function (s) {
        Mob.anel(c, BORR, s * (r + 0.05), R, zc - r * 0.5, R - 0.022, 0.022, 32, 12); c.cilH(GALV, s * (r + 0.05), R, zc - r * 0.5, R - 0.03, 0.022, "x", { seg: 26 }); c.cilH(PT, s * (r + 0.05), R, zc - r * 0.5, R * 0.24, 0.05, "x", { seg: 18 });
      });
      Mob.tubo(c, VM, [[-r * 0.72, yb * 0.8, zt], [-r * 0.72, H - 0.06, zt], [-r * 0.72 + 0.012, H - 0.026, zt], [-r * 0.72 + 0.045, H - 0.014, zt], [r * 0.72 - 0.045, H - 0.014, zt], [r * 0.72 - 0.012, H - 0.026, zt], [r * 0.72, H - 0.06, zt], [r * 0.72, yb * 0.8, zt]], 0.014, { seg: 14 });
      c.cilH(PT, 0, H - 0.014, zt, 0.0165, Math.max(0.05, r * 1.44 - 0.11), "x", { seg: 14 }); c.cilH(GALV, 0, R, zc - r * 0.5, 0.012, D + 0.1, "x", { seg: 12 });
      [0.19, 0.66].forEach(function (k) { c.torno(PT, 0, yb + Hc * k, zc, [[r + 0.003, 0], [r + 0.003, 0.028]], { seg: 36, aberto: true }); [-1, 1].forEach(function (s) { c.caixa(PT, s * r * 0.72, yb + Hc * k, (zt + zc - r * 0.6) / 2, 0.02, 0.028, Math.abs(zc - r * 0.6 - zt)); }); });
      c.caixa(VM, 0, yb - 0.012, zc, D * 0.86, 0.012, D * 0.86); Mob.tubo(c, VM, [[-r * 0.6, yb - 0.01, zc + r * 0.5], [-r * 0.6, 0.012, zc + r * 0.7], [r * 0.6, 0.012, zc + r * 0.7], [r * 0.6, yb - 0.01, zc + r * 0.5]], 0.0115, { seg: 12 });
      /* mangueira enrolada no gancho, ligada à válvula e ao esguicho */
      var xm = -r - 0.05, ym = yb + Hc * 0.46, P1 = [[-0.01, y2, zc], [-0.06, y2 + 0.01, zc], [xm - 0.01, y2 - 0.09, zc + 0.02]], n, g, Rm = Math.min(0.13, Hc * 0.16); for (n = 0; n <= 72; n++) { g = PI / 2 + n / 24 * 2 * PI; P1.push([xm - 0.024 * (n / 72) * 2 + 0.02, ym + Math.sin(g) * Rm * 1.5, zc + Math.cos(g) * Rm]); } P1.push([xm - 0.03, ym - Rm * 0.4, zc + Rm * 1.1]);
      Mob.tubo(c, BORR, P1, 0.0105, { seg: 10, suave: 2 }); c.cil(PT, xm - 0.03, ym - Rm * 0.4 - 0.2, zc + Rm * 1.1, v.Agente === "CO2" ? 0.036 : 0.017, 0.2, { r2: 0.012, seg: 18 }); c.caixa(PT, -r - 0.012, ym + Rm * 1.5 - 0.024, zc, 0.075, 0.012, 0.02);
    }
  });
  fam({
    id: "inc-extintor-apoio", nome: "Suporte de piso e abrigo de extintor", simbolo: "",
    descricao: "Suporte tripé de piso ou abrigo de embutir e de sobrepor para extintor portátil. O extintor é outra família e entra na mesma posição." + PAREDE,
    parametros: [P("Modelo_apoio", "texto", "suporte", "Construção", "suporte ou abrigo"), P("Largura", "comprimento", 0.3, "Dimensões"), P("Altura", "comprimento", 0.7, "Dimensões"), P("Profundidade", "comprimento", 0.25, "Dimensões"), ALT("Altura_base", 0.7, "Do piso à base do abrigo")],
    tipos: [T("suporte", "Suporte de piso (tripé)", { Modelo_apoio: "suporte", Largura: 0.3, Altura: 0.62, Profundidade: 0.3 }, null, null), T("abrigo", "Abrigo com visor, 30 × 75 × 25 cm", { Modelo_apoio: "abrigo", Largura: 0.3, Altura: 0.75, Profundidade: 0.25 }, fic("casty"), null)],
    moveis: true, quant: "Suporte ou abrigo de extintor",
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade;
      if (v.Modelo_apoio !== "abrigo") {
        var z = D / 2 + 0.02; c.cil(VM, 0, 0.1, z, 0.011, H - 0.1, { seg: 12 }); c.torno(VM, 0, 0.08, z, [[0.1, 0], [0.105, 0.006], [0.1, 0.012]], { seg: 24 });
        [90, 210, 330].forEach(function (g) { var a = g * PI / 180; c.grupo(0, 0, z, g, function (q) { q.caixa(VM, 0.075, 0.03, 0, 0.16, 0.012, 0.018, { rotZ: -28 }); q.cil(PT, 0.15, 0, 0, 0.012, 0.012, { seg: 12 }); }); return a; });
        c.caixa(VM, 0, H, z, 0.05, 0.03, 0.012); return;
      }
      caixaAbrigo(c, L, H, D, num(v.Altura_base, 0.7), 0);
    }
  });

  /* ------------------------------------------------------------ ABRIGO (caixa de chapa com porta de vidro que abre) */
  function caixaAbrigo(c, L, H, D, y0, z0) {
    var e = 0.012;
    c.caixa(VM, 0, y0, z0 + e / 2, L, H, e); c.caixa(VM, 0, y0, z0 + D / 2, L, e, D); c.caixa(VM, 0, y0 + H - e, z0 + D / 2, L, e, D);
    [-1, 1].forEach(function (s) { c.caixa(VM, s * (L / 2 - e / 2), y0 + e, z0 + D / 2, e, H - 2 * e, D); });
    /* moldura frontal */
    [-1, 1].forEach(function (s) { c.caixa(VM, s * (L / 2 - 0.01), y0, z0 + D, 0.035, H, 0.006); }); c.caixa(VM, 0, y0, z0 + D, L, 0.03, 0.006); c.caixa(VM, 0, y0 + H - 0.03, z0 + D, L, 0.03, 0.006);
    c.parte("porta", { nome: "Porta do abrigo", tipo: "giro", eixo: [-L / 2 + 0.02, y0, z0 + D + 0.004], dir: [0, 1, 0], angulo: 110, sentido: -1 }, function (q) {
      var Lp = L - 0.04, Hp = H - 0.04, m = Math.min(0.09, Lp * 0.16), zp = z0 + D + 0.011, yp = y0 + 0.02;
      [-1, 1].forEach(function (s) { q.caixa(VM, s * (Lp / 2 - m / 2), yp, zp, m, Hp, 0.012); }); q.caixa(VM, 0, yp, zp, Lp - 2 * m, Hp * 0.3, 0.012); q.caixa(VM, 0, yp + Hp - m, zp, Lp - 2 * m, m, 0.012);
      q.caixa(VID, 0, yp + Hp * 0.3, zp, Lp - 2 * m, Hp * 0.7 - m, 0.004);
      var i, nV = 5; for (i = 0; i < nV; i++) q.caixa(PT, 0, yp + Hp * 0.07 + i * Hp * 0.036, zp + 0.0065, Lp * 0.42, 0.008, 0.001);
      q.cilH(CR, Lp / 2 - m / 2, yp + Hp * 0.5, zp + 0.012, 0.012, 0.018, "z", { seg: 16 });
      var tr = IS.tracosTexto(0, 0, 0.055, "INCÊNDIO", Lp - 2 * m - 0.04), v = [], f = [];
      tr.forEach(function (t) { IS.pontos(t).forEach(function (p) { var b = v.length / 3; p.forEach(function (a) { v.push(a[0], yp + Hp * 0.58 + a[1], zp + 0.0028); }); for (var j = 1; j + 1 < p.length; j++) { var s = (p[j][0] - p[0][0]) * (p[j + 1][1] - p[0][1]) - (p[j][1] - p[0][1]) * (p[j + 1][0] - p[0][0]); if (s >= 0) f.push(b, b + j, b + j + 1); else f.push(b, b + j + 1, b + j); } }); });
      q._add(VM, v, f, { aberta: true, volume: 0 });
    });
  }
  function toroide(c, mat, x, y, z, R, r, seg) {   /* anel em pé (plano xy) para mangueira aduchada */
    var v = [], f = [], i, j, S = seg || 28, K = 8;
    for (i = 0; i < S; i++) for (j = 0; j < K; j++) { var a = i / S * 2 * PI, b = j / K * 2 * PI, q = R + r * Math.cos(b); v.push(q * Math.cos(a), q * Math.sin(a), r * Math.sin(b)); }
    for (i = 0; i < S; i++) for (j = 0; j < K; j++) { var i2 = (i + 1) % S, j2 = (j + 1) % K, A = i * K + j, B = i2 * K + j, C2 = i2 * K + j2, D2 = i * K + j2; f.push(A, B, C2, A, C2, D2); }
    c._add(mat, v, f, { x: x, y: y, z: z });
  }
  function valvulaAngular(c, x, y, z) {   /* registro angular 45° com adaptador storz */
    c.cilH(LAT, x, y, z - 0.03, 0.032, 0.09, "z", { seg: 18 }); c.elipsoide(LAT, x, y, z + 0.02, 0.045, 0.045, 0.045, { seg: 18 });
    c.cil(LAT, x, y + 0.03, z + 0.02, 0.02, 0.05, { seg: 14 }); c.torno(VM, x, y + 0.08, z + 0.02, [[0.012, 0], [0.05, 0.002], [0.05, 0.014], [0.012, 0.016]], { seg: 20 });
    c.cil(LAT, x, y - 0.1, z + 0.045, 0.036, 0.075, { seg: 18 }); c.torno(LAT, x, y - 0.115, z + 0.045, [[0.044, 0], [0.047, 0.004], [0.047, 0.018], [0.036, 0.022]], { seg: 18 });
  }
  /* parafusos em volta de um flange: n, círculo de raio rc, no plano do eixo (y = flange deitado; z = flange em pé) */
  function parafusos(c, mat, x, y, z, n, rc, r, h, eixo) { for (var i = 0; i < n; i++) { var a = (i + 0.5) / n * 2 * PI; if (eixo === "z") c.cilH(mat, x + Math.cos(a) * rc, y + Math.sin(a) * rc, z, r, h, "z", { seg: 6 }); else c.cil(mat, x + Math.cos(a) * rc, y, z + Math.sin(a) * rc, r, h, { seg: 6 }); } }
  /* registro globo angular 45° DN 63 com volante, adaptador de engate rápido e tampão com corrente. Entrada em (x, y, z) pela direção dx; a boca sai para CIMA a 45° em +Z */
  function registro45(c, x, y, z, baixo) {
    var sy = baixo ? -1 : 1, gx = baixo ? 135 : 45;   /* recalque: boca para cima; coluna: boca para baixo */
    c.elipsoide(LAT, x, y, z, 0.056, 0.056, 0.056, { seg: 20 });
    c.empilhar(x, y, z, 0);
    try {
      c.cil(LAT, 0, 0, 0, 0.040, 0.115, { seg: 22, rotX: gx });                                                              /* boca a 45° */
      [[0.095, 0.05, 0.016], [0.118, 0.054, 0.012]].forEach(function (q) { var k = q[0] * Math.SQRT1_2; c.cil(q[0] > 0.1 ? CR : LAT, 0, sy * k, k, q[1], q[2], { seg: 24, rotX: gx }); });
      [-1, 1].forEach(function (s) { var k = 0.128 * Math.SQRT1_2; c.caixa(CR, s * 0.052, sy * k - 0.006, k, 0.022, 0.014, 0.02); });   /* orelhas do engate */
      c.cil(LAT, 0, 0.03, -0.012, 0.024, 0.075, { seg: 16, rotX: -35 }); var hy = 0.13, hz = -0.082;                          /* haste e castelo */
      c.cil(LAT, 0, 0.085, -0.05, 0.009, 0.05, { seg: 10, rotX: -35 });
      c.empilhar(0, hy, hz, 0); try { c.torno(VM, 0, 0, 0, [[0.05, -0.006], [0.058, 0], [0.05, 0.006], [0.044, 0], [0.05, -0.006]], { seg: 28, rotX: -35 }); [0, 60, 120].forEach(function (g) { c.caixa(VM, 0, -0.004, 0, 0.1, 0.008, 0.01, { rotY: g, rotX: 0, rotZ: 0 }); }); } finally { c.desempilhar(); }
    } finally { c.desempilhar(); }
  }
  fam({
    id: "inc-hidrante", nome: "Hidrante e mangotinho em abrigo (IT 17 CBMMG)", simbolo: "hid-simples", moveis: true,
    descricao: "Abrigo de hidrante simples ou duplo e de mangotinho, de sobrepor ou de embutir, com registro angular, mangueira e esguicho. O dimensionamento da rede é do módulo de incêndio do hidrossanitário." + PAREDE,
    avisos: ["Abrigo de embutir: abra o nicho na parede; a caixa entra " + "na espessura informada em Embutir."],
    parametros: [P("Sistema", "texto", "Hidrante simples", "Hidrante", "Hidrante simples, hidrante duplo ou mangotinho"), P("Saidas", "inteiro", 1, "Hidrante", "Número de saídas (registros)"), P("Mangotinho", "simnao", false, "Hidrante", "Carretel com mangueira semirrígida"), P("Mangueira", "texto", "38 mm", "Hidrante", "Diâmetro da mangueira"),
      P("Largura", "comprimento", 0.6, "Dimensões"), P("Altura", "comprimento", 0.9, "Dimensões"), P("Profundidade", "comprimento", 0.17, "Dimensões"), P("Embutir", "comprimento", 0, "Dimensões", "Quanto da caixa entra na parede (0 = sobrepor)"), ALT("Altura_base", 0.7, "Do piso à base do abrigo; o registro fica entre 1,0 e 1,5 m (conferir na IT 17)")],
    tipos: [
      T("simples-90x60", "Simples, abrigo 90 × 60 × 17 cm", { Largura: 0.6, Altura: 0.9, Simbolo_IT03: "hid-simples" }, "SINAPI 06/2026, descrição da composição 96765 (abrigo 90 × 60 × 17 cm)", null, ["96765", "SINAPI 06/2026 96765"]),
      T("simples-75x45", "Simples, abrigo 75 × 45 × 17 cm", { Largura: 0.45, Altura: 0.75, Altura_base: 0.8, Simbolo_IT03: "hid-simples" }, "SINAPI 06/2026, descrição da composição 101912 (abrigo 75 × 45 × 17 cm)", null, ["101912", "SINAPI 06/2026 101912"]),
      T("simples-90x60-emb", "Simples de embutir, 90 × 60 × 17 cm", { Largura: 0.6, Altura: 0.9, Embutir: 0.15, Simbolo_IT03: "hid-simples" }, "SINAPI 06/2026, descrição da composição 96765 (abrigo 90 × 60 × 17 cm)", null, ["96765", "SINAPI 06/2026 96765"]),
      T("duplo-90x80", "Duplo, abrigo 90 × 80 × 17 cm", { Sistema: "Hidrante duplo", Saidas: 2, Largura: 0.8, Altura: 0.9, Mangueira: "38 mm (2 lances) e 63 mm", Simbolo_IT03: "hid-duplo" }, "IOPES-ES 05/2026, descrição do 160671 (abrigo 80 × 90 cm)", [2209.30, "IOPES-ES 05/2026 160671 (abrigo de hidrante 80 × 90 cm)"]),
      T("mangotinho", "Mangotinho com carretel", { Sistema: "Mangotinho", Mangotinho: true, Mangueira: "25 mm semirrígida, 30 m", Largura: 0.75, Altura: 0.75, Profundidade: 0.25, Altura_base: 0.75, Simbolo_IT03: "mangotinho" }, null, null)
    ],
    quant: "Abrigo de hidrante ou mangotinho",
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, y0 = num(v.Altura_base, 0.7), z0 = -Math.min(num(v.Embutir, 0), D - 0.01), nS = Math.max(1, Math.round(num(v.Saidas, 1))), i, k;
      caixaAbrigo(c, L, H, D, y0, z0);
      if (v.Mangotinho) {
        var Rc = Math.min(L, H) * 0.4, yc = y0 + H * 0.52, zc = z0 + D * 0.5;
        c.cilH(VM, 0, yc, zc - D * 0.28, Rc, 0.006, "z", { seg: 32 }); toroide(c, VM, 0, yc, zc + D * 0.28, Rc, 0.008, 32); toroide(c, VM, 0, yc, zc + D * 0.28, 0.06, 0.006, 20);
        [0, 60, 120].forEach(function (g) { c.cilH(VM, 0, yc, zc + D * 0.28, 0.006, 2 * Rc, "x", { seg: 8, rotZ: g }); });   /* disco da frente aberto: a mangueira aparece */
        c.cilH(GALV, 0, yc, zc, 0.03, D * 0.8, "z", { seg: 16 });
        for (i = 0; i < 3; i++) for (k = 0; k < 3; k++) toroide(c, BORR, 0, yc, zc + (i - 1) * 0.036, Rc * 0.55 + k * 0.034, 0.0165, 30);
        c.cil(PT, L * 0.3, y0 + 0.03, zc + D * 0.32, 0.016, 0.18, { r2: 0.012, seg: 14 }); return;
      }
      for (i = 0; i < nS; i++) {
        var x = nS === 1 ? -L * 0.26 : (i ? 1 : -1) * L * 0.3; valvulaAngular(c, x, y0 + H * 0.8, z0 + 0.075);
      }
      var xm = nS === 1 ? L * 0.12 : 0, ym = y0 + H * 0.32, R0 = Math.min(L * 0.27, H * 0.24);
      for (k = 0; k < 7; k++) toroide(c, "sinalização branca", xm, ym, z0 + D * 0.45, R0 * (0.28 + k * 0.12), R0 * 0.056, 30);   /* mangueira aduchada */
      c.cil(LAT, nS === 1 ? L * 0.34 : 0, y0 + H * 0.62, z0 + 0.05, 0.03, 0.05, { seg: 16 }); c.cil(LAT, nS === 1 ? L * 0.34 : 0, y0 + H * 0.67, z0 + 0.05, 0.026, 0.14, { r2: 0.012, seg: 16 });   /* esguicho */
    }
  });
  fam({
    id: "inc-recalque", nome: "Registro de recalque no passeio (IT 17 CBMMG)", simbolo: "recalque-ret",
    descricao: "Caixa de recalque enterrada no passeio, com tampa articulada de ferro fundido escrita INCÊNDIO, fundo de brita que drena, registro globo angular de 45° DN 63 e adaptador com tampão para o caminhão do Bombeiro. Fica a pelo menos 0,50 m da guia (IT 17, 5.3.4). Origem no nível do passeio, no centro da caixa.",
    moveis: true,
    parametros: [P("Largura", "comprimento", 0.4, "Dimensões", "IT 17 5.3.4: tampa de 0,40 × 0,60 m"), P("Comprimento", "comprimento", 0.6, "Dimensões"), P("Profundidade", "comprimento", 0.4, "Dimensões", "Do passeio à brita do fundo"), P("Profundidade_introducao", "comprimento", 0.13, "Norma", "Da tampa à boca do engate (IT 17 5.3.4: no máximo 0,15 m)", "instancia"), P("Diametro_registro", "texto", "DN 63, 45°, classe 300", "Hidrante", "Registro globo angular"), P("Retencao", "simnao", true, "Hidrante", "Com válvula de retenção na chegada")],
    tipos: [T("com-retencao", "Com válvula de retenção", { Retencao: true, Simbolo_IT03: "recalque-ret" }, "CBMMG IT 17 (4ª edição), item 5.3.4: tampa de 0,40 × 0,60 m, boca a até 0,15 m de profundidade, registro angular de 45° DN 63", [964.54, "IOPES-ES 05/2026 160625 (hidrante de recalque no passeio)"]), T("sem-retencao", "Sem válvula de retenção", { Retencao: false, Simbolo_IT03: "recalque" }, "CBMMG IT 17 (4ª edição), item 5.3.4: tampa de 0,40 × 0,60 m, boca a até 0,15 m de profundidade, registro angular de 45° DN 63", [964.54, "IOPES-ES 05/2026 160625 (hidrante de recalque no passeio)"])],
    gerar: function (c, v) {
      var L = v.Comprimento, W = v.Largura, D = v.Profundidade, e = 0.1, VT = "sinalização vermelha", pi = num(v.Profundidade_introducao, 0.13), i;
      if (pi > 0.15 + 1e-6) c.avisos = ["boca do recalque a " + pi.toFixed(2).replace(".", ",") + " m de profundidade (IT 17 5.3.4: no máximo 0,15 m)"];
      [-1, 1].forEach(function (s) { c.caixa(CONC, s * (L / 2 + e / 2), -D - 0.05, 0, e, D + 0.05 - 0.004, W + 2 * e); c.caixa(CONC, 0, -D - 0.05, s * (W / 2 + e / 2), L, D + 0.05 - 0.004, e); });
      c.caixa("seixo", 0, -D - 0.05, 0, L, 0.05, W); for (i = 0; i < 46; i++) c.elipsoide("seixo", ((i * 37) % 97 / 97 - 0.5) * (L - 0.05), -D + 0.002, ((i * 61) % 89 / 89 - 0.5) * (W - 0.05), 0.02 + (i % 3) * 0.004, 0.012, 0.018, { seg: 7, rotY: i * 40 });
      /* quadro de ferro fundido da tampa */
      [-1, 1].forEach(function (s) { c.caixa(FOFO, s * (L / 2 + 0.018), -0.03, 0, 0.036, 0.032, W + 0.072); c.caixa(FOFO, 0, -0.03, s * (W / 2 + 0.018), L, 0.032, 0.036); });
      /* tubo que chega, retenção, registro com a boca a 45° */
      var yB = -pi - 0.095, xr = L * 0.12; c.cilH(VT, -L / 2 - e - 0.06 + (xr + L / 2 + e) / 2, yB, 0, 0.0375, xr + L / 2 + e, "x", { seg: 22 });
      if (v.Retencao) { c.torno(FOFO, -L * 0.26, yB, 0, [[0.045, -0.06], [0.058, -0.045], [0.058, 0.045], [0.045, 0.06]], { seg: 24, rotZ: 90 }); [-1, 1].forEach(function (s) { c.cilH(FOFO, -L * 0.26 + s * 0.062, yB, 0, 0.066, 0.016, "x", { seg: 24 }); }); c.cil(FOFO, -L * 0.26, yB + 0.045, 0, 0.034, 0.03, { seg: 18 }); parafusos(c, GALV, -L * 0.26, yB + 0.073, 0, 6, 0.026, 0.005, 0.008); }
      registro45(c, xr, yB, 0);
      /* tampa articulada: abre para fora, presa no lado de trás */
      c.parte("tampa", { nome: "Tampa do recalque", tipo: "giro", eixo: [0, 0, -W / 2], dir: [1, 0, 0], angulo: 100, sentido: -1 }, function (q) {
        q.caixa(VT, 0, -0.018, 0, L - 0.006, 0.02, W - 0.006); var k, m; for (k = 0; k < 9; k++) for (m = 0; m < 2; m++) q.caixa(VT, (k - 4) * L * 0.1, 0.002, -W * 0.33 + m * W * 0.13 + (k % 2) * 0.012, L * 0.06, 0.004, 0.009, { rotY: (k + m) % 2 ? 45 : -45 });
        IS.tracosTexto(0, 0, 0.085, "INCÊNDIO", L * 0.86).forEach(function (t) { for (var j = 0; j + 1 < t.l.length; j++) { var a = t.l[j], b = t.l[j + 1], l = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); if (l > 1e-6) q.caixa(BR, (a[0] + b[0]) / 2, 0.002, W * 0.3 - (a[1] + b[1]) / 2, l + 0.01, 0.004, 0.012, { rotY: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / PI }); } });
        q.caixa(FOFO, 0, 0.002, W * 0.42, 0.07, 0.003, 0.018); [-1, 1].forEach(function (s2) { q.cilH(FOFO, s2 * L * 0.3, 0.002, -W / 2, 0.009, 0.07, "x", { seg: 12 }); });
      });
    }
  });
  fam({
    id: "inc-hidrante-urbano", nome: "Hidrante urbano (coluna ou subterrâneo)", simbolo: "hid-coluna",
    descricao: "Hidrante de coluna ou subterrâneo, na calçada ou em área externa. Origem no nível do piso, no centro da peça.",
    parametros: [P("Subterraneo", "simnao", false, "Hidrante", "Caixa enterrada em vez de coluna"), P("Diametro_rede", "texto", "DN 100", "Hidrante", "Diâmetro da ligação"), P("Altura", "comprimento", 0.9, "Dimensões", "Altura da coluna acima do piso"), P("Diametro", "comprimento", 0.2, "Dimensões", "Diâmetro do corpo"), P("Industrial", "simnao", false, "Hidrante", "Coluna de tubo de aço com flange e registros a 45°")],
    tipos: [T("coluna-ind", "Coluna industrial 4 pol, 2 saídas a 45°", { Industrial: true, Diametro_rede: "DN 100", Diametro: 0.1143, Altura: 1, Simbolo_IT03: "hid-coluna" }, fic("kcol"), null), T("coluna-80", "De coluna, DN 80", { Diametro_rede: "DN 80", Diametro: 0.18, Simbolo_IT03: "hid-coluna" }, null, [6435.65, "CPOS-SP 08/2026 300126 (hidrante de coluna DN 80); ORSE-SE 06193 R$ 6.020,46"]), T("coluna-100", "De coluna, DN 100", { Diametro_rede: "DN 100", Diametro: 0.21, Simbolo_IT03: "hid-coluna" }, null, [7985.65, "CPOS-SP 08/2026 300127 (hidrante de coluna DN 100); ORSE-SE 06194 R$ 7.308,12"]),
      T("subterraneo", "Subterrâneo", { Subterraneo: true, Simbolo_IT03: "hid-subterraneo" }, null, [9710.73, "CPOS-SP 08/2026 300125 (hidrante subterrâneo); ORSE-SE 06195 R$ 3.634,55"])],
    gerar: function (c, v) {
      var H = v.Altura, r = v.Diametro / 2, VC = "sinalização vermelha";
      if (v.Subterraneo) { c.torno(FOFO, 0, -0.03, 0, [[0.3, 0], [0.31, 0.032], [0.24, 0.032], [0.235, 0.026]], { seg: 32 }); c.torno(FOFO, 0, -0.03, 0, [[0.235, 0], [0.232, 0.03]], { seg: 32 }); c.torno(CONC, 0, -0.9, 0, [[0.36, 0], [0.36, 0.86], [0.3, 0.87]], { seg: 28 }); c.cil(VC, 0, -0.8, 0, r, 0.6, { seg: 20 }); return; }
      if (v.Industrial) {   /* ficha Kidde: tubo de 4 pol, flange classe 150 (Ø 229 mm, 8 furos), tampo soldado, 2 saídas a 45° com registro de 2 1/2 pol */
        c.cil(VC, 0, 0, 0, 0.1145, 0.024, { seg: 36 }); parafusos(c, GALV, 0, 0.018, 0, 8, 0.0953, 0.011, 0.02); c.torno(VC, 0, 0.024, 0, [[r * 1.18, 0], [r * 1.18, 0.02], [r, 0.05], [r, H - 0.05], [r * 0.92, H - 0.02], [r * 0.6, H - 0.004], [0.001, H]], { seg: 32 });
        [-1, 1].forEach(function (s) { c.cilH(VC, s * (r + 0.03), H * 0.78, 0, 0.0365, 0.1, "x", { seg: 20 }); c.grupo(s * (r + 0.115), H * 0.78, 0, s * 90, function (q) { registro45(q, 0, 0, 0, true); }); });
        return;
      }
      c.torno(VC, 0, 0, 0, [[r * 1.7, 0], [r * 1.7, 0.03], [r * 1.05, 0.05], [r, 0.09], [r, H * 0.62], [r * 1.18, H * 0.64], [r * 1.18, H * 0.78], [r, H * 0.8], [r * 0.95, H * 0.88], [r * 0.6, H * 0.94], [r * 0.22, H * 0.955]], { seg: 28 }); c.cil(VC, 0, H * 0.95, 0, r * 0.22, H * 0.05, { seg: 6 });
      for (var i = 0; i < 8; i++) { var a = i * PI / 4; c.cil(FOFO, Math.cos(a) * r * 1.42, 0.03, Math.sin(a) * r * 1.42, 0.011, 0.014, { seg: 6 }); }
      [["x", 1, 0.035], ["x", -1, 0.035], ["z", 1, 0.055]].forEach(function (q) { var d = r * 1.18 + 0.03, x = q[0] === "x" ? q[1] * d : 0, z = q[0] === "z" ? d : 0; c.cilH(VC, x, H * 0.71, z, q[2], 0.07, q[0], { seg: 18 }); c.cilH(FOFO, x + (q[0] === "x" ? q[1] * 0.045 : 0), H * 0.71, z + (q[0] === "z" ? 0.045 : 0), q[2] * 1.18, 0.03, q[0], { seg: 18 }); c.cilH(FOFO, x + (q[0] === "x" ? q[1] * 0.065 : 0), H * 0.71, z + (q[0] === "z" ? 0.065 : 0), 0.014, 0.02, q[0], { seg: 6 }); });
    }
  });

  /* ------------------------------------------------------------ DETECÇÃO E ALARME */
  var IB = "Intelbras, ";
  var F_DFE = IB + "manual DFE 521 e DTE 521 (02-22), seções 2 e 3: Ø 100 × 48 mm", F_AME = IB + "folha de dados AME 522: 100 × 130 × 48 mm", F_SAV = IB + "manual SAV 521E (02-23): 100 × 130 × 56 mm", F_CIE = IB + "manual CIE 1125, 1250 e 2500, p. 6: 240 × 290 × 100 mm";
  fam({
    id: "inc-detector", nome: "Detector de incêndio (IT 14 CBMMG)", simbolo: "det-fumaca",
    descricao: "Detector de fumaça, calor, chama ou gás, pontual de teto, ou de parede (feixe e chama). O de teto tem a origem no piso, sob o detector, e a face de fixação em Altura_montagem; o de parede tem a origem na face da parede e Altura_montagem é o eixo. O espaçamento entre detectores é da NBR 17240, que não foi lida: o projeto marca como pendente.",
    parametros: [P("Principio", "texto", "fumaça", "Detecção", "O que o detector sente"), P("Linear", "simnao", false, "Detecção", "Detector linear (feixe entre emissor e refletor)"), P("Tensao", "texto", "24 V", "Detecção", "Tensão de alimentação"), P("Diametro", "comprimento", 0.1, "Dimensões"), P("Altura", "comprimento", 0.048, "Dimensões", "Altura com a base"), P("Local", "texto", "teto", "Detecção", "teto, entre forro, entre piso ou armário", "instancia"), P("Largura", "comprimento", 0, "Dimensões", "Peça de parede (feixe e chama)"), P("Profundidade", "comprimento", 0, "Dimensões", "Peça de parede (feixe e chama)"), P("Distancia_refletor", "comprimento", 0, "Detecção", "Feixe: distância até o refletor em frente (0 = não desenha o refletor). A ficha pede de 8 a 100 m", "instancia"), ALT("Altura_montagem", 2.7, "Do piso à face do teto ou forro (peça de parede: ao eixo)")],
    tipos: [
      T("fumaca", "Fumaça, óptico pontual", { Principio: "fumaça", Tensao: "20 a 30 V", Simbolo_IT03: "det-fumaca" }, F_DFE, [277.81, "ORSE-SE 05/2026 12018 (detector de fumaça); 11978 R$ 125,30; IOPES-ES 160675 R$ 202,87"]),
      T("calor", "Calor, termovelocimétrico pontual (54 °C)", { Principio: "calor", Tensao: "20 a 30 V", Simbolo_IT03: "det-calor" }, F_DFE, [277.81, "ORSE-SE 05/2026 12017 (detector térmico); 11977 R$ 107,30"]),
      T("chama", "Chama, infravermelho triplo, de parede", { Principio: "chama", Tensao: "14 a 30 V", Largura: 0.108, Altura: 0.142, Profundidade: 0.079, Altura_montagem: 2.4, Simbolo_IT03: "det-chama" }, fic("bosch"), null), T("gas", "Gás, pontual", { Principio: "gás", Simbolo_IT03: "det-gas" }, null, null),
      T("fumaca-linear", "Fumaça, linear por feixe, de parede", { Principio: "fumaça", Linear: true, Tensao: "20 a 28 V", Largura: 0.19, Altura: 0.094, Profundidade: 0.127, Altura_montagem: 2.6, Simbolo_IT03: "det-fumaca-linear" }, fic("dfl"), [4412.74, "ORSE-SE 05/2026 14021 (detector linear de fumaça)"])
    ],
    quant: "Detector de incêndio",
    gerar: function (c, v) {
      var r = v.Diametro / 2, h = v.Altura, y = num(v.Altura_montagem, 2.7) - h, loc = String(v.Local || "").toLowerCase(), pr = { "fumaça": "fumaca", "calor": "calor", "chama": "chama", "gás": "gas" }[v.Principio];
      if (pr && !v.Linear) v.Simbolo_IT03 = "det-" + pr + (/forro/.test(loc) ? "-forro" : (/piso/.test(loc) ? "-piso" : (/arm/.test(loc) ? "-armario" : "")));
      if (num(v.Largura, 0) > 0) {   /* peça de parede: a origem é a face da parede e Altura_montagem é o eixo */
        var W = v.Largura, P0 = v.Profundidade, ye = num(v.Altura_montagem, 2.4), y1 = ye - h / 2;
        if (v.Linear) {
          c.caixaR(PT, 0, y1 + h * 0.04, P0 * 0.05, W * 0.94, h * 0.92, P0 * 0.1, 0.004); c.caixaR(BR, 0, y1, P0 * 0.32, W, h, P0 * 0.46, 0.012, { k: 3 }); c.caixaR(BR, 0, y1 + h * 0.03, P0 * 0.72, W * 0.96, h * 0.94, P0 * 0.36, 0.02, { k: 4 });
          [-1, 1].forEach(function (s) { c.torno(PT, s * W * 0.25, ye, P0 * 0.89, [[0.012, 0], [h * 0.37, 0], [h * 0.4, P0 * 0.06], [h * 0.34, P0 * 0.11], [h * 0.3, P0 * 0.04]], { seg: 32, rotX: 90 }); c.elipsoide(s < 0 ? PT : VID, s * W * 0.25, ye, P0 * 0.92, h * 0.29, h * 0.29, P0 * 0.03, { seg: 26 }); });   /* emissor e receptor */
          ["sinalização vermelha", "sinalização amarela", "sinalização verde"].forEach(function (m, i2) { c.elipsoide(m, 0, ye + h * (0.2 - i2 * 0.14), P0 * 0.9, 0.0032, 0.0032, 0.002, { seg: 10 }); }); c.caixa("fotoluminescente", 0, ye - h * 0.32, P0 * 0.9, W * 0.1, h * 0.1, 0.0015);
          var dr = num(v.Distancia_refletor, 0);
          if (dr > 0) {   /* 4 refletores prismáticos na parede em frente */
            if (dr < 8 - 1e-6 || dr > 100 + 1e-6) c.avisos = ["refletor a " + dr.toFixed(1).replace(".", ",") + " m (ficha do DFL 3100: de 8 a 100 m)"];
            [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { c.caixaR("sinalização branca", q[0] * 0.052, ye + q[1] * 0.052 - 0.05, dr - 0.005, 0.1, 0.1, 0.01, 0.004); c.caixa(CR, q[0] * 0.052, ye + q[1] * 0.052 - 0.044, dr - 0.0105, 0.088, 0.088, 0.001); });
          }
          return;
        }
        /* chama: corpo de alumínio, visor com três sensores, presilha articulada e prensa-cabo */
        c.caixaR(GALV, 0, ye - 0.045, 0.004, 0.08, 0.09, 0.008, 0.004); c.cilH(GALV, 0, ye, 0.022, 0.016, 0.034, "z", { seg: 16 }); c.caixaR("tecido azul", 0, y1, 0.035 + P0 / 2, W, h, P0, 0.012, { k: 3 });
        parafusos(c, CR, 0, ye, 0.036 + P0, 4, W * 0.56, 0.005, 0.005, "z"); c.cilH(PT, 0, ye + h * 0.06, 0.036 + P0, W * 0.36, 0.006, "z", { seg: 32 });
        [90, 210, 330].forEach(function (g) { var a2 = g * PI / 180; c.cilH(CR, Math.cos(a2) * W * 0.17, ye + h * 0.06 + Math.sin(a2) * W * 0.17, 0.04 + P0, W * 0.09, 0.003, "z", { seg: 20 }); c.cilH(VID, Math.cos(a2) * W * 0.17, ye + h * 0.06 + Math.sin(a2) * W * 0.17, 0.0418 + P0, W * 0.07, 0.002, "z", { seg: 20 }); });
        c.elipsoide(VM, 0, ye - h * 0.36, 0.036 + P0, 0.004, 0.004, 0.002, { seg: 10 }); c.cil(LAT, W * 0.22, y1 - 0.028, 0.035 + P0 * 0.45, 0.013, 0.03, { seg: 6 }); return;
      }
      c.torno(BR, 0, y, 0, [[r * 0.3, 0], [r * 0.42, h * 0.03], [r * 0.6, h * 0.2]], { seg: 28, aberto: true }); c.torno(PT, 0, y + h * 0.2, 0, [[r * 0.56, 0], [r * 0.6, h * 0.22]], { seg: 24, aberto: true });
      for (var i = 0; i < 10; i++) { var a = i / 10 * 2 * PI; c.caixa(BR, Math.cos(a) * r * 0.62, y + h * 0.18, Math.sin(a) * r * 0.62, 0.006, h * 0.27, 0.006); }
      c.torno(BR, 0, y + h * 0.44, 0, [[r * 0.66, 0], [r * 0.9, h * 0.06], [r * 0.96, h * 0.2], [r * 0.96, h * 0.3], [r, h * 0.32], [r, h * 0.56]], { seg: 32 });
      c.elipsoide(VM, r * 0.8, y + h * 0.5, 0, 0.0035, 0.003, 0.0035, { seg: 10 });
      if (v.Principio === "calor") c.cil(CR, 0, y - h * 0.16, 0, r * 0.05, h * 0.2, { seg: 10 });
    }
  });
  function caixinha(c, mat, L, H, D, yb) { c.caixa(PT, 0, yb + 0.002, D * 0.06, L * 0.96, H - 0.004, D * 0.12); c.caixaR(mat, 0, yb, D * 0.12 + D * 0.44, L, H, D * 0.88, Math.min(0.008, D * 0.2), { k: 3 }); }
  function escrita(c, mat, s, x, y, z, h, larg) {
    var v = [], f = []; IS.tracosTexto(x, y, h, s, larg).forEach(function (t) { IS.pontos(t).forEach(function (p) { var b = v.length / 3, j; p.forEach(function (a) { v.push(a[0], a[1], z); }); for (j = 1; j + 1 < p.length; j++) { var q = (p[j][0] - p[0][0]) * (p[j + 1][1] - p[0][1]) - (p[j][1] - p[0][1]) * (p[j + 1][0] - p[0][0]); if (q >= 0) f.push(b, b + j, b + j + 1); else f.push(b, b + j + 1, b + j); } }); });
    c._add(mat, v, f, { aberta: true, volume: 0 });
  }
  fam({
    id: "inc-acionador", nome: "Acionador manual de alarme ou de bomba (IT 14 e IT 17 CBMMG)", simbolo: "acionador",
    descricao: "Acionador manual do alarme de incêndio ou botoeira da bomba. IT 14 5.10: de 0,90 a 1,35 m do piso, vermelho. IT 14 5.8: distância máxima de 30 m até o acionador." + PAREDE,
    parametros: [P("Funcao", "texto", "Alarme", "Alarme", "Alarme ou bomba"), P("Largura", "comprimento", 0.1, "Dimensões"), P("Altura", "comprimento", 0.13, "Dimensões"), P("Profundidade", "comprimento", 0.048, "Dimensões"), ALT("Altura_montagem", 1.2, "Do piso ao eixo (IT 14 5.10: de 0,90 a 1,35 m; 1,20 m é critério RA)")],
    tipos: [T("alarme", "Acionador do alarme", { Funcao: "Alarme", Simbolo_IT03: "acionador" }, F_AME, [361.55, "ORSE-SE 05/2026 13850 (acionador manual); 12016 R$ 252,31; IOPES-ES 160674 R$ 156,57"]), T("bomba", "Botoeira da bomba de incêndio", { Funcao: "Bomba", Profundidade: 0.056, Simbolo_IT03: "botoeira" }, fic("amb"), [160.27, "ORSE-SE 05/2026 12015 (botoeira da bomba)"])],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, y = num(v.Altura_montagem, 1.2), yb = y - H / 2; if (v.Funcao === "Alarme" && (y < 0.9 - 1e-6 || y > 1.35 + 1e-6)) c.avisos = ["acionador a " + y.toFixed(2).replace(".", ",") + " m do piso (IT 14 5.10: de 0,90 a 1,35 m)"];
      caixinha(c, "sinalização vermelha", L, H, D, yb); escrita(c, BR, v.Funcao === "Bomba" ? "BOMBA" : "INCÊNDIO", 0, yb + H * 0.82, D + 0.0006, H * 0.075, L * 0.8);
      if (v.Funcao === "Bomba") { [["sinalização verde", 0.58], ["sinalização preta", 0.3]].forEach(function (b) { c.cilH(CR, 0, yb + H * b[1], D + 0.002, L * 0.17, 0.006, "z", { seg: 22 }); c.cilH(b[0], 0, yb + H * b[1], D + 0.008, L * 0.13, 0.012, "z", { seg: 22 }); }); return; }
      c.caixaR(BR, 0, yb + H * 0.2, D, L * 0.68, H * 0.52, 0.006, 0.002); c.cilH(PT, 0, yb + H * 0.46, D + 0.004, L * 0.13, 0.004, "z", { seg: 22 });
      [1, -1].forEach(function (s) { c.prisma(PT, 0, yb + H * 0.46 + s * H * 0.16, D + 0.0032, [[-0.008, -s * -0.0], [0.008, 0], [0, s * 0.013]].map(function (q) { return [q[0], q[1]]; }), 0.0012, { rotX: 90 }); });
      c.elipsoide(VM, -L * 0.32, yb + H * 0.1, D, 0.003, 0.003, 0.002, { seg: 10 }); c.elipsoide("sinalização verde", L * 0.32, yb + H * 0.1, D, 0.003, 0.003, 0.002, { seg: 10 });
    }
  });
  fam({
    id: "inc-avisador", nome: "Avisador sonoro e visual de alarme (IT 14 CBMMG)", simbolo: "al-audiovisual",
    descricao: "Sirene, avisador visual ou audiovisual do alarme de incêndio. IT 14 5.7: o alarme tem de ser ouvido em toda a edificação; visual onde o ruído impede ouvir e na divisão F-6." + PAREDE,
    parametros: [P("Som", "simnao", true, "Alarme", "Tem sirene"), P("Luz", "simnao", true, "Alarme", "Tem sinal luminoso"), P("Nivel_sonoro", "texto", "", "Alarme", "Nível sonoro declarado"), P("Largura", "comprimento", 0.1, "Dimensões"), P("Altura", "comprimento", 0.13, "Dimensões"), P("Profundidade", "comprimento", 0.056, "Dimensões"), ALT("Altura_montagem", 2.3, "Do piso ao eixo (critério RA: acima das portas, fora do alcance)")],
    tipos: [T("audiovisual", "Sirene audiovisual", { Som: true, Luz: true, Nivel_sonoro: "mais de 90 dB a 1 m", Simbolo_IT03: "al-audiovisual" }, F_SAV, [143.36, "SCO-RJ 09/2026 AP 09.99.0200 (sirene audiovisual); AGESUL-MS 1401000240 R$ 97,98"]), T("sirene", "Sirene", { Som: true, Luz: false, Simbolo_IT03: "al-sirene" }, null, [339.52, "ORSE-SE 05/2026 10446 (sirene); IOPES-ES 160676 R$ 125,49"]), T("visual", "Avisador visual", { Som: false, Luz: true, Simbolo_IT03: "al-visual" }, null, [65.27, "CPOS-SP 08/2026 135461 (sinalizador audiovisual)"])],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, yb = num(v.Altura_montagem, 2.3) - H / 2, i;
      caixinha(c, "sinalização vermelha", L, H, D * 0.8, yb);
      if (v.Luz) { c.caixaR(VID, 0, yb + H * 0.56, D * 0.8, L * 0.8, H * 0.34, D * 0.34, 0.008, { k: 3 }); for (i = 0; i < 6; i++) c.elipsoide("fotoluminescente", -L * 0.25 + (i % 3) * L * 0.25, yb + H * (0.66 + Math.floor(i / 3) * 0.13), D * 0.82, 0.005, 0.005, 0.005, { seg: 10 }); }
      if (v.Som) for (i = 0; i < 5; i++) c.caixa(PT, 0, yb + H * (0.12 + i * 0.065), D * 0.8 + 0.0008, L * (0.66 - Math.abs(i - 2) * 0.1), H * 0.03, 0.0015);
    }
  });
  fam({
    id: "inc-central", nome: "Central, repetidor e bateria do alarme (IT 14 CBMMG)", simbolo: "al-central",
    descricao: "Central de detecção e alarme, painel repetidor ou caixa de baterias. IT 14: central vigiada ou de fácil acesso (5.6.1), 1,0 m² livre à frente (5.6.6) e interface de 1,40 a 1,60 m do piso para operação em pé (5.6.3); duas fontes, com bateria para 24 h em supervisão e 15 min em alarme (5.3)." + PAREDE,
    parametros: [P("Equipamento", "texto", "Central", "Alarme", "Central, repetidor ou bateria"), P("Largura", "comprimento", 0.24, "Dimensões"), P("Altura", "comprimento", 0.29, "Dimensões"), P("Profundidade", "comprimento", 0.1, "Dimensões"), ALT("Altura_montagem", 1.5, "Do piso ao centro da interface (IT 14 5.6.3: de 1,40 a 1,60 m em pé; de 0,90 a 1,20 m sentado)"), P("Area_livre", "simnao", true, "Alarme", "Mostrar no 3D a área livre de 1,0 m² à frente", "instancia")],
    tipos: [T("central", "Central endereçável, até 125 a 500 dispositivos", { Equipamento: "Central", Simbolo_IT03: "al-central" }, F_CIE, [6914.85, "ORSE-SE 05/2026 11820 (central endereçável, 250 dispositivos); IOPES-ES 160673 R$ 3.534,31"]), T("central-conv", "Central convencional, 24 laços", { Equipamento: "Central", Simbolo_IT03: "al-central" }, fic("cic"), [718.76, "CPOS-SP 08/2026 134791 (central de alarme); ORSE-SE 08058 R$ 496,08"]),
      T("repetidor", "Painel repetidor", { Equipamento: "Repetidor", Largura: 0.2, Altura: 0.2, Profundidade: 0.06, Area_livre: false, Simbolo_IT03: "al-repetidor" }, null, null), T("bateria", "Caixa de baterias", { Equipamento: "Bateria", Largura: 0.3, Altura: 0.25, Profundidade: 0.15, Area_livre: false, Altura_montagem: 0.6, Simbolo_IT03: "al-bateria" }, null, null)],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, y = num(v.Altura_montagem, 1.5), yb = y - H * 0.55, i;
      c.caixaR(BR, 0, yb, D * 0.42, L, H, D * 0.84, 0.006, { k: 2 }); c.caixaR(BR, 0, yb + 0.003, D * 0.92, L - 0.006, H - 0.006, D * 0.16, 0.005, { k: 2 });   /* corpo e porta, com a linha da junta */
      [0.2, 0.8].forEach(function (k) { c.cil(CR, -L / 2 - 0.002, yb + H * k - 0.014, D * 0.84, 0.0035, 0.028, { seg: 10 }); }); c.cilH(CR, L * 0.42, yb + H * 0.5, D + 0.001, 0.008, 0.003, "z", { seg: 18 }); c.caixa(PT, L * 0.42, yb + H * 0.5 - 0.004, D + 0.0028, 0.0016, 0.008, 0.0006);
      [-1, 1].forEach(function (s) { for (i = 0; i < 6; i++) c.caixa(PT, s * L / 2, yb + H * 0.12 + i * 0.008, D * 0.4, 0.001, 0.003, D * 0.45); });   /* respiros nas laterais */
      if (v.Equipamento === "Bateria") { for (i = 0; i < 5; i++) c.caixa(PT, 0, yb + H * 0.2 + i * H * 0.05, D + 0.0008, L * 0.5, H * 0.02, 0.001); escrita(c, PT, "BATERIA", 0, yb + H * 0.72, D + 0.0008, H * 0.09, L * 0.8); return; }
      c.caixa(PT, 0, yb + H * 0.64, D + 0.001, L * 0.62, H * 0.2, 0.002); c.caixa("fotoluminescente", 0, yb + H * 0.67, D + 0.0022, L * 0.54, H * 0.14, 0.001);
      for (i = 0; i < 12; i++) c.caixaR("borracha preta", -L * 0.27 + (i % 4) * L * 0.1, yb + H * (0.44 - Math.floor(i / 4) * 0.1), D + 0.0015, L * 0.075, H * 0.07, 0.004, 0.001);
      for (i = 0; i < 4; i++) c.elipsoide(i ? "sinalização verde" : "sinalização vermelha", L * 0.26, yb + H * (0.48 - i * 0.08), D, 0.0035, 0.0035, 0.002, { seg: 10 });
      escrita(c, "sinalização vermelha", v.Equipamento === "Central" ? "ALARME DE INCÊNDIO" : "REPETIDOR", 0, yb + H * 0.9, D + 0.0008, H * 0.05, L * 0.84);
    }
  });
  fam({
    id: "inc-telefone", nome: "Interfone de emergência", simbolo: "al-telefone",
    descricao: "Telefone ou interfone de emergência ligado à central de segurança." + PAREDE,
    avisos: ["A medida é a do interfone de parede da ficha. O interfone tem de ser compatível com a central de segurança da obra: conferir na compra."],
    parametros: [P("Largura", "comprimento", 0.0893, "Dimensões"), P("Altura", "comprimento", 0.1735, "Dimensões"), P("Profundidade", "comprimento", 0.059, "Dimensões"), ALT("Altura_montagem", 1.2, "Do piso ao eixo")],
    tipos: [T("interfone", "Interfone de parede", {}, fic("ipr"), null)],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, yb = num(v.Altura_montagem, 1.2) - H / 2, i, xm = -L * 0.17, zb = D * 0.42;
      c.caixaR(VM, 0, yb, zb / 2, L, H, zb, 0.007, { k: 3 });
      /* monofone: cabo curvo com as duas conchas, apoiado no berço */
      [0.8, 0.2].forEach(function (k) { c.caixaR(PT, xm, yb + H * k - H * 0.1, zb, L * 0.44, H * 0.2, 0.004, 0.003); });
      Mob.tubo(c, BR, [[xm, yb + H * 0.12, zb + D * 0.3], [xm, yb + H * 0.3, zb + D * 0.46], [xm, yb + H * 0.5, zb + D * 0.5], [xm, yb + H * 0.7, zb + D * 0.46], [xm, yb + H * 0.88, zb + D * 0.3]], [L * 0.17, L * 0.13, L * 0.115, L * 0.13, L * 0.17], { seg: 18, suave: 6, ex: [1, 0.62] });
      [0.86, 0.14].forEach(function (k) { c.cilH(BR, xm, yb + H * k, zb + D * 0.17, L * 0.2, D * 0.28, "z", { seg: 26 }); });
      /* cordão espiral, do pé do monofone à base */
      var P1 = [], n = 170; for (i = 0; i <= n; i++) { var t = i / n, a = t * 2 * PI * 12, sg = Math.sin(t * PI); P1.push([xm + L * 0.42 * t + Math.cos(a) * 0.0045, yb + H * 0.03 - 0.05 * sg + Math.sin(a) * 0.0045, zb * 0.7 + D * 0.25 * (1 - t)]); } Mob.tubo(c, PT, P1, 0.0013, { seg: 6 });
      /* tecla de chamada, sinal luminoso e legenda */
      c.cilH(CR, L * 0.31, yb + H * 0.46, zb + 0.002, L * 0.12, 0.004, "z", { seg: 26 }); c.cilH(BR, L * 0.31, yb + H * 0.46, zb + 0.005, L * 0.09, 0.004, "z", { seg: 24 }); c.elipsoide("sinalização verde", L * 0.31, yb + H * 0.6, zb, 0.0028, 0.0028, 0.002, { seg: 10 });
      escrita(c, BR, "EMERGÊNCIA", L * 0.27, yb + H * 0.36, zb + 0.0006, H * 0.026, L * 0.36);
    }
  });

  /* ------------------------------------------------------------ ILUMINAÇÃO */
  fam({
    id: "inc-ilum-esp", nome: "Balizamento, farol duplo e central de iluminação de emergência (IT 13 CBMMG)", categoria: "luminaria", simbolo: "ilum-baliza",
    descricao: "Luminária de balizamento com o sentido da saída, bloco autônomo com dois faróis e central de baterias. A luminária comum continua na família Luminária de emergência." + PAREDE,
    parametros: [P("Modelo_luz", "texto", "balizamento", "Iluminação", "balizamento, farol ou central"), P("Codigo_simbolo", "texto", "S2", "Iluminação", "Pictograma da IT 15 no balizamento"), P("Largura", "comprimento", 0.3, "Dimensões"), P("Altura", "comprimento", 0.15, "Dimensões"), P("Profundidade", "comprimento", 0.05, "Dimensões"), ALT("Altura_montagem", 2.2, "Do piso à base da peça"), P("Fluxo_lm", "numero", 0, "Iluminação", "Fluxo luminoso da ficha (lm)"), P("Autonomia_h", "numero", 0, "Iluminação", "Autonomia da ficha, em horas"), P("Potencia_W", "numero", 0, "Iluminação", "Potência da ficha (W)"), P("Bateria", "texto", "", "Iluminação", "Bateria da ficha"), P("Tensao", "texto", "", "Iluminação", "Tensão de alimentação da ficha"), P("Angulo_farol", "numero", 25, "Iluminação", "Abertura de cada farol para o lado, em graus (a ficha permite 120°)", "instancia")],
    tipos: [T("baliza-s2", "Balizamento com seta (S2)", { Modelo_luz: "balizamento", Codigo_simbolo: "S2", Largura: 0.26, Altura: 0.205, Profundidade: 0.031, Potencia_W: 3, Tensao: "24 V" }, fic("slim"), null), T("baliza-s12", "Balizamento SAÍDA (S12)", { Modelo_luz: "balizamento", Codigo_simbolo: "S12", Largura: 0.26, Altura: 0.205, Profundidade: 0.031, Potencia_W: 3, Tensao: "24 V" }, fic("slim"), null),
      T("farol", "Bloco com dois faróis, 1.200 lm", { Modelo_luz: "farol", Largura: 0.275, Altura: 0.26, Profundidade: 0.07, Altura_montagem: 2.3, Fluxo_lm: 1200, Autonomia_h: 4, Potencia_W: 3, Bateria: "6 V 4,5 Ah", Tensao: "100 a 240 V", Simbolo_IT03: "ilum-farol" }, fic("bla12"), null), T("farol-2200", "Bloco com dois faróis, 2.200 lm", { Modelo_luz: "farol", Largura: 0.275, Altura: 0.26, Profundidade: 0.07, Altura_montagem: 2.3, Fluxo_lm: 2200, Autonomia_h: 2, Potencia_W: 3, Bateria: "6 V 4,5 Ah", Tensao: "100 a 240 V", Simbolo_IT03: "ilum-farol" }, fic("bla22"), null),
      T("central", "Central de iluminação, 1.000 W em 24 V", { Modelo_luz: "central", Largura: 0.227, Altura: 0.252, Profundidade: 0.11, Altura_montagem: 1.3, Potencia_W: 1000, Tensao: "100 a 240 V; saída 12 ou 24 V", Simbolo_IT03: "ilum-central" }, fic("lume"), null)],
    quant: "Iluminação de emergência",
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, yb = num(v.Altura_montagem, 2.2);
      if (v.Modelo_luz === "farol") {
        var hc = H * 0.6, rf = Math.min(L * 0.2, H * 0.2), yf = yb + hc + (H - hc) - rf, ang = cl(num(v.Angulo_farol, 25), -60, 60), k, q0;
        c.caixaR(PT, 0, yb + 0.004, 0.003, L * 0.95, hc - 0.008, 0.006, 0.003); c.caixaR(BR, 0, yb, 0.006 + (D - 0.006) / 2, L, hc, D - 0.006, 0.012, { k: 4 });
        for (k = 0; k < 7; k++) c.caixa(PT, L * 0.25, yb + hc * 0.22 + k * hc * 0.055, D + 0.0004, L * 0.3, hc * 0.02, 0.0008);   /* respiro */
        c.caixaR(BR, -L * 0.24, yb + hc * 0.2, D, L * 0.32, hc * 0.34, 0.004, 0.002); c.cilH("sinalização vermelha", -L * 0.32, yb + hc * 0.37, D + 0.004, 0.006, 0.005, "z", { seg: 18 }); ["sinalização verde", "sinalização vermelha"].forEach(function (m, i2) { c.elipsoide(m, -L * (0.24 - i2 * 0.07), yb + hc * 0.37, D + 0.002, 0.003, 0.003, 0.002, { seg: 10 }); });
        escrita(c, PT, "TESTE", -L * 0.24, yb + hc * 0.24, D + 0.0024, hc * 0.045, L * 0.2);
        [-1, 1].forEach(function (s) {   /* farol redondo no joelho: aro, corpo aletado, lente e a matriz de LED */
          c.cil(PT, s * L * 0.27, yb + hc - 0.004, D * 0.5, 0.014, yf - rf * 0.75 - yb - hc + 0.01, { seg: 16 }); c.elipsoide(PT, s * L * 0.27, yf - rf * 0.8, D * 0.5, 0.017, 0.014, 0.017, { seg: 16 });
          c.grupo(s * L * 0.27, yf, D * 0.5, s * ang, function (g) {
            g.torno(BR, 0, 0, -D * 0.34, [[rf * 0.5, 0], [rf * 0.78, D * 0.1], [rf * 0.94, D * 0.34], [rf, D * 0.46], [rf, D * 0.62], [rf * 0.9, D * 0.68]], { seg: 36, rotX: 90 }); g.cilH(CR, 0, 0, D * 0.33, rf * 0.88, 0.003, "z", { seg: 34 });
            for (k = 0; k < 19; k++) { q0 = k === 0 ? [0, 0] : (k < 7 ? [Math.cos(k * PI / 3) * rf * 0.34, Math.sin(k * PI / 3) * rf * 0.34] : [Math.cos(k * PI / 6) * rf * 0.66, Math.sin(k * PI / 6) * rf * 0.66]); g.elipsoide("fotoluminescente", q0[0], q0[1], D * 0.33 + 0.002, rf * 0.085, rf * 0.085, 0.003, { seg: 10 }); }
            for (k = 0; k < 5; k++) g.caixa(PT, (k - 2) * rf * 0.24, -rf * 0.32, -D * 0.36, rf * 0.07, rf * 0.64, D * 0.08);
          });
        });
        return;
      }
      if (v.Modelo_luz === "central") { c.caixaR(BR, 0, yb, D * 0.42, L, H, D * 0.84, 0.006, { k: 2 }); c.caixaR(BR, 0, yb + 0.003, D * 0.92, L - 0.006, H - 0.006, D * 0.16, 0.006, { k: 2 }); for (var i = 0; i < 7; i++) c.caixa(PT, 0, yb + H * 0.12 + i * H * 0.035, D + 0.0008, L * 0.6, H * 0.014, 0.001);
        ["REDE", "CARGA", "FALHA"].forEach(function (t, k2) { c.elipsoide(k2 === 2 ? "sinalização vermelha" : "sinalização verde", (k2 - 1) * L * 0.24, yb + H * 0.56, D, 0.0035, 0.0035, 0.002, { seg: 10 }); escrita(c, PT, t, (k2 - 1) * L * 0.24, yb + H * 0.48, D + 0.0008, H * 0.032, L * 0.2); }); escrita(c, PT, "ILUMINAÇÃO", 0, yb + H * 0.8, D + 0.0008, H * 0.05, L * 0.8); escrita(c, PT, "DE EMERGÊNCIA", 0, yb + H * 0.71, D + 0.0008, H * 0.05, L * 0.8); return; }
      /* base estreita em cima (LED, botão de teste) e a placa de acrílico pendurada. ⚠ a placa mantém a proporção do pictograma: esticar deforma o símbolo da IT 15 */
      var cod = IS.placa(v.Codigo_simbolo) ? v.Codigo_simbolo : "S2", z1 = IS.placa(cod), pr = z1.forma === "ret" ? z1.prop : 1, hb = Math.max(Math.min(0.045, H * 0.24), H - L / pr), lp = Math.min(L, (H - hb) * pr), hp = lp / pr, ex = Math.max(0.004, D * 0.2);
      c.caixaR(BR, 0, yb + H - hb, D / 2, L, hb, D, 0.006, { k: 3 }); c.caixa("fotoluminescente", 0, yb + H - hb - 0.001, D * 0.5, L * 0.9, 0.002, ex); c.elipsoide("sinalização verde", L * 0.42, yb + H - hb * 0.5, D, 0.003, 0.003, 0.002, { seg: 10 }); c.cilH(PT, L * 0.36, yb + H - hb * 0.5, D, 0.004, 0.002, "z", { seg: 14 });
      c.caixa(VID, 0, yb + H - hb - hp, D * 0.5 - ex * 0.3, lp, hp, ex * 0.6); noPlano(c, 0, yb + H - hb - hp, D * 0.5, function () { placa3d(c, cod, lp, hp, 0, 0, 0, {}); });
    }
  });

  /* ------------------------------------------------------------ COMPARTIMENTAÇÃO, GLP, VIATURA, CHUVEIROS */
  fam({
    id: "inc-compart", nome: "Selo corta-fogo e dâmper", simbolo: "damper-cf",
    descricao: "Selagem corta-fogo da passagem de tubos e cabos (shaft e parede de compartimentação) e dâmper corta-fogo do duto." + " Origem no piso, na face da parede, no eixo da passagem.",
    parametros: [P("Peca", "texto", "selo", "Compartimentação", "selo ou damper"), P("Tempo_fogo", "texto", PEND, "Compartimentação", "Tempo de resistência ao fogo do laudo do produto"), P("Largura", "comprimento", 0.4, "Dimensões"), P("Altura", "comprimento", 0.3, "Dimensões"), P("Profundidade", "comprimento", 0.15, "Dimensões", "Selo: espessura da parede"), P("Tubos", "inteiro", 3, "Compartimentação", "Selo: tubos que passam (0 a 6)", "instancia"), P("Eletrocalha", "simnao", true, "Compartimentação", "Selo: passa uma eletrocalha com cabos", "instancia"), P("Espessura_placa", "comprimento", 0.05, "Dimensões", "Selo: placa de lã de rocha em cada face"), ALT("Altura_montagem", 2.4, "Do piso ao eixo da passagem")],
    tipos: [T("selo-40x30", "Selo corta-fogo 40 × 30 cm", { Peca: "selo", Simbolo_IT03: "shaft" }, fic("cp670"), null), T("damper-45x35", "Dâmper corta-fogo 45 × 35 cm", { Peca: "damper", Largura: 0.45, Altura: 0.35, Profundidade: 0.3, Simbolo_IT03: "damper-cf" }, "SCO-RJ 09/2026, descrição do AP 09.25.0005 (35 × 45 cm)", [1229.71, "SCO-RJ 09/2026 AP 09.25.0005 (dâmper corta-fogo 35 × 45 cm)"])],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, y = num(v.Altura_montagem, 2.4), yb = y - H / 2, i;
      if (v.Peca === "selo") {
        /* duas placas de lã de rocha pintadas, uma em cada face, com o rejunte de selante no contorno; tubo plástico com colar intumescente e eletrocalha com o vão fechado */
        var ep = Math.min(num(v.Espessura_placa, 0.05), D / 2), nT = cl(Math.round(num(v.Tubos, 3)), 0, 6), calha = !!v.Eletrocalha, yT = calha ? yb + H * 0.3 : y, k;
        [0, -D].forEach(function (zf, face) {
          var s0 = face ? 1 : -1, za = zf + s0 * ep / 2; c.caixa(BR, 0, yb, za, L, H, ep); var zr = zf - s0 * 0.002;
          [-1, 1].forEach(function (s) { c.caixaR("sinalização vermelha", s * (L / 2 + 0.004), yb - 0.012, zr, 0.024, H + 0.024, 0.008, 0.003); c.caixaR("sinalização vermelha", 0, y + s * (H / 2 + 0.004) - 0.012, zr, L, 0.024, 0.008, 0.003); });
        });
        for (k = 0; k < nT; k++) {
          var x = nT === 1 ? 0 : (k / (nT - 1) - 0.5) * L * 0.7, rt = Math.min([0.05, 0.0375, 0.025][k % 3], L * 0.7 / Math.max(1, nT) * 0.42, H * 0.2);
          c.cilH(BR, x, yT, -D / 2, rt, D + 0.36, "z", { seg: 26 }); c.cilH(GALV, x, yT, 0.017, rt + 0.013, 0.034, "z", { seg: 30 }); c.cilH("sinalização vermelha", x, yT, 0.0345, rt + 0.008, 0.002, "z", { seg: 30 });   /* colar metálico com o miolo intumescente */
          [45, 135, 225, 315].forEach(function (g) { var a = g * PI / 180; c.caixa(GALV, x + Math.cos(a) * (rt + 0.022), yT + Math.sin(a) * (rt + 0.022) - 0.008, 0.002, 0.018, 0.016, 0.003); c.cilH(CR, x + Math.cos(a) * (rt + 0.024), yT + Math.sin(a) * (rt + 0.024), 0.005, 0.004, 0.004, "z", { seg: 6 }); });
        }
        if (calha) {
          var Lc = L * 0.62, yc = yb + H * 0.64; c.caixa(GALV, 0, yc, -D / 2, Lc, 0.0015, D + 0.36); [-1, 1].forEach(function (s) { c.caixa(GALV, s * Lc / 2, yc, -D / 2, 0.0015, H * 0.17, D + 0.36); });
          for (k = 0; k < 11; k++) c.cilH([PT, BR, "tecido azul", VM][k % 4], (k - 5) * Lc * 0.082, yc + 0.011 + (k % 2) * 0.006, -D / 2, 0.009, D + 0.36, "z", { seg: 12 });
          c.caixaR("sinalização vermelha", 0, yc - 0.01, 0.003, Lc + 0.03, H * 0.2, 0.006, 0.003);
        }
        c.caixaR(BR, L / 2 + 0.085, y - 0.03, 0.001, 0.11, 0.06, 0.002, 0.001); escrita(c, "sinalização vermelha", "SELAGEM", L / 2 + 0.085, y + 0.004, 0.0026, 0.014, 0.1); escrita(c, "sinalização vermelha", "CORTA-FOGO", L / 2 + 0.085, y - 0.018, 0.0026, 0.012, 0.1);   /* etiqueta */
        return;
      }
      [-1, 1].forEach(function (s) { c.caixa(GALV, s * L / 2, yb, D / 2, 0.012, H, D); }); c.caixa(GALV, 0, yb, D / 2, L, 0.012, D); c.caixa(GALV, 0, yb + H - 0.012, D / 2, L, 0.012, D);
      for (i = 0; i < 3; i++) c.caixa(GALV, 0, yb + H * (0.2 + i * 0.3) - 0.003, D / 2, L - 0.03, 0.006, H * 0.29, { rotX: 55 });
      c.caixaR("sinalização vermelha", L / 2 + 0.05, y - 0.06, D / 2, 0.08, 0.12, 0.12, 0.006); c.cilH(LAT, L / 2 + 0.005, y, D / 2, 0.01, 0.06, "x", { seg: 12 });
    }
  });
  fam({
    id: "inc-glp", nome: "Central de GLP com cilindros P-45", simbolo: "glp",
    descricao: "Central de GLP com cilindros P-45 em abrigo de alvenaria e portão de tela. Origem no piso, no meio do fundo; a frente aponta para +Z. Afastamentos e quantidade pela IT do CBMMG para GLP, que não foi lida: a conferência marca como pendente.",
    parametros: [P("Cilindros", "inteiro", 4, "GLP", "Cilindros P-45, em duas filas quando passa de 3"), P("Altura", "comprimento", 1.8, "Dimensões", "Altura do abrigo"), P("Profundidade", "comprimento", 1.1, "Dimensões"), P("Largura", "comprimento", 0, "Dimensões", "0 = calculada pelos cilindros"), P("Abrigo", "simnao", true, "GLP", "Abrigo de alvenaria com portão")],
    tipos: [T("p45x2", "2 cilindros P-45", { Cilindros: 2, Profundidade: 0.7 }, fic("p45", "afastamentos e abrigo pela IT de GLP do CBMMG (não lida)"), null), T("p45x4", "4 cilindros P-45", { Cilindros: 4 }, fic("p45", "afastamentos e abrigo pela IT de GLP do CBMMG (não lida)"), null), T("p45x6", "6 cilindros P-45", { Cilindros: 6 }, fic("p45", "afastamentos e abrigo pela IT de GLP do CBMMG (não lida)"), null)],
    gerar: function (c, v) {
      var nC = Math.max(1, Math.round(num(v.Cilindros, 4))), filas = nC > 3 ? 2 : 1, col = Math.ceil(nC / filas), Dc = 0.373, Hc = 1.232, D = v.Profundidade, H = v.Altura, L = num(v.Largura, 0) || col * (Dc + 0.08) + 0.4, i, e = 0.14; v.Largura = L;
      for (i = 0; i < nC; i++) {
        var x = (i % col - (col - 1) / 2) * (Dc + 0.08), z = (v.Abrigo ? e : 0.05) + Dc / 2 + 0.06 + Math.floor(i / col) * (Dc + 0.06), r = Dc / 2;
        c.torno("alumínio fundido", x, 0.06, z, [[r * 0.8, 0], [r, 0.07], [r, Hc * 0.72], [r * 0.86, Hc * 0.82], [r * 0.3, Hc * 0.88]], { seg: 24 }); c.torno("alumínio fundido", x, 0.06 + Hc * 0.86, z, [[r * 0.5, 0], [r * 0.5, Hc * 0.12]], { seg: 20, aberto: true }); c.cil(LAT, x, 0.06 + Hc * 0.88, z, 0.018, 0.07, { seg: 12 }); c.torno(GALV, x, 0, z, [[r * 0.82, 0], [r * 0.82, 0.08]], { seg: 20, aberto: true });
      }
      c.cilH("polietileno amarelo", 0, Hc + 0.2, (v.Abrigo ? e : 0) + 0.05, 0.014, L - 0.4, "x", { seg: 12 });
      if (v.Abrigo) {
        c.caixa(CONC, 0, 0, e / 2, L + 2 * e, H, e); [-1, 1].forEach(function (s) { c.caixa(CONC, s * (L / 2 + e / 2), 0, e + D / 2, e, H, D); }); c.caixa(CONC, 0, H, (D + e) / 2 + 0.05, L + 2 * e + 0.1, 0.08, D + e + 0.1);
        [-1, 1].forEach(function (s) { var Lp = L / 2 - 0.01, xc = s * L / 4, zp = e + D - 0.02, k; c.caixa(GALV, xc, 0.08, zp, Lp, 0.04, 0.03); c.caixa(GALV, xc, H - 0.12, zp, Lp, 0.04, 0.03); [-1, 1].forEach(function (t) { c.caixa(GALV, xc + t * (Lp / 2 - 0.02), 0.08, zp, 0.04, H - 0.16, 0.03); }); for (k = 1; k < 8; k++) { c.caixa(GALV, xc - Lp / 2 + Lp * k / 8, 0.1, zp, 0.006, H - 0.2, 0.006); } for (k = 1; k < 12; k++) c.caixa(GALV, xc, 0.1 + (H - 0.2) * k / 12, zp, Lp, 0.006, 0.006); });
        noPlano(c, 0, H * 0.55, e + D - 0.004, function () { placa3d(c, "A2", 0.27, 0.27 * Math.sqrt(3) / 2, -L * 0.24, 0, 0, {}); placa3d(c, "P1", 0.25, 0.25, L * 0.24, 0, 0, {}); });
      }
    }
  });
  fam({
    id: "inc-viatura", nome: "Acesso de viatura do Bombeiro (marca no piso)", simbolo: "viatura",
    descricao: "Marca no piso da faixa de estacionamento e do acesso da viatura do Bombeiro. As medidas mínimas são da IT de acesso de viatura, que não foi lida: ajuste no projeto; a conferência marca como pendente. Origem no centro da faixa.",
    parametros: [P("Largura", "comprimento", 6, "Dimensões", "Largura da faixa", "instancia"), P("Comprimento", "comprimento", 8, "Dimensões", "Comprimento da faixa", "instancia")],
    tipos: [T("faixa", "Faixa da viatura", {}, null, null)],
    gerar: function (c, v) {
      var L = v.Comprimento, W = v.Largura, t = 0.1, i, nB = Math.max(3, Math.round(L / 1)); c.caixa("sinalização amarela", 0, 0, -W / 2 + t / 2, L, 0.004, t); c.caixa("sinalização amarela", 0, 0, W / 2 - t / 2, L, 0.004, t); [-1, 1].forEach(function (s) { c.caixa("sinalização amarela", s * (L / 2 - t / 2), 0, 0, t, 0.004, W - 2 * t); });
      for (i = 0; i < nB; i++) c.caixa("sinalização amarela", -L / 2 + (i + 0.5) * L / nB, 0, W * 0.38, 0.1, 0.0035, W * 0.18, { rotY: 45 });
      var vv = [], f = []; ["ACESSO DE VIATURA", "BOMBEIROS"].forEach(function (s, k) { IS.tracosTexto(0, 0, W * 0.13, s, L * 0.86).forEach(function (q) { IS.pontos(q).forEach(function (p) { var b = vv.length / 3, j; p.forEach(function (a) { vv.push(a[0], 0.005, (k ? W * 0.2 : -W * 0.05) - a[1]); }); for (j = 1; j + 1 < p.length; j++) { var g = (p[j][0] - p[0][0]) * (p[j + 1][1] - p[0][1]) - (p[j][1] - p[0][1]) * (p[j + 1][0] - p[0][0]); if (g >= 0) f.push(b, b + j, b + j + 1); else f.push(b, b + j + 1, b + j); } }); }); }); c._add("sinalização amarela", vv, f, { aberta: true, volume: 0 });
    }
  });
  fam({
    id: "inc-vga", nome: "Válvula de governo e alarme dos chuveiros automáticos", simbolo: "spk-vga",
    descricao: "Conjunto da válvula de governo e alarme (VGA) dos chuveiros automáticos, com gongo hidráulico e manômetros. O bico de sprinkler continua na família do hidrossanitário." + PAREDE,
    parametros: [P("Diametro_tubo", "comprimento", 0.1143, "Dimensões", "Diâmetro externo da coluna"), P("Altura", "comprimento", 1.8, "Dimensões", "Altura do conjunto"), P("Afastamento", "comprimento", 0.32, "Dimensões", "Da parede ao eixo da coluna"), P("Dreno", "texto", "2 pol", "Chuveiros automáticos", "Dreno principal")],
    tipos: [T("vga-100", "VGA DN 100", {}, null, null), T("vga-150", "VGA DN 150", { Diametro_tubo: 0.1683, Altura: 2, Afastamento: 0.36 }, null, null)],
    gerar: function (c, v) {
      var r = v.Diametro_tubo / 2, H = v.Altura, z = num(v.Afastamento, 0.32), VC = "sinalização vermelha", rf = r * 2, ef = 0.024, i;
      function flange(y) { c.cil(VC, 0, y - ef, z, rf, ef, { seg: 36 }); c.cil(VC, 0, y, z, rf, ef, { seg: 36 }); parafusos(c, GALV, 0, y - ef - 0.012, z, 8, rf * 0.83, 0.009, 2 * ef + 0.024); }
      var y1 = H * 0.2, y2 = y1 + r * 4.2, y3 = y2 + r * 5.2; c.cil(VC, 0, 0, z, r, y1, { seg: 30 }); c.cil(VC, 0, y3, z, r, H - y3, { seg: 30 }); flange(y1); flange(y2); flange(y3);
      /* registro de gaveta com haste ascendente e volante, voltado para a frente */
      var ym = (y1 + y2) / 2; c.torno(VC, 0, y1 + ef, z, [[r * 1.1, 0], [r * 1.35, (ym - y1) * 0.5], [r * 1.35, (ym - y1) * 1.3], [r * 1.1, y2 - y1 - 2 * ef]], { seg: 30 }); c.cilH(VC, 0, ym, z + r * 1.6, r * 1.1, r * 1.2, "z", { seg: 28 }); c.cilH(VC, 0, ym, z + r * 2.25, r * 1.45, ef, "z", { seg: 28 }); parafusos(c, GALV, 0, ym, z + r * 2.25 + ef * 0.7, 8, r * 1.24, 0.008, 0.02, "z");
      [-1, 1].forEach(function (s) { c.caixa(VC, s * r * 0.62, ym - 0.012, z + r * 3.1, 0.016, 0.024, r * 1.7); }); c.cilH(VC, 0, ym, z + r * 3.95, r * 0.8, 0.02, "z", { seg: 22 }); c.cilH(CR, 0, ym, z + r * 3.9, 0.012, r * 3.2, "z", { seg: 14 });
      var zv = z + r * 4.25, Rv = r * 2; c.empilhar(0, ym, zv, 0); try { c.torno(VC, 0, 0, 0, [[Rv, -0.011], [Rv + 0.011, 0], [Rv, 0.011], [Rv - 0.011, 0], [Rv, -0.011]], { seg: 40, rotX: 90 }); [0, 60, 120].forEach(function (g) { c.cilH(VC, 0, 0, 0, 0.009, 2 * Rv, "x", { seg: 10, rotZ: g }); }); } finally { c.desempilhar(); }
      [0, 60, 120].forEach(function (g) { var a = g * PI / 180; Mob.tubo(c, VC, [[-Math.cos(a) * Rv, ym - Math.sin(a) * Rv, zv], [Math.cos(a) * Rv, ym + Math.sin(a) * Rv, zv]], 0.008, { seg: 10 }); });
      /* corpo da válvula de alarme com a tampa de inspeção parafusada */
      var yv = (y2 + y3) / 2; c.torno(VC, 0, y2 + ef, z, [[r * 1.15, 0], [r * 1.7, (yv - y2) * 0.45], [r * 1.85, yv - y2 - ef], [r * 1.6, (yv - y2) * 1.45], [r * 1.12, y3 - y2 - 2 * ef]], { seg: 34 });
      c.cilH(VC, 0, yv, z + r * 1.75, r * 1.25, r * 0.9, "z", { seg: 30 }); c.cilH(VC, 0, yv, z + r * 2.25, r * 1.55, 0.022, "z", { seg: 32 }); c.elipsoide(VC, 0, yv, z + r * 2.32, r * 1.05, r * 1.05, r * 0.28, { seg: 26 }); parafusos(c, GALV, 0, yv, z + r * 2.32, 8, r * 1.36, 0.009, 0.022, "z");
      escrita(c, BR, "ALARME", 0, yv - r * 0.16, z + r * 2.32 + r * 0.285, r * 0.34, r * 1.6);
      /* manômetros: um da água que chega, um do sistema */
      function mano(y, sx) { c.cilH(LAT, sx * (r * 1.7 + 0.03), y, z, 0.009, 0.1, "x", { seg: 12 }); var xm = sx * (r * 1.7 + 0.085); c.cil(LAT, xm, y, z, 0.009, 0.06, { seg: 12 }); c.caixaR(LAT, xm, y + 0.02, z, 0.028, 0.022, 0.028, 0.004); var ya = y + 0.115; c.cilH(PT, xm, ya, z, 0.052, 0.03, "z", { seg: 32 }); c.cilH(BR, xm, ya, z + 0.0156, 0.046, 0.002, "z", { seg: 32 }); for (var a = -45; a <= 225; a += 30) { var q = a * PI / 180; c.caixa(PT, xm + Math.cos(q) * 0.038, ya + Math.sin(q) * 0.038 - 0.001, z + 0.0172, 0.009, 0.002, 0.0008, { rotZ: a }); } c.caixa(VM, xm + 0.008, ya + 0.008, z + 0.0178, 0.032, 0.002, 0.0008, { rotZ: 45 }); }
      mano(y2 + r * 1.1, 1); mano(y3 + r * 1.2, 1);
      /* dreno principal de 2 pol com registro angular, desce ao piso */
      var xd = -(r * 1.85 + 0.16), yd = y2 + r * 1.2; Mob.tubo(c, VC, [[-r * 1.3, yd, z], [xd + 0.05, yd, z], [xd + 0.015, yd - 0.015, z], [xd, yd - 0.05, z], [xd, 0.02, z]], 0.030, { seg: 16, reto: true }); c.cilH(LAT, xd + 0.085, yd, z, 0.042, 0.09, "x", { seg: 20 }); c.cilH(LAT, xd + 0.085, yd, z + 0.06, 0.018, 0.07, "z", { seg: 14 }); c.cilH(VC, xd + 0.085, yd, z + 0.1, 0.05, 0.012, "z", { seg: 24 });
      /* linha do alarme: câmara de retardo, pressostato e gongo hidráulico na parede */
      var xa = -(r * 1.85 + 0.3), yk = yv + 0.05; Mob.tubo(c, LAT, [[-r * 1.4, yv, z], [xa, yv, z], [xa, yk + 0.02, z]], 0.0105, { seg: 12, reto: true }); c.elipsoide(LAT, xa, yv, z, 0.017, 0.017, 0.017, { seg: 12 });
      c.torno(VC, xa, yk, z, [[0.02, 0], [0.062, 0.02], [0.07, 0.05], [0.07, 0.2], [0.062, 0.23], [0.02, 0.25]], { seg: 28 }); var yp = yk + 0.25; c.cil(LAT, xa, yp, z, 0.0105, 0.12, { seg: 12 }); c.caixaR("alumínio fundido", xa - 0.05, yp + 0.04, z, 0.075, 0.09, 0.06, 0.006); c.cilH(PT, xa - 0.05, yp + 0.03, z, 0.012, 0.02, "z", { seg: 10 }); escrita(c, PT, "PRESSOSTATO", xa - 0.05, yp + 0.08, z + 0.0308, 0.009, 0.068);
      var yg = yp + 0.24; Mob.tubo(c, LAT, [[xa, yp + 0.12, z], [xa, yg - 0.02, z], [xa, yg, z - 0.02], [xa, yg, 0.03]], 0.0105, { seg: 12, reto: true });
      c.cilH(VC, xa, yg, 0.012, 0.05, 0.024, "z", { seg: 24 }); c.torno(VC, xa, yg, 0.03, [[0.115, 0], [0.12, 0.012], [0.108, 0.034], [0.07, 0.048], [0.02, 0.052]], { seg: 40, rotX: 90 }); c.cilH(CR, xa, yg, 0.086, 0.012, 0.012, "z", { seg: 14 }); escrita(c, BR, "INCÊNDIO", xa, yg - 0.055, 0.0785, 0.018, 0.1);
    }
  });
  fam({
    id: "inc-antipanico", nome: "Barra antipânico (peça avulsa)", simbolo: "antipanico",
    descricao: "Barra antipânico para pôr em porta que já existe no projeto. A porta corta-fogo da biblioteca já tem o tipo com barra. Origem no piso, na face da folha, no centro da largura.",
    parametros: [P("Largura", "comprimento", 0.8, "Dimensões", "Comprimento da barra"), ALT("Altura_montagem", 1.0, "Do piso ao eixo da barra (NBR 11785 não lida: conferir)")],
    tipos: [T("barra-80", "Barra simples 80 cm", { Largura: 0.8 }, null, [1300.15, "ORSE-SE 05/2026 09736 (barra antipânico)"]), T("barra-100", "Barra simples 100 cm", { Largura: 1 }, null, [1300.15, "ORSE-SE 05/2026 09736 (barra antipânico)"])],
    gerar: function (c, v) {
      var L = v.Largura, y = num(v.Altura_montagem, 1); [-1, 1].forEach(function (s) { c.caixaR("metal preto", s * (L / 2 - 0.04), y - 0.09, 0.03, 0.07, 0.18, 0.06, 0.008, { k: 2 }); c.caixaR("metal preto", s * (L / 2 - 0.06), y - 0.015, 0.075, 0.03, 0.03, 0.05, 0.005); }); c.cilH(CR, 0, y, 0.1, 0.016, L - 0.06, "x", { seg: 20 });
    }
  });

  FM.registrar();
  var FamiliasIncSis = { IDS: IDS, MATERIAIS: NOVAS, DATA_PRECO: DATA, placa3d: placa3d, escrita: escrita };
  global.FamiliasIncSis = FamiliasIncSis;
  if (typeof module !== "undefined" && module.exports) module.exports = FamiliasIncSis;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
