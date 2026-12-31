/*RA:8e7a3c0cb7e24fb1fec0203fdaaaa6f9:a368dbe5b2783fb935fc3165c2289802*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
var c = b("MobRegrasDados", "./mobregrasdados.js");
var d = {};
((c && c.regras) || []).forEach(function (z) { d[z.id] = z; });
var e = { N: "norma ou regulamento", L: "literatura técnica estrangeira (NKBA, não é norma brasileira)", S: "fonte secundária lida (imprensa, varejo, blog técnico)",
D: "derivado por conta de valores com fonte", P: "prática de projeto — sem fonte primária (padrão do sistema, ajustável)", "?": "SEM FONTE — conferir (valor provisório)" };
function f(z) {
if (!z) return "?";
if (/sem fonte/i.test(z.status) || z.valor == null && !z.titulo) return "?";
if (z.tipo === "norma") return "N";
if (z.tipo === "literatura") return "L";
return "S";
}
function g(z) { return d[z] || null; }
function h(z) {
var A = d[z], B = j[z];
if (B) return { id: z, nivel: B.nivel, fonte: B.fonte, texto: B.texto, url: "" };
if (!A) return { id: z, nivel: "?", fonte: "regra não encontrada em regras-layout.json", texto: "", url: "" };
var C = f(A), D = A.titulo ? A.titulo + (A.citado && A.citado !== A.titulo ? " — " + A.citado : "") : "sem fonte — conferir";
if (/nao licenciada|não licenciada/i.test(A.status)) D += " (cópia não licenciada: só o valor; validar na norma)";
else if (/secundaria|secundária/i.test(A.status)) D += " (fonte secundária)";
return { id: z, nivel: C, fonte: D, texto: A.regra, url: A.url || "" };
}
function i(z) { return (Math.round(z * 100) / 100).toFixed(2).replace(".", ","); }
var j = {
"ra-folga-encosto": { valor: 0.10, nivel: "P", texto: "Folga de 0,10 m além da largura da peça na parede de referência", fonte: "PADROES-AMBIENTES §2 passo 2 — prática de projeto, sem fonte primária" },
"ra-janela-faixa": { valor: 0.60, nivel: "P", texto: "Peça mais alta que o peitoril não fica a menos de 0,60 m da janela (nem encosta na folha aberta)", fonte: "PADROES-AMBIENTES §2 passo 1 — prática de projeto, sem fonte primária" },
"ra-tv-centro": { valor: 1.10, nivel: "D", texto: "Centro da TV a 1,10 m do piso (cai nas duas faixas lidas)", fonte: "PADROES-AMBIENTES 3.1 — derivado de sala-tv-centro-casaeletro (1,00–1,10) e sala-tv-centro-1200" },
"ra-tv-ideal": { valor: 1.8, nivel: "D", texto: "Distância ideal sofá–TV = diagonal × 1,8 (meio da faixa 1,2–2,5)", fonte: "PADROES-AMBIENTES 3.1 — derivado de sala-tv-multiplicador-diagonal" },
"ra-sofa-mesa": { valor: 0.40, nivel: "D", texto: "Mesa de centro a 0,40 m da frente do sofá (dentro da faixa 0,30–0,45)", fonte: "derivado de sala-sofa-mesa-centro" },
"ra-roupeiro-giro": { valor: 0.90, nivel: "D", texto: "Guarda-roupa de portas de GIRO pede 0,90 m livres à frente (de correr: 0,60)", fonte: "PADROES-AMBIENTES 3.8 [D] — a folha aberta mais a circulação de dorm-circulacao-minima" },
"ra-closet-corredor": { valor: 0.90, nivel: "D", texto: "Corredor interno do closet ≥ 0,90 m", fonte: "PADROES-AMBIENTES 3.10 [D] — mesma faixa de acess-9050-corredor-4m" },
"ra-lavanderia-frente": { valor: 0.90, nivel: "?", texto: "Máquina de carga frontal: 0,90 m livres à frente", fonte: "PADROES-AMBIENTES 3.7 — SEM FONTE, conferir no manual da máquina" },
"ra-home-office-recuo": { valor: 1.00, nivel: "?", texto: "Recuo da cadeira de trabalho ≈ 1,00 m à frente da mesa", fonte: "home-office-mesa-profundidade-recuo — SEM FONTE na pesquisa (PADROES 3.13), conferir" },
"ra-hall-aparador": { valor: 0.35, nivel: "D", texto: "Aparador de hall com profundidade ≤ 0,35 m (sobra 0,90 m de passagem num hall de 1,25 m)", fonte: "PADROES-AMBIENTES 3.14 [D] — de acess-9050-corredor-4m" },
"ra-dorm-casal-dimensao": { valor: 2.60, nivel: "D", texto: "Dormitório sem palavra-chave: casal se a menor dimensão ≥ 2,60 m", fonte: "PADROES-AMBIENTES 1.3 [D] — cama de casal 1,38 + 2 × 0,60 de circulação (dorm-circulacao-minima)" },
"ra-lav-area": { valor: 3.5, nivel: "P", texto: "\"Lav\" sozinho: até 3,5 m² é lavabo, acima é lavanderia", fonte: "PADROES-AMBIENTES 1.3 — prática, ajustável" },
"ra-loja-corredor": { valor: 1.20, nivel: "?", texto: "Corredor de clientes da loja ≥ 1,20 m", fonte: "loja-corredor-clientes — SEM FONTE na pesquisa (faixa 1,20–1,50 do PADROES 4.5), conferir" },
"ra-recepcao-atras": { valor: 0.90, nivel: "P", texto: "Espaço de 0,90 m atrás do balcão para a cadeira do atendente", fonte: "PADROES-AMBIENTES 4.2 — prática de projeto, sem fonte primária" },
"ra-pia-cuba": { valor: 0, nivel: "?", texto: "A cuba e o tampo de pedra não são lançados aqui (Bancadas/Marmoraria): a posição da pia é um PONTO na base", fonte: "escopo do motor — conferir na bancada" }
};
function k(z, A, B) {
var C = d[z]; if (!C) return B;
var D = C.valor; if (D == null) return B;
if (A == null) return typeof D === "number" ? D : B;
var E = D[A]; return E == null ? B : E;
}
var l = {
faixaPorta: { valor: k("acess-9050-corredor-4m", null, 0.9), regra: "acess-9050-corredor-4m", rotulo: "faixa livre na frente da porta (arco + passagem)" },
circPrincipal: { valor: k("acess-9050-corredor-4m", null, 0.9), regra: "acess-9050-corredor-4m", rotulo: "circulação principal" },
circDorm: { valor: k("dorm-circulacao-minima", null, 0.6), regra: "dorm-circulacao-minima", rotulo: "circulação entre a cama e outra peça ou parede" },
vaoLateralCasal: { valor: k("dorm-vao-lateral-frente", "min", 0.7), regra: "dorm-vao-lateral-frente", rotulo: "vão nas laterais e no pé da cama de casal (preferível)" },
giro: { valor: k("acess-9050-giro-dormitorio", "giro_diametro", 1.5), regra: "acess-9050-giro-dormitorio", rotulo: "área de giro Ø (projeto acessível)" },
giroGeral: { valor: k("acess-9050-rot360", null, 1.5), regra: "acess-9050-rot360", rotulo: "rotação de 360° (projeto acessível)" },
faixaAcessivel: { valor: k("acess-9050-giro-dormitorio", "faixa_livre", 0.9), regra: "acess-9050-giro-dormitorio", rotulo: "faixa livre (projeto acessível)" },
tvMin: { valor: k("sala-tv-multiplicador-diagonal", "min", 1.2), regra: "sala-tv-multiplicador-diagonal", rotulo: "distância sofá–TV mínima (× diagonal)" },
tvMax: { valor: k("sala-tv-multiplicador-diagonal", "max", 2.5), regra: "sala-tv-multiplicador-diagonal", rotulo: "distância sofá–TV máxima (× diagonal)" },
tvIdeal: { valor: j["ra-tv-ideal"].valor, regra: "ra-tv-ideal", rotulo: "distância sofá–TV ideal (× diagonal)" },
tvCentro: { valor: j["ra-tv-centro"].valor, regra: "ra-tv-centro", rotulo: "centro da TV do piso" },
sofaMesa: { valor: j["ra-sofa-mesa"].valor, regra: "ra-sofa-mesa", rotulo: "sofá → mesa de centro" },
sofaMesaMin: { valor: k("sala-sofa-mesa-centro", "min", 0.3), regra: "sala-sofa-mesa-centro", rotulo: "sofá → mesa de centro (mínimo)" },
sofaMesaMax: { valor: k("sala-sofa-mesa-centro", "max", 0.45), regra: "sala-sofa-mesa-centro", rotulo: "sofá → mesa de centro (máximo)" },
mesaTv: { valor: k("sala-mesa-centro-tv", "min", 0.6), regra: "sala-mesa-centro-tv", rotulo: "mesa de centro → móvel da TV" },
mesaSofaProp: { valor: k("sala-mesa-centro-altura", "comprimento_sobre_sofa", 0.667), regra: "sala-mesa-centro-altura", rotulo: "comprimento da mesa de centro ÷ sofá" },
jantarParede: { valor: k("jantar-mesa-parede", null, 0.9), regra: "jantar-mesa-parede", rotulo: "mesa de jantar a parede, buffet ou aparador" },
jantarPessoa: { valor: k("jantar-largura-por-pessoa", null, 0.6), regra: "jantar-largura-por-pessoa", rotulo: "largura de mesa por pessoa" },
cozCorredor: { valor: k("coz-nkba-corredor-1cozinheiro", null, 1.067), regra: "coz-nkba-corredor-1cozinheiro", rotulo: "corredor de trabalho da cozinha" },
cozPassagem: { valor: k("coz-nkba-passagem", null, 0.914), regra: "coz-nkba-passagem", rotulo: "passagem na cozinha" },
cozTriMin: { valor: k("coz-nkba-triangulo-lado", "min", 1.2), regra: "coz-nkba-triangulo-lado", rotulo: "lado do triângulo pia–fogão–geladeira (mínimo)" },
cozTriMax: { valor: k("coz-nkba-triangulo-lado", "max", 2.7), regra: "coz-nkba-triangulo-lado", rotulo: "lado do triângulo (máximo)" },
cozTriSoma: { valor: k("coz-nkba-triangulo-soma", null, 7.9), regra: "coz-nkba-triangulo-soma", rotulo: "soma do triângulo (máximo)" },
cozPiaApoio1: { valor: k("coz-nkba-pia-apoio", "lado1", 0.61), regra: "coz-nkba-pia-apoio", rotulo: "apoio ao lado da pia (lado maior)" },
cozPiaApoio2: { valor: k("coz-nkba-pia-apoio", "lado2", 0.457), regra: "coz-nkba-pia-apoio", rotulo: "apoio ao lado da pia (lado menor)" },
cozCooktopApoio: { valor: k("coz-nkba-cooktop-apoio", "lado2", 0.381), regra: "coz-nkba-cooktop-apoio", rotulo: "apoio ao lado do fogão" },
cozGelApoio: { valor: k("coz-nkba-geladeira-apoio", null, 0.381), regra: "coz-nkba-geladeira-apoio", rotulo: "apoio ao lado da geladeira" },
cozBancada: { valor: k("coz-br-bancada-altura", "media", 0.9), regra: "coz-br-bancada-altura", rotulo: "altura da bancada" },
cozCoifa: { valor: (k("coz-br-bancada-ilha-circulacao", "coifa_acima_fogao", [0.75, 0.9]) || [0.75])[0], regra: "coz-br-bancada-ilha-circulacao", rotulo: "coifa acima do fogão" },
cozVaoAereo: { valor: k("coz-br-vao-bancada-aereo", "max", 0.6), regra: "coz-br-vao-bancada-aereo", rotulo: "vão bancada → armário aéreo" },
homeRecuo: { valor: j["ra-home-office-recuo"].valor, regra: "ra-home-office-recuo", rotulo: "recuo da cadeira de trabalho" },
escMesaLargura: { valor: k("esc-nbr13966-mesa-largura-prof", "largura_min", 0.8), regra: "esc-nbr13966-mesa-largura-prof", rotulo: "largura mínima da mesa de trabalho" },
lavFrente: { valor: j["ra-lavanderia-frente"].valor, regra: "ra-lavanderia-frente", rotulo: "frente da máquina de lavar" },
roupeiroGiro: { valor: j["ra-roupeiro-giro"].valor, regra: "ra-roupeiro-giro", rotulo: "frente do guarda-roupa de giro" },
closetCorredor: { valor: j["ra-closet-corredor"].valor, regra: "ra-closet-corredor", rotulo: "corredor do closet" },
folgaEncosto: { valor: j["ra-folga-encosto"].valor, regra: "ra-folga-encosto", rotulo: "folga na parede de referência" },
janelaFaixa: { valor: j["ra-janela-faixa"].valor, regra: "ra-janela-faixa", rotulo: "peça alta longe da janela" },
recepcaoCorredor: { valor: k("cons-rdc50-corredor", "geral", 1.2), regra: "cons-rdc50-corredor", rotulo: "corredor em frente ao balcão" },
recepcaoAtras: { valor: j["ra-recepcao-atras"].valor, regra: "ra-recepcao-atras", rotulo: "espaço do atendente atrás do balcão" },
lojaCorredor: { valor: j["ra-loja-corredor"].valor, regra: "ra-loja-corredor", rotulo: "corredor de clientes" },
consultorioArea: { valor: k("cons-rdc50-consultorio-indiferenciado", "area_m2", 7.5), regra: "cons-rdc50-consultorio-indiferenciado", rotulo: "área mínima do consultório (m²)" },
consultorioLado: { valor: k("cons-rdc50-consultorio-indiferenciado", "lado_min_m", 2.2), regra: "cons-rdc50-consultorio-indiferenciado", rotulo: "lado mínimo do consultório" },
hallAparador: { valor: j["ra-hall-aparador"].valor, regra: "ra-hall-aparador", rotulo: "profundidade do aparador de hall" },
dormCasalDim: { valor: j["ra-dorm-casal-dimensao"].valor, regra: "ra-dorm-casal-dimensao", rotulo: "menor dimensão para casal" },
lavArea: { valor: j["ra-lav-area"].valor, regra: "ra-lav-area", rotulo: "\"Lav\": área de lavabo" }
};
function m(z) { var A = l[z]; if (!A) return null; var B = h(A.regra); return { chave: z, valor: A.valor, rotulo: A.rotulo, regra: A.regra, nivel: B.nivel, fonte: B.fonte }; }
function n(z, A) {
var B = m(z); if (!B) return { regra: z, nivel: "?", texto: A || z, fonte: "" };
return { regra: B.regra, nivel: B.nivel, texto: (A || B.rotulo + " " + i(B.valor) + (/× diagonal|÷ sofá|\(m²\)/.test(B.rotulo) ? "" : " m")), fonte: B.fonte };
}
var o = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "í": "i", "ì": "i", "î": "i", "ó": "o", "ô": "o", "õ": "o", "ò": "o", "ú": "u", "ü": "u", "ù": "u", "ç": "c", "ñ": "n" };
var p = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1, o: 1, com: 1, para: 1, no: 1, na: 1 };
function q(z) {
var A = String(z == null ? "" : z).toLowerCase().replace(/[áàâãäéêèíìîóôõòúüùçñ]/g, function (C) { return o[C] || C; });
A = A.replace(/[º°ª]/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
var B = A.split(" ").filter(function (C) { return C && !p[C] && !/^\d+[a-z]?$/.test(C) && !/^(i|ii|iii|iv|v|vi)$/.test(C); });
while (B.length > 1 && B[B.length - 1].length === 1 && !(B[B.length - 2] === "a" && B[B.length - 1] === "s")) B.pop();
return B.join(" ");
}
var r = [
["lavabo", ["lavabo", "lavab", "toalete", "toilette", "wc social", "banheiro visitas", "banheiro social visitas"]],
["banheiro", ["banheiro", "banho", "bwc", "wc", "sanitario", "bh", "bnh", "ducha"]],
["closet", ["closet", "vestiario", "guarda roupa"]],
["cozinha-americana", ["cozinha americana", "cozinha integrada", "cozinha aberta", "cozinha sala", "cozinha estar"]],
["area-gourmet", ["gourmet", "churrasqueira", "churrasq", "espaco gourmet", "edicula", "area lazer", "varanda", "sacada", "terraco"]],
["despensa", ["despensa", "deposito", "dispensa"]],
["cozinha", ["cozinha", "coz", "cz", "copa"]],
["lavanderia", ["lavanderia", "area servico", "a s", "as", "servico", "tanque"]],
["home-office", ["home office", "escritorio residencial", "estudo", "biblioteca", "sala estudos", "atelie"]],
["escritorio", ["escritorio", "sala comercial", "sala adm", "administracao"]],
["recepcao", ["recepcao", "lobby", "espera", "sala espera"]],
["sala-reuniao", ["reuniao", "sala reunioes", "sala conferencia", "conferencia"]],
["consultorio", ["consultorio", "sala atendimento", "sala exames"]],
["loja", ["loja", "showroom", "sala vendas", "balcao"]],
["suite", ["suite", "master"]],
["dormitorio-infantil", ["infantil", "kids", "bebe", "crianca", "filho", "filha", "berco"]],
["dormitorio-solteiro", ["solteiro", "hospedes", "hospede", "visita", "visitas", "quarto empregada", "dependencia"]],
["dormitorio-casal", ["dormitorio", "dorm", "quarto", "qto", "qt", "casal"]],
["sala-estar-jantar", ["living", "sala estar jantar", "estar jantar", "sala integrada", "estar e jantar"]],
["sala-jantar", ["jantar", "sala jantar"]],
["sala-estar", ["sala", "estar", "sala tv", "tv", "estar intimo", "home theater", "lounge"]],
["hall", ["hall", "entrada", "foyer", "vestibulo", "antessala"]],
["circulacao", ["circulacao", "corredor", "escada", "passagem"]],
["garagem", ["garagem", "abrigo", "vaga"]]
];
var s = [["quarto servico", "dormitorio-solteiro"], ["dormitorio servico", "dormitorio-solteiro"], ["quarto empregada", "dormitorio-solteiro"], ["dependencia empregada", "dormitorio-solteiro"]];
var t = { lavabo: "Lavabo", banheiro: "Banheiro", closet: "Closet", "cozinha-americana": "Cozinha americana", "area-gourmet": "Área gourmet / varanda", despensa: "Despensa", cozinha: "Cozinha",
lavanderia: "Lavanderia / área de serviço", "home-office": "Home office", escritorio: "Escritório", recepcao: "Recepção", "sala-reuniao": "Sala de reunião", consultorio: "Consultório", loja: "Loja",
suite: "Suíte", "dormitorio-infantil": "Dormitório infantil", "dormitorio-solteiro": "Dormitório de solteiro", "dormitorio-casal": "Dormitório de casal", "sala-estar-jantar": "Estar/jantar integrado",
"sala-jantar": "Sala de jantar", "sala-estar": "Sala de estar", hall: "Hall de entrada", circulacao: "Circulação", garagem: "Garagem" };
function u(z, A) {
if (z === A) return true;
var B = z.length, C = A.length; if (Math.abs(B - C) > 1) return false;
var D = 0, E = 0, F = 0;
while (D < B && E < C) {
if (z.charAt(D) === A.charAt(E)) { D++; E++; continue; }
if (++F > 1) return false;
if (B > C) D++; else if (C > B) E++; else if (D + 1 < B && z.charAt(D) === A.charAt(E + 1) && z.charAt(D + 1) === A.charAt(E)) { D += 2; E += 2; } else { D++; E++; }
}
return F + (B - D) + (C - E) <= 1;
}
function v(z, A) {
if (A.indexOf(" ") >= 0) return (" " + z + " ").indexOf(" " + A + " ") >= 0;
var B = z.split(" ");
for (var C = 0; C < B.length; C++) { if (B[C] === A) return "exato"; }
if (A.length >= 5) for (var D = 0; D < B.length; D++) if (B[D].length >= 5 && u(B[D], A)) return "digitacao";
return false;
}
function w(z, A) {
A = A || {};
if (A.usuario && t[A.usuario]) return { id: A.usuario, nome: t[A.usuario], casou: true, por: "usuario" };
var B = q(z);
if (!B) return { id: "", nome: "", casou: false, por: "nome", aviso: "ambiente sem nome" };
if (B === "lav" || B === "lav social") {
var C = l.lavArea.valor;
if (A.area == null) return { id: "", nome: "", casou: false, por: "nome", aviso: "\"" + z + "\": lavabo ou lavanderia? Escolha o tipo." };
var D = A.area <= C + 1e-9;
return { id: D ? "lavabo" : "lavanderia", nome: t[D ? "lavabo" : "lavanderia"], casou: true, por: "area", regra: "ra-lav-area",
aviso: "\"" + z + "\": decidi pela área (" + i(A.area) + " m² " + (D ? "≤" : ">") + " " + i(C) + " m², ra-lav-area [P]) — troque o tipo se não for." };
}
for (var E = 0; E < s.length; E++) if (v(B, s[E][0])) return { id: s[E][1], nome: t[s[E][1]], casou: true, por: "nome", chave: s[E][0] };
for (var F = 0; F < r.length; F++) {
var G = r[F][1];
for (var H = 0; H < G.length; H++) {
var I = v(B, G[H]);
if (!I) continue;
var J = r[F][0], K = { id: J, nome: t[J], casou: true, por: I === "digitacao" ? "digitacao" : "nome", chave: G[H] };
if (I === "digitacao") K.aviso = "\"" + z + "\": li \"" + G[H] + "\" (erro de digitação?)";
if (J === "dormitorio-casal" && G[H] !== "casal" && A.menorDim != null) {
var L = l.dormCasalDim.valor;
if (A.menorDim < L - 1e-9) { K.id = "dormitorio-solteiro"; K.nome = t[K.id]; }
K.por = "dimensao"; K.regra = "ra-dorm-casal-dimensao";
K.aviso = "\"" + z + "\": " + (K.id === "dormitorio-casal" ? "casal" : "solteiro") + " pela menor dimensão (" + i(A.menorDim) + " m " + (K.id === "dormitorio-casal" ? "≥" : "<") + " " + i(L) + " m, ra-dorm-casal-dimensao [D]) — troque o tipo se não for.";
}
return K;
}
}
return { id: "", nome: "", casou: false, por: "nome", aviso: "\"" + z + "\": nome sem tipo conhecido — não lancei nada (escolha o tipo do ambiente)." };
}
var x = {
"dormitorio-casal": { fonte: "PADROES-AMBIENTES 3.8", obrig: ["cama", "criado-mudo ×2", "guarda-roupa"], opc: ["cômoda", "tapete"] },
suite: { fonte: "PADROES-AMBIENTES 3.8", obrig: ["cama", "criado-mudo ×2", "guarda-roupa"], opc: ["cômoda", "poltrona", "tapete"] },
"dormitorio-solteiro": { fonte: "PADROES-AMBIENTES 3.9", obrig: ["cama de solteiro", "criado-mudo", "guarda-roupa"], opc: ["escrivaninha + cadeira", "tapete"] },
"dormitorio-infantil": { fonte: "PADROES-AMBIENTES 3.9", obrig: ["cama de solteiro", "criado-mudo", "guarda-roupa"], opc: ["escrivaninha + cadeira", "estante", "tapete"] },
"sala-estar": { fonte: "PADROES-AMBIENTES 3.1", obrig: ["rack/painel", "TV", "sofá", "mesa de centro"], opc: ["poltrona", "tapete", "aparador"] },
"sala-jantar": { fonte: "PADROES-AMBIENTES 3.2", obrig: ["mesa de jantar", "cadeiras (× lugares)"], opc: ["buffet/aparador"] },
"sala-estar-jantar": { fonte: "PADROES-AMBIENTES 3.3", obrig: ["estar (3.1)", "jantar (3.2)"], opc: ["os opcionais de 3.1 e 3.2"] },
cozinha: { fonte: "PADROES-AMBIENTES 3.4", obrig: ["geladeira", "fogão/cooktop", "armário base planejado (bancada)", "coifa"], opc: ["armário aéreo planejado"] },
"cozinha-americana": { fonte: "PADROES-AMBIENTES 3.5", obrig: ["o da cozinha (3.4)"], opc: ["armário aéreo planejado"] },
lavanderia: { fonte: "PADROES-AMBIENTES 3.7", obrig: ["tanque com gabinete", "lava e seca"], opc: [] },
"home-office": { fonte: "PADROES-AMBIENTES 3.13", obrig: ["escrivaninha", "cadeira giratória"], opc: ["estante"] },
escritorio: { fonte: "PADROES-AMBIENTES 4.1", obrig: ["mesa de trabalho", "cadeira giratória", "gaveteiro", "armário baixo"], opc: ["cadeira de visitante ×2"] },
"sala-reuniao": { fonte: "PADROES-AMBIENTES 4.3", obrig: ["mesa de reunião", "cadeiras (× lugares)"], opc: ["armário baixo"] },
recepcao: { fonte: "PADROES-AMBIENTES 4.2", obrig: ["balcão", "cadeira do atendente", "longarina"], opc: [] },
consultorio: { fonte: "PADROES-AMBIENTES 4.4", obrig: ["mesa", "cadeira giratória", "cadeira de visitante ×2", "maca"], opc: [] },
loja: { fonte: "PADROES-AMBIENTES 4.5", obrig: ["balcão (caixa)", "vitrine"], opc: ["vitrine (2ª)"] },
hall: { fonte: "PADROES-AMBIENTES 3.14", obrig: [], opc: ["aparador estreito", "cabideiro/banco"] },
closet: { fonte: "PADROES-AMBIENTES 3.10", obrig: ["armário planejado (roupeiro aberto)"], opc: ["2ª fileira (paralela)"] },
"area-gourmet": { fonte: "PADROES-AMBIENTES 3.6", obrig: ["churrasqueira", "mesa de varanda", "cadeiras ×4"], opc: ["espreguiçadeira"] },
banheiro: { fonte: "PADROES-AMBIENTES 3.11", obrig: [], opc: [], nada: "louças, box e bancada são lançados pelo Hidrossanitário (Lançar pelo ambiente)" },
lavabo: { fonte: "PADROES-AMBIENTES 3.12", obrig: [], opc: [], nada: "louças e bancada são lançadas pelo Hidrossanitário" },
circulacao: { fonte: "PADROES-AMBIENTES 3.14", obrig: [], opc: [], nada: "circulação fica livre (acess-9050-corredor-4m)" },
despensa: { fonte: "—", obrig: [], opc: [], nada: "despensa: prateleiras e torre planejada são de projeto de marcenaria (não lançado)" },
garagem: { fonte: "—", obrig: [], opc: [], nada: "garagem não tem mobiliário no programa" }
};
var y = { classificar: w, normalizar: q, regra: g, cite: h, criterio: m, porque: n, CRITERIOS: l, CRIT_RA: j,
PROGRAMAS: x, NOMES: t, NIVEIS: e, nivelDe: f, dist1: u, f2: i,
ids: function () { return Object.keys(d); } };
a.MobRegras = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
