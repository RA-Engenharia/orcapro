/*RA:bd4c6ad82dc4ebc54e4ee23c82934797:e1b85579da8e9e542a0cfe23a29d48f5*/
(function (a) {
"use strict";
var b = [
{ id: "entorno", nome: "Terreno e entorno", cor: "#8d7a5f" },
{ id: "fundacao", nome: "Fundação", cor: "#9c8b72" },
{ id: "armacao", nome: "Armação", cor: "#d0342c" },
{ id: "concreto", nome: "Pilares, vigas e lajes de concreto", cor: "#8f959e" },
{ id: "ligacoes", nome: "Ligações metálicas", cor: "#39424e" },
{ id: "metalica", nome: "Estrutura metálica", cor: "#51607a" },
{ id: "madeira", nome: "Pilares e vigas de madeira", cor: "#b07a45" },
{ id: "paineis", nome: "Painéis de parede", cor: "#d9b46c" },
{ id: "vedacoes", nome: "Paredes e vedações", cor: "#c9a58a" },
{ id: "fechamentos", nome: "Fechamentos internos", cor: "#cfd3d6" },
{ id: "cobertura", nome: "Cobertura", cor: "#5c8fb8" },
{ id: "forros", nome: "Forros", cor: "#c79a6b" },
{ id: "pisos", nome: "Pisos e revestimentos", cor: "#a7a39a" },
{ id: "ripados", nome: "Ripados e brises", cor: "#9a6a3c" },
{ id: "esquadrias", nome: "Esquadrias", cor: "#6c8a73" },
{ id: "instalacoes", nome: "Instalações", cor: "#2f7fd1" },
{ id: "loucas", nome: "Louças, metais e bancadas", cor: "#7fb3c9" },
{ id: "mobiliario", nome: "Mobiliário e equipamentos", cor: "#8b6fae" },
{ id: "externo", nome: "Área externa", cor: "#6f9a4f" },
{ id: "outros", nome: "Outros", cor: "#9aa0a6" }
];
var c = {}; b.forEach(function (J, K) { J.ordem = K; c[J.id] = J; });
function d(J) { return J == null ? "" : String(J); }
function e(J) { return Array.isArray(J) ? J : []; }
function f(J) {
return d(J).toLowerCase().replace(/[áàâã]/g, "a").replace(/[éê]/g, "e").replace(/[í]/g, "i").replace(/[óôõ]/g, "o")
.replace(/[ú]/g, "u").replace(/ç/g, "c").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
var g = {}; b.forEach(function (J) { g[f(J.nome)] = J; g[J.id] = J; });
var h = { "fundacoes": "fundacao", "armadura": "armacao", "armaduras": "armacao", "aco": "armacao",
"estrutura de concreto": "concreto", "concreto armado": "concreto", "estrutura de madeira": "madeira",
"madeira": "madeira", "woodframe": "paineis", "paineis": "paineis", "paredes": "vedacoes", "alvenaria": "vedacoes",
"drywall": "fechamentos", "telhado": "cobertura", "forro": "forros", "pisos": "pisos", "revestimentos": "pisos",
"brises": "ripados", "ripado": "ripados", "portas e janelas": "esquadrias", "hidraulica": "instalacoes",
"eletrica": "instalacoes", "instalacoes": "instalacoes", "loucas": "loucas", "mobiliario": "mobiliario",
"paisagismo": "externo", "terreno": "entorno", "topografia": "entorno" };
function i(J) {
var K = f(J);
if (!K) return null;
if (g[K]) return g[K];
if (h[K]) return c[h[K]];
return { id: "c:" + K, nome: d(J).replace(/^\s+|\s+$/g, ""), cor: j(K), ordem: 500, livre: true };
}
function j(J) {
var K = 0; for (var L = 0; L < J.length; L++) K = (K * 31 + J.charCodeAt(L)) % 360;
return "hsl(" + K + ",38%,52%)";
}
function k(J, K) { return K.test(f(J)); }
function l(J) {
var K = d(J && J.tipo).toUpperCase().replace(/^IFC/, "");
var L = [J && J.nome, J && J.nomeIfc, J && J.descricao, J && J.familia, J && J.etapa].join(" ");
var M = k(L, /madeira|wood|itauba|pinus|eucalipt|mlc|clt|glulam/);
var N = k(L, /concreto|concrete|c\d{2}\b|fck/);
var O = k(L, /\baco\b|steel|metalic|perfil|w\d{3}|u enrijecido/);
if (/^REINFORCING(BAR|MESH)|^TENDON/.test(K)) return "armacao";
if (/^FOOTING|^PILE|^CAISSON/.test(K)) return "fundacao";
if (/^SITE|^GEOGRAPHICELEMENT|^ANNOTATION|^EARTHWORKS/.test(K)) return "entorno";
if (/^MECHANICALFASTENER|^FASTENER|^DISCRETEACCESSORY/.test(K)) return "ligacoes";
if (/^(PIPE|DUCT|CABLE|FLOW|DISTRIBUTION|ELECTRIC|LIGHTFIXTURE|OUTLET|SWITCHINGDEVICE|LAMP|PROTECTIVEDEVICE|SANITARYTERMINAL|WASTETERMINAL|VALVE|PUMP|TANK|FIRESUPPRESSION|ALARM|SENSOR|AIRTERMINAL)/.test(K)) {
return /^SANITARYTERMINAL|^WASTETERMINAL/.test(K) ? "loucas" : "instalacoes";
}
if (/^DOOR|^WINDOW/.test(K)) return "esquadrias";
if (/^FURNITURE|^FURNISHING|^SYSTEMFURNITURE/.test(K)) return "mobiliario";
if (/^ROOF/.test(K)) return "cobertura";
if (/^STAIR|^RAMP|^RAILING/.test(K)) return k(L, /extern|calcada|deck|paisag/) ? "externo" : "outros";
if (/^(COLUMN|BEAM|MEMBER)/.test(K)) {
if (M) return "madeira";
if (/^MEMBER/.test(K) && k(L, /painel|woodframe|montante|quadro/)) return "paineis";
if (O && !N) return "metalica";
if (k(L, /baldrame|viga de equilibrio|viga de fundacao/)) return "fundacao";
return "concreto";
}
if (/^SLAB/.test(K)) {
if (k(L, /lastro|concreto magro|radier/)) return "fundacao";
if (k(L, /cobertura|telhado/)) return "cobertura";
if (k(L, /contrapiso|piso|revestimento/) && !k(L, /laje/)) return "pisos";
return "concreto";
}
if (/^(WALL|CURTAINWALL)/.test(K)) {
if (k(L, /woodframe|painel|steel ?frame/)) return "paineis";
if (k(L, /drywall|gesso|cimenticia interna/)) return "fechamentos";
return "vedacoes";
}
if (/^COVERING/.test(K)) {
if (k(L, /forro|ceiling/)) return "forros";
if (k(L, /telha|cobertura|roof|vidro da cobertura/)) return "cobertura";
if (k(L, /ripa|brise/)) return "ripados";
if (k(L, /osb|membrana|woodframe/)) return "paineis";
return "pisos";
}
if (/^PLATE/.test(K)) {
if (k(L, /chapa de base|berco|aco|galvaniz/)) return "ligacoes";
if (k(L, /osb|woodframe|painel/)) return "paineis";
if (k(L, /cimenticia|drywall|gesso/)) return "fechamentos";
return "outros";
}
if (k(L, /fundac|sapata|baldrame|bloco de coroamento|estaca/)) return "fundacao";
if (k(L, /deck|calcada|cerca|paisag|jardim/)) return "externo";
return "outros";
}
function m(J) {
var K = J && J.disciplinaPeca;
if (K && d(K).replace(/\s/g, "")) {
var L = i(K);
return { id: L.id, nome: L.nome, cor: L.cor, ordem: L.ordem, fonte: "carimbo" };
}
var M = c[l(J)] || c.outros;
return { id: M.id, nome: M.nome, cor: M.cor, ordem: M.ordem, fonte: "regra" };
}
function n(J) { return (J && (J.chave || J.uid)) || ""; }
function o(J) {
var K = {}, L = [];
e(J).forEach(function (M) {
if (!M) return;
var N = m(M), O = n(M);
var P = K[N.id];
if (!P) { P = K[N.id] = { id: N.id, nome: N.nome, cor: N.cor, ordem: N.ordem, n: 0, chaves: [], carimbo: 0, regra: 0 }; L.push(P); }
P.n++; if (O) P.chaves.push(O);
if (N.fonte === "carimbo") P.carimbo++; else P.regra++;
});
L.sort(function (M, N) { return (M.ordem - N.ordem) || (M.nome < N.nome ? -1 : M.nome > N.nome ? 1 : 0); });
return L;
}
function p(J) {
var K = /^\s*(\d+)(?:[.,](\d+))?/.exec(d(J));
return K ? (parseInt(K[1], 10) * 1000 + (K[2] ? parseInt(K[2], 10) : 0)) : 1e9;
}
function q(J) {
var K = {}, L = [];
e(J).forEach(function (M) {
if (!M) return;
var N = d(M.etapa).replace(/^\s+|\s+$/g, "") || "Sem etapa";
var O = f(N), P = K[O];
if (!P) { P = K[O] = { id: "e:" + O, nome: N, n: 0, chaves: [], ordem: N === "Sem etapa" ? 2e9 : p(N) }; L.push(P); }
P.n++; var Q = n(M); if (Q) P.chaves.push(Q);
});
L.sort(function (M, N) { return (M.ordem - N.ordem) || (M.nome < N.nome ? -1 : 1); });
return L;
}
function r(J) {
var K = /^\s*M\s*(\d+)/i.exec(d(J));
if (K) return parseInt(K[1], 10);
var L = /^\s*(\d+)/.exec(d(J));
return L ? parseInt(L[1], 10) : 1e9;
}
function s(J) {
var K = {}, L = [];
e(J).forEach(function (M) {
if (!M) return;
var N = d(M.montagem).replace(/^\s+|\s+$/g, "") || "Sem etapa de montagem";
var O = f(N), P = K[O];
if (!P) {
var Q = /^\s*(M\s*\d+)/i.exec(N);
P = K[O] = { id: "m:" + O, nome: N, codigo: Q ? Q[1].replace(/\s+/g, "").toUpperCase() : "", n: 0, chaves: [],
ordem: N === "Sem etapa de montagem" ? 2e9 : r(N) };
L.push(P);
}
P.n++; var R = n(M); if (R) P.chaves.push(R);
});
L.sort(function (M, N) { return (M.ordem - N.ordem) || (M.nome < N.nome ? -1 : 1); });
return L;
}
function t(J, K) {
var L = e(J).filter(function (Q) { return Q.ordem < 2e9; });
var M = L.length;
if (!M) return { n: 0, k: -1, ate: [], atual: [], nome: "", codigo: "" };
K = Math.max(0, Math.min(M - 1, parseInt(K, 10) || 0));
var N = [], O = {};
for (var P = 0; P <= K; P++) L[P].chaves.forEach(function (Q) { if (!O[Q]) { O[Q] = 1; N.push(Q); } });
return { n: M, k: K, ate: N, atual: L[K].chaves.slice(), nome: L[K].nome, codigo: L[K].codigo };
}
function u(J, K) {
var L = {}; e(K).forEach(function (O) { L[O] = 1; });
var M = {}, N = [];
e(J).forEach(function (O) {
if (!L[O.id]) return;
O.chaves.forEach(function (P) { if (!M[P]) { M[P] = 1; N.push(P); } });
});
return N;
}
function v(J, K) {
var L = null;
if (K) { L = {}; e(K).forEach(function (N) { L[N] = 1; }); }
var M = {};
e(J).forEach(function (N) {
if (L && !L[N.id]) return;
var O = w(N.cor);
N.chaves.forEach(function (P) { M[P] = O; });
});
return M;
}
function w(J) {
var K = d(J);
if (/^#[0-9a-f]{6}$/i.test(K)) return K.toLowerCase();
var L = /^hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)$/i.exec(K);
if (!L) return "#9aa0a6";
var M = +L[1] / 360, N = +L[2] / 100, O = +L[3] / 100;
function P(Q) { var R = (Q + M * 12) % 12, S = N * Math.min(O, 1 - O); var T = O - S * Math.max(-1, Math.min(R - 3, Math.min(9 - R, 1))); return ("0" + Math.round(T * 255).toString(16)).slice(-2); }
return "#" + P(0) + P(8) + P(4);
}
var x = ["fundacao", "armacao", "concreto", "metalica", "madeira", "ligacoes", "paineis"];
var y = ["instalacoes", "rx:instala|hidrau|hidross|eletric|sanitar"];
var z = ["mobiliario", "rx:equipament|mobili"];
var A = ["rx:existente|a demolir|passarela"];
var B = [
{ id: "v:fundacao", rotulo: "Só fundação", inclui: ["fundacao"] },
{ id: "v:estrutura", rotulo: "Fundação + estrutura", inclui: x },
{ id: "v:fund-terreno", rotulo: "Fundação + topografia", inclui: ["fundacao", "entorno"] },
{ id: "v:armacao", rotulo: "Só armação", inclui: ["armacao"] },
{ id: "v:sem-terreno", rotulo: "Tudo sem a topografia", exceto: ["entorno"] },
{ id: "v:sem-equip", rotulo: "Sem equipamentos e instalações", exceto: z.concat(y) },
{ id: "v:sem-existente", rotulo: "Sem o existente (passarela…)", exceto: A }
];
var C = {}; B.forEach(function (J) { C[J.id] = J; });
function D(J, K) {
if (K.indexOf("rx:") !== 0) return J.id === K;
return new RegExp(K.slice(3)).test(f(J.nome));
}
function E(J, K) { for (var L = 0; L < K.length; L++) if (D(J, K[L])) return true; return false; }
function F(J, K) {
var L = C[K];
if (!L) return [];
return e(J).filter(function (M) {
if (!(M.n > 0)) return false;
return L.inclui ? E(M, L.inclui) : !E(M, L.exceto || []);
}).map(function (M) { return M.id; });
}
function G(J) {
var K = e(J).filter(function (M) { return M.n > 0; });
var L = {};
return B.map(function (M) {
var N = F(K, M.id);
var O = M.inclui ? N.length > 0 : (N.length > 0 && N.length < K.length);
var P = N.slice().sort().join("|");
if (!O || L[P]) return null;
L[P] = 1;
return { id: M.id, rotulo: M.rotulo, grupos: N.length };
}).filter(Boolean);
}
var H = [
{ id: "fundacao", rotulo: "Só fundação" },
{ id: "armacao", rotulo: "Só armação" },
{ id: "concreto", rotulo: "Só pilares, vigas e lajes de concreto" },
{ id: "madeira", rotulo: "Só pilares e vigas de madeira" },
{ id: "paineis", rotulo: "Só painéis de parede" },
{ id: "cobertura", rotulo: "Só cobertura" },
{ id: "instalacoes", rotulo: "Só instalações" }
];
var I = {
GRUPOS: b, ATALHOS: H, VISTAS: B, idsDaVista: F, vistasDisponiveis: G, norm: f,
regra: l, classificar: m, grupoDoCarimbo: i,
agrupar: o, agruparPorEtapa: q, ordemEtapa: p,
agruparPorMontagem: s, ordemMontagem: r, sequencia: t,
chavesDe: u, pinturaDe: v, hex: w
};
a.BimDisc = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
