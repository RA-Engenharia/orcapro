/*RA:710545cce833495bd41dca65d0116163:8ef166fb54d959ff713b43b9a3fcc601*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) {} } return null; }
function c() { return b("InfViaOps", "./infviaops.js"); }
function d() { return b("InfViaSecao", "./infviasecao.js"); }
function e() { return b("InfViaCorredor", "./infviacorredor.js"); }
function f() { return b("InfFamilias", "./inffamilias.js"); }
function g() { return b("InfEixoUI", "./infeixoui.js"); }
function h(C) { return Array.isArray(C) ? C : []; }
function i(C) { return C == null ? "" : String(C); }
function j(C) { return typeof C === "number" && isFinite(C); }
function k(C, D) { if (C == null || C === "") return D; var E = Number(String(C).replace(",", ".")); return isFinite(E) ? E : D; }
function l(C, D) { return j(Number(C)) && C != null ? (Math.round(Number(C) * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ",") : "—"; }
function m(C) { return C == null ? C : JSON.parse(JSON.stringify(C)); }
var n = 0;
function o(C) { n++; return C + Date.now().toString(36) + n; }
var p = {
asfalto: { slug: "asfalto_cbuq", cor: [0.24, 0.24, 0.25], tom: [0.62, 0.62, 0.64], rug: 0.94, metal: 0 }, concreto_liso_claro: { slug: "concreto_liso_claro", cor: [0.66, 0.66, 0.64], tom: [0.9, 0.9, 0.88], rug: 0.88, metal: 0 },
concreto_natural_greige: { slug: "concreto_natural_greige", cor: [0.62, 0.60, 0.56], rug: 0.92, metal: 0 }, grama: { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.80, 0.79, 0.60], rug: 1, metal: 0 }, terra: { slug: "terra", cor: [0.45, 0.33, 0.22], rug: 1, metal: 0 }
};
var q = null, r = false, s = {}, t = {};
function u() {
if (q || r || typeof fetch !== "function") return q;
r = true;
try { fetch("data/texturas2k.json").then(function (C) { return C.ok ? C.json() : null; }).then(function (C) { q = C && C.slugs ? C.slugs : {}; Object.keys(s).forEach(function (D) { v(s[D], D); }); }).catch(function () { q = {}; }); } catch (C) { q = {}; }
return q;
}
function v(C, D) {
var E = q && q[D], F = E && E.m > 0 ? E.m : 2, G = E && E.asp > 0 ? E.asp : 1;
C.forEach(function (H) { if (H && H.repeat) { H.repeat.set(1 / F, 1 / (F * G)); H.needsUpdate = true; } });
}
function w(C, D) { if (C.sRGBEncoding != null) D.encoding = C.sRGBEncoding; if (C.SRGBColorSpace && "colorSpace" in D) D.colorSpace = C.SRGBColorSpace; }
function x(C, D) {
var E = D.pbr, F = E ? { slug: (E.slug !== undefined ? E.slug : D.material) || null, cor: E.cor, rug: E.rug, metal: E.metal, tom: E.tom || null, soRelevo: !!E.soRelevo } : (p[D.material] || { slug: D.material || null, cor: [0.6, 0.6, 0.58], rug: 0.9, metal: 0 });
var G = !!(D.col && D.col.length && D.col.length === D.pos.length), H = D.cls === "marcacao" || D.cls === "piso_tatil" || D.cls === "piso_tatil_relevo", I = (F.slug || "") + "|" + F.cor.join(",") + "|" + (F.tom ? F.tom.join(",") : "") + "|" + F.rug + "|" + F.metal + "|" + (F.soRelevo ? "r" : "") + "|" + (G ? "vc" : "") + (H ? "|sobre" : "");
if (t[I]) return t[I];
var J = H ? -5 : -2;
var K = new C.MeshStandardMaterial({ roughness: F.rug, metalness: F.metal || 0, side: C.DoubleSide, vertexColors: G, polygonOffset: true, polygonOffsetFactor: J, polygonOffsetUnits: J });
function L(P) { if (K.color && K.color.setRGB && C.SRGBColorSpace) K.color.setRGB(P[0], P[1], P[2], C.SRGBColorSpace); else K.color.setRGB(P[0], P[1], P[2]); }
L(F.cor);
K.envMapIntensity = (F.metal || 0) > 0.3 ? 1 : 0.7;
t[I] = K;
if (F.slug && C.TextureLoader && typeof document !== "undefined") {
u();
var M = F.slug, N = new C.TextureLoader(), O = s[M] = s[M] || [];
function carrega(P, Q, R) {
try {
var S = N.load("img/texturas2k/" + M + "/" + P, function () { K.needsUpdate = true; R(S); }, undefined, function () { });
S.wrapS = S.wrapT = C.RepeatWrapping; S.anisotropy = 16; if (Q) w(C, S); O.push(S); v([S], M);
} catch (T) { }
}
if (!F.soRelevo) carrega("cor.jpg", true, function (P) { K.map = P; L(F.tom || [1, 1, 1]);
if (M === "grama" || M === "terra") { K.emissiveMap = P; K.emissive.setRGB(0.16, 0.16, 0.16); } });
carrega("normal.jpg", false, function (P) { K.normalMap = P; });
carrega("rugosidade.jpg", false, function (P) { K.roughnessMap = P; K.roughness = Math.min(1, F.rug * 1.05); });
}
return K;
}
function y(C, D) {
var E = { cls: "terreno", material: D === "terra" ? "terra" : "grama", pbr: D === "terra" ? { slug: "terra", cor: [0.45, 0.33, 0.22], tom: [0.78, 0.74, 0.70], rug: 1, metal: 0 } : { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.80, 0.79, 0.60], rug: 1, metal: 0 }, pos: [0], col: [1] };
return x(C, E);
}
function z(C, D) {
function E(H, I) { var J = Math.imul((H * 73856093) ^ (I * 19349663), 2654435761) >>> 0; return J / 4294967296; }
function F(H) { return H * H * (3 - 2 * H); }
function G(H, I) { var J = Math.floor(C / H), K = C / H - J, L = Math.floor(D / H), M = D / H - L, N = F(K), O = F(M); return (E(J + I, L) * (1 - N) + E(J + 1 + I, L) * N) * (1 - O) + (E(J + I, L + 1) * (1 - N) + E(J + 1 + I, L + 1) * N) * O; }
return 0.80 + 0.40 * (0.6 * G(37, 3) + 0.4 * G(11, 9));
}
function A(C, D) {
var E = new C.BufferGeometry();
E.setAttribute("position", new C.Float32BufferAttribute(D.pos, 3));
if (D.nor && D.nor.length === D.pos.length) E.setAttribute("normal", new C.Float32BufferAttribute(D.nor, 3));
if (D.uv && D.uv.length === (D.pos.length / 3) * 2) E.setAttribute("uv", new C.Float32BufferAttribute(D.uv, 2));
if (D.col && D.col.length === D.pos.length) E.setAttribute("color", new C.Float32BufferAttribute(D.col, 3));
E.setIndex(D.idx);
if (!E.getAttribute("normal")) E.computeVertexNormals();
return E;
}
var B = {
VERSAO: 2, novoId: o, materialVia: x, materialTerreno: y, manchaTerreno: z,
_ui: null, _painel: null, _aba: "secao", _sec: null, _cor: null, _int: null, _draft: null, _msg: "",
cfgCor: { eixoId: "", tipoPadrao: "rua_local", passo: 10, corteH: 1, aterroH: 1.5, talude: true, fh: "" },
cfgInt: { tipo: "T", a: "", b: "", raio: "", lado: "" },
cfgFam: { familia: "boca_lobo", corredor: "", s: "", lado: 1, h: 1, tipoBL: "BLS", D: 80, largura: 1.5 },
_estado: function () { var C = a.BIM, D = C && C.editarEstado ? C.editarEstado() : null; return D ? D.estado : null; },
_ops: function () { var C = a.BIM; try { return C && C.editarOps ? C.editarOps() : []; } catch (D) { return []; } },
_enviar: function (C) { var D = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(C); return !!(D && D.instOp && D.instOp(C)); },
toast: function (C, D) { try { if (a.UI && a.UI.toast) a.UI.toast(C, D || "ok"); } catch (E) {} },
resultado: function (C) { var D = c(); if (!D) return null; try { return D.obter(this._ops(), C || this._estado()); } catch (E) { return null; } },
tipos: function () { var C = this.resultado(), D = d(), E = {}; if (C) return C.tipos; if (D) { var F = D.biblioteca(); Object.keys(F).forEach(function (G) { E[G] = F[G]; }); D.tiposDasOps(this._ops()).forEach(function (G) { E[G.id] = G; }); } return E; },
tiposDasOps: function () { var C = d(); return C ? C.tiposDasOps(this._ops()) : []; },
eixos: function () { var C = g(); return C ? C.eixosDasOps(this._ops()).map(function (D) { return { id: D.eixo.id, nome: D.eixo.nome || ("Eixo " + D.eixo.id), greide: !!(D.greide && h(D.greide.pivs).length >= 2) }; }) : []; },
corredores: function () { var C = c(); return C ? C.dasOps(this._ops()).corredores : []; },
gravar: function (C) { if (!C) return false; this._enviar(C); return true; },
apagar: function (C, D) { var E = c(); this._enviar(E.opApagar(C, null, D)); },
registrar: function (C, D, E) {
this._ui = E; var F = this;
if (!C || !D) return false;
C.acrescentar("massa-terreno", "Massa e terreno", "Vias", [
{ id: "inf-via-secao", rotulo: "Seção-tipo\nda via", icone: "regua", grande: true, dica: "Seção-tipo da via: faixas, sarjeta, meio-fio, calçada e canteiro, com as camadas do pavimento. Editor com o desenho ao vivo e a biblioteca (rua local, coletora, avenida com canteiro). O que não tem fonte lida leva a pendência." },
{ id: "inf-via-corredor", rotulo: "Corredor", icone: "planta", grande: true, dica: "Corredor da via: junta o eixo, o greide e a seção-tipo sobre o terreno, com talude até o terreno, volumes de corte e aterro, áreas e comprimentos, e desenha a via no 3D com o terreno recortado." },
{ id: "inf-via-intersecao", rotulo: "Interseção", icone: "tabela", grande: true, dica: "Interseção de duas vias (T ou cruz) com raio de esquina: abre a janela na principal, corta a secundária, arredonda o meio-fio, faz a rampa de acessibilidade com piso tátil e recorta o terreno." },
{ id: "inf-via-eixo-ver", rotulo: "Ver eixo\nno 3D", icone: "olho", grande: true, tipo: "alterna", persistente: true, dica: "Mostra a linha do eixo e as estacas no 3D mesmo com a janela do eixo fechada; clique de novo para esconder." },
{ id: "inf-via-familias", rotulo: "Famílias\nde via", icone: "familia", grande: true, dica: "Famílias da via em porte real: boca de lobo (guia-chapéu), poço de visita com tampão de ferro fundido e rampa de acessibilidade com piso tátil, colocadas por estaca e lado." }
]);
D["inf-via-secao"] = function () { F.abrirPainel("secao"); return true; };
D["inf-via-corredor"] = function () { F.abrirPainel("corredor"); return true; };
D["inf-via-intersecao"] = function () { F.abrirPainel("intersecao"); return true; };
D["inf-via-familias"] = function () { F.abrirPainel("familias"); return true; };
D["inf-via-eixo-ver"] = function (G) { var H = g(); if (H && H.ligarVer) H.ligarVer(!!(G && G.ligado === true)); return true; };
return true;
},
anotarPlanta: function () {
var C = [], D = this.resultado(), E = e(); if (!D || !E) return C;
try {
D.corredores.forEach(function (F) {
if (!F.ok) return; var G = F.R.estacoes, H = [], I, J;
function K(O, P, Q) {
var R = O.perfil.trechos, S = null, T;
if (Q === "face") { for (T = 0; T < R.length; T++) if (R[T].cls === "meio_fio" && R[T].lado === P && R[T].sinal > 0) S = R[T]; if (!S) return null; var U = P > 0 ? S.off0 : S.off1; return [O.x + O.nn[0] * U, O.z + O.nn[1] * U]; }
var V = P > 0 ? R[R.length - 1] : R[0], W = P > 0 ? V.off1 : V.off0; return [O.x + O.nn[0] * W, O.z + O.nn[1] * W];
}
for (I = 1; I < G.length; I++) {
var L = G[I - 1], M = G[I]; if (!L.ok || !M.ok || !E.mesmo(L, M) || M.s - L.s < 1e-9) continue;
var N = E.aberto(F.R.def, L.s, M.s);
[-1, 1].forEach(function (O) {
if (O < 0 ? N.E : N.D) return;
["face", "fora"].forEach(function (P) { var Q = K(L, O, P), R = K(M, O, P); if (Q && R) H.push(Q[0], Q[1], R[0], R[1]); });
});
}
if (H.length) C.push({ id: "inf-via-" + F.id, seg: H, tx: [] });
});
D.intersecoes.forEach(function (F) {
if (!F.ok || !F.M) return; var G = [];
h(F.M.pegadas).forEach(function (H) { for (var I = 0; I < H.length; I++) { var J = H[I], K = H[(I + 1) % H.length]; G.push(J[0], J[1], K[0], K[1]); } });
if (G.length) C.push({ id: "inf-esq-" + F.id, seg: G, tx: [] });
});
D.familias.forEach(function (F) {
if (!F.ok) return; var G = [], H = [];
if (F.op.familia === "pv") { var I = 0.365, J = 20, K = F.pos[0], L = F.pos[1]; for (var M = 0; M < J; M++) { var N = M * 2 * Math.PI / J, O = (M + 1) * 2 * Math.PI / J; G.push(K + I * Math.cos(N), L + I * Math.sin(N), K + I * Math.cos(O), L + I * Math.sin(O)); } H.push([K + 0.6, L, "PV"]); }
else if (F.pegada) { var P = F.pegada; for (var Q = 0; Q < P.length; Q++) { var R = P[Q], S = P[(Q + 1) % P.length]; G.push(R[0], R[1], S[0], S[1]); } H.push([F.pos[0], F.pos[1] - 0.8, F.op.familia === "boca_lobo" ? "BL" : "RA"]); }
if (G.length) C.push({ id: "inf-fam-" + F.id, seg: G, tx: H });
});
} catch (F) { }
return C;
},
recorte: function (C, D) {
var E = this.resultado(C); if (!E) return null;
var F = E.recortes[String(D)]; return F && F.pecas ? F : null;
},
desenhar3d: function (C, D, E, F) {
var G = this.resultado(E), H = e(), I = f(); if (!G || !C || !D || !H) return;
var J = this, K = { meio_fio: 1, parede: 1, piso_tatil_relevo: 1, piso_tatil: 1, boca_lobo_guia: 1, boca_lobo_grelha: 1, boca_lobo_tampa: 1, boca_lobo_pega: 1, pv_aro: 1, pv_tampa: 1, pv_nervura: 1, rampa: 1, calcada: 1 };
function L(M, N) {
if (!M || !M.idx || !M.idx.length || !M.pos.length) return;
var O = new D.Mesh(A(D, M), x(D, M)); O.raycast = function () {}; O.renderOrder = (M.cls === "marcacao" || M.cls === "piso_tatil" || M.cls === "piso_tatil_relevo") ? 2 : (N || 0); O.userData.infVia = M.cls || true;
O.receiveShadow = true; O.castShadow = !!K[M.cls]; C.add(O);
}
try {
G.corredores.forEach(function (M) {
if (!M.ok) return;
if (!M._malha) {
var N = G.familias.filter(function (Q) { return Q.ok && Q.rebaixo && String(Q.op.corredorId) === String(M.id); }).map(function (Q) { return Q.rebaixo; });
M._malha = H.malha(M.R, { rebaixos: N });
}
M._malha.grupos.forEach(function (Q) { L(Q); });
if (a.InfPavSolido && String(M.tipoPadrao || (M.R.def && M.R.def.tipoPadrao) || "").indexOf("@") > 0) {
if (!M._pav3d) { try { M._pav3d = a.InfPavSolido.malhaDe(M.R, {}); } catch (Q) { M._pav3d = []; J._erro3d = String(Q && Q.stack || Q); } }
M._pav3d.forEach(function (Q) { L(Q, 1); });
}
var O = M.R.def && M.R.def.tipos && M.R.def.tipos[M.R.def.tipoPadrao], P = null; if (O) h(O.lado).forEach(function (Q) { if (Q.tipo === "calcada" && !P) P = Q; });
if (I && (!P || !P.material || P.material === "concreto_natural_greige")) { if (!M._juntas) M._juntas = I.juntasTransversais(M.R, { cada: 1.5, largura: 0.012 }); M._juntas.grupos.forEach(function (Q) { L(Q, 1); }); }
});
G.intersecoes.forEach(function (M) { if (M.ok && M.M) M.M.grupos.forEach(function (N) { L(N, 1); }); });
G.familias.forEach(function (M) { if (M.ok) M.grupos.forEach(function (N) { L(N, 2); }); });
} catch (M) { J._erro3d = String(M && M.stack || M); }
},
_el: function (C, D, E) {
var F = a.document, G = F.createElement(C), H;
if (D) for (H in D) { if (H === "style") G.style.cssText = D[H]; else if (H === "texto") G.textContent = D[H]; else if (H.indexOf("on") === 0) G[H] = D[H]; else G.setAttribute(H, D[H]); }
h(E).forEach(function (I) { if (I == null) return; G.appendChild(typeof I === "string" ? F.createTextNode(I) : I); });
return G;
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
abrirPainel: function (C) {
var D = a.document; if (!D) return false;
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { if (C) this._aba = C; this.render(); try { this._painel.ownerDocument.defaultView.focus(); } catch (F) {} return true; }
if (C) this._aba = C;
if (!this._painel) {
var E = this._el("div", { id: "inf-via-painel", style: "position:fixed;right:14px;top:84px;width:980px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:99999;font:12px/1.35 Arial,Helvetica,sans-serif" });
D.body.appendChild(E); this._painel = E;
}
this._posicionar(); this.render(); return true;
},
_posicionar: function () {
var C = this._painel, D = a.document; if (!C || !D) return;
var E = D.querySelector(".rv-area") || D.querySelector(".rv-centro"), F = E && E.getBoundingClientRect ? E.getBoundingClientRect() : null;
if (!F || !(F.width > 200)) { C.style.top = "190px"; return; }
var G = Math.min(980, F.width - 16);
C.style.left = Math.max(F.right - G - 8, 0) + "px"; C.style.right = "auto"; C.style.top = (F.top + 6) + "px"; C.style.width = G + "px"; C.style.maxHeight = Math.max(F.height - 14, 240) + "px";
},
_msgs: function (C, D, E) { var F = this._el.bind(this); h(D).forEach(function (G) { C.appendChild(F("div", { style: "color:" + (E || "#b00020") + ";margin:2px 0", texto: "• " + G })); }); },
_campo: function (C, D, E, F, G, H) {
var I = this._el.bind(this), J = I("input", { type: G || "text", value: D == null ? "" : String(D), style: "width:" + (F || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px" });
if (H) for (var K in H) J.setAttribute(K, H[K]);
J.onchange = function () { E(J.type === "checkbox" ? J.checked : J.value); };
if (G === "checkbox") J.checked = !!D;
return I("label", { style: "display:inline-flex;flex-direction:column;margin:0 8px 6px 0;font-size:11px;color:#374151" }, [C, J]);
},
_sel: function (C, D, E, F, G, H) {
var I = this._el.bind(this), J = I("select", { style: "padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;min-width:120px;max-width:" + (H || 220) + "px" });
if (G) for (var K in G) J.setAttribute(K, G[K]);
E.forEach(function (L) { var M = I("option", { value: L[0], texto: L[1] }); if (String(L[0]) === String(D)) M.selected = true; J.appendChild(M); });
J.onchange = function () { F(J.value); };
return I("label", { style: "display:inline-flex;flex-direction:column;margin:0 8px 6px 0;font-size:11px;color:#374151" }, [C, J]);
},
_botao: function (C, D, E, F) {
var G = this._el.bind(this), H = G("button", { type: "button", style: "padding:3px 10px;cursor:pointer;margin:0 6px 4px 0;border:1px solid #6b7280;border-radius:4px;background:" + (F || "#f3f4f6"), texto: C, onclick: D });
if (E) for (var I in E) H.setAttribute(I, E[I]);
return H;
},
_tabela: function (C, D, E) {
var F = this._el.bind(this);
return F("table", { style: "border-collapse:collapse;margin:6px 0;" + (E || "") }, [F("thead", null, [F("tr", null, C.map(function (G) { return F("th", { style: "border:1px solid #cbd5e1;padding:2px 6px;background:#eef2f7;text-align:center;font-weight:600", texto: G }); }))]),
F("tbody", null, D.map(function (G) { return F("tr", null, G.map(function (H) { return F("td", { style: "border:1px solid #e2e8f0;padding:2px 6px;text-align:right" }, [H == null ? "" : (typeof H === "object" ? H : String(H))]); })); }))]);
},
render: function () {
var C = this, D = this._painel; if (!D) return;
var E = D.scrollTop; D.innerHTML = "";
try { if (a.InfJanela) a.InfJanela.adotar(D, { tipo: "inf-via", titulo: "Vias", rolar: true, aoFechar: function () { C.fechar(); } }); } catch (I) {} var F = this._el.bind(this);
var G = F("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f3d2a;color:#fff;position:sticky;top:36px;z-index:2" });
G.appendChild(F("b", { texto: "Vias" }));
[["secao", "Seção-tipo"], ["corredor", "Corredor"], ["intersecao", "Interseção"], ["familias", "Famílias de via"]].forEach(function (I) {
G.appendChild(F("button", { type: "button", "data-aba": I[0], style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:" + (C._aba === I[0] ? "#f2b01e" : "#2c5a43") + ";color:" + (C._aba === I[0] ? "#111" : "#fff"), texto: I[1], onclick: function () { C._aba = I[0]; C.render(); } }));
});
G.appendChild(F("span", { style: "flex:1" }));
G.appendChild(F("button", { type: "button", "data-fechar": "1", style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:#374151;color:#fff", texto: "Fechar", onclick: function () { C.fechar(); } }));
D.appendChild(G);
var H = F("div", { style: "padding:10px 12px" }); D.appendChild(H);
if (this._msg) { H.appendChild(F("div", { "data-msg": "1", style: "background:#fef3c7;border:1px solid #f59e0b;padding:4px 8px;margin-bottom:6px;border-radius:4px", texto: this._msg })); }
try {
if (this._aba === "secao") this._abaSecao(H); else if (this._aba === "corredor") this._abaCorredor(H); else if (this._aba === "intersecao") this._abaInterseccao(H); else this._abaFamilias(H);
} catch (I) { H.appendChild(F("p", { style: "color:#b00020", texto: "Falha ao montar a aba: " + (I && I.message ? I.message : I) })); }
D.scrollTop = E;
},
_resumoGeral: function (C) {
var D = this.resultado(), E = this._el.bind(this); if (!D || !D.resumo) return;
var F = D.resumo;
C.appendChild(E("div", { "data-resumo-geral": "1", style: "margin:4px 0 8px;padding:5px 8px;background:#ecfdf5;border:1px solid #6ee7b7;border-radius:4px;font-weight:600",
texto: "Vias: " + l(F.comprimento, 1) + " m de corredor · corte " + l(F.corte, 1) + " m³ · aterro " + l(F.aterro, 1) + " m³ · revestimento " + l(F.revestimento, 1) + " m² · calçada " + l(F.calcada, 1) + " m² · meio-fio " + l(F.meioFioM, 1) + " m · " + F.nBocas + " boca(s) de lobo · " + F.nPvs + " PV · " + F.nRampas + " rampa(s)" }));
},
_secaoAtual: function () {
var C = this.tipos(), D = this._sec; if (!D || !C[D]) { D = Object.keys(C)[0]; this._sec = D; }
return C[D] || null;
},
_desenhoSecao: function (C) {
var D = d(), E = "http://www.w3.org/2000/svg", F = a.document; if (!D) return null;
var G = D.perfil(C, { cotaEixo: 0, iE: 0.02, iD: 0.02 }), H = G.pontos, I = G.formacao || [];
var J = 940, K = 230, L = 30, M = 20, N = 14, O = 22, P = G.offE, Q = G.offD, R = 1e9, S = -1e9;
H.forEach(function ($) { R = Math.min(R, $.y); S = Math.max(S, $.y); }); I.forEach(function ($) { R = Math.min(R, $.y); S = Math.max(S, $.y); });
var T = Math.min((J - L - M) / Math.max(Q - P, 1e-6), (K - N - O) / Math.max((S - R) * 2, 1e-6));
var U = function ($) { return L + ($ - P) * T + ((J - L - M) - (Q - P) * T) / 2; }, V = function ($) { return N + (S - $) * T * 2; };
var W = F.createElementNS(E, "svg"); W.setAttribute("width", J); W.setAttribute("height", K); W.setAttribute("viewBox", "0 0 " + J + " " + K); W.setAttribute("data-secao-svg", "1"); W.style.cssText = "background:#fafafa;border:1px solid #cbd5e1";
function X($, aa) { var ba = F.createElementNS(E, $), ca; for (ca in aa) ba.setAttribute(ca, aa[ca]); W.appendChild(ba); return ba; }
var Y = { pista: "#6b7280", ciclo: "#b45309", sarjeta: "#9ca3af", meio_fio: "#d1d5db", calcada: "#cbd5e1", canteiro: "#86a85a" };
G.trechos.forEach(function ($) {
var aa = [[$.off0, $.y0], [$.off1, $.y1], [$.off1, $.yf1], [$.off0, $.yf0]].map(function (ba) { return U(ba[0]).toFixed(1) + "," + V(ba[1]).toFixed(1); }).join(" ");
X("polygon", { points: aa, fill: Y[$.cls] || "#9ca3af", stroke: "#374151", "stroke-width": 0.6, opacity: 0.85, "data-trecho": $.cls });
});
X("polyline", { points: H.map(function ($) { return U($.off).toFixed(1) + "," + V($.y).toFixed(1); }).join(" "), fill: "none", stroke: "#111827", "stroke-width": 1.6 });
X("line", { x1: U(0), x2: U(0), y1: N, y2: K - O, stroke: "#dc2626", "stroke-dasharray": "4 3" });
var Z = X("text", { x: U(0) + 4, y: N + 8, "font-size": 10, fill: "#dc2626" }); Z.textContent = "eixo";
var _ = X("text", { x: L, y: K - 6, "font-size": 10, fill: "#4b5563" }); _.textContent = "largura total " + l(G.larguraTotal, 2) + " m (altura exagerada 2×)";
return W;
},
_abaSecao: function (C) {
var D = this, E = this._el.bind(this), F = d(), G = this._secaoAtual(); if (!F || !G) { C.appendChild(E("p", { texto: "O motor da seção-tipo não carregou." })); return; }
var H = this.tiposDasOps().map(function (T) { return T.id; }), I = H.indexOf(G.id) >= 0, J = F.biblioteca();
var K = Object.keys(this.tipos()).map(function (T) { var U = D.tipos()[T]; return [T, (U.nome || T) + (J[T] && H.indexOf(T) < 0 ? " (biblioteca)" : "")]; });
var L = E("div", { style: "display:flex;align-items:flex-end;flex-wrap:wrap" });
L.appendChild(this._sel("Seção-tipo", G.id, K, function (T) { D._sec = T; D.render(); }, { "data-sec-sel": "1" }, 340));
L.appendChild(this._botao(I ? "Duplicar" : "Copiar para editar", function () { var T = m(G); T.id = o("sec"); T.nome = (G.nome || "Seção") + " (cópia)"; if (D.gravar(F.opSecaoTipo(T))) { D._sec = T.id; } D.render(); }, { "data-sec-copiar": "1" }));
if (I) L.appendChild(this._botao("Apagar", function () { D.apagar("infSecaoTipoApagar", G.id); D._sec = null; D.render(); }, { "data-sec-apagar": "1" }, "#fee2e2"));
C.appendChild(L);
if (!I) C.appendChild(E("div", { style: "color:#92400e;margin:2px 0 6px", texto: "Esta é a seção da biblioteca (não se edita direto). Use \"Copiar para editar\": a cópia vai para o projeto e é a que o corredor usa." }));
var M = this._desenhoSecao(G); if (M) C.appendChild(M);
var N = F.validar(G);
this._msgs(C, N.avisos); this._msgs(C, N.pendencias, "#92400e");
if (!I) return;
function O(T) { var U = m(G); T(U); D.gravar(F.opSecaoTipo(U)); D.render(); }
C.appendChild(E("div", { style: "margin-top:6px" }, [
this._campo("Nome", G.nome, function (T) { O(function (U) { U.nome = T; }); }, 220, "text", { "data-sec-nome": "1" }),
this._campo("Fonte das medidas", G.fonte, function (T) { O(function (U) { U.fonte = T; }); }, 360),
this._campo("Espelhar (esquerdo = direito)", G.espelhar, function (T) { O(function (U) { U.espelhar = !!T; if (!U.espelhar && (!U.ladoE || !U.ladoE.length)) U.ladoE = m(U.lado); }); }, 20, "checkbox", { "data-sec-espelhar": "1" })]));
var P = F.normSinal ? F.normSinal(G.sinalizacao) : (G.sinalizacao || {});
C.appendChild(E("div", { style: "margin-top:6px;display:flex;align-items:flex-end;flex-wrap:wrap" }, [
this._sel("Linha central", P.central, [["tracejada", "tracejada amarela"], ["continua", "contínua amarela"], ["dupla", "dupla contínua amarela"], ["nenhuma", "sem linha central"]], function (T) { O(function (U) { U.sinalizacao = F.normSinal(U.sinalizacao); U.sinalizacao.central = T; }); }, { "data-sec-central": "1" }, 210),
this._campo("Linhas de borda brancas", P.bordas, function (T) { O(function (U) { U.sinalizacao = F.normSinal(U.sinalizacao); U.sinalizacao.bordas = !!T; }); }, 20, "checkbox", { "data-sec-bordas": "1" }),
this._campo("Desgaste da pista (trilhas de roda)", P.desgaste, function (T) { O(function (U) { U.sinalizacao = F.normSinal(U.sinalizacao); U.sinalizacao.desgaste = !!T; }); }, 20, "checkbox", { "data-sec-desgaste": "1" })]));
var Q = { faixa: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], acostamento: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], estacionamento: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], ciclovia: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]],
sarjeta: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], canteiro: [["largura", "Largura (m)"]], meio_fio: [["altura", "Altura (m)"]], calcada: [["faixaServico", "Serviço (m)"], ["faixaLivre", "Livre (m)"], ["faixaAcesso", "Acesso (m)"], ["caimento", "Caimento (%)"]] };
function R(T, U) {
var V = G[T]; C.appendChild(E("div", { style: "margin-top:6px" }, [E("b", { texto: U + " (do eixo para fora)" })]));
var W = V.map(function (Y, Z) {
var _ = h(Q[Y.tipo]).map(function (da) {
var ea = E("input", { type: "text", value: Y[da[0]] == null ? "" : Y[da[0]], title: da[1], style: "width:58px;text-align:right", "data-sec-campo": T + ":" + Z + ":" + da[0] });
ea.onchange = function () { var fa = k(ea.value, null); O(function (ga) { ga[T][Z][da[0]] = fa; }); };
return E("span", { style: "margin-right:6px;font-size:11px" }, [da[1] + " ", ea]);
});
if (Y.tipo === "calcada") {
var $ = E("select", { style: "font-size:11px", title: "Acabamento do passeio", "data-sec-acabamento": T + ":" + Z });
[["concreto_natural_greige", "concreto vassourado (com juntas)"], ["piso_permeavel", "piso intertravado"]].forEach(function (da) { var ea = E("option", { value: da[0], texto: da[1] }); if ((Y.material || "concreto_natural_greige") === da[0]) ea.selected = true; $.appendChild(ea); });
$.onchange = function () { O(function (da) { da[T][Z].material = $.value; }); }; _.unshift($);
}
if (Y.tipo === "meio_fio") {
var aa = E("select", { style: "font-size:11px", "data-sec-modelo": T + ":" + Z }); Object.keys(F.MODELOS_MEIO_FIO).forEach(function (da) { var ea = E("option", { value: da, texto: F.MODELOS_MEIO_FIO[da].rotulo }); if (Y.modelo === da) ea.selected = true; aa.appendChild(ea); });
aa.onchange = function () { var da = F.MODELOS_MEIO_FIO[aa.value]; O(function (ea) { var fa = ea[T][Z]; fa.modelo = aa.value; fa.altura = da.altura; fa.topo = da.topo; fa.base = da.base; fa.raio = da.raio; fa.embutido = da.embutido; }); };
_.unshift(aa);
var ba = E("select", { style: "font-size:11px;margin-left:4px", "data-sec-sentido": T + ":" + Z }); [["sobe", "sobe (ao passeio)"], ["desce", "desce (canteiro)"]].forEach(function (da) { var ea = E("option", { value: da[0], texto: da[1] }); if (Y.sentido === da[0]) ea.selected = true; ba.appendChild(ea); });
ba.onchange = function () { O(function (da) { da[T][Z].sentido = ba.value; }); }; _.push(ba);
}
var ca = E("span", null, [
D._botao("↑", function () { if (Z > 0) O(function (da) { var ea = da[T].splice(Z, 1)[0]; da[T].splice(Z - 1, 0, ea); }); }, { title: "Subir" }), D._botao("↓", function () { if (Z < V.length - 1) O(function (da) { var ea = da[T].splice(Z, 1)[0]; da[T].splice(Z + 1, 0, ea); }); }, { title: "Descer" }),
D._botao("×", function () { if (V.length > 1) O(function (da) { da[T].splice(Z, 1); }); }, { title: "Remover o elemento", "data-sec-remover": T + ":" + Z })]);
return [String(Z + 1), F.ROTULO[Y.tipo] || Y.tipo, E("span", { style: "text-align:left;display:inline-block" }, _), ca];
});
C.appendChild(D._tabela(["#", "Elemento", "Medidas", ""], W, "font-size:11px"));
var X = E("select", { style: "font-size:11px", "data-sec-novo": T }); Object.keys(F.ROTULO).forEach(function (Y) { X.appendChild(E("option", { value: Y, texto: F.ROTULO[Y] })); });
C.appendChild(E("div", null, [X, D._botao("+ elemento", function () { O(function (Y) { Y[T].push({ tipo: X.value }); }); }, { "data-sec-add": T })]));
}
R("lado", G.espelhar ? "Lado (direito e esquerdo iguais)" : "Lado direito"); if (!G.espelhar) R("ladoE", "Lado esquerdo");
C.appendChild(E("div", { style: "margin-top:8px" }, [E("b", { texto: "Camadas do pavimento (pista e sarjeta)" })]));
function S(T, U) {
var V = G[T].map(function (W, X) {
function Y(Z, _, $) { var aa = E("input", { type: "text", value: _, style: "width:" + $ + "px;text-align:right", "data-sec-cam": T + ":" + X + ":" + Z }); aa.onchange = function () { O(function (ba) { ba[T][X][Z] = Z === "espessura" || Z === "excesso" ? k(aa.value, 0) : aa.value; }); }; return aa; }
return [Y("nome", W.nome, 110), Y("material", W.material, 150), Y("espessura", W.espessura, 60), Y("excesso", W.excesso, 50), D._botao("×", function () { O(function (Z) { Z[T].splice(X, 1); }); }, { title: "Remover" })];
});
C.appendChild(E("div", { style: "margin-top:4px" }, [E("i", { texto: U })])); C.appendChild(D._tabela(["Camada", "Material", "Espessura (m)", "Excesso (m)", ""], V, "font-size:11px"));
C.appendChild(D._botao("+ camada", function () { O(function (W) { W[T].push({ id: "c" + (W[T].length + 1), nome: "Camada", material: "", espessura: 0.1 }); }); }, { "data-sec-addcam": T }));
}
S("camadas", "Pavimento da pista e da sarjeta (de cima para baixo)"); S("camadasCalcada", "Passeio (calçada)");
C.appendChild(E("div", { style: "margin-top:4px" }, [this._campo("Fonte do dimensionamento das camadas", G.fonteCamadas, function (T) { O(function (U) { U.fonteCamadas = T; }); }, 460)]));
},
_abaCorredor: function (C) {
var D = this, E = this._el.bind(this), F = c(), G = this.cfgCor, H = this.eixos(), I = this.tipos(), J = this.resultado();
this._resumoGeral(C);
C.appendChild(E("div", { style: "margin:4px 0" }, [E("b", { texto: "Novo corredor" })]));
if (!G.eixoId || !H.some(function (V) { return String(V.id) === String(G.eixoId); })) G.eixoId = H.length ? H[0].id : "";
var K = E("div", { style: "display:flex;flex-wrap:wrap;align-items:flex-end" });
K.appendChild(this._sel("Eixo (com greide)", G.eixoId, H.map(function (V) { return [V.id, V.nome + (V.greide ? "" : " — sem greide")]; }), function (V) { G.eixoId = V; }, { "data-cor-eixo": "1" }, 240));
K.appendChild(this._sel("Seção-tipo", G.tipoPadrao, Object.keys(I).map(function (V) { return [V, I[V].nome || V]; }), function (V) { G.tipoPadrao = V; }, { "data-cor-tipo": "1" }, 300));
K.appendChild(this._campo("Passo (m)", G.passo, function (V) { G.passo = k(V, 10); }, 50, "text", { "data-cor-passo": "1" }));
K.appendChild(this._campo("Talude até o terreno", G.talude, function (V) { G.talude = !!V; }, 20, "checkbox", { "data-cor-talude": "1" }));
K.appendChild(this._campo("Corte (H:V)", G.corteH, function (V) { G.corteH = k(V, 1); }, 50));
K.appendChild(this._campo("Aterro (H:V)", G.aterroH, function (V) { G.aterroH = k(V, 1.5); }, 50));
K.appendChild(this._campo("Fh (opcional)", G.fh, function (V) { G.fh = V; }, 50));
K.appendChild(this._botao("Criar corredor", function () {
if (!G.eixoId) { D._msg = "Crie primeiro um eixo e o greide dele (ferramenta Eixo e aba Perfil e greide)."; D.render(); return; }
var V = H.filter(function (X) { return String(X.id) === String(G.eixoId); })[0];
var W = F.opCorredor({ id: o("cor"), nome: "Via " + (V ? V.nome : ""), eixoId: G.eixoId, tipoPadrao: G.tipoPadrao, passo: G.passo, talude: { ativo: G.talude, corteH: G.corteH, aterroH: G.aterroH }, fh: k(G.fh, null) });
D._msg = ""; if (D.gravar(W)) { D._cor = W.id; if (V && !V.greide) D._msg = "O eixo ainda não tem greide: o corredor só calcula depois (aba Perfil e greide)."; } D.render();
}, { "data-cor-criar": "1" }, "#d1fae5"));
C.appendChild(K);
var L = this.corredores();
if (!L.length) { C.appendChild(E("p", { texto: "Nenhum corredor ainda." })); return; }
var M = L.filter(function (V) { return String(V.id) === String(D._cor); })[0] || L[L.length - 1]; this._cor = M.id;
var N = E("div", { style: "display:flex;align-items:flex-end;margin-top:8px" });
N.appendChild(this._sel("Corredor", M.id, L.map(function (V) { return [V.id, V.nome || V.id]; }), function (V) { D._cor = V; D.render(); }, { "data-cor-sel": "1" }, 280));
N.appendChild(this._botao("Apagar corredor", function () { D.apagar("infCorredorApagar", M.id); D._cor = null; D.render(); }, { "data-cor-apagar": "1" }, "#fee2e2"));
C.appendChild(N);
function O(V) { var W = m(M); V(W); D.gravar(F.opCorredor(W)); D.render(); }
var P = E("div", null, [
this._campo("Nome", M.nome, function (V) { O(function (W) { W.nome = V; }); }, 180),
this._sel("Seção-tipo padrão", M.tipoPadrao, Object.keys(I).map(function (V) { return [V, I[V].nome || V]; }), function (V) { O(function (W) { W.tipoPadrao = V; }); }, { "data-cor-tipo-at": "1" }, 280),
this._campo("Passo (m)", M.passo == null ? 10 : M.passo, function (V) { O(function (W) { W.passo = k(V, 10); }); }, 50),
this._campo("Talude", !M.talude || M.talude.ativo !== false, function (V) { O(function (W) { W.talude = W.talude || {}; W.talude.ativo = !!V; }); }, 20, "checkbox"),
this._campo("Corte H:V", M.talude ? M.talude.corteH : 1, function (V) { O(function (W) { W.talude = W.talude || {}; W.talude.corteH = k(V, 1); }); }, 50),
this._campo("Aterro H:V", M.talude ? M.talude.aterroH : 1.5, function (V) { O(function (W) { W.talude = W.talude || {}; W.talude.aterroH = k(V, 1.5); }); }, 50),
this._campo("Fh", M.fh == null ? "" : M.fh, function (V) { O(function (W) { W.fh = V === "" ? null : k(V, null); }); }, 50)]);
C.appendChild(P);
C.appendChild(E("div", { style: "margin-top:4px" }, [E("b", { texto: "Regiões (outra seção-tipo em um trecho; a mudança é gradual na transição, se as seções têm a mesma estrutura)" })]));
var Q = h(M.regioes).map(function (V, W) {
function X(Z, _, $) { var aa = E("input", { type: "text", value: _, style: "width:" + $ + "px;text-align:right", "data-cor-reg": Z + W }); aa.onchange = function () { O(function (ba) { ba.regioes[W][Z] = Z === "tipo" ? aa.value : k(aa.value, 0); }); }; return aa; }
var Y = E("select", { "data-cor-reg": "tipo" + W }); Object.keys(I).forEach(function (Z) { var _ = E("option", { value: Z, texto: I[Z].nome || Z }); if (V.tipo === Z) _.selected = true; Y.appendChild(_); }); Y.onchange = function () { O(function (Z) { Z.regioes[W].tipo = Y.value; }); };
return [String(W + 1), X("s0", V.s0, 70), X("s1", V.s1, 70), Y, X("transicao", V.transicao, 60), D._botao("×", function () { O(function (Z) { Z.regioes.splice(W, 1); }); }, { title: "Remover a região" })];
});
C.appendChild(this._tabela(["#", "De (m)", "Até (m)", "Seção-tipo", "Transição (m)", ""], Q, "font-size:11px"));
C.appendChild(this._botao("+ região", function () { var V = J && J.corredores.filter(function (X) { return X.id === M.id; })[0], W = V && V.ok ? V.R.estacoes[V.R.estacoes.length - 1].s : 100; O(function (X) { X.regioes = X.regioes || []; X.regioes.push({ s0: 0, s1: Math.round(W / 2), tipo: M.tipoPadrao, transicao: 0 }); }); }, { "data-cor-addreg": "1" }));
var R = J && J.corredores.filter(function (V) { return V.id === M.id; })[0];
if (!R) { this._msgs(C, (J ? J.avisos : []).filter(function (V) { return V.indexOf(M.nome || M.id) >= 0; })); return; }
if (!R.ok) { this._msgs(C, [R.motivo || "O corredor não calculou."]); return; }
var S = R.R, T = S.totais;
C.appendChild(E("div", { "data-cor-resultado": "1", style: "margin:8px 0 2px;font-weight:600", texto: "Resultados: comprimento " + l(T.comprimento, 2) + " m · corte " + l(S.volCorte, 2) + " m³ (plataforma " + l(T.corteP, 2) + " + talude " + l(T.corteT, 2) + ") · aterro " + l(S.volAterro, 2) + " m³ (plataforma " + l(T.aterroP, 2) + " + talude " + l(T.aterroT, 2) + ")" }));
C.appendChild(this._tabela(["Quantidade", "Valor", "Un."], [["Revestimento da pista", l(T.revestimento, 2), "m²"], ["Sarjeta (área)", l(T.sarjeta, 2), "m²"], ["Calçada", l(T.calcada, 2), "m²"], ["Canteiro", l(T.canteiro, 2), "m²"], ["Ciclovia", l(T.ciclo, 2), "m²"], ["Talude (superfície)", l(T.taludeArea, 2), "m²"], ["Meio-fio", l(T.meioFioM, 2), "m"], ["Sarjeta (comprimento)", l(T.sarjetaM, 2), "m"], ["Concreto do meio-fio", l(T.concretoMeioFio, 3), "m³"]]));
var U = Object.keys(T.camadas || {}).map(function (V) { var W = T.camadas[V]; return [W.nome, W.material, l(W.espessura, 3), l(W.volume, 2)]; }).concat(Object.keys(T.camadasCalcada || {}).map(function (V) { var W = T.camadasCalcada[V]; return [W.nome + " (passeio)", W.material, l(W.espessura, 3), l(W.volume, 2)]; }));
if (U.length) C.appendChild(this._tabela(["Camada", "Material", "Espessura (m)", "Volume (m³)"], U));
this._msgs(C, S.avisos); this._msgs(C, S.pendencias, "#92400e");
},
_abaInterseccao: function (C) {
var D = this, E = this._el.bind(this), F = c(), G = this.cfgInt, H = this.corredores(), I = this.resultado();
this._resumoGeral(C);
C.appendChild(E("div", { style: "margin:4px 0" }, [E("b", { texto: "Nova interseção (os dois eixos têm de se cruzar)" })]));
var J = H.map(function (N) { return String(N.id); });
if (J.indexOf(String(G.a)) < 0) G.a = J[0] || ""; if (J.indexOf(String(G.b)) < 0 || String(G.b) === String(G.a)) G.b = J.filter(function (N) { return N !== String(G.a); })[0] || "";
var K = H.map(function (N) { return [N.id, N.nome || N.id]; });
var L = E("div", { style: "display:flex;flex-wrap:wrap;align-items:flex-end" });
L.appendChild(this._sel("Tipo", G.tipo, [["T", "T (a secundária termina na principal)"], ["cruz", "Cruz (a secundária atravessa)"]], function (N) { G.tipo = N; }, { "data-int-tipo": "1" }, 260));
L.appendChild(this._sel("Via principal", G.a, K, function (N) { G.a = N; }, { "data-int-a": "1" }, 220));
L.appendChild(this._sel("Via secundária", G.b, K, function (N) { G.b = N; }, { "data-int-b": "1" }, 220));
L.appendChild(this._campo("Raio de esquina (m; vazio = valor inicial 6,00, pendente)", G.raio, function (N) { G.raio = N; }, 70, "text", { "data-int-raio": "1" }));
L.appendChild(this._sel("Lado (T)", G.lado, [["", "automático"], ["1", "direito da principal"], ["-1", "esquerdo da principal"]], function (N) { G.lado = N; }, { "data-int-lado": "1" }, 160));
L.appendChild(this._botao("Criar interseção", function () {
var N = F.opIntersecao({ id: o("int"), tipo: G.tipo, corredorA: G.a, corredorB: G.b, raio: k(G.raio, null), lado: G.lado === "" ? null : Number(G.lado) });
if (!N) { D._msg = "Escolha duas vias diferentes (crie os corredores antes)."; D.render(); return; }
D._msg = ""; if (D.gravar(N)) D._int = N.id; D.render();
}, { "data-int-criar": "1" }, "#d1fae5"));
C.appendChild(L);
var M = F.dasOps(this._ops()).intersecoes;
if (!M.length) { C.appendChild(E("p", { texto: "Nenhuma interseção ainda." })); return; }
M.forEach(function (N) {
var O = I && I.intersecoes.filter(function (T) { return T.id === N.id; })[0], P = function (T) { var U = H.filter(function (V) { return String(V.id) === String(T); })[0]; return U ? (U.nome || U.id) : T + " (apagado)"; };
var Q = E("div", { "data-int-item": N.id, style: "border:1px solid #d1d5db;border-radius:4px;padding:6px 8px;margin:6px 0" });
Q.appendChild(E("b", { texto: (N.tipo === "T" ? "T" : "Cruz") + ": " + P(N.corredorA) + " × " + P(N.corredorB) + ", raio " + (N.raio != null ? l(N.raio, 2) + " m" : "6,00 m (valor inicial)") + " " }));
Q.appendChild(D._botao("Apagar", function () { D.apagar("infIntersecaoApagar", N.id); D.render(); }, { "data-int-apagar": N.id }, "#fee2e2"));
if (!O || !O.ok) { D._msgs(Q, [O ? (O.motivo || "não montada") : "sem resultado"]); }
else {
var R = O.M.quant, S = O.plano;
Q.appendChild(E("div", { "data-int-resultado": N.id, texto: "Cruzamento na estaca " + l(S.ponto.s1, 2) + " da principal e " + l(S.ponto.s2, 2) + " da secundária; ângulo " + l(S.angulo * 180 / Math.PI, 1) + "°. Janela na principal: " + S.principal.aberturas.map(function (T) { return l(T.s0, 2) + " a " + l(T.s1, 2) + " m"; }).join("; ") + "." }));
Q.appendChild(D._tabela(["Esquina", "Valor", "Un."], [["Pavimento acrescentado (arredondamento)", l(O.M.lados.reduce(function (T, U) { return T + (U.areaPavimento || 0); }, 0), 2), "m²"], ["Meio-fio em volta das esquinas", l(R.meioFioM, 2), "m"], ["Sarjeta", l(R.sarjetaM, 2), "m"], ["Passeio de canto", l(R.calcadaM2, 2), "m²"], ["Rampas de acessibilidade", String(R.nRampas), "un"], ["Piso tátil (alerta)", l(R.pisoTatilM2, 2), "m²"]]));
}
D._msgs(Q, O ? O.avisos : []); D._msgs(Q, O ? O.pendencias : [], "#92400e");
C.appendChild(Q);
});
},
_abaFamilias: function (C) {
var D = this, E = this._el.bind(this), F = c(), G = this.cfgFam, H = this.corredores(), I = this.resultado();
this._resumoGeral(C);
C.appendChild(E("div", { style: "margin:4px 0" }, [E("b", { texto: "Colocar uma família na via (por estaca e lado)" })]));
var J = H.map(function (O) { return String(O.id); }); if (J.indexOf(String(G.corredor)) < 0) G.corredor = J[0] || "";
var K = E("div", { style: "display:flex;flex-wrap:wrap;align-items:flex-end" });
K.appendChild(this._sel("Família", G.familia, [["boca_lobo", "Boca de lobo"], ["pv", "Poço de visita"], ["rampa", "Rampa de acessibilidade"]], function (O) { G.familia = O; D.render(); }, { "data-fam-tipo": "1" }, 200));
K.appendChild(this._sel("Corredor", G.corredor, H.map(function (O) { return [O.id, O.nome || O.id]; }), function (O) { G.corredor = O; }, { "data-fam-corredor": "1" }, 220));
K.appendChild(this._campo("Estaca (m)", G.s, function (O) { G.s = O; }, 70, "text", { "data-fam-s": "1" }));
K.appendChild(this._sel("Lado", String(G.lado), [["1", "direito"], ["-1", "esquerdo"]], function (O) { G.lado = Number(O); }, { "data-fam-lado": "1" }, 110));
if (G.familia === "boca_lobo") { K.appendChild(this._sel("Tipo", G.tipoBL, [["BLS", "Simples (guia-chapéu)"], ["BLG", "Com grelha"]], function (O) { G.tipoBL = O; }, { "data-fam-bl": "1" }, 170)); K.appendChild(this._campo("Profundidade da caixa (m)", G.h, function (O) { G.h = k(O, 1); }, 60, "text", { "data-fam-h": "1" })); }
if (G.familia === "pv") K.appendChild(this._sel("Diâmetro (cm)", String(G.D), [["40", "40"], ["60", "60"], ["80", "80"], ["100", "100"], ["120", "120"], ["150", "150"]], function (O) { G.D = Number(O); }, { "data-fam-d": "1" }, 90));
if (G.familia === "rampa") K.appendChild(this._campo("Largura da rampa (m)", G.largura, function (O) { G.largura = k(O, 1.5); }, 60, "text", { "data-fam-larg": "1" }));
K.appendChild(this._botao("Colocar", function () {
var O = F.opFamiliaVia({ id: o("fam"), familia: G.familia, corredorId: G.corredor, s: k(G.s, NaN), lado: G.lado, h: G.h, tipoBL: G.tipoBL, D: G.D, largura: G.largura });
if (!O) { D._msg = "Informe o corredor e a estaca (m)."; D.render(); return; }
D._msg = ""; D.gravar(O); D.render();
}, { "data-fam-colocar": "1" }, "#d1fae5"));
C.appendChild(K);
var L = F.dasOps(this._ops()).familias;
if (!L.length) { C.appendChild(E("p", { texto: "Nenhuma família colocada ainda." })); return; }
var M = L.map(function (O) {
var P = I && I.familias.filter(function (T) { return T.id === O.id; })[0], Q = H.filter(function (T) { return String(T.id) === String(O.corredorId); })[0], R = P && P.medidas;
var S = !P ? "sem resultado" : (!P.ok ? (P.motivo || "não colocada") : (O.familia === "boca_lobo" ? "abertura " + l(R.abertura, 2) + " m, profundidade " + l(O.h, 2) + " m" : (O.familia === "pv" ? "Ø " + l(R.D, 0) + " cm, caixa H " + l(R.H, 2) + " m" : "rampa " + l(R.largura, 2) + " × " + l(R.comprimento, 2) + " m, i " + l(R.inclinacao * 100, 2) + " %, piso tátil " + l(R.alerta ? R.alerta.area : 0, 2) + " m²")));
return [c().FAMILIAS[O.familia], Q ? (Q.nome || Q.id) : O.corredorId + " (apagado)", l(O.s, 2), O.lado > 0 ? "direito" : "esquerdo", S, D._botao("×", function () { D.apagar("infFamiliaViaApagar", O.id); D.render(); }, { title: "Remover", "data-fam-apagar": O.id })];
});
C.appendChild(this._tabela(["Família", "Corredor", "Estaca (m)", "Lado", "Medidas", ""], M, "font-size:11px"));
this._msgs(C, I ? I.familias.filter(function (O) { return !O.ok; }).map(function (O) { return O.motivo; }) : []);
var N = []; if (I) I.familias.forEach(function (O) { h(O.pendencias).forEach(function (P) { if (N.indexOf(P) < 0) N.push(P); }); }); this._msgs(C, N, "#92400e");
}
};
a.InfViaUI = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
