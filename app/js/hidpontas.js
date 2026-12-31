/*RA:c2724958818ec2b6e461ae7206d77045:6310c1887d3e4960dfe0321e399b4614*/
(function (a) {
"use strict";
function b(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimEdit", "./bimedit.js"); }
function e() { return b("HidEditar", "./hideditar.js"); }
function f() { return b("HidCanto", "./hidcanto.js"); }
function g() { return b("HidLigado", "./hidligado.js"); }
function h() { return b("HidBocas", "./hidbocas.js"); }
function i(ga) { return Array.isArray(ga) ? ga : []; }
function j(ga, ha) { if (ga === null || ga === undefined || ga === "") return ha; var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function k(ga) { return ga == null ? "" : String(ga); }
function l(ga) { return Math.round(ga * 1e4) / 1e4; }
function m(ga) { return Math.round(ga * 1e6) / 1e6; }
function n(ga) { return JSON.parse(JSON.stringify(ga)); }
function o(ga, ha) { return Math.sqrt((ga.x - ha.x) * (ga.x - ha.x) + (ga.z - ha.z) * (ga.z - ha.z)); }
function p(ga, ha) { return Math.sqrt((ga.x - ha.x) * (ga.x - ha.x) + (ga.y - ha.y) * (ga.y - ha.y) + (ga.z - ha.z) * (ga.z - ha.z)); }
function q(ga) { return ga === "p1" ? "p2" : "p1"; }
function r(ga) { return String(Math.round(Math.abs(ga) * 1000) / 10).replace(".", ","); }
function s(ga) { return String(Math.round(ga * 100) / 100).replace(".", ","); }
function t(ga) { return !!ga && ga !== "eletrica" && ga !== "bandeja"; }
function u(ga) { var ha = c(); return !!(ha.SISTEMAS[ga] && ha.SISTEMAS[ga].gravidade); }
function v(ga) { return k(ga).replace(/^edit:/, ""); }
var w = {
alcance: 1.5,
altura: 1.0,
espera: 0.15,
ima: 0.30,
encosta: 0.06,
noEixo: 0.005,
lado: 0.02,
vertical: 0.02,
reta: 0.05,
tentativas: 4,
grade: 0.02
};
var x = 1.0;
var y = ["comprimento", "peca", "altura", "curvas", "rede", "caimento"];
var z = { comprimento: "Esticar o tubo", peca: "Levar a peça à espera", altura: "Descer a peça", curvas: "Desvio curto", rede: "Levar o tubo e a rede", caimento: "Mudar o caimento" };
function A(ga, ha) { return ha.length ? d().aplicar(n(i(ga.ops).concat([{ op: "lote", id: "hp-prova", ops: ha }]))) : ga.estado; }
function B(ga) { var ha = {}; i(ga).forEach(function (ia) { if (ia && ia.id != null) ha[k(ia.id)] = ia; }); return ha; }
function C(ga) { return i(ga && ga.instalacoes && ga.instalacoes.trechos); }
function D(ga) { var ha = o(ga.p1, ga.p2); return ha > w.vertical ? (ga.p1.y - ga.p2.y) / ha * 100 : null; }
function E(ga, ha) {
var ia = i(ha.trechos).filter(function (sa) { return sa.id === ga.trecho; })[0]; if (!ia) return false; var ja = H(ia, ga), ka = ia[ja], la = ia[q(ja)], ma = ka.y - la.y > o(ka, la);
if (ia.sistema === "ventilacao") return ma; if (ia.sistema !== "esgoto" && ia.sistema !== "pluvial") return false;
function na(sa) { return o(sa, ka) <= w.alcance && Math.abs(sa.y - ka.y) <= w.altura; }
if (i(ha.conectoresLivres).some(function (sa) { return sa.sistema === ia.sistema && na(sa); }) || i(ha.pontasLivres).some(function (sa) { return sa.trecho !== ia.id && sa.sistema === ia.sistema && na(sa); }) ||
i(ha.pecas).some(function (sa) { return sa.hub && i((c().PECAS[sa.peca] || {}).sistemas).indexOf(ia.sistema) >= 0 && o(sa.hub, ka) <= w.alcance + sa.hub.r; })) return false;
if (ia.sistema === "pluvial" && o(ka, la) <= w.vertical) return true;
if (ja !== "p2" || ka.y > la.y + 1e-4) return false;
if (ia.sistema === "pluvial") return true;
var oa = {}, pa = [ia]; oa[ia.id] = 1;
while (pa.length) {
var qa = pa.pop(), ra = qa.p1; if (i(ha.ligacoes).some(function (sa) { return sa.trecho === qa.id && p(sa, ra) <= p(sa, qa.p2) && ((sa.tipo === "peca" && !!i(ha.pecas).filter(function (ta) { return k(ta.id) === k(sa.alvo) && ta.peca === "caixa_inspecao"; })[0]) || (sa.famInst != null && F(ha, sa.famInst))); })) return true;
i(ha.trechos).forEach(function (sa) { if (!oa[sa.id] && sa.sistema === ia.sistema && p(sa.p2, ra) <= c().TOL) { oa[sa.id] = 1; pa.push(sa); } });
}
return false;
}
function F(ga, ha) { return !!(ga._cx || {})[k(ha)]; }
function G(ga, ha, ia) {
var ja = ia || c().rede(ga, ha), ka = i(c().conectividade(ga, ha, ja).soltas).filter(function (ma) { return t(ma.sistema); }), la; if (!ka.length) return ka;
la = Object.create(ja); la.pecas = i(ga.instalacoes && ga.instalacoes.pecas); la._cx = {}; i(ga.familias).forEach(function (ma) { if (ma && /^hid-(caixa-(inspecao|gordura|areia)|fossa|filtro|sumidouro|tanque)/.test(k(ma.famId))) la._cx[k(ma.id)] = 1; });
return ka.filter(function (ma) { return !E(ma, la); });
}
function H(ga, ha) { return ha.ponta || (p(ga.p1, ha) <= p(ga.p2, ha) ? "p1" : "p2"); }
function I(ga, ha) { var ia = B(C(ga)), ja = {}; ha.forEach(function (ka) { var la = ia[k(ka.trecho)]; if (la) ja[k(ka.trecho) + "|" + H(la, ka)] = 1; }); return ja; }
function J(ga) { var ha = {}; ga.forEach(function (ia) { ha[k(ia.trecho)] = (ha[k(ia.trecho)] || 0) + 1; }); return ha; }
function K(ga, ha, ia, ja) {
var ka = null; try { ka = A(ga, ha); } catch (ua) { return { ok: false, motivo: "o editor recusou a ligação" }; } if (!ka) return { ok: false, motivo: "o editor recusou a ligação" };
var la = G(ka, ga.avaliarFam), ma = J(ja), na = J(la), oa = c(), pa = B(C(ga.estado)), qa = B(C(ka)), ra = Object.keys(na).filter(function (ua) { return na[ua] > (ma[ua] || 0); })[0], sa = [], ta = null;
if (la.length >= ja.length) return { ok: false, motivo: "a ponta não fechou" };
if (ra) return { ok: false, motivo: "abriria a ponta do tubo " + ra };
Object.keys(pa).forEach(function (ua) {
var va = pa[ua], wa = qa[ua], xa, ya; if (!wa || ta) return;
if (wa.dn !== va.dn || wa.sistema !== va.sistema) { ta = "mudaria o diâmetro do tubo " + ua; return; }
if (!u(va.sistema)) return; xa = D(va); ya = D(wa); if (xa == null || ya == null || Math.abs(ya - xa) <= Math.max(w.grade, 0.1 / Math.max(o(wa.p1, wa.p2), 0.1) * 0.1)) return;
if (ya < oa.declMinDn(va.sistema, va.dn) - 1e-3 && ya < xa) { ta = "o tubo " + ua + " ficaria com " + s(ya) + "%, abaixo da mínima de " + s(oa.declMinDn(va.sistema, va.dn)) + "% do DN " + va.dn; return; }
sa.push({ id: ua, de: xa, para: ya });
});
return ta ? { ok: false, motivo: ta } : { ok: true, mudou: sa, estado: ka, soltas: la };
}
function L(ga, ha, ia, ja) {
var ka = e()._int.opCompleta(ga, ha === "p1" ? ia : ga.p1, ha === "p2" ? ia : ga.p2); ["junta", "peca", "partido"].forEach(function (la) { if (ja !== false) delete ka[la + (ha === "p1" ? "Ini" : "Fim")]; });
if (ka.continua === ha) delete ka.continua; else if (ka.continua === "ambos") ka.continua = q(ha); if (!ka.continua) delete ka.saidaLivre; return ka;
}
function M(ga, ha, ia, ja) { var ka = L(ga, "p1", ia); ka.id = ha; ka.p1 = ia; ka.p2 = ja; ["continua", "saidaLivre", "tomada", "juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim", "kitParte", "ambParte"].forEach(function (la) { delete ka[la]; }); return ka; }
function N(ga, ha, ia) { return { x: l(ga), y: m(ha), z: l(ia) }; }
function O(ga, ha, ia) {
var ja = ga[q(ha)], ka = { x: ga[ha].x - ja.x, y: ga[ha].y - ja.y, z: ga[ha].z - ja.z }, la = p(ga[ha], ja); if (!(la > 0)) return { motivo: "tubo sem comprimento" };
var ma = { x: ia.x - ja.x, y: ia.y - ja.y, z: ia.z - ja.z }, na = (ma.x * ka.x + ma.y * ka.y + ma.z * ka.z) / la, oa = { x: ja.x + ka.x / la * na, y: ja.y + ka.y / la * na, z: ja.z + ka.z / la * na }, pa = p(oa, ia);
if (pa > w.noEixo) return { motivo: "a boca está a " + r(pa) + " cm do eixo do tubo" };
if (na < w.reta) return { motivo: "a boca fica atrás da outra ponta do tubo" };
return { ops: [L(ga, ha, N(ia.x, ia.y, ia.z))], texto: "o tubo " + ga.id + " " + (na > la ? "esticou " : "encurtou ") + r(na - la) + " cm até a boca" };
}
function P(ga, ha, ia, ja) {
if (!ja.dir) return { motivo: "a boca é vertical" };
var ka = ha[q(ia)], la = j(ha.dn, 0) / 1000, ma = u(ha.sistema), na = (ka.x - ja.x) * ja.dir.x + (ka.z - ja.z) * ja.dir.z, oa = (ha[ia].x - ja.x) * ja.dir.x + (ha[ia].z - ja.z) * ja.dir.z;
function pa(Ga) { return Math.abs((Ga.x - ja.x) * ja.dir.z - (Ga.z - ja.z) * ja.dir.x); }
if (o(ha.p1, ha.p2) <= w.vertical) return { motivo: "o tubo está em pé" };
if (Math.max(pa(ka), pa(ha[ia])) > w.lado) return { motivo: "o tubo está " + r(Math.max(pa(ka), pa(ha[ia]))) + " cm fora do eixo da boca" };
if (na < oa) return { motivo: "o tubo está virado para o outro lado" };
var qa = ma ? (ha.p1.y - ha.p2.y) / o(ha.p1, ha.p2) : 0, ra = ia === "p2"; if (ma && qa <= 0) return { motivo: "o tubo está sem caimento" };
function sa(Ga) { return ra ? ka.y - qa * (na - Ga) : ka.y + qa * (na - Ga); }
var ta = w.reta + la, ua = ra ? ja.y + qa * ta : ja.y - qa * ta, va = sa(ta) - ua;
if (ma && (ra ? va < 0 : va > 0)) return { motivo: "o esgoto teria de subir " + r(va) + " cm para " + (ra ? "entrar na" : "sair da") + " boca" };
var wa = ma ? Math.abs(va) / (1 - qa) : 0, xa = Math.max(w.reta, 0.9 * la);
if (Math.abs(va) < xa) return { motivo: "a diferença de " + r(va) + " cm é menor que o desvio pede (" + r(xa) + " cm)" };
if (na - ta - wa < w.reta) return { motivo: "não há comprimento de tubo para o desvio" };
var ya = N(ja.x + ja.dir.x * ta, ua, ja.z + ja.dir.z * ta), za = N(ja.x + ja.dir.x * (ta + wa), sa(ta + wa), ja.z + ja.dir.z * (ta + wa)), Aa = N(ja.x, ja.y, ja.z), Ba = {}, Ca = c();
var Da = Ca.idLivre(ga.estado, ha.id, { sufixo: "-dv", usados: Ba, ops: ga.ops }); Ba[Da] = 1; var Ea = Ca.idLivre(ga.estado, ha.id, { sufixo: "-bc", usados: Ba, ops: ga.ops });
var Fa = [L(ha, ia, za)]; if (ra || !ma && ia === "p2") Fa.push(M(ha, Da, za, ya), M(ha, Ea, ya, Aa)); else Fa.push(M(ha, Da, ya, za), M(ha, Ea, Aa, ya));
return { ops: Fa, texto: ma ? "o tubo " + ha.id + " chega " + r(va) + " cm " + (va > 0 ? "acima" : "abaixo") + " da boca: entrou um par de curvas de 45°" : "o tubo " + ha.id + " está " + r(va) + " cm " + (va > 0 ? "acima" : "abaixo") + " da boca: entrou " + (va > 0 ? "uma descida curta" : "uma subida curta") };
}
function Q(ga, ha, ia, ja) {
var ka = g(); if (!ka || !ka.puxarPonta) return { motivo: "o motor da rede não carregou" };
var la = ka.puxarPonta({ estado: ga.estado, ops: ga.ops, avaliar: ga.avaliarFam }, ha.id, ia, { x: ja.x, y: ja.y, z: ja.z }, ja.famInst != null ? k(ja.famInst) : null);
return la.ok ? { ops: la.ops, texto: la.texto, avisos: la.avisos } : { motivo: la.motivo };
}
function R(ga, ha, ia, ja) {
var ka = ja.hub, la = ha[q(ia)], ma = o(ha.p1, ha.p2), na = ja.nome || ja.id; if (!ka) return { motivo: "a peça não tem corpo" }; if (ma <= w.vertical) return { motivo: "o tubo está em pé" };
var oa = { x: (ha[ia].x - la.x) / ma, z: (ha[ia].z - la.z) / ma }, pa = (ka.x - la.x) * oa.x + (ka.z - la.z) * oa.z, qa = Math.abs((ka.x - la.x) * oa.z - (ka.z - la.z) * oa.x);
if (pa < w.reta) return { motivo: "a caixa fica atrás da outra ponta do tubo" };
if (qa > ka.r * 0.5) return { motivo: "o eixo do tubo passa a " + r(qa) + " cm do centro da caixa" };
var ra = (ha.p1.y - ha.p2.y) / ma, sa = ia === "p2" ? la.y - ra * pa : la.y + ra * pa, ta = [L(ha, ia, N(la.x + oa.x * pa, sa, la.z + oa.z * pa))], ua = "o tubo " + ha.id + " " + (pa > ma ? "esticou " : "encurtou ") + r(pa - ma) + " cm até a caixa " + na, va = ka.yBot - sa, wa = [];
if (sa > ka.yTop - j(ha.dn, 0) / 2000) return { motivo: "o tubo " + ha.id + " passaria da tampa da caixa" };
if (u(ha.sistema) && ia === "p1") { var xa = c().rede(ga.estado, ga.avaliarFam), ya = B(C(ga.estado)), za = Infinity; i(xa.ligacoes).forEach(function (Ba) { var Ca = ya[k(Ba.trecho)]; if (Ba.tipo === "peca" && k(Ba.alvo) === k(ja.id) && Ca && p(Ca.p2, Ba) <= p(Ca.p1, Ba)) za = Math.min(za, Ca.p2.y); }); if (sa > za + 1e-4) return { motivo: "a saída ficaria " + r(sa - za) + " cm acima do tubo que chega na caixa" }; }
if (va > 1e-6) {
if (ja.fixo) return { motivo: "a caixa " + na + " está fixada e o tubo chega abaixo do fundo dela" };
var Aa = l(j(ja.prof, 0) + va); ta.push({ op: "instAlterar", id: ja.id, prof: Aa }); ua += "; ela ficou " + r(va) + " cm mais funda";
if (Aa > x) wa.push("a caixa " + na + " passa de 1,00 m de profundidade (NBR 8160:1999, 5.1.5.3)");
}
return { ops: ta, texto: ua, avisos: wa, como: va > 1e-6 ? "altura" : "comprimento" };
}
function S(ga, ha, ia, ja) {
ja = ja || {}; var ka = ga._soltas || (ga._soltas = G(ga.estado, ga.avaliarFam)), la = B(C(ga.estado))[k(ha.trecho)], ma = ha.ponta || (la && H(la, ha)), na = [], oa = e(); if (!la) return { ok: false, motivo: "o tubo " + ha.trecho + " não existe", opcoes: [] };
function pa(Ba, Ca, Da) {
if (!Ca) return null; var Ea = { como: Ba, nome: z[Ba], ok: false, sim: false, ops: [], texto: Ca.texto || "", avisos: i(Ca.avisos), motivo: Ca.motivo || "" }; na.push(Ea); if (!Ca.ops) return Ea;
var Fa = K(ga, Ca.ops, ha, ka); if (!Fa.ok) { Ea.motivo = Fa.motivo; return Ea; }
Ea.ok = true; Ea.ops = Ca.ops; Ea.mudou = Fa.mudou; Ea.estado = Fa.estado; Ea.soltas = Fa.soltas; if (Fa.mudou.length) { Ea.sim = true; Ea.como = "caimento"; Ea.nome = z.caimento; Ea.texto = Ca.textoSim || (Ca.texto + " (" + Fa.mudou.map(function (Ga) { return "o tubo " + Ga.id + " iria de " + s(Ga.de) + "% para " + s(Ga.para) + "%"; }).join("; ") + ")"); }
return Ea;
}
function qa() { return na.some(function (Ba) { return Ba.ok && !Ba.sim; }); }
function ra() { return qa() && !ja.todas; }
if (ia.tipo === "tubo") {
var sa = f(); if (!sa || !sa.ligar) return { ok: false, motivo: "o motor de ligar tubos não carregou", opcoes: [] };
[ia.solto ? "canto" : "estender", ia.solto ? "estender" : null].forEach(function (Ba) { if (!Ba || ra()) return; var Ca = sa.ligar(ga.estado, la.id, ia.id, { modo: Ba, avaliarFam: ga.avaliarFam, ops: ga.ops }); pa("comprimento", Ca.ok ? { ops: Ca.ops, texto: T(Ca.mensagem), avisos: Ca.avisos } : { motivo: T(Ca.motivo) }); });
} else if (ia.tipo === "caixa") { var ta = R(ga, la, ma, ia.peca); pa(ta.como || "comprimento", ta); }
else {
var ua = ia.boca; pa("comprimento", O(la, ma, ua)); var va = null;
if (!ra() && oa && o(la.p1, la.p2) > w.vertical) {
var wa = oa.unirConexao(ga.estado, ia.id, la.id, { modo: "auto", boca: ua.id, avaliarFam: ga.avaliarFam, ops: ga.ops }); va = wa;
if (wa.ok) pa(Math.abs(j(wa.resumo && wa.resumo.deslocamento, 0)) > 5e-4 || (wa.resumo && wa.resumo.descida) ? (wa.resumo.descida ? "curvas" : "altura") : "comprimento", { ops: wa.ops, texto: T(wa.mensagem), avisos: [] });
else if (!wa.pergunta) pa("altura", { motivo: T(wa.motivo || wa.erro) });
}
if (!ra() && va && va.pergunta && ja.recem) xa("tudo", "altura");
if (!ra()) pa("curvas", P(ga, la, ma, ua));
if (!ra() && va && va.pergunta && !ja.recem) xa("tudo", "rede");
if (!ra()) pa("rede", Q(ga, la, ma, ua));
if ((ja.todas || !qa()) && va && va.pergunta) xa("tubo", "caimento");
}
function xa(Ba, Ca) { var Da = oa.unirConexao(ga.estado, ia.id, la.id, { modo: Ba, boca: ia.boca.id, avaliarFam: ga.avaliarFam, ops: ga.ops }); pa(Ca, Da.ok ? { ops: Da.ops, texto: T(Da.mensagem) } : { motivo: T(Da.motivo || Da.erro) }); }
na.sort(function (Ba, Ca) { return y.indexOf(Ba.como) - y.indexOf(Ca.como); });
var ya = na.filter(function (Ba) { return Ba.ok && !Ba.sim; })[0] || null, za = na.filter(function (Ba) { return Ba.ok && Ba.sim; })[0] || null, Aa = na.filter(function (Ba) { return !Ba.ok && Ba.motivo; });
if (ya) return { ok: true, como: ya.como, ops: ya.ops, texto: ya.texto, avisos: ya.avisos, estado: ya.estado, soltas: ya.soltas, opcoes: na, alvo: ia };
return { ok: false, sim: za, motivo: Aa.length ? Aa[Aa.length - 1].motivo : "não há como ligar sem mudar o caimento", opcoes: na, alvo: ia };
}
function T(ga) { ga = k(ga).replace(/\.$/, ""); return ga.charAt(0).toLowerCase() + ga.slice(1); }
function U(ga, ha, ia, ja, ka) {
var la = c(), ma = ga._rede || (ga._rede = la.rede(ga.estado, ga.avaliarFam)), na = ia[ja], oa = j(ka.alcance, w.alcance), pa = [], qa = {}, ra = ga.estado.instalacoes || {};
function sa(va) { return o(va, na) <= oa && Math.abs(va.y - na.y) <= w.altura; }
function ta(va) { var wa = va.dirTubo, xa = wa ? Math.sqrt(wa.x * wa.x + wa.z * wa.z) : 0; return xa > 0.05 ? { x: wa.x / xa, z: wa.z / xa } : null; }
i(ma.ligacoes).forEach(function (va) { qa[k(va.alvo)] = 1; });
i(ga._cons || (ga._cons = la.conectoresDoEstado(ga.estado, ga.avaliarFam))).forEach(function (va) {
if (va.sistema !== ia.sistema || qa[k(va.id)] || !sa(va)) return; if (ka.so && !ka.so[k(va.famInst)] && !ka.so[k(ia.id)]) return;
pa.push({ tipo: "boca", id: k(va.famInst), nome: k(va.nome), d: p(va, na), boca: { id: va.id, x: va.x, y: va.y, z: va.z, dn: j(va.dn, 0), papel: va.papel, famInst: va.famInst, dir: ta(va) } });
});
i(ra.pecas).forEach(function (va) {
var wa = la.PECAS && la.PECAS[va.peca]; if (!wa || i(wa.sistemas).indexOf(ia.sistema) < 0 || (ka.so && !ka.so[k(va.id)] && !ka.so[k(ia.id)])) return;
var xa = []; try { xa = h() ? h().bocas(ga.estado, va) : []; } catch (ya) { xa = []; }
if (!i(xa).length) { if (va.hub && o(va.hub, na) <= oa + va.hub.r) pa.push({ tipo: "caixa", id: k(va.id), nome: k(va.nome || va.id), d: Math.max(0, o(va.hub, na) - va.hub.r), peca: va }); return; }
xa.forEach(function (ya) { if (ya.ocupada || !sa(ya)) return; pa.push({ tipo: "boca", id: k(va.id), nome: k(va.nome || va.id), d: p(ya, na), boca: { id: ya.id, x: ya.x, y: ya.y, z: ya.z, dn: j(ya.dn, 0), papel: ya.papel, dir: ya.dir ? { x: ya.dir.x, z: ya.dir.z } : null } }); });
});
var ua = I(ga.estado, ga._soltas || (ga._soltas = G(ga.estado, ga.avaliarFam)));
C(ga.estado).forEach(function (va) {
if (va.id === ia.id || va.sistema !== ia.sistema || (ka.so && !ka.so[k(va.id)] && !ka.so[k(ia.id)])) return;
var wa = V(na, va), xa = p(wa, na), ya = ["p1", "p2"].filter(function (za) { return ua[va.id + "|" + za]; })[0] || null; if (xa > oa || Math.abs(wa.y - na.y) > w.altura) return;
pa.push({ tipo: "tubo", id: k(va.id), d: xa, solto: ya });
});
return pa.sort(function (va, wa) { return va.d - wa.d; });
}
function V(ga, ha) { var ia = ha.p1, ja = ha.p2, ka = { x: ja.x - ia.x, y: ja.y - ia.y, z: ja.z - ia.z }, la = ka.x * ka.x + ka.y * ka.y + ka.z * ka.z, ma = la > 0 ? Math.max(0, Math.min(1, ((ga.x - ia.x) * ka.x + (ga.y - ia.y) * ka.y + (ga.z - ia.z) * ka.z) / la)) : 0; return { x: ia.x + ka.x * ma, y: ia.y + ka.y * ma, z: ia.z + ka.z * ma }; }
function W(ga) {
var ha = ga.avaliarFam || ga.avaliar, ia = {};
return { estado: ga.estado, ops: i(ga.ops), avaliarFam: function (ja, ka, la) { var ma = ja + "|" + ka + "|" + JSON.stringify(la || {}); return Object.prototype.hasOwnProperty.call(ia, ma) ? ia[ma] : (ia[ma] = ha(ja, ka, la)); } };
}
function X(ga, ha) {
ha = ha || {}; var ia = W(ga), ja = null, ka, la; if (!ia.estado || !c() || !d()) return null; ka = ia._soltas = G(ia.estado, ia.avaliarFam); la = B(C(ia.estado));
if (i(ha.ids).length) { ja = {}; ha.ids.forEach(function (na) { ja[v(na)] = 1; }); }
var ma = ka.map(function (na) { var oa = la[k(na.trecho)]; return { trecho: k(na.trecho), sistema: na.sistema, ponta: oa ? H(oa, na) : null, x: na.x, y: na.y, z: na.z }; }).filter(function (na) {
if (!na.ponta) return false; if (!ja || ja[na.trecho]) return true;
return U(ia, na, la[na.trecho], na.ponta, { so: ja }).length > 0;
});
return { c: ia, o: ha, ids: ja, fila: ma, total: ma.length, n: 0, itens: [], ops: [], mudou: {} };
}
function Y(ga) {
if (!ga || !ga.fila.length) return false; var ha = ga.fila.shift(), ia = ga.c, ja = B(C(ia.estado)), ka = ja[ha.trecho], la = { trecho: ha.trecho, ponta: ha.ponta, sistema: ha.sistema, x: ha.x, y: ha.y, z: ha.z, ok: false, texto: "", motivo: "", avisos: [] }, ma = null, na = null; ga.n++; ga.itens.push(la);
if (!ka || !ia._soltas.some(function (sa) { return k(sa.trecho) === ha.trecho && H(ka, sa) === ha.ponta; })) { la.ok = true; la.junto = true; la.texto = "a ponta do tubo " + ha.trecho + " fechou junto com outra"; return ga.fila.length > 0; }
var oa = U(ia, ha, ka, ha.ponta, { so: ga.ids, alcance: ga.o.alcance }), pa = 0;
for (var qa = 0; qa < oa.length && pa < w.tentativas; qa++) {
var ra = S(ia, ha, oa[qa], { recem: ga.o.recem && ga.o.recem[oa[qa].id] }); pa++;
if (ra.ok) {
la.ok = true; la.como = ra.como; la.texto = ra.texto; la.avisos = i(ra.avisos); la.alvo = oa[qa].id; ga.ops = ga.ops.concat(ra.ops);
ga.c = { estado: ra.estado, avaliarFam: ia.avaliarFam, ops: ia.ops.concat([{ op: "lote", id: "hp-" + ga.n, ops: ra.ops }]), _soltas: ra.soltas }; return ga.fila.length > 0;
}
if (!ma && ra.sim) ma = ra.sim; if (!na) na = (oa[qa].tipo === "tubo" ? "com o tubo " + oa[qa].id : "com " + (oa[qa].nome || oa[qa].id)) + ": " + ra.motivo;
}
if (ma) { la.sim = { texto: ma.texto, ops: ma.ops }; la.motivo = "só liga mudando o caimento de tubo desenhado: " + ma.texto; }
else la.motivo = na || "nenhuma boca nem tubo de " + (c().SISTEMAS[ha.sistema] || { nome: ha.sistema }).nome.toLowerCase() + " a até " + k(j(ga.o.alcance, w.alcance)).replace(".", ",") + " m";
return ga.fila.length > 0;
}
function Z(ga) {
var ha = ga.itens.filter(function (ja) { return ja.ok; }), ia = ga.itens.filter(function (ja) { return !ja.ok; });
return { ok: ha.length > 0, total: ga.total, ligam: ha.length, resta: ia, itens: ga.itens, ops: ga.ops, estado: ga.c.estado,
texto: !ga.total ? "nenhuma ponta solta" : (ha.length ? (ha.length === 1 ? "1 ponta ligada" : ha.length + " pontas ligadas") : "nenhuma ponta ligada") + (ia.length ? "; " + (ia.length === 1 ? "1 continua solta" : ia.length + " continuam soltas") : "") };
}
function _(ga, ha) {
var ia = W(ga), ja = G(ia.estado, ia.avaliarFam).filter(function (oa) { return k(oa.trecho) === k(ha); }), ka = B(C(ia.estado))[k(ha)], la, ma; if (!ja.length || !ka) return { ok: false, motivo: "o tubo " + ha + " não tem ponta solta" };
ma = ja.length > 1 ? "ambos" : H(ka, ja[0]); if (ka.continua && ka.continua !== ma) ma = "ambos"; la = e()._int.opCompleta(ka, ka.p1, ka.p2); la.continua = ma; la.saidaLivre = "fim da rede";
var na = ja.some(function (oa) { var pa = H(ka, oa), qa = ka[pa], ra = ka[q(pa)], sa = p(qa, ra) || 1; return U(ia, oa, ka, pa, { alcance: w.espera }).some(function (ta) { var ua = ta.boca, va = ua && p(ua, qa); return ua && (va <= c().TOL || (va <= w.espera && ((ua.x - qa.x) * (qa.x - ra.x) + (ua.y - qa.y) * (qa.y - ra.y) + (ua.z - qa.z) * (qa.z - ra.z)) / (va * sa) >= 0.9)); }); });
ia._soltas = null;
if (na || G(A(ia, [la]), ia.avaliarFam).some(function (oa) { return k(oa.trecho) === k(ha); })) return { ok: false, motivo: "há uma boca ou outro tubo do mesmo sistema logo à frente dela: use Ligar a ponta solta" };
return { ok: true, ops: [la], ponta: ma };
}
function $(ga, ha) { var ia = X(ga, ha); if (!ia) return { ok: false, total: 0, ligam: 0, resta: [], itens: [], ops: [], texto: "o motor das instalações não carregou" }; while (Y(ia)) {} return Z(ia); }
function aa(ga, ha, ia) {
var ja = W(ga), ka = ea(ja, ha), la, ma, na, oa, pa, qa; if (!ka || !ha || ha.op !== "familia" || !ka.ligou) return ka;
ma = ca(ja, ha, ka); if (!ma) return ka; na = ea(ja, ma.op); oa = ba(ka); if (na && !na.ligou) return ka;
if (!na) na = { op: ma.op, texto: "", avisos: [], n: ka.n, restam: G(d().aplicar(n(ja.ops.concat([ma.op]))), ja.avaliarFam).length };
pa = na.op === ma.op ? 0 : ba(na); if (na.restam > ka.restam || pa >= oa) return ka;
la = "a peça andou " + r(ma.d) + " cm para o lado, até a espera" + (na.texto ? "; " + na.texto : ""); qa = { como: "peca", nome: z.peca, ok: true, sim: false, base: ma.op, ops: na.op === ma.op ? [] : na.op.ops.slice(1), texto: la, avisos: na.avisos };
return { op: { op: "lote", id: "ima-" + ha.id, origem: "hid-ima", pedido: la, ops: [ma.op].concat(qa.ops) }, ligou: true, texto: la, como: "peca", n: na.n, restam: na.restam, opcoes: [qa].concat(ka.opcoes.map(function (ra) { if (ra.como === "todas") ra.nome = z.rede; return ra; })), ponta: ka.ponta, alvo: ka.alvo, base: ha, avisos: na.avisos };
}
function ba(ga) { var ha = {}; i(ga.op.ops).slice(1).forEach(function (ia) { i(ia.ids).concat(ia.id != null ? [ia.id] : []).forEach(function (ja) { ha[k(ja)] = 1; }); }); return Object.keys(ha).length; }
function ca(ga, ha, ia) {
var ja = ia.alvo && ia.alvo.tipo === "boca" ? ia.alvo.boca : null, ka = j(ha.rotY, 0), la, ma, na, oa = c(); if (!ja || ja.famInst == null) return null; la = ja.dir ? { x: -ja.dir.z, z: ja.dir.x } : { x: Math.cos(ka), z: -Math.sin(ka) };
ma = (ia.ponta.x - ja.x) * la.x + (ia.ponta.z - ja.z) * la.z; if (Math.abs(ma) < w.noEixo || Math.abs(ma) > w.ima) return null; na = n(ha); na.x = l(j(ha.x, 0) + la.x * ma); na.z = l(j(ha.z, 0) + la.z * ma);
function pa(va) { return oa.volumesFamilias({ familias: [va] }, ga.avaliarFam)[0]; }
var qa = pa(ha), ra = pa(na), sa = b("HidImplantacao", "./hidimplantacao.js"), ta = [], ua; if (!qa || !ra) return { op: na, d: ma };
try { ta = i(sa && sa._int.paredes(ga.estado, {})).filter(function (va) { return !(va.altura > 0) || (va.base < qa.y1 && va.base + va.altura > qa.y0); }).map(function (va) { var wa = o(va.p1, va.p2) || 1; return { cx: (va.p1.x + va.p2.x) / 2, cz: (va.p1.z + va.p2.z) / 2, ux: (va.p2.x - va.p1.x) / wa, uz: (va.p2.z - va.p1.z) / wa, hl: wa / 2, hw: va.esp / 2 }; }); } catch (va) { ta = []; }
ta = ta.concat(oa.volumesFamilias(ga.estado, ga.avaliarFam).filter(function (va) { return va.y0 < qa.y1 && va.y1 > qa.y0; })); ua = ta.some(function (va) { return da(ra, va) > da(qa, va) + w.lado; });
return ua ? null : { op: na, d: ma };
}
function da(ga, ha) {
var ia = Infinity; [ga, ha].forEach(function (ja) { [[ja.ux, ja.uz], [-ja.uz, ja.ux]].forEach(function (ka) {
function la(ma) { return ma.hl * Math.abs(ma.ux * ka[0] + ma.uz * ka[1]) + ma.hw * Math.abs(-ma.uz * ka[0] + ma.ux * ka[1]); }
ia = Math.min(ia, la(ga) + la(ha) - Math.abs((ga.cx - ha.cx) * ka[0] + (ga.cz - ha.cz) * ka[1]));
}); }); return Math.max(0, ia);
}
function ea(ga, ha) {
var ia = ga.estado && ga.estado.instalacoes, ja = ha && ha.id != null ? k(ha.id) : "", ka, la; if (!ia || !ja || !C(ga.estado).length) return null;
var ma = B(C(ga.estado)); ka = (ha.op === "familia" && !B(ga.estado.familias)[ja]) || (ha.op === "peca" && !B(ia.pecas)[ja]); la = ha.op === "trecho" && !!ma[ja];
if (!ka && !la) return null; if (["kit", "kitParte", "amb", "rede", "predio"].some(function (Ca) { return ha[Ca] != null; })) return null;
var na = ga._soltas = G(ga.estado, ga.avaliarFam); if (!na.length && !la) return null;
if (ka && !na.some(function (Ca) { return o(Ca, ha) <= w.ima + 1; })) return null;
var oa = { estado: d().aplicar(n(ga.ops.concat([ha]))), avaliarFam: ga.avaliarFam, ops: ga.ops.concat([ha]) }, pa = {}, qa = {}, ra = [], sa = null, ta = {}; pa[ja] = 1; qa[ja] = 1; oa._soltas = G(oa.estado, oa.avaliarFam);
function ua() {
var Ca = B(C(oa.estado)), Da = []; oa._soltas.forEach(function (Ea) {
var Fa = Ca[k(Ea.trecho)], Ga = Fa && H(Fa, Ea); if (!Fa || (la && (k(Fa.id) !== ja || p(Fa[Ga], ma[ja][Ga]) < 1e-4))) return;
U(oa, Ea, Fa, Ga, { so: pa, alcance: w.ima }).forEach(function (Ha) { var Ia = Fa.id + Ga + Ha.tipo + Ha.id + (Ha.boca ? Ha.boca.id : ""); if ((Ha.tipo !== "tubo" || (la && Ha.d <= w.encosta)) && !ta[Ia]) Da.push({ s: { trecho: k(Fa.id), ponta: Ga, x: Ea.x, y: Ea.y, z: Ea.z }, a: Ha, ch: Ia }); });
});
return Da.sort(function (Ea, Fa) { return Ea.a.d - Fa.a.d; });
}
for (var va = 0; va < w.tentativas * 2; va++) {
var wa = ua()[0], xa; if (!wa) break; ta[wa.ch] = 1; xa = S(oa, wa.s, wa.a, { recem: !la, todas: true });
if (xa.ok) { ra.push({ r: xa, q: wa }); oa = { estado: xa.estado, avaliarFam: oa.avaliarFam, ops: oa.ops.concat([{ op: "lote", id: "hp-ima" + va, ops: xa.ops }]), _soltas: xa.soltas }; } else if (xa.sim && !sa) sa = { r: xa, q: wa };
}
if (!ra.length && !sa) return null;
if (!ra.length) return { op: ha, ligou: false, texto: sa.r.sim.texto, como: null, opcoes: sa.r.opcoes, ponta: sa.q.s, alvo: sa.q.a, base: ha, avisos: [] };
var ya = ra[0], za = [], Aa = [], Ba = []; ra.forEach(function (Ca) { za = za.concat(Ca.r.ops); Aa.push(Ca.r.texto); Ba = Ba.concat(i(Ca.r.avisos)); }); Aa = Aa.join("; ");
return { op: { op: "lote", id: "ima-" + ja, origem: "hid-ima", pedido: Aa, ops: [ha].concat(za) }, ligou: true, texto: Aa, como: ra.length > 1 ? "todas" : ya.r.como, n: ra.length, restam: oa._soltas.length,
opcoes: ra.length > 1 ? [{ como: "todas", nome: "Ligar as " + ra.length + " pontas", ok: true, sim: false, ops: za, texto: Aa, avisos: Ba }] : ya.r.opcoes, ponta: ya.q.s, alvo: ya.q.a, base: ha, avisos: Ba };
}
var fa = { VERSAO: 1, GEO: w, ORDEM: y, NOME: z, PROF_MAX: x, soltas: G, fechar: S, alvos: function (ga, ha, ia) { var ja = W(ga), ka = B(C(ja.estado))[k(ha.trecho)]; return ka ? U(ja, ha, ka, ha.ponta || H(ka, ha), ia || {}) : []; },
iniciar: X, passo: Y, fim: Z, propor: $, aoPor: aa, fimDaRede: _, _int: { curvas: P, reto: O, naCaixa: R, conferir: K, contexto: W } };
a.HidPontas = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
