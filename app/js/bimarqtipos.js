/*RA:44d74c290d0daa1d55f5c2bcc4635f2e:d60625658969985c88fc95e6a9da047d*/
(function (a) {
"use strict";
function b(z) { return Array.isArray(z) ? z : []; }
function c(z) { return z == null ? "" : String(z); }
function d(z, A) {
if (a[z]) return a[z];
if (typeof require === "function") { try { return require(A); } catch (B) { } }
return null;
}
function e() { return d("BimInstTipos", "./biminsttipos.js"); }
function f() { var z = a.RetratoPeca; return !!(z && z.disponivel && z.disponivel()); }
function g(z) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(z); } catch (A) {} }
function h(z, A) { try { if (a.UI && a.UI.toast) a.UI.toast(z, A || "info"); } catch (B) {} }
var i = {
porta: { rotulo: "Porta", familias: ["porta"], dica: "clique numa parede criada aqui: o vão abre sozinho." },
janela: { rotulo: "Janela", familias: ["janela"], dica: "clique numa parede criada aqui: o vão abre sozinho, com o peitoril." },
componente: { rotulo: "Componente", familias: ["mobiliario", "loucas", "cozinha", "banho", "lazer", "luminaria", "paisagismo", "equipamento", "generico", "guarda_corpo"],
dica: "clique no lugar no modelo; a barra de espaço gira 90°." }
};
var j = ["porta", "janela", "componente"];
var k = [["mobiliario", "Mobiliário"], ["planejado", "Planejado"], ["cozinha", "Cozinha"], ["banho", "Banho"], ["loucas", "Louças e metais"],
["lazer", "Lazer e área gourmet"], ["luminaria", "Luminária"], ["paisagismo", "Paisagismo"], ["equipamento", "Equipamento"],
["guarda_corpo", "Guarda-corpo"], ["generico", "Genérico"]];
var l = {}, m = k.map(function (z) { return z[0]; }); k.forEach(function (z) { l[z[0]] = z[1]; });
var n = {
porta: [
["De abrir, em madeira", [["ra-porta-giro", "p80"], ["ra-porta-lisa-branca", "p80"], ["ra-porta-almofadada", "p80"], ["ra-porta-frisada", "p80"], ["ra-porta-com-vidro", "p80"],
["ra-porta-ripada", "p80"], ["ra-porta-madeira-veneziana", "p80"], ["ra-porta-pivotante", "v120"], ["ra-porta-giro-2f", "d160"]]],
["De correr", [["ra-porta-correr", "c200"], ["ra-porta-correr-branca", "c200"], ["ra-porta-correr-preta", "c200"], ["ra-porta-correr-3f", "t300"], ["ra-porta-correr-4f", "q400"],
["ra-porta-correr-aparente", "r90"]]],
["De alumínio", [["ra-porta-aluminio-vidro", "a80"], ["ra-porta-aluminio-veneziana", "a80"], ["ra-porta-aluminio-lambril", "a80"]]],
["De vidro temperado", [["ra-porta-vidro-temperado", "g90"], ["ra-porta-vidro-temperado-2f", "g180"]]],
["Corta-fogo", [["ra-porta-corta-fogo", "k90"], ["ra-porta-corta-fogo-2f", "k160"]]]
],
janela: [
["De correr", [["ra-janela-correr", "j1210"], ["ra-janela-correr-branca", "j1210"], ["ra-janela-correr-preta", "j1210"], ["ra-janela-correr-4f", "n2012"], ["ra-janela-veneziana", "w1512"],
["ra-janela-integrada", "i1512"]]],
["Maxim-ar e basculante", [["ra-janela-maxim-ar", "x8060"], ["ra-janela-basculante", "b6060"]]],
["De vidro temperado", [["ra-janela-temperado-2f", "y1210"], ["ra-janela-temperado-4f", "z2012"]]],
["De abrir e de vidro fixo", [["ra-janela-abrir-madeira", "d1212"], ["ra-janela-vidro-fixo", "f1010"]]]
]
};
var o = {}, p = {}, q = {}, r = {};
Object.keys(n).forEach(function (z) {
r[z] = n[z][0][1][0];
n[z].forEach(function (A) { A[1].forEach(function (B) { o[B[0]] = Object.keys(o).length + 1; p[B[0]] = B[1]; q[B[0]] = A[0]; }); });
});
var s = 8;
var t = /^(.*?)\s*(\d{1,2}[.,]\d{2}|\d{2,4})\s*[x×]\s*(\d{1,2}[.,]\d{2}|\d{2,4})(?:\s*(?:mm|cm|m)(?=\s|$))?\s*(.*)$/i;
function u(z) {
var A = c(z && z.nome), B = c(z && z.familia) + " : "; if (A.indexOf(B) === 0) A = A.slice(B.length);
var C = t.exec(A); if (!C || C[1].length > 24 || C[4].length > 48) return null;
return { antes: C[1].trim(), larg: C[2], alt: C[3], jeito: C[4].replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim() };
}
function v(z, A, B) {
var C = [], D = {}, E = {}, F = {};
b(A).forEach(function (I) { E[I.famId] = (E[I.famId] || 0) + 1; });
b(y.catalogo(z)).forEach(function (I) { if (p[I.famId] && p[I.famId] === I.tipoId) F[I.famId] = u(I); });
b(A).forEach(function (I) {
var J = u(I), K = q[I.famId] || c(I.familia);
if (!J) { C.push({ jeito: E[I.famId] > s ? "linha" : "tipo", grupo: K, nome: c(I.nome), sub: "", tipos: [{ t: I, rotulo: "" }], usual: I }); return; }
var L = I.famId + "|" + J.antes + "|" + J.jeito, M = D[L], N = /\(([^)]*)\)/.exec(c(I.familia)), O = c(I.familia).replace(/\s*\([^)]*\)/, "") + (J.jeito ? " " + J.jeito : "");
if (!M) { M = D[L] = { jeito: "modelo", grupo: K, nome: J.antes || O, sub: J.antes ? O : (N ? N[1] : ""), tipos: [], usual: null, _m: [] }; C.push(M); }
M.tipos.push({ t: I, rotulo: "" }); M._m.push(J);
});
C.forEach(function (I) {
if (I.jeito !== "modelo") return;
var J = {}, K = null, L, M = F[I.tipos[0].t.famId], N = -1;
I._m.forEach(function (O) { J[O.alt] = (J[O.alt] || 0) + 1; if (K === null || J[O.alt] > J[K]) K = O.alt; });
I.tipos.forEach(function (O, P) { var Q = I._m[P]; O.rotulo = z === "porta" && Q.alt === K ? Q.larg : Q.larg + " × " + Q.alt; });
if (z === "porta") I.sub = (I.sub ? I.sub + ", " : "") + "altura " + K + (/[.,]/.test(K) ? " m" : "");
for (L = 0; L < I.tipos.length && N < 0; L++) if (B && I.tipos[L].t.id === B.id) N = L;
for (L = 0; L < I.tipos.length && N < 0; L++) if (M && I._m[L].larg === M.larg && I._m[L].alt === M.alt) N = L;
I.usual = I.tipos[N < 0 ? Math.floor((I.tipos.length - 1) / 2) : N].t;
delete I._m;
if (z === "porta") I.tipos = I.tipos.filter(function (O) { return O.rotulo.indexOf("×") < 0; }).concat(I.tipos.filter(function (O) { return O.rotulo.indexOf("×") >= 0; }));
});
var G = [], H = {}; C.forEach(function (I) { if (!H[I.grupo]) { H[I.grupo] = []; G.push(I.grupo); } H[I.grupo].push(I); });
return G.reduce(function (I, J) { return I.concat(H[J]); }, []);
}
function w(z) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 52"><rect width="64" height="52" fill="#fff"/>' + z + "</svg>"); }
var x = {
porta: w('<rect x="20" y="6" width="24" height="42" fill="none" stroke="#5b6573" stroke-width="2.5"/><rect x="24" y="10" width="16" height="38" fill="#d9c3a3" stroke="#8a6d45" stroke-width="1.5"/><circle cx="37" cy="30" r="1.6" fill="#5b6573"/>'),
janela: w('<rect x="14" y="10" width="36" height="32" fill="#dcecf7" stroke="#5b6573" stroke-width="2.5"/><line x1="32" y1="10" x2="32" y2="42" stroke="#5b6573" stroke-width="2"/><line x1="14" y1="26" x2="50" y2="26" stroke="#5b6573" stroke-width="2"/>'),
componente: w('<rect x="12" y="20" width="40" height="18" rx="2" fill="#c9b79c" stroke="#7a6446" stroke-width="2"/><rect x="16" y="38" width="4" height="8" fill="#7a6446"/><rect x="44" y="38" width="4" height="8" fill="#7a6446"/><rect x="16" y="10" width="32" height="10" rx="2" fill="#dccdb6" stroke="#7a6446" stroke-width="2"/>')
};
var y = {
CATS: i, ORDEM: j, GRUPOS: k, MODELOS: n, medidaDe: u, modelos: v, _atual: {},
host: null,
configurar: function (z) { this.host = z || null; this.esquecer(); return this; },
fontes: function () {
if (this.host && this.host.fontes) return this.host.fontes();
try { if (a.FamiliaUI && a.FamiliaUI.biblioteca) return a.FamiliaUI.biblioteca(); } catch (A) {}
var z = d("FamiliasRA", "./familiasra.js");
return z ? z.lista() : [];
},
grupoDe: function (z) {
if (/^ra-plan-/.test(c(z && z.id))) return "planejado";
return c(z && z.categoria);
},
_cache: {},
esquecer: function () { this._cache = {}; },
catalogo: function (z) {
var A = i[z]; if (!A) return [];
var B = Date.now(), C = this._cache[z];
if (C && B - C.t < 2000) return C.lista;
var D = this, E = a.FamiliasMob, F = d("FamFotos", "./famfotos.js"), G = [];
b(this.fontes()).forEach(function (H) {
if (!H || !H.id || A.familias.indexOf(H.categoria) < 0) return;
var I = D.grupoDe(H); if (!l[I]) I = "generico";
var J = z === "componente" ? l[I] : null, K = z === "componente" ? m.indexOf(I) : 0;
var L = b(H.tipos).length ? H.tipos : [{ id: "", nome: "Padrão" }];
L.forEach(function (M) {
var N = { id: z + ":" + H.id + ":" + c(M.id), cat: z, nome: c(H.nome) + " : " + c(M.nome || M.id), familia: c(H.nome), famId: H.id, tipoId: c(M.id),
origem: "familia", grupo: J, ordemGrupo: K, daRA: /^ra-/.test(H.id) ? 0 : 1, icone: x[z], foto: H.categoria };
var O = F ? (F.doTipo ? F.doTipo(H, M) : F.de(H.id, M)) : null;
if (O) N.icone = O.foto;
else if (E && E.miniatura && H.geometria === "mob" && a.document) N.miniatura = function () { return E.miniatura(H.id, c(M.id)); };
G.push(N);
});
});
G.sort(function (H, I) { return (H.ordemGrupo - I.ordemGrupo) || (H.daRA - I.daRA) || ((o[H.famId] || 999) - (o[I.famId] || 999)) || H.nome.localeCompare(I.nome); });
this._cache[z] = { t: B, lista: G };
return G;
},
atual: function (z) {
var A = this._atual[z], B = e(), C = A && B ? B.tipo(A) : null;
if (C && C.miniatura && !f()) { try { var D = C.miniatura(); if (D) { var E = {}; Object.keys(C).forEach(function (F) { E[F] = C[F]; }); E.icone = D; return E; } } catch (F) {} }
return C || null;
},
esquema: function (z) {
var A = i[z], B = this; if (!A) return null;
var C = this.atual(z);
return { titulo: A.rotulo, icone: "familia", arqCat: z, semEditarTipo: true,
secoes: [{ nome: "Colocação", params: [
{ id: "arq:como", rotulo: "Como", leitura: true, valor: C ? "Está armado: " + A.dica : "Escolha o tipo acima; depois, " + A.dica },
{ id: "arq:bib", rotulo: "Biblioteca", tipo: "botao", rotuloBotao: "Abrir a biblioteca de famílias", fn: function () { B.abrirBiblioteca(); } }
] }] };
},
abrirBiblioteca: function () {
if (this.host && this.host.biblioteca) return this.host.biblioteca();
try { if (a.Gestao && a.Gestao._famSync && a.Gestao._famAbrir) { a.Gestao._famSync(); a.Gestao._famAbrir("biblioteca"); return true; } } catch (z) {}
return false;
},
contexto: function (z) {
var A = z && z.arqCat; if (!i[A]) return null;
return { cat: A, atual: this.atual(A), alvo: { arq: true } };
},
_pintar: function (z) { try { if (a.BimShell && a.BimShell.pintarProps) a.BimShell.pintarProps(this.esquema(z)); } catch (A) {} },
aplicar: function (z) {
if (!z || !i[z.cat]) return false;
var A = null; b(this.fontes()).forEach(function (C) { if (C && C.id === z.famId) A = C; });
if (!A) { h("Família não encontrada na biblioteca: " + c(z.familia), "aviso"); return false; }
var B = false;
try {
if (this.host && this.host.colocar) B = this.host.colocar(A, z.tipoId) !== false;
else if (a.FamiliaUI && a.FamiliaUI._ctx && a.FamiliaUI._ctx.colocar) { a.FamiliaUI._ctx.colocar(A, z.tipoId); B = true; }
} catch (C) { B = false; }
if (!B) { h("Não consegui armar " + c(z.nome) + ".", "aviso"); return false; }
this._atual[z.cat] = z.id;
this._barra();
this._pintar(z.cat);
return true;
},
_barra: function () { try { if (a.BimBarraOpcoes && a.BimBarraOpcoes.pintar) a.BimBarraOpcoes.pintar(); } catch (z) {} },
armada: function (z, A) {
var B = null; j.forEach(function (E) { if (!B && z && i[E].familias.indexOf(z.categoria) >= 0) B = E; }); if (!B) return false;
var C = B + ":" + z.id + ":" + c(A), D = this._atual[B] !== C;
if (D) { this._atual[B] = C; this.esquecer(); if (e() && e().esquecerFonte) e().esquecerFonte(); }
this._barra();
this._pintar(B);
return true;
},
abrir: function (z) {
var A = i[z], B = e(); if (!A || !B) return false;
try { if (this.host && this.host.preparar) this.host.preparar(); else if (a.Gestao && a.Gestao._famSync) a.Gestao._famSync(true); } catch (I) {}
this.esquecer(); if (B.esquecerFonte) B.esquecerFonte();
var C = this.catalogo(z);
if (!C.length) { h("Não há família de " + A.rotulo.toLowerCase() + " na biblioteca.", "aviso"); return false; }
var D = B.recentes(z)[0] || null;
if (!D && z === "componente") {
this._pintar(z);
g("Componente: escolha o tipo em Propriedades.");
try {
var E = a.document, F = E && E.querySelector ? E.querySelector(".rv-props .rv-tsel") : null;
if (F && B.abrirLista) B.abrirLista(F, { cat: z, atual: null, alvo: { arq: true } });
} catch (I) {}
return true;
}
var G = r[z], H = G ? C.filter(function (I) { return I.famId === G[0] && I.tipoId === G[1]; })[0] : null;
return this.aplicar(D || H || C[0]);
}
};
y.registrar = function () {
var z = e(); if (!z || !z.registrarCategoria) return false;
j.forEach(function (A) {
z.registrarCategoria(A, {
rotulo: i[A].rotulo,
galeria: { grupo: function (B) { return c(B.grupo || q[B.famId] || B.familia); },
modelos: A === "componente" ? null : function (B, C) { return v(A, B, C); },
dica: A === "porta" ? "A foto coloca a medida mais comum; os botões, a largura que você escolher (em metros)." : "A foto coloca a medida mais comum; os botões, a que você escolher (largura × altura, em metros)." },
catalogo: function () { return y.catalogo(A); },
contexto: function (B) { return y.contexto(B); },
aplicar: function (B) { return y.aplicar(B); },
esquecer: function () { y.esquecer(); }
});
});
return true;
};
if (typeof module !== "undefined" && module.exports) module.exports = y;
a.BimArqTipos = y;
try { y.registrar(); } catch (z) {}
})(typeof window !== "undefined" ? window : globalThis);
