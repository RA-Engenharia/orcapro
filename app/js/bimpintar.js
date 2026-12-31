/*RA:e5ea77cdef8247cb0013e41d03eb57e1:de6ec3cb727b1b57c529ef707958b1a4*/
(function (a) {
"use strict";
function b(ia, ja) { if (ia == null || ia === "") return ja; var ka = Number(ia); return isFinite(ka) ? ka : ja; }
function c(ia) { return typeof ia === "number" && isFinite(ia); }
function d(ia) { return Array.isArray(ia) ? ia : []; }
function e(ia) { return ia == null ? "" : String(ia); }
function f(ia) { return Math.round(ia * 10000) / 10000; }
function g(ia) { return Math.round(ia * 1e6) / 1e6; }
function h() { return a.BimAcabVis || (typeof require === "function" ? (function () { try { return require("./bimacabvis.js"); } catch (ia) { return null; } })() : null); }
function i() { return a.BimPintarCat || (typeof require === "function" ? (function () { try { return require("./bimpintarcat.js"); } catch (ia) { return null; } })() : null); }
function j(ia, ja) { return a[ia] || (typeof require === "function" ? (function () { try { return require(ja); } catch (ka) { return null; } })() : null); }
function k() { return j("BimRevestCena", "./bimrevestcena.js"); }
function l() { return j("BimDelimita", "./bimdelimita.js"); }
function m() { return a.BimArq || (typeof require === "function" ? (function () { try { return require("./bimarq.js"); } catch (ia) { return null; } })() : null); }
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
var ia = h(); if (!ia) return;
ia.CATALOGO.forEach(function (ja) { if (ja.grupo === "fachada" || ja.grupo === "metal") n.push({ id: ja.id, rotulo: ja.rotulo, cor: ja.cor }); });
})();
var o = { parede: ["fora", "dentro"], laje: ["topo", "fundo"], pilar: ["frente", "fundo-pilar", "direita", "esquerda"], viga: ["fundo-viga", "lateral-a", "lateral-b", "cabeceira-ini", "cabeceira-fim"], platibanda: ["fora", "dentro"] };
var p = { fora: "Face externa", dentro: "Face interna", topo: "Face superior", fundo: "Face inferior", "fundo-viga": "Fundo da viga", "lateral-a": "Lateral A da viga", "lateral-b": "Lateral B da viga", "cabeceira-ini": "Cabeceira do início", "cabeceira-fim": "Cabeceira do fim", frente: "Face da frente", "fundo-pilar": "Face de trás", direita: "Face da direita", esquerda: "Face da esquerda" };
function q(ia) { return ia && (ia.tipo || (ia.telhado != null && !ia.contorno && !ia.tipoBorda ? "platibanda" : null)); }
function r(ia) { return String(ia && ia.faseCriada == null ? "" : ia.faseCriada).trim().toLowerCase() === "existente"; }
var s = ["pintar", "removerPintura", "dividirFace"];
var t = 8;
function u(ia) {
var ja = e(ia).toLowerCase(), ka = h(), la = ka ? ka.porNome(ia) : null;
if (la) return la.cor;
for (var ma = 0; ma < n.length; ma++) if (n[ma].rotulo.toLowerCase() === ja || n[ma].id === ja) return n[ma].cor;
var na = 0; for (var oa = 0; oa < ja.length; oa++) na = (na * 31 + ja.charCodeAt(oa)) % 360;
return "hsl(" + na + ", 35%, 70%)";
}
function v(ia, ja) { var ka = q(ia); return !!ia && !!o[ka] && o[ka].indexOf(ja) >= 0 && !((ka === "pilar" || ka === "viga") && ia.material === "aco"); }
function w(ia) {
if (!Array.isArray(ia) || ia.length > t) return false;
for (var ja = 0; ja < ia.length; ja++) { if (!c(ia[ja]) || ia[ja] <= 0 || ia[ja] > 30) return false; if (ja && !(ia[ja] > ia[ja - 1] + 1e-6)) return false; }
return true;
}
var x = 8;
function y(ia) {
if (!ia || typeof ia !== "object" || Array.isArray(ia)) return false;
var ja = Object.keys(ia); if (!ja.length || ja.length > 40) return false;
return ja.every(function (ka) { var la = ia[ka]; return /^[A-Za-z][A-Za-z0-9]{0,23}$/.test(ka) && (c(la) || typeof la === "boolean" || (typeof la === "string" && la.length <= 60)); }) && typeof ia.tipo === "string";
}
function z(ia) { var ja = {}; Object.keys(ia).sort().forEach(function (ka) { ja[ka] = ia[ka]; }); return ja; }
function A(ia) {
return typeof ia.camada === "string" && /^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(ia.camada) && (ia.rev == null || y(ia.rev)) &&
(ia.de == null || (c(ia.de) && ia.de >= 0 && ia.de <= 100)) && (ia.ate == null || (c(ia.ate) && ia.ate > 0 && ia.ate <= 100)) && !(c(ia.de) && c(ia.ate) && ia.ate - ia.de < 0.009) &&
(ia.forma == null || (typeof ia.forma === "string" && ia.forma.length <= 6000 && (!l() || l().valida(ia.forma)))) && (ia.ordem == null || c(ia.ordem));
}
function B(ia, ja) { var ka = {}, la; for (la in (ia || {})) if (la !== ja) ka[la] = ia[la]; return ka; }
function C(ia, ja) { var ka = []; Object.keys((ia && ia.revests) || {}).forEach(function (la) { if (la.split("|")[0] === ja) ka.push(b(ia.revests[la].ordem, 0)); }); return ka; }
function D(ia, ja) {
var ka = ia.face + "|" + ia.camada, la = ja.revests;
if (ia.op === "removerPintura") { if (!la || !la[ka]) return false; delete la[ka]; if (!Object.keys(la).length) delete ja.revests; return true; }
if (ia.op !== "pintar") return false;
var ma = { material: ia.material.trim() }, na = C(ja, ia.face);
if (ia.codigo != null && String(ia.codigo).trim()) ma.codigo = String(ia.codigo).trim();
if (ia.rev) ma.rev = z(ia.rev);
if (b(ia.de, 0) > 0) ma.de = f(ia.de);
if (ia.ate != null) ma.ate = f(ia.ate);
if (ia.forma) ma.forma = ia.forma;
ma.ordem = c(ia.ordem) ? ia.ordem : (la && la[ka] ? b(la[ka].ordem, 0) : (na.length ? Math.max.apply(null, na) + 1 : 1));
(ja.revests = la || {})[ka] = ma;
return true;
}
function E(ia) {
if (!ia || s.indexOf(ia.op) < 0) return undefined;
var ja = (typeof ia.id === "string" && ia.id.length > 0) || c(ia.id);
var ka = typeof ia.face === "string" && p.hasOwnProperty(ia.face);
var la = ia.regiao == null || (c(ia.regiao) && ia.regiao >= 0 && ia.regiao <= t && ia.regiao === Math.floor(ia.regiao));
if (!ja || !ka || !la) return false;
if (ia.op === "pintar") return typeof ia.material === "string" && ia.material.trim().length > 0 && ia.material.length <= 80 && (ia.codigo == null || ((typeof ia.codigo === "string" || c(ia.codigo)) && String(ia.codigo).length <= 24)) && (ia.camada == null || A(ia));
if (ia.op === "dividirFace") return w(ia.alturas);
return true;
}
function F(ia, ja) {
if (!ia || s.indexOf(ia.op) < 0 || E(ia) !== true) return false;
var ka = ja && ja.caixas && ja.caixas[ia.id];
var la = !ka && ja && ja.cob && ja.cob.plat && ja.cob.plat[ia.id];
if (la) return G(ia, la);
if (!v(ka, ia.face)) return false;
if (ia.camada != null) return D(ia, ka);
var ma = ia.regiao == null ? 0 : ia.regiao, na = ia.face + "|" + ma;
if (ia.op === "pintar") {
var oa = d(ka.divFaces && ka.divFaces[ia.face]).length;
if (ma > oa) return false;
var pa = { material: ia.material.trim() };
if (ia.codigo != null && String(ia.codigo).trim()) pa.codigo = String(ia.codigo).trim();
(ka.pinturas = ka.pinturas || {})[na] = pa;
return true;
}
if (ia.op === "removerPintura") {
var qa = 0;
if (ia.regiao == null && ka.revests) { Object.keys(ka.revests).forEach(function (ta) { if (ta.split("|")[0] === ia.face) { delete ka.revests[ta]; qa++; } }); if (!Object.keys(ka.revests).length) delete ka.revests; }
if (!ka.pinturas) return qa > 0;
var ra = Object.keys(ka.pinturas).length + qa;
Object.keys(ka.pinturas).forEach(function (ta) { if (ia.regiao == null ? ta.split("|")[0] === ia.face : ta === na) delete ka.pinturas[ta]; });
if (!Object.keys(ka.pinturas).length) delete ka.pinturas;
return ra !== (ka.pinturas ? Object.keys(ka.pinturas).length : 0);
}
if (ka.tipo !== "parede") return false;
var sa = ka.divFaces || {};
if (!ia.alturas.length) delete sa[ia.face]; else sa[ia.face] = ia.alturas.slice();
if (Object.keys(sa).length) ka.divFaces = sa; else delete ka.divFaces;
if (ka.pinturas) {
Object.keys(ka.pinturas).forEach(function (ta) { var ua = ta.split("|"); if (ua[0] === ia.face && Number(ua[1]) > ia.alturas.length) delete ka.pinturas[ta]; });
if (!Object.keys(ka.pinturas).length) delete ka.pinturas;
}
return true;
}
function G(ia, ja) {
if (o.platibanda.indexOf(ia.face) >= 0 && ia.camada != null) return D(ia, ja);
if (o.platibanda.indexOf(ia.face) < 0 || (ia.regiao != null && ia.regiao !== 0) || ia.op === "dividirFace") return false;
var ka = ia.face + "|0";
if (ia.op === "pintar") {
var la = { material: ia.material.trim() };
if (ia.codigo != null && String(ia.codigo).trim()) la.codigo = String(ia.codigo).trim();
(ja.pinturas = ja.pinturas || {})[ka] = la; return true;
}
if (!ja.pinturas || !ja.pinturas[ka]) return false;
delete ja.pinturas[ka]; if (!Object.keys(ja.pinturas).length) delete ja.pinturas; return true;
}
function H(ia) {
if (!ia || typeof ia.estender !== "function") return false;
ia.estender({ nome: "pintar", aplicar: F, valida: E });
return true;
}
function I(ia, ja, ka) {
var la = b(ia.cy, 0) - b(ia.altura, 0) / 2, ma = d(ia.divFaces && ia.divFaces[ja]);
return [ka === 0 ? -1e9 : la + ma[ka - 1], ka >= ma.length ? 1e9 : la + ma[ka]];
}
function J(ia, ja, ka, la, ma) {
var na = m(); if (!na) return 0;
var oa = na.frameDe(ia), pa = oa.t, qa = !!ia.inverterFaces, ra = (ja === "dentro") !== qa ? 1 : -1, sa = ra * pa / 2, ta = ia.uniao || {};
function ua(Ea, Fa) { return Ea.c0 + Ea.c1 * Fa; }
var va = ta.faceIni || ta.ini || { c0: -oa.L / 2, c1: 0 }, wa = ta.faceFim || ta.fim || { c0: oa.L / 2, c1: 0 };
var xa = ua(va, sa), ya = ua(wa, sa);
var za = d(ta.cruz).map(function (Ea) { return [ua(Ea.a, sa), ua(Ea.b, sa)]; }).sort(function (Ea, Fa) { return Ea[0] - Fa[0]; });
var Aa = [], Ba = xa;
za.forEach(function (Ea) { if (Ea[0] > Ba) Aa.push([Ba, Math.min(Ea[0], ya)]); Ba = Math.max(Ba, Ea[1]); });
if (ya > Ba) Aa.push([Ba, ya]);
var Ca = Math.max(oa.y0, ka), Da = 0;
Aa.forEach(function (Ea) { if (Ea[1] - Ea[0] > 1e-9) Da += na._integrarFace(ia, Ea[0], Ea[1], la, Ca); });
d(ta.abut).forEach(function (Ea) {
if ((Ea.lado > 0 ? 1 : -1) !== ra) return;
Da -= na._integrarFace(ia, Ea.u0, Ea.u1, Math.min(b(Ea.topo, 1e9), la), Math.max(oa.y0, b(Ea.base, oa.y0), ka));
});
d(ia.cortesFace).forEach(function (Ea) {
d(Ea.trechos).forEach(function (Fa) { if (Fa.face !== ja) return; Da -= na._integrarFace(ia, Fa.u0, Fa.u1, Math.min(Fa.topo, la), Math.max(Fa.base, Ca)); });
});
d(ma).forEach(function (Ea) {
var Fa = oa.y0 + b(Ea.y0, 0), Ga = oa.y0 + b(Ea.y1, 0), Ha = Math.min(Ga, la) - Math.max(Fa, ka);
if (Ha > 0 && Ea.nicho) {
if (Ea.nicho.face === ja) {
var Ia = b(Ea.x1, 0) - b(Ea.x0, 0), Ja = b(Ea.nicho.prof, 0);
var Ka = b(Ea.y1, 0) < b(ia.altura, 0) - 1e-6 && Ga <= la + 1e-9, La = b(Ea.y0, 0) > 1e-6 && Fa >= ka - 1e-9;
Da += 2 * Ha * Ja + (Ka ? Ia * Ja : 0) + (La ? Ia * Ja : 0);
}
} else if (Ha > 0) Da -= (b(Ea.x1, 0) - b(Ea.x0, 0)) * Ha;
});
return Math.max(0, Da);
}
function K(ia, ja) {
var ka = m().frameDe(ia);
return { frente: [ka.si, ka.co], "fundo-pilar": [-ka.si, -ka.co], direita: [ka.co, -ka.si], esquerda: [-ka.co, ka.si] }[ja];
}
function L(ia, ja, ka, la, ma) {
var na = 0, oa = false;
d(ma && ma.caixas).forEach(function (pa) {
if (!pa || pa.tipo !== "parede") return;
d(pa.cortesFace).forEach(function (qa) {
if (String(qa.com) !== String(ia.id)) return;
oa = true;
var ra = [b(pa.cx, 0) - b(ia.cx, 0), b(pa.cz, 0) - b(ia.cz, 0)], sa = null, ta = -Infinity;
ka.forEach(function (ua) { var va = la(ia, ua), wa = va[0] * ra[0] + va[1] * ra[1]; if (wa > ta) { ta = wa; sa = ua; } });
if (sa === ja) na += Math.max(b(qa.fora, 0), b(qa.dentro, 0));
});
});
return { desc: na, achou: oa };
}
var M = ["lateral-a", "lateral-b", "cabeceira-ini", "cabeceira-fim"];
function N(ia, ja) {
var ka = m().frameDe(ia);
return { "lateral-a": [ka.si, ka.co], "lateral-b": [-ka.si, -ka.co], "cabeceira-ini": [-ka.co, ka.si], "cabeceira-fim": [ka.co, -ka.si] }[ja];
}
function O(ia, ja, ka) {
var la = m().frameDe(ia), ma = ja === "fundo-viga" ? la.L * la.t : ((ja === "lateral-a" || ja === "lateral-b") ? la.L * la.H : la.t * la.H), na = { desc: 0, achou: false };
if (ja !== "fundo-viga") na = L(ia, ja, M, N, ka);
return { area: Math.max(0, ma - na.desc), bruta: ma,
premissa: na.achou ? "área exposta descontando o encosto das paredes unidas (cortes de face da parede); a face de cima (laje apoiada) não se pinta"
: "área exposta típica (fundo + 2 laterais): sem dado de encosto em parede, pilar ou laje apoiada (premissa — confira o que encosta)" };
}
function P(ia, ja, ka) {
var la = m().frameDe(ia), ma = (ja === "frente" || ja === "fundo-pilar") ? la.L : la.t, na = ma * la.H, oa = L(ia, ja, ["frente", "fundo-pilar", "direita", "esquerda"], K, ka), pa = oa.desc, qa = oa.achou;
return { area: Math.max(0, na - pa), bruta: na,
premissa: qa ? "área da lateral descontando o encosto das paredes unidas (cortes de face da parede)" : "lateral inteira: sem dado de encosto em parede (premissa — confira se há parede encostada)" };
}
function Q(ia, ja, ka) {
if (!ia || (!ia.pinturas && !ia.revests)) return [];
var la = [], ma = ia.revests && k() ? k().aplicacoes(ia, ja) : [];
function na(oa, pa, qa) { var ra = 0; ma.forEach(function (sa) { if (sa.face === oa) ra += k().areaEm(sa, pa, qa); }); return ra; }
Object.keys(ia.pinturas || {}).sort().forEach(function (oa) {
var pa = oa.split("|"), qa = pa[0], ra = Number(pa[1]) || 0, sa = ia.pinturas[oa];
if (!v(ia, qa)) return;
var ta = 0, ua = null, va = null, wa = "";
if (q(ia) === "pilar") { var xa = P(ia, qa, ka); ta = xa.area; wa = xa.premissa; }
else if (q(ia) === "viga") { var ya = O(ia, qa, ka); ta = ya.area; wa = ya.premissa; }
else if (q(ia) === "platibanda") { ta = b(ia.area, 0); }
else if (ia.tipo === "parede") { var za = I(ia, qa, ra); ua = za[0]; va = za[1]; ta = J(ia, qa, za[0], za[1], ja); }
else {
var Aa = ia._exato; ta = Aa && c(Aa.area) ? Aa.area : b(ia.area, 0);
}
if (ma.length) { ta = Math.max(0, ta - na(qa, ua, va)); if (ta < 1e-3) return; }
var Ba = d(ia.divFaces && ia.divFaces[qa]).length;
la.push({ face: qa, regiao: ra, rotuloFace: p[qa] + (Ba ? " (faixa " + (ra + 1) + " de " + (Ba + 1) + ")" : ""),
material: e(sa.material), codigo: sa.codigo ? e(sa.codigo) : "", cor: u(sa.material), area: ta, premissa: wa,
ya: ua != null && ua > -1e8 ? g(ua) : null, yb: va != null && va < 1e8 ? g(va) : null });
});
ma.forEach(function (oa) {
var pa = q(ia), qa = pa === "pilar" ? P(ia, oa.face, ka) : (pa === "viga" ? O(ia, oa.face, ka) : null), ra = b(ia.cy, 0) - b(ia.altura, 0) / 2;
la.push({ face: oa.face, regiao: x, camada: oa.camada, rotuloFace: p[oa.face] + S(oa.p), material: e(oa.p.material), codigo: oa.p.codigo ? e(oa.p.codigo) : "", cor: u(oa.p.material),
area: oa.area * (qa && qa.bruta > 0 ? qa.area / qa.bruta : 1), premissa: qa ? qa.premissa : "", rev: oa.p.rev || null, aplic: oa.p,
ya: pa === "parede" && oa.p.de != null ? g(ra + oa.p.de) : null, yb: pa === "parede" && oa.p.ate != null ? g(ra + oa.p.ate) : null });
});
return la;
}
function R(ia) { var ja = String(Math.round(ia * 1000) / 1000).replace(".", ","), ka = ja.indexOf(","); return ka < 0 ? ja + ",00" : (ja.length - ka < 3 ? ja + "0" : ja); }
function S(ia) { return ia.forma ? " (contorno delimitado)" : (ia.de != null && ia.ate != null ? " (de " + R(ia.de) + " a " + R(ia.ate) + " m)" : (ia.ate != null ? " (até " + R(ia.ate) + " m)" : (ia.de != null ? " (de " + R(ia.de) + " m ao topo)" : ""))); }
function T(ia, ja) {
var ka = [];
var la = i();
function ma(na) { return na.tipo === "laje" ? "laje" : (na.tipo === "pilar" ? "pilar" : (na.tipo === "viga" ? "viga" : "parede")); }
d(ia && ia.platibandas).forEach(function (na) {
if (!na || !na.ok || (!na.pinturas && !na.revests) || r(na)) return;
Q(na, null, ia).forEach(function (oa) {
var pa = la && la.servicoDe ? la.servicoDe(oa.material) : null;
ka.push({ servicoTipo: pa ? pa.servico : "", aOrcar: !!(pa && pa.aOrcar && !oa.codigo), id: na.id + ":pintura:" + oa.face + ":" + (oa.camada || 0), peca: na.id, face: oa.face, regiao: oa.regiao, camada: oa.camada, codigo: oa.codigo, material: oa.material, unidade: "m2",
quantidade: f(oa.area), exato: oa.area, premissa: "", rotulo: oa.material + " — " + oa.rotuloFace.toLowerCase() + " (platibanda " + na.id + ")" });
});
});
d(ia && ia.caixas).forEach(function (na) {
if (!na || (!na.pinturas && !na.revests)) return;
var oa = ja && ja[na.id] ? ja[na.id].aceitos : null;
Q(na, oa, ia).forEach(function (pa) {
var qa = la && la.servicoDe ? la.servicoDe(pa.material) : null;
ka.push({ servicoTipo: qa ? qa.servico : "", aOrcar: !!(qa && qa.aOrcar && !pa.codigo), id: na.id + ":pintura:" + pa.face + ":" + (pa.camada || pa.regiao), peca: na.id, face: pa.face, regiao: pa.regiao, camada: pa.camada, codigo: pa.codigo, material: pa.material, unidade: "m2",
quantidade: f(pa.area), exato: pa.area, premissa: pa.premissa || "", rotulo: pa.material + " — " + pa.rotuloFace.toLowerCase() + " (" + ma(na) + " " + na.id + ")" });
});
});
return ka;
}
function U(ia, ja) {
var ka = W(ia, ja); if (!ka || (ia && ia.tipo === "parede")) return ka;
var la = V(ia, ka.face, ja); if (!la) return ka;
ka.u = la[0]; ka.h = la[1]; var ma = X(ia, ka.face, la[0], la[1]); if (ma) ka.camada = ma; return ka;
}
function V(ia, ja, ka) {
var la = m(), ma = q(ia), na;
if (ma === "platibanda") return [0, b(ka.y, 0) - b(ia.base, 0)];
if (ma === "laje" || ja === "fundo-viga") {
var oa = la.frameDe(ia), pa = ia.contorno && ia.contorno[0] ? [b(ia.contorno[0].x, 0), b(ia.contorno[0].z, 0)] : la.aMundo(oa, -oa.L / 2, -oa.t / 2);
return [b(ka.x, 0) - pa[0], b(ka.z, 0) - pa[1]];
}
na = Y(ia, ja, 0, null); if (!na || !na.frame) return null;
return [la.aLocal(na.frame, b(ka.x, 0), b(ka.z, 0))[0] + na.frame.L / 2, b(ka.y, 0) - na.frame.y0];
}
function W(ia, ja) {
var ka = m(); if (!ia || !ja || !ka) return null;
if (q(ia) === "pilar") {
if (ia.material === "aco") return null;
var la = ka.frameDe(ia), ma = ka.aLocal(la, b(ja.x, 0), b(ja.z, 0)), na = ma[0] / Math.max(la.L / 2, 1e-6), oa = ma[1] / Math.max(la.t / 2, 1e-6);
return { face: Math.abs(oa) >= Math.abs(na) ? (oa > 0 ? "frente" : "fundo-pilar") : (na > 0 ? "direita" : "esquerda"), regiao: 0 };
}
if (q(ia) === "viga") {
if (ia.material === "aco") return null;
var pa = ka.frameDe(ia), qa = ka.aLocal(pa, b(ja.x, 0), b(ja.z, 0)), ra = qa[0] / Math.max(pa.L / 2, 1e-6), sa = qa[1] / Math.max(pa.t / 2, 1e-6);
if (b(ja.y, 1e9) <= pa.y0 + 0.02) return { face: "fundo-viga", regiao: 0 };
return { face: Math.abs(ra) >= Math.abs(sa) ? (ra > 0 ? "cabeceira-fim" : "cabeceira-ini") : (sa > 0 ? "lateral-a" : "lateral-b"), regiao: 0 };
}
if (q(ia) === "platibanda") {
var ta = null, ua = Infinity;
d(ia.segs).forEach(function (Ma) {
var Na = Ma.quad; if (!Na) return;
var Oa = Na[0].x - Na[3].x, Pa = Na[0].z - Na[3].z, Qa = Math.sqrt(Oa * Oa + Pa * Pa) || 1, Ra = Oa / Qa * Qa / 2, Sa = Pa / Qa * Qa / 2;
var Ta = Ma.a.x - Ra, Ua = Ma.a.z - Sa, Va = Ma.b.x - Ra, Wa = Ma.b.z - Sa, Xa = Va - Ta, Ya = Wa - Ua, Za = Xa * Xa + Ya * Ya || 1e-9;
var _a = Math.max(0, Math.min(1, ((b(ja.x, 0) - Ta) * Xa + (b(ja.z, 0) - Ua) * Ya) / Za)), $a = Ta + _a * Xa - b(ja.x, 0), ab = Ua + _a * Ya - b(ja.z, 0), bb = $a * $a + ab * ab;
if (bb < ua) { ua = bb; ta = Ma; }
});
if (!ta || !ta.quad) return null;
var va = ta.quad, wa = va[0].x - va[3].x, xa = va[0].z - va[3].z, ya = Math.sqrt(wa * wa + xa * xa) || 1; wa /= ya; xa /= ya;
var za = (b(ja.x, 0) - ta.a.x) * wa + (b(ja.z, 0) - ta.a.z) * xa;
return { face: za > -b(ia.espessuraEf, 0.15) / 2 ? "dentro" : "fora", regiao: 0 };
}
if (ia.tipo === "laje") return { face: b(ja.y, 0) >= b(ia.cy, 0) ? "topo" : "fundo", regiao: 0 };
if (ia.tipo !== "parede") return null;
var Aa = ka.frameDe(ia), Ba = ka.aLocal(Aa, b(ja.x, 0), b(ja.z, 0)), Ca = ia.arco && k() && k().wDoPonto ? k().wDoPonto(ia, ja) : null, Da = (Ca != null ? Ca : Ba[1]) < 0 ? -1 : 1;
var Ea = (Da > 0) !== !!ia.inverterFaces ? "dentro" : "fora";
var Fa = d(ia.divFaces && ia.divFaces[Ea]), Ga = b(ja.y, 0) - Aa.y0, Ha = 0;
while (Ha < Fa.length && Ga > Fa[Ha]) Ha++;
var Ia = Ba[0] + Aa.L / 2; if (ia.arco && k() && k().uDoPonto) { var Ja = k().uDoPonto(ia, ja); if (Ja != null) Ia = Ja; }
var Ka = { face: Ea, regiao: Ha, h: Ga, u: Ia }, La = X(ia, Ea, Ia, Ga); if (La) Ka.camada = La;
return Ka;
}
function X(ia, ja, ka, la) {
var ma = l(), na = (ia && ia.revests) || {}, oa = null, pa = -Infinity; if (!ma) return null;
Object.keys(na).forEach(function (qa) { var ra = qa.split("|"), sa = na[qa]; if (ra[0] !== ja || b(sa.ordem, 0) < pa || !ma.contem(sa, ka, la)) return; pa = b(sa.ordem, 0); oa = ra[1]; });
return oa;
}
function Y(ia, ja, ka, la) {
var ma = m(); if (!ma || !ia) return null;
if (q(ia) === "pilar") {
var na = ma.frameDe(ia), oa = { frente: 0, "fundo-pilar": Math.PI, direita: Math.PI / 2, esquerda: -Math.PI / 2 }[ja], pa = (ja === "frente" || ja === "fundo-pilar");
var qa = { id: ia.id, tipo: "parede", cx: ia.cx, cz: ia.cz, cy: ia.cy, altura: ia.altura, rotY: b(ia.rotY, 0) + oa, comprimento: pa ? na.L : na.t, espessura: pa ? na.t : na.L };
return Y(qa, "dentro", 0, null);
}
if (q(ia) === "viga") {
var ra = ma.frameDe(ia);
if (ja === "fundo-viga") return { laje: true, y: ra.y0 - 0.003 };
var sa = { "lateral-a": 0, "lateral-b": Math.PI, "cabeceira-fim": Math.PI / 2, "cabeceira-ini": -Math.PI / 2 }[ja], ta = (ja === "lateral-a" || ja === "lateral-b");
return Y({ id: ia.id, tipo: "parede", cx: ia.cx, cz: ia.cz, cy: ia.cy, altura: ia.altura, rotY: b(ia.rotY, 0) + sa, comprimento: ta ? ra.L : ra.t, espessura: ta ? ra.t : ra.L }, "dentro", 0, null);
}
if (q(ia) === "platibanda") return null;
var ua = ma.frameDe(ia);
if (ia.tipo === "laje") return { laje: true, y: ja === "topo" ? ua.y1 + 0.003 : ua.y0 - 0.003 };
var va = I(ia, ja, ka), wa = !!ia.inverterFaces, xa = (ja === "dentro") !== wa ? 1 : -1, ya = xa * (ua.t / 2 + 0.003), za = ia.uniao || {};
function Aa(Ka, La) { return Ka.c0 + Ka.c1 * La; }
var Ba = za.faceIni || za.ini || { c0: -ua.L / 2, c1: 0 }, Ca = za.faceFim || za.fim || { c0: ua.L / 2, c1: 0 };
var Da = Aa(Ba, xa * ua.t / 2), Ea = Aa(Ca, xa * ua.t / 2), Fa = Math.max(ua.y0, va[0]);
var Ga = [Da, Ea];
d(ia.topo).forEach(function (Ka) { [Ka.u0, Ka.u1].forEach(function (La) { if (La > Da && La < Ea) Ga.push(La); }); });
Ga.sort(function (Ka, La) { return Ka - La; });
var Ha = Ga.map(function (Ka) { return [Ka, Math.max(Fa, Math.min(ma.topoEm(ia, Ka), va[1]))]; });
var Ia = [[Da, Fa], [Ea, Fa]].concat(Ha.slice().reverse());
var Ja = d(la).map(function (Ka) {
if (Ka.nicho && Ka.nicho.face !== ja) return null;
var La = Math.max(ua.y0 + b(Ka.y0, 0), Fa), Ma = Math.min(ua.y0 + b(Ka.y1, 0), va[1]);
return Ma - La > 1e-6 ? [[b(Ka.x0, 0), La], [b(Ka.x1, 0), La], [b(Ka.x1, 0), Ma], [b(Ka.x0, 0), Ma]] : null;
}).filter(Boolean);
return { w: ya, poli: Ia, furos: Ja, frame: ua };
}
function Z(ia, ja) {
var ka = [];
d(ia && ia.segs).forEach(function (la) {
var ma = la.quad; if (!ma || ma.length < 4) return;
var na = ma[0].x - ma[3].x, oa = ma[0].z - ma[3].z, pa = Math.sqrt(na * na + oa * oa) || 1; na /= pa; oa /= pa;
var qa = 0.003, ra = ja === "dentro" ? ma[0] : ma[3], sa = ja === "dentro" ? ma[1] : ma[2], ta = ja === "dentro" ? qa : -qa;
ka.push([[ra.x + na * ta, ia.base, ra.z + oa * ta], [sa.x + na * ta, ia.base, sa.z + oa * ta], [sa.x + na * ta, ia.topo, sa.z + oa * ta], [ra.x + na * ta, ia.topo, ra.z + oa * ta]]);
});
return ka;
}
function _(ia, ja, ka) {
var la = m(), ma = [];
if (!la || !ia || ia.tipo !== "parede" || ia.arco || !ia.pinturas || !d(ja).length) return ma;
var na = la.frameDe(ia), oa = na.t, pa = !!ia.inverterFaces, qa = pa ? -1 : 1, ra = 0.003;
var sa = {}; Q(ia, ja, ka).forEach(function (wa) { if (!wa.camada) sa[wa.face + "|" + wa.regiao] = wa; });
function ta(wa, xa) { var ya = d(ia.divFaces && ia.divFaces[wa]), za = xa - na.y0, Aa = 0; while (Aa < ya.length && za > ya[Aa]) Aa++; return Aa; }
function ua(wa, xa, ya) {
var za = [xa]; d(ia.divFaces && ia.divFaces[wa]).forEach(function (Aa) { var Ba = na.y0 + Aa; if (Ba > xa + 1e-6 && Ba < ya - 1e-6) za.push(Ba); }); za.push(ya);
return za;
}
function va(wa, xa, ya, za, Aa, Ba) {
function Ca(Da, Ea, Fa) { var Ga = la.aMundo(na, Da, Ea); return [g(Ga[0]), g(Fa), g(Ga[1])]; }
if (wa === za) return [Ca(wa, xa, ya), Ca(wa, Aa, ya), Ca(wa, Aa, Ba), Ca(wa, xa, Ba)];
return [Ca(wa, xa, ya), Ca(za, xa, ya), Ca(za, Aa, ya), Ca(wa, Aa, ya)];
}
d(ja).forEach(function (wa) {
var xa = d(ka && ka.familias).filter(function (Da) { return String(Da.id) === String(wa.id); })[0], ya = 0;
if (xa && c(Number(xa.x)) && c(Number(xa.z))) ya = Math.max(-oa / 2, Math.min(oa / 2, la.aLocal(na, Number(xa.x), Number(xa.z))[1]));
var za = na.y0 + b(wa.y0, 0), Aa = na.y0 + b(wa.y1, 0), Ba = b(wa.x0, 0), Ca = b(wa.x1, 0);
if (!(Aa - za > 1e-3) || !(Ca - Ba > 1e-3)) return;
[["dentro", ya, qa * oa / 2], ["fora", ya, -qa * oa / 2]].forEach(function (Da) {
if (wa.nicho) { if (Da[0] !== wa.nicho.face) return; Da = [Da[0], Da[2] - (Da[2] < 0 ? -1 : 1) * b(wa.nicho.prof, 0), Da[2]]; }
var Ea = Da[0], Fa = Math.min(Da[1], Da[2]), Ga = Math.max(Da[1], Da[2]);
if (Ga - Fa < 0.002 || !v(ia, Ea)) return;
function Ha(La, Ma, Na) {
var Oa = ta(Ea, Ma), Pa = sa[Ea + "|" + Oa], Qa = false;
if (!Pa) {
var Ra = Ea === "fora" ? "dentro" : "fora";
if (!Object.keys(sa).some(function (Sa) { return Sa.indexOf(Ra + "|") === 0; }) && !Object.keys(sa).some(function (Sa) { return Sa.indexOf(Ea + "|") === 0; })) return;
if (Object.keys(sa).some(function (Sa) { return Sa.indexOf(Ea + "|") === 0; })) return;
Pa = { material: "Reboco aparente", cor: u("Reboco aparente") }; Qa = true; Oa = 0;
}
ma.push({ face: Ea, regiao: Oa, material: Pa.material, cor: Pa.cor, neutro: Qa, parte: La, vao: String(wa.id), quad: Na });
}
var Ia = ua(Ea, za, Aa);
for (var Ja = 0; Ja + 1 < Ia.length; Ja++) {
var Ka = (Ia[Ja] + Ia[Ja + 1]) / 2;
Ha("ombreira-esq", Ka, va(Ba + ra, Fa, Ia[Ja], Ba + ra, Ga, Ia[Ja + 1]));
Ha("ombreira-dir", Ka, va(Ca - ra, Fa, Ia[Ja], Ca - ra, Ga, Ia[Ja + 1]));
}
if (!(wa.nicho && b(wa.y1, 0) >= b(ia.altura, 0) - 1e-6)) Ha("verga", Aa, va(Ba, Fa, Aa - ra, Ca, Ga, Aa - ra));
if (b(wa.y0, 0) > 1e-6) Ha("peitoril", za, va(Ba, Fa, za + ra, Ca, Ga, za + ra));
});
});
return ma;
}
function $(ia) { var ja = b(ia.altura, 0); d(ia.topo).forEach(function (ka) { [ka.y0, ka.y1].forEach(function (la) { if (c(la)) ja = Math.max(ja, la - (b(ia.cy, 0) - b(ia.altura, 0) / 2)); }); }); return ja; }
function aa(ia, ja) {
var ka = q(ia); if (ka === "parede") return $(ia);
if (ka === "pilar" || (ka === "viga" && ja !== "fundo-viga")) return b(ia.altura, 0);
return ka === "platibanda" ? Math.max(0, b(ia.topo, 0) - b(ia.base, 0)) : null;
}
var ba = { parede: "A parede", pilar: "O pilar", viga: "A viga", platibanda: "A platibanda" };
function ca(ia, ja, ka) { var la = typeof ka === "function" ? e(ka("r")).replace(/[^A-Za-z0-9_-]/g, "") : ""; if (!/^[A-Za-z]/.test(la)) la = "r" + la; la = la.slice(0, 30); var ma = 1, na = (ia && ia.revests) || {}, oa = la === "r" ? "r1" : la; while (na[ja + "|" + oa]) oa = (la === "r" ? "r" : la + "_") + (++ma); return oa; }
function da(ia, ja, ka, la) {
var ma = aa(ia, ja); if (ma == null) return {};
var na = Math.max(0, f(b(ka, 0))), oa = la == null || la === "" ? null : f(b(la, ma)), pa = {};
if (na >= ma - 0.005) return { erro: ba[q(ia)] + " tem " + R(ma) + " m: a altura inicial (" + R(na) + " m) passa do topo." };
if (oa != null && oa >= ma - 0.005) oa = null;
if (oa != null && oa - na < 0.01) return { erro: "A altura final (" + R(oa) + " m) precisa ser maior que a inicial (" + R(na) + " m)." };
if (na > 0) pa.de = na; if (oa != null) pa.ate = oa; return pa;
}
function ea(ia, ja, ka, la, ma) {
la = la || {}; if (!v(ia, ja)) return { erro: "Esta face não recebe revestimento." };
var na = la.camada && ia.revests && ia.revests[ja + "|" + la.camada], oa = da(ia, ja, la.de, la.ate); if (oa.erro) return oa;
var pa = ((la.ate != null && la.ate !== "") || b(la.de, 0) > 0) && aa(ia, ja) != null;
if (!na && !ka.rev && !pa) { var qa = { op: "pintar", id: ia.id, face: ja, regiao: la.regiao || 0, material: ka.material }; if (ka.codigo) qa.codigo = ka.codigo; return { op: qa }; }
var ra = C(ia, ja), sa = { op: "pintar", id: ia.id, face: ja, regiao: x, camada: na ? la.camada : ca(ia, ja, ma), material: ka.material };
if (ka.codigo) sa.codigo = ka.codigo; if (ka.rev) sa.rev = z(ka.rev);
if (na && !pa) { ["de", "ate", "forma"].forEach(function (ta) { if (na[ta] != null) sa[ta] = na[ta]; }); } else { if (oa.de != null) sa.de = oa.de; if (oa.ate != null) sa.ate = oa.ate; }
sa.ordem = na ? b(na.ordem, 0) : (ra.length ? Math.min.apply(null, ra) - 1 : 1);
return { op: sa, camada: sa.camada, trocou: !!na };
}
function fa(ia, ja, ka, la) {
var ma = da(ia, ja, ka.de, ka.ate); if (ma.erro) return ma;
if (ka.forma && l() && !l().valida(ka.forma)) return { erro: "O contorno não pôde ser lido. Refaça a forma." };
var na = ka.camada && ia.revests && ia.revests[ja + "|" + ka.camada], oa = C(ia, ja);
var pa = { op: "pintar", id: ia.id, face: ja, regiao: x, camada: na ? ka.camada : ca(ia, ja, la), material: ka.material };
if (ka.codigo) pa.codigo = ka.codigo; if (ka.rev) pa.rev = z(ka.rev); if (ma.de != null) pa.de = ma.de; if (ma.ate != null) pa.ate = ma.ate; if (ka.forma) pa.forma = ka.forma;
pa.ordem = na ? b(na.ordem, 0) : (oa.length ? Math.max.apply(null, oa) + 1 : 1);
if (ka.topo != null) { oa = C({ revests: B(ia.revests, ja + "|" + (ka.camada || "")) }, ja); if (oa.length) pa.ordem = ka.topo ? Math.max(na ? pa.ordem : -Infinity, Math.max.apply(null, oa) + 1) : Math.min(na ? pa.ordem : Infinity, Math.min.apply(null, oa) - 1); }
if (na || ka.regiao == null) return { op: pa, camada: pa.camada };
return { op: { op: "lote", id: typeof la === "function" ? la("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Delimitar " + ka.material, ops: [{ op: "removerPintura", id: ia.id, face: ja, regiao: ka.regiao }, pa] }, camada: pa.camada };
}
function ga(ia, ja) {
var ka = {}, la, ma; for (la in ia) ka[la] = ia[la];
ka.revests = {}; for (la in (ia.revests || {})) ka.revests[la] = ia.revests[la];
if (ja.camada != null) return D(ja, ka) ? { c: ka, camada: ja.camada } : null;
var na = d(ka.divFaces && ka.divFaces[ja.face]), oa = ja.regiao || 0, pa = { material: e(ja.material) }; ma = C(ia, ja.face); pa.ordem = ma.length ? Math.min.apply(null, ma) - 1 : 0;
if (oa > 0) pa.de = na[oa - 1]; if (oa < na.length) pa.ate = na[oa];
ka.revests[ja.face + "|previa"] = pa; return { c: ka, camada: "previa" };
}
var ha = {
opAplicar: ea, opDelimitar: fa, simular: ga, alturaDaFace: aa, pontoNaFace: V, camadaEm: X, alturaDaParede: $, revOk: y, copiaRev: z, rotuloAplic: S, REG_APLIC: x, faceOk: v,
requadros: _,
quadsPlatibanda: Z, areaPilar: P, normalPilar: K, tipoDe: q,
MATERIAIS: n, FACES: o, ROTULO_FACE: p, OPS: s, MAX_CORTES: t,
corDe: u, validaOp: E, aplicarOp: F, registrar: H,
faixa: I, areaFaixaParede: J, regioes: Q, servicosOrc: T, faceDoPonto: U, desenhoRegiao: Y
};
if (a.BimEdit) H(a.BimEdit);
a.BimPintar = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
