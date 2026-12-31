/*RA:127cf43eb15d8cbe18bebbb75ade0f91:05b9ac7ceff9d0c8b3b12a9e210bbbc9*/
(function (a) {
"use strict";
var b = {};
var c = "orcapro:foto:";
var d = "orcapro:fotos:fila";
var e = 3000;
var f = 1600;
var g = 0.72;
function h() {
try {
return (typeof CONFIG !== "undefined" && CONFIG.licencaServer)
? String(CONFIG.licencaServer).replace(/\/$/, "") : "";
} catch (H) { return ""; }
}
function i() {
try { return (typeof Licenca !== "undefined" && Licenca.chave) ? Licenca.chave() : ""; } catch (H) { return ""; }
}
b.parada = function () {
try { return !!(typeof Nuvem !== "undefined" && Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario()); } catch (H) { return false; }
};
function j() {
return "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function k() {
try { return JSON.parse(localStorage.getItem(d) || "[]") || []; } catch (H) { return []; }
}
function l(H) {
try { localStorage.setItem(d, JSON.stringify(H.slice(0, e))); } catch (I) {}
}
b.reduzir = function (H, I, J) {
try {
var K = (J && J.larguraMax > 0) ? J.larguraMax : f;
var L = (J && J.qualidade > 0) ? J.qualidade : g;
var M = new Image();
M.onload = function () {
try {
var N = M.width, O = M.height;
if (N <= K && /^data:image\/jpe?g[;,]/i.test(String(H))) {
I(H, N, O); return;
}
if (N > K) { O = Math.round(O * (K / N)); N = K; }
var P = document.createElement("canvas");
P.width = N; P.height = O;
P.getContext("2d").drawImage(M, 0, 0, N, O);
I(P.toDataURL("image/jpeg", L), N, O);
} catch (Q) { I(H, 0, 0); }
};
M.onerror = function () { I(H, 0, 0); };
M.src = H;
} catch (N) { I(H, 0, 0); }
};
function m(H) {
var I = String(H || "").indexOf(",");
if (I < 0) return 0;
return Math.round((H.length - I - 1) * 0.75);
}
b.guardar = function (H, I, J) {
return new Promise(function (K) {
b.reduzir(H, function (L, M, N) {
var O = { id: j(), leg: String(I || ""), bytes: m(L), remoto: "", w: M, h: N };
var P = (typeof Idb !== "undefined" && Idb.disponivel())
? Idb.set(c + O.id, L)
: Promise.reject(new Error("sem IndexedDB"));
P.then(function () {
var Q = k(); Q.push(O.id); l(Q);
b.andarFila();
K(O);
}).catch(function () {
if (!b._avisouSemIDB) {
b._avisouSemIDB = true;
try {
if (a.UI && UI.toast) {
UI.toast("Este navegador não consegue guardar as fotos separadamente (janela anônima?). Elas vão para dentro do diário, pesam muito mais e podem travar a sincronização. Prefira uma janela normal.", "erro");
}
} catch (Q) {}
}
K({ id: "", leg: String(I || ""), bytes: m(L), remoto: "", d: L, semIDB: true });
});
}, J);
});
};
b.dataURI = function (H) {
if (!H) return Promise.resolve("");
if (H.d) return Promise.resolve(H.d);
if (!H.id && !H.remoto) return Promise.resolve("");
var I = (H.id && typeof Idb !== "undefined" && Idb.disponivel())
? Idb.get(c + H.id) : Promise.resolve(null);
return I.then(function (J) {
if (J) return J;
if (!H.remoto || !H.tenant) return "";
return b.baixar(H);
}).catch(function () { return H.remoto ? b.baixar(H) : ""; });
};
b.url = function (H) {
if (!H || !H.remoto || !H.tenant) return "";
return h() + "/api/foto/" + encodeURIComponent(H.tenant) + "/" + encodeURIComponent(H.remoto);
};
var n = {};
b.baixar = function (H) {
var I = b.url(H);
if (!I) return Promise.resolve("");
if (n[I]) return n[I];
var J = o(H, I);
n[I] = J;
var K = function () { delete n[I]; };
J.then(K, K);
return J;
};
function o(H, I) {
return fetch(I, { headers: { "x-licenca": i() } }).then(function (J) {
if (!J.ok) return "";
return J.blob().then(function (K) {
return new Promise(function (L) {
var M = new FileReader();
M.onload = function () {
try { if (typeof Idb !== "undefined" && Idb.disponivel() && H.id) Idb.set(c + H.id, M.result); } catch (N) {}
L(M.result);
};
M.onerror = function () { L(""); };
M.readAsDataURL(K);
});
});
}).catch(function () { return ""; });
};
b._subindo = false;
var p = "orcapro:fotos:trava";
var q = 90000;
var r = 60000;
var s = Math.random().toString(36).slice(2) + Date.now().toString(36);
function t() {
try {
var H = JSON.parse(localStorage.getItem(p) || "null");
if (H && H.ate > Date.now() && H.dono !== s) return false;
localStorage.setItem(p, JSON.stringify({ dono: s, ate: Date.now() + q }));
var I = JSON.parse(localStorage.getItem(p) || "null");
return !!(I && I.dono === s);
} catch (J) { return true; }
}
function u() {
try {
var H = JSON.parse(localStorage.getItem(p) || "null");
if (!H || H.dono === s) localStorage.removeItem(p);
} catch (I) {}
}
b.andarFila = function (H) {
var I = this;
if (this._subindo) return;
var J = k();
if (!J.length) { if (H) H(0); return; }
if (!i() || !h()) { if (H) H(J.length); return; }
if (b.parada()) { if (H) H(J.length); return; }
if (a.navigator && a.navigator.onLine === false) { if (H) H(J.length); return; }
if (!t()) { if (H) H(J.length); return; }
this._subindo = true;
var K = J[0];
this._subindoId = K;
var L = false;
var M = null;
var N = function (P) {
if (L) return;
L = true;
I._cortar = null;
if (M) { clearTimeout(M); M = null; }
var Q = k();
if (P) { var R = Q.indexOf(K); if (R > -1) Q.splice(R, 1); l(Q); }
else {
var S = Q.indexOf(K);
if (S > -1 && Q.length > 1) { Q.splice(S, 1); Q.push(K); l(Q); }
}
I._subindo = false; I._subindoId = "";
if (I._descartar === K) I._descartar = "";
u();
if (!Q.length) { I._falhas = 0; if (H) H(0); return; }
if (P) { I._falhas = 0; setTimeout(function () { I.andarFila(H); }, 120); return; }
I._falhas = (I._falhas || 0) + 1;
if (I._falhas <= 6) setTimeout(function () { I.andarFila(H); }, Math.min(60000, 5000 * I._falhas));
else if (H) H(Q.length);
};
var O = (typeof Idb !== "undefined" && Idb.disponivel()) ? Idb.get(c + K) : Promise.resolve(null);
O.then(function (P) {
if (!P) { N(true); return; }
if (L || b.parada()) { N(false); return; }
var Q = {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": i() },
body: JSON.stringify({ foto: P })
};
var R = null;
try { if (typeof AbortController !== "undefined") { R = new AbortController(); Q.signal = R.signal; } } catch (S) {}
I._cortar = function () {
try { if (R) R.abort(); } catch (S) {}
N(false);
};
M = setTimeout(I._cortar, r);
return fetch(h() + "/api/foto", Q)
.then(function (S) { return S.json().then(function (T) { return { ok: S.ok, j: T, status: S.status }; }); })
.then(function (S) {
if (S.ok && S.j && S.j.id) {
if (I._descartar === K) { N(true); return b.apagar([{ remoto: S.j.id }]); }
b.lembrarRemoto(K, S.j.id, S.j.tenant);
try { if (typeof b.aoSubir === "function") b.aoSubir(K, S.j.id, S.j.tenant); } catch (T) {}
N(true);
} else if (S.status === 507 || S.status === 403 || S.status === 401) {
try { if (a.UI && UI.toast) UI.toast("☁ " + ((S.j && S.j.erro) || "Não consegui enviar a foto."), "erro"); } catch (T) {}
N(true);
} else {
N(false);
}
});
}).catch(function () { N(false); });
};
b.pararEnvio = function () { if (this._cortar) this._cortar(); };
b.religar = function () { this._falhas = 0; this._falhasDel = 0; this.andarFila(); this.andarApagar(); };
b.iniciar = function () {
if (this._iniciado) return;
this._iniciado = true;
try {
if (a.addEventListener) {
a.addEventListener("online", function () { b.andarFila(); setTimeout(function () { b._falhasDel = 0; b.andarApagar(); }, 15000); });
}
} catch (H) {}
setTimeout(function () { b.andarFila(); }, 4000);
setTimeout(function () { b.andarApagar(); }, 30000);
setTimeout(function () { b.migrarAuto(); }, 12000);
};
b.migrarAuto = function (H) {
if (this._migrou) { if (H) H(null); return; }
if (b.parada()) { if (H) H(null); return; }
var I = (typeof Store !== "undefined" && Store.listar && Store.salvar);
var J = (typeof Auth !== "undefined" && Auth.empresaId);
if (!I || !J) { if (H) H(null); return; }
if (typeof Idb === "undefined" || !Idb.disponivel()) { if (H) H(null); return; }
this._migrou = true;
var K;
try { K = Auth.empresaId(); } catch (O) { if (H) H(null); return; }
if (!K) { if (H) H(null); return; }
var L;
try { L = Store.listar(K, "rdo") || []; } catch (O) { if (H) H(null); return; }
var M = b.pesoDoRegistro(L);
if (!M.bytesEmbutidos) { if (H) H({ diarios: 0, fotos: 0 }); return; }
var N = function (O) {
try {
var P = (O && O.id && Store.obter) ? Store.obter(K, "rdo", O.id) : null;
if (P) { P.fotos = O.fotos; O = P; }
Store.salvar(K, "rdo", O);
} catch (Q) {}
};
b.migrarRdos(L, N).then(function (O) {
return new Promise(function (P) {
b.andarFila(function () { P(); });
setTimeout(P, 45000);
}).then(function () {
var P;
try { P = Store.listar(K, "rdo") || []; } catch (R) { P = []; }
var Q = b.enxugarMigrados(P, N);
try {
if (a.UI && UI.toast) {
if (Q.fotos) UI.toast("✓ " + Q.fotos + " foto(s) de diário saíram de dentro do registro — a sincronização volta a caber.", "ok");
else if (O && O.fotos) UI.toast(O.fotos + " foto(s) de diário estão a caminho da nuvem. Elas continuam guardadas no registro até chegarem — deixe o app aberto com internet.", "ok");
}
} catch (R) {}
if (H) H({ diarios: O && O.diarios, fotos: O && O.fotos, enxugadas: Q.fotos });
});
}).catch(function () { if (H) H(null); });
};
b.pendentes = function () { return k().length; };
b.enxugarMigrados = function (H, I) {
var J = 0, K = 0;
(H || []).forEach(function (L) {
if (!L || !L.fotos) return;
var M = false;
var N = w();
L.fotos.forEach(function (O) {
if (!O || !O.d || !O.id) return;
if (!O.remoto) {
var P = N[O.id];
if (P && P.remoto) { O.remoto = P.remoto; O.tenant = P.tenant; }
}
if (O.remoto && O.tenant) { delete O.d; delete O.migrando; M = true; J++; }
});
if (M) { K++; if (typeof I === "function") I(L); }
});
return { diarios: K, fotos: J };
};
var v = "orcapro:fotos:remotos";
function w() {
try { return JSON.parse(localStorage.getItem(v) || "{}") || {}; } catch (H) { return {}; }
}
b.lembrarRemoto = function (H, I, J) {
try {
var K = w();
K[H] = { remoto: I, tenant: J, em: Date.now() };
var L = Object.keys(K);
if (L.length > 400) {
L.sort(function (M, N) { return (K[M].em || 0) - (K[N].em || 0); });
L.slice(0, L.length - 400).forEach(function (M) { delete K[M]; });
}
localStorage.setItem(v, JSON.stringify(K));
} catch (M) {}
};
b.carimbarRemotos = function (H) {
var I = w(), J = 0;
(H || []).forEach(function (K) {
if (!K || !K.id || K.remoto) return;
var L = I[K.id];
if (L && L.remoto) { K.remoto = L.remoto; K.tenant = L.tenant; J++; }
});
return J;
};
b.reenviar = function (H) {
if (typeof Idb === "undefined" || !Idb.disponivel()) return Promise.resolve(0);
var I = k();
var J = (H || []).filter(function (K) { return K && I.indexOf(K) < 0; });
return Promise.all(J.map(function (K) {
return Idb.get(c + K).then(function (L) { return L ? K : ""; }).catch(function () { return ""; });
})).then(function (K) {
var L = k(), M = 0;
K.forEach(function (N) { if (N && L.indexOf(N) < 0) { L.push(N); M++; } });
if (M) { l(L); b.andarFila(); }
return M;
});
};
var x = "orcapro:fotos:apagar";
var y = 200;
var z = ["rdo", "tour360", "obras", "bim_vistas", "prop_modelos"];
function A() { try { return JSON.parse(localStorage.getItem(x) || "[]") || []; } catch (H) { return []; } }
function B(H) { try { localStorage.setItem(x, JSON.stringify(H.slice(-e))); } catch (I) {} }
function C() { try { return (typeof Auth !== "undefined" && Auth.empresaId) ? String(Auth.empresaId() || "") : ""; } catch (H) { return ""; } }
function D(H, I) {
var J = {};
try {
if (typeof Store === "undefined" || !I) return null;
for (var K = 0; K < z.length; K++) {
if (Store.naoCarregada && Store.naoCarregada(I, z[K])) return null;
var L = Store.listar(I, z[K]) || [];
if (Store.ilegivel && Store.ilegivel(I, z[K])) return null;
L.forEach(function (M) {
var N = JSON.stringify(M) || "";
H.forEach(function (O) { if (N.indexOf('"' + O + '"') >= 0) J[O] = 1; });
});
}
} catch (M) { return null; }
return J;
}
b.apagar = function (H) {
var I = this, J = w(), K = C(), L = {}, M = A(), N = 0;
[].concat(H || []).forEach(function (O) {
if (!O) return;
if (O.id) { try { if (typeof Idb !== "undefined" && Idb.disponivel()) Idb.del(c + O.id); } catch (S) {} }
var P = k(); var Q = P.indexOf(O.id); if (Q > -1) { P.splice(Q, 1); l(P); }
var R = O.remoto || (J[O.id] && J[O.id].remoto) || "";
if (!R) { if (O.id && I._subindoId === O.id) I._descartar = O.id; return; }
if (L[R]) return;
L[R] = 1; N++;
if (!M.some(function (S) { return S.r === R; })) M.push({ r: R, e: K });
});
if (!N) return Promise.resolve(0);
B(M);
return b.andarApagar(L);
};
b.apagarSemDono = function (H) {
var I = w(), J = [];
function K(N) { return [N.id, N.remoto, I[N.id] && I[N.id].remoto].filter(Boolean); }
var L = [].concat(H || []).filter(Boolean);
L.forEach(function (N) { J = J.concat(K(N)); });
if (!J.length) return Promise.resolve(0);
var M = D(J, C());
if (!M) return Promise.resolve(0);
return b.apagar(L.filter(function (N) { return !K(N).some(function (O) { return M[O]; }); }));
};
b.apagarPendentes = function () { return A().length; };
b.andarApagar = function (H) {
var I = function () { return E(H || {}); };
this._cadeiaDel = (this._cadeiaDel || Promise.resolve()).then(I, I);
return this._cadeiaDel;
};
function E(H) {
var I = C(), J = 0;
function K() { return !i() || !h() || b.parada() || (a.navigator && a.navigator.onLine === false); }
if (K()) return Promise.resolve(0);
var L = A().filter(function (P) { return P && P.r && P.e === I; }).map(function (P) { return P.r; });
var M = L.filter(function (P) { return !H[P]; });
if (M.length) {
var N = D(M, I);
if (N) F(M.filter(function (P) { return N[P]; }));
L = L.filter(function (P) { return H[P] || (N && !N[P]); });
}
function O() {
if (!L.length || K()) return Promise.resolve(J);
var P = L.splice(0, y), Q = null, R = null;
var S = { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": i() }, body: JSON.stringify({ ids: P }) };
try { if (typeof AbortController !== "undefined") { Q = new AbortController(); S.signal = Q.signal; } } catch (T) {}
R = setTimeout(function () { try { if (Q) Q.abort(); } catch (T) {} }, r);
return fetch(h() + "/api/foto/apagar", S).then(function (T) {
return T.json().then(function (U) { return { ok: T.ok && !!(U && U.ok), j: U, status: T.status }; });
}).then(function (T) {
clearTimeout(R);
if (!T.ok) { if (T.status !== 401 && T.status !== 403) G(); return J; }
F(P); J += (T.j.apagadas || 0); b._falhasDel = 0;
return O();
}, function () { clearTimeout(R); G(); return J; });
}
return O();
}
function F(H) {
if (!H.length) return;
var I = {}; H.forEach(function (J) { I[J] = 1; });
B(A().filter(function (J) { return !I[J.r]; }));
}
function G() {
b._falhasDel = (b._falhasDel || 0) + 1;
if (b._falhasDel <= 6) setTimeout(function () { b.andarApagar(); }, Math.min(60000, 5000 * b._falhasDel));
}
b.migrarRdos = function (H, I) {
var J = (H || []).filter(function (N) {
return N && (N.fotos || []).some(function (O) { return O && O.d; });
});
if (!J.length) return Promise.resolve({ diarios: 0, fotos: 0 });
var K = 0;
var L = function (N) {
var O = (N.fotos || []).filter(function (R) { return R && R.d; });
var P = Promise.resolve();
var Q = (N.fotos || []).map(function (R) { return R; });
O.forEach(function (R) {
P = P.then(function () {
return b.guardar(R.d, R.leg || "").then(function (S) {
var T = Q.indexOf(R);
if (T < 0 || S.semIDB) return;
Q[T] = { id: S.id, leg: S.leg, bytes: S.bytes, remoto: "", w: S.w, h: S.h, d: R.d, migrando: true };
K++;
});
});
});
return P.then(function () {
N.fotos = Q;
if (typeof I === "function") I(N);
});
};
var M = Promise.resolve();
J.forEach(function (N) { M = M.then(function () { return L(N); }); });
return M.then(function () { return { diarios: J.length, fotos: K }; });
};
b.pesoDoRegistro = function (H) {
var I = 0;
(H || []).forEach(function (J) {
(J.fotos || []).forEach(function (K) { if (K && K.d) I += K.d.length; });
});
return { bytesEmbutidos: I, perigoso: I > 700 * 1024 };
};
if (typeof window !== "undefined") window.Fotos = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : globalThis);
