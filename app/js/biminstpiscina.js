/*RA:ca5dacce8a2757eb370148de669cc303:9d939a92582fd451443b0fd34418010c*/
(function (a) {
"use strict";
function b(n, o) { var p = Number(n); return isFinite(p) ? p : o; }
function c(n) { return typeof n === "number" && isFinite(n); }
var d = { volume: 1, caixa: 1, ifc: 1 };
var e = 400, f = 8000;
var g = {
pisc_succao: { nome: "Piscina — sucção", abrev: "PS", cor: "#00838F", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel"], material: "pvc_soldavel", piscina: true },
pisc_retorno: { nome: "Piscina — retorno", abrev: "PR", cor: "#29B6F6", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel"], material: "pvc_soldavel", piscina: true },
pisc_hidro: { nome: "Piscina — hidromassagem", abrev: "PH", cor: "#7E57C2", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel"], material: "pvc_soldavel", piscina: true },
pisc_aquec: { nome: "Piscina — aquecimento", abrev: "PA", cor: "#EF6C00", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel"], material: "pvc_soldavel", piscina: true },
pisc_dreno: { nome: "Piscina — dreno e descarte", abrev: "PD", cor: "#8D6E63", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel"], material: "pvc_soldavel", piscina: true },
pisc_reposicao: { nome: "Piscina — reposição de água potável", abrev: "PW", cor: "#1565C0", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel"], material: "pvc_soldavel", piscina: true }
};
function h() {
var n = a.BimInst || (typeof require === "function" ? (function () { try { return require("./biminst.js"); } catch (o) { return null; } })() : null);
if (!n || !n.SISTEMAS) return false;
Object.keys(g).forEach(function (o) { if (!n.SISTEMAS[o]) n.SISTEMAS[o] = JSON.parse(JSON.stringify(g[o])); });
return true;
}
function i(n) { return Array.isArray(n) && n.length >= 3 && n.length <= e && n.every(function (o) { return o && c(o.x) && c(o.z); }); }
function j(n) {
if (!n || n.op !== "hidPiscina") return undefined;
if (n.id == null) return false;
if (n.ref != null && !(n.ref && d[n.ref.tipo] && n.ref.id != null)) return false;
if (n.contorno != null && !i(n.contorno)) return false;
if (n.ref == null && n.contorno == null && n.cm == null && n.params == null && n.yBorda == null && n.bordaLivre == null && n.profRasa == null && n.profFunda == null && n.nome == null) return false;
var o = ["yBorda", "bordaLivre", "profRasa", "profFunda"];
for (var p = 0; p < o.length; p++) if (n[o[p]] != null && !c(n[o[p]])) return false;
if (n.cm != null && !(n.cm && c(n.cm.x) && c(n.cm.z) && (n.cm.rotY == null || c(n.cm.rotY)))) return false;
if (n.params != null) { if (typeof n.params !== "object") return false; try { if (JSON.stringify(n.params).length > f) return false; } catch (q) { return false; } }
return true;
}
var k = {
nome: "hidPiscina",
valida: j,
aplicar: function (n, o) {
var p = o.ext.hidPiscina || (o.ext.hidPiscina = { porId: {}, ordem: [] });
if (n.op === "hidPiscina") {
if (!j(n)) return false;
if (!p.porId[n.id] && n.ref == null && n.contorno == null) return false;
var q = p.porId[n.id] || {};
var r = { id: n.id, nome: n.nome != null ? String(n.nome).slice(0, 60) : (q.nome || "Piscina"),
ref: n.ref != null ? { tipo: n.ref.tipo, id: n.ref.id } : (q.ref || null),
contorno: n.contorno != null ? n.contorno.map(function (s) { return { x: b(s.x, 0), z: b(s.z, 0) }; }) : (q.contorno || null),
params: n.params != null ? JSON.parse(JSON.stringify(n.params)) : (q.params || {}),
cm: n.cm != null ? { x: b(n.cm.x, 0), z: b(n.cm.z, 0), rotY: b(n.cm.rotY, 0) } : (q.cm || null) };
["yBorda", "bordaLivre", "profRasa", "profFunda"].forEach(function (s) { r[s] = n[s] != null ? b(n[s], null) : (q[s] != null ? q[s] : null); });
p.porId[n.id] = r;
if (p.ordem.indexOf(n.id) < 0) p.ordem.push(n.id);
return true;
}
if (n.op === "apagar" && n.id != null && p.porId[n.id]) { delete p.porId[n.id]; p.ordem.splice(p.ordem.indexOf(n.id), 1); return true; }
return false;
},
fim: function (n, o) {
var p = n.ext.hidPiscina; if (!p || !p.ordem.length) return;
o.hidPiscinas = p.ordem.map(function (q) { return JSON.parse(JSON.stringify(p.porId[q])); });
}
};
function l() {
var n = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (o) { return null; } })() : null);
if (n && n.estender) n.estender(k);
h();
return !!n;
}
l();
var m = { VERSAO: 1, valida: j, registrar: l, registrarSistemas: h, SISTEMAS: g };
a.BimInstPiscina = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
