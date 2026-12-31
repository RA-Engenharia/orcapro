/*RA:f3c08534e67e655e467af442ce6b8bd1:6b765ac550fad2db8109198022a27658*/
(function (a) {
"use strict";
var b = "http://localhost:3040";
var c = {
backend: b,
_get: function (d) {
return fetch(b + d).then(function (e) { if (!e.ok) throw new Error("HTTP " + e.status); return e.json(); });
},
online: function () { return this._get("/health").then(function (d) { return !!(d && d.ok); }).catch(function () { return false; }); },
_normComp: function (d) {
var e = String(d || "").match(/^(\d{2})\/(\d{4})$/);
return e ? e[2] + "-" + e[1] : String(d || "");
},
fmtComp: function (d) {
var e = String(this._normComp(d)).match(/^(\d{4})-(\d{2})$/);
return e ? e[2] + "/" + e[1] : (String(d || "") || "—");
},
fmtData: function (d) {
var e = String(d || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
return e ? e[3] + "/" + e[2] + "/" + e[1] : "—";
},
_ultimoStatus: null,
statusServidor: function () {
var d = this;
return fetch(CONFIG.licencaServer + "/api/bases-status", { cache: "no-store" })
.then(function (e) { if (!e.ok) throw new Error("HTTP " + e.status); return e.json(); })
.then(function (e) { d._ultimoStatus = e; return e; });
},
_basePropriaDoCliente: function () {
try {
var d = (typeof Store !== "undefined" && Store.lerBaseSinapi) ? Store.lerBaseSinapi(Auth.empresaId()) : null;
return !!(d && d.dados && d.dados.length && !this.ehBaseOficial(d));
} catch (e) { return false; }
},
ehBaseOficial: function (d) {
if (!d) return false;
if (d._origem === "atualizacao-oficial") return true;
if (d._origem) return false;
return String(d.tipo || "") === "composicoes" && /^https?:\/\/(www\.)?caixa\.gov\.br\//i.test(String(d.fonte || ""));
},
planoExtras: function (d, e, f, g) {
var h = [];
(e || []).forEach(function (i) {
if (!i || !i.chaveStatus || i.principal || i.id === "SINAPI") return;
var j = f && f[i.chaveStatus];
if (!j || !j.competencia) return;
var k = (d || []).filter(function (l) { return String((l && l.fonte) || "").toUpperCase() === i.id; })[0];
if (!k || !k.competencia) return;
if (k.sel && k.sel.competencia) return;
if (g(j.competencia, k.competencia) !== 1) return;
h.push({ id: i.id, nome: i.nome, sel: k.sel || null, de: k.competencia, para: j.competencia, pesoMb: i.pesoMb || 0 });
});
return h;
},
CHAVE_DIA_EXTRAS: "orcapro:bases:check-extras",
CHAVE_EXTRAS: "orcapro:bases:extras",
ultimaVarreduraExtras: function () {
try { return JSON.parse(localStorage.getItem(this.CHAVE_EXTRAS) || "null"); } catch (d) { return null; }
},
_varrerExtras: function (d) {
var e = this;
try { if (localStorage.getItem(e.CHAVE_DIA_EXTRAS) === d) return Promise.resolve(null); } catch (f) { return Promise.resolve(null); }
if (typeof Bases === "undefined" || typeof BasesCat === "undefined" || !Bases.instalar) return Promise.resolve(null);
return e.statusServidor().then(function (f) {
var g = e.planoExtras(Bases.lista(), BasesCat.CATALOGO, f, function (j, k) { return BasesCat.cmpVersao(j, k); });
var h = { dia: d, itens: [] };
var i = Promise.resolve();
g.forEach(function (j) {
i = i.then(function () {
return Bases.instalar(j.id, j.sel, { pesoMb: j.pesoMb, ctx: { servidor: f } }).then(function (k) {
h.itens.push({ id: j.id, nome: j.nome, de: j.de, para: (k && k.competencia) || j.para, ok: true, itens: (k && k.total) || 0 });
}, function (k) {
h.itens.push({ id: j.id, nome: j.nome, de: j.de, para: j.para, ok: false, erro: (k && k.message) || "falha" });
});
});
});
return i.then(function () {
try { localStorage.setItem(e.CHAVE_EXTRAS, JSON.stringify(h)); } catch (k) {}
try { localStorage.setItem(e.CHAVE_DIA_EXTRAS, d); } catch (k) {}
var j = h.itens.filter(function (k) { return k.ok; });
if (j.length && typeof UI !== "undefined" && UI.toast) {
UI.toast("Tabelas atualizadas sozinhas: " + j.map(function (k) {
return k.nome + " " + e.fmtComp(k.de) + " → " + e.fmtComp(k.para);
}).join(" · ") + ".", "ok");
}
return h;
});
}).catch(function () { return null; });
},
atualizarSinapi: function (d) {
var e = this;
var f = String((a.App && a.App._baseUf) || Sinapi.uf || CONFIG.sinapi.ufPadrao).toUpperCase();
if (e._basePropriaDoCliente()) {
d({ ok: true, atualizou: false, basePropria: true, de: e._normComp(Sinapi.competencia) });
return;
}
var g = (a.App && a.App._ufReq != null) ? a.App._ufReq : null;
var h = function () { return a.App && g !== null && a.App._ufReq !== g; };
e.statusServidor().then(function (i) {
var j = i && i.sinapi;
if (!j || !j.competencia) { d({ ok: false, erro: "o servidor não informou a SINAPI" }); return; }
var k = e._normComp(Sinapi.competencia);
if (String(j.competencia) <= String(k)) {
d({ ok: true, atualizou: false, de: k, para: j.competencia, publicadoEm: j.publicadoEm });
return;
}
var l = CONFIG.licencaServer + "/analitico/sinapi-" + f + "-" + j.competencia + ".json";
fetch(l, { cache: "no-store" }).then(function (m) {
if (!m.ok) throw new Error("HTTP " + m.status);
return m.json();
}).then(function (m) {
if (h()) { d({ ok: false, erro: "você trocou de estado durante o download — verifique de novo" }); return; }
if (!(m && m.dados && m.dados.length > 0 && String(m.uf || "").toUpperCase() === f)) throw new Error("pacote do servidor inválido");
m._origem = "atualizacao-oficial";
Sinapi.carregarDe(m);
try { if (typeof Store !== "undefined" && Store.salvarBaseSinapi) Store.salvarBaseSinapi(Auth.empresaId(), m); } catch (n) {}
if (a.App) {
a.App._baseUf = f;
if (String(j.competencia) > String(CONFIG.sinapi.competenciaPadrao || "")) {
a.App._analiticoArquivo = CONFIG.licencaServer + "/analitico/sinapi-" + f + "-analitico.json";
}
if (typeof Analitico !== "undefined" && Analitico.reset) Analitico.reset();
}
d({ ok: true, atualizou: true, de: k, para: j.competencia, publicadoEm: j.publicadoEm, itens: Sinapi.resumo().total });
}).catch(function (m) {
d({ ok: false, erro: "não consegui baixar a base nova (" + ((m && m.message) || "falha") + ") — a atual foi mantida" });
});
}).catch(function (i) {
d({ ok: false, erro: "sem conexão com o servidor OrçaPRO (" + ((i && i.message) || "") + ")" });
});
},
CHAVE_DIA: "orcapro:bases:check",
CHAVE_VARR: "orcapro:bases:varredura",
ultimaVarredura: function () {
try { return JSON.parse(localStorage.getItem(this.CHAVE_VARR) || "null"); } catch (d) { return null; }
},
_gravarVarredura: function (d) {
try { localStorage.setItem(this.CHAVE_VARR, JSON.stringify(d)); } catch (e) {}
this._varrFim();
return d;
},
_varr: { estado: "ocioso", promessa: null, resolver: null, extras: null },
_varrNova: function () {
var d = this, e = this._varr;
if (e.estado === "agendada" || e.estado === "rodando") return;
e.promessa = new Promise(function (f) { e.resolver = f; });
},
agendarVarredura: function () { this._varrNova(); this._varr.estado = "agendada"; this._varr.desde = Date.now(); },
_varrIni: function () { this._varrNova(); this._varr.estado = "rodando"; this._varr.desde = Date.now(); this._varr.extras = null; },
_varrFim: function () {
var d = this._varr, e = d.extras;
var f = function () {
d.estado = "pronta"; d.extras = null;
if (d.resolver) { var g = d.resolver; d.resolver = null; g(true); }
};
if (e && typeof e.then === "function") { e.then(f, f); return; }
f();
},
varreduraPendente: function () {
var d = this._varr;
return (d.estado === "agendada" || d.estado === "rodando") && (Date.now() - (d.desde || 0)) < 90000;
},
aguardarVarredura: function (d) {
var e = this._varr, f = this;
return new Promise(function (g) {
if (!f.varreduraPendente()) { g({ estouro: false }); return; }
var h = setTimeout(function () { g({ estouro: true }); }, d > 0 ? d : 40000);
e.promessa.then(function () { clearTimeout(h); g({ estouro: false }); });
});
},
_carimbarDia: function (d) {
try { localStorage.setItem(this.CHAVE_DIA, d); } catch (e) {}
},
checarAuto: function () {
var d = this, e;
d._varrIni();
try {
if (typeof Auth === "undefined" || !Auth.usuario()) { d._varrFim(); return; }
if (a.App && a.App._demo) { d._varrFim(); return; }
e = new Date().toISOString().slice(0, 10);
} catch (h) { d._varrFim(); return; }
try { d._varr.extras = d._varrerExtras(e); } catch (h) { d._varr.extras = null; }
try { if (localStorage.getItem(d.CHAVE_DIA) === e) { d._varrFim(); return; } } catch (h) { d._varrFim(); return; }
var f = "";
try { f = String((a.App && a.App._baseUf) || Sinapi.uf || CONFIG.sinapi.ufPadrao).toUpperCase(); } catch (h) {}
var g = {
dia: e, uf: f,
instalada: d._normComp(typeof Sinapi !== "undefined" ? Sinapi.competencia : ""),
servidor: null, fetcher: null, aplicou: null, erro: ""
};
d.atualizarSinapi(function (h) {
if (h && h.ok) {
d._carimbarDia(e);
g.servidor = { competencia: h.para || null, publicadoEm: h.publicadoEm || "", tinhaNova: !!h.atualizou };
if (h.basePropria) { g.basePropria = true; d._gravarVarredura(g); return; }
if (h.atualizou) {
g.aplicou = { fonte: "servidor", de: h.de, para: h.para, itens: h.itens || 0 };
d._gravarVarredura(g);
if (typeof UI !== "undefined") {
UI.toast("Base SINAPI atualizada sozinha: competência " + d.fmtComp(h.de) + " → " + d.fmtComp(h.para) + " (" + (h.itens || 0).toLocaleString("pt-BR") + " itens).", "ok");
}
return;
}
} else {
g.erro = (h && h.erro) || "o servidor não respondeu";
}
d._varrerEspelho(g, e);
});
},
espelhoBase: function () {
try {
return String((typeof CONFIG !== "undefined" && CONFIG.appWebUrl) || "").replace(/\/$/, "");
} catch (d) { return ""; }
},
_ultimoEspelho: null,
statusEspelho: function () {
var d = this.espelhoBase(), e = this;
if (!d) return Promise.reject(new Error("CONFIG.appWebUrl vazio"));
return fetch(d + "/data/bases-status.json", { cache: "no-store" })
.then(function (f) { if (!f.ok) throw new Error("HTTP " + f.status); return f.json(); })
.then(function (f) { e._ultimoEspelho = f; return f; });
},
mesesAtras: function (d) {
var e = String(this._normComp(d)).match(/^(\d{4})-(\d{2})$/);
if (!e) return null;
var f = new Date();
return (f.getFullYear() - parseInt(e[1], 10)) * 12 + ((f.getMonth() + 1) - parseInt(e[2], 10));
},
_varrerEspelho: function (d, e) {
var f = this;
var g = function () { f._varrerFetcher(d, e); };
if (f._basePropriaDoCliente()) { d.basePropria = true; f._gravarVarredura(d); return; }
var h = d.uf || "MG";
f.statusEspelho().then(function (i) {
var j = i && i.sinapi && i.sinapi.competencia;
var k = (i && i.sinapi && i.sinapi.ufs) || [];
d.espelho = { competencia: j || null, temUf: k.indexOf(h) >= 0 };
var l = f._normComp(typeof Sinapi !== "undefined" ? Sinapi.competencia : "");
if (!j || String(j) <= String(l)) { g(); return; }
if (!d.espelho.temUf) { g(); return; }
f._aplicarEspelho(h, j, d, e, g);
}).catch(function (i) {
d.espelho = { online: false };
g();
});
},
_pegarPacote: function (d) {
if (a.App && a.App._fetchBase) return a.App._fetchBase(d);
var e = (typeof DecompressionStream !== "undefined") && (typeof Response !== "undefined");
var f = function () {
return fetch(d, { cache: "no-store" }).then(function (g) {
if (!g.ok) throw new Error("HTTP " + g.status);
return g.json();
});
};
if (!e || /\.gz$/.test(d)) return f();
return fetch(d + ".gz", { cache: "no-store" }).then(function (g) {
if (!g.ok || !g.body) throw new Error("sem .gz");
return new Response(g.body.pipeThrough(new DecompressionStream("gzip"))).json();
}).catch(f);
},
_nomeAnaliticoEspelho: function (d, e) {
try {
if (a.App && a.App._nomeAnalitico) {
var f = a.App._nomeAnalitico(d, e);
if (f) return f;
}
} catch (h) {}
var g = this._normComp(e);
return g ? ("sinapi-" + d + "-" + g + "-analitico.json") : ("sinapi-" + d + "-analitico.json");
},
_baixarEspelho: function (d, e) {
var f = this, g = f.espelhoBase();
var h = (a.App && a.App._ufReq != null) ? a.App._ufReq : null;
var i = function () { return a.App && h !== null && a.App._ufReq !== h; };
var j = f._normComp(typeof Sinapi !== "undefined" ? Sinapi.competencia : "");
return f._pegarPacote(g + "/data/sinapi-" + d + "-" + e + ".json").then(function (k) {
if (i()) throw new Error("você trocou de estado durante o download");
if (!(k && k.dados && k.dados.length > 0 && String(k.uf || "").toUpperCase() === d)) throw new Error("pacote do espelho inválido");
k._origem = "atualizacao-oficial";
Sinapi.carregarDe(k);
try { if (typeof Store !== "undefined" && Store.salvarBaseSinapi) Store.salvarBaseSinapi(Auth.empresaId(), k); } catch (l) {}
if (a.App) {
a.App._baseUf = d;
a.App._analiticoArquivo = g + "/data/" + f._nomeAnaliticoEspelho(d, e);
if (typeof Analitico !== "undefined" && Analitico.reset) Analitico.reset();
}
return { de: j, para: e, itens: (k.count || k.dados.length) };
});
},
_aplicarEspelho: function (d, e, f, g, h) {
var i = this;
i._baixarEspelho(d, e).then(function (j) {
f.aplicou = { fonte: "espelho", de: j.de, para: j.para, itens: j.itens };
i._gravarVarredura(f);
i._carimbarDia(g);
if (typeof UI !== "undefined") {
UI.toast("Base SINAPI atualizada pelo espelho do app: competência " + i.fmtComp(j.de) + " → " + i.fmtComp(j.para) +
" (" + (j.itens || 0).toLocaleString("pt-BR") + " itens).", "ok");
}
}).catch(function (j) {
f.erro = "o espelho não entregou a " + i.fmtComp(e) + " (" + ((j && j.message) || "falha") + ") — a base atual foi mantida";
h();
});
},
atualizarPeloEspelho: function (d) {
var e = this;
if (e._basePropriaDoCliente()) {
d({ ok: true, atualizou: false, basePropria: true, de: e._normComp(Sinapi.competencia) });
return;
}
var f = "";
try { f = String((a.App && a.App._baseUf) || Sinapi.uf || CONFIG.sinapi.ufPadrao).toUpperCase(); } catch (g) { f = "MG"; }
e.statusEspelho().then(function (g) {
var h = g && g.sinapi && g.sinapi.competencia;
var i = (g && g.sinapi && g.sinapi.ufs) || [];
var j = e._normComp(typeof Sinapi !== "undefined" ? Sinapi.competencia : "");
if (!h) { d({ ok: false, erro: "o espelho não informou a SINAPI" }); return; }
if (String(h) <= String(j)) { d({ ok: true, atualizou: false, de: j, para: h }); return; }
if (i.indexOf(f) < 0) { d({ ok: true, atualizou: false, semUf: true, de: j, para: h }); return; }
e._baixarEspelho(f, h).then(function (k) {
d({ ok: true, atualizou: true, de: k.de, para: k.para, itens: k.itens });
}).catch(function (k) {
d({ ok: false, erro: "o espelho não entregou a " + e.fmtComp(h) + " (" + ((k && k.message) || "falha") + ") — a base atual foi mantida" });
});
}).catch(function (g) {
d({ ok: false, erro: "não consegui falar com o espelho do app (" + ((g && g.message) || "") + ")" });
});
},
_varrerFetcher: function (d, e) {
var f = this;
var g = function () { f._gravarVarredura(d); };
if (f._basePropriaDoCliente()) { d.basePropria = true; g(); return; }
var h = d.uf || "MG";
f.verificar(h).then(function (i) {
if (!i || !i.online) { d.fetcher = { online: false }; g(); return; }
d.fetcher = { online: true, ultimaOficial: i.ultimaOficial || null, ultimaCache: i.ultimaCache || null };
var j = i.ultimaOficial || i.ultimaCache || null;
var k = f._normComp(typeof Sinapi !== "undefined" ? Sinapi.competencia : "");
if (!j || String(j) <= String(k)) { g(); return; }
var l = (i.cacheMeses || []).indexOf(j) >= 0;
f.baixar(j, h, l).then(function (m) {
d.aplicou = { fonte: "fetcher", de: k, para: j, itens: (m && m.total) || 0 };
var n = (d.servidor && d.servidor.competencia) ? d.servidor.competencia : "";
try { if (!n) n = f._normComp(CONFIG.sinapi.competenciaPadrao || ""); } catch (o) {}
if (n && String(j) > String(n)) d.aplicou.insumosEm = n;
g();
f._carimbarDia(e);
if (typeof UI !== "undefined") {
UI.toast("Base SINAPI atualizada pelo fetcher local: competência " + f.fmtComp(k) + " → " + f.fmtComp(j) +
" (" + ((m && m.total) || 0).toLocaleString("pt-BR") + " itens)." +
(d.aplicou.insumosEm ? " Atenção: o detalhamento de insumos continua na " + f.fmtComp(d.aplicou.insumosEm) + "." : ""), "ok");
}
}).catch(function (m) {
d.erro = "o fetcher não entregou a " + f.fmtComp(j) + " (" + ((m && m.message) || "falha") + ") — a base atual foi mantida";
g();
});
}).catch(function () {
d.fetcher = { online: false };
g();
});
},
escanearPasta: function (d, e, f, g) {
var h = this;
return fetch(b + "/bases/escanear-pasta", {
method: "POST", headers: { "Content-Type": "application/json" },
body: JSON.stringify({ caminho: d, uf: e || "", mes: f || "", desonerado: !!g })
}).then(function (i) {
if (!i.ok) return i.json().then(function (j) { throw new Error(j.error || ("HTTP " + i.status)); }, function () { throw new Error("HTTP " + i.status); });
return i.json();
}).then(function (i) {
var j = Object.keys(i.bases || {});
return Promise.all(j.map(function (k) {
return h._get("/sinapi/dados?mes=" + encodeURIComponent(i.mes) + "&uf=" + encodeURIComponent(i.uf) + "&tipo=" + encodeURIComponent(k))
.then(function (l) {
var m = (k === "sicro") ? "SICRO" : String(k).toUpperCase();
if (typeof Bases !== "undefined") Bases.registrar(m, l);
return { fonte: m, total: (l && l.count) || (l && l.dados ? l.dados.length : 0) };
});
})).then(function (k) {
var l = (typeof Bases !== "undefined" && typeof Auth !== "undefined") ? Bases.persistir(Auth.empresaId()) : { ok: true };
return { mes: i.mes, uf: i.uf, carregadas: k, relatorio: i.arquivos || [], persistido: l.ok, gravErro: l.erro };
});
});
},
cache: function () { return this._get("/sinapi/listar").then(function (d) { return (d && d.cache) || []; }).catch(function () { return []; }); },
oficial: function () { return this._get("/sinapi/listar-oficial").then(function (d) { return (d && d.meses) || []; }).catch(function () { return []; }); },
verificar: function (d) {
d = (d || (typeof Sinapi !== "undefined" ? Sinapi.uf : "MG") || "MG").toUpperCase();
var e = this, f = (typeof Sinapi !== "undefined" ? Sinapi.competencia : null);
return this.online().then(function (g) {
if (!g) return { online: false, atual: f, uf: d };
return Promise.all([e.cache(), e.oficial()]).then(function (h) {
var i = h[0].filter(function (n) { return n.uf === d && n.tipo === "composicoes"; }).map(function (n) { return n.mes; }).sort();
var j = h[1].map(function (n) { return n.mes; }).sort();
var k = i[i.length - 1] || null;
var l = j[j.length - 1] || null;
var m = l || k;
return {
online: true, atual: f, uf: d, cacheMeses: i,
ultimaCache: k, ultimaOficial: l,
desatualizado: !!(m && f && String(m) > String(f))
};
});
});
},
baixar: function (d, e, f) {
e = (e || "MG").toUpperCase(); var g = this;
var h = function () {
return g._get("/sinapi/dados?mes=" + encodeURIComponent(d) + "&uf=" + encodeURIComponent(e) + "&tipo=composicoes").then(function (i) {
if (!i || !i.dados || !i.dados.length) {
throw new Error("O servidor devolveu um pacote vazio para " + e + " " + d + " — a base atual foi mantida.");
}
i._origem = "atualizacao-oficial";
if (typeof Sinapi !== "undefined") Sinapi.carregarDe(i);
var j = { ok: true };
if (typeof Store !== "undefined" && typeof Auth !== "undefined") j = Store.salvarBaseSinapi(Auth.empresaId(), i) || { ok: true };
var k = (i && i.count) || (i && i.dados ? i.dados.length : 0);
return { total: k, persistido: !!j.ok, gravErro: j.erro || "" };
});
};
if (f) return h();
return fetch(b + "/sinapi/baixar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mes: d, uf: e }) })
.then(function (i) { if (!i.ok) throw new Error("baixar HTTP " + i.status); return i.json(); })
.then(h);
}
};
a.Atualizacao = c;
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
