/*RA:fd4c4b113b92edc88b8ad619dc4a3a8d:b181365fb452ee3671fd31e7f73a56c4*/
(function (a) {
"use strict";
function b(H) { return Array.isArray(H) ? H : []; }
function c(H) { return H == null ? "" : String(H); }
function d(H, I) {
if (a[H]) return a[H];
if (typeof require === "function") { try { return require(I); } catch (J) { } }
return null;
}
function e() { return d("BimAcabVis", "./bimacabvis.js"); }
function f() { return d("BimPintar", "./bimpintar.js"); }
function g() { return d("BimInstTipos", "./biminsttipos.js"); }
function h(H) { return c(H).normalize ? c(H).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase() : c(H).toLowerCase(); }
var i = "pintura";
var j = [
{ id: "padrao", rotulo: "Padrão RA" },
{ id: "tintas", rotulo: "Tintas" },
{ id: "ceramicos", rotulo: "Cerâmicos e porcelanato" },
{ id: "pedras", rotulo: "Pedras" },
{ id: "madeira", rotulo: "Madeira e MDF" },
{ id: "metais", rotulo: "Metais" },
{ id: "outros", rotulo: "Outros" }
];
function k() { return d("BimRevest", "./bimrevest.js"); }
b(k() && k().GRUPOS).forEach(function (H) { j.push({ id: H.id, rotulo: H.rotulo || H.nome }); });
var l = {}, m = {};
j.forEach(function (H, I) { l[H.id] = H.rotulo; m[H.id] = I; });
var n = [
["C01", "Branco neve", "#f5f4f0"], ["C02", "Branco gelo", "#ebe8e0"], ["C03", "Off-white", "#e7e2d6"], ["C04", "Creme", "#eadfc2"],
["C05", "Palha", "#dccfa8"], ["C06", "Areia", "#d4c3a0"], ["C07", "Bege", "#cdb99a"], ["C08", "Camurça", "#b99a73"],
["C09", "Terracota", "#b5694a"], ["C10", "Telha", "#9c4f36"], ["C11", "Ocre", "#d1a23c"], ["C12", "Verde sálvia", "#a9b59a"],
["C13", "Verde musgo", "#6f7a56"], ["C14", "Azul névoa", "#b9cbd6"], ["C15", "Azul petróleo", "#3f6877"], ["C16", "Azul marinho", "#26364f"],
["C17", "Cinza claro", "#d3d3d0"], ["C18", "Cinza médio", "#9a9c9d"], ["C19", "Cinza chumbo", "#5c5f62"], ["C20", "Grafite", "#3b3e42"],
["C21", "Preto", "#1f2022"], ["C22", "Rosa antigo", "#d8b4a6"], ["C23", "Vinho", "#5e2a33"], ["C24", "Marrom café", "#4b3a2f"]
];
var o = { fosco: 0.92, acetinado: 0.6, semibrilho: 0.35 };
var p = [
{ id: "acrilica", rotulo: "Tinta acrílica", acabs: ["fosco", "acetinado", "semibrilho"], slug: "pintura_lisa", codigo: "88489" },
{ id: "latex", rotulo: "Tinta látex", acabs: ["fosco"], slug: "pintura_lisa", codigo: "88489" },
{ id: "esmalte", rotulo: "Esmalte sintético", acabs: ["fosco", "acetinado", "semibrilho"], slug: "pintura_lisa", codigo: "" },
{ id: "textura", rotulo: "Textura acrílica", acabs: ["fosco"], slug: "reboco_rustico_offwhite", codigo: "95305" },
{ id: "grafiato", rotulo: "Grafiato", acabs: ["fosco"], slug: "reboco_rustico_offwhite", codigo: "", rugBase: 0.97 }
];
var q = [
["porc-60-polido-branco", "Porcelanato 60x60 polido branco", "#e9e8e3", "porcelanato_branco_60", 0.25, 0, { sub: "Porcelanato", pad: "grade60" }],
["porc-60-acet-areia", "Porcelanato 60x60 acetinado areia", "#d9ccb1", "porcelanato_acetinado_claro", 0.45, 0, { sub: "Porcelanato", pad: "grade60" }],
["porc-60-rustico-cinza", "Porcelanato 60x60 rústico cinza", "#9a958c", "porcelanato_antiderrapante_externo", 0.8, 0, { sub: "Porcelanato", pad: "grade60" }],
["porc-60-acet-grafite", "Porcelanato 60x60 acetinado grafite", "#4b4e52", "porcelanato_grafite", 0.45, 0, { sub: "Porcelanato", pad: "grade60" }],
["porc-60-cimento", "Porcelanato 60x60 efeito cimento queimado", "#9c9a95", "cimento_queimado", 0.7, 0, { sub: "Porcelanato", pad: "grade60" }],
["porc-120-polido-branco", "Porcelanato 60x120 polido branco", "#ecebe6", "porcelanato_branco_60", 0.22, 0, { sub: "Porcelanato", pad: "grade120" }],
["porc-120-acet-cinza", "Porcelanato 60x120 acetinado cinza", "#b6b4ae", "porcelanato_branco_60", 0.45, 0, { sub: "Porcelanato", pad: "grade120" }],
["porc-120-marmore", "Porcelanato 60x120 efeito mármore", "#e6e7ea", "marmore_branco", 0.2, 0, { sub: "Porcelanato", pad: "veio" }],
["porc-20x120-carvalho", "Porcelanato 20x120 amadeirado carvalho", "#b58a55", "piso_laminado_claro", 0.5, 0, { sub: "Porcelanato", pad: "madeira" }],
["porc-20x120-nogueira", "Porcelanato 20x120 amadeirado nogueira", "#6e4a31", "madeira_nogueira", 0.5, 0, { sub: "Porcelanato", pad: "madeira" }],
["porc-20x120-escuro", "Porcelanato 20x120 amadeirado escuro", "#4a3224", "madeira_escura_imbuia", 0.5, 0, { sub: "Porcelanato", pad: "madeira" }],
["cer-30x60-acet-branca", "Cerâmica 30x60 acetinada branca", "#f1f1ee", "azulejo_porcelanato_bwc", 0.35, 0, { sub: "Cerâmica", pad: "grade30" }],
["cer-30x60-brilho-branca", "Cerâmica 30x60 brilhante branca", "#f4f4f1", "azulejo_porcelanato_bwc", 0.15, 0, { sub: "Cerâmica", pad: "grade30" }],
["cer-30x60-acet-cinza", "Cerâmica 30x60 acetinada cinza", "#b9b9b6", "azulejo_porcelanato_bwc", 0.35, 0, { sub: "Cerâmica", pad: "grade30" }],
["cer-30x60-acet-bege", "Cerâmica 30x60 acetinada bege", "#d8cbb2", "azulejo_porcelanato_bwc", 0.35, 0, { sub: "Cerâmica", pad: "grade30" }],
["cer-20x20-branca", "Cerâmica esmaltada 20x20 branca", "#f1f1ee", "azulejo_porcelanato_bwc", 0.2, 0, { sub: "Cerâmica", pad: "grade20", codigo: "87265" }],
["cer-25x35-branca", "Cerâmica esmaltada 25x35 branca", "#f1f1ee", "azulejo_porcelanato_bwc", 0.2, 0, { sub: "Cerâmica", pad: "grade30", codigo: "87269" }],
["cer-33x45-branca", "Cerâmica esmaltada 33x45 branca", "#f1f1ee", "azulejo_porcelanato_bwc", 0.2, 0, { sub: "Cerâmica", pad: "grade30", codigo: "87273" }],
["cer-60x60-branca", "Cerâmica esmaltada 60x60 acetinada branca", "#eeeeeb", "azulejo_porcelanato_bwc", 0.4, 0, { sub: "Cerâmica", pad: "grade60", codigo: "104611" }],
["subway-branco-brilho", "Subway 7,5x15 branco brilhante", "#f3f3f0", "azulejo_porcelanato_bwc", 0.12, 0, { sub: "Subway 7,5x15", pad: "subway" }],
["subway-branco-acet", "Subway 7,5x15 branco acetinado", "#eeeeea", "azulejo_porcelanato_bwc", 0.4, 0, { sub: "Subway 7,5x15", pad: "subway" }],
["subway-cinza", "Subway 7,5x15 cinza claro", "#b7bab9", "azulejo_porcelanato_bwc", 0.15, 0, { sub: "Subway 7,5x15", pad: "subway" }],
["subway-grafite", "Subway 7,5x15 grafite", "#44484b", "azulejo_porcelanato_bwc", 0.15, 0, { sub: "Subway 7,5x15", pad: "subway" }],
["subway-verde", "Subway 7,5x15 verde", "#5f7f6c", "azulejo_porcelanato_bwc", 0.15, 0, { sub: "Subway 7,5x15", pad: "subway" }],
["pastilha-porcelana-25", "Pastilha de porcelana 2,5x2,5", "#d9dedf", "pastilha_vidro", 0.25, 0, { sub: "Pastilha e hidráulico", pad: "mosaico", codigo: "104616" }],
["pastilha-porcelana-5", "Pastilha de porcelana 5x5", "#d9dedf", "pastilha_vidro", 0.25, 0, { sub: "Pastilha e hidráulico", pad: "mosaico", codigo: "104615" }],
["pastilha-vidro", "Pastilha de vidro", "#7fb2bd", "pastilha_vidro", 0.15, 0, { sub: "Pastilha e hidráulico", pad: "mosaico" }],
["ladrilho-hidraulico", "Ladrilho hidráulico", "#a2835a", "ladrilho_hidraulico", 0.55, 0, { sub: "Pastilha e hidráulico", pad: "mosaico" }]
];
var r = [
["granito-sao-gabriel", "Granito preto São Gabriel", "#1d1e20", "granito_preto", 0.2, 0, { sub: "Granitos", pad: "veio" }],
["granito-itaunas", "Granito branco Itaúnas", "#d8d6d0", "granito_cinza", 0.25, 0, { sub: "Granitos", pad: "veio" }],
["granito-ubatuba", "Granito verde Ubatuba", "#2f3b33", "", 0.22, 0, { sub: "Granitos", pad: "veio" }],
["granito-andorinha", "Granito cinza Andorinha", "#a1a2a3", "granito_cinza", 0.25, 0, { sub: "Granitos", pad: "veio" }],
["quartzo-branco", "Quartzo branco", "#f1f0ec", "", 0.18, 0, { sub: "Quartzo e nanoglass", pad: "liso" }],
["nanoglass", "Nanoglass branco", "#f4f4f0", "", 0.08, 0, { sub: "Quartzo e nanoglass", pad: "liso" }],
["marmore-carrara", "Mármore Carrara", "#e4e5e8", "marmore_branco", 0.22, 0, { sub: "Mármores", pad: "veio" }]
];
var s = [
["mdf-carvalho", "MDF carvalho natural", "#b58a55", "piso_laminado_claro", 0.5, 0, { pad: "madeira" }],
["mdf-nogueira", "MDF nogueira", "#6e4a31", "madeira_nogueira", 0.5, 0, { pad: "madeira" }],
["mdf-freijo", "MDF freijó", "#c4a073", "madeira_clara_freijo", 0.5, 0, { pad: "madeira" }],
["mdf-cinza", "MDF cinza", "#8d8a85", "plastico_liso_branco", 0.5, 0, { pad: "liso" }],
["mdf-branco-tx", "MDF branco TX", "#f1f1ef", "plastico_liso_branco", 0.47, 0, { pad: "madeira" }],
["mdf-louro", "MDF louro", "#c9a46a", "madeira_clara_freijo", 0.5, 0, { pad: "madeira" }],
["mdf-amendoa", "MDF amêndoa", "#c8a77f", "madeira_tabua_vertical_avela", 0.5, 0, { pad: "madeira" }]
];
var t = [
["metal-inox-escovado", "Inox escovado", "#c4c8cc", "inox_escovado", 0.38, 0.85, { pad: "metal" }],
["metal-aluminio-natural", "Alumínio natural", "#d2d5d8", "aluminio_escovado", 0.4, 0.9, { pad: "metal" }],
["metal-aluminio-branco", "Alumínio branco", "#f1f1ef", "", 0.4, 0.7, { pad: "liso" }],
["metal-aluminio-preto", "Alumínio preto", "#1d1f21", "", 0.4, 0.7, { pad: "liso" }],
["metal-dourado", "Metal dourado", "#c9a24b", "", 0.28, 0.95, { pad: "metal" }],
["metal-champanhe", "Metal champanhe", "#cdb892", "", 0.3, 0.9, { pad: "metal" }],
["metal-corten", "Aço corten", "#8a4b2a", "", 0.72, 0.55, { pad: "liso" }]
];
var u = [
["vidro-incolor", "Vidro incolor", "#dcebe8", "", 0.02, 0, { sub: "Vidros", pad: "vidro", op: 0.25 }],
["vidro-fume", "Vidro fumê", "#5f6766", "", 0.02, 0, { sub: "Vidros", pad: "vidro", op: 0.5 }],
["espelho-prata", "Espelho prata", "#e6e8ea", "", 0.02, 0.95, { sub: "Vidros", pad: "metal" }],
["tijolinho-palha", "Tijolinho aparente palha", "#d6b98f", "tijolo_macico_colonial_palha", 0.9, 0, { sub: "Alvenaria e concreto", pad: "tijolo" }],
["tijolinho-laranja", "Tijolinho aparente laranja", "#b86b43", "tijolinho_laranja", 0.9, 0, { sub: "Alvenaria e concreto", pad: "tijolo" }],
["cimento-queimado", "Cimento queimado", "#9d9b96", "cimento_queimado", 0.7, 0, { sub: "Alvenaria e concreto", pad: "liso" }],
["concreto-liso", "Concreto aparente liso", "#b9b7b1", "concreto_liso_claro", 0.8, 0, { sub: "Alvenaria e concreto", pad: "liso" }],
["papel-liso", "Papel de parede liso", "#d9cfc0", "pintura_lisa", 0.8, 0, { sub: "Papel de parede", pad: "liso" }],
["papel-texturizado", "Papel de parede texturizado", "#cfc3ad", "reboco_rustico_offwhite", 0.85, 0, { sub: "Papel de parede", pad: "linho" }]
];
function v(H) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 52">' + H + "</svg>"); }
function w(H, I) {
var J = /^#([0-9a-f]{6})$/i.exec(H); if (!J) return "#888888";
var K = parseInt(J[1], 16), L = [(K >> 16) & 255, (K >> 8) & 255, K & 255].map(function (M) { M = Math.round(M + (I > 0 ? (255 - M) * I : M * I)); return Math.max(0, Math.min(255, M)); });
return "#" + L.map(function (M) { return (M < 16 ? "0" : "") + M.toString(16); }).join("");
}
function x(H, I) {
var J = w(H, -0.18), K = w(H, 0.35), L = '<rect width="64" height="52" fill="' + H + '"/>', M;
if (I === "grade60" || I === "grade20" || I === "grade30" || I === "grade120" || I === "mosaico") {
var N = I === "grade20" ? 5 : (I === "mosaico" ? 8 : (I === "grade120" ? 2 : 3)), O = I === "grade20" ? 4 : (I === "mosaico" ? 7 : (I === "grade120" ? 3 : 3));
for (M = 1; M < N; M++) L += '<line x1="' + (64 * M / N) + '" y1="0" x2="' + (64 * M / N) + '" y2="52" stroke="' + J + '" stroke-width="1.2"/>';
for (M = 1; M < O; M++) L += '<line x1="0" y1="' + (52 * M / O) + '" x2="64" y2="' + (52 * M / O) + '" stroke="' + J + '" stroke-width="1.2"/>';
} else if (I === "subway" || I === "tijolo") {
var P = I === "tijolo" ? 8.6 : 10.4, Q = I === "tijolo" ? 16 : 21;
for (M = 1; M * P < 52; M++) {
L += '<line x1="0" y1="' + (M * P) + '" x2="64" y2="' + (M * P) + '" stroke="' + J + '" stroke-width="1.2"/>';
for (var R = (M % 2 ? Q / 2 : 0); R < 64; R += Q) if (R > 0) L += '<line x1="' + R + '" y1="' + ((M - 1) * P) + '" x2="' + R + '" y2="' + (M * P) + '" stroke="' + J + '" stroke-width="1.2"/>';
}
} else if (I === "madeira") {
for (M = 1; M < 6; M++) L += '<line x1="0" y1="' + (M * 8.6) + '" x2="64" y2="' + (M * 8.6) + '" stroke="' + J + '" stroke-width="1"/>';
for (M = 0; M < 6; M++) L += '<path d="M0 ' + (M * 8.6 + 4) + ' C20 ' + (M * 8.6 + 1) + ' 40 ' + (M * 8.6 + 7) + ' 64 ' + (M * 8.6 + 4) + '" fill="none" stroke="' + K + '" stroke-width="0.8" opacity=".7"/>';
} else if (I === "veio") {
L += '<path d="M-2 40 C14 28 26 44 40 24 S58 10 66 14" fill="none" stroke="' + J + '" stroke-width="1.4" opacity=".75"/><path d="M6 52 C20 38 30 40 44 30" fill="none" stroke="' + K + '" stroke-width="1" opacity=".8"/>';
} else if (I === "metal") {
L += '<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="' + K + '"/><stop offset=".5" stop-color="' + H + '"/><stop offset="1" stop-color="' + J + '"/></linearGradient></defs><rect width="64" height="52" fill="url(#g)"/>';
} else if (I === "vidro") {
L = '<rect width="64" height="52" fill="#ffffff"/><rect x="6" y="6" width="52" height="40" fill="' + H + '" opacity=".75" stroke="' + J + '" stroke-width="1.5"/><path d="M14 40 L30 12" stroke="#ffffff" stroke-width="3" opacity=".7"/>';
} else if (I === "linho") {
for (M = 1; M < 13; M++) L += '<line x1="' + (M * 5) + '" y1="0" x2="' + (M * 5) + '" y2="52" stroke="' + J + '" stroke-width=".7" opacity=".6"/>';
}
return v(L + '<rect x=".5" y=".5" width="63" height="51" fill="none" stroke="#00000033"/>');
}
var y = null, z = null, A = null;
function B(H, I, J, K, L, M, N, O) {
O = O || {};
var P = c(O.codigo);
return { id: i + ":" + I, cat: i, idVis: "pc-" + I, nome: J, material: J, grupoId: H, grupo: l[H], ordemGrupo: m[H], sub: O.sub || null,
cor: K, slug: L || "", rug: M, met: N || 0, op: O.op || 0, codigo: P, aOrcar: !P, servico: O.servico || "Revestimento",
familia: c(O.busca), icone: x(K, O.pad || "liso"), origem: "pintura" };
}
function C() {
var H = [], I = F();
I.forEach(function (J) {
var K = /pintura|textura|reboco|verniz/i.test(J.rotulo);
H.push({ id: i + ":" + J.id, cat: i, idVis: null, nome: J.rotulo, material: J.rotulo, grupoId: "padrao", grupo: l.padrao, ordemGrupo: 0, sub: null,
cor: J.cor, slug: J.slug || "", rug: J.rug == null ? 0.8 : J.rug, met: J.met || 0, op: 0, codigo: "", aOrcar: false, servico: K ? "Pintura" : "Revestimento",
familia: "", icone: x(J.cor, "liso"), origem: "pintura", antigo: true });
});
p.forEach(function (J) {
J.acabs.forEach(function (K) {
n.forEach(function (L) {
var M = J.rugBase || o[K];
var N = B("tintas", J.id + "-" + K + "-" + L[0].toLowerCase(), J.rotulo + " " + K + " — " + L[1] + " (RA-" + L[0] + ")", L[2], J.slug, M, 0,
{ sub: J.rotulo + " · " + K, codigo: J.codigo, servico: "Pintura", pad: J.id === "textura" || J.id === "grafiato" ? "linho" : "liso",
busca: J.rotulo + " " + K + " " + L[1] + " RA-" + L[0] + " " + L[2] + (J.id === "latex" ? " latex" : "") });
H.push(N);
});
});
});
[["ceramicos", q], ["pedras", r], ["madeira", s], ["metais", t], ["outros", u]].forEach(function (J) {
J[1].forEach(function (K) {
var L = K[6] || {}, M = {}; Object.keys(L).forEach(function (N) { M[N] = L[N]; });
M.busca = K[1] + " " + K[2] + (M.codigo ? " SINAPI " + M.codigo : "");
H.push(B(J[0], K[0], K[1], K[2], K[3], K[4], K[5], M));
});
});
return H.concat(D());
}
function D() {
var H = k(); if (!H) return [];
return H.ITENS.map(function (I) {
var J = B(I.grupo, "rv-" + I.id, I.nome, H.corMedia(I), I.rev.slug || "", I.rev.rug == null ? 0.85 : I.rev.rug, 0, { sub: I.sub, busca: I.nome + " " + (I.sub || "") + " volume relevo 3d revestimento", pad: E[I.grupo] || "liso" });
J.rev = H.revDe(I); J.idRev = I.id; J.volume = true; return J;
});
}
var E = { "rev-pedra": "veio", "rev-madeira": "madeira", "rev-tijolo": "tijolo", "rev-placa": "grade60", "rev-verde": "linho" };
function F() {
var H = f(), I = e(), J = [];
b(H && H.MATERIAIS).forEach(function (K) {
var L = I && I.porNome ? I.porNome(K.rotulo) : null;
J.push({ id: K.id, rotulo: K.rotulo, cor: K.cor, slug: L ? L.slug : "", rug: L ? L.rug : undefined, met: L ? L.met : 0 });
});
return J;
}
var G = {
CAT: i, GRUPOS: j, CARTELA: n, TIPOS_TINTA: p, host: null, ultimo: null,
itens: function () {
if (y) return y;
y = C(); z = {}; A = {};
y.forEach(function (H) { if (!z[h(H.material)]) z[h(H.material)] = H; A[H.id] = H; });
return y;
},
esquecer: function () { y = null; z = null; A = null; },
registrarVisual: function () {
var H = e(); if (!H || !H.registrar) return 0;
var I = this.itens().filter(function (J) { return J.idVis; }).map(function (J) {
var K = { id: J.idVis, rotulo: J.material, grupo: J.grupoId === "metais" ? "metal" : "fachada", cor: J.cor, slug: J.slug, rug: J.rug, met: J.met };
if (J.op) K.op = J.op;
return K;
});
H.registrar(I); return I.length;
},
porNome: function (H) { this.itens(); return z[h(H)] || null; },
porId: function (H) { this.itens(); return A[H] || null; },
grupoItens: function (H) { return this.itens().filter(function (I) { return I.grupoId === H; }); },
bolaDe: function (H) {
if (!H) return "";
if (H.volume) return "v-" + H.idRev;
if (H.antigo && H.slug && H.slug !== "pintura_lisa") return "a-" + H.id.replace(/^pintura:/, "");
if (H.antigo || H.grupoId === "tintas") return /textura|grafiato|reboco|chapisco/i.test(H.nome) ? "_rugoso" : "_liso";
return H.idVis.replace(/^pc-/, "l-");
},
contagem: function () {
var H = {}, I = 0;
this.itens().forEach(function (J) { H[J.grupoId] = (H[J.grupoId] || 0) + 1; I++; });
return { total: I, porGrupo: H };
},
pesquisar: function (H, I) {
var J = h(H).trim(), K = J ? J.split(/\s+/) : [];
return this.itens().filter(function (L) {
if (I && I !== "todos" && L.grupoId !== I) return false;
if (!K.length) return true;
var M = h(L.nome + " " + L.familia + " " + L.grupo + " " + (L.sub || ""));
return K.every(function (N) { return M.indexOf(N) >= 0; });
});
},
opcoesDe: function (H) { var I = { material: H.material, codigo: H.codigo || "" }; if (H.rev) I.rev = H.rev; return I; },
servicoDe: function (H) {
var I = this.porNome(H); if (!I || I.antigo) return null;
return { servico: I.servico, aOrcar: I.aOrcar, grupo: I.grupoId };
},
aplicar: function (H) {
if (!H) return false;
this.ultimo = H;
if (this.host && this.host.escolher) { try { this.host.escolher(H); } catch (I) { return false; } }
return true;
},
registrar: function () {
var H = g(); if (!H || !H.registrarCategoria) return false;
var I = this;
H.registrarCategoria(i, {
rotulo: "Material do Pintar",
abas: j.filter(function (J) { return true; }),
catalogo: function () { return I.itens(); },
contexto: function () { return { cat: i, atual: I.ultimo, alvo: { pintura: true } }; },
aplicar: function (J) { return I.aplicar(J); },
esquecer: function () { }
});
return true;
}
};
G.registrarVisual();
try { G.registrar(); } catch (H) { }
if (typeof module !== "undefined" && module.exports) module.exports = G;
a.BimPintarCat = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
