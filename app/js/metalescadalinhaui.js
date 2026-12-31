/*RA:c2c7e7078fb7048739ae161f48a4016e:b84f93f3705144aa2f0c427e346f8fd3*/
(function (a) {
"use strict";
var b = "escadaLinha";
function c() { return a.MetalEscadaLinha || null; }
function d() { return a.MetalProntas || null; }
function e() { return a.MetalProntasUI || null; }
function f() { return a.BIM || null; }
function g(t, u) { if (t == null || t === "") return u; var v = Number(String(t).replace(",", ".")); return isFinite(v) ? v : u; }
function h(t) { return t == null ? t : JSON.parse(JSON.stringify(t)); }
function i(t, u) { u = u == null ? 2 : u; return (Math.round(g(t, 0) * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u).replace(".", ","); }
function j(t) { return Math.round(t * 1e4) / 1e4; }
function k(t) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(t); } catch (u) {} }
function l(t, u, v) { try { if (a.UI && a.UI.toast) a.UI.toast(t, u || "info", v || 6000); } catch (w) {} }
var m = { norma: "nr12", forma: "patamares", desnivel: 3.0, largura: 0.8, degrau: "grade", gradeH: 0.030, gradeT: 0.005, gradeA: 0.030, rodape: true, hRodape: 0.20,
guarda: "dois", montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, usoGuarda: "industrial", usoPiso: "escada-sem-publico", longarina: "C200X17.1",
fixPe: "auto", fixTopo: "auto", sentidoLinha: "desce", alturaDoModelo: true, abrirPiso: true };
function n() { var t = e(); return t ? t.caixas() : []; }
var o = { st: null, els: [] };
function p() { var t = e(), u = t ? t.estado() : null; if (o.st !== u) { o.st = u; o.els = c() ? c().elementos(n()) : []; } return o.els; }
function q() { try { var t = a.BimArqUI; return t && t.niveis ? t.niveis().map(function (u) { return +u.elevacao || 0; }) : []; } catch (u) { return []; } }
function r(t, u) {
if (typeof document === "undefined") return null;
var v = document.querySelector('[data-mel="painel"]');
if (!t) { if (v) v.remove(); return null; }
if (!v) {
if (!document.getElementById("mel-css")) { var w = document.createElement("style"); w.id = "mel-css"; w.textContent = ".mel-painel{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:60;max-width:min(720px,92vw);padding:8px 14px;border-radius:8px;font-size:13px;line-height:1.35;background:var(--surface);color:var(--texto);border:2px solid var(--linha);box-shadow:0 4px 18px rgba(0,0,0,.18);pointer-events:none}.mel-painel.falta{border-color:var(--vermelho);color:var(--vermelho)}.mel-painel.ok{border-color:var(--verde);color:var(--verde)}.mel-painel small{display:block;color:var(--texto-fraco);font-size:11.5px;margin-top:2px}"; document.head.appendChild(w); }
v = document.createElement("div"); v.className = "mel-painel"; v.setAttribute("data-mel", "painel"); v.setAttribute("role", "status"); document.body.appendChild(v);
}
v.className = "mel-painel " + (u || "");
v.setAttribute("data-mel-estado", u || "");
v.textContent = "";
var x = document.createElement("b"); x.textContent = t.t; v.appendChild(x);
if (t.s) { var y = document.createElement("small"); y.textContent = t.s; v.appendChild(y); }
return v;
}
var s = {
MODO: b, PRESET: m, ultimo: null, ultimaPrevia: null,
pronto: function () { return !!(c() && d() && e() && e().registrarModo); },
abrir: function (t) {
var u = e(); if (!u) return false;
var v = u.prontaSelecionada();
if (v && v.tipo === "escada" && v.info && v.info.par) return u.dialogo("escada", { alvo: v });
return u.dialogo("escada", { par: t || m, modosExtra: [b] });
},
armar: function (t) { var u = e(); if (!u) return false; var v = h(d().padrao("escada")); Object.keys(t || m).forEach(function (w) { v[w] = h((t || m)[w]); }); v.y0 = u.cota(); return u.posicionar("escada", v, {}, b); },
calcular: function (t, u) {
var v = c(); if (!v || !t.pts.length) return null;
var w = t.pts[0], x = t.par, y = x.sentidoLinha === "sobe" ? "sobe" : "desce";
var z = v.alturas({ P1: w, P2: u, sentido: y, H: x.alturaDoModelo === false ? g(x.desnivel, 0) : 0, base: w[1], niveis: q(), els: p() });
if (!z.ok && x.alturaDoModelo !== false && g(x.desnivel, 0) > 0) z = v.alturas({ P1: w, P2: u, sentido: y, H: g(x.desnivel, 0), base: w[1], niveis: q(), els: p() });
if (!z.ok) return { ok: false, motivo: z.motivo };
var A = h(x); delete A.sentidoLinha;
var B = v.linha({ P1: w, P2: u, sentido: y, yPe: z.yPe, yTopo: z.yTopo, norma: x.norma, largura: x.largura, lanceMax: x.lanceMax, patamarComp: x.patamarComp, par: A });
if (B.ok) B.alt = z;
if (B.ok && z.chegada && x.abrirPiso !== false && x.patamarTopoAuto !== false) { var C = this.comPatamarTopo(t, u, B, z, A, y); if (C) return C; }
return B;
},
comPatamarTopo: function (t, u, v, w, x, y) {
var z = c(), A = w.chegada, B = t.par, C = t.pts[0]; if (!z || !A || !A.poly || !v.par) return null;
var D = a.PerfisAco && PerfisAco.completo ? PerfisAco.completo(v.par.longarina || "C200X17.1") : null;
var E = z.abertura({ geo: v, el: A, largura: v.par.largura, bLong: D && D.bf ? D.bf / 1000 : 0.06, folga: 0.10 });
if (!E || !E.ok || E.precisa) return null;
var F = z.lpDe(v.ajuste ? v.ajuste.norma : B.norma, g(v.par.largura, 0.8), B.patamarComp);
var G = u[0] - C[0], H = u[2] - C[2], I = Math.sqrt(G * G + H * H); if (I < 0.05) return null;
var J = [G / I, H / I], K = z.cruzaBorda(A.poly, [C[0], C[2]], J), L = null, M = F;
var N = { sentido: y, yPe: w.yPe, yTopo: w.yTopo, norma: B.norma, largura: B.largura, lanceMax: B.lanceMax, patamarComp: B.patamarComp, par: x };
var O = z._int || {};
if (y === "desce") {
var P = null; K.forEach(function (R) { if (Math.abs(R) <= 0.60 && (P == null || Math.abs(R) < Math.abs(P))) P = R; }); if (P == null) return null;
N.P1 = [C[0] + J[0] * (P + F), C[1], C[2] + J[1] * (P + F)]; N.P2 = u;
L = z.linha(N);
} else {
if (O.dentro && O.dentro(A.poly, C[0], C[2])) return null;
var Q = null; K.forEach(function (R) { if (R > 0.05 && (Q == null || R < Q)) Q = R; }); if (Q == null) return null;
N.P1 = C; N.P2 = [C[0] + J[0] * Math.max(0.06, Q - F), u[1], C[2] + J[1] * Math.max(0.06, Q - F)];
L = z.linha(N); if (L.ok && L.ajuste && L.alcancou) M = j(Q - L.ajuste.projecao);
}
if (!L || !L.ok) return L;
L.alt = w; L.patamarTopo = { L: M, Lmin: F };
if (L.par) { L.par.patamarTopo = j(M); L.par.patamarTopoFix = "auto"; }
L.texto = (L.texto || "") + (L.alcancou ? " + patamar de topo de " + i(M) + " m no nível do piso (mín. " + i(F) + " m)" : " (já contando o patamar de topo de " + i(F) + " m)");
return L;
},
resolverPiso: function (t) {
var u = c(); if (!u || !t || t.estrutura === "nenhuma") return t;
var v = h(t), w = g(v.x0, 0), x = g(v.y0, 0), y = g(v.z0, 0), z = g(v.giro, 0) * Math.PI / 180, A = Math.cos(z), B = Math.sin(z);
var C = [], D = String(v.contorno || "").trim();
if (D) D.split(";").forEach(function (M) { var N = M.trim().split(/\s+/); if (N.length >= 2) { var O = g(N[0], NaN), P = g(N[1], NaN); if (isFinite(O) && isFinite(P)) C.push([O, P]); } });
if (C.length < 3) C = [[0, 0], [g(v.Lx, 2), 0], [g(v.Lx, 2), g(v.Lz, 1)], [0, g(v.Lz, 1)]];
var E = p(), F = [], G = null, H = q().filter(function (M) { return M < x - 0.3; }), I = H.length ? Math.max.apply(null, H) : 0;
C.forEach(function (M) {
var N = w + M[0] * A + M[1] * B, O = y - M[0] * B + M[1] * A, P = u.elementoAbaixo(E, N, O, x);
if (P) { F.push({ x: M[0], z: M[1], tipo: "pilarete", y: P.topo, ref: P.id }); if (!G && P.material === "concreto") G = P; }
});
var J = v.material === "grade" ? g(v.gradeH, 0.03) : g(v.t, 0.00635), K = C.map(function (M) { return [w + M[0] * A + M[1] * B, y - M[0] * B + M[1] * A]; }), L = [];
K.forEach(function (M, N) {
var O = K[(N + 1) % K.length], P = Math.hypot(O[0] - M[0], O[1] - M[1]); if (P < 0.2) return;
var Q = E.filter(function (R) { if (R.tipo !== "viga" || !R.seg || /do piso$/.test(R.caixa && R.caixa.metal ? R.caixa.metal.papel || "" : "") || Math.abs(R.topo - (x - J)) > 0.05) return false;
var S = R.seg[0], T = R.seg[1], U = T[0] - S[0], V = T[1] - S[1], W = Math.hypot(U, V); if (W < 0.2) return false;
var X = function (Z) { return Math.abs((Z[0] - S[0]) * V - (Z[1] - S[1]) * U) / W; }, Y = function (Z) { return ((Z[0] - S[0]) * U + (Z[1] - S[1]) * V) / (W * W); };
return X(M) < 0.06 && X(O) < 0.06 && Y(M) > -0.02 && Y(M) < 1.02 && Y(O) > -0.02 && Y(O) < 1.02; })[0];
if (Q) L.push({ lado: N, a: C[N], b: C[(N + 1) % C.length], ref: Q.id });
});
v.bordasExistentes = L;
v.apoios = F; if (!(g(v.cotaApoio, 0) > 0)) v.cotaApoio = j(I);
if (G && !(g(v.concEsp, 0) > 0)) { v.concEsp = G.esp; if (G.fck && !(g(v.concFck, 0) > 0)) v.concFck = G.fck; }
if (G) v.concPoly = G.poly;
return v;
},
refinarPiso: function (t) {
var u = d(), v = a.MetalAcessos; if (!u || !v || !v.avaliar || !a.AcoDimLivre || !t || t.estrutura === "nenhuma") return t;
var w = h(t), x = [];
for (var y = 0; y < 5; y++) {
var z = 0, A = u.gerar("piso", w, function () { return "rf" + (++z); }, {}); if (!A.ok) return t;
var B = v.avaliar(A), C = B && B.dimensionamento; if (!C || !B.estrutura) return w;
if (B.estrutura.aprovado) { if (x.length) w.refinado = x; return w; }
var D = C.verificacoes.filter(function (F) { return F.ok === false; }).map(function (F) { return F.nome || ""; }), E = false;
if (D.some(function (F) { return /Viga de borda/.test(F); })) { w.minBorda = g(w.minBorda, 0) + 1; E = true; }
if (D.some(function (F) { return /Viga intermediária/.test(F); })) { w.minInter = g(w.minInter, 0) + 1; E = true; }
if (D.some(function (F) { return /Pilarete/.test(F); })) { w.minPil = g(w.minPil, 0) + 1; E = true; }
if (!E) return w;
x.push("rodada " + (y + 1) + ": " + D.length + " verificação(ões) da Estrutura desenhada não passavam — perfis acima");
}
return w;
},
resolverPar: function (t, u, v) {
if (t === "piso") { var w = this.resolverPiso(u); return v === "criar" ? this.refinarPiso(w) : w; }
if (t === "guardacorpo" && u && u.fixacao !== "chapa" && u.fixacao !== "auto" && !u.fixacoes && c()) {
var x = c().elementoEm(p(), g(u.x0, 0), g(u.z0, 0), g(u.y0, 0), { tolH: 0.02, tolV: 0.06, tipos: ["laje"] });
if (x) { var y = h(u); y.fixacao = "chapa"; y.suporte = "concreto"; if (!(g(y.concEsp, 0) > 0)) y.concEsp = x.esp; if (x.fck && !(g(y.concFck, 0) > 0)) y.concFck = x.fck; return y; }
var z = c().elementoEm(p(), g(u.x0, 0), g(u.z0, 0), g(u.y0, 0), { tolH: 0.05, tolV: 0.10 });
if (z && z.material === "aco") { var A = h(u); A.suporte = "aco"; return A; }
return u;
}
if (t !== "escada" || !u || (!u.fixPe && !u.fixTopo)) return u;
var B = c(); if (!B) return u;
var C = h(u), D = B.topoDe(C); if (!D) return u;
var E = p(), F = D.dir, G = D.pe, H = D.topo, I = g(C.patamarTopo, 0) > 0.2 && C.patamarTopoFix ? g(C.patamarTopo, 0) : 0;
if (I) H = [H[0] + F[0] * I, H[1], H[2] + F[1] * I];
var J = B.elementoEm(E, G[0], G[2], G[1], { tolH: 0.05, tolV: 0.06 }); if (!J && B.maisProxima) { var K = B.maisProxima(E, G[0], G[2], G[1], { tolH: 0.30, tolV: 0.06 }); J = K ? K.el : null; }
var L = B.elementoEm(E, H[0] + F[0] * 0.15, H[2] + F[1] * 0.15, H[1], { tolH: 0.30, tolV: 0.06 }); if (!L && B.maisProxima) { var M = B.maisProxima(E, H[0] + F[0] * 0.15, H[2] + F[1] * 0.15, H[1], { tolH: 0.50, tolV: 0.10 }); L = M ? M.el : null; }
var N = B.fixacaoAuto({ apoioPe: J, chegada: L });
if (C.fixPe === "auto") C.fixPe = N.pe;
if (C.fixTopo === "auto") C.fixTopo = C.fixPe === "apoiada" && N.topo === "apoiada" ? "ancorada" : N.topo;
if (I && C.patamarTopoFix === "auto") C.patamarTopoFix = N.topo;
C.pecaTopo = L ? { id: L.id, tipo: L.tipo, material: L.material } : null;
var O = function (S) { return S ? { id: S.id, tipo: S.tipo, esp: S.esp, fck: S.fck, poly: S.poly, furos: S.furos || [], topo: S.topo, rotulo: (S.tipo === "laje" ? "Laje " : "Piso ") + S.id } : null; };
if (J && J.material === "concreto") C.concPe = O(J); else delete C.concPe;
if (L && L.material === "concreto") C.concTopo = O(L); else delete C.concTopo;
var P = u._aberturaTopo;
if (P && C.concTopo && P.el === C.concTopo.id) { if (P.contorno) C.concTopo.poly = P.contorno; if (P.furo) C.concTopo.furos = C.concTopo.furos.concat([P.furo]); }
if (C.fixTopo === "parafusada" && L && L.material === "aco") {
var Q = P && P.vigaNaBorda ? true : E.some(function (S) { if (S.tipo !== "viga" || !S.seg) return false; if (Math.abs(S.topo - (H[1] - (L.tipo === "piso" ? L.esp : 0))) > 0.06 && Math.abs(S.topo - H[1]) > 0.06) return false; var T = S.seg[0], U = S.seg[1], V = U[0] - T[0], W = U[1] - T[1], X = Math.sqrt(V * V + W * W); if (X < 0.1) return false; var Y = ((H[0] - T[0]) * V + (H[2] - T[1]) * W) / (X * X), Z = Math.abs((H[0] - T[0]) * W - (H[2] - T[1]) * V) / X; return Y > -0.02 && Y < 1.02 && Z < 0.12; });
C.supTopoSemViga = !Q;
} else delete C.supTopoSemViga;
var R = function (S) { if (!S || S.material !== "aco") return 0; if (S.tipo === "viga" && S.perfil && a.PerfisAco && PerfisAco.completo) { var T = PerfisAco.completo(S.perfil); if (T && T.tf) return T.tf; } return S.tipo === "piso" && S.esp < 0.025 ? j(S.esp * 1000) : 0; };
C.supPeT = R(J); C.supTopoT = R(L);
C.fixAuto = { pe: u.fixPe === "auto" ? N.motivoPe : null, topo: u.fixTopo === "auto" ? N.motivoTopo : null };
return C;
},
modo: function () {
var t = this;
return {
rotulo: "Puxar a linha (altura a vencer)", orto: true,
dica: function (u) {
var v = u.pts.length ? "Escada por linha: puxe até a escada caber (vermelho = não chegou; verde = cabe) e clique. Backspace volta o 1º ponto, Esc cancela."
: (u.par.sentidoLinha === "sobe" ? "Escada por linha: clique o PÉ da escada (ela sobe na direção que você puxar)." : "Escada por linha: clique o TOPO — a borda do piso/laje de cima (a escada desce na direção que você puxar).");
return v + " Encaixe e Orto da barra de baixo; no 3D ou na planta.";
},
ponto: function (u, v, w) {
if (!u.pts.length) { u.pts.push(v.slice()); o.st = null; w._dica(); if (w._3d) w._3d.redesenhar(); return true; }
var x = t.calcular(u, v);
if (!x || !x.ok) { var y = (x && x.motivo) || "não deu para calcular a escada"; k("Escada por linha: " + y); l(y, "aviso", 8000); return true; }
if (!x.alcancou) { k("Escada por linha: " + x.texto); r({ t: x.texto, s: "Puxe mais a linha — a escada só nasce quando vence a altura pela norma." }, "falta"); return true; }
var z = t.criar(u, x);
if (z && z.ok) { w._pos = null; r(null); var A = f(); try { if (A && A.editarArmar) A.editarArmar(null); } catch (B) {} }
return true;
},
previa: function (u, v, w) {
if (!u.pts.length) { r({ t: u.par.sentidoLinha === "sobe" ? "Clique o PÉ da escada" : "Clique o TOPO da escada (borda do piso de cima)", s: "Norma: " + String(u.par.norma || "nr12").toUpperCase().replace("NR12", "NR-12") }, ""); return null; }
var x = t.calcular(u, v); t.ultimaPrevia = x ? { ok: x.ok, alcancou: !!x.alcancou, texto: x.texto || x.motivo, L: x.L, Lmin: x.ajuste ? x.ajuste.Lmin : null, falta: x.ajuste ? x.ajuste.falta : null, H: x.ajuste ? x.ajuste.H : null, fonte: x.alt ? x.alt.fonte : null, chegada: x.alt && x.alt.chegada ? x.alt.chegada.id : null } : null;
if (!x || !x.ok) { r({ t: (x && x.motivo) || "—" }, "falta"); return null; }
if (!x.par) { r({ t: x.texto }, "falta"); return null; }
var y = t.semAbertura(u, x);
if (y) { t.ultimaPrevia.alcancou = false; t.ultimaPrevia.recusa = y; r({ t: "A escada não nasce aqui", s: y }, "falta"); }
else r({ t: x.texto, s: "Altura " + i(x.ajuste.H) + " m — " + (x.alt.fonte || "") + (x.ajuste.patamares ? " · patamar a cada " + i(c().hMaxDe(x.ajuste.norma, u.par.lanceMax)) + " m de altura (" + x.ajuste.ref.split(";")[0] + ")" : "") + (x.alt.chegada && u.par.abrirPiso !== false ? " · chega no " + (x.alt.chegada.tipo === "laje" ? "laje " : "piso ") + x.alt.chegada.id : "") }, x.alcancou ? "ok" : "falta");
var z = h(x.par); z.fixPe = ""; z.fixTopo = ""; z.ligacoes = false;
var A = 0, B = d().gerar("escada", z, function () { return "pl" + (++A); }, {});
if (!B.ok) return null;
if (!x.alcancou || y) B.corPrevia = "--vermelho";
return B;
},
pintar: function (u, v, w, x) {
if (!u.pts.length || !v) return;
var y = u.pts[0], z = t.ultimaPrevia, A = z && z.alcancou;
var B = x.linhas([y[0], y[1] + 0.02, y[2], v[0], v[1] + 0.02, v[2]], x.cor(A ? "--verde" : "--vermelho", A ? "#15803d" : "#c0392b"), 1);
if (B) x.grp.add(B);
if (z && z.Lmin && z.L > 0.05) {
var C = (v[0] - y[0]) / z.L, D = (v[2] - y[2]) / z.L, E = [y[0] + C * z.Lmin, y[1] + 0.02, y[2] + D * z.Lmin], F = [-D * 0.25, C * 0.25];
var G = x.linhas([E[0] - F[0], E[1], E[2] - F[1], E[0] + F[0], E[1], E[2] + F[1]], x.cor("--verde", "#15803d"), 1); if (G) x.grp.add(G);
}
},
voltar: function (u) { u.pts = []; t.ultimaPrevia = null; },
cancelar: function () { r(null); t.ultimaPrevia = null; }
};
},
semAbertura: function (t, u) {
var v = c(), w = u && u.alt ? u.alt.chegada : null; if (!v || !u || !u.alcancou || !w || t.par.abrirPiso === false) return null;
var x = a.PerfisAco && PerfisAco.completo ? PerfisAco.completo(u.par.longarina || "C200X17.1") : null;
var y = v.abertura({ geo: u, el: w, largura: u.par.largura, bLong: x && x.bf ? x.bf / 1000 : 0.06, folga: 0.10 });
if (y && !y.ok) return y.motivo;
if (y && y.precisa && w.tipo !== "laje" && !(w.tipo === "piso" && w.prontaId)) return "a escada passa pelo " + w.tipo + " " + w.id + ", que a tela não sabe abrir: abra a passagem à mão antes (ou desligue \"abrir o piso\")";
return null;
},
criar: function (t, u) {
var v = e(), w = d(), x = c(), y = f(); if (!v || !w || !x || !y || !y.editarLote) return null;
var z = h(u.par); delete z.sentidoLinha;
var A = [], B = [], C = null, D = u.alt ? u.alt.chegada : null, E = [], F = null;
if (D && t.par.abrirPiso !== false) {
var G = a.PerfisAco && PerfisAco.completo ? PerfisAco.completo(z.longarina || "C200X17.1") : null;
C = x.abertura({ geo: u, el: D, largura: z.largura, bLong: G && G.bf ? G.bf / 1000 : 0.06, folga: 0.10 });
if (C && C.ok && C.precisa) {
var H = this.abrir_(D, C, E);
if (H.ok) {
A.push(H.texto);
if (H.critico) { z.criticosExtra = [H.critico]; B.push(H.critico.replace(/^não verificado: /, "").replace(/ \(CRÍTICO\)$/, "")); }
z._aberturaTopo = { el: D.id, furo: C.modo === "furo" ? C.poly : null, contorno: C.modo === "recorte" ? C.contornoNovo : null, vigaNaBorda: D.tipo === "piso" };
F = this.guardaAbertura(D, C); if (F && F.ok) A.push("guarda-corpo em " + C.guarda.length + " lado(s) da abertura" + (F.n > 1 ? " (" + F.n + " trechos)" : ""));
if (D.tipo === "laje") B.push("a laje " + D.id + " ganhou " + (C.modo === "furo" ? "um furo" : "um recorte") + " de " + i(C.comprimento) + " × " + i(C.largura) + " m — verifique a laje com a abertura (armadura de borda do furo) no projeto de concreto");
} else { this.recusa = H.motivo; k("Escada por linha: " + H.motivo); l("A escada NÃO foi criada: " + H.motivo, "aviso", 12000); r({ t: "A escada não foi criada", s: H.motivo }, "falta"); return { ok: false, motivo: H.motivo }; }
} else if (C && !C.ok) { this.recusa = C.motivo; k("Escada por linha: " + C.motivo); l("A escada NÃO foi criada: " + C.motivo, "aviso", 12000); r({ t: "A escada não foi criada", s: C.motivo }, "falta"); return { ok: false, motivo: C.motivo }; }
}
this.recusa = null;
var I = v.preparar("escada", z, {}, null);
if (!I || !I.ok) { l("Escada por linha: " + ((I && I.motivo) || "falhou"), "aviso", 9000); return I; }
var J = I.op.ops.slice().concat(E).concat(F && F.ok ? F.op.ops : []);
var K = { op: "lote", id: String(v.novoId()), origem: "metal-escada-linha", pedido: "Escada por linha" + (A.length ? " + abertura" : ""), ops: J };
if (!y.editarLote(K)) { l("O editor recusou a escada.", "erro"); return { ok: false }; }
var L = I.medidas && I.medidas.fixacao ? I.medidas.fixacao : null;
this.ultimo = { prontaId: I.prontaId, par: I.par, resumo: I.resumo, abertura: C && C.precisa ? { modo: C.modo, el: C.el, tipo: C.tipo, comprimento: C.comprimento, largura: C.largura, poly: C.poly, guarda: (C.guarda || []).length } : null, fixacao: L, avisos: B, extras: A, H: u.ajuste.H, n: u.ajuste.n, p: u.ajuste.p, Lmin: u.ajuste.Lmin, L: u.L, fixAuto: I.par.fixAuto || null };
var M = "Escada criada — " + I.resumo + (A.length ? " " + A.join("; ") + "." : "") + (B.length ? " Atenção: " + B.join("; ") : "") + " Ctrl+Z desfaz tudo.";
k(M); l(M, B.length ? "aviso" : "ok", 12000);
try { v.enquadrar(I); } catch (N) {}
return I;
},
abrir_: function (t, u, v) {
var w = e(), x = d();
if (t.tipo === "laje" && t.caixa) {
if (u.modo === "furo") { v.push({ op: "furo", id: t.id, furo: u.poly.map(function (T) { return { x: T[0], z: T[1] }; }) }); return { ok: true, texto: "furo de " + i(u.comprimento) + " × " + i(u.largura) + " m na laje " + t.id }; }
var y = h(t.caixa); y.contorno = u.contornoNovo.map(function (T) { return { x: T[0], z: T[1] }; }); delete y.area; delete y.volume;
v.push({ op: "apagar", id: t.id }, { op: "criar", id: t.id, caixa: y });
return { ok: true, texto: "recorte de " + i(u.comprimento) + " × " + i(u.largura) + " m na borda da laje " + t.id };
}
if (t.tipo === "piso" && t.prontaId) {
var z = w.pronta(t.prontaId);
if (z && z.tipo === "piso" && z.info && z.info.par) {
var A = x.parParaRefazer(z), B = g(A.giro, 0) * Math.PI / 180, C = Math.cos(B), D = Math.sin(B);
var E = function (T) { var U = T[0] - A.x0, V = T[1] - A.z0; return [j(U * C - V * D), j(U * D + V * C)]; };
var F = u.poly.map(E);
if (u.modo === "recorte" && !String(A.contorno || "").trim() && g(A.Lx, 0) > 0 && g(A.Lz, 0) > 0) {
var G = F.map(function (T) { return T[0]; }), H = F.map(function (T) { return T[1]; }), I = [Math.min.apply(null, G), Math.max.apply(null, G), Math.min.apply(null, H), Math.max.apply(null, H)], J = g(A.Lx, 0), K = g(A.Lz, 0), L = false;
if (I[0] > 1e-3 && I[0] < 0.5) { I[0] = -0.2; L = true; } if (I[1] < J - 1e-3 && I[1] > J - 0.5) { I[1] = J + 0.2; L = true; }
if (I[2] > 1e-3 && I[2] < 0.5) { I[2] = -0.2; L = true; } if (I[3] < K - 1e-3 && I[3] > K - 0.5) { I[3] = K + 0.2; L = true; }
if (L) {
F = [[I[0], I[2]], [I[1], I[2]], [I[1], I[3]], [I[0], I[3]]].map(function (T) { return [j(T[0]), j(T[1])]; });
u.guarda = (u.guarda || []).filter(function (T) { var U = E([(T[0][0] + T[1][0]) / 2, (T[0][1] + T[1][1]) / 2]); return !(U[0] > I[0] + 0.02 && U[0] < I[1] - 0.02 && U[1] > I[2] + 0.02 && U[1] < I[3] - 0.02); });
u.ampliado = true;
}
}
A.aberturas = (Array.isArray(A.aberturas) ? A.aberturas : []).concat([F]);
A.passagens = (Array.isArray(A.passagens) ? A.passagens : []).concat([F]);
try { var M = this.refinarPiso(this.resolverPiso(A)); if (M) A = M; } catch (T) {}
var N = w.preparar("piso", A, {}, z);
if (!N || !N.ok) return { ok: false, motivo: "o piso " + t.prontaId + " não refez com a abertura: " + ((N && N.motivo) || "") };
N.op.ops.forEach(function (T) { v.push(T); });
var O = null, P = a.MetalAcessos;
if (P && P.avaliar) { try { var Q = P.avaliar(N), R = Q && Q.dimensionamento; if (!R) O = "não verificado: o piso industrial " + t.prontaId + " refeito com o vão da escada — a Estrutura desenhada não avaliou (CRÍTICO)"; else if (R.status === "reprovado") { var S = R.verificacoes.filter(function (T) { return T.ok === false; })[0]; O = "não verificado: o piso industrial " + t.prontaId + " refeito com o vão da escada NÃO FECHA na Estrutura desenhada (" + (S ? String(S.nome).replace(/^Estrutura desenhada — /, "") : "reprovado") + ") — reforce o vigamento em volta do vão ou desenhe os apoios embaixo (CRÍTICO)"; } } catch (T) { O = "não verificado: o piso industrial " + t.prontaId + " refeito com o vão — a avaliação falhou (CRÍTICO)"; } }
return { ok: true, critico: O, texto: (u.modo === "recorte" ? "recorte de " : "abertura de ") + i(u.comprimento) + " × " + i(u.largura) + " m no piso industrial (refeito, com " + (u.modo === "recorte" ? "as vigas de borda no contorno novo" : "o vigamento da abertura") + ")" };
}
}
return { ok: false, motivo: "a escada chega no " + t.tipo + " " + t.id + " que não é laje por contorno nem piso industrial: abra a passagem à mão antes (ou desligue \"abrir o piso\")" };
},
guardaAbertura: function (t, u) {
var v = e(); if (!u.guarda || !u.guarda.length) return null;
var w = [], x = null;
u.guarda.forEach(function (A) { var B = x ? x[x.length - 1] : null; if (B && Math.hypot(A[0][0] - B[0], A[0][1] - B[1]) < 1e-3) x.push(A[1]); else { x = [A[0], A[1]]; w.push(x); } });
var y = this, z = w.map(function (A) { return y.guardaCadeia(t, A); }).filter(function (A) { return A && A.ok; });
if (!z.length) return null;
return { ok: true, n: z.length, op: { ops: z.reduce(function (A, B) { return A.concat(B.op.ops); }, []) } };
},
guardaCadeia: function (t, u) {
var v = e();
var w = u[0], x = { caminho: u.map(function (y) { return i(y[0] - w[0], 3) + " " + i(y[1] - w[1], 3); }).join("; "), x0: w[0], y0: t.topo, z0: w[1], giro: 0, norma: "nr12", usoGuarda: "industrial", fixacao: t.material === "concreto" ? "chapa" : "solda" };
return v.preparar("guardacorpo", x, {}, null);
},
fixacoesDoModelo: function () {
var t = e(), u = d(), v = c(), w = a.AcoAcessos; if (!t || !u || !v) return [];
var x = [];
t.prontas().forEach(function (y) {
if (y.tipo !== "escada" || !y.info || !y.info.par || (!y.info.par.fixPe && !y.info.par.fixTopo)) return;
var z = 0, A = u.gerar("escada", u.parParaRefazer(y), function () { return "mf" + (++z); }, {}); if (!A.ok) return;
var B = (A.medidas.dim && A.medidas.dim.itens || []).filter(function (C) { return C.tipo === "fixacao" || C.tipo === "pilarete"; });
B.forEach(function (C) {
var D = w ? w.dimensionar({ itens: [C] }) : null; if (!D) return;
var E = D.verificacoes.filter(function (G) { return !G.info; }), F = C.tipo === "fixacao" ? v.fixacao(C) : null;
x.push({ aConfirmar: F ? F.aConfirmar || null : null, escada: y.id, pecas: (y.pecas || []).slice(), desnivel: A.par.desnivel, ponta: C.tipo === "pilarete" ? "patamar" : C.ponta, modo: C.tipo === "pilarete" ? "pilarete" : C.modo, nome: C.nome || C.rotulo || (C.ponta === "topo" ? "Topo" : "Pé"), razao: D.razao, status: D.status, verificacoes: E, naoVerificados: D.naoVerificados, R: C.R || null, resumo: F ? F.resumo : (C.perfil + " — N = " + i(C.N, 2) + " kN, h = " + i(C.h, 2) + " m") });
});
});
return x;
},
pendenciasMemorial: function (t) {
return (Array.isArray(t) ? t : []).filter(function (u) { return u && u.status !== "aprovado"; }).map(function (u) {
var v = (u.naoVerificados || []).filter(function (x) { return /CRÍTICO/.test(x); })[0];
var w = u.status === "reprovado" ? "NÃO atende" : (u.aConfirmar ? "A CONFIRMAR — informe o fck da fundação (" + u.aConfirmar + ")" : "INCOMPLETO" + (v ? ": " + v : ""));
return "Fixação da escada " + u.escada + " (" + (u.nome || u.ponta) + "): " + w;
});
},
problemasFixacao: function (t) {
return (Array.isArray(t) ? t : []).filter(function (u) { return u && u.status !== "aprovado"; }).map(function (u) {
var v = (u.naoVerificados || []).filter(function (y) { return /CRÍTICO/.test(y); })[0], w = [], x = u.status === "reprovado";
if (x) w.push({ id: "abrir-escada", texto: "Abrir a escada para trocar a fixação ou o perfil" });
else if (u.aConfirmar) w.push({ id: "informar-fck", texto: "Informar o fck da fundação" });
else w.push({ id: "sem-acao", texto: v ? "refaça a verificação que falta: " + v : "a verificação crítica da fixação não foi feita" });
return { tipo: "escada-fixacao", gravidade: x ? "erro" : "aviso", titulo: "Fixação da escada " + u.escada + " (" + (u.nome || u.ponta) + ")",
texto: x ? "A fixação não atende (razão " + i(u.razao, 2) + ")." : (u.aConfirmar ? "A confirmar: falta o fck da fundação (" + u.aConfirmar + ")." : "Incompleta" + (v ? ": " + v : ".")),
pecas: (u.pecas || []).slice(), escada: u.escada, solucoes: w };
});
},
acoesFixacao: function (t) {
if (!t) return false;
if (t.id === "informar-fck") return !!(a.MetalCalcLivreUI && a.MetalCalcLivreUI.irParaFck);
if (t.id === "abrir-escada") return !!(e() && e().pronta && e().dialogo);
return false;
},
corrigirFixacao: function (t, u) {
if (t === "informar-fck" && a.MetalCalcLivreUI && a.MetalCalcLivreUI.irParaFck) return a.MetalCalcLivreUI.irParaFck();
if (t === "abrir-escada" && e() && u) {
var v = e().pronta(u.escada); if (!v) return false;
if (a.ProblemaCard) a.ProblemaCard.mostrarNo3D(u.pecas);
return e().dialogo(v.tipo, { alvo: v });
}
return false;
},
secaoMemorial: function (t, u) {
var v = Array.isArray(u) ? u : this.fixacoesDoModelo(); if (!v.length || typeof t !== "string") return t;
var w = function (D) { return String(D == null ? "" : D).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
var x = { pe: "pé", topo: "topo", patamar: "patamar" }, y = (c() && c().ROT) || {};
var z = v.map(function (D) { return "<tr><td>" + w(D.escada) + " (" + i(D.desnivel) + " m)</td><td>" + w(x[D.ponta] || D.ponta) + "</td><td>" + w(y[D.modo] || D.modo) + "</td><td>" + w(D.resumo) + "</td><td>" + (D.R ? i(D.R.V, 2) + " / " + i(D.R.H, 2) : "—") + "</td><td>" + i(D.razao, 2) + "</td><td>" + (D.status === "aprovado" ? '<span class="ok">atende</span>' : '<span class="falha">' + (D.status === "incompleto" ? "INCOMPLETO" + (D.aConfirmar ? " — A CONFIRMAR: informe o fck da fundação" : "") : "NÃO atende") + "</span>") + "</td></tr>"; }).join("");
var A = v.map(function (D) { return "<p><b>" + w(D.nome) + "</b> (" + w(D.escada) + ")</p><table class=\"t compacta\"><thead><tr><th>Verificação</th><th>Norma / item</th><th>Razão</th></tr></thead><tbody>" + D.verificacoes.map(function (E) { return "<tr><td>" + w(E.nome) + "</td><td>" + w(E.item) + "</td><td>" + i(E.razao, 2) + (E.ok === false ? ' <span class="falha">não passa</span>' : "") + "</td></tr>"; }).join("") + "</tbody></table>" + (D.naoVerificados.length ? "<ul>" + D.naoVerificados.map(function (E) { return "<li>" + w(E) + "</li>"; }).join("") + "</ul>" : ""); }).join("");
var B = '<section class="sec" id="sec-fixacao-escadas"><h2><span class="num">E</span>Fixação das escadas (pé, topo, pés de apoio e pilaretes dos patamares)</h2>' +
"<p>A fixação de cada escada do modelo, dimensionada com os esforços DA PRÓPRIA ESCADA: peso próprio + sobrecarga de escadas (NBR 6120:2019, Tabela 10) e a força do guarda-corpo (Tabela 12), γ da NBR 8800, Tabela 1. Reações pela envoltória das duas hipóteses de apoio da longarina (pé fixo ou topo fixo); numa ponta APOIADA, V = W/2 e a horizontal vai toda para a outra ponta. A estrutura desenhada recebe a escada pelas longarinas (cartão Escadas).</p>" +
'<table class="t compacta"><thead><tr><th>Escada</th><th>Ponta</th><th>Fixação</th><th>Arranjo</th><th>V / H por longarina (kN)</th><th>Razão</th><th>Situação</th></tr></thead><tbody>' + z + "</tbody></table>" + A + "</section>";
var C = t.indexOf('<section class="sec" id="sec-pesos"');
return C >= 0 ? t.slice(0, C) + B + t.slice(C) : t.replace(/<\/body>/i, B + "</body>");
},
registrar: function () { if (!this.pronto()) return false; e().registrarModo(b, this.modo()); return true; }
};
a.MetalEscadaLinhaUI = s;
try { if (s.pronto()) s.registrar(); } catch (t) {}
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
