/*RA:e17bf61b1d180b99e2e020356a09d508:21351e5d71509b2232c38fe92c11d404*/
(function (a) {
"use strict";
function b(j, k) {
if (a[j]) return a[j];
if (typeof require === "function") { try { return require(k); } catch (l) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d(j) { return Array.isArray(j) ? j : []; }
function e(j, k) { if (j == null || j === "") return k; var l = Number(j); return isFinite(l) ? l : k; }
var f = 0.15;
function g(j) {
var k = null; try { k = c() && c().membro ? c().membro(j) : null; } catch (o) { k = null; }
if (k && k.P0 && k.X && isFinite(k.L)) { var l = k.P0[2], m = l + k.X[2] * k.L; if (isFinite(l) && isFinite(m)) return { z0: Math.min(l, m), z1: Math.max(l, m), eixo: true }; }
if (j && j.cz != null && isFinite(Number(j.cz))) { var n = Number(j.cz); return { z0: n, z1: n, eixo: false }; }
return null;
}
function h(j, k, l) {
var m = e(l && l.tol, f), n = d(j), o = null, p;
for (p = 0; p < n.length; p++) if (String(n[p].id) === String(k)) { o = n[p]; break; }
if (!o) return { ok: false, ids: [], motivo: "Selecione uma peça de aço do pórtico (dois cliques no 3D)." };
if (o.tipo !== "metal" && o.tipo !== "viga" && o.tipo !== "pilar") return { ok: false, ids: [], motivo: "A peça selecionada não é de aço (perfil, chapa ou pilar/viga de aço)." };
if (o.portico) {
var q = n.filter(function (v) { return v.portico && String(v.portico) === String(o.portico); }).map(function (v) { return String(v.id); });
var r = null; n.forEach(function (v) { if (!r && v.portico === o.portico && v.porticoInfo) r = v.porticoInfo; });
return { ok: true, ids: q, criterio: "portico", rotulo: r && r.tipo ? String(r.tipo) : "", referencia: String(o.portico), motivo: "" };
}
var s = g(o);
if (!s) return { ok: false, ids: [], motivo: "Não consegui a posição da peça para achar o plano do pórtico." };
if (s.eixo && s.z1 - s.z0 > m) return { ok: false, ids: [], motivo: "Esta peça corre ao longo do comprimento do galpão (terça, corrente, contravento ou viga de fechamento): não pertence a um pórtico. Selecione um banzo, diagonal, montante ou pilar do pórtico." };
var t = (s.z0 + s.z1) / 2, u = [];
n.forEach(function (v) {
if (v.tipo !== "metal" && v.tipo !== "viga" && v.tipo !== "pilar") return;
var w = g(v); if (!w) return;
if (Math.abs(w.z0 - t) <= m && Math.abs(w.z1 - t) <= m) u.push(String(v.id));
});
return { ok: true, ids: u, criterio: "plano", rotulo: "Z = " + (Math.round(t * 100) / 100).toString().replace(".", ",") + " m", plano: { z: t, tol: m }, referencia: "", motivo: "" };
}
var i = { TOL: f, grupoDoPortico: h, zs: g };
a.MetalVistaPortico = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
