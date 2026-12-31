/*RA:9e6dc42a6a01231261f9b1064af825df:3e12796a21c28a7afd6a9a8d8b70b089*/
(function (a) {
"use strict";
var b = "NBR 7190:1997";
var c = {
"C20-con": { grupo: "conifera", nome: "C 20 (conífera)", fc0k: 20, fvk: 4, Ec0m: 3500, rhoBas: 400, rhoAp: 500, fonte: b + ", Tabela 8" },
"C25-con": { grupo: "conifera", nome: "C 25 (conífera)", fc0k: 25, fvk: 5, Ec0m: 8500, rhoBas: 450, rhoAp: 550, fonte: b + ", Tabela 8" },
"C30-con": { grupo: "conifera", nome: "C 30 (conífera)", fc0k: 30, fvk: 6, Ec0m: 14500, rhoBas: 500, rhoAp: 600, fonte: b + ", Tabela 8" },
"C20-dic": { grupo: "dicotiledonea", nome: "C 20 (dicotiledônea)", fc0k: 20, fvk: 4, Ec0m: 9500, rhoBas: 500, rhoAp: 650, fonte: b + ", Tabela 9" },
"C30-dic": { grupo: "dicotiledonea", nome: "C 30 (dicotiledônea)", fc0k: 30, fvk: 5, Ec0m: 14500, rhoBas: 650, rhoAp: 800, fonte: b + ", Tabela 9" },
"C40-dic": { grupo: "dicotiledonea", nome: "C 40 (dicotiledônea)", fc0k: 40, fvk: 6, Ec0m: 19500, rhoBas: 750, rhoAp: 950, fonte: b + ", Tabela 9" },
"C60-dic": { grupo: "dicotiledonea", nome: "C 60 (dicotiledônea)", fc0k: 60, fvk: 8, Ec0m: 24500, rhoBas: 800, rhoAp: 1000, fonte: b + ", Tabela 9" }
};
var d = { permanente: 0.60, longa: 0.70, media: 0.80, curta: 0.90, instantanea: 1.10, fonte: b + ", Tabela 10 (madeira serrada, MLC, compensado)" };
var e = { 1: 1.0, 2: 1.0, 3: 0.8, 4: 0.8, fonte: b + ", Tabela 11 (madeira serrada, MLC, compensado)" };
var f = { primeira: 1.0, segunda: 0.8, fonte: b + ", 6.4.4 (conífera: sempre 0,8)" };
var g = { c: 1.4, t: 1.8, v: 1.8, fonte: b + ", 6.4.5" };
var h = {
"12": { permanente: 0.8, longa: 0.8, media: 0.3, curta: 0.1 },
"34": { permanente: 2.0, longa: 2.0, media: 1.0, curta: 0.5 },
fonte: b + ", Tabela 15"
};
var i = {
tatajuba: { nome: "Tatajuba (Bagassa guianensis)", grupo: "dicotiledonea", classe1997: "C40-dic", classe2022: "nativa:D40", gamaCarga: 10.0,
classeLiteratura: "nativa:D60 (NBR 7190-3:2022, Tab. A.1, fc0,k 64,62 MPa)",
fonteGama: "NBR 6120:2019, Tabela 1 (adotado 10 kN/m³ no PROJ-EST, a favor da segurança)", rhoKLig: 550,
fonteRhoK: "PROJ-EST R00 calc_ligacoes.py: classe ≥ D40, ρk 550 kg/m³ (EN 338) — premissa do RT", uso: "pilares, vigas, piso seco" },
itauba: { nome: "Itaúba (Mezilaurus itauba)", grupo: "dicotiledonea", classe1997: "C40-dic", classe2022: "nativa:D40", gamaCarga: 10.0,
fonteGama: "NBR 6120:2019, Tabela 1 (p. 16): Itaúba não consta pelo nome; dicotiledônea classe C60 = 10 kN/m³ (NBR 7190-3:2022, Tab. A.1: D60)",
rhoKLig: 550, fonteRhoK: "mesma premissa do RT para a Tatajuba (classe ≥ D40, ρk 550 kg/m³, EN 338) — a favor da segurança",
classeLiteratura: "nativa:D60 (NBR 7190-3:2022, Tab. A.1, fc0,k 61,71 MPa)", uso: "pergolado, brise, ripado (especificação do cliente 11/10/2026)" },
pinus_cca: { nome: "Pinus elliottii/taeda tratado em autoclave (CCA)", grupo: "conifera", classe1997: "C25-con", gamaCarga: 6.0,
fonteGama: "NBR 6120:2019, Tabela 1 (p. 16): coníferas C20 = 5, C25 = 5,5, C30 = 6 kN/m³ (U = 12 %); adotado 6 kN/m³, o maior, a favor da segurança (pinus tratado em autoclave)",
rhoKLig: 330, fonteRhoK: "PROJ-EST R00 calc_ligacoes.py: Pinus ≥ C20, ρk 330 kg/m³ — premissa do RT",
uso: "wood frame (montantes, guias, travessas), forro" }
};
var j = {
QUIO_R03_PISO: {
nome: "PROJ-EST R03 — piso seco (critério conservador do RT, NBR 7190:1997)",
kmod: 0.70 * 0.80 * 0.80, kmodPartes: "kmod1 0,70 (longa) × kmod2 0,80 (umidade 3/4) × kmod3 0,80",
gw: { c: 1.4, t: 1.8, v: 1.8 }, flexaoPor: "fc0d", fc90Fator: 0.25,
gamaG: 1.4, gamaQ: 1.4, psi2: 0.4, phi: 2.0, limVao: 350, limBalanco: 175, eRigidez: "kmod·Ec0m",
fonte: "calc_piso_v18.py / piso_pw.py (quiosque de referência) — NBR 7190:1997 6.4 e Tab. 10–11, 15; NBR 8681 (γ 1,4)",
completo: true
},
NBR7190_2022: {
nome: "NBR 7190-1:2022 (vigente)", completo: false, edicao: "2022",
falta: "use MadMateriais.perfil2022({carregamento, umidade, produto, limVao, limBalanco}) — o kmod depende da obra"
}
};
var k = "NBR 7190-1:2022";
var l = {};
[["D20", 20, 4, 10000, 500], ["D30", 30, 5, 12000, 625], ["D40", 40, 6, 14500, 750], ["D50", 50, 7, 16500, 850], ["D60", 60, 8, 19500, 1000]]
.forEach(function (u) {
l["nativa:" + u[0]] = { origem: "nativa_cp", grupo: "dicotiledonea", nome: u[0] + " (nativa, corpo de prova)", fc0k: u[1], fvk: u[2], Ec0m: u[3],
rho12: u[4], E005: 0.7 * u[3], fonte: k + ", Tabela 2 (fm,d = ft0,d = fc0,d e E0,05 = 0,7·Ec0,m para nativas)" };
});
var m = {
C14: [14, 8, 0.4, 16, 2.0, 3.0, 7, 4.7, 0.2, 0.4, 290, 350], C16: [16, 10, 0.4, 17, 2.2, 3.2, 8, 5.4, 0.3, 0.5, 310, 370],
C18: [18, 11, 0.4, 18, 2.2, 3.4, 9, 6.0, 0.3, 0.6, 320, 380], C20: [20, 12, 0.4, 19, 2.3, 3.6, 9.5, 6.4, 0.3, 0.6, 330, 390],
C22: [22, 13, 0.4, 20, 2.4, 3.8, 10, 6.7, 0.3, 0.6, 340, 410], C24: [24, 14, 0.4, 21, 2.5, 4.0, 11, 7.4, 0.4, 0.7, 350, 420],
C27: [27, 16, 0.4, 22, 2.6, 4.0, 12, 7.7, 0.4, 0.7, 370, 450], C30: [30, 18, 0.4, 23, 2.7, 4.0, 12, 8.0, 0.4, 0.8, 380, 460],
C35: [35, 21, 0.4, 25, 2.8, 4.0, 13, 8.7, 0.4, 0.8, 400, 480], C40: [40, 24, 0.4, 26, 2.9, 4.0, 14, 9.4, 0.5, 0.9, 420, 500],
C45: [45, 27, 0.4, 27, 3.1, 4.0, 15, 10, 0.5, 0.9, 440, 520], C50: [50, 30, 0.4, 29, 3.2, 4.0, 16, 11, 0.5, 1.0, 460, 550],
D18: [18, 11, 0.6, 18, 7.5, 3.4, 9.5, 8, 0.6, 0.6, 475, 570], D24: [24, 14, 0.6, 21, 7.8, 4.0, 10, 8.5, 0.7, 0.6, 485, 580],
D30: [30, 18, 0.6, 23, 8.0, 4.0, 11, 9.2, 0.7, 0.7, 530, 640], D35: [35, 21, 0.6, 25, 8.1, 4.0, 12, 10, 0.8, 0.8, 540, 650],
D40: [40, 24, 0.6, 26, 8.3, 4.0, 13, 11, 0.9, 0.8, 560, 660], D50: [50, 30, 0.6, 29, 9.3, 4.0, 14, 12, 0.9, 0.9, 620, 750],
D60: [60, 36, 0.6, 32, 11, 4.5, 17, 14, 1.1, 1.1, 700, 840], D70: [70, 42, 0.6, 34, 13.5, 5.0, 20, 16.8, 1.33, 1.25, 900, 1080]
};
Object.keys(m).forEach(function (u) {
var v = m[u];
l["peca:" + u] = { origem: "peca", grupo: u.charAt(0) === "C" ? "conifera" : "dicotiledonea", nome: u + " (peça estrutural)",
fmk: v[0], ft0k: v[1], ft90k: v[2], fc0k: v[3], fc90k: v[4], fvk: v[5], Ec0m: v[6] * 1000, E005: v[7] * 1000, E90m: v[8] * 1000,
Gm: v[9] * 1000, rhok: v[10], rhom: v[11], fonte: k + ", tabela de peças estruturais (7190-4)" };
});
var n = "EN 14080:2013, Tabela 5 (fonte secundária — NBR 7190-6 sem texto)";
[["GL20h", 20, 16, 8400, 7000, 340, 370], ["GL22h", 22, 17.6, 10500, 8800, 370, 410], ["GL24h", 24, 19.2, 11500, 9600, 385, 420],
["GL26h", 26, 20.8, 12100, 10100, 405, 445], ["GL28h", 28, 22.3, 12600, 10500, 425, 460], ["GL30h", 30, 24, 13600, 11300, 430, 480],
["GL32h", 32, 25.6, 14200, 11800, 440, 490]].forEach(function (u) {
l["mlc:" + u[0]] = { origem: "peca", produto: "mlc", grupo: "conifera", nome: "MLC " + u[0] + " (EN 14080)", fmk: u[1], ft0k: u[2], ft90k: 0.5,
fc0k: u[1], fc90k: 2.5, fvk: 3.5, Ec0m: u[3], E005: u[4], E90m: 300, Gm: 650, rhok: u[5], rhom: u[6],
fonte: n + (u[0] === "GL24h" ? "" : " — conferir no PDF"), conferir: u[0] !== "GL24h" };
});
["GL20c", "GL22c", "GL24c", "GL26c", "GL28c", "GL30c", "GL32c"].forEach(function (u) {
l["mlc:" + u] = { origem: "peca", produto: "mlc", grupo: "conifera", nome: "MLC " + u + " (EN 14080)", fmk: Number(u.slice(2, 4)), ft0k: null, ft90k: null,
fc0k: null, fc90k: null, fvk: null, Ec0m: null, E005: null, E90m: null, Gm: null, rhok: null, rhom: null,
incompleta: "classe combinada: valores da EN 14080 Tab. 5 não conferidos — abrir o PDF e preencher", fonte: n };
});
var o = {
clt: { nome: "CLT (madeira laminada cruzada)", valores: null, incompleta: "sem valores com fonte (NBR 7190-7 e ETA do fabricante sem texto na biblioteca)" },
lvl: { nome: "LVL (madeira laminada de lâminas)", valores: null, incompleta: "sem valores com fonte (ETA do fabricante / EN 14374 sem texto na biblioteca)" }
};
var p = {
serrada: { permanente: 0.60, longa: 0.70, media: 0.80, curta: 0.90, instantanea: 1.10 },
recomposta: { permanente: 0.30, longa: 0.45, media: 0.65, curta: 0.90, instantanea: 1.10 },
fonte: k + ", Tabela 4 (serrada, roliça, MLC, MLCC, LVL × recomposta)"
};
var q = { serrada: { 1: 1.00, 2: 0.90, 3: 0.80, 4: 0.70 }, recomposta: { 1: 1.00, 2: 0.95, 3: 0.93, 4: 0.90 },
fonte: k + ", Tabela 5 (MLCC proibido na classe 4)" };
var r = { serrada: { 1: 0.60, 2: 0.80, 3: 0.80, 4: 2.00 }, compensado: { 1: 0.80, 2: 1.00, 3: 1.00, 4: 2.50 },
osb: { 1: 1.50, 2: 2.25, 3: 2.25, 4: null }, fonte: k + ", coeficiente de fluência φ por classe de umidade" };
var s = { c: 1.4, t: 1.4, m: 1.4, v: 1.8, lig: 1.4, fonte: k + " (tração 1,8 → 1,4; cisalhamento 1,8)" };
var t = {
CLASSES_1997: c, KMOD1_1997: d, KMOD2_1997: e, KMOD3_1997: f,
GAMA_1997: g, PHI_1997: h, ESPECIES: i, PERFIS: j,
CLASSES_2022: l, PRODUTOS_SEM_VALOR: o, KMOD1_2022: p, KMOD2_2022: q, PHI_2022: r, GAMA_2022: s
};
t.perfil2022 = function (u) {
u = u || {};
var v = u.produto || "serrada", w = u.umidade, x = u.carregamento;
var y = (p[v] || {})[x], z = (q[v] || {})[w];
var A = (r[u.fluencia || v] || r.serrada)[w];
if (u.phiConservador && w >= 3 && (A == null || A < 2.0)) A = 2.0;
if (y == null || z == null) throw new Error("madmateriais: perfil2022 sem kmod para " + v + "/" + x + "/umidade " + w);
if (A == null) throw new Error("madmateriais: perfil2022 sem φ para umidade " + w + " (OSB na classe 4 não se aplica)");
if (!u.limVao || !u.limBalanco) throw new Error("madmateriais: perfil2022 exige limVao e limBalanco (a Tabela 21 dá faixas; decisão de projeto)");
return {
nome: "NBR 7190-1:2022 — " + v + ", " + x + ", umidade " + w, edicao: "2022", completo: true, fonteSecundaria: true,
kmod: y * z, kmod1: y, kmod2: z, kmodPartes: "kmod1 " + String(y).replace(".", ",") + " (" + x + ") × kmod2 " + String(z).replace(".", ",") + " (umidade " + w + ")",
gw: { c: s.c, t: s.t, m: s.m, v: s.v }, flexaoPor: "fmd", fc90Fator: null,
gamaG: u.gamaG || 1.4, gamaQ: u.gamaQ || 1.4, psi2: u.psi2 == null ? 0.4 : u.psi2, phi: A,
limVao: u.limVao, limBalanco: u.limBalanco, eRigidez: "E0m", flecha: "2022", phiConservador: !!u.phiConservador,
kM: 0.7, betaC: u.betaC != null ? u.betaC : (v === "serrada" ? 0.2 : 0.1),
fonte: k + "; ações NBR 8681:2003 (γ 1,4 edificação tipo 2; ψ2 Tab. 6) — 8681:2025 vigente, não conferida"
};
};
t.classe2022 = function (u) {
var v = l[u];
if (!v && /^(clt|lvl):/i.test(u)) throw new Error("madmateriais: " + o[u.slice(0, 3).toLowerCase()].nome + " — " + o[u.slice(0, 3).toLowerCase()].incompleta + " (o motor recusa calcular)");
if (!v) throw new Error("madmateriais: classe 2022 desconhecida " + u + (/C25$/.test(u) ? " (C25 não existe na 7190-1:2022)" : ""));
return v;
};
t.resistencias2022 = function (u, v) {
var w = t.classe2022(u), x = v, y = x.kmod;
if (w.incompleta) throw new Error("madmateriais: classe " + u + " incompleta — " + w.incompleta + " (o motor recusa calcular sem valor com fonte)");
var z = w.origem === "nativa_cp";
var A = y * w.fc0k / x.gw.c;
return {
fc0d: A, ft0d: z ? A : y * w.ft0k / x.gw.t, fmd: z ? A : y * w.fmk / x.gw.m, fvd: y * w.fvk / x.gw.v,
fc90d: w.fc90k != null ? y * w.fc90k / x.gw.c : null, E0m: w.Ec0m, E005: w.E005, Eef: y * w.Ec0m, fc0k: w.fc0k,
classe: w, perfil: x
};
};
t.classe = function (u) {
var v = c[u];
if (!v) throw new Error("madmateriais: classe desconhecida " + u);
return v;
};
t.especie = function (u) {
var v = i[u];
if (!v) throw new Error("madmateriais: espécie desconhecida " + u);
return v;
};
t.perfil = function (u) {
var v = j[u];
if (!v) throw new Error("madmateriais: perfil desconhecido " + u);
if (!v.completo) throw new Error("madmateriais: perfil " + u + " incompleto — falta " + v.falta);
return v;
};
t.kmod1997 = function (u, v, w, x) {
var y = d[u], z = e[v];
var A = x === "conifera" ? 0.8 : f[w || "segunda"];
if (y == null || z == null || A == null) throw new Error("madmateriais: kmod1997 com parâmetro inválido");
return y * z * A;
};
t.resistencias = function (u, v) {
var w = t.classe(u), x = t.perfil(v);
var y = x.kmod * w.fc0k / x.gw.c;
return {
fc0d: y, ft0d: x.kmod * w.fc0k / 0.77 / x.gw.t, fvd: x.kmod * w.fvk / x.gw.v,
fmd: x.flexaoPor === "fc0d" ? y : null, fc90d: x.fc90Fator * y,
Eef: x.kmod * w.Ec0m, classe: w, perfil: x
};
};
if (typeof module !== "undefined" && module.exports) module.exports = t;
else a.MadMateriais = t;
})(typeof window !== "undefined" ? window : this);
