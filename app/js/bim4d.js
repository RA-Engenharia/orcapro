/*RA:b2aba9631059ea5c6f97a915bed7d8f0:77a54a2e81205d6bfc7f2bfa2dd1b256*/
(function (a) {
"use strict";
var b = {
IFCFOOTING: "fundacao", IFCPILE: "fundacao", IFCPILECAP: "fundacao",
IFCCOLUMN: "estrutura", IFCBEAM: "estrutura", IFCSLAB: "estrutura",
IFCMEMBER: "estrutura", IFCPLATE: "estrutura", IFCREINFORCINGBAR: "estrutura", IFCREINFORCINGELEMENT: "estrutura",
IFCWALL: "alvenaria", IFCWALLSTANDARDCASE: "alvenaria", IFCCURTAINWALL: "alvenaria",
IFCROOF: "cobertura",
IFCCOVERING: "revestimento",
IFCFLOWSEGMENT: "instalacoes", IFCPIPESEGMENT: "instalacoes", IFCDUCTSEGMENT: "instalacoes",
IFCCABLECARRIERSEGMENT: "instalacoes", IFCFLOWFITTING: "instalacoes", IFCFLOWTERMINAL: "instalacoes",
IFCWINDOW: "esquadrias", IFCDOOR: "esquadrias", IFCRAILING: "esquadrias",
IFCSTAIR: "estrutura", IFCSTAIRFLIGHT: "estrutura", IFCRAMP: "estrutura"
};
var c = ["preliminares", "demolicao", "terraplenagem", "fundacao", "estrutura",
"alvenaria", "cobertura", "impermeabilizacao", "instalacoes", "revestimento",
"esquadrias", "loucas", "pintura", "limpeza"];
var d = {
preliminares: "Preliminares", demolicao: "Demolição", terraplenagem: "Mov. de terra",
fundacao: "Fundação", estrutura: "Estrutura", alvenaria: "Alvenaria", cobertura: "Cobertura",
impermeabilizacao: "Impermeabilização", instalacoes: "Instalações", revestimento: "Revestimentos",
esquadrias: "Esquadrias", loucas: "Louças/Metais", pintura: "Pintura", limpeza: "Limpeza",
outros: "Outros"
};
var e = {
preliminares: "#64748b", fundacao: "#7c3aed", estrutura: "#2563eb", alvenaria: "#dc2626",
cobertura: "#0891b2", instalacoes: "#ca8a04", revestimento: "#16a34a", esquadrias: "#db2777",
pintura: "#f59e0b", limpeza: "#22c55e", outros: "#94a3b8"
};
function f(j) { var k = parseFloat(j); return isNaN(k) ? 0 : k; }
function g(j) { return String(j == null ? "" : j).trim().toLowerCase().replace(/\s+/g, " "); }
function h(j) { return (j && j.length) ? j : []; }
var i = {
TIPO_CAT: b, SEQUENCIA: c,
nomeCat: function (j) { return d[j] || j || "Outros"; },
corCat: function (j) { return e[j] || "#94a3b8"; },
catDoTipo: function (j) {
if (!j) return "outros";
var k = String(j).toUpperCase().replace(/[^A-Z0-9]/g, "");
if (k.indexOf("IFC") !== 0) k = "IFC" + k;
return b[k] || "outros";
},
_fases: function (j, k) {
var l = {};
var m, n;
if (k && k.length) {
for (m = 0; m < k.length; m++) {
n = k[m];
var o = n.categoria || "outros";
if (!l[o]) l[o] = { inicio: f(n.inicio), fim: f(n.fim) };
else { l[o].inicio = Math.min(l[o].inicio, f(n.inicio)); l[o].fim = Math.max(l[o].fim, f(n.fim)); }
}
}
var p = j.filter(function (x) { return !l[x]; });
if (p.length) {
var q = [], r;
for (r in l) if (l.hasOwnProperty(r)) q.push(l[r].fim - l[r].inicio);
var s = q.length ? (q.reduce(function (x, y) { return x + y; }, 0) / q.length) : 2;
if (!(s > 0)) s = 2;
var t = {}, u;
for (u in l) if (l.hasOwnProperty(u)) t[u] = 1;
p.forEach(function (x) { t[x] = 1; });
var v = Object.keys(t).sort(function (x, y) {
var z = c.indexOf(x), A = c.indexOf(y);
return (z < 0 ? 99 : z) - (A < 0 ? 99 : A);
});
var w = 0;
v.forEach(function (x) {
if (l[x]) { w = Math.max(w, l[x].fim); }
else { l[x] = { inicio: w, fim: w + s }; w += s; }
});
}
return l;
},
planejar: function (j, k) {
j = j || [];
var l = {}, m = {}, n = {}, o = {};
h(k).forEach(function (z) {
var A = g(z.codigo), B = g(z.nome), C = g(z.id);
if (A && !l[A]) l[A] = z;
if (B && !m[B]) m[B] = z;
if (C && !n[C]) n[C] = z;
if (z.categoria != null && z.categoria !== "") o[g(z.categoria)] = z.categoria;
});
function p(z) {
var A = g(z); if (!A) return null;
var B = l[A] || m[A] || n[A];
if (B) return { e: B, cat: B.categoria || null };
if (o[A]) return { e: null, cat: o[A] };
return null;
}
var q = {};
j.forEach(function (z) {
var A = z.etapa ? p(z.etapa) : null;
if (!A) q[i.catDoTipo(z.tipo)] = 1;
else if (!A.e && A.cat) q[A.cat] = 1;
if (String(z.fase || "").toLowerCase() === "demolir") q.demolicao = 1;
});
var r = i._fases(Object.keys(q), k);
var s = 0, t;
for (t in r) if (r.hasOwnProperty(t)) s = Math.max(s, r[t].fim);
h(k).forEach(function (z) { s = Math.max(s, f(z.fim)); });
if (!(s > 0)) s = 1;
var u = {};
var v = j.map(function (z) {
var A = z.etapa ? p(z.etapa) : null, B, C, D, E = false, F;
if (A && A.e) { B = A.e.categoria || i.catDoTipo(z.tipo); C = f(A.e.inicio); D = f(A.e.fim); E = true; }
else if (A && A.cat) { B = A.cat; F = r[B] || { inicio: 0, fim: s }; C = F.inicio; D = F.fim; E = true; }
else { B = i.catDoTipo(z.tipo); F = r[B] || { inicio: 0, fim: s }; C = F.inicio; D = F.fim; }
var G = String(z.fase || "").toLowerCase();
if (G === "existente") { C = 0; D = 0; }
else if (G === "demolir" || G === "demolicao") { G = "demolir"; F = r.demolicao || { inicio: 0, fim: 1 }; C = F.inicio; D = F.fim; }
if (!u[B]) u[B] = { inicio: C, fim: D, qtd: 0 };
else { u[B].inicio = Math.min(u[B].inicio, C); u[B].fim = Math.max(u[B].fim, D); }
u[B].qtd++;
return { id: z.id, tipo: z.tipo, cat: B, codOrc: z.codOrc || "", exato: E, fase: G || null, semInicio: C, semFim: D,
etapaId: (G !== "demolir" && A && A.e && A.e.id != null) ? A.e.id : null };
});
var w = Object.keys(u).map(function (z) {
return { cat: z, nome: i.nomeCat(z), cor: i.corCat(z), inicio: u[z].inicio, fim: u[z].fim, qtd: u[z].qtd };
}).sort(function (z, A) { return z.inicio - A.inicio || z.fim - A.fim; });
var x = h(k).map(function (z) { return { inicio: f(z.inicio), fim: f(z.fim), custo: f(z.custo) }; });
var y = x.reduce(function (z, A) { return z + A.custo; }, 0);
return { elementos: v, semanas: s, fases: w, custoFases: x, custoTotal: y };
},
custoEm: function (j, k) {
var l = 0;
h(j && j.custoFases).forEach(function (m) {
if (k >= m.fim) l += m.custo;
else if (k > m.inicio && m.fim > m.inicio) l += m.custo * (k - m.inicio) / (m.fim - m.inicio);
});
return l;
},
estadoEm: function (j, k) {
var l = [], m = [], n = [];
(j.elementos || []).forEach(function (o) {
if (o.fase === "demolir") {
if (k >= o.semFim) n.push(o.id);
else if (k >= o.semInicio) m.push(o.id);
else l.push(o.id);
return;
}
if (k >= o.semFim) l.push(o.id);
else if (k >= o.semInicio) m.push(o.id);
else n.push(o.id);
});
return { construidos: l, emAndamento: m, futuros: n };
},
avancoEm: function (j, k) {
var l = (j.elementos || []).filter(function (o) { return o.fase !== "existente"; });
var m = l.length; if (!m) return 0;
var n = 0;
l.forEach(function (o) { if (k >= o.semFim) n++; });
return Math.round(n / m * 1000) / 10;
},
avancoPonderado: function (j, k) {
var l = ((j && j.elementos) || []).filter(function (o) { return o.fase !== "existente"; });
var m = l.length;
var n = 0;
l.forEach(function (o) { if (k >= o.semFim) n++; });
if (j && j.custoTotal > 0) {
return { pct: Math.round(i.custoEm(j, k) / j.custoTotal * 1000) / 10,
base: "custo", nFeitas: n, nTotal: m };
}
return { pct: m ? Math.round(n / m * 1000) / 10 : 0,
base: "pecas", nFeitas: n, nTotal: m };
},
curva: function (j) {
var k = Math.max(1, (j && j.semanas) || 1), l = [], m = [], n = j && j.custoTotal > 0;
for (var o = 0; o <= k; o++) {
l.push(i.avancoEm(j, o));
m.push(n ? Math.round(i.custoEm(j, o) / j.custoTotal * 1000) / 10 : null);
}
return { semanas: k, fisico: l, financeiro: m, temCusto: !!n };
}
};
a.BIM4D = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : this);
