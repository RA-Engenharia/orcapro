/*RA:34dd6dfab3e9f90bc6b5804a4258df3e:f053e8fa383117ee9f826f2dd8eaa3aa*/
(function (a) {
"use strict";
function b(V, W) { if (a[V]) return a[V]; if (typeof require === "function") { try { return require(W); } catch (X) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d() { return b("EleSpda", "./elespda.js"); }
function e(V) { return "ABNT NBR 5419-2:2026, " + V; }
function f(V) {
var W = typeof V === "string" ? V.trim() : V;
if (typeof W === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(W)) W = W.replace(/\./g, "");
var X = typeof W === "string" ? Number(W.replace(",", ".")) : Number(W); return V != null && V !== "" && isFinite(X) ? X : NaN;
}
function g(V) { return d().cien(V); }
function h(V) { return (Math.round(V * 100) / 100).toFixed(2).replace(".", ","); }
function i(V) { return V == null || V === ""; }
var j = 4;
var k = 1e-5, l = 1e-4, m = 0.1, n = 1;
var o = { cercada: 0.25, vizinha: 0.5, isolada: 1, morro: 2 };
var p = { aerea: 1, enterrada: 0.5, malha: 0.01 };
var q = { bt: 1, at: 0.2 };
var r = { rural: 1, suburbano: 0.5, urbano: 0.1, denso: 0.01 };
var s = { nenhuma: 1, aviso: 0.1, isolacao: 0.01, solo: 0.01, natural: 0.001, restricao: 0 };
var t = { nenhuma: 1, aviso: 0.1, isolacao: 0.01, restricao: 0 };
var u = { IV: 0.2, III: 0.1, II: 0.05, I: 0.02 };
var v = { IV: 0.05, III: 0.05, II: 0.02, I: 0.01 };
var w = { IV: 0.05, III: 0.05, II: 0.02, I: 0.01 };
var x = { nenhum: 1, grandes: 0.5, medios: 0.2, pequenos: 0.01, blindado: 0.0001 };
var y = ["0.35", "0.5", "1", "1.5", "2.5", "4", "6"];
var z = { acima: [1, 1, 1, 1, 1, 1, 1], alta: [1, 1, 1, 1, 0.95, 0.9, 0.8], media: [1, 1, 0.9, 0.8, 0.6, 0.3, 0.1], baixa: [1, 0.85, 0.6, 0.4, 0.2, 0.04, 0.02] };
var A = { energia: { "1": 1, "1.5": 0.6, "2.5": 0.3, "4": 0.16, "6": 0.1 }, sinal: { "1": 1, "1.5": 0.5, "2.5": 0.2, "4": 0.08, "6": 0.04 } };
var B = { agricola: 1e-2, marmore: 1e-3, brita: 1e-4, asfalto: 1e-5 };
var C = { nenhuma: 1, manual: 0.5, automatica: 0.2 };
var D = { nenhum: 0, baixo: 1e-3, normal: 1e-2, alto: 1e-1, ex2: 1e-3, ex1: 1e-1, ex0: 1 };
var E = { nenhum: 1, panicoBaixo: 2, panicoMedio: 5, dificil: 5, panicoAlto: 10 };
var F = { outro: 1e-2, industrial: 2e-2, reuniao: 5e-2, hospital: 1e-1 };
var G = 1e-1, H = 1e-2, I = 1e-1;
var J = { nao: 0, uti: 1e-2, outro: 1e-3, explosao: 1e-1 };
var K = { simples: 2, robusta: 1 };
var L = [
{ id: "nenhum", rot: "Sem proteção" },
{ id: "eb", rot: "Só DPS classe I na entrada", eb: "IV" },
{ id: "coord", rot: "DPS classe I e DPS coordenados, sem SPDA", eb: "IV", coord: "IV" }];
["II", "I"].forEach(function (V) {
L.push({ id: "eb" + V, rot: "Só DPS classe I na entrada, para NP " + V, eb: V });
L.push({ id: "coord" + V, rot: "DPS classe I e DPS coordenados para NP " + V + ", sem SPDA", eb: V, coord: V });
});
["IV", "III", "II", "I"].forEach(function (V) {
L.push({ id: V, rot: "SPDA classe " + V + " e DPS classe I", np: V, eb: V });
L.push({ id: V + "c", rot: "SPDA classe " + V + ", DPS classe I e DPS coordenados", np: V, eb: V, coord: V });
});
function M(V) {
var W = V || {}, X = [], Y = [], Z = { zonas: [] };
function _(pa) { if (X.indexOf(pa) < 0) X.push(pa); }
function $(pa, qa, ra, sa) {
if (i(W[pa])) { _(qa); return NaN; }
var ta = f(W[pa]); if (!(ta > ra && ta < sa)) Y.push(qa + ": valor fora do esperado (" + W[pa] + ")"); return ta;
}
function aa(pa, qa, ra, sa) {
var ta = i(W[pa]) ? sa : String(W[pa]);
if (i(ta)) { _(ra); return null; }
if (qa[ta] == null) { Y.push("Opção não reconhecida em " + ra + ": " + ta); return null; }
return ta;
}
function ba(pa, qa, ra, sa) { var ta = {}; qa.forEach(function (ua) { ta[ua] = 1; }); return aa(pa, ta, ra, sa); }
function ca(pa, qa, ra) {
if (i(W[pa])) return 0;
var sa = f(W[pa]); if (!(sa >= 0 && sa < ra)) { Y.push(qa + ": valor fora do esperado (" + W[pa] + ")"); return 0; } return sa;
}
Z.L = $("L", "comprimento da edificação (m)", 0, 1e4);
Z.W = $("W", "largura da edificação (m)", 0, 1e4);
Z.H = $("H", "altura da edificação (m)", 0, 1000);
Z.HP = ca("HP", "altura do topo da saliência mais alta, a partir do solo (m)", 1000);
if (Z.HP > 0 && Z.H > 0 && Z.HP <= Z.H) Y.push("A saliência é medida a partir do solo: informe a altura do topo dela (maior que " + Z.H + " m) ou deixe vazio");
Z.ng = $("ng", "densidade de descargas NG (Anexo F da norma)", 0, 100);
Z.cd = aa("cd", o, "posição da edificação");
Z.rs = aa("rs", K, "tipo de construção");
Z.nt = $("nt", "número total de pessoas na edificação", 0, 1e6);
Z.wm1 = ca("wm1", "largura da malha de blindagem da estrutura (m)", 1000);
function da(pa, qa) {
var ra = qa ? "linha de sinal" : "linha de energia";
var sa = ba(pa + "e", ["sim", "nao"], "existe " + ra + "?");
if (sa !== "sim") return { tem: false, sinal: qa };
var ta = { tem: true, sinal: qa, nome: ra };
ta.inst = aa(pa + "_inst", p, "instalação da " + ra);
ta.amb = aa(pa + "_amb", r, "ambiente da " + ra);
ta.ct = qa ? "bt" : aa(pa + "_ct", q, "tipo da linha de energia (BT ou AT com transformador)");
ta.comp = i(W[pa + "_L"]) ? null : ca(pa + "_L", "comprimento da " + ra + " (m)", 1e6);
ta.blind = ba(pa + "_blind", qa ? ["nenhuma", "naoLigada", "ligada", "duto", "isolante"] : ["nenhuma", "multi", "naoLigada", "ligada", "duto", "isolante"], "blindagem da " + ra);
ta.rsh = ta.blind === "ligada" ? ba(pa + "_rsh", ["acima", "alta", "media", "baixa"], "resistência da blindagem da " + ra) : null;
var ua = ba(pa + "_adj", ["nao", "sim"], "estrutura na outra ponta da " + ra, "nao");
ta.adj = ua === "sim" ? { L: $(pa + "_aL", "comprimento da estrutura na outra ponta (" + ra + ")", 0, 1e4), W: $(pa + "_aW", "largura da estrutura na outra ponta (" + ra + ")", 0, 1e4),
H: $(pa + "_aH", "altura da estrutura na outra ponta (" + ra + ")", 0, 1000), cd: aa(pa + "_aCD", o, "posição da estrutura na outra ponta (" + ra + ")") } : null;
return ta;
}
Z.le = da("l", false); Z.ls = da("s", true);
Z.mesma = Z.le.tem && Z.ls.tem ? ba("mesmaRota", ["sim", "nao"], "as duas linhas seguem o mesmo caminho?") : "nao";
var ea = (Z.le.tem && Z.le.inst === "enterrada") || (Z.ls.tem && Z.ls.inst === "enterrada");
Z.rho = ea ? $("rho", "resistividade do solo (linha enterrada)", 0, 1e6) : NaN;
var fa = i(W.nzonas) ? 1 : Math.floor(f(W.nzonas));
if (!(fa >= 1 && fa <= j)) { Y.push("Número de zonas de 1 a " + j); fa = 1; }
var ga = false, ha = false, ia = 0, ja = 0;
for (var ka = 1; ka <= fa; ka++) {
var la = "z" + ka, ma = "zona " + ka, na = { i: ka };
na.nome = i(W[la + "nome"]) ? (fa === 1 ? "Edificação inteira" : "Zona " + ka) : String(W[la + "nome"]);
na.nz = i(W[la + "nz"]) ? (_("pessoas na " + ma), NaN) : ca(la + "nz", "pessoas na " + ma, 1e6);
na.tz = i(W[la + "tz"]) ? (_("horas por ano com pessoas na " + ma), NaN) : ca(la + "tz", "horas por ano na " + ma, 8760.5);
na.piso = aa(la + "piso", B, "piso ou solo da " + ma);
na.tipo = aa(la + "tipo", F, "uso da " + ma);
na.rf = aa(la + "rf", D, "risco de incêndio ou explosão da " + ma);
na.expl = !!na.rf && na.rf.indexOf("ex") === 0;
na.rp = na.expl ? "nenhuma" : aa(la + "rp", C, "proteção contra incêndio da " + ma);
na.hz = aa(la + "hz", E, "perigo especial da " + ma);
na.vital = na.expl ? "explosao" : ba(la + "vital", ["nao", "uti", "outro"], "falha de equipamento põe vida em risco na " + ma + "?");
var oa = ba(la + "patr", ["nao", "sim"], "patrimônio cultural na " + ma + "?");
na.cult = oa === "sim" ? $(la + "cult", "parte do valor da edificação que é patrimônio na " + ma + " (%)", 0, 100.5) : 0;
na.pta = aa(la + "pta", s, "proteção contra toque e passo na " + ma, "nenhuma");
na.ptu = aa(la + "ptu", t, "proteção contra toque nas linhas na " + ma, "nenhuma");
na.sis = ba(la + "sis", ["ambos", "energia", "sinal", "nenhum"], "sistemas internos da " + ma);
na.temE = na.sis === "ambos" || na.sis === "energia"; na.temS = na.sis === "ambos" || na.sis === "sinal";
ga = ga || na.temE; ha = ha || na.temS;
na.ks3e = na.temE ? aa(la + "ks3e", x, "fiação de energia da " + ma) : null;
na.ks3s = na.temS ? aa(la + "ks3s", x, "fiação de sinal da " + ma) : null;
na.wm2 = ca(la + "wm2", "malha de blindagem interna da " + ma + " (m)", 1000);
if (na.temE || na.temS) {
na.critico = ba(la + "critico", ["sim", "nao"], "sistema crítico na " + ma + "?");
na.expo = ba(la + "expo", ["sim", "nao"], "equipamento exposto ao raio direto na " + ma + "?");
}
ia += na.nz || 0; ja += na.cult || 0;
Z.zonas.push(na);
}
Z.uwE = ga ? ba("uwE", y, "tensão suportável dos equipamentos de energia (kV)") : null;
Z.uwS = ha ? ba("uwS", y, "tensão suportável dos equipamentos de sinal (kV)") : null;
if (Z.nt > 0 && !X.length && ia < Z.nt - 1e-9) Y.push("Faltam " + Math.round((Z.nt - ia) * 100) / 100 + " pessoa(s) nas zonas: a soma tem de dar o total (" + Z.nt + "), contando quem fica até 3 m do lado de fora");
if (Z.nt > 0 && ia > Z.nt + 1e-9) Y.push("As zonas somam " + ia + " pessoas, mais que o total da edificação (" + Z.nt + ")");
if (ja > 100 + 1e-9) Y.push("O patrimônio cultural das zonas passa de 100% do valor da edificação");
return { o: Z, faltam: X, erros: Y };
}
function N(V, W, X, Y) {
var Z = V * W + 2 * (3 * X) * (V + W) + Math.PI * Math.pow(3 * X, 2);
return Y > X ? Math.max(Z, Math.PI * Math.pow(3 * Y, 2)) : Z;
}
function O(V, W) {
if (!V.tem) return null;
var X = V.comp == null ? 1000 : V.comp;
var Y = 40 * X;
if (V.inst !== "aerea" && W.rho > 400) Y = Math.max(Y, 0.6 * Math.sqrt(W.rho) * X);
var Z = p[V.inst] * r[V.amb] * q[V.ct] * 1e-6;
var _ = { LL: X, comprimentoNorma: V.comp == null, AL: Y, NL: W.ng * Y * Z, NI: W.ng * 4000 * X * Z, NDJ: 0 };
if (V.adj) _.NDJ = W.ng * N(V.adj.L, V.adj.W, V.adj.H, 0) * o[V.adj.cd] * q[V.ct] * 1e-6;
return _;
}
function P(V) {
if (!V.tem) return { cld: 0, cli: 0 };
if (V.blind === "multi") return { cld: 1, cli: 0.2 };
if (V.blind === "naoLigada") return { cld: 1, cli: V.inst === "aerea" ? 0.1 : 0.3 };
if (V.blind === "ligada") return { cld: 1, cli: 0 };
if (V.blind === "duto" || V.blind === "isolante") return { cld: 0, cli: 0 };
return { cld: 1, cli: 1 };
}
function Q(V, W) { return V.blind === "ligada" ? z[V.rsh][y.indexOf(W)] : 1; }
function R(V, W) { var X = A[V.sinal ? "sinal" : "energia"]; return X[W] != null ? X[W] : 1; }
function S(V, W, X) {
var Y = V.np ? u[V.np] : 1, Z = V.eb ? v[V.eb] : 1;
var _ = { RA: 0, RB: 0, RC: 0, RM: 0, RU: 0, RV: 0, RW: 0, RZ: 0 }, $ = 0, aa = [];
var ba = [W.le, W.ls];
W.zonas.forEach(function (fa) {
var ga = (fa.nz / W.nt) * (fa.tz / 8760) * K[W.rs];
var ha = B[fa.piso] * H * ga;
var ia = fa.expl ? G : F[fa.tipo];
var ja = C[fa.rp] * D[fa.rf] * E[fa.hz] * ia * ga;
var ka = J[fa.vital] * ga;
var la = fa.cult > 0 ? C[fa.rp] * D[fa.rf] * I * fa.cult / 100 : 0;
var ma = !!V.np || fa.pta === "natural";
var na = (ma ? s[fa.pta] : 1) * Y;
var oa = V.coord && ma ? w[V.coord] : 1;
var pa = V.coord ? w[V.coord] : 1;
var qa = 1, ra = 1;
[[fa.temE, W.le, W.uwE, fa.ks3e], [fa.temS, W.ls, W.uwS, fa.ks3s]].forEach(function (Ba) {
if (!Ba[0]) return;
var Ca = Ba[1], Da = Ba[2], Ea = x[Ba[3]], Fa = P(Ca);
var Ga = Ba[3] === "blindado" ? Fa.cld : 1;
var Ha = W.wm1 > 0 ? Math.min(1, 0.12 * W.wm1) : 1, Ia = fa.wm2 > 0 ? Math.min(1, 0.12 * fa.wm2) : 1;
var Ja = Math.min(1, 1 / Number(Da));
var Ka = Ca.tem && Ca.blind === "isolante" ? 0 : Math.pow(Ha * Ia * Ea * Ja, 2);
qa *= 1 - oa * Ga; ra *= 1 - pa * Ka;
});
var sa = 1 - qa, ta = 1 - ra;
var ua = { RA: X.ND * na * ha, RB: X.ND * Y * ja, RC: X.ND * sa * ka, RM: X.NM * ta * ka, RU: 0, RV: 0, RW: 0, RZ: 0 };
var va = X.ND * Y * la, wa = { FB: 0, FC: 0, FM: 0, FV: 0, FW: 0, FZ: 0 };
var xa = [];
ba.forEach(function (Ba, Ca) {
if (!Ba.tem) return;
var Da = Ca ? X.ls : X.le, Ea = (Ca ? W.uwS : W.uwE) || "1", Fa = P(Ba), Ga = Q(Ba, Ea), Ha = Da.NL + Da.NDJ;
var Ia = Z * Ga * Fa.cld, Ja = Ca ? fa.temS : fa.temE;
var Ka = { RU: Ha * t[fa.ptu] * Ia * ha, RV: Ha * Ia * ja, R3V: Ha * Ia * la, RW: 0, RZ: 0, FV: 0, FW: 0, FZ: 0 };
if (Ja) {
var La = pa * Ga * Fa.cld, Ma = pa * R(Ba, Ea) * Fa.cli;
Ka.RW = Ha * La * ka; Ka.RZ = Da.NI * Ma * ka;
Ka.FV = Ha * Z; Ka.FW = Ha * La; Ka.FZ = Da.NI * Ma;
}
xa.push(Ka);
});
["RU", "RV", "R3V", "RW", "RZ", "FV", "FW", "FZ"].forEach(function (Ba) {
var Ca = 0; xa.forEach(function (Da) { Ca = W.mesma === "sim" ? Math.max(Ca, Da[Ba]) : Ca + Da[Ba]; });
if (Ba === "R3V") va += Ca; else if (Ba.charAt(0) === "R") ua[Ba] = Ca; else wa[Ba] = Ca;
});
var ya = null, za = null;
if (fa.temE || fa.temS) {
wa.FB = fa.expo === "sim" ? X.ND * Y : 0; wa.FC = X.ND * sa; wa.FM = X.NM * ta;
ya = wa.FB + wa.FC + wa.FM + wa.FV + wa.FW + wa.FZ; za = fa.critico === "sim" ? m : n;
}
var Aa = 0; Object.keys(_).forEach(function (Ba) { _[Ba] += ua[Ba]; Aa += ua[Ba]; });
$ += va;
aa.push({ i: fa.i, nome: fa.nome, comp: ua, R1: Aa, R3: va, F: ya, FT: za, freq: wa, PC: sa, PM: ta });
});
var ca = 0; Object.keys(_).forEach(function (fa) { ca += _[fa]; });
var da = W.zonas.some(function (fa) { return fa.cult > 0; });
var ea = aa.every(function (fa) { return fa.F == null || fa.F <= fa.FT * (1 + 1e-9); });
return { id: V.id, rot: V.rot, np: V.np || null, eb: V.eb || null, coord: V.coord || null, comp: _, R1: ca, R3: da ? $ : null,
zonas: aa, okR1: ca <= k * (1 + 1e-9), okR3: !da || $ <= l * (1 + 1e-9), okF: ea,
ok: ca <= k * (1 + 1e-9) && (!da || $ <= l * (1 + 1e-9)) && ea };
}
function T(V) {
var W = c(), X = M(V), Y = X.o;
if (X.erros.length) return W.invalido("ele-spda-risco", X.erros.join(". ") + ".");
var Z = W.novo("ele-spda-risco");
if (X.faltam.length) {
X.faltam.forEach(function (ea) { Z.pendencia("Informe: " + ea + "."); });
Z.aviso("Sem esses dados não há indicação: a análise não presume valor.");
return Z.fechar({ assinatura: W.assinatura(V), incompleto: true, faltam: X.faltam, casos: [] });
}
var _ = { AD: N(Y.L, Y.W, Y.H, Y.HP), AM: 2 * 500 * (Y.L + Y.W) + Math.PI * 250000 };
_.ND = Y.ng * _.AD * o[Y.cd] * 1e-6; _.NM = Y.ng * _.AM * 1e-6;
_.le = O(Y.le, Y); _.ls = O(Y.ls, Y);
var $ = L.map(function (ea) { return S(ea, Y, _); });
var aa = null; for (var ba = 0; ba < $.length; ba++) if ($[ba].ok) { aa = $[ba]; break; }
var ca = aa || $[$.length - 1];
Z.ver("Risco de perda de vida R1", ca.R1 * 1e5, 1, "× 10⁻⁵/ano", { norma: e("5.3, 5.4 e Tabela 4"), obs: ca.rot });
if (ca.R3 != null) Z.ver("Risco de perda de patrimônio cultural R3", ca.R3 * 1e4, 1, "× 10⁻⁴/ano", { norma: e("5.4 e Tabela 4"), obs: ca.rot });
ca.zonas.forEach(function (ea) {
if (ea.F == null) return;
Z.ver("Frequência de danos aos sistemas F: " + ea.nome, ea.F, ea.FT, "/ano", { norma: e("7.3"), obs: (ea.FT === m ? "sistema crítico, " : "sistema não crítico, ") + ca.rot });
});
if (!aa) Z.aviso("Nenhuma combinação avaliada atende. Informe o proprietário, adote a classe I com DPS coordenados (5.4.6 e 7.3.8) e estude medidas adicionais: blindagem de linhas e fiação, piso isolante, combate automático a incêndio, compartimentação em zonas.");
else if (!aa.np) Z.aviso(aa.id === "nenhum" ? "Pela análise, a edificação não precisa de SPDA nem de DPS por risco ou frequência de danos. Exigências legais ou do Corpo de Bombeiros continuam valendo." :
"Pela análise, um SPDA completo não é necessário: " + aa.rot.toLowerCase() + " (Figura 1, nota a).");
else Z.aviso("Projete o SPDA classe " + aa.np + " na ferramenta SPDA (NBR 5419-3) e os DPS conforme a NBR 5419-4.");
var da = Y.zonas.some(function (ea) { return ea.expl; });
if (da && (!ca.np || ca.np === "IV" || ca.np === "III")) Z.aviso("Há risco de explosão: se a autoridade exigir proteção, a classe mínima é a II (5.4.7).");
if (Y.zonas.some(function (ea) { return ea.pta === "isolacao" || ea.pta === "solo" || ea.ptu === "isolacao"; })) Z.aviso("Isolação protege só contra tensão de toque e a malha no solo só contra tensão de passo (Tabela B.1): onde houver pessoas, cubra as duas.");
Z.premissa("Linhas consideradas", "uma de energia e uma de sinal; havendo mais linhas, avaliar cada uma (4.2.4.1, nota 1)", e("4.2.4.1"));
if (Y.zonas.some(function (ea) { return (ea.temE && !Y.le.tem) || (ea.temS && !Y.ls.tem); })) Z.premissa("Sistema interno sem linha externa", "tensão suportável considerada 1 kV", "");
if (ca.coord) Z.aviso("O DPS coordenado precisa seguir a NBR 5419-4 (seleção, coordenação e instalação).");
if (Y.wm1 > 0 || Y.zonas.some(function (ea) { return ea.wm2 > 0; })) Z.aviso("A blindagem em malha vale para laços internos afastados dela ao menos a largura da malha (B.4.12 e B.4.13).");
Z.aviso("As perdas usadas são os valores típicos do Anexo C; o projetista pode ajustar com o proprietário. Danos ao entorno e ao meio ambiente (LE) não entram.");
Z.premissa("Densidade de descargas NG", h(Y.ng) + " /km²·ano (só a do Anexo F, A.1.3)", e("Anexo F"));
Z.premissa("Área de exposição AD / AM", Math.round(_.AD) + " / " + Math.round(_.AM) + " m²", e("A.2 e A.3"));
Z.premissa("Eventos por ano na estrutura ND / perto NM", g(_.ND) + " / " + g(_.NM), e("A.2 e A.3"));
[["le", "Linha de energia"], ["ls", "Linha de sinal"]].forEach(function (ea) {
var fa = _[ea[0]];
if (!fa) { Z.premissa(ea[1], "não há linha externa", ""); return; }
Z.premissa(ea[1], Math.round(fa.LL) + " m" + (fa.comprimentoNorma ? " (desconhecido: valor da norma, A.4.1)" : "") + "; NL " + g(fa.NL) + ", NI " + g(fa.NI) + (fa.NDJ ? ", NDJ " + g(fa.NDJ) : ", sem estrutura na outra ponta"), e("A.4 e A.5"));
});
if (Y.mesma === "sim") Z.premissa("Linhas no mesmo caminho", "vale a pior das duas em cada componente", e("6.4.5 e 6.5.5"));
if (!(Y.wm1 > 0)) Z.premissa("Blindagem em malha da estrutura", "não informada: nenhuma (KS1 = 1)", e("B.4"));
Z.premissa("Riscos toleráveis", "R1 10⁻⁵/ano; R3 10⁻⁴/ano; F 0,1/ano (crítico) ou 1/ano (não crítico)", e("Tabela 4 e 7.3.4"));
return Z.fechar({ assinatura: W.assinatura(V), incompleto: false, faltam: [], casos: $, indicado: aa, alvo: ca,
AD: _.AD, AM: _.AM, ND: _.ND, NM: _.NM, linhas: { energia: _.le, sinal: _.ls }, RT1: k, RT3: l, zonas: Y.zonas, e: Y });
}
var U = { calcular: T, CASOS: L, ZMAX: j, UW: y };
a.EleRisco = U;
if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
