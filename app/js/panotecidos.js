/*RA:122f207542dedaca1789aff27db2cebb:ea75cb1e8336ae0db04c5fd9ab6caa84*/
(function (a) {
"use strict";
function b(l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A) {
return { id: l, nome: m, uso: n, trama: o, rug: p, lus: q, amas: r, op: s, origem: A ? "ficha" : "partida", fonte: A || "",
fis: { gsm: t, urdume: u, trama: v, cis: w, flexU: x * 1e-6, flexT: y * 1e-6, atrito: z, amort: 1, compr: 0.25 } };
}
var c = [
b("linho", "Linho", "cev", "linho", 0.95, 0.15, 0.8, 1, 180, 480, 420, 45, 18, 14, 0.35),
b("linhao", "Linhão de estofado", "ev", "linhao", 0.96, 0.18, 0.5, 1, 330, 600, 520, 90, 60, 50, 0.4),
b("percal", "Algodão percal", "c", "percal", 0.9, 0.12, 0.9, 1, 120, 450, 350, 40, 7, 5, 0.3),
b("cetim", "Cetim", "cv", "cetim", 0.42, 0.1, 0.45, 1, 110, 340, 290, 14, 2, 1.6, 0.2),
b("malha", "Malha de algodão", "c", "malha", 0.94, 0.2, 0.5, 1, 155, 90, 55, 25, 2.5, 2, 0.4),
b("sarja", "Sarja de algodão", "cev", "sarja", 0.92, 0.12, 0.5, 1, 227, 482, 441, 100, 35.6, 9.3, 0.35),
b("jeans", "Jeans", "ce", "sarja", 0.94, 0.1, 0.5, 1, 406.9, 700, 550, 120, 80, 45, 0.4),
b("veludo", "Veludo", "cev", "veludo", 0.88, 0.95, 0.3, 1, 240, 80, 60, 25, 6, 5, 0.5),
b("chenile", "Chenile", "e", "chenile", 0.97, 0.5, 0.25, 1, 380, 400, 350, 80, 60, 50, 0.45),
b("boucle", "Bouclé", "e", "boucle", 0.98, 0.45, 0.1, 1, 420, 300, 280, 60, 70, 60, 0.5),
b("suede", "Suede", "e", "suede", 0.94, 0.55, 0.2, 1, 250, 300, 260, 60, 25, 22, 0.5),
b("couro", "Couro", "e", "couro", 0.46, 0, 0.35, 1, 900, 1500, 1400, 500, 900, 850, 0.5),
b("sintetico", "Couro sintético", "e", "couro", 0.4, 0, 0.2, 1, 380, 600, 550, 200, 120, 110, 0.5),
b("voil", "Voil", "v", "voil", 0.85, 0.1, 0.3, 0.5, 55, 250, 220, 8, 0.6, 0.5, 0.2),
b("renda", "Renda", "cv", "renda", 0.9, 0.1, 0.2, 0.9, 130, 220, 180, 20, 3, 2.4, 0.35),
b("blecaute", "Blecaute", "v", "percal", 0.8, 0.05, 0.25, 1, 260, 450, 400, 90, 60, 55, 0.35)
];
var d = {}; c.forEach(function (l) { d[l.id] = l; });
function e(l) { var m = {}, n; for (n in l) m[n] = l[n]; m.gsm = l.gsm * 2 + 220; m.urdume = Math.min(600, l.urdume * 1.6); m.trama = Math.min(600, l.trama * 1.6); m.cis = Math.min(90, l.cis * 2); m.flexU = l.flexU * 2 + 5e-5; m.flexT = l.flexT * 2 + 5e-5; return m; }
var f = [["Branco", "#f1efea"], ["Off-white", "#e6e1d6"], ["Cru", "#d8cdb8"], ["Areia", "#c4b394"], ["Bege", "#b09b7e"], ["Caramelo", "#9a6238"], ["Terracota", "#a9583a"], ["Mostarda", "#b98d2c"], ["Rosa", "#c99a9f"], ["Vinho", "#5c2230"],
["Verde oliva", "#66694a"], ["Verde", "#3f5b47"], ["Azul", "#4a6a8a"], ["Azul marinho", "#232f49"], ["Cinza claro", "#b4b5b5"], ["Cinza", "#777a7e"], ["Grafite", "#3a3d41"], ["Marrom", "#4b3526"], ["Preto", "#1e1e20"]];
function g(l) {
var m = String(l || "").toLowerCase();
if (/sint[ée]tico|cour[íi]n|cour[oa] eco/.test(m)) return "sintetico";
if (/couro|leather/.test(m)) return "couro"; if (/veludo|velvet|plush/.test(m)) return "veludo"; if (/boucl|teddy/.test(m)) return "boucle"; if (/chenil/.test(m)) return "chenile"; if (/suede|camur/.test(m)) return "suede";
if (/voil|tule/.test(m)) return "voil"; if (/renda/.test(m)) return "renda"; if (/cetim|seda/.test(m)) return "cetim"; if (/jeans|denim/.test(m)) return "jeans"; if (/sarja/.test(m)) return "sarja"; if (/percal|len[çc]ol|algod/.test(m)) return "percal"; if (/malha/.test(m)) return "malha";
return /tecido|(^|\s)linho|pano|estofad/.test(m) ? "linhao" : null;
}
function h(l) { return l ? c.filter(function (m) { return m.uso.indexOf(l) >= 0; }) : c.slice(); }
function i(l) { return d[l] || null; }
function j(l) { var m = /^#?([0-9a-f]{6})$/i.exec(String(l || "")); return m ? "#" + m[1].toLowerCase() : null; }
var k = { lista: h, obter: i, CORES: f, doMaterial: g, comManta: e, hex: j };
a.PanoTecidos = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : this);
