/*RA:157c48962f401eb0d4d13859b1caa2b2:2ec717c6951794df976ee58dcd7bed27*/
(function (a) {
"use strict";
function b(R) { return Array.isArray(R) ? R : []; }
function c(R) { return R == null ? "" : String(R); }
function d(R) { R = c(R).toLowerCase(); return R.normalize ? R.normalize("NFD").replace(/[̀-ͯ]/g, "") : R; }
function e(R) { return c(R).replace(/[&<>"]/g, function (S) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[S]; }); }
function f(R) { return (Math.round(R * 10) / 10).toString().replace(".", ","); }
function g(R) { return (Math.round(R * 10) / 10).toString(); }
var h = [
[/^(bloco_concreto|alv_bc)/, "concreto"], [/^(bloco_ceramico|cer_|alv_c[ev])/, "ceramico"], [/^(tijolo|tijolinho|solo_cimento|alv_tm)/, "macico"],
[/^fech_/, "fechamento"], [/^(drywall|dw_|sf_)/, "seco"], [/^wf_/, "madeira"], [/^concreto_/, "moldado"]
];
var i = [["concreto", "Bloco de concreto"], ["ceramico", "Bloco cerâmico"], ["macico", "Tijolo maciço e ecológico"], ["seco", "Drywall e steel frame"],
["madeira", "Wood frame"], ["moldado", "Concreto moldado"], ["fechamento", "Ripado, brise e cobogó"], ["outros", "Outros"]];
function j(R) {
var S = c(R && R.nucleo && R.nucleo.id);
for (var T = 0; T < h.length; T++) if (h[T][0].test(S)) return h[T][1];
return "outros";
}
function k(R, S) { return { id: c(R.id), rotulo: c(R.rotulo), e: (+(S ? R.e : R.espessura) || 0) * (S ? 1000 : 1), material: c(R.material) }; }
function l(R, S, T) {
T = T || a.AlvUnidades; var U = (S && S.NUCLEOS && S.NUCLEOS[R.nucleo.id]) || {}, V = U.alv || (U.alvPorFuncao && (U.alvPorFuncao[R.funcao] || U.alvPorFuncao.estrutural)), W = V && T && T.familia ? T.familia(V) : null;
var X = W && W.pecas ? W.pecas.inteiro : "", Y = X ? T.unidade(X) : null, Z = Y ? T.geometria(Y) : null;
return Z ? { c: Y.c * 1000, a: Y.a * 1000, l: Y.l * 1000, furos: Z.furos.map(function (_) { return { eixo: _.eixo, x: _.x * 1000, y: _.y * 1000, z: (_.z + Y.l / 2) * 1000, w: _.w * 1000, h: _.h * 1000, d: _.d * 1000, redondo: !!_.oculto }; }) } : null;
}
function m(R, S, T) {
R = R || {};
var U = null, V = { id: c(R.id), nome: c(R.nome), grupo: c(R.familia), nucleo: null, fora: [], dentro: [], camadas: [], e: 0, funcao: "", nota: "" };
try { U = S && S.tipo ? S.tipo(R.id) : null; } catch (Y) { U = null; }
if (U && U.ok) {
V.nucleo = { id: U.nucleo.id, rotulo: U.nucleo.rotulo, e: +U.nucleo.espessura || 0, peca: l(U, S, T) };
V.fora = b(U.fora).map(function (Y) { return k(Y); }); V.dentro = b(U.dentro).map(function (Y) { return k(Y); });
V.e = +U.espessura || 0; V.funcao = c(U.funcao); V.nota = c(U.nota); V.la = !!(U.seco && U.seco.la); if (U.fech) V.fech = U.fech;
return V;
}
var W = R.campos || R.valores || {}, X = W.tipoParede;
if (X && b(X.camadas).length) {
b(X.camadas).forEach(function (Y) {
var Z = k(Y, true);
if (Y.face === "nucleo") V.nucleo = { id: Z.id, rotulo: Z.rotulo, e: Z.e }; else if (Y.face === "fora") V.fora.unshift(Z); else V.dentro.push(Z);
});
V.e = (+X.espessura || 0) * 1000; V.funcao = c(X.funcao);
}
if (!V.nucleo && X && X.fech) {
V.fech = X.fech; V.e = (+X.espessura || 0) * 1000; V.funcao = c(X.funcao);
V.nucleo = { id: X.fech.el === "cobogo" ? "fech_cobogo" : X.fech.familia === "Brise" ? "fech_brise" : "fech_ripado", rotulo: c(X.rotulo), e: V.e };
}
return V;
}
function n(R) {
var S = R.nome, T = R.grupo;
if (T && S.indexOf(T + " · ") === 0) { S = S.slice(T.length + 3); S = S.charAt(0).toUpperCase() + S.slice(1); }
return S;
}
function o(R) {
var S = []; if (R.e > 0) S.push(f(R.e / 10) + " cm");
if (R.funcao === "estrutural") S.push("estrutural"); else if (R.funcao === "vedacao") S.push("vedação");
return S.join(", ");
}
function p(R) {
var S = []; R.forEach(function (T) { var U = T.rotulo.replace(/\s*\([^)]*\)/g, ""), V = S[S.length - 1]; U = U.charAt(0).toLowerCase() + U.slice(1); if (V && V.r === U) V.n++; else S.push({ r: U, n: 1 }); });
S = S.map(function (T) { return (T.n > 1 ? T.n + " × " : "") + T.r; });
return S.length > 1 ? S.slice(0, -1).join(", ") + " e " + S[S.length - 1] : (S[0] || "");
}
function q(R) {
if (!R.nucleo) return [];
if (R.fech && a.BimFechamento) return [a.BimFechamento.descricao(R.fech) + "."].concat(a.BimFechamento.pendencias(R.fech).map(function (U) { return "Pendente: " + U + "."; }));
var S = p(R.fora), T = p(R.dentro);
if (!S && !T) return ["Sem revestimento nas faces."];
if (S === T) return ["Nas duas faces: " + S + "."];
return ["Por fora: " + (S || "sem revestimento") + ".", "Por dentro: " + (T || "sem revestimento") + "."];
}
function r(R, S) { var T = d(R); return d(S).split(/\s+/).every(function (U) { return !U || T.indexOf(U) >= 0; }); }
function s(R, S) {
S = S || {};
return b(R).filter(function (T) {
if (S.material && j(T) !== S.material) return false;
if (S.estrutural && T.funcao !== "estrutural") return false;
if (S.nucleo && !(T.nucleo && Math.abs(T.nucleo.e - S.nucleo) < 0.5)) return false;
return true;
});
}
var t = 176, u = 132, v = "#0b0e13";
var w = { concreto: "#b4b8bd", ceramico: "#cb7a55", macico: "#b9603f", moldado: "#a9adb1" };
function x(R, S) {
if (/celular/.test(R) || /_cc_/.test(R)) return "#e4e6e6";
if (/_gs_/.test(R)) return "#f0f0ec";
if (/vidro|_bv_/.test(R)) return "#bfe3ea";
if (/cob_conc/.test(R)) return "#b4b8bd";
if (/cob_cer/.test(R)) return "#cb7a55";
if (/solo/.test(R)) return "#b98a5e";
if (/tijolinho/.test(R)) return "#a9502f";
if (/^blocok/.test(R)) return "#eef3f6";
if (/painel|wallboard|div_/.test(R)) return "#d9d2c3";
return w[j({ nucleo: { id: R, rotulo: S } })] || "#c4c7ca";
}
function y(R) {
var S = R.id, T = R.material;
if (/chapa_ru|acart_ru/.test(S)) return "#bfe0c4"; if (/chapa_rf/.test(S)) return "#efc3c6"; if (/glasroc/.test(S)) return "#f0dc8c"; if (/gesso_acartonado/.test(T)) return "#eceae4";
if (/chapisco/.test(S)) return "#8f9396"; if (/emboco|massa_unica/.test(S)) return "#c8bfae"; if (/reboco|basecoat|estucamento/.test(S)) return "#d8d1c2";
if (/massa_/.test(S)) return "#ece7da"; if (/latex/.test(S)) return "#fdfcf8"; if (/acril/.test(S)) return "#f3dfae"; if (/textura/.test(S)) return "#e6c98f";
if (/porcelanato/.test(S)) return "#d6d0c8"; if (/pastilha/.test(S)) return "#8fc0cf"; if (T === "ceramica") return "#cfe4ee";
if (/imper/.test(S)) return "#5b7f9f"; if (/membrana|barreira/.test(S)) return "#9fb9cf"; if (T === "osb") return "#d9ac6c"; if (/siding/.test(S)) return "#dfe5ea";
if (T === "cimenticia") return "#bfc6c8"; if (/ripa/.test(S)) return "#c79a62"; if (T === "eps") return "#f4f7f9"; if (T === "ar") return "#e8edf1"; if (T === "gesso") return "#f6f5f0";
return "#e4e2dc";
}
function z(R) {
var S = /(\d+(?:,\d+)?)\s*×\s*(\d+(?:,\d+)?)\s*×\s*(\d+(?:,\d+)?)/.exec(c(R.rotulo)), T = R.e / 10;
if (!S) return { alt: 190, comp: 390 };
var U = [1, 2, 3].map(function (W) { return parseFloat(S[W].replace(",", ".")); });
for (var V = 0; V < 3; V++) if (Math.abs(U[V] - T) < 0.6) { U.splice(V, 1); return { alt: U[0] * 10, comp: U[1] * 10 }; }
return { alt: U[1] * 10, comp: U[2] * 10 };
}
function A(R) { var S = parseInt(R.slice(1), 16); return [S >> 16, (S >> 8) & 255, S & 255]; }
function B(R, S, T) { var U = A(R), V = A(S), W = "#", X, Y; for (X = 0; X < 3; X++) { Y = Math.round(U[X] + (V[X] - U[X]) * T).toString(16); W += Y.length < 2 ? "0" + Y : Y; } return W; }
var C = [0.848, 0.265], D = [0.53, -0.424], E = 0.866;
function F() { this.l = []; }
F.prototype.p = function (R, S, T) { return [R * C[0] + T * D[0], R * C[1] + T * D[1] - S * E]; };
F.prototype.pol = function (R, S, T, U) { this.l.push({ p: R, cor: S, sw: T == null ? 0.8 : T, op: U }); };
F.prototype.lin = function (R, S, T, U) { this.l.push({ p: R, aberto: true, sw: S || 0.6, op: T == null ? 1 : T, tr: U }); };
F.prototype.caixa = function (R, S, T, U, V, W, X, Y) {
this.pol([this.p(R, U, V), this.p(S, U, V), this.p(S, U, W), this.p(R, U, W)], B(X, "#ffffff", 0.22), Y);
this.pol([this.p(S, T, V), this.p(S, U, V), this.p(S, U, W), this.p(S, T, W)], B(X, v, 0.24), Y);
this.pol([this.p(R, T, V), this.p(R, U, V), this.p(S, U, V), this.p(S, T, V)], X, Y);
};
F.prototype.svg = function () {
var R = 1e9, S = 1e9, T = -1e9, U = -1e9, V = 5;
this.l.forEach(function (Z) { Z.p.forEach(function (_) { R = Math.min(R, _[0]); T = Math.max(T, _[0]); S = Math.min(S, _[1]); U = Math.max(U, _[1]); }); });
var W = Math.min((t - 2 * V) / (T - R), (u - 2 * V) / (U - S)), X = (t - (T - R) * W) / 2 - R * W, Y = (u - (U - S) * W) / 2 - S * W;
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t + " " + u + '" aria-hidden="true" focusable="false"><g stroke="' + v + '" stroke-linejoin="round" stroke-linecap="round" fill="none">' + this.l.map(function (Z) {
return '<path d="M' + Z.p.map(function (_) { return g(_[0] * W + X) + " " + g(_[1] * W + Y); }).join("L") + (Z.aberto ? "" : "Z") + '"' + (Z.cor ? ' fill="' + Z.cor + '"' : "") + (Z.tr ? ' stroke="' + Z.tr + '"' : "") +
(Z.sw ? ' stroke-width="' + Z.sw + '"' : ' stroke="none"') + (Z.op != null && Z.op < 1 ? ' stroke-opacity="' + Z.op + '"' : "") + "/>";
}).join("") + "</g></svg>";
};
function G(R, S, T, U, V, W) {
var X = [], Y = Math.min(W, (T - S) / 2, (V - U) / 2);
[[T - Y, U + Y, -90], [T - Y, V - Y, 0], [S + Y, V - Y, 90], [S + Y, U + Y, 180]].forEach(function (Z) {
for (var _ = 0; _ <= 3; _++) { var $ = (Z[2] + _ * 30) * Math.PI / 180; X.push(R(Z[0] + Y * Math.cos($), Z[1] + Y * Math.sin($))); }
});
return X;
}
function H(R, S) { var T = Math.sin(R * 127.1 + S * 311.7) * 43758.5453; return T - Math.floor(T); }
function I(R, S, T, U, V, W, X, Y, Z, _) {
var $ = W + S.a, aa = V - U, ba = aa > S.c - 1, ca = B(T, v, 0.52), da = B(T, v, 0.74), ea, fa;
R.caixa(U, V, W, $, X, X + S.l, T, 0.8);
S.furos.forEach(function (la) {
if (la.eixo === "y" && Y) {
var ma = U + la.x, na = ma + la.w; if (na > V - 5) return;
var oa = function (Ha, Ia) { return R.p(Ha, $, Ia); }, pa = X + la.z, qa = pa + la.d;
R.pol(G(oa, ma, na, pa, qa, la.redondo ? 99 : 16), la.redondo ? da : ca, 0.7);
if (la.redondo) return;
var ra = R.p(ma, $, pa), sa = R.p(ma, $, qa), ta = (sa[0] - ra[0]) / C[0]; if (ta > la.w - 4) return;
R.pol([[ra[0] + 2, ra[1] - 1], [sa[0], sa[1] + 3], R.p(ma + ta, $, pa).map(function (Ha, Ia) { return Ia ? Ha - 3 : Ha; }), R.p(ma + 6, $, pa + 3)], da, 0);
} else if (la.eixo === "x" && Z) {
var ua = W + la.y, va = ua + la.h, wa = X + la.z, xa = wa + la.d;
R.pol(G(function (Ha, Ia) { return R.p(V, Ia, Ha); }, wa, xa, ua, va, 9), da, 0.5);
var ya = R.p(V, ua, wa), za = R.p(V, ua, xa), Aa = (za[0] - ya[0]) / C[0];
R.pol([[ya[0] + 3, ya[1] - 3], [za[0] - 3, za[1] - 3], [ya[0] + 3, za[1] - Aa * C[1]]], B(T, v, 0.42), 0);
} else if (la.eixo === "z") {
var Ba = U + la.x, Ca = Ba + la.w, Da = W + la.y, Ea = Da + la.h, Fa = S.l * D[0] / C[0], Ga = (-S.l * D[1] + Fa * C[1]) / E; if (Ca > V) return;
R.pol([R.p(Ba, Da, X), R.p(Ba, Ea, X), R.p(Ca, Ea, X), R.p(Ca, Da, X)], B(T, "#ffffff", 0.18), 0.6);
R.pol([R.p(Ba, Da, X), R.p(Ba, Ea, X), R.p(Ba + Fa, Ea, X), R.p(Ba + Fa, Da + Ga, X)], B(T, v, 0.4), 0.4);
R.pol([R.p(Ba + Fa, Da + Ga, X), R.p(Ba + Fa, Ea, X), R.p(Ca, Ea, X), R.p(Ca, Da + Ga, X)], "#f3f5f7", 0.4);
}
});
if (/^(cer_|bloco_ceramico|alv_c[ev])/.test(_)) {
var ga = S.furos.some(function (la) { return la.eixo === "x"; }), ha = ga ? Math.round(S.a / 21) : Math.round(aa / 21);
for (ea = 1; ea < ha; ea++) { fa = ea / ha; R.lin(ga ? [R.p(U + 3, W + S.a * fa, X), R.p(V - 3, W + S.a * fa, X)] : [R.p(U + aa * fa, W + 3, X), R.p(U + aa * fa, $ - 3, X)], 0.45, 0.35); }
} else if (/vidro|_bv_/.test(_)) {
[22, 34].forEach(function (la) { R.lin([R.p(U + la, W + la, X), R.p(U + la, $ - la, X), R.p(V - la, $ - la, X), R.p(V - la, W + la, X), R.p(U + la, W + la, X)], 0.6, 0.45, "#2c6d7d"); });
} else if (ba && /concreto|_bc_|celular|_cc_|solo/.test(_)) {
for (ea = 0; ea < 9; ea++) { var ia = U + 14 + H(ea, U + W) * (aa - 28), ja = W + 10 + H(ea, U + W + 7) * (S.a - 20), ka = R.p(ia, ja, X); R.lin([ka, [ka[0] + 3, ka[1] + 1]], 0.8, 0.32); }
}
}
function J(R, S, T, U, V, W) {
var X = 10, Y = S.c + X, Z = Math.max(2, Math.min(7, Math.round(400 / (S.a + X)))), _ = Math.max(1, Math.ceil(330 / Y)), $, aa, ba, ca, da = [], ea = /celular|_cc_|_gs_/.test(U) ? B(T, "#ffffff", 0.3) : "#d9d5cb";
var fa = Math.ceil(V / Y) * Y + _ * Y; if (fa - V < 1.3 * S.c) fa += Y / 2;
for ($ = 0; $ < Z; $++) da.push(fa - ($ % 2 ? Y / 2 : 0) - (Z < 4 ? 0 : Math.floor($ / 3) * Y / 2));
for ($ = 0; $ < Z; $++) {
ca = $ * (S.a + X); var ga = $ === Z - 1, ha = ga ? 0 : da[$ + 1];
if ($) R.caixa(0, Math.min(da[$], da[$ - 1]) - X, ca - X, ca, W + 4, W + S.l - 4, ea, 0.4);
for (aa = da[$] - Y; aa > -Y; aa -= Y) aa = +aa.toFixed(3);
for (; aa < da[$] - 1; aa += Y) {
ba = Math.min(aa + S.c, da[$]); var ia = Math.max(0, aa); if (ba - ia < 8) continue;
if (ba < V - Y && !ga) continue;
if (ia > 0) R.caixa(ia - X, ia, ca, ca + S.a, W + 4, W + S.l - 4, ea, 0.3);
var ja = ia > aa, ka = S;
if (ja) ka = { c: S.c, a: S.a, l: S.l, furos: S.furos.filter(function (la) { return la.eixo === "x" || aa + la.x + la.w > 22; }).map(function (la) { var ma = Math.max(12, aa + la.x); return la.eixo === "x" ? la : { eixo: la.eixo, x: ma, y: la.y, z: la.z, w: aa + la.x + la.w - ma, h: la.h, d: la.d, redondo: la.redondo }; }) };
I(R, ka, T, ia, ba, ca, W, ba > ha - X, ba > da[$] - X - 1, U);
}
}
return { topo: Z * (S.a + X) - X, fim: Math.min.apply(null, da) };
}
function K(R, S, T, U, V) {
var W = S.nucleo.e, X = j(S) === "madeira", Y = X ? "#d9ad74" : "#b8c2cc", Z = X || S.la, _ = 300, $ = X ? 38 : 36, aa = Math.ceil((T + 330) / _) * _ + $, ba;
R.caixa(0, aa, 0, X ? 38 : 22, U, U + W, Y, 0.8);
var ca = X ? 38 : 22;
for (ba = 0; ba < aa; ba += _) {
if (ba) {
if (Z) {
R.caixa(ba - _ + $, ba, ca, V - 70, U + 5, U + W - 5, "#f0d583", 0.6);
for (var da = 1; da < 7; da++) { var ea = ca + (V - 70 - ca) * da / 7, fa = [], ga; for (ga = 0; ga <= 8; ga++) fa.push(R.p(ba - _ + $ + (_ - $) * ga / 8, ea + (ga % 2 ? 9 : -9), U + 5)); R.lin(fa, 0.5, 0.35); }
} else R.pol([R.p(ba - _ + $, ca, U + W), R.p(ba - _ + $, V, U + W), R.p(ba, V, U + W), R.p(ba, ca, U + W)], "#e6eaee", 0.4);
}
R.caixa(ba, ba + $, ca, V, U, U + W, Y, 0.8);
if (!X) R.pol([R.p(ba + 7, V, U + 9), R.p(ba + $, V, U + 9), R.p(ba + $, V, U + W - 9), R.p(ba + 7, V, U + W - 9)], "#59636d", 0.5);
else R.lin([R.p(ba + 8, V, U + W / 2), R.p(ba + $ - 8, V, U + W / 2)], 0.5, 0.4);
}
return { topo: V, fim: aa };
}
var L = { madeira_mel: "#d9964a", madeira_clara: "#c49a63", madeira_nogueira: "#7d583d", madeira_escura: "#4b3629", aluminio_branco: "#eceeee", aluminio_preto: "#3a3d41", aluminio_natural: "#b9bec4", aluminio_bronze: "#6e5a48", concreto: "#b4b8bd", ceramica: "#cb7a55", branco: "#eceeee" };
function M(R) {
var S = new F(), T = L[R.cor] || "#d9964a", U = 430, V = 430, W, X, Y, Z, _;
if (R.el === "cobogo") {
var $ = R.larg > 300 ? 1 : R.larg > 150 ? 2 : 4, aa = $, ba = R.larg > 300 ? 1 : $, ca = R.nx || 1, da = R.desenho === "veneziana" ? (R.aletas || 4) : (R.ny || 1), ea = R.nerv, fa = (R.larg - (ca + 1) * ea) / ca, ga = (R.alt - (da + 1) * ea) / da;
for (X = 0; X < ba; X++) for (W = 0; W < aa; W++) {
Z = W * (R.larg + R.junta); _ = X * (R.alt + R.junta); S.caixa(Z, Z + R.larg, _, _ + R.alt, 0, R.prof, T, 0.8);
for (Y = 0; Y < ca * da; Y++) { var ha = Z + ea + (Y % ca) * (fa + ea), ia = _ + ea + Math.floor(Y / ca) * (ga + ea); S.pol([S.p(ha, ia, 0), S.p(ha, ia + ga, 0), S.p(ha + fa, ia + ga, 0), S.p(ha + fa, ia, 0)], B(T, v, 0.72), 0.6); }
}
return S.svg();
}
var ja = R.prof, ka = Math.max(R.passo, 12), la = Math.max(1, 300 / (ka * 7)), ma = ka > 60 ? 1 : Math.min(la, 1.6);
if (R.trav && R.trav.on) [90, 330].forEach(function (na) { if (R.sentido === "h") S.caixa(na, na + R.trav.larg, 0, U, ja * ma, ja * ma + R.trav.prof, B(T, v, 0.25), 0.6); else S.caixa(0, V, na, na + R.trav.larg, ja * ma, ja * ma + R.trav.prof, B(T, v, 0.25), 0.6); });
if (R.sentido === "h" || R.sentido === "g") for (_ = 0; _ + R.larg * ma <= U; _ += ka * ma) S.caixa(0, V, _, _ + Math.max(R.larg, R.ang ? R.prof * 0.7 : 0) * ma, R.sentido === "g" ? R.prof * ma : 0, (R.sentido === "g" ? 2 : 1) * R.prof * ma, T, 0.6);
if (R.sentido !== "h") for (Z = 0; Z + R.larg * ma <= V; Z += ka * ma) S.caixa(Z, Z + R.larg * ma, 0, U, 0, R.prof * ma, T, 0.6);
return S.svg();
}
function N(R) {
if (!R || !R.nucleo) return "";
if (R.fech) return M(R.fech);
function S(ta) { return ta.filter(function (ua) { return !/hidrofugante/.test(ua.id); }); }
var T = R.nucleo, U = T.id, V = j(R), W = S(R.fora), X = S(R.dentro), Y = new F(), Z = x(U, T.rotulo), _ = T.e || 100;
R = { nucleo: T, la: R.la };
function $(ta) { return Math.max(5, ta.e); }
var aa = W.length > 4 ? 62 : 78, ba = 70, ca = W.length ? ba + aa * (W.length - 1) : 0, da = 430, ea, fa, ga, ha, ia, ja, ka, la = new F();
ea = 0;
if (V === "seco" || V === "madeira") ka = K(Y, R, ca, ea, da);
else if (V === "moldado" || /^blocok|painel|wallboard|div_/.test(U)) {
ka = { topo: da, fim: ca + 430 };
var ma = V === "moldado" || /div_/.test(U) ? 0 : (/^blocok/.test(U) ? 15 : 5), na = /painel_wall/.test(U) ? "#d3a56a" : "#f4f8fb", oa = "#b9bec2";
if (ma) { Y.caixa(0, ka.fim, 0, da, _ - ma, _, oa, 0.6); Y.caixa(0, ka.fim, 0, da, ma, _ - ma, na, 0.4); Y.caixa(0, ka.fim, 0, da, 0, ma, oa, 0.6); } else Y.caixa(0, ka.fim, 0, da, 0, _, Z, 0.8);
if (V === "moldado") for (fa = 0; fa < 60; fa++) { ga = Y.p(ca + 12 + H(fa, 1) * 400, 10 + H(fa, 2) * (da - 20), 0); Y.lin([ga, [ga[0] + 4 + fa % 4, ga[1] + 2]], 0.9, 0.45); }
else Y.lin([Y.p(ca + 220, 0, 0), Y.p(ca + 220, da, 0), Y.p(ca + 220, da, _)], 0.7, 0.7);
} else {
var pa = z(T), qa = T.peca && Math.abs(T.peca.l - _) < 6 ? T.peca : { c: pa.comp, a: pa.alt, l: _, furos: [] };
ka = J(Y, qa, Z, U, ca, 0);
}
da = ka.topo;
ea = _; var ra = X.length ? Math.max(120, (W.length ? ca : ka.fim * 0.45)) : 0, sa = [];
X.forEach(function (ta) { sa.push([ta, ea, ea + $(ta)]); ea += $(ta); });
sa.reverse().forEach(function (ta) { la.caixa(0, ra, 0, da, ta[1], ta[2], y(ta[0]), 0.4); });
Y.l = la.l.concat(Y.l);
ea = 0;
W.forEach(function (ta, ua) {
ha = ba + aa * (W.length - 1 - ua); ea -= $(ta); Z = y(ta); Y.caixa(0, ha, 0, da, ea, ea + $(ta), Z, 0.5);
var va = ua < W.length - 1 ? ha - aa : 0, wa = /pastilha/.test(ta.id) ? 25 : (/porcelanato/.test(ta.id) ? 215 : (ta.material === "ceramica" ? 72 : 0)), xa;
if (wa) { for (xa = va + wa; xa < ha - 1; xa += wa) Y.lin([Y.p(xa, 0, ea), Y.p(xa, da, ea)], 0.55, 0.55); for (ja = wa; ja < da; ja += wa) Y.lin([Y.p(va, ja, ea), Y.p(ha, ja, ea)], 0.55, 0.55); }
else if (/siding/.test(ta.id)) for (ja = 60; ja < da; ja += 60) Y.lin([Y.p(va, ja, ea), Y.p(ha, ja, ea)], 0.6, 0.6);
else if (/chapisco|textura/.test(ta.id)) for (xa = 0; xa < 34; xa++) { ia = Y.p(va + 6 + H(xa, ua + 1) * (ha - va - 14), 10 + (xa + H(xa, 9)) / 34 * (da - 20), ea); Y.lin([ia, [ia[0] + 3, ia[1] + 1]], 1, 0.5); }
else if (ta.material === "osb") for (xa = 0; xa < 16; xa++) { ia = Y.p(va + 6 + H(xa, 3) * (ha - va - 24), 14 + (xa + H(xa, 5)) / 16 * (da - 28), ea); Y.lin([ia, [ia[0] + 14, ia[1] + (xa % 2 ? 10 : -6)]], 0.6, 0.45); }
});
return Y.svg();
}
function O(R, S, T, U) { var V = R.createElement(S); if (T) V.className = T; if (U != null) V.textContent = U; return V; }
function P(R) {
var S = R.doc, T = S.defaultView || a, U = O(S, "div", "bp1-tipos"), V = {}, W = [], X = 0, Y = null, Z = false, _ = { material: "", estrutural: false, nucleo: 0 };
function $(ua) { return V[ua.id] || (V[ua.id] = R.ler(ua)); }
U.setAttribute("role", "dialog"); U.setAttribute("aria-label", R.titulo); U.tabIndex = -1;
var aa = O(S, "div", "bp1-tipos-cab"), ba = O(S, "div", "bp1-tipos-tit"), ca = O(S, "button", "bp1-tipos-x", "×");
ca.type = "button"; ca.setAttribute("aria-label", "Fechar"); ca.onclick = function () { qa(true); };
ba.appendChild(O(S, "b", null, R.titulo)); if (R.tipoAtual) ba.appendChild(O(S, "span", null, "Hoje: " + R.tipoAtual));
aa.appendChild(ba); aa.appendChild(ca); U.appendChild(aa);
var da = O(S, "input", "bp1-tipos-busca"); da.type = "search"; da.placeholder = R.dicaBusca || "Buscar tipo"; da.setAttribute("aria-label", "Buscar tipo"); da.setAttribute("aria-controls", "bp1-tipos-lista");
U.appendChild(da);
var ea = R.itens(""), fa = ea.map($), ga = fa.some(function (ua) { return ua.nucleo; }), ha = null;
if (ga && ea.length > 12) ha = ka();
var ia = O(S, "ul", "bp1-tipos-lista"); ia.id = "bp1-tipos-lista"; ia.setAttribute("role", "listbox"); ia.setAttribute("aria-label", R.rotuloLista); U.appendChild(ia);
var ja = O(S, "div", "bp1-tipos-pe"); ja.setAttribute("aria-live", "polite"); U.appendChild(ja);
function ka() {
var ua = O(S, "div", "bp1-tipos-filtros"), va = {}, wa = {};
fa.forEach(function (Ba) { if (!Ba.nucleo) return; va[j(Ba)] = 1; wa[Math.round(Ba.nucleo.e * 10) / 10] = 1; });
function xa(Ba, Ca, Da) { var Ea = O(S, "button", "bp1-tipos-chip", Ba); Ea.type = "button"; Ea.setAttribute("aria-pressed", Ca ? "true" : "false"); Ea.onclick = function () { Da(Ea); X = 0; pa(); }; ua.appendChild(Ea); return Ea; }
var ya = [];
[["", "Todas"]].concat(i.filter(function (Ba) { return va[Ba[0]]; })).forEach(function (Ba) {
ya.push(xa(Ba[1], !Ba[0], function (Ca) { _.material = Ba[0]; ya.forEach(function (Da) { Da.setAttribute("aria-pressed", Da === Ca ? "true" : "false"); }); }));
});
var za = O(S, "select", "bp1-tipos-esp"); za.setAttribute("aria-label", "Espessura do bloco ou do quadro");
[["0", "Qualquer espessura"]].concat(Object.keys(wa).map(Number).sort(function (Ba, Ca) { return Ba - Ca; }).map(function (Ba) { return [String(Ba), f(Ba / 10) + " cm sem revestimento"]; }))
.forEach(function (Ba) { var Ca = O(S, "option", null, Ba[1]); Ca.value = Ba[0]; za.appendChild(Ca); });
za.onchange = function () { _.nucleo = +za.value || 0; X = 0; pa(); };
if (fa.some(function (Ba) { return Ba.funcao === "estrutural"; }) && fa.some(function (Ba) { return Ba.funcao === "vedacao"; })) {
var Aa = xa("Só estrutural", false, function (Ba) { _.estrutural = !_.estrutural; Ba.setAttribute("aria-pressed", _.estrutural ? "true" : "false"); }); Aa.className += " bp1-tipos-chip-sep";
}
ua.appendChild(za); U.appendChild(ua); return ua;
}
function la(ua) {
ja.textContent = ""; if (!ua) { ja.hidden = true; return; }
var va = $(ua), wa = q(va); ja.hidden = !wa.length && !va.nota; if (ja.hidden) return;
ja.appendChild(O(S, "b", null, va.nome)); wa.forEach(function (xa) { ja.appendChild(O(S, "div", null, xa)); }); if (va.nota) ja.appendChild(O(S, "div", "bp1-tipos-nota", va.nota));
}
function ma(ua) { if (ua._feito) return; ua._feito = 1; var va = W[+ua.getAttribute("data-bp1-mini")]; if (va) ua.innerHTML = N($(va)); }
function na() {
if (Y) Y.disconnect(); Y = null;
var ua = [].slice.call(ia.querySelectorAll("[data-bp1-mini]"));
if (!T.IntersectionObserver) { ua.forEach(ma); return; }
Y = new T.IntersectionObserver(function (va) { va.forEach(function (wa) { if (wa.isIntersecting) { ma(wa.target); Y.unobserve(wa.target); } }); }, { root: ia, rootMargin: "240px" });
ua.forEach(function (va) { Y.observe(va); });
}
function oa(ua, va) {
var wa = ia.querySelector(".bp1-ativo"); if (wa) wa.classList.remove("bp1-ativo"); X = ua;
var xa = S.getElementById("bp1-t-" + ua); if (!xa || !ia.contains(xa)) { da.removeAttribute("aria-activedescendant"); la(null); return; }
xa.classList.add("bp1-ativo"); da.setAttribute("aria-activedescendant", xa.id); la(W[ua]);
if (va && xa.scrollIntoView) xa.scrollIntoView({ block: va === "centro" ? "center" : "nearest" });
}
function pa(ua) {
var va = R.itens(da.value), wa = null, xa = null, ya = {};
W = ha ? va.filter(function (Aa) { return s([$(Aa)], _).length; }) : va;
W.forEach(function (Aa) { ya[Aa.familia] = (ya[Aa.familia] || 0) + 1; });
ia.textContent = ""; ia.scrollTop = 0;
W.forEach(function (Aa, Ba) {
if (!xa || Aa.familia !== wa) {
wa = Aa.familia; var Ca = O(S, "li", "bp1-tipos-grupo", wa || ""); Ca.setAttribute("role", "presentation"); if (ya[wa] > 1) Ca.setAttribute("data-n", ya[wa]); ia.appendChild(Ca); xa = ia;
}
var Da = $(Aa), Ea = Aa.id === R.atualId, Fa = O(S, "li", "bp1-tipos-item" + (Ea ? " bp1-atual" : "")), Ga = null;
Fa.setAttribute("role", "option"); Fa.setAttribute("aria-selected", Ea ? "true" : "false"); Fa.id = "bp1-t-" + Ba; Fa.setAttribute("data-bp1-tipo", Aa.id); Fa.title = Da.nome;
if (Da.nucleo) { Ga = O(S, "span", "bp1-tipos-img"); Ga.setAttribute("data-bp1-mini", Ba); Fa.appendChild(Ga); }
else if (R.temFoto(Aa)) { Ga = S.createElement("img"); Ga.className = "bp1-tipos-img"; Ga.alt = ""; Ga.setAttribute("data-bp1-foto", String(Ba)); Fa.appendChild(Ga); }
if (!Ga) Fa.className += " bp1-sem-img";
Fa.appendChild(O(S, "span", "bp1-tipos-nome", n(Da)));
var Ha = o(Da); if (Ha) Fa.appendChild(O(S, "span", "bp1-tipos-res", Ha));
if (Ea) Fa.appendChild(O(S, "span", "bp1-tipos-hoje", "Em uso"));
Fa.onmouseenter = function () { oa(Ba); };
Fa.onmousedown = function (Ia) { if (Ia.button) return; Ia.preventDefault(); ra(Aa); };
xa.appendChild(Fa);
});
if (!W.length) { var za = O(S, "li", "bp1-tipos-vazio", da.value ? "Nenhum tipo com \"" + da.value + "\"" + (_.material || _.estrutural || _.nucleo ? " neste filtro." : ".") : "Nenhum tipo neste filtro."); za.setAttribute("role", "presentation"); ia.appendChild(za); }
na(); R.fotos(ia, W); oa(Math.min(X, Math.max(0, W.length - 1)), ua || "perto");
}
function qa(ua) {
if (Z) return; Z = true; if (Y) Y.disconnect(); T.removeEventListener("resize", ta);
if (U.parentNode) U.parentNode.removeChild(U); R.aoFechar(!!ua);
}
function ra(ua) { qa(false); R.escolher(ua); }
function sa(ua) {
var va = S.getElementById("bp1-t-" + X); if (!va) return X;
var wa = va.getBoundingClientRect(), xa = X, ya = null, za = X, Aa = 1e9;
while (W[xa + ua]) {
xa += ua; var Ba = S.getElementById("bp1-t-" + xa).getBoundingClientRect();
if (Math.abs(Ba.top - wa.top) < 4) continue; if (ya == null) ya = Ba.top; if (Math.abs(Ba.top - ya) > 4) break;
if (Math.abs(Ba.left - wa.left) < Aa) { Aa = Math.abs(Ba.left - wa.left); za = xa; }
}
return za;
}
da.oninput = function () { X = 0; pa(); };
U.onkeydown = function (ua) {
if (ua.key === "Escape") { ua.preventDefault(); ua.stopPropagation(); qa(true); return; }
ua.stopPropagation();
if (ua.target !== da) return;
if (ua.key === "ArrowDown" || ua.key === "ArrowUp") { ua.preventDefault(); oa(sa(ua.key === "ArrowDown" ? 1 : -1), "perto"); }
else if ((ua.key === "ArrowRight" || ua.key === "ArrowLeft") && !da.value) { ua.preventDefault(); oa(Math.max(0, Math.min(W.length - 1, X + (ua.key === "ArrowRight" ? 1 : -1))), "perto"); }
else if (ua.key === "Enter") { ua.preventDefault(); if (W[X]) ra(W[X]); }
};
U.addEventListener("focusout", function () { setTimeout(function () { if (!Z && U.parentNode && !U.contains(S.activeElement)) qa(false); }, 150); });
function ta() {
var ua = R.ancora.getBoundingClientRect(), va = R.ancora.closest ? R.ancora.closest(".rv-doca") : null, wa = va ? va.getBoundingClientRect() : ua;
var xa = S.documentElement.clientWidth || 1200, ya = S.documentElement.clientHeight || 800, za = ea.length > 12 || ga, Aa = Math.min(za ? 760 : 420, xa - 16), Ba = Math.max(8, Math.min(wa.top, ya - 420));
var Ca = wa.right + 6 + Aa <= xa - 8 ? wa.right + 6 : (wa.left - Aa - 6 >= 8 ? wa.left - Aa - 6 : Math.max(8, xa - Aa - 8));
U.style.left = Math.round(Ca) + "px"; U.style.top = Math.round(Ba) + "px"; U.style.width = Aa + "px"; U.style.maxHeight = Math.min(780, ya - Ba - 10) + "px";
}
R.host.appendChild(U); ta(); T.addEventListener("resize", ta);
X = Math.max(0, ea.map(function (ua) { return ua.id; }).indexOf(R.atualId));
pa("centro"); da.focus({ preventScroll: true });
return { fechar: qa, no: U };
}
var Q = { ler: m, miniatura: N, nomeCurto: n, resumo: o, faces: q, material: j, medidas: z, bate: r, filtrar: s, abrir: P };
a.BimTipoCartoes = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
