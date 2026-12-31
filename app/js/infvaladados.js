/*RA:6f32a224f7ba36e0962763e221aaf9f3:9881b4f3af2a3487550c9e3e398337fb*/
(function (a) {
"use strict";
var b = 1.25;
var c = [{ id: "pontaletes", rotulo: "Pontaletes" }, { id: "continuo", rotulo: "Contínuo e descontínuo" }, { id: "especial", rotulo: "Especial" }, { id: "metalico", rotulo: "Metálico-madeira" }];
var d = { pontaletes: 0, continuo: 1, especial: 2, metalico: 3 };
var e = "NBR 17015:2023, Anexo B, ";
var f = "valor conferido no texto da NBR 17015:2023 (exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar)";
var g = { camadaMaxM: 0.20, grauMinPct: 95, item: "4.2.10.3 e 5.6.1", texto: "reaterro em camadas de no máximo 0,20 m, com grau de compactação ≥ 95 % do proctor normal (NBR 7182; a cópia de consulta é de 2016, a edição vigente é a de 02/2025) — NBR 17015:2023 itens 4.2.10.3 e 5.6.1" };
var h = [
{ dn: [100, 150], f: [[0, 2, [0.65, 0.65, 0.75, null]], [2, 4, [0.75, 0.85, 1.05, null]], [4, 6, [0.85, 1.05, 1.35, null]], [6, 8, [0.95, 1.25, 1.65, null]]] },
{ dn: [200], f: [[0, 2, [0.70, 0.70, 0.80, null]], [2, 4, [0.80, 0.90, 1.10, 1.75]], [4, 6, [0.90, 1.10, 1.40, 1.90]], [6, 8, [1.00, 1.30, 1.70, 2.05]]] },
{ dn: [250, 300], f: [[0, 2, [0.80, 0.80, 0.90, null]], [2, 4, [0.90, 1.00, 1.20, 1.85]], [4, 6, [1.00, 1.20, 1.50, 2.00]], [6, 8, [1.10, 1.40, 1.80, 2.15]]] },
{ dn: [350, 400], f: [[0, 2, [0.90, 1.10, 1.20, null]], [2, 4, [1.00, 1.30, 1.50, 2.15]], [4, 6, [1.10, 1.50, 1.80, 2.30]], [6, 8, [1.20, 1.70, 2.10, 2.45]]] },
{ dn: [450], f: [[0, 2, [1.00, 1.15, 1.25, null]], [2, 4, [1.10, 1.35, 1.55, 2.25]], [4, 6, [1.20, 1.55, 1.85, 2.40]], [6, 8, [1.30, 1.75, 2.15, 2.55]]] },
{ dn: [500], f: [[0, 2, [1.10, 1.30, 1.40, null]], [2, 4, [1.20, 1.50, 1.70, 2.35]], [4, 6, [1.30, 1.70, 2.00, 2.50]], [6, 8, [1.40, 1.90, 2.30, 2.65]]] },
{ dn: [600], f: [[0, 2, [1.20, 1.40, 1.50, null]], [2, 4, [1.30, 1.60, 1.80, 2.45]], [4, 6, [1.40, 1.80, 2.10, 2.60]], [6, 8, [1.50, 2.00, 2.40, 2.75]]] },
{ dn: [700], f: [[0, 2, [1.30, 1.50, 1.60, null]], [2, 4, [1.40, 1.70, 1.90, 2.55]], [4, 6, [1.50, 1.90, 2.20, 2.70]], [6, 8, [1.60, 2.10, 2.50, 2.85]]] },
{ dn: [800], f: [[0, 2, [1.40, 1.60, 1.70, null]], [2, 4, [1.50, 1.80, 2.00, 2.65]], [4, 6, [1.60, 2.00, 2.30, 2.80]], [6, 8, [1.70, 2.20, 2.60, 2.90]]] },
{ dn: [900], f: [[0, 2, [1.50, 1.70, 1.80, null]], [2, 4, [1.60, 1.90, 2.10, 2.75]], [4, 6, [1.70, 2.10, 2.40, 2.90]], [6, 8, [1.80, 2.30, 2.70, 3.05]]] },
{ dn: [1000], f: [[0, 2, [1.60, 1.80, 1.90, null]], [2, 4, [1.70, 2.00, null, 2.85]], [4, 6, [1.80, 2.20, 2.50, 3.00]], [6, 8, [1.90, 2.40, 2.80, 3.15]]] }
];
function i(m, n, o, p) { return { dn: m, f: [[0, 2, [n[0], n[1], n[2], p]], [2, Infinity, [o[0], o[1], o[2], p]]] }; }
var j = [
i([50, 75, 100, 150], [0.65, 0.70, 0.80], [0.75, 0.85, 0.95], 1.30), i([200], [0.70, 0.75, 0.85], [0.80, 0.90, 1.00], 1.35), i([250], [0.75, 0.80, 0.90], [0.85, 0.95, 1.15], 1.40),
i([300, 350], [0.80, 0.85, 0.95], [0.90, 1.10, 1.20], 1.45), i([400, 450], [0.90, 1.00, 1.10], [1.00, 1.20, 1.30], 1.60), i([500], [1.00, 1.15, 1.25], [1.20, 1.30, 1.45], 1.75),
i([600], [1.15, 1.25, 1.35], [1.30, 1.45, 1.65], 1.85), i([700], [1.30, 1.50, 1.60], [1.40, 1.70, 1.90], 2.05), i([800], [1.40, 1.60, 1.70], [1.50, 1.80, 2.00], 2.15),
{ dn: [900], f: [[2, Infinity, [1.60, 1.90, 2.05, 2.25]]] }
];
function k(m, n, o, p) {
var q = m === "agua" ? j : h, r = m === "agua" ? "B.2 (obra de agua)" : "B.1 (obra de esgoto)", s = d[p], t = Math.round(Number(n));
if (s == null) return { ok: false, motivo: "tipo de escoramento nao informado" };
if (!(Number(o) >= 0)) return { ok: false, motivo: "profundidade invalida" };
var u = null, v, w;
for (v = 0; v < q.length && !u; v++) if (q[v].dn.indexOf(t) >= 0) u = q[v];
if (!u) return { ok: false, motivo: "DN " + t + " fora da tabela " + r + " da NBR 17015:2023" };
for (w = 0; w < u.f.length; w++) {
var x = u.f[w];
if (o >= x[0] && o < x[1]) {
var y = x[2][s];
if (y == null) return { ok: false, motivo: "a tabela " + r + " da NBR 17015:2023 nao traz valor para DN " + t + ", h " + x[0] + " a " + (x[1] === Infinity ? "mais de 2" : x[1]) + " m e escoramento " + p + " (celula '-' ou duvidosa no exemplar)" };
return { ok: true, largura: y, fonte: e + "Tabela " + r.split(" ")[0] + ", DN " + t + ", h " + x[0] + (x[1] === Infinity ? " (> 2 m)" : " a " + x[1] + " m") + ", " + p };
}
}
return { ok: false, motivo: "profundidade " + (Math.round(o * 100) / 100) + " m fora das faixas da tabela " + r + " da NBR 17015:2023 (ate 8 m na B.1; sem valor para h < 2 m do DN " + t + " na B.2)" };
}
var l = { VERSAO: 1, ESCORAR_A_PARTIR: b, FONTE_ESCORAMENTO: "NBR 17015:2023 item 4.2.6.1 (escavacao com mais de 1,25 m escorada); " + f, TIPOS: c, B1: h, B2: j, REATERRO: g, RESSALVA: f, largura: k };
a.InfValaDados = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
