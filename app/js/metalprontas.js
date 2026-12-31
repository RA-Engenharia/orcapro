/*RA:c6395811b64eebd9cd60d0bdd5f6592e:f5e56d0e9fa52ea558451d0530e93fb7*/
(function (a) {
"use strict";
function b(Ea, Fa) {
if (a[Ea]) return a[Ea];
if (typeof require === "function") { try { return require(Fa); } catch (Ga) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimMetalLig", "./metalligacao.js"); }
function e() { return b("MetalCriar", "./metalcriar.js"); }
function f() { return b("PerfisAco", "./perfisaco.js"); }
function g() { return b("BimArq", "./bimarq.js"); }
function h() { return b("BimEstrut", "./bimestrut.js"); }
function i() { return b("AcoAcessos", "./acoacessos.js"); }
function j() { return b("MetalEscadaLinha", "./metalescadalinha.js"); }
function k(Ea, Fa) { if (Ea == null || Ea === "") return Fa; var Ga = Number(String(Ea).replace(",", ".")); return isFinite(Ga) ? Ga : Fa; }
function l(Ea) { return typeof Ea === "number" && isFinite(Ea); }
function m(Ea) { return Math.round(Ea * 100) / 100; }
function n(Ea) { return Math.round(Ea * 1000) / 1000; }
function o(Ea) { return Math.round(Ea * 1e4) / 1e4; }
function p(Ea) { return Ea == null ? Ea : JSON.parse(JSON.stringify(Ea)); }
function q(Ea) { return Array.isArray(Ea) ? Ea : []; }
function r(Ea, Fa) { Fa = Fa == null ? 2 : Fa; return (Math.round(k(Ea, 0) * Math.pow(10, Fa)) / Math.pow(10, Fa)).toFixed(Fa).replace(".", ","); }
function s(Ea) { return r(Ea * 100, 1); }
function t(Ea, Fa) { return [Ea[0] + Fa[0], Ea[1] + Fa[1], Ea[2] + Fa[2]]; }
function u(Ea, Fa) { return [Ea[0] - Fa[0], Ea[1] - Fa[1], Ea[2] - Fa[2]]; }
function v(Ea, Fa) { return [Ea[0] * Fa, Ea[1] * Fa, Ea[2] * Fa]; }
function w(Ea, Fa) { return Ea[0] * Fa[0] + Ea[1] * Fa[1] + Ea[2] * Fa[2]; }
function x(Ea, Fa) { return [Ea[1] * Fa[2] - Ea[2] * Fa[1], Ea[2] * Fa[0] - Ea[0] * Fa[2], Ea[0] * Fa[1] - Ea[1] * Fa[0]]; }
function y(Ea) { return Math.sqrt(w(Ea, Ea)); }
function z(Ea) { var Fa = y(Ea); return Fa > 1e-12 ? v(Ea, 1 / Fa) : null; }
function A(Ea, Fa) { var Ga = Math.cos(Fa), Ha = Math.sin(Fa); return [Ea[0] * Ga + Ea[2] * Ha, Ea[1], -Ea[0] * Ha + Ea[2] * Ga]; }
var B = [0, 1, 0], C = 7850, D = Math.PI / 180;
function E() {
var Ea = h(), Fa = Ea && Ea.NBR9050 && Array.isArray(Ea.NBR9050.corrimaos) ? Ea.NBR9050.corrimaos : null;
return { guarda: 1.10, corrimaos: Fa ? Fa.slice() : [0.92, 0.70], fonte: "corrimão nas alturas da NBR 9050:2020, 6.9.3.2" };
}
var F = {
trelica: { id: "trelica", rotulo: "Treliça plana", cliques: 1, PADRAO: {
tipo: "pratt", forma: "paralelos", vao: 12, altura: 1.2, alturaApoio: 0.5, paineis: 8,
banzo: "L64X64X6.4", diagonal: "L51X51X4.8", montante: "L51X51X4.8", arranjo: "simples",
ligacoes: true, tGusset: 0.0095, parafuso: "M16", parafusos: 2, aco: "ASTM A36",
x0: 0, y0: 0, z0: 0, giro: 0 } },
escada: { id: "escada", rotulo: "Escada metálica", cliques: 1, PADRAO: {
forma: "reta", desnivel: 3.0, largura: 1.0, regra: "blondel", virar: "esquerda", vao: 0.10,
longarina: "C200X17.1", longarinaTipo: "perfil", tLongarina: 0.0125, hLongarina: 0.25,
degrau: "xadrez", tDegrau: 0.00635, espelho: false, tEspelho: 0.003,
gradeH: 0.025, gradeT: 0.003, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
guarda: "dois", montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0,
patamarPerfil: "C150X12.2", pilarete: "HSS76.2X76.2X6.4",
raio: 0.9, mastro: "HSS168.3X7.1", raioLinha: 0.55, sentido: "anti-horario",
norma: "", rodape: false, hRodape: 0.20, tRodape: 0.00475, patamarComp: 0, lanceMax: 0, paredeLados: 0, patamarTopo: 0, apoioBase: false, usoGuarda: "industrial", usoPiso: "escada-sem-publico",
nDegrau: 0, pDegrau: 0, fixPe: "", fixTopo: "", concPeEsp: 0, concPeFck: 0, concTopoEsp: 0, concTopoFck: 0, supPeT: 0, supTopoT: 0, concPeBorda: 0, concTopoBorda: 0,
sentidoLinha: "desce", alturaDoModelo: true, abrirPiso: true,
nPatamares: 0, anguloMin: 0, abaDegrau: 0.05, preenchimento: "travessas", vaoBarras: 0.10, barraD: 0.016, hInferior: 0, publico: false,
aco: "ASTM A36", x0: 0, y0: 0, z0: 0, giro: 0 } },
mezanino: { id: "mezanino", rotulo: "Mezanino / plataforma", cliques: 2, PADRAO: {
Lx: 6, Lz: 4, vaosX: 2, vaosZ: 1, altura: 3.0, direcao: "x",
principal: "W250X25.3", secundaria: "W200X15", pilar: "W150X22.5", espSec: 1.5,
piso: "xadrez", tPiso: 0.00635, tDeck: 0.0008, painelMax: 3.0,
gradeH: 0.025, gradeT: 0.003, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
frente: true, fundo: true, esquerda: true, direita: true,
montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, travessas: 2,
contraventar: true, contravento: "BR 5/8\" (D 15,88 mm) Gerdau", placaBase: true,
rodape: false, hRodape: 0.20, tRodape: 0.00475, intermediaria: 0, semPilares: false, abertura: "", aberturaPos: 0.5, aberturaLarg: 0.9, contraventoPlano: true,
aco: "ASTM A572 Gr.50", x0: 0, y0: 0, z0: 0, giro: 0 } },
rolamento: { id: "rolamento", rotulo: "Viga de rolamento", cliques: 1, pedeSelecao: true, PADRAO: {
capacidade: 5, vaoPonte: 15, cotaTrilho: 0, excentricidade: 0.5,
viga: "W310X38.7", console: "W250X32.7", trilhoB: 0.05, trilhoH: 0.03, lado: 1, pilares: [],
aco: "ASTM A572 Gr.50", x0: 0, y0: 0, z0: 0, giro: 0 } },
rack: { id: "rack", rotulo: "Rack de tubulação", cliques: 1, PADRAO: {
porticos: 4, espacamento: 6, largura: 4, niveis: "3; 4,5",
pilar: "W200X26.6", travessa: "W200X22.5", longarinas: true, longarina: "W150X13",
contraventados: "extremos", contravento: "L64X64X6.4", placaBase: true,
aco: "ASTM A572 Gr.50", x0: 0, y0: 0, z0: 0, giro: 0 } },
skid: { id: "skid", rotulo: "Base de equipamento", cliques: 1, PADRAO: {
comprimento: 3.0, largura: 1.5, folga: 0.1, perfil: "C150X12.2", travessa: "C150X12.2", espTravessas: 0.8,
chapa: true, tChapa: 0.008, pontos: 4, entreFurosX: 2.6, entreFurosZ: 1.2, parafuso: "M16",
aco: "ASTM A36", x0: 0, y0: 0, z0: 0, giro: 0 } }
};
var G = ["trelica", "escada", "mezanino", "rolamento", "rack", "skid"];
var H = { trelica: ["vao", "altura", "alturaApoio", "paineis", "tGusset", "parafusos"],
escada: ["desnivel", "largura", "vao", "tLongarina", "hLongarina", "tDegrau", "tEspelho", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "espac", "raio", "raioLinha", "hRodape", "tRodape", "patamarComp", "lanceMax", "paredeLados", "patamarTopo", "nDegrau", "pDegrau", "concPeEsp", "concPeFck", "concTopoEsp", "concTopoFck", "supPeT", "supTopoT", "concPeBorda", "concTopoBorda", "nPatamares", "anguloMin", "abaDegrau", "vaoBarras", "barraD", "hInferior"],
mezanino: ["Lx", "Lz", "vaosX", "vaosZ", "altura", "espSec", "tPiso", "tDeck", "painelMax", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "espac", "travessas", "hRodape", "tRodape", "intermediaria", "aberturaPos", "aberturaLarg"],
rolamento: ["capacidade", "vaoPonte", "cotaTrilho", "excentricidade", "trilhoB", "trilhoH", "lado"],
rack: ["porticos", "espacamento", "largura"],
skid: ["comprimento", "largura", "folga", "espTravessas", "tChapa", "pontos", "entreFurosX", "entreFurosZ"] };
var I = { trelica: ["ligacoes"], escada: ["espelho", "rodape", "apoioBase", "alturaDoModelo", "abrirPiso", "publico"], mezanino: ["frente", "fundo", "esquerda", "direita", "contraventar", "placaBase", "rodape", "semPilares", "contraventoPlano"], rolamento: [], rack: ["longarinas", "placaBase"], skid: ["chapa"] };
function J(Ea) { var Fa = F[Ea]; return Fa ? p(Fa.PADRAO) : null; }
function K(Ea) { return !(Ea === false || Ea === "false" || Ea === 0 || Ea === "0" || Ea === "nao" || Ea === "não"); }
function L(Ea, Fa) {
var Ga = F[Ea]; if (!Ga) return null;
var Ha = p(Ga.PADRAO);
Object.keys(Fa || {}).forEach(function (Ia) { if (Fa[Ia] != null && Fa[Ia] !== "") Ha[Ia] = p(Fa[Ia]); });
H[Ea].concat(["x0", "y0", "z0", "giro"]).forEach(function (Ia) { Ha[Ia] = k(Ha[Ia], Ga.PADRAO[Ia]); });
I[Ea].forEach(function (Ia) { Ha[Ia] = K(Ha[Ia]); });
return Ha;
}
function M(Ea) { var Fa = e(); return Fa ? Fa.perfilCat(Ea) : null; }
function N(Ea) { var Fa = M(Ea), Ga = f(); return Fa && Ga ? Ga.paraPerfil(Fa) : null; }
function O(Ea, Fa) { return Fa.filter(function (Ga) { return !M(Ea[Ga]); }).map(function (Ga) { return Ga + " = " + Ea[Ga]; }); }
function P(Ea) {
var Fa = [];
String(Ea == null ? "" : Ea).split(/[;\s]+/).forEach(function (Ga) { var Ha = k(Ga, NaN); if (l(Ha) && Ha > 0.2) Fa.push(o(Ha)); });
Fa.sort(function (Ga, Ha) { return Ga - Ha; });
return Fa.filter(function (Ga, Ha) { return Ha === 0 || Ga - Fa[Ha - 1] > 0.05; });
}
function Q(Ea, Fa) {
var Ga = L(Ea, Fa); if (!Ga) return "Tipo de peça pronta desconhecido: " + Ea + ".";
var Ha = [];
if (ha[Ea]) {
Ha = O(Ga, q(ha[Ea].perfis).filter(function (Oa) { return !ha[Ea].perfisSe || ha[Ea].perfisSe(Ga, Oa); }));
if (Ha.length) return "Perfil não encontrado no catálogo: " + Ha.join(", ") + ".";
return ha[Ea].validar ? ha[Ea].validar(Ga, ja()) : null;
}
if (Ea === "trelica") {
if (!(Ga.vao >= 2 && Ga.vao <= 40)) return "Vão da treliça entre 2 e 40 m.";
if (!(Ga.altura >= 0.3 && Ga.altura <= 6)) return "Altura da treliça entre 0,30 e 6 m.";
var Ia = Math.round(Ga.paineis); if (!(Ia >= 2 && Ia <= 40)) return "Número de painéis entre 2 e 40.";
if (Ga.forma !== "paralelos" && Ia % 2) return "Treliça " + Ga.forma + ": o número de painéis tem de ser PAR (o meio é a cumeeira).";
if (Ga.forma === "trapezoidal" && !(Ga.alturaApoio >= 0.15 && Ga.alturaApoio < Ga.altura)) return "Trapezoidal: a altura no apoio fica entre 0,15 m e a altura no meio.";
if (["pratt", "howe", "warren", "warren-montantes"].indexOf(Ga.tipo) < 0) return "Tipo de treliça: Pratt, Howe, Warren ou Warren com montantes.";
if (Ga.vao / Ia < 0.3) return "Painéis curtos demais (menos de 30 cm): diminua o número de painéis.";
Ha = O(Ga, ["banzo", "diagonal", "montante"]);
if (!Ha.length && Ga.arranjo === "dupla" && [Ga.banzo, Ga.diagonal, Ga.montante].some(function (Oa) { var Pa = N(Oa); return !Pa || Pa.forma !== "L"; })) return "Cantoneira dupla: os três perfis (banzo, diagonal, montante) têm de ser cantoneiras (L).";
} else if (Ea === "escada") {
if (["reta", "L", "U", "caracol", "patamares"].indexOf(Ga.forma) < 0) return "Escada: reta, reta com patamares, em L, em U ou caracol.";
if (Ga.norma && !i()) return "As regras de acesso (js/acoacessos.js) não carregaram.";
if (Ga.norma && i() && !i().REGRA_DEG[Ga.norma]) return "Norma da escada desconhecida: " + Ga.norma + ".";
if (!(Ga.desnivel >= 0.5 && Ga.desnivel <= 8)) return "Desnível da escada entre 0,50 e 8 m.";
if (!(Ga.largura >= 0.5 && Ga.largura <= 3)) return "Largura da escada entre 0,50 e 3 m.";
if (Ga.forma === "caracol" && !(Ga.raio >= 0.5 && Ga.raio <= 2)) return "Caracol: raio externo entre 0,50 e 2 m.";
if (["xadrez", "grade", "dobrada"].indexOf(String(Ga.degrau || "xadrez")) < 0) return "Degrau: chapa xadrez, chapa dobrada ou grade.";
if (Ga.degrau === "dobrada" && Ga.forma === "caracol") return "Caracol: degrau em chapa xadrez ou grade (o degrau em setor não é dobrado).";
if (Ga.degrau === "dobrada" && !(Ga.abaDegrau >= 0.02 && Ga.abaDegrau <= 0.10)) return "Degrau em chapa dobrada: aba (dobra da frente e de trás) de 2 a 10 cm.";
if (Ga.nPatamares && !(Ga.forma === "patamares" && Math.round(Ga.nPatamares) >= 1 && Math.round(Ga.nPatamares) <= 6)) return "Patamares intermediários: de 1 a 6, na escada reta com patamares.";
if (Ga.anguloMin && !(Ga.norma === "nr12-ingreme" && Ga.anguloMin >= 45 && Ga.anguloMin <= 70)) return "Ângulo mínimo da escada de navio: de 45° a 70°, com a norma NR-12 íngreme (item 11).";
var Ja = ["montante", "corrimao"];
if (Ga.forma === "caracol") Ja.push("mastro"); else { if (Ga.longarinaTipo !== "chapa") Ja.push("longarina"); if (Ga.forma !== "reta") Ja.push("patamarPerfil", "pilarete"); }
if (Ga.norma && Ga.forma !== "caracol") { var Ka = i().degraus(Ga.desnivel, Ga.norma); if (!Ka.ok) return Ka.motivo; }
var La = ["", "auto", "soldada", "parafusada", "ancorada", "apoiada"];
if (La.indexOf(String(Ga.fixPe || "")) < 0 || La.indexOf(String(Ga.fixTopo || "")) < 0) return "Fixação da escada: soldada, parafusada, ancorada ou apoiada.";
if (Ga.fixPe === "apoiada" && Ga.fixTopo === "apoiada") return "Fixação da escada: as duas pontas APOIADAS não seguram a escada na horizontal — deixe uma fixa (soldada, parafusada ou ancorada).";
if ((Ga.fixPe || Ga.fixTopo) && (Ga.forma === "L" || Ga.forma === "U" || Ga.forma === "caracol" || Ga.longarinaTipo === "chapa")) return "Fixação configurada: só na escada reta ou reta com patamares com longarina em perfil U.";
Ha = O(Ga, Ja);
if (!Ha.length && Ga.longarinaTipo !== "chapa" && Ga.forma !== "caracol" && N(Ga.longarina).forma !== "U") return "Longarina em perfil: use um U (C, U Gerdau ou Ue) — ou escolha longarina em chapa.";
if (Ga.forma === "caracol") { var Ma = N(Ga.mastro); if (Ma && (Ma.D || Ma.b || 0.1) / 2 >= Ga.raio - 0.3) return "Caracol: o mastro ocupa o degrau — aumente o raio."; if (!(Ga.raioLinha > (Ma ? (Ma.D || Ma.b || 0.1) / 2 : 0.05) && Ga.raioLinha < Ga.raio)) return "Caracol: a linha de percurso fica entre o mastro e a borda."; }
} else if (Ea === "mezanino") {
if (!(Ga.Lx >= 1 && Ga.Lx <= 60 && Ga.Lz >= 1 && Ga.Lz <= 60)) return "Mezanino: cada lado entre 1 e 60 m (clique dois cantos opostos).";
if (!(Math.round(Ga.vaosX) >= 1 && Math.round(Ga.vaosZ) >= 1 && Ga.vaosX <= 20 && Ga.vaosZ <= 20)) return "Vãos entre pilares: de 1 a 20 em cada direção.";
if (!(Ga.altura >= 1.5 && Ga.altura <= 12)) return "Altura do mezanino (topo do aço) entre 1,50 e 12 m.";
if (!(Ga.espSec >= 0.3 && Ga.espSec <= 6)) return "Espaçamento máximo das secundárias entre 0,30 e 6 m.";
if (Ga.Lx / Math.round(Ga.vaosX) > 15 || Ga.Lz / Math.round(Ga.vaosZ) > 15) return "Vão entre pilares acima de 15 m: aumente o número de vãos.";
Ha = O(Ga, ["principal", "secundaria", "pilar", "montante", "corrimao"].concat(Ga.contraventar ? ["contravento"] : []));
} else if (Ea === "rolamento") {
if (!(Ga.excentricidade >= 0.1 && Ga.excentricidade <= 3)) return "Distância do eixo do pilar ao eixo do trilho entre 0,10 e 3 m.";
if (!(Ga.trilhoB >= 0.02 && Ga.trilhoB <= 0.2 && Ga.trilhoH >= 0.015 && Ga.trilhoH <= 0.25)) return "Trilho: largura de 2 a 20 cm e altura de 1,5 a 25 cm.";
Ha = O(Ga, ["viga", "console"]);
} else if (Ea === "rack") {
if (!(Math.round(Ga.porticos) >= 2 && Ga.porticos <= 60)) return "Rack: de 2 a 60 pórticos.";
if (!(Ga.espacamento >= 1 && Ga.espacamento <= 15)) return "Espaçamento dos pórticos entre 1 e 15 m.";
if (!(Ga.largura >= 0.5 && Ga.largura <= 15)) return "Largura do pórtico entre 0,50 e 15 m.";
var Na = P(Ga.niveis); if (!Na.length) return "Níveis das travessas: alturas em metros separadas por ponto e vírgula (3; 4,5).";
if (Na[Na.length - 1] > 20) return "Nível mais alto acima de 20 m.";
Ha = O(Ga, ["pilar", "travessa"].concat(Ga.longarinas ? ["longarina"] : []).concat(Ga.contraventados !== "nenhum" ? ["contravento"] : []));
} else if (Ea === "skid") {
if (!(Ga.comprimento >= 0.3 && Ga.comprimento <= 20 && Ga.largura >= 0.3 && Ga.largura <= 8)) return "Equipamento: comprimento de 0,30 a 20 m e largura de 0,30 a 8 m.";
if (!(Ga.folga >= 0 && Ga.folga <= 1)) return "Folga da base além do equipamento entre 0 e 1 m.";
if (!(Ga.espTravessas >= 0.2 && Ga.espTravessas <= 3)) return "Espaçamento das travessas entre 0,20 e 3 m.";
if (Ga.chapa && !(Ga.tChapa >= 0.003 && Ga.tChapa <= 0.05)) return "Chapa de piso entre 3 e 50 mm.";
if ([0, 4, 6].indexOf(Math.round(Ga.pontos)) < 0) return "Pontos de fixação: 0, 4 ou 6.";
if (Math.round(Ga.pontos) > 0 && (Ga.entreFurosX > Ga.comprimento + 2 * Ga.folga - 0.06 || Ga.entreFurosZ > Ga.largura + 2 * Ga.folga - 0.06)) return "A furação do equipamento passa da base.";
Ha = O(Ga, ["perfil", "travessa"]);
if (!Ha.length && N(Ga.perfil).forma !== "U") return "Quadro da base: use um perfil U (C, U Gerdau ou Ue).";
}
if (Ha.length) return "Perfil não encontrado no catálogo: " + Ha.join(", ") + ".";
return null;
}
function R(Ea, Fa) {
var Ga = k(Fa, 0) * D, Ha = [k(Ea[0], 0), k(Ea[1], 0), k(Ea[2], 0)];
var Ia = { O: Ha, th: Ga, giro: k(Fa, 0) };
Ia.W = function (Ja) { return t(Ha, A(Ja, Ga)); };
Ia.D = function (Ja) { return A(Ja, Ga); };
Ia.filho = function (Ja, Ka) { return R(Ia.W(Ja), Ia.giro + k(Ka, 0)); };
return Ia;
}
function S(Ea, Fa, Ga) {
var Ha = k(Ga, 0) * D, Ia = A(u([Fa[0], 0, Fa[2]], [Ea[0], 0, Ea[2]]), -Ha);
var Ja = Math.min(0, Ia[0]), Ka = Math.min(0, Ia[2]), La = t([Ea[0], k(Ea[1], 0), Ea[2]], A([Ja, 0, Ka], Ha));
return { x0: o(La[0]), y0: o(k(Ea[1], 0)), z0: o(La[2]), Lx: o(Math.abs(Ia[0])), Lz: o(Math.abs(Ia[2])) };
}
function T(Ea, Fa, Ga) {
var Ha = { pecas: [], ops: [], avisos: [], linhas: [], cont: {}, ligs: [], atual: {}, F: Fa, tipo: Ga };
Ha.nova = function (Ia, Ja, Ka) {
if (!Ia || Ia.erro) { Ha.avisos.push((Ja || "peça") + ": " + (Ia ? Ia.erro : "falhou")); return null; }
Ia.id = String(Ea()); Ha.pecas.push(Ia); Ha.ops.push({ op: "criar", id: Ia.id, caixa: Ia }); Ha.atual[Ia.id] = Ia;
if (Ka) Ha.cont[Ka] = (Ha.cont[Ka] || 0) + 1;
if (Ia.metal && Ia.metal.kind === "perfil") { var La = c().membro(Ia); if (La) Ha.linhas.push({ a: La.P0, b: t(La.P0, v(La.X, La.L)), p: Ia.metal.papel }); }
else if (Ia.metal && Ia.metal.kind === "chapa") Ha.linhas = Ha.linhas.concat(U(Ia));
return Ia;
};
Ha.barra = function (Ia, Ja, Ka, La) {
var Ma = {}; Object.keys(Ka || {}).forEach(function (Qa) { Ma[Qa] = Ka[Qa]; });
var Na = Ha.F.W(Ia), Oa = Ha.F.W(Ja), Pa = Math.abs(Na[0] - Oa[0]) < 1e-9 && Math.abs(Na[2] - Oa[2]) < 1e-9;
if (Pa) Ma.giro = k(Ma.giro, 0) + Ha.F.giro;
return Ha.nova(e().barra(Na, Oa, Ma), Ma.nome || Ma.papel, La);
};
Ha.perfil = function (Ia, Ja) {
var Ka = {}; Object.keys(Ia).forEach(function (La) { Ka[La] = Ia[La]; });
Ka.origem = Ha.F.W(Ia.origem); Ka.ex = Ha.F.D(Ia.ex); Ka.ey = Ha.F.D(Ia.ey);
return Ha.nova(c().perfil(Ka), Ia.nome || Ia.papel, Ja);
};
Ha.chapa = function (Ia, Ja) {
var Ka = {}; Object.keys(Ia).forEach(function (La) { Ka[La] = Ia[La]; });
Ka.origem = Ha.F.W(Ia.origem); Ka.ex = Ha.F.D(Ia.ex); Ka.ey = Ha.F.D(Ia.ey);
return Ha.nova(c().chapa(Ka), Ia.nome || Ia.papel, Ja);
};
Ha.cur = function (Ia) { return Ia && Ia.id != null && Ha.atual[Ia.id] ? Ha.atual[Ia.id] : Ia; };
Ha.ligar = function (Ia, Ja, Ka) {
var La = d(); if (!La) { Ha.avisos.push("As ligações (js/metalligacao.js) não carregaram."); return null; }
var Ma = String(Ea()), Na = {}; Object.keys(Ka || {}).forEach(function (Qa) { Na[Qa] = Ka[Qa] && Ka[Qa].tipo ? Ha.cur(Ka[Qa]) : Ka[Qa]; }); Na.lig = Ma;
var Oa = La.aplicar(Ia, Ja.map(Ha.cur), Na);
Ha.ligs.push({ tipo: Ia, ok: Oa.ok, resumo: Oa.ok ? Oa.resumo : Oa.motivo, avisos: Oa.ok ? Oa.avisos : [] });
if (!Oa.ok) { Ha.avisos.push(La.MACROS[Ia].rotulo + ": " + Oa.motivo); return null; }
var Pa = La.ops(Oa, Ea);
Pa.ops.forEach(function (Qa) {
Ha.ops.push(Qa);
if (Qa.op === "criar") { Qa.caixa.id = Qa.id; if (Ha.atual[Qa.id]) { Ha.atual[Qa.id] = p(Qa.caixa); } else if (Qa.caixa.metal && Qa.caixa.metal.kind !== "parafuso") Ha.linhas = Ha.linhas.concat(U(Qa.caixa)); }
if (Qa.op === "metalFuros" && Ha.atual[Qa.id]) { var Ra = Ha.atual[Qa.id]; Ra.metalFuros = q(Ra.metalFuros).filter(function (Sa) { return Sa.lig !== Qa.lig; }).concat(Qa.furos.map(function (Sa) { var Ta = p(Sa); Ta.lig = Qa.lig; return Ta; })); }
});
return Pa;
};
return Ha;
}
function U(Ea) {
var Fa = []; try {
c().solidos(Ea).forEach(function (Ga) { var Ha = Ga.poli.length; for (var Ia = 0; Ia < Ha; Ia++) { var Ja = Ga.poli[Ia], Ka = Ga.poli[(Ia + 1) % Ha]; Fa.push({ a: Ga.ponto(Ja[0], Ja[1], Ga.z0), b: Ga.ponto(Ka[0], Ka[1], Ga.z0), p: "chapa" }); } });
} catch (Ga) {}
return Fa;
}
function V(Ea, Fa, Ga) {
var Ha = x(Ea, Fa), Ia = w(Ga, Ea); if (Math.abs(Ia) < 1e-6) return { alma: 0, aba: 0 };
var Ja = function (Ka) { return Math.max(-75, Math.min(75, Ka)); };
return { alma: Ja(Math.atan(-w(Ga, Fa) / Ia) / D), aba: Ja(Math.atan(-w(Ga, Ha) / Ia) / D) };
}
function W(Ea) {
var Fa = k(Ea.gradeH, 0.025), Ga = k(Ea.gradeT, 0.003), Ha = k(Ea.gradeA, 0.03), Ia = k(Ea.gradeB, 0.1), Ja = k(Ea.gradeS, 0.005);
if (!(Ha > 0 && Ia > 0)) return 0;
return m(C * (Fa * Ga / Ha + Ja * Ja / Ia));
}
function X(Ea, Fa) {
if (!Ea || !Ea.metal) return Ea;
var Ga = W(Fa), Ha = Ea.metal.dim ? k(Ea.metal.dim.areaLiq, 0) : 0, Ia = o(Ga * Ha);
Ea.metal.grade = { h: k(Fa.gradeH, 0.025), t: k(Fa.gradeT, 0.003), a: k(Fa.gradeA, 0.03), b: k(Fa.gradeB, 0.1), s: k(Fa.gradeS, 0.005), kgm2: Ga, partida: true };
Ea.metal.papel = "Piso em grade";
Ea.massa = Ia; Ea.volume = o(Ia / C * 1e2) / 1e2;
Ea.medidas = Ea.medidas || {}; Ea.medidas.massa = Ia; Ea.medidas.volume = Ea.volume;
return Ea;
}
function Y(Ea, Fa, Ga) {
var Ha = b("MetalDetalhe", "./metaldetalhe.js"), Ia = Ea.pecas.length;
var Ja = Ga.preenchimento && Ga.preenchimento !== "travessas" ? b("MetalGuardas", "./metalguardas.js") : null;
if (Ha && Ha.ativo() && Ga.acabamento !== false) { var Ka = Ha.guardaCorpo(Ea, Fa, Ga, ja()); return Ka + (Ja && Ka ? Ja.preencher(Ea, Fa, Ga, ja(), Ia) : 0); }
var La = "gc-" + Ga.gid, Ma = N(Ga.montante), Na = N(Ga.corrimao), Oa = Ga.altura, Pa = [];
if (!Ma || !Na || Fa.length < 2) return 0;
var Qa = Ea.pecas.length, Ra = [], Sa = Fa.length > 3 && y(u(Fa[0], Fa[Fa.length - 1])) < 1e-3;
for (var Ta = 0; Ta + 1 < Fa.length; Ta++) {
var Ua = Fa[Ta], Va = Fa[Ta + 1], Wa = u(Va, Ua), Xa = Math.sqrt(Wa[0] * Wa[0] + Wa[2] * Wa[2]), Ya = y(Wa); if (!(Ya > 0.05)) continue;
var Za = Math.max(1, Math.ceil(Ya / Ga.espac - 1e-9));
for (var _a = 0; _a <= Za; _a++) { if (_a === 0 && Ta > 0) continue; if (Sa && Ta === Fa.length - 2 && _a === Za) continue; Ra.push(t(Ua, v(Wa, _a / Za))); }
Pa.push({ a: Ua, b: Va, Lh: Xa });
}
Ra.forEach(function (ab, bb) {
Ea.perfil({ origem: ab, ex: B, ey: [1, 0, 0], perfil: Ma, L: Oa, papel: "Montante do guarda-corpo", ifc: "IFCMEMBER", aco: Ga.aco || "ASTM A36", lig: La, nome: "Montante do guarda-corpo " + (bb + 1) }, "guarda");
});
Ga.alturas.forEach(function (ab) {
Pa.forEach(function (bb, cb) {
var db = t(bb.a, [0, ab, 0]), eb = t(bb.b, [0, ab, 0]), fb = z(u(eb, db)); if (!fb) return;
var gb = Math.abs(fb[1]) > 0.99 ? [1, 0, 0] : B;
Ea.perfil({ origem: db, ex: fb, ey: gb, perfil: Na, L: y(u(eb, db)), papel: Math.abs(ab - Oa) < 1e-6 ? "Travessa superior do guarda-corpo" : (Ga.corrimao2 && Ga.corrimao2.indexOf(ab) >= 0 ? "Corrimão" : "Travessa do guarda-corpo"),
ifc: "IFCRAILING", aco: Ga.aco || "ASTM A36", lig: La, nome: (Math.abs(ab - Oa) < 1e-6 ? "Guarda-corpo" : "Corrimão") + " a " + r(ab) + " m — trecho " + (cb + 1) }, "guarda");
});
});
if (Ga.rodape > 0) Pa.forEach(function (ab, bb) {
var cb = z(u(ab.b, ab.a)); if (!cb) return;
var db = z(u(B, v(cb, w(cb, B)))) || B, eb = y(u(ab.b, ab.a));
Ea.chapa({ origem: ab.a, ex: cb, ey: db, t: k(Ga.tRodape, 0.00475), ret: { L: eb, B: Ga.rodape }, papel: "Rodapé", aco: Ga.aco || "ASTM A36", lig: La, nome: "Rodapé — trecho " + (bb + 1) }, "rodape");
});
for (var $a = Qa; $a < Ea.pecas.length; $a++) Ea.pecas[$a].metal.acessorio = "guarda-corpo";
if (Ja) Ja.preencher(Ea, Fa, Ga, ja(), Qa);
return Ea.pecas.length - Qa;
}
function Z(Ea, Fa, Ga) {
var Ha = N(Ea.banzo), Ia = N(Ea.diagonal), Ja = N(Ea.montante);
var Ka = Math.round(Ea.paineis), La = Ea.vao, Ma = Ea.altura, Na = Ea.forma === "trapezoidal" ? Ea.alturaApoio : (Ea.forma === "triangular" ? 0 : Ma);
function Oa(qb) { return Ea.forma === "paralelos" ? Ma : Na + (Ma - Na) * (1 - Math.abs(2 * qb / La - 1)); }
var Pa = []; for (var Qa = 0; Qa <= Ka; Qa++) Pa.push(La * Qa / Ka);
var Ra = Ea.arranjo === "dupla" && [Ha, Ia, Ja].every(function (qb) { return qb.forma === "L"; });
var Sa = Ea.ligacoes && [Ha, Ia, Ja].every(function (qb) { return qb.forma === "L" || qb.forma === "U"; });
var Ta = k(Ea.tGusset, 0.0095);
function Ua(qb) { return qb.forma === "L" ? qb.b / 2 : (qb.forma === "U" ? qb.bf / 2 : 0); }
var Va = {}, Wa = [];
function Xa(qb, rb) { return qb === "T" && Oa(Pa[rb]) < 1e-6 ? "B" + rb : qb + rb; }
function Ya(qb, rb) { return [Pa[rb], qb === "T" ? Oa(Pa[rb]) : 0, 0]; }
function Za(qb) { return Va[qb] || (Va[qb] = { k: qb, barras: [] }); }
function _a(qb, rb, sb, tb, ub, vb, wb, xb) {
var yb = u(tb, sb), zb = y(yb); if (!(zb > 0.05)) return null;
var Ab = v(yb, 1 / zb), Bb = x([0, 0, 1], Ab), Cb = Ua(ub);
var Db = Fa.perfil({ origem: [sb[0], sb[1], Cb], ex: Ab, ey: Bb, perfil: ub, L: zb, papel: vb, ifc: "IFCMEMBER", aco: Ea.aco, nome: vb + " " + (Wa.length + 1) }, wb);
if (!Db) return null;
var Eb = { cx: Db, perf: ub, papel: vb }; Wa.push(Eb);
Za(qb).barras.push(Eb); Za(rb).barras.push(Eb); (xb || []).forEach(function (Fb) { Za(Fb).barras.push(Eb); });
return Eb;
}
function $a(qb, rb, sb) {
var tb = y(u(Ya(qb, sb), Ya(qb, rb))), ub = Math.max(1, Math.ceil(tb / 12 - 1e-9)), vb = [rb];
for (var wb = 1; wb < ub; wb++) vb.push(rb + Math.round((sb - rb) * wb / ub));
vb.push(sb);
for (var xb = 0; xb + 1 < vb.length; xb++) {
var yb = vb[xb], zb = vb[xb + 1], Ab = []; if (zb <= yb) continue;
for (var Bb = yb + 1; Bb < zb; Bb++) Ab.push(Xa(qb, Bb));
_a(Xa(qb, yb), Xa(qb, zb), Ya(qb, yb), Ya(qb, zb), Ha, qb === "T" ? "Banzo superior" : "Banzo inferior", "banzos", Ab);
}
}
$a("B", 0, Ka);
if (Ea.forma === "paralelos") $a("T", 0, Ka); else { $a("T", 0, Ka / 2); $a("T", Ka / 2, Ka); }
for (var ab = 0; ab <= Ka; ab++) {
var bb = Oa(Pa[ab]); if (bb < 0.15) continue;
if (Ea.tipo === "warren" && ab > 0 && ab < Ka) continue;
_a(Xa("B", ab), Xa("T", ab), Ya("B", ab), Ya("T", ab), Ja, "Montante", "montantes");
}
for (var cb = 0; cb < Ka; cb++) {
var db = (Pa[cb] + Pa[cb + 1]) / 2 < La / 2, eb, fb;
if (Ea.tipo === "pratt") { eb = db ? ["T", cb] : ["B", cb]; fb = db ? ["B", cb + 1] : ["T", cb + 1]; }
else if (Ea.tipo === "howe") { eb = db ? ["B", cb] : ["T", cb]; fb = db ? ["T", cb + 1] : ["B", cb + 1]; }
else { var gb = cb % 2 === 0; if (Ea.forma !== "paralelos" && !db) gb = !gb; eb = gb ? ["B", cb] : ["T", cb]; fb = gb ? ["T", cb + 1] : ["B", cb + 1]; }
var hb = Ya(eb[0], eb[1]), ib = Ya(fb[0], fb[1]);
if (Math.abs(hb[1] - ib[1]) < 0.05) continue;
_a(Xa(eb[0], eb[1]), Xa(fb[0], fb[1]), hb, ib, Ia, "Diagonal", "diagonais");
}
var jb = 0;
if (Sa) {
Object.keys(Va).forEach(function (qb) {
var rb = Va[qb].barras; if (rb.length < 2) return;
var sb = false;
for (var tb = 0; tb < rb.length && !sb; tb++) for (var ub = tb + 1; ub < rb.length; ub++) { var vb = c().membro(Fa.cur(rb[tb].cx)), wb = c().membro(Fa.cur(rb[ub].cx)); if (vb && wb && y(x(vb.X, wb.X)) > 0.05) { sb = true; break; } }
if (!sb) { Fa.avisos.push("Emenda do banzo no nó " + qb + ": a detalhar (cobrejunta ou solda)"); return; }
var xb = rb.slice().sort(function (yb, zb) { return (/Banzo/.test(yb.papel) ? 0 : 1) - (/Banzo/.test(zb.papel) ? 0 : 1); });
if (Fa.ligar("noTrelica", xb.map(function (yb) { return yb.cx; }), { t: Ta, parafuso: Ea.parafuso, parafusos: Ea.parafusos })) jb++;
});
} else if (Ea.ligacoes) Fa.avisos.push("Treliça de tubo: nós soldados direto (sem chapa) — detalhar a solda");
var kb = 0;
if (Ra) {
var lb = Fa.F.W([0, 0, -Ta / 2]), mb = Fa.F.D([0, 0, 1]);
var nb = function (qb) { return u(qb, v(mb, 2 * w(u(qb, lb), mb))); }, ob = function (qb) { return u(qb, v(mb, 2 * w(qb, mb))); };
Wa.slice().forEach(function (qb) {
var rb = Fa.cur(qb.cx), sb = rb.metal, tb = c().quadro(rb), ub = k(sb.L, 0), vb = k(sb.xRef, 0);
var wb = c().furosDe(rb).map(function (yb) { var zb = p(yb); zb.x = o(ub + vb - k(yb.x, 0)); delete zb.lig; return zb; });
var xb = c().perfil({ origem: t(nb(tb.O), v(ob(tb.X), ub)), ex: v(ob(tb.X), -1), ey: ob(tb.Y), perfil: sb.perfil, L: ub, furos: wb, papel: sb.papel, ifc: "IFCMEMBER", aco: sb.aco, nome: (sb.nome || sb.papel) + " (2ª cantoneira)" });
if (Fa.nova(xb, "2ª cantoneira")) kb++;
});
Fa.ops.forEach(function (qb, rb) {
if (qb.op !== "criar" || !qb.caixa || !qb.caixa.metal || qb.caixa.metal.kind !== "parafuso") return;
var sb = qb.caixa.metal, tb = c().quadro(qb.caixa), ub = 0;
Wa.forEach(function (wb) { if (ub) return; var xb = c().membro(Fa.cur(wb.cx)); if (xb && c().furosDoEixo(xb, tb.O, tb.X, 0, k(sb.aperto, 0), 0.003).length) ub = k(wb.perf.t, 0); });
if (!ub) return;
var vb = c().parafuso({ origem: tb.O, eixo: tb.X, aperto: k(sb.aperto, 0) + ub, id: sb.id, classe: sb.classe, arrCabeca: sb.arrCabeca, arrPorca: sb.arrPorca, lig: sb.lig });
if (vb.erro) return; vb.id = qb.id; Fa.ops[rb] = { op: "criar", id: qb.id, caixa: vb };
});
}
var pb = Fa.cont;
return { resumo: "Treliça " + ({ pratt: "Pratt", howe: "Howe", warren: "Warren", "warren-montantes": "Warren com montantes" })[Ea.tipo] + " " + Ea.forma + " — vão " + r(La) + " m, altura " + r(Ma) + " m, " + Ka + " painéis: " +
(pb.banzos || 0) + " banzos, " + (pb.diagonais || 0) + " diagonais, " + (pb.montantes || 0) + " montantes" + (Ra ? " (cantoneira dupla: +" + kb + " cantoneiras)" : "") + (jb ? ", " + jb + " nós com gusset" : ""),
medidas: { paineis: Ka, nos: Object.keys(Va).length, nosGusset: jb, dupla: Ra, alturaMeio: Oa(La / 2), alturaApoio: Oa(0) } };
}
function _(Ea, Fa, Ga) {
var Ha = g(); if (!Ha || !Ha.escadaCalc) return { erro: "As regras da escada (js/bimarq.js) não carregaram." };
var Ia = Ea.largura, Ja = E(), Ka = String(Ga()), La = Ea.norma && Ea.forma !== "caracol" ? i() : null, Ma = null, Na;
if (La) {
var Oa = Ea.nDegrau > 0 ? { n: Ea.nDegrau, p: Ea.pDegrau } : {}; if (Ea.anguloMin > 0) Oa.anguloMin = Ea.anguloMin;
Ma = La.degraus(Ea.desnivel, Ea.norma, Oa); if (!Ma.ok) return { erro: Ma.motivo };
Na = { ok: true, n: Ma.n, e: Ma.e, p: Ma.p, blondel: Ma.blondel, regra: Ea.norma, avisos: [] };
} else Na = Ha.escadaCalc(Ea.desnivel, { regra: Ea.regra === "blondel" ? "blondel" : "tipo", largura: Ea.forma === "caracol" ? null : Ia });
if (!Na.ok) return { erro: Na.motivo };
var Pa = Na.n, Qa = Na.e, Ra = Na.p, Sa = Math.atan(Qa / Ra), Ta = Math.cos(Sa);
Na.avisos.forEach(function (xc) { Fa.avisos.push(xc); });
var Ua = Ea.degrau !== "grade", Va = Ea.degrau === "dobrada", Wa = k(Ea.abaDegrau, 0.05), Xa = Ua ? k(Ea.tDegrau, Va ? 0.00475 : 0.00635) : k(Ea.gradeH, 0.025), Ya = null;
if (Ma && Ua && i() && i().espessuraDegrau && Ea.tDegrauAuto !== false && Ea.forma !== "caracol") {
var Za = i().espessuraDegrau(Ia, Ra, null, Va ? { material: "dobrada", aba: Wa } : null);
if (Za.ok) { Ya = Za.t; Xa = Za.t; Fa.avisos.unshift("Degrau em chapa" + (Va ? " dobrada (aba de " + r(Wa * 100, 0) + " cm)" : "") + ": " + r(Xa * 1000, 2) + " mm escolhida para passar a flexão (2,5 kN) e a flecha (W/300) com " + r(Ia) + " m de largura"); }
else Fa.avisos.unshift("SUGESTÃO: degrau em GRADE — " + Za.motivo);
}
var _a = !Ua ? W(Ea) * 9.81 / 1000 : (Va ? 78.5 * Xa * (Ra + 2 * Wa) / Ra : 78.5 * Xa * 1.07);
var $a = Ea.longarinaTipo !== "chapa", ab = $a ? N(Ea.longarina) : null;
var bb = $a ? ab.d : k(Ea.hLongarina, 0.25), cb = $a ? ab.bf : k(Ea.tLongarina, 0.0125);
var db = [Ja.guarda].concat(Ja.corrimaos), eb = function (xc) {
var yc = { gid: xc, montante: Ea.montante, corrimao: Ea.corrimao, altura: Ja.guarda, alturas: db, corrimao2: Ja.corrimaos, espac: Ea.espac, aco: Ea.aco, rodape: Ea.rodape ? k(Ea.hRodape, 0.2) : 0, tRodape: Ea.tRodape };
if (Ea.preenchimento && Ea.preenchimento !== "travessas") {
var zc = N(Ea.corrimao), Ac = zc && zc.D ? zc.D / 2 : 0.024, Bc = k(Ea.hInferior, 0) > 0 ? k(Ea.hInferior, 0) : 0.05; if (yc.rodape > 0) Bc = Math.max(Bc, yc.rodape + Ac + 0.005);
yc.alturas = [Ja.guarda, o(Ja.guarda - 0.10), o(Bc)].concat(Ja.corrimaos); yc.preenchimento = Ea.preenchimento; yc.vaoBarras = Ea.vaoBarras; yc.barraD = Ea.barraD; yc.hInferior = Bc;
}
return yc; };
var fb = Ea.norma === "nbr9050" ? 0.30 : 0, gb = false;
var hb = Ea.guarda === "nenhum" ? [] : (Ea.guarda === "um" ? [1] : [1, -1]);
var ib = 0, jb = [], kb = [];
function lb(xc, yc, zc) {
var Ac = Fa.F; Fa.F = xc;
var Bc = Fa.chapa(yc, "degraus"); Fa.F = Ac;
if (Bc && !Ua) X(Bc, Ea);
if (Bc) Bc.metal.papel = Ua ? (zc || "Degrau em chapa xadrez") : "Degrau em grade";
return Bc;
}
function mb(xc, yc, zc, Ac) {
var Bc = Fa.F; Fa.F = xc;
var Cc = [[yc + Xa / 2, zc - Wa], [yc + Xa / 2, zc - Xa / 2], [yc + Ra - Xa / 2, zc - Xa / 2], [yc + Ra - Xa / 2, zc - Wa]];
var Dc = Fa.perfil({ origem: [yc + Ra / 2, zc - Wa / 2, -Ia / 2], ex: [0, 0, 1], ey: [0, 1, 0], perfil: { forma: "dobrada", pts: Cc, t: Xa, ri: Xa, tipo: "degrau" }, L: Ia, papel: "Degrau em chapa dobrada", ifc: "IFCMEMBER", aco: Ea.aco, nome: Ac }, "degraus");
Fa.F = Bc;
return Dc;
}
function nb(xc, yc, zc) {
ib++;
var Ac = Fa.F; Fa.F = xc;
var Bc = (yc - 1) * Ra;
for (var Cc = 1; Cc < yc; Cc++) {
if (Va) mb(xc, (Cc - 1) * Ra, Cc * Qa, "Degrau " + Cc + " — lance " + ib);
else lb(xc, { origem: [(Cc - 1) * Ra, Cc * Qa, -Ia / 2], ex: [1, 0, 0], ey: [0, 0, 1], t: Xa, ret: { L: Ra, B: Ia }, papel: "Degrau", aco: Ea.aco, nome: "Degrau " + Cc + " — lance " + ib });
if (Ea.espelho && Cc * Qa - Xa - (Cc - 1) * Qa > 0.02) Fa.chapa({ origem: [(Cc - 1) * Ra, (Cc - 1) * Qa, -Ia / 2], ex: [0, 1, 0], ey: [0, 0, 1], t: k(Ea.tEspelho, 0.003), ret: { L: Qa - Xa, B: Ia }, papel: "Espelho", aco: Ea.aco, nome: "Espelho " + Cc + " — lance " + ib }, "espelhos");
}
var Dc = [Math.cos(Sa), Math.sin(Sa), 0], Ec = [-Math.sin(Sa), Math.cos(Sa), 0];
var Fc = function (Nc) { return Qa + Qa / Ra * Nc - bb / (2 * Ta); };
var Gc = (bb / (2 * Ta) - Qa) * Ra / Qa, Hc = [Gc, 0, 0], Ic = [Bc, Fc(Bc), 0], Jc = y(u(Ic, Hc)), Kc = { F: xc, uA: Gc, uTop: Bc, nR: yc, yC: k(xc.yC, 0), pecas: [] };
jb.push(Kc);
[1, -1].forEach(function (Nc) {
if ($a) {
var Oc = Nc * (Ia / 2 + ab.bf / 2), Pc = Nc > 0 ? [Hc[0], Hc[1], Oc] : [Ic[0], Ic[1], Oc], Qc = Nc > 0 ? Dc : v(Dc, -1);
var Rc = V(Qc, Ec, Nc > 0 ? B : [1, 0, 0]), Sc = V(Qc, Ec, Nc > 0 ? [1, 0, 0] : B);
Kc.pecas.push(Fa.perfil({ origem: Pc, ex: Qc, ey: Ec, perfil: ab, L: Jc, cortes: { almaIni: Rc.alma, almaFim: Sc.alma }, papel: "Longarina", ifc: "IFCMEMBER", aco: Ea.aco, nome: "Longarina " + (Nc > 0 ? "esquerda" : "direita") + " — lance " + ib }, "longarinas"));
if (Ea.apoioBase && ib === 1) Fa.chapa({ origem: [Hc[0] - 0.05, 0, Oc - 0.10], ex: [1, 0, 0], ey: [0, 0, 1], t: 0.0125, ret: { L: 0.25, B: 0.20 }, furos: [{ u: 0.18, v: 0.05, db: 18, tipo: "padrao" }, { u: 0.18, v: 0.15, db: 18, tipo: "padrao" }], papel: "Chapa de apoio da longarina", aco: "ASTM A36", nome: "Chapa de apoio da longarina " + (Nc > 0 ? "esquerda" : "direita") }, "apoios");
} else {
var Tc = bb, Uc = -Ra, Vc = (Tc / Ta - Qa) * Ra / Qa, Wc = function (Yc) { return Qa + Qa / Ra * Yc - Tc / Ta; };
var Xc = [[Uc, 0], [Vc, 0], [Bc, Wc(Bc)], [Bc, Qa + Qa / Ra * Bc]];
Fa.chapa({ origem: [0, 0, Nc > 0 ? Ia / 2 : -Ia / 2 - cb], ex: [1, 0, 0], ey: B, t: cb, contorno: Xc, papel: "Longarina em chapa", aco: Ea.aco, nome: "Longarina em chapa " + (Nc > 0 ? "esquerda" : "direita") + " — lance " + ib }, "longarinas");
}
});
(zc || []).forEach(function (Nc) {
var Oc = Nc * (Ia / 2 + cb / 2), Pc = 0.1, Qc = Bc - 0.1;
if (Qc - Pc < 0.2) return;
var Rc = fb > 0 ? [[-Ra - fb, 0, Oc], [-Ra, 0, Oc], [Bc, yc * Qa, Oc], [Bc + fb, yc * Qa, Oc]] : [[Pc, Qa + Qa / Ra * Pc, Oc], [Qc, Qa + Qa / Ra * Qc, Oc]];
Y(Fa, Rc, eb(Ka + "-" + ib + (Nc > 0 ? "e" : "d")));
});
if (Ea.norma === "nbr9050" && Ia > 2.40 + 1e-9) {
var Lc = Fa.pecas.length;
Y(Fa, [[-Ra - fb, 0, 0], [-Ra, 0, 0], [Bc, yc * Qa, 0], [Bc + fb, yc * Qa, 0]], { gid: Ka + "-ci" + ib, montante: Ea.corrimao, corrimao: Ea.corrimao, altura: Ja.corrimaos[0], alturas: Ja.corrimaos.slice(), corrimao2: Ja.corrimaos.slice(), espac: Math.max(Ea.espac, 1.5), aco: Ea.aco });
for (var Mc = Lc; Mc < Fa.pecas.length; Mc++) Fa.pecas[Mc].metal.papel = /Montante/.test(Fa.pecas[Mc].metal.papel) ? "Montante do corrimão intermediário" : "Corrimão intermediário";
gb = true;
}
Fa.F = Ac;
return { uTop: Bc, yTopo: yc * Qa };
}
function ob(xc, yc, zc, Ac, Bc, Cc, Dc, Ec) {
var Fc = N(Ea.patamarPerfil), Gc = N(Ea.pilarete), Hc = Bc - Xa;
[[xc, zc, yc, zc], [yc, Ac, xc, Ac], [xc, Ac, xc, zc], [yc, zc, yc, Ac]].forEach(function (Lc, Mc) {
Fa.barra([Lc[0], Hc, Lc[1]], [Lc[2], Hc, Lc[3]], { ferr: "viga", cat: Fc ? Fc.cat : Ea.patamarPerfil, just: "topo", lado: "esquerda", papel: "Viga do patamar", aco: Ea.aco, nome: "Viga do patamar " + (Mc + 1) }, "patamar");
});
var Ic = lb(Fa.F, { origem: [xc, Bc, zc], ex: [1, 0, 0], ey: [0, 0, 1], t: Va ? Math.max(Xa, 0.00635) : Xa, ret: { L: yc - xc, B: Ac - zc }, papel: "Piso do patamar", aco: Ea.aco, nome: "Piso do patamar" }, "Piso do patamar em chapa xadrez");
if (Ic) Ic.metal.papel = Ua ? "Piso do patamar em chapa xadrez" : "Piso do patamar em grade";
var Jc = Hc - (Fc ? Fc.d : 0.15);
Cc.forEach(function (Lc, Mc) { Fa.barra([Lc[0], 0, Lc[1]], [Lc[0], Hc, Lc[1]], { ferr: "pilar", cat: Gc ? Gc.cat : Ea.pilarete, papel: "Pilarete do patamar", aco: Ea.aco, nome: "Pilarete do patamar " + (Mc + 1) }, "pilaretes"); });
if (Cc.length) { var Kc = { F: Fa.F, cantos: Cc, yB: Hc, Lp: Math.abs(yc - xc) }; if (Ec) Object.keys(Ec).forEach(function (Lc) { Kc[Lc] = Ec[Lc]; }); kb.push(Kc); }
if (Ea.guarda !== "nenhum") Dc.forEach(function (Lc, Mc) { Y(Fa, [[Lc[0], Bc, Lc[1]], [Lc[2], Bc, Lc[3]]], eb(Ka + "-pt" + Mc)); });
}
var pb = Fa.F, qb = {}, rb = 1, sb = Ea.desnivel, tb = 0, ub = 0;
if (Ea.forma === "reta") {
qb = nb(pb, Pa, hb);
} else if (Ea.forma === "patamares") {
var vb = Ea.lanceMax > 0 ? Ea.lanceMax : (Ea.norma === "nbr9050" ? 3.20 : (Ea.norma === "emergencia" ? 3.70 : 3.00));
var wb = Math.max(1, Math.ceil(Ea.desnivel / vb - 1e-9));
if (Ea.nPatamares > 0) wb = Math.max(wb, Math.round(Ea.nPatamares) + 1);
while (wb < Pa && Math.ceil(Pa / wb) * Qa > vb + 1e-9) wb++;
var xb = Math.floor(Pa / wb), yb = Pa % wb, zb = Ea.patamarComp > 0 ? Ea.patamarComp : Math.max(Ia, Ea.norma === "nbr9050" ? 1.20 : (Ea.norma === "emergencia" ? 1.10 : 0.80));
if (xb < 2) return { erro: "Lances curtos demais (menos de 2 espelhos): aumente a altura máxima por lance ou use a escada reta." };
var Ab = 0, Bb = 0;
sb = 0;
for (var Cb = 0; Cb < wb; Cb++) {
var Db = pb.filho([Ab, Bb, 0], 0); Db.yC = Bb;
var Eb = xb + (Cb < yb ? 1 : 0), Fb = nb(Db, Eb, hb);
Bb += Eb * Qa; sb = Math.max(sb, Eb * Qa);
if (Cb < wb - 1) {
var Gb = Ab + Fb.uTop, Hb = Gb + zb;
ob(Gb, Hb, -Ia / 2, Ia / 2, Bb, [[Gb, -Ia / 2], [Gb, Ia / 2], [Hb, -Ia / 2], [Hb, Ia / 2]], hb.map(function (xc) { return [Gb, xc * Ia / 2, Hb, xc * Ia / 2]; }));
Ab = Hb;
} else Ab += Fb.uTop;
}
rb = wb; tb = zb; ub = Ia;
qb = { uTop: Ab, yTopo: Pa * Qa };
}
if ((Ea.forma === "reta" || Ea.forma === "patamares") && Ea.patamarTopo > 0.2) {
var Ib = qb.uTop, Jb = Ib + Ea.patamarTopo, Kb = Pa * Qa;
if (Ea.patamarTopoFix) ob(Ib, Jb, -Ia / 2, Ia / 2, Kb, [[Ib, -Ia / 2], [Ib, Ia / 2], [Jb, -Ia / 2], [Jb, Ia / 2]], hb.map(function (xc) { return [Ib, xc * Ia / 2, Jb, xc * Ia / 2]; }), { topo: true, u0: Ib, u1: Jb, yT: Kb, fix: Ea.patamarTopoFix });
else ob(Ib, Jb, -Ia / 2, Ia / 2, Kb, [[Jb, -Ia / 2], [Jb, Ia / 2]], hb.map(function (xc) { return [Ib, xc * Ia / 2, Jb, xc * Ia / 2]; }));
}
if (Ea.forma === "reta" || Ea.forma === "patamares") {
} else if (Ea.forma === "L" || Ea.forma === "U") {
var Lb = Math.ceil(Pa / 2), Mb = Pa - Lb;
if (Mb < 2) return { erro: "Desnível pequeno para escada em " + Ea.forma + ": use a reta." };
var Nb = Ea.virar !== "direita", Ob = Nb ? 1 : -1, Pb = Lb * Qa;
rb = 2; sb = Math.max(Lb, Mb) * Qa; tb = Ia; ub = Ea.forma === "U" ? 2 * Ia + Ea.vao : Ia;
var Qb = nb(pb, Lb, hb.length === 2 ? [1, -1] : (hb.length ? [-Ob] : []));
if (Ea.forma === "L") {
var Rb = Qb.uTop + Ia;
var Sb = pb.filho([Qb.uTop + Ia / 2, Pb, Ob * Ia / 2], -Ob * 90);
nb(Sb, Mb, hb.length === 2 ? [1, -1] : (hb.length ? [Ob > 0 ? -1 : 1] : []));
ob(Qb.uTop, Rb, -Ia / 2, Ia / 2, Pb, [[Rb, -Ob * Ia / 2]], [[Rb, -Ob * Ia / 2, Rb, Ob * Ia / 2], [Qb.uTop, -Ob * Ia / 2, Rb, -Ob * Ia / 2]]);
} else {
var Tb = Ia, Ub = Ob * (Ia / 2 + Ea.vao + Ia), Vb = Qb.uTop + Tb;
var Wb = pb.filho([Qb.uTop, Pb, Ob * (Ia + Ea.vao)], 180);
nb(Wb, Mb, hb.length === 2 ? [1, -1] : (hb.length ? [Ob > 0 ? -1 : 1] : []));
var Xb = Math.min(-Ob * Ia / 2, Ub), Yb = Math.max(-Ob * Ia / 2, Ub);
ob(Qb.uTop, Vb, Xb, Yb, Pb, [[Vb, Xb], [Vb, Yb]], [[Vb, Xb, Vb, Yb], [Qb.uTop, Xb, Vb, Xb], [Qb.uTop, Yb, Vb, Yb]]);
}
qb = { uTop: Qb.uTop, yTopo: Pa * Qa };
} else {
var Zb = N(Ea.mastro), _b = (Zb.D || Zb.b || 0.15) / 2, $b = Ea.raio, ac = Ra / Ea.raioLinha, bc = Ea.sentido === "horario" ? -1 : 1;
var cc = Fa.perfil({ origem: [0, 0, 0], ex: B, ey: [1, 0, 0], perfil: Zb, L: Ea.desnivel + Ja.guarda, papel: "Mastro", ifc: "IFCCOLUMN", aco: Ea.aco, nome: "Mastro da escada caracol" }, "mastro");
var dc = [];
for (var ec = 1; ec < Pa; ec++) {
var fc = bc * (ec - 1) * ac, gc = bc * ec * ac, hc = [], ic;
for (ic = 0; ic <= 4; ic++) { var jc = fc + (gc - fc) * ic / 4; hc.push([$b * Math.cos(jc), $b * Math.sin(jc)]); }
for (ic = 2; ic >= 0; ic--) { var kc = fc + (gc - fc) * ic / 2; hc.push([_b * Math.cos(kc), _b * Math.sin(kc)]); }
var lc = lb(pb, { origem: [0, ec * Qa, 0], ex: [1, 0, 0], ey: [0, 0, 1], t: Xa, contorno: hc, papel: "Degrau", aco: Ea.aco, nome: "Degrau " + ec + " (caracol)" });
if (lc && cc) { lc.metal.soldadaEm = cc.id; lc.metal.solda = { tipo: "filete", perna: 5, lados: "ambos", comprimento: o(2 * (Xa + _b * Math.abs(gc - fc))), campo: false }; }
var mc = (fc + gc) / 2; dc.push([($b - 0.04) * Math.cos(mc), ec * Qa, ($b - 0.04) * Math.sin(mc)]);
}
if (Ea.guarda !== "nenhum" && dc.length >= 2) Y(Fa, dc, eb(Ka + "-c"));
qb = { voltas: n((Pa - 1) * ac / (2 * Math.PI)), angulo: m((Pa - 1) * ac / D) };
if ((Pa - 1) * ac > 2 * Math.PI * 1.05) Fa.avisos.push("Caracol com " + r((Pa - 1) * ac / D, 0) + "° de giro: confira a passagem livre (altura de cabeça) sobre os degraus de baixo");
}
var nc = null, oc = j();
if (oc && oc.desenhar && $a && (Ea.forma === "reta" || Ea.forma === "patamares") && (Ea.fixPe || Ea.fixTopo)) {
var pc = p(Ea); if (pc.fixPe === "auto") pc.fixPe = "ancorada"; if (pc.fixTopo === "auto") pc.fixTopo = pc.fixPe === "apoiada" ? "ancorada" : "apoiada";
nc = oc.desenhar(Fa, ja(), { p: pc, lances: jb, patamares: kb, e: Qa, pp: Ra, W: Ia, bL: cb, dL: bb, al: Sa, gid: Ka, gPiso: _a, qPiso: i() ? i().sobrecarga(Ea.usoPiso).q : 2.5 });
}
Fa.avisos.push("Guarda-corpo a " + r(Ja.guarda) + " m e corrimão a " + r(Ja.corrimaos[0]) + " e " + r(Ja.corrimaos[1]) + " m: " + Ja.fonte);
if (Ma) Fa.avisos.push("Degrau pela norma: " + Ma.ref);
if (!Ua) Fa.avisos.push("Grade: " + r(W(Ea), 1) + " kg/m² pela geometria (barra portante " + s(Ea.gradeH) + " × " + r(Ea.gradeT * 1000, 1) + " mm a cada " + s(Ea.gradeA) + " cm) — valor de partida, conferir com o fabricante");
Fa.avisos.push("Fixação dos degraus nas longarinas (cantoneira ou solda): a detalhar");
var qc = Fa.cont, rc = { tDegrauEscolhida: Ya, n: Pa, e: Qa, p: Ra, blondel: o(2 * Qa + Ra), dentroBlondel: 2 * Qa + Ra >= 0.63 - 1e-9 && 2 * Qa + Ra <= 0.64 + 1e-9, regra: Na.regra, angulo: qb.angulo, voltas: qb.voltas, guarda: Ja.guarda, corrimaos: Ja.corrimaos, lances: rb };
var sc = N(Ea.corrimao), tc = i() ? i().sobrecarga(Ea.usoPiso).q : 2.5;
rc.acesso = { tipo: Ea.norma === "nr12-ingreme" ? "escada-ingreme" : "escada", perfil: Ea.norma || "nr12", forma: Ea.forma, desnivel: Ea.desnivel, largura: Ia, e: Qa, p: Ra, n: Pa, lances: rb,
desnivelEntrePatamares: o(sb), patamar: rb > 1 ? { comprimento: tb, largura: ub } : null, alturaLivre: null,
guarda: { ladosLivres: Math.max(0, 2 - Math.round(k(Ea.paredeLados, 0))), ladosProtegidos: hb.length, altura: Ja.guarda, alturas: Ja.corrimaos.slice(), rodape: Ea.rodape ? k(Ea.hRodape, 0.2) : 0, espacMontantes: Ea.espac, superiorPlano: sc ? sc.forma !== "tubo-circ" : null, publico: !!Ea.publico },
corrimao: { alturas: Ja.corrimaos.slice(), lados: hb.length, diametro: sc && sc.forma === "tubo-circ" ? sc.D : null, prolongamento: fb, intermediario: gb } };
var uc = q(Fa._preench).filter(function (xc) { return xc && xc.tipo && xc.tipo !== "travessas"; });
if (uc.length) { rc.acesso.guarda.vaoLuz = o(Math.max.apply(null, uc.map(function (xc) { return k(xc.vaoLuz, 0); }))); rc.acesso.guarda.vaoInferior = o(Math.max.apply(null, uc.map(function (xc) { return k(xc.vaoInferior, 0); }))); rc.acesso.guarda.preenchimento = uc[0].tipo; rc.acesso.guarda.alturas = Ja.corrimaos.slice().concat([o(Ja.guarda - 0.10)]); }
var vc = [], wc = [];
if (Ea.forma !== "caracol") {
if ($a) vc.push({ tipo: "longarina", perfil: Ea.longarina, aco: Ea.aco, e: Qa, p: Ra, Lh: (Math.ceil(Pa / Math.max(1, rb)) - 1) * Ra, largura: Ia, gPiso: _a, q: tc, qRef: "NBR 6120:2019, Tabela 10" });
else wc.push("não verificado: longarina em chapa (verificar a chapa como viga inclinada à parte)");
vc.push({ tipo: "degrau", material: Va ? "dobrada" : (Ua ? "chapa" : "grade"), aco: "ASTM A36", t: Xa, aba: Wa, vao: Ia, p: Ra, gradeH: Ea.gradeH, gradeT: Ea.gradeT, gradeA: Ea.gradeA, q: tc });
if (uc.length) vc.push({ tipo: "preenchimento", preenchimento: uc[0].tipo, uso: Ea.usoGuarda, espac: Ea.espac, barraD: Ea.barraD, passo: o(rc.acesso.guarda.vaoLuz + k(Ea.barraD, 0.016)), hFaixa: o(Ja.guarda - 0.10 - 0.05), corrimao: Ea.corrimao, aco: Ea.aco });
if (rb > 1 && N(Ea.patamarPerfil)) vc.push({ tipo: "viga", nome: "Viga do patamar", perfil: Ea.patamarPerfil, aco: Ea.aco, L: Math.max(tb, ub), faixa: Math.min(tb, ub) / 2, q: tc, gPiso: 0.6, travadaPeloPiso: true });
if (Ea.patamarTopoFix && Ea.patamarTopo > 0.2 && N(Ea.patamarPerfil)) vc.push({ tipo: "viga", nome: "Viga do patamar de topo", perfil: Ea.patamarPerfil, aco: Ea.aco, L: Math.max(Ea.patamarTopo, Ia), faixa: Math.min(Ea.patamarTopo, Ia) / 2, q: tc, gPiso: 0.6, travadaPeloPiso: true });
if (nc) { nc.itens.forEach(function (xc) { vc.push(xc); }); q(nc.naoVerificados).forEach(function (xc) { wc.push(xc); }); wc.push("não verificado: ligação degrau × longarina" + (Ea.fixPe ? "" : "; base da escada (sem fixação configurada no pé)") + (Ea.fixTopo ? "" : "; chegada no topo (sem fixação configurada)")); if (rb > 1) wc.push("não verificado: as ligações das vigas do patamar"); }
else { wc.push("não verificado: ligação degrau × longarina e base da escada (chumbadores)"); if (rb > 1) wc.push("não verificado: pilaretes do patamar (compressão) e as ligações do patamar"); }
} else wc.push("não verificado: escada caracol — mastro, degraus em balanço e a solda no mastro");
if (hb.length && N(Ea.montante)) vc.push({ tipo: "montante", perfil: Ea.montante, corrimao: Ea.corrimao, aco: Ea.aco, uso: Ea.usoGuarda, espac: Ea.espac });
rc.dim = { itens: vc, naoVerificados: wc, criticos: (nc ? q(nc.criticos) : []).concat(q(Ea.criticosExtra)) };
if (nc) rc.fixacao = { pe: Ea.fixPe || null, topo: Ea.fixTopo || null, resumo: nc.resumo };
return { resumo: "Escada " + ({ reta: "reta", patamares: "reta com " + (rb - 1) + " patamar(es)", L: "em L", U: "em U", caracol: "caracol" })[Ea.forma] + " — desnível " + r(Ea.desnivel) + " m: " + Pa + " espelhos de " + s(Qa) + " cm, piso de " + s(Ra) + " cm (2e + p = " + s(2 * Qa + Ra) + " cm" +
(Ma ? ", " + Ma.ref : (Na.blondel >= 0.63 - 1e-9 && Na.blondel <= 0.64 + 1e-9 ? ", dentro de Blondel" : ", fora de 63 a 64 cm")) + "); " + (qc.degraus || 0) + " degraus" + (qc.longarinas ? ", " + qc.longarinas + " longarinas" : "") + (qc.guarda ? ", " + qc.guarda + " peças de guarda-corpo" : "") + (nc && nc.resumo.length ? "; fixação — " + nc.resumo.join("; ") : ""),
medidas: rc };
}
function $(Ea, Fa, Ga) {
var Ha = Ea.direcao !== "z", Ia = Ha ? Ea.Lx : Ea.Lz, Ja = Ha ? Ea.Lz : Ea.Lx, Ka = Math.round(Ha ? Ea.vaosX : Ea.vaosZ), La = Math.round(Ha ? Ea.vaosZ : Ea.vaosX), Ma = Ea.altura;
function Na(xb, yb, zb) { return Ha ? [xb, yb, zb] : [zb, yb, xb]; }
var Oa = [], Pa = [], Qa, Ra;
for (Qa = 0; Qa <= Ka; Qa++) Oa.push(o(Ia * Qa / Ka));
for (Ra = 0; Ra <= La; Ra++) Pa.push(o(Ja * Ra / La));
var Sa = {}, Ta = Ea.aco;
for (Qa = 0; Qa <= Ka; Qa++) for (Ra = 0; Ra <= La; Ra++) {
if (Ea.semPilares) continue;
Sa[Qa + ":" + Ra] = Fa.barra(Na(Oa[Qa], 0, Pa[Ra]), Na(Oa[Qa], Ma, Pa[Ra]), { ferr: "pilar", cat: Ea.pilar, giro: Ha ? 0 : 90, papel: "Pilar", ifc: "IFCCOLUMN", aco: Ta, nome: "Pilar " + (Qa + 1) + "-" + String.fromCharCode(65 + Ra) }, "pilares");
}
for (Ra = 0; Ra <= La; Ra++) for (Qa = 0; Qa < Ka; Qa++)
Fa.barra(Na(Oa[Qa], Ma, Pa[Ra]), Na(Oa[Qa + 1], Ma, Pa[Ra]), { ferr: "viga", cat: Ea.principal, just: "topo", papel: "Viga principal", ifc: "IFCBEAM", aco: Ta, nome: "Viga principal " + String.fromCharCode(65 + Ra) + (Qa + 1) }, "principais");
var Ua = [];
for (Qa = 0; Qa < Ka; Qa++) {
var Va = Oa[Qa + 1] - Oa[Qa], Wa = Math.max(1, Math.ceil(Va / Ea.espSec - 1e-9));
for (var Xa = 0; Xa < Wa; Xa++) Ua.push(o(Oa[Qa] + Va * Xa / Wa));
}
Ua.push(Oa[Ka]);
Ua.forEach(function (xb, yb) {
for (var zb = 0; zb < La; zb++)
Fa.barra(Na(xb, Ma, Pa[zb]), Na(xb, Ma, Pa[zb + 1]), { ferr: "viga", cat: Ea.secundaria, just: "topo", papel: "Viga secundária", ifc: "IFCBEAM", aco: Ta, nome: "Viga secundária " + (yb + 1) + "-" + String.fromCharCode(65 + zb) }, "secundarias");
});
var Ya = Ea.piso === "grade" ? Ea.gradeH : (Ea.piso === "deck" ? Ea.tDeck : Ea.tPiso), Za = 0;
if (Ea.piso !== "nenhum") {
for (var _a = 0; _a + 1 < Ua.length; _a++) for (var $a = 0; $a < La; $a++) {
var ab = Pa[$a], bb = Pa[$a + 1], cb = Math.max(1, Math.ceil((bb - ab) / Ea.painelMax - 1e-9));
for (var db = 0; db < cb; db++) {
var eb = ab + (bb - ab) * db / cb, fb = ab + (bb - ab) * (db + 1) / cb, gb = Na(Ua[_a], Ma + Ya, eb);
var hb = Fa.chapa({ origem: gb, ex: [1, 0, 0], ey: [0, 0, 1], t: Ya, ret: Ha ? { L: Ua[_a + 1] - Ua[_a], B: fb - eb } : { L: fb - eb, B: Ua[_a + 1] - Ua[_a] },
papel: Ea.piso === "deck" ? "Steel deck" : "Piso em chapa xadrez", aco: Ea.piso === "deck" ? "ZAR 280" : "ASTM A36", nome: "Piso " + (++Za) }, "piso");
if (hb && Ea.piso === "grade") X(hb, Ea);
}
}
if (Ea.piso === "deck") Fa.avisos.push("Steel deck: a chapa entra PLANA (peso da chapa lisa de " + r(Ea.tDeck * 1000, 2) + " mm); a fôrma trapezoidal, o concreto e a armadura vêm do catálogo do fabricante — conferir");
if (Ea.piso === "grade") Fa.avisos.push("Grade: " + r(W(Ea), 1) + " kg/m² pela geometria (barra portante " + s(Ea.gradeH) + " × " + r(Ea.gradeT * 1000, 1) + " mm a cada " + s(Ea.gradeA) + " cm) — valor de partida, conferir com o fabricante");
}
var ib = E(), jb = String(Ga()), kb = Ma + (Ea.piso !== "nenhum" ? Ya : 0), lb = Math.max(0, Math.round(Ea.travessas)), mb = [ib.guarda];
if (Ea.intermediaria > 0) { mb.push(n(Ea.intermediaria)); lb = 1; }
else for (var nb = 1; nb <= lb; nb++) mb.push(n(ib.guarda * nb / (lb + 1)));
var ob = { frente: [[0, 0], [Ea.Lx, 0]], fundo: [[0, Ea.Lz], [Ea.Lx, Ea.Lz]], esquerda: [[0, 0], [0, Ea.Lz]], direita: [[Ea.Lx, 0], [Ea.Lx, Ea.Lz]] }, pb = 0;
var qb = null;
Object.keys(ob).forEach(function (xb) {
if (!Ea[xb]) return; var yb = ob[xb], zb = { montante: Ea.montante, corrimao: Ea.corrimao, altura: ib.guarda, alturas: mb, espac: Ea.espac, aco: "ASTM A36", rodape: Ea.rodape ? k(Ea.hRodape, 0.2) : 0, tRodape: Ea.tRodape };
var Ab = [yb[0][0], kb, yb[0][1]], Bb = [yb[1][0], kb, yb[1][1]], Cb = y(u(Bb, Ab)), Db = [[Ab, Bb]];
if (Ea.abertura === xb && Cb > k(Ea.aberturaLarg, 0.9) + 0.2) {
var Eb = v(u(Bb, Ab), 1 / Cb), Fb = Math.max(0.1, Math.min(Cb - 0.1 - Ea.aberturaLarg, k(Ea.aberturaPos, 0.5) * Cb - Ea.aberturaLarg / 2));
var Gb = t(Ab, v(Eb, Fb)), Hb = t(Ab, v(Eb, Fb + Ea.aberturaLarg));
Db = [[Ab, Gb], [Hb, Bb]]; qb = { lado: xb, a: Gb, b: Hb, largura: Ea.aberturaLarg };
}
Db.forEach(function (Ib, Jb) { if (y(u(Ib[1], Ib[0])) > 0.05) { var Kb = p(zb); Kb.gid = jb + "-" + xb + Jb; pb += Y(Fa, [Ib[0], Ib[1]], Kb); } });
});
if (pb) Fa.avisos.push("Guarda-corpo a " + r(ib.guarda) + " m com " + lb + " travessa(s) intermediária(s): conferir a norma do uso (NBR 14718, NR-12…)");
var rb = 0;
if (Ea.contraventar && !Ea.semPilares) {
var sb = function (xb, yb, zb, Ab, Bb) {
[[xb, Ab], [zb, yb]].forEach(function (Cb, Db) { if (Fa.barra(Cb[0], Cb[1], { ferr: "diagonal", cat: Ea.contravento, papel: "Contraventamento", ifc: "IFCMEMBER", aco: "ASTM A36", nome: Bb + " " + (Db + 1) }, "contraventos")) rb++; });
};
var tb = function (xb) { return xb >= 3 ? [0, xb - 1] : [0]; };
[0, La].forEach(function (xb) { tb(Ka).forEach(function (yb) { sb(Na(Oa[yb], 0, Pa[xb]), Na(Oa[yb], Ma, Pa[xb]), Na(Oa[yb + 1], 0, Pa[xb]), Na(Oa[yb + 1], Ma, Pa[xb]), "Contraventamento da face " + String.fromCharCode(65 + xb)); }); });
[0, Ka].forEach(function (xb) { tb(La).forEach(function (yb) { sb(Na(Oa[xb], 0, Pa[yb]), Na(Oa[xb], Ma, Pa[yb]), Na(Oa[xb], 0, Pa[yb + 1]), Na(Oa[xb], Ma, Pa[yb + 1]), "Contraventamento da face " + (xb + 1)); }); });
var ub = function (xb) { var yb = []; for (var zb = 0; zb < xb; zb++) yb.push(zb); return yb; };
if (Ea.contraventoPlano) ub(Ka).forEach(function (xb) { ub(La).forEach(function (yb) {
[[Na(Oa[xb], Ma, Pa[yb]), Na(Oa[xb + 1], Ma, Pa[yb + 1])], [Na(Oa[xb + 1], Ma, Pa[yb]), Na(Oa[xb], Ma, Pa[yb + 1])]].forEach(function (zb, Ab) { if (Fa.barra(zb[0], zb[1], { ferr: "diagonal", cat: Ea.contravento, papel: "Contraventamento no plano do piso", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Contraventamento do piso " + (xb + 1) + "-" + (yb + 1) + "." + (Ab + 1) }, "contraventos")) rb++; });
}); });
} else if (!Ea.semPilares) Fa.avisos.push("Sem contraventamento: com as ligações rotuladas o conjunto é um mecanismo — contraventar, engastar as bases ou usar ligações rígidas (o cálculo da estrutura desenhada mostra)");
var vb = 0;
if (Ea.placaBase) Object.keys(Sa).forEach(function (xb) { if (Sa[xb] && Fa.ligar("placaBase", [Sa[xb]], {})) vb++; });
var wb = Fa.cont;
return { resumo: "Mezanino " + r(Ea.Lx) + " × " + r(Ea.Lz) + " m a " + r(Ma) + " m (" + Ka + " × " + La + " vãos): " + (wb.pilares || 0) + " pilares, " + (wb.principais || 0) + " vigas principais, " + (wb.secundarias || 0) + " secundárias" +
(Za ? ", " + Za + " painéis de piso" : "") + (rb ? ", " + rb + " diagonais" : "") + (vb ? ", " + vb + " placas de base" : "") + (wb.guarda ? ", " + wb.guarda + " peças de guarda-corpo" : ""),
medidas: { ss: Oa, ts: Pa, sSec: Ua, nPiso: Za, area: o(Ea.Lx * Ea.Lz), placas: vb, contraventos: rb, abertura: qb, alturasGuarda: mb, yPiso: kb } };
}
function aa(Ea) {
var Fa = c().membro(Ea); if (!Fa) return null;
var Ga = Fa.X; if (Math.abs(Ga[1]) < 0.995) return null;
var Ha = Fa.P0, Ia = t(Ha, v(Ga, Fa.L)), Ja = Ha[1] <= Ia[1] ? Ha : Ia, Ka = Ha[1] <= Ia[1] ? Ia : Ha;
var La = Ea.metal && e() && e().linhaAtual ? e().linhaAtual(Ea) : null;
if (La && Math.abs(La.a[0] - La.b[0]) < 1e-6 && Math.abs(La.a[2] - La.b[2]) < 1e-6) { Ja = [La.a[0], Math.min(La.a[1], La.b[1]), La.a[2]]; Ka = [La.a[0], Math.max(La.a[1], La.b[1]), La.a[2]]; }
return { id: String(Ea.id), base: Ja, topo: Ka, mb: Fa };
}
function ba(Ea) {
var Fa = q(Ea).map(aa).filter(Boolean);
if (Fa.length < 2) return { erro: "Viga de rolamento: selecione 2 ou mais PILARES de aço da fila (Ctrl soma à seleção)." };
var Ga = 0, Ha = Fa[0], Ia = Fa[1];
Fa.forEach(function (Ma) { Fa.forEach(function (Na) { var Oa = u(Na.base, Ma.base); Oa[1] = 0; if (y(Oa) > Ga) { Ga = y(Oa); Ha = Ma; Ia = Na; } }); });
var Ja = u(Ia.base, Ha.base); Ja[1] = 0;
var Ka = z(Ja); if (!Ka) return { erro: "Os pilares selecionados estão no mesmo lugar." };
if (Ka[0] < -1e-9 || (Math.abs(Ka[0]) <= 1e-9 && Ka[2] < 0)) Ka = v(Ka, -1);
Fa.sort(function (Ma, Na) { return w(Ma.base, Ka) - w(Na.base, Ka); });
var La = 0; Fa.forEach(function (Ma) { var Na = u(Ma.base, Fa[0].base); Na[1] = 0; La = Math.max(La, y(u(Na, v(Ka, w(Na, Ka))))); });
if (La > 0.25) return { erro: "Os pilares selecionados não estão em fila (desvio de " + s(La) + " cm): a viga de rolamento corre numa fila reta." };
return { ps: Fa, dd: Ka, nrm0: [Ka[2], 0, -Ka[0]] };
}
function ca(Ea, Fa) {
var Ga = ba(Ea); if (Ga.erro || !Fa) return 1;
var Ha = u([k(Fa[0], 0), 0, k(Fa[2], 0)], [Ga.ps[0].base[0], 0, Ga.ps[0].base[2]]);
return w(Ha, Ga.nrm0) >= 0 ? 1 : -1;
}
function da(Ea, Fa, Ga, Ha) {
var Ia = ba(Ha && Ha.pilares); if (Ia.erro) return Ia;
var Ja = Ia.ps, Ka = Ia.nrm0, La = k(Ea.lado, 1) >= 0 ? 1 : -1, Ma = v(Ka, La);
var Na = N(Ea.viga), Oa = N(Ea.console), Pa = Ea.trilhoH;
var Qa = Math.min.apply(null, Ja.map(function (Xa) { return Xa.topo[1]; }));
var Ra = Ea.cotaTrilho > 0 ? Ea.cotaTrilho : n(Qa - 0.3), Sa = Ra - Pa, Ta = Sa - Na.d;
if (Ta - Oa.d < Math.max.apply(null, Ja.map(function (Xa) { return Xa.base[1]; })) + 0.5) return { erro: "A cota do trilho deixa o console a menos de 0,50 m da base do pilar: suba a cota do trilho." };
if (Ra > Qa + 1e-6) Fa.avisos.push("O topo do trilho (" + r(Ra) + " m) fica acima do topo do pilar mais baixo (" + r(Qa) + " m): confira a continuidade do pilar acima do console");
var Ua = Ja.map(function (Xa) { return t([Xa.base[0], 0, Xa.base[2]], v(Ma, Ea.excentricidade)); });
Ja.forEach(function (Xa, Ya) {
var Za = Xa.mb, _a = Math.abs(w(Ma, Za.B)) * Za.s.alt / 2 + Math.abs(w(Ma, Za.A)) * Za.s.larg / 2;
var $a = t([Xa.base[0], Ta, Xa.base[2]], v(Ma, _a)), ab = t([Ua[Ya][0], Ta, Ua[Ya][2]], v(Ma, Na.bf / 2 + 0.05));
if (w(u(ab, $a), Ma) < 0.05) { Fa.avisos.push("Console do pilar " + Xa.id + ": a viga fica dentro da seção do pilar — aumente a distância do eixo"); return; }
var bb = Fa.nova(e().barra($a, ab, { ferr: "viga", cat: Oa.cat, just: "topo", papel: "Console", ifc: "IFCMEMBER", aco: Ea.aco, nome: "Console do pilar " + (Ya + 1) }), "console", "consoles");
if (bb) { bb.metal.soldadaEm = Xa.id; bb.metal.solda = { tipo: "filete", perna: 6, lados: "ambos", comprimento: o(2 * (Oa.d + Oa.bf)), campo: false }; }
});
for (var Va = 0; Va + 1 < Ja.length; Va++) {
Fa.nova(e().barra([Ua[Va][0], Sa, Ua[Va][2]], [Ua[Va + 1][0], Sa, Ua[Va + 1][2]], { ferr: "viga", cat: Na.cat, just: "topo", papel: "Viga de rolamento", ifc: "IFCBEAM", aco: Ea.aco, nome: "Viga de rolamento " + (Va + 1) }), "viga", "vigas");
Fa.nova(e().barra([Ua[Va][0], Ra, Ua[Va][2]], [Ua[Va + 1][0], Ra, Ua[Va + 1][2]], { ferr: "viga", perfil: { forma: "ret", b: Ea.trilhoB, h: Pa }, just: "topo", papel: "Trilho", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Trilho " + (Va + 1) }), "trilho", "trilhos");
}
Fa.avisos.push("Ponte rolante: SÓ A GEOMETRIA (viga, trilho e consoles). O cálculo da ponte rolante — cargas de roda, impacto, frenagem, fadiga, flecha — NÃO entra aqui; capacidade " + r(Ea.capacidade, 1) + " t e vão da ponte " + r(Ea.vaoPonte) + " m ficam só como dado");
Fa.avisos.push("Trilho: barra retangular " + s(Ea.trilhoB) + " × " + s(Pa) + " cm de partida — trocar pelo trilho do fabricante da ponte; fixação do trilho, batentes e fim de curso a detalhar");
var Wa = Fa.cont;
return { resumo: "Viga de rolamento em " + Ja.length + " pilares (" + (Ja.length - 1) + " vãos), trilho no topo a " + r(Ra) + " m, a " + r(Ea.excentricidade) + " m do eixo dos pilares: " + (Wa.consoles || 0) + " consoles, " + (Wa.vigas || 0) + " vigas, " + (Wa.trilhos || 0) + " trilhos",
medidas: { pilares: Ja.map(function (Xa) { return Xa.id; }), yTrilho: Ra, yViga: Sa, yConsole: Ta, nrm: Ma, lado: La } };
}
function ea(Ea, Fa) {
var Ga = Math.round(Ea.porticos), Ha = Ea.espacamento, Ia = Ea.largura, Ja = P(Ea.niveis), Ka = Ja[Ja.length - 1], La, Ma;
var Na = [];
for (La = 0; La < Ga; La++) {
var Oa = Ha * La, Pa = [];
[0, Ia].forEach(function (Ua, Va) { Pa.push(Fa.barra([Oa, 0, Ua], [Oa, Ka, Ua], { ferr: "pilar", cat: Ea.pilar, papel: "Pilar", ifc: "IFCCOLUMN", aco: Ea.aco, nome: "Pilar " + (Va ? "B" : "A") + (La + 1) }, "pilares")); });
Na.push(Pa);
Ja.forEach(function (Ua, Va) { Fa.barra([Oa, Ua, 0], [Oa, Ua, Ia], { ferr: "viga", cat: Ea.travessa, just: "topo", papel: "Travessa", ifc: "IFCBEAM", aco: Ea.aco, nome: "Travessa nível " + (Va + 1) + " — pórtico " + (La + 1) }, "travessas"); });
}
if (Ea.longarinas) for (La = 0; La + 1 < Ga; La++) [0, Ia].forEach(function (Ua, Va) { Ja.forEach(function (Wa, Xa) {
Fa.barra([Ha * La, Wa, Ua], [Ha * (La + 1), Wa, Ua], { ferr: "viga", cat: Ea.longarina, just: "topo", papel: "Longarina", ifc: "IFCBEAM", aco: Ea.aco, nome: "Longarina " + (Va ? "B" : "A") + " nível " + (Xa + 1) + " — vão " + (La + 1) }, "longarinas");
}); });
var Qa = Ea.contraventados === "todos" ? (function () { var Ua = []; for (var Va = 0; Va + 1 < Ga; Va++) Ua.push(Va); return Ua; })() : (Ea.contraventados === "nenhum" ? [] : (Ga >= 4 ? [0, Ga - 2] : [0]));
var Ra = [0].concat(Ja);
Qa.forEach(function (Ua) { [0, Ia].forEach(function (Va) { for (Ma = 0; Ma + 1 < Ra.length; Ma++) {
Fa.barra([Ha * Ua, Ra[Ma], Va], [Ha * (Ua + 1), Ra[Ma + 1], Va], { ferr: "diagonal", cat: Ea.contravento, papel: "Contraventamento", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Contraventamento longitudinal — vão " + (Ua + 1) }, "contraventos");
Fa.barra([Ha * (Ua + 1), Ra[Ma], Va], [Ha * Ua, Ra[Ma + 1], Va], { ferr: "diagonal", cat: Ea.contravento, papel: "Contraventamento", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Contraventamento longitudinal — vão " + (Ua + 1) }, "contraventos");
} }); });
if (!Qa.length) Fa.avisos.push("Sem contraventamento longitudinal: a estabilidade ao longo do rack fica por conta de outra coisa (a decidir no projeto)");
Fa.avisos.push("Pórtico transversal: ligação travessa × pilar rígida (chapa de extremidade) ou contraventar — decisão do projeto");
var Sa = 0;
if (Ea.placaBase) Na.forEach(function (Ua) { Ua.forEach(function (Va) { if (Va && Fa.ligar("placaBase", [Va], {})) Sa++; }); });
var Ta = Fa.cont;
return { resumo: "Rack de tubulação: " + Ga + " pórticos a cada " + r(Ha) + " m, largura " + r(Ia) + " m, " + Ja.length + " nível(is) (" + Ja.map(function (Ua) { return r(Ua); }).join("; ") + " m): " +
(Ta.pilares || 0) + " pilares, " + (Ta.travessas || 0) + " travessas" + (Ta.longarinas ? ", " + Ta.longarinas + " longarinas" : "") + (Ta.contraventos ? ", " + Ta.contraventos + " diagonais" : "") + (Sa ? ", " + Sa + " placas de base" : ""),
medidas: { niveis: Ja, vaosContraventados: Qa, placas: Sa } };
}
function fa(Ea, Fa) {
var Ga = N(Ea.perfil), Ha = N(Ea.travessa), Ia = Ea.comprimento + 2 * Ea.folga, Ja = Ea.largura + 2 * Ea.folga, Ka = Ga.d, La = Ga.bf;
Fa.barra([0, Ka, 0], [Ia, Ka, 0], { ferr: "viga", cat: Ga.cat, just: "topo", lado: "esquerda", papel: "Longarina do skid", ifc: "IFCMEMBER", aco: Ea.aco, nome: "Longarina do skid 1" }, "quadro");
Fa.barra([Ia, Ka, Ja], [0, Ka, Ja], { ferr: "viga", cat: Ga.cat, just: "topo", lado: "esquerda", papel: "Longarina do skid", ifc: "IFCMEMBER", aco: Ea.aco, nome: "Longarina do skid 2" }, "quadro");
Fa.barra([0, Ka, Ja - La], [0, Ka, La], { ferr: "viga", cat: Ga.cat, just: "topo", lado: "esquerda", papel: "Cabeceira do skid", ifc: "IFCMEMBER", aco: Ea.aco, nome: "Cabeceira do skid 1" }, "quadro");
Fa.barra([Ia, Ka, La], [Ia, Ka, Ja - La], { ferr: "viga", cat: Ga.cat, just: "topo", lado: "esquerda", papel: "Cabeceira do skid", ifc: "IFCMEMBER", aco: Ea.aco, nome: "Cabeceira do skid 2" }, "quadro");
var Ma = Ia / 2, Na = Ja / 2, Oa = Math.round(Ea.pontos), Pa = [];
var Qa = Math.max(1, Math.ceil((Ia - 2 * La) / Ea.espTravessas - 1e-9));
for (var Ra = 1; Ra < Qa; Ra++) Pa.push(o(La + (Ia - 2 * La) * Ra / Qa));
var Sa = Oa ? [Ma - Ea.entreFurosX / 2, Ma + Ea.entreFurosX / 2].concat(Oa === 6 ? [Ma] : []) : [];
Sa.forEach(function (Ya) { if (Ya > La + 0.05 && Ya < Ia - La - 0.05) Pa.push(o(Ya)); });
Pa.sort(function (Ya, Za) { return Ya - Za; });
Pa = Pa.filter(function (Ya, Za) { return Za === 0 || Ya - Pa[Za - 1] > Ha.bf + 0.02; });
Pa.forEach(function (Ya, Za) { Fa.barra([Ya, Ka, La], [Ya, Ka, Ja - La], { ferr: "viga", cat: Ha.cat, just: "topo", papel: "Travessa do skid", ifc: "IFCMEMBER", aco: Ea.aco, nome: "Travessa do skid " + (Za + 1) }, "travessas"); });
var Ta = b("BimMetalNorma", "./metalnorma.js"), Ua = Ta ? Ta.parafuso(Ea.parafuso) : null, Va = Ua ? Ua.d : 16;
var Wa = [];
Sa.forEach(function (Ya) { [Na - Ea.entreFurosZ / 2, Na + Ea.entreFurosZ / 2].forEach(function (Za) { Wa.push({ u: o(Ya), v: o(Za), db: Va, tipo: "padrao" }); }); });
if (Ea.chapa) {
Fa.chapa({ origem: [0, Ka + Ea.tChapa, 0], ex: [1, 0, 0], ey: [0, 0, 1], t: Ea.tChapa, ret: { L: Ia, B: Ja }, furos: Wa, papel: "Chapa de piso do skid", aco: Ea.aco, nome: "Chapa de piso do skid" }, "chapa");
} else {
Wa.forEach(function (Ya, Za) {
Fa.chapa({ origem: [Ya.u - 0.1, Ka + 0.0125, Ya.v - 0.1], ex: [1, 0, 0], ey: [0, 0, 1], t: 0.0125, ret: { L: 0.2, B: 0.2 }, furos: [{ u: 0.1, v: 0.1, db: Va, tipo: "padrao" }], papel: "Chapa de fixação", aco: Ea.aco, nome: "Chapa de fixação " + (Za + 1) }, "fixacoes");
});
if (Wa.length) Fa.avisos.push("Chapas de fixação: confira se cada uma assenta numa travessa ou longarina");
}
Fa.avisos.push("Içamento do skid (olhais) e fixação da base na fundação: a detalhar");
var Xa = Fa.cont;
return { resumo: "Base de equipamento " + r(Ia) + " × " + r(Ja) + " m (equipamento " + r(Ea.comprimento) + " × " + r(Ea.largura) + " m): " + (Xa.quadro || 0) + " perfis do quadro, " + (Xa.travessas || 0) + " travessas" +
(Ea.chapa ? ", chapa de piso de " + r(Ea.tChapa * 1000, 1) + " mm" : "") + (Wa.length ? ", " + Wa.length + " pontos de fixação Ø " + Va + " mm" : ""),
medidas: { Lx: Ia, Lz: Ja, travessas: Pa, furos: Wa.length } };
}
var ga = { trelica: Z, escada: _, mezanino: $, rolamento: da, rack: ea, skid: fa };
var ha = {}, ia = [];
function ja() {
return { perfilDe: N, cat: M, guardaCorpo: Y, aplicarGrade: X, gradeKgM2: W, alturasGuarda: E, quadroLocal: R,
corteDe: V, contornoMundo: U, geradores: ga, normalizar: L, validar: Q, num: k, fin: l, r2: m, r3: n, r4: o, br: r, cm: s, clone: p, arr: q,
add: t, sub: u, mul: v, dot: w, cross: x, len: y, unit: z, rotY: A, UP: B, GRAU: D, RHO: C, M: c, MC: e, Lg: d, Aco: f, Acs: i };
}
function ka(Ea, Fa) {
if (!Ea || !Fa || typeof Fa.gerar !== "function") return false;
F[Ea] = { id: Ea, rotulo: Fa.rotulo || Ea, cliques: Fa.cliques || 1, modo: Fa.modo || null, modos: Fa.modos ? Fa.modos.slice() : null, calcula: !!Fa.calcula, PADRAO: p(Fa.PADRAO || {}) };
["x0", "y0", "z0", "giro"].forEach(function (Ga) { if (F[Ea].PADRAO[Ga] == null) F[Ea].PADRAO[Ga] = 0; });
if (F[Ea].PADRAO.aco == null) F[Ea].PADRAO.aco = "ASTM A36";
H[Ea] = q(Fa.nums).slice(); I[Ea] = q(Fa.bools).slice();
ha[Ea] = Fa; ga[Ea] = function (Ga, Ha, Ia, Ja) { return Fa.gerar(Ga, Ha, Ia, Ja, ja()); };
if (Fa.dica) Aa[Ea] = Fa.dica;
if (ia.indexOf(Ea) < 0) ia.push(Ea);
return true;
}
function la(Ea, Fa, Ga, Ha) {
if (!ga[Ea] || !F[Ea]) return { ok: false, motivo: "Tipo de peça pronta desconhecido: " + Ea + "." };
if (!c() || !e() || !f()) return { ok: false, motivo: "Os motores da metálica (js/metalpeca.js, js/metalcriar.js, js/perfisaco.js) não carregaram." };
if (typeof Ga !== "function") return { ok: false, motivo: "Sem gerador de id." };
var Ia = Q(Ea, Fa); if (Ia) return { ok: false, motivo: Ia };
var Ja = L(Ea, Fa), Ka = R([Ja.x0, Ja.y0, Ja.z0], Ea === "rolamento" ? 0 : Ja.giro), La = T(Ga, Ka, Ea);
var Ma = ga[Ea](Ja, La, Ga, Ha || {});
if (!Ma || Ma.erro) return { ok: false, motivo: Ma ? Ma.erro : "falhou" };
var Na = b("MetalDetalhe", "./metaldetalhe.js"); if (Na && Na.ativo() && Na.finalizar) Na.finalizar(La, ja());
if (!La.pecas.length) return { ok: false, motivo: "Nenhuma peça foi criada." + (La.avisos.length ? " " + La.avisos.join("; ") : "") };
if (Ea === "rolamento") { Ja.pilares = Ma.medidas.pilares.slice(); Ja.lado = Ma.medidas.lado; }
var Oa = []; La.ligs.forEach(function (Ra) { Ra.avisos.forEach(function (Sa) { if (Oa.indexOf(Sa) < 0) Oa.push(Sa); }); });
var Pa = 0; La.ops.forEach(function (Ra) { if (Ra.op === "criar" && Ra.caixa) Pa += k(Ra.caixa.massa, 0); else if (Ra.op === "familia" && Ra.inst) Pa += k(Ra.inst.Massa_kg, 0); });
var Qa = {}; La.ops.forEach(function (Ra) { if (Ra.op === "criar" && Ra.caixa) Qa[Ra.id] = Ra.caixa; });
return { ok: true, tipo: Ea, op: { op: "lote", id: String(Ga()), origem: "metal-pronta", pedido: F[Ea].rotulo, ops: La.ops }, pecas: La.pecas, finais: Qa, contagem: La.cont, ligacoes: La.ligs,
avisos: La.avisos, avisosLigacoes: Oa, linhas: La.linhas, par: Ja, resumo: Ma.resumo + (La.ligs.length ? "; " + La.ligs.filter(function (Ra) { return Ra.ok; }).length + " ligações" : "") + " — " + r(Pa, 1) + " kg.",
medidas: Ma.medidas || {}, massa: m(Pa) };
}
function ma(Ea, Fa, Ga, Ha) {
if (!Ea || !Ea.ok) return Ea;
var Ia = null, Ja = null;
(function Oa(Pa) { q(Pa).forEach(function (Qa) {
if (!Qa) return;
if (Qa.op === "criar" && Qa.caixa) { Qa.caixa.pronta = Fa; if (Ja == null) Ja = Qa.id; if (Ia == null && Qa.caixa.metal && Qa.caixa.metal.kind !== "parafuso") Ia = Qa.id; }
if (Qa.op === "familia" && Qa.inst) Qa.inst.pronta = Fa;
if (Qa.op === "lote") Oa(Qa.ops);
}); })(Ea.op.ops);
if (Ia == null) Ia = Ja;
var Ka = Ea.finais && Ea.finais[Ia], La = p(Ga || {}); La.id = Fa;
var Ma = Ha && Ha.info && Ha.info.aprovacao;
if (Ma) {
var Na = b("AndaimeDocs", "./andaimedocs.js");
if (Na && Na.Aprovacao) La.aprovacao = Na.Aprovacao.aoAlterar(p(Ma), La.par);
else { La.aprovacao = p(Ma); if (La.aprovacao.estado === "aprovado" || La.aprovacao.estado === "liberado") { La.aprovacao.estado = "em_revisao"; La.aprovacao.cartao = "vermelho"; La.aprovacao.motivo = "andaime refeito sem o módulo de aprovação: reinspecionar"; La.aprovacao.parHash = null; if (Array.isArray(La.aprovacao.historico)) La.aprovacao.historico.push({ quando: new Date().toISOString(), quem: "sistema (alteração no editor)", acao: "alteracao_cancela_liberacao", de: Ma.estado, para: "em_revisao", obs: "liberação cancelada: andaime refeito" }); } }
}
if (Ha && Ha.info && Ha.info.andaimeTela && !La.andaimeTela) La.andaimeTela = p(Ha.info.andaimeTela);
if (Ka) La.ref = { id: Ia, cx: Ka.cx, cy: Ka.cy, cz: Ka.cz };
(function Oa(Pa) { q(Pa).forEach(function (Qa) { if (Qa && Qa.op === "criar" && Qa.id === Ia) Qa.caixa.prontaInfo = p(La); if (Qa && Qa.op === "lote") Oa(Qa.ops); }); })(Ea.op.ops);
if (Ha && q(Ha.pecas).length) {
Ea.op.ops = Ha.pecas.map(function (Oa) { return { op: "apagar", id: Oa }; }).concat(Ea.op.ops);
Ea.op.pedido = "Atualizar " + (F[Ea.tipo] ? F[Ea.tipo].rotulo.toLowerCase() : "peça pronta") + " (" + Ha.pecas.length + " peças refeitas)";
}
Ea.prontaId = Fa; Ea.atualizou = !!Ha;
return Ea;
}
function na(Ea, Fa) {
var Ga = {}, Ha = [];
q(Ea).forEach(function (Ia) {
if (!Ia || !Ia.pronta) return; var Ja = String(Ia.pronta);
if (!Ga[Ja]) { Ga[Ja] = { id: Ja, pecas: [], info: null }; Ha.push(Ja); }
Ga[Ja].pecas.push(String(Ia.id)); if (Ia.prontaInfo) { Ga[Ja].info = Ia.prontaInfo; Ga[Ja].refAgora = { cx: Ia.cx, cy: Ia.cy, cz: Ia.cz }; }
});
q(Fa).forEach(function (Ia) {
if (!Ia || !Ia.inst || !Ia.inst.pronta) return; var Ja = String(Ia.inst.pronta);
if (Ga[Ja]) Ga[Ja].pecas.push(String(Ia.id));
});
return Ha.map(function (Ia) { var Ja = Ga[Ia]; Ja.n = Ja.pecas.length; Ja.tipo = Ja.info ? Ja.info.tipo : null; return Ja; });
}
function oa(Ea) {
if (!Ea || !Ea.info || !Ea.info.par) return null;
var Fa = p(Ea.info.par), Ga = Ea.info.ref, Ha = Ea.refAgora;
if (Ga && Ha && Ea.tipo !== "rolamento") { Fa.x0 = o(k(Fa.x0, 0) + k(Ha.cx, 0) - k(Ga.cx, 0)); Fa.y0 = o(k(Fa.y0, 0) + k(Ha.cy, 0) - k(Ga.cy, 0)); Fa.z0 = o(k(Fa.z0, 0) + k(Ha.cz, 0) - k(Ga.cz, 0)); }
return Fa;
}
var pa = "#1d2733", qa = "#c5d0dc", ra = "#4f6275", sa = "#e9a23b", ta = "#a86a10", ua = "#8a94a3";
function va(Ea, Fa, Ga, Ha, Ia, Ja, Ka) { return '<line x1="' + m(Ea) + '" y1="' + m(Fa) + '" x2="' + m(Ga) + '" y2="' + m(Ha) + '" stroke="' + (Ia || pa) + '" stroke-width="' + (Ja || 1.6) + '"' + (Ka ? ' stroke-dasharray="' + Ka + '"' : "") + "/>"; }
function wa(Ea, Fa, Ga, Ha, Ia, Ja) { Ja = Ja || 5; return va(Ea, Fa, Ga, Ha, Ia ? ta : ra, Ja + 2.2) + va(Ea, Fa, Ga, Ha, Ia ? sa : qa, Ja); }
function xa(Ea, Fa, Ga, Ha) { return '<text x="' + Ea + '" y="' + Fa + '" font-size="11" font-family="sans-serif" fill="' + pa + '" text-anchor="' + (Ha || "start") + '">' + Ga + "</text>"; }
function ya(Ea) { return '<svg viewBox="0 0 320 200" width="320" height="200" role="img">' + Ea + "</svg>"; }
function za(Ea) {
var Fa = "", Ga;
if (ha[Ea] && ha[Ea].desenho) { try { return ya(ha[Ea].desenho({ ln: va, mem: wa, tx: xa, INK: pa, ACO: qa, ACOL: ra, DST: sa, DSTL: ta, AUX: ua, r2: m })); } catch (Ua) { return ya(""); } }
if (Ea === "trelica") {
var Ha = 30, Ia = 290, Ja = 150, Ka = 70, La = 6, Ma = [];
for (Ga = 0; Ga <= La; Ga++) Ma.push(Ha + (Ia - Ha) * Ga / La);
Fa += wa(Ha, Ja, Ia, Ja, false, 6) + wa(Ha, Ka, Ia, Ka, false, 6);
for (Ga = 0; Ga <= La; Ga++) Fa += wa(Ma[Ga], Ja, Ma[Ga], Ka, false, 4);
for (Ga = 0; Ga < La; Ga++) { var Na = Ga < La / 2; Fa += Na ? wa(Ma[Ga], Ka, Ma[Ga + 1], Ja, true, 4) : wa(Ma[Ga], Ja, Ma[Ga + 1], Ka, true, 4); }
for (Ga = 0; Ga <= La; Ga++) { Fa += '<circle cx="' + Ma[Ga] + '" cy="' + Ja + '" r="4" fill="' + sa + '" stroke="' + ta + '"/>'; }
Fa += va(Ha, Ja + 8, Ha - 8, Ja + 20) + va(Ha, Ja + 8, Ha + 8, Ja + 20) + va(Ia, Ja + 8, Ia - 8, Ja + 20) + va(Ia, Ja + 8, Ia + 8, Ja + 20);
Fa += xa(160, 185, "Pratt: diagonais descem para o meio", "middle") + xa(160, 30, "vão · altura · nº de painéis", "middle");
} else if (Ea === "escada") {
var Oa = 40, Pa = 170, Qa = 18, Ra = 28;
var Sa = []; for (Ga = 0; Ga < 7; Ga++) { Sa.push([Oa + Ga * Ra, Pa - (Ga + 1) * Qa]); }
for (Ga = 0; Ga < 7; Ga++) Fa += '<rect x="' + (Oa + Ga * Ra) + '" y="' + (Pa - (Ga + 1) * Qa) + '" width="' + Ra + '" height="4" fill="' + sa + '" stroke="' + ta + '"/>';
Fa += wa(Oa - 10, Pa, Oa + 7 * Ra, Pa - 7 * Qa - 8, false, 7);
Fa += va(Oa + 10, Pa - Qa - 60, Oa + 7 * Ra, Pa - 7 * Qa - 60, ra, 3) + va(Oa + 10, Pa - Qa - 40, Oa + 7 * Ra, Pa - 7 * Qa - 40, ua, 2, "4 3");
for (Ga = 0; Ga < 4; Ga++) Fa += va(Oa + 10 + Ga * 60, Pa - Qa - 6 - Ga * 38, Oa + 10 + Ga * 60, Pa - Qa - 60 - Ga * 38 + (Ga ? 0 : 0), ra, 3);
Fa += xa(240, 190, "2e + p = 63 a 64 cm", "middle") + xa(250, 40, "guarda-corpo", "middle");
} else if (Ea === "mezanino") {
Fa += '<polygon points="40,90 200,60 290,100 130,135" fill="' + sa + '" fill-opacity="0.35" stroke="' + ta + '"/>';
[[40, 90], [200, 60], [290, 100], [130, 135]].forEach(function (Ua) { Fa += wa(Ua[0], Ua[1], Ua[0], Ua[1] + 55, false, 5); });
Fa += wa(40, 90, 200, 60, false, 5) + wa(130, 135, 290, 100, false, 5) + wa(85, 112, 245, 80, false, 3) + wa(120, 75, 210, 117, false, 3);
Fa += va(40, 90, 40, 62, ra, 2) + va(130, 135, 130, 107, ra, 2) + va(40, 62, 130, 107, ra, 2) + va(130, 107, 290, 72, ra, 2) + va(290, 100, 290, 72, ra, 2);
Fa += xa(160, 190, "2 cliques: dois cantos opostos", "middle");
} else if (Ea === "rolamento") {
Fa += wa(60, 190, 60, 30, false, 10) + wa(260, 190, 260, 30, false, 10);
Fa += wa(64, 95, 110, 95, true, 6) + wa(264, 95, 310, 95, true, 6);
Fa += '<rect x="96" y="70" width="28" height="22" fill="' + qa + '" stroke="' + ra + '"/><rect x="104" y="62" width="12" height="8" fill="' + sa + '" stroke="' + ta + '"/>';
Fa += va(110, 40, 230, 40, ua, 1, "4 3") + xa(170, 34, "ponte (cálculo à parte)", "middle") + xa(110, 120, "console", "middle") + xa(120, 56, "trilho", "start");
} else if (Ea === "rack") {
for (Ga = 0; Ga < 3; Ga++) { var Ta = Ga * 70; Fa += wa(40 + Ta, 180, 40 + Ta, 50, false, 5) + wa(100 + Ta, 170, 100 + Ta, 40, false, 5) + wa(40 + Ta, 110, 100 + Ta, 100, true, 4) + wa(40 + Ta, 60, 100 + Ta, 50, true, 4); }
Fa += wa(40, 180, 110, 110, false, 3) + wa(110, 180, 40, 110, false, 3);
Fa += '<circle cx="85" cy="92" r="9" fill="none" stroke="' + ra + '" stroke-width="2"/><circle cx="160" cy="80" r="9" fill="none" stroke="' + ra + '" stroke-width="2"/>';
Fa += xa(160, 196, "pórticos repetidos · N níveis", "middle");
} else if (Ea === "skid") {
Fa += '<polygon points="50,120 210,90 280,120 120,150" fill="' + qa + '" stroke="' + ra + '" stroke-width="2"/>';
Fa += wa(85, 135, 245, 105, false, 3) + wa(70, 128, 230, 98, false, 3);
Fa += '<rect x="120" y="70" width="90" height="45" fill="' + sa + '" fill-opacity="0.5" stroke="' + ta + '"/>';
[[125, 118], [205, 103], [140, 128], [220, 112]].forEach(function (Ua) { Fa += '<circle cx="' + Ua[0] + '" cy="' + Ua[1] + '" r="3.5" fill="' + pa + '"/>'; });
Fa += xa(160, 180, "quadro U · chapa · pontos de fixação", "middle");
}
return ya(Fa);
}
var Aa = {
trelica: { titulo: "Treliça plana", oQueE: "Treliça montada de uma vez: banzos, diagonais e montantes com os perfis do catálogo e os nós em chapa gusset aparafusada.", ondeUsa: "Cobertura, passarela, viga treliçada de grande vão, suporte de equipamento.", dica: "Pratt: as diagonais descem para o meio (trabalham tracionadas com a carga para baixo). Howe: sobem para o meio. Banzo trapezoidal ou triangular para cobertura." },
escada: { titulo: "Escada metálica", oQueE: "Escada inteira: longarinas, degraus (chapa xadrez ou grade), espelho opcional, patamar e guarda-corpo com corrimão.", ondeUsa: "Acesso a mezanino, plataforma de máquina, escada de emergência, caracol de serviço.", dica: "O degrau sai pelo desnível com a fórmula de Blondel (2e + p entre 63 e 64 cm) ou pelas regras do tipo; o resultado aparece no resumo." },
mezanino: { titulo: "Mezanino / plataforma", oQueE: "Piso elevado completo: pilares com placa de base, vigas principais e secundárias, piso, guarda-corpo nas bordas livres e contraventamento.", ondeUsa: "Mezanino de loja ou galpão, plataforma de manutenção, área técnica.", dica: "Clique dois cantos opostos. Sai pronto para o Cálculo › Estrutura desenhada: as barras se encontram nos nós." },
rolamento: { titulo: "Viga de rolamento", oQueE: "Viga de rolamento com trilho por cima e consoles soldados nos pilares selecionados.", ondeUsa: "Galpão com ponte rolante.", dica: "Selecione os pilares da fila e clique do lado da ponte. Só a geometria: o cálculo da ponte rolante não entra." },
rack: { titulo: "Rack de tubulação", oQueE: "Pórticos repetidos com vários níveis de travessa, longarinas e contraventamento longitudinal.", ondeUsa: "Pipe rack de indústria, suporte de bandejas de cabos e dutos.", dica: "Os níveis são as alturas das travessas: 3; 4,5. Contraventamento nos vãos das pontas ou em todos." },
skid: { titulo: "Base de equipamento (skid)", oQueE: "Quadro de perfis U com travessas, chapa de piso e furos de fixação nas medidas do equipamento.", ondeUsa: "Bomba, compressor, gerador, painel, tanque pequeno.", dica: "Digite o comprimento e a largura do equipamento e o entre-furos: as travessas caem debaixo das linhas de furos." }
};
function Ba(Ea) { var Fa = Aa[Ea]; if (!Fa) return null; var Ga = p(Fa); Ga.svg = za(Ea); return Ga; }
function Ca(Ea) {
var Fa = q(Ea && Ea.linhas); if (!Fa.length) return "";
function Ga(Ia) { var Ja = [Infinity, Infinity], Ka = [-Infinity, -Infinity]; Fa.forEach(function (La) { [La.a, La.b].forEach(function (Ma) { var Na = Ia(Ma); Ja[0] = Math.min(Ja[0], Na[0]); Ja[1] = Math.min(Ja[1], Na[1]); Ka[0] = Math.max(Ka[0], Na[0]); Ka[1] = Math.max(Ka[1], Na[1]); }); }); return { mn: Ja, mx: Ka }; }
function Ha(Ia, Ja, Ka) {
var La = Ga(Ia), Ma = 150, Na = 120, Oa = Math.max(La.mx[0] - La.mn[0], 1e-3), Pa = Math.max(La.mx[1] - La.mn[1], 1e-3), Qa = Math.min((Ma - 16) / Oa, (Na - 24) / Pa);
var Ra = Ja + (Ma - Oa * Qa) / 2, Sa = 12 + (Na - 12 - Pa * Qa) / 2, Ta = '<text x="' + (Ja + Ma / 2) + '" y="10" class="mpr-esq-rot" text-anchor="middle">' + Ka + "</text>";
Fa.forEach(function (Ua) { var Va = Ia(Ua.a), Wa = Ia(Ua.b); var Xa = /chapa|Piso|Degrau|Espelho|Steel/.test(Ua.p) ? "mpr-esq-chapa" : (/guarda|Corrim|Montante do/.test(Ua.p) ? "mpr-esq-guarda" : "mpr-esq-barra");
Ta += '<line class="' + Xa + '" x1="' + m(Ra + (Va[0] - La.mn[0]) * Qa) + '" y1="' + m(Sa + (La.mx[1] - Va[1]) * Qa) + '" x2="' + m(Ra + (Wa[0] - La.mn[0]) * Qa) + '" y2="' + m(Sa + (La.mx[1] - Wa[1]) * Qa) + '"/>'; });
return Ta;
}
return '<svg viewBox="0 0 320 130" class="mpr-esq" role="img" aria-label="Prévia">' + Ha(function (Ia) { return [Ia[0], -Ia[2]]; }, 4, "planta") + Ha(function (Ia) { return [Ia[0], Ia[1]]; }, 166, "elevação") + "</svg>";
}
var Da = {
TIPOS: F, ORDEM: G, DICAS: Aa, EXTRA: ia, registrarTipo: ka, ajudantes: ja,
padrao: J, normalizar: L, validar: Q, gerar: la, identidade: ma, prontas: na, parParaRefazer: oa,
retangulo: S, ladoDoClique: ca, gradeKgM2: W, lerNiveis: P, alturasGuarda: E, lerPilar: aa,
desenho: za, dica: Ba, esquema: Ca, corteDe: V
};
a.MetalProntas = Da;
if (typeof module !== "undefined" && module.exports) module.exports = Da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
