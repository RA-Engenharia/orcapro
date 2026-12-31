/*RA:fb72fc699c8c76fdc7a52ed2333ac909:93b479cd99140d5eea5729a7354f31d1*/
(function (a) {
"use strict";
var b = "CBMMG IT 03, 2ª ed. (portarias 83 e 84/2026), ";
var c = {
MG: {
id: "MG", nome: "Minas Gerais (CBMMG)", orgao: "Corpo de Bombeiros Militar de Minas Gerais", processo: "PSCIP", tituloProjeto: "PROJETO DE PREVENÇÃO E COMBATE A INCÊNDIO E PÂNICO", envio: "Infoscip",
escalas: { planta: 100, corte: 100, fachada: 100, implantacao: [100, 200, 500], situacao: [1000, 2000], fonte: b + "5.2.1 c)" },
escalasVedadas: [50, 75, 125, 250, 750],
limites: { dwgMB: 60, totalMB: 100, fonte: b + "5.1.1.2 e 5.1.1.3" },
cor: { medidas: "#ff0000", resto: "branco ou cinza", fonte: b + "5.2.1.1" },
legislacao: "Decreto nº 47.998/2020", tabelas: "da IT 01, 10ª Edição",
quadro: { titulo: "QUADRO INFORMATIVO - MEDIDAS DE SEGURANÇA", fonte: b + "Anexo E.2" },
medidas: [
{ id: "viatura", nome: "Acesso de Viaturas", ref: "Conforme IT 04", sem: true },
{ id: "estrutura", nome: "Segurança Estrutural contra Incêndio", ref: "Conforme IT 06", sem: true },
{ id: "comph", nome: "Compartimentação Horizontal", ref: "Conforme IT 07", sem: true },
{ id: "compv", nome: "Compartimentação Vertical", ref: "Conforme IT 07", sem: true },
{ id: "saidas", nome: "Saídas de Emergência", ref: "Conforme IT 08" },
{ id: "plano", nome: "Plano de Intervenção de Incêndio", ref: "Conforme IT 11", sem: true },
{ id: "brigada", nome: "Brigada de Incêndio", ref: "Conforme IT 12", sem: true },
{ id: "iluminacao", nome: "Iluminação de Emergência", ref: "Conforme IT 13 e NBR 10898" },
{ id: "deteccao", nome: "Detecção de Incêndio", ref: "Conforme IT 14 e NBR 17240" },
{ id: "alarme", nome: "Alarme de Incêndio", ref: "Conforme IT 14" },
{ id: "sinalizacao", nome: "Sinalização de Emergência", ref: "Conforme IT 15" },
{ id: "extintores", nome: "Extintores", ref: "Conforme IT 16" },
{ id: "hidrantes", nome: "Hidrantes e Mangotinhos", ref: "Conforme IT 17" },
{ id: "chuveiros", nome: "Chuveiros Automáticos", ref: "Conforme IT 18" },
{ id: "cmar", nome: "Controle de Materiais de Acabamento e de Revestimento", ref: "Conforme a IT de controle de materiais", sem: true },
{ id: "fumaca", nome: "Controle de Fumaça", ref: "Conforme IT 41", sem: true }
],
situacoes: [{ id: "nova", nome: "Nova" }, { id: "existente", nome: "Existente (anterior a 02 de julho de 2005)" }, { id: "construida", nome: "Construída (entre 02 de julho de 2005 e 31 de dezembro de 2016)" }],
hidrante: { min: 1.0, max: 1.5, fonte: "CBMMG IT 17 5.7.1 d)" }, recalque: { min: 0.6, max: 1.0, fonte: "CBMMG IT 17 5.3.5" },
acionador: { min: 0.9, max: 1.35, fonte: "CBMMG IT 14 5.10" }, central: { min: 1.4, max: 1.6, fonte: "CBMMG IT 14 5.6.3" },
corrimaoAfastamento: { valor: 0.04, fonte: "CBMMG IT 08 5.8.2.4" }
}
};
var d = { simbolo: { valor: 5, un: "mm no papel", nivel: "C", fonte: "critério RA (IT 03 5.2.2.2 b pede símbolo proporcional à escala, sem dar a medida)" }, letra: { valor: 2.5, un: "mm", nivel: "C", fonte: "critério RA" } };
var e = { PERFIS: c, CRIT: d };
a.PscipDados = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
