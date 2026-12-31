/*RA:68a823d166720e8056fb300db0ae5cfd:77d07ee81bce891687aa2ca43426416b*/
(function (a) {
"use strict";
function b(I) { return Array.isArray(I) ? I : []; }
function c(I) { return I == null ? "" : String(I); }
function d(I) { return c(I).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e() { return a.HidPranchas; }
function f() { return a.HidCaderno; }
function g() { return a.HidVistaIso; }
function h() { return a.HidRender3D; }
function i() { return a.HidPranchasUI; }
function j(I, J) { try { if (a.UI && a.UI.toast) a.UI.toast(I, J || "info"); } catch (K) { } }
function k() { try { return a.Auth && a.Auth.empresaId ? a.Auth.empresaId() : null; } catch (I) { return null; } }
var l = { folha: null, tela: null, rasters: {} };
function m(I) {
I = I || i()._int.ctxAtual();
if (!e() || !f() || !g() || !h()) return { erro: "Os módulos do hidrossanitário (hidpranchas, hidcaderno, hidrender3d, hidvistaiso) não carregaram." };
if (!I.resultado) return { erro: "Dimensione primeiro (Instalações › Dimensionar): a vista leva os DN do cálculo." };
if (!I.modelo) return { erro: "Abra o BIM com o modelo: a vista sai da rede modelada." };
var J = i()._int.lerMemoria(I.obraKey), K = i()._int.opcoesDe(I, J), L = null;
try { L = e()._int.ctxBase(I.resultado, I.modelo, K, "A3"); } catch (N) { return { erro: "Não montei o contexto das pranchas: " + (N && N.message ? N.message : N) }; }
var M = a.HidCalcUI;
return { ctx: I, cfg: J, op: K, c: L, pv: L.pavs[0], chave: M && M.chaveCalculo ? M.chaveCalculo() : null };
}
function n(I, J) {
var K = f().ambientesDoModelo(I.c, I.pv), L = c(J && J.nome).toUpperCase(), M = K.filter(function (P) { return c(P.nome).toUpperCase() === L; })[0];
if (!M && J) { var N = (J.x0 + J.x1) / 2, O = (J.z0 + J.z1) / 2; M = K.filter(function (P) { return N >= P.x0 && N <= P.x1 && O >= P.z0 && O <= P.z1; })[0]; }
return M || null;
}
function o() { try { return b(a.Store.listar(k(), "bim_vistas")).filter(function (I) { return I && I.hidIso; }); } catch (I) { return []; } }
function p(I) {
var J = a.Gestao;
try { var K = a.Store.salvar(k(), "bim_vistas", I); try { if (J && J._bimVistaRender) J._bimVistaRender(); if (J && J._nivArvore) J._nivArvore(); } catch (L) { } return K || I; } catch (L) { return null; }
}
function q(I) {
var J = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", gas: "GAS" }, K = {};
Object.keys(J).forEach(function (L) { var M = I.E && I.E.camadas && I.E.camadas["HID-" + J[L] + "-TUBO"]; if (M && M.cor) K[L] = M.cor; });
return K;
}
function r(I) { var J = 0; I.malhas.forEach(function (K) { J += K.pos.length * 7 + (K.pos[0] || 0) * 13 + (K.pos[K.pos.length - 1] || 0) * 17; }); return Math.round(J * 1000); }
function s(I, J, K) {
var L = f().pzDaVista(J.c, K, J.pv, I); if (!L) return null;
var M = h().cena(L.cg, L.pz, { cores: q(J.c) }), N = I.hidIso;
var O = [I.id, N.quadrante, JSON.stringify(N.caixa), JSON.stringify(N.visibilidade), M.malhas.length, r(M)].join("|");
var P = l.rasters[O];
if (!P) {
var Q = a.BIM, R = Q && Q.three ? Q.three() : null; if (!R) return { erro: "O 3D do BIM ainda não abriu (o render usa o three dele)." };
var S = h().renderizar(R, M, { largura: 2200, vis: N.visibilidade }), T = S.canvas.toDataURL("image/jpeg", 0.92);
try { S.renderer.dispose(); if (S.renderer.forceContextLoss) S.renderer.forceContextLoss(); S.canvas.width = S.canvas.height = 1; } catch (W) { }
var U = T.replace(/^data:image\/jpeg;base64,/, "");
P = { key: "r" + (Object.keys(l.rasters).length + 1), href: T, jpeg: a.atob(U), pxW: S.w, pxH: S.h, u0: M.proj.u0, u1: M.proj.u1, v0: M.proj.v0, v1: M.proj.v1, malhas: M.malhas.length, semMalha: M.semMalha.length };
l.rasters[O] = P;
}
var V = {}; V[L.chave] = P;
return { rasters: V, raster: P, chave: L.chave };
}
function t(I, J, K) {
var L = f().pzDaPlanta(J.c, K, J.pv, I); if (!L) return null;
var M = f().insumosPlanta(J.c, K, J.pv, I);
var N = h().cenaPlanta(L.cg, L.pz, { cores: q(J.c), box: M.box, paredes: M.paredes, pilares: M.pilares, loucas: M.loucas, cotaPiso: M.cotaPiso, yCorte: M.yCorte, arqCor: M.arqCor, arqContorno: M.arqContorno, corLouca: M.corLouca });
var O = [I.id, "planta", JSON.stringify(M.box), M.yCorte, N.malhas.length, r(N), M.paredes.length, M.loucas.length].join("|");
var P = l.rasters[O];
if (!P) {
var Q = a.BIM, R = Q && Q.three ? Q.three() : null; if (!R) return { erro: "O 3D do BIM ainda não abriu (o render usa o three dele)." };
var S = h().renderizar(R, N, { largura: 2000 }), T = S.canvas.toDataURL("image/jpeg", 0.93);
try { S.renderer.dispose(); if (S.renderer.forceContextLoss) S.renderer.forceContextLoss(); S.canvas.width = S.canvas.height = 1; } catch (W) { }
var U = T.replace(/^data:image\/jpeg;base64,/, "");
P = { key: "p" + (Object.keys(l.rasters).length + 1), href: T, jpeg: a.atob(U), pxW: S.w, pxH: S.h, u0: N.proj.u0, u1: N.proj.u1, v0: N.proj.v0, v1: N.proj.v1, malhas: N.malhas.length, semMalha: N.semMalha.length };
l.rasters[O] = P;
}
var V = {}; V[L.chave + "|planta"] = P;
return { rasters: V, raster: P, chave: L.chave + "|planta" };
}
function u(I, J, K) {
if (I.hidIso.tipo === "planta") {
var L = t(I, J, K); if (!L) return { ok: false, avisos: ["Sem tubulação do sistema neste ambiente."] };
if (L.erro) return { ok: false, avisos: [L.erro] };
var M = f().vistaPlantaTela(J.c, K, J.pv, I, { largura: 200, altura: 150, rasters: L.rasters });
return M.ok ? { ok: true, t: M, rz: L, planta: true } : { ok: false, avisos: M.avisos };
}
var N = s(I, J, K); if (!N) return { ok: false, avisos: ["Sem tubulação do sistema neste ambiente."] };
if (N.erro) return { ok: false, avisos: [N.erro] };
var O = f().vistaIsoTela(J.c, K, J.pv, I, { rasters: N.rasters });
return O.ok ? { ok: true, t: O, rz: N } : { ok: false, avisos: O.avisos };
}
function v(I, J, K) {
K = K || {};
var L = m(J); if (L.erro) { j(L.erro, "aviso"); return null; }
var M = n(L, I); if (!M) { j("O ambiente " + c(I && I.nome) + " não tem rede modelada dentro dele.", "aviso"); return null; }
var N = []; try { N = f().gruposDoAmbiente(L.c, M, L.pv); } catch (_) { N = []; }
var O = K.grupo || (N.some(function (_) { return _.id === "esgoto"; }) ? "esgoto" : (N[0] && N[0].id) || "esgoto");
var P = L.ctx.obraId != null ? L.ctx.obraId : "", Q = K.tipo === "planta" ? "planta" : "iso";
var R = g().nova({ ambiente: M, grupo: O, quadrante: K.quadrante, tipo: Q, criadoEm: new Date().toISOString() }), S = g().idDa(P, R);
var T = o().filter(function (_) { return _.id === S; })[0], U = T || g().registro({ obraId: P, hidIso: R, criadoEm: R.criadoEm });
if (T && K.quadrante && g().K.quadrantes.indexOf(K.quadrante) >= 0) U.hidIso.quadrante = K.quadrante;
var V = u(U, L, M);
if (!V.ok) { j("A vista não saiu: " + b(V.avisos).join(" "), "aviso"); return null; }
if (!U.hidIso.k && V.t.k) U.hidIso.k = V.t.k;
if (Q === "iso") {
var W = U.hidIso.caixa, X = [(W.x0 + W.x1) / 2, (M.base != null ? M.base : L.pv.cota) + 1.2, (W.z0 + W.z1) / 2], Y = 6;
U.camera = { pos: [X[0] + Y, X[1] + Y, X[2] + Y], alvo: X, up: [0, 1, 0], fov: e().K2.fov3d };
}
var Z = p(U); if (!Z) { j("Não consegui salvar a vista (armazenamento cheio?).", "erro"); return null; }
if (K.abrir !== false) F(U, L.ctx, { cx: L, am: M });
return U;
}
function w(I, J, K) { var L = {}; for (var M in (K || {})) L[M] = K[M]; L.tipo = "iso"; return v(I, J, L); }
function x(I, J, K) { var L = {}; for (var M in (K || {})) L[M] = K[M]; L.tipo = "planta"; return v(I, J, L); }
function y(I) {
var J = m(); if (J.erro) { j(J.erro, "aviso"); return false; }
var K = f().ambientesDoModelo(J.c, J.pv).filter(function (L) { return L.id === I.hidIso.ambiente.id || c(L.nome).toUpperCase() === c(I.hidIso.ambiente.nome).toUpperCase(); })[0];
if (!K) { j("O ambiente desta vista não está mais no modelo.", "aviso"); return false; }
F(I, J.ctx, { cx: J, am: K }); return true;
}
function z(I) { var J = a.HidCalcUI, K = J && J.travaDn ? J.travaDn() : null; if (K && K.bloqueia) { if (!(J.porta && J.porta(I || function () {}, "gerar a vista"))) j(K.texto, "aviso"); return true; } return false; }
function A(I, J, K) {
if (z(function () { A(I); })) return null;
var L = a.HidCalcUI;
if (J && J.chave && L && L.chaveCalculo && J.chave !== L.chaveCalculo()) { J = null; K = null; }
J = J || m(); if (J.erro) { j(J.erro, "aviso"); return null; }
K = K || n(J, { nome: I.hidIso.ambiente.nome });
var M = s(I, J, K); if (!M || M.erro) { j("Sem render da vista para a folha.", "aviso"); return null; }
var N = {}; N[M.chave] = I;
var O = J.ctx.obraId != null ? J.ctx.obraId : "", P = g().nova({ ambiente: K, grupo: I.hidIso.grupo, tipo: "planta", criadoEm: new Date().toISOString() }), Q = g().idDa(O, P);
var R = o().filter(function (aa) { return aa.id === Q; })[0] || g().registro({ obraId: O, hidIso: P, criadoEm: P.criadoEm });
var S = u(R, J, K); if (!S.ok) { j("A planta do ambiente não saiu: " + b(S.avisos).join(" "), "aviso"); return null; }
if (!R.hidIso.k && S.t.k) R.hidIso.k = S.t.k;
p(R);
var T = {}; for (var U in M.rasters) T[U] = M.rasters[U]; for (var V in S.rz.rasters) T[V] = S.rz.rasters[V];
var W = {}; W[M.chave] = R;
var X = {}; for (var Y in J.op) if (Object.prototype.hasOwnProperty.call(J.op, Y)) X[Y] = J.op[Y];
X.ambiente = K.nome; X.grupo = I.hidIso.grupo; X.rasters = T; X.vistas = N; X.vistasPlanta = W; X.revisao = X.revisao || "R00";
var Z = f().previa(J.ctx.resultado, J.ctx.modelo, X);
if (!Z || !Z.ok) { j("A folha não saiu: " + b(Z && Z.avisos).join(" "), "aviso"); return Z; }
var _ = f().exportar(Z, "pdf");
l.folha = { r: Z, pdf: _, svg: Z.paginas[0].svg, vista: I.id, nome: "Folha " + K.nome + " — " + I.hidIso.grupo + ".pdf" };
D(l.folha.nome, _, "application/pdf");
var $ = Z.verificacao || {};
j("Folha do ambiente " + K.nome + ": a vista “" + I.nome + "” colocada na prancha · sobreposição " + $.sobreposicoes + ", rótulo×tubo " + $.rotuloTubo + (b(Z.avisos).length ? " · " + Z.avisos.length + " aviso(s)" : ""), ($.sobreposicoes || $.rotuloTubo) ? "aviso" : "ok");
return Z;
}
function B(I, J, K) {
var L = J.ctx.obraId != null ? J.ctx.obraId : "", M = g().nova({ ambiente: K, grupo: I.hidIso.grupo, tipo: "planta", criadoEm: new Date().toISOString() }), N = g().idDa(L, M);
var O = o().filter(function (Q) { return Q.id === N; })[0] || g().registro({ obraId: L, hidIso: M, criadoEm: M.criadoEm });
var P = u(O, J, K); if (!P.ok) return { erro: b(P.avisos).join(" ") };
if (!O.hidIso.k && P.t.k) O.hidIso.k = P.t.k;
p(O);
return { vista: O, rz: P.rz };
}
function C(I) {
I = I || {};
if (z(function () { C(I); })) return null;
var J = m(); if (J.erro) { j(J.erro, "aviso"); return null; }
var K = String(J.ctx.obraId != null ? J.ctx.obraId : ""), L = f().ambientesDoModelo(J.c, J.pv), M = {}, N = {}, O = {}, P = [], Q = 0;
function R(X) { return c(X).toUpperCase(); }
o().filter(function (X) { return c(X.obraId) === K && X.hidIso.tipo === "iso"; }).forEach(function (X) {
var Y = L.filter(function (ba) { return ba.id === X.hidIso.ambiente.id || R(ba.nome) === R(X.hidIso.ambiente.nome); })[0];
if (!Y) { P.push(X.nome + " (ambiente fora do modelo)"); return; }
var Z = s(X, J, Y); if (!Z || Z.erro) { P.push(X.nome + " (sem render)"); return; }
var _ = B(X, J, Y); if (_.erro) { P.push(X.nome + " (planta: " + _.erro + ")"); return; }
for (var $ in Z.rasters) M[$] = Z.rasters[$]; for (var aa in _.rz.rasters) M[aa] = _.rz.rasters[aa];
N[Z.chave] = X; O[Z.chave] = _.vista; Q++;
});
if (!Q) { j("Nenhuma vista 'Isométrico do ambiente' salva nesta obra: crie as vistas pelo ambiente (Propriedades › Hidrossanitário).", "aviso"); return null; }
var S = {}; for (var T in J.op) if (Object.prototype.hasOwnProperty.call(J.op, T)) S[T] = J.op[T];
S.rasters = M; S.vistas = N; S.vistasPlanta = O; S.revisao = S.revisao || "R00";
var U = f().gerar(J.ctx.resultado, J.ctx.modelo, S);
if (!U || !U.ok) { j("O caderno não saiu: " + b(U && U.avisos).join(" "), "aviso"); return U; }
if (P.length) U.avisos.push("Vistas fora do caderno: " + P.join("; "));
var V = f().exportar(U, "pdf");
l.caderno = { r: U, pdf: V, nome: "Caderno hidrossanitário " + S.revisao + ".pdf", vistas: Q, faltam: P };
if (I.baixar !== false) D(l.caderno.nome, V, "application/pdf");
var W = U.verificacao || {};
j("Caderno do hidro: " + U.paginas.length + " página(s), " + Q + " folha(s) do modelo · sobreposição " + W.sobreposicoes + ", rótulo×tubo " + W.rotuloTubo + (P.length ? " · " + P.length + " vista(s) fora" : ""), (W.sobreposicoes || W.rotuloTubo || P.length) ? "aviso" : "ok");
return U;
}
function D(I, J, K) {
var L = a.document; if (!L || !J) return false;
try { var M = new Blob([J], { type: K }), N = URL.createObjectURL(M), O = L.createElement("a"); O.href = N; O.download = I; L.body.appendChild(O); O.click(); O.remove(); setTimeout(function () { URL.revokeObjectURL(N); }, 5000); return true; } catch (P) { return false; }
}
function E() { var I = a.document.getElementById("hvi-tela"); if (I && I.parentNode) I.parentNode.removeChild(I); l.tela = null; }
function F(I, J, K) {
var L = a.document; if (!L) return false;
K = K || {}; var M = K.cx || m(J), N = K.am; if (M.erro) { j(M.erro, "aviso"); return false; }
if (!N) N = n(M, { nome: I.hidIso.ambiente.nome }); if (!N) return false;
E();
var O = L.createElement("div"); O.id = "hvi-tela";
O.setAttribute("style", "position:fixed;inset:0;z-index:9500;background:#dcdce0;display:flex;flex-direction:column;font:13px system-ui,Segoe UI,Arial,sans-serif;color:#222");
var P = g().K.quadrantes.map(function (V) { return '<option value="' + V + '"' + (V === I.hidIso.quadrante ? " selected" : "") + ">" + V + "</option>"; }).join("");
var Q = I.hidIso.tipo !== "planta";
var R = []; try { R = f().gruposDoAmbiente(M.c, N, M.pv); } catch (V) { R = []; }
var S = R.length > 1 ? "<label>Sistema <select data-hvi=\"grupo\">" + R.map(function (V) { return "<option value=\"" + d(V.id) + "\"" + (V.id === I.hidIso.grupo ? " selected" : "") + ">" + d(V.nome) + "</option>"; }).join("") + "</select></label>" : "";
O.innerHTML = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 12px;background:#2b2b2f;color:#fff">' +
'<b data-hvi="titulo" style="margin-right:8px">' + d(I.nome) + "</b>" +
S + (Q ? '<label>Quadrante <select data-hvi="quad">' + P + "</select></label>" +
'<button data-hvi="auto" title="Recompõe os balões; os que você arrastou ficam onde estão">Auto-posicionar balões</button>' +
'<button data-hvi="soltar" title="Devolve ao automático os balões que você arrastou">Soltar balões movidos</button>' : "") +
'<button data-hvi="folha">Gerar folha do ambiente</button><button data-hvi="caderno" title="Junta as vistas salvas desta obra (todos os ambientes e sistemas) no caderno do hidro">Gerar caderno (vistas salvas)</button><button data-hvi="fechar" style="margin-left:auto">Fechar</button></div>' +
'<div style="flex:1;overflow:auto;padding:12px;display:flex;justify-content:center;align-items:flex-start"><div data-hvi="papel" style="background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.25);width:min(100%,calc((100vh - 120px) * 243 / 178))"></div></div>' +
'<div data-hvi="rodape" style="padding:6px 12px;background:#fff;font-size:12px;border-top:1px solid #bbb"></div>';
L.body.appendChild(O);
l.tela = { vista: I, cx: M, am: N };
function T() {
var V = l.tela.cx, W = u(I, V, N), X = O.querySelector('[data-hvi="papel"]'), Y = O.querySelector('[data-hvi="rodape"]');
if (!W.ok) { X.innerHTML = '<p style="padding:20px">' + d(b(W.avisos).join(" ")) + "</p>"; O.setAttribute("data-ok", "0"); return; }
var Z = W.t; X.innerHTML = Z.svg.replace(/ width="[\d.]+mm" height="[\d.]+mm"/, ' width="100%" style="display:block"');
var _ = X.querySelector("svg"); l.tela.res = Z.res || null; l.tela.t = Z;
if (Z.res) { G(_, I, Z, U); }
var $ = Z.res, aa = $ ? $.itens.length : 0;
O.setAttribute("data-ok", "1"); O.setAttribute("data-marcacoes", String(aa)); O.setAttribute("data-cruzamentos", String($ ? $.cruzamentos : 0)); O.setAttribute("data-orfas", String($ ? $.orfaos.length : 0));
var ba = (Q || $) ? (aa + " marcação(ões) ligadas às peças do modelo · " + ($ ? $.cruzamentos : 0) + " chamada(s) cruzada(s) · arraste um balão para reposicionar (fica salvo na vista)" +
($ && $.orfaos.length ? ' · <b style="color:#b00">órfãs: ' + $.orfaos.map(function (ca) { return d(ca.s || ca.key) + ' <a href="#" data-hvi-rm="' + d(ca.key) + '">remover</a>'; }).join(", ") + "</b>" : "")) : ("Planta do ambiente — escala 1:" + (Z.den || "?") + " · fundo branco");
if (!Q && $) ba = "Planta do ambiente 1:" + (Z.den || "?") + " · vista superior das malhas do modelo · " + ba;
Y.innerHTML = ba + (b(Z.avisos).length ? " · " + b(Z.avisos).length + " aviso(s): " + d(b(Z.avisos).slice(0, 2).join(" | ")) : "");
}
function U() { p(I); T(); }
O.addEventListener("click", function (V) {
var W = V.target.closest ? V.target.closest("[data-hvi-rm]") : null;
if (W) { V.preventDefault(); g().soltar(I, W.getAttribute("data-hvi-rm")); U(); return; }
var X = V.target.closest ? V.target.closest("[data-hvi]") : null; if (!X) return; var Y = X.getAttribute("data-hvi");
if (Y === "fechar") E();
else if (Y === "auto") { T(); j("Balões recompostos; os que você arrastou ficaram onde estão.", "ok"); }
else if (Y === "soltar") { g().soltar(I); U(); }
else if (Y === "folha") A(I, l.tela.cx, N);
else if (Y === "caderno") C();
});
O.addEventListener("change", function (V) { var W = V.target; if (W && W.getAttribute && W.getAttribute("data-hvi") === "quad") { I.hidIso.quadrante = W.value; U(); }
else if (W && W.getAttribute && W.getAttribute("data-hvi") === "grupo" && W.value !== I.hidIso.grupo) v({ nome: I.hidIso.ambiente.nome }, J, { grupo: W.value, tipo: I.hidIso.tipo }); });
T();
return true;
}
function G(I, J, K, L) {
var M = "http://www.w3.org/2000/svg", N = a.document.createElementNS(M, "g"), O = K.k && J.hidIso.k ? K.k / J.hidIso.k : 1;
N.setAttribute("data-hvi-alcas", "1"); I.appendChild(N);
function P(Q) { var R = I.createSVGPoint(); R.x = Q.clientX; R.y = Q.clientY; var S = I.getScreenCTM(); return S ? R.matrixTransform(S.inverse()) : { x: 0, y: 0 }; }
K.res.itens.forEach(function (Q) {
if (Q.tipo === "dn" || Q.tipo === "nivel") return;
var R = Q.r ? a.document.createElementNS(M, "circle") : a.document.createElementNS(M, "rect");
if (Q.r) { R.setAttribute("cx", Q.x); R.setAttribute("cy", Q.y); R.setAttribute("r", Q.r + 0.4); }
else { R.setAttribute("x", Q.x - Q.w / 2); R.setAttribute("y", Q.y - Q.h / 2); R.setAttribute("width", Q.w); R.setAttribute("height", Q.h); }
R.setAttribute("fill", "rgba(0,120,255,0.001)"); R.setAttribute("stroke", Q.manual ? "rgba(0,120,255,.55)" : "none"); R.setAttribute("stroke-width", "0.3"); R.setAttribute("data-hvi-alca", Q.key); R.setAttribute("style", "cursor:grab;touch-action:none");
var S = null, T = [];
R.addEventListener("pointerdown", function (U) {
U.preventDefault(); S = P(U); try { R.setPointerCapture(U.pointerId); } catch (V) { }
T = [].slice.call(I.querySelectorAll('[data-vi="' + Q.key.replace(/"/g, "") + '"]')).concat([R]);
});
R.addEventListener("pointermove", function (U) {
if (!S) return; var V = P(U), W = V.x - S.x, X = V.y - S.y;
T.forEach(function (Y) { Y.setAttribute("transform", "translate(" + W + " " + X + ")"); });
});
R.addEventListener("pointerup", function (U) {
if (!S) return; var V = P(U), W = V.x - S.x, X = V.y - S.y; S = null;
if (Math.abs(W) < 0.2 && Math.abs(X) < 0.2) { T.forEach(function (Y) { Y.removeAttribute("transform"); }); return; }
g().mover(J, Q.key, Q.x + W, Q.y + X, Q.ax, Q.ay, O, Q.s, Q.ai); L();
});
N.appendChild(R);
});
}
var H = { criar: v, isometrico: w, planta: x, reabrir: y, folha: A, caderno: C, abrirTela: F, fechar: E, vistas: o, ultimo: function () { return l; },
_int: { contexto: m, ambCaderno: n, rasterizar: s, rasterizarPlanta: t, comporVista: u } };
a.HidVistaIsoUI = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
