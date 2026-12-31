/*RA:4c0f8bf37d304e0fe5185f6dcabdfc18:41991715213d203ace068dd0af00ffbf*/
(function (a) {
"use strict";
function b(ba, ca) {
if (a[ba]) return a[ba];
if (typeof require === "function") { try { return require(ca); } catch (da) {} }
return null;
}
function c(ba) { return Array.isArray(ba) ? ba : []; }
function d(ba) { return typeof ba === "number" && isFinite(ba); }
function e(ba) { return Math.round(ba * 1000) / 1000; }
function f(ba, ca, da) { return ba < ca ? ca : (ba > da ? da : ba); }
function g() { return b("BimFases", "./bimfases.js"); }
function h() { return b("BimOpcoes", "./bimopcoes.js"); }
function i(ba, ca) {
var da = h();
return da && da.filtrar && ba && ba.opcoes ? da.filtrar(ba, ca) : ba;
}
var j = [
{ id: "antes", rotulo: "Antes", dica: "Como é hoje: só o existente, com o que vai ser demolido aparecendo normal. (Alt+1)" },
{ id: "obra", rotulo: "Obra", dica: "O que sai em vermelho translúcido, o que entra destacado, o existente em meio-tom. (Alt+2)" },
{ id: "depois", rotulo: "Depois", dica: "Como fica: existente + novo, sem o demolido. (Alt+3)" },
{ id: "comparar", rotulo: "Comparar", dica: "Régua antes × depois: abre a apresentação já no fim; arraste a alça ⇔ (à esquerda o ANTES, à direita o DEPOIS) e gire a vista. Esc sai. (Alt+4)" }
];
function k(ba) { for (var ca = 0; ca < j.length; ca++) if (j[ca].id === ba) return j[ca]; return null; }
function l(ba) { var ca = g(); return ca ? ca.lista(ba) : ["Existente", "Construção nova"]; }
function m(ba) {
var ca = g(); if (!ca || !ba) return false;
return !!ca.faseado(ba) && l(ba).length >= 2;
}
function n(ba, ca) {
var da = l(ba), ea = da[da.length - 1];
if (ca === "antes") return { fase: da[0], filtro: "completo", realce: false, modo: "antes" };
if (ca === "obra") return { fase: ea, filtro: "tudo", realce: true, modo: "obra" };
if (ca === "depois") return { fase: ea, filtro: "completo", realce: false, modo: "depois" };
if (ca === "comparar") return { fase: ea, filtro: "completo", realce: false, modo: "comparar" };
return null;
}
function o(ba, ca, da, ea) {
var fa = l(ba), ga = fa[fa.length - 1];
if (ca === fa[0] && da === "completo" && !ea && fa.length >= 2) return "antes";
if (ca === ga && da === "tudo" && ea) return "obra";
if (ca === ga && da === "completo" && !ea) return "depois";
return null;
}
var p = [["calhasEmbutidas", "telhado"], ["condutores", "calha"]];
function q(ba) {
var ca = {};
p.forEach(function (da) {
c(ba && ba[da[0]]).forEach(function (ea) { if (ea && ea.id != null && ea[da[1]] != null) ca[String(ea.id)] = String(ea[da[1]]); });
});
return ca;
}
function r(ba, ca, da) {
var ea = String(da), fa = 0;
while (ea != null && fa++ < 6) { if (ba[ea] != null) return ba[ea]; ea = ca[ea]; }
return undefined;
}
function s(ba, ca) {
var da = g(), ea = l(ba), fa = { antes: ea[0], depois: ea[ea.length - 1], porId: {}, n: { so_antes: 0, so_depois: 0, ambos: 0 } };
if (!da) return fa;
var ga = da.classificar(ba, fa.antes, ca), ha = da.classificar(ba, fa.depois, ca), ia = q(ba);
Object.keys(ha.porId).forEach(function (ja) {
var ka = da.visual(ga.porId[ja], "completo") !== "o", la = da.visual(ha.porId[ja], "completo") !== "o";
fa.porId[ja] = { a: ka, d: la };
if (ka && la) fa.n.ambos++; else if (ka) fa.n.so_antes++; else if (la) fa.n.so_depois++;
});
Object.keys(ia).forEach(function (ja) {
if (fa.porId[ja]) return;
var ka = r(ga.porId, ia, ja), la = r(ha.porId, ia, ja);
if (ka == null && la == null) return;
fa.porId[ja] = { a: da.visual(ka, "completo") !== "o", d: da.visual(la, "completo") !== "o", filha: true };
});
return fa;
}
function t(ba, ca, da) {
var ea = g(); if (!ea || !m(ba)) return null;
ba = i(ba, da);
var fa = l(ba), ga = fa[fa.length - 1], ha = ea.quantidadesPorFase(ba, ga, ca).porStatus;
function ia(ja) { return { n: ha[ja].n, area: e(ha[ja].area), volume: e(ha[ja].volume) }; }
return { fase: ga, existentes: ia("existente"), demolir: ia("demolido"), novas: ia("novo") };
}
var u = {
fundacao: { acao: "subir", dur: 1.6 }, vertical: { acao: "subir", dur: 1.7 }, horizontal: { acao: "descer", dur: 1.5 },
cobertura: { acao: "descer", dur: 1.9 }, forro: { acao: "aparecer", dur: 1.2 }, esquadria: { acao: "encaixar", dur: 1.0 },
volume: { acao: "subir", dur: 1.4 }, movel: { acao: "crescer", dur: 0.9 }, paisagismo: { acao: "crescer", dur: 1.7 },
piscina: { acao: "piscina", dur: 3.4 }
};
var v = { cobertura: 2.2, forro: 1.5, horizontal: 2.0, esquadria: 1.3, vertical: 2.0, fundacao: 1.6, volume: 1.4, movel: 1.1, paisagismo: 1.3, piscina: 2.2 };
var w = {
existente: ["fundacao", "vertical", "esquadria", "horizontal", "cobertura", "forro", "volume", "movel", "paisagismo", "piscina"],
demolicao: ["cobertura", "forro", "horizontal", "esquadria", "vertical", "fundacao", "volume", "movel", "paisagismo", "piscina"],
construcao: ["fundacao", "vertical", "esquadria", "horizontal", "cobertura", "forro", "volume"],
acabamentos: ["piscina", "movel", "paisagismo"]
};
var x = { movel: 1, paisagismo: 1, piscina: 1 };
function y(ba, ca) {
var da = ba.el || {}, ea = String(da.ifc || ""), fa = ba.categoria;
if (ba.origem === "fundacao") return "fundacao";
if (ba.origem === "cobertura" || ba.origem === "telhado" || ba.origem === "borda") return "cobertura";
if (ba.origem === "forro") return "forro";
if (ba.origem === "volume") return "volume";
if (ba.origem === "familia") {
if (fa === "porta" || fa === "janela") return "esquadria";
var ga = String(da.famId || ""), ha = ca && typeof ca.categoriaFam === "function" ? ca.categoriaFam(da.famId) : null;
if (ha === "paisagismo" || /(^|-)pais-/i.test(ga)) return "paisagismo";
if (/piscina/i.test(ga) && !/maquina/i.test(ga)) return "piscina";
return "movel";
}
if (fa === "laje" || fa === "viga" || ea === "IFCSLAB" || ea === "IFCBEAM") return "horizontal";
if (fa === "metal") return (ea === "IFCCOLUMN") ? "vertical" : "horizontal";
return "vertical";
}
function z(ba) {
var ca = ba.el || {}, da;
if (d(ca.cx) && d(ca.cz)) return [ca.cx, ca.cz];
if (d(ca.x) && d(ca.z)) return [ca.x, ca.z];
var ea = ca.medidas && ca.medidas.caixa;
if (ea && ea.min && ea.max) return [(ea.min[0] + ea.max[0]) / 2, (ea.min[2] + ea.max[2]) / 2];
if (ca.planos && ca.planos[0] && d(ca.planos[0].cx)) return [ca.planos[0].cx, ca.planos[0].cz];
if (ca.segs && ca.segs[0] && ca.segs[0].a) return [ca.segs[0].a.x, ca.segs[0].a.z];
da = ca.ponto; if (da && d(da.x) && d(da.z)) return [da.x, da.z];
return null;
}
function A(ba) {
var ca = ba.el || {}, da = String(ca.ifc || "");
return ba.origem === "caixa" && (ba.categoria === "parede" || ba.categoria === "pilar" || ba.categoria === "vedacao" || da === "IFCWALL" || da === "IFCCOLUMN");
}
var B = {
planta: { titulo: "Planta baixa existente", legenda: "O levantamento do que existe hoje no lote." },
existente: { titulo: "Edificação existente", legenda: "Paredes, lajes e telhado como estão hoje." },
demolicao: { titulo: "Demolição", legenda: "O que sai da obra." },
construcao: { titulo: "Construção", legenda: "Paredes, esquadrias, cobertura e forro novos." },
acabamentos: { titulo: "Acabamentos e entorno", legenda: "Pisos, revestimentos, piscina, mobiliário e paisagismo." },
final: { titulo: "Casa pronta", legenda: "O resultado da reforma." },
transicao: { titulo: "Como era, como ficou", legenda: "O antes volta por um instante; a cortina passa e revela o depois." },
comparar: { titulo: "Antes × Depois", legenda: "À esquerda da linha, como era; à direita, como ficou. Arraste a linha para comparar." }
};
var C = ["planta", "existente", "demolicao", "construcao", "acabamentos", "final", "transicao", "comparar"];
var D = { final: 1, transicao: 1, comparar: 1 };
var E = "Este modelo não tem fases (Existente / Construção nova): marque as peças existentes, as que serão demolidas e as novas (Gerenciar › Fases e Arquitetura › Demolir) para montar a apresentação da reforma.";
function F(ba, ca, da) {
var ea = g(), fa = ea ? ea.quantidadesPorFase(ba, ca, da) : null, ga = {};
if (!fa) return ga;
Object.keys(fa.porStatus).forEach(function (ha) { Object.keys(fa.porStatus[ha].porId).forEach(function (ia) { ga[ia] = fa.porStatus[ha].porId[ia]; }); });
return ga;
}
function G(ba, ca) {
var da = ca && ca[ba.id] ? ca[ba.id] : z(ba);
return da ? [-da[1], da[0]] : [1e9, 0];
}
function H(ba, ca) {
if (ba.k[0] !== ca.k[0]) return ba.k[0] - ca.k[0];
if (ba.k[1] !== ca.k[1]) return ba.k[1] - ca.k[1];
return ba.id < ca.id ? -1 : (ba.id > ca.id ? 1 : 0);
}
function I(ba, ca) {
var da = Math.sqrt(Math.max(0, ca));
if (ba === "planta") return 7 + 0.3 * da;
if (ba === "existente") return 6 + 1.0 * da;
if (ba === "demolicao") return 5 + 1.2 * da;
if (ba === "construcao") return 8 + 0.9 * da;
if (ba === "acabamentos") return 6 + 0.9 * da;
if (ba === "final") return 9;
if (ba === "transicao") return 11;
return 5;
}
function J(ba, ca) {
ca = ca || {};
var da = g(), ea = ca.deps || {};
if (!da || !ba || !m(ba)) return { ok: false, motivo: E };
ba = i(ba, ca.escolha);
var fa = l(ba), ga = fa[fa.length - 1], ha = da.classificar(ba, ga, ea);
var ia = F(ba, ga, ea), ja = da.pecas(ba, ea), ka = ca.posicoes || null;
var la = [], ma = [], na = [], oa = [], pa = [];
ja.forEach(function ($a) {
var ab = ha.porId[$a.id], bb = y($a, ea), cb = { id: $a.id, origem: $a.origem, categoria: $a.categoria, grupo: bb, status: ab, k: G($a, ka), area: ia[$a.id] && d(ia[$a.id].area) ? ia[$a.id].area : 0, el: $a.el, planta: A($a) };
if (ab === "existente") la.push(cb);
else if (ab === "demolido") ma.push(cb);
else if (ab === "novo") na.push(cb);
else if (ab === "temporario") oa.push(cb);
});
if (!la.length && !ma.length && !na.length && !oa.length) {
return { ok: false, motivo: "O modelo tem fases, mas nenhuma peça marcada nelas: marque o que existe, o que sai e o que entra." };
}
var qa = [];
var ra = q(ba);
c(ca.extras).forEach(function ($a) {
if (!$a || $a.id == null || ha.porId[String($a.id)]) return;
var ab = u[$a.grupo] ? $a.grupo : "movel", bb = String($a.id), cb = r(ha.porId, ra, bb) || "novo";
var db = { id: bb, origem: "extra", categoria: ab, grupo: ab, status: cb, k: G({ id: bb, el: {} }, ka), area: 0, el: {}, planta: false, extra: true };
if (cb === "existente") la.push(db); else if (cb === "demolido") ma.push(db); else if (cb === "temporario") oa.push(db); else if (cb === "novo") na.push(db);
});
var sa = la.concat(ma);
var ta = na.concat(oa).filter(function ($a) { return !x[$a.grupo]; });
var ua = na.concat(oa).filter(function ($a) { return !!x[$a.grupo]; });
var va = sa.filter(function ($a) { return $a.planta; });
var wa = { planta: va.length, existente: sa.length, demolicao: ma.length, construcao: ta.length, acabamentos: ua.length, final: 1, transicao: 1, comparar: 1 };
var xa = C.filter(function ($a) {
if (D[$a]) return true;
return wa[$a] > 0;
});
var ya = {}, za = 0, Aa = 0, Ba = 0;
xa.forEach(function ($a) { ya[$a] = I($a, wa[$a]); za += ya[$a]; if (!D[$a]) Aa += ya[$a]; else Ba += ya[$a]; });
var Ca = ca.duracao ? +ca.duracao : f(za, ca.duracaoMin || 60, ca.duracaoMax || 90);
var Da = Aa > 0 ? Math.max(0.3, (Ca - Ba) / Aa) : 1, Ea = {}, Fa = 0;
xa.forEach(function ($a) { Ea[$a] = D[$a] ? ya[$a] : Math.max(4, ya[$a] * Da); });
var Ga = 0, Ha = [];
xa.forEach(function ($a, ab) {
var bb = e(Ea[$a]);
Ha.push({ id: $a, n: ab + 1, titulo: B[$a].titulo, legenda: B[$a].legenda, t0: e(Ga), dur: bb, t1: e(Ga + bb), pecas: wa[$a] });
Ga += bb;
});
Fa = e(Ga);
var Ia = {}; Ha.forEach(function ($a) { Ia[$a.id] = $a; });
var Ja = [], Ka = {};
function La($a) { Ja.push($a); var ab = Ka[$a.id] || (Ka[$a.id] = { entrada: null, saida: null }); if ($a.tipo === "entrada") ab.entrada = $a; else if ($a.tipo === "saida") ab.saida = $a; }
function Ma($a, ab, bb, cb, db, eb) {
if (!ab.length) return;
var fb = Math.max(1, $a.dur - 0.8), gb = {};
ab.forEach(function (mb) { (gb[mb.grupo] = gb[mb.grupo] || []).push(mb); });
var hb = cb.filter(function (mb) { return gb[mb] && gb[mb].length; });
Object.keys(gb).forEach(function (mb) { if (hb.indexOf(mb) < 0) hb.push(mb); });
var ib = hb.map(function (mb) { return 1 + Math.sqrt(gb[mb].length); }), jb = 0;
ib.forEach(function (mb) { jb += mb; });
var kb = 0, lb = 0.18;
hb.forEach(function (mb, nb) {
var ob = ib[nb] / jb * fb, pb = Math.max(0, kb - lb * ob), qb = Math.min(fb, kb + ob);
var rb = gb[mb].slice().sort(H), sb = rb.length, tb = eb(mb);
tb = Math.min(tb, Math.max(0.6, fb * 0.45));
rb.forEach(function (ub, vb) {
var wb = sb > 1 ? vb / (sb - 1) : 0, xb = $a.t0 + 0.2 + pb + wb * Math.max(0, qb - pb - tb);
La({ id: ub.id, tipo: bb, acao: db(mb), grupo: mb, etapa: $a.id, t0: e(xb), dur: e(tb), area: ub.area, status: ub.status, origem: ub.origem, categoria: ub.categoria, extra: !!ub.extra });
});
kb += ob;
});
}
if (Ia.planta) {
var Na = Ia.planta, Oa = Math.max(1, Na.dur - 1.0), Pa = va.slice().sort(H), Qa = Pa.length;
Pa.forEach(function ($a, ab) {
var bb = Qa > 1 ? ab / (Qa - 1) : 0, cb = Math.min(1.6, Math.max(0.7, Na.dur * 0.2));
La({ id: $a.id, tipo: "planta", acao: "tracar", grupo: $a.grupo, etapa: "planta", t0: e(Na.t0 + 0.4 + bb * Math.max(0, Oa - cb)), dur: e(cb), area: 0, status: $a.status, origem: $a.origem, categoria: $a.categoria });
});
}
if (Ia.existente) Ma(Ia.existente, sa, "entrada", w.existente, function ($a) { return u[$a].acao; }, function ($a) { return u[$a].dur; });
if (Ia.demolicao) Ma(Ia.demolicao, ma, "saida", w.demolicao, function () { return "demolir"; }, function ($a) { return v[$a] || 1.5; });
if (Ia.construcao) Ma(Ia.construcao, ta, "entrada", w.construcao, function ($a) { return u[$a].acao; }, function ($a) { return u[$a].dur; });
if (Ia.acabamentos) {
var Ra = Ia.acabamentos;
var Sa = Math.min(5, Ra.dur * 0.35), Ta = { id: Ra.id, t0: Ra.t0 + Sa, dur: Math.max(2, Ra.dur - Sa) };
Ma(Ta, ua, "entrada", w.acabamentos, function ($a) { return u[$a].acao; }, function ($a) { return u[$a].dur; });
}
oa.forEach(function ($a) {
var ab = Ia.acabamentos || Ia.final, bb = ab ? ab.t0 + 0.2 : Fa - 1;
La({ id: $a.id, tipo: "saida", acao: "demolir", grupo: $a.grupo, etapa: ab ? ab.id : "final", t0: e(bb), dur: e(v[$a.grupo] || 1.2), area: $a.area, status: $a.status, origem: $a.origem, categoria: $a.categoria, temporaria: true });
});
Ja.sort(function ($a, ab) { return $a.t0 - ab.t0 || ($a.id < ab.id ? -1 : 1); });
var Ua = null;
if (Ia.acabamentos) Ua = { t0: e(Ia.acabamentos.t0 + 0.2), dur: e(Math.min(5, Ia.acabamentos.dur * 0.35) - 0.2) };
else if (Ia.construcao) Ua = { t0: e(Ia.construcao.t1 - 3), dur: 2.6 };
var Va = Ia.final, Wa = Ia.transicao, Xa = Ia.comparar;
var Ya = { orbita: { t0: Va.t0, dur: Va.dur },
dissolve: { t0: Wa.t0, dur: e(Wa.dur * 0.34) },
cortina: { t0: e(Wa.t0 + Wa.dur * 0.42), dur: e(Wa.dur * 0.5) },
comparar: { t0: Xa.t0, dur: Xa.dur }, fim: Xa.t1 };
var Za = da.quantidadesPorFase(ba, ga, ea).porStatus;
var _a = {
demolidoM2: e(Za.demolido.area + Za.temporario.area), demolidoPecas: Za.demolido.n + Za.temporario.n,
construidoM2: e(Za.novo.area + Za.temporario.area), construidoPecas: Za.novo.n + Za.temporario.n,
existentePecas: Za.existente.n, existenteM2: e(Za.existente.area), fase: ga
};
if (oa.length) qa.push(oa.length + " peça(s) temporária(s) (criada e demolida na mesma fase): entram na construção e saem nos acabamentos.");
if (!ma.length) qa.push("Nenhuma peça marcada como demolida: a etapa de demolição foi omitida.");
if (!sa.length) qa.push("Nenhuma peça existente: a apresentação começa direto na construção.");
(ha.avisos || []).forEach(function ($a) { qa.push($a); });
return { ok: true, titulo: ca.titulo || "Reforma", fase: ga, lista: fa, total: Fa, etapas: Ha, porEtapa: Ia, eventos: Ja, porPeca: Ka,
pintura: Ua, final: Ya, contadores: _a, plantaIds: va.map(function ($a) { return $a.id; }), avisos: qa,
grupos: { existente: sa.length, demolida: ma.length, nova: na.length, temporaria: oa.length } };
}
function K(ba, ca) {
var da = ba.etapas;
for (var ea = 0; ea < da.length; ea++) if (ca < da[ea].t1) return da[ea];
return da[da.length - 1];
}
function L(ba, ca, da) {
var ea = ba.porPeca[ca];
if (!ea) return { vis: true, p: null, acao: null };
var fa = ea.entrada, ga = ea.saida;
if (ga && da >= ga.t0 + ga.dur) return { vis: false, p: null, acao: null, fim: true };
if (ga && da >= ga.t0) return { vis: true, p: f((da - ga.t0) / ga.dur, 0, 1), acao: ga.acao, saindo: true, grupo: ga.grupo };
if (fa) {
if (da < fa.t0) return { vis: false, p: null, acao: null };
if (da < fa.t0 + fa.dur) return { vis: true, p: f((da - fa.t0) / fa.dur, 0, 1), acao: fa.acao, saindo: false, grupo: fa.grupo };
}
return { vis: true, p: null, acao: null };
}
function M(ba, ca) {
var da = { demolidoM2: 0, demolidoPecas: 0, construidoM2: 0, construidoPecas: 0 };
ba.eventos.forEach(function (ea) {
if (ea.extra) return;
if (ea.tipo === "saida") {
var fa = f((ca - ea.t0) / ea.dur, 0, 1);
da.demolidoM2 += ea.area * fa; if (fa >= 1) da.demolidoPecas++;
} else if (ea.tipo === "entrada" && ea.etapa !== "existente") {
var ga = f((ca - ea.t0) / ea.dur, 0, 1);
da.construidoM2 += ea.area * ga; if (ga >= 1) da.construidoPecas++;
}
});
da.demolidoM2 = e(da.demolidoM2); da.construidoM2 = e(da.construidoM2);
return da;
}
function N(ba, ca) {
var da = K(ba, f(ca, 0, ba.total)), ea = M(ba, ca), fa = ba.contadores;
var ga = { etapa: da.id, n: da.n, de: ba.etapas.length, titulo: da.titulo, legenda: da.legenda, progresso: f((ca - da.t0) / da.dur, 0, 1), contadores: ea, totais: fa, comparar: false };
if (ca >= ba.final.comparar.t0) ga.comparar = true;
ga.cortina = O(ba, ca);
return ga;
}
function O(ba, ca) {
var da = ba.final;
if (!da || !da.dissolve || ca < da.dissolve.t0) return { fase: null, mistura: 1, pos: 0 };
if (ca < da.cortina.t0) return { fase: "dissolve", mistura: e(1 - _(f((ca - da.dissolve.t0) / da.dissolve.dur, 0, 1))), pos: 1 };
if (ca < da.comparar.t0) return { fase: "cortina", mistura: 0, pos: e(1 - _(f((ca - da.cortina.t0) / da.cortina.dur, 0, 1))) };
var ea = f((ca - da.comparar.t0) / da.comparar.dur, 0, 1), fa = f((ea - 0.5) / 0.5, 0, 1);
return { fase: "comparar", mistura: 0, pos: e(0.5 * _(Math.min(1, ea / 0.5)) + 0.06 * Math.sin(2 * Math.PI * fa) * Math.sin(Math.PI * fa)) };
}
function P(ba, ca) {
var da = ba && ba.porId ? ba.porId[String(ca)] : null;
if (!da) return null;
return da.a && da.d ? "ambos" : (da.a ? "antes" : (da.d ? "depois" : "nenhum"));
}
function Q(ba, ca, da, ea) {
var fa = ca[0], ga = ca[1], ha = Math.sqrt(fa * fa + ga * ga) || 1, ia = Infinity, ja = -Infinity;
fa /= ha; ga /= ha; ea = ea == null ? 0.3 : ea;
[ba.min[0], ba.max[0]].forEach(function (la) { [ba.min[2], ba.max[2]].forEach(function (ma) { var na = fa * la + ga * ma; if (na < ia) ia = na; if (na > ja) ja = na; }); });
ia -= ea; ja += ea;
var ka = ia + f(da, 0, 1) * (ja - ia);
return { eixo: [fa, 0, ga], s: ka, lo: ia, hi: ja, antes: { n: [-fa, 0, -ga], c: ka }, depois: { n: [fa, 0, ga], c: -ka } };
}
function R(ba, ca) {
var da = ca.eixo[0], ea = ca.eixo[2], fa = -ea, ga = da, ha = ca.s, ia = -Infinity, ja = Infinity;
function ka(na, oa, pa, qa) {
if (Math.abs(oa) < 1e-12) { if (na < pa - 1e-9 || na > qa + 1e-9) { ia = Infinity; ja = -Infinity; } return; }
var ra = (pa - na) / oa, sa = (qa - na) / oa; if (ra > sa) { var ta = ra; ra = sa; sa = ta; }
if (ra > ia) ia = ra; if (sa < ja) ja = sa;
}
ka(da * ha, fa, ba.min[0], ba.max[0]); ka(ea * ha, ga, ba.min[2], ba.max[2]);
if (!(ja >= ia)) return null;
var la = [da * ha + fa * ia, ea * ha + ga * ia], ma = [da * ha + fa * ja, ea * ha + ga * ja];
return { a: la, b: ma, meio: [(la[0] + ma[0]) / 2, (la[1] + ma[1]) / 2], comp: ja - ia, u: [fa, ga] };
}
function S(ba, ca, da) {
if (ba === "ambos" || ba == null) return true;
if (ba === "nenhum") return false;
var ea = ba === "antes" ? ca.antes : ca.depois;
return ea.n[0] * da[0] + ea.n[1] * da[1] + ea.n[2] * da[2] + ea.c >= 0;
}
function T(ba, ca) {
if (ba === "antes") return f(1 - ca, 0, 1);
if (ba === "depois") return f(ca, 0, 1);
if (ba === "nenhum") return 0;
return 1;
}
function U(ba, ca, da) { return ba + (ca - ba) * da; }
function V(ba, ca, da) {
var ea = ba.etapas, fa = 0, ga = f(da, 0, ba.total);
while (fa < ea.length - 1 && ga >= ea[fa].t1) fa++;
var ha = function (na) { return ca[ea[f(na, 0, ea.length - 1)].id] || ca._tudo; };
var ia = ha(fa), ja = fa > 0 ? ha(fa - 1) : ia, ka = Math.min(3.5, ea[fa].dur * 0.6), la = f((ga - ea[fa].t0) / ka, 0, 1);
var ma = la * la * la * (la * (la * 6 - 15) + 10);
return { c: [U(ja.c[0], ia.c[0], ma), U(ja.c[1], ia.c[1], ma), U(ja.c[2], ia.c[2], ma)], r: U(ja.r, ia.r, ma) };
}
var W = {
inicio: { el: 82, d: 1.85 },
planta: { el: 62, d: 1.28, w: 0.040 }, existente: { el: 42, d: 1.12, w: 0.045 }, demolicao: { el: 34, d: 1.04, w: 0.050 },
construcao: { el: 31, d: 1.02, w: 0.045 }, acabamentos: { el: 27, d: 0.98, w: 0.055 }, final: { el: 24, d: 1.0, w: 0 },
transicao: { el: 24, d: 1.0, w: 0 }, comparar: { el: 24, d: 1.0, w: 0 }
};
var X = 0.50;
function Y(ba, ca, da, ea, fa) {
var ga = fa * fa, ha = ga * fa;
return 0.5 * ((2 * ca) + (-ba + da) * fa + (2 * ba - 5 * ca + 4 * da - ea) * ga + (-ba + 3 * ca - 3 * da + ea) * ha);
}
function Z(ba) {
if (ba._camPts) return ba._camPts;
var ca = [0], da = [W.inicio.el], ea = [W.inicio.d], fa = 0;
ba.etapas.forEach(function (ka) {
var la = W[ka.id];
ca.push(ka.t1); da.push(la.el); ea.push(la.d);
if (!D[ka.id]) fa += la.w * ka.dur;
});
var ga = X - 2 * Math.PI, ha = ga - fa;
var ia = [ha], ja = ha;
ba.etapas.forEach(function (ka) {
if (D[ka.id]) ja = ga + 0.05 * ka.dur;
else ja += W[ka.id].w * ka.dur;
ia.push(ja);
});
ba._camPts = { T: ca, EL: da, D: ea, AZ: ia };
return ba._camPts;
}
function _(ba) { return ba * ba * (3 - 2 * ba); }
function $(ba, ca) {
var da = Z(ba), ea = f(ca, 0, ba.total), fa = da.T, ga = 0, ha = ba.final;
var ia = ha.orbita.t0 + ha.orbita.dur;
if (ea > ia && ba.total > ia) {
var ja = f((ea - ia) / (ba.total - ia), 0, 1), ka = Math.sin(Math.PI * ja);
return { az: X - 0.30 * ka * ka, el: W.final.el + 4 * ka * ka, d: W.final.d * (1 - 0.07 * ka * ka) };
}
if (ea >= ha.orbita.t0) {
var la = f((ea - ha.orbita.t0) / ha.orbita.dur, 0, 1);
return { az: (X - 2 * Math.PI) + _(la) * 2 * Math.PI, el: W.acabamentos.el + (W.final.el - W.acabamentos.el) * _(Math.min(1, la * 2)) + 2 * Math.sin(la * Math.PI), d: W.acabamentos.d + (W.final.d - W.acabamentos.d) * _(la) };
}
while (ga < fa.length - 2 && ea >= fa[ga + 1]) ga++;
var ma = fa[ga + 1] > fa[ga] ? f((ea - fa[ga]) / (fa[ga + 1] - fa[ga]), 0, 1) : 0;
function na(oa) { return Y(oa[Math.max(0, ga - 1)], oa[ga], oa[ga + 1], oa[Math.min(oa.length - 1, ga + 2)], ma); }
return { az: na(da.AZ), el: na(da.EL), d: na(da.D) };
}
var aa = {
MODOS: j, modoPorId: k, temFases: m, modoVista: n, modoDaVista: o, lados: s, resumo: t, herdeiros: q, daMae: r,
ETAPAS: B, ORDEM_ETAPAS: C, ENTRADA: u, SAIDA: v, MENSAGEM_SEM_FASES: E, AZ_FINAL: X,
grupoDe: y, posicaoDe: z, ehPlanta: A,
linhaDoTempo: J, etapaEm: K, estadoPeca: L, contadoresEm: M, legendaEm: N, camera: $,
FECHO: D, cortinaEm: O, ladoDe: P, planoCortina: Q, secaoCortina: R, visivelNoPonto: S, opacidadeLado: T,
enquadramentoEm: V, soEscolhida: i
};
a.BimApresentacao = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
