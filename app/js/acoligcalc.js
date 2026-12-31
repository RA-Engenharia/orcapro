/*RA:7496401ca8f9177a3ab8ce8e5b67af08:487d4b13afb4932bb9f8de660b93f6b3*/
(function (a) {
"use strict";
function b(_, $) { if (a[_]) return a[_]; if (typeof require === "function") { try { return require($); } catch (aa) {} } return null; }
function c() { return b("AcoMateriais", "./acomateriais.js"); }
function d() { return b("BimMetalNorma", "./metalnorma.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f() { return b("AcoLigFundacao", "./acoligfundacao.js"); }
var g = 3, h = 0;
function i(_) { var $ = { espacamentoFator: g, bordaAcrescimo: h }; _ = _ || {}; g = Math.max(2.7, k(_.espacamentoFator, 3)); h = Math.max(0, k(_.bordaAcrescimo, 0)); return $; }
function j(_, $) { var aa = d(); if (aa && aa.bordaMin) { var ba = aa.bordaMin(_, $ || "laminada"); if (ba && ba.e) return ba.e + h; } return Math.ceil(1.25 * _) + h; }
function k(_, $) { if (_ == null || _ === "") return $; var aa = Number(_); return isFinite(aa) ? aa : $; }
function l(_) { return _ * _; }
function m(_, $) { if (_ == null || !isFinite(_)) return "—"; $ = $ == null ? 2 : $; return (Math.round(_ * Math.pow(10, $)) / Math.pow(10, $)).toFixed($).replace(".", ","); }
function n(_) { return Math.ceil(_ / 5 - 1e-9) * 5; }
function o(_) { return Math.ceil(_ / 10 - 1e-9) * 10; }
function p() { var _ = c(); return _ ? _.GAMA : { a1: 1.10, a2: 1.35, w1: 1.25, w2: 1.35, c: 1.4 }; }
var q = 200000;
var r = "NBR 8800:2024", s = "NBR 8800:2008", t = "NBR 14762:2010", u = "AISC Design Guide 1 (2ª ed.)";
var v = [6.3, 8, 9.5, 12.5, 16, 19, 22.4, 25, 31.5, 37.5, 44.5, 50];
function w(_) { var $ = c(); return $ && $.diametros ? $.diametros(_) : []; }
var x = w("parafuso"), y = w("chumbador");
function z(_) { return Math.PI * _ * _ / 4; }
function A(_, $) { return 0.75 * z(_) * $ / p().a2 / 1000; }
var B = { edicao: null };
function C() { if (B.edicao === "2008" || B.edicao === "2024") return B.edicao; var _ = d(); try { return _ && _.ed8800 ? _.ed8800() : "2008"; } catch ($) { return "2008"; } }
function D() { return "NBR 8800:" + C(); }
function E(_) { return C() === "2008" ? (_ ? "0,50" : "0,40") : (_ ? "0,56" : "0,45"); }
function F() { return C() === "2008" ? "σc,Rd = fck·√(A2/A1)/(γc·γn) ≤ fck" : "σc,Rd = 0,85·fck/γc·√(A2/A1) ≤ 1,7·fck/γc"; }
function G(_, $, aa) { var ba = C() === "2008"; return (aa === false ? (ba ? 0.50 : 0.56) : (ba ? 0.40 : 0.45)) * z(_) * $ / p().a2 / 1000; }
function H(_, $, aa, ba) { var ca = p(); return Math.min(1.2 * ba * $ * aa, 2.4 * _ * $ * aa) / ca.a2 / 1000; }
function I(_, $, aa) { return (0.183 * $ + 1.53) * _ * $ * aa / 1.55 / 1000; }
function J(_, $, aa, ba) {
var ca = p(), da = 0.60 * (0.707 * _ * $) * aa / ca.w2, ea = 0.60 * (_ * $) * ba / ca.a1;
return Math.min(da, ea) / 1000;
}
function K(_, $, aa) { return J(_, 1, $, aa); }
function L(_) { return _ <= 6.35 ? 3 : _ <= 12.5 ? 5 : _ <= 19 ? 6 : 8; }
function M(_, $) {
var aa = p(), ba = Math.min(2, Math.sqrt(Math.max(1, k($, 1))));
if (C() === "2008") return Math.min(_ * ba / (aa.c * k(aa.n, 1.4)), _);
return Math.min(0.85 * _ / aa.c * ba, 1.7 * _ / aa.c);
}
function N(_) { var $ = d(); if ($ && $.furo) { var aa = $.furo(_, "padrao"); if (aa && aa.d) return aa.d; } return _ + 1.5; }
function O(_) {
var $ = k(_.t, 0), aa = k(_.fy, 250), ba = k(_.fu, 400), ca = k(_.dh, 0), da = k(_.Cts, 1), ea = p().a2;
var fa = k(_.lv, 0) * $, ga = (k(_.lv, 0) - k(_.furosV, 0) * ca) * $, ha = (k(_.lt, 0) - k(_.furosT, 0) * ca) * $;
var ia = (0.60 * ba * ga + da * ba * ha) / ea / 1000, ja = (0.60 * aa * fa + da * ba * ha) / ea / 1000;
return { Rd: Math.min(ia, ja), Agv: fa, Anv: ga, Ant: ha, R1: ia, R2: ja };
}
function P(_) { return Math.max(40, n(1.75 * _), n(2 * _)); }
function Q(_, $, aa, ba) { return { rotulo: _, formula: $ || "", valor: aa, extra: ba || "" }; }
function R(_, $, aa, ba, ca, da) { return { nome: _, item: $, passos: aa, resistencia: ba, solicitante: ca, unidade: da == null ? "kN" : da, razao: ba > 0 ? ca / ba : (ca > 0 ? Infinity : 0) }; }
function S(_) { var $ = 0, aa = null; _.forEach(function (ba) { if (ba.razao > $) { $ = ba.razao; aa = ba.nome; } }); return { razao: $, governante: aa, ok: $ <= 1.0 + 1e-9 }; }
function T(_) {
var $ = p(), aa = _.pilar || {}, ba = _.tipo === "engastada", ca = _.esforcos || [];
var da = k(_.aco && _.aco.fy, 250), ea = k(_.chumbador && _.chumbador.fu, 400), fa = k(_.chumbador && _.chumbador.fy, 250);
var ga = k(_.concreto && _.concreto.fck, 25), ha = k(_.concreto && _.concreto.A2_A1, 1), ia = k(_.eletrodo && _.eletrodo.fw, 485);
var ja = _.concreto && Array.isArray(_.concreto.suporte) && _.concreto.suporte.length >= 3 && f() ? _.concreto.suporte : null;
var ka = 75, la = ba ? 150 : 75;
var ma = o(aa.bf + 2 * ka), na = o(aa.d + 2 * la), oa = 4, pa = null;
var qa = ba ? [[75, 150], [100, 200], [125, 250], [150, 300]] : [[75, 75]];
var ra = ba ? [2, 3, 4] : [2], sa = 2, ta = [];
for (var ua = 0; ua < qa.length && !pa; ua++) {
ka = qa[ua][0]; la = qa[ua][1]; ma = o(aa.bf + 2 * ka); na = o(aa.d + 2 * la);
var va = [];
for (var wa = 0; wa < ra.length; wa++) {
sa = ra[wa]; oa = 2 * sa;
var xa = 1; if (k(_.dMinChumb, 0) > 0) { for (var ya = 1; ya < y.length; ya++) if (y[ya].d >= k(_.dMinChumb, 0) - 1e-6) { xa = ya; break; } if (y[y.length - 1].d < k(_.dMinChumb, 0) - 1e-6) xa = y.length; }
for (var za = xa; za < y.length; za++) {
if (sa > 2 && (ma - 2 * P(y[za].d)) / (sa - 1) < 3 * y[za].d) continue;
for (var Aa = 3; Aa < v.length; Aa++) { var Ba = Da(y[za], v[Aa]); if (Ba.ok) { Ba.porLado = sa; va.push(Ba); break; } }
if (!ba && va.length) break;
}
if (!ba && va.length) break;
}
sa = 2; oa = 4;
ta = ta.concat(va);
if (!ba && va.length) break;
}
function Ca(Ea) { return Ea.dimensoes.B * Ea.dimensoes.L * Ea.dimensoes.t; }
ta.sort(function (Ea, Fa) { return ((Ea.dimensoes.t > 37.5) - (Fa.dimensoes.t > 37.5)) || Ca(Ea) - Ca(Fa) || Ea.dimensoes.chumbadores.n - Fa.dimensoes.chumbadores.n || Ea.dimensoes.chumbadores.d - Fa.dimensoes.chumbadores.d; });
if (ta.length) pa = ta[0];
if (!pa) {
pa = Da(y[y.length - 1], v[v.length - 1]);
pa.sugestao = ba ? "Placa com nervuras (enrijecedores soldados no pilar) ou bloco de fundação maior que a placa (informe A2/A1 em Fundação) — o motor já tentou placas de vários tamanhos e 4, 6 e 8 chumbadores." : "Use barra de cisalhamento sob a placa ou chumbadores de aço de maior resistência (F1554 Gr.55).";
}
return pa;
function Da(Ea, Fa) {
var Ga = Ea.d, Ha = k(_.bordaChumbMm, 0) > 0 ? k(_.bordaChumbMm, 0) : P(Ga), Ia = na / 2 - Ha;
var Ja = ja ? f().a2a1(ja, ma, na).A2A1 : ha;
var Ka = ma * na, La = M(ga, Ja), Ma = La * ma;
var Na = A(Ga, ea), Oa = G(Ga, ea, true);
var Pa = 0, Qa = "", Ra = 0, Sa = 0, Ta = 0, Ua = 0, Va = 0, Wa = 0, Xa = false, Ya = {};
var Za = (na - 0.95 * aa.d) / 2, _a = (ma - 0.8 * aa.bf) / 2, $a = Math.sqrt(aa.d * aa.bf) / 4, ab = Math.max(Za, _a, $a);
ca.forEach(function (Hb) {
var Ib = k(Hb.N, 0) * 1000, Jb = Math.sqrt(l(k(Hb.Vx, 0)) + l(k(Hb.Vz, 0))) * 1000, Kb = ba ? Math.abs(k(Hb.M, 0)) * 1e6 : 0;
var Lb = 0, Mb = 0, Nb = na, Ob = 0, Pb = 0, Qb = "";
if (!ba || Kb < 1) {
if (Ib < 0) { Lb = -Ib / Ka; Qb = "compressão centrada: σ = N/(B·L)"; Ob = Lb * ab * ab / 2; }
else Mb = Ib / 2;
} else {
var Rb = -Ib;
var Sb = Rb > 0 ? na / 2 - Rb / (2 * Ma) : -Infinity, Tb = Rb > 0 ? Kb / Rb : Infinity;
if (Rb > 0 && Tb <= Sb) {
Nb = na - 2 * Tb; Lb = Rb / (ma * Nb); Qb = "excentricidade pequena (e ≤ ecrit): bloco Y = L − 2e";
Ob = Nb >= ab ? Lb * ab * ab / 2 : Lb * Nb * (ab - Nb / 2);
} else if (Rb <= 0 && Kb <= -Rb * Ia) {
Mb = -Rb / 2 + Kb / (2 * Ia); Qb = "arrancamento com momento: os dois lados tracionados";
} else {
var Ub = Ma / 2, Vb = -Ma * (Ia + na / 2), Wb = Kb + Rb * Ia, Xb = Vb * Vb - 4 * Ub * Wb;
var Yb = 2 * Wb / l(Ia + na / 2);
Lb = Yb / ma; Wa = Math.max(Wa, Yb / Ma);
if (Xb < 0) { Xa = true; Nb = Ia + na / 2; Mb = Yb * Nb - Rb; Qb = "excentricidade grande: a placa NÃO equilibra o momento"; Ob = Lb * ab * ab / 2; }
else {
Nb = (-Vb - Math.sqrt(Xb)) / (2 * Ub); Mb = Math.max(0, Ma * Nb - Rb);
Qb = "excentricidade grande (Guia 1): bloco Y = " + m(Nb, 0) + " mm com σ = σc,Rd, chumbadores tracionados";
Ob = Nb >= ab ? La * ab * ab / 2 : La * Nb * (ab - Nb / 2);
}
}
}
if (Mb > 0) {
if (ba) { var Zb = Math.max(10, Ia - aa.d / 2 + aa.tf / 2); Pb = Mb * Zb / ma; }
else { var _b = Math.max(10, la - Ha), $b = _b + Math.min(_b, Ha); Pb = Mb / 2 * _b / $b; }
}
var ac = Mb / sa, bc = Jb / (oa / 2);
var cc = l(ac / 1000 / Na) + l(bc / 1000 / Oa);
if (Lb > Pa) { Pa = Lb; Qa = Qb; Ya.sig = Hb.comb; }
if (ac > Ra) { Ra = ac; Ya.T = Hb.comb; }
if (bc > Sa) { Sa = bc; Ya.V = Hb.comb; }
if (cc > Ta) { Ta = cc; Ya.int = Hb.comb; }
if (Ob > Ua) { Ua = Ob; Ya.mc = Hb.comb; }
if (Pb > Va) { Va = Pb; Ya.mt = Hb.comb; }
});
var bb = Fa * Fa * da / 4 / $.a1;
var cb = [];
cb.push(R("Pressão no concreto sob a placa", D() + ", 6.6 (" + F() + "); " + u,
[Q("Placa B × L", "B = bf + 2·" + ka + "; L = d + 2·" + la + " (arredondadas a 10 mm)", m(ma, 0) + " × " + m(na, 0) + " mm"),
Q("σc,Rd", C() === "2008" ? m(ga, 0) + "·√(" + m(Ja, 2) + ")/(" + m($.c, 1) + "·" + m(k($.n, 1.4), 1) + ")" : "0,85·" + m(ga, 0) + "/" + m($.c, 1) + "·√(" + m(Ja, 2) + ")", m(La, 2) + " MPa", ja ? "A2/A1 do topo da fundação do modelo (limitado a 4)" : (Ja > 1 ? "" : "A2/A1 = 1: um bloco de fundação maior que a placa aumenta a resistência")),
Q("Situação governante", Qa || "—", m(Pa, 2) + " MPa", Ya.sig ? "combinação " + Ya.sig : "")],
La, Xa ? La * Math.max(1.0001, Wa) : Pa, "MPa"));
cb.push(R("Placa à flexão (t = " + m(Fa, 1) + " mm)", u + " — momento plástico t²·fy/4 por unidade de largura, γa1",
[Q("Balanço (compressão)", "l = máx[(L − 0,95d)/2; (B − 0,8bf)/2; √(d·bf)/4]", m(ab, 0) + " mm"),
Q("Momento solicitante por mm", "compressão: σ·l²/2 (ou σ·Y·(l − Y/2)); arrancamento: T·x/B", m(Math.max(Ua, Va) / 1000, 2) + " kN·m/m", (Va > Ua ? Ya.mt : Ya.mc) ? "combinação " + (Va > Ua ? Ya.mt : Ya.mc) : ""),
Q("Momento resistente por mm", "t²·fy/(4·γa1)", m(bb / 1000, 2) + " kN·m/m")], bb / 1000, Math.max(Ua, Va) / 1000, "kN·m/m"));
cb.push(R("Chumbadores à tração (" + oa + " × " + Ea.id + ", " + ((_.chumbador && _.chumbador.id) || "ASTM F1554 Gr.36") + ")", s + ", 6.3.3.1 (Ft,Rd = 0,75·Ab·fub/γa2)",
[Q("Ft,Rd por chumbador", "0,75·" + m(z(Ga), 0) + " mm²·" + m(ea, 0) + " MPa/" + m($.a2, 2), m(Na, 1) + " kN"), Q("Ft,Sd por chumbador", "", m(Ra / 1000, 1) + " kN", Ya.T ? "combinação " + Ya.T : "")], Na, Ra / 1000));
cb.push(R("Chumbadores ao cisalhamento", D() + ", 6.3.3.2 (Fv,Rd = " + E() + "·Ab·fub/γa2, rosca no plano)",
[Q("Fv,Rd por chumbador", E() + "·Ab·fub/γa2", m(Oa, 1) + " kN"), Q("Fv,Sd por chumbador", "furo alargado: a força horizontal em 2 dos 4 chumbadores", m(Sa / 1000, 1) + " kN", Ya.V ? "combinação " + Ya.V : "")], Oa, Sa / 1000));
cb.push(R("Tração + cisalhamento nos chumbadores", s + ", 6.3.3.4", [Q("(Ft,Sd/Ft,Rd)² + (Fv,Sd/Fv,Rd)²", "", m(Ta, 3), Ya.int ? "combinação " + Ya.int : "")], 1, Ta, ""));
var db = 2 * aa.bf - aa.tw, eb = 2 * (aa.d - 2 * aa.tf), fb = 2 * db + eb, gb = Math.min(da, k(_.acoPilar && _.acoPilar.fy, 345)), hb = 0, ib = 0, jb = 0;
ca.forEach(function (Hb) {
var Ib = Math.max(0, k(Hb.N, 0)), Jb = Math.sqrt(l(k(Hb.Vx, 0)) + l(k(Hb.Vz, 0))), Kb = ba ? Math.abs(k(Hb.M, 0)) : 0;
hb = Math.max(hb, Ib / fb + Kb * 1000 / (aa.d - aa.tf) / db); ib = Math.max(ib, Math.sqrt(l(Ib / fb) + l(Jb / eb)));
jb = Math.max(jb, Kb * 1000 / (aa.d - aa.tf) + Ib * aa.bf * aa.tf / Math.max(1, 2 * aa.bf * aa.tf + (aa.d - 2 * aa.tf) * aa.tw));
});
var kb = Math.max(L(Math.max(Fa, aa.tf)), 5), lb = Math.max(kb, Math.floor(Math.min(Fa, aa.tf) > 6.35 ? Math.min(Fa, aa.tf) - 1.5 : Math.min(Fa, aa.tf))), mb = kb, nb = K(mb, ia, gb);
while (nb < Math.max(hb, ib) && mb < lb) { mb++; nb = K(mb, ia, gb); }
var ob = nb < hb && ba;
if (!ob) cb.push(R("Solda do pilar na placa (filete " + mb + " mm no contorno)", s + ", 6.2.5 e Tabela 10 (compressão por contato, com o graute)",
[Q("Resistência por mm de cordão", "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", m(nb * 1000, 0) + " N/mm"), Q("Solicitação por mm", "tração/L + M/(d − tf)/L_mesa nas mesas; cortante nas almas", m(Math.max(hb, ib) * 1000, 0) + " N/mm")],
nb * 1000, Math.max(hb, ib) * 1000, "N/mm"));
else {
var pb = aa.bf * aa.tf * gb / $.a1 / 1000, qb = kb, rb = K(qb, ia, gb);
while (rb < ib && qb < lb) { qb++; rb = K(qb, ia, gb); }
mb = qb;
cb.push(R("Solda das mesas do pilar na placa (penetração total)", s + ", 6.2.5 e Tabela 8 (penetração total: resistência do metal-base)",
[Q("Força na mesa", "M/(d − tf) + tração proporcional à área da mesa", m(jb, 1) + " kN"), Q("Resistente", "bf·tf·fy/γa1", m(pb, 1) + " kN", "o filete de " + lb + " mm (" + m(K(lb, ia, gb) * 1000, 0) + " N/mm) não basta")], pb, jb));
cb.push(R("Solda da alma do pilar na placa (filete " + qb + " mm)", s + ", 6.2.5", [Q("Resistência por mm", "", m(rb * 1000, 0) + " N/mm"), Q("Cortante por mm", "V/L_alma", m(ib * 1000, 0) + " N/mm")], rb * 1000, ib * 1000, "N/mm"));
}
var sb = S(cb);
var tb = 0.7 * 0.3 * Math.pow(ga, 2 / 3) / 1.4, ub = fa / 1.15, vb = Math.max(Ga / 4 * ub / tb, 25 * Ga);
var wb = Math.min(1, Ra / Math.max(1, z(Ga) * ub)), xb = Math.max(0.7 * vb * wb, 0.3 * vb, 10 * Ga, 100);
var yb = Math.max(300, Math.ceil(xb / 50) * 50);
var zb = sa > 1 ? (ma - 2 * Ha) / (sa - 1) : Infinity, Ab = na - 2 * Ha, Bb = Math.min(zb, Ab), Cb = [], Db = [];
Cb.push(R("Distância entre chumbadores (≥ 3·d)", s + ", 6.3.9 (mínimo 2,7·db; adotado 3·db, o preferível) — furos dos chumbadores na placa",
[Q("Menor distância entre centros", "mín[(B − 2e)/(n − 1); L − 2e]", m(Bb, 0) + " mm"), Q("Mínima", "3·d", m(3 * Ga, 1) + " mm")], Bb, 3 * Ga, "mm"));
Cb.push(R("Distância do chumbador à borda da placa (≥ 2·d)", "critério de projeto 2·db, mais exigente que " + s + ", 6.3.11 / Tabela 14 (o furo do chumbador na placa é alargado)",
[Q("Disponível", "e", m(Ha, 0) + " mm"), Q("Mínima", "2·d", m(2 * Ga, 1) + " mm")], Ha, 2 * Ga, "mm"));
var Eb = !(_.concreto && _.concreto.fck != null && _.concreto.fck !== "") || !!(_.concreto && _.concreto.referencia);
if (!Eb) Cb.push(R("Ancoragem por aderência do chumbador (gancho)", "ABNT NBR 6118:2023, 9.3.2.1 (fbd = η1·η2·η3·fctd, barra lisa η1 = 1,0) e 9.4.2.4/9.4.2.5 (lb = (φ/4)·fyd/fbd ≥ 25φ; lb,nec = α·lb·As,calc/As,ef ≥ máx(0,3·lb; 10φ; 100 mm), gancho α = 0,7)",
[Q("fctd", "0,7·0,3·fck^(2/3)/1,4", m(tb, 3) + " MPa", "fck = " + m(ga, 0) + " MPa (da fundação)"), Q("lb", "(φ/4)·fyd/fbd ≥ 25φ", m(vb, 0) + " mm"),
Q("lb,nec", "0,7·lb·Ft,Sd/(Ab·fyd), ≥ mínimo", m(xb, 0) + " mm"), Q("Ancoragem adotada", "≥ 300 mm, múltiplo de 50", m(yb, 0) + " mm")], yb, xb, "mm"));
else Db.push("Ancoragem por aderência do chumbador: o fck do concreto da fundação não veio (sem fundação no modelo) — o comprimento de " + m(yb, 0) + " mm foi calculado com fck = " + m(ga, 0) + " MPa de REFERÊNCIA (ABNT NBR 6118:2023, 9.4.2.4); NÃO VERIFICADO até o fck do projeto de fundação.");
var Fb = Cb.every(function (Hb) { return isFinite(Hb.razao) && Hb.razao <= 1 + 1e-9; }), Gb = Cb.filter(function (Hb) { return !(isFinite(Hb.razao) && Hb.razao <= 1 + 1e-9); })[0];
Cb.forEach(function (Hb) { Hb.geometrica = true; cb.push(Hb); });
return {
ok: sb.ok && Fb, razao: Fb ? sb.razao : Math.max(sb.razao, Gb.razao), governante: Fb ? sb.governante : Gb.nome, tipo: ba ? "engastada" : "rotulada", pendenciasPlaca: Db,
dimensoes: { B: ma, L: na, t: Fa, chumbadores: { n: oa, porLado: sa, id: Ea.id, d: Ga, borda: Ha, material: (_.chumbador && _.chumbador.id) || "ASTM F1554 Gr.36", ancoragem: yb, lb: Math.round(vb) }, solda: mb, soldaMesas: ob ? "penetração total" : "filete " + mb + " mm" },
desenho: { B: ma / 1000, N: na / 1000, t: Fa / 1000, nChumb: oa, porLado: sa, parafuso: Ea.id, classe: "F1554-36", borda: Ha, ancoragem: yb / 1000, graute: 0.025, furo: "alargado" },
resumo: "Placa " + m(ma, 0) + " × " + m(na, 0) + " × " + m(Fa, 1) + " mm (" + (ba ? "engastada" : "rotulada") + "); " + oa + " chumbadores " + Ea.id + " com gancho, ancoragem mínima " + m(yb, 0) + " mm; " + (ob ? "mesas do pilar em penetração total e alma com filete " + mb + " mm" : "solda de filete " + mb + " mm em volta do pilar") + "; graute sem retração de 25 mm",
verificacoes: cb,
notas: [(sa > 2 ? "Arranjo do desenho: " + sa + " chumbadores em cada extremidade (na direção do momento), a " + Ha + " mm das bordas" : "Arranjo do desenho: chumbadores nos cantos, a " + Ha + " mm das bordas") + ", furo alargado na placa com arruela de chapa.",
"Ancoragem por aderência com gancho (NBR 6118: barra lisa, η1 = 1,0, α = 0,7): lb = " + m(vb, 0) + " mm; adotado " + m(yb, 0) + " mm. Alternativa: porca e chapa de ancoragem na ponta.",
"O arrancamento do cone de concreto, o bloco/pedestal e a armadura de fretagem são do projeto de fundação, com as reações deste memorial."]
};
}
}
function U(_) {
var $ = p(), aa = _.viga || {}, ba = k(_.parafuso && _.parafuso.fub, 825), ca = k(_.eletrodo && _.eletrodo.fw, 485);
var da = k(_.acoViga && _.acoViga.fy, 345), ea = _.esforcos || [], fa = null;
var ga = { id: (_.aco && _.aco.id) || "ASTM A36", fy: k(_.aco && _.aco.fy, 250), fu: k(_.aco && _.aco.fu, 400) }, ha = [ga];
if (ga.fy < 345) ha.push({ id: "ASTM A572 Gr.50", fy: 345, fu: 450 });
for (var ia = 0; ia < ha.length && !fa; ia++) {
var ja = [];
for (var ka = 1; ka < x.length; ka++) {
for (var la = 3; la < v.length; la++) { var ma = ua(x[ka], v[la], ha[ia]); if (ma.ok) { ja.push(ma); break; } }
}
fa = ja.filter(function (va) { return va.dimensoes.t <= Math.max(1.25 * va.dimensoes.d, 16); })[0] || ja.slice().sort(function (va, wa) { return va.dimensoes.t - wa.dimensoes.t; })[0] || null;
if (fa && ia > 0) {
var na = ua(x[3], v[7], ga);
fa.decisao = "Chapa em " + ha[ia].id + ": em " + ga.id + " nenhum arranjo passa (governa: " + na.governante + ").";
}
}
if (!fa) {
fa = ua(x[x.length - 1], v[v.length - 1], ha[ha.length - 1]);
if (_.pilar && _.tipo !== "cumeeira") {
var oa = Infinity;
for (var pa = 1; pa < x.length; pa++) {
var qa = x[pa].d, ra = A(qa, ba), sa = 0;
ea.forEach(function (va) { sa = Math.max(sa, Math.abs(k(va.M, 0)) * 1000 / (aa.d - aa.tf) + Math.max(0, k(va.N, 0)) / 2); });
if (sa / 4 > ra) continue;
var ta = Math.max(n(3 * qa), n(aa.tw + 20 + 2 * qa), n(_.pilar.tw + 2 * k(_.pilar.r, 0) + 2.2 * qa));
oa = Math.min(oa, ta + 2 * j(qa, "laminada"));
}
if (/borda/.test(String(fa.governante)) && isFinite(oa)) { fa.bfMinPilar = oa; fa.sugestao = "Pilar com mesa de pelo menos " + oa + " mm: os parafusos do joelho não cabem na mesa de " + m(_.pilar.bf, 0) + " mm (distância à borda, NBR 8800, Tabela 14)."; }
else fa.sugestao = "Mísula na viga (aumenta o braço do binário) ou mais linhas de parafusos.";
} else fa.sugestao = "Mísula na viga (aumenta o braço do binário) ou mais linhas de parafusos.";
}
return fa;
function ua(va, wa, xa) {
var ya = xa.fy;
var za = va.d, Aa = aa.d - aa.tf, Ba = Math.max(n(j(za, "laminada")), 26), Ca = Math.max(n(1.5 * za), Ba), Da = Ca + Ba;
var Ea = _.pilar && _.tipo !== "cumeeira" ? _.pilar : null, Fa = Ea ? j(za, "laminada") : 0;
var Ga = Math.max(n(3 * za), n(aa.tw + 20 + 2 * za), Ea ? n(Ea.tw + 2 * k(Ea.r, 0) + 2.2 * za) : 0);
var Ha = Ea ? Math.floor((Ea.bf - 2 * Fa) / 5) * 5 : Infinity;
var Ia = Math.min(Math.max(Ga, n(0.6 * aa.bf)), Math.max(Ga, Ha)), Ja = Math.max(aa.bf, Ia + 2 * Ba);
var Ka = Math.max(35, za + 8);
var La = 4, Ma = 8;
var Na = A(za, ba), Oa = G(za, ba, true);
var Pa = 0, Qa = 0, Ra = 0, Sa = 0, Ta = 0, Ua = {};
ea.forEach(function (Jb) {
var Kb = Math.abs(k(Jb.M, 0)), Lb = Math.abs(k(Jb.V, 0)), Mb = k(Jb.N, 0);
var Nb = Kb * 1000 / Aa + Math.max(0, Mb) / 2, Ob = Nb / La, Pb = Lb / Ma, Qb = l(Ob / Na) + l(Pb / Oa);
if (Ob > Pa) { Pa = Ob; Ua.T = Jb.comb; } if (Pb > Qa) { Qa = Pb; Ua.V = Jb.comb; } if (Qb > Ra) { Ra = Qb; Ua.i = Jb.comb; }
Sa = Math.max(Sa, Nb); Ta = Math.max(Ta, Lb);
});
var Va = (_.parafuso && _.parafuso.id) || "ASTM A325";
var Wa = [];
Wa.push(R("Parafusos à tração (" + La + " junto da mesa tracionada, " + va.id + " " + Va + ")", s + ", 6.3.3.1",
[Q("Força na mesa tracionada", "Ff = M/(d − tf) + N/2", m(Sa, 1) + " kN", "d − tf = " + m(Aa, 0) + " mm"), Q("Ft,Rd", "0,75·Ab·fub/γa2", m(Na, 1) + " kN"), Q("Ft,Sd por parafuso", "Ff/4", m(Pa, 1) + " kN", Ua.T ? "combinação " + Ua.T : "")], Na, Pa));
Wa.push(R("Parafusos ao cisalhamento (" + Ma + ")", D() + ", 6.3.3.2 (Fv,Rd = " + E() + "·Ab·fub/γa2)", [Q("Fv,Rd", "", m(Oa, 1) + " kN"), Q("Fv,Sd", "V/" + Ma, m(Qa, 1) + " kN")], Oa, Qa));
var Xa = N(za), Ya = Ba - Xa / 2, Za = k(_.acoPilar && _.acoPilar.fu, 450);
var _a = H(za, wa, xa.fu, Ya), $a = Ea ? H(za, Ea.tf, Za, Infinity) : _a, ab = Math.min(_a, $a);
Wa.push(R("Pressão de contato dos parafusos (chapa t = " + m(wa, 1) + " mm" + (Ea ? "; mesa do pilar tf = " + m(Ea.tf, 1) + " mm" : "") + ")", s + ", 6.3.3.3",
[Q("Na chapa, furo da ponta", "1,2·lf·t·fu/γa2 ≤ 2,4·db·t·fu/γa2", m(_a, 1) + " kN", "lf = eP − furo/2 = " + Ba + " − " + m(Xa, 1) + "/2 = " + m(Ya, 1) + " mm"),
Ea ? Q("Na mesa do pilar (sem borda na direção da força)", "2,4·db·tf·fu/γa2", m($a, 1) + " kN") : Q("Na outra chapa da emenda", "igual", m($a, 1) + " kN"),
Q("Fv,Sd por parafuso", "V/" + Ma, m(Qa, 1) + " kN")], ab, Qa));
var bb = Xa + 2, cb = Math.min(Ia, Ja - Ia), db = O({ t: wa, fy: ya, fu: xa.fu, lv: 2 * Ba, furosV: 1, lt: cb, furosT: 1, dh: bb, Cts: 1 });
Wa.push(R("Colapso por rasgamento da chapa na linha da ponta", s + ", 6.5.6",
[Q("Áreas", "Agv = 2·eP·t; Anv = 2·(eP − dh/2)·t; Ant = (" + (Ia <= Ja - Ia ? "g" : "bp − g") + " − dh)·t", "Agv " + m(db.Agv, 0) + "; Anv " + m(db.Anv, 0) + "; Ant " + m(db.Ant, 0) + " mm²", "dh = furo + 2 = " + m(bb, 1) + " mm (5.2.4.1)"),
Q("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", m(db.Rd, 1) + " kN", "= mín(" + m(db.R1, 1) + "; " + m(db.R2, 1) + ")"),
Q("Força na linha", "2·Fv,Sd", m(2 * Qa, 1) + " kN")], db.Rd, 2 * Qa));
Wa.push(R("Tração + cisalhamento nos parafusos", s + ", 6.3.3.4", [Q("(Ft/FtRd)² + (Fv/FvRd)²", "", m(Ra, 3), Ua.i ? "combinação " + Ua.i : "")], 1, Ra, ""));
var eb = Math.max(Ca, Ka) - za / 2, fb = Pa * 1000 * eb / (Ja / 2), gb = wa * wa * ya / 4 / $.a1;
Wa.push(R("Chapa de extremidade à flexão (t = " + m(wa, 1) + " mm)", "T-stub sem efeito alavanca (chapa espessa — a favor do parafuso); a NBR 8800:2024 mudou o método da chapa (conferir)",
[Q("Braço do parafuso", "b' = pf − db/2", m(eb, 0) + " mm"), Q("Momento por mm", "Ft,Sd·b'/(bp/2)", m(fb / 1000, 2) + " kN·m/m"), Q("Resistente por mm", "t²·fy/(4·γa1)", m(gb / 1000, 2) + " kN·m/m")], gb / 1000, fb / 1000, "kN·m/m"));
var hb = Math.max(L(Math.max(wa, aa.tf)), 6), ib = J(hb, 2 * aa.bf - aa.tw, ca, Math.min(ya, da)), jb = Sa > ib;
var kb = aa.bf * aa.tf * Math.min(ya, da) / $.a1 / 1000;
Wa.push(R("Solda da mesa tracionada na chapa (" + (jb ? "penetração total" : "filete " + hb + " mm nos dois lados") + ")", s + ", 6.2.5 e Tabela 8",
[Q("Força", "Ff", m(Sa, 1) + " kN"), Q(jb ? "Penetração total: resistência da mesa" : "Filete", jb ? "bf·tf·fy/γa1" : "0,60·Aw·fw/γw2", m(jb ? kb : ib, 1) + " kN", jb ? "o filete (" + m(ib, 1) + " kN) não basta" : "")],
jb ? kb : ib, Sa));
var lb = Math.max(L(Math.max(wa, aa.tw)), 5), mb = J(lb, 2 * (aa.d - 2 * aa.tf), ca, Math.min(ya, da));
Wa.push(R("Solda da alma da viga na chapa (filete " + lb + " mm nos dois lados)", s + ", 6.2.5", [Q("Resistente", "0,60·0,707·a·L·fw/γw2", m(mb, 1) + " kN")], mb, Ta));
if (Ea) {
var nb = (Ea.bf - Ia) / 2;
Wa.push(R("Furos na mesa do pilar: distância à borda (gabarito " + Ia + " mm)", s + ", 6.3.11 e Tabela 14 (borda laminada)",
[Q("Distância disponível", "(bf − g)/2 = (" + m(Ea.bf, 0) + " − " + Ia + ")/2", m(nb, 1) + " mm"), Q("Mínima", "Tabela 14, " + va.id, m(Fa, 0) + " mm", nb < Fa ? "não cabe: o gabarito mínimo (" + Ga + " mm) pede mesa de pelo menos " + m(Ga + 2 * Fa, 0) + " mm" : "")],
nb, Fa, "mm"));
Wa[Wa.length - 1].razao = nb > 0 ? Fa / nb : Infinity;
}
var ob = null, pb = null;
if (_.pilar && _.tipo !== "cumeeira") {
var qb = _.pilar, rb = k(_.acoPilar && _.acoPilar.fy, 345), sb = qb.tf + k(qb.r, 0), tb = aa.tf + 2 * hb + 2 * wa;
var ub = 0.5 * 6.25 * qb.tf * qb.tf * rb / $.a1 / 1000;
var vb = 1.10 * (2.5 * sb + tb) * rb * qb.tw / $.a1 / 1000;
var wb = 0.33 * qb.tw * qb.tw * (1 + 3 * (tb / qb.d) * Math.pow(qb.tw / qb.tf, 1.5)) * Math.sqrt(q * rb * qb.tf / qb.tw) / $.a1 / 1000;
var xb = Math.min(ub, vb, wb), yb = Sa > xb;
var zb = v.filter(function (Jb) { return Jb >= aa.tf; })[0] || aa.tf, Ab = Math.floor((qb.bf - qb.tw) / 2 - 5);
var Bb = [Q("Flexão local da mesa (a menos de 10·tf do topo)", "0,5·6,25·tf²·fy/γa1", m(ub, 1) + " kN"),
Q("Escoamento local da alma (força no topo)", "1,10·(2,5k + ln)·fy·tw/γa1", m(vb, 1) + " kN", "ln = tf + 2a + 2tp = " + m(tb, 0) + " mm"),
Q("Enrugamento da alma (no topo)", "0,33·tw²·[1 + 3(ln/d)(tw/tf)^1,5]·√(E·fy·tf/tw)/γa1", m(wb, 1) + " kN")];
if (yb) {
var Cb = vb + 2 * Ab * zb * Math.min(ya, rb) / $.a1 / 1000;
ob = { t: zb, b: Ab, n: 2, texto: "par de enrijecedores " + Ab + " × " + m(zb, 1) + " mm no pilar, na altura de cada mesa da viga" };
Bb.push(Q("Com enrijecedores (" + ob.texto + ")", "escoamento da alma + As·fy/γa1", m(Cb, 1) + " kN"));
xb = Cb;
}
Wa.push(R("Mesa e alma do pilar sob a força da mesa da viga" + (yb ? " — com enrijecedores" : ""), s + ", 5.7 (forças localizadas)", Bb, xb, Sa));
var Db = 0.60 * rb * qb.d * qb.tw / $.a1 / 1000, Eb = [Q("Força no painel", "Ff = M/(d − tf)", m(Sa, 1) + " kN"), Q("Resistente da alma", "0,60·d·tw·fy/γa1", m(Db, 1) + " kN")];
if (Sa > Db) {
var Fb = (qb.d - qb.tf) / Math.sqrt(l(qb.d - qb.tf) + l(Aa)), Gb = Db + 2 * Ab * zb * Math.min(ya, rb) * Fb / $.a1 / 1000;
pb = { t: zb, b: Ab, texto: "enrijecedor diagonal " + Ab + " × " + m(zb, 1) + " mm (par) no painel do joelho" };
Eb.push(Q("Com " + pb.texto, "+ 2·b·t·fy·cosθ/γa1", m(Gb, 1) + " kN"));
Db = Gb;
}
Wa.push(R("Painel da alma do pilar ao cisalhamento" + (pb ? " — com diagonal" : ""), s + ", 5.7 — Vpl = 0,60·d·tw·fy/γa1 (sem a parcela da força axial)", Eb, Db, Sa));
}
var Hb = S(Wa), Ib = aa.d + 2 * Da;
return {
ok: Hb.ok, razao: Hb.razao, governante: Hb.governante, tipo: _.tipo,
dimensoes: { t: wa, largura: Ja, altura: Ib, aco: xa.id, parafuso: va.id, d: za, classe: Va, n: Ma, gage: Ia, ext: Da, borda: Ba, soldaMesa: jb ? "penetração total" : "filete " + hb + " mm", soldaAlma: lb, enrijecedores: ob, diagonal: pb },
desenho: { t: wa / 1000, parafuso: va.id, classe: /8\.8/.test(Va) ? "8.8" : "A325", ext: Da / 1000, linhas: 2, gage: Ia / 1000, largura: Ja / 1000, borda: Ba },
resumo: (_.tipo === "cumeeira" ? "Cumeeira" : "Joelho") + ": chapa " + m(Ja, 0) + " × " + m(Ib, 0) + " × " + m(wa, 1) + " mm (" + xa.id + "), " + Ma + " parafusos " + va.id + " " + Va + "; solda das mesas " + (jb ? "de penetração total" : "de filete " + hb + " mm") + (ob ? "; " + ob.texto : "") + (pb ? "; " + pb.texto : ""),
verificacoes: Wa
};
}
}
function V(_) {
var $ = p(), aa = k(_.terca && _.terca.t, 2), ba = k(_.terca && _.terca.fu, 410), ca = k(_.parafuso && _.parafuso.fub, 415), da = k(_.aco && _.aco.fy, 250), ea = k(_.eletrodo && _.eletrodo.fw, 485);
var fa = Math.max(Math.abs(k(_.reacao && _.reacao.normal, k(_.reacao && _.reacao.baixo, 0))), Math.abs(k(_.reacao && _.reacao.cima, 0))), ga = Math.abs(k(_.reacao && _.reacao.paralela, 0));
var ha = Math.sqrt(fa * fa + ga * ga), ia = k(_.viga && _.viga.tf, 8), ja = Math.abs(k(_.reacao && _.reacao.cima, 0)), ka = k(_.aco && _.aco.fu, 400);
var la = [{ cat: "L76X76X6.4", a: 76, t: 6.35 }, { cat: "L76X76X7.9", a: 76, t: 7.94 }, { cat: "L76X76X9.5", a: 76, t: 9.53 }], ma = null, na = null;
var oa = (_.parafuso && _.parafuso.id) || "ASTM A307";
[{ id: "M12", d: 12 }, { id: "M16", d: 16 }].forEach(function (pa) {
[2, 3].forEach(function (qa) {
la.forEach(function (ra) {
if (ma) return;
var sa = pa.d, ta = n(g * sa), ua = Math.max(25, n(1.75 * sa + h)), va = (qa - 1) * ta + 2 * ua, wa = n(0.55 * ra.a);
var xa = G(sa, ca, true), ya = ha / qa, za = aa < 4.75;
var Aa = za ? I(sa, aa, ba) : H(sa, aa, ba, ua - (sa + 1.5) / 2);
var Ba = k(_.forcaPonta, 0), Ca = n(j(sa, "serra")), Da = sa + 1.5;
var Ea = Ba > 0 ? H(sa, aa, ba, Ca - Da / 2) + (qa - 1) * H(sa, aa, ba, ta - Da) : 0;
var Fa = ga * wa / 1000, Ga = va * ra.t * ra.t / 4 * da / $.a1 / 1e6;
var Ha = Math.max(L(Math.max(ra.t, ia)), 5), Ia = J(Ha, 2 * va, ea, Math.min(da, 250));
var Ja = N(sa), Ka = ra.a - wa, La = H(sa, ra.t, ka, Ka - Ja / 2), Ma = ja / qa;
var Na = qa > 1 ? O({ t: ra.t, fy: da, fu: ka, lv: 2 * Ka, furosV: 1, lt: (qa - 1) * ta, furosT: qa - 1, dh: Ja + 2, Cts: 1 }) : null;
var Oa = [
R("Parafusos do clip ao cisalhamento (" + qa + " × " + pa.id + ")", D() + ", 6.3.3.2",
[Q("Fv,Rd", E() + "·Ab·fub/γa2", m(xa, 1) + " kN"), Q("Fv,Sd por parafuso", "√(R⊥² + R∥²)/" + qa, m(ya, 2) + " kN", "R⊥ = " + m(fa, 2) + " kN; R∥ = " + m(ga, 2) + " kN")], xa, ya),
R("Pressão de contato na alma da terça (t = " + m(aa, 2) + " mm)", za ? t + ", ligações parafusadas — esmagamento Fc,Rd = αe·d·t·fu/γ (αe = 0,183t + 1,53; γ = 1,55; conferir o item)" : s + ", 6.3.3.3",
[Q("Fc,Rd por parafuso", za ? "(0,183·" + m(aa, 2) + " + 1,53)·" + sa + "·" + m(aa, 2) + "·" + ba + "/1,55" : "1,2·lf·t·fu/γa2 ≤ 2,4·db·t·fu/γa2", m(Aa, 2) + " kN")], Aa, ya),
R("Aba vertical do clip à flexão (" + ra.cat + " × " + va + " mm)", "balanço no pé, braço h = " + wa + " mm; t²·fy/4/γa1 na largura La",
[Q("Momento", "R∥·h", m(Fa, 3) + " kN·m"), Q("Resistente", "La·t²·fy/(4·γa1)", m(Ga, 3) + " kN·m")], Ga, Fa, "kN·m"),
R("Solda do clip na viga (filete " + Ha + " mm, 2 × " + va + " mm)", s + ", 6.2.5", [Q("Resistente", "0,60·0,707·a·L·fw/γw2 (ou metal-base)", m(Ia, 1) + " kN")], Ia, ha)
];
if (Ba > 0) Oa.push(R("Rasgamento da alma da terça até a ponta pela força de escora (" + qa + " furos, borda " + Ca + " mm, passo " + ta + " mm)", s + ", 6.3.3.3 — analogia para chapa fina (t = " + m(aa, 2) + " mm; NBR 14762: conferir)",
[Q("Fr,Rd", "1,2·(e − dh/2)·t·fu/γa2 + (n − 1)·1,2·(s − dh)·t·fu/γa2", m(Ea, 2) + " kN", "e = " + Ca + "; s = " + ta + "; dh = " + m(Da, 1) + " mm"), Q("Solicitante", "|N| da terça (escora)", m(Ba, 2) + " kN")], Ea, Ba));
if (ja > 0) {
Oa.push(R("Pressão de contato na aba do clip sob sucção (borda de cima a " + Ka + " mm)", s + ", 6.3.3.3",
[Q("Fc,Rd por parafuso", "1,2·lf·t·fu/γa2 ≤ 2,4·db·t·fu/γa2", m(La, 2) + " kN", "lf = " + Ka + " − " + m(Ja, 1) + "/2 = " + m(Ka - Ja / 2, 1) + " mm; t = " + m(ra.t, 2) + " mm"),
Q("Por parafuso", "R↑/" + qa, m(Ma, 2) + " kN", "R↑ = " + m(ja, 2) + " kN")], La, Ma));
if (Na) Oa.push(R("Colapso por rasgamento da aba do clip sob sucção", s + ", 6.5.6",
[Q("Áreas", "Agv = 2·et·t; Anv = 2·(et − dh/2)·t; Ant = (n − 1)·(s − dh)·t", "Agv " + m(Na.Agv, 0) + "; Anv " + m(Na.Anv, 0) + "; Ant " + m(Na.Ant, 0) + " mm²", "dh = furo + 2 = " + m(Ja + 2, 1) + " mm (5.2.4.1)"),
Q("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", m(Na.Rd, 1) + " kN", "= mín(" + m(Na.R1, 1) + "; " + m(Na.R2, 1) + ")")], Na.Rd, ja));
}
var Pa = S(Oa);
na = { ok: Pa.ok, razao: Pa.razao, governante: Pa.governante, tipo: "clip", dimensoes: { cat: ra.cat, comprimento: va, parafuso: pa.id, n: qa, classe: oa, solda: Ha, h: wa },
desenho: { cat: ra.cat, parafuso: pa.id, parafusos: qa, comprimento: va / 1000 },
resumo: "Clip " + ra.cat.replace(/X/g, " × ").replace(/^L/, "L ").replace(/(\d)\.(\d)/g, "$1,$2") + " × " + va + " mm soldado na viga (filete " + Ha + " mm), " + qa + " parafusos " + pa.id + " " + oa + " na alma da terça", verificacoes: Oa };
if (Pa.ok) ma = na;
});
});
});
if (!ma) { na.sugestao = "Terça com alma mais espessa (a pressão de contato governa), correntes para tirar a força paralela à água ou clip duplo."; return na; }
return ma;
}
function W(_) {
var $ = p(), aa = k(_.d, 12.5), ba = Math.abs(k(_.N, 0)), ca = k(_.barra && _.barra.fu, 400), da = k(_.barra && _.barra.fy, 250), ea = k(_.chapa && _.chapa.fy, 250), fa = k(_.eletrodo && _.eletrodo.fw, 485);
var ga = z(aa) * da / $.a1 / 1000, ha = 0.75 * z(aa) * ca / $.a2 / 1000;
var ia = n(2 * aa + 25), ja = n(4 * aa + 20), ka = null, la = 0;
var ma = k(_.alfa, 0);
if (ma > 5 && ma < 85) { var na = ma * Math.PI / 180, oa = 10 + 2.05 * aa; ia = Math.max(ia, n((5 + oa * Math.cos(na)) / Math.sin(na) + aa / 2)); }
ja = Math.max(ja, n(2.5 * ia));
for (var pa = 0; pa < v.length; pa++) { la = ja * v[pa] * v[pa] / 4 * ea / $.a1 / 1e6; if (ba * ia / 1000 <= la) { ka = v[pa]; break; } }
if (ka == null) ka = v[v.length - 1];
var qa = Math.max(L(ka), 5), ra = J(qa, 2 * ja, fa, ea);
var sa = [
R("Barra: escoamento do fuste (Ø " + m(aa, 1) + " mm)", s + ", 5.2.2 (Ag·fy/γa1)", [Q("", "", m(ga, 1) + " kN")], ga, ba),
R("Barra: ruptura na rosca", s + ", 6.3.3.1 (0,75·Ab·fu/γa2)", [Q("", "", m(ha, 1) + " kN")], ha, ba),
R("Chapa de apoio da porca à flexão (" + ja + " × " + m(ka, 1) + " mm)", "balanço de " + ia + " mm, t²·fy/4/γa1 na largura b", [Q("Momento", "N·e", m(ba * ia / 1000, 3) + " kN·m"), Q("Resistente", "", m(la, 3) + " kN·m")], la, ba * ia / 1000, "kN·m"),
R("Solda da chapa de apoio (filete " + qa + " mm, 2 × " + ja + " mm)", s + ", 6.2.5", [Q("", "", m(ra, 1) + " kN")], ra, ba)
];
var ta = S(sa), ua = [];
var va = k(_.apoio && _.apoio.bf, 0);
if (va > 0 && ja > va + 1e-6) ua.push("AVISO DE GEOMETRIA (não verificado): a chapa de apoio da porca (" + ja + " × " + ja + " mm, pedida pelo Ø " + m(aa, 1) + " mm e pelo ângulo da barra) é mais larga que a mesa do perfil de apoio (bf = " + m(va, 0) + " mm) — perfil de apoio pequeno para o furo do tirante: a solda tem de correr ao longo da peça (não atravessando a mesa), ou use gusset / barra menor; conferir no detalhe");
return { ok: ta.ok, razao: ta.razao, governante: ta.governante, tipo: "contravento", avisosGeometria: ua, dimensoes: { d: aa, chapa: { b: ja, t: ka, e: ia }, solda: qa, alfa: ma || null },
resumo: "Barra redonda Ø " + m(aa, 1) + " mm com rosca, arruela biselada, porca e contraporca; chapa de apoio " + ja + " × " + m(ka, 1) + " mm soldada (filete " + qa + " mm)",
verificacoes: sa, sugestao: ta.ok ? null : "Diâmetro maior da barra ou cantoneira no lugar da barra redonda." };
}
var X = ["L51X51X4.8", "L64X64X4.8", "L51X51X6.4", "L64X64X6.4", "L76X76X6.4", "L89X89X6.4", "L102X102X6.4"];
function Y(_) {
var $ = p(), aa = q, ba = Math.abs(k(_.Mr, 0)), ca = k(_.ho, 300), da = 2, ea = Math.max(k(_.Lbr, 1.5), 0.3) * 1000, fa = k(_.L, 600), ga = k(_.cos, Math.SQRT1_2);
var ha = k(_.aco && _.aco.fy, 250), ia = k(_.aco && _.aco.fu, 400), ja = k(_.parafuso && _.parafuso.fub, 800), ka = (_.parafuso && _.parafuso.id) || "ISO 898-1 classe 8.8";
var la = k(_.apoio && _.apoio.t, 2.0), ma = k(_.apoio && _.apoio.fu, 410), na = k(_.eletrodo && _.eletrodo.fw, 485), oa = k(_.mesa && _.mesa.tf, 8);
var pa = 0.02 * ba * 1000 * da / ca, qa = pa / ga, ra = 10 * ba * 1e6 * da / (0.75 * ea * ca);
var sa = e(), ta = wa(_.perfis).length ? wa(_.perfis) : X, ua = null, va = null;
function wa(Sa) { return Array.isArray(Sa) ? Sa : []; }
for (var xa = 0; xa < ta.length && !ua; xa++) {
var ya = sa && sa.obter ? sa.obter(ta[xa]) : null; if (!ya || !(ya.A > 0)) continue;
var za = Math.max(k(ya.a, 0), k(ya.b, 0)), Aa = k(ya.t, 0), Ba = ya.A, Ca = Math.sqrt(Math.min(k(ya.Ix, 0), k(ya.Iy, ya.Ix)) / Ba);
var Da = fa / Ca, Ea = Math.min(200, Da <= 80 ? 72 + 0.75 * Da : 32 + 1.25 * Da), Fa = Math.PI * Math.PI * aa / (Ea * Ea), Ga = Math.sqrt(ha / Fa);
var Ha, Ia = 0.45 * Math.sqrt(aa / ha), Ja = za / Aa, Ka = Ba, La = 1;
if (C() === "2008") {
var Ma = Math.sqrt(aa / ha); La = Ja <= 0.45 * Ma ? 1 : Ja <= 0.91 * Ma ? 1.340 - 0.76 * Ja * Math.sqrt(ha / aa) : 0.53 * aa / (ha * Ja * Ja);
La = Math.min(1, La); Ga = Math.sqrt(La * ha / Fa); Ha = Ga <= 1.5 ? Math.pow(0.658, Ga * Ga) : 0.877 / (Ga * Ga); Ka = La * Ba;
} else {
Ha = Ga <= 1.5 ? Math.pow(0.658, Ga * Ga) : 0.877 / (Ga * Ga);
if (Ja > Ia / Math.sqrt(Ha)) { var Na = Math.pow(1.49 * Ia / Ja, 2) * ha, Oa = Math.sqrt(Na / (Ha * ha)), Pa = Math.max(0, Math.min(za, za * (1 - 0.22 * Oa) * Oa)); Ka = Ba - 2 * (za - Pa) * Aa; }
}
var Qa = Ha * Ka * ha / $.a1 / 1000, Ra = aa * Ba * ga * ga / fa;
[[1, 12], [1, 16], [2, 12], [2, 16]].forEach(function (Sa) {
if (ua) return;
var Ta = Sa[0], Ua = Sa[1], Va = N(Ua), Wa = n(j(Ua, "laminada")), Xa = n(g * Ua);
var Ya = (za - (Va + 2)) * Aa, Za = Math.min(Ba * ha / $.a1, Ya * ia / $.a2) / 1000;
var _a = Ta * G(Ua, ja, true);
var $a = Ta * H(Ua, Aa, ia, Ta > 1 ? Math.min(Wa - Va / 2, Xa - Va) : Wa - Va / 2);
var ab = Ta * (la < 4.75 ? I(Ua, la, ma) : H(Ua, la, ma, Infinity));
var bb = v.filter(function (ib) { return ib >= Math.max(6.3, Aa); })[0] || 6.3, cb = n((Ta - 1) * Xa + 2 * Wa + 10), db = Ta * H(Ua, bb, 400, Wa - Va / 2);
var eb = Math.max(L(Math.max(bb, oa)), 3), fb = J(eb, 2 * cb, na, 250);
var gb = [
R("Força na contenção nodal (mesa comprimida)", "AISC 360-16, Apêndice 6.3.2b (Cd = 2, a favor)",
[Q("Prb", "0,02·Mr·Cd/ho", m(pa, 2) + " kN", "Mr = " + m(ba, 1) + " kN·m; ho = " + m(ca, 0) + " mm"), Q("Na mão-francesa", "Prb/cos θ", m(qa, 2) + " kN", "θ = " + m(Math.acos(ga) * 180 / Math.PI, 0) + "°")], Qa, qa),
R("Rigidez da contenção", "AISC 360-16, Apêndice 6.3.2b (φ = 0,75)",
[Q("βbr exigida", "10·Mr·Cd/(φ·Lbr·ho)", m(ra, 0) + " N/mm", "Lbr = " + m(ea / 1000, 2) + " m"), Q("Dada pela mão-francesa", "E·A·cos²θ/L", m(Ra, 0) + " N/mm", "L = " + m(fa, 0) + " mm")], Ra, ra, "N/mm"),
R("Cantoneira " + ta[xa] + " à compressão (ligada por uma aba)", "AISC 360-16, E5 (esbeltez efetiva) e " + D() + (C() === "2008" ? ", 5.3 e Anexo F (χ, Q)" : ", 5.3 (χ, Aef)"),
[Q("Esbeltez", "L/rx = " + m(Da, 1) + " → KL/r = " + (Da <= 80 ? "72 + 0,75·L/rx" : "32 + 1,25·L/rx"), m(Ea, 1)), Q("χ", "λ0 = " + m(Ga, 3), m(Ha, 3)), Q("Nc,Rd", C() === "2008" ? "χ·Q·Ag·fy/γa1" : "χ·Aef·fy/γa1", m(Qa, 1) + " kN", C() === "2008" ? "Q = " + m(La, 3) : "Aef = " + m(Ka, 0) + " mm²")], Qa, qa),
R("Cantoneira à tração (só a aba ligada na seção do furo)", s + ", 5.2", [Q("Nt,Rd", "mín(Ag·fy/γa1; (b − dh)·t·fu/γa2)", m(Za, 1) + " kN")], Za, qa),
R("Esbeltez da cantoneira comprimida", "KL/r ≤ 200", [Q("KL/r", "", m(Ea, 0))], 200, Ea, ""),
R("Parafusos ao cisalhamento (" + Ta + " × M" + Ua + " em cada ponta)", D() + ", 6.3.3.2", [Q("Fv,Rd", Ta + "·" + E() + "·Ab·fub/γa2", m(_a, 1) + " kN")], _a, qa),
R("Pressão de contato na cantoneira (t = " + m(Aa, 2) + " mm)", s + ", 6.3.3.3", [Q("Fc,Rd", Ta + "·1,2·lf·t·fu/γa2 (borda " + Wa + " mm)", m($a, 1) + " kN")], $a, qa),
R("Pressão de contato na alma da terça/travessa (t = " + m(la, 2) + " mm)", la < 4.75 ? t + " — esmagamento αe·d·t·fu/1,55" : s + ", 6.3.3.3", [Q("Fc,Rd", "", m(ab, 2) + " kN")], ab, qa),
R("Chapa de ligação na mesa (" + cb + " × " + m(bb, 1) + " mm): pressão de contato", s + ", 6.3.3.3", [Q("Fc,Rd", "", m(db, 1) + " kN")], db, qa),
R("Solda da chapa de ligação na mesa (filete " + eb + " mm, 2 × " + cb + " mm)", s + ", 6.2.5", [Q("Resistente", "0,60·0,707·a·L·fw/γw2 (ou metal-base)", m(fb, 1) + " kN")], fb, qa)
];
var hb = S(gb);
va = { ok: hb.ok, razao: hb.razao, governante: hb.governante, tipo: "maoFrancesa",
dimensoes: { perfil: ta[xa], massa: k(ya.massa, null), L: Math.round(fa), parafuso: "M" + Ua, n: Ta, classe: ka, chapa: { b: cb, t: bb }, solda: eb },
forcas: { Prb: pa, N: qa, betaExigida: ra, betaDada: Ra, Cd: da },
desenho: { perfil: ta[xa], parafuso: "M" + Ua, parafusos: Ta, chapa: { b: cb / 1000, t: bb / 1000 } },
resumo: "Mão-francesa " + ta[xa].replace(/X/g, " × ").replace(/^L/, "L ").replace(/(\d)\.(\d)/g, "$1,$2") + " (L ≈ " + m(fa / 1000, 2) + " m, 45°), " + Ta + " parafuso" + (Ta > 1 ? "s" : "") + " M" + Ua + " " + ka + " em cada ponta; chapa " + cb + " × " + m(bb, 1) + " mm soldada na mesa (filete " + eb + " mm)",
verificacoes: gb };
if (hb.ok) ua = va;
});
}
if (!ua) { if (va) va.sugestao = "Cantoneira maior, mão-francesa dupla ou travar a mesa com outra contenção (viga de travamento)."; return va; }
return ua;
}
var Z = { opcoes: B, edicao: C, placaBase: T, chapaExtremidade: U, clipTerca: V, contravento: W, maoFrancesa: Y,
parafusoTracao: A, parafusoCisal: G, pressaoContato: H, esmagamento14762: I,
soldaFilete: J, concreto: M, rasgamento: O, furoPadrao: N, _config: i, pernaMinima: L, CHAPAS: v, PARAF: x, CHUMB: y };
a.AcoLigCalc = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
