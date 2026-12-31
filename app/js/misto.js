/*RA:00471870940c50a9be8f4a834078a685:0c0e306b103194237a6ba9ac2ab1dfb4*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(w, x) { if (w == null || w === "") return x; var y = Number(String(w).replace(",", ".")); return isFinite(y) ? y : x; }
function e(w, x) { if (w == null || !isFinite(w)) return "-"; x = x == null ? 2 : x; return (Math.round(w * Math.pow(10, x)) / Math.pow(10, x)).toFixed(x).replace(".", ","); }
var f = 200000;
var g = 0.0002;
var h = { basalto: [1.2, "basalto / diabásio"], granito: [1.0, "granito / gnaisse"], calcario: [0.9, "calcário"], arenito: [0.7, "arenito"] };
var i = { residencial: [0.4, 0.3, "Residencial (ψ1 = 0,4 · ψ2 = 0,3)"], comercial: [0.6, 0.4, "Escritório, comércio, acesso público (ψ1 = 0,6 · ψ2 = 0,4)"], deposito: [0.7, 0.6, "Depósito, arquivo, biblioteca (ψ1 = 0,7 · ψ2 = 0,6)"] };
var j = [13, 16, 19, 22];
var k = 415;
function l(w) {
var x = b("PerfisAco", "./perfisaco.js"), y = b("AcoSecao", "./acosecao.js"); if (!x || !y || !w) return null;
var z = x.obter(w); if (!z) return null;
var A = y.dePerfil(z, z.forma); if (!A) return null;
return { cat: z, mm: A, nome: z.nome };
}
function m(w, x, y) {
if (w.tipo !== "deck") return { Rg: 1, Rp: y === "2008" ? 1 : 0.75, caso: "pino soldado direto na mesa, laje maciça" };
if (w.orient === "par") return { Rg: w.bF / w.hF >= 1.5 ? 1 : 0.85, Rp: 0.75, caso: "nervura paralela à viga, bF/hF = " + e(w.bF / w.hF, 2) };
return { Rg: x <= 1 ? 1 : (x === 2 ? 0.85 : 0.7), Rp: w.emh >= 50 ? 0.75 : 0.6, caso: "nervura perpendicular, " + x + " pino(s) por nervura, emh = " + e(w.emh, 0) + " mm" };
}
function n(w, x, y, z, A) {
var B = Math.PI * w * w / 4, C = 0.5 * B * Math.sqrt(x * y) / 1.25, D = z * A * B * k / 1.25;
return { Q: Math.min(C, D), concreto: C, aco: D, Acs: B };
}
function o(w, x, y, z, A) {
if (w === "2008") {
if (y > 25) return { v: 1, txt: "vão acima de 25 m: interação completa obrigatória" };
var B = Math.max(0.4, 1 - f / (578 * x) * (0.75 - 0.03 * y));
return { v: Math.min(1, B), txt: "1 − E/(578·fy)·(0,75 − 0,03·Le) ≥ 0,40" };
}
var C = 0.75 - 0.030 * y, D = C > 0 ? 1 - f / (580 * x) * C : 1;
var E = z ? 1 : 0.85, F = Math.max(0.7, A), G = 0.4 * F, H = Math.min(1, Math.max(G, E * F * F * D));
return { v: H, txt: "cp·cr²·η0 ≥ 0,4·cr, com cp = " + e(E, 2) + ", cr = " + e(F, 2) + ", η0 = " + e(D, 3) };
}
function p(w, x, y, z, A, B, C) {
var D = w.A * x, E = y * z * A, F = Math.min(C, D, E), G = F / (y * z);
var H = (D - F) / 2, I = 0, J = 0, K = w.d / 2, L;
if (H <= 1e-6) { H = 0; L = "na laje"; }
else {
var M = w.bf * w.tf, N = w.d - 2 * w.tf, O = Math.max(0, w.A - 2 * M), P = H / x;
if (P <= M) { I = P / w.bf; J = I / 2; L = "na mesa de cima do perfil"; }
else { var Q = O / N, R = (P - M) / Q; I = w.tf + R; J = (M * w.tf / 2 + (P - M) * (w.tf + R / 2)) / P; L = "na alma do perfil"; }
K = (w.A * w.d / 2 - P * (w.d - J)) / (w.A - P);
}
var S = H * (w.d - K - J) + F * (A - G / 2 + B + w.d - K);
return { M: S, Ccd: F, Cad: H, Tad: D - H, a: G, yp: I, yc: J, yt: K, onde: L };
}
function q(w, x, y, z, A) {
var B = x / A, C = w.d + z, D = C + y, E = (w.A * w.d / 2 + B * y * (C + y / 2)) / (w.A + B * y), F = y;
if (E > C) {
var G = w.A / B, H = -G + Math.sqrt(G * G + 2 * G * (D - w.d / 2));
F = H; E = D - H;
}
var I = w.Ix + w.A * Math.pow(E - w.d / 2, 2) + B * F * F * F / 12 + B * F * Math.pow(D - F / 2 - E, 2);
return { I: I, y: E, W: I / E, nE: A };
}
function r(w, x, y, z, A) {
var B = b("AcoDim8800", "./acodim8800.js"); if (!B) return null;
var C = [], D = 40, E;
for (E = 0; E <= D; E++) { var F = y * E / D; C.push({ x: F, N: 0, Mz: A * F * (y - F) / 2, My: 0, Vy: A * (y / 2 - F), Vz: 0, comb: "construção" }); }
var G = []; for (E = 1; E <= z; E++) G.push(y * E / (z + 1));
var H = B.verificarBarra({ secao: w.mm, aco: x, estacoes: C, L: y, travamentos: { mais: G, menos: G }, papel: "viga" });
if (!H.verificacoes) return null;
var I = null, J = null;
H.verificacoes.forEach(function (K) { if (/^Flexão em torno do eixo de maior/.test(K.nome)) I = K; if (K.nome === "Cortante") J = K; });
return { flexao: I, cortante: J, avisos: H.avisos || [] };
}
function s(w) {
var x = {};
x.edicao = String(w.edicao) === "2008" ? "2008" : "2024";
x.L = d(w.vao, 0) * 1000;
x.lados = [{ tipo: w.lado1Tipo === "balanco" ? "balanco" : "viga", d: d(w.lado1, 0) * 1000 }, { tipo: w.lado2Tipo === "balanco" ? "balanco" : "viga", d: d(w.lado2, 0) * 1000 }];
x.perfil = w.perfil; x.aco = w.aco || "ASTM A572 Gr.50";
x.tipoLaje = w.tipoLaje === "deck" ? "deck" : "macica";
x.tc = d(w.tc, 0); x.hF = x.tipoLaje === "deck" ? d(w.hF, 75) : 0;
x.bF = d(w.bF, 0); x.sNerv = d(w.sNerv, 0); x.orient = w.orient === "par" ? "par" : "perp"; x.emh = d(w.emh, 50);
x.fck = d(w.fck, 25); x.agregado = h[w.agregado] ? w.agregado : "granito";
x.d = d(w.pino, 19); x.hPino = d(w.hPino, 0); x.n = Math.floor(d(w.nPinos, 0));
x.escorada = !!w.escorada; x.trav = Math.max(0, Math.floor(d(w.travamentos, 0)));
x.pesoLaje = d(w.pesoLaje, null); x.pesoForma = x.tipoLaje === "deck" ? d(w.pesoForma, 0.10) : 0;
x.g2 = d(w.g2, 0); x.q = d(w.q, 0); x.qc = d(w.qc, 1.0);
x.uso = i[w.uso] ? w.uso : "comercial";
x.contraflecha = Math.max(0, d(w.contraflecha, 0)); x.limDiv = d(w.limDiv, 350);
return x;
}
function t(w, x, y) {
if (!(w.L >= 1000 && w.L <= 40000)) return "Informe o vão da viga (entre 1 e 40 m).";
if (!(w.lados[0].d > 0 || w.lados[1].d > 0)) return "Informe a distância até a viga vizinha (ou até a borda da laje) em pelo menos um lado.";
if (!x) return "Escolha um perfil I do catálogo (W, HP, VS ou CVS).";
if (x.mm.forma !== "I") return "Só perfil I duplamente simétrico nesta versão.";
if (!y) return "Aço não encontrado: escolha um da lista.";
if (!(w.tc >= 50 && w.tc <= 400)) return w.tipoLaje === "deck" ? "Informe o concreto acima da fôrma (no mínimo 50 mm)." : "Informe a espessura da laje maciça (entre 50 e 400 mm).";
if (w.tipoLaje === "deck") {
if (!(w.hF >= 30 && w.hF <= 75)) return "A altura da nervura da fôrma deve ficar entre 30 e 75 mm (limite da norma para a viga mista).";
if (!(w.bF > 0)) return "Informe a largura média da nervura (bF), do catálogo da fôrma.";
if (w.orient === "perp" && !(w.sNerv > 0)) return "Informe o espaçamento entre nervuras, do catálogo da fôrma.";
}
if (!(w.fck >= 20 && w.fck <= 50)) return "O fck deve ficar entre 20 e 50 MPa (faixa coberta).";
if (!(w.d >= 12 && w.d <= 23)) return "Diâmetro do pino fora da faixa (13 a 22 mm).";
if (w.q < 0 || w.g2 < 0) return "Cargas não podem ser negativas.";
return "";
}
function u(w) {
var x = c(), y = s(w || {}), z = l(y.perfil), A = b("AcoMateriais", "./acomateriais.js"), B = A && A.aco ? A.aco(y.aco) : null;
var C = t(y, z, B); if (C) return x.invalido("metal-misto", C);
var D = z.mm, E = z.cat, F = B.fy, G = F / 1.10;
var H = y.L, I = H / 1000;
var J = E.dl || D.d - 2 * D.tf - 2 * (E.r || 0), K = J / D.tw, L = 3.76 * Math.sqrt(f / F);
if (K > L) return x.invalido("metal-misto", "Alma semicompacta ou esbelta (h/tw = " + e(K, 1) + " > " + e(L, 1) + "): esta versão só calcula alma compacta. Escolha um perfil de alma mais grossa.");
var M = x.novo("metal-misto");
var N = 0, O = 0, P = [];
y.lados.forEach(function (db) {
if (!(db.d > 0)) { P.push("0"); return; }
var eb = db.tipo === "viga" ? db.d / 2 : db.d, fb = Math.min(H / 8, eb);
N += fb; O += eb; P.push(e(fb, 0));
});
var Q = y.tc, R = y.hF, S = y.fck / 1.4, T = y.fck <= 40 ? 1 : Math.pow(40 / y.fck, 1 / 3), U = 0.85 * T * S;
var V = y.edicao === "2008" ? 1 : h[y.agregado][0], W = 4760 * V * Math.sqrt(y.fck);
var X = y.pesoLaje != null ? y.pesoLaje : 25 * (Q + R / 2) / 1000;
var Y = X * O / 1000, Z = E.massa * 9.80665 / 1000 + y.pesoForma * O / 1000, _ = Y + Z, $ = y.g2 * O / 1000, aa = y.q * O / 1000, ba = y.qc * O / 1000;
var ca = 1.35 * Y + 1.25 * Z + 1.5 * $ + 1.5 * aa, da = 1.25 * Y + 1.15 * Z + 1.3 * ba;
var ea = ca * H * H / 8, fa = ca * H / 2;
var ga = { tipo: y.tipoLaje, orient: y.orient, bF: y.bF, hF: R, emh: y.emh };
var ha = y.tipoLaje === "deck" && y.orient === "perp" ? Math.floor(H / 2 / y.sNerv + 1e-9) : 0;
if (y.tipoLaje === "deck" && y.orient === "perp" && ha < 1) return x.invalido("metal-misto", "O espaçamento das nervuras é maior que meio vão: confira os dados da fôrma.");
var ia = Math.min(D.A * G, U * N * Q);
function ja(db) {
var eb = ha ? Math.ceil(db / ha) : 0, fb = m(ga, eb, y.edicao), gb = n(y.d, y.fck, W, fb.Rg, fb.Rp), hb = db * gb.Q;
if (ha && eb > 1) {
var ib = Math.floor(db / ha), jb = db - ib * ha, kb = ib ? n(y.d, y.fck, W, m(ga, ib, y.edicao).Rg, fb.Rp).Q : 0;
hb = (ha - jb) * ib * kb + jb * (ib + 1) * n(y.d, y.fck, W, m(ga, ib + 1, y.edicao).Rg, fb.Rp).Q;
if (!jb) gb = n(y.d, y.fck, W, fb.Rg, fb.Rp);
}
var lb = p(D, G, U, N, Q, R, hb), mb = Math.min(1, hb / ia);
var nb = o(y.edicao, F, I, y.escorada, ea / lb.M);
return { n: db, porNerv: eb, ft: fb, Q: gb, SQ: hb, mp: lb, eta: mb, etaMin: nb };
}
var ka = ha ? 3 * ha : Math.floor(H / 2 / (4 * y.d)) * 2, la = null, ma = !(y.n > 0), na;
if (!ma) la = ja(y.n);
else {
for (na = 1; na <= Math.max(1, ka); na++) { la = ja(na); if (la.eta >= la.etaMin.v - 1e-9 && la.mp.M >= ea) break; }
if (!la) la = ja(1);
}
var oa = la.mp, pa = la.eta;
var qa = null;
for (na = 1; na <= 4000; na++) { var ra = ja(na); if (ra.SQ >= ia - 1e-6) { qa = na; break; } if (ha && na >= 3 * ha) break; }
M.ver("Momento fletor na viga mista", ea / 1e6, oa.M / 1e6, "kN·m", { item: "linha neutra " + oa.onde + (pa < 1 ? " · interação parcial" : " · interação completa") });
M.ver("Grau de interação mínimo", la.etaMin.v, pa, "", { item: la.etaMin.txt, obs: "exigido ≤ o fornecido pelos conectores" });
var sa = r(z, B, H / 1000, y.escorada ? 0 : y.trav, da);
var ta = null;
if (sa && sa.cortante) ta = sa.cortante.resistencia * 1000;
M.ver("Força cortante (só o perfil de aço)", fa / 1000, ta != null ? ta / 1000 : null, "kN", { item: "NBR 8800, 5.4.3" });
var ua = sa && sa.flexao ? sa.flexao.resistencia * 1e6 : null;
if (!y.escorada) {
var va = da * H * H / 8;
M.ver("Concretagem sem escora: momento no perfil isolado", va / 1e6, ua != null ? ua / 1e6 : null, "kN·m", { item: "flambagem lateral com Lb = " + e(I / (y.trav + 1), 2) + " m" });
M.ver("Concretagem sem escora: cortante", da * H / 2 / 1000, ta != null ? ta / 1000 : null, "kN", { item: "NBR 8800, 5.4.3" });
}
if (sa) sa.avisos.forEach(function (db) { M.aviso(db); });
var wa = f / W, xa = q(D, N, Q, R, wa), ya = q(D, N, Q, R, 3 * wa), za = Math.sqrt(pa);
var Aa = function (db) { return D.Ix + za * (db.I - D.Ix); }, Ba = function (db) { return D.Wx + za * (db.W - D.Wx); };
var Ca = Aa(xa), Da = Aa(ya), Ea = 5 * Math.pow(H, 4) / (384 * f), Fa = i[y.uso][0], Ga = i[y.uso][1];
var Ha = Ea * _ / (y.escorada ? Ca : D.Ix), Ia = Ea * $ / Ca, Ja = Ha + Ia;
var Ka = y.escorada ? _ + $ : $;
var La = Ea * Ka * (1 / Da - 1 / Ca);
var Ma = g * (W / 3) * N * Q, Na = D.d + R + Q / 2 - ya.y, Oa = Ma * Na * H * H / (8 * f * Da);
var Pa = La + Oa, Qa = Ea * Ga * aa / Da, Ra = Ja + Pa + Qa;
var Sa = y.contraflecha;
if (Sa > Ja + 1e-9) { M.aviso("Contraflecha de " + e(Sa, 0) + " mm maior que a flecha permanente imediata (" + e(Ja, 1) + " mm): só se desconta até esse valor."); Sa = Ja; }
var Ta = H / y.limDiv;
M.ver("Flecha total (permanente, fluência, retração e uso)", Ra - Sa, Ta, "mm", { item: "L/" + e(y.limDiv, 0), obs: Sa > 0 ? "já descontada a contraflecha de " + e(Sa, 0) + " mm" : "" });
var Ua = y.escorada
? (_ + $) * H * H / 8 / Ba(ya) + aa * H * H / 8 / Ba(xa)
: _ * H * H / 8 / D.Wx + $ * H * H / 8 / Ba(ya) + aa * H * H / 8 / Ba(xa);
M.ver("Tensão de serviço na mesa de baixo", Ua, F, "MPa", { item: "regime elástico (combinação rara)" });
var Va = Ja + Ea * Fa * aa / Ca;
M.ver("Vibração do piso (flecha na combinação frequente)", Va, 20, "mm", { soAviso: true, item: "limite usual de 20 mm para caminhada; avaliação dinâmica não feita" });
var Wa = Q + R;
M.ver("Diâmetro do pino ≤ 2,5 × espessura da mesa", y.d, 2.5 * D.tf, "mm", { item: "pino fora da linha da alma" });
var Xa = y.hPino > 0 ? y.hPino : (y.tipoLaje === "deck" ? Math.min(R + 50, Wa - 15) : Math.min(100, Wa - 20));
M.ver("Comprimento do pino ≥ 4 diâmetros", 4 * y.d, Xa, "mm", {});
M.ver("Cobrimento sobre a cabeça do pino ≥ 10 mm", 10, Wa - Xa, "mm", {});
if (y.tipoLaje === "deck") {
M.ver("Fôrma de aço: diâmetro do pino ≤ 19 mm", y.d, 19, "mm", {});
M.ver("Pino acima da fôrma ≥ 40 mm", 40, Xa - R, "mm", {});
M.ver("Largura média da nervura ≥ 50 mm", 50, y.bF, "mm", {});
}
var Ya = ha ? y.sNerv * Math.max(1, Math.floor(ha / la.n)) : (H / 2) / la.n;
var Za = 1;
if (!ha) { var _a = (y.tipoLaje === "deck" ? 4 : 6) * y.d; while (Ya * Za < _a && Za < 3) Za++; Ya = Ya * Za; }
var $a = (y.tipoLaje === "deck" ? 4 : 6) * y.d, ab = Math.min(8 * Wa, y.tipoLaje === "deck" && y.orient === "perp" ? 915 : 1e9);
M.ver("Espaçamento mínimo entre pinos ao longo da viga", $a, Ya, "mm", {});
M.ver("Espaçamento máximo entre pinos ao longo da viga", Ya, ab, "mm", { item: "8 × espessura da laje" + (y.tipoLaje === "deck" && y.orient === "perp" ? " e 915 mm" : "") });
if (ha && la.porNerv > 3) M.ver("Pinos por nervura", la.porNerv, 3, "un", {});
if (Za > 1 || la.porNerv > 1) { var bb = (Math.max(Za, la.porNerv) - 1) * 4 * y.d + y.d; M.ver("Pinos lado a lado cabem na mesa (4 diâmetros entre eles)", bb, D.bf - 2 * 20, "mm", { item: "folga de 20 mm de cada lado" }); }
M.premissa("Edição", "ABNT NBR 8800:" + y.edicao);
M.premissa("Perfil e aço", E.nome + " · " + B.id + " (fy " + F + " MPa)", E.fabricante || E.serie);
M.premissa("Laje", y.tipoLaje === "deck" ? "fôrma de aço: " + e(R, 0) + " mm de nervura + " + e(Q, 0) + " mm de concreto, nervuras " + (y.orient === "perp" ? "perpendiculares" : "paralelas") : "maciça de " + e(Q, 0) + " mm");
M.premissa("Concreto", "fck " + e(y.fck, 0) + " MPa · Ec = " + e(W, 0) + " MPa" + (y.edicao === "2024" ? " (" + h[y.agregado][1] + ")" : ""));
M.premissa("Largura efetiva", e(N, 0) + " mm (" + P.join(" + ") + ")");
M.premissa("Cargas por metro", "peso próprio " + e(_, 2) + " · revestimentos " + e($, 2) + " · sobrecarga " + e(aa, 2) + " kN/m · na concretagem " + e(ba, 2) + " kN/m");
M.premissa("Combinações", "última 1,35·laje + 1,25·aço + 1,5·(revestimentos + uso) · concretagem 1,25·laje + 1,15·aço + 1,3·obra");
M.premissa("Peso da laje", e(X, 2) + " kN/m²" + (y.pesoLaje != null ? " (informado)" : " (calculado a 25 kN/m³" + (R ? ", meia nervura" : "") + ")"));
M.premissa("Construção", y.escorada ? "escorada até o concreto atingir 0,75·fck" : "sem escora; travamentos intermediários na concretagem: " + y.trav);
M.premissa("Retração", "εsh = 200·10⁻⁶ com Ec/3, como força excêntrica na laje", "modelo do comentário AISC I3");
M.premissa("Fluência", "αE de longa duração = 3·αE");
if (y.tipoLaje === "deck") M.pendencia("A fôrma de aço (vão na concretagem e laje mista) não foi verificada: confira na tabela do fabricante.");
else M.pendencia("A laje entre as vigas (armadura e flecha) não foi verificada: calcule-a no concreto.");
M.pendencia("Armadura transversal na linha dos conectores (cisalhamento longitudinal da laje) não calculada.");
if (y.tipoLaje === "deck" && y.pesoLaje == null) M.pendencia("Peso da laje com fôrma estimado: informe o do catálogo do fabricante.");
if (!y.escorada && y.trav === 0) M.aviso("Na concretagem a viga foi considerada sem travamento no vão inteiro. Se a fôrma fixada na mesa travar a viga, informe os travamentos.");
if (Za > 1) M.aviso("Pinos em " + Za + " linhas lado a lado sobre a mesa.");
M.norma("ABNT NBR 8800:" + y.edicao); M.norma("ABNT NBR 8681"); M.norma("ABNT NBR 6120");
var cb = {
entrada: y, perfil: E.nome, aco: { id: B.id, fy: F }, s: { d: D.d, bf: D.bf, tf: D.tf, tw: D.tw, A: D.A, Ix: D.Ix, massa: E.massa },
b: N, trib: O, L: H, tc: Q, hF: R, wd: ca, wdc: da, g1: _, g2: $, q: aa, MSd: ea, VSd: fa, VRd: ta, MRd: oa.M, MRda: ua,
pn: oa, Fhd: ia, QRd: la.Q.Q, QRdConcreto: la.Q.concreto, QRdAco: la.Q.aco, Rg: la.ft.Rg, Rp: la.ft.Rp, caso: la.ft.caso, eta: pa, etaMin: la.etaMin.v,
nMeio: la.n, nTotal: 2 * la.n, nCompleta: qa, automatico: ma, porNervura: la.porNerv, linhas: Za, passo: Ya, hPino: Xa, d: y.d,
curta: xa, longa: ya, Ief: { curta: Ca, longa: Da }, flecha: { g1: Ha, g2: Ia, d1: Ja, fluencia: La, retracao: Oa, d2: Pa, d3: Qa, total: Ra, contraflecha: Sa, final: Ra - Sa, limite: Ta }, sigma: Ua,
quantidades: { acoKg: E.massa * I, pinos: 2 * la.n, concretoM3: (Q + R / 2) / 1000 * (O / 1000) * I, lajeM2: O / 1000 * I }
};
return M.fechar({ tipo: "misto", dados: cb, assinatura: x.assinatura(w) });
}
var v = { calcular: u, momentoPlastico: p, homogeneizada: q, fatores: m, qrd: n, etaMinimo: o, normalizar: s, AGREGADOS: h, USOS: i, PINOS: j };
a.Misto = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
