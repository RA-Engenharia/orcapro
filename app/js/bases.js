/*RA:98e62615f34ef744ad18026b8c4a0b5e:cac3692305320fc70b0338fd78600de4*/
(function (a) {
"use strict";
var b = [];
function c(e) {
if (typeof Util !== "undefined" && Util.normalizar) return Util.normalizar(e);
return String(e || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
}
var d = {
sinapiAtiva: true,
META: {
SINAPI: { label: "SINAPI", cor: "sinapi" },
SINAPI_DES: { label: "SINAPI desonerada", cor: "sinapi" },
SICRO: { label: "SICRO (DNIT)", cor: "sicro" },
SEINFRA: { label: "SEINFRA-CE", cor: "seinfra" },
SETOP: { label: "SETOP-MG", cor: "setop" },
ORSE: { label: "ORSE-SE", cor: "orse" },
SUDECAP: { label: "SUDECAP-BH", cor: "sudecap" },
SIURB: { label: "SIURB-SP", cor: "siurb" },
SIURB_INFRA: { label: "SIURB-SP Infra", cor: "siurb" },
AGESUL: { label: "AGESUL-MS", cor: "agesul" },
DERPR: { label: "DER-PR", cor: "derpr" },
SBC: { label: "SBC", cor: "sbc" },
EMOP: { label: "EMOP-RJ", cor: "emop" },
CPOS: { label: "CPOS-SP", cor: "cpos" },
SCO: { label: "SCO-Rio", cor: "sco" },
FDE: { label: "FDE-SP", cor: "fde" },
AGETOP: { label: "AGETOP-GO", cor: "agetop" },
SEDOP: { label: "SEDOP-PA", cor: "sedop" },
CAERN: { label: "CAERN-RN", cor: "caern" },
CEHOP: { label: "CEHOP-SE", cor: "cehop" },
IOPES: { label: "DER-ES Edificações", curto: "DER-ES", cor: "iopes" },
DEINFRA: { label: "DEINFRA-SC", cor: "deinfra" },
DER: { label: "DER (rodovias)", cor: "der" },
CDHU: { label: "CDHU-SP", cor: "cdhu" },
PROPRIA: { label: "Própria", cor: "proprio" }
},
rotuloCurto: function (e) {
var f = String(e == null ? "" : e);
var g = this.META[f.toUpperCase()];
return (g && g.curto) || f;
},
_indexar: function (e) {
e.porCodigo = {}; e.tokens = new Array(e.itens.length);
for (var f = 0; f < e.itens.length; f++) {
var g = e.itens[f];
if (g && g.codigo != null) { e.porCodigo[String(g.codigo)] = g; e.tokens[f] = c(g.codigo + " " + (g.descricao || "")); }
else e.tokens[f] = "";
}
return e;
},
usavel: function (e) { return !!e && e.ativaUsuario !== false && !e.inativaPorUf; },
registrar: function (e, f, g) {
e = String(e || "PROPRIA").toUpperCase();
g = g || {};
var h = (f && f.dados) ? f.dados : (Array.isArray(f) ? f : []);
var i = this.META[e] || { label: e, cor: "proprio" };
var j = b.filter(function (m) { return m.fonte === e; })[0];
var k = (g.ativaUsuario !== undefined) ? !!g.ativaUsuario
: (j ? j.ativaUsuario !== false : true);
var l = this._indexar({
fonte: e, label: i.label, cor: i.cor,
competencia: (f && f.mes) || null, uf: (f && f.uf) || null,
desonerado: (f && (f.desonerado === true || f.desonerado === false)) ? f.desonerado : null,
itens: h,
ativaUsuario: k,
inativaPorUf: false,
sel: g.sel || (j ? j.sel : null) || null,
catId: g.catId || (j ? j.catId : null) || null,
assinatura: g.assinatura || (j ? j.assinatura : null) || null
});
b = b.filter(function (m) { return m.fonte !== e; });
b.push(l);
try { if (typeof AnaliticoBases !== "undefined" && AnaliticoBases._limparCache) AnaliticoBases._limparCache(); } catch (m) {}
return h.length;
},
extras: function () { return b; },
_empresaAgora: function () { try { return (typeof Auth !== "undefined" && Auth.empresaId) ? String(Auth.empresaId() || "") : ""; } catch (e) { return ""; } },
_conferirEmpresa: function (e) {
var f = e && e.empresa;
if (!f) return;
if (this._empresaAgora() !== String(f) || (this._empresaCarregada !== undefined && this._empresaCarregada !== String(f))) {
var g = new Error("A conta mudou durante o download; a tabela não foi gravada.");
g.trocaEmpresa = true;
throw g;
}
if (e.antesDeGravar && e.antesDeGravar() === false) {
var h = new Error("Instalação descartada: a escolha mudou durante o download.");
h.descartado = true;
throw h;
}
},
remover: function (e) { e = String(e).toUpperCase(); b = b.filter(function (f) { return f.fonte !== e; }); },
setAtiva: function (e, f) {
e = String(e).toUpperCase();
if (e === "SINAPI") { this.sinapiAtiva = !!f; return; }
var g = b.filter(function (h) { return h.fonte === e; })[0]; if (g) g.ativaUsuario = !!f;
},
setInativaPorUf: function (e, f) {
e = String(e).toUpperCase();
var g = b.filter(function (h) { return h.fonte === e; })[0]; if (g) g.inativaPorUf = !!f;
},
PRACA_UF: { BH: "MG" },
ajustarUf: function (e) {
var f = String(e || "").toUpperCase(), g = this, h = [];
if (!f) return h;
b.forEach(function (i) {
if (String(i.fonte).toUpperCase() === "PROPRIA") return;
var j = String(i.uf || "").toUpperCase(); j = g.PRACA_UF[j] || j;
var k = !!(j && j !== f && j !== "BR");
i.inativaPorUf = k;
if (k) h.push(i.fonte);
});
return h;
},
lista: function () {
var e = this, f = [];
if (typeof Sinapi !== "undefined" && Sinapi.carregado) {
f.push({ fonte: "SINAPI", label: "SINAPI", cor: "sinapi", competencia: Sinapi.competencia, uf: Sinapi.uf, total: Sinapi.resumo().total, ativa: this.sinapiAtiva, ativaUsuario: this.sinapiAtiva, inativaPorUf: false, sel: null, catId: "SINAPI" });
}
b.forEach(function (g) {
f.push({
fonte: g.fonte, label: g.label, cor: g.cor, competencia: g.competencia, uf: g.uf, desonerado: g.desonerado,
assinatura: g.assinatura || null,
total: g.itens.length, ativa: e.usavel(g),
ativaUsuario: g.ativaUsuario !== false, inativaPorUf: !!g.inativaPorUf,
sel: g.sel || null, catId: g.catId || g.fonte
});
});
return f;
},
tipoDe: function (e) {
var f = String((e && (e.tipoItem || e.tipo || e.categoria)) || "").toLowerCase();
return f.indexOf("insumo") !== -1 ? "insumo" : "composicao";
},
buscar: function (e, f) {
if (typeof f === "number") f = { max: f };
f = f || {};
var g = this, h = f.max || 40;
var i = f.fonte ? String(f.fonte).toUpperCase() : null;
var j = null;
if (f.fontes && f.fontes.length) {
j = {};
for (var k = 0; k < f.fontes.length; k++) { j[String(f.fontes[k]).toUpperCase()] = 1; }
}
var l = null;
if (f.excluirFontes && f.excluirFontes.length) {
l = {};
for (var m = 0; m < f.excluirFontes.length; m++) { l[String(f.excluirFontes[m]).toUpperCase()] = 1; }
}
var n = (f.tipo === "composicao" || f.tipo === "insumo") ? f.tipo : null;
var o = (f.desonerado === true || f.desonerado === false) ? f.desonerado : null;
var p = c(e), q = p.split(" ").filter(Boolean), r = [];
if (!q.length) return r;
function s(u) {
if (n && g.tipoDe(u) !== n) return false;
if (o !== null && (u.desonerado === true || u.desonerado === false) && u.desonerado !== o) return false;
return true;
}
if ((!i || i === "SINAPI") && (!j || j.SINAPI) && !(l && l.SINAPI) && this.sinapiAtiva && typeof Sinapi !== "undefined" && Sinapi.carregado) {
Sinapi.buscar(e, { max: h * 2, tipo: n }).forEach(function (u) { if (s(u)) r.push({ item: u, fonte: "SINAPI", label: "SINAPI", cor: "sinapi", tipo: g.tipoDe(u) }); });
}
b.forEach(function (u) {
if (!g.usavel(u)) return;
if (j && !j[String(u.fonte).toUpperCase()]) return;
if (l && l[String(u.fonte).toUpperCase()]) return;
if (i && u.fonte !== i) return;
for (var v = 0; v < u.itens.length && r.length < h * 4; v++) {
var w = u.itens[v], x = u.tokens[v], y = true;
for (var z = 0; z < q.length; z++) { if (x.indexOf(q[z]) === -1) { y = false; break; } }
if (y && s(w)) r.push({ item: w, fonte: u.fonte, label: u.label, cor: u.cor, tipo: g.tipoDe(w) });
}
});
var t = String(e).trim();
r.sort(function (u, v) {
var w = (String(u.item.codigo) === t) ? 0 : 1, x = (String(v.item.codigo) === t) ? 0 : 1;
if (w !== x) return w - x;
var y = Number(u.item.custoUnitario) > 0 ? 0 : 1, z = Number(v.item.custoUnitario) > 0 ? 0 : 1;
if (y !== z) return y - z;
return (u.item.descricao || "").length - (v.item.descricao || "").length;
});
return r.slice(0, h);
},
obter: function (e, f) {
if (f === undefined) { f = e; e = null; }
e = e ? String(e).toUpperCase() : null;
if ((!e || e === "SINAPI") && typeof Sinapi !== "undefined") { var g = Sinapi.obter(f); if (g) return g; }
if (e && e !== "SINAPI") { var h = b.filter(function (l) { return l.fonte === e; })[0]; var i = h ? (h.porCodigo[String(f)] || null) : null;
if (!i && e === "PROPRIA" && /^PROP-/i.test(String(f)) && typeof FamiliaCusto !== "undefined") i = FamiliaCusto.obter(f);
return i; }
for (var j = 0; j < b.length; j++) { var k = b[j].porCodigo[String(f)]; if (k) return k; }
return null;
},
obterComFonte: function (e) {
if (typeof Sinapi !== "undefined" && Sinapi.carregado) { var f = Sinapi.obter(e); if (f) return { item: f, fonte: "SINAPI" }; }
for (var g = 0; g < b.length; g++) { var h = b[g].porCodigo[String(e)]; if (h) return { item: h, fonte: b[g].fonte }; }
return null;
},
PRAZO_CABECA: 6000,
PRAZO_MB: 20000,
PRAZO_CORPO_MIN: 30000,
_pegar: function (e, f) {
f = f || {};
var g = f.prazoCabeca || this.PRAZO_CABECA;
var h = f.prazoCorpo || Math.max(this.PRAZO_CORPO_MIN, (Number(f.pesoMb) || 1) * this.PRAZO_MB);
var i = (typeof AbortController !== "undefined");
var j = i ? new AbortController() : null;
return new Promise(function (k, l) {
var m = null, n = false;
function o(r, s) {
if (n) return;
n = true;
if (m) { clearTimeout(m); m = null; }
r(s);
}
function p(r, s) {
if (m) clearTimeout(m);
m = setTimeout(function () {
if (j) { try { j.abort(); } catch (t) {} }
o(l, new Error("tempo esgotado (" + s + ")"));
}, r);
}
p(g, "servidor não respondeu em " + Math.round(g / 1000) + "s");
var q;
try { q = fetch(e, j ? { signal: j.signal } : undefined); }
catch (r) { return o(l, r); }
q.then(function (r) {
if (n) return null;
if (!r.ok) throw new Error("HTTP " + r.status);
p(h, "download passou de " + Math.round(h / 1000) + "s");
return r.json();
}).then(function (r) { if (!n) o(k, r); })
.catch(function (r) { o(l, r); });
});
},
carregarInclusa: function (e, f, g, h) {
var i = this;
h = h || {};
if (!h.empresa) h.empresa = this._empresaAgora();
return this._pegar(e, h).then(function (j) {
i._aplicarRegiao(j, g);
i._conferirEmpresa(h);
var k = i.registrar(f || j.fonte || "PROPRIA", j, { sel: h.sel, catId: h.catId });
var l = { ok: true };
if (typeof Store !== "undefined" && typeof Auth !== "undefined") l = i.persistir(Auth.empresaId());
return { total: k, fonte: (f || j.fonte || "PROPRIA"), competencia: j.mes, uf: j.uf, regiao: g || null, sel: h.sel || null, persistido: l.ok, gravErro: l.erro };
});
},
_aplicarRegiao: function (e, f) {
if (f && e && e.dados) e.dados.forEach(function (g) {
if (!g.precos || g.precos[f] == null) return;
var h = Number(g.custoUnitario) || 0, i = Number(g.precos[f]) || 0;
if (f === "comBDI") g.custoDireto = h;
g.custoUnitario = g.precos[f];
var j = (Number(g.custoMO) || 0) + (Number(g.custoMAT) || 0) + (Number(g.custoEQ) || 0);
if (h > 0 && j > 0 && i !== h) {
var k = i / h;
var l = Math.round((Number(g.custoMO) || 0) * k * 100) / 100, m = Math.round((Number(g.custoEQ) || 0) * k * 100) / 100;
g.custoMO = l; g.custoEQ = m; g.custoMAT = Math.round((i - l - m) * 100) / 100;
}
});
return e;
},
instalar: function (e, f, g) {
var h = this;
g = g || {};
if (!g.empresa) g.empresa = this._empresaAgora();
if (typeof BasesCat === "undefined") return Promise.reject(new Error("catálogo indisponível"));
var i = BasesCat.get(e);
if (!i) return Promise.reject(new Error("banco fora do catálogo: " + e));
if (f && f.competencia && BasesCat.temHistorico && BasesCat.temHistorico(i.id)) {
var j = BasesCat.HISTORICO[i.id] || {}, k = String(f.regime || "");
k = /^oner/.test(k) ? "onerado" : (/^desoner/.test(k) ? "desonerado" : "");
return this.instalarCompetencia(i.id, { uf: f.uf || j.uf || i.uf, competencia: f.competencia, regime: k, regiao: f.regiao || "" }, g);
}
if (!g.ctx) {
try { if (typeof Atualizacao !== "undefined" && Atualizacao._ultimoStatus) g.ctx = { servidor: Atualizacao._ultimoStatus }; } catch (r) {}
}
var l = BasesCat.avaliar(i, g.ctx || {});
if (!l.podeUsar) return Promise.reject(new Error(i.nome + " não tem fonte conectada — importe a planilha do órgão em Tabelas."));
var m = BasesCat.resolver(e, f, g.ctx);
if (!m || (!m.arquivo && !m.vps)) return Promise.reject(new Error("não sei qual arquivo abrir para " + e));
var n = g.pesoMb || 0;
var o = (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "";
var p = (m.vps && o) ? (o + m.rotaVps + m.vps) : null;
var q = function (r, s) {
return h.carregarInclusa(r, i.id, m.remap, { sel: f || null, catId: i.id, pesoMb: n, empresa: g.empresa, antesDeGravar: g.antesDeGravar })
.then(function (t) { t.live = s; return t; });
};
if (m.soServidor) {
if (!p) return Promise.reject(new Error(i.nome + " só existe no servidor e não há endereço configurado."));
return q(p, true).catch(function (r) {
throw new Error(i.nome + " vem do servidor e não veio no aplicativo — precisa de internet para instalar (" + r.message + ").");
});
}
return p
? q(p, true).catch(function () { return q(m.arquivo, false); })
: q(m.arquivo, false);
},
instalarCompetencia: function (e, f, g) {
var h = this;
g = g || {};
f = f || {};
if (!g.empresa) g.empresa = this._empresaAgora();
var i = String(e || "").toUpperCase();
if (typeof BasesCat === "undefined" || !BasesCat.temHistorico || !BasesCat.temHistorico(i)) {
return Promise.reject(new Error(i + " não tem tabela por competência — instale a atual em Tabelas."));
}
var j = {};
try { j.servidor = (typeof CONFIG !== "undefined" && CONFIG.licencaServer) || ""; j.espelho = (typeof CONFIG !== "undefined" && CONFIG.appWebUrl) || ""; } catch (w) {}
if (g.cfg) j = g.cfg;
var k = String(f.uf || "").trim().toUpperCase(), l = BasesCat._iso(f.competencia);
var m = (BasesCat.HISTORICO[i] && BasesCat.HISTORICO[i].regime) || f.regime || "";
var n = BasesCat.fontesCompetencia(i, k, l, j, m);
var o = BasesCat.get(i) || { nome: i };
var p = o.nome + " " + k + " " + BasesCat.fmtVersao(l) + (m ? " " + m : "");
if (!n.length) return Promise.reject(new Error("Pedido inválido para " + o.nome + ": informe a UF e a competência (AAAA-MM)."));
var q = this.lista().filter(function (w) { return String(w.fonte).toUpperCase() === i; })[0];
var r = f.regiao || (q && q.sel && q.sel.regiao) || "";
var s = [], t = [];
var u = g.pegar || function (w) { return h._pegarFonte(w, g); };
var v = function (w) {
if (w >= n.length) {
var x = new Error(p + " não foi encontrada (" + s.join("; ") + ").");
x.naoEncontrada = true; x.tentativas = s; x.achadas = t;
return Promise.reject(x);
}
var y = n[w], z = y.origem + (y.atual ? " (atual)" : "");
return Promise.resolve().then(function () { return u(y); }).then(function (A) {
var B = BasesCat.pacoteConfere(A, { uf: k, competencia: l, regime: m });
if (!B.ok) {
s.push(z + ": " + B.motivo);
if (B.competenciaAchada && t.indexOf(B.competenciaAchada) < 0) t.push(B.competenciaAchada);
return v(w + 1);
}
if (r) h._aplicarRegiao(A, r);
var C = { uf: k, competencia: l };
if (r) C.regiao = r;
if (m && BasesCat.HISTORICO[i] && BasesCat.HISTORICO[i].arquivos) C.regime = m;
h._conferirEmpresa(g);
var D = h.registrar(i, A, { sel: C, catId: i });
var E = { ok: true };
if (typeof Store !== "undefined" && typeof Auth !== "undefined") E = h.persistir(Auth.empresaId());
return { total: D, fonte: i, competencia: A.mes || l, uf: k, regiao: r || null, origem: y.origem, atual: !!y.atual,
live: y.origem !== "disco", fixada: true, persistido: E.ok, gravErro: E.erro, tentativas: s };
}, function (A) {
s.push(z + ": " + String((A && A.message) || A || "falhou"));
return v(w + 1);
});
};
return v(0);
},
_pegarFonte: function (e, f) {
if (e.gz && a.App && typeof a.App._fetchBase === "function") return a.App._fetchBase(e.url);
return this._pegar(e.url, { pesoMb: (f && f.pesoMb) || 3 });
},
garantirCompetencia: function (e, f, g) {
var h = this;
g = g || {};
if (!g.empresa) g.empresa = this._empresaAgora();
var i = String(e || "").toUpperCase(), j = BasesCat._iso(f && f.competencia), k = String((f && f.uf) || "").toUpperCase();
var l = (f && (f.regime === "onerado" || f.regime === "desonerado")) ? f.regime : "";
var m = function (p) { return (p && p.desonerado === true) ? "desonerado" : ((p && p.desonerado === false) ? "onerado" : ""); };
var n = this.lista().filter(function (p) { return String(p.fonte).toUpperCase() === i; })[0];
if (n && String(n.uf || "").toUpperCase() === k && BasesCat._iso(n.competencia) === j && !(l && m(n) && m(n) !== l)) {
return Promise.resolve({ ok: true, ja: true, fonte: i, uf: k, competencia: j, regime: m(n) || l });
}
var o = BasesCat.get(i) || { nome: i };
return this.instalarCompetencia(i, f, g).then(function (p) { p.ok = true; p.regime = l || p.regime || ""; return p; }, function (p) {
if (!p || !p.naoEncontrada || !g.permitirAtual) throw p;
var q = { uf: k, competencia: "" };
var r = (o.eixos || []).filter(function (t) { return t && t.id === "regime"; })[0];
if (r && l) {
var s = l === "onerado" ? "onerada" : "desonerada";
if ((r.opcoes || []).some(function (t) { return t && t.v === s; })) q.regime = s;
}
return h.instalar(i, q, { pesoMb: g.pesoMb, empresa: g.empresa }).then(function (t) {
var u = BasesCat._iso(t.competencia) || t.competencia || "";
t.ok = true; t.fallback = true; t.pedida = j; t.tentativas = p.tentativas;
var v = h.lista().filter(function (w) { return String(w.fonte).toUpperCase() === i; })[0];
t.regime = m(v);
t.aviso = "Usando " + o.nome + " de " + (BasesCat.fmtVersao(u) || "competência não declarada") + (t.regime ? " " + t.regime : "") +
" — o edital pede " + BasesCat.fmtVersao(j) + (l ? " " + l : "") + ".";
return t;
});
});
},
importarTexto: function (e, f, g, h) {
h = h || {};
f = String(f || "").replace(/^﻿/, "").trim();
if (!f) return { ok: false, erro: "Conteúdo vazio." };
var i = null, j = f.charAt(0) === "{" || f.charAt(0) === "[" || /\.json$/i.test(g || "");
if (j) {
try { var k = JSON.parse(f); i = (k && k.dados) ? k : { dados: Array.isArray(k) ? k : [] }; }
catch (m) { return { ok: false, erro: "JSON inválido: " + m.message }; }
} else if (typeof Sinapi !== "undefined" && Sinapi._parseCSV) {
i = Sinapi._parseCSV(f);
if (!i) return { ok: false, erro: "Não reconheci as colunas do CSV (Código, Descrição e Custo)." };
} else { return { ok: false, erro: "CSV não suportado." }; }
if (h.competencia) i.mes = h.competencia;
if (h.uf) i.uf = h.uf;
var l = this.registrar(e, i);
if (!l) return { ok: false, erro: "Nenhum item válido." };
return { ok: true, total: l, fonte: String(e).toUpperCase(), pacote: i };
},
perdaDeBase: function (e, f) {
var g = {}, h = [];
(e || []).forEach(function (k) {
var l = String((k && k.fonte) || "").toUpperCase();
if (l) g[l] = ((k.dados || k.itens || []).length) || 0;
});
var i = {};
(f || []).forEach(function (k) {
var l = String((k && k.fonte) || "").toUpperCase();
if (l) i[l] = ((k.dados || k.itens || []).length) || 0;
});
for (var j in g) {
if (!g.hasOwnProperty(j)) continue;
if (g[j] > 0 && !(i[j] > 0)) h.push({ fonte: j, itens: g[j] });
}
return h;
},
QUEDA_PCT: 0.30,
QUEDA_MIN: 3,
quedaBrusca: function (e, f) {
var g = this, h = {}, i = [];
(e || []).forEach(function (j) {
var k = String((j && j.fonte) || "").toUpperCase();
if (k) h[k] = ((j && (j.dados || j.itens)) || []).length || 0;
});
(f || []).forEach(function (j) {
var k = String((j && j.fonte) || "").toUpperCase();
if (!k || !(h[k] > 0)) return;
var l = ((j && (j.dados || j.itens)) || []).length || 0;
var m = h[k] - l;
if (m <= 0) return;
if (m >= g.QUEDA_MIN && m >= h[k] * g.QUEDA_PCT) {
i.push({ fonte: k, de: h[k], para: l, perda: m, pct: Math.round(m * 100 / h[k]) });
}
});
return i;
},
persistir: function (e, f) {
if (typeof Store === "undefined") return { ok: false };
if (this._empresaCarregada !== undefined && String(e || "") !== this._empresaCarregada) {
return { ok: false, erro: "As tabelas em uso são de outra conta; nada foi gravado. Feche e abra o programa." };
}
var g = f || {};
var h = b.map(function (n) {
return {
fonte: n.fonte, mes: n.competencia, uf: n.uf, dados: n.itens,
desonerado: (n.desonerado === true || n.desonerado === false) ? n.desonerado : undefined,
ativaUsuario: n.ativaUsuario !== false,
sel: n.sel || null, catId: n.catId || null,
assinatura: n.assinatura || undefined
};
});
var i = [];
try { i = Store.lerBasesExtras(e) || []; } catch (n) { i = []; }
var j = this.perdaDeBase(i, h);
if (j.length && !g.permitirRemocao) {
var k = j.map(function (n) { return n.fonte + " (" + n.itens + " itens)"; }).join(", ");
try {
console.error("[bases] GRAVAÇÃO RECUSADA — perderia: " + k);
if (typeof UI !== "undefined" && UI.toast) {
UI.toast("⚠ Gravação bloqueada para proteger suas bases: " + k
+ ". Nada foi apagado. Recarregue o app e tente de novo.", "erro");
}
} catch (n) {}
return { ok: false, bloqueado: true, perdidas: j };
}
var l = this.quedaBrusca(i, h);
if (l.length && !g.permitirRemocao) {
var m = l.map(function (n) { return n.fonte + " (" + n.de + " → " + n.para + " itens, −" + n.pct + "%)"; }).join(", ");
try {
console.error("[bases] GRAVAÇÃO RECUSADA — queda brusca: " + m);
if (typeof UI !== "undefined" && UI.toast) {
UI.toast("⚠ Gravação bloqueada: sumiriam muitos itens de uma vez — " + m
+ ". Nada foi apagado. Feche e abra o app; se repetir, chame o suporte antes de mexer.", "erro");
}
} catch (n) {}
return { ok: false, bloqueado: true, quedas: l };
}
try {
if (i && i.length && Store._bigSet) {
Store._bigSet(e, "bases_extras__anterior", {
em: (typeof Util !== "undefined" && Util.agoraISO) ? Util.agoraISO() : "",
payload: i
});
}
} catch (n) {}
Store.salvarBasesExtras(e, h);
return { ok: true };
},
versaoAnterior: function (e) {
try { return (Store._bigGet && Store._bigGet(e, "bases_extras__anterior")) || null; }
catch (f) { return null; }
},
carregar: function (e, f, g) {
var h = (g && g.calar) || {};
if (typeof Store === "undefined") return 0;
var i = Store.lerBasesExtras(e);
var j = this; var k = 0;
var l = String(e || "");
if (this._empresaCarregada !== undefined && this._empresaCarregada !== l) {
b = [];
try { if (typeof AnaliticoBases !== "undefined" && AnaliticoBases._limparCache) AnaliticoBases._limparCache(); } catch (n) {}
}
this._empresaCarregada = l;
f = String(f || (typeof Sinapi !== "undefined" && Sinapi.uf) || "").toUpperCase();
var m = [];
(Array.isArray(i) ? i : []).forEach(function (n) {
if (!n || !n.fonte) return;
j.registrar(n.fonte, n, { ativaUsuario: n.ativaUsuario, sel: n.sel, catId: n.catId, assinatura: n.assinatura }); k++;
var o = String(n.uf || "").toUpperCase(); o = j.PRACA_UF[o] || o;
if (f && o && o !== f && o !== "BR" && String(n.fonte).toUpperCase() !== "PROPRIA") {
j.setInativaPorUf(n.fonte, true);
if (!h[String(n.fonte).toUpperCase()] && !h[String(n.catId || "").toUpperCase()]) m.push(n.fonte + " (" + o + ")");
}
});
if (m.length) {
try {
if (a.UI && a.UI.toast) a.UI.toast("Bases de outra UF desativadas: " + m.join(", ") + " — UF atual é " + f + ". Reative em 🗂 Tabelas se for intencional.", "erro");
} catch (n) {}
}
return k;
}
};
a.Bases = d;
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
