/*RA:161c87606ff77e78d34678492fd50146:d1f856da9851b173ae47b0dd4c81110c*/
(function (a) {
"use strict";
function b(y) { return Array.isArray(y) ? y : []; }
function c(y) { return y == null ? "" : String(y); }
function d(y) { return c(y).replace(/[&<>"']/g, function (z) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]; }); }
function e() { return a.HidComponentes || null; }
function f() { return a.BimInstUI || null; }
function g(y) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(y); } catch (z) {} }
function h(y, z) { try { if (a.UI && a.UI.toast) a.UI.toast(y, z || "info"); } catch (A) {} }
var i = "orcapro:hid:componentes:fav", j = "orcapro:hid:componentes:rec", k = "orcapro:hid:componentes:tipo", l = 12, m = 60;
function n(y) { try { var z = a.localStorage ? a.localStorage.getItem(y) : null; var A = z ? JSON.parse(z) : null; return A && typeof A === "object" && !Array.isArray(A) ? A : {}; } catch (B) { return {}; } }
var o = { tubo: "tubo", conexao: "conexao", aparelho: "aparelho", "acessorio-tubo": "acessorio" };
var p = { tubo: "Tubo", conexao: "Conexão", aparelho: "Aparelho sanitário", acessorio: "Acessório de tubo" };
function q(y) { try { var z = a.localStorage ? a.localStorage.getItem(y) : null; var A = z ? JSON.parse(z) : null; return Array.isArray(A) ? A : []; } catch (B) { return []; } }
function r(y, z) { try { if (a.localStorage) a.localStorage.setItem(y, JSON.stringify(z)); return true; } catch (A) { return false; } }
var s = "<style>" +
"#bim-componentes .hg-topo{position:sticky;top:-8px;z-index:2;background:var(--rv-painel-bg,var(--card,#fff));padding:8px 0 6px;margin:-8px 0 2px}" +
"#bim-componentes .hg-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}" +
"#bim-componentes .hg-chip{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--rv-linha,var(--linha,#c9d6e4));background:transparent;color:inherit;border-radius:14px;padding:2px 9px;font:inherit;font-size:12px;line-height:1.35;cursor:pointer;min-height:0;box-shadow:none}" +
"#bim-componentes .hg-chip:hover{border-color:var(--rv-ativo-borda,var(--aco,#0d6ebd))}" +
"#bim-componentes .hg-chip.on{background:var(--aco,#0d6ebd);border-color:var(--aco,#0d6ebd);color:#fff}" +
"#bim-componentes .hg-chip i{width:9px;height:9px;border-radius:50%;flex:none;box-shadow:0 0 0 1px rgba(255,255,255,.55)}" +
"#bim-componentes .hg-chip small{opacity:.7;font-size:11px}" +
"#bim-componentes .hg-grupo{font-weight:700;font-size:13.5px;margin:14px 0 0}" +
"#bim-componentes .hg-sec{display:flex;align-items:center;gap:7px;font-weight:700;font-size:12.5px;margin:12px 0 6px;padding-bottom:4px;border-bottom:1px solid var(--rv-linha,var(--linha,#c9d6e4))}" +
"#bim-componentes .hg-sec i{width:10px;height:10px;border-radius:3px;flex:none}#bim-componentes .hg-sec small{font-weight:400;opacity:.7}" +
"#bim-componentes .hg-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));grid-auto-flow:dense;gap:8px}" +
"#bim-componentes .hg-grade>[data-comp=ficha]{grid-column:1/-1;margin:0!important}" +
"#bim-componentes .hg-card{position:relative;display:flex;flex-direction:column;min-width:0;border:1px solid var(--rv-linha,var(--linha,#c9d6e4));border-radius:8px;overflow:hidden;cursor:pointer;text-align:center}" +
"#bim-componentes .hg-card:hover,#bim-componentes .hg-card:focus-visible{border-color:var(--rv-ativo-borda,var(--aco,#0d6ebd));box-shadow:0 0 0 1px var(--rv-ativo-borda,var(--aco,#0d6ebd));outline:none}" +
"#bim-componentes .hg-card.sel{border-color:var(--aco,#0d6ebd);box-shadow:0 0 0 2px var(--aco,#0d6ebd)}" +
"#bim-componentes .hg-foto{height:92px;padding:6px;box-sizing:border-box;background:#fff;display:flex;align-items:center;justify-content:center}" +
"#bim-componentes .hg-foto img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}" +
"#bim-componentes .hg-sem{font-size:11px;color:#6b7280}" +
"#bim-componentes .hg-nome{font-size:12px;font-weight:600;line-height:1.25;padding:6px 6px 0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow-wrap:anywhere}" +
"#bim-componentes .hg-sub{font-size:11px;line-height:1.25;opacity:.78;padding:2px 6px 7px}" +
"#bim-componentes .hg-av{position:absolute;top:4px;right:4px;font-size:10px;line-height:1.3;padding:1px 5px;border-radius:8px;background:#fff7e6;color:#8a4b00;border:1px solid #f0c98a}" +
"#bim-componentes .hg-fav{position:absolute;top:2px;left:5px;color:var(--aco,#0d6ebd);font-size:13px}" +
"#bim-componentes .hg-ficha-img{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:8px;padding:8px;background:#fff;border:1px solid var(--linha,#c9d6e4);border-radius:8px}" +
"#bim-componentes .hg-ficha-img img{max-height:150px;max-width:48%;object-fit:contain}" +
"</style>";
var t = { montante: "entrada (montante)", jusante: "saída (jusante)", derivacao: "derivação", passagem: "passagem", ponto: "ponto (rosca)", tampa: "tampa", entrada: "entrada", saida: "saída" };
function u(y) { return t[y] || c(y) || "—"; }
function v(y) {
if (!y || y.length !== 3) return "—";
var z = ["X", "Y", "Z"], A, B = [];
for (A = 0; A < 3; A++) if (Math.abs(y[A]) > 0.99) return (y[A] > 0 ? "+" : "−") + z[A] + (A === 1 ? (y[A] > 0 ? " (para cima)" : " (para baixo)") : "");
for (A = 0; A < 3; A++) if (Math.abs(y[A]) > 0.01) B.push((y[A] > 0 ? "+" : "−") + z[A]);
return "diagonal " + B.join("") + " (" + y.map(function (C) { return String(Math.round(C * 100) / 100).replace(".", ","); }).join("; ") + ")";
}
var w = { soldavel: "soldável", rosca: "rosca", termofusao: "termofusão", junta_elastica: "junta elástica", flange: "flange", indefinida: "a conferir" };
var x = {
estado: { q: "", filtros: {}, aba: "todos", sel: null, abertos: {}, menu: null, sec: "", tp: "" },
_G: null,
favoritos: function () { return q(i); },
ehFavorito: function (y) { return this.favoritos().indexOf(y) >= 0; },
alternarFavorito: function (y) {
var z = this.favoritos(), A = z.indexOf(y);
if (A >= 0) z.splice(A, 1); else z.push(y);
r(i, z); return A < 0;
},
recentes: function () { return q(j); },
usar: function (y) { var z = this.recentes().filter(function (A) { return A !== y; }); z.unshift(y); r(j, z.slice(0, l)); },
tipoEscolhido: function (y) {
if (!y || !y.tipos || !y.tipos.length) return y ? y.tipoId || "" : "";
var z = n(k)[y.id];
return z && y.tipos.some(function (A) { return A.id === z; }) ? z : (y.tipoPadrao || y.tipoId);
},
escolherTipo: function (y, z) { var A = n(k); A[y] = z; return r(k, A); },
vista: function (y) {
var z = e(), A = y && typeof y === "object" ? y : (z ? z.item(y) : null); if (!A || !A.tipos || !z || !z.itemComTipo) return A;
var B = this.tipoEscolhido(A);
return B === A.tipoId ? A : (z.itemComTipo(A.id, B, A) || A);
},
alternar: function (y, z) {
if (this.aberto() && !this.estado.menu) return this.fechar();
return this.abrir(z);
},
abrir: function (y, z, A) {
var B = f();
this._G = y || (B && B._G) || this._G;
if (B && B.ativo && !B.ativo()) { h("Componentes estão na prévia do modelador: abra com ?previa=modelador.", "aviso"); return false; }
if (z) { this.estado.filtros = {}; Object.keys(z).forEach(function (D) { x.estado.filtros[D] = z[D]; }); this.estado.aba = "todos"; }
if (this.estado.menu) { this.estado.menu = null; this.estado.q = ""; } this.estado.sec = this.estado.tp = "";
if (!this._flutuar(A || this._botao("componentes"))) { if (this._G && this._G._bimAbrirPainel) this._G._bimAbrirPainel("componentes"); }
this.render();
var C = this;
if (!a.HidFamilias && a.Carregar && Carregar.temGrupo && Carregar.temGrupo("hidro")) {
Carregar.grupo("hidro").then(function () { if (e()) e().esquecer(); C.render(); }, function () {});
}
return true;
},
fechar: function () {
var y = typeof document !== "undefined" ? document.getElementById("bim-componentes") : null;
if (y) y.style.display = "none";
this._soltarFora();
return true;
},
aberto: function () { var y = typeof document !== "undefined" ? document.getElementById("bim-componentes") : null; return !!y && y.style.display !== "none" && y.offsetWidth > 0; },
_botao: function (y) {
if (typeof document === "undefined") return null;
var z = document.querySelectorAll('[data-rv-cmd="' + y + '"]'), A;
for (A = 0; A < z.length; A++) if (z[A].offsetWidth > 0) return z[A];
return z[0] || null;
},
_flutuar: function (y) {
if (typeof document === "undefined") return false;
var z = document.getElementById("bim-componentes"); if (!z) return false;
if (z.parentNode !== document.body) document.body.appendChild(z);
z.setAttribute("data-comp-flutuante", "1"); z.setAttribute("role", "dialog"); z.setAttribute("aria-label", this.estado.menu ? p[this.estado.menu] : "Componentes");
var A = a.innerWidth || 1200, B = a.innerHeight || 800, C = Math.min(660, A - 16);
var D = y && y.getBoundingClientRect ? y.getBoundingClientRect() : { left: 80, bottom: 120 };
z.style.cssText = "display:block;position:fixed;z-index:100002;left:" + Math.max(8, Math.min(D.left, A - C - 8)) + "px;top:" + Math.round(D.bottom + 2) + "px;width:" + C + "px;max-height:" + Math.max(240, Math.round(B - D.bottom - 16)) + "px;overflow:auto;box-sizing:border-box;padding:8px;" +
"background:var(--rv-painel-bg,var(--card,#fff));color:var(--rv-painel-tx,var(--texto,#1a1a1a));border:1px solid var(--rv-linha-forte,var(--linha,#b4b4b4));border-radius:8px;box-shadow:0 10px 28px var(--rv-sombra,rgba(0,0,0,.22))";
this._ancora = y || null;
this._prenderFora(z);
return true;
},
_prenderFora: function (y) {
var z = this; this._soltarFora();
this._fora = function (A) {
if (A.type === "keydown" || A.type === "keyup") { if (A.key === "Escape" || A.keyCode === 27) z.fechar(); return; }
if (y.contains(A.target) || (z._ancora && z._ancora.contains && z._ancora.contains(A.target))) return;
var B = z._ancora && z._ancora.getAttribute ? z._ancora.getAttribute("data-rv-cmd") : null;
if (B && A.target && A.target.closest && A.target.closest('[data-rv-cmd="' + B + '"]')) return;
z.fechar();
};
document.addEventListener("pointerdown", this._fora, true);
(a.addEventListener ? a : document).addEventListener("keydown", this._fora, true); (a.addEventListener ? a : document).addEventListener("keyup", this._fora, true);
},
_soltarFora: function () {
if (this._fora && typeof document !== "undefined") { document.removeEventListener("pointerdown", this._fora, true); (a.removeEventListener ? a : document).removeEventListener("keydown", this._fora, true); (a.removeEventListener ? a : document).removeEventListener("keyup", this._fora, true); }
this._fora = null;
},
abrirMenu: function (y, z, A) {
var B = f(); this._G = A || (B && B._G) || this._G;
if (!p[y]) return false;
if (this.estado.menu !== y) { this.estado.q = ""; this.estado.sec = ""; this.estado.tp = ""; }
this.estado.menu = y;
if (!this._flutuar(z || this._botao(y === "acessorio" ? "acessorio-tubo" : y))) return false;
this.render();
var C = document.getElementById("bim-componentes"); if (C) C.scrollTop = 0;
var D = document.querySelector('#bim-componentes [data-comp="busca"]'); try { if (D) D.focus(); } catch (F) {}
var E = this;
if (!a.HidFamilias && a.Carregar && Carregar.temGrupo && Carregar.temGrupo("hidro")) Carregar.grupo("hidro").then(function () { if (e()) e().esquecer(); if (E.estado.menu === y) E.render(); }, function () {});
return true;
},
instalarFita: function (y) {
var z = this; y = y || (typeof document !== "undefined" ? document : null);
if (!y || this._fitaLigada) return false;
this._fitaLigada = true;
y.addEventListener("click", function (A) {
var B = A.target && A.target.closest ? A.target.closest("[data-rv-cmd]") : null; if (!B) return;
var C = o[B.getAttribute("data-rv-cmd")]; if (!C || B.disabled) return;
var D = f(); if (!D || (D.ativo && !D.ativo())) return;
var E = z.estado.menu === C && z.aberto();
var F = B.getAttribute("data-rv-cmd");
setTimeout(function () { if (E) z.fechar(); else z.abrirMenu(C, z._botao(F) || B); }, 0);
}, true);
return true;
},
executar: function (y, z) {
var A = y && y.acao, B = f();
if (!A) return false;
if (A.tipo === "abrirTemplate") return this.abrirTemplate(A.id);
if (!B) { h("O visualizador 3D ainda não abriu.", "aviso"); return false; }
var C = false;
if (A.tipo === "armarTubo") {
if (A.disponivel === false) { h("Este tubo ainda não é material do OrçaPRO: " + (y.selos[0] || ""), "aviso"); return false; }
C = B.armar("tubo", { sistema: A.sistema });
if (C && B.cfg) { if (B.cfg.material !== A.material) B.mudarCfg("i:material", A.material); if (A.pn) B.mudarCfg("i:pn", A.pn); }
} else if (A.tipo === "armarPeca") C = B.armar("peca", { sistema: A.sistema, peca: A.peca });
else if (A.tipo === "armarAcessorio") { C = B.armar("acessorio", { famId: A.famId, tipoId: A.tipoId }); if (C && B._p12) { B._p12.acFam = A.famId; B._p12.acTipo = A.tipoId; } }
else if (A.tipo === "colocarFamilia") C = B.colocarFamilia(A.famId, A.tipoId);
else if (A.tipo === "conexaoManual") C = B.armarConexaoManual(A.conexao, A.material);
if (C !== false) { this.usar(y.id); this._armadoId = y.id; if (z) return true; var D = typeof document !== "undefined" ? document.getElementById("bim-componentes") : null; if (D && D.getAttribute("data-comp-flutuante")) this.fechar(); }
return C !== false;
},
_inserirDuplo: function (y, z) {
var A = Date.now(), B = this._ultIns;
if (!this._semTrava && B && B.id === y && A - B.t < 600) return false;
this._ultIns = { id: y, t: A };
var C = this.vista(y), D = !!(C && C.acao && C.acao.disponivel !== false && this.executar(C, z));
this._ultIns.t = Date.now();
return D;
},
_desarmar: function () {
var y = f(), z = a.BIM, A = a.BimRibbon;
try { if (z && z.editarArmar) z.editarArmar(null); } catch (B) {}
if (y) y.cfg = null;
try { if (A && A.setAtivo) ["tubo", "aparelho", "eletroduto", "eletrocalha", "acessorio-tubo", "linha-ref"].forEach(function (B) { if (A.comando && A.comando(B)) A.setAtivo(B, false); }); if (a.BimShell && BimShell.pintarFita) BimShell.pintarFita(); } catch (B) {}
},
abrirTemplate: function (y) {
var z = f(), A = (z && z._G) || this._G;
if (A && A._optplRA) { A._optplRA(); return true; }
h("Os templates RA abrem pela fita (Arquivo > Templates).", "aviso");
return false;
},
_lista: function () {
var y = e(); if (!y) return [];
var z = this.estado;
if (z.menu && y.daCategoria) return y.daCategoria(z.menu, z.q);
var A = y.buscar(z.q, z.filtros);
if (z.aba === "favoritos") { var B = this.favoritos(); A = A.filter(function (D) { return B.indexOf(D.id) >= 0; }); }
else if (z.aba === "recentes") { var C = this.recentes(); A = A.filter(function (D) { return C.indexOf(D.id) >= 0; }).sort(function (D, E) { return C.indexOf(D.id) - C.indexOf(E.id); }); }
return A;
},
_selo: function (y) {
var z = /^(sem|a conferir|indispon)/.test(y);
return '<span style="display:inline-block;font-size:10.5px;padding:1px 6px;border-radius:9px;margin:0 3px 3px 0;border:1px solid ' + (z ? "var(--amarelo,#b45309)" : "var(--linha,#c9d6e4)") + ";background:" + (z ? "var(--tinta-aviso,rgba(170,98,0,.13))" : "var(--surface-2,#eef2f7)") + ';color:var(--texto,#111d2b)">' + d(y) + "</span>";
},
_htmlTipo: function (y, z) {
if (!y || !y.tipos || y.tipos.length < 2) return "";
var A = y.tipoId;
var B = z === "linha" ? "display:block;width:calc(100% - 12px);min-width:0;box-sizing:border-box;font-size:11px;margin:0 6px 7px" : "display:block;width:100%;min-width:0;box-sizing:border-box;font-size:12px;margin:6px 0 0";
return '<select data-comp="tipo" data-cid="' + d(y.id) + '" aria-label="Tipo de ' + d(y.nome) + '" title="Tipo que a peça coloca" style="' + B + '">' +
y.tipos.map(function (C) { return '<option value="' + d(C.id) + '"' + (C.id === A ? " selected" : "") + ">" + d(C.nome) + "</option>"; }).join("") + "</select>";
},
_htmlFicha: function (y) {
var z = this, A = '<div data-comp="ficha" style="border:1px solid var(--linha,#c9d6e4);border-radius:10px;padding:10px;margin:8px 0;background:var(--surface,#fff)">';
A += '<div style="display:flex;gap:8px;align-items:flex-start">';
A += '<div style="flex:1;min-width:0"><b style="font-size:13.5px">' + d(y.nome) + '</b><div class="muted" style="font-size:11.5px">' + d(y.grupo) + (y.origem && y.origem !== "RA" ? " · " + d(y.origem) : "") + "</div></div>" +
'<button class="btn sm icone" data-comp="fav" data-cid="' + d(y.id) + '" title="' + (this.ehFavorito(y.id) ? "Tirar dos favoritos" : "Guardar nos favoritos") + '" aria-label="Favorito">' + (this.ehFavorito(y.id) ? "★" : "☆") + "</button></div>";
if (y.foto) A += '<div class="hg-ficha-img"><img src="' + d(y.foto.foto) + '" alt="' + d(y.nome) + '" onerror="this.src=\'' + d(y.icone) + '\';this.onerror=null">' + (y.foto.desenho ? '<img src="' + d(y.foto.desenho) + '" alt="Desenho com as medidas do fabricante" onerror="this.style.display=\'none\'">' : "") + "</div>";
else if (y.icone) A += '<div class="hg-ficha-img"><img src="' + d(y.icone) + '" alt="' + d(y.nome) + '" onerror="this.parentNode.style.display=\'none\'"></div>';
A += this._htmlTipo(y, "ficha");
if (y.selos.length) A += '<div style="margin-top:6px">' + y.selos.map(function (G) { return z._selo(G); }).join("") + "</div>";
var B = [];
if (y.sistemas.length) { var C = a.BimInst; B.push(["Sistema", y.sistemas.map(function (G) { return C && C.SISTEMAS[G] ? C.SISTEMAS[G].nome : G; }).join(", ")]); }
if (y.materialNome) B.push(["Material", y.materialNome]);
if (y.fabricante) B.push(["Fabricante", y.fabricante]);
B.push(["Fonte", y.fonte || "— (sem fonte registrada)"]);
if (y.dns.length) B.push(["DNs", y.dns.join(", ")]);
var D = y.foto && y.foto.codigos ? Object.keys(y.foto.codigos) : [];
if (D.length) B.push(["Códigos", D.map(function (G) { return G.replace(/x/g, " × ") + ": " + y.foto.codigos[G]; }).join("  ·  ")]);
if (y.foto) B.push(["Foto", y.foto.origem]);
if (y.descricao) B.push(["Obs.", y.descricao]);
A += '<table style="font-size:12px;margin:6px 0;border-collapse:collapse;width:100%">' + B.map(function (G) { return '<tr><td class="muted" style="padding:1px 8px 1px 0;white-space:nowrap;vertical-align:top">' + d(G[0]) + '</td><td style="padding:1px 0;word-break:break-word">' + d(G[1]) + "</td></tr>"; }).join("") + "</table>";
if (y.portas.length) {
A += '<b style="font-size:12px">Portas</b><table class="tbl" data-comp="portas" style="font-size:11.5px;margin:3px 0 6px"><thead><tr><th>Porta</th><th>Papel</th><th>DN</th><th>Junta</th><th>Direção</th></tr></thead><tbody>' +
y.portas.map(function (G) {
var H = G.dn != null && G.dn !== "" ? String(G.dn) : (G.rosca ? G.rosca + '"' : "—");
return "<tr><td>" + d(G.id) + (G.opcional ? " (opcional)" : "") + "</td><td>" + d(u(G.papel)) + "</td><td>" + d(H) + "</td><td>" + d(w[G.junta] || G.junta || "—") + "</td><td>" + d(v(G.dir)) + "</td></tr>";
}).join("") + "</tbody></table>";
} else A += '<p class="muted" style="font-size:11.5px;margin:4px 0">Sem portas declaradas para este item.</p>';
var E = y.acao && y.acao.tipo === "abrirTemplate" ? "Abrir" : (y.acao && y.acao.tipo === "conexaoManual" ? "Inserir (clicar num nó)" : "Inserir");
var F = y.acao && y.acao.disponivel === false;
A += '<div style="display:flex;gap:6px;justify-content:flex-end"><button class="btn sm primary" data-comp="inserir" data-cid="' + d(y.id) + '"' + (F ? ' disabled title="' + d(y.selos[0] || "") + '"' : "") + ">" + E + "</button></div></div>";
return A;
},
_tituloConferir: function (y, z) {
var A = y.conferirCotas || [];
if (A.length && z.some(function (B) { return /^a conferir/.test(B); }))
return "Confira no catálogo do fabricante antes de comprar: " + A.join("; ") + ". " + z.join(" · ");
return z.join(" · ");
},
_htmlLinha: function (y, z) {
var A = a.HidGaleria, B = y.selos.filter(function (F) { return /^(sem|a conferir|indispon)/.test(F); }), C = A ? A.rotulo(y, this.estado.menu || "") : { nome: y.nome, sub: "" };
var D = '<span class="hg-sem">sem foto</span>', E = y.nome + (y.foto ? "\n" + y.foto.origem : "");
return '<div class="comp-item hg-card' + (z ? " sel" : "") + '" data-comp="item" data-cid="' + d(y.id) + '" role="button" tabindex="0" title="' + d(E) + '" aria-label="' + d(y.nome) + '">' +
'<div class="hg-foto">' + (y.icone ? '<img src="' + d(y.icone) + '" alt="" loading="lazy" onerror="this.outerHTML=\'&lt;span class=hg-sem&gt;sem foto&lt;/span&gt;\'">' : D) + "</div>" +
'<div class="hg-nome">' + d(C.nome) + '</div><div class="hg-sub">' + d(C.sub) + "</div>" + (this.estado.menu ? this._htmlTipo(y, "linha") : "") +
(B.length ? '<span class="hg-av" title="' + d(this._tituloConferir(y, B)) + '">' + (B[0].indexOf("indispon") === 0 ? "indisp." : (/sem cota/.test(B.join()) ? "sem cota" : "a conferir")) + "</span>" : "") +
(this.ehFavorito(y.id) ? '<span class="hg-fav" aria-label="favorito">★</span>' : "") + "</div>";
},
_htmlChips: function (y) {
var z = this.estado, A = "";
function B(C, D, E, F) {
if (C.length < 2) return "";
return '<div class="hg-chips" role="group" aria-label="' + F + '"><button type="button" class="hg-chip' + (E ? "" : " on") + '" data-comp="chip" data-qual="' + D + '" data-val="" aria-pressed="' + !E + '">' + F + "</button>" + C.map(function (G) {
return G.n || G.id === E ? '<button type="button" class="hg-chip' + (G.id === E ? " on" : "") + '" data-comp="chip" data-qual="' + D + '" data-val="' + d(G.id) + '" title="' + d(G.nome) + '" aria-pressed="' + (G.id === E) + '">' + (G.cor ? '<i style="background:' + d(G.cor) + '"></i>' : "") + d(G.curto || G.nome) + " <small>" + G.n + "</small></button>" : "";
}).join("") + "</div>";
}
A += B(y.chips, "sec", z.sec, "Todos"); if (y.tipos.length) A += B(y.tipos, "tp", z.tp, "Todos os tipos");
return A;
},
_htmlGaleria: function (y, z) {
var A = this, B = this.estado, C = "", D = null, E = false;
y.secoes.forEach(function (F) {
if (!B.menu && F.grupo !== D) { D = F.grupo; C += '<div class="hg-grupo">' + d(D) + "</div>"; }
if (B.menu || F.nome !== F.grupo) C += '<div class="hg-sec">' + (F.cor ? '<i style="background:' + d(F.cor) + '"></i>' : "") + d(F.nome) + " <small>" + F.itens.length + "</small></div>";
else C += '<div style="height:6px"></div>';
var G = B.menu || B.abertos[F.id];
C += '<div class="hg-grade">';
F.itens.forEach(function (H, I) {
if (!G && I >= m) return;
C += A._htmlLinha(H, !B.menu && H.id === B.sel);
if (z && z.ficha && H.id === B.sel) { C += A._htmlFicha(z.ficha); E = true; }
});
C += "</div>";
if (!G && F.itens.length > m) C += '<button class="btn sm" data-comp="mais" data-cgrupo="' + d(F.id) + '" style="margin-top:6px">Mostrar os ' + (F.itens.length - m) + " restantes de " + d(F.nome) + "</button>";
});
return { html: C, fichaPosta: E };
},
render: function () {
var y = typeof document !== "undefined" ? document.getElementById("bim-componentes-corpo") : null; if (!y) return false;
var z = e(), A = this, B = this.estado;
if (!z) { y.innerHTML = '<p class="muted">O catálogo de componentes ainda não carregou.</p>'; return false; }
var C = z.filtrosDisponiveis(), D = this._lista().map(function (U) { return U.tipos ? A.vista(U) || U : U; }), E = B.sel && !B.menu ? this.vista(B.sel) : null, F = s, G = a.HidGaleria;
if (!G) { y.innerHTML = '<p class="muted">A galeria de peças ainda não carregou.</p>'; return false; }
function H(U, V, W) { return '<option value="' + d(U.id != null ? U.id : U) + '"' + ((U.id != null ? U.id : U) === V ? " selected" : "") + ">" + d(U.nome != null ? U.nome : U) + "</option>"; }
if (B.menu) {
var I = G.montar(D, { cat: B.menu, secao: B.sec, tipo: B.tp, ordemDaBusca: !!B.q });
if (!I.total && D.length) { B.sec = B.tp = ""; I = G.montar(D, { cat: B.menu, ordemDaBusca: !!B.q }); }
F += '<div class="hg-topo"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:14px">' + d(p[B.menu]) + "</b>" +
'<input type="search" data-comp="busca" placeholder="Buscar em ' + d(p[B.menu].toLowerCase()) + '…" value="' + d(B.q) + '" aria-label="Buscar ' + d(p[B.menu]) + '" style="flex:1;min-width:0;box-sizing:border-box">' +
'<button class="btn sm icone" data-comp="fechar" aria-label="Fechar" title="Fechar (Esc)">✕</button></div>' + this._htmlChips(I) + "</div>";
if (!D.length) F += '<p class="muted" style="font-size:12.5px">Nada encontrado.</p>';
F += this._htmlGaleria(I, null).html;
F += '<p class="muted" style="font-size:11px;margin-top:8px">Clique na peça para colocar no modelo. Fotos: catálogos dos fabricantes. Lista completa em Componentes.</p>';
var J = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute("data-comp") === "busca", K = J ? document.activeElement.selectionStart : 0;
y.innerHTML = F;
if (J) { var L = y.querySelector('[data-comp="busca"]'); if (L) { L.focus(); try { L.setSelectionRange(K, K); } catch (U) {} } }
this._ligar(y);
return true;
}
F += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px"><b style="flex:1;font-size:13px">Componentes</b><button class="btn sm icone" data-comp="fechar" aria-label="Fechar" title="Fechar (Esc)">✕</button></div>';
F += '<input type="search" data-comp="busca" placeholder="Buscar: joelho azul, caixa sifonada, registro de pressão, boia…" value="' + d(B.q) + '" aria-label="Buscar componentes" style="width:100%;box-sizing:border-box;margin-bottom:6px">';
F += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px">' +
'<select data-comp="f-grupo" style="width:100%;min-width:0" aria-label="Grupo"><option value="">Todos os grupos</option>' + z.GRUPOS.map(function (U) { return H(U, B.filtros.grupo); }).join("") + "</select>" +
'<select data-comp="f-sistema" style="width:100%;min-width:0" aria-label="Sistema"><option value="">Todos os sistemas</option>' + C.sistemas.map(function (U) { return H(U, B.filtros.sistema); }).join("") + "</select>" +
'<select data-comp="f-material" style="width:100%;min-width:0" aria-label="Material"><option value="">Todos os materiais</option>' + C.materiais.map(function (U) { return H(U, B.filtros.material); }).join("") + "</select>" +
'<select data-comp="f-fabricante" style="width:100%;min-width:0" aria-label="Fabricante"><option value="">Todos os fabricantes</option>' + C.fabricantes.map(function (U) { return H(U, B.filtros.fabricante); }).join("") + "</select></div>";
F += '<label style="font-size:12px;display:flex;gap:5px;align-items:center;margin-bottom:6px"><input type="checkbox" data-comp="f-cota"' + (B.filtros.soComCota ? " checked" : "") + '> Só com cota de catálogo</label>';
F += '<div role="tablist" style="display:flex;gap:4px;margin-bottom:6px">' + [["todos", "Todos"], ["favoritos", "Favoritos"], ["recentes", "Recentes"]].map(function (U) {
return '<button class="btn sm' + (B.aba === U[0] ? " primary" : "") + '" role="tab" aria-selected="' + (B.aba === U[0]) + '" data-comp="aba" data-caba="' + U[0] + '">' + U[1] + "</button>"; }).join("") + "</div>";
var M = !!E && !this._fichaNoTopo, N = false;
if (E && !M) { F += this._htmlFicha(E); N = true; }
if (!D.length) F += '<p class="muted" style="font-size:12.5px">' + (B.aba === "favoritos" ? "Nenhum favorito ainda: abra uma ficha e toque na estrela." : (B.aba === "recentes" ? "Nada inserido ainda." : "Nada encontrado para essa busca e esses filtros.")) + "</p>";
else {
var O = G.montar(D, { grupos: z.GRUPOS, ordemDaBusca: !!B.q || B.aba === "recentes" }), P = this._htmlGaleria(O, { ficha: M ? E : null });
F += P.html; if (P.fichaPosta) N = true;
}
if (E && !N) { var Q = this._htmlFicha(E); F = F.replace('<div role="tablist"', function (U) { return Q + U; }); }
F += '<p class="muted" style="font-size:11px;margin-top:10px">' + z.todos().length + " componentes. Conexão: escolha aqui, clique no nó da rede e ela fica gravada ali (Propriedades do nó: Voltar ao automático).</p>";
var R = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute("data-comp") === "busca", S = R ? document.activeElement.selectionStart : 0;
y.innerHTML = F;
if (R) { var T = y.querySelector('[data-comp="busca"]'); if (T) { T.focus(); try { T.setSelectionRange(S, S); } catch (U) {} } }
this._ligar(y);
if (E && this._rolarFicha) this._rolarAgora();
return true;
},
_rolarAgora: function () {
this._rolarFicha = false; if (this._fichaNoTopo) return;
var y = typeof document !== "undefined" ? document.getElementById("bim-componentes-corpo") : null, z = y ? y.querySelector('[data-comp="ficha"]') : null;
if (z && z.scrollIntoView) try { z.scrollIntoView({ block: "nearest" }); var A = z.querySelector('[data-comp="inserir"]'); if (A) A.scrollIntoView({ block: "nearest" }); } catch (B) {}
},
_ligar: function (y) {
var z = this, A = this.estado, B = null;
y.oninput = function (C) {
var D = C.target, E = D.getAttribute && D.getAttribute("data-comp");
if (E === "busca") { A.q = D.value; clearTimeout(B); B = setTimeout(function () { z.render(); }, 160); }
};
y.onchange = function (C) {
var D = C.target, E = D.getAttribute && D.getAttribute("data-comp");
if (E === "f-grupo") A.filtros.grupo = D.value || undefined;
else if (E === "f-sistema") A.filtros.sistema = D.value || undefined;
else if (E === "f-material") A.filtros.material = D.value || undefined;
else if (E === "f-fabricante") A.filtros.fabricante = D.value || undefined;
else if (E === "f-cota") A.filtros.soComCota = !!D.checked;
else if (E === "tipo") {
var F = D.getAttribute("data-cid"); z.escolherTipo(F, D.value);
var G = (A.menu || z._armadoId === F) ? z.vista(F) : null;
if (G && G.acao && G.acao.disponivel !== false) { if (A.menu) { z._desarmar(); z.executar(G); return; } z.executar(G, true); }
}
else return;
z.render();
};
y.onclick = function (C) {
var D = C.target.closest ? C.target.closest("[data-comp]") : null; if (!D) return;
var E = D.getAttribute("data-comp"), F = D.getAttribute("data-cid");
if (E === "chip") { var G = D.getAttribute("data-qual"), H = D.getAttribute("data-val"); A[G] = A[G] === H ? "" : H; z.render(); var I = a.document.getElementById("bim-componentes"); if (I) I.scrollTop = 0; return; }
if (E === "tipo") return;
if (E === "fechar") { z.fechar(); return; }
if (E === "item" && A.menu) { var J = z.vista(F); if (J && J.acao && J.acao.disponivel !== false) { z._desarmar(); z.executar(J); } else if (J) h(J.selos[0] || "Indisponível.", "aviso"); return; }
if (E === "item") {
var K = Date.now(), L = (C.detail >= 2 || (z._ultClique && z._ultClique.id === F && K - z._ultClique.t < 450)) && A.sel === F;
z._ultClique = { id: F, t: K };
if (L) { z._ultClique = null; if (z._inserirDuplo(F)) z.render(); return; }
A.sel = F;
var M = z.vista(F); if (M && M.acao && M.acao.disponivel !== false && M.acao.tipo !== "abrirTemplate") z._inserirDuplo(F, true);
z.render();
setTimeout(function () { if (A.sel === F) { z._rolarFicha = true; z._rolarAgora(); } }, 460);
}
else if (E === "aba") { A.aba = D.getAttribute("data-caba"); z.render(); }
else if (E === "fav") { z.alternarFavorito(F); z.render(); }
else if (E === "mais") { A.abertos[D.getAttribute("data-cgrupo")] = true; z.render(); }
else if (E === "inserir") { var N = z.vista(F); if (N && z.executar(N) && z.aberto()) z.render(); }
};
y.ondblclick = function (C) {
var D = C.target.closest ? C.target.closest('[data-comp="item"]') : null; if (!D || A.menu || (C.target.closest && C.target.closest('[data-comp="tipo"]'))) return;
if (z._inserirDuplo(D.getAttribute("data-cid"))) z.render();
};
y.onkeydown = function (C) {
if (A.menu && C.key === "Enter" && C.target.getAttribute && C.target.getAttribute("data-comp") === "item") { C.preventDefault(); var D = z.vista(C.target.getAttribute("data-cid")); if (D && D.acao) { z._desarmar(); z.executar(D); } return; }
if ((C.key === "Enter" || C.key === " ") && C.target.getAttribute && C.target.getAttribute("data-comp") === "item") { C.preventDefault(); A.sel = C.target.getAttribute("data-cid"); z._rolarFicha = true; z.render(); }
};
}
};
a.HidComponentesUI = x;
try { if (typeof document !== "undefined" && document.addEventListener) x.instalarFita(document); } catch (y) {}
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
