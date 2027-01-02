/*RA:7cb9fee5672bf68303365745e61d989b:2fe7b1f46c59d5be13ce581a52ed031f*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
function c(r) { return Array.isArray(r) ? r : []; }
function d(r, s) { var t = Number(r); return r != null && r !== "" && isFinite(t) ? t : s; }
var e = { tubo: "#e6e4dc", conexao: "#ebe7dd", anel: "#1d1f21", caixa: "#66758a", cesto: "#23272b", tampa: "#26292c", sombra: "#1a1b1c" };
var f = [[/^inox/i, "#c9ced2", 0.9, 0.28], [/cromad/i, "#d9dde0", 1, 0.12], [/metal preto|grafite/i, "#33373b", 0.5, 0.4], [/borracha|preto/i, "#1d1f21", 0, 0.8], [/vidro/i, "#2a3138", 0.1, 0.1], [/cinza escuro/i, "#4a4e52", 0.3, 0.5], [/laca|branco|pvc/i, "#f2f3f1", 0, 0.35]];
var g = 50;
function h(r) {
var s = r.valores || {}, t = {}; c(r.conectores).forEach(function (A) { t[A.id] = A; }); if (!t.entrada || !t.saida) return null;
var u = d(s.Prolongador, 0), v = d(s.Corpo_diametro, d(s.Diametro, 0.3)), w = d(s.Tampa_esp, 0.05), x = d(s.Corpo_altura, d(s.Altura, 0.4)), y = -w - u, z = y - x;
return { D: v, yT: y, yB: z, Gt: w, pl: u, ent: t.entrada, sai: t.saida, tampa: d(s.Tampa_lado, v + 0.05), aba: d(s.Porta_tampa_lado, d(s.Tampa_lado, v + 0.05) * 1.11), dnE: d(t.entrada.dn, 75), dnS: d(t.saida.dn, 100) };
}
function i(r, s, t) {
var u = r.v, v = r.f, w = 72, x = 24, y = 0, z, A, B, C = []; for (B = 0; B < v.length; B++) C.push([u[v[B][0]], u[v[B][1]], u[v[B][2]]]);
for (z = 0; z < x; z++) {
var D = t + (s - t) * (z + 0.5) / x, E = [], F = 0;
C.forEach(function (K) { var L = [], M; for (M = 0; M < 3; M++) { var N = K[M], O = K[(M + 1) % 3]; if ((N[1] > D) !== (O[1] > D)) { var P = (D - N[1]) / (O[1] - N[1]); L.push([N[0] + (O[0] - N[0]) * P, N[2] + (O[2] - N[2]) * P]); } } if (L.length === 2) E.push(L); });
for (A = 0; A < w; A++) {
var G = 2 * Math.PI * (A + 0.37) / w, H = Math.cos(G), I = Math.sin(G), J = Infinity;
E.forEach(function (K) { var L = K[1][0] - K[0][0], M = K[1][1] - K[0][1], N = H * M - I * L; if (Math.abs(N) < 1e-9) return; var O = (K[0][0] * M - K[0][1] * L) / N, P = (K[0][0] * I - K[0][1] * H) / N; if (O > 1 && P >= -1e-6 && P <= 1 + 1e-6 && O < J) J = O; });
if (J < Infinity) F += J * J * Math.PI / w;
}
y += F * (s - t) / x;
}
return y / 1e6;
}
function j(r) {
var s = b("BimInst", "./biminst.js"), t = b("HidGeo", "./biminstgeo.js"), u = b("HidCaixaFoto", "./hidcaixafoto.js"), v = b("HidSimCaixa", "./hidsimcaixa.js"), w = b("HidPecaFoto", "./hidpecafoto.js");
var x = r.cenario, y = r.estado, z = { ok: true, malhas: [], avisos: [], geo: null }, A = c(y.familias).filter(function (wa) { return String(wa.id) === x.caixa.id; })[0];
var B = r.avaliarFam(A.famId, A.tipoId, A.inst || {}), C = B && h(B); if (!C) return { ok: false, motivo: "Esta caixa não tem a entrada e a saída cadastradas na família: não há como cortá-la no eixo." };
var D = x.caixa.rotY, E = Math.cos(D), F = Math.sin(D);
function G(wa) { return [x.caixa.x + wa[0] * E + wa[2] * F, x.caixa.y + wa[1], x.caixa.z - wa[0] * F + wa[2] * E]; }
var H = C.sai.x - C.ent.x, I = C.sai.z - C.ent.z, J = Math.sqrt(H * H + I * I); if (J < 0.05) return { ok: false, motivo: "A entrada e a saída desta caixa estão do mesmo lado: o corte no eixo não mostra o caminho da água." };
H /= J; I /= J; var K = [H * E + I * F, 0, -H * F + I * E], L = [-K[2], 0, K[0]];
z.eixo = K; z.normal = L; z.origem = G([0, 0, 0]);
var M = C.D / 2, N = C.ent.y, O = C.sai.y, P = C.ent.x * H + C.ent.z * I, Q = C.sai.x * H + C.sai.z * I, R = u.raioBoca ? u.raioBoca : function (wa) { return wa / 2 - 2.7; };
var S = [{ papel: "saida", dn: C.dnS, ponta: [Math.max(Q, M + 0.03) * 1000, O * 1000, 0], eixo: [1, 0, 0] }, { papel: "entrada", dn: C.dnE, ponta: [Math.min(P, -M - 0.03) * 1000, N * 1000, 0], eixo: [-1, 0, 0] }];
[1, -1].forEach(function (wa) { S.push({ papel: "lateral", dn: g, ponta: [0, N * 1000, wa * (M * 1000 + 30)], eixo: [0, 0, wa] }); });
var T = u.detalhar(function () { return u.gordura({ D: C.D * 1000, topo: C.yT * 1000, base: C.yB * 1000, nivel: 0, bocas: S }); }), U = u.FORMA.parede / 1000;
function V(wa) { var xa = [], ya; for (ya = 0; ya < wa.length; ya += 3) xa.push(n(z.origem[0] + wa[ya] * K[0] + wa[ya + 2] * L[0]), n(z.origem[1] + wa[ya + 1]), n(z.origem[2] + wa[ya] * K[2] + wa[ya + 2] * L[2])); return xa; }
function W(wa, xa, ya, za, Aa) { if (!wa || !wa.f.length) return; var Ba = w.vincar(wa, 34); z.malhas.push({ papel: xa, id: x.caixa.id, cor: ya, pos: V(Ba.pos), idx: c(Ba.idx).slice(), corte: za ? { p: z.origem, n: L } : null, mov: Aa }); }
W(T.corpo, "caixa", e.caixa, true); W(T.bocais, "caixa", e.caixa, true); W(T.aneis, "anel", e.anel, true);
var X = v.pecas({ R: (M - U) * 1000, yE: N * 1000, rE: R(C.dnE), yS: O * 1000, rS: R(C.dnS), base: C.yB * 1000 + U * 1000, lado: C.tampa * 1000, raio50: R(g) });
W(X.sifao, "sifao", e.caixa, true); W(X.plugue, "plugue", e.caixa, true); W(X.cega, "cega", e.caixa, true); W(X.cesto, "cesto", e.cesto, true, "cesto"); W(X.alca, "alca", e.cesto, true, "cesto");
z.cesto = { pino: X.alca.pino / 1000, aro: X.medidas.yAro / 1000, fundo: X.medidas.yFundo / 1000, r: X.medidas.rAro / 1000 };
var Y = u.detalhar(function () { return u.tampa({ lado: C.tampa * 1000, aba: C.aba * 1000, esp: C.Gt * 1000, Rcol: C.D * 500 - 4.9, nervuras: 6, nivel: 0, girada: false, sulco: 1.5 }); }); W(Y.porta, "tampa", e.caixa, true); W(X.tampa, "tampam", e.tampa, true, "tampa"); W(Y.sulcos, "tampam", e.sombra, true, "tampa"); W(X.junta, "tampam", e.anel, true, "tampa");
var Z = R(C.dnS) / 1000, _ = R(C.dnE) / 1000, $ = X.sifaoMedidas, aa = O - Z, ba = C.yB + U;
z.geo = { D: C.D, R: M - U, parede: U, nivel: aa, fundo: ba, topo: -C.Gt - C.pl, dnSaida: C.dnS, dnEntrada: C.dnE, entrada: { x: -M, y: N, r: _, ponta: S[1].ponta[0] / 1000 }, saida: { x: M, y: O, r: Z, ponta: S[0].ponta[0] / 1000 },
sifao: { x: $.x / 1000, r: $.a / 1000, rz: $.b / 1000, esp: $.esp / 1000, y: $.y / 1000, arco: 0.01 }, litros: i(T.corpo, aa * 1000, ba * 1000) };
if (!/tigre/.test(String(A.tipoId))) z.avisos.push("Por dentro, o cesto e o sifão são o desenho de referência (caixa DN 100 da Tigre): a ficha deste fabricante não traz o interior.");
var ca = s.rede(y, r.avaliarFam), da = {}, ea = {}, fa = {}, ga = {}, ha = {}, ia = {};
c(ca.trechos).forEach(function (wa) { da[wa.id] = wa; }); x.trechos.concat(x.saida).forEach(function (wa) { ea[wa.trecho] = wa; });
function ja(wa, xa) { var ya = xa ? xa[0] * L[0] + xa[1] * L[1] + xa[2] * L[2] : 0, za = xa ? [L[0] - ya * xa[0], L[1] - ya * xa[1], L[2] - ya * xa[2]] : L, Aa = Math.sqrt(za[0] * za[0] + za[1] * za[1] + za[2] * za[2]); return Aa < 0.35 ? null : { p: wa, n: [za[0] / Aa, za[1] / Aa, za[2] / Aa] }; }
c(ca.conexoes).forEach(function (wa) { if (wa.sistema !== "esgoto" || !c(wa.ramos).some(function (ya) { return ea[ya !== null && typeof ya === "object" ? ya.trecho : ya]; })) return; var xa = wa.x + "," + wa.y + "," + wa.z; (fa[xa] = fa[xa] || []).push(wa); });
var ka = {}, la = {}, ma = {}, na = b("HidSimPeca", "./hidsimpeca.js");
function oa(wa) {
var xa = [wa[0].x, wa[0].y, wa[0].z], ya = {}, za = []; wa.forEach(function (La) { c(La.ramos).forEach(function (Ma) { var Na = Ma && typeof Ma === "object" ? Ma.trecho : Ma, Oa = da[Na]; if (!Oa || ya[Na]) return; ya[Na] = 1; var Pa = [Oa.p1.x - xa[0], Oa.p1.y - xa[1], Oa.p1.z - xa[2]], Qa = [Oa.p2.x - xa[0], Oa.p2.y - xa[1], Oa.p2.z - xa[2]], Ra = Math.sqrt(Aa(Pa, Pa)), Sa = Math.sqrt(Aa(Qa, Qa)), Ta = Ra > Sa ? Pa : Qa, Ua = Math.max(Ra, Sa); if (Ua > 1e-6) za.push([Ta[0] / Ua, Ta[1] / Ua, Ta[2] / Ua]); }); });
function Aa(La, Ma) { return La[0] * Ma[0] + La[1] * Ma[1] + La[2] * Ma[2]; }
if (!za.length) return ja(xa, null); if (za.length === 1) return ja(xa, za[0]);
var Ba = 0, Ca = 1, Da, Ea; for (Da = 0; Da < za.length; Da++) for (Ea = Da + 1; Ea < za.length; Ea++) if (Aa(za[Da], za[Ea]) < Aa(za[Ba], za[Ca])) { Ba = Da; Ca = Ea; }
var Fa = za[Ba], Ga = za[Ca], Ha = null; if (Aa(Fa, Ga) < -0.9) Ha = ja(xa, Fa); else { var Ia = [Fa[1] * Ga[2] - Fa[2] * Ga[1], Fa[2] * Ga[0] - Fa[0] * Ga[2], Fa[0] * Ga[1] - Fa[1] * Ga[0]], Ja = Math.sqrt(Aa(Ia, Ia)), Ka = Aa(Ia, L) / Ja; if (Math.abs(Ka) >= 0.5) Ha = { p: xa, n: [Ia[0] / Ja * (Ka < 0 ? -1 : 1), Ia[1] / Ja * (Ka < 0 ? -1 : 1), Ia[2] / Ja * (Ka < 0 ? -1 : 1)] }; }
return Ha && za.every(function (La) { return Aa(La, Ha.n) < 0.3; }) ? Ha : null;
}
function pa(wa) {
var xa = wa.slice().sort(function (Ma, Na) { return d(Na.dn, 0) - d(Ma.dn, 0); }), ya = xa[0].ramos[0]; ya = ya && typeof ya === "object" ? ya.trecho : ya; var za = da[ya]; if (!za) return null;
var Aa = xa[0], Ba = Math.abs(za.p1.x - Aa.x) + Math.abs(za.p1.y - Aa.y) + Math.abs(za.p1.z - Aa.z), Ca = Math.abs(za.p2.x - Aa.x) + Math.abs(za.p2.y - Aa.y) + Math.abs(za.p2.z - Aa.z), Da = Ca <= Ba, Ea = Da ? za.p2 : za.p1, Fa = Da ? za.p1 : za.p2, Ga = [Fa.x - Ea.x, Fa.y - Ea.y, Fa.z - Ea.z], Ha = Math.sqrt(Ga[0] * Ga[0] + Ga[1] * Ga[1] + Ga[2] * Ga[2]), Ia = 0, Ja = { pecas: [], recuos: {}, bolsas: {}, deslocs: {} }, Ka = ya + ":" + (Da ? 1 : 0), La = [0, 0, 0];
xa.forEach(function (Ma) {
var Na = { x: Ea.x + Ga[0] / Ha * Ia + La[0], y: Ea.y + Ga[1] / Ha * Ia + La[1], z: Ea.z + Ga[2] / Ha * Ia + La[2] }, Oa = {}, Pa = {}, Qa = {}, Ra; Object.keys(za).forEach(function (Ua) { Oa[Ua] = za[Ua]; }); Object.keys(Ma).forEach(function (Ua) { Qa[Ua] = Ma[Ua]; }); Oa[Da ? "p2" : "p1"] = Na; Oa[Da ? "p1" : "p2"] = { x: Fa.x + La[0], y: Fa.y + La[1], z: Fa.z + La[2] }; Oa.dn = Ma.dn2; Pa[ya] = Oa; Qa.x = Na.x; Qa.y = Na.y; Qa.z = Na.z; Qa.ramos = [ya];
Ra = t.no([Qa], Pa, { lod: "perto", tol: s.TOL }); if (!Ra || !Ra.pecas.length) return; var Sa = null; try { Sa = na ? na.bucha(d(Ma.dn, 0), d(Ma.dn2, 0), Ra.pecas[0].partes, [Na.x, Na.y, Na.z], [Ga[0] / Ha, Ga[1] / Ha, Ga[2] / Ha], Ma.id) : null; } catch (Ua) { Sa = null; }
if (Sa) { ma[Ma.id] = 1; Ja.pecas.push(Sa.peca); Ia += Sa.recuo; return; } Ja.pecas = Ja.pecas.concat(Ra.pecas); Ia += Ra.recuos[Ka] || 0; if (Ra.bolsas && Ra.bolsas[Ka]) Ja.bolsas[Ka] = Ra.bolsas[Ka]; var Ta = Ra.deslocs && Ra.deslocs[Ka]; if (Ta) La = Ta.length ? [La[0] + Ta[0], La[1] + Ta[1], La[2] + Ta[2]] : La;
});
Ja.recuos[Ka] = Ia; if (La[0] || La[1] || La[2]) Ja.deslocs[Ka] = La; return Ja;
}
Object.keys(fa).forEach(function (wa) {
var xa = fa[wa], ya = null, za = xa.length > 1 && xa.every(function (Ca) { return Ca.tipo === "reducao" && c(Ca.ramos).length === 1; }); xa.forEach(function (Ca) { la[Ca.id] = Ca; });
try { ya = za ? pa(xa) : t.no(xa, da, { lod: "perto", tol: s.TOL }); } catch (Ca) { ya = null; } if (!ya) return; var Aa = null; try { Aa = na && !za ? na.no(xa, da, ya) : null; } catch (Ca) { Aa = null; } if (Aa) { ya = Aa; ma[xa[0].id] = 1; } ya.pecas.forEach(function (Ca) { ka[Ca.id] = 1; });
var Ba = oa(xa);
ya.pecas.forEach(function (Ca) { Ca.partes.forEach(function (Da) { qa(Da.malha, "conexao", Ca.id, /anel|borracha/.test(Da.papel || "") ? e.anel : e.conexao, Ba); }); });
Object.keys(ya.recuos).forEach(function (Ca) { ga[Ca] = Math.max(ga[Ca] || 0, ya.recuos[Ca]); }); Object.keys(ya.bolsas || {}).forEach(function (Ca) { ha[Ca] = ya.bolsas[Ca]; }); Object.keys(ya.deslocs || {}).forEach(function (Ca) { ia[Ca] = ya.deslocs[Ca]; });
});
function qa(wa, xa, ya, za, Aa, Ba) { if (!wa || !wa.pos || !wa.idx || !wa.idx.length) return; z.malhas.push({ papel: xa, id: ya, dn: Ba, cor: za, pos: Array.prototype.map.call(wa.pos, n), nrm: wa.nrm ? Array.prototype.map.call(wa.nrm, o) : null, idx: Array.prototype.slice.call(wa.idx), corte: Aa }); }
var ra = c(ca.ligacoes).filter(function (wa) { return ea[wa.trecho]; }), sa = {}, ta = {}; x.fontes.forEach(function (wa) { ta[wa.id] = 1; });
c(ca.pecas).forEach(function (wa) {
if (!/^(ralo_|caixa_sifonada|caixa_inspecao)/.test(String(wa.peca))) return; var xa = ra.filter(function (Ba) { return Ba.tipo === "peca" && Ba.alvo === wa.id; }); if (!xa.length) return; var ya = b("HidCI", "./hidcigeo.js"), za = null;
var Aa = xa.map(function (Ba) { var Ca = da[Ba.trecho], Da = Math.abs(Ca.p1.x - Ba.x) + Math.abs(Ca.p1.y - Ba.y) + Math.abs(Ca.p1.z - Ba.z), Ea = Math.abs(Ca.p2.x - Ba.x) + Math.abs(Ca.p2.y - Ba.y) + Math.abs(Ca.p2.z - Ba.z), Fa = Da <= Ea ? 0 : 1, Ga = Fa ? Ca.p2 : Ca.p1, Ha = Fa ? Ca.p1 : Ca.p2; return { trecho: Ca.id, lado: Fa, dn: Ca.dn, ponto: Ga, dir: [Ha.x - Ga.x, Ha.y - Ga.y, Ha.z - Ga.z], saida: Ha.y < Ga.y - 1e-4 && Math.abs(Ha.y - Ga.y) < Math.sqrt(Math.pow(Ha.x - Ga.x, 2) + Math.pow(Ha.z - Ga.z, 2)) }; });
try { za = wa.peca === "caixa_inspecao" ? (ya ? ya.geo(wa, Aa, { lod: "perto" }) : null) : t.peca(wa, Aa, { lod: "perto" }); } catch (Ba) { za = null; } if (!za) { z.avisos.push("A peça " + wa.id + " não tem desenho 3D e ficou fora do corte."); return; }
za.partes.forEach(function (Ba) { if (!Ba.texto && !Ba.impressa) qa(Ba.malha, "peca", wa.id, /anel|borracha/.test(Ba.papel || "") ? e.anel : /grelha|inox/.test(Ba.papel || "") ? "#c9ced2" : e.conexao, ja([wa.x, wa.y, wa.z], null)); }); ka[wa.id] = 1;
c(za.portas).forEach(function (Ba) { var Ca = da[Ba.trecho]; if (!Ca || Ba.raio == null) return; var Da = Ba.lado ? Ca.p2 : Ca.p1, Ea = Ba.lado ? Ca.p1 : Ca.p2, Fa = Ea.x - Da.x, Ga = Ea.y - Da.y, Ha = Ea.z - Da.z, Ia = Math.sqrt(Fa * Fa + Ga * Ga + Ha * Ha), Ja = Da.x - Ba.centro[0], Ka = Da.z - Ba.centro[2], La = (Fa * Fa + Ha * Ha) / Ia / Ia, Ma = (Ja * Fa + Ka * Ha) / Ia, Na = Ja * Ja + Ka * Ka - Ba.raio * Ba.raio, Oa = La > 1e-9 && Ma * Ma - La * Na >= 0 ? (-Ma + Math.sqrt(Ma * Ma - La * Na)) / La : 0; if (Oa > 0 && Oa < Ia - 0.01) { var Pa = Ba.trecho + ":" + Ba.lado; ga[Pa] = Math.max(ga[Pa] || 0, Oa); } });
});
ra.forEach(function (wa) { if (wa.famInst && String(wa.famInst) !== String(x.caixa.id) && !ta[wa.famInst]) sa[wa.famInst] = 1; });
Object.keys(sa).forEach(function (wa) { var xa = c(y.familias).filter(function (ya) { return String(ya.id) === wa; })[0]; if (xa && !va(xa, wa, true)) z.avisos.push("A peça " + wa + " não tem desenho 3D e ficou fora do corte."); });
Object.keys(la).forEach(function (wa) { if (!ka[wa]) z.avisos.push("A conexão " + (la[wa].nome || la[wa].tipo) + " DN " + la[wa].dn + (la[wa].dn2 ? " × " + la[wa].dn2 : "") + " não tem desenho e ficou fora do corte."); });
z.conexoes = { pedidas: Object.keys(la), feitas: Object.keys(ka), daBiblioteca: Object.keys(ma) };
z.conexoes.nos = Object.keys(fa).map(function (wa) { var xa = fa[wa], ya = xa[0], za = ya.x - z.origem[0], Aa = ya.y - z.origem[1], Ba = ya.z - z.origem[2], Ca = {}; return { p: [ya.x, ya.y, ya.z], longe: Math.sqrt(za * za + Aa * Aa + Ba * Ba), nome: xa.map(function (Da) { return (Da.nome || Da.tipo) + " DN " + Da.dn + (Da.dn2 ? " × " + Da.dn2 : ""); }).filter(function (Da) { if (Ca[Da]) return false; Ca[Da] = 1; return true; }).join(" + ") }; }).sort(function (wa, xa) { return wa.longe - xa.longe; });
Object.keys(ea).forEach(function (wa) {
var xa = da[wa], ya = null; if (!xa) return; try { ya = t.tubo(xa, { recuo1: ga[wa + ":0"] || 0, recuo2: ga[wa + ":1"] || 0, bolsaAtras1: ha[wa + ":0"], bolsaAtras2: ha[wa + ":1"], desloc1: ia[wa + ":0"], desloc2: ia[wa + ":1"] }); } catch (Ba) { ya = null; } if (!ya) return;
var za = [xa.p2.x - xa.p1.x, xa.p2.y - xa.p1.y, xa.p2.z - xa.p1.z], Aa = Math.sqrt(za[0] * za[0] + za[1] * za[1] + za[2] * za[2]); za = [za[0] / Aa, za[1] / Aa, za[2] / Aa];
ya.partes.forEach(function (Ba) { if (Ba.texto || Ba.impressa) return; qa(Ba.malha, "tubo", wa, /anel|borracha/.test(Ba.papel || "") ? e.anel : e.tubo, ja([xa.p1.x, xa.p1.y, xa.p1.z], za), xa.dn); });
});
var ua = G([C.ent.x, C.ent.y, C.ent.z]); Object.keys(ea).forEach(function (wa) { var xa = da[wa]; if (!xa) return; [xa.p1, xa.p2].forEach(function (ya, za) { var Aa = ya.x - ua[0], Ba = ya.y - ua[1], Ca = ya.z - ua[2]; if (Aa * Aa + Ba * Ba + Ca * Ca < 1e-4) z.chegada = { trecho: wa, rec: ga[wa + ":" + za] || 0 }; }); });
if (!Object.keys(ea).length) z.avisos.push("Sem tubos para desenhar.");
z.fontes = [];
function va(wa, xa, ya) {
var za = r.avaliarFam(wa.famId, wa.tipoId, wa.inst || {}), Aa = Math.cos(d(wa.rotY, 0)), Ba = Math.sin(d(wa.rotY, 0)), Ca = { av: za, ralo: null, n: 0 };
Ca.w = function (Da, Ea, Fa) { return [n(d(wa.x, 0) + Da * Aa + Fa * Ba), n(d(wa.y, 0) + Ea), n(d(wa.z, 0) - Da * Ba + Fa * Aa)]; };
c(za && za.solidos).forEach(function (Da) {
var Ea = k(Da); if (!Ea || !Ea.f.length) return; var Fa = [], Ga, Ha = String(Da.material || Da.id), Ia = f.filter(function (Na) { return Na[0].test(Ha.replace(/^forma:/, "")); })[0] || [null, Da.cor || "#d8dad8", 0, 0.5], Ja = Math.cos(d(Da.rot, 0)), Ka = Math.sin(d(Da.rot, 0));
for (Ga = 0; Ga < Ea.v.length; Ga += 3) Fa.push.apply(Fa, Ca.w(d(Da.x, 0) + Ea.v[Ga] * Ja + Ea.v[Ga + 2] * Ka, d(Da.y, 0) + Ea.v[Ga + 1], d(Da.z, 0) - Ea.v[Ga] * Ka + Ea.v[Ga + 2] * Ja));
z.malhas.push({ papel: ya ? "peca" : "louca", id: xa, cor: Ia[1], metal: Ia[2], rug: Ia[3], pos: Fa, idx: Array.prototype.slice.call(Ea.f), corte: ya ? ja(Ca.w(0, 0, 0), null) : null }); Ca.n++;
if (/cinza escuro/i.test(Ha) && Da.forma === "malha") { var La = [0, 0, 0], Ma = Ea.v.length / 3; for (Ga = 0; Ga < Ea.v.length; Ga++) La[Ga % 3] += Ea.v[Ga] / Ma; Ca.ralo = Ca.w(La[0], La[1], La[2]); }
});
return Ca.n ? Ca : null;
}
x.fontes.forEach(function (wa) {
var xa = c(y.familias).filter(function (Ba) { return String(Ba.id) === wa.id; })[0], ya = xa ? va(xa, wa.id) : null, za = ya && ya.av, Aa = { id: wa.id, aparelho: wa.aparelho, ralo: ya ? ya.ralo : null, topo: null };
if (za && za.caixa) { Aa.topo = ya.w(0, za.caixa.y1, 0); Aa.fundoPia = ya.w(0, 0, za.caixa.z0 + 0.03); }
Aa.frente = xa ? [Math.sin(d(xa.rotY, 0)), 0, Math.cos(d(xa.rotY, 0))] : null; z.fontes.push(Aa);
});
if (z.geo) z.geo.vao = l(z);
return z;
}
function k(r) {
if (r.forma === "malha") return r.v && r.f ? r : null; var s = [], t = [], u, v, w = null, x, y = r.eixo || "y";
if (r.forma === "caixa" && r.dx > 0 && r.dz > 0) { w = [[-r.dx / 2, -r.dz / 2], [r.dx / 2, -r.dz / 2], [r.dx / 2, r.dz / 2], [-r.dx / 2, r.dz / 2]]; x = d(r.dy, 0.01); y = "y"; }
else if (r.forma === "cilindro" && r.raio > 0) { w = []; x = d(r.altura, 0.1); for (u = 0; u < 28; u++) w.push([r.raio * Math.cos(u * Math.PI / 14), r.raio * Math.sin(u * Math.PI / 14)]); }
else if (r.forma === "extrusao" && c(r.contorno).length > 2) { w = r.contorno.map(function (C) { return C.length ? [C[0], C[1]] : [C.x, C.z != null ? C.z : C.y]; }); x = d(r.altura, d(r.dy, 0.01)); y = r.plano === "frente" ? "z" : "y"; }
if (!w) return null; v = w.length; for (u = 0; u < 2 * v; u++) { var z = w[u % v], A = u < v ? 0 : x; s.push.apply(s, y === "x" ? [A, z[0], z[1]] : y === "z" ? [z[0], z[1], A] : [z[0], A, z[1]]); }
for (u = 0; u < v; u++) { var B = (u + 1) % v; t.push(u, v + B, B, u, v + u, v + B); if (u > 0 && u < v - 1) t.push(0, u, u + 1, v, v + u + 1, v + u); } return { v: s, f: t };
}
function l(r) {
var s = r.geo, t = 0.0015, u = s.saida.x + 0.045, v = -s.R - 0.012, w = s.fundo - 0.012, x = Math.ceil((u - v) / t), y = Math.ceil((s.topo - w) / t), z = new Uint8Array(x * y), A, B, C, D = r.origem, E = r.eixo, F = r.normal;
function G(M, N) { r.malhas.forEach(function (O) {
if (!M.test(O.papel)) return; var P = O.pos, Q = O.idx, R = [], S, T;
for (A = 0; A < Q.length; A += 3) {
var U = []; for (C = 0; C < 3; C++) { var V = Q[A + C] * 3, W = P[V] - D[0], X = P[V + 1] - D[1], Y = P[V + 2] - D[2]; U.push([W * E[0] + Y * E[2], X, W * F[0] + Y * F[2] - 1.3e-5]); }
var Z = []; for (C = 0; C < 3; C++) { S = U[C]; T = U[(C + 1) % 3]; if ((S[2] < 0) !== (T[2] < 0)) { var _ = S[2] / (S[2] - T[2]); Z.push(S[0] + (T[0] - S[0]) * _, S[1] + (T[1] - S[1]) * _); } } if (Z.length !== 4) continue;
var $ = Math.min(Z[1], Z[3]), aa = Math.max(Z[1], Z[3]); for (B = Math.max(0, Math.ceil(($ - w) / t - 0.5)); B < y && (B + 0.5) * t + w < aa; B++) { var ba = (B + 0.5) * t + w; (R[B] = R[B] || []).push(Z[0] + (Z[2] - Z[0]) * (ba - Z[1]) / (Z[3] - Z[1])); }
}
for (B = 0; B < y; B++) { if (!R[B]) continue; R[B].sort(function (ca, da) { return ca - da; }); for (C = 0; C + 1 < R[B].length; C += 2) for (A = Math.max(0, Math.round((R[B][C] - v) / t)); A < x && (A + 0.5) * t + v < R[B][C + 1] + t * 0.5; A++) z[B * x + A] = N; }
}); }
G(/^(caixa|sifao|tampa)$/, 1);
var H = Math.floor((s.saida.x - v) / t); for (B = 0; B < y; B++) if (Math.abs(w + (B + 0.5) * t - s.saida.y) >= s.saida.r) for (A = H; A < x; A++) z[B * x + A] = 1;
for (B = 1; B < y - 1; B++) for (A = 0; A < x; A++) if (!z[B * x + A] && z[(B - 1) * x + A] === 1 && z[(B + 1) * x + A] === 1) z[B * x + A] = 1;
var I = [Math.floor((s.nivel - 0.06 - w) / t) * x + Math.floor((s.sifao.x - s.sifao.r - 0.05 - v) / t)], J = Math.ceil((-s.R - v) / t); z[I[0]] = 2;
while (I.length) { C = I.pop(); A = C % x; B = (C - A) / x; if (A > J && !z[C - 1]) { z[C - 1] = 2; I.push(C - 1); } if (A < x - 1 && !z[C + 1]) { z[C + 1] = 2; I.push(C + 1); } if (B > 0 && !z[C - x]) { z[C - x] = 2; I.push(C - x); } if (B < y - 1 && !z[C + x]) { z[C + x] = 2; I.push(C + x); } }
function K() { var M = []; for (B = 0; B < y; B++) { var N = [], O = false; for (A = 0; A <= x; A++) { var P = A < x && z[B * x + A] === 2; if (P !== O) { N.push(A); O = P; } } M.push(N); } return M; }
var L = K(); G(/^cesto$/, 3); return { x0: v, y0: w, d: t, nx: x, ny: y, l: L, lc: K() };
}
function m(r, s, t) { var u = Math.floor((t - r.y0) / r.d), v = (s - r.x0) / r.d, w = r.l[u], x; if (!w) return false; for (x = 0; x < w.length; x += 2) if (v >= w[x] && v < w[x + 1]) return true; return false; }
function n(r) { return Math.round(r * 1e5) / 1e5; }
function o(r) { return Math.round(r * 1e3) / 1e3; }
function p(r, s) {
var t = r.sifao, u = r.entrada, v = r.saida, w = t.x - t.r, x = t.x + t.r, y = v.y - v.r, z = v.x + 0.045;
return { x0: -r.R - s, x1: z, y0: r.fundo - s, y1: r.topo, h: s, nivel: r.nivel, entrada: { x: -r.R + s * 0.3, y: u.y - u.r }, saida: { x: v.x },
noSifao: function (A, B) { return A > w && B > t.y; },
solido: function (A, B) {
if (B < r.fundo || A < -r.R || B > r.topo) return true;
if (r.vao && !(A > w - s && A < x + s && B > t.y && B < v.y + v.r + s) && !m(r.vao, A, B)) return true;
if (A > r.R) return !(Math.abs(B - v.y) < v.r) || A > z;
if (B > t.y && B < v.y + v.r && Math.abs(A - w - t.esp / 2) < s * 0.55) return true;
if (B > t.y && B < y - t.arco * 0.2 && Math.abs(A - x + t.esp / 2) < s * 0.55) return true;
if (A > w && B > v.y + v.r && B < v.y + v.r + s * 1.2) return true;
return A > x - t.esp && B < y && B > y - s * 1.2;
} };
}
var q = { VERSAO: 1, montar: j, plano: p, vao: l, noVao: m, caixaDe: h };
a.HidSimCena = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
