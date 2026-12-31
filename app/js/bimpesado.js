/*RA:33ae3b545408b0a49bad996dfc9769a8:b4c1ff91fa318f0e82828d424f382047*/
const a = 'data/render-pesado.json';
const b = 'orcapro:render-pesado:base';
const c = 'orcapro:render-pesado:falhou';
const d = 10 * 60 * 1000;
const e = 20 * 1048576;
const f = 1048576;
function g() { return typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : {}); }
function h(y) { const z = new Uint8Array(y); let A = ''; for (let B = 0; B < z.length; B++) A += (z[B] < 16 ? '0' : '') + z[B].toString(16); return A; }
function i() {
let y = null;
const z = () => y || (y = new Promise((B, C) => {
const D = g().indexedDB.open('orcapro-render-pesado', 1);
D.onupgradeneeded = () => { D.result.createObjectStore('arq', { keyPath: 'k' }); };
D.onsuccess = () => B(D.result);
D.onerror = () => { y = null; C(D.error); };
}));
const A = (B, C) => z().then((D) => new Promise((E, F) => {
const G = D.transaction('arq', B), H = G.objectStore('arq'); let I = null;
C(H, (J) => { I = J; });
G.oncomplete = () => E(I); G.onerror = () => F(G.error); G.onabort = () => F(G.error);
}));
return {
get: (B) => A('readonly', (C, D) => { const E = C.get(B); E.onsuccess = () => D(E.result || null); }),
put: (B) => A('readwrite', (C) => { C.put(B); }),
del: (B) => A('readwrite', (C) => { C.delete(B); }),
todos: () => A('readonly', (B, C) => { const D = B.getAll(); D.onsuccess = () => C(D.result || []); })
};
}
function j() {
const y = g();
return {
fetch: (z, A) => y.fetch(z, A),
loja: y.indexedDB ? i() : null,
online: () => !(y.navigator && y.navigator.onLine === false),
espaco: async () => { try { const z = await y.navigator.storage.estimate(); return Math.max(0, (z.quota || 0) - (z.usage || 0)); } catch (z) { return Infinity; } },
urlDeBlob: (z) => y.URL.createObjectURL(z),
agora: () => Date.now(),
baseApp: () => { try { return new URL('.', y.document.baseURI).href; } catch (z) { return ''; } },
servidor: () => { try { return (y.CONFIG && y.CONFIG.licencaServer) || ''; } catch (z) { return ''; } },
pref: (z) => { try { return y.localStorage.getItem(z); } catch (A) { return null; } },
gravarPref: (z, A) => { try { if (A == null) y.localStorage.removeItem(z); else y.localStorage.setItem(z, A); } catch (B) { } },
sha256: async (z) => { try { return y.crypto && y.crypto.subtle ? h(await y.crypto.subtle.digest('SHA-256', z)) : null; } catch (A) { return null; } },
aviso: x
};
}
let k = null;
function l() { if (!k) k = j(); return k; }
export function _configurar(y) { k = Object.assign(j(), y || {}); m = null; q.clear(); p.clear(); r = 0; s = null; }
let m = null;
export function manifesto() {
if (!m) {
let y = a; try { y = new URL(a, l().baseApp() || undefined).href; } catch (z) { }
m = l().fetch(y, { cache: 'no-cache' }).then((z) => { if (!z.ok) throw new Error(a + ' ' + z.status); return z.json(); });
m.catch(() => { m = null; });
}
return m;
}
export function base(y) {
const z = l().pref(b);
if (z === 'local') return l().baseApp();
if (z && /^https?:\/\//i.test(z)) return z.replace(/\/?$/, '/');
const A = l().servidor(); if (!A) return '';
return A.replace(/\/+$/, '') + ((y && y.caminho) || '/rv/render/v1/');
}
export function urlRemota(y, z) {
const A = y.arquivos[z];
return base(y) + z.split('/').map(encodeURIComponent).join('/') + '?h=' + A[1].slice(0, 12);
}
function n(y, z) { return y + '#' + String(z[1]).slice(0, 16); }
function o(y) { return /\.jpe?g$/i.test(y) ? 'image/jpeg' : /\.png$/i.test(y) ? 'image/png' : 'application/octet-stream'; }
const p = new Map();
const q = new Map();
let r = 0, s = null;
export async function disponiveis(y) {
const z = await manifesto(), A = {}, B = [], C = [];
let D = 0;
for (const E of y) {
const F = z.arquivos && z.arquivos[E];
if (!F) { C.push(E); continue; }
const G = n(E, F);
if (p.has(G)) { A[E] = p.get(G); continue; }
let H = null;
try { H = l().loja ? await l().loja.get(G) : null; } catch (I) { H = null; }
if (H && H.blob && H.bytes === F[0]) {
const I = l().urlDeBlob(H.blob); p.set(G, I); A[E] = I;
if (!(H.usado > l().agora() - 864e5)) { H.usado = l().agora(); try { await l().loja.put(H); } catch (J) { } }
} else { B.push(E); D += F[0]; }
}
return { urls:A, faltam:B, bytesFaltam:D, desconhecidos:C };
}
function t() {
if (l().agora() < r) return true;
const y = Number(l().pref(c)) || 0;
if (y && l().agora() < y) { r = y; return true; }
return false;
}
function u() { r = l().agora() + d; l().gravarPref(c, String(r)); }
async function v(y, z, A, B) {
let C;
try { C = await l().fetch(urlRemota(y, z)); } catch (G) { const H = new Error('sem resposta do servidor (' + (G && G.message || G) + ')'); H.rede = true; throw H; }
if (!C.ok) { const G = new Error('HTTP ' + C.status); G.rede = C.status === 404 || C.status >= 500; throw G; }
const D = await C.arrayBuffer();
if (D.byteLength !== A[0]) throw new Error('tamanho diferente (' + D.byteLength + ' ≠ ' + A[0] + ')');
const E = await l().sha256(D);
if (E && E !== A[1]) throw new Error('sha256 diferente do manifesto');
const F = new Blob([D], { type: o(z) });
if (l().loja) await l().loja.put({ k:B, rel:z, blob:F, bytes: A[0], usado: l().agora() });
p.set(B, l().urlDeBlob(F));
}
export async function aparar(y) {
const z = l().loja; if (!z) return { tirados: 0, bytes: 0 };
y = y || await manifesto();
const A = (y.tetoCacheMB || 400) * f, B = {};
Object.keys(y.arquivos || {}).forEach((G) => { B[n(G, y.arquivos[G])] = 1; });
let C = [];
try { C = await z.todos(); } catch (G) { return { tirados: 0, bytes: 0 }; }
let D = 0, E = 0;
const F = [];
for (const G of C) { if (!B[G.k]) { try { await z.del(G.k); D++; } catch (H) { } } else { F.push(G); E += G.bytes || 0; } }
F.sort((G, H) => (G.usado || 0) - (H.usado || 0));
while (E > A && F.length) { const G = F.shift(); try { await z.del(G.k); D++; E -= G.bytes || 0; p.delete(G.k); } catch (H) { break; } }
return { tirados:D, bytes: E };
}
export async function baixar(y, z) {
z = z || {};
let A;
try { A = await manifesto(); } catch (O) { return { ok: false, motivo: 'manifesto: ' + (O && O.message || O), falhas: [], urls: {} }; }
const B = await disponiveis(y);
if (!B.faltam.length) return { ok: true, baixados: 0, falhas: [], urls: B.urls };
const C = B.faltam.filter((O) => q.has(n(O, A.arquivos[O])));
const D = B.faltam.filter((O) => C.indexOf(O) < 0);
const E = (O) => Object.assign({ ok: false, baixados: 0, falhas: [], urls: B.urls, faltam: B.faltam, bytesFaltam: B.bytesFaltam }, O);
if (D.length) {
if (!l().online()) return (s = E({ offline: true, motivo: 'sem rede' }));
if (t()) return (s = E({ offline: true, motivo: 'o servidor não respondeu há pouco' }));
if (!base(A)) return (s = E({ motivo: 'sem servidor configurado' }));
const O = D.reduce((R, S) => R + A.arquivos[S][0], 0);
const P = (A.tetoCacheMB || 400) * f;
if (O > P) return (s = E({ semEspaco: true, motivo: 'maior que o teto do armazenamento' }));
let Q = Infinity; try { Q = await l().espaco(); } catch (R) { }
if (Q < O + e) return (s = E({ semEspaco: true, motivo: 'pouco espaço no aparelho (' + Math.round(Q / f) + ' MB livres)' }));
}
const F = [], G = D.reduce((O, P) => O + A.arquivos[P][0], 0);
let H = 0;
const I = (z.aviso === false || !D.length) ? null : l().aviso(z.rotulo || 'texturas de alta qualidade', G);
const J = D.slice();
let K = false;
const L = async () => {
while (J.length) {
const O = J.shift(), P = A.arquivos[O], Q = n(O, P);
let R = q.get(Q);
if (!R) { R = v(A, O, P, Q); q.set(Q, R); R.then(() => q.delete(Q), () => q.delete(Q)); }
try { await R; } catch (S) {
F.push({ rel:O, erro: String(S && S.message || S) });
if (S && S.rede) { u(); J.length = 0; K = true; }
}
H += P[0];
if (I) I.progresso(H / (G || 1));
if (typeof z.aoProgresso === 'function') { try { z.aoProgresso({ feitos:H, total:G }); } catch (S) { } }
}
};
const M = J.splice(1);
await L();
if (!K) J.push.apply(J, M);
await Promise.all([L(), L()]);
for (const O of C) { try { await q.get(n(O, A.arquivos[O])); } catch (P) { F.push({ rel:O, erro: String(P && P.message || P) }); } }
if (I) I.fim(F.length ? 'erro' : 'ok');
if (!F.length) { try { await aparar(A); } catch (O) { } }
const N = await disponiveis(y);
s = { ok: !N.faltam.length, baixados: B.faltam.length - N.faltam.length, falhas:F, urls: N.urls, faltam: N.faltam, mb: Math.round(G / f) };
return s;
}
export function estado() { return { emCurso: q.size, falhouAte: r, ultimo: s ? { ok: s.ok, baixados: s.baixados, offline: !!s.offline, semEspaco: !!s.semEspaco, motivo: s.motivo || null, falhas: (s.falhas || []).length } : null }; }
const w = { el: null, jobs: [], t: 0 };
function x(y, z) {
const A = g().document; if (!A || !A.body) return { progresso() {}, fim() {} };
const B = { rotulo:y, total:z, frac: 0 };
w.jobs.push(B); clearTimeout(w.t);
if (!w.el || !w.el.isConnected) {
const D = w.el = A.createElement('div');
D.setAttribute('data-pesado', 'aviso'); D.setAttribute('role', 'status'); D.setAttribute('aria-live', 'polite');
D.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:9600;max-width:320px;background:rgba(10,12,16,.82);color:#e9edf3;font:12px/1.35 system-ui,sans-serif;border-radius:8px;padding:7px 11px 8px;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.35);transition:opacity .4s';
D.innerHTML = '<div data-pesado="txt"></div><div style="height:3px;background:rgba(255,255,255,.18);border-radius:2px;margin-top:5px;overflow:hidden"><div data-pesado="barra" style="height:100%;width:0;background:#5aa9ff;transition:width .3s"></div></div>';
A.body.appendChild(D);
}
w.el.style.opacity = '1';
const C = () => {
const D = w.el; if (!D) return;
const E = w.jobs, F = E.reduce((J, K) => J + K.total, 0), G = E.reduce((J, K) => J + K.total * K.frac, 0);
const H = E.map((J) => J.rotulo).filter((J, K, L) => L.indexOf(J) === K).join(' e ');
const I = F ? Math.min(100, Math.round(100 * G / F)) : 0;
D.querySelector('[data-pesado="txt"]').textContent = 'Baixando ' + H + ' (' + Math.max(1, Math.round(F / f)) + ' MB) · ' + I + '%';
D.querySelector('[data-pesado="barra"]').style.width = I + '%';
};
C();
return {
progresso(D) { B.frac = Math.max(0, Math.min(1, D)); C(); },
fim(D) {
w.jobs = w.jobs.filter((F) => F !== B);
if (w.jobs.length) { C(); return; }
const E = w.el; if (!E) return;
E.querySelector('[data-pesado="txt"]').textContent = D === 'ok' ? 'Alta qualidade pronta (guardada neste aparelho)' : 'Sem conexão com o servidor: seguindo com a qualidade comum';
E.querySelector('[data-pesado="barra"]').style.width = D === 'ok' ? '100%' : '0';
w.t = setTimeout(() => { E.style.opacity = '0'; w.t = setTimeout(() => { if (!w.jobs.length && E.parentNode) { E.parentNode.removeChild(E); if (w.el === E) w.el = null; } }, 450); }, D === 'ok' ? 2500 : 4500);
}
};
}
