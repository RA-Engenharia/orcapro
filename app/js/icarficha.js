/*RA:36085c4e0c11b87ece6ba0bc0e7d4ba9:e4f5fa06888fc3a0ca07895c120a1a20*/
(function (a) {
"use strict";
var b = "[a levantar]";
var c = {
guindaste: {
patolaA: { rotulo: "base longitudinal das patolas", onde: "desenho de dimensões da ficha técnica", usa: ["reações", "solo", "tombamento"] },
patolaB: { rotulo: "base transversal das patolas", onde: "desenho de dimensões da ficha técnica", usa: ["reações", "solo", "tombamento"] },
forcaPatolaMax_kN: { rotulo: "força máxima por patola", onde: "ficha técnica (Liebherr publica)", usa: ["patolas"] },
sapataLado_m: { rotulo: "lado da sapata da patola", onde: "ficha técnica / desenho", usa: ["solo"] },
giroU: { rotulo: "posição do eixo de giro no chassi (em relação ao centro das patolas)", onde: "desenho de dimensões", usa: ["reações", "solo", "tombamento"] },
chassiMassa_t: { rotulo: "massa do chassi (o que não gira)", onde: "ficha (pesos por eixo) ou fabricante", usa: ["reações", "solo", "tombamento"] },
chassiCgU: { rotulo: "CG do chassi", onde: "cargas por eixo da ficha", usa: ["reações", "solo", "tombamento"] },
superMassa_t: { rotulo: "massa da superestrutura (giro, cabine, guincho)", onde: "fabricante (raramente publicado)", usa: ["reações", "solo", "tombamento"] },
superCgR: { rotulo: "CG da superestrutura (raio a partir do giro)", onde: "fabricante", usa: ["reações", "solo", "tombamento"] },
contrapeso_t: { rotulo: "massa do contrapeso", onde: "ficha técnica", usa: ["reações", "solo", "tombamento"] },
contrapesoRaio: { rotulo: "raio do CG do contrapeso", onde: "desenho (raio de giro da traseira)", usa: ["reações", "solo", "tombamento"] },
lancaMassa_t: { rotulo: "massa da lança", onde: "fabricante (raro publicar)", usa: ["reações", "solo", "tombamento"] },
lancaCgR: { rotulo: "CG da lança (raio)", onde: "fabricante", usa: ["reações", "solo", "tombamento"] },
peU: { rotulo: "posição do pé da lança (raio a partir do giro)", onde: "desenho de dimensões / diagrama de alcance", usa: ["cinemática"] },
peW: { rotulo: "altura do pino do pé da lança", onde: "desenho de dimensões / diagrama de alcance", usa: ["cinemática"] },
alfaMax: { rotulo: "ângulo máximo da lança", onde: "diagrama de alcance", usa: ["cinemática"] },
dPonta: { rotulo: "distância mínima da ponta ao gancho (moitão + limitador)", onde: "ficha / manual", usa: ["cinemática"] },
cabo: { rotulo: "cabo: tração máxima por perna e ruptura mínima", onde: "ficha / certificado do cabo", usa: ["cabo"] },
moitao: { rotulo: "moitão: peso, polias, capacidade", onde: "placa do moitão", usa: ["moitão"] }
},
munck: {
patolaA: { rotulo: "base longitudinal dos apoios (patolas × eixo traseiro ou patolas traseiras)", onde: "montagem no caminhão (implementador)", usa: ["reações", "solo", "tombamento"] },
patolaB: { rotulo: "abertura das patolas", onde: "ficha técnica do guindaste", usa: ["reações", "solo", "tombamento"] },
forcaPatolaMax_kN: { rotulo: "força máxima por patola", onde: "ficha técnica do guindaste", usa: ["patolas"] },
sapataLado_m: { rotulo: "lado da sapata da patola", onde: "ficha técnica", usa: ["solo"] },
giroU: { rotulo: "posição do guindaste no chassi", onde: "montagem (implementador)", usa: ["reações", "solo", "tombamento"] },
taraCaminhao_kg: { rotulo: "tara do caminhão", onde: "CRLV do caminhão", usa: ["reações", "solo", "tombamento"] },
caminhaoCgU: { rotulo: "CG do caminhão vazio", onde: "pesagem por eixo / ficha do veículo", usa: ["reações", "solo", "tombamento"] },
guindasteMassa_kg: { rotulo: "massa do guindaste articulado", onde: "ficha técnica do guindaste", usa: ["reações", "solo", "tombamento"] },
L1: { rotulo: "comprimento da 1ª lança", onde: "desenho do guindaste", usa: ["cinemática"] },
L2: { rotulo: "comprimento da 2ª lança (recolhida)", onde: "desenho do guindaste", usa: ["cinemática"] },
extMax: { rotulo: "curso das extensões hidráulicas", onde: "ficha (alcance hidráulico)", usa: ["cinemática"] },
colunaW: { rotulo: "altura da articulação da coluna", onde: "desenho do guindaste", usa: ["cinemática"] }
}
};
function d(k) { var l = +k; return k !== null && k !== "" && k !== undefined && isFinite(l) ? l : null; }
function e(k) { var l = k && k.fonte || {}; return (l.doc || "catálogo") + (l.levantamento ? " (levantamento " + l.levantamento + ")" : ""); }
function f(k, l, m, n) {
k = k || {}; n = n || {};
var o = k.tipo === "munck";
var p = { id: k.id || null, tipo: o ? "munck" : "guindaste", nome: [k.fabricante, k.modelo].filter(Boolean).join(" "), fontes: {}, notas: [], estimadosNaForma: [] };
var q = e(k);
function r(F, G, H, I) { var J = d(G); if (J == null) return; p[F] = J; p.fontes[F] = H; if (I) p.notas.push(I); }
Object.keys(c[p.tipo]).forEach(function (F) { if (F !== "cabo" && F !== "moitao") p[F] = null; });
["caboTmax_kN", "caboRuptura_kN", "moitaoCap_kN", "moitaoMassa_kg", "moitaoPernas"].forEach(function (F) { p[F] = null; });
p.moitoes = [];
if (!o) {
var s = k.patolas_m || [];
r("patolaA", s[0], q + (k.patolas_status ? " — " + k.patolas_status : ""), k.patolas_status ? "Base das patolas " + k.patolas_status + ": conferir no desenho de dimensões." : "");
r("patolaB", s[1], q + (k.patolas_status ? " — " + k.patolas_status : ""));
var t = (k.forca_patola_kN || []).map(d).filter(function (F) { return F > 0; });
var u = k.ficha && k.ficha.pagDados ? ", p. " + k.ficha.pagDados : "";
if (t.length) r("forcaPatolaMax_kN", Math.max.apply(null, t), q + u, t.length > 1 ? "Força máxima de apoio (Fmax) publicada em duas configurações de patola: " + t.join(" e ") + " kN — adotado o MAIOR (" + Math.max.apply(null, t) + " kN), o pior caso para o solo." : "");
r("contrapeso_t", k.contrapeso_t, q);
if (k.lanca_m) { r("Lmin", k.lanca_m[0], q); r("Lmax", k.lanca_m[k.lanca_m.length - 1], q); }
r("alturaMax_m", k.altura_max_m, q); r("raioMax_m", k.raio_max_m, q);
if (k.dim_m) { r("comprimento", k.dim_m[0], q); r("largura", k.dim_m[1], q); r("altura", k.dim_m[2], q); }
r("eixos", k.eixos, q);
r("moitao_kg", k.moitao_kg, q);
var v = k.ficha;
if (v) {
var w = q + ", desenho de dimensões p. " + v.pagDim, x = q + ", p. " + v.pagDados;
if (d(v.giroFrente_m) > 0 && d(v.giroTras_m) > 0) {
r("giroU", (v.giroTras_m - v.giroFrente_m) / 2, w + " (giro a " + String(v.giroFrente_m).replace(".", ",") + " m das patolas dianteiras e " + String(v.giroTras_m).replace(".", ",") + " m das traseiras)");
if (p.patolaA == null || Math.abs(p.patolaA - (v.giroFrente_m + v.giroTras_m)) < 0.01) { p.patolaA = v.giroFrente_m + v.giroTras_m; p.fontes.patolaA = w; }
if (p.fontes.patolaB) p.fontes.patolaB = w;
p.notas = p.notas.filter(function (F) { return F.indexOf("Base das patolas") !== 0; });
}
r("sapataLado_m", v.sapata_m, w);
if (v.raioTraseira_m && v.raioTraseira_m.length) r("raioTraseira_m", Math.max.apply(null, v.raioTraseira_m), w);
r("alfaMax", v.alfaMax_graus, x);
if (v.cabo) { r("caboTmax_kN", v.cabo[2], x + " (tração máxima por perna)"); r("caboDiam_mm", v.cabo[0], x); r("caboComp_m", v.cabo[1], x); }
r("giro_rpm", v.giro_rpm, x); r("icar_m_min", v.icar_m_min, x);
(v.notas || []).forEach(function (F) { p.notas.push(F); });
p.moitoes = (v.moitoes || []).map(function (F, G) { return { idx: G, cap_t: F[0], polias: F[1], pernas: F[2], massa_t: F[3], fonte: x }; });
var y = d(n.moitaoIdx);
if (y != null && p.moitoes[y]) {
var z = p.moitoes[y];
r("moitaoCap_kN", z.cap_t * 9.80665, x + " (moitão de " + String(z.cap_t).replace(".", ",") + " t)");
r("moitaoMassa_kg", z.massa_t * 1000, x); r("moitaoPernas", z.pernas, x);
p.moitao = z;
}
}
} else {
var A = (k.patolas_m || []).map(d).filter(function (F) { return F > 0; });
if (A.length) r("patolaB", Math.max.apply(null, A), q, A.length > 1 ? "Abertura das patolas: " + A.join(" / ") + " m na ficha — adotada a maior (a da tabela de carga com patolas totalmente abertas). Conferir na montagem." : "");
r("guindasteMassa_kg", k.peso_kg, q);
r("alcanceHid_m", k.alcance_hid_m, q); r("alcanceMax_m", k.alcance_max_m, q); r("alturaMax_m", k.altura_max_m, q);
r("momento_tm", k.momento_tm, q);
var B = k.ficha;
if (B) {
var C = q + ", p. " + B.pagDados;
r("larguraTransporte_m", B.larguraTransporte_m, C); r("espacoMontagem_m", B.espacoMontagem_m, C);
r("anguloAbertura_graus", B.anguloAbertura_graus, C); r("raioMin_m", B.raioMin_m, C); r("alcanceVertHid_m", B.alcanceVertHid_m, C);
}
var D = m || {};
if (d(D.tara_kg) > 0) r("taraCaminhao_kg", D.tara_kg, D.fonte || "CRLV do caminhão (informado)");
if (d(D.comprimento_m) > 0) r("comprimento", D.comprimento_m, D.fonte || "ficha do veículo (informado)");
if (d(D.entreEixos_m) > 0) r("entreEixos_m", D.entreEixos_m, D.fonte || "ficha do veículo (informado)");
}
var E = l || {};
Object.keys(E).forEach(function (F) {
var G = E[F]; if (!G || d(G.v) == null || !String(G.fonte || "").trim()) return;
p[F] = d(G.v); p.fontes[F] = "informado: " + String(G.fonte).trim();
});
p.faltas = g(p);
return p;
}
function g(k) {
var l = c[k.tipo] || {}, m = [];
Object.keys(l).forEach(function (n) {
if (n === "cabo" || n === "moitao") { if (k[n === "cabo" ? "caboTmax_kN" : "moitaoCap_kN"] == null) m.push({ campo: n, rotulo: l[n].rotulo, onde: l[n].onde, usa: l[n].usa }); return; }
if (k[n] == null) m.push({ campo: n, rotulo: l[n].rotulo, onde: l[n].onde, usa: l[n].usa });
});
return m;
}
function h(k) {
var l = { ok: true, erros: [], cinza: [], faltas: (k && k.faltas) || [] };
if (!k) { l.ok = false; l.erros.push("sem ficha"); return l; }
if (k.Lmin != null && k.Lmax != null && !(k.Lmin < k.Lmax)) { l.ok = false; l.erros.push("lança: Lmin ≥ Lmax"); }
["patolaA", "patolaB"].forEach(function (n) { if (k[n] != null && !(k[n] > 0)) { l.ok = false; l.erros.push(n + " ≤ 0"); } });
Object.keys(k.fontes || {}).forEach(function (n) { if (!String(k.fontes[n] || "").trim()) { l.ok = false; l.erros.push(n + " sem fonte"); } });
var m = {};
l.faltas.forEach(function (n) { (n.usa || []).forEach(function (o) { m[o] = 1; }); });
l.cinza = Object.keys(m);
return l;
}
function i(k) {
k = k || {};
var l = {}, m = { tipo: k.tipo, estimado: l };
function n(v, w, x) { if (w != null) return w; l[v] = true; return x; }
if (k.tipo === "munck") {
var o = n("comprimento", k.comprimento, 8.5), p = 2.5;
m.caminhao = { comprimento: o, largura: p, cabine: { comprimento: 2.1, altura: 2.0 }, chassiAltura: 1.0, rodaD: 1.0, eixos: [o / 2 - 1.0, -o / 2 + 2.2, -o / 2 + 1.0] };
l.caminhaoDetalhe = true;
m.giroU = n("giroU", k.giroU, (o - 3.05) / 2);
m.colunaW = n("colunaW", k.colunaW, 3.2);
m.base = { largura: n("larguraTransporte_m", k.larguraTransporte_m, 1.3), comprimento: n("espacoMontagem_m", k.espacoMontagem_m, 1.3) };
m.anguloMax = k.anguloAbertura_graus != null ? k.anguloAbertura_graus : null;
var q = k.alcanceHid_m || k.alcanceMax_m || 8;
m.L1 = n("L1", k.L1, Math.max(2.5, q * 0.42));
m.L2 = n("L2", k.L2, Math.max(2.0, q * 0.36));
m.extMax = n("extMax", k.extMax, Math.max(0, q - m.L2 - 0.6));
m.patolaB = n("patolaB", k.patolaB, p + 2);
m.patolaA = n("patolaA", k.patolaA, o - 2.75);
} else {
var r = n("comprimento", k.comprimento, 12), s = n("largura", k.largura, 2.55), t = n("eixos", k.eixos, 3);
m.chassi = { comprimento: r, largura: s, altura: 1.0, rodaD: 1.2, eixos: [] };
for (var u = 0; u < t; u++) m.chassi.eixos.push(r / 2 - 1.8 - u * (r - 3.4) / Math.max(1, t - 1));
l.chassiDetalhe = true;
m.cabineMotorista = { comprimento: 2.0, altura: 1.9 }; l.cabineMotorista = true;
m.giroU = n("giroU", k.giroU, 0);
m.plataforma = { raio: s * 0.45, altura: 0.5 }; l.plataforma = true;
m.superestrutura = { comprimento: r * 0.32, largura: s * 0.9, altura: 1.1 }; l.superestrutura = true;
m.contrapeso = { raio: n("contrapesoRaio", k.contrapesoRaio, k.raioTraseira_m != null ? k.raioTraseira_m - 0.45 : s * 1.15), largura: s * 0.95, altura: 1.0, comprimento: 0.9 };
m.raioTraseira = k.raioTraseira_m != null ? k.raioTraseira_m : null;
m.peU = n("peU", k.peU, -0.6);
m.peW = n("peW", k.peW, 2.5);
m.Lmin = n("Lmin", k.Lmin, 9); m.Lmax = n("Lmax", k.Lmax, 30);
m.secoes = 4; l.secoes = true;
m.dPonta = n("dPonta", k.dPonta, 3.0);
m.alfaMax = n("alfaMax", k.alfaMax, 82);
m.patolaA = n("patolaA", k.patolaA, r * 0.55);
m.patolaB = n("patolaB", k.patolaB, s + 3.5);
m.sapataLado = n("sapataLado_m", k.sapataLado_m, 0.6);
}
return m;
}
var j = { A_LEVANTAR: b, CAMPOS: c, montar: f, faltas: g, validar: h, forma: i };
a.IcarFicha = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
