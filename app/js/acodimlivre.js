/*RA:cb539c6ccd0334bafbb641f42bc28279:5e54a0f0612dd1d2781a7aeaa5bde7f4*/
(function (a) {
"use strict";
function b() { var ga = (typeof window !== "undefined" ? window : a).BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (ha) { return null; } })() : null); return ga && ga.dados8800 ? ga : null; }
function c(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function d() { return c("AcoModeloLivre", "./acomodelolivre.js"); }
function e() { return c("AcoCargas", "./acocargas.js"); }
function f() { return c("AcoAnalise", "./acoanalise.js"); }
function g() { return c("AcoDim8800", "./acodim8800.js"); }
function h() { return c("AcoDim14762", "./acodim14762.js"); }
function i() { return c("AcoDimensionar", "./acodimensionar.js"); }
function j() { return c("PerfisAco", "./perfisaco.js"); }
function k() { return c("AcoModelo", "./acomodelo.js"); }
function l() { return c("BimMetal", "./metalpeca.js"); }
function m() { return c("MetalCriar", "./metalcriar.js"); }
function n() { return c("AcoEnvoltorio", "./acoenvoltorio.js"); }
function o() { return c("AcoResolverLivre", "./acoresolverlivre.js"); }
function p(ga, ha) { if (ga == null || ga === "") return ha; var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function q(ga) { return Array.isArray(ga) ? ga : []; }
function r(ga, ha) { if (ga == null || !isFinite(ga)) return "—"; ha = ha == null ? 2 : ha; return (Math.round(ga * Math.pow(10, ha)) / Math.pow(10, ha)).toFixed(ha).replace(".", ","); }
function s(ga) { return JSON.parse(JSON.stringify(ga)); }
var t = "NBR 8800:2008, Anexo C, Tabela C.1 (conferir na 2024, Anexo B)";
var u = {
piso: { div: 350, nome: "vigas de piso" }, cobertura: { div: 250, nome: "vigas de cobertura" }, suportaPilar: { div: 500, nome: "vigas que suportam pilares" },
terca: { div: 180, nome: "terças de cobertura (combinação rara, variáveis no sentido do permanente)" },
umPav: { div: 300, nome: "edifícios de um pavimento e galpões: deslocamento horizontal do topo dos pilares em relação à base" },
entrePisos: { div: 500, nome: "edifícios de dois ou mais pavimentos: deslocamento relativo entre dois pisos consecutivos" }
};
var v = [
"Dimensionamento das LIGAÇÕES (parafusos, soldas, chapas de ligação) e das PLACAS DE BASE e chumbadores: o memorial traz os esforços nas pontas das barras e nas bases para o detalhamento; a ligação desenhada no modelo define só a condição de cálculo (rígida/rotulada).",
"Classificação da rigidez das ligações (NBR 8800, 6.1.2): a ligação considerada rígida ou rotulada é a do modelo; a rigidez real não foi verificada.",
"VIBRAÇÃO DE PISO (NBR 8800, Anexo L): não verificada — o motor ainda não tem a base (frequência natural e aceleração de pico).",
"Forças horizontais de guarda-corpo (NBR 6120:2019, Tabela 12) e cargas concentradas isoladas da Tabela 10: só entram se lançadas como carga pontual.",
"Redução de sobrecarga (NBR 6120:2019, 6.12): não aplicada (a favor da segurança).",
"Fundações, lajes/steel deck (a placa), escadas, guarda-corpos e a estrutura existente que recebe apoios: responsabilidade de terceiros/projeto próprio.",
"Efeitos dinâmicos de máquinas, impacto, fadiga, incêndio (NBR 14323) e corrosão: fora do escopo."
];
function w(ga, ha, ia) {
var ja = g(), ka = h();
if (ga.frio) {
if (!ka) return { ok: false, razao: Infinity, motivo: "NBR 14762 não carregada", verificacoes: [], avisos: ["Motor da NBR 14762 (js/acodim14762.js) não carregado."] };
var la = ga.reg || {}, ma = { tipo: la.tipoFrio, bw: la.bw, bf: la.bf, D: la.D, t: la.t, ri: p(la.ri, la.t) };
var na = { Lx: ga.flambagem.Lx * 1000, Ly: ga.flambagem.Ly * 1000, Lt: ga.flambagem.Lz * 1000, Cb: 1.0 };
var oa = null, pa = [];
var qa = {}; ha.forEach(function (sa) { (qa[sa.comb] = qa[sa.comb] || []).push(sa); });
Object.keys(qa).forEach(function (sa) {
var ta = qa[sa], ua = {};
function va(wa) { var xa = null; ta.forEach(function (ya) { if (!xa || wa(ya) > wa(xa)) xa = ya; }); return xa; }
[va(function (wa) { return Math.abs(wa.Mz); }), va(function (wa) { return -wa.N; }), va(function (wa) { return wa.N; }), va(function (wa) { return Math.abs(wa.My); }), va(function (wa) { return Math.abs(wa.Vy); })]
.forEach(function (wa) { if (wa) ua[wa.x.toFixed(4)] = wa; });
Object.keys(ua).forEach(function (wa) {
var xa = ua[wa];
[1, -1].forEach(function (ya) {
var za = ka.verificar(ma, { fy: ga.aco.fy, fu: ga.aco.fu }, { N: xa.N, Mx: xa.Mz, My: ya * (xa.My || 0), Vx: xa.Vz || 0, Vy: xa.Vy || 0 }, na, {});
if (ga.papel !== "tirante" && ga.papel !== "contravento") {
var Aa = q(za.verificacoes).filter(function (Ca) { return /esbeltez máxima \(recomendação\)/.test(Ca.nome) && /Tração/.test(Ca.nome); });
if (Aa.length) {
za.verificacoes = za.verificacoes.filter(function (Ca) { return Aa.indexOf(Ca) < 0; });
za.avisos = q(za.avisos).concat(Aa.filter(function (Ca) { return Ca.razao > 1; }).map(function (Ca) { return "Tração (nocional/pequena): L/r = " + r(Ca.solicitante, 0) + " > 300 — recomendação da 9.6.3 para barra tracionada, não aplicada a esta " + (ga.papel === "pilar" ? "coluna" : "viga"); }));
za.aproveitamento = 0; za.governante = null; za.verificacoes.forEach(function (Ca) { if (Ca.razao > za.aproveitamento) { za.aproveitamento = Ca.razao; za.governante = Ca.nome; } });
}
}
var Ba = p(za.aproveitamento, Infinity);
if (!oa || Ba > oa.razao) oa = { razao: Ba, v: za, comb: sa, x: xa.x, N: xa.N, Mz: xa.Mz, My: ya * (xa.My || 0), Vy: xa.Vy, Vz: xa.Vz };
});
});
});
if (!oa) return { ok: true, razao: 0, governante: null, verificacoes: [], avisos: ["sem esforços"], edicao: "NBR 14762:2010" };
var ra = q(oa.v.verificacoes).map(function (sa) { return { nome: sa.nome, item: sa.item, passos: q(sa.passos), resistencia: sa.resistencia, unidade: sa.unidade, solicitante: sa.solicitante, razao: sa.razao, formula: sa.formula }; });
return { ok: oa.razao <= 1 + 1e-9, razao: oa.razao, governante: oa.v.governante, pior: { comb: oa.comb, x: oa.x, N: oa.N, Mz: oa.Mz, My: oa.My, Vy: oa.Vy, Vz: oa.Vz },
verificacoes: ra, avisos: q(oa.v.avisos).concat(["Formado a frio pela NBR 14762:2010 (MRD): Cb = 1,0 (a favor da segurança); My testado nos dois sentidos (seção assimétrica)."]), edicao: "NBR 14762:2010", norma: "NBR 14762" };
}
return ja.verificarBarra({ secao: ga.secao.mm, aco: ga.aco, estacoes: ha, L: ga.L, flambagem: ga.flambagem, travamentos: ga.travamentos, papel: ga.papel, cb: ga.cb });
}
var x = { rel: 0.02, abs: 0.05 };
var y = { cpeMedioLocal: true, nGlobalLocal: true, eixosLocal: true, flechaLocal: true, ligDesatualizada: true };
function z(ga, ha) {
var ia = {}; q(ha).forEach(function (la) { if (Object.keys(la.fatores || {}).some(function (ma) { return /^W/.test(ma); })) ia[la.id] = 1; });
var ja = 0, ka = 0; q(ga).forEach(function (la) { if (!ia[la.comb]) return; var ma = p(la.N, 0); if (ma < ja) ja = ma; if (ma > ka) ka = ma; });
return { Nc: ja, Nt: ka };
}
var A = 2.0e8;
function B(ga, ha) { return [ga[1] * ha[2] - ga[2] * ha[1], ga[2] * ha[0] - ga[0] * ha[2], ga[0] * ha[1] - ga[1] * ha[0]]; }
function C(ga, ha) { return ga[0] * ha[0] + ga[1] * ha[1] + ga[2] * ha[2]; }
function D(ga, ha, ia) {
var ja = ga.ey || [0, 1, 0], ka = B(ga.X || [1, 0, 0], ja), la = 0, ma = 0, na = false, oa = q(ha.papeis);
if (!oa.length) oa = [{ pUso: ha.pUso, s: ha.s, dir: null }];
if (y.eixosLocal === false) { var pa = ha.wLinha != null ? ha.wLinha : Math.abs(p(ha.pUso, 0)) * p(ha.s, 0); return { wy: ia * pa, wz: 0, semDir: false }; }
oa.forEach(function (qa) {
var ra = ia * Math.abs(p(qa.pUso, 0)) * p(qa.s, 0), sa = qa.dir;
if (!sa || sa.length !== 3 || !isFinite(sa[0] + sa[1] + sa[2])) { na = true; la += ra; ma += ra; return; }
la += ra * C(sa, ja); ma += ra * C(sa, ka);
});
return { wy: la, wz: ma, semDir: na };
}
function E(ga, ha, ia, ja, ka) {
if (!(ia.pUso < 0)) return;
var la = ia.Ls > 0 ? ia.Ls : ga.L;
var ma = ia.Lz > 0 ? Math.min(ia.Lz, la) : la;
var na = 1.4 * (ia.wLinha != null ? ia.wLinha : Math.abs(ia.pUso) * ia.s), oa = ia.continua ? 1.25 : 1.0, pa = [];
var qa = D(ga, ia, 1.4), ra = Math.abs(qa.wy), sa = Math.abs(qa.wz);
var ta = y.nGlobalLocal ? z(ja, ka) : { Nc: 0, Nt: 0 }, ua = [ta.Nc, ta.Nt].filter(function (Pa, Qa, Ra) { return Ra.indexOf(Pa) === Qa; });
var va = sa > 1e-9 ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : [[1, 1], [-1, 1]];
var wa = ma < la - 1e-9 ? 1.25 : oa;
ua.forEach(function (Pa) { va.forEach(function (Qa) { for (var Ra = 0; Ra <= 4; Ra++) { var Sa = la * Ra / 4, Ta = ma * Ra / 4;
pa.push({ comb: "Wlocal" + (Qa[0] > 0 ? "+" : "-") + (Qa[1] > 0 ? "+" : "-") + "N" + r(Pa, 2), x: Sa, N: Pa, Mz: Qa[0] * ra * Sa * (la - Sa) / 2, My: Qa[1] * sa * Ta * (ma - Ta) / 2, Vy: Qa[0] * oa * ra * (la / 2 - Sa), Vz: Qa[1] * wa * sa * (ma / 2 - Ta) }); } }); });
var xa = K(w(ga, pa, []), ga, pa);
var ya = D(ga, ia, 1.0), za = p(ga.secao && ga.secao.Iz, 0), Aa = p(ga.secao && ga.secao.Iy, 0);
var Ba = Math.abs(ya.wy) < 1e-12 ? 0 : (za > 0 ? 5 * Math.abs(ya.wy) * Math.pow(la, 4) / (384 * A * za) : Infinity);
var Ca = Math.abs(ya.wz) < 1e-12 ? 0 : (Aa > 0 ? 5 * Math.abs(ya.wz) * Math.pow(ma, 4) / (384 * A * Aa) : Infinity);
var Da = Math.sqrt(Ba * Ba + Ca * Ca), Ea = la / 120, Fa = ma / 120, Ga = Ea > 0 && isFinite(Ba) ? Ba / Ea : Infinity, Ha = Ca === 0 ? 0 : (Fa > 0 && isFinite(Ca) ? Ca / Fa : Infinity);
var Ia = p(xa.razao, Infinity);
ia.local = { Ls: la, Lz: ma, w: na, wy: ra, wz: sa, semDir: qa.semDir, Nc: ta.Nc, Nt: ta.Nt, razao: Ia, ok: !!xa.ok && isFinite(Ia), governante: xa.governante,
flecha: { valor: Da, dy: Ba, dz: Ca, limite: Ea, limiteZ: Fa, razao: Math.max(Ga, Ha), razaoY: Ga, razaoZ: Ha, wky: ya.wy, wkz: ya.wz } };
var Ja = p(ia.correntesAncoradas, 0), Ka = q(ia.correntes).filter(function (Pa) { return !Pa.ancorada; }).length;
var La = ma < la - 1e-9 ? "entre as " + Ja + " linha(s) de corrente ANCORADA(S) do modelo (" + q(ia.correntes).filter(function (Pa) { return Pa.ancorada; }).map(function (Pa) { return "s = " + r(Pa.s, 2) + " m, ancorada n" + (/^o /.test(String(Pa.onde)) ? "" : "o ") + String(Pa.onde || "ponto rígido"); }).join("; ") + ")"
: (Ka ? "o vão inteiro — " + Ka + " corrente(s) SEM ancoragem (a linha só vai de terça a terça, sem diagonal na cumeeira nem pórtico/contraventamento): corrente sem ancoragem não trava" : "o vão inteiro — nenhuma linha de corrente ligada à terça");
ia.local.origemZ = La;
var Ma = q(ia.papeis).length > 0 && q(ia.papeis).every(function (Pa) { return Pa.soZona; });
var Na = (Ma ? "Vento local — travessa de fechamento, Ce da zona (" : "Vento local — cpe médio da faixa de borda (") + ia.zona + ")";
ha.verificacoes = q(ha.verificacoes).concat([{ nome: Na, item: "NBR 6123:2023, 6.1.2/6.1.3 + " + (xa.norma || xa.edicao || "verificação da barra"),
passos: [{ rotulo: "Pressão (pior entre o cpe médio e o da zona, q da classe A)", formula: (Ma ? "fora das faixas de borda: só o Ce da zona" : "cpe médio " + r(ia.cpe, 2) + " → p = " + r(ia.p, 3)) + "; zona (classe A) " + r(ia.pZonaA, 3), valor: r(ia.pUso, 3) + " kN/m²" },
{ rotulo: "Carga na peça (1,4·W, sucção)", formula: "1,4 × Σ |p|·faixa = 1,4 × (" + q(ia.papeis).map(function (Pa) { return r(Math.abs(Pa.pUso), 3) + " × " + r(Pa.s, 2) + " m (" + Pa.tipo + ")"; }).join(" + ") + ")", valor: r(na, 3) + " kN/m" },
{ rotulo: "Vão em cada eixo", formula: "forte: " + r(la, 2) + " m entre os apoios (viga/pilar); fraco: " + r(ma, 2) + " m — " + La, valor: r(la, 2) + " / " + r(ma, 2) + " m" },
{ rotulo: "Momento (forte no trecho de " + r(la, 2) + " m; fraco no de " + r(ma, 2) + " m)", formula: "w·L²/8 em cada eixo, com o vão dele (os dois sentidos)", valor: r(ra * la * la / 8, 3) + " kN·m (forte) / " + r(sa * ma * ma / 8, 3) + " kN·m (fraco)" },
{ rotulo: "Carga nos eixos da peça (normal da parede/da água × eixos da seção)", formula: qa.semDir ? "sem a direção do fechamento: a carga inteira nos DOIS eixos (a favor da segurança)" : "wy = Σ w·(n·ey) no eixo forte; wz = Σ w·(n·ez) no eixo fraco — soma vetorial dos fechamentos (sucção para fora)", valor: r(ra, 3) + " / " + r(sa, 3) + " kN/m" },
{ rotulo: "Força axial da análise global (pior das combinações com vento), junto com o momento", formula: "Nc = " + r(ta.Nc, 2) + " kN; Nt = " + r(ta.Nt, 2) + " kN — interação da verificação da barra", valor: r(Math.min(ta.Nc, 0), 2) + " / " + r(Math.max(ta.Nt, 0), 2) + " kN" },
{ rotulo: "Verificação da barra", formula: String(xa.governante || "—"), valor: r(Ia, 3) }],
resistencia: 1, solicitante: Ia, unidade: "", razao: Ia }]);
if (!(Ia <= p(ha.razao, 0))) { ha.razao = Ia; ha.governante = Na + ": " + (xa.governante || ""); }
var Oa = p(ha.razao, Infinity); ha.ok = isFinite(Oa) && Oa <= 1 + 1e-9;
if (!ia.local.ok) ha.avisos = q(ha.avisos).concat(["REPROVA no vento local (" + ia.zona + ", p = " + r(ia.pUso, 3) + " kN/m², NBR 6123:2023 6.1.2): razão " + r(Ia, 3) + " — " + (xa.governante || "")]);
}
function F(ga, ha) {
var ia = ha.local && ha.local.flecha; if (!ia) return [];
var ja = q(ha.papeis).some(function (ma) { return ma.tipo === "parede"; }) && !q(ha.papeis).some(function (ma) { return ma.tipo === "cobertura"; });
var ka = (ja ? "travessa de fechamento: L/120 perpendicular ao fechamento" : "terça: L/120 (sucção — só a variável de sentido oposto ao permanente)") + (q(ha.papeis).every(function (ma) { return ma.soZona; }) ? " — Ce da zona, classe A (" + ha.zona + "; NBR 6123:2023 6.1.1)" : " — cpe médio da faixa de borda (" + ha.zona + "; NBR 6123:2023 6.1.2)") + ", valor característico, biapoiada";
var la = [{ membro: ga.id, tipo: "ventoLocal", eixo: "forte", valor: ia.dy, limite: ia.limite, razao: ia.razaoY, comb: "W característico (cpe médio local)", vao: [0, ha.local.Ls],
texto: ka + " — eixo FORTE no vão " + r(ha.local.Ls, 2) + " m entre os apoios: δ = 5·wk·L⁴/(384·E·Ix) = " + r(ia.dy * 1000, 1) + " mm; E = 200 000 MPa, seção bruta", ref: t + "; NBR 6123:2023, 6.1.2/6.1.3" }];
if (ia.dz > 0 || Math.abs(p(ia.wkz, 0)) > 1e-12) la.push({ membro: ga.id, tipo: "ventoLocal", eixo: "fraco", valor: ia.dz, limite: ia.limiteZ, razao: ia.razaoZ, comb: "W característico (cpe médio local)", vao: [0, ha.local.Lz],
texto: ka + " — eixo FRACO no vão " + r(ha.local.Lz, 2) + " m (" + (ha.local.origemZ || "") + "): δ = 5·wk·L⁴/(384·E·Iy) = " + r(ia.dz * 1000, 1) + " mm; E = 200 000 MPa, seção bruta", ref: t + "; NBR 6123:2023, 6.1.2/6.1.3" });
return la;
}
var G = "NBR 8800:2008, 5.3.4.1 (na 2024, 5.3.7, é recomendação — o OrçaPRO adota como EXIGÊNCIA)";
var H = "NBR 8800:2008 e 2024, 5.2.8.1 (recomendação — o OrçaPRO adota como EXIGÊNCIA; barra redonda pré-tensionada isenta)";
function I(ga) { return (ga.secao && (ga.secao.forma === "circ" || ga.secao.forma === "cabo")) || /cabo/i.test(String((ga.secao && ga.secao.nome) || "")); }
function J(ga) {
var ha = (ga.secao && ga.secao.mm) || {}, ia = ga.flambagem || {}, ja = p(ha.A, 0); if (!(ja > 0)) return null;
var ka = p(ha.rx, Math.sqrt(p(ha.Ix, 0) / ja)), la = p(ha.ry, Math.sqrt(p(ha.Iy, 0) / ja)), ma = p(ia.Lx, ga.L) * 1000, na = p(ia.Ly, ga.L) * 1000;
var oa = Math.max(ka > 0 ? ma / ka : 0, la > 0 ? na / la : 0), pa = "máx(Lx/rx; Ly/ry) = máx(" + r(ma, 0) + "/" + r(ka, 1) + "; " + r(na, 0) + "/" + r(la, 1) + ")";
if (ha.forma === "L" && p(ha.rz, 0) > 0) { var qa = Math.min(ma, na) / ha.rz; if (qa > oa) { oa = qa; pa += "; cantoneira: mín(Lx; Ly)/rz = " + r(Math.min(ma, na), 0) + "/" + r(ha.rz, 1); } }
return { lam: oa, txt: pa };
}
function K(ga, ha, ia) {
if (!ga || I(ha)) return ga;
var ja = J(ha); if (!ja) return ga;
var ka = ha.secao.mm, la = p(ka.A, 0) * p(ha.aco && ha.aco.fy, 250) / 1.10 / 1000, ma = ha.papelLivre === "diagonal", na = ha.papelLivre === "pilar" || ha.papel === "pilar" || ha.papel === "tapamento" || ma, oa = (na ? 0.001 : 0.05) * la;
var pa = 0, qa = 0; q(ia).forEach(function (va) { var wa = p(va.N, 0); if (-wa > pa) pa = -wa; if (wa > qa) qa = wa; });
var ra = q(ga.verificacoes);
function sa(va, wa, xa, ya) {
var za = { nome: va, item: wa, passos: [{ rotulo: "Comprimentos de flambagem (K = 1) e raios de giração", formula: ja.txt, valor: r(ja.lam, 0) }, { rotulo: "Força axial que faz dela uma barra " + (xa === 200 ? "comprimida" : "tracionada"), formula: ma ? "diagonal de contraventamento: sempre (a força troca de sinal com a ação)" : na ? "pilar: qualquer força axial" : "viga/terça: ≥ 5 % de Ag·fy/γa1 = " + r(oa, 1) + " kN", valor: r(ya, 2) + " kN" }, { rotulo: "Limite", formula: "L/r ≤ " + xa, valor: ja.lam <= xa ? "atende" : "NÃO atende" }],
resistencia: xa, solicitante: ja.lam, unidade: "", razao: ja.lam / xa };
ra.push(za);
if (za.razao > p(ga.razao, 0)) { ga.razao = za.razao; ga.governante = va; }
}
var ta = ha.papel === "tirante", ua = !!(ha.calc && ha.calc.escora);
if (!ta && (pa > oa || ma || ua)) sa("Esbeltez da barra comprimida (L/r ≤ 200)", G, 200, pa);
if (qa > oa || ma || ta) sa("Esbeltez da barra tracionada (L/r ≤ 300)", H, 300, qa);
ga.verificacoes = ra; ga.ok = p(ga.razao, 0) <= 1 + 1e-9; ga.esbeltez = ja.lam;
return ga;
}
var L = 60, M = 300;
var N = 15, O = 900000;
var P = { f: null, fase: null, rodada: 0 };
var Q = { rodadas: 0, rodadaMs: 0 };
function R(ga, ha, ia) { P.fase = ga; if (P.f) { try { P.f({ fase: ga, k: ha || 0, n: ia || 0, rodada: P.rodada }); } catch (ja) {} } }
function S(ga, ha, ia) {
var ja = f(), ka = P.f, la = ja && ja.OPC ? ja.OPC.aoProgresso : null;
P.f = ia && typeof ia.aoProgresso === "function" ? ia.aoProgresso : null; P.rodada++;
if (P.f && ja && ja.OPC) ja.OPC.aoProgresso = function (oa) { R(P.fase, oa.k, oa.n); };
R("modelo", 0, 0);
var ma = Date.now();
try { var na = U(ga, ha, ia); na._perfis = ca(ga); return na; }
finally { Q.rodadas++; Q.rodadaMs += Date.now() - ma; if (ja && ja.OPC) ja.OPC.aoProgresso = la; P.f = ka; }
}
function T(ga, ha) { if (!ha || !ha._perfis) return; ga.pecas.forEach(function (ia) { var ja = ha._perfis[ia.id]; if (ja && ja !== ia.cat) Z(ia, ja); }); }
function U(ga, ha, ia) {
var ja = d(), ka = e(), la = f(), ma = i();
var na = ha.apoios || {}, oa = ha.ligacoes || {}, pa = ha.cargas || {};
var qa = q(pa.pontuais); qa.forEach(function (Hb) { Hb.no = null; });
var ra = ja.montar(ga, { bases: na.bases, basePadrao: na.basePadrao, apoios: na.extras, ligacoes: oa.pontas, vigaPilar: oa.vigaPilar, vigaPilarX: oa.vigaPilarX, vigaPilarY: oa.vigaPilarY, padraoNovo: !!(na.padraoNovo || oa.padraoNovo), vigaViga: oa.vigaViga, rigidezLigacoes: oa.rigidez === "sim", pontos: qa });
ra.membros.forEach(function (Hb) { var Ib = ga.pecas.filter(function (Jb) { return Jb.id === Hb.peca; })[0]; if (Ib) Hb.reg = Ib.reg; });
var sa = { ok: false, modelo: ra, decisoes: ra.decisoes, avisos: ra.avisos, tipo: "livre" };
var ta = ja.estabilidade(ra);
if (!ta.ok) { sa.problemas = ta.problemas; sa.motivo = ta.problemas[0].texto; return sa; }
var ua = null, va = ra.membros.filter(function (Hb) { return /pé da escada/.test(String((Hb.pontas.ini || {}).motivo || "")) || /pé da escada/.test(String((Hb.pontas.fim || {}).motivo || "")); });
if (va.length) {
var wa = {}; va.forEach(function (Hb) { wa[Hb.peca] = true; });
var xa = {}; Object.keys(ga).forEach(function (Hb) { xa[Hb] = ga[Hb]; }); xa.pecas = ga.pecas.filter(function (Hb) { return !wa[Hb.id]; });
var ya = xa.pecas.length ? ja.montar(xa, { bases: na.bases, basePadrao: na.basePadrao, apoios: na.extras, ligacoes: oa.pontas, vigaPilar: oa.vigaPilar, vigaPilarX: oa.vigaPilarX, vigaPilarY: oa.vigaPilarY, padraoNovo: !!(na.padraoNovo || oa.padraoNovo), vigaViga: oa.vigaViga, rigidezLigacoes: oa.rigidez === "sim", pontos: [] }) : null;
var za = ya ? ja.estabilidade(ya) : { ok: true };
if (!za.ok && q(za.problemas).some(function (Hb) { return Hb.tipo === "mecanismo" || Hb.tipo === "sem-apoio"; })) ua = { membros: va.map(function (Hb) { return Hb.id; }) };
}
var Aa = ja.cargas(ra, pa);
if (ra.problemas.length) { sa.problemas = ra.problemas.slice(); sa.motivo = ra.problemas[0].texto; return sa; }
var Ba = Aa.casos;
ra.cobertura = [];
q(Aa.resumo.areas).forEach(function (Hb) { if (!Hb.cobertura || !Hb.distribuicao) return; q(Hb.distribuicao.vigas).forEach(function (Ib) { var Jb = ra.membros.filter(function (Kb) { return Kb.id === Ib; })[0]; if (Jb && ra.cobertura.indexOf(Jb.peca) < 0) ra.cobertura.push(Jb.peca); }); });
var Ca = ka.combinacoes(Ba, { segundaOrdem: true, nocional: true });
var Da = Ca.filter(function (Hb) { return Hb.tipo === "ELU"; }), Ea = Ca.filter(function (Hb) { return Hb.tipo !== "ELU"; });
R("analise", 0, 0);
var Fa = la.analisar(ra.modelo, { combinacoes: Da.concat(Ea.map(function (Hb) { return { id: Hb.id, fatores: Hb.fatores }; })).concat(Ba.map(function (Hb) { var Ib = {}; Ib[Hb.id] = 1; return { id: "caso_" + Hb.id, fatores: Ib }; })), estacoes: 7 });
var Ga = null, Ha = [];
if (!Fa.ok && /flambagem global/.test(String(Fa.motivo || ""))) {
var Ia = la.analisar(ra.modelo, { combinacoes: Da.map(function (Hb) { return { id: Hb.id, fatores: Hb.fatores, nocional: Hb.nocional, segundaOrdem: false }; }).concat(Ea.map(function (Hb) { return { id: Hb.id, fatores: Hb.fatores }; })).concat(Ba.map(function (Hb) { var Ib = {}; Ib[Hb.id] = 1; return { id: "caso_" + Hb.id, fatores: Ib }; })), estacoes: 7 });
if (Ia.ok) { Ga = Fa.motivo; Fa = Ia; }
}
if (!Fa.ok) {
var Ja = ra.modelo.barras.some(function (Hb) { return Hb.tracao; });
var Ka = "A análise não fechou (" + Fa.motivo + ")." + (Ja && /mecanismo|instável/i.test(Fa.motivo) ? " Com barra redonda (só tração), a diagonal fica frouxa quando comprimida: sem a do outro sentido (X), o plano vira mecanismo nessa combinação — desenhe o X ou use cantoneira/tubo." : (/instável|mecanismo/i.test(Fa.motivo) ? " A 2ª ordem pode ter passado da carga crítica de flambagem global: aumente a rigidez (perfis maiores, bases engastadas, contraventamento)." : ""));
var La = ra.membros.filter(function (Hb) { return Hb.papelLivre === "diagonal" && Math.abs(Hb.X[1]) < 0.2; }).length, Ma = ra.membros.filter(function (Hb) { return (Hb.papelLivre === "viga" || Hb.papelLivre === "terca") && Hb.pontas.ini.tipo === "rotulada" && Hb.pontas.fim.tipo === "rotulada"; }).length;
var Na = [];
var Oa = (/nó ([^,\s]+)/.exec(String(Fa.motivo || "")) || [])[1] || "", Pa = ra.membros.filter(function (Hb) { return Hb.papelLivre === "diagonal" && Oa.indexOf(Hb.id + "_") === 0; })[0];
var Qa = q(ra.bases).filter(function (Hb) { return Hb.tipo !== "engastada"; }).length;
if (Pa) { var Ra = J(Pa); Ka += " Quem perde a rigidez é a diagonal " + Pa.id + " (" + Pa.secao.nome + (Ra ? ", L/r = " + r(Ra.lam, 0) : "") + "): ela flamba sob a compressão — use barra redonda (só tração, em X) ou um perfil mais robusto."; }
var Sa = /instável|mecanismo/i.test(String(Fa.motivo || "")), Ta = Sa && o() ? o().solucoesMecanismo(ra, Fa.motivo) : null, Ua = Ta ? Ta.semPar : [];
if (Ua.length) Ka += " Diagonal(is) de barra redonda SEM a do outro sentido: " + Ua.slice(0, 6).map(function (Hb) { return Hb.membro + " (" + Hb.plano + ")"; }).join("; ") + (Ua.length > 6 ? "…" : "") + ".";
if (Pa) { }
else if (Sa && !Ua.length && !La && Ma >= 3 && Qa > 0) { Ka += " Provável causa: as vigas do piso são ROTULADAS e não há contraventamento no PLANO do piso — o piso (chapa/steel deck) não entra como diafragma; os pilares internos ficam soltos no plano. Contravente o plano do piso (X horizontal; no mezanino ou na plataforma: 'Contraventamento no plano do piso') ou use ligações rígidas."; Na.push({ id: "contraventar-plano", texto: "Contraventar o plano do piso (X horizontal)" }); }
if (Ta) Na = Ta.solucoes.concat(Na);
sa.problemas = [{ tipo: "analise", texto: Ka, solucoes: Na, no: Ta ? Ta.no : null, pecas: Ta ? Ta.pecas : [], mecanismo: Sa }]; sa.motivo = Ka; sa.casos = Ba; sa.combinacoes = Ca; return sa;
}
var Va = ra.membros.filter(function (Hb) { return Hb.papelLivre === "pilar"; }), Wa = Va.length ? Va.map(function (Hb) { return Hb.nos[Hb.nos.length - 1]; }) : ra.modelo.nos.map(function (Hb) { return Hb.id; });
var Xa = Math.max(1, ra.layout.H), Ya = 1, Za = Xa / 5000;
Da.forEach(function (Hb) {
var Ib = Fa.combinacoes[Hb.id]; if (!Ib || !Ib.ok || !Ib.desloc1) return;
[0, 2].forEach(function (Jb) { var Kb = 0, Lb = 0; Wa.forEach(function (Mb) { var Nb = Ib.desloc1[Mb], Ob = Ib.desloc[Mb]; if (!Nb || !Ob) return; Kb = Math.max(Kb, Math.abs(Nb[Jb])); Lb = Math.max(Lb, Math.abs(Ob[Jb])); }); if (Kb > Za) Ya = Math.max(Ya, Lb / Kb); });
});
var _a = b(), $a = _a ? _a.dados8800() : { ano: "2008", deslocPequena: 1.10, deslocMedia: 1.40, itemDesloc: "4.9.4 (pequena ≤ 1,1; média ≤ 1,4)" };
var ab = Ya <= $a.deslocPequena ? "pequena" : Ya <= $a.deslocMedia ? "média" : "grande";
ra.decisoes.push({ tema: "Esbeltez", decisao: "L/r ≤ 200 nas barras comprimidas e ≤ 300 nas tracionadas como EXIGÊNCIA (reprova a barra e limita o perfil mais leve); barra redonda e cabo isentos",
motivo: "NBR 8800:2008, 5.3.4.1 (compressão; na 2024, 5.3.7, recomendação) e 5.2.8.1 (tração; recomendação, exceto barra redonda pré-tensionada) — o OrçaPRO adota os dois como exigência. Premissa: barras redondas e cabos montados com pré-tensão (esticador). Comprimida/tracionada: diagonais de perfil sempre; pilares com qualquer força axial; vigas e terças com força axial ≥ 5 % de Ag·fy/γa1" });
ra.decisoes.push({ tema: "Análise estrutural", decisao: "2ª ordem (P-Δ e P-δ) com forças nocionais de 0,3 % das cargas gravitacionais em x e em z; deslocabilidade " + ab + " (Δ2/Δ1 máx. = " + r(Ya, 3) + ")", motivo: "NBR 8800:" + $a.ano + ", " + $a.itemDesloc + (ab !== "pequena" ? " — rigidez reduzida a 80 % (imperfeição de material)" : "") });
if (ab !== "pequena") {
R("analise80", 0, 0);
var bb = la.analisar(ra.modelo, { combinacoes: Da.map(function (Hb) { return { id: Hb.id, fatores: Hb.fatores, segundaOrdem: true, nocional: Hb.nocional, reducaoRigidez: 0.8 }; }), estacoes: 7 });
if (bb.ok) Object.keys(bb.combinacoes).forEach(function (Hb) { Fa.combinacoes[Hb] = bb.combinacoes[Hb]; });
}
var cb = ra.avisos.concat(Fa.avisos || []);
var db = { ok: ab !== "grande", razao: Ya, classe: ab,
texto: ab === "grande" ? "Estrutura de GRANDE deslocabilidade (Δ2/Δ1 = " + r(Ya, 2) + " > 1,55): a NBR 8800 (4.10) exige análise rigorosa, fora do método deste cálculo — aumente a rigidez lateral (pilares maiores, bases engastadas, ligações rígidas ou contraventamento)." : null };
if (ab === "grande") cb.push(db.texto);
if (Ga) db = { ok: false, razao: null, classe: "instavel", texto: "Estabilidade global REPROVADA: a análise de 2ª ordem não converge (" + Ga + ") — carga de cálculo acima da crítica de flambagem global." };
var eb = y.cpeMedioLocal && Aa.resumo.vento ? q(Aa.resumo.vento.cpeMedioNaoAplicado) : [], fb = {};
eb.forEach(function (Hb) { if (Hb.mid && Hb.s > 0 && isFinite(Hb.pUso)) fb[Hb.mid] = Hb; });
var gb = {}, hb = {}, ib = db.ok ? 0 : 1, jb = ra.membros.length;
ra.membros.forEach(function (Hb, Ib) {
if (P.f && Ib % 25 === 0) R("verificacao", Ib, jb);
var Jb = []; Da.forEach(function (Mb) { Jb = Jb.concat(ma.estacoesMembro(Fa, Hb, Mb.id)); });
var Kb = K(w(Hb, Jb, Da), Hb, Jb);
if (fb[Hb.id]) E(Hb, Kb, fb[Hb.id], Jb, Da);
gb[Hb.id] = Kb;
q(Kb.avisos).forEach(function (Mb) { var Nb = Hb.id + " (" + Hb.secao.nome + "): " + Mb; if (cb.indexOf(Nb) < 0) cb.push(Nb); });
var Lb = hb[Hb.grupo] || (hb[Hb.grupo] = { razao: 0, razaoELU: 0, membro: null, perfil: Hb.secao.nome, papel: Hb.papelLivre, membros: [] });
Lb.membros.push(Hb.id);
if (Kb.razao > Lb.razao) { Lb.razao = Kb.razao; Lb.membro = Hb.id; }
Lb.razaoELU = Math.max(Lb.razaoELU, Kb.razao);
if (!Kb.ok) ib++;
});
if (ua) {
var kb = 0, lb = 0;
ua.membros.forEach(function (Hb) { var Ib = ra.membros.filter(function (Jb) { return Jb.id === Hb; })[0]; if (!Ib) return; Da.forEach(function (Jb) { var Kb = ma.estacoesMembro(Fa, Ib, Jb.id); if (!Kb.length) return; var Lb = Ib.a[1] <= Ib.b[1]; kb = Math.max(kb, Math.abs((Lb ? Kb[0] : Kb[Kb.length - 1]).N)); lb = Math.max(lb, Math.abs((Lb ? Kb[Kb.length - 1] : Kb[0]).N)); }); });
ua.npe = kb; ua.ntopo = lb;
ua.texto = "A estrutura só é estável por causa da ESCADA (" + ua.membros.join(", ") + "): sem as longarinas ela é MECANISMO — a escada está travando a estrutura. Contravente a estrutura (X na direção que falta) ou projete o pé e o topo da escada como travamento: N = " + r(kb, 1) + " kN no pé e " + r(lb, 1) + " kN no topo (ELU).";
ib++; cb.push(ua.texto);
ra.decisoes.push({ tema: "Escada como travamento", decisao: "REPROVA: a estrutura sem a escada é mecanismo", motivo: "a escada não é elemento de contraventamento previsto; o pé e o topo não foram dimensionados para N = " + r(kb, 1) + " / " + r(lb, 1) + " kN" });
}
var mb = {}, nb = [];
Object.keys(fb).forEach(function (Hb) {
var Ib = fb[Hb]; if (!Ib.local) return;
var Jb = Ib.local.Lz, Kb = 1.25 * Math.abs(p(Ib.local.wz, 0)) * Jb;
function Lb(Ob, Pb) { var Qb = mb[Ob] || (mb[Ob] = { N: 0, de: [] }); Qb.N += Pb; if (Qb.de.indexOf(Ib.peca) < 0) Qb.de.push(Ib.peca); }
if (Jb < Ib.local.Ls - 1e-9 && Kb > 0) q(Ib.correntes).forEach(function (Ob) { if (!Ob.ancorada) return; q(Ob.barrasTr || Ob.barras).forEach(function (Pb) { Lb(Pb, Kb); });
q(Ob.diagonais).forEach(function (Pb) { Lb(Pb.mid, Pb.cos > 0.2 ? Kb / (Math.max(1, Pb.n) * Pb.cos) : Infinity); }); });
var Mb = gb[Hb];
if (Mb && !Mb.ok && !p(Ib.correntesAncoradas, 0) && Math.abs(p(Ib.local.wz, 0)) > 1e-9) {
var Nb = { id: "correntes-beiral", texto: "Adicionar linhas de corrente no beiral (terços do vão)", pecas: [Ib.peca] };
Mb.solucoes = q(Mb.solucoes).concat([Nb]);
nb.push({ tipo: "vento-local", membro: Hb, peca: Ib.peca, texto: Hb + " (" + Ib.zona + "): reprova no vento local com o eixo fraco no vão inteiro (" + Ib.local.origemZ + ")", pecas: [Ib.peca], solucoes: [Nb] });
}
});
Object.keys(mb).forEach(function (Hb) {
var Ib = ra.membros.filter(function (Vb) { return Vb.id === Hb; })[0], Jb = gb[Hb]; if (!Ib || !Jb) return;
var Kb = 0; Da.forEach(function (Vb) { ma.estacoesMembro(Fa, Ib, Vb.id).forEach(function (Wb) { if (p(Wb.N, 0) > Kb) Kb = p(Wb.N, 0); }); });
var Lb = Ib.secao.mm || {}, Mb = p(Lb.A, 0), Nb = p(Ib.aco && Ib.aco.fy, 0), Ob = p(Ib.aco && Ib.aco.fu, 0);
var Pb = Mb > 0 && Nb > 0 && Ob > 0 ? Math.min(Mb * Nb / 1.10, 0.75 * Mb * Ob / 1.35) / 1000 : 0, Qb = Kb + mb[Hb].N, Rb = Pb > 0 ? Qb / Pb : Infinity, Sb = Jb.ok;
Jb.verificacoes = q(Jb.verificacoes).concat([{ nome: "Corrente: tração com a reação do eixo fraco das terças (vento local)", item: "NBR 8800:2008 5.2 e 6.3.3.1 (conferir na 2024) + NBR 6123:2023 6.1.2",
passos: [{ rotulo: "Reações do eixo fraco acumuladas na linha", formula: "Σ 1,25·wz·Lz das terças " + mb[Hb].de.join(", "), valor: r(mb[Hb].N, 2) + " kN" },
{ rotulo: "Tração da análise global (pior ELU)", formula: "N", valor: r(Kb, 2) + " kN" },
{ rotulo: "Resistência (barra redonda rosqueada)", formula: "mín(Ag·fy/1,10; 0,75·Ag·fu/1,35) = mín(" + r(Mb, 0) + "·" + r(Nb, 0) + "/1,10; 0,75·" + r(Mb, 0) + "·" + r(Ob, 0) + "/1,35)", valor: r(Pb, 2) + " kN" }],
resistencia: Pb, solicitante: Qb, unidade: "kN", razao: Rb }]);
if (!(Rb <= p(Jb.razao, 0))) { Jb.razao = Rb; Jb.governante = "Corrente: tração com a reação do eixo fraco das terças (vento local)"; }
var Tb = p(Jb.razao, Infinity); Jb.ok = isFinite(Tb) && Tb <= 1 + 1e-9;
if (Sb && !Jb.ok) ib++;
var Ub = hb[Ib.grupo]; if (Ub && Rb > Ub.razao) { Ub.razao = Rb; Ub.membro = Ib.id; }
if (Ub) Ub.razaoELU = Math.max(Ub.razaoELU, Rb);
mb[Hb].NEd = Qb; mb[Hb].Rd = Pb; mb[Hb].razao = Rb;
});
if (eb.length && Aa.resumo.vento) {
var ob = eb.filter(function (Hb) { return fb[Hb.mid] && fb[Hb.mid].local; });
Aa.resumo.vento.cpeMedioVerificado = ob;
Aa.resumo.vento.cpeMedioNaoAplicado = eb.filter(function (Hb) { return ob.indexOf(Hb) < 0; });
if (!Aa.resumo.vento.cpeMedioNaoAplicado.length) cb = cb.filter(function (Hb) { return !/cpe MÉDIO.*NÃO foi aplicado/.test(Hb); });
if (ob.length) ra.decisoes.push({ tema: "Vento — cpe médio nas terças/travessas de borda",
decisao: ob.length + " peça(s) nas faixas de borda/canto verificadas LOCALMENTE com o cpe médio: " + ob.map(function (Hb) { var Ib = Hb.local; return Hb.peca + " (" + Hb.zona + ", " + (Hb.cpe == null ? "Ce da zona" : "cpe médio " + r(Hb.cpe, 2)) + "; p = " + r(Hb.pUso, 3) + " kN/m² [" + Hb.governa + "]; faixa " + r(Hb.s, 2) + " m; vão forte " + r(Ib.Ls, 2) + " m, fraco " + r(Ib.Lz, 2) + " m [" + Ib.origemZ + "]; razão " + r(Ib.razao, 3) + ")"; }).join("; "),
motivo: "NBR 6123:2023, 6.1.2 e 6.1.3 (q da classe A, cpi mais desfavorável; o pior entre o cpe médio e o da zona). Peça biapoiada em cada trecho entre apoios (M = w·L²/8 nos dois sentidos; cortante 0,625·w·L se contínua), combinação 1,4·W na sucção SEM o peso próprio e a telha (aliviam — a favor da segurança). A estrutura principal (vigas, pilares, contraventamento) continua com o cpe da zona." });
}
ra.membros.filter(function (Hb) { return Hb.papel === "tirante"; }).forEach(function (Hb) {
var Ib = Da.some(function (Jb) { var Kb = Fa.combinacoes[Jb.id]; return Kb && Kb.ok && Hb.segs.some(function (Lb) { var Mb = Kb.barras[Lb]; return Mb && !Mb.inativa && Mb.estacoes && Mb.estacoes[0] && Mb.estacoes[0].N > 1e-6; }); });
if (!Ib) cb.push(Hb.id + " (" + Hb.secao.nome + "): barra só de tração FROUXA em todas as combinações últimas — não trabalha (confira se o X está completo).");
});
var pb = V(ra, Fa, Ea);
if (y.flechaLocal) ra.membros.forEach(function (Hb) { var Ib = fb[Hb.id]; if (Ib && Ib.local) F(Hb, Ib).forEach(function (Jb) { pb.push(Jb); }); });
var qb = pb.filter(function (Hb) { return !(Hb.razao <= 1); }).length;
pb.forEach(function (Hb) { var Ib = ra.membros.filter(function (Kb) { return Kb.id === Hb.membro; })[0]; if (!Ib) return; var Jb = hb[Ib.grupo]; if (Jb) { Jb.razaoELS = Math.max(Jb.razaoELS || 0, Hb.razao); if (Hb.razao > Jb.razao) { Jb.razao = Hb.razao; Jb.membro = Ib.id; Jb.governaELS = true; } } });
ib += qb;
var rb = {};
ra.modelo.apoios.forEach(function (Hb) {
var Ib = Hb.no, Jb = { porCaso: {}, envELU: { Fx: [Infinity, -Infinity], Fy: [Infinity, -Infinity], Fz: [Infinity, -Infinity], Mx: [Infinity, -Infinity], My: [Infinity, -Infinity], Mz: [Infinity, -Infinity] }, combEnv: {} };
Ba.forEach(function (Lb) { var Mb = Fa.combinacoes["caso_" + Lb.id]; if (Mb && Mb.ok && Mb.reacoes[Ib]) Jb.porCaso[Lb.id] = Mb.reacoes[Ib].slice(); });
Da.forEach(function (Lb) {
var Mb = Fa.combinacoes[Lb.id]; if (!Mb || !Mb.ok || !Mb.reacoes[Ib]) return; var Nb = Mb.reacoes[Ib];
[["Fx", 0], ["Fy", 1], ["Fz", 2], ["Mx", 3], ["My", 4], ["Mz", 5]].forEach(function (Ob) {
var Pb = Jb.envELU[Ob[0]], Qb = Jb.combEnv[Ob[0]] || (Jb.combEnv[Ob[0]] = [null, null]);
if (Nb[Ob[1]] < Pb[0]) { Pb[0] = Nb[Ob[1]]; Qb[0] = Lb.id; } if (Nb[Ob[1]] > Pb[1]) { Pb[1] = Nb[Ob[1]]; Qb[1] = Lb.id; }
});
});
var Kb = ra.apoiosNo[Ib] || {}; Jb.peca = Kb.peca; Jb.membro = Kb.mid; Jb.tipo = Kb.tipo;
rb[Ib] = Jb;
});
var sb = 0, tb = {};
ra.membros.forEach(function (Hb) { var Ib = Hb.L * p(Hb.secao.massa, 0); sb += Ib; tb[Hb.grupo] = (tb[Hb.grupo] || 0) + Ib; });
var ub = 0; q(Aa.resumo.areas).forEach(function (Hb) { ub += p(Hb.area, 0); });
var vb = [];
if (!ia.semFlambagem) {
var wb = Da.filter(function (Hb) { return !Object.keys(Hb.fatores).some(function (Ib) { return /^W/.test(Ib); }); })[0] || Da[0], xb = Da.filter(function (Hb) { return Object.keys(Hb.fatores).some(function (Ib) { return /^W/.test(Ib); }); })[0] || null;
[wb, xb].forEach(function (Hb) {
if (!Hb) return;
R("flambagem", 0, 0);
var Ib = la.flambagem(ra.modelo, { combinacao: { id: Hb.id, fatores: Hb.fatores, nocional: Hb.nocional }, modos: 2 });
if (Ib.ok) vb.push({ combinacao: Hb.id, nome: Hb.nome, lambda: Ib.lambdaCritico, modos: Ib.modos });
});
if (vb.length) {
var yb = Math.min.apply(null, vb.map(function (Hb) { return Hb.lambda > 0 ? Hb.lambda : 1e9; }));
if (yb < 1e9) ra.decisoes.push({ tema: "Flambagem global", decisao: "fator de carga crítica λcr = " + r(yb, 2), motivo: "análise de autovalor da rigidez geométrica; com λcr > 10 os efeitos globais de 2ª ordem são pequenos" });
if (yb < 3) cb.push("λcr = " + r(yb, 2) + " < 3: estrutura muito flexível em 2ª ordem — aumentar a rigidez.");
if (yb < 1) { ib++; cb.push("REPROVA: λcr = " + r(yb, 2) + " < 1 — a carga de cálculo passa da carga crítica de flambagem global (análise de autovalor): contraventar, engastar as bases ou aumentar os perfis."); }
}
}
if (Ga) {
cb.push("REPROVA: a análise de 2ª ordem não converge (" + Ga + ") — a carga de cálculo passa da carga crítica de flambagem global (λcr < 1 nessa combinação). As razões das barras abaixo são de 1ª ordem (limite inferior): contraventar, engastar as bases ou aumentar os perfis.");
var zb = ra.membros.filter(function (Hb) { return Hb.papelLivre === "diagonal" && Math.abs(Hb.X[1]) < 0.2; }).length,
Ab = ra.membros.filter(function (Hb) { return (Hb.papelLivre === "viga" || Hb.papelLivre === "terca") && Hb.pontas.ini.tipo === "rotulada" && Hb.pontas.fim.tipo === "rotulada"; }).length,
Bb = q(ra.bases).filter(function (Hb) { return Hb.tipo !== "engastada"; }).length;
if (!zb && Ab >= 3 && Bb > 0) {
var Cb = "Provável causa da instabilidade global: as vigas do piso são ROTULADAS e não há contraventamento no PLANO do piso — o piso (chapa/steel deck) não entra como diafragma; os pilares internos ficam soltos no plano. Contravente o plano do piso (X horizontal; no mezanino ou na plataforma: 'Contraventamento no plano do piso') ou use ligações rígidas.";
cb.push(Cb);
Ha = [{ tipo: "estabilidade", texto: Cb, solucoes: [{ id: "contraventar-plano", texto: "Contraventar o plano do piso (X horizontal)" }], no: null, pecas: [], mecanismo: false }];
}
ra.decisoes.push({ tema: "Instabilidade global (2ª ordem)", decisao: "REPROVADO: 2ª ordem instável — " + Ga, motivo: "a 1ª ordem fecha (estrutura geometricamente estável), então é carga acima da crítica e não mecanismo; razões de 1ª ordem só para orientar a troca de perfis" });
}
var Db = [];
var Eb = {};
function Fb(Hb, Ib, Jb, Kb, Lb) {
var Mb = Hb + "|" + Jb.id + "|" + Kb; if (Eb[Mb]) return; Eb[Mb] = 1;
var Nb = (Ib && Ib.tipologia) || "ligação " + Hb, Ob = Ib && Ib.entrada && q(Ib.entrada.esforcos);
if (!Ob || !Ob.length) { Db.push({ lig: String(Hb), ligDim: (Ib && Ib.ligDim) || null, tipologia: (Ib && Ib.tipologia) || null, peca: Jb.peca, membro: Jb.id, lado: Kb, semEsforco: true, texto: Nb + " (" + Lb + " de " + Jb.id + "): esforços da ligação não gravados — redimensione para conferir" }); return; }
var Pb = { M: 0, V: 0, N: 0 }, Qb = { M: 0, V: 0, N: 0, comb: null }, Rb = false;
Ob.forEach(function (Ub) { Pb.M = Math.max(Pb.M, Math.abs(p(Ub.M, 0))); Pb.V = Math.max(Pb.V, Math.abs(p(Ub.V, Math.sqrt(Math.pow(p(Ub.Vx, 0), 2) + Math.pow(p(Ub.Vz, 0), 2))))); Pb.N = Math.max(Pb.N, Math.abs(p(Ub.N, 0))); });
Da.forEach(function (Ub) {
var Vb = ma.estacoesMembro(Fa, Jb, Ub.id); if (!Vb.length) return; Rb = true;
var Wb = Kb === "ini" ? Vb[0] : Vb[Vb.length - 1], Xb = Math.sqrt(Math.pow(p(Wb.Mz, 0), 2) + Math.pow(p(Wb.My, 0), 2)), Yb = Math.sqrt(Math.pow(p(Wb.Vy, 0), 2) + Math.pow(p(Wb.Vz, 0), 2)), Zb = Math.abs(p(Wb.N, 0));
if (Xb > Qb.M) { Qb.M = Xb; Qb.comb = Ub.id; } Qb.V = Math.max(Qb.V, Yb); Qb.N = Math.max(Qb.N, Zb);
});
if (!Rb) return;
function Sb(Ub, Vb) { return !(Ub <= Vb * (1 + x.rel) + x.abs); }
var Tb = [];
if (Sb(Qb.M, Pb.M)) Tb.push("M " + r(Pb.M, 2) + " → " + r(Qb.M, 2) + " kN·m");
if (Sb(Qb.V, Pb.V)) Tb.push("V " + r(Pb.V, 2) + " → " + r(Qb.V, 2) + " kN");
if (Sb(Qb.N, Pb.N)) Tb.push("N " + r(Pb.N, 2) + " → " + r(Qb.N, 2) + " kN");
if (Tb.length) Db.push({ lig: String(Hb), ligDim: Ib.ligDim || null, tipologia: Ib.tipologia || null, peca: Jb.peca, membro: Jb.id, lado: Kb, gravado: Pb, atual: Qb, texto: Nb + " (" + Lb + " de " + Jb.id + ", " + Jb.secao.nome + "): " + Tb.join("; ") });
}
if (y.ligDesatualizada) {
var Gb = (ra.lido && ra.lido.ligacoes) || {};
Object.keys(ra.condPontas || {}).forEach(function (Hb) {
var Ib = ra.condPontas[Hb]; if (!Ib || !Ib.lig) return;
var Jb = Hb.lastIndexOf(":"), Kb = Hb.slice(0, Jb), Lb = Hb.slice(Jb + 1), Mb = Gb[String(Ib.lig)];
var Nb = ra.membros.filter(function (Rb) { return String(Rb.peca) === Kb; })[0]; if (!Nb) return;
if (Nb.papelLivre === "pilar") {
var Ob = Lb === "ini" ? Nb.nos[0] : Nb.nos[Nb.nos.length - 1], Pb = ra.noInfo && ra.noInfo[Ob];
var Qb = Pb && q(Pb.passa).some(function (Rb) { var Sb = ra.pecas[Rb]; return Sb && Sb.papel !== "pilar"; });
if (Qb) Fb(Ib.lig, Mb, Nb, Lb, "topo do pilar, viga contínua sobre ele");
return;
}
Fb(Ib.lig, Mb, Nb, Lb, "ponta " + Lb);
});
Object.keys(Gb).forEach(function (Hb) {
var Ib = Gb[Hb]; if (!Ib || Ib.tipo !== "base") return;
q(Ib.membros).forEach(function (Jb) {
var Kb = ra.membros.filter(function (Lb) { return String(Lb.peca) === String(Jb) && Lb.papelLivre === "pilar"; })[0]; if (!Kb) return;
Fb(Hb, Ib, Kb, Kb.a[1] <= Kb.b[1] ? "ini" : "fim", "placa de base, pé do pilar");
});
});
}
if (Db.length) {
cb.push("LIGAÇÃO DESATUALIZADA — " + Db.length + " ligação(ões) dimensionada(s) com esforço MENOR que o desta análise (redimensione com este cálculo): " + Db.map(function (Hb) { return Hb.texto; }).join(" · "));
ra.decisoes.push({ tema: "Ligações × análise de agora", decisao: Db.length + " ligação(ões) DESATUALIZADA(S) ou sem esforço gravado — A CONFIRMAR: " + Db.map(function (Hb) { return Hb.texto; }).join("; "),
motivo: "os esforços gravados na ligação (com que ela foi dimensionada) são menores que os da análise de agora na mesma ponta (ELU, pior combinação; tolerância 2 % + 0,05 em cada grandeza; sem esforço gravado, redimensionar para conferir) — NBR 8800:2008, 6.1 (as ligações resistem aos esforços de cálculo) e EN 1993-1-8:2005 5.1.2(4)/6.3.1 (a rigidez Sj só vale até Mj,Rd)" });
}
Object.keys(gb).forEach(function (Hb) {
var Ib = gb[Hb], Jb = ra.membros.filter(function (Qb) { return Qb.id === Hb; })[0];
var Kb = pb.filter(function (Qb) { return Qb.membro === Hb && Qb.razao > 1; });
if (!Jb || (Ib.ok && !Kb.length)) return;
var Lb = Math.max(Ib.razao, Kb.length ? Math.max.apply(null, Kb.map(function (Qb) { return Qb.razao; })) : 0);
var Mb = X(Jb.secao.nome), Nb = Mb.indexOf(Jb.secao.nome);
for (var Ob = Nb + 1; Ob < Mb.length; Ob++) { var Pb = Lb * W(Jb.secao.nome) / W(Mb[Ob]); if (Pb <= 0.95) { Ib.sugestao = "Trocar " + Jb.secao.nome + " por " + Mb[Ob] + " (estimativa; o cálculo confirma)"; break; } }
if (!Ib.sugestao) Ib.sugestao = "Nenhum perfil da família " + String(Jb.secao.nome).split(" ")[0] + " resolve: perfil maior/soldado, travar mais a barra ou reduzir o vão.";
});
return {
ok: true, tipo: "livre", aprovado: ib === 0, falhas: ib, instavel2a: Ga, problemasEstabilidade: Ha, modelo: ra, casos: Ba, combinacoes: Ca, analise: Fa,
deslocabilidade: { razao: Ya, classe: ab }, estabilidadeGlobal: db, escadaTrava: ua, membros: gb, grupos: hb, contravento: null, servico: pb, reacoes: rb,
peso: sb, pesoGrupos: tb, pesoTotal: sb, taxa: ub > 0 ? sb / ub : null, areaCarregada: ub, cargasResumo: Aa.resumo,
vento: Aa.resumo.vento ? Aa.resumo.vento.resultado : null, ventoCasos: Aa.resumo.vento ? Aa.resumo.vento.casos : null,
decisoes: ra.decisoes, avisos: cb, flambagem: vb, naoAbrangidos: v.slice(), ligacoesDesatualizadas: Db, problemasLocais: nb, correntesVentoLocal: mb
};
}
function V(ga, ha, ia) {
var ja = ia.filter(function (sa) { return sa.tipo === "ELS-rara"; }), ka = i(), la = [];
if (!ja.length) { ja = ia.filter(function (sa) { return sa.tipo === "ELS-qp"; }); if (ja.length) ga.decisoes.push({ tema: "Deslocamentos", decisao: "flechas e deslocamentos com a combinação quase permanente", motivo: "só há ações permanentes: a combinação rara (NBR 8681) é ΣFg, igual à quase permanente" }); }
var ma = {}; ga.membros.forEach(function (sa) { if (sa.papelLivre === "pilar") ma[Math.round(Math.max(sa.a[1], sa.b[1]) * 10) / 10] = true; });
var na = Object.keys(ma).length <= 1 && !ga.membros.some(function (sa) { return sa.papelLivre === "pilar" && (sa.pontas.ini.tipo === "continua" || sa.pontas.fim.tipo === "continua") && ga.membros.some(function (ta) { return ta !== sa && ta.papelLivre === "pilar" && ta.nos.some(function (ua) { return sa.nos.indexOf(ua) >= 0; }); }); });
var oa = ga.membros.some(function (sa) { return sa.papelLivre === "pilar" && (sa.pontas.ini.tipo === "continua" || sa.pontas.fim.tipo === "continua") && ga.membros.some(function (ta) { return ta !== sa && ta.papelLivre === "pilar" && ta.nos.some(function (ua) { return sa.nos.indexOf(ua) >= 0; }); }); });
var pa = !oa && q(ga.pecas).length > 0 && q(ga.pecas).every(function (sa) { return sa.calc && sa.calc.umPavimento; });
if (pa && !na) { na = true; ga.decisoes.push({ tema: "Deslocamentos", decisao: "topo dos pilares H/300 (galpão de um pavimento — declarado pela tipologia do pórtico paramétrico)", motivo: "NBR 8800:2008, Tabela C.1: galpões em geral e edifícios de um pavimento; os pilares de alturas diferentes (tapamento do oitão, pilar interno, shed) não são pisos" }); }
var qa = {}, ra = {};
q(ga.cobertura).forEach(function (sa) { qa[sa] = true; });
ga.membros.forEach(function (sa) {
if (sa.papelLivre !== "pilar") return;
var ta = sa.nos[0], ua = sa.nos[sa.nos.length - 1], va = ga.noInfo[ga.noInfo[ta].P[1] <= ga.noInfo[ua].P[1] ? ta : ua];
if (va) va.passa.forEach(function (wa) { var xa = ga.pecas[wa]; if (xa && xa.papel !== "pilar") ra[xa.id] = true; });
});
ga.membros.forEach(function (sa) {
if (sa.papelLivre === "pilar") {
var ta = sa.nos[0], ua = sa.nos[sa.nos.length - 1];
if (ga.noInfo[ta].P[1] > ga.noInfo[ua].P[1]) { var va = ta; ta = ua; ua = va; }
var wa = 0, xa = null;
ja.forEach(function (Ea) { var Fa = ha.combinacoes[Ea.id]; if (!Fa || !Fa.ok) return; var Ga = Fa.desloc[ua], Ha = Fa.desloc[ta] || [0, 0, 0]; if (!Ga) return; var Ia = Math.sqrt(Math.pow(Ga[0] - Ha[0], 2) + Math.pow(Ga[2] - Ha[2], 2)); if (Ia > wa) { wa = Ia; xa = Ea.id; } });
var ya = na ? u.umPav : u.entrePisos, za = sa.L / ya.div;
la.push({ membro: sa.id, tipo: "pilarTopo", valor: wa, limite: za, razao: za > 0 ? wa / za : 0, comb: xa, texto: ya.nome + ": " + (na ? "H" : "h") + "/" + ya.div, ref: t });
return;
}
if (sa.papelLivre === "diagonal") return;
var Aa = sa.papelLivre === "terca" ? u.terca : (ra[sa.peca] ? u.suportaPilar : (qa[sa.peca] ? u.cobertura : u.piso));
var Ba = q(sa.apoiosVao).slice().sort(function (Ea, Fa) { return Ea - Fa; });
if (!Ba.length) return;
var Ca = [];
for (var Da = 0; Da + 1 < Ba.length; Da++) if (Ba[Da + 1] - Ba[Da] > 1e-3) Ca.push({ a: Ba[Da], b: Ba[Da + 1], tipo: "vao" });
if (Ba[0] > 1e-3) Ca.push({ a: 0, b: Ba[0], tipo: "balanco", apoio: Ba[0], ponta: 0 });
if (Ba[Ba.length - 1] < sa.L - 1e-3) Ca.push({ a: Ba[Ba.length - 1], b: sa.L, tipo: "balanco", apoio: Ba[Ba.length - 1], ponta: sa.L });
Ca.forEach(function (Ea) {
var Fa = 0, Ga = null;
ja.forEach(function (Ja) {
var Ka = ka.estacoesMembro(ha, sa, Ja.id); if (Ka.length < 2) return;
function La(Ra) { var Sa = null; Ka.forEach(function (Ta) { if (!Sa || Math.abs(Ta.x - Ra) < Math.abs(Sa.x - Ra)) Sa = Ta; }); return Sa ? Sa.u : null; }
if (Ea.tipo === "vao") {
var Ma = La(Ea.a), Na = La(Ea.b); if (!Ma || !Na) return;
Ka.forEach(function (Ra) { if (Ra.x < Ea.a - 1e-6 || Ra.x > Ea.b + 1e-6) return; var Sa = (Ra.x - Ea.a) / (Ea.b - Ea.a), Ta = Ra.u[1] - (Ma[1] + (Na[1] - Ma[1]) * Sa); if (Math.abs(Ta) > Math.abs(Fa)) { Fa = Ta; Ga = Ja.id; } });
} else {
var Oa = La(Ea.apoio), Pa = La(Ea.ponta); if (!Oa || !Pa) return;
var Qa = Pa[1] - Oa[1]; if (Math.abs(Qa) > Math.abs(Fa)) { Fa = Qa; Ga = Ja.id; }
}
});
var Ha = Ea.tipo === "balanco" ? 2 * (Ea.b - Ea.a) : (Ea.b - Ea.a), Ia = Ha / Aa.div;
la.push({ membro: sa.id, tipo: Ea.tipo === "balanco" ? "balanco" : "viga", valor: Math.abs(Fa), limite: Ia, razao: Ia > 0 ? Math.abs(Fa) / Ia : 0, comb: Ga, vao: [Ea.a, Ea.b],
texto: Aa.nome + ": L/" + Aa.div + (Ea.tipo === "balanco" ? " (balanço: L = 2 × " + r(Ea.b - Ea.a, 2) + " m)" : " (vão " + r(Ea.b - Ea.a, 2) + " m, em relação à corda dos apoios)"), ref: t });
});
});
return la;
}
function W(ga) { var ha = j(), ia = ha && ha.obter(ga); return ia ? p(ia.massa, 1) : 1; }
function X(ga) {
var ha = j(), ia = i(), ja = m(); if (!ha) return [];
var ka = ha.obter(ga); if (!ka) return [];
var la = ia ? ia.familia(ga) : [];
if (ka.forma === "frio") la = ha.listar(ka.serie).map(function (ma) { return ha.obter(ma); }).filter(function (ma) { return ma && ma.tipoFrio === ka.tipoFrio && ma.massa > 0; }).sort(function (ma, na) { return ma.massa - na.massa; }).map(function (ma) { return ma.nome; });
if (ka.forma === "2L") la = ha.listar(ka.serie).map(function (ma) { return ha.obter(ma); }).filter(function (ma) { return ma && Math.abs(p(ma.e, 0) - p(ka.e, 0)) < 1e-6 && ma.massa > 0; }).sort(function (ma, na) { return ma.massa - na.massa; }).map(function (ma) { return ma.nome; });
if (ja && ja.desenhavel) la = la.filter(function (ma) { return ja.desenhavel(ma); });
if (la.indexOf(ka.nome) < 0) la.push(ka.nome);
return la;
}
function Y(ga) { var ha = j(), ia = ha && ha.obter(ga); return ia ? { nome: ia.nome, massa: p(ia.massa, 0), Wx: p(ia.Wx, 0), Ix: p(ia.Ix, 0), Iy: p(ia.Iy, 0) } : null; }
function Z(ga, ha) {
var ia = j(), ja = k(), ka = l(), la = ia.obter(ha), ma = la ? ja.secaoDe(la.nome) : null;
if (!ma) return false;
var na = ia.paraPerfil(la.nome), oa = ka && na ? ka.secao(na) : null;
ga.cat = la.nome; ga.reg = la; ga.sec = ma;
if (oa && oa.ok !== false) { ga.alt = p(oa.alt, ga.alt); ga.larg = p(oa.larg, ga.larg); ga.h = Math.max(ga.alt, ga.larg); }
ga.tracao = ma.forma === "circ";
return true;
}
function _(ga) { return ga.papel + "|" + ga.cat; }
function $(ga, ha) {
ga = ga || {}; ha = ha || {};
var ia = Date.now(), ja = d();
if (!ja || !e() || !f() || !g() || !i()) return { ok: false, motivo: "Motores do cálculo não carregados.", tipo: "livre" };
var ka = ga.envoltorio && n() ? n().prepararEntrada(ga) : null;
if (ka) ga = ka.entrada;
if (ka && ka.problemas && ka.problemas.length) return { ok: false, tipo: "livre", problemas: ka.problemas, motivo: ka.problemas[0].texto };
var la = ja.ler(ga.caixas, { ids: ga.ids, acoEstrutura: ga.acoEstrutura });
var ma = [];
if (la.motivo) return { ok: false, motivo: la.motivo, tipo: "livre" };
if (la.semPerfil.length) ma.push({ tipo: "perfil", texto: la.semPerfil.length + " peça(s) sem perfil do catálogo — o cálculo precisa das propriedades da seção: " + la.semPerfil.map(function (sb) { return sb.nome + " (" + sb.motivo + ")"; }).join("; ") + ".", pecas: la.semPerfil.map(function (sb) { return sb.id; }), solucoes: [{ id: "perfil", texto: "Escolha o perfil do catálogo nas Propriedades da peça" }] });
if (la.semAco.length) ma.push({ tipo: "aco", texto: la.semAco.length + " peça(s) com aço desconhecido: " + la.semAco.map(function (sb) { return sb.nome + " (" + sb.aco + ")"; }).join("; ") + ".", pecas: la.semAco.map(function (sb) { return sb.id; }), solucoes: la.semAco.some(function (sb) { return sb.estrutura; }) ? [{ id: "aco-estrutura", texto: "Usar ASTM A572 Gr.50 (o padrão de pilar e viga da Metálica) nas peças de aço da aba Estrutura" }] : [{ id: "aco", texto: "Escolha o aço (ASTM A572 Gr.50, A36…) nas Propriedades" }] });
if (!la.pecas.length && !ma.length) ma.push({ tipo: "vazio", texto: "Nenhuma barra de aço desenhada" + (q(ga.ids).length ? " na seleção" : "") + ": desenhe pilares, vigas e diagonais com as ferramentas da Metálica (Peças).", solucoes: [] });
if (ma.length) return { ok: false, tipo: "livre", problemas: ma, motivo: ma[0].texto, lido: { pecas: la.pecas.length, semPerfil: la.semPerfil, ignoradas: la.ignoradas } };
var na = [];
if (la.curtas.length) na.push(la.curtas.length + " peça(s) com menos de 5 cm ficaram de fora: " + la.curtas.map(function (sb) { return sb.nome; }).join("; ") + ".");
if (la.ignoradas.length) na.push(la.ignoradas.length + " chapa(s)/peça(s) mecânica(s) fora de ligação não entram no modelo de barras (o peso delas não está no peso próprio).");
var oa = {}; la.pecas.forEach(function (sb) { oa[sb.id] = sb.cat; });
Object.keys(ga.perfisGrupo || {}).forEach(function (sb) { la.pecas.forEach(function (tb) { if (_(tb) === sb) Z(tb, ga.perfisGrupo[sb]); }); });
P.rodada = 0; Q.rodadas = 0; Q.rodadaMs = 0;
var pa = S(la, ga, ha), qa = [], ra = pa;
var sa = ga.otimizar === true ? null : (q(ga.otimizar).length ? ga.otimizar : (ga.otimizar ? null : []));
if (pa.ok && !(sa && !sa.length)) {
var ta = {}, ua = p(ha.maxIteracoes, 10), va = 0, wa = [{ perfis: ca(la), falhas: pa.falhas, peso: pa.peso }];
var xa = function (sb) { var tb = j() && j().obter(sb); if (!tb || !/^tubo/.test(tb.forma)) return true; var ub = p(tb.t, 0), vb = Math.max(p(tb.h, 0), p(tb.b, 0), p(tb.d, 0)); return ub >= 2.5 - 1e-9 && vb / ub <= (tb.forma === "tubo-circ" ? 50 : 35) + 1e-9; };
var ya = function (sb, tb) { var ub = X(tb), vb = Aa[sb] && Aa[sb][0]; return vb && vb.calc && vb.calc.tuboSoldado ? ub.filter(function (wb) { return wb === tb || xa(wb); }) : ub; };
var za = {}; q(ga.fixos).forEach(function (sb) { za[String(sb)] = true; });
var Aa = {}; la.pecas.forEach(function (sb) { if (za[String(sb.id)]) return; var tb = sb.papel + "|" + oa[sb.id]; if (!sa ||sa.indexOf(tb) >= 0 || sa.indexOf(_(sb)) >= 0) (Aa[tb] = Aa[tb] || []).push(sb); });
var Ba = function (sb, tb) {
var ub = { e: 0, s: 0 };
tb.forEach(function (vb) { var wb = sb.modelo.membros.filter(function (xb) { return xb.peca === vb.id; })[0]; if (!wb) return; ub.e = Math.max(ub.e, p((sb.membros[wb.id] || {}).razao, 0)); sb.servico.forEach(function (xb) { if (xb.membro === wb.id) ub.s = Math.max(ub.s, xb.razao); }); });
return ub;
};
var Ca = function (sb, tb) {
var ub = Aa[sb], vb = ub[0].cat, wb = Y(vb); if (!wb) return null;
var xb = Ba(pa, ub), yb = xb.e > 1 || xb.s > 1;
if (tb && !yb && pa.estabilidadeGlobal && !pa.estabilidadeGlobal.ok && ub[0].papel === "pilar") {
var zb = ya(sb, vb).map(Y).filter(function (Eb) { return Eb && Eb.Ix >= 1.5 * wb.Ix && Eb.Iy >= 1.5 * wb.Iy && !(ta[sb] && ta[sb][Eb.nome]); }).sort(function (Eb, Fb) { return Eb.massa - Fb.massa; })[0];
return zb ? { gk: sb, de: vb, para: zb.nome, motivo: pa.estabilidadeGlobal.razao == null ? "2ª ordem instável (carga acima da crítica)" : "deslocabilidade grande (Δ2/Δ1 = " + r(pa.estabilidadeGlobal.razao, 2) + ")" } : null;
}
if (tb !== yb) return null;
if (!tb && Math.max(xb.e, xb.s) > 0.85) return null;
var Ab = xb.e > 1 ? wb.Wx * xb.e / 0.95 : wb.Wx * xb.e / 0.85, Bb = xb.s > 1 ? wb.Ix * xb.s / 0.95 : wb.Ix * xb.s / 0.9;
var Cb = ya(sb, vb).map(Y).filter(function (Eb) { return Eb && !(ta[sb] && ta[sb][Eb.nome]) && (Eb.nome === vb || !ub[0].calc || !ub[0].calc.tuboSoldado || xa(Eb.nome)); });
var Db = Cb.filter(function (Eb) { return Eb.Wx >= Ab && Eb.Ix >= Bb && (tb ? Eb.massa >= wb.massa : Eb.massa < wb.massa); }).sort(function (Eb, Fb) { return Eb.massa - Fb.massa; })[0] || null;
if (tb && (!Db || Db.nome === vb)) Db = Cb.filter(function (Eb) { return Eb.Wx > wb.Wx * 1.02 && Eb.Ix >= wb.Ix; }).sort(function (Eb, Fb) { return Eb.massa - Fb.massa; })[0] || null;
if (!Db || Db.nome === vb) return null;
return { gk: sb, de: vb, para: Db.nome, motivo: xb.e > 1 ? "resistência " + r(xb.e, 2) : xb.s > 1 ? "deslocamento " + r(xb.s, 2) : "folga " + r(Math.max(xb.e, xb.s), 2) + " — mais leve" };
};
var Da = function (sb) { if (sb && sb.analise && !sb._compacta) { aa(sb.analise); sb._compacta = true; } };
var Ea = function (sb, tb) { sb.forEach(function (ub) { Aa[ub.gk].forEach(function (vb) { Z(vb, ub.para); }); qa.push("Rodada " + tb + ": " + Aa[ub.gk].length + " peça(s) " + ub.gk.split("|")[0] + " " + ub.de + " → " + ub.para + " (" + ub.motivo + ")"); }); };
while (va < ua && pa.ok && !pa.aprovado) {
var Fa = Object.keys(Aa).map(function (sb) { return Ca(sb, true); }).filter(Boolean);
if (!Fa.length) { qa.push("Nenhum perfil maior na família resolve o que falha — fica o último calculado."); break; }
va++; Ea(Fa, va + 1);
Da(pa); var Ga = S(la, ga, ha); wa.push({ perfis: ca(la), falhas: Ga.falhas, peso: Ga.peso });
if (!Ga.ok) { qa.push("A rodada " + (va + 1) + " não fechou (" + (Ga.motivo || "análise") + ") — volta à anterior."); T(la, pa); break; }
pa = Ga;
}
for (var Ha = 0; Ha < 3 && pa.ok && pa.aprovado && va < ua; Ha++) {
var Ia = Object.keys(Aa).map(function (sb) { return Ca(sb, false); }).filter(Boolean);
if (!Ia.length) break;
va++; Ea(Ia, va + 1);
Da(pa); var Ja = S(la, ga, ha); wa.push({ perfis: ca(la), falhas: Ja.falhas, peso: Ja.peso });
if (Ja.ok && Ja.aprovado) { pa = Ja; continue; }
Ia.forEach(function (sb) { (ta[sb.gk] = ta[sb.gk] || {})[sb.para] = true; });
qa.push("Rodada " + (va + 1) + ": a descida estimada não passou (" + (Ja.ok ? Ja.falhas + " falha(s)" : Ja.motivo) + ") — volta; a descida conferida, grupo a grupo, segue.");
T(la, pa);
}
var Ka = {}, La = {}, Ma = 0, Na = p(ha.maxDescida, la.pecas.length > M ? N : L), Oa = p(ha.tempoMaxMs, O), Pa = false;
while (pa.ok && pa.aprovado && Ma < Na && Date.now() - ia < Oa) {
var Qa = false;
Object.keys(Aa).forEach(function (sb) {
var tb = Aa[sb], ub = tb[0].cat, vb = ya(sb, ub).filter(function (Eb) { return Eb === ub || !tb[0].calc || !tb[0].calc.tuboSoldado || xa(Eb); }), wb = vb.indexOf(ub) - 1, xb = Y(ub);
if (wb < 0 || !xb) return;
var yb = Ba(pa, tb), zb = [];
if (!La[sb]) {
var Ab = vb.slice(0, wb).map(Y).filter(function (Eb) { return Eb && Eb.Wx >= xb.Wx * yb.e && Eb.Ix >= xb.Ix * yb.s && !(Ka[sb] && Ka[sb][Eb.nome]); }).sort(function (Eb, Fb) { return Eb.massa - Fb.massa; })[0];
if (Ab) zb.push({ nome: Ab.nome, salto: true });
}
if (!(Ka[sb] && Ka[sb][vb[wb]]) && !zb.some(function (Eb) { return Eb.nome === vb[wb]; })) zb.push({ nome: vb[wb] });
for (var Bb = 0; Bb < zb.length; Bb++) {
if (Ma >= Na || Date.now() - ia >= Oa || !pa.aprovado) return;
var Cb = zb[Bb].nome; Ma++;
if (zb[Bb].salto) La[sb] = true;
tb.forEach(function (Eb) { Z(Eb, Cb); });
Da(pa); var Db = S(la, ga, ha);
if (Db.ok && Db.aprovado) { pa = Db; Qa = true; La[sb] = false; qa.push("Descida: " + tb.length + " peça(s) " + sb.split("|")[0] + " " + ub + " → " + Cb + " passa (" + r(Db.peso, 0) + " kg)"); return; }
(Ka[sb] = Ka[sb] || {})[Cb] = true; tb.forEach(function (Eb) { Z(Eb, ub); }); qa.push("Descida: " + sb.split("|")[0] + " " + Cb + " não passa — fica " + ub);
}
});
if (!Qa) { if (Pa) break; Ka = {}; Pa = true; }
else Pa = false;
}
var Ra = Date.now() - ia >= Oa && Ma < Na;
if (Ma >= Na || Ra) qa.push("A descida parou pelo limite de " + (Ra ? Math.round(Oa / 1000) + " s (TETO DE SEGURANÇA: o resultado pode mudar de uma máquina para outra)" : Ma + " tentativas") + ": pode haver perfil mais leve — rode de novo a partir deste.");
if (pa && pa._compacta) { T(la, pa); ba(pa.analise); delete pa._compacta; }
if (pa.ok) pa.otimizacao = { iteracoes: va + Ma, descidas: Ma, pelaHora: !!Ra, log: qa, historico: wa.map(function (sb) { return { falhas: sb.falhas, peso: sb.peso }; }) };
if (pa.ok && Ra) { var Sa = "ATENÇÃO — o otimizador parou pelo TETO DE TEMPO (" + Math.round(Oa / 1000) + " s), não pelo limite de " + Na + " tentativas: os perfis podem não ser os mais leves e o resultado pode mudar de uma máquina para outra. Calcule de novo a partir deste."; pa.avisos.unshift(Sa); pa.decisoes.push({ tema: "Otimizador parado pelo tempo", decisao: Sa, motivo: "teto de segurança do cálculo" }); }
}
if (pa.ok) {
na.forEach(function (sb) { pa.avisos.unshift(sb); });
var Ta = {};
pa.modelo.membros.forEach(function (sb) { Ta[sb.peca] = { membro: sb.id, de: oa[sb.peca], para: sb.secao.nome, mudou: oa[sb.peca] !== sb.secao.nome }; });
pa.pecas = Ta;
pa.trocas = Object.keys(Ta).filter(function (sb) { return Ta[sb].mudou; }).length;
pa.ligacoesDesenhadas = Object.keys(la.ligacoes).map(function (sb) { var tb = la.ligacoes[sb]; return { id: sb, tipo: tb.tipo, membros: tb.membros.slice(), papeis: Object.keys(tb.papeis) }; });
if (pa.analise && pa.analise.combinacoes) Object.keys(pa.analise.combinacoes).forEach(function (sb) { var tb = pa.analise.combinacoes[sb]; if (!tb) return; delete tb.desloc1; Object.keys(tb.barras || {}).forEach(function (ub) { q(tb.barras[ub].estacoes).forEach(function (vb) { delete vb.ul; }); }); });
pa.parametros = { apoios: ga.apoios || {}, ligacoes: ga.ligacoes || {}, cargas: da(ga.cargas || {}), otimizar: ga.otimizar || false, ids: ga.ids || null };
}
if (pa.modelo) { delete pa.modelo.lido; pa.modelo.pecas = (pa.modelo.pecas || []).map(function (sb) { return { id: sb.id, mid: sb.mid, nome: sb.nome, papel: sb.papel, cat: sb.cat }; }); }
delete pa._perfis;
if (ka) n().completarResultado(pa, ka);
else if (q(la.naoVerificados).length && n()) {
pa.naoVerificados = la.naoVerificados.map(function (sb) { return { tema: sb.tema, motivo: sb.motivo }; });
if (pa.ok) pa.naoVerificados.forEach(function (sb) { var tb = "NÃO VERIFICADO — " + sb.tema + ": " + sb.motivo; if (q(pa.avisos).indexOf(tb) < 0) pa.avisos.unshift(tb); if (pa.naoAbrangidos && pa.naoAbrangidos.indexOf(tb) < 0) pa.naoAbrangidos.unshift(tb); });
pa.situacao = n().situacao(pa, pa.naoVerificados);
}
var Ua = pa.cargasResumo && pa.cargasResumo.vento && q(pa.cargasResumo.vento.cpeMedioNaoAplicado);
if (Ua && Ua.length && n()) {
var Va = { tema: "Vento — cpe médio nas terças/travessas de borda (NBR 6123:2023 6.1.2/6.1.3)",
motivo: Ua.length + " peça(s) nas faixas de borda/canto verificadas só com o cpe da zona, sem o cpe médio: " + Ua.map(function (sb) { return sb.peca + " (" + sb.zona + ", " + (sb.cpe == null ? "Ce da zona" : "cpe médio " + String(sb.cpe).replace(".", ",")) + ")"; }).join("; ") };
pa.naoVerificados = q(pa.naoVerificados).slice();
if (!pa.naoVerificados.some(function (sb) { return sb.tema === Va.tema; })) pa.naoVerificados.push(Va);
if (pa.ok) { var Wa = "NÃO VERIFICADO — " + Va.tema + ": " + Va.motivo; pa.avisos = q(pa.avisos); if (pa.avisos.indexOf(Wa) < 0) pa.avisos.unshift(Wa); if (pa.naoAbrangidos && pa.naoAbrangidos.indexOf(Wa) < 0) pa.naoAbrangidos.unshift(Wa); }
pa.situacao = n().situacao(pa, pa.naoVerificados);
}
var Xa = q(pa.ligacoesDesatualizadas);
if (Xa.length && n()) {
var Ya = { tema: "Ligações desatualizadas (esforço gravado menor que o desta análise)", motivo: Xa.length + " ligação(ões) — redimensionar com este cálculo: " + Xa.map(function (sb) { return sb.texto; }).join("; ") };
pa.naoVerificados = q(pa.naoVerificados).slice();
if (!pa.naoVerificados.some(function (sb) { return sb.tema === Ya.tema; })) pa.naoVerificados.push(Ya);
pa.situacao = n().situacao(pa, pa.naoVerificados);
}
if (q(la.tipologias).length) pa.tipologias = la.tipologias.slice();
if (pa.ok) {
if (ga.acoEstrutura && la.estrutura && la.estrutura.adotado) pa.decisoes.push({ tema: "Aço adotado (aba Estrutura)", decisao: "aço ADOTADO pelo engenheiro: " + ga.acoEstrutura + " em " + la.estrutura.adotado + " pilar(es)/viga(s) da aba Estrutura (a aba Estrutura não guarda a classe do aço)", motivo: "premissa: confirmar a classe do aço com o fornecedor/projeto antes de emitir" });
var Za = (ga.apoios && ga.apoios.extras) || {}, _a = Object.keys(Za);
if (_a.length) {
var $a = pa.modelo, ab = _a.map(function (sb) { var tb = sb.split(":")[0], ub = sb.split(":")[1], vb = q($a.membros).filter(function (yb) { return String(yb.peca) === tb; })[0]; if (!vb) return sb; var wb = ub === "fim" ? vb.nos[vb.nos.length - 1] : vb.nos[0], xb = $a.noInfo && $a.noInfo[wb]; return vb.id + " " + (ub === "fim" ? "fim" : "início") + (xb ? " (" + r(xb.P[0], 2) + "; " + r(xb.P[1], 2) + "; " + r(xb.P[2], 2) + ")" : ""); });
pa.decisoes.push({ tema: "Apoios declarados", decisao: _a.length + " apoio(s) " + Za[_a[0]] + " declarado(s) pelo engenheiro: " + ab.join("; "), motivo: "a estrutura se apoia numa parede/estrutura existente nesses pontos — confirmar na obra que ela recebe as reações do quadro de cargas" });
}
}
var bb = !!(pa && pa.aprovado);
var cb = c("MetalNosTubo", "./metalnostubo.js");
if (pa && pa.ok && pa.modelo && cb && q(pa.modelo.membros).some(function (sb) { return sb.calc && sb.calc.tuboSoldado; })) {
var db = cb.verificar(pa); pa.nosTubo = db;
var eb = q(pa.naoVerificados).map(function (sb) {
if (sb.tema !== "Ligações da tipologia" || !db.n) return sb;
return { tema: sb.tema, motivo: sb.motivo.replace(/nós SOLDADOS de tubo das treliças\/travejamento \(NBR 16239 — não está no motor\); ?/, "") };
});
if (db.naoVerificados) eb.push({ tema: "Nós soldados de tubo fora da validade (NBR 16239)", motivo: db.naoVerificados + " nó(s) sem fórmula (parede < 2,5 mm, b/t > 35, β fora da faixa ou diagonais sobrepostas): " + db.nos.filter(function (sb) { return sb.bloqueante.length; }).slice(0, 4).map(function (sb) { return sb.no + " (" + sb.banzoPerfil + "): " + sb.bloqueante[0]; }).join("; ") + " — troque a barra ou o banzo por parede maior" });
if (db.foraDoEscopo) eb.push({ tema: "Nós de tubo em perfil U (chapa de nó)", motivo: db.foraDoEscopo + " ponta(s) de tubo soldadas no U da coluna: a chapa de nó/solda não é verificada pelo motor — dimensionar à parte" });
pa.naoVerificados = eb;
pa.decisoes = q(pa.decisoes).concat([{ tema: "Nós soldados tubo-tubo (NBR 16239 / EN 1993-1-8 cap. 7)", decisao: db.resumo, motivo: "esforço de cada barra = o maior |N| das combinações (envoltória); face do banzo: o pior dos dois lados; g com excentricidade zero; γa1 = 1,10 no lugar do γM5" }]);
if (db.reprovados) { pa.aprovado = false; pa.falhas = p(pa.falhas, 0) + db.reprovados; }
pa.situacao = n() ? n().situacao({ ok: true, aprovado: bb && !db.reprovados }, pa.naoVerificados) : pa.situacao;
if (pa.situacao && pa.situacao.id !== "aprovado") pa.aprovado = false;
}
var fb = c("MetalChapaNo", "./metalchapano.js");
if (pa && pa.ok && pa.modelo && fb && q(pa.modelo.membros).some(function (sb) { return sb.calc && (sb.calc.chapaNo || sb.calc.soldaAba); })) {
var gb = fb.verificar(pa); pa.nosChapa = gb;
pa.naoVerificados = q(pa.naoVerificados).map(function (sb) {
if (sb.tema !== "Ligações da tipologia" || !gb.n) return sb;
return { tema: sb.tema, motivo: sb.motivo.replace(/nós com CHAPA das treliças em cantoneira \(verificados à parte\); ?/, "") };
});
pa.decisoes = q(pa.decisoes).concat([{ tema: "Nós com chapa (treliça em cantoneira)", decisao: gb.resumo, motivo: gb.premissas + "; esforço de cada barra = envoltória das combinações últimas" }]);
if (gb.reprovados) { pa.aprovado = false; pa.falhas = p(pa.falhas, 0) + gb.reprovados; }
if (n()) pa.situacao = n().situacao({ ok: true, aprovado: bb && !(pa.nosTubo && pa.nosTubo.reprovados) && !gb.reprovados }, pa.naoVerificados);
if (pa.situacao && pa.situacao.id !== "aprovado") pa.aprovado = false;
}
var hb = c("MetalLigDim", "./metalligdim.js");
if (pa && pa.ok && pa.modelo && hb && q(pa.modelo.membros).some(function (sb) { return sb.calc && sb.calc.grupoTip; })) {
var ib = q(pa.modelo.membros).filter(function (sb) { return sb.calc && sb.calc.grupoTip; })[0].calc, jb = q(pa.modelo.membros).filter(function (sb) { return sb.calc && sb.calc.grupoTip === "maoFrancesa"; })[0];
var kb = hb.verificar(pa, { ligacao: ib.ligGeral, fck: ib.fckFundacao, ligMaoFrancesa: jb && jb.calc.ligacao });
pa.ligDim = kb;
if (q(pa.ligacoesDesatualizadas).length) {
var lb = function (sb) { var tb = String(sb || ""), ub = /^M(\d+)/.exec(tb); if (ub) return +ub[1]; var vb = q(hb.CHUMB).filter(function (wb) { return wb.id === tb; })[0]; return vb ? vb.d : 0; };
var mb = function (sb) {
if (!sb) return null;
if (sb.tipo === "placa") { var tb = kb.modelo.placas[sb.chave]; if (!tb) return null; return p(sb.t, 0) >= p(tb.t, 0) - 1e-9 && lb(sb.parafuso) >= lb(tb.parafuso) - 1e-9 && p(sb.nChumb, 0) >= p(tb.nChumb, 0) && p(sb.ancoragem, 0) >= p(tb.ancoragem, 0) - 1e-9 ? true : "placa " + r(p(tb.t, 0) * 1000, 1) + " mm, " + tb.nChumb + " × " + tb.parafuso + ", ancoragem " + r(p(tb.ancoragem, 0) * 1000, 0) + " mm"; }
if (sb.tipo === "clip") { var ub = null; q(sb.barras).forEach(function (vb) { var wb = kb.modelo.porBarra[vb]; if (!wb) { ub = ub || "sem dimensionamento da terça " + vb; return; } if (!(lb(sb.parafuso) >= lb(wb.id) - 1e-9 && p(sb.n, 0) >= p(wb.n, 0))) ub = wb.n + " × " + wb.id; }); return ub || true; }
return null;
};
var nb = [], ob = 0;
q(pa.ligacoesDesatualizadas).forEach(function (sb) { var tb = mb(sb.ligDim); if (tb === true) { ob++; return; } if (typeof tb === "string") sb.texto += " — o cálculo de agora pede " + tb + ": \"Atualizar parafusos, placas e chumbadores no modelo\""; nb.push(sb); });
if (ob) {
pa.ligacoesDesatualizadas = nb;
var pb = "Ligações desatualizadas (esforço gravado menor que o desta análise)";
pa.naoVerificados = q(pa.naoVerificados).filter(function (sb) { return sb.tema !== pb; });
if (nb.length) pa.naoVerificados.push({ tema: pb, motivo: nb.length + " ligação(ões) — redimensionar com este cálculo: " + nb.map(function (sb) { return sb.texto; }).join("; ") });
pa.decisoes = q(pa.decisoes).concat([{ tema: "Ligações do modelo × dimensionamento de agora", decisao: ob + " ligação(ões) da biblioteca conferida(s) com os esforços desta análise: o que está no modelo atende ao que o cálculo pede (js/metalligdim.js)", motivo: "a ligação posta por \"Atualizar … no modelo\" grava o que foi posto; o cálculo de agora redimensiona com a envoltória ELU e compara" }]);
}
}
var qb = { base: kb.cobertos.base, rotuladas: kb.cobertos.rotuladas, tubo: kb.cobertos.tubo };
pa.naoVerificados = q(pa.naoVerificados).map(function (sb) { if (sb.tema !== "Ligações da tipologia") return sb; var tb = hb.tirarDoMotivo(sb.motivo, qb); return tb ? { tema: sb.tema, motivo: tb } : null; }).filter(Boolean);
pa.decisoes = q(pa.decisoes).concat([{ tema: "Ligações dimensionadas (NBR 8800:2008)", decisao: kb.resumo, motivo: kb.premissas }]);
if (kb.reprovados) { pa.aprovado = false; pa.falhas = p(pa.falhas, 0) + kb.reprovados; }
if (n()) pa.situacao = n().situacao({ ok: true, aprovado: bb && !(pa.nosTubo && pa.nosTubo.reprovados) && !(pa.nosChapa && pa.nosChapa.reprovados) && !kb.reprovados }, pa.naoVerificados);
if (pa.situacao && pa.situacao.id !== "aprovado") pa.aprovado = false; else if (pa.situacao) pa.aprovado = true;
}
var rb = pa.analise && pa.analise.sanidade;
if (pa.ok && rb && !rb.grave) {
pa.naoVerificados = q(pa.naoVerificados).concat([{ tema: "Sanidade do deslocamento (L/50)", motivo: "deslocamento de " + r(rb.dmax, 3) + " m no nó " + rb.no + " > L/50 = " + r(rb.limite, 3) + " m: estrutura muito flexível ou mal apoiada — resultado não aprovável" }]);
pa.aprovado = false; pa.situacao = n() ? n().situacao({ ok: true, aprovado: false }, pa.naoVerificados) : { id: "reprovado", texto: "Reprovado" };
}
if (pa.ok && pa.situacao && pa.situacao.id !== "aprovado") { pa.barrasAprovadas = bb; pa.aprovado = false; }
else if (pa.ok) pa.barrasAprovadas = bb && !!pa.aprovado;
pa.tempoMs = Date.now() - ia;
pa.tempos = { totalMs: pa.tempoMs, rodadas: Q.rodadas, rodadasMs: Q.rodadaMs };
return pa;
}
function aa(ga) {
Object.keys(ga.combinacoes || {}).forEach(function (ha) {
var ia = ga.combinacoes[ha]; if (!ia || !ia.barras) return; delete ia.desloc1;
Object.keys(ia.barras).forEach(function (ja) {
var ka = ia.barras[ja], la = ka.estacoes; if (!Array.isArray(la) || !la.length) return;
var ma = Object.keys(la[0]).filter(function (qa) { return qa !== "ul" && qa !== "u"; }), na = "u" in la[0], oa = ma.length + (na ? 3 : 0), pa = new Float64Array(la.length * oa);
la.forEach(function (qa, ra) { var sa = ra * oa; for (var ta = 0; ta < ma.length; ta++) pa[sa + ta] = qa[ma[ta]] == null ? NaN : qa[ma[ta]]; if (na) { var ua = qa.u; pa[sa + ma.length] = ua ? ua[0] : NaN; pa[sa + ma.length + 1] = ua ? ua[1] : NaN; pa[sa + ma.length + 2] = ua ? ua[2] : NaN; } });
ka.estacoes = null; ka._pack = { ch: ma, temU: na, n: la.length, uNulo: !la[0].u, f: pa };
});
});
}
function ba(ga) {
Object.keys(ga.combinacoes || {}).forEach(function (ha) {
var ia = ga.combinacoes[ha]; if (!ia || !ia.barras) return;
Object.keys(ia.barras).forEach(function (ja) {
var ka = ia.barras[ja], la = ka._pack; if (!la) return;
var ma = la.ch.length + (la.temU ? 3 : 0), na = new Array(la.n);
for (var oa = 0; oa < la.n; oa++) { var pa = oa * ma, qa = {}; for (var ra = 0; ra < la.ch.length; ra++) qa[la.ch[ra]] = la.f[pa + ra]; if (la.temU) qa.u = la.uNulo ? null : [la.f[pa + la.ch.length], la.f[pa + la.ch.length + 1], la.f[pa + la.ch.length + 2]]; na[oa] = qa; }
ka.estacoes = na; delete ka._pack;
});
});
}
function ca(ga) { var ha = {}; ga.pecas.forEach(function (ia) { ha[ia.id] = ia.cat; }); return ha; }
function da(ga) { try { return s(ga); } catch (ha) { return {}; } }
function ea(ga, ha, ia) {
var ja = m(); if (!ga || !ga.ok || !ga.pecas || !ja) return null;
var ka = {}; q(ha).forEach(function (na) { if (na) ka[String(na.id)] = na; });
var la = [], ma = [];
Object.keys(ga.pecas).forEach(function (na) {
var oa = ga.pecas[na]; if (!oa.mudou) return;
var pa = ka[na]; if (!pa) { ma.push("peça " + na + " não está mais no modelo"); return; }
if ((pa.tipo === "pilar" || pa.tipo === "viga") && !pa.metal) {
var qa = j(), ra = qa && qa.paraPerfil ? qa.paraPerfil(oa.para) : null;
if (!ra) { ma.push(oa.para + " sem perfil no catálogo"); return; }
la.push({ op: "ajustar", id: na, campos: { perfil: ra, material: "aco" } }); return;
}
var sa = ja.perfilCat(oa.para); if (!sa) { ma.push(oa.para + " não é desenhável no 3D"); return; }
var ta = ja.editar(pa, { cat: sa });
if (!ta || ta.erro) { ma.push((pa.metal && pa.metal.papel) + " " + na + ": " + (ta && ta.erro)); return; }
la.push(ja.opAjustar(na, ta.caixa));
});
if (!la.length) return { lote: null, n: 0, erros: ma };
return { lote: { op: "lote", id: String(typeof ia === "function" ? ia() : "lote-" + Date.now()), origem: "metal-calc-livre", ops: la }, n: la.length, erros: ma };
}
var fa = { OPC: y, _testes: { verificarLocalCpeMedio: E, verificarMembro: w, servicoLocal: F, cargaEixos: D }, aplicarEsbeltez: K, esbeltezMembro: J, calcular: $, compactar: aa, descompactar: ba, opsAplicar: ea, LIMITES: u, NAO_ABRANGIDOS: v, familia: X, verificarMembro: w, REF_C1: t };
a.AcoDimLivre = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
