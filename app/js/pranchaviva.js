/*RA:1e197f0544b0a138726a8a2a460f19b7:b628b8902dd2352c0ef416da350c4b24*/
(function (a) {
"use strict";
function b(q, r) { var s = Number(q); return (q != null && q !== "" && isFinite(s)) ? s : r; }
function c(q) { return Object.prototype.toString.call(q) === "[object Array]" ? q : []; }
function d(q) { return q == null ? "" : String(q); }
function e(q, r, s) { return [q, r, s]; }
function f(q, r) { return [q[0] + r[0], q[1] + r[1], q[2] + r[2]]; }
function g(q, r) { return [q[0] - r[0], q[1] - r[1], q[2] - r[2]]; }
function h(q, r) { return [q[0] * r, q[1] * r, q[2] * r]; }
function i(q, r) { return q[0] * r[0] + q[1] * r[1] + q[2] * r[2]; }
function j(q, r) { return [q[1] * r[2] - q[2] * r[1], q[2] * r[0] - q[0] * r[2], q[0] * r[1] - q[1] * r[0]]; }
function k(q) { return Math.sqrt(i(q, q)); }
function l(q) { var r = k(q); return r > 1e-12 ? h(q, 1 / r) : [0, 0, 0]; }
function m(q) {
var r = a.BimExplodir, s = a.location && a.location.origin;
if (r && r.urlFichaOk) return r.urlFichaOk(q, s);
return /^https:\/\/[^\/\s]+/i.test(q) || (!/^[a-z][a-z0-9+.\-]*:/i.test(q) && q.indexOf("//") !== 0 && !/[\s\\]/.test(q));
}
function n(q) { return c(q).length === 3 && isFinite(q[0]) && isFinite(q[1]) && isFinite(q[2]); }
function o(q, r, s) { return Math.max(r, Math.min(s, q)); }
var p = {
VERSAO: 1,
planoDaVista: function (q) {
q = q || {};
var r = q.tipo === "corte" || q.tipo === "elevacao" || !!(q.corte && q.tipo !== "planta");
if (!r) {
var s = q.nivel || {}, t = b(s.y, NaN) + b(q.altura, 1.2);
if (!isFinite(t)) return null;
var u = q.p6 === "forro" || q.p6base === "forro";
return { tipo: u ? "forro" : "planta", base: e(0, t, 0), ex: e(1, 0, 0), ey: e(0, 0, 1), n: u ? e(0, 1, 0) : e(0, -1, 0), cota: t };
}
var v = q.corte || q.linha || {};
var w = b(v.ax, NaN), x = b(v.az, NaN), y = b(v.bx, NaN), z = b(v.bz, NaN);
if (!isFinite(w) || !isFinite(x) || !isFinite(y) || !isFinite(z)) return null;
var A = y - w, B = z - x, C = Math.sqrt(A * A + B * B);
if (!(C > 0.05)) return null;
var D = B / C, E = -A / C;
if (v.inv) { D = -D; E = -E; }
return { tipo: q.p6 === "elevacao" || q.tipo === "elevacao" ? "fachada" : "corte", base: e(w, 0, x), ex: e(-E, 0, D), ey: e(0, -1, 0), n: e(D, 0, E),
A: [w, x], B: [y, z] };
},
encaixe: function (q, r) {
q = q || {}; r = r || {};
var s = b(q.w, 0), t = b(q.h, 0), u = b(r.w, 0), v = b(r.h, 0);
if (!(s > 0 && t > 0 && u > 0 && v > 0)) return null;
var w = Math.min(s / u, t / v);
return { k: w, ox: b(q.x, 0) + (s - u * w) / 2, oy: b(q.y, 0) + (t - v * w) / 2, vb: { x: b(r.x, 0), y: b(r.y, 0), w: u, h: v } };
},
vbDoBloco: function (q, r) {
var s = q && q.recorte;
if (s && isFinite(+s.x0) && isFinite(+s.y0) && isFinite(+s.x1) && isFinite(+s.y1) && +s.x1 > +s.x0 && +s.y1 > +s.y0) return { x: +s.x0, y: +s.y0, w: +s.x1 - +s.x0, h: +s.y1 - +s.y0 };
return r || null;
},
ligacaoViewport: function (q, r, s, t) {
if (!q || !s) return null;
var u = this.encaixe(q, r); if (!u) return null;
var v = u.k, w = s.base, x = s.ex, y = s.ey;
var z = [0, 1, 2].map(function (B) {
return [x[B] / v, y[B] / v, w[B] + x[B] * (u.vb.x - u.ox / v) + y[B] * (u.vb.y - u.oy / v)];
});
var A = { tipo: "plano", origem: "viewport", vista: s.tipo, M: z, n: s.n.slice(), rect: { x: b(q.x, 0), y: b(q.y, 0), w: b(q.w, 0), h: b(q.h, 0) },
mmPorM: v, cota: s.cota != null ? s.cota : null, vb: u.vb, enc: { k: v, ox: u.ox, oy: u.oy } };
t = t || {};
Object.keys(t).forEach(function (B) { A[B] = t[B]; });
return A;
},
ifcParaCena: function (q, r) {
if (c(q).length === 16 && q.every(function (s) { return isFinite(+s); })) {
return [q[0] * r[0] + q[4] * r[1] + q[8] * r[2] + q[12], q[1] * r[0] + q[5] * r[1] + q[9] * r[2] + q[13], q[2] * r[0] + q[6] * r[1] + q[10] * r[2] + q[14]];
}
return [r[0], r[2], -r[1]];
},
_dirIfcParaCena: function (q, r) {
var s = this.ifcParaCena(q, [0, 0, 0]), t = this.ifcParaCena(q, r);
return g(t, s);
},
normPv: function (q) {
if (!q || typeof q !== "object") return null;
var r = c(q.m);
if (r.length !== 3 || !r.every(function (y) { return c(y).length === 3 && y.every(function (z) { return isFinite(+z); }); })) return null;
var s = b(q.w, 0), t = b(q.h, 0), u = b(q.dpi, 0);
if (!(s > 0 && t > 0 && u > 0)) return null;
var v = c(q.papel_mm || q.papelMm);
var w = q.eixos || {}, x = c(w.d_olhar);
return {
m: r.map(function (y) { return y.map(Number); }), w: s, h: t, dpi: u,
papelMm: v.length === 2 && +v[0] > 0 && +v[1] > 0 ? [+v[0], +v[1]] : [s * 25.4 / u, t * 25.4 / u],
tipo: /^(planta|corte|fachada)$/.test(d(q.tipo)) ? d(q.tipo) : "planta",
olhar: x.length === 3 && x.every(function (y) { return isFinite(+y); }) ? x.map(Number) : null,
cotaCorte: b(q.cota_corte != null ? q.cota_corte : q.cotaCorte, null), cotaPiso: b(q.cota_piso != null ? q.cota_piso : q.cotaPiso, null),
titulo: d(q.titulo).slice(0, 120), pavimento: d(q.pavimento).slice(0, 80),
ambientes: c(q.ambientes).slice(0, 400).filter(function (y) { return y && c(y.xy).length >= 2 && isFinite(+y.xy[0]) && isFinite(+y.xy[1]); })
.map(function (y) { return { nome: d(y.nome).slice(0, 80), area: b(y.area, 0), xy: [+y.xy[0], +y.xy[1]] }; })
};
},
pranchasDoJson: function (q) {
q = q || {};
if (c(q.pranchas).length) return c(q.pranchas);
return c(q.desenhos).map(function (r) {
var s = r && r.folha_a1, t = s && c(s.pixel_para_modelo_4x3), u = (r && r.arquivos) || {};
if (!s || t.length < 3 || !u.folha_png) return null;
var v = r.eixos_da_vista || {};
return { id: d(r.id), folha: b(r.folha, 0), tipo: d(r.tipo), titulo: d(r.titulo), img: d(u.folha_png), w: b(s.png_largura_px, 0), h: b(s.png_altura_px, 0),
dpi: b(s.dpi, 0), papel_mm: c(s.papel_mm), m: t.slice(0, 3), eixos: { d_olhar: c(v.d_olhar) }, cota_corte: r.cota_corte_z_m, cota_piso: r.cota_piso_m, pavimento: d(r.pavimento),
ambientes: c(r.ambientes).map(function (w) { return { nome: w && w.nome, area: w && (w.area_m2 != null ? w.area_m2 : w.area), xy: w && (w.rotulo_xy_modelo || w.xy) }; }) };
}).filter(Boolean);
},
ligacaoMatriz: function (q, r, s) {
var t = this.normPv(q); if (!t) return null;
var u = this, v = t.dpi / 25.4;
var w = this.ifcParaCena(r, [t.m[0][2], t.m[1][2], t.m[2][2]]);
var x = this._dirIfcParaCena(r, [t.m[0][0] * v, t.m[1][0] * v, t.m[2][0] * v]);
var y = this._dirIfcParaCena(r, [t.m[0][1] * v, t.m[1][1] * v, t.m[2][1] * v]);
var z = [0, 1, 2].map(function (D) { return [x[D], y[D], w[D]]; });
var A = t.olhar ? l(this._dirIfcParaCena(r, t.olhar)) : l(j(x, y));
if (!t.olhar && t.tipo === "planta" && A[1] > 0) A = h(A, -1);
var B = t.cotaCorte != null ? this.ifcParaCena(r, [0, 0, t.cotaCorte])[1] : null;
var C = { tipo: "plano", origem: "matriz", vista: t.tipo, M: z, n: A, rect: { x: 0, y: 0, w: t.papelMm[0], h: t.papelMm[1] },
mmPorM: 1 / Math.max(1e-9, k(y)), cota: t.tipo === "planta" ? B : null, pv: t };
C.ambientes = t.ambientes.map(function (D) {
var E = t.cotaCorte != null ? t.cotaCorte : 0, F = u.ifcParaCena(r, [D.xy[0], D.xy[1], E]), G = u.paraPapel(C, F);
return { nome: D.nome, area: D.area, x: G.x, y: G.y, mundo: F };
});
s = s || {};
Object.keys(s).forEach(function (D) { C[D] = s[D]; });
return C;
},
ligacaoCamera: function (q, r, s) {
if (!q || !r || !n(r.pos) || !n(r.alvo)) return null;
var t = b(q.w, 0), u = b(q.h, 0); if (!(t > 0 && u > 0)) return null;
var v = g(r.alvo, r.pos); if (k(v) < 1e-6) return null;
var w = { tipo: "camera", origem: "vista", rect: { x: b(q.x, 0), y: b(q.y, 0), w: t, h: u },
cam: { pos: r.pos.slice(), alvo: r.alvo.slice(), up: n(r.up) ? r.up.slice() : [0, 1, 0], fov: o(b(r.fov, 50), 5, 150), orto: !!r.orto },
aspecto: t / u };
s = s || {};
Object.keys(s).forEach(function (x) { w[x] = s[x]; });
return w;
},
_baseCamera: function (q) {
var r = q.cam, s = l(g(r.alvo, r.pos)), t = l(j(s, r.up));
if (k(t) < 1e-9) t = l(j(s, Math.abs(s[1]) < 0.9 ? [0, 1, 0] : [0, 0, -1]));
var u = j(t, s), v = Math.tan(r.fov * Math.PI / 360);
return { f: s, r: t, u: u, t: v };
},
raioDoPapel: function (q, r, s) {
if (!q || q.tipo !== "camera") return null;
var t = q.rect, u = ((r - t.x) / t.w) * 2 - 1, v = -(((s - t.y) / t.h) * 2 - 1), w = this._baseCamera(q);
var x = l(f(f(w.f, h(w.r, u * w.t * q.aspecto)), h(w.u, v * w.t)));
return { origem: q.cam.pos.slice(), dir: x };
},
cameraParaPapel: function (q, r) {
var s = this._baseCamera(q), t = g(r, q.cam.pos), u = i(t, s.f);
if (!(u > 1e-6)) return { x: NaN, y: NaN, frente: false };
var v = i(t, s.r) / (u * s.t * q.aspecto), w = i(t, s.u) / (u * s.t), x = q.rect;
return { x: x.x + (v + 1) / 2 * x.w, y: x.y + (1 - w) / 2 * x.h, frente: true, dentro: Math.abs(v) <= 1 && Math.abs(w) <= 1 };
},
doPapel: function (q, r, s) {
if (!q || q.tipo !== "plano") return null;
var t = q.M;
return [t[0][0] * r + t[0][1] * s + t[0][2], t[1][0] * r + t[1][1] * s + t[1][2], t[2][0] * r + t[2][1] * s + t[2][2]];
},
paraPapel: function (q, r) {
if (!q) return { x: NaN, y: NaN };
if (q.tipo === "camera") return this.cameraParaPapel(q, r);
var s = q.M, t = [s[0][0], s[1][0], s[2][0]], u = [s[0][1], s[1][1], s[2][1]], v = [s[0][2], s[1][2], s[2][2]], w = g(r, v);
var x = i(t, t), y = i(t, u), z = i(u, u), A = x * z - y * y;
if (!(Math.abs(A) > 1e-18)) return { x: NaN, y: NaN };
var B = i(w, t), C = i(w, u), D = (z * B - y * C) / A, E = (x * C - y * B) / A;
var F = q.rect || { x: -Infinity, y: -Infinity, w: Infinity, h: Infinity };
return { x: D, y: E, prof: i(g(r, this.doPapel(q, D, E)), q.n || [0, 0, 0]), dentro: D >= F.x && E >= F.y && D <= F.x + F.w && E <= F.y + F.h };
},
ligacaoEm: function (q, r, s) {
var t = c(q).filter(function (u) { var v = u && u.rect; return v && r >= v.x && s >= v.y && r <= v.x + v.w && s <= v.y + v.h; });
t.sort(function (u, v) { var w = u.rect.w * u.rect.h - v.rect.w * v.rect.h; if (Math.abs(w) > 1e-6) return w; return (u.tipo === "plano" ? 0 : 1) - (v.tipo === "plano" ? 0 : 1); });
return t[0] || null;
},
camDaFolha: function (q, r, s, t, u) {
if (!q || q.tipo !== "plano") return null;
var v = this.doPapel(q, r.x, r.y), w = b(u, 45) * Math.PI / 180;
var x = 1 / (b(s, 1) * q.mmPorM);
var y = (b(t, 600) * x) / 2 / Math.tan(w / 2);
var z = q.n, A = g(v, h(z, y));
var B = l(h([q.M[0][1], q.M[1][1], q.M[2][1]], -1));
return { alvo: v, pos: A, cima: B, dist: y };
},
esferico: function (q, r) {
var s = g(r, q), t = k(s);
if (!(t > 1e-9)) return { alvo: q.slice(), r: 1e-3, phi: 0.0001, theta: 0 };
return { alvo: q.slice(), r: t, phi: Math.acos(o(s[1] / t, -1, 1)), theta: Math.atan2(s[0], s[2]) };
},
posDe: function (q) {
var r = Math.sin(q.phi);
return [q.alvo[0] + q.r * r * Math.sin(q.theta), q.alvo[1] + q.r * Math.cos(q.phi), q.alvo[2] + q.r * r * Math.cos(q.theta)];
},
esfericoDaFolha: function (q) {
var r = this.esferico(q.alvo, q.pos);
if (r.phi < 0.02 || r.phi > Math.PI - 0.02) {
var s = Math.atan2(-q.cima[0], -q.cima[2]);
r.theta = isFinite(s) ? s : 0;
r.phi = r.phi < 0.02 ? 0.0002 : Math.PI - 0.0002;
}
return r;
},
interp: function (q, r, s) {
var t = r.theta - q.theta; t = Math.atan2(Math.sin(t), Math.cos(t));
return { alvo: [q.alvo[0] + (r.alvo[0] - q.alvo[0]) * s, q.alvo[1] + (r.alvo[1] - q.alvo[1]) * s, q.alvo[2] + (r.alvo[2] - q.alvo[2]) * s],
r: Math.exp(Math.log(q.r) + (Math.log(r.r) - Math.log(q.r)) * s), phi: q.phi + (r.phi - q.phi) * s, theta: q.theta + t * s };
},
suave: function (q) { q = o(q, 0, 1); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; },
camFinal: function (q, r, s, t) {
var u = o(b(t, 40), 4, 2000), v = o(u * 0.32, 8, 60);
if (q.tipo === "camera") {
var w = this.esferico(q.cam.alvo, q.cam.pos);
return { alvo: r.slice(), r: o(w.r * 0.6, 3, 80), phi: o(w.phi, 0.35, 1.45), theta: w.theta };
}
if (q.vista === "planta" || q.vista === "forro") {
var x = [r[0], (q.cota != null ? q.cota : r[1]) - 0.6, r[2]];
return { alvo: x, r: v, phi: 54 * Math.PI / 180, theta: (s ? s.theta : 0) - 0.62 };
}
var y = q.n, z = f(r, h(y, 2.0));
return { alvo: z, r: v * 1.15, phi: 74 * Math.PI / 180, theta: (s ? s.theta : 0) + 0.6 };
},
planosCorte: function (q, r, s) {
if (!q) return [];
var t = q.n, u;
if (q.tipo === "plano") u = this.doPapel(q, q.rect.x + q.rect.w / 2, q.rect.y + q.rect.h / 2);
else return [];
var v = f(u, h(t, b(r, 0))), w = -i(t, v), x = [{ normal: t.slice(), constante: w }];
if (s != null && isFinite(s)) x.push({ normal: h(t, -1), constante: i(t, v) + Math.max(0.005, s) });
return x;
},
textoCorte: function (q, r) {
r = b(r, 0);
function s(t) { return (Math.round(t * 100) / 100).toFixed(2).replace(".", ","); }
if (!q) return "";
if ((q.vista === "planta" || q.vista === "forro") && q.cota != null) return "Corte na cota " + s(q.cota + (q.vista === "forro" ? r : -r)) + " m";
return Math.abs(r) < 0.005 ? "Corte no plano da prancha" : "Corte a " + s(r) + " m do plano da prancha";
},
extensao: function (q, r) {
if (!q || !r || !n(r.min) || !n(r.max) || q.tipo !== "plano") return { kmin: -10, kmax: 10 };
var s = this.doPapel(q, q.rect.x + q.rect.w / 2, q.rect.y + q.rect.h / 2), t = q.n, u = 0, v = 0;
for (var w = 0; w < 8; w++) {
var x = [w & 1 ? r.max[0] : r.min[0], w & 2 ? r.max[1] : r.min[1], w & 4 ? r.max[2] : r.min[2]];
var y = i(t, g(x, s)); if (y > v) v = y; if (y < u) u = y;
}
return { kmin: u - 0.5, kmax: v + 0.5 };
},
CLASSE_PT: {
IFCWALL: "Parede", IFCWALLSTANDARDCASE: "Parede", IFCDOOR: "Porta", IFCWINDOW: "Janela", IFCSLAB: "Laje / piso", IFCCOVERING: "Revestimento / forro",
IFCMEMBER: "Perfil", IFCPLATE: "Placa", IFCRAILING: "Guarda-corpo", IFCSTAIR: "Escada", IFCSTAIRFLIGHT: "Lance de escada", IFCRAMP: "Rampa", IFCRAMPFLIGHT: "Lance de rampa",
IFCFLOWTERMINAL: "Aparelho / ponto terminal", IFCBUILDINGELEMENTPROXY: "Elemento genérico", IFCBEAM: "Viga", IFCCOLUMN: "Pilar", IFCFOOTING: "Fundação",
IFCPILE: "Estaca", IFCROOF: "Cobertura", IFCFLOWSEGMENT: "Trecho de tubo ou eletroduto", IFCPIPESEGMENT: "Tubo", IFCDUCTSEGMENT: "Duto",
IFCCABLECARRIERSEGMENT: "Eletroduto / eletrocalha", IFCFLOWCONTROLLER: "Registro / controle", IFCFLOWFITTING: "Conexão", IFCPIPEFITTING: "Conexão",
IFCFURNISHINGELEMENT: "Mobiliário", IFCFURNITURE: "Mobiliário", IFCSPACE: "Ambiente", IFCCURTAINWALL: "Fachada-cortina", IFCREINFORCINGBAR: "Armadura"
},
tipoPt: function (q) {
var r = String(q || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
if (r && r.indexOf("IFC") !== 0) r = "IFC" + r;
return this.CLASSE_PT[r] || (r ? r.replace(/^IFC/, "").toLowerCase().replace(/^./, function (s) { return s.toUpperCase(); }) : "Elemento");
},
infoPeca: function (q) {
q = q || {};
var r = q.el || {}, s = q.plano4d || null, t = c(q.etapas), u = q.orc || null, v = c(q.vinculos);
var w = { uid: d(r.uid), nome: d(r.nome), tipo: d(r.tipo), tipoPt: this.tipoPt(r.tipo), guid: d(r.globalId || r.guid),
disciplina: d(r.disciplina), item: null, etapa: null, pendencias: [] };
var x = u ? c(u.itens) : [];
var y = d(r.codOrc || (s && s.codOrc)).trim();
if (y && x.length) {
var z = x.filter(function (F) { return d(F.codigo).trim() === y; });
if (z.length) w.item = { id: z[0].id, codigo: y, descricao: d(z[0].descricao), unidade: d(z[0].unidade), quantidade: b(z[0].quantidade, 0),
etapaNome: d(z[0].etapaNome), como: "carimbo da peça (código " + y + ")", outros: z.length - 1 };
}
if (!w.item && q.categoria && v.length) {
var A = v.filter(function (F) { return F && d(F.categoria) === d(q.categoria); })[0];
if (A) {
var B = x.filter(function (F) { return String(F.id) === String(A.itemId); })[0];
w.item = { id: A.itemId, codigo: B ? d(B.codigo) : "", descricao: B ? d(B.descricao) : d(A.itemDescricao), unidade: B ? d(B.unidade) : d(A.itemUnidade),
quantidade: B ? b(B.quantidade, 0) : null, etapaNome: B ? d(B.etapaNome) : "", como: "elo da categoria “" + d(q.categoria) + "”", sumiu: !B };
}
}
if (!w.item) {
w.pendencias.push(!u ? { id: "sem-orcamento", texto: "A obra deste modelo não está ligada a um orçamento.", acao: "orc-obra", rotulo: "Ligar a obra a um orçamento" }
: y ? { id: "codigo-fora", texto: "A peça traz o código " + y + ", que não está no orçamento da obra.", acao: "orc-modelo", rotulo: "Abrir o orçamento do modelo" }
: { id: "sem-item", texto: "Esta peça ainda não está ligada a um item do orçamento.", acao: "orc-modelo", rotulo: "Ligar no orçamento do modelo" });
} else if (w.item.sumiu) w.pendencias.push({ id: "item-sumiu", texto: "O elo aponta para um item que não existe mais no orçamento.", acao: "orc-modelo", rotulo: "Refazer o elo" });
if (s) {
var C = s.etapaId != null ? t.filter(function (F) { return String(F.id) === String(s.etapaId); })[0] : null;
if (C) w.etapa = { id: C.id, nome: d(C.nome) || d(C.codigo), inicio: b(C.inicio, null), fim: b(C.fim, null), exato: true, como: "carimbo da peça" };
else if (s.cat) {
var D = typeof q.nomeCat === "function" ? q.nomeCat(s.cat) : s.cat;
var E = t.length > 0;
w.etapa = { id: null, nome: D, inicio: b(s.semInicio, null), fim: b(s.semFim, null), exato: !!s.exato, como: s.exato ? "categoria do carimbo" : "pela categoria do tipo IFC (regra do 4D)", ilustrativa: !E };
if (!E) w.pendencias.push({ id: "sem-crono", texto: "Sem cronograma ligado à obra: as semanas são a sequência ilustrativa do 4D.", acao: "quatro-d", rotulo: "Abrir a Simulação 4D" });
}
}
if (!w.etapa) w.pendencias.push({ id: "sem-etapa", texto: "Esta peça não está em nenhuma etapa do cronograma.", acao: "quatro-d", rotulo: "Abrir a Simulação 4D" });
w.vol = q.vol ? this.volInfo(q.vol) : null;
return w;
},
volInfo: function (q) {
if (!q || typeof q !== "object") return null;
var r = b(d(q.comprimento).replace(",", "."), null);
var s = c(q.furos).map(function (v) {
v = v || {};
var w = b(v.s, 0), x = b(v.d, 0), y = v.prof == null ? null : b(v.prof, null);
return { s: w, sTxt: Math.round(w) + " mm", d: x, dTxt: "\u00F8" + (Math.round(x * 10) / 10 + "").replace(".", ",") + " mm", face: d(v.face), ligacao: d(v.ligacao), ferragem: d(v.ferragem),
passante: !!v.passante, prof: y, profTxt: v.passante ? "passante" : (y ? Math.round(y) + " mm" : "") };
});
var t = c(q.ligacoes).map(function (v) { v = v || {}; return { codigo: d(v.codigo), tipo: d(v.tipo) }; });
var u = q.ficha && d(q.ficha.url).trim() && m(d(q.ficha.url).trim()) ? { titulo: d(q.ficha.titulo) || "Ficha da peça", url: d(q.ficha.url).trim(), pagina: d(q.ficha.pagina) } : null;
if (u) u.rotulo = u.titulo + (u.pagina ? " (página " + u.pagina + ")" : "");
return { marca: d(q.marca), modulo: d(q.modulo), tipo: d(q.tipo), secao: d(q.secao), comprimento: r, comprimentoTxt: r == null ? "" : r.toFixed(3).replace(".", ",") + " m",
furos: s, nFuros: s.length, ligacoes: t, ficha: u,
titulo: [d(q.marca), d(q.tipo)].filter(function (v) { return v; }).join(" \u00B7 ") || "Pe\u00E7a" };
},
MAX_FOLHAS_LINK: 12,
MAX_BYTES_LINK: 2200000,
MAX_SVGZ_FOLHA: 900000,
folhaParaLink: function (q) {
if (!q || typeof q !== "object") return null;
var r = d(q.img);
if (!/^data:image\/(webp|jpeg|png);base64,/.test(r)) return null;
var s = b(q.wMm, 0), t = b(q.hMm, 0); if (!(s > 0 && t > 0)) return null;
var u = c(q.ligs).map(function (x) {
if (!x || !x.rect) return null;
var y = { x: b(x.rect.x, 0), y: b(x.rect.y, 0), w: b(x.rect.w, 0), h: b(x.rect.h, 0) };
if (!(y.w > 0 && y.h > 0)) return null;
if (x.tipo === "plano" && c(x.M).length === 3 && x.M.every(function (z) { return c(z).length === 3 && z.every(function (A) { return isFinite(+A); }); }) && n(x.n)) {
return { tipo: "plano", vista: /^(planta|forro|corte|fachada)$/.test(d(x.vista)) ? x.vista : "planta", rect: y, M: x.M.map(function (z) { return z.map(Number); }), n: x.n.map(Number),
mmPorM: b(x.mmPorM, 10), cota: x.cota == null ? null : b(x.cota, null), nome: d(x.nome).slice(0, 80), marcas: p.marcasParaLink(x.marcas) };
}
if (x.tipo === "camera" && x.cam && n(x.cam.pos) && n(x.cam.alvo)) {
return { tipo: "camera", rect: y, cam: { pos: x.cam.pos.map(Number), alvo: x.cam.alvo.map(Number), up: n(x.cam.up) ? x.cam.up.map(Number) : [0, 1, 0], fov: b(x.cam.fov, 50) },
aspecto: y.w / y.h, nome: d(x.nome).slice(0, 80) };
}
return null;
}).filter(Boolean);
if (!u.length) return null;
var v = { id: d(q.id).slice(0, 80), titulo: d(q.titulo).slice(0, 120), wMm: s, hMm: t, img: r, ligs: u, px: Math.max(0, Math.round(b(q.px, 0))) };
var w = d(q.svgz);
if (w && w.length <= this.MAX_SVGZ_FOLHA && /^[A-Za-z0-9+\/]+={0,2}$/.test(w)) v.svgz = w;
return v;
},
pranchasParaLink: function (q) {
var r = [], s = 0, t = 0, u = this;
c(q).forEach(function (v) {
var w = u.folhaParaLink(v); if (!w) { t++; return; }
if (r.length >= u.MAX_FOLHAS_LINK) { t++; return; }
var x = JSON.stringify(w).length;
if (s + x > u.MAX_BYTES_LINK) { t++; return; }
s += x; r.push(w);
});
return { folhas: r, bytes: s, cortadas: t };
},
ligacaoDoLink: function (q) {
if (!q) return null;
var r = this.marcasDoLink(q.marcas);
if (q.tipo === "plano") return { tipo: "plano", origem: "link", vista: q.vista, M: q.M, n: q.n, rect: q.rect, mmPorM: b(q.mmPorM, 10), cota: q.cota, nome: q.nome, marcas: r };
if (q.tipo === "camera") return this.ligacaoCamera(q.rect, q.cam, { nome: q.nome });
return null;
},
TIPOS_MARCA: { IFCDOOR: "porta", IFCDOORSTANDARDCASE: "porta", IFCWINDOW: "janela", IFCWINDOWSTANDARDCASE: "janela", IFCSPACE: "comodo",
IFCSTAIR: "escada", IFCSTAIRFLIGHT: "escada", IFCRAMP: "rampa", IFCRAMPFLIGHT: "rampa" },
ROTULO_MARCA: { porta: "P", janela: "J", escada: "E", rampa: "R" },
tipoMarca: function (q) {
var r = String(q || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
if (r && r.indexOf("IFC") !== 0) r = "IFC" + r;
return this.TIPOS_MARCA[r] || "";
},
areaDesenho: function (q) {
if (!q) return null;
if (q.enc && q.vb) {
var r = { x: q.enc.ox, y: q.enc.oy, w: q.vb.w * q.enc.k, h: q.vb.h * q.enc.k }, s = q.rect;
var t = Math.max(r.x, s.x), u = Math.max(r.y, s.y), v = Math.min(r.x + r.w, s.x + s.w), w = Math.min(r.y + r.h, s.y + s.h);
return v > t && w > u ? { x: t, y: u, w: v - t, h: w - u } : s;
}
return q.rect;
},
marcadores: function (q, r, s) {
s = s || {};
if (!q || q.tipo !== "plano") return [];
var t = this, u = this.areaDesenho(q), v = [], w = q.vista === "planta" || q.vista === "forro";
var x = b(s.profMax, 3), y = b(s.minMm, 4), z = b(s.max, 240);
c(r).forEach(function (E) {
if (!E || !n(E.min) || !n(E.max)) return;
var F = t.tipoMarca(E.tipo); if (!F) return;
if (q.vista === "fachada" && F === "comodo") return;
var G = [(E.min[0] + E.max[0]) / 2, (E.min[1] + E.max[1]) / 2, (E.min[2] + E.max[2]) / 2];
if (w && q.cota != null) {
var H = q.vista === "forro" ? q.cota - 0.1 : q.cota - 1.15, I = q.vista === "forro" ? q.cota + 1.5 : q.cota + 0.1;
if (E.max[1] < H || E.min[1] > I) return;
}
var J = t.paraPapel(q, G);
if (!isFinite(J.x) || !isFinite(J.y)) return;
if (!(J.x >= u.x && J.y >= u.y && J.x <= u.x + u.w && J.y <= u.y + u.h)) return;
var K = isFinite(J.prof) ? J.prof : 0;
if (!w) {
var L = Infinity, M = -Infinity;
for (var N = 0; N < 8; N++) {
var O = [N & 1 ? E.max[0] : E.min[0], N & 2 ? E.max[1] : E.min[1], N & 4 ? E.max[2] : E.min[2]], P = t.paraPapel(q, O).prof;
if (P < L) L = P; if (P > M) M = P;
}
if (M < -0.05) return;
if (q.vista !== "fachada" && L > x) return;
K = Math.max(0, L);
}
var Q = d(E.nome).trim();
v.push({ uid: d(E.uid), chave: d(E.chave), tipo: F, classe: d(E.tipo), nome: Q.slice(0, 120),
rotulo: F === "comodo" ? (Q || "Ambiente").slice(0, 28) : t.ROTULO_MARCA[F] || "•",
x: J.x, y: J.y, P: t.doPapel(q, J.x, J.y), prof: K });
});
if (q.vista === "fachada" && v.length) {
var A = Math.min.apply(null, v.map(function (E) { return E.prof; }));
v = v.filter(function (E) { return E.prof <= A + 1.2; });
}
var B = { comodo: 0, porta: 1, escada: 2, rampa: 2, janela: 3 };
v.sort(function (E, F) { return (B[E.tipo] - B[F.tipo]) || (E.prof - F.prof) || (E.uid < F.uid ? -1 : E.uid > F.uid ? 1 : 0); });
var C = {}, D = [];
v.forEach(function (E) {
if (D.length >= z) return;
var F = (E.tipo === "comodo" ? "c" : "p") + Math.round(E.x / y) + "_" + Math.round(E.y / y);
if (C[F]) return; C[F] = 1; D.push(E);
});
return D;
},
marcasParaLink: function (q) {
return c(q).slice(0, 240).map(function (r) {
if (!r || !isFinite(+r.x) || !isFinite(+r.y)) return null;
var s = /^(porta|janela|comodo|escada|rampa)$/.test(d(r.tipo)) ? r.tipo : "";
if (!s) return null;
return { x: +(+r.x).toFixed(2), y: +(+r.y).toFixed(2), tipo: s, rotulo: d(r.rotulo).slice(0, 28), nome: d(r.nome).slice(0, 80), chave: d(r.chave).slice(0, 160) };
}).filter(Boolean);
},
marcasDoLink: function (q) { return this.marcasParaLink(q); },
assinatura: function (q) {
var r = typeof q === "string" ? q : JSON.stringify(q == null ? "" : q), s = 0x811c9dc5;
for (var t = 0; t < r.length; t++) { s ^= r.charCodeAt(t); s = (s + (s << 1) + (s << 4) + (s << 7) + (s << 8) + (s << 24)) >>> 0; }
return ("0000000" + s.toString(16)).slice(-8) + "-" + r.length.toString(36);
},
larguraRaster: function (q, r, s) {
var t = b(q, 0), u = b(r, 0); if (!(t > 0 && u > 0)) return 1600;
var v = Math.sqrt(Math.max(1, b(s, 0)) / 0.12 * (t / u));
return Math.round(o(v, 1600, 4096));
},
CLASSES_SOLO: { IFCSITE: 1, IFCGEOGRAPHICELEMENT: 1, IFCGEOGRAPHICELEMENTTYPE: 1, IFCGEOSLICE: 1, IFCGEOMODEL: 1 },
CLASSES_GENERICAS: { IFCBUILDINGELEMENTPROXY: 1, IFCPROXY: 1, IFCGEOGRAPHICELEMENT: 1, IFCSITE: 1, IFCCIVILELEMENT: 1, IFCEARTHWORKSELEMENT: 1 },
TERMOS_ENTORNO: /(^|[^a-z0-9])(terreno|terrain|topograf[a-z]*|toposurface|toposolid|topo[ _-]?surface|solo|ground|grama|gramado|grass|lawn|relva|vegeta[a-z]*|arvore[s]?|tree[s]?|arbusto[s]?|shrub[s]?|bush(es)?|folhagem|leaves|palmeira[s]?|coqueiro[s]?|jardim|garden|paisag[a-z]*|landscape|entorno|contexto|site|terra)([^a-z0-9]|$)/,
TERMOS_ENTORNO_FRACOS: /(^|[^a-z0-9])(pedra[s]?|pedregulho[s]?|seixo[s]?|rocha[s]?|rock[s]?|stone[s]?|boulder[s]?)([^a-z0-9]|$)/,
MOTIVOS_TEXTO: { classe: "classe IFC (terreno/entorno)", nome: "o nome", camada: "a camada", material: "o material", "solo-geometrico": "ser um plano ou volume enorme (solo)",
"fora-do-aglomerado": "estar longe da edificação", "fora-da-caixa-de-corte": "ficar fora da caixa de corte", pedra: "ser pedra ou entorno pequeno" },
_semAcento: function (q) {
return String(q == null ? "" : q).toLowerCase()
.replace(/[àáâãäå]/g, "a").replace(/[èéêë]/g, "e").replace(/[ìíîï]/g, "i").replace(/[òóôõö]/g, "o").replace(/[ùúûü]/g, "u").replace(/ç/g, "c").replace(/ñ/g, "n");
},
_classeIfc: function (q) {
q = String(q || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
return q && q.indexOf("IFC") !== 0 ? "IFC" + q : q;
},
entornoPorTexto: function (q) {
var r = this, s = this._classeIfc(q.tipo);
if (this.CLASSES_SOLO[s]) return { motivo: "classe", fraco: false };
if (!this.CLASSES_GENERICAS[s]) return null;
var t = [["nome", [q.nomeIfc, q.nome, q.tag, q.familia]], ["camada", [q.camada]],
["material", c(q.materiais).map(function (y) { return y && typeof y === "object" ? (y.n || y.nome || "") : y; })]];
var u = null;
for (var v = 0; v < t.length; v++) for (var w = 0; w < t[v][1].length; w++) {
var x = r._semAcento(t[v][1][w]); if (!x) continue;
if (r.TERMOS_ENTORNO.test(x)) return { motivo: t[v][0], fraco: false };
if (!u && r.TERMOS_ENTORNO_FRACOS.test(x)) u = { motivo: t[v][0], fraco: true };
}
return u;
},
_limitesOk: function (q) { return !!q && n(q.min) && n(q.max) && q.max[0] >= q.min[0] && q.max[1] >= q.min[1] && q.max[2] >= q.min[2]; },
_uniao: function (q) {
var r = [Infinity, Infinity, Infinity], s = [-Infinity, -Infinity, -Infinity];
q.forEach(function (t) { for (var u = 0; u < 3; u++) { if (t.min[u] < r[u]) r[u] = t.min[u]; if (t.max[u] > s[u]) s[u] = t.max[u]; } });
return q.length ? { min: r, max: s } : null;
},
_percentil: function (q, r) {
if (!q.length) return 0;
var s = q.slice().sort(function (w, x) { return w - x; }), t = (s.length - 1) * r, u = Math.floor(t), v = Math.ceil(t);
return s[u] + (s[v] - s[u]) * (t - u);
},
regiaoDaMassa: function (q) {
var r = [], s = [], t = [];
q.forEach(function (z) { r.push((z.min[0] + z.max[0]) / 2); s.push((z.min[2] + z.max[2]) / 2); t.push(Math.max(z.max[0] - z.min[0], z.max[2] - z.min[2])); });
var u = Math.max(0.5, this._percentil(t, 0.5));
var v = this._percentil(r, 0.05), w = this._percentil(r, 0.95), x = this._percentil(s, 0.05), y = this._percentil(s, 0.95);
return { x0: v - u, x1: w + u, z0: x - u, z1: y + u, area: (w - v + 2 * u) * (y - x + 2 * u), lado: Math.max(w - v, y - x) + 2 * u };
},
aglomerados: function (q, r) {
var s = q.length, t = [], u = Math.max(1, r), v = {};
for (var w = 0; w < s; w++) t.push(w);
function x(C) { while (t[C] !== C) { t[C] = t[t[C]]; C = t[C]; } return C; }
function y(C, D) { C = x(C); D = x(D); if (C !== D) t[C] = D; }
q.forEach(function (C, D) {
var E = r / 2, F = Math.floor((C.min[0] - E) / u), G = Math.floor((C.max[0] + E) / u), H = Math.floor((C.min[2] - E) / u), I = Math.floor((C.max[2] + E) / u);
var J = Math.max(1, Math.ceil((G - F + 1) / 60)), K = Math.max(1, Math.ceil((I - H + 1) / 60));
for (var L = F; L <= G; L += J) for (var M = H; M <= I; M += K) {
var N = L + "," + M;
if (v[N] == null) v[N] = D; else y(D, v[N]);
}
var O = G + "," + I; if (v[O] == null) v[O] = D; else y(D, v[O]);
});
var z = {};
for (var A = 0; A < s; A++) { var B = x(A); (z[B] = z[B] || []).push(A); }
return Object.keys(z).map(function (C) { return z[C]; }).sort(function (C, D) { return D.length - C.length; });
},
caixaEdificacao: function (q, r) {
r = r || {};
var s = this, t = c(q).filter(function (W) { return s._limitesOk(W) && d(W.uid); });
var u = { caixa: null, exclusoes: {}, nExcluidos: 0, nTotal: t.length, criterio: "vazio", motivos: {}, texto: "" };
if (!t.length) { u.texto = "Sem peças para medir."; return u; }
function v(W) { return (W.max[0] - W.min[0]) * (W.max[2] - W.min[2]); }
function w(W) { return !!s.CLASSES_GENERICAS[s._classeIfc(W.tipo)]; }
function x(W, X) { if (u.exclusoes[W.uid]) return;
if (W.protegido && X !== "fora-da-caixa-de-corte") return; u.exclusoes[W.uid] = X; u.nExcluidos++; u.motivos[X] = (u.motivos[X] || 0) + 1; }
function y() { return t.filter(function (W) { return !u.exclusoes[W.uid]; }); }
function z(W, X) {
u.caixa = X; u.criterio = W;
var Y = Object.keys(u.motivos).map(function (Z) { return u.motivos[Z] + " por " + (s.MOTIVOS_TEXTO[Z] || Z); });
u.texto = W === "sem-entorno" ? "Edificação = o modelo inteiro (nenhum terreno ou entorno achado)."
: W === "caixa-de-corte" ? "Edificação = a caixa de corte da vista 3D (" + u.nExcluidos + " peça(s) de fora)."
: "Edificação medida sem " + u.nExcluidos + " peça(s) de entorno: " + Y.join("; ") + ".";
return u;
}
var A = r.caixaCorte, B = false;
if (A && A.on && n(A.min) && n(A.max)) {
var C = t.filter(function (W) { for (var X = 0; X < 3; X++) if (W.max[X] < A.min[X] || W.min[X] > A.max[X]) return false; return true; });
if (C.length) {
B = true;
t.forEach(function (W) { if (C.indexOf(W) < 0) x(W, "fora-da-caixa-de-corte"); });
}
}
var D = [];
t.forEach(function (W) {
var X = s.entornoPorTexto(W); if (!X) return;
if (X.fraco) D.push({ e: W, motivo: X.motivo }); else x(W, X.motivo);
});
var E = y();
if (E.length >= 5) {
var F = this.regiaoDaMassa(E);
E.filter(w).sort(function (W, X) { return v(X) - v(W); }).forEach(function (W) {
var X = v(W), Y = W.max[0] - W.min[0], Z = W.max[2] - W.min[2], _ = W.max[1] - W.min[1];
var $ = _ <= Math.max(0.6, 0.06 * Math.max(Y, Z));
if (X >= 300 && (($ && X >= 6 * F.area) || X >= 10 * F.area)) x(W, "solo-geometrico");
});
}
E = y();
if (!B && E.length >= 8) {
var G = this.regiaoDaMassa(E), H = Math.max(2, Math.min(15, 0.15 * G.lado)), I = this.aglomerados(E, H);
if (I.length > 1) {
var J = Math.max(1, Math.ceil(0.10 * E.length)), K = [], L = 0;
I.forEach(function (W, X) { if (X > 0 && W.length < J && W.every(function (Y) { return w(E[Y]); })) { K.push(W); L += W.length; } });
if (K.length && L <= 0.15 * E.length) {
var M = []; I.forEach(function (W) { if (K.indexOf(W) < 0) W.forEach(function (X) { M.push(E[X]); }); });
var N = this._uniao(E), O = this._uniao(M);
if (v(N) >= 1.3 * v(O)) K.forEach(function (W) { W.forEach(function (X) { x(E[X], "fora-do-aglomerado"); }); });
}
}
}
E = y();
if (D.length && E.length) {
var P = this._uniao(E), Q = Math.max(P.max[0] - P.min[0], P.max[2] - P.min[2]);
D.forEach(function (W) {
var X = W.e; if (u.exclusoes[X.uid]) return;
if (Math.max(X.max[0] - X.min[0], X.max[2] - X.min[2]) <= 0.3 * Q) x(X, "pedra");
});
}
var R = y();
if (!R.length) { u.exclusoes = {}; u.nExcluidos = 0; u.motivos = {}; return z("sem-entorno", this._uniao(t)); }
if (B) {
var S = this._uniao(R), T = [], U = [];
for (var V = 0; V < 3; V++) { T.push(Math.max(A.min[V], S.min[V])); U.push(Math.min(A.max[V], S.max[V])); }
return z("caixa-de-corte", { min: T, max: U });
}
return z(u.nExcluidos ? "entorno-excluido" : "sem-entorno", this._uniao(R));
},
pavimentosPorCota: function (q, r, s) {
var t = this, u = s || {};
if (!r || !n(r.min) || !n(r.max)) return [];
var v = [];
c(q).forEach(function (C) {
if (!t._limitesOk(C) || u[C.uid]) return;
var D = C.max[1] - C.min[1], E = Math.max(C.max[0] - C.min[0], C.max[2] - C.min[2]);
if (D >= 1.8 && D <= 6 && E <= 12) v.push(C.min[1]);
});
var w = [{ nome: "Térreo", y: r.min[1] }];
if (v.length < 6) return w;
v.sort(function (C, D) { return C - D; });
var x = [[v[0]]];
for (var y = 1; y < v.length; y++) {
var z = x[x.length - 1];
if (v[y] - z[z.length - 1] <= 0.6) z.push(v[y]); else x.push([v[y]]);
}
var A = x.filter(function (C) { return C.length >= 6 && C.length >= 0.12 * v.length; })
.map(function (C) { return { y: C[Math.floor(C.length / 2)], n: C.length }; });
var B = [];
A.forEach(function (C) {
var D = B[B.length - 1];
if (D && C.y - D.y < 2.2) { if (C.n > D.n) B[B.length - 1] = C; return; }
B.push(C);
});
if (!B.length) return w;
return B.map(function (C, D) { return { nome: D ? "Pavimento " + (D + 1) : "Térreo", y: C.y }; });
}
};
a.PranchaViva = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
