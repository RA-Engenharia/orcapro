/*RA:7e0dee2fb490a7d1b3823815a88d7300:efb05ab68d17666fb2d0673ee7be7e34*/
(function (a) {
"use strict";
var b = a.PlantaFormas || (typeof require !== "undefined" ? require("./plantaformas.js") : null);
var c = a.FamiliaPlanta || (typeof require !== "undefined" ? require("./familiaplanta.js") : null);
var d = a.PlantaFoto || (typeof require !== "undefined" ? require("./plantafoto.js") : null);
var e = ["primavera", "verao", "outono", "inverno"];
function f(w, x) { var y = {}, z; for (z in w) y[z] = w[z]; for (z in x || {}) y[z] = x[z]; return y; }
var g = {
"ipe-amarelo": { nome: "Ipê-amarelo", cientifico: "Handroanthus chrysotrichus", altura: 5, copa: 4.2, balanco: 0.3, grupo: "arvore",
forma: { longe: 1.4, falhas: 0.13, fuste: 0.3, ramos: 900, tortuoso: 0.28, diam: 0.032, folha: 0.085, larguraFolha: 0.034, foliolos: 5, flor: 0.065, porCacho: 7, cachos: 0.85, brotos: 1.3, broto: 0.2 }, casca: "placas", corFolha: 0x3a5819, tras: [1.25, 1.25, 0.3], corFlor: 0xffc400, trasFlor: [0.9, 0.75, 0.2],
estacoes: { primavera: { folha: 0.6, flor: 0.12, cor: 0x587c26 }, verao: { folha: 1, flor: 0 }, outono: { folha: 0.72, flor: 0, cor: 0x4f5c1e, seca: 0.16 }, inverno: { folha: 0, flor: 1 } } }
};
function h(w) { var x = { primavera: { tom: 1.12 }, verao: { tom: 1 }, outono: { tom: 0.95 }, inverno: { tom: 0.88 } }, y; for (y in w || {}) { x[y].flor = w[y]; } return x; }
function i(w, x) { x.estacoes = x.estacoes || h(); g[w] = x; }
i("areca-bambu", { velha: 0, nervSec: 0.3, nervForca: 0.3, rug: 0.42, rasante: 0.35, brilho: 0.9, nome: "Areca-bambu", cientifico: "Dypsis lutescens", altura: 3.2, grupo: "palmeira", balanco: 1, casca: "colmo", corFolha: 0x33581e, tras: [0.85, 0.8, 0.22], corRaquis: 0x8c8a30, corPalmito: 0x9aa84a,
forma: { longe: 1.3, hastes: 15, tronco: 0.42, touceira: 0.3, menor: 0.08, diam: 0.05, anel: 0.11, pe: 0.1, folhas: 7, comp: 0.5, compFixo: 1.55, elevMax: 84, elevMin: 20, arco: 72, pinas: 48, pina: 0.42, larguraPina: 0.019, vPina: 42, frente: 0.7, cai: 0.5, palmito: 0.35, diamPalmito: 0.05, raquis: 0.011, peciolo: 0.24, mole: 0.5 } });
i("fenix", { nome: "Palmeira-fênix", cientifico: "Phoenix roebelenii", altura: 2.4, grupo: "palmeira", balanco: 1, casca: "fibra", corFolha: 0x2c5220, tras: [0.6, 0.65, 0.2], corRaquis: 0x66713a,
forma: { tronco: 0.58, diam: 0.13, anel: 0, saia: 90, saiaAlt: 0.9, saiaTam: 0.42, pe: 0.15, afina: 0, folhas: 48, compFixo: 1.1, elevMax: 84, elevMin: -28, arco: 78, pinas: 46, pina: 0.24, larguraPina: 0.0085, vPina: 12, frente: 0.5, cai: 0.5, raquis: 0.009, peciolo: 0.16, mole: 0.2 } });
i("palmeira-imperial", { nome: "Palmeira-imperial", cientifico: "Roystonea oleracea", altura: 12, grupo: "palmeira", balanco: 1, casca: "estipe", corFolha: 0x31591d, tras: [0.7, 0.75, 0.22], corRaquis: 0x6f8a3c, corPalmito: 0x5c8a34,
forma: { tronco: 0.7, diam: 0.42, anel: 0.22, pe: 0.45, barriga: 0.06, afina: 0.3, folhas: 20, compFixo: 3.9, elevMax: 84, elevMin: -8, arco: 62, pinas: 92, pina: 0.72, larguraPina: 0.042, plumosa: 0.3, vPina: 12, frente: 0.45, cai: 0.75, palmito: 1.4, diamPalmito: 0.36, raquis: 0.035, peciolo: 0.08, mole: 0.3 } });
i("jeriva", { nome: "Jerivá", cientifico: "Syagrus romanzoffiana", altura: 8, grupo: "palmeira", balanco: 1, casca: "estipe", corFolha: 0x375e22, tras: [0.7, 0.75, 0.22], corRaquis: 0x77883f,
forma: { tronco: 0.7, diam: 0.27, anel: 0.16, pe: 0.25, afina: 0.12, folhas: 17, compFixo: 2.9, elevMax: 82, elevMin: -28, arco: 88, pinas: 120, pina: 0.62, larguraPina: 0.026, plumosa: 1, vPina: 5, frente: 0.5, cai: 1.1, dobraPina: 0.15, raquis: 0.03, peciolo: 0.2, secas: 0.1, mole: 0.35 } });
i("rabo-de-raposa", { nome: "Rabo-de-raposa", cientifico: "Wodyetia bifurcata", altura: 6, grupo: "palmeira", balanco: 1, casca: "estipe", corFolha: 0x2f6420, tras: [0.7, 0.75, 0.22], corRaquis: 0x7f9a50, corPalmito: 0x7c9a58,
forma: { tronco: 0.52, diam: 0.2, anel: 0.15, pe: 0.3, barriga: 0.18, folhas: 12, compFixo: 2.5, elevMax: 80, elevMin: 12, arco: 82, pinas: 300, pina: 0.38, larguraPina: 0.03, plumosa: 1.5, vPina: 0, frente: 0.55, cai: 0.15, palmito: 0.8, diamPalmito: 0.17, raquis: 0.024, peciolo: 0.14, mole: 0.3 } });
i("cica", { nome: "Cica", cientifico: "Cycas revoluta", altura: 1.5, grupo: "palmeira", balanco: 1, casca: "fibra", corFolha: 0x23491a, tras: [0.5, 0.55, 0.15], brilho: 1, rasante: 0.4, rug: 0.42, corRaquis: 0x5d7430,
forma: { tronco: 0.3, diam: 0.26, saia: 110, saiaAlt: 1, saiaTam: 0.5, pe: 0.1, afina: 0, folhas: 52, compFixo: 0.95, elevMax: 84, elevMin: -8, arco: 42, pinas: 72, pina: 0.14, larguraPina: 0.0072, vPina: 38, frente: 0.45, cai: 0.05, raquis: 0.009, peciolo: 0.1, mole: 0.02, balF: 0.2 } });
i("palmeira-azul", { velha: 0, nome: "Palmeira-azul", cientifico: "Bismarckia nobilis", altura: 5, grupo: "palmeira", balanco: 1, casca: "estipe", corFolha: 0x5d7a7a, tras: [0.35, 0.4, 0.3], corRaquis: 0x6f857d, rug: 0.75,
forma: { leque: 1, tronco: 0.4, diam: 0.38, anel: 0.14, pe: 0.2, folhas: 28, compFixo: 2.5, elevMax: 80, elevMin: -30, arco: 18, pinas: 44, abre: 250, peciolo: 0.48, junto: 0.5, copo: 0.35, pende: 0.15, raquis: 0.034, saia: 26, saiaAlt: 0.35, saiaTam: 1.5, mole: 0.2, balF: 0.3 } });
i("palmeira-leque", { velha: 0, nervForca: 0.35, rug: 0.38, rasante: 0.4, brilho: 1, nome: "Palmeira-leque", cientifico: "Livistona chinensis", altura: 5, grupo: "palmeira", balanco: 1, casca: "estipe", corFolha: 0x3c6a24, tras: [0.7, 0.75, 0.22], corRaquis: 0x7c9440,
forma: { longe: 1.15, leque: 1, tronco: 0.52, diam: 0.24, anel: 0.07, pe: 0.3, folhas: 30, compFixo: 2, elevMax: 82, elevMin: -30, arco: 42, pinas: 54, abre: 285, peciolo: 0.5, junto: 0.48, copo: 0.15, pende: 1.7, raquis: 0.016, saia: 16, saiaAlt: 0.15, saiaTam: 1, secas: 0.08, mole: 0.3, balF: 0.45 } });
i("palmeira-rafia", { velha: 0, nome: "Palmeira-ráfia", cientifico: "Rhapis excelsa", altura: 2, grupo: "palmeira", balanco: 1, casca: "fibra", corFolha: 0x24491b, tras: [0.9, 1, 0.3], brilho: 0.8, rasante: 0.25, rug: 0.45, corRaquis: 0x5f7e36,
forma: { longe: 1.4, leque: 1, hastes: 20, tronco: 0.78, touceira: 0.36, menor: 0.3, diam: 0.026, anel: 0, pe: 0, folhas: 10, compFixo: 0.62, elevMax: 86, elevMin: -8, coroa: 1, soltaY: -0.9, arco: 16, pinas: 8, abre: 215, peciolo: 0.5, junto: 0.1, larguraSeg: 0.042, copo: 0.08, pende: 0.45, raquis: 0.005, mole: 0.22, balF: 0.15, soltaR: 1 } });
i("guaimbe", { nervSec: 0.35, velha: 0, nome: "Guaimbê", cientifico: "Thaumatophyllum bipinnatifidum", altura: 1.5, grupo: "folhona", balanco: 1, casca: "fibra", corFolha: 0x1b4016, tras: [0.7, 0.8, 0.2], brilho: 0.55, rasante: 0.3, rug: 0.4, corRaquis: 0x456a2a, nervuras: 1, nervForca: 0.4,
forma: { recorte: 0.34, caule: 0.25, diam: 0.1, folhas: 24, comp: 1.5, larg: 0.86, lobos: 8, peciolo: 0.56, diamPec: 0.012, elevMax: 82, elevMin: 25, coroa: 0.9, arco: 105, pot: 1.9, pe: 0.05, sobe: 0.15, escuro: 0.35, balF: 0.25, seg: 14 } });
i("estrelitzia", { nome: "Estrelítzia", cientifico: "Strelitzia reginae", altura: 1.2, grupo: "folhona", balanco: 1, corFolha: 0x2a4a2a, tras: [0.7, 0.8, 0.35], brilho: 0.7, rasante: 0.2, rug: 0.5, corRaquis: 0x3c5a30, nervuras: 16, nervForca: 0.3, corFlor: 0xf57a08, trasFlor: [0.8, 0.5, 0.15], corFlor2: 0x2b3aa8,
forma: { hastes: 5, raio: 0.22, folhas: 9, comp: 1.12, larg: 0.15, perfil: "lanca", peciolo: 0.58, diamPec: 0.008, elevMax: 88, elevMin: 58, arco: 26, pot: 3, pe: 0.06, dobra: 0.35, flor: "estrelitzia", flores: 2, hasteFlor: 1.05, arcoFlor: 8, diamHaste: 0.007, balF: 0.2 }, estacoes: h({ primavera: 0.8, verao: 0.6, outono: 0.5, inverno: 1 }) });
i("ravenala", { rasgo: 11, nome: "Ravenala", cientifico: "Ravenala madagascariensis", altura: 5, grupo: "folhona", balanco: 1, casca: "estipe", corFolha: 0x1f4318, tras: [0.7, 0.8, 0.2], brilho: 1.1, rasante: 0.45, rug: 0.38, corRaquis: 0x7d8c4a, nervuras: 26, nervForca: 0.45,
forma: { bainha: 3.2, vira: 62, leque: 1, caule: 1.7, diam: 0.34, folhas: 28, comp: 3.6, larg: 0.74, perfil: "remo", peciolo: 0.52, diamPec: 0.05, abre: 74, passo: 0.05, arco: 16, pot: 2.5, pe: 0.07, solto: 0.3, dobra: 0.28, onda: 0.12, seg: 20, balF: 0.12 } });
i("agave-dragao", { velha: 0, nome: "Agave-dragão", cientifico: "Agave attenuata", altura: 0.8, grupo: "roseta", balanco: 1, casca: "fendida", corFolha: 0x4c6b4a, tras: [0.35, 0.4, 0.2], rug: 0.68, brilho: 0.7, rasante: 0.25, nervForca: 0,
forma: { hastes: 3, raio: 0.42, caule: 0.16, diam: 0.09, folhas: 36, comp: 0.5, larg: 0.125, perfil: "agave", grosso: 0.012, dobra: 0.4, elevMax: 88, elevMin: -4, coroa: 0.75, arco: 24, pe: 0.07, sobe: 0.08, pot: 2, escuro: 0.55, treme: 0.01, balF: 0.015, nova: 0.75 } });
i("lirio-da-paz", { nervSec: 0.45, nome: "Lírio-da-paz", cientifico: "Spathiphyllum wallisii", altura: 0.55, grupo: "folhona", balanco: 1, corFolha: 0x173c12, tras: [0.9, 1.05, 0.25], brilho: 1.3, rasante: 0.55, rug: 0.28, corRaquis: 0x35591f, nervuras: 9, nervForca: 0.5, corFlor: 0xd9dbc8, trasFlor: [0.5, 0.55, 0.35], corFlor2: 0xcfc27a, florLisa: 1,
forma: { hastes: 7, raio: 0.13, folhas: 11, comp: 0.5, larg: 0.1, perfil: "lanca", peciolo: 0.42, diamPec: 0.0035, elevMax: 84, elevMin: 38, arco: 78, pot: 2.2, pe: 0.02, dobra: 0.22, onda: 0.1, flor: "espata", flores: 1.3, hasteFlor: 0.55, diamHaste: 0.0032, petala: 0.12 }, estacoes: h({ primavera: 1, verao: 0.9, outono: 0.3, inverno: 0.15 }) });
i("cordeline", { velha: 0, nome: "Cordeline", cientifico: "Cordyline fruticosa", altura: 1.4, grupo: "roseta", balanco: 1, casca: "estipe", corFolha: 0x44101f, tras: [1, 0.25, 0.4], brilho: 0.9, rasante: 0.25, rug: 0.4, corRaquis: 0x7a2340, nervuras: 14, nervForca: 0.25, corNova: 0xa81f4f,
forma: { hastes: 5, raio: 0.14, caule: 0.85, diam: 0.022, folhas: 22, comp: 0.5, larg: 0.082, perfil: "lanca", peciolo: 0.16, diamPec: 0.005, elevMax: 86, elevMin: -8, coroa: 0.9, arco: 55, sobe: 0.3, pe: 0.02, dobra: 0.35, onda: 0.12 } });
i("capim-do-texas", { nome: "Capim-do-texas", cientifico: "Pennisetum setaceum", altura: 1, grupo: "touceira", balanco: 1, corFolha: 0x36581e, tras: [0.9, 0.95, 0.3], corRaquis: 0x7a7f46, corFlor: 0xa67f88, trasFlor: [0.7, 0.55, 0.55], florLisa: 1, nervForca: 0,
forma: { hastes: 26, raio: 0.14, folhas: 24, comp: 0.82, larg: 0.0068, perfil: "fita", elevMax: 88, elevMin: 48, arco: 92, pot: 1.7, pe: 0.02, dobra: 0.4, seg: 8, escuro: 0.6, flor: "pluma", flores: 1.9, hasteFlor: 0.85, arcoFlor: 26, diamHaste: 0.0013, pluma: 0.2, pelo: 0.026, balF: 0.75 }, estacoes: { primavera: { tom: 1.1, flor: 0.4 }, verao: { flor: 1 }, outono: { flor: 0.9, cor: 0x7a7a3c, seca: 0.25 }, inverno: { flor: 0.35, cor: 0x8f8148, seca: 0.6 } } });
i("moreia", { velha: 0, nome: "Moreia", cientifico: "Dietes bicolor", altura: 0.8, grupo: "touceira", balanco: 1, corFolha: 0x2b4c1c, tras: [1, 1.05, 0.3], corRaquis: 0x3f5c2a, corFlor: 0xf5efc0, trasFlor: [0.5, 0.5, 0.3], corFlor2: 0x8a5a14, florLisa: 1, nervForca: 0,
forma: { leque: 1, hastes: 17, raio: 0.16, folhas: 14, comp: 0.8, larg: 0.012, perfil: "fita", abre: 38, arco: 34, pot: 2.6, pe: 0.02, dobra: 0.15, seg: 7, escuro: 0.55, solto: 1.6, flor: "petala", petalas: 6, petala: 0.04, flores: 1.1, hasteFlor: 0.72, diamHaste: 0.002 }, estacoes: h({ primavera: 1, verao: 0.8, outono: 0.4, inverno: 0.1 }) });
i("dianela", { nome: "Dianela", cientifico: "Dianella tasmanica", altura: 0.55, grupo: "touceira", balanco: 1, corFolha: 0x2f5222, tras: [0.9, 0.95, 0.35], borda: 0xb5b58a, corRaquis: 0x6f8a4a, nervForca: 0,
forma: { leque: 1, hastes: 13, raio: 0.14, folhas: 11, comp: 0.56, larg: 0.02, perfil: "fita", abre: 52, arco: 46, pot: 2, pe: 0.02, dobra: 0.3, seg: 7, escuro: 0.5, solto: 1.4 } });
i("jabuticabeira", { rasante: 0.07, brilho: 0.25, nome: "Jabuticabeira", cientifico: "Plinia cauliflora", altura: 3.5, copa: 3, grupo: "arvore", balanco: 0.16, casca: "lisa", corFolha: 0x24471a, tras: [0.9, 1, 0.25], corFlor: 0xf2eee2, trasFlor: [0.4, 0.4, 0.3], florLisa: 1, corFruto: 0x1d1020,
forma: { longe: 1.85, casca0: 0.5, formaFolha: 0, pernaAlt: 0.3, fuste: 0.03, pernas: 6, ramos: 1300, tortuoso: 0.2, diam: 0.036, folha: 0.066, larguraFolha: 0.025, foliolos: 1, pares: 5, brotos: 5.2, broto: 0.2, cabinho: 0.05, frutoTronco: 620, fruto: 0.022 }, estacoes: { primavera: { tom: 1.15, flor: 0.15, fruto: 0.9 }, verao: { fruto: 0.3 }, outono: { tom: 0.95 }, inverno: { tom: 0.9, flor: 0.9 } } });
i("oliveira", { rasante: 0.07, brilho: 0.25, nome: "Oliveira", cientifico: "Olea europaea", altura: 3, copa: 2.6, grupo: "arvore", balanco: 0.18, casca: "fendida", corFolha: 0x465e4e, tras: [0.6, 0.65, 0.4], avesso: 0x8d9a86,
forma: { formaFolha: 0, fuste: 0.3, ramos: 950, tortuoso: 0.5, diam: 0.05, folha: 0.06, larguraFolha: 0.015, foliolos: 1, pares: 6, brotos: 3.6, broto: 0.24, abreFolha: 0.7, cabinho: 0.05 } });
i("reseda", { rasante: 0.07, brilho: 0.25, nome: "Resedá", cientifico: "Lagerstroemia indica", altura: 3.5, copa: 2.6, grupo: "arvore", balanco: 0.22, casca: "lisa", corFolha: 0x35591c, tras: [1, 1.05, 0.25], corFlor: 0xd94f8f, trasFlor: [0.7, 0.4, 0.55], florLisa: 1,
forma: { falhas: 0.14, longe: 1.15, pernaAlt: 0.28, formaFolha: 0, fuste: 0.05, pernas: 4, ramos: 850, tortuoso: 0.22, diam: 0.026, folha: 0.062, larguraFolha: 0.032, foliolos: 1, pares: 4, brotos: 4.6, broto: 0.2, panicula: 0.2, flor: 0.03, cachos: 0.34, cabinho: 0.05, formaCopa: "vaso" }, estacoes: { primavera: { folha: 0.85, tom: 1.2, flor: 0.1 }, verao: { flor: 1 }, outono: { folha: 0.75, cor: 0x8a4a1c, seca: 0.15, flor: 0.15 }, inverno: { folha: 0 } } });
i("pitangueira", { rasante: 0.07, brilho: 0.25, nome: "Pitangueira", cientifico: "Eugenia uniflora", altura: 3, copa: 2.5, grupo: "arvore", balanco: 0.18, casca: "lisa", corFolha: 0x2c5219, tras: [0.95, 1.05, 0.25], corFlor: 0xf3efe4, trasFlor: [0.4, 0.4, 0.3], florLisa: 1, corFruto: 0xc8190f,
forma: { pernaAlt: 0.2, formaFolha: 0, fuste: 0.03, pernas: 4, ramos: 1000, tortuoso: 0.3, diam: 0.026, folha: 0.05, larguraFolha: 0.026, foliolos: 1, pares: 5, brotos: 3.6, broto: 0.17, cabinho: 0.06, fruto: 0.018, frutos: 0.16 }, estacoes: { primavera: { tom: 1.2, fruto: 1 }, verao: { tom: 1, fruto: 0.25 }, outono: {}, inverno: { tom: 0.92 } } });
i("clusia", { nova: [2.1, 1.75, 0.7], velha: 0, nervSec: 0.04, novas: 0.16, nome: "Clúsia", cientifico: "Clusia fluminensis", altura: 1.6, copa: 1.3, grupo: "arbusto", balanco: 0.05, casca: "lisa", corFolha: 0x2b5420, tras: [0.35, 0.45, 0.12], brilho: 0.57, rasante: 0.3, rug: 0.3, nervuras: 9, nervForca: 0.16,
forma: { encara: 1.1, falhas: 0.1, formaFolha: 3, fuste: 0.02, pernas: 6, ramos: 190, tortuoso: 0.3, diam: 0.022, folha: 0.095, larguraFolha: 0.07, largoEm: 0.62, foliolos: 1, pares: 4, brotos: 3, broto: 0.1, abreFolha: 0.75, ergue: 0.3, cabinho: 0.05, caiFolha: 0.02, redonda: 1 } });
i("buxinho", { nervSec: 0.1, novas: 0.22, velha: 0, nome: "Buxinho", cientifico: "Buxus sempervirens", altura: 0.8, copa: 0.8, grupo: "arbusto", balanco: 0.008, casca: "fendida", corFolha: 0x24491a, tras: [0.5, 0.55, 0.14], brilho: 0.5, rasante: 0.25, rug: 0.32, nervForca: 0.2,
forma: { falhas: 0.06, longe: 2.6, fuste: 0.02, pernas: 5, ramos: 1400, tortuoso: 0.3, diam: 0.018, folha: 0.0185, larguraFolha: 0.0108, foliolos: 1, pares: 4, brotos: 6, broto: 0.05, formaCopa: "bola", casca0: 0.97, abreFolha: 0.6, redonda: 1, folga: 0.02, formaFolha: 1 } });
i("podocarpo", { nome: "Podocarpo", cientifico: "Podocarpus macrophyllus", altura: 2.2, copa: 0.8, grupo: "arbusto", balanco: 0.07, casca: "fendida", corFolha: 0x28501f, tras: [0.7, 0.8, 0.22], brilho: 0.34, rasante: 0.1, rug: 0.45, nervuras: 1, nervForca: 0.3,
forma: { fuste: 0.02, ramos: 1300, tortuoso: 0.15, diam: 0.02, folha: 0.085, larguraFolha: 0.0105, foliolos: 1, pares: 9, brotos: 4.5, broto: 0.1, formaCopa: "coluna", abreFolha: 0.75, cabinho: 0.02, caiFolha: 0.1, formaFolha: 0, folga: 0.05 } });
i("pingo-de-ouro", { rug: 0.42, rasante: 0.17, brilho: 0.38, novas: 0.35, nova: [1.3, 1.15, 0.7], dentro: [0.34, 0.62, 0.9], velha: 0, nome: "Pingo-de-ouro", cientifico: "Duranta erecta 'Gold Mound'", altura: 0.7, copa: 0.8, grupo: "arbusto", balanco: 0.015, casca: "lisa", corFolha: 0x6f8518, tras: [0.8, 0.85, 0.18], nervForca: 0.3,
forma: { fuste: 0.02, pernas: 6, ramos: 700, tortuoso: 0.3, diam: 0.02, folha: 0.032, larguraFolha: 0.016, foliolos: 1, pares: 4, brotos: 2, broto: 0.07, formaCopa: "bola", abreFolha: 0.55, folga: 0.03 } });
i("ixora", { nome: "Ixora", cientifico: "Ixora coccinea", altura: 0.9, copa: 0.9, grupo: "arbusto", balanco: 0.02, casca: "lisa", corFolha: 0x254a19, tras: [0.55, 0.65, 0.15], brilho: 0.38, rasante: 0.15, rug: 0.4, corFlor: 0xb32d14, trasFlor: [0.7, 0.3, 0.1], florLisa: 1,
forma: { longe: 1.2, fuste: 0.02, pernas: 7, ramos: 520, tortuoso: 0.25, diam: 0.02, folha: 0.055, larguraFolha: 0.027, foliolos: 1, pares: 4, brotos: 2, broto: 0.09, formaCopa: "bola", abreFolha: 0.6, umbela: 36, flor: 0.021, cachos: 0.3, folga: 0.04 }, estacoes: h({ primavera: 1, verao: 1, outono: 0.6, inverno: 0.3 }) });
i("murta", { nome: "Murta-de-cheiro", cientifico: "Murraya paniculata", altura: 1.6, copa: 1.3, grupo: "arbusto", balanco: 0.04, casca: "lisa", corFolha: 0x24491a, tras: [0.7, 0.8, 0.2], brilho: 0.26, rasante: 0.08, rug: 0.4, corFlor: 0xf6f5ee, trasFlor: [0.35, 0.4, 0.3], florLisa: 1,
forma: { longe: 1.5, fuste: 0.02, pernas: 6, ramos: 750, tortuoso: 0.28, diam: 0.022, folha: 0.034, larguraFolha: 0.018, foliolos: 5, abre: 1.35, penada: 1, brotos: 1.6, broto: 0.11, formaCopa: "bola", umbela: 6, flor: 0.02, cachos: 0.35, folga: 0.06, formaFolha: 0 }, estacoes: h({ primavera: 1, verao: 0.6, outono: 0.3 }) });
i("primavera", { rasante: 0.07, brilho: 0.25, nome: "Primavera", cientifico: "Bougainvillea glabra", altura: 2.4, copa: 2.6, grupo: "arbusto", balanco: 0.14, casca: "fendida", corFolha: 0x345a1d, tras: [1, 1.05, 0.25], corFlor: 0xa8146e, trasFlor: [0.9, 0.35, 0.75], florLisa: 1,
forma: { longe: 1.6, casca0: 0.6, fuste: 0.06, pernas: 5, ramos: 800, tortuoso: 0.45, diam: 0.028, folha: 0.05, larguraFolha: 0.03, foliolos: 1, pares: 3, brotos: 1.8, broto: 0.34, bractea: 3, flor: 0.034, cachos: 0.9, abreFolha: 0.9, formaCopa: "chorao" }, estacoes: { primavera: { flor: 1, folha: 0.75 }, verao: { flor: 0.5 }, outono: { flor: 0.55, folha: 0.9 }, inverno: { flor: 0.9, folha: 0.6 } } });
var j = {
"grama-esmeralda": { nome: "Grama-esmeralda", cientifico: "Zoysia japonica", altura: 0.035, largura: 0.0036, porM2: 20000, deita: 0.75, cor: 0x264f14, tras: [0.8, 0.9, 0.25],
estacoes: { primavera: { cor: 0x2c5814, palha: 0.05, cresce: 1.1 }, verao: { palha: 0.03, cresce: 1.25 }, outono: { cor: 0x344d18, palha: 0.1, cresce: 1 }, inverno: { cor: 0x3a4a1c, palha: 0.22, cresce: 0.85 } } },
"grama-sao-carlos": { nome: "Grama-são-carlos", cientifico: "Axonopus compressus", altura: 0.045, largura: 0.0085, porM2: 9500, deita: 1.05, cor: 0x2b5a14, tras: [0.8, 0.9, 0.22],
estacoes: { primavera: { palha: 0.03, cresce: 1.1 }, verao: { palha: 0.02, cresce: 1.25 }, outono: { cor: 0x315714, palha: 0.06, cresce: 1 }, inverno: { cor: 0x3d541c, palha: 0.14, cresce: 0.85 } } },
"grama-bermuda": { nome: "Grama-bermuda", cientifico: "Cynodon dactylon", altura: 0.022, largura: 0.0019, porM2: 36000, deita: 0.95, cor: 0x25521a, tras: [0.75, 0.85, 0.28],
estacoes: { primavera: { palha: 0.06, cresce: 1.1 }, verao: { palha: 0.03, cresce: 1.3 }, outono: { cor: 0x3a4e1f, palha: 0.15, cresce: 1 }, inverno: { cor: 0x59562c, palha: 0.45, cresce: 0.8 } } },
"grama-batatais": { nome: "Grama-batatais", cientifico: "Paspalum notatum", altura: 0.07, largura: 0.0055, porM2: 8000, deita: 0.9, cor: 0x38571d, tras: [0.9, 0.9, 0.28], seca: 0x6a4a2c,
estacoes: { primavera: { palha: 0.1, cresce: 1.1 }, verao: { palha: 0.06, cresce: 1.3 }, outono: { cor: 0x4a5a22, palha: 0.2, cresce: 1 }, inverno: { cor: 0x5e5c2c, palha: 0.42, cresce: 0.8 } } },
"grama-amendoim": { nome: "Grama-amendoim", cientifico: "Arachis repens", altura: 0.1, forracao: { tipo: "trevo", porM2: 2100, folha: 0.025, larg: 0.0155, flores: 0.06, flor: 0.022, haste: 0.0009 }, cor: 0x2c5a18, corLonge: 0x2c5616, tras: [0.5, 0.58, 0.16], corFlor: 0xf2b705, redonda: 1,
estacoes: { primavera: { flor: 1, cresce: 1.05 }, verao: { flor: 1, cresce: 1.15 }, outono: { flor: 0.4, cresce: 1 }, inverno: { cor: 0x3c5a20, flor: 0.1, cresce: 0.85 } } },
"trapoeraba-roxa": { nome: "Trapoeraba-roxa", cientifico: "Tradescantia pallida", altura: 0.2, forracao: { tipo: "haste", porM2: 330, folha: 0.1, larg: 0.024, flores: 0.25, flor: 0.022, haste: 0.003 }, cor: 0x2a1030, tras: [0.8, 0.3, 0.7], corFlor: 0xd68ab8, corHaste: 0x4d2444,
estacoes: { primavera: { flor: 1, cresce: 1.05 }, verao: { flor: 1, cresce: 1.1 }, outono: { flor: 0.6, cresce: 1 }, inverno: { flor: 0.2, cresce: 0.85 } } }
};
function k(w, x) {
var y = j[w], z = y.estacoes[x.estacao || "verao"], A = x.nivel || 0, B = 0.5, C = (x.altura || y.altura) * (x.corte ? 1 : z.cresce), D = x.comprimento || 4, E = x.largura || 4, F = [], G, H, I = 0, J = z.cor || y.cor;
for (G = 0; G < D / B; G++) for (H = 0; H < E / B; H++) F.push([(G + 0.5) * B - D / 2, (H + 0.5) * B - E / 2, (I++ * 7 % 4) * Math.PI / 2]);
function K(Q, R) { return { papel: "folha", gramado: 1, cor: Q, tras: R, balanco: 0, nervuras: 1, nervForca: 0, rug: 0.7, env: 0.7, brilho: 0.3, rasante: 0.05 }; }
var L = c.chao(B), M = [{ papel: "base", malha: L, repete: F, mat: { papel: "base", cor: J, seca: y.seca || 0x4a3b26, tras: [0.1, 0.1, 0.1], balanco: 0, rug: 1, env: 0.7, brilho: 0, rasante: 0 } }];
if (y.forracao) { var N = b.forracao(f(y.forracao, { lado: B, altura: C, florir: z.flor || 0, semente: 3 }), A), O = K(J, y.tras); O.nervuras = 5; O.nervForca = 0.35; O.redonda = y.redonda && !A; M[0].mat.cor = 0x2e3a1c;
[["folha", N.folha, O], ["raquis", N.raquis, { papel: "petala", cor: y.corHaste || 0x5a7038, tras: [0.2, 0.2, 0.1], balanco: 0, rug: 0.7 }], ["flor", N.flor, { papel: "petala", cor: y.corFlor, tras: [0.6, 0.5, 0.2], balanco: 0, rug: 0.6 }]].forEach(function (Q) { if (Q[1].f.length) { Q[2].balanco = 1; M.push({ papel: Q[0], malha: Q[1], repete: F, mat: Q[2] }); } }); return { id: w, nome: y.nome, altura: C, area: true, pecas: M }; }
if (A < 2) { var P = c.gramado(f(y, { lado: B, altura: C, palha: z.palha, semente: 3, porM2: y.porM2 * [1, 0.15][A], largura: y.largura * [1, 2.3][A], simples: A > 0 }));
M.push({ papel: "folha", malha: P.verde, repete: F, mat: K(J, y.tras) }); if (P.palha.f.length) M.push({ papel: "palha", malha: P.palha, repete: F, mat: f(K(y.corPalha || 0x6e6236, [0.9, 0.85, 0.4]), { verde: J, corteVerde: Math.round((0.6 - z.palha * 0.9) * 100) / 100 }) }); }
return { id: w, nome: y.nome, altura: C, area: true, pecas: M };
}
function l(w, x) { var y = (w >> 16 & 255) * x, z = (w >> 8 & 255) * x, A = (w & 255) * x; return Math.min(255, y | 0) << 16 | Math.min(255, z | 0) << 8 | Math.min(255, A | 0); }
function m(w, x) {
x = x || {}; if (j[w]) return k(w, x); var y = g[w]; if (!y) return null;
var z = y.estacoes[x.estacao || "verao"], A = x.altura || y.altura, B = A / y.altura, C = x.nivel || 0, D = y.forma, E = [], F = y.balanco, G = z.cor || l(y.corFolha, z.tom || 1), H, I;
function J(S, T, U) { if (T && T.f.length) E.push({ papel: S, malha: T, mat: U }); }
var K = y.grupo === "palmeira" || y.grupo === "touceira", L = y.grupo === "arvore" || y.grupo === "arbusto", M = D.larguraFolha || D.larguraPina || D.larg || 0.03;
function N(S, T) { return f({ papel: "folha", cor: S, tras: y.tras, balanco: F, nervuras: y.nervuras || (K ? 4 : 7), comprida: y.comprida == null ? K : y.comprida, relevo: Math.min(0.006, M * 0.022), nervSec: y.nervSec, rasgo: y.rasgo, novas: y.novas == null ? (L ? 0.14 : 0) : y.novas, nova: y.nova || [1.55, 1.38, 0.8], dentro: y.dentro || (L ? [0.62, 0.7, 0.72] : [0.75, 0.8, 0.8]), nervForca: y.nervForca, rug: y.rug || 0.62, env: 0.7, brilho: y.brilho, rasante: y.rasante, borda: y.borda, velha: y.velha !== 0 && y.grupo !== "folhona" && y.grupo !== "roseta", redonda: D.redonda && !C && D.formaFolha === 2 }, T); }
var O = { papel: y.florLisa ? "petala" : "flor", cor: y.corFlor, tras: y.trasFlor, balanco: F, rug: 0.6 }, P = { papel: "casca", casca: y.casca || "fibra", cor: y.corCasca, balanco: F };
if (d && d.tem(w)) {
P.balanco = O.balanco = F = y.balanco * B;
[["tronco", 1, P], ["folha", z.folha == null ? 1 : z.folha, N(G, { qtSeca: z.seca || 0, seca: y.corSeca })], ["flor", z.flor, O], ["fruto", z.fruto, { papel: "petala", cor: y.corFruto, tras: [0.1, 0.1, 0.1], balanco: F, rug: 0.3, brilho: 1, rasante: 0.5 }]].forEach(function (S) { if (S[1]) J(S[0], d.leve(w, S[0], { altura: A, semente: x.semente, densidade: S[1] }), S[2]); });
} else if (y.grupo === "arvore" || y.grupo === "arbusto") {
P.balanco = O.balanco = F = y.balanco * B; P.ramo = 1;
H = f(D, { altura: A, copa: x.copa || y.copa * B, fuste: D.fuste * A, tronco: D.diam * A, semente: x.semente || 7 });
J("tronco", c.malha(f(H, { parte: "tronco" }), C), P);
var Q = z.folha == null ? 1 : z.folha; if (Q) J("folha", c.malha(f(H, { parte: "folha", densidade: Q }), C), N(G, { qtSeca: z.seca || 0, seca: y.corSeca }));
if (z.flor) J("flor", c.malha(f(H, { parte: "flor", densidade: z.flor }), C), O);
if (z.fruto) J("fruto", c.malha(f(H, { parte: "fruto", densidade: z.fruto }), C), { papel: "petala", cor: y.corFruto, tras: [0.1, 0.1, 0.1], balanco: F, rug: 0.3, brilho: 1, rasante: 0.5 });
} else if (y.grupo === "palmeira") {
var R = Math.min(1.1, Math.pow(B, 0.45)); H = f(D, { semente: x.semente || 7, altura: A * D.tronco, comp: D.compFixo * R, pina: (D.pina || 0) * R, diam: D.diam * Math.min(1.2, Math.pow(B, 0.6)), diamPalmito: (D.diamPalmito || 0) * Math.pow(B, 0.5), palmito: (D.palmito || 0) * R });
I = b.palmeira(H, C); J("tronco", I.tronco, P); J("palmito", I.palmito, { papel: "petala", cor: l(y.corPalmito, 0.72), tras: [0.15, 0.2, 0.05], balanco: F, rug: 0.45, brilho: 0.8, rasante: 0.3 });
J("raquis", I.raquis, { papel: "petala", cor: l(y.corRaquis, 0.66), tras: [0.2, 0.2, 0.1], balanco: F, rug: 0.7, env: 0.6 }); J("folha", I.folha, N(G)); J("seca", I.seca, N(0x8a7146, { tras: [0.6, 0.5, 0.3] }));
} else {
H = f(D, { semente: x.semente || 7, florir: z.flor || 0 }); ["comp", "larg", "raio", "caule", "hasteFlor", "pe", "sobe", "diam", "passo", "diamPec"].forEach(function (S) { if (H[S]) H[S] *= S === "larg" ? Math.pow(B, 0.6) : B; }); H.altura = A;
I = b.roseta(H, C); J("tronco", I.tronco, P); J("raquis", I.raquis, { papel: "petala", cor: l(y.corRaquis, 0.66), tras: [0.25, 0.3, 0.1], balanco: F, rug: 0.5 }); J("folha", I.folha, N(G, { qtSeca: z.seca || 0, seca: 0xa08a50 })); J("flor", I.flor, O); J("flor2", I.flor2, f(O, { cor: y.corFlor2 }));
}
return { id: w, nome: y.nome, altura: A, pecas: E };
}
function n(w) { var x = g[w], y = [], z = {}; if (!x) return j[w] ? ["folha"] : []; e.forEach(function (A) { m(w, { nivel: 2, estacao: A }).pecas.forEach(function (B) { if (!z[B.papel]) { z[B.papel] = A; y.push({ papel: B.papel, estacao: A }); } }); }); return y; }
var o = {
"tronco folha flor": "ipe-amarelo reseda ixora murta primavera estrelitzia lirio-da-paz moreia capim-do-texas",
"tronco folha": "areca-bambu palmeira-imperial rabo-de-raposa fenix cica palmeira-azul palmeira-rafia jeriva palmeira-leque agave-dragao oliveira clusia buxinho podocarpo pingo-de-ouro guaimbe ravenala cordeline",
"folha": "dianela",
"tronco folha fruto": "pitangueira",
"tronco folha flor fruto": "jabuticabeira"
};
function p(w) { if (!g[w]) return j[w] ? ["folha"] : []; for (var x in o) if ((" " + o[x] + " ").indexOf(" " + w + " ") >= 0) return x.split(" ").map(function (y) { return { papel: y, estacao: "primavera" }; }); return n(w); }
var q = {}, r = [];
function s(w, x) { x = x || {}; var y = [w, x.nivel || 0, x.estacao || "verao", x.altura || 0, x.copa || 0, x.semente || 7].join("|"); if (!q[y]) { q[y] = m(w, x); r.push(y); if (r.length > 40) delete q[r.shift()]; } return q[y]; }
var t = ["jabuticabeira", "ipe-amarelo", "oliveira", "reseda", "pitangueira", "primavera", "clusia", "podocarpo", "murta", "ixora", "buxinho", "pingo-de-ouro",
"areca-bambu", "palmeira-imperial", "jeriva", "rabo-de-raposa", "fenix", "cica", "palmeira-leque", "palmeira-azul", "palmeira-rafia",
"lirio-da-paz", "cordeline", "agave-dragao", "estrelitzia", "ravenala", "guaimbe", "moreia", "dianela", "capim-do-texas",
"grama-esmeralda", "grama-sao-carlos", "grama-bermuda", "grama-batatais", "grama-amendoim", "trapoeraba-roxa"];
function u(w) { return v.LIBERADAS.indexOf(w) >= 0; }
var v = { VERSAO: 1, LIBERADAS: t, liberada: u, papeis: p, contaPapeis: n, pronta: s, ESPECIES: g, GRAMAS: j, ESTACOES: e, montar: m };
a.PlantaEspecies = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : this);
