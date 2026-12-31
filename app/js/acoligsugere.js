/*RA:17b19f6eb63e5be5b7a4a2862d782dc6:49c6a65ae8cf327731476ca11f81d8c1*/
(function (a) {
"use strict";
function b(da, ea) { if (a[da]) return a[da]; if (typeof require === "function") { try { return require(ea); } catch (fa) {} } return null; }
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("PerfisAco", "./perfisaco.js"); }
function e() { return b("AcoMateriais", "./acomateriais.js"); }
function f() { return b("AcoLigTipos", "./acoligtipos.js"); }
function g() { return b("AcoLigCalc2", "./acoligcalc2.js"); }
function h() { return b("AcoDimensionar", "./acodimensionar.js"); }
function i() { return b("AcoLigFundacao", "./acoligfundacao.js"); }
function j(da, ea) { if (da == null || da === "") return ea; var fa = Number(da); return isFinite(fa) ? fa : ea; }
function k(da) { return Array.isArray(da) ? da : []; }
function l(da, ea) { if (da == null || !isFinite(da)) return "—"; ea = ea == null ? 1 : ea; return (Math.round(da * Math.pow(10, ea)) / Math.pow(10, ea)).toFixed(ea).replace(".", ","); }
function m(da, ea) { return [da[0] - ea[0], da[1] - ea[1], da[2] - ea[2]]; }
function n(da, ea) { return [da[0] + ea[0], da[1] + ea[1], da[2] + ea[2]]; }
function o(da, ea) { return [da[0] * ea, da[1] * ea, da[2] * ea]; }
function p(da, ea) { return da[0] * ea[0] + da[1] * ea[1] + da[2] * ea[2]; }
function q(da) { return Math.sqrt(p(da, da)); }
function r(da) { var ea = q(da); return ea > 1e-12 ? o(da, 1 / ea) : [0, 0, 0]; }
function s(da, ea) { return q(m(da, ea)); }
var t = [0, 1, 0], u = Math.cos(15 * Math.PI / 180), v = 1.10;
var w = {
"R-VP-RIG": "Nó RÍGIDO no cálculo e viga chegando na MESA do pilar: ligação de momento — chapa de extremidade estendida (enrijecedores de continuidade quando a mesa ou a alma do pilar não resistem à força da mesa da viga), viga soldada direto ou talas de mesa; se nenhuma passa, mísula.",
"R-VP-RIG-A": "Nó RÍGIDO com a viga na ALMA do pilar: o momento entra pela alma (fraca fora do plano) — a melhor solução é girar o pilar; se não der, chapa de topo com enrijecedores entre as mesas do pilar (verificação da alma fora do plano: não automática).",
"R-VP-ROT": "Nó ROTULADO (cálculo ou padrão) com a viga na MESA do pilar: ligação flexível — chapa simples (a mais econômica), cantoneira dupla ou chapa de topo curta; reação alta: assento enrijecido.",
"R-VP-ROT-A": "Nó ROTULADO com a viga na ALMA do pilar: ligação flexível entre as mesas — chapa simples ou cantoneira dupla (a viga tem de caber entre as mesas, senão recorte das mesas da viga) ou assento.",
"R-VV-REC": "Viga em viga com os TOPOS alinhados: a mesa de cima da secundária é recortada e a alma é ligada à alma da principal (chapa simples ou cantoneira dupla).",
"R-VV-LIV": "Viga em viga com a secundária MAIS BAIXA que a altura livre da alma da principal: sem recorte — chapa simples, chapa de topo curta ou cantoneira dupla.",
"R-EV": "Emenda de viga COLINEAR: talas de alma e mesa parafusadas (sem solda na obra), chapas de topo ou talas soldadas.",
"R-CUM": "Duas vigas inclinadas que se encontram nas pontas (cumeeira): chapas de topo aparafusadas.",
"R-EP": "Emenda de PILAR (dois pilares colineares): talas com contato pleno; chapas de topo quando o perfil muda; soldada como alternativa.",
"R-BASE-ENG": "Base ENGASTADA no cálculo: placa de base engastada; placa grossa (> 31,5 mm) ou que não passa → nervuras (enrijecedores); cortante acima do que os chumbadores aguentam → barra de cisalhamento.",
"R-BASE-ROT": "Base ROTULADA: placa de base rotulada com 4 chumbadores; cortante alta → barra de cisalhamento; fundação existente → chumbador químico.",
"R-CV": "Diagonal de contraventamento: gusset no nó (ponta perto do pilar) ou no meio do vão da viga; barra redonda → rosca, porca e chapa de apoio.",
"R-TRE": "Três ou mais barras concorrentes: nó de treliça com gusset aparafusado (perfis abertos).",
"R-TUB": "Barras de perfil tubular: nó soldado T/Y (uma diagonal) ou K com afastamento (duas), pela NBR 16239.",
"R-TER": "Terça apoiada na viga: clip de terça.",
"R-CFG": "Tipologia PREFERIDA na configuração das ligações da obra para esta situação (js/acoligconfig.js): vem primeiro se passar; se não passar, as da regra do encontro vêm na frente.",
"R-TAB": "Padrão da EMPRESA para esta combinação de seções (tabela guardada pelo usuário): consultado PRIMEIRO; a ligação continua dimensionada e, se não passar, as alternativas das regras vêm atrás.",
"R-EB": "Emenda de barra tracionada (cantoneira, U ou chapa colineares): talas parafusadas na aba/alma ligada (cantoneira, U) ou dos dois lados (chapa).",
"R-CRUZ": "Duas diagonais que se cruzam: a interrompida é emendada por talas e um parafuso no cruzamento trava as duas.",
"R-CON": "Viga que PASSA ao lado do pilar (viga de rolamento, viga apoiada de lado): consolo soldado no pilar, com a viga sentada nele.",
"R-INC": "Coerência com o cálculo: ligação RÍGIDA (ou semirrígida) num nó que o cálculo trata como ROTULADO (ou flexível num nó rígido) muda o comportamento da estrutura — a opção vai com o aviso e a recomendação de recalcular.",
"R-VP-TUB": "Viga em pilar TUBULAR (nó rotulado): chapa simples soldada na parede do tubo (tubo circular: a parede é verificada pela EN 1993-1-8, Tabela 7.2) ou chapa passante (atravessa o tubo e tira o momento da parede — vale também no tubo retangular).",
"R-VP-TUB-RIG": "Viga em pilar TUBULAR com nó RÍGIDO: anel (colar) externo em volta do tubo — NÃO dimensionado no sistema (fórmulas fora do motor); dimensionar à parte.",
"R-ALT": "Outra tipologia do catálogo que SERVE nesta geometria (fora das mais usadas para o encontro): dimensionada e ranqueada depois das da regra; se não combina com o nó do cálculo, vai com o aviso R-INC. O \"Ligar todos os nós\" não a escolhe.",
"R-VSP": "Viga CONTÍNUA sobre o pilar (o pilar acaba sob a viga): chapa de cabeça no topo do pilar, 4 parafusos na mesa de baixo e par de enrijecedores de apoio na viga."
};
function x(da) {
var ea = da.perfil || {}, fa = d(), ga = ea.cat && fa && fa.obter ? fa.obter(ea.cat) : null;
if (ga && ga.d) return { nome: ga.nome, forma: ga.forma, d: ga.d, bf: ga.bf, tw: ga.tw, tf: ga.tf, r: j(ga.r, 0), A: ga.A, Zx: ga.Zx, Wx: ga.Wx, Ix: ga.Ix, massa: ga.massa };
if (ga && ga.forma === "L") return { nome: ga.nome, forma: "L", b: j(ga.a, 76), t: ga.t, xc: j(ga.xc, 20), A: ga.A };
if (ga) return { nome: ga.nome, forma: ga.forma, d: j(ga.d, j(ga.D, j(ga.h, 0))), h: j(ga.h, 0) || undefined, b: j(ga.b, j(ga.B, 0)), t: j(ga.t, j(ga.tdes, 0)), A: ga.A, Wx: ga.Wx, Zx: ga.Zx };
var ha = 1000;
return { nome: ea.cat || ea.forma || "perfil", forma: ea.forma, d: j(ea.d, 0) * ha, bf: j(ea.bf, 0) * ha, tw: j(ea.tw, 0) * ha, tf: j(ea.tf, 0) * ha, r: j(ea.r, 0) * ha, b: j(ea.b || ea.a, 0) * ha, t: j(ea.t, 0) * ha };
}
function y(da) { return /^(HSS|TUBO|TC|TQ|TR|CHS|RHS|SHS)/i.test(String(da.nome || "")) || /tubo|circ|ret/i.test(String(da.forma || "")) && !(da.d > 0 && da.bf > 0); }
function z(da, ea) {
var fa = String((da.metal && da.metal.papel) || da.tipo || ""), ga = ea ? ea.perfil || {} : {};
if (ga.forma === "circ" && j(ga.d, 1) < 0.04) return "diagonal";
if (/contravent|diagonal|m[aã]o.?francesa/i.test(fa)) return "diagonal";
if (/tirante|pendural/i.test(fa)) return "tirante";
if (da.tipo === "pilar" || /^pilar/i.test(fa) || (ea && Math.abs(p(ea.X, t)) >= u)) return "pilar";
if (/ter[cç]a|travessa/i.test(fa)) return "terca";
return "viga";
}
function A(da, ea) { var fa = e(), ga = fa && fa.aco ? fa.aco(da) : null; return ga ? { id: ga.id, fy: ga.fy, fu: ga.fu } : ea; }
function B(da) { return [{ qual: "ini", P: n(da.P0, [0, 0, 0]) }, { qual: "fim", P: n(da.P0, o(da.X, da.L)) }]; }
function C(da, ea, fa) { var ga = m(da, ea), ha = p(ga, fa); return q(m(ga, o(fa, ha))); }
function D(da, ea) { return p(m(da, ea.P0), ea.X); }
function E(da, ea) {
ea = ea || {};
var fa = c(), ga = [];
if (!fa) return { ok: false, motivo: "O motor das peças (js/metalpeca.js) não carregou." };
var ha = [];
k(da).forEach(function (nb) {
var ob = fa.membro(nb); if (!ob) return;
var pb = x(ob), qb = z(nb, ob);
ha.push({ id: String(nb.id), caixa: nb, mb: ob, papel: qb, perfil: pb, aco: A((nb.metal && nb.metal.aco) || nb.aco, { id: "ASTM A572 Gr.50", fy: 345, fu: 450 }), tubo: y(pb) });
});
if (!ha.length) return { ok: false, motivo: "Selecione peças de aço (pilar, viga, diagonal) — chapas e parafusos não contam." };
var ia = { ok: true, pecas: ha.map(function (nb) { return { id: nb.id, papel: nb.papel, perfil: nb.perfil, aco: nb.aco, tubo: nb.tubo, L: nb.mb && nb.mb.L }; }), avisos: ga, face: "mesa", angulo: 90, topoPilar: false, mesmoTopo: false, no: { rigido: null, fonte: "padrão", texto: "sem cálculo: o padrão do cálculo da estrutura desenhada é ROTULADO" } };
var ja = ha.filter(function (nb) { return nb.papel === "pilar"; }), ka = ha.filter(function (nb) { return nb.papel === "viga"; }), la = ha.filter(function (nb) { return nb.papel === "diagonal" || nb.papel === "tirante"; }), ma = ha.filter(function (nb) { return nb.papel === "terca"; });
var na = ha.filter(function (nb) { return nb.tubo; });
var oa = null, pa = null;
if (ha.length >= 3 || (na.length >= 2 && ha.length >= 2)) {
ia.relacao = na.length >= 2 ? "tubular" : "no-trelica";
ia.ordem = ha.map(function (nb) { return nb.id; });
var qa = la[0] || ha[ha.length - 1]; oa = qa;
if (na.length >= 2) { var ra = na.slice().sort(function (nb, ob) { return j(ob.perfil.d, j(ob.perfil.b, 0)) - j(nb.perfil.d, j(nb.perfil.b, 0)); })[0]; ia.banzo = ra.id; ia.diagonais = na.filter(function (nb) { return nb !== ra; }).map(function (nb) { return nb.id; }); ia.ligTubo = ia.diagonais.length >= 2 ? "K" : "T"; ia.angulo = J(ra.mb.X, na.filter(function (nb) { return nb !== ra; })[0].mb.X); }
} else if (ha.length === 1) {
oa = ha[0];
if (oa.papel === "pilar") { ia.relacao = "base"; ia.ordem = [oa.id]; }
else return { ok: false, motivo: "Uma peça só: selecione também a peça onde ela chega (Ctrl + clique) — ou um PILAR para a placa de base." };
} else {
var sa = ha[0], ta = ha[1];
var ua = Math.abs(p(sa.mb.X, ta.mb.X)) > 0.996 && K(sa.mb, ta.mb).dPontas < 0.05 && sa.papel !== "pilar" && ta.papel !== "pilar";
if (ua) { ia.relacao = (sa.perfil.forma === "I" || (sa.perfil.bf > 0 && sa.perfil.tw > 0)) ? "emenda-viga" : "emenda-barra"; oa = sa; pa = ta; }
else if (ma.length === 1 && (ka.length === 1 || ja.length === 1)) { ia.relacao = "terca"; oa = ma[0]; pa = ka[0] || ja[0]; }
else if (la.length === 2 && G(la[0].mb, la[1].mb)) { oa = la[0]; pa = la[1]; ia.relacao = "cruz"; }
else if (la.length >= 1) { oa = la[0]; pa = ha.filter(function (nb) { return nb !== oa; })[0]; ia.relacao = "contraventamento"; }
else if (ja.length === 1 && ka.length === 1) {
oa = ka[0]; pa = ja[0]; ia.relacao = "viga-pilar";
var va = oa.mb, wa = B(pa.mb), xa = wa[0].P[1] >= wa[1].P[1] ? wa[0].P : wa[1].P, ya = p(m(xa, va.P0), va.X), za = n(va.P0, o(va.X, ya));
var Aa = m(xa, za); Aa = m(Aa, o(t, p(Aa, t)));
var Ba = Math.abs(p(va.B, t)) * j(va.s && va.s.alt, 0) / 2, Ca = za[1] - Ba, Da = za[1] + Ba, Ea = Math.max(j(pa.perfil.d, 200), j(pa.perfil.bf, 200)) / 2000 + 0.05;
if (Math.abs(p(va.X, t)) < 0.2 && ya > Ea && ya < va.L - Ea && q(Aa) < Math.max(j(oa.perfil.bf, 100), 100) / 2000 + 0.05 && xa[1] > Ca - 0.15 && xa[1] < Da + 0.01) {
ia.relacao = "viga-sobre-pilar"; ia.capDir = Math.abs(p(pa.mb.B, va.X)) >= Math.abs(p(pa.mb.A, va.X)) ? "d" : "bf"; ia.vigaSobre = { t: ya, folgaTopo: Math.round((Ca - xa[1]) * 1000) };
}
var Fa = Math.min.apply(null, B(oa.mb).map(function (nb) { return C(nb.P, pa.mb.P0, pa.mb.X); }));
var Ga = m(pa.mb.P0, va.P0), Ha = p(Ga, va.X), Ia = C(pa.mb.P0, va.P0, va.X) - 0, Ja = Math.max(j(pa.perfil.d, 250), j(pa.perfil.bf, 250)) / 1000;
if (ia.relacao === "viga-pilar" && Fa > Ja / 2 + j(oa.perfil.d, 300) / 1000 + 0.3 && Ha > 0.1 && Ha < va.L - 0.1 && Math.abs(p(va.X, t)) < 0.2) {
var Ka = n(va.P0, o(va.X, Ha)), La = m(Ka, pa.mb.P0); La = m(La, o(pa.mb.X, p(La, pa.mb.X)));
if (q(La) < Ja / 2 + 1.5) { ia.relacao = "consolo"; ia.consolo = { ponto: Ka, dist: q(La) }; }
}
}
else if (ja.length === 2) { oa = ta; pa = sa; ia.relacao = Math.abs(p(sa.mb.X, ta.mb.X)) > 0.996 ? "emenda-pilar" : "viga-pilar"; }
else {
var Ma = Math.abs(p(sa.mb.X, ta.mb.X)) > 0.996, Na = K(sa.mb, ta.mb);
if (Ma) { ia.relacao = (sa.perfil.forma === "I" || (sa.perfil.bf > 0 && sa.perfil.tw > 0)) ? "emenda-viga" : "emenda-barra"; oa = sa; pa = ta; }
else if (Na.dPontas < Math.max(sa.perfil.d || 200, ta.perfil.d || 200) / 1000 + 0.05 && I(sa.mb.X, ta.mb.X)) { ia.relacao = "cumeeira"; oa = sa; pa = ta; }
else {
var Oa = Math.min.apply(null, B(sa.mb).map(function (nb) { return C(nb.P, ta.mb.P0, ta.mb.X); })), Pa = Math.min.apply(null, B(ta.mb).map(function (nb) { return C(nb.P, sa.mb.P0, sa.mb.X); }));
oa = Oa <= Pa ? sa : ta; pa = oa === sa ? ta : sa; ia.relacao = "viga-viga";
}
}
ia.ordem = [oa.id, pa.id];
ia.angulo = J(oa.mb.X, pa.mb.X);
}
ia.principal = pa ? pa.id : null; ia.secundaria = oa ? oa.id : null;
if (oa && pa) {
var Qa = function (nb) { if (/^emenda|cumeeira/.test(ia.relacao)) return Math.min.apply(null, B(pa.mb).map(function (ob) { return s(nb, ob.P); })); return C(nb, pa.mb.P0, pa.mb.X); };
var Ra = B(oa.mb).sort(function (nb, ob) { return Qa(nb.P) - Qa(ob.P); })[0];
ia.ponta = Ra.qual; ia.no = ia.no || {}; ia.ponto = Ra.P;
if (ia.relacao === "viga-pilar" && pa.tubo) ia.pilarTubo = true;
if (ia.relacao === "viga-pilar" || ia.relacao === "viga-viga" || ia.relacao === "contraventamento") {
var Sa = m(Ra.P, pa.mb.P0); Sa = m(Sa, o(pa.mb.X, p(Sa, pa.mb.X)));
var Ta = q(Sa) > 0.005 ? r(Sa) : r(m(o(oa.mb.X, Ra.qual === "ini" ? 1 : -1), o(pa.mb.X, p(oa.mb.X, pa.mb.X))));
ia.face = Math.abs(p(Ta, pa.mb.B)) >= Math.abs(p(Ta, pa.mb.A)) ? "mesa" : "alma";
if (ia.relacao === "viga-viga") ia.face = "alma";
var Ua = D(Ra.P, pa.mb), Va = pa.mb.L;
ia.topoPilar = pa.papel === "pilar" && (Va - Ua) < Math.max(j(pa.perfil.d, 200), j(oa.perfil.d, 200)) / 1000 + 0.05;
if (pa.papel === "pilar") { var Wa = n(pa.mb.P0, o(pa.mb.X, pa.mb.L)), Xa = pa.mb.P0; ia.sobraPilarMm = Math.round((Math.max(Wa[1], Xa[1]) - (Ra.P[1] + Math.abs(p(oa.mb.B, t)) * j(oa.mb.s && oa.mb.s.alt, 0) / 2)) * 1000); }
ia.noMeio = Ua > 0.15 * pa.mb.L && Ua < 0.85 * pa.mb.L;
var Ya = ia.face === "mesa" ? pa.mb.B : pa.mb.A, Za = m(oa.mb.X, o(pa.mb.X, p(oa.mb.X, pa.mb.X)));
Za = m(Za, o(t, p(Za, t))); Ya = m(Ya, o(t, p(Ya, t))); Ya = q(Ya) > 1e-6 ? r(Ya) : Ya;
ia.inclinacao = Math.round(Math.asin(Math.min(1, Math.abs(p(oa.mb.X, t)))) * 180 / Math.PI * 10) / 10;
if (q(Za) > 1e-6) ia.obliquidade = Math.round(Math.acos(Math.min(1, Math.abs(p(r(Za), Ya)))) * 180 / Math.PI * 10) / 10;
if (ia.pilarTubo) {
var _a = /circ/.test(String(pa.perfil.forma || "")), $a = q(Za) > 1e-6 ? r(Za) : null;
if (_a && $a) { var ab = m(pa.mb.P0, Ra.P); ab = m(ab, o(pa.mb.X, p(ab, pa.mb.X))); ab = m(ab, o(t, p(ab, t))); ia.obliquidade = q(ab) > 0.005 ? Math.round(Math.acos(Math.min(1, Math.abs(p($a, r(ab))))) * 180 / Math.PI * 10) / 10 : 0; }
else if ($a) { var bb = m(pa.mb.B, o(t, p(pa.mb.B, t))), cb = m(pa.mb.A, o(t, p(pa.mb.A, t))); var db = q(bb) > 1e-6 ? Math.abs(p($a, r(bb))) : 0, eb = q(cb) > 1e-6 ? Math.abs(p($a, r(cb))) : 0; ia.obliquidade = Math.round(Math.acos(Math.min(1, Math.max(db, eb))) * 180 / Math.PI * 10) / 10; }
ia.face = "tubo";
}
if (ia.relacao === "viga-viga") {
var fb = H(oa.mb), gb = H(pa.mb);
ia.mesmoTopo = Math.abs(fb - gb) < Math.max(j(pa.perfil.tf, 10), 10) / 1000 + 0.02;
var hb = fb - j(oa.perfil.d, 0) / 1000, ib = gb - (j(pa.perfil.d, 0) - j(pa.perfil.tf, 0) - j(pa.perfil.r, 0)) / 1000;
ia.choqueBaixo = hb < ib - 0.002;
ia.cabeSemRecorte = j(oa.perfil.d, 0) <= j(pa.perfil.d, 0) - 2 * (j(pa.perfil.tf, 0) + j(pa.perfil.r, 0)) - 10 && (gb - fb) * 1000 >= j(pa.perfil.tf, 0) + j(pa.perfil.r, 0) - 1;
}
if (ia.relacao === "viga-pilar" && ia.face === "alma") {
var jb = j(pa.perfil.d, 0) - 2 * j(pa.perfil.tf, 0);
ia.cabeEntreMesas = j(oa.perfil.bf, 0) <= jb - 10;
if (!ia.cabeEntreMesas) ga.push("A viga (mesa de " + l(oa.perfil.bf, 0) + " mm) não cabe entre as mesas do pilar (" + l(jb, 0) + " mm livres): recorte das mesas da viga ou ligação na mesa.");
}
}
}
ia.A = oa ? oa.id : null; ia.B = pa ? pa.id : null;
try { Object.defineProperty(ia, "_caixas", { value: ha.map(function (nb) { return nb.caixa; }), enumerable: false }); } catch (nb) {}
N(ia, ha, ea.resultado, oa, pa);
if (!ia.esforcos || !ia.esforcos.length) O(ia, oa, pa);
if (ia.relacao === "base" && oa && i() && ea.fundacoes) {
var kb = oa.mb.X[1] >= 0 ? oa.mb.P0 : n(oa.mb.P0, o(oa.mb.X, oa.mb.L)), lb = i().fundacaoSob(kb, ea.fundacoes, {});
var mb = F(ea);
if (lb.ok) { ia.fundacao = lb.fundacao; ia.suporte = i().suporteLocal(lb.fundacao, kb, [j(oa.mb.B[0], 1), j(oa.mb.B[2], 0)]);
if (!ia.fundacao.fckInformado && mb) { ia.fundacao.fck = mb; ia.fundacao.fckInformado = true; ia.fundacao.fckOrigem = "tela Bases dos pilares"; } }
else { ia.semFundacao = lb.motivo; if (mb) ia.fckFundacao = mb;
ga.push("Placa de base sem fundação no modelo (" + lb.motivo + "): " + (mb ? "fck " + l(mb, 0) + " MPa da tela Bases dos pilares" : "fck 25 MPa") + " e A2/A1 = 1 de padrão, e a ancoragem no concreto (cone, gancho, borda) NÃO é verificada — desenhe a sapata/bloco sob o pilar (BIM › Fundação)."); }
}
return ia;
}
function F(da) {
var ea = da && da.resultado, fa = da && da.fckFundacao != null && da.fckFundacao !== "" ? da.fckFundacao : (ea && ea.parametros && ea.parametros.apoios ? ea.parametros.apoios.fckFundacao : null);
var ga = fa == null || fa === "" ? null : Number(String(fa).replace(",", "."));
return ga != null && isFinite(ga) && ga > 0 ? ga : null;
}
function G(da, ea) {
var fa = m(da.P0, ea.P0), ga = p(da.X, da.X), ha = p(da.X, ea.X), ia = p(ea.X, ea.X), ja = p(da.X, fa), ka = p(ea.X, fa), la = ga * ia - ha * ha;
if (la < 1e-9) return false;
var ma = (ha * ka - ia * ja) / la, na = (ga * ka - ha * ja) / la, oa = n(da.P0, o(da.X, ma)), pa = n(ea.P0, o(ea.X, na));
return s(oa, pa) < 0.3 && ma > 0.15 * da.L && ma < 0.85 * da.L && na > 0.15 * ea.L && na < 0.85 * ea.L;
}
function H(da) { var ea = da.P0, fa = n(da.P0, o(da.X, da.L)); return Math.max(ea[1], fa[1]) + Math.abs(p(da.B, t)) * j(da.s && da.s.alt, 0) / 2; }
function I(da, ea) {
var fa = [da[0], 0, da[2]], ga = [ea[0], 0, ea[2]], ha = q(fa), ia = q(ga);
if (ha < 1e-6 || ia < 1e-6) return true;
return Math.abs(p(fa, ga)) / (ha * ia) > 0.996;
}
function J(da, ea) { var fa = Math.min(1, Math.abs(p(da, ea))); return Math.round(Math.acos(fa) * 180 / Math.PI); }
function K(da, ea) { var fa = Infinity; B(da).forEach(function (ga) { B(ea).forEach(function (ha) { fa = Math.min(fa, s(ga.P, ha.P)); }); }); return { dPontas: fa }; }
function L(da, ea, fa) {
var ga = h(); if (!ga || !ga.estacoesMembro || !fa) return;
var ha = k(ea.modelo.membros).filter(function (la) { return String(la.peca) === String(fa.id); }); if (!ha.length) return;
var ia = 0, ja = 0, ka = false;
k(ea.combinacoes).forEach(function (la) { if (la.tipo !== "ELU") return; ha.forEach(function (ma) { ga.estacoesMembro(ea.analise, ma, la.id).forEach(function (na) { ka = true; ia = Math.max(ia, -j(na.N, 0)); ja = Math.max(ja, Math.sqrt(j(na.Mz, 0) * j(na.Mz, 0) + j(na.My, 0) * j(na.My, 0))); }); }); });
if (ka) { da.pilarN = ia; da.pilarM = ja; }
}
function M(da, ea, fa) {
var ga = h(); if (!ga || !ga.estacoesMembro || !fa) return;
var ha = k(ea.modelo.membros).filter(function (ma) { return String(ma.peca) === String(fa.id); }); if (!ha.length) { da.avisos.push("O pilar " + fa.id + " não está no último cálculo."); return; }
var ia = ha.slice().sort(function (ma, na) { return Math.max(na.a[1], na.b[1]) - Math.max(ma.a[1], ma.b[1]); })[0], ja = ia.a[1] >= ia.b[1] ? "ini" : "fim", ka = [];
k(ea.combinacoes).forEach(function (ma) {
if (ma.tipo !== "ELU") return;
var na = ga.estacoesMembro(ea.analise, ia, ma.id); if (!na.length) return;
var oa = ja === "ini" ? na[0] : na[na.length - 1];
ka.push({ comb: ma.id, N: oa.N, V: Math.sqrt(oa.Vy * oa.Vy + oa.Vz * oa.Vz), M: Math.sqrt(oa.Mz * oa.Mz + oa.My * oa.My) });
});
var la = (ia.pontas || {})[ja] || {};
da.no = { rigido: la.tipo === "rigida" || la.tipo === "continua" ? true : (la.tipo === "rotulada" ? false : null), tipo: la.tipo || null, fonte: "cálculo", texto: "o cálculo trata o topo do pilar " + ia.id + " como " + (la.tipo || "?") };
if (ka.length) { da.esforcos = ka; da.estimativa = false; da.origemEsforcos = "último cálculo da estrutura desenhada (" + ka.length + " combinações ELU, topo do pilar " + ia.id + ")"; da.membro = ia.id; }
}
function N(da, ea, fa, ga, ha) {
if (!fa || !fa.ok || !fa.modelo || !ga || da.relacao === "consolo") return;
if (da.relacao === "viga-sobre-pilar") { M(da, fa, ha); L(da, fa, ha); return; }
if (da.relacao === "viga-pilar" && ha && ha.papel === "pilar") L(da, fa, ha);
var ia = h(), ja = k(fa.modelo.membros).filter(function (oa) { return String(oa.peca) === String(ga.id); })[0];
if (!ja) { da.avisos.push("A peça " + ga.id + " não está no último cálculo (calcule de novo depois de mudar o modelo)."); return; }
var ka = "ini";
if (da.relacao === "base") ka = (ja.a && ja.b && ja.a[1] <= ja.b[1]) ? "ini" : "fim";
else if (da.ponto && ja.a && ja.b) ka = s(da.ponto, ja.a) <= s(da.ponto, ja.b) ? "ini" : "fim";
var la = (ja.pontas || {})[ka] || {};
da.no = { rigido: la.tipo === "rigida" || la.tipo === "continua" ? true : (la.tipo === "rotulada" ? false : null), tipo: la.tipo || null, fonte: "cálculo", texto: "o cálculo trata a ponta " + (ka === "ini" ? "inicial" : "final") + " de " + ja.id + " como " + (la.tipo || "?") + (la.motivo ? " (" + la.motivo + ")" : "") };
if (da.relacao === "base") {
var ma = k(fa.modelo.bases).filter(function (oa) { return String(oa.peca) === String(ga.id); })[0];
da.no = { rigido: ma ? ma.tipo === "engastada" || ma.tipo === "engaste" : null, tipo: ma ? ma.tipo : null, fonte: "cálculo", texto: ma ? "base " + ma.tipo + " no cálculo" : "o pilar não é base no cálculo" };
}
if (!ia || !ia.estacoesMembro) return;
var na = [];
k(fa.combinacoes).forEach(function (oa) {
if (oa.tipo !== "ELU") return;
var pa = ia.estacoesMembro(fa.analise, ja, oa.id); if (!pa.length) return;
var qa = ka === "ini" ? pa[0] : pa[pa.length - 1];
na.push({ comb: oa.id, N: qa.N, V: Math.sqrt(qa.Vy * qa.Vy + qa.Vz * qa.Vz), M: Math.sqrt(qa.Mz * qa.Mz + qa.My * qa.My), Vx: qa.Vy, Vz: qa.Vz });
});
if (na.length) { da.esforcos = na; da.estimativa = false; da.origemEsforcos = "último cálculo da estrutura desenhada (" + na.length + " combinações ELU, ponta " + ka + " de " + ja.id + ")"; da.membro = ja.id; }
}
function O(da, ea, fa) {
var ga = ea ? ea.perfil : {}, ha = ea ? ea.aco.fy : 345, ia = ea ? ea.mb.L : 6, ja = [], ka = "";
if (da.relacao === "base") {
var la = j(ga.A, 3000), ma = 0.25 * la * ha / v / 1000, na = j(ga.Zx, 0) * ha / v / 1e6;
ja = [{ comb: "estimativa", N: -ma, V: 0.05 * ma, M: 0.15 * na }];
ka = "base: compressão de 25 % de A·fy/γa1 do pilar (" + l(ma, 0) + " kN), cortante de 5 % e, na engastada, momento de 15 % do resistente (" + l(0.15 * na, 1) + " kN·m)";
} else if (da.relacao === "contraventamento" || da.relacao === "no-trelica" || da.relacao === "tubular") {
var oa = j(ga.A, 900), pa = 0.5 * oa * ha / v / 1000; ja = [{ comb: "estimativa", N: pa, V: 0, M: 0 }, { comb: "estimativa-c", N: -0.5 * pa, V: 0, M: 0 }];
ka = "barra: tração de 50 % de Ag·fy/γa1 (" + l(pa, 0) + " kN) e compressão de metade disso";
} else if (da.relacao === "consolo") {
var qa = j(ga.Zx, 0) || 600000, ra = qa * ha / v / 1e6, sa = 2 * (2 * ra / Math.max(ia / 2, 1));
ja = [{ comb: "estimativa", V: sa, M: 0, N: 0 }];
ka = "consolo: a viga apoiada passa por cima — reação de dois vãos de " + l(ia / 2, 2) + " m com a viga a 50 % do momento resistente (P = " + l(sa, 0) + " kN; ponte rolante: use o valor do fabricante)";
} else if (da.relacao === "viga-sobre-pilar") {
var ta = fa ? fa.perfil : {}, ua = j(ga.Zx, 0) || j(ga.Wx, 0) * 1.12 || 300000, va = ua * ha / v / 1e6, wa = Math.max(5 * va / Math.max(ia, 1), 0.25 * j(ta.A, 3000) * (fa ? fa.aco.fy : 345) / v / 1000);
ja = [{ comb: "estimativa", N: -wa, V: 0.05 * wa, M: 0 }];
ka = "viga contínua sobre o pilar: reação de dois vãos com a viga a 50 % do momento resistente (5·MRd/L) e no mínimo 25 % de A·fy/γa1 do pilar — R = " + l(wa, 0) + " kN; força horizontal de 5 %";
} else if (da.relacao === "terca") {
ja = [{ comb: "estimativa", V: 5, M: 0, N: 0 }]; da.reacaoTerca = { normal: 5, cima: 3, paralela: 1 }; ka = "terça: reação de 5 kN para baixo e 3 kN de sucção (valores típicos)";
} else {
var xa = j(ga.Zx, 0) || j(ga.Wx, 0) * 1.12 || 300000, ya = xa * ha / v / 1e6, za = Math.min(2 * ya / Math.max(ia, 0.5), 0.5 * 0.6 * ha * j(ga.d, 300) * j(ga.tw, 6) / v / 1000);
ja = [{ comb: "estimativa", V: za, M: ya / 3, N: 0 }];
ka = "viga de " + l(ia, 2) + " m com carga uniforme que a leva a 50 % do momento resistente (MRd = " + l(ya, 1) + " kN·m): V = 2·MRd/L = " + l(za, 1) + " kN" + (da.relacao === "viga-pilar" || /emenda|cumeeira/.test(da.relacao) ? "; M na ligação rígida = MRd/3 = " + l(ya / 3, 1) + " kN·m" : "");
}
da.esforcos = ja; da.estimativa = true; da.origemEsforcos = "ESTIMATIVA (sem cálculo da estrutura): " + ka;
}
function P(da, ea) {
var fa = {}; k(da.pecas).forEach(function (ra) { fa[ra.id] = ra; });
var ga = fa[da.A] || {}, ha = fa[da.B] || {}, ia = { viga: ga.perfil, apoio: ha.perfil || ga.perfil, face: /^(cumeeira|emenda)/.test(da.relacao) ? "nenhuma" : da.face, acoViga: ga.aco, acoApoio: ha.aco || ga.aco, esforcos: da.esforcos, estimativa: da.estimativa, topoPilar: !!da.topoPilar };
if (da.entradaExtra) Object.keys(da.entradaExtra).forEach(function (ra) { ia[ra] = da.entradaExtra[ra]; });
if (da.pilarN != null) { ia.pilarN = da.pilarN; ia.pilarM = da.pilarM; }
if (j(ga.L, 0) > 0) ia.Lviga = ga.L * 1000; if (j(ha.L, 0) > 0 && ha.papel === "pilar") ia.Lpilar = ha.L * 1000;
if (da.relacao === "viga-sobre-pilar") ia.capDir = da.capDir;
if (da.relacao === "base") { ia.apoio = ga.perfil; ia.acoApoio = ga.aco; if (da.fundacao) ia.concreto = { fck: da.fundacao.fck, referencia: !da.fundacao.fckInformado, A2_A1: 1, suporte: i() ? i().objsUW(da.suporte) : [] }; else if (da.fckFundacao) ia.concreto = { fck: da.fckFundacao, A2_A1: 1, origem: "tela Bases dos pilares" }; }
if (da.relacao === "emenda-barra" || da.relacao === "cruz") {
var ja = ga.perfil || {}; ia.barra = ja.forma === "L" ? { forma: "L", b: ja.b, t: ja.t, A: ja.A, xc: ja.xc, fy: ga.aco.fy, fu: ga.aco.fu } : { forma: ja.forma === "U" ? "U" : "chapa", b: j(ja.d, j(ja.b, 100)), t: j(ja.tw, j(ja.t, 8)), A: ja.A, xc: j(ja.xc, 15), fy: ga.aco.fy, fu: ga.aco.fu };
}
if (da.relacao === "contraventamento" || da.relacao === "no-trelica") {
var ka = ga.perfil || {}; ia.diagonal = ka.forma === "L" ? { forma: "L", b: ka.b, t: ka.t, xc: ka.xc, A: ka.A, fy: ga.aco.fy, fu: ga.aco.fu } : { forma: "chapa", t: j(ka.tw, j(ka.t, 6)), A: ka.A, fy: j(ga.aco && ga.aco.fy, 250), fu: j(ga.aco && ga.aco.fu, 400) };
ia.alfa = da.angulo; if (ka.forma === "circ" || /^BR/i.test(String(ka.nome))) ia.d = j(ka.d, 16);
if (ga.tubo) ia.tubo = { D: j(ka.d, j(ka.b, 101.6)), t: j(ka.t, 5), A: ka.A, fy: ga.aco.fy, fu: ga.aco.fu };
}
if (da.relacao === "tubular") {
var la = fa[da.banzo] || ga, ma = k(da.diagonais).map(function (ra) { return fa[ra]; }).filter(Boolean);
function tb(ra) { var sa = j(ra.b, 0) > 0 && !(ra.forma === "circ"); return sa ? { forma: "RHS", b0: ra.b, h0: ra.d || ra.b, t0: ra.t, b1: ra.b, h1: ra.d || ra.b, t1: ra.t } : { forma: "CHS", d0: ra.d, t0: ra.t, d1: ra.d, t1: ra.t }; }
var na = tb(la.perfil); na.fy0 = la.aco.fy;
var oa = 0; k(da.esforcos).forEach(function (ra) { oa = Math.max(oa, Math.abs(j(ra.N, 0))); });
ia.banzo = na; ia.diagonais = ma.map(function (ra) { var sa = tb(ra.perfil); return { d1: sa.d0 || sa.b0, b1: sa.b0, h1: sa.h0, t1: sa.t0, theta: da.angulo || 45, N: oa }; });
ia.g = 2 * j(la.perfil.t, 6) + 10;
}
if (da.relacao === "consolo") { var pa = 0; k(da.esforcos).forEach(function (ra) { pa = Math.max(pa, Math.abs(j(ra.V, 0))); }); ia.P = pa; ia.lnApoio = j(ga.perfil.bf, 100); ia.e = Math.max(150, Math.round((da.consolo.dist - j(ha.perfil.d, 250) / 2000) * 1000)); }
if (da.relacao === "terca") { var qa = ha.perfil || {}; ia = { terca: { t: j(ga.perfil.t, 2), fu: j(ga.aco.fu, 410) }, reacao: da.reacaoTerca || { normal: j((da.esforcos[0] || {}).V, 5), cima: 3, paralela: 1 }, viga: { tf: j(qa.tf, 8) } }; }
Object.keys(ea || {}).forEach(function (ra) { ia[ra] = ea[ra]; });
return ia;
}
function Q(da, ea, fa) {
var ga = f(), ha = ea.pilarTubo ? "viga-pilar-tubo" : ea.face === "alma" ? "viga-alma-pilar" : "viga-mesa-pilar";
if (ea.relacao === "viga-pilar" && da.aplicacoes.indexOf(ha) < 0) return ea.pilarTubo ? "o pilar é TUBULAR: vale para pilar de perfil I (" + da.aplicacoes.map(function (ia) { return ga.APLICACOES[ia]; }).join("; ") + ")" : da.aplicacoes.indexOf("viga-pilar-tubo") >= 0 && da.aplicacoes.length === 1 ? "vale só para pilar TUBULAR" : "vale só " + (ea.face === "alma" ? "na MESA do pilar" : "na ALMA do pilar") + (da.faces && da.faces[ea.face] ? " — " + da.faces[ea.face] : "");
if (fa.execucao === "parafusada" && da.meio === "soldada" && ea.relacao !== "base") return "tem solda na obra (execução \"tudo parafusado\")";
if (da.familia === "reforco") return "reforço: entra junto da ligação de momento quando o cálculo pede";
if (da.id === "chapa-simples-mesas-rec" && ea.cabeEntreMesas !== false) return "a viga cabe entre as mesas do pilar: a chapa simples comum serve";
if (/-enrij$/.test(da.id) && /^chapa-ext-/.test(da.id)) return "variante \"com enrijecedores\": entra no lugar da " + (/ajustada/.test(da.id) ? "ajustada" : "estendida") + " quando o pilar pede enrijecedor de continuidade";
if (ea.relacao === "viga-viga" && /recorte/.test(da.id) !== !!(ea.mesmoTopo || !ea.cabeSemRecorte)) return /recorte/.test(da.id) ? "a secundária cabe sem recorte (mais baixa que a altura livre da principal)" : "os topos estão alinhados: precisa de recorte";
return null;
}
function R(da, ea) {
var fa = da.relacao, ga = da.no ? da.no.rigido : null, ha = ea.preferir, ia = [];
var ja = ea.tabela && ea.tabela[Z(da)];
if (ja && f() && f().obter(ja)) ia.push(["R-TAB", [ja]]);
var ka = b("AcoLigConfig", "./acoligconfig.js"), la = ka ? ka.situacaoDe(da) : null, ma = la && ea.preferidas ? ea.preferidas[la] : null, na = ma && f() ? f().obter(ma) : null;
if (na && ma !== ja && !Q(na, da, ea)) ia.push(["R-CFG", [ma]]);
var oa = 0; k(da.esforcos).forEach(function (va) { oa = Math.max(oa, Math.abs(j(va.V, 0))); });
var pa = ga === true || (ga == null && ha === "rigida");
if (fa === "viga-pilar" && da.pilarTubo) {
if (pa || ha === "rigida") ia.push(["R-VP-TUB-RIG", ["anel-tubo"]]);
ia.push(["R-VP-TUB", ["chapa-simples-tubo", "chapa-passante-tubo"]]);
} else if (fa === "viga-pilar") {
if (pa || ha === "rigida") {
if (da.face === "mesa") ia.push(["R-VP-RIG", ["chapa-ext-estendida", "soldada-direta", "talas-mesa-paraf", "chapa-ext-ajustada", "misula", "talas-mesa-sold", "chapa-ext-estendida-8", "chapa-ext-estendida-4es", "cant-topo-assento-sr", "chapa-ext-estendida-4w"]]);
else ia.push(["R-VP-RIG-A", ["chapa-ext-estendida-enrij", "soldada-direta"]]);
}
if (!pa || ha === "flexivel" || (ga === false && ha === "rigida")) {
if (da.face === "mesa") ia.push(["R-VP-ROT", ["chapa-simples", "cant-dupla-paraf", "chapa-topo-curta", "cant-assento-enrij", "cant-dupla-sold-paraf"]]);
else ia.push(["R-VP-ROT-A", da.cabeEntreMesas === false ? ["chapa-simples-mesas-rec", "cant-assento", "cant-assento-enrij", "chapa-simples"] : ["chapa-simples", "cant-dupla-paraf", "cant-assento", "cant-assento-enrij"]]);
}
} else if (fa === "viga-viga") {
if (da.mesmoTopo || !da.cabeSemRecorte) ia.push(["R-VV-REC", ["viga-viga-recorte-chapa", "viga-viga-recorte-cant"]]);
else ia.push(["R-VV-LIV", ["chapa-simples", "viga-viga-chapa-topo", "cant-dupla-paraf"]]);
} else if (fa === "emenda-viga") ia.push(["R-EV", ["emenda-viga-talas-paraf", "emenda-viga-chapa-topo", "emenda-viga-talas-sold"]]);
else if (fa === "cumeeira") ia.push(["R-CUM", ["emenda-viga-chapa-topo", "chapa-ext-ajustada"]]);
else if (fa === "emenda-pilar") {
var qa = da.pecas, ra = qa.length >= 2 && qa[0].perfil.nome !== qa[1].perfil.nome;
ia.push(["R-EP", ra ? ["emenda-pilar-chapa-topo", "emenda-pilar-talas", "emenda-pilar-soldada"] : ["emenda-pilar-talas", "emenda-pilar-chapa-topo", "emenda-pilar-soldada"]]);
} else if (fa === "base") {
if (ga === true || ha === "rigida") ia.push(["R-BASE-ENG", ["base-engastada", "base-engastada-enrij", "base-barra-cisalhamento"]]);
else ia.push(["R-BASE-ROT", ea.fundacaoExistente ? ["base-chumbador-quimico", "base-rotulada", "base-barra-cisalhamento"] : ["base-rotulada", "base-barra-cisalhamento", "base-chumbador-quimico"]]);
} else if (fa === "emenda-barra") ia.push(["R-EB", ["emenda-tracao-talas"]]);
else if (fa === "cruz") ia.push(["R-CRUZ", ["contravento-cruz"]]);
else if (fa === "consolo") ia.push(["R-CON", ["consolo"]]);
else if (fa === "viga-sobre-pilar") ia.push(["R-VSP", ["viga-continua-cabeca"]]);
else if (fa === "contraventamento") {
var sa = (da.pecas.filter(function (va) { return va.id === da.A; })[0] || {}).perfil || {};
if (sa.forma === "circ" || /^BR/i.test(String(sa.nome))) ia.push(["R-CV", ["contravento-barra-redonda"]]);
else if ((da.pecas.filter(function (va) { return va.id === da.A; })[0] || {}).tubo) ia.push(["R-CV", ["gusset-tubo-lingua", "gusset-contravento-no"]]);
else ia.push(["R-CV", da.noMeio ? ["gusset-contravento-meio", "gusset-contravento-no"] : ["gusset-contravento-no", "gusset-contravento-meio"]]);
} else if (fa === "no-trelica") ia.push(["R-TRE", ["no-trelica-gusset"]]);
else if (fa === "tubular") ia.push(["R-TUB", da.ligTubo === "K" ? ["tubo-k", "tubo-t-y"] : ["tubo-t-y", "tubo-k"]]);
else if (fa === "terca") ia.push(["R-TER", ["clip-terca"]]);
if (/^viga-(pilar|viga)$/.test(fa) && f()) {
var ta = {}; ia.forEach(function (va) { va[1].forEach(function (wa) { ta[wa] = 1; }); });
var ua = []; U(da).forEach(function (va) { f().porAplicacao(va).forEach(function (wa) { if (!ta[wa.id] && ua.indexOf(wa.id) < 0 && !Q(wa, da, ea)) ua.push(wa.id); }); });
if (ua.length) ia.push(["R-ALT", ua]);
}
return ia;
}
function S(da, ea) {
var fa = [], ga = [];
if (da.fabricacao === 1) fa.push("fabricação simples"); if (da.fabricacao === 3) ga.push("fabricação trabalhosa (mais chapas e soldas)");
if (da.montagem === 1) fa.push(da.meio === "soldada" ? "montagem sem parafuso" : "montagem rápida: só parafusos na obra"); if (da.montagem === 3) ga.push("solda na obra (inspeção, clima, andaime)");
if (da.montagem === 2) ga.push("montagem mais cuidadosa (ajuste de comprimento ou muitos furos)");
if (da.custo === 1) fa.push("custo baixo"); if (da.custo === 3) ga.push("custo alto");
if (da.familia === "rigida") fa.push("transmite o momento (pórtico rígido)"); if (da.familia === "flexivel" && /viga/.test(da.aplicacoes.join(" "))) fa.push("não leva momento para o pilar");
if (ea && k(ea.reforcos).length) ga.push("precisa de reforço: " + ea.reforcos.join("; "));
if (da.limitacoes && da.limitacoes[0]) ga.push(da.limitacoes[0]);
return { pros: fa, contras: ga };
}
function T(da, ea) {
ea = ea || {};
if (!da || !da.ok) return { ok: false, motivo: (da && da.motivo) || "Sem contexto.", opcoes: [] };
var fa = f(), ga = g(), ha = [], ia = [], ja = k(da.avisos).slice(), ka = {}, la = [];
var ma = da.no ? da.no.rigido : null;
if (da.estimativa) ja.push("Esforços ESTIMADOS: " + String(da.origemEsforcos || "").replace(/^ESTIMATIVA \(sem cálculo da estrutura\): /, "") + ". Calcule a estrutura (Cálculo › Estrutura desenhada) para dimensionar com os esforços reais.");
if (ma === false && ea.preferir === "rigida") ja.push("INCOERÊNCIA (R-INC): o cálculo trata este nó como ROTULADO (" + da.no.texto + "). Uma ligação rígida muda a estrutura — recalcule com a ligação rígida antes de detalhar.");
R(da, ea).forEach(function (ra) {
var sa = ra[0]; ia.push({ id: sa, texto: w[sa] });
ra[1].forEach(function (ta, ua) {
if (ka[ta]) return; ka[ta] = 1;
var va = fa.obter(ta); if (!va) return;
if (ea.execucao === "parafusada" && va.meio === "soldada" && da.relacao !== "base") { la.push(va.nome); return; }
var wa = {};
if (ea.materiais) ["parafuso", "chumbador", "aco"].forEach(function (Qa) { var Ra = ea.materiais[Qa]; if (Ra && Ra.id && (Ra.fub > 0 || (Ra.fy > 0 && Ra.fu > 0))) wa[Qa] = Ra; });
if (ea.materiais && ea.materiais.eletrodo && ea.materiais.eletrodo.fw > 0) wa.eletrodo = { id: ea.materiais.eletrodo.id, fw: ea.materiais.eletrodo.fw };
if (ea.config) wa.config = ea.config;
if (da.relacao === "contraventamento" || da.relacao === "no-trelica") { var xa = 0; k(da.esforcos).forEach(function (Qa) { if (Math.abs(j(Qa.N, 0)) > Math.abs(xa)) xa = j(Qa.N, 0); }); wa.N = xa; k(da.esforcos).forEach(function (Qa) { if (j(Qa.N, 0) < 0) wa.Nc = Math.max(j(wa.Nc, 0), -j(Qa.N, 0)); else wa.Nt = Math.max(j(wa.Nt, 0), j(Qa.N, 0)); }); }
var ya = P(da, wa), za = ga.verificar(ta, ya), Aa = [], Ba = za, Ca = false;
if (da.relacao === "base" && da.fundacao && i() && za && za.dimensoes && za.dimensoes.chumbadores) {
var Da = k(da.esforcos).map(function (Qa) { return { comb: Qa.comb, N: j(Qa.N, 0), Vx: j(Qa.Vx, j(Qa.V, 0)), Vz: j(Qa.Vz, 0), M: j(Qa.M, 0) }; });
za = i().verificar(za, da.fundacao, { suporte: da.suporte, esforcos: Da });
var Ea = (e() && e().diametros ? e().diametros("chumbador") : []).map(function (Qa) { return Qa.d; });
for (var Fa = 0; Fa < 5 && za && !za.ok && /cone|gancho|borda por cisalhamento|pryout|cisalhamento no concreto/i.test(String(za.governante || "")); Fa++) {
var Ga = j(za.dimensoes && za.dimensoes.chumbadores && za.dimensoes.chumbadores.d, 19.05), Ha = Ea.filter(function (Qa) { return Qa > Ga + 0.5; })[0]; if (!Ha) break;
var Ia = JSON.parse(JSON.stringify(ya)); Ia.dMinChumb = Ha;
var Ja = ga.verificar(ta, Ia); if (!Ja || !Ja.dimensoes || !Ja.dimensoes.chumbadores) break;
Ba = Ja;
Ja = i().verificar(Ja, da.fundacao, { suporte: da.suporte, esforcos: Da });
Ja.notas = k(Ja.notas).concat(["Chumbador aumentado para Ø " + l(Ja.dimensoes.chumbadores.d, 1) + " mm pela fundação (o de Ø " + l(Ga, 1) + " mm reprovava em: " + za.governante + ")."]);
za = Ja; ya = Ia;
}
Aa = k(za.avisosFundacao);
if (za && !za.ok && za.ajusteCota && isFinite(za.ajusteCota.deslocTopoNovo)) {
var Ka = {}; Object.keys(da.fundacao).forEach(function (Qa) { Ka[Qa] = da.fundacao[Qa]; });
var La = j(za.ajusteCota.deslocTopoNovo, 0) - j(da.fundacao.deslocTopo, 0);
Ka.folgaPe = j(da.fundacao.folgaPe, 0) - La; Ka.deslocTopo = za.ajusteCota.deslocTopoNovo; Ka.cotaTopo = j(da.fundacao.cotaTopo, 0) + La;
var Ma = i().verificar(Ba, Ka, { suporte: da.suporte, esforcos: Da });
Ca = !!(Ma && Ma.ok && !Ma.ajusteCota);
}
}
var Na = { entrada: ya, tipologia: ta, nome: va.nome, familia: va.familia, meio: va.meio, regra: { id: sa, texto: w[sa] }, ordemRegra: sa === "R-ALT" ? 20 + ua : sa === "R-CFG" ? -10 : ua, resultado: za, passa: !!(za && za.ok), reforcos: k(za && za.reforcos), avisos: [], custo: { fabricacao: va.fabricacao, montagem: va.montagem, custo: va.custo } };
if (Ca) { Na.passaComAjuste = true; Na.avisos.push("Passa com o AJUSTE DE COTA da fundação: " + String(za.ajusteCota.texto || "").split("AJUSTE DE COTA: ")[1]); }
if (za && k(za.naoVerificadoCritico).length) Na.avisos.push("PENDÊNCIA (bloqueia a emissão): " + za.naoVerificadoCritico.join("; ") + ". O \"Ligar todos os nós\" não escolhe esta opção — só o engenheiro, aqui.");
var Oa = S(va, za); Na.pros = Oa.pros; Na.contras = Oa.contras;
if (Aa.length) Na.avisos = Na.avisos.concat(Aa);
if (za && za.fundacao) Na.fundacao = za.fundacao;
if (ma === false && (va.familia === "rigida" || va.familia === "semirrigida") && da.relacao !== "base") Na.avisos.push("INCOERÊNCIA (R-INC): " + (va.familia === "rigida" ? "rígida" : "semirrígida (leva momento)") + " num nó que o cálculo trata como ROTULADO (" + da.no.texto + ") — recalcule com a ligação rígida antes de usar.");
if (ma === true && va.familia === "flexivel" && /viga-pilar|viga-viga|viga-sobre-pilar|emenda|cumeeira/.test(da.relacao)) Na.avisos.push("INCOERÊNCIA (R-INC): flexível num nó que o cálculo trata como RÍGIDO (" + da.no.texto + ") — o momento do cálculo não teria caminho.");
if (ma === true && da.relacao === "base" && va.familia === "flexivel") Na.avisos.push("INCOERÊNCIA (R-INC): base rotulada num pilar que o cálculo trata como ENGASTADO.");
if (ma === false && da.relacao === "base" && va.familia === "rigida") Na.avisos.push("INCOERÊNCIA (R-INC): base engastada num pilar que o cálculo trata como ROTULADO — a fundação receberia momento que o cálculo não deu.");
if (da.estimativa) Na.avisos.push("Dimensionada com esforços ESTIMADOS.");
if (za && k(za.naoVerificado).length) Na.avisos = Na.avisos.concat(za.naoVerificado.map(function (Qa) { return "Não verificado: " + Qa; }));
Na.penal = 0;
if (/^viga-(pilar|viga)$/.test(da.relacao) && da.inclinacao > 5) { Na.passa = false; Na.bloqueio = "viga inclinada (" + l(da.inclinacao, 1) + "° em elevação): a decomposição de V e N no plano da chapa não está verificada"; Na.avisos.unshift("Não verificado: " + Na.bloqueio + "."); }
if (da.relacao === "tubular" && (k(da.diagonais).length > 1 || k(da.diagonais).indexOf(da.A) < 0)) { Na.passa = false; Na.bloqueio = "nó tubular: a força de CADA diagonal não está disponível na sugestão (a da peça escolhida não serve para as outras) — verifique com as forças de cada diagonal"; Na.avisos.unshift("Não verificado: " + Na.bloqueio + "."); }
if (!Na.bloqueio && /^viga-(pilar|viga)$/.test(da.relacao) && da.obliquidade > 5) { Na.passa = false; Na.bloqueio = "ligação oblíqua (" + l(da.obliquidade, 1) + "° em planta): chapa dobrada ou calço — não verificada"; Na.avisos.unshift("Não verificado: " + Na.bloqueio + "."); }
if (!Na.bloqueio && da.relacao === "viga-viga" && da.choqueBaixo && /recorte/.test(ta)) { Na.passa = false; Na.bloqueio = "a mesa de baixo da secundária bate na principal: precisa de recorte DUPLO (mesa de cima e de baixo) — não verificado"; Na.avisos.unshift("Não verificado: " + Na.bloqueio + "."); }
if (za && za.naoDimensionada) { Na.passa = false; if (!Na.bloqueio) Na.bloqueio = "NÃO DIMENSIONADA: " + String(va.naoDimensionada || za.governante || "").replace(/^não dimensionada: /, ""); }
if (!Na.bloqueio && da.relacao === "viga-pilar" && da.face === "alma" && da.cabeEntreMesas === false && va.entreMesas) { Na.passa = false; Na.bloqueio = "a viga (mesa de " + l(j((da.pecas.filter(function (Qa) { return Qa.id === da.A; })[0] || {}).perfil.bf, 0), 0) + " mm) não cabe entre as mesas do pilar: use a chapa simples com as mesas da viga recortadas, ou ligue na mesa (gire o pilar)"; Na.avisos.unshift("Não aplicável: " + Na.bloqueio + "."); }
var Pa = (da.pecas.filter(function (Qa) { return Qa.id === da.A; })[0] || {}).perfil || {};
if (!Na.bloqueio && /^viga-(pilar|viga|sobre-pilar)$/.test(da.relacao) && !(j(Pa.bf, 0) > 0 && j(Pa.tw, 0) > 0)) { Na.passa = false; Na.bloqueio = "a viga não é de perfil I (" + (Pa.nome || Pa.forma || "?") + "): as tipologias de viga × pilar são para viga de perfil I ou U"; Na.avisos.unshift("Não verificado: " + Na.bloqueio + "."); }
if (!Na.bloqueio && sa === "R-ALT" && Na.avisos.some(function (Qa) { return /INCOER/.test(Qa); })) { Na.passa = false; Na.bloqueio = "alternativa que não combina com o nó do cálculo (" + (da.no && da.no.texto || "R-INC") + "): recalcule a estrutura com esse vínculo antes de aplicar"; }
if (!Na.bloqueio && /^(chapa-ext-estendida|cant-topo-assento-sr)/.test(ta) && da.relacao === "viga-pilar" && da.sobraPilarMm != null && za && za.dimensoes && za.dimensoes.ext && da.sobraPilarMm < za.dimensoes.ext) {
Na.prolongar = { alvo: da.B, mm: Math.ceil((za.dimensoes.ext + 50 - Math.max(0, da.sobraPilarMm)) / 10) * 10 };
Na.passa = false; Na.bloqueioProlongar = "o pilar acaba " + Math.max(0, da.sobraPilarMm) + " mm acima da viga e a chapa estendida passa " + l(za.dimensoes.ext, 0) + " mm: a linha de parafusos de cima ficaria fora do pilar";
Na.avisos.unshift("Não serve como está: " + Na.bloqueioProlongar + " — prolongue o pilar (pelo menos " + l(za.dimensoes.ext + 50, 0) + " mm acima da viga) e chame de novo, ou use a chapa ajustada ou a viga soldada.");
}
if (va.familia === "reforco") Na.penal += 40;
if (ea.meio === "soldada" && va.meio === "parafusada" && da.relacao !== "base") { Na.penal += 25; Na.contras.push("parafusada — a configuração da obra prefere ligação soldada"); }
if (ta === "base-engastada" && za && za.ok && za.dimensoes && za.dimensoes.t > 31.5) { Na.penal = 30; Na.contras.unshift("placa grossa (" + l(za.dimensoes.t, 1) + " mm > 31,5 mm): as nervuras reduzem a espessura (R-BASE-ENG)"); }
if (/^base-/.test(ta) && za && za.verificacoes && za.verificacoes.some(function (Qa) { return /cisalhamento/i.test(Qa.nome) && /Chumbador/i.test(Qa.nome) && Qa.razao > 1; })) Na.contras.unshift("a cortante passa do que os chumbadores aguentam: barra de cisalhamento (R-BASE-ROT/ENG)");
Na.confianca = !Na.passa ? "baixa" : (Na.avisos.some(function (Qa) { return /INCOER/.test(Qa); }) || sa === "R-VP-RIG-A" || sa === "R-ALT") ? "baixa" : (da.estimativa || ua > 0 || k(za.naoVerificado).length) ? "média" : "alta";
Na.justificativa = _(Na, va, za, da) + (Na.bloqueio ? " MAS " + Na.bloqueio + "." : Na.bloqueioProlongar ? " MAS " + Na.bloqueioProlongar + " (prolongue o pilar)." : "");
Na.aplicar = $(Na, da);
Na.peso = Y(Na, da);
ha.push(Na);
});
});
function na(ra) { return (ra.passa || ra.prolongar ? 0 : 1000) + (ra.prolongar ? 15 : 0) + (ra.avisos.some(function (sa) { return /INCOER/.test(sa); }) ? 500 : 0) + ra.ordemRegra * 10 + ra.penal + ra.custo.custo + ra.custo.montagem * 0.5; }
ha.sort(function (ra, sa) { return na(ra) - na(sa); });
ha.forEach(function (ra) { if (ra.tipologia === "chapa-ext-estendida" && ra.resultado && ra.resultado.dimensoes && ra.resultado.dimensoes.enrijecedores) { ra.tipologia = "chapa-ext-estendida-enrij"; ra.nome = fa.obter("chapa-ext-estendida-enrij").nome; ra.justificativa = ra.justificativa + " A mesa/alma do pilar não resiste sozinha à força da mesa da viga: vão enrijecedores de continuidade."; ra.aplicar = $(ra, da); } });
if (la.length) ja.push("Execução \"tudo parafusado na obra\": " + la.length + " tipologia(s) com solda na obra fora da lista (" + la.join("; ") + ").");
var oa = {}; ha.forEach(function (ra) { oa[ra.tipologia] = 1; });
var pa = V(da, ea, ka, oa);
var qa = ha.filter(function (ra) { return !(ra.regra.id === "R-ALT" && ra.avisos.some(function (sa) { return /INCOER/.test(sa); })); }).slice(0, 3);
if (!qa.length) qa = ha.slice(0, 3);
if (!qa.some(function (ra) { return ra.passa; }) && qa.length) ja.push("Nenhuma das opções passa com estes perfis e esforços: veja a sugestão de cada uma (perfil maior, reforço ou outra tipologia).");
return { ok: true, chave: Z(da), escopo: f() ? f().ESCOPO : null, relacao: da.relacao, face: da.face, no: da.no, execucao: ea.execucao || null, fundacao: da.fundacao || null, estimativa: !!da.estimativa, origemEsforcos: da.origemEsforcos, opcoes: qa, todas: ha.length, todasOpcoes: ha, regras: ia, avisos: ja, fora: pa,
criterio: "Ordem: passa (com os esforços " + (da.estimativa ? "ESTIMADOS" : "do cálculo") + ") → coerente com o nó do cálculo → a ordem da regra (o mais usado no Brasil para o encontro) → reforço → custo e montagem." };
}
function U(da) {
if (da.relacao === "viga-pilar") return ["viga-mesa-pilar", "viga-alma-pilar", "viga-pilar-tubo"];
var ea = { "viga-viga": ["viga-viga"], "emenda-viga": ["emenda-viga"], cumeeira: ["emenda-viga"], "emenda-pilar": ["emenda-pilar"], base: ["base"], contraventamento: ["contraventamento"], "no-trelica": ["no-trelica"], tubular: ["tubular"], terca: ["terca"], consolo: ["consolo"], "viga-sobre-pilar": ["viga-sobre-pilar"], "emenda-barra": ["emenda-barra"], cruz: ["contraventamento"] };
return ea[da.relacao] || [];
}
function V(da, ea, fa, ga) {
var ha = f(); if (!ha) return [];
var ia = {}, ja = [];
U(da).forEach(function (ka) { ha.porAplicacao(ka).forEach(function (la) { ia[la.id] = la; }); });
Object.keys(ia).forEach(function (ka) {
if (fa[ka] || (ga && ga[ka])) return;
var la = ia[ka], ma = Q(la, da, ea) || ((la.familia === "rigida" || la.familia === "semirrigida") ? "ligação de momento fora da regra deste encontro" : "não é a regra deste encontro (" + (W[da.relacao] || da.relacao) + ")");
ja.push({ tipologia: ka, nome: la.nome, familia: la.familia, motivo: ma });
});
return ja;
}
var W = { "viga-pilar": "viga × pilar", "viga-viga": "viga × viga", base: "base", "viga-sobre-pilar": "viga contínua sobre o pilar" };
function X(da) {
var ea = k(da && (da.todasOpcoes || da.opcoes)), fa = da && da.relacao === "base", ga = !!(da && da.fundacao);
function ha(la) {
if (!la || !la.aplicar || k(la.resultado && la.resultado.bloqueante).length || la.avisos.some(function (ma) { return /INCOER/.test(ma); })) return false;
if (la.regra && la.regra.id === "R-ALT") return false;
if (la.tipologia === "base-chumbador-quimico" || la.familia === "reforco" || k(la.resultado && la.resultado.naoVerificadoCritico).length) return false;
if (fa && ga && !(la.resultado && la.resultado.fundacao)) return false;
return true;
}
var ia = ea.filter(function (la) { return ha(la) && la.passa; })[0];
if (ia) return { opcao: ia, pendente: null };
ia = ea.filter(function (la) { return ha(la) && la.passaComAjuste; })[0];
if (ia) return { opcao: ia, pendente: "ajuste-cota", motivo: "aplicada com a proposta do topo da fundação (" + String(ia.resultado.ajusteCota.texto || "").split("AJUSTE DE COTA: ")[1] + ")" };
var ja = ea.filter(function (la) { return la.passa && (la.tipologia === "base-chumbador-quimico" || k(la.resultado && la.resultado.naoVerificadoCritico).length); })[0];
var ka = ja ? null : ea.filter(function (la) { var ma = la.resultado || {}; return !la.passa && ma.okVerificacoes && ma.aConfirmar; })[0];
if (ka) return { opcao: null, pendente: null, motivo: "A CONFIRMAR — falta o " + ka.resultado.aConfirmar + ": o aço da " + ka.nome + " passa, mas a ancoragem não é verificada sem ele; informe o fck da fundação e ligue de novo" };
return { opcao: null, pendente: null, motivo: ja ? "só " + ja.nome + " passaria, com verificação que depende do fabricante — escolha do engenheiro (Ligação inteligente)" : "nenhuma opção que passa com desenho automático" };
}
function Y(da, ea) {
var fa = b("BimMetalLig", "./metalligacao.js"), ga = ea._caixas, ha = da.aplicar; if (!fa || !ga || !ha) return null;
var ia = {}; ga.forEach(function (na) { ia[String(na.id)] = na; });
var ja = ha.ordem.map(function (na) { return ia[String(na)]; }).filter(Boolean); if (ja.length !== ha.ordem.length) return null;
try {
var ka = JSON.parse(JSON.stringify(ha.par)); ka.lig = "ensaio";
var la = fa.aplicar(ha.macro, ja, ka); if (!la.ok && ja.length === 2) la = fa.aplicar(ha.macro, [ja[1], ja[0]], ka);
if (!la.ok) return null;
var ma = 0; la.pecas.concat(la.parafusos).forEach(function (na) { ma += j(na.massa, 0); });
return Math.round(ma * 10) / 10;
} catch (na) { return null; }
}
function Z(da) { var ea = k(da.pecas), fa = {}; ea.forEach(function (ia) { fa[ia.id] = ia; }); var ga = fa[da.A], ha = fa[da.B]; return [da.relacao, da.face || "", ga ? ga.perfil.nome : "", ha ? ha.perfil.nome : ""].join("|"); }
function _(da, ea, fa, ga) {
var ha = w[da.regra.id].split(":")[0] + ": " + ea.nome.toLowerCase();
if (fa && fa.ok) ha += " passa (aproveitamento " + l(fa.razao * 100, 0) + " %, governa " + String(fa.governante || "").toLowerCase() + ").";
else if (fa) ha += " NÃO passa (" + l(j(fa.razao, 0) * 100, 0) + " %, " + String(fa.governante || fa.motivo || "").toLowerCase() + ")" + (fa.sugestao ? " — " + fa.sugestao : ".");
if (k(fa && fa.reforcos).length) ha += " Reforço: " + fa.reforcos.join("; ") + ".";
return ha;
}
function $(da, ea) {
var fa = f(), ga = fa.obter(da.tipologia), ha = ga && ga.geometria; if (!ha) return null;
if (da.resultado && da.resultado.naoDimensionada) return null;
var ia = da.resultado || {}, ja = ia.dimensoes || {};
if (ha.reforco && !(ja.reforcoAlma && ja.reforcoAlma.t)) return null;
var ka = da.resultado || {}, la = ka.desenho || {}, ma = {}, na = [ea.A, ea.B].filter(Boolean), oa = [];
Object.keys(ha.par || {}).forEach(function (ra) { ma[ra] = ha.par[ra]; });
if (ha.macro === "chapaExtremidade") {
if (la.t) ma.t = la.t; if (la.parafuso) ma.parafuso = la.parafuso; if (la.classe) ma.classe = la.classe; if (la.gage) ma.gage = la.gage; if (la.largura) ma.largura = la.largura;
if (ma.usarExt && la.ext) ma.ext = la.ext; delete ma.usarExt;
if (la.linhas) ma.linhas = la.linhas;
if (ma.curta && la.altura) ma.altura = la.altura; delete ma.curta;
if (ma.usarZs && la.zs) ma.zs = la.zs; delete ma.usarZs;
if (la.nervura) ma.nervura = la.nervura;
} else if (ha.macro === "cantoneiraDupla") {
if (la.cat) ma.cat = la.cat; if (la.parafuso) ma.parafuso = la.parafuso; if (la.linhas) ma.linhas = la.linhas; if (la.comprimento) ma.comprimento = la.comprimento; if (la.simples) ma.simples = true;
} else if (ha.macro === "consolo") {
na = [ea.B, ea.A]; if (la.perfil) ma.perfil = la.perfil;
} else if (ha.macro === "misula") {
["t", "parafuso", "ext", "gage", "largura", "hm", "Lm", "tMesa"].forEach(function (ra) { if (la[ra] != null) ma[ra] = la[ra]; });
} else if (ha.macro === "talasMesa") {
["t", "largura", "parafuso", "linhas", "gage", "passo", "comprimento", "alma"].forEach(function (ra) { if (la[ra] != null) ma[ra] = la[ra]; }); if (la.soldada) ma.soldada = true;
} else if (ha.macro === "assento") {
["cat", "comprimento", "parafuso", "parafusos", "largura", "t", "ts", "hs", "catTopo", "linhasViga", "gx", "gxPilar", "gh", "gv", "passoViga"].forEach(function (ra) { if (la[ra] != null) ma[ra] = la[ra]; }); if (la.enrijecido) ma.enrijecido = true;
} else if (ha.macro === "chapaSimples") {
["t", "parafuso", "linhas", "a", "altura", "largura"].forEach(function (ra) { if (la[ra] != null) ma[ra] = la[ra]; });
} else if (ha.macro === "placaBase") {
["B", "N", "t", "parafuso", "classe", "ancoragem", "graute", "furo"].forEach(function (ra) { if (la[ra] != null) ma[ra] = la[ra]; });
if (la.nChumb) ma.nChumb = la.nChumb; if (la.porLado) ma.porLado = la.porLado; na = [ea.A];
} else if (ha.macro === "contraventamento") { if (la.t) ma.t = la.t; if (la.parafuso) ma.parafuso = la.parafuso; if (la.parafusos) ma.parafusos = la.parafusos; }
else if (ha.macro === "barraRedonda") { if (ja.d) ma.d = ja.d; if (ja.chapa) { if (ja.chapa.b) ma.b = ja.chapa.b; if (ja.chapa.t) ma.t = ja.chapa.t / 1000; } }
else if (ha.macro === "emendaCobrejunta") { ["tMesa", "tAlma", "parafuso", "colunas", "colunasAlma", "linhasAlma"].forEach(function (ra) { if (la[ra] != null) ma[ra] = la[ra]; }); }
else if (ha.macro === "noTrelica") { if (la.t) ma.t = la.t; if (la.parafuso) ma.parafuso = la.parafuso; if (la.parafusos) ma.parafusos = la.parafusos; na = k(ea.ordem); }
else if (ha.macro === "clipTerca") { if (la.cat) ma.cat = la.cat; if (la.parafuso) ma.parafuso = la.parafuso; if (la.parafusos) ma.parafusos = la.parafusos; }
else if (ha.macro === "enrijecedor") { na = [ea.B || ea.A]; if (la.t) ma.t = la.t; }
else if (ha.macro === "chapaCabeca") { ["t", "B", "L", "parafuso", "gx", "xb", "enrij"].forEach(function (ra) { if (la[ra] != null) ma[ra] = la[ra]; }); na = [ea.A, ea.B]; }
var pa = [];
if ((ha.enrijecedores || ja.enrijecedores) && ha.macro !== "chapaCabeca") oa.push({ alvo: ea.B, t: ja.enrijecedores ? ja.enrijecedores.t / 1000 : 0.0125, aco: ja.enrijecedores && ja.enrijecedores.aco || null });
if (ja.reforcoAlma && ja.reforcoAlma.t) pa.push({ alvo: ea.B, t: ja.reforcoAlma.t / 1000, aco: ja.reforcoAlma.aco || null });
var qa = (la && la.aco) || (ja && ja.aco); if (qa && !ma.aco && ha.macro && ha.macro !== "placaBase") ma.aco = qa;
if (!ha.macro) { na = []; ma = {}; }
return { macro: ha.macro || null, ordem: na, par: ma, enrijecedores: oa, reforcos: pa, prolongar: da.prolongar || null, aviso: /recorte|mesas-rec/.test(da.tipologia) ? "O recorte da mesa vai no desenho de fabricação (o 3D não recorta)." : null };
}
var aa = {
REGRAS: w, analisar: E, sugerir: T, escolherLote: X, aplicacao: $, entradaCalc: P, chaveTabela: Z, pesoEnsaio: Y,
sugerirPecas: function (da, ea) { return T(E(da, ea), ea); },
secaoMemorial: function (da) {
var ea = g(); da = k(da); if (!da.length || !ea) return null;
return { id: "ligacoes-dim", titulo: "Dimensionamento das ligações",
html: "<p>Ligações escolhidas pela ligação inteligente e dimensionadas pela ABNT NBR 8800 (seção 6 e 5.7). " + ba((f() || {}).EDICAO ? f().EDICAO.aviso : "") + "</p>" + ca() + da.map(function (fa) { return ea.memorialHtml(fa.resultado, (fa.titulo || fa.id)); }).join("") };
}
};
function ba(da) { return String(da == null ? "" : da).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function ca() { var da = f() && f().ESCOPO; if (!da) return ""; return "<h3>Escopo da verificação das ligações</h3><p><b>Verificado:</b> " + ba(da.verificado) + "</p><p><b>NÃO verificado:</b></p><ul>" + da.naoVerificado.map(function (ea) { return "<li>" + ba(ea) + "</li>"; }).join("") + "</ul>"; }
aa.escopoHtml = ca;
a.AcoLigSugere = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
