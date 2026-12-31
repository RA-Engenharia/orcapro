/*RA:b748910d78d7f6b52e073dc6b5032504:1f5f2c8d75b9090cdf04bbaad4b8ffbf*/
(function (a) {
"use strict";
var b = 9.80665;
var c = b / 1000;
var d = {
forca: { nome: "força", interna: "kN",
unidades: { "kN": 1, "N": 0.001, "kgf": c, "tf": b },
seletor: ["kN", "kgf", "tf"], tecnicas: ["kgf", "tf"] },
momento: { nome: "momento", interna: "kN·m",
unidades: { "kN·m": 1, "kN·cm": 0.01, "N·m": 0.001, "N·mm": 1e-6, "kgf·m": c, "kgf·cm": c / 100, "tf·m": b, "tf·cm": b / 100 },
seletor: ["kN·m", "kgf·m", "tf·m"], tecnicas: ["kgf·m", "tf·m"] },
linear: { nome: "força por comprimento", interna: "kN/m",
unidades: { "kN/m": 1, "N/m": 0.001, "N/mm": 1, "kgf/m": c, "kgf/mm": b, "tf/m": b },
seletor: ["kN/m", "kgf/m", "tf/m"], tecnicas: ["kgf/m", "tf/m"] },
superficie: { nome: "força por área (carga, pressão)", interna: "kN/m²",
unidades: { "kN/m²": 1, "kPa": 1, "N/m²": 0.001, "Pa": 0.001, "kgf/m²": c, "tf/m²": b },
seletor: ["kN/m²", "kgf/m²", "tf/m²"], tecnicas: ["kgf/m²", "tf/m²"] },
tensao: { nome: "tensão", interna: "MPa",
unidades: { "MPa": 1, "N/mm²": 1, "kN/cm²": 10, "GPa": 1000, "kgf/cm²": b / 100, "kgf/mm²": b, "tf/cm²": b * 10 },
seletor: ["MPa", "kN/cm²", "kgf/cm²"], tecnicas: ["kgf/cm²", "kgf/cm²"] },
peso: { nome: "peso específico", interna: "kN/m³",
unidades: { "kN/m³": 1, "N/m³": 0.001, "kgf/m³": c, "tf/m³": b },
seletor: ["kN/m³", "kgf/m³", "tf/m³"], tecnicas: ["kgf/m³", "tf/m³"] },
momentoLinear: { nome: "momento por comprimento", interna: "kN·m/m",
unidades: { "kN·m/m": 1, "kgf·m/m": c, "tf·m/m": b },
seletor: ["kN·m/m", "kgf·m/m", "tf·m/m"], tecnicas: ["kgf·m/m", "tf·m/m"] }
};
var e = "Conversão pela convenção do quilograma-força: g = 9,80665 m/s² (gravidade padrão), 1 kgf = 9,80665 N, 1 tf = 1000 kgf = 9,80665 kN; 1 kN/m² = 1 kPa = 101,97 kgf/m²; 1 MPa = 10,197 kgf/cm². O cálculo foi feito em kN, kN·m, kN/m² e MPa (SI); a conversão é só de leitura.";
var f = {};
function g(v) {
return String(v == null ? "" : v).replace(/ /g, " ").trim()
.replace(/\s*([·*×.⋅∙])\s*/g, "·").replace(/\s+/g, "·")
.replace(/\^?2(?![\d])/g, "²").replace(/\^?3(?![\d])/g, "³")
.replace(/·?\/·?/g, "/").toLowerCase();
}
function h(v, w, x) { v.forEach(function (y) { f[g(y)] = { unidade: w, aviso: x || null }; }); }
(function () {
Object.keys(d).forEach(function (x) { Object.keys(d[x].unidades).forEach(function (y) { h([y], y); }); });
var v = "“kg” foi lido como quilograma-força (kgf): 1 kgf = 9,80665 N.";
var w = "“t” foi lido como tonelada-força (tf): 1 tf = 9,80665 kN.";
h(["kgf", "kgf·", "kg-f", "kilograma-força", "quilograma-força", "quilogramas-força"], "kgf");
h(["kg", "quilo", "quilos", "kilo", "kilos", "quilograma", "quilogramas"], "kgf", v);
h(["tf", "t-f", "tonelada-força", "toneladas-força"], "tf");
h(["t", "ton", "tonelada", "toneladas"], "tf", w);
h(["kn", "kilonewton", "quilonewton", "quilonewtons", "kilonewtons"], "kN");
h(["n", "newton", "newtons"], "N");
h(["knm", "kn·m", "kn-m", "kn m"], "kN·m");
h(["kncm", "kn·cm"], "kN·cm");
h(["kgfm", "kgf·m", "kgf-m", "kgf m"], "kgf·m");
h(["kgm", "kg·m", "kg-m", "kg m"], "kgf·m", v);
h(["kgfcm", "kgf·cm"], "kgf·cm");
h(["kgcm", "kg·cm"], "kgf·cm", v);
h(["tfm", "tf·m", "tf-m", "tf m"], "tf·m");
h(["tm", "t·m", "t-m", "t m"], "tf·m", w);
h(["kg/m"], "kgf/m", v); h(["t/m"], "tf/m", w);
h(["kg/m²", "kg/m2"], "kgf/m²", v); h(["t/m²", "t/m2"], "tf/m²", w);
h(["kg/cm²", "kg/cm2"], "kgf/cm²", v); h(["kg/mm²"], "kgf/mm²", v);
h(["kg/m³", "kg/m3"], "kgf/m³", v); h(["t/m³", "t/m3"], "tf/m³", w);
h(["kg·m/m"], "kgf·m/m", v); h(["t·m/m"], "tf·m/m", w);
h(["kpa"], "kPa"); h(["mpa"], "MPa"); h(["gpa"], "GPa"); h(["pa"], "Pa");
h(["mpa", "n/mm²", "n/mm2"], "MPa");
})();
var i = {};
Object.keys(d).forEach(function (v) { Object.keys(d[v].unidades).forEach(function (w) { if (!i[w]) i[w] = v; }); });
i["kPa"] = "superficie";
function j(v) {
var w = g(v); if (!w) return null;
var x = f[w]; if (!x) return null;
var y = i[x.unidade]; if (!y) return null;
return { grandeza: y, unidade: x.unidade, fator: d[y].unidades[x.unidade], aviso: x.aviso };
}
function k(v) {
var w = String(v == null ? "" : v).replace(/[\s ]/g, "").replace(/[−–]/g, "-");
if (!/^[+-]?(\d[\d.,]*|[.,]\d+)$/.test(w)) return NaN;
var x = 1; if (w.charAt(0) === "-") { x = -1; w = w.slice(1); } else if (w.charAt(0) === "+") w = w.slice(1);
var y = w.indexOf(",") >= 0, z = w.indexOf(".") >= 0, A;
if (y && z) {
var B = w.lastIndexOf(",") > w.lastIndexOf(".") ? "," : ".", C = B === "," ? "." : ",";
var D = w.split(B); if (D.length !== 2) return NaN;
if (!new RegExp("^\\d{1,3}(\\" + C + "\\d{3})*$").test(D[0])) return NaN;
A = Number(D[0].split(C).join("") + "." + D[1]);
} else if (y) {
if (w.split(",").length !== 2) return NaN;
A = Number(w.replace(",", "."));
} else if (z) {
if (/^\d{1,3}(\.\d{3})+$/.test(w) && !/^0\./.test(w)) A = Number(w.replace(/\./g, ""));
else if (w.split(".").length === 2) A = Number(w);
else return NaN;
} else A = Number(w);
return isFinite(A) ? x * A : NaN;
}
function l(v, w, x) {
x = x || {}; if (v == null || !isFinite(v)) return "—";
var y = w == null ? 2 : w, z = Math.abs(v).toFixed(y).split("."), A = z[0].replace(/\B(?=(\d{3})+(?!\d))/g, x.semMilhar ? "" : ".");
var B = y ? z[1] : ""; if (x.aparar && B) { B = B.replace(/0+$/, ""); }
var C = v < 0 && Number(z.join(".")) !== 0;
return (C ? (x.menos || "−") : "") + A + (B ? "," + B : "");
}
function m(v) { return !!d[v]; }
function n(v, w, x) {
if (!m(w)) return { ok: false, motivo: "Grandeza desconhecida: " + w };
var y = d[w], z = String(v == null ? "" : v).replace(/ /g, " ").trim();
if (!z) return { ok: false, vazio: true, motivo: "Vazio." };
var A = /^([+\-−–]?\s*(?:\d[\d.,]*|[.,]\d+))\s*(.*)$/.exec(z);
if (!A) return { ok: false, motivo: "“" + z + "” não é um número." };
var B = k(A[1]); if (!isFinite(B)) return { ok: false, motivo: "“" + A[1].trim() + "” não é um número válido." };
var C = A[2].trim(), D, E = null;
if (!C) {
D = x && y.unidades[x] != null ? x : y.interna;
} else {
var F = j(C);
if (!F) return { ok: false, motivo: "Unidade “" + C + "” não reconhecida (use " + y.seletor.join(", ") + ")." };
if (F.grandeza !== w || y.unidades[F.unidade] == null) {
var G = d[F.grandeza];
return { ok: false, recusada: true, motivo: "“" + F.unidade + "” é unidade de " + (G ? G.nome : F.grandeza) + "; este campo é de " + y.nome + " (" + y.seletor.join(", ") + ")." };
}
D = F.unidade; E = F.aviso;
}
return { ok: true, valor: B * y.unidades[D], unidade: D, numero: B, aviso: E, interna: y.interna };
}
function o(v, w, x) { var y = n(v, w, x); return y.ok ? y.valor : null; }
function p(v, w, x, y) {
var z = d[w]; if (!z || !isFinite(v)) return NaN;
var A = z.unidades[x || z.interna], B = z.unidades[y || z.interna];
if (A == null || B == null) return NaN;
return v * A / B;
}
function q(v, w) {
var x = Math.abs(w);
if (/^(kgf|N|Pa)/.test(v) && !/^N\/mm²/.test(v)) return x >= 100 ? 0 : x >= 10 ? 1 : 2;
return x >= 10000 ? 0 : x >= 1000 ? 1 : (x >= 0.1 || x === 0) ? 2 : x >= 0.01 ? 3 : 4;
}
function r(v, w) {
var x = d[w]; if (!x) return null;
var y = x.tecnicas, z = Math.abs(p(v, w, x.interna, y[0]));
return z >= 999.995 ? y[1] : y[0];
}
function s(v, w, x, y) {
y = y || {}; var z = d[w]; if (!z || v == null || !isFinite(v)) return "—";
var A = x === "tecnica" ? r(v, w) : (x || z.interna);
var B = p(v, w, z.interna, A); if (!isFinite(B)) return "—";
var C = y.casas != null ? y.casas : q(A, B);
return l(B, C, y) + (y.semUnidade ? "" : " " + A);
}
function t(v, w, x) {
x = x || {}; var y = d[w]; if (!y || v == null || !isFinite(v)) return "—";
return s(v, w, y.interna, { casas: x.casas != null ? x.casas : 2, menos: x.menos }) + " (" + s(v, w, "tecnica", { menos: x.menos }) + ")";
}
var u = {
G: b, GRANDEZAS: d, NOTA_BASE: e, GRANDEZA_DE: i,
ler: n, valor: o, converter: p, lerNumero: k, numeroBR: l,
formatar: s, formatarDuplo: t, tecnica: r, casasAuto: q,
unidadeDe: j, normSimbolo: g
};
a.Unidades = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
