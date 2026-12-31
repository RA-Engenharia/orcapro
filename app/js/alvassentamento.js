/*RA:f526bf35f02d99ea4c3d37f8ba8cbdd3:cccd00db252baf579d77ccc95e287ccf*/
(function (a) {
"use strict";
function b(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) {} }
return null;
}
function c(y, z) { if (y == null || y === "") return z; var A = Number(y); return isFinite(A) ? A : z; }
function d(y) { return Array.isArray(y) ? y : []; }
function e(y) { return Math.round(y * 1000) / 1000; }
function f(y) { return Math.round(y * 10000) / 10000; }
function g() { return b("AlvUnidades", "./alvunidades.js"); }
function h() { return b("Alvenaria", "./alvenaria.js"); }
var i = 0.003;
var j = 0.03;
var k = 0.10;
var l = 0.005;
var m = 0.025;
var n = 0.003;
function o(y, z) {
var A = h(), B = y.funcao === "estrutural";
var C = z.x1 - z.x0;
var D = 0.20, E = 0.20, F = "NBR 8545 (20 cm de cada lado)", G = F;
if (B) { D = C <= 1.0 ? 0.15 : 0.30; E = 0.30; F = "ABCP — 15 cm até 1,00 m; 30 cm acima"; G = "ABCP (30 cm de cada lado)"; }
if (A && A.verga && A.malha) {
try { var H = A.verga(C, "39-14", { tipo: B ? "estrutural" : "vedacao" }); if (H && H.ok) { D = H.apoioCada; F = H.fonte; } } catch (J) {}
try { var I = A.contraverga(C, "39-14", { tipo: B ? "estrutural" : "vedacao" }); if (I && I.ok) { E = I.apoioCada; G = I.fonte; } } catch (J) {}
}
return { verga: D, contraverga: E, fonteVerga: F, fonteContra: G };
}
function p(y, z, A) {
var B = A.map(function (E) { return [Math.max(y, E.y0), Math.min(z, E.y1)]; }).filter(function (E) { return E[1] > E[0] + 1e-6; });
if (!B.length) return [[y, z]];
B.sort(function (E, F) { return E[0] - F[0]; });
var C = [], D = y;
B.forEach(function (E) { if (E[0] > D + 1e-6) C.push([D, E[0]]); D = Math.max(D, E[1]); });
if (z > D + 1e-6) C.push([D, z]);
return C;
}
function q(y, z, A) {
return d(y.UNIDADES).filter(function (B) { return B.papel === "canaleta-j" && B.grupo === z.grupo && Math.abs(B.l - A) < 0.002; })
.sort(function (B, C) { return (C.familia === z.id ? 1 : 0) - (B.familia === z.id ? 1 : 0) || C.c - B.c; });
}
function r(y, z, A) {
var B = c(y.aBaixo, y.a - 0.05), C = A.base - (z + B), D = z + y.a - A.topo;
if (C < -0.005 - 1e-6 || C > 0.035 + 1e-6 || D < -0.02 - 1e-6 || D > 0.05 + 1e-6) return null;
return Math.abs(C) + Math.abs(D);
}
function s(y, z, A) {
var B = null, C = 1e9;
y.forEach(function (D) { var E = r(D, z, A); if (E != null && E < C - 1e-6) { C = E; B = D; } });
return B;
}
function t(y, z) {
z = z || {};
var A = g();
if (!A) return { ok: false, motivo: "catálogo de unidades (js/alvunidades.js) não carregado" };
var B = A.familia(y.familia);
if (!B) return { ok: false, motivo: "família de alvenaria desconhecida: " + y.familia };
var C = A.unidade(B.pecas.inteiro);
var D = c(z.junta, A.JUNTA);
var E = c(y.L, 0), F = c(y.H, 0);
if (!(E > 0.05) || !(F > 0.05)) return { ok: false, motivo: "parede sem comprimento ou altura" };
var G = C.c, H = C.a, I = C.l, J = H + D;
var K = B.funcao === "estrutural";
function L(Ga) { var Ha = B.pecas[Ga]; return Ha ? A.unidade(Ha) : null; }
var M = L("meio"), N = L("amarracao-l"), O = L("amarracao-t"), P = L("canaleta-u"), Q = L("meia-canaleta") || null;
var R = L("comp9"), S = L("comp4");
var T = [], U = [], V = [], W = [], X = 0;
var Y = [], Z = 0;
while (true) {
var _ = D + Z * J;
if (_ + H > F - (K ? 0 : j) + i) break;
Y.push({ k: Z, y: _, a: H, cheia: true });
Z++;
}
var $ = Y.length ? Y[Y.length - 1].y + H : 0;
var aa = F - $, ba = null;
if (!K) {
if (aa > j + D + 0.04) {
var ca = f(aa - j - D);
Y.push({ k: Z, y: $ + D, a: ca, cheia: false });
T.push("A altura de " + F.toFixed(2) + " m não fecha em fiadas de " + Math.round(J * 100) + " cm: a última fiada vai com peças cortadas na altura (" + Math.round(ca * 100) + " cm) e " + Math.round(j * 100) + " cm de encunhamento.");
ba = { altura: j, comprimento: E };
} else if (aa > 0.005) {
ba = { altura: f(aa), comprimento: E };
}
} else if (aa > 0.02) {
T.push("Pé-direito fora da modulação vertical: sobram " + Math.round(aa * 100) + " cm acima da última fiada (use " + ($).toFixed(2) + " m ou bloco de meia altura).");
}
var da = K ? b("AlvPaginador", "./alvpaginador.js") : null, ea = da ? da.catalogo(B, A, D * 1000) : null, fa = 0, ga = [], ha = [], ia = [];
var ja = [];
if (ea) ka(); else ra();
if (z.soCusto) return { ok: true, custo: fa };
function ka() {
if (z.soCusto) Y = Y.slice(0, 2);
var Ga = !z.soCusto && Y.length ? Y[Y.length - 1].k : -1, Ha = [];
function Ia(Qa) { return Qa * 1000; }
d(y.vaos).forEach(function (Qa, Ra) {
var Sa = c(Qa.x0, 0), Ta = c(Qa.x1, 0), Ua = c(Qa.y0, 0), Va = c(Qa.y1, 0);
if (!(Ta > Sa) || !(Va > Ua)) return;
var Wa = { x0: Sa, x1: Ta, y0: Ua, y1: Math.min(Va, F), verga: null, contra: null, ap: o(B, { x0: Sa, x1: Ta }) };
Ha.push(Wa);
if (z.soCusto) return;
function Xa(_a, $a) { if ($a - _a > 0.015) { ia.push({ vao: Ra, x0: f(Sa), x1: f(Ta), y0: f(_a), y1: f($a) }); return Math.round(($a - _a) * 100); } return 0; }
if (Qa.concreto && c(Qa.concreto.h, 0) > 0 && Va < F - 0.05) {
Wa.conc = { x0: f(Math.max(Sa - c(Qa.concreto.ap, 0), Ja(y.ini, false))), x1: f(Math.min(Ta + c(Qa.concreto.ap, 0), Ja(y.fim, true))), y0: f(Va), y1: f(Math.min(F, Va + c(Qa.concreto.h, 0))) };
}
if (Va < F - 0.02 && !Wa.conc) {
Y.forEach(function (_a) { if (!Wa.verga && _a.y >= Va - 0.015) Wa.verga = _a; });
if (Wa.verga) {
var Ya = Xa(Va, Wa.verga.y - D);
if (Ya > 1) T.push("Vão " + (Ra + 1) + ": o topo a " + Va.toFixed(2).replace(".", ",") + " m cai no meio da fiada. A verga vai na fiada de cima e sobram " + Ya + " cm de enchimento. Com o topo a " + (Wa.verga.y - D).toFixed(2).replace(".", ",") + " m fecha certo.");
} else { Xa(Va, F); T.push("Vão " + (Ra + 1) + ": não cabe uma fiada inteira para a verga entre o topo do vão e a laje. Baixe o vão ou use viga."); }
if ((Ta - Sa) > 2.40) T.push("Vão " + (Ra + 1) + " passa de 2,40 m: não é verga, é viga — calcule.");
}
if (!(Qa.tipo === "porta" || Ua < 0.05)) {
Y.forEach(function (_a) { if (_a.y + _a.a <= Ua + 0.015) Wa.contra = _a; });
if (Wa.contra) {
var Za = Xa(Wa.contra.y + Wa.contra.a, Ua);
if (Za > 1) T.push("Vão " + (Ra + 1) + ": o peitoril de " + Ua.toFixed(2).replace(".", ",") + " m não cai na junta de uma fiada. Sobram " + Za + " cm de enchimento. Com peitoril de " + (Wa.contra.y + Wa.contra.a).toFixed(2).replace(".", ",") + " m fecha certo.");
}
}
});
function Ja(Qa, Ra) { var Sa = Qa && Qa.tipo && Qa.tipo !== "livre" ? c(Qa.t, I) / 2 : 0; return Ra ? E - Sa + c(Qa && Qa.d, 0) * (Sa ? 1 : 0) : Sa - c(Qa && Qa.d, 0) * (Sa ? 1 : 0); }
function Ka(Qa, Ra, Sa) {
var Ta = Sa ? E : 0, Ua = Sa ? 1 : -1, Va, Wa, Xa = null;
if (Qa && Qa.fiadas) { Va = Qa.fiadas[Ra].e; Wa = Qa.fiadas[Ra].tipo; Xa = Qa.fiadas[Ra].peca; }
else if (!Qa || !Qa.tipo || Qa.tipo === "livre") return { x: Ia(Ta), tipo: "livre", peca: null };
else { var Ya = pa(Qa, Ra); Va = Ya ? c(Qa.t, I) / 2 : -c(Qa.t, I) / 2; Wa = Ya ? "face" : "junta"; Xa = Ya ? "amarracao-l" : null; }
return { x: Ia(Ta + Ua * (Va - (Wa === "junta" ? D : 0))), tipo: Wa, peca: Xa };
}
var La = Y.map(function (Qa) {
var Ra = Qa.k % 2, Sa = Qa.y, Ta = Qa.y + Qa.a, Ua = [], Va = [], Wa = [], Xa = Qa.k === Ga, Ya = [];
var Za = Ka(y.ini, Ra, false), _a = Ka(y.fim, Ra, true);
Ha.forEach(function (ab, bb) {
if (Math.min(Ta, ab.y1) - Math.max(Sa, ab.y0) > 0.015) { Va.push([Ia(ab.x0), Ia(ab.x1), "vao"]); Wa.push([Ia(ab.x0), Ia(ab.x1)]); Ua.push("v" + bb); }
if (ab.conc && Math.min(Ta, ab.conc.y1) - Math.max(Sa, ab.conc.y0) > 0.015) { Va.push([Ia(ab.conc.x0), Ia(ab.conc.x1), "vao"]); Wa.push([Ia(ab.conc.x0), Ia(ab.conc.x1)]); Ua.push("k" + bb); }
if (ab.verga === Qa || ab.contra === Qa) { var cb = ab.verga === Qa ? ab.ap.verga : ab.ap.contraverga; Wa.push([Ia(ab.x0 - cb), Ia(ab.x1 + cb)]); Ua.push("g" + bb); }
});
d(y.interrupcoes).forEach(function (ab) { if (ab.paridade == null || ab.paridade === Ra) Va.push([Ia(c(ab.x0)), Ia(c(ab.x1)), "junta"]); });
Va.sort(function (ab, bb) { return ab[0] - bb[0]; });
d(y.fixas).forEach(function (ab) { if (ab.paridade == null || ab.paridade === Ra) Ya.push(Ia(c(ab.x))); });
if (Xa) Ua.push("cinta");
var $a = da.itensDe(Za, _a, Va, Xa ? [] : Ya, Wa, ea);
if (Xa) $a.cobrir = Ya;
return { par: Ra, sig: Ua.join("+"), itens: $a.itens, cobrir: $a.cobrir };
});
var Ma = da.resolver(La, ea); fa = Ma.custo;
if (z.soCusto) return;
var Na = {};
Ma.fiadas.forEach(function (Qa, Ra) {
var Sa = Y[Ra], Ta = Sa.k === Ga, Ua = U.length;
Qa.pecas.forEach(function (Xa) {
var Ya = Xa.c / 1000, Za = Xa.papel === "cortado", _a = Za ? C : A.unidade(ea.ids[Xa.papel + "|" + Xa.c]);
qa(_a, Xa.papel, Xa.x / 1000, Sa.y, Ya, Sa.a, Sa, Za ? "comprimento" : null, Za && Ya <= (G - D) / 2 + i ? 0.5 : 1);
var $a = U[U.length - 1];
if (Za) ja.push({ fiada: Sa.k + 1, x: $a.x, comprimento: $a.c });
if (/^amarracao-l$/.test(Xa.papel)) $a.inv = Xa.ponta === "ini" ? false : (Xa.ponta === "fim" ? true : null);
});
for (var Va = Ua; Va < U.length; Va++) if (U[Va].inv === null) { U[Va].inv = na(U[Va], Sa.k - 1); U[Va].pano = true; }
if (Ta) for (Va = Ua; Va < U.length; Va++) la(U[Va], "cinta");
Qa.fora.forEach(function (Xa) {
ga.push({ fiada: Sa.k + 1, x0: f(Xa.x0 / 1000), x1: f(Xa.x1 / 1000), junta: Math.round(Xa.junta * 10) / 10, sobra: Math.round(Xa.sobra * 10) / 10 });
var Ya = Math.round(Xa.x0) + "|" + Math.round(Xa.x1), Za = Na[Ya] = Na[Ya] || { n: 0, t: Xa }; Za.n++;
});
var Wa = null;
La[Ra].itens.forEach(function (Xa) {
if (Wa && Xa.colado) { Wa.x1 = f(Xa.x1 / 1000); return; }
Wa = { x0: f(Xa.x0 / 1000), x1: f(Xa.x1 / 1000), y0: f(Sa.y - D), y1: f(Sa.y + Sa.a), k: Sa.k }; W.push(Wa);
});
});
Object.keys(Na).forEach(function (Qa) {
var Ra = Na[Qa].t, Sa = (Ra.x1 - Ra.x0) / 10;
T.push("Trecho de " + Sa.toFixed(1).replace(".", ",") + " cm a " + (Ra.x0 / 1000).toFixed(2).replace(".", ",") + " m do início: as juntas ficam com " + Ra.junta.toFixed(1).replace(".", ",") + " mm (o certo é 10 ± 3). Com " + (Sa - Ra.sobra / 10).toFixed(1).replace(".", ",") + " cm fecha.");
});
var Oa = {}, Pa = null;
U.slice().sort(function (Qa, Ra) { return Qa.k - Ra.k || Qa.x - Ra.x; }).forEach(function (Qa) {
if (Pa && Pa.k === Qa.k && Qa.x - Pa.x - Pa.c < 0.03) (Oa[Qa.k] = Oa[Qa.k] || []).push((Qa.x + Pa.x + Pa.c) / 2);
Pa = Qa;
});
Object.keys(Oa).forEach(function (Qa) { Oa[Qa].forEach(function (Ra) { if ((Oa[Qa - 1] || []).some(function (Sa) { return Math.abs(Sa - Ra) < 0.02; })) ha.push({ fiada: +Qa + 1, x: f(Ra) }); }); });
if (ha.length) T.push("Junta em cima de junta: " + ha.slice(0, 4).map(function (Qa) { return "fiada " + Qa.fiada + " a " + Qa.x.toFixed(2).replace(".", ",") + " m"; }).join("; ") + (ha.length > 4 ? " e mais " + (ha.length - 4) : "") + ". Acerte a medida da parede ou do vão.");
Ha.forEach(function (Qa, Ra) {
[["verga", Qa.verga, Qa.ap.verga, Qa.ap.fonteVerga], ["contraverga", Qa.contra, Qa.ap.contraverga, Qa.ap.fonteContra]].forEach(function (Sa) {
var Ta = Sa[1]; if (!Ta) return;
var Ua = Qa.x0 - Sa[2], Va = Qa.x1 + Sa[2], Wa = 1e9, Xa = -1e9;
U.forEach(function (Za) {
if (Za.k !== Ta.k || Za.x + Za.c <= Ua + 0.012 || Za.x >= Va - 0.012) return;
la(Za, Sa[0]); Wa = Math.min(Wa, Za.x); Xa = Math.max(Xa, Za.x + Za.c);
});
if (Xa < Wa) return;
if (Wa > Ua + 0.012 || Xa < Va - 0.012) T.push("Vão " + (Ra + 1) + ": a " + Sa[0] + " não tem os " + Math.round(Sa[2] * 100) + " cm de apoio de um dos lados (encosta na ponta da parede) — grauteie o encontro ou use pilarete.");
var Ya = { tipo: Sa[0], vao: Ra, x0: f(Wa), x1: f(Xa), y0: f(Ta.y), y1: f(Ta.y + Ta.a), modo: "canaleta", apoio: Sa[2], fonte: Sa[3], comprimento: f(Xa - Wa) };
if (Sa[0] === "verga" && Qa.x1 - Qa.x0 > 2.40) Ya.viga = true;
V.push(Ya);
});
if (Qa.conc) V.push({ tipo: "verga", vao: Ra, x0: Qa.conc.x0, x1: Qa.conc.x1, y0: Qa.conc.y0, y1: Qa.conc.y1, modo: "concreto", viga: true, apoio: f(Math.min(Qa.x0 - Qa.conc.x0, Qa.conc.x1 - Qa.x1)), fonte: "cálculo da viga de concreto", comprimento: f(Qa.conc.x1 - Qa.conc.x0) });
});
}
function la(Ga, Ha) {
if (Ha === "cinta") Ga.cinta = true; else { Ga.verga = Ha; Ga.cinta = false; }
Ga.graute = true; if (/canaleta/.test(Ga.papel)) return;
var Ia = L("canaleta-34"), Ja = null;
[P, Ia, Q].forEach(function (Ka) { if (Ka && !Ja && Math.abs(Ka.c - Ga.c) < 0.001) Ja = Ka; });
if (!Ja && P) { Ja = P; if (!Ga.corte) Ga.serrada = true; Ga.corte = Ga.corte || "comprimento"; }
if (!Ja) return;
Ga.u = Ja.id; Ga.papel = Ja === Q ? "meia-canaleta" : "canaleta-u"; delete Ga.inv;
}
function ma(Ga, Ha) { return A.geometria(Ga.u, { c: Ga.c, a: Ga.a, inv: Ha }).furos.map(function (Ia) { return [Ga.x + Ia.x, Ga.x + Ia.x + Ia.w]; }); }
function na(Ga, Ha) {
var Ia = []; U.forEach(function (Ka) { if (Ka.k === Ha && Ka.x < Ga.x + Ga.c && Ka.x + Ka.c > Ga.x && !Ka.graute) Ia = Ia.concat(ma(Ka, Ka.inv)); });
function Ja(Ka) { var La = 0; ma(Ga, Ka).forEach(function (Ma) { Ia.forEach(function (Na) { La += Math.max(0, Math.min(Ma[1], Na[1]) - Math.max(Ma[0], Na[0])); }); }); return La; }
return Ja(true) > Ja(false) + 1e-6;
}
function oa(Ga, Ha) {
if (!Ga || !Ga.tipo || Ga.tipo === "livre") return 0;
var Ia = c(Ga.t, I);
var Ja = (Ga.passa === "par" && Ha === 0) || (Ga.passa === "impar" && Ha === 1) || Ga.passa === "sempre";
return (Ja ? Ia / 2 : -Ia / 2) + c(Ga.d, 0);
}
function pa(Ga, Ha) {
if (!Ga || !Ga.tipo || Ga.tipo === "livre") return false;
return (Ga.passa === "par" && Ha === 0) || (Ga.passa === "impar" && Ha === 1) || Ga.passa === "sempre";
}
function qa(Ga, Ha, Ia, Ja, Ka, La, Ma, Na, Oa) {
U.push({ u: Ga.id, papel: Ha, x: f(Ia), y: f(Ja), c: f(Ka), a: f(La), l: Ga.l, k: Ma.k, corte: Na || null, consumo: Oa == null ? 1 : Oa });
if (Na) X++;
}
function ra() {
var Ga = [];
d(y.vaos).forEach(function (Ma, Na) {
var Oa = c(Ma.x0, 0), Pa = c(Ma.x1, 0), Qa = c(Ma.y0, 0), Ra = c(Ma.y1, 0);
if (!(Pa > Oa) || !(Ra > Qa)) return;
var Sa = Ma.tipo === "porta" || Qa < 0.05;
Ga.push({ x0: Oa, x1: Pa, y0: Qa, y1: Ra, tipo: "vao" });
var Ta = o(B, { x0: Oa, x1: Pa });
var Ua = (B.grupo === "concreto" || B.grupo === "ceramico_estrutural") ? "canaleta" : ((Pa - Oa) <= 1.5 ? "premoldada" : "moldada");
var Va = Ma.concreto ? c(Ma.concreto.h, 0) : 0;
if (Va > 0 && Ra < F - 0.05) {
var Wa = c(Ma.concreto.ap, 0), Xa = y.ini && y.ini.tipo && y.ini.tipo !== "livre" ? c(y.ini.t, I) / 2 : 0, Ya = y.fim && y.fim.tipo && y.fim.tipo !== "livre" ? c(y.fim.t, I) / 2 : 0;
var Za = { tipo: "verga", vao: Na, x0: f(Math.max(Oa - Wa, Xa)), x1: f(Math.min(Pa + Wa, E - Ya)), y0: f(Ra), y1: f(Math.min(F, Ra + Va)), modo: "concreto", viga: true, fonte: "cálculo da viga de concreto" };
Za.apoio = f(Math.min(Oa - Za.x0, Za.x1 - Pa)); Za.comprimento = f(Za.x1 - Za.x0); V.push(Za); Ga.push({ x0: Za.x0, x1: Za.x1, y0: Za.y0, y1: Za.y1, tipo: "verga" });
} else if (Ra < F - 0.02) {
var _a = null;
for (var $a = 0; $a < Y.length; $a++) { var ab = Y[$a].y + Y[$a].a; if (ab >= Ra + (Ua === "canaleta" ? Math.min(k, H) : k) - 1e-6) { _a = ab; break; } }
if (_a == null) _a = Math.min(F, Ra + k);
var bb = Oa - Ta.verga, cb = Pa + Ta.verga;
var db = -c(y.ini && y.ini.t, 0) / 2, eb = E + c(y.fim && y.fim.t, 0) / 2;
if (bb < db - 1e-6 || cb > eb + 1e-6) T.push("Vão " + (Na + 1) + ": a verga não tem os " + Math.round(Ta.verga * 100) + " cm de apoio de um dos lados (encosta na ponta da parede) — grauteie o encontro ou use pilarete.");
bb = Math.max(bb, db); cb = Math.min(cb, eb);
var fb = { tipo: "verga", vao: Na, x0: f(bb), x1: f(cb), y0: f(Ra), y1: f(_a), modo: Ua, apoio: Ta.verga, fonte: Ta.fonteVerga, comprimento: f(cb - bb) };
if ((Pa - Oa) > 2.40) { fb.viga = true; T.push("Vão " + (Na + 1) + " passa de 2,40 m: não é verga, é viga — calcule."); }
V.push(fb); Ga.push({ x0: fb.x0, x1: fb.x1, y0: fb.y0, y1: fb.y1, tipo: "verga" });
}
if (!Sa) {
var gb = null;
for (var hb = Y.length - 1; hb >= 0; hb--) { if (Y[hb].y <= Qa - k + 1e-6) { gb = Y[hb].y; break; } }
if (gb == null) gb = Math.max(0, Qa - k);
var ib = Math.max(Oa - Ta.contraverga, -c(y.ini && y.ini.t, 0) / 2), jb = Math.min(Pa + Ta.contraverga, E + c(y.fim && y.fim.t, 0) / 2);
var kb = { tipo: "contraverga", vao: Na, x0: f(ib), x1: f(jb), y0: f(gb), y1: f(Qa), modo: Ua === "canaleta" ? "canaleta" : "premoldada", apoio: Ta.contraverga, fonte: Ta.fonteContra, comprimento: f(jb - ib) };
V.push(kb); Ga.push({ x0: kb.x0, x1: kb.x1, y0: kb.y0, y1: kb.y1, tipo: "contraverga" });
}
});
function Ha(Ma, Na) {
if (!Na) return null;
if (Ma === "inteiro" && P && P.c === G) return P;
if (Ma === "meio" && Q) return Q;
return null;
}
function Ia(Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = U.length;
Ka(Ma, Na, Oa, Pa, Qa, Ra);
var Ta = U.length - Sa; if (Ta < 2) return;
var Ua = U[U.length - 1], Va = Na - (Ua.x + Ua.c);
if (Math.abs(Va) >= 1e-4 && Math.abs(Va) <= Math.max(i, (Ta - 1) * n) + 1e-6)
for (var Wa = 1; Wa < Ta; Wa++) U[Sa + Wa].x = f(U[Sa + Wa].x + Va * Wa / (Ta - 1));
Ja(Sa, Na);
}
function Ja(Ma, Na) {
for (var Oa = U.length - 1; Oa >= Ma; Oa--) {
var Pa = U[Oa], Qa = Pa.x + Pa.c - Na;
if (Qa <= 1e-4) continue;
var Ra = f(Na - Pa.x);
if (Ra < m - 1e-6) { U.splice(Oa, 1); continue; }
if (!Pa.corte) X++;
Pa.c = Ra; Pa.corte = Pa.corte ? (/comprimento/.test(Pa.corte) ? Pa.corte : "comprimento+" + Pa.corte) : "comprimento";
ja.push({ fiada: Pa.k + 1, x: f(Pa.x), comprimento: Ra });
}
}
function Ka(Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = Ma, Ta = Qa < H - 1e-4, Ua = 0;
var Va = Na - Ma;
if (Va < m) return;
function Wa() { return Math.max(i, (Ua + 1) * n); }
function Xa(cb) { return cb >= 0 ? cb <= Wa() + 1e-9 : -cb <= Math.max(i, Ua * n) + 1e-9; }
function Ya(cb, db, eb, fb, gb) {
var hb = Ha(db, Ra);
if (!hb && Ra && P && eb <= P.c + 1e-4) { hb = P; if (eb < P.c - 1e-4) fb = "comprimento"; }
var ib = hb || cb, jb = hb ? (hb === Q ? "meia-canaleta" : "canaleta-u") : db;
qa(ib, jb, Sa, Oa.y, eb, Qa, Oa, Ta ? (fb ? fb + "+altura" : "altura") : fb, gb);
if (hb) { U[U.length - 1].graute = true; U[U.length - 1].cinta = true; }
Sa += eb + D; Ua++;
}
function Za(cb) { return Xa((Na - Sa) - cb); }
if (Pa === "amarracao-l" && N && N.c <= Va + i) Ya(N, "amarracao-l", N.c);
else if (Pa === "meio") {
if (M && M.c <= Va + i) Ya(M, "meio", M.c);
else { var _a = f((G - D) / 2); if (_a <= Va + i) Ya(C, "meio-cortado", _a, "comprimento", 0.5); }
}
while (Sa + G <= Na + i || Za(G)) { Ya(C, "inteiro", G); if (Sa > Na + 1e-6) break; }
var $a = Na - Sa;
if ($a < m - 1e-6) {
if ($a > Wa() + 1e-6) T.push("Fiada " + (Oa.k + 1) + ": sobra de " + Math.round($a * 1000) + " mm vira junta mais grossa (enchimento de argamassa).");
return;
}
var ab = f((G - D) / 2);
if (M && Za(M.c)) { Ya(M, "meio", M.c); return; }
if (!M && Za(ab)) { Ya(C, "meio-cortado", ab, "comprimento", 0.5); return; }
if (M && $a > M.c + D) { Ya(M, "meio", M.c); $a = Na - Sa; if ($a < m - 1e-6) return; }
if (R && Za(R.c)) { Ya(R, "compensador", R.c); return; }
if (R && S && Xa($a - (R.c + D + S.c))) { Ya(R, "compensador", R.c); Ya(S, "compensador", S.c); return; }
if (S && Za(S.c)) { Ya(S, "compensador", S.c); return; }
if (R && $a > R.c + D + m) { Ya(R, "compensador", R.c); $a = Na - Sa; if ($a < m) return; }
$a = Na - Sa;
var bb = $a <= ab + i ? 0.5 : 1;
Ya(C, "cortado", $a, "comprimento", bb);
ja.push({ fiada: Oa.k + 1, x: f(Na - $a), comprimento: f($a) });
}
var La = Y.length ? Y[Y.length - 1].k : -1;
Y.forEach(function (Ma) {
var Na = Ma.k % 2;
var Oa = -oa(y.ini, Na) + (y.ini && y.ini.tipo && y.ini.tipo !== "livre" && !pa(y.ini, Na) ? D : 0);
var Pa = E + oa(y.fim, Na) - (y.fim && y.fim.tipo && y.fim.tipo !== "livre" && !pa(y.fim, Na) ? D : 0);
var Qa = Ma.y, Ra = Ma.y + Ma.a;
var Sa = K && Ma.k === La && Ma.cheia;
var Ta = Ga.filter(function (cb) { return cb.y0 < Ra - 1e-6 && cb.y1 > Qa + 1e-6; });
d(y.interrupcoes).forEach(function (cb) { if (cb.paridade == null || cb.paridade === Na) Ta.push({ x0: c(cb.x0), x1: c(cb.x1), y0: Qa, y1: Ra, tipo: "interrupcao" }); });
d(y.fixas).forEach(function (cb) {
if (cb.paridade != null && cb.paridade !== Na) return;
var db = cb.papel === "amarracao-t" ? O : null; if (!db) return;
if (Sa && P) return;
var eb = c(cb.x) - db.c / 2, fb = eb + db.c;
if (eb < Oa - 1e-6 || fb > Pa + 1e-6) return;
if (Ta.some(function (gb) { return gb.x0 < fb && gb.x1 > eb; })) return;
qa(db, "amarracao-t", eb, Ma.y, db.c, Ma.a, Ma, null, 1);
Ta.push({ x0: eb - D, x1: fb + D, y0: Qa, y1: Ra, tipo: "fixa" });
});
var Ua = [Oa, Pa];
Ta.forEach(function (cb) { if (cb.x0 > Oa && cb.x0 < Pa) Ua.push(cb.x0); if (cb.x1 > Oa && cb.x1 < Pa) Ua.push(cb.x1); });
Ua.sort(function (cb, db) { return cb - db; });
var Va = [];
for (var Wa = 0; Wa < Ua.length - 1; Wa++) {
var Xa = Ua[Wa], Ya = Ua[Wa + 1]; if (Ya - Xa < 1e-5) continue;
var Za = (Xa + Ya) / 2;
var _a = Ta.filter(function (cb) { return cb.x0 <= Za && cb.x1 >= Za; });
var $a = p(Qa, Ra, _a);
var ab = $a.map(function (cb) { return f(cb[0]) + "-" + f(cb[1]); }).join("|");
var bb = Va[Va.length - 1];
if (bb && bb.chave === ab && Math.abs(bb.x1 - Xa) < 1e-5) bb.x1 = Ya;
else Va.push({ x0: Xa, x1: Ya, livres: $a, chave: ab });
}
Va.forEach(function (cb, db) {
cb.livres.forEach(function (eb) {
var fb = eb[1] - eb[0];
if (fb < 0.04) return;
var gb = Math.abs(cb.x0 - Oa) < 1e-5 && Ma.cheia !== undefined;
var hb;
if (gb) hb = pa(y.ini, Na) ? "amarracao-l" : (y.ini && y.ini.tipo && y.ini.tipo !== "livre" ? "inteiro" : (Na ? "meio" : "inteiro"));
else hb = Na ? "meio" : "inteiro";
var ib = { k: Ma.k, y: eb[0] };
Ia(cb.x0, cb.x1, ib, hb, fb, Sa && Math.abs(fb - H) < 1e-4);
W.push({ x0: f(cb.x0), x1: f(cb.x1), y0: f(eb[0] - D), y1: f(eb[1]), k: Ma.k });
});
});
});
V.forEach(function (Ma) {
if (Ma.modo !== "canaleta") return;
Y.forEach(function (Na) {
var Oa = Math.max(Na.y, Ma.y0), Pa = Math.min(Na.y + Na.a, Ma.y1);
if (Pa - Oa < 0.04) return;
var Qa = Ma.x0, Ra = P || C, Sa = 0, Ta = U.length;
while (Qa + Ra.c <= Ma.x1 + i) { Sa++; qa(Ra, "canaleta-u", Qa, Oa, Ra.c, Pa - Oa, Na, Pa - Oa < H - 1e-4 ? "altura" : null, 1); U[U.length - 1].graute = true; U[U.length - 1].verga = Ma.tipo; Qa += Ra.c + D; }
var Ua = Ma.x1 - Qa;
if (Ua >= m) { var Va = Q && (Ua - Q.c >= 0 ? Ua - Q.c <= Math.max(i, (Sa + 1) * n) : Q.c - Ua <= Math.max(i, Sa * n)) ? Q : Ra; qa(Va, Va === Q ? "meia-canaleta" : "canaleta-u", Qa, Oa, Va === Q ? Q.c : Ua, Pa - Oa, Na, Va === Q ? null : "comprimento", 1); U[U.length - 1].graute = true; U[U.length - 1].verga = Ma.tipo; }
var Wa = U.length - Ta, Xa = U[U.length - 1], Ya = Wa ? Ma.x1 - (Xa.x + Xa.c) : 0;
if (Wa > 1 && Ya < -1e-4 && -Ya <= Math.max(i, (Wa - 1) * n) + 1e-6) for (var Za = 1; Za < Wa; Za++) U[Ta + Za].x = f(U[Ta + Za].x + Ya * Za / (Wa - 1));
if (Wa) Ja(Ta, Ma.x1);
W.push({ x0: f(Ma.x0), x1: f(Ma.x1), y0: f(Oa - D), y1: f(Pa), k: Na.k });
});
});
}
var sa = null;
if (K && d(y.apoios).length) ta();
function ta() {
var Ga = q(A, B, I), Ha = {};
var Ia = d(y.apoios).map(function (Ja) { return { x0: Ja.x0 <= 0.001 ? -1e9 : Ja.x0, x1: Ja.x1 >= E - 0.001 ? 1e9 : Ja.x1, lado: Ja.lado, base: Ja.base, topo: Ja.topo, de: Ja }; });
Ia.forEach(function (Ja) {
var Ka = U.filter(function (Na) { var Oa = Na.x + Na.c / 2; return Na.cinta && Na.papel !== "canaleta-j" && Oa >= Ja.x0 && Oa <= Ja.x1; }).sort(function (Na, Oa) { return Na.x - Oa.x; });
var La = [], Ma = null;
Ka.forEach(function (Na) {
if (Ma && Na.y === Ma.y && Na.x - Ma.x1 <= 0.05) { Ma.pecas.push(Na); Ma.x1 = Na.x + Na.c; }
else { Ma = { x0: Na.x, x1: Na.x + Na.c, y: Na.y, k: Na.k, pecas: [Na] }; La.push(Ma); }
});
La.forEach(function (Na) {
var Oa = s(Ga, Na.y, Ja);
if (!Oa) { Ha[Math.round((Ja.topo - Ja.base) * 1000) / 10] = 1; return; }
if (ea && Na.pecas.every(function (Xa) { return Xa.c <= Oa.c + 0.001; })) {
Na.pecas.forEach(function (Xa) {
Xa.u = Oa.id; Xa.papel = "canaleta-j"; Xa.lado = Ja.lado; Xa.a = f(Oa.a);
if (Xa.c < Oa.c - 0.001) { if (!Xa.corte) Xa.serrada = true; Xa.corte = Xa.corte || "comprimento"; } else { delete Xa.serrada; Xa.corte = null; }
});
sa = sa || { unidade: Oa.id, nome: Oa.nome, propria: Oa.familia === B.id, m: 0 };
sa.m = f(sa.m + (Na.x1 - Na.x0));
return;
}
Na.pecas.forEach(function (Xa) { if (Xa.corte && !Xa.serrada) X--; U.splice(U.indexOf(Xa), 1); });
var Pa = Na.x0, Qa = U.length, Ra = { k: Na.k };
function Sa(Xa, Ya) { qa(Oa, "canaleta-j", Pa, Na.y, Xa, Oa.a, Ra, Ya, 1); var Za = U[U.length - 1]; Za.graute = true; Za.cinta = true; Za.lado = Ja.lado; Pa += Xa + D; }
while (Pa + Oa.c <= Na.x1 + i) Sa(Oa.c, null);
var Ta = Na.x1 - Pa, Ua = U.length - Qa, Va = Ta + D;
if (Ta >= m && !(Ua > 1 && Va <= (Ua - 1) * n + 1e-6)) Sa(Ta, "comprimento");
else if (Ua > 1 && Math.abs(Va) > 1e-4) for (var Wa = 1; Wa < Ua; Wa++) U[Qa + Wa].x = f(U[Qa + Wa].x + Va * Wa / (Ua - 1));
sa = sa || { unidade: Oa.id, nome: Oa.nome, propria: Oa.familia === B.id, m: 0 };
sa.m = f(sa.m + (Na.x1 - Na.x0));
});
});
Object.keys(Ha).forEach(function (Ja) {
T.push(Ga.length
? "Laje de borda de " + String(Ja).replace(".", ",") + " cm no topo: nenhuma canaleta J de " + Math.round(I * 100) + " cm fecha essa altura. A cinta ficou em canaleta U — conferir o arremate da borda."
: "Laje de borda no topo: o catálogo não tem canaleta J para este bloco de " + String(Math.round(I * 1000) / 10).replace(".", ",") + " cm. A cinta ficou em canaleta U — conferir o arremate da borda.");
});
}
if (ja.length) T.push("Fora de modulação: " + ja.length + " peça(s) cortada(s) no comprimento (a parede ou o vão não é múltiplo de " + Math.round((G + D) * 100) + " cm). Ajuste a medida ou aceite o corte.");
var ua = {}, va = {};
U.forEach(function (Ga) {
var Ha = ua[Ga.u] || (ua[Ga.u] = { unidade: Ga.u, nome: A.unidade(Ga.u).nome, inteiras: 0, cortadas: 0, consumo: 0, sinapi: A.unidade(Ga.u).sinapi || null });
if (Ga.corte) Ha.cortadas++; else Ha.inteiras++;
Ha.consumo += Ga.consumo;
va[Ga.papel] = (va[Ga.papel] || 0) + 1;
});
Object.keys(ua).forEach(function (Ga) { ua[Ga].consumo = e(ua[Ga].consumo); });
var wa = 0;
U.forEach(function (Ga) { wa += Ga.c * Math.min(Ga.a, H) * Ga.l; });
var xa = 0;
W.forEach(function (Ga) { xa += (Ga.x1 - Ga.x0) * (Ga.y1 - Ga.y0) * (I - 2 * l); });
var ya = Math.max(0, xa - wa * (I - 2 * l) / I);
var za = E * F, Aa = 0;
d(y.vaos).forEach(function (Ga) { Aa += Math.max(0, c(Ga.x1) - c(Ga.x0)) * Math.max(0, Math.min(F, c(Ga.y1)) - Math.max(0, c(Ga.y0))); });
var Ba = 0, Ca = { verga: 0, contraverga: 0, cinta: 0 };
U.forEach(function (Ga) {
if (!Ga.graute) return;
var Ha = A.geometria(Ga.u, { c: Ga.c, a: Ga.a }), Ia = Ha && Ha.furos.filter(function (Ka) { return Ka.canal; })[0];
if (!Ia) return;
var Ja = Ia.w * Ia.h * Ia.d;
Ba += Ja; Ca[Ga.cinta ? "cinta" : (Ga.verga === "contraverga" ? "contraverga" : "verga")] += Ja;
});
var Da = 0;
U.forEach(function (Ga) { var Ha = A.geometria(Ga.u, { c: Ga.c, a: Ga.a }); Da += Ha ? Ha.triangulos : 12; });
Da += W.length * 12 + V.filter(function (Ga) { return Ga.modo !== "canaleta"; }).length * 12;
var Ea = b("AlvTela", "./alvtela.js"), Fa = Ea ? Ea.daParede({ L: E, H: F, junta: D, l: I, fiadas: Y, telas: y.telas, vaos: y.vaos, juntasPrumo: ha }) : [];
return {
ok: true, id: y.id, familia: B.id, telas: Fa, funcao: B.funcao, rotulo: B.rotulo,
L: f(E), H: f(F), junta: D, modulo: { h: f(G + D), v: f(J) }, espessura: I,
fiadas: Y.map(function (Ga) { return { k: Ga.k, y: f(Ga.y), a: f(Ga.a), cheia: Ga.cheia }; }),
pecas: U, vergas: V, argamassa: W, encunhamento: ba,
porUnidade: ua, porPapel: va, cortes: X, foraModulacao: ja,
areaBruta: f(za), areaVaos: f(Aa), areaLiquida: f(za - Aa),
argamassaM3: f(ya), grauteM3: f(Ba),
grauteM3Por: { verga: f(Ca.verga), contraverga: f(Ca.contraverga), cinta: f(Ca.cinta) },
canaletaJ: sa, triangulos: Da, avisos: T, custo: fa, juntasFora: ga, juntasPrumo: ha, enchimentos: ia
};
}
function u(y, z) {
z = z || {};
var A = g(); if (!y || !y.ok || !A) return { ok: false, linhas: [], detalhamento: [] };
var B = A.familia(y.familia), C = z.base || {}, D = z.analitico || {};
var E = d(z.servicosParede).map(function (ca) { var da = C[String(ca.codigo)]; return { codigo: String(ca.codigo || ""), desc: (da && da.descricao) || String(ca.descricao || "") }; });
var F = E.some(function (ca) { return /^ALVENARIA/i.test(ca.desc); });
var G = E.some(function (ca) { return /^VERGA/i.test(ca.desc); });
var H = E.some(function (ca) { return /^CONTRAVERGA/i.test(ca.desc); });
var I = E.some(function (ca) { return /ENCUNHAMENTO/i.test(ca.desc); });
var J = [], K = [];
function L(ca, da, ea, fa) {
var ga = ca ? C[String(ca)] : null;
if (!ca || !ga) { J.push({ codigo: ca || "", descricao: ea, unidade: "", quantidade: f(da), status: "pendente", papel: ea, motivo: fa || (ca ? "código " + ca + " não está na base" : "sem composição SINAPI para esta família") }); return; }
J.push({ codigo: String(ca), descricao: ga.descricao, unidade: ga.unidade, quantidade: f(da), status: "ok", papel: ea, custoUnitario: ga.custoUnitario, total: Math.round(ga.custoUnitario * da * 100) / 100 });
}
var M = B.comp;
if (z.classe && B.compPorClasse && B.compPorClasse[String(z.classe)]) M = B.compPorClasse[String(z.classe)];
if (F) K.push("A parede já tem composição de alvenaria (" + E.filter(function (ca) { return /^ALVENARIA/i.test(ca.desc); }).map(function (ca) { return ca.codigo; }).join(", ") + "): a do assentamento NÃO entra de novo.");
else L(M, y.areaLiquida, "alvenaria (m²)", (B.conferir || [])[0]);
var N = B.espCm <= 10 ? 10 : (B.espCm <= 15 ? 15 : 20);
var O = A.VERGA_SINAPI;
var P = 0, Q = 0, R = {};
var S = 0;
y.vergas.forEach(function (ca) {
if (ca.modo === "concreto") { S += ca.comprimento; return; }
var da = ca.modo === "canaleta" ? "canaleta" : (ca.tipo === "verga" ? (ca.vaoLargo ? "moldada" : ca.modo) : "premoldada");
var ea = (O[da] || O.premoldada)[ca.tipo][N];
var fa = ca.tipo + "|" + ea;
R[fa] = R[fa] || { cod: ea, tipo: ca.tipo, m: 0 };
R[fa].m += ca.comprimento;
if (ca.tipo === "verga") P += ca.comprimento; else Q += ca.comprimento;
});
var T = B.funcao === "estrutural";
var U = A.GRAUTE_SINAPI || { verga: "89995", cinta: "89995", contraverga: "89994" };
if (T) {
var V = y.grauteM3Por || { verga: 0, contraverga: 0, cinta: 0 };
var W = (G ? 0 : V.verga) + V.cinta, X = H ? 0 : V.contraverga;
if (W > 0) L(U.verga, W, "graute de verga e cinta superior (m³)");
if (X > 0) L(U.contraverga, X, "graute de contraverga (m³)");
if (W > 0 || X > 0) J.push({ codigo: "", descricao: "armadura de verga, contraverga e cinta (kg pelo projeto — SINAPI 89999/89998 por diâmetro)", unidade: "KG", quantidade: 0, status: "pendente", papel: "armadura (kg)", motivo: "a bitola e o número de barras vêm do projeto estrutural" });
} else Object.keys(R).forEach(function (ca) {
var da = R[ca];
if (da.tipo === "verga" && G) return;
if (da.tipo === "contraverga" && H) return;
L(da.cod, da.m, da.tipo + " (m)");
});
if (S > 0) K.push("Viga de concreto sobre vão (" + S.toFixed(2).replace(".", ",") + " m): concreto, fôrma e aço estão no caderno de montagem.");
if (G && P) K.push("A parede já tem verga no orçamento: a do assentamento não entra de novo.");
if (H && Q) K.push("A parede já tem contraverga no orçamento: a do assentamento não entra de novo.");
if (y.encunhamento && B.funcao === "vedacao" && !I) L(A.ENCUNHAMENTO_SINAPI, y.encunhamento.comprimento, "encunhamento (m)");
var Y = b("AlvTela", "./alvtela.js"), Z = D[String(M)], _ = Z ? d(Z.insumos).some(function (ca) { return /^TELA DE A.O SOLDADA.*ALVENARIA/i.test(ca.descricao); }) : (B.funcao === "vedacao" && B.grupo !== "tijolo_macico");
if (Y) Y.resumo(y.telas).forEach(function (ca) { if (_ && !ca.rolo) K.push(ca.n + " telas de amarração: já contadas na composição da alvenaria."); else L(ca.cod, ca.rolo ? ca.m2 : ca.m, "tela de amarração (" + (ca.rolo ? "m²" : "m") + ")"); });
var $ = D[String(M)];
var aa = Object.keys(y.porUnidade).map(function (ca) {
var da = y.porUnidade[ca], ea = null;
if ($ && da.sinapi) $.insumos.forEach(function (ga) { if (String(ga.codigo) === String(da.sinapi)) ea = ga.coeficiente; });
var fa = y.pecas.filter(function (ga) { return ga.u === ca && ga.verga; }).length;
return { unidade: da.unidade, nome: da.nome, sinapi: da.sinapi, inteiras: da.inteiras, cortadas: da.cortadas, consumo: da.consumo,
naVerga: fa, coefSinapiM2: ea, previstoSinapi: ea != null ? e(ea * y.areaLiquida) : null,
incluidaEm: fa === da.inteiras + da.cortadas ? "verga/contraverga (composição por metro)" : (F ? "composição de alvenaria da parede" : (M || "pendente")) };
});
var ba = 0; J.forEach(function (ca) { if (ca.total) ba += ca.total; });
return { ok: true, linhas: J, detalhamento: aa, total: Math.round(ba * 100) / 100, avisos: K,
argamassaM3: y.argamassaM3, grauteM3: y.grauteM3,
regra: T
? "estrutural: a composição por m² JÁ conta blocos, canaletas e argamassa; à parte só o graute (m³) das canaletas de verga, contraverga e cinta e a armadura (kg, pelo projeto)"
: "a composição por m² JÁ conta blocos e argamassa de assentamento: as unidades são detalhamento, sem preço; verga, contraverga e encunhamento são composições por metro, à parte" };
}
var v = { triangulosParede: 400000, triangulosCena: 2500000, distanciaDetalhe: 18, pecasCena: 60000 };
function w(y, z) {
var A = {}; Object.keys(y).forEach(function (C) { A[C] = y[C]; });
A.H = Math.max(0.41, Math.min(c(y.H, 0), 0.41)); A.apoios = [];
A.vaos = d(y.vaos).map(function (C) { return { tipo: "porta", x0: C.x0, x1: C.x1, y0: 0, y1: 1 }; });
var B = t(A, { junta: z && z.junta, soCusto: true });
return B && B.ok ? Math.min(1e6, B.custo) : 0;
}
var x = { paginar: t, custo: w, orcamento: u, canaletasJ: q, TETO: v, TOL: i, ENCUNHAMENTO: j, RECUO_JUNTA: l };
a.AlvAssentamento = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
