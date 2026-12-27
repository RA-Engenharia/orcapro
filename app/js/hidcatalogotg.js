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
  /* hid:fisica-fim */
  var HidCatalogoTG = { DADOS: DADOS };
  global.HidCatalogoTG = HidCatalogoTG;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCatalogoTG;
})(typeof window !== "undefined" ? window : this);
