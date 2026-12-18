/* =====================================================================
 * GERADO por tools/gerar-telhas-fab.js — NÃO EDITE À MÃO (refaça pelo script).
 * Fonte: dados-fonte/telhas-catalogos/telhas-pesquisa-2026-12.json (56 telhas de fabricante,
 * catálogos públicos lidos em 12/2026; cada número traz a URL e a página).
 * O js/bimtelhado.js registra cada uma como TIPO de telhado (com a telha de catálogo) e soma as cores
 * de `CORES_EXTRA` às telhas que já existiam. Cor `aproximado: true` = tom pelo nome (o catálogo não dá RAL).
 * ===================================================================== */
(function (global) {
  "use strict";
  var TELHAS_FAB = [
   {
    "id": "fab-tuper-tpr-calandrada-17",
    "rotulo": "TPR Calandrada 17 0,65 mm (Tuper)",
    "grupo": "Metálica — calandrada",
    "camadas": [
     {
      "rotulo": "TPR Calandrada 17 (ondulada calandrada)",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00065
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "calandrada",
     "forma": "ondulada",
     "fabricante": "Tuper",
     "produto": "TPR Calandrada 17 (ondulada calandrada)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.65
     ],
     "espessuraMm": 0.65,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.988,
     "dimensoes": null,
     "comprimentos": {
      "max_mm": 5000,
      "obs": "sob consulta"
     },
     "perfil": {
      "passo": 0.076,
      "altura": 0.017,
      "esp": 0.00065,
      "partida": true,
      "fonte": "catálogo: altura 17 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Branco",
       "ral": "RAL 9003",
       "codigo": null,
       "hex": "#F4F4F4",
       "hexDeRal": true
      },
      {
       "nome": "Preto",
       "ral": "RAL 9004",
       "codigo": null,
       "hex": "#2B2B2C",
       "hexDeRal": true
      },
      {
       "nome": "Cinza Claro",
       "ral": "RAL 7035",
       "codigo": null,
       "hex": "#D7D7D7",
       "hexDeRal": true
      },
      {
       "nome": "Cinza",
       "ral": "RAL 7040",
       "codigo": null,
       "hex": "#9DA1AA",
       "hexDeRal": true
      },
      {
       "nome": "Azul",
       "ral": "RAL 5010",
       "codigo": null,
       "hex": "#0E294B",
       "hexDeRal": true
      },
      {
       "nome": "Verde",
       "ral": "RAL 6002",
       "codigo": null,
       "hex": "#325928",
       "hexDeRal": true
      },
      {
       "nome": "Amarelo",
       "ral": "RAL 1023",
       "codigo": null,
       "hex": "#F0CA00",
       "hexDeRal": true
      },
      {
       "nome": "Laranja",
       "ral": "RAL 2009",
       "codigo": null,
       "hex": "#E25303",
       "hexDeRal": true
      },
      {
       "nome": "Vermelho",
       "ral": "RAL 3000",
       "codigo": null,
       "hex": "#AF2B1E",
       "hexDeRal": true
      }
     ],
     "coresTexto": [],
     "fonte": "Tuper — https://tuper-prd.s3.sa-east-1.amazonaws.com/uploads/2021/08/TUP_124_AF_Catalogo_Telhas_e_Perfis_11_WEB_Spread.pdf, PDF p.10 (impressa 19); largura útil p.12; cores p.4",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tuper-catalogo-telhas-perfis.pdf",
     "obs": "Espessura mínima 0,65 mm. Raio mínimo: não encontrado (catálogo traz só a fórmula da flecha do arco h=f(r,b)). TPR 17 recomendada para coberturas em arco, inclinação mínima recomendável 20% (versão reta). Cores pré-pintadas aço 0,43/0,50/0,65 mm; backer cinza claro.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tuper-tpr-calandrada-17)"
    }
   },
   {
    "id": "fab-tuper-tpr-multidobra-35",
    "rotulo": "TPR Multidobras 35 0,43 mm (Tuper)",
    "grupo": "Metálica — multidobra",
    "camadas": [
     {
      "rotulo": "TPR Multidobras 35",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00043
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "multidobra",
     "forma": "trapezoidal",
     "fabricante": "Tuper",
     "produto": "TPR Multidobras 35",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.43,
      0.5,
      0.65
     ],
     "espessuraMm": 0.43,
     "raioMinM": 0.25,
     "raioMinPorEspM": null,
     "raioFonte": "Tuper — https://tuper-prd.s3.sa-east-1.amazonaws.com/uploads/2021/08/TUP_124_AF_Catalogo_Telhas_e_Perfis_11_WEB_Spread.pdf, PDF p.11 (impressa 21); largura útil p.12; cores p.4",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 1.05,
     "dimensoes": null,
     "comprimentos": {
      "LR1_min_mm": 400,
      "LR2_min_mm": 100,
      "LC": "R x ângulo / 57,3",
      "LT": "LC + LR1 + LR2",
      "angulo_interno": "variação de 7° em 7°, limite 175°",
      "obs": "comprimento limitado por transporte/manuseio"
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.035,
      "esp": 0.00043,
      "partida": true,
      "fonte": "catálogo: altura 35 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Branco",
       "ral": "RAL 9003",
       "codigo": null,
       "hex": "#F4F4F4",
       "hexDeRal": true
      },
      {
       "nome": "Preto",
       "ral": "RAL 9004",
       "codigo": null,
       "hex": "#2B2B2C",
       "hexDeRal": true
      },
      {
       "nome": "Cinza Claro",
       "ral": "RAL 7035",
       "codigo": null,
       "hex": "#D7D7D7",
       "hexDeRal": true
      },
      {
       "nome": "Cinza",
       "ral": "RAL 7040",
       "codigo": null,
       "hex": "#9DA1AA",
       "hexDeRal": true
      },
      {
       "nome": "Azul",
       "ral": "RAL 5010",
       "codigo": null,
       "hex": "#0E294B",
       "hexDeRal": true
      },
      {
       "nome": "Verde",
       "ral": "RAL 6002",
       "codigo": null,
       "hex": "#325928",
       "hexDeRal": true
      },
      {
       "nome": "Amarelo",
       "ral": "RAL 1023",
       "codigo": null,
       "hex": "#F0CA00",
       "hexDeRal": true
      },
      {
       "nome": "Laranja",
       "ral": "RAL 2009",
       "codigo": null,
       "hex": "#E25303",
       "hexDeRal": true
      },
      {
       "nome": "Vermelho",
       "ral": "RAL 3000",
       "codigo": null,
       "hex": "#AF2B1E",
       "hexDeRal": true
      }
     ],
     "coresTexto": [],
     "fonte": "Tuper — https://tuper-prd.s3.sa-east-1.amazonaws.com/uploads/2021/08/TUP_124_AF_Catalogo_Telhas_e_Perfis_11_WEB_Spread.pdf, PDF p.11 (impressa 21); largura útil p.12; cores p.4",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tuper-catalogo-telhas-perfis.pdf",
     "obs": "Trecho reto + curvo (estampagem transversal em pontos próximos). Ângulos de 15° a 175° conforme projeto. Espessuras = linha pré-pintada (p.4); espessura específica da multidobra: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tuper-tpr-multidobra-35)"
    }
   },
   {
    "id": "fab-tuper-tpr-multidobra-40",
    "rotulo": "TPR Multidobras 40 0,43 mm (Tuper)",
    "grupo": "Metálica — multidobra",
    "camadas": [
     {
      "rotulo": "TPR Multidobras 40",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00043
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "multidobra",
     "forma": "trapezoidal",
     "fabricante": "Tuper",
     "produto": "TPR Multidobras 40",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.43,
      0.5,
      0.65
     ],
     "espessuraMm": 0.43,
     "raioMinM": 0.33,
     "raioMinPorEspM": null,
     "raioFonte": "Tuper — https://tuper-prd.s3.sa-east-1.amazonaws.com/uploads/2021/08/TUP_124_AF_Catalogo_Telhas_e_Perfis_11_WEB_Spread.pdf, PDF p.11 (impressa 21); largura útil p.12; cores p.4",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.98,
     "dimensoes": null,
     "comprimentos": {
      "LR1_min_mm": 400,
      "LR2_min_mm": 100,
      "LC": "R x ângulo / 57,3",
      "LT": "LC + LR1 + LR2",
      "angulo_interno": "variação de 5° em 5°, limite 180°"
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.00043,
      "partida": true,
      "fonte": "catálogo: altura 40 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Branco",
       "ral": "RAL 9003",
       "codigo": null,
       "hex": "#F4F4F4",
       "hexDeRal": true
      },
      {
       "nome": "Preto",
       "ral": "RAL 9004",
       "codigo": null,
       "hex": "#2B2B2C",
       "hexDeRal": true
      },
      {
       "nome": "Cinza Claro",
       "ral": "RAL 7035",
       "codigo": null,
       "hex": "#D7D7D7",
       "hexDeRal": true
      },
      {
       "nome": "Cinza",
       "ral": "RAL 7040",
       "codigo": null,
       "hex": "#9DA1AA",
       "hexDeRal": true
      },
      {
       "nome": "Azul",
       "ral": "RAL 5010",
       "codigo": null,
       "hex": "#0E294B",
       "hexDeRal": true
      },
      {
       "nome": "Verde",
       "ral": "RAL 6002",
       "codigo": null,
       "hex": "#325928",
       "hexDeRal": true
      },
      {
       "nome": "Amarelo",
       "ral": "RAL 1023",
       "codigo": null,
       "hex": "#F0CA00",
       "hexDeRal": true
      },
      {
       "nome": "Laranja",
       "ral": "RAL 2009",
       "codigo": null,
       "hex": "#E25303",
       "hexDeRal": true
      },
      {
       "nome": "Vermelho",
       "ral": "RAL 3000",
       "codigo": null,
       "hex": "#AF2B1E",
       "hexDeRal": true
      }
     ],
     "coresTexto": [],
     "fonte": "Tuper — https://tuper-prd.s3.sa-east-1.amazonaws.com/uploads/2021/08/TUP_124_AF_Catalogo_Telhas_e_Perfis_11_WEB_Spread.pdf, PDF p.11 (impressa 21); largura útil p.12; cores p.4",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tuper-catalogo-telhas-perfis.pdf",
     "obs": "Mesma observação de espessura da TPR 35.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tuper-tpr-multidobra-40)"
    }
   },
   {
    "id": "fab-ananda-calandrada-trapezoidal-at25",
    "rotulo": "Telha Calandrada Trapezoidal AT25/1020 0,65 mm (Ananda Metais)",
    "grupo": "Metálica — calandrada",
    "camadas": [
     {
      "rotulo": "Telha Calandrada Trapezoidal AT25/1020",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00065
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "calandrada",
     "forma": "trapezoidal",
     "fabricante": "Ananda Metais",
     "produto": "Telha Calandrada Trapezoidal AT25/1020",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.65
     ],
     "espessuraMm": 0.65,
     "raioMinM": 40,
     "raioMinPorEspM": null,
     "raioFonte": "Ananda Metais — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-ananda-telhas.pdf, PDF p.14",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 1.02,
     "dimensoes": null,
     "comprimentos": {
      "max_mm": 10000
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.025,
      "esp": 0.00065,
      "partida": true,
      "fonte": "catálogo: altura 25 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Ananda Metais — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-ananda-telhas.pdf, PDF p.14",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/ananda-catalogo-telhas-2016.pdf",
     "obs": "'comprimento máximo é de 10 m com raio igual ou maior a 40.000 mm'; espessura mínima 0,65 mm. Catálogo de 2016 hospedado por revenda (famsteel), conferir edição atual. Cores Ananda: códigos P02–P17 sem nome (p.19), já registrados no sistema.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id ananda-calandrada-trapezoidal-at25)"
    }
   },
   {
    "id": "fab-ananda-calandrada-ondulada-at17",
    "rotulo": "Telha Ondulada Calandrada 0,65 mm (Ananda Metais)",
    "grupo": "Metálica — calandrada",
    "camadas": [
     {
      "rotulo": "Telha Ondulada Calandrada (AT17)",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00065
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "calandrada",
     "forma": "ondulada",
     "fabricante": "Ananda Metais",
     "produto": "Telha Ondulada Calandrada (AT17)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.65
     ],
     "espessuraMm": 0.65,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.076,
      "altura": 0.017,
      "esp": 0.00065,
      "partida": true,
      "fonte": "catálogo: altura 17 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Ananda Metais — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-ananda-telhas.pdf, PDF p.14",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/ananda-catalogo-telhas-2016.pdf",
     "obs": "Espessura mínima 0,65 mm. Raio: a figura traz 'RAIO MAIOR OU IGUAL A 160…0 mm' com o texto partido na extração (provável 1.600 mm) — NÃO confirmado, ver figura p.14 antes de usar.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id ananda-calandrada-ondulada-at17)"
    }
   },
   {
    "id": "fab-ananda-multidobra",
    "rotulo": "Telha Multidobra (Ananda Metais)",
    "grupo": "Metálica — multidobra",
    "camadas": [
     {
      "rotulo": "Telha Multidobra",
      "material": "Aço galvalume pré-pintado",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "multidobra",
     "forma": "trapezoidal",
     "fabricante": "Ananda Metais",
     "produto": "Telha Multidobra",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": 0.35,
     "raioMinPorEspM": null,
     "raioFonte": "Ananda Metais — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-ananda-telhas.pdf, PDF p.15",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": {
      "arco_min_sem_sobreposicao_mm": 150,
      "CT": "CA + LR1 + LR2 <= 4000 mm",
      "angulo_interno": "70° a 180°"
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.0005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Ananda Metais — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-ananda-telhas.pdf, PDF p.15",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/ananda-catalogo-telhas-2016.pdf",
     "obs": "Tabela diz 'Raio Mínimo 350º com 180º' (unidade da linha = mm; leitura: R mín. 350 mm para 180°). Dobras transversais na chapa; uso típico cobertura→fechamento sem calha. Perfil base: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id ananda-multidobra)"
    }
   },
   {
    "id": "fab-regional-rtc-multidobra",
    "rotulo": "RTC Multidobra 0,5 mm (Regional Telhas)",
    "grupo": "Metálica — multidobra",
    "camadas": [
     {
      "rotulo": "RTC Multidobra (perfis RT 25, RT 35, RT 40)",
      "material": "Aço galvalume pré-pintado",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "multidobra",
     "forma": "trapezoidal",
     "fabricante": "Regional Telhas",
     "produto": "RTC Multidobra (perfis RT 25, RT 35, RT 40)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.5,
      0.95
     ],
     "espessuraMm": 0.5,
     "raioMinM": 0.3,
     "raioMinPorEspM": null,
     "raioFonte": "Regional Telhas — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-regional-telhas.pdf, PDF p.6 (multidobra); p.8 (tabela RAL)",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": {
      "angulo_interno": "15° a 180°, de 5° em 5°",
      "LC": "R x ângulo / 57,3",
      "LR_min_sem_sobreposicao_mm": 200,
      "LR_min_com_sobreposicao_mm": 400,
      "LR_max_mm": 2500,
      "LT_max_mm": 5000,
      "angulo_dobra": "5°"
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.0005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "RAL 6002",
       "ral": "RAL 6002",
       "codigo": null,
       "hex": "#325928",
       "hexDeRal": true
      },
      {
       "nome": "RAL 7035",
       "ral": "RAL 7035",
       "codigo": null,
       "hex": "#D7D7D7",
       "hexDeRal": true
      },
      {
       "nome": "RAL 9003",
       "ral": "RAL 9003",
       "codigo": null,
       "hex": "#F4F4F4",
       "hexDeRal": true
      },
      {
       "nome": "RAL 1023",
       "ral": "RAL 1023",
       "codigo": null,
       "hex": "#F0CA00",
       "hexDeRal": true
      },
      {
       "nome": "RAL 3000",
       "ral": "RAL 3000",
       "codigo": null,
       "hex": "#AF2B1E",
       "hexDeRal": true
      },
      {
       "nome": "RAL 5010",
       "ral": "RAL 5010",
       "codigo": null,
       "hex": "#0E294B",
       "hexDeRal": true
      }
     ],
     "coresTexto": [],
     "fonte": "Regional Telhas — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-regional-telhas.pdf, PDF p.6 (multidobra); p.8 (tabela RAL)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/regionaltelhas-catalogo.pdf",
     "obs": "Espessura da chapa entre 0,50 e 0,95 mm (faixa). Larguras úteis dos perfis RT: não encontrado nesta página. Página AECweb da mesma empresa confirma os dados: https://www.aecweb.com.br/produto/telha-multidobra-regional-telhas/15692",
     "pesquisa": "pesquisa de catálogos 12/2026 (id regional-rtc-multidobra)"
    }
   },
   {
    "id": "fab-regional-rtc-calandrada-rt17",
    "rotulo": "RTC Calandrada Ondulada 0,65 mm (Regional Telhas)",
    "grupo": "Metálica — calandrada",
    "camadas": [
     {
      "rotulo": "RTC Calandrada Ondulada (RT 17)",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00065
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "calandrada",
     "forma": "ondulada",
     "fabricante": "Regional Telhas",
     "produto": "RTC Calandrada Ondulada (RT 17)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.65,
      0.95
     ],
     "espessuraMm": 0.65,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.98,
     "dimensoes": null,
     "comprimentos": {
      "A_max_mm": 6000,
      "B_min_mm": 600,
      "C": "sob consulta"
     },
     "perfil": {
      "passo": 0.076,
      "altura": 0.017,
      "esp": 0.00065,
      "partida": true,
      "fonte": "catálogo: altura 17 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "RAL 6002",
       "ral": "RAL 6002",
       "codigo": null,
       "hex": "#325928",
       "hexDeRal": true
      },
      {
       "nome": "RAL 7035",
       "ral": "RAL 7035",
       "codigo": null,
       "hex": "#D7D7D7",
       "hexDeRal": true
      },
      {
       "nome": "RAL 9003",
       "ral": "RAL 9003",
       "codigo": null,
       "hex": "#F4F4F4",
       "hexDeRal": true
      },
      {
       "nome": "RAL 1023",
       "ral": "RAL 1023",
       "codigo": null,
       "hex": "#F0CA00",
       "hexDeRal": true
      },
      {
       "nome": "RAL 3000",
       "ral": "RAL 3000",
       "codigo": null,
       "hex": "#AF2B1E",
       "hexDeRal": true
      },
      {
       "nome": "RAL 5010",
       "ral": "RAL 5010",
       "codigo": null,
       "hex": "#0E294B",
       "hexDeRal": true
      }
     ],
     "coresTexto": [],
     "fonte": "Regional Telhas — https://blog.famsteel.com.br/wp-content/uploads/2016/12/catalogo-regional-telhas.pdf, PDF p.6; cores p.8",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/regionaltelhas-catalogo.pdf",
     "obs": "Faixa de espessura 0,65–0,95 mm. Cotas A/B/C da figura sem legenda (A provável corda/comprimento). Raio: não encontrado. Largura útil 980 vem do nome do perfil RT 17/980.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id regional-rtc-calandrada-rt17)"
    }
   },
   {
    "id": "fab-panatlantica-tc17-calandra",
    "rotulo": "Telha TC17 Calandra Ondulada 0,65 mm (Panatlântica)",
    "grupo": "Metálica — calandrada",
    "camadas": [
     {
      "rotulo": "Telha TC17 Calandra Ondulada",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00065
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "calandrada",
     "forma": "ondulada",
     "fabricante": "Panatlântica",
     "produto": "Telha TC17 Calandra Ondulada",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.65
     ],
     "espessuraMm": 0.65,
     "raioMinM": 1,
     "raioMinPorEspM": null,
     "raioFonte": "Panatlântica — https://www.aecweb.com.br/produto/telha-tc17-calandra-ondulada/14797, página web",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.076,
      "altura": 0.017,
      "esp": 0.00065,
      "partida": true,
      "fonte": "catálogo: altura 17 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Panatlântica — https://www.aecweb.com.br/produto/telha-tc17-calandra-ondulada/14797, página web",
     "pdfLocal": null,
     "obs": "Espessura mínima 0,65 mm (menores comprometem a estética). Cores, comprimentos: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id panatlantica-tc17-calandra)"
    }
   },
   {
    "id": "fab-gravia-grc17-calandrada",
    "rotulo": "Telha Calandrada Ondulada GRC-17 0,65 mm (Gravia)",
    "grupo": "Metálica — calandrada",
    "camadas": [
     {
      "rotulo": "Telha Calandrada Ondulada GRC-17",
      "material": "Aço galvalume pré-pintado",
      "e": 0.00065
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "calandrada",
     "forma": "ondulada",
     "fabricante": "Gravia",
     "produto": "Telha Calandrada Ondulada GRC-17",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.65,
      0.95
     ],
     "espessuraMm": 0.65,
     "raioMinM": 1.2,
     "raioMinPorEspM": null,
     "raioFonte": "Gravia — https://www.aecweb.com.br/produto/telha-calandrada-ondulada-grc-17/17694, página web",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.99,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.076,
      "altura": 0.017,
      "esp": 0.00065,
      "partida": true,
      "fonte": "catálogo: altura 17 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Gravia — https://www.aecweb.com.br/produto/telha-calandrada-ondulada-grc-17/17694, página web",
     "pdfLocal": null,
     "obs": "Faixa 0,65–0,95 mm; raio mínimo varia com a espessura (tabela não publicada). Largura útil 990 mm (recobrimento simples) / 914 mm (recobrimento duplo). Pré-pintada 1 ou 2 faces; cores: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id gravia-grc17-calandrada)"
    }
   },
   {
    "id": "fab-perfilor-lr-17",
    "rotulo": "Telha LR-17 plana ou calandrada (Perfilor)",
    "grupo": "Metálica — calandrada",
    "camadas": [
     {
      "rotulo": "Telha LR-17 plana ou calandrada",
      "material": "Aço galvalume pré-pintado",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "calandrada",
     "forma": "ondulada",
     "fabricante": "Perfilor (ArcelorMittal)",
     "produto": "Telha LR-17 plana ou calandrada",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.992,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.076,
      "altura": 0.017,
      "esp": 0.0005,
      "partida": true,
      "fonte": "catálogo: altura 17 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Perfilor (ArcelorMittal) — https://www.aecweb.com.br/produto/telha-lr-17/8016, página web",
     "pdfLocal": null,
     "obs": "Largura útil 916 mm ou 992 mm; recobrimento lateral duplo; cobertura plana ou em arco. Raio, espessuras, cores: não encontrado (catálogo Perfilor não acessível sem formulário; link ArcelorMittal deu 404).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id perfilor-lr-17)"
    }
   },
   {
    "id": "fab-perfilor-telhas-curvas-multidobra",
    "rotulo": "Telhas Curvas (Perfilor)",
    "grupo": "Metálica — multidobra",
    "camadas": [
     {
      "rotulo": "Telhas Curvas (trapezoidal multidobra)",
      "material": "Aço galvalume pré-pintado",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "multidobra",
     "forma": "trapezoidal",
     "fabricante": "Perfilor (ArcelorMittal)",
     "produto": "Telhas Curvas (trapezoidal multidobra)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.0005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Perfilor (ArcelorMittal) — https://www.aecweb.com.br/produto/telhas-curvas/8017, página web",
     "pdfLocal": null,
     "obs": "Trechos retos e curvos com vincos transversais; sob medida. Raio, espessura, cores: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id perfilor-telhas-curvas-multidobra)"
    }
   },
   {
    "id": "fab-perfilor-lr-zip-53",
    "rotulo": "Telha Zipada LR-ZIP 53 (Perfilor)",
    "grupo": "Metálica",
    "camadas": [
     {
      "rotulo": "Telha Zipada LR-ZIP 53",
      "material": "Aço galvalume pré-pintado",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "zipada",
     "forma": "trapezoidal",
     "fabricante": "Perfilor (ArcelorMittal)",
     "produto": "Telha Zipada LR-ZIP 53",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.445,
     "dimensoes": null,
     "comprimentos": {
      "max_m": 60
     },
     "perfil": {
      "passo": 0.445,
      "altura": 0.053,
      "esp": 0.0005,
      "partida": false,
      "fonte": "catálogo: altura 53 mm"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Perfilor (ArcelorMittal) — https://www.aecweb.com.br/produto/telha-zipada-lr-zip-53/3242, página web",
     "pdfLocal": null,
     "obs": "Clips deslizantes, sem perfuração. Altura 53 deduzida do nome do perfil. Curvatura/raio, espessura, cores: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id perfilor-lr-zip-53)"
    }
   },
   {
    "id": "fab-isoeste-multidobras",
    "rotulo": "Telhas Multidobras (Kingspan Isoeste)",
    "grupo": "Metálica — multidobra",
    "camadas": [
     {
      "rotulo": "Telhas Multidobras (TP-40, OND-17, TP-100, Isotelha PIR/EPS)",
      "material": "Aço galvalume pré-pintado",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "multidobra",
     "forma": "trapezoidal",
     "fabricante": "Kingspan Isoeste",
     "produto": "Telhas Multidobras (TP-40, OND-17, TP-100, Isotelha PIR/EPS)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.98,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.0005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Kingspan Isoeste — https://www.kingspanisoeste.com.br (catalogo geral de produtos, PDF baixado pela parte B), PDF p.35",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/isoeste-catalogo-produtos.pdf",
     "obs": "Larguras útil/total: TP-40 980/1032; OND-17 995/1092; TP-100 952/1000; p/ Isotelha PIR 1000; p/ Isotelha EPS 1000 (total 1050). OND-17 indicada para coberturas em arco (p.34). Raio mínimo, espessuras e cores da multidobra: não encontrado (cores RAL da linha Isoeste já no sistema).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id isoeste-multidobras)"
    }
   },
   {
    "id": "fab-cba-votoral-af18-988",
    "rotulo": "Telha Votoral Ondulada AF18/988 (CBA)",
    "grupo": "Metálica",
    "camadas": [
     {
      "rotulo": "Telha Votoral Ondulada AF18/988",
      "material": "Alumínio",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "ondulada",
     "forma": "ondulada",
     "fabricante": "CBA (Votoral, alumínio)",
     "produto": "Telha Votoral Ondulada AF18/988",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.988,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.076,
      "altura": 0.0185,
      "esp": 0.0005,
      "partida": false,
      "fonte": "catálogo: passo 76 mm, altura 18.5 mm"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "CBA (Votoral, alumínio) — https://api.aecweb.com.br/cls/catalogos/cba/catalogo_telhas_cba.pdf, PDF p.4",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/cba-catalogo-telhas.pdf",
     "obs": "Alumínio. Recomendada para estruturas em arco; 'para pequenos raios e ângulos fechados é necessário que se calandre'. Largura útil 988 (912 com recobrimento duplo), largura total 1072. Raio mínimo sem calandrar: não encontrado. Catálogo antigo (cita 2007).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id cba-votoral-af18-988)"
    }
   },
   {
    "id": "fab-telaport-imap-850",
    "rotulo": "Cobertura autoportante IMAP-850 0,95 mm (Telaport)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Cobertura autoportante IMAP-850 (plana e arqueada)",
      "material": "Aço galvalume",
      "e": 0.00095
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Telaport",
     "produto": "Cobertura autoportante IMAP-850 (plana e arqueada)",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [
      0.95,
      1.11,
      1.25,
      1.55
     ],
     "espessuraMm": 0.95,
     "raioMinM": 98,
     "raioMinPorEspM": {
      "0.95": 98,
      "1.11": 65,
      "1.25": 58
     },
     "raioFonte": "Telaport — https://telaport.com.br/wp-content/uploads/2024/11/MANUAL-TECNICO-TELAPORT.pdf, PDF p.3 (chapas), p.6 (vãos/peso), p.10 (tabela de flecha e raio)",
     "vaoMaxEntreApoios": 14,
     "vaoMaxPorEsp": {
      "0.95": 14,
      "1.11": 17.5,
      "1.25": 23,
      "1.55": 40
     },
     "vaoMaxPlanaPorEsp": {
      "0.95": 13,
      "1.11": 15,
      "1.25": 16,
      "1.55": 18
     },
     "vaoFonte": "Telaport — https://telaport.com.br/wp-content/uploads/2024/11/MANUAL-TECNICO-TELAPORT.pdf, PDF p.3 (chapas), p.6 (vãos/peso), p.10 (tabela de flecha e raio) (vão do ARCO autoportante, sem terças)",
     "pesoKgM2": 11.16,
     "pesoPorEsp": {
      "0.95": 11.16,
      "1.11": 13.17,
      "1.25": 14.64,
      "1.55": 18.17
     },
     "pesoKgPeca": null,
     "pesoFonte": "Telaport — https://telaport.com.br/wp-content/uploads/2024/11/MANUAL-TECNICO-TELAPORT.pdf, PDF p.3 (chapas), p.6 (vãos/peso), p.10 (tabela de flecha e raio)",
     "inclinacaoMinPct": 3,
     "inclinacaoFonte": "Telaport — https://telaport.com.br/wp-content/uploads/2024/11/MANUAL-TECNICO-TELAPORT.pdf, PDF p.3 (chapas), p.6 (vãos/peso), p.10 (tabela de flecha e raio)",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.82,
     "dimensoes": null,
     "comprimentos": {
      "chapa_largura_mm": 1200,
      "perfilado_em_obra": true
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.00095,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Telaport — https://telaport.com.br/wp-content/uploads/2024/11/MANUAL-TECNICO-TELAPORT.pdf, PDF p.3 (chapas), p.6 (vãos/peso), p.10 (tabela de flecha e raio)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/telaport-manual-tecnico.pdf",
     "obs": "Flecha máx. arqueada: 0,23/0,55/1,15/5,08 m (0,95/1,11/1,25/1,55). Beiral máx. 3,5/4,0/4,5/5,0 m. Tabela p.10: vão 12–30 m com flecha 0,18–2,92 m e comprimento da telha (ex.: vão 20 m → flecha 0,87 m, telha 20,10 m). Arco gera empuxo: tirantes e contraventamento. Inclinação 3% = versão plana. Sobrecarga até 120 kg/m². Cores: pré-pintado 'nas mais variadas cores' (não encontrado lista).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id telaport-imap-850)",
     "balanco": null
    }
   },
   {
    "id": "fab-blocotelha-bt70-arco",
    "rotulo": "Perfil trapezoidal BT70-A 0,7 mm (Blocotelha)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Perfil trapezoidal BT70-A (arco autoportante)",
      "material": "Aço galvalume",
      "e": 0.0007
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Blocotelha (Portugal)",
     "produto": "Perfil trapezoidal BT70-A (arco autoportante)",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [
      0.7,
      0.8,
      1
     ],
     "espessuraMm": 0.7,
     "raioMinM": 15,
     "raioMinPorEspM": null,
     "raioFonte": "Blocotelha (Portugal) — https://www.blocotelha.com/files/uploads/2025/05/Autoportante-Brochure-PT-ES-V1.0.pdf, PDF p.15 (tabela), p.9 (cores)",
     "vaoMaxEntreApoios": 14,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Blocotelha (Portugal) — https://www.blocotelha.com/files/uploads/2025/05/Autoportante-Brochure-PT-ES-V1.0.pdf, PDF p.15 (tabela), p.9 (cores) (vão do ARCO autoportante, sem terças)",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": {
      "tabela_vao_m": [
       5,
       6,
       7,
       8,
       9,
       10,
       11,
       12,
       13,
       14
      ],
      "espessura_mm": [
       0.7,
       0.7,
       0.7,
       0.7,
       0.7,
       0.8,
       0.8,
       0.8,
       1,
       1
      ],
      "raio_m": [
       18,
       18,
       18,
       18,
       18,
       15,
       15,
       15,
       18,
       18
      ],
      "flecha_m": [
       0.17,
       0.25,
       0.34,
       0.45,
       0.57,
       0.86,
       1.04,
       1.25,
       1.21,
       1.42
      ]
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.0007,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [
      "qualquer cor da carta RAL (acrílica ou poliuretano)"
     ],
     "fonte": "Blocotelha (Portugal) — https://www.blocotelha.com/files/uploads/2025/05/Autoportante-Brochure-PT-ES-V1.0.pdf, PDF p.15 (tabela), p.9 (cores)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/blocotelha-autoportante.pdf",
     "obs": "Fabricante europeu (referência de geometria, não é produto do mercado brasileiro). Aço S280 GD+Z. Flecha de serviço L/250, montagem L/180.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id blocotelha-bt70-arco)",
     "balanco": null
    }
   },
   {
    "id": "fab-blocotelha-bt114-arco",
    "rotulo": "Perfil trapezoidal BT114-A 0,8 mm (Blocotelha)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Perfil trapezoidal BT114-A (arco autoportante)",
      "material": "Aço galvalume",
      "e": 0.0008
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Blocotelha (Portugal)",
     "produto": "Perfil trapezoidal BT114-A (arco autoportante)",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [
      0.8,
      1,
      1.25
     ],
     "espessuraMm": 0.8,
     "raioMinM": 22,
     "raioMinPorEspM": null,
     "raioFonte": "Blocotelha (Portugal) — https://www.blocotelha.com/files/uploads/2025/05/Autoportante-Brochure-PT-ES-V1.0.pdf, PDF p.17",
     "vaoMaxEntreApoios": 26,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Blocotelha (Portugal) — https://www.blocotelha.com/files/uploads/2025/05/Autoportante-Brochure-PT-ES-V1.0.pdf, PDF p.17 (vão do ARCO autoportante, sem terças)",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": {
      "tabela_vao_m": [
       15,
       16,
       17,
       18,
       19,
       20,
       21,
       22,
       23,
       24,
       25,
       26
      ],
      "espessura_mm": [
       0.8,
       0.8,
       0.8,
       0.8,
       0.8,
       0.8,
       1,
       1,
       1.25,
       1.25,
       1.25,
       1.25
      ],
      "raio_m": [
       22,
       22,
       24,
       24,
       24,
       24,
       26,
       26,
       30,
       30,
       32,
       32
      ],
      "flecha_m": [
       1.32,
       1.51,
       1.56,
       1.75,
       1.96,
       2.18,
       2.21,
       2.44,
       2.29,
       2.5,
       2.54,
       2.76
      ]
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.0008,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [
      "qualquer cor da carta RAL"
     ],
     "fonte": "Blocotelha (Portugal) — https://www.blocotelha.com/files/uploads/2025/05/Autoportante-Brochure-PT-ES-V1.0.pdf, PDF p.17",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/blocotelha-autoportante.pdf",
     "obs": "Fabricante europeu; aço S280 GD+Z. Útil como tabela vão×raio×flecha para o gerador de arco.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id blocotelha-bt114-arco)",
     "balanco": null
    }
   },
   {
    "id": "fab-santoandre-a259-autoportante",
    "rotulo": "Telha Autoportante A259 0,8 mm (Santo André Ind.)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Telha Autoportante A259",
      "material": "Aço galvalume",
      "e": 0.0008
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Santo André Ind.",
     "produto": "Telha Autoportante A259",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [
      0.8,
      0.95,
      1.25,
      1.55
     ],
     "espessuraMm": 0.8,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": 17,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Santo André Ind. — https://www.aecweb.com.br/produto/telha-autoportante-a259/17660, página web (vão do ARCO autoportante, sem terças)",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 2,
     "inclinacaoFonte": "Santo André Ind. — https://www.aecweb.com.br/produto/telha-autoportante-a259/17660, página web",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.88,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.0008,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Santo André Ind. — https://www.aecweb.com.br/produto/telha-autoportante-a259/17660, página web",
     "pdfLocal": null,
     "obs": "Natural, pré ou pós-pintada; cores, raio e flecha: não encontrado. Linha A120 (mesmo fabricante): inclinação mín. 3%, demais dados não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id santoandre-a259-autoportante)",
     "balanco": null
    }
   },
   {
    "id": "fab-marko-roll-on",
    "rotulo": "Roll-on (Marko Sistemas Metálicos)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Roll-on (cobertura metálica autoportante integrada)",
      "material": "Aço galvalume",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Marko Sistemas Metálicos",
     "produto": "Roll-on (cobertura metálica autoportante integrada)",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 1,
     "inclinacaoFonte": "Marko Sistemas Metálicos — https://www.aecweb.com.br/produto/roll-on-sistema-de-cobertura-metalica/2787, página web",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.0005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Branco (cobertura pré-pintada)",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      },
      {
       "nome": "Metálico ou branco (estrutura pós-pintada)",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Marko Sistemas Metálicos — https://www.aecweb.com.br/produto/roll-on-sistema-de-cobertura-metalica/2787, página web",
     "pdfLocal": null,
     "obs": "Bobinas desenroladas formam canais contínuos; grandes vãos sem pilares intermediários (valor não encontrado). Caimento 1%.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id marko-roll-on)",
     "balanco": null
    }
   },
   {
    "id": "fab-multiporte-autoportante",
    "rotulo": "Telha metálica autoportante (Multiporte)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Telha metálica autoportante",
      "material": "Aço galvalume",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Multiporte",
     "produto": "Telha metálica autoportante",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": 45,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Multiporte — https://www.aecweb.com.br/produto/telha-metalica-autoportante-multiporte/47344, página web (vão do ARCO autoportante, sem terças)",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.0005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Multiporte — https://www.aecweb.com.br/produto/telha-metalica-autoportante-multiporte/47344, página web",
     "pdfLocal": null,
     "obs": "Aço ZAR230+, Z275, NBR 7008; cor conforme cliente. Perfil, espessura, flecha: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id multiporte-autoportante)",
     "balanco": null
    }
   },
   {
    "id": "fab-colortelha-t150-autoportante",
    "rotulo": "Telha Autoportante T150 0,65 mm (Colortelha)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Telha Autoportante T150",
      "material": "Aço galvalume",
      "e": 0.00065
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Colortelha",
     "produto": "Telha Autoportante T150",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [
      0.65
     ],
     "espessuraMm": 0.65,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": 8,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Colortelha — https://www.aecweb.com.br/produto/telha-autoportante-t150/30977, página web (vão do ARCO autoportante, sem terças)",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.398,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.00065,
      "partida": true,
      "fonte": "catálogo: altura 150 mm; valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Colortelha — https://www.aecweb.com.br/produto/telha-autoportante-t150/30977, página web",
     "pdfLocal": null,
     "obs": "Vão máx. entre apoios 8 m; espessura '0,65 ou superior' (página escreve 'm', erro de digitação). Altura 150 deduzida do nome. Cores: não encontrado. Mesmo anunciante: T17/T17 calandrada só para galpões em arco, vão máx. 2 m entre apoios.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id colortelha-t150-autoportante)",
     "balanco": null
    }
   },
   {
    "id": "fab-imasa-autoportante",
    "rotulo": "Telhas autoportantes (Imasa)",
    "grupo": "Metálica — autoportante (arco sem terça)",
    "camadas": [
     {
      "rotulo": "Telhas autoportantes (arco e plana)",
      "material": "Aço galvalume",
      "e": 0.0005
     }
    ],
    "telha": {
     "familia": "metalica",
     "subfamilia": "autoportante",
     "forma": "trapezoidal",
     "fabricante": "Imasa",
     "produto": "Telhas autoportantes (arco e plana)",
     "curvavel": true,
     "autoportante": true,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": "não verificado: o catálogo consultado não traz o raio mínimo — confira com o fabricante",
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": {
      "arco_max_m": 40,
      "plana_max_m": 20
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.15,
      "esp": 0.0005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Imasa — https://www.aecweb.com.br/produto/telhas-imasa-autoportantes/3621, página web",
     "pdfLocal": null,
     "obs": "Zincada; perfil, espessura, vão: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id imasa-autoportante)",
     "balanco": null
    }
   },
   {
    "id": "fab-tegula-double-s",
    "rotulo": "Telha de concreto Double S (Tégula)",
    "grupo": "Concreto",
    "camadas": [
     {
      "rotulo": "Telha de concreto Double S",
      "material": "Telha de concreto",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "concreto",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Tégula (grupo Eternit)",
     "produto": "Telha de concreto Double S",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": 44.72,
     "pesoPorEsp": null,
     "pesoKgPeca": 4.3,
     "pesoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 3 (PDF); folheto técnico p.1-2",
     "inclinacaoMinPct": 30,
     "inclinacaoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 3 (PDF); folheto técnico p.1-2",
     "pecasM2": 10.4,
     "galga": {
      "m": 0.32,
      "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 3 (PDF); folheto técnico p.1-2"
     },
     "larguraUtilM": null,
     "dimensoes": "420 x 330 (útil 320 x 300)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Marfim Palha",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      },
      {
       "nome": "Bege Colonial",
       "ral": null,
       "codigo": null,
       "hex": "#CDB48E",
       "aproximado": true
      },
      {
       "nome": "Bege Damasco",
       "ral": null,
       "codigo": null,
       "hex": "#CDB48E",
       "aproximado": true
      },
      {
       "nome": "Vermelho",
       "ral": null,
       "codigo": null,
       "hex": "#9E3A2B",
       "aproximado": true
      },
      {
       "nome": "Cinza Grafite",
       "ral": null,
       "codigo": null,
       "hex": "#3E4144",
       "aproximado": true
      },
      {
       "nome": "Cinza Pérola",
       "ral": null,
       "codigo": null,
       "hex": "#D9D6CF",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 3 (PDF); folheto técnico p.1-2",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tegula-catalogo-produtos.pdf",
     "obs": "Galga máxima 32 cm; sobreposição longitudinal mín. 10 cm; peso seco NBR 13858-2 (saturado 49,2 kg/m² na tabela comparativa). Em topo de morro/litoral usar 35%. Acabamentos Clássico e Performance. 'Marfim Palha' aparece deslocado no texto extraído (atribuição ao Double S provável, conferir). Tégula é a linha de concreto do grupo Eternit (vale como 'Eternit concreto'). Folheto: tegula-folheto-tradicao-doubles-plana.pdf.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tegula-double-s)"
    }
   },
   {
    "id": "fab-tegula-plana",
    "rotulo": "Telha de concreto Plana (Tégula)",
    "grupo": "Concreto",
    "camadas": [
     {
      "rotulo": "Telha de concreto Plana",
      "material": "Telha de concreto",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "concreto",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Tégula (grupo Eternit)",
     "produto": "Telha de concreto Plana",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": 50.96,
     "pesoPorEsp": null,
     "pesoKgPeca": 4.9,
     "pesoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "inclinacaoMinPct": 50,
     "inclinacaoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "pecasM2": 10.4,
     "galga": {
      "m": 0.32,
      "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)"
     },
     "larguraUtilM": null,
     "dimensoes": "420 x 330 (útil 320 x 300)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Marfim Palha",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      },
      {
       "nome": "Cinza Grafite",
       "ral": null,
       "codigo": null,
       "hex": "#3E4144",
       "aproximado": true
      },
      {
       "nome": "Cinza Pérola",
       "ral": null,
       "codigo": null,
       "hex": "#D9D6CF",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "Ocre",
      "Ocre Grafitado"
     ],
     "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tegula-catalogo-produtos.pdf",
     "obs": "Inclinação mínima 50% sem FreshFoil e 35% com subcobertura FreshFoil; 55% em regiões de vento. Galga 32 cm obrigatória p/ telha fotovoltaica Plana. Frisos intercalados entre 50 e 100%; acima de 130% amarrar. Cores listadas em conjunto para Plana e Duo Plana. Tabela comparativa: 51,0 kg/m² seco, 56,1 saturado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tegula-plana)"
    }
   },
   {
    "id": "fab-tegula-duo-plana",
    "rotulo": "Telha de concreto Duo Plana (Tégula)",
    "grupo": "Concreto",
    "camadas": [
     {
      "rotulo": "Telha de concreto Duo Plana",
      "material": "Telha de concreto",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "concreto",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Tégula (grupo Eternit)",
     "produto": "Telha de concreto Duo Plana",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": 50.96,
     "pesoPorEsp": null,
     "pesoKgPeca": 4.9,
     "pesoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "inclinacaoMinPct": 50,
     "inclinacaoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "pecasM2": 10.4,
     "galga": {
      "m": 0.32,
      "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)"
     },
     "larguraUtilM": null,
     "dimensoes": "420 x 330 (útil 320 x 300)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Marfim Palha",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      },
      {
       "nome": "Cinza Grafite",
       "ral": null,
       "codigo": null,
       "hex": "#3E4144",
       "aproximado": true
      },
      {
       "nome": "Cinza Pérola",
       "ral": null,
       "codigo": null,
       "hex": "#D9D6CF",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "Ocre",
      "Ocre Grafitado"
     ],
     "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tegula-catalogo-produtos.pdf",
     "obs": "Mesma especificação da Plana (catálogo agrupa 'Plana e Duo Plana'): 50% sem FreshFoil / 35% com. Cores listadas em conjunto com a Plana (não há separação por modelo).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tegula-duo-plana)"
    }
   },
   {
    "id": "fab-tegula-big",
    "rotulo": "Telha de concreto BIG (Tégula)",
    "grupo": "Concreto",
    "camadas": [
     {
      "rotulo": "Telha de concreto BIG",
      "material": "Telha de concreto",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "concreto",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Tégula (grupo Eternit)",
     "produto": "Telha de concreto BIG",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": 40.9,
     "pesoPorEsp": null,
     "pesoKgPeca": 5.4,
     "pesoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG04021_Folheto-Tecnico-BIG_WEB.pdf, folheto p.1-2; catálogo p.4-5",
     "inclinacaoMinPct": 30,
     "inclinacaoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG04021_Folheto-Tecnico-BIG_WEB.pdf, folheto p.1-2; catálogo p.4-5",
     "pecasM2": 7.5,
     "galga": {
      "m": 0.405,
      "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG04021_Folheto-Tecnico-BIG_WEB.pdf, folheto p.1-2; catálogo p.4-5"
     },
     "larguraUtilM": null,
     "dimensoes": "475 x 365 (útil 405 x 325)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Bege Colonial",
       "ral": null,
       "codigo": null,
       "hex": "#CDB48E",
       "aproximado": true
      },
      {
       "nome": "Marfim Palha",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      },
      {
       "nome": "Vermelho",
       "ral": null,
       "codigo": null,
       "hex": "#9E3A2B",
       "aproximado": true
      },
      {
       "nome": "Cinza Grafite",
       "ral": null,
       "codigo": null,
       "hex": "#3E4144",
       "aproximado": true
      },
      {
       "nome": "Cinza Pérola",
       "ral": null,
       "codigo": null,
       "hex": "#D9D6CF",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG04021_Folheto-Tecnico-BIG_WEB.pdf, folheto p.1-2; catálogo p.4-5",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tegula-folheto-big.pdf",
     "obs": "Peso molhado 45 kg/m². Uma tabela do catálogo dá 5,3 kg/peça e 39,8 kg/m²; a tabela BIG x cerâmica dá 5,4 kg e 40,9 kg/m² (igual ao folheto). 35% em regiões de vento. Galga 40,5 cm obrigatória p/ BIG-F10 fotovoltaica. Também em tegula-catalogo-produtos.pdf.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tegula-big)"
    }
   },
   {
    "id": "fab-tegula-prime",
    "rotulo": "Telha de concreto Prime (Tégula)",
    "grupo": "Concreto",
    "camadas": [
     {
      "rotulo": "Telha de concreto Prime (acabamento mineral + verniz, perfil Tradição)",
      "material": "Telha de concreto",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "concreto",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Tégula (grupo Eternit)",
     "produto": "Telha de concreto Prime (acabamento mineral + verniz, perfil Tradição)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": 47.84,
     "pesoPorEsp": null,
     "pesoKgPeca": 4.6,
     "pesoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "inclinacaoMinPct": 30,
     "inclinacaoFonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "pecasM2": 10.4,
     "galga": {
      "m": 0.32,
      "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)"
     },
     "larguraUtilM": null,
     "dimensoes": "420 x 330 (útil 320 x 300)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Branco Alva",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      },
      {
       "nome": "Marfim Mediterrâneo",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      },
      {
       "nome": "Vermelho Tinto",
       "ral": null,
       "codigo": null,
       "hex": "#9E3A2B",
       "aproximado": true
      },
      {
       "nome": "Cinza Ebony",
       "ral": null,
       "codigo": null,
       "hex": "#8F9496",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Tégula (grupo Eternit) — https://tegula.com.br/wp-content/uploads/2023/10/TEG00321_Novo-Catalogo-de-produtos-Tegula_F-1-1-1.pdf, 2 (PDF)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/tegula-catalogo-produtos.pdf",
     "obs": "Prime é acabamento 'disponível apenas para o perfil Tradição' — geometria igual à Tradição já cadastrada; entra aqui pelas cores e peso próprios.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id tegula-prime)"
    }
   },
   {
    "id": "fab-vogel-espanhola",
    "rotulo": "Telha cerâmica Espanhola (Cerâmica Cláudio Vogel)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Espanhola (modelo 40, tipo colonial grande)",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "capa-canal",
     "fabricante": "Cerâmica Cláudio Vogel",
     "produto": "Telha cerâmica Espanhola (modelo 40, tipo colonial grande)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 3.2,
     "pesoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1 (folha única)",
     "inclinacaoMinPct": 50,
     "inclinacaoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1 (folha única)",
     "pecasM2": 8.8,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "495 x 295 x 80 (alt.)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.24,
      "altura": 0.08,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Natural",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "cód. 7330 (poliéster)",
      "cód. 7380 (poliéster)",
      "cód. 5230 (poliéster)",
      "cód. 5080 (poliéster)",
      "cód. 7360 (poliéster)",
      "cód. 5160 (poliéster)",
      "cód. 5040 (poliéster)",
      "cód. 7290 (poliéster)",
      "cód. 7440 (poliéster)",
      "cód. 5010 (poliéster)",
      "cód. 7240 (poliéster)",
      "cód. 5030 (poliéster)",
      "cód. 7200 (poliéster)",
      "cód. 7310 (poliéster)",
      "cód. 7270 (poliéster)",
      "cód. 7190 (poliéster)",
      "cód. 7230 (poliéster)",
      "cód. 7410 (poliéster)",
      "cód. 5070 (poliéster)",
      "cód. 5250 (poliéster)",
      "cód. 5090 (poliéster)",
      "cód. 7400 (poliéster)",
      "cód. 7260 (poliéster)",
      "cód. 7320 (poliéster)",
      "cód. 9060 (esmaltada)",
      "cód. 8010 (esmaltada)",
      "cód. 8020 (esmaltada)",
      "cód. 8030 (esmaltada)",
      "cód. 8040 (esmaltada)",
      "cód. 8050 (esmaltada)",
      "cód. 8060 (esmaltada)",
      "cód. 8070 (esmaltada)",
      "cód. 8080 (esmaltada)",
      "cód. 8090 (esmaltada)",
      "cód. 9000 (esmaltada)",
      "cód. 9010 (esmaltada)",
      "cód. 9040 (esmaltada)",
      "cód. 9030 (esmaltada)",
      "cód. 3020 (envelhecida)",
      "cód. 3000 (envelhecida)",
      "cód. 3040 (envelhecida)",
      "cód. 3050 (envelhecida)",
      "cód. 3030 (envelhecida)"
     ],
     "fonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1 (folha única)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/vogel-telhas.pdf",
     "obs": "Semelhante à colonial, maior que a portuguesa. Cores: catálogo traz só códigos (sem nome) para poliéster, esmaltadas e envelhecidas, comuns a todos os modelos; 'as cores deste catálogo são apenas referências'. Galga: não informada (catálogo manda medir a partir de 5 telhas do lote). Vãos > 6 m: +3% de caimento por metro. Fixar com prego/parafuso acima de 55%.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vogel-espanhola)"
    }
   },
   {
    "id": "fab-vogel-marselhesa",
    "rotulo": "Telha cerâmica Marselhesa (Cerâmica Cláudio Vogel)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Marselhesa (modelo 20, semiplana)",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Cerâmica Cláudio Vogel",
     "produto": "Telha cerâmica Marselhesa (modelo 20, semiplana)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 2.7,
     "pesoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "inclinacaoMinPct": 50,
     "inclinacaoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "pecasM2": 15,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "400 x 230 x 40 (alt.)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Natural",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "cód. 7330 (poliéster)",
      "cód. 7380 (poliéster)",
      "cód. 5230 (poliéster)",
      "cód. 5080 (poliéster)",
      "cód. 7360 (poliéster)",
      "cód. 5160 (poliéster)",
      "cód. 5040 (poliéster)",
      "cód. 7290 (poliéster)",
      "cód. 7440 (poliéster)",
      "cód. 5010 (poliéster)",
      "cód. 7240 (poliéster)",
      "cód. 5030 (poliéster)",
      "cód. 7200 (poliéster)",
      "cód. 7310 (poliéster)",
      "cód. 7270 (poliéster)",
      "cód. 7190 (poliéster)",
      "cód. 7230 (poliéster)",
      "cód. 7410 (poliéster)",
      "cód. 5070 (poliéster)",
      "cód. 5250 (poliéster)",
      "cód. 5090 (poliéster)",
      "cód. 7400 (poliéster)",
      "cód. 7260 (poliéster)",
      "cód. 7320 (poliéster)",
      "cód. 9060 (esmaltada)",
      "cód. 8010 (esmaltada)",
      "cód. 8020 (esmaltada)",
      "cód. 8030 (esmaltada)",
      "cód. 8040 (esmaltada)",
      "cód. 8050 (esmaltada)",
      "cód. 8060 (esmaltada)",
      "cód. 8070 (esmaltada)",
      "cód. 8080 (esmaltada)",
      "cód. 8090 (esmaltada)",
      "cód. 9000 (esmaltada)",
      "cód. 9010 (esmaltada)",
      "cód. 9040 (esmaltada)",
      "cód. 9030 (esmaltada)",
      "cód. 3020 (envelhecida)",
      "cód. 3000 (envelhecida)",
      "cód. 3040 (envelhecida)",
      "cód. 3050 (envelhecida)",
      "cód. 3030 (envelhecida)"
     ],
     "fonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/vogel-telhas.pdf",
     "obs": "Telha semiplana. Cores: catálogo traz só códigos (sem nome) para poliéster, esmaltadas e envelhecidas, comuns a todos os modelos; 'as cores deste catálogo são apenas referências'. Galga: não informada (catálogo manda medir a partir de 5 telhas do lote). Vãos > 6 m: +3% de caimento por metro. Fixar com prego/parafuso acima de 55%.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vogel-marselhesa)"
    }
   },
   {
    "id": "fab-vogel-francesa",
    "rotulo": "Telha cerâmica Francesa (Cerâmica Cláudio Vogel)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Francesa (modelo 30)",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Cerâmica Cláudio Vogel",
     "produto": "Telha cerâmica Francesa (modelo 30)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 2.6,
     "pesoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "inclinacaoMinPct": 50,
     "inclinacaoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "pecasM2": 15.6,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "400 x 225 x 50 (alt.)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Natural",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "cód. 7330 (poliéster)",
      "cód. 7380 (poliéster)",
      "cód. 5230 (poliéster)",
      "cód. 5080 (poliéster)",
      "cód. 7360 (poliéster)",
      "cód. 5160 (poliéster)",
      "cód. 5040 (poliéster)",
      "cód. 7290 (poliéster)",
      "cód. 7440 (poliéster)",
      "cód. 5010 (poliéster)",
      "cód. 7240 (poliéster)",
      "cód. 5030 (poliéster)",
      "cód. 7200 (poliéster)",
      "cód. 7310 (poliéster)",
      "cód. 7270 (poliéster)",
      "cód. 7190 (poliéster)",
      "cód. 7230 (poliéster)",
      "cód. 7410 (poliéster)",
      "cód. 5070 (poliéster)",
      "cód. 5250 (poliéster)",
      "cód. 5090 (poliéster)",
      "cód. 7400 (poliéster)",
      "cód. 7260 (poliéster)",
      "cód. 7320 (poliéster)",
      "cód. 9060 (esmaltada)",
      "cód. 8010 (esmaltada)",
      "cód. 8020 (esmaltada)",
      "cód. 8030 (esmaltada)",
      "cód. 8040 (esmaltada)",
      "cód. 8050 (esmaltada)",
      "cód. 8060 (esmaltada)",
      "cód. 8070 (esmaltada)",
      "cód. 8080 (esmaltada)",
      "cód. 8090 (esmaltada)",
      "cód. 9000 (esmaltada)",
      "cód. 9010 (esmaltada)",
      "cód. 9040 (esmaltada)",
      "cód. 9030 (esmaltada)",
      "cód. 3020 (envelhecida)",
      "cód. 3000 (envelhecida)",
      "cód. 3040 (envelhecida)",
      "cód. 3050 (envelhecida)",
      "cód. 3030 (envelhecida)"
     ],
     "fonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/vogel-telhas.pdf",
     "obs": "Encaixe nos 4 lados. AECweb (produto 3533) confirma 40 x 22,5 x 5 cm, 2,6 kg, 50%. Cores: catálogo traz só códigos (sem nome) para poliéster, esmaltadas e envelhecidas, comuns a todos os modelos; 'as cores deste catálogo são apenas referências'. Galga: não informada (catálogo manda medir a partir de 5 telhas do lote). Vãos > 6 m: +3% de caimento por metro. Fixar com prego/parafuso acima de 55%.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vogel-francesa)"
    }
   },
   {
    "id": "fab-vogel-portuguesa",
    "rotulo": "Telha cerâmica Portuguesa (Cerâmica Cláudio Vogel)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Portuguesa (modelo 10)",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Cerâmica Cláudio Vogel",
     "produto": "Telha cerâmica Portuguesa (modelo 10)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 2.35,
     "pesoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "inclinacaoMinPct": 36,
     "inclinacaoFonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "pecasM2": 16.5,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "410 x 240 x 60 (alt.)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Natural",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "cód. 7330 (poliéster)",
      "cód. 7380 (poliéster)",
      "cód. 5230 (poliéster)",
      "cód. 5080 (poliéster)",
      "cód. 7360 (poliéster)",
      "cód. 5160 (poliéster)",
      "cód. 5040 (poliéster)",
      "cód. 7290 (poliéster)",
      "cód. 7440 (poliéster)",
      "cód. 5010 (poliéster)",
      "cód. 7240 (poliéster)",
      "cód. 5030 (poliéster)",
      "cód. 7200 (poliéster)",
      "cód. 7310 (poliéster)",
      "cód. 7270 (poliéster)",
      "cód. 7190 (poliéster)",
      "cód. 7230 (poliéster)",
      "cód. 7410 (poliéster)",
      "cód. 5070 (poliéster)",
      "cód. 5250 (poliéster)",
      "cód. 5090 (poliéster)",
      "cód. 7400 (poliéster)",
      "cód. 7260 (poliéster)",
      "cód. 7320 (poliéster)",
      "cód. 9060 (esmaltada)",
      "cód. 8010 (esmaltada)",
      "cód. 8020 (esmaltada)",
      "cód. 8030 (esmaltada)",
      "cód. 8040 (esmaltada)",
      "cód. 8050 (esmaltada)",
      "cód. 8060 (esmaltada)",
      "cód. 8070 (esmaltada)",
      "cód. 8080 (esmaltada)",
      "cód. 8090 (esmaltada)",
      "cód. 9000 (esmaltada)",
      "cód. 9010 (esmaltada)",
      "cód. 9040 (esmaltada)",
      "cód. 9030 (esmaltada)",
      "cód. 3020 (envelhecida)",
      "cód. 3000 (envelhecida)",
      "cód. 3040 (envelhecida)",
      "cód. 3050 (envelhecida)",
      "cód. 3030 (envelhecida)"
     ],
     "fonte": "Cerâmica Cláudio Vogel — http://api.aecweb.com.br/cls/catalogos/claudio_vogel/telhas.pdf, 1",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/vogel-telhas.pdf",
     "obs": "O título do bloco não saiu na extração; nome 'Portuguesa' inferido (único modelo da lista de cores sem bloco próprio; texto: 'modelo mais tradicional... aspecto colonial'). Conferir no PDF. Cores: catálogo traz só códigos (sem nome) para poliéster, esmaltadas e envelhecidas, comuns a todos os modelos; 'as cores deste catálogo são apenas referências'. Galga: não informada (catálogo manda medir a partir de 5 telhas do lote). Vãos > 6 m: +3% de caimento por metro. Fixar com prego/parafuso acima de 55%.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vogel-portuguesa)"
    }
   },
   {
    "id": "fab-vogel-super-americana",
    "rotulo": "Telha cerâmica Super Americana (Cerâmica Cláudio Vogel)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Super Americana",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Cerâmica Cláudio Vogel",
     "produto": "Telha cerâmica Super Americana",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 4.3,
     "pesoFonte": "Cerâmica Cláudio Vogel — https://www.aecweb.com.br/produto/telha-super-americana/3530, página de produto",
     "inclinacaoMinPct": 36,
     "inclinacaoFonte": "Cerâmica Cláudio Vogel — https://www.aecweb.com.br/produto/telha-super-americana/3530, página de produto",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "530 x 290 x 60 (alt.)",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Natural",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "Esmaltada (qualquer cor)",
      "Poliéster",
      "Envelhecida"
     ],
     "fonte": "Cerâmica Cláudio Vogel — https://www.aecweb.com.br/produto/telha-super-americana/3530, página de produto",
     "pdfLocal": null,
     "obs": "Peças/m² e galga: não encontrado. Vãos > 6 m: +3%/m. Não consta do PDF vogel-telhas.pdf (dados da página AECweb).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vogel-super-americana)"
    }
   },
   {
    "id": "fab-faulim-americana",
    "rotulo": "Telha cerâmica Americana (Faulim)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Americana",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Faulim",
     "produto": "Telha cerâmica Americana",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 2.7,
     "pesoFonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": 12.5,
     "galga": {
      "m": 0.365,
      "fonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto"
     },
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/faulim-americana-francesa.pdf",
     "obs": "Galga = galga mínima 36,5 cm. PDF baixado (faulim-americana-francesa.pdf) é só imagem e traz cabeçalho 'Cerâmica Laranjal' — dados vieram da página AECweb atribuída à Faulim. Dimensões, inclinação mínima e cores: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id faulim-americana)"
    }
   },
   {
    "id": "fab-faulim-italiana",
    "rotulo": "Telha cerâmica Italiana (Faulim)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Italiana",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Faulim",
     "produto": "Telha cerâmica Italiana",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 3.2,
     "pesoFonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": 13,
     "galga": {
      "m": 0.366,
      "fonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto"
     },
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/faulim-americana-francesa.pdf",
     "obs": "Galga mínima 36,6 cm. PDF baixado (faulim-americana-francesa.pdf) é só imagem e traz cabeçalho 'Cerâmica Laranjal' — dados vieram da página AECweb atribuída à Faulim. Dimensões, inclinação mínima e cores: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id faulim-italiana)"
    }
   },
   {
    "id": "fab-faulim-francesa",
    "rotulo": "Telha cerâmica Francesa (Faulim)",
    "grupo": "Cerâmica",
    "camadas": [
     {
      "rotulo": "Telha cerâmica Francesa",
      "material": "Telha cerâmica",
      "e": 0.015
     }
    ],
    "telha": {
     "familia": "ceramica",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Faulim",
     "produto": "Telha cerâmica Francesa",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 3.2,
     "pesoFonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": 16.2,
     "galga": {
      "m": 0.312,
      "fonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto"
     },
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.015,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Faulim — https://www.aecweb.com.br/produto/telhas-americanas-e-francesas/30238, página de produto",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/faulim-americana-francesa.pdf",
     "obs": "Fonte escreve 'galga mínima 31,2' sem unidade; assumido cm como nos outros modelos. PDF baixado (faulim-americana-francesa.pdf) é só imagem e traz cabeçalho 'Cerâmica Laranjal' — dados vieram da página AECweb atribuída à Faulim. Dimensões, inclinação mínima e cores: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id faulim-francesa)"
    }
   },
   {
    "id": "fab-replaex-multilux-alveolar",
    "rotulo": "Chapa de policarbonato alveolar Multilux 4 mm (Replaex)",
    "grupo": "Policarbonato",
    "camadas": [
     {
      "rotulo": "Chapa de policarbonato alveolar Multilux",
      "material": "Policarbonato",
      "e": 0.004
     }
    ],
    "telha": {
     "familia": "policarbonato",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Replaex (marca Multilux, distribuída pela Polysolution)",
     "produto": "Chapa de policarbonato alveolar Multilux",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      4,
      6,
      8,
      10
     ],
     "espessuraMm": 4,
     "raioMinM": 0.7,
     "raioMinPorEspM": {
      "4": 0.7,
      "6": 1.05,
      "8": 1.4,
      "10": 1.75
     },
     "raioFonte": "Replaex (marca Multilux, distribuída pela Polysolution) — http://www.polysolution.com.br/v_2016/wp-content/uploads/2011/09/CHAPA-de-Policarbonato-Alveolar-Convencional-Polysolution.pdf, 2-3",
     "vaoMaxEntreApoios": 0.43,
     "vaoMaxPorEsp": {
      "4": 0.43,
      "6": 0.535,
      "8": 0.71,
      "10": 1.06
     },
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Replaex (marca Multilux, distribuída pela Polysolution) — http://www.polysolution.com.br/v_2016/wp-content/uploads/2011/09/CHAPA-de-Policarbonato-Alveolar-Convencional-Polysolution.pdf, 2-3",
     "pesoKgM2": 0.8,
     "pesoPorEsp": {
      "4": 0.8,
      "6": 1.3,
      "8": 1.5,
      "10": 1.7
     },
     "pesoKgPeca": null,
     "pesoFonte": "Replaex (marca Multilux, distribuída pela Polysolution) — http://www.polysolution.com.br/v_2016/wp-content/uploads/2011/09/CHAPA-de-Policarbonato-Alveolar-Convencional-Polysolution.pdf, 2-3",
     "inclinacaoMinPct": 10,
     "inclinacaoFonte": "Replaex (marca Multilux, distribuída pela Polysolution) — http://www.polysolution.com.br/v_2016/wp-content/uploads/2011/09/CHAPA-de-Policarbonato-Alveolar-Convencional-Polysolution.pdf, 2-3",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "1050 x 6000 (padrão; outras sob consulta)",
     "comprimentos": [
      6000
     ],
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.004,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Cristal",
       "ral": null,
       "codigo": null,
       "hex": "#DDEBF2",
       "aproximado": true,
       "transparencia": 0.7
      },
      {
       "nome": "Leitoso",
       "ral": null,
       "codigo": null,
       "hex": "#EEF0EE",
       "aproximado": true,
       "transparencia": 0.25
      },
      {
       "nome": "Bronze",
       "ral": null,
       "codigo": null,
       "hex": "#8A6A45",
       "aproximado": true,
       "transparencia": 0.45
      },
      {
       "nome": "Fumê",
       "ral": null,
       "codigo": null,
       "hex": "#5C6166",
       "aproximado": true,
       "transparencia": 0.45
      },
      {
       "nome": "Azul",
       "ral": null,
       "codigo": null,
       "hex": "#2F5A8A",
       "aproximado": true
      },
      {
       "nome": "Verde",
       "ral": null,
       "codigo": null,
       "hex": "#3F6B45",
       "aproximado": true
      },
      {
       "nome": "Amarelo",
       "ral": null,
       "codigo": null,
       "hex": "#E5C039",
       "aproximado": true
      },
      {
       "nome": "Vermelho",
       "ral": null,
       "codigo": null,
       "hex": "#9E3A2B",
       "aproximado": true
      },
      {
       "nome": "Laranja",
       "ral": null,
       "codigo": null,
       "hex": "#D9692A",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Replaex (marca Multilux, distribuída pela Polysolution) — http://www.polysolution.com.br/v_2016/wp-content/uploads/2011/09/CHAPA-de-Policarbonato-Alveolar-Convencional-Polysolution.pdf, 2-3",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/polysolution-alveolar-convencional.pdf",
     "obs": "Valores por espessura (chave = mm). Raio mínimo = 175 x espessura. Vão = distância máx. entre apoios em aplicação plana (caimento mínimo 10%, flecha 50 mm, apoio em 4 bordas). Curva: até 1060 mm entre apoios conforme faixa de raio. Garantia 10 anos (6, 8 e 10 mm); 6 mm existe em 2 versões (1,30 kg/m² ambas). Linha refletiva/Infra Red na página da Polysolution (Cristal Refletiva, Fumê Refletiva, Bronze Refletiva, Ouro Bronze, Azul/Verde Refletivo, Pérola Full Reflective, Opal). Lista de cores do PDF sem indicação de quais espessuras.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id replaex-multilux-alveolar)"
    }
   },
   {
    "id": "fab-vick-policarbonato-compacto",
    "rotulo": "Chapa de policarbonato compacto 2 mm (Vick)",
    "grupo": "Policarbonato",
    "camadas": [
     {
      "rotulo": "Chapa de policarbonato compacto",
      "material": "Policarbonato",
      "e": 0.002
     }
    ],
    "telha": {
     "familia": "policarbonato",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Vick",
     "produto": "Chapa de policarbonato compacto",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      2,
      3,
      4,
      5,
      6,
      8,
      10
     ],
     "espessuraMm": 2,
     "raioMinM": 0.2,
     "raioMinPorEspM": {
      "2": 0.2,
      "3": 0.3,
      "4": 0.4,
      "5": 0.5,
      "6": 0.6,
      "8": 0.8,
      "10": 1
     },
     "raioFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34381/catalogo_policarbonato_compacto.pdf, 1, 2, 5, 6",
     "vaoMaxEntreApoios": 0.6,
     "vaoMaxPorEsp": {
      "3": 0.6,
      "4": 0.8,
      "5": 0.95,
      "6": 1.1,
      "8": 1.3,
      "10": 1.5
     },
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34381/catalogo_policarbonato_compacto.pdf, 1, 2, 5, 6",
     "pesoKgM2": 2.4,
     "pesoPorEsp": {
      "2": 2.4,
      "3": 3.6,
      "4": 4.8,
      "5": 6,
      "6": 7.2,
      "8": 9.6,
      "10": 12
     },
     "pesoKgPeca": null,
     "pesoFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34381/catalogo_policarbonato_compacto.pdf, 1, 2, 5, 6",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.002,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Cristal",
       "ral": null,
       "codigo": null,
       "hex": "#DDEBF2",
       "aproximado": true,
       "transparencia": 0.7
      },
      {
       "nome": "Azul",
       "ral": null,
       "codigo": null,
       "hex": "#2F5A8A",
       "aproximado": true
      },
      {
       "nome": "Verde",
       "ral": null,
       "codigo": null,
       "hex": "#3F6B45",
       "aproximado": true
      },
      {
       "nome": "Bronze",
       "ral": null,
       "codigo": null,
       "hex": "#8A6A45",
       "aproximado": true,
       "transparencia": 0.45
      },
      {
       "nome": "Fumê",
       "ral": null,
       "codigo": null,
       "hex": "#5C6166",
       "aproximado": true,
       "transparencia": 0.45
      },
      {
       "nome": "Branco",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34381/catalogo_policarbonato_compacto.pdf, 1, 2, 5, 6",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/vick-policarbonato-compacto.pdf",
     "obs": "Valores por espessura (chave = mm). Raio por espessura calculado pela regra da fonte (100 x e). Espessuras 0,75/1/1,5 e 12 mm sob consulta. Vão máximo em instalação plana; tabela de vãos para instalação curva por raio no PDF p.6. Espessura mínima recomendada p/ cobertura 3 mm. Formatos de chapa não informados no datasheet Vick; a Polysolution vende 2050x3000, 2050x6000, 1220x3050 e 1220x6000 mm (página web). Garantia 10 anos (amarelecimento). Inclinação mínima: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vick-policarbonato-compacto)"
    }
   },
   {
    "id": "fab-vick-telha-policarbonato-sinus",
    "rotulo": "Telha de policarbonato Sinus 0,8 mm (Vick)",
    "grupo": "Policarbonato",
    "camadas": [
     {
      "rotulo": "Telha de policarbonato Sinus (ondulada)",
      "material": "Policarbonato",
      "e": 0.0008
     }
    ],
    "telha": {
     "familia": "policarbonato",
     "subfamilia": null,
     "forma": "ondulada",
     "fabricante": "Vick",
     "produto": "Telha de policarbonato Sinus (ondulada)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.8
     ],
     "espessuraMm": 0.8,
     "raioMinM": 4,
     "raioMinPorEspM": null,
     "raioFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "vaoMaxEntreApoios": 1.26,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 10,
     "inclinacaoFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "1260 x 6000",
     "comprimentos": [
      6000
     ],
     "perfil": {
      "passo": 0.076,
      "altura": 0.018,
      "esp": 0.0008,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Cristal",
       "ral": null,
       "codigo": null,
       "hex": "#DDEBF2",
       "aproximado": true,
       "transparencia": 0.7
      },
      {
       "nome": "Azul",
       "ral": null,
       "codigo": null,
       "hex": "#2F5A8A",
       "aproximado": true
      },
      {
       "nome": "Fumê",
       "ral": null,
       "codigo": null,
       "hex": "#5C6166",
       "aproximado": true,
       "transparencia": 0.45
      },
      {
       "nome": "Branca",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      },
      {
       "nome": "Verde",
       "ral": null,
       "codigo": null,
       "hex": "#3F6B45",
       "aproximado": true
      },
      {
       "nome": "Bronze",
       "ral": null,
       "codigo": null,
       "hex": "#8A6A45",
       "aproximado": true,
       "transparencia": 0.45
      }
     ],
     "coresTexto": [],
     "fonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/vick-telha-policarbonato.pdf",
     "obs": "Versão Sinus Industrial: 0,9 x 1110 x 6000 mm, raio mínimo 20 m. Cores 'sob consulta'. Inclinação mínima 10%. Espaçamento de fixação máx. 1260 mm para inclinação < 30% e 1400 mm acima de 30%/paredes. Carga máx. 150 kg/m² em vão central de 1,00 m (100 em 1,25; 75 em 1,50). Texto também diz que curvatura longitudinal permite raio de 200 x espessura (conflita com a tabela de 4 m; adotado o valor da tabela). Passo/altura de onda: não encontrado no PDF (Polysolution cita 'Greca 76 x 18 mm' e onda alta '177 x 51 mm'). Transmissão de luz: cristal 89%.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vick-telha-policarbonato-sinus)"
    }
   },
   {
    "id": "fab-vick-telha-policarbonato-greca",
    "rotulo": "Telha de policarbonato Greca 0,8 mm (Vick)",
    "grupo": "Policarbonato",
    "camadas": [
     {
      "rotulo": "Telha de policarbonato Greca (trapezoidal)",
      "material": "Policarbonato",
      "e": 0.0008
     }
    ],
    "telha": {
     "familia": "policarbonato",
     "subfamilia": null,
     "forma": "trapezoidal",
     "fabricante": "Vick",
     "produto": "Telha de policarbonato Greca (trapezoidal)",
     "curvavel": true,
     "autoportante": false,
     "espessurasMm": [
      0.8
     ],
     "espessuraMm": 0.8,
     "raioMinM": 4,
     "raioMinPorEspM": null,
     "raioFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "vaoMaxEntreApoios": 1.26,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 10,
     "inclinacaoFonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "1260 x 6000",
     "comprimentos": [
      6000
     ],
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.0008,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Cristal",
       "ral": null,
       "codigo": null,
       "hex": "#DDEBF2",
       "aproximado": true,
       "transparencia": 0.7
      },
      {
       "nome": "Azul",
       "ral": null,
       "codigo": null,
       "hex": "#2F5A8A",
       "aproximado": true
      },
      {
       "nome": "Fumê",
       "ral": null,
       "codigo": null,
       "hex": "#5C6166",
       "aproximado": true,
       "transparencia": 0.45
      },
      {
       "nome": "Branca",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      },
      {
       "nome": "Verde",
       "ral": null,
       "codigo": null,
       "hex": "#3F6B45",
       "aproximado": true
      },
      {
       "nome": "Bronze",
       "ral": null,
       "codigo": null,
       "hex": "#8A6A45",
       "aproximado": true,
       "transparencia": 0.45
      }
     ],
     "coresTexto": [],
     "fonte": "Vick — http://api.aecweb.com.br/cls/catalogos/551/34382/catalogo_telha_em_policarbonato.pdf, 1, 2, 4",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/vick-telha-policarbonato.pdf",
     "obs": "Versão Greca Industrial: 0,8 x 1118 x 6000 mm (raio não informado). Inclinação mínima 10%. Espaçamento de fixação máx. 1260 mm para inclinação < 30% e 1400 mm acima de 30%/paredes. Carga máx. 150 kg/m² em vão central de 1,00 m (100 em 1,25; 75 em 1,50). Texto também diz que curvatura longitudinal permite raio de 200 x espessura (conflita com a tabela de 4 m; adotado o valor da tabela). Passo/altura de onda: não encontrado no PDF (Polysolution cita 'Greca 76 x 18 mm' e onda alta '177 x 51 mm'). Transmissão de luz: cristal 89%.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id vick-telha-policarbonato-greca)"
    }
   },
   {
    "id": "fab-fortlev-telha-translucida-prfv",
    "rotulo": "Telha translúcida PRFV (poliéster reforçado com fibra de vidro) - perfis Ondalev e Ondafort (Fortlev)",
    "grupo": "Fibra de vidro",
    "camadas": [
     {
      "rotulo": "Telha translúcida PRFV (poliéster reforçado com fibra de vidro) - perfis Ondal",
      "material": "Poliéster reforçado com fibra de vidro",
      "e": 0.006
     }
    ],
    "telha": {
     "familia": "fibra de vidro",
     "subfamilia": null,
     "forma": "ondulada",
     "fabricante": "Fortlev",
     "produto": "Telha translúcida PRFV (poliéster reforçado com fibra de vidro) - perfis Ondalev e Ondafort",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 8.7,
     "inclinacaoFonte": "Fortlev — https://www.fortlev.com.br/wp-content/uploads/2021/02/Manual-Catalogo-Tecnico-Telhas-Translucidas-Fortlev.pdf, 6-8",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "larguras 500 e 1100",
     "comprimentos": [
      1220,
      1530,
      1830,
      2130,
      2440,
      3660
     ],
     "perfil": {
      "passo": 0.076,
      "altura": 0.018,
      "esp": 0.006,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Incolor",
       "ral": null,
       "codigo": null,
       "hex": "#DDEBF2",
       "aproximado": true
      },
      {
       "nome": "Leitosa",
       "ral": null,
       "codigo": null,
       "hex": "#EEF0EE",
       "aproximado": true
      },
      {
       "nome": "Amarela",
       "ral": null,
       "codigo": null,
       "hex": "#E5C039",
       "aproximado": true
      },
      {
       "nome": "Azul",
       "ral": null,
       "codigo": null,
       "hex": "#2F5A8A",
       "aproximado": true
      },
      {
       "nome": "Verde",
       "ral": null,
       "codigo": null,
       "hex": "#3F6B45",
       "aproximado": true
      },
      {
       "nome": "Vermelha",
       "ral": null,
       "codigo": null,
       "hex": "#9E3A2B",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Fortlev — https://www.fortlev.com.br/wp-content/uploads/2021/02/Manual-Catalogo-Tecnico-Telhas-Translucidas-Fortlev.pdf, 6-8",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/fortlev-telhas-translucidas.pdf",
     "obs": "Inclinação mínima 5° (≈8,7%). Recobrimento longitudinal 14 cm (10°-20°) / 20 cm (<10° ou >20°). Tabela de medidas por cor saiu embaralhada na extração: comprimentos e larguras (0,50 / 1,10 m) são as opções listadas, sem garantia de combinação por cor/perfil. Desenhos indicam cotas 21 (Ondalev) e 52 (Ondafort) mm, provavelmente altura da onda - não confirmado. Espessura e peso: não encontrado. Formatos sob consulta: Ondina, Onduline, Trapezoidal. O mesmo PDF traz a versão em PVC (Ondalev 0,70/0,90 mm, leitosa/incolor).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id fortlev-telha-translucida-prfv)"
    }
   },
   {
    "id": "fab-precon-preconvc-colonial",
    "rotulo": "Telha de PVC PreconVC Colonial 2,5 mm (Precon)",
    "grupo": "PVC",
    "camadas": [
     {
      "rotulo": "Telha de PVC PreconVC Colonial",
      "material": "PVC",
      "e": 0.0025
     }
    ],
    "telha": {
     "familia": "pvc",
     "subfamilia": null,
     "forma": "capa-canal",
     "fabricante": "Precon",
     "produto": "Telha de PVC PreconVC Colonial",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      2.5
     ],
     "espessuraMm": 2.5,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 0.71,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 8, 16-17",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 10,
     "inclinacaoFonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 8, 16-17",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.77,
     "dimensoes": "largura 880",
     "comprimentos": [
      2300,
      2620,
      3280,
      3940,
      4590,
      5250
     ],
     "perfil": {
      "passo": 0.24,
      "altura": 0.08,
      "esp": 0.0025,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Cerâmica",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      },
      {
       "nome": "Marfim",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 8, 16-17",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/precon-preconvc-colonial.pdf",
     "obs": "Peso por comprimento (chave = mm). Espaçamento entre terças 710 mm nas regiões 1-4 e 660 mm na região 5 (5 m de altura). Área útil 1,69 m² (2,30 m) a 3,96 m² (5,25 m). Pesos de 2,62/3,28/3,94 m reconstruídos de coluna desalinhada (10,27/13/15,50 kg). Declividade mínima em duas águas: 10% (Colonial e Plan) e 20% (demais perfis); uma água a partir de 5%. Vão = espaçamento entre terças em edificação de 5 m de altura (tabela por região de vento, p.17-19). Não propaga chama (NBR 15575 / SINAT 07).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id precon-preconvc-colonial)"
    }
   },
   {
    "id": "fab-precon-preconvc-plan",
    "rotulo": "Telha de PVC PreconVC Plan 1,7 mm (Precon)",
    "grupo": "PVC",
    "camadas": [
     {
      "rotulo": "Telha de PVC PreconVC Plan",
      "material": "PVC",
      "e": 0.0017
     }
    ],
    "telha": {
     "familia": "pvc",
     "subfamilia": null,
     "forma": "trapezoidal",
     "fabricante": "Precon",
     "produto": "Telha de PVC PreconVC Plan",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      1.7
     ],
     "espessuraMm": 1.7,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 0.45,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 10, 17",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 10,
     "inclinacaoFonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 10, 17",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.8,
     "dimensoes": "largura 880",
     "comprimentos": [
      2420,
      3300
     ],
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.0017,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Cerâmica",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      },
      {
       "nome": "Marfim",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 10, 17",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/precon-preconvc-colonial.pdf",
     "obs": "Área útil 1,81 / 2,46 m². Espaçamento entre terças 450 mm (regiões 1-3; sem indicação para 4-5). Há também catálogo próprio precon-preconvc-plan.pdf. Declividade mínima em duas águas: 10% (Colonial e Plan) e 20% (demais perfis); uma água a partir de 5%. Vão = espaçamento entre terças em edificação de 5 m de altura (tabela por região de vento, p.17-19). Não propaga chama (NBR 15575 / SINAT 07).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id precon-preconvc-plan)"
    }
   },
   {
    "id": "fab-precon-preconvc-minionda",
    "rotulo": "Telha de PVC PreconVC Minionda 1,3 mm (Precon)",
    "grupo": "PVC",
    "camadas": [
     {
      "rotulo": "Telha de PVC PreconVC Minionda",
      "material": "PVC",
      "e": 0.0013
     }
    ],
    "telha": {
     "familia": "pvc",
     "subfamilia": null,
     "forma": "ondulada",
     "fabricante": "Precon",
     "produto": "Telha de PVC PreconVC Minionda",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      1.3
     ],
     "espessuraMm": 1.3,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 0.6,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 12, 17",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 20,
     "inclinacaoFonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 12, 17",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.86,
     "dimensoes": "largura 910",
     "comprimentos": [
      1800,
      2400
     ],
     "perfil": {
      "passo": 0.076,
      "altura": 0.018,
      "esp": 0.0013,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Branca",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      },
      {
       "nome": "Cerâmica",
       "ral": null,
       "codigo": null,
       "hex": "#B8653C",
       "aproximado": true
      },
      {
       "nome": "Marfim",
       "ral": null,
       "codigo": null,
       "hex": "#E6D8B8",
       "aproximado": true
      }
     ],
     "coresTexto": [],
     "fonte": "Precon — http://api.aecweb.com.br/cls/catalogos/9946/26013/preconvc.pdf, 12, 17",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/precon-preconvc-colonial.pdf",
     "obs": "Espaçamento entre terças 600 mm (regiões 1-2) e 500 mm (região 3). Trapezoidal PreconVC: 4,0/4,5/5,0 m x 0,92 m, útil 0,85 m, 2 mm, 12,88/14,50/16,10 kg, cores branca/marfim/cerâmica, terças 600-800 mm. Declividade mínima em duas águas: 10% (Colonial e Plan) e 20% (demais perfis); uma água a partir de 5%. Vão = espaçamento entre terças em edificação de 5 m de altura (tabela por região de vento, p.17-19). Não propaga chama (NBR 15575 / SINAT 07).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id precon-preconvc-minionda)"
    }
   },
   {
    "id": "fab-brasilit-kalheta",
    "rotulo": "Kalheta 8 mm (Brasilit)",
    "grupo": "Fibrocimento",
    "camadas": [
     {
      "rotulo": "Kalheta (fibrocimento CRFS sem amianto)",
      "material": "Fibrocimento",
      "e": 0.008
     }
    ],
    "telha": {
     "familia": "fibrocimento",
     "subfamilia": "estrutural",
     "forma": "trapezoidal",
     "fabricante": "Brasilit (Saint-Gobain)",
     "produto": "Kalheta (fibrocimento CRFS sem amianto)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      8
     ],
     "espessuraMm": 8,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 5,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Brasilit (Saint-Gobain) — https://api.aecweb.com.br/cls/catalogos/brasilit/kalheta.pdf, 2-3",
     "pesoKgM2": 24,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "Brasilit (Saint-Gobain) — https://api.aecweb.com.br/cls/catalogos/brasilit/kalheta.pdf, 2-3",
     "inclinacaoMinPct": 9,
     "inclinacaoFonte": "Brasilit (Saint-Gobain) — https://api.aecweb.com.br/cls/catalogos/brasilit/kalheta.pdf, 2-3",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.44,
     "dimensoes": "largura total 472 (terminal 563)",
     "comprimentos": [
      2000,
      2500,
      3000,
      3600,
      4000,
      4500,
      5000,
      5500,
      6000,
      6500,
      7200
     ],
     "perfil": {
      "passo": 0.44,
      "altura": 0.2,
      "esp": 0.008,
      "partida": false,
      "fonte": ""
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Brasilit (Saint-Gobain) — https://api.aecweb.com.br/cls/catalogos/brasilit/kalheta.pdf, 2-3",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/brasilit-kalheta.pdf",
     "obs": "Inclinação mínima 5° (9%); balanço máx. 1,50 m; carga acidental 150 kg no centro do vão máximo; peso de cálculo 24 kg/m² (inclui absorção, recobrimento e fixações). Tabela de peso por comprimento saiu deslocada uma linha na extração; pares reconstruídos pela ordem (≈9,3 kg/m linear - conferir no PDF). Desenho traz cotas 180/132/153 mm (altura provável 180, não confirmada). É o equivalente Brasilit ao 'Canalete 49'. Kalheta 49 e Kalhetão 90 da Brasilit: site bloqueia download automático (403). Cores: não informado (natural).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id brasilit-kalheta)"
    }
   },
   {
    "id": "fab-brasilit-kalhetao-90",
    "rotulo": "Kalhetão 90 8 mm (Brasilit)",
    "grupo": "Fibrocimento",
    "camadas": [
     {
      "rotulo": "Kalhetão 90 (fibrocimento CRFS sem amianto)",
      "material": "Fibrocimento",
      "e": 0.008
     }
    ],
    "telha": {
     "familia": "fibrocimento",
     "subfamilia": "estrutural",
     "forma": "trapezoidal",
     "fabricante": "Brasilit (Saint-Gobain)",
     "produto": "Kalhetão 90 (fibrocimento CRFS sem amianto)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      8
     ],
     "espessuraMm": 8,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 6.5,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Brasilit (Saint-Gobain) — https://api.aecweb.com.br/cls/catalogos/brasilit/kalhetao_90.pdf, 2",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": 9,
     "inclinacaoFonte": "Brasilit (Saint-Gobain) — https://api.aecweb.com.br/cls/catalogos/brasilit/kalhetao_90.pdf, 2",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.9,
     "dimensoes": "largura total 1000",
     "comprimentos": [
      3000,
      3700,
      4600,
      6000,
      6700,
      7400,
      8200,
      9200
     ],
     "perfil": {
      "passo": 0.9,
      "altura": 0.2,
      "esp": 0.008,
      "partida": false,
      "fonte": ""
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Brasilit (Saint-Gobain) — https://api.aecweb.com.br/cls/catalogos/brasilit/kalhetao_90.pdf, 2",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/brasilit-kalhetao90.pdf",
     "obs": "Balanço máx. 2,00 m (mín. 0,20 m); recobrimento longitudinal 0,25 m; avanço na calha 0,25 m; tolerância espessura -1/+2 mm. Desenho traz cota 245 mm junto à espessura (altura provável, não confirmada). Peso/m² de cálculo: não informado neste catálogo. Equivalente Brasilit ao 'Canalete 90'.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id brasilit-kalhetao-90)"
    }
   },
   {
    "id": "fab-eternit-canalete-49",
    "rotulo": "Telha Canalete 49 8 mm 8 mm (Eternit)",
    "grupo": "Fibrocimento",
    "camadas": [
     {
      "rotulo": "Telha Canalete 49 8 mm",
      "material": "Fibrocimento",
      "e": 0.008
     }
    ],
    "telha": {
     "familia": "fibrocimento",
     "subfamilia": "estrutural",
     "forma": "trapezoidal",
     "fabricante": "Eternit",
     "produto": "Telha Canalete 49 8 mm",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      8
     ],
     "espessuraMm": 8,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 5.5,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_49.pdf, 2",
     "pesoKgM2": 24,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_49.pdf, 2",
     "inclinacaoMinPct": 3,
     "inclinacaoFonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_49.pdf, 2",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.49,
     "dimensoes": null,
     "comprimentos": [
      2000,
      2500,
      3000,
      3600,
      4000,
      4500,
      5000,
      5500,
      6000,
      6500,
      7200
     ],
     "perfil": {
      "passo": 0.49,
      "altura": 0.2,
      "esp": 0.008,
      "partida": false,
      "fonte": ""
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_49.pdf, 2",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/eternit-canalete_49.pdf",
     "obs": "Inclinação mínima 2° (3%) sem recobrimento longitudinal e 3° (5%) com recobrimento; balanço máx. 1,50 m; sobreposição longitudinal mín. 25 cm; montar com largura útil exatamente 490 mm. ATENÇÃO: catálogo antigo - composição 'cimento e fibras de amianto crisotila'; o produto atual é sem amianto, conferir ficha vigente da Eternit. Altura do perfil: não encontrado no texto.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id eternit-canalete-49)"
    }
   },
   {
    "id": "fab-eternit-canalete-90",
    "rotulo": "Telha Canalete 90 8 mm 8 mm (Eternit)",
    "grupo": "Fibrocimento",
    "camadas": [
     {
      "rotulo": "Telha Canalete 90 8 mm",
      "material": "Fibrocimento",
      "e": 0.008
     }
    ],
    "telha": {
     "familia": "fibrocimento",
     "subfamilia": "estrutural",
     "forma": "trapezoidal",
     "fabricante": "Eternit",
     "produto": "Telha Canalete 90 8 mm",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      8
     ],
     "espessuraMm": 8,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 7,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_90.pdf, 2",
     "pesoKgM2": 24,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_90.pdf, 2",
     "inclinacaoMinPct": 3,
     "inclinacaoFonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_90.pdf, 2",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": 0.9,
     "dimensoes": "largura total 1000",
     "comprimentos": [
      3000,
      3700,
      4600,
      6000,
      6700,
      7400,
      8200,
      9200
     ],
     "perfil": {
      "passo": 0.9,
      "altura": 0.2,
      "esp": 0.008,
      "partida": false,
      "fonte": ""
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Eternit — https://api.aecweb.com.br/cls/catalogos/eternit/canalete_90.pdf, 2",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/eternit-canalete_90.pdf",
     "obs": "Inclinação mínima 2° (3%) sem recobrimento e 5° (9%) com recobrimento; balanço máx. 2 m; sobreposição 25 cm; módulo de montagem 908 mm. Carga até 2,5 kN no centro do vão máx. 7 m. Desenho: cotas 416, 545, 250 (fundo), 78 e 50 mm (altura provável 416 - não confirmada). ATENÇÃO: catálogo antigo com amianto crisotila; conferir ficha atual.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id eternit-canalete-90)"
    }
   },
   {
    "id": "fab-thermo-iso-telha-forro",
    "rotulo": "Telha termoacústica tipo forro (Thermo-Iso)",
    "grupo": "Sanduíche",
    "camadas": [
     {
      "rotulo": "Telha termoacústica tipo forro (aço + núcleo EPS/PUR/PIR/lã de rocha, face inf",
      "material": "Aço e núcleo isolante",
      "e": 0.03
     }
    ],
    "telha": {
     "familia": "sanduiche",
     "subfamilia": null,
     "forma": "trapezoidal",
     "fabricante": "Thermo-Iso",
     "produto": "Telha termoacústica tipo forro (aço + núcleo EPS/PUR/PIR/lã de rocha, face inferior retilínea)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 3.5,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Thermo-Iso — https://api.aecweb.com.br/cls/catalogos/39988/46010/142catalogo-coberturas-thermo-iso.pdf, 4-5",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": {
      "max_mm": 12000,
      "perfis": [
       "TR 25/1020",
       "TR 40/980",
       "TR 100/950",
       "ON 17/980"
      ]
     },
     "perfil": {
      "passo": 0.25,
      "altura": 0.04,
      "esp": 0.03,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [
      {
       "nome": "Preto",
       "ral": null,
       "codigo": null,
       "hex": "#2A2B2D",
       "aproximado": true
      },
      {
       "nome": "Branco",
       "ral": null,
       "codigo": null,
       "hex": "#EDEDEA",
       "aproximado": true
      },
      {
       "nome": "Azul",
       "ral": null,
       "codigo": null,
       "hex": "#2F5A8A",
       "aproximado": true
      },
      {
       "nome": "Verde",
       "ral": null,
       "codigo": null,
       "hex": "#3F6B45",
       "aproximado": true
      },
      {
       "nome": "Vermelho",
       "ral": null,
       "codigo": null,
       "hex": "#9E3A2B",
       "aproximado": true
      },
      {
       "nome": "Amarelo",
       "ral": null,
       "codigo": null,
       "hex": "#E5C039",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "Metálica"
     ],
     "fonte": "Thermo-Iso — https://api.aecweb.com.br/cls/catalogos/39988/46010/142catalogo-coberturas-thermo-iso.pdf, 4-5",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/thermoiso-coberturas.pdf",
     "obs": "Nome do perfil = altura/largura útil (ex.: TR 40/980 -> trapézio 40 mm, útil 980 mm), convenção de mercado não explicada no catálogo. Vão 'até 3,5 m' citado para núcleo PUR/PIR. Espessuras, peso e inclinação mínima: não encontrado. Cores 'meramente ilustrativas'.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id thermo-iso-telha-forro)"
    }
   },
   {
    "id": "fab-onduline-onduvilla",
    "rotulo": "Telha ecológica Premium Onduvilla 3 mm (Onduline)",
    "grupo": "Ecológica",
    "camadas": [
     {
      "rotulo": "Telha ecológica Premium Onduvilla",
      "material": "Fibra vegetal e betume",
      "e": 0.003
     }
    ],
    "telha": {
     "familia": "ecologica",
     "subfamilia": null,
     "forma": "ondulada",
     "fabricante": "Onduline",
     "produto": "Telha ecológica Premium Onduvilla",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      3
     ],
     "espessuraMm": 3,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 0.32,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2023-09/ficha-tecnica-telha-onduvilla_2023_0.pdf, 1",
     "pesoKgM2": 3.1,
     "pesoPorEsp": null,
     "pesoKgPeca": 1.3,
     "pesoFonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2023-09/ficha-tecnica-telha-onduvilla_2023_0.pdf, 1",
     "inclinacaoMinPct": 27,
     "inclinacaoFonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2023-09/ficha-tecnica-telha-onduvilla_2023_0.pdf, 1",
     "pecasM2": null,
     "galga": {
      "m": 0.32,
      "fonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2023-09/ficha-tecnica-telha-onduvilla_2023_0.pdf, 1"
     },
     "larguraUtilM": null,
     "dimensoes": "1070 x 400",
     "comprimentos": null,
     "perfil": {
      "passo": 0.195,
      "altura": 0.038,
      "esp": 0.003,
      "partida": false,
      "fonte": "catálogo: passo 195 mm, altura 38 mm"
     },
     "cores": [],
     "coresTexto": [
      "Shaded Red",
      "Shaded Green",
      "Brown",
      "Black"
     ],
     "fonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2023-09/ficha-tecnica-telha-onduvilla_2023_0.pdf, 1",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/onduline-onduvilla.pdf",
     "obs": "Ficha: comprimento 40 cm x largura 107 cm (6 ondas); área total 0,43 m², área útil 0,31 m² (≈3,2 peças/m², não declarado). Apoios c/c 32 cm; recobrimento horizontal 8 cm, vertical 1 onda; beiral máx. 5 cm; 5 fixadores/telha. Telha fibroasfáltica (fibra de celulose + betume), NBR 16688-1. Garantia 15 anos (cadastro). Fogo: Ip 31,4 classe B; III-A.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id onduline-onduvilla)"
    }
   },
   {
    "id": "fab-onduline-stilo",
    "rotulo": "Telha ecológica Onduline Stilo 3 mm (Onduline)",
    "grupo": "Ecológica",
    "camadas": [
     {
      "rotulo": "Telha ecológica Onduline Stilo",
      "material": "Fibra vegetal e betume",
      "e": 0.003
     }
    ],
    "telha": {
     "familia": "ecologica",
     "subfamilia": null,
     "forma": "ondulada",
     "fabricante": "Onduline",
     "produto": "Telha ecológica Onduline Stilo",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      3
     ],
     "espessuraMm": 3,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": 0.46,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2024-04/FICHA%20T%C3%89CNICA%20-%20TELHA%20STILO_0.pdf, 1",
     "pesoKgM2": 3.4,
     "pesoPorEsp": null,
     "pesoKgPeca": 6.1,
     "pesoFonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2024-04/FICHA%20T%C3%89CNICA%20-%20TELHA%20STILO_0.pdf, 1",
     "inclinacaoMinPct": 27,
     "inclinacaoFonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2024-04/FICHA%20T%C3%89CNICA%20-%20TELHA%20STILO_0.pdf, 1",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "2000 x 950",
     "comprimentos": null,
     "perfil": {
      "passo": 0.144,
      "altura": 0.038,
      "esp": 0.003,
      "partida": false,
      "fonte": "catálogo: passo 144 mm, altura 38 mm"
     },
     "cores": [
      {
       "nome": "Vermelha",
       "ral": null,
       "codigo": null,
       "hex": "#9E3A2B",
       "aproximado": true
      },
      {
       "nome": "Verde",
       "ral": null,
       "codigo": null,
       "hex": "#3F6B45",
       "aproximado": true
      },
      {
       "nome": "Marrom",
       "ral": null,
       "codigo": null,
       "hex": "#5B3A29",
       "aproximado": true
      }
     ],
     "coresTexto": [
      "Preta"
     ],
     "fonte": "Onduline — https://br.onduline.com/sites/onduline_br/files/2024-04/FICHA%20T%C3%89CNICA%20-%20TELHA%20STILO_0.pdf, 1",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/onduline-stilo.pdf",
     "obs": "7 ondas + planos; área total 1,90 m², útil 1,64 m². Apoios c/c 46 cm; recobrimento horizontal 16 cm; 18 fixadores/telha. DIVERGÊNCIA: a página web informa 200 x 82 cm, 5,2 kg, 1,33 m² útil e 16 fixadores - adotada a ficha PDF (22/03/2024). Telha fibroasfáltica (fibra de celulose + betume), NBR 16688-1. Garantia 15 anos (cadastro). Fogo: Ip 31,4 classe B; III-A.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id onduline-stilo)"
    }
   },
   {
    "id": "fab-inova-recycle-telha-ecologica-premium",
    "rotulo": "Telha Ecológica Premium 6 mm (Inova Recycle)",
    "grupo": "Ecológica",
    "camadas": [
     {
      "rotulo": "Telha Ecológica Premium (tubos de creme dental reciclados + laminado superior)",
      "material": "Fibra vegetal e betume",
      "e": 0.006
     }
    ],
    "telha": {
     "familia": "ecologica",
     "subfamilia": null,
     "forma": "ondulada",
     "fabricante": "Inova Recycle",
     "produto": "Telha Ecológica Premium (tubos de creme dental reciclados + laminado superior)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [
      6
     ],
     "espessuraMm": 6,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": 12,
     "pesoFonte": "Inova Recycle — https://www.aecweb.com.br/produto/telha-ecologica-premium/63577, página de produto",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "2200 x 960",
     "comprimentos": null,
     "perfil": {
      "passo": 0.076,
      "altura": 0.018,
      "esp": 0.006,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Inova Recycle — https://www.aecweb.com.br/produto/telha-ecologica-premium/63577, página de produto",
     "pdfLocal": null,
     "obs": "'Suporta até 150 kg por m²'. Perfil, vão entre apoios, inclinação mínima e cores: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id inova-recycle-telha-ecologica-premium)"
    }
   },
   {
    "id": "fab-ibravir-telha-vidro-romana-t",
    "rotulo": "Telha de vidro texturizada Romana T (Ibravir)",
    "grupo": "Vidro",
    "camadas": [
     {
      "rotulo": "Telha de vidro texturizada Romana T (80% vidro reciclado)",
      "material": "Vidro",
      "e": 0.01
     }
    ],
    "telha": {
     "familia": "vidro",
     "subfamilia": null,
     "forma": "romana",
     "fabricante": "Ibravir (Ibravidros)",
     "produto": "Telha de vidro texturizada Romana T (80% vidro reciclado)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "400 x 215",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.035,
      "esp": 0.01,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Ibravir (Ibravidros) — https://ibravidros.com.br/?product=telha-de-vidro-texturizada-romana-t-kit-com-06-unidades, página de produto",
     "pdfLocal": null,
     "obs": "Vendida em kit de 6 peças; peso do kit 13 kg com embalagem 35 x 49 x 59 cm (peso de frete, não peso líquido por peça). Linha também tem Romana T 13, Colonial Capa/Canal T, Plan Capa/Canal/Mineira T, Americana T, Francesa Paulista/Paraná/Carioca, Portuguesa Capanal e lisas. Espessura, peças/m² e inclinação: não encontrado (segue a telha cerâmica do mesmo perfil).",
     "pesquisa": "pesquisa de catálogos 12/2026 (id ibravir-telha-vidro-romana-t)"
    }
   },
   {
    "id": "fab-ibravir-telha-vidro-francesa-paulista",
    "rotulo": "Telha de vidro texturizada Francesa Paulista (Ibravir)",
    "grupo": "Vidro",
    "camadas": [
     {
      "rotulo": "Telha de vidro texturizada Francesa Paulista",
      "material": "Vidro",
      "e": 0.01
     }
    ],
    "telha": {
     "familia": "vidro",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Ibravir (Ibravidros)",
     "produto": "Telha de vidro texturizada Francesa Paulista",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": null,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "não verificado",
     "inclinacaoMinPct": null,
     "inclinacaoFonte": "não verificado: o catálogo não traz a inclinação mínima",
     "pecasM2": null,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": "400 x 240",
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.01,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [],
     "fonte": "Ibravir (Ibravidros) — https://ibravidros.com.br/?product=telha-de-vidro-texturizada-francesa-paulista-kit-com-06-unidades, página de produto",
     "pdfLocal": null,
     "obs": "Kit de 6 peças; peso do kit 16 kg (frete, embalagem 35 x 49 x 59 cm). Espessura, peças/m² e inclinação: não encontrado.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id ibravir-telha-vidro-francesa-paulista)"
    }
   },
   {
    "id": "fab-brasilit-shingle-landmark-ar",
    "rotulo": "Telha Shingle Landmark AR (Brasilit)",
    "grupo": "Shingle",
    "camadas": [
     {
      "rotulo": "Telha Shingle Landmark AR (laminada)",
      "material": "Shingle asfáltico",
      "e": 0.005
     }
    ],
    "telha": {
     "familia": "shingle",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Brasilit (CertainTeed)",
     "produto": "Telha Shingle Landmark AR (laminada)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": 12,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "Brasilit (CertainTeed) — http://api.aecweb.com.br/cls/catalogos/8438/36860/Catalogo-shingle.pdf, 12-13 (numeração impressa)",
     "inclinacaoMinPct": 16,
     "inclinacaoFonte": "Brasilit (CertainTeed) — http://api.aecweb.com.br/cls/catalogos/8438/36860/Catalogo-shingle.pdf, 12-13 (numeração impressa)",
     "pecasM2": 7.1,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [
      "Resawn Shake",
      "Moire Black"
     ],
     "fonte": "Brasilit (CertainTeed) — http://api.aecweb.com.br/cls/catalogos/8438/36860/Catalogo-shingle.pdf, 12-13 (numeração impressa)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/brasilit-shingle-landmark.pdf",
     "obs": "Pacote 37,2 kg, 3,1 m² úteis, 22 telhas; garantia 30 anos. Versão Landmark Solaris Gold (refletiva): 12,52 kg/m², 7,10 telhas/m², cores Max Def Resawn Shake e Max Def Weathered Wood. Inclinação mínima 16% (9,5°); entre 16% e 33% exige manta de subcobertura; acima de 173% (60°) reforçar fixação. Base OSB 1200 x 2400 mm (11,1 mm, 7,08 kg/m²). Fabricação CertainTeed. Tegola e IKO: ficha técnica brasileira não encontrada.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id brasilit-shingle-landmark-ar)"
    }
   },
   {
    "id": "fab-brasilit-shingle-highland-slate",
    "rotulo": "Telha Shingle Highland Slate (Brasilit)",
    "grupo": "Shingle",
    "camadas": [
     {
      "rotulo": "Telha Shingle Highland Slate (aparência de ardósia)",
      "material": "Shingle asfáltico",
      "e": 0.005
     }
    ],
    "telha": {
     "familia": "shingle",
     "subfamilia": null,
     "forma": "plana",
     "fabricante": "Brasilit (CertainTeed)",
     "produto": "Telha Shingle Highland Slate (aparência de ardósia)",
     "curvavel": false,
     "autoportante": false,
     "espessurasMm": [],
     "espessuraMm": null,
     "raioMinM": null,
     "raioMinPorEspM": null,
     "raioFonte": null,
     "vaoMaxEntreApoios": null,
     "vaoMaxPorEsp": null,
     "vaoMaxPlanaPorEsp": null,
     "vaoFonte": "não verificado: o catálogo consultado não traz o vão",
     "pesoKgM2": 12.51,
     "pesoPorEsp": null,
     "pesoKgPeca": null,
     "pesoFonte": "Brasilit (CertainTeed) — http://api.aecweb.com.br/cls/catalogos/8438/36860/Catalogo-shingle.pdf, 10-11 (numeração impressa)",
     "inclinacaoMinPct": 16,
     "inclinacaoFonte": "Brasilit (CertainTeed) — http://api.aecweb.com.br/cls/catalogos/8438/36860/Catalogo-shingle.pdf, 10-11 (numeração impressa)",
     "pecasM2": 5.37,
     "galga": null,
     "larguraUtilM": null,
     "dimensoes": null,
     "comprimentos": null,
     "perfil": {
      "passo": 0.3,
      "altura": 0.012,
      "esp": 0.005,
      "partida": true,
      "fonte": "valor de partida — conferir (o catálogo não cota o passo nem a altura; só serve ao desenho 3D)"
     },
     "cores": [],
     "coresTexto": [
      "Black Granite",
      "Tudor Brown"
     ],
     "fonte": "Brasilit (CertainTeed) — http://api.aecweb.com.br/cls/catalogos/8438/36860/Catalogo-shingle.pdf, 10-11 (numeração impressa)",
     "pdfLocal": "dados-fonte/telhas-catalogos/pdf/brasilit-shingle-landmark.pdf",
     "obs": "Pacote 37,29 kg, 2,98 m² úteis, 16 telhas; garantia 50 anos. Linha Independence: 12,65 kg/m², 8,82 telhas/m², cores Burnt Sienna e Charcoal Black. Inclinação mínima 16% (9,5°); entre 16% e 33% exige manta de subcobertura; acima de 173% (60°) reforçar fixação. Base OSB 1200 x 2400 mm (11,1 mm, 7,08 kg/m²). Fabricação CertainTeed. Tegola e IKO: ficha técnica brasileira não encontrada.",
     "pesquisa": "pesquisa de catálogos 12/2026 (id brasilit-shingle-highland-slate)"
    }
   }
  ];
  var CORES_EXTRA = [
   {
    "existente": "cer-romana-eurotop-toptelha",
    "cores": []
   },
   {
    "existente": "kingspan-isotelha-trapezoidal-pir-ap",
    "cores": [
     {
      "nome": "RAL 9003",
      "ral": "RAL 9003",
      "codigo": null,
      "hex": "#F4F4F4",
      "hexDeRal": true
     },
     {
      "nome": "RAL 7035",
      "ral": "RAL 7035",
      "codigo": null,
      "hex": "#D7D7D7",
      "hexDeRal": true
     },
     {
      "nome": "RAL 1015",
      "ral": "RAL 1015",
      "codigo": null,
      "hex": "#E6D2B5",
      "hexDeRal": true
     },
     {
      "nome": "RAL 5010",
      "ral": "RAL 5010",
      "codigo": null,
      "hex": "#0E294B",
      "hexDeRal": true
     },
     {
      "nome": "RAL 9006",
      "ral": "RAL 9006",
      "codigo": null,
      "hex": "#A5A5A5",
      "hexDeRal": true
     },
     {
      "nome": "RAL 3000",
      "ral": "RAL 3000",
      "codigo": null,
      "hex": "#AF2B1E",
      "hexDeRal": true
     }
    ]
   }
  ];
  var BimTelhasFab = { TELHAS_FAB: TELHAS_FAB, CORES_EXTRA: CORES_EXTRA, GERADO_DE: "dados-fonte/telhas-catalogos/telhas-pesquisa-2026-12.json" };
  global.BimTelhasFab = BimTelhasFab;
  if (typeof module !== "undefined" && module.exports) module.exports = BimTelhasFab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
