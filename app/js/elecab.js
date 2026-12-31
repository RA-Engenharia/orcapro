/*RA:d7557dd2e3ed6d646ca6ba14a9502f4f:10448350a3d74ca10f0b60d9a274f75a*/
(function (a) {
"use strict";
function b(x, y, z) { return x + " " + (x === 1 ? y : z); }
function c(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) { } } return null; }
function d() { return c("NativCalc", "./nativcalc.js"); }
function e(x, y) {
var z = typeof x === "string" ? x.trim() : x;
if (typeof z === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(z)) z = z.replace(/\./g, "");
var A = typeof z === "string" ? Number(z.replace(",", ".")) : Number(z); return x != null && x !== "" && isFinite(A) ? A : y;
}
function f(x) { return (Math.round(x * 10) / 10).toFixed(1).replace(".", ","); }
function g(x) { return (Math.round(x * 100) / 100).toFixed(2).replace(".", ","); }
function h(x) { return Math.round(x * 100) / 100; }
function i(x) { return Object.prototype.toString.call(x) === "[object Array]" ? x : []; }
var j = { "5e": { nome: "Categoria 5e", d: 5.2, vmax: 2.5 }, "6": { nome: "Categoria 6", d: 6.2, vmax: 10 }, "6a": { nome: "Categoria 6A", d: 7.5, vmax: 10 } };
var k = [6, 8, 12, 16, 20, 24, 28, 32, 36, 42, 44];
var l = [[50, 50], [100, 50], [150, 50], [200, 50], [150, 100], [200, 100], [300, 100], [400, 100], [500, 100], [600, 100]];
var m = { om3: { nome: "fibra multimodo OM3", "1": 550, "10": 300 }, om4: { nome: "fibra multimodo OM4", "1": 550, "10": 400 },
os2: { nome: "fibra monomodo OS2", "1": 5000, "10": 10000 }, utp: { nome: "par trançado categoria 6A", "1": 90, "10": 90 } };
var n = { categoria: "6", velocidade: "1", patch: 10, folga: 3, reserva: 20, portas: 24, poeSw: 370, wCam: 8, wAp: 25, wTel: 7,
bitrate: 4, dias: 30, grava: 100, backbone: "om3", velBk: "10", nobreak: true };
var o = ["patch", "folga", "reserva", "portas", "poeSw", "wCam", "wAp", "wTel", "bitrate", "dias", "grava"];
var p = { nome: "", pontos: 0, area: 0, cameras: 0, aps: 0, tel: 0, dmin: 0, dmax: 0, dbk: 0 };
var q = ["pontos", "area", "cameras", "aps", "tel", "dmin", "dmax", "dbk"];
function r(x, y) {
var z = {}; Object.keys(p).forEach(function (A) { z[A] = x && x[A] != null && x[A] !== "" ? x[A] : p[A]; });
q.forEach(function (A) { z[A] = e(z[A], 0); });
z.nome = String(z.nome || "").trim() || "Pavimento " + (y + 1);
return z;
}
function s(x) {
var y = {}; Object.keys(n).forEach(function (z) { y[z] = n[z]; });
Object.keys(x || {}).forEach(function (z) { if (x[z] !== "" && x[z] != null) y[z] = x[z]; });
o.forEach(function (z) { y[z] = e(y[z], n[z]); });
y.pavimentos = i(x && x.pavimentos).map(r);
return y;
}
function t(x, y, z) { return (x + y) / 2 + z; }
function u(x) { return x <= 0 ? 0 : (x <= 12.95 ? 15.4 : (x <= 25.5 ? 30 : (x <= 51 ? 60 : 90))); }
function v(x) {
var y = d(), z = s(x);
function A(U) { return y.invalido("ele-cab", U); }
var B = j[z.categoria], C = m[z.backbone], D = Number(z.velocidade), E = String(z.velBk);
if (!z.pavimentos.length) return A("Acrescente ao menos um pavimento com os pontos.");
if (!B || !C || !(D === 1 || D === 2.5 || D === 10) || !(E === "1" || E === "10")) return A("Escolha a categoria, a velocidade e o backbone.");
if (!(z.portas === 24 || z.portas === 48)) return A("Switch de 24 ou 48 portas.");
if (!(z.reserva >= 0 && z.reserva <= 100 && z.folga >= 0 && z.patch >= 0 && z.poeSw >= 0 && z.wCam >= 0 && z.wAp >= 0 && z.wTel >= 0)) return A("Reserva, folga, patch cords e potências não podem ser negativos (reserva até 100 %).");
if (!(z.bitrate > 0 && z.dias > 0 && z.grava > 0 && z.grava <= 100)) return A("Gravação: taxa em Mbit/s, dias e percentual do tempo (até 100).");
var F, G;
for (F = 0; F < z.pavimentos.length; F++) {
G = z.pavimentos[F];
if (q.some(function (U) { return G[U] < 0; })) return A(G.nome + ": valores negativos.");
if (["pontos", "cameras", "aps", "tel"].some(function (U) { return G[U] % 1 !== 0; })) return A(G.nome + ": quantidades são números inteiros.");
if (!(G.pontos + G.cameras + G.aps > 0)) return A(G.nome + ": informe os pontos, as câmeras ou os pontos de acesso.");
if (G.tel > G.pontos) return A(G.nome + ": os telefones PoE são parte dos pontos, não podem passar deles.");
if (!(G.dmax > 0 && G.dmax >= G.dmin)) return A(G.nome + ": informe a menor e a maior distância do rack ao ponto.");
if (G.pontos + G.cameras + G.aps > 2000) return A(G.nome + ": mais de 2.000 enlaces num só rack; divida o pavimento.");
}
var H = z.pavimentos.filter(function (U) { return !(U.dbk > 0); });
if (z.pavimentos.length > 1 && H.length !== 1) return A(H.length ? "Há " + H.length + " pavimentos com distância 0 até a sala principal (" + H.map(function (U) { return U.nome; }).join(", ") + "): só o da sala principal fica com 0." : "Nenhum pavimento está com distância 0: marque com 0 o que tem a sala principal.");
var I = z.backbone !== "utp";
var J = [z.wCam, z.wAp, z.wTel];
var K = y.novo("ele-cab"), L = "NBR 14565 (a conferir no texto oficial)", M = [];
var N = { enlaces: 0, caixas: 0, cabo: 0, caixasBk: 0, caboBk: 0, panels: 0, switches: 0, distrib: 0, nvr: 0, organizadores: 0, racks: 0, cameras: 0, aps: 0, fibra: 0, dio: 0, poe: 0, nobreaks: 0 };
function O(U) {
var V = U.pontos + U.cameras + U.aps, W = Math.ceil(V * (1 + z.reserva / 100) - 1e-9);
return { T: V, portas: W, panels: Math.ceil(W / 24), switches: Math.ceil(W / z.portas) };
}
var P = 0, Q = 0, R = 0, S = 0;
z.pavimentos.forEach(function (U) {
S += U.cameras;
if (!(U.dbk > 0)) return;
var V = O(U); R += V.switches;
if (I) P += V.switches > 2 ? 12 : 6; else Q += 2;
});
z.pavimentos.forEach(function (U) {
var V = U.nome + ": ", W = O(U), X = W.T, Y = !(U.dbk > 0);
var Z = t(U.dmin, U.dmax, z.folga), _ = Math.floor(305 / Z + 1e-9), $ = U.dmax + z.folga, aa = $ + z.patch;
K.ver(V + "enlace permanente mais longo ≤ 90 m", h($), 90, "m", { norma: L, obs: f(U.dmax) + " m de caminho + " + f(z.folga) + " m de folga" });
K.ver(V + "canal (enlace + patch cords) ≤ 100 m", h(aa), 100, "m", { norma: L, obs: "patch cords somando " + f(z.patch) + " m" });
if (D === 10 && z.categoria === "6") K.ver(V + "10 Gbit/s em categoria 6 até 55 m", h(aa), 55, "m", { norma: "TIA TSB-155 (a conferir)", ressalva: aa > 37, obs: "acima de 37 m depende da diafonia entre cabos (certificar); para 100 m, categoria 6A" });
if (_ < 1) { _ = 1; K.aviso(V + "lance médio de " + f(Z) + " m não sai de uma caixa de 305 m sem emenda."); }
var ba = Math.ceil(X / _);
if (U.area > 0) {
var ca = Math.ceil(U.area / 10 - 1e-9) * 2;
K.ver(V + "tomadas de trabalho ≥ 2 a cada 10 m²", ca, U.pontos, "un", { norma: L, soAviso: true, obs: f(U.area) + " m²" });
K.ver(V + "área atendida por uma sala ≤ 1.000 m²", h(U.area), 1000, "m²", { norma: L, soAviso: true, obs: "sala de telecomunicações " + (U.area <= 500 ? "3,0 × 2,2 m" : U.area <= 800 ? "3,0 × 2,8 m" : "3,0 × 3,4 m") });
}
var da = W.panels, ea = W.switches;
var fa = I && !Y ? 1 : 0, ga = 0, ha = 0;
if (Y) {
if (I) fa = Math.ceil(P / 24); else da += Math.ceil(Q / 24);
ga = R > 0 ? Math.ceil(R / 24) : 0;
ha = S > 0 ? 1 : 0;
}
var ia = da + ea + ga;
var ja = da + ea + ga + ia + fa + 2 * ha, ka = 1 + (z.nobreak ? 2 : 0), la = 1, ma, na;
for (;;) {
ma = ja + la * ka; na = Math.ceil(ma * (1 + z.reserva / 100) - 1e-9);
if (Math.ceil(na / 44) <= la) break;
la = Math.ceil(na / 44);
}
var oa = 44;
if (la === 1) for (F = 0; F < k.length; F++) if (k[F] >= na) { oa = k[F]; break; }
var pa = U.cameras * u(z.wCam) + U.aps * u(z.wAp) + U.tel * u(z.wTel), qa = ea * z.poeSw;
var ra = [U.cameras ? z.wCam : 0, U.aps ? z.wAp : 0, U.tel ? z.wTel : 0], sa = Math.max.apply(null, ra);
if (sa > 0) K.ver(V + "equipamento dentro do máximo de uma porta PoE", h(sa), 71.3, "W", { norma: "IEEE 802.3bt", obs: sa > 25.5 && sa <= 71.3 ? "pede switch 802.3bt (PoE++)" : "" });
if (pa > 0) K.ver(V + "potência PoE pedida ≤ orçamento dos switches", h(pa), qa, "W", { norma: "IEEE 802.3af/at/bt", obs: b(ea, "switch", "switches") + " de " + f(z.poeSw) + " W; soma pela classe de cada porta (15,4 / 30 / 60 / 90 W)" });
if (sa > 12.95 && z.categoria !== "6a") K.ver(V + "categoria 6A com PoE+ ou PoE++", 1, 1, "", { sit: "atencao", norma: "regra geral CeTI/USP", obs: "cabos agrupados aquecem: a referência exige 6A" });
var ta = X * Math.PI * B.d * B.d / 4, ua = ta / 0.4, va = null;
for (F = 0; F < l.length; F++) if (l[F][0] * l[F][1] >= ua) { va = l[F]; break; }
if (!va) K.aviso(V + "cabos demais para uma calha de 600 × 100 mm: dividir em mais de um caminho na saída da sala.");
var wa = U.dbk > 0 ? U.dbk + 2 * z.folga : 0;
if (U.dbk > 0) {
K.ver(V + "backbone até a sala principal ≤ alcance", h(wa), C[E], "m", { norma: I ? "IEEE 802.3 (classes " + E + " Gbit/s; a conferir)" : L, obs: C.nome + ", com " + f(z.folga) + " m de folga em cada ponta" });
if (!I) K.ver(V + "canal do backbone em par trançado ≤ 100 m", h(wa + z.patch), 100, "m", { norma: L });
}
var xa = I && U.dbk > 0 ? (ea > 2 ? 12 : 6) : 0;
M.push({ nome: U.nome, p: U, principal: Y, enlaces: X, lance: Z, porCaixa: _, caixas: ba, portas: W.portas, panels: da, switches: ea, distrib: ga, nvr: ha,
organizadores: ia, dio: fa, u: ma, uFinal: na, rack: oa, racks: la, poe: pa, poeDisp: qa, calha: va, areaCabos: ta, fibras: xa });
N.enlaces += X; N.caixas += ba; N.cabo += X * Z; N.panels += da; N.switches += ea; N.distrib += ga; N.nvr += ha; N.organizadores += ia; N.racks += la;
N.cameras += U.cameras; N.aps += U.aps; N.dio += fa; N.poe += pa; N.nobreaks += z.nobreak ? la : 0;
if (xa) N.fibra += wa;
else if (!I && U.dbk > 0) { N.caboBk += 2 * wa; N.caixasBk += Math.ceil(2 / Math.max(1, Math.floor(305 / wa))); }
});
if (D > B.vmax) K.ver("Categoria do cabo suporta a velocidade pretendida", D, B.vmax, "Gbit/s", { norma: L, obs: B.nome });
var T = N.cameras * z.bitrate * 1e6 / 8 * 86400 * z.dias * (z.grava / 100) / 1e12;
if (N.cameras > 0) {
K.premissa("Gravação das câmeras", g(T) + " TB úteis: " + b(N.cameras, "câmera", "câmeras") + " × " + f(z.bitrate) + " Mbit/s × " + Math.round(z.dias) + " dias × " + Math.round(z.grava) + " % do tempo", "taxa conforme resolução, codec e cena — conferir na folha da câmera");
K.premissa("Gravador (NVR)", "com ao menos " + Math.ceil(N.cameras * (1 + z.reserva / 100) - 1e-9) + " canais e discos para " + g(T) + " TB úteis (somar a redundância escolhida)", "");
}
K.premissa("Meio físico", B.nome + " U/UTP, diâmetro usual " + f(B.d) + " mm; " + C.nome + " no backbone", "");
K.premissa("Encaminhamento", "ocupação máxima de 40 %; caixa de passagem a cada 30 m e em toda curva; raio de curva de 6 vezes o diâmetro do eletroduto (10 vezes acima de 50 mm)", "TIA-569 (a conferir)");
K.premissa("Energia", "cabos de dados separados dos de força e cruzando-os a 90°", "TIA-569 / NBR 14565 (a conferir)");
K.premissa("Aterramento", "rack e calhas ligados à barra de aterramento de telecomunicações da sala", "NBR 14565 / TIA-607 (a conferir)");
K.premissa("Aceitação", "certificar todos os enlaces e identificar tomadas, portas e cabos", "NBR 14565 (a conferir)");
N.fibra = Math.ceil(N.fibra);
return K.fechar({ assinatura: y.assinatura(z), e: z, cat: B, bk: C, andares: M, tot: N, tb: T, temFibra: I });
}
var w = { calcular: v, lanceMedio: t, CATEGORIAS: j, BACKBONE: m, PADRAO: n, PAV: p };
a.EleCab = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
