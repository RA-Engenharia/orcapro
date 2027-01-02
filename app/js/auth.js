/*RA:94aa2e7c694311517276fc992e3cd567:dea279a79f5bfbdbab5e70f5c0d4e212*/
(function (a) {
"use strict";
var b = "orcapro:sessao";
var c = {
_usuariosKey: "orcapro:usuarios",
_lerUsuarios: function () {
try { return JSON.parse(localStorage.getItem(this._usuariosKey) || "[]"); }
catch (e) { return []; }
},
_gravarUsuarios: function (e) {
localStorage.setItem(this._usuariosKey, JSON.stringify(e));
},
_salt: function () {
var e = "";
try {
var f = new Uint8Array(8);
(a.crypto || {}).getRandomValues(f);
for (var g = 0; g < 8; g++) e += ("0" + f[g].toString(16)).slice(-2);
} catch (h) {}
while (e.length < 16) e += Math.floor(Math.random() * 16).toString(16);
return e.slice(0, 16);
},
_hashV2: function (e, f) {
var g = String(e) + "|" + f;
for (var h = 0; h < 3000; h++) g = Util.sha256hex(g + "|" + f + "|" + h);
return "v2$" + f + "$" + g;
},
_conferir: function (e, f) {
var g = String(f || "");
if (!g || String(e || "") === "") return { ok: false, legado: false };
if (g.indexOf("v2$") === 0) {
var h = g.split("$");
return { ok: this._hashV2(e, h[1] || "") === g, legado: false };
}
return { ok: btoa(unescape(encodeURIComponent(e))) === g, legado: true };
},
registrar: function (e, f, g, h) {
f = String(f || "").trim().toLowerCase();
if (!Util.naoVazio(f) || !Util.naoVazio(g)) {
return { ok: false, erro: "E-mail e senha são obrigatórios." };
}
var i = this._lerUsuarios();
if (i.some(function (k) { return k.email === f; })) {
return { ok: false, erro: "Já existe conta com este e-mail." };
}
var j = {
empresaId: Util.uid("emp"),
empresa: e || "Minha Empresa",
email: f,
senhaHash: this._hashV2(g, this._salt()),
plano: h || "PRO",
criadoEm: Util.agoraISO()
};
i.push(j);
this._gravarUsuarios(i);
return { ok: true, usuario: j };
},
login: function (e, f) {
e = String(e || "").trim().toLowerCase();
var g = this._lerUsuarios();
var h = g.filter(function (j) { return j.email === e; })[0];
if (!h) return { ok: false, erro: "E-mail ou senha inválidos." };
var i = this._conferir(f, h.senhaHash);
if (!i.ok) return { ok: false, erro: "E-mail ou senha inválidos." };
if (i.legado) {
h.senhaHash = this._hashV2(f, this._salt());
this._gravarUsuarios(g);
}
return { ok: true, usuario: h };
},
existe: function (e) {
e = String(e || "").trim().toLowerCase();
return this._lerUsuarios().some(function (f) { return f.email === e; });
},
listar: function () {
return this._lerUsuarios().map(function (e) { return { empresa: e.empresa, email: e.email, plano: e.plano }; });
},
redefinirSenha: function (e, f) {
e = String(e || "").trim().toLowerCase();
if (!Util.naoVazio(f)) return { ok: false, erro: "Informe a nova senha." };
var g = this._lerUsuarios();
var h = g.filter(function (i) { return i.email === e; })[0];
if (!h) return { ok: false, erro: "Não há conta com esse e-mail neste navegador." };
h.senhaHash = this._hashV2(f, this._salt());
this._gravarUsuarios(g);
return { ok: true, usuario: h };
}
};
var d = {
backend: c,
_usuario: null,
init: function () {
try {
var e = JSON.parse(localStorage.getItem(b) || "null");
if (e && e.email) this._usuario = e;
} catch (k) {}
var f = this._usuario;
if (f && this.donoFalso(f)) { this.logout(); return null; }
if (f && f.papel === "usuario" && f.usuarioId) {
var g = this._equipe(f.empresaId), h = null;
for (var i = 0; i < g.length; i++) { if (g[i].id === f.usuarioId) { h = g[i]; break; } }
if (!h || h.ativo === false) { this.logout(); return null; }
if (this.acessoVencido(h)) { var j = this.msgAcessoVencido(h); this.logout(); this._recadoSaida = j; return null; }
f.modulos = h.modulos || []; f.obras = h.obras || []; f.departamento = h.departamento || ""; f.nome = h.nome || f.nome; f.nomePessoal = String(h.nome || f.nomePessoal || "").trim(); f.aprovador = h.aprovador === true; f.editaGestao = h.editaGestao === true; f.gestaoPremio = h.gestaoPremio === true; f.publicaDiario = h.publicaDiario === true; f.trocarSenha = h.trocarSenha === true; f.acessoAte = String(h.acessoAte || "");
localStorage.setItem(b, JSON.stringify(f));
}
return this._usuario;
},
usuario: function () { return this._usuario; },
empresaId: function () { return this._usuario ? this._usuario.empresaId : "default"; },
plano: function () { return this._usuario ? this._usuario.plano : "FREE"; },
podeUsar: function (e) { return CONFIG.feature(e, this.plano()); },
limite: function (e) { return CONFIG.limite(e, this.plano()); },
registrar: function (e, f, g) {
var h = this.backend.registrar(e, f, g);
if (h.ok) this._iniciarSessao(h.usuario);
return h;
},
login: function (e, f) {
var g = this.backend.login(e, f);
if (g.ok && this.donoFalso({ papel: "admin", email: g.usuario.email, empresaId: g.usuario.empresaId })) g = { ok: false, erro: "Usuário ou senha inválidos." };
if (g.ok) { g.usuario._papel = "admin"; this._iniciarSessao(g.usuario); return g; }
var h = this._loginEquipe(e, f);
if (h.ok) { this._iniciarSessao(h.usuario); return h; }
var i = this.loginNuvem(e, f, this.empresaId());
if (i.ok) { this._iniciarSessao(i.usuario); return i; }
var j = null;
if (this.empresaId() !== "local") {
j = this.loginNuvem(e, f, "local");
if (j.ok) { this._iniciarSessao(j.usuario); return j; }
}
if (h.vencido) return h;
if (i.vencido) return i;
if (j && j.vencido) return j;
return g;
},
donoFalso: function (e) {
if (!e || e.papel === "usuario" || e.usuarioId) return false;
var f = String(e.email || "").trim().toLowerCase();
if (!f || f.indexOf("@") >= 0) return false;
var g = this.contaMestre(e.empresaId);
if (!g || String(g.email || "").trim().toLowerCase() === f) return false;
return this._equipe(e.empresaId).some(function (h) { return String((h && h.login) || "").trim().toLowerCase() === f; });
},
empresaDoAparelho: function () {
var e = []; try { e = this.backend._lerUsuarios() || []; } catch (f) {}
if (this.contaMestre("local") || this._temEquipeLocal()) return "local";
if (!e.length) return "local";
return e.length === 1 ? String(e[0].empresaId || "") : "";
},
promoverDonoRegistrado: function () {
try {
var e = this._usuario, f = this;
if (!e || e.papel !== "admin" || !e.email || this.contaMestre(e.empresaId)) return false;
if (typeof Nuvem === "undefined" || !Nuvem.nuvemLidaParaAdmin || !Nuvem.nuvemLidaParaAdmin()) return false;
if (!this._equipe(e.empresaId).length || !this.ehDonoDaLicenca(e.email)) return false;
var g = this.backend._lerUsuarios().filter(function (i) { return i.email === e.email && i.empresaId === e.empresaId; })[0];
if (!g || String(g.senhaHash || "").indexOf("v2$") !== 0) return false;
var h = Util.agoraISO();
return f._adapter().gravar(e.empresaId, "conta", { id: "conta", empresa: g.empresa || e.empresa || "Minha Empresa", email: e.email, senhaHash: g.senhaHash, criadoEm: h, atualizadoEm: h }) !== false;
} catch (i) { return false; }
},
_temEquipeLocal: function () {
var e = this._equipe("local");
return !!(e && e.length);
},
existeEmail: function (e) { return this.backend.existe(e); },
listarContas: function () { return this.backend.listar(); },
_hashSenha: function (e) {
return this.backend._hashV2(String(e || ""), this.backend._salt());
},
_confereSenha: function (e, f) {
try { return this.backend._conferir(String(e || ""), f); }
catch (g) { return { ok: false, legado: false }; }
},
_migrarSenhaEquipe: function (e, f, g) {
f.trocarSenha = true;
try {
f.senhaHash = this._hashSenha(g);
if (typeof Store !== "undefined" && Store.salvar) Store.salvar(e, "equipe", f);
} catch (h) {}
},
_migrarSenhaConta: function (e, f, g) {
f.trocarSenha = true;
try {
f.senhaHash = this._hashSenha(g);
f.atualizadoEm = Util.agoraISO();
var h = this._adapter(); if (h) h.gravar(e, "conta", f);
} catch (i) {}
},
_equipe: function (e) {
if (typeof Store === "undefined" || !Store.listar) return [];
try { return Store.listar(e, "equipe") || []; } catch (f) { return []; }
},
_acessoAtePartes: function (e) {
var f = String(e == null ? "" : e).trim();
var g = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f);
if (!g) return null;
var h = +g[1], i = +g[2], j = +g[3];
var k = new Date(h, i - 1, j);
if (k.getFullYear() !== h || k.getMonth() !== i - 1 || k.getDate() !== j) return null;
return { a: h, m: i, d: j };
},
acessoFimMs: function (e) {
var f = this._acessoAtePartes(e);
if (!f) return null;
return new Date(f.a, f.m - 1, f.d + 1, 0, 0, 0, 0).getTime();
},
acessoAteBR: function (e) {
var f = this._acessoAtePartes(e);
if (!f) return "";
return ("0" + f.d).slice(-2) + "/" + ("0" + f.m).slice(-2) + "/" + ("000" + f.a).slice(-4);
},
_sujeitoAPrazo: function (e) {
if (e.papel != null) return e.papel === "usuario";
if (e._papel != null) return e._papel === "usuario";
if (e.id === "conta") return false;
return !!String(e.login || "").trim();
},
acessoVencido: function (e, f) {
if (!e || typeof e !== "object") return false;
if (!this._sujeitoAPrazo(e)) return false;
var g = this.acessoFimMs(e.acessoAte);
if (g === null) return false;
var h = (f instanceof Date) ? f.getTime() : (f == null ? Date.now() : Number(f));
if (!isFinite(h)) h = Date.now();
return h >= g;
},
msgAcessoVencido: function (e) {
return "Seu acesso a esta empresa terminou em " + this.acessoAteBR(e && e.acessoAte) + ". Fale com o administrador.";
},
_erroAcessoVencido: function (e) {
return { ok: false, vencido: true, acessoAte: String(e.acessoAte || ""), erro: this.msgAcessoVencido(e) };
},
normalizarAcessoAte: function (e) {
var f = String(e == null ? "" : e).trim();
if (!f) return "";
var g = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(f);
if (g) f = g[3] + "-" + ("0" + g[2]).slice(-2) + "-" + ("0" + g[1]).slice(-2);
return this._acessoAtePartes(f) ? f : null;
},
conferirAcesso: function (e) {
var f = this._usuario;
if (!f || f.papel !== "usuario") return "";
var g = f;
if (f.usuarioId) {
var h = this._equipe(f.empresaId);
for (var i = 0; i < h.length; i++) { if (h[i] && h[i].id === f.usuarioId) { g = h[i]; break; } }
}
if (!this.acessoVencido(g, e)) return "";
var j = this.msgAcessoVencido(g);
this.logout();
this._recadoSaida = j;
return j;
},
_recadoSaida: "",
_recadoLicenca: "",
recadoSaida: function () { return this._recadoSaida || ""; },
_loginEquipe: function (e, f) {
e = String(e || "").trim().toLowerCase();
if (!e) return { ok: false, erro: "Usuário ou senha inválidos." };
var g = this.backend._lerUsuarios(), h = null;
for (var i = 0; i < g.length; i++) {
var j = g[i], k = this._equipe(j.empresaId);
for (var l = 0; l < k.length; l++) {
var m = k[l];
if (m.ativo !== false && String(m.login || "").trim().toLowerCase() === e) {
var n = this._confereSenha(f, m.senhaHash);
if (!n.ok) continue;
if (this.acessoVencido(m)) { if (!h) h = this._erroAcessoVencido(m); continue; }
if (n.legado) this._migrarSenhaEquipe(j.empresaId, m, f);
var o = n.legado ? "seguranca" : "";
return { ok: true, usuario: { empresaId: j.empresaId, empresa: j.empresa, email: m.login, nome: m.nome || m.login, plano: j.plano || "PRO", _papel: "usuario", _usuarioId: m.id, _departamento: m.departamento || "", _modulos: m.modulos || [], _obras: m.obras || [], _aprovador: m.aprovador === true, _autoAprovar: m.autoAprovar === true, _publicaDiario: m.publicaDiario === true, _editaGestao: m.editaGestao === true, _gestaoPremio: m.gestaoPremio === true, _trocarSenha: m.trocarSenha === true, _motivoTroca: o, _acessoAte: String(m.acessoAte || "") } };
}
}
}
return h || { ok: false, erro: "Usuário ou senha inválidos." };
},
existeLoginEquipe: function (e) {
e = String(e || "").trim().toLowerCase();
if (!e) return false;
var f = this.backend._lerUsuarios();
for (var g = 0; g < f.length; g++) {
var h = this._equipe(f[g].empresaId);
for (var i = 0; i < h.length; i++) { if (String(h[i].login || "").trim().toLowerCase() === e) return true; }
}
return false;
},
loginEquipeEmUso: function (e, f, g) {
e = String(e || "").trim().toLowerCase();
if (!e) return false;
var h = [], i = {};
var j = function (q) { if (q && !i[q]) { i[q] = 1; h.push(q); } };
j(this.empresaId());
j(f);
var k = [];
try { k = this.backend._lerUsuarios() || []; } catch (q) {}
for (var l = 0; l < k.length; l++) j(k[l].empresaId);
for (var m = 0; m < h.length; m++) {
var n = this._equipe(h[m]);
for (var o = 0; o < n.length; o++) {
var p = n[o];
if (String(p.login || "").trim().toLowerCase() !== e) continue;
if (g && String(p.id) === String(g)) continue;
return true;
}
}
return false;
},
temSessao: function () { return !!this._usuario; },
ehAdmin: function () { var e = this._usuario; return !!e && e.papel !== "usuario"; },
podeEditarGestao: function () { var e = this._usuario; if (!e) return false; return this.ehAdmin() || e.editaGestao === true; },
podeGestaoPremio: function () { var e = this._usuario; if (!e) return false; return this.ehAdmin() || e.gestaoPremio === true; },
papel: function () { return (this._usuario && this._usuario.papel) || (this._usuario ? "admin" : ""); },
nome: function () {
return this.nomePessoal() || (this._usuario && (this._usuario.empresa || this._usuario.email)) || "";
},
nomePessoal: function () {
var e = this._usuario; if (!e) return "";
if (e.nomePessoal) return e.nomePessoal;
var f = String(e.nome || "").trim();
if (e.usuarioId || e.papel === "usuario") return f;
var g = this._nomeDono();
if (g) return g;
return (f && f !== String(e.empresa || "").trim()) ? f : "";
},
_nomeDonoCache: null,
_nomeDono: function () {
var e = this.empresaId();
var f = this._nomeDonoCache;
if (f && f.id === e && f.v) return f.v;
var g = "";
try { g = String((Store.lerPrefs(e) || {}).nomeDono || "").trim(); } catch (h) { g = ""; }
this._nomeDonoCache = { id: e, v: g };
return g;
},
esquecerNome: function () { this._nomeDonoCache = null; },
podeModulo: function (e) {
if (!this._usuario) return false;
if (typeof Perfis !== "undefined" && !Perfis.permite(e)) return false;
if (this.ehAdmin()) return true;
if (e === "dashboard" || e === "ajuda" || e === "relatos") return true;
if (e === "usuarios") return false;
var f = (this._usuario && this._usuario.modulos) || [];
if (e === "prodpremio" && f.indexOf("rdo") > -1) return true;
return f.indexOf(e) > -1;
},
obrasPermitidas: function () {
var e = this._usuario;
if (!e) return [];
if (this.ehAdmin()) return null;
var f = e.obras;
return (f && f.length) ? f : null;
},
podeObra: function (e) {
var f = this.obrasPermitidas();
if (f === null) return true;
if (!e) return true;
return f.indexOf(String(e)) > -1;
},
orcamentosVisiveisDe: function (e, f, g, h) {
if (e === null || e === undefined) return null;
var i = {}, j = {}, k = {}, l = {}, m = {}, n = {}, o = {}, p = [], q, r;
function s(y) { return y == null ? "" : String(y).trim(); }
function t(y) { return Array.isArray(y) ? y : []; }
t(e).forEach(function (y) { if (s(y)) i[s(y)] = 1; });
function u(y, z) {
var A = s(y), B = s(z);
if (!A || !B) return;
if (i[B] === 1) j[A] = true; else k[A] = true;
}
t(f).forEach(function (y) { if (y) u(y.orcamentoId, y.id); });
t(g).forEach(function (y) {
if (!y || !s(y.id)) return;
u(y.id, y.obraId);
var z = s(y.revisaoDe);
if (z && z !== s(y.id)) { l[s(y.id)] = z; (m[z] = m[z] || []).push(s(y.id)); }
});
t(h).forEach(function (y) { t(y).forEach(function (z) { if (z) u(z.orcamentoId, z.obraId); }); });
function v(y) { return k[y] === true && j[y] !== true; }
for (q in j) {
if (!Object.prototype.hasOwnProperty.call(j, q)) continue;
var w = q; r = 0;
while (w && !n[w] && !v(w) && r++ < 1000) { n[w] = true; p.push(w); w = l[w]; }
}
r = 0;
while (p.length && r++ < 20000) {
var x = p.shift();
t(m[x]).forEach(function (y) { if (!n[y] && !v(y)) { n[y] = true; p.push(y); } });
}
for (q in n) if (Object.prototype.hasOwnProperty.call(n, q)) o[q] = true;
return o;
},
orcamentosVisiveis: function (e) {
var f = this.obrasPermitidas();
if (f === null) return null;
var g = this.empresaId();
var h = function (j) { try { return Store.listar(g, j) || []; } catch (k) { return []; } };
try {
var i = e || Store.listarOrcamentos(g) || [];
return this.orcamentosVisiveisDe(f, h("obras"), i, [h("contratos"), h("medicoes")]);
} catch (j) { return {}; }
},
podeOrcamento: function (e) {
if (this.obrasPermitidas() === null) return true;
var f = (e && typeof e === "object") ? e : null;
var g = String(f ? (f.id == null ? "" : f.id) : (e == null ? "" : e)).trim();
if (!g) return false;
var h = [];
try { h = Store.listarOrcamentos(this.empresaId()) || []; } catch (j) { h = []; }
if (f && !h.some(function (j) { return j && String(j.id) === g; })) h = h.concat([f]);
var i = this.orcamentosVisiveis(h);
return !!(i && i[g] === true);
},
filtrarOrcamentos: function (e, f) {
var g = this.orcamentosVisiveis(f || e);
if (g === null) return e;
return (Array.isArray(e) ? e : []).filter(function (h) { return !!h && h.id != null && g[String(h.id)] === true; });
},
msgOrcForaDoEscopo: function () {
return "Este orçamento não está ligado a nenhuma obra liberada para o seu usuário — por isso ele não abre aqui. Se você precisa dele, peça ao administrador para ligá-lo à obra (ficha da obra → Vincular a um orçamento).";
},
orcNovoRestrito: function () {
if (this.obrasPermitidas() === null) return "";
return "Seu usuário vê só os orçamentos ligados às obras liberadas para ele, e um orçamento novo nasce sem obra — ele sumiria da sua lista assim que você saísse dele. Peça ao administrador para criar o orçamento e ligá-lo à obra.";
},
podeAprovar: function () {
if (this.ehAdmin()) return true;
return !!(this._usuario && this._usuario.aprovador);
},
precisaTrocarSenha: function () { return !!(this._usuario && this._usuario.trocarSenha); },
motivoTrocaSenha: function () {
var e = this._usuario;
if (!e || !e.trocarSenha) return "";
return e.motivoTroca === "seguranca" ? "seguranca" : "primeiro";
},
trocarMinhaSenha: function (e) {
var f = this._usuario;
if (!f) return { ok: false, erro: "Nenhuma sessão ativa." };
if (!Util.naoVazio(e) || String(e).length < 4) return { ok: false, erro: "A nova senha precisa de ao menos 4 caracteres." };
if (f.papel === "usuario") {
if (!f.usuarioId) return { ok: false, erro: "Usuário não encontrado." };
var g = this._equipe(f.empresaId), h = null;
for (var i = 0; i < g.length; i++) { if (g[i].id === f.usuarioId) { h = g[i]; break; } }
if (!h) return { ok: false, erro: "Usuário não encontrado." };
h.senhaHash = this._hashSenha(e); h.trocarSenha = false;
try { Store.salvar(f.empresaId, "equipe", h); } catch (l) { return { ok: false, erro: "Falha ao salvar a nova senha." }; }
} else {
var j = this.contaMestre(f.empresaId);
if (!j) return { ok: false, erro: "Não há conta de administrador neste aparelho." };
j.senhaHash = this._hashSenha(e);
j.trocarSenha = false;
j.atualizadoEm = Util.agoraISO();
var k = this._adapter(); if (!k) return { ok: false, erro: "Armazenamento indisponível." };
try { k.gravar(f.empresaId, "conta", j); } catch (l) { return { ok: false, erro: "Falha ao salvar a nova senha." }; }
try { if (f.email && this.backend.existe(f.email)) this.backend.redefinirSenha(f.email, e); } catch (l) {}
}
f.trocarSenha = false; f.motivoTroca = ""; localStorage.setItem(b, JSON.stringify(f));
return { ok: true };
},
_adapter: function () { return (typeof Store !== "undefined" && Store.adapter) ? Store.adapter : null; },
contaMestre: function (e) {
var f = this._adapter(); if (!f) return null;
try { var g = f.ler(e || this.empresaId(), "conta", {}); return (g && g.email) ? g : null; } catch (h) { return null; }
},
criarContaMestre: function (e, f, g) {
f = String(f || "").trim().toLowerCase();
if (!f || !Util.naoVazio(g) || String(g).length < 4) return { ok: false, erro: "Informe e-mail e uma senha (mín. 4)." };
var h = this._adapter(); if (!h) return { ok: false, erro: "Armazenamento indisponível." };
var i = this.empresaId();
var j = { id: "conta", empresa: e || (this._usuario && this._usuario.empresa) || "Minha Empresa", email: f, senhaHash: this._hashSenha(g), criadoEm: Util.agoraISO(), atualizadoEm: Util.agoraISO() };
try { h.gravar(i, "conta", j); } catch (k) { return { ok: false, erro: "Falha ao salvar." }; }
if (this._usuario) { this._usuario.email = f; this._usuario.empresa = j.empresa; localStorage.setItem(b, JSON.stringify(this._usuario)); }
return { ok: true, conta: j };
},
loginNuvem: function (e, f, g) {
g = g || this.empresaId();
var h = String(e || "").trim().toLowerCase();
var i = this.contaMestre(g);
if (i && i.email === h) {
var j = this._confereSenha(f, i.senhaHash);
if (j.ok) {
if (j.legado) this._migrarSenhaConta(g, i, f);
return { ok: true, usuario: { empresaId: g, empresa: i.empresa, email: i.email, nome: i.empresa, plano: "PRO", _papel: "admin", _trocarSenha: i.trocarSenha === true, _motivoTroca: j.legado ? "seguranca" : "" } };
}
}
var k = this._equipe(g), l = null;
for (var m = 0; m < k.length; m++) {
var n = k[m];
if (n.ativo !== false && String(n.login || "").trim().toLowerCase() === h) {
var o = this._confereSenha(f, n.senhaHash);
if (!o.ok) continue;
if (this.acessoVencido(n)) { if (!l) l = this._erroAcessoVencido(n); continue; }
if (o.legado) this._migrarSenhaEquipe(g, n, f);
var p = o.legado ? "seguranca" : "";
return { ok: true, usuario: { empresaId: g, empresa: (i && i.empresa) || "Minha Empresa", email: n.login, nome: n.nome || n.login, plano: "PRO", _papel: "usuario", _usuarioId: n.id, _departamento: n.departamento || "", _modulos: n.modulos || [], _obras: n.obras || [], _aprovador: n.aprovador === true, _autoAprovar: n.autoAprovar === true, _publicaDiario: n.publicaDiario === true, _editaGestao: n.editaGestao === true, _gestaoPremio: n.gestaoPremio === true, _trocarSenha: n.trocarSenha === true, _motivoTroca: p, _acessoAte: String(n.acessoAte || "") } };
}
}
return l || { ok: false, erro: "Usuário ou senha inválidos." };
},
precisaLoginNuvem: function () {
var e = this._usuario;
if (this.donoFalso(e)) return true;
if (!e || e.papel !== "admin" || e.email || e.usuarioId) return false;
return !!(this.contaMestre() || this._temEquipeLocal());
},
_emailDaLicenca: function () {
try {
if (typeof Licenca === "undefined" || !Licenca.status) return "";
var e = Licenca.status() || {};
return String(e.email || "").trim().toLowerCase();
} catch (f) { return ""; }
},
ehDonoDaLicenca: function (e) {
var f = this._emailDaLicenca();
if (!f) return false;
return String(e || "").trim().toLowerCase() === f;
},
redefinirSenha: function (e, f) {
var g = String(e || "").trim().toLowerCase();
if (this.ehDonoDaLicenca(g)) return this.backend.redefinirSenha(g, f);
if (this.contaMestre() || this._temEquipeLocal() || this._temEquipeDeQualquerDono(g)) {
var h = this._emailDaLicenca();
return { ok: false, erro: h
? "Só o dono da conta (" + h + ") redefine senha por aqui. Para os demais, quem troca a senha é o administrador, na tela de Usuários."
: "Esta conta tem usuários vinculados. Só o administrador redefine senha, na tela de Usuários. Se você é o dono e perdeu o acesso, ative a licença neste aparelho — aí o e-mail da licença libera a redefinição." };
}
return this.backend.redefinirSenha(g, f);
},
_temEquipeDeQualquerDono: function (e) {
var f = [];
try { f = this.backend._lerUsuarios() || []; } catch (j) { return false; }
var g = String(e || "").trim().toLowerCase();
for (var h = 0; h < f.length; h++) {
if (g && String(f[h].email || "").trim().toLowerCase() !== g) continue;
var i = this._equipe(f[h].empresaId);
if (i && i.length) return true;
}
return false;
},
_RECUP_JANELA_MS: 10 * 60 * 1000,
_recuperacao: null,
contasAdminNoAparelho: function () {
var e = [], f = {};
var g = function (m, n, o) {
n = String(n || "").trim().toLowerCase();
if (!n || f[o + "|" + m + "|" + n]) return;
f[o + "|" + m + "|" + n] = 1;
e.push({ empresaId: m, email: n, onde: o });
};
try { (this.backend._lerUsuarios() || []).forEach(function (m) { g(m.empresaId, m.email, "registrada"); }); } catch (m) {}
try {
var h = localStorage.length || 0;
for (var i = 0; i < h; i++) {
var j = localStorage.key(i), k = /^orcapro:(.+):conta$/.exec(String(j || ""));
if (!k) continue;
var l = null; try { l = JSON.parse(localStorage.getItem(j) || "null"); } catch (m) { l = null; }
if (l && l.email) g(k[1], l.email, "mestre");
}
} catch (m) {}
return e;
},
ehAdminNoAparelho: function (e) {
var f = String(e || "").trim().toLowerCase();
if (!f) return false;
return this.contasAdminNoAparelho().some(function (g) { return g.email === f; });
},
recuperacaoPorCodigoDisponivel: function () {
try {
return !!(typeof Licenca !== "undefined" && Licenca.deviceId && this._servidorRecup() && ((Licenca.chave && Licenca.chave()) || this._telefoneTrial()));
} catch (e) { return false; }
},
_telefoneTrial: function () {
try {
if (typeof Licenca !== "undefined" && Licenca.chave && Licenca.chave()) return "";
var e = (typeof Telemetria !== "undefined" && Telemetria.reg) ? Telemetria.reg() : null;
var f = String((e && e.telefone) || "").replace(/\D/g, "");
return f.length >= 10 ? f : "";
} catch (g) { return ""; }
},
_corpoRecup: function (e) {
var f = (Licenca.chave && Licenca.chave()) || "";
if (f) return { chave: f, deviceId: Licenca.deviceId(), email: e };
return { trial: true, telefone: this._telefoneTrial(), deviceId: Licenca.deviceId(), email: e };
},
_servidorRecup: function () {
try {
if (typeof Licenca !== "undefined" && Licenca._servidor) return Licenca._servidor();
return (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "";
} catch (e) { return ""; }
},
_postRecup: function (e, f) {
var g = this._servidorRecup();
if (!g || typeof fetch === "undefined") return Promise.resolve({ ok: false, erro: "Sem conexão com o servidor de licenças neste aparelho." });
return fetch(g + e, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) })
.then(function (h) { return h.json().catch(function () { return { ok: false, erro: "O servidor respondeu de um jeito inesperado (" + h.status + "). Tente de novo em instantes." }; }); })
.catch(function () {
return { ok: false, semRede: true, erro: "Sem internet agora — o código precisa do servidor. Confira a conexão e tente de novo." };
});
},
pedirCodigoSenha: function (e) {
var f = String(e || "").trim().toLowerCase();
if (!f || f.indexOf("@") < 1) return Promise.resolve({ ok: false, erro: "Digite o e-mail do administrador." });
if (!this.recuperacaoPorCodigoDisponivel()) {
return Promise.resolve({ ok: false, semLicenca: true, erro: "A recuperação por código usa a licença deste aparelho, e ele está sem licença ativa. Ative a licença e tente de novo — ou fale com o suporte." });
}
this._recuperacao = null;
return this._postRecup("/api/senha/codigo", this._corpoRecup(f));
},
conferirCodigoSenha: function (e, f) {
var g = this, h = String(e || "").trim().toLowerCase();
var i = String(f || "").replace(/\D/g, "");
if (i.length !== 6) return Promise.resolve({ ok: false, erro: "O código tem 6 dígitos. Confira o e-mail e digite os seis." });
if (!this.recuperacaoPorCodigoDisponivel()) return Promise.resolve({ ok: false, semLicenca: true, erro: "Este aparelho ficou sem licença ativa. Ative a licença e peça um código novo." });
var j = this._corpoRecup(h); j.codigo = i;
return this._postRecup("/api/senha/conferir", j)
.then(function (k) {
if (k && k.ok === true) g._recuperacao = { email: h, ate: Date.now() + g._RECUP_JANELA_MS };
return k || { ok: false, erro: "Sem resposta do servidor." };
});
},
mascararEmail: function (e) {
var f = String(e || "").trim(), g = f.indexOf("@");
if (g < 1) return "";
var h = f.slice(0, g), i = f.slice(g + 1);
return h.slice(0, h.length > 2 ? 2 : 1) + "***@" + i;
},
textoLicencaOutraEmpresa: function () {
var e = this.mascararEmail(this._emailLicencaAtiva()), f = "";
try {
var g = this.contasAdminNoAparelho(), h = this._adapter();
for (var i = 0; i < g.length && !f; i++) {
if (g[i].onde !== "mestre" || !h) continue;
var j = h.ler(g[i].empresaId, "conta", {});
if (j && j.empresa) f = String(j.empresa).trim();
}
} catch (l) { f = ""; }
var k = f ? (f + (e ? " (" + e + ")" : "")) : (e || "");
if (!k) return "";
return "Este navegador está com a licença de " + k + ". Se a sua empresa é outra, abra o OrçaPRO em outro navegador ou perfil — cada um guarda os dados de uma empresa. Trocar a chave deste navegador é com o administrador dessa empresa, depois de entrar (⚙ → Licença).";
},
ehDeForaDoAparelho: function (e) {
var f = String(e || "").trim().toLowerCase();
if (f.indexOf("@") < 1) return false;
try {
if (this.ehAdminNoAparelho(f)) return false;
if (this.existeLoginEquipe(f)) return false;
var g = ["local"];
this.contasAdminNoAparelho().forEach(function (k) { if (g.indexOf(k.empresaId) < 0) g.push(k.empresaId); });
for (var h = 0; h < g.length; h++) {
var i = this._equipe(g[h]);
for (var j = 0; j < i.length; j++) { if (String(i[j].login || "").trim().toLowerCase() === f) return false; }
}
} catch (k) { return false; }
return true;
},
avisoTrocaLicenca: function (e) {
return "Este aparelho já está licenciado" + (e || "") + ".\n\n"
+ "O link que você abriu pertence a OUTRA licença. "
+ "Trocar agora muda a empresa deste "
+ "aparelho na nuvem: os dados daqui passam a se misturar com os da outra empresa — "
+ "obras, usuários e configurações dos dois lados.\n\n"
+ "Só continue se este aparelho realmente mudou de empresa.\n\nTrocar a licença?";
},
_emailLicencaAtiva: function () {
var e = "";
try {
if (typeof Licenca !== "undefined") {
var f = Licenca.status ? Licenca.status() : null;
e = (f && f.email) || "";
if (!e && Licenca._lerExpDe && Licenca.chave) e = (Licenca._lerExpDe(Licenca.chave()) || {}).email || "";
}
} catch (g) { e = ""; }
return String(e || "").trim().toLowerCase();
},
resgateAdminPossivel: function (e) {
try {
if (this.contasAdminNoAparelho().length !== 0) return false;
if (!this._temDadosLocais()) return false;
if (!this.recuperacaoPorCodigoDisponivel()) return false;
if (e === undefined) return true;
var f = String(e || "").trim().toLowerCase();
if (this._telefoneTrial()) return f.indexOf("@") > 0;
return !!f && f === this._emailLicencaAtiva();
} catch (g) { return false; }
},
_temDadosLocais: function () {
if (this._temEquipeLocal()) return true;
try {
var e = localStorage.length || 0;
for (var f = 0; f < e; f++) {
var g = String(localStorage.key(f) || "");
if (g.indexOf("orcapro:local:") === 0 && g !== "orcapro:local:conta") return true;
}
} catch (h) {}
return false;
},
aplicarSenhaRecuperada: function (e, f) {
var g = String(e || "").trim().toLowerCase();
var h = this._recuperacao;
if (!h || h.email !== g) return { ok: false, erro: "Confirme o código enviado ao e-mail antes de definir a senha nova." };
if (Date.now() > h.ate) { this._recuperacao = null; return { ok: false, vencido: true, erro: "Passaram mais de 10 minutos desde a confirmação do código. Peça um código novo." }; }
if (!Util.naoVazio(f) || String(f).length < 4) return { ok: false, erro: "A nova senha precisa de ao menos 4 caracteres." };
var i = this, j = 0, k = 0, l = Util.agoraISO();
try {
if (this.backend.existe(g)) { var m = this.backend.redefinirSenha(g, f); if (m && m.ok) j++; else k++; }
} catch (r) { k++; }
var n = this._adapter();
this.contasAdminNoAparelho().forEach(function (r) {
if (r.onde !== "mestre" || r.email !== g || !n) return;
try {
var s = n.ler(r.empresaId, "conta", {});
if (!s || String(s.email || "").trim().toLowerCase() !== g) return;
s.senhaHash = i._hashSenha(f);
s.trocarSenha = false;
s.atualizadoEm = l;
if (n.gravar(r.empresaId, "conta", s) === false) k++; else j++;
} catch (t) { k++; }
});
if (!j && !k && n && this.resgateAdminPossivel(g)) {
try {
var o = "Minha Empresa";
try { var p = (Store.lerPrefs("local") || {}).responsavelTecnico; if (p && String(p.nome || "").trim()) o = String(p.nome).trim(); } catch (r) {}
var q = { id: "conta", empresa: o, email: g, senhaHash: this._hashSenha(f), atualizadoEm: l };
if (n.gravar("local", "conta", q) === false) k++; else j++;
} catch (r) { k++; }
}
if (!j) return { ok: false, erro: k ? "Não consegui gravar a senha nova neste aparelho (armazenamento cheio ou bloqueado). Faça backup e fale com o suporte." : "Não achei a conta de administrador " + g + " neste aparelho. Abra o sistema num aparelho onde esse administrador já entrou." };
this._recuperacao = null;
return { ok: true, contas: j, falhou: k };
},
autoEntrar: function () {
if (this._usuario) return this._usuario;
var e = [];
try { e = this.backend._lerUsuarios() || []; } catch (i) {}
for (var f = 0; f < e.length; f++) {
var g = this._equipe(e[f].empresaId);
if (g && g.length) return null;
}
if (this._temEquipeLocal()) return null;
if (this.contaMestre("local")) return null;
if (e.length) {
var h = e[0]; h._papel = "admin";
this._iniciarSessao(h);
return this._usuario;
}
this._iniciarSessao({ empresaId: "local", empresa: "Minha Empresa", email: "", plano: "PRO", _papel: "admin" });
return this._usuario;
},
_iniciarSessao: function (e) {
this._usuario = {
empresaId: e.empresaId, empresa: e.empresa, email: e.email, plano: e.plano,
papel: e._papel || "admin",
nome: e.nome || e.empresa || e.email,
nomePessoal: (function () {
var f = String(e.nome || "").trim();
return (f && f !== String(e.empresa || "").trim()) ? f : "";
})(),
usuarioId: e._usuarioId || null,
departamento: e._departamento || "",
modulos: e._modulos || null,
obras: e._obras || null,
aprovador: e._aprovador === true,
autoAprovar: e._autoAprovar === true,
publicaDiario: e._publicaDiario === true,
gestaoPremio: e._gestaoPremio === true,
editaGestao: e._editaGestao === true,
trocarSenha: e._trocarSenha === true,
motivoTroca: e._motivoTroca || "",
acessoAte: e._acessoAte || ""
};
this._recadoLicenca = "";
this._recadoSaida = "";
localStorage.setItem(b, JSON.stringify(this._usuario));
},
logout: function () {
this._usuario = null;
this._recadoSaida = "";
this._nomeDonoCache = null;
localStorage.removeItem(b);
}
};
a.Auth = d;
})(window);
