/*RA:7dc6ff0a73f869dbe63145a3df57dd99:826c03e0861caf9f07cc48aa92894fce*/
(function (a) {
"use strict";
function b(ca) { return ca && typeof ca === "object" && !Array.isArray(ca) ? ca : {}; }
function c(ca, da) { var ea = Number(ca); return ca != null && ca !== "" && isFinite(ea) ? ea : da; }
function d(ca) { return /^#[0-9a-f]{6}$/i.test(String(ca || "")); }
function e() { if (a.BimVisualInst) return a.BimVisualInst; if (typeof require === "function") { try { return require("./bimvisualinst.js"); } catch (ca) { return null; } } return null; }
function f(ca, da) {
var ea = {}, fa; ca = b(ca); da = b(da);
for (fa in ca) if (Object.prototype.hasOwnProperty.call(ca, fa)) ea[fa] = ca[fa];
for (fa in da) if (Object.prototype.hasOwnProperty.call(da, fa)) {
if (da[fa] === undefined) continue;
ea[fa] = da[fa] && typeof da[fa] === "object" && !Array.isArray(da[fa]) ? f(ea[fa], da[fa]) : da[fa];
}
return ea;
}
var g = {
papel: "#ffffff", tinta: "#111111", meio: "#9aa0a6",
letra: { estreita: 1, maiuscula: false },
corte: { alv: "#dcdcdc", risco: null, conc: "#9a9a9a", contorno: "T", pena: 4, penaFina: 2, cats: {}, outros: null },
linhas: { cor: null, pena: null, cats: {} },
fundo: null,
cota: { ver: true, cor: "T", marca: "obliquo", texto: 2.5, pena: 0.13 },
nivel: { ver: true, simbolo: "triangulo", lados: 1, linhas: 1, sigla: "", cor: "T", corLinha: null, texto: 2.5, traco: [20, 5, 10, 5], pena: 0.13 },
secao: { simbolo: "seta", r: 4, pena: 0.18, traco: [8, 1.5, 1, 1.5], pe: 0, noCorte: false, cor: "T" },
eixo: { forma: "circulo", onde: "alto", r: 4, traco: [12.7, 3.175, 3.175, 3.175], pena: 0.13, cor: "T" },
ambiente: { modelo: "simples", cor: "T", noCorte: false, tarja: false },
chao: { modelo: "tracinhos", prof: 10, cor: "T", fundo: null, pena: 0.7, onda: false },
titulo: { modelo: "linha", cor: "T" },
inst: null,
tres: { estilo: "sombreado", fundo: null, sombra: 0, arestas: false, facesClaras: false, linha: null, cores: null, satura: null, clareia: null, foco: null },
porTipo: {}
};
var h = "#5f7f3a", i = "#8a5a3a";
var j = {
"humanizado": {
nome: "Humanizado", para: "Apresentação ao cliente", resumo: "Cor e textura dos materiais, vidro azulado e sombra de sol, em fundo cinza-claro. Sem cotas.",
papel: "#efefef", tinta: "#2b2b2b", meio: "#a8a8a8",
corte: { alv: "#f6f6f4", risco: null, conc: "#d5d5d2", contorno: "#2b2b2b", pena: 3, penaFina: 1, outros: "#e3e1dc", cats: { OST_Roofs: i, OST_StructuralFraming: "#d5d5d2", OST_Floors: "#cfcfcb" } },
linhas: { cor: "#77736c", pena: 1, cats: { OST_Walls: "#8d8982", OST_Windows: "#4c4a46", OST_Doors: "#6a665f", OST_GenericModel: "#98948c", OST_Planting: h } },
fundo: { cor: "material", textura: true, satura: 0.94, clareia: 0.1, tom: { planta: { satura: 0.62, clareia: 0.3 }, terreno: { satura: 0.62, clareia: 0.3 } }, sombra: 0.24, vidro: { cor: "#c3dadd", op: 0.42 }, agua: { cor: "#7f9cad", op: 0.85 }, luz: { lado: "dir", alto: 1.15, frente: 2, abre: 1 } },
cota: { ver: false, cor: "#c0392b", texto: 2 }, nivel: { ver: false, cor: "#6b6b6b", corLinha: "#b9b9b9", simbolo: "bola", texto: 2 },
secao: { simbolo: "disco", r: 3.6, cor: "#2b2b2b" }, eixo: { cor: "#8a8a8a", r: 3.6 },
chao: { modelo: "linha", cor: "#3a3a3a", pena: 0.6 }, titulo: { modelo: "simples", cor: "#4a4a4a" }, ambiente: { cor: "#2b2b2b", tarja: true },
tres: { estilo: "textura", fundo: "#efefef", sombra: 0.5, arestas: true },
porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } } }
},
"executivo-leve": {
nome: "Executivo Leve", para: "Projeto executivo de arquitetura", resumo: "Linha fina cinza, paredes brancas, vidro claro e cotas vermelhas pequenas. Níveis empilhados à direita.",
papel: "#efefef", tinta: "#3a3a3a", meio: "#b9b9b9",
corte: { alv: "#ffffff", risco: null, conc: "#e6e6e6", contorno: "#3a3a3a", pena: 3, penaFina: 1, outros: "#ffffff", cats: { OST_Roofs: i, OST_Floors: "#dedede" } },
linhas: { cor: "#a9a9a9", pena: 1, cats: { OST_Windows: "#7f8c8f", OST_Doors: "#8f8f8f", OST_Roofs: "#7a5136", OST_StructuralFraming: "#8f8f8f" } },
fundo: { cor: "#ffffff", textura: false, sombra: 0, paleta: { madeira: "#d9c4ae", telhado: "#b98b66" }, vidro: { cor: "#dbe7e6", op: 0.75 }, agua: { cor: "#d3dfe4", op: 0.9 } },
cota: { cor: "#d4322c", marca: "obliquo", texto: 1.8, unidade: "m", casas: 2, pena: 0.1 },
nivel: { simbolo: "alvo", lados: 1, linhas: 2, cor: "#2b2b2b", corLinha: "#bdbdbd", texto: 1.8, traco: [3, 1.5], pena: 0.1 },
secao: { simbolo: "quadrante", r: 3.6, pena: 0.13, traco: [5, 1.5, 1, 1.5], cor: "#2b2b2b" }, eixo: { cor: "#9a9a9a", r: 3.4, traco: [6, 1.5, 1, 1.5], pena: 0.1 },
ambiente: { modelo: "simples", cor: "#3a3a3a", noCorte: true },
chao: { modelo: "linha", cor: "#3a3a3a", pena: 0.5 }, titulo: { modelo: "simples", cor: "#4a4a4a" },
tres: { estilo: "linha", fundo: "#efefef", arestas: true, facesClaras: true, linha: "#8c8c8c", cores: { face: "#ffffff", telhado: "#b98b66", madeira: "#d9c4ae", vidro: "#dbe7e6", agua: "#d3dfe4", terreno: "#f4f4f2", planta: "#b6c4a8", metal: "#c4c4c4" } },
porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } }, planta: { fundo: { paleta: { terreno: "#f4f4f2", planta: "#e6ebe1" } } } }
},
"tecnico-cinza": {
nome: "Técnico em Cinza", para: "Engenheiros e projeto técnico", resumo: "Corte em cinza com contorno preto, sombra cinza, chão pontilhado, eixos embaixo e níveis dos dois lados.",
papel: "#ffffff", tinta: "#111111", meio: "#a3a3a3", letra: { estreita: 0.84, maiuscula: true },
corte: { alv: "#8c8c8c", risco: null, conc: "#8c8c8c", contorno: "#111111", pena: 4, penaFina: 2, outros: "#8c8c8c", cats: { OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
linhas: { cor: "#8f8f8f", pena: 1, cats: { OST_Walls: "#6f6f6f", OST_Stairs: "#6f6f6f", OST_Doors: "#6f6f6f", OST_Windows: "#6f6f6f", OST_Furniture: "#b3b3b3", OST_GenericModel: "#a8a8a8" } },
fundo: { cor: "#ffffff", textura: false, sombra: 0.22, vidro: { cor: "#f1f3f4", op: 0.5 }, agua: { cor: "#e6eaec", op: 0.9 }, luz: { lado: "esq", alto: 1, frente: 2.4, abre: 1 } },
cota: { cor: "#111111", marca: "ponto", texto: 2.2, unidade: "mm", casas: 0, pena: 0.1 },
nivel: { simbolo: "alvo", lados: 2, linhas: 2, sigla: "NV", cor: "#111111", corLinha: "#8a8a8a", texto: 2.2, traco: [2.4, 1.2], pena: 0.13 },
secao: { simbolo: "triangulo", r: 4, pena: 0.5, traco: [3.2, 1.6], pe: 4, noCorte: true, cor: "#111111" },
eixo: { forma: "hexagono", onde: "baixo", r: 3.8, traco: [5, 1.2, 0.8, 1.2], pena: 0.13, cor: "#444444" },
ambiente: { modelo: "caixa", cor: "#111111", noCorte: true },
chao: { modelo: "pontos", prof: 11, cor: "#8a8a8a", fundo: "#f1f1f1", pena: 0.35, onda: true }, titulo: { modelo: "bolha", cor: "#111111" },
tres: { estilo: "linha", fundo: "#ffffff", sombra: 0.35, arestas: true, facesClaras: true, linha: "#1c1c1c", cores: { face: "#ececec", piso: "#b5b5b5", telhado: "#9c9c9c", estrutura: "#9c9c9c", madeira: "#b0b0b0", esquadria: "#cfcfcf", metal: "#6e6e6e", vidro: "#d3dadd", agua: "#dfe4e6", terreno: "#e4e4e4", planta: "#b4b4b4", movel: "#e0e0e0", louca: "#f4f4f4" } },
porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } } }
},
"massa-preta": {
de: "tecnico-cinza", nome: "Massa Preta", para: "Concurso e portfólio", resumo: "Tudo o que é cortado em preto cheio, sombra leve e linha fina. Leitura forte de longe.",
letra: { estreita: 1, maiuscula: true },
corte: { alv: "#161616", conc: "#161616", outros: "#161616", contorno: "#111111", pena: 3, cats: { OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
linhas: { cor: "#9c9c9c", cats: { OST_Walls: "#7c7c7c", OST_Furniture: "#a8a8a8" } },
fundo: { sombra: 0.15, luz: { lado: "esq", alto: 1, frente: 2 } },
cota: { marca: "obliquo", unidade: "m", casas: 2, texto: 2 },
nivel: { simbolo: "triangulo", lados: 1, linhas: 1, sigla: "", texto: 2.2, corLinha: "#9c9c9c", traco: [6, 1.5, 1, 1.5] },
secao: { simbolo: "disco", r: 3.8, pena: 0.25, traco: [8, 1.5, 1, 1.5], pe: 0, noCorte: false },
eixo: { forma: "circulo", onde: "alto", cor: "#777777" }, ambiente: { modelo: "simples", noCorte: false },
chao: { modelo: "cheio", prof: 8, cor: "#161616", fundo: "#161616", pena: 0.5, onda: false }, titulo: { modelo: "simples" },
tres: { linha: "#6a6a6a", cores: { face: "#ffffff", piso: "#2a2a2a", telhado: "#1c1c1c", estrutura: "#1c1c1c", madeira: "#3a3a3a", esquadria: "#ffffff", metal: "#1c1c1c", vidro: "#c9d0d3", agua: "#8d9498", terreno: "#dcdcdc", planta: "#b9b9b9", movel: "#f3f3f3", louca: "#ffffff" } }
},
"pastel": {
de: "humanizado", nome: "Pastel", para: "Estudo preliminar", resumo: "Cores claras e lisas, sem textura, sombra suave e cotas discretas.",
papel: "#fbf8f3", tinta: "#4a4641", meio: "#bdb6ab",
corte: { alv: "#5b5650", conc: "#5b5650", outros: "#8a837a", contorno: "#4a4641", pena: 3, cats: { OST_Roofs: "#a9745a", OST_Floors: "#5b5650", OST_StructuralFraming: "#5b5650", OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
linhas: { cor: "#a39b90", cats: { OST_Walls: "#a39b90", OST_Windows: "#7d766d", OST_Doors: "#8e877d", OST_GenericModel: "#b9b2a7" } },
fundo: { cor: "material", textura: false, satura: 0.55, clareia: 0.42, sombra: 0.13, vidro: { cor: "#cfe3e6", op: 0.6 }, agua: { cor: "#bcd9e0", op: 0.95 }, paleta: { terreno: "#dfe5cd", planta: "#b8c9a0", parede: "#f3ece2" } },
cota: { ver: true, cor: "#9a7b5f", marca: "ponto", texto: 2 }, nivel: { ver: true, simbolo: "bola", cor: "#7d766d", corLinha: "#d5cdc1", texto: 2, traco: [3, 1.5] },
secao: { cor: "#a9745a" }, eixo: { cor: "#a39b90" }, chao: { modelo: "cheio", prof: 7, cor: "#cdc3b4", fundo: "#e6dfd3", pena: 0.35, onda: true }, titulo: { cor: "#4a4641" }, ambiente: { cor: "#4a4641" },
tres: { estilo: "linha", fundo: "#fbf8f3", sombra: 0.35, arestas: true, facesClaras: true, linha: "#a39b90", satura: 0.55, clareia: 0.3, cores: { face: "material", parede: "#f0e8dc", terreno: "#d3c9b8", planta: "#a9bd90", vidro: "#c6dde1", agua: "#a9cdd6", metal: "#8a837a" } }
},
"engenharia": {
nome: "Engenharia", para: "Obra, prefeitura e cópia em preto", resumo: "Só preto no branco: parede com hachura, linhas fortes, cotas em centímetro. Copia bem em qualquer impressora.",
corte: { alv: "#ffffff", risco: "#444444", conc: "#bfbfbf", contorno: "#000000", pena: 5, penaFina: 2, cats: {} },
linhas: { cor: "#111111", pena: 1, cats: { OST_Furniture: "#6f6f6f", OST_GenericModel: "#6f6f6f" } },
cota: { cor: "#000000", marca: "obliquo", texto: 2.5, unidade: "cm", casas: 0, pena: 0.18 },
nivel: { simbolo: "triangulo", linhas: 1, texto: 2.5, cor: "#000000", traco: [8, 2, 2, 2] },
secao: { simbolo: "quadrante", r: 4.5, pena: 0.35, traco: [8, 1.5, 1, 1.5], pe: 3 }, eixo: { forma: "circulo", r: 4.5, pena: 0.18 },
letra: { maiuscula: true }, ambiente: { modelo: "simples" }, chao: { modelo: "tracinhos", pena: 0.7 }, titulo: { modelo: "linha" },
tres: { estilo: "linha", fundo: "#ffffff", arestas: true, facesClaras: true }
},
"planta-azul": {
nome: "Planta Azul", para: "Apresentação e decoração", resumo: "Linhas claras sobre papel azul, como a cópia heliográfica antiga.",
papel: "#1f4e87", tinta: "#ffffff", meio: "#8fb0d6", inverte: true, letra: { estreita: 0.9, maiuscula: true },
corte: { alv: "#dbe8f7", conc: "#ffffff", outros: "#dbe8f7", contorno: "#ffffff", pena: 3, penaFina: 1, cats: { OST_Windows: "#1f4e87", OST_Doors: "#1f4e87", OST_Furniture: "#1f4e87" } },
linhas: { cor: "#a9c5e6", pena: 1, cats: { OST_Walls: "#c7daf0", OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#7ea3cf", OST_GenericModel: "#7ea3cf" } },
cota: { cor: "#ffffff", marca: "seta", texto: 2.2, pena: 0.13 },
nivel: { simbolo: "triangulo", cor: "#ffffff", corLinha: "#8fb0d6", texto: 2.2 }, secao: { simbolo: "disco", cor: "#ffffff" }, eixo: { forma: "duplo", cor: "#c7daf0" },
chao: { modelo: "tracinhos", cor: "#ffffff", pena: 0.5 }, titulo: { modelo: "barra" },
tres: { estilo: "linha", fundo: "#1f4e87", arestas: true, facesClaras: true, linha: "#ffffff", cores: { face: "#2b5f9d", piso: "#25568f", telhado: "#3a70b0", vidro: "#7fb0e2", agua: "#4f8bc9", terreno: "#1f4e87" } }
},
"madeira-e-verde": {
de: "humanizado", nome: "Madeira e Verde", para: "Interiores e paisagismo", resumo: "Tudo branco e cinza, com cor só na madeira, nas plantas e na água.",
papel: "#ffffff", tinta: "#222222",
corte: { alv: "#3b3b3b", conc: "#3b3b3b", outros: "#6e6e6e", contorno: "#222222", cats: { OST_Roofs: "#3b3b3b", OST_Floors: "#3b3b3b", OST_StructuralFraming: "#3b3b3b", OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
linhas: { cor: "#9b9b9b", cats: { OST_Walls: "#9b9b9b", OST_Windows: "#6c6c6c", OST_Doors: "#7c7c7c", OST_GenericModel: "#ababab" } },
fundo: { cor: "#fafafa", textura: { madeira: 1, planta: 1, terreno: 1 }, manter: { madeira: 1, planta: 1, terreno: 1 }, satura: 0.8, clareia: 0.12, sombra: 0.18, vidro: { cor: "#e3ecee", op: 0.5 }, agua: { cor: "#9fc3cc", op: 0.9 } },
cota: { ver: true, cor: "#555555", marca: "ponto", texto: 2 }, nivel: { ver: true, cor: "#555555", corLinha: "#c9c9c9", simbolo: "bola", texto: 2, traco: [3, 1.5] },
secao: { cor: "#222222" }, chao: { modelo: "cheio", prof: 7, cor: "#8f8f8f", fundo: "#e4e4e4", pena: 0.4, onda: false },
tres: { estilo: "linha", fundo: "#ffffff", sombra: 0.4, arestas: true, facesClaras: true, linha: "#7a7a7a", cores: { face: "#fafafa", madeira: "material", planta: "material", terreno: "#e4e1da", piso: "#d9d9d9", estrutura: "#d9d9d9", metal: "#3b3b3b", vidro: "#dfeaec", agua: "#9fc3cc" } }
},
"grafite": {
de: "humanizado", nome: "Grafite", para: "Estudo e conversa com o cliente", resumo: "Como desenho a lápis: papel creme, parede riscada na diagonal e sombra leve de grafite.",
papel: "#f8f4ea", tinta: "#3b3835", meio: "#c2bbae",
corte: { alv: "#d6cfc1", risco: "#5a554e", conc: "#8d877c", outros: "#b9b2a5", contorno: "#3b3835", pena: 3, penaFina: 1, cats: { OST_Roofs: "#8d877c", OST_Floors: "#8d877c", OST_StructuralFraming: "#8d877c", OST_Windows: "#f8f4ea", OST_Doors: "#f8f4ea", OST_Furniture: "#f8f4ea" } },
linhas: { cor: "#8b857b", cats: { OST_Walls: "#77716a", OST_Windows: "#6b665f", OST_Doors: "#77716a", OST_Furniture: "#a19a8e", OST_GenericModel: "#a19a8e", OST_Planting: "#8f968a" } },
fundo: { cor: "#fbf8f0", textura: false, sombra: 0.17, vidro: { cor: "#e2e3de", op: 0.6 }, agua: { cor: "#d5d9d6", op: 0.9 }, paleta: { madeira: "#e6dfd0", telhado: "#d3cbbb", terreno: "#efeadd", planta: "#e9e5d8", piso: "#f3eee2" } },
cota: { ver: true, cor: "#6b665f", marca: "obliquo", texto: 2, pena: 0.1 }, nivel: { ver: true, simbolo: "triangulo", cor: "#3b3835", corLinha: "#b3ab9d", texto: 2, traco: [4, 1.5] },
secao: { simbolo: "seta", r: 3.8, cor: "#3b3835" }, eixo: { cor: "#8b857b", r: 3.6, traco: [6, 1.5, 1, 1.5] },
chao: { modelo: "tracinhos", cor: "#3b3835", pena: 0.6 }, titulo: { modelo: "linha", cor: "#3b3835" }, ambiente: { cor: "#3b3835" },
tres: { estilo: "linha", fundo: "#f8f4ea", sombra: 0.35, arestas: true, facesClaras: true, linha: "#6b665f", cores: { face: "#faf6ec", piso: "#e6dfd0", telhado: "#c4bbaa", estrutura: "#d9d2c3", madeira: "#d3cab7", vidro: "#d5d8d3", agua: "#cbd1ce", metal: "#8d877c", terreno: "#ebe5d6", planta: "#c3c8b6" } }
},
"sepia": {
de: "humanizado", nome: "Sépia", para: "Restauro, casa de campo e quadro de parede", resumo: "Papel envelhecido e tinta marrom, com sombra quente. Tudo em tons de terra.",
papel: "#f0e2c8", tinta: "#4a2c17", meio: "#c9b08d",
corte: { alv: "#6b4226", risco: null, conc: "#4a2c17", outros: "#8a5e3b", contorno: "#3a210f", pena: 3, penaFina: 1, cats: { OST_Roofs: "#8a4b2a", OST_Floors: "#4a2c17", OST_StructuralFraming: "#4a2c17", OST_Windows: "#f0e2c8", OST_Doors: "#f0e2c8", OST_Furniture: "#f0e2c8" } },
linhas: { cor: "#9a7650", cats: { OST_Walls: "#8a6440", OST_Windows: "#6b4226", OST_Doors: "#7d5534", OST_Furniture: "#ad8a63", OST_GenericModel: "#ad8a63", OST_Planting: "#8f8450" } },
fundo: { cor: "#f6ebd5", textura: false, sombra: 0.2, vidro: { cor: "#d9cfb0", op: 0.6 }, agua: { cor: "#b9bd9f", op: 0.9 }, paleta: { madeira: "#d2a878", telhado: "#c07f55", terreno: "#dfcda6", planta: "#cdbb8a", piso: "#ecdbb9" } },
cota: { ver: true, cor: "#7d4a24", marca: "ponto", texto: 2, pena: 0.1 }, nivel: { ver: true, simbolo: "alvo", cor: "#4a2c17", corLinha: "#b9986e", texto: 2, traco: [4, 1.5, 1, 1.5] },
secao: { simbolo: "disco", cor: "#4a2c17" }, eixo: { forma: "duplo", cor: "#8a6440", r: 3.8 },
chao: { modelo: "cheio", prof: 7, cor: "#6b4226", fundo: "#d0b083", pena: 0.45, onda: true }, titulo: { modelo: "linha", cor: "#4a2c17" }, ambiente: { cor: "#4a2c17" },
tres: { estilo: "linha", fundo: "#f0e2c8", sombra: 0.4, arestas: true, facesClaras: true, linha: "#7d5534", cores: { face: "#f3e6cc", parede: "#f3e6cc", piso: "#dcc59b", telhado: "#b5714a", estrutura: "#cbb58c", madeira: "#b98a5c", esquadria: "#8a5e3b", metal: "#7d5534", vidro: "#cfc7a6", agua: "#a9b397", terreno: "#cbb688", planta: "#a39d64", movel: "#e6d3ae" } }
},
"corte-vermelho": {
de: "massa-preta", nome: "Corte Vermelho", para: "Concurso, reforma e publicação", resumo: "Tudo o que é cortado em vermelho-tijolo cheio, o resto em linha preta fina no papel branco.",
tinta: "#1b1b1b",
corte: { alv: "#b63a26", conc: "#b63a26", outros: "#b63a26", contorno: "#8f2a1a", pena: 3, cats: { OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
linhas: { cor: "#4d4d4d", cats: { OST_Walls: "#3a3a3a", OST_Windows: "#2a2a2a", OST_Doors: "#3a3a3a", OST_Furniture: "#8a8a8a", OST_GenericModel: "#8a8a8a", OST_Planting: "#9a9a9a" } },
fundo: { sombra: 0, vidro: { cor: "#eef1f2", op: 0.6 }, paleta: { piso: "#ffffff" } },
cota: { cor: "#4d4d4d", marca: "ponto", texto: 2 }, nivel: { simbolo: "bola", cor: "#b63a26", corLinha: "#b5b5b5", texto: 2 },
secao: { simbolo: "disco", cor: "#b63a26" }, eixo: { cor: "#777777" }, chao: { modelo: "cheio", prof: 5, cor: "#b63a26", fundo: "#e9c6bd", pena: 0.6, onda: false }, titulo: { modelo: "linha", cor: "#1b1b1b" }, ambiente: { cor: "#1b1b1b" },
tres: { linha: "#2e2e2e", sombra: 0.25, cores: { face: "#ffffff", piso: "#f3f3f3", telhado: "#c4513c", estrutura: "#ebebeb", madeira: "#b63a26", esquadria: "#ffffff", metal: "#4d4d4d", vidro: "#dbe3e6", agua: "#cfd9dd", terreno: "#efefef", planta: "#d9d9d9", movel: "#f6f6f6", louca: "#ffffff" } }
},
"noturno": {
nome: "Noturno", para: "Apresentação em tela e redes sociais", resumo: "Papel azul-escuro, linhas claras e o vidro aceso em amarelo, como a casa à noite.",
papel: "#151b26", tinta: "#f1ede3", meio: "#5f6c80", inverte: true,
corte: { alv: "#e4dfd2", risco: null, conc: "#c9c3b4", outros: "#a9a596", contorno: "#f7f4ec", pena: 3, penaFina: 1, cats: { OST_Windows: "#151b26", OST_Doors: "#151b26", OST_Furniture: "#151b26" } },
linhas: { cor: "#7f8da3", pena: 1, cats: { OST_Walls: "#9aa7ba", OST_Windows: "#f0c46a", OST_Doors: "#b8a37a", OST_Furniture: "#6c7a90", OST_GenericModel: "#6c7a90", OST_Planting: "#6f8f78" } },
fundo: { cor: "#212a39", textura: false, sombra: 0.14, vidro: { cor: "#f4b94a", op: 0.85 }, agua: { cor: "#2f6f8f", op: 0.95 }, paleta: { madeira: "#4a3d31", telhado: "#2b3546", terreno: "#1a2420", planta: "#2c4436", piso: "#26303f" }, luz: { lado: "dir", alto: 1.1, frente: 2, abre: 1 } },
cota: { cor: "#f0c46a", marca: "ponto", texto: 2.2, pena: 0.13 }, nivel: { simbolo: "bola", cor: "#f1ede3", corLinha: "#4a566a", texto: 2.2, traco: [3, 1.5] },
secao: { simbolo: "disco", cor: "#f0c46a" }, eixo: { forma: "circulo", cor: "#8b98ac", r: 3.8 }, ambiente: { cor: "#f1ede3" },
chao: { modelo: "cheio", prof: 7, cor: "#8b98ac", fundo: "#0e131b", pena: 0.4, onda: false }, titulo: { modelo: "simples", cor: "#f1ede3" },
tres: { estilo: "linha", fundo: "#151b26", arestas: true, facesClaras: true, linha: "#8b98ac", cores: { face: "#323d50", piso: "#28323f", telhado: "#262f3d", estrutura: "#3a465a", madeira: "#5a4836", esquadria: "#1d2532", metal: "#4a566a", vidro: "#ffc95e", agua: "#2f7a9c", terreno: "#1b2521", planta: "#355241", movel: "#3a465a", louca: "#5a6679" } },
porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } } }
},
"maquete-branca": {
de: "humanizado", nome: "Maquete Branca", para: "Volume, fachada e concurso", resumo: "Tudo branco, como maquete de papel: quem desenha é a sombra. Linha cinza bem clara.",
papel: "#ffffff", tinta: "#5a5a5a", meio: "#d5d5d5",
corte: { alv: "#ffffff", risco: null, conc: "#ffffff", outros: "#ffffff", contorno: "#6f6f6f", pena: 4, penaFina: 1, cats: { OST_Roofs: "#ffffff", OST_Floors: "#ffffff", OST_StructuralFraming: "#ffffff" } },
linhas: { cor: "#c9c9c9", cats: { OST_Walls: "#c2c2c2", OST_Windows: "#b0b0b0", OST_Doors: "#bcbcbc", OST_GenericModel: "#d2d2d2", OST_Planting: "#d8d8d8" } },
fundo: { cor: "#fdfdfd", textura: false, sombra: 0.13, vidro: { cor: "#f0f3f4", op: 0.45 }, agua: { cor: "#e8ecee", op: 0.95 }, paleta: { piso: "#f6f6f6", terreno: "#f1f1f1", planta: "#f1f1f1" } },
cota: { ver: true, cor: "#9a9a9a", marca: "ponto", texto: 2, pena: 0.1 }, nivel: { ver: true, simbolo: "bola", cor: "#8a8a8a", corLinha: "#d9d9d9", texto: 2, traco: [3, 1.5] },
secao: { cor: "#8a8a8a" }, eixo: { cor: "#b0b0b0" }, chao: { modelo: "cheio", prof: 8, cor: "#b9b9b9", fundo: "#eeeeee", pena: 0.35, onda: false }, titulo: { modelo: "simples", cor: "#6a6a6a" }, ambiente: { cor: "#6a6a6a" },
tres: { estilo: "linha", fundo: "#dadada", sombra: 0.6, arestas: true, facesClaras: true, linha: "#bcbcbc", cores: { face: "#e6e6e6", vidro: "#cfd6d9", agua: "#d3dbde", planta: "#d6d6d6", terreno: "#dedede" } }
},
"hidro-colorido": {
nome: "Hidro Colorido", para: "Projeto hidrossanitário", resumo: "A casa em azul-acinzentado bem claro e cada sistema forte na sua cor: fria azul, quente vermelha, esgoto verde.",
papel: "#ffffff", tinta: "#1f3140", meio: "#b3c1cd",
inst: { disc: "hidraulica", pena: 5, penaSimbolo: 2, esconde: { eletrica: 1, frigorigeno: 1 }, sis: {}, arq: { parede: "#d9e3eb", contorno: "#9db0c0", linha: "#c0cdd8" }, moldura: "#0b4f8a" },
corte: { alv: "#c3d2de", risco: null, conc: "#aebfcd", outros: "#e3eaf0", contorno: "#8ea3b5", pena: 2, penaFina: 1, cats: {} },
linhas: { cor: "#a9b8c5", pena: 1, cats: { OST_Walls: "#93a6b6", OST_Furniture: "#c3ced8", OST_GenericModel: "#c3ced8" } },
cota: { cor: "#4b6478", marca: "obliquo", texto: 2.2, pena: 0.1 }, nivel: { simbolo: "alvo", cor: "#0b4f8a", corLinha: "#b3c1cd", texto: 2.2, traco: [4, 1.5] },
secao: { simbolo: "disco", cor: "#0b4f8a" }, eixo: { cor: "#7f95a8", r: 3.8 }, ambiente: { cor: "#4b6478" },
chao: { modelo: "cheio", prof: 7, cor: "#8ea3b5", fundo: "#eef3f7", pena: 0.4, onda: true }, titulo: { modelo: "linha", cor: "#0b4f8a" },
tres: { estilo: "linha", fundo: "#ffffff", arestas: true, facesClaras: true, linha: "#5c7387", cores: { face: "#eef3f7", vidro: "#dbe8f2", louca: "#ffffff" }, foco: { op: 0.035, cor: "#c3d8e8", linha: "#4f7698", opLinha: 0.17 } }
},
"hidro-tecnico": {
de: "hidro-colorido", nome: "Hidro Técnico", para: "Obra, prefeitura e cópia em preto", resumo: "Sem cor: fria em linha cheia, quente tracejada, esgoto na linha mais grossa, ventilação em traço curto. A casa fica em cinza fino.",
tinta: "#111111", meio: "#bdbdbd", letra: { maiuscula: true },
inst: { pena: 3, conexao: "#d0d0d0", rotulo: "#333333", chamada: "#111111", moldura: "#111111", arq: { parede: "#dedede", contorno: "#a6a6a6", linha: "#c8c8c8" },
sis: { af: { cor: "#151515" }, abastecimento: { cor: "#7a7a7a" }, extravasor: { cor: "#5c5c5c" }, bombeamento: { cor: "#3a3a3a" }, descarga: { cor: "#4a4a4a" }, aq: { cor: "#6e6e6e", traco: [2.4, 1], padrao: "projecao" },
es: { cor: "#262626", pena: 2 }, gordura: { cor: "#565656", pena: 2 }, ve: { cor: "#a2a2a2", traco: [1.4, 0.9], padrao: "projecao" }, ap: { cor: "#8c8c8c", padrao: "corte" }, reuso: { cor: "#9a9a9a", padrao: "oculta" },
irrigacao: { cor: "#666666", padrao: "oculta" }, gas: { cor: "#b0b0b0", padrao: "eixo" }, dreno: { cor: "#bcbcbc", padrao: "oculta" } } },
corte: { alv: "#cfcfcf", conc: "#b5b5b5", outros: "#e6e6e6", contorno: "#8f8f8f" }, linhas: { cor: "#b0b0b0", cats: { OST_Walls: "#9a9a9a", OST_Furniture: "#c9c9c9", OST_GenericModel: "#c9c9c9" } },
cota: { cor: "#333333" }, nivel: { simbolo: "triangulo", cor: "#111111", corLinha: "#b5b5b5" }, secao: { simbolo: "quadrante", cor: "#111111" }, eixo: { cor: "#777777" }, ambiente: { cor: "#444444" },
chao: { modelo: "tracinhos", cor: "#777777", fundo: null }, titulo: { modelo: "linha", cor: "#111111" },
tres: { linha: "#5a5a5a", cores: { face: "#f2f2f2", vidro: "#e4e4e4", louca: "#ffffff" }, foco: { op: 0.035, cor: "#d6d6d6", linha: "#6a6a6a", opLinha: 0.16,
cores: { af: "#1f1f1f", aq: "#7a7a7a", es: "#333333", ve: "#b5b5b5", ap: "#9a9a9a", gas: "#c4c4c4", dreno: "#cfcfcf", tubo: "#6a6a6a" } } }
},
"eletrica-colorida": {
nome: "Elétrica Colorida", para: "Projeto elétrico", resumo: "A casa em bege claro, luz âmbar, tomada azul, interruptor verde e eletroduto laranja. Cada coisa se acha pela cor.",
papel: "#ffffff", tinta: "#33302b", meio: "#c9c0b2",
inst: { disc: "eletrica", pena: 3, penaSimbolo: 2, mmEletroduto: 0.35, sis: {}, esconde: { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1, pluvial: 1, gas: 1, reuso: 1, dreno: 1, frigorigeno: 1, incendio: 1 }, arq: { parede: "#ece5d8", contorno: "#b9ab94", linha: "#d5cbba" }, moldura: "#a63c06",
ele: { luz: "#c77700", tom: "#1259b5", int: "#1c7c34", qd: "#b3261e", eletroduto: "#d9541e", fase: "#c62828", neutro: "#1e63c4", terra: "#1f8a3b", retorno: "#1f2328" } },
corte: { alv: "#ded3c0", risco: null, conc: "#cbbda5", outros: "#f0eadf", contorno: "#a99a82", pena: 2, penaFina: 1, cats: {} },
linhas: { cor: "#bfb3a0", pena: 1, cats: { OST_Walls: "#ab9d86", OST_Furniture: "#d6ccbc", OST_GenericModel: "#d6ccbc" } },
cota: { cor: "#6d6252", marca: "obliquo", texto: 2.2, pena: 0.1 }, nivel: { simbolo: "alvo", cor: "#a63c06", corLinha: "#cfc5b4", texto: 2.2, traco: [4, 1.5] },
secao: { simbolo: "disco", cor: "#a63c06" }, eixo: { cor: "#9c8f7a", r: 3.8 }, ambiente: { cor: "#6d6252" },
chao: { modelo: "cheio", prof: 7, cor: "#a99a82", fundo: "#f6f1e8", pena: 0.4, onda: true }, titulo: { modelo: "linha", cor: "#a63c06" },
tres: { estilo: "linha", fundo: "#ffffff", arestas: true, facesClaras: true, linha: "#7d705c", cores: { face: "#f6f1e8", vidro: "#f0e9db", louca: "#ffffff", metal: "#c77700" }, foco: { op: 0.035, cor: "#e9dcc0", linha: "#8a744e", opLinha: 0.17, cores: { eletroduto: "#e2571f", quadro: "#b3261e" } } }
},
"eletrica-tecnica": {
de: "eletrica-colorida", nome: "Elétrica Técnica", para: "Obra, concessionária e cópia em preto", resumo: "Sem cor: símbolos, eletrodutos e fiação em preto forte sobre a casa em cinza fino. Lê bem em qualquer impressora.",
tinta: "#111111", meio: "#bdbdbd", letra: { maiuscula: true },
inst: { mmEletroduto: 0.4, moldura: "#111111", arq: { parede: "#dedede", contorno: "#a6a6a6", linha: "#cdcdcd" }, ele: { luz: "#111111", tom: "#111111", int: "#111111", qd: "#111111", eletroduto: "#2b2b2b", fase: "#111111", neutro: "#808080", terra: "#4d4d4d", retorno: "#111111" } },
corte: { alv: "#cfcfcf", conc: "#b5b5b5", outros: "#e6e6e6", contorno: "#8f8f8f" }, linhas: { cor: "#b0b0b0", cats: { OST_Walls: "#9a9a9a", OST_Furniture: "#cfcfcf", OST_GenericModel: "#cfcfcf" } },
cota: { cor: "#333333" }, nivel: { simbolo: "triangulo", cor: "#111111", corLinha: "#b5b5b5" }, secao: { simbolo: "quadrante", cor: "#111111" }, eixo: { cor: "#777777" }, ambiente: { cor: "#444444" },
chao: { modelo: "tracinhos", cor: "#777777", fundo: null }, titulo: { modelo: "linha", cor: "#111111" },
tres: { linha: "#5a5a5a", cores: { face: "#f2f2f2", vidro: "#e4e4e4", louca: "#ffffff", metal: "#3a3a3a" }, foco: { op: 0.035, cor: "#d6d6d6", linha: "#6a6a6a", opLinha: 0.16, cores: { eletroduto: "#1f1f1f", quadro: "#000000" } } }
}
};
var k = {};
function l(ca) { return !!(ca && Object.prototype.hasOwnProperty.call(j, ca)); }
function m(ca, da) {
var ea = j[ca]; if (!ea) return null;
return f(ea.de && da < 6 ? m(ea.de, da + 1) : g, ea);
}
function n(ca, da, ea) {
if (!l(ca)) return null;
var fa = ca + "|" + (da || "") + (ea === true ? "|tudo" : ""), ga = k[fa]; if (ga) return ga;
ga = m(ca, 0); if (da && ga.porTipo && ga.porTipo[da]) ga = f(ga, ga.porTipo[da]);
ga.id = ca; ga.tipo = da || "";
function ha(ia) { Object.keys(ia).forEach(function (ja) { if (ia[ja] === "T") ia[ja] = ga.tinta; else if (ia[ja] === "P") ia[ja] = ga.papel; else if (ja !== "porTipo" && ia[ja] && typeof ia[ja] === "object" && !Array.isArray(ia[ja])) ha(ia[ja]); }); }
ha(ga); if (ga.fundo && !Object.keys(ga.fundo).length) ga.fundo = null;
if (ga.inst && ga.tres.foco) ga.tres.foco.disc = ga.inst.disc === "hidraulica" ? "hidrossanitario" : ga.inst.disc;
if (ea === true) { ga.tudo = true; if (ga.inst) delete ga.inst.esconde; }
return (k[fa] = ga);
}
function o() {
return [{ id: "", nome: "Padrão", para: "O desenho de sempre", resumo: "Sem modelo de vista pronto: cada vista com a escolha dela.", disc: "" }].concat(Object.keys(j).map(function (ca) { var da = n(ca); return { id: ca, nome: da.nome, para: da.para, resumo: da.resumo, disc: da.inst ? da.inst.disc : "" }; }));
}
function p(ca) { return l(ca) ? j[ca].nome : "Padrão"; }
function q(ca) { var da = l(ca) ? n(ca) : null; return da && da.inst ? da.inst.disc : ""; }
var r = [{ disc: "", rotulo: "Arquitetura e apresentação" }, { disc: "hidraulica", rotulo: "Hidrossanitário" }, { disc: "eletrica", rotulo: "Elétrica" }];
var s = { "cota.marca": ["obliquo", "ponto", "seta"], "cota.unidade": ["m", "cm", "mm"], "nivel.simbolo": ["triangulo", "alvo", "bola"], "secao.simbolo": ["seta", "triangulo", "quadrante", "disco"],
"eixo.forma": ["circulo", "hexagono", "duplo"], "eixo.onde": ["alto", "baixo", "dois"], "ambiente.modelo": ["simples", "caixa"], "chao.modelo": ["tracinhos", "pontos", "linha", "cheio"],
"titulo.modelo": ["linha", "barra", "bolha", "simples"], "tres.estilo": ["linha", "sombreado", "textura"] };
var t = { cor: 1, textura: 1, paleta: 1, manter: 1, satura: 1, clareia: 1, tom: 1, sombra: 1, vidro: 1, agua: 1, luz: 1, neblina: 1, esconde: 1 };
function u(ca) {
var da = [], ea = { de: 1, nome: 1, para: 1, resumo: 1, inverte: 1, fundo: 1, porTipo: 1, inst: 1 };
if (!ca.nome) da.push("sem nome"); if (!ca.resumo) da.push("sem resumo"); if (ca.de && !j[ca.de]) da.push("de: " + ca.de + " não existe");
function fa(ia, ja) { if (ia != null && ia !== "T" && ia !== "P" && !d(ia)) da.push(ja + ": cor " + ia); }
Object.keys(ca).forEach(function (ia) {
if (ea[ia]) return; if (!(ia in g)) { da.push("campo desconhecido: " + ia); return; }
if (typeof g[ia] === "string") { fa(ca[ia], ia); return; }
Object.keys(ca[ia]).forEach(function (ja) {
var ka = ia + "." + ja, la = ca[ia][ja]; if (!(ja in g[ia]) && !s[ka] && ka !== "cota.casas") { da.push("campo desconhecido: " + ka); return; }
if (s[ka] && la != null && s[ka].indexOf(la) < 0) da.push(ka + ": " + la);
if (/^(cor|corLinha|alv|conc|risco|contorno|outros|linha)$/.test(ja) || ja === "fundo") fa(la, ka);
if (ka === "tres.cores") Object.keys(b(la)).forEach(function (ma) { if (la[ma] !== "material") fa(la[ma], ka + "." + ma); });
if (ja === "cats") Object.keys(la).forEach(function (ma) { fa(la[ma], ka + "." + ma); });
});
});
if (ca.inst && e()) da = da.concat(e().conferir(ca.de && l(ca.de) ? f(m(ca.de, 0).inst, ca.inst) : ca.inst));
var ga = b(ca.tres).foco; if (ga) { fa(ga.cor, "tres.foco.cor"); fa(ga.linha, "tres.foco.linha"); Object.keys(b(ga.cores)).forEach(function (ia) { fa(ga.cores[ia], "tres.foco.cores." + ia); }); }
var ha = ca.fundo; if (ha) { Object.keys(ha).forEach(function (ia) { if (!t[ia]) da.push("campo desconhecido: fundo." + ia); }); if (ha.cor && ha.cor !== "material") fa(ha.cor, "fundo.cor"); Object.keys(b(ha.paleta)).forEach(function (ia) { fa(ha.paleta[ia], "fundo.paleta." + ia); }); }
return da;
}
function v(ca) { var da = ca.corte; return { rotulo: ca.nome, alv: da.alv, risco: da.risco || null, conc: da.conc, alvMt: ca.inverte ? ca.papel : x(da.alv, 0.55), concMt: ca.inverte ? ca.papel : x(da.conc, 0.55) }; }
function w(ca) { return [parseInt(ca.slice(1, 3), 16), parseInt(ca.slice(3, 5), 16), parseInt(ca.slice(5, 7), 16)]; }
function x(ca, da) { return "#" + w(ca).map(function (ea) { return ("0" + Math.round(ea + (255 - ea) * da).toString(16)).slice(-2); }).join(""); }
function y(ca) { if (!d(ca)) return 0; var da = w(ca); return (da[0] * 299 + da[1] * 587 + da[2] * 114) / 1000; }
function z(ca, da) { return ca.inverte && d(da) && y(da) < 110 ? ca.tinta : da; }
var A = /^OST_(Walls|Columns|StructuralColumns|StructuralFraming|Floors|Roofs|StructuralFoundation|Stairs|Ramps)/;
function B(ca, da) {
if (!ca || !da) return ca;
var ea = {}, fa, ga; for (fa in ca) if (Object.prototype.hasOwnProperty.call(ca, fa)) ea[fa] = ca[fa];
ga = {}; for (fa in b(ca.preenchimentos)) ga[fa] = ca.preenchimentos[fa]; ga.visualCheio = { nome: "Cor do modelo de vista", tipo: "solido", cor: "#ffffff" }; ea.preenchimentos = ga;
ea.estilos = {};
Object.keys(b(ca.estilos)).forEach(function (ha) {
var ia = ca.estilos[ha], ja = {}, ka = ha.split("|")[0], la = da.linhas, ma = da.corte, na; for (na in ia) ja[na] = ia[na];
ea.estilos[ha] = ja;
if (/\|(inst:|rev)/.test(ha)) { ja.cor = z(da, ja.cor); if (da.inst && e() && ha.indexOf("|rev") < 0) e().vestirChave(ha, ia, ja, da); return; }
if (ia.meioTom) { ja.corMeio = da.meio; return; }
if (!ia.corMao) {
ja.cor = la.cats[ka] || la.cor || z(da, ia.cor);
ja.corCorte = ma.contorno; ja.corBase = ja.cor;
}
if (la.pena) ja.proj = la.pena;
if (A.test(ka)) ja.corte = ma.pena; else if (ma.penaFina) ja.corte = Math.min(ia.corte || 2, ma.penaFina);
if (!ia.corPreench && !ia.corCat) {
var oa = ma.cats[ka] || (/^(alvenaria|bloco|celular|concreto)$/.test(String(ia.preench)) ? null : ma.outros);
if (oa) { ja.preench = "visualCheio"; ja.corPreench = oa; }
}
});
return ea;
}
function C(ca) {
var da = ca.tinta, ea = ca.papel, fa = {};
function ga(ha, ia) { ha.split(" ").forEach(function (ja) { fa[ja] = ia; }); }
ga("d2-papel", "fill:" + ea); ga("d2-vista d2-p6-l", "stroke:" + (ca.linhas.cor || da)); ga("d2-corte d2-p6-c", "stroke:" + ca.corte.contorno);
ga("d2-eixo", "stroke:" + ca.eixo.cor); ga("d2-tit-l", "stroke:" + ca.titulo.cor); ga("d2-tit-tx d2-tit-esc", "fill:" + ca.titulo.cor);
ga("d2-nivel-l", "stroke:" + (ca.nivel.corLinha || ca.nivel.cor)); ga("d2-nivel-tx", "fill:" + ca.nivel.cor + ";stroke:" + ea); ga("d2-nivel-tri", "fill:" + ca.nivel.cor);
ga("d2-marca-circ d2-norte-c", "fill:" + ea + ";stroke:" + ca.secao.cor); ga("d2-marca-seta", "fill:" + ca.secao.cor); ga("d2-marca-tx d2-norte-tx", "fill:" + ca.secao.cor); ga("d2-norte-p", "fill:" + ca.secao.cor + ";stroke:" + ca.secao.cor);
ga("d2-chao-l d2-chao-t", "stroke:" + ca.chao.cor); ga("d2-cota-pt", "fill:" + ca.cota.cor); ga("d2-cota-tx", "fill:" + ca.cota.cor);
ga("d2-amb-tx", "fill:" + ca.ambiente.cor + ";stroke:" + ea); ga("d2-amb-leg-tit d2-amb-leg-tx", "fill:" + da); ga("d2-amb-sep d2-amb-leg-cor", "stroke:" + ca.meio);
ga("d2-acima-l", "stroke:" + ca.meio); ga("d2-acima-tx", "fill:" + ca.meio); ga("d2-p6-chamada-l d2-p6-recorte", "stroke:" + ca.secao.cor);
ga("d2-esq-c", "fill:" + ea + ";stroke:" + da); ga("d2-esq-tx", "fill:" + da + ";stroke:" + ea); ga("d2-ident-tx d2-ident-pt", "fill:" + da); ga("d2-ident-moldura", "fill:" + ea + ";stroke:" + da); ga("d2-ident-ch", "stroke:" + da);
ga("a7-l a7-marca a7-hach a7-nuvem-l a7-trava a7-borda", "stroke:" + da); ga("a7-tx", "fill:" + da + ";stroke:" + ea); ga("a7-cheio a7-hach-p a7-solido", "fill:" + da); ga("a7-fundo a7-mascara", "fill:" + ea);
return fa;
}
function D(ca, da) {
var ea = C(da);
return String(ca).replace(/<(path|line|circle|rect|text|polygon|polyline|ellipse)\b([^>]*?)(\/?)>/g, function (fa, ga, ha, ia) {
var ja = /\sclass="([^"]*)"/.exec(ha); if (!ja) return fa;
var ka = "", la = /\sstyle="([^"]*)"/.exec(ha), ma = la ? la[1] : "";
ja[1].split(/\s+/).forEach(function (na) {
if (!Object.prototype.hasOwnProperty.call(ea, na)) return;
ea[na].split(";").forEach(function (oa) { var pa = oa.split(":")[0]; if (new RegExp("(^|;)\\s*" + pa + "\\s*:").test(ma + ";" + ka)) return; ka += (ka ? ";" : "") + oa; });
});
if (!ka) return fa;
return la ? "<" + ga + ha.replace(la[0], ' style="' + ma + (/;\s*$/.test(ma) || !ma ? "" : ";") + ka + '"') + ia + ">" : "<" + ga + ha + ' style="' + ka + '"' + ia + ">";
});
}
function E(ca, da, ea, fa, ga) { var ha = [[ca, da]], ia = 10, ja, ka; for (ja = 0; ja <= ia; ja++) { ka = (fa + (ga - fa) * ja / ia) * Math.PI / 180; ha.push([ca + ea * Math.cos(ka), da + ea * Math.sin(ka)]); } return ha; }
function F(ca, da) { da = String(da == null ? "" : da); return ca.letra.maiuscula ? da.toUpperCase() : da; }
function G(ca, da, ea) { return String(da).length * ea * 0.56 * (ca.letra.estreita || 1); }
function H(ca, da, ea, fa, ga, ha) { return [{ o: [da, ea, fa], f: ca.papel, c: ha, w: ga }, { p: E(da, ea, fa, 0, -90), f: ha }, { p: E(da, ea, fa, 180, 90), f: ha }, { l: [da - fa * 1.5, ea, da + fa * 1.5, ea], w: ga, c: ha }, { l: [da, ea - fa * 1.5, da, ea + fa * 1.5], w: ga, c: ha }]; }
function I(ca, da, ea) {
var fa = ca.nivel, ga = fa.texto, ha = ea === "esq" ? -1 : 1, ia = ha > 0 ? "start" : "end", ja = fa.cor, ka = fa.pena, la = [], ma = ga * 0.42, na = F(ca, da.nome), oa = (fa.sigla ? fa.sigla + " " : "") + da.cota, pa = fa.linhas === 2;
var qa = pa ? Math.max(G(ca, na, ga), G(ca, oa, ga)) : G(ca, na + " " + oa, ga), ra = 2.4;
if (fa.simbolo === "alvo") { la = la.concat(H(ca, ha * ma * 1.5, 0, ma, ka, ja)); ra = ma * 3 + 1.4; }
else if (fa.simbolo === "bola") { la.push({ o: [ha * ma, 0, ma], f: ja, c: ja, w: ka }); ra = ma * 2 + 1.4; }
else { la.push({ p: [[ha * ga * 0.6, 0], [ha * ga * 0.6 - ga * 0.62, -ga * 0.9], [ha * ga * 0.6 + ga * 0.62, -ga * 0.9]], f: ja }); ra = ga * 0.6 + ga * 0.62 + 1; }
if (pa) {
la.push({ l: [ha * ra * 0.4, 0, ha * (ra + qa), 0], w: ka, c: ja });
la.push({ t: na, x: ha * ra, y: -0.7, h: ga, an: ia, c: ja }); la.push({ t: oa, x: ha * ra, y: ga * 0.716 + 0.8, h: ga, an: ia, c: ja });
} else la.push({ t: na + " " + oa, x: ha * ra, y: -0.8, h: ga, an: ia, c: ja });
return { pecas: la, alto: ga * 0.75 + 0.9, baixo: pa ? ga * 0.75 + 1 : 0.4, larg: ra + qa };
}
function J(ca, da, ea) {
var fa = ca.secao, ga = da.folha && ca.letraMin ? ca.letraMin : 0, ha = Math.max(fa.r, ga * 1.35), ia = fa.cor, ja = Math.min(0.25, fa.pena), ka = [], la = ha, ma = ha * 0.86, na = String(da.letra || ""), oa = { t: na, x: la, y: 0, meio: true, h: ma, an: "middle", c: ia, b: true };
if (fa.pe && ea === "fim") return [{ l: [0, 0, 0, fa.pe], w: fa.pena * 2, c: ia }];
if (fa.simbolo === "triangulo") {
ka.push({ p: [[la - ha * 1.42, 0.12 * ha], [la + ha * 1.42, 0.12 * ha], [la, ha * 1.62]], f: ia }); ka.push({ o: [la, 0, ha], f: ca.papel, c: ia, w: ja });
if (da.folha) { ka.push({ l: [la - ha, 0, la + ha, 0], w: ja, c: ia, reto: true }); oa.meio = false; oa.acima = true; oa.h = Math.max(ha * 0.62, ga); ka.push(oa); ka.push({ t: String(da.folha), x: la, y: 0, abaixo: true, h: Math.max(ha * 0.46, ga), an: "middle", c: ia }); } else ka.push(oa);
} else if (fa.simbolo === "quadrante") {
ka.push({ o: [la, 0, ha], f: ca.papel, c: ia, w: ja }); ka.push({ p: E(la, 0, ha, 0, 180), f: ia }); ka.push({ t: na, x: la, y: -ha * 0.5, meio: true, h: ma * 0.8, an: "middle", c: ia, b: true });
ka.push({ p: [[la - ha * 0.55, ha * 0.98], [la + ha * 0.55, ha * 0.98], [la, ha * 1.7]], f: ia });
} else if (fa.simbolo === "disco") {
ka.push({ p: [[la - ha * 0.8, ha * 0.6], [la + ha * 0.8, ha * 0.6], [la, ha * 1.7]], f: ia }); ka.push({ o: [la, 0, ha], f: ia, c: ia, w: ja }); oa.c = ca.papel; ka.push(oa);
} else {
ka.push({ p: [[la - ha * 0.9, 0], [la + ha * 0.9, 0], [la, ha * 1.9]], f: ia }); ka.push({ o: [la, 0, ha], f: ca.papel, c: ia, w: ja }); ka.push(oa);
}
return ka;
}
function K(ca, da, ea, fa) {
var ga = ca.eixo, ha = ga.r, ia = [], ja, ka = [];
if (ga.forma === "hexagono") { for (ja = 0; ja < 6; ja++) ka.push([ea + ha * 1.12 * Math.cos(Math.PI / 3 * ja), fa + ha * 1.12 * Math.sin(Math.PI / 3 * ja)]); ia.push({ p: ka, f: ca.papel, c: ga.cor, w: ga.pena }); ia.push({ o: [ea, fa, ha * 0.8], f: null, c: ga.cor, w: ga.pena }); }
else { ia.push({ o: [ea, fa, ha], f: ca.papel, c: ga.cor, w: Math.max(0.18, ga.pena) }); if (ga.forma === "duplo") ia.push({ o: [ea, fa, ha * 0.8], f: null, c: ga.cor, w: ga.pena }); }
ia.push({ t: String(da), x: ea, y: fa, meio: true, h: ha * 0.82, an: "middle", c: ga.cor, b: true }); return ia;
}
function L(ca, da, ea, fa, ga) {
var ha = ca.ambiente.cor, ia = F(ca, da), ja = G(ca, ea, ga) / 2 + 0.9, ka = [{ t: ia, x: 0, y: -0.7, h: fa, an: "middle", c: ha, b: true, halo: true }];
if (ca.ambiente.tarja) { var la = Math.max(G(ca, ia, fa) * 1.06, G(ca, ea || "", ga)) / 2 + 1; ka.unshift({ p: [[-la, -fa * 0.72 - 1.5], [la, -fa * 0.72 - 1.5], [la, ea ? ga * 0.72 + 1.9 : 0.6], [-la, ea ? ga * 0.72 + 1.9 : 0.6]], f: ca.papel }); }
if (!ea) return ka;
if (ca.ambiente.modelo === "caixa") ka.push({ p: [[-ja, 0.3], [ja, 0.3], [ja, 0.3 + ga * 0.716 + 1.4], [-ja, 0.3 + ga * 0.716 + 1.4]], f: ca.papel, c: ha, w: 0.13 });
ka.push({ t: String(ea), x: 0, y: 0.3 + 0.7 + ga * 0.716, h: ga, an: "middle", c: ha, halo: ca.ambiente.modelo !== "caixa" }); return ka;
}
function M(ca, da) { var ea = aa(ca, null, da); ea.letraMin = da; if (da > ea.cota.texto) ea.cota.texto = da; return ea; }
function N(ca, da, ea) {
return ca.map(function (fa) {
var ga = {}, ha; for (ha in fa) ga[ha] = fa[ha];
if (fa.p) ga.p = fa.p.map(function (ia) { return [ia[0] * da, ia[1] * da]; }); if (fa.l) ga.l = fa.l.map(function (ia) { return ia * da; }); if (fa.o) ga.o = fa.o.map(function (ia) { return ia * da; });
if (fa.t != null) { ga.x = fa.x * da; ga.y = fa.y * da; ga.h = ea; } return ga;
});
}
function O(ca, da, ea) {
if (ca.letraMin > 1.8) return N(O(M(ca, 0), da, ea), ca.letraMin / 1.8, ca.letraMin);
var fa = ca.ambiente.cor, ga = 2, ha = F(ca, da), ia = "PISO " + ea, ja = G(ca, ia, ga * 0.9) / 2 + 0.8, ka = [], la = ca.fundo && d(ca.fundo.cor) ? ca.fundo.cor : ca.papel;
if (ca.ambiente.modelo === "caixa") {
ka.push({ p: [[0, 0], [-1, -1.5], [1, -1.5]], f: fa }); ka.push({ p: [[-ja, -1.5], [ja, -1.5], [ja, -4.2], [-ja, -4.2]], f: ca.papel, c: fa, w: 0.13 }); ka.push({ t: ia, x: 0, y: -2.15, h: ga * 0.9, an: "middle", c: fa });
var ma = Math.max(ja, G(ca, ha, ga * 1.1) / 2 + 0.7); ka.unshift({ p: [[-ma, -4.2], [ma, -4.2], [ma, -7.1], [-ma, -7.1]], f: la });
ka.push({ t: ha, x: 0, y: -4.95, h: ga * 1.05, an: "middle", c: fa, b: true });
} else { var na = G(ca, ha, ga) / 2 + 0.7; ka.push({ p: [[-na, -0.9], [na, -0.9], [na, -6.6], [-na, -6.6]], f: la }); ka.push({ t: ha, x: 0, y: -4.4, h: ga * 0.95, an: "middle", c: fa, halo: true }); ka.push({ t: ea, x: 0, y: -1.6, h: ga * 0.85, an: "middle", c: fa, halo: true }); }
return ka;
}
function P(ca, da, ea, fa) {
var ga = ca.titulo.cor, ha = 3.4, ia = String(da).toUpperCase(), ja = G(ca, ia, ha) * 1.12, ka = [], la = Math.max(40, Math.min(fa * 0.4, 120), ja + 4);
if (ca.titulo.modelo === "bolha") { ka.push({ o: [3.6, -0.6, 3.6], f: ca.papel, c: ga, w: 0.25 }); ka.push({ l: [0, -0.6, 7.2, -0.6], w: 0.18, c: ga }); ka.push({ l: [7.2, -0.6, 7.2 + la, -0.6], w: 0.5, c: ga }); ka.push({ t: ia, x: 9.2, y: -1.8, h: ha, an: "start", c: ga, b: true }); ka.push({ t: ea, x: 9.2, y: 2.6, h: 2.2, an: "start", c: ga }); return { pecas: ka, numero: { x: 3.6, y: -1.4 } }; }
if (ca.titulo.modelo === "barra") { ka.push({ p: [[0, -ha * 1.15], [la, -ha * 1.15], [la, ha * 0.55], [0, ha * 0.55]], f: ga }); ka.push({ t: ia, x: 2, y: 0, h: ha, an: "start", c: ca.papel, b: true }); ka.push({ t: ea, x: 0, y: ha * 0.55 + 3.2, h: 2.2, an: "start", c: ga }); return { pecas: ka }; }
ka.push({ t: ia, x: 0, y: 0, h: ha, an: "start", c: ga, b: true });
if (ca.titulo.modelo === "linha") ka.push({ l: [0, 1.2, la, 1.2], w: 0.5, c: ga });
ka.push({ t: ea, x: 0, y: ca.titulo.modelo === "linha" ? 4.6 : 3.4, h: 2.2, an: "start", c: ga }); return { pecas: ka };
}
function Q(ca, da) {
var ea = ca.chao, fa = [], ga; if (ea.modelo !== "pontos" && ea.modelo !== "cheio") return { corpos: [] };
ga = da.slice().sort(function (ha, ia) { return ha[0] - ia[0]; });
ga.forEach(function (ha) { var ia = fa[fa.length - 1], ja = ia && ia[ia.length - 1]; if (ja && Math.abs(ja[2] - ha[0]) < 0.8) ia.push(ha); else fa.push([ha]); });
return { corpos: fa.map(function (ha) {
var ia = [], ja = ha[0][0], ka = ha[ha.length - 1][2], la = -Infinity, ma, na = Math.max(2, Math.ceil((ka - ja) / 2)), oa;
ha.forEach(function (pa) { ia.push([pa[0], pa[1]], [pa[2], pa[3]]); la = Math.max(la, pa[1], pa[3]); });
for (oa = na; oa >= 0; oa--) { ma = ja + (ka - ja) * oa / na; ia.push([ma, la + ea.prof + (ea.onda ? 1.9 * Math.sin(ma / 11) + 1.1 * Math.sin(ma / 4.7 + 1.3) : 0)]); }
return ia;
}) };
}
function R(ca, da) {
var ea = ca ? ca.inst : null, fa = b(ea && ea.sis), ga = b(ea && ea.ele), ha = b((a.HidCores || {}).TABELA), ia = ea ? 1.9 : 1.2;
function ja(oa, pa) { return b(fa[oa]).cor || ha[oa] || pa; }
function ka(oa, pa, qa, ra) { return '<path d="' + oa + '" fill="none" stroke="' + pa + '" stroke-width="' + qa + '" stroke-linejoin="round"' + (ra ? ' stroke-dasharray="' + ra + '"' : "") + "/>"; }
if (da === "hidraulica") return '<rect x="66" y="9" width="18" height="11" fill="none" stroke="' + ja("af", "#0080FF") + '" stroke-width="1.2"/>' + ka("M75 20V31H34V50M75 31H86V46", ja("af", "#0080FF"), ia) + ka("M71 20V35H38V50", ja("aq", "#FF0000"), ia * 0.9, b(fa.aq).traco ? "3 1.4" : "") + ka("M44 55V67H116", ja("es", "#008000"), ia * 1.7) + ka("M52 67V8", ja("ve", "#808080"), ia * 0.7, b(fa.ve).traco ? "2 1.3" : "");
var la = ga.eletroduto || "#1f2328", ma = ga.luz || "#1d9db3", na = ga.tom || "#1479b8";
return ka("M43 32Q60 24 78 32M78 32Q92 36 91 46M43 32Q32 38 31 46", la, ia) + [43, 78].map(function (oa) { return '<circle cx="' + oa + '" cy="32" r="4" fill="' + (ca ? ca.papel : "#ffffff") + '" stroke="' + ma + '" stroke-width="1.4"/>' + ka("M" + (oa - 4) + " 32H" + (oa + 4), ma, 0.9); }).join("") +
'<path d="M88 52V46H94V52Z" fill="' + (ga.qd || "#222222") + '"/><circle cx="31" cy="49" r="2.6" fill="' + (ga.int || "#14903e") + '"/><path d="M66 60L70 53L74 60Z" fill="' + na + '"/><path d="M80 60L84 53L88 60Z" fill="none" stroke="' + na + '" stroke-width="1.2"/>';
}
function S(ca, da) {
var ea = n(ca, "corte"), fa = 132, ga = 84; if (ea && ea.inst) da = ea.inst.disc;
if (da) return T(ea, fa, ga).replace("</svg>", R(ea, da) + "</svg>");
return T(ea, fa, ga);
}
function T(ca, da, ea) {
if (!ca) return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + da + " " + ea + '" aria-hidden="true"><rect width="132" height="84" fill="#ffffff"/><path d="M22 60V26H98V60M60 26V60M12 60H120" fill="none" stroke="#111" stroke-width="2.4"/><path d="M34 60V42H46V60M72 38H88V50H72Z" fill="none" stroke="#2f3338" stroke-width=".8"/></svg>';
var fa = ca.fundo || {}, ga = ca.corte, ha = b(fa.paleta), ia = fa.cor === "material", ja = "", ka = c(fa.sombra, 0), la = ia ? ha.parede || "#e9e2d6" : d(fa.cor) ? fa.cor : "none", ma = ca.cota.cor, na = ia || b(fa.manter).madeira ? "#b5835a" : ha.madeira || la;
function oa(ra, sa, ta, ua, va, wa, xa) { return '<rect x="' + ra + '" y="' + sa + '" width="' + ta + '" height="' + ua + '" fill="' + (va || "none") + '"' + (wa ? ' stroke="' + wa + '" stroke-width="' + xa + '"' : "") + "/>"; }
ja += oa(0, 0, da, ea, ca.papel);
if (ca.chao.modelo === "pontos" || ca.chao.modelo === "cheio") ja += '<path d="M10 62H122V72Q108 76 94 72T66 72T38 72T10 72Z" fill="' + (ca.chao.fundo || "none") + '"/>';
if (ca.chao.modelo === "pontos") { var pa, qa; for (qa = 64; qa < 71; qa += 2.4) for (pa = 12; pa < 121; pa += 2.6) ja += '<circle cx="' + pa + '" cy="' + qa + '" r=".45" fill="' + ca.chao.cor + '"/>'; }
if (ca.fundo) { ja += oa(24, 26, 74, 36, la); ja += oa(36, 42, 11, 20, na); if (ka) ja += '<path d="M24 26H98V34H36L24 46ZM60 34H72L60 46Z" fill="#000" fill-opacity="' + ka + '"/>'; ja += oa(74, 38, 16, 13, (ca.fundo.vidro || {}).cor || "#dfe9ea"); ja += oa(66, 55, 24, 7, ia ? "#7d95b5" : la); }
if (ia || b(fa.manter).planta) ja += '<path d="M112 62V44" stroke="#7a5b3c" stroke-width="2"/><circle cx="112" cy="38" r="9" fill="' + (ha.planta || "#7f9d5a") + '"/>';
ja += '<path d="M36 62V42H47V62M74 38H90V51H74ZM82 38V51M66 62V55H90V62" fill="none" stroke="' + (ca.linhas.cor || "#555") + '" stroke-width=".7"/>';
ja += '<path d="M20 22H102V27H98V62H94V27H62V62H58V27H28V62H24V27H20Z" fill="' + ga.alv + '" stroke="' + ga.contorno + '" stroke-width="' + (0.4 + ga.pena * 0.18) + '"/>';
ja += oa(16, 62, 90, 3, ga.conc, ga.contorno, 0.4 + ga.pena * 0.18);
ja += '<path d="M6 62H126" stroke="' + ca.chao.cor + '" stroke-width="' + Math.max(0.8, ca.chao.pena * 1.8) + '"/>';
if (ca.cota.ver && !ca.inst) ja += '<path d="M24 13H98M24 10V16M60 10V16M98 10V16" stroke="' + ma + '" stroke-width=".7"/>' + [24, 60, 98].map(function (ra) { return ca.cota.marca === "ponto" ? '<circle cx="' + ra + '" cy="13" r="1.4" fill="' + ma + '"/>' : '<path d="M' + (ra - 2) + " 15L" + (ra + 2) + ' 11" stroke="' + ma + '" stroke-width="1"/>'; }).join("");
if (ca.nivel.ver) ja += '<path d="M104 26H124" stroke="' + (ca.nivel.corLinha || ca.nivel.cor) + '" stroke-width=".7" stroke-dasharray="3 1.5"/>' + (ca.nivel.simbolo === "triangulo" ? '<path d="M118 26L115 21.5H121Z" fill="' + ca.nivel.cor + '"/>' : '<circle cx="118" cy="26" r="2.4" fill="' + (ca.nivel.simbolo === "bola" ? ca.nivel.cor : ca.papel) + '" stroke="' + ca.nivel.cor + '" stroke-width=".7"/>');
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + da + " " + ea + '" aria-hidden="true">' + ja + "</svg>";
}
function U(ca) { return Math.round(ca * 1000) / 1000; }
function V(ca) { return String(ca == null ? "" : ca).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function W(ca, da, ea) {
ea = ea || {}; var fa = "", ga = ea.cam ? ' data-cam="' + ea.cam + '"' : "", ha = ' data-vs="1"';
ca.forEach(function (ia) {
var ja, ka;
if (ia.l) {
ja = da(ia.l[0], ia.l[1]); ka = da(ia.l[2], ia.l[3]);
if (ia.reto) { var la = (ja[0] + ka[0]) / 2, ma = (ja[1] + ka[1]) / 2, na = Math.abs(ia.l[2] - ia.l[0]) / 2; ja = [la - na, ma]; ka = [la + na, ma]; }
fa += '<line x1="' + U(ja[0]) + '" y1="' + U(ja[1]) + '" x2="' + U(ka[0]) + '" y2="' + U(ka[1]) + '" fill="none" stroke="' + ia.c + '" stroke-width="' + (ia.w || 0.13) + '"' + (ia.tr ? ' stroke-dasharray="' + ia.tr.join(" ") + '"' : "") + ga + ha + "/>";
} else if (ia.p) fa += '<polygon points="' + ia.p.map(function (qa) { ja = da(qa[0], qa[1]); return U(ja[0]) + "," + U(ja[1]); }).join(" ") + '" fill="' + (ia.f || "none") + '" stroke="' + (ia.c && ia.w ? ia.c + '" stroke-width="' + ia.w : "none") + '"' + ga + ha + "/>";
else if (ia.o) { ja = da(ia.o[0], ia.o[1]); fa += '<circle cx="' + U(ja[0]) + '" cy="' + U(ja[1]) + '" r="' + U(ia.o[2]) + '" fill="' + (ia.f || "none") + '" stroke="' + (ia.c && ia.w ? ia.c + '" stroke-width="' + ia.w : "none") + '"' + ga + ha + "/>"; }
else if (ia.t != null && ia.t !== "") {
ja = da(ia.x, ia.y); var oa = ja[1] + (ia.meio ? ia.h * 0.358 : ia.acima ? -ia.h * 0.22 : ia.abaixo ? ia.h * 0.93 : 0), pa = ia.an || "start";
if (ea.texto) ea.texto(ja[0], oa, String(ia.t), ia.h, { an: pa, cor: ia.c, negrito: !!ia.b, papel: ia.papel });
else fa += '<text x="' + U(ja[0]) + '" y="' + U(oa) + '" font-size="' + U(ia.h) + '"' + (pa !== "start" ? ' text-anchor="' + pa + '"' : "") + (ia.b ? ' font-weight="bold"' : "") + ' fill="' + ia.c + '"' + (ia.papel || "") + ga + ha + ">" + V(ia.t) + "</text>";
}
});
return fa;
}
function X(ca, da) {
if (/^#[0-9a-f]{3}$/i.test(da)) da = "#" + da.substr(1).replace(/./g, "$&$&"); if (!d(da)) return da;
var ea = w(da), fa = Math.max(ea[0], ea[1], ea[2]), ga = Math.min(ea[0], ea[1], ea[2]), ha, ia, ja;
if (fa - ga > 26) return ca.inverte && y(da) < 130 ? "#" + ea.map(function (ka) { return ("0" + Math.round(ka + (255 - ka) * 0.6).toString(16)).slice(-2); }).join("") : da;
ha = w(ca.tinta); ia = w(ca.papel); ja = y(da) / 255;
return "#" + [0, 1, 2].map(function (ka) { return ("0" + Math.round(ha[ka] + (ia[ka] - ha[ka]) * ja).toString(16)).slice(-2); }).join("");
}
function Y(ca, da) {
if (/^(MET-COTA|ARQ-COTA-MARCA)$/.test(da)) return ca.cota.cor;
if (da === "ARQ-CORTE") return ca.secao.cor; if (da === "ARQ-NIVEL") return ca.nivel.corLinha || ca.nivel.cor;
if (da === "ARQ-EIXO") return ca.eixo.cor; if (da === "ARQ-TITULO" || da === "MET-TITULO") return ca.titulo.cor;
if (da === "ARQ-TERRENO") return ca.chao.cor; return null;
}
function Z(ca, da) {
var ea = {};
function fa(ga) { return ea[ga] || (ea[ga] = X(da, ga)); }
return String(ca).replace(/<(line|polyline|polygon|path|rect|circle|ellipse|text|g|tspan)\b([^>]*)>/g, function (ga, ha, ia) {
if (ia.indexOf('data-vs="1"') >= 0) return ga;
var ja = /data-cam="([^"]*)"/.exec(ia), ka = ja ? Y(da, ja[1]) : null;
ia = ia.replace(/\b(fill|stroke)="(#[0-9a-fA-F]{3,6})"/g, function (la, ma, na) { return ma + '="' + (ka && ma === "stroke" ? ka : fa(na)) + '"'; });
if (!/\bfill="/.test(ia) && (ha === "text" || ((ha === "polygon" || ha === "path" || ha === "circle" || ha === "rect") && !/\bstyle="/.test(ia)))) ia = ' fill="' + da.tinta + '"' + ia;
return "<" + ha + ia + ">";
});
}
function _(ca, da) {
var ea = Z(ca, da).replace(/\bstyle="([^"]*)"/g, function (fa, ga) { return 'style="' + ga.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, function (ha) { return X(da, ha); }) + '"'; });
return ea.replace(/^(<div\b[^>]*?\bstyle=")/, "$1color:" + da.tinta + ";");
}
function $(ca, da) {
var ea = ca.papel, fa = ca.titulo.cor, ga = da.hNome || 3.53, ha = da.hEsc || 2.47, ia = String(da.nome || "").toUpperCase(), ja = [], ka, la = 10, ma, na = ca.titulo.modelo;
if (da.papelBranco) { fa = y(ea) < 128 ? ea : fa; ea = "#ffffff"; }
var oa = (da.larg ? da.larg(String(da.num == null ? "" : da.num), ga) : G(ca, da.num, ga) * 1.2) + 2.6;
ma = da.larg ? da.larg(ia, ga) : G(ca, ia, ga) * 1.12; ka = Math.max(34, ma + 6);
function pa(sa) { return { t: String(da.num == null ? "" : da.num), x: sa.x, y: sa.y, h: sa.h || ga, an: sa.an || "middle", c: sa.c || fa, b: true, meio: sa.meio, papel: ' data-pv-num="1"' }; }
function qa(sa) { return { t: ia, x: sa.x, y: sa.y, h: ga, an: "start", c: sa.c || fa, b: true, papel: ' data-pv-nome="1"' }; }
function ra(sa) { return { t: String(da.esc || ""), x: sa.x, y: sa.y, h: ha, an: "start", c: fa, papel: ' data-pv-escala="1"' }; }
if (na === "bolha") {
ja.push({ o: [4, 4, 3.8], f: ea, c: fa, w: 0.25 }, { l: [0.2, 4, 7.8, 4], w: 0.18, c: fa }, { l: [7.8, 4, la + ka, 4], w: 0.5, c: fa }, pa({ x: 4, y: 3.1, h: 2.6 }), qa({ x: la, y: 2.9 }), ra({ x: la, y: 4 + ha * 0.72 + 1.2 }));
} else if (na === "barra") {
ja.push({ p: [[0, 0], [la + ka, 0], [la + ka, ga * 0.72 + 2.2], [0, ga * 0.72 + 2.2]], f: fa }, pa({ x: 4, y: ga * 0.72 + 1.1, c: ea }), qa({ x: la, y: ga * 0.72 + 1.1, c: ea }), ra({ x: 0, y: ga * 0.72 + 2.2 + ha * 0.72 + 1.3 }));
} else if (na === "simples") {
ja.push(pa({ x: 0, y: ga * 0.72 + 1.2, an: "start" }), qa({ x: oa, y: ga * 0.72 + 1.2 }), ra({ x: oa, y: ga * 0.72 + 1.2 + ha * 0.72 + 1.5 })); ka -= 6;
} else ja.push({ o: [4, 4, 3.8], f: null, c: fa, w: 0.25 }, pa({ x: 4, y: 4, meio: true, h: 3.4 }), qa({ x: la, y: 3.4 }), { l: [la, 4.5, la + ka, 4.5], w: 0.5, c: fa }, ra({ x: la, y: 4.5 + ha * 0.72 + 1.2 }));
return { pecas: ja, w: la + ka, h: 10 };
}
function aa(ca, da, ea) {
if (!ca) return ca; var fa = {}, ga, ha = da === true || da === false ? { ver: da } : {}; for (ga in ca) fa[ga] = ca[ga];
fa.cota = f(ca.cota, ha); fa.nivel = f(ca.nivel, ha); if (ea > fa.nivel.texto) fa.nivel.texto = ea; return fa;
}
var ba = {
svgMm: W, tintaFolha: X, vestirFolha: Z, vestirHtml: _, tituloFolha: $, comCotas: aa, comLetra: M,
MODELOS: j, BASE: g, OPCOES: s, existe: l, ler: n, lista: o, nome: p, disciplina: q, SECOES: r, conferir: u, parede: v, vestirP6: B, classes: C, vestirSvg: D, noPapel: z,
nivel: I, secao: J, eixo: K, ambiente: L, pisoNoCorte: O, titulo: P, chao: Q, caixaAlta: F, largura: G, miniatura: S, claridade: y,
_esquecer: function () { k = {}; }
};
a.BimVisual = ba;
if (typeof module !== "undefined" && module.exports) module.exports = ba;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
