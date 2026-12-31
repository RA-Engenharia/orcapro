/*RA:93bbed85aaa609cce392fddbf0fe4e7e:9490f984ea01ee413d7f1bc8e00e2f79*/
(function (a) {
"use strict";
var b = "http://www.w3.org/2000/svg";
function c() { return a.InfMapaPlanta || null; }
function d() { return a.Bim2D || null; }
function e() { return a.BIM || null; }
function f(M) { return M == null ? "" : String(M); }
function g(M, N) { try { if (a.UI && a.UI.toast) a.UI.toast(M, N || "info"); } catch (O) {} }
function h() { var M = e(), N = M && M.editarEstado ? M.editarEstado() : null; return N ? N.estado : null; }
function i() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (M) { return false; } }
var j = {}, k = [], l = 1200;
var m = {};
var n = {};
var o = null, p = null;
function q(M, N) {
var O = a.Gestao;
if (O && O._icarGeoPost) return O._icarGeoPost(M, N);
var P = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041", Q = (a.Licenca && a.Licenca.chave) ? a.Licenca.chave() : "";
return a.fetch(P + M, { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": Q }, body: JSON.stringify(N || {}) })
.then(function (R) { return R.json().then(function (S) { return { s: R.status, j: S || {} }; }, function () { return { s: R.status, j: {} }; }); }, function () { return { s: 0, j: { error: "sem conexão" } }; });
}
function r(M) { return M.z + "/" + M.x + "/" + M.y; }
function s(M, N) { var O = r(M); if (!j[O]) k.push(O); j[O] = { img: N }; while (k.length > l) delete j[k.shift()]; }
function t(M, N) {
return new Promise(function (O) { if (!M) { O(null); return; } var P = new (N && N.defaultView && N.defaultView.Image ? N.defaultView.Image : a.Image)(); P.onload = function () { O(P); }; P.onerror = function () { O(null); }; P.src = "data:image/jpeg;base64," + M; });
}
function u(M, N, O, P) {
var Q = M.tiles.filter(function (V) { return !j[r(V)]; }), R = { baixados: 0, falhas: 0, motivo: null, licenca: false, semChave: false };
var S = []; for (var T = 0; T < Q.length; T += c().LIM.lote) S.push(Q.slice(T, T + c().LIM.lote));
function U(V) {
if (V >= S.length) return Promise.resolve(R);
if (m[O] && m[O].seq !== N) return Promise.resolve(R);
var W = S[V];
return q("/ia/geo/imagem", { tiles: W.map(function (X) { return { z: X.z, x: X.x, y: X.y }; }) }).then(function (X) {
if (m[O] && m[O].seq !== N) return R;
if (X.s === 503 && X.j && X.j.semChave) { R.motivo = "falta a chave da Esri no servidor da RA"; R.semChave = true; return R; }
if (X.s === 403) { R.motivo = "a foto de satélite exige a licença do OrçaPRO ativa neste programa"; R.licenca = true; return R; }
if (X.s === 0) { R.motivo = "sem conexão com o servidor da RA"; return R; }
if (X.s !== 200 || !X.j || !X.j.tiles) { R.motivo = (X.j && X.j.error) ? String(X.j.error).slice(0, 120) : "o servidor respondeu " + X.s; return R; }
return Promise.all(X.j.tiles.map(function (Y) { return t(Y && Y.jpg, P); })).then(function (Y) {
Y.forEach(function (Z, _) { if (Z) { s(W[_], Z); R.baixados++; } else R.falhas++; });
return U(V + 1);
});
});
}
return U(0);
}
function v(M, N) {
var O = N.createElement("canvas"); O.width = M.w; O.height = M.h;
var P = O.getContext("2d"), Q = 0; P.fillStyle = "#3b4a35"; P.fillRect(0, 0, M.w, M.h);
M.tiles.forEach(function (S) { var T = j[r(S)]; if (T && T.img) { try { P.drawImage(T.img, (S.x - M.x0) * 256, (S.y - M.y0) * 256, 256, 256); Q++; } catch (U) {} } });
var R = null; try { R = Q ? O.toDataURL("image/jpeg", 0.88) : null; } catch (S) { R = null; }
return { url: R, ok: Q, de: M.tiles.length };
}
function w() { var M = d(); return "orcapro:inf:mapaplanta:" + ((M && M._cfg && M._cfg.obraKey) || "geral"); }
function x() {
var M = w(); if (o && p === M) return o;
var N = null; try { N = JSON.parse(a.localStorage.getItem(M) || "null"); } catch (O) { N = null; }
o = c() ? c().normalizar(N) : { ligado: {}, opacidade: 0.75 }; p = M; return o;
}
function y() { try { a.localStorage.setItem(w(), JSON.stringify(x())); } catch (M) {} }
function z(M) { var N = d(), O = N && N.def ? N.def(M) : null; return O && O.tipo === "planta" ? O : null; }
function A(M) {
var N = M.vb || M.vbTotal; if (!N || !M.svg) return null;
var O = M.svg.getBoundingClientRect ? M.svg.getBoundingClientRect() : null, P = O && O.width > 20 ? O.width : 0, Q = O && O.height > 20 ? O.height : 0;
if (!P || !Q) return { caixa: c().caixaDeViewBox(N), mPorPx: N.w / 900 };
var R = Math.min(P / N.w, Q / N.h), S = P / R, T = Q / R, U = N.x + N.w / 2, V = N.y + N.h / 2;
return { caixa: { x0: U - S / 2, z0: V - T / 2, x1: U + S / 2, z1: V + T / 2 }, mPorPx: 1 / R };
}
function B(M, N, O) {
var P = M.el.ownerDocument, Q = M.el.querySelector("[data-inf-mapa-recado]");
if (!N) { if (Q && Q.parentNode) Q.parentNode.removeChild(Q); return; }
if (!Q) {
Q = P.createElement("div"); Q.setAttribute("data-inf-mapa-recado", "1");
Q.style.cssText = "position:absolute;left:6px;bottom:6px;z-index:5;max-width:min(560px,70%);padding:3px 8px;border-radius:4px;font:11px/1.35 system-ui,sans-serif;pointer-events:none;";
if (!/absolute|relative|fixed/.test(a.getComputedStyle ? a.getComputedStyle(M.el).position : "")) M.el.style.position = "relative";
M.el.appendChild(Q);
}
Q.style.background = O ? "rgba(255,244,224,.96)" : "rgba(255,255,255,.88)"; Q.style.color = O ? "#5c3500" : "#334155"; Q.style.border = "1px solid " + (O ? "#e0a64a" : "#cbd5e1");
Q.textContent = N;
}
function C(M) {
if (!M || !M.svg) return;
var N = M.svg.querySelector("[data-inf-mapa-fundo]"); if (N && N.parentNode) N.parentNode.removeChild(N);
B(M, null);
}
function D(M, N) {
var O = M.svg.ownerDocument, P = M.svg.querySelector("[data-inf-mapa-fundo]");
if (P && P.parentNode) P.parentNode.removeChild(P);
P = O.createElementNS(b, "g"); P.setAttribute("data-inf-mapa-fundo", "1"); P.setAttribute("pointer-events", "none"); P.setAttribute("class", "inf-mapa-fundo");
var Q = O.createElementNS(b, "image");
Q.setAttribute("href", N.url); Q.setAttributeNS("http://www.w3.org/1999/xlink", "href", N.url);
Q.setAttribute("x", "0"); Q.setAttribute("y", "0"); Q.setAttribute("width", String(N.plano.w)); Q.setAttribute("height", String(N.plano.h));
Q.setAttribute("preserveAspectRatio", "none"); Q.setAttribute("transform", c().transformSvg(N.plano.matriz)); Q.setAttribute("opacity", String(x().opacidade));
P.appendChild(Q);
var R = M.svg.querySelector(".d2-papel");
if (R && R.parentNode === M.svg) M.svg.insertBefore(P, R.nextSibling); else M.svg.insertBefore(P, M.svg.firstChild ? M.svg.firstChild.nextSibling : null);
var S = "Mapa de fundo (satélite) · z" + N.plano.z + " · " + String(N.plano.resolucao_m).replace(".", ",") + " m/px · " + c().ATRIBUICAO;
B(M, S + (N.plano.aviso ? " — " + N.plano.aviso : ""), !!N.plano.aviso);
}
var E = {}, F = {}, G = {};
function H(M, N, O) { var P = function (Q) { return Math.round(Q * 100) / 100; }; return M + "|" + [N.x, N.y, N.w, N.h].map(P).join(",") + "|" + O + "|" + x().opacidade; }
function I(M) { var N = x(); if (!z(M)) return false; return N.folha === true || N.folha === false ? N.folha : !!N.ligado[M]; }
function J(M, N, O, P, Q, R, S) {
var T = S.createElement("canvas"); T.width = M.w; T.height = M.h;
var U = T.getContext("2d"), V = 0; U.fillStyle = "#3b4a35"; U.fillRect(0, 0, M.w, M.h);
M.tiles.forEach(function (_) { var $ = j[r(_)]; if ($ && $.img) { try { U.drawImage($.img, (_.x - M.x0) * 256, (_.y - M.y0) * 256, 256, 256); V++; } catch (aa) {} } });
if (!V) return { url: null, ok: 0, de: M.tiles.length };
var W = S.createElement("canvas"); W.width = P; W.height = Q;
var X = W.getContext("2d"); X.fillStyle = "#ffffff"; X.fillRect(0, 0, P, Q); X.globalAlpha = R;
try { X.imageSmoothingQuality = "high"; } catch (_) {}
var Y = c().matrizParaRaster(M.matriz, N, O); X.setTransform(Y[0], Y[1], Y[2], Y[3], Y[4], Y[5]); X.drawImage(T, 0, 0);
var Z = null; try { Z = W.toDataURL("image/jpeg", 0.9); } catch (_) { Z = null; }
return { url: Z, ok: V, de: M.tiles.length };
}
function K(M) {
var N = a.BimFolhaUI; if (!N) return;
try { if (N._esquecerDesenhos) N._esquecerDesenhos(M); } catch (O) {}
try { if (N._telas && N.pintar) Object.keys(N._telas).forEach(function (O) { try { N.pintar(O); } catch (P) {} }); } catch (O) {}
}
var L = {
ativo: i,
estado: x,
_planos: m,
_tiles: function () { return j; },
ligado: function (M) { return !!x().ligado[M]; },
opacidade: function () { return x().opacidade; },
geo: function () { var M = a.BimTerrenoUI; return c().geoDaObra(h(), M && M.localObra ? M.localObra() : null); },
alternar: function (M, N) {
var O = z(M); if (!O) { g("O mapa de fundo vale na planta baixa.", "aviso"); return false; }
var P = x(), Q = N == null ? !P.ligado[M] : !!N;
if (Q && !this.geo()) { g(c().MSG_SEM_GEO, "aviso"); this._recado(M, c().MSG_SEM_GEO, true); this.pintarBarras(); return false; }
if (Q) P.ligado[M] = true; else delete P.ligado[M];
y(); this.pintarBarras();
var R = d() && d()._cache[M];
if (Q) { delete m[M]; this.aplicar(M); } else if (R) { if (m[M]) m[M].seq++; C(R); }
try { var S = a.BimModeloVista; if (S && S._repintarProps) S._repintarProps(); } catch (T) {}
return Q;
},
mudarOpacidade: function (M) {
var N = Number(String(M).replace(",", ".")); if (!isFinite(N)) return false;
x().opacidade = Math.max(0.1, Math.min(1, N)); y();
var O = d(), P = O && O._cache;
if (P) Object.keys(P).forEach(function (Q) { var R = P[Q], S = R && R.svg ? R.svg.querySelector("[data-inf-mapa-fundo] image") : null; if (S) S.setAttribute("opacity", String(x().opacidade)); });
this.pintarBarras();
return true;
},
_recado: function (M, N, O) { var P = d(), Q = P && P._cache[M]; if (Q && Q.el) B(Q, N, O); },
paramsProps: function (M) {
if (!z(M) || !i()) return [];
var N = this, O = this.ligado(M);
return [
{ id: "p6:mapa", rotulo: "Fundo", tipo: "lista", valor: O ? "sat" : "", opcoes: [{ id: "", rotulo: "Nenhum" }, { id: "sat", rotulo: "Satélite (Esri)" }] },
{ id: "p6:mapaop", rotulo: "Transparência do mapa", unidade: "%", tipo: "numero", passo: 5, valor: Math.round((1 - x().opacidade) * 100) }
];
},
mudarProp: function (M, N, O) {
if (N === "p6:mapa") { this.alternar(M, O === "sat"); return true; }
if (N === "p6:mapaop") { var P = Number(String(O).replace(",", ".")); if (isFinite(P)) this.mudarOpacidade(1 - Math.max(0, Math.min(90, P)) / 100); return true; }
return false;
},
botaoBarra: function (M, N) {
var O = this, P = M("span", "rv-vb-mapa"); P.setAttribute("data-rv-vb2d-mapa", "1"); P.style.cssText = "display:inline-flex;align-items:center;gap:4px";
var Q = M("button", "rv-vb"); Q.type = "button"; Q.setAttribute("data-rv-vb", "mapa-fundo"); Q.title = "Mapa de fundo (satélite Esri) embaixo da planta, na posição e no norte da obra: para traçar divisa, limite e cercas pela referência real";
Q.setAttribute("aria-label", Q.title); Q.setAttribute("aria-pressed", "false");
Q.innerHTML = (N ? N("obra", 14) : "") + "<span>Mapa de fundo</span>";
Q.onclick = function (T) { T.stopPropagation(); var U = O._idAtivoBarra(); if (U) O.alternar(U); };
var R = M("input"); R.type = "range"; R.min = "0"; R.max = "90"; R.step = "5"; R.setAttribute("data-rv-vb", "mapa-fundo-op"); R.title = "Transparência do mapa de fundo"; R.setAttribute("aria-label", "Transparência do mapa de fundo");
R.style.cssText = "width:70px;height:14px"; R.value = String(Math.round((1 - x().opacidade) * 100));
R.oninput = function (T) { T.stopPropagation(); O.mudarOpacidade(1 - (Number(R.value) || 0) / 100); };
R.onclick = function (T) { T.stopPropagation(); };
var S = M("select", "rv-vb-sel"); S.style.cssText = "height:20px;font-size:11px;max-width:118px"; S.setAttribute("data-rv-vb", "mapa-fundo-folha"); S.title = "Mapa de fundo na folha e no PDF: acompanha a vista (padrão), sempre ou nunca"; S.setAttribute("aria-label", "Mapa de fundo na folha e no PDF");
[["vista", "Folha: como a vista"], ["sim", "Folha: com mapa"], ["nao", "Folha: sem mapa"]].forEach(function (T) { var U = M("option"); U.value = T[0]; U.textContent = T[1]; S.appendChild(U); });
S.value = O.opcaoFolha(); S.onchange = function (T) { T.stopPropagation(); O.mudarOpcaoFolha(S.value); K(O._idAtivoBarra()); }; S.onclick = function (T) { T.stopPropagation(); };
P.appendChild(Q); P.appendChild(R); P.appendChild(S);
return P;
},
_idAtivoBarra: function () { var M = a.BimVistasUI; return M && M._vista2d ? M._vista2d() : null; },
pintarBarras: function () {
var M = a.document; if (!M) return;
var N = this._idAtivoBarra(), O = N ? z(N) : null, P = O ? this.ligado(N) : false;
[].forEach.call(M.querySelectorAll('[data-rv-vb="mapa-fundo"]'), function (Q) { Q.setAttribute("aria-pressed", P ? "true" : "false"); Q.disabled = !O; });
[].forEach.call(M.querySelectorAll('[data-rv-vb="mapa-fundo-op"]'), function (Q) { Q.disabled = !O || !P; Q.value = String(Math.round((1 - x().opacidade) * 100)); });
[].forEach.call(M.querySelectorAll('[data-rv-vb="mapa-fundo-folha"]'), function (Q) { Q.value = L.opcaoFolha(); });
[].forEach.call(M.querySelectorAll("[data-rv-vb2d-mapa]"), function (Q) { Q.style.display = O ? "inline-flex" : "none"; });
},
aplicar: function (M) { var N = this._aplicarFundo(M); try { this._hachura(M); } catch (O) {} return N; },
_hachura: function (M) {
var N = d(), O = N && N._cache ? N._cache[M] : null; if (!O || !O.svg) return false;
var P = O.svg.querySelector("[data-inf-mata]"); if (P && P.parentNode) P.parentNode.removeChild(P);
if (!z(M)) return false;
var Q = a.InfMapaUI, R = !!(Q && Q.veg && Q.veg().hachura === true); if (!R) return false;
var S = a.InfRelevoMata; if (!S || !S.contornos) return false;
var T = h(), U = T && T.terreno && T.terreno.topos ? T.terreno.topos : [], V = O.svg.ownerDocument, W = null, X = 0;
function Y(ba, ca) { return "M" + ba.map(function (da) { return (Math.round(da.x * 100) / 100) + " " + (Math.round(da.z * 100) / 100); }).join("L") + (ca ? "Z" : ""); }
function Z(ba, ca, da, ea, fa, ga) {
var ha = V.createElementNS(b, "path"); ha.setAttribute("d", ba); ha.setAttribute("fill", ca); if (ca !== "none") { ha.setAttribute("fill-opacity", da); ha.setAttribute("fill-rule", "evenodd"); }
ha.setAttribute("stroke", ea); ha.setAttribute("stroke-width", String(fa)); ha.setAttribute("vector-effect", "non-scaling-stroke"); if (ga) ha.setAttribute("stroke-dasharray", "6 4"); ha.setAttribute("stroke-linejoin", "round");
return ha;
}
U.forEach(function (ba) {
if (!ba || !ba.pontos || !ba.geo || !ba.geo.vegCorrigida) return;
var ca = +ba.geo.espacamentoLeste_m || +ba.geo.espacamento_m || 30, da = +ba.geo.espacamentoNorte_m || +ba.geo.espacamento_m || 30;
var ea = ba._cont && ba._cont.ref === ba.pontos ? ba._cont.v : null;
if (!ea) { ea = S.contornos(ba.pontos, ca, da); try { Object.defineProperty(ba, "_cont", { value: { ref: ba.pontos, v: ea }, enumerable: false, configurable: true, writable: true }); } catch (fa) {} }
if (!W) { W = V.createElementNS(b, "g"); W.setAttribute("data-inf-mata", "1"); W.setAttribute("pointer-events", "none"); }
if (ea.r.length) { W.appendChild(Z(ea.r.map(function (fa) { return Y(fa, true); }).join(""), "#00aa46", "0.10", "#007a32", 1.2, true)); X += ea.r.length; }
if (ea.l.length) { W.appendChild(Z(ea.l.map(function (fa) { return Y(fa, true); }).join(""), "#146eff", "0.10", "#1458d9", 1.2, true)); X += ea.l.length; }
ea.eixos.forEach(function (fa) { W.appendChild(Z(Y(fa, false), "none", "0", "#1458d9", 1.6, false)); X++; });
});
if (!W) return false;
W.setAttribute("data-n", String(X));
var _ = O.svg.querySelector("[data-inf-mapa-fundo]"), $ = O.svg.querySelector(".d2-papel"), aa = _ || $;
if (aa && aa.parentNode === O.svg) O.svg.insertBefore(W, aa.nextSibling); else O.svg.insertBefore(W, O.svg.firstChild ? O.svg.firstChild.nextSibling : null);
return true;
},
reaplicar: function () { var M = d(), N = this; if (!M || !M._cache) return; Object.keys(M._cache).forEach(function (O) { try { N._hachura(O); } catch (P) {} }); },
_aplicarFundo: function (M) {
var N = d(), O = N && N._cache ? N._cache[M] : null; if (!O || !O.svg || !O.el) return false;
if (!z(M) || !this.ligado(M)) { if (O.svg.querySelector("[data-inf-mapa-fundo]")) C(O); return false; }
var P = m[M] || (m[M] = { plano: null, url: null, ocupado: false, seq: 0 }), Q = this.geo();
if (!Q) { C(O); this._recado(M, c().MSG_SEM_GEO, true); return false; }
var R = A(O); if (!R) return false;
var S = { mPorPx: R.mPorPx };
if (P.zMax != null) S.zMax = P.zMax;
if (P.plano && P.url && c().serve(P.plano, R.caixa, Q, S) && P.geoSig === JSON.stringify([Q.lat, Q.lon, Q.norte])) { D(O, P); return true; }
if (P.plano && P.url) D(O, P);
this.agendar(M, 0);
return true;
},
agendar: function (M, N) {
var O = this; if (n[M]) a.clearTimeout(n[M]);
n[M] = a.setTimeout(function () { n[M] = null; O._pedir(M); }, N == null ? 350 : N);
},
_pedir: function (M) {
var N = this, O = d(), P = O && O._cache ? O._cache[M] : null; if (!P || !P.svg || !this.ligado(M)) return Promise.resolve(false);
var Q = m[M] || (m[M] = { plano: null, url: null, ocupado: false, seq: 0 }), R = this.geo();
if (!R) return Promise.resolve(false);
var S = A(P); if (!S) return Promise.resolve(false);
var T = { mPorPx: S.mPorPx }; if (Q.zMax != null) T.zMax = Q.zMax;
var U = JSON.stringify([R.lat, R.lon, R.norte]);
if (Q.plano && Q.url && c().serve(Q.plano, S.caixa, R, T) && Q.geoSig === U) return Promise.resolve(true);
if (Q.bloqueio && Q.bloqueio.ate > Date.now()) return Promise.resolve(false);
if (Q.ocupado) { Q.refazer = true; return Promise.resolve(false); }
var V = c().planejarEtapas(S.caixa, R, T);
if (!V.ok) { C(P); B(P, V.motivo, true); return Promise.resolve(false); }
var W = ++Q.seq; Q.ocupado = true; Q.refazer = false;
var X = P.el.ownerDocument;
function Y(Z) {
var _ = V.etapas[Z], $ = Z === V.etapas.length - 1;
B(P, "Mapa de fundo: carregando " + _.tiles.filter(function (aa) { return !j[r(aa)]; }).length + " bloco(s) z" + _.z + "…", false);
return u(_, W, M, X).then(function (aa) {
if (Q.seq !== W) { Q.ocupado = false; if (Q.refazer) N.agendar(M, 50); return false; }
var ba = _.tiles.filter(function (fa) { return !!j[r(fa)]; }).length;
if (ba < _.tiles.length * 0.5 && _.z > c().LIM.zMin && !aa.motivo) { Q.ocupado = false; Q.zMax = _.z - 1; return N._pedir(M); }
if (aa.motivo && !ba) {
Q.ocupado = false;
if (Q.plano && Q.url) return false;
Q.bloqueio = { ate: Date.now() + 20000 };
var ca = "Mapa de fundo: " + aa.motivo + ".";
if (aa.licenca) ca += " Ative a licença: clique no seu nome › Licença › cole a chave › Ativar.";
B(P, ca, true); g(ca, "aviso"); return false;
}
Q.bloqueio = null;
var da = v(_, X);
if (!da.url) { Q.ocupado = false; B(P, "Mapa de fundo: nenhum bloco da foto veio (a Esri não tem imagem deste lugar).", true); return false; }
_.pedidoZ = V.pedidoZ;
Q.plano = _; Q.url = da.url; Q.geoSig = U; Q.ok = da.ok; Q.de = da.de;
if (da.ok < da.de) _.aviso = (_.aviso ? _.aviso + " " : "") + (da.de - da.ok) + " bloco(s) sem foto (sem rede ou sem imagem ali).";
var ea = O._cache[M]; if (ea && ea.svg) D(ea, Q);
if (!$) return Y(Z + 1);
Q.ocupado = false;
if (Q.refazer) N.agendar(M, 50);
return true;
});
}
return Y(0);
},
usarNaFolha: I,
opcaoFolha: function () { var M = x().folha; return M === true ? "sim" : (M === false ? "nao" : "vista"); },
mudarOpcaoFolha: function (M) { var N = x(); if (M === "sim") N.folha = true; else if (M === "nao") N.folha = false; else delete N.folha; y(); F = {}; this.pintarBarras(); return this.opcaoFolha(); },
fundoFolha: function (M, N, O) {
if (!N || !(O > 0) || !I(M)) return null;
var P = E[H(M, N, O)]; return P || null;
},
pedirFolha: function (M, N, O) {
if (!N || !(O > 0) || !I(M)) return false;
var P = H(M, N, O); if (E[P] || G[P] || (F[P] && F[P] > Date.now())) return false;
var Q = this; this.prepararFolha(M, N, O).then(function (R) { if (R && R.ok) K(M); });
return true;
},
prepararFolha: function (M, N, O, P) {
var Q = H(M, N || { x: 0, y: 0, w: 0, h: 0 }, O);
if (!z(M) || !N) return Promise.resolve({ ok: false, motivo: "não é planta" });
if (E[Q]) return Promise.resolve({ ok: true, z: E[Q].z, dpi: E[Q].dpi, limitadoPor: E[Q].limitadoPor, cache: true });
var R = this.geo(); if (!R) { F[Q] = Date.now() + 20000; return Promise.resolve({ ok: false, motivo: c().MSG_SEM_GEO }); }
var S = c().resolucaoFolha(N, O, R.lat); if (!S.ok) return Promise.resolve(S);
var T = c().caixaDeViewBox(N), U = c().planejar(T, R, { mPorPx: S.mPorPx, tilesMax: c().LIM.tilesTotal, margem: 0 });
if (!U.ok) { F[Q] = Date.now() + 20000; return Promise.resolve(U); }
P = P || a.document; G[Q] = true;
return u(U, 0, "folha:" + M, P).then(function (V) {
G[Q] = false;
var W = U.tiles.filter(function (Y) { return !!j[r(Y)]; }).length;
if (!W) { F[Q] = Date.now() + 20000; return { ok: false, motivo: V.motivo || "nenhum bloco da foto veio" }; }
var X = J(U, T, S.mPorPx, S.pxW, S.pxH, x().opacidade, P);
if (!X.url) { F[Q] = Date.now() + 20000; return { ok: false, motivo: "não montei a imagem" }; }
E[Q] = { uri: X.url, z: U.z, pxW: S.pxW, pxH: S.pxH, dpi: S.dpiEfetivo, limitadoPor: S.limitadoPor, blocos: X.ok, de: X.de, texto: c().rodapeFolha(U.z, S.dpiEfetivo) };
return { ok: true, z: U.z, dpi: S.dpiEfetivo, limitadoPor: S.limitadoPor, blocos: X.ok, de: X.de };
});
},
_fundoFolha: function () { return E; },
_limparFolha: function () { E = {}; F = {}; G = {}; },
estadoDe: function (M) {
var N = d(), O = N && N._cache ? N._cache[M] : null, P = O && O.svg ? O.svg.querySelector("[data-inf-mapa-fundo] image") : null, Q = m[M] || {};
return { ligado: this.ligado(M), imagem: !!P, transform: P ? P.getAttribute("transform") : null, opacidade: P ? P.getAttribute("opacity") : null, z: Q.plano ? Q.plano.z : null,
blocos: Q.plano ? Q.plano.tiles.length : 0, resolucao: Q.plano ? Q.plano.resolucao_m : null, matriz: Q.plano ? Q.plano.matriz : null, erro: Q.plano ? Q.plano.erroMax_m : null,
recado: O && O.el && O.el.querySelector("[data-inf-mapa-recado]") ? O.el.querySelector("[data-inf-mapa-recado]").textContent : null, atribuicao: !!(O && O.el && /Esri/.test((O.el.querySelector("[data-inf-mapa-recado]") || {}).textContent || "")) };
}
};
a.InfMapaPlantaUI = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
