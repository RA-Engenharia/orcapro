/*RA:93c7d0ee0da1425be9c1b30706ceebcd:3b8098cba4469743401fd9eff118917a*/
(function (a) {
"use strict";
var b = a.MorDados = a.MorDados || {};
function c(e, f, g, h, i, j) {
var k = { chave: e, quando: i || "", qtd: null, formula: g, intencao: h }, l;
if (f) k.cod = f;
if (j) for (l in j) if (Object.prototype.hasOwnProperty.call(j, l)) k[l] = j[l];
return k;
}
var d = (b.etapas = b.etapas || []);
d.push({
id: "pluvial", etapa: "INSTALAÇÕES PLUVIAIS", ordem: 12.5, novo: true,
premissas: ["Calha, condutor vertical e rufo estão na etapa COBERTURA. Aqui ficam a rede horizontal e as caixas, cuja extensão depende da implantação e do ponto de lançamento."],
perguntas: [],
itens: [
c("ramalPluvial", "plu100r", "comprimento da rede horizontal até o ponto de lançamento (implantação)", "tubo pvc série r água pluvial dn 100 ramal de encaminhamento", ""),
c("coletor150", "plu150v", "trecho de DN 150 mm, se a vazão pedir (cálculo da rede pluvial)", "tubo pvc série r água pluvial dn 150", ""),
c("caixaAreia", null, "nº de caixas de areia/passagem nas mudanças de direção (implantação)", "caixa de areia e passagem pluvial em alvenaria", "", { desc: "CAIXA DE AREIA/PASSAGEM PLUVIAL EM ALVENARIA, COM TAMPA", un: "un", implicito: true, porque: "a rede horizontal precisa de caixa onde muda de direção para limpeza e retenção de areia" }),
c("bocaLobo", "bocaLobo", "nº de bocas de lobo (implantação, junto à sarjeta)", "caixa para boca de lobo com grelha", "")
]
});
d.push({
id: "spda", etapa: "SPDA (PARA-RAIOS)", ordem: 12.6, novo: true,
premissas: ["O SPDA se dimensiona pela NBR 5419 (nível de proteção, esfera rolante, malha): captores, descidas e hastes vêm do projeto específico — as quantidades ficam pendentes."],
perguntas: [],
itens: [
c("captor", "captor", "nº de captores do projeto de SPDA", "captor franklin para spda", ""),
c("mastro", "mastro", "nº de bases de mastro do projeto de SPDA", "base metálica para mastro spda", ""),
c("cabosDescida", "caboNu50", "comprimento de cabo de descida e de malha do projeto de SPDA", "cabo de cobre nu 50 mm2 spda", ""),
c("hastesSpda", "haste", "nº de hastes de aterramento do projeto de SPDA", "haste de aterramento 5/8 3 metros", ""),
c("caixaInspecaoSpda", null, "1 caixa de inspeção por haste (projeto)", "caixa de inspeção de aterramento", "", { desc: "CAIXA DE INSPEÇÃO PARA ATERRAMENTO COM TAMPA", un: "un", implicito: true, porque: "cada haste de aterramento tem de poder ser inspecionada e medida" })
]
});
d.push({
id: "incendio", etapa: "INSTALAÇÕES DE PREVENÇÃO E COMBATE A INCÊNDIO", ordem: 12.7, novo: true,
premissas: ["O projeto de segurança contra incêndio aprovado no Corpo de Bombeiros define o que a obra leva (extintores, sinalização, iluminação de emergência, hidrantes): as quantidades ficam pendentes."],
perguntas: [],
itens: [
c("extintorPQS", "extPQS", "nº de extintores de pó químico do projeto aprovado", "extintor de incêndio portátil pó químico", ""),
c("extintorCO2", "extCO2", "nº de extintores de CO2 (quadros elétricos) do projeto aprovado", "extintor de incêndio portátil co2", ""),
c("sinalizacaoEmergencia", "sinalFoto", "nº de placas fotoluminescentes (saídas, extintores) do projeto aprovado", "placa de sinalização de segurança contra incêndio fotoluminescente", ""),
c("luminariaEmergencia", "emerg", "nº de luminárias de emergência do projeto aprovado", "luminária de emergência led", ""),
c("abrigoHidrante", "abrigoHid", "nº de hidrantes do projeto aprovado (obrigatório só em algumas edificações)", "abrigo para hidrante com registro e adaptador storz", ""),
c("mangueiraIncendio", "mangueira", "1 mangueira por hidrante (projeto aprovado)", "mangueira de incêndio tipo 1 de 1 1/2 polegada", "")
]
});
if (typeof module !== "undefined" && module.exports) module.exports = b.etapas;
})(typeof window !== "undefined" ? window : globalThis);
