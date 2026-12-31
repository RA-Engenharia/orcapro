/*RA:3c2d3305a99cbb03972fb1a0b43025bb:34211d1dd4cf43a2b14028297131aec7*/
(function (a) {
"use strict";
var b = "orcapro";
function c(bb, cb) {
return b + ":" + (bb || "default") + ":" + cb;
}
var d = ":corrompido:";
var e = { prefs: 1, conta: 1, _syncmarcas: 1 };
var f = {};
var g = {};
var h = {};
var i = 0, j = { bim_edicoes: 1, bim_vistas: 1, bim_familias: 1, _syncmarcas: 1, _lapides: 1 };
var k = {};
function l(bb) { return bb == null || (bb.length <= 64 && /^\s*(undefined)?\s*$/.test(bb)); }
function m(bb, cb) {
var db = JSON.parse(bb);
if (cb === "lista" && db !== null && !Array.isArray(db)) throw new Error("o conteúdo não é uma lista (" + typeof db + ")");
return db;
}
function n(bb, cb) {
var db = bb + d;
try {
for (var eb = 0; eb < localStorage.length; eb++) {
var fb = localStorage.key(eb);
if (!fb || fb.indexOf(db) !== 0) continue;
var gb = localStorage.getItem(fb);
if (gb != null && gb.length === cb.length && gb === cb) return fb;
}
} catch (hb) {}
return null;
}
function o(bb, cb) {
var db = n(bb, cb);
if (db) return { chave: db, ok: true };
var eb = bb + d + new Date().toISOString().replace(/[:.]/g, "-"), fb = eb, gb = 2;
try {
while (localStorage.getItem(fb) != null && gb < 50) fb = eb + "-" + (gb++);
localStorage.setItem(fb, cb);
if (localStorage.getItem(fb) === cb) return { chave: fb, ok: true };
try { localStorage.removeItem(fb); } catch (hb) {}
return { chave: null, ok: false, erro: "a cópia gravada não confere com o original" };
} catch (hb) {
return { chave: null, ok: false, erro: String((hb && (hb.name || hb.message)) || hb) };
}
}
function p(bb) {
var cb = bb ? String(bb).lastIndexOf(d) : -1;
if (cb < 0) return "";
var db = /^(\d{4}-\d{2}-\d{2})T(\d{2})-(\d{2})-(\d{2})-(\d{3})Z/.exec(String(bb).slice(cb + d.length));
return db ? db[1] + "T" + db[2] + ":" + db[3] + ":" + db[4] + "." + db[5] + "Z" : "";
}
function q(bb, cb, db, eb, fb) {
var gb = f[db], hb = Date.now();
if (gb && gb.raw === eb && (gb.copiaOk || hb - gb.tentouEm < 30000)) return gb;
var ib = o(db, eb);
gb = {
empresaId: String(bb || "default"), entidade: String(cb), chave: db, raw: eb, bytes: eb.length,
quarentena: ib.chave || "", copiaOk: !!ib.ok, erroCopia: ib.erro || "",
em: (gb && gb.raw === eb && gb.em) || new Date().toISOString(), tentouEm: hb,
erro: String((fb && fb.message) || fb || "")
};
gb.desde = p(gb.quarentena) || gb.em;
gb.bloqueia = !(e[cb] && gb.copiaOk);
f[db] = gb;
try {
console.error("[store] \"" + cb + "\" ILEGÍVEL no disco (" + eb.length + " caracteres): " + gb.erro +
" — cópia " + (gb.copiaOk ? "em " + gb.quarentena : "NÃO gravada (" + gb.erroCopia + ")") +
"; gravações " + (gb.bloqueia ? "RECUSADAS" : "liberadas (objeto único)") + " até a leitura voltar a abrir.");
} catch (jb) {}
return gb;
}
function r(bb) {
return { entidade: bb.entidade, empresaId: bb.empresaId, bytes: bb.bytes, quarentena: bb.quarentena,
copiaOk: bb.copiaOk, bloqueia: bb.bloqueia, em: bb.em, desde: bb.desde, erro: bb.erro };
}
function s(bb) {
var cb = Date.now();
if (g[bb.chave] && cb - g[bb.chave] < 20000) return;
g[bb.chave] = cb;
try {
if (a.UI && a.UI.toast) {
var db = true;
try { db = !(a.Auth && a.Auth.ehAdmin && !a.Auth.ehAdmin()); } catch (fb) { db = true; }
var eb = a.Store.recadoIlegivel(r(bb), { recusou: true, admin: db });
a.UI.toast(eb, "erro", Math.max(8000, Math.min(20000, eb.length * 65)));
}
} catch (fb) {}
}
var t = { orcamentos: "lista", crono_obra: "lista", crono_selo: "lista", crono_alt: "lista", centrocusto: "lista", cc_regras: "lista", cc_aprop: "lista",
obra_docs: "lista", doc_assinantes: "lista",
bim_ativos: "lista", bim_manutencoes: "lista" };
var u = (function () {
var bb = {};
["orcamentos", "obras", "clientes", "contratos", "medicoes", "aditivos", "financeiro", "compras", "estoque", "rdo",
"colaboradores", "frota", "requisicoes", "epi", "faltas", "templates", "documentos", "pesos_bloco", "epi_catalogo",
"fiscal", "patrimonio", "estoque_mov", "prop_modelos", "producao_med", "producao_preco", "composicoes_proprias",
"bim_niveis", "tour360", "bim_modelos", "bim_conjuntos", "bim_vistas", "bim_familias", "bim_estrut", "bim_sondagens",
"bim_pranchas", "bim_cenas", "obra_docs", "bim_ativos", "bim_manutencoes", "doc_assinantes", "bim_pesos_esp", "bim_icamento", "bim_materiais", "bim_clash_testes",
"bim_clash_resultados", "bim_orc_vinculos", "bim_tarefas", "bim_4d_aparencias", "atividades", "horas_extras", "batidas",
"fornecedores", "familias", "centrocusto", "cc_regras", "cc_aprop", "cotacoes", "lp_tarefas", "tarefas", "bim_edicoes",
"crono_obra", "crono_selo", "folha", "fs_lancamentos", "fs_pagamentos", "ponto", "frota_mov", "carp_param",
"carp_madeiras", "carp_mo", "carp_propostas", "carp_parceiros", "marm_precos", "marm_propostas", "remun_param", "remun_apur", "portal_padrao",
"pp_config", "pp_lanc", "pp_oc", "pp_fech", "cplpro_processos", "cplpro_papeis", "cplpro_modelos", "cplpro_orgao",
"precosinsumos", "perfil_impl", "crono_alt", "mor_memoria", "metal_fab_param", "metal_prod", "_lapides", "_syncmarcas"].forEach(function (cb) { bb[cb] = 1; });
return bb;
})();
var v = "orcapro-dados", w = 1, x = "ent", y = "ver";
var z = "_idb";
var A = ":sobra:";
var B = "orcapro:dados:so-local";
var C = "orcapro:dados:ping";
var D = 15000;
var E = /^orcapro:([^:]+):([a-z0-9_]+)$/;
function F(bb, cb) { return Object.prototype.hasOwnProperty.call(bb, cb); }
function G(bb, cb) { var db = String(bb); while (db.length < cb) db = "0" + db; return db; }
var H = {
db: null,
ok: null,
completo: false,
promessa: null,
esp: {},
carregada: {},
casa: {},
casaLida: {},
fila: {},
pendentes: {},
trancadas: {},
avisoTrancada: 0, falhaAvisada: {}, retentar: {},
sobraEmCurso: {}, sobras: [], migradas: [], falhas: [],
tab: (Math.random().toString(36) + "00000000").slice(2, 10),
bc: null, despachando: false, mesclando: false, ouvindo: false, fechadoPorVersao: false
};
function I() {
try { if (a.CONFIG && a.CONFIG.dadosIdb === false) return false; } catch (bb) {}
try { if (localStorage.getItem(B) === "1") return false; } catch (bb) {}
return true;
}
function J(bb, cb) {
return F(u, cb) && String(bb || "default").indexOf("prev:") !== 0;
}
function K(bb, cb) {
var db = String(bb || "default"), eb = H.casa[db] || (H.casa[db] = {});
if (cb || !H.casaLida[db]) {
H.casaLida[db] = 1;
try {
var fb = localStorage.getItem(c(db, z)), gb = fb ? JSON.parse(fb) : null;
if (gb && typeof gb === "object") for (var hb in gb) if (F(gb, hb) && gb[hb] && !eb[hb]) eb[hb] = String(gb[hb]);
} catch (ib) {}
}
return eb;
}
function L(bb, cb) {
var db = String(bb || "default"), eb = K(db, true);
if (!eb[cb]) eb[cb] = new Date().toISOString();
try { localStorage.setItem(c(db, z), JSON.stringify(eb)); return true; }
catch (fb) { return false; }
}
function M(bb, cb, db, eb) {
if (!J(bb, cb)) return "ls";
var fb = K(bb, !!eb);
if (fb[cb]) {
if (H.ok === false) return "trancada";
return (H.carregada[db] || (H.completo && H.ok === true)) ? "idb" : "trancada";
}
if (eb && H.completo && H.ok === true && H.db && I()) {
var gb = true;
try { gb = localStorage.getItem(db) != null; } catch (hb) { gb = true; }
if (!gb) return "nova";
}
return "ls";
}
function N(bb, cb, db) {
var eb = M(bb, cb, db, false);
if (eb === "trancada") throw new Error("os dados deste aparelho ainda não carregaram");
if (eb === "idb") { var fb = H.esp[db]; return fb ? fb.raw : null; }
return localStorage.getItem(db);
}
function O(bb) {
var cb = Date.now(), db = 0, eb = H.esp[bb];
if (eb && eb.ver) {
var fb = String(eb.ver).split("."), gb = parseInt(fb[0], 10) || 0;
if (gb >= cb) { cb = gb; db = (parseInt(fb[1], 10) || 0) + 1; }
}
return G(cb, 15) + "." + G(db, 6) + "." + H.tab;
}
function P(bb, cb, db, eb) {
var fb = H.trancadas[db];
H.trancadas[db] = { entidade: cb, empresaId: String(bb || "default"), em: (fb && fb.em) || new Date().toISOString() };
if (!fb || eb) {
try { console.error("[store] \"" + cb + "\" " + (eb ? "GRAVAÇÃO RECUSADA" : "lida vazia") + ": ela mora no banco do aparelho (IndexedDB) e " + (H.ok === false ? "o banco não abriu nesta sessão" : "ainda não foi carregada") + " — gravar agora apagaria o que está lá."); } catch (gb) {}
}
if (eb && Date.now() - H.avisoTrancada > 20000) {
H.avisoTrancada = Date.now();
try {
if (a.UI && a.UI.toast) a.UI.toast(H.ok === false
? "⚠ O navegador não abriu o banco de dados deste aparelho, onde estão os seus dados — a última alteração NÃO foi gravada. Feche TODAS as janelas do OrçaPRO e abra de novo. Nada foi apagado."
: "⚠ Os dados deste aparelho ainda estão carregando — a última alteração NÃO foi gravada. Espere alguns segundos e repita. Nada foi apagado.", "erro", 12000);
} catch (gb) {}
}
}
function Q(bb, cb, db) {
H.pendentes[bb] = cb;
try { console.error("[store] \"" + cb + "\" NÃO chegou ao banco do aparelho:", (db && (db.name || db.message)) || db); } catch (fb) {}
if (!H.falhaAvisada[cb]) {
H.falhaAvisada[cb] = 1;
try {
var eb = (a.Store && a.Store.nomeEntidade) ? a.Store.nomeEntidade(cb) : cb;
if (a.UI && a.UI.toast) a.UI.toast(H.fechadoPorVersao
? "⚠ Esta janela do OrçaPRO ficou desatualizada (outra abriu uma versão nova): a alteração em \"" + eb + "\" vale só até fechá-la. Feche esta janela e continue na outra."
: "⚠ Não consegui gravar \"" + eb + "\" no banco deste aparelho — a alteração vale só até fechar o app. Faça 💾 Backup agora.", "erro", 14000);
} catch (fb) {}
}
if (!H.retentar[bb] && typeof setTimeout === "function") {
H.retentar[bb] = 1;
setTimeout(function () { H.retentar[bb] = 0; if (H.pendentes[bb] && H.db) Y(bb, cb); }, 5000);
}
}
function R() {
return new Promise(function (bb, cb) {
var db;
try { db = a.indexedDB.open(v, w); } catch (eb) { cb(eb); return; }
db.onupgradeneeded = function () {
var eb = db.result;
if (!eb.objectStoreNames.contains(x)) eb.createObjectStore(x);
if (!eb.objectStoreNames.contains(y)) eb.createObjectStore(y);
};
db.onsuccess = function () {
var eb = db.result;
try { eb.onversionchange = function () { try { eb.close(); } catch (fb) {} H.db = null; H.fechadoPorVersao = true; }; } catch (fb) {}
bb(eb);
};
db.onerror = function () { cb(db.error || new Error("o banco do aparelho não abriu")); };
db.onblocked = function () { };
});
}
function S(bb, cb) { return H.db.transaction(bb, cb); }
function T(bb, cb, db, eb) {
return new Promise(function (fb, gb) {
var hb, ib = false;
try { hb = S([x, y], "readwrite"); } catch (mb) { gb(mb); return; }
hb.oncomplete = function () { fb({ pulou: ib }); };
hb.onerror = function () { gb(hb.error || new Error("a transação falhou")); };
hb.onabort = function () { gb(hb.error || new Error("a transação foi abortada")); };
try {
var jb = hb.objectStore(x), kb = hb.objectStore(y), lb = kb.get(bb);
lb.onsuccess = function () {
var mb = lb.result;
if (!eb && typeof mb === "string" && mb > db) { ib = true; return; }
if (cb == null) jb["delete"](bb); else jb.put({ raw: cb, ver: db }, bb);
kb.put(db, bb);
};
} catch (mb) { try { hb.abort(); } catch (nb) {} gb(mb); }
});
}
function U(bb) {
return new Promise(function (cb, db) {
var eb;
try { eb = S([x], "readonly"); } catch (gb) { db(gb); return; }
try {
var fb = eb.objectStore(x).get(bb);
fb.onsuccess = function () { cb(fb.result); };
fb.onerror = function () { db(fb.error || new Error("a leitura falhou")); };
} catch (gb) { db(gb); }
});
}
function V(bb, cb) {
return new Promise(function (db, eb) {
var fb;
try { fb = S([x, y], "readwrite"); } catch (jb) { eb(jb); return; }
fb.oncomplete = function () { db(); };
fb.onerror = function () { eb(fb.error); };
fb.onabort = function () { eb(fb.error); };
try {
var gb = fb.objectStore(x), hb = fb.objectStore(y), ib = hb.get(bb);
ib.onsuccess = function () { if (ib.result === cb) { gb["delete"](bb); hb["delete"](bb); } };
} catch (jb) { eb(jb); }
});
}
function W(bb, cb) {
return new Promise(function (db, eb) {
var fb;
try { fb = S([bb], "readonly"); } catch (hb) { eb(hb); return; }
fb.oncomplete = function () { db(); };
fb.onerror = function () { eb(fb.error || new Error("a leitura do banco falhou")); };
fb.onabort = function () { eb(fb.error || new Error("a leitura do banco foi abortada")); };
try {
var gb = fb.objectStore(bb).openCursor();
gb.onsuccess = function () { var hb = gb.result; if (!hb) return; cb(String(hb.key), hb.value); hb["continue"](); };
} catch (hb) { eb(hb); }
});
}
function X(bb, cb, db) {
var eb = H.esp[bb];
if (eb && eb.ver && !(String(db) > String(eb.ver))) return false;
H.esp[bb] = { raw: cb == null ? null : String(cb), ver: String(db) };
H.carregada[bb] = 1;
delete H.trancadas[bb];
return true;
}
function Y(bb, cb) {
var db = H.fila[bb] || (H.fila[bb] = { voo: false, pend: false });
if (db.voo) { db.pend = true; return; }
var eb = H.esp[bb];
if (!eb) return;
if (!H.db) { Q(bb, cb, new Error(H.fechadoPorVersao ? "conexão fechada por versão nova" : "banco fechado")); return; }
db.voo = true; db.pend = false;
(H.saindo ? Z(bb, eb.raw, eb.ver) : T(bb, eb.raw, eb.ver, false)).then(function () {
db.voo = false;
if (db.pend) Y(bb, cb);
else delete H.pendentes[bb];
}, function (fb) {
db.voo = false; db.pend = false;
Q(bb, cb, fb);
});
}
function Z(bb, cb, db) {
return new Promise(function (eb, fb) {
var gb, hb, ib;
try {
gb = S([x, y], "readwrite");
gb.oncomplete = function () { eb({ pulou: false }); };
gb.onerror = gb.onabort = function () { fb(gb.error || new Error("a transação falhou")); };
hb = gb.objectStore(x); ib = gb.objectStore(y);
if (cb == null) hb["delete"](bb); else hb.put({ raw: cb, ver: db }, bb);
ib.put(db, bb);
if (typeof gb.commit === "function") gb.commit();
} catch (jb) { fb(jb); }
});
}
function _(bb, cb, db, eb) {
var fb = O(bb);
H.esp[bb] = { raw: cb == null ? null : String(cb), ver: fb };
H.carregada[bb] = 1;
delete H.trancadas[bb];
H.pendentes[bb] = eb;
aa({ t: cb == null ? "x" : "g", k: bb, e: String(db || "default"), n: eb, raw: cb == null ? null : String(cb), ver: fb });
Y(bb, eb);
}
function $() {
if (H.bc !== null) return;
H.bc = false;
try {
if (typeof a.BroadcastChannel === "function") {
H.bc = new a.BroadcastChannel("orcapro-dados");
H.bc.onmessage = function (bb) { try { ba(bb && bb.data); } catch (cb) {} };
}
} catch (bb) { H.bc = false; }
}
function aa(bb) {
if (H.bc) { try { H.bc.postMessage(bb); return; } catch (cb) {} }
try { localStorage.setItem(C, JSON.stringify({ k: bb.k, e: bb.e, n: bb.n, ver: bb.ver, t: bb.t })); } catch (cb) {}
}
function ba(bb) {
if (!bb || typeof bb.k !== "string" || typeof bb.ver !== "string") return;
if (bb.e && bb.n) { var cb = K(bb.e, false); if (!cb[bb.n]) cb[bb.n] = new Date().toISOString(); }
if (X(bb.k, bb.t === "x" ? null : bb.raw, bb.ver)) { delete H.pendentes[bb.k]; ca(bb.k); }
}
function ca(bb) {
try {
if (typeof a.dispatchEvent !== "function") return;
var cb = null;
try { cb = new a.StorageEvent("storage", { key: bb }); }
catch (db) { try { cb = a.document.createEvent("Event"); cb.initEvent("storage", false, false); cb.key = bb; } catch (eb) { cb = null; } }
if (!cb) return;
H.despachando = true;
try { a.dispatchEvent(cb); } finally { H.despachando = false; }
} catch (db) {}
}
function da(bb, cb, db) {
if (!H.db) return;
U(bb).then(function (eb) {
if (eb && typeof eb.raw === "string" && String(eb.ver) >= String(cb)) { if (X(bb, eb.raw, eb.ver)) ca(bb); return; }
if (!eb && cb) { if (X(bb, null, cb)) ca(bb); return; }
if (db > 0) setTimeout(function () { da(bb, cb, db - 1); }, 250);
}, function () {});
}
function ea() {
if (!H.db || H.ok !== true) return;
var bb = [];
W(y, function (cb, db) {
var eb = H.esp[cb];
if (typeof db === "string" && (!eb || String(db) > String(eb.ver))) bb.push({ k: cb, ver: db });
}).then(function () { bb.forEach(function (cb) { da(cb.k, cb.ver, 0); }); }, function () {});
}
function fa() {
if (H.ouvindo || typeof a.addEventListener !== "function") return;
H.ouvindo = true;
a.addEventListener("storage", function (bb) {
if (H.despachando || !bb || typeof bb.key !== "string") return;
var cb = bb.key;
if (cb === C) {
try { var db = JSON.parse(bb.newValue || "null"); if (db && db.k) { if (db.e && db.n) { var eb = K(db.e, false); if (!eb[db.n]) eb[db.n] = new Date().toISOString(); } da(db.k, db.ver, 8); } } catch (gb) {}
return;
}
var fb = E.exec(cb);
if (!fb) return;
if (fb[2] === z) { H.casaLida[fb[1]] = 0; return; }
if (bb.newValue != null && J(fb[1], fb[2]) && K(fb[1], false)[fb[2]] && H.ok === true) {
setTimeout(function () { try { ia(fb[1], fb[2], cb); } catch (gb) {} }, 0);
}
});
try {
if (a.document && a.document.addEventListener) a.document.addEventListener("visibilitychange", function () {
try { if (a.document.visibilityState === "visible") ea(); } catch (bb) {}
});
} catch (bb) {}
}
function ga(bb, cb, db) {
var eb = bb + A + new Date().toISOString().replace(/[:.]/g, "-") + "-" + db + "-" + H.tab;
var fb = O(eb);
return T(eb, cb, fb, true).then(function () { return U(eb); }).then(function (gb) {
if (!gb || gb.raw !== cb) throw new Error("a cópia da sobra não confere");
H.esp[eb] = { raw: cb, ver: fb };
H.sobras.push({ chave: eb, origem: db, chars: cb.length, em: new Date().toISOString() });
return eb;
});
}
function ha(bb, cb, db, eb) {
var fb = H.esp[db], gb = fb ? fb.raw : null, hb = t[cb];
var ib;
try { if (l(eb)) return; ib = m(eb, hb); }
catch (ob) { try { console.warn("[store] sobra ilegível de \"" + cb + "\" no localStorage: guardada à parte no banco, o que está no banco continua valendo"); } catch (pb) {} return; }
if (gb == null || l(gb)) { _(db, eb, bb, cb); return; }
var jb;
try { jb = m(gb, hb); } catch (ob) { return; }
var kb = a.Nuvem;
if (e[cb] || cb === "_syncmarcas" || !Array.isArray(ib) || !Array.isArray(jb) || !kb || typeof kb._merge !== "function") {
try { console.warn("[store] sobra de \"" + cb + "\" no localStorage: guardada à parte no banco; vale o que está no banco"); } catch (ob) {}
return;
}
var lb = Wa[cb];
var mb = kb._merge(lb ? lb(jb) : jb, lb ? lb(ib) : ib, cb, String(bb || "default"));
var nb = JSON.stringify(F(Ra, cb) ? Ra[cb](mb) : mb);
if (nb !== gb) _(db, nb, bb, cb);
try { console.warn("[store] sobra de \"" + cb + "\" no localStorage (aba de versão antiga?) unida ao banco pelo merge da nuvem; a cópia original ficou guardada à parte"); } catch (ob) {}
}
function ia(bb, cb, db) {
if (H.mesclando || H.ok !== true || !H.db) return null;
var eb;
try { eb = localStorage.getItem(db); } catch (hb) { return null; }
if (eb == null || H.sobraEmCurso[db] === eb) return null;
H.sobraEmCurso[db] = eb;
var fb = H.esp[db];
if (!(fb && fb.raw === eb)) {
H.mesclando = true;
try { ha(bb, cb, db, eb); }
catch (hb) { try { console.error("[store] a sobra de \"" + cb + "\" não entrou (fica guardada à parte):", hb); } catch (ib) {} }
finally { H.mesclando = false; }
}
var gb = (fb && fb.raw === eb) ? Promise.resolve(null) : ga(db, eb, "localStorage");
return gb.then(function () {
try { if (localStorage.getItem(db) === eb) localStorage.removeItem(db); } catch (hb) {}
if (H.sobraEmCurso[db] === eb) delete H.sobraEmCurso[db];
}, function (hb) {
try { console.error("[store] a cópia da sobra de \"" + cb + "\" não se provou — ela continua no localStorage:", hb && hb.message); } catch (ib) {}
if (typeof setTimeout === "function") setTimeout(function () { if (H.sobraEmCurso[db] === eb) delete H.sobraEmCurso[db]; }, 30000);
});
}
function ja(bb, cb, db) {
var eb;
try { eb = localStorage.getItem(db); } catch (ib) { return Promise.resolve(); }
if (eb == null) return Promise.resolve();
if (K(bb, true)[cb]) return ia(bb, cb, db) || Promise.resolve();
if (!l(eb)) {
try { m(eb, t[cb]); }
catch (ib) {
H.falhas.push({ entidade: cb, empresaId: bb, motivo: "ilegível — fica no localStorage, na quarentena de sempre" });
return Promise.resolve();
}
}
var fb = null, gb = H.esp[db];
var hb = (gb && gb.raw != null && gb.raw !== eb) ? ga(db, gb.raw, "banco-sem-marca") : Promise.resolve();
return hb.then(function () {
fb = O(db);
return T(db, eb, fb, true);
}).then(function () { return U(db); }).then(function (ib) {
if (!ib || ib.raw !== eb || ib.ver !== fb) throw new Error("a leitura de volta não confere com o localStorage");
var jb = null;
try { jb = localStorage.getItem(db); } catch (lb) { jb = null; }
if (jb !== eb) throw new Error("o localStorage mudou durante a migração");
H.esp[db] = { raw: eb, ver: fb }; H.carregada[db] = 1; delete H.trancadas[db];
var kb = L(bb, cb);
try { localStorage.removeItem(db); } catch (lb) {}
if (!kb) kb = L(bb, cb);
H.migradas.push({ entidade: cb, empresaId: String(bb), chars: eb.length, marca: kb });
wa("localStorage", "IndexedDB", cb + " (" + eb.length + " caracteres)");
aa({ t: "g", k: db, e: String(bb), n: cb, raw: eb, ver: fb });
})["catch"](function (ib) {
H.falhas.push({ entidade: cb, empresaId: String(bb), motivo: String((ib && ib.message) || ib) });
try { console.error("[store] \"" + cb + "\" NÃO migrou (continua no localStorage, nada foi removido):", ib && ib.message); } catch (jb) {}
if (fb) return V(db, fb)["catch"](function () {});
});
}
function ka() {
if (!I()) return Promise.resolve();
var bb = [];
try {
for (var cb = 0; cb < localStorage.length; cb++) {
var db = localStorage.key(cb), eb = db ? E.exec(db) : null;
if (eb && J(eb[1], eb[2])) bb.push({ k: db, e: eb[1], n: eb[2] });
}
} catch (fb) {}
return bb.reduce(function (fb, gb) { return fb.then(function () { return ja(gb.e, gb.n, gb.k); }); }, Promise.resolve());
}
function la() {
Object.keys(H.esp).forEach(function (bb) {
var cb = H.esp[bb], db = E.exec(bb);
if (!cb || cb.raw == null || !db || !J(db[1], db[2]) || K(db[1], false)[db[2]]) return;
var eb = true;
try { eb = localStorage.getItem(bb) != null; } catch (fb) { eb = true; }
if (!eb) L(db[1], db[2]);
});
}
function ma() {
fa();
$();
if (!a.indexedDB) { H.ok = false; H.completo = true; return Promise.resolve(); }
return R().then(function (bb) {
H.db = bb;
return W(x, function (cb, db) {
if (db && typeof db.raw === "string" && typeof db.ver === "string") X(cb, db.raw, db.ver);
});
}).then(function () {
H.ok = true;
return ka();
}).then(function () {
la();
H.completo = true;
Object.keys(H.pendentes).forEach(function (bb) { Y(bb, H.pendentes[bb]); });
na();
}, function (bb) {
try { console.error("[store] o banco do aparelho (IndexedDB) não abriu — os dados continuam no localStorage:", bb && (bb.name || bb.message)); } catch (cb) {}
H.ok = false; H.completo = true;
});
}
function na() {
try {
var bb = a.navigator && a.navigator.storage;
if (!bb || typeof bb.persist !== "function" || typeof bb.persisted !== "function") return;
if (/Firefox\//.test(String(a.navigator.userAgent || ""))) return;
bb.persisted().then(function (cb) {
H.persistente = !!cb;
if (!cb) return bb.persist().then(function (db) { H.persistente = !!db; });
})["catch"](function () {});
} catch (cb) {}
}
function oa() {
return { ok: H.ok === true, idb: H.ok === true, completo: H.completo,
migradas: H.migradas.slice(), falhas: H.falhas.slice(), sobras: H.sobras.slice() };
}
var pa = {
ler: function (bb, cb, db, eb) {
if (!eb && Object.prototype.hasOwnProperty.call(t, cb)) eb = t[cb];
var fb = c(bb, cb), gb;
var hb = M(bb, cb, fb, false);
if (hb === "trancada") { P(bb, cb, fb, false); return db; }
if (hb === "idb") {
ia(bb, cb, fb);
var ib = H.esp[fb];
gb = ib ? ib.raw : null;
} else {
try { gb = localStorage.getItem(fb); }
catch (kb) {
console.warn("[store] leitura impossível em", cb, kb);
return db;
}
}
h[fb] = 1;
if (l(gb)) { delete f[fb]; return db; }
try {
var jb = m(gb, eb);
delete f[fb];
return jb;
} catch (kb) {
q(bb, cb, fb, gb, kb);
return db;
}
},
gravar: function (bb, cb, db) {
var eb = c(bb, cb), fb = f[eb];
if (fb && fb.bloqueia) {
try { console.error("[store] gravação de \"" + cb + "\" RECUSADA: o conteúdo do disco está ilegível e seria apagado (" + (fb.copiaOk ? "cópia em " + fb.quarentena : "sem cópia à parte") + ")."); } catch (lb) {}
s(fb);
return false;
}
var gb = M(bb, cb, eb, true);
if (gb === "trancada") { P(bb, cb, eb, true); return false; }
try {
var hb = Object.prototype.hasOwnProperty.call(Ra, cb) ? Ra[cb](db) : db;
var ib = JSON.stringify(hb);
if (gb === "nova") { L(bb, cb); gb = "idb"; }
if (!j[cb]) i++;
if (gb === "idb") { _(eb, String(ib), bb, cb); return true; }
localStorage.setItem(eb, ib);
return true;
} catch (lb) {
console.error("[store] falha ao gravar", cb, lb);
var jb = lb && (lb.name === "QuotaExceededError" || lb.code === 22);
var kb = String(bb || "default") + ":" + cb + ":" + (jb ? "cota" : "erro");
if (k[kb]) return false;
k[kb] = 1;
try {
if (a.UI && a.UI.toast) a.UI.toast(jb
? "⚠ Armazenamento CHEIO — a alteração em \"" + ((a.Store && a.Store.nomeEntidade) ? a.Store.nomeEntidade(cb) : cb) + "\" NÃO foi salva. Faça 💾 Backup AGORA e veja o que ocupa espaço em 🗂 Tabelas › Saúde do armazenamento (as bases SINAPI não contam neste limite)."
: "⚠ Falha ao salvar \"" + cb + "\" — a última alteração não persistiu.", "erro", 12000);
} catch (mb) {}
return false;
}
},
apagar: function (bb, cb) {
var db = c(bb, cb), eb = M(bb, cb, db, true);
if (eb === "trancada") { P(bb, cb, db, true); return false; }
if (eb === "idb" || (eb === "ls" && H.ok === true && H.esp[db] && H.esp[db].raw != null)) _(db, null, bb, cb);
try { localStorage.removeItem(db); return true; }
catch (fb) { return false; }
},
ilegivel: function (bb, cb) {
var db = f[c(bb, cb)];
return db ? r(db) : null;
},
ilegiveis: function (bb) {
var cb = c(bb, ""), db = [];
for (var eb in f) {
if (Object.prototype.hasOwnProperty.call(f, eb) && eb.indexOf(cb) === 0) db.push(r(f[eb]));
}
return db;
},
jaLida: function (bb, cb) { return !!h[c(bb, cb)]; },
quarentenas: function (bb) {
var cb = c(bb, ""), db = [];
try {
for (var eb = 0; eb < localStorage.length; eb++) {
var fb = localStorage.key(eb);
if (!fb || fb.indexOf(cb) !== 0) continue;
var gb = fb.indexOf(d, cb.length);
if (gb < 0) continue;
db.push({ chave: fb, entidade: fb.slice(cb.length, gb), bytes: (localStorage.getItem(fb) || "").length });
}
} catch (hb) {}
return db;
},
liberar: function (bb, cb, db) {
if (!db && Object.prototype.hasOwnProperty.call(t, cb)) db = t[cb];
var eb = c(bb, cb), fb;
try { fb = N(bb, cb, eb); }
catch (kb) { return { ok: false, motivo: "leitura", erro: String((kb && kb.message) || kb) }; }
if (l(fb)) { delete f[eb]; return { ok: true, nada: true }; }
var gb = true;
try { m(fb, db); } catch (kb) { gb = false; }
if (gb) { delete f[eb]; return { ok: true, legivel: true }; }
var hb = q(bb, cb, eb, fb, new Error("liberar"));
if (!hb.copiaOk) {
var ib = o(eb, fb);
hb.copiaOk = !!ib.ok; hb.quarentena = ib.chave || ""; hb.erroCopia = ib.erro || "";
hb.desde = p(hb.quarentena) || hb.desde;
}
var jb = false;
try { jb = hb.copiaOk && localStorage.getItem(hb.quarentena) === fb; } catch (kb) { jb = false; }
if (!jb) return { ok: false, motivo: "copia", bytes: fb.length, erro: hb.erroCopia || "" };
if (M(bb, cb, eb, true) === "idb") _(eb, null, bb, cb);
try { localStorage.removeItem(eb); }
catch (kb) { return { ok: false, motivo: "remover", erro: String((kb && kb.message) || kb) }; }
delete f[eb];
try { console.warn("[store] \"" + cb + "\" liberada: original ilegível removido; cópia conferida em " + hb.quarentena); } catch (kb) {}
return { ok: true, quarentena: hb.quarentena, bytes: fb.length };
}
};
var qa = pa.gravar;
var ra = ["sinapi_base", "bases_extras"];
var sa = {};
var ta = {};
function ua() { return typeof Idb !== "undefined" && Idb.disponivel(); }
function va(bb, cb) {
var db = c(bb, cb), eb = null;
try { var fb = localStorage.getItem(db); if (fb) eb = JSON.parse(fb); } catch (gb) {}
if (eb != null) {
sa[db] = eb;
if (ua()) Idb.set(db, eb).then(function () { try { localStorage.removeItem(db); } catch (gb) {} }).catch(function () {});
return Promise.resolve();
}
if (!ua()) return Promise.resolve();
return Idb.get(db).then(function (gb) { if (gb != null) sa[db] = gb; }).catch(function () {});
}
function wa(bb, cb, db) {
try {
var eb = b + ":migracoes";
var fb = JSON.parse(localStorage.getItem(eb) || "[]");
fb.push({ de: bb, para: cb, orc: db || "", em: new Date().toISOString() });
if (fb.length > 200) fb = fb.slice(-200);
localStorage.setItem(eb, JSON.stringify(fb));
} catch (gb) {}
}
function xa(bb) {
if (!bb) return bb;
var cb = bb.schemaVersao || 1;
if (cb < 2) {
bb.desonerado = !!bb.desonerado;
if (!bb.bdi || typeof bb.bdi !== "object") bb.bdi = { modeloId: "padrao", params: null, percentual: 0 };
bb.schemaVersao = 2;
}
if (cb < 3) {
if (!bb.cliente || typeof bb.cliente !== "object") bb.cliente = { nome: "", doc: "", contato: "" };
if (!bb.obra || typeof bb.obra !== "object") bb.obra = { nome: "", local: "", regime: "Empreitada" };
if (bb.etapas == null) bb.etapas = [];
bb.schemaVersao = 3;
}
if (bb.schemaVersao !== cb) wa(cb, bb.schemaVersao, bb.id);
return bb;
}
function ya(bb) {
var cb = a.Dinheiro;
if (!cb || !cb.paraCentavos) return null;
return cb.paraCentavos(bb);
}
function za(bb) {
if (!bb || (bb.schemaVersao || 1) >= 2) return false;
var cb = ya(bb.valor);
if (cb === null) return false;
bb.valorCent = cb;
bb.schemaVersao = 2;
return true;
}
var Aa = { financeiro: za };
var Ba = "1970-01-01T00:00:00.000Z";
function Ca(bb) {
if (Array.isArray(bb)) return bb;
if (!bb || typeof bb !== "object") return [];
var cb = [];
for (var db in bb) {
if (!Object.prototype.hasOwnProperty.call(bb, db)) continue;
var eb = bb[db];
if (!eb || typeof eb !== "object") continue;
var fb = String(eb.em || "") || Ba;
cb.push({ id: String(db), codigo: String(db), preco: Number(eb.preco) || 0,
em: fb, criadoEm: fb, atualizadoEm: fb });
}
return cb;
}
var Da = "@prefixo";
var Ea = "::";
function Fa(bb) { return typeof bb === "string" && bb.length >= 2 && bb.slice(-2) === Ea; }
function Ga(bb, cb, db) {
if (!Array.isArray(bb) || !bb.length || cb(bb[0]) !== Da) return bb;
var eb = [], fb = "";
for (var gb = 1; gb < bb.length; gb++) {
var hb = bb[gb], ib = cb(hb);
if (typeof ib !== "string") { eb.push(hb); continue; }
if (Fa(ib)) { fb = (ib === Ea) ? "" : ib; continue; }
eb.push(ib.indexOf(Ea) >= 0 ? hb : db(hb, fb + ib));
}
return eb;
}
function Ha(bb, cb, db, eb) {
if (!Array.isArray(bb) || bb.length < 2) return bb;
var fb = cb(bb[0]);
if (fb === Da) return bb;
var gb = {};
for (var hb = 0; hb < bb.length; hb++) {
var ib = cb(bb[hb]), jb = (typeof ib === "string") ? ib.indexOf(Ea) : -1;
if (jb > 0 && jb + 2 < ib.length) { var kb = ib.slice(0, jb + 2); gb[kb] = (gb[kb] || 0) + 1; }
}
var lb = [eb(Da)], mb = "", nb = {}, ob = {}, pb = false;
ob[Da] = 1;
function qb(yb, zb) { lb.push(yb); ob[zb] = 1; }
for (var rb = 0; rb < bb.length; rb++) {
var sb = bb[rb], tb = cb(sb);
if (typeof tb !== "string") { lb.push(sb); continue; }
var ub = tb.indexOf(Ea);
if (ub < 0) {
if (mb !== "") {
if (nb[Ea]) return bb;
nb[Ea] = 1; mb = ""; lb.push(eb(Ea));
}
if (ob[tb]) return bb;
qb(sb, tb); continue;
}
if (ub === 0 || ub + 2 >= tb.length) return bb;
var vb = tb.slice(0, ub + 2), wb = tb.slice(ub + 2);
var xb = wb.indexOf(Ea) < 0 && !ob[wb];
if (vb === mb && xb) { qb(db(sb, wb), wb); pb = true; continue; }
if (vb !== mb && xb && !nb[vb] && gb[vb] >= 2) {
nb[vb] = 1; mb = vb; lb.push(eb(vb)); ob[vb] = 1;
qb(db(sb, wb), wb); pb = true; continue;
}
if (ob[tb]) return bb;
qb(sb, tb);
}
return pb ? lb : bb;
}
function Ia(bb) { return typeof bb === "string" ? bb : null; }
function Ja(bb, cb) { return cb; }
function Ka(bb) { return bb; }
function La(bb) { return (bb && typeof bb === "object" && typeof bb.chave === "string") ? bb.chave : null; }
function Ma(bb, cb) {
var db = {};
for (var eb in bb) if (Object.prototype.hasOwnProperty.call(bb, eb)) db[eb] = (eb === "chave") ? cb : bb[eb];
return db;
}
function Na(bb) { return { chave: bb }; }
function Oa(bb, cb) {
if (!bb || typeof bb !== "object") return bb;
var db = cb ? function (ob) { return Ga(ob, Ia, Ja); }
: function (ob) { return Ha(ob, Ia, Ja, Ka); };
var eb = cb ? function (ob) { return Ga(ob, La, Ma); }
: function (ob) { return Ha(ob, La, Ma, Na); };
var fb = null;
function gb(ob, pb, qb) {
var rb = ob && ob[pb];
if (!Array.isArray(rb)) return ob;
var sb = qb(rb);
if (sb === rb) return ob;
var tb = {};
for (var ub in ob) if (Object.prototype.hasOwnProperty.call(ob, ub)) tb[ub] = (ub === pb) ? sb : ob[ub];
return tb;
}
function hb(ob, pb) {
if (pb === bb[ob]) return;
if (!fb) { fb = {}; for (var qb in bb) if (Object.prototype.hasOwnProperty.call(bb, qb)) fb[qb] = bb[qb]; }
fb[ob] = pb;
}
var ib = bb.visibilidade;
if (ib && typeof ib === "object") {
var jb = gb(gb(gb(ib, "isolados", db), "ocultos", db), "raioXAlvo", db);
hb("visibilidade", jb);
}
if (Array.isArray(bb.aparencias)) hb("aparencias", eb(bb.aparencias));
if (bb.cotaRede && typeof bb.cotaRede === "object") hb("cotaRede", gb(bb.cotaRede, "fixados", db));
var kb = bb._conflitoDe;
if (kb && typeof kb === "object" && kb.copia && typeof kb.copia === "object") {
var lb = Oa(kb.copia, cb);
if (lb !== kb.copia) {
var mb = {};
for (var nb in kb) if (Object.prototype.hasOwnProperty.call(kb, nb)) mb[nb] = (nb === "copia") ? lb : kb[nb];
hb("_conflitoDe", mb);
}
}
return fb || bb;
}
function Pa(bb) {
if (!Array.isArray(bb)) return bb;
return bb.map(function (cb) { return Oa(cb, true); });
}
function Qa(bb) {
if (!Array.isArray(bb)) return bb;
var cb = bb.map(function (db) { return Oa(db, false); });
try {
if (JSON.stringify(Pa(cb)) !== JSON.stringify(Pa(bb))) {
try { console.warn("[store] bim_vistas: a compactação não voltou idêntica — guardado sem compactar"); } catch (db) {}
return bb;
}
} catch (db) { return bb; }
return cb;
}
var Ra = { bim_vistas: Qa };
var Sa = { bim_icamento: true };
var Ta = "__lista";
function Ua(bb, cb) {
if (Array.isArray(bb)) { var db = bb.map(function (hb) { return Ua(hb, true); }); if (!cb) return db; var eb = {}; eb[Ta] = db; return eb; }
if (bb && typeof bb === "object") { var fb = {}; for (var gb in bb) if (Object.prototype.hasOwnProperty.call(bb, gb)) fb[gb] = Ua(bb[gb], false); return fb; }
return bb;
}
function Va(bb) {
if (Array.isArray(bb)) return bb.map(Va);
if (bb && typeof bb === "object") {
var cb = Object.keys(bb);
if (cb.length === 1 && cb[0] === Ta && Array.isArray(bb[Ta])) return bb[Ta].map(Va);
var db = {}; cb.forEach(function (eb) { db[eb] = Va(bb[eb]); }); return db;
}
return bb;
}
var Wa = {
precosinsumos: Ca,
bim_vistas: function (bb) { return Pa(Util.arr(bb)); },
bim_icamento: function (bb) { return Va(Util.arr(bb)); }
};
function Xa(bb) {
if (!bb) return bb;
var cb = ya(bb.valor);
if (cb === null) { if (bb.valorCent != null) delete bb.valorCent; return bb; }
bb.valorCent = cb;
return bb;
}
var Ya = { financeiro: Xa };
var Za = {};
var _a = ["orcapro:bim:cad:"];
function $a() {
var bb = a.Idb, cb = [], db = 0, eb = 0;
if (!bb || !bb.disponivel || !bb.disponivel() || typeof localStorage === "undefined") return Promise.resolve({ movidas: 0, caracteres: 0 });
try {
for (var fb = 0; fb < localStorage.length; fb++) {
var gb = localStorage.key(fb);
if (gb && _a.some(function (hb) { return gb.indexOf(hb) === 0; })) cb.push(gb);
}
} catch (hb) {}
return cb.reduce(function (hb, ib) {
return hb.then(function () {
var jb = null, kb = null;
try { jb = localStorage.getItem(ib); kb = JSON.parse(jb); } catch (lb) { kb = null; }
if (jb == null || kb == null) return;
return bb.set(ib, kb).then(function () { return bb.get(ib); }).then(function (lb) {
if (!lb || JSON.stringify(lb) !== jb) return;
try { localStorage.removeItem(ib); db++; eb += jb.length; } catch (mb) {}
}, function () {});
});
}, Promise.resolve()).then(function () {
if (db) { try { wa("localStorage", "banco do aparelho", db + " desenho(s) CAD (" + Math.round(eb / 1024) + " mil caracteres)"); } catch (hb) {} }
return { movidas: db, caracteres: eb };
});
}
var ab = {
moverGrandesParaBanco: $a,
adapter: pa,
pronto: function () {
if (H.promessa) return H.promessa;
H.promessa = new Promise(function (bb) {
var cb = false;
var db = (typeof setTimeout === "function") ? setTimeout(function () {
if (cb) return;
cb = true;
try { console.warn("[store] o banco do aparelho não respondeu em " + (D / 1000) + " s — o app abre com os dados do banco trancados até ele responder"); } catch (fb) {}
var eb = oa(); eb.atrasou = true; bb(eb);
}, D) : null;
ma().then(function () {
try { if (typeof setTimeout === "function") { var eb = setTimeout(function () { $a()["catch"](function () {}); }, 1500); if (eb && eb.unref) eb.unref(); } } catch (hb) {}
if (!cb) { cb = true; if (db && typeof clearTimeout === "function") clearTimeout(db); bb(oa()); return; }
try { var fb = a.App, gb = fb && (fb.renderFundo || fb.render); if (typeof gb === "function") gb.call(fb); } catch (hb) {}
try { if (a.UI && a.UI.toast && H.ok === true) a.UI.toast("Os dados deste aparelho terminaram de carregar.", "ok"); } catch (hb) {}
});
});
return H.promessa;
},
naoCarregada: function (bb, cb) {
return M(bb, cb, c(bb, cb), false) === "trancada";
},
ENT_IDB: u,
discoTexto: function (bb, cb) {
try { return N(bb, cb, c(bb, cb)); } catch (db) { return null; }
},
discoEscreverTexto: function (bb, cb, db) {
var eb = c(bb, cb), fb = M(bb, cb, eb, true);
if (fb === "trancada") return false;
if (fb === "nova") { L(bb, cb); fb = "idb"; }
if (fb === "idb") { _(eb, db == null ? null : String(db), bb, cb); return true; }
try { if (db == null) localStorage.removeItem(eb); else localStorage.setItem(eb, String(db)); return true; } catch (gb) { return false; }
},
discoEstado: function (bb) {
var cb = c(bb, ""), db = [], eb = 0, fb = [];
Object.keys(H.esp).forEach(function (ib) {
var jb = H.esp[ib];
if (!jb || jb.raw == null || ib.indexOf(cb) !== 0) return;
if (ib.indexOf(A) > 0) { fb.push({ chave: ib, kb: Math.round(jb.raw.length / 1024) }); return; }
var kb = E.exec(ib);
if (!kb || !K(kb[1], false)[kb[2]]) return;
eb += jb.raw.length;
db.push({ chave: kb[2], kb: Math.round(jb.raw.length / 1024) });
});
db.sort(function (ib, jb) { return jb.kb - ib.kb; });
var gb = Object.keys(H.pendentes).filter(function (ib) { return ib.indexOf(cb) === 0; }).map(function (ib) { return H.pendentes[ib]; });
var hb = Object.keys(H.trancadas).filter(function (ib) { return ib.indexOf(cb) === 0; }).map(function (ib) { return H.trancadas[ib].entidade; });
return { ativo: H.ok === true, completo: H.completo, migracaoLigada: I(),
persistente: H.persistente === true ? true : (H.persistente === false ? false : null),
tamanhoKB: Math.round(eb / 1024), entidades: db.length, maiores: db.slice(0, 5),
pendentes: gb, trancadas: hb, sobras: fb,
migradas: H.migradas.filter(function (ib) { return ib.empresaId === String(bb || "default"); }),
falhas: H.falhas.filter(function (ib) { return ib.empresaId === String(bb || "default"); }) };
},
espaco: function () {
try {
var bb = a.navigator && a.navigator.storage;
if (!bb || !bb.estimate) return Promise.resolve(null);
return bb.estimate().then(function (cb) {
if (!cb || typeof cb.quota !== "number" || !(cb.quota > 0)) return null;
return { cota: cb.quota, usado: cb.usage || 0, pct: Math.round((cb.usage || 0) / cb.quota * 100) };
}, function () { return null; });
} catch (cb) { return Promise.resolve(null); }
},
initBigStore: function (bb) {
if (ta[bb]) return ta[bb];
ta[bb] = Promise.all(ra.map(function (cb) { return va(bb, cb); })).then(function () { return true; });
return ta[bb];
},
_bigGet: function (bb, cb) { return sa[c(bb, cb)]; },
_bigSet: function (bb, cb, db) {
var eb = c(bb, cb);
sa[eb] = db;
var fb = ua() ? Idb.set(eb, db) : Promise.reject(new Error("IndexedDB indisponível"));
fb = fb.then(function () { return true; }).catch(function (gb) {
console.error("[store] FALHA ao persistir " + cb + ":", gb && gb.message);
try {
if (a.UI && a.UI.toast) a.UI.toast("⚠ Não consegui salvar \"" + cb + "\" no disco — os dados valem só até fechar o app. Faça 💾 Backup agora!", "erro");
} catch (hb) {}
return false;
});
try { localStorage.removeItem(eb); } catch (gb) {}
return fb;
},
_bigDel: function (bb, cb) {
var db = c(bb, cb); delete sa[db];
if (ua()) Idb.del(db).catch(function () {});
try { localStorage.removeItem(db); } catch (eb) {}
},
usarFirebase: function (bb) {
this.adapter = bb;
},
listarOrcamentos: function (bb) {
var cb = this.adapter.ler(bb, "orcamentos", [], "lista");
cb = Util.arr(cb).map(xa);
return cb;
},
ilegivel: function (bb, cb) {
return (this.adapter && this.adapter.ilegivel) ? this.adapter.ilegivel(bb, cb) : null;
},
ilegiveis: function (bb) {
return (this.adapter && this.adapter.ilegiveis) ? this.adapter.ilegiveis(bb) : [];
},
quarentenas: function (bb) {
return (this.adapter && this.adapter.quarentenas) ? this.adapter.quarentenas(bb) : [];
},
_FORMA_LEITURA: t,
liberarIlegivel: function (bb, cb) {
if (!(this.adapter && this.adapter.liberar)) return { ok: true, nada: true };
return this.adapter.liberar(bb, cb, this._FORMA_LEITURA[cb]);
},
verificarIlegiveis: function (bb, cb) {
var db = this, eb = this.adapter;
if (!(eb && eb.ilegiveis)) return [];
Util.arr(cb).forEach(function (fb) {
if (!fb || (eb.jaLida && eb.jaLida(bb, fb))) return;
try { eb.ler(bb, fb, null, db._FORMA_LEITURA[fb]); } catch (gb) {}
});
return this.ilegiveis(bb);
},
_NOME_ENT: { orcamentos: "Orçamentos", financeiro: "Financeiro", medicoes: "Medições", obras: "Obras",
compras: "Compras", contratos: "Contratos", clientes: "Clientes", fornecedores: "Fornecedores",
requisicoes: "Requisições", rdo: "Diário de Obra", colaboradores: "Equipe", estoque: "Almoxarifado",
crono_obra: "Cronograma da obra", aditivos: "Termos aditivos", _lapides: "registro de exclusões",
crono_selo: "Linhas de base seladas", crono_alt: "Histórico de alterações do cronograma",
bim_vistas: "Pontos de vista do BIM", composicoes_proprias: "Composições próprias", prop_modelos: "Modelos de proposta",
bim_pranchas: "Pranchas do projeto", bim_cenas: "Cenas do NativBIM Cena", cotacoes: "Cotações", centrocusto: "Centros de custo", fiscal: "Notas fiscais",
obra_docs: "Documentos da obra", bim_ativos: "Fichas de equipamento", bim_manutencoes: "Manutenção de equipamentos", familias: "Famílias", bim_icamento: "Plano de içamento", fs_lancamentos: "Folha semanal",
batidas: "Ponto (batidas)", estoque_mov: "Movimento do almoxarifado", templates: "Modelos", _syncmarcas: "marcas da sincronização" },
nomeEntidade: function (bb) {
var cb = String(bb == null ? "" : bb);
if (cb === "orcamentos") return "lista de orçamentos";
return Object.prototype.hasOwnProperty.call(this._NOME_ENT, cb) ? this._NOME_ENT[cb] : cb;
},
recadoIlegivel: function (bb, cb) {
bb = bb || {}; cb = cb || {};
var db = bb.entidade === "orcamentos";
var eb = Math.max(1, Math.round((Number(bb.bytes) || 0) / 1024));
var fb = (db ? "A lista de orçamentos gravada neste aparelho está ilegível"
: "Os dados de \"" + ab.nomeEntidade(bb.entidade || "?") + "\" gravados neste aparelho estão ilegíveis") +
" (arquivo corrompido)";
if (cb.recusou) {
fb += ", e por isso " + (cb.rotulo ? "a sua última alteração (" + String(cb.rotulo).replace(/[.\s]+$/, "") + ")" : "a sua última alteração") +
" NÃO foi gravada: gravar agora apagaria " + (db ? "os outros orçamentos" : "os outros registros") +
", que ainda estão " + (db ? "dentro dela" : "dentro deles") + ".";
} else {
fb += ". Nada foi apagado, e nada " + (db ? "de orçamento " : "") + "é gravado aqui enquanto isso: gravar por cima apagaria o que ainda está " + (db ? "dentro dela" : "dentro deles") + ".";
}
fb += bb.copiaOk
? " Uma cópia do conteúdo ilegível (" + eb + " KB) foi guardada à parte neste aparelho."
: " NÃO houve espaço para guardar uma cópia à parte (" + eb + " KB): não limpe os dados do navegador.";
var gb = "";
try {
var hb = bb.desde ? new Date(bb.desde) : null;
var ib = function (jb) { return (jb < 10 ? "0" : "") + jb; };
if (hb && !isNaN(hb.getTime())) gb = " de antes de " + ib(hb.getDate()) + "/" + ib(hb.getMonth() + 1) + "/" + hb.getFullYear() + " " + ib(hb.getHours()) + ":" + ib(hb.getMinutes());
} catch (jb) { gb = ""; }
fb += cb.admin === false
? " O que fazer: avise o administrador da conta — só ele pode restaurar o backup."
: " O que fazer: abra 💾 Backup e restaure o backup mais recente" + gb + " (a restauração guarda o conteúdo ilegível e refaz " + (db ? "a lista" : "os dados") + " a partir do arquivo).";
if (cb.aberto) fb += " Antes de fechar este orçamento, exporte o Excel dele (aba Planilha): \"Recuperar de uma planilha\" o devolve inteiro.";
return fb;
},
CAS_ATIVO: true,
ultimaRecusa: null,
salvarOrcamento: function (bb, cb, db, eb) {
this.ultimaRecusa = null;
var fb = this.listarOrcamentos(bb);
var gb = this.ilegivel(bb, "orcamentos");
if (gb && gb.bloqueia) {
this.ultimaRecusa = { tipo: "corrompido", entidade: "orcamentos", id: cb && cb.id, numero: (cb && cb.numero) || "",
base: String(cb && cb.atualizadoEm != null ? cb.atualizadoEm : ""),
quarentena: gb.quarentena, copiaOk: gb.copiaOk, bytes: gb.bytes, em: gb.em, desde: gb.desde };
try { console.warn("[store] gravação do orçamento " + (cb && cb.id) + " RECUSADA (corrompido): a lista do disco está ilegível e seria apagada."); } catch (pb) {}
return null;
}
var hb = -1;
for (var ib = 0; ib < fb.length; ib++) { if (cb && fb[ib] && fb[ib].id === cb.id) { hb = ib; break; } }
if (this.CAS_ATIVO === true && !db && cb) {
var jb = null, kb = null;
try {
kb = (eb && eb.baseEm !== undefined) ? eb.baseEm : cb.atualizadoEm;
if (hb >= 0) {
if (String(fb[hb].atualizadoEm || "") !== String(kb || "")) {
jb = { tipo: "conflito", discoEm: String(fb[hb].atualizadoEm || "") };
}
} else if (kb) {
var lb = this.lapidesDe(bb, "orcamentos");
if (lb[cb.id] !== undefined) jb = { tipo: "apagado", lapideEm: String(lb[cb.id] || "") };
}
} catch (pb) {
jb = { tipo: "incerto", erro: String((pb && pb.message) || pb) };
}
if (jb) {
jb.id = cb.id; jb.numero = cb.numero || ""; jb.base = String(kb == null ? "" : kb);
this.ultimaRecusa = jb;
try { console.warn("[store] gravação do orçamento " + cb.id + " RECUSADA (" + jb.tipo + "): esta tela partiu de " + jb.base + " e o disco tem " + (jb.discoEm || (jb.lapideEm ? "lápide de " + jb.lapideEm : "?"))); } catch (pb) {}
return null;
}
}
var mb = cb.atualizadoEm, nb = Object.prototype.hasOwnProperty.call(cb, "atualizadoEm");
if (!(db && cb && cb.atualizadoEm)) cb.atualizadoEm = Util.agoraISO();
if (hb >= 0) fb[hb] = cb; else fb.push(cb);
var ob = this.adapter.gravar(bb, "orcamentos", fb);
if (!ob) {
if (nb) cb.atualizadoEm = mb; else delete cb.atualizadoEm;
}
return ob ? cb : null;
},
obterOrcamento: function (bb, cb) {
var db = this.listarOrcamentos(bb);
for (var eb = 0; eb < db.length; eb++) if (db[eb].id === cb) return db[eb];
return null;
},
precosInsumos: function (bb) {
var cb = this.listar(bb, "precosinsumos"), db = {};
for (var eb = 0; eb < cb.length; eb++) {
var fb = cb[eb];
if (!fb || fb.id == null) continue;
if (!(Number(fb.preco) > 0)) continue;
db[String(fb.id)] = { preco: Number(fb.preco), em: String(fb.em || fb.atualizadoEm || "") };
}
return db;
},
salvarPrecoInsumo: function (bb, cb, db) {
var eb = String(cb);
if (db == null || !(Number(db) > 0)) {
this.excluir(bb, "precosinsumos", eb);
return null;
}
var fb = this.obter(bb, "precosinsumos", eb) || { id: eb };
fb.codigo = eb;
fb.preco = Math.round(Number(db) * 100) / 100;
fb.em = Util.agoraISO();
return this.salvar(bb, "precosinsumos", fb) ? { preco: fb.preco, em: fb.em } : null;
},
_LAPIDES_MAX: 3000,
_IMUNES_CASCATA: { colaboradores: 1, patrimonio: 1, frota: 1, fiscal: 1, obra_docs: 1,
bim_ativos: 1, bim_manutencoes: 1,
folha: 1, fs_lancamentos: 1, fs_pagamentos: 1, ponto: 1, frota_mov: 1,
pp_lanc: 1, pp_oc: 1, pp_fech: 1, cplpro_processos: 1,
remun_apur: 1, carp_propostas: 1, horas_extras: 1 },
imuneACascata: function (bb) { return !!this._IMUNES_CASCATA[bb]; },
_sincroniza: function (bb) {
var cb = (typeof Nuvem !== "undefined" && Nuvem.ENTIDADES) ? Nuvem.ENTIDADES : null;
return cb ? cb.indexOf(bb) >= 0 : true;
},
lapidar: function (bb, cb, db) {
if (!bb || !cb || !db) return;
if (!this._sincroniza(cb)) return;
try {
var eb = Util.arr(this.adapter.ler(bb, "_lapides", []));
this._porLapide(eb, { id: cb + ":" + db, ent: cb, ref: String(db), em: Util.agoraISO() });
this.adapter.gravar(bb, "_lapides", this._podarLapides(eb));
} catch (fb) {}
},
desenterrar: function (bb, cb, db) {
if (!bb || !cb || !db || !db.length) return 0;
try {
var eb = {};
Util.arr(db).forEach(function (hb) { if (hb) eb[cb + ":" + String(hb)] = 1; });
var fb = Util.arr(this.adapter.ler(bb, "_lapides", []));
var gb = fb.filter(function (hb) { return !(hb && eb[hb.id]); });
if (gb.length === fb.length) return 0;
if (this.adapter.gravar(bb, "_lapides", gb) === false) return 0;
return fb.length - gb.length;
} catch (hb) { return 0; }
},
lapidarObraEmCascata: function (bb, cb) {
if (!bb || !cb) return;
try {
var db = Util.arr(this.adapter.ler(bb, "_lapides", []));
this._porLapide(db, { id: "cascata:obra:" + cb, cascata: "obra", ref: String(cb), em: Util.agoraISO() });
this.adapter.gravar(bb, "_lapides", this._podarLapides(db));
} catch (eb) {}
},
lapidarClashTesteEmCascata: function (bb, cb) {
if (!bb || !cb) return;
try {
var db = Util.arr(this.adapter.ler(bb, "_lapides", []));
this._porLapide(db, { id: "cascata:clashteste:" + cb, cascata: "clashteste", ref: String(cb), em: Util.agoraISO() });
this.adapter.gravar(bb, "_lapides", this._podarLapides(db));
} catch (eb) {}
},
lapidarClashPodaEmCascata: function (bb, cb, db) {
if (!bb || !Util.arr(db).length) return;
try {
var eb = Util.arr(this.adapter.ler(bb, "_lapides", []));
var fb = Util.agoraISO();
var gb = Util.uid("cascata:clashpoda:" + String(cb));
this._porLapide(eb, {
id: gb, cascata: "clashpoda", ref: String(cb),
ids: Util.arr(db).map(String), em: fb
});
this.adapter.gravar(bb, "_lapides", this._podarLapides(eb));
} catch (hb) {}
},
lapidarLote: function (bb, cb, db, eb) {
var fb = Util.arr(db).filter(function (hb) { return hb != null && hb !== ""; }).map(String);
if (!bb || !cb || !fb.length) return 0;
if (!this._sincroniza(cb)) return 0;
try {
var gb = Util.arr(this.adapter.ler(bb, "_lapides", []));
this._porLapide(gb, {
id: Util.uid("cascata:lote:" + String(cb)), cascata: "lote",
ent: String(cb), ids: fb, em: Util.agoraISO(),
mot: String(eb == null ? "" : eb).slice(0, 40)
});
if (this.adapter.gravar(bb, "_lapides", this._podarLapides(gb)) === false) return 0;
return fb.length;
} catch (hb) { return 0; }
},
cascatasDeLote: function (bb, cb) {
var db = Object.create(null), eb = String(cb || "");
try {
Util.arr(this.adapter.ler(bb, "_lapides", [])).forEach(function (fb) {
if (!fb || fb.cascata !== "lote" || String(fb.ent || "") !== eb) return;
Util.arr(fb.ids).forEach(function (gb) {
if (!gb) return;
var hb = fb.em || "";
if (!db[gb] || String(hb) > String(db[gb])) db[gb] = hb;
});
});
} catch (fb) {}
return db;
},
cascatasDeClashPoda: function (bb) {
var cb = Object.create(null);
try {
Util.arr(this.adapter.ler(bb, "_lapides", [])).forEach(function (db) {
if (!db || db.cascata !== "clashpoda") return;
Util.arr(db.ids).forEach(function (eb) { if (eb) cb[eb] = db.em || ""; });
});
} catch (db) {}
return cb;
},
cascatasDeClashTeste: function (bb) {
var cb = Object.create(null);
try {
Util.arr(this.adapter.ler(bb, "_lapides", [])).forEach(function (db) {
if (db && db.cascata === "clashteste" && db.ref) cb[db.ref] = db.em || "";
});
} catch (db) {}
return cb;
},
_porLapide: function (bb, cb) {
cb.atualizadoEm = cb.em;
for (var db = 0; db < bb.length; db++) if (bb[db] && bb[db].id === cb.id) { bb[db].em = cb.em; bb[db].atualizadoEm = cb.em; return; }
bb.push(cb);
},
_podarLapides: function (bb) {
if (bb.length <= this._LAPIDES_MAX) return bb;
var cb = [], db = [];
bb.forEach(function (fb) { if (fb && fb.cascata) cb.push(fb); else if (fb) db.push(fb); });
db.sort(function (fb, gb) { return String(fb.em || "") < String(gb.em || "") ? -1 : 1; });
var eb = Math.max(0, this._LAPIDES_MAX - cb.length);
return cb.concat(db.slice(db.length - eb));
},
cascatasDeObra: function (bb) {
var cb = Object.create(null);
try {
Util.arr(this.adapter.ler(bb, "_lapides", [])).forEach(function (db) {
if (db && db.cascata === "obra" && db.ref) cb[db.ref] = db.em || "";
});
} catch (db) {}
return cb;
},
excluirVarios: function (bb, cb, db, eb) {
if (!db || !db.length) return 0;
var fb = Object.create(null);
db.forEach(function (mb) { fb[String(mb)] = 1; });
var gb = this.listar(bb, cb);
var hb = gb.filter(function (mb) { return !(mb && fb[String(mb.id)]); });
var ib = gb.length - hb.length;
if (!this.adapter.gravar(bb, cb, hb)) return 0;
if (!eb && ib && this._sincroniza(cb)) {
try {
var jb = Util.arr(this.adapter.ler(bb, "_lapides", [])), kb = this, lb = Util.agoraISO();
db.forEach(function (mb) { kb._porLapide(jb, { id: cb + ":" + mb, ent: cb, ref: String(mb), em: lb }); });
this.adapter.gravar(bb, "_lapides", this._podarLapides(jb));
} catch (mb) {}
}
return ib;
},
lapidesDe: function (bb, cb) {
var db = Object.create(null);
try {
Util.arr(this.adapter.ler(bb, "_lapides", [])).forEach(function (eb) {
if (eb && eb.ent === cb && eb.ref) db[eb.ref] = eb.em || "";
});
} catch (eb) {}
return db;
},
podarLapidesDe: function (bb) {
try {
var cb = Util.arr(this.adapter.ler(bb, "_lapides", []));
if (cb.length > this._LAPIDES_MAX) this.adapter.gravar(bb, "_lapides", this._podarLapides(cb));
} catch (db) {}
},
excluirOrcamento: function (bb, cb) {
this.ultimaRecusa = null;
var db = this.listarOrcamentos(bb).filter(function (gb) { return gb.id !== cb; });
var eb = this.ilegivel(bb, "orcamentos");
if (eb && eb.bloqueia) {
this.ultimaRecusa = { tipo: "corrompido", entidade: "orcamentos", id: cb, numero: "", base: "",
quarentena: eb.quarentena, copiaOk: eb.copiaOk, bytes: eb.bytes, em: eb.em, desde: eb.desde };
return false;
}
var fb = this.adapter.gravar(bb, "orcamentos", db);
this.lapidar(bb, "orcamentos", cb);
return fb !== false;
},
_lerLista: function (bb, cb) {
var db = this.adapter.ler(bb, cb, []);
var eb = Wa[cb];
return eb ? eb(db) : Util.arr(db);
},
lerParaSync: function (bb, cb) {
if (cb === "prefs" || cb === "conta") return this.adapter.ler(bb, cb, {});
return this._lerLista(bb, cb);
},
compactar: function (bb, cb) {
var db = Object.prototype.hasOwnProperty.call(Ra, bb) ? Ra[bb](cb) : cb;
return Sa[bb] ? Ua(db, false) : db;
},
desaninhar: function (bb) { return Ua(bb, false); },
reaninhar: function (bb) { return Va(bb); },
expandir: function (bb, cb) {
if (Sa[bb]) cb = Va(cb);
if (bb === "bim_vistas") return Pa(cb);
return cb;
},
compactarGuardado: function (bb) {
var cb = [];
for (var db in Ra) {
if (!Object.prototype.hasOwnProperty.call(Ra, db)) continue;
try {
var eb = c(bb, db), fb = N(bb, db, eb);
if (l(fb) || fb.length < 4096) continue;
var gb = this._lerLista(bb, db);
if (this.ilegivel(bb, db)) continue;
var hb = JSON.stringify(Ra[db](gb));
if (hb.length >= fb.length) continue;
if (qa.call(pa, bb, db, gb)) {
cb.push({ entidade: db, antes: fb.length, depois: hb.length });
try { console.info("[store] " + db + " compactada: " + Math.round(fb.length / 1024) + " → " + Math.round(hb.length / 1024) + " KB"); } catch (ib) {}
}
} catch (ib) {}
}
return cb;
},
listar: function (bb, cb) {
var db = this._lerLista(bb, cb);
var eb = Aa[cb];
if (eb) {
var fb = 0;
for (var gb = 0; gb < db.length; gb++) if (eb(db[gb])) fb++;
if (fb && !Za[cb]) { Za[cb] = 1; wa(1, 2, cb + " ×" + fb); }
}
return db;
},
obter: function (bb, cb, db) {
var eb = this.listar(bb, cb);
for (var fb = 0; fb < eb.length; fb++) if (eb[fb].id === db) return eb[fb];
return null;
},
salvar: function (bb, cb, db, eb) {
if (!db.id) db.id = Util.uid(cb.slice(0, 3));
if (!(eb && db.atualizadoEm)) db.atualizadoEm = Util.agoraISO();
if (!db.criadoEm) db.criadoEm = db.atualizadoEm;
var fb = Ya[cb];
if (fb) fb(db);
var gb = this.listar(bb, cb), hb = -1;
for (var ib = 0; ib < gb.length; ib++) if (gb[ib].id === db.id) { hb = ib; break; }
if (hb >= 0) gb[hb] = db; else gb.push(db);
var jb = this.adapter.gravar(bb, cb, gb);
if (jb && cb !== "_lapides") { try { if (typeof App !== "undefined" && App && App.backupAuto) App.backupAuto({ gestao: true }); } catch (kb) {} }
return jb ? db : null;
},
salvarVarios: function (bb, cb, db, eb) {
var fb = Util.arr(db);
if (!fb.length) return 0;
var gb = this.listar(bb, cb);
var hb = Object.create(null);
for (var ib = 0; ib < gb.length; ib++) if (gb[ib] && gb[ib].id != null) hb[String(gb[ib].id)] = ib;
var jb = Ya[cb], kb = 0;
for (var lb = 0; lb < fb.length; lb++) {
var mb = fb[lb];
if (!mb || typeof mb !== "object") continue;
if (!mb.id) mb.id = Util.uid(cb.slice(0, 3));
if (!(eb && mb.atualizadoEm)) mb.atualizadoEm = Util.agoraISO();
if (!mb.criadoEm) mb.criadoEm = mb.atualizadoEm;
if (jb) jb(mb);
var nb = String(mb.id), ob = hb[nb];
if (ob != null) gb[ob] = mb; else { hb[nb] = gb.length; gb.push(mb); }
kb++;
}
if (!kb) return 0;
var pb = this.adapter.gravar(bb, cb, gb);
if (pb && cb !== "_lapides") { try { if (typeof App !== "undefined" && App && App.backupAuto) App.backupAuto({ gestao: true }); } catch (qb) {} }
return pb ? kb : 0;
},
excluir: function (bb, cb, db) {
var eb = this.listar(bb, cb).filter(function (hb) { return hb.id !== db; });
var fb = this.adapter.gravar(bb, cb, eb);
var gb = fb ? null : this.ilegivel(bb, cb);
if (gb && gb.bloqueia) return false;
this.lapidar(bb, cb, db);
return fb !== false;
},
temGravacaoPendente: function () {
var bb;
for (bb in H.fila) if (Object.prototype.hasOwnProperty.call(H.fila, bb) && H.fila[bb] && (H.fila[bb].voo || H.fila[bb].pend)) return true;
for (bb in H.pendentes) if (Object.prototype.hasOwnProperty.call(H.pendentes, bb)) return true;
return false;
},
gravarNaSaida: function (bb) { H.saindo = true; try { return bb(); } finally { H.saindo = false; } },
aguardarGravacoes: function (bb) {
var cb = Date.now(), db = bb > 0 ? bb : 4000, eb = this;
function fb() { return eb.temGravacaoPendente(); }
return new Promise(function (gb) {
(function hb() {
if (!fb()) { gb(true); return; }
if (Date.now() - cb >= db) { gb(false); return; }
setTimeout(hb, 40);
})();
});
},
gravacoes: function () { return i; },
lerPrefs: function (bb) { return this.adapter.ler(bb, "prefs", {}); },
salvarPrefs: function (bb, cb) { this.adapter.gravar(bb, "prefs", cb); },
lerBaseSinapi: function (bb) { return this._bigGet(bb, "sinapi_base") || null; },
temBaseSinapi: function (bb) {
var cb = this.lerBaseSinapi(bb);
return !!(cb && cb.dados && cb.dados.length);
},
salvarBaseSinapi: function (bb, cb) {
this._bigSet(bb, "sinapi_base", cb);
return { ok: true };
},
apagarBaseSinapi: function (bb) { this._bigDel(bb, "sinapi_base"); },
lerBasesExtras: function (bb) { return this._bigGet(bb, "bases_extras") || []; },
salvarBasesExtras: function (bb, cb) { this._bigSet(bb, "bases_extras", cb); return true; },
saude: function (bb) {
var cb = this.listarOrcamentos(bb);
var db = 0, eb = [];
try {
for (var fb in localStorage) {
if (localStorage.hasOwnProperty(fb) && fb.indexOf(b + ":") === 0) {
var gb = (localStorage.getItem(fb) || "").length;
db += gb;
var hb = fb.indexOf(d);
var ib = hb > 0 ? fb.slice(0, hb).split(":").pop() + " (cópia ilegível guardada)" : fb.split(":").pop();
eb.push({ chave: ib, kb: Math.round(gb / 1024) });
}
}
} catch (lb) {}
eb.sort(function (lb, mb) { return mb.kb - lb.kb; });
var jb = Math.min(100, Math.round(db / (5 * 1024 * 1024) * 100));
var kb = [];
try { kb = JSON.parse(localStorage.getItem(b + ":migracoes") || "[]"); } catch (lb) {}
return { orcamentos: cb.length, tamanhoKB: Math.round(db / 1024), usoPct: jb,
migracoes: kb.length, schemaVersao: CONFIG.schemaVersao, idb: this.discoEstado(bb),
ilegiveis: this.ilegiveis(bb), quarentenas: this.quarentenas(bb),
maiores: eb.slice(0, 5) };
}
};
a.Store = ab;
})(window);
