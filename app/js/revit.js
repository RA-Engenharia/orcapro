/*RA:be00be6be3b2cd49718270c2822da3cd:3a971aff97c00d197c5030127b4af42f*/
(function (a) {
"use strict";
function b(e) { return (e < 10 ? "0" : "") + e; }
function c(e) {
if (!e) return "";
if (typeof e === "string") {
var f = e.slice(0, 10);
return /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : "";
}
if (typeof e.getFullYear !== "function") return "";
if (isNaN(e.getTime())) return "";
return e.getFullYear() + "-" + b(e.getMonth() + 1) + "-" + b(e.getDate());
}
var d = {
isoLocal: c,
montarObraAtiva: function (e, f, g) {
e = e || {};
var h = [], i = {};
(e.etapas || []).forEach(function (n) {
var o = n && n.nome ? String(n.nome).trim() : "";
if (o && !i[o]) { i[o] = 1; h.push(o); }
});
var j = [];
((g && g.etapas) || []).forEach(function (n) {
var o = c(n && n.dataInicio), p = c(n && n.dataFim);
var q = n && n.nome ? String(n.nome).trim() : "";
if (q && o && p) j.push({ etapa: q, inicio: o, fim: p });
});
var k = 0;
if (e.bdi && isFinite(Number(e.bdi.percentual))) k = Number(e.bdi.percentual);
var l = [], m = 0;
(e.etapas || []).forEach(function (n) {
var o = n && n.nome ? String(n.nome).trim() : "";
((n && n.itens) || []).forEach(function (p) {
if (!p) return;
var q = p.codigo ? String(p.codigo).trim() : "";
if (!q || q === "—" || q === "-") return;
var r = Number(p.quantidade), s = Number(p.custoUnitario);
if (!isFinite(r)) r = 0;
if (!isFinite(s)) s = 0;
var t = r * s;
m += t;
l.push({
etapa: o,
codigo: q,
descricao: String(p.descricao || "").slice(0, 90),
unidade: String(p.unidade || "").toUpperCase(),
quantidade: r,
custoUnitario: s,
total: t
});
});
});
return {
formato: 1,
obra: (f && f.nome) || (e.obra && e.obra.nome) || e.nome || "",
obraId: (f && f.id != null) ? String(f.id) : "",
orcamento: e.nome || "",
uf: e.uf || "",
competencia: e.competenciaSinapi || "",
bdi: k,
etapas: h,
cronograma: j,
itens: l,
valorTotal: m,
geradoEm: new Date().toISOString(),
versaoApp: (typeof CONFIG !== "undefined" && CONFIG.versao) || ""
};
},
montarAvanco: function (e, f) {
function g(s) { var t = Number(s); return isFinite(t) ? t : 0; }
function h(s) {
return s >= 99.5 ? "concluida" : (s > 0 ? "andamento" : "pendente");
}
var i = (a.BimAvanco && a.BimAvanco.NAO_CONTA) ||
(function () { try { return require("./bimavanco.js").NAO_CONTA; } catch (s) { return { rejeitada: 1 }; } })();
var j = {}, k = false, l = 0, m = 0;
(e || []).forEach(function (s) {
if (!s) return;
if (i[String(s.status || "").toLowerCase()]) { m++; return; }
((s && s.itens) || []).forEach(function (t) {
var u = t && (t.itemId || t.codigo);
if (!t || !u) return;
k = true;
var v = String(t.etapa || "").trim();
var w = v + "|" + u;
var x = Math.min(100, g(t.pctAnterior) + g(t.pctPeriodo));
var y = j[w];
if (!y || x > y.pctAcum) {
j[w] = { etapa: v, codigo: String(t.codigo || ""),
pctAcum: x,
peso: g(t.qtdContratada) * g(t.precoUnit) };
}
});
});
if (k) {
var n = [], o = {};
Object.keys(j).sort().forEach(function (s) {
var t = j[s];
if (t.codigo) n.push({ etapa: t.etapa, codigo: t.codigo, pctAcum: t.pctAcum });
else l++;
var u = o[t.etapa] || (o[t.etapa] = { soma: 0, peso: 0, n: 0, media: 0 });
u.soma += t.pctAcum * t.peso; u.peso += t.peso;
u.media += t.pctAcum; u.n += 1;
});
var p = Object.keys(o).sort().map(function (s) {
var t = o[s];
var u = t.peso > 0 ? (t.soma / t.peso) : (t.media / t.n);
u = Math.round(u * 10) / 10;
return { etapa: s, pct: u, status: h(u) };
});
return { fonte: "medicao", porEtapa: p, porCodigo: n,
semCodigo: l, boletinsIgnorados: m };
}
var q = {};
(f || []).forEach(function (s) {
if (!s || !s.titulo) return;
var t = String(s.titulo).trim();
if (!t) return;
var u = q[t] || (q[t] = { feitas: 0, total: 0 });
u.total += 1;
if (s.status === "feito") u.feitas += 1;
});
var r = Object.keys(q).sort();
if (!r.length) return null;
return {
fonte: "lastplanner",
porEtapa: r.map(function (s) {
var t = q[s];
var u = Math.round(t.feitas / t.total * 1000) / 10;
return { etapa: s, pct: u, status: h(u) };
}),
porCodigo: []
};
},
exportarIA: function (e) {
e = e || function () {};
if (typeof fetch !== "function" || location.protocol === "file:") return e(null, { pulado: true });
var f = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "";
var g = (typeof Licenca !== "undefined" && Licenca.chave) ? Licenca.chave() : "";
if (!f || !g) return e(null, { pulado: true, motivo: "sem backend ou sem licença" });
fetch("/__revit/ia", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ formato: 1, backend: f, licenca: g })
}).then(function (h) { return h.json(); })
.then(function (h) { e(null, h); })
.catch(function () { e(null, { pulado: true }); });
},
nomeArquivo: function (e) {
var f = String((e && e.obra) || "obra").replace(/[\\\/:*?"<>|\u0000-\u001f]/g, " ")
.replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 80);
return "OrcaPRO-obra-" + (f || "obra") + ".json";
},
exportar: function (e, f) {
f = f || function () {};
var g = JSON.stringify(e), h = d.nomeArquivo(e);
try { d.exportarIA(); } catch (i) {}
if (typeof fetch !== "function" || location.protocol === "file:") {
d.baixar(g, h); return f(null, { download: true, arquivo: h });
}
fetch("/__revit/exportar", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: g
}).then(function (i) { return i.json().then(function (j) { return { st: i.status, j: j }; }); })
.then(function (i) {
if (i.st === 200 && i.j && i.j.ok) return f(null, i.j);
d.baixar(g, h); f(null, { download: true, arquivo: h, detalhe: (i.j && i.j.erro) || ("HTTP " + i.st) });
})
.catch(function () { d.baixar(g, h); f(null, { download: true, arquivo: h }); });
},
baixar: function (e, f) {
try {
var g = new Blob([e], { type: "application/json" });
var h = document.createElement("a");
h.href = URL.createObjectURL(g);
h.download = f || "obra-ativa.json";
document.body.appendChild(h); h.click();
setTimeout(function () { URL.revokeObjectURL(h.href); h.remove(); }, 800);
} catch (i) { }
}
};
a.Revit = d;
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : globalThis);
