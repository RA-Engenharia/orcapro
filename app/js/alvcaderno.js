/*RA:076e2e15dddef8f08074242219919fea:11675a5bef93d33b7e3686eec3e7d6b4*/
(function (a) {
"use strict";
function b(Ga, Ha) { if (a[Ga]) return a[Ga]; if (typeof require === "function") { try { return require(Ha); } catch (Ia) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("AlvArmacao", "./alvarmacao.js"); }
function f() { return b("AlvUnidades", "./alvunidades.js"); }
function g() { return b("AlvDetLaje", "./alvdetlaje.js"); }
function h() { return b("AlvTelaDet", "./alvteladet.js"); }
function i() { return b("AlvFundacaoDes", "./alvfundacaodes.js"); }
function j() { return b("AlvPlanta", "./alvplanta.js"); }
function k(Ga, Ha) { if (Ga == null || Ga === "") return Ha; var Ia = Number(Ga); return isFinite(Ia) ? Ia : Ha; }
function l(Ga) { return Array.isArray(Ga) ? Ga : []; }
function m(Ga) { return Ga == null ? "" : String(Ga); }
function n(Ga) { return m(Ga).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function o(Ga) { return String(Math.round(Ga * 1000) / 1000); }
function p(Ga, Ha) { return Number(Ga).toFixed(Ha == null ? 2 : Ha).replace(".", ","); }
function q(Ga) { var Ha = Math.round(Ga * 1000) / 10; return String(Ha).replace(".", ","); }
function r(Ga) { return ("0" + Ga).slice(-2); }
function s() { var Ga = new Date(); return r(Ga.getDate()) + "/" + r(Ga.getMonth() + 1) + "/" + Ga.getFullYear(); }
function t(Ga, Ha) { var Ia = 0; Ga.forEach(function (Ja) { var Ka = Ha(Ja); if (Ka > Ia) Ia = Ka; }); return Ia; }
var u = "#c0392b", v = "#e07b00", w = [20, 25, 30, 40, 50, 75, 100, 125, 150, 200, 250];
var x = "2Ø8";
function y(Ga) { return { cx: k(Ga.cx, 0), cz: k(Ga.cz, 0), co: Math.cos(k(Ga.rotY, 0)), si: Math.sin(k(Ga.rotY, 0)), L: k(Ga.comprimento, 0), H: k(Ga.altura, 0), t: k(Ga.espessura, 0), y0: k(Ga.cy, 0) - k(Ga.altura, 0) / 2 }; }
function z(Ga, Ha, Ia) { return [Ga.cx + Ha * Ga.co + Ia * Ga.si, Ga.cz - Ha * Ga.si + Ia * Ga.co]; }
function A(Ga, Ha) { var Ia = k(Ga && Ga.fi, 0); return k(Ga && Ga.n, 0) * Ia * Ia * (Ha ? (Ia >= 16 ? 0.5 : (Ia > 10 ? 0.75 : 1)) : 1); }
function B(Ga, Ha) { if (Ha.semFerro) return null; if (Ha.n) return { n: Ha.n, fi: Ha.fi, rotulo: Ha.rotulo }; if (Ha.tipo === "cálculo") return null; var Ia = l(Ga).filter(function (Ka) { return Ka.id === Ha.parede; })[0], Ja = Ia && Ia.g && Ia.g.cfg; return Ja ? { n: k(Ja.barras, 1), fi: k(Ja.bitola, 10), rotulo: k(Ja.barras, 1) + "φ" + String(k(Ja.bitola, 10)).replace(".", ",") } : null; }
function C(Ga, Ha, Ia, Ja) { var Ka = B(Ga, Ha), La = Ka && A(Ka, Ja) >= A(Ia, Ja) - 1e-6 ? Ka : Ia; if (!Ha.exige || A(Ia, Ja) > A(Ha.exige, Ja)) Ha.exige = { n: Ia.n, fi: Ia.fi, rotulo: Ia.rotulo }; Ha.calculo = true; Ha.n = La.n; Ha.fi = La.fi; Ha.rotulo = La.rotulo; delete Ha.semFerro; }
function D(Ga, Ha, Ia) { return l(Ga).some(function (Ja) { var Ka = Ha - Ja.f.cx, La = Ia - Ja.f.cz, Ma = Ka * Ja.f.co - La * Ja.f.si + Ja.f.L / 2, Na = Ka * Ja.f.si + La * Ja.f.co; return Math.abs(Na) < Ja.l / 2 && l(Ja.entrada.vaos).some(function (Oa) { return Ma > Oa.x0 && Ma < Oa.x1; }); }); }
function E(Ga, Ha, Ia) {
Ia = Ia || {}; var Ja = b("AlvAssentamento", "./alvassentamento.js"), Ka = b("AlvAssentamento3D", "./alvassentamento3d.js"), La = b("BimGraute", "./bimgraute.js"), Ma = j(), Na = Ia.modelo, Oa = { ok: false, pavs: [], avisos: [], entrada: Na && Na.entrada, resultado: Ia.resultado || null, ceramico: /^ceramico/.test(String((Ia.resultado && Ia.resultado.material) || (Na && Na.entrada && Na.entrada.material) || "")) };
if (!Ja || !Ka || !La || !Ma || !f()) { Oa.avisos.push("Os motores de assentamento não carregaram."); return Oa; }
if (!Na || !Na.entrada) { Oa.avisos.push("Nenhuma parede marcada como alvenaria estrutural."); return Oa; }
var Pa = Na.paredes;
Oa.pavs = Na.entrada.pavimentos.map(function (Qa, Ra) {
var Sa = l(Ga.caixas).filter(function (db) { return Pa[db.id] && Pa[db.id].pav === Ra; }).map(function (db) { var eb = {}; Object.keys(db).forEach(function (fb) { eb[fb] = db[fb]; }); eb.alvFamilia = Pa[db.id].familia || Ia.familia; return eb; });
var Ta = l(Ga.caixas).filter(function (db) { return db && db.tipo === "laje"; });
function Ua(db) { return [k(db.cy, 0) - k(db.altura, 0) / 2, k(db.cy, 0) + k(db.altura, 0) / 2]; }
var Va = Sa.map(Ua), Wa = h() ? l(Ga.caixas).filter(function (db) { if (!db || db.tipo !== "parede" || Pa[db.id]) return false; var eb = Ua(db); return Va.some(function (fb) { return Math.min(eb[1], fb[1]) - Math.max(eb[0], fb[0]) > 0.4; }); }) : [];
var Xa = Ka.paredesDoEstado({ caixas: Sa.concat(Wa, Ta) }, Ha || {}, true, y, z), Ya = Xa.filter(function (db) { return Pa[db.id]; }), Za = 0, _a = La.calcular({ caixas: Sa }, Ha || {}).paredes;
var $a = Ya.map(function (db) {
var eb = Ja.paginar(db.entrada, db.junta ? { junta: db.junta } : null); if (!eb || !eb.ok) { Oa.avisos.push("Parede " + Pa[db.id].nome + ": " + ((eb && eb.motivo) || "não paginou") + "."); return null; }
eb.avisos.forEach(function (fb) { Oa.avisos.push("Parede " + Pa[db.id].nome + ", " + Qa.nome + ": " + fb); });
return { id: db.id, nome: Pa[db.id].nome, c: db.c, f: db.f, familia: db.fam, l: db.l, entrada: db.entrada, pag: eb, f1: Ma.planta(db.c, eb, { fiada: 1 }), f2: Ma.planta(db.c, eb, { fiada: 2 }), fr: Ma.planta(db.c, eb, { fiada: "respaldo" }), g: _a[db.id] || null };
}).filter(Boolean);
var ab = h() ? h().dados($a, Xa.filter(function (db) { return !Pa[db.id]; }).map(function (db) { Za++; if (!l(db.entrada.telas).length) return { id: db.id, nome: "V" + r(Za), f: db.f, l: db.l, pag: null }; return { id: db.id, nome: "V" + r(Za), f: db.f, l: db.l, pag: Ja.paginar(db.entrada, db.junta ? { junta: db.junta } : null) }; })) : [];
var bb = Ma.pontosGraute($a, _a), cb = l(Ia.resultado && Ia.resultado.trechos).filter(function (db) { return db.pav === Ra; });
cb.forEach(function (db) {
if (!(db.tracao && db.tracao.As > 0 && db.tracao.barras)) return;
[[db.a, db.b], [db.b, db.a]].forEach(function (eb) {
var fb = db.tracao.barras, gb = eb[1].x - eb[0].x, hb = eb[1].z - eb[0].z, ib = Math.sqrt(gb * gb + hb * hb) || 1, jb = l(Ia.entrada && Ia.entrada.paredes).concat(Na.entrada.paredes).filter(function (vb) { return vb.id === db.parede; })[0], kb = k(jb && jb.modulo, 0.20), lb = [], mb, nb = 0;
function ob(vb, wb, xb, yb) { var zb = null, Ab = yb; vb.forEach(function (Bb) { var Cb = Math.sqrt((Bb.x - wb) * (Bb.x - wb) + (Bb.z - xb) * (Bb.z - xb)); if (Cb < Ab) { Ab = Cb; zb = Bb; } }); return zb; }
for (mb = 0; mb < k(fb.furos, 1); mb++) {
var pb = eb[0].x + gb / ib * (0.1 + mb * kb), qb = eb[0].z + hb / ib * (0.1 + mb * kb), rb = bb.filter(function (vb) { return lb.indexOf(vb) < 0; }), sb = ob(rb, pb, qb, mb ? kb * 0.55 : 0.25), tb, ub;
for (ub = 0; !sb && ub < 3; ub++) { tb = Ma.celulaDe($a, pb + gb / ib * kb * 0.5 * ub, qb + hb / ib * kb * 0.5 * ub, mb ? kb * 0.6 : 0.25); if (!tb || ob(lb, tb.x, tb.z, 0.05)) continue; sb = ob(bb, tb.x, tb.z, 0.05); if (!sb) { sb = { parede: db.parede, x: tb.x, z: tb.z, pts: tb.pts, tipo: "cálculo", rotulo: "" }; bb.push(sb); } }
if (!sb) { nb++; continue; }
lb.push(sb); C($a, sb, { n: fb.porFuro || fb.n, fi: fb.fi, rotulo: fb.textoFuro || fb.texto }, Oa.ceramico);
}
if (nb) Oa.avisos.push("Parede " + db.nome + ", " + Qa.nome + ": não achei furo para " + (nb < k(fb.furos, 1) ? "parte do" : "o") + " ferro da ponta (" + fb.texto + ").");
});
});
l(Ia.resultado && Ia.resultado.vergas).forEach(function (db) {
if (db.pav !== Ra || db.tipo !== "concreto" || !db.viga || !db.viga.contato || !db.viga.contato.graute) return; var eb = $a.filter(function (ib) { return ib.id === db.parede; })[0]; if (!eb) return; var fb = db.viga.ap, gb = 0;
var hb = l(eb.entrada.vaos).filter(function (ib) { return Math.abs((ib.x1 - ib.x0) - db.vao) < 0.02 && Math.abs(ib.x0 - db.x0) < 0.35; })[0]; if (!hb) { Oa.avisos.push("Parede " + db.nome + ", " + Qa.nome + ": não achei o vão para grautear o apoio da viga de concreto."); return; }
eb.f1.blocos.concat(eb.f2.blocos).forEach(function (ib) { l(ib.alveolos).forEach(function (jb) {
var kb = 0, lb = 0; jb.pts.forEach(function (nb) { kb += nb[0] / jb.pts.length; lb += nb[1] / jb.pts.length; }); var mb = (kb - eb.f.cx) * eb.f.co - (lb - eb.f.cz) * eb.f.si + eb.f.L / 2;
if (!((mb > hb.x0 - fb - 0.02 && mb < hb.x0) || (mb > hb.x1 && mb < hb.x1 + fb + 0.02))) return; gb++;
if (bb.some(function (nb) { return Math.sqrt((nb.x - kb) * (nb.x - kb) + (nb.z - lb) * (nb.z - lb)) < 0.09; })) return;
bb.push({ parede: eb.id, x: kb, z: lb, pts: jb.pts, tipo: "apoio", rotulo: "", semFerro: true, ate: hb.y1 });
}); });
if (!gb) Oa.avisos.push("Parede " + db.nome + ", " + Qa.nome + ": o apoio da viga de concreto pede furos grauteados e não achei furo ali.");
});
return { i: Ra, nome: Qa.nome, H: Qa.altura, espLaje: Qa.espLaje, paredes: $a, telas: ab, pontos: bb, bloco: Ia.resultado && Ia.resultado.pavimentos[Ra] ? Ia.resultado.pavimentos[Ra].bloco : null };
});
G(Oa);
Oa.pavs.forEach(function (Qa) { var Ra = Qa.pontos; Qa.paredes.forEach(function (Sa) { Sa.pts = Ra.map(function (Ta) { var Ua = Ta.x - Sa.f.cx, Va = Ta.z - Sa.f.cz, Wa = Ua * Sa.f.co - Va * Sa.f.si, Xa = Ua * Sa.f.si + Va * Sa.f.co; return Math.abs(Xa) < Sa.l / 2 && Math.abs(Wa) < Sa.f.L / 2 + Sa.l / 2 ? { s: Wa + Sa.f.L / 2, q: Ta } : null; }).filter(Boolean).sort(function (Ta, Ua) { return Ta.s - Ua.s; }); }); });
Oa.ok = Oa.pavs.some(function (Qa) { return Qa.paredes.length > 0; });
if (!Oa.ok) Oa.avisos.push("Nenhuma parede pôde ser paginada.");
return Oa;
}
var F = 0.06;
function G(Ga) {
var Ha = j(), Ia, Ja = Ga.ceramico;
for (Ia = Ga.pavs.length - 1; Ia > 0; Ia--) {
var Ka = Ga.pavs[Ia], La = Ga.pavs[Ia - 1], Ma = {};
Ka.pontos.forEach(function (Na) {
if (!Na.calculo) return; var Oa = null, Pa = F, Qa;
function Ra(Ua, Va, Wa) { Pa = Wa; La.pontos.forEach(function (Xa) { var Ya = Math.sqrt((Xa.x - Ua) * (Xa.x - Ua) + (Xa.z - Va) * (Xa.z - Va)); if (Ya < Pa && !D(La.paredes, Xa.x, Xa.z)) { Pa = Ya; Oa = Xa; } }); }
Ra(Na.x, Na.z, F); if (!Oa && (Qa = Ha.celulaDe(La.paredes, Na.x, Na.z, F)) && D(La.paredes, Qa.x, Qa.z)) Qa = null;
if (!Oa && Qa) Ra(Qa.x, Qa.z, 0.05);
if (!Oa && Qa) { Oa = { parede: Qa.parede || Na.parede, x: Qa.x, z: Qa.z, pts: Qa.pts, tipo: "cálculo", rotulo: "" }; La.pontos.push(Oa); }
if (!Oa) { var Sa = Ka.paredes.filter(function (Ua) { return Ua.id === Na.parede; })[0], Ta = Sa ? Sa.nome : "?"; Ma[Ta] = (Ma[Ta] || 0) + 1; return; }
C(La.paredes, Oa, Na.exige || Na, Ja); Oa.desce = true;
});
Object.keys(Ma).forEach(function (Na) { Ga.avisos.push("Parede " + Na + ", " + Ka.nome + ": " + (Ma[Na] > 1 ? Ma[Na] + " furos com ferro do cálculo não têm" : "um furo com ferro do cálculo não tem") + " furo no mesmo lugar no " + La.nome + ". O ferro tem de continuar até a fundação: alinhe as paredes e os vãos dos dois andares ou ancore a barra na viga de baixo."); });
}
}
function H(Ga) { if (Ga.papel !== "meio-cortado" && !Ga.serrada && Ga.corte && /comprimento/.test(Ga.corte)) return "cortado"; if (Ga.papel === "meio-cortado") return "meio"; if (Ga.papel === "canaleta-j") return "canaleta-j"; if (/canaleta/.test(Ga.papel)) return "canaleta"; return Ga.papel; }
function I(Ga) { var Ha = j().CORES[Ga]; return Ha || j().CORES.inteiro; }
function J(Ga) {
var Ha = { pavs: [], total: { pecas: {}, area: 0, argamassa: 0, grauteV: 0, grauteH: 0, vigaV: 0, vigaF: 0, aco: {}, pontos: 0 } }, Ia = b("BimGraute", "./bimgraute.js"), Ja = f();
function Ka(Ma, Na, Oa) { Ma[Na] = (Ma[Na] || 0) + Oa; }
Ga.pavs.forEach(function (Ma) {
var Na = { nome: Ma.nome, pecas: {}, area: 0, argamassa: 0, grauteV: 0, grauteH: 0, vigaV: 0, vigaF: 0, aco: {}, pontos: Ma.pontos.length };
Ma.paredes.forEach(function (Oa) {
Oa.pag.pecas.forEach(function (Pa) { var Qa = H(Pa), Ra = Ja.unidade(Pa.u), Sa = Qa === "cortado" ? (Ra ? Ra.nome : Pa.u) + " (cortado)" : (Ra ? Ra.nome : Pa.u); Ka(Na.pecas, Sa, 1); });
Na.area += Oa.pag.areaLiquida; Na.argamassa += Oa.pag.argamassaM3; Na.grauteH += Oa.pag.grauteM3;
Oa.pag.vergas.forEach(function (Pa) { var Qa = Pa.tipo === "verga" ? N(Ga, Ma, Oa, Pa) : null, Ra = Qa && Qa.barras, Sa = Pa.modo === "concreto";
if (Sa) { if (Qa && Qa.viga) { Na.vigaV += Qa.viga.concreto; Na.vigaF += Qa.viga.forma; Qa.viga.posicoes.forEach(function (Xa) { Ka(Na.aco, Xa.phi, Xa.qtd * Xa.comprimentoCm / 100); }); } return; }
var Ta = Ra ? Ra.n : 2, Ua = Ra ? Ra.fi : 8, Va = Qa && Qa.ancoragem && Qa.ancoragem.dobra ? 2 * Math.max(0.05, 0.0085 * Ua) : 0; Ka(Na.aco, Ua, Ta * (Pa.x1 - Pa.x0 + Va)); if (Qa && Qa.pele && Qa.pele.n) Ka(Na.aco, Qa.pele.fi, Qa.pele.n * (Pa.x1 - Pa.x0));
if (Qa && Qa.estribo) Ka(Na.aco, Qa.estribo.fi, (Math.floor((Pa.x1 - Pa.x0) / Qa.estribo.s) + 1) * Math.max(0.1, 0.2 * Qa.fiadas - 0.05 + 0.10));
if (Qa && Qa.fiadas > 1) { var Wa = Qa.fiadas - 1 - (Pa.y0 + 0.2 * Qa.fiadas > Oa.pag.H - 0.1 ? 1 : 0); if (Wa > 0) Na.grauteH += 0.2 * Wa * (Pa.x1 - Pa.x0) * Oa.l * L(Oa); }
});
Ka(Na.aco, 8, 2 * Oa.pag.L); if (g()) Ka(Na.aco, 8, g().acoCinta(Ga, Oa).m);
});
Ma.pontos.forEach(function (Oa) {
var Pa = Ma.paredes.filter(function (Wa) { return Wa.id === Oa.parede; })[0], Qa = Pa ? Pa.pag.H : Ma.H, Ra = Pa && Pa.g ? Pa.g.cfg : null, Sa = M(Oa.pts), Ta = Oa.semFerro ? 0 : Oa.n || (Ra ? Ra.barras : 1), Ua = Oa.fi || (Ra ? Ra.bitola : 10), Va = g() ? g().emenda(Ga, Ua) / 100 : (Ra && Ra.transpasse ? Ra.transpasse : 40) * Ua / 1000;
Na.grauteV += Sa * (Oa.semFerro ? Math.min(Qa, Oa.ate) : Qa); if (Ta) Ka(Na.aco, Ua, Ta * (Qa + Ma.espLaje + Va));
});
["area", "argamassa", "grauteV", "grauteH", "vigaV", "vigaF", "pontos"].forEach(function (Oa) { Ha.total[Oa] += Na[Oa]; });
Object.keys(Na.pecas).forEach(function (Oa) { Ka(Ha.total.pecas, Oa, Na.pecas[Oa]); }); Object.keys(Na.aco).forEach(function (Oa) { Ka(Ha.total.aco, Oa, Na.aco[Oa]); });
Ha.pavs.push(Na);
});
function La(Ma) { return Object.keys(Ma).sort(function (Na, Oa) { return Na - Oa; }).map(function (Na) { var Oa = b("Alvenaria", "./alvenaria.js"), Pa = Oa && Oa.MASSA_LINEAR && Oa.MASSA_LINEAR[Na] ? Oa.MASSA_LINEAR[Na] : 0.00617 * Na * Na; return { fi: +Na, m: Ma[Na], kg: Ma[Na] * Pa }; }); }
Ha.pavs.forEach(function (Ma) { Ma.acoL = La(Ma.aco); }); Ha.total.acoL = La(Ha.total.aco);
return Ha;
}
function K(Ga, Ha, Ia) { var Ja = false; for (var Ka = 0, La = Ga.length - 1; Ka < Ga.length; La = Ka++) if ((Ga[Ka][1] > Ia) !== (Ga[La][1] > Ia) && Ha < (Ga[La][0] - Ga[Ka][0]) * (Ia - Ga[Ka][1]) / (Ga[La][1] - Ga[Ka][1]) + Ga[Ka][0]) Ja = !Ja; return Ja; }
function L(Ga) { var Ha = Ga.f1.blocos.concat(Ga.f2.blocos).filter(function (Ja) { return Ja.tipo === "inteiro" && Ja.alveolos.length; })[0]; if (!Ha) return 0.5; var Ia = 0; Ha.alveolos.forEach(function (Ja) { Ia += M(Ja.pts); }); return Ia / M(Ha.pts); }
function M(Ga) { var Ha = 0; for (var Ia = 0, Ja = Ga.length - 1; Ia < Ga.length; Ja = Ia++) Ha += (Ga[Ja][0] + Ga[Ia][0]) * (Ga[Ja][1] - Ga[Ia][1]); return Math.abs(Ha) / 2; }
function N(Ga, Ha, Ia, Ja) {
var Ka = l(Ia.entrada.vaos), La = Ka[Ja.vao]; if (!La || !Ga.resultado) return null;
return l(Ga.resultado.vergas).filter(function (Ma) { return Ma.parede === Ia.id && Ma.pav === Ha.i && Math.abs(Ma.x0 - La.x0) < 0.03; })[0] || null;
}
function O(Ga, Ha, Ia, Ja, Ka, La, Ma) { if (!Ma) Ga.traco(Ha, true); Ga.add('<polygon data-cam="MET-SECUNDARIO" points="' + Ha.map(function (Na) { return o(Na[0]) + "," + o(Na[1]); }).join(" ") + '" fill="' + (Ia || "none") + '"' + (Ja != null ? ' fill-opacity="' + Ja + '"' : "") + ' stroke="' + (La || "#111") + '" stroke-width="' + (Ka || 0.18) + '"/>'); }
function P(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = [Math.max(Ka[0], Ha[0] - 30), Math.max(Ka[1], Ha[1] - 30), Math.min(Ka[2], Ha[0] + 30), Math.min(Ka[3], Ha[1] + 30)], Na = c().largTexto(Ia, Ja);
return Ga.textoLivre(Ha, Ia, Ja, Ma[2] - Ma[0] > Na && Ga.procura([Ha[0], Ha[1] + 0.08 * Ja], Na, 0.94 * Ja, Ma, { passo: (La && La.passo) || 1 }) ? Ma : Ka, La);
}
function Q(Ga, Ha, Ia, Ja, Ka, La, Ma, Na, Oa) { O(Ga, [[Ha, Ia], [Ha + Ja, Ia], [Ha + Ja, Ia + Ka], [Ha, Ia + Ka]], La, Ma, Na, Oa); }
function R(Ga, Ha, Ia, Ja, Ka, La) { if (!La) return; if (La === "/" || La === "X") Ga.linha(Ha, Ia + Ka, Ha + Ja, Ia, "MET-FINA"); if (La === "\\" || La === "X") Ga.linha(Ha, Ia, Ha + Ja, Ia + Ka, "MET-FINA"); }
function S(Ga, Ha, Ia, Ja, Ka, La, Ma) { Ga.traco([[Ha, Ia], [Ja, Ka]]); Ga.add('<line data-cam="MET-CONTRAVENTO" x1="' + o(Ha) + '" y1="' + o(Ia) + '" x2="' + o(Ja) + '" y2="' + o(Ka) + '" stroke="' + (Ma || u) + '" stroke-width="' + (La || 0.5) + '"/>'); }
var T = "#7a0f3c";
function U(Ga, Ha, Ia, Ja, Ka) { Ga.traco([[Ha, Ia], [Ja, Ka]]); Ga.add('<line data-cam="MET-SECUNDARIO" x1="' + o(Ha) + '" y1="' + o(Ia) + '" x2="' + o(Ja) + '" y2="' + o(Ka) + '" stroke="' + T + '" stroke-width="0.7"/>'); }
function V(Ga, Ha) { return Ha === 1 ? Ga.f1 : (Ha === 2 ? Ga.f2 : Ga.fr); }
function W(Ga, Ha, Ia, Ja, Ka) { Ga.add('<circle data-cam="MET-CONTRAVENTO" cx="' + o(Ha) + '" cy="' + o(Ia) + '" r="' + o(Ja) + '" fill="' + (Ka || u) + '"/>'); }
function X(Ga, Ha, Ia, Ja, Ka, La, Ma) {
var Na = Ga.E.T, Oa = j().legendaDe(Ka.paredes.map(function (Ta) { return La === 1 ? { f1: Ta.f1 } : (La === 2 ? { f2: Ta.f2 } : (La === "respaldo" ? { f1: Ta.fr } : { f1: Ta.f1, f2: Ta.f2 })); })), Pa = Na.nota, Qa = Ha, Ra = Ia;
Ga.texto(Ha, Ia, "LEGENDA", Na.marca, { peso: 0.25 }); Ra += 4;
function Sa(Ta, Ua) { if (Qa + Ta > Ha + Ja) { Qa = Ha; Ra += 8; } Ua(Qa, Ra); Qa += Ta; }
Oa.forEach(function (Ta) {
var Ua = I(Ta.tipo), Va = Ta.rotulo.toUpperCase() + ": " + (La === 2 ? Ta.n2 : Ta.n1) + " PÇ", Wa = 12 + c().largTexto(Va, Pa) + 8;
Sa(Wa, function (Xa, Ya) { Q(Ga, Xa, Ya, 9, 5, Ua.cor, Ua.op, 0.25); R(Ga, Xa, Ya, 9, 5, Ua.marca); Ga.texto(Xa + 11, Ya + 2.5, Va, Pa, { meio: true }); });
});
l(Ma).forEach(function (Ta) { Sa(12 + c().largTexto(Ta.t, Pa) + 8, function (Ua, Va) { Ta.d(Ua, Va); Ga.texto(Ua + 11, Va + 2.5, Ta.t, Pa, { meio: true }); }); });
return Ra + 6 - Ia;
}
function Y(Ga, Ha, Ia) {
var Ja = Ga.D, Ka = Ja.E.T, La = Ga.geo.area, Ma = [], Na = [];
Ha.paredes.forEach(function (hb) { V(hb, Ia).blocos.forEach(function (ib) { ib.pts.forEach(function (jb) { Ma.push(jb[0]); Na.push(jb[1]); }); }); });
var Oa = Math.min.apply(null, Ma), Pa = Math.max.apply(null, Ma), Qa = Math.min.apply(null, Na), Ra = Math.max.apply(null, Na), Sa = 34, Ta = 36, Ua = La.w - 2 * Ta, Va = La.h - 2 * Ta - Sa - 10;
var Wa = (Ra - Qa) > (Pa - Oa) * 1.15 && Ua > Va, Xa = Wa ? Ra - Qa : Pa - Oa, Ya = Wa ? Pa - Oa : Ra - Qa;
var Za = w.filter(function (hb) { return Xa * 1000 / hb <= Ua && Ya * 1000 / hb <= Va; })[0] || w[w.length - 1], _a = 1000 / Za;
var $a = La.x + Ta + (Ua - Xa * _a) / 2, ab = La.y + 14 + Ta + (Va - Ya * _a) / 2;
function bb(hb) { return Wa ? [$a + (Ra - hb[1]) * _a, ab + (hb[0] - Oa) * _a] : [$a + (hb[0] - Oa) * _a, ab + (hb[1] - Qa) * _a]; }
c().tituloVista(Ja, La.x + 4, La.y + 2, (Ia === 1 ? "1ª FIADA (VALE PARA AS FIADAS ÍMPARES) - " : (Ia === 2 ? "2ª FIADA (VALE PARA AS FIADAS PARES) - " : "FIADA DE RESPALDO (CINTA EM CANALETA) - ")) + Ha.nome.toUpperCase(), "ESCALA 1:" + Za);
var cb = $a + Xa * _a / 2, db = ab + Ya * _a / 2;
Ha.paredes.forEach(function (hb) {
var ib = V(hb, Ia);
ib.fundos.forEach(function (jb) { Ja.cheio(jb.map(bb), "#d9d6cf"); });
ib.blocos.forEach(function (jb) { var kb = I(jb.tipo), lb = jb.pts.map(bb); Ja.cheio(lb, "#ffffff"); O(Ja, lb, kb.cor, kb.op, 0.25); if (kb.marca === "/" || kb.marca === "X") Ja.linha(lb[0][0], lb[0][1], lb[2][0], lb[2][1], "MET-FINA"); if (kb.marca === "X" || kb.marca === "\\") Ja.linha(lb[1][0], lb[1][1], lb[3][0], lb[3][1], "MET-FINA"); jb.alveolos.forEach(function (mb) { O(Ja, mb.pts.map(bb), "#ffffff", 1, 0.13, null, true); }); });
});
Ha.pontos.forEach(function (hb) { var ib = bb([hb.x, hb.z]); O(Ja, hb.pts.map(bb), "#4a4a4a", 0.8, 0.13, null, true); if (!hb.semFerro) W(Ja, ib[0], ib[1], hb.calculo ? 0.9 : 0.6); });
var eb = []; Ha.paredes.forEach(function (hb) { V(hb, Ia).blocos.forEach(function (ib) { eb.push(ib.pts.map(bb)); if (ib.aba) { var jb = ib.aba.map(bb); U(Ja, jb[0][0], jb[0][1], jb[1][0], jb[1][1]); } }); });
if (Ia === 1) Ha.pontos.forEach(function (hb) {
var ib = Ha.paredes.filter(function (ub) { return ub.id === hb.parede; })[0]; if (!ib) return;
var jb = bb([hb.x, hb.z]), kb = bb(z(ib.f, 0, 0)), lb = bb(z(ib.f, 1, 0)), mb = Math.sqrt((lb[0] - kb[0]) * (lb[0] - kb[0]) + (lb[1] - kb[1]) * (lb[1] - kb[1])), nb = (lb[0] - kb[0]) / mb, ob = (lb[1] - kb[1]) / mb, pb = -ob, qb = nb; if ((cb - jb[0]) * pb + (db - jb[1]) * qb < 0) { pb = -pb; qb = -qb; }
var rb = function (ub, vb) { var wb = jb[0] + ub * (ib.l / 2 * _a + 1.5), xb = jb[1] + vb * (ib.l / 2 * _a + 1.5); return eb.some(function (yb) { return K(yb, wb, xb); }); }; if (rb(pb, qb)) { pb = -pb; qb = -qb; if (rb(pb, qb)) return; }
var sb = ib.l / 2 * _a, tb = 0.0375 * _a; Ja.cheio([[jb[0] + pb * sb - nb * tb, jb[1] + qb * sb - ob * tb], [jb[0] + pb * sb + nb * tb, jb[1] + qb * sb + ob * tb], [jb[0] + pb * (sb + 1.6), jb[1] + qb * (sb + 1.6)]], v); });
Ha.paredes.forEach(function (hb) {
var ib = hb.f, jb = hb.l / 2, kb = l(hb.entrada.vaos), lb = bb(z(ib, -ib.L / 2, 0)), mb = bb(z(ib, ib.L / 2, 0)), nb = Math.sqrt((mb[0] - lb[0]) * (mb[0] - lb[0]) + (mb[1] - lb[1]) * (mb[1] - lb[1])), ob = (mb[0] - lb[0]) / nb, pb = (mb[1] - lb[1]) / nb, qb = (lb[0] + mb[0]) / 2, rb = (lb[1] + mb[1]) / 2, sb = pb, tb = -ob;
var ub = (qb - cb) * sb + (rb - db) * tb >= 0 ? 1 : -1, vb = Math.abs((qb - cb) * sb + (rb - db) * tb) > (Math.abs(sb) * Xa + Math.abs(tb) * Ya) * _a / 2 - 0.35 * _a;
hb._eixo = { a: lb, b: mb, ux: ob, uy: pb, nx: sb, ny: tb, fora: ub, borda: vb };
kb.forEach(function (yb) { if (yb.tipo === "porta") return; var zb = [[yb.x0 - ib.L / 2, -jb], [yb.x1 - ib.L / 2, -jb], [yb.x1 - ib.L / 2, jb], [yb.x0 - ib.L / 2, jb]].map(function (Ab) { return bb(z(ib, Ab[0], Ab[1])); }); Ja.poli(zb, "MET-OCULTA", true, ' stroke="#1463C7"'); });
var wb = [0]; kb.slice().sort(function (yb, zb) { return yb.x0 - zb.x0; }).forEach(function (yb) { wb.push(yb.x0, yb.x1); }); wb.push(ib.L); wb = wb.filter(function (yb, zb) { return !zb || yb - wb[zb - 1] > 0.005; });
if (vb || kb.length) { var xb = (jb * _a + (vb ? 9 : 5.5)) * ub; Ja.cadeia(wb.map(function (yb) { return [lb[0] + ob * yb * _a, lb[1] + pb * yb * _a]; }), xb, wb.slice(1).map(function (yb, zb) { return q(yb - wb[zb]); }), { h: vb ? Ka.cota : 2.1 }); }
});
l(Ha.telas).forEach(function (hb) { if (!hb.rolo && !Ha.paredes.some(function (ib) { return ib.id === hb.parede; })) Ja.poli(hb.parPts.map(bb), "MET-OCULTA", true, ' stroke="#8a8a8a"'); if (Ia === 2) O(Ja, hb.pts.map(bb), h().COR, 0.55, 0.35, h().COR); });
Ja.cota($a, ab + Ya * _a, $a + Xa * _a, ab + Ya * _a, -24, q(Xa)); Ja.cota($a, ab + Ya * _a, $a, ab, 24, q(Ya));
var fb = [La.x + 2, La.y + 16, La.x + La.w - 2, La.y + La.h - Sa - 4];
Ha.paredes.forEach(function (hb) {
var ib = hb._eixo, jb = hb.l / 2 * _a, kb = [(ib.a[0] + ib.b[0]) / 2 - ib.nx * ib.fora * (jb + 4), (ib.a[1] + ib.b[1]) / 2 - ib.ny * ib.fora * (jb + 4)]; P(Ja, kb, hb.nome, Ka.marca, fb, { passo: 1, attr: ' data-parede="' + n(hb.nome) + '"' });
l(hb.entrada.vaos).forEach(function (lb) { var mb = (lb.x0 + lb.x1) / 2, nb = 2.1, ob = (lb.tipo === "porta" ? "P " : "J ") + q(lb.x1 - lb.x0) + "x" + q(lb.y1 - lb.y0) + (lb.tipo === "porta" ? "" : "/" + q(lb.y0)); P(Ja, [ib.a[0] + ib.ux * mb * _a - ib.nx * ib.fora * (jb + 3.4), ib.a[1] + ib.uy * mb * _a - ib.ny * ib.fora * (jb + 3.4)], ob, nb, fb, { passo: 1, cor: "#1463C7" }); });
});
var gb = {}; l(Ha.telas).forEach(function (hb) { if (hb.rolo || gb[hb.parede] || Ha.paredes.some(function (kb) { return kb.id === hb.parede; })) return; gb[hb.parede] = 1; var ib = hb.parPts.map(bb), jb = [(ib[0][0] + ib[2][0]) / 2, (ib[0][1] + ib[2][1]) / 2]; P(Ja, jb, hb.nome + " (VEDAÇÃO)", 2.5, fb, { passo: 1, cor: "#6b6b6b" }); });
if (Ia === 2) l(Ha.telas).forEach(function (hb) { var ib = bb(hb.centro), jb = bb([hb.centro[0] - hb.dir[1], hb.centro[1] + hb.dir[0]]), kb = Math.sqrt((jb[0] - ib[0]) * (jb[0] - ib[0]) + (jb[1] - ib[1]) * (jb[1] - ib[1])) || 1, lb = hb.meia * _a + 4; P(Ja, [ib[0] + (jb[0] - ib[0]) / kb * lb, ib[1] + (jb[1] - ib[1]) / kb * lb], hb.n, 2.5, fb, { passo: 1, cor: h().COR }); });
Ha.pontos.forEach(function (hb) { if (!hb.calculo) return; var ib = bb([hb.x, hb.z]); P(Ja, [ib[0] + 9, ib[1] + 9], hb.rotulo.replace("φ", "Ø"), 2.5, fb, { passo: 1, cor: u }); });
Ha.paredes.forEach(function (hb) { var ib = V(hb, Ia), jb = hb._eixo, kb = hb.l / 2 * _a + 2.1; ib.blocos.forEach(function (lb) { if (lb.tipo === "inteiro") return; if (lb.tipo === "canaleta-j" && Math.abs(lb.c - (f().unidade(lb.u) || {}).c) < 0.001) return; var mb = lb.pts.map(bb), nb = (mb[0][0] + mb[2][0]) / 2, ob = (mb[0][1] + mb[2][1]) / 2, pb = q(lb.c), qb = 2.1, rb = c().largTexto(pb, qb), sb = Math.abs(jb.uy) > 0.7, tb = nb - jb.nx * jb.fora * kb, ub = ob - jb.ny * jb.fora * kb, vb = sb ? [tb - qb / 2, ub - rb / 2, tb + qb / 2, ub + rb / 2] : [tb - rb / 2, ub - qb / 2, tb + rb / 2, ub + qb / 2]; if (Ja.livre(vb, 0.15)) Ja.texto(tb, ub, pb, qb, { al: "C", meio: true, cor: "#1f7a3a", rot: sb ? -90 : 0 }); }); });
X(Ja, La.x + 4, La.y + La.h - Sa, La.w - 8, Ha, Ia, [
{ t: "FURO COM GRAUTE E FERRO: " + Ha.pontos.filter(function (hb) { return !hb.semFerro; }).length + (Ha.pontos.some(function (hb) { return hb.semFerro; }) ? "; SÓ GRAUTE, NO APOIO DA VIGA: " + Ha.pontos.filter(function (hb) { return hb.semFerro; }).length : ""), d: function (hb, ib) { Q(Ja, hb + 2, ib, 5, 5, "#4a4a4a", 0.8); W(Ja, hb + 4.5, ib + 2.5, 0.7); } }
].concat(Ia === "respaldo" ? [{ t: "ABA BAIXA DA CANALETA J (LADO DA LAJE)", d: function (hb, ib) { U(Ja, hb, ib + 2.5, hb + 9, ib + 2.5); } }] : []).concat(Ia === 1 ? [{ t: "BOCA DE VISITA 7,5 x 10 CM", d: function (hb, ib) { Ja.cheio([[hb + 2, ib + 4], [hb + 7, ib + 4], [hb + 4.5, ib + 1]], v); } }] : []).concat(Ia === 2 && l(Ha.telas).length ? [{ t: "TELA DE AMARRAÇÃO (VER FOLHA): " + Ha.telas.length, d: function (hb, ib) { O(Ja, [[hb, ib + 1], [hb + 9, ib + 1], [hb + 9, ib + 4], [hb, ib + 4]], h().COR, 0.55, 0.35, h().COR); } }] : []).concat([{ t: "JANELA EM PROJEÇÃO", d: function (hb, ib) { Ja.poli([[hb, ib + 1], [hb + 9, ib + 1], [hb + 9, ib + 4], [hb, ib + 4]], "MET-OCULTA", true, ' stroke="#1463C7"'); } }]));
return { escala: "1:" + Za };
}
function Z(Ga) {
var Ha = {}, Ia = []; Ga.pag.pecas.forEach(function (Ja) { var Ka = H(Ja), La = j().nomePeca(Ka, Ja.c).toUpperCase(); if (!Ha[La]) { Ha[La] = 0; Ia.push(La); } Ha[La]++; });
return "PEÇAS: " + Ia.map(function (Ja) { return Ha[Ja] + " " + Ja; }).join("; ") + ".";
}
function _(Ga) {
var Ha = Ga.entrada || {}, Ia = Ga.pag ? Ga.pag.L : Ha.L;
function Ja(Ma) { if (!Ma || !Ma.tipo || Ma.tipo === "livre") return { f: 0, t: Ga.l }; var Na = Ma.tipo === "C" || !(Ma.t > 0) ? Ga.l : Ma.t; return { f: (Number(Ma.d) || 0) + Na / 2, t: Na }; }
var Ka = Ja(Ha.ini), La = Ja(Ha.fim); return { a: -Ka.f, b: Ia + La.f, ti: Ka.t, tf: La.t };
}
function $(Ga, Ha) { var Ia = Ga.pag.L + Ga.l, Ja = c().quebrar(Z(Ga), 2.5, Math.max(70, Ia * Ha)).length * 3.7, Ka = Math.max(70, Ia * Ha, c().largTexto("PAREDE " + Ga.nome, 5) + 4 + c().largTexto(q(Ga.pag.L) + " x " + q(Ga.pag.H) + " CM, " + f().familia(Ga.familia).rotulo.toUpperCase(), 2.5) - 12) + 12 + 16;
return { w: Ka, h: 13 + Ga.pag.H * Ha + 24 + Ja }; }
function aa(Ga, Ha, Ia, Ja, Ka, La, Ma, Na) {
var Oa = Ga.E.T, Pa = Ja.pag.H, Qa = Ja.pag.L, Ra = Ka + 12 + Ja.l / 2 * Ma, Sa = La + 13, Ta = { ini: Ja.entrada.ini, fim: Ja.entrada.fim }, Ua = _(Ja);
function Va(bb) { return Ra + bb * Ma; } function Wa(bb) { return Sa + (Pa - bb) * Ma; }
c().tituloVista(Ga, Ka, La, "PAREDE " + Ja.nome, null); Ga.texto(Ka + c().largTexto("PAREDE " + Ja.nome, Oa.titulo) + 4, La + Oa.titulo * 0.76, q(Qa) + " x " + q(Pa) + " CM, " + f().familia(Ja.familia).rotulo.toUpperCase(), 2.5);
Ga.cheio([[Va(Ua.a), Wa(0)], [Va(Ua.b), Wa(0)], [Va(Ua.b), Wa(0) + 1.2], [Va(Ua.a), Wa(0) + 1.2]], "#777");
Ja.pag.argamassa.forEach(function (bb) { if (bb.y0 != null) return; });
var Xa = Ja.pag.junta;
Ja.pag.fiadas.forEach(function (bb) { l(Ja.entrada.interrupcoes).forEach(function (cb) { if (cb.paridade != null && bb.k % 2 !== cb.paridade) return; Q(Ga, Va(cb.x0 + Xa), Wa(bb.y + bb.a), (cb.x1 - cb.x0 - 2 * Xa) * Ma, bb.a * Ma, "#c9c9c9", 0.7, 0.18); }); });
Ja.pag.fiadas.forEach(function (bb) {
var cb = Ja.pag.pecas.filter(function (fb) { return Math.abs(fb.y - bb.y) < 0.02; }), db = 1e9, eb = -1e9; if (!cb.length) return; cb.forEach(function (fb) { db = Math.min(db, fb.x); eb = Math.max(eb, fb.x + fb.c); });
if (Ta.ini && Ta.ini.tipo && Ta.ini.tipo !== "livre" && db > Ua.a + Xa + 0.03 && db < Ua.a + 1.5 * Ua.ti) Q(Ga, Va(Ua.a), Wa(bb.y + bb.a), (db - Xa - Ua.a) * Ma, bb.a * Ma, "#c9c9c9", 0.7, 0.18);
if (Ta.fim && Ta.fim.tipo && Ta.fim.tipo !== "livre" && eb < Ua.b - Xa - 0.03 && eb > Ua.b - 1.5 * Ua.tf) Q(Ga, Va(eb + Xa), Wa(bb.y + bb.a), (Ua.b - eb - Xa) * Ma, bb.a * Ma, "#c9c9c9", 0.7, 0.18);
});
Ja.pag.pecas.forEach(function (bb) { var cb = I(H(bb)), db = Va(bb.x), eb = Wa(bb.y + bb.a), fb = bb.c * Ma, gb = bb.a * Ma; Q(Ga, db, eb, fb, gb, cb.cor, cb.op, 0.18); R(Ga, db, eb, fb, gb, cb.marca);
if (bb.papel === "canaleta-j") { var hb = f().unidade(bb.u), ib = Wa(bb.y + (hb.aBaixo || hb.a - 0.05)); U(Ga, db, ib, db + fb, ib); } });
Ja.pag.vergas.forEach(function (bb) {
var cb = bb.tipo === "verga" ? N(Ha, Ia, Ja, bb) : null, db = cb && cb.fiadas > 1 && bb.modo !== "concreto" ? cb.fiadas : 0;
if (bb.modo === "concreto") { ba(Ga, bb, cb, Va, Wa, Ma); return; }
if (db) { var eb = Math.min(Pa, bb.y0 + 0.2 * db); Q(Ga, Va(bb.x0), Wa(eb), (bb.x1 - bb.x0) * Ma, (eb - bb.y0) * Ma, "#4a4a4a", 0.32, 0.35); }
if (bb.modo !== "canaleta") Q(Ga, Va(bb.x0), Wa(bb.y1), (bb.x1 - bb.x0) * Ma, (bb.y1 - bb.y0) * Ma, "#0fa3a3", 0.35, 0.25);
S(Ga, Va(bb.x0) + 0.8, Wa(bb.y0) - 1.3, Va(bb.x1) - 0.8, Wa(bb.y0) - 1.3, 0.35);
if (cb && cb.estribo) for (var fb = bb.x0 + 0.05; fb < bb.x1 - 0.03; fb += cb.estribo.s) S(Ga, Va(fb), Wa(bb.y0) - 0.9, Va(fb), Wa(Math.min(Pa, bb.y0 + 0.2 * cb.fiadas)) + 0.9, 0.18);
});
var Ya = Ja.pag.pecas.filter(function (bb) { return bb.cinta; }); if (Ya.length) S(Ga, Va(Ua.a) + 0.8, Wa(Ya[0].y) - 1.3, Va(Ua.b) - 0.8, Wa(Ya[0].y) - 1.3, 0.35);
Ja.pts.forEach(function (bb) {
var cb = 0.055 * Ma, db = Va(bb.s), eb = !!(bb.q && bb.q.semFerro), fb = eb ? Math.min(Pa, bb.q.ate) : Pa, gb = l(Ja.entrada.vaos).some(function (hb) { return bb.s > hb.x0 && bb.s < hb.x1; }); if (gb) return;
Ga.add('<rect data-cam="MET-HACHURA" x="' + o(db - cb) + '" y="' + o(Wa(fb)) + '" width="' + o(2 * cb) + '" height="' + o(fb * Ma) + '" fill="#4a4a4a" fill-opacity="0.32" stroke="#4a4a4a" stroke-width="0.13" stroke-dasharray="1.2 0.8"/>');
if (!eb) S(Ga, db, Wa(0) + 1, db, Wa(Pa) - 2.5, 0.5); Q(Ga, db - 0.0375 * Ma, Wa(0.13), 0.075 * Ma, 0.10 * Ma, v, 0.9, 0.18);
});
l(Ja.telas).forEach(function (bb) { bb.ys.forEach(function (cb, db) { S(Ga, Va(bb.s0), Wa(cb), Va(bb.s1), Wa(cb), 0.7, h().COR); if (db) return; var eb = "TELA " + bb.n, fb = c().largTexto(eb, 2.1), gb = Va(bb.s1) + 3.2, hb = Va(Ua.b); if (gb + fb > hb) gb = Va(bb.s0) - 3.2 - fb; Ga.cheio([[gb - 0.6, Wa(cb) - 1.6], [gb + fb + 0.6, Wa(cb) - 1.6], [gb + fb + 0.6, Wa(cb) + 1.6], [gb - 0.6, Wa(cb) + 1.6]], "#ffffff"); Ga.texto(gb, Wa(cb), eb, 2.1, { meio: true, cor: h().COR }); }); });
Ja.pag.fiadas.forEach(function (bb) { var cb = Wa(bb.y + bb.a / 2), db = Va(Ua.a) - 4.4; if (bb.a * Ma < 2.7) return; if (bb.k % 2) Ga.circ(db, cb, 1.65, "MET-FINA"); else Ga.ponto(db, cb, 1.65, "#14233B"); Ga.texto(db, cb, String(bb.k + 1), 2.1, { al: "C", meio: true, cor: bb.k % 2 ? "#111" : "#ffffff", semCaixa: true }); });
var Za = l(Ja.entrada.vaos).slice().sort(function (bb, cb) { return bb.x0 - cb.x0; });
Za.forEach(function (bb) {
var cb = l(Ja.entrada.vaos).indexOf(bb), db = Ja.pag.vergas.filter(function (ob) { return ob.vao === cb && ob.tipo === "verga"; })[0], eb = Ja.pag.vergas.some(function (ob) { return ob.vao === cb && ob.tipo === "contraverga"; }), fb = db ? N(Ha, Ia, Ja, db) : null, gb = (bb.x1 - bb.x0) * Ma - 3;
Ga.ret(Va(bb.x0), Wa(bb.y1), (bb.x1 - bb.x0) * Ma, (bb.y1 - bb.y0) * Ma, "MET-SECUNDARIO");
var hb = [(bb.tipo === "porta" ? "PORTA " : "JANELA ") + q(bb.x1 - bb.x0) + " x " + q(bb.y1 - bb.y0)]; if (bb.tipo !== "porta") hb.push("PEITORIL " + q(bb.y0));
if (db && db.modo === "concreto") hb.push((fb && fb.ok ? "VIGA DE CONCRETO " + (db.marca ? db.marca + " " : "") + q(Ja.l) + " x " + q(fb.h) + ", " + fb.barras.texto.replace("φ", "Ø") + ", ESTRIBO " + fb.estribo.texto.replace("φ", "Ø") + ", APOIO " + q(fb.apoio) + (fb.viga && fb.viga.contato && fb.viga.contato.graute ? ", FUROS DO APOIO COM GRAUTE ATÉ O CHÃO" : "") : "VIGA DE CONCRETO NÃO PASSA NO CÁLCULO: REFAZER"));
else if (db && fb && !fb.ok) hb.push("VERGA EM CANALETA NÃO PASSA NO CÁLCULO: NÃO EXECUTAR");
else if (db) hb.push("VERGA " + (db.marca ? db.marca + " " : "") + (fb && fb.barras ? fb.barras.texto.replace("φ", "Ø") : x) + (fb && fb.fiadas > 1 ? ", " + fb.fiadas + " FIADAS COM GRAUTE" : "") + (fb && fb.estribo ? ", ESTRIBO " + fb.estribo.texto.replace("φ", "Ø") : "")); if (eb) { var ib = Ja.pag.vergas.filter(function (ob) { return ob.vao === cb && ob.tipo === "contraverga"; })[0]; hb.push("CONTRAVERGA " + (ib.marca ? ib.marca + " " : "") + x); }
var jb = 2.5, kb = Wa(bb.y0) - Wa(bb.y1) - 2, lb = hb; function mb(ob) { return [].concat.apply([], ob.map(function (pb) { return c().quebrar(pb, jb, gb); })); }
hb = mb(lb); if (hb.length * jb * 1.5 > kb) { jb = 2; hb = mb(lb); } if (hb.length * jb * 1.5 > kb) hb = mb(lb.map(function (ob, pb) { var qb = /^(CONTRAVERGA|VERGA) ([A-Z]+\d+) /.exec(ob); return !pb || /EXECUTAR|REFAZER|NÃO/.test(ob) ? ob : qb ? qb[2] : /^PEITORIL/.test(ob) ? ob : null; }).filter(Boolean)); var nb = (Wa(bb.y1) + Wa(bb.y0)) / 2 - (hb.length - 1) * jb * 0.75; if (gb > 10) hb.forEach(function (ob, pb) { Ga.texto(Va((bb.x0 + bb.x1) / 2), nb + pb * jb * 1.5, ob, jb, { al: "C", meio: true, cor: fb && !fb.ok && /NÃO (PASSA|EXECUTAR)|EXECUTAR|REFAZER/.test(ob) ? u : null }); });
});
var _a = -((Ja.entrada.ini && Ja.entrada.ini.t) || 0) / 2, $a = [0]; Za.forEach(function (bb) { $a.push(bb.x0, bb.x1); }); $a.push(Qa); $a = $a.filter(function (bb, cb) { return !cb || bb - $a[cb - 1] > 0.005; }); _a = _a;
Ga.cadeia($a.map(function (bb) { return [Va(bb), Wa(0) + 1.2]; }), -6.5, $a.slice(1).map(function (bb, cb) { return q(bb - $a[cb]); }));
if ($a.length > 2) Ga.cota(Va(0), Wa(0) + 1.2, Va(Qa), Wa(0) + 1.2, -13, q(Qa));
var ab = [0]; if (Za[0]) ab.push(Za[0].y0, Za[0].y1); ab.push(Pa); ab = ab.filter(function (bb, cb) { return !cb || bb - ab[cb - 1] > 0.005; }); Ga.cadeia(ab.map(function (bb) { return [Va(Ua.b), Wa(bb)]; }), -7, ab.slice(1).map(function (bb, cb) { return q(bb - ab[cb]); }));
Ga.textos(Ka + 12, Wa(0) + 18, [Z(Ja)], 2.5, { wmax: Math.max(70, (Qa + Ja.l) * Ma) });
}
function ba(Ga, Ha, Ia, Ja, Ka, La) {
Q(Ga, Ja(Ha.x0), Ka(Ha.y1), (Ha.x1 - Ha.x0) * La, (Ha.y1 - Ha.y0) * La, "#d9d6cf", 1, 0.5); var Ma = Ia && Ia.viga; if (!Ma) return; var Na = 0.03, Oa = Ma.posicoes.filter(function (Sa) { return Sa.tipo === "estribo"; })[0];
[[Ha.y0 + Na + 0.012, 0.5], [Ha.y1 - Na - 0.01, 0.35]].forEach(function (Sa) { S(Ga, Ja(Ha.x0 + Na), Ka(Sa[0]), Ja(Ha.x1 - Na), Ka(Sa[0]), Sa[1]); });
if (Oa) for (var Pa = 0, Qa = Oa.zonas[0].n; Pa < Qa; Pa++) { var Ra = Ha.x0 + Na + (Ha.x1 - Ha.x0 - 2 * Na) * Pa / (Qa - 1); S(Ga, Ja(Ra), Ka(Ha.y0 + Na), Ja(Ra), Ka(Ha.y1 - Na), 0.18); }
}
function ca(Ga, Ha) {
var Ia = Ga.geo.area, Ja = Ha.paredes.some(function (Sa) { return $(Sa, 40).w > Ia.w - 8; }) ? 50 : 25, Ka = 1000 / Ja, La = Ia.w - 8, Ma = Ia.h - 16 - 22, Na = [], Oa = null, Pa = 0, Qa = 0, Ra = 0;
if (Ja === 50 && Ha.paredes.some(function (Sa) { return $(Sa, 20).w > Ia.w - 8; })) { Ja = 100; Ka = 10; }
Ha.paredes.slice().sort(function (Sa, Ta) { return da(Sa.nome, Ta.nome); }).forEach(function (Sa) {
var Ta = $(Sa, Ka); if (!Oa) { Oa = []; Na.push(Oa); Pa = 0; Qa = 0; Ra = 0; }
if (Pa + Ta.w > La) { Pa = 0; Qa += Ra + 6; Ra = 0; } if (Qa + Ta.h > Ma) { Oa = []; Na.push(Oa); Pa = 0; Qa = 0; Ra = 0; }
Oa.push({ w: Sa, x: Pa, y: Qa }); Pa += Ta.w + 6; Ra = Math.max(Ra, Ta.h);
});
return { es: Ja, k: Ka, folhas: Na };
}
function da(Ga, Ha) { return Number(Ga.replace(/\D/g, "")) - Number(Ha.replace(/\D/g, "")); }
function ea(Ga, Ha, Ia, Ja) {
var Ka = Ga.D, La = Ga.geo.area; c().tituloVista(Ka, La.x + 4, La.y + 2, "ELEVAÇÕES - " + Ha.nome.toUpperCase() + (Ia.folhas.length > 1 ? " (" + (Ja + 1) + "/" + Ia.folhas.length + ")" : ""), "ESCALA 1:" + Ia.es);
Ia.folhas[Ja].forEach(function (Pa) { aa(Ka, Ga.d, Ha, Pa.w, La.x + 4 + Pa.x, La.y + 16 + Pa.y, Ia.k); });
var Ma = La.y + La.h - 14, Na = La.x + 4, Oa = Ka.E.T.nota;
[["#14233B", "FIADA ÍMPAR (IGUAL À 1ª)", function (Pa, Qa) { Ka.ponto(Pa + 4.5, Qa + 2.5, 1.8, "#14233B"); }], ["", "FIADA PAR (IGUAL À 2ª)", function (Pa, Qa) { Ka.circ(Pa + 4.5, Qa + 2.5, 1.8, "MET-FINA"); }],
["", "GRAUTE", function (Pa, Qa) { Q(Ka, Pa + 2, Qa, 5, 5, "#4a4a4a", 0.32); }], ["", "FERRO", function (Pa, Qa) { S(Ka, Pa, Qa + 2.5, Pa + 9, Qa + 2.5); }], ["", "BOCA DE VISITA", function (Pa, Qa) { Q(Ka, Pa + 3, Qa + 0.5, 3, 4, v, 0.9); }], ["", "TELA DE AMARRAÇÃO", function (Pa, Qa) { S(Ka, Pa, Qa + 2.5, Pa + 9, Qa + 2.5, 0.7, h() ? h().COR : null); }], ["", "PAREDE QUE ENTRA", function (Pa, Qa) { Q(Ka, Pa, Qa, 9, 5, "#c9c9c9", 0.7); }]]
.concat(Ha.paredes.some(function (Pa) { return l(Pa.pag.vergas).some(function (Qa) { return Qa.modo === "concreto"; }); }) ? [["", "VIGA DE CONCRETO", function (Pa, Qa) { Q(Ka, Pa, Qa, 9, 5, "#9aa3ad", 0.6, 0.35); }]] : [])
.concat(Object.keys(j().CORES).filter(function (Pa) { return Ha.paredes.some(function (Qa) { return Qa.pag.pecas.some(function (Ra) { return H(Ra) === Pa; }); }); }).map(function (Pa) { var Qa = I(Pa); return ["", { inteiro: "INTEIRO", meio: "MEIO", "amarracao-l": "CANTO", "amarracao-t": "AMARRAÇÃO EM T", compensador: "COMPENSADOR", cortado: "CORTADO", canaleta: "CANALETA COM GRAUTE", "canaleta-j": "CANALETA J (O TRAÇO É A ABA BAIXA, ONDE A LAJE APOIA)" }[Pa] || Pa.toUpperCase(), function (Ra, Sa) { Q(Ka, Ra, Sa, 9, 5, Qa.cor, Qa.op, 0.25); R(Ka, Ra, Sa, 9, 5, Qa.marca); }]; }))
.forEach(function (Pa) { var Qa = 12 + c().largTexto(Pa[1], Oa) + 6; if (Na + Qa > La.x + La.w - 2) { Na = La.x + 4; Ma += 7.5; } Pa[2](Na, Ma); Ka.texto(Na + 11, Ma + 2.5, Pa[1], Oa, { meio: true }); Na += Qa; });
return { escala: "1:" + Ia.es };
}
function fa(Ga, Ha, Ia, Ja) {
function Ka(La, Ma) { return [Ha + La * Ja, Ia - Ma * Ja]; }
return { p: Ka, k: Ja, ret: function (La, Ma, Na, Oa, Pa, Qa, Ra, Sa) { var Ta = Ka(La, Ma + Oa); Q(Ga, Ta[0], Ta[1], Na * Ja, Oa * Ja, Pa, Qa, Ra, Sa); }, lin: function (La, Ma, Na, Oa, Pa) { var Qa = Ka(La, Ma), Ra = Ka(Na, Oa); Ga.linha(Qa[0], Qa[1], Ra[0], Ra[1], Pa || "MET-SECUNDARIO"); },
fe: function (La, Ma, Na, Oa, Pa) { var Qa = Ka(La, Ma), Ra = Ka(Na, Oa); S(Ga, Qa[0], Qa[1], Ra[0], Ra[1], Pa); }, bola: function (La, Ma, Na) { var Oa = Ka(La, Ma); W(Ga, Oa[0], Oa[1], Na || 0.8); },
cota: function (La, Ma, Na, Oa, Pa, Qa) { var Ra = Ka(La, Ma), Sa = Ka(Na, Oa); Ga.cota(Ra[0], Ra[1], Sa[0], Sa[1], Pa, Qa); }, ch: function (La, Ma, Na, Oa, Pa) { var Qa = Ka(La, Ma), Ra = Ka(Na, Oa); Ga.chamada(Qa[0], Qa[1], Ra[0], Ra[1], Pa, { h: 2.5 }); },
conc: function (La, Ma, Na, Oa) { var Pa = Ka(La, Ma + Oa); Q(Ga, Pa[0], Pa[1], Na * Ja, Oa * Ja, "#cfd4da", 1, 0.5); }, gr: function (La, Ma, Na, Oa) { var Pa = Ka(La, Ma + Oa); Q(Ga, Pa[0], Pa[1], Na * Ja, Oa * Ja, "#4a4a4a", 0.45, 0.13); } };
}
function ga(Ga, Ha, Ia, Ja, Ka, La) { for (var Ma = 0; Ma < Ka; Ma++) { var Na = Ia + Ma * 20; Ga.ret(Ha, Na, Ja, 1, "#d9d6cf", 1, 0.1); Ga.ret(Ha, Na + 1, 2.5, 19, "#9a9a9a", 0.45, 0.25); Ga.ret(Ha + Ja - 2.5, Na + 1, 2.5, 19, "#9a9a9a", 0.45, 0.25); if (La) Ga.gr(Ha + 2.5, Na, Ja - 5, 20); } }
function ha(Ga, Ha, Ia, Ja, Ka, La, Ma) { var Na = (La || 19) - 2.5, Oa = (Ma || (Ka ? 11 : 19)) - 2.5; Ga.ret(Ha, Ia, Ja, 2.5, "#0fa3a3", 0.5, 0.25); Ga.ret(Ha, Ia + 2.5, 2.5, Na, "#0fa3a3", 0.5, 0.25); Ga.ret(Ha + Ja - 2.5, Ia + 2.5, 2.5, Oa, "#0fa3a3", 0.5, 0.25); Ga.gr(Ha + 2.5, Ia + 2.5, Ja - 5, Na); Ga.bola(Ha + 4.6, Ia + 5); Ga.bola(Ha + Ja - 4.6, Ia + 5); }
function ia(Ga) {
var Ha = null, Ia = false;
l(Ga.pavs).forEach(function (Ja) { Ja.paredes.forEach(function (Ka) {
var La = l(Ka.entrada.apoios);
if (La.length && !Ka.pag.canaletaJ) Ia = true;
if (Ha || !Ka.pag.canaletaJ) return;
var Ma = Ka.pag.pecas.filter(function (Pa) { return Pa.papel === "canaleta-j"; })[0], Na = Ma && f().unidade(Ma.u); if (!Na) return;
var Oa = La.filter(function (Pa) { return Pa.lado === Ma.lado; })[0] || La[0];
Ha = { alta: Math.round(Na.a * 100), baixa: Math.round((Na.aBaixo || Na.a - 0.05) * 100), laje: Math.round((Oa.base - Ma.y) * 1000) / 10, esp: Math.round((Oa.topo - Oa.base) * 1000) / 10 };
}); });
return { j: Ha, semJ: Ia };
}
function ja(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = b("AlvAssentamento", "./alvassentamento.js"), Na = b("AlvAssentamento3D", "./alvassentamento3d.js"), Oa = f().familia(Ka).pecas, Pa = f().unidade(Oa.inteiro), Qa = Pa.l, Ra = Pa.c + 0.01, Sa = f().unidade(Oa["amarracao-l"] || Oa.inteiro), Ta = -Qa / 2 + Sa.c + 2 * Ra, Ua = Ja;
var Va = La ? [{ id: "a", cx: 0, cz: 0, L: Ta * 2, r: 0 }, { id: "b", cx: 0, cz: Ta / 2, L: Ta, r: -Math.PI / 2 }] : [{ id: "a", cx: Ta / 2, cz: 0, L: Ta, r: 0 }, { id: "b", cx: 0, cz: Ta / 2, L: Ta, r: -Math.PI / 2 }];
var Wa = Na.paredesDoEstado({ caixas: Va.map(function (Za) { return { id: Za.id, tipo: "parede", cx: Za.cx, cz: Za.cz, cy: 1.4, comprimento: Za.L, altura: 2.8, espessura: Qa, rotY: Za.r, alvFamilia: Ka }; }) }, {}, true, y, z), Xa = 0;
var Ya = 0; [1, 2].forEach(function (Za, _a) {
if (La) { Xa = 0; if (_a) Ia += Ya + 13; }
var $a = 1e9, ab = -1e9, bb = 1e9, cb = []; Wa.forEach(function (eb) { var fb = j().planta(eb.c, Ma.paginar(eb.entrada), { fiada: Za }); fb.blocos.forEach(function (gb) { cb.push(gb); gb.pts.forEach(function (hb) { $a = Math.min($a, hb[0]); ab = Math.max(ab, hb[0]); bb = Math.min(bb, hb[1]); }); }); });
function db(eb) { return [Ha + Xa + (eb[0] - $a) * Ua, Ia + (eb[1] - bb) * Ua]; }
cb.forEach(function (eb) { var fb = I(eb.tipo), gb = eb.pts.map(db); O(Ga, gb, fb.cor, fb.op, 0.25); eb.alveolos.forEach(function (ib) { O(Ga, ib.pts.map(db), "#fff", 1, 0.13); }); if (eb.tipo !== "inteiro") { var hb = [(gb[0][0] + gb[2][0]) / 2, (gb[0][1] + gb[2][1]) / 2]; Ga.texto(hb[0], hb[1], q(eb.c), 2.5, { al: "C", meio: true, cor: "#0D1420" }); } });
Ga.texto(Ha + Xa + (ab - $a) * Ua / 2, Ia - 4, Za === 1 ? "1ª FIADA (ÍMPARES)" : "2ª FIADA (PARES)", 2.5, { al: "C" });
Xa += (ab - $a) * Ua + 9; Ya = (Ta + Qa / 2) * Ua;
});
}
function ka(Ga) { var Ha = f().familia(Ga).pecas, Ia = f().unidade(Ha.inteiro), Ja = f().unidade(Ha["amarracao-l"] || Ha.inteiro); return Ja.c + 2 * (Ia.c + 0.01); }
function la(Ga) {
var Ha = Ga.fam, Ia = Math.round(f().unidade(f().familia(Ha).pecas.inteiro).l * 1000) / 10, Ja = [
["CANTO EM L: AMARRAÇÃO", function (Ka, La, Ma, Na, Oa) { ja(Ka, La + 5, Ma + 24, Math.min(82, (Na - 19) / 2 / ka(Ha)), Ha, false); return ["A peça de canto passa numa fiada e a outra parede passa na seguinte.", "Os furos do canto ficam alinhados: levam graute e ferro."]; }],
["ENCONTRO EM T: AMARRAÇÃO", function (Ka, La, Ma, Na, Oa) { ja(Ka, La + (Na - Math.min((Na - 10) / 2 / ka(Ha), (Oa - 46) / 2 / ka(Ha)) * 2 * (ka(Ha) - 0.07)) / 2, Ma + 10, Math.min((Na - 10) / 2 / ka(Ha), (Oa - 46) / 2 / ka(Ha)), Ha, true); return ["Na fiada em que a parede entra, a outra se interrompe.", "Na fiada seguinte, a peça de amarração fica no eixo do encontro."]; }],
["PONTO DE GRAUTE E BOCA DE VISITA (CORTE)", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 26, Ma + Oa - 46, 1.3); Pa.conc(-14, -14, Ia + 28, 14); ga(Pa, 0, 0, Ia, 3, true); Pa.lin(-3, 62, Ia + 3, 64, "MET-FINA"); Pa.fe(Ia / 2, -10, Ia / 2, 74); Pa.fe(Ia / 2 + 2, -10, Ia / 2 + 2, 42); Pa.fe(Ia / 2 + 2, -10, Ia / 2 + 12, -10);
Pa.ret(-0.3, 1, 2.9, 10, v, 0.9, 0.25); Pa.cota(-0.3, 1, -0.3, 11, 7, "10"); Pa.ch(Ia / 2 + 2, 34, Ia + 14, 48, ["TRANSPASSE COM A", "ESPERA DA BASE"]); Pa.ch(Ia / 2, 58, Ia + 14, 66, ["FERRO NO CENTRO", "DO FURO"]); Pa.ch(1, 5, Ia + 14, 16, ["BOCA DE VISITA", "7,5 x 10 CM NO PÉ"]); Pa.ch(6, -7, Ia + 18, -9, ["LAJE OU BALDRAME"]);
return ["Grautear 24 h ou mais depois de assentar, com o furo limpo e molhado.", "Até 3,00 m de altura com adensamento, em camadas de 40 cm; sem adensar, até 1,60 m, com outra boca de visita na fiada do meio.", "Adensar com haste de 10 a 15 mm, nunca com a armadura. Ver o graute sair na boca e só então tampar."]; }],
["VERGA E CONTRAVERGA", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 10, Ma + Oa - 52, 0.64), Qa = 120, Ra = 30, Sa = 45; for (var Ta = 0; Ta < 6; Ta++) for (var Ua = 0; Ua < 6; Ua++) { var Va = Ua * 40 - (Ta % 2 ? 20 : 0), Wa = Ta * 20; [[0, Sa], [Sa + Qa, 210]].forEach(function (Ya) { var Za = Math.max(Va, Ya[0]), _a = Math.min(Va + 39, Ya[1]); if (Ta === 5 || Ta === 0) return; if (_a - Za > 4) Pa.ret(Za, Wa + 1, _a - Za, 19, "#9a9a9a", 0.28, 0.13); }); }
[0, 100].forEach(function (Ya) { for (var Za = Sa - Ra; Za < Sa + Qa + Ra - 1; Za += 40) Pa.ret(Za, Ya + 1, Math.min(39, Sa + Qa + Ra - Za), 19, "#0fa3a3", 0.5, 0.18); Pa.fe(Sa - Ra + 2, Ya + 6, Sa + Qa + Ra - 2, Ya + 6); });
Pa.cota(Sa - Ra, 121, Sa, 121, 5, "APOIO"); Pa.cota(Sa, 121, Sa + Qa, 121, 5, "VÃO"); Pa.cota(Sa + Qa, 121, Sa + Qa + Ra, 121, 5, "APOIO"); var Xa = Pa.p(Sa + Qa / 2, 60); Ka.texto(Xa[0], Xa[1], "VÃO DA JANELA", 2.5, { al: "C" }); Xa = Pa.p(Sa + Qa / 2, 90); Ka.texto(Xa[0], Xa[1], "VERGA: VER QUADRO", 2.5, { al: "C" }); Xa = Pa.p(Sa + Qa / 2, 28); Ka.texto(Xa[0], Xa[1], "CONTRAVERGA: " + x, 2.5, { al: "C" });
return ["Apoio de cada lado: 15 cm até 1,00 m de vão; 30 cm acima disso. Contraverga: 30 cm.", "Verga de duas fiadas ou mais: estribo de um ramo no passo do quadro, com gancho nas duas pontas.", "Escorar a verga até o graute ganhar resistência. Limpar e molhar a canaleta antes de encher."]; }],
["CINTA DE RESPALDO E LAJE (CORTE)", function (Ka, La, Ma, Na, Oa) {
var Pa = ia(Ga.d), Qa = Pa.j || { alta: 19, baixa: 11, laje: 11, esp: 10 }, Ra = 41, Sa = Ra + Qa.laje;
var Ta = fa(Ka, La + 16, Ma + Oa - 34, 1.55); ga(Ta, 0, 0, Ia, 2, false); Ta.ret(0, 40, Ia, 1, "#d9d6cf", 1, 0.1); ha(Ta, 0, Ra, Ia, true, Qa.alta, Qa.baixa); Ta.conc(Ia - 2.5, Sa, 48, Qa.esp); Ta.fe(4, Sa + 2.5, Ia + 42, Sa + 2.5, 0.4); Ta.fe(4, Sa + 2.5, 4, Sa + 7, 0.4);
Ta.ch(4.6, Ra + 5, Ia + 14, 34, ["CANALETA J " + Ia + "×" + Qa.alta + "/" + Qa.baixa + " NA BORDA", x + " CORRIDO"]); Ta.ch(Ia + 30, Sa + Qa.esp / 2, Ia + 20, Math.max(70, Ra + Qa.alta + 8), ["LAJE DE " + String(Qa.esp).replace(".", ",") + " CM NO LADO BAIXO"]); return ["Parede interna: canaleta U. Parede de borda: canaleta J, com o lado alto servindo de forma da laje.", "O ferro da laje entra na cinta. A cinta fecha todas as paredes do pavimento. Junção completa e ferragem: folha LAJE, CINTA E CANALETAS."].concat(Pa.semJ ? ["ATENÇÃO: há parede de borda sem canaleta J que feche a altura desta laje: conferir o arremate (ver avisos)."] : []); }],
["LAJE DE COBERTURA: APOIO DESLIZANTE", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 16, Ma + Oa - 34, 1.55); ga(Pa, 0, 0, Ia, 2, false); Pa.ret(0, 40, Ia, 1, "#d9d6cf", 1, 0.1); ha(Pa, 0, 41, Ia, false); Pa.ret(0, 60, Ia, 1, "#111", 1, 0.1); Pa.conc(0, 61, 52, 10); Pa.ch(3, 60.5, Ia + 14, 48, ["DUAS CAMADAS DE MANTA", "OU TIRA DE NEOPRENE"]); Pa.ch(Ia + 24, 66, Ia + 16, 77, ["LAJE SEM FERRO NA CINTA"]);
return ["Só no último pavimento: a laje dilata com o sol e desliza sobre a cinta, sem trincar a parede.", "Isolar e ventilar a cobertura. No revestimento, deixar friso na linha da laje."]; }],
["ENCUNHAMENTO DA PAREDE DE VEDAÇÃO", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 32, Ma + Oa - 36, 1.4); ga(Pa, 0, 0, Ia, 3, false); Pa.ret(0, 60, Ia, 2.5, "#e0a43a", 0.9, 0.25); Pa.conc(-18, 62.5, Ia + 40, 12); Pa.cota(Ia, 60, Ia, 62.5, -6, "2,5"); Pa.ch(2, 61.2, Ia + 12, 44, ["ARGAMASSA COM", "EXPANSOR, ATÉ 2,5 CM"]); Pa.ch(Ia + 8, 68, Ia + 14, 81, ["LAJE"]);
return ["Só na parede sem função estrutural. A estrutural encosta na laje pela cinta.", "Encunhar depois de erguer três pavimentos acima; em casa térrea, 7 dias depois. Não usar tijolo inclinado.", "Vedação encosta na estrutural com tela na junta, sem amarrar bloco."]; }],
["FIXAÇÃO DA PORTA (PLANTA)", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 8, Ma + Oa - 52, 1.55); Pa.ret(0, 0, 24, Ia, "#9a9a9a", 0.45, 0.25); Pa.gr(12, 2.5, 9.5, Ia - 5); Pa.bola(17, Ia / 2); Pa.ret(24, 0.5, 1.5, Ia - 1, "#f2c94c", 0.9, 0.18); Pa.ret(25.5, -0.8, 3.5, Ia + 1.6, "#a9713d", 0.7, 0.35); Pa.ret(29, 1, 50, 3.5, "#d7b48a", 0.7, 0.25);
Pa.cota(25.5, -0.8, 29, -0.8, -6, "3,5"); Pa.ch(24.8, Ia - 1, 30, Ia + 10, ["ESPUMA DE POLIURETANO", "OU PARAFUSO COM BUCHA"]); Pa.ch(17, Ia / 2, 6, Ia + 10, ["GRAUTE"]); Pa.ch(50, 2, 54, -10, ["FOLHA DA PORTA"]);
return ["Vão da parede = folha + dois batentes de 3,5 cm + folga da fixação.", "Batente de madeira: espuma ou parafuso, em três alturas de cada lado. Batente de metal: parafuso com bucha.", "Conferir prumo e esquadro antes de fixar. O batente entra depois da parede pronta."]; }],
["ELETRODUTO E CAIXINHA", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 12, Ma + Oa - 40, 0.68); for (var Qa = 0; Qa < 6; Qa++) for (var Ra = -1; Ra < 4; Ra++) { var Sa = Ra * 40 + (Qa % 2 ? 20 : 0), Ta = Math.max(0, Sa), Ua = Math.min(120, Sa + 39); if (Ua - Ta > 4) Pa.ret(Ta, Qa * 20 + 1, Ua - Ta, 19, "#9a9a9a", 0.28, 0.13); } Pa.conc(-6, 120, 132, 10); Pa.lin(50, 126, 50, 40, "MET-OCULTA"); Pa.lin(53, 126, 53, 40, "MET-OCULTA"); Pa.lin(53, 126, 112, 126, "MET-OCULTA"); Pa.lin(53, 123, 112, 123, "MET-OCULTA"); Pa.ret(46, 28, 10, 12, "#1463C7", 0.5, 0.3);
Pa.ch(51.5, 84, 132, 92, ["ELETRODUTO NO FURO", "VERTICAL DO BLOCO"]); Pa.ch(52, 33, 132, 44, ["CAIXINHA 4 x 2 NO BLOCO", "CORTADO NA BANCADA"]); Pa.ch(100, 124.5, 132, 134, ["NA HORIZONTAL, SÓ PELA LAJE"]);
return ["Nunca abrir rasgo horizontal nem em diagonal em parede estrutural.", "Eletroduto não ocupa furo com graute. Marcar os pontos na planta da 1ª fiada antes de assentar."]; }],
["TUBO DE ÁGUA E ESGOTO: SHAFT (PLANTA)", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 8, Ma + Oa - 44, 1.1); Pa.ret(0, 40, 110, Ia, "#9a9a9a", 0.45, 0.25); Pa.ret(20, 10, 5, 30, "#e6e9ee", 1, 0.25); Pa.ret(80, 10, 5, 30, "#e6e9ee", 1, 0.25); Pa.ret(20, 5, 65, 5, "#e6e9ee", 1, 0.25); [[38, 27, 5], [54, 25, 5], [67, 28, 2.5], [74, 28, 1.6]].forEach(function (Qa) { var Ra = Pa.p(Qa[0], Qa[1]); Ka.circ(Ra[0], Ra[1], Qa[2] * Pa.k, "MET-SECUNDARIO"); });
Pa.ch(100, 45, 92, 62, ["PAREDE ESTRUTURAL:", "NENHUM TUBO DENTRO"]); Pa.ch(60, 7, 92, -2, ["FECHAMENTO QUE ABRE"]); Pa.ch(38, 27, 30, -6, ["ESGOTO"]); return ["Prumada e ramal passam em shaft, em parede de vedação (parede hidráulica) ou em enchimento por fora do bloco.", "Onde o tubo atravessa a laje, deixar a passagem na concretagem."]; }],
["JUNTA DE CONTROLE (PLANTA)", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 12, Ma + Oa - 62, 1.5); Pa.ret(0, 0, 40, Ia, "#9a9a9a", 0.45, 0.25); Pa.ret(41.2, 0, 40, Ia, "#9a9a9a", 0.45, 0.25); Pa.ret(40, 1.5, 1.2, Ia - 3, "#e6e9ee", 1, 0.13); Pa.ret(40, 0, 1.2, 1.5, "#111", 1, 0.1); Pa.ret(40, Ia - 1.5, 1.2, 1.5, "#111", 1, 0.1); Pa.fe(28, Ia / 2, 53, Ia / 2); Pa.ch(40.6, Ia - 0.5, 52, Ia + 12, ["SELANTE NAS DUAS FACES"]); Pa.ch(40.6, 5, 52, -9, ["ISOPOR OU CORTIÇA"]); Pa.ch(30, Ia / 2, 34, Ia + 20, ["BARRA ENGRAXADA NUM LADO"]); Pa.cota(40, 0, 41.2, 0, -14, "1,2");
return ["Junta a prumo de 10 a 15 mm, do baldrame à cinta. O selante acompanha o movimento.", "Distância entre juntas: ver o memorial. O revestimento tem friso na mesma linha."]; }],
["ASSENTAMENTO E SEQUÊNCIA", function (Ka, La, Ma, Na, Oa) {
var Pa = fa(Ka, La + 8, Ma + 32, 1.25); Pa.ret(0, 0, 39, Ia, "#ffffff", 1, 0.25); [2.5, 20.8].forEach(function (Ya) { Pa.ret(Ya, 2.5, 15.7, Ia - 5, "#fff", 1, 0.18); }); [[0, 0, 39, 2.2], [0, Ia - 2.2, 39, 2.2]].concat(Ga.parcial ? [] : [[0, 2.2, 2.2, Ia - 4.4], [36.8, 2.2, 2.2, Ia - 4.4], [18.4, 2.2, 2.2, Ia - 4.4]]).forEach(function (Ya) { Pa.ret(Ya[0], Ya[1], Ya[2], Ya[3], "#b59f7a", 0.9, 0.1); }); Pa.ch(20, Ia - 1, 46, Ia - 1, [Ga.parcial ? "ARGAMASSA SÓ NAS PAREDES" : "ARGAMASSA EM TODA", Ga.parcial ? "DE FORA DO BLOCO" : "A FACE DO BLOCO"]);
var Qa = fa(Ka, La + 14, Ma + 98, 0.38), Ra = 5; Qa.conc(-6, -8, 326, 8);
for (var Sa = 0; Sa < Ra; Sa++) for (var Ta = 0; Ta < 8; Ta++) { var Ua = Ta * 40 - (Sa % 2 ? 20 : 0), Va = Math.max(0, Ua), Wa = Math.min(319, Ua + 39), Xa = (Ra - Sa) * 20 + 20; if (Wa - Va > 4 && (Wa <= Xa + 20 || Va >= 319 - Xa - 20 || Sa === 0)) Qa.ret(Va, Sa * 20 + 1, Wa - Va, 19, Sa === 0 ? "#f2c94c" : "#9a9a9a", Sa === 0 ? 0.6 : 0.3, 0.13); }
Qa.fe(-6, 41, 325, 41, 0.3); Qa.ch(160, 41, 130, 66, ["LINHA NIVELADA"]); Qa.ch(20, 70, 60, 112, ["CANTO EM DEGRAU PRIMEIRO"]);
return ["1. Limpar e nivelar a base; conferir as esperas de ferro com a planta.", "2. Marcar os eixos e assentar os cantos da 1ª fiada, com esquadro.", "3. Completar a 1ª fiada com as bocas de visita e os vãos das portas.", "4. Subir os cantos em degrau; linha em toda fiada; junta de 10 mm.", "5. Passar eletroduto e caixinha junto com a fiada; raspar a sobra de massa dentro dos furos.", "6. Contraverga, vergas e cinta em canaleta.", "7. Limpar os furos, conferir o ferro e grautear 24 h depois.", "8. Montar a laje. Bloco com 21 dias ou mais de fabricado."]; }]
];
return Ja;
}
function ma(Ga) {
var Ha = Ga.D, Ia = Ga.geo.area, Ja = la(Ga), Ka = 4, La = 3, Ma = 5, Na = (Ia.w - 4 - (Ka - 1) * Ma) / Ka, Oa = (Ia.h - 18 - (La - 1) * Ma) / La; c().tituloVista(Ha, Ia.x + 4, Ia.y + 2, "DETALHES DE MONTAGEM", "SEM ESCALA, MEDIDAS EM CENTÍMETROS");
Ja.forEach(function (Pa, Qa) {
var Ra = Ia.x + 2 + (Qa % Ka) * (Na + Ma), Sa = Ia.y + 16 + Math.floor(Qa / Ka) * (Oa + Ma); Ha.ret(Ra, Sa, Na, Oa, "MET-FINA");
Ha.circ(Ra + 6, Sa + 6, 3.6, "MET-SECUNDARIO"); Ha.texto(Ra + 6, Sa + 6, String(Qa + 1), 3, { al: "C", meio: true }); c().quebrar(Pa[0], 3, Na - 16).forEach(function (Wa, Xa) { Ha.texto(Ra + 12, Sa + 7 + Xa * 4.2, Wa, 3, { peso: 0.2 }); });
var Ta = Pa[1](Ha, Ra, Sa + 12, Na, Oa - 12) || [], Ua = 0; Ta.forEach(function (Wa) { Ua += c().quebrar(Wa, 2.3, Na - 8).length * 3.3 + 0.6; }); var Va = Sa + Oa - 2.5 - Ua; Ta.forEach(function (Wa) { Va += Ha.textos(Ra + 4, Va, [Wa], 2.3, { wmax: Na - 8 }) + 0.6; });
});
return { escala: "SEM ESCALA" };
}
function na(Ga, Ha) { var Ia = Ha.apoio, Ja = Ga.d.pavs[Ha.pav]; if (Ja) Ja.paredes.forEach(function (Ka) { if (Ka.id !== Ha.parede) return; Ka.pag.vergas.forEach(function (La) { if (La.tipo === "verga" && N(Ga.d, Ja, Ka, La) === Ha) Ia = Math.max(Ia, La.apoio || 0); }); }); return Ia; }
function oa(Ga, Ha) { var Ia = "", Ja = Ga.d.pavs[Ha.pav]; if (Ja) Ja.paredes.forEach(function (Ka) { if (Ka.id !== Ha.parede) return; Ka.pag.vergas.forEach(function (La) { if (La.tipo === "verga" && La.marca && N(Ga.d, Ja, Ka, La) === Ha) Ia = La.marca; }); }); return Ia || "-"; }
function pa(Ga) {
var Ha = Ga.D, Ia = Ga.geo.area, Ja = Ha.E.T, Ka = Ga.q, La = Ia.x + 4, Ma = Ia.y + 2, Na = Ga.d.resultado; c().tituloVista(Ha, La, Ma, "QUADROS DE MATERIAIS E DE RESISTÊNCIA", null); Ma += 12;
if (Na) {
Ha.texto(La, Ma + 3, "RESISTÊNCIAS POR PAVIMENTO (MPa)", Ja.marca, { peso: 0.2 }); Ma += 6; var Oa = Na.pavimentos.slice().reverse().map(function (ab) { return [ab.nome.toUpperCase(), p(ab.bloco.fbk, 0), p(ab.bloco.fpk, 1), p(ab.bloco.fpkG, 1), p(ab.bloco.fa, 0), p(ab.bloco.fgk, 0), p(ab.usoMax * 100, 0) + "%"]; });
Ha.tabela(La, Ma, [{ t: "PAVIMENTO", w: 60 }, { t: "BLOCO fbk", w: 32 }, { t: "PRISMA OCO fpk", w: 42 }, { t: "PRISMA CHEIO fpk*", w: 46 }, { t: "ARGAMASSA fa", w: 38 }, { t: "GRAUTE fgk", w: 34 }, { t: "APROVEITAMENTO", w: 42 }], Oa, { fs: 2.5, fsc: 2.5, hl: 5 }); Ma += 6 + Oa.length * 5 + 10;
if (l(Na.vergas).length) {
Ha.texto(La, Ma + 3, "VERGAS", Ja.marca, { peso: 0.2 }); Ma += 6; var Pa = Na.vergas.map(function (ab) { return [ab.nome, Ga.d.pavs[ab.pav] ? Ga.d.pavs[ab.pav].nome.toUpperCase() : "", oa(Ga, ab), q(ab.vao), ab.tipo === "concreto" ? "CONCRETO, h " + q(ab.h) : ab.fiadas + (ab.fiadas > 1 ? " FIADAS" : " FIADA"), ab.barras ? ab.barras.texto.replace("φ", "Ø") : "-", ab.estribo ? ab.estribo.texto.replace("φ", "Ø") : "-", q(na(Ga, ab)), p(ab.g + ab.q, 1), ab.ok ? "PASSA" : "NÃO PASSA"]; }), Qa = Math.floor((Ia.h * 0.42) / 5), Ra = Math.ceil(Pa.length / Qa);
for (var Sa = 0; Sa < Math.min(Ra, 2); Sa++) Ha.tabela(La + Sa * 300, Ma, [{ t: "PAREDE", w: 22 }, { t: "PAVIMENTO", w: 38 }, { t: "DESENHO", w: 24 }, { t: "VÃO (cm)", w: 24 }, { t: "TIPO", w: 38 }, { t: "FERRO", w: 28 }, { t: "ESTRIBO", w: 32 }, { t: "APOIO (cm)", w: 28 }, { t: "CARGA (kN/m)", w: 32 }, { t: "RESULTADO", w: 28 }], Pa.slice(Sa * Qa, (Sa + 1) * Qa), { fs: 2.5, fsc: 2.5, hl: 5 });
if (Pa.length > 2 * Qa) Ga.avisos.push("Quadro de vergas: " + (Pa.length - 2 * Qa) + " linha(s) não couberam na folha; estão todas no memorial."); Ma += 6 + Math.min(Qa, Pa.length) * 5 + 10;
}
}
var Ta = 300, Ua = 152 + Ga.d.pavs.length * 36; if (Na && Ua < Ia.w - Ta - 6) { La += Ta; Ma = Ia.y + 14; }
Ha.texto(La, Ma + 3, "MATERIAIS", Ja.marca, { peso: 0.2 }); Ma += 6; var Va = Ga.d.pavs, Wa = Object.keys(Ka.total.pecas).sort(), Xa = [{ t: "ITEM", w: 110 }, { t: "UN", w: 12 }].concat(Va.map(function (ab) { return { t: ab.nome.toUpperCase(), w: 36 }; })).concat([{ t: "TOTAL", w: 30 }]);
var Ya = Wa.map(function (ab) { return [ab.toUpperCase(), "PÇ"].concat(Ka.pavs.map(function (bb) { return String(bb.pecas[ab] || 0); })).concat([String(Ka.total.pecas[ab])]); });
[["ARGAMASSA DE ASSENTAMENTO", "m³", "argamassa", 2], ["GRAUTE NOS FUROS", "m³", "grauteV", 2], ["GRAUTE NAS CANALETAS", "m³", "grauteH", 2], ["ÁREA DE PAREDE (SEM OS VÃOS)", "m²", "area", 1]].concat(Ka.total.vigaV > 0 ? [["CONCRETO DAS VIGAS SOBRE VÃOS", "m³", "vigaV", 2], ["FÔRMA DAS VIGAS SOBRE VÃOS", "m²", "vigaF", 1]] : []).concat([["PONTOS DE GRAUTE", "UN", "pontos", 0]]).forEach(function (ab) { Ya.push([ab[0], ab[1]].concat(Ka.pavs.map(function (bb) { return p(bb[ab[2]], ab[3]); })).concat([p(Ka.total[ab[2]], ab[3])])); });
Ka.total.acoL.forEach(function (ab) { Ya.push(["AÇO CA-50 Ø" + String(ab.fi).replace(".", ","), "kg"].concat(Ka.pavs.map(function (bb) { var cb = bb.acoL.filter(function (db) { return db.fi === ab.fi; })[0]; return p(cb ? cb.kg : 0, 1); })).concat([p(ab.kg, 1)])); });
var Za = b("AlvTela", "./alvtela.js"); if (Za) { var _a = function (ab) { return Za.resumo([].concat.apply([], l(ab).map(function (bb) { return bb.ys.map(function () { return bb; }); }))); }, $a = _a([].concat.apply([], Va.map(function (ab) { return l(ab.telas); }))); $a.forEach(function (ab) { Ya.push([Za.nome(ab).toUpperCase(), "PÇ"].concat(Va.map(function (bb) { var cb = _a(bb.telas).filter(function (db) { return db.cod === ab.cod && db.larg === ab.larg; })[0]; return String(cb ? cb.n : 0); })).concat([String(ab.n)])); }); }
Ha.tabela(La, Ma, Xa, Ya, { fs: 2.5, fsc: 2.5, hl: 6 }); Ma += 10 + Ya.length * 6; Ha.textos(La, Ma, ["Quantidades sem perda. Aço: barra do ponto com a altura da parede, a laje e a emenda; vergas e contravergas com o comprimento da canaleta; viga de concreto com a lista de ferros da folha dela; cinta com a canaleta e as dobras dos cantos e encontros."], 2.5, { wmax: Ua });
return { escala: "-" };
}
function qa(Ga) {
var Ha = Ga.D, Ia = Ga.geo.area, Ja = Ha.E.T, Ka = Ga.d.resultado.trechos.filter(function (ab) { return ab.pav === 0; }), La = [], Ma = []; Ka.forEach(function (ab) { La.push(ab.a.x, ab.b.x); Ma.push(ab.a.z, ab.b.z); });
var Na = Math.min.apply(null, La), Oa = Math.min.apply(null, Ma), Pa = Math.max.apply(null, La) - Na, Qa = Math.max.apply(null, Ma) - Oa, Ra = 30, Sa = Ia.w - 2 * Ra, Ta = Ia.h - 2 * Ra - 24, Ua = w.filter(function (ab) { return Pa * 1000 / ab <= Sa && Qa * 1000 / ab <= Ta; })[0] || 250, Va = 1000 / Ua, Wa = Ia.x + Ra + (Sa - Pa * Va) / 2, Xa = Ia.y + 18 + Ra + (Ta - Qa * Va) / 2;
c().tituloVista(Ha, Ia.x + 4, Ia.y + 2, "CARGAS DAS PAREDES NA BASE (kN/m, VALORES CARACTERÍSTICOS)", "ESCALA 1:" + Ua); function Ya(ab) { return [Wa + (ab.x - Na) * Va, Xa + (ab.z - Oa) * Va]; }
Ka.forEach(function (ab) { var bb = Ya(ab.a), cb = Ya(ab.b), db = Math.sqrt((cb[0] - bb[0]) * (cb[0] - bb[0]) + (cb[1] - bb[1]) * (cb[1] - bb[1])) || 1, eb = -(cb[1] - bb[1]) / db * ab.t * Va / 2, fb = (cb[0] - bb[0]) / db * ab.t * Va / 2; O(Ha, [[bb[0] + eb, bb[1] + fb], [cb[0] + eb, cb[1] + fb], [cb[0] - eb, cb[1] - fb], [bb[0] - eb, bb[1] - fb]], "#9a9a9a", 0.4, 0.35); });
var Za = [Ia.x + 2, Ia.y + 16, Ia.x + Ia.w - 2, Ia.y + Ia.h - 20], _a = Wa + Pa * Va / 2, $a = Xa + Qa * Va / 2;
Ka.forEach(function (ab) { var bb = Ya(ab.a), cb = Ya(ab.b), db = [(bb[0] + cb[0]) / 2, (bb[1] + cb[1]) / 2], eb = Math.abs(cb[0] - bb[0]) >= Math.abs(cb[1] - bb[1]), fb = p(ab.g + ab.q, 1), gb = ab.t * Va / 2 + 3.2, hb = eb ? [db[0], db[1] + (db[1] >= $a ? gb : -gb)] : [db[0] + (db[0] >= _a ? 1 : -1) * (ab.t * Va / 2 + c().largTexto(fb, 3) / 2 + 1.5), db[1]]; P(Ha, hb, fb, 3, Za, { passo: 1, cor: "#0F4FA3" }); P(Ha, eb ? [db[0], db[1] + (db[1] >= $a ? -gb : gb)] : [db[0] - (db[0] >= _a ? 1 : -1) * (ab.t * Va / 2 + 5), db[1]], ab.nome, 2.5, Za, { passo: 1 }); });
Ha.textos(Ia.x + 4, Ia.y + Ia.h - 14, ["Permanente mais variável, sem ponderar. A separação entre as duas e o momento do vento em cada parede estão no memorial, item 7. Somar o peso do baldrame e da fundação."], 2.5, { wmax: Ia.w - 8 });
return { escala: "1:" + Ua };
}
function ra(Ga) { var Ha = {}; Ga.paredes.forEach(function (Ja) { if (Ja.g && Ja.g.cfg && Ja.pts.length) Ha[Ja.g.cfg.barras + "Ø" + String(Ja.g.cfg.bitola).replace(".", ",")] = 1; }); var Ia = Object.keys(Ha); return Ia.length ? ["Furo com graute: " + Ia.join(" ou ") + ", salvo onde o desenho indicar outro."] : []; }
function sa(Ga, Ha) {
var Ia = Ga.d.entrada.material, Ja = Ha ? Ha.bloco : null, Ka = [];
Ka.push({ titulo: "NOTAS", numerar: true, itens: ["Medidas em centímetros. Conferir na obra antes de cortar bloco.", "Junta de assentamento de 10 mm, na horizontal e na vertical.", "Parede estrutural não recebe rasgo, tubo de água nem corte depois de pronta.", "Toda ferragem e todo graute saem desta folha: ponto fora dela só com o projetista.", "Bloco, argamassa, graute e prisma têm ensaio antes e durante a obra.",
{ t: "Regras de execução tiradas do Caderno de Encargos da SUDECAP (2025) e de Razente (EESC-USP, 2004). Conferir na NBR 16868-2:2020.", cor: u }] });
if (Ja) Ka.push({ titulo: "MATERIAIS", itens: [(Ia === "concreto" ? "Bloco de concreto" : "Bloco cerâmico estrutural") + " fbk " + p(Ja.fbk, 0) + " MPa.", "Argamassa de " + p(Ja.fa, 0) + " MPa. Graute fgk " + p(Ja.fgk, 0) + " MPa.", "Prisma oco fpk " + p(Ja.fpk, 1) + " MPa.", "Aço CA-50. Cinta e contraverga: " + x + " corrido."].concat(ra(Ha)) });
else if (!Ga.d.resultado) Ka.push({ titulo: "MATERIAIS", itens: [{ t: "Resistências a definir: rode o cálculo da alvenaria estrutural.", cor: u }] });
return Ka;
}
function ta(Ga, Ha) {
var Ia = {}, Ja = function (La) { return JSON.stringify(La, function (Ma, Na) { if (Ma === "id" || Ma === "vaoId" || Ma === "c") return typeof Na === "number" ? Math.round(Na * 1000) / 1000 : undefined; if (typeof Na === "number") return Math.round(Na * 1000) / 1000; return typeof Na === "string" && Ia[Na] ? Ia[Na] : Na; }); };
Ha.paredes.forEach(function (La) { Ia[La.id] = La.nome; }); var Ka = Ha.bloco || {};
return Ja([Ha.H, Ha.espLaje, Ka.fbk, Ka.fa, Ka.fgk, Ka.fpk, Ha.telas, Ha.pontos.length]) + Ha.paredes.slice().sort(function (La, Ma) { return da(La.nome, Ma.nome); }).map(function (La) {
return Ja([La.nome, La.familia, La.l, La.f.cx, La.f.cz, La.f.co, La.f.si, La.f.L, La.f.H, La.entrada, La.pag, La.g && La.g.cfg, La.telas, La.pts, La.pag.vergas.map(function (Ma) { var Na = Ma.tipo === "verga" ? N(Ga, Ha, La, Ma) : null; return Na ? [Na.ok, Na.tipo, Na.fiadas, Na.h, Na.apoio, Na.barras, Na.pele, Na.estribo, Na.ancoragem && Na.ancoragem.dobra, Na.viga && [Na.viga.ap, Na.viga.contato, l(Na.viga.posicoes).map(function (Oa) { return [Oa.phi, Oa.qtd, Oa.comprimentoCm, Oa.s]; })]] : 0; })]);
}).join("|");
}
function ua(Ga) {
var Ha = Ga.length, Ia = Ga.map(function (Ka) { var La = /^(\d+)º pavimento$/i.exec(Ka.nome); return La ? Number(La[1]) : null; }); if (Ha === 1) return Ga[0].nome;
if (Ia.every(function (Ka, La) { return Ka != null && (!La || Ka === Ia[La - 1] + 1); })) return "pavimento tipo (" + Ia[0] + "º " + (Ha > 2 ? "ao" : "e") + " " + Ia[Ha - 1] + "º)";
var Ja = Ga.slice(0, -1).map(function (Ka) { return Ka.nome; }).join(", ") + " e " + Ga[Ha - 1].nome; return "pavimento tipo (" + (Ja.length > 44 ? Ha + " iguais, de " + Ga[0].nome + " a " + Ga[Ha - 1].nome : Ja) + ")";
}
function va(Ga, Ha) {
var Ia = {}, Ja = []; Ha.forEach(function (Ka) { var La = ta(Ga, Ka); if (Ia[La]) Ia[La].push(Ka); else { Ia[La] = [Ka]; Ja.push(Ia[La]); } });
return Ja.map(function (Ka) { var La = {}; Object.keys(Ka[0]).forEach(function (Ma) { La[Ma] = Ka[0][Ma]; }); La.nome = ua(Ka); La.iguais = Ka; return La; });
}
function wa(Ga, Ha) {
Ha = Ha || {}; var Ia = c(), Ja = d(), Ka = l(Ga && Ga.avisos).slice(); if (!Ga || !Ga.ok) return { ok: false, folhas: [], avisos: Ka.length ? Ka : ["Sem parede para desenhar."] };
if (!Ia || !Ja) return { ok: false, folhas: [], avisos: ["O motor de pranchas não carregou."] };
var La = Ia.estilo(Ha.padrao), Ma = Ja.geometria(Aa(Ha), "paisagem", "RA"), Na = Ga.pavs.filter(function (Xa) { return Xa.paredes.length; }), Oa = J(Ga), Pa = [], Qa = { d: Ga, q: Oa, geo: Ma, avisos: Ka, fam: Na[0].paredes[0].familia, parcial: !!(Ga.entrada.opcoes && Ga.entrada.opcoes.argamassa === "parcial") };
var Ra = []; try { Ra = e() ? e().vergas(Ga) : []; } catch (Xa) { Ka.push("O detalhamento das vergas não saiu: " + (Xa && Xa.message)); }
(Ha.porPavimento ? Na : va(Ga, Na)).forEach(function (Xa) {
Pa.push({ id: "f1-" + Xa.i, titulo: "1ª FIADA - " + Xa.nome.toUpperCase(), p: Xa, fn: function (Za) { return Y(Za, Xa, 1); } }); Pa.push({ id: "f2-" + Xa.i, titulo: "2ª FIADA - " + Xa.nome.toUpperCase(), p: Xa, fn: function (Za) { return Y(Za, Xa, 2); } });
if (Xa.paredes.some(function (Za) { return Za.pag.canaletaJ; })) Pa.push({ id: "fr-" + Xa.i, titulo: "FIADA DE RESPALDO - " + Xa.nome.toUpperCase(), p: Xa, fn: function (Za) { return Y(Za, Xa, "respaldo"); } });
var Ya = ca(Qa, Xa); Ya.folhas.forEach(function (Za, _a) { Pa.push({ id: "el-" + Xa.i + "-" + _a, titulo: "ELEVAÇÕES - " + Xa.nome.toUpperCase(), p: Xa, fn: function ($a) { return ea($a, Xa, Ya, _a); } }); });
});
if (Ra.length) e().folhasVergas(Ra, Aa(Ha)).forEach(function (Xa) { Pa.push(Xa); });
var Sa = b("AlvLajeDes", "./alvlajedes.js"), Ta = b("AlvLaje", "./alvlaje.js"); if (Sa && Ta && l(Ga.entrada.lajes).length) try { var Ua = Ha.laje || Ta.calcular(Ga.entrada, Ha.lajeOpcoes); Sa.folhas(Ua, Aa(Ha)).forEach(function (Xa) { Pa.push(Xa); }); l(Ua.avisos).forEach(function (Xa) { Ka.push(Xa); }); } catch (Xa) { Ka.push("A armação da laje não saiu: " + (Xa && Xa.message)); }
Pa.push({ id: "det", titulo: "DETALHES DE MONTAGEM", fn: ma }); if (g()) Pa.push({ id: "detlaje", titulo: "LAJE, CINTA E CANALETAS", fn: function (Xa) { return g().folha(Xa, { caixa: Q, poli: O, ferro: S, bola: W, jDoProjeto: ia, CONSTR: x }); } }); if (h() && Na.some(function (Xa) { return l(Xa.telas).length; })) Pa.push({ id: "tela", titulo: "TELA DE AMARRAÇÃO", fn: function (Xa) { return h().folha(Xa, { caixa: Q, poli: O, ferro: S }); } }); Pa.push({ id: "quadros", titulo: "QUADROS DE MATERIAIS", fn: pa }); if (Ga.resultado && l(Ga.resultado.trechos).length) Pa.push({ id: "cargas", titulo: "CARGAS NA BASE", fn: qa });
if (i() && Ha.fundacao && Ha.fundacao.quant) Pa.unshift({ id: "fund", titulo: "FUNDAÇÃO", fn: function (Xa) { Xa.fund = Ha.fundacao; Xa.acoLista = Va && Va.ok ? e().pesoFund(Va) : null; return i().folha(Xa, { caixa: Q, poli: O, ferro: S, bola: W, livreTx: P }); } });
var Va = e() && Ha.fundacao && Ha.fundacao.quant ? xa(Ga, Ha.fundacao, Ka) : null; if (Va) Pa.splice.apply(Pa, [i() ? 1 : 0, 0].concat(e().folhasFundacao(Va, Aa(Ha))));
Qa.obraPadrao = Ga.entrada.obra; var Wa = Ca(Pa, Qa, Ha, { id: "alvcaderno", nome: "Alvenaria estrutural - caderno de montagem", codigo: "EST-ALV", notas: sa }); Wa.quant = Oa; return Wa;
}
function xa(Ga, Ha, Ia) { var Ja = b("AlvFundacaoDet", "./alvfundacaodet.js"), Ka = null; if (!Ja || !e()) return null; try { Ka = Ja.detalhar(Ha, { esperas: e().esperas(Ga) }); } catch (La) { Ia.push("O detalhamento da fundação não saiu: " + (La && La.message)); return null; } Ka.avisos.forEach(function (La) { Ia.push(La); }); return Ka; }
function ya(Ga) { var Ha = {}; Object.keys(Ga.camadas).forEach(function (Ia) { Ha[Ia] = /^EST-/.test(Ia) ? Ia : "EST-LINHA-FINA"; }); return Ha; }
var za = ["A2", "A1", "A0"];
function Aa(Ga) { var Ha = String((Ga && Ga.formato) || "A1").toUpperCase(); return za.indexOf(Ha) >= 0 ? Ha : "A1"; }
function Ba(Ga, Ha) {
var Ia = Ha.area, Ja = [], Ka = 0, La, Ma; l(Ga.caixas).forEach(function (Na) { var Oa = Na.p, Pa = Oa.map(function (Sa) { return Sa[0]; }), Qa = Oa.map(function (Sa) { return Sa[1]; }), Ra = [Math.min.apply(null, Pa), Math.min.apply(null, Qa), Math.max.apply(null, Pa), Math.max.apply(null, Qa)]; if (Ra[0] < Ia.x - 1 || Ra[1] < Ia.y - 1 || Ra[2] > Ia.x + Ia.w + 1 || Ra[3] > Ia.y + Ia.h + 1) Ka++; Ja.push(Ra); });
Ja.sort(function (Na, Oa) { return Na[0] - Oa[0]; }); for (La = 0; La < Ja.length; La++) for (Ma = La + 1; Ma < Ja.length && Ja[Ma][0] < Ja[La][2] - 0.3; Ma++) if (Math.min(Ja[La][3], Ja[Ma][3]) - Math.max(Ja[La][1], Ja[Ma][1]) > 0.3 && Math.min(Ja[La][2], Ja[Ma][2]) - Ja[Ma][0] > 0.3) Ka++;
return Ka;
}
function Ca(Ga, Ha, Ia, Ja) {
Ia = Ia || {}; var Ka = c(), La = d(); if (!Ka || !La) return { ok: false, folhas: [], avisos: ["O motor de pranchas não carregou."] }; var Ma = Ka.estilo(Ia.padrao), Na = Aa(Ia), Oa = String(Ia.formato || "").toLowerCase() === "auto", Pa = {}, Qa = Ha.avisos = Ha.avisos || []; function Ra(ab) { return Pa[ab] || (Pa[ab] = La.geometria(ab, "paisagem", "RA")); } Ha.geo = Ra(Na);
var Sa = !!Ia.depurar || Oa || Na === "A2";
function Ta(ab, bb) { var cb = Ra(bb), db = ab.novoD ? ab.novoD(Sa) : new Ka.Desenho(Ma, Sa ? [] : null), eb = {}, fb = {}; Object.keys(Ha).forEach(function (gb) { fb[gb] = Ha[gb]; }); fb.D = db; fb.geo = cb; try { eb = ab.fn(fb) || {}; } catch (gb) { Qa.push("Folha " + ab.titulo + ": " + (gb && gb.message)); db.texto(cb.area.x + 10, cb.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Ma.T.titulo, { cor: u }); eb.erro = true; } return { def: ab, D: db, fmt: bb, geo: cb, escala: eb.escala || "INDICADA", erro: !!eb.erro }; }
function Ua(ab) { var bb = /1:(\d+)/.exec(String(ab.escala)); return bb ? Number(bb[1]) : 0; }
var Va = Ga.map(function (ab) {
var bb = Ta(ab, Na), cb, db, eb; if (Na === "A1" && !Oa) return bb;
if (Oa) { eb = Ta(ab, "A2"); if (!eb.erro && Ua(eb) === Ua(bb) && Ba(eb.D, eb.geo) <= Ba(bb.D, bb.geo)) return eb; if (Ua(bb) > 50) { eb = Ta(ab, "A0"); if (!eb.erro && Ua(eb) < Ua(bb)) return eb; } return bb; }
if (Na === "A2") { cb = Ta(ab, "A1"); db = Ba(cb.D, cb.geo); if (bb.erro && !cb.erro || Ba(bb.D, bb.geo) > db || (Ua(bb) > 50 && Ua(cb) < Ua(bb))) { Qa.push("A folha " + ab.titulo + " saiu em A1: em A2 ela não fica legível."); return cb; } }
return bb;
});
var Wa = Ia.empresa && typeof Ia.empresa === "object" ? Ia.empresa : null, Xa = m(Ia.codigo).trim() || Ja.codigo, Ya = (m(Ia.revisao).trim() || "R00").toUpperCase(), Za = m(Ia.data).trim() || s();
var _a = La.normalizar({ id: Ja.id, nome: Ja.nome, formato: Na, orientacao: "paisagem", origem: "alvenaria", carimbo: { modelo: "RA", empresa: Wa ? "" : m(Ia.empresa), responsavel: m(Ia.responsavel), registro: m(Ia.registro), titulo: m(Ia.tituloProfissional), obra: m(Ia.obra || Ha.obraPadrao), proprietario: m(Ia.proprietario), contratante: m(Ia.contratante), local: m(Ia.local), codigo: Xa, data: Za, revisoes: [[Ya.replace(/^R/i, "") || "00", "EMISSÃO INICIAL", Za]] },
folhas: Va.map(function (ab, bb) { return { id: ab.def.id, n: bb + 1, conteudo: ab.def.titulo, escala: ab.escala, numero: Xa + " " + Ya }; }) });
var $a = Va.map(function (ab, bb) {
var cb = ab.geo, db = new Ka.Desenho(Ma, null), eb = r(bb + 1), fb = Xa + "-" + eb; db.ret(cb.moldura.x, cb.moldura.y, cb.moldura.w, cb.moldura.h, "MET-MOLDURA"); Ka.colunaNotas(db, cb, Ja.notas(Ha, ab.def.p)); Ka.carimbo(db, _a, _a.folhas[bb], cb, Wa, Ia.logo || null, eb + "/" + r(Va.length));
var gb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + cb.papel.w + 'mm" height="' + cb.papel.h + 'mm" viewBox="0 0 ' + cb.papel.w + " " + cb.papel.h + '" font-family="' + Ka.FONTE + '" data-folha="' + ab.def.id + '" data-numero="' + n(fb) + '"><title>' + n(fb + " - " + ab.def.titulo) + '</title><rect width="' + cb.papel.w + '" height="' + cb.papel.h + '" fill="#fff"/><g data-corpo="1">' + ab.D.svg() + "</g>" + db.svg() + "</svg>";
if (/NaN|undefined/.test(gb)) Qa.push("Folha " + fb + ": há valor inválido no desenho.");
var hb = { id: ab.def.id, rotulo: eb, numero: fb, titulo: ab.def.titulo, formato: ab.fmt, escala: ab.escala, svg: gb, erro: ab.erro }; hb.dxf = { familia: "alvenaria", pr: _a, folha: _a.folhas[bb], geo: cb, empresa: Wa, rotulo: eb + "/" + r(Va.length), logo: !!Ia.logo, padrao: Ia.padrao || null, camadas: ab.def.novoD ? Da(Ka.PADRAO_ACO.camadas, ya(ab.D.E)) : Ka.PADRAO_ACO.camadas, tituloH: Ma.T.titulo, codigo: Xa };
if (Ia.depurar) hb.caixasTexto = ab.D.caixas; return hb;
});
return { ok: !$a.some(function (ab) { return ab.erro; }), folhas: $a, avisos: Qa };
}
function Da(Ga, Ha) { var Ia = {}; [Ga, Ha].forEach(function (Ja) { Object.keys(Ja).forEach(function (Ka) { Ia[Ka] = Ja[Ka]; }); }); return Ia; }
function Ea(Ga, Ha) {
var Ia = d(), Ja = {}, Ka = "", La = ""; Ga.forEach(function (Ma) { Ja[Ma.formato || "A1"] = 1; }); Object.keys(Ja).forEach(function (Ma) { var Na = (Ia && Ia.FORMATOS[Ma]) || [841, 594], Oa = "width:" + Na[0] + "mm;height:" + Na[1] + "mm"; Ka += "@page " + Ma + "{size:" + Na[0] + "mm " + Na[1] + "mm;margin:0}"; La += ".f." + Ma + "{page:" + Ma + ";" + Oa + "}.f." + Ma + " svg{" + Oa + "}"; });
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + n(Ha || "Caderno de montagem") + '</title><style>' + Ka + 'body{margin:0;background:#5b6470;font-family:Arial,Helvetica,sans-serif}.f{background:#fff;margin:14px auto;width:96vw;box-shadow:0 2px 12px rgba(0,0,0,.35)}.f svg{display:block;width:100%;height:auto}.b{position:sticky;top:0;background:#0D1420;color:#fff;padding:8px 14px;display:flex;gap:12px;align-items:center;z-index:2;font-size:14px}.b button{font:inherit;padding:5px 12px;border:0;border-radius:6px;background:#1463C7;color:#fff;cursor:pointer}@media print{.b{display:none}body{background:#fff}.f{margin:0;box-shadow:none;page-break-after:always;overflow:hidden}' + La + '}</style></head><body><div class="b"><b>' +
n(Ha || "Caderno de montagem") + "</b><span>" + Ga.length + (Ga.length > 1 ? " folhas " : " folha ") + Object.keys(Ja).sort().join(" e ") + '</span><button onclick="window.print()">Imprimir ou salvar em PDF</button></div>' + Ga.map(function (Ma) { return '<div class="f ' + (Ma.formato || "A1") + '">' + Ma.svg + "</div>"; }).join("") + "</body></html>";
}
var Fa = { montar: E, gerar: wa, pavsTipo: va, nomeTipo: ua, quantidades: J, html: Ea, folhasDe: Ca, CANETA: { caixa: Q, poli: O, ferro: S, bola: W, livreTx: P }, tipoPeca: H, vergaDe: N, extremos: _, detalheFund: xa };
a.AlvCaderno = Fa;
if (typeof module !== "undefined" && module.exports) module.exports = Fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
