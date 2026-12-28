/* =====================================================================
 * hidcatalogotg.js — COTAS DAS CONEXÕES TIGRE QUE O APP NÃO TINHA COMO PEÇA (26/12/2026, lote 15 do catálogo).
 * Fonte única: a tabela de cada página de produto do fabricante (tigre.com.br/produto/<endereço>), lida em 26/12/2026, em mm, como a
 * página traz. As letras ficam como lá; o SENTIDO de cada uma é leitura nossa (o desenho, quando existe, está em `desenho`) e vai para
 * o "Conferir" do tipo. Onde a página não tem desenho cotado, `desenho` é false.
 * Dados puros (ES5, Node-testável); marca só nos campos de fonte.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:fisica-inicio — medidas do fabricante; a fonte de cada tabela está no próprio registro */
  var DADOS = {
    fonte: "Tigre, página do produto", lidoEm: "26/12/2026", base: "https://www.tigre.com.br/produto/",
    /* bucha de redução longa série reforçada: A comprimento, B profundidade da bolsa, De externo da ponta, D da bolsa */
    buchaLongaSR: { pagina: "bucha-de-reducao-longa-serie-r", desenho: true, itens: { "26750601": { dn: 50, dn2: 40, A: 87.8, B: 37, De: 50.7, D: 40 } } },
    /* luva de correr série reforçada: A comprimento, D interno */
    luvaCorrerSR: { pagina: "luva-de-correr-serie-r", desenho: true, itens: { "100001315": { dn: 50, A: 82.5, D: 50.7 }, "26751985": { dn: 75, A: 85.9, D: 76.3 },
      "26752000": { dn: 100, A: 97.1, D: 102.7 }, "26752027": { dn: 150, A: 140, D: 150.5 } } },
    /* adaptador para caixa d'água com registro: A comprimento total, B da flange à boca da bolsa, C bitola, D Ø da flange, rosca, A1 altura da alavanca */
    adaptadorRegistro: { pagina: "adaptador-para-caixa-dagua-com-registro", desenho: false, itens: {
      "27955703": { dn: 20, A: 125.7, B: 72.6, D: 64.3, rosca: "1/2", A1: 43 }, "27955657": { dn: 25, A: 124, B: 75, D: 70.3, rosca: "3/4", A1: 43 },
      "27955673": { dn: 32, A: 139, B: 84, D: 79.6, rosca: "1", A1: 43 }, "27955738": { dn: 40, A: 164.4, B: 104.1, D: 87.4, rosca: "1 1/4", A1: 48, fora: true },
      "27955690": { dn: 50, A: 164, B: 106, D: 94.95, rosca: "1 1/2", A1: 48.1 } } },
    /* adaptador soldável com flanges livres (curto e longo): A comprimento, D a rosca, Dn Ø da flange */
    flangesCurto: { pagina: "adaptador-soldavel-com-flanges-livres-para-caixa-dagua", desenho: false, itens: {
      "22028081": { dn: 75, A: 250, rosca: "2 1/2", Dn: 175 }, "22028138": { dn: 85, A: 255, rosca: "3", Dn: 193 }, "22028189": { dn: 110, A: 275, rosca: "4", Dn: 220 } } },
    flangesLongo: { pagina: "adaptador-soldavel-longo-com-flanges-livres-para-caixa-dagua", desenho: false, itens: {
      "22048082": { dn: 75, A: 290, rosca: "2 1/2", Dn: 175 }, "22048139": { dn: 85, A: 295, rosca: "3", Dn: 193 }, "22048180": { dn: 110, A: 315, rosca: "4", Dn: 220 } } }
  };
  /* 28/12/2026: CAIXAS, RALOS E GRELHAS pelos PDFs oficiais (cada tabela diz a página). Fonte principal: "Catálogo técnico esgoto com cotas"
     de 2016 (desenho cotado); a ficha "Caixas e ralos" de 2019 confere os mesmos valores, salvo onde o "Conferir" do tipo diz o contrário.
     Os códigos são os da lista de preços atual; quando o catálogo de 2016 usa o mesmo código para outra variante, o "Conferir" avisa. */
  var FONTE_2016 = { fonte: "Tigre, Catálogo técnico de esgoto com cotas (2016)", edicao: "Catálogo de 2016", link: "https://tigresite.s3.amazonaws.com/2021/12/ct-esgoto.pdf" };
  /* grelhas: d desenho (1 ecológica, 2 cromada, 3 inox em onda, 4 abre e fecha), r redonda, l lado ou Ø externo (DE), C altura total, e espessura da placa, cor, bit bitola */
  var GRELHAS = { fonte: FONTE_2016, itens: {
    "27505333": { d: 1, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "branca", pag: 42 }, "27505376": { d: 1, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "branca", pag: 42 },
    "27505007": { d: 1, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "branca", pag: 42 }, "27505040": { d: 1, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "branca", pag: 42 },
    "27505406": { d: 2, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "cromada", pag: 44 }, "27505457": { d: 2, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "cromada", pag: 44 },
    "27505112": { d: 2, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "cromada", pag: 44 }, "27505155": { d: 2, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "cromada", pag: 44 },
    "27471340": { d: 3, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "inox", pag: 44 }, "27471357": { d: 3, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "inox", pag: 44 },
    "27471349": { d: 3, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "inox", pag: 44 }, "27471367": { d: 3, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "inox", pag: 44 },
    "27505708": { d: 4, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "branca", pag: 45, eSemCota: true }, "27505724": { d: 4, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "branca", pag: 45 },
    "27505716": { d: 4, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "branca", pag: 45 }, "27505732": { d: 4, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "branca", pag: 45 },
    "27501508": { d: 4, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "titanio", pag: 45 },
    "27501516": { d: 4, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "titanio", pag: 45 }, "27501532": { d: 4, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "titanio", pag: 45 },
    "27502300": { d: 4, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "cromada", pag: 46 },
    "27502318": { d: 4, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "cromada", pag: 46 }, "27502334": { d: 4, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "cromada", pag: 46 } } };
  /* tampas cegas: l lado ou Ø, d Ø (ou lado) do encaixe embaixo, C altura total (0 = o catálogo não cota), e espessura */
  var TAMPAS = { fonte: FONTE_2016, itens: {
    "27671004": { r: 1, bit: 100, l: 100, d: 96.9, C: 0, e: 3.5, pag: 46 }, "27682502": { r: 1, bit: 250, l: 250.5, d: 237, C: 13, e: 3, pag: 46 },
    "27651151": { r: 0, bit: 150, l: 150.2, d: 136.6, C: 9, e: 3.5, pag: 46 } } };
  /* porta-grelhas: redondo (DE aba, d boca, C altura, e aba); quadrado para redonda (A lado, B boca); quadrado para quadrada (A lado, B encaixe da grelha) */
  var PORTA_GRELHAS = { fonte: FONTE_2016, itens: {
    "27621007": { t: 1, bit: 100, A: 107, B: 97.5, C: 21.5, e: 6.5, cor: "branca", pag: 47 }, "27621163": { t: 1, bit: 150, A: 156.5, B: 151.6, C: 22, e: 7, cor: "branca", pag: 47 },
    "27651003": { t: 1, bit: 100, A: 107, B: 97.5, C: 21.5, e: 6.5, cor: "prata", pag: 47 }, "27621228": { t: 1, bit: 150, A: 156.5, B: 151.6, C: 22, e: 7, cor: "prata", pag: 47 },
    "27591167": { t: 2, bit: 100, A: 110.5, B: 97.5, C: 21, e: 6, cor: "branca", pag: 47 },
    "27611222": { t: 3, bit: 100, A: 100, B: 95, C: 22, e: 0, cor: "branca", pag: 47 }, "27591183": { t: 3, bit: 150, A: 155.5, B: 150.8, C: 22, e: 0, cor: "branca", pag: 47 },
    "27611249": { t: 3, bit: 100, A: 100, B: 95, C: 22, e: 0, cor: "prata", pag: 47 }, "27591205": { t: 3, bit: 150, A: 155.5, B: 150.8, C: 22, e: 0, cor: "prata", pag: 47, outroCodigo: "27611205" } } };
  /* ralo cônico: DE aba, D interno da boca, A altura, F profundidade da bolsa de saída, d saída */
  var RALO_CONICO = { fonte: FONTE_2016, itens: { "27258824": { DE: 103, D: 97.5, A: 37, F: 18, d: 40, pag: 48 } } };
  /* corpo do ralo cilíndrico (branco, sem grelha): A altura, D boca, d saída, DE externo do CORPO, F profundidade da bolsa; colar = Ø externo da boca, da família do fabricante (tigre-cotas-rfa.json), não está no desenho */
  var RALO_CILINDRICO = { fonte: FONTE_2016, itens: { "27279503": { A: 52, D: 101.6, d: 40, DE: 103.8, F: 31, colar: 107, pag: 42 } } };
  /* ralo quadrado: DE (L2 no desenho) boca, D (F no desenho) saliência da ponta, A altura, F (L no desenho) lado do corpo, d saída lateral. ⚠ a tabela de 2016 troca as letras entre si: o número vale pelo desenho. L1 (borda por fora) é da ficha de caixas e ralos 2019, corpo do ralo quadrado */
  var RALO_QUADRADO = { fonte: FONTE_2016, itens: {
    "27289207": { L1: 103.8, L2: 99.5, F: 25, A: 53, L: 94.8, d: 37, grelha: 1, pag: 48 }, "27289279": { L1: 103.8, L2: 99.5, F: 25, A: 53, L: 94.8, d: 37, grelha: 3, pag: 48 },
    "27289231": { L1: 103.8, L2: 99.5, F: 25, A: 53, L: 94.8, d: 37, grelha: 0, pag: 48 } } };
  /* ralo com saída articulada 100 x 40: B profundidade do encaixe, colar altura do colar (família do fabricante), D Ø, d saída, H altura total, b profundidade da bolsa, h altura do corpo */
  var RALO_ARTICULADO = { fonte: FONTE_2016, itens: { "27279210": { colar: 24.2, B: 15.7, D: 101.6, d: 40, H: 84.5, b: 18, h: 73, pag: 48 } } };
  /* caixa sifonada Girafácil: D Ø, H altura total, F (fecho hídrico, leitura nossa), d1 saída, d2 entradas (5 de DN 40, o topo gira 360°); g grelha (0 sem, 1 branca, 3 inox), r redonda */
  var GIRAFACIL = { fonte: FONTE_2016, itens: (function () {
    var p = { D: 101.6, F: 50.5, H: 141.5, d1: 50.7, d2: 40, bit: 100, pag: 40 }, g = { D: 150.3, F: 50.5, H: 173, d1: 75.5, d2: 40, bit: 150, pag: 40 }, out = {};
    function um(base, cod, gr, r) { var o = {}, k; for (k in base) o[k] = base[k]; o.g = gr; o.r = r; out[cod] = o; }
    um(p, "27038107", 1, 0); um(p, "27038158", 1, 1); um(p, "27038358", 3, 0); um(p, "27150250", 0, 0);
    um(g, "27038450", 1, 0); um(g, "27038506", 1, 1); um(g, "27038564", 3, 0); um(g, "27150276", 0, 0);
    return out;
  })() };
  /* antiespuma: B espessura do disco, D Ø, L largura do bico, H altura (do desenho, só na ficha de 2019) */
  var ANTIESPUMA = { fonte: FONTE_2016, itens: { "27161006": { bit: 100, B: 6.3, D: 91, L: 50, H: 77.3, pag: 49 }, "27161502": { bit: 150, B: 6.3, D: 134.5, L: 50, H: 77.3, pag: 49 } } };
  /* anti-infiltração: C profundidade, D bolsa, DE ponta, D1 aba, E altura acima da aba */
  var ANTI_INFILTRACAO = { fonte: FONTE_2016, itens: { "27151000": { bit: 100, C: 40, D: 101.6, DE: 97.8, D1: 218.1, E: 24, pag: 49 }, "27151507": { bit: 150, C: 40.5, D: 147, DE: 142.6, D1: 273.5, E: 24.5, pag: 49 } } };
  /* luva simples com fixadores: D Ø, H altura, h2 altura acima das orelhas */
  var LUVA_FIXADORES = { fonte: FONTE_2016, itens: { "26321654": { bit: 100, D: 101.6, H: 67.7, h2: 40.5, pag: 49 }, "26321662": { bit: 150, D: 150, H: 57, h2: 27, pag: 49 } } };
  /* prolongamento da caixa sifonada: A comprimento, e parede, DE externo */
  var PROLONGAMENTO = { fonte: FONTE_2016, itens: { "27307507": { bit: 100, A: 200, e: 1.8, DE: 101.6, pag: 49 }, "27309003": { bit: 250, A: 200, e: 3, DE: 250, pag: 49 } } };
  /* adaptador do ralo linear para caixa sifonada: D1 bolsa de cima, D2 Ø, H altura, H1 bolsa */
  var ADAPTADOR_LINEAR = { fonte: FONTE_2016, itens: { "27265456": { bit: 100, D1: 40, D2: 101.6, H: 32, H1: 16, pag: 57 }, "27265464": { bit: 150, D1: 40, D2: 150.2, H: 32, H1: 16, pag: 57 } } };
  DADOS.grelhas = GRELHAS; DADOS.tampas = TAMPAS; DADOS.portaGrelhas = PORTA_GRELHAS; DADOS.raloConico = RALO_CONICO; DADOS.raloCilindrico = RALO_CILINDRICO;
  DADOS.raloQuadrado = RALO_QUADRADO; DADOS.raloArticulado = RALO_ARTICULADO; DADOS.girafacil = GIRAFACIL; DADOS.antiespuma = ANTIESPUMA;
  DADOS.antiInfiltracao = ANTI_INFILTRACAO; DADOS.luvaFixadores = LUVA_FIXADORES; DADOS.prolongamento = PROLONGAMENTO; DADOS.adaptadorLinear = ADAPTADOR_LINEAR;
  /* hid:fisica-fim */
  var HidCatalogoTG = { DADOS: DADOS };
  global.HidCatalogoTG = HidCatalogoTG;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCatalogoTG;
})(typeof window !== "undefined" ? window : this);
