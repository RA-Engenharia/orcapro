/*RA:d0e848e3dc1610df11e33d05f2f19f7b:50ce53f63d1d3414b70665a9b50fda2e*/
(function (a) {
"use strict";
var b = {
nome: "",
cnpj: "",
responsavel: "",
titulo: "Engenheiro Civil",
crea: "",
registroNacional: "",
cidade: "",
endereco: "",
contato: "",
telefone: "",
whatsapp: "",
email: "",
site: "",
instagram: "",
gestao: "",
regimeTributario: "",
inscricaoMunicipal: "",
banco: "",
agencia: "",
conta: "",
socioNome: "",
socioCargo: "",
socioRg: "",
socioCpf: "",
rtNome: "",
rtCrea: "",
timbradoTopo: "",
timbradoFundo: ""
};
var c = {
campos: ["nome", "cnpj", "responsavel", "titulo", "crea", "registroNacional", "cidade", "endereco", "contato", "telefone", "whatsapp", "email", "site", "instagram", "gestao", "regimeTributario",
"inscricaoMunicipal", "banco", "agencia", "conta", "socioNome", "socioCargo", "socioRg", "socioCpf", "rtNome", "rtCrea", "timbradoTopo", "timbradoFundo"],
REGIMES: { simples: "Simples Nacional", presumido: "Lucro Presumido", real: "Lucro Real" },
regime: function () {
var d = String(this.dados().regimeTributario || "").toLowerCase();
return this.REGIMES[d] ? d : "";
},
regimeRotulo: function () { var d = this.regime(); return d ? this.REGIMES[d] : ""; },
_prefs: function () {
try { return (typeof Store !== "undefined" && typeof Auth !== "undefined") ? (Store.lerPrefs(Auth.empresaId()) || {}) : {}; }
catch (d) { return {}; }
},
dados: function () {
var d = (this._prefs().responsavelTecnico) || {};
var e = {};
this.campos.forEach(function (f) { e[f] = (d[f] != null && String(d[f]).trim() !== "") ? d[f] : b[f]; });
return e;
},
logo: function () { return this._prefs().logo || null; },
carimboConta: function () { var d = this._prefs().carimboConta; return d && typeof d === "object" ? d : null; },
salvarCarimboConta: function (d) {
var e = this._prefs();
if (d) e.carimboConta = d; else delete e.carimboConta;
Store.salvarPrefs(Auth.empresaId(), e);
},
logoHTML: function (d) {
var e = this.logo();
if (e) return '<img src="' + e + '" alt="logo" style="max-height:' + (d || 80) + 'px;max-width:260px;object-fit:contain">';
return '<div class="logo-ph">[LOGO ' + (typeof Util !== "undefined" ? Util.esc(this.dados().nome) : this.dados().nome) + ']</div>';
},
salvar: function (d, e) {
var f = this._prefs();
var g = (f.responsavelTecnico && typeof f.responsavelTecnico === "object") ? String(f.responsavelTecnico.gestao || "") : "";
if (d && String(d.gestao || "") !== g) f.gestaoEm = new Date().toISOString();
f.responsavelTecnico = d;
if (e !== undefined) { if (e) f.logo = e; else delete f.logo; }
Store.salvarPrefs(Auth.empresaId(), f);
return true;
},
salvarGestao: function (d) {
if (typeof Auth !== "undefined" && Auth.podeEditarGestao && !Auth.podeEditarGestao()) {
return { ok: false, erro: "Seu usuário não tem permissão para definir o responsável pelo planejamento e gestão. Peça ao administrador da conta (Usuários → editar → marcar a permissão)." };
}
var e = this._prefs();
var f = (e.responsavelTecnico && typeof e.responsavelTecnico === "object") ? e.responsavelTecnico : {};
f.gestao = String(d == null ? "" : d).trim();
e.responsavelTecnico = f;
e.gestaoEm = new Date().toISOString();
Store.salvarPrefs(Auth.empresaId(), e);
return { ok: true, valor: f.gestao };
},
salvarLogo: function (d) {
var e = this._prefs(); e.logo = d; Store.salvarPrefs(Auth.empresaId(), e);
},
docsCfg: function () {
var d = this._prefs().docs || {};
return {
creditos: d.creditos !== false,
marcaDagua: d.marcaDagua || "empresa",
qr: d.qr !== false,
citarBase: d.citarBase !== false
};
},
salvarDocsCfg: function (d) {
var e = this._prefs();
e.docs = { creditos: !!d.creditos, marcaDagua: d.marcaDagua === "nenhuma" ? "nenhuma" : "empresa", qr: !!d.qr, citarBase: d.citarBase !== false };
Store.salvarPrefs(Auth.empresaId(), e);
},
citarBasePrecos: function () { return this.docsCfg().citarBase; },
nomeDoc: function () {
var d = this.dados().nome;
if (d) return d;
try { var e = (typeof Auth !== "undefined") && Auth.usuario(); if (e && e.empresa) return e.empresa; } catch (f) {}
return "";
},
marcaDaguaTexto: function () {
return this.docsCfg().marcaDagua === "nenhuma" ? "" : this.nomeDoc();
},
creditoTexto: function () {
if (!this.docsCfg().creditos) return "";
return "Gerado pelo " + ((typeof CONFIG !== "undefined" && CONFIG.marca && CONFIG.marca.nome) || "OrçaPRO IA");
},
creditoHTML: function (d) {
var e = this.creditoTexto();
if (!e) return "";
return "<div style='text-align:right;font-size:8px;color:#999;margin-top:12px'>" + e +
(d ? " em " + new Date().toLocaleDateString("pt-BR") : "") + "</div>";
},
excelCreator: function () {
if (this.docsCfg().creditos) return (typeof CONFIG !== "undefined" && CONFIG.marca && CONFIG.marca.nome) || "OrçaPRO IA";
return this.nomeDoc() || " ";
},
DEFAULT: b,
fotoUsuario: function () {
try {
var d = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
if (d.usuarioId) {
var e = (Store.listar(Auth.empresaId(), "equipe") || []).filter(function (f) { return f && f.id === d.usuarioId; })[0];
return (e && e.foto) || "";
}
return this._prefs().fotoDono || "";
} catch (f) { return ""; }
},
salvarFotoUsuario: function (d) {
var e = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
if (e.usuarioId) {
var f = Store.listar(Auth.empresaId(), "equipe") || [];
var g = f.filter(function (i) { return i && i.id === e.usuarioId; })[0];
if (!g) return false;
if (d) g.foto = d; else delete g.foto;
Store.salvar(Auth.empresaId(), "equipe", g);
this._avisarPerfil();
return true;
}
var h = this._prefs();
if (d) h.fotoDono = d; else delete h.fotoDono;
Store.salvarPrefs(Auth.empresaId(), h);
this._avisarPerfil();
return true;
},
_avisarPerfil: function () {
try { if (typeof Telemetria !== "undefined" && Telemetria.perfilMudou) Telemetria.perfilMudou(); } catch (d) {}
},
nomeUsuario: function () {
try {
var d = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
if (d.usuarioId) {
var e = (Store.listar(Auth.empresaId(), "equipe") || []).filter(function (f) { return f && f.id === d.usuarioId; })[0];
return (e && e.nome) || "";
}
return String(this._prefs().nomeDono || "").trim();
} catch (f) { return ""; }
},
salvarNomeUsuario: function (d) {
var e = String(d == null ? "" : d).trim();
if (e.length > 60) e = e.substring(0, 60);
var f = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
if (f.usuarioId) {
return "somente-admin";
}
if (f.papel && f.papel !== "admin") return "somente-admin";
var g = this._prefs();
if (e) {
g.nomeDono = e;
g.nomeDonoEm = new Date().toISOString();
} else {
delete g.nomeDono;
g.nomeDonoEm = new Date().toISOString();
}
Store.salvarPrefs(Auth.empresaId(), g);
try {
if (typeof Auth !== "undefined") {
if (Auth.esquecerNome) Auth.esquecerNome();
var h = Auth.usuario && Auth.usuario();
if (h) h.nomePessoal = e;
}
} catch (i) {}
try { if (typeof Telemetria !== "undefined" && Telemetria.perfilMudou) Telemetria.perfilMudou(); } catch (i) {}
return true;
},
iniciais: function (d) {
var e = String(d || "").trim();
if (!e) return "?";
var f = e.split(/\s+/).filter(function (g) { return g.length > 1; });
if (!f.length) return e.charAt(0).toUpperCase();
if (f.length === 1) return f[0].substring(0, 2).toUpperCase();
return (f[0].charAt(0) + f[f.length - 1].charAt(0)).toUpperCase();
}
};
a.Empresa = c;
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
