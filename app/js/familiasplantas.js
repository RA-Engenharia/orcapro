/*RA:9c4dbdbfd0a9db01aa7734e0f3528810:f64888e507157b982b0e98fc01fdf625*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require("./" + A); } catch (B) { return null; } } return null; }
var c = b("PlantaEspecies", "plantaespecies.js"), d = b("PlantaTroca", "plantatroca.js"), e = b("FamiliasRA", "familiasra.js"); if (!c) return;
var f = { tronco: "Tronco e galhos", palmito: "Palmito", raquis: "Hastes", folha: "Folhas", seca: "Folhas secas", flor: "Flores", flor2: "Miolo das flores", fruto: "Frutos" }, g = { tronco: "tronco", palmito: "tronco", raquis: "galho", folha: "folha", seca: "folha", flor: "flor", flor2: "flor", fruto: "fruto" };
var h = { tronco: "casca de arvore", palmito: "folha verde clara", raquis: "folha verde clara", folha: "folha verde", seca: "palha natural", flor: "flor amarela", flor2: "flor branca", fruto: "flor rosa" }, i = { tronco: "#8a6a4a", palmito: "#8fae5a", raquis: "#a3b86a", folha: "#3f8f3f", seca: "#b59a5a", flor: "#e0b020", flor2: "#f0e8c0", fruto: "#b03030" };
var j = "Embrapa, Espécies Arbóreas Brasileiras, ipê-amarelo (alice.cnptia.embrapa.br, doc 1140793)";
var k = { "ipe-amarelo": j, "palmeira-imperial": "levantamento em condomínio de Parauapebas (static.even3.com/anais/1030345.pdf)", "jeriva": "levantamento de Santos (dspace.unisa.br): a mais frequente, 12,7 %", "palmeira-leque": "levantamento de Santos (dspace.unisa.br)", "reseda": "praças de Goiás (repositorio.ifgoiano.edu.br)", "murta": "Correio Braziliense, 21/12/2026", "pitangueira": "Correio Braziliense, 18/03/2026", "palmeira-rafia": "SíndicoNet", "lirio-da-paz": "SíndicoNet", "cordeline": "condomínio Alphaville Terras 3 (repositorio.ufc.br/riufc/61577)", "trapoeraba-roxa": "condomínio Alphaville Terras 3 (repositorio.ufc.br/riufc/61577)", "dianela": "condomínio Alphaville Terras 3 (repositorio.ufc.br/riufc/61577)", "grama-esmeralda": "SciELO, Ornamental Horticulture: 74 % da produção (dados de 2010)", "grama-sao-carlos": "SciELO, Ornamental Horticulture: 24 % da produção (dados de 2010)", "grama-bermuda": "SciELO, Ornamental Horticulture: 1,2 % da produção (dados de 2010)" };
var l = { "lirio-da-paz": "Planta tóxica se ingerida (condominiosc.com.br, 08/07/2026): evitar perto de criança e animal.", "cica": "Planta tóxica se ingerida (condominiosc.com.br, 08/07/2026): evitar perto de criança e animal.", "capim-do-texas": "Tratado como invasor no banco mundial da IUCN (iucngisd.org, sc=309); regra no Brasil a conferir." };
var m = { "ipe-amarelo": { primavera: { folha: "brota de novo no fim da florada", flor: "fim da florada", cor: "verde-claro", meses: [9, 10, 11], fonte: j + " (floração em MG: agosto a novembro)" }, inverno: { folha: "sem folha durante a florada", flor: "florada em galho nu", cor: "amarelo-ouro", meses: [8, 9], fonte: j + " (floração em SP: agosto e setembro)" } } };
var n = "primavera, verao, outono, inverno ou projeto (segue a estação escolhida no 3D)";
function o(z) { return Math.round(z * 100) / 100; }
function p(z, A, B, C, D) { return { nome: z, tipoDado: A, escopo: "instancia", valor: B, grupo: C, descricao: D }; }
function q(z) { var A = z.forma; return z.copa || (z.grupo === "palmeira" ? A.compFixo * 1.8 + (A.touceira || 0) : A.comp * 1.5 + (A.raio || 0)); }
function r(z, A, B) { return { id: "ra-planta-" + z, nome: A.nome + " (" + A.cientifico + ")", categoria: "paisagismo", hospedagem: "livre", disciplina: "mobiliario", previa: "modelador", descricao: "", parametros: [], tipos: [], solidos: [], quantitativo: { unidade: B === "area" ? "m2" : "un", quantidade: B === "area" ? "Comprimento * Largura" : "1", codigo: "", fonte: "", descricao: A.nome + " (orçar à parte)" },
padrao: { versao: 2, tipo: "planta", identidade: { generica: true, referencia: A.cientifico }, revisao: { numero: 1, data: "2027-01-01", mudou: "Primeira versão" }, medidas: {}, encaixes: "nenhum", movimento: "nenhum", montagem: [], materiais: [], textura: [], orcamento: { situacao: "pendente", obs: "muda sem código de orçamento conferido" }, documentos: {}, fontes: [{ titulo: k[z] || "iNaturalist, fotos da espécie (só referência visual)", uso: "escolha da espécie e proporção" }] } }; }
function s(z) {
var A = c.ESPECIES[z], B = r(z, A, "peca"), C = A.altura, D = q(A), E = B.padrao, F = c.papeis(z), G = {};
B.descricao = A.nome + ", " + A.cientifico + ". Folha, flor, casca e vento no 3D; a estação muda a planta. Porte usual de jardim, a conferir na muda comprada." + (l[z] ? " " + l[z] : "") + " Origem: no piso, no centro da base.";
B.parametros = [p("Altura", "comprimento", C, "Dimensões", "Do piso ao alto da planta. Muda a idade: a pequena é mais nova, não só menor"), p("Estacao", "texto", "projeto", "Construção", n), p("Semente", "inteiro", 7, "Construção", "Outro número, outra planta da mesma espécie")];
B.tipos = [{ id: "adulta", nome: "Porte usual, " + String(C).replace(".", ",") + " m", valores: {} }, { id: "muda", nome: "Muda, " + String(o(C * 0.55)).replace(".", ",") + " m", valores: { Altura: o(C * 0.55) } }, { id: "grande", nome: "Grande, " + String(o(C * 1.3)).replace(".", ",") + " m", valores: { Altura: o(C * 1.3) } }];
F.forEach(function (J) { B.solidos.push({ id: J.papel, nome: f[J.papel], forma: "receita", op: "planta", especie: z, parte: J.papel, altura: "Altura", estacao: "@Estacao", semente: "Semente", material: h[J.papel] }); E.montagem.push({ id: J.papel, nome: f[J.papel], solidos: [J.papel], fixa: "cresce junto com a planta", corTecnica: i[J.papel] }); (G[g[J.papel]] = G[g[J.papel]] || []).push(J.papel); E.materiais.push({ uso: f[J.papel] }); });
B.copaPlanta = { raio: "Altura * " + o(D / 2 / C), estilo: A.grupo === "palmeira" ? "palmeira" : A.grupo === "arvore" ? "arvore" : "arbusto" };
E.medidas.Altura = { origem: "estimada", fonte: "porte de jardim lido em foto; conferir na muda comprada", min: o(C * 0.4), max: o(C * 1.6) };
E.textura = F.filter(function (J) { return J.papel === "tronco"; }).map(function () { return { solido: "tronco", sentido: "livre", motivo: "a casca acompanha cada galho" }; });
E.planta = { aplicacao: "peca", partes: Object.keys(G).map(function (J) { return { papel: J, solidos: G[J] }; }), porte: "Altura", estacao: "Estacao", estacoes: m[z] || {} };
E.faces = [{ id: "frente", nome: "Frente", funcao: "vista", solido: "folha", dir: { x: 0, y: 0, z: 1 } }];
var H = o(D / 2 / C), I = "estimado pela copa do desenho"; E.espacos = [{ id: "copa", nome: "Copa", uso: "uso", caixa: { x0: "-Altura * " + H, x1: "Altura * " + H, y0: "0", y1: "Altura", z0: "-Altura * " + H, z1: "Altura * " + H }, fonte: I }, { id: "raiz", nome: "Raiz", uso: "uso", caixa: { x0: "-Altura * " + o(H * 0.6), x1: "Altura * " + o(H * 0.6), y0: "-Altura * 0.2", y1: "0", z0: "-Altura * " + o(H * 0.6), z1: "Altura * " + o(H * 0.6) }, fonte: "estimado como 60 % da copa; conferir com o paisagista" }];
return B;
}
function t(z) {
var A = c.GRAMAS[z], B = r(z, A, "area"), C = B.padrao, D = A.altura;
B.descricao = A.nome + ", " + A.cientifico + ", por área. As folhas aparecem de perto no 3D; a estação muda cor e altura. Para piso em outro formato, use o acabamento de mesmo nome. Origem: no piso, no centro da área.";
B.parametros = [p("Comprimento", "comprimento", 4, "Dimensões", "Ao longo de X"), p("Largura", "comprimento", 3, "Dimensões", "Ao longo de Z"), p("Altura", "comprimento", D, "Dimensões", "Altura da folha (o corte)"), p("Estacao", "texto", "projeto", "Construção", n)];
B.tipos = [{ id: "a43", nome: "4 × 3 m", valores: {} }, { id: "a11", nome: "1 × 1 m", valores: { Comprimento: 1, Largura: 1 } }, { id: "a105", nome: "10 × 5 m", valores: { Comprimento: 10, Largura: 5 } }];
B.solidos = [{ id: "folha", nome: "Gramado", forma: "receita", op: "planta", especie: z, parte: "folha", comprimento: "Comprimento", largura: "Largura", altura: "Altura", estacao: "@Estacao", material: z === "grama-amendoim" ? "grama amendoim" : "grama esmeralda" }];
C.montagem = [{ id: "gramado", nome: "Gramado", solidos: ["folha"], fixa: "plantado no solo", corTecnica: i.folha }]; C.materiais = [{ uso: "Gramado" }]; C.textura = [{ solido: "folha", sentido: "livre", motivo: "folha em todas as direções" }];
C.medidas = { Comprimento: { origem: "usual", fonte: "medida do canteiro", min: 0.3, max: 60 }, Largura: { origem: "usual", fonte: "medida do canteiro", min: 0.3, max: 60 }, Altura: { origem: "estimada", fonte: "altura de corte estimada; conferir com o jardineiro", min: o(Math.max(0.01, D * 0.5)), max: o(D * 4) } };
C.faces = [{ id: "cima", nome: "Por cima", funcao: "vista", solido: "folha", dir: { x: 0, y: 1, z: 0 } }];
C.planta = { aplicacao: "area", cobertura: { material: A.nome, folhaModelo: "folha" }, porte: "Altura", estacao: "Estacao", estacoes: {} }; B.copaPlanta = null; B.faixaPlanta = { larg: "Comprimento", prof: "Largura" };
return B;
}
var u = Object.keys(c.ESPECIES).map(s).concat(Object.keys(c.GRAMAS).map(t));
if (e && e.registrar) e.registrar(u.filter(function (z) { return c.liberada(z.id.slice(10)); }));
var v = b("BimAcabVis", "bimacabvis.js"), w = [
{ id: "ac-grama-esmeralda", rotulo: "Grama-esmeralda (folhas)", grupo: "piso", cor: "#56803a", slug: "", rug: 0.95, met: 0, gramado: "grama-esmeralda" },
{ id: "ac-grama-sao-carlos", rotulo: "Grama-são-carlos (folhas)", grupo: "piso", cor: "#5b8c3a", slug: "", rug: 0.95, met: 0, gramado: "grama-sao-carlos" },
{ id: "ac-grama-bermuda", rotulo: "Grama-bermuda (folhas)", grupo: "piso", cor: "#517a3e", slug: "", rug: 0.95, met: 0, gramado: "grama-bermuda" },
{ id: "ac-grama-batatais", rotulo: "Grama-batatais (folhas)", grupo: "piso", cor: "#6c8444", slug: "", rug: 0.95, met: 0, gramado: "grama-batatais" },
{ id: "ac-grama-amendoim", rotulo: "Grama-amendoim (folhas)", grupo: "piso", cor: "#4c7a2a", slug: "", rug: 0.95, met: 0, gramado: "grama-amendoim" },
{ id: "ac-trapoeraba-roxa", rotulo: "Trapoeraba-roxa (folhas)", grupo: "piso", cor: "#5a3560", slug: "", rug: 0.95, met: 0, gramado: "trapoeraba-roxa" }
];
if (v && v.registrar) v.registrar(w.filter(function (z) { return c.liberada(z.gramado); }));
if (e && e.aposentar && d) { var x = {}; Object.keys(d.MAPA).forEach(function (z) { if (d.nova(z)) x[z] = d.nova(z); }); e.aposentar(x); }
var y = { VERSAO: 1, lista: function () { return u; } };
a.FamiliasPlantas = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
