/*RA:64a1e1aee6e5019a4b78b076bf2ae2ab:30af7ce480b14d31c6d10941917e6b47*/
(function (a) {
"use strict";
function b() { return a.BimFavoritos || null; }
function c() { return a.BimRibbon || null; }
function d() { return a.BimShell || null; }
function e() { return a.BimBarraOpcoes || null; }
function f() { return a.BimArqUI || null; }
function g() { return a.BimArqTipos || null; }
function h() { return a.Gestao || null; }
function i(x, y, z) { var A = document.createElement(x); if (y) A.className = y; if (z != null) A.textContent = z; return A; }
function j(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (y) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[y]; }); }
function k(x, y, z) { try { if (a.IconesBim && a.IconesBim.get) return a.IconesBim.get(x, y || 16, z) || ""; return a.Icones && a.Icones.get ? (a.Icones.get(x, y || 16) || "") : ""; } catch (A) { return ""; } }
function l(x) { try { var y = d(); if (y && y.status) y.status(x); } catch (z) {} }
function m(x, y) { try { if (a.UI && a.UI.toast) a.UI.toast(x, y || "info"); } catch (z) {} }
function n(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
function o(x) { return typeof x === "number" && isFinite(x); }
function p() { try { return a.localStorage || null; } catch (x) { return null; } }
function q() { try { var x = a.Auth && a.Auth._usuario; if (x) return String(x.uid || x.id || x.email || "local"); } catch (y) {} return "local"; }
function r(x) { return String((x && x.rotulo) || "").split("\n").join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
function s() { var x = a.RetratoPeca; return !!(x && x.disponivel && x.disponivel()); }
function t() { try { var x = a.BIM; return x && x.editarOps ? (x.editarOps() || []).length : 0; } catch (y) { return 0; } }
var u = { parede: "parede", laje: "piso", pilar: "pilar", viga: "viga" };
var v = ["medir", "p7-regiao"];
var w = {
_gal: null, _armado: null,
deps: function () {
return {
rotuloParede: function (x) { var y = a.AlvTipos; return y && y.TIPOS && y.TIPOS[x] ? y.TIPOS[x].rotulo : ""; },
rotuloLaje: function (x) { var y = a.BimArq, z = y && y.TIPOS_LAJE ? y.TIPOS_LAJE.filter(function (A) { return A.id === x; })[0] : null; return z ? z.rotulo : ""; },
espessuraLaje: function (x) { var y = a.BimArq, z = y && y.TIPOS_LAJE ? y.TIPOS_LAJE.filter(function (A) { return A.id === x; })[0] : null; return z ? z.espessura : null; },
camadasParede: function (x) {
var y = a.AlvTipos, z = a.BimArq; if (!y || !z || !z.tipoParede || !y.tipo || !y.TIPOS || !y.TIPOS[x]) return null;
var A = z.tipoParede(y.tipo(x)); return A ? A.camadas : null;
},
nomeFamilia: function (x, y) { var z = w._itemFamilia(x, y); return z ? z.nome : ""; },
iconeFamilia: function (x, y) {
var z = w._itemFamilia(x, y); if (!z) return "";
if (z.foto && s()) return z.icone || "";
try { if (typeof z.miniatura === "function") { var A = z.miniatura(); if (A) return A; } } catch (B) {}
return z.icone || "";
}
};
},
_retrato: function (x, y) {
var z = a.RetratoPeca, A = s() ? this._itemFamilia(y.famId, y.tipoId) : null, B = x.querySelector(".bfv-mini");
if (!A || !A.foto || !B) return;
function C(D) { if (!D) return; var E = document.createElement("img"); E.className = "bfv-img"; E.alt = ""; E.src = D; B.innerHTML = ""; B.appendChild(E); }
B.className += " bfv-mini-foto";
C(z.pedir(A.famId, A.tipoId, z.medida("cartao", ""), C));
},
_itemFamilia: function (x, y) {
var z = g(); if (!z || !z.catalogo) return null;
var A = z.ORDEM || ["porta", "janela", "componente"], B = null;
A.some(function (C) {
B = z.catalogo(C).filter(function (D) { return D.famId === x && String(D.tipoId) === String(y == null ? "" : y); })[0] || null;
return !!B;
});
return B;
},
categoriaFamilia: function (x) {
var y = g(), z = null; if (!y || !y.fontes) return "";
try { (y.fontes() || []).some(function (A) { if (A && A.id === x) { z = A; return true; } return false; }); } catch (A) { z = null; }
return z ? String(z.categoria || "") : "";
},
receitaAtual: function (x) {
var y = { ferr: x }, z = e(), A = f(), B = null;
try {
if (x === "parede") {
var C = h(); B = z ? z.cfg("parede") : {};
y.tipoParede = C && C._alvTipoId ? C._alvTipoId : ""; y.linhaLoc = B.linhaLoc; y.encadear = B.encadear; y.unir = B.unir; y.desloc = B.desloc; y.raio = B.raio;
} else if (x === "piso") {
B = A && A.cfg ? A.cfg() : {}; y.tipoLaje = B.tipoLajeId;
} else if (x === "pilar" || x === "viga") {
B = A && A.cfg ? A.cfg() : {}; var D = x === "pilar";
y.perfil = n(D ? B.perfilPilar : B.perfilViga); y.material = D ? B.materialPilar : B.materialViga; if (D) y.giro = +B.giroPilar || 0;
} else if (x === "porta" || x === "janela" || x === "componente") {
var E = g(), F = E && E.atual ? E.atual(x) : null;
if (F) { y.famId = F.famId; y.tipoId = F.tipoId; y.cat = x; }
var G = z && z._esquadria ? z._esquadria() : null, H = a.BimPlantaModelar, I = H && H.api ? H.api() : null, J = null;
try { J = I && I.traco ? I.traco() : null; } catch (K) { J = null; }
if (G && G.peitoril != null && J && J.famSel && F && J.famSel.famId === F.famId) y.peitoril = G.peitoril;
if (z && x !== "componente") { y.virar = !!z.cfg("familia").virar; y.mao = !!z.cfg("familia").mao; }
}
} catch (K) { }
return b() ? b().sanear(y) : y;
},
aplicar: function (x) {
var y = b(), z = y ? y.sanear(x) : null, A = d(), B = c(); if (!z || !A || !B) return false;
var C = B.comando ? B.comando(z.ferr) : null;
if (!C) { m("A ferramenta deste favorito (" + z.ferr + ") não está na fita desta disciplina.", "aviso"); return false; }
var D = (C.tipo || "botao") === "alterna";
if (!D || !B.ativo(z.ferr)) { var E = a.BimCaixaUI; if (E && E.executar) E.executar(z.ferr); else A.executar(z.ferr); }
if (D && !B.ativo(z.ferr)) { l("Não consegui armar " + r(C) + "."); return false; }
var F = e(), G = f(), H = F && F.ferramenta ? F.ferramenta() : null, I = "";
try {
if (z.ferr === "parede" && F && H) {
var J = a.AlvTipos;
if (z.tipoParede) { if (J && J.TIPOS && J.TIPOS[z.tipoParede]) F._campo(H, "tipoParede", z.tipoParede); else I = "o tipo de parede " + z.tipoParede; }
if (z.linhaLoc) F._campo(H, "linhaLoc", z.linhaLoc);
["encadear", "unir"].forEach(function (S) { if (typeof z[S] === "boolean") { F.mudar(H, S, z[S]); F._aplicar(H, S); } });
["desloc", "raio"].forEach(function (S) { if (o(z[S])) F._campo(H, S, String(z[S])); });
if (G && G._repintar) G._repintar();
} else if (z.ferr === "piso" && F && H) {
if (z.tipoLaje) F._campo(H, "tipoLaje", z.tipoLaje);
if (G && G._repintar) G._repintar();
} else if ((z.ferr === "pilar" || z.ferr === "viga") && G && G.cfg) {
var K = G.cfg(), L = z.ferr === "pilar";
if (z.perfil) { if (L) K.perfilPilar = n(z.perfil); else K.perfilViga = n(z.perfil); }
if (z.material) { if (L) K.materialPilar = z.material; else K.materialViga = z.material; }
if (L && o(z.giro)) K.giroPilar = z.giro;
if (G.enviar) G.enviar();
if (G._repintar) G._repintar();
} else if (z.famId) {
var M = this._itemFamilia(z.famId, z.tipoId), N = g();
if (M && N && N.aplicar) N.aplicar(M); else I = "a família " + z.famId;
H = F && F.ferramenta ? F.ferramenta() : H;
if (F && H === "familia") {
if (o(z.peitoril) && F._esquadria && F._esquadria() && F._esquadria().peitoril != null) F._campo(H, "fam:peitoril", String(z.peitoril));
if (typeof z.virar === "boolean" && z.ferr !== "componente" && !!F.cfg("familia").virar !== z.virar) {
var O = a.BimPlantaModelar; if (O && O.familiaVirar) O.familiaVirar(z.virar);
F.mudar(H, "virar", z.virar);
}
if (typeof z.mao === "boolean" && z.ferr !== "componente" && !!F.cfg("familia").mao !== z.mao) {
var P = a.BimPlantaModelar; if (P && P.familiaPor) P.familiaPor({ Mao_direita: z.mao });
F.mudar(H, "mao", z.mao);
}
}
}
if (F && F.pintar) F.pintar();
} catch (S) { I = I || "parte das opções"; }
var Q = y.nome(z, this.deps()), R = y.detalhe(z);
if (I) m(r(C) + " armada, mas " + I + " não existe mais nesta biblioteca: ficou o tipo de antes.", "aviso");
else l(r(C) + " armada: " + Q + (R ? " (" + R + ")" : "") + ". Clique no modelo para colocar.");
this._lerArmado();
return !I;
},
_ferrDoSub: function (x) {
if (u[x]) return u[x];
if (x !== "familia") return null;
var y = a.BimPlantaModelar, z = y && y.api ? y.api() : null, A = null;
try { A = z && z.traco ? z.traco() : null; } catch (E) { A = null; }
var B = A && A.famSel ? A.famSel.famId : null; if (!B) return null;
var C = this.categoriaFamilia(B), D = b();
if (C === "porta" || C === "janela") return C;
return D && D.COMPONENTE.indexOf(C) >= 0 ? "componente" : null;
},
_lerArmado: function () {
var x = this._armado; if (!x) return;
var y = this._ferrDoSub(x.sub) || x.ferr; if (!y) return;
x.ferr = y; x.r = this.receitaAtual(y);
},
aoArmar: function (x) {
var y = this._armado, z = this;
if (y && y.sub !== x) {
if (y.r && t() > y.n0) this.usar(y.r);
this._armado = null;
}
if (x && (!this._armado || this._armado.sub !== x)) {
this._armado = { sub: x, n0: t(), ferr: null, r: null };
this._lerArmado();
setTimeout(function () { if (z._armado && z._armado.sub === x) z._lerArmado(); }, 0);
}
},
aoPintarBarra: function () { this._lerArmado(); },
usar: function (x) {
var y = b(); if (!y) return null;
var z = p(), A = q(), B = y.ler(z, A), C = y.usar(B, x, Date.now());
if (C) y.gravar(z, A, B);
return C;
},
guardar: function (x, y) {
var z = b(); if (!z) return null;
var A = z.sanear(x); if (!A) return null;
if (y) A.nome = y;
var B = p(), C = q(), D = z.ler(B, C), E = z.guardar(D, A, Date.now());
if (E && !z.gravar(B, C, D)) return null;
return E;
},
lista: function (x) { var y = b(); return y ? y.daFerramenta(y.ler(p(), q()), x) : { favoritos: [], recentes: [] }; },
temGaleria: function (x, y) { var z = b(); return !!(z && (z.temGaleria(x) || y === "documentar")); },
aberta: function () { return !!(this._gal && this._gal.isConnected); },
fechar: function (x) {
var y = this._gal; if (!y) return false;
this._gal = null;
if (y.parentNode) y.parentNode.removeChild(y);
if (this._fora) { document.removeEventListener("pointerdown", this._fora, true); this._fora = null; }
var z = this._bt; this._bt = null;
if (z) z.setAttribute("aria-expanded", "false");
if (x && z && z.isConnected) { try { z.focus(); } catch (A) {} }
return true;
},
abrir: function (x, y, z) {
var A = b(), B = d(), C = c(); if (!A || !B || !C || !y) return false;
this.fechar(false);
var D = (B.raiz && B.raiz()) || document.body, E = this, F = C.comando(x);
var G = r(F) || x, H = A.temGaleria(x), I = this.deps();
var J = i("div", "bfv-gal"); J.setAttribute("role", "dialog"); J.setAttribute("aria-label", G + (H ? " — favoritos e recentes" : " — mais ferramentas"));
J.setAttribute("data-bfv-gal", x);
var K = i("div", "bfv-cab");
K.appendChild(i("span", "bfv-tit", G));
var L = i("button", "bfv-x"); L.type = "button"; L.title = "Fechar (Esc)"; L.setAttribute("aria-label", "Fechar"); L.innerHTML = k("fechar", 16) || "×";
L.onclick = function () { E.fechar(true); };
K.appendChild(L); J.appendChild(K);
if (H) {
var M = this.lista(x);
J.appendChild(this._secao("Favoritos", M.favoritos, x, I, "Nenhum favorito ainda. Ajuste o tipo e as opções e clique em “Guardar o atual”."));
J.appendChild(this._secao("Recentes", M.recentes, x, I, "Os tipos que você usar com esta ferramenta aparecem aqui."));
var N = i("button", "bfv-guardar"); N.type = "button"; N.setAttribute("data-bfv", "guardar");
var O = this.receitaAtual(x), P = A.nome(O, I);
N.innerHTML = (k("estrela", 16) || "") + "<span>Guardar o atual como favorito</span>";
N.title = "Guarda " + G.toLowerCase() + ": " + P + (A.detalhe(O) ? " (" + A.detalhe(O) + ")" : "") + " — o tipo e as opções da Barra de opções.";
N.onclick = function () {
var Z = E.guardar(E.receitaAtual(x));
if (Z) { l("Favorito guardado: " + A.nome(E.receitaAtual(x), I) + "."); E.abrir(x, y, z); }
else m("Não consegui guardar o favorito (armazenamento cheio ou limite de " + A.FAVORITOS_MAX + " favoritos).", "aviso");
};
J.appendChild(N);
}
if (z === "documentar" || !H) {
var Q = v.filter(function (Z) { var _ = C.comando(Z); return _ && (!C.visivel || C.visivel(_)); });
if (Q.length) {
var R = i("div", "bfv-sec"); R.appendChild(i("div", "bfv-sec-tit", "Mais ferramentas"));
var S = i("div", "bfv-mais");
Q.forEach(function (Z) {
var _ = C.comando(Z), $ = i("button", "bfv-mais-bt"); $.type = "button"; $.setAttribute("data-bfv-cmd", Z);
var aa = a.Icones && a.Icones.deComando ? a.Icones.deComando(Z, _.icone) : _.icone;
$.innerHTML = k(aa || "quadrado", 16, Z) + "<span>" + j(r(_)) + "</span>";
$.title = r(_) + (_.dica ? " — " + _.dica : "");
$.onclick = function () { E.fechar(false); var ba = a.BimCaixaUI; if (ba && ba.executar) ba.executar(Z); else B.executar(Z); };
S.appendChild($);
});
R.appendChild(S); J.appendChild(R);
}
}
J.addEventListener("keydown", function (Z) {
if (Z.key === "Escape") { Z.preventDefault(); Z.stopPropagation(); E.fechar(true); return; }
var _ = Z.key; if (_ !== "ArrowDown" && _ !== "ArrowUp" && _ !== "ArrowLeft" && _ !== "ArrowRight" && _ !== "Home" && _ !== "End") return;
var $ = [].filter.call(J.querySelectorAll("button"), function (da) { return !da.disabled && da.getClientRects().length > 0; });
var aa = $.indexOf(document.activeElement), ba = $.length; if (!ba) return;
var ca = _ === "Home" ? 0 : _ === "End" ? ba - 1 : (_ === "ArrowDown" || _ === "ArrowRight") ? (aa + 1) % ba : (aa <= 0 ? ba - 1 : aa - 1);
try { $[ca].focus(); } catch (da) {} Z.preventDefault(); Z.stopPropagation();
});
D.appendChild(J);
var T = y.closest ? y.closest(".rv-caixa") : null, U = (T || y).getBoundingClientRect(), V = y.getBoundingClientRect();
var W = a.innerHeight || 800, X = J.offsetHeight || 300;
J.style.left = Math.round(U.right + 6) + "px";
J.style.top = Math.round(Math.max(8, Math.min(V.top - 8, W - X - 8))) + "px";
this._gal = J; this._bt = y; y.setAttribute("aria-expanded", "true");
this._fora = function (Z) { if (E._gal && !E._gal.contains(Z.target) && !(E._bt && E._bt.contains(Z.target))) E.fechar(false); };
document.addEventListener("pointerdown", this._fora, true);
var Y = J.querySelector(".bfv-card, .bfv-guardar, .bfv-mais-bt"); if (Y) { try { Y.focus(); } catch (Z) {} }
return true;
},
_secao: function (x, y, z, A, B) {
var C = b(), D = this, E = i("div", "bfv-sec");
E.setAttribute("data-bfv-sec", x === "Favoritos" ? "fav" : "rec");
E.appendChild(i("div", "bfv-sec-tit", x));
if (!y.length) { E.appendChild(i("div", "bfv-vazio", B)); return E; }
var F = i("div", "bfv-grade");
y.forEach(function (G) {
var H = i("div", "bfv-item"), I = i("button", "bfv-card"); I.type = "button"; I.setAttribute("data-bfv-id", G.id);
var J = C.nome(G.r, A), K = C.detalhe(G.r), L = C.miniatura(G.r, A);
I.title = J + (K ? " — " + K : "") + "\nClique: arma a ferramenta com este tipo e estas opções.";
I.innerHTML = '<span class="bfv-mini">' + (L || k("quadrado", 16)) + '</span><span class="bfv-nome">' + j(J) + "</span>" + (K ? '<span class="bfv-det">' + j(K) + "</span>" : "");
I.onclick = function () { D.fechar(false); D.aplicar(G.r); };
if (G.r.famId) D._retrato(I, G.r);
H.appendChild(I);
if (G.fav) {
var M = i("button", "bfv-rm"); M.type = "button"; M.setAttribute("data-bfv-rm", G.id);
M.title = "Tirar dos favoritos"; M.setAttribute("aria-label", "Tirar " + J + " dos favoritos"); M.innerHTML = k("fechar", 16) || "×";
M.onclick = function (N) {
N.stopPropagation();
var O = p(), P = q(), Q = C.ler(O, P);
if (C.remover(Q, G.id)) C.gravar(O, P, Q);
var R = D._bt, S = R && R.closest && R.closest("[data-bcx-grupo]");
if (R) D.abrir(z, R, S ? S.getAttribute("data-bcx-grupo") : null);
};
H.appendChild(M);
}
F.appendChild(H);
});
E.appendChild(F);
return E;
},
ligarCaixa: function (x) {
if (!x || x.__bfv) return; x.__bfv = true;
var y = this, z = null;
function A(F) { return F.target && F.target.closest ? F.target.closest(".bcx-bt") : null; }
function B(F) { var G = F.closest ? F.closest("[data-bcx-grupo]") : null; return G ? G.getAttribute("data-bcx-grupo") : null; }
function C(F) { if (!F || F.disabled) return false; var G = F.parentNode && F.parentNode.querySelector(".bcx-seta"); return !!(G && !G.hidden); }
function D(F) { return y.abrir(F.getAttribute("data-bcx-cmd"), F, B(F)); }
x.addEventListener("contextmenu", function (F) { var G = A(F); if (!C(G)) return; F.preventDefault(); D(G); });
x.addEventListener("click", function (F) {
var G = A(F); if (!C(G) || F.detail === 0) return;
var H = G.getBoundingClientRect();
if (F.clientX >= H.right - 12 && F.clientY >= H.bottom - 12) { F.preventDefault(); F.stopImmediatePropagation(); D(G); }
}, true);
x.addEventListener("pointerdown", function (F) {
var G = A(F); if (!C(G) || F.pointerType === "mouse") return;
var H = F.clientX, I = F.clientY;
clearTimeout(z && z.t);
z = { b: G, x: H, y: I, t: setTimeout(function () { z.feito = true; D(G); }, 450) };
});
function E(F) { if (!z) return; if (F && F.type === "pointermove" && Math.abs(F.clientX - z.x) + Math.abs(F.clientY - z.y) < 8) return; clearTimeout(z.t); if (!z.feito) z = null; }
x.addEventListener("pointermove", E); x.addEventListener("pointercancel", E);
x.addEventListener("pointerup", function () { if (z && !z.feito) { clearTimeout(z.t); z = null; } });
x.addEventListener("click", function (F) { if (z && z.feito) { z = null; F.preventDefault(); F.stopImmediatePropagation(); } }, true);
x.addEventListener("keydown", function (F) {
var G = A(F); if (!C(G)) return;
if (F.key === "ArrowRight" || F.key === "ContextMenu" || (F.key === "F10" && F.shiftKey)) { F.preventDefault(); F.stopPropagation(); D(G); }
});
},
prepararSeta: function (x, y, z, A) {
if (!x) return;
var B = this.temGaleria(y, z);
x.hidden = !B;
if (A) {
if (B) { A.setAttribute("aria-haspopup", "dialog"); A.setAttribute("aria-expanded", "false"); }
else { A.removeAttribute("aria-haspopup"); A.removeAttribute("aria-expanded"); }
}
}
};
a.BimFavoritosUI = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
