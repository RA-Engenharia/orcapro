/*RA:6219b50ec55ff303a930ba34b31ee488:7ad8765e40fc889e2dec71b519760b6e*/
(function (a) {
"use strict";
function b(y) { return Array.isArray(y) ? y : []; }
function c(y) { return y == null ? "" : String(y); }
function d(y) { return c(y).replace(/[&<>"]/g, function (z) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[z]; }); }
var e = ["tipo", "desc", "pronta", "cat", "dn"];
var f = { tipo: "Do mesmo tipo", desc: "Com a mesma descrição", pronta: "Da mesma peça pronta", cat: "Da mesma categoria", dn: "Do mesmo sistema e DN" };
var g = { tipo: "mesmo tipo", desc: "mesma descrição", pronta: "mesma peça pronta", cat: "mesma categoria", dn: "mesmo sistema e DN" };
var h = {
IFCWALL: "Paredes", IFCWALLSTANDARDCASE: "Paredes", IFCCURTAINWALL: "Fechamentos de fachada", IFCSLAB: "Lajes e pisos", IFCCOLUMN: "Pilares",
IFCBEAM: "Vigas", IFCMEMBER: "Barras", IFCPLATE: "Chapas", IFCRAILING: "Guarda-corpos e corrimãos", IFCMECHANICALFASTENER: "Parafusos e chumbadores",
IFCFASTENER: "Fixadores", IFCDOOR: "Portas", IFCWINDOW: "Janelas", IFCSTAIR: "Escadas", IFCSTAIRFLIGHT: "Lances de escada", IFCRAMP: "Rampas",
IFCRAMPFLIGHT: "Lances de rampa", IFCROOF: "Coberturas", IFCCOVERING: "Revestimentos e forros", IFCFOOTING: "Fundações", IFCPILE: "Estacas",
IFCPIPESEGMENT: "Tubos", IFCPIPEFITTING: "Conexões", IFCFLOWTERMINAL: "Aparelhos", IFCSANITARYTERMINAL: "Louças e metais",
IFCDUCTSEGMENT: "Dutos", IFCDUCTFITTING: "Conexões de duto", IFCCABLECARRIERSEGMENT: "Eletrocalhas e eletrodutos", IFCCABLECARRIERFITTING: "Conexões elétricas",
IFCLIGHTFIXTURE: "Luminárias", IFCELECTRICAPPLIANCE: "Equipamentos elétricos", IFCOUTLET: "Tomadas", IFCSWITCHINGDEVICE: "Interruptores",
IFCELECTRICDISTRIBUTIONBOARD: "Quadros elétricos", IFCPROTECTIVEDEVICE: "Dispositivos de proteção", IFCCABLESEGMENT: "Cabos", IFCJUNCTIONBOX: "Caixas de passagem", IFCCABLEFITTING: "Conexões elétricas",
IFCVALVE: "Registros e válvulas", IFCWASTETERMINAL: "Ralos e caixas", IFCFIRESUPPRESSIONTERMINAL: "Sprinklers e hidrantes", IFCFLOWSEGMENT: "Tubos", IFCFLOWFITTING: "Conexões", IFCFLOWSTORAGEDEVICE: "Reservatórios",
IFCBUILDINGELEMENTPROXY: "Elementos genéricos", IFCFURNISHINGELEMENT: "Mobiliário", IFCFURNITURE: "Mobiliário", IFCSPACE: "Ambientes",
IFCREINFORCINGBAR: "Armaduras", IFCREINFORCINGMESH: "Telas de armadura", IFCGEOGRAPHICELEMENT: "Terreno", IFCSITE: "Terreno", IFCTANK: "Tanques"
};
function i(y) {
var z = c(y).toUpperCase();
if (h[z]) return h[z];
return z ? z.replace(/^IFC/, "").toLowerCase().replace(/^./, function (A) { return A.toUpperCase(); }) : "Sem categoria";
}
function j(y, z) { var A = y ? y[z] : null; return A == null || A === "" ? null : String(A); }
function k(y, z) {
if (z === "tipo") return c(y.tipoNome || y.tipo);
if (z === "desc") return c(y.desc);
if (z === "pronta") return c(y.prontaNome || "peça pronta");
if (z === "cat") return c(y.catNome || y.cat);
if (z === "dn") return c(y.dnNome || y.dn);
return "";
}
function l(y, z, A, B) {
var C = j(y, A); if (!C) return [];
var D = [], E = {};
b(z).forEach(function (F) {
if (!F || !F.uid || E[F.uid]) return;
if (B === "vista" && !F.vis) return;
if (j(F, A) !== C) return;
E[F.uid] = 1; D.push(F.uid);
});
return D;
}
function m(y, z) {
if (!y) return [];
var A = [];
e.forEach(function (B) {
if (!j(y, B)) return;
A.push({ k: B, rotulo: f[B], valor: k(y, B), nVista: l(y, z, B, "vista").length, nProjeto: l(y, z, B, "projeto").length });
});
return A;
}
function n(y, z, A) {
return g[y] + (z ? " · " + k(z, y) : "") + " · " + (A === "vista" ? "nesta vista" : "no projeto");
}
function o(y, z) { return y + (y === 1 ? " selecionado" : " selecionados") + (z ? " (" + z + ")" : ""); }
function p(y, z) {
var A = {}, B = {}, C = {};
b(z).forEach(function (G) {
if (!G || !G.uid) return; A[G.uid] = G;
var H = j(G, "pronta"); if (H && /^pronta:/.test(H)) { (B[H] = B[H] || []).push(G.uid); C[H] = G.prontaNome || "peça pronta"; }
});
var D = { livres: [], fixas: [], ifc: [], parciais: [] }, E = {}, F = {};
b(y).forEach(function (G) {
if (F[G]) return; F[G] = 1;
var H = A[G];
if (!H || !H.editavel) { D.ifc.push(G); return; }
if (H.fixo) D.fixas.push(G); else D.livres.push(G);
var I = j(H, "pronta"); if (I && B[I]) (E[I] = E[I] || []).push(G);
});
Object.keys(E).forEach(function (G) {
if (E[G].length >= B[G].length) return;
D.parciais.push({ pronta: G, nome: C[G], nSel: E[G].length, nTotal: B[G].length, resto: B[G].filter(function (H) { return !F[H]; }) });
});
return D;
}
function q(y, z) {
var A = b(y).filter(function (B) { return /^edit:/.test(B); }).map(function (B) { return { op: "apagar", id: B.slice(5) }; });
if (!A.length) return null;
return { op: "lote", id: "si-" + (z != null ? z : Date.now().toString(36)), origem: "selecionar-instancias", pedido: "Apagar " + A.length + (A.length === 1 ? " elemento" : " elementos"), ops: A };
}
function r() { return a.BIM || null; }
function s(y) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(y); } catch (z) {} }
function t(y, z) { try { if (a.UI && a.UI.toast) a.UI.toast(y, z || "info"); } catch (A) {} }
function u() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (y) { return false; } }
function v(y) { return c(y).replace(/\s*\((sintétic[ao]|sintético)[^)]*\)\s*$/i, "").trim(); }
var w = { ocultos: {}, isolado: false, grupo: null, ultimo: null, menu: null, seq: 0, meiotom: {}, ctx3: false };
var x = {
CRIT: e, nomeCat: i, agrupar: l, criterios: m, planoApagar: p, opsApagar: q,
textoStatus: o, textoCriterio: n, rotuloValor: k,
ativo: function () { var y = r(); return !!(y && y.editarEstado && y.selecionar); },
visiveis: function (y) {
var z = r(), A = {};
if (y == null) return A;
try {
if (y === "3d") { (z && z.uidsNaVista3d ? z.uidsNaVista3d() : []).forEach(function (G) { A[G] = 1; }); return A; }
var B = a.Bim2D, C = B && B._cache ? B._cache[y] : null, D = C && C.dados;
if (!D) return A;
var E = a.BimSelecao, F = C.vb;
if (E && E.pecasDoDesenho && E.pegaJanela && F && F.w > 0 && F.h > 0) {
E.pegaJanela({ x0: F.x, y0: F.y, x1: F.x + F.w, y1: F.y + F.h, modo: "cruzando" }, E.pecasDoDesenho(D)).forEach(function (G) { A[G] = 1; });
return A;
}
b(D.cortes).forEach(function (G) { if (G && G.u) A[G.u] = 1; b(G && G.partes).forEach(function (H) { if (H && H.u) A[H.u] = 1; }); });
b(D.linhasUd).forEach(function (G) { if (G && G.u) A[G.u] = 1; });
b(D.acima).forEach(function (G) { if (G && G.u) A[G.u] = 1; });
} catch (G) {}
return A;
},
itens: function (y, z) {
var A = r(); if (!A) return [];
var B = null; if (z) { B = {}; b(z).forEach(function (P) { B[P] = 1; }); }
var C = []; try { C = b(A.elementos); } catch (P) { C = []; }
var D = null; try { D = A.editarEstado().estado; } catch (P) { D = null; }
var E = {}; b(D && D.caixas).forEach(function (P) { if (P) E[String(P.id)] = P; });
var F = null; try { var G = a.BimPropsUI, H = G && G.ativo && G.ativo() && G.contextoTela ? G.contextoTela() : null; F = H ? H.res : null; } catch (P) { F = null; }
var I = a.MetalProntas, J = {};
try { if (I && I.prontas) I.prontas(D ? D.caixas : []).forEach(function (P) { var Q = P.tipo && I.TIPOS ? I.TIPOS[P.tipo] : null; J[P.id] = Q ? Q.rotulo : "Peça pronta"; }); } catch (P) {}
var K = a.BimPrecisao, L = this.visiveis(y), M = [], N = {}, O = {};
b(D && D.instalacoes && D.instalacoes.trechos).forEach(function (P) { if (P && P.id != null) O["edit:" + P.id] = P; });
C.forEach(function (P) {
if (!P || !P.uid || (B && !B[P.uid]) || N[P.uid]) return; N[P.uid] = 1;
var Q = String(P.uid), R = { uid: Q, cat: c(P.tipo).toUpperCase() || null, catNome: i(P.tipo), tipo: null, tipoNome: null, desc: null, pronta: null, prontaNome: null,
vis: !!L[Q], fixo: false, editavel: /^edit:/.test(Q), nome: v(P.nome) };
if (R.editavel) {
var S = Q.slice(5), T = E[S], U = F && F.porId ? F.porId[S] : null;
try { R.fixo = !!(K && K.fixado && D && K.fixado(D, S)); } catch (ba) { R.fixo = !!(T && T.fixo); }
if (T && T.tipo === "metal" && T.metal) {
var V = T.metal, W = V.perfil && (V.perfil.cat || V.perfil.forma);
if (V.kind === "perfil") { R.tipo = "metal|perfil|" + c(W || V.perfilRotulo); R.tipoNome = c(V.perfilRotulo || W); }
else if (V.kind === "chapa") { var X = Math.round((+V.t || 0) * 10000) / 10; R.tipo = "metal|chapa|" + X; R.tipoNome = "Chapa #" + String(X).replace(".", ",") + " mm"; }
else if (V.kind) { R.tipo = "metal|" + V.kind + "|" + c(V.id || V.D); R.tipoNome = v(a.BimMetal && a.BimMetal.nome ? a.BimMetal.nome(T) : V.papel); }
R.desc = c(V.papel) || null;
R.nome = a.BimMetal && a.BimMetal.nome ? a.BimMetal.nome(T) : R.nome;
} else if (U) {
if (U.tipoId != null && U.tipoId !== "") { R.tipo = U.categoria + "|" + U.tipoId; R.tipoNome = c(U.tipoNome || U.tipoId); }
if (U.nomeCategoria) R.catNome = R.catNome === "Sem categoria" ? U.nomeCategoria : R.catNome;
R.desc = T ? (c(T.descricao || T.nome) || null) : null;
} else if (T) {
var Y = T.tipoParede && (T.tipoParede.id || T.tipoParede.nome), Z = T.perfil && (T.perfil.cat || T.perfil.forma);
var _ = Y || Z || (isFinite(+T.espessura) ? "e" + Math.round(+T.espessura * 1000) : "");
if (_) { R.tipo = T.tipo + "|" + _; R.tipoNome = Y ? c(T.tipoParede.nome || Y) : (Z ? c(Z) : i(P.tipo) + " " + Math.round(+T.espessura * 100) + " cm"); }
R.desc = c(T.descricao || T.nome) || null;
}
if (T && T.pronta) { R.pronta = "pronta:" + T.pronta; R.prontaNome = J[String(T.pronta)] || "Peça pronta"; }
else if (T && T.galpao) { R.pronta = "galpao:" + T.galpao; R.prontaNome = "Galpão"; }
} else {
if (P.familia) { R.tipo = "ifc|" + R.cat + "|" + P.familia; R.tipoNome = c(P.familia); }
R.desc = c(P.nomeIfc || P.descricao) || null;
}
var $ = O[Q];
if ($ && isFinite(+$.dn) && +$.dn > 0) { var aa = a.BimInst && a.BimInst.SISTEMAS ? a.BimInst.SISTEMAS[$.sistema] : null; R.dn = c($.sistema) + "|" + (+$.dn); R.dnNome = (aa ? aa.nome : c($.sistema)) + " DN " + (+$.dn); }
M.push(R);
});
return M;
},
_porUid: function (y) { var z = {}; b(y).forEach(function (A) { z[A.uid] = A; }); return z; },
selecao: function () { var y = r(); try { return (y && y.selecao ? y.selecao().uids : []) || []; } catch (z) { return []; } },
alvos: function () {
var y = this.selecao();
if (w.grupo && w.grupo.uids.length && (!y.length || y.every(function (z) { return w.grupo.uids.indexOf(z) >= 0; }))) return w.grupo.uids.slice();
return y;
},
selecionarPor: function (y, z, A, B, C) {
var D = this.itens(B), E = this._porUid(D)[y]; if (!E) return [];
var F = l(E, D, z, A), G = n(z, E, A), H = r();
var I = F.filter(function (L) { return /^edit:/.test(L); }), J = F.filter(function (L) { return !/^edit:/.test(L); });
var K = [];
if (!E.editavel) {
w.grupo = { uids: J, crit: G };
try { H.selecionar([y], "trocar"); } catch (L) {}
K = J;
s(o(J.length, G) + " — peças do IFC importado: Ocultar, Isolar e Ocultar categoria e Apagar (oculta e marca como removida) valem para elas.");
} else {
w.grupo = null;
try { K = H.selecionar(I, C ? "somar" : "trocar") || []; } catch (L) { K = []; }
s(o(K.length, G) + ". Esc limpa; Delete apaga (Ctrl+Z desfaz).");
}
w.ultimo = { k: z, escopo: A, crit: G, n: K.length, uids: K.slice(), alvo: y };
return K;
},
_vistas2d: function () { var y = a.Bim2D; if (!y || !y._cache) return; Object.keys(y._cache).forEach(function (z) { if (/^d2t-/.test(z)) return; try { y.atualizar(z); } catch (A) {} }); },
revelando: function () { return !!w.revelando; },
ocultosMapa: function () { return w.ocultos; },
revelar: function (y) {
var z = r(); w.revelando = y === undefined ? !w.revelando : !!y;
if (w.revelando) {
if (!Object.keys(w.ocultos).length) { w.revelando = false; s("Nada está oculto ou isolado temporariamente."); return false; }
var A = w.ocultos, B = w.isolado, C = w.meiotom;
this._limpezaMuda = true; try { if (z && z.restaurarVisibilidade) z.restaurarVisibilidade(); } catch (D) {} this._limpezaMuda = false;
w.ocultos = A; w.isolado = B; w.revelando = true; w.meiotom = C;
this._vistas2d(); s("Revelando ocultos: o que estava oculto aparece em magenta. Selecione e use Reexibir; desligue para esconder de novo.");
} else { this._aplicarOcultos(); s("Ocultos escondidos de novo."); }
return w.revelando;
},
reexibir: function (y) {
var z = r(), A = 0; y = b(y);
y.forEach(function (F) { if (w.ocultos[F]) { delete w.ocultos[F]; A++; } });
var B = w.ocultos, C = w.isolado, D = w.revelando, E = w.meiotom;
this._limpezaMuda = true; try { if (z && z.restaurarVisibilidade) z.restaurarVisibilidade(); } catch (F) {} this._limpezaMuda = false;
w.ocultos = B; w.isolado = C; w.revelando = D; w.meiotom = E;
if (!Object.keys(w.ocultos).length) { w.isolado = false; w.revelando = false; }
this._aplicarOcultos();
s(A ? A + (A === 1 ? " peça reexibida" : " peças reexibidas") + "." : "Nada para reexibir na seleção.");
return A;
},
_aplicarOcultos: function () { var y = r(), z = this; if (w.revelando) { z._vistas2d(); return 0; } if (!y || !y.ocultarUids) return 0; z._meioTom3d(); var A = Object.keys(w.ocultos); var B = A.length ? y.ocultarUids(A) : 0; z._vistas2d(); return B; },
_meioTom3d: function () { var y = r(), z = Object.keys(w.meiotom); if (!z.length && !w.ctx3) return 0; if (!y || !y.meioTom3d) return 0; var A = y.meioTom3d(z); w.ctx3 = z.length > 0; return A; },
meioTomMapa: function () { return w.meiotom; },
meioTom: function () { return Object.keys(w.meiotom); },
isolarComContexto: function (y, z) {
y = b(y); z = z || {}; if (!y.length) { s("Nada selecionado para isolar."); return 0; }
var A = {}, B = {}, C = this, D = r();
y.forEach(function (I) { A[I] = 1; });
b(z.meiotom).forEach(function (I) { if (!A[I]) B[I] = 1; });
var E = Object.keys(w.ocultos).some(function (I) { return A[I] || B[I]; });
if (E && D && D.restaurarVisibilidade) { var F = w.ocultos; try { D.restaurarVisibilidade(); } catch (I) {} w.ocultos = F; }
var G = z.ocultar ? b(z.ocultar) : this.itens(null).map(function (I) { return I.uid; });
G.forEach(function (I) { if (!A[I] && !B[I]) w.ocultos[I] = 1; });
Object.keys(A).concat(Object.keys(B)).forEach(function (I) { delete w.ocultos[I]; });
w.meiotom = B; w.isolado = true; w.revelando = false;
this._tirarDaSelecao(Object.keys(B));
this._aplicarOcultos();
var H = Object.keys(B).length;
s("Isoladas " + y.length + (y.length === 1 ? " peça" : " peças") + " com a arquitetura de fundo em meio-tom (" + H + (H === 1 ? " peça" : " peças") + "; temporário). Mostrar todos traz o resto de volta.");
return y.length;
},
ocultar: function (y) {
y = b(y); if (!y.length) { s("Nada selecionado para ocultar."); return 0; }
y.forEach(function (z) { w.ocultos[z] = 1; });
this._tirarDaSelecao(y);
this._aplicarOcultos();
s(y.length + (y.length === 1 ? " peça oculta" : " peças ocultas") + " (temporário). Mostrar todos traz de volta.");
return y.length;
},
isolar: function (y) {
y = b(y); if (!y.length) { s("Nada selecionado para isolar."); return 0; }
var z = {}; y.forEach(function (A) { z[A] = 1; });
this.itens(null).forEach(function (A) { if (!z[A.uid]) w.ocultos[A.uid] = 1; });
y.forEach(function (A) { delete w.ocultos[A]; });
w.isolado = true; w.meiotom = {};
this._aplicarOcultos();
s("Isoladas " + y.length + (y.length === 1 ? " peça" : " peças") + " (temporário). Mostrar todos traz o resto de volta.");
return y.length;
},
ocultarCategoria: function (y) {
if (!y) return 0;
var z = this.itens(null).filter(function (A) { return A.cat === y; }).map(function (A) { return A.uid; });
if (!z.length) return 0;
z.forEach(function (A) { w.ocultos[A] = 1; });
this._tirarDaSelecao(z);
this._aplicarOcultos();
s("Categoria " + i(y) + " oculta: " + z.length + (z.length === 1 ? " peça" : " peças") + " (temporário). Mostrar todos traz de volta.");
return z.length;
},
mostrarTodos: function () {
var y = Object.keys(w.ocultos).length;
w.ocultos = {}; w.isolado = false; w.revelando = false; w.meiotom = {};
var z = r(); try { if (z && z.restaurarVisibilidade) z.restaurarVisibilidade(); } catch (A) {}
this._meioTom3d();
this._vistas2d();
s("Tudo visível de novo" + (y ? " (" + y + (y === 1 ? " peça voltou)." : " peças voltaram).") : "."));
return y;
},
ocultos: function () { return Object.keys(w.ocultos); },
estadoTemp: function () {
var y = function (z) { var A = {}; Object.keys(z || {}).forEach(function (B) { A[B] = z[B]; }); return A; };
return { ocultos: y(w.ocultos), meiotom: y(w.meiotom), isolado: !!w.isolado, revelando: !!w.revelando };
},
restaurarTemp: function (y) {
if (!y || !(Object.keys(y.ocultos || {}).length || Object.keys(y.meiotom || {}).length)) return 0;
w.ocultos = y.ocultos; w.meiotom = y.meiotom; w.isolado = !!y.isolado; w.revelando = !!y.revelando;
return this._aplicarOcultos();
},
_limparOcultos: function () {
var y = !!(Object.keys(w.ocultos).length || Object.keys(w.meiotom).length || w.revelando), z = this;
w.ocultos = {}; w.isolado = false; w.revelando = false; w.meiotom = {};
if (y && !this._limpezaMuda) setTimeout(function () { try { z._vistas2d(); } catch (A) {} }, 0);
},
temTemp: function () { return !!(Object.keys(w.ocultos).length || Object.keys(w.meiotom).length || w.revelando); },
aposRebuild: function () { if ((!Object.keys(w.ocultos).length && !Object.keys(w.meiotom).length) || w.revelando) return; var y = r(); try { if (Object.keys(w.meiotom).length) this._meioTom3d(); if (y && y.ocultarUids && Object.keys(w.ocultos).length) y.ocultarUids(Object.keys(w.ocultos)); } catch (z) {} },
_tirarDaSelecao: function (y) {
var z = {}; b(y).forEach(function (D) { z[D] = 1; });
var A = this.selecao(), B = A.filter(function (D) { return !z[D]; });
if (B.length !== A.length) { var C = r(); try { C.selecionar(B, "trocar"); } catch (D) {} }
if (w.grupo) w.grupo.uids = w.grupo.uids.filter(function (D) { return !z[D]; });
},
apagar: function (y, z) {
y = b(y); var A = this;
if (!y.length) { s("Nada selecionado para apagar."); return { ok: false }; }
var B = this.itens(null), C = p(y, B);
if (!C.livres.length && !C.fixas.length && !C.ifc.length) { s("Nada selecionado para apagar."); return { ok: false, ifc: 0 }; }
if (C.parciais.length && !z) { this._dlgPronta(y, C); return { ok: false, pergunta: "pronta" }; }
if (C.fixas.length && z !== "livres" && z !== "inteira-livres") { this._dlgFixas(y, C, z); return { ok: false, pergunta: "fixas" }; }
var D = C.livres.slice();
if (z === "inteira" || z === "inteira-livres") {
var E = this._porUid(B);
C.parciais.forEach(function (F) { F.resto.forEach(function (G) { if (E[G] && !E[G].fixo && D.indexOf(G) < 0) D.push(G); }); });
}
return this._executarApagar(D, C.fixas.length, C.ifc);
},
_executarApagar: function (y, z, A) {
var B = r(), C = q(y, (++w.seq) + "-" + Date.now().toString(36)), D = [];
try { D = A && A.length && B && B.opsApagarIfc ? b(B.opsApagarIfc(A)) : []; } catch (F) { D = []; }
if (D.length) { C = C || { op: "lote", id: "si-" + (++w.seq) + "-" + Date.now().toString(36), origem: "selecionar-instancias", pedido: "Apagar", ops: [] }; C.ops = C.ops.concat(D); C.pedido = "Apagar " + C.ops.length + (C.ops.length === 1 ? " elemento" : " elementos"); y = y.concat(A); }
if (!C || !B || !B.editarLote) return { ok: false };
try { B.selecionar([], "trocar"); } catch (F) {}
var E = !!B.editarLote(C);
w.grupo = null;
s(E ? y.length + (y.length === 1 ? " elemento apagado" : " elementos apagados") + " (Ctrl+Z desfaz" + (y.length > 1 ? " de uma vez" : "") + ")." + (z ? " " + z + (z === 1 ? " fixado ficou" : " fixados ficaram") + ": use Desafixar antes." : "") : "O editor recusou o apagar.");
return { ok: E, n: y.length, fixas: z || 0 };
},
interceptarApagar: function (y) {
var z = r(), A = null; try { A = z && z.editarEstado ? z.editarEstado().estado : null; } catch (H) { A = null; }
var B = b(A && A.caixas), C = {}, D = false;
b(y).forEach(function (H) { C[String(H).replace(/^edit:/, "")] = 1; });
for (var E = 0; E < B.length && !D; E++) if (B[E] && B[E].pronta && C[String(B[E].id)]) D = true;
if (!D) return false;
var F = b(y).map(function (H) { H = String(H); return /^edit:/.test(H) ? H : "edit:" + H; });
var G = p(F, this.itens(null));
if (!G.parciais.length) return false;
this._dlgPronta(F, G);
return true;
},
_dlgPronta: function (y, z) {
var A = this, B = a.UI; if (!B || !B.modal) { this.apagar(y, "selecionadas"); return; }
var C = '<div data-bsi="dlg-pronta"><p style="margin:0 0 8px">' + z.parciais.map(function (D) {
return "A seleção tem <b>" + D.nSel + "</b> de <b>" + D.nTotal + "</b> peças de <b>" + d(D.nome) + "</b> (peça pronta).";
}).join("<br>") + "</p><p class=\"muted\" style=\"margin:0\">Apagar só o que está selecionado deixa o resto da peça pronta no modelo; apagar a peça inteira tira todas as barras, chapas e parafusos dela. Um Ctrl+Z desfaz.</p>" +
(z.fixas.length ? '<p style="margin:8px 0 0">' + z.fixas.length + " peça(s) fixada(s) ficam (use Desafixar antes).</p>" : "") + "</div>";
B.modal("Apagar parte de uma peça pronta", C, [
{ texto: "Apagar só as selecionadas", classe: "primary", onClick: function () { B.fecharModal(); A.apagar(y, z.fixas.length ? "livres" : "selecionadas"); } },
{ texto: "Apagar a peça pronta inteira", onClick: function () { B.fecharModal(); A.apagar(y, z.fixas.length ? "inteira-livres" : "inteira"); } },
{ texto: "Cancelar", classe: "ghost", onClick: function () { B.fecharModal(); s("Nada foi apagado."); } }
]);
},
_dlgFixas: function (y, z) {
var A = this, B = a.UI; if (!B || !B.modal) { this.apagar(y, "livres"); return; }
var C = '<div data-bsi="dlg-fixas"><p style="margin:0 0 8px"><b>' + z.fixas.length + "</b> " + (z.fixas.length === 1 ? "peça está fixada" : "peças estão fixadas") + " e não " + (z.fixas.length === 1 ? "sai" : "saem") + " (use Desafixar antes).</p>" +
(z.livres.length ? "<p style=\"margin:0\">Apagar as outras <b>" + z.livres.length + "</b>?</p>" : "<p style=\"margin:0\">Não sobra nada livre para apagar.</p>") + "</div>";
var D = [];
if (z.livres.length) D.push({ texto: "Apagar as " + z.livres.length + " livres", classe: "primary", onClick: function () { B.fecharModal(); A.apagar(y, "livres"); } });
D.push({ texto: "Cancelar", classe: "ghost", onClick: function () { B.fecharModal(); s("Nada foi apagado."); } });
B.modal("Peças fixadas na seleção", C, D);
},
lista: function (y) {
var z = this, A = a.UI, B = this._porUid(this.itens(null)); y = b(y);
if (!A || !A.modal) return false;
var C = y.map(function (E, F) { var G = B[E] || { nome: E }; return '<tr data-bsi-lin="' + d(E) + '" style="cursor:pointer"><td>' + (F + 1) + "</td><td>" + d(G.nome || E) + "</td><td>" + d(G.tipoNome || "—") + "</td><td>" + d(G.catNome || "—") + "</td></tr>"; }).join("");
A.modal("Seleção — " + y.length + (y.length === 1 ? " peça" : " peças"), '<div data-bsi="lista" style="max-height:60vh;overflow:auto"><table class="tabela" style="width:100%"><thead><tr><th>#</th><th>Peça</th><th>Tipo</th><th>Categoria</th></tr></thead><tbody>' + C + "</tbody></table></div><p class=\"muted\" style=\"margin:8px 0 0\">Clique numa linha para selecionar só ela.</p>",
[{ texto: "Fechar", classe: "ghost", onClick: function () { A.fecharModal(); } }]);
var D = a.document.querySelector('[data-bsi="lista"]');
if (D) D.onclick = function (E) { var F = E.target.closest ? E.target.closest("[data-bsi-lin]") : null; if (!F) return; A.fecharModal(); var G = r(); try { G.selecionar([F.getAttribute("data-bsi-lin")], "trocar"); } catch (H) {} };
return true;
},
propriedades: function () {
try {
var y = a.document, z = y.querySelector(".rv-props");
if (a.BimShell && a.BimShell.mostrarLateral) a.BimShell.mostrarLateral();
if (z && z.scrollIntoView) z.scrollIntoView({ block: "nearest" });
var A = this.selecao(); s(A.length > 1 ? "Propriedades: " + A.length + " selecionados — o valor diferente aparece como ‹vários›; mudar aplica a todas (um Ctrl+Z)." : "Propriedades da peça selecionada.");
return true;
} catch (B) { return false; }
},
temParedeNaoWf: function () {
var y = r(), z = null; try { z = y && y.editarEstado ? y.editarEstado().estado : null; } catch (D) { z = null; }
var A = a.WoodFrameQuadro, B = {}, C = false;
b(this.selecao()).forEach(function (D) { B[String(D).replace(/^edit:/, "")] = 1; });
b(z && z.caixas).forEach(function (D) { if (D && D.tipo === "parede" && B[String(D.id)] && !(A && A.ehWf(D))) C = true; });
return C;
},
converterWoodFrame: function () {
var y = this.trocarTipo(), z = a.document;
if (y !== "tipo") return y;
try {
var A = z.querySelector(".rv-props .bp1-tipos-busca");
if (A) { A.value = "Wood Frame"; A.dispatchEvent(new a.Event("input", { bubbles: true })); }
s("Converter para Wood Frame: escolha o tipo na lista — vale para todas as paredes selecionadas (um Ctrl+Z desfaz).");
} catch (B) { }
return y;
},
trocarTipo: function () {
var y = a.document; this.propriedades();
var z = y.querySelector('.rv-props [data-bp1="tipo"]');
if (z && !z.disabled) { z.click(); return "tipo"; }
var A = y.querySelector('.rv-props [data-rv-p="mcrp:cat"]');
if (A) { try { A.focus(); } catch (B) {} s("Escolha o perfil novo na lista Perfil de Propriedades: vale para todas as peças selecionadas (um Ctrl+Z)."); return "perfil"; }
s("Esta seleção não tem tipo para trocar."); return null;
},
comando: function (y) { try { if (a.BimShell && a.BimShell.executar) { a.BimShell.executar(y); return true; } } catch (z) {} return false; },
menuAberto: function () { return !!w.menu; },
fecharMenu: function () { var y = w.menu; w.menu = null; if (y && y.el && y.el.parentNode) y.el.parentNode.removeChild(y.el); if (y && y.fora) { a.document.removeEventListener("pointerdown", y.fora, true); a.removeEventListener("keydown", y.tecla, true); } },
abrirMenu: function (y, z, A, B) {
B = B || {}; var C = this, D = a.document, E = r();
if (!D || !E) return false;
this.fecharMenu();
var F = B.vista || "3d", G = this.itens(F), H = this._porUid(G), I = A ? H[A] : null;
var J = this.selecao();
if (I && J.indexOf(A) < 0 && !(w.grupo && w.grupo.uids.indexOf(A) >= 0)) { w.grupo = null; try { E.selecionar([A], B.ctrl ? "somar" : "trocar"); } catch (ea) {} J = this.selecao(); }
if (!I && J.length) I = H[J[J.length - 1]] || null;
var K = b(B.extras);
if (!I && !K.length) return false;
var L = D.createElement("div"); L.className = "rv-menu-doc bsi-menu"; L.setAttribute("data-bsi", "menu"); L.setAttribute("role", "menu");
var M = "";
function N(ea, fa) { return '<div class="bsi-item" role="menuitem" tabindex="-1" data-bsi-extra="' + fa + '"' + (ea.id ? ' data-rv-menu-item="' + d(ea.id) + '"' : "") + ">" + d(ea.rotulo) + "</div>"; }
if (I) {
var O = m(I, G), P = this.alvos().length || 1;
M += '<div class="bsi-cab" data-bsi="cab">' + d(I.nome || I.catNome) + (I.tipoNome ? ' <span class="bsi-fraco">· ' + d(I.tipoNome) + "</span>" : "") + "</div>";
K.forEach(function (ea, fa) { if (ea.topo) M += N(ea, fa); });
M += '<div class="bsi-item bsi-temsub" data-bsi="sub" role="menuitem" aria-haspopup="true" tabindex="-1">Selecionar todas as instâncias <span class="bsi-seta">▸</span><div class="bsi-sub" data-bsi="submenu" role="menu">';
O.forEach(function (ea) {
M += '<div class="bsi-crit" data-bsi-crit="' + ea.k + '"><div class="bsi-crit-nome">' + d(ea.rotulo) + ' <span class="bsi-fraco">· ' + d(ea.valor) + "</span></div>" +
'<div class="bsi-crit-bts"><button type="button" class="bsi-bt" data-bsi-sel="' + ea.k + ':vista"' + (ea.nVista ? "" : " disabled") + ' title="Só o que está visível nesta vista">Nesta vista <b>' + ea.nVista + '</b></button>' +
'<button type="button" class="bsi-bt" data-bsi-sel="' + ea.k + ':projeto" title="O projeto inteiro">No projeto <b>' + ea.nProjeto + "</b></button></div></div>";
});
M += '<div class="bsi-dica">Ctrl + clique soma à seleção.</div></div></div>';
var Q = I.editavel, R = u(), S = !Q, T = {};
var U = function (ea) { try { return !!(a.BimRibbon && a.BimRibbon.comando && a.BimRibbon.comando(ea)); } catch (fa) { return false; } };
try { if (P === 1 && /^edit:/.test(String(I.uid)) && a.BimVaoArr && a.BimVaoArr.acoes) a.BimVaoArr.acoes(String(I.uid).slice(5)).forEach(function (ea) { T[ea.id] = 1; }); } catch (ea) {}
var V = [
{ a: "apagar", r: "Apagar", n: P, tecla: "Delete" },
{ a: "ocultar", r: "Ocultar na vista", n: P },
{ a: "isolar", r: "Isolar na vista", n: P },
{ a: "ocultar-cat", r: "Ocultar categoria · " + I.catNome },
{ a: "mostrar", r: "Mostrar todos", off: !Object.keys(w.ocultos).length && !this._algoOculto() },
{ sep: 1 },
{ a: "mover", r: "Mover", tecla: "MV", off: !(Q && R) },
{ a: "copiar", r: "Copiar", tecla: "CO", off: !(Q && R) },
{ a: "copiar-area", r: "Copiar para colar", tecla: "Ctrl+C", n: P, off: !(Q && R && U("fx-copiar-area")) },
{ a: "colar", r: "Colar", tecla: "Ctrl+V", off: !(R && U("fx-colar") && a.BimFita && a.BimFita._clip && a.BimFita._clip.ids && a.BimFita._clip.ids.length) },
{ a: "girar90", r: "Girar 90°", tecla: "Espaço", off: !(Q && R && a.BimGirar90 && BimGirar90.pode()) },
{ a: "elevar", r: "Elevar…", tecla: "EL", n: P, off: !(Q && R && a.BimElevarUI) },
{ a: "apoiar", r: "Apoiar em…", tecla: "AE", n: P, off: !(Q && R && a.BimApoiarUI) },
{ a: "props", r: "Propriedades" + (P > 1 ? " em lote" : "") },
{ a: "trocar-tipo", r: "Trocar tipo/perfil…", off: !Q },
{ a: "converter-wf", r: "Converter para Wood Frame…", n: P, off: !(Q && R && this.temParedeNaoWf()) },
{ a: "inv-fora", r: "Inverter dentro/fora", tecla: "Espaço", off: !(T.fora) },
{ a: "inv-mao", r: "Espelhar (mão)", tecla: "⇧ Espaço", off: !(T.mao) },
{ a: "lista", r: "Lista da seleção" }
];
M += '<div class="bsi-sep"></div>';
V.forEach(function (ea) {
if (ea.sep) { M += '<div class="bsi-sep"></div>'; return; }
M += '<div class="bsi-item' + (ea.off ? " bsi-off" : "") + '" role="menuitem" tabindex="-1" data-bsi-acao="' + ea.a + '"' + (ea.off ? ' aria-disabled="true"' : "") + ">" + d(ea.r) + (ea.n > 1 ? " <b>(" + ea.n + ")</b>" : "") + (ea.tecla ? '<span class="bsi-tecla">' + ea.tecla + "</span>" : "") + "</div>";
});
}
var W = K.map(function (ea, fa) { return I && ea.topo ? "" : N(ea, fa); }).join("");
if (W) M += (I ? '<div class="bsi-sep"></div>' : "") + W;
L.innerHTML = M;
D.body.appendChild(L);
var X = L.getBoundingClientRect(), Y = a.innerWidth || 1200, Z = a.innerHeight || 800;
var _ = Math.max(4, Math.min(y, Y - X.width - 6)), $ = Math.max(4, Math.min(z, Z - X.height - 6));
L.style.left = _ + "px"; L.style.top = $ + "px";
if (_ + X.width + 330 > Y) L.classList.add("bsi-sub-esq");
var aa = L.scrollHeight > L.clientHeight + 1;
if (aa) L.classList.add("bsi-alto");
var ba = { el: L, alvo: I ? I.uid : null, vista: F };
ba.fora = function (ea) { if (!L.contains(ea.target)) C.fecharMenu(); };
ba.tecla = function (ea) { if (ea.key === "Escape") { ea.preventDefault(); ea.stopPropagation(); C.fecharMenu(); } };
w.menu = ba;
setTimeout(function () { if (w.menu !== ba) return; D.addEventListener("pointerdown", ba.fora, true); a.addEventListener("keydown", ba.tecla, true); }, 0);
L.addEventListener("contextmenu", function (ea) { ea.preventDefault(); });
L.onclick = function (ea) {
var fa = ea.target, ga = fa.closest ? fa.closest("[data-bsi-sel]") : null;
if (ga) {
if (ga.disabled) return;
var ha = ga.getAttribute("data-bsi-sel").split(":");
C.fecharMenu(); C.selecionarPor(ba.alvo, ha[0], ha[1], F, !!(ea.ctrlKey || ea.metaKey)); return;
}
var ia = fa.closest ? fa.closest('[data-bsi="sub"]') : null;
if (ia && !(fa.closest && fa.closest('[data-bsi="submenu"]'))) { ia.classList.toggle("bsi-aberto"); da(); return; }
var ja = fa.closest ? fa.closest("[data-bsi-acao]") : null;
if (ja) { if (ja.classList.contains("bsi-off")) return; C.fecharMenu(); C.acao(ja.getAttribute("data-bsi-acao"), ba.alvo); return; }
var ka = fa.closest ? fa.closest("[data-bsi-extra]") : null;
if (ka) { var la = K[+ka.getAttribute("data-bsi-extra")]; C.fecharMenu(); if (la && typeof la.fn === "function") la.fn(); }
};
var ca = L.querySelector('[data-bsi="sub"]');
function da() {
var ea = aa && ca ? ca.querySelector('[data-bsi="submenu"]') : null; if (!ea || !ca.classList.contains("bsi-aberto")) return;
var fa = L.getBoundingClientRect(), ga = ca.getBoundingClientRect(), ha = ea.getBoundingClientRect();
ea.style.left = Math.max(4, L.classList.contains("bsi-sub-esq") ? fa.left - ha.width : fa.right) + "px";
ea.style.top = Math.max(4, Math.min(ga.top - 5, Z - ha.height - 6)) + "px";
}
if (aa) L.addEventListener("scroll", da);
if (ca) ca.addEventListener("mouseenter", function () { ca.classList.add("bsi-aberto"); da(); });
return true;
},
_algoOculto: function () { var y = r(); try { return !!(y && y.algoOculto && y.algoOculto()); } catch (z) { return false; } },
acao: function (y, z) {
var A = this.alvos(), B = z ? this._porUid(this.itens(null))[z] : null;
if (y === "apagar") return this.apagar(A);
if (y === "ocultar") return this.ocultar(A);
if (y === "isolar") return this.isolar(A);
if (y === "ocultar-cat") return this.ocultarCategoria(B ? B.cat : null);
if (y === "mostrar") return this.mostrarTodos();
if (y === "mover") return this.comando("mover-preciso");
if (y === "copiar") return this.comando("copiar");
if (y === "copiar-area") return this.comando("fx-copiar-area");
if (y === "colar") return this.comando("fx-colar");
if (y === "girar90") return !!(a.BimGirar90 && BimGirar90.girar(90));
if (y === "elevar") return this.comando("elevar");
if (y === "apoiar") return this.comando("apoiar");
if (y === "props") return this.propriedades();
if (y === "trocar-tipo") return this.trocarTipo();
if (y === "converter-wf") return this.converterWoodFrame();
if ((y === "inv-fora" || y === "inv-mao") && z && a.BimVaoArr && a.BimVaoArr.inverter) return a.BimVaoArr.inverter(y === "inv-fora" ? "fora" : "mao", String(z).replace(/^edit:/, ""));
if (y === "lista") return this.lista(A);
return null;
},
estado: function () { return { ocultos: Object.keys(w.ocultos).length, meiotom: Object.keys(w.meiotom).length, isolado: w.isolado, grupo: w.grupo ? { n: w.grupo.uids.length, crit: w.grupo.crit } : null, ultimo: w.ultimo, menu: w.menu ? { alvo: w.menu.alvo, vista: w.menu.vista } : null }; }
};
a.BimSelInst = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
