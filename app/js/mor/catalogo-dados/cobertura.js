/*RA:92b2cfcd15b6125c3bcb09efa51e84ec:50dff9a8d6aba119d4ab32e3aa69c1da*/
(function (a) {
"use strict";
var b = a.MorDados = a.MorDados || {};
var c = "cob.tipo!='laje'";
var d = c + " && cob.estrutura=='madeira'";
var e = c + " && cob.estrutura=='metalica'";
var f = "(cob.tipo=='ceramica'||cob.tipo=='concreto')";
var g = "(cob.tipo=='fibrocimento'||cob.tipo=='metalica')";
(b.etapas = b.etapas || []).push({
id: "cobertura", etapa: "COBERTURA", ordem: 5,
geometria: "cobertura",
premissas: [
"Telhado de 2 águas sobre planta retangular 1:1,5; área de telhado = Ap × fator de beiral × fator de inclinação.",
"Inclinação padrão por tipo de telha: cerâmica 35 %, concreto 30 %, fibrocimento 15 %, metálica termoacústica 10 % (a inclinação mínima do fabricante vale mais que este padrão)."
],
perguntas: [
{ id: "cob.tipo", txt: "Tipo de cobertura", op: ["ceramica", "concreto", "fibrocimento", "metalica", "laje"],
rotulos: { ceramica: "Telha cerâmica", concreto: "Telha de concreto", fibrocimento: "Telha de fibrocimento", metalica: "Telha metálica termoacústica (sanduíche)", laje: "Laje impermeabilizada (sem telhado)" }, padrao: "ceramica" },
{ id: "cob.estrutura", txt: "Estrutura do telhado", op: ["madeira", "metalica"], rotulos: { madeira: "Madeira", metalica: "Aço (metálica)" }, quando: c, padrao: "madeira" },
{ id: "cob.inclinacao", txt: "Inclinação (%)", num: true, quando: c, padraoDe: "cob.tipo", mapa: { ceramica: 35, concreto: 30, fibrocimento: 15, metalica: 10, laje: 0 }, min: 0, max: 100 },
{ id: "cob.beiral", txt: "Beiral (m)", num: true, quando: c, padrao: 0.5, min: 0, max: 2 },
{ id: "cob.cumeeira", txt: "Cumeeira", bool: true, quando: c, padraoExpr: f },
{ id: "cob.calha", txt: "Calha e condutores de água pluvial", bool: true, quando: c, padraoExpr: "padrao!='popular'" },
{ id: "cob.rufo", txt: "Rufo nas empenas", bool: true, quando: c, padrao: false }
],
itens: [
{ chave: "impLaje", cod: "impLaje", quando: "cob.tipo=='laje'", qtd: "Ap*1.10", formula: "Ap × 1,10 (rodapé de 30 cm na platibanda)", intencao: "impermeabilização de laje de cobertura" },
{ chave: "tramaMadeira", cod: "trama2", quando: d + " && " + f, qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "trama de madeira ripas caibros terças telha cerâmica ou concreto" },
{ chave: "tramaMadeiraTerca", cod: "tramaTerca", quando: d + " && " + g, qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "trama de madeira terças telha ondulada fibrocimento metálica" },
{ chave: "tesouraMadeira", quando: d, qtd: "max(2,ceil(Lmaior/3-1e-9)+1)", desc: "FABRICAÇÃO E INSTALAÇÃO DE TESOURA INTEIRA EM MADEIRA NÃO APARELHADA, VÃO ATÉ 8 M, PARA TELHADO", un: "un", formula: "lado maior ÷ 3,00 m + 1 (tesouras a cada 3 m)", intencao: "tesoura de madeira telhado" },
{ chave: "tramaAcoCer", cod: "trAcoCer", quando: e + " && cob.tipo=='ceramica'", qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "trama de aço ripas caibros terças telha cerâmica" },
{ chave: "tramaAcoConc", cod: "trAcoConc", quando: e + " && cob.tipo=='concreto'", qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "trama de aço ripas caibros terças telha de encaixe concreto" },
{ chave: "tramaAcoOnd", cod: "trAcoOnd", quando: e + " && " + g, qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "trama de aço terças telha ondulada fibrocimento metálica termoacústica" },
{ chave: "tesouraAco", quando: e, qtd: null, desc: "FABRICAÇÃO E INSTALAÇÃO DE TESOURA (INTEIRA OU MEIA) EM AÇO, INCLUSO IÇAMENTO, EXCLUSIVE PINTURA", un: "kg", formula: "peso da estrutura depende do projeto estrutural (vão e carga) — informar a quantidade", intencao: "tesoura de aço telhado" },
{ chave: "telhaCer", cod: "telhaCer", quando: "cob.tipo=='ceramica'", qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "telhamento telha cerâmica" },
{ chave: "telhaConc", cod: "telhaConc", quando: "cob.tipo=='concreto'", qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "telhamento telha de concreto" },
{ chave: "telhaFibro", cod: "telhaFibro", quando: "cob.tipo=='fibrocimento'", qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "telhamento telha ondulada fibrocimento" },
{ chave: "telhaMet", cod: "telhaMet", quando: "cob.tipo=='metalica'", qtd: "Acob", formula: "Acob = Ap × fator de beiral × fator de inclinação", intencao: "telhamento telha metálica termoacústica" },
{ chave: "cumeCer", cod: "cumeCer", quando: "cob.cumeeira && cob.tipo=='ceramica'", qtd: "Lcumeeira", formula: "lado maior da projeção = √(1,5 × Ap)", intencao: "cumeeira telha cerâmica" },
{ chave: "cumeConc", cod: "cumeConc", quando: "cob.cumeeira && cob.tipo=='concreto'", qtd: "Lcumeeira", formula: "lado maior da projeção = √(1,5 × Ap)", intencao: "cumeeira telha de concreto" },
{ chave: "cumeFibro", cod: "cumeFibro", quando: "cob.cumeeira && cob.tipo=='fibrocimento'", qtd: "Lcumeeira", formula: "lado maior da projeção = √(1,5 × Ap)", intencao: "cumeeira telha ondulada fibrocimento" },
{ chave: "cumeMet", quando: "cob.cumeeira && cob.tipo=='metalica'", qtd: "Lcumeeira", desc: "CUMEEIRA PARA TELHA METÁLICA TERMOACÚSTICA, INCLUSO ACESSÓRIOS DE FIXAÇÃO", un: "m", formula: "lado maior da projeção = √(1,5 × Ap)", intencao: "cumeeira telha metálica termoacústica" },
{ chave: "calha", cod: "calha", quando: c + " && cob.calha", qtd: "Lcalha", formula: "2 beirais × lado maior da projeção", intencao: "calha de aço galvanizado" },
{ chave: "condutor", quando: c + " && cob.calha", qtd: "4*Hdesc", desc: "TUBO PVC SÉRIE R ÁGUA PLUVIAL DN 100 MM, CONDUTOR VERTICAL", un: "m", formula: "4 descidas × (pé-direito × pavimentos + 0,50 m)", intencao: "condutor vertical água pluvial pvc dn 100" },
{ chave: "rufo", cod: "rufo", quando: c + " && cob.rufo", qtd: "2*Lmenor*fi", formula: "empenas: 2 empenas × 2 águas × (lado menor ÷ 2) × fator de inclinação = 2 × lado menor × fi", intencao: "rufo de aço galvanizado empena" }
]
});
if (typeof module !== "undefined" && module.exports) module.exports = b.etapas;
})(typeof window !== "undefined" ? window : globalThis);
