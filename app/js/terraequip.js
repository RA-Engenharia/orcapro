/*RA:abb86cebc30ae9e513e0c329c52edb85:64a1ded5a085a5676886169705b40260*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) { return null; } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(n, o) { if (n == null || n === "") return o; var p = Number(String(n).replace(",", ".")); return isFinite(p) ? p : o; }
function e(n, o) { if (n == null || !isFinite(n)) return "-"; return n.toFixed(o == null ? 2 : o).replace(".", ","); }
function f(n, o, p, q) {
var r = [], s = [], t, u = 0, v = 0, w = [], x = 0;
for (t = 0; t < o; t++) r.push(0);
for (t = 0; t < n; t++) s.push({ n: t + 1, chega: 0 });
var y = 0;
while (y++ < 100000) {
var z = s[0];
for (t = 1; t < s.length; t++) if (s[t].chega < z.chega - 1e-9) z = s[t];
var A = 0; for (t = 1; t < o; t++) if (r[t] < r[A] - 1e-9) A = t;
var B = Math.max(z.chega, r[A]), C = B + p.posicionar + p.carregar, D = C + p.ir + p.descarregar;
if (D > q + 1e-9) { z.chega = Infinity; if (s.every(function (E) { return E.chega === Infinity; })) break; continue; }
v += B - z.chega; x += C - B; u++;
if (w.length < 400) w.push({ cam: z.n, esc: A + 1, chega: z.chega, ini: B, fimCarga: C, fimIda: C + p.ir, fimDesc: D, volta: D + p.voltar });
r[A] = C; z.chega = D + p.voltar;
}
return { viagens: u, espera: v, trechos: w, escOcupada: q > 0 ? Math.min(1, x / (o * q)) : 0, dur: q };
}
function g(n) {
n = n || {};
var o = function (va) { return { ok: false, motivo: va }; };
if (!c()) return o("módulos de cálculo não carregados");
var p = d(n.volume, NaN), q = d(n.empol, NaN) / 100, r = d(n.contracao, null);
var s = d(n.cacamba, NaN), t = d(n.enchimento, NaN), u = d(n.cicloEsc, NaN), v = Math.round(d(n.nEsc, 1)), w = d(n.eficiencia, 0.83);
var x = d(n.cxCaminhao, NaN), y = d(n.cargaMax, null), z = d(n.densSolta, null);
var A = d(n.dmt, NaN), B = d(n.vCheio, NaN), C = d(n.vVazio, NaN), D = d(n.tDescarga, NaN), E = d(n.tPosiciona, NaN);
var F = d(n.horas, NaN), G = d(n.diasMes, null), H = d(n.prazo, null);
if (!(p > 0)) return o("Informe o volume de corte no terreno (m³).");
if (!(q >= 0 && q <= 1.5)) return o("Informe o empolamento do material (%).");
if (!(s > 0)) return o("Informe a capacidade da caçamba (m³).");
if (!(t > 0 && t <= 1.3)) return o("Informe o fator de enchimento da caçamba (ex.: 0,9).");
if (!(u > 0)) return o("Informe o tempo de um ciclo da escavadeira ou carregadeira (segundos).");
if (!(v >= 1 && v <= 20)) return o("Informe quantas escavadeiras (1 a 20).");
if (!(w > 0 && w <= 1)) return o("A eficiência vai de 0 a 1.");
if (!(x > 0)) return o("Informe o volume da caçamba do caminhão (m³).");
if (!(A >= 0)) return o("Informe a distância de transporte (km).");
if (!(B > 0 && C > 0)) return o("Informe as velocidades do caminhão cheio e vazio (km/h).");
if (!(D >= 0 && E >= 0)) return o("Informe o tempo de descarga e o de posicionamento (min).");
if (!(F > 0 && F <= 24)) return o("Informe as horas trabalhadas por dia.");
var I = s * t, J = x, K = y > 0 && z > 0 ? y / z : null, L = K != null ? Math.min(J, K) : J;
var M = Math.floor(L / I + 1e-9);
if (M < 1) return o("Uma caçambada (" + e(I) + " m³) não cabe no caminhão. Use caçamba menor ou caminhão maior.");
var N = M * I, O = M * u / 60, P = A / B * 60, Q = A / C * 60;
var R = E + O + P + D + Q, S = E + O;
var T = 3600 / u * I * w * v;
var U = v * R / S;
var V = Math.round(d(n.nCam, 0)) || Math.ceil(U - 1e-9);
if (!(V >= 1 && V <= 200)) return o("Informe entre 1 e 200 caminhões.");
var W = V * N * 60 / R * w;
var X = v * N * 60 / S * w;
var Y = Math.min(T, X, W);
var Z = null, _ = d(n.roloLargura, null), $ = d(n.roloVel, null), aa = d(n.camada, null), ba = d(n.passadas, null), ca = d(n.sobreposicao, 0.2);
var da = _ != null || $ != null || aa != null || ba != null;
var ea = r != null && r > 0 ? r : null;
if (da) {
if (!(_ > 0 && $ > 0 && aa > 0 && ba >= 1 && ca >= 0 && ca < _)) return o("Para a compactação informe largura do rolo, velocidade, espessura da camada e passadas.");
if (!ea) return o("Para a compactação informe o fator de contração (m³ compactado por m³ no terreno).");
var fa = 1000 * (_ - ca) * $ * aa / ba * w;
var ga = Y / (1 + q) * ea;
var ha = Math.round(d(n.nRolo, 0)) || Math.max(1, Math.ceil(ga / fa - 1e-9));
Z = { um: fa, alimentacao: ga, n: ha, prod: fa * ha };
}
var ia = Z ? Math.min(Y, Z.prod / ea * (1 + q)) : Y;
var ja = ia / (1 + q);
var ka = p / ja, la = ka / F;
var ma = { posicionar: E, carregar: O, ir: P, descarregar: D, voltar: Q };
var na = f(V, v, ma, F * 60 * w);
na.volBanco = na.viagens * N / (1 + q);
var oa = null, pa = d(n.custoEsc, null), qa = d(n.custoCam, null), ra = d(n.custoRolo, null);
if (pa != null || qa != null || ra != null) {
var sa = (pa || 0) * v + (qa || 0) * V + (Z ? (ra || 0) * Z.n : 0);
oa = { porHora: sa, total: sa * ka, porM3: sa * ka / p, falta: [] };
if (pa == null) oa.falta.push("escavadeira");
if (qa == null) oa.falta.push("caminhão");
if (Z && ra == null) oa.falta.push("rolo");
}
var ta = c().novo("terraequip");
ta.premissa("Volume de corte no terreno", e(p, 0) + " m³; solto = " + e(p * (1 + q), 0) + " m³ (empolamento " + e(q * 100, 0) + " %)", "projetista");
ta.premissa("Carregamento", v + " × caçamba " + e(s) + " m³, enchimento " + e(t) + ", ciclo " + e(u, 0) + " s", "projetista / catálogo");
ta.premissa("Eficiência", e(w) + " (horas produtivas sobre horas trabalhadas)", d(n.eficiencia, null) == null ? "0,83 = fator das composições referenciais ANTT/SICFER" : "projetista");
ta.premissa("Caminhão", M + " caçambadas = " + e(N) + " m³ soltos por viagem; DMT " + e(A) + " km a " + e(B, 0) + " / " + e(C, 0) + " km/h", "projetista");
ta.premissa("Ciclo do caminhão", e(R) + " min = posicionar " + e(E) + " + carregar " + e(O) + " + ir " + e(P) + " + descarregar " + e(D) + " + voltar " + e(Q), "cálculo");
ta.ver("Volume por viagem ≤ caçamba do caminhão", N, x, "m³");
if (K != null) ta.ver("Peso por viagem ≤ carga máxima do caminhão", N * z, y, "t");
else ta.pendencia("Informe a carga máxima do caminhão e a densidade do material solto para conferir o peso por viagem.");
ta.ver("Frota para não deixar a escavadeira parada", U, V, "caminhões", { soAviso: true, obs: "com " + V + " caminhões; o teórico é " + e(U, 1) });
if (Z) {
ta.ver("Compactação acompanha o material que chega", Z.alimentacao, Z.prod, "m³/h", { soAviso: true, obs: Z.n + " rolo(s) de " + e(Z.um, 0) + " m³/h" });
ta.ver("Camada solta ≤ 30 cm", aa / ea * (1 + q) * 100, 30, "cm", { soAviso: true, obs: "limite usual de lançamento; o do projeto manda" });
} else ta.pendencia("Compactação não informada: prazo sem o rolo.");
if (H > 0) ta.ver("Prazo calculado ≤ prazo disponível", la, H, "dias úteis");
if (pa == null && qa == null) ta.pendencia("Custo não calculado: informe o custo horário dos equipamentos.");
else if (oa.falta.length) ta.pendencia("Custo incompleto: falta o custo horário de " + oa.falta.join(", ") + ".");
ta.pendencia("Ciclos, velocidades e empolamento devem ser medidos na obra: a produção real muda com o material, o trecho e a chuva.");
var ua = ta.fechar();
ua.nome = "Equipamentos e prazo de terraplenagem";
ua.volume = p; ua.emp = q; ua.contracao = ea; ua.passes = M; ua.cargaM3 = N; ua.cap = L; ua.ciclo = R; ua.tempos = ma;
ua.nEsc = v; ua.nCam = V; ua.nTeorico = U; ua.prodEsc = T; ua.prodFrota = W; ua.prodPonto = X; ua.prodSolto = ia; ua.prodBanco = ja;
ua.limita = Z && Z.prod / ea * (1 + q) < Y - 1e-9 ? "compactação" : (W <= Math.min(T, X) + 1e-9 ? "frota" : "escavadeira");
ua.rolo = Z; ua.horas = ka; ua.dias = la; ua.meses = G > 0 ? la / G : null; ua.horasDia = F; ua.custo = oa; ua.sim = na; ua.dmt = A;
ua.viagens = Math.ceil(p * (1 + q) / N - 1e-9); ua.sobra = ea && d(n.aterro, null) > 0 ? p - d(n.aterro) / ea : null; ua.aterro = d(n.aterro, null);
return ua;
}
function h(n, o, p, q, r, s, t, u, v) {
n.push({ tipo: "perfil", pontos: [[o, p], [o + r, p], [o + r, p + s], [o, p + s]], z0: q, z1: q + t, grupo: v || "pilar", cor: u, opacidade: 1 });
}
function i(n, o) {
var p = [], q;
for (q = 1; q <= n.nCam; q++) {
var r = 0, s = "fila", t;
for (t = 0; t < n.sim.trechos.length; t++) {
var u = n.sim.trechos[t]; if (u.cam !== q || u.chega > o) continue;
if (o < u.ini) { r = 0; s = "fila"; } else if (o < u.fimCarga) { r = 0; s = "carregando"; } else if (o < u.fimIda) { r = (o - u.fimCarga) / Math.max(1e-9, u.fimIda - u.fimCarga); s = "cheio"; }
else if (o < u.fimDesc) { r = 1; s = "descarregando"; } else { r = Math.max(0, 1 - (o - u.fimDesc) / Math.max(1e-9, u.volta - u.fimDesc)); s = "vazio"; }
}
p.push({ n: q, f: r, estado: s });
}
return p;
}
function j(n) {
var o = [], p = [], q = 4000, r;
o.push({ tipo: "perfil", pontos: [[-q / 2 - 1400, -150], [q / 2 + 1400, -150], [q / 2 + 1400, 0], [-q / 2 - 1400, 0]], z0: -900, z1: 900, grupo: "solo", cor: "#a98a63", opacidade: 1 });
o.push({ tipo: "perfil", pontos: [[-q / 2 - 1400, 0], [-q / 2 - 500, 0], [-q / 2 - 750, 500], [-q / 2 - 1400, 500]], z0: -700, z1: 700, grupo: "concreto", cor: "#8f6b45", opacidade: 1 });
for (r = 0; r < 4; r++) o.push({ tipo: "perfil", pontos: [[q / 2 + 250 + r * 70, r * 60], [q / 2 + 1400 - r * 70, r * 60], [q / 2 + 1400 - r * 70 - 70, (r + 1) * 60], [q / 2 + 250 + r * 70 + 70, (r + 1) * 60]], z0: -600, z1: 600, grupo: "concreto", cor: r % 2 ? "#b88f5e" : "#c49b68", opacidade: 1 });
o.push({ tipo: "perfil", pontos: [[-q / 2 - 500, 0], [q / 2 + 250, 0], [q / 2 + 250, 8], [-q / 2 - 500, 8]], z0: -230, z1: 230, grupo: "solo", cor: "#77705f", opacidade: 1 });
for (r = 0; r < Math.min(n.nEsc, 4); r++) {
var s = -500 + r * 330;
h(o, -q / 2 - 560, 0, s, 300, 60, 45, "#2b2f33"); h(o, -q / 2 - 560, 0, s + 150, 300, 60, 45, "#2b2f33");
h(o, -q / 2 - 530, 60, s + 20, 220, 130, 160, "#e8a317");
o.push({ tipo: "perfil", pontos: [[-q / 2 - 560, 170], [-q / 2 - 800, 390], [-q / 2 - 835, 360], [-q / 2 - 590, 130]], z0: s + 80, z1: s + 115, grupo: "pilar", cor: "#d18f0c", opacidade: 1 });
o.push({ tipo: "perfil", pontos: [[-q / 2 - 800, 390], [-q / 2 - 930, 160], [-q / 2 - 895, 150], [-q / 2 - 765, 370]], z0: s + 82, z1: s + 112, grupo: "pilar", cor: "#d18f0c", opacidade: 1 });
}
var t = i(n, n.sim.dur / 2), u = 0;
t.slice(0, 24).forEach(function (x) {
var y = -q / 2 - 220 + x.f * (q + 300), z = x.estado === "vazio" ? 40 : -200;
if (x.estado === "fila") { y = -q / 2 + 40 + 380 * (u + 1); u++; }
var A = x.estado === "cheio" || x.estado === "carregando";
h(o, y, 30, z, 340, 30, 150, "#33383d"); h(o, y + 250, 60, z + 5, 90, 120, 140, "#1f6fb2");
h(o, y, 60, z, 240, 90, 150, "#d9d9d9");
if (A) o.push({ tipo: "perfil", pontos: [[y + 10, 150], [y + 230, 150], [y + 170, 200], [y + 60, 200]], z0: z + 15, z1: z + 135, grupo: "pilar", cor: "#8f6b45", opacidade: 1 });
[30, 190, 280].forEach(function (B) { h(o, y + B, 8, z - 6, 55, 45, 18, "#111417"); h(o, y + B, 8, z + 138, 55, 45, 18, "#111417"); });
});
if (n.rolo) for (r = 0; r < Math.min(n.rolo.n, 3); r++) {
var v = -400 + r * 300, w = q / 2 + 700;
o.push({ tipo: "perfil", pontos: [[w, 260], [w + 40, 240], [w + 110, 240], [w + 150, 260], [w + 150, 310], [w + 110, 340], [w + 40, 340], [w, 310]], z0: v, z1: v + 180, grupo: "pilar", cor: "#4a5056", opacidade: 1 });
h(o, w + 150, 290, v + 20, 190, 100, 140, "#e8a317"); h(o, w + 270, 240, v + 5, 90, 80, 30, "#111417"); h(o, w + 270, 240, v + 145, 90, 80, 30, "#111417");
}
p.push({ x: -q / 2 - 900, y: 650, z: 0, texto: "corte " + e(n.volume, 0) + " m³" });
p.push({ x: 0, y: 330, z: 0, texto: n.nCam + " caminhões" });
p.push({ x: q / 2 + 800, y: 560, z: 0, texto: e(n.prodBanco, 0) + " m³/h no corte" });
return { solidos: o, barras: [], cargas: [], rotulos: p, alturaPeca: 500 };
}
function k(n) {
var o = Math.min(n.nCam, 14), p = 640, q = 20, r = 62 + o * q, s = Math.min(n.sim.dur, Math.max(60, n.ciclo * 3)), t = 70, u = (p - t - 12) / s, v = [];
var w = function (C) { return t + Math.min(s, Math.max(0, C)) * u; };
v.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + p + " " + r + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
for (var x = 1; x <= o; x++) v.push('<text x="6" y="' + (x * q + 5) + '">caminhão ' + x + "</text>");
n.sim.trechos.forEach(function (C) {
if (C.cam > o || C.chega > s) return; var D = C.cam * q - 6;
[[C.chega, C.ini, "#d93025"], [C.ini, C.fimCarga, "#e8a317"], [C.fimCarga, C.fimIda, "#1f6fb2"], [C.fimIda, C.fimDesc, "#6b4f2f"], [C.fimDesc, C.volta, "#9fc5ee"]].forEach(function (E) {
if (E[1] - E[0] > 1e-6 && E[0] < s) v.push('<rect x="' + w(E[0]).toFixed(1) + '" y="' + D + '" width="' + Math.max(0.5, w(E[1]) - w(E[0])).toFixed(1) + '" height="14" fill="' + E[2] + '"/>');
});
});
var y = s > 240 ? 60 : (s > 90 ? 30 : 10);
for (var z = 0; z <= s + 1e-9; z += y) v.push('<text x="' + w(z).toFixed(1) + '" y="' + (o * q + 26) + '" text-anchor="middle" font-size="10">' + Math.round(z) + " min</text>");
var A = [["#d93025", "fila"], ["#e8a317", "carregando"], ["#1f6fb2", "cheio"], ["#6b4f2f", "descarga"], ["#9fc5ee", "voltando"]], B = t;
A.forEach(function (C) { v.push('<rect x="' + B + '" y="' + (r - 16) + '" width="11" height="11" fill="' + C[0] + '"/><text x="' + (B + 15) + '" y="' + (r - 6) + '">' + C[1] + "</text>"); B += 26 + C[1].length * 6.2; });
v.push("</svg>");
return v.join("");
}
function l(n) { return [{ titulo: "Turno simulado: o que cada caminhão faz no começo do dia" + (n.nCam > 14 ? " (14 primeiros)" : ""), svg: k(n) }]; }
var m = { VERSAO: 1, calcular: g, simular: f, posicoes: i, cena: j, figuras: l };
a.TerraEquip = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
