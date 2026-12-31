/*RA:ef8481059c14c73e2e39aeec8a2d4ad0:9e9319eb96759db545d366b36cc8b8e7*/
(function (a) {
"use strict";
function b(w) { return w && w.length ? w : []; }
var c = [
["3", "unir-geometria desunir-geometria juntas-parede alternar-uniao escala criar-similar combinar wf-quadro pintar-face dividir-face remover-pintura"],
["3", "home orbita voo mesa travar-vista foco-categorias cotas-ocultar estilo ceu materiais ultra ortogonal grade contorno-linhas caixa-corte planta corte area angulo"],
["3", "explodir explodir-montar cotas-vivas explodir-geral explodir-paineis explodir-niveis explodir-coberturas"],
["3", "conc-ocultar conc-sim-def conc-sim-diag conc-sim-util conc-sim-laje conc-sim-limpar met-vista-portico peso-coletar inf-via-eixo-ver p11-entorno-ver"],
["PCE", "vista-recortar vista-regiao"],
["3PCED", "vista-ocultos"],
["3P", "piso furo-laje abertura-parede eixo escada escada-u rampa guarda-corpo fundacao forro rodape rodape-acab"],
["3P", "fx-colar deslocamento espelhar mover-preciso copiar girar dividir-elemento matriz fixar desafixar"],
["3P", "ambiente separador-ambiente aplicar-ambiente telhado-borda telhado-unir cob-descida editar-contorno anotacao"],
["3P", "met-pilar met-viga met-diagonal met-terca met-chapa-cliques met-andaime met-andaime-contorno met-andaime-multi"],
["3P", "componentes aparelho acessorio-tubo linha-ref hid-perfil ele-perfil eletroduto eletrocalha extrusao revolucao varredura unir subtrair empurrar"],
["3P", "p11-topo p11-subregiao p11-rotular p11-plataforma p11-divisa p11-comp p11-cerca p11-eixo vaga-estacionamento"],
["3PCE", "parede porta janela pilar viga trelica cobertura tubo dispositivo-eletrico luminaria-mep quadro-eletrico alinhar aparar-canto aparar-varios"],
["3PCED", "medir fx-medir-longo vg-vista cotar-vista cota-continua cota-coordenada p7-cota-alinhada p7-cota-linear p7-cota-angular p7-cota-radial p7-cota-diametro p7-cota-arco p7-cota-elevacao p7-nivel-cota p7-cota-inclinacao"],
["3PCED", "p7-texto p7-simbolo p7-nota-chave p7-linha-detalhe p7-regiao p7-mascara p7-componente p7-nuvem p7-legenda identificar-categoria identificar-todos"],
["3PCED", "fechar-cantos elevar apoiar criar-grupo editar-grupo desagrupar colar-niveis fx-colar-alinhado fx-caixa-selecao fx-ocultar fx-isolar fx-restaurar-temp"],
["3PCED", "componente acervo modelar-ia plano-trabalho esq-auto-sel esq-auto-todos esq-auto-acess gerar-ambientes identificador-ambiente esquema-cores demolir ambientes-3d"],
["3PCED", "telhado-auto telhado-ambientes telhado-param ajustar-tudo-paredes conc-sugerir conc-pre-auto conc-pre-macica conc-pre-trelicada conc-pre-refazer"],
["3PCED", "met-chapa met-perfil met-enrijecedor met-vigas-pilares met-mecanica met-dobrada met-plano met-grade-eixos met-cotas-eixos met-niveis-3d met-parafusos-ver"],
["3PCED", "met-lig-inteligente met-lig-lote met-placa-base met-chapa-ext met-cant-dupla met-emenda met-clip met-contravento met-no met-apagar-lig met-galpao-portico"],
["3PCED", "icar-equipamento icar-posicao icar-pontos icar-simular peso-pecas peso-tipo marc-inserir marc-pergolado marc-deck marc-tesoura"],
["3PCED", "conexao hid-parede hid-cad-tubo tracar-auto tracar-ambiente tracar-projeto tracar-zero hid-apagar-tracado hid-ligar-pontas loucas-presas montar-barrilete hid-equipar-sel hid-equipar-todos cota cota-iguais cota-todas cota-numerar cota-limpar desconexoes"],
["3PCED", "ele-m-caixa ele-m-aparelhos ele-projeto ele-ramal ele-auto-sel ele-auto-todos ele-ilum ele-circ ele-fiacao mob-auto-sel mob-auto-todos mob-auto-refazer mob-auto-acess"],
["3PCED", "marm-ambiente marm-banho marm-cozinha p11-dxf p11-csv p11-entorno p11-cerca-divisa p11-cercas cotar-selecao cota-furacao"],
["PCED", "fx-sobrepor fx-filtros fx-linhas-finas duplicar-vista"],
["3PCED", "fx-linhas-ocultas-exibir fx-linhas-ocultas-remover"],
["PCE", "chamada-detalhe chamada-circular"],
["3PCED", "hid-detalhe detalhe-area"],
["3PCED", "hid-vista-calculo"],
["3PCEDF", "zoom-janela zoom-anterior"],
["F", "folha-linha folha-retangulo folha-circulo folha-imagem folha-norte folha-escala folha-nuvem folha-polilinha folha-arco folha-elipse folha-poligono folha-seta folha-hachura folha-cota-linear folha-cota-alinhada folha-cota-cadeia folha-chamada folha-tabela folha-tab-tubos folha-tab-conexoes folha-tab-acessorios folha-tab-modelo folha-biblioteca folha-salvar-bloco folha-legenda folha-notas folha-formato folha-png folha-renumerar folha-ed-vistas-x folha-ed-vistas-y folha-ed-girar folha-ed-espelhar folha-ed-repetir folha-ed-alinhar folha-ed-distribuir folha-ed-agrupar folha-ed-desagrupar folha-ed-travar folha-ed-soltar folha-ed-frente folha-ed-tras duplicar-folha excluir-folha"]
];
var d = [
["paredesBloco", "Não há parede de bloco no modelo. Escolha um tipo de parede de bloco em Arquitetura › Parede, ou troque o tipo de uma parede em Propriedades.",
"conferir-modulacao paginar-alvenaria elevacoes graute alv-estrutural alvenaria-assentada alv-ver alv-vergas alv-cinta alv-caderno"],
["paredesBlocok", "Não há parede Blocok no modelo. Escolha um tipo de parede Blocok em Arquitetura › Parede, ou troque o tipo de uma parede em Propriedades.",
"blocok blocok-exec blocok-pecas blocok-docs"],
["paredesWoodFrame", "Não há parede de Wood Frame no modelo. Escolha um tipo Wood Frame em Arquitetura › Parede, ou troque o tipo de uma parede em Propriedades.",
"wf-quadro wf-aplicar wf-memorial wf-pranchas wf-pranchas-dxf"],
["paredes", "Não há parede no modelo. Lance as paredes em Arquitetura › Parede.",
"conc-sugerir conc-pre-auto conc-pre-macica conc-pre-trelicada conc-pre-refazer cotas-automaticas"],
["umaPecaSel", "Selecione antes o trecho do meio (ou um joelho dele) entre dois tubos.", "hid-religar"],
["duasPecasSel", "Selecione antes duas peças do mesmo traçado (Ctrl+clique soma).", "hid-apagar-caminho"],
["pecaLigavelSel", "Selecione antes as peças a ligar (aparelhos ou equipamentos; Ctrl+clique soma).", "hid-ligar-selecao"],
["conexaoSel", "Selecione antes a conexão do esgoto, ou arraste uma janela em volta dos tubos e conexões.", "hid-trocar-caixa"],
["tuboDeitado", "Selecione antes um tubo deitado (clique nele no 3D ou na planta).", "hid-desvio45"],
["paredeOuModelo", "Não há parede no modelo. Lance as paredes em Arquitetura › Parede ou abra um modelo IFC.", "hid-parede"],
["ambientes", "Não há ambiente no modelo. Crie os ambientes em Arquitetura › Ambientes.",
"esq-auto-sel esq-auto-todos esq-auto-acess mob-auto-sel mob-auto-todos mob-auto-refazer mob-auto-acess ele-auto-sel hid-equipar-sel"],
["telhados", "Não há telhado no modelo. Lance um telhado na aba Cobertura.",
"cob-platibanda cob-calha cob-pluvial cob-estr-auto cob-estr-aco cob-estr-madeira cob-estr-verificar mad-calc-calcular " +
"mad-cob-calc mad-cob-ver mad-cob-saidas mad-cob-modulo mad-cob-migrar mad-cob-manter mad-cob-limpar mad-cob-aparente mad-cob-oculta " +
"mad-cob-ap-auto mad-cob-ap-laje mad-cob-ap-paredes mad-cob-ap-pilares mad-cob-fech-fechado mad-cob-fech-aberto mad-cob-tes-auto mad-cob-tes-pratt mad-cob-tes-howe mad-cob-tes-fink"],
["calhas", "Não há calha no modelo. Lance uma calha na aba Cobertura antes.", "cob-calha-calc"],
["forros", "Não há forro no modelo. Lance um em Acabamentos › Forro.", "cob-sanca cob-forro-estrutura cob-luminarias"],
["cobertura", "Não há telhado nem forro no modelo.", "cob-quant"],
["concEstrutura", "Não há estrutura lançada. Use Estrutura › Sugerir estrutura antes.", "conc-calcular"],
["concPrelancada", "Não há peça pré-lançada. Use o Pré-lançar estrutura antes.", "conc-quant"],
["concCalculado", "Rode o Calcular estrutura antes: esta saída usa o último cálculo.",
"conc-memorial conc-pranchas conc-sim-def conc-sim-diag conc-sim-util conc-sim-laje"],
["aco", "Não há peça de aço no modelo. Lance as peças na aba Metálica.",
"met-numerar met-desenho met-pintura met-relacao met-listas met-pacote met-etiquetas met-orcfab met-dstv"],
["acoPerfil", "Não há perfil de aço no modelo. Lance as peças na aba Metálica.", "met-corte"],
["acoChapa", "Não há chapa de aço no modelo.", "met-nesting met-dxf"],
["acoDobrada", "Não há chapa dobrada no modelo. Crie em Metálica › Chapa dobrada antes.", "met-planif"],
["acoMetal", "Não há peça de aço da aba Metálica no modelo.", "met-lista-montagem"],
["portico", "As pranchas executivas saem de um pórtico da biblioteca (Metálica › Pórticos). Este modelo não tem nenhum.", "met-executivo"],
["marcenaria", "Nenhum módulo de marcenaria no modelo. Use Marcenaria › Inserir módulo.", "marc-editar marc-explodir marc-etiquetas"],
["madeiraMarcenaria", "Nenhum módulo nem peça de madeira no modelo. Use Marcenaria › Inserir módulo, Pergolado, Deck ou Tesoura.",
"marc-plano marc-planilha marc-cortecloud marc-csv marc-dxf marc-ferragens marc-serradas"],
["marmore", "Nenhuma bancada de pedra no modelo. Use Bancada de banheiro ou Bancada de cozinha.", "marm-executivo marm-orcamento"],
["circuitos", "Rode \"Circuitos e quadro\" antes: as pranchas leem o projeto gravado no quadro.", "ele-circ-pdf ele-circ-dxf"]
];
var e = [["3PCED", /^(tel-mod-|cob-tt-|met-pronta-|met-ac-(?!verificar$)|met-tq-(?!calcular$))/]];
function f(w) {
if (g[w]) return g[w];
for (var x = 0; x < e.length; x++) if (e[x][1].test(w)) return e[x][0];
return "";
}
var g = {}, h = {}, i = {};
c.forEach(function (w) { w[1].split(" ").forEach(function (x) { if (x) g[x] = w[0]; }); });
d.forEach(function (w) {
i[w[0]] = w[1];
w[2].split(" ").forEach(function (x) { if (x) h[x] = w[0]; });
});
var j = { "3d": "3", planta: "P", detalhe: "P", corte: "C", elevacao: "E", desenho: "D", folha: "F", tabela: "T", delim: "R" };
function k(w, x) {
var y = String(w == null ? "" : w);
if (!y) return "";
if (/^fl-/.test(y)) return "folha";
if (/^dl-/.test(y)) return "delim";
if (/^d2t-/.test(y)) return "tabela";
if (/^d2p-/.test(y)) return "planta";
if (/^d2c-/.test(y)) return "corte";
if (/^d2e-/.test(y)) return "elevacao";
if (/^d2v-/.test(y)) {
if (!x) return "";
if (x.tipo === "desenho") return "desenho";
if (x.tipo === "corte") return (x.p6 === "elevacao" || x.p6base === "elevacao") ? "elevacao" : "corte";
return x.p6 === "chamada" ? "detalhe" : "planta";
}
return "3d";
}
var l = {
"3d": "Não funciona no 3D.", planta: "Não funciona na planta.", detalhe: "Não funciona na vista de detalhe.", corte: "Não funciona no corte.",
elevacao: "Não funciona na elevação.", desenho: "Não funciona na vista de desenho.", folha: "Você está numa prancha.", tabela: "Você está numa tabela.",
delim: "Você está delimitando um revestimento."
};
var m = {
piso: "O contorno da laje se desenha de cima.", "furo-laje": "O furo é um contorno na laje, visto de cima.",
eixo: "O eixo é uma linha de referência vista de cima.", escada: "A escada nasce do 1º degrau e da direção da subida, vistos de cima.",
"escada-u": "A escada nasce do 1º degrau e da direção da subida, vistos de cima.", rampa: "A rampa nasce do pé e da direção da subida, vistos de cima.",
"guarda-corpo": "O guarda-corpo segue um caminho visto de cima.", fundacao: "A fundação se posiciona pelos eixos e pelo pilar, de cima.",
forro: "O contorno do forro se desenha de cima."
};
function n(w, x, y) {
var z = f(w), A = x.vista;
if (!z || !A || !j[A]) return "";
if (z.indexOf(j[A]) >= 0) return "";
if (x.ladoALado && z.indexOf("3") >= 0) return "";
if (A === "delim") return l[A] + " Conclua ou cancele para usar " + (y || "esta ferramenta") + ".";
if (z === "F") return "Abra uma folha para usar esta ferramenta.";
if (z === "3") return (A === "folha" || A === "tabela" ? l[A] + " " : "") + "Só funciona no 3D. Abra a vista 3D.";
var B = l[A], C = " para usar " + (y || "esta ferramenta") + ".";
if (z.indexOf("3") < 0) return B + " Abra uma planta" + (z.indexOf("C") >= 0 ? ", um corte ou uma elevação" : " ou um corte") + C;
if ((A === "corte" || A === "elevacao") && m[w]) B += " " + m[w];
return B + " Abra a planta ou o 3D" + C;
}
function o(w, x) {
if (!x || x.vista === "delim" || !n(w, x)) return "";
var y = f(w);
if (y.indexOf("P") >= 0) return "planta";
return y.indexOf("3") >= 0 ? "3d" : "";
}
var p = {};
"parede porta janela pilar viga trelica piso furo-laje eixo escada escada-u rampa guarda-corpo fundacao".split(" ").forEach(function (w) { p[w] = 1; });
function q(w, x, y) {
if (!x) return "";
var z = n(w, x, y);
if (z) return z;
var A = h[w];
if (A && (x[A] === false || x[A] === 0)) return i[A];
return "";
}
function r(w) {
var x = w && w.tipoParede; if (!x) return false;
if (/^blk-/.test(String(x.id || ""))) return true;
return b(x.camadas).some(function (y) { return y && y.face === "nucleo" && /^blocok_/.test(String(y.id || "")); });
}
function s(w) { return (w.tipo === "viga" || w.tipo === "pilar") && !!w.perfil && (w.material === "aco" || /^(I|U|L|tubo-ret|tubo-circ)$/.test(w.perfil.forma)); }
function t(w, x) {
if (!w) return {};
x = x || {};
var y = { paredes: false, paredesBlocok: false, concEstrutura: false, concPrelancada: false, aco: false, acoPerfil: false, acoChapa: false,
acoDobrada: false, acoMetal: false, portico: false, circuitos: false, marcenaria: false };
if (x.familiaDe) y.paredesBloco = false;
if (x.ehWf) y.paredesWoodFrame = false;
if (x.ehMarmoraria) y.marmore = false;
b(w.caixas).forEach(function (B) {
if (!B) return;
if (B.tipo === "parede") {
y.paredes = true;
if (r(B)) y.paredesBlocok = true;
else if (x.familiaDe && !y.paredesBloco && x.familiaDe(B, false)) y.paredesBloco = true;
if (x.ehWf && !y.paredesWoodFrame && x.ehWf(B)) y.paredesWoodFrame = true;
}
if (B.porticoInfo && B.porticoInfo.tipo) y.portico = true;
if (B.conc) {
if (B.conc.papel === "pilar" || B.conc.papel === "viga" || B.conc.papel === "laje") y.concEstrutura = true;
if (B.conc.origem === "prelanc") y.concPrelancada = true;
}
if (B.andaime) return;
if (B.tipo === "metal" && B.metal) {
var C = B.metal.kind, D = C === "perfil" && !!B.metal.perfil && B.metal.perfil.forma === "dobrada";
y.acoMetal = true;
if (C === "chapa" || C === "perfil" || C === "mecanica") y.aco = true;
if (C === "chapa" || D) y.acoChapa = true;
if (D) y.acoDobrada = true;
if (C === "perfil" && !D) y.acoPerfil = true;
} else if (s(B)) { y.aco = true; y.acoPerfil = true; }
});
var z = b(w.familias);
z.forEach(function (B) {
if (!B) return;
if (/^ra-(marc|carp)-/.test(String(B.famId || ""))) y.marcenaria = true;
if (x.ehMarmoraria && !y.marmore && x.ehMarmoraria(B.famId)) y.marmore = true;
if (B.inst && B.inst.Projeto_eletrico) y.circuitos = true;
});
if (y.marcenaria) y.madeiraMarcenaria = true;
else if (!z.length) y.madeiraMarcenaria = false;
else if (x.madeiraMarcenaria) y.madeiraMarcenaria = !!x.madeiraMarcenaria(z);
function A(B) { return b(B).some(function (C) { return C && C.ok; }); }
y.paredeOuModelo = y.paredes || !!x.modeloAberto;
y.ambientes = b(w.ambientes).length > 0;
y.telhados = A(w.telhados);
y.forros = A(w.forros);
y.cobertura = y.telhados || y.forros || b(w.coberturas).length > 0;
if (x.listarCalhas) y.calhas = b(x.listarCalhas(w)).length > 0;
return y;
}
function u() {
var w = {};
Object.keys(g).forEach(function (x) { w[x] = 1; });
Object.keys(h).forEach(function (x) { w[x] = 1; });
return Object.keys(w);
}
var v = {
motivo: q, destino: o, soArma: function (w) { return !!p[w]; }, fatosDoModelo: t, tipoVista: k, ids: u,
regraVista: f, regraConteudo: function (w) { return h[w] || ""; }
};
a.BimDisponivel = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
