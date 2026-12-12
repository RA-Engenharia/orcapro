/* =====================================================================
 * infaguatabelas.js — VALORES PADRÃO COM FONTE para a água correndo (INF-H1). Motor puro, ES5, sem DOM.
 * Fontes: (1) USDA-NRCS (SCS), Urban Hydrology for Small Watersheds, TR-55, 2ª edição, junho de 1986 (domínio público).
 *   n de Manning de escoamento em lâmina: tabela 3-1, p. 3-3.  CN por cobertura e grupo hidrológico A-D: tabelas 2-2a (p. 2-5) e 2-2c (p. 2-7).
 * (2) classes de perigo h·v: AIDR Guideline 7-3 (2017), tabelas 1 e 2, p. 11.
 * Os mesmos números estão em dados-fonte/infra/normas/tr55-1986.json e aidr-guideline-7-3-risco.json (com URL e data de leitura); tools/test-infagua.js confere que as duas cópias não divergem.
 * O programa só OFERECE um padrão editável por material: qual linha da tabela vale para o material da obra, e o grupo do solo, são decisão do projetista.
 * ===================================================================== */
(function (global) {
  "use strict";
  var DOC = "TR-55, USDA-NRCS, 2ª ed., jun/1986";
  var TAB = {
 "n_manning": [
  {
   "id": "n-liso",
   "tabela": "3-1",
   "descricao": "Superficies lisas (concreto, asfalto, cascalho ou solo nu)",
   "valor": 0.011,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-pousio",
   "tabela": "3-1",
   "descricao": "Pousio (sem residuo)",
   "valor": 0.05,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-cultivo-20",
   "tabela": "3-1",
   "descricao": "Solos cultivados, cobertura de residuo <= 20%",
   "valor": 0.06,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-cultivo-20mais",
   "tabela": "3-1",
   "descricao": "Solos cultivados, cobertura de residuo > 20%",
   "valor": 0.17,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-grama-curta",
   "tabela": "3-1",
   "descricao": "Grama: campo de grama curta (short grass prairie)",
   "valor": 0.15,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-grama-densa",
   "tabela": "3-1",
   "descricao": "Grama: gramineas densas (inclui gramados de bluegrass, buffalo grass, etc.)",
   "valor": 0.24,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-bermuda",
   "tabela": "3-1",
   "descricao": "Grama: bermudagrass",
   "valor": 0.41,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-campo-natural",
   "tabela": "3-1",
   "descricao": "Campo natural (range natural)",
   "valor": 0.13,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-mata-leve",
   "tabela": "3-1",
   "descricao": "Mata com sub-bosque leve",
   "valor": 0.4,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  },
  {
   "id": "n-mata-densa",
   "tabela": "3-1",
   "descricao": "Mata com sub-bosque denso",
   "valor": 0.8,
   "unidade": "adimensional (s/m^(1/3))",
   "pagina": "3-3"
  }
 ],
 "cn": [
  {
   "id": "cn-aberto-ruim",
   "tabela": "2-2a",
   "descricao": "Espaco aberto (gramados, parques), condicao ruim (cobertura de grama < 50%)",
   "A": 68,
   "B": 79,
   "C": 86,
   "D": 89,
   "pagina": "2-5"
  },
  {
   "id": "cn-aberto-regular",
   "tabela": "2-2a",
   "descricao": "Espaco aberto, condicao regular (grama 50% a 75%)",
   "A": 49,
   "B": 69,
   "C": 79,
   "D": 84,
   "pagina": "2-5"
  },
  {
   "id": "cn-aberto-boa",
   "tabela": "2-2a",
   "descricao": "Espaco aberto, condicao boa (grama > 75%)",
   "A": 39,
   "B": 61,
   "C": 74,
   "D": 80,
   "pagina": "2-5"
  },
  {
   "id": "cn-impermeavel",
   "tabela": "2-2a",
   "descricao": "Areas impermeaveis: estacionamentos pavimentados, telhados, acessos",
   "A": 98,
   "B": 98,
   "C": 98,
   "D": 98,
   "pagina": "2-5"
  },
  {
   "id": "cn-rua-meio-fio",
   "tabela": "2-2a",
   "descricao": "Ruas e estradas pavimentadas com meio-fio e galerias",
   "A": 98,
   "B": 98,
   "C": 98,
   "D": 98,
   "pagina": "2-5"
  },
  {
   "id": "cn-rua-vala",
   "tabela": "2-2a",
   "descricao": "Ruas e estradas pavimentadas com valas abertas",
   "A": 83,
   "B": 89,
   "C": 92,
   "D": 93,
   "pagina": "2-5"
  },
  {
   "id": "cn-cascalho",
   "tabela": "2-2a",
   "descricao": "Ruas e estradas de cascalho",
   "A": 76,
   "B": 85,
   "C": 89,
   "D": 91,
   "pagina": "2-5"
  },
  {
   "id": "cn-terra",
   "tabela": "2-2a",
   "descricao": "Ruas e estradas de terra",
   "A": 72,
   "B": 82,
   "C": 87,
   "D": 89,
   "pagina": "2-5"
  },
  {
   "id": "cn-recem-terraplenado",
   "tabela": "2-2a",
   "descricao": "Areas recem-terraplenadas (somente parte permeavel, sem vegetacao)",
   "A": 77,
   "B": 86,
   "C": 91,
   "D": 94,
   "pagina": "2-5"
  },
  {
   "id": "cn-pasto-regular",
   "tabela": "2-2c",
   "descricao": "Pasto, campo ou pastagem continua, condicao regular",
   "A": 49,
   "B": 69,
   "C": 79,
   "D": 84,
   "pagina": "2-7"
  },
  {
   "id": "cn-pasto-bom",
   "tabela": "2-2c",
   "descricao": "Pasto, campo ou pastagem continua, condicao boa",
   "A": 39,
   "B": 61,
   "C": 74,
   "D": 80,
   "pagina": "2-7"
  },
  {
   "id": "cn-capoeira-regular",
   "tabela": "2-2c",
   "descricao": "Mato (mistura de arbustos, ervas e capim, predominio de arbustos), condicao regular",
   "A": 35,
   "B": 56,
   "C": 70,
   "D": 77,
   "pagina": "2-7"
  },
  {
   "id": "cn-mata-regular",
   "tabela": "2-2c",
   "descricao": "Mata, condicao regular",
   "A": 36,
   "B": 60,
   "C": 73,
   "D": 79,
   "pagina": "2-7"
  }
 ]
};
  function porId(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; }
  /* por nome do material (sem acento, minúsculas): [padrão do nome, id do n, id do CN] — a primeira que casa vale */
  var REGRAS = [
    [/asfalt|pavimento|betuminos/, "n-liso", "cn-impermeavel"],
    [/concret|laje|telhado|cobertura imperme/, "n-liso", "cn-impermeavel"],
    [/brita|cascalho|pedregulho|saibro/, "n-liso", "cn-cascalho"],
    [/plataforma/, "n-liso", "cn-cascalho"],
    [/talude/, "n-grama-curta", "cn-aberto-regular"],
    [/gram|jardim|gramado/, "n-grama-densa", "cn-aberto-boa"],
    [/solo exposto|terra exposta|exposto|aterro|terraplen|solo nu/, "n-pousio", "cn-recem-terraplenado"],
    [/mata|floresta|bosque|arvore/, "n-mata-leve", "cn-mata-regular"],
    [/capoeira|arbust|mato/, "n-mata-leve", "cn-capoeira-regular"],
    [/pasto|campo/, "n-campo-natural", "cn-pasto-regular"],
    [/natural|terreno/, "n-campo-natural", "cn-pasto-regular"]
  ];
  function sa(s) { return String(s == null ? "" : s).toLowerCase().replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i").replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c"); }
  /* devolve {n, cn, nome do n, nome do CN, fonte} ou null se o nome não casa com nenhuma regra (então o usuário informa) */
  function padraoMaterial(nome, grupo) {
    var g = String(grupo || "B").toUpperCase(), s = sa(nome), i;
    if (["A", "B", "C", "D"].indexOf(g) < 0) g = "B";
    for (i = 0; i < REGRAS.length; i++) if (REGRAS[i][0].test(s)) {
      var rn = porId(TAB.n_manning, REGRAS[i][1]), rc = porId(TAB.cn, REGRAS[i][2]);
      return { n: rn.valor, cn: rc[g], grupo: g, linhaN: rn, linhaCN: rc,
        fonte: DOC + ": n = " + String(rn.valor).replace(".", ",") + " tab. " + rn.tabela + " p. " + rn.pagina + " (" + rn.descricao + "); CN = " + rc[g] + " (solo " + g + ") tab. " + rc.tabela + " p. " + rc.pagina + " (" + rc.descricao + ")" };
    }
    return null;
  }
  /* CLASSES DE PERIGO h·v (curvas combinadas H1-H6). Fonte: AIDR, Guideline 7-3 Flood Hazard, 2ª ed., 2017, tabelas 1 e 2, p. 11 (limites de Smith e Wasko, 2012, do ARR).
     Mesmos números de dados-fonte/infra/normas/aidr-guideline-7-3-risco.json. */
  var RISCO = [
 {
  "classe": "H1", "curta": "Em geral seguro",
  "dv_max": 0.3,
  "d_max": 0.3,
  "v_max": 2.0,
  "descricao": "Em geral seguro para veiculos, pessoas e edificios",
  "tabela": "2 (descricao na tabela 1)",
  "pagina": "11"
 },
 {
  "classe": "H2", "curta": "Inseguro para ve\u00edculos pequenos",
  "dv_max": 0.6,
  "d_max": 0.5,
  "v_max": 2.0,
  "descricao": "Inseguro para veiculos pequenos",
  "tabela": "2 (descricao na tabela 1)",
  "pagina": "11"
 },
 {
  "classe": "H3", "curta": "Inseguro p/ ve\u00edculos, crian\u00e7as e idosos",
  "dv_max": 0.6,
  "d_max": 1.2,
  "v_max": 2.0,
  "descricao": "Inseguro para veiculos, criancas e idosos",
  "tabela": "2 (descricao na tabela 1)",
  "pagina": "11"
 },
 {
  "classe": "H4", "curta": "Inseguro p/ ve\u00edculos e pessoas",
  "dv_max": 1.0,
  "d_max": 2.0,
  "v_max": 2.0,
  "descricao": "Inseguro para veiculos e pessoas",
  "tabela": "2 (descricao na tabela 1)",
  "pagina": "11"
 },
 {
  "classe": "H5", "curta": "Como H4, e edifica\u00e7\u00f5es com dano estrutural",
  "dv_max": 4.0,
  "d_max": 4.0,
  "v_max": 4.0,
  "descricao": "Inseguro para veiculos e pessoas; todas as edificacoes vulneraveis a dano estrutural; algumas menos robustas podem ruir",
  "tabela": "2 (descricao na tabela 1)",
  "pagina": "11"
 },
 {
  "classe": "H6", "curta": "Como H4, e edifica\u00e7\u00f5es em ru\u00edna",
  "dv_max": null,
  "d_max": null,
  "v_max": null,
  "descricao": "Inseguro para veiculos e pessoas; todas as edificacoes consideradas vulneraveis a ruina (D*V > 4,0 ou acima dos limites de H5)",
  "tabela": "2 (descricao na tabela 1)",
  "pagina": "11"
 }
];
  var RISCO_FONTE = "AIDR, Guideline 7-3 Flood Hazard, 2ª ed., 2017, tabelas 1 e 2, p. 11 (limites de Smith e Wasko, 2012, adotados no Australian Rainfall and Runoff)";
  /* classe 1..6 para profundidade d (m) e velocidade v (m/s): a menor classe cujos três limites a célula respeita; senão H6 */
  function classeRisco(d, v) {
    var dv = d * v, k;
    for (k = 0; k < RISCO.length - 1; k++) if (dv <= RISCO[k].dv_max && d <= RISCO[k].d_max && v <= RISCO[k].v_max) return k + 1;
    return RISCO.length;
  }
  /* o que o motor recebe em cfg.classesRisco: [[dv_max, d_max, v_max] × 5 classes]; acima da última é H6 */
  function limitesRisco() { return RISCO.slice(0, RISCO.length - 1).map(function (r) { return [r.dv_max, r.d_max, r.v_max]; }); }
  global.InfAguaTabelas = { dados: TAB, documento: DOC, padraoMaterial: padraoMaterial, risco: RISCO, riscoFonte: RISCO_FONTE, classeRisco: classeRisco, limitesRisco: limitesRisco };
  if (typeof module !== "undefined" && module.exports) module.exports = global.InfAguaTabelas;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : globalThis));
