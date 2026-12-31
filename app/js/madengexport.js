/*RA:5433b58d3760647eb866b7137221242d:b41b8b08b038dac5087543f8f18085b4*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) { } } return null; }
function c() { return b("MadEngSaidas", "./madengsaidas.js"); }
function d(m, n) { return [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]]; }
function e(m, n) { return c().br(m, n); }
function f(m) { return String(m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = ["0.00 0.25 0.42", "0.44 0.37 0.28", "0.25 0.47 0.09", "0.66 0.60 0.41", "0.60 0.60 0.65", "0.75 0.35 0.20", "0.30 0.50 0.70", "0.55 0.40 0.60"];
function h(m, n, o) {
if (m.malha) {
var p = o.length / 3, q; for (q = 0; q < m.malha.v.length; q++) o.push(m.malha.v[q]); for (q = 0; q < m.malha.f.length; q++) n.push(m.malha.f[q] + p); return;
}
var r = m.receita, s = r.plano, t = s.o, u = s.u, v = s.v, w = d(u, v), x = r.altura, y = r.contorno.length, z = o.length / 3, q;
function A(I, J) { return [t[0] + u[0] * I[0] + v[0] * I[1] + w[0] * J, t[1] + u[1] * I[0] + v[1] * I[1] + w[1] * J, t[2] + u[2] * I[0] + v[2] * I[1] + w[2] * J]; }
var B = 0, C = 0; r.contorno.forEach(function (I) { B += I[0]; C += I[1]; }); B /= y; C /= y;
r.contorno.forEach(function (I) { var J = A(I, 0); o.push(J[0], J[1], J[2]); });
r.contorno.forEach(function (I) { var J = A(I, x); o.push(J[0], J[1], J[2]); });
var D = A([B, C], 0), E = A([B, C], x); o.push(D[0], D[1], D[2], E[0], E[1], E[2]);
var F = z + 2 * y, G = F + 1;
for (q = 0; q < y; q++) { var H = (q + 1) % y; n.push(F, z + H, z + q, G, z + y + q, z + y + H, z + q, z + H, z + y + H, z + q, z + y + H, z + y + q); }
}
function i(m, n) {
n = n || {};
var o = {}, p = [];
(m || []).forEach(function (w) { var x = c().corpoPeca(w); if (!x) return; (o[w.grupo] = o[w.grupo] || { itens: [] }).itens.push({ p: w, c: x }); if (p.indexOf(w.grupo) < 0) p.push(w.grupo); });
if (!p.length) return { ok: false, erro: "não há peça com corpo para exportar" };
var q = [], r = [], s = [], t = [], u = 0;
p.forEach(function (w, x) {
var y = [], z = []; o[w].itens.forEach(function (D) { h(D.c, z, y); });
var A = "g" + x, B = f(w), C = y.map(function (D) { return Math.round(D * 10000) / 10000; }); u += z.length / 3;
q.push('<geometry id="' + A + '" name="' + B + '"><mesh><source id="' + A + '-p"><float_array id="' + A + '-pa" count="' + C.length + '">' + C.join(" ") + '</float_array><technique_common><accessor source="#' + A + '-pa" count="' + C.length / 3 + '" stride="3"><param name="X" type="float"/><param name="Y" type="float"/><param name="Z" type="float"/></accessor></technique_common></source><vertices id="' + A + '-v"><input semantic="POSITION" source="#' + A + '-p"/></vertices><triangles material="m' + x + '" count="' + z.length / 3 + '"><input semantic="VERTEX" source="#' + A + '-v" offset="0"/><p>' + z.join(" ") + "</p></triangles></mesh></geometry>");
s.push('<effect id="e' + x + '"><profile_COMMON><technique sid="t"><lambert><diffuse><color>' + g[x % g.length] + ' 1</color></diffuse></lambert></technique></profile_COMMON></effect>');
r.push('<material id="m' + x + '" name="' + B + '"><instance_effect url="#e' + x + '"/></material>');
t.push('<node id="n' + x + '" name="' + B + ' (' + o[w].itens.length + ' peças)"><instance_geometry url="#' + A + '"><bind_material><technique_common><instance_material symbol="m' + x + '" target="#m' + x + '"/></technique_common></bind_material></instance_geometry></node>');
});
var v = '<?xml version="1.0" encoding="utf-8"?>\n<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1"><asset><contributor><authoring_tool>OrçaPRO — Estruturas de madeira</authoring_tool></contributor><unit name="meter" meter="1"/><up_axis>Y_UP</up_axis></asset>' +
"<library_effects>" + s.join("") + "</library_effects><library_materials>" + r.join("") + "</library_materials><library_geometries>" + q.join("") + '</library_geometries><library_visual_scenes><visual_scene id="cena" name="' + f(n.projeto || "Estrutura de madeira") + '">' + t.join("") + '</visual_scene></library_visual_scenes><scene><instance_visual_scene url="#cena"/></scene></COLLADA>\n';
return { ok: true, texto: v, grupos: p.length, pecas: p.reduce(function (w, x) { return w + o[x].itens.length; }, 0), triangulos: u, nomesGrupos: p };
}
var j = [[/^T\d/, "TERCAS"], [/^V\d/, "VIGAS_V"], [/^P\d/, "PILARES"], [/^ES\d/, "ESCORAS"], [/^BL/, "BLOQUEADORES"], [/^VG/, "VERGAS"], [/^TR/, "TRAVESSAS"], [/^PD/, "PENDURAIS"]];
function k(m, n) {
n = n || {};
var o = (m && m.fonte && m.fonte.pecas) || [], p = {}, q = [], r = {}, s = [], t = [];
var u = o.filter(function (C) { return /^P\d/.test(C.id) && C.p0; });
if (!u.length) return { ok: false, erro: "a fonte não tem pilares: sem referência de origem para o CYPE" };
var v = Math.min.apply(null, u.map(function (C) { return C.p0[0]; })), w = Math.min.apply(null, u.map(function (C) { return C.p0[1]; })), x = 0;
function y(C) { var D = [Math.round((C[0] - v) * 1000), Math.round((C[1] - w) * 1000), Math.round(C[2] * 1000)].join("|"); if (!r[D]) { r[D] = { id: ++x, c: [C[0] - v, C[1] - w, C[2]] }; s.push(r[D]); } return r[D].id; }
j.forEach(function (C) {
var D = o.filter(function (K) { return C[0].test(K.id) && K.p0 && K.p1 && K.secao; });
if (!D.length) return;
var E = {}, F = D.map(function (K) { var L = y(K.p0), M = y(K.p1); E[L] = 1; E[M] = 1; return K.id.replace(/[^\w]/g, "_") + " " + L + " " + M; });
var G = Object.keys(E).map(Number).sort(function (K, L) { return K - L; }), H = {}; s.forEach(function (K) { H[K.id] = K; });
var I = ["NUDOS"]; G.forEach(function (K) { var L = H[K].c; I.push(K + " X=" + L[0].toFixed(4) + " Y=" + L[1].toFixed(4) + " Z=" + L[2].toFixed(4)); });
I.push("BARRAS"); F.forEach(function (K) { I.push(K); });
p["c3d_" + C[1] + ".txt"] = { texto: I.join("\r\n") + "\r\n", latin1: true };
var J = D[0].secao; q.push([C[1], D.length, J.tipo === "circ" ? "D" + Math.round(J.d * 100) : J.tipo === "perfil" ? Math.round(J.b * 100) + "x variavel" : Math.round(J.b * 100) + "x" + Math.round(J.h * 100)]);
});
p["series_materiais.csv"] = { texto: ["etiqueta;barras;secao_cm;material_no_CYPE;classe_no_sistema"].concat(q.map(function (C) { return C.join(";") + ";MLC GL24h - escolher a madeira equivalente no CYPE (nomenclatura NBR 7190:1997) e conferir;GL24h (EN 14080)"; })).join("\r\n") + "\r\n", latin1: true };
var z = m.reacoes || {}, A = Object.keys(z).sort().map(function (C) { var D = z[C]; return "- " + C + ": N máx " + e(D.Nmax, 1) + " kN · N mín " + e(D.Nmin, 1) + " kN · H máx " + e(D.Hmax, 1) + " kN · M máx " + e(D.Mmax, 1) + " kN·m"; });
var B = ["# Roteiro — " + ((n.obra && n.obra.nome) || "obra") + " (madeira engenharada) no CYPE 3D", "",
"Recurso exclusivo: reservar o CYPE na RA-Central (`travar`) antes e `destravar` depois (skill cype-motor).", "",
"## 1. Geometria", "- Origem no pé do pilar de menor X e Y; Z = cota. Unidades m / kN.", "- Geometria → Importar → Ficheiro de texto, um arquivo por etiqueta: " + Object.keys(p).filter(function (C) { return /^c3d_/.test(C); }).join(", ") + " (latin-1, CRLF; nós repetidos se fundem pela coordenada).",
"- " + s.length + " nós. A viga V de altura variável entra como UMA barra pelo eixo: lançar a seção variável à mão (perfil no memorial e na folha E04).", "",
"## 2. Séries e materiais", "- Ver `series_materiais.csv`: o CYPE usa a nomenclatura da NBR 7190:1997; o sistema verifica pela 7190-1:2022 — diferença de η é esperada.", "",
"## 3. Apoios e liberações", "- Pilares engastados na base com mola de rotação (rigidez do memorial); topo do pilar rotulado na V; escoras e bloqueadores rotulados nas pontas; fita só tração.", "",
"## 4. Cargas", "- Peso próprio pelo CYPE; telha, lambri, sobrecarga e vento (ortogonal, oblíquo, beiral, abertura dominante): valores e combinações no memorial (seções 2 a 4). Lançar por hipótese.", "",
"## 5. Depois de calcular", "- Comparar as reações na base com o sistema (esperado até 10 %):", A.join("\n")];
p["ROTEIRO_CYPE.md"] = { texto: B.join("\n"), latin1: false };
if (!q.length) t.push("nenhuma barra estrutural na fonte");
return { ok: true, arquivos: p, series: q, nos: s.length, avisos: t };
}
var l = { gerarDae: i, pacoteCype: k };
a.MadEngExport = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
