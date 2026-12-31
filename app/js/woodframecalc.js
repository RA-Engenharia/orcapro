/*RA:4b8006067a2769990a9bb78ae2223cb5:9bac521d97f6e6a5d11e142c85ff571c*/
(function (a) {
"use strict";
function b(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) { } } return null; }
function c() {
return { MM: b("MadMateriais", "./madmateriais.js"), MD: b("MadDim", "./maddim7190.js"), ML: b("MadLigCalc", "./madligcalc.js"), WF: b("MadWoodFrame", "./madwoodframe.js"),
W: b("WoodFrameQuadro", "./woodframequadro.js"), AV: b("AcoVento", "./acovento.js"), CAT: b("MadCatalogo", "./madcatalogo.js") };
}
function d(ga) { return Array.isArray(ga) ? ga : []; }
function e(ga, ha) { if (ga == null || ga === "") return ha; var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function f(ga) { return typeof ga === "number" && isFinite(ga); }
function g(ga, ha) { var ia = Math.pow(10, ha == null ? 3 : ha); return Math.round(ga * ia) / ia; }
function h(ga, ha) { return f(ga) ? g(ga, ha == null ? 2 : ha).toFixed(ha == null ? 2 : ha).replace(".", ",") : "—"; }
function i(ga) { return ga == null ? ga : JSON.parse(JSON.stringify(ga)); }
function j(ga) { var ha = 0; ga.forEach(function (ia) { if (f(ia) && ia > ha) ha = ia; }); return ha; }
var k = 9.80665;
var l = "NBR 7190-1:2022";
var m = 1e-9;
var n = {
classe: "peca:C24",
umidade: 2,
revestimento: "auto",
produto: "serrada",
psi0Q: 0.7, psi0V: 0.6,
gamaG: 1.4, gamaGfav: 1.0, gamaQ: 1.4,
carregamentoGravidade: "longa",
alfaN: 1.40,
limFlechaVento: null,
sobrecargaCobertura: 0.50,
prego: { d: 3.0, L: 48.3, fu: 635, nome: "prego liso 17×21 (3,0 × 48,3 mm)", fonte: "catálogo Nibra p. 9 (nibra-prego-liso, 17 x 21); fu = 635 MPa: NBR 7190-1:2022 Tab. 13 (3,00 ≤ d ≤ 3,54); d ≥ 3,0 mm: 7.1.9" },
pregoMontante: { d: 3.4, L: 82.8, fu: 635, nome: "prego liso 18×36 (3,4 × 82,8 mm)", fonte: "catálogo Nibra p. 10 (nibra-prego-liso, 18 x 36); fu = 635 MPa: NBR 7190-1:2022 Tab. 13" },
espacamentosPrego: [150, 100, 75, 50],
chumbadorD: [12, 16, 20],
chumbadorFub: 400,
chumbadorMaxEsp: 1.20,
pesoCamadas: {
osb: { kNm3: null, fonte: "OSB: sem peso na biblioteca; adotado o do compensado Evoply do catálogo (19 kg / 1,20×2,40×0,012 m)" },
gesso_acart: { kNm3: 12.5, fonte: "NBR 6120:2019 Tab. 1 (argamassa de gesso, 12,5 kN/m³) — a favor (a chapa acartonada é mais leve)" },
cimenticia: { kNm3: null, fonte: "catálogo Decorlit 8 mm: 42 kg / 1,20×2,40 m (manual p. 5) → 14,6 kg/m² por 8 mm" }
},
estruturaCobertura: 0,
confirmacoes: null
};
function o(ga) { return ga && typeof ga === "object" && !Array.isArray(ga); }
function p(ga, ha) {
var ia = {}, ja; for (ja in ga) if (Object.prototype.hasOwnProperty.call(ga, ja)) ia[ja] = ga[ja];
if (o(ha)) for (ja in ha) if (Object.prototype.hasOwnProperty.call(ha, ja) && ha[ja] != null) ia[ja] = (o(ha[ja]) && o(ga[ja])) ? p(ga[ja], ha[ja]) : ha[ja];
return ia;
}
function q(ga, ha) {
this.opc = ga; this.m = ha; this.premissas = []; this.nv = []; this.avisos = []; this.perf = {}; this.ids = {}; this.pend = [];
}
q.prototype.confirmada = function (ga) { var ha = this.opc.confirmacoes; return ha === "todas" || (o(ha) && ha[ga] === true) === true; };
q.prototype.premissa = function (ga, ha, ia) {
if (this.ids[ga]) return; this.ids[ga] = 1;
this.premissas.push({ id: ga, texto: ha, fonte: ia || null, confirmada: this.confirmada(ga) });
};
q.prototype.naoVerificado = function (ga, ha) { if (!this.ids["nv:" + ga]) { this.ids["nv:" + ga] = 1; this.nv.push({ id: ga, texto: ha }); } };
q.prototype.pendencia = function (ga) { if (this.pend.indexOf(ga) < 0) this.pend.push(ga); };
q.prototype.aviso = function (ga) { if (this.avisos.indexOf(ga) < 0) this.avisos.push(ga); };
q.prototype.perfil = function (ga) {
var ha = ga + "|" + this.opc.umidade;
if (!this.perf[ha]) this.perf[ha] = this.m.MM.perfil2022({ carregamento: ga, umidade: this.opc.umidade, produto: this.opc.produto, limVao: 300, limBalanco: 150 });
return this.perf[ha];
};
q.prototype.res = function (ga) { return this.m.MM.resistencias2022(this.opc.classe, this.perfil(ga)); };
function r(ga) {
var ha = ga.gamaG, ia = ga.gamaQ;
return [
{ id: "C1", nome: ha + "·G + " + ia + "·Sc", car: ga.carregamentoGravidade, G: ha, Sc: ia, W: 0, U: 0, principal: "sobrecarga", txt: "1,4G + 1,4Sc (variável principal: sobrecarga; classe de carregamento " + ga.carregamentoGravidade + ")" },
{ id: "C1v", nome: ha + "·G + " + ia + "·Sc + " + g(ia * ga.psi0V, 2) + "·W", car: ga.carregamentoGravidade, G: ha, Sc: ia, W: ia * ga.psi0V, U: 0, principal: "sobrecarga", txt: "1,4G + 1,4Sc + 0,84W (sobrecarga principal; ψ0 do vento 0,6)" },
{ id: "C2", nome: ha + "·G + " + ia + "·W + " + g(ia * ga.psi0Q, 2) + "·Sc", car: "curta", G: ha, Sc: ia * ga.psi0Q, W: ia, U: 0, principal: "vento", txt: "1,4G + 1,4W + 0,98Sc (vento principal, curta duração; ψ0 da sobrecarga 0,7)" },
{ id: "C3", nome: ga.gamaGfav + "·G + " + ia + "·W (sucção)", car: "curta", G: ga.gamaGfav, Sc: 0, W: ia, U: ia, principal: "vento", txt: "1,0G + 1,4W com a sucção da cobertura (arrancamento; permanente a favor)" }
];
}
function s(ga, ha) { return d(ga.pecas).filter(function (ia) { return ha.test(ia.tipo); }); }
function t(ga) { return d(ga.pecas).some(function (ha) { return ha.grupo === "osb"; }); }
function u(ga, ha, ia) {
var ja = ia.W.paraParede(ga, ha);
if (!ja || !ja.ok) return { ok: false, id: String(ga && ga.id), motivo: ja && ja.motivo ? ja.motivo : "quadro não gerado" };
var ka = ja.params, la = ga.tipoParede || {}, ma = d(ja.camadas);
var na = function (ua) { return ma.some(function (va) { return ua.test(va.id); }); };
var oa = s(ja, /^montante$/), pa = oa.length ? oa[0].comp : ja.H - 3 * ja.b;
var qa = ja.empena || null;
var ra = null;
if (qa) {
var sa = s(ja, /^(montante|montante-extremo|montante-canto|montante-encontro|ombreira-rei)$/);
if (sa.length) pa = Math.max.apply(null, sa.map(function (ua) { return ua.comp; }));
ra = {};
s(ja, /^ombreira-rei$/).forEach(function (ua) { var va = String(ua.vao); if (!(ra[va] >= ua.comp)) ra[va] = ua.comp; });
}
var ta = t(ja);
return {
ok: true, id: String(ga.id), c: ga, res: ja, tipoId: String(la.id || ""), L: ja.L, H: ja.H, b: ja.b, d: ja.d, hMont: pa, reiComp: ra, empena: qa, areaReal: qa ? qa.areaBruta : ja.L * ja.H,
sec: [ka.montante[0], ka.montante[1]], espac: ka.espac, osb: ta, osbE: e(ja.osb && ja.osb.e, 0),
fragilAuto: na(/gesso|cimenticia|siding/), fragil: na(/gesso|cimenticia|siding/), gesso: na(/gesso/),
ext: /^wf-ext/.test(String(la.id || "")) || ta, estrutural: /^wf-ext/.test(String(la.id || "")) || (!!ga.wf && ga.wf.portante === true) || ta,
cx: e(ga.cx, 0), cz: e(ga.cz, 0), rotY: e(ga.rotY, 0), comprimento: e(ga.comprimento, ja.L), espessura: e(ga.espessura, ja.t)
};
}
function v(ga) {
var ha = [], ia = [];
ga.forEach(function (ja) {
var ka = Math.cos(ja.rotY), la = Math.sin(ja.rotY), ma = ja.comprimento, na = ja.espessura / 2;
[[-ma / 2, -na], [ma / 2, -na], [ma / 2, na], [-ma / 2, na]].forEach(function (oa) { ha.push(ja.cx + oa[0] * ka + oa[1] * la); ia.push(ja.cz - oa[0] * la + oa[1] * ka); });
});
return { x0: Math.min.apply(null, ha), x1: Math.max.apply(null, ha), z0: Math.min.apply(null, ia), z1: Math.max.apply(null, ia) };
}
function w(ga, ha) {
var ia = ga.filter(function (na) { return na.ext; }); if (!ia.length) ia = ga;
var ja = v(ia), ka = ja.x1 - ja.x0, la = ja.z1 - ja.z0;
var ma = ha && (ha.eixoCumeeira === "x" || ha.eixoCumeeira === "z") ? ha.eixoCumeeira : (ka >= la ? "x" : "z");
return { caixa: ja, dx: ka, dz: la, eixo: ma, a: ma === "x" ? ka : la, b: ma === "x" ? la : ka, R: ma === "x" ? [1, 0] : [0, 1], S: ma === "x" ? [0, 1] : [1, 0],
hBeiral: Math.max.apply(null, ia.map(function (na) { return na.H; })) };
}
function x(ga) { return [Math.cos(ga.rotY), -Math.sin(ga.rotY)]; }
function y(ga, ha) { var ia = x(ga); return Math.abs(ia[0] * ha[0] + ia[1] * ha[1]) > 0.9; }
function z(ga, ha) { var ia = x(ga); return Math.abs(ia[0] * ha[0] + ia[1] * ha[1]) < 0.1; }
function A(ga, ha, ia, ja) {
var ka = {}, la = ha.S, ma = ja ? e(ia && ia.beiral, 0) : 0;
var na = ga.filter(function (ra) { return ra.estrutural; });
var oa = na.filter(function (ra) { return y(ra, ha.R); });
var pa = []; oa.forEach(function (ra) { var sa = ra.cx * la[0] + ra.cz * la[1]; if (!pa.some(function (ta) { return Math.abs(ta.s - sa) < 0.15; })) pa.push({ s: sa, t: ra.espessura }); });
pa.sort(function (ra, sa) { return ra.s - sa.s; });
function qa(ra) {
var sa = -1; pa.forEach(function (va, wa) { if (Math.abs(va.s - ra) < 0.15) sa = wa; });
if (sa < 0) return 0;
var ta = sa > 0 ? (ra - pa[sa - 1].s) / 2 : ma + pa[sa].t / 2;
var ua = sa < pa.length - 1 ? (pa[sa + 1].s - ra) / 2 : ma + pa[sa].t / 2;
return ta + ua;
}
na.forEach(function (ra) {
if (y(ra, ha.R)) ka[ra.id] = qa(ra.cx * la[0] + ra.cz * la[1]);
else ka[ra.id] = B(ra, ha, ia, ma);
});
return ka;
}
function B(ga, ha, ia, ja) {
if (!ia) return 0;
if (ia.tipo === "T3") return ha.b / 2 + ja;
var ka = ia.beiralOitao != null ? ia.beiralOitao : ja, la = ia.oitao || {};
if (e(la.espacamento, 0) > 0) return la.espacamento / 2 + ka + ga.espessura / 2;
if (e(la.vao, 0) > 0) return la.vao / 2 + ka + ga.espessura / 2;
return 0;
}
function C(ga) { return !!(ga && (ga.tipo === "T3" || (ga.oitao && (e(ga.oitao.espacamento, 0) > 0 || e(ga.oitao.vao, 0) > 0)))); }
function D(ga, ha) {
var ia = ga.m, ja = ia.MM.classe2022(ga.opc.classe), ka = ga.opc.pesoCamadas, la = (ja.rhom || ja.rhok / 0.83) * k / 1000;
var ma = 19 / (1.2 * 2.4 * 0.012) * k / 1000, na = 42 / (1.2 * 2.4) / 8 * 1000 * k / 1000;
var oa = [], pa = 0, qa = ha.areaReal != null ? ha.areaReal : ha.L * ha.H;
var ra = 0; d(ha.res.pecas).forEach(function (ta) { if (ta.grupo === "madeira") ra += ta.vol; });
var sa = qa > 0 ? ra * la / qa : 0;
oa.push({ rotulo: "Quadro de madeira (guias, montantes, vergas, bloqueadores)", kNm2: sa, fonte: "ρm " + h(ja.rhom, 0) + " kg/m³ (" + l + " Tab. 3) × volume das peças do quadro" });
pa += sa;
d(ha.res.camadas).forEach(function (ta) {
var ua = 0, va = null, wa = ta.e;
if (/^osb/.test(ta.id)) { ua = (ka.osb.kNm3 != null ? ka.osb.kNm3 : ma) * wa; va = ka.osb.fonte; ga.premissa("peso-osb", "Peso da chapa de OSB = o do compensado Evoply do catálogo (" + h(ma, 2) + " kN/m³); o catálogo não traz o do OSB.", ka.osb.fonte); }
else if (/gesso/.test(ta.id)) { ua = ka.gesso_acart.kNm3 * wa; va = ka.gesso_acart.fonte; ga.premissa("peso-gesso", "Peso do gesso acartonado = 12,5 kN/m³ (argamassa de gesso, NBR 6120:2019 Tab. 1): a favor da segurança.", ka.gesso_acart.fonte); }
else if (/cimenticia|siding/.test(ta.id)) { ua = (ka.cimenticia.kNm3 != null ? ka.cimenticia.kNm3 : na) * wa; va = ka.cimenticia.fonte; ga.premissa("peso-cimenticia", "Peso da placa cimentícia/siding = " + h(na, 1) + " kN/m³ (Decorlit 8 mm do catálogo).", ka.cimenticia.fonte); }
else if (ta.face === "nucleo") return;
else { return; }
oa.push({ rotulo: ta.rotulo || ta.id, kNm2: ua, fonte: va }); pa += ua;
});
ga.premissa("peso-desprezado", "Lã mineral, membranas, ripa da câmara e impermeabilização: peso desprezado (< 0,02 kN/m² no conjunto).", "premissa RA");
return { itens: oa, total: pa, gMad: la };
}
function E(ga, ha, ia, ja) {
var ka = ga.m, la = ga.opc.vento || {};
if (!ka.AV) return { ok: false, motivo: "o motor de vento (js/acovento.js) não carregou" };
if (!(e(la.v0, 0) > 0) && !(o(la.local) && f(Number(la.local.lat)) && f(Number(la.local.lon)))) return { ok: false, motivo: "falta a localização da obra (latitude e longitude) ou o V0 da NBR 6123, Figura 1" };
var ma = ia && e(ia.inclPct, 0) > 0 ? Math.atan(ia.inclPct / 100) * 180 / Math.PI : 0;
var na = !!(ia && ia.tipo === "T1"), oa = na ? (ia.ladoAlto || "esquerda") : null, pa = ha.hBeiral + (na ? ha.b : ha.b / 2) * Math.tan(ma * Math.PI / 180);
var qa = la.faces || { frente: { fechada: true, vedacao: "misto" }, fundo: { fechada: true, vedacao: "misto" }, esquerda: { fechada: true, vedacao: "misto" }, direita: { fechada: true, vedacao: "misto" } };
var ra = i(la.local || {}); if (e(la.v0, 0) > 0) ra.v0 = la.v0;
var sa = { local: ra, s1: { tipo: la.s1tipo || "plano", valor: e(la.s1, 1) }, categoria: la.categoria || "II", grupoS3: e(la.grupoS3, 20233),
geometria: { a: ha.a, b: ha.b, h: ha.hBeiral, hCumeeira: Math.max(pa, ha.hBeiral), inclinacaoGraus: ma, cobertura: na ? "uma-agua" : "duas-aguas", nervuras: "retangulares" }, faces: qa };
if (na) sa.geometria.ladoAlto = oa;
if (sa && sa.aberturaDominantePropria == null && sa.semAberturasDominantes == null) sa.aberturaDominantePropria = true;
var ta; try { ta = ka.AV.calcular(sa, { todasDirecoes: true }); } catch (Da) { return { ok: false, motivo: "vento: " + (Da && Da.message ? Da.message : Da) }; }
if (!ta || !ta.ok) return { ok: false, motivo: "vento: " + JSON.stringify((ta && ta.erros) || "sem resultado").slice(0, 200) };
var ua = Math.tan(ma * Math.PI / 180), va = { lateral: 0, oitao: 0 }, wa = 0, xa = 0, ya = 0, za = 0, Aa = 0, Ba = null, Ca = null;
d(ta.casos).forEach(function (Da) {
var Ea = (Da.pressao && Da.pressao.paredes) || {};
["frente", "fundo"].forEach(function (Qa) { d(Ea[Qa]).forEach(function (Ra) { if (Math.abs(Ra.p) > va.oitao) va.oitao = Math.abs(Ra.p); }); });
["esquerda", "direita"].forEach(function (Qa) { d(Ea[Qa]).forEach(function (Ra) { if (Math.abs(Ra.p) > va.lateral) va.lateral = Math.abs(Ra.p); }); });
d(Da.pressao && Da.pressao.cobertura).forEach(function (Qa) { if (Qa.p < 0 && -Qa.p > wa) wa = -Qa.p; });
var Fa = 0, Ga = 0, Ha = 0, Ia = 0, Ja = function (Qa) { return na && Qa === oa ? pa : ha.hBeiral; }, Ka = ha.hBeiral / 2, La = ha.hBeiral;
function Ma(Qa) { var Ra = 0, Sa = 0; d(Qa).forEach(function (Ta) { Ra += Ta.p * (Ta.s1 - Ta.s0); Sa += Ta.s1 - Ta.s0; }); return Sa > 0 ? Ra / Sa : 0; }
var Na = 0.5 * ha.b * Math.max(0, pa - ha.hBeiral), Oa = Ma(Ea.frente) * Na - Ma(Ea.fundo) * Na;
d(Ea.frente).forEach(function (Qa) { Ga += Qa.p * (Qa.s1 - Qa.s0) * Ka; Ia += Qa.p * (Qa.s1 - Qa.s0) * La; });
d(Ea.fundo).forEach(function (Qa) { Ga -= Qa.p * (Qa.s1 - Qa.s0) * Ka; Ia -= Qa.p * (Qa.s1 - Qa.s0) * La; });
d(Ea.esquerda).forEach(function (Qa) { Fa += Qa.p * (Qa.s1 - Qa.s0) * Ja("esquerda") / 2; Ha += Qa.p * (Qa.s1 - Qa.s0) * Ja("esquerda"); });
d(Ea.direita).forEach(function (Qa) { Fa -= Qa.p * (Qa.s1 - Qa.s0) * Ja("direita") / 2; Ha -= Qa.p * (Qa.s1 - Qa.s0) * Ja("direita"); });
Ga += Oa; Ia += Oa;
d(Da.pressao && Da.pressao.cobertura).forEach(function (Qa) { var Ra = (Qa.x1 - Qa.x0) * (Qa.z1 - Qa.z0), Sa = (na ? (oa === "esquerda" ? -1 : 1) : (Qa.agua === "esquerda" ? 1 : -1)) * Qa.p * Ra * ua; Fa += Sa; Ha += Sa; });
var Pa = Da.direcao;
if ((Pa === 90 || Pa === 270) && Math.abs(Fa) > xa) { xa = Math.abs(Fa); za = Math.abs(Ha); Ba = Da.id; }
if ((Pa === 0 || Pa === 180) && Math.abs(Ga) > ya) { ya = Math.abs(Ga); Aa = Math.abs(Ia); Ca = Da.id; }
});
return { ok: true, v0: ta.v0, q: ta.q, vk: ta.vk, s2: ta.s2 && ta.s2.valor, s3: ta.s3 && (ta.s3.valor != null ? ta.s3.valor : ta.s3), categoria: sa.categoria, grupoS3: sa.grupoS3, s1: sa.s1, edicao: ta.s3Info ? "S3 da " + ta.s3Info.edicao + "; V0, S1, S2 e coeficientes com os mesmos valores em 1988 e 2023" : "1988", grupoTexto: ta.s3Info ? ta.s3Info.grupo + " da edição de " + ta.s3Info.edicao : String(sa.grupoS3), avisoS3: ka.AV.avisoS3 ? ka.AV.avisoS3(sa.grupoS3) : "",
pFace: va, succaoCobertura: wa, F: { across: xa, ridge: ya }, Fbase: { across: za, ridge: Aa }, trianguloOitao: 0.5 * ha.b * Math.max(0, pa - ha.hBeiral), casoAcross: Ba, casoRidge: Ca, geometria: sa.geometria, inclGraus: ma,
memoria: d(ta.memoria).slice(0, 40), avisos: ["ABERTURA DOMINANTE NÃO AVALIADA (pendência da auditoria A1, 20/11/2026): cpi pelo 6.3.2.1-b (−0,3/0), sem porta/janela aberta em temporal — conferir com a NBR 6123:2023 6.3.2.1-c"].concat(d(ta.avisos).slice(0, 6)), nCasos: d(ta.casos).length };
}
function F(ga) {
var ha = ga.W, ia = ha ? d(ha.VERGAS).map(function (la) { return { h: la.secao[1], compra: la.compra }; }) : [];
if (ha && ha.VERGA_ACIMA) ia.push({ h: ha.VERGA_ACIMA.secao[1], compra: ha.VERGA_ACIMA.compra });
if (!ia.length) ia = [{ h: 89, compra: "50x100" }, { h: 140, compra: "50x150" }, { h: 184, compra: "50x200" }, { h: 235, compra: "50x250" }, { h: 286, compra: "50x300" }];
var ja = null;
try { var ka = ga.CAT && ga.CAT.produto("nibra-wf-estrutura-pinus"); if (ka) ja = d(ka.variantes).map(function (la) { return la.largura_mm; }); } catch (la) { ja = null; }
return ia.filter(function (la) { var ma = Number(String(la.compra).split("x")[1]); return !ja || ja.indexOf(ma) >= 0; });
}
function G(ga, ha, ia) {
if (e(ga.limFlechaVento, 0) > 0) return { lim: ha * 1000 / ga.limFlechaVento, txt: "L/" + ga.limFlechaVento + " (definido pelo RT)" };
if (ia) return { lim: Math.min(ha * 1000 / 500, 15), txt: "mín(L/500; 15 mm) — revestimento frágil (gesso/cimentícia), " + l + " 8.2 e Tab. 21" };
return { lim: ha * 1000 / 300, txt: "L/300 — " + l + " Tab. 21 (d_inst, vigas biapoiadas: L/300 a L/500)" };
}
function H(ga, ha) {
var ia = ga.m, ja = ia.MD, ka = ga.opc, la = r(ka), ma = [], na = null, oa = 0;
var pa = ha.pv * ha.trib, qa = { eta: 0 };
la.forEach(function (Ca) {
var Da = Ca.G * ha.N.G + Ca.Sc * ha.N.Sc - Ca.U * ha.N.U;
var Ea = Ca.W * pa * ha.L * ha.L / 8, Fa = Ca.W * pa * ha.L / 2;
if (Ca.W === 0 && Ca.U === 0) { Ea = 0; Fa = 0; }
var Ga = ga.perfil(Ca.car), Ha = ga.res(Ca.car);
var Ia = ja.barra2022({ N: -Da, My: Ea, Mz: 0, Vy: Fa, b: ha.b, h: ha.h, L0y: ha.L, L0z: ha.Lz, L1: ha.Lz, classe: ka.classe, perfil: Ga });
var Ja = { id: Ca.id, nome: Ca.nome, car: Ca.car, kmod: Ga.kmod, N: Da, M: Ea, V: Fa, eta: Ia.eta, governa: Ia.governa, passos: Ia.verif.map(function (Na) { return Na.nome + " (η " + h(Na.eta, 3) + "): " + d(Na.passos).join(" "); }) };
ma.push(Ja);
if (Da > 0) {
var Ka = 0.25 * Ha.fc0d * ka.alfaN, La = Da / (ha.b * ha.h) / 1e3, Ma = La / Ka;
if (Ma > qa.eta) qa = { eta: Ma, id: Ca.id, sig: La, lim: Ka, fc90d: Ka, fc90dTab3: Ha.fc90d, N: Da, lim63: Ka };
}
if (!na || Ja.eta > na.eta) na = Ja;
});
var ra = ia.MM.classe2022(ka.classe), sa = 1000 * ha.b * Math.pow(1000 * ha.h, 3) / 12, ta = ha.pv * ha.trib;
var ua = ha.pv > 0 ? 5 * ta * Math.pow(ha.L * 1000, 4) / (384 * ra.Ec0m * sa) : 0, va = G(ka, ha.L, ha.fragil), wa = va.lim > 0 ? ua / va.lim : 0;
var xa = G(ka, ha.L, true), ya = G(ka, ha.L, false);
var za = { delta: ua, lim: va.lim, limTxt: va.txt, eta: wa, E0m: ra.Ec0m, I: sa, fragil: !!ha.fragil, limFragil: xa.lim, limNaoFragil: ya.lim, etaFragil: xa.lim > 0 ? ua / xa.lim : 0, etaNaoFragil: ya.lim > 0 ? ua / ya.lim : 0,
passos: ["δ = 5·w·L⁴/(384·E0,med·I) = 5·" + h(ta, 3) + "·" + h(ha.L * 1000, 0) + "⁴/(384·" + h(ra.Ec0m, 0) + "·" + h(sa, 0) + ") = " + h(ua, 2) + " mm (w = pv·espaçamento = " + h(ha.pv, 3) + "·" + h(ha.trib, 2) + " kN/m; E0,med: " + l + " 5.8.7)", "Limite: " + va.txt + " = " + h(va.lim, 2) + " mm → η = " + h(wa, 3)] };
var Aa = Math.max(na ? na.eta : 0, qa.eta, wa);
var Ba = Aa === wa ? "flecha pelo vento (ELS)" : (Aa === qa.eta ? "compressão normal à guia inferior" : (na ? na.id + " — " + na.governa : ""));
return { eta: Aa, ok: Aa <= 1 + m, governa: Ba, combos: ma, apoio: qa, els: za, secao: [ha.b * 1000, ha.h * 1000] };
}
function I(ga, ha) {
var ia = [ha.b]; s(ha.res, /^(bloqueador|bloco)$/).forEach(function (ma) { var na = (ma.y0 + ma.y1) / 2; if (ia.indexOf(na) < 0) ia.push(na); });
ia.push(ha.b + ha.hMont); ia.sort(function (ma, na) { return ma - na; });
var ja = 0; for (var ka = 1; ka < ia.length; ka++) ja = Math.max(ja, ia[ka] - ia[ka - 1]);
var la = ha.res.params.espOsbCampo / 1000;
if (ha.osb) { ga.premissa("osb-trava-eixo-fraco", "O OSB pregado (campo a " + ha.res.params.espOsbCampo + " mm) trava o eixo fraco do montante entre os pregos; sem o OSB vale a distância entre bloqueadores.", "premissa RA (EN 1995-1-1 9.2 / NBR 16936); a confirmar com o RT"); return Math.min(la, ja); }
return ja;
}
function J(ga, ha) {
var ia = ga.m, ja = ga.opc, ka = ia.MD, la = ga.perfil(ja.carregamentoGravidade), ma = ga.res(ja.carregamentoGravidade), na = ia.MM.classe2022(ja.classe);
var oa = ha.apoio || 0.038, pa = ha.vao + oa;
pa = Math.min(pa, ha.vao + Math.min(ha.h, 0.10));
var qa = ga.gMad, ra = ha.qG + qa * ha.b * ha.h, sa = ha.qQ;
var ta = ka.vigaFletida({ L: pa, apoios: [0, pa], G: { d: [[0, pa, ra]] }, Q: { d: [[0, pa, sa]] }, b: ha.b, h: ha.h, classe: ja.classe, perfil: la });
var ua = 0; Object.keys(ta.reacoes).forEach(function (La) { ua = Math.max(ua, ja.gamaG * ta.reacoes[La][0] + ja.gamaQ * ta.reacoes[La][1]); });
var va = 1, wa = 0, xa = 0.25 * ma.fc0d * ja.alfaN;
function ya(La) { return (ua / (ha.b * La * oa) / 1e3) / xa; }
for (va = 1; va <= 3; va++) { wa = ya(va); if (wa <= 1 + m) break; }
var za = va > 3 ? 3 : va, Aa = ya(Math.min(va, 3));
var Ba = ha.jackB || 0.038, Ca = ha.jackH || 0.089, Da = Math.max(1, za);
var Ea = ka.compressao2022({ N: ua / Da, Mx: 0, My: 0, b: Ba, h: Ca, L0x: ha.hJack, L0y: Math.min(ha.hJack, ha.Lz || 0.3), classe: ja.classe, perfil: la });
var Fa = 1000 * ha.b * Math.pow(1000 * ha.h, 3) / 12, Ga = 5 * sa * Math.pow(pa * 1000, 4) / (384 * na.Ec0m * Fa), Ha = ha.fragil ? Math.min(pa * 1000 / 500, 15) : pa * 1000 / 300, Ia = Ga / Ha;
var Ja = Math.max(ta.eta, Aa, Ea.eta, Ia);
var Ka = Ja === ta.eta ? (ta.eta === ta.eta_flecha ? "flecha final" : (ta.eta === ta.eta_cisalh ? "cisalhamento" : "flexão")) : (Ja === Aa ? "apoio na ombreira (compressão normal)" : (Ja === Ea.eta ? "compressão do jack" : "flecha da sobrecarga"));
return { eta: Ja, ok: Ja <= 1 + m && wa <= 1 + m, governa: Ka, L: pa, R: ua, nJack: va > 3 ? 4 : va, nJackAdotado: za, apoioOk: va <= 3, viga: ta, jack: Ea, etaApoio: Aa, etaQ: Ia, dQ: Ga, limQ: Ha,
qG: ra, qQ: sa, secao: [ha.b * 1000, ha.h * 1000],
passos: ta.passos.concat(["Apoio (6.3.3): R,d = γg·RG + γq·RQ = " + h(ua, 2) + " kN; σc90 = R/(b·n·38 mm) = " + h(ua / (ha.b * za * oa) / 1e3, 3) + " MPa ≤ " + h(xa, 3) + " MPa (fc90,d = 0,25·fc0,d·αn, αn = " + h(ja.alfaN, 2) + ") → η = " + h(Aa, 3) + " com " + za + " jack(s) por lado" + (va > 3 ? " — NÃO ATENDE com 3" : "") + ".",
"Jack (compressão com estabilidade): " + d(Ea.passos).join(" "),
"Flecha instantânea da sobrecarga (8.2): δ = " + h(Ga, 2) + " mm ≤ " + h(Ha, 2) + " mm → η = " + h(Ia, 3) + "."]) };
}
function K(ga, ha, ia) { return ga.fhPrego(ha, ia); }
function L(ga, ha, ia, ja) {
var ka = ga.m, la = ka.ML, ma = ga.opc.pregoMontante, na = ka.MM.classe2022(ga.opc.classe), oa = K(la, ma.d, na.rhok), pa = la.myRk(ma.d, ma.fu);
var qa = ha.b * 1000, ra = ma.L - qa;
var sa = la.corteSimples(oa, oa, qa, ra, ma.d, pa, 0), ta = ra / ma.d, ua = ga.perfil(ja), va = ha.res.params.pregosPorExtremidade;
var wa = va * ua.kmod * sa.Rk / la.PAR.gamaLig / 1000, xa = ia / wa;
return { eta: xa, ok: xa <= 1 + m && ta >= 12 && va >= 2, nPregos: va, Vd: ia, Rd: wa, RkPrego: sa.Rk, modo: sa.modo, penetracao_d: ta, prego: ma,
passos: ["Prego " + ma.nome + ": fe,k = 0,082·ρk·d^−0,3 = " + h(oa, 2) + " MPa (" + l + " 6.2.5); My,Rk = 0,3·fu·d^2,6 = " + h(pa, 0) + " N·mm (7.1.4); corte simples madeira–madeira, t1 = " + h(qa, 0) + " mm (guia), t2 = " + h(ra, 1) + " mm → Rk = " + h(sa.Rk, 0) + " N por prego (modo " + sa.modo + ", Tab. 18).",
"Penetração = " + h(ta, 1) + "·d " + (ta >= 12 ? "≥ 12·d (7.2)" : "< 12·d (7.2) — NÃO ATENDE") + "; " + va + " pregos por ponta (mínimo 2 pinos, 7.1.1); Rd = n·kmod·Rk/γlig = " + va + "·" + h(ua.kmod, 3) + "·" + h(sa.Rk, 0) + "/" + h(la.PAR.gamaLig, 1) + " = " + h(wa, 3) + " kN (7.1.2); Vk,d = " + h(ia, 3) + " kN → η = " + h(xa, 3) + "."] };
}
function M(ga, ha, ia, ja, ka, la) {
var ma = ga.m, na = ma.ML, oa = ga.opc, pa = ma.MM.classe2022(oa.classe), qa = ga.perfil(la), ra = ga.res(la), sa = null, ta;
for (ta = 0; ta < oa.chumbadorD.length; ta++) {
var ua = oa.chumbadorD[ta], va = 0.082 * (1 - 0.01 * ua) * pa.rhok, wa = na.myRk(ua, oa.chumbadorFub), xa = na.acoMadeiraSimples(va, ha.b * 1000, ua, wa, ua + 1, 0);
var ya = qa.kmod * xa.Rk / na.PAR.gamaLig / 1000, za = na.acoPino(ua, oa.chumbadorFub), Aa = Math.min(ya, za.FvRd);
var Ba = ja > 0 ? ia / ja : ia * 99, Ca = Ba / Aa, Da = za.FtRd > 0 ? ka / za.FtRd : 0;
var Ea = 3 * ua, Fa = Math.PI / 4 * (Ea * Ea - (ua + 1) * (ua + 1)), Ga = ka * 1000 / Fa, Ha = ka > 0 ? Ga / (0.25 * ra.fc0d * oa.alfaN) : 0;
sa = { d: ua, fub: oa.chumbadorFub, Rk: xa.Rk, modo: xa.modo, RdMad: ya, FvRdAco: za.FvRd, FtRdAco: za.FtRd, Vb: Ba, Tb: ka, etaV: Ca, etaT: Da, etaArruela: Ha, nBolts: ja, eta: Math.max(Ca, Da, Ha),
passos: ["Chumbador d = " + ua + " mm, fub = " + oa.chumbadorFub + " MPa (ISO 898-1 cl. 4.6, Tab. 13 de 7.1.9); fe,0,k = 0,082·(1 − 0,01d)·ρk = " + h(va, 2) + " MPa (6.2.5); My,Rk = " + h(wa, 0) + " N·mm (7.1.4).",
"Cisalhamento (7.3, chapa grossa, 7.2 modos c–e): Rk,mad = " + h(xa.Rk, 0) + " N (modo " + xa.modo + "); Rd,mad = kmod·Rk/γlig = " + h(ya, 3) + " kN; aço Fv,Rd = 0,6·fub·As/γM2 = " + h(za.FvRd, 3) + " kN → Rd = " + h(Aa, 3) + " kN; Vd por chumbador = " + h(ia, 2) + "/" + ja + " = " + h(Ba, 2) + " kN → η = " + h(Ca, 3) + ".",
"Tração: Ft,Rd = 0,9·fub·As/γM2 = " + h(za.FtRd, 3) + " kN; Td por chumbador = " + h(ka, 2) + " kN → η = " + h(Da, 3) + "; arruela ∅ 3d (7.1.9): σc90 = " + h(Ga, 3) + " MPa → η = " + h(Ha, 3) + ". Arrancamento do concreto e resistência da fundação: NÃO verificados."] };
if (sa.eta <= 1 + m) break;
}
return sa;
}
function N(ga, ha, ia, ja) {
var ka = ga.m, la = ga.opc, ma = ka.MM.classe2022(la.classe), na = la.prego;
var oa = ha.osbE + Math.min(na.L - ha.osbE, ha.b * 1000);
return ka.WF.premissas({ hParede: ha.H, s: ia / 1000, tChapa: ha.osbE, d: na.d, lp: oa, fu: na.fu, rhoKMad: ma.rhok, rhoMMad: ma.rhom, kmod: ja, gamaM: ka.ML.PAR.gamaLig, reforco: {} });
}
function O(ga) {
var ha = ga.res.deslocU || 0;
return { painel: ga.id, de: 0, ate: ga.L, aberturas: d(ga.res.vaos).map(function (ia) { return [ia.x0 - ha, ia.x1 - ha]; }) };
}
function P(ga, ha, ia, ja, ka) {
var la = ga.m, ma = ga.opc, na = la.WF, oa = ga.perfil("curta"), pa = oa.kmod, qa = { linhas: [], porParede: {}, forcas: {} };
if (!ia.ok) return qa;
var ra = [{ id: "ridge", nome: "ao longo da cumeeira", F: ia.F.ridge, caso: ia.casoRidge, test: function (sa) { return y(sa, ja.R); } },
{ id: "across", nome: "através da cumeeira", F: ia.F.across, caso: ia.casoAcross, test: function (sa) { return z(sa, ja.R); } }];
ra.forEach(function (sa) {
var ta = ha.filter(function (Ca) { return sa.test(Ca) && Ca.osb; }), ua = ha.filter(function (Ca) { return sa.test(Ca) && !Ca.osb; });
var va = ta.map(function (Ca) {
var Da = N(ga, Ca, Ca.res.params.espOsbBorda, pa), Ea = O(Ca), Fa = na.rigidez(Ea, Da).bruto.K_kN_m;
return { p: Ca, K: Fa, P0: Da, pn: Ea };
});
var wa = 0; va.forEach(function (Ca) { wa += Ca.K; });
qa.forcas[sa.id] = { nome: sa.nome, Fk: sa.F, caso: sa.caso, nParedes: ta.length, somaK: wa, semOsb: ua.map(function (Ca) { return Ca.id; }) };
if (!(wa > 0)) { if (sa.F > 0) ga.aviso("Contraventamento " + sa.nome + ": nenhuma parede com OSB e trecho de altura inteira resiste ao vento (F,k = " + h(sa.F, 2) + " kN)."); return; }
var xa = [], ya = sa.id === "ridge" ? ja.S : ja.R;
va.forEach(function (Ca) {
var Da = Ca.p.cx * ya[0] + Ca.p.cz * ya[1], Ea = null;
xa.forEach(function (Fa) { if (Math.abs(Fa.c - Da) < 0.5) Ea = Fa; });
if (!Ea) { Ea = { c: Da, paredes: [], K: 0 }; xa.push(Ea); }
Ea.paredes.push(Ca.p.id); Ea.K += Ca.K; Ca.linha = Ea;
});
xa.sort(function (Ca, Da) { return Ca.c - Da.c; });
var za = ya[0] ? ja.caixa.x0 : ja.caixa.z0, Aa = ya[0] ? ja.caixa.x1 : ja.caixa.z1, Ba = 0;
xa.forEach(function (Ca, Da) { var Ea = Da === 0 ? za : (xa[Da - 1].c + Ca.c) / 2, Fa = Da === xa.length - 1 ? Aa : (Ca.c + xa[Da + 1].c) / 2; Ca.trib = Math.max(0, Fa - Ea); Ba += Ca.trib; });
xa.forEach(function (Ca, Da) {
Ca.fRig = Ca.K / wa; Ca.fFlex = Ba > 0 ? Ca.trib / Ba : Ca.fRig; Ca.fUsada = Math.max(Ca.fRig, Ca.fFlex);
qa.linhas.push({ id: sa.id + "-L" + (Da + 1), direcao: sa.id, nome: sa.nome, c: g(Ca.c, 3), paredes: Ca.paredes, K_kN_m: g(Ca.K, 1), larguraInfluencia_m: g(Ca.trib, 3), Fk_rigido_kN: sa.F * Ca.fRig, Fk_flexivel_kN: sa.F * Ca.fFlex,
criterio: Ca.fFlex > Ca.fRig + 1e-12 ? "diafragma flexível (área de influência)" : "diafragma rígido (rigidez)", Fk_kN: sa.F * Ca.fUsada, Fd_kN: ma.gamaQ * sa.F * Ca.fUsada });
});
va.forEach(function (Ca) {
var Da = Ca.p, Ea = sa.F * Ca.linha.fUsada * Ca.K / Ca.linha.K, Fa = ma.gamaQ * Ea, Ga = na.resistencia(Ca.pn, Ca.P0), Ha = na.trechos(Ca.pn, Ca.P0);
var Ia = sa.F > 0 ? (sa.id === "ridge" ? ia.Fbase.ridge : ia.Fbase.across) / sa.F : 1;
qa.porParede[Da.id] = { direcao: sa.id, K: Ca.K, Fk: Ea, Vd: Fa, VdBase: Fa * Math.max(1, Ia), criterio: Ca.linha.fFlex > Ca.linha.fRig + 1e-12 ? "flexível" : "rígido", trechos: Ha, P0: Ca.P0, pn: Ca.pn, FvRdModelo: Ga.FvRd_kN };
});
});
return qa;
}
function Q(ga, ha, ia, ja, ka) {
var la = ga.m, ma = ga.opc, na = la.WF, oa = [], pa = null, qa;
var ra = ha.res.params.espOsbBorda, sa = ma.espacamentosPrego.filter(function (Da) { return Da < ra - 1e-9; });
sa.unshift(ra); sa.sort(function (Da, Ea) { return Ea - Da; });
for (qa = 0; qa < sa.length; qa++) {
var ta = sa[qa], ua = N(ga, ha, ta, ka), va = na.resistencia(ia.pn, ua), wa = na.trechos(ia.pn, ua);
var xa = wa.map(function (Da) { return na.kTrecho(Da.b, ua, { h: ha.H, s: ta / 1000, faces: 1 }); }), ya = 0; xa.forEach(function (Da) { ya += Da; });
var za = va.bruto.FvRd_kN > 0 ? ia.Vd / va.bruto.FvRd_kN : 99, Aa = 0;
wa.forEach(function (Da, Ea) { var Fa = ya > 0 ? ia.Vd * xa[Ea] / ya : 0, Ga = Da.FvRd_kN > 0 ? Fa / Da.FvRd_kN : 99; if (Ga > Aa) Aa = Ga; });
var Ba = Math.max(za, Aa), Ca = { s: ta, FvRd: va.bruto.FvRd_kN, eta: Ba, P0: ua, trechos: wa, Kt: xa, sK: ya };
oa.push(Ca);
if (!pa && Ba <= 1 + m) pa = Ca;
}
return { tentativas: oa, escolha: pa || oa[oa.length - 1], atende: !!pa };
}
function R(ga, ha, ia) {
var ja = ga.m, ka = ga.opc, la = r(ka), ma = ja.MM.classe2022(ka.classe), na = [], oa = { id: ha.id, tipo: ha.tipoId, ext: ha.ext, osb: ha.osb, L: ha.L, H: ha.H, modelo: { secao: ha.sec.slice(), espac: ha.espac } };
ha.fragil = ka.revestimento === "fragil" ? true : (ka.revestimento === "naoFragil" ? false : ha.fragilAuto);
var pa = ia.cadeia, qa = ia.trib[ha.id] || 0, ra = ia.tribPav[ha.id] || 0, sa = ia.cob, ta = ia.pav, ua = ia.vento, va = D(ga, ha);
oa.pesoParede = va;
var wa = va.total * ha.H;
var xa = sa ? (sa.gPlano + e(sa.forro, 0) + e(ka.estruturaCobertura, 0) + e(sa.estrutura, 0)) * qa : 0, ya = sa ? (sa.sc != null ? sa.sc : ka.sobrecargaCobertura) * qa + (sa && sa.scForro ? sa.scForro * qa : 0) : 0;
var za = ta ? e(ta.g, 0) * ra : 0, Aa = ta ? e(ta.q, 0) * ra : 0;
var Ba = ua && ua.ok && sa ? ua.succaoCobertura * qa : 0;
oa.cargas = { tribCob: qa, tribPav: ra, Gcob: xa, Gpav: za, Sc: ya + Aa, Upl: Ba, pesoParedeTopo: wa, perm: xa + za, variavel: ya + Aa };
var Ca = xa + za, Da = ya + Aa;
var Ea = ha.ext && ua && ua.ok ? (y(ha, ia.geo.R) ? ua.pFace.lateral : ua.pFace.oitao) : 0;
oa.vento = { pv: Ea, aplicavel: !!(ha.ext && ua && ua.ok) };
if (!ha.ext) ga.naoVerificado("vento-parede-interna", "Parede interna: pressão do vento e ação horizontal mínima de divisória não verificadas (a NBR 6123 não dá coeficiente para parede interna; a NBR 6120:2019 não fixa carga lateral de divisória) — o RT define.");
var Fa = I(ga, ha), Ga = [], Ha, Ia;
var Ja = 0; pa.forEach(function (Ta, Ua) { if (Ta.h === ha.sec[1]) Ja = Ua; });
var Ka = [600, 400, 300].filter(function (Ta) { return Ta <= ha.espac + 1e-9; }); if (Ka.indexOf(ha.espac) < 0) Ka.unshift(ha.espac); Ka.sort(function (Ta, Ua) { return Ua - Ta; });
for (Ha = Ja; Ha < pa.length; Ha++) for (Ia = 0; Ia < Ka.length; Ia++) Ga.push({ h: pa[Ha].h, compra: pa[Ha].compra, espac: Ka[Ia], custo: ha.sec[0] * pa[Ha].h / Ka[Ia], isModelo: pa[Ha].h === ha.sec[1] && Ka[Ia] === ha.espac });
Ga.sort(function (Ta, Ua) { return Ta.custo - Ua.custo || Ta.h - Ua.h; });
function La(Ta) {
var Ua = Ta.espac / 1000, Va = (Ca + wa) * Ua, Wa = Da * Ua, Xa = Ba * Ua;
return H(ga, { b: ha.sec[0] / 1000, h: Ta.h / 1000, L: ha.hMont, Lz: Fa, trib: Ua, N: { G: Va, Sc: Wa, U: Xa }, pv: Ea, fragil: ha.fragil });
}
var Ma = La({ h: ha.sec[1], espac: ha.espac }), Na = null;
Ga.forEach(function (Ta) { if (!Na) { var Ua = La(Ta); if (Ua.eta <= 1 + m) { Na = { c: Ta, v: Ua }; } } });
var Oa = Ga.slice(0, 40).length;
oa.montante = { modelo: { secao: ha.sec.slice(), espac: ha.espac, eta: Ma.eta, ok: Ma.ok, v: Ma },
calculado: Na ? { secao: [ha.sec[0], Na.c.h], compra: Na.c.compra, espac: Na.c.espac, eta: Na.v.eta, ok: true, v: Na.v, mudou: !Na.c.isModelo } : null, travamentoFraco: Fa, hMont: ha.hMont, candidatos: Oa, trib: ha.espac / 1000 };
if (!Na) ga.aviso("Parede " + ha.id + ": nenhum montante do catálogo (até 38×" + pa[pa.length - 1].h + " a " + Ka[Ka.length - 1] + " mm) atende — rever carga, altura ou travamento.");
var Pa = Na ? Na.c : { h: ha.sec[1], espac: ha.espac };
oa.reis = [];
d(ha.res.vaos).forEach(function (Ta) {
var Ua = Ta.x1 - Ta.x0, Va = Pa.espac / 2000 + Ua / 2, Wa = (Ca + wa) * (Pa.espac / 1000 / 2), Xa = Da * Pa.espac / 2000, Ya = Ba * Pa.espac / 2000;
var Za = null, _a;
for (_a = 1; _a <= 3 && !Za; _a++) {
var $a = H(ga, { b: ha.sec[0] / 1000, h: Pa.h / 1000, L: (ha.reiComp && ha.reiComp[String(Ta.id)]) || ha.hMont, Lz: Fa, trib: Va / _a, N: { G: Wa / _a, Sc: Xa / _a, U: Ya / _a }, pv: Ea, fragil: ha.fragil });
if ($a.eta <= 1 + m) Za = { n: _a, v: $a };
}
oa.reis.push({ vao: Ta.id, comp: (ha.reiComp && ha.reiComp[String(Ta.id)]) || ha.hMont, vaoLivre: Ua, tribRei: Va, nReis: Za ? Za.n : 4, ok: !!Za, eta: Za ? Za.v.eta : null, v: Za ? Za.v : null });
});
oa.vergas = [];
d(ha.res.vaos).forEach(function (Ta, Ua) {
var Va = Ta.x1 - Ta.x0, Wa = d(ha.res.vergas).filter(function (lb) { return String(lb.vao) === String(Ta.id); })[0] || { pecas: 2, secao: [38, 140] };
var Xa = ha.empena ? d(ha.empena.vaos).filter(function (lb) { return String(lb.id) === String(Ta.id); })[0] : null;
var Ya = Wa.pecas || 2, Za = Ya * ha.sec[0] / 1000, _a = (Xa ? Xa.topoMin : ha.H - 2 * ha.b) - Ta.y1, $a = Ta.y1 - ha.b;
if (Xa && Xa.interfere) {
ga.pendencia("parede " + ha.id + ", vão " + Ta.id + ": o topo da verga (" + h(Xa.topoVerga, 2) + " m) interfere com a guia superior inclinada (face de baixo a " + h(Xa.topoMin, 2) + " m no ponto mais baixo sobre o vão): verga, jacks e cripples NÃO verificados — baixar o vão ou rever o telhado");
ga.naoVerificado("verga-topo-inclinado-" + ha.id + "-" + Ta.id, "Parede " + ha.id + ", vão " + Ta.id + ": a verga não cabe sob a guia superior inclinada (espaço livre " + h(_a, 3) + " m): a verificação da verga e dos jacks NÃO foi concluída; o RT define.");
}
var ab = Ca + va.total * Math.max(0, ha.H - Ta.y1), bb = Da;
var cb = 0; pa.forEach(function (lb, mb) { if (lb.h === Wa.secao[1]) cb = mb; });
var db = Wa.secao[1], eb = J(ga, { vao: Va, b: Za, h: db / 1000, qG: ab, qQ: bb, hJack: $a, Lz: Fa, fragil: ha.fragil });
var fb = null, gb, hb = null;
for (gb = 0; gb < pa.length; gb++) {
var ib = pa[gb].h; if (ib < db) continue;
var jb = J(ga, { vao: Va, b: Za, h: ib / 1000, qG: ab, qQ: bb, hJack: $a, Lz: Fa, fragil: ha.fragil }); hb = { k: gb, rv: jb };
if (jb.ok) { fb = { k: gb, rv: jb }; break; }
}
var kb = fb || hb;
oa.vergas.push({ vao: Ta.id, vaoLivre: Va, pecas: Ya, disponivel: _a, interferenciaTopo: !!(Xa && Xa.interfere), tabela: { secao: [ha.sec[0], db], eta: eb.eta, ok: eb.ok, v: eb },
calculada: { secao: [ha.sec[0], pa[kb.k].h], compra: pa[kb.k].compra, eta: kb.rv.eta, ok: !!fb, cabe: pa[kb.k].h / 1000 <= _a + 1e-9, v: kb.rv, mudou: pa[kb.k].h !== db },
jacks: kb.rv.nJackAdotado, jacksModelo: 1 });
if (!fb) ga.aviso("Parede " + ha.id + ", vão " + Ta.id + ": nenhuma verga do catálogo atende com " + h(ab, 2) + " kN/m permanente + " + h(bb, 2) + " kN/m de sobrecarga.");
else if (pa[kb.k].h / 1000 > _a + 1e-9) ga.aviso("Parede " + ha.id + ", vão " + Ta.id + ": a verga calculada (38×" + pa[kb.k].h + ") não cabe sob a guia (" + h(_a * 1000, 0) + " mm livres): baixar o vão ou reduzir a carga.");
});
var Qa = ka.gamaQ * Ea * (Pa.espac / 1000) * ha.hMont / 2;
var Ra = L(ga, ha, Qa, "curta");
var Sa = Math.max(0, (ka.gamaQ * Ba - ka.gamaGfav * (Ca + wa)) * (Pa.espac / 1000));
oa.ligacoes = { montanteGuia: Ra, T_montante_kN: Sa };
if (Sa > 0) ga.naoVerificado("ancoragem-montante", "Ancoragem do montante à tração (força T,d por montante informada no resultado): pregação de topo não resiste à sucção — conectores metálicos (cinta/cantoneira) dimensionados com o fabricante.");
oa.eta = j([oa.montante.calculado ? oa.montante.calculado.eta : Ma.eta, Ra.eta]);
return oa;
}
function S(ga) {
var ha = ga.cobertura; if (!o(ha)) return null;
var ia = e(ha.g, null); if (ia == null) return null;
var ja = e(ha.inclPct, 0), ka = ja > 0 ? Math.cos(Math.atan(ja / 100)) : 1;
return { tipo: ha.tipo || "T2", g: ia, gPlano: ia / ka, forro: e(ha.forro, 0), estrutura: e(ha.estrutura, 0), sc: ha.sc != null ? e(ha.sc, 0.5) : null, scForro: e(ha.scForro, 0), inclPct: ja, beiral: e(ha.beiral, 0), hBeiral: e(ha.hBeiral, 0) > 0 ? e(ha.hBeiral, 0) : null, ladoAlto: ha.ladoAlto === "direita" ? "direita" : (ha.ladoAlto === "esquerda" ? "esquerda" : null), ladoAltoFonte: ha.ladoAlto === "direita" || ha.ladoAlto === "esquerda" ? (ha.ladoAltoFonte || "manual") : "padrão", beiralOitao: ha.beiralOitao != null ? e(ha.beiralOitao, 0) : null, oitao: o(ha.oitao) ? ha.oitao : null, eixoCumeeira: ha.eixoCumeeira || null, fonte: ha.fonte || "informada" };
}
function T(ga, ha) {
var ia = b("MadCobertura", "./madcobertura.js"), ja = d(ga && ga.telhados);
if (!ia || !ja.length) return null;
var ka = ja[0], la = ia.lerTelhado(ga, ka.id);
if (!la || !la.ok) return { erro: la && la.motivo ? la.motivo : "telhado não lido" };
var ma = ia.modeloMadeira("tesoura", la), na = ia.trama(la, ma), oa = ia.pesos(la, na);
var pa = typeof la.beiral === "number" ? la.beiral : (la.beiral && la.beiral.eave && la.beiral.eave.length ? la.beiral.eave[0] : 0);
var qa = la.beiral && la.beiral.gable && la.beiral.gable.length ? la.beiral.gable[0] : null;
var ra = { tipo: la.tipo, g: oa.total, inclPct: la.incl, beiral: pa, beiralOitao: qa, hBeiral: la.peDireito > 0 ? la.peDireito : null, eixoCumeeira: la.eixoA === "x" || la.eixoA === "z" ? la.eixoA : null, fonte: "telhado " + ka.id + " do modelo (MadCobertura.pesos: " + d(oa.fontes).join("; ") + ")" };
if (la.tipo === "T1" && d(la.eave).length && d(la.contorno).length === 4 && (la.eixoA === "x" || la.eixoA === "z")) {
var sa = la.eave[0], ta = la.contorno[sa], ua = la.contorno[(sa + 1) % 4], va = la.eixoA === "x" ? 1 : 0, wa = 0;
la.contorno.forEach(function (za) { wa += za[va] / 4; });
var xa = (ta[va] + ua[va]) / 2;
if (Math.abs(xa - wa) > 0.05) { ra.ladoAlto = xa < wa ? "direita" : "esquerda"; ra.ladoAltoFonte = "modelo"; }
}
if (ha) for (var ya in ha) if (Object.prototype.hasOwnProperty.call(ha, ya) && ha[ya] != null) { ra[ya] = ha[ya]; if (ya === "ladoAlto") ra.ladoAltoFonte = "manual"; }
return ra;
}
function U(ga) {
var ha = c(); ga = ga || {};
var ia = ["MM", "MD", "ML", "WF", "W"].filter(function (Ta) { return !ha[Ta]; });
if (ia.length) return { ok: false, motivo: "Motores não carregaram: " + ia.join(", "), preliminar: true, paredes: {}, premissas: [], naoVerificado: [], avisos: [] };
var ja = p(n, ga.opc || ga.opcoes || {}), ka = new q(ja, ha), la = ga.estado || { caixas: [] }, ma = ga.vaos || {};
var na = {}; Object.keys(ga.opc || ga.opcoes || {}).forEach(function (Ta) { na[Ta] = (ga.opc || ga.opcoes)[Ta]; });
if (!o(ja.cobertura) && d(la.telhados).length) { var oa = T(la, null); if (oa && !oa.erro) { ja.cobertura = oa; na.cobertura = oa; } else if (oa) ka.aviso("Cobertura do modelo não lida: " + oa.erro); }
try { ha.MM.classe2022(ja.classe); } catch (Ta) { return { ok: false, motivo: Ta.message, preliminar: true, paredes: {}, premissas: [], naoVerificado: [], avisos: [] }; }
var pa = ha.MM.classe2022(ja.classe);
ka.premissa("classe", "Classe de resistência do Pinus autoclavado: " + ja.classe.replace("peca:", "") + " (fc0,k " + pa.fc0k + ", fm,k " + pa.fmk + ", fv,k " + pa.fvk + ", fc90,k " + pa.fc90k + ", E0,med " + pa.Ec0m + " MPa). O catálogo Nibra não informa classe: é a premissa do MadWoodFrame. CONDICIONADA ao certificado de classificação do lote entregue (NBR 7190-2): sem ele a classe não vale.", l + " 5.7.1, Tab. 3 (peças estruturais, 7190-4)");
ka.premissa("umidade", "Classe de umidade " + ja.umidade + " (kmod2 " + (ja.umidade === 2 ? "0,90" : (ja.umidade === 3 ? "0,80" : "da Tab. 5")) + "): " + (ja.umidade === 2 ? "decisão do RT para parede protegida (externa com revestimento ventilado); a classe 3 é a opção." : "opção escolhida (o padrão declarado é a classe 2, parede protegida)."), l + " 5.5 (Tab. 1) e 5.8.4.2 (Tab. 5)");
ka.premissa("combinacoes", "Combinações últimas da NBR 8681:2003 (γ 1,4; ψ0 0,7 sobrecarga e 0,6 vento): a 8681:2025 está vigente e não foi conferida.", "NBR 8681:2003; como MadDimensionar.combinacoes");
ka.premissa("duracao", "Sobrecarga como classe de carregamento 'longa duração' (kmod1 0,70); vento como 'curta duração' (0,90).", l + " 5.8.4.1, Tab. 4 (a classe é a da variável principal)");
ka.premissa("pregos-osb", "Painel de OSB pregado pelo EN 1995-1-1 (9.2.4.2 e 8.3.1.1, via MadWoodFrame) como REFERÊNCIA COMPLEMENTAR, com kmod e γlig da NBR 7190-1:2022 aplicados (a 6.2.5 declara que suas expressões de embutimento não valem para OSB/compensado). G da chapa 500 MPa e ρk 400 kg/m³ são premissas do MadWoodFrame (o catálogo não informa). Premissa para o RT confirmar.", "EN 1995-1-1:2004; NBR 7190-1:2022 6.2.5 e 7.1.2");
ka.premissa("redrigidez", "Rigidez do painel com redução de 50 % pela folga das ancoragens e ligações; distribuição do vento entre as linhas pela rigidez, diafragma rígido, sem torção.", "premissa do MadWoodFrame (paineis_travamento.py)");
var qa = F(ha);
var ra = ma, sa = [], ta = [];
d(la.caixas).forEach(function (Ta) {
if (!ha.W.ehWf(Ta)) return;
var Ua = ra[Ta.id] ? d(ra[Ta.id].aceitos) : [], Va = u(Ta, Ua, ha);
if (!Va.ok) { ta.push("Parede " + Va.id + ": " + Va.motivo); return; }
sa.push(Va);
});
if (!sa.length) return { ok: false, motivo: "Não há parede de Wood Frame no modelo.", preliminar: true, paredes: {}, premissas: ka.premissas, naoVerificado: [], avisos: ta };
var ua = S(ja), va = o(ja.pavimento) ? ja.pavimento : null, wa = w(sa, ua);
ka.gMad = (pa.rhom || pa.rhok / 0.83) * k / 1000;
if (!ua) { ka.pendencia("cobertura não informada no modelo (sem telhado desenhado nem opc.cobertura: sem cargas de telhado/forro e sem sucção)"); ka.naoVerificado("cobertura", "Cargas de telhado, forro e estrutura da cobertura: cobertura NÃO informada — as paredes foram verificadas só com peso próprio, sobrecarga zero e sem sucção (informe opc.cobertura)."); }
else {
ka.premissa("cobertura-g", "Peso da telha + trama (" + h(ua.g, 2) + " kN/m² de água) e forro (" + h(ua.forro, 2) + " kN/m²) vêm do módulo da cobertura (" + ua.fonte + "); peso das tesouras/terças " + (e(ja.estruturaCobertura, 0) + ua.estrutura > 0 ? "informado" : "NÃO informado (0)") + ".", "MadCobertura.pesos / informado");
ka.premissa("sobrecarga-cobertura", "Sobrecarga de cobertura " + h(ua.sc != null ? ua.sc : ja.sobrecargaCobertura, 2) + " kN/m² (NBR 6120:2019 6.4: 0,25 a 0,50 kN/m² conforme a inclinação; adotado o máximo, a favor); 7190-1 10.2.1 exige no mínimo 0,25 kN/m² em projeção horizontal.", "NBR 6120:2019 6.4; " + l + " 10.2.1");
ka.premissa("apoio-cobertura", "A cobertura apoia nas paredes externas paralelas à cumeeira (largura de influência = meia distância entre as linhas de apoio + beiral); o oitão não recebe reação de telhado (tesoura de extremidade sobre a parede lateral). A ligação telhado–parede NÃO é verificada aqui.", "premissa RA");
ka.naoVerificado("ligacao-cobertura", "Ligação da cobertura com a parede (cinta, cantoneira, parafuso de topo): vem do módulo da cobertura; aqui só a força de arrancamento entra no hold-down e na ancoragem do montante.");
}
if (va) { ka.premissa("pavimento", "Pavimento sobre a parede com g = " + h(e(va.g, 0), 2) + " e q = " + h(e(va.q, 0), 2) + " kN/m² informados (NBR 6120:2019 Tab. 10 define o q; não há default).", "informado"); }
if (ua && !C(ua) && sa.some(function (Ta) { return Ta.estrutural && !y(Ta, wa.R); })) ka.pendencia("oitão sem informação da cobertura (espaçamento das tesouras ou vão das terças apoiadas na empena): largura de influência do oitão = 0 (cobertura.oitao)");
var xa = sa.filter(function (Ta) { return Ta.estrutural && !Ta.ext; }).map(function (Ta) { return Ta.id; });
if (xa.length) { ka.pendencia("vento em parede interna portante (" + xa.join(", ") + ") não verificado"); }
var ya = wa.hBeiral, za = ua && ua.hBeiral > 0 ? ua.hBeiral : null, Aa = !!(ua && ua.tipo === "T1");
if (Aa) {
var Ba = sa.filter(function (Ta) { return Ta.ext && y(Ta, wa.R); }), Ca = Ba.length ? Math.min.apply(null, Ba.map(function (Ta) { return Ta.H; })) : ya;
wa.hBeiral = za || Ca;
ka.pendencia("vento de telhado de 1 água: confirmar RT (Tab. 6 da NBR 6123 sem vento oblíquo; lado alto '" + (ua.ladoAlto || "esquerda") + "' adotado (fonte: " + (ua.ladoAltoFonte || "padrão") + (ua.ladoAltoFonte === "modelo" ? " — oposto à parede onde a água cai" : "") + "); parede alta = beiral baixo + b·tg θ)");
} else if (za) {
if (Math.abs(za - ya) / Math.max(za, ya) > 0.10) ka.pendencia("altura do beiral do telhado (" + h(za, 2) + " m) difere em mais de 10 % da maior parede (" + h(ya, 2) + " m): conferir o pé-direito");
wa.hBeiral = Math.max(za, ya);
}
if (sa.some(function (Ta) { return Ta.empena; })) {
ka.premissa("empena", "Parede com EMPENA (topo inclinado seguindo o telhado: " + sa.filter(function (Ta) { return Ta.empena; }).map(function (Ta) { return Ta.id; }).join(", ") + "): o montante é verificado pelo comprimento do MAIS LONGO da parede (a favor da segurança) e o peso próprio do montante crítico usa a altura máxima (o do restante da parede, a área real sob o topo); o vento usa a altura máxima. As ombreiras-rei levam o comprimento real de cada uma. O oitão passa a ser a própria parede recortada; a ligação da cobertura com a guia inclinada não é verificada aqui.", "premissa RA (fase 2C)");
}
var Da = E(ka, wa, ua, sa);
if (!Da.ok) ka.naoVerificado("vento", "Vento NBR 6123: " + Da.motivo + " — flexão do montante, flecha, contraventamento, hold-down e chumbador NÃO verificados para a ação horizontal.");
else {
ka.premissa("vento-envolvente", "Pressão do vento na face = a maior |p| entre todos os casos e zonas da face (lateral ou oitão), com o cpi mais nocivo; sem redução por zona local. V0 " + h(Da.v0, 0) + " m/s, categoria " + Da.categoria + ", S1 " + h(Da.s1.valor, 2) + ", grupo S3 " + Da.grupoTexto + " (do cadastro da obra).", "NBR 6123 (" + Da.edicao + ")");
if (Da.avisoS3) ka.premissa("vento-s3-1988", Da.avisoS3, "NBR 6123:1988 e NBR 6123:2023");
ka.premissa("vento-topo", "Força no topo das paredes contraventantes = vento da MEIA altura das paredes (a metade de baixo vai direto à fundação) + triângulo do oitão (pressão média da face × área acima do beiral) + componente horizontal das águas (p·A·tg θ); a base (chumbadores) leva a altura inteira. O quadro tem altura constante: o oitão triangular não é modelado como parede.", "premissa RA; NBR 6123 Tab. 4 e 5");
ka.naoVerificado("torcao", "Torção por excentricidade do vento (6.6 da NBR 6123) e momento de tombamento global da edificação: não considerados na distribuição entre as linhas.");
}
var Ea = A(sa, wa, ua, true), Fa = va ? A(sa, wa, null, false) : {};
var Ga = { cadeia: qa, trib: Ea, tribPav: Fa, cob: ua, pav: va, vento: Da, geo: wa };
var Ha = {};
sa.forEach(function (Ta) {
try { Ha[Ta.id] = R(ka, Ta, Ga); } catch (Ua) { ta.push("Parede " + Ta.id + ": " + (Ua && Ua.message ? Ua.message : Ua)); }
});
var Ia = { };
var Ja = P(ka, sa.filter(function (Ta) { return Ha[Ta.id]; }), Da, wa, Ia), Ka = ka.perfil("curta"), La = ka.perfil(ja.carregamentoGravidade);
sa.forEach(function (Ta) {
var Ua = Ha[Ta.id]; if (!Ua) return;
var Va = Ja.porParede[Ta.id];
if (!Va) { Ua.contraventamento = { contribui: false, motivo: !Ta.osb ? "sem chapa de OSB: não contraventa" : (Da.ok ? "sem trecho de altura inteira com largura ≥ H/4" : "vento não calculado") }; return; }
var Wa = Q(ka, Ta, Va, Ia, Ka.kmod), Xa = Wa.escolha, Ya = Wa.tentativas[0];
var Za = Ta.res.deslocU || 0, _a = Xa.trechos, $a = Xa.sK, ab = [];
var bb = (Ua.cargas.perm + Ua.cargas.pesoParedeTopo), cb = W(ja, Ua.cargas.Upl);
var db = ha.W.posChumbadores(Ta.res);
_a.forEach(function (mb, nb) {
var ob = $a > 0 ? Va.Vd * Xa.Kt[nb] / $a : 0, pb = Math.max(0.2, mb.b - Ta.sec[0] / 1000), qb = ob * Ta.H;
var rb = bb * mb.b - cb * mb.b;
var sb = ja.gamaG * bb + ja.gamaQ * ja.psi0Q * Ua.cargas.variavel;
var tb = (qb - 0.5 * rb * mb.b) / pb, ub = 0;
var vb = (Ua.montante.calculado ? Ua.montante.calculado.secao[1] : Ta.sec[1]) / 1000, wb = ka.res("curta"), xb = 0.25 * wb.fc0d * ja.alfaN, yb = 0, zb = [], Ab = [], Bb = 0, Cb = 0, Db = 0;
db.forEach(function (Eb) { if (Eb >= mb.de - 1e-6 && Eb <= mb.ate + 1e-6) yb++; });
[0, 1].forEach(function (Eb) {
var Fb = d(Ta.res.pecas).filter(function (Kb) {
if (Kb.grupo !== "madeira" || !/^(montante-extremo|montante-canto|montante-encontro|ombreira-)/.test(Kb.tipo)) return false;
var Lb = Kb.u0 - Za, Mb = Kb.u1 - Za;
return Eb === 0 ? (Mb > mb.de + 1e-6 && Lb < mb.de + 0.12) : (Lb < mb.ate - 1e-6 && Mb > mb.ate - 0.12);
}).length;
Fb = Math.max(1, Fb); zb.push(Fb);
function Gb(Kb) {
var Lb = (Ua.montante.calculado ? Ua.montante.calculado.espac : Ta.espac) / 2000 + Kb * Ta.sec[0] / 1000, Mb = qb / pb + sb * Lb;
var Nb = ka.m.MD.compressao2022({ N: Mb / Kb, Mx: 0, My: 0, b: Ta.sec[0] / 1000, h: vb, L0x: Ta.hMont, L0y: Ua.montante.travamentoFraco, classe: ja.classe, perfil: Ka });
var Ob = Mb / (Kb * (Ta.sec[0] / 1000) * vb) / 1e3;
return { C: Mb, eta: Math.max(Nb.eta, Ob / xb), etaComp: Nb.eta, etaApoio: Ob / xb };
}
var Hb = Gb(Fb), Ib = Hb, Jb = Fb;
while (Ib.eta > 1 + m && Jb < 4) { Jb++; Ib = Gb(Jb); }
Ab.push(Jb);
if (Hb.eta > Cb) Cb = Hb.eta; if (Ib.eta > Bb) Bb = Ib.eta; if (Ib.etaApoio > Db) Db = Ib.etaApoio; if (Ib.C > ub) ub = Ib.C;
});
ab.push({ de: mb.de, ate: mb.ate, b: mb.b, c: mb.c, V: ob, M: qb, T: tb, C: ub, nEnd: zb, nEndReq: Ab, nChumb: yb, etaC: Bb, etaCModelo: Cb, etaApoio: Db, hd: tb > 0.05, FvRd: mb.FvRd_kN, etaV: mb.FvRd_kN > 0 ? ob / mb.FvRd_kN : 99 });
});
var eb = null; ab.forEach(function (mb) { var nb = mb.nChumb > 0 ? mb.V / mb.nChumb : mb.V * 99; if (!eb || nb > eb.v) eb = { v: nb, s: mb }; });
var fb = Math.max(0, -(bb - cb)) * Math.min(ja.chumbadorMaxEsp, Ta.L);
var gb = Va.Vd > 0 ? Va.VdBase / Va.Vd : 1, hb = eb ? M(ka, Ta, eb.s.V * gb, Math.max(eb.s.nChumb, 0), fb, "curta") : null;
var ib = 0; ab.forEach(function (mb) { if (mb.T > ib) ib = mb.T; });
var jb = { ini: 0, fim: 0 }; if (ab.length) { jb.ini = Math.max(0, ab[0].de < 0.12 ? ab[0].T : 0); var kb = ab[ab.length - 1]; jb.fim = Math.max(0, Math.abs(kb.ate - Ta.L) < 0.12 ? kb.T : 0); }
var lb = Math.max(Ya.eta, 0);
Ua.contraventamento = { contribui: true, direcao: Va.direcao, K: Va.K, Fk: Va.Fk, Vd: Va.Vd, VdBase: Va.VdBase, criterio: Va.criterio, FvRdModelo: Ya.FvRd, etaModelo: Ya.eta, espModelo: Ya.s,
pregoBorda: { s: Xa.s, FvRd: Xa.FvRd, eta: Xa.eta, atende: Wa.atende, prego: ja.prego, tentativas: Wa.tentativas.map(function (mb) { return { s: mb.s, FvRd: mb.FvRd, eta: mb.eta }; }) },
trechos: ab, hdMax: ib, hdPontas: jb, chumbador: hb, etaC: j(ab.map(function (mb) { return mb.etaC; })), eta: Math.max(Xa.eta, j(ab.map(function (mb) { return mb.etaC; })), hb ? hb.eta : 0) };
Ua.eta = Math.max(Ua.eta, Ua.contraventamento.eta);
if (!Wa.atende) ka.aviso("Parede " + Ta.id + ": nem com prego de borda a " + ja.espacamentosPrego[ja.espacamentosPrego.length - 1] + " mm o painel resiste ao vento (η " + h(Xa.eta, 2) + ") — OSB nas duas faces, mais paredes contraventantes ou trecho cheio maior.");
});
var Ma = 0, Na = 0, Oa = 0, Pa = [];
Object.keys(Ha).forEach(function (Ta) {
var Ua = Ha[Ta], Va = false, Wa = false;
var Xa = Ua.montante.modelo; if (!Xa.ok) Wa = true; if (!Ua.montante.calculado) Va = true;
Ua.vergas.forEach(function (Ya) { if (!Ya.tabela.ok || !Ya.tabela.v.apoioOk) Wa = true; if (!Ya.calculada.ok || !Ya.calculada.cabe) Va = true; });
Ua.reis.forEach(function (Ya) { if (!Ya.ok) Va = true; });
if (Ua.contraventamento && Ua.contraventamento.contribui) { if (Ua.contraventamento.etaModelo > 1 + m || Ua.contraventamento.trechos.some(function (Ya) { return Ya.etaCModelo > 1 + m; })) Wa = true; if (Ua.contraventamento.trechos.some(function (Ya) { return Ya.etaC > 1 + m; })) Va = true; if (!Ua.contraventamento.pregoBorda.atende) Va = true; }
if (!Ua.ligacoes.montanteGuia.ok) Va = true;
Ua.reprovaModelo = Wa; Ua.semSolucao = Va; if (Wa) { Ma++; Pa.push(Ta); } if (Va) Na++;
Oa = Math.max(Oa, Ua.eta, Xa.eta);
});
var Qa = ka.premissas.filter(function (Ta) { return !Ta.confirmada; }), Ra = [];
if (Ma) Ra.push(Ma + " parede(s) do modelo reprovam na verificação (seção/espaçamento/prego do modelo diferem do calculado): " + Pa.join(", "));
if (Na) Ra.push(Na + " parede(s) sem solução no catálogo");
if (Qa.length) Ra.push(Qa.length + " premissa(s) sem confirmação do RT");
if (ka.nv.some(function (Ta) { return Ta.id === "vento"; })) Ra.push("vento não calculado");
ka.pend.forEach(function (Ta) { Ra.push(Ta); });
var Sa = Ja.linhas;
return V({ ok: true, versao: 1, norma: l, preliminar: Ra.length > 0, motivosPreliminar: Ra, opc: { classe: ja.classe, umidade: ja.umidade, prego: ja.prego, pregoMontante: ja.pregoMontante }, classe: { id: ja.classe, nome: pa.nome, fc0k: pa.fc0k, fmk: pa.fmk, fvk: pa.fvk, fc90k: pa.fc90k, Ec0m: pa.Ec0m, E005: pa.E005, rhok: pa.rhok, rhom: pa.rhom },
combinacoes: r(ja).map(function (Ta) { return { id: Ta.id, nome: Ta.nome, car: Ta.car, txt: Ta.txt, kmod: Ka && Ta.car === "curta" ? Ka.kmod : La.kmod }; }),
geometria: { eixoCumeeira: wa.eixo, a: wa.a, b: wa.b, hBeiral: wa.hBeiral, caixa: wa.caixa }, cobertura: ua, pavimento: va, vento: Da, forcasVento: Ja.forcas, linhas: Sa,
paredes: Ha, resumo: { nParedes: Object.keys(Ha).length, nReprovadas: Ma, nSemSolucao: Na, etaMax: Oa, reprovadas: Pa },
premissas: ka.premissas, naoVerificado: ka.nv, avisos: ka.avisos.concat(ta), erros: ta, pendencias: ka.pend.slice(), assinatura: Y(la, ma), assinaturaEntrada: _(na, ga.obraId), obraId: ga.obraId == null ? null : String(ga.obraId), cobKey: Z(ja.cobertura) });
}
function V(ga) {
if (Array.isArray(ga)) return ga.map(V);
if (ga && typeof ga === "object") { var ha = {}; Object.keys(ga).forEach(function (ia) { ha[ia] = V(ga[ia]); }); return ha; }
if (typeof ga === "number" && !isFinite(ga)) return 99;
return ga;
}
function W(ga, ha) { return ga.gamaQ * ha; }
function X(ga) {
var ha = d(ga.topo), ia = (ga.anexarTopo ? 1 : 0) + (ga.anexarTelhado ? String(ga.anexarTelhado) : "");
if (!ha.length && !ga.anexarTopo && !ga.anexarTelhado) return "";
return "|T" + ia + ":" + ha.map(function (ja) { return [g(e(ja.u0, 0), 3), g(e(ja.u1, 0), 3), g(e(ja.a, 0), 4), g(e(ja.b, 0), 5)].join(","); }).join("/");
}
function Y(ga, ha) {
var ia = [];
d(ga && ga.caixas).forEach(function (ja) {
if (!ja || ja.tipo !== "parede") return;
var ka = [g(e(ja.cx, 0), 4), g(e(ja.cz, 0), 4), g(e(ja.rotY, 0), 5), g(e(ja.cy, 0), 4)].join(",");
var la = X(ja);
if (!ja.tipoParede || !ja.tipoParede.wf) { ia.push(["N", ja.id, ka, g(e(ja.comprimento, 0), 4), g(e(ja.altura, 0), 4), ja.tipoParede ? ja.tipoParede.id : ""].join("|") + la); return; }
var ma = ha && ha[ja.id] ? d(ha[ja.id].aceitos).map(function (na) { return [na.id, g(e(na.x0, 0), 4), g(e(na.x1, 0), 4), g(e(na.y0, 0), 4), g(e(na.y1, 0), 4)].join(":"); }) : [];
ia.push(["Q", ja.id, ka, g(e(ja.comprimento, 0), 4), g(e(ja.altura, 0), 4), ja.tipoParede.id, JSON.stringify(ja.tipoParede.wf), ma.join(",")].join("|") + la);
});
return ia.join(";");
}
function Z(ga) {
if (!o(ga)) return "";
return JSON.stringify([ga.tipo || "", g(e(ga.g, 0), 4), g(e(ga.forro, 0), 4), g(e(ga.estrutura, 0), 4), g(e(ga.inclPct, 0), 3), g(e(ga.beiral, 0), 4), ga.beiralOitao != null ? g(e(ga.beiralOitao, 0), 4) : "",
ga.eixoCumeeira || "", ga.ladoAlto || "", g(e(ga.hBeiral, 0), 4), ga.sc != null ? ga.sc : "", JSON.stringify(ga.oitao || null)]);
}
function _(ga, ha) {
ga = ga || {};
return JSON.stringify([Z(ga.cobertura), JSON.stringify(ga.vento || null), ga.umidade == null ? n.umidade : ga.umidade, ga.classe || n.classe, ga.revestimento || n.revestimento, e(ga.estruturaCobertura, 0),
JSON.stringify(ga.pavimento || null), ga.limFlechaVento == null ? "" : ga.limFlechaVento, ha == null ? "" : String(ha)]);
}
var $ = null;
function aa(ga) { $ = ga && ga.ok ? ga : null; return $; }
function ba() { return $; }
function ca(ga, ha, ia, ja) {
ia = ia || $;
if (!(ia && ia.ok && ia.assinatura === Y(ga, ha))) return false;
if (ja && ia.assinaturaEntrada !== _(ja.opc, ja.obraId)) return false;
return true;
}
function da(ga, ha, ia) {
var ja = b("AlvTipos", "./alvtipos.js"), ka = b("BimArq", "./bimarq.js");
if (!ja || !ka) return { ok: false, motivo: "js/alvtipos.js ou js/bimarq.js não carregou." };
if (!ha || !ha.ok) return { ok: false, motivo: "Sem cálculo para aplicar." };
var la = [], ma = [], na = [];
d(ga && ga.caixas).forEach(function (oa) {
var pa = ha.paredes && ha.paredes[oa.id]; if (!pa || !oa.tipoParede || !oa.tipoParede.wf) return;
var qa = pa.montante.calculado, ra = oa.tipoParede, sa = ra.wf;
if (!qa) { na.push(oa.id + ": nenhum montante do catálogo atende — nada a aplicar"); return; }
var ta = pa.contraventamento, ua = ta && ta.contribui ? ta.pregoBorda.s : null, va = e(sa.espOsbBorda, 150);
var wa = qa.secao[1] !== sa.montante[1], xa = qa.espac !== sa.espac, ya = ua != null && ua !== va;
if (!wa && !xa && !ya) return;
var za = { espac: qa.espac, osbE: sa.osbE, canto: sa.canto };
if (ua != null) za.espOsbBorda = ua; else if (sa.espOsbBorda != null) za.espOsbBorda = sa.espOsbBorda;
var Aa = null, Ba = [];
if (wa) {
var Ca = String(ra.id).replace(/-\d+$/, ""), Da = qa.secao[1], Ea = [Ca + "-" + Da].concat(Da === 89 ? [Ca] : []), Fa = Ea.filter(function (Ha) { return ja.TIPOS && ja.TIPOS[Ha]; })[0] || Ea[0], Ga = ja.TIPOS && ja.TIPOS[Fa] ? ja.tipo(Fa, { wf: za }) : null;
if (!Ga || !Ga.ok) { na.push(oa.id + ": não existe o tipo '" + Fa + "' (núcleo 38×" + qa.secao[1] + ") — criar o núcleo antes de aplicar"); return; }
Aa = { tipoParede: ka.tipoParede(Ga) }; Ba.push("tipo " + ra.id + " → " + Fa);
} else Aa = { wf: za };
if (xa) Ba.push("espaçamento " + sa.espac + " → " + qa.espac + " mm");
if (ya) Ba.push("prego de borda " + va + " → " + ua + " mm");
la.push({ op: "ajustar", id: oa.id, campos: Aa }); ma.push({ id: oa.id, mudancas: Ba });
});
if (!la.length) return { ok: true, vazio: true, ops: [], resumo: ma, pendencias: na };
return { ok: true, vazio: false, lote: { op: "lote", id: "e" + (e(ia, 0) + 1), ops: la }, ops: la, resumo: ma, pendencias: na };
}
function ea(ga, ha) {
var ia = ga && ga.paredes && ga.paredes[ha]; if (!ia) return null;
var ja = ia.montante.calculado, ka = ia.contraventamento;
return { id: ha, preliminar: !!ga.preliminar,
montante: ja ? { secao: ja.secao, compra: ja.compra, espac: ja.espac, eta: ja.eta, mudou: ja.mudou, modelo: ia.montante.modelo.secao, espacModelo: ia.montante.modelo.espac, etaModelo: ia.montante.modelo.eta } : null,
vergas: ia.vergas.map(function (la) { return { vao: la.vao, secao: la.calculada.secao, compra: la.calculada.compra, eta: la.calculada.eta, ok: la.calculada.ok, mudou: la.calculada.mudou, jacks: la.jacks, tabela: la.tabela.secao }; }),
reis: ia.reis.map(function (la) { return { vao: la.vao, n: la.nReis }; }),
pregoBorda: ka && ka.contribui ? { s: ka.pregoBorda.s, modelo: ka.espModelo, eta: ka.pregoBorda.eta, atende: ka.pregoBorda.atende, prego: ka.pregoBorda.prego.nome } : null,
hd: ka && ka.contribui ? { ini: ka.hdPontas.ini, fim: ka.hdPontas.fim, max: ka.hdMax, trechos: ka.trechos.map(function (la) { return { de: la.de, ate: la.ate, T: la.T, C: la.C, hd: la.hd }; }) } : null,
chumbador: ka && ka.chumbador ? { d: ka.chumbador.d, eta: ka.chumbador.eta } : null, pregoMontante: ia.ligacoes.montanteGuia.prego.nome, eta: ia.eta };
}
var fa = { calcular: U, paraPainel: ea, assinatura: Y, cobKey: Z, entradaKey: _, guardar: aa, ultimo: ba, vigente: ca, planoAplicar: da, coberturaDoEstado: T, verificarMontante: function (ga, ha) { var ia = c(), ja = new q(p(n, ha || {}), ia); ja.gMad = 4.12; return H(ja, ga); },
verificarVerga: function (ga, ha) { var ia = c(), ja = p(n, ha || {}), ka = new q(ja, ia); ka.gMad = (ia.MM.classe2022(ja.classe).rhom || 420) * k / 1000; return J(ka, ga); },
combinacoes: r, PADRAO: n, NORMA: l, larguraInfluencia: A, geometriaPlanta: w, lerParede: u };
if (typeof module !== "undefined" && module.exports) module.exports = fa; else a.WoodFrameCalc = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
