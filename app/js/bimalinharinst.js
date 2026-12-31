/*RA:e15af57213f9b5c915f3f7a5218be082:b240ee1e8d4f809b7034dc55930d49ef*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimInstArr", "./biminstarr.js"); }
function e() { return b("HidKit", "./hidkit.js"); }
function f(u) { return Array.isArray(u) ? u : []; }
function g(u, v) { var w = Number(u); return isFinite(w) ? w : v; }
function h(u) { return Math.round(u * 10000) / 10000; }
function i(u, v) { return { x: u, z: v }; }
function j(u, v) { var w = u.x - v.x, x = u.z - v.z; return Math.sqrt(w * w + x * x); }
var k = {
meiaCruz: 0.25,
vertical: 0.02,
folgaTrava: 0.0001,
tempoCadeado: 10000
};
var l = {
GEO: k,
contexto: null,
_ctx: function () {
if (l.contexto) return l.contexto;
var u = a.BIM;
return u ? { avaliar: function (v, w, x) { return u.familiaAvaliar(v, w, x); }, ops: u.editarOps ? u.editarOps() : [], kitLigado: !!(a.HidKitUI && (a.HidKitUI._sincAuto ? a.HidKitUI._sincAuto() : a.HidKitUI.ligado)) } : {};
},
ehInst: function (u, v) {
var w = u && u.instalacoes; if (!w || v == null) return null;
if (f(w.trechos).some(function (x) { return x.id === v; })) return "trecho";
if (f(w.pecas).some(function (x) { return x.id === v; })) return "peca";
if (f(w.acessorios).some(function (x) { return x.id === v; })) return "acessorio";
return null;
},
linhas: function (u, v) {
var w = [], x = k.meiaCruz, y = u && u.instalacoes;
function z(B, C, D, E) { E = E || i(1, 0); var F = i(-E.z, E.x); w.push({ a: i(B.x - E.x * x, B.z - E.z * x), b: i(B.x + E.x * x, B.z + E.z * x), id: C, k: D }, { a: i(B.x - F.x * x, B.z - F.z * x), b: i(B.x + F.x * x, B.z + F.z * x), id: C, k: D }); }
if (y) {
f(y.trechos).forEach(function (B) {
if (j(B.p1, B.p2) > k.vertical) w.push({ a: i(B.p1.x, B.p1.z), b: i(B.p2.x, B.p2.z), id: B.id, k: "eixo-tubo" });
else z(B.p1, B.id, "eixo-tubo");
});
f(y.pecas).forEach(function (B) {
z(B, B.id, "eixo-peca");
var C = (c() && c().PECAS[B.peca]) || {}, D = g(C.r, g(C.w, 0) / 2);
if (D > 0) [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].forEach(function (E) { w.push({ a: i(B.x + E[0] * D, B.z + E[1] * D), b: i(B.x + E[2] * D, B.z + E[3] * D), id: B.id, k: "face-peca" }); });
});
}
f(u && u.familias).forEach(function (B) {
if (!B || !B.famId || !isFinite(g(B.x, NaN))) return;
var C = g(B.rotY, 0), D = i(Math.cos(C), -Math.sin(C));
z(i(g(B.x, 0), g(B.z, 0)), B.id, "eixo-familia", D);
});
var A = c();
if (A && A.conectoresDoEstado) { try { A.conectoresDoEstado(u, v).forEach(function (B) { if (B.famInst != null) z(B, B.famInst, "conector"); }); } catch (B) {} }
return w;
},
alinhar: function (u, v, w, x) {
var y = l.ehInst(u, v), z = l._ctx(), A = d(), B = { x: h(w.x), y: 0, z: h(w.z) };
if (y === "acessorio") return { erro: "Alinhar: o registro anda com o tubo dele — alinhe o tubo." };
var C = a.HidKitUI;
if (y === "peca" && C && C.religarDepois) {
var D = C.religarDepois(v, function (N) { var O = f(N.instalacoes && N.instalacoes.pecas).filter(function (P) { return P.id === v; })[0]; return O ? [{ op: "mover", id: v, cx: h(O.x + B.x), cz: h(O.z + B.z) }] : []; });
if (D && D.length) return { op: l._lote(D, "Alinhar " + v), refeito: true };
}
if (y === "trecho" || y === "peca") {
var E = l._ligado(u, y === "peca" ? { op: "mover", id: v, cx: h(l._centro(u, v).x + B.x), cz: h(l._centro(u, v).z + B.z) } : l._opTubo(u, v, B), z);
if (E) return E;
if (!A) return { erro: "Alinhar: o motor do arraste (js/biminstarr.js) não carregou." };
var F = l._arrastar(u, z.avaliar, [v], B);
if (!F.ok) return { erro: "Alinhar: " + (F.erro || (f(F.conflitos)[0] || {}).texto || "a rede não acompanha esse movimento") };
return { op: l._lote(F.ops, "Alinhar " + v), avisos: F.avisos };
}
if (!x || !x.famId) return null;
var G = c(), H = [], I = G ? G.TOL + G.TOL_CONECTOR : 0;
try { H = G ? G.conectoresDe(z.avaliar ? z.avaliar(x.famId, x.tipoId, x.inst) : null, { id: x.id, x: x.x, y: x.y, z: x.z, rotY: x.rotY }) : []; } catch (N) { H = []; }
var J = f(u.instalacoes && u.instalacoes.trechos).filter(function (N) { return H.some(function (O) { return [N.p1, N.p2].some(function (P) { return Math.abs(P.x - O.x) + Math.abs(P.y - O.y) + Math.abs(P.z - O.z) <= I * 2; }); }); }).map(function (N) { return N.id; });
var K = e(), L = false;
if (K && z.ops) { var M = K.kitsDoModelo(z.ops); L = !!(M[String(x.id)] && M[String(x.id)].vivos.length); }
return { familia: true, presos: J, d: B, kit: L };
},
comFamilia: function (u, v, w) {
var x = b("BimEdit", "./bimedit.js"), y = d(), z = l._ctx(), A = a.HidKitUI;
var B = v.ids && v.ids.length === 1 ? v.ids[0] : null;
if (B != null && A && A.religarDepois) {
var C = A.religarDepois(B, function () { return [v]; });
if (C && C.length) return { op: l._lote(C, "Alinhar " + B), refeito: true };
}
var D = B != null && A && A.refazerBarAoMover ? A.refazerBarAoMover(B, v) : null;
if (D && D.length) return { op: l._lote(D, "Alinhar " + B), refeito: true };
var E = w && w.presos && w.presos.length ? l._ligado(u, v, z) : null; if (E) return E;
if (!w || !w.presos.length || !x || !y) return { op: v };
var F = x.aplicar(f(z.ops).concat([v]));
var G = l._arrastar(F, z.avaliar, w.presos, w.d);
if (!G.ok) return { op: v, avisos: ["os tubos ligados não acompanharam: " + (G.erro || "conflito na rede") + " — confira as pontas"] };
return { op: l._lote([v].concat(G.ops), "Alinhar " + (v.ids || []).join(",")), avisos: G.avisos };
},
_ligado: function (u, v, w) {
var x = b("HidLigado", "./hidligado.js"); if (!x || !v) return null;
var y = null; try { y = x.acompanhar({ estado: u, ops: f(w.ops), op: v, avaliar: w.avaliar, kitLigado: w.kitLigado }); } catch (z) { y = null; }
return y && y.ok ? { op: y.op, avisos: y.avisos } : null;
},
_centro: function (u, v) { return f(u.instalacoes && u.instalacoes.pecas).filter(function (w) { return w.id === v; })[0] || { x: 0, z: 0 }; },
_opTubo: function (u, v, w) { var x = f(u.instalacoes && u.instalacoes.trechos).filter(function (y) { return y.id === v; })[0]; return x ? { op: "mover", id: v, cx: h((x.p1.x + x.p2.x) / 2 + w.x), cz: h((x.p1.z + x.p2.z) / 2 + w.z) } : null; },
_arrastar: function (u, v, w, x) {
var y = d(), z = null, A = ["manter", "aceitar", "mudarSaida"];
for (var B = 0; B < A.length; B++) {
z = y.arrastar(u, v, w, x, { confirmar: true, inclinacao: A[B] });
if (z.ok) { if (B) z.avisos = f(z.avisos).concat([A[B] === "aceitar" ? "a inclinação a jusante ficou menor (dentro da mínima do DN) para caber" : "a cota da saída desceu para caber a inclinação"]); return z; }
}
return z;
},
_lote: function (u, v) {
if (u.length === 1) return u[0];
return { op: "lote", id: "al" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), origem: "modificar", pedido: v, ops: u };
}
};
function m(u, v) {
var w, x;
w = f(u && u.caixas); for (x = 0; x < w.length; x++) if (w[x] && w[x].id === v) return { c: i(g(w[x].cx, 0), g(w[x].cz, 0)), r: g(w[x].rotY, 0) };
w = f(u && u.familias); for (x = 0; x < w.length; x++) if (w[x] && w[x].id === v) return { c: i(g(w[x].x, 0), g(w[x].z, 0)), r: g(w[x].rotY, 0) };
var y = u && u.instalacoes;
w = f(y && y.pecas); for (x = 0; x < w.length; x++) if (w[x] && w[x].id === v) return { c: i(w[x].x, w[x].z), r: 0 };
w = f(y && y.trechos); for (x = 0; x < w.length; x++) if (w[x] && w[x].id === v) { var z = w[x]; return { c: i(z.p1.x, z.p1.z), r: j(z.p1, z.p2) > k.vertical ? -Math.atan2(z.p2.z - z.p1.z, z.p2.x - z.p1.x) : 0 }; }
w = f(u && u.eixos); for (x = 0; x < w.length; x++) if (w[x] && w[x].id === v) { var A = w[x]; return { c: i(g(A.x0, 0), g(A.z0, 0)), r: -Math.atan2(g(A.z1, 0) - g(A.z0, 0), g(A.x1, 0) - g(A.x0, 0)) }; }
return null;
}
function n(u, v) { var w = u.x - v.c.x, x = u.z - v.c.z, y = Math.cos(v.r), z = Math.sin(v.r); return i(h(w * y - x * z), h(w * z + x * y)); }
function o(u, v) { var w = Math.cos(v.r), x = Math.sin(v.r); return i(v.c.x + u.x * w + u.z * x, v.c.z - u.x * x + u.z * w); }
function p(u, v) { var w = m(u, v.id); return w ? { id: v.id, a: n(v.a, w), b: n(v.b, w) } : null; }
function q(u, v) { var w = m(u, v.id); return w ? { id: v.id, a: o(v.a, w), b: o(v.b, w) } : null; }
l.travaOp = function (u, v, w, x) {
if (!v || !w || v.id == null || w.id == null) return null;
var y = p(u, v), z = p(u, w); if (!y || !z) return null;
return { op: "travaAlinhar", id: x || ("tv" + Date.now().toString(36)), ref: y, alvo: z };
};
l.violadas = function (u) {
var v = [];
f(u && u.travas).forEach(function (w) {
var x = q(u, w.ref), y = q(u, w.alvo); if (!x || !y) return;
var z = x.b.x - x.a.x, A = x.b.z - x.a.z, B = Math.sqrt(z * z + A * A); if (!(B > 1e-9)) return;
var C = ((y.a.x - x.a.x) * A - (y.a.z - x.a.z) * z) / B;
if (Math.abs(C) > k.folgaTrava) v.push({ trava: w, ref: x, alvo: y, d: C });
});
return v;
};
l._len = null; l._ocupado = false;
l.conferir = function (u) {
var v = a.BIM, w = a.BimPrecisao; if (!v || !v.editarOps || !v.editarLote || !w || l._ocupado) return 0;
var x = v.editarOps().length, y = l._len; l._len = x;
if (y == null || x !== y + 1) return 0;
var z = v.editarOps()[x - 1]; if (z && z.origem === "trava") return 0;
var A = l.violadas(u); if (!A.length) return 0;
var B = [];
A.forEach(function (C) { var D = w.opAlinhar(u, C.ref, C.alvo); if (D && D.op) { if (D.op.op === "lote") D.op.ops.forEach(function (E) { B.push(E); }); else B.push(D.op); } });
if (!B.length) return 0;
l._ocupado = true;
try { v.editarLote({ op: "lote", id: "trava" + Date.now().toString(36), origem: "trava", pedido: "Manter alinhado (cadeado)", ops: B }); } finally { l._ocupado = false; }
l._len = v.editarOps().length;
try { if (a.BimShell && a.BimShell.status) a.BimShell.status("Cadeado: " + A.map(function (C) { return C.trava.alvo.id; }).join(", ") + " acompanhou a referência (Ctrl+Z desfaz)."); } catch (C) {}
return A.length;
};
l.oferecerTrava = function (u, v, w) {
var x = a.document, y = a.BIM; if (!x || !y) { l._diag = "sem tela"; return false; }
var z = l.travaOp(u, v, w); if (!z) { l._diag = "sem linha local: " + (v && v.id) + " / " + (w && w.id); return false; }
var A = x.getElementById("al-cadeado");
if (!A) { A = x.createElement("button"); A.id = "al-cadeado"; A.type = "button"; A.className = "btn sm"; A.setAttribute("style", "position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:100000;min-height:32px;box-shadow:0 6px 18px rgba(0,0,0,.2)"); x.body.appendChild(A); }
A.textContent = "Cadeado: manter " + w.id + " alinhado a " + v.id;
A.title = "Trava o alinhamento: quando a referência andar, a peça acompanha (Ctrl+Z desfaz)";
A.style.display = "block";
A.onclick = function () {
A.style.display = "none";
var B = false; try { B = y.editarLote({ op: "lote", id: "tvl" + Date.now().toString(36), origem: "trava", pedido: "Cadeado", ops: [z] }); } catch (C) { B = false; }
l._len = y.editarOps ? y.editarOps().length : null;
try { if (a.BimShell && a.BimShell.status) a.BimShell.status(B ? "Cadeado: " + w.id + " fica alinhado a " + v.id + "." : "O editor recusou o cadeado."); } catch (C) {}
};
clearTimeout(l._tCad); l._tCad = setTimeout(function () { if (A) A.style.display = "none"; }, k.tempoCadeado);
return true;
};
(function () {
var u = b("BimEdit", "./bimedit.js"); if (!u || !u.estender) return;
u.estender({ nome: "travaAlinhar",
valida: function (v) { if (!v || v.op !== "travaAlinhar") return undefined; return v.id != null && (v.solto === true || !!(v.ref && v.alvo && v.ref.id != null && v.alvo.id != null && v.ref.a && v.ref.b && v.alvo.a && v.alvo.b)); },
aplicar: function (v, w) { if (!v || v.op !== "travaAlinhar") return false; var x = w.ext.travas || (w.ext.travas = {}); if (v.solto) delete x[v.id]; else x[v.id] = { id: v.id, ref: v.ref, alvo: v.alvo }; return true; },
fim: function (v, w) { var x = v.ext.travas || {}; w.travas = Object.keys(x).map(function (y) { return x[y]; }); } });
})();
function r() { try { var u = a.BimFita; if (u && u.ATALHOS_FX && !u.ATALHOS_FX.AL) u.ATALHOS_FX.AL = "alinhar"; } catch (v) {} }
var s = { AL: "alinhar", TA: "tracar-auto" };
function t() {
var u = a.document; if (!u || l._ouvindo) return; l._ouvindo = true;
var v = "", w = 0;
u.addEventListener("keydown", function (x) {
if (x.defaultPrevented || x.ctrlKey || x.metaKey || x.altKey || !/^[a-zA-Z]$/.test(x.key || "")) return;
var y = x.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(y.tagName || "") || y.isContentEditable || u.getElementById("modal-bg")) return;
var z = a.BimShell; if (!z || !z._raiz || !u.body.contains(z._raiz) || !z._raiz.getClientRects().length) return;
var A = Date.now(); v = (A - w < 1200 ? v : "") + x.key.toUpperCase(); w = A;
var B = s[v.slice(-2)]; if (!B) return;
var C = a.BimRibbon; if (!C || !C.comando || !C.comando(B)) return;
v = ""; x.preventDefault();
try { z.executar(B); } catch (D) {}
});
}
if (a.document) t();
l.atalhoAL = r;
r(); if (a.document && a.setTimeout) a.setTimeout(r, 0);
a.BimAlinharInst = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
