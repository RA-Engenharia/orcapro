/*RA:8d9acb7bdb1e30c7b968ed7ddd1bee26:c339c8b62cf9b665f4ef17691737dcad*/
(function (a) {
"use strict";
var b = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "ë": "e", "í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o", "ú": "u", "ù": "u", "û": "u", "ü": "u", "ç": "c", "ñ": "n" };
function c(p) {
return String(p == null ? "" : p).toLowerCase().replace(/[áàâãäéêèëíìîïóòôõöúùûüçñ]/g, function (q) { return b[q] || q; })
.replace(/[_\-\/]+/g, " ").replace(/\s+/g, " ").trim();
}
function d(p) {
var q = /^#?([0-9a-f]{6})$/i.exec(String(p || ""));
if (!q) return [0.5, 0.5, 0.5];
var r = parseInt(q[1], 16);
return [((r >> 16) & 255) / 255, ((r >> 8) & 255) / 255, (r & 255) / 255];
}
var e = [
{ id: "ac-textura-grafite", rotulo: "Textura grafite", grupo: "fachada", cor: "#3b3e42", slug: "pintura_lisa", rug: 0.9, met: 0 },
{ id: "ac-cimenticio-grafite", rotulo: "Cimentício grafite (concreto polido)", grupo: "fachada", cor: "#45484c", slug: "concreto_liso_claro", rug: 0.8, met: 0 },
{ id: "ac-textura-offwhite", rotulo: "Textura off-white", grupo: "fachada", cor: "#e7e2d6", slug: "pintura_lisa", rug: 0.95, met: 0 },
{ id: "ac-pintura-branca", rotulo: "Pintura branca", grupo: "fachada", cor: "#f3f2ee", slug: "reboco_rustico_offwhite", rug: 0.85, met: 0 },
{ id: "ac-pintura-branco-gelo", rotulo: "Pintura branco gelo", grupo: "fachada", cor: "#ebe8e0", slug: "reboco_rustico_offwhite", rug: 0.9, met: 0 },
{ id: "ac-concreto-aparente", rotulo: "Concreto aparente (fôrma)", grupo: "fachada", cor: "#a09f9b", slug: "concreto_aparente_formas", rug: 0.9, met: 0 },
{ id: "ac-ripado-cumaru", rotulo: "Ripado de madeira (cumaru)", grupo: "fachada", cor: "#9c6a3c", slug: "madeira_angelim_pedra", rug: 0.6, met: 0 },
{ id: "ac-ripado-freijo", rotulo: "Ripado de madeira (freijó)", grupo: "fachada", cor: "#c4a073", slug: "madeira_clara_freijo", rug: 0.6, met: 0 },
{ id: "ac-cimenticio", rotulo: "Revestimento cimentício (concreto liso)", grupo: "fachada", cor: "#b9b7b1", slug: "concreto_liso_claro", rug: 0.8, met: 0 },
{ id: "ac-pedra-sao-tome", rotulo: "Pedra São Tomé", grupo: "fachada", cor: "#d8b283", slug: "pedra_sao_tome", rug: 0.85, met: 0 },
{ id: "ac-pedra-moledo", rotulo: "Pedra moledo", grupo: "fachada", cor: "#d2c9a7", slug: "pedra_moledo_clara", rug: 0.9, met: 0 },
{ id: "ac-porcelanato-amadeirado", rotulo: "Porcelanato amadeirado", grupo: "fachada", cor: "#b58a55", slug: "piso_laminado_claro", rug: 0.5, met: 0 },
{ id: "ac-tijolinho", rotulo: "Tijolinho aparente", grupo: "fachada", cor: "#b86b43", slug: "tijolinho_laranja", rug: 0.9, met: 0 },
{ id: "ac-metal-preto", rotulo: "Metal preto fosco", grupo: "metal", cor: "#1f2123", slug: "", rug: 0.45, met: 0.5 },
{ id: "ac-azulejo-branco", rotulo: "Revestimento cerâmico branco", grupo: "fachada", cor: "#f1f1ee", slug: "azulejo_porcelanato_bwc", rug: 0.3, met: 0 },
{ id: "ac-porcelanato-marmorizado-branco", rotulo: "Porcelanato marmorizado branco", grupo: "fachada", cor: "#e9e6e1", slug: "", rug: 0.2, met: 0 },
{ id: "ac-azulejo-branco-tijolinho", rotulo: "Azulejo branco tijolinho", grupo: "fachada", cor: "#f4f3ef", slug: "", rug: 0.3, met: 0 },
{ id: "ac-grama", rotulo: "Grama", grupo: "piso", cor: "#5e8f2e", slug: "grama", rug: 0.95, met: 0 },
{ id: "ac-deck-cumaru", rotulo: "Deck de madeira (cumaru)", grupo: "piso", cor: "#8d6a43", slug: "madeira_deck", rug: 0.7, met: 0 },
{ id: "ac-porcelanato-areia", rotulo: "Porcelanato areia 90x90", grupo: "piso", cor: "#d9ccb1", slug: "porcelanato_acetinado_claro", rug: 0.45, met: 0 },
{ id: "ac-porcelanato-externo", rotulo: "Porcelanato externo antiderrapante", grupo: "piso", cor: "#bfb39c", slug: "porcelanato_antiderrapante_externo", rug: 0.75, met: 0 },
{ id: "ac-porcelanato-branco", rotulo: "Porcelanato branco 60x60", grupo: "piso", cor: "#e9e8e3", slug: "porcelanato_branco_60", rug: 0.4, met: 0 },
{ id: "ac-concregrama", rotulo: "Concregrama (piso drenante)", grupo: "piso", cor: "#7a8a52", slug: "piso_permeavel", rug: 0.9, met: 0 },
{ id: "ac-seixo", rotulo: "Seixo rolado", grupo: "piso", cor: "#d3cdbf", slug: "cascalho", rug: 0.95, met: 0 },
{ id: "ac-concreto-desempenado", rotulo: "Concreto desempenado", grupo: "piso", cor: "#a9a59d", slug: "concreto_natural_greige", rug: 0.9, met: 0 },
{ id: "ac-terra", rotulo: "Terra", grupo: "piso", cor: "#7a6143", slug: "terra", rug: 1, met: 0 },
{ id: "ac-borda-atermica", rotulo: "Borda atérmica de concreto claro", grupo: "piso", cor: "#e4e0d5", slug: "concreto_liso_claro", rug: 0.8, met: 0 },
{ id: "ac-face-madeirada", rotulo: "Face inferior madeirada", grupo: "madeira", cor: "#b98f5f", slug: "madeira_clara_freijo", rug: 0.6, met: 0 },
{ id: "ac-casco-fibra", rotulo: "Casco de plástico reforçado (fibra) azul-claro", grupo: "agua", cor: "#5db7e4", slug: "", rug: 0.3, met: 0 },
{ id: "ac-agua-piscina", rotulo: "Água da piscina (turquesa)", grupo: "agua", cor: "#35c2d6", slug: "", rug: 0.03, met: 0, op: 0.55 }
];
var f = {}, g = {};
e.forEach(function (p) { f[p.id] = p; g[c(p.rotulo)] = p; });
function h(p) {
var q = c(p); if (!q) return null;
return g[q] || f[String(p).trim()] || (a.BimPinturaPeca ? a.BimPinturaPeca.entrada(p) : null);
}
var i = [
[/deck|cumaru/, "ac-deck-cumaru"],
[/concregrama|drenante|intertravad|permeavel/, "ac-concregrama"],
[/seixo|pedrisco|brita/, "ac-seixo"],
[/concreto desempenado|desempenado|passeio/, "ac-concreto-desempenado"],
[/grama|gramado|forracao/, "ac-grama"],
[/sao tome|pedra/, "ac-pedra-sao-tome"],
[/externo|antiderrapante/, "ac-porcelanato-externo"],
[/porcelanato.{0,40}(branco|60x60|60x120)|60x60|60x120/, "ac-porcelanato-branco"],
[/porcelanato|ceramic|piso/, "ac-porcelanato-areia"],
[/terra|solo/, "ac-terra"]
];
var j = [
[/grafite/, "ac-textura-grafite"],
[/concreto aparente/, "ac-concreto-aparente"],
[/ripad|cumaru/, "ac-ripado-cumaru"],
[/freijo/, "ac-ripado-freijo"],
[/cimenticio/, "ac-cimenticio"],
[/sao tome/, "ac-pedra-sao-tome"],
[/moledo|pedra/, "ac-pedra-moledo"],
[/amadeirad/, "ac-porcelanato-amadeirado"],
[/tijolinho|tijolo aparente/, "ac-tijolinho"],
[/preto fosco|metal/, "ac-metal-preto"],
[/azulejo|revestimento ceramic|porcelanato/, "ac-azulejo-branco"],
[/off ?white|textura/, "ac-textura-offwhite"],
[/branco gelo|pintura|reboco|gesso/, "ac-pintura-branco-gelo"],
[/branc/, "ac-pintura-branca"]
];
function k(p, q) {
var r = h(p); if (r) return r;
var s = c(p); if (!s || s === "-") return null;
var t = q === "piso" ? i : j;
for (var u = 0; u < t.length; u++) if (t[u][0].test(s)) return f[t[u][1]];
return null;
}
function l(p) { p = p < 0 ? 0 : (p > 1 ? 1 : p); return p <= 0.04045 ? p / 12.92 : Math.pow((p + 0.055) / 1.055, 2.4); }
function m(p, q) {
var r = p && q && p.slug ? q[p.slug] : null;
if (r && p.tom) return p.tom.slice();
if (!r || r.natural) return [1, 1, 1];
var s = d(p.cor), t = [];
for (var u = 0; u < 3; u++) { var v = l(s[u]) / Math.max(l(r.media[u]), 0.002); t.push(v < 0.02 ? 0.02 : (v > 6 ? 6 : v)); }
return t;
}
function n(p) {
(p || []).forEach(function (q) {
if (!q || !q.id || !q.rotulo || f[q.id] || g[c(q.rotulo)]) return;
e.push(q); f[q.id] = q; g[c(q.rotulo)] = q;
});
}
var o = { registrar: n, tinta: m, CATALOGO: e, porNome: h, resolver: k, rgb: d, normalizar: c, REGRAS_PISO: i, REGRAS_PAREDE: j };
a.BimAcabVis = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
