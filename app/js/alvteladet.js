/*RA:0822fd2b7ed703c0f13018053df730be:6d39e24796ac48818103a267b58c2658*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function c(m) { return Array.isArray(m) ? m : []; }
function d(m) { return String(Math.round(m * 1000) / 10).replace(".", ","); }
var e = "#B0127B", f = "#9a9a9a", g = "#c77b4e", h = "#d9d6cf";
function i() { return b("AlvTela", "./alvtela.js"); }
function j(m, n) {
var o = c(m).concat(c(n)), p = {}, q = []; o.forEach(function (r) { p[r.id] = r; r.telas = []; });
o.forEach(function (r) {
var s = {};
c(r.pag && r.pag.telas).forEach(function (t) { var u = t.motivo + "|" + t.face + "|" + t.sent; if (!s[u]) { s[u] = { parede: r.id, nome: r.nome, com: t.com, nomeCom: p[t.com] ? p[t.com].nome : "", motivo: t.motivo, larg: t.larg, cod: t.cod, rolo: t.rolo, dobra: t.dobra, x0: t.x0, x1: t.x1, face: t.face, sent: t.sent, juntas: [], ys: [] }; q.push(s[u]); } s[u].juntas.push(t.junta); s[u].ys.push(t.y); });
});
q.forEach(function (r) {
var s = p[r.parede], t = s.f; function u(v, w) { var x = v - t.L / 2; return [t.cx + x * t.co + w * t.si, t.cz - x * t.si + w * t.co]; }
r.pts = [u(r.x0, -r.larg / 2), u(r.x1, -r.larg / 2), u(r.x1, r.larg / 2), u(r.x0, r.larg / 2)]; r.centro = u((r.x0 + r.x1) / 2, 0); r.ponto = u(r.face, 0); r.dir = [r.sent * t.co, -r.sent * t.si]; r.meia = s.l / 2; r.parPts = [u(r.sent > 0 ? r.face : 0, -s.l / 2), u(r.sent > 0 ? t.L : r.face, -s.l / 2), u(r.sent > 0 ? t.L : r.face, s.l / 2), u(r.sent > 0 ? r.face : 0, s.l / 2)];
});
q.sort(function (r, s) { return Math.round((r.ponto[1] - s.ponto[1]) * 2) || r.ponto[0] - s.ponto[0]; });
q.forEach(function (r, s) {
r.n = "T" + (s + 1); var t = p[r.parede], u = p[r.com];
t.telas.push({ n: r.n, s0: r.x0, s1: r.x1, ys: r.ys });
if (u && !r.rolo) { var v = r.ponto[0] - u.f.cx, w = r.ponto[1] - u.f.cz, x = v * u.f.co - w * u.f.si + u.f.L / 2, y = (t.f.y0 || 0) - (u.f.y0 || 0); u.telas.push({ n: r.n, s0: x - r.larg / 2, s1: x + r.larg / 2, ys: r.ys.map(function (z) { return z + y; }), topo: true }); }
});
return q;
}
function k(m, n) {
var o = m.D, p = b("AcoPranchas", "./acopranchas.js"), q = i(), r = m.geo.area, s = []; m.d.pavs.forEach(function (ca) { c(ca.telas).forEach(function (da) { s.push({ p: ca, t: da }); }); });
p.tituloVista(o, r.x + 4, r.y + 2, "TELA DE AMARRAÇÃO", "MEDIDAS EM CENTÍMETROS");
var t = 2, u = r.y + 18, v = (r.w - 10) / 3, w = r.h * 0.52, x = s.filter(function (ca) { return !ca.t.rolo; })[0], y = x || s[0], z = y.t.meia * 200;
var A = null; m.d.pavs.forEach(function (ca) { ca.paredes.forEach(function (da) { if (!A && x && (da.id === x.t.com || da.id === x.t.parede)) A = da; }); }); var B = A ? A.l * 100 : 14, C = y.t.larg * 100, D = "SINAPI " + y.t.cod;
function E(ca, da) { var ea = r.x + 2 + ca * (v + 3); o.ret(ea, u, v, w, "MET-FINA"); o.texto(ea + 5, u + 8, da, 3, { peso: 0.2 }); return ea; }
function F(ca, da, ea, fa, ga) { var ha; n.poli(o, [[ca, da], [ca + ea, da], [ca + ea, da + fa], [ca, da + fa]], e, 0.10, 0.35, e); for (ha = ga; ha < ea - 0.2; ha += ga) n.ferro(o, ca + ha, da, ca + ha, da + fa, 0.13, e); for (ha = ga; ha < fa - 0.2; ha += ga) n.ferro(o, ca, da + ha, ca + ea, da + ha, 0.13, e); }
function G(ca, da) { var ea = 0; da.forEach(function (ga) { ea += p.quebrar(ga, 2.5, v - 10).length * 3.6 + 0.8; }); var fa = u + w - 3 - ea; da.forEach(function (ga) { fa += o.textos(ca + 5, fa, [ga], 2.5, { wmax: v - 10 }) + 0.8; }); }
var H = Math.min(t, (v - 78) / 62), I = E(0, "1. ENCONTRO EM PLANTA"), J = I + 34, K = u + w * 0.42, L;
n.caixa(o, J, K - 26 * H, B * H, (52 + z) * H, f, 0.4, 0.35); for (L = -1; L < 2; L += 2) o.linha(J, K + z * H / 2 + L * 20 * H, J + B * H, K + z * H / 2 + L * 20 * H, "MET-FINA");
n.caixa(o, J + B * H, K, 1 * H, z * H, h, 1, 0.13); n.caixa(o, J + (B + 1) * H, K, 42 * H, z * H, g, 0.4, 0.35); o.linha(J + (B + 20) * H, K, J + (B + 20) * H, K + z * H, "MET-FINA");
F(J + (B - 10) * H, K + (z - C) / 2 * H, 50 * H, C * H, 1.5 * H);
o.cota(J + (B - 10) * H, K + z * H, J + B * H, K + z * H, -9, "10"); o.cota(J + B * H, K + z * H, J + (B + 40) * H, K + z * H, -9, "40"); o.cota(J + (B + 43) * H, K + (z - C) / 2 * H, J + (B + 43) * H, K + (z + C) / 2 * H, -6, d(C / 100));
o.chamada(J + B * H / 2, K - 18 * H, J + B * H + 16, K - 22 * H, ["PAREDE QUE PASSA INTEIRA", "BLOCO DE " + d(B / 100)], { h: 2.5, dir: 1 }); o.chamada(J + (B + 30) * H, K + 0.8 * H, J + (B + 30) * H + 6, K - 8 * H, ["PAREDE QUE CHEGA", "BLOCO DE " + d(z / 100)], { h: 2.5, dir: 1 }); o.chamada(J + (B + 12) * H, K + (z + C) / 2 * H - 0.6, J + (B + 12) * H, K + z * H + 24, ["TELA 50 x " + d(C / 100) + ", MALHA " + q.PECA.malha.toUpperCase(), "FIO " + q.PECA.fio.toUpperCase() + " (" + D + ")"], { h: 2.5, dir: 1 });
G(I, ["A tela fica deitada dentro da massa, com 40 cm na parede que chega e 10 cm na outra. Não aparece em nenhuma das faces.", "Encher de massa a junta em pé entre as duas paredes.", "Quem passa inteira sobe primeiro ou junto; nenhum bloco entra na outra parede.", "Onde a tela cruza um furo com graute, abrir a malha: o ferro e o graute têm de passar."]);
I = E(1, "2. ENCONTRO DE FRENTE: EM QUAIS JUNTAS"); H = Math.min(4 / 3, (w - 62) / 172, (v - 88) / 79); J = I + 26; K = u + w - 36; var M = 20, N = 8, O, P;
n.caixa(o, J - 4, K, (B + 57) * H + 5, 4, "#777777", 1, 0.25);
for (O = 0; O < N; O++) { n.caixa(o, J, K - (O * M + 20) * H, B * H, 19 * H, f, 0.4, 0.18); for (P = 0; P < 4; P++) { var Q = P * 20 - (O % 2 ? 10 : 0), R = Math.max(0, Q), S = Math.min(56, Q + 19); if (S - R > 2) n.caixa(o, J + (B + 1 + R) * H, K - (O * M + 20) * H, (S - R) * H, 19 * H, g, 0.4, 0.18); } o.texto(J - 4.5, K - (O * M + 10) * H, String(O + 1), 2.5, { al: "C", meio: true }); }
for (O = 2; O < N; O += 2) { var T = K - (O * M + 0.5) * H; n.ferro(o, J + (B - 10) * H, T, J + (B + 40) * H, T, 0.7, e); o.texto(J + (B + 60) * H + 2, T, (O + 1) + "ª JUNTA: TELA", 2.5, { meio: true, cor: e }); }
o.texto(J + (B + 60) * H + 2, K - 0.5 * H, "1ª JUNTA: ASSENTAMENTO", 2.5, { meio: true });
G(I, ["Junta sim, junta não, a partir da terceira. Onde há porta ou janela encostada, a junta que cai no vão fica sem tela.", "Em cima da última fiada não vai tela: ali é a cinta, ou o aperto da vedação."]);
I = E(2, "3. QUANDO A TELA NÃO ATRAVESSA"); H = Math.min(2, (v - 86) / 50); J = I + 14; K = u + 20;
n.caixa(o, J, K, B * H, 30 * H, f, 0.4, 0.35); n.caixa(o, J + B * H, K, H, 30 * H, h, 1, 0.13); n.caixa(o, J + (B + 1) * H, K, 34 * H, 9 * H, g, 0.4, 0.25); n.caixa(o, J + (B + 1) * H, K + 10 * H, 34 * H, 19 * H, g, 0.4, 0.25);
n.ferro(o, J + B * H + 0.5, K + 9.5 * H, J + (B + 35) * H, K + 9.5 * H, 0.7, e); n.ferro(o, J + B * H + 0.5, K + 9.5 * H, J + B * H + 0.5, K + 19.5 * H, 0.7, e); n.ferro(o, J + (B - 2.7) * H, K + 11.5 * H, J + (B + 0.6) * H, K + 11.5 * H, 1, "#111111");
o.cota(J, K + 9.5 * H, J, K + 19.5 * H, 6, "10"); o.chamada(J + B * H, K + 11.5 * H, J + (B + 37) * H, K + 8 * H, ["PINO COM ARRUELA,", "JUNTO DA DOBRA"], { h: 2.5, dir: 1 }); o.chamada(J + B * H + 0.5, K + 18 * H, J + (B + 37) * H, K + 24 * H, ["10 CM DOBRADOS", "A 90 GRAUS NA FACE"], { h: 2.5, dir: 1 });
var U = K + 30 * H + 16, V = Math.min(1, (v - 20) / 120); o.texto(I + 5, U, "JUNTA EM CIMA DE JUNTA NO MEIO DA PAREDE (DE FRENTE)", 2.5, { peso: 0.2 }); U += 5; J = I + 10;
for (O = 0; O < 4; O++) for (P = 0; P < 3; P++) { Q = P * 40 - (O === 0 ? 20 : 0); R = Math.max(0, Q); S = Math.min(119, Q + 39); n.caixa(o, J + R * V, U + (3 - O) * 20 * V, (S - R) * V, 19 * V, f, 0.4, 0.18); if (O === 0 && P === 2) n.caixa(o, J + 100 * V, U + 60 * V, 19 * V, 19 * V, f, 0.4, 0.18); }
n.ferro(o, J, U + 39.5 * V, J + 79.5 * V, U + 39.5 * V, 0.7, e); o.cota(J, U + 79 * V, J + 39.5 * V, U + 79 * V, -5, "40"); o.cota(J + 39.5 * V, U + 79 * V, J + 79.5 * V, U + 79 * V, -5, "40");
G(I, ["Fiadas que não casam, ou parede que já estava pronta: a tela dobra 10 cm na face e prende com pino e arruela, o mais perto possível da dobra.", "Junta em cima de junta: primeiro tentar acertar a medida da parede. Se não der, tela de 80 cm cortada do rolo (malha " + q.ROLO.malha + ", fio " + q.ROLO.fio + ", SINAPI " + q.ROLO.cod + "), junta sim, junta não."]);
var W = u + w + 8, X = r.x + 4, Y = [{ t: "TELA", w: 16 }, { t: "PAVIMENTO", w: 36 }, { t: "PAREDE QUE CHEGA", w: 38 }, { t: "NA PAREDE", w: 26 }, { t: "POR QUE", w: 88 }, { t: "MEDIDA (cm)", w: 28 }, { t: "PEÇAS", w: 16 }, { t: "JUNTAS", w: 58 }], Z = Y.reduce(function (ca, da) { return ca + da.w; }, 0), _ = Math.max(4, Math.floor((r.y + r.h - W - 14) / 5));
var $ = s.map(function (ca) { var da = ca.t, ea = da.juntas; return [da.n, ca.p.nome.toUpperCase(), String(da.nome).toUpperCase(), String(da.nomeCom || "-").toUpperCase(), q.MOTIVO[da.motivo].toUpperCase() + (da.dobra ? " (DOBRADA)" : ""), (da.rolo ? "80" : "50") + " x " + d(da.larg), String(ea.length), ea.length > 5 ? ea[0] + "ª, " + ea[1] + "ª ... " + ea[ea.length - 1] + "ª" : ea.map(function (fa) { return fa + "ª"; }).join(", ")]; });
o.texto(X, W + 3, "ONDE VAI CADA TELA", o.E.T.marca, { peso: 0.2 }); o.tabela(X, W + 6, Y, $.slice(0, _), { fs: 2.5, fsc: 2.5, hl: 5 }); if ($.length > _) { o.textos(X, W + 13 + _ * 5, ["Mais " + ($.length - _) + " encontro(s) iguais: o número de cada um está na planta da 2ª fiada."], 2.5, { wmax: Z }); m.avisos.push("Quadro de telas: " + ($.length - _) + " linha(s) não couberam na folha."); }
var aa = i().resumo([].concat.apply([], s.map(function (ca) { return ca.t.ys.map(function () { return ca.t; }); }))), ba = X + Z + 12;
o.texto(ba, W + 3, "QUANTIDADE", o.E.T.marca, { peso: 0.2 }); o.tabela(ba, W + 6, [{ t: "TELA", w: 104 }, { t: "PEÇAS", w: 18 }, { t: "TOTAL", w: 26 }, { t: "SINAPI", w: 22 }], aa.map(function (ca) { return [q.nome(ca).toUpperCase(), String(ca.n), ca.rolo ? ca.m2.toFixed(2).replace(".", ",") + " m²" : ca.m.toFixed(1).replace(".", ",") + " m", ca.cod]; }), { fs: 2.5, fsc: 2.5, hl: 5 });
o.textos(ba, W + 20 + aa.length * 5, ["No orçamento, a composição de alvenaria de vedação do SINAPI já traz a tela e o pino: não somar de novo.", "Regras de execução: Thomaz et al. (2009), citado em UFSC (2019). Onde há tela, o cálculo não conta com uma parede ajudando a outra."], 2.5, { wmax: 168 });
return { escala: "INDICADA" };
}
var l = { dados: j, folha: k, COR: e };
a.AlvTelaDet = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
