/*RA:52eaf5332314092aabc24a013838bf74:86d70641c4cfcbdbba1ca98a7641098a*/
(function (a) {
"use strict";
var b = "hid-ponto-saida", c = "orcapro:hidkit:preparo:";
var d = null, e = null, f = null, g = null, h = {}, i = null;
function j(J) { return Array.isArray(J) ? J : []; }
function k(J, K) { J = Number(J); return isFinite(J) ? J : K; }
function l(J) { return String(J == null ? "" : J).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m() { return a.HidKitUI; }
function n(J, K) { var L = k(J.x, 0) - k(K.x, 0), M = k(J.z, 0) - k(K.z, 0); return Math.sqrt(L * L + M * M); }
function o() {
var J; try { J = c + m().chaveSufixo(); } catch (K) { J = c; }
if (J === g) return h; g = J; h = {};
try { h = JSON.parse(a.localStorage.getItem(J) || "{}") || {}; } catch (K) { h = {}; }
return h;
}
function p() { try { a.localStorage.setItem(g, JSON.stringify(h)); } catch (J) {} }
function q(J, K, L, M) {
var N = a.HidKit, O = J.instalacoes || {}, P = j(J.familias), Q = {}, R = { saida: null, gordura: null, dagua: null, tq: [], banheiros: [] };
var S = k(((a.HidAmbiente || {}).GEO_AMB || {}).raioAmbiente, 6), T = Infinity;
j(J.ambientes).forEach(function (X) { var Y = k(X.y != null ? X.y : X.calc && X.calc.y, NaN); if (isFinite(Y)) T = Math.min(T, Y); });
P.forEach(function (X) {
var Y = N && N.tipoDaFamilia ? N.tipoDaFamilia(X.famId, X.tipoId) : null; if (!Y) return; T = Math.min(T, k(X.y, 0));
if (/^(pia|bancada)_cozinha/.test(Y)) R.temPia = true; R.temAp = true;
var Z = null; try { Z = N._int.ambienteDe(J, X); } catch (aa) { Z = null; }
var _ = Z ? String(Z.id) : "f" + X.id, $ = Q[_] = Q[_] || { id: _, nome: Z && Z.nome || "banheiro", y: k(X.y, 0), x: 0, z: 0, n: 0, tipos: {}, fams: [] };
$.x += k(X.x, 0); $.z += k(X.z, 0); $.n++; $.tipos[Y] = 1; $.fams.push(String(X.id));
if (/^bacia/.test(Y)) $.bacia = { x: k(X.x, 0), z: k(X.z, 0) };
});
var U = j(O.pecas).some(function (X) { return X.peca === "caixa_inspecao"; }) || P.some(function (X) { return /caixa-inspecao/.test(String(X.famId)); });
R.saida = j(J.hidRedes).some(function (X) { return !/^rede-auto/.test(String(X.id)); }) ? "linha" : U && !j(J.hidRedes).length ? "caixa" : L.saidaPonto ? "marcada" : null;
R.gordura = P.some(function (X) { return /^hid-caixa-gordura/.test(String(X.famId)); });
R.dagua = P.some(function (X) { return /^(ra-caixa-dagua|hid-caixa-dagua|hid-reservatorio-tanque)$/.test(String(X.famId)); });
Object.keys(Q).forEach(function (X) {
var Y = Q[X]; Y.x /= Y.n; Y.z /= Y.n; if (M && !Y.fams.some(function (_) { return M[_]; })) return;
if (Object.keys(Y.tipos).some(function (_) { return /^chuveiro/.test(_); })) R.banheiros.push(Y);
if (!Y.bacia || Y.y - T < 1.5) return;
var Z = j(O.trechos).some(function (_) { return _.sistema === "esgoto" && n(_.p1, _.p2) < 0.02 && n(_.p1, Y.bacia) <= S && Math.min(_.p1.y, _.p2.y) < Y.y - 0.5 && Math.max(_.p1.y, _.p2.y) > Y.y - 0.3 && !/-tq$/.test(String(_.id)); });
Y.marcado = j(L.tqPontos).some(function (_) { return Math.abs(k(_.y, Y.y) - Y.y) < 1.5 && String(_.amb) === Y.id; });
if (!Z) R.tq.push(Y);
});
var V = {}; R.tq.forEach(function (X) { V[X.nome] = (V[X.nome] || 0) + 1; }); var W = {}; R.tq.forEach(function (X) { var Y = X.nome; if (V[Y] > 1) { W[Y] = (W[Y] || 0) + 1; X.nome = Y + " " + W[Y]; } });
return R;
}
function r(J, K) { return J.temAp && (!J.saida || J.tq.some(function (L) { return !L.marcado; }) || (J.banheiros.length && !K.raloBanheiro)); }
function s(J) { if (a.BimSubFerr) a.BimSubFerr.status(J); }
function t() {
if (!d) return "";
return d.tipo === "saida" ? "Clique onde fica a ÚLTIMA caixa de inspeção, do lado de fora, perto da rua. Esc cancela." : "Clique por onde o esgoto de " + d.nome + " desce: o canto atrás do vaso é o melhor lugar. Esc cancela.";
}
function u(J) {
if (!d) return false; var K = o(), L = null;
if (d.tipo === "saida") {
var M = m()._ctx(), N = a.HidImplantacao; try { L = M && N ? N.dentro(M.estado, J, { parametros: {} }) : null; } catch (O) { L = null; }
if (L && L.dentro) { s("Esse ponto fica dentro da casa. A última caixa fica do lado de fora: clique de novo."); return false; }
K.saidaPonto = { x: J.x, z: J.z };
} else {
if (d.bacia && n(d.bacia, J) > 4) { s("Esse ponto está longe de " + d.nome + ". Clique mais perto do vaso."); return false; }
K.tqPontos = j(K.tqPontos).filter(function (O) { return String(O.amb) !== d.id; }).concat([{ amb: d.id, x: J.x, y: d.y, z: J.z }]);
}
p(); d = null; return true;
}
var v = {
rotulo: "Marcar ponto de saída", dica: t,
clique: function (J, K, L) {
var M = K && K.point ? { x: K.point.x, z: K.point.z } : L ? { x: L.x, z: L.z } : null; if (!M) return;
if (u(M)) { try { a.BIM.editarArmar(null); } catch (N) {} D(); s("Ponto marcado."); }
},
previaPlanta: function (J) { if (!J || !d) return []; var K = d.tipo === "saida" ? 0.3 : 0.075, L = []; for (var M = 0; M < 24; M++) L.push({ x: J.x + K * Math.cos(M * Math.PI / 12), z: J.z + K * Math.sin(M * Math.PI / 12) }); return [{ pts: L, cls: "prov", fechar: true }]; },
aoSub: function (J) { if (J !== b && d && !w) { d = null; D(); } }
}, w = false;
function x(J, K, L, M) {
return '<li class="' + (L ? "ok" : "") + '"><div><b>' + l(J) + "</b><span>" + l(K) + '</span></div><div class="hp-b">' + M + "</div></li>";
}
function y(J, K, L) { return '<button type="button" class="btn sm" data-hp="' + J + '"' + (L != null ? ' data-v="' + l(L) + '"' : "") + ">" + l(K) + "</button>"; }
function z(J, K) {
var L = '<div class="hp-cab"><b>Antes de traçar</b><button type="button" data-hp="fechar" title="Cancelar" aria-label="Fechar">×</button></div>' +
"<p>Marque por onde o esgoto sai e o traçado vai direto até lá, em menos tempo. O que você não marcar o sistema escolhe.</p><ul>";
if (J.saida === "linha" || J.saida === "caixa") L += x("Última caixa de inspeção", J.saida === "linha" ? "Já existe: a linha da rede que você desenhou." : "Já existe no modelo.", true, "");
else L += x("Última caixa de inspeção", J.saida ? "Marcada. A rede termina nela." : "É a saída para a rua, do lado de fora da casa.", !!J.saida, y("saida", J.saida ? "Mudar" : "Marcar") + (J.saida ? y("tirar-saida", "Automático") : ""));
J.tq.forEach(function (N) { L += x("Tubo de queda: " + N.nome, N.marcado ? "Marcado. O esgoto desce por ele." : "Por onde o esgoto desce para o térreo.", N.marcado, y("tq", N.marcado ? "Mudar" : "Marcar", N.id) + (N.marcado ? y("tirar-tq", "Automático", N.id) : "")); });
if (J.temPia) L += x("Caixa de gordura", J.gordura ? "Já existe no modelo." : "Do lado de fora, perto da pia da cozinha.", J.gordura, J.gordura ? "" : y("gordura", "Colocar"));
L += x("Caixa d'água", J.dagua ? "Já existe no modelo." : "No alto, sobre laje ou base.", J.dagua, J.dagua ? "" : y("dagua", "Colocar")) + "</ul>";
if (J.banheiros.length) {
var M = K.raloBanheiro === "um";
L += '<fieldset><legend>Ralo do banheiro</legend><label><input type="radio" name="hp-ralo" value="dois"' + (M ? "" : " checked") + "> <span>Dois: ralo no box e caixa sifonada na área seca</span></label>" +
'<label><input type="radio" name="hp-ralo" value="um"' + (M ? " checked" : "") + "> <span>Um só: caixa sifonada dentro do box, recebe o chuveiro e o lavatório</span></label>" +
(M ? '<label class="hp-cx">Modelo da caixa <select class="inp" data-hp-caixa><option value="100x100x50">100 × 100 × 50 mm</option><option value="150x185x75"' + (K.caixaBanheiro === "150x185x75" ? " selected" : "") + ">150 × 185 × 75 mm</option></select></label>" : "") + "</fieldset>";
}
return L + '<div class="hp-bt"><button type="button" class="btn sm" data-hp="fechar">Cancelar</button><button type="button" class="btn sm primary" data-hp="tracar">' + (e ? "Traçar agora" : "Pronto") + "</button></div>";
}
var A = "#hid-preparar{position:fixed;right:16px;top:120px;z-index:100000;width:min(380px,calc(100vw - 32px));max-height:72vh;overflow:auto;background:var(--surface,#fff);color:var(--texto,#1a1a1a);border:1px solid var(--border,#c3d0df);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.22);padding:10px 14px 0;font-size:13px;line-height:1.45}" +
"#hid-preparar .hp-cab{display:flex;justify-content:space-between;align-items:center;font-size:14px}#hid-preparar .hp-cab button{background:transparent;border:0;font-size:20px;line-height:1;cursor:pointer;color:inherit;padding:4px 8px}#hid-preparar p{margin:4px 0 8px}" +
"#hid-preparar ul{list-style:none;margin:0;padding:0}#hid-preparar li{display:flex;gap:10px;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid var(--border,#d9e2ec)}#hid-preparar li span{display:block;font-size:12px}" +
"#hid-preparar li.ok b:after{content:' \\2713';color:var(--ok,#1f7a3a)}#hid-preparar .hp-b{display:flex;gap:6px;flex:none}#hid-preparar fieldset{border:0;border-top:1px solid var(--border,#d9e2ec);margin:0;padding:8px 0}#hid-preparar legend{font-weight:600;padding:0;float:left;width:100%;margin-bottom:4px}" +
"#hid-preparar label{display:flex;gap:8px;align-items:flex-start;padding:3px 0;clear:both}#hid-preparar .hp-cx{align-items:center;padding-left:24px}#hid-preparar .hp-bt{position:sticky;bottom:0;display:flex;gap:8px;justify-content:flex-end;margin:0 -14px;padding:10px 14px;background:var(--surface,#fff);border-top:1px solid var(--border,#d9e2ec)}";
function B(J, K) {
var L = []; if (K.saidaPonto && J.saida === "marcada") L.push({ x: K.saidaPonto.x, y: 0, z: K.saidaPonto.z, t: "Última caixa", ok: true });
J.tq.forEach(function (M) { var N = j(K.tqPontos).filter(function (O) { return String(O.amb) === M.id; })[0]; L.push(M.marcado && N ? { x: N.x, y: M.y, z: N.z, t: "Tubo de queda: " + M.nome, ok: true } : { x: M.x, y: M.y, z: M.z, t: M.nome + ": falta marcar", ok: false }); });
return L;
}
function C() { var J = a.document, K = J && J.getElementById("hid-preparar"); if (a.BimMarcas) a.BimMarcas.esconder("hid-preparar"); if (K) K.parentNode.removeChild(K); if (i) { clearInterval(i); i = null; } if (d) { d = null; try { a.BIM.editarArmar(null); } catch (L) {} } e = null; }
function D() {
var J = a.document, K = J && J.getElementById("hid-preparar"), L = m()._ctx(); if (!K || !L) return;
f = q(L.estado, L.avaliarFam, o(), K._fams); K._n = L.ops.length; K.innerHTML = z(f, o()); if (a.BimMarcas) a.BimMarcas.pintar();
}
function E(J) {
d = J; try { if (J.fams && a.BIM.enquadrarUids) a.BIM.enquadrarUids(J.fams.map(function (M) { return "edit:" + M; })); } catch (M) {}
var K = a.BimSubFerr, L = false; if (!K) { d = null; return; } if (!K.tem(b)) K.registrar(b, v);
w = true; try { L = K.atual() === b || K.armar(b); } finally { w = false; }
if (!L) { d = null; s("Abra a planta ou o 3D para marcar o ponto."); return; } s(t());
}
function F(J) {
var K = J.target && J.target.closest ? J.target.closest("[data-hp]") : null; if (!K) return;
var L = K.getAttribute("data-hp"), M = K.getAttribute("data-v"), N = o(), O = M == null ? null : j(f && f.tq).filter(function (R) { return R.id === M; })[0];
if (L === "fechar") { C(); s("Traçado não iniciado."); }
else if (L === "saida") E({ tipo: "saida" });
else if (L === "tq" && O) E({ tipo: "tq", id: O.id, nome: O.nome, y: O.y, bacia: O.bacia, fams: O.fams });
else if (L === "tirar-saida") { delete N.saidaPonto; p(); D(); }
else if (L === "tirar-tq") { N.tqPontos = j(N.tqPontos).filter(function (R) { return String(R.amb) !== M; }); p(); D(); }
else if (L === "gordura" || L === "dagua") {
var P = false; try { P = a.BIM.editarArmarFamilia(L === "gordura" ? "hid-caixa-gordura" : "hid-caixa-dagua", L === "gordura" ? "t-tigre-100019323-2771-ficha" : "t-fortlev-0-201-000-7-1714"); } catch (R) { P = false; }
s(P ? (L === "gordura" ? "Clique onde fica a caixa de gordura, do lado de fora." : "Clique onde fica a caixa d'água. O volume e a altura você muda nas Propriedades.") : "Não consegui abrir a ferramenta. Coloque a peça pela biblioteca.");
} else if (L === "tracar") { var Q = e; if (f && f.banheiros.length && !N.raloBanheiro) N.raloBanheiro = "dois"; N.visto = 1; p(); C(); if (Q) { Q.preparado = true; m().tracarAuto(Q); } }
}
function G(J, K) {
var L = a.document, M = m()._ctx(), N = null; if (!L || !L.body || !M) return false;
C(); e = J || null;
j(K).forEach(function (Q) { N = N || {}; N[String(Q).replace(/^edit:/, "")] = 1; });
if (!L.getElementById("hid-preparar-css")) { var O = L.createElement("style"); O.id = "hid-preparar-css"; O.textContent = A; L.head.appendChild(O); }
var P = L.createElement("div"); P.id = "hid-preparar"; P.setAttribute("role", "dialog"); P.setAttribute("aria-label", "Antes de traçar"); P._fams = N; L.body.appendChild(P);
P.addEventListener("click", F);
P.addEventListener("change", function (Q) { var R = Q.target, S = o(); if (R.name === "hp-ralo") S.raloBanheiro = R.value; else if (R.hasAttribute("data-hp-caixa")) S.caixaBanheiro = R.value; else return; p(); D(); });
D(); if (a.BimMarcas) a.BimMarcas.mostrar("hid-preparar", function () { return f ? B(f, o()) : []; }); i = setInterval(function () { var Q = m()._ctx(); if (Q && Q.ops.length !== P._n) D(); }, 700);
return true;
}
function H(J, K) {
if (I.desligado) return false; var L = m()._ctx(), M = o(), N = null, O; if (!L) return false;
j(K).forEach(function (P) { var Q = String(P).replace(/^edit:/, ""); if (j(L.estado.familias).some(function (R) { return String(R.id) === Q; })) { N = N || {}; N[Q] = 1; } });
O = q(L.estado, L.avaliarFam, M, N); if (!r(O, M)) return false;
if (M.visto && !O.tq.some(function (P) { return !P.marcado && j(M.tqVistos).indexOf(P.id) < 0; })) return false;
M.tqVistos = j(M.tqVistos).concat(O.tq.map(function (P) { return P.id; })); p();
return G(J, N ? Object.keys(N) : null);
}
var I = { SUB: b, desligado: false, situacao: q, falta: r, perguntar: H, abrir: G, fechar: C, marcar: function (J, K) { d = J; return u(K); }, ler: o, _html: z, _pontos: B };
a.HidPreparar = I;
if (a.HidKitUI) { try { Object.defineProperty(a.HidKitUI, "preparo", { enumerable: true, configurable: true, get: o, set: function (J) { h = J || {}; } }); } catch (J) {} }
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
