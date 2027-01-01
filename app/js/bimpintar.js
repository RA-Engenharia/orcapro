/*RA:0aea575a9956b1429fe3e19401edeb86:eb59cab78747b26e1c98834adee39224*/
(function (a) {
"use strict";
function b(pa, qa) { if (pa == null || pa === "") return qa; var ra = Number(pa); return isFinite(ra) ? ra : qa; }
function c(pa) { return typeof pa === "number" && isFinite(pa); }
function d(pa) { return Array.isArray(pa) ? pa : []; }
function e(pa) { return pa == null ? "" : String(pa); }
function f(pa) { return Math.round(pa * 10000) / 10000; }
function g(pa) { return Math.round(pa * 1e6) / 1e6; }
function h() { return a.BimAcabVis || (typeof require === "function" ? (function () { try { return require("./bimacabvis.js"); } catch (pa) { return null; } })() : null); }
function i() { return a.BimPintarCat || (typeof require === "function" ? (function () { try { return require("./bimpintarcat.js"); } catch (pa) { return null; } })() : null); }
function j(pa, qa) { return a[pa] || (typeof require === "function" ? (function () { try { return require(qa); } catch (ra) { return null; } })() : null); }
function k() { return j("BimRevestCena", "./bimrevestcena.js"); }
function l() { return j("BimDelimita", "./bimdelimita.js"); }
function m() { return a.BimArq || (typeof require === "function" ? (function () { try { return require("./bimarq.js"); } catch (pa) { return null; } })() : null); }
var n = [
{ id: "pintura-acrilica", rotulo: "Pintura acrílica", cor: "#e4ddcc" },
{ id: "textura", rotulo: "Textura acrílica", cor: "#cdb994" },
{ id: "azulejo", rotulo: "Revestimento cerâmico (azulejo)", cor: "#9ec3d6" },
{ id: "porcelanato", rotulo: "Porcelanato", cor: "#bdb4a5" },
{ id: "pastilha", rotulo: "Pastilha", cor: "#5f9fb6" },
{ id: "pedra", rotulo: "Pedra (granito, ardósia)", cor: "#7b7873" },
{ id: "reboco", rotulo: "Reboco aparente", cor: "#c2baa9" },
{ id: "verniz", rotulo: "Verniz / stain", cor: "#a26f3d" }
];
(function () {
var pa = h(); if (!pa) return;
pa.CATALOGO.forEach(function (qa) { if (qa.grupo === "fachada" || qa.grupo === "metal") n.push({ id: qa.id, rotulo: qa.rotulo, cor: qa.cor }); });
})();
var o = { "topo-parede": 1, "ponta-ini": 1, "ponta-fim": 1 };
var p = { parede: ["fora", "dentro", "topo-parede", "ponta-ini", "ponta-fim"], laje: ["topo", "fundo"], pilar: ["frente", "fundo-pilar", "direita", "esquerda"], viga: ["fundo-viga", "lateral-a", "lateral-b", "cabeceira-ini", "cabeceira-fim"], platibanda: ["fora", "dentro"] };
var q = { "topo-parede": "Topo da parede", "ponta-ini": "Lateral do início", "ponta-fim": "Lateral do fim", fora: "Face externa", dentro: "Face interna", topo: "Face superior", fundo: "Face inferior", "fundo-viga": "Fundo da viga", "lateral-a": "Lateral A da viga", "lateral-b": "Lateral B da viga", "cabeceira-ini": "Cabeceira do início", "cabeceira-fim": "Cabeceira do fim", frente: "Face da frente", "fundo-pilar": "Face de trás", direita: "Face da direita", esquerda: "Face da esquerda" };
function r(pa) { return pa && (pa.tipo || (pa.telhado != null && !pa.contorno && !pa.tipoBorda ? "platibanda" : null)); }
function s(pa) { return String(pa && pa.faseCriada == null ? "" : pa.faseCriada).trim().toLowerCase() === "existente"; }
var t = ["pintar", "removerPintura", "dividirFace"];
var u = 8;
function v(pa) {
var qa = e(pa).toLowerCase(), ra = h(), sa = ra ? ra.porNome(pa) : null;
if (sa) return sa.cor;
for (var ta = 0; ta < n.length; ta++) if (n[ta].rotulo.toLowerCase() === qa || n[ta].id === qa) return n[ta].cor;
var ua = 0; for (var va = 0; va < qa.length; va++) ua = (ua * 31 + qa.charCodeAt(va)) % 360;
return "hsl(" + ua + ", 35%, 70%)";
}
function w(pa, qa) { var ra = r(pa); return !!pa && !!p[ra] && p[ra].indexOf(qa) >= 0 && !((ra === "pilar" || ra === "viga") && pa.material === "aco") && !(ra === "parede" && o[qa] && !x(pa, qa)); }
function x(pa, qa) { return !pa.arco && !(qa === "topo-parede" && y(pa) == null); }
function y(pa) {
var qa = d(pa.topo), ra = qa.length ? b(qa[0].a, 0) : m().frameDe(pa).y1;
return qa.every(function (sa) { return Math.abs(b(sa.b, 0)) < 1e-4 && Math.abs(b(sa.a, 0) - ra) < 0.002; }) ? ra : null;
}
function z(pa, qa) { var ra = pa.uniao || {}; return qa === "ponta-ini" ? !!(ra.faceIni || ra.ini) : !!(ra.faceFim || ra.fim); }
function A(pa, qa) {
var ra = m(), sa = ra.frameDe(pa), ta = pa.uniao || {}, ua = qa || {}, va = sa.t / 2;
var wa = ta.faceIni || ta.ini || { c0: -sa.L / 2, c1: 0 }, xa = ta.faceFim || ta.fim || { c0: sa.L / 2, c1: 0 };
function ya(za, Aa, Ba, Ca) { return ra.aMundo(sa, za.c0 + za.c1 * Aa + Ba, Aa + Ca); }
return [ya(wa, -va, -b(ua.u0, 0), -b(ua.w0, 0)), ya(xa, -va, b(ua.u1, 0), -b(ua.w0, 0)), ya(xa, va, b(ua.u1, 0), b(ua.w1, 0)), ya(wa, va, -b(ua.u0, 0), b(ua.w1, 0))];
}
function B(pa) { var qa = 0; pa.forEach(function (ra, sa) { var ta = pa[(sa + 1) % pa.length]; qa += ra[0] * ta[1] - ta[0] * ra[1]; }); return Math.abs(qa) / 2; }
function C(pa, qa) {
var ra = m(), sa = ra.frameDe(pa), ta = qa === "ponta-fim", ua = d(pa.topo).length ? Math.max(sa.y0 + 0.01, ra.topoEm(pa, (ta ? 1 : -1) * (sa.L / 2 - 1e-4))) : sa.y1;
return { id: pa.id, tipo: "parede", cx: pa.cx, cz: pa.cz, cy: (sa.y0 + ua) / 2, altura: ua - sa.y0, rotY: b(pa.rotY, 0) + (ta ? Math.PI / 2 : -Math.PI / 2), comprimento: sa.t, espessura: sa.L };
}
function D(pa) {
if (!Array.isArray(pa) || pa.length > u) return false;
for (var qa = 0; qa < pa.length; qa++) { if (!c(pa[qa]) || pa[qa] <= 0 || pa[qa] > 30) return false; if (qa && !(pa[qa] > pa[qa - 1] + 1e-6)) return false; }
return true;
}
var E = 8;
function F(pa) {
if (!pa || typeof pa !== "object" || Array.isArray(pa)) return false;
var qa = Object.keys(pa); if (!qa.length || qa.length > 40) return false;
return qa.every(function (ra) { var sa = pa[ra]; return /^[A-Za-z][A-Za-z0-9]{0,23}$/.test(ra) && (c(sa) || typeof sa === "boolean" || (typeof sa === "string" && sa.length <= 60)); }) && typeof pa.tipo === "string";
}
function G(pa) { var qa = {}; Object.keys(pa).sort().forEach(function (ra) { qa[ra] = pa[ra]; }); return qa; }
function H(pa) {
return typeof pa.camada === "string" && /^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(pa.camada) && (pa.rev == null || F(pa.rev)) &&
(pa.de == null || (c(pa.de) && pa.de >= 0 && pa.de <= 100)) && (pa.ate == null || (c(pa.ate) && pa.ate > 0 && pa.ate <= 100)) && !(c(pa.de) && c(pa.ate) && pa.ate - pa.de < 0.009) &&
(pa.forma == null || (typeof pa.forma === "string" && pa.forma.length <= 6000 && (!l() || l().valida(pa.forma)))) && (pa.ordem == null || c(pa.ordem));
}
function I(pa, qa) { var ra = {}, sa; for (sa in (pa || {})) if (sa !== qa) ra[sa] = pa[sa]; return ra; }
function J(pa, qa) { var ra = []; Object.keys((pa && pa.revests) || {}).forEach(function (sa) { if (sa.split("|")[0] === qa) ra.push(b(pa.revests[sa].ordem, 0)); }); return ra; }
function K(pa, qa) {
var ra = pa.face + "|" + pa.camada, sa = qa.revests;
if (pa.op === "removerPintura") { if (!sa || !sa[ra]) return false; delete sa[ra]; if (!Object.keys(sa).length) delete qa.revests; return true; }
if (pa.op !== "pintar") return false;
var ta = { material: pa.material.trim() }, ua = J(qa, pa.face);
if (pa.codigo != null && String(pa.codigo).trim()) ta.codigo = String(pa.codigo).trim();
if (pa.rev) ta.rev = G(pa.rev);
if (b(pa.de, 0) > 0) ta.de = f(pa.de);
if (pa.ate != null) ta.ate = f(pa.ate);
if (pa.forma) ta.forma = pa.forma;
ta.ordem = c(pa.ordem) ? pa.ordem : (sa && sa[ra] ? b(sa[ra].ordem, 0) : (ua.length ? Math.max.apply(null, ua) + 1 : 1));
(qa.revests = sa || {})[ra] = ta;
return true;
}
function L(pa) {
if (!pa || t.indexOf(pa.op) < 0) return undefined;
var qa = (typeof pa.id === "string" && pa.id.length > 0) || c(pa.id);
var ra = typeof pa.face === "string" && q.hasOwnProperty(pa.face);
var sa = pa.regiao == null || (c(pa.regiao) && pa.regiao >= 0 && pa.regiao <= u && pa.regiao === Math.floor(pa.regiao));
if (!qa || !ra || !sa) return false;
if (pa.op === "pintar") return typeof pa.material === "string" && pa.material.trim().length > 0 && pa.material.length <= 80 && (pa.codigo == null || ((typeof pa.codigo === "string" || c(pa.codigo)) && String(pa.codigo).length <= 24)) && (pa.camada == null || H(pa));
if (pa.op === "dividirFace") return D(pa.alturas);
return true;
}
function M(pa, qa) {
if (!pa || t.indexOf(pa.op) < 0 || L(pa) !== true) return false;
var ra = qa && qa.caixas && qa.caixas[pa.id];
var sa = !ra && qa && qa.cob && qa.cob.plat && qa.cob.plat[pa.id];
if (sa) return N(pa, sa);
if (!w(ra, pa.face)) return false;
if (pa.camada != null) return K(pa, ra);
var ta = pa.regiao == null ? 0 : pa.regiao, ua = pa.face + "|" + ta;
if (pa.op === "pintar") {
var va = d(ra.divFaces && ra.divFaces[pa.face]).length;
if (ta > va) return false;
var wa = { material: pa.material.trim() };
if (pa.codigo != null && String(pa.codigo).trim()) wa.codigo = String(pa.codigo).trim();
(ra.pinturas = ra.pinturas || {})[ua] = wa;
return true;
}
if (pa.op === "removerPintura") {
var xa = 0;
if (pa.regiao == null && ra.revests) { Object.keys(ra.revests).forEach(function (Aa) { if (Aa.split("|")[0] === pa.face) { delete ra.revests[Aa]; xa++; } }); if (!Object.keys(ra.revests).length) delete ra.revests; }
if (!ra.pinturas) return xa > 0;
var ya = Object.keys(ra.pinturas).length + xa;
Object.keys(ra.pinturas).forEach(function (Aa) { if (pa.regiao == null ? Aa.split("|")[0] === pa.face : Aa === ua) delete ra.pinturas[Aa]; });
if (!Object.keys(ra.pinturas).length) delete ra.pinturas;
return ya !== (ra.pinturas ? Object.keys(ra.pinturas).length : 0);
}
if (ra.tipo !== "parede" || o[pa.face]) return false;
var za = ra.divFaces || {};
if (!pa.alturas.length) delete za[pa.face]; else za[pa.face] = pa.alturas.slice();
if (Object.keys(za).length) ra.divFaces = za; else delete ra.divFaces;
if (ra.pinturas) {
Object.keys(ra.pinturas).forEach(function (Aa) { var Ba = Aa.split("|"); if (Ba[0] === pa.face && Number(Ba[1]) > pa.alturas.length) delete ra.pinturas[Aa]; });
if (!Object.keys(ra.pinturas).length) delete ra.pinturas;
}
return true;
}
function N(pa, qa) {
if (p.platibanda.indexOf(pa.face) >= 0 && pa.camada != null) return K(pa, qa);
if (p.platibanda.indexOf(pa.face) < 0 || (pa.regiao != null && pa.regiao !== 0) || pa.op === "dividirFace") return false;
var ra = pa.face + "|0";
if (pa.op === "pintar") {
var sa = { material: pa.material.trim() };
if (pa.codigo != null && String(pa.codigo).trim()) sa.codigo = String(pa.codigo).trim();
(qa.pinturas = qa.pinturas || {})[ra] = sa; return true;
}
if (!qa.pinturas || !qa.pinturas[ra]) return false;
delete qa.pinturas[ra]; if (!Object.keys(qa.pinturas).length) delete qa.pinturas; return true;
}
function O(pa) {
if (!pa || typeof pa.estender !== "function") return false;
pa.estender({ nome: "pintar", aplicar: M, valida: L });
return true;
}
function P(pa, qa, ra) {
var sa = b(pa.cy, 0) - b(pa.altura, 0) / 2, ta = d(pa.divFaces && pa.divFaces[qa]);
return [ra === 0 ? -1e9 : sa + ta[ra - 1], ra >= ta.length ? 1e9 : sa + ta[ra]];
}
function Q(pa, qa, ra, sa, ta) {
var ua = m(); if (!ua) return 0;
var va = ua.frameDe(pa), wa = va.t, xa = !!pa.inverterFaces, ya = (qa === "dentro") !== xa ? 1 : -1, za = ya * wa / 2, Aa = pa.uniao || {};
function Ba(La, Ma) { return La.c0 + La.c1 * Ma; }
var Ca = Aa.faceIni || Aa.ini || { c0: -va.L / 2, c1: 0 }, Da = Aa.faceFim || Aa.fim || { c0: va.L / 2, c1: 0 };
var Ea = Ba(Ca, za), Fa = Ba(Da, za);
var Ga = d(Aa.cruz).map(function (La) { return [Ba(La.a, za), Ba(La.b, za)]; }).sort(function (La, Ma) { return La[0] - Ma[0]; });
var Ha = [], Ia = Ea;
Ga.forEach(function (La) { if (La[0] > Ia) Ha.push([Ia, Math.min(La[0], Fa)]); Ia = Math.max(Ia, La[1]); });
if (Fa > Ia) Ha.push([Ia, Fa]);
var Ja = Math.max(va.y0, ra), Ka = 0;
Ha.forEach(function (La) { if (La[1] - La[0] > 1e-9) Ka += ua._integrarFace(pa, La[0], La[1], sa, Ja); });
d(Aa.abut).forEach(function (La) {
if ((La.lado > 0 ? 1 : -1) !== ya) return;
Ka -= ua._integrarFace(pa, La.u0, La.u1, Math.min(b(La.topo, 1e9), sa), Math.max(va.y0, b(La.base, va.y0), ra));
});
d(pa.cortesFace).forEach(function (La) {
d(La.trechos).forEach(function (Ma) { if (Ma.face !== qa) return; Ka -= ua._integrarFace(pa, Ma.u0, Ma.u1, Math.min(Ma.topo, sa), Math.max(Ma.base, Ja)); });
});
d(ta).forEach(function (La) {
var Ma = va.y0 + b(La.y0, 0), Na = va.y0 + b(La.y1, 0), Oa = Math.min(Na, sa) - Math.max(Ma, ra);
if (Oa > 0 && La.nicho) {
if (La.nicho.face === qa) {
var Pa = b(La.x1, 0) - b(La.x0, 0), Qa = b(La.nicho.prof, 0);
var Ra = b(La.y1, 0) < b(pa.altura, 0) - 1e-6 && Na <= sa + 1e-9, Sa = b(La.y0, 0) > 1e-6 && Ma >= ra - 1e-9;
Ka += 2 * Oa * Qa + (Ra ? Pa * Qa : 0) + (Sa ? Pa * Qa : 0);
}
} else if (Oa > 0) Ka -= (b(La.x1, 0) - b(La.x0, 0)) * Oa;
});
return Math.max(0, Ka);
}
function R(pa, qa) {
var ra = m().frameDe(pa);
return { frente: [ra.si, ra.co], "fundo-pilar": [-ra.si, -ra.co], direita: [ra.co, -ra.si], esquerda: [-ra.co, ra.si] }[qa];
}
function S(pa, qa, ra, sa, ta) {
var ua = 0, va = false;
d(ta && ta.caixas).forEach(function (wa) {
if (!wa || wa.tipo !== "parede") return;
d(wa.cortesFace).forEach(function (xa) {
if (String(xa.com) !== String(pa.id)) return;
va = true;
var ya = [b(wa.cx, 0) - b(pa.cx, 0), b(wa.cz, 0) - b(pa.cz, 0)], za = null, Aa = -Infinity;
ra.forEach(function (Ba) { var Ca = sa(pa, Ba), Da = Ca[0] * ya[0] + Ca[1] * ya[1]; if (Da > Aa) { Aa = Da; za = Ba; } });
if (za === qa) ua += Math.max(b(xa.fora, 0), b(xa.dentro, 0));
});
});
return { desc: ua, achou: va };
}
var T = ["lateral-a", "lateral-b", "cabeceira-ini", "cabeceira-fim"];
function U(pa, qa) {
var ra = m().frameDe(pa);
return { "lateral-a": [ra.si, ra.co], "lateral-b": [-ra.si, -ra.co], "cabeceira-ini": [-ra.co, ra.si], "cabeceira-fim": [ra.co, -ra.si] }[qa];
}
function V(pa, qa, ra) {
var sa = m().frameDe(pa), ta = qa === "fundo-viga" ? sa.L * sa.t : ((qa === "lateral-a" || qa === "lateral-b") ? sa.L * sa.H : sa.t * sa.H), ua = { desc: 0, achou: false };
if (qa !== "fundo-viga") ua = S(pa, qa, T, U, ra);
return { area: Math.max(0, ta - ua.desc), bruta: ta,
premissa: ua.achou ? "área exposta descontando o encosto das paredes unidas (cortes de face da parede); a face de cima (laje apoiada) não se pinta"
: "área exposta típica (fundo + 2 laterais): sem dado de encosto em parede, pilar ou laje apoiada (premissa — confira o que encosta)" };
}
function W(pa, qa, ra) {
var sa = m().frameDe(pa), ta = (qa === "frente" || qa === "fundo-pilar") ? sa.L : sa.t, ua = ta * sa.H, va = S(pa, qa, ["frente", "fundo-pilar", "direita", "esquerda"], R, ra), wa = va.desc, xa = va.achou;
return { area: Math.max(0, ua - wa), bruta: ua,
premissa: xa ? "área da lateral descontando o encosto das paredes unidas (cortes de face da parede)" : "lateral inteira: sem dado de encosto em parede (premissa — confira se há parede encostada)" };
}
function X(pa, qa, ra) {
if (!pa || (!pa.pinturas && !pa.revests)) return [];
var sa = [], ta = pa.revests && k() ? k().aplicacoes(pa, qa) : [];
function ua(va, wa, xa) { var ya = 0; ta.forEach(function (za) { if (za.face === va) ya += k().areaEm(za, wa, xa); }); return ya; }
Object.keys(pa.pinturas || {}).sort().forEach(function (va) {
var wa = va.split("|"), xa = wa[0], ya = Number(wa[1]) || 0, za = pa.pinturas[va];
if (!w(pa, xa)) return;
var Aa = 0, Ba = null, Ca = null, Da = "";
if (r(pa) === "pilar") { var Ea = W(pa, xa, ra); Aa = Ea.area; Da = Ea.premissa; }
else if (r(pa) === "viga") { var Fa = V(pa, xa, ra); Aa = Fa.area; Da = Fa.premissa; }
else if (r(pa) === "platibanda") { Aa = b(pa.area, 0); }
else if (pa.tipo === "parede" && o[xa]) {
if (xa !== "topo-parede" && z(pa, xa)) return;
var Ga = xa === "topo-parede" ? null : C(pa, xa); Aa = Ga ? Ga.comprimento * Ga.altura : B(A(pa));
}
else if (pa.tipo === "parede") { var Ha = P(pa, xa, ya); Ba = Ha[0]; Ca = Ha[1]; Aa = Q(pa, xa, Ha[0], Ha[1], qa); }
else {
var Ia = pa._exato; Aa = Ia && c(Ia.area) ? Ia.area : b(pa.area, 0);
}
if (ta.length) { Aa = Math.max(0, Aa - ua(xa, Ba, Ca)); if (Aa < 1e-3) return; }
var Ja = d(pa.divFaces && pa.divFaces[xa]).length;
sa.push({ face: xa, regiao: ya, rotuloFace: q[xa] + (Ja ? " (faixa " + (ya + 1) + " de " + (Ja + 1) + ")" : ""),
material: e(za.material), codigo: za.codigo ? e(za.codigo) : "", cor: v(za.material), area: Aa, premissa: Da,
ya: Ba != null && Ba > -1e8 ? g(Ba) : null, yb: Ca != null && Ca < 1e8 ? g(Ca) : null });
});
ta.forEach(function (va) {
var wa = r(pa), xa = wa === "pilar" ? W(pa, va.face, ra) : (wa === "viga" ? V(pa, va.face, ra) : null), ya = b(pa.cy, 0) - b(pa.altura, 0) / 2;
sa.push({ face: va.face, regiao: E, camada: va.camada, rotuloFace: q[va.face] + Z(va.p), material: e(va.p.material), codigo: va.p.codigo ? e(va.p.codigo) : "", cor: v(va.p.material),
area: va.area * (xa && xa.bruta > 0 ? xa.area / xa.bruta : 1), premissa: xa ? xa.premissa : "", rev: va.p.rev || null, aplic: va.p,
ya: wa === "parede" && va.p.de != null ? g(ya + va.p.de) : null, yb: wa === "parede" && va.p.ate != null ? g(ya + va.p.ate) : null });
});
return sa;
}
function Y(pa) { var qa = String(Math.round(pa * 1000) / 1000).replace(".", ","), ra = qa.indexOf(","); return ra < 0 ? qa + ",00" : (qa.length - ra < 3 ? qa + "0" : qa); }
function Z(pa) { return pa.forma ? " (contorno delimitado)" : (pa.de != null && pa.ate != null ? " (de " + Y(pa.de) + " a " + Y(pa.ate) + " m)" : (pa.ate != null ? " (até " + Y(pa.ate) + " m)" : (pa.de != null ? " (de " + Y(pa.de) + " m ao topo)" : ""))); }
function _(pa, qa) {
var ra = [];
var sa = i();
function ta(ua) { return ua.tipo === "laje" ? "laje" : (ua.tipo === "pilar" ? "pilar" : (ua.tipo === "viga" ? "viga" : "parede")); }
d(pa && pa.platibandas).forEach(function (ua) {
if (!ua || !ua.ok || (!ua.pinturas && !ua.revests) || s(ua)) return;
X(ua, null, pa).forEach(function (va) {
var wa = sa && sa.servicoDe ? sa.servicoDe(va.material) : null;
ra.push({ servicoTipo: wa ? wa.servico : "", aOrcar: !!(wa && wa.aOrcar && !va.codigo), id: ua.id + ":pintura:" + va.face + ":" + (va.camada || 0), peca: ua.id, face: va.face, regiao: va.regiao, camada: va.camada, codigo: va.codigo, material: va.material, unidade: "m2",
quantidade: f(va.area), exato: va.area, premissa: "", rotulo: va.material + " — " + va.rotuloFace.toLowerCase() + " (platibanda " + ua.id + ")" });
});
});
d(pa && pa.caixas).forEach(function (ua) {
if (!ua || (!ua.pinturas && !ua.revests)) return;
var va = qa && qa[ua.id] ? qa[ua.id].aceitos : null;
X(ua, va, pa).forEach(function (wa) {
var xa = sa && sa.servicoDe ? sa.servicoDe(wa.material) : null;
ra.push({ servicoTipo: xa ? xa.servico : "", aOrcar: !!(xa && xa.aOrcar && !wa.codigo), id: ua.id + ":pintura:" + wa.face + ":" + (wa.camada || wa.regiao), peca: ua.id, face: wa.face, regiao: wa.regiao, camada: wa.camada, codigo: wa.codigo, material: wa.material, unidade: "m2",
quantidade: f(wa.area), exato: wa.area, premissa: wa.premissa || "", rotulo: wa.material + " — " + wa.rotuloFace.toLowerCase() + " (" + ta(ua) + " " + ua.id + ")" });
});
});
return ra;
}
function $(pa, qa) {
var ra = ba(pa, qa); if (!ra || (pa && pa.tipo === "parede" && !o[ra.face])) return ra;
var sa = aa(pa, ra.face, qa); if (!sa) return ra;
ra.u = sa[0]; ra.h = sa[1]; var ta = ca(pa, ra.face, sa[0], sa[1]); if (ta) ra.camada = ta; return ra;
}
function aa(pa, qa, ra) {
var sa = m(), ta = r(pa), ua;
if (ta === "platibanda") return [0, b(ra.y, 0) - b(pa.base, 0)];
if (qa === "topo-parede") { var va = A(pa)[0]; return [b(ra.x, 0) - va[0], b(ra.z, 0) - va[1]]; }
if (ta === "laje" || qa === "fundo-viga") {
var wa = sa.frameDe(pa), xa = pa.contorno && pa.contorno[0] ? [b(pa.contorno[0].x, 0), b(pa.contorno[0].z, 0)] : sa.aMundo(wa, -wa.L / 2, -wa.t / 2);
return [b(ra.x, 0) - xa[0], b(ra.z, 0) - xa[1]];
}
ua = da(pa, qa, 0, null); if (!ua || !ua.frame) return null;
return [sa.aLocal(ua.frame, b(ra.x, 0), b(ra.z, 0))[0] + ua.frame.L / 2, b(ra.y, 0) - ua.frame.y0];
}
function ba(pa, qa) {
var ra = m(); if (!pa || !qa || !ra) return null;
if (r(pa) === "pilar") {
if (pa.material === "aco") return null;
var sa = ra.frameDe(pa), ta = ra.aLocal(sa, b(qa.x, 0), b(qa.z, 0)), ua = ta[0] / Math.max(sa.L / 2, 1e-6), va = ta[1] / Math.max(sa.t / 2, 1e-6);
return { face: Math.abs(va) >= Math.abs(ua) ? (va > 0 ? "frente" : "fundo-pilar") : (ua > 0 ? "direita" : "esquerda"), regiao: 0 };
}
if (r(pa) === "viga") {
if (pa.material === "aco") return null;
var wa = ra.frameDe(pa), xa = ra.aLocal(wa, b(qa.x, 0), b(qa.z, 0)), ya = xa[0] / Math.max(wa.L / 2, 1e-6), za = xa[1] / Math.max(wa.t / 2, 1e-6);
if (b(qa.y, 1e9) <= wa.y0 + 0.02) return { face: "fundo-viga", regiao: 0 };
return { face: Math.abs(ya) >= Math.abs(za) ? (ya > 0 ? "cabeceira-fim" : "cabeceira-ini") : (za > 0 ? "lateral-a" : "lateral-b"), regiao: 0 };
}
if (r(pa) === "platibanda") {
var Aa = null, Ba = Infinity;
d(pa.segs).forEach(function (Ua) {
var Va = Ua.quad; if (!Va) return;
var Wa = Va[0].x - Va[3].x, Xa = Va[0].z - Va[3].z, Ya = Math.sqrt(Wa * Wa + Xa * Xa) || 1, Za = Wa / Ya * Ya / 2, _a = Xa / Ya * Ya / 2;
var $a = Ua.a.x - Za, ab = Ua.a.z - _a, bb = Ua.b.x - Za, cb = Ua.b.z - _a, db = bb - $a, eb = cb - ab, fb = db * db + eb * eb || 1e-9;
var gb = Math.max(0, Math.min(1, ((b(qa.x, 0) - $a) * db + (b(qa.z, 0) - ab) * eb) / fb)), hb = $a + gb * db - b(qa.x, 0), ib = ab + gb * eb - b(qa.z, 0), jb = hb * hb + ib * ib;
if (jb < Ba) { Ba = jb; Aa = Ua; }
});
if (!Aa || !Aa.quad) return null;
var Ca = Aa.quad, Da = Ca[0].x - Ca[3].x, Ea = Ca[0].z - Ca[3].z, Fa = Math.sqrt(Da * Da + Ea * Ea) || 1; Da /= Fa; Ea /= Fa;
var Ga = (b(qa.x, 0) - Aa.a.x) * Da + (b(qa.z, 0) - Aa.a.z) * Ea;
return { face: Ga > -b(pa.espessuraEf, 0.15) / 2 ? "dentro" : "fora", regiao: 0 };
}
if (pa.tipo === "laje") return { face: b(qa.y, 0) >= b(pa.cy, 0) ? "topo" : "fundo", regiao: 0 };
if (pa.tipo !== "parede") return null;
var Ha = ra.frameDe(pa), Ia = ra.aLocal(Ha, b(qa.x, 0), b(qa.z, 0)), Ja = pa.arco && k() && k().wDoPonto ? k().wDoPonto(pa, qa) : null, Ka = (Ja != null ? Ja : Ia[1]) < 0 ? -1 : 1;
if (!pa.arco && Math.abs(Ia[1]) < Ha.t / 2 - 0.004) {
var La = y(pa); if (La != null && b(qa.y, -1e9) > La - 0.004) return { face: "topo-parede", regiao: 0 };
if (Ia[0] > Ha.L / 2 - 0.004 && !z(pa, "ponta-fim")) return { face: "ponta-fim", regiao: 0 };
if (Ia[0] < -Ha.L / 2 + 0.004 && !z(pa, "ponta-ini")) return { face: "ponta-ini", regiao: 0 };
}
var Ma = (Ka > 0) !== !!pa.inverterFaces ? "dentro" : "fora";
var Na = d(pa.divFaces && pa.divFaces[Ma]), Oa = b(qa.y, 0) - Ha.y0, Pa = 0;
while (Pa < Na.length && Oa > Na[Pa]) Pa++;
var Qa = Ia[0] + Ha.L / 2; if (pa.arco && k() && k().uDoPonto) { var Ra = k().uDoPonto(pa, qa); if (Ra != null) Qa = Ra; }
var Sa = { face: Ma, regiao: Pa, h: Oa, u: Qa }, Ta = ca(pa, Ma, Qa, Oa); if (Ta) Sa.camada = Ta;
return Sa;
}
function ca(pa, qa, ra, sa) {
var ta = l(), ua = (pa && pa.revests) || {}, va = null, wa = -Infinity; if (!ta) return null;
Object.keys(ua).forEach(function (xa) { var ya = xa.split("|"), za = ua[xa]; if (ya[0] !== qa || b(za.ordem, 0) < wa || !ta.contem(za, ra, sa)) return; wa = b(za.ordem, 0); va = ya[1]; });
return va;
}
function da(pa, qa, ra, sa) {
var ta = m(); if (!ta || !pa) return null;
if (r(pa) === "pilar") {
var ua = ta.frameDe(pa), va = { frente: 0, "fundo-pilar": Math.PI, direita: Math.PI / 2, esquerda: -Math.PI / 2 }[qa], wa = (qa === "frente" || qa === "fundo-pilar");
var xa = { id: pa.id, tipo: "parede", cx: pa.cx, cz: pa.cz, cy: pa.cy, altura: pa.altura, rotY: b(pa.rotY, 0) + va, comprimento: wa ? ua.L : ua.t, espessura: wa ? ua.t : ua.L };
return da(xa, "dentro", 0, null);
}
if (r(pa) === "viga") {
var ya = ta.frameDe(pa);
if (qa === "fundo-viga") return { laje: true, y: ya.y0 - 0.003 };
var za = { "lateral-a": 0, "lateral-b": Math.PI, "cabeceira-fim": Math.PI / 2, "cabeceira-ini": -Math.PI / 2 }[qa], Aa = (qa === "lateral-a" || qa === "lateral-b");
return da({ id: pa.id, tipo: "parede", cx: pa.cx, cz: pa.cz, cy: pa.cy, altura: pa.altura, rotY: b(pa.rotY, 0) + za, comprimento: Aa ? ya.L : ya.t, espessura: Aa ? ya.t : ya.L }, "dentro", 0, null);
}
if (r(pa) === "platibanda") return null;
var Ba = ta.frameDe(pa);
if (pa.tipo === "laje") return { laje: true, y: qa === "topo" ? Ba.y1 + 0.003 : Ba.y0 - 0.003 };
if (o[qa]) {
if (!w(pa, qa) || (qa !== "topo-parede" && z(pa, qa))) return null;
return qa === "topo-parede" ? { laje: true, y: y(pa) + 0.003, contorno: A(pa) } : da(C(pa, qa), "dentro", 0, null);
}
var Ca = P(pa, qa, ra), Da = !!pa.inverterFaces, Ea = (qa === "dentro") !== Da ? 1 : -1, Fa = Ea * (Ba.t / 2 + 0.003), Ga = pa.uniao || {};
function Ha(Ra, Sa) { return Ra.c0 + Ra.c1 * Sa; }
var Ia = Ga.faceIni || Ga.ini || { c0: -Ba.L / 2, c1: 0 }, Ja = Ga.faceFim || Ga.fim || { c0: Ba.L / 2, c1: 0 };
var Ka = Ha(Ia, Ea * Ba.t / 2), La = Ha(Ja, Ea * Ba.t / 2), Ma = Math.max(Ba.y0, Ca[0]);
var Na = [Ka, La];
d(pa.topo).forEach(function (Ra) { [Ra.u0, Ra.u1].forEach(function (Sa) { if (Sa > Ka && Sa < La) Na.push(Sa); }); });
Na.sort(function (Ra, Sa) { return Ra - Sa; });
var Oa = Na.map(function (Ra) { return [Ra, Math.max(Ma, Math.min(ta.topoEm(pa, Ra), Ca[1]))]; });
var Pa = [[Ka, Ma], [La, Ma]].concat(Oa.slice().reverse());
var Qa = d(sa).map(function (Ra) {
if (Ra.nicho && Ra.nicho.face !== qa) return null;
var Sa = Math.max(Ba.y0 + b(Ra.y0, 0), Ma), Ta = Math.min(Ba.y0 + b(Ra.y1, 0), Ca[1]);
return Ta - Sa > 1e-6 ? [[b(Ra.x0, 0), Sa], [b(Ra.x1, 0), Sa], [b(Ra.x1, 0), Ta], [b(Ra.x0, 0), Ta]] : null;
}).filter(Boolean);
return { w: Fa, poli: Pa, furos: Qa, frame: Ba };
}
function ea(pa, qa) {
var ra = [];
d(pa && pa.segs).forEach(function (sa) {
var ta = sa.quad; if (!ta || ta.length < 4) return;
var ua = ta[0].x - ta[3].x, va = ta[0].z - ta[3].z, wa = Math.sqrt(ua * ua + va * va) || 1; ua /= wa; va /= wa;
var xa = 0.003, ya = qa === "dentro" ? ta[0] : ta[3], za = qa === "dentro" ? ta[1] : ta[2], Aa = qa === "dentro" ? xa : -xa;
ra.push([[ya.x + ua * Aa, pa.base, ya.z + va * Aa], [za.x + ua * Aa, pa.base, za.z + va * Aa], [za.x + ua * Aa, pa.topo, za.z + va * Aa], [ya.x + ua * Aa, pa.topo, ya.z + va * Aa]]);
});
return ra;
}
function fa(pa, qa, ra) {
var sa = m(), ta = [];
if (!sa || !pa || pa.tipo !== "parede" || pa.arco || !pa.pinturas || !d(qa).length) return ta;
var ua = sa.frameDe(pa), va = ua.t, wa = !!pa.inverterFaces, xa = wa ? -1 : 1, ya = 0.003;
var za = {}; X(pa, qa, ra).forEach(function (Da) { if (!Da.camada) za[Da.face + "|" + Da.regiao] = Da; });
function Aa(Da, Ea) { var Fa = d(pa.divFaces && pa.divFaces[Da]), Ga = Ea - ua.y0, Ha = 0; while (Ha < Fa.length && Ga > Fa[Ha]) Ha++; return Ha; }
function Ba(Da, Ea, Fa) {
var Ga = [Ea]; d(pa.divFaces && pa.divFaces[Da]).forEach(function (Ha) { var Ia = ua.y0 + Ha; if (Ia > Ea + 1e-6 && Ia < Fa - 1e-6) Ga.push(Ia); }); Ga.push(Fa);
return Ga;
}
function Ca(Da, Ea, Fa, Ga, Ha, Ia) {
function Ja(Ka, La, Ma) { var Na = sa.aMundo(ua, Ka, La); return [g(Na[0]), g(Ma), g(Na[1])]; }
if (Da === Ga) return [Ja(Da, Ea, Fa), Ja(Da, Ha, Fa), Ja(Da, Ha, Ia), Ja(Da, Ea, Ia)];
return [Ja(Da, Ea, Fa), Ja(Ga, Ea, Fa), Ja(Ga, Ha, Fa), Ja(Da, Ha, Fa)];
}
d(qa).forEach(function (Da) {
var Ea = d(ra && ra.familias).filter(function (Ka) { return String(Ka.id) === String(Da.id); })[0], Fa = 0;
if (Ea && c(Number(Ea.x)) && c(Number(Ea.z))) Fa = Math.max(-va / 2, Math.min(va / 2, sa.aLocal(ua, Number(Ea.x), Number(Ea.z))[1]));
var Ga = ua.y0 + b(Da.y0, 0), Ha = ua.y0 + b(Da.y1, 0), Ia = b(Da.x0, 0), Ja = b(Da.x1, 0);
if (!(Ha - Ga > 1e-3) || !(Ja - Ia > 1e-3)) return;
[["dentro", Fa, xa * va / 2], ["fora", Fa, -xa * va / 2]].forEach(function (Ka) {
if (Da.nicho) { if (Ka[0] !== Da.nicho.face) return; Ka = [Ka[0], Ka[2] - (Ka[2] < 0 ? -1 : 1) * b(Da.nicho.prof, 0), Ka[2]]; }
var La = Ka[0], Ma = Math.min(Ka[1], Ka[2]), Na = Math.max(Ka[1], Ka[2]);
if (Na - Ma < 0.002 || !w(pa, La)) return;
function Oa(Sa, Ta, Ua) {
var Va = Aa(La, Ta), Wa = za[La + "|" + Va], Xa = false;
if (!Wa) {
var Ya = La === "fora" ? "dentro" : "fora";
if (!Object.keys(za).some(function (Za) { return Za.indexOf(Ya + "|") === 0; }) && !Object.keys(za).some(function (Za) { return Za.indexOf(La + "|") === 0; })) return;
if (Object.keys(za).some(function (Za) { return Za.indexOf(La + "|") === 0; })) return;
Wa = { material: "Reboco aparente", cor: v("Reboco aparente") }; Xa = true; Va = 0;
}
ta.push({ face: La, regiao: Va, material: Wa.material, cor: Wa.cor, neutro: Xa, parte: Sa, vao: String(Da.id), quad: Ua });
}
var Pa = Ba(La, Ga, Ha);
for (var Qa = 0; Qa + 1 < Pa.length; Qa++) {
var Ra = (Pa[Qa] + Pa[Qa + 1]) / 2;
Oa("ombreira-esq", Ra, Ca(Ia + ya, Ma, Pa[Qa], Ia + ya, Na, Pa[Qa + 1]));
Oa("ombreira-dir", Ra, Ca(Ja - ya, Ma, Pa[Qa], Ja - ya, Na, Pa[Qa + 1]));
}
if (!(Da.nicho && b(Da.y1, 0) >= b(pa.altura, 0) - 1e-6)) Oa("verga", Ha, Ca(Ia, Ma, Ha - ya, Ja, Na, Ha - ya));
if (b(Da.y0, 0) > 1e-6) Oa("peitoril", Ga, Ca(Ia, Ma, Ga + ya, Ja, Na, Ga + ya));
});
});
return ta;
}
function ga(pa) { var qa = b(pa.altura, 0); d(pa.topo).forEach(function (ra) { [ra.y0, ra.y1].forEach(function (sa) { if (c(sa)) qa = Math.max(qa, sa - (b(pa.cy, 0) - b(pa.altura, 0) / 2)); }); }); return qa; }
function ha(pa, qa) {
var ra = r(pa); if (qa === "topo-parede") return null; if (ra === "parede") return o[qa] ? C(pa, qa).altura : ga(pa);
if (ra === "pilar" || (ra === "viga" && qa !== "fundo-viga")) return b(pa.altura, 0);
return ra === "platibanda" ? Math.max(0, b(pa.topo, 0) - b(pa.base, 0)) : null;
}
var ia = { parede: "A parede", pilar: "O pilar", viga: "A viga", platibanda: "A platibanda" };
function ja(pa, qa, ra) { var sa = typeof ra === "function" ? e(ra("r")).replace(/[^A-Za-z0-9_-]/g, "") : ""; if (!/^[A-Za-z]/.test(sa)) sa = "r" + sa; sa = sa.slice(0, 30); var ta = 1, ua = (pa && pa.revests) || {}, va = sa === "r" ? "r1" : sa; while (ua[qa + "|" + va]) va = (sa === "r" ? "r" : sa + "_") + (++ta); return va; }
function ka(pa, qa, ra, sa) {
var ta = ha(pa, qa); if (ta == null) return {};
var ua = Math.max(0, f(b(ra, 0))), va = sa == null || sa === "" ? null : f(b(sa, ta)), wa = {};
if (ua >= ta - 0.005) return { erro: ia[r(pa)] + " tem " + Y(ta) + " m: a altura inicial (" + Y(ua) + " m) passa do topo." };
if (va != null && va >= ta - 0.005) va = null;
if (va != null && va - ua < 0.01) return { erro: "A altura final (" + Y(va) + " m) precisa ser maior que a inicial (" + Y(ua) + " m)." };
if (ua > 0) wa.de = ua; if (va != null) wa.ate = va; return wa;
}
function la(pa, qa, ra, sa, ta) {
sa = sa || {}; if (!w(pa, qa)) return { erro: "Esta face não recebe revestimento." };
var ua = sa.camada && pa.revests && pa.revests[qa + "|" + sa.camada], va = ka(pa, qa, sa.de, sa.ate); if (va.erro) return va;
var wa = ((sa.ate != null && sa.ate !== "") || b(sa.de, 0) > 0) && ha(pa, qa) != null;
if (!ua && !ra.rev && !wa) { var xa = { op: "pintar", id: pa.id, face: qa, regiao: sa.regiao || 0, material: ra.material }; if (ra.codigo) xa.codigo = ra.codigo; return { op: xa }; }
var ya = J(pa, qa), za = { op: "pintar", id: pa.id, face: qa, regiao: E, camada: ua ? sa.camada : ja(pa, qa, ta), material: ra.material };
if (ra.codigo) za.codigo = ra.codigo; if (ra.rev) za.rev = G(ra.rev);
if (ua && !wa) { ["de", "ate", "forma"].forEach(function (Aa) { if (ua[Aa] != null) za[Aa] = ua[Aa]; }); } else { if (va.de != null) za.de = va.de; if (va.ate != null) za.ate = va.ate; }
za.ordem = ua ? b(ua.ordem, 0) : (ya.length ? Math.min.apply(null, ya) - 1 : 1);
return { op: za, camada: za.camada, trocou: !!ua };
}
function ma(pa, qa, ra, sa) {
var ta = ka(pa, qa, ra.de, ra.ate); if (ta.erro) return ta;
if (ra.forma && l() && !l().valida(ra.forma)) return { erro: "O contorno não pôde ser lido. Refaça a forma." };
var ua = ra.camada && pa.revests && pa.revests[qa + "|" + ra.camada], va = J(pa, qa);
var wa = { op: "pintar", id: pa.id, face: qa, regiao: E, camada: ua ? ra.camada : ja(pa, qa, sa), material: ra.material };
if (ra.codigo) wa.codigo = ra.codigo; if (ra.rev) wa.rev = G(ra.rev); if (ta.de != null) wa.de = ta.de; if (ta.ate != null) wa.ate = ta.ate; if (ra.forma) wa.forma = ra.forma;
wa.ordem = ua ? b(ua.ordem, 0) : (va.length ? Math.max.apply(null, va) + 1 : 1);
if (ra.topo != null) { va = J({ revests: I(pa.revests, qa + "|" + (ra.camada || "")) }, qa); if (va.length) wa.ordem = ra.topo ? Math.max(ua ? wa.ordem : -Infinity, Math.max.apply(null, va) + 1) : Math.min(ua ? wa.ordem : Infinity, Math.min.apply(null, va) - 1); }
if (ua || ra.regiao == null) return { op: wa, camada: wa.camada };
return { op: { op: "lote", id: typeof sa === "function" ? sa("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Delimitar " + ra.material, ops: [{ op: "removerPintura", id: pa.id, face: qa, regiao: ra.regiao }, wa] }, camada: wa.camada };
}
function na(pa, qa) {
var ra = {}, sa, ta; for (sa in pa) ra[sa] = pa[sa];
ra.revests = {}; for (sa in (pa.revests || {})) ra.revests[sa] = pa.revests[sa];
if (qa.camada != null) return K(qa, ra) ? { c: ra, camada: qa.camada } : null;
var ua = d(ra.divFaces && ra.divFaces[qa.face]), va = qa.regiao || 0, wa = { material: e(qa.material) }; ta = J(pa, qa.face); wa.ordem = ta.length ? Math.min.apply(null, ta) - 1 : 0;
if (va > 0) wa.de = ua[va - 1]; if (va < ua.length) wa.ate = ua[va];
ra.revests[qa.face + "|previa"] = wa; return { c: ra, camada: "previa" };
}
var oa = {
opAplicar: la, opDelimitar: ma, simular: na, alturaDaFace: ha, pontoNaFace: aa, camadaEm: ca, alturaDaParede: ga, revOk: F, copiaRev: G, rotuloAplic: Z, REG_APLIC: E, faceOk: w,
requadros: fa, FACES_EXTRA: o, topoPlano: y, contornoTopo: A, falsaPonta: C, pontaUnida: z,
quadsPlatibanda: ea, areaPilar: W, normalPilar: R, tipoDe: r,
MATERIAIS: n, FACES: p, ROTULO_FACE: q, OPS: t, MAX_CORTES: u,
corDe: v, validaOp: L, aplicarOp: M, registrar: O,
faixa: P, areaFaixaParede: Q, regioes: X, servicosOrc: _, faceDoPonto: $, desenhoRegiao: da
};
if (a.BimEdit) O(a.BimEdit);
a.BimPintar = oa;
if (typeof module !== "undefined" && module.exports) module.exports = oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
