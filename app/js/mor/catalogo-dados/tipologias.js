/*RA:6ddc3a70cd2fb11463de187b1c72f85c:37dc0ce90b458a872a9176496235930c*/
(function (a) {
"use strict";
var b = a.MorDados = a.MorDados || {};
var c = "SERVIÇOS PRELIMINARES";
var d = ["ALVENARIA E VEDAÇÃO", "IMPERMEABILIZAÇÃO", "COBERTURA", "REVESTIMENTOS DE PAREDE", "PISOS", "FORRO", "ESQUADRIAS", "PINTURA", "INSTALAÇÕES ELÉTRICAS", "INSTALAÇÕES HIDROSSANITÁRIAS", "INSTALAÇÕES PLUVIAIS"];
b.tipologias = [
{ id: "residencial_unifamiliar", rotulo: "Residencial unifamiliar (casa / sobrado)", base: "residencial",
etapas: [c, "INFRAESTRUTURA (FUNDAÇÕES)", "SUPERESTRUTURA"].concat(d, ["SERVIÇOS FINAIS"]) },
{ id: "residencial_multifamiliar", rotulo: "Residencial multifamiliar (edifício / conjunto)", base: "residencial",
etapas: [c, "MOVIMENTO DE TERRA", "INFRAESTRUTURA (FUNDAÇÕES)", "SUPERESTRUTURA"].concat(d, ["SPDA (PARA-RAIOS)", "INSTALAÇÕES DE PREVENÇÃO E COMBATE A INCÊNDIO", "ELEVADORES", "ÁREAS COMUNS E PAISAGISMO", "SERVIÇOS FINAIS"]) },
{ id: "comercial", rotulo: "Comercial (loja / sala / escritório)", base: "comercial",
etapas: [c, "INFRAESTRUTURA (FUNDAÇÕES)", "SUPERESTRUTURA"].concat(d, ["SPDA (PARA-RAIOS)", "INSTALAÇÕES DE PREVENÇÃO E COMBATE A INCÊNDIO", "CLIMATIZAÇÃO", "SERVIÇOS FINAIS"]) },
{ id: "galpao_industrial", rotulo: "Galpão / industrial", base: "comercial",
etapas: [c, "MOVIMENTO DE TERRA", "INFRAESTRUTURA (FUNDAÇÕES)", "SUPERESTRUTURA", "ESTRUTURA METÁLICA", "COBERTURA", "FECHAMENTOS E VEDAÇÃO", "PISO INDUSTRIAL", "ESQUADRIAS", "PINTURA", "INSTALAÇÕES ELÉTRICAS", "INSTALAÇÕES HIDROSSANITÁRIAS", "INSTALAÇÕES PLUVIAIS", "SPDA (PARA-RAIOS)", "INSTALAÇÕES DE PREVENÇÃO E COMBATE A INCÊNDIO", "SERVIÇOS FINAIS"] },
{ id: "reforma", rotulo: "Reforma", base: "residencial",
etapas: [c, "DEMOLIÇÕES E RETIRADAS", "ALVENARIA E VEDAÇÃO", "IMPERMEABILIZAÇÃO", "COBERTURA", "REVESTIMENTOS DE PAREDE", "PISOS", "FORRO", "ESQUADRIAS", "PINTURA", "INSTALAÇÕES ELÉTRICAS", "INSTALAÇÕES HIDROSSANITÁRIAS", "SERVIÇOS FINAIS"] },
{ id: "escola_creche", rotulo: "Escola / creche", base: "comercial",
etapas: [c, "INFRAESTRUTURA (FUNDAÇÕES)", "SUPERESTRUTURA"].concat(d, ["ACESSIBILIDADE", "SPDA (PARA-RAIOS)", "INSTALAÇÕES DE PREVENÇÃO E COMBATE A INCÊNDIO", "ÁREAS EXTERNAS E PAISAGISMO", "SERVIÇOS FINAIS"]) },
{ id: "quiosque_madeira", rotulo: "Quiosque / estrutura de madeira", base: "comercial",
etapas: [c, "INFRAESTRUTURA (FUNDAÇÕES)", "ESTRUTURA DE MADEIRA", "COBERTURA", "PISOS", "ESQUADRIAS", "TRATAMENTO E PINTURA DA MADEIRA", "INSTALAÇÕES ELÉTRICAS", "INSTALAÇÕES HIDROSSANITÁRIAS", "SERVIÇOS FINAIS"] },
{ id: "muro_arrimo", rotulo: "Muro / arrimo", base: "comercial",
etapas: [c, "MOVIMENTO DE TERRA", "INFRAESTRUTURA (FUNDAÇÕES)", "ESTRUTURA DO MURO / ARRIMO", "DRENAGEM", "REVESTIMENTOS E ACABAMENTOS", "SERVIÇOS FINAIS"] },
{ id: "pavimentacao", rotulo: "Pavimentação", base: "comercial",
etapas: [c, "TERRAPLENAGEM", "DRENAGEM SUPERFICIAL", "PAVIMENTO (SUB-BASE, BASE E REVESTIMENTO)", "MEIO-FIO E SARJETAS", "SINALIZAÇÃO", "SERVIÇOS FINAIS"] }
];
if (typeof module !== "undefined" && module.exports) module.exports = b.tipologias;
})(typeof window !== "undefined" ? window : globalThis);
