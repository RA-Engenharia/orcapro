/*RA:1f2472a19e7c570c9aefad9b10dc1d75:0aec51cbf16c17dbee44328c8cf660af*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(require("./blocokpranchas.js"), require("./bimdxf.js"), require("./prancha.js"));
else a.BlocokDxf = b(a.BlocokPranchas, a.BimDxf, a.Prancha);
})(typeof self !== "undefined" ? self : this, function (a, b, c) {
"use strict";
function d(j, k) { var l = +j; return isFinite(l) ? l : (k == null ? 0 : k); }
function e(j) { return j == null ? "" : String(j); }
function f(j, k) { return e(j).length * 0.86 * k; }
function g(j, k, l, m) { var n = [], o; for (o = 0; o < m; o++) n.push([j + l * Math.cos(2 * Math.PI * o / m), k + l * Math.sin(2 * Math.PI * o / m)]); return n; }
function h(j, k) {
var l = j._geo, m = l.papel.h, n = a.PADRAO.layers;
var o = b.daFolha(j._pr, j._folhaPr, l, {}, { empresa: k.empresa && typeof k.empresa === "object" ? k.empresa : null, logo: !!k.logo });
Object.keys(n).forEach(function (q) { o.especificar(q, n[q].pena, n[q].lt || "CONTINUOUS", n[q].aci); });
function p(q) { return m - q; }
j.entidades.forEach(function (q) {
var r, s = q.c;
if (q.t === "L") { r = o.linha(s, q.p[0], p(q.p[1]), q.p[2], p(q.p[3])); if (r && q.lt) r.lt = q.lt; }
else if (q.t === "P") { r = o.poli(s, q.pts.map(function (x) { return [x[0], p(x[1])]; }), q.f); if (r && q.lt) r.lt = q.lt; }
else if (q.t === "C") {
o.circulo(s, q.x, p(q.y), q.r);
if (q.cheio) { if (q.r >= 0.7) o.hachura(s, [g(q.x, p(q.y), q.r, 12)], Math.max(0.12, q.r / 4)); else o.circulo(s, q.x, p(q.y), q.r / 2); }
} else if (q.t === "H") o.hachura(s, [q.pts.map(function (x) { return [x[0], p(x[1])]; })], q.esp);
else if (q.t === "FP") o.hachura(s, [q.pts.map(function (x) { return [x[0], p(x[1])]; })], 0, true);
else if (q.t === "F") o.hachura(s, [[[q.x, p(q.y)], [q.x + q.w, p(q.y)], [q.x + q.w, p(q.y + q.h)], [q.x, p(q.y + q.h)]]], 0, true);
else if (q.t === "T") {
var t = q.w != null ? q.w : f(q.s, q.h), u = q.x, v = q.y, w = q.al === "C";
if (!w && q.al === "D") { if (q.ang) v = v + t; else u = u - t; }
o.texto(s, u, p(v), q.h * 0.7, q.s, q.ang ? 90 : 0, w);
}
});
return o;
}
function i(j, k) {
var l = k || {}, m = [];
if (!b || !b.novoDoc) return { ok: false, arquivos: [], avisos: ["Motor de DXF (js/bimdxf.js) não carregado."] };
var n = a.gerar(j, l);
if (!n.ok) return { ok: false, arquivos: [], avisos: n.avisos };
var o = typeof global !== "undefined" ? global : (typeof self !== "undefined" ? self : this);
if (o && !o.Prancha && c) o.Prancha = c;
var p = [];
n.folhas.forEach(function (r) {
var s;
try { s = h(r, l); } catch (u) { m.push("Folha " + r.numero + ": " + (u && u.message ? u.message : u)); return; }
(s.avisos || []).forEach(function (u) { m.push("Folha " + r.numero + ": " + u); });
var t = r.numero.replace(/[^A-Za-z0-9_-]+/g, "_") + "-" + r.id + ".dxf";
p.push({ nome: t, texto: b.escrever(s), folha: r.numero, titulo: r.titulo });
});
var q = b.DWG ? { disponivel: !!b.DWG.disponivel, motivo: e(b.DWG.motivo) } : { disponivel: false, motivo: "" };
if (!q.disponivel) m.push("DWG nativo indisponível no sistema: abrir o DXF no AutoCAD e Salvar como DWG. " + q.motivo);
return { ok: p.length > 0, arquivos: p, avisos: n.avisos.concat(m), dwg: q, pranchas: n };
}
return { gerar: i, folhaParaDxf: h };
});
