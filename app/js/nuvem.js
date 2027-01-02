/*RA:24079536c51c1a5c14b7e72c0172841b:6c0781f3fc4d224fbce004429238e668*/
(function (a) {
"use strict";
var b = [
"orcamentos", "prefs", "obras", "clientes", "contratos", "medicoes",
"aditivos",
"financeiro", "compras", "estoque", "rdo", "colaboradores", "frota",
"requisicoes", "epi", "faltas", "templates", "documentos", "usuarios",
"equipe", "conta",
"pesos_bloco",
"epi_catalogo",
"fiscal", "patrimonio", "estoque_mov",
"prop_modelos",
"producao_med",
"producao_preco",
"composicoes_proprias",
"bim_niveis",
"tour360",
"bim_modelos",
"bim_conjuntos",
"bim_vistas",
"bim_familias",
"bim_estrut",
"bim_sondagens",
"bim_pranchas",
"bim_cenas",
"obra_docs",
"bim_ativos",
"bim_manutencoes",
"doc_assinantes",
"bim_pesos_esp",
"bim_icamento",
"bim_materiais",
"bim_clash_testes",
"bim_clash_resultados",
"bim_orc_vinculos",
"bim_tarefas",
"bim_4d_aparencias",
"atividades",
"horas_extras",
"batidas",
"fornecedores", "familias", "centrocusto",
"cc_regras", "cc_aprop",
"cotacoes", "lp_tarefas", "tarefas", "bim_edicoes",
"crono_obra",
"crono_selo",
"folha", "fs_lancamentos", "fs_pagamentos", "ponto",
"frota_mov",
"carp_param", "carp_madeiras", "carp_mo", "carp_propostas", "carp_parceiros",
"marm_precos", "marm_propostas",
"remun_param", "remun_apur",
"pp_config", "pp_lanc", "pp_oc", "pp_fech",
"metal_fab_param", "metal_prod",
"cplpro_processos", "cplpro_papeis", "cplpro_modelos", "cplpro_orgao",
"portal_padrao",
"precosinsumos",
"perfil_impl",
"crono_alt",
"mor_memoria",
"_lapides"
];
var c = { crono_obra: 1, centrocusto: 1, cc_regras: 1, cc_aprop: 1 };
function d(G, H) {
var I = "";
if (!H) return "";
if (G === "crono_obra") I = String(H.tipo || "") + " da obra " + String(H.obraId || "");
else if (G === "cc_aprop") {
var J = String(H.cc || "");
if (!J && H.pt && H.pt.length) J = H.pt.length + " partes";
if (!J && H.rs) J = "resto do boletim";
I = "decisão para " + (J || "sem destino") + (H.por ? " — " + String(H.por) : "");
} else if (G === "cc_regras") {
var K = H.entao || {};
var L = String(K.cc || "");
if (!L && K.partes && K.partes.length) L = K.partes.length + " partes";
I = "regra para " + (L || String(K.t || "sem destino"));
} else {
I = (H.codigo ? String(H.codigo) + " " : "") + String(H.nome || H.id || "") +
(H.ativo === false ? " (desativado)" : "");
}
return I.length > 60 ? I.slice(0, 60) : I;
}
var e = [
"https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js",
"https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js",
"https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js"
];
function f(G) {
return new Promise(function (H, I) {
var J = document.createElement("script");
J.src = G; J.async = true; J.onload = H; J.onerror = function () { I(new Error("falha ao carregar " + G)); };
document.head.appendChild(J);
});
}
function g(G) { return (G === "prefs" || G === "conta") ? {} : []; }
function h(G, H) {
return Store.lerParaSync ? Store.lerParaSync(G, H)
: Store.adapter.ler(G, H, g(H));
}
var i = { bim_edicoes: 1, bim_vistas: 1, bim_estrut: 1, bim_sondagens: 1, bim_pranchas: 1 };
var j = "~v2";
var k = 600 * 1024;
var l = 200000;
var m = { __lista: 1, __frag: 1, __esc: 1 };
function n(G, H) {
if (Array.isArray(G)) { var I = G.map(function (M) { return n(M, true); }); return H ? { __lista: I } : I; }
if (G && typeof G === "object") {
var J = {}, K = false;
for (var L in G) if (Object.prototype.hasOwnProperty.call(G, L)) { if (m[L] === 1) K = true; J[L] = n(G[L], false); }
return K ? { __esc: J } : J;
}
return G;
}
function o(G) {
if (Array.isArray(G)) return G.map(o);
if (G && typeof G === "object") {
var H = Object.keys(G), I = {};
if (H.length === 1 && H[0] === "__lista" && Array.isArray(G.__lista)) return G.__lista.map(o);
var J = G;
if (H.length === 1 && H[0] === "__esc" && G.__esc && typeof G.__esc === "object" && !Array.isArray(G.__esc)) { J = G.__esc; H = Object.keys(J); }
H.forEach(function (K) { I[K] = o(J[K]); });
return I;
}
return G;
}
function p(G) { var H = 0, I, J; for (I = 0; I < G.length; I++) { J = G.charCodeAt(I); H += J < 0x80 ? 1 : J < 0x800 ? 2 : (J >= 0xd800 && J < 0xdc00) ? (I++, 4) : 3; } return H; }
function q(G, H) {
if (G === null) return 1;
var I = typeof G, J = 0, K;
if (I === "string") return p(G) + 1;
if (I === "number") return 8;
if (I === "boolean") return 1;
if (I === "undefined" || I === "function") return 0;
if (Array.isArray(G)) { for (K = 0; K < G.length; K++) J += q(G[K], true); return H ? J + 8 : J; }
if (I !== "object") return 8;
var L = false;
for (var M in G) if (Object.prototype.hasOwnProperty.call(G, M)) { if (m[M] === 1) L = true; if (G[M] !== undefined) J += p(M) + 1 + q(G[M], false); }
return L ? J + 6 : J;
}
function r(G) { return q(G, false) + 32; }
var s = 50000, t = 160, u = 192, v = 32, w = Math.imul;
function x(G) {
var H = [], I = 0, J = G.length, K, L, M, N, O = -1, P;
while (I < J) {
K = Math.min(J, I + l);
L = I + Math.min(s, l >> 1);
if (J - I > l >> 1) while (true) {
if (O < L) { O = G.indexOf("},{", L); if (O < 0) O = J; }
if (O >= J || O + 2 > K || O + 2 >= J) break;
N = 0x811c9dc5;
for (M = O + 2; M < O + 2 + t && M < J; M++) N = w(N ^ G.charCodeAt(M), 16777619);
if (((N ^ (N >>> 15)) >>> 0) % u === 0) { K = O + 2; break; }
L = O + 1;
}
if (K < J) { P = G.charCodeAt(K - 1); if (P >= 0xd800 && P < 0xdc00) K--; }
H.push(G.slice(I, K)); I = K;
}
return H;
}
function y(G) {
var H = [], I = a.Nuvem;
G.forEach(function (J) {
var K = 0; try { K = I ? r(J) : 0; } catch (M) { K = 0; }
if (!(K > k) || !J || typeof J !== "object" || !J.id) { H.push(n(J)); return; }
var L = x(JSON.stringify(J));
while (L.length % v) L.push("");
L.forEach(function (M, N) { H.push({ __frag: String(J.id), i: N, n: L.length, s: M }); });
});
return H;
}
function z(G, H) {
if (!Array.isArray(H)) return o(H);
var I = [], J = {}, K = [], L = {};
H.forEach(function (M) {
if (M && typeof M === "object" && !Array.isArray(M) && typeof M.__frag === "string") {
if (!J[M.__frag]) { J[M.__frag] = []; K.push(M.__frag); L[M.__frag] = I.length; I.push(null); }
J[M.__frag].push(M);
} else I.push(o(M));
});
K.forEach(function (M) {
var N = J[M].slice().sort(function (S, T) { return S.i - T.i; }), O = +N[0].n || 0;
var P = O > 0 && N.length === O && N.every(function (S, T) { return +S.i === T && +S.n === O && typeof S.s === "string"; });
var Q = null;
if (P) { try { Q = JSON.parse(N.map(function (S) { return S.s; }).join("")); } catch (S) { Q = null; } }
if (!Q || typeof Q !== "object" || String(Q.id) !== M) {
var R = new Error("o registro \"" + M + "\" da lista \"" + G + "\" na nuvem está em pedaços e algum não chegou");
R.code = "partes-incompletas"; throw R;
}
I[L[M]] = Q;
});
return I;
}
function A(G, H) {
var I = (Store.compactar ? Store.compactar(G, H) : H);
if (!i[G]) return I;
return Array.isArray(I) ? y(I) : n(I);
}
function B(G, H) {
if (i[G]) H = z(G, H);
return (Store.expandir ? Store.expandir(G, H) : H);
}
function C(G, H) {
try {
var I = (Store.ilegivel && Store.ilegivel(G, H)) || null;
return !!(I && I.bloqueia);
} catch (J) { return false; }
}
function D(G, H) {
try {
if (!Store.naoCarregada) return false;
return !!(Store.naoCarregada(G, H) || Store.naoCarregada(G, "_lapides") || Store.naoCarregada(G, "_syncmarcas"));
} catch (I) { return true; }
}
function E(G) {
return typeof G === "string" && G.indexOf("prev:") === 0;
}
var F = {
ENTIDADES: b,
_paraNuvem: function (G, H) { return A(G, H); },
_daNuvem: function (G, H) { return B(G, H); },
ligado: false, uid: null, db: null, auth: null,
_un: [], _push: {}, _patched: false, _initP: null,
_escutando: null,
disponivel: function () {
return !!(typeof CONFIG !== "undefined" && CONFIG.backend && CONFIG.backend.sync && CONFIG.backend.firebaseConfig);
},
_carregarSDK: function () {
if (a.firebase) return Promise.resolve();
return e.reduce(function (G, H) { return G.then(function () { return f(H); }); }, Promise.resolve());
},
init: function () {
var G = this;
if (this._initP) return this._initP;
if (!this.disponivel()) return Promise.reject(new Error("sync desligado"));
this._initP = this._carregarSDK().then(function () {
if (!a.firebase.apps.length) a.firebase.initializeApp(CONFIG.backend.firebaseConfig);
G.auth = a.firebase.auth();
G.db = a.firebase.firestore();
G._ouvirSdk();
return G._limparCacheVelho().then(function () { return true; });
});
return this._initP;
},
entrar: function (G, H) {
var I = this;
G = String(G || "").trim().toLowerCase();
if (!G || !H) return Promise.reject(new Error("credenciais vazias"));
return this.init().then(function () {
return I.auth.signInWithEmailAndPassword(G, H).catch(function (J) {
var K = J && J.code;
if (K === "auth/user-not-found" || K === "auth/invalid-login-credentials" || K === "auth/invalid-credential") {
return I.auth.createUserWithEmailAndPassword(G, H).catch(function (L) {
if (L && L.code === "auth/email-already-in-use") { var M = new Error("Senha da nuvem diferente da do app."); M.code = "auth/wrong-password"; throw M; }
throw L;
});
}
throw J;
});
}).then(function (J) {
I.uid = J.user.uid; I.ligado = true;
I._patch();
return I.uid;
});
},
_credLicenca: function (G) {
var H = String(G || "").trim();
var I = (typeof Util !== "undefined" && Util.sha256hex) ? Util.sha256hex : function (J) { return String(J); };
return { email: "lic_" + I(H).slice(0, 32) + "@orcapro.app", senha: "L1" + I("orcapro-tenant::" + H).slice(0, 40) };
},
sessaoConfereComChave: function (G) {
try {
if (!this.auth || !this.auth.currentUser) return false;
if (!G) return false;
return String(this.auth.currentUser.email || "").toLowerCase() === String(this._credLicenca(G).email || "").toLowerCase();
} catch (H) { return false; }
},
trocouDeLicenca: function () {
this.bloqueioDeDono = null;
this._ultimoEnviado = {};
try { this.sair(false); } catch (G) {}
},
entrarPorLicenca: function (G) {
if (!G) return Promise.reject(new Error("sem licença"));
var H = this._credLicenca(G);
return this.entrar(H.email, H.senha);
},
_nomeDoc: function (G) { return i[G] ? G + j : G; },
_doc: function (G) { return this.db.collection("empresas").doc(this.uid).collection("dados").doc(this._nomeDoc(G)); },
_docAntigo: function (G) { return this.db.collection("empresas").doc(this.uid).collection("dados").doc(G); },
DOC_V2: i,
CHAVE_V2: "orcapro:nuvem:v2:ok",
_v2Mem: {},
_v2Pronto: function (G) {
var H = String(this.uid || "") + "|" + G;
if (this._v2Mem[H]) return true;
try { var I = JSON.parse(a.localStorage.getItem(this.CHAVE_V2) || "null"); if (I && I[H]) { this._v2Mem[H] = 2; return true; } } catch (J) {}
return false;
},
_v2Ok: function (G, H) {
var I = String(this.uid || "") + "|" + G;
if (this._v2Mem[I] === 2 || (!H && this._v2Mem[I])) return;
this._v2Mem[I] = H ? 2 : 1;
if (!H) return;
try {
var J = JSON.parse(a.localStorage.getItem(this.CHAVE_V2) || "null");
if (!J || typeof J !== "object") J = {};
if (!J[I]) { J[I] = 1; a.localStorage.setItem(this.CHAVE_V2, JSON.stringify(J)); }
} catch (K) {}
},
_limparFalhasDe: function (G, H) {
var I = this._falhas || [];
for (var J = I.length - 1; J >= 0; J--) if (I[J] && I[J].entidade === G && (!H || H.indexOf(I[J]) >= 0)) I.splice(J, 1);
},
_nuvemCobre: function (G, H) {
if (!Array.isArray(G) || !Array.isArray(H) || G.length !== H.length) return false;
var I = {}, J;
for (J = 0; J < G.length; J++) { var K = G[J]; if (!K || !K.id) return false; I[K.id] = String(K.atualizadoEm || ""); }
for (J = 0; J < H.length; J++) { var L = H[J]; if (!L || !L.id || !Object.prototype.hasOwnProperty.call(I, L.id) || I[L.id] !== String(L.atualizadoEm || "")) return false; }
return true;
},
_v2ouAntigo: function (G, H) {
var I = this;
if (!i[G]) return H;
if (H && H.existe) { this._v2Ok(G, true); return H; }
return this._docAntigo(G).get().then(function (J) { return I._valorDoSnap(G, J, false, true); }).then(function (J) {
return { existe: !!(J && J.existe), v: J && J.v, partes: 0, doAntigo: true };
}, function (J) {
if (J && J.code === "partes-incompletas") return { existe: false, partes: 0, doAntigo: true, antigoIlegivel: true };
throw J;
});
},
TETO_DOC: 1048576,
_tamanhoFirestore: function (G) {
var H = this;
function I(K) { var L = 0, M, N; for (M = 0; M < K.length; M++) { N = K.charCodeAt(M); L += N < 0x80 ? 1 : N < 0x800 ? 2 : (N >= 0xd800 && N < 0xdc00) ? (M++, 4) : 3; } return L; }
function J(K) {
if (K === null) return 1;
var L = typeof K;
if (L === "string") return I(K) + 1;
if (L === "number") return 8;
if (L === "boolean") return 1;
if (L === "undefined" || L === "function") return 0;
if (Array.isArray(K)) { var M = 0; for (var N = 0; N < K.length; N++) M += J(K[N]); return M; }
if (L === "object") { var O = 0; for (var P in K) if (Object.prototype.hasOwnProperty.call(K, P) && K[P] !== undefined) O += I(P) + 1 + J(K[P]); return O; }
return 8;
}
return J(G) + 32;
},
LIMPAR_MS: 4000,
_limparCacheVelho: function () {
var G = this, H = this.db;
if (!H || typeof H.clearPersistence !== "function") return Promise.resolve(false);
var I = Promise.resolve(true);
try {
var J = a.indexedDB;
if (J && typeof J.databases === "function") {
I = Promise.resolve(J.databases()).then(function (M) {
return (M || []).some(function (N) { return N && /^firestore\//.test(String(N.name || "")); });
}, function () { return true; });
}
} catch (M) { I = Promise.resolve(true); }
var K = I.then(function (M) {
if (!M) return false;
try { return Promise.resolve(H.clearPersistence()).then(function () { return true; }, function () { return false; }); }
catch (N) { return false; }
});
var L = new Promise(function (M) { setTimeout(function () { M(false); }, G.LIMPAR_MS); });
return Promise.race([K, L]);
},
_setDoc: function (G, H) {
var I = 0;
try { I = this._tamanhoFirestore(H); } catch (K) { I = 0; }
if (I > this.TETO_DOC + 4096) {
var J = new Error("Document \"" + G + "\" cannot be written because its size (" + I + " bytes) exceeds the maximum allowed size of " + this.TETO_DOC + " bytes. (conferido no aparelho, sem enviar)");
J.code = "invalid-argument";
return Promise.reject(J);
}
return this._doc(G).set(H);
},
TETO_UM_DOC: 1048576 - 8 * 1024,
TETO_PARTE: 700 * 1024,
TETO_PARTE_SOLO: 1048576 - 16 * 1024,
TETO_LOTE: 9 * 1024 * 1024,
PEDACO_POR_PARTE: true,
REVS_MAX: 8,
_revNuvem: {},
_seqSnap: {},
FILA_SNAP_VAGAS: 3,
FILA_SNAP_TETO_MS: 30000,
_filaSnap: null,
_gerEscuta: 0,
_cancelarFilaSnap: function () {
this._gerEscuta++;
if (this._filaSnap) this._filaSnap.espera.length = 0;
},
_naFilaSnap: function (G) {
var H = this, I = this._filaSnap || (this._filaSnap = { ativos: 0, espera: [], maxAtivos: 0 });
return new Promise(function (K) {
I.espera.push(function () {
I.ativos++; if (I.ativos > I.maxAtivos) I.maxAtivos = I.ativos;
var L = false;
var M = function () { if (L) return; L = true; I.ativos--; K(); J(); };
var N = setTimeout(M, H.FILA_SNAP_TETO_MS);
var O; try { O = G(); } catch (P) { O = null; }
Promise.resolve(O).then(function () { clearTimeout(N); M(); }, function () { clearTimeout(N); M(); });
});
J();
});
function J() { while (I.ativos < H.FILA_SNAP_VAGAS && I.espera.length) I.espera.shift()(); }
},
_filaEsc: {},
_chaveRev: function (G) { return String(this.uid || "") + "|" + this._nomeDoc(G); },
CHAVE_REVS: "orcapro:nuvem:revs:partes",
_revsCarregadas: false,
_carregarRevs: function () {
if (this._revsCarregadas) return;
this._revsCarregadas = true;
try {
var G = JSON.parse(a.localStorage.getItem(this.CHAVE_REVS) || "null");
if (!G || typeof G !== "object") return;
for (var H in G) {
if (!Object.prototype.hasOwnProperty.call(G, H) || !G[H] || typeof G[H] !== "object") continue;
var I = this._revNuvem[H] || (this._revNuvem[H] = {});
for (var J in G[H]) if (Object.prototype.hasOwnProperty.call(G[H], J) && !Object.prototype.hasOwnProperty.call(I, J) && +G[H][J] > 0) I[J] = +G[H][J];
}
} catch (K) {}
},
_guardarRevs: function () {
try {
var G = {}, H = this, I = false;
Object.keys(this._revNuvem).forEach(function (J) { var K = H._revNuvem[J]; if (K && Object.keys(K).length) { G[J] = K; I = true; } });
if (I) a.localStorage.setItem(this.CHAVE_REVS, JSON.stringify(G));
else a.localStorage.removeItem(this.CHAVE_REVS);
} catch (J) {}
},
_revsDe: function (G) {
this._carregarRevs();
var H = this._revNuvem[this._chaveRev(G)];
return H && Object.keys(H).length ? H : null;
},
_lembrarRev: function (G, H, I) {
this._carregarRevs();
var J = this._chaveRev(G), K = this._revNuvem[J] || (this._revNuvem[J] = {});
if (K[H] === I) return;
if (!Object.prototype.hasOwnProperty.call(K, H)) {
var L = Object.keys(K);
if (L.length >= this.REVS_MAX) delete K[L[0]];
}
K[H] = I;
this._guardarRevs();
},
_refParte: function (G, H, I, J) { return this.db.collection("empresas").doc(this.uid).collection("dados").doc((J ? G : this._nomeDoc(G)) + "~p~" + H + "~" + I); },
_fatiar: function (G) {
var H = this, I = [], J = [], K = 0, L = true;
G.forEach(function (M) {
var N = H._tamanhoFirestore(M);
if (N > H.TETO_PARTE_SOLO) { L = false; return; }
if (J.length && K + N > H.TETO_PARTE) { I.push(J); J = []; K = 0; }
J.push(M); K += N;
});
if (!L) return null;
if (J.length || !I.length) I.push(J);
return I;
},
REFS_MAX: 2000,
TETO_GRAVACAO: 100 * 1024 * 1024,
TETO_ESPERA_ESCRITAS: 60000,
GC_ATRASO: 24 * 3600 * 1000,
CACHE_PARTES_MAX: 64 * 1024 * 1024,
CHAVE_REFS: "orcapro:nuvem:refs:partes2",
_agora: function () { return Date.now(); },
_pecas: {},
_refsCarregadas: false,
_incompleta: {},
_cachePartes: {},
_baixando: {},
_lendoPartes: {},
_seqLeitura: 0,
_carregarRefs: function () {
if (this._refsCarregadas) return;
this._refsCarregadas = true;
try {
var G = JSON.parse(a.localStorage.getItem(this.CHAVE_REFS) || "null");
if (!G || typeof G !== "object") return;
for (var H in G) {
if (!Object.prototype.hasOwnProperty.call(G, H) || !Array.isArray(G[H])) continue;
var I = this._pecas[H] || (this._pecas[H] = {});
G[H].forEach(function (J) { if (J && typeof J.id === "string" && typeof J.hash === "string" && typeof J.u === "string" && +J.n > 0) I[J.id + "|" + J.hash + "|" + J.u] = { id: J.id, hash: J.hash, u: J.u, n: +J.n, c: +J.c || 0, t: +J.t || 0, v: J.v ? 1 : 0 }; });
}
} catch (J) {}
},
_guardarRefs: function () {
try {
var G = {}, H = this, I = false;
Object.keys(this._pecas).forEach(function (J) { var K = H._pecas[J], L = Object.keys(K || {}); if (L.length) { G[J] = L.map(function (M) { return K[M]; }); I = true; } });
if (I) a.localStorage.setItem(this.CHAVE_REFS, JSON.stringify(G));
else a.localStorage.removeItem(this.CHAVE_REFS);
} catch (J) {
try { a.localStorage.removeItem(this.CHAVE_REFS); } catch (K) {}
try { this._sdkMsgs.push({ em: Date.now(), cod: "localstorage-refs", msg: "nao guardou as partes por registro: " + String(J && J.name || J).slice(0, 60) }); if (this._sdkMsgs.length > 6) this._sdkMsgs.shift(); } catch (K) {}
}
},
_refsDe: function (G) {
this._carregarRefs();
var H = this._pecas[this._chaveRev(G)];
return H && Object.keys(H).length ? H : null;
},
_chavePeca: function (G) { return G.id + "|" + G.hash + "|" + G.u; },
_nomePeca: function (G, H, I) { return this._nomeParteReg(G, H.id, H.hash, H.u, I); },
_nomesDeRefs: function (G, H) {
var I = this, J = [];
(H || []).forEach(function (K) { if (K) for (var L = 0; L < (+K.n || 0); L++) J.push(I._nomePeca(G, K, L)); });
return J;
},
_atualizarReferenciadas: function (G, H) {
this._carregarRefs();
var I = this._chaveRev(G), J = this._pecas[I], K = this._agora(), L = false, M = {}, N = this;
(H || []).forEach(function (P) {
if (!P || typeof P.id !== "string" || typeof P.hash !== "string" || typeof P.u !== "string" || !(+P.n > 0)) return;
var Q = N._chavePeca(P); M[Q] = 1;
if (!J) J = N._pecas[I] = {};
var R = J[Q];
if (!R) { J[Q] = { id: P.id, hash: P.hash, u: P.u, n: +P.n, c: +P.n, t: 0, v: 1 }; L = true; }
else if (R.t !== 0 || R.c !== R.n || !R.v) { R.t = 0; R.c = R.n; R.v = 1; L = true; }
});
if (J) Object.keys(J).forEach(function (P) { if (!M[P] && J[P].t === 0) { J[P].t = K; L = true; } });
if (J) { var O = Object.keys(J); if (O.length > this.REFS_MAX) { O.sort(function (P, Q) { return (J[P].t || Infinity) - (J[Q].t || Infinity); }).slice(0, O.length - this.REFS_MAX).forEach(function (P) { delete J[P]; }); L = true; } }
if (L) this._guardarRefs();
},
_mul32: function (G, H) { return (((G & 0xffff) * H) + ((((G >>> 16) * H) & 0xffff) << 16)) >>> 0; },
_hashTexto: function (G) {
var H = 0x811c9dc5, I = 0x9e3779b1, J, K;
for (J = 0; J < G.length; J++) {
K = G.charCodeAt(J);
H = this._mul32((H ^ K) >>> 0, 16777619);
I = this._mul32((I ^ K) >>> 0, 2246822519 >>> 0);
I = (I ^ (I >>> 15)) >>> 0;
}
var L = function (M) { return ("00000000" + M.toString(16)).slice(-8); };
return L(H) + L(I) + G.length.toString(36);
},
_hashPedaco: function (G) {
var H = G.s, I = H.length, J = w(0x811c9dc5 ^ (+G.i || 0), 16777619), K = w(0x9e3779b1 ^ (+G.n || 0), 2246822519), L, M;
for (L = 0; L < I; L++) {
M = H.charCodeAt(L);
J = w(J ^ M, 16777619);
K = w(K ^ M, 2246822519); K ^= K >>> 15;
}
var N = function (O) { return ("00000000" + (O >>> 0).toString(16)).slice(-8); };
return N(J) + N(K) + I.toString(36);
},
_novoSufixo: function () { return this._agora().toString(36) + Math.random().toString(36).slice(2, 8); },
_nomeParteReg: function (G, H, I, J, K) { return this._nomeDoc(G) + "~r~" + encodeURIComponent(String(H)) + "~" + I + "~" + J + "~" + K; },
_refParteReg: function (G) { return this.db.collection("empresas").doc(this.uid).collection("dados").doc(G); },
_planoRefs: function (G) {
var H = this, I = [], J = {}, K = {};
G.forEach(function (M) {
if (M && typeof M === "object" && !Array.isArray(M) && typeof M.__frag === "string") {
var N = M.s === "", O = H.PEDACO_POR_PARTE ? M.__frag + "~" + (N ? "fim" : M.i) : M.__frag, P = J[O];
if (!P) { P = J[O] = { id: O, itens: [] }; I.push(P); }
P.itens.push(M);
} else {
var Q = (M && typeof M === "object" && !Array.isArray(M)) ? (M.id !== undefined ? M.id : (M.__esc && typeof M.__esc === "object" ? M.__esc.id : undefined)) : undefined;
I.push({ id: Q === undefined || Q === null ? null : String(Q), itens: [M] });
}
});
var L = { grupos: I, refs: [], erro: null };
I.forEach(function (M) {
var N = M.itens.length === 1 ? M.itens[0] : null, O = H.PEDACO_POR_PARTE && N && typeof N.__frag === "string" && typeof N.s === "string" && Object.keys(N).length === 4 && N.s.length * 3 + 1024 + N.__frag.length * 3 < H.TETO_PARTE_SOLO;
M.hash = O ? H._hashPedaco(N) : H._hashTexto(H._canon(M.itens));
if (M.id === null) M.id = "s" + M.hash;
var P = M.id, Q = 1;
while (K[M.id]) M.id = P + "#" + (++Q);
K[M.id] = 1;
M.partes = O ? [M.itens] : H._fatiar(M.itens);
if (!M.partes) { L.erro = "o registro \"" + P + "\" passa do tamanho de uma parte"; return; }
M.n = M.partes.length;
});
return L;
},
_descDoDado: function (G) {
if (!G) return null;
if (Array.isArray(G.refs)) return { refs: G.refs, rev: null, n: 0 };
return +G.partes > 0 && G.rev ? { rev: G.rev, n: +G.partes } : null;
},
_lerPrincipalDesc: function (G, H) {
var I = this;
return this._doc(G).get().then(function (J) {
return I._descDoDado(J && J.exists ? (J.data() || {}) : null);
})["catch"](function (J) { if (H) throw J; return null; });
},
_apagarRefsOrfas: function (G, H) {
if (this.uid !== H) return Promise.resolve();
var I = this, J = this._refsDe(G);
if (!J || !this.db || typeof this.db.batch !== "function") return Promise.resolve();
var K = this._agora();
var L = Object.keys(J).filter(function (M) { return J[M].t > 0 && K - J[M].t >= I.GC_ATRASO; });
if (!L.length) return Promise.resolve();
return this._lerPrincipalDesc(G, true).then(function (M) {
if (I.uid !== H) return null;
var N = {};
(M && M.refs || []).forEach(function (S) { if (S) N[I._chavePeca(S)] = 1; });
var O = L.filter(function (S) { if (N[S]) { J[S].t = 0; return false; } return true; });
var P = []; O.forEach(function (S) { for (var T = 0; T < J[S].n; T++) P.push({ c: S, nome: I._nomePeca(G, J[S], T) }); });
var Q = [], R;
for (R = 0; R < P.length; R += 400) Q.push(P.slice(R, R + 400));
return Q.reduce(function (S, T) {
return S.then(function () {
if (I.uid !== H) return null;
var U = I.db.batch();
T.forEach(function (V) { U["delete"](I._refParteReg(V.nome)); });
return U.commit().then(function () { T.forEach(function (V) { delete J[V.c]; }); });
});
}, Promise.resolve()).then(function () { I._guardarRefs(); });
})["catch"](function () {});
},
_resolverPartes: function (G, H, I) {
var J = this, K = this._chaveRev(G), L = this._refsDe(G) || (this._pecas[K] = {}), M = this._agora();
var N = !this._incompleta[K];
var O = {};
if (N && I && I.refs) I.refs.forEach(function (S) { if (S && typeof S.u === "string") O[S.id + "|" + S.hash] = S; });
var P = {};
Object.keys(L).forEach(function (S) { var T = L[S]; (P[T.id + "|" + T.hash] = P[T.id + "|" + T.hash] || []).push(T); });
var Q = [], R = 0;
H.grupos.forEach(function (S) {
var T = S.id + "|" + S.hash, U = null, V = 0, W = O[T];
if (W && +W.n === S.n) { U = { id: S.id, hash: S.hash, n: S.n, u: W.u }; V = S.n; }
else if (N) {
(P[T] || []).forEach(function (Z) {
if (U || Z.n !== S.n) return;
if (Z.v) return;
var _ = Z.t > 0 ? M - Z.t : 0;
if (_ < 0 || _ >= J.GC_ATRASO - 3600000) return;
U = { id: S.id, hash: S.hash, n: S.n, u: Z.u }; V = Z.c;
});
}
if (!U) {
U = { id: S.id, hash: S.hash, n: S.n, u: J._novoSufixo() };
L[J._chavePeca(U)] = { id: S.id, hash: S.hash, u: U.u, n: S.n, c: 0, t: M, v: 0 };
} else if (V < S.n) {
var X = L[J._chavePeca(U)]; if (X && X.t === 0) X.t = M;
}
S.ref = U;
for (var Y = V; Y < S.n; Y++) { Q.push({ g: S, k: Y, nome: J._nomePeca(G, U, Y) }); R += J._tamanhoFirestore(S.partes[Y]); }
H.refs.push(U);
});
this._guardarRefs();
return { faltam: Q, bytes: R };
},
_gravarPorRegistro: function (G, H, I, J, K, L, M) {
var N = this, O = this._planoRefs(H), P = this._chaveRev(G);
var Q = function (Z) { var _ = new Error(Z); _.code = "invalid-argument"; return _; };
if (O.erro) throw Q("Document \"" + G + "\" cannot be written because " + O.erro + " (conferido no aparelho, sem enviar)");
var R = this._resolverPartes(G, O, L);
if (R.bytes > this.TETO_GRAVACAO) throw Q("Document \"" + G + "\" cannot be written because the change (" + R.bytes + " bytes) exceeds the maximum allowed size of one write (conferido no aparelho, sem enviar)");
var S = { v: [], refs: O.refs, em: J, fmt: 3 }, T = 0;
try { T = this._tamanhoFirestore(S); } catch (Z) { T = 0; }
if (T > this.TETO_UM_DOC) throw Q("Document \"" + G + "\" cannot be written because the list of references (" + T + " bytes) exceeds the maximum allowed size");
var U = R.faltam.reduce(function (Z, _) {
return Z.then(function () {
var $ = { v: _.g.partes[_.k], g: _.g.id, h: _.g.hash, u: _.g.ref.u, k: _.k, n: _.g.n, em: J };
return N._naFaixa(function () { K(); return N._refParteReg(_.nome).set($); }, I).then(function () {
var aa = N._pecas[P] && N._pecas[P][N._chavePeca(_.g.ref)];
if (aa && aa.c <= _.k) { aa.c = _.k + 1; N._guardarRefs(); }
var ba = N._cachePartes[P] || (N._cachePartes[P] = {}), ca = 0;
Object.keys(ba).forEach(function (ea) { ca += ba[ea].b; });
var da = 0; try { da = N._tamanhoFirestore($.v); } catch (ea) { da = 0; }
if (ca + da <= N.CACHE_PARTES_MAX) ba[_.nome] = { x: $, b: da };
});
});
}, Promise.resolve());
var V = function (Z) { return JSON.stringify([Z && Z.refs || null, Z && Z.rev || null]); };
var W = null;
var X = function () { var Z = new Error("o principal de \"" + G + "\" mudou na nuvem durante a gravação"); Z.code = "mudou-no-meio"; return Z; };
var Y = function () {
K();
if (typeof N.db.runTransaction === "function") {
var Z = typeof N.db.waitForPendingWrites === "function" ? N.db.waitForPendingWrites() : null;
var _ = Z ? new Promise(function ($) {
var aa = setTimeout($, N.TETO_ESPERA_ESCRITAS);
Promise.resolve(Z).then(function () { clearTimeout(aa); $(); }, function () { clearTimeout(aa); $(); });
}) : null;
return Promise.resolve(_).then(function () {
K();
return N.db.runTransaction(function ($) {
K();
return $.get(N._doc(G)).then(function (aa) {
W = N._descDoDado(aa && aa.exists ? (aa.data() || {}) : null);
if (V(W) !== V(L)) throw X();
K();
$.set(N._doc(G), S);
});
});
});
}
return N._lerPrincipalDesc(G).then(function ($) {
K();
W = $;
if (V($) !== V(L)) throw X();
var aa = N.db.batch();
aa.set(N._doc(G), S);
return aa.commit();
});
};
return U.then(Y).then(function () {
if (N.uid !== I) return;
N._incompleta[P] = false;
N._atualizarReferenciadas(G, O.refs);
Promise.resolve(N._apagarRevsAntigas(G, I)).then(function () { return N._apagarRefsOrfas(G, I); });
}, function (Z) {
if (Z && Z.code === "mudou-no-meio" && !M) {
K();
if (W && W.refs) N._atualizarReferenciadas(G, W.refs);
else N._atualizarReferenciadas(G, []);
if (W && W.rev) N._lembrarRev(G, W.rev, W.n);
return N._gravarPorRegistro(G, H, I, J, K, W, 1);
}
throw Z;
});
},
_apagarRevsAntigas: function (G, H) {
var I = this, J = this._antigasDe(G);
if (!J.length) return Promise.resolve();
return J.reduce(function (K, L) {
var M = [], N, O, P = [];
for (N = 0; N < L.n; N++) M.push(N);
for (O = 0; O < M.length; O += 400) P.push(M.slice(O, O + 400));
return P.reduce(function (Q, R) {
return Q.then(function () {
if (I.uid !== H) return null;
var S = I.db.batch(); R.forEach(function (T) { S["delete"](I._refParte(G, L.rev, T)); });
return S.commit();
});
}, K).then(function () { var Q = I._revNuvem[I._chaveRev(G)]; if (Q && Q[L.rev] === L.n) { delete Q[L.rev]; I._guardarRevs(); } });
}, Promise.resolve())["catch"](function () {});
},
_antigasDe: function (G) {
var H = this._revsDe(G) || {};
return Object.keys(H).map(function (I) { return { rev: I, n: +H[I] || 0 }; });
},
_escreverEnt: function (G, H, I) {
var J = this, K = i[G] ? (this._falhas || []).filter(function (M) { return M && M.entidade === G; }) : null;
var L = this._escreverEntFila(G, H);
if (i[G]) Promise.resolve(L).then(function () { J._v2Ok(G, true); J._limparFalhasDe(G, K); }, function () {});
this._anotarPendente(G, L, I);
return L;
},
_pend: {},
_anotarPendente: function (G, H, I) {
var J = this, K = String(this.uid || "") + "|" + G;
var L = this._pend[K] || (this._pend[K] = { n: 0, desde: Date.now(), tam: 0, ini: [] });
var M = Date.now();
if (!L.n) L.desde = M;
L.n++;
(L.ini || (L.ini = [])).push(M);
if (typeof I === "number" && isFinite(I)) L.tam = I;
var N = function () {
var O = J._pend[K]; if (!O) return;
if (O.ini) { var P = O.ini.indexOf(M); if (P >= 0) O.ini.splice(P, 1); O.desde = O.ini.length ? Math.min.apply(null, O.ini) : O.desde; }
if (--O.n <= 0) delete J._pend[K];
};
Promise.resolve(H).then(N, N);
},
_temNoAr: function (G) {
var H = this._filaEsc[this._chaveRev(G)];
var I = String(this.uid || "") + "|" + G;
return !!((H && H.ativos > 0) || (this._pend[I] && this._pend[I].n > 0));
},
_canon: function (G) {
var H = this;
if (G === null || typeof G !== "object") { var I = JSON.stringify(G); return I === undefined ? "null" : I; }
if (typeof G.toJSON === "function") return H._canon(G.toJSON());
if (Array.isArray(G)) return "[" + G.map(function (K) { return (K === undefined || typeof K === "function") ? "null" : H._canon(K); }).join(",") + "]";
var J = Object.keys(G).filter(function (K) { return G[K] !== undefined && typeof G[K] !== "function"; }).sort();
return "{" + J.map(function (K) { return JSON.stringify(K) + ":" + H._canon(G[K]); }).join(",") + "}";
},
_mesmoConteudo: function (G, H) {
function I(L) {
while (L !== null && typeof L === "object" && typeof L.toJSON === "function") L = L.toJSON();
var M = typeof L;
if (M === "bigint") throw new TypeError("bigint");
return (L === undefined || M === "function" || M === "symbol" || (M === "number" && !isFinite(L))) ? null : L;
}
function J(L) { var M = 0, N = Object.keys(L); for (var O = 0; O < N.length; O++) { var P = L[N[O]]; if (P !== undefined && typeof P !== "function") M++; } return M; }
function K(L, M) {
L = I(L); M = I(M);
if (L === M) return true;
if (L === null || M === null || typeof L !== "object" || typeof M !== "object") return false;
var N = Array.isArray(L), O;
if (N !== Array.isArray(M)) return false;
if (N) {
if (L.length !== M.length) return false;
for (O = 0; O < L.length; O++) if (!K(L[O], M[O])) return false;
return true;
}
var P = Object.keys(L), Q = 0;
for (O = 0; O < P.length; O++) {
var R = P[O], S = L[R];
if (S === undefined || typeof S === "function") continue;
Q++;
if (!Object.prototype.propertyIsEnumerable.call(M, R) || M[R] === undefined || typeof M[R] === "function" || !K(S, M[R])) return false;
}
return Q === J(M);
}
try { return K(G, H); } catch (L) { return false; }
},
TETO_DIRETO: 256 * 1024,
_vaiNaFaixa: function (G, H) { return H > this.TETO_DIRETO && G !== "_lapides"; },
_faixas: {},
_naFaixa: function (G, H) {
var I = String(H === undefined ? this.uid : H);
var J = this._faixas[I] || Promise.resolve();
var K = J.then(function () { return G(); });
this._faixas[I] = K.then(function () {}, function () {});
return K;
},
diag: function () {
var G = this._pend || {}, H = 0, I = null, J = 0, K = Date.now();
for (var L in G) if (Object.prototype.hasOwnProperty.call(G, L) && G[L] && G[L].n > 0) {
H++;
if (!I || G[L].tam > I.tam) I = { ent: L.slice(L.indexOf("|") + 1), tam: G[L].tam };
if (!J || G[L].desde < J) J = G[L].desde;
}
return { pendentes: H, maior: I, idadeS: J ? Math.round((K - J) / 1000) : 0, sdk: (this._sdkMsgs || []).slice(-3) };
},
_sdkMsgs: [],
_ouvirSdk: function () {
var G = this, H = a.firebase;
if (this._ouvindoSdk || !H || typeof H.onLog !== "function") return;
this._ouvindoSdk = true;
try {
H.onLog(function (I) {
try {
if (!I || !/firestore/i.test(String(I.type || ""))) return;
var J = String(I.message || "");
var K = /(resource[-_ ]exhausted|unavailable|deadline[-_ ]exceeded|permission[-_ ]denied|invalid[-_ ]argument|unauthenticated|failed[-_ ]precondition|aborted|internal|maximum backoff|transport errored|could not reach|offline)/i.exec(J);
G._sdkMsgs.push({ em: Date.now(), cod: K ? K[1].toLowerCase().replace(/[ _]/g, "-") : String(I.level || "aviso"), msg: J.slice(0, 120) });
if (G._sdkMsgs.length > 6) G._sdkMsgs.shift();
} catch (L) {}
}, { level: "warn" });
} catch (I) {}
},
_escreverEntFila: function (G, H) {
var I = this, J = this._chaveRev(G);
var K = this._filaEsc[J] || (this._filaEsc[J] = { corrente: Promise.resolve(), espera: null, ativos: 0 });
if (K.espera) { K.espera.vN = H; K.espera.juntadas++; return K.espera.promessa; }
if (!K.ativos && !this._revsDe(G) && !this._refsDe(G)) {
var L = 0; try { L = this._tamanhoFirestore({ v: H, em: 0 }); } catch (Q) { L = 0; }
if (!(L > this.TETO_UM_DOC && Array.isArray(H)) && !this._vaiNaFaixa(G, L)) {
var M = this._setDoc(G, { v: H, em: Date.now() });
K.ativos++;
var N = function () { K.ativos--; };
K.corrente = Promise.resolve(M).then(N, N);
return M;
}
}
var O = { vN: H, juntadas: 0, uid: this.uid };
K.ativos++;
var P = K.corrente.then(function () {
if (K.espera === O) K.espera = null;
return I._escreverEntVez(G, O.vN, O.uid);
});
O.promessa = P.then(function (Q) { return Q.p; });
K.espera = O;
K.corrente = P.then(function (Q) { return Q.esperar; }).then(function () { K.ativos--; }, function () { K.ativos--; });
return O.promessa;
},
_escreverEntVez: function (G, H, I) {
var J = this, K = Date.now(), L = { v: H, em: K };
var M = I === undefined ? this.uid : I;
var N = function () {
if (J.uid !== M) {
var U = new Error("a conta da nuvem mudou durante a gravação de \"" + G + "\" — nada foi gravado na conta nova");
U.code = "conta-trocou";
throw U;
}
};
N();
var O = 0; try { O = this._tamanhoFirestore(L); } catch (U) { O = 0; }
var P = !!this.db && typeof this.db.batch === "function";
var Q = O > this.TETO_UM_DOC && Array.isArray(H) && P;
var R = function () { return J._vaiNaFaixa(G, O) ? J._naFaixa(function () { N(); return J._setDoc(G, L); }, M) : J._setDoc(G, L); };
if (!Q && ((!this._revsDe(G) && !this._refsDe(G)) || !P)) { var S = R(); return Promise.resolve({ p: S, esperar: S }); }
var T = this._doc(G).get().then(function (U) {
var V = U && U.exists ? (U.data() || {}) : null;
if (V && Array.isArray(V.refs)) return { refs: V.refs };
return V && +V.partes > 0 && V.rev ? { rev: V.rev, n: +V.partes } : null;
})["catch"](function () { return null; });
return T.then(function (U) {
N();
J._atualizarReferenciadas(G, U && U.refs || []);
if (U && !U.refs) J._lembrarRev(G, U.rev, U.n);
if (i[G] && P && Array.isArray(H) && (O > J.TETO_LOTE || (U && U.refs && O > J.TETO_LOTE / 2))) {
var V = J._gravarPorRegistro(G, H, M, K, N, U, 0);
return { p: V, esperar: V };
}
var W = function (ia) { if (J._refsDe(G)) Promise.resolve(ia).then(function () { J._atualizarReferenciadas(G, []); return J._apagarRefsOrfas(G, M); }, function () {}); return ia; };
var X = J._revsDe(G) || {};
var Y = Object.keys(X).map(function (ia) { return { rev: ia, n: +X[ia] || 0 }; });
var Z = function (ia) { Y.forEach(function (ja) { for (var ka = 0; ka < ja.n; ka++) ia["delete"](J._refParte(G, ja.rev, ka)); }); };
var _ = function () { var ia = J._revNuvem[J._chaveRev(G)]; if (ia) Y.forEach(function (ja) { if (ia[ja.rev] === ja.n) delete ia[ja.rev]; }); J._guardarRevs(); };
var $ = Y.reduce(function (ia, ja) { return ia + ja.n; }, 0);
if (!Q) {
if (!Y.length || O > J.TETO_DOC + 4096 || $ > 450) { var aa = W(R()); return { p: aa, esperar: aa }; }
var ba = (J._vaiNaFaixa(G, O) ? J._naFaixa : function (ia) { return ia(); }).call(J, function () {
N();
var ia = J.db.batch(); ia.set(J._doc(G), L); Z(ia);
return ia.commit();
}, M).then(_);
W(ba);
return { p: ba, esperar: ba };
}
var ca = J._fatiar(H);
if (!ca || O > J.TETO_LOTE || ca.length + $ > 450) {
var da = new Error("Document \"" + G + "\" cannot be written because its size (" + O + " bytes) exceeds the maximum allowed size even split in parts (conferido no aparelho, sem enviar)");
da.code = "invalid-argument";
throw da;
}
var ea = K.toString(36) + Math.random().toString(36).slice(2, 6), fa = ca.length;
J._lembrarRev(G, ea, fa);
var ga = ca.reduce(function (ia, ja, ka) {
return ia.then(function () {
return J._naFaixa(function () { N(); return J._refParte(G, ea, ka).set({ v: ja, i: ka, n: fa, rev: ea, em: K }); }, M);
});
}, Promise.resolve());
var ha = ga.then(function () {
N();
var ia = J.db.batch();
ia.set(J._doc(G), { v: [], partes: fa, rev: ea, em: K });
Z(ia);
return ia.commit();
}).then(_);
W(ha);
return { p: ha, esperar: ha };
});
},
_reparando: {},
_dispararReparo: function (G, H, I, J) {
var K = this, L = this._chaveRev(G);
if (this._reparando[L] || this.uid !== J) return;
this._reparando[L] = true;
var M = false, N = function () { if (M) return; M = true; clearTimeout(O); delete K._reparando[L]; };
var O = setTimeout(N, this.TETO_CONFIRMA_SYNC);
try { this._repararPartes(G, H, I, J).then(N, N); } catch (P) { N(); }
},
_repararPartes: function (G, H, I, J) {
var K = this, L = this._empresaUlt;
if (!L || !this.db || this.uid !== J) return Promise.resolve(false);
var M = [];
H.forEach(function (S, T) { var U = I[T].x; if (!U || U.g !== S.r.id || U.h !== S.r.hash || U.u !== S.r.u || +U.k !== S.k || +U.n !== +S.r.n || !Array.isArray(U.v)) M.push(S); });
if (!M.length) return Promise.resolve(false);
var N;
try {
var O = h(L, G);
if (!Array.isArray(O) || D(L, G) || C(L, G)) return Promise.resolve(false);
N = this._planoRefs(A(G, O));
} catch (S) { return Promise.resolve(false); }
if (N.erro) return Promise.resolve(false);
var P = {}; N.grupos.forEach(function (S) { P[S.id + "|" + S.hash] = S; });
var Q = M.every(function (S) { var T = P[S.r.id + "|" + S.r.hash]; return !!T && T.n === 1 && +S.r.n === 1; });
if (!Q) return Promise.resolve(false);
var R = Date.now();
return M.reduce(function (S, T) {
return S.then(function () {
var U = P[T.r.id + "|" + T.r.hash];
if (K.uid !== J) { var V = new Error("conta-trocou"); V.code = "conta-trocou"; throw V; }
return K._naFaixa(function () {
if (K.uid !== J) { var W = new Error("conta-trocou"); W.code = "conta-trocou"; throw W; }
return K._refParteReg(T.nome).set({ v: U.partes[T.k], g: T.r.id, h: T.r.hash, u: T.r.u, k: T.k, n: U.n, em: R });
}, J);
});
}, Promise.resolve()).then(function () { return true; }, function () { return false; });
},
_valorPorRegistro: function (G, H, I, J, K) {
var L = this, M = H.refs, N = this._chaveRev(G), O = [], P = [], Q = this.uid;
this._atualizarReferenciadas(G, M);
var R = this._cachePartes[N] || (this._cachePartes[N] = {});
var S = this._baixando[N] || (this._baixando[N] = {});
var T = function (W) {
if (R[W]) return Promise.resolve({ x: R[W].x, pend: false });
if (S[W]) return S[W];
var X = L._refParteReg(W).get().then(function (Y) {
delete S[W];
var Z = Y && Y.exists ? Y.data() : null, _ = !!(Y && Y.metadata && Y.metadata.hasPendingWrites);
if (Z && Array.isArray(Z.v) && !_) { var $ = 0; try { $ = L._tamanhoFirestore(Z.v); } catch (aa) { $ = 0; } R[W] = { x: Z, b: $ }; }
return { x: Z, pend: _ };
}, function (Y) { delete S[W]; throw Y; });
S[W] = X;
return X;
};
M.forEach(function (W) {
for (var X = 0; X < (+(W && W.n) || 0); X++) { var Y = L._nomePeca(G, W, X); O.push({ r: W, k: X, nome: Y }); P.push(T(Y)); }
});
var U = ++this._seqLeitura;
var V = Promise.all(P).then(function (W) {
var X = L._lendoPartes[N];
if (X && X.id !== U) return X.promessa;
if (X && X.id === U) delete L._lendoPartes[N];
var Y = W.some(function (ba, ca) { var da = ba.x, ea = O[ca]; return !da || da.g !== ea.r.id || da.h !== ea.r.hash || da.u !== ea.r.u || +da.k !== ea.k || +da.n !== +ea.r.n || !Array.isArray(da.v); });
if (Y) {
var Z = function () {
L._incompleta[N] = true;
var ba = new Error("a lista \"" + G + "\" na nuvem está em partes por registro e alguma não chegou"); ba.code = "partes-incompletas"; throw ba;
};
if (J) {
if (!K) L._dispararReparo(G, O, W, Q);
return Z();
}
return L._doc(G).get().then(function (ba) { return L._valorDoSnap(G, ba, true); });
}
L._incompleta[N] = false;
var _ = {}; O.forEach(function (ba) { _[ba.nome] = 1; });
var $ = 0;
Object.keys(R).forEach(function (ba) { if (!_[ba]) delete R[ba]; else $ += R[ba].b; });
if ($ > L.CACHE_PARTES_MAX) Object.keys(R).forEach(function (ba) { if ($ > L.CACHE_PARTES_MAX) { $ -= R[ba].b; delete R[ba]; } });
var aa = []; W.forEach(function (ba) { aa = aa.concat(ba.x.v); });
return { existe: true, v: aa, partes: Math.max(1, W.length), refs: true, pend: I || W.some(function (ba) { return ba.pend; }) };
});
this._lendoPartes[N] = { id: U, promessa: V };
return V;
},
_valorDoSnap: function (G, H, I, J, K) {
var L = this;
if (!H || !H.exists) return Promise.resolve({ existe: false });
var M = !!(H.metadata && H.metadata.hasPendingWrites);
var N = H.data() || {}, O = +N.partes || 0;
if (!J && !Array.isArray(N.refs)) this._atualizarReferenciadas(G, []);
if (!J && Array.isArray(N.refs)) return this._valorPorRegistro(G, N, M, I, K);
if (!(O > 0) || !N.rev) return Promise.resolve({ existe: true, v: N.v, partes: 0, pend: M });
if (!J) L._lembrarRev(G, N.rev, O);
var P = [];
for (var Q = 0; Q < O; Q++) P.push(this._refParte(G, N.rev, Q, J).get());
return Promise.all(P).then(function (R) {
var S = R.some(function (V, W) { var X = V && V.exists ? V.data() : null; return !X || X.rev !== N.rev || +X.i !== W || !Array.isArray(X.v); });
if (S) {
if (I) { var T = new Error("a lista \"" + G + "\" na nuvem está em partes e alguma não chegou (rev " + N.rev + ")"); T.code = "partes-incompletas"; throw T; }
return (J ? L._docAntigo(G) : L._doc(G)).get().then(function (V) { return L._valorDoSnap(G, V, true, J); });
}
var U = []; R.forEach(function (V) { U = U.concat(V.data().v); });
return { existe: true, v: U, partes: O, pend: M || R.some(function (V) { return !!(V && V.metadata && V.metadata.hasPendingWrites); }) };
});
},
_nuvemSemMinhasPartes: function (G, H, I, J) {
if (!H || !H.existe || H.partes || G === "prefs" || G === "conta" || !Array.isArray(I)) return false;
if (typeof J === "number" && J < this.TETO_UM_DOC / 4) return false;
var K = 0; try { K = this._tamanhoFirestore({ v: I, em: 0 }); } catch (L) { return false; }
return K > this.TETO_UM_DOC;
},
_conflitosUltimoMerge: 0,
_conflitosCrono: [],
_conflitosCc: [],
_marcasDe: function (G, H) {
try { var I = Store.adapter.ler(G, "_syncmarcas", {}); return (I && I[H]) || {}; } catch (J) { return {}; }
},
_marcarSync: function (G, H, I, J) {
if (H === "prefs" || H === "conta") return;
try {
var K = Store.adapter.ler(G, "_syncmarcas", {}) || {};
var L = {};
if (arguments.length > 3) {
var M = (K[H] && typeof K[H] === "object") ? K[H] : {}, N = {}, O = Object.prototype.hasOwnProperty;
Util.arr(J).forEach(function (Q) { if (Q && Q.id) N[Q.id] = String(Q.atualizadoEm || ""); });
Util.arr(I).forEach(function (Q) {
if (!Q || !Q.id) return;
var R = String(Q.atualizadoEm || "");
if (O.call(N, Q.id) && N[Q.id] === R) L[Q.id] = R;
else if (O.call(M, Q.id)) L[Q.id] = M[Q.id];
});
} else Util.arr(I).forEach(function (Q) { if (Q && Q.id) L[Q.id] = String(Q.atualizadoEm || ""); });
K[H] = L;
var P = this._aplicandoDaNuvem;
this._aplicandoDaNuvem = true;
try { Store.adapter.gravar(G, "_syncmarcas", K); }
finally { this._aplicandoDaNuvem = P; }
} catch (Q) {}
},
_merge: function (G, H, I, J) {
if (I === "prefs" || I === "conta") {
var K = G || {}, L = H || {};
if (I === "conta" && L.atualizadoEm && (!K.atualizadoEm || String(L.atualizadoEm) > String(K.atualizadoEm))) return Object.assign({}, K, L);
var M = Object.assign({}, L, K);
var N = String(K.nomeDonoEm || ""), O = String(L.nomeDonoEm || "");
if (O && O > N) {
if (Object.prototype.hasOwnProperty.call(L, "nomeDono")) M.nomeDono = L.nomeDono;
else delete M.nomeDono;
M.nomeDonoEm = L.nomeDonoEm;
}
var P = K.testeModulos && typeof K.testeModulos === "object" ? K.testeModulos : null, Q = L.testeModulos && typeof L.testeModulos === "object" ? L.testeModulos : null;
if (P || Q) {
var R = (P && P.soComprados && typeof P.soComprados === "object") ? P.soComprados : {}, S = (Q && Q.soComprados && typeof Q.soComprados === "object") ? Q.soComprados : {};
var T = function (ta) { return (ta && typeof ta === "object") ? (Number(ta.em) || 0) : 0; }, U = {}, V, W = {};
for (V in (P || {})) if (Object.prototype.hasOwnProperty.call(P, V)) U[V] = P[V];
for (V in S) if (Object.prototype.hasOwnProperty.call(S, V)) W[V] = S[V];
for (V in R) if (Object.prototype.hasOwnProperty.call(R, V) && (!Object.prototype.hasOwnProperty.call(W, V) || T(R[V]) >= T(W[V]))) W[V] = R[V];
U.soComprados = W;
M.testeModulos = U;
}
var X = String(K.gestaoEm || ""), Y = String(L.gestaoEm || "");
if (Y && Y > X) {
var Z = (M.responsavelTecnico && typeof M.responsavelTecnico === "object") ? M.responsavelTecnico : {};
var _ = (L.responsavelTecnico && typeof L.responsavelTecnico === "object") ? L.responsavelTecnico : {};
var $ = {}, aa;
for (aa in Z) if (Object.prototype.hasOwnProperty.call(Z, aa)) $[aa] = Z[aa];
if (Object.prototype.hasOwnProperty.call(_, "gestao")) $.gestao = _.gestao;
else delete $.gestao;
M.responsavelTecnico = $;
M.gestaoEm = L.gestaoEm;
}
return M;
}
var ba = this;
var ca = {};
var da = (I === "_lapides" || !J);
var ea = J ? this._marcasDe(J, I) : {};
var fa = da ? Object.create(null) : Store.lapidesDe(J, I);
var ga = !da && Store.imuneACascata(I);
var ha = da ? Object.create(null) : Store.cascatasDeObra(J);
var ia = (da || I !== "bim_clash_resultados" || !Store.cascatasDeClashTeste)
? Object.create(null) : Store.cascatasDeClashTeste(J);
var ja = (da || I !== "bim_clash_resultados" || !Store.cascatasDeClashPoda)
? Object.create(null) : Store.cascatasDeClashPoda(J);
var ka = (da || !Store.cascatasDeLote) ? Object.create(null) : Store.cascatasDeLote(J, I);
var la = (!da && I === "aditivos")
? (function () {
var ta = Object.create(null);
try {
Util.arr(Store.listar(J, "contratos")).forEach(function (ua) { if (ua && ua.id) ta[ua.id] = 1; });
} catch (ua) {}
return ta;
})()
: Object.create(null);
var ma = function (ta) {
var ua = fa[ta.id];
if (ua) {
if (String(ta.atualizadoEm || "") < String(ua)) return false;
if (ka[ta.id]) return String(ta.atualizadoEm || "") > String(ka[ta.id]);
if (!(ta.obraId && ha[ta.obraId])) return true;
}
if (ta.obraId && ha[ta.obraId]) {
if (ga) { ta.obraId = ""; ta.obraNome = ""; return true; }
if (I === "aditivos" && ta.contratoId && la[ta.contratoId]) return true;
return false;
}
if (I === "obras" && ha[ta.id]) return String(ta.atualizadoEm || "") > String(ha[ta.id]);
if (ta.testeId && ia[ta.testeId]) return String(ta.atualizadoEm || "") > String(ia[ta.testeId]);
if (ja[ta.id]) return String(ta.atualizadoEm || "") > String(ja[ta.id]);
if (ka[ta.id]) return String(ta.atualizadoEm || "") > String(ka[ta.id]);
return true;
};
var na = { crono_selo: "CronoSelo", crono_alt: "CronoAlt" };
var oa = null;
if (Object.prototype.hasOwnProperty.call(na, I)) {
var pa = null;
try { pa = (typeof a !== "undefined" && a) ? (a[na[I]] || null) : null; } catch (ta) { pa = null; }
var qa = (pa && pa.mergeNuvem && typeof pa.mergeNuvem === "object") ? pa.mergeNuvem : null;
oa = { nome: na[I], vencedor: (qa && typeof qa.vencedor === "function") ? qa.vencedor : null,
depois: (qa && typeof qa.depois === "function") ? qa.depois : null };
}
Util.arr(H).forEach(function (ta) { if (ta && ta.id && ma(ta)) ca[ta.id] = ta; });
Util.arr(G).forEach(function (ta) {
if (!ta || !ta.id || !ma(ta)) return;
var ua = ca[ta.id];
if (!ua) { ca[ta.id] = ta; return; }
var va = String(ta.atualizadoEm || ""), wa = String(ua.atualizadoEm || "");
if (va === wa) { ca[ta.id] = ta; return; }
var xa = va > wa ? ta : ua, ya = va > wa ? ua : ta;
if (oa) {
var za = null;
if (oa.vencedor) { try { za = oa.vencedor(ta, ua); } catch (Da) { za = null; } }
ca[ta.id] = (za === ta || za === ua) ? za : xa;
return;
}
var Aa = String(ea[ta.id] || "");
if (Aa && (va === Aa || wa === Aa)) { ca[ta.id] = xa; return; }
try {
if (c[I]) {
xa._conflitoDe = { em: ya.atualizadoEm || "", quando: new Date().toISOString(),
resumo: d(I, ya) };
if (I === "crono_obra") {
xa._conflitoDe.obraId = String(ya.obraId || "");
if (!ba._conflitosCrono) ba._conflitosCrono = [];
ba._conflitosCrono.push(String(ya.obraId || ya.id));
} else {
if (!ba._conflitosCc) ba._conflitosCc = [];
ba._conflitosCc.push(String(ya.obraId || ya.id));
}
} else {
var Ba = ya;
if (ya && ya._conflitoDe) { Ba = Object.assign({}, ya); delete Ba._conflitoDe; }
var Ca = JSON.stringify(Ba);
xa._conflitoDe = (Ca.length <= 51200)
? { em: ya.atualizadoEm || "", quando: new Date().toISOString(), copia: Ba }
: { em: ya.atualizadoEm || "", quando: new Date().toISOString(), resumo: String(ya.nome || ya.numero || ya.id) };
}
ba._conflitosUltimoMerge++;
} catch (Da) {}
ca[ta.id] = xa;
});
var ra = Object.keys(ca).map(function (ta) { return ca[ta]; });
if (oa && oa.depois) {
try {
var sa = oa.depois(ra, J);
if (Object.prototype.toString.call(sa) === "[object Array]") ra = sa;
} catch (ta) { try { console.warn("[nuvem] " + I + ": o passo final do merge (" + oa.nome + ") falhou — a lista mesclada foi mantida", ta); } catch (ua) {} }
}
return ra;
},
DOC_DONO: "_dono",
_idDono: function (G) {
var H = "", I = "", J = "";
try {
var K = Store.lerPrefs(G) || {};
var L = K.responsavelTecnico || {};
H = String(L.nome || "").trim();
I = String(L.cnpj || "").replace(/\D/g, "");
} catch (N) {}
try {
if (typeof Auth !== "undefined" && Auth.contaMestre) { var M = Auth.contaMestre(G) || {}; J = String(M.email || "").trim().toLowerCase(); }
} catch (N) {}
return { empresaId: String(G || ""), empresa: H, cnpj: I, email: J };
},
_idGenerico: function (G) { G = String(G || ""); return !G || G === "local" || G === "default"; },
_linhagemLocal: function (G) {
var H = "orcapro:nuvem:linhagem:" + String(this.uid || "");
try {
var I = localStorage.getItem(H);
if (!I && G) { I = "lin_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 12); localStorage.setItem(H, I); }
return I || "";
} catch (J) { return ""; }
},
_conferirDono: function (G) {
var H = this, I = this._idDono(G);
if (!this.db || !this.uid) return Promise.resolve({ ok: true });
return this.db.collection("empresas").doc(this.uid).collection("dados").doc(this.DOC_DONO).get()
.then(function (J) {
var K = J.exists ? (J.data() || {}).v : null;
if (!K || !K.empresaId) {
var L = Object.assign({}, I, { linhagem: H._linhagemLocal(true) });
return H.db.collection("empresas").doc(H.uid).collection("dados").doc(H.DOC_DONO)
.set({ v: L, em: Date.now() }).then(function () { return { ok: true, assumiu: true }; })
.catch(function () { return { ok: true }; });
}
function M(T) { return String(T || "").trim().toLowerCase().replace(/\s+/g, " "); }
var N = H._linhagemLocal(false);
var O = !!(K.linhagem && N && K.linhagem === N);
var P = !H._idGenerico(I.empresaId) && K.empresaId === I.empresaId;
var Q = function (T, U) {
return H.db.collection("empresas").doc(H.uid).collection("dados").doc(H.DOC_DONO)
.set({ v: T, em: Date.now() }).then(function () { var V = { ok: true }; V[U] = true; return V; })
.catch(function (V) { try { H._registrarFalha(H.DOC_DONO, V); } catch (W) {} return { ok: true }; });
};
if (O || P) {
var R = {
empresaId: I.empresaId || K.empresaId,
empresa: I.empresa || K.empresa || "", cnpj: I.cnpj || K.cnpj || "", email: I.email || K.email || "",
linhagem: K.linhagem || H._linhagemLocal(true)
};
if (R.empresa !== (K.empresa || "") || R.cnpj !== (K.cnpj || "") || R.email !== (K.email || "") || R.linhagem !== K.linhagem) {
return Q(R, "adotou");
}
return { ok: true };
}
var S = null;
if (I.cnpj && K.cnpj) S = M(I.cnpj) === M(K.cnpj);
else if (I.email && K.email) S = M(I.email) === M(K.email);
else if (I.empresa && K.empresa) S = M(I.empresa) === M(K.empresa);
if (S === false) return { ok: false, dono: K, meu: I };
if (S === true) {
if (K.linhagem) {
try { localStorage.setItem("orcapro:nuvem:linhagem:" + String(H.uid || ""), K.linhagem); } catch (T) {}
return { ok: true };
}
return Q(Object.assign({}, K, { linhagem: H._linhagemLocal(true) }), "linhagemGravada");
}
return { ok: true, semProva: true };
})
.catch(function () { return { ok: true }; });
},
bloqueioDeDono: null,
_acessosEmCurso: null,
atualizarAcessos: function (G, H) {
var I = this;
if (this._acessosEmCurso) return this._acessosEmCurso;
if (!G || !H || E(H) || !this.disponivel()) return Promise.resolve({ ok: false, motivo: "indisponivel" });
var J = this.ligado && this.sessaoConfereComChave(G), K = false, L = false;
var M = function (O) {
return I._doc(O).get().then(function (P) { return I._valorDoSnap(O, P); }).then(function (P) {
if (!P || !P.existe) return;
var Q = h(H, O), R = B(O, P.v);
if (O === "conta") K = !!(R && R.email);
if (O === "equipe") L = !!(R && R.length);
if (D(H, O) || C(H, O)) throw new Error("dado-local-indisponivel");
var S = I._merge(Q, R, O, H);
I._aplicandoDaNuvem = true;
try { Store.adapter.gravar(H, O, S); }
finally { I._aplicandoDaNuvem = false; }
I._marcarSync(H, O, S, R);
});
};
var N = (J ? Promise.resolve() : this.entrarPorLicenca(G))
.then(function () { return I._conferirDono(H); })
.then(function (O) {
if (O && O.ok === false) return { ok: false, motivo: "outra-empresa" };
return M("_lapides").then(function () { return M("conta"); }).then(function () { return M("equipe"); })
.then(function () { return { ok: true, temAdmin: K, temEquipe: L }; });
})
.then(null, function (O) { return { ok: false, motivo: "sem-resposta", erro: String((O && (O.code || O.message)) || "") }; })
.then(function (O) {
I._acessosEmCurso = null;
if (!J) { try { I.sair(false); } catch (P) {} }
return O;
});
this._acessosEmCurso = N;
return N;
},
sincronizar: function (G) {
if (E(G)) return Promise.resolve(false);
this._empresaUlt = G;
var H = this;
if (!this.ligado) return Promise.resolve(false);
return this._conferirDono(G).then(function (I) {
if (I && I.ok === false) {
H.bloqueioDeDono = I;
try { H._un.forEach(function (K) { try { K(); } catch (L) {} }); H._un = []; H._escutando = null; H._cancelarFilaSnap(); } catch (K) {}
try {
var J = I.dono.empresa ? ("“" + I.dono.empresa + "”") : "outra empresa";
if (typeof UI !== "undefined" && UI.toast) {
UI.toast("Sincronização BLOQUEADA: esta licença já é usada por " + J
+ ". Nada foi misturado. Use uma licença própria neste aparelho.", "erro");
}
} catch (K) {}
return false;
}
H.bloqueioDeDono = null;
return H._sincronizarAgora(G);
});
},
_contaLidaUid: "",
nuvemLidaParaAdmin: function () { return !!(this.uid && this._contaLidaUid === this.uid); },
TETO_CONFIRMA_SYNC: 30000,
_esperarConfirmacao: function (G, H, I, J) {
var K = this, L = false;
return new Promise(function (M, N) {
var O = setTimeout(function () {
if (L) return;
L = true;
var P = K._registrarFalha(G, { code: "sem-confirmacao", message: "o servidor ainda não confirmou a gravação (a subida continua na fila)" }, J);
Promise.resolve(H).then(function () { K._tirarFalha(P); }, function (Q) {
K._tirarFalha(P);
if (K._ultimoEnviado[I] !== undefined) delete K._ultimoEnviado[I];
K._registrarFalha(G, Q, J);
});
M("pendente");
}, K.TETO_CONFIRMA_SYNC);
Promise.resolve(H).then(function () {
if (L) return;
L = true; clearTimeout(O); M(true);
}, function (P) {
if (L) return;
L = true; clearTimeout(O); N(P);
});
});
},
_sincronizarAgora: function (G) {
var H = this;
H._conflitosUltimoMerge = 0;
H._conflitosCrono = [];
H._conflitosCc = [];
H._ilegiveisUltimoSync = [];
H._naoCarregadasUltimoSync = [];
var I = 0, J = 0, K = 0;
var L = function (M) {
J++;
var N = null;
return H._doc(M).get().then(function (O) { return H._valorDoSnap(M, O); }).then(function (O) {
return H._v2ouAntigo(M, O); }).then(function (O) {
var P = O.existe ? B(M, O.v) : null;
var Q = h(G, M);
if (D(G, M)) {
I++;
H._naoCarregadasUltimoSync.push(M);
H._registrarFalha(M, { code: "dado-local-nao-carregado", message: "os dados desta entidade ainda não carregaram do banco do aparelho" });
return false;
}
if (C(G, M)) {
I++;
H._ilegiveisUltimoSync.push(M);
H._registrarFalha(M, { code: "dado-local-ilegivel", message: "o conteúdo desta entidade neste aparelho não abre (arquivo corrompido)" });
return false;
}
var R = H._merge(Q, P, M, G);
H._aplicandoDaNuvem = true;
try { Store.adapter.gravar(G, M, R); }
finally { H._aplicandoDaNuvem = false; }
if (M === "conta") H._contaLidaUid = H.uid;
H._marcarSync(G, M, R, P);
var S = A(M, R);
var T = "";
try { T = JSON.stringify(S); } catch (X) { T = ""; }
N = T;
var U = G + "|" + M;
if (T && !O.doAntigo && H._ultimoEnviado[U] === T && !H._nuvemSemMinhasPartes(M, O, S, T.length) &&
(!i[M] || H._nuvemCobre(P, R))) return true;
if (T && O.partes > 0) {
var V = null;
try { V = JSON.stringify(O.v); } catch (X) { V = null; }
if (V === T) { H._ultimoEnviado[U] = T; return true; }
}
H._avisarTamanho(M, T);
H._ultimoEnviado[U] = T;
if (T && O.existe && !O.doAntigo && !O.pend && !H._temNoAr(M) &&
!H._nuvemSemMinhasPartes(M, O, S, T.length) && H._mesmoConteudo(P, R)) {
H._marcarSync(G, M, R);
return true;
}
var W = H._escreverEnt(M, S, T.length);
if (i[M]) H._v2Ok(M, false);
Promise.resolve(W).then(function () { H._marcarSync(G, M, R); }, function () {});
return H._esperarConfirmacao(M, W, U, T.length).then(function (X) {
if (X === "pendente") { K++; return false; }
return true;
});
}).catch(function (O) {
I++;
delete H._ultimoEnviado[G + "|" + M];
H._registrarFalha(M, O, N == null ? undefined : N.length);
return false;
});
};
return L("_lapides").then(function () {
Store.podarLapidesDe(G);
return Promise.all(b.filter(function (M) { return M !== "_lapides"; }).map(L));
}).then(function () {
var M = (H._conflitosCrono || []).length;
var N = H._conflitosUltimoMerge - M;
var O = (H._conflitosCc || []).length;
N -= O;
if (O > 0) {
try {
if (a.UI && a.UI.toast) a.UI.toast("⚠ " + O + " registro(s) de centro de custo foram editados em 2 aparelhos ao mesmo tempo — valeu a versão gravada por último, e a do outro aparelho NÃO foi guardada. Abra Centros de Custo e confira.", "erro");
} catch (S) {}
}
if (N > 0) {
try {
if (a.UI && a.UI.toast) a.UI.toast("⚠ " + N + " registro(s) editados em 2 aparelhos ao mesmo tempo — a versão mais recente venceu e a anterior ficou guardada dentro do registro (não se perdeu nada).", "erro");
} catch (S) {}
}
if (M > 0) {
var P = {}, Q = 0;
H._conflitosCrono.forEach(function (S) { if (!P[S]) { P[S] = 1; Q++; } });
try {
if (a.UI && a.UI.toast) a.UI.toast("⚠ O cronograma de " + Q + " obra(s) foi editado em 2 aparelhos ao mesmo tempo — valeu a versão gravada por último, e a do outro aparelho NÃO foi guardada (o plano de execução da obra é um registro só). Abra o cronograma dessas obras e confira o plano.", "erro");
} catch (S) {}
}
if (I + K >= J && J > 0) return false;
if (K > 0) {
try {
if (a.UI && a.UI.toast) a.UI.toast("☁ " + K + " de " + J + " partes ainda estão subindo para a nuvem (a conexão está lenta). O trabalho está salvo neste aparelho; a confirmação chega sozinha.", "ok");
} catch (S) {}
}
var R = (H._ilegiveisUltimoSync || []).length;
if (I > 0) {
try {
if (a.UI && a.UI.toast) {
if (I > R) a.UI.toast("☁ Sincronização parcial: " + (I - R) + " de " + J + " partes não subiram" + ((H._naoCarregadasUltimoSync || []).length ? " (" + H._naoCarregadasUltimoSync.length + " ainda carregando do aparelho)" : "") + ". O trabalho está salvo neste aparelho e vai de novo sozinho.", "erro");
if (R) a.UI.toast("☁ " + R + " parte(s) NÃO sincronizam: " + H._ilegiveisUltimoSync.join(", ") + " — o conteúdo delas neste aparelho está ilegível (arquivo corrompido) e foi guardado à parte. Restaure o backup (💾); depois disso a nuvem volta a sincronizar essa parte.", "erro", 16000);
}
} catch (S) {}
}
return true;
});
},
escutar: function (G, H) {
if (E(G)) return;
this._empresaUlt = G;
var I = this;
if (!this.ligado) return;
if (this.bloqueioDeDono) return;
if (this._escutando === G && this._un.length) return;
if (this._un.length) {
this._un.forEach(function (O) { try { O(); } catch (P) {} });
this._un = [];
}
this._escutando = G;
this._cancelarFilaSnap();
var J = this._gerEscuta, K = this.uid;
var L = function () { return J === I._gerEscuta && K === I.uid && I._escutando === G; };
var M = function (O, P) {
if (C(G, O) || D(G, O)) return;
I._aplicandoDaNuvem = true;
try { Store.adapter.gravar(G, O, P); }
finally { I._aplicandoDaNuvem = false; }
I._marcarSync(G, O, P);
};
var N = function (O) {
return I._doc("_lapides").get().then(function (P) { return I._valorDoSnap("_lapides", P); }).then(function (P) {
if (P.existe) M("_lapides", I._merge(Store.adapter.ler(G, "_lapides", []), P.v, "_lapides", G));
}).catch(function () {}).then(O);
};
b.forEach(function (O) {
var P = I._doc(O).onSnapshot(function (Q) {
if (!Q.exists) return;
if (Q.metadata && Q.metadata.hasPendingWrites) return;
if (i[O] && !(Q.metadata && Q.metadata.fromCache)) I._v2Ok(O, true);
var R = (I._seqSnap[O] = (I._seqSnap[O] || 0) + 1);
I._naFilaSnap(function () {
if (R !== I._seqSnap[O] || !L()) return null;
return I._valorDoSnap(O, Q).then(function (S) {
if (R !== I._seqSnap[O] || !S.existe) return;
var T = B(O, S.v);
var U = function () {
if (!L()) return;
var V = h(G, O);
if (C(G, O)) return;
if (D(G, O)) return;
var W = I._merge(V, T, O, G);
var X = "", Y = "";
try { X = JSON.stringify(V); Y = JSON.stringify(W); } catch (_) { X = "x"; Y = "y"; }
var Z = function () {
var _ = W; try { _ = A(O, W); } catch ($) {}
if (I._nuvemSemMinhasPartes(O, S, _, Y.length)) { delete I._ultimoEnviado[G + "|" + O]; I.push(G, O); }
};
if (X === Y) { Z(); return; }
M(O, W);
if (typeof H === "function") H(O);
Z();
};
if (O === "_lapides") U(); else return N(U);
})["catch"](function (S) { I._registrarFalha(O, S); });
});
}, function (Q) {
I._registrarFalha(O, Q);
});
I._un.push(P);
});
},
_falhas: [],
_registrarFalha: function (G, H, I) {
if (H && H.code === "conta-trocou") { try { console.warn("[nuvem] " + G + ": conta-trocou"); } catch (L) {} return null; }
var J = (H && (H.code || H.message)) || "erro";
var K = { entidade: G, codigo: String(J), msg: String((H && H.message) || "") };
if (typeof I === "number" && isFinite(I)) K.tam = I;
this._falhas.push(K);
if (this._falhas.length > 40) this._falhas.shift();
try { console.warn("[nuvem] " + G + ": " + J); } catch (L) {}
return K;
},
_tirarFalha: function (G) {
var H = this._falhas || [];
for (var I = H.length - 1; I >= 0; I--) if (H[I] === G) { H.splice(I, 1); return true; }
return false;
},
estado: function () {
var G = this._falhas || [];
var H = G.some(function (N) { return /resource-exhausted|RESOURCE_EXHAUSTED|quota/i.test(N.codigo); });
var I = G.some(function (N) { return /permission-denied/i.test(N.codigo); });
function J(N) {
var O = N.codigo + " " + (N.msg || "");
return /invalid-argument/i.test(O) && !/too large|exceeds the maximum|maximum size/i.test(O) &&
typeof N.tam === "number" && N.tam < 900 * 1024;
}
var K = G.some(J);
var L = G.some(function (N) { return !J(N) && /invalid-argument|too large|exceeds the maximum|maximum size/i.test(N.codigo + " " + (N.msg || "")); });
var M = this.bloqueioDeDono || null;
return {
ligado: !!this.ligado,
autenticado: !!(this.auth && this.auth.currentUser),
escutando: !!(this._un && this._un.length),
falhas: G.length,
cotaEstourada: H,
semPermissao: I,
listaGrandeDemais: L,
formatoRecusado: K,
bloqueadoOutraEmpresa: !!M,
dadoLocalIlegivel: (this._ilegiveisUltimoSync || []).slice(),
dadoLocalNaoCarregado: (this._naoCarregadasUltimoSync || []).slice(),
donoDoBalde: M ? (M.dono && (M.dono.empresa || "")) : "",
ok: !!this.ligado && !M && !!(this._un && this._un.length) && !H && !I && !L && !K
};
},
_aplicandoDaNuvem: false,
_patch: function () {
if (this._patched) return; this._patched = true;
var G = this, H = Store.adapter.gravar.bind(Store.adapter);
Store.adapter.gravar = function (I, J, K) {
var L = H(I, J, K);
if (L && G.ligado && !G._aplicandoDaNuvem && b.indexOf(J) >= 0) G.push(I, J);
return L;
};
},
_ultimoEnviado: {},
_avisouTamanho: {},
push: function (G, H) {
if (this.bloqueioDeDono) return;
if (E(G)) return Promise.resolve(false);
this._empresaUlt = G;
var I = this;
var J = function () {
var L = G + "|" + H, M = "", N = false;
try {
if (i[H] && !I._v2Pronto(H)) return;
var O = h(G, H);
if (C(G, H)) return;
if (D(G, H)) return;
var P = A(H, O);
try { M = JSON.stringify(P); } catch (Q) { M = ""; }
if (M && I._ultimoEnviado[L] === M) return;
I._avisarTamanho(H, M);
I._ultimoEnviado[L] = M; N = true;
I._escreverEnt(H, P, M.length).then(function () {
I._marcarSync(G, H, O);
}).catch(function (Q) {
delete I._ultimoEnviado[L];
I._registrarFalha(H, Q, M.length);
});
} catch (Q) {
if (N) delete I._ultimoEnviado[L];
try { I._registrarFalha(H, Q, M.length); } catch (R) {}
}
};
var K = function () { if (I.bloqueioDeDono) return; J(); };
if (H === "_lapides") { clearTimeout(this._push[H]); this._push[H] = setTimeout(K, 150); return; }
clearTimeout(this._push[H]);
this._push[H] = setTimeout(K, 900);
},
_avisarTamanho: function (G, H) {
var I = this;
try {
var J = "orcapro:nuvem:grande:" + G;
var K = a.CONFIG || null;
var L = (K && (K.versao || (K.app && K.app.versao))) || "?";
var M = I._avisouTamanho[G];
if (!M) {
try { M = a.localStorage.getItem(J) === L; } catch (P) {}
}
var N = !!(I.db && typeof I.db.batch === "function") && I.TETO_LOTE > 0;
var O = N ? Math.round(I.TETO_LOTE * 0.8) : 900 * 1024;
if (H.length > O && !M && !(N && i[G])) {
I._avisouTamanho[G] = 1;
try { a.localStorage.setItem(J, L); } catch (P) {}
try {
if (a.UI && a.UI.toast) a.UI.toast(
"⚠ A lista \"" + G + "\" já tem " + Math.round(H.length / 1024)
+ (N
? " KB e está perto do limite da nuvem (" + Math.round(I.TETO_LOTE / 1048576) + " MB por lista, mesmo dividida em partes)."
: " KB e está perto do limite de 1 MB por lista da nuvem.")
+ " Perto disso ela PARA de sincronizar, sem aviso."
+ " Faça backup e fale com o suporte antes que isso aconteça.", "erro");
} catch (P) {}
try { console.warn("[nuvem] entidade grande:", G, Math.round(H.length / 1024) + " KB"); } catch (P) {}
}
} catch (P) {}
},
CHAVE_DESLIGADA: "orcapro:nuvem:desligada",
desligadaPeloUsuario: function () {
try { return localStorage.getItem(this.CHAVE_DESLIGADA) === "1"; } catch (G) { return false; }
},
marcarDesligada: function (G) {
try {
if (G) localStorage.setItem(this.CHAVE_DESLIGADA, "1");
else localStorage.removeItem(this.CHAVE_DESLIGADA);
} catch (H) {}
},
sair: function (G) {
this._un.forEach(function (H) { try { H(); } catch (I) {} });
this._un = []; this._escutando = null; this.ligado = false; this.uid = null; this._cancelarFilaSnap();
if (G) this.marcarDesligada(true);
if (this.auth) this.auth.signOut().catch(function () {});
}
};
a.Nuvem = F;
})(window);
