/*RA:d700371d6efc7a26d0a628971733c681:8bb22d287fa9fe85fc7908a591c8211f*/
(function (a) {
"use strict";
function b(pa, qa) { if (a[pa]) return a[pa]; if (typeof require === "function") { try { return require(qa); } catch (ra) {} } return null; }
function c() { return b("EsqAuto", "./esqauto.js"); }
function d() { return b("EsqRegras", "./esqregras.js"); }
function e() { return b("HidKit", "./hidkit.js"); }
function f() { return b("HidNormas", "./hidnormas.js"); }
function g() { return b("Marmoraria", "./marmoraria.js"); }
function h() { return b("HidPecas", "./hidpecas.js"); }
function i() { return b("BimEdit", "./bimedit.js"); }
function j() { return b("BimInst", "./biminst.js"); }
function k(pa) { return Array.isArray(pa) ? pa : []; }
function l(pa, qa) { var ra = Number(pa); return pa != null && pa !== "" && isFinite(ra) ? ra : qa; }
function m(pa) { return pa == null ? "" : String(pa); }
function n(pa) { return Math.round(pa * 10000) / 10000; }
function o(pa) { return (Math.round(pa * 100) / 100).toFixed(2).replace(".", ","); }
function p(pa) { return pa == null ? pa : JSON.parse(JSON.stringify(pa)); }
var q = "hid-equipar", r = "hq-", s = 1e-6;
var t = {
"ban-nkba-vaso-eixo": { rec: 0.457, cod: 0.381, nivel: "L", texto: "eixo da bacia à parede ou ao aparelho do lado", fonte: "NKBA Bathroom Guideline 20" },
"ban-nkba-espaco-frontal": { rec: 0.762, cod: 0.533, nivel: "L", texto: "área livre à frente do aparelho", fonte: "NKBA Bathroom Guideline 4" },
"ban-nkba-lavatorio-eixo-parede": { rec: 0.508, cod: 0.381, nivel: "L", texto: "eixo do lavatório à parede do lado", fonte: "NKBA Bathroom Guideline 5" },
"ban-nkba-frente-box": { rec: 0.61, cod: 0.61, nivel: "L", texto: "área livre à frente da entrada do box", fonte: "NKBA Bathroom Guideline 4 (código)" },
"ban-nkba-box-tamanho": { rec: 0.914, cod: 0.762, nivel: "L", texto: "box (lado)", fonte: "NKBA Bathroom Guideline 9" },
"coz-nkba-pia-apoio": { rec: 0.61, cod: 0.457, nivel: "L", texto: "apoio ao lado da pia (lado maior / menor)", fonte: "NKBA Kitchen Guideline 11" },
"coz-nkba-corredor-1cozinheiro": { rec: 1.067, cod: 0.914, nivel: "L", texto: "corredor de trabalho à frente da bancada (passagem mínima 0,914)", fonte: "NKBA Kitchen Guideline 6 / 7" },
"acess-9050-porta-vao": { rec: 0.8, cod: 0.8, nivel: "N", texto: "vão livre da porta", fonte: "NBR 9050:2020 Emenda 1, 6.11.2.1 (cópia não licenciada — só o valor)" }
};
var u = 0.90, v = 0.90;
var w = 0.4;
function x(pa, qa) { var ra = t[pa]; return ra ? pa + " [" + ra.nivel + "] " + ra.texto + " " + o(qa === "cod" ? ra.cod : ra.rec) + " m (" + ra.fonte + (qa === "cod" ? ", mínimo de código" : "") + ")" : pa; }
function y(pa) {
var qa = f(); if (!qa || !qa.valor) return null;
try { var ra = qa.valor("ac9050.dimensoes", { parametro: pa }, "min"), sa = qa.valor("ac9050.dimensoes", { parametro: pa }, "max"), ta = qa.valor("ac9050.dimensoes", { parametro: pa }, "item");
return { min: l(ra, null), max: l(sa, null), item: m(ta) }; } catch (ua) { return null; }
}
var z = [
["banheiro_pne", /\b(pne|pcd|acessivel|adaptado|deficiente)\b/],
["lavabo", /\b(lavabo|lavab|toalete|toilette|wc social|banheiro de visitas|banheiro visitas)\b/],
["banheiro", /\b(banheiro|banho|banh|bwc|wc|sanitario|sanitarios|sanit|bh|bnh|ducha|is|i s|inst sanitaria|instalacao sanitaria)\b/],
["gourmet", /\b(gourmet|churrasqueira|churrasq|edicula)\b/],
["cozinha", /\b(cozinha|coz|copa)\b/],
["servico", /\b(lavanderia|area de servico|area servico|area serv|a serv|servico|serv|a s|as|tanque)\b/]
];
function A(pa) { var qa = d(); if (qa && qa.normalizar) return qa.normalizar(pa); pa = m(pa).toLowerCase(); return (pa.normalize ? pa.normalize("NFD").replace(/[̀-ͯ]/g, "") : pa).replace(/[^a-z0-9]+/g, " ").trim(); }
function B(pa, qa) {
var ra = " " + A(pa) + " ";
if (/ lav /.test(ra) && !/lavabo|lavanderia/.test(ra)) {
var sa = qa != null && qa <= 3.5 + s;
return { tipo: qa == null ? null : (sa ? "lavabo" : "servico"), termo: "lav", aviso: "\"" + pa + "\": decidi pela área (" + (qa == null ? "?" : o(qa)) + " m²; até 3,50 m² é lavabo, PADROES 1.3 [P]) — troque o tipo se não for." };
}
for (var ta = 0; ta < z.length; ta++) {
if (!z[ta][1].test(ra)) continue;
if (z[ta][0] === "banheiro_pne" && !/banh|wc|sanit|lavab|toalet|bwc/.test(ra)) continue;
if (z[ta][0] === "servico" && / (quarto|qto|dorm|dormitorio|suite|dependencia|dep|entrada|escada|elevador|hall|circulacao|circ|corredor|acesso|garagem|portao|varanda) / .test(ra) && !/ (lavanderia|lavand|tanque|area de servico|area servico|area serv|a s) /.test(ra)) continue;
return { tipo: z[ta][0], termo: z[ta][1].exec(ra)[1] };
}
return { tipo: null, termo: "" };
}
var C = { banheiro: "Banheiro", lavabo: "Lavabo", banheiro_pne: "Banheiro acessível (PNE)", cozinha: "Cozinha", gourmet: "Área gourmet", servico: "Área de serviço" };
function D(pa, qa) { return pa[0] * qa[0] + pa[1] * qa[1]; }
function E(pa, qa) { return [pa[0] - qa[0], pa[1] - qa[1]]; }
function F(pa, qa, ra) { return [pa[0] + qa[0] * ra, pa[1] + qa[1] * ra]; }
function G(pa, qa) { var ra = false; for (var sa = 0, ta = qa.length - 1; sa < qa.length; ta = sa++) { var ua = qa[sa], va = qa[ta]; if ((ua[1] > pa[1]) !== (va[1] > pa[1]) && pa[0] < (va[0] - ua[0]) * (pa[1] - ua[1]) / (va[1] - ua[1] + 1e-15) + ua[0]) ra = !ra; } return ra; }
function H(pa) { return [Math.cos(pa), -Math.sin(pa)]; }
function I(pa) { return [Math.sin(pa), Math.cos(pa)]; }
function J(pa, qa, ra, sa, ta, ua, va) { return { c: pa, u: qa, v: ra, hu: sa, hv: ta, y0: ua == null ? -1e9 : ua, y1: va == null ? 1e9 : va }; }
function K(pa) { return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (qa) { return [pa.c[0] + pa.u[0] * pa.hu * qa[0] + pa.v[0] * pa.hv * qa[1], pa.c[1] + pa.u[1] * pa.hu * qa[0] + pa.v[1] * pa.hv * qa[1]]; }); }
function L(pa, qa, ra) {
ra = ra == null ? 0.005 : ra;
if (pa.y1 <= qa.y0 + ra || qa.y1 <= pa.y0 + ra) return false;
var sa = [pa.u, pa.v, qa.u, qa.v], ta = E(qa.c, pa.c);
for (var ua = 0; ua < 4; ua++) {
var va = sa[ua], wa = pa.hu * Math.abs(D(pa.u, va)) + pa.hv * Math.abs(D(pa.v, va)), xa = qa.hu * Math.abs(D(qa.u, va)) + qa.hv * Math.abs(D(qa.v, va));
if (Math.abs(D(ta, va)) >= wa + xa - ra) return false;
}
return true;
}
function M(pa, qa) {
var ra = J(pa.c, pa.u, pa.v, Math.max(0, pa.hu - 0.01), Math.max(0, pa.hv - 0.01));
return K(ra).every(function (sa) { return G(sa, qa); }) && G(pa.c, qa);
}
function N(pa, qa) { try { return typeof pa === "function" ? pa(qa.famId, qa.tipoId, qa.inst || {}) : null; } catch (ra) { return null; } }
function O(pa) { return pa ? (pa.caixaObstaculo || pa.caixa) : null; }
function P(pa, qa) {
var ra = O(qa); if (!ra || !isFinite(ra.x0)) return null;
var sa = l(pa.rotY, 0), ta = H(sa), ua = I(sa), va = [(ra.x0 + ra.x1) / 2, (ra.z0 + ra.z1) / 2], wa = [l(pa.x, 0), l(pa.z, 0)];
var xa = [wa[0] + ta[0] * va[0] + ua[0] * va[1], wa[1] + ta[1] * va[0] + ua[1] * va[1]], ya = l(pa.y, 0);
return J(xa, ta, ua, (ra.x1 - ra.x0) / 2, (ra.z1 - ra.z0) / 2, ya + ra.y0, ya + ra.y1);
}
function Q(pa) {
var qa = b("HidFamilias", "./hidfamilias.js"), ra = b("FamiliasRA", "./familiasra.js");
var sa = (ra && ra.obter ? ra.obter(pa, true) : null) || (qa && qa.porId ? qa.porId(pa) : null);
return sa && sa.pontosAgua ? sa.pontosAgua : null;
}
var R = "a ilha não encosta em parede: os pontos de água e de esgoto sobem pelo PISO, sob a cuba, e o Traçar automaticamente ainda não traça ponto de piso de ilha — trace à mão (Instalações › Tubo de água fria e Tubo de esgoto) do ponto até a parede mais perto, pelo piso";
function S(pa, qa) {
var ra = e(), sa = ra && ra.tipoDaFamilia ? ra.tipoDaFamilia(pa.famId, pa.tipoId) : null, ta = m(pa.famId);
if (sa === "bacia_valvula" || sa === "bacia_caixa_acoplada") return "bacia";
if (sa === "lavatorio" || sa === "bancada_banho") return "lavatorio";
if (sa === "chuveiro") return "chuveiro";
if (sa === "pia_cozinha" || sa === "bancada_cozinha") return "pia";
if (sa === "tanque" || sa === "tanque_familia") return "tanque";
if (sa === "maquina_lavar_roupa") return "maquina";
if (ta === "ra-cat-lava-seca-maquina") return "lavadora";
if (ta === "ra-banho-box") return "box";
if (ta === "ra-coz-ilha" && qa && k(qa.conectores).some(function (ua) { return ua.sistema === "agua_fria"; })) return "pia";
if (/^ra-lazer-churrasqueira/.test(ta)) return qa && k(qa.conectores).some(function (ua) { return ua.sistema === "agua_fria"; }) ? "pia" : "churrasqueira";
if (ta === "ra-plan-armario" && qa && qa.valores && String(qa.valores.Tipo_modulo).toLowerCase() === "base") return "base";
return null;
}
function T(pa, qa) {
var ra = c(); if (!ra || !ra.leitura) return null;
var sa = ra.leitura(pa, qa), ta = k(pa && pa.familias).map(function (ua) { var va = N(qa, ua); return { f: ua, av: va, peg: P(ua, va), classe: S(ua, va) }; });
sa.ambientes.forEach(function (ua) {
var va = ua.pts;
ua.fams = ta.filter(function (wa) {
var xa = l(wa.f.rotY, 0), ya = I(xa), za = [l(wa.f.x, 0) + ya[0] * 0.10, l(wa.f.z, 0) + ya[1] * 0.10];
return wa.peg ? G(wa.peg.c, va) || G(za, va) : G(za, va);
});
ua.portas = sa.vaos.filter(function (wa) { return wa.tipo === "porta" && ua.trechos.some(function (xa) { return xa.paredeId === wa.parede && wa.t >= xa.t0 - 0.02 && wa.t <= xa.t1 + 0.02; }); });
ua.janelas = sa.vaos.filter(function (wa) { return wa.tipo === "janela" && ua.trechos.some(function (xa) { return xa.paredeId === wa.parede && wa.t >= xa.t0 - 0.02 && wa.t <= xa.t1 + 0.02; }); });
});
sa.fams = ta;
return sa;
}
function U(pa, qa) {
var ra = c(), sa = pa.porParede[qa.paredeId]; if (!sa) return null;
var ta = ra.eixoN(sa.rotY), ua = ra.eixoU(sa.rotY), va = [ta[0] * qa.lado, ta[1] * qa.lado], wa = Math.atan2(va[0], va[1]), xa = H(wa);
var ya = D(xa, ua) > 0 ? 1 : -1;
return { w: sa, tr: qa, n: va, rot: wa, ul: xa, sgn: ya,
p: function (za) { return ra.ptParede(sa, za, qa.lado * sa.espessura / 2); },
tIni: ya > 0 ? qa.t0 : qa.t1, tFim: ya > 0 ? qa.t1 : qa.t0 };
}
function V(pa, qa) {
var ra = c(), sa = [];
qa.portas.forEach(function (ta) {
var ua = pa.porParede[ta.parede]; if (!ua) return;
var va = qa.trechos.filter(function (Ba) { return Ba.paredeId === ta.parede; })[0]; if (!va) return;
var wa = ra.eixoN(ua.rotY), xa = [wa[0] * va.lado, wa[1] * va.lado], ya = ra.eixoU(ua.rotY), za = ra.ptParede(ua, ta.t, va.lado * ua.espessura / 2);
var Aa = Math.max(l(ta.folha, ta.largura), t["acess-9050-porta-vao"].rec);
sa.push({ porta: ta.id, o: J(F(za, xa, Aa / 2), ya, xa, ta.largura / 2 + 0.05, Aa / 2), centro: za });
});
return sa;
}
function W(pa, qa, ra, sa, ta, ua) {
var va = [[qa.t0, qa.t1]];
function wa(xa, ya) { var za = []; va.forEach(function (Aa) { if (ya <= Aa[0] || xa >= Aa[1]) { za.push(Aa); return; } if (xa > Aa[0]) za.push([Aa[0], xa]); if (ya < Aa[1]) za.push([ya, Aa[1]]); }); va = za; }
pa.portas.forEach(function (xa) { if (xa.parede === qa.paredeId) wa(xa.t - xa.largura / 2 - 0.05, xa.t + xa.largura / 2 + 0.05); });
if (ra) pa.janelas.forEach(function (xa) { if (xa.parede === qa.paredeId && l(xa.peitoril, 0) < sa) wa(xa.t - xa.largura / 2, xa.t + xa.largura / 2); });
if (ta != null) pa.janelas.forEach(function (xa) { if (xa.parede === qa.paredeId && l(xa.peitoril, 0) < ta && l(xa.topo, 0) > ta) wa(xa.t - xa.largura / 2 - ua, xa.t + xa.largura / 2 + ua); });
return va.filter(function (xa) { return xa[1] - xa[0] > 0.1; });
}
function X(pa, qa) {
var ra = b("HidFamilias", "./hidfamilias.js"), sa = b("FamiliasRA", "./familiasra.js");
var ta = (ra && ra.porId ? ra.porId(pa) : null) || (sa && sa.obter ? sa.obter(pa, true) : null); if (!ta) return null;
var ua = k(ta.tipos).filter(function (wa) { return !wa.oculta; });
var va = qa ? ua.filter(function (wa) { return qa.test(m(wa.nome)) || qa.test(m(wa.id)); })[0] : null;
return { fam: ta, tipo: va || ua[0] || null };
}
function Y(pa, qa) {
var ra = pa.filter(function (sa) { return sa.preco && l(sa.preco.valor, 0) > 0; }).sort(function (sa, ta) { return sa.preco.valor - ta.preco.valor; });
if (!ra.length) return pa[0] || null;
return qa === "alto" ? ra[ra.length - 1] : (qa === "economico" ? ra[0] : ra[Math.floor((ra.length - 1) / 2)]);
}
var Z = { economico: "Econômico", medio: "Médio", alto: "Alto" };
function _(pa) { return pa ? [pa.fabricante, pa.linha, pa.acabamento || pa.material].filter(Boolean).join(" › ") : ""; }
function $(pa, qa, ra) {
var sa = g(); if (!sa) return null;
var ta = pa === "cozinha", ua = sa.cubasDe(ta ? "cozinha" : "banheiro").filter(function (Aa) { return (ta ? Aa.instalacao === "embutir" : (Aa.instalacao === "embutir" || Aa.instalacao === "sobrepor")) && Aa.recorte && (Aa.n_cubas || 1) === 1; });
var va = sa.torneirasDe(ta ? "cozinha" : "banheiro").filter(function (Aa) { return Aa.instalacao === "mesa"; });
var wa = Y(ua, qa), xa = Y(va, qa); if (!wa) return null;
var ya = ta ? "ra-marm-bancada-cozinha" : "ra-marm-bancada-banho", za = X(ya);
return { famId: ya, tipoId: za && za.tipo ? za.tipo.id : "", inst: { Comprimento: ra, Cubas: 1, Cuba: wa.id, Torneira: xa ? xa.id : "Sem torneira", Padrao_metais: Z[qa] || "Médio" },
escolha: "cuba " + _(wa) + (xa ? "; torneira " + _(xa) : "") };
}
function aa(pa, qa, ra) {
var sa = qa.padrao || "medio", ta = pa === "banheiro_pne", ua = [], va = e();
function wa(Na, Oa) { var Pa = va && va.alturaInstalacao ? va.alturaInstalacao(Na, Oa) : null; return Pa && Pa.ok ? Pa.valor : 0; }
if (pa === "banheiro" || pa === "banheiro_pne") {
var xa = X("ra-banho-box", ta ? /c120/ : /c90/);
ua.push({ slot: "box", classe: "box", nome: "Box do chuveiro", famId: "ra-banho-box", tipoId: xa && xa.tipo ? xa.tipo.id : "", inst: {}, y: 0, canto: true, alto: true, frente: "ban-nkba-frente-box", agua: false,
regras: ta ? ["NBR 9050 7.12 (boxe ≥ 0,90 × 0,95)"] : ["PADROES 3.11 [S] box usual 0,90 × 0,90", x("ban-nkba-box-tamanho")], chuveiro: true });
}
if (pa === "banheiro" || pa === "lavabo" || pa === "banheiro_pne") {
var ya = ta ? X("hid-bacia-caixa-acoplada", /HANDICAP/i) : (qa.bacia === "valvula" ? X("hid-bacia-convencional") : X("hid-bacia-caixa-acoplada"));
ua.push({ slot: "bacia", classe: "bacia", nome: ta ? "Bacia para PNE (caixa acoplada)" : (qa.bacia === "valvula" ? "Bacia com válvula de descarga" : "Bacia com caixa acoplada"), famId: ya.fam.id, tipoId: ya.tipo.id, inst: {}, y: 0,
lado: "ban-nkba-vaso-eixo", frente: "ban-nkba-espaco-frontal", regras: [x("ban-nkba-vaso-eixo"), x("ban-nkba-espaco-frontal")], barras: ta });
var za;
if (ta || pa === "lavabo") { var Aa = X("hid-lavatorio-suspenso"); za = { famId: Aa.fam.id, tipoId: Aa.tipo.id, inst: {}, y: 0, nome: ta ? "Lavatório suspenso sem coluna (PNE)" : "Lavatório suspenso" }; }
else if (sa === "economico") { var Ba = X("hid-lavatorio-coluna"); za = { famId: Ba.fam.id, tipoId: Ba.tipo.id, inst: {}, y: 0, nome: "Lavatório com coluna" }; }
else { var Ca = $("banheiro", sa, 1.2); za = Ca ? { famId: Ca.famId, tipoId: Ca.tipoId, inst: Ca.inst, y: 0, nome: "Bancada de pedra com cuba e torneira", escolha: Ca.escolha, larguras: [1.2, 0.8] } : null; }
if (za) ua.push({ slot: "lavatorio", classe: "lavatorio", nome: za.nome, famId: za.famId, tipoId: za.tipoId, inst: za.inst, y: za.y, escolha: za.escolha, larguras: za.larguras,
lado: "ban-nkba-lavatorio-eixo-parede", frente: "ban-nkba-espaco-frontal", regras: [x("ban-nkba-lavatorio-eixo-parede"), x("ban-nkba-espaco-frontal")], pne: ta });
}
if (pa === "cozinha" || pa === "gourmet") {
var Da;
if (sa === "economico") { var Ea = X("hid-pia-cozinha"); Da = { famId: Ea.fam.id, tipoId: Ea.tipo.id, inst: {}, y: wa("hid-pia-cozinha", Ea.tipo.nome), nome: "Pia de cozinha (inox) — torneira de parede do kit" }; }
else { var Fa = $("cozinha", sa, 1.6); Da = Fa ? { famId: Fa.famId, tipoId: Fa.tipoId, inst: Fa.inst, y: 0, nome: "Bancada de pedra com cuba e torneira", escolha: Fa.escolha, larguras: [1.6, 1.2] } : null; }
if (Da) ua.push({ slot: "pia", classe: "pia", nome: Da.nome, famId: Da.famId, tipoId: Da.tipoId, inst: Da.inst, y: Da.y, escolha: Da.escolha, larguras: Da.larguras, sobreBase: true,
lado: "coz-nkba-pia-apoio", frente: "coz-nkba-corredor-1cozinheiro", regras: [x("coz-nkba-pia-apoio", "cod"), x("coz-nkba-corredor-1cozinheiro")] });
}
if (pa === "servico") {
var Ga = X("hid-torneira", /M[áa]quina/);
if (Ga) ua.push({ slot: "maquina", classe: "maquina", nome: "Ponto da lavadora (torneira de máquina; o kit põe o ralo)", famId: Ga.fam.id, tipoId: Ga.tipo.id, inst: {}, y: 0, reserva: { L: 0.6, P: 0.66 }, frente: "servico",
regras: ["PADROES 3.7: máquina lado a lado com o tanque; frente livre 0,90 m [?] conferir no manual"] });
var Ha = sa === "economico" ? X("hid-tanque-lavar") : null, Ia = null;
if (!Ha) { var Ja = b("FamiliasRA", "./familiasra.js"), Ka = Ja && Ja.obter ? Ja.obter("ra-cat-tanque-lavanderia-gabinete", true) : null;
if (Ka) { var La = k(Ka.tipos).filter(function (Na) { return Na.valores && l(Na.valores.Preco_unitario, 0) > 0 && l(Na.valores.Altura, 0) > 0.6; }).sort(function (Na, Oa) { return Na.valores.Preco_unitario - Oa.valores.Preco_unitario; });
Ia = La.length ? (sa === "alto" ? La[La.length - 1] : La[Math.floor((La.length - 1) / 2)]) : null; } }
if (Ia) ua.push({ slot: "tanque", classe: "tanque", nome: "Tanque com gabinete", famId: "ra-cat-tanque-lavanderia-gabinete", tipoId: Ia.id, inst: {}, y: 0, escolha: [Ia.valores.Fabricante, Ia.nome].filter(Boolean).join(" › "), frente: "servico", regras: ["PADROES 3.7: tanque (ponto hidráulico) → máquina ao lado"] });
else { var Ma = Ha || X("hid-tanque-lavar"); ua.push({ slot: "tanque", classe: "tanque", nome: "Tanque de louça — torneira de parede do kit", famId: Ma.fam.id, tipoId: Ma.tipo.id, inst: {}, y: 0, frente: "servico", regras: ["PADROES 3.7: tanque (ponto hidráulico) → máquina ao lado"] }); }
}
return ua;
}
function ba(pa, qa, ra) {
var sa = pa(qa.famId, qa.tipoId, ra || qa.inst || {}), ta = O(sa);
if (!ta || !isFinite(ta.x0)) return null;
var ua = sa.faceParede != null && isFinite(Number(sa.faceParede)) ? Number(sa.faceParede) : ta.z0;
return { av: sa, x0: ta.x0, x1: ta.x1, z0: ua, z1: ta.z1, y0: ta.y0, y1: ta.y1, larg: ta.x1 - ta.x0, prof: ta.z1 - ua };
}
function ca(pa, qa, ra) {
var sa = pa.amb, ta = pa.L, ua = pa.avaliarFam, va = null, wa = "", xa = [], ya = [];
var za = qa.larguras ? qa.larguras : [null];
["rec", "cod"].forEach(function (Ba) {
if (va) return;
za.forEach(function (Ca) {
if (va) return;
var Da = p(qa.inst); if (Ca != null) Da.Comprimento = Ca;
var Ea = ba(ua, qa, Da); if (!Ea) { wa = "a família " + qa.famId + " não avaliou"; return; }
var Fa = qa.lado && t[qa.lado] ? t[qa.lado][Ba] : 0, Ga = qa.frente === "servico" ? v : (qa.frente && t[qa.frente] ? t[qa.frente][Ba] : 0);
var Ha = Math.max(Ea.larg / 2, Fa), Ia = qa.reserva ? Math.max(Ea.larg, qa.reserva.L) : Ea.larg, Ja = qa.reserva ? Math.max(Ea.prof, qa.reserva.P) : Ea.prof;
if (qa.canto && qa.slot === "box") { Ia = Ea.larg; Ja = Ea.prof; Ha = Ia / 2; }
sa.trechos.forEach(function (Ka) {
var La = U(ta, Ka); if (!La) return;
W(sa, Ka, qa.alto, Ea.y1 + l(qa.y, 0), qa.agua === false || pa.semRamal ? null : pa.yRamal, w).forEach(function (Ma) {
var Na = [];
if (qa.canto) {
var Oa = La.sgn > 0 ? Ma[0] : Ma[1];
if (Math.abs(Oa - La.tIni) < 0.02) Na.push(Oa + La.sgn * Ia / 2);
} else {
var Pa = Ma[0] + Ha, Qa = Ma[1] - Ha;
for (var Ra = Pa; Ra <= Qa + s; Ra += 0.05) Na.push(Ra);
}
Na.forEach(function (Sa) {
var Ta = La.p(Sa), Ua = F(Ta, La.n, Ja / 2);
var Va = J(Ua, La.ul, La.n, Ia / 2, Ja / 2, pa.base + l(qa.y, 0) + Ea.y0, pa.base + l(qa.y, 0) + Ea.y1);
if (!M(Va, sa.pts)) return;
var Wa = J(Ua, La.ul, La.n, Ha, Ja / 2, pa.base, pa.base + 1.8);
if (!M(Wa, sa.pts)) return;
var Xa = Ga > 0 ? J(F(Ta, La.n, Ja + Ga / 2), La.ul, La.n, Ia / 2, Ga / 2, pa.base, pa.base + 1.8) : null;
if (Xa && !M(Xa, sa.pts)) return;
var Ya = false, Za = null;
pa.ocupado.forEach(function (cb) {
if (Ya) return;
if (qa.sobreBase && cb.classe === "base") { if (L(J(Va.c, Va.u, Va.v, Va.hu, Va.hv), J(cb.peg.c, cb.peg.u, cb.peg.v, cb.peg.hu, cb.peg.hv))) Za = cb; return; }
if (L(Va, cb.peg) || L(Wa, cb.peg) || (Xa && L(Xa, cb.peg))) Ya = true;
});
if (Ya) return;
if (pa.portas.some(function (cb) { return L(J(Va.c, Va.u, Va.v, Va.hu, Va.hv), cb.o) || L(J(Wa.c, Wa.u, Wa.v, Wa.hu, Wa.hv), cb.o); })) return;
var _a = pa.portas.length ? Math.min.apply(null, pa.portas.map(function (cb) { var db = E(Ua, cb.centro); return Math.sqrt(D(db, db)); })) : 0;
var $a = pa.molhada.length ? Math.min.apply(null, pa.molhada.map(function (cb) { var db = E(Ua, cb); return Math.sqrt(D(db, db)); })) : 0;
var ab = (qa.slot === "lavatorio" || qa.slot === "pia" ? -0.3 * _a : _a) - $a + (pa.molhadaParede[Ka.paredeId] ? 1 : 0) + (Ka.vizinho == null ? 0.5 : 0);
if (qa.sobreBase && Za) ab += 3;
if (qa.slot === "maquina") ab = -Math.min(Math.abs(Sa - Ka.t0), Math.abs(Sa - Ka.t1)) + (Ka.vizinho == null ? 0.5 : 0) + 0.1 * _a;
var bb = { nota: ab, t: Sa, fc: La, tr: Ka, m: Ea, inst: Da, peg: Va, qual: Ba, F: Ga, R: Fa, larg: Ia, base: Za };
ya.push(bb);
if (!va || ab > va.nota) va = bb;
});
});
});
xa.push(Ba + (Ca != null ? " " + o(Ca) + " m" : ""));
});
});
if (!va) return { ok: false, motivo: wa || ("não coube em nenhuma parede livre do cômodo (" + xa.join(", ") + "; portas, janelas, móveis e as faixas das regras)") };
ya.sort(function (Ba, Ca) { return Ca.nota - Ba.nota; });
var Aa = [];
ya.forEach(function (Ba) { if (Aa.length < 8 && !Aa.some(function (Ca) { return Ca.tr === Ba.tr && Math.abs(Ca.t - Ba.t) < 0.25; })) Aa.push(Ba); });
return { ok: true, pos: Aa[Math.min(ra || 0, Aa.length - 1)], alternativas: Aa.length };
}
function da(pa, qa, ra, sa, ta) {
ta = l(ta, 0);
var ua = qa.m, va = qa.fc, wa = (ua.x0 + ua.x1) / 2, xa = va.p(qa.t), ya = F(F(xa, va.n, -ua.z0), va.ul, -wa), za = ta + l(pa.y, 0), Aa = p(qa.inst);
if (qa.base) {
var Ba = qa.base.av && qa.base.av.valores ? qa.base.av.valores : {}, Ca = qa.base.peg.y1;
if (/marm/.test(pa.famId)) { Aa.Apoio = "Gabinete"; Aa.Altura = n(Ca - ta + l(Aa.Espessura, 0.02)); za = ta; }
else za = n(Ca);
if (Ba.Largura_total) Aa.Comprimento = Math.min(l(Ba.Largura_total, 1.6), 3);
}
return { op: "familia", id: ra, famId: pa.famId, tipoId: pa.tipoId, x: n(ya[0]), y: n(za), z: n(ya[1]), rotY: n(va.rot), inst: Aa, equipar: sa, equiparSlot: pa.slot };
}
function ea(pa) {
var qa = pa && pa.quantitativo, ra = h(), sa = [], ta = 0, ua = "", va = false;
if (!qa || !qa.codigo || qa.codigoOrigem !== "tipo" || !k(qa.equivale).length || !ra || !ra.sinapi) return null;
[{ codigo: qa.codigo, quantidade: qa.quantidade }].concat(k(pa.servicos)).forEach(function (wa) {
var xa = wa.codigo ? ra.sinapi(wa.codigo) : null, ya = l(wa.quantidade, 0);
if (!wa.codigo || !(ya > 0)) return;
if (!xa || !(l(xa.preco, 0) > 0)) { va = true; return; }
sa.push((ya > 1 ? ya + " x " : "") + wa.codigo); ta += xa.preco * ya; ua = xa.data;
});
return va ? null : { valor: Math.round(ta * 100) / 100, texto: "SINAPI " + sa.join(" + "), data: ua };
}
function fa(pa, qa, ra, sa) {
var ta = qa && qa.valores ? qa.valores : {};
if (/^ra-marm-/.test(pa.famId)) { var ua = g(); try { var va = ua.montar(ta, { ambiente: /cozinha/.test(pa.famId) ? "cozinha" : "banheiro" }), wa = ua.orcamento(va); return { valor: wa.total, fonte: "orçamento da bancada (pedra, cuba, torneira e serviços — js/marmoraria.js; " + wa.fonteSinapi + ")", provisorio: wa.provisorios > 0 }; } catch (Ba) { return null; } }
if (l(ta.Preco_unitario, 0) > 0) return { valor: l(ta.Preco_unitario, 0), fonte: m(ta.Fonte_preco) || "preço do tipo da família", provisorio: !!ta.Preco_provisorio };
var xa = ea(qa);
if (xa) return { valor: xa.valor, fonte: xa.texto + " " + xa.data + " — as composições do tipo escolhido", provisorio: false };
var ya = h(), za = ya && ya.familia ? ya.familia(pa.famId) : null, Aa = za && za.comercial ? za.comercial.preco : null;
if (Aa && l(Aa.valor, 0) > 0) return { valor: Aa.valor, fonte: (Aa.codigo ? "SINAPI " + Aa.codigo : (Aa.codigoReferencia ? "estimativa pela SINAPI " + Aa.codigoReferencia : m(Aa.fonte))) + " " + m(Aa.data) + (Aa.criterio ? " — " + Aa.criterio : ""), provisorio: !!Aa.estimativa };
if (pa.famId === "ra-banho-box") return { valor: null, fonte: "SINAPI 102180 (vidro temperado 8 mm em perfil U) × m² do vidro + SINAPI 102189 (jogo de ferragens da porta de vidro) — no Orçamento do modelo (provisório: a SINAPI não tem o kit de correr do box; cotar com o fornecedor)", provisorio: true };
return null;
}
function ga(pa) {
pa = pa || {};
var qa = pa.estado, ra = pa.avaliarFam, sa = T(qa, ra);
var ta = { ok: false, lote: null, itens: [], pendencias: [], avisos: [], porAmbiente: {}, resumo: { pecas: 0, ambientes: 0 } };
if (!sa) { ta.motivo = "o leitor do modelo (js/esqauto.js) não carregou"; return ta; }
var ua = pa.ambientes ? pa.ambientes.map(String) : null, va = [], wa = {};
k(qa && qa.familias).forEach(function (xa) { wa[String(xa.id)] = 1; });
sa.ambientes.forEach(function (xa) {
if (ua && ua.indexOf(String(xa.id)) < 0) return;
var ya = pa.tipos && pa.tipos[xa.id] ? { tipo: pa.tipos[xa.id] } : B(xa.nome, xa.area), za = ya.tipo;
if (za === "banheiro" && pa.acessivel) za = "banheiro_pne";
if (ya.aviso) ta.avisos.push(ya.aviso);
if (!za) {
ta.porAmbiente[xa.id] = { id: xa.id, nome: xa.nome, tipo: null, itens: [], pendencias: [], jaTem: [] };
if (ua) ta.pendencias.push({ ambiente: xa.id, texto: "\"" + (xa.nome || xa.id) + "\": tipo de ambiente não reconhecido pelo nome — escolha o tipo (banheiro, lavabo, cozinha, área de serviço, gourmet)" });
return;
}
var Aa = aa(za, pa, xa), Ba = Aa.length;
var Ca = [[]], Da, Ea;
for (Ea = 1; Ea <= 3; Ea++) for (Da = 0; Da < Ba; Da++) { var Fa = []; Fa[Da] = Ea; Ca.push(Fa); }
var Ga = pa.validar !== false && e() && i() && b("HidAmbiente", "./hidambiente.js"), Ha = null, Ia = 0, Ja = Ga ? 12 : 2, Ka = false;
[false, true].forEach(function (Na) {
for (var Oa = 0; Oa < Ca.length && Ia < Ja && !Ka && (Ga || Oa === 0); Oa++) {
var Pa = p({ padrao: pa.padrao, bacia: pa.bacia, comKit: pa.comKit }); Pa.estado = pa.estado; Pa.avaliarFam = pa.avaliarFam; Pa.ops = pa.ops; Pa.semRamal = Na;
var Qa = ja(Pa, sa, xa, za, Aa, Ca[Oa], wa);
if (Qa.semAlternativa) continue;
Ia++;
Qa.nota = Qa.opsFam.length * 10;
if (Ga && Qa.opsFam.length) { Qa.conferencia = ia(pa, va.concat(Qa.ops), Qa, ra); if (Qa.conferencia.ok) Qa.nota += 5; }
if (!Ha || Qa.nota > Ha.nota) Ha = Qa;
var Ra = Qa.pendencias.some(function (Sa) { return /não coube/.test(Sa); });
if ((!Ga || (Qa.conferencia && Qa.conferencia.ok) || !Qa.opsFam.length) && !Ra) Ka = true;
}
});
var La = Ha;
if (Ga && La && La.conferencia && !La.conferencia.ok) La.pendencias.push("o Traçar automaticamente não fechou o ambiente com as posições tentadas (" + Ia + "): " + La.conferencia.motivo + " — confira o layout ou trace à mão");
ta.porAmbiente[xa.id] = { id: xa.id, nome: xa.nome, tipo: za, itens: La.itens, pendencias: La.pendencias, jaTem: La.jaTem, tentativas: Ia, conferido: !!(La.conferencia && La.conferencia.ok) };
La.ops.forEach(function (Na) { va.push(Na); if (Na.op === "familia") wa[Na.id] = 1; });
La.itens.forEach(function (Na) { ta.itens.push(Na); });
ta.resumo.pecas += La.itens.length; if (La.itens.length) ta.resumo.ambientes++;
var Ma = [String(xa.id)].concat(La.opsFam.map(function (Na) { return String(Na.id); }));
La.pendencias.forEach(function (Na) {
var Oa = xa.fams.filter(function (Pa) { return Na.indexOf(String(Pa.f.id) + " ") === 0; }).map(function (Pa) { return String(Pa.f.id); });
ta.pendencias.push({ ambiente: xa.id, texto: (xa.nome || xa.id) + ": " + Na, ids: Oa.length ? Oa : Ma });
});
});
if (va.length) ta.lote = { op: "lote", id: r + "lote-" + Date.now().toString(36), origem: q, pedido: "Equipar ambiente", ops: va };
ta.ops = va; ta.ok = true;
return ta;
}
function ha(pa, qa, ra) {
var sa = [];
if (pa.comKit === false || !e() || !i()) return sa;
var ta = k(pa.ops).slice();
qa.filter(function (ua) { return ua.op === "familia"; }).forEach(function (ua) {
try {
var va = i().aplicar(ta.concat([{ op: "lote", id: "previa", ops: qa.concat(sa) }]));
var wa = e().gerar({ estado: va, avaliarFam: ra, famInst: ua.id });
if (wa && wa.ops && wa.ops.length) sa = sa.concat(wa.ops);
} catch (xa) {}
});
return sa;
}
function ia(pa, qa, ra, sa) {
var ta = b("HidAmbiente", "./hidambiente.js"), ua = a.HidKitUI, va = a.BIM;
if (ua && ua.planejar && va && typeof va.editarEstado === "function" && typeof va.editarOps === "function" && i()) {
var wa = va.editarEstado, xa = va.editarOps, ya = va.selecao;
try {
var za = k(pa.ops).concat([{ op: "lote", id: "previa-equipar", ops: qa }]), Aa = i().aplicar(za);
va.editarEstado = function () { return { estado: Aa, ops: za.length }; };
va.editarOps = function () { return za; };
va.selecao = function () { return { uids: [] }; };
var Ba = ua.planejar({ uids: ["edit:" + ra.ambId], perguntarManual: false });
if (!Ba || !Ba.ok) return { ok: false, motivo: m(Ba && Ba.erro).slice(0, 200) };
var Ca = i().aplicar(za.concat([{ op: "lote", id: "previa-tracado", ops: Ba.ops }])), Da = j();
var Ea = Da ? Da.verificar(Ca, sa).itens : [], Fa = {};
ra.opsFam.forEach(function (Sa) { Fa[Sa.id] = 1; });
var Ga = Ea.filter(function (Sa) { return Sa.tipo === "conector" && !/quente/.test(m(Sa.texto)) && Object.keys(Fa).some(function (Ta) { return m(Sa.texto).indexOf(" de " + Ta + " ") >= 0; }); });
return Ga.length ? { ok: false, motivo: Ga[0].texto } : { ok: true, pelo: "planejar" };
} catch (Sa) { return { ok: false, motivo: "a conferência falhou: " + Sa.message }; }
finally { va.editarEstado = wa; va.editarOps = xa; va.selecao = ya; }
}
try {
var Ha = k(pa.ops).concat([{ op: "lote", id: "previa", ops: qa }]), Ia = i().aplicar(Ha), Ja = ra.opsFam[0].id;
var ua = a.HidKitUI, Ka = ua && ua.parametros ? ua.parametros() : {};
var La = b("HidImplantacao", "./hidimplantacao.js"), Ma = e(), Da = j();
if (La && La.redeProposta && Ma) {
var Na = k(Ia.familias).filter(function (Sa) { return Ma.tipoDaFamilia(Sa.famId, Sa.tipoId); });
var Oa = Na.length ? La.redeProposta(Ia, Na, { raio: ((Da && Da.PECAS) || {}).caixa_inspecao ? Da.PECAS.caixa_inspecao.r || 0 : 0, parametros: Ka, baldrame: ua ? ua.modoBaldrame : undefined, avaliarFam: sa }) : null;
if (Oa && Oa.op) { Ha = Ha.concat([{ op: "lote", id: "previa-rede", ops: [Oa.op] }]); Ia = i().aplicar(Ha); }
}
var Pa = ta.ligar({ estado: Ia, avaliarFam: sa, ops: Ha, famInst: Ja, parametros: Ka });
var Qa = k(Pa.avisos).concat(k(Pa.pendencias)).filter(function (Sa) { return /sem tubo \((água fria|esgoto)\)/.test(m(Sa.texto || Sa.motivo)); });
if (Pa.ok && Pa.rota && !Qa.length) return { ok: true };
var Ra = k(Pa.descartadas).map(function (Sa) { return Sa.motivo; })[0] || (Qa[0] ? Qa[0].texto || Qa[0].motivo : "sem traçado");
return { ok: false, motivo: m(Ra).slice(0, 200) };
} catch (Sa) { return { ok: false, motivo: "a conferência falhou: " + Sa.message }; }
}
function ja(pa, qa, ra, sa, ta, ua, va) {
var wa = pa.avaliarFam, xa = p(va), ya = { itens: [], pendencias: [], jaTem: [], ops: [], opsFam: [], ambId: ra.id };
var za = ra.fams.filter(function (Ka) { return Ka.peg; }).map(function (Ka) { return { peg: Ka.peg, classe: Ka.classe, av: Ka.av, id: Ka.f.id }; });
var Aa = e() && e().altura ? e().altura("RG") : null;
var Ba = ra.trechos.map(function (Ka) { var La = qa.porParede[Ka.paredeId]; return La && isFinite(La.base) ? La.base : null; }).filter(function (Ka) { return Ka != null; });
ra.base = Ba.length ? Math.min.apply(null, Ba) : l(ra.base, 0);
var Ca = { amb: ra, L: qa, avaliarFam: wa, ocupado: za, portas: V(qa, ra), molhada: [], molhadaParede: {}, yRamal: Aa && Aa.ok ? Aa.valor : null, semRamal: !!pa.semRamal, base: l(ra.base, 0) };
ra.fams.forEach(function (Ka) { if (Ka.classe && Ka.classe !== "base") Ca.molhada.push(Ka.peg ? Ka.peg.c : [l(Ka.f.x, 0), l(Ka.f.z, 0)]); });
var Da = {}; ra.fams.forEach(function (Ka) { if (Ka.classe) Da[Ka.classe] = (Da[Ka.classe] || 0) + 1; });
var Ea = ya.ops, Fa = {};
function Ga(Ka, La) { if (!Fa[Ka]) Fa[Ka] = []; Fa[Ka].push(La); }
function Ha(Ka, La, Ma) {
var Na = Ea.filter(function (Ua) { return Ua && Ua.op === "familia" && String(Ua.id) === String(Ka); })[0], Oa = Na && typeof wa === "function" ? ea(wa(Na.famId, Na.tipoId, Na.inst || {})) : null;
if (Oa) { Ma.orcamento = Oa.texto; return; }
var Pa = h(), Qa = Pa && Pa.familia ? Pa.familia(La) : null, Ra = Qa && Qa.comercial ? Qa.comercial.preco : null;
if (Ra && Ra.codigo && !Ra.estimativa) { Ga(Ka, { codigo: String(Ra.codigo), medida: "quantidade", fator: 1, rotulo: (Ma.nome + " (SINAPI " + Ra.codigo + ")").slice(0, 80) }); Ma.orcamento = "SINAPI " + Ra.codigo; return; }
var Sa = Ra && Ra.valor > 0 ? Ea.filter(function (Ua) { return Ua && Ua.op === "familia" && String(Ua.id) === String(Ka); })[0] : null, Ta = Sa && typeof wa === "function" ? wa(Sa.famId, Sa.tipoId, {}) : null;
if (Sa && Ta && Ta.valores && "Preco_unitario" in Ta.valores) {
Sa.inst = Sa.inst || {};
Sa.inst.Preco_unitario = Math.round(Ra.valor * 100) / 100; Sa.inst.Peca_catalogo = String(La); Sa.inst.Preco_provisorio = true; Sa.inst.Data_preco = String(Ra.data || "");
Sa.inst.Fonte_preco = "PROVISÓRIO — ficha da peça (SINAPI MG " + String(Ra.data || "") + (Ra.codigoReferencia ? ", insumo " + Ra.codigoReferencia : "") + (Ra.mais && Ra.mais.codigo ? " + composição " + Ra.mais.codigo : "") + "): " + String(Ra.criterio || "estimativa").slice(0, 160);
Sa.inst.Motivo_preco = "a SINAPI não tem composição do produto escolhido: a estimativa da ficha (o maior insumo da classe), sem a mão de obra da fixação — cotar com o fornecedor";
Ma.orcamento = "referência PROVISÓRIA (R$ " + Sa.inst.Preco_unitario.toFixed(2).replace(".", ",") + ")";
return;
}
if (Ra && Ra.valor > 0) ya.pendencias.push(Ma.nome + ": sem composição SINAPI da peça (o preço mostrado é estimativa" + (Ra.codigoReferencia ? " pela SINAPI " + Ra.codigoReferencia : "") + ") — dê a composição em Propriedades › Orçamento");
}
function Ia(Ka) {
var La = X("hid-chuveiro"), Ma = r + ra.id + "-chuveiro"; if (!La || Da.chuveiro || xa[Ma]) return null;
var Na = ba(wa, { famId: La.fam.id, tipoId: La.tipo.id, inst: {} }), Oa = I(Ka.rot), Pa = F(Ka.p, Oa, -(Na ? Na.z0 : 0));
var Qa = { op: "familia", id: Ma, famId: La.fam.id, tipoId: La.tipo.id, x: n(Pa[0]), y: n(Ca.base), z: n(Pa[1]), rotY: n(Ka.rot), inst: {}, equipar: ra.id, equiparSlot: "chuveiro" };
Ea.push(Qa); ya.opsFam.push(Qa); xa[Ma] = 1; Da.chuveiro = 1;
var Ra = { tipo: "peca", id: Ma, ambiente: ra.id, ambienteNome: ra.nome, slot: "chuveiro", nome: "Chuveiro (o kit põe o registro, o ponto na altura CH e o ralo do box)", famId: La.fam.id, tipoId: La.tipo.id,
regras: ["no eixo do box, na parede do fundo"], preco: fa({ famId: La.fam.id }, null, wa, {}) };
ya.itens.push(Ra); Ha(Ma, La.fam.id, Ra);
return Ra;
}
ta.forEach(function (Ka, La) {
if (Da[Ka.classe]) {
ya.jaTem.push(Ka.nome);
if (Ka.chuveiro && !Da.chuveiro) { var Ma = ra.fams.filter(function (jb) { return jb.classe === "box"; })[0]; if (Ma) Ia({ p: [l(Ma.f.x, 0), l(Ma.f.z, 0)], rot: l(Ma.f.rotY, 0) }); }
return;
}
var Na = r + ra.id + "-" + Ka.slot; if (xa[Na]) { ya.jaTem.push(Ka.nome); return; }
var Oa = Ka.slot === "maquina" ? ra.fams.filter(function (jb) { return jb.classe === "lavadora"; })[0] : null;
if (Oa) {
var Pa = { op: "familia", id: Na, famId: Ka.famId, tipoId: Ka.tipoId, x: n(l(Oa.f.x, 0)), y: n(Ca.base + l(Ka.y, 0)), z: n(l(Oa.f.z, 0)), rotY: n(l(Oa.f.rotY, 0)), inst: p(Ka.inst), equipar: ra.id, equiparSlot: Ka.slot };
Ea.push(Pa); ya.opsFam.push(Pa); xa[Na] = 1;
var Qa = { tipo: "peca", id: Na, ambiente: ra.id, ambienteNome: ra.nome, slot: Ka.slot, nome: Ka.nome + " — atrás da lava e seca " + Oa.f.id, famId: Ka.famId, tipoId: Ka.tipoId, escolha: "",
regras: Ka.regras.concat(["atrás da lava e seca já posta (" + Oa.f.id + ")"]), preco: fa(Ka, wa(Ka.famId, Ka.tipoId, Pa.inst), wa, Pa.inst) };
ya.itens.push(Qa); Ha(Na, Ka.famId, Qa);
return;
}
var Ra = ua[La] || 0, Sa = ca(Ca, Ka, Ra);
if (!Sa.ok) { ya.pendencias.push(Ka.nome + ": " + Sa.motivo + " — posicione à mão ou aumente o cômodo"); return; }
if (Ra && Ra >= Sa.alternativas) ya.semAlternativa = true;
var Ta = da(Ka, Sa.pos, Na, ra.id, Ca.base); Ea.push(Ta); ya.opsFam.push(Ta); xa[Na] = 1;
var Ua = wa(Ta.famId, Ta.tipoId, Ta.inst), Va = P(Ta, Ua);
if (Ka.reserva) za.push({ peg: J(Sa.pos.peg.c, Sa.pos.peg.u, Sa.pos.peg.v, Sa.pos.peg.hu, Sa.pos.peg.hv, Ca.base, Ca.base + 0.85), classe: "reserva", id: Na });
else if (Va) za.push({ peg: Va, classe: Ka.classe, av: Ua, id: Na });
Ca.molhada.push(Va ? Va.c : [Ta.x, Ta.z]); Ca.molhadaParede[Sa.pos.tr.paredeId] = 1;
var Wa = { tipo: "peca", id: Na, ambiente: ra.id, ambienteNome: ra.nome, slot: Ka.slot, nome: Ka.nome, famId: Ka.famId, tipoId: Ka.tipoId, escolha: Ka.escolha || "",
regras: Ka.regras.concat(Sa.pos.qual === "cod" ? ["não coube o recomendado: usado o MÍNIMO de código"] : []), preco: fa(Ka, Ua, wa, Ta.inst), parede: Sa.pos.tr.paredeId };
ya.itens.push(Wa);
Ha(Na, Ka.famId, Wa);
if (Ka.chuveiro) {
var Xa = X("hid-chuveiro"), Ya = r + ra.id + "-chuveiro";
if (Xa && !Da.chuveiro && !xa[Ya]) {
var Za = ba(wa, { famId: Xa.fam.id, tipoId: Xa.tipo.id, inst: {} }), _a = Sa.pos.fc, $a = _a.p(Sa.pos.t), ab = F($a, _a.n, -(Za ? Za.z0 : 0));
var bb = { op: "familia", id: Ya, famId: Xa.fam.id, tipoId: Xa.tipo.id, x: n(ab[0]), y: n(Ca.base), z: n(ab[1]), rotY: n(_a.rot), inst: {}, equipar: ra.id, equiparSlot: "chuveiro" };
Ea.push(bb); ya.opsFam.push(bb); xa[Ya] = 1;
var cb = { tipo: "peca", id: Ya, ambiente: ra.id, ambienteNome: ra.nome, slot: "chuveiro", nome: "Chuveiro (o kit põe o registro, o ponto na altura CH e o ralo do box)", famId: Xa.fam.id, tipoId: Xa.tipo.id,
regras: ["no eixo do box, na parede do fundo"], preco: fa({ famId: Xa.fam.id }, null, wa, {}) };
ya.itens.push(cb); Ha(Ya, Xa.fam.id, cb);
}
var db = Ua && Ua.valores ? Ua.valores : {}, eb = String(db.Modelo).toLowerCase() === "canto", fb = String(db.Porta).toLowerCase() !== "abrir";
var gb = n((l(db.Largura, 0) + (eb ? l(db.Profundidade, 0) : 0)) * l(db.Altura, 0));
if (gb > 0) {
Ga(Na, { codigo: "102180", medida: "servico:vidro_frente", fator: 1, rotulo: "Box — vidro temperado 8 mm da frente (SINAPI 102180, m2)" });
if (eb) Ga(Na, { codigo: "102180", medida: "servico:vidro_lateral", fator: 1, rotulo: "Box — vidro temperado 8 mm da lateral (SINAPI 102180, m2)" });
Ga(Na, { codigo: "102189", medida: "quantidade", fator: 1, rotulo: fb ? "Box — ferragens da folha de correr (SINAPI 102189 equivalente, PROVISÓRIO)" : "Box — ferragens da porta de abrir (SINAPI 102189)" });
Wa.regras.push("orçamento: vidro " + o(gb) + " m² (SINAPI 102180) + ferragens (SINAPI 102189" + (fb ? ", equivalente PROVISÓRIA do kit de correr — cotar com o fornecedor" : "") + ")");
}
}
if (Ka.barras) { Ga(Na, { codigo: "100868", medida: "quantidade", fator: 2, rotulo: "Barras de apoio horizontais da bacia PNE, inox 80 cm (SINAPI 100868) — NBR 9050 7.7.2.2" });
Ga(Na, { codigo: "100867", medida: "quantidade", fator: 1, rotulo: "Barra de apoio vertical da bacia PNE, inox 70 cm (SINAPI 100867) — NBR 9050 7.7.2.2" }); }
if (Ka.pne && Ka.slot === "lavatorio") {
var hb = y("lavatorio_superficie"), ib = Ua && Ua.valores ? l(Ua.valores.Altura_borda, 0) : 0;
if (hb && hb.max != null && ib > hb.max + s) { Ta.y = n(Ca.base + hb.max - ib); Wa.regras.push("NBR 9050 " + hb.item + ": superfície a " + o(hb.max) + " m (a peça desce " + o(ib - hb.max) + " m)"); }
else if (!hb) ya.pendencias.push("lavatório PNE: a faixa de altura da NBR 9050 (7.5/7.8) não carregou do HidNormas — confira 0,78 a 0,80 m");
}
if (Sa.pos.base) Wa.regras.push("sobre a base planejada " + Sa.pos.base.id + " (o tampo de pedra no topo dela)");
});
ra.fams.forEach(function (Ka) { var La = Q(Ka.f.famId); if (La && La.piso && Ka.classe) ya.pendencias.push(m(Ka.f.id) + " (" + m(Ka.f.famId) + "): " + R); });
if (sa === "cozinha" || sa === "gourmet") ya.pendencias.push("ponto do filtro/purificador: sem família e sem altura com fonte no acervo (a tabela da Tigre p.40 não tem a linha) — a torneira da pia atende; para purificador de parede, ponha uma torneira de parede no ponto e confira a altura no manual do purificador");
if (sa === "banheiro_pne") {
var Ja = y("giro_diametro");
if (Ja && Ja.min != null) {
if (!ka(ra, za, Ja.min)) ya.pendencias.push("NBR 9050 " + Ja.item + ": o giro de Ø " + o(Ja.min) + " m não cabe livre no cômodo com as peças — aumente o banheiro ou reveja o layout");
else ya.itens.forEach(function (Ka) { if (Ka.slot === "bacia") Ka.regras.push("NBR 9050 " + Ja.item + ": giro de Ø " + o(Ja.min) + " m livre conferido"); });
}
}
Object.keys(Fa).forEach(function (Ka) { Ea.push({ op: "orcar", id: Ka, servicos: Fa[Ka] }); });
ha(pa, Ea.slice(), wa).forEach(function (Ka) { Ea.push(Ka); });
return ya;
}
function ka(pa, qa, ra) {
var sa = pa.pts, ta = sa.map(function (Aa) { return Aa[0]; }), ua = sa.map(function (Aa) { return Aa[1]; }), va = ra / 2;
for (var wa = Math.min.apply(null, ta) + va; wa <= Math.max.apply(null, ta) - va + s; wa += 0.1) for (var xa = Math.min.apply(null, ua) + va; xa <= Math.max.apply(null, ua) - va + s; xa += 0.1) {
var ya = l(pa.base, 0), za = J([wa, xa], [1, 0], [0, 1], va, va, ya, ya + 0.3);
if (!M(za, sa)) continue;
if (!qa.some(function (Aa) { return Aa.peg.y0 < ya + 0.3 && L(za, Aa.peg); })) return true;
}
return false;
}
var la = { banheiro: ["bacia", "lavatorio", "chuveiro"], banheiro_pne: ["bacia", "lavatorio", "chuveiro"], lavabo: ["bacia", "lavatorio"], cozinha: ["pia"], gourmet: ["pia"], servico: ["tanque"] };
var ma = { bacia: "bacia sanitária", lavatorio: "lavatório / cuba", chuveiro: "chuveiro", pia: "pia / cuba com torneira", tanque: "tanque", maquina: "ponto da lavadora (torneira de máquina e ralo)" };
function na(pa) {
pa = pa || {};
var qa = pa.estado, ra = pa.avaliarFam, sa = T(qa, ra), ta = { problemas: [] };
if (!sa) return ta;
var ua = e(), va = j(), wa = k(qa && qa.instalacoes && qa.instalacoes.trechos);
var xa = k(qa && qa.familias).some(function (ya) { return /aquecedor|boiler|caldeira/.test(m(ya.famId)); });
sa.ambientes.forEach(function (ya) {
var za = pa.tipos && pa.tipos[ya.id] ? { tipo: pa.tipos[ya.id] } : B(ya.nome, ya.area), Aa = za.tipo; if (!Aa) return;
var Ba = ya.nome || ya.id, Ca = {};
ya.fams.forEach(function (Ga) { if (Ga.classe) Ca[Ga.classe] = 1; });
var Da = k(la[Aa]).filter(function (Ga) { return !Ca[Ga]; });
if (Ca.lavadora && !Ca.maquina && Da.indexOf("maquina") < 0) Da.push("maquina");
var Ea = Aa === "gourmet" && !!Ca.churrasqueira && Da.indexOf("pia") >= 0;
if (Da.length) {
var Fa = ga({ estado: qa, avaliarFam: ra, ops: pa.ops, ambientes: [ya.id], padrao: pa.padrao, bacia: pa.bacia, validar: pa.validar === true });
ta.problemas.push({ tipo: "hid-equipar-falta", gravidade: "erro", titulo: Ba + ": falta " + Da.map(function (Ga) { return ma[Ga]; }).join(", "),
texto: "O " + (C[Aa] || Aa).toLowerCase() + " pede " + k(la[Aa]).map(function (Ga) { return ma[Ga]; }).join(", ") + " (docs/arquitetura/interiores/PADROES-AMBIENTES.md §3) e o modelo não tem " + Da.map(function (Ga) { return ma[Ga]; }).join(", ") + ".",
solucoes: Fa.ops && Fa.ops.length ? [{ id: "equipar", texto: Ea ? "Colocar bancada com cuba (pia de cozinha) ao lado da churrasqueira — com o kit de água e esgoto (caixa de gordura)" : "Equipar o ambiente (põe o que falta, com o kit)", ops: Fa.ops, origem: q }] : [{ id: "", texto: "não coube automático: " + Fa.pendencias.map(function (Ga) { return Ga.texto; }).join("; ") }],
pecas: ya.fams.map(function (Ga) { return String(Ga.f.id); }), ambiente: ya.id });
}
ya.fams.forEach(function (Ga) {
if (!Ga.classe || Ga.classe === "base" || Ga.classe === "box" || Ga.classe === "churrasqueira" || Ga.classe === "lavadora") return;
var Ha = ua && ua.tipoDaFamilia ? ua.tipoDaFamilia(Ga.f.famId, Ga.f.tipoId) : null, Ia = Ha && ua.kits ? ua.kits()[Ha] : null;
var Ja = va && Ga.av ? va.conectoresDe(Ga.av, Ga.f) : [], Ka = Ja.filter(function (Sa) { return Sa.sistema === "agua_fria"; }), La = (Ga.f.famId || "") + " " + Ga.f.id;
var Ma = Ia && Ia.agua && (Ia.agua.tipo === "torneira" || Ia.agua.tipo === "ancora");
if (!Ka.length && !Ma && Ga.classe !== "maquina") {
var Na = Ja.filter(function (Sa) { return Sa.parede; })[0] || Ja[0], Oa = X("hid-torneira", /Cozinha de Parede|Lavat/i);
var Pa = Na && Oa ? [{ id: "torneira", texto: "Pôr a torneira de parede no ponto (família hid-torneira, atrás da peça)", ops: [{ op: "familia", id: r + "tn-" + Ga.f.id, famId: Oa.fam.id, tipoId: Oa.tipo.id, x: Na.x, y: n(Na.y + 0.2), z: Na.z, rotY: l(Ga.f.rotY, 0), inst: {} }] }] : [];
ta.problemas.push({ tipo: "hid-equipar-sem-agua", gravidade: "erro", titulo: Ba + ": " + La + " recebe água e não tem o ponto de água fria",
texto: "A peça é de água (cuba, lavatório, tanque ou pia) e a família não expõe o conector de água fria: o Traçar automaticamente leva só o esgoto. Troque pela família da biblioteca (que tem o ponto) ou ponha a torneira.", solucoes: Pa, pecas: [String(Ga.f.id)] });
}
var Qa = Q(Ga.f.famId);
if (Qa && Qa.piso) ta.problemas.push({ tipo: "hid-equipar-ilha", gravidade: "aviso", titulo: Ba + ": " + La + " — pontos de piso (ilha)", texto: R.charAt(0).toUpperCase() + R.slice(1) + ".",
solucoes: [{ id: "", texto: "traçar à mão: Instalações › Tubo de água fria / Tubo de esgoto, do ponto da ilha até a parede (o Mostrar no 3D leva até a ilha)" }], pecas: [String(Ga.f.id)], ambiente: ya.id });
k(Ga.av && Ga.av.escolhas).forEach(function (Sa) {
var Ta = g(), Ua = /cozinha/.test(m(Ga.f.famId)) ? "cozinha" : "banheiro", Va = {};
var Wa = Ta && Ta.padraoDe && Ga.av && Ga.av.valores && Ga.av.valores.Padrao_metais ? Ta.padraoDe(Ga.av.valores.Padrao_metais) : (pa.padrao || "medio");
var Xa = Ta ? Y(Ta.torneirasDe(Ua).filter(function (Ya) { return Ya.instalacao === "mesa"; }), Wa) : null;
if (Xa) Va[Sa.campo] = Xa.id;
ta.problemas.push({ tipo: "hid-equipar-torneira", gravidade: "aviso", titulo: Ba + ": " + La + " — torneira não escolhida", texto: Sa.texto,
solucoes: Xa ? [{ id: "torneira-padrao", texto: "Usar a torneira de mesa " + Ta.rotuloTorneira(Xa), ops: [{ op: "instancia", id: Ga.f.id, inst: Va }] }] : [], pecas: [String(Ga.f.id)] });
});
if (!pa.aposTracar && !wa.length) return;
var Ra = Ja.filter(function (Sa) {
if (Sa.sistema !== "agua_fria" && Sa.sistema !== "esgoto" && !(Sa.sistema === "agua_quente" && xa)) return false;
return !wa.some(function (Ta) { return Ta.sistema === Sa.sistema && [Ta.p1, Ta.p2].some(function (Ua) { return Math.hypot(Ua.x - Sa.x, Ua.y - Sa.y, Ua.z - Sa.z) <= 0.02; }); });
});
if (Ra.length) ta.problemas.push({ tipo: "hid-equipar-sem-tubo", gravidade: "erro", titulo: Ba + ": " + La + " com ponto sem tubo",
texto: (Qa && Qa.piso ? R.charAt(0).toUpperCase() + R.slice(1) + ". " : "") +
"Pontos sem tubo: " + Ra.map(function (Sa) { return Sa.nome + " (" + Sa.sistema.replace("_", " ") + ")"; }).join("; ") + ".",
solucoes: [{ id: "tracar", texto: "Traçar automaticamente o ambiente", acao: "tracar", ambiente: ya.id }], pecas: [String(Ga.f.id)] });
});
});
return ta;
}
var oa = { gerar: ga, auditar: na, classificar: B, programa: aa, leitura: T, posicionar: ca, REGRAS: t, NOMES: C, OBRIG: la, ORIGEM: q, PREF: r,
_int: { sobrepoe: L, obb: J, faceDe: U, livres: W, giroLivre: ka, classeDe: S } };
a.HidEquipar = oa;
if (typeof module !== "undefined" && module.exports) module.exports = oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
