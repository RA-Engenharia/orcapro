/*RA:3077731119d6e847415d15d587dfac62:bc4c75d3d2a8dd37c2505b4c2da2e585*/
(function (a) {
"use strict";
function b(O, P) { if (a[O]) return a[O]; if (typeof require === "function") { try { return require(P); } catch (Q) {} } return null; }
function c() { return b("PerfisAco", "./perfisaco.js"); }
function d() { return b("AcoDimLivre", "./acodimlivre.js"); }
function e() { return b("MetalNosTubo", "./metalnostubo.js"); }
function f() { return b("AcoResolverLivre", "./acoresolverlivre.js"); }
function g() { return b("MetalCriar", "./metalcriar.js"); }
function h(O) { return Array.isArray(O) ? O : []; }
function i(O, P) { if (O === null || O === undefined || O === "") return P; var Q = Number(O); return isFinite(Q) ? Q : P; }
function j(O) { return O == null ? "" : String(O); }
function k(O) { return O == null ? O : JSON.parse(JSON.stringify(O)); }
function l(O, P) { if (O == null || !isFinite(O)) return "—"; P = P == null ? 2 : P; return (Math.round(O * Math.pow(10, P)) / Math.pow(10, P)).toFixed(P).replace(".", ","); }
var m = 5;
var n = 0, o = null;
var p = ["6,35", "8", "9,53"];
var q = { tipo: 1, ifc: 1, b2: 1, metal: 1, cx: 1, cy: 1, cz: 1, comprimento: 1, altura: 1, espessura: 1, rotY: 1, volume: 1, massa: 1, area: 1, medidas: 1 };
function r(O, P) {
var Q = g(); if (!Q || !O) return { erro: "motor das peças (js/metalcriar.js) não carregou" };
if ((O.tipo === "pilar" || O.tipo === "viga") && !O.metal) {
var R = c(), S = R && R.paraPerfil ? R.paraPerfil(P) : null; if (!S) return { erro: P + " sem perfil no catálogo" };
var T = k(O); T.perfil = S; T.material = "aco"; return { caixa: T };
}
var U = Q.perfilCat(P); if (!U) return { erro: P + " não é desenhável no 3D" };
var V = Q.editar(O, { cat: U }); if (!V || V.erro || !V.caixa) return { erro: (V && V.erro) || "troca recusada" };
var W = k(V.caixa);
Object.keys(O).forEach(function (X) { if (!q[X] && !(X in W)) W[X] = k(O[X]); });
["lig", "soldadaEm", "solda", "nome", "calc"].forEach(function (X) { if (O.metal && O.metal[X] != null && W.metal[X] == null) W.metal[X] = k(O.metal[X]); });
W.id = O.id;
return { caixa: W };
}
function s(O) { var P = O && O.metal; return P && P.perfil ? j(P.perfil.cat || P.perfil.nome || "") : j(O && O.perfil || ""); }
function t(O) {
var P = g(), Q = null; try { Q = P && P.linhaAtual ? P.linhaAtual(O) : null; } catch (S) { Q = null; }
var R = function (S) { return S ? S.map(function (T) { return Math.round(T * 1000); }).join(",") : ""; };
return [j(O && O.metal && O.metal.papel), j(O && (O.metal && O.metal.nome || O.nome)), Q ? R(Q.a) + ";" + R(Q.b) : j(O && O.id)].join("|");
}
function u(O, P) {
var Q = k(O), R = [], S = h(Q.caixas), T = {};
S.forEach(function (Z, _) { if (Z) T[String(Z.id)] = _; });
h(P.trocas).forEach(function (Z) {
var _ = T[String(Z.peca)]; if (_ == null) { R.push("peça " + Z.peca + " não está no modelo"); return; }
var $ = r(S[_], Z.para); if ($.erro) { R.push(Z.peca + ": " + $.erro); return; }
S[_] = $.caixa;
});
if (h(P.novas).length || P.estado) {
var U = f(), V = { id: P.solId || "auto", novas: P.novas, estado: P.estado };
var W = U ? U.aplicarNaEntrada({ caixas: S, ids: Q.ids, apoios: Q.apoios, ligacoes: Q.ligacoes }, V) : { erro: "resolver não carregou" };
if (W.erro && !W.entrada) R.push(W.erro);
if (W.entrada) {
var X = {}; S.forEach(function (Z) { if (Z) X[String(Z.id)] = true; });
var Y = {}; W.entrada.caixas.forEach(function (Z) { if (Z && !X[String(Z.id)]) { var _ = String(o()); Y[String(Z.id)] = _; Z.id = _; } });
S = W.entrada.caixas; Q.ids = Array.isArray(W.entrada.ids) ? W.entrada.ids.map(function (Z) { return Y[String(Z)] || Z; }) : W.entrada.ids; Q.apoios = W.entrada.apoios; Q.ligacoes = W.entrada.ligacoes;
}
}
Q.caixas = S;
Q.fixos = h(Q.fixos).concat(h(P.fixos).map(String)).filter(function (Z, _, $) { return $.indexOf(Z) === _; });
return { entrada: Q, erros: R };
}
function v(O) {
if (!O || O.ok !== true) return { ok: false, falhas: Infinity, nv: Infinity, peso: Infinity, aprovado: false };
return { ok: true, falhas: i(O.falhas, 0), nv: h(O.naoVerificados).length, peso: i(O.peso, 0), aprovado: !!O.aprovado };
}
function w(O, P) {
var Q = v(O), R = v(P);
if (!R.ok) return !Q.ok && false;
if (!Q.ok) return true;
if (Q.falhas > R.falhas) return true;
if (Q.falhas < R.falhas) return false;
if (Q.nv > R.nv) return true;
if (Q.nv < R.nv) return false;
if (Q.aprovado && !R.aprovado) return false;
return Q.peso > R.peso + 0.5 && !Q.aprovado;
}
function x(O) {
var P = {}, Q = {};
h(O && O.modelo && O.modelo.pecas).forEach(function (R) { P[String(R.id)] = R; });
h(O && O.modelo && O.modelo.membros).forEach(function (R) { Q[String(R.id)] = R; });
return { pecas: P, membros: Q };
}
function y(O, P) {
var Q = d(), R = c(), S = R && R.obter(O); if (!Q || !Q.familia || !S) return [];
return Q.familia(O).map(function (T) { return R.obter(T); }).filter(function (T) { return T && T.nome !== S.nome && i(T.massa, 0) > i(S.massa, 0) && (!P || P(T)); })
.sort(function (T, U) { return i(T.massa, 0) - i(U.massa, 0); }).map(function (T) { return T.nome; });
}
function z(O) { if (!O || !/^tubo/.test(O.forma)) return true; var P = i(O.t, 0), Q = Math.max(i(O.h, 0), i(O.b, 0), i(O.d, 0)); return P >= 2.5 - 1e-9 && Q / P <= (O.forma === "tubo-circ" ? 50 : 35) + 1e-9; }
function A(O) {
var P = c(), Q = P && P.obter(O), R = y(O, z); if (!Q) return R.slice(0, 40);
var S = R.filter(function (T) { var U = P.obter(T); return U && Math.abs(i(U.h, 0) - i(Q.h, 0)) < 1e-6 && Math.abs(i(U.b, 0) - i(Q.b, 0)) < 1e-6 && Math.abs(i(U.d, 0) - i(Q.d, 0)) < 1e-6; });
return S.concat(R.filter(function (T) { return S.indexOf(T) < 0; })).slice(0, 40);
}
function B(O) { return O.tipo + ":" + O.peca + "→" + O.para; }
function C(O) {
var P = h(O && O.novas).map(function (R) { return [R.a, R.b].map(function (S) { return h(S).map(function (T) { return Math.round(i(T, 0) * 1000); }).join(","); }).sort().join("~"); });
var Q = h(O && O.trocas).map(function (R) { return String(R.peca) + ">" + j(R.para); });
return "mecanismo:" + (O && O.id) + (P.length || Q.length ? "@" + P.concat(Q).sort().join("|") : "");
}
function D(O) {
var P = j(O).replace(/"/g, "").trim(), Q = /^M(\d+)/.exec(P), R = 0, S = false; if (Q) return +Q[1];
P.split(/[ .]/).forEach(function (T) { var U = /^(\d+)\/(\d+)$/.exec(T); if (U) { R += +U[1] / +U[2]; S = true; } else if (/^\d+$/.test(T)) { R += +T; S = true; } });
return S ? R * 25.4 : 0;
}
function E(O, P) {
var Q = [], R = O && O.ligDim && O.ligDim.modelo && O.ligDim.modelo.placas; if (!R) return Q;
var S = {};
h(P && P.caixas).forEach(function (T) {
var U = T && T.ligInfo && T.ligInfo.ligDim; if (!U || U.tipo !== "placa" || S[U.chave]) return;
var V = R[U.chave]; if (!V) return; S[U.chave] = true;
var W = i(U.t, 0) < i(V.t, 0) - 1e-9 || i(U.nChumb, 0) < i(V.nChumb, 0) || i(U.ancoragem, 0) < i(V.ancoragem, 0) - 1e-9 || D(U.parafuso) < D(V.parafuso) - 1e-6;
if (W) Q.push({ peca: String(T.id), chave: U.chave, texto: "placa " + l(i(U.t, 0) * 1000, 1) + " mm no modelo, o cálculo pede " + l(i(V.t, 0) * 1000, 1) + " mm, " + V.nChumb + " × " + V.parafuso });
});
return Q;
}
function F(O, P) {
var Q = k(O), R = {}, S = {}, T = [];
h(P && P.fixos).forEach(function (U) { S[String(U)] = true; });
h(P && P.caixas).forEach(function (U) { if (U && U.tipo === "metal" && U.metal && U.metal.kind === "perfil") R[t(U)] = U; });
Q.caixas = h(Q.caixas).map(function (U) {
var V = U && R[t(U)]; if (!V) return U;
if (S[String(V.id)]) T.push(String(U.id));
var W = s(V); if (!W || W === s(U)) return U;
var X = r(U, W); return X.erro ? U : X.caixa;
});
Q.fixos = T; if (P && P.otimizar != null) Q.otimizar = P.otimizar;
return Q;
}
function G(O, P, Q, R) {
var S = { trocas: [], novas: [], estado: null, fixos: [], ligacoes: false }, T = [], U = {};
function V(za, Aa, Ba, Ca, Da, Ea) {
var Fa = { tipo: za, peca: String(Aa), de: Ba, para: Ca };
if (Q[B(Fa)] || U[Fa.peca]) return false;
U[Fa.peca] = true; S.trocas.push({ peca: Fa.peca, para: Ca }); if (Ea) S.fixos.push(Fa.peca);
T.push({ tipo: za, texto: Da, peca: Fa.peca, de: Ba, para: Ca, sig: B(Fa) }); return true;
}
if (!O || O.ok !== true) {
var W = h(O && O.problemas)[0], X = f();
var Y = W ? h(W.solucoes).filter(function (za) { return X && X.TESTAVEIS[za.id] && !Q[C(za)]; }) : [];
if (W && Y.length) {
var Z = k(P); Z.otimizar = false;
var _ = R.resolver ? R.resolver(Z, Y) : X.resolver(Z, Y, { limiteMs: 60000 });
var $ = _ && _.proposta ? Y.filter(function (za) { return za.id === _.proposta; })[0] : null;
if ($) {
if (h($.novas).length) S.novas = k($.novas);
var aa = X.estadoDe($); if (aa) S.estado = aa;
h($.trocas).forEach(function (za) { S.trocas.push({ peca: String(za.peca), para: za.para }); });
S.solId = $.id;
T.push({ tipo: "mecanismo", texto: "Mecanismo: " + String($.texto).split(" — ")[0] + " (testada: a análise fecha" + (_.porque ? "; " + String(_.porque).split(".")[0] : "") + ")", sig: C($), pecas: h(W.pecas) });
}
}
return { lote: S, itens: T };
}
var ba = x(O), ca = c();
var da = f();
if (!O.aprovado && da && da.diagonaisSemPar && !Q["x-incompleto"]) {
var ea = []; try { ea = da.diagonaisSemPar(O.modelo); } catch (za) { ea = []; }
if (ea.length) {
var fa = da.solucoesMecanismo(O.modelo, "").solucoes.filter(function (za) { return da.LOCAIS[za.id] && !Q[C(za)]; });
var ga = k(P); ga.otimizar = false;
var ha = fa.length ? (R.resolver ? R.resolver(ga, fa) : da.resolver(ga, fa, { limiteMs: 60000 })) : null;
var ia = ha && ha.proposta ? fa.filter(function (za) { return za.id === ha.proposta; })[0] : null;
if (ia) {
if (h(ia.novas).length) S.novas = k(ia.novas);
h(ia.trocas).forEach(function (za) { S.trocas.push({ peca: String(za.peca), para: za.para }); U[String(za.peca)] = true; });
S.solId = ia.id;
T.push({ tipo: "mecanismo", texto: "X incompleto (" + ea.length + " diagonal(is) de barra redonda sem par): " + String(ia.texto).split(" — ")[0].split(". ")[0], sig: C(ia), pecas: ea.map(function (za) { return za.peca; }) });
}
}
}
var ja = [];
Object.keys(O.pecas || {}).forEach(function (za) { var Aa = O.pecas[za]; if (Aa && Aa.mudou && Aa.para) ja.push({ peca: String(za), para: Aa.para, de: Aa.de, membro: Aa.membro }); });
var ka = e();
if (O.nosTubo && (O.nosTubo.reprovados || O.nosTubo.naoVerificados) && ka && ka.precisa) {
var la = ka.precisa(O, { candidatos: A, proibido: function (za, Aa) { return !!Q[B({ tipo: "no-tubo", peca: za, para: Aa })]; } });
h(la.trocas).forEach(function (za) { V("no-tubo", za.peca, za.de, za.para, "Nó de tubo " + za.nos.slice(0, 3).join(", ") + (za.nos.length > 3 ? "…" : "") + ": " + (za.papel === "alma" ? "barra da alma " : "banzo ") + za.de + " → " + za.para + " (" + za.motivo + ")", true); });
}
var ma = b("MetalTuboU", "./metaltubou.js");
if (ma && typeof ma.trocasDeParede === "function") {
var na = null, oa = [];
try {
na = (O.nosTubo && O.nosTubo.tuboU) || O.tuboU || (typeof ma.verificar === "function" ? ma.verificar(O) : O);
var pa = ma.trocasDeParede(na) || {}, qa = {};
oa = Array.isArray(pa) ? pa : Object.keys(pa).map(function (za) {
var Aa = ba.membros[String(za)], Ba = Aa ? String(Aa.peca) : null, Ca = na && na.trocas && na.trocas[za];
if (!Ba || qa[Ba]) return null; qa[Ba] = true;
return { peca: Ba, para: pa[za], motivo: Ca ? (Ca.obrigatoria ? "reprovada na ponta; só passa trocando a parede" : "parede maior pesa menos que as chapas (+" + Ca.dPesoBarra + " kg)") : "" };
});
} catch (za) { oa = []; }
oa.forEach(function (za) {
if (!za || za.peca == null || !za.para) return;
var Aa = ba.pecas[String(za.peca)], Ba = za.de || (Aa ? Aa.cat : "");
if (!ca || !ca.obter(za.para) || Ba === za.para || Q[B({ tipo: "tubo-u", peca: String(za.peca), para: za.para })]) return;
V("tubo-u", za.peca, Ba, za.para, "Ponta de tubo soldada no U: " + Ba + " → " + za.para + (za.motivo ? " (" + j(za.motivo).slice(0, 90) + ")" : ""), true);
});
try {
var ra = typeof ma.trocasDeU === "function" ? ma.trocasDeU(na) : {}, sa = {};
Object.keys(ra).forEach(function (za) {
var Aa = ba.membros[String(za)], Ba = Aa ? String(Aa.peca) : null; if (!Ba) return;
var Ca = ca && ca.obter(ra[za]), Da = sa[Ba]; if (!Ca) return;
if (!Da || i(Ca.A, 0) > i(Da.q.A, 0)) sa[Ba] = { q: Ca, tr: na.trocasU[za] };
});
Object.keys(sa).forEach(function (za) {
var Aa = ba.pecas[za], Ba = Aa ? Aa.cat : "", Ca = sa[za].q.nome, Da = sa[za].tr;
if (Ba === Ca || Q[B({ tipo: "u-coluna", peca: za, para: Ca })]) return;
V("u-coluna", za, Ba, Ca, "U da coluna recebendo tubos: " + Ba + " → " + Ca + " (" + j(Da && Da.motivo).slice(0, 110) + ")", true);
});
} catch (za) { }
}
if (O.nosChapa && O.nosChapa.reprovados && ca) {
var ta = {};
h(O.nosChapa.nos).filter(function (za) { return !za.ok; }).forEach(function (za) { h(za.barras).forEach(function (Aa) { var Ba = /ch ([\d,]+)$/.exec(j(Aa.perfil)); if (Ba) ta[Ba[1]] = true; }); });
Object.keys(ta).forEach(function (za) {
var Aa = p.indexOf(za), Ba = Aa >= 0 ? p[Aa + 1] : null; if (!Ba) return;
h(P.caixas).forEach(function (Ca) {
var Da = s(Ca), Ea = /^(2L .* ch )([\d,]+)$/.exec(Da); if (!Ea || Ea[2] !== za) return;
var Fa = Ea[1] + Ba; if (!ca.obter(Fa)) return;
V("no-chapa", Ca.id, Da, Fa, "Nó com chapa: chapa de nó " + za + " → " + Ba + " mm (" + O.nosChapa.reprovados + " nó(s) reprovado(s); " + j(O.nosChapa.pior && O.nosChapa.pior.governante).slice(0, 80) + ")", true);
});
});
}
var ua = {}; h(P.fixos).forEach(function (za) { ua[String(za)] = true; });
var va = {}; Object.keys(O.membros || {}).forEach(function (za) { var Aa = O.membros[za]; if (Aa && Aa.ok === false) va[za] = Aa; });
h(O.servico).forEach(function (za) { if (za && za.razao > 1 && !va[za.membro]) va[za.membro] = { governante: "deslocamento", razao: za.razao }; });
Object.keys(va).forEach(function (za) {
var Aa = va[za];
var Ba = ba.membros[String(za)], Ca = Ba ? String(Ba.peca) : null; if (!Ca || !ua[Ca]) return;
var Da = ba.pecas[Ca], Ea = Da ? Da.cat : null; if (!Ea) return;
var Fa = y(Ea, z).filter(function (La) { return !Q[B({ tipo: "barra-fixa", peca: Ca, para: La })]; }); if (!Fa.length) return;
var Ga = c(), Ha = Ga && Ga.obter(Ea), Ia = i(Aa.razao, 1), Ja = /desloc|flecha|ELS/i.test(j(Aa.governante));
var Ka = (Ha && Ia > 1 ? Fa.filter(function (La) { var Ma = Ga.obter(La); return Ma && (Ja ? i(Ma.Ix, 0) >= i(Ha.Ix, 0) * Ia / 0.95 : i(Ma.Wx, 0) >= i(Ha.Wx, 0) * Ia / 0.95); })[0] : null) || Fa[0];
V("barra-fixa", Ca, Ea, Ka, "Barra " + za + " (subida pelo nó) reprova como barra (" + j(Aa.governante) + " " + l(Aa.razao, 2) + "): " + Ea + " → " + Ka, true);
});
if (O.ligDim && O.ligDim.reprovados) {
h(O.ligDim.ligacoes).filter(function (za) { return !za.ok && za.tipo !== "almaU"; }).forEach(function (za) {
var Aa = za.membro != null ? ba.membros[String(za.membro)] : null, Ba = za.peca != null ? String(za.peca) : (Aa ? String(Aa.peca) : null); if (!Ba) return;
var Ca = ba.pecas[Ba], Da = Ca ? Ca.cat : null; if (!Da) return;
var Ea = y(Da).filter(function (Fa) { return !Q[B({ tipo: "ligacao", peca: Ba, para: Fa })]; })[0]; if (!Ea) return;
V("ligacao", Ba, Da, Ea, j(za.nome) + ": a ligação não passa na peça (" + j(za.governante).slice(0, 90) + ") — perfil " + Da + " → " + Ea, true);
});
}
var wa = h(O.ligacoesDesatualizadas).length, xa = h(O.naoVerificados).some(function (za) { return /Ligações desatualizadas|Ligações da tipologia/.test(za.tema); });
var ya = E(O, P);
if ((wa || xa || ya.length) && O.ligDim && O.ligDim.modelo && R.ligacoes && !Q["ligacoes:" + wa + ":" + ya.length]) {
S.ligacoes = true;
T.push({ tipo: "ligacoes", texto: "Ligações: parafusos, placas de base e chumbadores dimensionados (NBR 8800) postos no modelo" + (wa ? " (" + wa + " desatualizada(s))" : "") + (ya.length ? " — " + ya.length + " placa(s) de base no modelo abaixo do calculado (" + ya[0].texto + ")" : ""), sig: "ligacoes:" + wa + ":" + ya.length, pecas: ya.map(function (za) { return za.peca; }) });
}
return { lote: S, itens: T, barras: ja };
}
var H = [
[/rodas|ponte rolante|rolamento|fadiga/i, "Falta a carga das rodas da ponte rolante", "As reações das rodas (máxima, mínima, transversal e longitudinal) vêm do fabricante da ponte. Sem elas a viga de rolamento, os consoles e a fadiga não são verificados. Peça ao fabricante e informe na tipologia."],
[/vibra/i, "Vibração do piso do mezanino não verificada", "O cálculo não confere a vibração do piso (NBR 8800, Anexo L). Confira à parte ou aumente a rigidez das vigas do piso antes de emitir."],
[/shed|telhado m[uú]ltiplo|MÚLTIPLO|geminad/i, "Vento do telhado em shed fora da NBR 6123 do sistema", "O telhado múltiplo (shed/geminado) pede as Tabelas 7 e 8 da NBR 6123, que não estão no motor. O vento dessa cobertura precisa ser verificado à parte."],
[/cone de arrancamento|fretagem|pedestal/i, "Cone de arrancamento dos chumbadores: é projeto de fundação", "O bloco/pedestal, o cone de arrancamento do concreto e a armadura de fretagem são do projeto de fundação, com as reações do memorial. A NBR 8800 não trata isso."],
[/m[ií]sula/i, "Mísula cônica não verificada", "O cálculo usa a mísula em degraus (a menor altura de cada trecho). A mísula cônica precisa de verificação à parte."],
[/perfil U \(chapa de nó\)|soldadas no U/i, "Tubos soldados no U da coluna sem verificação da solda", "As pontas de tubo soldadas no U da coluna treliçada não têm verificação automática da chapa de nó e da solda. Use o sistema em cantoneira (verificado) ou dimensione esse nó à parte."],
[/sobreposto|λov|sobreposi/i, "Nó de tubo com sobreposição fora da faixa de validade", "As barras da alma se sobrepõem pouco no banzo (fora de 25 a 100 %). Mude a geometria da treliça (afastar as barras ou aumentar a sobreposição) — trocar o perfil não resolve."],
[/esbeltez equivalente|5\.3\.4\.4/i, "Esbeltez equivalente da cantoneira simples à parte", "A cantoneira ligada por uma aba tem uma conta complementar (NBR 8800, 5.3.4.4) que sai à parte e não aprova sozinha."],
[/alma do U simples|excentricidade/i, "Nó da alma na alma do U simples", "A excentricidade entre os eixos e a solda das barras da alma no U simples não é verificada pelo motor."],
[/cpe m[eé]dio/i, "Vento local nas terças de borda", "As terças/travessas nas faixas de borda ficaram sem o cpe médio da NBR 6123. Desenhe as terças de borda pela tipologia ou confira à parte."],
[/vento/i, "Vento não verificado", "Falta o vento da NBR 6123 (local da obra ou fechamento das faces). Complete os dados do vento no passo 1."],
[/fck/i, "Falta o fck da fundação", "A placa de base engastada precisa do fck do concreto da fundação. Informe no passo 1."]
];
function I(O, P, Q) {
var R = j(O) + " " + j(P);
for (var S = 0; S < H.length; S++) if (H[S][0].test(R)) return { titulo: H[S][1], texto: H[S][2] + (Q ? " " + Q : "") };
return { titulo: j(O) || "Pendência do cálculo", texto: j(P).slice(0, 400) };
}
function J(O, P) { var Q = x(O), R = []; h(P).forEach(function (S) { var T = Q.membros[String(S)]; var U = T ? String(T.peca) : null; if (U && R.indexOf(U) < 0) R.push(U); }); return R; }
function K(O, P) {
var Q = [], R = {};
function S(ea) { var fa = ea.titulo; if (R[fa]) return; R[fa] = true; ea.tipo = ea.tipo || "autocorrigir"; ea.gravidade = ea.gravidade || "aviso"; ea.solucoes = ea.solucoes || [{ id: "sem-acao", texto: "sem correção automática: " + (ea.oque || "resolva como diz o texto e calcule de novo") }]; Q.push(ea); }
if (!O || O.ok !== true) {
var T = h(O && O.problemas)[0] || {};
S({ gravidade: "erro", titulo: T.mecanismo ? "A estrutura vira mecanismo e nenhuma solução automática fecha a análise" : "O cálculo não fechou", texto: j(T.texto || (O && O.motivo)).slice(0, 500), pecas: h(T.pecas), no: T.no, oque: "trave o plano indicado (contraventamento) ou ligue as peças soltas" });
return Q;
}
h(O.naoVerificados).forEach(function (ea) {
var fa = I(ea.tema, ea.motivo), ga = [];
if (/tubo/i.test(ea.tema) && O.nosTubo) ga = J(O, h(O.nosTubo.nos).filter(function (ha) { return !ha.ok; }).map(function (ha) { return ha.banzo; }));
S({ titulo: fa.titulo, texto: fa.texto, tema: ea.tema, pecas: ga });
});
h(O.ligDim && O.ligDim.pendencias).forEach(function (ea) { var fa = I("", ea); S({ titulo: fa.titulo, texto: fa.texto }); });
var U = Object.keys(O.membros || {}).filter(function (ea) { return O.membros[ea] && O.membros[ea].ok === false; });
var V = h(O.servico).filter(function (ea) { return ea && ea.razao > 1; });
if (V.length) S({ gravidade: "erro", titulo: V.length + " deslocamento(s) acima do limite", texto: "Flecha/deslocamento passa do limite em " + V.slice(0, 5).map(function (ea) { return ea.membro + " (" + l(ea.razao, 2) + ")"; }).join("; ") + ". A autocorreção não chegou a um perfil da família que passe dentro das voltas: aumente a rigidez (perfil maior ou de outra família, contraventamento ou apoio) e calcule de novo.", pecas: J(O, V.map(function (ea) { return ea.membro; })) });
var W = U.length + V.length, X = h(O.avisos);
var Y = O.estabilidadeGlobal;
if (Y && Y.ok === false) { W++; S({ gravidade: "erro", titulo: Y.classe === "instavel" ? "Estabilidade global reprovada (2ª ordem não converge)" : "Estrutura de grande deslocabilidade", texto: j(Y.texto).slice(0, 400) || "A estabilidade global não atende.", oque: "aumente a rigidez lateral: pilares maiores, bases engastadas, ligações rígidas ou contraventamento" }); }
var Z = X.filter(function (ea) { return /^REPROVA: λcr/.test(ea); })[0];
if (Z) { W++; S({ gravidade: "erro", titulo: "Carga acima da crítica de flambagem global (λcr < 1)", texto: Z.slice(0, 400), oque: "contravente, engaste as bases ou aumente os perfis" }); }
if (O.escadaTrava && O.escadaTrava.texto) { W++; S({ gravidade: "erro", titulo: "A escada está travando a estrutura", texto: j(O.escadaTrava.texto).slice(0, 400), oque: "desenhe o contraventamento que trava o plano sem contar com a escada" }); }
if (O.nosTubo && O.nosTubo.reprovados) { W += O.nosTubo.reprovados; var _ = h(O.nosTubo.nos).filter(function (ea) { return !ea.ok && h(ea.bloqueante).length; }); if (_.length) S({ gravidade: "erro", titulo: _.length + " nó(s) de tubo reprovado(s) fora da validade da fórmula", texto: "O nó não tem fórmula na NBR 16239 com a geometria de agora (" + _.slice(0, 3).map(function (ea) { return ea.no + " (" + j(ea.banzoPerfil) + "): " + j(h(ea.bloqueante)[0]); }).join("; ") + ") — trocar o perfil não resolve.", pecas: J(O, _.map(function (ea) { return ea.banzo; })), oque: "mude a geometria do nó (afastar ou sobrepor as barras) ou use o sistema em cantoneira" }); }
var $ = O.nosTubo && O.nosTubo.tuboU;
if ($ && $.reprovados) {
var T = h($.pontas).filter(function (ea) { return ea.ok === false && !ea.naoVerificado; }), aa = {};
T.forEach(function (ea) { var fa = j(ea.governante); aa[fa] = (aa[fa] || 0) + 1; });
var ba = h($.semTrocaU), ca = ba.length ? " U da coluna: " + ba.slice(0, 2).map(function (ea) { return ea.perfil + " — " + ea.motivo; }).join("; ") + "." : "";
S({ gravidade: "erro", titulo: $.reprovados + " ponta(s) de tubo soldada(s) no U da coluna que não passa(m)", texto: "Nenhuma correção (solda maior, enrijecedores, chapa com parafusos, parede maior do tubo ou U maior da coluna) resolve: " + Object.keys(aa).slice(0, 3).map(function (ea) { return aa[ea] + "× " + ea; }).join("; ") + (T[0] ? " (ex.: " + T[0].perfil + " no " + T[0].UPerfil + ", nó " + T[0].no + ")" : "") + "." + ca, pecas: J(O, T.map(function (ea) { return ea.U; }).concat(T.map(function (ea) { return ea.barra; }))), oque: "aumente a espessura do U da coluna ou use o sistema em cantoneira" });
}
if (O.nosChapa && O.nosChapa.reprovados) W += O.nosChapa.reprovados;
if (O.ligDim && O.ligDim.reprovados) W += O.ligDim.reprovados;
if (i(O.falhas, 0) > W) S({ gravidade: "erro", titulo: (O.falhas - W) + " verificação(ões) não atende(m) sem classificação", texto: "O cálculo conta " + O.falhas + " falha(s) e a autocorreção explicou " + W + ". As que sobram: " + (X.filter(function (ea) { return /REPROVA|não atende/i.test(ea); }).slice(0, 3).join(" | ").slice(0, 400) || "veja os avisos do memorial") + "." });
if (U.length) S({ gravidade: "erro", titulo: U.length + " barra(s) sem perfil que passe na família", texto: "Nenhum perfil maior da mesma família resolve: " + U.slice(0, 6).map(function (ea) { return ea + " (" + j(O.membros[ea].governante) + " " + l(O.membros[ea].razao, 2) + ")"; }).join("; ") + ". Troque a família do perfil (ex.: tubo maior, W) ou mude a geometria.", pecas: J(O, U), oque: "escolha outra família de perfil nas Propriedades" });
if (O.nosTubo && O.nosTubo.reprovados) { var da = h(O.nosTubo.nos).filter(function (ea) { return !ea.ok && !h(ea.bloqueante).length; }); if (da.length) S({ gravidade: "erro", titulo: da.length + " nó(s) de tubo sem perfil da família que passe", texto: "Nenhum tubo maior da família faz o nó passar (" + da.slice(0, 3).map(function (ea) { return ea.no + ": " + j(ea.governante) + " " + l(ea.razao, 2); }).join("; ") + "). Use um banzo de outra série/largura ou o sistema em cantoneira.", pecas: J(O, da.map(function (ea) { return ea.banzo; })) }); }
if (O.nosChapa && O.nosChapa.reprovados) S({ gravidade: "erro", titulo: O.nosChapa.reprovados + " nó(s) com chapa reprovado(s) mesmo com a chapa mais grossa", texto: j(O.nosChapa.resumo).slice(0, 300), pecas: [] });
if (O.ligDim && O.ligDim.reprovados) S({ gravidade: "erro", titulo: O.ligDim.reprovados + " ligação(ões) que não passa(m)", texto: h(O.ligDim.ligacoes).filter(function (ea) { return !ea.ok; }).slice(0, 4).map(function (ea) { return ea.nome + ": " + ea.governante; }).join("; "), pecas: h(O.ligDim.ligacoes).filter(function (ea) { return !ea.ok && ea.peca != null; }).map(function (ea) { return String(ea.peca); }) });
h(P).forEach(function (ea) { S(ea); });
return Q;
}
function L(O, P) {
O = O || {}; P = P || {};
var Q = Math.max(1, Math.min(10, i(P.voltas, m))), R = Date.now(), S = typeof O.calcular === "function" && O.calcular.length >= 2;
o = typeof O.novoId === "function" ? O.novoId : function () { return "auto-" + Date.now().toString(36) + "-" + (++n); };
var T = k(O.entrada || {}); if (P.otimizar !== false) T.otimizar = true; T.fixos = h(T.fixos).slice();
var U = { ok: true, convergiu: false, voltas: 0, aplicadas: [], pendencias: [], resultado: null, entrada: null, relatorio: [], tempoMs: 0, cancelado: false, tempos: [] };
var V = null, W = null, X = {}, Y = {}, Z = [], _ = false, $ = null;
function aa(ia, ja) { if (O.progresso) try { O.progresso({ volta: U.voltas, de: Q, etapa: ia, texto: ja || ia }); } catch (ka) {} }
function ba(ia) { U.relatorio.push(ia); }
function ca(ia, ja) {
var ka = Date.now(), la = function (na) { U.tempos.push({ volta: U.voltas, calculoMs: Date.now() - ka, rodadas: na && na.tempos ? na.tempos.rodadas : null, rodadasMs: na && na.tempos ? na.tempos.rodadasMs : null }); ja(na); };
aa("calculo", "Volta " + U.voltas + " de " + Q + ": calculando (barras, nós, ligações)");
if (S) { O.calcular(ia, la); return; }
var ma; try { ma = O.calcular(ia); } catch (na) { ma = { ok: false, motivo: "erro no cálculo: " + (na && na.message) }; }
la(ma);
}
function da() {
if (_) return; _ = true;
var ia = V ? V.r : null;
U.resultado = ia; U.entrada = V ? V.ent : T;
U.convergiu = !!(ia && ia.ok && ia.aprovado);
U.pendencias = U.convergiu ? [] : K(ia, Z);
U.tempoMs = Date.now() - R;
ba(U.convergiu ? "Aprovado em " + U.voltas + " volta(s), " + U.aplicadas.length + " correção(ões) aplicada(s)." : "Parou em " + U.voltas + " volta(s): " + U.pendencias.length + " pendência(s) sem correção automática.");
aa("fim", U.convergiu ? "Aprovado" : "Pendências");
$ = U;
if (P.aoFim) try { P.aoFim(U); } catch (ja) {}
}
var ea = false, fa = false;
function ga() {
if (O.cancelado && O.cancelado()) { U.cancelado = true; ba("Cancelado na volta " + U.voltas + "."); return da(); }
U.voltas++;
if (ea && T.otimizar) { ea = false; fa = true; var ia = k(T); ia.otimizar = false; ca(ia, ha); return; }
ea = false; fa = false;
ca(T, ha);
}
function ha(ia) {
if (O.cancelado && O.cancelado()) { U.cancelado = true; ba("Cancelado na volta " + U.voltas + "."); return da(); }
if (fa) {
fa = false;
var ja = ia && ia.ok && (Object.keys(ia.membros || {}).some(function (Aa) { return ia.membros[Aa] && ia.membros[Aa].ok === false; }) || h(ia.servico).some(function (Aa) { return Aa && Aa.razao > 1; }) || (ia.estabilidadeGlobal && ia.estabilidadeGlobal.ok === false));
if (!ia || !ia.ok || ja) { ba("Volta " + U.voltas + ": a conferência sem o otimizador reprovou barra — recalcula com o otimizador."); ca(T, ha); return; }
ba("Volta " + U.voltas + ": só as ligações mudaram — conferência numa rodada, sem refazer o otimizador.");
}
if (V && W && w(ia, V.r)) {
var ka = v(V.r), la = v(ia);
ba("Volta " + U.voltas + ": o lote anterior piorou (" + (la.ok ? la.falhas + " falha(s), " + la.nv + " não verificado(s), " + l(la.peso, 0) + " kg" : "a análise não fecha") + " contra " + ka.falhas + " falha(s), " + ka.nv + " não verificado(s), " + l(ka.peso, 0) + " kg) — desfeito.");
W.itens.forEach(function (Aa) { Y[Aa.sig] = true; });
U.aplicadas = U.aplicadas.filter(function (Aa) { return Aa.lote !== W.n; });
T = k(V.ent); ia = V.r; W = null;
} else {
V = { r: ia, ent: T };
if (W) ba("Volta " + U.voltas + ": recalculado — " + (ia && ia.ok ? (ia.aprovado ? "APROVADO" : i(ia.falhas, 0) + " falha(s), " + h(ia.naoVerificados).length + " não verificado(s)") + ", " + l(i(ia.peso, 0), 0) + " kg" : "a análise não fecha"));
else ba("Volta " + U.voltas + ": " + (ia && ia.ok ? (ia.aprovado ? "APROVADO" : i(ia.falhas, 0) + " falha(s), " + h(ia.naoVerificados).length + " não verificado(s)") + ", " + l(i(ia.peso, 0), 0) + " kg" : "a análise não fecha — " + j(ia && ia.motivo).slice(0, 120)));
W = null;
}
if (ia && ia.ok && ia.aprovado && !(ia.ligDim && O.ligacoes && E(ia, T).length && !Y["ligacoes:0:" + E(ia, T).length])) {
var ma = G(ia, T, Y, O).barras || [];
if (ma.length) { var na = u(T, { trocas: ma }); T = na.entrada; V.ent = T; U.aplicadas.push({ tipo: "barra", lote: 0, texto: ma.length + " barra(s) com o perfil mais leve que passa (otimizador)", n: ma.length }); }
return da();
}
if (U.voltas >= Q) { ba("Limite de " + Q + " voltas."); return da(); }
aa("classificar", "Volta " + U.voltas + " de " + Q + ": escolhendo as correções");
var oa = G(ia, T, Y, O);
var pa = oa.barras || [];
var qa = pa.filter(function (Aa) { return !oa.lote.trocas.some(function (Ba) { return Ba.peca === Aa.peca; }); });
if (!oa.itens.length && qa.length && ia && ia.ok && i(ia.falhas, 0) > 0 && !X["so-otimizador:" + U.voltas]) {
X["so-otimizador:" + U.voltas] = true;
var ra = u(T, { trocas: qa }); T = ra.entrada; W = { n: U.aplicadas.length + 1, itens: [] };
U.aplicadas.push({ tipo: "barra", lote: W.n, volta: U.voltas, texto: qa.length + " barra(s) com o perfil mais leve que passa (otimizador)", n: qa.length });
ba("Volta " + U.voltas + ": só as trocas do otimizador (" + qa.length + ") — recalcula com elas.");
if (S) setTimeout(ga, 0); else ga(); return;
}
if (!oa.itens.length) {
if (qa.length) { var sa = u(T, { trocas: qa }); T = sa.entrada; V.ent = T; }
ba("Volta " + U.voltas + ": nada mais com correção automática.");
return da();
}
var ta = oa.itens.map(function (Aa) { return Aa.sig; }).sort().join(" ");
if (X[ta]) { ba("Volta " + U.voltas + ": a mesma correção de novo (" + oa.itens[0].texto.slice(0, 80) + ") — não converge, para."); return da(); }
X[ta] = true;
var ua = { trocas: qa.map(function (Aa) { return { peca: Aa.peca, para: Aa.para }; }).concat(oa.lote.trocas), novas: oa.lote.novas, estado: oa.lote.estado, solId: oa.lote.solId, fixos: oa.lote.fixos };
var va = u(T, ua), wa = va.entrada;
if (va.erros.length) ba("Volta " + U.voltas + ": não aplicado — " + va.erros.slice(0, 3).join("; "));
if (oa.lote.ligacoes) {
aa("ligacoes", "Volta " + U.voltas + " de " + Q + ": pondo as ligações dimensionadas no modelo");
var xa = null, ya = Date.now(); try { xa = O.ligacoes(ia, wa); } catch (Aa) { xa = null; ba("Ligações: " + (Aa && Aa.message)); }
if (U.tempos.length) U.tempos[U.tempos.length - 1].ligacoesMs = Date.now() - ya;
if (xa && xa.entrada) wa = xa.entrada; else { oa.itens = oa.itens.filter(function (Aa) { return Aa.tipo !== "ligacoes"; }); Z.push({ titulo: "Ligações do modelo sem atualização automática", texto: "O dimensionamento das ligações (parafusos, placas, chumbadores) não pôde ir para o modelo: use \"Atualizar parafusos, placas e chumbadores no modelo\"." }); }
}
ea = oa.itens.length > 0 && oa.itens.every(function (Aa) { return Aa.tipo === "ligacoes"; }) && !h(oa.lote.novas).length && !oa.lote.estado && !oa.lote.trocas.length;
var za = U.aplicadas.length + 1;
W = { n: za, itens: oa.itens };
oa.itens.forEach(function (Aa) { U.aplicadas.push({ tipo: Aa.tipo, lote: za, volta: U.voltas, texto: Aa.texto, peca: Aa.peca, de: Aa.de, para: Aa.para, pecas: Aa.pecas }); });
if (qa.length) U.aplicadas.push({ tipo: "barra", lote: za, volta: U.voltas, texto: qa.length + " barra(s) com o perfil mais leve que passa (otimizador)", n: qa.length });
ba("Volta " + U.voltas + ": lote com " + oa.itens.length + " correção(ões)" + (qa.length ? " + " + qa.length + " troca(s) do otimizador" : "") + " — " + oa.itens.slice(0, 4).map(function (Aa) { return Aa.texto; }).join(" | ").slice(0, 400));
T = wa;
if (S) setTimeout(ga, 0); else ga();
}
ga();
return S ? null : $;
}
function M(O, P, Q) {
var R = {}, S = {}, T = [];
h(O).forEach(function (U) { if (U) R[String(U.id)] = U; });
h(P).forEach(function (U) { if (U) S[String(U.id)] = U; });
Object.keys(R).forEach(function (U) { if (!S[U]) T.push({ op: "apagar", id: U }); });
Object.keys(S).forEach(function (U) {
if (!R[U]) { T.push({ op: "criar", id: U, caixa: S[U] }); return; }
if (JSON.stringify(R[U]) === JSON.stringify(S[U])) return;
if (S[U].tipo === "metal") T.push({ op: "metalAjustar", id: U, caixa: S[U] });
else if (S[U].perfil !== R[U].perfil) T.push({ op: "ajustar", id: U, campos: { perfil: S[U].perfil, material: S[U].material || "aco" } });
});
if (!T.length) return null;
return { op: "lote", id: String(typeof Q === "function" ? Q() : "auto-" + Date.now()), origem: "metal-calc-autocorrigir", pedido: "Calcular e corrigir", ops: T };
}
var N = { rodar: L, classificar: G, pendencias: K, piora: w, aplicar: u, trocarCaixa: r, chave: t, loteModelo: M, reaplicar: F, placasFinas: E, simples: I, VOLTAS: m, FOLGAS_2L: p };
a.AcoAutoCorrigir = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
