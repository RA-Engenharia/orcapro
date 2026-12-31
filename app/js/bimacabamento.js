/*RA:f7898249a206d2d20b593df73cf30f21:3ebae92db53cef257037841c882e6891*/
(function (a) {
"use strict";
function b(v, w) {
if (a[v]) return a[v];
if (typeof require === "function") { try { return require(w); } catch (x) {} }
return null;
}
function c(v, w) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : w; }
function d(v) { return typeof v === "number" && isFinite(v); }
function e(v) { return Array.isArray(v) ? v : []; }
function f(v) { return Math.round(v * 1e4) / 1e4; }
function g(v) { return v == null ? "" : String(v); }
function h(v, w, x, y) { return Math.max(0, Math.min(w, y) - Math.max(v, x)); }
var i = 0.05;
var j = {
areaPiso: { un: "m2", rotulo: "Área de piso (face a face)" },
rodape: { un: "m", rotulo: "Rodapé (perímetro − portas)" },
areaParede: { un: "m2", rotulo: "Área de parede (por face, − vãos)" },
areaTeto: { un: "m2", rotulo: "Área de teto (ou do forro)" },
pecasPiso: { un: "un", rotulo: "Peças de piso (paginação)" },
pecasParede: { un: "un", rotulo: "Peças de revestimento (paginação)" }
};
var k = [
{ id: "piso", acab: "piso", campo: "acabPiso", rotulo: "Piso", medida: "areaPiso", classes: ["piso", "piso_externo", "pintura_piso"] },
{ id: "contrapiso", acab: "piso", campo: null, rotulo: "Contrapiso", medida: "areaPiso", classes: ["contrapiso"] },
{ id: "rodape", acab: "base", campo: "acabBase", rotulo: "Rodapé", medida: "rodape", classes: ["rodape"] },
{ id: "parede", acab: "parede", campo: "acabParede", rotulo: "Parede", medida: "areaParede", classes: ["revestimento_parede", "pintura_parede", "massa_unica", "chapisco", "gesso", "estucamento"] },
{ id: "teto", acab: "forro", campo: "acabForro", rotulo: "Teto", medida: "areaTeto", classes: ["pintura_teto", "forro", "gesso"] }
];
var l = [
{ id: "piso", campo: "acabPiso", nome: "Acabamento do piso", medida: "areaPiso" },
{ id: "base", campo: "acabBase", nome: "Acabamento base", medida: "rodape" },
{ id: "parede", campo: "acabParede", nome: "Acabamento da parede", medida: "areaParede" },
{ id: "forro", campo: "acabForro", nome: "Acabamento do forro", medida: "areaTeto" }
];
function m(v) { for (var w = 0; w < k.length; w++) if (k[w].id === v) return k[w]; return null; }
function n(v) {
if (!v) return null;
for (var w = 0; w < k.length; w++) if (k[w].rotulo === v.rotulo && k[w].medida === v.medida) return k[w];
for (var x = 0; x < k.length; x++) if (k[x].medida === v.medida && (!v.acab || k[x].acab === v.acab)) return k[x];
return null;
}
function o(v, w) {
if (!v) return null;
if (v.tipo === "pilar") { var x = v.basePilar != null ? c(v.basePilar, 0) : c(v.cy, 0) - c(v.altura, 0) / 2; return { y0: x, y1: x + c(v.altura, 0) }; }
var y = w && w.frameDe ? w.frameDe(v) : null;
return y ? { y0: y.y0, y1: y.y1 } : null;
}
function p(v) { return d(v.area) ? v.area : (v.calc && d(v.calc.area) ? v.calc.area : null); }
function q(v, w, x) {
var y = null;
if (x && typeof x.forroDe === "function") { try { y = x.forroDe(w); } catch (B) { y = null; } }
if (y) { var z = p(y); return z != null && z > 0 ? { id: y.id != null ? String(y.id) : null, ids: y.id != null ? [String(y.id)] : [], area: z } : null; }
var A = e(v && v.forros).filter(function (B) { return B && B.ok !== false && B.ambienteId != null && String(B.ambienteId) === String(w.id) && p(B) > 0; });
if (!A.length) return null;
return { id: A[0].id != null ? String(A[0].id) : null, ids: A.map(function (B) { return String(B.id); }), area: A.reduce(function (B, C) { return B + p(C); }, 0) };
}
function r(v, w) {
var x = w.x1 - w.x0, y = w.z1 - w.z0, z = Math.sqrt(x * x + y * y); if (!(z > 0)) return null;
var A = x / z, B = y / z;
function C(F, G) { return Math.abs((F - w.x0) * B - (G - w.z0) * A); }
if (C(v.x0, v.z0) > 1e-3 || C(v.x1, v.z1) > 1e-3) return null;
var D = (v.x0 - w.x0) * A + (v.z0 - w.z0) * B, E = (v.x1 - w.x0) * A + (v.z1 - w.z0) * B;
return [Math.min(D, E), Math.max(D, E)];
}
function s(v, w) {
w = w || {};
var x = b("BimArq", "./bimarq.js"), y = b("BimEdit", "./bimedit.js");
var z = w.vaos || (y && y.vaosDasParedes && typeof w.avaliarFam === "function" ? y.vaosDasParedes(v, w.avaliarFam) : {});
var A = {}; e(v && v.caixas).forEach(function (G) { if (G && G.id != null) A[String(G.id)] = G; });
var B = {}, C = {}, D = [];
var E = v && v.rodapeSpecs ? b("BimRodape", "./bimrodape.js") : null, F = {};
if (E) { try { if (!v.rodapes) E.derivar(v, z); F = E.porAmbiente(v); } catch (G) { F = {}; } }
e(v && v.ambientes).forEach(function (G) {
if (!G || G.id == null) return;
var H = G.calc || {}, I = { id: String(G.id), nome: g(G.nome) || "Ambiente", estado: H.estado || "naoDelimitado", areaPiso: null, rodape: null, areaParede: null, areaTeto: null,
tetoFonte: null, perimetroParedes: null, portas: [], areaParedeBruta: null, areaVaos: null, altura: d(H.altura) ? H.altura : null, lados: [], avisos: [] };
B[I.id] = I;
if (I.estado !== "delimitado" || !d(H.areaFace)) {
I.avisos.push(I.estado === "redundante" ? "ambiente redundante: a região já é de outro ambiente — sem quantidade (nada é contado duas vezes)"
: "ambiente não delimitado: sem quantidade (feche a região com paredes, pilares ou separador de ambiente)");
return;
}
var J = c(H.base, 0), K = c(H.topo, J);
I.areaPiso = f(H.areaFace);
if (e(G.partesPiso).length) {
var L = b("BimRevestCena", "./bimrevestcena.js"), M = null;
try { M = L && L.areasDoPiso ? L.areasDoPiso(G) : null; } catch (V) { M = null; }
if (M) {
I.areaPisoBase = f(M.resto); I.partesPiso = M.partes.map(function (V) { return { id: V.id, material: V.material, codigo: V.codigo, area: f(V.area) }; });
I.partesPiso.forEach(function (V) { if (!(V.area > 0)) I.avisos.push("a parte do piso \"" + V.material + "\" ficou fora do cômodo ou toda embaixo de outra: confira o desenho"); });
} else { I.areaPisoBase = null; I.partesPiso = []; I.avisos.push("não foi possível medir as partes delimitadas do piso: piso pendente"); }
}
var N = q(v, G, w);
I.areaTeto = f(N ? N.area : H.areaFace); I.tetoFonte = N ? "forro" : "ambiente"; if (N) { I.forroId = N.id; if (N.ids.length > 1) I.forroIds = N.ids; }
var O = 0, P = 0, Q = 0, R = 0, S = 0;
e(H.lados).forEach(function (V) {
var W = V.fonte || {}, X = c(V.comprimento, 0);
var Y = { tipo: W.tipo || "?", id: W.id != null ? String(W.id) : null, face: W.face || null, x0: V.x0, z0: V.z0, x1: V.x1, z1: V.z1,
comprimento: f(X), altura: 0, areaBruta: 0, vaos: [], area: 0, rodape: 0 };
I.lados.push(Y);
if (Y.tipo !== "parede" && Y.tipo !== "pilar") return;
Y.chave = Y.tipo === "parede" ? "parede:" + Y.id + ":" + (Y.face || "?") : "pilar:" + Y.id;
var Z = A[Y.id], _ = o(Z, x);
var $ = _ ? h(J, K, _.y0, _.y1) : Math.max(0, K - J);
var aa = C[Y.chave], ba = 0;
if (aa) aa.trechos.forEach(function (pa) { var qa = r(Y, pa); var ra = r(pa, pa); if (qa && ra) ba += h(qa[0], qa[1], ra[0], ra[1]); });
if (ba > 1e-3) {
Y.duplicado = f(ba);
I.avisos.push("a face " + Y.chave + " já é de outro ambiente (" + aa.ambientes.join(", ") + "): o trecho repetido não conta de novo");
return;
}
var ca = 0, da = 0;
if (Y.tipo === "parede" && Z && x && x.frameDe && z[Y.id] && e(z[Y.id].aceitos).length) {
var ea = x.frameDe(Z), fa = x.aLocal(ea, Y.x0, Y.z0)[0], ga = x.aLocal(ea, Y.x1, Y.z1)[0], ha = Math.min(fa, ga), ia = Math.max(fa, ga);
var ja = Z.arco ? b("BimCurva", "./bimcurva.js") : null, ka = ja ? ja.modelo(Z) : null, la = null;
if (ka && ka.ok && ka.arco) {
var ma = ka.local([Y.x0, Y.z0])[0], na = ka.local([Y.x1, Y.z1])[0];
ha = Math.min(ma, na); ia = Math.max(ma, na);
la = ka.rho(((Y.face === "fora") !== !!Z.inverterFaces ? -1 : 1) * ka.t / 2);
}
if (Y.face === "fora" || Y.face === "dentro") z[Y.id].aceitos.forEach(function (pa) {
var qa;
if (la) { var ra = ka.R * Math.asin(Math.min(1, c(pa.largura, pa.x1 - pa.x0) / 2 / la)); qa = h(ha, ia, c(pa.t, 0) - ra, c(pa.t, 0) + ra) * la / ka.R; }
else qa = h(ha, ia, pa.x0, pa.x1);
if (!(qa > 1e-6)) return;
var sa = ea.y0 + c(pa.y0, 0), ta = ea.y0 + c(pa.y1, 0), ua = h(J, K, sa, ta);
var va = sa <= J + i && ta > J + i;
var wa = { id: pa.id, largura: f(qa), altura: f(ua), area: f(qa * ua), piso: va };
if (va && !la && ia > ha) {
var xa = Math.max(ha, pa.x0), ya = Math.min(ia, pa.x1), za = (xa - ha) / (ia - ha), Aa = (ya - ha) / (ia - ha);
if (fa > ga) { za = 1 - za; Aa = 1 - Aa; }
wa.p0 = [f(Y.x0 + (Y.x1 - Y.x0) * za), f(Y.z0 + (Y.z1 - Y.z0) * za)]; wa.p1 = [f(Y.x0 + (Y.x1 - Y.x0) * Aa), f(Y.z0 + (Y.z1 - Y.z0) * Aa)];
}
if (pa.nicho) {
if (pa.nicho.face !== Y.face) return;
var Ba = c(pa.nicho.prof, 0), Ca = ea.y0 + c(Z.altura, 0);
var Da = c(Z.comprimento, 0) / 2, Ea = function (Ha) { return Ha >= ha - 1e-6 && (Ha < ia - 1e-6 || (ia >= Da - 1e-6 && Ha <= ia + 1e-6)) ? 1 : 0; };
var Fa = Ea(c(pa.x0, 0)) + Ea(c(pa.x1, 0));
var Ga = Fa * ua * Ba + qa * Ba * ((ta < Ca - 1e-6 && ta <= K + 1e-9 ? 1 : 0) + (c(pa.y0, 0) > 1e-6 && sa >= J - 1e-9 ? 1 : 0));
wa.area = f(-Ga); wa.nicho = true; da -= Ga;
if (va) ca += qa;
Y.vaos.push(wa);
return;
}
Y.vaos.push(wa);
da += qa * ua;
if (va) { ca += qa; I.portas.push({ id: pa.id, parede: Y.id, largura: f(qa) }); }
});
}
Y.altura = f($); Y.areaBruta = f(X * $); Y.area = f(Math.max(0, X * $ - da)); Y.rodape = f(Math.max(0, X - ca));
O += X; P += Math.max(0, X - ca); Q += X * $; R += Math.max(0, X * $ - da); S += da;
var oa = C[Y.chave] || (C[Y.chave] = { chave: Y.chave, tipo: Y.tipo, id: Y.id, face: Y.face, area: 0, comprimento: 0, ambientes: [], trechos: [] });
oa.area += Math.max(0, X * $ - da); oa.comprimento += X; if (oa.ambientes.indexOf(I.id) < 0) oa.ambientes.push(I.id);
oa.trechos.push({ x0: Y.x0, z0: Y.z0, x1: Y.x1, z1: Y.z1 });
});
I.perimetroParedes = f(O); I.rodape = f(P);
if (F[I.id]) { I.rodapeCalculado = I.rodape; I.rodape = f(F[I.id].comprimento); I.rodapeFonte = "peca"; I.rodapePecas = F[I.id].trechos; } I.areaParedeBruta = f(Q); I.areaParede = f(R); I.areaVaos = f(S);
var T = G.params ? b("BimPaginacao", "./bimpaginacao.js") : null;
if (T && T.resumoAmbiente) {
var U = null;
try { U = T.resumoAmbiente(v, G, { niveis: w.niveis, vaos: z }); } catch (V) { U = null; }
if (U) {
I.paginacao = U;
if (U.piso && U.piso.pecas != null && U.piso.estado !== "semContorno") I.pecasPiso = U.piso.pecas;
if (U.paredes.length) I.pecasParede = U.pecasParede;
}
}
});
Object.keys(C).forEach(function (G) { var H = C[G]; H.area = f(H.area); H.comprimento = f(H.comprimento); delete H.trechos; });
Object.keys(B).forEach(function (G) { if (!B[G].avisos.length) delete B[G].avisos; });
return { porId: B, porFace: C, avisos: D };
}
function t(v, w) {
if (!v || v.estado !== "delimitado") return "sem quantidade (" + (v && v.estado === "redundante" ? "redundante" : "não delimitado") + ")";
var x = typeof w === "function" ? w : function (z) { return String(Math.round(z * 100) / 100).replace(".", ","); };
var y = e(v.partesPiso).length ? " (" + x(v.areaPisoBase) + " m² no acabamento geral e " + v.partesPiso.map(function (z) { return x(z.area) + " m² " + z.material; }).join(", ") + ")" : "";
return "Piso " + x(v.areaPiso) + " m²" + y + " · Rodapé " + x(v.rodape) + " m · Parede " + x(v.areaParede) + " m² · Teto " + x(v.areaTeto) + " m²" + (v.tetoFonte === "forro" ? " (forro)" : "");
}
var u = {
MEDIDAS: j, ITENS: k, ACABS: l, TOL_PISO: i,
itemPorId: m, itemDoServico: n,
quantidades: s,
doAmbiente: function (v, w, x) { return s(v, x).porId[String(w)] || null; },
resumoTexto: t,
ambienteNoPonto: function (v, w) {
if (!w || !d(Number(w.x)) || !d(Number(w.z))) return null;
function x(z) {
var A = Number(w.x), B = Number(w.z), C = false;
for (var D = 0, E = z.length - 1; D < z.length; E = D++) {
var F = z[D], G = z[E];
if (((F.z > B) !== (G.z > B)) && (A < (G.x - F.x) * (B - F.z) / (G.z - F.z) + F.x)) C = !C;
}
return C;
}
var y = null;
e(v && v.ambientes).some(function (z) {
var A = z && z.calc; if (!A || A.estado !== "delimitado" || e(A.contorno).length < 3) return false;
if (!x(A.contorno) || e(A.furos).some(function (B) { return e(B).length >= 3 && x(B); })) return false;
y = z; return true;
});
return y;
},
opAplicar: function (v, w, x) {
var y = b("BimEdit", "./bimedit.js");
if (v == null || v === "") return { ok: false, motivo: "Escolha um ambiente." };
var z = { servicos: y && y.limparServicosAmbiente ? y.limparServicosAmbiente(w) : [] };
Object.keys(x || {}).forEach(function (B) {
if (!l.some(function (D) { return D.campo === B; })) return;
var C = x[B]; z[B] = C == null || String(C).trim() === "" ? null : String(C).trim().slice(0, 120);
});
var A = { op: "ajustarAmbiente", id: v, campos: z };
if (y && y.opAmbienteValida && !y.opAmbienteValida(A)) return { ok: false, motivo: "Serviço do ambiente com formato inválido." };
return { ok: true, op: A };
}
};
a.BimAcabamento = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
