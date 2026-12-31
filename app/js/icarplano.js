/*RA:f88e4437ae420e1641d79061315205f1:6abcf6df0283038bd30318091dad7fb6*/
(function (a) {
"use strict";
var b = 9.80665;
var c = 0.80;
var d = 10000;
var e = 60;
var f = {
contingenciaPct: 10,
fatorDinamico: 1.0,
folgaGancho_m: 1.0,
alturaPeLanca_m: 2.5,
pontaGancho_m: 3.0,
anguloLinga_graus: 30,
Ca: 2.0,
isolamentoFolga_m: 2.0,
larguraVia_m: { local: 6, coletora: 9, arterial: 14, pedestre: 2 },
acessoFolgaLateral_m: 0.25, acessoFolgaAltura_m: 0.30, acessoRampaAviso_pct: 10, acessoEixoAtencao: 0.8,
tandemFator: 0.75, tandemIncertezaCG_pct: 5,
olhoGuindaste_m: 3.0,
olhoMunck_m: 1.7,
olhoLateral_m: 1.2,
tempo: { amarrar_min: 10, vIcar_m_min: 6, giro_rpm: 0.5, posicionar_min: 15, soltar_min: 5 }
};
var g = {
cabo: { fs: 5, fonte: "NR-18, Anexo II, item 3 (obrigação legal)" },
cinta: { fs: 7, fonte: "NBR 15637-1/-2, segundo os fabricantes (Tecnotextil, Okubo)" },
corrente: { fs: 4, fonte: "corrente grau 8 — NBR 15516-1 / EN 818, segundo os fabricantes" },
manilha: { fs: 6, fonte: "NBR 13545, segundo o fabricante (Okubo)" }
};
var h = {
direto: { f: 1.0, rotulo: "direta (olhal no ponto)" },
enforcado: { f: 0.8, rotulo: "enforcada (choker)" },
cesto: { f: 2.0, rotulo: "em cesto (basket)" }
};
var i = {
I: { zg: 250, A: [1.10, 0.06], B: [1.11, 0.065], C: [1.12, 0.07] },
II: { zg: 300, A: [1.00, 0.085], B: [1.00, 0.09], C: [1.00, 0.10] },
III: { zg: 350, A: [0.94, 0.10], B: [0.94, 0.105], C: [0.93, 0.115] },
IV: { zg: 420, A: [0.86, 0.12], B: [0.85, 0.125], C: [0.84, 0.135] },
V: { zg: 500, A: [0.74, 0.15], B: [0.73, 0.16], C: [0.71, 0.175] }
};
var j = { A: 1.00, B: 0.98, C: 0.95 };
var k = {
"2023": { 1: 1.11, 2: 1.06, 3: 1.00, 4: 0.95, 5: 0.83 },
"1988": { 1: 1.10, 2: 1.00, 3: 0.95, 4: 0.88, 5: 0.83 }
};
var l = {
1: "Grupo 1 — ruína prejudica o socorro (hospitais, bombeiros)",
2: "Grupo 2 — aglomeração de pessoas",
3: "Grupo 3 — residências, hotéis, comércio, indústria",
4: "Grupo 4 — sem ocupação humana (depósitos, silos)",
5: "Grupo 5 — temporárias / estruturas em construção (até 2 anos)"
};
var m = {
"Porto Alegre": "45–50 (borda com 40–45); valor pontual citado: 45 m/s", "Florianópolis": "40–45", "Curitiba": "40–45",
"Campo Grande": "40–45 (perto da borda com 35–40)", "São Paulo": "35–40", "Rio de Janeiro": "30–35 ou 35–40 (borda — ambíguo)",
"Boa Vista": "35–40", "Belo Horizonte": "30–35", "Vitória": "30–35 (borda)", "Brasília": "30–35 (borda com ≤ 30)", "Goiânia": "30–35",
"Cuiabá": "30–35", "Manaus": "30–35; valor pontual citado: 33 m/s", "Belém": "30–35", "São Luís": "≤ 30 ou 30–35 (ambíguo)",
"Fortaleza": "≤ 30 ou 30–35 (ambíguo)", "Macapá": "≤ 30", "Rio Branco": "≤ 30", "Porto Velho": "≤ 30", "Palmas": "≤ 30", "Teresina": "≤ 30",
"Natal": "≤ 30", "João Pessoa": "≤ 30", "Recife": "≤ 30", "Maceió": "≤ 30", "Aracaju": "≤ 30", "Salvador": "≤ 30"
};
function n(ka) { var la = +ka; return isFinite(la) ? la : null; }
function o(ka, la) { var ma = Math.pow(10, la == null ? 2 : la); return Math.round(ka * ma) / ma; }
function p(ka, la) {
la = la == null ? 2 : la;
var ma = +ka; if (!isFinite(ma)) return "—";
var na = Math.pow(10, la), oa = Math.round(ma * na) / na;
var pa = Math.abs(oa).toFixed(la).split("."), qa = pa[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
var ra = qa + (pa[1] && /[1-9]/.test(pa[1]) ? "," + pa[1].replace(/0+$/, "") : "");
return (oa < 0 ? "-" : "") + ra;
}
function q(ka, la) { var ma = ka.x - la.x, na = ka.y - la.y; return Math.sqrt(ma * ma + na * na); }
function r(ka) {
var la = {}, ma;
for (ma in f) if (Object.prototype.hasOwnProperty.call(f, ma)) la[ma] = f[ma];
la.tempo = {}; for (ma in f.tempo) la.tempo[ma] = f.tempo[ma];
if (ka) for (ma in ka) if (Object.prototype.hasOwnProperty.call(ka, ma) && ka[ma] != null && ma !== "tempo") la[ma] = ka[ma];
if (ka && ka.tempo) for (ma in ka.tempo) if (ka.tempo[ma] != null) la.tempo[ma] = ka.tempo[ma];
return la;
}
function s(ka, la) {
var ma = -1, na = -1;
for (var oa = 0; oa < ka.length; oa++) {
if (ka[oa] <= la + 1e-9) ma = oa;
if (na < 0 && ka[oa] >= la - 1e-9) na = oa;
}
return { lo: ma, hi: na };
}
function t(ka, la, ma, na) {
na = r(na);
var oa = ka.tabela, pa = oa.unidade === "t" ? 1000 : 1, qa = oa.linhas.map(function (Ha) { return Ha[0]; });
var ra = { tipo: "guindaste", ok: false, cap_kg: null, raio: la, raioTab: null, lanca: null, alturaGancho: null, motivo: "", tentativas: [], avisos: [] };
if (!(la >= 0)) { ra.motivo = "raio indefinido — marque a posição do equipamento"; return ra; }
var sa = s(qa, la);
if (sa.lo < 0) { ra.motivo = "raio de " + p(la, 2) + " m menor que o mínimo da tabela (" + p(qa[0], 2) + " m): afaste o equipamento da peça"; return ra; }
if (sa.hi < 0) { ra.motivo = "raio de " + p(la, 2) + " m maior que o máximo da tabela (" + p(qa[qa.length - 1], 2) + " m)"; return ra; }
var ta = null, ua = oa.condicional || null, va = !!(ua && na.condicoes && na.condicoes[ua.id]), wa = 0;
var xa = function (Ha, Ia) { var Ja = ua && ua.celulas[Ha]; return !!(Ja && Ja.indexOf(Ia) >= 0); };
for (var ya = 0; ya < oa.lancas.length; ya++) {
var za = oa.linhas[sa.lo][1][ya], Aa = oa.linhas[sa.hi][1][ya], Ba = oa.lancas[ya];
if (za == null || Aa == null) continue;
if (ua && !va && (xa(qa[sa.lo], ya) || xa(qa[sa.hi], ya))) { wa++; continue; }
var Ca = Math.min(za, Aa) * pa;
var Da = qa[sa.hi];
if (Ba <= Da) continue;
var Ea = na.alturaPeLanca_m + Math.sqrt(Ba * Ba - Da * Da), Fa = Ea - na.pontaGancho_m;
var Ga = !(ma > 0) || Fa >= ma - 1e-9;
ra.tentativas.push({ lanca: Ba, cap_kg: Ca, alturaGancho: o(Fa, 2), alcanca: Ga });
if (Ga && (!ta || Ca > ta.cap)) ta = { cap: Ca, L: Ba, gancho: Fa, ponta: Ea };
}
if (wa) ra.avisos.push(wa + " lança(s) não consideradas neste raio: a capacidade delas só vale com " + ua.rotulo + " — confirme no plano se o equipamento vier montado assim.");
if (va) ra.avisos.push("Considerada a montagem com " + ua.rotulo + " (confirmada no plano).");
if (!ta) {
ra.motivo = ra.tentativas.length ? "nenhuma lança alcança a altura do gancho de " + p(ma, 2) + " m neste raio (estimativa geométrica)"
: wa ? "neste raio a tabela só tem capacidade com " + ua.rotulo + " (não confirmado no plano)" : "a tabela não tem capacidade neste raio";
return ra;
}
ra.ok = true; ra.cap_kg = ta.cap; ra.lanca = ta.L; ra.alturaGancho = o(ta.gancho, 2); ra.alturaPonta = o(ta.ponta, 2);
ra.raioTab = sa.lo === sa.hi ? qa[sa.lo] : [qa[sa.lo], qa[sa.hi]];
ra.avisos.push("Altura do gancho estimada pela geometria da lança (pé a " + p(na.alturaPeLanca_m, 2) + " m, " + p(na.pontaGancho_m, 2) + " m da ponta ao gancho): confira no diagrama de alcance do fabricante.");
return ra;
}
function u(ka, la, ma) {
var na = ka.tabela.pontos.slice().sort(function (ta, ua) { return ta[0] - ua[0]; }), oa = na.map(function (ta) { return ta[0]; });
var pa = { tipo: "munck", ok: false, cap_kg: null, raio: la, raioTab: null, prolonga: false, motivo: "", avisos: [] };
if (!(la >= 0)) { pa.motivo = "raio indefinido — marque a posição do equipamento"; return pa; }
if (la > oa[oa.length - 1] + 1e-9) { pa.motivo = "raio de " + p(la, 2) + " m maior que o alcance do gráfico (" + p(oa[oa.length - 1], 2) + " m)"; return pa; }
var qa = s(oa, la), ra, sa;
if (qa.lo < 0) {
ra = na[0][1]; sa = !!na[0][2]; pa.raioTab = oa[0];
pa.avisos.push("Raio menor que o primeiro ponto do gráfico (" + p(oa[0], 2) + " m): adotada a capacidade desse ponto.");
} else {
ra = Math.min(na[qa.lo][1], na[qa.hi][1]); sa = !!(na[qa.hi][2] || na[qa.lo][2]);
pa.raioTab = qa.lo === qa.hi ? oa[qa.lo] : [oa[qa.lo], oa[qa.hi]];
}
if (ma > 0 && ka.altura_max_m != null && ma > ka.altura_max_m + 1e-9) {
pa.motivo = "altura do gancho de " + p(ma, 2) + " m acima da altura máxima do equipamento (" + p(ka.altura_max_m, 2) + " m)"; return pa;
}
pa.ok = true; pa.cap_kg = ra; pa.prolonga = sa;
if (sa) pa.avisos.push("Este raio usa prolonga manual: desconte o peso da prolonga (ficha do fabricante).");
pa.avisos.push(ka.altura_max_m != null ? "Altura × raio: confira no diagrama de alcance do fabricante (o catálogo guarda só a altura máxima, " + p(ka.altura_max_m, 2) + " m)."
: "Altura máxima não declarada no catálogo: confira no diagrama de alcance do fabricante.");
return pa;
}
function v(ka, la, ma, na) {
if (!ka || !ka.tabela) return { ok: false, motivo: "equipamento sem tabela de carga" };
var oa = (ka.tipo === "munck" || ka.tabela.pontos) ? u(ka, la, ma) : t(ka, la, ma, na);
oa.tipo = ka.tipo || oa.tipo;
if (oa.ok && ka.tabela.status === "V") oa.avisos.push("Tabela lida do gráfico em imagem (status V): confira cada número na placa de carga do equipamento.");
oa.avisos.push("Vale a tabela da PLACA DE CARGA do equipamento que chegar na obra (NR-18 18.10.1.25e) — esta é a do catálogo do fabricante (" + (ka.tabela.condicao || "") + ").");
return oa;
}
function w(ka) {
if (!ka || !ka.tabela) return Infinity;
if (ka.tipo === "munck") return Math.max.apply(null, ka.tabela.pontos.map(function (na) { return na[1]; }));
var la = ka.tabela.unidade === "t" ? 1000 : 1, ma = 0;
ka.tabela.linhas.forEach(function (na) { na[1].forEach(function (oa) { if (oa != null && oa * la > ma) ma = oa * la; }); });
return ma;
}
function x(ka, la) {
la = r(la);
var ma = { pecas_kg: 0, n: 0, semPeso: [], estimadas: [], contingencia_kg: 0, acessorios_kg: 0, moitao_kg: null, fatorDinamico: +la.fatorDinamico || 1,
total_kg: null, total_kN: null, bloqueios: [], avisos: [], composicao: [] };
(ka || []).forEach(function (qa) {
if (!qa) return;
ma.n++;
if (!qa.ok || !(qa.kg > 0)) { ma.semPeso.push({ uid: qa.uid, nome: qa.nome || qa.uid, motivo: qa.motivo || "sem peso" }); return; }
ma.pecas_kg += +qa.kg;
if (qa.estimado) ma.estimadas.push(qa.nome || qa.uid);
});
if (!ma.n) ma.bloqueios.push("Nenhuma peça neste içamento.");
if (ma.semPeso.length) ma.bloqueios.push("Carga de peso desconhecido não se iça (NR-18 18.10.1.29): " + ma.semPeso.length + " peça(s) sem peso — " +
ma.semPeso.slice(0, 5).map(function (qa) { return qa.nome; }).join(", ") + (ma.semPeso.length > 5 ? "…" : "") + ".");
if (ma.estimadas.length) ma.avisos.push(ma.estimadas.length + " peça(s) com peso estimado pelo volume da malha — confira o peso real (romaneio/fabricante).");
var na = n(la.contingenciaPct); if (na == null || na < 0) na = 0;
if (na < 5) ma.avisos.push("Contingência de " + p(na, 1) + " % abaixo da faixa de 5 % a 10 % (ULC/0430).");
ma.contingenciaPct = na;
ma.contingencia_kg = ma.pecas_kg * na / 100;
(la.acessorios || []).forEach(function (qa) {
var ra = n(qa && qa.kg), sa = n(qa && qa.qtd); if (sa == null) sa = 1;
if (ra != null && ra > 0) { ma.acessorios_kg += ra * sa; ma.composicao.push({ rotulo: (qa.nome || "acessório") + (sa !== 1 ? " × " + sa : ""), kg: ra * sa }); }
});
var oa = n(la.moitao_kg);
if (oa == null) ma.bloqueios.push("Peso do moitão/gancho não informado (placa/manual do equipamento) — nas tabelas de guindaste ele faz parte da carga.");
else ma.moitao_kg = oa;
if (ma.fatorDinamico < 1) ma.avisos.push("Fator dinâmico menor que 1 não faz sentido: adotado 1,00."), ma.fatorDinamico = 1;
var pa = ma.pecas_kg + ma.contingencia_kg + ma.acessorios_kg + (oa || 0);
ma.total_kg = pa * ma.fatorDinamico;
ma.total_kN = ma.total_kg * b / 1000;
ma.composicao.unshift({ rotulo: "peças (" + (ma.n - ma.semPeso.length) + ")", kg: ma.pecas_kg }, { rotulo: "contingência " + p(na, 1) + " %", kg: ma.contingencia_kg });
ma.composicao.push({ rotulo: "moitão / gancho", kg: oa == null ? null : oa });
if (ma.fatorDinamico !== 1) ma.composicao.push({ rotulo: "fator dinâmico × " + p(ma.fatorDinamico, 2), kg: ma.total_kg - pa });
return ma;
}
function y(ka) {
var la = { x: Infinity, y: Infinity, z: Infinity }, ma = { x: -Infinity, y: -Infinity, z: -Infinity }, na = 0, oa = { x: 0, y: 0, z: 0 }, pa = 0;
(ka || []).forEach(function (qa) {
if (!qa || !qa.min || !qa.max) return;
pa++;
["x", "y", "z"].forEach(function (ta) { if (qa.min[ta] < la[ta]) la[ta] = qa.min[ta]; if (qa.max[ta] > ma[ta]) ma[ta] = qa.max[ta]; });
var ra = qa.cg || { x: (qa.min.x + qa.max.x) / 2, y: (qa.min.y + qa.max.y) / 2, z: (qa.min.z + qa.max.z) / 2 }, sa = qa.kg > 0 ? qa.kg : 1;
oa.x += ra.x * sa; oa.y += ra.y * sa; oa.z += ra.z * sa; na += sa;
});
if (!pa) return null;
oa.x /= na; oa.y /= na; oa.z /= na;
return { min: la, max: ma, cg: oa, dx: ma.x - la.x, dy: ma.y - la.y, dz: ma.z - la.z };
}
function z(ka, la) {
if (!ka) return [];
var ma = ka.max.z, na = ka.cg, oa = 0.207;
if (la === "2") {
if (ka.dx >= ka.dy) return [{ x: ka.min.x + oa * ka.dx, y: na.y, z: ma }, { x: ka.max.x - oa * ka.dx, y: na.y, z: ma }];
return [{ x: na.x, y: ka.min.y + oa * ka.dy, z: ma }, { x: na.x, y: ka.max.y - oa * ka.dy, z: ma }];
}
if (la === "4") {
var pa = ka.min.x + oa * ka.dx, qa = ka.max.x - oa * ka.dx, ra = ka.min.y + oa * ka.dy, sa = ka.max.y - oa * ka.dy;
return [{ x: pa, y: ra, z: ma }, { x: qa, y: ra, z: ma }, { x: qa, y: sa, z: ma }, { x: pa, y: sa, z: ma }];
}
return [{ x: na.x, y: na.y, z: ma }];
}
function A(ka, la, ma, na) {
na = na || {};
var oa = n(na.anguloAlvo) || f.anguloLinga_graus;
var pa = { pernas: la.length, ok: true, alturaLingas: 0, gancho: null, pernasDet: [], tracaoMax_kg: 0, anguloMax: 0, bloqueios: [], avisos: [] };
if (!ka || !la.length) { pa.ok = false; pa.bloqueios.push("Sem geometria da carga."); return pa; }
var qa = ka.cg.x, ra = ka.cg.y, sa = 0;
la.forEach(function (Ba) { var Ca = q(Ba, { x: qa, y: ra }); if (Ca > sa) sa = Ca; });
var ta = n(na.alturaLingas_m);
if (!(ta > 0)) ta = sa > 1e-6 ? sa / Math.tan(oa * Math.PI / 180) : 1.0;
pa.alturaLingas = o(ta, 3);
var ua = { x: qa, y: ra, z: ka.max.z + ta };
pa.gancho = ua;
var va = la.map(function (Ba) { var Ca = q(Ba, ua), Da = ua.z - Ba.z; return Math.atan2(Ca, Da); });
function wa(Ba, Ca) {
var Da = va[Ba], Ea = va[Ca], Fa = Math.sin(Da + Ea);
if (Fa < 1e-9) return [ma / 2 / Math.cos(Da), ma / 2 / Math.cos(Ea)];
return [ma * Math.sin(Ea) / Fa, ma * Math.sin(Da) / Fa];
}
var xa = la.map(function () { return 0; });
if (la.length === 1) xa[0] = ma;
else if (la.length === 2) xa = wa(0, 1);
else if (la.length === 4) {
var ya = wa(0, 2), za = wa(1, 3);
xa = [Math.max(ya[0], 0), Math.max(za[0], 0), Math.max(ya[1], 0), Math.max(za[1], 0)];
pa.avisos.push("Linga de 4 pernas em carga rígida: considerado que só 2 pernas (uma diagonal) carregam.");
} else {
var Aa = Math.min(2, la.length);
xa = va.map(function (Ba) { return ma / Aa / Math.cos(Ba); });
}
la.forEach(function (Ba, Ca) {
var Da = va[Ca] * 180 / Math.PI, Ea = Math.sqrt(Math.pow(q(Ba, ua), 2) + Math.pow(ua.z - Ba.z, 2));
pa.pernasDet.push({ ponto: Ba, anguloVert: o(Da, 1), comprimento: o(Ea, 2), tracao_kg: o(xa[Ca], 1) });
if (xa[Ca] > pa.tracaoMax_kg) pa.tracaoMax_kg = xa[Ca];
if (Da > pa.anguloMax) pa.anguloMax = Da;
});
pa.anguloMax = o(pa.anguloMax, 1);
if (pa.anguloMax > e + 1e-9) { pa.ok = false; pa.bloqueios.push("Perna a " + p(pa.anguloMax, 1) + "° da vertical: acima de 60° é proibido — lingas mais compridas ou balancim."); }
else if (pa.anguloMax > 45 + 1e-9) pa.avisos.push("Perna entre 45° e 60° da vertical: fator de uso da cinta cai de 1,4 para 1,0.");
return pa;
}
function B(ka, la, ma, na) {
var oa = g[ka] || null, pa = h[na || "direto"] || h.direto;
var qa = { tipo: ka, fs: oa ? oa.fs : null, fonteFs: oa ? oa.fonte : "", cmt_kg: n(la), modo: pa.rotulo, fatorModo: pa.f, tracao_kg: o(ma, 1), ok: false, motivo: "" };
qa.rupturaMin_kg = oa ? o(ma * oa.fs, 0) : null;
if (!(qa.cmt_kg > 0)) { qa.motivo = "CMT não informada (está na etiqueta/plaqueta do acessório)"; return qa; }
qa.cmtEfetiva_kg = o(qa.cmt_kg * (ka === "cinta" ? pa.f : 1), 1);
qa.util = ma / qa.cmtEfetiva_kg;
qa.ok = qa.util <= 1 + 1e-9;
if (!qa.ok) qa.motivo = "tração de " + p(ma, 0) + " kg acima da CMT efetiva de " + p(qa.cmtEfetiva_kg, 0) + " kg";
return qa;
}
function C(ka) { return ka > 50 ? "C" : ka > 20 ? "B" : "A"; }
function D(ka, la, ma) {
var na = i[ka]; if (!na) return null;
var oa = na[la]; if (!oa) return null;
var pa = Math.min(Math.max(ma, 0), na.zg);
return oa[0] * j[la] * Math.pow(pa / 10, oa[1]);
}
function E(ka, la) { var ma = k[String(la || "2023")] || k["2023"]; return ma[ka] != null ? ma[ka] : null; }
function F(ka) {
ka = ka || {};
var la = { ok: true, bloqueios: [], avisos: [], memoria: [] };
var ma = ka.cat || "III", na = ka.classe || C(n(ka.maiorDim) || 0), oa = Math.max(n(ka.z) || 0, 10);
la.cat = ma; la.classe = na; la.z = o(oa, 2);
la.s2 = D(ma, na, oa); la.s2_10 = D(ma, na, 10);
la.Ca = n(ka.Ca) || f.Ca;
la.area = n(ka.area) || 0;
var pa = (n(ka.carga_kg) || 0) * b;
if (n(ka.V0) > 0) {
la.V0 = +ka.V0; la.S1 = n(ka.S1) || 1.0; la.grupo = +ka.grupo || 5; la.edicao = String(ka.edicao || "2023"); la.S3 = E(la.grupo, la.edicao);
la.Vk = la.V0 * la.S1 * la.s2 * la.S3; la.q = 0.613 * la.Vk * la.Vk; la.Fk_N = la.q * la.Ca * la.area;
la.memoria.push("Vk = V0·S1·S2·S3 = " + p(la.V0, 1) + " × " + p(la.S1, 2) + " × " + p(la.s2, 3) + " × " + p(la.S3, 2) + " = " + p(la.Vk, 2) + " m/s (NBR 6123:" + la.edicao + ")");
la.memoria.push("q = 0,613·Vk² = " + p(la.q, 0) + " N/m²; força de projeto na carga = q·Ca·A = " + p(la.q, 0) + " × " + p(la.Ca, 2) + " × " + p(la.area, 2) + " = " + p(la.Fk_N / 1000, 2) + " kN");
} else la.avisos.push("V0 não informado: leia no mapa de isopletas da NBR 6123 pela coordenada da obra (o software não tem tabela por cidade).");
var qa = n(ka.vLim);
if (!(qa > 0)) { la.ok = false; la.bloqueios.push("Limite de vento de operação do fabricante não informado (manual/tabela do equipamento)."); }
else {
la.vLim = qa; la.qLim = 0.613 * qa * qa; la.FLim_N = la.qLim * la.Ca * la.area;
la.anguloLim = pa > 0 ? Math.atan(la.FLim_N / pa) * 180 / Math.PI : null;
la.memoria.push("No limite de " + p(qa, 1) + " m/s: q = " + p(la.qLim, 1) + " N/m², força lateral na carga = " + p(la.FLim_N, 0) + " N" +
(la.anguloLim != null ? " (desvio do cabo ≈ " + p(la.anguloLim, 1) + "°)" : ""));
}
if (n(ka.vPrev10) > 0 && la.s2 && la.s2_10) {
la.vPrev10 = +ka.vPrev10; la.vPrevZ = la.vPrev10 * la.s2 / la.s2_10;
la.memoria.push("Previsto: " + p(la.vPrev10, 1) + " m/s a 10 m → " + p(la.vPrevZ, 1) + " m/s a " + p(oa, 1) + " m (S2(z)/S2(10), categoria " + ma + ", classe " + na + ")");
if (qa > 0 && la.vPrevZ > qa + 1e-9) { la.ok = false; la.bloqueios.push("Vento previsto na altura da carga (" + p(la.vPrevZ, 1) + " m/s) acima do limite do fabricante (" + p(qa, 1) + " m/s): não içar."); }
}
if (pa > 0 && la.area > 0) {
la.areaPorT = la.area / (pa / b / 1000);
la.avisos.push("Área exposta de " + p(la.areaPorT, 2) + " m² por tonelada: o limite de vento da tabela pressupõe uma área de referência — carga leve e grande (painel, vidro) pode exigir limite menor (manual do equipamento).");
}
la.avisos.push("Vento medido no anemômetro do equipamento antes e durante o içamento manda sobre qualquer previsão.");
return la;
}
function G(ka) {
ka = ka || {};
var la = r({ tempo: ka.tempo }).tempo, ma = Math.max(n(ka.altura_m) || 0, 0), na = Math.abs(n(ka.giro_graus) || 0) % 360;
if (na > 180) na = 360 - na;
var oa = la.vIcar_m_min > 0 ? ma / la.vIcar_m_min : 0, pa = la.giro_rpm > 0 ? (na / 360) / la.giro_rpm : 0;
var qa = [
{ rotulo: "amarrar e içamento de teste", min: la.amarrar_min },
{ rotulo: "subir " + p(ma, 1) + " m", min: oa },
{ rotulo: "girar " + p(na, 0) + "°", min: pa },
{ rotulo: "posicionar e fixar", min: la.posicionar_min },
{ rotulo: "soltar a carga", min: la.soltar_min },
{ rotulo: "voltar o gancho", min: oa + pa }
];
var ra = 0; qa.forEach(function (sa) { sa.min = o(sa.min, 1); ra += sa.min; });
return { etapas: qa, total_min: o(ra, 1), premissas: la };
}
function H(ka, la) {
var ma = r(ka && ka.premissas);
var na = { status: "pendente", bloqueios: [], avisos: [], criticoPor: [] };
var oa = x(ka.pecas, { contingenciaPct: ma.contingenciaPct, fatorDinamico: ma.fatorDinamico, acessorios: ka.acessorios,
moitao_kg: ka.moitao_kg != null ? ka.moitao_kg : (la && la.moitao_kg != null ? la.moitao_kg : null) });
na.carga = oa; na.bloqueios = na.bloqueios.concat(oa.bloqueios); na.avisos = na.avisos.concat(oa.avisos);
var pa = y(ka.geos); na.geo = pa;
var qa = z(pa, ka.modo || "1"); na.pontos = qa;
var ra = A(pa, qa, oa.total_kg || 0, ka.lingas || {}); na.lingas = ra;
na.bloqueios = na.bloqueios.concat(ra.bloqueios); na.avisos = na.avisos.concat(ra.avisos);
if (!ka.pos || !pa) na.bloqueios.push(!pa ? "Sem geometria das peças." : "Marque no projeto a posição do equipamento (centro de giro).");
else {
na.raioDestino = q(ka.pos, pa.cg);
if (!ka.coleta && la) {
var sa = {}; for (var ta in ka) sa[ta] = ka[ta];
sa.coleta = Y(la, ka.pos, ka.rumo != null ? ka.rumo : X(ka.pos, pa.cg), pa);
na.coletaPadrao = sa.coleta;
na.avisos.push("Coleta não marcada: adotada " + (la.tipo === "munck" ? "a carroceria do caminhão" : "o lado oposto do guindaste") + " — marque onde a peça estará (carreta, pátio) para o plano real.");
ka = sa;
}
na.raioColeta = ka.coleta ? q(ka.pos, ka.coleta) : null;
na.raio = Math.max(na.raioDestino, na.raioColeta || 0);
var ua = pa.min.z, va = pa.dz;
na.alturaGancho = (ua - (ka.pos.z || 0)) + ma.folgaGancho_m + va + (ra.alturaLingas || 0);
na.giro = ka.coleta ? Math.abs(J(ka.pos, ka.coleta) - J(ka.pos, pa.cg)) * 180 / Math.PI : 0;
if (na.giro > 180) na.giro = 360 - na.giro;
na.isolamento = na.raio + Math.max(pa.dx, pa.dy) / 2 + ma.isolamentoFolga_m;
na.vias = O(ka.pos, na.isolamento, ka.vias, ma);
na.vias.forEach(function (Da) {
na.avisos.push("A área isolada (raio " + p(na.isolamento, 1) + " m) avança " + p(Da.invasao, 1) + " m sobre " + Da.rotulo + (Da.larguraEstimada ? " (largura " + p(Da.largura, 0) + " m estimada)" : "") +
": interdição com permissão do órgão de trânsito do município (CTB art. 95), sinalização e horário de menor movimento.");
});
}
var wa = ka.tandem && ka.tandem.eq2 && ka.tandem.pos2 ? ka.tandem : null;
if (ka.tandem && ka.tandem.eq2 && !ka.tandem.pos2) { na.bloqueios.push("Tandem: marque no projeto onde fica o 2º equipamento."); na.criticoPor.push("içamento em tandem (dois equipamentos)"); }
if (!la) na.bloqueios.push("Escolha o equipamento.");
else if (wa && ka.pos && pa) {
var xa = Q({ carga_kg: oa.total_kg, geo: pa, pontos: qa, eq1: la, pos1: ka.pos, eq2: wa.eq2, pos2: wa.pos2, alturaGancho: na.alturaGancho, premissas: ka.premissas,
coleta: na.coletaPadrao ? null : ka.coleta });
na.tandem = xa; na.bloqueios = na.bloqueios.concat(xa.bloqueios); na.avisos = na.avisos.concat(xa.avisos);
na.criticoPor.push("içamento em tandem (dois equipamentos)");
if (xa.lados.length === 2) {
na.cap = xa.lados[0].capObj; na.util = Math.max(xa.lados[0].util, xa.lados[1].util);
if (xa.reprovado) na.reprovado = xa.reprovado;
ra = { pernas: 2, ok: true, alturaLingas: ra.alturaLingas, gancho: xa.lados[0].gancho, pernasDet: xa.lados.map(function (Da) { return { ponto: Da.pt, rotulo: Da.ponto, anguloVert: 0, comprimento: null, tracao_kg: Da.carga_kg }; }),
tracaoMax_kg: Math.max(xa.lados[0].carga_kg, xa.lados[1].carga_kg), anguloMax: 0, bloqueios: [], avisos: ["Tandem: cada gancho na vertical do seu ponto — a linga de cada lado trabalha a parte do seu guindaste."] };
na.lingas = ra;
}
}
else if (na.raio != null) {
var ya = v(la, na.raio, na.alturaGancho, ma); na.cap = ya;
na.avisos = na.avisos.concat(ya.avisos || []);
if (!ya.ok) na.bloqueios.push("Equipamento não atende: " + ya.motivo + ".");
else if (oa.total_kg != null) {
na.util = oa.total_kg / ya.cap_kg;
if (na.util > 1 + 1e-9) na.reprovado = "carga de " + p(oa.total_kg, 0) + " kg acima da capacidade de " + p(ya.cap_kg, 0) + " kg (" + p(na.util * 100, 1) + " %)";
else if (na.util > c) na.criticoPor.push("utilização de " + p(na.util * 100, 1) + " % da tabela (> 80 %)");
}
}
if (oa.total_kg > d) na.criticoPor.push("carga acima de 10 t");
var za = ka.flags || {};
if (za.redeEletrica) na.criticoPor.push("perto de rede elétrica");
if (za.doisEquipamentos && !ka.tandem) na.criticoPor.push("dois ou mais equipamentos");
if (za.geometriaComplexa) na.criticoPor.push("geometria complexa");
if (za.sobreLinhas) na.criticoPor.push("sobre linhas ou equipamentos em operação");
var Aa = ka.lingas || {};
na.acLinga = B(Aa.tipo || "cinta", Aa.cmt_kg, ra.tracaoMax_kg, Aa.modo);
na.acManilha = B("manilha", ka.manilha_cmt_kg, ra.tracaoMax_kg);
if (!na.acLinga.ok) na.bloqueios.push("Linga: " + na.acLinga.motivo + ".");
if (!na.acManilha.ok && (ka.manilha_cmt_kg != null || qa.length > 1)) na.bloqueios.push("Manilha: " + na.acManilha.motivo + ".");
if (ka.vento) {
var Ba = {}; for (var Ca in ka.vento) Ba[Ca] = ka.vento[Ca];
if (pa) {
if (Ba.z == null) Ba.z = na.alturaGancho != null ? na.alturaGancho : pa.max.z + (ra.alturaLingas || 0);
if (Ba.area == null) Ba.area = Math.max(pa.dx * pa.dy, pa.dx * pa.dz, pa.dy * pa.dz);
if (Ba.maiorDim == null) Ba.maiorDim = Math.max(pa.dx, pa.dy, pa.dz);
}
if (Ba.carga_kg == null) Ba.carga_kg = oa.total_kg;
if (Ba.vLim == null && la && la.vento_ms) Ba.vLim = la.vento_ms;
na.vento = F(Ba);
na.bloqueios = na.bloqueios.concat(na.vento.bloqueios);
} else na.bloqueios.push("Vento não verificado.");
if (ka.caminhoVelho && !ka.colisao) na.caminhoVelho = true;
if (ka.caminhoVelho && !ka.colisao) na.bloqueios.push("O entorno mudou depois da última verificação do caminho: rode \"Verificar o caminho\" de novo.");
if (ka.colisao && ka.colisao.resumo) {
ka.colisao.resumo.forEach(function (Da) {
var Ea = "em " + p(Da.primeiro * 100, 0) + " % do caminho";
if (Da.tipo === "choque") na.bloqueios.push("Choque no caminho: " + Da.quem + " × " + Da.contra + " (" + Ea + ").");
else if (Da.tipo === "zona-de-risco" || Da.tipo === "zona-controlada") na.bloqueios.push("Rede elétrica: " + Da.quem + " entra na " + (Da.tipo === "zona-de-risco" ? "zona de RISCO" : "zona controlada") + " da NR-10 de " + Da.contra + " (" + Ea + ", a " + p(Da.menor, 2) + " m).");
else if (Da.tipo === "folga") na.avisos.push("Folga pequena no caminho: " + Da.quem + " a " + p(Da.menor, 2) + " m de " + Da.contra + " (" + Ea + "; folga mínima " + p(ka.colisao.folga, 2) + " m).");
});
if (ka.colisao.resumo.some(function (Da) { return /^zona/.test(Da.tipo); })) na.criticoPor.push("perto de rede elétrica (dentro das zonas da NR-10 no caminho)");
}
if (ka.visada) {
na.visada = ka.visada;
if (ka.visada.livre === false) { na.sinaleiroObrigatorio = true; na.avisos.unshift("O operador NÃO vê o ponto de assentamento (a visada da cabine passa por " + ((ka.visada.por || {}).nome || "uma peça") + ", a " + p(ka.visada.distOlho, 1) + " m dele): SINALEIRO obrigatório (NR-18 18.10.1.30), com rádio e posição que veja o ponto e o operador."); }
}
if (la && ka.pos && ka.proibidoApoiar && ka.proibidoApoiar.length) {
na.proibidas = V(T(la, ka.pos, ka.rumo != null ? ka.rumo : X(ka.pos, pa && pa.cg)), ka.proibidoApoiar);
na.proibidas.forEach(function (Da) { na.bloqueios.push("Sapata " + Da.nome + " dentro de área onde não se pode apoiar (" + Da.motivo + ") — mude a posição ou o rumo do equipamento."); });
}
na.tempo = G({ altura_m: na.alturaGancho || 0, giro_graus: na.giro || 0, tempo: ma.tempo });
na.premissas = ma;
na.status = na.reprovado ? "reprovado" : na.bloqueios.length ? "pendente" : na.criticoPor.length ? "critico" : "aprovado";
return na;
}
function I(ka) {
if (!ka) return "";
var la = String(ka.fabricante || ""), ma = String(ka.modelo || "");
return la && ma.toLowerCase().indexOf(la.toLowerCase()) === 0 ? ma : (la ? la + " " : "") + ma;
}
function J(ka, la) { return Math.atan2(la.y - ka.y, la.x - ka.x); }
function K(ka, la, ma, na, oa) {
var pa = [];
(ka || []).forEach(function (qa) {
var ra = v(qa, ma, na, oa);
if (!ra.ok) return;
var sa = oa && oa.moitaoPadrao_kg != null ? +oa.moitaoPadrao_kg : null;
var ta = qa.moitao_kg != null ? qa.moitao_kg : (sa != null ? sa : 0), ua = la + ta, va = ua / ra.cap_kg;
if (va > 1 + 1e-9) return;
pa.push({ eq: qa, cap: ra, util: va, critico: va > c, moitaoConhecido: qa.moitao_kg != null || sa != null, porte: w(qa) });
});
pa.sort(function (qa, ra) { return (qa.critico - ra.critico) || (qa.porte - ra.porte) || (qa.util - ra.util); });
return pa;
}
var L = [
{ id: "plano-assinado", rotulo: "Plano de cargas assinado por profissional legalmente habilitado (no PGR)", ref: "NR-18 18.10.1.16", obrig: true },
{ id: "art", rotulo: "ART do plano de içamento", ref: "Lei 6.496/1977 (CONFEA) — a NR-18 exige o profissional habilitado", obrig: false },
{ id: "ar-pt", rotulo: "Análise de risco (e permissão de trabalho, se o içamento não for rotineiro)", ref: "NR-18 18.10.1.18 / 18.10.1.19", obrig: true },
{ id: "manutencao", rotulo: "Registros de manutenção e inspeção do equipamento (plano de manutenção)", ref: "NR-18 18.10.1.23; NR-12 12.11", obrig: true },
{ id: "entrega-tecnica", rotulo: "Termo de entrega técnica do equipamento", ref: "NR-18 18.10.1.23; NR-12 12.11", obrig: true },
{ id: "laudo", rotulo: "Laudo / inspeção do equipamento", ref: "NR-18 18.10.1.23", obrig: true, vence: true },
{ id: "operador", rotulo: "Capacitação do operador (guindaste: 120 h, NR-18 Anexo I)", ref: "NR-18 18.10.1.23 / Anexo I", obrig: true, vence: true },
{ id: "sinaleiro", rotulo: "Capacitação do sinaleiro/amarrador (16 h, reciclagem a cada 2 anos)", ref: "NR-18 18.10.1.23 / Anexo I", obrig: true, vence: true },
{ id: "cnh", rotulo: "CNH do motorista compatível com o veículo", ref: "CTB", obrig: false, vence: true },
{ id: "acessorios", rotulo: "Certificados dos acessórios (lingas, cintas, manilhas) com marcação indelével", ref: "NR-18 18.10.1.27", obrig: true },
{ id: "aterramento", rotulo: "Laudo de aterramento (semestral)", ref: "NR-18 18.10.1.23", obrig: false, vence: true },
{ id: "tabela-cabine", rotulo: "Tabela de cargas em português na cabine", ref: "NR-18 18.10.1.25e", obrig: true },
{ id: "interdicao-via", rotulo: "Autorização de interdição da via e sinalização (quando a área isolada avança sobre a rua ou o passeio)", ref: "CTB art. 95 (Lei 9.503/1997)", obrig: false }
];
var M = [
{ id: "isolamento", rotulo: "Área de operação isolada; ninguém sob a carga", ref: "NR-18 18.10.1.17e / 18.10.1.29" },
{ id: "solo", rotulo: "Solo e apoio das patolas conferidos (estabilidade da máquina e do solo)", ref: "NR-18 18.10.1.20" },
{ id: "nivel", rotulo: "Equipamento nivelado, patolas totalmente estendidas como na tabela usada", ref: "fabricante" },
{ id: "inclinado", rotulo: "Sem içamento inclinado nem arrasto; carga totalmente desprendida", ref: "NR-18 18.10.1.29" },
{ id: "fibra", rotulo: "Sem cordas de fibra natural", ref: "NR-18 18.10.1.29" },
{ id: "clima", rotulo: "Clima adequado (vento no anemômetro abaixo do limite, sem chuva forte/raios)", ref: "NR-18 18.10.1.29" },
{ id: "dispositivos", rotulo: "Limitadores de carga/momento, anemômetro e trava do gancho funcionando", ref: "NR-18 18.10.1.24 / 18.10.1.26" },
{ id: "sinaleiro-presente", rotulo: "Sinaleiro presente quando o operador não vê a carga", ref: "NR-18 18.10.1.30" },
{ id: "interferencias", rotulo: "Interferências (rede elétrica, outros equipamentos) identificadas no croqui", ref: "NR-18 18.10.1.17d / 18.10.1.22" }
];
function N(ka) {
var la = String(ka || "");
if (/^(footway|pedestrian|path|steps|cycleway)$/.test(la)) return "pedestre";
if (/^(primary|secondary|trunk|motorway)(_link)?$/.test(la)) return "arterial";
if (/^tertiary(_link)?$/.test(la)) return "coletora";
return "local";
}
function O(ka, la, ma, na) {
var oa = [], pa = (na && na.larguraVia_m) || f.larguraVia_m;
if (!ka || !(la > 0)) return oa;
(ma || []).forEach(function (qa) {
var ra = qa && qa.pontos; if (!ra || ra.length < 2) return;
var sa = Infinity;
for (var ta = 1; ta < ra.length; ta++) {
var ua = +ra[ta - 1][0], va = +ra[ta - 1][1], wa = +ra[ta][0], xa = +ra[ta][1], ya = wa - ua, za = xa - va, Aa = ya * ya + za * za;
var Ba = Aa > 0 ? Math.max(0, Math.min(1, ((ka.x - ua) * ya + (ka.y - va) * za) / Aa)) : 0, Ca = ua + Ba * ya - ka.x, Da = va + Ba * za - ka.y;
sa = Math.min(sa, Math.sqrt(Ca * Ca + Da * Da));
}
var Ea = N(qa.tipo), Fa = +qa.largura > 0 ? +qa.largura : pa[Ea], Ga = la + Fa / 2 - sa;
if (Ga > 0) oa.push({ nome: qa.nome || "", tipo: qa.tipo || "", classe: Ea, largura: Fa, larguraEstimada: qa.larguraEstimada === true || !(+qa.largura > 0), distancia: o(sa, 2), invasao: o(Math.min(Ga, la + Fa / 2), 2),
rotulo: (Ea === "pedestre" ? "o passeio" : "a via") + (qa.nome ? " " + qa.nome : " sem nome no mapa") });
});
return oa;
}
function P(ka, la, ma) {
var na = r(ma), oa = [], pa = [], qa = [];
ka = ka || {}; la = la || {};
function ra(Ia) { return Ia == null || Ia === "" || !isFinite(+Ia) ? null : +Ia; }
function sa(Ia, Ja, Ka, La) { oa.push({ id: Ia, rotulo: Ja, estado: Ka, texto: La }); if (Ka === "falha") pa.push(La); else if (Ka === "atencao") qa.push(La); }
var ta = ra(la.larguraEquip_m) != null ? ra(la.larguraEquip_m) : ra(ka.largura), ua = ra(la.alturaEquip_m) != null ? ra(la.alturaEquip_m) : ra(ka.altura);
var va = ra(la.largura_m), wa = ra(la.alturaLivre_m);
if (ta == null || va == null) sa("largura", "Largura da passagem", "sem", ta == null ? "Largura do equipamento desconhecida: informe (ficha do fabricante ou CRLV)." : "Informe a largura da passagem mais estreita do caminho (portão, rua, rampa).");
else { var xa = ta + 2 * na.acessoFolgaLateral_m;
sa("largura", "Largura da passagem", va + 1e-9 >= xa ? "ok" : "falha", va + 1e-9 >= xa ? "Passa: " + p(ta, 2) + " m de equipamento em " + p(va, 2) + " m de passagem (folga de " + p(na.acessoFolgaLateral_m, 2) + " m de cada lado)."
: "Não passa: o equipamento tem " + p(ta, 2) + " m e a passagem " + p(va, 2) + " m — precisa de " + p(xa, 2) + " m com " + p(na.acessoFolgaLateral_m, 2) + " m de folga de cada lado."); }
if (ua == null || wa == null) sa("altura", "Altura livre", "sem", ua == null ? "Altura do equipamento em transporte desconhecida: informe (ficha do fabricante ou CRLV)." : "Informe a altura livre mais baixa do caminho (fio, marquise, viga do portão).");
else { var ya = ua + na.acessoFolgaAltura_m;
sa("altura", "Altura livre", wa + 1e-9 >= ya ? "ok" : "falha", wa + 1e-9 >= ya ? "Passa: " + p(ua, 2) + " m de altura sob " + p(wa, 2) + " m livres." :
"Não passa por baixo: o equipamento tem " + p(ua, 2) + " m e o vão livre " + p(wa, 2) + " m — precisa de " + p(ya, 2) + " m. Se o obstáculo é fio energizado, vale a zona da NR-10 (cadastre a rede).") ; }
var za = ra(la.raioCurvaEquip_m), Aa = ra(la.raioCurva_m);
if (za == null || Aa == null) sa("curva", "Raio de curva", "sem", "Não conferido: informe o raio de curva do equipamento (ficha do fabricante) e o da curva mais fechada do caminho.");
else sa("curva", "Raio de curva", za <= Aa + 1e-9 ? "ok" : "falha", za <= Aa + 1e-9 ? "Faz a curva: raio do equipamento " + p(za, 1) + " m na curva de " + p(Aa, 1) + " m." : "Não faz a curva: o equipamento precisa de " + p(za, 1) + " m de raio e a curva tem " + p(Aa, 1) + " m.");
var Ba = ra(la.rampa_pct), Ca = ra(la.rampaMaxEquip_pct);
if (Ba == null) sa("rampa", "Rampa", "sem", "Informe a rampa mais forte do caminho (%), se houver.");
else if (Ca != null) sa("rampa", "Rampa", Ba <= Ca + 1e-9 ? "ok" : "falha", Ba <= Ca + 1e-9 ? "Sobe: rampa de " + p(Ba, 1) + " % para " + p(Ca, 1) + " % do fabricante." : "Rampa de " + p(Ba, 1) + " % acima dos " + p(Ca, 1) + " % que o fabricante admite.");
else sa("rampa", "Rampa", Ba >= na.acessoRampaAviso_pct ? "atencao" : "ok", Ba >= na.acessoRampaAviso_pct ? "Rampa de " + p(Ba, 1) + " %: confira com a locadora ou o fabricante (aderência e frenagem com o equipamento)." : "Rampa de " + p(Ba, 1) + " %.");
var Da = ra(la.pesoTotal_t) != null ? ra(la.pesoTotal_t) * 1000 : (ra(ka.taraCaminhao_kg) != null && ra(ka.guindasteMassa_kg) != null ? ra(ka.taraCaminhao_kg) + ra(ka.guindasteMassa_kg) : null);
var Ea = ra(la.eixos) != null ? ra(la.eixos) : ra(ka.eixos), Fa = ra(la.cargaEixo_t);
if (Fa == null) sa("eixo", "Carga por eixo no caminho", "sem", "Se o caminho passa por laje, ponte ou pavimento com limite, informe a carga máxima por eixo (t).");
else if (Da == null || !(Ea > 0)) sa("eixo", "Carga por eixo no caminho", "sem", "Para conferir o limite de " + p(Fa, 1) + " t por eixo, informe o peso total do equipamento (ficha/CRLV)" + (Ea > 0 ? "." : " e o número de eixos."));
else { var Ga = Da / Ea / 1000, Ha = " (estimada: " + p(Da / 1000, 1) + " t ÷ " + Ea + " eixos, distribuição igual)";
sa("eixo", "Carga por eixo no caminho", Ga > Fa + 1e-9 ? "falha" : Ga >= na.acessoEixoAtencao * Fa ? "atencao" : "ok",
Ga > Fa + 1e-9 ? "Carga por eixo de " + p(Ga, 1) + " t" + Ha + " acima do limite de " + p(Fa, 1) + " t do caminho." : "Carga por eixo de " + p(Ga, 1) + " t" + Ha + " para " + p(Fa, 1) + " t do caminho" + (Ga >= na.acessoEixoAtencao * Fa ? " — perto do limite: confirme a pesagem por eixo." : ".")); }
return { itens: oa, bloqueios: pa, avisos: qa, conferidos: oa.filter(function (Ia) { return Ia.estado !== "sem"; }).length };
}
function Q(ka) {
var la = r(ka.premissas), ma = { ok: true, bloqueios: [], avisos: [], lados: [], reprovado: null, reparticao: null };
var na = ka.pontos && ka.pontos[0], oa = ka.pontos && ka.pontos[1], pa = ka.geo;
if (!na || !oa || (ka.pontos.length !== 2)) { ma.ok = false; ma.bloqueios.push("Tandem: use 2 pontos de içamento (amarração em 2 pontos) — cada equipamento pega um."); return ma; }
var qa = q(na, oa); if (!(qa > 0.1)) { ma.ok = false; ma.bloqueios.push("Tandem: os 2 pontos estão juntos demais."); return ma; }
var ra = ((pa.cg.x - na.x) * (oa.x - na.x) + (pa.cg.y - na.y) * (oa.y - na.y)) / (qa * qa);
if (ra < 0 || ra > 1) { ma.ok = false; ma.bloqueios.push("Tandem: o centro de gravidade fica FORA dos dois pontos — um equipamento levaria mais que a peça inteira e o outro seria puxado para cima (a peça vira). Mude os pontos."); return ma; }
var sa = (+la.tandemIncertezaCG_pct || 0) / 100, ta = Math.max(0, ra - sa), ua = Math.min(1, ra + sa), va = +ka.carga_kg || 0;
ma.reparticao = { s: o(ra, 4), incerteza_pct: +la.tandemIncertezaCG_pct, A: o(1 - ra, 4), B: o(ra, 4) };
var wa = [{ ponto: "P1", eq: ka.eq1, pos: ka.pos1, gancho: na, F: va * (1 - ta) }, { ponto: "P2", eq: ka.eq2, pos: ka.pos2, gancho: oa, F: va * ua }];
var xa = ka.coleta ? { x: ka.coleta.x - pa.cg.x, y: ka.coleta.y - pa.cg.y } : null, ya = (+ka.pos1.z || 0) + (+ka.alturaGancho || 0);
wa.forEach(function (za, Aa) {
var Ba = q(za.pos, za.gancho), Ca = xa ? q(za.pos, { x: za.gancho.x + xa.x, y: za.gancho.y + xa.y }) : null, Da = Math.max(Ba, Ca || 0);
var Ea = (+ka.alturaGancho || 0) + ((+ka.pos1.z || 0) - (+za.pos.z || 0)), Fa = v(za.eq, Da, Ea, la);
var Ga = Fa.ok ? Fa.cap_kg * la.tandemFator : null, Ha = Ga ? za.F / Ga : null;
ma.lados.push({ ponto: za.ponto, equipamento: I(za.eq), raio: o(Da, 2), raioDestino: o(Ba, 2), raioColeta: Ca != null ? o(Ca, 2) : null,
gancho: { x: za.gancho.x, y: za.gancho.y, z: ya }, pt: { x: za.gancho.x, y: za.gancho.y, z: za.gancho.z }, pos: { x: za.pos.x, y: za.pos.y, z: +za.pos.z || 0 }, carga_kg: Math.round(za.F), cap_kg: Fa.ok ? Fa.cap_kg : null, limite_kg: Ga != null ? Math.round(Ga) : null, util: Ha != null ? o(Ha, 4) : null, capObj: Fa });
if (!Fa.ok) { ma.ok = false; ma.bloqueios.push("Tandem, " + (Aa + 1) + "º equipamento: " + Fa.motivo + "."); return; }
if (Ha > 1 + 1e-9 && !ma.reprovado) ma.reprovado = (Aa + 1) + "º equipamento do tandem levaria " + p(za.F, 0) + " kg no ponto " + za.ponto + ", acima de " + p(la.tandemFator * 100, 0) + " % da tabela (" + p(Ga, 0) + " kg de " + p(Fa.cap_kg, 0) + " kg a " + p(Da, 2) + " m)";
});
ma.avisos.push("Tandem: repartição pelo CG entre os pontos (" + p((1 - ra) * 100, 0) + " % / " + p(ra * 100, 0) + " %), com o CG incerto em " + p(la.tandemIncertezaCG_pct, 0) + " % — cada lado conferido na sua pior parte, até " + p(la.tandemFator * 100, 0) + " % da tabela (premissas).");
if (!xa) ma.avisos.push("Tandem: coleta não marcada — conferido só na posição final; marque onde a peça estará para conferir também a saída (os dois raios mudam juntos).");
ma.avisos.push("Tandem: um sinaleiro só comanda os dois; movimentos lentos e sincronizados; cabos sempre na vertical (desvio joga carga de um para o outro); nada de girar os dois ao mesmo tempo sem plano para isso.");
return ma;
}
function R(ka, la, ma, na) {
var oa = (ka && ka.docs) || {}, pa = (ka && ka.conf) || {};
var qa = [], ra = [], sa = [], ta = /^\d{4}-\d{2}-\d{2}$/.test(String(ma || "")) ? String(ma) : "";
function ua(Ba) { var Ca = /^(\d{4})-(\d{2})-(\d{2})$/.exec(Ba); return Ca ? Ca[3] + "/" + Ca[2] + "/" + Ca[1] : Ba; }
function va(Ba, Ca) { return Math.round((Date.UTC(+Ba.slice(0, 4), +Ba.slice(5, 7) - 1, +Ba.slice(8, 10)) - Date.UTC(+Ca.slice(0, 4), +Ca.slice(5, 7) - 1, +Ca.slice(8, 10))) / 86400000); }
L.forEach(function (Ba) {
var Ca = oa[Ba.id] || {}, Da = Ca.status, Ea = String(Ca.validade || "");
if (Ba.vence && Da === "ok" && ta) {
if (/^\d{4}-\d{2}-\d{2}$/.test(Ea)) {
var Fa = va(Ea, ta);
if (Fa < 0) { qa.push(Ba.rotulo + " — VENCIDO em " + ua(Ea) + " (o içamento é em " + ua(ta) + ")"); return; }
if (Fa <= 30) ra.push(Ba.rotulo + " vence em " + ua(Ea) + " (" + Fa + " dia(s) depois do içamento)");
} else sa.push(Ba.rotulo);
}
if (Ba.obrig && Da !== "ok" && Da !== "na") qa.push(Ba.rotulo);
});
M.forEach(function (Ba) { var Ca = pa[Ba.id]; if (Ca !== "ok" && Ca !== "na") qa.push(Ba.rotulo); });
var wa = [];
(la || []).forEach(function (Ba, Ca) { (Ba && Ba.vias || []).forEach(function (Da) { var Ea = Da.rotulo; if (wa.indexOf(Ea) < 0) wa.push(Ea); }); });
var xa = oa["interdicao-via"] || {};
if (wa.length && xa.status !== "ok") qa.push("Autorização de interdição da via (órgão de trânsito do município, CTB art. 95) — a área isolada avança sobre " + wa.join(", "));
if (na && na.acesso && (na.acesso.bloqueios || []).length) na.acesso.bloqueios.forEach(function (Ba) { qa.push("Acesso do equipamento — " + Ba); });
var ya = [];
(la || []).forEach(function (Ba, Ca) { if (Ba && (Ba.status === "pendente" || Ba.status === "reprovado")) ya.push((Ca + 1) + "º içamento: " + (Ba.reprovado || Ba.bloqueios[0] || Ba.status)); });
var za = (la || []).some(function (Ba) { return Ba && Ba.status === "reprovado"; });
var Aa = ka && ka.liberacaoPorta;
return { liberado: !za && !qa.length && !ya.length, comPorta: !za && !!(Aa && Aa.quem && Aa.motivo) && (qa.length + ya.length > 0),
reprovado: za, faltaDocs: qa, pendIcamentos: ya, porta: Aa || null, vencendo: ra, semValidade: sa, referencia: ta };
}
function S(ka, la, ma) {
var na = [], oa = ma ? I(ma) : "equipamento";
na.push("Isolar a área de operação (raio de giro do equipamento e projeção da carga) e conferir que ninguém fica sob a carga.");
if (ka.pos) na.push("Posicionar o " + oa + " com o centro de giro em X " + p(ka.pos.x, 2) + " / Y " + p(ka.pos.y, 2) + "; patolas totalmente estendidas sobre placas de apoio, equipamento nivelado.");
na.push("Conferir o vento no anemômetro" + (la.vento && la.vento.vLim ? " (limite " + p(la.vento.vLim, 1) + " m/s)" : "") + " e os limitadores de carga/momento.");
na.push("Inspecionar lingas e manilhas (etiqueta legível, sem dano) — " + (la.lingas ? la.lingas.pernas : 1) + " perna(s)" + (la.lingas && la.lingas.alturaLingas ? ", ~" + p(la.lingas.alturaLingas, 2) + " m de altura do gancho ao topo da carga" : "") + ".");
var pa = la.tandem && la.tandem.lados && la.tandem.lados.length === 2 ? la.tandem.lados : null;
if (pa) {
na.push("Posicionar o 2º equipamento (" + pa[1].equipamento + ") com o centro de giro em X " + p(pa[1].pos.x, 2) + " / Y " + p(pa[1].pos.y, 2) + "; patolas totalmente estendidas sobre placas de apoio, equipamento nivelado.");
na.push("Amarrar P1 (" + p(pa[0].pt.x, 2) + "; " + p(pa[0].pt.y, 2) + ") no gancho do 1º equipamento e P2 (" + p(pa[1].pt.x, 2) + "; " + p(pa[1].pt.y, 2) + ") no gancho do 2º — cada gancho na vertical do seu ponto.");
na.push("Um sinaleiro só comanda os dois equipamentos (rádio no mesmo canal); içar juntos, devagar, conferindo o nível da peça a cada parada.");
na.push("Levar a carga com os dois ao mesmo tempo: 1º a " + p(pa[0].raio, 2) + " m de raio (" + p(pa[0].carga_kg, 0) + " kg de " + p(pa[0].limite_kg, 0) + " kg) e 2º a " + p(pa[1].raio, 2) + " m (" + p(pa[1].carga_kg, 0) + " kg de " + p(pa[1].limite_kg, 0) + " kg), cabos sempre na vertical.");
na.push("Assentar, fixar provisoriamente (escora/travamento) e só então aliviar os dois ganchos juntos e soltar as lingas.");
na.push("Recolher os ganchos e liberar a área.");
return na;
}
if (la.pontos && la.pontos.length) na.push("Amarrar nos pontos " + la.pontos.map(function (qa, ra) { return "P" + (ra + 1) + " (" + p(qa.x, 2) + "; " + p(qa.y, 2) + ")"; }).join(", ") + "; gancho na vertical do centro de gravidade.");
na.push("Içar poucos centímetros e parar: conferir estabilidade do equipamento, nivelamento da carga e amarração.");
if (la.raio != null) na.push("Subir até " + p(la.alturaGancho, 2) + " m de gancho" + (la.giro ? ", girar " + p(la.giro, 0) + "°" : "") + " e levar a carga ao raio de " + p(la.raio, 2) + " m com movimentos suaves, guiada por cabo-guia.");
na.push("Assentar, fixar provisoriamente (escora/travamento) e só então aliviar e soltar as lingas.");
na.push("Recolher o gancho e liberar a área.");
return na;
}
function T(ka, la, ma) {
ka = ka || {};
var na = ka.tipo === "munck", oa = ka.dim_m || [], pa = +oa[0] || (na ? 8.5 : 12), qa = +oa[1] || 2.5;
var ra = ka.patolas_m || [], sa = Math.max(+ra[ra.length - 1] || qa + 2, qa), ta = na ? null : (+ra[0] || pa * 0.55);
var ua = (+ma || 0) * Math.PI / 180, va = { x: Math.cos(ua), y: Math.sin(ua) }, wa = { x: -Math.sin(ua), y: Math.cos(ua) };
function xa(Fa, Ga) { return { x: la.x + va.x * Fa + wa.x * Ga, y: la.y + va.y * Fa + wa.y * Ga }; }
function ya(Fa, Ga, Ha, Ia) { return [xa(Fa, Ha), xa(Ga, Ha), xa(Ga, Ia), xa(Fa, Ia)]; }
var za = { ehMunck: na, comp: pa, larg: qa, retangulos: [], sapatas: [], sapatasNomes: [] };
function Aa(Fa, Ga, Ha) { za.sapatas.push(xa(Fa, Ga)); za.sapatasNomes.push((Ha ? "dianteira" : "traseira") + " " + (Ga > 0 ? "esquerda" : "direita")); }
if (na) {
za.retangulos.push({ rotulo: "caminhão", pts: ya(-pa + 2.6, 2.8, -qa / 2, qa / 2) }, { rotulo: "cabine", pts: ya(0.7, 2.8, -qa / 2, qa / 2) });
[0.15, -pa + 2.9].forEach(function (Fa, Ga) { Aa(Fa, -sa / 2, Ga === 0); Aa(Fa, sa / 2, Ga === 0); });
} else {
var Ba = ka.ficha || {}, Ca = +Ba.giroFrente_m > 0 ? +Ba.giroFrente_m : ta / 2, Da = +Ba.giroTras_m > 0 ? +Ba.giroTras_m : ta / 2, Ea = (Ca - Da) / 2;
za.retangulos.push({ rotulo: "guindaste", pts: ya(Ea - pa / 2, Ea + pa / 2, -qa / 2, qa / 2) }, { rotulo: "cabine", pts: ya(Ea + pa / 2 - 2.3, Ea + pa / 2 - 0.1, -qa / 2, qa / 2) });
[-Da, Ca].forEach(function (Fa, Ga) { Aa(Fa, -sa / 2, Ga === 1); Aa(Fa, sa / 2, Ga === 1); });
}
za.patolasLat = sa; za.patolasLong = ta;
return za;
}
function U(ka, la) {
var ma = false;
for (var na = 0, oa = la.length - 1; na < la.length; oa = na++) {
var pa = +la[na][0], qa = +la[na][1], ra = +la[oa][0], sa = +la[oa][1];
if (((qa > ka.y) !== (sa > ka.y)) && (ka.x < (ra - pa) * (ka.y - qa) / ((sa - qa) || 1e-12) + pa)) ma = !ma;
}
return ma;
}
function V(ka, la) {
var ma = [];
(ka && ka.sapatas || []).forEach(function (na, oa) {
(la || []).forEach(function (pa) {
if (pa && pa.poligono && pa.poligono.length >= 3 && U(na, pa.poligono)) ma.push({ k: oa, nome: ka.sapatasNomes[oa], motivo: pa.motivo || "área marcada" });
});
});
return ma;
}
function W(ka, la, ma, na) {
na = r(na);
if (!la || !ma) return null;
var oa = ma.x - la.x, pa = ma.y - la.y, qa = Math.sqrt(oa * oa + pa * pa) || 1, ra = oa / qa, sa = pa / qa, ta = -sa, ua = ra;
var va = ka && ka.tipo === "munck", wa = na.olhoLateral_m;
return { x: la.x + ta * wa, y: la.y + ua * wa, z: (+la.z || 0) + (va ? na.olhoMunck_m : na.olhoGuindaste_m) };
}
function X(ka, la) { return ka && la ? (Math.atan2(la.y - ka.y, la.x - ka.x) * 180 / Math.PI + 90) : 0; }
function Y(ka, la, ma, na) {
if (!la) return null;
if (ka && ka.tipo === "munck") {
var oa = (+ma || 0) * Math.PI / 180;
return { x: la.x - Math.cos(oa) * 2.6, y: la.y - Math.sin(oa) * 2.6, z: (+la.z || 0) + 1.35 };
}
var pa = na && na.cg ? na.cg : { x: la.x + 1, y: la.y }, qa = la.x - pa.x, ra = la.y - pa.y, sa = Math.sqrt(qa * qa + ra * ra) || 1;
var ta = Math.min(sa, Math.max(0.8 * sa, 4));
return { x: la.x + qa / sa * ta, y: la.y + ra / sa * ta, z: +la.z || 0 };
}
function Z(ka) {
if (!ka) return "2";
var la = Math.max(ka.dx, ka.dy), ma = Math.min(ka.dx, ka.dy);
if (ka.dz >= la * 0.9) return "1";
if (ma >= 1.0 && la / ma < 4) return "4";
return "2";
}
function _(ka) {
var la = [];
function ma(pa, qa, ra) { la.push({ tipo: "linha", a: pa, b: qa, camada: ra }); }
function na(pa, qa) { for (var ra = 0; ra < pa.length; ra++) ma(pa[ra], pa[(ra + 1) % pa.length], qa); }
function oa(pa, qa, ra, sa) { la.push({ tipo: "texto", p: pa, txt: qa, h: ra || 0.25, camada: sa || "TEXTO" }); }
(ka || []).forEach(function (pa, qa) {
var ra = pa.aval, sa = pa.eq, ta = pa.pos; if (!ra || !ta) return;
var ua = T(sa, ta, pa.rumo != null ? pa.rumo : X(ta, ra.geo && ra.geo.cg));
if (qa === 0 || !pa.mesmaPosicao) {
ua.retangulos.forEach(function (xa) { na(xa.pts, "EQUIPAMENTO"); });
ua.sapatas.forEach(function (xa) { na([{ x: xa.x - 0.35, y: xa.y - 0.35 }, { x: xa.x + 0.35, y: xa.y - 0.35 }, { x: xa.x + 0.35, y: xa.y + 0.35 }, { x: xa.x - 0.35, y: xa.y + 0.35 }], "PATOLAS"); });
ma({ x: ta.x - 0.6, y: ta.y }, { x: ta.x + 0.6, y: ta.y }, "EQUIPAMENTO"); ma({ x: ta.x, y: ta.y - 0.6 }, { x: ta.x, y: ta.y + 0.6 }, "EQUIPAMENTO");
oa({ x: ta.x + 0.4, y: ta.y + 0.4 }, "CENTRO DE GIRO X " + p(ta.x, 2) + " Y " + p(ta.y, 2), 0.22);
if (sa && (sa.alcance_max_m || sa.raio_max_m)) la.push({ tipo: "circulo", c: ta, r: sa.alcance_max_m || sa.raio_max_m, camada: "ALCANCE" });
}
if (ra.raio > 0) la.push({ tipo: "circulo", c: ta, r: ra.raio, camada: "RAIO" });
if (ra.isolamento > 0) la.push({ tipo: "circulo", c: ta, r: ra.isolamento, camada: "ISOLAMENTO" });
if (ra.geo) {
var va = ra.geo;
na([{ x: va.min.x, y: va.min.y }, { x: va.max.x, y: va.min.y }, { x: va.max.x, y: va.max.y }, { x: va.min.x, y: va.max.y }], "PECAS");
ma(ta, { x: va.cg.x, y: va.cg.y }, "RAIO");
oa({ x: (ta.x + va.cg.x) / 2, y: (ta.y + va.cg.y) / 2 + 0.25 }, "R=" + p(ra.raio, 2) + "m", 0.25, "RAIO");
oa({ x: va.max.x + 0.2, y: va.max.y + 0.2 }, (qa + 1) + " - " + (pa.nome || "icamento") + " (" + p(ra.carga && ra.carga.total_kg || 0, 0) + " kg)", 0.25);
(ra.pontos || []).forEach(function (xa, ya) { la.push({ tipo: "circulo", c: { x: xa.x, y: xa.y }, r: 0.08, camada: "LINGAS" }); oa({ x: xa.x + 0.1, y: xa.y - 0.3 }, "P" + (ya + 1), 0.18, "LINGAS"); });
la.push({ tipo: "circulo", c: { x: va.cg.x, y: va.cg.y }, r: 0.12, camada: "PECAS" });
}
var wa = pa.coleta || (ra && ra.coletaPadrao);
if (wa) { la.push({ tipo: "circulo", c: wa, r: 0.3, camada: "COLETA" }); oa({ x: wa.x + 0.35, y: wa.y }, "COLETA " + (qa + 1) + (pa.coleta ? "" : " (suposta)"), 0.2, "COLETA"); }
});
return la;
}
function $(ka) {
var la = String(ka == null ? "" : ka);
try { la = la.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (ma) {}
return la.replace(/[^\x20-\x7e]/g, "?");
}
var aa = { EQUIPAMENTO: 2, PATOLAS: 30, RAIO: 30, ALCANCE: 8, ISOLAMENTO: 1, PECAS: 4, LINGAS: 3, COLETA: 5, TEXTO: 7 };
function ba(ka) {
var la = [], ma = {};
function na(pa, qa) { la.push(String(pa), String(qa)); }
function oa(pa) { return (Math.round(pa * 10000) / 10000).toFixed(4); }
(ka || []).forEach(function (pa) { ma[pa.camada || "0"] = 1; });
na(0, "SECTION"); na(2, "HEADER"); na(9, "$ACADVER"); na(1, "AC1009"); na(9, "$INSUNITS"); na(70, 6); na(0, "ENDSEC");
na(0, "SECTION"); na(2, "TABLES"); na(0, "TABLE"); na(2, "LAYER"); na(70, Object.keys(ma).length);
Object.keys(ma).forEach(function (pa) { na(0, "LAYER"); na(2, pa); na(70, 0); na(62, aa[pa] || 7); na(6, "CONTINUOUS"); });
na(0, "ENDTAB"); na(0, "ENDSEC");
na(0, "SECTION"); na(2, "ENTITIES");
(ka || []).forEach(function (pa) {
var qa = pa.camada || "0";
if (pa.tipo === "linha") { na(0, "LINE"); na(8, qa); na(10, oa(pa.a.x)); na(20, oa(pa.a.y)); na(30, "0.0"); na(11, oa(pa.b.x)); na(21, oa(pa.b.y)); na(31, "0.0"); }
else if (pa.tipo === "circulo") { na(0, "CIRCLE"); na(8, qa); na(10, oa(pa.c.x)); na(20, oa(pa.c.y)); na(30, "0.0"); na(40, oa(pa.r)); }
else if (pa.tipo === "texto") { na(0, "TEXT"); na(8, qa); na(10, oa(pa.p.x)); na(20, oa(pa.p.y)); na(30, "0.0"); na(40, oa(pa.h || 0.25)); na(1, $(pa.txt)); }
});
na(0, "ENDSEC"); na(0, "EOF");
return la.join("\r\n") + "\r\n";
}
var ca = { EQUIPAMENTO: "#b45309", PATOLAS: "#ca8a04", RAIO: "#f97316", ALCANCE: "#94a3b8", ISOLAMENTO: "#ef4444", PECAS: "#0369a1", LINGAS: "#16a34a", COLETA: "#2563eb", TEXTO: "#111827" };
function da(ka, la, ma) {
la = la || 700; ma = ma || 520;
var na = Infinity, oa = Infinity, pa = -Infinity, qa = -Infinity;
function ra(za, Aa) { if (za < na) na = za; if (za > pa) pa = za; if (Aa < oa) oa = Aa; if (Aa > qa) qa = Aa; }
(ka || []).forEach(function (za) {
if (za.tipo === "linha") { ra(za.a.x, za.a.y); ra(za.b.x, za.b.y); }
else if (za.tipo === "circulo") { ra(za.c.x - za.r, za.c.y - za.r); ra(za.c.x + za.r, za.c.y + za.r); }
else if (za.tipo === "texto") ra(za.p.x, za.p.y);
});
if (!isFinite(na)) return "";
var sa = 24, ta = Math.min((la - 2 * sa) / Math.max(pa - na, 1), (ma - 2 * sa) / Math.max(qa - oa, 1));
function ua(za) { return (sa + (za - na) * ta).toFixed(1); }
function va(za) { return (ma - sa - (za - oa) * ta).toFixed(1); }
function wa(za) { return String(za).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
var xa = '<svg xmlns="http://www.w3.org/2000/svg" width="' + la + '" height="' + ma + '" viewBox="0 0 ' + la + " " + ma + '" style="background:#fff;border:1px solid #cbd5e1">';
(ka || []).forEach(function (za) {
var Aa = ca[za.camada] || "#111", Ba = (za.camada === "RAIO" || za.camada === "ALCANCE" || za.camada === "ISOLAMENTO") ? ' stroke-dasharray="6 4"' : "";
if (za.tipo === "linha") xa += '<line x1="' + ua(za.a.x) + '" y1="' + va(za.a.y) + '" x2="' + ua(za.b.x) + '" y2="' + va(za.b.y) + '" stroke="' + Aa + '" stroke-width="1.3"' + Ba + "/>";
else if (za.tipo === "circulo") xa += '<circle cx="' + ua(za.c.x) + '" cy="' + va(za.c.y) + '" r="' + Math.max(1.5, za.r * ta).toFixed(1) + '" fill="none" stroke="' + Aa + '" stroke-width="1.3"' + Ba + "/>";
else if (za.tipo === "texto") xa += '<text x="' + ua(za.p.x) + '" y="' + va(za.p.y) + '" font-size="' + Math.max(9, Math.min(13, (za.h || 0.25) * ta * 0.9)).toFixed(1) + '" font-family="Arial" fill="' + Aa + '">' + wa(za.txt) + "</text>";
});
var ya = [1, 2, 5, 10, 20, 50].filter(function (za) { return za * ta <= la * 0.3; }).pop() || 1;
xa += '<g font-family="Arial" font-size="10" fill="#111"><line x1="' + sa + '" y1="' + (ma - 8) + '" x2="' + (sa + ya * ta).toFixed(1) + '" y2="' + (ma - 8) + '" stroke="#111" stroke-width="2"/><text x="' + (sa + ya * ta + 6).toFixed(1) + '" y="' + (ma - 5) + '">' + ya + " m</text>" +
'<text x="' + (la - 30) + '" y="20">N ↑</text></g></svg>';
return xa;
}
var ea = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
function fa(ka) {
var la = "", ma = String(ka == null ? "" : ka);
for (var na = 0; na < ma.length; na++) {
var oa = ma.charCodeAt(na);
if (oa === 39) la += "''"; else if (oa === 92) la += "\\\\"; else if (oa >= 32 && oa < 127) la += ma[na];
else { var pa = oa.toString(16).toUpperCase(); while (pa.length < 4) pa = "0" + pa; la += "\\X2\\" + pa + "\\X0\\"; }
}
return "'" + la + "'";
}
function ga(ka) { var la = String(Math.round((+ka || 0) * 100000) / 100000); return la.indexOf(".") < 0 && la.indexOf("e") < 0 ? la + "." : la; }
function ha(ka, la) {
la = la || {};
var ma = [], na = 0, oa = 0;
var pa = String(la.semente || "orcapro-icamento");
for (var qa = 0; qa < pa.length; qa++) oa = (oa * 31 + pa.charCodeAt(qa)) >>> 0;
function ra() { var Ya = ""; for (var Za = 0; Za < 22; Za++) { oa = (oa * 1103515245 + 12345) >>> 0; Ya += ea[(oa >>> 8) % (Za === 0 ? 4 : 64)]; } return "'" + Ya + "'"; }
function sa(Ya) { na++; ma.push("#" + na + "=" + Ya + ";"); return "#" + na; }
function ta(Ya, Za, _a) { return sa("IFCCARTESIANPOINT((" + ga(Ya) + "," + ga(Za) + "," + ga(_a) + "))"); }
function ua(Ya, Za, _a) { return sa("IFCDIRECTION((" + ga(Ya) + "," + ga(Za) + "," + ga(_a) + "))"); }
var va = sa("IFCPERSON($,$,'',$,$,$,$,$)"), wa = sa("IFCORGANIZATION($,'OrcaPRO',$,$,$)"), xa = sa("IFCPERSONANDORGANIZATION(" + va + "," + wa + ",$)");
var ya = sa("IFCAPPLICATION(" + wa + ",'1','OrcaPRO','OrcaPRO')"), za = sa("IFCOWNERHISTORY(" + xa + "," + ya + ",$,.ADDED.,$,$,$,0)");
var Aa = sa("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"), Ba = sa("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"), Ca = sa("IFCUNITASSIGNMENT((" + Aa + "," + Ba + "))");
var Da = ta(0, 0, 0), Ea = sa("IFCAXIS2PLACEMENT3D(" + Da + ",$,$)");
var Fa = sa("IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05," + Ea + ",$)");
var Ga = sa("IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*," + Fa + ",$,.MODEL_VIEW.,$)");
var Ha = sa("IFCPROJECT(" + ra() + "," + za + "," + fa(la.projeto || "Plano de içamento") + ",$,$,$,$,(" + Fa + ")," + Ca + ")");
var Ia = sa("IFCLOCALPLACEMENT($," + Ea + ")");
var Ja = sa("IFCSITE(" + ra() + "," + za + ",'Canteiro',$,$," + Ia + ",$,$,.ELEMENT.,$,$,$,$,$)");
sa("IFCRELAGGREGATES(" + ra() + "," + za + ",$,$," + Ha + ",(" + Ja + "))");
var Ka = {};
function La(Ya, Za, _a, $a, ab) {
if (Ka[Ya]) return Ka[Ya];
var bb = sa("IFCCOLOURRGB($," + ga(Za) + "," + ga(_a) + "," + ga($a) + ")");
var cb = sa("IFCSURFACESTYLESHADING(" + bb + "," + ga(ab || 0) + ")");
return (Ka[Ya] = sa("IFCSURFACESTYLE(" + fa(Ya) + ",.BOTH.,(" + cb + "))"));
}
function Ma(Ya, Za, _a, $a, ab, bb, cb, db, eb, fb) {
var gb = Math.sqrt($a * $a + ab * ab + bb * bb) || 1; $a /= gb; ab /= gb; bb /= gb;
var hb = Math.abs(bb) < 0.9 ? [-ab, $a, 0] : [1, 0, 0], ib = Math.sqrt(hb[0] * hb[0] + hb[1] * hb[1] + hb[2] * hb[2]);
var jb = sa("IFCAXIS2PLACEMENT3D(" + ta(Ya, Za, _a) + "," + ua($a, ab, bb) + "," + ua(hb[0] / ib, hb[1] / ib, hb[2] / ib) + ")");
var kb = sa("IFCRECTANGLEPROFILEDEF(.AREA.,$," + sa("IFCAXIS2PLACEMENT2D(" + sa("IFCCARTESIANPOINT((0.,0.))") + ",$)") + "," + ga(db) + "," + ga(eb) + ")");
var lb = sa("IFCEXTRUDEDAREASOLID(" + kb + "," + jb + "," + ua(0, 0, 1) + "," + ga(cb) + ")");
if (fb) sa("IFCSTYLEDITEM(" + lb + ",(" + fb + "),$)");
return lb;
}
function Na(Ya, Za, _a, $a, ab, bb, cb, db) {
var eb = sa("IFCAXIS2PLACEMENT3D(" + ta(Ya, Za, _a) + "," + ua(0, 0, 1) + "," + ua(Math.cos($a), Math.sin($a), 0) + ")");
var fb = sa("IFCRECTANGLEPROFILEDEF(.AREA.,$," + sa("IFCAXIS2PLACEMENT2D(" + sa("IFCCARTESIANPOINT((0.,0.))") + ",$)") + "," + ga(ab) + "," + ga(bb) + ")");
var gb = sa("IFCEXTRUDEDAREASOLID(" + fb + "," + eb + "," + ua(0, 0, 1) + "," + ga(cb) + ")");
if (db) sa("IFCSTYLEDITEM(" + gb + ",(" + db + "),$)");
return gb;
}
function Oa(Ya, Za, _a, $a, ab, bb) {
var cb = sa("IFCAXIS2PLACEMENT3D(" + ta(Ya, Za, _a) + ",$,$)");
var db = sa("IFCCIRCLEHOLLOWPROFILEDEF(.AREA.,$," + sa("IFCAXIS2PLACEMENT2D(" + sa("IFCCARTESIANPOINT((0.,0.))") + ",$)") + "," + ga($a) + "," + ga(Math.min(ab, $a * 0.5)) + ")");
var eb = sa("IFCEXTRUDEDAREASOLID(" + db + "," + cb + "," + ua(0, 0, 1) + ",0.02)");
if (bb) sa("IFCSTYLEDITEM(" + eb + ",(" + bb + "),$)");
return eb;
}
function Pa(Ya, Za, _a, $a) {
var ab = sa("IFCSHAPEREPRESENTATION(" + Ga + ",'Body','SweptSolid',(" + Za.join(",") + "))");
var bb = sa("IFCPRODUCTDEFINITIONSHAPE($,$,(" + ab + "))");
var cb = sa("IFCLOCALPLACEMENT(" + Ia + "," + Ea + ")");
var db = sa("IFCBUILDINGELEMENTPROXY(" + ra() + "," + za + "," + fa(Ya) + ",$," + fa($a || "OrcaPRO_Icamento") + "," + cb + "," + bb + ",$,.NOTDEFINED.)");
var eb = Object.keys(_a || {}).map(function (gb) {
var hb = _a[gb];
var ib = typeof hb === "number" ? "IFCREAL(" + ga(hb) + ")" : "IFCLABEL(" + fa(hb) + ")";
return sa("IFCPROPERTYSINGLEVALUE(" + fa(gb) + ",$," + ib + ",$)");
});
if (eb.length) { var fb = sa("IFCPROPERTYSET(" + ra() + "," + za + ",'OrcaPRO_Icamento',$,(" + eb.join(",") + "))"); sa("IFCRELDEFINESBYPROPERTIES(" + ra() + "," + za + ",$,$,(" + db + ")," + fb + ")"); }
return db;
}
var Qa = La("Equipamento de içamento", 0.96, 0.62, 0.04), Ra = La("Cabine", 0.11, 0.3, 0.85), Sa = La("Patola", 0.79, 0.54, 0.02),
Ta = La("Área isolada", 0.94, 0.27, 0.27, 0.3), Ua = La("Raio de trabalho", 0.98, 0.45, 0.09, 0.2), Va = La("Linga", 0.09, 0.64, 0.29);
var Wa = [];
(ka || []).forEach(function (Ya, Za) {
var _a = Ya.aval, $a = Ya.eq || {}, ab = Ya.pos; if (!_a || !ab) return;
var bb = +ab.z || 0, cb = Ya.rumo != null ? Ya.rumo : X(ab, _a.geo && _a.geo.cg), db = cb * Math.PI / 180;
var eb = T($a, ab, cb), fb = [];
var gb = eb.ehMunck ? -eb.comp / 2 + 2.7 : 0;
fb.push(Na(ab.x + Math.cos(db) * gb, ab.y + Math.sin(db) * gb, bb + 0.5, db, eb.comp, eb.larg, 1.0, Qa));
var hb = eb.ehMunck ? 1.75 : eb.comp / 2 - 1.2;
fb.push(Na(ab.x + Math.cos(db) * hb, ab.y + Math.sin(db) * hb, bb + 1.5, db, 2.1, eb.larg, 1.4, Ra));
eb.sapatas.forEach(function (sb) { fb.push(Na(sb.x, sb.y, bb, db, 0.7, 0.7, 0.1, Sa)); });
if (_a.lingas && _a.lingas.gancho) {
var ib = _a.lingas.gancho, jb = { x: ab.x, y: ab.y, z: bb + (_a.premissas ? _a.premissas.alturaPeLanca_m : 2.5) };
var kb = { x: ib.x, y: ib.y, z: ib.z + (eb.ehMunck ? 1.2 : (_a.premissas ? _a.premissas.pontaGancho_m : 3)) };
var lb = !eb.ehMunck && _a.cap && _a.cap.ok ? +_a.cap.lanca : 0, mb = Math.sqrt((ib.x - jb.x) * (ib.x - jb.x) + (ib.y - jb.y) * (ib.y - jb.y));
if (lb > mb + 0.05) kb.z = Math.max(jb.z + Math.sqrt(lb * lb - mb * mb), ib.z + 0.6);
var nb = kb.x - jb.x, ob = kb.y - jb.y, pb = kb.z - jb.z, qb = Math.sqrt(nb * nb + ob * ob + pb * pb);
fb.push(Ma(jb.x, jb.y, jb.z, nb, ob, pb, qb, 0.45, 0.45, Qa));
(_a.pontos || []).forEach(function (sb) {
var tb = sb.x - ib.x, ub = sb.y - ib.y, vb = sb.z - ib.z, wb = Math.sqrt(tb * tb + ub * ub + vb * vb);
if (wb > 0.01) fb.push(Ma(ib.x, ib.y, ib.z, tb, ub, vb, wb, 0.04, 0.04, Va));
});
}
var rb = (Za + 1) + " — " + (Ya.nome || "Içamento");
Wa.push(Pa("Equipamento " + rb + " — " + I($a), fb, {
Equipamento: I($a), Raio_m: o(_a.raio || 0, 3), AlturaGancho_m: o(_a.alturaGancho || 0, 3), Carga_kg: o(_a.carga && _a.carga.total_kg || 0, 1),
Capacidade_kg: o(_a.cap && _a.cap.cap_kg || 0, 1), Utilizacao_pct: o((_a.util || 0) * 100, 2), Situacao: _a.status || "", Tabela: ($a.tabela && $a.tabela.condicao) || ""
}, "Equipamento de içamento"));
if (_a.isolamento > 0) Wa.push(Pa("Área isolada " + rb, [Oa(ab.x, ab.y, bb, _a.isolamento, 0.25, Ta)], { Raio_m: o(_a.isolamento, 3) }, "Área isolada"));
if (_a.raio > 0) Wa.push(Pa("Raio de trabalho " + rb, [Oa(ab.x, ab.y, bb + 0.01, _a.raio, 0.12, Ua)], { Raio_m: o(_a.raio, 3) }, "Raio de trabalho"));
});
if (Wa.length) sa("IFCRELCONTAINEDINSPATIALSTRUCTURE(" + ra() + "," + za + ",$,$,(" + Wa.join(",") + ")," + Ja + ")");
var Xa = la.data || "2026-01-01T00:00:00";
return "ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');\nFILE_NAME(" + fa(la.arquivo || "plano-icamento.ifc") + ",'" + Xa + "',(''),(''),'OrcaPRO','OrcaPRO','');\nFILE_SCHEMA(('IFC4'));\nENDSEC;\nDATA;\n" +
ma.join("\n") + "\nENDSEC;\nEND-ISO-10303-21;\n";
}
function ia(ka) {
function la(oa) { var pa = oa == null ? "" : String(oa); return /[;"\n]/.test(pa) ? '"' + pa.replace(/"/g, '""') + '"' : pa; }
function ma(oa, pa) { return oa == null || !isFinite(oa) ? "" : (Math.round(oa * Math.pow(10, pa)) / Math.pow(10, pa)).toFixed(pa).replace(".", ","); }
var na = ["Içamento;Peça;Tipo;Peso (kg);Peso (kN);Origem do peso;Equipamento;Raio (m);Capacidade (kg);Carga total (kg);Utilização (%);Situação"];
(ka || []).forEach(function (oa) {
na.push([la(oa.icamento), la(oa.peca), la(oa.tipo), ma(oa.kg, 1), ma(oa.kN, 3), la(oa.origem), la(oa.equipamento), ma(oa.raio, 2), ma(oa.cap, 0), ma(oa.total, 0), ma(oa.util, 1), la(oa.situacao)].join(";"));
});
return "﻿" + na.join("\r\n") + "\r\n";
}
var ja = {
G: b, CRITICO_UTIL: c, CRITICO_KG: d, ANG_MAX_VERT: e, PREMISSAS: f, FS: g, MODO_AMARRACAO: h,
S2_TAB: i, FR: j, S3_TAB: k, S3_ROTULO: l, V0_FAIXAS_CAPITAIS: m, DOCUMENTOS: L, CONFERENCIAS: M,
prem: r, cercar: s, capGuindaste: t, capMunck: u, capacidade: v, porte: w,
carga: x, geometria: y, pontosIcamento: z, lingas: A, conferirAcessorio: B,
classeVento: C, S2: D, S3: E, vento: F, tempo: G, avaliar: H, melhores: K,
liberacao: R, passoAPasso: S, nomeEq: I, pontoOlho: W, viasAfetadas: O, classeVia: N, acesso: P, tandem: Q,
layoutEquip: T, dentroPoligono: U, sapatasProibidas: V, rumoPadrao: X, coletaPadrao: Y, modoSugerido: Z, croqui: _, dxf: ba, svgCroqui: da, ifc: ha, ifcTxt: fa, csvCargas: ia
};
a.IcarPlano = ja;
if (typeof module !== "undefined" && module.exports) module.exports = ja;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
