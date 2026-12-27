/* =====================================================================
 * hidcatalogoam.js — COTAS DOS ACESSÓRIOS DN 300 DA CAIXA AMANCO QUE O APP NÃO TINHA (26/12/2026, lote 16 do catálogo).
 * Fonte única: ficha técnica "Caixa de Gordura e de Inspeção" FTC000003, revisão agosto/2024, em mm, como a ficha traz. As letras ficam
 * como lá; o SENTIDO de cada uma é leitura nossa do desenho e vai para o "Conferir" do tipo. Dados puros (ES5, Node-testável).
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:fisica-inicio — medidas do fabricante; a fonte de cada tabela está no próprio registro */
  var DADOS = {
    fonte: "Amanco Wavin, ficha FTC000003 (08/2024)", lidoEm: "26/12/2026",
    link: "https://mediahub.wavin.com/m/39134152730601d7/original/FT-Caixa-de-Gordura-e-Inspecao.pdf",
    /* tampa e porta-tampa: A largura na aba, B largura do corpo, C altura total, D altura acima da aba */
    tampa: { pag: 10, itens: { "13151": { A: 361, B: 321, C: 64, D: 47 } } },
    /* prolongador: A comprimento total, B Ø da bolsa, C comprimento abaixo da bolsa, D Ø do tubo */
    prolongador: { pag: 11, itens: { "70900": { A: 200, B: 307, C: 170, D: 300 }, "70901": { A: 420, B: 307, C: 390, D: 300 } } },
    /* cesto de limpeza: A largura, B altura com a alça, C altura sem a alça */
    cesto: { pag: 8, itens: { "21522": { A: 324, B: 493, C: 363 } } },
    /* sifonagem (reposição) DN 100: A largura, B altura total, C altura do lado direito, D Ø do tubo, E altura do lado esquerdo, F avanço da saída, G Ø da saída */
    sifonagem: { pag: 10, itens: { "22109": { dn: 100, A: 121.3, B: 346.3, C: 249.2, D: 94, E: 199.7, F: 24.2, G: 93.6 } } }
  };
  /* hid:fisica-fim */
  var HidCatalogoAM = { DADOS: DADOS };
  global.HidCatalogoAM = HidCatalogoAM;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCatalogoAM;
})(typeof window !== "undefined" ? window : this);
