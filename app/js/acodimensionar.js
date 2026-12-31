/*RA:136c377f10db7dbaabb2490d8a332a27:8d9a182918a295c6521ed5478a8df4bc*/
(function (a) {
"use strict";
function b() { var K = (typeof window !== "undefined" ? window : a).BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (L) { return null; } })() : null); return K && K.dados8800 ? K : null; }
function c(K, L) { if (a[K]) return a[K]; if (typeof require === "function") { try { return require(L); } catch (M) {} } return null; }
function d() { return c("AcoModelo", "./acomodelo.js"); }
function e() { return c("AcoCargas", "./acocargas.js"); }
function f() { return c("AcoAnalise", "./acoanalise.js"); }
function g() { return c("AcoDim8800", "./acodim8800.js"); }
function h() { return c("PerfisAco", "./perfisaco.js"); }
function i() { return c("AcoMateriais", "./acomateriais.js"); }
function j() { return c("AcoVento", "./acovento.js"); }
function k() { return c("AcoIsopletas", "./acoisopletas.js"); }
function l() { return c("AcoLigCalc", "./acoligcalc.js"); }
function m() { return c("AcoSecundarias", "./acosecundarias.js"); }
function n(K, L) { if (K == null || K === "") return L; var M = Number(K); return isFinite(M) ? M : L; }
function o(K) { return Array.isArray(K) ? K : []; }
function p(K, L) { if (K == null || !isFinite(K)) return "—"; L = L == null ? 2 : L; return (Math.round(K * Math.pow(10, L)) / Math.pow(10, L)).toFixed(L).replace(".", ","); }
var q = {
viga: { div: 250, nome: "vigas de cobertura — flecha (combinação rara)", ref: "NBR 8800:2008, Tabela C.1" },
cumeeira: { div: 250, nome: "vigas de cobertura — deslocamento vertical da cumeeira em relação aos beirais (combinação rara; L = vão do pórtico)", ref: "NBR 8800:2008, Tabela C.1" },
pilarTopo: { div: 300, nome: "galpões em geral: deslocamento horizontal do topo dos pilares em relação à base", ref: "NBR 8800:2008, Tabela C.1" },
tapamento: { div: 180, nome: "colunas de tapamento / travessas de fechamento (vento)", ref: "NBR 8800:2008, Tabela C.1" }
};
function r(K) {
var L = h(); if (!L || !K) return [];
var M = L.obter(K); if (!M) return [];
var N = L.listar(M.serie).map(function (O) { return L.obter(O); }).filter(function (O) { return O && O.forma === M.forma && O.massa > 0; });
if (/Gerdau/.test(K) && /^W/.test(M.nome)) N = N.filter(function (O) { return /^W/.test(O.nome); });
return N.sort(function (O, P) { return O.massa - P.massa; }).map(function (O) { return O.nome; });
}
function s(K, L, M) {
var N = [], O = 0, P = K.combinacoes[M];
if (!P || !P.ok) return N;
L.segs.forEach(function (Q) {
var R = P.barras[Q]; if (!R) return;
R.estacoes.forEach(function (S, T) { if (T === 0 && N.length) return; N.push({ x: O + S.x, N: S.N, Vy: S.Vy, Vz: S.Vz, Mz: S.Mz, My: S.My, T: S.T, comb: M, u: S.u, flechaY: S.flechaY }); });
O += R.L;
});
return N;
}
function t(K) {
var L = String(K || "").toLowerCase();
if (!L || /abert/.test(L)) return null;
if (/pr[eé].?moldad/.test(L)) return "pré-moldado";
if (/misto/.test(L)) return "misto";
if (/bloco|alvenaria|cer[aâ]mic|concreto/.test(L)) return "alvenaria";
return "telha";
}
function u(K) {
var L = j(), M = d();
if (!L) return { ok: false, motivo: "Motor de vento (js/acovento.js) não carregado." };
var N = M.galpao(JSON.parse(JSON.stringify(K)));
if (!N || !N.par) return { ok: false, motivo: "Geometria inválida para o cálculo do vento." };
var O = N.par.geometria, P = K.vento || {}, Q = [];
var R = n(O.aguas, 2), S = n(O.inclinacaoPct, 10) / 100, T = n(O.vao, 20), U = n(O.comprimento, 40), V = n(O.peDireito, 6);
var W = {}, X = 0;
["frente", "fundo", "esquerda", "direita"].forEach(function (da) {
var ea = (N.par.fechamentos || {})[da] || {}, fa = t(ea.tipo);
var ga = o(ea.aberturas).map(function (ha) {
var ia = { area: n(ha.area, n(ha.largura, 0) * n(ha.altura, 0)), dominante: !!ha.dominante };
if (ha.s0 != null) ia.s0 = n(ha.s0, 0); if (ha.s1 != null) ia.s1 = n(ha.s1, 0);
return ia;
}).filter(function (ha) { return ha.area > 0; });
if (fa) W[da] = { fechada: true, vedacao: fa, aberturas: ga }; else { W[da] = { fechada: false }; X++; }
});
if (!P.categoria) Q.push("Vento: categoria de rugosidade não informada — adotada a II (terreno aberto, a favor da segurança).");
var Y = { local: { lat: P.lat, lon: P.lon, v0: P.v0, descricao: P.endereco || P.descricao }, s1: P.s1 || { tipo: "plano" },
categoria: P.categoria || "II", grupoS3: n(P.grupoS3, 2), classe: P.classe, estanque: P.estanque, semAberturasDominantes: P.semAberturasDominantes === true,
geometria: { a: U, b: T, h: V, hCumeeira: R === 1 ? V + T * S : V + T / 2 * S, inclinacaoGraus: Math.atan(S) * 180 / Math.PI,
cobertura: R === 1 ? "uma-agua" : "duas-aguas", aberta: X === 4, ladoAlto: R === 1 ? "direita" : O.ladoAlto, nervuras: P.nervuras },
faces: W };
var Z = L.calcular(Y, { isopletas: k(), todasDirecoes: !!P.todasDirecoes });
if (!Z || !Z.ok) return { ok: false, motivo: (Z && Z.erros && Z.erros.length ? Z.erros.join("; ") : "falha no cálculo do vento"), resultado: Z };
var _ = [], $ = {}, aa = {};
Z.casos.forEach(function (da) {
var ea = "W" + da.direcao; aa[ea] = (aa[ea] || 0) + 1;
var fa = ea + String.fromCharCode(96 + aa[ea]);
$[fa] = da; _.push({ id: fa, nome: da.nome, direcao: da.direcao, cpi: da.cpi, origem: da.id, q: da.q });
});
function ba(da, ea, fa) { return da >= ea - 1e-6 && da <= fa + 1e-6; }
var ca = {
casos: _,
pressao: function (da, ea, fa, ga) {
var ha = $[da]; if (!ha || !ha.pressao) return 0;
if (ea === "cobertura") {
var ia = ha.pressao.cobertura || [];
for (var ja = 0; ja < ia.length; ja++) {
var ka = ia[ja];
if (ba(fa, ka.x0, ka.x1) && ba(ga, ka.z0, ka.z1)) return (ka.p0 != null && ka.p1 != null && ka.x1 > ka.x0) ? ka.p0 + (ka.p1 - ka.p0) * (fa - ka.x0) / (ka.x1 - ka.x0) : n(ka.p, 0);
}
return 0;
}
var la = ha.pressao.paredes && ha.pressao.paredes[ea]; if (!la) return 0;
for (var ma = 0; ma < la.length; ma++) if (ba(fa, la[ma].s0, la[ma].s1)) return n(la[ma].p, 0);
return 0;
},
atrito: function (da) { var ea = $[da]; return ea && ea.atrito ? ea.atrito : null; },
qLocal: Z.qLocal,
locais: Z.zonas && Z.zonas.locais && (o(Z.zonas.locais.cobertura).length || Object.keys(Z.zonas.locais.paredes || {}).length) ? Z.zonas.locais : null
};
return { ok: true, adaptado: ca, resultado: Z, avisos: Q.concat(o(Z.avisos).map(function (da) { return "Vento: " + da; })) };
}
function v(K) {
var L = l(), M = i(); if (!L || !K || !K.modelo) return null;
var N = K.modelo, O = K.analise, P = N.par, Q = [];
var R = K.combinacoes.filter(function (xa) { return xa.tipo === "ELU"; });
var S = (M && M.aco(M.PADRAO.chapa)) || { id: "ASTM A36", fy: 250, fu: 400 };
var T = (M && M.aco(M.PADRAO.barra)) || { id: "ASTM A36", fy: 250, fu: 400 };
var U = (M && M.chumbador("ASTM F1554 Gr.36")) || { id: "ASTM F1554 Gr.36", fy: 250, fu: 400 };
var V = (M && M.parafuso("ASTM A325", 20)) || { fub: 825 }, W = (M && M.parafuso("ASTM A307", 12)) || { fub: 415 };
var X = (M && M.eletrodo("E70XX")) || { id: "E70XX", fw: 485 };
var Y = P.fundacao || {}, Z = n(Y.fck, null), _ = Z != null && Z > 0 ? { fck: Z, A2_A1: n(Y.A2_A1, 1) } : { fck: 25, referencia: true, A2_A1: n(Y.A2_A1, 1) };
function $(xa) { var ya = xa.secao.mm; return { d: ya.d, bf: ya.bf, tw: ya.tw, tf: ya.tf, r: n(ya.r, 0) }; }
function aa(xa, ya) {
var za = [];
xa.forEach(function (Ba) {
var Ca = Ba.nos[0];
R.forEach(function (Da) {
var Ea = O.combinacoes[Da.id]; if (!Ea || !Ea.ok || !Ea.reacoes || !Ea.reacoes[Ca]) return;
var Fa = Ea.reacoes[Ca]; za.push({ comb: Da.id, no: Ca, N: -Fa[1], Vx: Fa[0], Vz: Fa[2], M: Fa[5] });
});
});
if (!za.length) return null;
var Aa = L.placaBase({ tipo: ya, pilar: $(xa[0]), aco: S, chumbador: U, concreto: _, eletrodo: X, esforcos: za });
if (o(Aa.pendenciasPlaca).length) {
Aa.naoVerificadoCritico = o(Aa.naoVerificadoCritico).concat(Aa.pendenciasPlaca); Aa.okVerificacoes = Aa.ok; Aa.ok = false;
Aa.aConfirmar = "fck do concreto da fundação (ancoragem do chumbador por aderência)"; Aa.governante = "A CONFIRMAR: ancoragem do chumbador sem o fck da fundação";
}
Aa.membros = xa.map(function (Ba) { return Ba.id; });
return Aa;
}
var ba = N.membros.filter(function (xa) { return xa.papel === "pilar"; }), ca = N.membros.filter(function (xa) { return xa.papel === "tapamento"; });
var da = {};
da.base = aa(ba, P.geometria.base === "engastada" ? "engastada" : "rotulada");
if (ca.length) da.baseTapamento = aa(ca, "rotulada");
var ea = {}; ba.forEach(function (xa) { ea[xa.nos[xa.nos.length - 1]] = xa; });
var fa = [], ga = [], ha = null, ia = null;
N.membros.filter(function (xa) { return xa.papel === "viga"; }).forEach(function (xa) {
var ya = xa.nos[0], za = xa.nos[xa.nos.length - 1], Aa = !!ea[ya], Ba = !!ea[za];
if ((Aa || Ba) && !ha) { ha = ea[Aa ? ya : za]; ia = xa; }
R.forEach(function (Ca) {
var Da = s(O, xa, Ca.id); if (!Da.length) return;
var Ea = Da[0], Fa = Da[Da.length - 1];
[[Ea, Aa], [Fa, Ba]].forEach(function (Ga) { (Ga[1] ? fa : ga).push({ comb: Ca.id, M: Ga[0].Mz, V: Ga[0].Vy, N: Ga[0].N }); });
});
});
var ja = function (xa) { return xa && xa.aco ? xa.aco : { fy: 345 }; };
if (fa.length && ia) da.joelho = L.chapaExtremidade({ tipo: "joelho", viga: $(ia), pilar: $(ha), aco: S, acoViga: ja(ia), acoPilar: ja(ha), parafuso: { id: "ASTM A325", fub: V.fub }, eletrodo: X, esforcos: fa });
if (ga.length && ia && n(P.geometria.aguas, 2) === 2) da.cumeeira = L.chapaExtremidade({ tipo: "cumeeira", viga: $(ia), aco: S, acoViga: ja(ia), parafuso: { id: "ASTM A325", fub: V.fub }, eletrodo: X, esforcos: ga });
var ka = {};
K.casos.forEach(function (xa) { o(xa.cargas).forEach(function (ya) { if (ya.tipo !== "no" || !ya.F) return; var za = ka[ya.no] || (ka[ya.no] = {}), Aa = za[xa.id] || (za[xa.id] = [0, 0, 0]); Aa[0] += ya.F[0]; Aa[1] += ya.F[1]; Aa[2] += ya.F[2]; }); });
var la = N.layout, ma = 0, na = 0, oa = 0;
o(N.linhasTerca).forEach(function (xa) {
var ya = la.aguas === 1 || xa.x < la.vao / 2 - 1e-6, za = Math.sin(la.th), Aa = Math.cos(la.th);
var Ba = ya ? [-za, Aa] : [za, Aa], Ca = ya ? [Aa, za] : [-Aa, za];
o(xa.nos).forEach(function (Da) {
if (!Da || !ka[Da]) return;
R.forEach(function (Ea) {
var Fa = [0, 0]; Object.keys(Ea.fatores).forEach(function (Ia) { var Ja = ka[Da][Ia]; if (Ja) { Fa[0] += Ea.fatores[Ia] * Ja[0]; Fa[1] += Ea.fatores[Ia] * Ja[1]; } });
var Ga = -(Fa[0] * Ba[0] + Fa[1] * Ba[1]), Ha = Math.abs(Fa[0] * Ca[0] + Fa[1] * Ca[1]);
if (Ga > ma) ma = Ga; if (-Ga > na) na = -Ga; if (Ha > oa) oa = Ha;
});
});
});
var pa = K.tercas && K.tercas.secao ? K.tercas.secao : null;
if (!pa) Q.push("Clip de terça calculado com alma de 2,0 mm (a terça ainda não dimensionada) — a favor da segurança na pressão de contato.");
if (ma > 0 || na > 0) da.clip = L.clipTerca({ terca: { t: pa ? n(pa.t, 2) : 2.0, fu: pa ? n(pa.fu, 410) : 410 }, reacao: { normal: ma, cima: na, paralela: oa },
parafuso: { id: "ASTM A307", fub: W.fub }, aco: S, viga: { tf: ia ? ia.secao.mm.tf : 8 }, eletrodo: X });
if (K.contravento && K.contravento.N > 0) {
if (P.contraventamento === "X-cantoneira") Q.push("Contraventamento em cantoneira: ligação parafusada na chapa gusset — dimensionar no detalhe (BimMetalLig.contraventamento).");
else {
var qa = {}; (N.modelo.nos || []).forEach(function (xa) { qa[xa.id] = xa; });
var ra = 90;
(N.modelo.barras || []).forEach(function (xa) {
if (xa.papel !== "contravento" || !qa[xa.i] || !qa[xa.j]) return;
var ya = qa[xa.j].x - qa[xa.i].x, za = qa[xa.j].y - qa[xa.i].y, Aa = qa[xa.j].z - qa[xa.i].z, Ba = Math.sqrt(ya * ya + za * za + Aa * Aa); if (!(Ba > 0)) return;
var Ca = Math.acos(Math.min(1, Math.abs(Aa) / Ba)) * 180 / Math.PI; Ca = Math.min(Ca, 90 - Ca);
if (Ca > 5) ra = Math.min(ra, Ca);
});
da.contravento = L.contravento({ d: n(P.contraventoDiametro, n(N.par.contraventoDiametro, 12.5)), N: K.contravento.N, alfa: ra < 90 ? ra : 0, barra: T, chapa: S, eletrodo: X });
}
}
var sa = function (xa, ya) { xa = n(xa, ya); return xa > 0 && xa < 2 ? xa * 1000 : xa; };
var ta = K.tercas && K.tercas.secao ? K.tercas.secao : null, ua = K.travessas && K.travessas.lateral && K.travessas.lateral.secao ? K.travessas.lateral.secao : null;
["viga", "pilar"].forEach(function (xa) {
var ya = null;
N.membros.filter(function (Ba) { return Ba.papel === xa && o(Ba.maosFrancesas).length; }).forEach(function (Ba) {
var Ca = Ba.secao.mm, Da = o(Ba.maosFrancesas).map(Number).sort(function (Ka, La) { return Ka - La; }), Ea = 0;
R.forEach(function (Ka) { s(O, Ba, Ka.id).forEach(function (La) { Da.forEach(function (Ma) { if (Math.abs(La.x - Ma) <= Math.max(0.6, Ba.L / 20)) Ea = Math.max(Ea, Math.abs(La.Mz)); }); }); });
var Fa = [0].concat(Da, [Ba.L]), Ga = Infinity;
for (var Ha = 1; Ha < Fa.length; Ha++) if (Fa[Ha] - Fa[Ha - 1] > 1e-6) Ga = Math.min(Ga, Fa[Ha] - Fa[Ha - 1]);
var Ia = xa === "viga" ? Ca.d + 0.3 * sa(ta && ta.bw, 200) : Ca.d + sa(ua && ua.bw, 150) / 2;
var Ja = { m: Ba, Mr: Ea, ho: Ca.d - Ca.tf, Lbr: isFinite(Ga) ? Ga : Ba.L, L: Ia * Math.SQRT2, tf: Ca.tf };
if (!ya || Ja.Mr / Ja.ho > ya.Mr / ya.ho || (Ja.Mr / Ja.ho === ya.Mr / ya.ho && Ja.Lbr < ya.Lbr)) ya = Ja;
});
if (!ya || !(ya.Mr > 0)) return;
var za = xa === "viga" ? ta : ua;
var Aa = L.maoFrancesa({ Mr: ya.Mr, ho: ya.ho, Lbr: ya.Lbr, L: ya.L, cos: Math.SQRT1_2, aco: S, parafuso: { id: "ISO 898-1 classe 8.8", fub: 800 },
apoio: { t: za ? n(za.t, 2) : 2.0, fu: za ? n(za.fu, 410) : 410 }, eletrodo: X, mesa: { tf: ya.tf } });
if (!Aa) return;
Aa.membro = ya.m.id; Aa.membros = N.membros.filter(function (Ba) { return Ba.papel === xa && o(Ba.maosFrancesas).length; }).map(function (Ba) { return Ba.id; });
if (!za) Q.push("Mão-francesa das " + (xa === "viga" ? "vigas" : "colunas") + ": alma de apoio de 2,0 mm (a " + (xa === "viga" ? "terça" : "travessa") + " ainda não dimensionada) — a favor da segurança.");
da[xa === "viga" ? "maoFrancesaViga" : "maoFrancesaPilar"] = Aa;
});
var va = { base: "Placa de base dos pilares", baseTapamento: "Placa de base das colunas de tapamento", joelho: "Joelho (viga × pilar)", cumeeira: "Cumeeira (viga × viga)", clip: "Clip de terça", contravento: "Contraventamento (barra redonda)",
maoFrancesaViga: "Mão-francesa das vigas (contenção da mesa de baixo)", maoFrancesaPilar: "Mão-francesa dos pilares (contenção da mesa de dentro)" };
var wa = Object.keys(va).filter(function (xa) { return da[xa]; }).map(function (xa) { return { id: xa, nome: va[xa], resumo: da[xa].resumo, razao: da[xa].razao, ok: da[xa].ok, governante: da[xa].governante, decisao: da[xa].decisao || null, sugestao: da[xa].sugestao || null }; });
da.lista = wa; da.aprovado = wa.every(function (xa) { return xa.ok; }); da.falhas = wa.filter(function (xa) { return !xa.ok; }).length; da.avisos = Q;
return da;
}
function w(K, L) {
L = L || {};
var M = Date.now(), N = [];
var O = d(), P = e(), Q = f(), R = g();
if (!O || !P || !Q || !R) return { ok: false, motivo: "Motores do cálculo não carregados." };
var S = null, T = K && K.ventoAdaptado && typeof K.ventoAdaptado.pressao === "function" ? K.ventoAdaptado : null;
if (!T && K && K.vento) {
S = u(K);
if (!S.ok) return { ok: false, motivo: "Vento: " + S.motivo, problemas: [{ tipo: "vento", texto: S.motivo, solucoes: [] }], vento: S.resultado || null };
T = S.adaptado;
}
var U = null, V = m();
if (V && !L.semSecundarias) {
var W = O.galpao(JSON.parse(JSON.stringify(K || {})));
if (W && W.ok) {
var X = (K && K.cargas) || {}, Y = P.sobrecargaCobertura(n(W.par.geometria.inclinacaoPct, 10), { empocamentoVerificado: W.par.cobertura.empocamentoVerificado });
U = V.dimensionar({ G: W, cargas: { telhaPeso: n(X.telhaPeso, 0.05), permanenteExtra: n(X.permanenteExtra, n(W.par.cobertura.permanenteExtra, 0.10)), fechamentoPeso: X.fechamentoPeso },
sobrecarga: n(X.sobrecarga, Y.ok ? Y.q : 0.25), vento: T });
}
}
var Z = JSON.parse(JSON.stringify((K && K.perfis) || {}));
var _ = (!Z.pilar || Z.pilar === "auto" || !Z.viga || Z.viga === "auto") ? y(K) : {};
if (!Z.pilar || Z.pilar === "auto") Z.pilar = _.pilar;
if (!Z.viga || Z.viga === "auto") Z.viga = _.viga;
var $ = 0;
var aa = [], ba = 0, ca = n(L.maxIteracoes, 8), da = null, ea = null, fa = {}, ga = [];
while (ba < ca) {
ba++;
var ha = JSON.parse(JSON.stringify(K || {})); ha.perfis = Z;
if (U && U.tercas && U.tercas.ok) { ha.cargas = ha.cargas || {}; ha.cargas.tercaMassa = U.tercas.massa; }
if (U && U.travessas && U.travessas.lateral && U.travessas.lateral.ok) { ha.cargas = ha.cargas || {}; ha.cargas.travessaMassa = U.travessas.lateral.massa; }
var ia = G(ha, L, T);
aa.push({ iteracao: ba, perfis: JSON.parse(JSON.stringify(Z)), ok: ia.ok, falhas: ia.falhas, peso: ia.peso });
da = ia;
if (!L.semOtimizar && $ < 3 && (ia.instavel2a || (!ia.ok && /instável|mecanismo/.test(String(ia.motivo || "")) && /flambagem global/.test(String(ia.motivo || ""))))) {
var ja = Z.pilar + " / " + Z.viga;
if (z(Z, ia)) { $++; N.push("Iteração " + ba + ": a 2ª ordem instabilizou com " + ja + " — inércia dobrada: " + Z.pilar + " / " + Z.viga); continue; }
}
if (!ia.ok || L.semOtimizar) break;
var ka = C(ia), la = aa.length > 1 ? aa[aa.length - 2] : null;
aa[aa.length - 1].razoes = ka;
var ma = false;
if (la && la.razoes) ["pilar", "viga", "tapamento"].forEach(function (za) {
var Aa = la.perfis[za], Ba = Z[za];
if (Aa && Ba && Aa !== Ba && D(ka[za]) && !D(la.razoes[za]) && x(Ba) < x(Aa)) { (fa[za] = fa[za] || {})[Ba] = true; Z[za] = Aa; ma = true; N.push("Iteração " + ba + ": " + za + " " + Ba + " não passou — volta a " + Aa); }
});
if (ia.falhas === 0 && (!ea || ia.peso < ea.peso)) ea = ia;
if (ma) continue;
var na = 0; o(ia.servico).forEach(function (za) { if (za.tipo === "pilarTopo") na = Math.max(na, za.razao); });
var oa = B(Z.pilar || (ia.modelo.grupos.pilar && ia.modelo.grupos.pilar.perfil)), pa = B(Z.viga || (ia.modelo.grupos.viga && ia.modelo.grupos.viga.perfil));
if (oa && pa && na > 0) ga.push({ Ic: oa.Ix, Ib: pa.Ix, d: na });
var qa = false, ra = F(Z, ia, ka, fa, ga, { bfMinPilar: L.bfMinPilar });
Object.keys(ra).forEach(function (za) {
var Aa = ra[za]; if (L.reduzir === false && x(Aa.para) < x(Aa.de)) return;
Z[za] = Aa.para; qa = true; N.push("Iteração " + ba + ": " + za + " " + Aa.de + " → " + Aa.para + " (" + Aa.motivo + ")");
});
if (ia.contravento && ia.contravento.trocar) { Z.contraventoDiametro = ia.contravento.trocar; qa = true; N.push("Iteração " + ba + ": contraventamento → Ø " + p(ia.contravento.trocar, 1) + " mm"); }
if (!qa) break;
if (ia.falhas === 0 && aa.length > 1 && aa[aa.length - 2].falhas === 0 && ia.peso > aa[aa.length - 2].peso) break;
}
if (ea && da && da.ok && (da.falhas > 0 || ea.peso < da.peso) && ea !== da) { N.push("Fica a rodada mais leve que passou (" + p(ea.peso, 0) + " kg)."); da = ea; }
da.otimizacao = { iteracoes: ba, log: N, historico: aa.map(function (za) { return { iteracao: za.iteracao, perfis: za.perfis, ok: za.ok, falhas: za.falhas, peso: za.peso }; }) };
if (da.analise && da.analise.combinacoes) Object.keys(da.analise.combinacoes).forEach(function (za) {
var Aa = da.analise.combinacoes[za]; if (!Aa) return;
delete Aa.desloc1;
Object.keys(Aa.barras || {}).forEach(function (Ba) { o(Aa.barras[Ba].estacoes).forEach(function (Ca) { delete Ca.ul; }); });
});
if (da.ok) {
if (S) { da.vento = S.resultado; da.ventoCasos = T.casos; S.avisos.forEach(function (za) { da.avisos.push(za); }); }
else if (!T) da.avisos.push("Calculado SEM vento: informe o endereço (ou o V0) para a NBR 6123.");
if (da.grupos && da.grupos.pilar && da.grupos.pilar.governaELS && (da.modelo.par.geometria.base || "rotulada") !== "engastada")
da.avisos.push("O deslocamento do topo dos pilares (H/300) governa os pórticos com base rotulada (" + p(da.taxa, 1) + " kg/m²): a base engastada costuma aliviar bastante o aço — compare antes de fechar (a fundação passa a receber momento).");
if (U) {
da.tercas = U.tercas; da.travessas = U.travessas; da.pesoSecundarias = U.pesoTotal; da.pesoTotal = da.peso + U.pesoTotal;
U.decisoes.forEach(function (za) { da.decisoes.push(za); }); U.avisos.forEach(function (za) { da.avisos.push(za); });
if (!U.ok) { da.aprovado = false; da.falhas += 1; }
}
var sa = v(da);
if (sa && sa.joelho && !sa.joelho.ok && sa.joelho.bfMinPilar && !L._bfRefeito) {
var ta = sa.joelho.bfMinPilar, ua = B(da.grupos.pilar.perfil);
var va = r(da.grupos.pilar.perfil).map(B).filter(function (za) { return za && za.bf >= ta && (!ua || za.Ix >= ua.Ix); }).sort(function (za, Aa) { return za.massa - Aa.massa; })[0];
if (va) {
var wa = JSON.parse(JSON.stringify(K)); if (K.ventoAdaptado) wa.ventoAdaptado = K.ventoAdaptado;
wa.perfis = wa.perfis || {}; wa.perfis.pilar = va.nome; wa.perfis.viga = da.grupos.viga.perfil; if (da.grupos.tapamento) wa.perfis.tapamento = da.grupos.tapamento.perfil;
var xa = {}; Object.keys(L).forEach(function (za) { xa[za] = L[za]; }); xa._bfRefeito = true; xa.bfMinPilar = ta;
var ya = w(wa, xa);
if (ya && ya.ok) {
ya.otimizacao.log.unshift("Os parafusos do joelho não cabiam na mesa do pilar " + da.grupos.pilar.perfil + " (" + p(ua ? ua.bf : 0, 0) + " mm): refeito com mesa de pelo menos " + ta + " mm — " + va.nome + ".");
ya.decisoes.push({ tema: "Pilar × ligação", decisao: "pilar com mesa ≥ " + ta + " mm (" + ya.grupos.pilar.perfil + ")", motivo: "os parafusos do joelho precisam da distância mínima à borda da mesa (NBR 8800, Tabela 14)" });
return ya;
}
}
}
if (sa) {
da.ligacoes = sa;
sa.avisos.forEach(function (za) { da.avisos.push(za); });
if (!sa.aprovado) { da.aprovado = false; da.falhas += sa.falhas; }
}
}
da.tempoMs = Date.now() - M;
return da;
}
function x(K) { var L = h(), M = L && L.obter(K); return M ? M.massa : 1; }
function y(K) {
var L = h(), M = d(); if (!L || !M || !M.PADRAO) return {};
var N = M.PADRAO.perfis || {}, O = (K && K.geometria) || {}, P = M.PADRAO.geometria || {};
var Q = n(O.vao, n(P.vao, 20)), R = n(O.peDireito, n(P.peDireito, 6)), S = O.base === "engastada";
function T(U, V) {
var W = r(U).map(function (X) { return L.obter(X); }).filter(function (X) { return X && X.d >= 0.95 * V; });
W.sort(function (X, Y) { return X.massa - Y.massa; });
return W.length ? W[0].nome : U;
}
return { viga: T(N.viga || "W 310 x 32,7 Gerdau", Q * 1000 / (S ? 60 : 50)), pilar: T(N.pilar || "W 310 x 38,7 Gerdau", Math.max(Q * 1000 / (S ? 60 : 50), R * 1000 / (S ? 25 : 20))) };
}
function z(K, L) {
var M = false;
["pilar", "viga"].forEach(function (N) {
var O = K[N] || (L && L.modelo && L.modelo.grupos[N] && L.modelo.grupos[N].perfil); if (!O) return;
var P = B(O); if (!P) return;
var Q = r(O).map(B).filter(function (R) { return R && R.Ix >= 2 * P.Ix; }).sort(function (R, S) { return R.massa - S.massa; })[0];
if (Q) { K[N] = Q.nome; M = true; }
});
return M;
}
function A(K, L, M, N, O) {
if (!O) return M * M * (N / L + 2 * M / K);
var P = K / M, Q = L / N; return M * M * (2 * P + 3 * Q) / (P * (P + 6 * Q));
}
function B(K) { var L = h(), M = L && L.obter(K); return M && M.Ix > 0 && M.Wx > 0 ? { nome: K, massa: M.massa, Ix: M.Ix, Wx: M.Wx, bf: n(M.bf, 0) } : null; }
function C(K) {
var L = {}, M = {};
K.modelo.membros.forEach(function (P) { M[P.id] = P.grupo; });
function N(P) { return L[P] || (L[P] = { res: 0, els: {} }); }
var O = {}; K.modelo.membros.forEach(function (P) { if (P.razaoComMF != null) O[P.id] = P.razaoComMF; });
Object.keys(K.membros || {}).forEach(function (P) {
var Q = M[P], R = K.membros[P]; if (!Q || !R) return;
N(Q).res = Math.max(N(Q).res, R.razao);
N(Q).resMF = Math.max(N(Q).resMF || 0, O[P] != null ? Math.min(R.razao, O[P]) : R.razao);
});
o(K.servico).forEach(function (P) { var Q = M[P.membro]; if (Q) N(Q).els[P.tipo] = Math.max(N(Q).els[P.tipo] || 0, P.razao); });
if (K.grupos && K.grupos.contravento) N("contravento").res = K.grupos.contravento.razao;
return L;
}
function D(K) { if (!K) return false; if (K.res > 1) return true; for (var L in K.els) if (K.els[L] > 1) return true; return false; }
function E(K, L, M, N) {
var O = K.filter(function (_) { return _.d > 0 && _.Ic > 0 && _.Ib > 0; });
if (!O.length) return null;
var P = {}; O = O.filter(function (_) { var $ = _.Ic + ":" + _.Ib; if (P[$]) return false; P[$] = 1; return true; });
if (O.length >= 2 && false) {
var Q = 0, R = 0, S = 0, T = 0, U = 0;
O.forEach(function (_) { var $ = 1 / _.Ic, aa = 1 / _.Ib; Q += $ * $; R += $ * aa; S += aa * aa; T += $ * _.d; U += aa * _.d; });
var V = Q * S - R * R;
if (Math.abs(V) > 1e-12 * Q * S) {
var W = (T * S - U * R) / V, X = (Q * U - R * T) / V;
if (W >= 0 && X >= 0) return function (_, $) { return W / _ + X / $; };
}
}
var Y = O[O.length - 1], Z = A(Y.Ic, Y.Ib, L, M, N);
return function (_, $) { return Y.d * A(_, $, L, M, N) / Z; };
}
function F(K, L, M, N, O, P) {
P = P || {};
var Q = L.modelo, R = Q.layout, S = Q.par.geometria.base === "engastada", T = {};
function U(na) { return K[na] || (Q.grupos[na] && Q.grupos[na].perfil); }
function V(na) { return r(U(na)).map(B).filter(function (oa) { return oa && !(N[na] && N[na][oa.nome]) && !(na === "pilar" && P.bfMinPilar && oa.bf < P.bfMinPilar); }); }
var W = Q.par.maoFrancesa !== "nunca";
function X(na) { return W && na.resMF != null ? Math.min(na.res, na.resMF) : na.res; }
function Y(na, oa) { var pa = M[na]; if (!pa) return 0; var qa = X(pa); return qa > 1 ? oa.Wx * qa / 0.95 : Math.min(oa.Wx, oa.Wx * qa / 0.85); }
function Z(na, oa, pa) { var qa = M[na], ra = qa && qa.els[oa]; if (!ra) return 0; return ra > 1 ? pa.Ix * ra / 0.95 : Math.min(pa.Ix, pa.Ix * ra / 0.9); }
var _ = B(U("pilar")), $ = B(U("viga"));
if (_ && $ && M.pilar && M.viga) {
var aa = R.H, ba = R.vao, ca = Math.max(M.pilar.els.pilarTopo || 0, M.viga.els.pilarTopo || 0);
var da = ca > 0 ? E(O || [], aa, ba, S) : null;
var ea = ca > 1 ? 0.95 : Math.max(0.9, da ? da(_.Ix, $.Ix) * 1.0001 : 0);
var fa = V("pilar").filter(function (na) { return na.Wx >= Y("pilar", _); });
var ga = V("viga").filter(function (na) { return na.Wx >= Y("viga", $) && na.Ix >= Math.max(Z("viga", "viga", $), Z("viga", "cumeeira", $)); });
var ha = null;
fa.forEach(function (na) { ga.forEach(function (oa) {
if (ca > 1 && (na.Ix < _.Ix || oa.Ix < $.Ix)) return;
if (da && da(na.Ix, oa.Ix) > ea * (1 + 1e-9)) return;
var pa = 2 * aa * na.massa + ba * oa.massa; if (!ha || pa < ha.w - 1e-9) ha = { p: na, v: oa, w: pa };
}); });
if (!ha) {
var ia = function (na, oa) { return na.length ? na.reduce(function (pa, qa) { return qa.Ix > pa.Ix ? qa : pa; }) : oa; };
ha = { p: ia(V("pilar"), _), v: ia(V("viga"), $) };
}
["pilar", "viga"].forEach(function (na) {
var oa = na === "pilar" ? ha.p : ha.v, pa = na === "pilar" ? _ : $;
if (oa.nome === pa.nome && M[na].res > 1) { var qa = V(na).filter(function (ra) { return ra.Wx > pa.Wx * 1.02; }).sort(function (ra, sa) { return ra.massa - sa.massa; })[0]; if (qa) oa = qa; }
if (oa.nome !== pa.nome) T[na] = { de: pa.nome, para: oa.nome, motivo: M[na].res > 1 ? "resistência " + p(M[na].res, 2) : (ca > 1 ? "deslocamento do topo " + p(ca, 2) : (M[na].els.viga > 1 ? "flecha " + p(M[na].els.viga, 2) : (oa.massa < pa.massa ? "folga — mais leve" : "par pilar + viga mais leve no total"))) };
});
}
var ja = B(U("tapamento"));
if (ja && M.tapamento) {
var ka = V("tapamento").filter(function (na) { return na.Wx >= Y("tapamento", ja) && na.Ix >= Z("tapamento", "tapamento", ja); }).sort(function (na, oa) { return na.massa - oa.massa; });
var la = ka[0] || ja;
if (la.nome === ja.nome && M.tapamento.res > 1) { var ma = V("tapamento").filter(function (na) { return na.Wx > ja.Wx * 1.02; }).sort(function (na, oa) { return na.massa - oa.massa; })[0]; if (ma) la = ma; }
if (la.nome !== ja.nome) T.tapamento = { de: ja.nome, para: la.nome, motivo: M.tapamento.res > 1 ? "resistência " + p(M.tapamento.res, 2) : "folga — mais leve" };
}
return T;
}
function G(K, L, M) {
var N = d(), O = e(), P = f(), Q = g();
var R = JSON.parse(JSON.stringify(K)); if (K.perfis && K.perfis.contraventoDiametro) R.contraventoDiametro = K.perfis.contraventoDiametro;
var S = N.galpao(R);
if (!S.ok && S.problemas && S.problemas.length) {
if (L.aplicarSugestao && S.problemas[0].solucoes && S.problemas[0].solucoes.length) {
R.contraventamento = S.problemas[0].solucoes[0].id; S = N.galpao(R);
S.decisoes.push({ tema: "Estabilidade", decisao: "aplicada a solução sugerida: " + S.par.contraventamento, motivo: "o usuário pediu para calcular com a sugestão" });
} else return { ok: false, problemas: S.problemas, motivo: S.problemas[0].texto, decisoes: S.decisoes };
}
if (!S.ok) return { ok: false, motivo: S.motivo || "Modelo inválido." };
var T = K.cargas || {};
var U = O.sobrecargaCobertura(n(S.par.geometria.inclinacaoPct, 10), { empocamentoVerificado: S.par.cobertura.empocamentoVerificado });
if (!U.ok) return { ok: false, motivo: U.motivo };
T.sobrecarga = n(T.sobrecarga, U.q);
var V = N.cargas(S, T, M || null);
var W = O.combinacoes(V, { segundaOrdem: true, nocional: true });
var X = W.filter(function (Oa) { return Oa.tipo === "ELU"; }), Y = W.filter(function (Oa) { return Oa.tipo !== "ELU"; });
var Z = P.analisar(S.modelo, { combinacoes: X.concat(Y.map(function (Oa) { return { id: Oa.id, fatores: Oa.fatores }; })).concat(V.map(function (Oa) { var Pa = {}; Pa[Oa.id] = 1; return { id: "caso_" + Oa.id, fatores: Pa }; })), estacoes: 7 });
var _ = null;
if (!Z.ok && /flambagem global/.test(String(Z.motivo || ""))) {
var $ = P.analisar(S.modelo, { combinacoes: X.map(function (Oa) { return { id: Oa.id, fatores: Oa.fatores, nocional: Oa.nocional, segundaOrdem: false }; }).concat(Y.map(function (Oa) { return { id: Oa.id, fatores: Oa.fatores }; })).concat(V.map(function (Oa) { var Pa = {}; Pa[Oa.id] = 1; return { id: "caso_" + Oa.id, fatores: Pa }; })), estacoes: 7 });
if ($.ok) { _ = Z.motivo; Z = $; }
}
if (!Z.ok) {
return { ok: false, motivo: "Análise: " + Z.motivo, problemas: [{ tipo: "analise", texto: Z.motivo, solucoes: [] }], decisoes: S.decisoes };
}
var aa = S.membros.filter(function (Oa) { return Oa.papel === "pilar"; }).map(function (Oa) { return Oa.nos[Oa.nos.length - 1]; });
var ba = 1, ca = S.layout.H / 5000;
X.forEach(function (Oa) {
var Pa = Z.combinacoes[Oa.id]; if (!Pa || !Pa.ok || !Pa.desloc1) return;
[0, 2].forEach(function (Qa) {
var Ra = 0, Sa = 0;
aa.forEach(function (Ta) { var Ua = Pa.desloc1[Ta], Va = Pa.desloc[Ta]; if (!Ua || !Va) return; Ra = Math.max(Ra, Math.abs(Ua[Qa])); Sa = Math.max(Sa, Math.abs(Va[Qa])); });
if (Ra > ca) ba = Math.max(ba, Sa / Ra);
});
});
var da = b(), ea = da ? da.dados8800() : { ano: "2008", deslocPequena: 1.10, deslocMedia: 1.40, itemDesloc: "4.9.4 (pequena ≤ 1,1; média ≤ 1,4)" };
var fa = ba <= ea.deslocPequena ? "pequena" : ba <= ea.deslocMedia ? "média" : "grande";
S.decisoes.push({ tema: "Análise estrutural", decisao: "2ª ordem (P-Δ e P-δ) com forças nocionais de 0,3 % das cargas gravitacionais; deslocabilidade " + fa + " (Δ2/Δ1 máx. = " + p(ba, 3) + ")", motivo: "NBR 8800:" + ea.ano + ", " + ea.itemDesloc + (fa !== "pequena" ? " — rigidez reduzida a 80 % (imperfeição de material)" : "") });
if (fa !== "pequena") {
var ga = X.map(function (Oa) { return { id: Oa.id, fatores: Oa.fatores, segundaOrdem: true, nocional: Oa.nocional, reducaoRigidez: 0.8 }; });
var ha = P.analisar(S.modelo, { combinacoes: ga, estacoes: 7 });
if (ha.ok) Object.keys(ha.combinacoes).forEach(function (Oa) { Z.combinacoes[Oa] = ha.combinacoes[Oa]; });
}
var ia = [].concat(Z.avisos || []);
if (fa === "grande") ia.push("Estrutura de GRANDE deslocabilidade (Δ2/Δ1 = " + p(ba, 2) + " > 1,55): a NBR 8800 pede análise rigorosa; aumente a rigidez (pilares/vigas maiores ou bases engastadas).");
var ja = S.par.maoFrancesa;
function ka(Oa, Pa) {
var Qa = []; X.forEach(function (Sa) { Qa = Qa.concat(s(Z, Oa, Sa.id)); });
var Ra = { mais: Oa.travamentos.mais.slice(), menos: Oa.travamentos.menos.slice() };
if (Pa) { if (Oa.papel === "viga") Ra.menos = Pa; else Ra.mais = Pa; }
return Q.verificarBarra({ secao: Oa.secao.mm, aco: Oa.aco, estacoes: Qa, L: Oa.L, flambagem: Oa.flambagem, travamentos: Ra, papel: Oa.papel });
}
S.membros.forEach(function (Oa) {
if ((Oa.papel !== "viga" && Oa.papel !== "pilar") || ja === "nunca") return;
var Pa = Oa.papel === "viga" ? Oa.travamentos.mais.slice() : Oa.travamentos.menos.slice();
if (!Pa.length) return;
var Qa = {};
X.forEach(function (Wa) {
s(Z, Oa, Wa.id).forEach(function (Xa) { var Ya = Oa.papel === "viga" ? Xa.Mz < -1e-6 : Xa.Mz > 1e-6; if (Ya) Pa.forEach(function (Za, _a) { if (Math.abs(Xa.x - Za) <= Math.max(0.6, Oa.L / 20)) Qa[_a] = true; }); });
});
var Ra = Pa.filter(function (Wa, Xa) { return Qa[Xa]; });
if (!Ra.length) return;
Oa.razaoComMF = ka(Oa, Ra).razao;
var Sa = ja === "sempre" ? [Ra] : [[], Ra.filter(function (Wa, Xa) { return Xa % 3 === 0; }), Ra.filter(function (Wa, Xa) { return Xa % 2 === 0; }), Ra];
var Ta = Ra;
for (var Ua = 0; Ua < Sa.length; Ua++) { var Va = ka(Oa, Sa[Ua]); if (Va.razao <= 1.0) { Ta = Sa[Ua]; break; } }
if (Ta.length) { if (Oa.papel === "viga") Oa.travamentos.menos = Ta; else Oa.travamentos.mais = Ta; Oa.maosFrancesas = Ta; }
});
var la = S.membros.reduce(function (Oa, Pa) { return Oa + o(Pa.maosFrancesas).length; }, 0);
if (la) S.decisoes.push({ tema: "Mãos-francesas", decisao: la + " mãos-francesas no total — o menor arranjo (nenhuma, a cada 3, a cada 2 ou todas as terças/travessas da região) que faz a barra passar", motivo: "travar a mesa comprimida pelo momento negativo (junto aos joelhos, e na sucção do vento) contra a flambagem lateral com torção" });
else if (ja !== "nunca") S.decisoes.push({ tema: "Mãos-francesas", decisao: "dispensadas", motivo: "as barras passam com a mesa comprimida destravada entre as ligações" });
var ma = {}, na = {}, oa = 0;
S.decisoes.push({ tema: "Esbeltez", decisao: "L/r ≤ 200 nas barras comprimidas e ≤ 300 nas tracionadas como EXIGÊNCIA (reprova a barra e limita o perfil mais leve); o contraventamento em barra redonda é isento",
motivo: "NBR 8800:2008, 5.3.4.1 (compressão; na 2024, 5.3.7, recomendação) e 5.2.8.1 (tração; recomendação, exceto barra redonda pré-tensionada) — o OrçaPRO adota os dois como exigência (premissa: barras redondas montadas com pré-tensão — esticador)" });
S.membros.forEach(function (Oa) {
var Pa = []; X.forEach(function (Ta) { Pa = Pa.concat(s(Z, Oa, Ta.id)); });
var Qa = Q.verificarBarra({ secao: Oa.secao.mm, aco: Oa.aco, estacoes: Pa, L: Oa.L, flambagem: Oa.flambagem, travamentos: Oa.travamentos, papel: Oa.papel });
var Ra = a.AcoDimLivre || (typeof require === "function" ? (function () { try { return require("./acodimlivre.js"); } catch (Ta) { return null; } })() : null);
if (Ra && Ra.aplicarEsbeltez) Qa = Ra.aplicarEsbeltez(Qa, Oa, Pa);
ma[Oa.id] = Qa;
o(Qa.avisos).forEach(function (Ta) { var Ua = Oa.id + " (" + Oa.secao.nome + "): " + Ta; if (ia.indexOf(Ua) < 0) ia.push(Ua); });
var Sa = na[Oa.grupo] || (na[Oa.grupo] = { razao: 0, membro: null, perfil: Oa.secao.nome });
if (Qa.razao > Sa.razao) { Sa.razao = Qa.razao; Sa.membro = Oa.id; }
if (!Qa.ok) oa++;
});
var pa = S.modelo.barras.filter(function (Oa) { return Oa.papel === "contravento"; }), qa = 0, ra = null;
X.forEach(function (Oa) { var Pa = Z.combinacoes[Oa.id]; if (!Pa || !Pa.ok) return; pa.forEach(function (Qa) { var Ra = Pa.barras[Qa.id]; if (Ra && !Ra.inativa) { var Sa = Ra.estacoes[0].N; if (Sa > qa) { qa = Sa; ra = Qa.id; } } }); });
var sa = null;
if (pa.length) {
var ta = S.secoes.contravento, ua = Q.verificarBarra({ secao: ta.mm, aco: S.grupos.contravento.aco, estacoes: [{ x: 0, N: qa, Mz: 0, My: 0, Vy: 0, Vz: 0, comb: "env" }], L: 1, papel: "tirante" });
sa = { barra: ra, N: qa, verificacao: ua, perfil: ta.nome };
na.contravento = { razao: ua.razao, membro: ra, perfil: ta.nome };
if (ua.razao > 1 || ua.razao < 0.4) {
var va = [9.5, 12.5, 16, 19, 22, 25, 32], wa = ta.mm.A, xa = null;
for (var ya = 0; ya < va.length; ya++) { var za = Math.PI * va[ya] * va[ya] / 4; if (ua.razao * wa / za <= 0.9) { xa = va[ya]; break; } }
if (xa && Math.abs(xa - n(S.par.contraventoDiametro, 12.5)) > 0.1) sa.trocar = xa;
}
if (ua.razao > 1) oa++;
}
var Aa = [], Ba = Y.filter(function (Oa) { return Oa.tipo === "ELS-rara"; });
S.membros.forEach(function (Oa) {
if (Oa.papel === "pilar") {
var Pa = Oa.nos[Oa.nos.length - 1], Qa = Oa.nos[0], Ra = 0, Sa = null;
Ba.forEach(function (db) { var eb = Z.combinacoes[db.id]; if (!eb || !eb.ok) return; var fb = eb.desloc[Pa], gb = eb.desloc[Qa] || [0, 0, 0]; if (!fb) return; var hb = Math.sqrt(Math.pow(fb[0] - gb[0], 2) + Math.pow(fb[2] - gb[2], 2)); if (hb > Ra) { Ra = hb; Sa = db.id; } });
var Ta = Oa.L / q.pilarTopo.div;
Aa.push({ membro: Oa.id, tipo: "pilarTopo", valor: Ra, limite: Ta, razao: Ra / Ta, comb: Sa, texto: q.pilarTopo.nome + ": H/" + q.pilarTopo.div, ref: q.pilarTopo.ref });
} else if (Oa.papel === "viga") {
var Ua = 0, Va = null;
Ba.forEach(function (db) {
var eb = s(Z, Oa, db.id); if (eb.length < 2) return;
var fb = eb[0].u, gb = eb[eb.length - 1].u, hb = eb[eb.length - 1].x;
eb.forEach(function (ib) { var jb = hb > 0 ? ib.x / hb : 0, kb = ib.u[1] - (fb[1] + (gb[1] - fb[1]) * jb); if (Math.abs(kb) > Math.abs(Ua)) { Ua = kb; Va = db.id; } });
});
var Wa = S.layout.aguas === 2 ? 2 * Oa.L : Oa.L, Xa = Wa / q.viga.div;
Aa.push({ membro: Oa.id, tipo: "viga", valor: Math.abs(Ua), limite: Xa, razao: Math.abs(Ua) / Xa, comb: Va, texto: q.viga.nome + ": L/" + q.viga.div + " (viga inteira, em relação à corda das pontas)", ref: q.viga.ref });
var Ya = S.membros.filter(function (db) { return db.papel === "viga" && db.k === Oa.k; });
if (S.layout.aguas === 2 && Ya.length === 2 && Ya[0] === Oa) {
var Za = [Ya[0].nos[0], Ya[0].nos[Ya[0].nos.length - 1], Ya[1].nos[0], Ya[1].nos[Ya[1].nos.length - 1]];
var _a = Za.filter(function (db, eb) { return Za.indexOf(db) !== eb; })[0], $a = Za.filter(function (db) { return db !== _a; });
if (_a && $a.length === 2) {
var ab = 0, bb = null;
Ba.forEach(function (db) {
var eb = Z.combinacoes[db.id]; if (!eb || !eb.ok) return;
var fb = eb.desloc[_a], gb = eb.desloc[$a[0]], hb = eb.desloc[$a[1]]; if (!fb || !gb || !hb) return;
var ib = fb[1] - (gb[1] + hb[1]) / 2; if (Math.abs(ib) > Math.abs(ab)) { ab = ib; bb = db.id; }
});
var cb = S.layout.vao / q.cumeeira.div;
Aa.push({ membro: Oa.id, tipo: "cumeeira", valor: Math.abs(ab), limite: cb, razao: Math.abs(ab) / cb, comb: bb, k: Oa.k, texto: q.cumeeira.nome + ": L/" + q.cumeeira.div, ref: q.cumeeira.ref });
}
}
}
});
var Ca = Aa.filter(function (Oa) { return Oa.razao > 1; }).length;
Aa.forEach(function (Oa) {
var Pa = S.membros.filter(function (Ra) { return Ra.id === Oa.membro; })[0]; if (!Pa) return;
var Qa = na[Pa.grupo]; if (Qa && Oa.razao > Qa.razao) { Qa.razao = Oa.razao; Qa.membro = Pa.id; Qa.governaELS = true; }
});
oa += Ca;
var Da = S.modelo.apoios.map(function (Oa) { return Oa.no; }), Ea = {};
Da.forEach(function (Oa) {
var Pa = { porCaso: {}, envELU: { Fx: [Infinity, -Infinity], Fy: [Infinity, -Infinity], Fz: [Infinity, -Infinity], Mx: [Infinity, -Infinity], Mz: [Infinity, -Infinity] }, combEnv: {} };
V.forEach(function (Qa) { var Ra = Z.combinacoes["caso_" + Qa.id]; if (Ra && Ra.ok && Ra.reacoes[Oa]) Pa.porCaso[Qa.id] = Ra.reacoes[Oa].slice(); });
X.forEach(function (Qa) {
var Ra = Z.combinacoes[Qa.id]; if (!Ra || !Ra.ok || !Ra.reacoes[Oa]) return; var Sa = Ra.reacoes[Oa];
[["Fx", 0], ["Fy", 1], ["Fz", 2], ["Mx", 3], ["Mz", 5]].forEach(function (Ta) {
var Ua = Pa.envELU[Ta[0]], Va = Pa.combEnv[Ta[0]] || (Pa.combEnv[Ta[0]] = [null, null]);
if (Sa[Ta[1]] < Ua[0]) { Ua[0] = Sa[Ta[1]]; Va[0] = Qa.id; }
if (Sa[Ta[1]] > Ua[1]) { Ua[1] = Sa[Ta[1]]; Va[1] = Qa.id; }
});
});
Ea[Oa] = Pa;
});
var Fa = 0, Ga = {};
S.membros.forEach(function (Oa) { var Pa = Oa.L * n(Oa.secao.massa, 0); Fa += Pa; Ga[Oa.grupo] = (Ga[Oa.grupo] || 0) + Pa; });
S.modelo.barras.forEach(function (Oa) {
if (Oa.papel === "contravento") { var Pa = H(S, Oa), Qa = Pa * n(S.secoes.contravento.massa, 0); Fa += Qa; Ga.contravento = (Ga.contravento || 0) + Qa; }
});
var Ha = S.layout.vao * S.layout.Lt;
var Ia = [];
var Ja = X.filter(function (Oa) { return /principal/.test(Oa.nome); });
var Ka = X[0], La = null, Ma = 0;
X.forEach(function (Oa) { var Pa = Z.combinacoes[Oa.id]; if (!Pa || !Pa.ok) return; aa.forEach(function (Qa) { var Ra = Pa.desloc[Qa]; if (Ra) { var Sa = Math.abs(Ra[0]) + Math.abs(Ra[2]); if (Sa > Ma && Oa.fatores && Object.keys(Oa.fatores).some(function (Ta) { return /^W/.test(Ta); })) { Ma = Sa; La = Oa; } } }); });
[Ka, La].forEach(function (Oa) {
if (!Oa || L.semFlambagem) return;
var Pa = P.flambagem(S.modelo, { combinacao: { id: Oa.id, fatores: Oa.fatores, nocional: Oa.nocional }, modos: 2 });
if (Pa.ok) Ia.push({ combinacao: Oa.id, nome: Oa.nome, lambda: Pa.lambdaCritico, modos: Pa.modos });
});
if (Ia.length) {
var Na = Math.min.apply(null, Ia.map(function (Oa) { return Oa.lambda > 0 ? Oa.lambda : 1e9; }));
S.decisoes.push({ tema: "Flambagem global", decisao: "fator de carga crítica λcr = " + p(Na, 2) + " (a combinação de cálculo teria de ser multiplicada por " + p(Na, 2) + " para a estrutura flambar)", motivo: "análise de autovalor da rigidez geométrica; com λcr > 10 os efeitos de 2ª ordem globais são pequenos" });
if (Na < 3) ia.push("λcr = " + p(Na, 2) + " < 3: estrutura muito flexível em 2ª ordem — aumentar a rigidez.");
}
if (_) {
oa++;
ia.push("REPROVA: a análise de 2ª ordem não converge (" + _ + ") — a carga de cálculo passa da carga crítica de flambagem global (λcr < 1 nessa combinação). Razões das barras em 1ª ordem (limite inferior): contraventar, engastar as bases ou aumentar os perfis.");
S.decisoes.push({ tema: "Instabilidade global (2ª ordem)", decisao: "REPROVADO: 2ª ordem instável — " + _, motivo: "a 1ª ordem fecha (estrutura geometricamente estável): carga acima da crítica, não mecanismo" });
}
Object.keys(ma).forEach(function (Oa) {
var Pa = ma[Oa], Qa = S.membros.filter(function (Ua) { return Ua.id === Oa; })[0];
if (!Qa || Pa.ok) return;
var Ra = r(Qa.secao.nome), Sa = Ra.indexOf(Qa.secao.nome);
for (var Ta = Sa + 1; Ta < Ra.length; Ta++) if (Pa.razao * x(Qa.secao.nome) / x(Ra[Ta]) <= 0.95) { Pa.sugestao = "Trocar " + Qa.secao.nome + " por " + Ra[Ta] + " (aproveitamento estimado " + p(Pa.razao * x(Qa.secao.nome) / x(Ra[Ta]), 2) + ")"; break; }
if (!Pa.sugestao) Pa.sugestao = "Nenhum perfil da família " + Qa.secao.nome.split(" ")[0] + " resolve: usar perfil soldado, travar mais a barra ou reduzir o vão.";
});
return {
ok: true, aprovado: oa === 0, falhas: oa, instavel2a: _, modelo: S, casos: V, combinacoes: W, sobrecarga: U, analise: Z, deslocabilidade: { razao: ba, classe: fa },
membros: ma, grupos: na, contravento: sa, servico: Aa, reacoes: Ea,
peso: Fa, pesoGrupos: Ga, taxa: Fa / Ha, decisoes: S.decisoes, avisos: ia.concat(S.avisos), flambagem: Ia, parametros: K
};
}
function H(K, L) { var M = {}; K.modelo.nos.forEach(function (P) { M[P.id] = P; }); var N = M[L.i], O = M[L.j]; return Math.sqrt(Math.pow(O.x - N.x, 2) + Math.pow(O.y - N.y, 2) + Math.pow(O.z - N.z, 2)); }
function I(K, L, M) {
var N = K && K.geometria && K.geometria.base === "engastada" ? "engastada" : "rotulada", O = N === "engastada" ? "rotulada" : "engastada";
var P = JSON.parse(JSON.stringify(K || {})); P.geometria = P.geometria || {}; P.geometria.base = O;
if (K && K.ventoAdaptado) P.ventoAdaptado = K.ventoAdaptado;
var Q = w(P, L || {});
if (!Q.ok) return { ok: false, base: O, motivo: Q.motivo, problemas: Q.problemas };
function R(W) {
if (!W || !W.ok) return null;
var X = 0, Y = 0, Z = 0;
Object.keys(W.reacoes || {}).forEach(function (_) {
var $ = W.reacoes[_].envELU || {};
if ($.Mz) X = Math.max(X, Math.abs($.Mz[0]), Math.abs($.Mz[1]));
if ($.Fy) Y = Math.max(Y, Math.abs($.Fy[0]), Math.abs($.Fy[1]));
if ($.Fx) Z = Math.max(Z, Math.abs($.Fx[0]), Math.abs($.Fx[1]));
});
return { aprovado: W.aprovado, peso: W.peso, pesoTotal: W.pesoTotal, taxa: W.taxa, perfis: { pilar: W.grupos.pilar && W.grupos.pilar.perfil, viga: W.grupos.viga && W.grupos.viga.perfil },
baseLig: W.ligacoes && W.ligacoes.base ? W.ligacoes.base.resumo : null, momentoBaseMax: X, verticalMax: Y, horizontalMax: Z };
}
var S = R(M), T = R(Q), U = null;
if (S && T) {
var V = T.pesoTotal - S.pesoTotal;
U = "Com base " + O + ": " + (V < 0 ? "economia de " + p(-V, 0) + " kg de aço" : p(V, 0) + " kg a mais de aço") + " (" + p(T.taxa, 1) + " kg/m² na estrutura principal, pilar " + T.perfis.pilar + ", viga " + T.perfis.viga + ")" +
(O === "engastada" ? "; a fundação passa a receber momento de até " + p(T.momentoBaseMax, 1) + " kN·m (bloco maior e chumbadores fora das mesas)." : "; a fundação deixa de receber momento (hoje até " + p(S.momentoBaseMax, 1) + " kN·m).");
}
return { ok: true, base: O, atual: S, alternativa: T, texto: U, resultado: Q };
}
var J = { calcular: w, ventoDoPar: u, alternativaBase: I, LIMITES: q, familia: r, estacoesMembro: s,
_interno: { escolherPerfis: F, razoesPorGrupo: C, flexPortico: A, previsorTopo: E, infoPerfil: B } };
a.AcoDimensionar = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
