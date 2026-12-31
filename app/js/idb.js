/*RA:f49a1cfaa03869d595ad9abe089ac37e:918476ea76bf2945577e0c36b552980c*/
(function (a) {
"use strict";
var b = "orcapro-idb", c = "kv", d = 1, e = null;
function f() {
if (e) return e;
e = new Promise(function (k, l) {
try {
if (!a.indexedDB) { l(new Error("IndexedDB indisponível")); return; }
var m = a.indexedDB.open(b, d);
m.onupgradeneeded = function () { var n = m.result; if (!n.objectStoreNames.contains(c)) n.createObjectStore(c); };
m.onsuccess = function () { k(m.result); };
m.onerror = function () { l(m.error || new Error("open falhou")); };
} catch (n) { l(n); }
});
e["catch"](function () { e = null; });
return e;
}
function g(k) { return f().then(function (l) { return l.transaction(c, k).objectStore(c); }); }
function h(k) { return new Promise(function (l, m) { k.onsuccess = function () { l(k.result); }; k.onerror = function () { m(k.error); }; }); }
function i(k) {
return f().then(function (l) {
return new Promise(function (m, n) {
var o, p;
try { o = l.transaction(c, "readwrite"); p = k(o.objectStore(c)); }
catch (q) { n(q); return; }
o.oncomplete = function () { m(p && p.result); };
o.onerror = function () { n(o.error || new Error("tx falhou")); };
o.onabort = function () { n(o.error || new Error("tx abortada")); };
});
});
}
var j = {
disponivel: function () { return !!a.indexedDB; },
pronto: function () {
if (!a.indexedDB) return Promise.resolve(false);
return f().then(function () { return true; }, function () { return false; });
},
get: function (k) { return g("readonly").then(function (l) { return h(l.get(k)); }); },
set: function (k, l) { return i(function (m) { return m.put(l, k); }); },
del: function (k) { return i(function (l) { return l.delete(k); }); },
chaves: function (k) {
var l = String(k == null ? "" : k);
return g("readonly").then(function (m) {
if (!m.getAllKeys) return [];
return h(m.getAllKeys()).then(function (n) {
return (n || []).map(String).filter(function (o) { return !l || o.indexOf(l) === 0; });
});
});
},
espaco: function () {
try {
var k = a.navigator && a.navigator.storage;
if (!k || !k.estimate) return Promise.resolve(null);
return k.estimate().then(function (l) {
if (!l || typeof l.quota !== "number") return null;
return { cota: l.quota, usado: l.usage || 0, livre: Math.max(0, l.quota - (l.usage || 0)) };
}, function () { return null; });
} catch (l) { return Promise.resolve(null); }
}
};
a.Idb = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : this);
