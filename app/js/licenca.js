/*RA:f2d91aa4eef995c94af300801c6422ed:b7476833ef146d624b3308d868cf8ffe*/
(function (a) {
"use strict";
var b = 7 * 24 * 3600 * 1000;
var c = 7 * 24 * 3600 * 1000;
var d = "orcapro:licenca";
function e() { return new Date().getTime(); }
function f(h) {
if (h <= 0) return "encerrado";
var i = Math.floor(h / 86400000), j = Math.floor((h % 86400000) / 3600000), k = Math.floor((h % 3600000) / 60000);
if (i > 0) return i + "d " + j + "h";
return j > 0 ? (j + "h" + (k < 10 ? "0" : "") + k) : (k + "min");
}
var g = {
_ler: function () { try { return JSON.parse(localStorage.getItem(d) || "null"); } catch (h) { return null; } },
_gravar: function (h) { try { localStorage.setItem(d, JSON.stringify(h)); } catch (i) {} },
chave: function () { var h = this._ler() || {}; return h.chave || ""; },
_modoVisor: function () {
try {
if (typeof location === "undefined") return false;
var h = String(location.search || ""), i = String(location.hash || "");
if (/[?&]demo=1/.test(h)) return true;
if (/^#placa=[a-z2-9]{6,16}/.test(i)) return true;
if (/[?&]t=[a-f0-9]{12,40}/.test(i + h) && /(^|[#&/])rv\b/i.test(i || h)) return true;
} catch (j) {}
return false;
},
sincronizarDevice: function () {
try {
if (this._modoVisor()) return;
if (typeof fetch === "undefined" || typeof localStorage === "undefined") return;
var h = null; try { h = localStorage.getItem("orcapro:deviceid"); } catch (i) {}
fetch("/__device" + (h ? "?seed=" + encodeURIComponent(h) : ""))
.then(function (i) { return i.json(); })
.then(function (i) {
if (!i || !i.ok || !i.id) return;
try { if (localStorage.getItem("orcapro:deviceid") !== i.id && !h) localStorage.setItem("orcapro:deviceid", i.id); } catch (j) {}
})["catch"](function () {});
} catch (i) {}
try { this._idbDevSync(); } catch (i) {}
},
_cookieDev: function () {
try {
if (typeof document === "undefined") return "";
var h = String(document.cookie || "").match(/(?:^|;\s*)orcapro_dev=([\w-]{8,64})/);
return h ? h[1] : "";
} catch (i) { return ""; }
},
_gravarCookieDev: function (h) {
try { if (typeof document !== "undefined" && h && h !== "nodev") document.cookie = "orcapro_dev=" + h + "; max-age=315360000; path=/; SameSite=Lax"; } catch (i) {}
},
deviceId: function () {
var h = "orcapro:deviceid", i = "", j = true;
if (this._modoVisor()) return "nodev";
try { i = localStorage.getItem(h) || ""; } catch (k) { j = false; }
if (!i) i = this._cookieDev();
if (!i && this._devMem) i = this._devMem;
if (!i) {
if (!j) return "nodev";
i = (a.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2, 12));
try { localStorage.setItem(h, i); } catch (k) { return "nodev"; }
this._devNovo = true;
} else if (j) {
try { if (localStorage.getItem(h) !== i) localStorage.setItem(h, i); } catch (k) {}
}
this._gravarCookieDev(i);
return i;
},
_idbDev: function (h) {
try {
if (typeof indexedDB === "undefined") { h(""); return; }
var i = indexedDB.open("orcapro-ident", 1);
i.onupgradeneeded = function () { try { i.result.createObjectStore("k"); } catch (j) {} };
i.onerror = function () { h(""); };
i.onsuccess = function () {
try {
var j = i.result.transaction("k", "readonly").objectStore("k").get("deviceid");
j.onsuccess = function () { h(typeof j.result === "string" ? j.result : ""); };
j.onerror = function () { h(""); };
} catch (k) { h(""); }
};
} catch (j) { h(""); }
},
_idbGravarDev: function (h) {
try {
if (typeof indexedDB === "undefined" || !h || h === "nodev") return;
var i = indexedDB.open("orcapro-ident", 1);
i.onupgradeneeded = function () { try { i.result.createObjectStore("k"); } catch (j) {} };
i.onsuccess = function () { try { i.result.transaction("k", "readwrite").objectStore("k").put(h, "deviceid"); } catch (j) {} };
} catch (j) {}
},
_idbDevSync: function () {
var h = this;
this._idbDev(function (i) {
try {
var j = h.deviceId();
if (i && i !== j) {
var k = h._ler() || {};
if ((h._devNovo || j === "nodev") && !(k.verificado && k.deviceId === j)) {
try { localStorage.setItem("orcapro:deviceid", i); } catch (l) { h._devMem = i; }
h._gravarCookieDev(i); h._devNovo = false;
} else h._idbGravarDev(j);
} else if (!i && j !== "nodev") h._idbGravarDev(j);
} catch (l) {}
});
},
_fnv: function (h, i) {
var j = i >>> 0, k;
for (k = 0; k < h.length; k++) { j ^= h.charCodeAt(k); j = (j + ((j << 1) + (j << 4) + (j << 7) + (j << 8) + (j << 24))) >>> 0; }
return ("00000000" + j.toString(16)).slice(-8);
},
_fp: function () {
try {
var h = (typeof navigator !== "undefined") ? navigator : {}, i = (typeof screen !== "undefined") ? screen : {};
var j = [h.userAgent, h.language, h.platform, i.width + "x" + i.height + "x" + i.colorDepth, new Date().getTimezoneOffset(), h.hardwareConcurrency, h.deviceMemory].join("|");
return this._fnv(j, 2166136261) + this._fnv(j, 5381);
} catch (k) { return ""; }
},
_hw: function (h) {
var i = this;
if (this._hwCache !== undefined) { h(this._hwCache); return; }
try {
if (typeof fetch === "undefined") { h(null); return; }
var j = false, k = function (m) { if (j) return; j = true; i._hwCache = m; h(m); };
var l = setTimeout(function () { k(null); }, 8000); if (l && l.unref) l.unref();
fetch("/__hw").then(function (m) { return m.ok ? m.json() : null; })
.then(function (m) { k(m && m.ok ? { hw: m.hw || "", hwm: m.hwm || "" } : null); })["catch"](function () { k(null); });
} catch (m) { h(null); }
},
_servidor: function () { return (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : ""; },
_ehV2: function (h) { return String(h || "").indexOf("v2.") === 0; },
_lerExpDe: function (h) {
try {
var i = String(h || "").trim(), j;
if (i.indexOf("v2.") === 0) {
var k = i.split("."); if (k.length !== 3) return null;
j = k[1].replace(/-/g, "+").replace(/_/g, "/"); while (j.length % 4) j += "=";
} else {
var l = i.lastIndexOf("-"); if (l < 0) return null;
j = i.slice(0, l);
}
var m = (typeof atob !== "undefined") ? atob(j) : Buffer.from(j, "base64").toString();
var n = m.split("|");
return { email: n[0], exp: parseInt(n[1], 10) || 0, tier: n[2] || "" };
} catch (o) { return null; }
},
TIERS: ["base", "plus", "bim"],
TIER_MODELA: "modela",
_maiorTier: function (h, i) {
var j = this.TIERS;
var k = j.indexOf(String(h || "").toLowerCase());
var l = j.indexOf(String(i || "").toLowerCase());
if (k < 0 && l < 0) return String(h || i || "");
return (l > k) ? j[l] : (k >= 0 ? j[k] : j[l]);
},
_aplicarEquipe: function (h, i) {
if (!i || Number(i.equipeV) !== 1) return false;
var j = i.tipoLicenca == null ? "" : String(i.tipoLicenca);
if (j && j !== "equipe" && j !== "titular") return false;
var k = function (s) { s = parseInt(s, 10); return (s >= 0 && s <= 999) ? s : null; };
var l = function () { return JSON.stringify([h.tipoLicenca || "", h.usuariosMax, h.equipe || null, h.dispositivosMax || null, h.upgrade || null]); };
var m = l();
if (j === "equipe") {
h.tipoLicenca = "equipe"; h.usuariosMax = k(i.usuariosMax) || 0; delete h.equipe;
h.dispositivosMax = k(i.dispositivosMax);
var n = (i.upgrade && typeof i.upgrade === "object") ? i.upgrade : null;
h.upgrade = n ? { nome: String(n.nome || ""), valor: Number(n.valor) || 0, periodo: String(n.periodo || "") } : null;
var o = String(i.whatsapp || "").replace(/\D/g, "");
if (o) h.whatsappRA = o;
} else if (j === "titular") {
var p = i.equipe || {}, q = k(p.max) || 0, r = k(p.independentes) || 0;
h.tipoLicenca = "titular";
h.equipe = this._equipeDe(p);
h.usuariosMax = (k(i.usuariosMax) != null) ? k(i.usuariosMax) : Math.max(0, q - r);
delete h.dispositivosMax; delete h.upgrade;
} else {
delete h.tipoLicenca; delete h.usuariosMax; delete h.equipe; delete h.dispositivosMax; delete h.upgrade;
}
h.equipeEm = e();
return m !== l();
},
_equipeDe: function (h) {
h = h || {};
var i = function (l) { l = parseInt(l, 10); return (l >= 0 && l <= 999) ? l : null; };
var j = i(h.max) || 0, k = { max: j, independentes: i(h.independentes) || 0, empresa: i(h.empresa), dispositivos: i(h.dispositivos) || 3 };
if (i(h.indepMax) != null && i(h.indepMax) < j) k.indepMax = i(h.indepMax);
if (i(h.usuariosPorIndependente)) k.usuariosPorIndependente = i(h.usuariosPorIndependente);
return k;
},
_com: function (h, i) {
var j = (i && (i.tipoLicenca === "equipe" || i.tipoLicenca === "titular")) ? i.tipoLicenca : "";
h.tipoLicenca = j;
h.usuariosMax = j === "equipe" ? (Number(i.usuariosMax) || 0) : ((j === "titular" && typeof i.usuariosMax === "number") ? i.usuariosMax : null);
h.equipe = j === "titular" ? (i.equipe || null) : null;
h.dispositivosMax = j === "equipe" ? (i.dispositivosMax || null) : null;
h.upgrade = j === "equipe" ? (i.upgrade || null) : null;
h.whatsappRA = (i && i.whatsappRA) || "";
return h;
},
_aplicarRenovacao: function (h, i) {
if (!i || Number(i.renovV) !== 1) return false;
var j = Number(h.renovadaAte) || 0, k = Number(i.expiraRenovada) || 0;
if (k > 0) h.renovadaAte = k; else delete h.renovadaAte;
return (Number(h.renovadaAte) || 0) !== j;
},
_expEfetiva: function (h, i) {
var j = (i && i.exp) || 0;
return (j > 0 && Number(h.renovadaAte) > j) ? Number(h.renovadaAte) : j;
},
_aplicarModulos: function (h, i) {
if (!i || !Array.isArray(i.modulos)) return false;
var j = JSON.stringify(h.modulosServidor || null), k = [];
i.modulos.forEach(function (l) { l = String(l || "").trim().toLowerCase(); if (l && k.indexOf(l) < 0) k.push(l); });
h.modulosServidor = k;
return JSON.stringify(k) !== j;
},
modulosExtras: function () {
try {
var h = this._ler() || {};
if (!h.chave || !h.verificado || !Array.isArray(h.modulosServidor) || !h.modulosServidor.length) return [];
var i = this._lerExpDe(h.chave), j = this._expEfetiva(h, i);
if (j && j < e()) return [];
if (h.deviceId && h.deviceId !== this.deviceId()) return [];
if (!(e() < (h.validadoEm || 0) + c)) return [];
if (this._suspensaPorCobranca(h.chave)) return [];
return h.modulosServidor.slice();
} catch (k) { return []; }
},
_aplicarTier: function (h, i) {
if (!i || !i.tier) return;
h.tierServidor = Number(i.tierPorAparelho) === 1 ? String(i.tier) : this._maiorTier(h.tierServidor, i.tier);
},
_ativarLocal: function (h, i, j) {
var k = this._ler() || {}, l = String(h).trim();
if (k.chave && k.chave !== l) { delete k.tipoLicenca; delete k.usuariosMax; delete k.equipe; delete k.dispositivosMax; delete k.upgrade; delete k.equipeEm; delete k.usoInformadoEm; delete k.renovadaAte; delete k.modulosServidor; }
k.chave = l; k.email = i.email; k.expira = i.expira;
this._aplicarTier(k, i);
k.ativadoEm = e(); k.deviceId = this.deviceId();
k.verificado = !!j; if (j) k.validadoEm = e();
this._aplicarEquipe(k, i);
this._aplicarRenovacao(k, i);
this._aplicarModulos(k, i);
this._gravar(k);
},
ativarOnline: function (h, i) {
var j = this, k = String(h || "").trim();
if (!this._ehV2(k)) { i({ ok: false, erro: "Chave inválida." }); return; }
var l = this._servidor();
if (!l || typeof fetch === "undefined") { i({ ok: false, erro: "Ative com a internet ligada — a licença é validada no servidor." }); return; }
fetch(l + "/api/ativar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: k, deviceId: this.deviceId() }) })
.then(function (m) { return m.json(); })
.then(function (m) {
if (m && m.ok) { j._ativarLocal(k, m, true); i({ ok: true, email: m.email, expira: m.expira, tier: m.tier || "", tipoLicenca: m.tipoLicenca || "" }); }
else i({ ok: false, erro: (m && m.erro) || "Não foi possível ativar." });
}, function () { i({ ok: false, erro: "Sem conexão com o servidor de licença. Tente novamente com a internet." }); });
},
revalidar: function (h) {
h = h || function () {};
var i = this, j = this._ler() || {};
if (!j.chave || !j.verificado) { h({ ok: true, skip: true }); return; }
var k = this._servidor(); if (!k || typeof fetch === "undefined") { h({ ok: true, offline: true }); return; }
fetch(k + "/api/ativar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: j.chave, deviceId: this.deviceId() }) })
.then(function (l) { return l.json(); })
.then(function (l) {
if (l && l.ok) {
j.validadoEm = e(); j.email = l.email; j.expira = l.expira;
i._aplicarTier(j, l);
var m = i._aplicarEquipe(j, l);
var n = i._aplicarRenovacao(j, l);
var o = i._aplicarModulos(j, l);
i._gravar(j); h({ ok: true, tier: j.tierServidor || "", mudouEquipe: m, mudouRenovacao: n, mudouModulos: o, tipoLicenca: j.tipoLicenca || "" });
}
else if (l && l.bloqueado) { try { localStorage.removeItem(d); } catch (r) {} h({ ok: false, bloqueado: true, erro: l.erro }); }
else {
var p = false;
if (l && Number(l.renovV) === 1) p = i._aplicarRenovacao(j, l);
else if (l && /expirad/i.test(String(l.erro || "")) && j.renovadaAte) {
var q = i._lerExpDe(j.chave);
if (q && q.exp > 0 && q.exp < e()) { delete j.renovadaAte; p = true; }
}
if (p) i._gravar(j);
h({ ok: true, mudouRenovacao: p });
}
}, function () { h({ ok: true, offline: true }); });
},
_veredito: function () {
try { var h = JSON.parse(localStorage.getItem("orcapro:testectl") || "null"); return (h && typeof h === "object") ? h : null; } catch (i) { return null; }
},
_gravarVeredito: function (h) { try { localStorage.setItem("orcapro:testectl", JSON.stringify(h)); } catch (i) {} },
_aplicarVeredito: function (h) {
if (!h || h.semVeredito || h.pago || h.desligado) return false;
var i = h.expirado === true && Number(h.trialInicio) > 0;
if (h.ok !== true && !i) return false;
var j = this._veredito(), k = j || {}, l = false;
if (Number(h.trialInicio) > 0) {
var m = Number(h.trialInicio);
k = { inicio: m, fim: Number(h.trialFim) > m ? Number(h.trialFim) : m + b, expirado: h.expirado === true, motivo: String(h.motivo || ""),
confirmado: h.confirmado === true, validado: h.validado !== false, falta: (h.falta && h.falta.length !== undefined) ? h.falta : [],
precisaConfirmar: h.precisaConfirmar === true, diasUsados: Number(h.diasUsados) || 0, em: e() };
try { var n = this._ler() || {}; if (!n.trialServidor || m < n.trialServidor) { n.trialServidor = m; this._gravar(n); } } catch (o) {}
l = !j || j.inicio !== k.inicio || j.fim !== k.fim || j.expirado !== k.expirado || j.motivo !== k.motivo ||
j.validado !== k.validado || j.precisaConfirmar !== k.precisaConfirmar;
} else if (h.precisaConfirmar === true) {
l = !j || j.precisaConfirmar !== true || Number(j.inicio) > 0;
k = { precisaConfirmar: true, falta: h.falta || ["telefone", "email"], em: e() };
}
else return false;
this._gravarVeredito(k);
return l;
},
_regTeste: function () { try { return JSON.parse(localStorage.getItem("orcapro:trialreg") || "null"); } catch (h) { return null; } },
_idsTeste: function (h) {
var i = this, j = this.deviceId();
this._hw(function (k) {
var l = { ctl: 2, fp: i._fp() };
if (j && j !== "nodev") l.deviceId = j;
if (k) { if (k.hw) l.hw = k.hw; if (k.hwm) l.hwm = k.hwm; }
try { if (typeof CONFIG !== "undefined" && CONFIG.versao) l.v = CONFIG.versao; } catch (m) {}
h(l);
});
},
_postTeste: function (h, i, j) {
var k = this._servidor();
if (!k || typeof fetch === "undefined") { j(null); return; }
var l = false, m = null, n = function (o) { if (l) return; l = true; try { clearTimeout(m); } catch (p) {} j(o); };
m = setTimeout(function () { n(null); }, 15000); if (m && m.unref) m.unref();
try {
fetch(k + h, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(i) })
.then(function (o) {
return o.json().then(function (p) { return p; }, function () { return o && o.status === 404 ? { ok: true, desligado: true } : null; });
}).then(function (o) { n(o || null); }, function () { n(null); });
} catch (o) { n(null); }
},
registrarTeste: function (h) {
h = h || function () {};
try {
var i = this;
if (!this._servidor() || typeof fetch === "undefined") { h(null, false); return; }
this._idsTeste(function (j) {
var k = i._regTeste() || {}, l = i._ler() || {};
if (k.telefone) j.telefone = String(k.telefone);
if (k.email) j.email = String(k.email);
if (k.nome) j.nome = String(k.nome);
if (l.chave) j.chave = l.chave;
i._postTeste("/api/teste", j, function (m) {
var n = i._aplicarVeredito(m);
try { if (m && m.ok) localStorage.setItem("orcapro:teste_pingado", "1"); } catch (o) {}
try { if (m && m.ok) i.reenviarInteresseTeste(); } catch (o) {}
h(m, n);
});
});
} catch (j) { h(null, false); }
},
enviarInteresseTeste: function (h, i) {
i = i || function () {};
try {
var j = this, k = (h || []).filter(function (l) { return typeof l === "string"; });
if (!k.length) { i(null); return; }
this._idsTeste(function (l) {
l.interesses = k;
j._postTeste("/api/teste/interesse", l, function (m) {
try { if (m && m.ok && m.registrado === true) localStorage.setItem("orcapro:interesse_enviado", JSON.stringify(k)); } catch (n) {}
i(m);
});
});
} catch (l) { i(null); }
},
reenviarInteresseTeste: function () {
try {
if (typeof Perfis === "undefined" || !Perfis.interessesTeste) return;
var h = Perfis.interessesTeste();
if (!h.length) return;
var i = null; try { i = localStorage.getItem("orcapro:interesse_enviado"); } catch (j) {}
if (i === JSON.stringify(h)) return;
this.enviarInteresseTeste(h);
} catch (j) {}
},
canaisTeste: function (h) {
this._postTeste("/api/teste/canais", { ctl: 2 }, function (i) {
if (i && i.desligado) { h({ desligado: true }); return; }
h(i && i.ok && i.canais ? i.canais : null);
});
},
pedirCodigoTeste: function (h, i) {
var j = this;
this._idsTeste(function (k) {
k.canal = h.canal === "telefone" ? "telefone" : "email"; k.destino = h.destino;
k.nome = h.nome || ""; k.telefone = h.telefone || ""; k.email = h.email || "";
j._postTeste("/api/teste/codigo", k, function (l) { try { j._aplicarVeredito(l); } catch (m) {} i(l); });
});
},
confirmarCodigoTeste: function (h, i) {
var j = this;
this._idsTeste(function (k) {
k.canal = h.canal === "telefone" ? "telefone" : "email"; k.destino = h.destino; k.codigo = h.codigo;
k.nome = h.nome || ""; k.telefone = h.telefone || ""; k.email = h.email || ""; k.ref = h.ref || "";
j._postTeste("/api/teste/confirmar", k, function (l) { try { j._aplicarVeredito(l); } catch (m) {} i(l); });
});
},
acompanharTelefoneTeste: function (h, i) {
var j = this;
this._idsTeste(function (k) {
k.canal = "telefone"; k.destino = h.destino; k.codigo = h.codigo; k.ref = h.ref || "";
k.nome = h.nome || ""; k.telefone = h.telefone || ""; k.email = h.email || "";
j._postTeste("/api/teste/telefone/estado", k, function (l) { try { j._aplicarVeredito(l); } catch (m) {} i(l); });
});
},
iniciarFluxoAntigo: function () {
var h = e();
this._gravarVeredito({ inicio: h, fim: h + b, expirado: false, motivo: "ok", confirmado: false, validado: true, falta: [], precisaConfirmar: false, diasUsados: 0, em: h, antigo: true });
},
testePendente: function () { try { var h = this.status(); return !!(h && h.trial && h.pendente); } catch (i) { return false; } },
testeEncerrado: function () { try { var h = this.status(); return !!(h && h.trial && h.expirado); } catch (i) { return false; } },
emitirIndependente: function (h, i, j, k) {
var l = this, m = this._servidor(), n = this._ler() || {};
if (!m || !n.chave || typeof fetch === "undefined") { k({ ok: false, erro: "Emitir licença independente precisa de internet." }); return; }
var o = { chave: n.chave, nome: h, email: i };
if (typeof j === "number" && j >= 0) o.usuariosEmpresa = j;
fetch(m + "/api/licenca/filha", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(o) })
.then(function (p) { return p.json(); })
.then(function (p) {
if (p && p.ok) {
var q = l._ler() || {};
if (q.tipoLicenca === "titular" && q.equipe) {
if (typeof p.emitidas === "number") q.equipe.independentes = p.emitidas;
if (typeof p.max === "number") q.equipe.max = p.max;
if (typeof p.empresa === "number") q.equipe.empresa = p.empresa;
if (typeof p.indepMax === "number" && p.indepMax < (q.equipe.max || 0)) q.equipe.indepMax = p.indepMax;
q.usuariosMax = Math.max(0, (q.equipe.max || 0) - (q.equipe.independentes || 0));
l._gravar(q);
}
}
k(p || { ok: false, erro: "Resposta vazia do servidor de licença." });
}, function () { k({ ok: false, erro: "Sem conexão com o servidor de licença. Tente de novo com a internet." }); });
},
informarUso: function (h) {
try {
var i = this, j = this._ler() || {}, k = this._servidor();
if (j.tipoLicenca !== "titular" || !j.chave || !k || typeof fetch === "undefined") return;
var l = parseInt(h, 10); if (!(l >= 0 && l <= 999)) return;
if (j.equipe && j.equipe.empresa === l && j.usoInformadoEm) return;
fetch(k + "/api/licenca/uso", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: j.chave, usuariosEmpresa: l }) })
.then(function (m) { return m.json(); })
.then(function (m) {
if (!m || !m.ok || m.ignorado) return;
var n = i._ler() || {}; if (n.tipoLicenca !== "titular") return;
if (m.equipe) n.equipe = i._equipeDe(m.equipe);
if (typeof m.usuariosMax === "number") n.usuariosMax = m.usuariosMax;
n.usoInformadoEm = e(); i._gravar(n);
})["catch"](function () {});
} catch (m) {}
},
atualizarEquipe: function (h, i) {
i = i || function () {};
try {
var j = this, k = this._ler() || {}, l = this._servidor(), m = parseInt(h, 10);
if (k.tipoLicenca !== "titular" || !k.chave || !l || typeof fetch === "undefined" || !(m >= 0 && m <= 999)) { i(null); return; }
var n = false, o = function (p) { if (!n) { n = true; i(p); } };
setTimeout(function () { o(null); }, 6000);
fetch(l + "/api/licenca/uso", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: k.chave, usuariosEmpresa: m }) })
.then(function (p) { return p.json(); })
.then(function (p) {
if (!p || !p.ok || p.ignorado || !p.equipe) { o(null); return; }
var q = j._ler() || {}; if (q.tipoLicenca !== "titular") { o(null); return; }
q.equipe = j._equipeDe(p.equipe);
if (typeof p.usuariosMax === "number") q.usuariosMax = p.usuariosMax;
q.usoInformadoEm = e(); j._gravar(q);
o(q.equipe);
}, function () { o(null); });
} catch (p) { i(null); }
},
listarIndependentes: function (h) {
var i = this._servidor(), j = this._ler() || {};
if (!i || !j.chave || typeof fetch === "undefined") { h({ ok: false, erro: "A lista precisa de internet." }); return; }
fetch(i + "/api/licenca/filhas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: j.chave }) })
.then(function (k) { return k.json(); })
.then(function (k) { h(k || { ok: false, erro: "Resposta vazia do servidor de licença." }); }, function () { h({ ok: false, erro: "Sem conexão com o servidor de licença." }); });
},
_suspensaPorCobranca: function (h) {
try {
var i = JSON.parse(localStorage.getItem("orcapro:cobranca") || "null");
return !!(i && i.suspensa === true && i.chaveRef && i.chaveRef === String(h || "").slice(-16));
} catch (j) { return false; }
},
tierDaLicenca: function () {
var h = this._ler() || {};
if (!h.chave || !h.verificado) return "";
var i = this._lerExpDe(h.chave);
return String(this._maiorTier((i && i.tier) || "", h.tierServidor || "")).toLowerCase();
},
soModela: function () {
return this.tierDaLicenca() === this.TIER_MODELA;
},
status: function () {
var h = this._ler() || {};
if (h.chave) {
var i = this._lerExpDe(h.chave);
var j = this._expEfetiva(h, i);
var k = !!(j && j < e());
if (h.verificado) {
if (k) return this._com({ ativo: false, trial: false, expirada: true, expira: j, email: (h.email || (i && i.email)) }, h);
if (h.deviceId && h.deviceId !== this.deviceId()) return this._com({ ativo: false, trial: false, outroDispositivo: true }, h);
var l = j ? Math.ceil((j - e()) / 86400000) : null;
if (e() < (h.validadoEm || 0) + c) {
var m = this._com({ ativo: true, trial: false, email: h.email, expira: h.expira, diasRestantes: l,
tier: this._maiorTier((i && i.tier) || "", h.tierServidor || "") }, h);
if (this._suspensaPorCobranca(h.chave)) m.suspensa = true;
return m;
}
return this._com({ ativo: false, trial: false, revalidar: true, email: h.email, diasRestantes: l }, h);
}
}
var n = h.trialServidor || h.trialInicio;
var o = n ? n + b : 0;
var p = this._veredito(), q = false, r = "", s = false, t = [];
if (p && Number(p.inicio) > 0) {
n = Number(p.inicio);
o = Number(p.fim) > n ? Number(p.fim) : n + b;
q = p.expirado === true;
r = String(p.motivo || "");
s = p.validado === false;
t = p.falta || [];
} else if ((p && p.precisaConfirmar === true) || !n) {
return this._com({ ativo: false, trial: true, expirado: false, pendente: true, expira: 0, restanteMs: 0, rotulo: "aguardando confirmação",
testeMotivo: "confirmar", testeValidar: false, testeFalta: (p && p.falta) || ["telefone", "email"] }, {});
}
var u = o - e();
var v = q || u <= 0;
return this._com({ ativo: !v, trial: true, expira: o, expirado: v, restanteMs: v ? 0 : Math.max(0, u), rotulo: f(v ? 0 : u),
testeMotivo: r, testeValidar: s && !v, testeFalta: t }, {});
}
};
a.Licenca = g;
try { if (typeof window !== "undefined") g.sincronizarDevice(); } catch (h) {}
if (typeof module !== "undefined" && module.exports) { module.exports = g; }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
