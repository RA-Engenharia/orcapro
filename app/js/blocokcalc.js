/*RA:a132ac7a79b37b22dd2f8e1acc84d1ba:c2b6aa7ed403ff1d4d316bd4a716e7db*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(require("./blocokexec.js"), (function () { try { return require("./acovento.js"); } catch (c) { return null; } })());
else a.BlocokCalc = b(a.BlocokExec, a.AcoVento || null);
})(typeof self !== "undefined" ? self : this, function (a, b) {
"use strict";
var c = typeof self !== "undefined" ? self : this;
function d() { return a || (c && c.BlocokExec) || null; }
function e() { return b || (c && c.AcoVento) || null; }
var f = (typeof module !== "undefined" && module.exports) ? (function () { try { return require("./blocokensaio.js"); } catch (T) { return null; } })() : null;
function g() { return f || (c && c.BlocokEnsaio) || null; }
function h(T, U) { var V = +T; return isFinite(V) ? V : (U == null ? 0 : U); }
function i(T) { return Math.round((+T || 0) * 100) / 100; }
function j(T) { return Math.round((+T || 0) * 1000) / 1000; }
function k(T) { return Math.round((+T || 0) * 10000) / 10000; }
function l(T, U) { return (+T || 0).toFixed(U == null ? 2 : U).replace(".", ","); }
function m(T) { return JSON.parse(JSON.stringify(T)); }
var n = {
nbr6118: "ABNT NBR 6118:2014", nbr6120: "ABNT NBR 6120:2019", nbr6123: "ABNT NBR 6123:1988", nbr8681: "ABNT NBR 8681:2003",
nbr15575: "ABNT NBR 15575-4:2025", sinat019: "Diretriz SiNAT nº 019 (maio/2026)", nbr16868: "ABNT NBR 16868-1:2020"
};
var o = {
nbr6118: "Projeto de estruturas de concreto — Procedimento",
nbr6120: "Ações para o cálculo de estruturas de edificações",
nbr6123: "Forças devidas ao vento em edificações",
nbr8681: "Ações e segurança nas estruturas — Procedimento",
nbr15575: "Edificações habitacionais — Desempenho — Parte 4: Sistemas de vedações verticais internas e externas — SVVIE",
sinat019: "Sistemas de paredes sem função estrutural compostas de blocos pré-fabricados de EPS e argamassa ou concreto",
nbr16868: "Alvenaria estrutural — Parte 1: Projeto (usada por analogia)"
};
var p = {};
Object.keys(n).forEach(function (T) { p[T] = n[T] + " — " + o[T]; });
function q(T) { var U = m(p); if (T && T.norma) U.nbr6123 = T.fonte; return U; }
var r = {
nbr6118: { usada: "2014", vigente: "2026" }, nbr6120: { usada: "2019", vigente: "2019" }, nbr6123: { usada: "1988", vigente: "2023" },
nbr8681: { usada: "2003", vigente: "2025" },
nbr15575: { usada: "2013", vigente: "2025", citada: "2025" }, nbr16868: { usada: "2020", vigente: "2020" }
};
function s(T) { return String(T == null ? "" : T).replace(/\s*\(([^()]*\([^()]*\))?[^()]*conferir[^()]*\)/gi, "").replace(/\s*—\s*conferir\b/gi, "").replace(/\bconferir\b/gi, "verificar"); }
var t = {
residencial: { q: 1.5, ref: "NBR 6120:2019, Tabela 10 — dormitórios, sala, copa, cozinha, sanitários" },
servico: { q: 2.0, ref: "NBR 6120:2019, Tabela 10 — despensa, área de serviço e lavanderia" },
forro: { q: 0.1, ref: "NBR 6120:2019, Tabela 10 — forro acessível apenas para manutenção" },
lajeCobertura: { q: 1.0, ref: "NBR 6120:2019, Tabela 10 — coberturas de concreto com acesso apenas para manutenção" },
telhado: { q: 0.25, ref: "NBR 6120:2019, 6.4 — mínimo para telhados (0,25 a 0,50 kN/m² conforme a área de influência)" }
};
var u = { concretoArmado: 25, argamassa: 21 };
var v = { gg: 1.4, gq: 1.4, gw: 1.4, psi0Q: 0.5, psi0W: 0.6, ggFav: 1.0, ref: n.nbr8681 };
var w = { I: 25, II: 30, III: 40, IV: 50 };
function x() {
return {
fck: 25, fyk: 500, fywk: 600, Es: 210000, caa: "II",
estribo: 5.0, barraViga: 8, barraPilar: 10, dmaxAgregado: 9.5,
vento: { v0: null, categoria: "IV", grupoS3: 20233, s1: { tipo: "plano" }, q: null },
painel: { MRdX: null, MRdY: null, EI: null, fonte: "" },
analogia: { ftkParalelo: 0.20, ftkPerpendicular: 0.10, gamaM: 2.0, Eface: null, fonte: "ABNT NBR 16868-1:2020, por analogia (pesquisa RA, 14/10/2026)" },
fckFace: 12,
laje: { tipo: "nenhuma", g: 0, q: 0, vao: 0, uso: "residencial" },
cobertura: { g: 0.5, q: t.telhado.q, vao: 0 },
solo: { tensaoAdm: null, descricao: "" },
diafragma: null
};
}
function y(T, U) {
if (!U || typeof U !== "object") return T;
Object.keys(U).forEach(function (V) {
var W = U[V];
if (W && typeof W === "object" && !Array.isArray(W) && T[V] && typeof T[V] === "object" && !Array.isArray(T[V])) y(T[V], W);
else if (W !== undefined) T[V] = W;
});
return T;
}
function z(T, U) {
var V = T / 1.4, W = 0.3 * Math.pow(T, 2 / 3);
return { fck: T, fcd: V, fyd: U / 1.15, fctm: W, fctkInf: 0.7 * W, fctkSup: 1.3 * W, fctd: 0.7 * W / 1.4,
Eci: 5600 * Math.sqrt(T), Ecs: Math.min(1, 0.8 + 0.2 * T / 80) * 5600 * Math.sqrt(T) };
}
function A(T, U, V, W, X, Y) {
var Z = z(X, Y), _ = U * 1000, $ = W * 1000, aa = V * 1000, ba = Math.abs(T) * 1e6;
var ca = 0.85 * Z.fcd * _ * 0.8 * 0.45 * $ * ($ - 0.4 * 0.45 * $);
var da = _ * aa * aa / 6, ea = 0.8 * da * Z.fctkSup;
function fa(la) { var ma = 1.25 * $ * (1 - Math.sqrt(Math.max(0, 1 - la / (0.425 * Z.fcd * _ * $ * $)))); return { x: ma, As: la / (Z.fyd * ($ - 0.4 * ma)) }; }
var ga = ba <= ca + 1e-6;
var ha = ga ? fa(ba) : { x: 0.45 * $, As: NaN };
var ia = fa(Math.min(ea, ca)).As, ja = 0.0015 * _ * aa;
var ka = Math.max(ia, ja);
return { ok: ga, Md: j(T), xd: j(ha.x / $), As: ga ? j(Math.max(ha.As, ka) / 100) : null, AsCalc: ga ? j(ha.As / 100) : null, AsMin: j(ka / 100),
MdLim: j(ca / 1e6), MdMin: j(ea / 1e6),
ref: "NBR 6118 17.2.2 (diagrama retangular 0,8x · 0,85fcd, x/d ≤ 0,45) e 17.3.5.2.1 (As,mín: Md,mín = 0,8 W0 fctk,sup, ρ ≥ 0,15 %)" };
}
function B(T, U, V, W, X, Y) {
var Z = z(W, 500), _ = U * 1000, $ = V * 1000, aa = Math.abs(T) * 1000;
var ba = 0.27 * (1 - W / 250) * Z.fcd * _ * $;
var ca = 0.6 * Z.fctd * _ * $;
var da = Math.min(X / 1.15, 435);
var ea = Math.max(0, (aa - ca) / (0.9 * $ * da));
var fa = 0.2 * Z.fctm / X * _;
var ga = 2 * Math.PI * Math.pow(Y || 5, 2) / 4;
var ha = aa <= 0.67 * ba ? Math.min(0.6 * $, 300) : Math.min(0.3 * $, 200);
var ia = Math.min(ha, ga / Math.max(ea, fa));
return { ok: aa <= ba, Vd: j(T), VRd2: j(ba / 1000), Vc: j(ca / 1000), aswS: j(Math.max(ea, fa) * 1000 / 100), s: j(Math.floor(ia / 10) * 10 / 1000), phi: Y || 5,
ref: "NBR 6118 17.4.2.2 (modelo I: VRd2 = 0,27 αv2 fcd bw d; Vc0 = 0,6 fctd bw d; ρsw,mín = 0,2 fctm/fywk)" };
}
function C(T, U, V, W, X, Y, Z, _) {
var $ = z(Z, 500), aa = V * 1000, ba = W * 1000, ca = X * 1000, da = Y * 100, ea = U * 1000;
var fa = aa * Math.pow(ba, 3) / 12, ga = 1.5 * $.fctm * fa / (ba / 2);
var ha = 210000 / $.Ecs;
var ia = (-ha * da + Math.sqrt(Math.pow(ha * da, 2) + 2 * aa * ha * da * ca)) / aa;
var ja = aa * Math.pow(ia, 3) / 3 + ha * da * Math.pow(ca - ia, 2);
var ka = T * U * U / 8 * 1e6;
var la = ka > 0 ? Math.min(1, Math.pow(ga / ka, 3)) : 1;
var ma = Math.min(fa, la * fa + (1 - la) * ja);
var na = 5 * (T) * Math.pow(ea, 4) / (384 * $.Ecs * ma);
var oa = 1.32;
var pa = na * (1 + oa), qa = _ || { div: 250 }, ra = Math.min(ea / (qa.div || 250), qa.mm ? qa.mm : Infinity);
return { ok: pa <= ra, imediata: i(na), total: i(pa), limite: i(ra), Ieq: j(ma / fa),
ref: "NBR 6118 17.3.2.1 (Branson; αf = Δξ/(1+50ρ'), Δξ = 1,32) e Tabela 13.3 (" + (qa.ref || "ℓ/250") + ")" };
}
function D(T, U, V, W, X, Y, Z) {
var _ = z(Y, Z), $ = V * 1000, aa = W * 1000, ba = X * 1000, ca = T * 1000, da = Math.abs(U) * 1e6, ea = 210000;
function fa(na) {
var oa = na / 2, pa = na / 2;
function qa(wa) {
var xa = Math.min(0.8 * wa, aa), ya = 0.85 * _.fcd * $ * xa, za, Aa;
if (wa <= aa) { za = 0.0035 * (wa - ba) / wa; Aa = 0.0035 * (wa - (aa - ba)) / wa; }
else { var Ba = wa - 3 * aa / 7; za = 0.002 * (wa - ba) / Ba; Aa = 0.002 * (wa - (aa - ba)) / Ba; }
var Ca = Math.max(-_.fyd, Math.min(_.fyd, ea * za)), Da = Math.max(-_.fyd, Math.min(_.fyd, ea * Aa));
return { N: ya + oa * Ca + pa * Da, M: ya * (aa / 2 - xa / 2) + (oa * Ca - pa * Da) * (aa / 2 - ba) };
}
var ra = 1e-3 * aa, sa = 20 * aa, ta;
if (qa(sa).N < ca) return -1;
for (var ua = 0; ua < 80; ua++) { var va = (ra + sa) / 2; ta = qa(va); if (ta.N < ca) ra = va; else sa = va; }
return qa((ra + sa) / 2).M;
}
var ga = $ * aa, ha = 0.04 * ga, ia = 0, ja = ha;
if (fa(ha) < da) return { ok: false, As: null, motivo: "Seção insuficiente mesmo com 4 % de armadura." };
for (var ka = 0; ka < 60; ka++) { var la = (ia + ja) / 2; if (fa(la) >= da) ja = la; else ia = la; }
var ma = Math.max(0.15 * ca / _.fyd, 0.004 * ga);
return { ok: true, AsCalc: j(ja / 100), AsMin: j(ma / 100), As: j(Math.max(ja, ma) / 100),
ref: "NBR 6118 17.2 (flexo-compressão, diagrama retangular) e 17.3.5.3.1 (As,mín = 0,15 Nd/fyd ≥ 0,4 % Ac)" };
}
function E(T, U, V, W) {
W = W == null ? 0.2 : W;
var X = 0, Y = 0, Z = 0, _ = Math.PI;
for (var $ = 1; $ <= 99; $ += 2) for (var aa = 1; aa <= 99; aa += 2) {
var ba = ((($ - 1) / 2 + (aa - 1) / 2) % 2 === 0) ? 1 : -1;
var ca = ($ / T) * ($ / T), da = (aa / U) * (aa / U), ea = $ * aa * (ca + da) * (ca + da);
X += ba / ea; Y += ba * (ca + W * da) / ea; Z += ba * (da + W * ca) / ea;
}
var fa = 16 * V / Math.pow(_, 4) * Y, ga = 16 * V / Math.pow(_, 4) * Z;
var ha = 16 * V / Math.pow(_, 6) * X;
return { a: T, b: U, q: V, Mx: fa, My: ga, wSobreD: ha, ref: "Placa simplesmente apoiada, solução de Navier (Timoshenko & Woinowsky-Krieger, Theory of Plates and Shells, cap. 5), ν = " + W };
}
function F(T, U, V, W) {
var X = T.edificacao || {}, Y = U.vento;
var Z = { ok: false, qVed: null, porFace: {}, interna: null, fonte: "" };
if (Y.q != null && isFinite(+Y.q)) {
Z.ok = true; Z.qVed = +Y.q; Z.fonte = "q informado pelo usuário";
Z.porFace = { frente: 1.0 * Y.q, fundo: 1.0 * Y.q, esquerda: 1.0 * Y.q, direita: 1.0 * Y.q }; Z.interna = 0.5 * Y.q; Z.externa = 1.0 * Y.q;
V.push({ passo: "Vento — pressão de projeto informada", formula: "p = q · Δcp, Δcp = 1,0 (externa) e 0,5 (interna)", resultado: l(Y.q) + " kN/m²", referencia: "informado" });
W.push("Pressão de vento informada à mão — confira com a NBR 6123.");
return Z;
}
if (!e()) { W.push("Motor de vento indisponível: informe q (kN/m²)."); return Z; }
var _ = h(X.comprimento, 10), $ = h(X.largura, 8), aa = h(X.altura, 3), ba = h(X.inclinacaoGraus, 17);
var ca = {
local: { v0: Y.v0, lat: X.lat, lon: X.lon, descricao: X.local || "" }, s1: Y.s1 || { tipo: "plano" }, categoria: Y.categoria || "IV", grupoS3: Y.grupoS3 || 20233,
geometria: { a: Math.max(_, $), b: Math.min(_, $), h: aa, hCumeeira: aa + Math.min(_, $) / 2 * Math.tan(ba * Math.PI / 180), inclinacaoGraus: ba, cobertura: "duas-aguas" },
faces: { frente: { vedacao: "misto" }, fundo: { vedacao: "misto" }, esquerda: { vedacao: "misto" }, direita: { vedacao: "misto" } }
};
var da = Y.aberturaDominante === true, ea = Y.aberturaDominante === true || Y.aberturaDominante === false;
if (!da) ca.semAberturasDominantes = true;
var fa;
try { fa = e().calcular(ca, { isopletas: (typeof self !== "undefined" && self.AcoIsopletas) || null, todasDirecoes: true }); } catch (na) { fa = { ok: false, erros: [String(na && na.message || na)] }; }
if (!fa || !fa.ok) { W.push("Vento não calculado: " + ((fa && fa.erros && fa.erros.join("; ")) || "falta V0 ou a localização da obra") + "."); return Z; }
(fa.avisos || []).forEach(function (na) { if (!/beiral|Tabela 5|Tabela 6|cobertura|telhado|galp|sem aberturas dominantes/i.test(String(na))) W.push("Vento: " + s(na)); });
var ga = "cobertura impermeável, as quatro faces igualmente permeáveis, portas e janelas comuns, nenhuma com área igual ou maior que a soma das demais aberturas (incluídas as da cobertura quando o forro é permeável ou não existe), mantidas fechadas e resistentes ao vento de projeto num temporal";
if (da) {
W.push("Vento: considerada abertura dominante (porta de enrolar ou vão grande aberto em temporal, NBR 6123:2023 6.3.2.1-c), coeficiente de pressão interna cpi até +0,8.");
V.push({ passo: "Vento — pressão interna (hipótese)", formula: "abertura dominante em cada face, uma de cada vez (NBR 6123:2023 6.3.2.1-c)", resultado: "cpi até +0,8", referencia: "NBR 6123:2023, 6.3.2.1-c" });
} else {
V.push({ passo: "Vento — pressão interna (hipótese)", formula: "faces igualmente permeáveis, sem abertura dominante (NBR 6123:2023 6.3.2.1-b): " + ga, resultado: "cpi −0,3 ou 0 (o mais desfavorável)" + (ea ? "" : " — hipótese a confirmar"), referencia: "NBR 6123:2023, 6.3.1 e 6.3.2.1-b" });
if (!ea) W.push("Vento: adotada casa sem abertura dominante (cpi −0,3 ou 0). Confirme na obra: " + ga + ". Com porta de enrolar ou vão grande, marque \"abertura dominante\" — a pressão nas paredes sobe.");
}
Z.aberturaDominante = da; Z.hipoteseConfirmada = ea; Z.condicoesHipotese = da ? "" : ga;
var ha = fa.qVedacao != null ? fa.qVedacao : fa.q;
var ia = { frente: 0, fundo: 0, esquerda: 0, direita: 0 }, ja = [];
(fa.casos || []).forEach(function (na) {
ja.push(h(na.cpi));
var oa = (na.pressao && na.pressao.paredes) || {};
Object.keys(oa).forEach(function (pa) { (oa[pa] || []).forEach(function (qa) { var ra = Math.abs(h(qa.coef)); if (ra > ia[pa]) ia[pa] = ra; }); });
});
var ka = (fa.zonas && fa.zonas.locais && fa.zonas.locais.paredes) || {}, la = 0;
Object.keys(ia).forEach(function (na) {
var oa = 0; (ka[na] || []).forEach(function (pa) { oa = Math.max(oa, Math.abs(h(pa.pVedacao != null ? pa.pVedacao : pa.p))); });
Z.porFace[na] = j(Math.max(ha * ia[na], oa)); la = Math.max(la, oa);
});
var ma = ja.length ? Math.max.apply(null, ja) - Math.min.apply(null, ja) : 0.5;
Z.interna = j(ha * Math.max(ma, 0.3));
Z.externa = Math.max.apply(null, Object.keys(Z.porFace).map(function (na) { return Z.porFace[na]; }));
Z.ok = true; Z.qVed = j(ha); Z.v0 = fa.v0; Z.vk = fa.vk; Z.coef = ia; Z.dcpi = j(ma); Z.bordaLocal = j(la);
Z.edicaoS3 = fa.s3Info ? fa.s3Info.edicao : "1988"; Z.grupoS3 = fa.s3Info ? fa.s3Info.grupo : null; Z.s3 = fa.s3; Z.s3Vedacao = fa.s3Vedacao;
Z.norma = (Z.edicaoS3 === "2023" ? "ABNT NBR 6123:2023 (S3 e pressão interna) e " : "ABNT NBR 6123:2023 (pressão interna) e ") + n.nbr6123;
Z.fonte = Z.norma + " — " + o.nbr6123;
(fa.memoria || []).slice(0, 12).forEach(function (na) { V.push({ passo: "Vento — " + na.passo, formula: na.formula, valores: na.valores, resultado: na.resultadoTexto || (na.resultado + " " + (na.unidade || "")), referencia: s(na.referencia + " (" + (na.edicao || "") + ")").replace(/\s*\(\s*\)$/, "") }); });
V.push({ passo: "Vento — pressão característica na vedação", formula: "p = máx[q(vedação) · máx|cpe − cpi| da face, nas 4 direções; faixas de borda com o cpe médio (6.1.2)]; faces permeáveis (6.2.5)", valores: "q = " + l(ha, 3) + " kN/m²",
resultado: "fachadas (pior face) " + l(Z.externa, 3) + " kN/m²; paredes internas q·Δcpi = " + l(Z.interna, 3) + " kN/m²", referencia: Z.norma });
return Z;
}
function G(T, U, V, W, X, Y, Z) {
var _ = null;
for (var $ = 0; $ < X.length; $++) {
var aa = X[$], ba = O(T, aa, Y), ca = Math.max(20, aa, 1.2 * (Z || 9.5));
var da = 2 * V + 2 * W + ba * aa + (ba - 1) * ca;
_ = { n: ba, phi: aa, cabe: da <= U * 1000 + 1e-6, largura: i(da) };
if (_.cabe) return _;
}
return _;
}
function H(T) { var U = Math.PI * T.phi * T.phi / 400; return T.n + " φ" + String(T.phi).replace(".", ",") + " (" + l(T.n * U, 2) + " cm²)"; }
function I(T, U, V, W, X, Y, Z) {
Z = Z || {};
var _ = d().espCm(T.espessura), $ = d().CATALOGO[_];
var aa = !!T.apoiaLaje, ba = !!T.apoiaCobertura, ca = aa || ba;
var da = $.concreto, ea = da >= 0.10 - 1e-9;
var fa = m(T.cfg || {});
var ga = ca && da >= 0.14 - 1e-9;
if (ga) { fa.pilarete = fa.pilarete || {}; if (!(fa.pilarete.largura >= 0.24)) fa.pilarete.largura = Math.max(0.25, Math.ceil(0.036 / da * 100) / 100); }
var ha = d().paginar(T, fa);
var ia = { id: ha.id, nome: T.nome || "", espessura: _, pag: ha, erros: [], avisos: [], verif: [] };
if (!ha.ok) { ia.erros.push("Parede sem dimensão."); return ia; }
var ja = ha.alturaUtil, ka = ha.comprimento;
var la = T.face === "interna" || (!T.externa && T.face !== "maior" && !/frente|fundo|esquerda|direita/.test(String(T.face || "")));
var ma = h(la ? W.interna : W.externa, 0);
var na = v.gw * ma;
ia.vento = { face: la ? "interna" : "fachada (pior face)", pk: j(ma), pd: j(na) };
var oa = V.laje, pa = V.cobertura, qa = 0, ra = 0, sa = oa.tipo !== "nenhuma";
if (aa && sa) {
qa += Math.max(h(oa.g) * h(oa.vao) / 2, h(Z.gLajeM)); ra += Math.max(h(oa.q) * h(oa.vao) / 2, h(Z.qLajeM));
if (pa.sobreLaje !== false && h(pa.vao) > 0) { qa += Math.max(h(pa.g) * h(pa.vao) / 2, h(Z.gCobM)); ra += Math.max(h(pa.q) * h(pa.vao) / 2, h(Z.qCobM)); }
} else if (ba) { qa += Math.max(h(pa.g) * h(pa.vao) / 2, h(Z.gCobM)); ra += Math.max(h(pa.q) * h(pa.vao) / 2, h(Z.qCobM)); }
if (T.cargaTopo) { qa += h(T.cargaTopo.g); ra += h(T.cargaTopo.q); }
ia.topo = { g: j(qa), q: j(ra) };
if (ca && !ga) {
ia.erros.push("A parede " + ha.id + " (Blocok " + _ + " cm) recebe " + (aa ? "laje" : "cobertura") + ", mas o pilar embutido tem " + Math.round(da * 100) + " cm — abaixo do mínimo de 14 cm da NBR 6118 (13.2.3). Saídas: usar Blocok 20 cm (pilar de 15 cm) nas paredes de apoio, pilar convencional de concreto, ou apoiar a laje/cobertura em outra estrutura.");
}
if (!ea) {
var ta = "Blocok " + _ + " cm (concreto embutido de " + Math.round(da * 100) + " cm, abaixo do mínimo absoluto de 10 cm da NBR 6118 13.2.2)";
if (ha.reforcos.vergas.length) ia.erros.push("Parede " + ha.id + ": " + ta + " não comporta verga armada — use Blocok 15 ou 20 nas paredes com porta/janela.");
if (ha.reforcos.pilaretes.length) ia.erros.push("Parede " + ha.id + ": " + ta + " não comporta pilarete armado (" + ha.reforcos.pilaretes.map(function (Fb) { return Fb.id + " — " + Fb.motivo; }).join("; ") + "). A divisória fina tem de terminar em paredes nas duas pontas e ter até 4,0 m.");
if (ha.reforcos.cintas.length) ia.erros.push("Parede " + ha.id + ": " + ta + " não comporta cinta armada — use o topo encunhado sob a laje (divisória) ou peça de 15/20 cm.");
}
(ha.validacao.problemas || []).forEach(function (Fb) {
if (Fb.tipo === "transpasse") ia.erros.push("Parede " + ha.id + ", fiada " + Fb.fiada + ": junta com transpasse de " + l(Fb.defasagem * 100, 1) + " cm (mínimo " + l(Fb.minimo * 100, 1) + " cm, SiNAT 019) — ajustar a paginação.");
else if (Fb.tipo === "espacamento-estrutura") ia.erros.push("Parede " + ha.id + ": trecho de " + l(Fb.vao) + " m sem elemento estrutural (máximo 4,0 m, SiNAT 019).");
});
ha.avisos.forEach(function (Fb) { if (ia.avisos.indexOf(Fb) < 0) ia.avisos.push(Fb); });
var ua = ea ? ha.reforcos.pilaretes.map(function (Fb) { return { c: Fb.x + Fb.w / 2, w: Fb.w }; }) : [];
if (ha.ini.tipo !== "livre") ua.push({ c: 0, w: 0 });
if (ha.fim.tipo !== "livre") ua.push({ c: ka, w: 0 });
ua.sort(function (Fb, Gb) { return Fb.c - Gb.c; });
var va = (ha.reforcos.cintas[0] && ha.reforcos.cintas[0].h) || 0;
var wa = Math.max(0.3, ja - va);
var xa = { vaoHorizontal: 0, vaoVertical: j(wa), MSdX: 0, MSdY: 0 };
var ya = [];
for (var za = 0; za < ua.length - 1; za++) ya.push({ x0: ua[za].c + ua[za].w / 2, x1: ua[za + 1].c - ua[za + 1].w / 2 });
if (!ya.length) ya.push({ x0: 0, x1: ka, umaDirecao: true });
ya.forEach(function (Fb) { Fb.bV = ha.perfilUtil ? Math.max(0.3, K(ha, Fb.x0, Fb.x1) - va) : wa; });
var Aa = 0; ya.forEach(function (Fb) { if (Fb.x1 - Fb.x0 > 0.1 && Fb.bV > Aa) Aa = Fb.bV; });
if (!Aa) Aa = wa;
if (ha.perfilUtil) xa.vaoVertical = j(Aa);
ya.forEach(function (Fb) {
var Gb = Fb.x1 - Fb.x0; if (Gb <= 0.1) return;
var Hb = Fb.umaDirecao ? { Mx: 0, My: na * Fb.bV * Fb.bV / 8 } : E(Gb, Fb.bV, na, 0.2);
var Ib = 0; ha.vaos.forEach(function (Mb) { if (Mb.x > Fb.x0 - 1e-6 && Mb.x + Mb.w < Fb.x1 + 1e-6) Ib += Mb.w; });
var Jb = Ib > 0 ? h(V.fatorAbertura, 1.25) : 1;
var Kb = Hb.My * Jb; if (Ib > 0) { Hb = { Mx: Hb.Mx * Jb, My: Kb, wSobreD: Hb.wSobreD }; xa.comAbertura = true; xa.fatorAbertura = Jb; }
if (Hb.Mx > xa.MSdX) xa.MSdX = Hb.Mx;
if (Kb > xa.MSdY) { xa.MSdY = Kb; }
if (Gb > xa.vaoHorizontal) xa.vaoHorizontal = Gb;
var Lb = na * Math.max(Fb.bV, Gb) / 2 * (Ib > 0 ? 1.5 : 1); if (ha.perfilUtil && Lb > (xa.vsMax || 0)) xa.vsMax = Lb;
});
xa.MSdX = j(xa.MSdX); xa.MSdY = j(xa.MSdY); xa.vaoHorizontal = j(xa.vaoHorizontal);
if (xa.vaoHorizontal > 0.1) {
var Ba = g() ? g().simular(_, { H: Aa, pesoKgPeca: $.peso, param: V.ensaio || null }) : null;
var Ca = V.painel.MRdX != null && V.painel.MRdY != null;
xa.ensaio = Ba ? { MRdX: Ba.flexao.MRdX, MRdY: Ba.flexao.MRdY, VRd: Ba.flexao.VRd, NRd: Ba.compressao.NRd, governaX: Ba.flexao.governaX, governaY: Ba.flexao.governaY, governaN: Ba.compressao.governa, modos: Ba.flexao.modos, modosN: Ba.compressao.modos, memoria: Ba.memoria, fonte: Ba.fonte } : null;
xa.MRdX = Ca ? +V.painel.MRdX : (Ba ? Ba.flexao.MRdX : 0);
xa.MRdY = Ca ? +V.painel.MRdY : (Ba ? Ba.flexao.MRdY : 0);
xa.VRd = V.painel.VRd != null ? +V.painel.VRd : (Ba ? Ba.flexao.VRd : Infinity);
xa.NRd = V.painel.NRd != null ? +V.painel.NRd : (Ba ? Ba.compressao.NRd : Infinity);
xa.fonte = Ca ? ("ensaio do fabricante" + (V.painel.fonte ? " — " + V.painel.fonte : "")) : "ensaio simulado RA (materiais da peça)";
xa.VSd = j(ha.perfilUtil ? xa.vsMax : na * Math.max(wa, xa.vaoHorizontal) / 2 * (xa.comAbertura ? 1.5 : 1));
xa.NSd = j(v.gg * qa + v.gq * ra);
var Da = xa.MSdX <= xa.MRdX + 1e-9 && xa.MSdY <= xa.MRdY + 1e-9, Ea = xa.VSd <= xa.VRd + 1e-9, Fa = xa.NSd <= xa.NRd + 1e-9;
xa.verificacoes = { flexaoX: xa.MSdX <= xa.MRdX + 1e-9, flexaoY: xa.MSdY <= xa.MRdY + 1e-9, cisalhamento: Ea, compressao: Fa };
xa.status = (Da && Ea && Fa) ? "atende" : "nao-atende";
if (xa.status === "nao-atende") ia.erros.push("Painel da parede " + ha.id + " (" + xa.fonte + "): " +
(!Da ? "flexão M = " + l(xa.MSdX, 3) + " / " + l(xa.MSdY, 3) + " kN·m/m acima de " + l(xa.MRdX, 3) + " / " + l(xa.MRdY, 3) + "; " : "") +
(!Ea ? "cisalhamento " + l(xa.VSd, 2) + " > " + l(xa.VRd, 2) + " kN/m; " : "") +
(!Fa ? "compressão por contato " + l(xa.NSd, 1) + " > " + l(xa.NRd, 1) + " kN/m; " : "") + "aproxime os pilaretes ou acrescente cinta intermediária.");
var Ga = 0.015, Ha = $.esp - Ga;
var Ia = V.analogia.Eface || (Math.min(1, 0.8 + 0.2 * V.fckFace / 80) * 5600 * Math.sqrt(V.fckFace) * 1000);
var Ja = V.painel.EI || (Ba ? Ba.rigidez.EI : Ia * 2 * Ga * Math.pow(Ha / 2, 2));
var Ka = Ba ? Ba.rigidez.S : Infinity;
var La = 0, Ma = wa / 350, Na = -1;
ya.forEach(function (Fb) {
var Gb = Fb.x1 - Fb.x0; if (Gb <= 0.1) return;
var Hb = 0.8 * ma, Ib = Math.min(Gb, Fb.bV);
var Jb = Fb.umaDirecao ? 5 * Hb * Math.pow(Fb.bV, 4) / 384 / Ja : E(Gb, Fb.bV, Hb, 0.2).wSobreD / Ja;
var Kb = isFinite(Ka) ? Hb * Ib * Ib / (8 * Ka) : 0;
var Lb = (Jb + Kb) / (Fb.bV / 350);
if (Lb > Na) { Na = Lb; La = Jb + Kb; Ma = Fb.bV / 350; }
});
delete xa.vsMax;
xa.flecha = La; xa.flechaMm = Math.round(La * 1e6) / 1000; xa.flechaLim = k(Ma);
xa.flechaOk = xa.flecha <= xa.flechaLim; xa.EI = j(Ja); xa.S = isFinite(Ka) ? j(Ka) : null;
if (!xa.flechaOk) ia.erros.push("Painel da parede " + ha.id + ": deslocamento de " + l(xa.flechaMm, 2) + " mm acima de h/350 = " + l(xa.flechaLim * 1000, 1) + " mm (NBR 15575-4).");
}
ia.painel = xa;
var Oa = (la && V.caaInternaMaisBranda !== false) ? ({ I: "I", II: "I", III: "II", IV: "III" }[V.caa] || V.caa) : V.caa;
var Pa = z(V.fck, V.fyk), Qa = w[Oa] || 30;
ia.caa = Oa; ia.cobrimento = Qa;
var Ra = { div: 500, mm: 10, ref: "NBR 6118 Tabela 13.3 — paredes de alvenaria após a construção: ℓ/500 e 10 mm" };
var Sa = $.peso / 0.81 * 0.00981;
var Ta = [];
function Ua(Fb, Gb) { return Fb - (Qa + V.estribo + Gb / 2) / 1000; }
ha.reforcos.vergas.forEach(function (Fb) {
if (!ea) return;
var Gb = Fb.h, Hb = da;
var Ib = Fb.vaoW, Jb = Ib + 2 * Math.min(Fb.apoio / 2, 0.3 * Gb);
var Kb = ha.reforcos.cintas[0], Lb = Kb ? (Kb.inclinada ? d().hTopo(ha, Fb.x + Fb.w / 2) - Kb.h : Kb.y) : (ha.perfilUtil ? d().hTopo(ha, Fb.x + Fb.w / 2) : ja);
var Mb = Math.max(0, Lb - (Fb.y + Gb));
var Nb = Fb.naCinta ? ra : 0;
function Ob(Ub) {
var Vb = Ua(Ub, V.barraViga), Wb = Sa * Mb + u.concretoArmado * Hb * Ub + (Fb.naCinta ? qa : 0);
var Xb = v.gg * Wb + v.gq * Nb, Yb = Xb * Jb * Jb / 8, Zb = Xb * Jb / 2;
var _b = Vb > 0.02 ? A(Yb, Hb, Ub, Vb, V.fck, V.fyk) : { ok: false, As: null };
var $b = Vb > 0.02 ? B(Zb, Hb, Vb, V.fck, V.fywk, V.estribo) : { ok: false };
var ac = _b.ok ? C(Wb + 0.3 * Nb, Jb, Hb, Ub, Vb, _b.As, V.fck, Ra) : null;
var bc = _b.ok ? G(_b.As, Hb, Qa, V.estribo, [V.barraViga, 10, 12.5, 16], 2) : null;
return { h: Ub, d: Vb, gk: Wb, Md: Yb, Vd: Zb, f: _b, c: $b, fl: ac, arr: bc, ok: !!(_b.ok && $b.ok && ac && ac.ok && bc && bc.cabe && $b.s >= 0.05) };
}
var Pb = Ob(Gb), Qb = Gb;
for (var Rb = Gb + 0.05; !Pb.ok && Rb <= 0.451; Rb += 0.05) { var Sb = Ob(Rb); if (Sb.ok) { Pb = Sb; break; } }
var Tb = { id: Fb.id, vao: j(Ib), lef: j(Jb), b: Hb, h: Qb, d: j(Pb.d), gk: j(Pb.gk), qk: j(Nb), Md: j(Pb.Md), Vd: j(Pb.Vd), flexao: Pb.f, cisalhamento: Pb.c, flecha: Pb.fl, viga: !!Fb.viga, naCinta: !!Fb.naCinta };
if (Pb.h > Qb + 1e-9) Tb.hRecomendada = j(Pb.h);
Tb.ok = Pb.ok;
Tb.armadura = Pb.arr ? H(Pb.arr) + (Pb.arr.cabe ? "" : " — não cabe numa camada") : null;
Tb.arranjo = Pb.arr;
Ta.push(Tb);
if (!Tb.ok) ia.erros.push("Verga " + Fb.id + " (vão " + l(Ib) + " m) não passa nem com 45 cm de altura (flexão, cisalhamento, flecha ℓ/500 ou alojamento das barras) — prever viga com pilares nas bordas.");
if (Hb < 0.12 - 1e-9) ia.avisos.push("Verga/cinta com " + Math.round(Hb * 100) + " cm de largura: a NBR 6118 (13.2.2) só admite abaixo de 12 cm em caso excepcional, com alojamento das armaduras e concretagem/vibração garantidos.");
});
ia.vergas = Ta;
var Va = null;
if (ha.reforcos.cintas.length && ea) {
var Wa = ha.reforcos.cintas[0], Xa = Wa.h;
var Ya = 0; for (var Za = 0; Za < ua.length - 1; Za++) Ya = Math.max(Ya, ua[Za + 1].c - ua[Za].c);
if (!Ya) Ya = ka;
var _a = ua.length >= 3;
var $a = ra;
var ab = 0;
if (Wa.inclinada && ha.perfilUtil) ha.perfilUtil.forEach(function (Fb) { if (Fb.x1 - Fb.x0 > 1e-9) ab = Math.max(ab, Math.abs((Fb.y1 - Fb.y0) / (Fb.x1 - Fb.x0))); });
var bb = Math.cos(Math.atan(ab));
function tentarC(Fb) {
var Gb = Fb * bb, Hb = Ua(Gb, V.barraViga), Ib = u.concretoArmado * da * Fb + qa, Jb = v.gg * Ib + v.gq * $a;
var Kb = Jb * Ya * Ya / 8, Lb = _a ? Jb * Ya * Ya / 10 : 0;
var Mb = Hb > 0.02 ? A(Kb, da, Gb, Hb, V.fck, V.fyk) : { ok: false };
var Nb = Lb > 0 && Hb > 0.02 ? A(Lb, da, Gb, Hb, V.fck, V.fyk) : null;
var Ob = Hb > 0.02 ? B(Jb * Ya / 2, da, Hb, V.fck, V.fywk, V.estribo) : { ok: false };
var Pb = Mb.ok ? C(Ib + 0.3 * $a, Ya, da, Gb, Hb, Mb.As, V.fck, Ra) : null;
var Qb = Mb.ok ? G(Mb.As, da, Qa, V.estribo, [V.barraViga, 10, 12.5, 16], 2) : null;
var Rb = Nb && Nb.ok ? G(Nb.As, da, Qa, V.estribo, [V.barraViga, 10, 12.5, 16], 2) : null;
var Sb = !!(Mb.ok && Ob.ok && Pb && Pb.ok && Qb && Qb.cabe && (!Nb || (Nb.ok && Rb && Rb.cabe)) && Ob.s >= 0.05);
return { h: Fb, hPerp: Gb, d: Hb, gk: Ib, Md: Kb, Mneg: Lb, f: Mb, fn: Nb, c: Ob, fl: Pb, arr: Qb, arrN: Rb, ok: Sb };
}
var cb = tentarC(Xa);
if (ca) for (var db = Xa + 0.05; !cb.ok && db <= 0.601; db += 0.05) { var eb = tentarC(db); if (eb.ok) { cb = eb; break; } }
Va = { vaoEntrePilaretes: j(Ya), continua: _a, h: Xa, gk: j(cb.gk), qk: j($a), Md: j(cb.Md), MdNeg: j(cb.Mneg), flexao: cb.f, flexaoNeg: cb.fn, cisalhamento: cb.c, flecha: cb.fl, arranjo: cb.arr, arranjoNeg: cb.arrN };
if (cb.h > Xa + 1e-9) Va.hRecomendada = j(cb.h);
var fb = V.diafragma != null ? !!V.diafragma : (oa.tipo === "macica" || oa.tipo === "pre-moldada" || oa.tipo === "trelicada");
Va.diafragma = fb;
if (Wa.inclinada) {
Va.inclinada = true; Va.compReal = Wa.compReal; Va.vaoHorizontal = j(Ya);
Va.declividade = j(ab); Va.hPerpendicular = j(cb.hPerp); Va.d = j(cb.d);
if (ab > 0.20 + 1e-9) ia.avisos.push("Cinta de " + ha.id + " com declividade de " + l(ab * 100, 0) + "% (> 20%): a altura útil foi tomada perpendicular ao eixo (h·cos α), mas acima de 20% o componente axial da carga e a ancoragem no apoio inclinado pedem verificação do engenheiro.");
}
var gb = cb.h;
if (!fb) {
var hb = ka, ib = na * Aa / 2;
var jb = ib * hb * hb / 8, kb = da - (Qa + V.estribo + V.barraViga / 2) / 1000;
var lb = kb > 0.02 ? A(jb, gb, da, kb, V.fck, V.fyk) : { ok: false };
Va.ventoHorizontal = { vao: j(hb), Rd: j(ib), Md: j(jb), flexao: lb, arranjo: lb.ok ? G(lb.As, gb, Qa, V.estribo, [V.barraViga, 10, 12.5], 1) : null };
if (!lb.ok || !Va.ventoHorizontal.arranjo.cabe) ia.erros.push("Cinta de " + ha.id + " sem diafragma no topo (sem laje) não vence o vento entre as paredes transversais (" + l(hb) + " m). Saídas: laje ou forro estruturado travando o topo, parede transversal intermediária, ou cinta mais larga.");
}
Va.ok = !!(cb.ok && (!Va.ventoHorizontal || (Va.ventoHorizontal.flexao.ok && Va.ventoHorizontal.arranjo && Va.ventoHorizontal.arranjo.cabe)));
Va.armadura = cb.arr ? "inferior " + H(cb.arr) + (cb.arrN ? " · superior nos apoios " + H(cb.arrN) : "") + (Va.ventoHorizontal && Va.ventoHorizontal.arranjo ? " · lateral " + H(Va.ventoHorizontal.arranjo) + " por face" : "") : null;
if (ca && !cb.ok) ia.erros.push("Cinta de " + ha.id + " não passa nem com 60 cm de altura (flexão, cisalhamento, flecha ℓ/500 e 10 mm, alojamento das barras) — aproxime os pilares.");
}
ia.cinta = Va;
var mb = [];
ha.reforcos.pilaretes.forEach(function (Fb) {
if (!ea) return;
var Gb = Fb.x + Fb.w / 2;
var Hb = ua.filter(function (fc) { return fc.c < Gb - 1e-6; }).pop(), Ib = ua.filter(function (fc) { return fc.c > Gb + 1e-6; })[0];
var Jb = ((Hb ? Gb - Hb.c : 0) + (Ib ? Ib.c - Gb : 0)) / 2;
var Kb = ha.perfilUtil ? (Fb.hMed > 0 ? Fb.hMed : J(ha, Gb)) : ja;
var Lb = ha.perfilUtil ? Math.max(Kb, K(ha, Fb.x, Fb.x + Fb.w), Fb.hEsq || 0, Fb.hDir || 0) : ja;
var Mb = ma * Jb;
var Nb = Mb * Lb * Lb / 8;
var Ob = Va ? (Va.hRecomendada || Va.h) : 0;
var Pb = qa * Jb + u.concretoArmado * da * Ob * Jb, Qb = ra * Jb;
Ta.forEach(function (fc) {
var gc = ha.reforcos.vergas.filter(function (jc) { return jc.id === fc.id; })[0]; if (!gc) return;
var hc = gc.x + gc.apoio, ic = gc.x + gc.w - gc.apoio;
if (Math.abs(Gb - hc) <= gc.apoio + Fb.w || Math.abs(Gb - ic) <= gc.apoio + Fb.w) { Pb += fc.gk * fc.lef / 2; Qb += fc.qk * fc.lef / 2; }
});
var Rb = Fb.w, Sb = da, Tb = (Qa + V.estribo + V.barraPilar / 2) / 1000;
var Ub = { id: Fb.id, motivo: Fb.motivo, trib: j(Jb), b: j(Rb), h: j(Sb), qwk: j(Mb), qwd: j(v.gw * Mb), Mvento: j(Nb), Nk: j(Pb + Qb), Ngk: j(Pb), Nqk: j(Qb), estrutural: ga };
if (ha.perfilUtil) { Ub.hLocal = j(Kb); Ub.hMax = j(Lb); }
if (Sb - 2 * Tb < 0.02) { Ub.ok = false; ia.erros.push("Pilarete " + Fb.id + ": " + Math.round(Sb * 100) + " cm de concreto não dão braço de alavanca com o cobrimento de " + Qa + " mm (CAA " + Oa + ")."); mb.push(Ub); return; }
if (ga) {
var Vb = Sb * 100 >= 19 ? 1.0 : 1.95 - 0.05 * Math.round(Sb * 100);
var Wb = Rb * Sb * 1e4;
if (Wb < 360 - 1e-6) ia.erros.push("Pilar " + Fb.id + " com " + Math.round(Wb) + " cm² (< 360 cm², NBR 6118 13.2.3).");
var Xb = [
{ nome: "1,4G + 1,4(W + 0,5Q)", N: v.gg * Pb + v.gq * v.psi0Q * Qb, M: v.gw * Nb },
{ nome: "1,4G + 1,4(Q + 0,6W)", N: v.gg * Pb + v.gq * Qb, M: v.gq * v.psi0W * Nb },
{ nome: "1,0G + 1,4W", N: v.ggFav * Pb, M: v.gw * Nb }
];
var Yb = Lb, Zb = 3.46 * Yb / Sb, _b = null;
Xb.forEach(function (fc) {
var gc = fc.N * Vb, hc = fc.M * Vb;
var ic = gc * (0.015 + 0.03 * Sb);
var jc = Math.max(hc, ic);
var kc = gc > 0 ? jc / gc : 0, lc = Math.max(35, Math.min(90, 25 + 12.5 * kc / Sb));
var mc = jc;
if (Zb > lc && gc > 0) {
var nc = gc / (Rb * Sb * Pa.fcd * 1000), oc = Math.min(0.005 / (Sb * (nc + 0.5)), 0.005 / Sb);
mc = Math.max(jc, jc + gc * Yb * Yb / 10 * oc);
}
var pc = D(gc, mc, Rb, Sb, Tb, V.fck, V.fyk);
var qc = { nome: fc.nome, Nd: j(gc), M1d: j(jc), Md: j(mc), lambda: i(Zb), lambda1: i(lc), gn: Vb, sec: pc };
if (!_b || (pc.As == null) || (_b.sec.As != null && pc.As > _b.sec.As)) _b = qc;
});
Ub.combos = _b; Ub.lambda = i(Zb);
if (Zb > 90) ia.erros.push("Pilar " + Fb.id + ": λ = " + l(Zb, 0) + " > 90 — fora do método simplificado (NBR 6118 15.8.3.3).");
Ub.As = _b.sec.As;
var $b = _b.sec.As != null ? G(_b.sec.As / 2, Rb, Qa, V.estribo, [V.barraPilar, 12.5, 16], 2) : null;
Ub.ok = !!_b.sec.ok && Zb <= 90 && !!($b && $b.cabe);
Ub.arranjo = $b;
Ub.armadura = $b ? (2 * $b.n) + " φ" + String($b.phi).replace(".", ",") + " (" + $b.n + " por face" + ($b.cabe ? "" : " — não cabe") + ")" : null;
Ub.ref = "NBR 6118 13.2.3 (γn = " + l(Vb) + "), 15.8.3.3.2 (pilar-padrão, curvatura aproximada), 18.4.2 (φ ≥ 10 mm, 4 barras)";
} else {
var ac = Sb - Tb, bc = v.gw * Nb;
var cc = A(bc, Rb, Sb, ac, V.fck, V.fyk);
var dc = B(v.gw * Mb * Lb / 2, Rb, ac, V.fck, V.fywk, V.estribo);
var ec = cc.ok ? G(cc.As, Rb, Qa, V.estribo, [V.barraPilar, 12.5], 2) : null;
Ub.flexao = cc; Ub.cisalhamento = dc; Ub.arranjo = ec;
Ub.ok = !!(cc.ok && dc.ok && ec && ec.cabe);
Ub.As = cc.ok ? j(2 * cc.As) : null;
Ub.armadura = ec ? H(ec) + " por face" + (ec.cabe ? "" : " — não cabe") : null;
Ub.ref = "Pilarete de travamento (sem carga vertical): flexão simples NBR 6118 17.2, vento nos dois sentidos";
if (!Ub.ok) ia.erros.push("Pilarete " + Fb.id + " (travamento) não vence o vento com " + Math.round(Sb * 100) + " cm de concreto — aproxime os pilaretes ou use peça mais espessa.");
}
mb.push(Ub);
});
ia.pilaretes = mb;
var nb = ha.quant.pesoTotalKg * 0.00981 / Math.max(ka, 0.01);
ia.fundacao = { gParede: j(nb), gTopo: j(qa), qTopo: j(ra), qk: j(nb + qa + ra), L: j(ka) };
if (ha.perfilUtil) {
var ob = M(ua.map(function (Fb) { return Fb.c; }), ka);
var pb = ha.quant.pesoTotalKg * 0.00981 / Math.max(ha.quant.areaLiquida, 1e-6);
var qb = L(ha, 0, ka), rb = [], sb = 0;
var tb = m(T); delete tb.topoPerfil; tb.altura = ha.alturaUtil;
var ub = d().paginar(tb, fa), vb = ub && ub.ok ? ub.quant.pesoTotalKg * 0.00981 / Math.max(ka, 0.01) + qa + ra : Infinity;
for (var wb = 0; wb < ob.length - 1; wb++) {
var xb = ob[wb], yb = ob[wb + 1], zb = L(ha, xb, yb), Ab = 0;
Ab = N(ha.vaos, xb, yb);
var Bb = Math.max(0, zb * (yb - xb) - Ab), Cb = Math.min(pb * Bb / Math.max(yb - xb, 1e-6) + qa + ra, vb);
rb.push({ x0: j(xb), x1: j(yb), hMedia: j(zb), qk: j(Cb) }); sb = Math.max(sb, Cb);
}
ia.fundacao.qkMed = ia.fundacao.qk; ia.fundacao.qk = j(sb); ia.fundacao.trechos = rb; ia.fundacao.hMediaParede = j(qb);
}
ia.ok = ia.erros.length === 0 && mb.every(function (Fb) { return Fb.ok; }) && Ta.every(function (Fb) { return Fb.ok; }) && (!Va || Va.ok || !ca);
if (ea) {
var Db = Q(ia, V, ha), Eb = ha.quant;
Eb.acoConstrutivoKg = Eb.acoKg; Eb.aco = Db.aco; Eb.acoKg = Db.kg; Eb.acoConstrutivo = false;
}
return ia;
}
function J(T, U) { return T.perfilUtil ? d().hTopo(T, U) : T.alturaUtil; }
function K(T, U, V) {
var W = Math.max(J(T, U), J(T, V));
if (T.perfilUtil) T.perfilUtil.forEach(function (X) { [X.x0, X.x1].forEach(function (Y) { if (Y > U && Y < V) W = Math.max(W, J(T, Y)); }); });
return W;
}
function L(T, U, V) {
if (!T.perfilUtil || !(V - U > 1e-9)) return T.alturaUtil;
var W = 200, X = 0; for (var Y = 0; Y < W; Y++) X += J(T, U + (V - U) * (Y + 0.5) / W);
return X / W;
}
function M(T, U) {
var V = 0.30, W = [0, U];
T.forEach(function (X) { if (X > V && X < U - V) W.push(X); });
W.sort(function (X, Y) { return X - Y; });
return W;
}
function N(T, U, V) {
var W = 0;
(T || []).forEach(function (X) { var Y = Math.min(X.x + X.w, V) - Math.max(X.x, U); if (Y > 0 && X.w > 0) W += X.h * Y; });
return W;
}
function O(T, U, V) { var W = Math.PI * U * U / 400; return Math.max(V || 2, Math.ceil((T || 0) / W - 1e-9)); }
function P(T, U, V) {
var W = Math.PI * U * U / 400, X = O(T, U, V);
return X + " φ" + String(U).replace(".", ",") + " (" + l(X * W, 2) + " cm²)";
}
function Q(T, U, V) {
var W = d().MASSA, X = [], Y = 0, Z = (T.cobrimento || w[U.caa] || 30) / 1000, _ = V.cfg || {};
var $ = (_.aco && _.aco.ancoragem) || 0.30, aa = (_.pilarete && _.pilarete.esperaFundacao) || 0.50;
function ba(ia, ja, ka, la) { var ma = ja * la, na = ma * (W[ka] || 0); X.push({ elemento: ia, barras: ja, bitola: ka, comprimento: j(la), metros: j(ma), kg: j(na), calculado: true }); Y += na; }
function ca(ia, ja, ka, la, ma, na) {
if (!(ka > 0)) return; var oa = Math.ceil(ja / ka) + 1, pa = 2 * (Math.max(0.03, la - 2 * Z) + Math.max(0.03, ma - 2 * Z)) + 0.10;
ba("estribos " + ia, oa, na || U.estribo, pa);
}
var da = V.alturaUtil;
(T.pilaretes || []).forEach(function (ia) {
if (ia.As == null) return;
var ja = ia.arranjo || { n: ia.estrutural ? Math.ceil(O(ia.As, U.barraPilar, 4) / 2) : O(ia.As / 2, U.barraPilar, 2), phi: U.barraPilar };
var ka = (V.reforcos.pilaretes || []).filter(function (na) { return na.id === ia.id; })[0], la = ka && ka.hMed ? ka.hMed : da;
ba("pilarete " + ia.id, 2 * ja.n, ja.phi, la + aa);
var ma = Math.min(0.20, Math.min(ia.b, ia.h), 12 * ja.phi / 1000);
ca(ia.id, la, ma, ia.b, ia.h);
});
(T.vergas || []).forEach(function (ia) {
var ja = (V.reforcos.vergas || []).filter(function (ma) { return ma.id === ia.id; })[0], ka = ja ? ja.w : ia.lef;
if (!ia.flexao || ia.flexao.As == null || ia.naCinta) return;
var la = ia.arranjo || { n: O(ia.flexao.As, U.barraViga, 2), phi: U.barraViga };
ba((ia.viga ? "viga " : "verga ") + ia.id, la.n, la.phi, ka + 2 * 0.10);
ba("porta-estribo " + ia.id, 2, 6.3, ka);
ca(ia.id, ka, ia.cisalhamento && ia.cisalhamento.s, V.catalogo.concreto, ia.hRecomendada || ia.h);
});
if (T.cinta && T.cinta.flexao && T.cinta.flexao.As != null) {
var ea = T.cinta, fa = V.reforcos.cintas[0], ga = fa ? (fa.compReal || fa.w) : V.comprimento;
var ha = ea.arranjo || { n: O(ea.flexao.As, U.barraViga, 2), phi: U.barraViga };
ba("cinta " + (fa ? fa.id : "CR") + " — inferior", ha.n, ha.phi, ga + 2 * $);
if (ea.arranjoNeg) ba("cinta " + (fa ? fa.id : "CR") + " — superior (negativo)", ea.arranjoNeg.n, ea.arranjoNeg.phi, ga + 2 * $);
else ba("porta-estribo cinta", 2, 6.3, ga);
if (ea.ventoHorizontal && ea.ventoHorizontal.arranjo) ba("cinta " + (fa ? fa.id : "CR") + " — lateral (vento)", 2 * ea.ventoHorizontal.arranjo.n, ea.ventoHorizontal.arranjo.phi, ga + 2 * $);
ca("cinta", ga, ea.cisalhamento && ea.cisalhamento.s, V.catalogo.concreto, ea.hRecomendada || ea.h);
}
(V.quant.aco || []).forEach(function (ia) { if (/^contraverga/.test(ia.elemento)) { X.push(ia); Y += ia.kg; } });
return { aco: X, kg: j(Y) };
}
function R(T, U, V, W) {
var X = 0, Y = 0, Z = 0;
T.forEach(function (ea) { if (!ea.fundacao) return; X = Math.max(X, ea.fundacao.qk); Y += (ea.fundacao.qkMed != null ? ea.fundacao.qkMed : ea.fundacao.qk) * ea.fundacao.L; Z += ea.fundacao.L; });
var _ = U.edificacao || {}, $ = h(_.areaPlanta, h(_.comprimento, 0) * h(_.largura, 0));
var aa = V.solo.tensaoAdm != null ? +V.solo.tensaoAdm : null;
var ba = { qMax: j(X), cargaTotal: j(Y), comprimentoParedes: j(Z), areaPlanta: j($), tensaoAdm: aa, recomendacao: "", justificativa: [], ref: "NBR 6122:2022 (projeto e execução de fundações) — o projeto de fundação é específico" };
if (aa == null || !(aa > 0)) {
ba.recomendacao = "Definir com a sondagem (SPT)";
ba.justificativa.push("Sem a tensão admissível do solo não se escolhe fundação. Cargas lineares prontas para o projetista: máxima " + l(X) + " kN/m; total " + l(Y, 1) + " kN em " + l(Z, 1) + " m de parede.");
W.push({ chave: "sondagem", texto: "Sondagem SPT (NBR 6484) e tensão admissível do solo para definir a fundação." });
return ba;
}
var ca = 1.1 * X / aa;
var da = 1.1 * Y / aa;
ba.larguraSapata = j(Math.max(ca, 0.30));
ba.taxaOcupacao = $ > 0 ? j(da / $) : null;
if (ba.taxaOcupacao != null && ba.taxaOcupacao > 0.5) {
ba.recomendacao = "Radier";
ba.justificativa.push("As sapatas corridas ocupariam " + Math.round(ba.taxaOcupacao * 100) + " % da planta (> 50 %): o radier sai mais simples e distribui melhor.");
} else if (ca <= 0.6) {
ba.recomendacao = "Sapata corrida / viga baldrame";
ba.justificativa.push("Largura necessária " + l(Math.max(ca, 0.30)) + " m (q = " + l(X) + " kN/m sobre σadm = " + l(aa, 0) + " kPa).");
ba.justificativa.push("Parede leve e contínua: a sapata corrida (ou baldrame sobre brocas, se o solo superficial for fraco) segue a linha das paredes. O radier também serve e combina com a rapidez do sistema (piso pronto para a 1ª fiada).");
} else {
ba.recomendacao = "Radier ou estacas com viga baldrame";
ba.justificativa.push("Largura necessária de " + l(ca) + " m: sapata corrida larga demais para parede leve — solo fraco. Radier ou estaca + baldrame.");
}
ba.justificativa.push("Esperas dos pilaretes ancoradas na fundação; primeira fiada sobre base nivelada (tolerância de nível conforme a montagem).");
return ba;
}
function S(T) {
T = T || {};
var U = y(x(), m(T.parametros || {}));
var V = [], W = [], X = [];
V.push({ passo: "Modelo estrutural", formula: "Painel Blocok = vedação (laudos UFMG/LAEES 2022); estrutura = pilaretes, vergas e cintas de concreto armado moldados dentro das peças", resultado: "Diretriz SiNAT 019: elemento estrutural a ≤ 4,0 m; amarração ≥ 33 %", referencia: n.sinat019 });
V.push({ passo: "Materiais", formula: "concreto de preenchimento C" + U.fck + " (fcd = fck/1,4); aço CA-50 (fyd = fyk/1,15); CAA " + U.caa + " → cobrimento " + (w[U.caa] || 30) + " mm", resultado: "Ecs = " + l(z(U.fck, U.fyk).Ecs / 1000, 1) + " GPa", referencia: n.nbr6118 + " — 8.2, 8.3 e Tabela 7.2" });
if (U.laje.tipo !== "nenhuma") V.push({ passo: "Cargas da laje", formula: "g = " + l(U.laje.g) + " kN/m² · q = " + l(U.laje.q) + " kN/m² · vão " + l(U.laje.vao) + " m → reação (g+q)·l/2 por metro de parede de apoio", resultado: l((U.laje.g + U.laje.q) * U.laje.vao / 2) + " kN/m", referencia: n.nbr6120 + " Tabela 10" });
var Y = T.edificacao || {}, Z = h(Y.areaPlanta, h(Y.comprimento, 0) * h(Y.largura, 0));
var _ = U.laje.tipo !== "nenhuma";
var $ = 0, aa = 0;
(T.paredes || []).forEach(function (ma) { var na = h(ma.comprimento); if (ma.apoiaLaje && _) $ += na; if (ma.apoiaCobertura || (ma.apoiaLaje && _)) aa += na; });
var ba = {
gLajeM: $ > 0 ? h(U.laje.g) * Z / $ : 0, qLajeM: $ > 0 ? h(U.laje.q) * Z / $ : 0,
gCobM: aa > 0 && h(U.cobertura.vao) > 0 ? h(U.cobertura.g) * Z / aa : 0, qCobM: aa > 0 && h(U.cobertura.vao) > 0 ? h(U.cobertura.q) * Z / aa : 0
};
if (_) V.push({ passo: "Reação da laje nas paredes de apoio", formula: "máx[(g+q)·vão/2 ; (g+q)·área/Σ comprimento de apoio] — equilíbrio garantido", valores: "área " + l(Z, 1) + " m² · apoio " + l($, 1) + " m", resultado: "g " + l(Math.max(U.laje.g * U.laje.vao / 2, ba.gLajeM)) + " · q " + l(Math.max(U.laje.q * U.laje.vao / 2, ba.qLajeM)) + " kN/m", referencia: n.nbr6120 });
if (h(U.cobertura.vao) > 0) V.push({ passo: "Cargas da cobertura", formula: "g = " + l(U.cobertura.g) + " · q = " + l(U.cobertura.q) + " kN/m² (" + (_ && U.cobertura.sobreLaje !== false ? "telhado apoiado na laje: vai às paredes que recebem a laje" : "telhado direto nas paredes de apoio") + ")", resultado: "máx[(g+q)·vão/2 ; total/Σ apoio] = " + l(Math.max((U.cobertura.g + U.cobertura.q) * U.cobertura.vao / 2, ba.gCobM + ba.qCobM)) + " kN/m", referencia: n.nbr6120 + " 6.4" });
if (_ && $ === 0) W.push("Há laje, mas nenhuma parede está marcada como apoio dela — marque as paredes que recebem a laje (aba Paredes).");
var ca = F(T, U, V, W);
if (!ca.ok) { ca.porFace = { frente: 0, fundo: 0, esquerda: 0, direita: 0 }; ca.interna = 0; X.push({ chave: "vento", texto: "Localização da obra (ou V0) para calcular o vento pela NBR 6123." }); }
else if (!ca.aberturaDominante && !ca.hipoteseConfirmada) X.push({ chave: "vento-abertura", texto: "Confirmar que a casa não tem abertura dominante (NBR 6123:2023 6.3.2.1): " + ca.condicoesHipotese + ". Com porta de enrolar ou vão grande, marcar \"abertura dominante\" e recalcular." });
function da(ma) {
var na = I(ma, T, U, ca, V, X, ba);
if (!na.painel || na.painel.status !== "nao-atende") return na;
var oa = [3.0, 2.4, 1.8], pa = null, qa = na;
for (var ra = 0; ra <= oa.length; ra++) {
var sa = m(ma); sa.cfg = sa.cfg || {}; sa.cfg.pilarete = sa.cfg.pilarete || {}; sa.cfg.cinta = sa.cfg.cinta || {};
if (ra < oa.length) sa.cfg.pilarete.espMax = oa[ra];
else { sa.cfg.pilarete.espMax = oa[oa.length - 1]; }
var ta = h(ma.altura); (ma.topoPerfil || []).forEach(function (va) { ta = Math.max(ta, h(va.y0), h(va.y1)); });
if ((ra === oa.length || (na.painel.verificacoes && !na.painel.verificacoes.flexaoY)) && ta > 1.9) sa.cfg.cinta.intermediarias = [Math.round(ta / 2 / 0.915) * 0.915 - 0.15];
var ua = I(sa, T, U, ca, V, [], ba);
qa = ua; pa = { espMaxPilaretes: sa.cfg.pilarete.espMax, cintaIntermediaria: (sa.cfg.cinta.intermediarias || []).length > 0 };
if (ua.painel && ua.painel.status === "atende") break;
}
qa.ajustePainel = pa; qa.cfgAjuste = { pilarete: { espMax: pa.espMaxPilaretes }, cinta: pa.cintaIntermediaria ? { intermediarias: qa.pag.reforcos.cintas.filter(function (va) { return va.id !== "CR"; }).map(function (va) { return va.y; }) } : {} };
return qa;
}
var ea = (T.paredes || []).map(function (ma) {
var na = da(ma);
if (na.cfgAjuste) { ma = m(ma); ma.cfg = ma.cfg || {}; ma.cfg.pilarete = Object.assign({}, ma.cfg.pilarete || {}, na.cfgAjuste.pilarete); if (na.cfgAjuste.cinta.intermediarias) ma.cfg.cinta = Object.assign({}, ma.cfg.cinta || {}, na.cfgAjuste.cinta); }
var oa = 0; (na.vergas || []).forEach(function (sa) { if (sa.hRecomendada) oa = Math.max(oa, sa.hRecomendada); });
var pa = na.cinta && na.cinta.hRecomendada ? na.cinta.hRecomendada : 0;
if (!oa && !pa) return na;
var qa = m(ma); qa.cfg = qa.cfg || {};
if (oa) { qa.cfg.verga = qa.cfg.verga || {}; qa.cfg.verga.altura = oa; }
if (pa) { qa.cfg.cinta = qa.cfg.cinta || {}; qa.cfg.cinta.altura = pa; }
var ra = I(qa, T, U, ca, V, [], ba);
ra.ajustes = { vergaAltura: oa || null, cintaAltura: pa || null };
if (na.ajustePainel) ra.ajustePainel = na.ajustePainel;
return ra;
});
var fa = R(ea, T, U, X);
var ga = {}, ha = [];
X.forEach(function (ma) { if (!ga[ma.chave]) { ga[ma.chave] = ma; ha.push(ma); } });
var ia = { x: 0, y: 0 };
ea.forEach(function (ma) { if (ma.painel && ma.painel.status === "pendente") { ia.x = Math.max(ia.x, ma.painel.MSdX); ia.y = Math.max(ia.y, ma.painel.MSdY); } });
ha.forEach(function (ma) { if (ma.chave === "painel-MRd") ma.texto = "Resistência do painel Blocok à flexão fora do plano (kN·m/m, nas duas direções) — ensaio do fabricante (NBR 15575-2 Anexo A / Diretriz SiNAT). Maior exigido nesta obra: " + l(ia.x, 3) + " kN·m/m na horizontal e " + l(ia.y, 3) + " kN·m/m na vertical (com γf = 1,4)."; });
var ja = []; ea.forEach(function (ma) { ja = ja.concat(ma.erros); });
var ka = W.slice(); ea.forEach(function (ma) { ka = ka.concat(ma.avisos.filter(function (na) { return ka.indexOf(na) < 0; })); });
var la = d().consolidar(ea.map(function (ma) { return ma.pag; }));
return {
ok: ja.length === 0, data: new Date().toISOString().slice(0, 10), parametros: U, normas: q(ca), cargas: t,
vento: ca, paredes: ea, fundacao: fa, consolidado: la,
resumo: {
paredes: ea.length, aprovadas: ea.filter(function (ma) { return ma.ok; }).length,
painelPendente: ea.some(function (ma) { return ma.painel && ma.painel.status === "pendente"; }),
erros: ja.length, pendencias: ha.length
},
erros: ja, avisos: ka, pendencias: ha, memoria: V
};
}
return { NORMAS: p, NORMA: n, EDICOES: r, semNotaInterna: s, CARGAS: t, COBR: w, padroes: x, calcular: S,
flexao: A, cisalhamento: B, flecha: C, flexoCompressao: D, placaNavier: E, barras: P, mat: z,
pontosTrechos: M, descontoVaos: N };
});
