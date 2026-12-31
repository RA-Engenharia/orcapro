/*RA:02475977369268b497db24a3d4a1a2b7:98aa4c27f22a60450263ce7dba3f84a4*/
(function (a) {
"use strict";
function b(s) { return Array.isArray(s) ? s : []; }
function c(s, t) { var u = Number(s); return isFinite(u) ? u : (t == null ? 0 : t); }
function d(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(s, t) { var u = c(s).toFixed(t == null ? 2 : t); return u.replace(".", ","); }
function f(s) { var t = Math.round(c(s) * 1000) / 10; return (Math.abs(t - Math.round(t)) < 1e-9 ? String(Math.round(t)) : String(t)).replace(".", ","); }
function g(s) { return Math.round(s * 10) / 10; }
function h() { return a.AlvUnidades || null; }
var i = { inteiro: "inteiro", meio: "meio bloco", "amarracao-l": "amarração em L", "amarracao-t": "amarração em T", "canaleta-u": "canaleta (verga/cinta)",
"meia-canaleta": "meia canaleta", "canaleta-j": "canaleta J", compensador: "compensador" };
var j = { ceramico_vedacao: "#ecd3c3", ceramico_vedacao_v: "#ecd3c3", ceramico_estrutural: "#e6c8b6", tijolo_macico: "#ebcdb9", concreto: "#dedcd7",
concreto_celular: "#f3f1ec", gesso: "#f7f6f2", solo_cimento: "#e5cdb7", vidro: "#e3f0f2", cobogo_ceramico: "#ecd3c3", cobogo_concreto: "#dcdad6" };
function k(s) {
var t = h(), u = {}, v = [];
b(s && s.pecas).forEach(function (y, z) {
var A = y.u + "|" + Math.round(c(y.c) * 1000) + "|" + Math.round(c(y.a) * 1000) + "|" + (y.papel || "inteiro") + "|" + (y.corte ? 1 : 0);
var B = u[A];
if (!B) {
var C = t ? t.unidade(y.u) : null;
B = u[A] = { chave: A, u: y.u, nome: C ? C.nome : y.u, c: c(y.c), a: c(y.a), l: c(y.l), papel: y.papel || "inteiro", corte: !!y.corte, qtd: 0,
sinapi: C && C.sinapi ? C.sinapi : null, sinapiUn: C && C.sinapiUn ? C.sinapiUn : null, grupo: C ? C.grupo : "", pecas: [] };
v.push(B);
}
B.qtd++; B.pecas.push(z);
});
function w(y) { return y.corte ? 3 : (y.papel === "inteiro" ? 0 : (y.papel === "meio" ? 1 : 2)); }
v.sort(function (y, z) { return w(y) - w(z) || z.qtd - y.qtd || z.c - y.c; });
v.forEach(function (y, z) { y.n = z + 1; });
var x = {}; v.forEach(function (y) { y.pecas.forEach(function (z) { x[z] = y.n; }); });
return { tipos: v, porPeca: x };
}
function l(s, t) {
t = t || {};
var u = c(s.L), v = c(s.H); if (!(u > 0 && v > 0)) return "";
var w = c(t.largura, 1000), x = 46, y = (w - 2 * x) / u, z = v * y + 2 * x + 10;
function A(H) { return g(x + H * y); } function B(H) { return g(x + (v - H) * y); }
var C = k(s), D = [];
D.push('<svg xmlns="http://www.w3.org/2000/svg" class="pp-elev" viewBox="0 0 ' + w + " " + g(z) + '" width="100%" font-family="Arial, Helvetica, sans-serif">');
D.push('<defs><pattern id="pp-corte" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9a8f86" stroke-width="1"/></pattern></defs>');
D.push('<rect x="' + A(0) + '" y="' + B(v) + '" width="' + g(u * y) + '" height="' + g(v * y) + '" fill="#cfc8bd" stroke="#222" stroke-width="1.4"/>');
var E = Math.max(6, Math.min(13, g(Math.min(0.19, c(s.modulo && s.modulo.v, 0.2)) * y * 0.42)));
b(s.pecas).forEach(function (H, I) {
var J = C.tipos[C.porPeca[I] - 1], K = A(H.x), L = B(H.y + H.a), M = g(H.c * y), N = g(H.a * y);
D.push('<rect class="pp-peca" data-n="' + C.porPeca[I] + '" x="' + K + '" y="' + L + '" width="' + M + '" height="' + N + '" fill="' + (j[J.grupo] || "#ecd3c3") + '" stroke="#5b524b" stroke-width="0.6"/>');
var O = a.AlvPlanta, P = O ? O.tipoDe(H) : "inteiro", Q = O && P !== "inteiro" ? O.CORES[P] : null;
if (Q) D.push('<rect class="pp-papel" data-papel="' + P + '" x="' + K + '" y="' + L + '" width="' + M + '" height="' + N + '" fill="' + Q.cor + '" fill-opacity="' + Q.op + '"/>');
var R = H.papel === "canaleta-j" && h() ? h().unidade(H.u) : null;
if (R) { var S = B(H.y + (R.aBaixo || R.a - 0.05)); D.push('<line class="pp-aba-j" x1="' + K + '" y1="' + S + '" x2="' + g(K + M) + '" y2="' + S + '" stroke="#7a0f3c" stroke-width="1.6" stroke-dasharray="6 3"/>'); }
if (H.corte) D.push('<rect x="' + K + '" y="' + L + '" width="' + M + '" height="' + N + '" fill="url(#pp-corte)" opacity="0.55"/>');
if (M > E * 0.9 && N > E * 0.9) D.push('<text class="pp-num" x="' + g(K + M / 2) + '" y="' + g(L + N / 2 + E * 0.36) + '" font-size="' + E + '" text-anchor="middle" fill="#2a2420">' + C.porPeca[I] + "</text>");
});
b(s.vergas).forEach(function (H) {
if (H.modo === "canaleta") return;
D.push('<rect class="pp-verga" x="' + A(H.x0) + '" y="' + B(H.y1) + '" width="' + g((H.x1 - H.x0) * y) + '" height="' + g((H.y1 - H.y0) * y) + '" fill="#b9b4ac" stroke="#333" stroke-width="0.8"/>');
D.push('<text x="' + g(A((H.x0 + H.x1) / 2)) + '" y="' + g(B((H.y0 + H.y1) / 2) + 4) + '" font-size="10" text-anchor="middle" fill="#111">' + d(H.tipo === "contraverga" ? "contraverga" : "verga") + (H.modo ? " " + d(H.modo) : "") + "</text>");
});
b(t.vaos).forEach(function (H) {
var I = A(H.x0), J = B(H.y1), K = g((H.x1 - H.x0) * y), L = g((H.y1 - H.y0) * y);
D.push('<g class="pp-vao"><rect x="' + I + '" y="' + J + '" width="' + K + '" height="' + L + '" fill="#fff" stroke="#222" stroke-width="1"/>' +
'<line x1="' + I + '" y1="' + J + '" x2="' + g(I + K) + '" y2="' + g(J + L) + '" stroke="#aaa" stroke-width="0.6"/><line x1="' + g(I + K) + '" y1="' + J + '" x2="' + I + '" y2="' + g(J + L) + '" stroke="#aaa" stroke-width="0.6"/>' +
'<text x="' + g(I + K / 2) + '" y="' + g(J + L / 2) + '" font-size="11" text-anchor="middle" fill="#222">' + d((H.tipo === "porta" ? "PORTA " : "JANELA ") + f(H.x1 - H.x0) + " × " + f(H.y1 - H.y0)) + "</text></g>");
});
b(s.fiadas).forEach(function (H, I) {
if (I % (s.fiadas.length > 24 ? 2 : 1)) return;
D.push('<text class="pp-fiada" x="' + (x - 6) + '" y="' + g(B(H.y + H.a / 2) + 3.5) + '" font-size="9" text-anchor="end" fill="#555">' + (I + 1) + "</text>");
});
D.push('<text x="' + (x - 6) + '" y="' + (x - 8) + '" font-size="9" text-anchor="end" fill="#555">fiada</text>');
var F = g(B(0) + 22), G = g(A(u) + 22);
D.push('<g class="pp-cota" stroke="#222" stroke-width="0.8"><line x1="' + A(0) + '" y1="' + F + '" x2="' + A(u) + '" y2="' + F + '"/><line x1="' + A(0) + '" y1="' + (F - 5) + '" x2="' + A(0) + '" y2="' + (F + 5) + '"/><line x1="' + A(u) + '" y1="' + (F - 5) + '" x2="' + A(u) + '" y2="' + (F + 5) + '"/>' +
'<line x1="' + G + '" y1="' + B(0) + '" x2="' + G + '" y2="' + B(v) + '"/><line x1="' + (G - 5) + '" y1="' + B(0) + '" x2="' + (G + 5) + '" y2="' + B(0) + '"/><line x1="' + (G - 5) + '" y1="' + B(v) + '" x2="' + (G + 5) + '" y2="' + B(v) + '"/></g>');
D.push('<text x="' + g(A(u / 2)) + '" y="' + (F - 4) + '" font-size="11" text-anchor="middle">' + f(u) + " cm</text>");
D.push('<text x="' + (G + 4) + '" y="' + g(B(v / 2)) + '" font-size="11" transform="rotate(-90 ' + (G + 4) + " " + g(B(v / 2)) + ')" text-anchor="middle">' + f(v) + " cm</text>");
D.push("</svg>");
return D.join("");
}
function m(s) {
var t = k(s), u = t.tipos.map(function (w) {
return { n: w.n, peca: w.nome, medida: f(w.c) + " × " + f(w.a) + " (esp. " + f(w.l) + ")", papel: (i[w.papel] || w.papel) + (w.corte ? " · cortada" : ""), qtd: w.qtd,
sinapi: w.sinapi ? w.sinapi + (w.sinapiUn ? " (insumo por " + w.sinapiUn + ", não por peça)" : "") : "—" };
});
var v = u.reduce(function (w, x) { return w + x.qtd; }, 0);
return { linhas: u, total: v, vergas: b(s.vergas).map(function (w) { return { tipo: w.tipo, modo: w.modo, comp: c(w.x1) - c(w.x0) }; }) };
}
function n(s) {
var t = {}, u = [], v = [];
b(s.lista).forEach(function (w, x) {
var y = Math.round((w.u1 - w.u0) * 1000), z = Math.round((w.y1 - w.y0) * 1000), A = w.pol ? 1 : 0;
var B = y + "|" + z + "|" + A, C = t[B];
if (!C) { C = t[B] = { w: y / 1000, h: z / 1000, recortada: !!A, inteira: !!w.inteira, qtd: 0, idx: [] }; u.push(C); }
C.qtd++; C.idx.push(x);
});
u.sort(function (w, x) { return (w.recortada - x.recortada) || (x.inteira - w.inteira) || x.qtd - w.qtd || x.w - w.w; });
u.forEach(function (w, x) { w.n = x + 1; w.idx.forEach(function (y) { v[y] = w.n; }); });
return { tipos: u, porChapa: v };
}
function o(s, t, u, v) {
v = v || {};
var w = c(s.L), x = c(s.H); if (!(w > 0 && x > 0)) return "";
var y = !!(s.parede && s.parede.inverterFaces), z = (t.face === "fora") !== y;
var A = c(v.largura, 1000), B = 46, C = (A - 2 * B) / w, D = x * C + 2 * B + 10;
function E(K) { return g(B + (z ? w - K : K) * C); } function F(K) { return g(B + (x - K) * C); }
var G = n(t), H = [];
H.push('<svg xmlns="http://www.w3.org/2000/svg" class="pp-elev" viewBox="0 0 ' + A + " " + g(D) + '" width="100%" font-family="Arial, Helvetica, sans-serif">');
H.push('<rect x="' + E(z ? w : 0) + '" y="' + F(x) + '" width="' + g(w * C) + '" height="' + g(x * C) + '" fill="#fafafa" stroke="#222" stroke-width="1.4"/>');
var I = /_ru_/.test(t.chapa) ? "#d9ecd9" : /_rf_/.test(t.chapa) ? "#f6dade" : /cimenticia/.test(t.chapa) ? "#e3e3e0" : /osb/.test(t.chapa) ? "#efdcbc" : "#f1f0ec";
b(t.lista).forEach(function (K, L) {
var M = G.porChapa[L], N = K.pol ? K.pol : [[K.u0, K.y0], [K.u1, K.y0], [K.u1, K.y1], [K.u0, K.y1]];
H.push('<polygon class="pp-chapa" data-n="' + M + '" points="' + N.map(function (S) { return E(S[0]) + "," + F(S[1]); }).join(" ") + '" fill="' + I + '" stroke="#444" stroke-width="0.9"/>');
var O = (K.u0 + K.u1) / 2, P = (K.y0 + K.y1) / 2;
if (K.pol) { var Q = 0, R = 0; N.forEach(function (S) { Q += S[0]; R += S[1]; }); O = Q / N.length; P = R / N.length; }
H.push('<text class="pp-num" x="' + E(O) + '" y="' + g(F(P) + 5) + '" font-size="14" text-anchor="middle" fill="#222">' + M + "</text>");
});
b(s.perfis).forEach(function (K) {
if (/^guia|verga|contraverga/.test(K.tipo)) return;
var L = (K.u0 + K.u1) / 2;
H.push('<line class="pp-montante" x1="' + E(L) + '" y1="' + F(c(K.y1, x)) + '" x2="' + E(L) + '" y2="' + F(c(K.y0, 0)) + '" stroke="#7a8794" stroke-width="0.7" stroke-dasharray="5 3"/>');
});
b(s.vaos).forEach(function (K) {
var L = Math.min(E(K.x0), E(K.x1)), M = g((K.x1 - K.x0) * C), N = g((K.y1 - K.y0) * C), O = F(K.y1);
H.push('<g class="pp-vao"><rect x="' + L + '" y="' + O + '" width="' + M + '" height="' + N + '" fill="#fff" stroke="#222" stroke-width="1"/><text x="' + g(L + M / 2) + '" y="' + g(O + N / 2) + '" font-size="11" text-anchor="middle">' +
d((c(K.y0) < 0.05 ? "PORTA " : "JANELA ") + f(K.x1 - K.x0) + " × " + f(K.y1 - K.y0)) + "</text></g>");
});
var J = g(F(0) + 22);
H.push('<line x1="' + B + '" y1="' + J + '" x2="' + g(B + w * C) + '" y2="' + J + '" stroke="#222" stroke-width="0.8"/><text x="' + g(B + w * C / 2) + '" y="' + (J - 4) + '" font-size="11" text-anchor="middle">' + f(w) + " cm · " + d(u) + (t.face === "dentro" ? " · vista de dentro" : " · vista de fora") + "</text>");
H.push("</svg>");
return H.join("");
}
function p(s, t) {
return '<table class="pp-tab"><thead><tr>' + s.map(function (u) { return "<th>" + d(u) + "</th>"; }).join("") + "</tr></thead><tbody>" +
t.map(function (u) { return "<tr>" + u.map(function (v) { return "<td>" + d(v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
function q(s) {
s = s || {};
var t = [], u = "Paginação da parede " + (s.paredeNome || s.paredeId || "");
if (s.alvenaria && s.alvenaria.ok) {
var v = s.alvenaria, w = m(v);
t.push("<section><h2>Elevação — " + d(v.rotulo || v.familia) + " · junta " + f(v.junta) + " cm · vista do lado " + (s.vistaAlv === "fora" ? "de fora" : "de dentro") + "</h2>" + l(v, { vaos: s.vaos }) +
p(["Nº", "Peça", "Medida c × a (cm)", "Função", "Quantidade", "Insumo SINAPI"], w.linhas.map(function (B) { return [B.n, B.peca, B.medida, B.papel, B.qtd, B.sinapi]; }).concat([["", "TOTAL DE PEÇAS", "", "", w.total, ""]])) +
(w.vergas.length ? p(["Elemento", "Execução", "Comprimento (m)"], w.vergas.map(function (B) { return [B.tipo, B.modo || "", e(B.comp)]; })) : "") +
'<p class="pp-obs">Área bruta ' + e(v.areaBruta) + " m² · vãos " + e(v.areaVaos) + " m² · líquida " + e(v.areaLiquida) + " m² · argamassa de assentamento " + e(v.argamassaM3, 3) + " m³" +
(c(v.grauteM3) > 0 ? " · graute " + e(v.grauteM3, 3) + " m³" : "") + ". Peças hachuradas = cortadas na obra. Fiadas contadas a partir da base.</p>" +
(b(v.avisos).length ? '<p class="pp-av">' + b(v.avisos).map(d).join("<br>") + "</p>" : "") + "</section>");
}
if (s.seca && s.seca.ok) {
var x = s.seca, y = s.chapas || {};
Object.keys(x.chapas || {}).forEach(function (B) {
var C = x.chapas[B], D = y[C.chapa] || {}, E = D.rotulo || C.chapa, F = n(C);
t.push("<section><h2>Face " + (C.face === "fora" ? "de fora" : "de dentro") + " — " + d(E) + "</h2>" + o(x, C, E) +
p(["Nº", "Chapa", "Largura × altura (cm)", "Situação", "Quantidade"], F.tipos.map(function (G) { return [G.n, E, f(G.w) + " × " + f(G.h), G.recortada ? "recortada (vão)" : (G.inteira ? "inteira" : "cortada"), G.qtd]; })) + "</section>");
});
var z = x.quant;
if (z) t.push("<section><h2>Quadro</h2>" + p(["Item", "Quantidade"], [
[z.montante.perfil + " (montantes)", z.montante.pecas + " peças · " + e(z.montante.metros) + " m · " + z.montante.barras + " barras"],
[z.guia.perfil + " (guias, vergas)", e(z.guia.metros) + " m · " + z.guia.barras + " barras"],
["Parafusos chapa/perfil 25 · 35 · metal/metal", z.parafusos.chapaPerfil25 + " · " + z.parafusos.chapaPerfil35 + " · " + z.parafusos.metalMetal],
["Massa de junta · fita", e(z.massaJuntaKg) + " kg · " + e(z.fitaM) + " m"],
["Composição SINAPI", z.sinapi || z.sinapiObs]
]) + '<p class="pp-obs">Linhas tracejadas = eixo dos montantes (toda junta vertical cai sobre um). Face de dentro desenhada como vista de dentro.</p>' +
(b(x.avisos).length ? '<p class="pp-av">' + b(x.avisos).map(d).join("<br>") + "</p>" : "") + "</section>");
}
if (!t.length) t.push('<p class="pp-av">Esta parede não tem paginação: ' + d(s.motivo || "ela não é de alvenaria assentada nem de chapas.") + "</p>");
var A = "@page{size:A4 landscape;margin:12mm}body{font:12px Arial,Helvetica,sans-serif;color:#111;margin:0 auto;max-width:1100px;padding:10px}" +
"header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #111;padding-bottom:6px;margin-bottom:10px}h1{font-size:18px;margin:0}" +
"h2{font-size:14px;margin:14px 0 6px}section{page-break-inside:avoid;break-inside:avoid;margin-bottom:16px}.pp-tab{border-collapse:collapse;width:100%;margin-top:6px}" +
".pp-tab th,.pp-tab td{border:1px solid #999;padding:3px 6px;text-align:left}.pp-tab th{background:#eee}.pp-obs{color:#444}.pp-av{color:#8a4b00}" +
"@media print{.pp-bar{display:none}}.pp-bar{margin:8px 0}";
return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + d(u) + "</title><style>" + A + "</style></head><body>" +
"<header><div><h1>" + d(u) + "</h1><div>" + d(s.tipoRotulo || "") + "</div></div><div>" + d(s.obra || "") + (s.data ? " · " + d(s.data) : "") + "</div></header>" +
'<div class="pp-bar"><button onclick="window.print()">Imprimir / salvar PDF</button></div>' + t.join("") +
'<p class="pp-obs">Gerado pelo OrçaPRO a partir do modelo: as peças são as mesmas do 3D e do quantitativo. Conferir as medidas da obra antes de cortar.</p></body></html>';
}
var r = { tiposAlvenaria: k, svgAlvenaria: l, tabelaAlvenaria: m, tiposChapas: n, svgSeca: o, documento: q };
a.ParedePaginacao = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
