/*RA:ddc62e49174657731bf1804c0b6a1c97:fc9b06d61be47ceb2da5d02fb5b89389*/
(function (a) {
"use strict";
function b() { return a.FolhaFormas; }
function c() { return a.FolhaDesenho; }
function d(M) { return M == null ? "" : String(M); }
function e(M) { return Array.isArray(M) ? M : []; }
function f(M, N) { var O = Number(M); return isFinite(O) && M !== null && M !== "" ? O : N; }
function g(M, N, O) { return Math.max(N, Math.min(O, M)); }
function h(M) { return Math.round(M * 1000) / 1000; }
function i(M) { return JSON.parse(JSON.stringify(M)); }
var j = [
["rg", "Registro de gaveta (RG)"], ["rp", "Registro de pressão (RP)"], ["registro", "Registro de esfera / retenção"], ["hm", "Hidrômetro"],
["ponto", "Ponto de utilização"], ["te", "Tê (na planta)"], ["joelho", "Joelho (na planta)"], ["caixa", "Caixa"],
["cx:joelho_90", "Conexão: joelho 90°"], ["cx:joelho_45", "Conexão: joelho 45°"], ["cx:curva_90", "Conexão: curva 90°"], ["cx:te", "Conexão: tê"], ["cx:juncao", "Conexão: junção"], ["cx:luva", "Conexão: luva"], ["cx:reducao", "Conexão: redução"], ["cx:cap", "Conexão: cap"],
["linhaAF", "Linha de água fria"], ["linhaVE", "Linha de ventilação"], ["linhaAQ", "Linha de água quente"], ["linhaES", "Linha de esgoto (seta = sentido)"], ["linhaAP", "Linha de água pluvial"], ["linhaGAS", "Linha de gás"], ["linhaIN", "Linha de incêndio"],
["hidrante", "Hidrante"], ["extintor", "Extintor"], ["chuveiro", "Chuveiro automático"]
];
var k = [
["cs", "Caixa sifonada / ralo (corte)"], ["cit", "Caixa de inspeção Tigre DN 100"], ["ci", "Caixa de inspeção (corte)"], ["cg", "Caixa de gordura (corte)"],
["bar", "Barrilete (esquema)"], ["res", "Reservatório (corte)"], ["kit", "Kit da bacia com válvula"], ["hm", "Hidrômetro e abrigo (do modelo)"]
];
function l(M) {
var N = d(M).trim().toLowerCase();
if (!N || N === "none" || N === "transparent") return "";
if (N === "black") return "#000000"; if (N === "white") return "#ffffff";
var O = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(N); if (O) return "#" + O[1] + O[1] + O[2] + O[2] + O[3] + O[3];
return /^#[0-9a-f]{6}$/.test(N) ? N : "#000000";
}
function m(M) { if (!M) return false; return (0.299 * parseInt(M.slice(1, 3), 16) + 0.587 * parseInt(M.slice(3, 5), 16) + 0.114 * parseInt(M.slice(5, 7), 16)) > 190; }
function n(M) { return d(M).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&#(\d+);/g, function (N, O) { return String.fromCharCode(+O); }).replace(/&amp;/g, "&"); }
function o(M) { var N = {}, O = /([a-zA-Z][a-zA-Z0-9-]*)="([^"]*)"/g, P; while ((P = O.exec(M))) N[P[1]] = P[2]; return N; }
function p(M) {
var N = [], O = /<(line|polygon|polyline|rect|circle|text|path)\b([^>]*?)(\/?)>([^<]*)/g, P;
while ((P = O.exec(d(M)))) {
var Q = P[1], R = o(P[2]), S = l(R.stroke), T = l(R.fill), U = f(R["stroke-width"], 0.18), V = null;
function estilo(ga) { if (S) { ga.cor = S; ga.esp = h(U); if (R["stroke-dasharray"]) ga.dash = d(R["stroke-dasharray"]).slice(0, 24); } else ga.semTraco = true; return ga; }
function cheio(ga) { if (T) { ga.preench = T; if (m(T)) ga.semDxf = true; } return ga; }
if (Q === "line" && S) V = estilo({ t: "linha", p: [h(+R.x1), h(+R.y1), h(+R.x2), h(+R.y2)] });
else if (Q === "polygon" || Q === "polyline") {
var W = d(R.points).trim().split(/\s+/).map(function (ga) { var ha = ga.split(","); return [h(+ha[0]), h(+ha[1])]; }).filter(function (ga) { return isFinite(ga[0]) && isFinite(ga[1]); });
if (W.length > 1 && (S || T)) V = cheio(estilo({ t: "poli", pts: W, fechada: Q === "polygon" }));
} else if (Q === "rect" && (S || T)) {
var X = f(R.x, 0), Y = f(R.y, 0), Z = f(R.width, 0), _ = f(R.height, 0);
V = cheio(estilo({ t: "poli", pts: [[h(X), h(Y)], [h(X + Z), h(Y)], [h(X + Z), h(Y + _)], [h(X), h(Y + _)]], fechada: true }));
} else if (Q === "circle" && (S || T)) V = cheio(estilo({ t: "circulo", x: h(+R.cx), y: h(+R.cy), r: h(+R.r) }));
else if (Q === "path" && S) {
var $ = d(R.d).match(/-?\d+(\.\d+)?/g);
if ($ && $.length === 6) { var aa = [], ba; for (ba = 0; ba <= 12; ba++) { var ca = ba / 12, da = 1 - ca; aa.push([h(da * da * +$[0] + 2 * da * ca * +$[2] + ca * ca * +$[4]), h(da * da * +$[1] + 2 * da * ca * +$[3] + ca * ca * +$[5])]); } V = estilo({ t: "poli", pts: aa, fechada: false }); }
} else if (Q === "text") {
var ea = n(P[4]); if (!ea.trim()) continue;
V = { t: "texto", x: h(+R.x), y: h(+R.y), h: h(f(R["font-size"], 2.5)), s: ea, ancora: R["text-anchor"] || "start", cor: T || "#000000" };
if (R["font-weight"] === "bold" || +R["font-weight"] >= 600) V.negrito = true;
var fa = /rotate\(\s*(-?[\d.]+)/.exec(d(R.transform)); if (fa) V.ang = h(-(+fa[1]));
}
if (V) N.push(V);
}
return N;
}
function q(M) { var N = a.SvgPdf; return N && N.largura ? N.largura(M.s, M.h, !!M.negrito) : M.s.length * M.h * 0.52; }
function r(M) {
var N = Infinity, O = Infinity, P = -Infinity, Q = -Infinity;
function R(S, T) { if (S < N) N = S; if (T < O) O = T; if (S > P) P = S; if (T > Q) Q = T; }
M.forEach(function (S) {
if (S.t === "linha") { R(S.p[0], S.p[1]); R(S.p[2], S.p[3]); }
else if (S.t === "poli") S.pts.forEach(function (V) { R(V[0], V[1]); });
else if (S.t === "circulo") { R(S.x - S.r, S.y - S.r); R(S.x + S.r, S.y + S.r); }
else if (S.t === "texto") { var T = q(S), U = S.ancora === "end" ? S.x - T : S.ancora === "middle" ? S.x - T / 2 : S.x; R(U, S.y - S.h * 0.8); R(U + T, S.y + S.h * 0.25); }
});
return M.length ? { x: N, y: O, w: P - N, h: Q - O } : null;
}
function s(M, N, O) {
return M.map(function (P) {
var Q = {}, R; for (R in P) Q[R] = P[R];
if (P.t === "linha") { var S = N(P.p[0], P.p[1]), T = N(P.p[2], P.p[3]); Q.p = [S[0], S[1], T[0], T[1]]; }
else if (P.t === "poli") Q.pts = P.pts.map(function (V) { return N(V[0], V[1]); });
else { var U = N(P.x, P.y); Q.x = U[0]; Q.y = U[1]; if (P.t === "circulo") Q.r = h(P.r * O); else Q.h = h(P.h * O); }
return Q;
});
}
function t(M) {
var N = r(M); if (!N) return null;
return { itens: s(M, function (O, P) { return [h(O - N.x), h(P - N.y)]; }, 1), w: h(Math.max(0.5, N.w)), h: h(Math.max(0.5, N.h)) };
}
var u = {
rotulo: "Detalhe",
normalizar: function (M, N) {
var O = e(M.itens).filter(function (R) { return R && (R.t === "linha" ? e(R.p).length === 4 : R.t === "poli" ? e(R.pts).length > 1 : R.t === "circulo" ? f(R.r, 0) > 0 : R.t === "texto" && !!d(R.s)); }).slice(0, 4000);
var P = f(M.wo, 0), Q = f(M.ho, 0); if (!O.length || !(P > 0) || !(Q > 0)) return null;
N.itens = O; N.wo = h(P); N.ho = h(Q); N.k = h(g(f(M.k, 1), 0.3, 5));
N.nome = d(M.nome).slice(0, 120); if (M.ref) N.ref = d(M.ref).slice(0, 30);
N.x = h(f(M.x, 0)); N.y = h(f(M.y, 0)); N.w = h(N.wo * N.k); N.h = h(N.ho * N.k);
return N;
},
primitivas: function (M) {
var N = M.k || 1, O = s(M.itens, function (P, Q) { return [h(M.x + P * N), h(M.y + Q * N)]; }, N);
return [{ t: "poli", pts: [[M.x, M.y], [h(M.x + M.w), M.y], [h(M.x + M.w), h(M.y + M.h)], [M.x, h(M.y + M.h)]], fechada: true, so: "encaixe" }].concat(O);
}
};
function v(M, N) {
var O = a.HidPranchas; if (!O) return null;
var P = /^(sim|det):(.+)$/.exec(d(M)); if (!P) return null;
if (P[1] === "sim") { var Q = O.simboloAvulso ? O.simboloAvulso(P[2]) : null; return Q ? t(p(Q)) : null; }
if (P[2] === "hm" && !w(N)) return null;
var R = O.detalheAvulso ? O.detalheAvulso(P[2], { modelo: N || {} }) : null;
return R ? t(p(R.svg)) : null;
}
function w(M) { return e(M && M.estado && M.estado.familias).some(function (N) { return N && N.famId === "hid-hidrometro"; }); }
function x(M) {
var N = /^(sim|det):(.+)$/.exec(d(M)); if (!N) return "";
var O = (N[1] === "sim" ? j : k).filter(function (P) { return P[0] === N[2]; })[0]; return O ? O[1] : "";
}
function y(M, N, O, P) {
var Q = v(M, N); if (!Q || !c()) return null;
return c().criar("detalhe", { itens: Q.itens, wo: Q.w, ho: Q.h, k: 1, nome: x(M), ref: M, x: O || 0, y: P || 0 });
}
function z(M, N, O) {
var P = a.SvgPdf || (typeof require === "function" ? require("./svgpdf.js") : null);
return P && P.largura ? P.largura(M, N, O) : M.length * N * (O ? 0.66 : 0.56);
}
function A(M, N) {
var O = 14, P = 3, Q = 4, R = 2, S = [], T = R, U = 0;
var V = d(N).trim().slice(0, 60);
if (V) { S.push({ t: "texto", x: R, y: h(T + Q * 0.85), h: Q, s: V, ancora: "start", negrito: true }); T += Q + 2; U = z(V, Q, true); }
e(M).forEach(function (Y) {
var Z = v("sim:" + Y), _ = x("sim:" + Y); if (!Z || !_) return;
var $ = Math.min(1, (O - 2) / Z.w), aa = Z.w * $, ba = Z.h * $, ca = Math.max(5, ba + 1.6), da = R + O / 2, ea = T + ca / 2;
S = S.concat(s(Z.itens, function (fa, ga) { return [h(da - aa / 2 + fa * $), h(ea - ba / 2 + ga * $)]; }, $));
S.push({ t: "texto", x: R + O + 2, y: h(ea + P * 0.36), h: P, s: _, ancora: "start" });
U = Math.max(U, O + 2 + z(_, P, false));
T += ca;
});
if (!S.some(function (Y) { return Y.t !== "texto"; })) return null;
var W = h(U + 2 * R), X = h(T + R);
S.push({ t: "poli", pts: [[0, 0], [W, 0], [W, X], [0, X]], fechada: true, cor: "#000000", esp: 0.25 });
return { itens: S, w: W, h: X };
}
function B(M, N, O, P) {
var Q = A(M, N); if (!Q || !c()) return null;
return c().criar("detalhe", { itens: Q.itens, wo: Q.w, ho: Q.h, k: 1, nome: "Legenda", ref: "legenda", x: O || 0, y: P || 0 });
}
var C = 100, D = 200000;
function E(M) {
var N = e(M).filter(function (Q) { return Q && (Q.tipo === "desenho" || Q.tipo === "texto" || Q.tipo === "tabela") && Q.forma !== "imagem"; });
if (!N.length) return null;
var O = Infinity, P = Infinity; N.forEach(function (Q) { O = Math.min(O, Q.x); P = Math.min(P, Q.y); });
return N.map(function (Q) { var R = i(Q); R.x = h(R.x - O); R.y = h(R.y - P); delete R.fixa; delete R.grp; delete R.fonte; return R; });
}
function F(M, N, O, P) {
var Q; try { Q = JSON.parse(M); } catch (R) { return []; }
return e(Q).map(function (R) { var S = i(R); S.x = h(f(S.x, 0) + N); S.y = h(f(S.y, 0) + O); if (e(Q).length > 1) S.grp = P; return S; });
}
function G(M, N, O, P, Q) {
var R = E(P); if (!R) return { ok: false, motivo: "Selecione o que quer guardar (desenhos, textos ou tabelas)." };
var S = JSON.stringify(R); if (S.length > D) return { ok: false, motivo: "O bloco ficou grande demais para guardar." };
if (!d(O).trim()) return { ok: false, motivo: "Dê um nome ao bloco." };
var T = i(M || {}); if (!T[N] && Object.keys(T).length >= C) return { ok: false, motivo: "Já há " + C + " blocos guardados: apague algum." };
T[N] = { nome: d(O).trim().slice(0, 80), em: Q || 0, json: S };
return { ok: true, mapa: T };
}
function H(M) { try { if (a.UI && a.UI.toast) a.UI.toast(M, "aviso"); } catch (N) {} I(M); }
function I(M) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(M); else if (a.UI && a.UI.status) a.UI.status(M); } catch (N) {} }
function J(M) { return d(M).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var K = {
chave: function () { var M = ""; try { M = a.Auth && a.Auth.usuarioAtual ? (a.Auth.usuarioAtual() || {}).id : (a.Auth && a.Auth._usuario || {}).id; } catch (N) {} return "orcapro:bim:folha-blocos:" + (M || "local"); },
ler: function () { try { var M = JSON.parse(a.localStorage.getItem(this.chave()) || "{}"); return M && typeof M === "object" ? M : {}; } catch (N) { return {}; } },
gravar: function (M) { try { a.localStorage.setItem(this.chave(), JSON.stringify(M)); return true; } catch (N) { H("Não consegui guardar o bloco (armazenamento cheio?)."); return false; } },
modelo: function (M) { var N = M._estadoBim ? M._estadoBim() : null; return N ? { estado: N } : {}; },
_lugar: function (M, N, O) { return a.FolhaEditar.lugarLivre(M.folha.blocos, M.geo.area, N, O); },
por: function (M, N, O) {
var P = M.achar(N); if (!P) return false;
var Q;
if (/^meu:/.test(O)) {
var R = this.ler()[O.slice(4)]; if (!R) return false;
var S = 0, T = 0; F(R.json, 0, 0, "m").forEach(function (_) { S = Math.max(S, (_.x || 0) + (_.w || 0)); T = Math.max(T, (_.y || 0) + (_.h || 0)); });
var U = this._lugar(P, S, T); Q = F(R.json, U.x, U.y, "g" + Date.now().toString(36)).map(function (_) { return a.Prancha.bloco(_); }).filter(Boolean);
} else {
var V = y(O, this.modelo(M), 0, 0);
if (!V) { H(O === "det:hm" ? "O detalhe do hidrômetro sai da peça colocada no modelo: coloque o hidrômetro primeiro." : "Não consegui desenhar este item."); return false; }
var W = this._lugar(P, V.w, V.h); V.x = W.x; V.y = W.y; Q = [V];
}
if (!Q.length) return false;
var X = i(P.folha), Y = X.blocos.length; X.blocos = X.blocos.concat(Q); M.gravarFolha(P, X);
var Z = Q.map(function (_, $) { return Y + $; }); M._sel = { id: N, ix: Z[Z.length - 1], ixs: Z }; M.pintar(N); M._pintarProps();
I("Posto na folha: arraste para o lugar. Detalhe: o tamanho muda em Propriedades.");
return true;
},
previa: function (M, N, O) {
var P = { tipo: "desenho", forma: "detalhe", itens: M, wo: N, ho: O, k: 1, x: 0, y: 0, w: N, h: O }, Q = Math.max(N, O) * 0.04;
return '<svg viewBox="' + (-Q) + " " + (-Q) + " " + (N + 2 * Q) + " " + (O + 2 * Q) + '" style="width:100%;height:96px;font-family:Arial,Helvetica,sans-serif;background:#fff">' + b().svgPrim(P, u.primitivas(P), {}) + "</svg>";
},
abrir: function (M, N) {
var O = this; if (!a.UI || !a.UI.modal) return false;
var P = this.modelo(M), Q = this.ler();
function R(V, W, X) { return '<button type="button" data-pv-bib="' + J(V) + '" style="border:1px solid #c8ced6;border-radius:6px;background:#fff;color:#111;padding:6px;text-align:center;cursor:pointer;font-size:11.5px"' + (X ? "" : ' disabled title="Depende de peça no modelo"') + ">" + (X ? O.previa(X.itens, X.w, X.h) : '<div style="height:96px"></div>') + "<div>" + J(W) + "</div></button>"; }
function S(V) { return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">' + V + "</div>"; }
var T = '<div data-pv-biblioteca="1" style="max-height:62vh;overflow:auto"><h4 style="margin:0 0 6px">Detalhes típicos</h4>' +
S(k.map(function (V) { return R("det:" + V[0], V[1], v("det:" + V[0], P)); }).join("")) +
'<h4 style="margin:12px 0 6px">Símbolos hidráulicos</h4>' + S(j.map(function (V) { return R("sim:" + V[0], V[1], v("sim:" + V[0], P)); }).join("")) +
'<h4 style="margin:12px 0 6px">Meus blocos</h4>' + (Object.keys(Q).length ? Object.keys(Q).map(function (V) {
return '<div style="display:flex;gap:6px;margin:3px 0"><button type="button" class="btn sm" data-pv-bib="meu:' + J(V) + '" style="flex:1;text-align:left">' + J(Q[V].nome) + '</button><button type="button" class="btn sm ghost" data-pv-bib-apagar="' + J(V) + '" title="Apagar este bloco guardado">Apagar</button></div>';
}).join("") : '<p class="muted" style="font-size:12px">Nenhum ainda: selecione na folha e use Biblioteca › Salvar seleção como bloco.</p>') + "</div>";
a.UI.modal("Biblioteca da folha", T, [{ texto: "Fechar", onClick: function () { a.UI.fecharModal(); } }]);
var U = a.document.querySelector("[data-pv-biblioteca]"); if (!U) return false;
U.addEventListener("click", function (V) {
var W = V.target.closest("[data-pv-bib-apagar]");
if (W) { var X = W.getAttribute("data-pv-bib-apagar"), Y = O.ler(); if (Y[X] && a.confirm("Apagar o bloco guardado \"" + Y[X].nome + "\"? As folhas que já o usam não mudam.")) { delete Y[X]; O.gravar(Y); a.UI.fecharModal(); O.abrir(M, N); } return; }
var Z = V.target.closest("[data-pv-bib]"); if (!Z || Z.disabled) return;
a.UI.fecharModal(); O.por(M, N, Z.getAttribute("data-pv-bib"));
});
return true;
},
salvarSelecao: function (M, N) {
var O = this, P = M.achar(N); if (!P) return false;
var Q = a.FolhaEditarUI ? a.FolhaEditarUI.ixs(M, N) : (M._sel && M._sel.id === N ? [M._sel.ix] : []);
var R = Q.map(function (S) { return P.folha.blocos[S]; });
if (!E(R)) { H("Selecione o que quer guardar (desenhos, textos ou tabelas; Shift+clique soma)."); return false; }
if (!a.UI || !a.UI.modal) return false;
a.UI.modal("Salvar como bloco", '<label style="display:block;font-size:12.5px">Nome do bloco<br><input data-pv-campo="nome" maxlength="80" style="width:100%"></label><p class="muted" style="font-size:12px;margin:8px 0 0">Fica guardado neste computador, para pôr em qualquer folha.</p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var S = a.document.querySelector('[data-pv-campo="nome"]').value, T = G(O.ler(), "b" + Date.now().toString(36), S, R, Date.now());
if (!T.ok) { H(T.motivo); return; }
a.UI.fecharModal(); if (O.gravar(T.mapa)) I("Bloco guardado: " + S + ".");
} }]);
return true;
}
};
var L = { legenda: B, legendaDesenho: A, DEF: u, SIMBOLOS: j, DETALHES: k, deSvg: p, recortar: t, desenhoDe: v, bloco: y, nomeDe: x, empacotar: E, desempacotar: F, salvarEm: G, TETO_BLOCOS: C, UI: K };
a.FolhaBiblioteca = L;
if (b() && b().registrar) b().registrar("detalhe", u);
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
