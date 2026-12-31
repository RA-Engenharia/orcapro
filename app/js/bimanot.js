/*RA:b82fd2b4f0dd4af7bf7a8f5132720313:38e0d0b2dca4526411718379f9c873f6*/
(function (a) {
"use strict";
function b(l, m) {
if (a[l]) return a[l];
if (typeof require === "function") { try { return require(m); } catch (n) {} }
return null;
}
function c(l) { return Array.isArray(l) ? l : []; }
function d(l) { return l == null ? "" : String(l); }
function e(l) { return typeof l === "number" && isFinite(l); }
function f(l, m) { if (l == null || l === "") return m; var n = Number(l); return isFinite(n) ? n : m; }
function g(l) { return Math.round(l * 10000) / 10000; }
function h(l) { return String(l == null ? "" : l).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
function i(l) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(l); } catch (m) {} }
function j(l, m) { try { if (a.UI && a.UI.toast) a.UI.toast(l, m || "info"); } catch (n) {} }
var k = {
_partes: [],
parte: function (l) {
if (!l || !l.nome) return false;
this._partes = this._partes.filter(function (m) { return m.nome !== l.nome; }).concat([l]);
return true;
},
ativo: function () { return this._partes.some(function (l) { try { return !!(l.ativo && l.ativo()); } catch (m) { return false; } }); },
registrar: function (l, m) {
var n = false;
this._partes.forEach(function (o) { try { if (o.fita && o.fita(l, m)) n = true; } catch (p) {} });
return n;
},
anotarPlanta: function (l, m, n) {
var o = null;
this._partes.forEach(function (p) {
var q = null; try { q = p.planta ? p.planta(l, m, n) : null; } catch (r) { q = null; }
if (q) { o = o || {}; o[p.nome] = q; }
});
return o;
},
svgPlanta: function (l, m, n) {
var o = "";
this._partes.forEach(function (p) { if (l && l[p.nome] && p.svg) { try { o += p.svg(l[p.nome], m, n) || ""; } catch (q) {} } });
return o;
},
clique2d: function (l, m, n) {
for (var o = 0; o < this._partes.length; o++) { var p = this._partes[o]; try { if (p.clique2d && p.clique2d(l, m, n)) return true; } catch (q) {} }
return false;
}
};
(function l(m) {
function n() { return b("BimParam", "./bimparam.js"); }
var o = /^d2p-[\w\-]{1,80}$/, p = /^[A-Za-z0-9_:]{1,60}$/, q = 3000;
var r = {
porta: { rotulo: "Portas", param: "ALL_MODEL_MARK", forma: "oval" },
janela: { rotulo: "Janelas", param: "ALL_MODEL_MARK", forma: "hexagono" },
parede: { rotulo: "Paredes", param: "ALL_MODEL_TYPE_MARK", forma: "losango" },
ambiente: { rotulo: "Ambientes", param: "ROOM_NUMBER", ambiente: true },
pilar: { rotulo: "Pilares estruturais", param: "ALL_MODEL_MARK", forma: "texto" },
viga: { rotulo: "Quadro estrutural", param: "ALL_MODEL_MARK", forma: "texto" },
tubo: { rotulo: "Tubos", param: "tubo:dn", forma: "texto", inst: true },
prumada: { rotulo: "Prumadas", param: "prumada:nome", forma: "texto", inst: true }
};
var s = ["porta", "janela", "parede", "ambiente", "pilar", "viga"];
var t = ["ALL_MODEL_MARK", "ALL_MODEL_TYPE_MARK", "ELEM_TYPE_PARAM", "ALL_MODEL_INSTANCE_COMMENTS", "ALL_MODEL_DESCRIPTION"];
function u(Y, Z) {
var _ = n(), $ = _ && _.REGISTRO[Y] ? _.definicao(Y, Z) : null;
return $ ? $.nome : Z;
}
function v(Y) {
var Z = n();
return t.filter(function (_) { return !Z || !Z.REGISTRO[Y] || !!Z.definicao(Y, _); }).map(function (_) { return { id: _, rotulo: u(Y, _) }; });
}
function w(Y) {
if (!Y || typeof Y !== "object" || Array.isArray(Y)) return false;
var Z = Object.keys(Y);
if (!Z.length) return false;
return Z.every(function (_) {
if (_ === "dx" || _ === "dy") return e(Y[_]) && Math.abs(Y[_]) < 1000;
if (_ === "ch") return Y[_] === 0 || Y[_] === 1 || Y[_] === true || Y[_] === false;
return false;
});
}
function x(Y) {
if (!Y || (Y.op !== "identificar" && Y.op !== "desidentificar" && Y.op !== "identificarAjustar")) return undefined;
if (typeof Y.vista !== "string" || !o.test(Y.vista)) return false;
if (!Y.alvos || typeof Y.alvos !== "object" || Array.isArray(Y.alvos)) return false;
var Z = Object.keys(Y.alvos);
if (!Z.length || Z.length > q) return false;
if (Y.cadeias != null) {
if (Y.op !== "identificar" || typeof Y.cadeias !== "object" || Array.isArray(Y.cadeias)) return false;
if (!Object.keys(Y.cadeias).every(function (_) { var $ = Y.cadeias[_]; return Y.alvos[_] !== undefined && Array.isArray($) && $.length <= 500 && $.every(function (aa) { return typeof aa === "string" && aa.length > 0 && aa.length <= 80; }); })) return false;
}
return Z.every(function (_) {
if (!_ || _.length > 80) return false;
var $ = Y.alvos[_];
if (Y.op === "identificarAjustar") return w($);
return Y.op === "identificar" ? (typeof $ === "string" && p.test($)) : ($ === 1 || $ === true);
});
}
function y(Y, Z) {
if (!Y || (Y.op !== "identificar" && Y.op !== "desidentificar" && Y.op !== "identificarAjustar")) return false;
if (x(Y) !== true) return false;
if (!Z.ext.idents) { Z.ext.idents = {}; Z.ext.ordemIdents = []; }
var _ = Z.ext.idents, $ = Z.ext.ordemIdents, aa = 0;
Object.keys(Y.alvos).forEach(function (ba) {
var ca = Y.vista + "|" + ba;
if (Y.op === "identificarAjustar") {
if (!_[ca]) return;
var da = Y.alvos[ba];
if (da.dx != null) _[ca].dx = g(da.dx);
if (da.dy != null) _[ca].dy = g(da.dy);
if (da.ch != null) _[ca].ch = (da.ch === 1 || da.ch === true) ? 1 : 0;
aa++; return;
}
if (Y.op === "desidentificar") { if (_[ca]) { delete _[ca]; $.splice($.indexOf(ca), 1); aa++; } return; }
var ea = _[ca];
_[ca] = { id: ca, vista: Y.vista, alvo: String(ba), param: Y.alvos[ba] };
if (Y.cadeias && Y.cadeias[ba]) _[ca].cadeia = Y.cadeias[ba].slice(); else if (ea && ea.cadeia) _[ca].cadeia = ea.cadeia;
if (ea) { if (ea.dx != null) _[ca].dx = ea.dx; if (ea.dy != null) _[ca].dy = ea.dy; if (ea.ch != null) _[ca].ch = ea.ch; }
if ($.indexOf(ca) < 0) $.push(ca);
aa++;
});
return aa > 0;
}
function z(Y, Z) {
if (!Y.ext.idents) return;
var _ = {};
c(Z.caixas).forEach(function ($) { if ($) _[String($.id)] = 1; });
c(Z.familias).forEach(function ($) { if ($) _[String($.id)] = 1; });
c(Z.instalacoes && Z.instalacoes.trechos).forEach(function ($) { if ($) _[String($.id)] = 1; });
Z.identificadores = Y.ext.ordemIdents.map(function ($) { return Y.ext.idents[$]; }).filter(function ($) { return $ && (_[$.alvo] || ($.cadeia && $.cadeia.some(function (aa) { return _[aa]; }))); });
}
function A(Y) {
if (!Y || typeof Y.estender !== "function") return false;
Y.estender({ nome: "anot-p5", aplicar: y, fim: z, valida: x });
return true;
}
function B(Y) { return { ux: Math.cos(Y || 0), uz: -Math.sin(Y || 0) }; }
function C(Y) { var Z = {}; c(Y && Y.caixas).forEach(function (_) { if (_) Z[String(_.id)] = _; }); return Z; }
function D(Y, Z) {
var _ = null;
try { if (Z && typeof Z.categoriaFam === "function") _ = Z.categoriaFam(Y.famId); } catch ($) { _ = null; }
return _ === "porta" || _ === "janela" ? _ : null;
}
function E(Y, Z, _) { return Y <= _ + 1e-6 && Z >= _ - 1e-6; }
function F(Y, Z, _) {
var $ = [], aa = C(Y);
var ba = f(Z && Z.nivel && Z.nivel.y, 0), ca = ba + f(Z && Z.altura, 1.2);
var da = {};
c(Y && Y.caixas).forEach(function (ea) {
if (!ea) return;
var fa = B(ea.rotY);
if (ea.tipo === "parede") {
var ga = f(ea.cy, 0) - f(ea.altura, 0) / 2;
if (!E(ga, ga + f(ea.altura, 0), ca)) return;
da[String(ea.id)] = 1;
$.push({ id: String(ea.id), cat: "parede", x: f(ea.cx, 0), y: f(ea.cz, 0), ux: fa.ux, uy: fa.uz, meia: f(ea.espessura, 0.15) / 2, L: f(ea.comprimento, 0) });
} else if (ea.tipo === "pilar") {
var ha = ea.basePilar != null ? f(ea.basePilar, 0) : f(ea.cy, 0) - f(ea.altura, 0) / 2, ia = f(ea.comprimentoPilar, f(ea.altura, 0));
if (!E(ha, ha + ia, ca)) return;
$.push({ id: String(ea.id), cat: "pilar", x: f(ea.cx, 0), y: f(ea.cz, 0), ux: fa.ux, uy: fa.uz, r: Math.max(f(ea.comprimento, 0.2), f(ea.espessura, 0.2)) / 2 });
} else if (ea.tipo === "viga") {
var ja = ea.topoViga != null ? f(ea.topoViga, 0) : f(ea.cy, 0) + f(ea.altura, 0) / 2;
if (!(ja > ba + 0.05 && ja <= ca + 3.5)) return;
$.push({ id: String(ea.id), cat: "viga", x: f(ea.cx, 0), y: f(ea.cz, 0), ux: fa.ux, uy: fa.uz, meia: f(ea.espessura, 0.15) / 2, L: f(ea.comprimento, 0) });
}
});
c(Y && Y.familias).forEach(function (ea) {
if (!ea || !ea.host || !da[String(ea.host.id)]) return;
var fa = D(ea, _); if (!fa) return;
var ga = aa[String(ea.host.id)], ha = B(ga ? ga.rotY : ea.rotY);
var ia = null; try { ia = _ && typeof _.avaliarFam === "function" ? _.avaliarFam(ea.famId, ea.tipoId, ea.inst) : null; } catch (ka) { ia = null; }
var ja = ia && ia.abertura && e(Number(ia.abertura.largura)) ? Number(ia.abertura.largura) : 0.8;
$.push({ id: String(ea.id), cat: fa, x: f(ea.x, 0), y: f(ea.z, 0), ux: ha.ux, uy: ha.uz, meia: ga ? f(ga.espessura, 0.15) / 2 : 0.075, host: String(ea.host.id), larg: ja });
});
return $;
}
function G() { return b("HidEtiquetas", "./hidetiquetas.js"); }
function H(Y, Z, _) {
var $ = G(); if (!$ || !Y || !Y.instalacoes || !c(Y.instalacoes.trechos).length) return [];
var aa = f(Z && Z.nivel && Z.nivel.y, 0), ba = aa + f(Z && Z.altura, 1.2), ca = ba + 3;
try { var da = a.Bim2D; if (da && da.instTopo && Z && Z.nivel) ca = da.instTopo(Z); } catch (fa) { ca = ba + 3; }
var ea = $.alvosDaVista(Y, { yFundo: aa - Math.max(f(Z && Z.abaixo, 0.8), 0.8), yCorte: ba, yTopo: ca }, { compMin: _ ? 0 : undefined });
return ea.tubos.concat(ea.prumadas);
}
function I(Y, Z, _, $) {
var aa = G(), ba = aa && aa.ehParamInst($) ? aa.textoItem(Y, _, $) : null;
return ba != null ? ba : K(Z, _, $);
}
function J(Y, Z, _) {
if (Y.cat === "tubo" || Y.cat === "prumada") { var $ = G(); if ($) return $.posicao(Y, Z, _); }
var aa = -Y.uy, ba = Y.ux;
if (Y.cat === "pilar") return { x: Y.x + Y.r + 1.5 * Z, y: Y.y - Y.r - 1.5 * Z, ancora: "start" };
var ca = Y.cat === "parede" ? Y.meia + 6 * Z : (Y.cat === "viga" ? Y.meia + 3.5 * Z : Y.meia + 4.5 * Z);
var da = Y.cat === "parede" && Y.L > 0 ? -Y.L / 4 : 0;
return { x: Y.x + aa * ca + Y.ux * da, y: Y.y + ba * ca + Y.uy * da, ancora: "middle" };
}
function K(Y, Z, _) {
var $ = Y && Y.porId && Y.porId[Z];
if (!$) return "?";
var aa = $.porId && $.porId[_];
var ba = aa ? d(aa.texto).trim() : "";
return ba || "?";
}
function L(Y, Z, _, $) { return !!(Y && Y[Z] && _ === "ALL_MODEL_MARK") && !($ && (f($.dx, 0) || f($.dy, 0) || $.ch)); }
function M(Y, Z, _, $, aa, ba, ca) {
var da = f($ && $.escala, 50) / 1000, ea = _ && _.id;
var fa = {}; F(Y, _, aa).forEach(function (ia) { fa[ia.id] = ia; });
if (c(Y && Y.identificadores).some(function (ia) { return ia && /^(tubo|prumada):/.test(d(ia.param)); })) H(Y, _, true).forEach(function (ia) { fa[ia.id] = ia; });
var ga = [];
var ha = (function () { try { var ia = a.BimModeloVista; return ia && ia.raizAnotacao ? ia.raizAnotacao(ea) : ea; } catch (ja) { return ea; } })();
c(Y && Y.identificadores).forEach(function (ia) {
if (ia.vista !== ea && ia.vista !== ha) return;
var ja = fa[ia.alvo];
if (!ja && ia.cadeia) { var ka = G(), la = ka && ka.prumadaDaCadeia ? ka.prumadaDaCadeia(fa, ia) : null; if (la) ja = la; }
if (!ja) return;
var ma = /^(tubo|prumada):/.test(d(ia.param));
if (ma !== (ja.cat === "tubo" || ja.cat === "prumada")) return;
if (L(ca, ja.id, ia.param, ia)) return;
var na = I(Y, Z, ja.id, ia.param), oa = J(ja, da, na), pa = f(ia.dx, 0), qa = f(ia.dy, 0);
var ra = { id: ia.id, alvo: ia.alvo, cat: ja.cat, param: ia.param, x: g(oa.x + pa), y: g(oa.y + qa), ancora: oa.ancora, texto: na, forma: (r[ja.cat] || {}).forma || "texto" };
if (ia.ch) { ra.ch = 1; ra.px = g(ja.x); ra.py = g(ja.y); }
if (ba && ba[ia.id]) ra.sel = 1;
ga.push(ra);
});
return ga.length ? { itens: ga } : null;
}
function N(Y, Z, _, $) {
var aa = {}, ba = {};
Object.keys($ || {}).forEach(function (ca) { aa[ca] = 1; });
c(Y && Y.identificadores).forEach(function (ca) { if (ca.vista === (Z && Z.id)) aa[ca.alvo] = 1; });
s.forEach(function (ca) { if (!r[ca].ambiente) ba[ca] = []; });
F(Y, Z, _).forEach(function (ca) { if (!aa[ca.id] && ba[ca.cat]) ba[ca.cat].push(ca.id); });
return ba;
}
function O(Y, Z, _, $, aa) {
if (!Z || !o.test(String(Z.id))) return { ok: false, motivo: "Abra uma planta: o identificador é da vista." };
var ba = N(Y, Z, $, aa), ca = {}, da = 0, ea = {};
Object.keys(_ || {}).forEach(function (fa) {
if (!ba[fa]) return;
var ga = p.test(d(_[fa])) ? _[fa] : r[fa].param;
ea[fa] = ba[fa].length;
ba[fa].forEach(function (ha) { ca[ha] = ga; da++; });
});
if (!da) return { ok: false, motivo: "Nada a identificar: as peças dessas categorias já têm identificador nesta planta (ou não aparecem nela).", n: 0, porCat: ea };
return { ok: true, op: { op: "identificar", vista: String(Z.id), alvos: ca }, n: da, porCat: ea };
}
function P(Y, Z, _, $, aa) {
if (!Y || !o.test(String(Y.id)) || !r[_] || r[_].ambiente) return { ok: false, motivo: "Peça sem identificador nesta vista." };
var ba = {}; ba[String(Z)] = p.test(d($)) ? $ : r[_].param;
var ca = { op: "identificar", vista: String(Y.id), alvos: ba };
if (_ === "prumada" && Array.isArray(aa) && aa.length) { ca.cadeias = {}; ca.cadeias[String(Z)] = aa.map(String); }
return { ok: true, op: ca };
}
function Q(Y, Z) {
if (!Y || !o.test(String(Y.id))) return { ok: false, motivo: "Abra uma planta." };
var _ = {}, $ = 0;
Object.keys(Z || {}).forEach(function (aa) { if (w(Z[aa])) { _[aa] = Z[aa]; $++; } });
if (!$) return { ok: false, motivo: "Nada a ajustar." };
return { ok: true, op: { op: "identificarAjustar", vista: String(Y.id), alvos: _ }, n: $ };
}
function R(Y, Z) {
var _ = {}, $ = 0;
(Z || []).forEach(function (aa) { _[String(aa)] = 1; $++; });
if (!$ || !o.test(String(Y))) return { ok: false, motivo: "Nenhuma etiqueta." };
return { ok: true, op: { op: "desidentificar", vista: String(Y), alvos: _ }, n: $ };
}
function S(Y, Z, _, $) {
var aa = Z && Z.id, ba = {}, ca = 0, da = {};
F(Y, Z, $).forEach(function (ea) { da[ea.id] = ea.cat; });
c(Y && Y.identificadores).forEach(function (ea) {
if (ea.vista !== aa) return;
if (_ && !_[da[ea.alvo]]) return;
ba[ea.alvo] = 1; ca++;
});
if (!ca) return { ok: false, motivo: "Esta planta não tem identificador dessas categorias." };
return { ok: true, op: { op: "desidentificar", vista: String(aa), alvos: ba }, n: ca };
}
function T(Y, Z, _, $) {
var aa = null, ba = Infinity;
c(Y).forEach(function (ca) {
var da;
if ((ca.cat === "parede" || ca.cat === "viga" || ca.cat === "tubo") && ca.L > 0) {
var ea = (Z - ca.x) * ca.ux + (_ - ca.y) * ca.uy; ea = Math.max(-ca.L / 2, Math.min(ca.L / 2, ea));
var fa = ca.x + ca.ux * ea, ga = ca.y + ca.uy * ea;
da = Math.sqrt(Math.pow(Z - fa, 2) + Math.pow(_ - ga, 2)) - ca.meia;
} else if (ca.cat === "pilar" || ca.cat === "prumada") da = Math.sqrt(Math.pow(Z - ca.x, 2) + Math.pow(_ - ca.y, 2)) - ca.r;
else {
var ha = (Z - ca.x) * ca.ux + (_ - ca.y) * ca.uy, ia = Math.abs((Z - ca.x) * (-ca.uy) + (_ - ca.y) * ca.ux);
da = Math.max(Math.abs(ha) - f(ca.larg, 0.8) / 2, 0) + Math.max(ia - f(ca.meia, 0.075), 0);
}
if (ca.cat === "porta" || ca.cat === "janela") da -= 0.1;
if (ca.cat === "tubo" || ca.cat === "prumada") da -= 0.05;
if (da < ba) { ba = da; aa = ca; }
});
return aa && ba <= $ ? aa : null;
}
function U(Y, Z, _, $, aa, ba) {
var ca = _ / 100;
return '<text x="0" y="0" font-size="100" text-anchor="' + (ba || "middle") + '" dominant-baseline="central" transform="translate(' + g(Y) + " " + g(Z) + ") scale(" + (Math.round(ca * 1e7) / 1e7) + ')" class="' + aa + '">' + $ + "</text>";
}
function V(Y, Z, _) {
if (!Y || !c(Y.itens).length) return "";
var $ = f(Z && Z.escala, 50) / 1000, aa = 2.5 * $, ba = (_ && _.cota) || 0.8, ca = "";
Y.itens.forEach(function (da) {
var ea = d(da.texto), fa = Math.max(ea.length * aa * 0.62, aa * 1.2), ga = da.x, ha = da.y, ia = "";
var ja = da.ancora === "start" ? ga + fa / 2 : ga;
if (da.forma === "oval") ia = '<rect x="' + g(ja - fa / 2 - 1.2 * $) + '" y="' + g(ha - aa / 2 - 1 * $) + '" width="' + g(fa + 2.4 * $) + '" height="' + g(aa + 2 * $) + '" rx="' + g((aa + 2 * $) / 2) + '"';
else if (da.forma === "hexagono") {
var ka = fa / 2 + 1.2 * $, la = aa / 2 + 1 * $, ma = 1.2 * $;
ia = '<path d="M' + g(ja - ka - ma) + " " + g(ha) + "L" + g(ja - ka) + " " + g(ha - la) + "L" + g(ja + ka) + " " + g(ha - la) + "L" + g(ja + ka + ma) + " " + g(ha) + "L" + g(ja + ka) + " " + g(ha + la) + "L" + g(ja - ka) + " " + g(ha + la) + 'Z"';
} else if (da.forma === "losango") {
var na = fa / 2 + 2.2 * $, oa = aa / 2 + 1.6 * $;
ia = '<path d="M' + g(ja - na) + " " + g(ha) + "L" + g(ja) + " " + g(ha - oa) + "L" + g(ja + na) + " " + g(ha) + "L" + g(ja) + " " + g(ha + oa) + 'Z"';
}
var pa = da.ch && e(da.px) ? '<line x1="' + g(ja) + '" y1="' + g(ha) + '" x2="' + g(da.px) + '" y2="' + g(da.py) + '" class="d2-ident-ch" stroke-width="' + ba + '" vector-effect="non-scaling-stroke"/><circle cx="' + g(da.px) + '" cy="' + g(da.py) + '" r="' + g(0.5 * $) + '" class="d2-ident-pt"/>' : "";
ca += '<g class="d2-ident d2-ident-' + h(da.cat) + (da.texto === "?" ? " d2-ident-vazio" : "") + (da.sel ? " d2-ident-sel" : "") + '" data-d2-ident="' + h(da.alvo) + '" data-d2-ident-id="' + h(da.id) + '" data-d2-ident-cat="' + h(da.cat) + '">' + pa +
'<rect x="' + g(ja - fa / 2 - 2 * $) + '" y="' + g(ha - aa / 2 - 1.6 * $) + '" width="' + g(fa + 4 * $) + '" height="' + g(aa + 3.2 * $) + '" class="d2-ident-alvo"/>' +
(ia ? ia + ' class="d2-ident-moldura" stroke-width="' + ba + '" vector-effect="non-scaling-stroke"/>' : "") +
U(da.ancora === "start" ? ga : ga, ha, aa, h(ea), "d2-ident-tx", da.ancora) + "</g>";
});
return ca ? '<g class="d2-identificadores">' + ca + "</g>" : "";
}
var W = {
_G: null, _ferr: false, _tecla: null,
ativoP5: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && n() && a.BIM && a.BIM.editarEstado); } catch (Y) { return false; } },
_estado: function () { var Y = a.BIM, Z = Y && Y.editarEstado ? Y.editarEstado() : null; return Z ? Z.estado : null; },
_res: function () {
try { var Y = a.BimPropsUI, Z = Y && Y.contextoTela ? Y.contextoTela() : null; if (Z && Z.res) return { res: Z.res, deps: Z.deps }; } catch (aa) {}
var _ = this._estado(), $ = n();
return { res: _ && $ ? $.resolver(_, {}) : null, deps: {} };
},
_marcadas: function (Y) {
var Z = a.Bim2D, _ = {}; try { if (Z && Z.marcasEsquadrias) Z.marcasEsquadrias(Y).forEach(function ($) { if (!$.daPeca) _[$.id] = $.marca; }); } catch ($) { _ = {}; }
return _;
},
anotarPlanta: function (Y, Z, _) {
if (!this.ativoP5() || !Y || Y.tipo !== "planta") return null;
var $ = this._estado(); if (!$ || !c($.identificadores).length) return null;
var aa = this._res(), ba = a.BimAnot2DUI, ca = null;
if (ba && ba._sels && ba._sels.length) { ca = {}; ba._sels.forEach(function (da) { ca[da] = 1; }); }
return M($, aa.res, Y, Z, aa.deps, ca, _ && _.marcadas);
},
_plantaAtiva: function (Y) {
var Z = this._G, _ = a.Bim2D, $ = null;
try { var aa = Z && Z._bimVxEst ? Z._bimVxEst().ativa : null; if (aa && /^d2p-/.test(aa)) $ = aa; } catch (ba) {}
if (!$ && Z && Z._d2PlantaPadrao) { try { $ = Z._d2PlantaPadrao(); if ($ && Y && Z._d2Abrir) Z._d2Abrir($, (_.def($) || {}).nome || "Planta baixa"); } catch (ba) {} }
return $ && _ ? _.def($) : null;
},
_redesenhar: function (Y) { var Z = a.Bim2D; try { if (Z && Z._cache[Y]) Z.redesenhar(Y, false); } catch (_) {} },
_op: function (Y) {
var Z = a.BIM; if (!Z || !Z.b2Op) return false;
var _ = Z.b2Op(Y);
if (_ !== false) this._redesenhar(Y.vista);
return _ !== false;
},
registrarP5: function (Y, Z) {
this._G = Z || this._G;
if (!this.ativoP5() || !a.BimRibbon) return false;
var _ = this, $ = a.BimRibbon;
$.acrescentar("anotar", "Anotar", "Identificador", [
{ id: "identificar-categoria", rotulo: "Identificar por\ncategoria", icone: "nota", grande: true, tipo: "alterna", dica: "Identificar por categoria: com uma planta aberta, clique numa porta, janela, parede, pilar ou viga — a etiqueta aparece com o parâmetro da categoria (Marca da porta: P01). O texto vem das Propriedades: mudou a Marca, a etiqueta muda. Esc encerra." },
{ id: "identificar-todos", rotulo: "Identificar\ntodos", icone: "lista", grande: true, dica: "Identificar todos não identificados: escolha as categorias (portas, janelas, paredes, ambientes, pilares, vigas) e o parâmetro de cada uma; todas as peças da planta sem etiqueta ganham a sua, de uma vez (um Ctrl+Z desfaz)." }
]);
Y["identificar-categoria"] = function (aa) { return _.armar(!(aa && aa.ligado === false)); };
Y["identificar-todos"] = function () { _.dialogoTodos(); return true; };
try { if (a.BimPrecisao && a.BimPrecisao.ATALHOS && !a.BimPrecisao.ATALHOS.TG) a.BimPrecisao.ATALHOS.TG = "identificar-categoria"; } catch (aa) {}
return true;
},
armar: function (Y) {
var Z = this;
this._ferr = !!Y;
try { if (a.BimRibbon) a.BimRibbon.setAtivo("identificar-categoria", this._ferr); if (a.BimShell) a.BimShell.pintarFita(); } catch (aa) {}
if (this._ferr) {
try { var _ = a.BIM && a.BIM.planta2d ? a.BIM.planta2d() : null; if (_ && _.desarmar) _.desarmar(); } catch (aa) {}
var $ = this._plantaAtiva(true);
i($ ? "Identificar por categoria: clique numa porta, janela, parede, pilar, viga, tubo ou prumada da " + $.nome + ". Esc encerra." : "Identificar por categoria: abra uma planta (Vista › Planta baixa) e clique na peça.");
if (!this._tecla && typeof document !== "undefined") {
this._tecla = function (aa) { if (aa.key === "Escape" && Z._ferr) Z.armar(false); };
document.addEventListener("keydown", this._tecla, true);
}
} else {
if (this._tecla && typeof document !== "undefined") { document.removeEventListener("keydown", this._tecla, true); this._tecla = null; }
i("Identificar por categoria encerrado.");
}
return true;
},
clique2d: function (Y, Z, _) {
if (!this.ativoP5() || !/^d2p-/.test(String(Y))) return false;
var $ = Z && Z.target && Z.target.closest ? Z.target.closest("[data-d2-ident]") : null;
if (!this._ferr) {
if (!$) return false;
var aa = a.BimAnot2DUI, ba = $.getAttribute("data-d2-ident-id");
if (aa && aa.ativo && aa.ativo() && ba) { aa.selecionar(ba, Y); return true; }
this.selecionar($.getAttribute("data-d2-ident"));
return true;
}
if (!_) return true;
var ca = a.Bim2D, da = ca ? ca.def(Y) : null, ea = this._estado(); if (!da || !ea) return true;
var fa = this._res(), ga = f(ca.estilo(Y).escala, 50) / 1000;
var ha = T(F(ea, da, fa.deps).concat(H(ea, da, true)), _[0], _[1], Math.max(0.25, 4 * ga));
if (!ha) { i("Nenhuma porta, janela, parede, pilar, viga, tubo ou prumada perto do clique."); return true; }
var ia = ha.cat === "porta" || ha.cat === "janela" ? this._marcadas(da)[ha.id] : "";
if (ia && L({ x: ia }, "x", r[ha.cat].param)) { i("Esta " + ha.cat + " já tem a marca " + ia + " nesta planta, a mesma do quadro. Para usar a etiqueta, desligue \"Mostrar marca de esquadrias\" nas Propriedades da vista."); return true; }
var ja = c(ea.identificadores).some(function (la) { return la.vista === da.id && la.alvo === ha.id; });
if (ja) { i("Esta peça já tem identificador nesta planta."); return true; }
var ka = P(da, ha.id, ha.cat, r[ha.cat].param, ha.cat === "prumada" && ha.p ? ha.p.ids : null);
if (ka.ok && this._op(ka.op)) i((r[ha.cat].rotulo.replace(/s$/, "") + " identificada: " + I(this._estado(), this._res().res, ha.id, ka.op.alvos[ha.id]) + ". Clique em outra peça, ou Esc."));
return true;
},
selecionar: function (Y) {
var Z = a.BIM;
try { if (Z && Z._selecionarUid && Z._selecionarUid("edit:" + Y)) { i("Selecionado pelo identificador. As propriedades estão em Propriedades."); return true; } } catch (_) {}
return false;
},
dialogoTodos: function () {
var Y = this, Z = this._plantaAtiva(true), _ = this._estado();
if (!Z || !_) { j("Abra uma planta (Vista › Planta baixa): o identificador é da vista.", "aviso"); return false; }
var $ = this._res(), aa = this._marcadas(Z), ba = N(_, Z, $.deps, aa), ca = { porta: false, janela: false };
F(_, Z, $.deps).forEach(function (ha) { if (aa[ha.id]) ca[ha.cat] = true; });
var da = a.BimAmbienteUI, ea = 0, fa = true;
try { if (da && da.ativo()) { ea = da.ambientesDoNivel(c(_.ambientes), da.niveisObra(), Z.nivel.id).length; fa = da.identLigado(); } } catch (ha) {}
if (!a.UI || !a.UI.modal) return false;
var ga = '<p class="muted" style="margin:0 0 10px">Na <b>' + h(Z.nome) + "</b>, as peças de cada categoria marcada que ainda não têm etiqueta ganham a sua. O texto vem das Propriedades.</p>" +
'<table class="tbl p5i-tab"><thead><tr><th></th><th>Categoria</th><th>Sem identificador</th><th>Mostrar</th></tr></thead><tbody>';
s.forEach(function (ha) {
var ia = r[ha], ja = ia.ambiente ? (fa ? 0 : ea) : ba[ha].length;
var ka = ia.ambiente ? '<span class="muted">nome; número · área</span>' : ca[ha] && !ja ? '<span class="muted">a planta já mostra a marca (' + (ha === "porta" ? "P01, P02" : "J01, J02") + ")</span>" :
'<select data-p5i-param="' + ha + '">' + v(ha).map(function (la) { return '<option value="' + h(la.id) + '"' + (la.id === ia.param ? " selected" : "") + ">" + h(la.rotulo) + "</option>"; }).join("") + "</select>";
ga += '<tr><td><input type="checkbox" data-p5i-cat="' + ha + '"' + (ja ? " checked" : " disabled") + ' aria-label="' + h(ia.rotulo) + '"></td><td>' + h(ia.rotulo) + '</td><td data-p5i-n="' + ha + '">' + ja + "</td><td>" + ka + "</td></tr>";
});
ga += "</tbody></table>";
a.UI.modal("Identificar todos não identificados", ga, [
{ texto: "Remover os desta planta", classe: "ghost", onClick: function () {
var ha = S(Y._estado(), Z, null, Y._res().deps);
a.UI.fecharModal();
if (!ha.ok) { j(ha.motivo, "aviso"); return; }
if (Y._op(ha.op)) i(ha.n + " identificador(es) removido(s) da " + Z.nome + ". Ctrl+Z desfaz.");
} },
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Identificar", classe: "primary", onClick: function () {
var ha = {}, ia = false;
Array.prototype.forEach.call(document.querySelectorAll("[data-p5i-cat]"), function (ja) {
if (!ja.checked) return;
var ka = ja.getAttribute("data-p5i-cat");
if (r[ka].ambiente) { ia = true; return; }
var la = document.querySelector('[data-p5i-param="' + ka + '"]');
ha[ka] = la ? la.value : r[ka].param;
});
a.UI.fecharModal();
Y.identificarTodos(ha, ia, Z);
} }
]);
return true;
},
identificarTodos: function (Y, Z, _) {
_ = _ || this._plantaAtiva(true);
var $ = this._estado(); if (!_ || !$) return { ok: false, motivo: "Abra uma planta." };
var aa = [], ba = { ok: false, n: 0 };
if (Z && a.BimAmbienteUI && a.BimAmbienteUI.ativo()) { a.BimAmbienteUI.definirPlantas({ identAmbiente: true }); aa.push("ambientes identificados"); ba.ok = true; }
if (Y && Object.keys(Y).length) {
var ca = O($, _, Y, this._res().deps, this._marcadas(_));
if (ca.ok && this._op(ca.op)) {
ba = { ok: true, n: ca.n, op: ca.op };
aa.unshift(Object.keys(ca.porCat).filter(function (da) { return ca.porCat[da]; }).map(function (da) { return ca.porCat[da] + " " + r[da].rotulo.toLowerCase(); }).join(", "));
} else if (!ca.ok && !aa.length) { j(ca.motivo, "aviso"); return ca; }
}
i("Identificar todos (" + _.nome + "): " + aa.join("; ") + ". Ctrl+Z desfaz.");
return ba;
}
};
m.P5 = {
CATS: r, ORDEM: s, PARAMS: t, VISTA_RE: o,
validaOp: x, aplicarOp: y, registrar: A,
rotuloParam: u, opcoesParam: v,
pecasNaPlanta: F, posicao: J, textoDe: K, planta: M,
naoIdentificados: N, opIdentificarTodos: O, opIdentificarUm: P, opRemover: S, opAjustarEtiquetas: Q, opRemoverAlvos: R,
maisProxima: T, svgIdentificadores: V,
instNaPlanta: H, textoIdent: I
};
m.P5UI = W;
m.parte({
nome: "identificadores",
ativo: function () { return W.ativoP5(); },
fita: function (Y, Z) { return W.registrarP5(Y, Z); },
planta: function (Y, Z, _) { return W.anotarPlanta(Y, Z, _); },
svg: V,
clique2d: function (Y, Z, _) { return W.clique2d(Y, Z, _); }
});
var X = b("BimEdit", "./bimedit.js"); if (X) A(X);
})(k);
a.BimAnot = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
(function (a) {
"use strict";
function b(hc) { return Array.isArray(hc) ? hc : []; }
function c(hc) { return typeof hc === "number" && isFinite(hc); }
function d(hc, ic) { if (hc == null || hc === "") return ic; var jc = Number(hc); return isFinite(jc) ? jc : ic; }
function e(hc) { return Math.round(hc * 10000) / 10000; }
function f(hc) { return Math.round(hc * 1e6) / 1e6; }
function g(hc) { return hc == null ? hc : JSON.parse(JSON.stringify(hc)); }
function h(hc) { return hc == null ? "" : String(hc); }
function i(hc, ic) {
if (a[hc]) return a[hc];
if (typeof require === "function") { try { return require(ic); } catch (jc) {} }
return null;
}
function j() { return i("Desenho2D", "./desenho2d.js"); }
function k(hc, ic) { return [hc, ic]; }
function l(hc, ic) { return [hc[0] + ic[0], hc[1] + ic[1]]; }
function m(hc, ic) { return [hc[0] - ic[0], hc[1] - ic[1]]; }
function n(hc, ic) { return [hc[0] * ic, hc[1] * ic]; }
function o(hc, ic) { return hc[0] * ic[0] + hc[1] * ic[1]; }
function p(hc) { return Math.sqrt(hc[0] * hc[0] + hc[1] * hc[1]); }
function q(hc) { var ic = p(hc); return ic > 1e-12 ? [hc[0] / ic, hc[1] / ic] : null; }
function r(hc) { return [-hc[1], hc[0]]; }
function s(hc) { return hc && c(+hc.x) && c(+hc.y) ? [+hc.x, +hc.y] : null; }
function t(hc) { return { x: f(hc[0]), y: f(hc[1]) }; }
var u = { 1: 0.13, 2: 0.18, 3: 0.25, 4: 0.35, 5: 0.50, 6: 0.70, 7: 0.25, 8: 0.13, 9: 0.09 };
var v = { fina: 0.75, media: 1, grossa: 1.35 };
function w(hc, ic) {
var jc = u[Math.round(d(hc, 1))] || 0.13;
return Math.round(Math.max(0.45, jc * 5.5) * (v[ic] || 1) * 100) / 100;
}
var x = { fonte: "Arial", texto: 2.5, pena: 1, penaMarca: 4, marca: "obliquo", tamMarca: 1.5,
extLinha: 1.5, extChamada: 1.5, intervalo: 1.0, deslocTexto: 0.8, unidade: "m", casas: 2,
prefixo: "", sufixo: "", textoEq: "EQ", fundo: "Transparente", sequencia: "Contínuo",
negrito: false, italico: false, sublinhado: false, fatorLargura: 1, cor: "" };
function y(hc) { var ic = { texto: 3, tamMarca: 3, extLinha: 3, extChamada: 3, intervalo: 2 }; Object.keys(hc || {}).forEach(function (jc) { ic[jc] = hc[jc]; }); return ic; }
function z(hc, ic, jc, kc) {
var lc = g(x); lc.id = hc; lc.nome = ic; lc.estilo = jc; lc.ra = true;
Object.keys(kc || {}).forEach(function (mc) { lc[mc] = kc[mc]; });
return lc;
}
var A = [
z("linear", "Linear - 3 mm Arial", "Linear", y()),
z("linear-cm", "Linear - 2,5 mm Arial (cm)", "Linear", { texto: 2.5, unidade: "cm", casas: 0 }),
z("linear-centro", "Linear com centro - 3 mm Arial", "Linear", y({ centro: true })),
z("linear-mm", "Linear - 2,5 mm Arial (mm)", "Linear", { unidade: "mm", casas: 0 }),
z("linear-ponto", "Linear - 2,5 mm Arial (ponto)", "Linear", { marca: "ponto" }),
z("angular", "Angular - 3 mm Arial", "Angular", y({ casas: 2 })),
z("radial", "Radial - 3 mm Arial", "Radial", y({ marca: "seta", prefixo: "R " })),
z("diametro", "Diâmetro - 3 mm Arial", "Diametro", y({ marca: "seta", prefixo: "Ø " })),
z("arco", "Comprimento do arco - 3 mm Arial", "ComprimentoDoArco", y()),
z("elevacao", "Cota de elevação - Triângulo RA", "CotaDeElevacao", { simbolo: "triangulo", casas: 2 }),
z("elevacao-alvo", "Alvo (Projeto)", "CotaDeElevacao", { simbolo: "alvo", casas: 2 }),
z("inclinacao", "Inclinação - Seta", "InclinacaoDePonto", { casas: 1, sufixo: "%" })
];
var B = { linear: "Linear", alinhada: "Linear", angular: "Angular", radial: "Radial", diametro: "Diametro",
arco: "ComprimentoDoArco", elevacao: "CotaDeElevacao", inclinacao: "InclinacaoDePonto", coordenada: "Linear" };
var C = { linear: "linear", alinhada: "linear", angular: "angular", radial: "radial", diametro: "diametro",
arco: "arco", elevacao: "elevacao", inclinacao: "inclinacao", coordenada: "linear" };
var D = { obliquo: "Diagonal (traço oblíquo)", seta: "Seta preenchida", ponto: "Ponto", nenhuma: "Nenhuma" };
var E = [
{ campo: "texto", bip: "TEXT_SIZE", nome: "Tamanho do texto", grupo: "Texto", dado: "numero", un: "mm" },
{ campo: "fonte", bip: "TEXT_FONT", nome: "Fonte do texto", grupo: "Texto", dado: "texto" },
{ campo: "negrito", bip: "TEXT_STYLE_BOLD", nome: "Negrito", grupo: "Texto", dado: "simnao" },
{ campo: "italico", bip: "TEXT_STYLE_ITALIC", nome: "Itálico", grupo: "Texto", dado: "simnao" },
{ campo: "sublinhado", bip: "TEXT_STYLE_UNDERLINE", nome: "Sublinhado", grupo: "Texto", dado: "simnao" },
{ campo: "fatorLargura", bip: "TEXT_WIDTH_SCALE", nome: "Fator da largura", grupo: "Texto", dado: "numero" },
{ campo: "deslocTexto", bip: "TEXT_DIST_TO_LINE", nome: "Deslocamento do texto", grupo: "Texto", dado: "numero", un: "mm" },
{ campo: "fundo", bip: "DIM_TEXT_BACKGROUND", nome: "Texto do plano de fundo", grupo: "Texto", dado: "lista", opcoes: ["Opaco", "Transparente"] },
{ campo: "pena", bip: "LINE_PEN", nome: "Espessura da linha", grupo: "Gráficos", dado: "pena" },
{ campo: "penaMarca", bip: "TICK_MARK_PEN", nome: "Espessura da linha de marcas de revisão", grupo: "Gráficos", dado: "pena" },
{ campo: "marca", bip: "DIM_LEADER_ARROWHEAD", nome: "Marca de revisão", grupo: "Gráficos", dado: "lista", opcoes: Object.keys(D) },
{ campo: "extLinha", bip: "DIM_LINE_EXTENSION", nome: "Extensão da linha de cota", grupo: "Gráficos", dado: "numero", un: "mm" },
{ campo: "extChamada", bip: "WITNS_LINE_EXTENSION", nome: "Extensão de linha de chamada de cota", grupo: "Gráficos", dado: "numero", un: "mm" },
{ campo: "intervalo", bip: "WITNS_LINE_GAP_TO_ELT", nome: "Intervalo na linha de chamada de cota para elemento", grupo: "Gráficos", dado: "numero", un: "mm" },
{ campo: "sequencia", bip: "LINEAR_DIM_TYPE", nome: "Tipo de seqüência de cota", grupo: "Gráficos", dado: "lista", opcoes: ["Contínuo"] },
{ campo: "cor", bip: "LINE_COLOR", nome: "Cor", grupo: "Gráficos", dado: "cor" },
{ campo: "textoEq", bip: "EQUALITY_TEXT_FOR_CONTINUOUS_LINEAR_DIM", nome: "Texto de igualdade", grupo: "Outros", dado: "texto" },
{ campo: "unidade", bip: "DIM_STYLE_LINEAR_UNITS", nome: "Formato das unidades", grupo: "Unidades primárias", dado: "lista", opcoes: ["m", "cm", "mm"] },
{ campo: "prefixo", bip: "DIM_PREFIX", nome: "Prefixo do dimensionamento", grupo: "Unidades primárias", dado: "texto" },
{ campo: "sufixo", bip: "DIM_SUFFIX", nome: "Sufixo do dimensionamento", grupo: "Unidades primárias", dado: "texto" }
];
var F = [
{ campo: "valor", bip: "DIM_VALUE_LENGTH", nome: "Valor", grupo: "Texto", leitura: true },
{ campo: "total", bip: "DIM_TOTAL_LENGTH", nome: "Comprimento total", grupo: "Outros", leitura: true },
{ campo: "contagem", bip: "DIM_REFERENCE_COUNT", nome: "Contagem", grupo: "Outros", leitura: true },
{ campo: "chamada", bip: "DIM_LEADER", nome: "Chamada de detalhe", grupo: "Gráficos" }
];
var G = { fonte: "Arial", texto: 2.5, negrito: false, italico: false, sublinhado: false, fatorLargura: 1,
fundo: "Opaco", borda: false, seta: "seta", pena: 7, deslocChamada: 2.0, guia: 12.7, cor: "" };
function H(hc, ic, jc, kc) {
var lc = g(G); lc.id = hc; lc.nome = ic; lc.texto = jc; lc.ra = true;
Object.keys(kc || {}).forEach(function (mc) { lc[mc] = kc[mc]; });
return lc;
}
var I = [
H("t2", "2 mm Arial (nota)", 2.0),
H("t25", "2,5 mm Arial", 2.5),
H("t35", "3,5 mm Arial", 3.5),
H("t5", "5 mm Arial", 5.0, { negrito: true }),
H("t7", "7 mm Arial", 7.0, { negrito: true }),
H("tdet", "2,5 mm Arial (chamada de detalhe)", 2.5, { seta: "bolinha", fundo: "Transparente", pena: 3 })
];
var J = { seta: "Seta 30 graus", ponto: "Ponto", bolinha: "Bolinha vazada", nenhuma: "Nenhuma" };
var K = [
{ campo: "texto", bip: "TEXT_SIZE", nome: "Tamanho do texto", grupo: "Texto", dado: "numero", un: "mm" },
{ campo: "fonte", bip: "TEXT_FONT", nome: "Fonte do texto", grupo: "Texto", dado: "texto" },
{ campo: "negrito", bip: "TEXT_STYLE_BOLD", nome: "Negrito", grupo: "Texto", dado: "simnao" },
{ campo: "italico", bip: "TEXT_STYLE_ITALIC", nome: "Itálico", grupo: "Texto", dado: "simnao" },
{ campo: "sublinhado", bip: "TEXT_STYLE_UNDERLINE", nome: "Sublinhado", grupo: "Texto", dado: "simnao" },
{ campo: "fatorLargura", bip: "TEXT_WIDTH_SCALE", nome: "Fator da largura", grupo: "Texto", dado: "numero" },
{ campo: "guia", bip: "TEXT_TAB_SIZE", nome: "Tamanho da guia", grupo: "Texto", dado: "numero", un: "mm" },
{ campo: "fundo", bip: "TEXT_BACKGROUND", nome: "Plano de fundo", grupo: "Gráficos", dado: "lista", opcoes: ["Opaco", "Transparente"] },
{ campo: "borda", bip: "TEXT_BOX_VISIBILITY", nome: "Exibir borda", grupo: "Gráficos", dado: "simnao" },
{ campo: "seta", bip: "LEADER_ARROWHEAD", nome: "Seta da chamada de detalhe", grupo: "Gráficos", dado: "lista", opcoes: Object.keys(J) },
{ campo: "pena", bip: "LINE_PEN", nome: "Espessura da linha", grupo: "Gráficos", dado: "pena" },
{ campo: "deslocChamada", bip: "LEADER_OFFSET_SHEET", nome: "Deslocamento da linha chamada de detalhe/borda", grupo: "Gráficos", dado: "numero", un: "mm" },
{ campo: "cor", bip: "LINE_COLOR", nome: "Cor", grupo: "Gráficos", dado: "cor" }
];
var L = [
{ campo: "alinhH", bip: "TEXT_ALIGN_HORZ", nome: "Alinhar na horizontal", grupo: "Gráficos", opcoes: ["Esquerda", "Centro", "Direita"] },
{ campo: "alinhV", bip: "TEXT_ALIGN_VERT", nome: "Alinhar na vertical", grupo: "Gráficos", opcoes: ["Topo", "Meio", "Inferior"] },
{ campo: "legivel", bip: "KEEP_READABLE", nome: "Manter legível", grupo: "Gráficos" },
{ campo: "chamadaArco", bip: "ARC_LEADER_PARAM", nome: "Chamada de detalhe de arco", grupo: "Gráficos" }
];
var M = {
"<Linhas finas>": { pena: 1, traco: null },
"<Linhas>": { pena: 2, traco: null },
"<Linhas médias>": { pena: 3, traco: null },
"<Linhas grossas>": { pena: 5, traco: null },
"<Linhas ocultas>": { pena: 2, traco: [4.7625, 2.38125] },
"<Linha de centro>": { pena: 1, traco: [20, 5, 10, 5] },
"<Demolido>": { pena: 2, traco: [3.2, 1.6] },
"<Projeção>": { pena: 2, traco: [2.38125, 1.5875] },
"<Linhas invisíveis>": { pena: 1, traco: null, invisivel: true }
};
var N = {
"<Preenchimento sólido>": { solido: true },
"Cinza claro (RA)": { cinza: true },
"Diagonal ascendente": { linhas: [45], passo: 1.5 },
"Diagonal descendente": { linhas: [-45], passo: 1.5 },
"Hachura cruzada": { linhas: [0, 90], passo: 2.0 },
"Hachura cruzada diagonal": { linhas: [45, -45], passo: 2.0 },
"Alvenaria - Tijolo": { linhas: [45], passo: 1.0 },
"Concreto": { concreto: true, passo: 4.0 },
"Areia": { pontos: true, passo: 1.6 },
"Terra": { terra: true, passo: 3.0 },
"Madeira 1": { madeira: true, passo: 2.4 },
"Aço": { linhas: [45], passo: 0.6 },
"Isolamento - Rígido": { linhas: [60, -60], passo: 3.0 },
"Argamassa-Gesso": { pontos: true, passo: 0.9 }
};
var O = [
{ id: "continua", nome: "Contínua", mm: [] },
{ id: "tracejada", nome: "Tracejada (3 / 1,5 mm)", mm: [3, 1.5] },
{ id: "traco-ponto", nome: "Traço-ponto (9,6 / 1,6 / ponto / 1,6)", mm: [9.6, 1.6, 0.2, 1.6] },
{ id: "pontilhada", nome: "Pontilhada (ponto / 1 mm)", mm: [0.2, 1] },
{ id: "traco-dois-pontos", nome: "Traço-dois-pontos", mm: [9.6, 1.6, 0.2, 1.6, 0.2, 1.6] },
{ id: "oculta", nome: "Oculta (tracejada)", mm: [4.7625, 2.38125] },
{ id: "projecao", nome: "Projeção (tracejada)", mm: [2.38125, 1.5875] },
{ id: "centro", nome: "Centro (traço longo e curto)", mm: [20, 5, 10, 5] },
{ id: "eixo", nome: "Eixo (traço longo e curto)", mm: [12.7, 3.175, 3.175, 3.175] },
{ id: "corte", nome: "Plano de corte (traço-ponto)", mm: [9.6, 1.6, 0.2, 1.6] },
{ id: "demolido", nome: "Demolido (tracejado curto)", mm: [3.2, 1.6] },
{ id: "limite", nome: "Limite (traço-dois-pontos)", mm: [9.6, 1.6, 0.2, 1.6, 0.2, 1.6] }
];
var P = 0.2;
function Q(hc) {
var ic = b(hc), jc = [];
if (ic.length < 2 || ic.length > 12 || ic.length % 2) return { ok: false, motivo: "A sequência alterna traço (ou ponto) e espaço, e tem de ter um número par de partes (2 a 12)." };
for (var kc = 0; kc < ic.length; kc++) {
var lc = ic[kc] || {}, mc = kc % 2 === 0;
if (mc && lc.k !== "traco" && lc.k !== "ponto") return { ok: false, motivo: "A parte " + (kc + 1) + " tem de ser traço ou ponto." };
if (!mc && lc.k !== "espaco") return { ok: false, motivo: "A parte " + (kc + 1) + " tem de ser espaço." };
var nc = lc.k === "ponto" ? P : Number(String(lc.v == null ? "" : lc.v).replace(",", "."));
if (!c(nc) || nc < 0.05 || nc > 60) return { ok: false, motivo: "A parte " + (kc + 1) + " precisa de um valor entre 0,05 e 60 mm." };
jc.push(e(nc));
}
return { ok: true, mm: jc };
}
function R(hc) {
return b(hc).map(function (ic, jc) { return jc % 2 ? { k: "espaco", v: ic } : (ic <= 0.3 ? { k: "ponto", v: ic } : { k: "traco", v: ic }); });
}
var S = /^[A-Za-z0-9_\-]{1,40}$/;
function T(hc) { return String(hc == null ? "" : hc).replace(/\s+/g, " ").trim().slice(0, 60); }
function U(hc) {
var ic = hc && hc.anot2d, jc = b(ic && ic.padroes).map(function (kc) { return { id: kc.id, nome: kc.nome, mm: kc.mm.slice(), ra: false }; });
return O.map(function (kc) { return { id: kc.id, nome: kc.nome, mm: kc.mm.slice(), ra: true }; }).concat(jc);
}
function V(hc, ic) { var jc = U(hc); for (var kc = 0; kc < jc.length; kc++) if (jc[kc].id === ic) return jc[kc]; return null; }
function W(hc) {
var ic = Object.keys(M).map(function (jc) { var kc = M[jc]; return { id: jc, nome: jc, pena: kc.pena, traco: kc.traco ? kc.traco.slice() : null, cor: "", invisivel: !!kc.invisivel, ra: true }; });
b(hc && hc.anot2d && hc.anot2d.estilos).forEach(function (jc) {
var kc = V(hc, jc.padrao), lc = kc && kc.mm.length ? kc.mm.slice() : null;
ic.push({ id: jc.id, nome: jc.nome, pena: jc.pena, traco: lc, cor: jc.cor || "", invisivel: false, ra: false, padrao: jc.padrao || "continua" });
});
return ic;
}
function X(hc) { var ic = {}; W(hc).forEach(function (jc) { ic[jc.id] = jc; }); return ic; }
function Y(hc, ic, jc) {
var kc = T(ic).toLowerCase(); if (!kc) return false;
return !W(hc).some(function (lc) { return lc.id !== jc && lc.nome.toLowerCase() === kc; });
}
function Z(hc, ic, jc) {
var kc = T(ic).toLowerCase(); if (!kc) return false;
return !U(hc).some(function (lc) { return lc.id !== jc && lc.nome.toLowerCase() === kc; });
}
function _(hc, ic, jc) {
return (hc && hc[ic]) || M[ic] || M[jc ? "<Linhas invisíveis>" : "<Linhas finas>"];
}
var $ = {
norte: { nome: "Norte" },
seta: { nome: "Seta (sentido)" },
referencia: { nome: "Ponto de referência" },
"escala-grafica": { nome: "Escala gráfica" }
};
var aa = {
"retangulo": { nome: "Retângulo hachurado", larg: 0.20, alt: 0.10, padrao: "Concreto" },
"bloco-ceramico": { nome: "Bloco cerâmico (corte)", larg: 0.14, alt: 0.19, padrao: "Alvenaria - Tijolo" },
"bloco-concreto": { nome: "Bloco de concreto (corte)", larg: 0.14, alt: 0.19, padrao: "Concreto" },
"madeira": { nome: "Peça de madeira (corte)", larg: 0.06, alt: 0.12, padrao: null },
"perfil-u": { nome: "Perfil U (corte)", larg: 0.075, alt: 0.040, esp: 0.003, padrao: null },
"junta": { nome: "Junta de dilatação", larg: 0.02, alt: 0.15, padrao: null }
};
var ba = { cota: 1, texto: 1, simbolo: 1, nivelCota: 1, notaChave: 1, nuvem: 1, linha: 1, regiao: 1, componente: 1, legenda: 1 };
var ca = { linear: 1, alinhada: 1, angular: 1, radial: 1, diametro: 1, arco: 1, elevacao: 1, inclinacao: 1, coordenada: 1 };
var da = { anot2d: 1, anot2dAjustar: 1, anot2dTipo: 1, revisao: 1, anot2dEstilo: 1, anot2dPadrao: 1 };
var ea = { tipoCota: 1, tipoTexto: 1, off: 1, orient: 1, prefixo: 1, sufixo: 1, eq: 1, travada: 1, valorTravado: 1, chamada: 1,
texto: 1, x: 1, y: 1, lx: 1, ly: 1, comLider: 1, alinhH: 1, alinhV: 1, rot: 1, legivel: 1, simbolo: 1, escalaSimb: 1,
chave: 1, revisao: 1, estilo: 1, padrao: 1, mascara: 1, comp: 1, larg: 1, alt: 1, titulo: 1, refs: 1, pts: 1, ang: 1, base: 1,
txt: 1, unidade: 1, casas: 1, tmov: 1, dirMed: 1, graus: 1, auto: 1, cor: 1, nomeNivel: 1, cotaZ: 1, lado: 1 };
function fa(hc) { var ic = hc && hc.anot2d; return (ic && ic.tipos) || { cota: [], texto: [] }; }
function ga(hc) { return A.concat(b(fa(hc).cota)); }
function ha(hc) { return I.concat(b(fa(hc).texto)); }
function ia(hc, ic) { for (var jc = 0; jc < hc.length; jc++) if (hc[jc].id === ic) return hc[jc]; return null; }
function ja(hc, ic) {
var jc = ga(hc), kc = ia(jc, ic && ic.tipoCota);
if (kc && B[ic.cota] && kc.estilo !== B[ic.cota] && !(kc.estilo === "Linear" && B[ic.cota] === "Linear")) kc = null;
return kc || ia(A, C[(ic && ic.cota) || "linear"]) || A[0];
}
function ka(hc, ic) { return ia(ha(hc), ic && ic.tipoTexto) || I[1]; }
function la(hc, ic) {
var jc = j(); if (jc && jc.fmtNum) return jc.fmtNum(hc, ic);
var kc = (Math.round(hc * Math.pow(10, ic)) / Math.pow(10, ic)).toFixed(ic), lc = kc.charAt(0) === "-"; if (lc) kc = kc.slice(1);
var mc = kc.split("."); return (lc ? "-" : "") + mc[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (mc[1] ? "," + mc[1] : "");
}
function ma(hc, ic) {
var jc = Math.max(0, Math.min(3, Math.round(d(ic.casas, 2))));
if (ic.unidade === "cm") return la(hc * 100, jc > 1 ? 0 : jc);
if (ic.unidade === "mm") return String(Math.round(hc * 1000));
return la(hc, jc);
}
function na(hc, ic) {
var jc = !!ic && ic.casas != null && ic.casas !== "" && c(+ic.casas), kc = !!ic && (ic.unidade === "m" || ic.unidade === "cm" || ic.unidade === "mm");
if (!jc && !kc) return hc;
var lc = {}; Object.keys(hc).forEach(function (mc) { lc[mc] = hc[mc]; });
if (kc) { lc.unidade = ic.unidade; if (!jc) lc.casas = ic.unidade === "m" ? 2 : 0; }
if (jc) lc.casas = +ic.casas;
return lc;
}
function oa(hc, ic) { var jc = Math.max(0, Math.min(3, Math.round(d(ic.casas, 2)))); var kc = Math.abs(hc) < 0.5 * Math.pow(10, -jc) ? 0 : hc; return (kc > 0 ? "+" : kc < 0 ? "−" : "±") + la(Math.abs(kc), jc); }
function pa(hc, ic, jc, kc) {
if (kc) return h(ic.textoEq || "EQ");
ic = na(ic, hc);
var lc = hc.prefixo != null && hc.prefixo !== "" ? hc.prefixo : h(ic.prefixo), mc = hc.sufixo != null && hc.sufixo !== "" ? hc.sufixo : h(ic.sufixo);
var nc;
if (hc.cota === "angular") nc = la(jc, Math.max(0, Math.min(3, Math.round(d(ic.casas, 2))))) + "°";
else if (hc.cota === "elevacao") nc = oa(jc, ic);
else if (hc.cota === "inclinacao") nc = la(jc, Math.max(0, Math.min(3, Math.round(d(ic.casas, 1)))));
else nc = ma(jc, ic);
if (hc.txt != null && String(hc.txt) !== "") nc = String(hc.txt).replace(/<>/g, nc);
var oc = lc + nc + mc;
if (hc.cota === "inclinacao" && hc.graus && c(jc)) oc += " (" + la(Math.atan(jc / 100) * 180 / Math.PI, 1) + "°)";
if (hc.orfa) oc += " (órfã)";
return oc;
}
function qa(hc) { return [Math.cos(hc), -Math.sin(hc)]; }
function ra(hc) { return [Math.sin(hc), Math.cos(hc)]; }
function sa(hc) {
var ic = { caixa: {}, familia: {}, eixo: {}, cobertura: {}, anot: {} };
b(hc && hc.caixas).forEach(function (kc) { if (kc && kc.id != null) ic.caixa[kc.id] = kc; });
b(hc && hc.familias).forEach(function (kc) { if (kc && kc.id != null) ic.familia[kc.id] = kc; });
b(hc && hc.eixos).forEach(function (kc) { if (kc && kc.id != null) ic.eixo[kc.id] = kc; });
b(hc && hc.coberturas).forEach(function (kc) { if (kc && kc.id != null) ic.cobertura[kc.id] = kc; });
var jc = hc && hc.anot2d; b(jc && jc.itens).forEach(function (kc) { if (kc && kc.id != null) ic.anot[kc.id] = kc; });
ic.estado = hc;
return ic;
}
var ta = null;
function ua(hc, ic) {
if (ic && ic.proj) return ic.proj;
if (ta) { try { var jc = ta(hc); if (jc) return jc; } catch (kc) {} }
return /^d2c-/.test(String(hc || "")) ? null : { tipo: "planta" };
}
function va(hc) {
var ic = hc && hc.perfil; if (!ic) return null;
if (ic.forma === "circ") return d(ic.d, 0) / 2 || null;
if (ic.forma === "tubo-circ") return d(ic.D, 0) / 2 || null;
return null;
}
function wa(hc, ic, jc) {
var kc = [d(hc.cx, 0), d(hc.cz, 0)], lc = d(hc.rotY, 0), mc = qa(lc), nc = ra(lc), oc = d(hc.comprimento, 0), pc = d(hc.espessura, 0);
if (ic === "eixo") return { b: kc, d: mc };
if (ic === "face+") return { b: l(kc, n(nc, pc / 2)), d: mc };
if (ic === "face-") return { b: l(kc, n(nc, -pc / 2)), d: mc };
if (ic === "fim0") return { b: l(kc, n(mc, -oc / 2)), d: nc };
if (ic === "fim1") return { b: l(kc, n(mc, oc / 2)), d: nc };
if (ic === "eixoN") return { b: kc, d: nc };
if (ic === "aresta" && Array.isArray(hc.contorno) && hc.contorno.length >= 2) {
var qc = Math.round(d(jc, 0)), rc = hc.contorno, sc = rc[((qc % rc.length) + rc.length) % rc.length], tc = rc[(qc + 1) % rc.length];
var uc = q([tc.x - sc.x, tc.z - sc.z]); if (!uc) return null;
return { b: [sc.x, sc.z], d: uc };
}
return null;
}
function xa(hc, ic, jc) {
jc = jc || {};
if (!ic) return { ok: false };
var kc = c(+ic.x) && c(+ic.y) ? [+ic.x, +ic.y] : null, lc = d(ic.s, 0), mc = ic.el;
function nc() { return kc ? { ok: true, p: kc, d: null, solto: true } : { ok: false }; }
if (ic.r === "p3" || ic.r === "nivelc") {
var oc = i("BimCotas", "./bimcotas.js");
if (!oc || !hc.estado) return nc();
var pc = jc.proj || (jc.vista != null ? ua(jc.vista) : (jc.corte ? null : { tipo: "planta" }));
if (!pc) return nc();
return oc.resolverP7(hc.estado, ic, { proj: pc, niveis: jc.niveis });
}
if (ic.r === "lin") { var qc = q([d(ic.dx, 1), d(ic.dy, 0)]); return kc && qc ? { ok: true, p: kc, d: qc } : { ok: false }; }
if (ic.r === "ponto" || mc == null || mc === "") {
if (ic.r === "nivel") return kc ? { ok: true, p: kc, d: null, y: d(jc.nivelY, d(ic.yRef, 0)) } : { ok: false };
return nc();
}
var rc = hc.caixa[mc];
if (rc) {
if (ic.r === "rampa") {
var sc = rc.rampa ? b(rc.rampa.lances)[Math.round(d(ic.i, 0))] : null; if (!sc) return { ok: false, orfa: !rc.rampa };
var tc = [Math.cos(d(sc.ang, 0)), Math.sin(d(sc.ang, 0))], uc = rc.rampa.par || {}, vc = rc.rampa.calc || {};
var wc = c(+uc.inclinacao) ? +uc.inclinacao : d(vc.inclinacao, 0);
return { ok: true, p: kc || [d(sc.x, 0), d(sc.z, 0)], d: null, incl: wc, desce: n(tc, -1) };
}
if (rc.arco && (ic.r === "eixo" || ic.r === "face+" || ic.r === "face-" || ic.r === "contorno")) {
var xc = i("BimCurva", "./bimcurva.js"), yc = xc ? xc.refArco(rc, ic.r) : null; if (yc) return yc;
}
if (ic.r === "topo") {
var zc = rc.tipo === "viga" && rc.topoViga != null ? d(rc.topoViga, 0) : d(rc.cy, 0) + d(rc.altura, 0) / 2;
return { ok: true, p: kc || [d(rc.cx, 0), d(rc.cz, 0)], d: null, y: zc };
}
if (ic.r === "centro") return { ok: true, p: [d(rc.cx, 0), d(rc.cz, 0)], d: null };
if (ic.r === "contorno") {
var Ac = va(rc); if (!Ac) return { ok: false };
return { ok: true, p: [d(rc.cx, 0), d(rc.cz, 0)], d: null, c: [d(rc.cx, 0), d(rc.cz, 0)], r: Ac, circulo: true };
}
var Bc = wa(rc, ic.r, ic.i); if (!Bc) return { ok: false };
return { ok: true, p: l(Bc.b, n(Bc.d, lc)), d: Bc.d, base: Bc.b };
}
var Cc = hc.familia[mc];
if (Cc) {
var Dc = d(Cc.rotY, 0), Ec = [d(Cc.x, 0), d(Cc.z, 0)];
if (ic.r === "centro") { var Fc = ra(Dc); return { ok: true, p: l(Ec, n(Fc, lc)), d: Fc, base: Ec }; }
if (ic.r === "topo") return { ok: true, p: Ec, d: null, y: d(Cc.y, 0) };
return { ok: true, p: Ec, d: null };
}
var Gc = hc.eixo[mc];
if (Gc) {
var Hc = [d(Gc.x0, 0), d(Gc.z0, 0)], Ic = q([d(Gc.x1, 0) - Hc[0], d(Gc.z1, 0) - Hc[1]]); if (!Ic) return { ok: false };
return { ok: true, p: l(Hc, n(Ic, lc)), d: Ic, base: Hc };
}
var Jc = hc.cobertura[mc];
if (Jc && ic.r === "plano") {
var Kc = b(Jc.planos)[Math.round(d(ic.i, 0))]; if (!Kc) return { ok: false };
var Lc = d(Kc.rotX, 0), Mc = n(ra(d(Kc.rotY, 0)), Lc >= 0 ? 1 : -1);
return { ok: true, p: kc || [d(Kc.cx, 0), d(Kc.cz, 0)], d: null, incl: c(Jc.inclinacao) ? Jc.inclinacao : Math.tan(Math.abs(Lc)) * 100, desce: Mc };
}
var Nc = hc.anot[mc];
if (Nc && Nc.tipo === "linha") {
if (Nc.arco) {
var Oc = Nc.arco; return { ok: true, p: [d(Oc.cx, 0), d(Oc.cy, 0)], d: null, c: [d(Oc.cx, 0), d(Oc.cy, 0)], r: d(Oc.r, 0), a0: d(Oc.a0, 0), a1: d(Oc.a1, 0), circulo: !(c(Oc.a0) && c(Oc.a1)) };
}
var Pc = b(Nc.pts), Qc = Math.round(d(ic.i, 0)); if (!Pc[Qc] || !Pc[Qc + 1]) return { ok: false };
var Rc = [Pc[Qc].x, Pc[Qc].y], Sc = q(m([Pc[Qc + 1].x, Pc[Qc + 1].y], Rc)); if (!Sc) return { ok: false };
return { ok: true, p: l(Rc, n(Sc, lc)), d: Sc, base: Rc };
}
return { ok: false, orfa: true };
}
function ya(hc, ic, jc, kc) {
var lc = ic[0] * kc[1] - ic[1] * kc[0]; if (Math.abs(lc) < 1e-9) return null;
var mc = ((jc[0] - hc[0]) * kc[1] - (jc[1] - hc[1]) * kc[0]) / lc;
return l(hc, n(ic, mc));
}
function za(hc, ic, jc) {
var kc = b(ic.refs).map(function (Lc) { return xa(hc, Lc, jc); });
if (!kc.length || kc.some(function (Lc) { return !Lc.ok; })) return { ok: false, orfa: kc.some(function (Lc) { return Lc.orfa; }) };
var lc = ic.cota;
if (lc === "linear" || lc === "alinhada" || lc === "coordenada") {
if (kc.length < 2) return { ok: false };
var mc = null;
if (ic.orient === "h") mc = [1, 0]; else if (ic.orient === "v") mc = [0, 1];
else if (ic.dirMed && c(+ic.dirMed.x) && c(+ic.dirMed.y)) mc = q([+ic.dirMed.x, +ic.dirMed.y]);
if (!mc && lc !== "linear") {
for (var nc = 0; nc < kc.length && !mc; nc++) if (kc[nc].d) mc = r(kc[nc].d);
if (!mc) mc = q(m(kc[kc.length - 1].p, kc[0].p));
if (!mc && ic.dir) mc = q([d(ic.dir.x, 1), d(ic.dir.y, 0)]);
}
if (!mc) mc = [1, 0];
if (o(m(kc[kc.length - 1].p, kc[0].p), mc) < 0) mc = n(mc, -1);
var oc = r(mc), pc = kc.map(function (Lc) { return o(Lc.p, mc); });
var qc = [];
if (lc === "coordenada") {
for (var rc = 0; rc < pc.length; rc++) qc.push({ valor: f(Math.abs(pc[rc] - pc[0])) });
var sc = 0; qc.forEach(function (Lc) { if (Lc.valor > sc) sc = Lc.valor; });
return { ok: true, tipo: lc, valor: sc, total: sc, segs: qc, eqOk: true,
geo: { n: mc, t: oc, ts: pc, lineT: o(kc[0].p, oc) + d(ic.off, 0.6), pts: kc.map(function (Lc) { return Lc.p; }) } };
}
for (var tc = 0; tc + 1 < pc.length; tc++) qc.push({ valor: f(Math.abs(pc[tc + 1] - pc[tc])) });
var uc = f(Math.abs(pc[pc.length - 1] - pc[0]));
var vc = qc.length >= 2 ? qc.every(function (Lc) { return Math.abs(Lc.valor - qc[0].valor) < 0.0005; }) : true;
var wc = o(kc[0].p, oc) + d(ic.off, 0.6);
return { ok: true, tipo: lc, valor: qc.length === 1 ? qc[0].valor : uc, total: uc, segs: qc, eqOk: vc,
geo: { n: mc, t: oc, ts: pc, lineT: wc, pts: kc.map(function (Lc) { return Lc.p; }) } };
}
if (lc === "angular") {
if (kc.length < 2 || !kc[0].d || !kc[1].d) return { ok: false };
var xc = ya(kc[0].p, kc[0].d, kc[1].p, kc[1].d); if (!xc) return { ok: false, paralelas: true };
var yc = q(m(kc[0].p, xc)) || kc[0].d, zc = q(m(kc[1].p, xc)) || kc[1].d;
var Ac = Math.acos(Math.max(-1, Math.min(1, o(yc, zc)))) * 180 / Math.PI;
return { ok: true, tipo: lc, valor: f(Ac), total: f(Ac), segs: [{ valor: f(Ac) }], eqOk: true, geo: { O: xc, v1: yc, v2: zc, raio: Math.max(0.05, d(ic.off, 0.8)) } };
}
if (lc === "radial" || lc === "diametro" || lc === "arco") {
var Bc = kc[0]; if (!Bc.c || !(Bc.r > 0)) return { ok: false };
var Cc = d(ic.ang, Math.PI / 4), Dc;
if (lc === "radial") Dc = Bc.r; else if (lc === "diametro") Dc = 2 * Bc.r;
else { if (!c(Bc.a0) || !c(Bc.a1)) return { ok: false }; var Ec = Bc.a1 - Bc.a0; while (Ec < 0) Ec += 2 * Math.PI; Dc = Bc.r * Ec; }
return { ok: true, tipo: lc, valor: f(Dc), total: f(Dc), segs: [{ valor: f(Dc) }], eqOk: true, geo: { c: Bc.c, r: Bc.r, ang: Cc, a0: Bc.a0, a1: Bc.a1, off: d(ic.off, 0.3) } };
}
if (lc === "elevacao") {
var Fc = kc[0], Gc = null;
if (c(Fc.y)) Gc = Fc.y;
else if (jc.corte) Gc = -Fc.p[1];
else if (c(jc.nivelY)) Gc = jc.nivelY;
if (!c(Gc)) return { ok: false };
return { ok: true, tipo: lc, valor: f(Gc), total: f(Gc), segs: [{ valor: f(Gc) }], eqOk: true, geo: { p: Fc.p } };
}
if (lc === "inclinacao") {
var Hc = kc[0], Ic = null, Jc = null;
if (c(Hc.incl)) { Ic = Hc.incl; Jc = Hc.desce; }
else if (kc.length >= 2) {
var Kc = m(kc[1].p, kc[0].p);
if (jc.corte && Math.abs(Kc[0]) > 1e-6) { Ic = Math.abs(Kc[1] / Kc[0]) * 100; Jc = q(Kc[1] > 0 ? Kc : n(Kc, -1)); Hc = { p: n(l(kc[0].p, kc[1].p), 0.5) }; }
else if (!jc.corte && c(kc[0].y) && c(kc[1].y) && p(Kc) > 1e-6) { Ic = Math.abs(kc[1].y - kc[0].y) / p(Kc) * 100; Jc = q(kc[1].y <= kc[0].y ? Kc : n(Kc, -1)); Hc = { p: n(l(kc[0].p, kc[1].p), 0.5) }; }
} else if (c(+ic.inclManual)) { Ic = +ic.inclManual; Jc = q([d(ic.dir && ic.dir.x, 1), d(ic.dir && ic.dir.y, 0)]); }
if (!c(Ic)) return { ok: false };
return { ok: true, tipo: lc, valor: f(Ic), total: f(Ic), segs: [{ valor: f(Ic) }], eqOk: true, geo: { p: Hc.p, desce: Jc || [1, 0] } };
}
return { ok: false };
}
function Aa(hc) {
if (!hc.ext.anot7) hc.ext.anot7 = { itens: {}, ordem: [], revs: {}, ordemR: [], tipos: { cota: {}, texto: {} }, ordemT: [], estilos: {}, ordemEst: [], padroes: {}, ordemPad: [] };
return hc.ext.anot7;
}
function Ba(hc, ic) { return Array.isArray(hc) && hc.length >= (ic || 1) && hc.every(function (jc) { return !!jc && c(+jc.x) && c(+jc.y); }); }
function Ca(hc) { return Array.isArray(hc) && hc.length >= 1 && hc.length <= 60 && hc.every(function (ic) { return !!ic && typeof ic === "object" && !Array.isArray(ic) && (ic.el != null || (c(+ic.x) && c(+ic.y))); }); }
function Da(hc) {
if (!hc || hc.id == null || typeof hc.vista !== "string" || !hc.vista || !ba[hc.tipo]) return false;
switch (hc.tipo) {
case "cota": return !!ca[hc.cota] && Ca(hc.refs) && (hc.off == null || c(+hc.off)) &&
(hc.cota === "linear" || hc.cota === "alinhada" || hc.cota === "angular" || hc.cota === "coordenada" ? hc.refs.length >= 2 : true);
case "texto": return c(+hc.x) && c(+hc.y) && String(hc.texto || "").trim().length > 0;
case "simbolo": return c(+hc.x) && c(+hc.y) && !!$[hc.simbolo];
case "nivelCota": return c(+hc.x) && c(+hc.y) && c(+hc.cotaZ) && Math.abs(+hc.cotaZ) < 1e4;
case "notaChave": return c(+hc.x) && c(+hc.y) && String(hc.chave || "").trim().length > 0;
case "nuvem": return Ba(hc.pts, 3) && hc.revisao != null && hc.revisao !== "";
case "linha": return hc.arco ? (c(+hc.arco.cx) && c(+hc.arco.cy) && +hc.arco.r > 0) : Ba(hc.pts, 2);
case "regiao": return Ba(hc.pts, 3);
case "componente": return c(+hc.x) && c(+hc.y) && !!aa[hc.comp];
case "legenda": return c(+hc.x) && c(+hc.y);
}
return false;
}
function Ea(hc) {
var ic = g(hc); delete ic.op;
if (ic.texto != null) ic.texto = String(ic.texto).slice(0, 2000);
if (ic.chave != null) ic.chave = String(ic.chave).slice(0, 20);
return ic;
}
function Fa(hc) {
if (!hc || !da[hc.op]) return undefined;
if (hc.op === "anot2d") return Da(hc);
if (hc.op === "anot2dAjustar") return hc.id != null && !!hc.campos && typeof hc.campos === "object" && !Array.isArray(hc.campos) &&
Object.keys(hc.campos).length > 0 && Object.keys(hc.campos).every(function (ic) { return ea[ic]; }) &&
(hc.campos.refs == null || Ca(hc.campos.refs)) && (hc.campos.pts == null || Ba(hc.campos.pts, 2)) &&
(hc.campos.cor == null || hc.campos.cor === "" || /^#[0-9a-fA-F]{6}$/.test(String(hc.campos.cor)));
if (hc.op === "anot2dTipo") return hc.id != null && (hc.cat === "cota" || hc.cat === "texto") && (hc.remover === true || String(hc.nome || "").trim().length > 0) &&
(hc.valores == null || (typeof hc.valores === "object" && !Array.isArray(hc.valores)));
if (hc.op === "anot2dEstilo") {
if (typeof hc.id !== "string" || !S.test(hc.id)) return false;
if (hc.remover === true) return true;
return T(hc.nome).length > 0 && !!u[Math.round(d(hc.pena, 0))] && (hc.cor == null || hc.cor === "" || /^#[0-9a-fA-F]{6}$/.test(String(hc.cor))) &&
(hc.padrao == null || (typeof hc.padrao === "string" && S.test(hc.padrao)));
}
if (hc.op === "anot2dPadrao") {
if (typeof hc.id !== "string" || !S.test(hc.id)) return false;
if (hc.remover === true) return true;
return T(hc.nome).length > 0 && Array.isArray(hc.mm) && hc.mm.length >= 2 && hc.mm.length <= 12 && hc.mm.length % 2 === 0 &&
hc.mm.every(function (ic) { return typeof ic === "number" && isFinite(ic) && ic >= 0.05 && ic <= 60; });
}
if (hc.op === "revisao") return hc.id != null && String(hc.numero || "").trim().length > 0;
return undefined;
}
function Ga(hc, ic) {
if (!hc || !hc.op) return false;
var jc = ic.ext.anot7;
if (hc.op === "anot2d") {
if (!Da(hc)) return false;
jc = Aa(ic);
jc.itens[hc.id] = Ea(hc); jc.itens[hc.id].id = hc.id;
if (jc.ordem.indexOf(hc.id) < 0) jc.ordem.push(hc.id);
return true;
}
if (hc.op === "anot2dAjustar") {
if (!jc || !jc.itens[hc.id] || Fa(hc) !== true) return false;
var kc = jc.itens[hc.id], lc = g(kc);
Object.keys(hc.campos).forEach(function (zc) { lc[zc] = g(hc.campos[zc]); });
if (!Da(lc)) return false;
jc.itens[hc.id] = lc;
return true;
}
if (hc.op === "anot2dEstilo" || hc.op === "anot2dPadrao") {
if (Fa(hc) !== true) return false;
jc = Aa(ic);
var mc = hc.op === "anot2dEstilo", nc = mc ? jc.estilos : jc.padroes, oc = mc ? jc.ordemEst : jc.ordemPad;
if (hc.remover === true) { if (!nc[hc.id]) return false; delete nc[hc.id]; oc.splice(oc.indexOf(hc.id), 1); return true; }
var pc = T(hc.nome).toLowerCase(), qc = false;
(mc ? Object.keys(M).map(function (zc) { return { id: zc, nome: zc }; }) : O).forEach(function (zc) { if (zc.id !== hc.id && zc.nome.toLowerCase() === pc) qc = true; });
oc.forEach(function (zc) { if (zc !== hc.id && nc[zc].nome.toLowerCase() === pc) qc = true; });
if (qc) return false;
if (mc) nc[hc.id] = { id: hc.id, nome: T(hc.nome), pena: Math.round(d(hc.pena, 1)), cor: hc.cor || "", padrao: hc.padrao || "continua" };
else nc[hc.id] = { id: hc.id, nome: T(hc.nome), mm: hc.mm.map(function (zc) { return e(zc); }) };
if (oc.indexOf(hc.id) < 0) oc.push(hc.id);
return true;
}
if (hc.op === "anot2dTipo" && hc.remover === true) {
if (Fa(hc) !== true || !jc || !jc.tipos[hc.cat] || !jc.tipos[hc.cat][hc.id]) return false;
delete jc.tipos[hc.cat][hc.id]; var rc = jc.ordemT.indexOf(hc.cat + ":" + hc.id); if (rc >= 0) jc.ordemT.splice(rc, 1);
return true;
}
if (hc.op === "anot2dTipo") {
if (Fa(hc) !== true) return false;
jc = Aa(ic);
var sc = hc.cat === "cota" ? A : I;
var tc = jc.tipos[hc.cat][hc.base] || ia(sc, hc.base) || jc.tipos[hc.cat][hc.id] || ia(sc, hc.id) || sc[hc.cat === "cota" ? 0 : 1];
var uc = g(tc); uc.id = String(hc.id); uc.nome = String(hc.nome).trim().slice(0, 80); uc.ra = false;
Object.keys(hc.valores || {}).forEach(function (zc) { if (zc !== "id" && zc !== "estilo" && zc !== "ra") uc[zc] = g(hc.valores[zc]); });
if (ia(sc, uc.id)) uc.id = uc.id + "-p";
jc.tipos[hc.cat][uc.id] = uc; if (jc.ordemT.indexOf(hc.cat + ":" + uc.id) < 0) jc.ordemT.push(hc.cat + ":" + uc.id);
return true;
}
if (hc.op === "revisao") {
if (Fa(hc) !== true) return false;
jc = Aa(ic);
jc.revs[hc.id] = { id: hc.id, numero: String(hc.numero).trim().slice(0, 12), data: h(hc.data).slice(0, 20), descricao: h(hc.descricao).slice(0, 300), emitidoPor: h(hc.emitidoPor).slice(0, 80) };
if (jc.ordemR.indexOf(hc.id) < 0) jc.ordemR.push(hc.id);
return true;
}
if (hc.op === "mover" && jc && jc.itens[hc.id]) {
var vc = d(hc.dx, 0), wc = d(hc.dy, 0), xc = jc.itens[hc.id];
if (!vc && !wc) return true;
["x", "lx"].forEach(function (zc) { if (c(+xc[zc])) xc[zc] = f(+xc[zc] + vc); });
["y", "ly"].forEach(function (zc) { if (c(+xc[zc])) xc[zc] = f(+xc[zc] + wc); });
b(xc.pts).forEach(function (zc) { zc.x = f(+zc.x + vc); zc.y = f(+zc.y + wc); });
if (xc.arco) { xc.arco.cx = f(+xc.arco.cx + vc); xc.arco.cy = f(+xc.arco.cy + wc); }
b(xc.refs).forEach(function (zc) { if (zc.el == null || zc.el === "") { if (c(+zc.x)) zc.x = f(+zc.x + vc); if (c(+zc.y)) zc.y = f(+zc.y + wc); } });
return true;
}
if (hc.op === "apagar" && jc && jc.itens[hc.id]) {
delete jc.itens[hc.id]; jc.ordem.splice(jc.ordem.indexOf(hc.id), 1); return true;
}
if (hc.op === "apagar" && jc && jc.revs[hc.id]) {
var yc = jc.ordem.some(function (zc) { var Ac = jc.itens[zc]; return Ac && Ac.tipo === "nuvem" && String(Ac.revisao) === String(hc.id); });
if (yc) return false;
delete jc.revs[hc.id]; jc.ordemR.splice(jc.ordemR.indexOf(hc.id), 1); return true;
}
return false;
}
function Ha(hc, ic) {
var jc = parseInt(String(hc.numero).replace(/\D+/g, ""), 10), kc = parseInt(String(ic.numero).replace(/\D+/g, ""), 10);
if (isFinite(jc) && isFinite(kc) && jc !== kc) return jc - kc;
return String(hc.numero) < String(ic.numero) ? -1 : String(hc.numero) > String(ic.numero) ? 1 : 0;
}
function Ia(hc, ic) {
var jc = hc.ext.anot7; if (!jc) return;
var kc = { cota: [], texto: [] };
jc.ordemT.forEach(function (pc) { var qc = pc.split(":"), rc = qc.shift(), sc = qc.join(":"); if (jc.tipos[rc] && jc.tipos[rc][sc]) kc[rc].push(jc.tipos[rc][sc]); });
var lc = jc.ordem.map(function (pc) { return jc.itens[pc]; });
var mc = jc.ordemR.map(function (pc) { return g(jc.revs[pc]); }).sort(Ha);
var nc = { itens: lc, revisoes: mc, tipos: kc, violadas: [], orfas: [],
estilos: b(jc.ordemEst).map(function (pc) { return g(jc.estilos[pc]); }), padroes: b(jc.ordemPad).map(function (pc) { return g(jc.padroes[pc]); }) };
ic.anot2d = nc;
var oc = sa(ic);
lc.forEach(function (pc) {
if (pc.tipo !== "cota") return;
var qc = za(oc, pc, { corte: /^d2c-/.test(pc.vista), vista: pc.vista, proj: ua(pc.vista) });
pc.calc = qc.ok ? { valor: qc.valor, total: qc.total, segs: qc.segs.map(function (rc) { return rc.valor; }), eqOk: qc.eqOk } : { erro: true, orfa: !!qc.orfa };
if (!qc.ok && qc.orfa) nc.orfas.push(pc.id);
if (qc.ok && pc.travada && c(+pc.valorTravado) && Math.abs(qc.valor - +pc.valorTravado) > 0.0005)
nc.violadas.push({ id: pc.id, valor: qc.valor, travado: +pc.valorTravado, motivo: "travada" });
if (qc.ok && pc.eq && !qc.eqOk) nc.violadas.push({ id: pc.id, valor: qc.valor, motivo: "igualdade" });
});
mc.forEach(function (pc) {
var qc = {}, rc = 0;
lc.forEach(function (sc) { if (sc.tipo === "nuvem" && String(sc.revisao) === String(pc.id)) { rc++; qc[sc.vista] = 1; } });
pc.nuvens = rc; pc.vistas = Object.keys(qc);
});
}
var Ja = null;
function Ka(hc) {
if (!hc || typeof hc.estender !== "function") return false;
Ja = hc;
hc.estender({ nome: "anotacaoP7", aplicar: Ga, fim: Ia, valida: Fa });
return true;
}
function La(hc) { try { var ic = a.BimModeloVista; return ic && ic.raizAnotacao ? ic.raizAnotacao(hc) : hc; } catch (jc) { return hc; } }
function Ma(hc, ic) {
var jc = hc && hc.anot2d, kc = La(ic), lc = b(jc && jc.itens).filter(function (oc) { return oc && oc.vista === kc; }), mc = a.BimAnotDerivadas;
if (mc) { var nc = b(mc(hc, kc)); if (nc.length) lc = lc.concat(nc); }
return lc;
}
function Na(hc, ic) {
var jc = hc && hc.anot2d; var kc = b(jc && jc.itens); for (var lc = 0; lc < kc.length; lc++) if (String(kc[lc].id) === String(ic)) return kc[lc];
var mc = a.BimAnotDerivadas; if (mc && String(ic).indexOf("di|") === 0) { var nc = b(mc(hc, String(ic).split("|")[1])); for (var oc = 0; oc < nc.length; oc++) if (nc[oc].id === ic) return nc[oc]; }
return null;
}
function Oa(hc) { var ic = hc && hc.anot2d; return b(ic && ic.revisoes).map(g); }
function Pa(hc) { var ic = Oa(hc); return ic.length ? ic[ic.length - 1] : null; }
function Qa(hc) {
var ic = 0; Oa(hc).forEach(function (kc) { var lc = parseInt(String(kc.numero).replace(/\D+/g, ""), 10); if (isFinite(lc) && lc > ic) ic = lc; });
var jc = Oa(hc).length ? ic + 1 : 1;
return "R" + (jc < 10 ? "0" : "") + jc;
}
function Ra(hc) { var ic = hc && hc.anot2d; return b(ic && ic.violadas).map(g); }
function Sa(hc, ic, jc) {
var kc = m(jc, ic), lc = o(kc, kc); if (lc < 1e-12) return p(m(hc, ic));
var mc = Math.max(0, Math.min(1, o(m(hc, ic), kc) / lc)); return p(m(hc, l(ic, n(kc, mc))));
}
function Ta(hc, ic) {
var jc = [d(ic.cx, 0), d(ic.cz, 0)], kc = d(ic.rotY, 0), lc = qa(kc), mc = ra(kc), nc = m(hc, jc);
return Math.abs(o(nc, lc)) <= d(ic.comprimento, 0) / 2 + 1e-9 && Math.abs(o(nc, mc)) <= d(ic.espessura, 0) / 2 + 1e-9;
}
function Ua(hc, ic) {
var jc = false;
for (var kc = 0, lc = ic.length - 1; kc < ic.length; lc = kc++) {
var mc = ic[kc], nc = ic[lc];
if (((mc[1] > hc[1]) !== (nc[1] > hc[1])) && (hc[0] < (nc[0] - mc[0]) * (hc[1] - mc[1]) / (nc[1] - mc[1]) + mc[0])) jc = !jc;
}
return jc;
}
function Va(hc, ic, jc, kc, lc, mc, nc) {
var oc = null, pc = sa(hc);
var qc = /^d2c-/.test(String(lc == null ? "" : lc));
var rc = mc === "face" ? { eixo: 1, centro: 1 } : mc === "eixo" ? { "face+": 1, "face-": 1, fim0: 1, fim1: 1, aresta: 1 } : {};
function sc(xc, yc, zc) { if (rc[xc.r] && xc.el != null && !(pc.eixo[xc.el])) return; if (yc <= jc && (!oc || yc < oc.dist - 1e-9)) oc = { ref: xc, dist: yc, rotulo: zc }; }
function tc(xc, yc) { return f(o(m(ic, xc), yc)); }
var uc = { x: f(ic[0]), y: f(ic[1]) };
if (qc && (kc === "topo" || kc === "plano")) return null;
if (kc === "topo") {
var vc = null;
b(hc && hc.caixas).forEach(function (xc) {
if (!xc || (xc.tipo !== "laje" && xc.tipo !== "pilar" && xc.tipo !== "viga" && xc.tipo !== "parede")) return;
var yc = xc.contorno ? Ua(ic, xc.contorno.map(function (Ac) { return [Ac.x, Ac.z]; })) : Ta(ic, xc);
if (!yc) return;
var zc = d(xc.cy, 0) + d(xc.altura, 0) / 2;
if (nc && c(+nc.yMax) && zc > +nc.yMax + 1e-6) return;
if (!vc || zc > vc.top) vc = { c: xc, top: zc };
});
if (vc) return { ref: { el: vc.c.id, r: "topo", x: uc.x, y: uc.y }, dist: 0, rotulo: "topo da " + (vc.c.tipo || "peça") };
return { ref: { r: "nivel", x: uc.x, y: uc.y }, dist: 0, rotulo: "nível da vista" };
}
if (kc === "plano") {
var wc = null;
b(hc && hc.coberturas).forEach(function (xc) {
b(xc.planos).forEach(function (yc, zc) {
var Ac = { cx: yc.cx, cz: yc.cz, rotY: yc.rotY, comprimento: yc.comprimento, espessura: d(yc.largura, 0) * Math.cos(d(yc.rotX, 0)) };
if (Ta(ic, Ac)) wc = { ref: { el: xc.id, r: "plano", i: zc, x: uc.x, y: uc.y }, dist: 0, rotulo: "água " + (zc + 1) + " da cobertura" };
});
});
if (!wc) b(hc && hc.caixas).forEach(function (xc) {
if (!xc || xc.tipo !== "rampa" || !xc.rampa) return;
var yc = d(xc.rampa.calc && xc.rampa.calc.comprimentoSegmento, 0);
b(xc.rampa.lances).forEach(function (zc, Ac) {
var Bc = [Math.cos(d(zc.ang, 0)), Math.sin(d(zc.ang, 0))], Cc = m(ic, [d(zc.x, 0), d(zc.z, 0)]), Dc = o(Cc, Bc), Ec = o(Cc, [-Bc[1], Bc[0]]);
var Fc = yc > 0 ? yc : Math.max.apply(null, b(zc.perfil).map(function (Gc) { return d(Gc.u, 0); }).concat([0]));
if (Dc >= -1e-9 && Dc <= Fc + 1e-9 && Math.abs(Ec) <= d(zc.largura, 1.2) / 2 + 1e-9) wc = { ref: { el: xc.id, r: "rampa", i: Ac, x: uc.x, y: uc.y }, dist: 0, rotulo: "rampa (segmento " + (Ac + 1) + ")" };
});
});
return wc;
}
b(hc && hc.caixas).forEach(function (xc) {
if (!xc || xc.id == null || qc) return;
var yc = va(xc);
if (yc) {
var zc = [d(xc.cx, 0), d(xc.cz, 0)], Ac = Math.abs(p(m(ic, zc)) - yc);
if (kc === "circulo") sc({ el: xc.id, r: "contorno", x: uc.x, y: uc.y }, Ac, "contorno do pilar");
else sc({ el: xc.id, r: "centro", x: uc.x, y: uc.y }, p(m(ic, zc)), "centro do pilar");
return;
}
if (xc.arco) {
var Bc = kc === "circulo" ? i("BimCurva", "./bimcurva.js") : null;
if (Bc) ["face+", "face-", "eixo"].forEach(function (Mc) { var Nc = Bc.refArco(xc, Mc); if (Nc) sc({ el: xc.id, r: Mc, x: uc.x, y: uc.y }, Math.abs(p(m(ic, Nc.c)) - Nc.r) * (Mc === "eixo" ? 1.6 : 1), (Mc === "eixo" ? "eixo" : "face") + " da parede curva"); });
return;
}
if (kc === "circulo") return;
if (Array.isArray(xc.contorno) && xc.contorno.length >= 3) {
xc.contorno.forEach(function (Mc, Nc) {
var Oc = [Mc.x, Mc.z], Pc = [xc.contorno[(Nc + 1) % xc.contorno.length].x, xc.contorno[(Nc + 1) % xc.contorno.length].z], Qc = q(m(Pc, Oc)); if (!Qc) return;
sc({ el: xc.id, r: "aresta", i: Nc, s: tc(Oc, Qc), x: uc.x, y: uc.y }, Sa(ic, Oc, Pc), "aresta da laje");
});
return;
}
var Cc = [d(xc.cx, 0), d(xc.cz, 0)], Dc = d(xc.rotY, 0), Ec = qa(Dc), Fc = ra(Dc), Gc = d(xc.comprimento, 0), Hc = d(xc.espessura, 0);
var Ic = xc.tipo === "parede" ? "parede" : (xc.tipo || "peça");
var Jc = xc.tipo === "laje" ? 2 : 1;
[["face+", Hc / 2], ["face-", -Hc / 2]].forEach(function (Mc) {
var Nc = l(Cc, n(Fc, Mc[1])), Oc = l(Nc, n(Ec, -Gc / 2)), Pc = l(Nc, n(Ec, Gc / 2));
sc({ el: xc.id, r: Mc[0], s: tc(Nc, Ec), x: uc.x, y: uc.y }, Sa(ic, Oc, Pc) * Jc, (xc.tipo === "laje" ? "borda da " : "face da ") + Ic);
});
[["fim0", -Gc / 2], ["fim1", Gc / 2]].forEach(function (Mc) {
var Nc = l(Cc, n(Ec, Mc[1])), Oc = l(Nc, n(Fc, -Hc / 2)), Pc = l(Nc, n(Fc, Hc / 2));
sc({ el: xc.id, r: Mc[0], s: tc(Nc, Fc), x: uc.x, y: uc.y }, Sa(ic, Oc, Pc) * Jc, (xc.tipo === "laje" ? "borda da " : "ponta da ") + Ic);
});
if (xc.tipo === "parede" || xc.tipo === "viga") {
var Kc = l(Cc, n(Ec, -Gc / 2)), Lc = l(Cc, n(Ec, Gc / 2));
sc({ el: xc.id, r: "eixo", s: tc(Cc, Ec), x: uc.x, y: uc.y }, Sa(ic, Kc, Lc) * 1.6, "eixo da " + Ic);
}
});
if (kc !== "circulo" && !qc) {
b(hc && hc.familias).forEach(function (xc) {
if (!xc || xc.id == null) return;
var yc = [d(xc.x, 0), d(xc.z, 0)], zc = ra(d(xc.rotY, 0));
sc({ el: xc.id, r: "centro", s: tc(yc, zc), x: uc.x, y: uc.y }, p(m(ic, yc)) * 1.2, "centro da " + (xc.host ? "abertura" : "família"));
});
b(hc && hc.eixos).forEach(function (xc) {
var yc = [d(xc.x0, 0), d(xc.z0, 0)], zc = [d(xc.x1, 0), d(xc.z1, 0)], Ac = q(m(zc, yc)); if (!Ac) return;
sc({ el: xc.id, r: "eixo", s: tc(yc, Ac), x: uc.x, y: uc.y }, Sa(ic, yc, zc), "eixo " + (xc.nome || ""));
});
}
Ma(hc, lc).forEach(function (xc) {
if (xc.tipo !== "linha") return;
if (xc.arco) {
var yc = xc.arco, zc = Math.abs(p(m(ic, [d(yc.cx, 0), d(yc.cy, 0)])) - d(yc.r, 0));
if (kc === "circulo") sc({ el: xc.id, r: "arco", x: uc.x, y: uc.y }, zc, "arco de detalhe");
return;
}
if (kc === "circulo") return;
var Ac = b(xc.pts);
for (var Bc = 0; Bc + 1 < Ac.length; Bc++) {
var Cc = [Ac[Bc].x, Ac[Bc].y], Dc = [Ac[Bc + 1].x, Ac[Bc + 1].y], Ec = q(m(Dc, Cc)); if (!Ec) continue;
sc({ el: xc.id, r: "seg", i: Bc, s: tc(Cc, Ec), x: uc.x, y: uc.y }, Sa(ic, Cc, Dc), "linha de detalhe");
}
});
return oc;
}
function Wa(hc) {
var ic = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "cota", cota: hc.cota || "alinhada", refs: g(b(hc.refs)), off: e(d(hc.off, 0.6)) };
if (hc.tipoCota) ic.tipoCota = hc.tipoCota;
if (hc.orient === "h" || hc.orient === "v") ic.orient = hc.orient;
if (hc.prefixo) ic.prefixo = String(hc.prefixo); if (hc.sufixo) ic.sufixo = String(hc.sufixo);
if (hc.eq) ic.eq = true;
if (c(+hc.ang)) ic.ang = e(+hc.ang);
if (c(+hc.lx) && c(+hc.ly)) { ic.lx = e(+hc.lx); ic.ly = e(+hc.ly); }
if (hc.dir) ic.dir = { x: f(d(hc.dir.x, 1)), y: f(d(hc.dir.y, 0)) };
if (c(+hc.inclManual)) ic.inclManual = +hc.inclManual;
if (hc.dirMed && c(+hc.dirMed.x) && c(+hc.dirMed.y)) ic.dirMed = { x: f(+hc.dirMed.x), y: f(+hc.dirMed.y) };
if (hc.txt != null && hc.txt !== "") ic.txt = String(hc.txt).slice(0, 120);
if (hc.unidade === "m" || hc.unidade === "cm" || hc.unidade === "mm") ic.unidade = hc.unidade;
if (c(+hc.casas) && hc.casas !== "" && hc.casas != null) ic.casas = Math.max(0, Math.min(4, Math.round(+hc.casas)));
if (hc.graus) ic.graus = true;
if (hc.auto) ic.auto = String(hc.auto).slice(0, 30);
return Da(ic) ? { ok: true, op: ic } : { ok: false, motivo: "Cota incompleta: faltam referências." };
}
function Xa(hc, ic, jc, kc) {
var lc = za(sa(hc), ic, kc || {}); if (!lc.ok) return d(ic.off, 0.6);
if (lc.geo && lc.geo.t) return e(o(jc, lc.geo.t) - o(lc.geo.pts[0], lc.geo.t));
if (lc.geo && lc.geo.O) return e(Math.max(0.05, p(m(jc, lc.geo.O))));
if (lc.geo && lc.geo.c) return e(p(m(jc, lc.geo.c)) - lc.geo.r);
return d(ic.off, 0.6);
}
function Ya(hc) {
var ic = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "texto", x: e(+hc.x), y: e(+hc.y), texto: String(hc.texto || "").trim(), tipoTexto: hc.tipoTexto || "t25" };
if (hc.comLider && c(+hc.lx) && c(+hc.ly)) { ic.comLider = true; ic.lx = e(+hc.lx); ic.ly = e(+hc.ly); }
if (hc.alinhH) ic.alinhH = hc.alinhH; if (c(+hc.rot)) ic.rot = e(+hc.rot);
if (hc.cot === "o" || hc.cot === "d") ic.cot = hc.cot;
return Da(ic) ? { ok: true, op: ic } : { ok: false, motivo: "Escreva o texto." };
}
function Za(hc) {
var ic = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "simbolo", x: e(+hc.x), y: e(+hc.y), simbolo: hc.simbolo || "norte", rot: e(d(hc.rot, 0)) };
return Da(ic) ? { ok: true, op: ic } : { ok: false, motivo: "Símbolo desconhecido." };
}
function _a(hc) {
var ic = String(hc.cotaZ == null ? "" : hc.cotaZ).trim(), jc = ic === "" ? NaN : Number(ic.replace(",", "."));
var kc = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "nivelCota", x: e(+hc.x), y: e(+hc.y), nomeNivel: String(hc.nomeNivel == null ? "Nível" : hc.nomeNivel).trim().slice(0, 40), cotaZ: isFinite(jc) ? e(jc) : NaN, lado: hc.lado === "esq" ? "esq" : "dir" };
if (hc.auto) kc.auto = true;
return Da(kc) ? { ok: true, op: kc } : { ok: false, motivo: "Informe a cota do nível (em metros, ex.: 3,00)." };
}
function $a(hc) {
var ic = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "notaChave", x: e(+hc.x), y: e(+hc.y), chave: String(hc.chave || "").trim(), texto: String(hc.texto || "").trim() };
if (c(+hc.lx) && c(+hc.ly)) { ic.comLider = true; ic.lx = e(+hc.lx); ic.ly = e(+hc.ly); }
return Da(ic) ? { ok: true, op: ic } : { ok: false, motivo: "A nota-chave precisa da chave (ex.: 02.01)." };
}
function ab(hc) {
var ic = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "nuvem", pts: b(hc.pts).map(function (jc) { return { x: e(+jc.x), y: e(+jc.y) }; }), revisao: hc.revisao };
return Da(ic) ? { ok: true, op: ic } : { ok: false, motivo: "A nuvem precisa de 3 pontos e de uma revisão." };
}
function bb(hc, ic) {
var jc = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "linha", estilo: (M[hc.estilo] || (ic && X(ic)[hc.estilo])) ? hc.estilo : "<Linhas finas>" };
if (hc.arco) jc.arco = { cx: e(+hc.arco.cx), cy: e(+hc.arco.cy), r: e(+hc.arco.r), a0: c(+hc.arco.a0) ? f(+hc.arco.a0) : undefined, a1: c(+hc.arco.a1) ? f(+hc.arco.a1) : undefined };
else jc.pts = b(hc.pts).map(function (kc) { return { x: e(+kc.x), y: e(+kc.y) }; });
if (jc.arco) { if (jc.arco.a0 === undefined) delete jc.arco.a0; if (jc.arco.a1 === undefined) delete jc.arco.a1; }
return Da(jc) ? { ok: true, op: jc } : { ok: false, motivo: "A linha precisa de 2 pontos." };
}
function cb(hc, ic) {
var jc = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "regiao", pts: b(hc.pts).map(function (kc) { return { x: e(+kc.x), y: e(+kc.y) }; }),
mascara: !!hc.mascara, padrao: hc.mascara ? null : (N[hc.padrao] ? hc.padrao : "Diagonal ascendente"),
estilo: (M[hc.estilo] || (ic && X(ic)[hc.estilo])) ? hc.estilo : (hc.mascara ? "<Linhas invisíveis>" : "<Linhas finas>") };
if (jc.padrao == null) delete jc.padrao;
return Da(jc) ? { ok: true, op: jc } : { ok: false, motivo: "A região precisa de 3 pontos." };
}
function db(hc) {
var ic = aa[hc.comp];
var jc = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "componente", comp: hc.comp, x: e(+hc.x), y: e(+hc.y), rot: e(d(hc.rot, 0)),
larg: e(d(hc.larg, ic ? ic.larg : 0.2)), alt: e(d(hc.alt, ic ? ic.alt : 0.1)) };
return Da(jc) ? { ok: true, op: jc } : { ok: false, motivo: "Componente desconhecido." };
}
function eb(hc) {
var ic = { op: "anot2d", id: hc.id, vista: La(hc.vista), tipo: "legenda", x: e(+hc.x), y: e(+hc.y), titulo: String(hc.titulo || "LEGENDA").slice(0, 80) };
return Da(ic) ? { ok: true, op: ic } : { ok: false, motivo: "Posição inválida." };
}
function fb(hc) {
var ic = { op: "revisao", id: hc.id, numero: String(hc.numero || "").trim(), data: h(hc.data), descricao: h(hc.descricao), emitidoPor: h(hc.emitidoPor) };
return Fa(ic) === true ? { ok: true, op: ic } : { ok: false, motivo: "A revisão precisa de número (ex.: R01)." };
}
function gb(hc, ic, jc) {
var kc = Na(hc, ic); if (!kc || kc.tipo !== "cota") return { ok: false, motivo: "Selecione uma cota." };
if (!jc) return { ok: true, op: { op: "anot2dAjustar", id: ic, campos: { travada: false } } };
var lc = kc.calc || {}; if (!c(lc.valor)) return { ok: false, motivo: "A cota não está medindo nada agora." };
return { ok: true, op: { op: "anot2dAjustar", id: ic, campos: { travada: true, valorTravado: lc.valor } } };
}
function hb(hc, ic, jc, kc) {
var lc = n(kc, jc);
if (hc.caixa[ic.el]) { var mc = hc.caixa[ic.el]; return { op: "mover", id: mc.id, cx: e(d(mc.cx, 0) + lc[0]), cz: e(d(mc.cz, 0) + lc[1]) }; }
if (hc.familia[ic.el]) { var nc = hc.familia[ic.el]; return { op: "mover", id: nc.id, cx: e(d(nc.x, 0) + lc[0]), cz: e(d(nc.z, 0) + lc[1]) }; }
if (hc.eixo[ic.el]) { var oc = hc.eixo[ic.el]; return { op: "mover", id: oc.id, cx: e((d(oc.x0, 0) + d(oc.x1, 0)) / 2 + lc[0]), cz: e((d(oc.z0, 0) + d(oc.z1, 0)) / 2 + lc[1]) }; }
return null;
}
function ib(hc, ic) {
var jc = Na(hc, ic); if (!jc || jc.tipo !== "cota" || (jc.cota !== "linear" && jc.cota !== "alinhada")) return { ok: false, motivo: "EQ vale para cota linear ou alinhada." };
if (b(jc.refs).length < 3) return { ok: false, motivo: "EQ precisa de 3 referências ou mais (cota em cadeia)." };
var kc = sa(hc), lc = za(kc, jc, {}); if (!lc.ok) return { ok: false, motivo: "A cota não está medindo." };
var mc = lc.geo.ts, nc = mc.length, oc = (mc[nc - 1] - mc[0]) / (nc - 1), pc = [], qc = {};
for (var rc = 1; rc < nc - 1; rc++) {
var sc = mc[0] + oc * rc - mc[rc]; if (Math.abs(sc) < 1e-6) continue;
var tc = jc.refs[rc]; if (qc[tc.el]) continue; qc[tc.el] = 1;
var uc = hb(kc, tc, sc, lc.geo.n);
if (!uc) return { ok: false, motivo: "Uma referência do meio não é uma peça que se move (ponto solto ou linha de detalhe)." };
pc.push(uc);
}
return { ok: true, ops: pc };
}
function jb(hc, ic, jc) {
var kc = Na(hc, ic); if (!kc || !kc.travada || (kc.cota !== "linear" && kc.cota !== "alinhada")) return { ok: false, motivo: "A cota não está travada." };
var lc = sa(hc), mc = za(lc, kc, {}); if (!mc.ok) return { ok: false, motivo: "A cota não está medindo." };
var nc = b(kc.refs), oc = 0, pc = nc.length - 1;
var qc = jc != null ? (String(nc[pc].el) === String(jc) ? pc : oc) : pc;
var rc = qc === pc ? oc : pc, sc = rc === oc ? 1 : -1;
var tc = sc * (mc.valor - +kc.valorTravado);
var uc = hb(lc, nc[rc], tc, mc.geo.n);
return uc ? { ok: true, ops: [uc] } : { ok: false, motivo: "A outra ponta da cota não é uma peça que se move." };
}
function kb(hc) { return String(hc == null ? "" : hc).replace(/[&<>"]/g, function (ic) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ic]; }); }
function lb(hc) { return Math.round(hc * 10000) / 10000; }
var mb = 'vector-effect="non-scaling-stroke"';
function nb(hc) { return /^#[0-9a-fA-F]{3,8}$/.test(String(hc || "")) ? hc : ""; }
function ob(hc) { var ic = nb(hc); return ic ? ' stroke="' + ic + '"' : ""; }
function pb(hc, ic, jc, kc, lc) { return '<line x1="' + lb(hc[0]) + '" y1="' + lb(hc[1]) + '" x2="' + lb(ic[0]) + '" y2="' + lb(ic[1]) + '" stroke-width="' + jc + '" ' + mb + (kc ? ' class="' + kc + '"' : "") + (lc || "") + "/>"; }
function qb(hc, ic, jc, kc, lc, mc, nc, oc) {
var pc = ic / 100, qc = nc && nc.negrito ? ' font-weight="700"' : "", rc = nc && nc.italico ? ' font-style="italic"' : "", sc = nc && nc.sublinhado ? ' text-decoration="underline"' : "";
var tc = nc && c(+nc.fatorLargura) && +nc.fatorLargura > 0 ? pc * +nc.fatorLargura : pc;
return '<text x="0" y="0" font-size="100"' + (lc ? ' text-anchor="' + lc + '"' : "") + (oc ? ' dominant-baseline="' + oc + '"' : "") + qc + rc + sc +
(nc && nc.fonte ? ' font-family="' + kb(nc.fonte) + ', Arial, sans-serif"' : "") +
' transform="translate(' + lb(hc[0]) + " " + lb(hc[1]) + ")" + (mc ? " rotate(" + lb(mc) + ")" : "") + " scale(" + lb(tc * 1e3) / 1e3 + " " + lb(pc * 1e3) / 1e3 + ')" class="' + kc + '">' + jc + "</text>";
}
function rb(hc, ic, jc) { return String(hc).length * ic * 0.56 * (jc && +jc.fatorLargura > 0 ? +jc.fatorLargura : 1); }
function sb(hc, ic, jc, kc) {
var lc = d(ic && ic.texto, 2.5) * jc, mc = kc || String(hc.texto || "").split(/\r?\n/), nc = i("SvgPdf", "./svgpdf.js"), oc = ic && +ic.fatorLargura > 0 ? +ic.fatorLargura : 1, pc = 0;
mc.forEach(function (qc) { pc = Math.max(pc, nc && nc.largura ? nc.largura(qc, lc, !!(ic && ic.negrito)) * oc : rb(qc, lc, ic)); });
return { h: lc, lh: lc * 1.45, linhas: mc, w: pc, x0: hc.alinhH === "Centro" ? -pc / 2 : hc.alinhH === "Direita" ? -pc : 0 };
}
function tb(hc) { var ic = Math.atan2(hc[1], hc[0]) * 180 / Math.PI; if (ic >= 89) ic -= 180; else if (ic < -91) ic += 180; return ic; }
function ub(hc, ic, jc, kc, lc) {
var mc = lc === "middle" ? -ic / 2 : lc === "end" ? -ic : 0;
return '<rect x="' + lb(mc - jc * 0.15) + '" y="' + lb(-jc * 0.95) + '" width="' + lb(ic + jc * 0.3) + '" height="' + lb(jc * 1.25) + '" class="a7-fundo" transform="translate(' + lb(hc[0]) + " " + lb(hc[1]) + ")" + (kc ? " rotate(" + lb(kc) + ")" : "") + '"/>';
}
function vb(hc, ic, jc, kc, lc) {
var mc = jc.marca, nc = d(jc.tamMarca, 1.5) * kc;
if (mc === "nenhuma") return "";
if (mc === "ponto") return '<circle cx="' + lb(hc[0]) + '" cy="' + lb(hc[1]) + '" r="' + lb(0.5 * kc) + '" class="a7-cheio"/>';
if (mc === "seta") {
var oc = 2.6 * kc, pc = 0.8 * kc, qc = r(ic), rc = m(hc, n(ic, oc));
return '<path d="M' + lb(hc[0]) + " " + lb(hc[1]) + "L" + lb(rc[0] + qc[0] * pc) + " " + lb(rc[1] + qc[1] * pc) + "L" + lb(rc[0] - qc[0] * pc) + " " + lb(rc[1] - qc[1] * pc) + 'Z" class="a7-cheio"/>';
}
var sc = q(l(ic, r(ic))) || ic;
return pb(m(hc, n(sc, nc / 2)), l(hc, n(sc, nc / 2)), lc, "a7-marca");
}
function wb(hc, ic) {
return String(hc).replace(/<(line|path|circle|rect|text|polygon|polyline)\b([^>]*?)(\/?)>/g, function (jc, kc, lc, mc) {
var nc = /\bclass="([^"]*)"/.exec(lc), oc = nc ? " " + nc[1] + " " : ""; if (!oc || /\sstyle=/.test(lc)) return jc;
var pc = /\sa7-(l|marca|hach|trava)\s/.test(oc) ? "stroke:" + ic : /\sa7-(cheio|tx|hach-p)\s/.test(oc) ? "fill:" + ic : "";
return pc ? "<" + kc + lc + ' style="' + pc + '"' + mc + ">" : jc;
});
}
function xb(hc, ic, jc, kc, lc, mc, nc) {
var oc = w(jc.pena, lc), pc = w(jc.penaMarca, lc), qc = d(jc.texto, 2.5) * kc, rc = "", sc = ob(jc.cor);
var tc = d(jc.intervalo, 1) * kc, uc = d(jc.extChamada, 1.5) * kc, vc = d(jc.extLinha, 1.5) * kc, wc = d(jc.deslocTexto, 0.8) * kc;
var xc = false;
function yc(Qd) { var Rd = hc.tmov && hc.tmov[String(Qd)]; return Rd && c(+Rd.x) && c(+Rd.y) ? [+Rd.x, +Rd.y] : [0, 0]; }
function zc(Qd, Rd) { return Qd.replace("<text ", '<text data-a7-seg="' + Rd + '" '); }
if (ic.tipo === "coordenada") {
var Ac = ic.geo, Bc = Ac.n, Cc = Ac.t;
Ac.pts.forEach(function (Qd, Rd) {
var Sd = l(n(Bc, Ac.ts[Rd]), n(Cc, Ac.lineT)), Td = m(Sd, Qd), Ud = p(Td), Vd = Ud > 1e-9 ? n(Td, 1 / Ud) : Cc;
if (Ud > 1e-9) rc += pb(l(Qd, n(Vd, Math.min(tc, Ud * 0.5))), Sd, oc, "a7-l");
if (Rd === 0) rc += '<circle cx="' + lb(Sd[0]) + '" cy="' + lb(Sd[1]) + '" r="' + lb(0.7 * kc) + '" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>';
var Wd = pa(hc, jc, ic.segs[Rd].valor, false), Xd = rb(Wd, qc, jc), Yd = tb(Vd), Zd = l(l(Sd, n(Vd, wc + Xd / 2)), yc(Rd));
if (xc) rc += ub(Zd, Xd, qc, Yd, "middle");
rc += zc(qb(l(Zd, n(r(Vd), qc * 0.35)), qc, kb(Wd), "a7-tx", "middle", Yd, jc), Rd);
});
} else if (ic.tipo === "linear" || ic.tipo === "alinhada") {
var Dc = ic.geo, Ec = Dc.n, Fc = Dc.t, Gc = Dc.ts.map(function (Qd) { return l(n(Ec, Qd), n(Fc, Dc.lineT)); });
Dc.pts.forEach(function (Qd, Rd) {
var Sd = Gc[Rd], Td = m(Sd, Qd), Ud = p(Td); if (Ud < 1e-9) return;
var Vd = n(Td, 1 / Ud);
rc += pb(l(Qd, n(Vd, Math.min(tc, Ud * 0.5))), l(Sd, n(Vd, uc)), oc, "a7-l");
});
var Hc = Gc[0], Ic = Gc[Gc.length - 1], Jc = q(m(Ic, Hc)) || Ec;
var Kc = tb(Jc);
var Lc = n(r([Math.cos(Kc * Math.PI / 180), Math.sin(Kc * Math.PI / 180)]), -1);
var Mc = ic.segs.length, Nc = 0, Oc = 0, Pc = 0, Qc = qc * 0.5;
var Rc = ic.segs.map(function (Qd, Rd) {
var Sd = n(l(Gc[Rd], Gc[Rd + 1]), 0.5), Td = pa(hc, jc, Qd.valor, hc.eq && Mc >= 2), Ud = rb(Td, qc, jc), Vd = p(m(Gc[Rd + 1], Gc[Rd]));
var Wd = l(Sd, n(Lc, wc));
if (Ud + Qc > Vd) {
if (Rd === Mc - 1) { var Xd = vc + Ud / 2 + Qc; Wd = l(l(Ic, n(Jc, Xd)), n(Lc, wc)); Oc = Math.max(Oc, Xd + Ud / 2); Pc = 0; }
else if (Rd === 0) { var Yd = vc + Ud / 2 + Qc; Wd = l(m(Hc, n(Jc, Yd)), n(Lc, wc)); Nc = Math.max(Nc, Yd + Ud / 2); }
else { Pc = Pc === 1 ? 2 : 1; Wd = l(Wd, n(Lc, (qc * 1.25) * Pc)); }
} else Pc = 0;
return { tx: Td, p: l(Wd, yc(Rd)), w: Ud };
});
var Sc = Math.max(jc.marca === "obliquo" ? vc : 0, Nc), Tc = Math.max(jc.marca === "obliquo" ? vc : 0, Oc);
rc += pb(m(Hc, n(Jc, Sc)), l(Ic, n(Jc, Tc)), oc, "a7-l");
Gc.forEach(function (Qd, Rd) { rc += vb(Qd, Rd === 0 ? n(Jc, -1) : Jc, jc, kc, pc); });
Rc.forEach(function (Qd, Rd) {
if (xc) rc += ub(Qd.p, Qd.w, qc, Kc, "middle");
rc += zc(qb(Qd.p, qc, kb(Qd.tx), "a7-tx", "middle", Kc, jc), Rd);
});
if (hc.travada) {
var Uc = n(l(Hc, Ic), 0.5), Vc = 1.2 * kc, Wc = l(Uc, n(Lc, -1.6 * kc));
rc += '<rect x="' + lb(Wc[0] - Vc / 2) + '" y="' + lb(Wc[1] - Vc / 2) + '" width="' + lb(Vc) + '" height="' + lb(Vc) + '" class="a7-trava" stroke-width="' + oc + '" ' + mb + "/>";
}
} else if (ic.tipo === "angular") {
var Xc = ic.geo, Yc = Xc.raio, Zc = Math.atan2(Xc.v1[1], Xc.v1[0]), _c = Math.atan2(Xc.v2[1], Xc.v2[0]);
var $c = _c - Zc; while ($c <= -Math.PI) $c += 2 * Math.PI; while ($c > Math.PI) $c -= 2 * Math.PI;
var ad = l(Xc.O, n(Xc.v1, Yc)), bd = l(Xc.O, n(Xc.v2, Yc));
rc += '<path d="M' + lb(ad[0]) + " " + lb(ad[1]) + "A" + lb(Yc) + " " + lb(Yc) + " 0 0 " + ($c > 0 ? 1 : 0) + " " + lb(bd[0]) + " " + lb(bd[1]) + '" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>';
rc += pb(Xc.O, l(Xc.O, n(Xc.v1, Yc + uc)), oc, "a7-l") + pb(Xc.O, l(Xc.O, n(Xc.v2, Yc + uc)), oc, "a7-l");
rc += vb(ad, r(Xc.v1), jc, kc, pc) + vb(bd, r(Xc.v2), jc, kc, pc);
var cd = Zc + $c / 2, dd = l(l(Xc.O, n([Math.cos(cd), Math.sin(cd)], Yc + wc + qc * 0.4)), yc(0)), ed = pa(hc, jc, ic.valor, false), fd = tb(r([Math.cos(cd), Math.sin(cd)]));
var gd = rb(ed, qc, jc);
if (Yc * Math.abs($c) < gd + qc * 0.5) { var hd = [Math.cos(cd), Math.sin(cd)]; dd = l(l(Xc.O, n(hd, Yc + wc + Math.abs(hd[0]) * (gd / 2 + qc * 0.3) + Math.abs(hd[1]) * qc * 0.9)), yc(0)); fd = 0; }
if (xc) rc += ub(dd, rb(ed, qc, jc), qc, fd, "middle");
rc += qb(dd, qc, kb(ed), "a7-tx", "middle", fd, jc);
} else if (ic.tipo === "radial" || ic.tipo === "diametro" || ic.tipo === "arco") {
var id = ic.geo, jd = [Math.cos(id.ang), Math.sin(id.ang)], kd = l(id.c, n(jd, id.r)), ld = pa(hc, jc, ic.valor, false);
if (ic.tipo === "arco") {
var md = id.r + Math.max(0.05, id.off), nd = l(id.c, n([Math.cos(id.a0), Math.sin(id.a0)], md)), od = l(id.c, n([Math.cos(id.a1), Math.sin(id.a1)], md));
var pd = id.a1 - id.a0; while (pd < 0) pd += 2 * Math.PI;
rc += '<path d="M' + lb(nd[0]) + " " + lb(nd[1]) + "A" + lb(md) + " " + lb(md) + " 0 " + (pd > Math.PI ? 1 : 0) + " 1 " + lb(od[0]) + " " + lb(od[1]) + '" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>';
rc += pb(l(id.c, n([Math.cos(id.a0), Math.sin(id.a0)], id.r + tc)), l(nd, n([Math.cos(id.a0), Math.sin(id.a0)], uc)), oc, "a7-l");
rc += pb(l(id.c, n([Math.cos(id.a1), Math.sin(id.a1)], id.r + tc)), l(od, n([Math.cos(id.a1), Math.sin(id.a1)], uc)), oc, "a7-l");
rc += vb(nd, r([Math.cos(id.a0), Math.sin(id.a0)]), jc, kc, pc) + vb(od, n(r([Math.cos(id.a1), Math.sin(id.a1)]), -1), jc, kc, pc);
var qd = id.a0 + pd / 2, rd = l(l(id.c, n([Math.cos(qd), Math.sin(qd)], md + wc + qc * 0.4)), yc(0)), sd = tb(r([Math.cos(qd), Math.sin(qd)]));
if (xc) rc += ub(rd, rb(ld, qc, jc), qc, sd, "middle");
rc += qb(rd, qc, kb(ld), "a7-tx", "middle", sd, jc);
} else {
var td = ic.tipo === "diametro" ? l(id.c, n(jd, -id.r)) : id.c, ud = l(kd, n(jd, Math.max(0, id.off)));
rc += pb(td, ud, oc, "a7-l");
rc += vb(kd, jd, { marca: "seta" }, kc, pc);
if (ic.tipo === "diametro") rc += vb(td, n(jd, -1), { marca: "seta" }, kc, pc);
var vd = tb(jd), wd = n(r([Math.cos(vd * Math.PI / 180), Math.sin(vd * Math.PI / 180)]), -1);
var xd = l(l(n(l(td, kd), 0.5), n(wd, wc)), yc(0));
if (xc) rc += ub(xd, rb(ld, qc, jc), qc, vd, "middle");
rc += qb(xd, qc, kb(ld), "a7-tx", "middle", vd, jc);
}
} else if (ic.tipo === "elevacao") {
var yd = ic.geo.p, zd = pa(hc, jc, ic.valor, false), Ad = c(+hc.lx) && c(+hc.ly) ? [+hc.lx, +hc.ly] : l(yd, [6 * kc, -6 * kc]);
if (jc.simbolo === "alvo") {
var Bd = 1.6 * kc;
rc += '<circle cx="' + lb(yd[0]) + '" cy="' + lb(yd[1]) + '" r="' + lb(Bd) + '" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>';
rc += '<path d="M' + lb(yd[0]) + " " + lb(yd[1]) + "L" + lb(yd[0] + Bd) + " " + lb(yd[1]) + "A" + lb(Bd) + " " + lb(Bd) + " 0 0 1 " + lb(yd[0]) + " " + lb(yd[1] + Bd) + 'Z" class="a7-cheio"/>';
rc += '<path d="M' + lb(yd[0]) + " " + lb(yd[1]) + "L" + lb(yd[0] - Bd) + " " + lb(yd[1]) + "A" + lb(Bd) + " " + lb(Bd) + " 0 0 1 " + lb(yd[0]) + " " + lb(yd[1] - Bd) + 'Z" class="a7-cheio"/>';
} else {
var Cd = 1.4 * kc;
rc += '<path d="M' + lb(yd[0]) + " " + lb(yd[1]) + "L" + lb(yd[0] - Cd) + " " + lb(yd[1] - Cd * 1.5) + "L" + lb(yd[0] + Cd) + " " + lb(yd[1] - Cd * 1.5) + 'Z" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>';
}
var Dd = rb(zd, qc, jc);
rc += pb(yd, Ad, oc, "a7-l") + pb(Ad, l(Ad, [Dd + 1 * kc, 0]), oc, "a7-l");
var Ed = l(l(Ad, [0.5 * kc, -wc]), yc(0));
if (xc) rc += ub(Ed, Dd, qc, 0, "start");
rc += qb(Ed, qc, kb(zd), "a7-tx", "start", 0, jc);
} else if (ic.tipo === "inclinacao") {
var Fd = ic.geo.p, Gd = q(ic.geo.desce) || [1, 0], Hd = 12 * kc, Id = m(Fd, n(Gd, Hd / 2)), Jd = l(Fd, n(Gd, Hd / 2)), Kd = pa(hc, jc, ic.valor, false);
rc += pb(Id, Jd, oc, "a7-l") + vb(Jd, Gd, { marca: "seta" }, kc, pc);
var Ld = tb(Gd), Md = n(r([Math.cos(Ld * Math.PI / 180), Math.sin(Ld * Math.PI / 180)]), -1), Nd = l(l(Fd, n(Md, wc)), yc(0));
if (xc) rc += ub(Nd, rb(Kd, qc, jc), qc, Ld, "middle");
rc += qb(Nd, qc, kb(Kd), "a7-tx", "middle", Ld, jc);
}
var Od = nb(hc.cor) || nb(jc.cor) || nb(nc);
if (Od && !mc && !hc.violada && !hc.orfa) rc = wb(rc, Od);
var Pd = "a7-item a7-cota a7-cota-" + ic.tipo + (/^arq/.test(String(hc.auto || "")) ? " a7-arq" : "") + (mc ? " a7-sel" : "") + (hc.violada ? " a7-violada" : "") + (hc.orfa ? " a7-orfa" : "");
return '<g class="' + Pd + '" data-a7="' + kb(hc.id) + '"' + sc + ">" + rc + "</g>";
}
function yb(hc, ic, jc, kc, lc, mc) {
var nc = sb(hc, ic, jc, mc), oc = nc.h, pc = nc.linhas, qc = nc.lh, rc = nc.w, sc = nc.x0, tc = w(ic.pena, kc), uc = "", vc = [d(hc.x, 0), d(hc.y, 0)];
var wc = hc.alinhH === "Centro" ? "middle" : hc.alinhH === "Direita" ? "end" : "start", xc = d(hc.rot, 0);
if (hc.comLider && c(+hc.lx) && c(+hc.ly)) {
var yc = [+hc.lx, +hc.ly], zc = d(ic.deslocChamada, 2) * jc;
var Ac = [vc[0] + (yc[0] < vc[0] ? sc - zc : sc + rc + zc), vc[1] - oc * 0.35];
if (yc[0] >= vc[0] + sc && yc[0] <= vc[0] + sc + rc) Ac = [vc[0] + sc + rc / 2, yc[1] < vc[1] ? vc[1] - oc * 1.2 : vc[1] + (pc.length - 1) * qc + oc * 0.5];
var Bc = hc.cot === "o" ? [yc[0], Ac[1]] : hc.cot === "d" ? [Ac[0] + (yc[0] < vc[0] ? -3 : 3) * jc, Ac[1]] : null;
var Cc = Bc || Ac, Dc = ic.seta === "bolinha" ? 1 * jc : 0, Ec = yc;
if (Dc) { var Fc = m(yc, Cc), Gc = Math.sqrt(Fc[0] * Fc[0] + Fc[1] * Fc[1]); if (Gc > Dc) Ec = m(yc, n(Fc, Dc / Gc)); }
if (Bc) uc += pb(Ac, Bc, tc, "a7-l");
if (!Bc || Math.abs(Bc[0] - Ec[0]) > 1e-6 || Math.abs(Bc[1] - Ec[1]) > 1e-6) uc += pb(Cc, Ec, tc, "a7-l");
var Hc = q(m(yc, Cc)) || [1, 0];
if (Dc) uc += '<circle cx="' + lb(yc[0]) + '" cy="' + lb(yc[1]) + '" r="' + lb(Dc) + '" fill="none" stroke-width="' + tc + '" ' + mb + ' class="a7-l a7-bolinha"/>';
else if (ic.seta === "ponto") uc += '<circle cx="' + lb(yc[0]) + '" cy="' + lb(yc[1]) + '" r="' + lb(0.5 * jc) + '" class="a7-cheio"/>';
else if (ic.seta !== "nenhuma") uc += vb(yc, Hc, { marca: "seta" }, jc, tc);
}
if (ic.fundo !== "Transparente" || ic.borda) {
uc += '<rect x="' + lb(vc[0] + sc - oc * 0.3) + '" y="' + lb(vc[1] - oc * 1.05) + '" width="' + lb(rc + oc * 0.6) + '" height="' + lb(pc.length * qc + oc * 0.2) + '" class="' + (ic.fundo !== "Transparente" ? "a7-fundo" : "") + (ic.borda ? " a7-borda" : "") + '"' +
(ic.borda ? ' stroke-width="' + tc + '" ' + mb : "") + (xc ? ' transform="rotate(' + lb(xc) + " " + lb(vc[0]) + " " + lb(vc[1]) + ')"' : "") + "/>";
}
pc.forEach(function (Ic, Jc) { uc += qb([vc[0], vc[1] + Jc * qc], oc, kb(Ic), "a7-tx", wc, xc, ic); });
return '<g class="a7-item a7-texto' + (lc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '"' + ob(ic.cor) + ">" + uc + "</g>";
}
function zb(hc, ic, jc, kc, lc) {
var mc = [d(hc.x, 0), d(hc.y, 0)], nc = d(hc.rot, 0), oc = w(3, jc), pc = "", qc = 5 * ic;
var rc = ' transform="translate(' + lb(mc[0]) + " " + lb(mc[1]) + ")" + (nc ? " rotate(" + lb(nc) + ")" : "") + '"';
if (hc.simbolo === "norte") {
pc += '<circle cx="0" cy="0" r="' + lb(qc) + '" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>';
pc += '<path d="M0 ' + lb(-qc) + "L" + lb(qc * 0.45) + " " + lb(qc * 0.6) + "L0 " + lb(qc * 0.25) + 'Z" class="a7-cheio"/>';
pc += '<path d="M0 ' + lb(-qc) + "L" + lb(-qc * 0.45) + " " + lb(qc * 0.6) + "L0 " + lb(qc * 0.25) + 'Z" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>';
pc += qb([0, -qc - 1.2 * ic], 3.5 * ic, "N", "a7-tx", "middle", 0, { negrito: true });
} else if (hc.simbolo === "seta") {
pc += pb([-qc * 1.4, 0], [qc * 1.4, 0], oc, "a7-l") + vb([qc * 1.4, 0], [1, 0], { marca: "seta" }, ic, oc);
} else if (hc.simbolo === "referencia") {
pc += '<circle cx="0" cy="0" r="' + lb(qc * 0.6) + '" fill="none" stroke-width="' + oc + '" ' + mb + ' class="a7-l"/>' + pb([-qc, 0], [qc, 0], oc, "a7-l") + pb([0, -qc], [0, qc], oc, "a7-l");
} else if (hc.simbolo === "escala-grafica") {
var sc = lc && lc.escala <= 25 ? 0.25 : lc && lc.escala <= 50 ? 0.5 : 1, tc = 1.6 * ic;
for (var uc = 0; uc < 4; uc++) pc += '<rect x="' + lb(uc * sc) + '" y="0" width="' + lb(sc) + '" height="' + lb(tc) + '" class="' + (uc % 2 ? "a7-fundo" : "a7-cheio") + '" stroke-width="' + oc + '" ' + mb + "/>";
for (var vc = 0; vc <= 4; vc++) pc += qb([vc * sc, -1 * ic], 2 * ic, la(vc * sc, sc < 1 ? 2 : 0), "a7-tx", "middle", 0, null);
pc += qb([4 * sc + 1.5 * ic, tc], 2 * ic, "m", "a7-tx", "start", 0, null);
}
return '<g class="a7-item a7-simbolo' + (kc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '"' + rc + ">" + pc + "</g>";
}
function Ab(hc) {
var ic = +hc.cotaZ, jc = Math.round(Math.abs(ic) * 100) / 100, kc = la(jc, 2);
var lc = jc === 0 ? "±" : ic > 0 ? "+" : "-";
return (String(hc.nomeNivel || "").trim() ? String(hc.nomeNivel).trim() + " " : "") + lc + kc;
}
function Bb(hc, ic, jc, kc) {
var lc = [d(hc.x, 0), d(hc.y, 0)], mc = 2.5 * ic, nc = w(2, jc), oc = hc.lado === "esq" ? -1 : 1, pc = Ab(hc), qc = rb(pc, mc, null), rc = 1.8 * ic, sc = "";
sc += pb([lc[0] - oc * 3.5 * ic, lc[1]], [lc[0] + oc * (qc + 5.5 * ic), lc[1]], nc, "a7-l");
sc += '<path d="M' + lb(lc[0]) + " " + lb(lc[1]) + "L" + lb(lc[0] - rc) + " " + lb(lc[1] - rc * 1.4) + "L" + lb(lc[0] + rc) + " " + lb(lc[1] - rc * 1.4) + 'Z" class="a7-cheio"/>';
sc += qb([lc[0] + oc * 2.6 * ic, lc[1] - 1.1 * ic], mc, kb(pc), "a7-tx", oc < 0 ? "end" : "start", 0, null);
return '<g class="a7-item a7-nivelcota' + (kc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '">' + sc + "</g>";
}
function Cb(hc, ic, jc, kc) {
var lc = [d(hc.x, 0), d(hc.y, 0)], mc = 2.5 * ic, nc = w(1, jc), oc = String(hc.chave || ""), pc = Math.max(rb(oc, mc, null) + 1.6 * ic, 6 * ic), qc = mc * 1.7, rc = "";
if (hc.comLider && c(+hc.lx) && c(+hc.ly)) { var sc = [+hc.lx, +hc.ly], tc = [lc[0] + (sc[0] < lc[0] ? -pc / 2 : pc / 2), lc[1]]; rc += pb(tc, sc, nc, "a7-l") + vb(sc, q(m(sc, tc)) || [1, 0], { marca: "seta" }, ic, nc); }
rc += '<rect x="' + lb(lc[0] - pc / 2) + '" y="' + lb(lc[1] - qc / 2) + '" width="' + lb(pc) + '" height="' + lb(qc) + '" class="a7-fundo a7-borda" stroke-width="' + nc + '" ' + mb + "/>";
rc += qb([lc[0], lc[1] + mc * 0.36], mc, kb(oc), "a7-tx", "middle", 0, null);
return '<g class="a7-item a7-nota' + (kc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '">' + rc + "</g>";
}
function Db(hc) { var ic = 0; for (var jc = 0; jc < hc.length; jc++) { var kc = hc[jc], lc = hc[(jc + 1) % hc.length]; ic += kc[0] * lc[1] - lc[0] * kc[1]; } return ic / 2; }
function Eb(hc, ic, jc, kc, lc) {
var mc = b(hc.pts).map(s).filter(Boolean); if (mc.length < 3) return "";
var nc = Db(mc) > 0, oc = 5 * jc, pc = "M" + lb(mc[0][0]) + " " + lb(mc[0][1]), qc = w(3, kc);
for (var rc = 0; rc < mc.length; rc++) {
var sc = mc[rc], tc = mc[(rc + 1) % mc.length], uc = p(m(tc, sc)), vc = Math.max(1, Math.round(uc / oc));
for (var wc = 1; wc <= vc; wc++) { var xc = l(sc, n(m(tc, sc), wc / vc)), yc = (uc / vc) * 0.62; pc += "A" + lb(yc) + " " + lb(yc) + " 0 0 " + (nc ? 0 : 1) + " " + lb(xc[0]) + " " + lb(xc[1]); }
}
var zc = '<path d="' + pc + 'Z" fill="none" stroke-width="' + qc + '" ' + mb + ' class="a7-nuvem-l"/>';
var Ac = mc[0]; mc.forEach(function (Ec) { if (Ec[1] < Ac[1] || (Ec[1] === Ac[1] && Ec[0] > Ac[0])) Ac = Ec; });
var Bc = ic ? ic.numero : "?", Cc = 3.2 * jc, Dc = l(Ac, [3 * jc, -3.5 * jc]);
zc += '<path d="M' + lb(Dc[0]) + " " + lb(Dc[1] - Cc) + "L" + lb(Dc[0] + Cc * 1.05) + " " + lb(Dc[1] + Cc * 0.75) + "L" + lb(Dc[0] - Cc * 1.05) + " " + lb(Dc[1] + Cc * 0.75) + 'Z" class="a7-fundo a7-nuvem-tag" stroke-width="' + qc + '" ' + mb + "/>";
zc += qb([Dc[0], Dc[1] + Cc * 0.52], 1.9 * jc, kb(String(Bc).replace(/^R/i, "")), "a7-tx a7-nuvem-tx", "middle", 0, { negrito: true });
return '<g class="a7-item a7-nuvem' + (lc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '" data-a7-rev="' + kb(Bc) + '">' + zc + "</g>";
}
function Fb(hc, ic) {
if (!hc || !hc.traco) return "";
var jc = hc.traco.map(function (mc) { return lb(Math.max(0.0001, mc * ic)); }).join(" "), kc = (typeof window !== "undefined" ? window : a).Desenho2D;
var lc = kc && kc.TRACO_PX_POR_MM ? kc.TRACO_PX_POR_MM : 5 / 3;
return ' stroke-dasharray="' + hc.traco.map(function (mc) { return Math.round(Math.max(1, Math.abs(+mc || 0) * lc) * 1000) / 1000; }).join(" ") + '" data-traco="' + jc + '"';
}
function Gb(hc, ic, jc, kc, lc) {
var mc = _(lc, hc.estilo), nc = w(mc.pena, jc), oc = "";
if (hc.arco) {
var pc = hc.arco, qc = d(pc.r, 0), rc = [d(pc.cx, 0), d(pc.cy, 0)];
if (c(pc.a0) && c(pc.a1)) {
var sc = pc.a1 - pc.a0; while (sc < 0) sc += 2 * Math.PI;
var tc = l(rc, n([Math.cos(pc.a0), Math.sin(pc.a0)], qc)), uc = l(rc, n([Math.cos(pc.a1), Math.sin(pc.a1)], qc));
oc = "M" + lb(tc[0]) + " " + lb(tc[1]) + "A" + lb(qc) + " " + lb(qc) + " 0 " + (sc > Math.PI ? 1 : 0) + " 1 " + lb(uc[0]) + " " + lb(uc[1]);
} else oc = "M" + lb(rc[0] - qc) + " " + lb(rc[1]) + "A" + lb(qc) + " " + lb(qc) + " 0 1 0 " + lb(rc[0] + qc) + " " + lb(rc[1]) + "A" + lb(qc) + " " + lb(qc) + " 0 1 0 " + lb(rc[0] - qc) + " " + lb(rc[1]);
} else b(hc.pts).forEach(function (vc, wc) { oc += (wc ? "L" : "M") + lb(+vc.x) + " " + lb(+vc.y); });
return '<g class="a7-item a7-linha' + (kc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '" data-a7-estilo="' + kb(hc.estilo) + '"><path d="' + oc + '" fill="none" stroke-width="' + nc + '" ' + mb + Fb(mc, ic) +
(nb(mc.cor) ? ' style="stroke:' + nb(mc.cor) + '"' : "") + ' class="a7-l' + (mc.invisivel ? " a7-invisivel" : "") + '"/></g>';
}
function Hb(hc, ic) { return "a7p-" + String(hc).replace(/[^a-z0-9]+/gi, "_") + "-" + ic; }
function Ib(hc, ic, jc) {
var kc = N[hc]; if (!kc || kc.solido || kc.cinza) return "";
var lc = d(kc.passo, 1.5) * ic, mc = lb(0.09 * 5.5 * ic * 0.2 + 0.06 * ic), nc = Hb(hc, jc), oc = "";
if (kc.linhas) {
return kc.linhas.map(function (pc, qc) {
return '<pattern id="' + nc + (qc ? "-" + qc : "") + '" patternUnits="userSpaceOnUse" width="' + lb(lc) + '" height="' + lb(lc) + '" patternTransform="rotate(' + pc + ')"><line x1="0" y1="0" x2="0" y2="' + lb(lc) + '" class="a7-hach" stroke-width="' + mc + '"/></pattern>';
}).join("");
}
if (kc.concreto) oc = '<circle cx="' + lb(lc * 0.2) + '" cy="' + lb(lc * 0.3) + '" r="' + lb(lc * 0.05) + '" class="a7-hach-p"/><circle cx="' + lb(lc * 0.7) + '" cy="' + lb(lc * 0.75) + '" r="' + lb(lc * 0.04) + '" class="a7-hach-p"/>' +
'<path d="M' + lb(lc * 0.55) + " " + lb(lc * 0.15) + "l" + lb(lc * 0.16) + " " + lb(lc * 0.05) + "l" + lb(-lc * 0.1) + " " + lb(lc * 0.13) + 'Z" fill="none" class="a7-hach" stroke-width="' + mc + '"/>' +
'<path d="M' + lb(lc * 0.12) + " " + lb(lc * 0.7) + "l" + lb(lc * 0.12) + " " + lb(-lc * 0.06) + "l" + lb(lc * 0.02) + " " + lb(lc * 0.14) + 'Z" fill="none" class="a7-hach" stroke-width="' + mc + '"/>';
else if (kc.pontos) oc = [[0.15, 0.2], [0.6, 0.1], [0.4, 0.55], [0.85, 0.5], [0.2, 0.85], [0.7, 0.85]].map(function (pc) { return '<circle cx="' + lb(pc[0] * lc) + '" cy="' + lb(pc[1] * lc) + '" r="' + lb(lc * 0.04) + '" class="a7-hach-p"/>'; }).join("");
else if (kc.terra) oc = '<path d="M' + lb(lc * 0.1) + " " + lb(lc * 0.3) + "h" + lb(lc * 0.3) + "M" + lb(lc * 0.15) + " " + lb(lc * 0.42) + "h" + lb(lc * 0.2) + "M" + lb(lc * 0.55) + " " + lb(lc * 0.78) + "h" + lb(lc * 0.3) + "M" + lb(lc * 0.6) + " " + lb(lc * 0.9) + "h" + lb(lc * 0.2) + '" class="a7-hach" stroke-width="' + mc + '"/>';
else if (kc.madeira) oc = '<path d="M0 ' + lb(lc * 0.3) + "Q" + lb(lc * 0.25) + " " + lb(lc * 0.1) + " " + lb(lc * 0.5) + " " + lb(lc * 0.3) + "T" + lb(lc) + " " + lb(lc * 0.3) + "M0 " + lb(lc * 0.8) + "Q" + lb(lc * 0.25) + " " + lb(lc * 0.6) + " " + lb(lc * 0.5) + " " + lb(lc * 0.8) + "T" + lb(lc) + " " + lb(lc * 0.8) + '" fill="none" class="a7-hach" stroke-width="' + mc + '"/>';
return '<pattern id="' + nc + '" patternUnits="userSpaceOnUse" width="' + lb(lc) + '" height="' + lb(lc) + '">' + oc + "</pattern>";
}
function Jb(hc, ic) {
var jc = N[hc]; if (!jc) return [];
if (jc.solido) return ['class="a7-solido"'];
if (jc.cinza) return ['class="a7-cinza"'];
if (jc.linhas) return jc.linhas.map(function (kc, lc) { return 'fill="url(#' + Hb(hc, ic) + (lc ? "-" + lc : "") + ')"'; });
return ['fill="url(#' + Hb(hc, ic) + ')"'];
}
function Kb(hc) { var ic = ""; hc.forEach(function (jc, kc) { ic += (kc ? "L" : "M") + lb(jc[0]) + " " + lb(jc[1]); }); return ic + "Z"; }
function Lb(hc, ic, jc, kc, lc, mc) {
var nc = b(hc.pts).map(s).filter(Boolean); if (nc.length < 3) return "";
var oc = Kb(nc), pc = "", qc = _(mc, hc.estilo, hc.mascara);
if (hc.mascara) pc += '<path d="' + oc + '" class="a7-mascara"/>';
else Jb(hc.padrao, lc).forEach(function (rc) { pc += '<path d="' + oc + '" ' + rc + ' fill-rule="evenodd"/>'; });
if (!qc.invisivel) pc += '<path d="' + oc + '" fill="none" stroke-width="' + w(qc.pena, jc) + '" ' + mb + Fb(qc, ic) + (nb(qc.cor) ? ' style="stroke:' + nb(qc.cor) + '"' : "") + ' class="a7-l"/>';
else if (kc) pc += '<path d="' + oc + '" fill="none" stroke-width="1" ' + mb + ' class="a7-l a7-contorno-sel"/>';
return '<g class="a7-item a7-regiao' + (hc.mascara ? " a7-mascarado" : "") + (kc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '"' + (hc.padrao ? ' data-a7-padrao="' + kb(hc.padrao) + '"' : "") + ">" + pc + "</g>";
}
function Mb(hc, ic, jc, kc, lc) {
var mc = aa[hc.comp]; if (!mc) return "";
var nc = d(hc.larg, mc.larg), oc = d(hc.alt, mc.alt), pc = w(3, jc), qc = w(1, jc), rc = "";
var sc = function (Cc, Dc, Ec, Fc, Gc, Hc) { return '<rect x="' + lb(Cc) + '" y="' + lb(Dc) + '" width="' + lb(Ec) + '" height="' + lb(Fc) + '" ' + (Gc || 'fill="none"') + ' stroke-width="' + pc + '" ' + mb + ' class="' + (Hc || "a7-l") + '"/>'; };
if (hc.comp === "madeira") rc += sc(0, 0, nc, oc) + pb([0, 0], [nc, oc], qc, "a7-l") + pb([nc, 0], [0, oc], qc, "a7-l");
else if (hc.comp === "perfil-u") {
var tc = d(mc.esp, 0.003);
rc += '<path d="M' + lb(nc) + " 0H0V" + lb(oc) + "H" + lb(nc) + "V" + lb(oc - tc) + "H" + lb(tc) + "V" + lb(tc) + "H" + lb(nc) + 'Z" class="a7-solido" stroke-width="' + qc + '" ' + mb + "/>";
} else if (hc.comp === "junta") {
rc += pb([0, 0], [0, oc], pc, "a7-l") + pb([nc, 0], [nc, oc], pc, "a7-l");
var uc = "M0 0", vc = Math.max(2, Math.round(oc / Math.max(nc, 0.005)));
for (var wc = 1; wc <= vc; wc++) uc += "L" + lb(wc % 2 ? nc : 0) + " " + lb(oc * wc / vc);
rc += '<path d="' + uc + '" fill="none" stroke-width="' + qc + '" ' + mb + ' class="a7-l"/>';
} else {
Jb(mc.padrao, lc).forEach(function (Cc) { rc += sc(0, 0, nc, oc, Cc, "a7-semtraco"); });
rc += sc(0, 0, nc, oc);
if (hc.comp === "bloco-ceramico" || hc.comp === "bloco-concreto") {
var xc = Math.min(nc, oc) * 0.18, yc = hc.comp === "bloco-ceramico" ? 3 : 2, zc = (oc - xc * (yc + 1)) / yc;
for (var Ac = 0; Ac < yc; Ac++) rc += sc(xc, xc + Ac * (zc + xc), nc - 2 * xc, zc, 'class="a7-fundo"', "a7-l a7-fundo");
}
}
var Bc = ' transform="translate(' + lb(d(hc.x, 0)) + " " + lb(d(hc.y, 0)) + ")" + (d(hc.rot, 0) ? " rotate(" + lb(d(hc.rot, 0)) + ")" : "") + '"';
return '<g class="a7-item a7-comp' + (kc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '" data-a7-comp="' + kb(hc.comp) + '"' + Bc + ">" + rc + "</g>";
}
function Nb(hc) {
var ic = {}, jc = {}, kc = {}, lc = {}, mc = [];
hc.forEach(function (nc) {
if (nc.tipo === "linha" && !ic[nc.estilo]) { ic[nc.estilo] = 1; mc.push({ k: "linha", nome: nc.estilo, rotulo: nc.estilo.replace(/[<>]/g, "") }); }
if (nc.tipo === "regiao" && !nc.mascara && nc.padrao && !jc[nc.padrao]) { jc[nc.padrao] = 1; mc.push({ k: "regiao", nome: nc.padrao, rotulo: nc.padrao }); }
if (nc.tipo === "componente" && !kc[nc.comp]) { kc[nc.comp] = 1; mc.push({ k: "componente", nome: nc.comp, rotulo: (aa[nc.comp] || {}).nome || nc.comp }); }
if (nc.tipo === "notaChave" && !lc[nc.chave]) { lc[nc.chave] = 1; mc.push({ k: "nota", nome: nc.chave, rotulo: nc.chave + " — " + (nc.texto || "") }); }
});
return mc;
}
function Ob(hc, ic, jc, kc, lc, mc, nc) {
var oc = [d(hc.x, 0), d(hc.y, 0)], pc = 2.5 * jc, qc = w(1, kc), rc = "", sc = 6 * jc;
rc += qb([oc[0], oc[1]], 3.5 * jc, kb(String(hc.titulo || "LEGENDA").toUpperCase()), "a7-tx", "start", 0, { negrito: true });
if (!ic.length) rc += qb([oc[0], oc[1] + sc], pc, "(nada a listar nesta vista)", "a7-tx a7-fraco", "start", 0, null);
ic.forEach(function (tc, uc) {
var vc = oc[1] + (uc + 1) * sc, wc = [oc[0], vc - pc * 0.4], xc = [oc[0] + 10 * jc, vc - pc * 0.4];
if (tc.k === "linha") { var yc = (nc && nc[tc.nome]) || M[tc.nome] || {}; rc += '<path d="M' + lb(wc[0]) + " " + lb(wc[1]) + "L" + lb(xc[0]) + " " + lb(xc[1]) + '" stroke-width="' + w(yc.pena, kc) + '" ' + mb + Fb(yc, jc) + (nb(yc.cor) ? ' style="stroke:' + nb(yc.cor) + '"' : "") + ' class="a7-l"/>'; }
else if (tc.k === "regiao") Jb(tc.nome, mc).concat(['fill="none" stroke-width="' + qc + '" ' + mb + ' class="a7-l"']).forEach(function (zc) { rc += '<rect x="' + lb(oc[0]) + '" y="' + lb(vc - pc * 1.1) + '" width="' + lb(10 * jc) + '" height="' + lb(pc * 1.4) + '" ' + zc + "/>"; });
else if (tc.k === "componente") rc += '<rect x="' + lb(oc[0] + 2 * jc) + '" y="' + lb(vc - pc * 1.1) + '" width="' + lb(6 * jc) + '" height="' + lb(pc * 1.4) + '" fill="none" stroke-width="' + qc + '" ' + mb + ' class="a7-l"/>';
rc += qb([oc[0] + 13 * jc, vc], pc, kb(tc.rotulo), "a7-tx", "start", 0, null);
});
return '<g class="a7-item a7-legenda' + (lc ? " a7-sel" : "") + '" data-a7="' + kb(hc.id) + '">' + rc + "</g>";
}
function Pb(hc, ic, jc) {
jc = jc || {};
var kc = Ma(hc, ic); if (!kc.length) return null;
var lc = sa(hc), mc = /^d2c-/.test(String(ic)), nc = {}, oc = {};
Oa(hc).forEach(function (sc) { nc[sc.id] = sc; });
Ra(hc).forEach(function (sc) { oc[sc.id] = 1; });
var pc = kc.map(function (sc) {
var tc = g(sc); if (oc[sc.id]) tc.violada = true;
var uc = { it: tc };
if (sc.tipo === "cota") {
var vc = { corte: mc, nivelY: jc.nivelY, vista: ic, proj: ua(ic, jc) };
uc.m = za(lc, sc, vc); uc.t = ja(hc, sc);
if (!uc.m.ok && uc.m.orfa) {
var wc = g(sc); wc.refs = b(sc.refs).map(function (yc) { return c(+yc.x) && c(+yc.y) ? { x: +yc.x, y: +yc.y } : yc; });
var xc = za(lc, wc, vc);
if (xc.ok) { uc.m = xc; tc.orfa = true; }
}
}
if (sc.tipo === "texto") uc.t = ka(hc, sc);
return uc;
});
var qc = X(hc), rc = Nb(kc);
rc.forEach(function (sc) { if (sc.k === "linha" && qc[sc.nome] && !qc[sc.nome].ra) sc.rotulo = qc[sc.nome].nome; });
return { vista: ic, itens: pc, revs: nc, sel: jc.sel || null, sels: jc.sels || null, estilos: qc, legenda: rc };
}
function Qb(hc, ic, jc, kc) {
if (!hc || !hc.itens) return "";
var lc = (ic && ic.escala ? ic.escala : 50) / 1000, mc = (ic && ic.pena) || "media", nc = (ic && ic.escala) || 50, oc = "", pc = {}, qc = "", rc = "", sc = "";
function tc(vc) { if (vc && !pc[vc]) pc[vc] = Ib(vc, lc, nc); }
hc.itens.forEach(function (vc) {
var wc = vc.it, xc = hc.sels ? !!hc.sels[wc.id] : (hc.sel != null && String(hc.sel) === String(wc.id));
if (wc.tipo === "regiao") { if (!wc.mascara) tc(wc.padrao); if (wc.mascara) sc += Lb(wc, lc, mc, xc, nc, hc.estilos); else qc += Lb(wc, lc, mc, xc, nc, hc.estilos); }
else if (wc.tipo === "componente") { tc((aa[wc.comp] || {}).padrao); rc += Mb(wc, lc, mc, xc, nc); }
else if (wc.tipo === "cota") { if (vc.m && vc.m.ok) rc += xb(wc, vc.m, vc.t, lc, mc, xc, ic && ic.corCotas); }
else if (wc.tipo === "texto") rc += yb(wc, vc.t, lc, mc, xc);
else if (wc.tipo === "simbolo") rc += zb(wc, lc, mc, xc, ic);
else if (wc.tipo === "nivelCota") rc += Bb(wc, lc, mc, xc);
else if (wc.tipo === "notaChave") rc += Cb(wc, lc, mc, xc);
else if (wc.tipo === "nuvem") rc += Eb(wc, hc.revs[wc.revisao], lc, mc, xc);
else if (wc.tipo === "linha") rc += Gb(wc, lc, mc, xc, hc.estilos);
else if (wc.tipo === "legenda") { (hc.legenda || []).forEach(function (yc) { if (yc.k === "regiao") tc(yc.nome); }); rc += Ob(wc, hc.legenda || [], lc, mc, xc, nc, hc.estilos); }
});
var uc = Object.keys(pc).map(function (vc) { return pc[vc]; }).join("");
if (kc === "fundo") rc = "";
else if (kc === "frente") { qc = ""; sc = ""; }
oc = (uc ? "<defs>" + uc + "</defs>" : "") + qc + sc + rc;
return oc ? '<g class="a7-anot' + (kc ? " a7-" + kc : "") + '" data-a7-vista="' + kb(hc.vista) + '">' + oc + "</g>" : "";
}
function Rb(hc, ic) {
if (!hc || !hc.itens || !hc.itens.length) return null;
var jc = (ic && ic.escala ? ic.escala : 50) / 1000, kc = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function lc(mc, nc) { nc = nc || 0; if (!mc || !c(mc[0]) || !c(mc[1])) return; kc.x0 = Math.min(kc.x0, mc[0] - nc); kc.y0 = Math.min(kc.y0, mc[1] - nc); kc.x1 = Math.max(kc.x1, mc[0] + nc); kc.y1 = Math.max(kc.y1, mc[1] + nc); }
hc.itens.forEach(function (mc) {
var nc = mc.it;
if (c(+nc.x)) lc([+nc.x, +nc.y], 12 * jc);
if (nc.tipo === "texto" && c(+nc.x) && c(+nc.y)) {
var oc = sb(nc, mc.t, jc), pc = d(nc.rot, 0) * Math.PI / 180, qc = Math.cos(pc), rc = Math.sin(pc);
[[oc.x0, -oc.h], [oc.x0 + oc.w, -oc.h], [oc.x0, (oc.linhas.length - 1) * oc.lh], [oc.x0 + oc.w, (oc.linhas.length - 1) * oc.lh]].forEach(function (tc) { lc([+nc.x + tc[0] * qc - tc[1] * rc, +nc.y + tc[0] * rc + tc[1] * qc], 2 * jc); });
}
if (nc.tipo === "nivelCota") lc([+nc.x + (nc.lado === "esq" ? -1 : 1) * (rb(Ab(nc), 2.5 * jc, null) + 6 * jc), +nc.y], 3 * jc);
if (c(+nc.lx)) lc([+nc.lx, +nc.ly], 4 * jc);
b(nc.pts).forEach(function (tc) { lc([+tc.x, +tc.y], 4 * jc); });
if (nc.arco) lc([+nc.arco.cx, +nc.arco.cy], +nc.arco.r + 2 * jc);
if (nc.tipo === "legenda") lc([+nc.x + 60 * jc, +nc.y + (hc.legenda || []).length * 6 * jc + 8 * jc]);
if (mc.m && mc.m.ok && mc.m.geo) {
var sc = mc.m.geo;
if (sc.pts && sc.t) sc.ts.forEach(function (tc) { lc(l(n(sc.n, tc), n(sc.t, sc.lineT)), 5 * jc); });
if (sc.O) lc(sc.O, sc.raio + 6 * jc);
if (sc.c) lc(sc.c, sc.r + Math.max(0, sc.off || 0) + 6 * jc);
if (sc.p) lc(sc.p, 14 * jc);
}
});
return kc.x0 === Infinity ? null : kc;
}
function Sb(hc, ic) {
var jc = ic.id || ("pe" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36)), kc = T(ic.nome);
if (!kc) return { ok: false, motivo: "Dê um nome ao estilo." };
if (M[jc]) return { ok: false, motivo: "Os estilos da RA não mudam: duplique para editar." };
if (!Y(hc, kc, jc)) return { ok: false, motivo: "Já existe um estilo de linha com o nome \"" + kc + "\"." };
if (!u[Math.round(d(ic.pena, 0))]) return { ok: false, motivo: "Escolha uma espessura (pena) de 1 a 9." };
var lc = { op: "anot2dEstilo", id: jc, nome: kc, pena: Math.round(d(ic.pena, 1)), cor: ic.cor || "", padrao: ic.padrao || "continua" };
return Fa(lc) === true ? { ok: true, op: lc, id: jc } : { ok: false, motivo: "Estilo inválido." };
}
function Tb(hc, ic, jc) {
var kc = b(hc && hc.anot2d && hc.anot2d.estilos).some(function (nc) { return nc.id === ic; });
if (!kc) return { ok: false, motivo: "Só se exclui estilo do projeto (os da RA são fixos)." };
var lc = b(hc.anot2d.itens).filter(function (nc) { return nc && (nc.tipo === "linha" || nc.tipo === "regiao") && nc.estilo === ic; }), mc = [];
if (lc.length) {
if (!jc || jc === ic || !X(hc)[jc]) return { ok: false, motivo: "O estilo está em uso em " + lc.length + " linha(s)/região(ões): escolha o estilo substituto.", emUso: lc.length };
lc.forEach(function (nc) { mc.push({ op: "anot2dAjustar", id: nc.id, campos: { estilo: jc } }); });
}
mc.push({ op: "anot2dEstilo", id: ic, remover: true });
return { ok: true, ops: mc, emUso: lc.length };
}
function Ub(hc, ic) {
var jc = ic.id || ("pp" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36)), kc = T(ic.nome);
if (!kc) return { ok: false, motivo: "Dê um nome ao padrão." };
if (O.some(function (oc) { return oc.id === jc; })) return { ok: false, motivo: "Os padrões da RA não mudam: duplique para editar." };
if (!Z(hc, kc, jc)) return { ok: false, motivo: "Já existe um padrão de linha com o nome \"" + kc + "\"." };
var lc = ic.mm || (ic.sequencia ? (Q(ic.sequencia) || {}).mm : null), mc = ic.sequencia ? Q(ic.sequencia) : null;
if (mc && !mc.ok) return { ok: false, motivo: mc.motivo };
var nc = { op: "anot2dPadrao", id: jc, nome: kc, mm: mc ? mc.mm : lc };
return Fa(nc) === true ? { ok: true, op: nc, id: jc } : { ok: false, motivo: "Padrão inválido." };
}
function Vb(hc, ic) {
var jc = b(hc && hc.anot2d && hc.anot2d.padroes).some(function (lc) { return lc.id === ic; });
if (!jc) return { ok: false, motivo: "Só se exclui padrão do projeto (os da RA são fixos)." };
var kc = b(hc.anot2d.estilos).filter(function (lc) { return lc.padrao === ic; });
if (kc.length) return { ok: false, motivo: "O padrão é usado por " + kc.length + " estilo(s) de linha (" + kc.map(function (lc) { return lc.nome; }).join(", ") + "): troque o padrão deles antes.", emUso: kc.length };
return { ok: true, op: { op: "anot2dPadrao", id: ic, remover: true } };
}
function Wb(hc, ic, jc, kc) {
var lc = ic === "cota" ? ga(hc) : ha(hc), mc = ia(lc, jc);
if (!mc) return { ok: false, motivo: "Tipo não encontrado." };
var nc = T(kc || (mc.nome + " (cópia)")), oc = "tp" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
if (lc.some(function (pc) { return pc.nome.toLowerCase() === nc.toLowerCase(); })) return { ok: false, motivo: "Já existe um tipo com o nome \"" + nc + "\"." };
return { ok: true, op: { op: "anot2dTipo", id: oc, cat: ic, nome: nc, base: jc, valores: {} }, id: oc };
}
function Xb(hc, ic, jc, kc) {
var lc = ic === "cota" ? ga(hc) : ha(hc), mc = ia(lc, jc), nc = T(kc);
if (!mc) return { ok: false, motivo: "Tipo não encontrado." };
if (mc.ra) return { ok: false, motivo: "O tipo da RA não se renomeia: duplique para editar." };
if (!nc) return { ok: false, motivo: "Dê um nome ao tipo." };
if (lc.some(function (oc) { return oc.id !== jc && oc.nome.toLowerCase() === nc.toLowerCase(); })) return { ok: false, motivo: "Já existe um tipo com o nome \"" + nc + "\"." };
return { ok: true, op: { op: "anot2dTipo", id: jc, cat: ic, nome: nc, base: jc, valores: {} } };
}
function Yb(hc, ic, jc, kc) {
var lc = ic === "cota" ? ga(hc) : ha(hc), mc = ia(lc, jc);
if (!mc) return { ok: false, motivo: "Tipo não encontrado." };
if (mc.ra) return { ok: false, motivo: "O tipo da RA não se exclui." };
var nc = ic === "cota" ? "tipoCota" : "tipoTexto", oc = [];
var pc = b(hc && hc.anot2d && hc.anot2d.itens).filter(function (rc) { return rc && rc.tipo === ic && rc[nc] === jc; });
if (pc.length) {
var qc = ia(lc, kc);
if (!qc || qc.id === jc) return { ok: false, motivo: "O tipo está em uso em " + pc.length + " anotação(ões): escolha o tipo substituto.", emUso: pc.length };
pc.forEach(function (rc) {
if (ic === "cota" && B[rc.cota] && qc.estilo !== B[rc.cota]) return;
var sc = {}; sc[nc] = qc.id; oc.push({ op: "anot2dAjustar", id: rc.id, campos: sc });
});
}
oc.push({ op: "anot2dTipo", id: jc, cat: ic, remover: true });
return { ok: true, ops: oc, emUso: pc.length };
}
var Zb = { texto: 1, simbolo: 1, nivelCota: 1, notaChave: 1, nuvem: 1, linha: 1, regiao: 1, componente: 1 };
function _b(hc) { return !!(hc && Zb[hc.tipo]); }
function $b(hc) {
if (!hc) return null;
if (c(+hc.x) && c(+hc.y)) return [+hc.x, +hc.y];
if (hc.arco && c(+hc.arco.cx) && c(+hc.arco.cy)) return [+hc.arco.cx, +hc.arco.cy];
var ic = b(hc.pts)[0]; return ic && c(+ic.x) && c(+ic.y) ? [+ic.x, +ic.y] : null;
}
function ac(hc, ic, jc) {
["x", "lx"].forEach(function (kc) { if (c(+hc[kc])) hc[kc] = f(+hc[kc] + ic); });
["y", "ly"].forEach(function (kc) { if (c(+hc[kc])) hc[kc] = f(+hc[kc] + jc); });
b(hc.pts).forEach(function (kc) { kc.x = f(+kc.x + ic); kc.y = f(+kc.y + jc); });
if (hc.arco) { hc.arco.cx = f(+hc.arco.cx + ic); hc.arco.cy = f(+hc.arco.cy + jc); }
}
function bc(hc, ic, jc, kc) {
var lc = b(hc).filter(_b), mc = b(hc).length - lc.length;
if (!lc.length || !ic || !jc || !c(+jc.x) || !c(+jc.y)) return { ok: false, motivo: "Nada para colar.", ops: [], ids: [], ignoradas: mc };
var nc = Infinity, oc = Infinity, pc = -Infinity, qc = -Infinity;
lc.forEach(function (vc) { var wc = $b(vc); if (!wc) return; nc = Math.min(nc, wc[0]); oc = Math.min(oc, wc[1]); pc = Math.max(pc, wc[0]); qc = Math.max(qc, wc[1]); });
if (nc === Infinity) return { ok: false, motivo: "Nada para colar.", ops: [], ids: [], ignoradas: mc };
var rc = +jc.x - (nc + pc) / 2, sc = +jc.y - (oc + qc) / 2, tc = [], uc = [];
lc.forEach(function (vc) {
var wc = g(vc); delete wc.calc; delete wc.violada; delete wc.orfa;
wc.op = "anot2d"; wc.id = kc(); wc.vista = La(ic);
ac(wc, rc, sc);
if (!Da(wc)) { mc++; return; }
tc.push(cc(wc)); uc.push(wc.id);
});
return tc.length ? { ok: true, ops: tc, ids: uc, ignoradas: mc } : { ok: false, motivo: "Nada para colar.", ops: [], ids: [], ignoradas: mc };
}
function cc(hc) { var ic = g(hc); ic.op = "anot2d"; return ic; }
function dc(hc, ic) { var jc = c(+hc) && +hc > 0 ? +hc : 50; return f((jc / 1000) * (ic ? 10 : 1)); }
function ec(hc, ic) {
if (!hc || !ic || !c(+hc.x) || !c(+hc.y) || !c(+hc.width) || !c(+hc.height)) return false;
var jc = +hc.x, kc = +hc.y, lc = jc + +hc.width, mc = kc + +hc.height;
if (ic.modo === "cruzando") return !(lc < ic.x0 || jc > ic.x1 || mc < ic.y0 || kc > ic.y1);
return jc >= ic.x0 && lc <= ic.x1 && kc >= ic.y0 && mc <= ic.y1;
}
var fc = {
PADROES_LINHA: O, compilarSequencia: Q, sequenciaDe: R, padroesLinha: U, estilosLinha: W, mapaEstilos: X, estiloDe: _,
opEstilo: Sb, opsEstiloRemover: Tb, opPadrao: Ub, opPadraoRemover: Vb, nomeEstiloLivre: Y, nomePadraoLivre: Z,
opTipoDuplicar: Wb, opTipoRenomear: Xb, opsTipoExcluir: Yb,
janelaPega: ec, copiavel: _b, opsColar: bc, passoSeta: dc, COPIAVEIS: Zb,
PENAS_RA: u, TIPOS_COTA: A, TIPOS_TEXTO: I, PARAMS_TIPO_COTA: E, PARAMS_INST_COTA: F,
PARAMS_TIPO_TEXTO: K, PARAMS_INST_TEXTO: L, ESTILOS_LINHA: M, PADROES: N,
SIMBOLOS: $, COMPONENTES: aa, MARCAS: D, SETAS: J, ESTILO_DA_COTA: B, TIPOS_DE_COTA: ca,
ehOp: function (hc) { return !!da[hc]; },
penaPx: w, fmtComp: ma, fmtElev: oa, textoCota: pa,
tiposCota: ga, tiposTexto: ha, tipoCotaDe: ja, tipoTextoDe: ka,
indice: sa, resolverRef: xa, medirCota: function (hc, ic, jc) { return za(sa(hc), ic, jc || {}); },
acharRef: Va, offsetPara: Xa,
validaOp: Fa, aplicarOp: Ga, fimOp: Ia, registrar: Ka,
tingir: wb, itensDaVista: Ma, item: Na, revisoes: Oa, revisaoAtual: Pa, proximoNumero: Qa, violacoes: Ra,
opCota: Wa, opTexto: Ya, opSimbolo: Za, opNivelCota: _a, textoNivelCota: Ab, opNotaChave: $a, opNuvem: ab, opLinha: bb, opRegiao: cb,
opComponente: db, opLegenda: eb, opRevisao: fb, opTravar: gb, opsIgualar: ib, opsManterTrava: jb,
anotarVista: Pb, svg: Qb, caixa: Rb, conteudoLegenda: Nb,
fonteVistas: function (hc) { ta = typeof hc === "function" ? hc : null; return true; },
projDe: function (hc, ic) { return ua(hc, ic); }, comPrecisao: na
};
if (a.BimEdit) Ka(a.BimEdit);
else if (typeof require === "function") { try { var gc = require("./bimedit.js"); if (gc) Ka(gc); } catch (hc) {} }
a.BimAnotP7 = fc;
(a.BimAnot = a.BimAnot || {}).P7 = fc;
if (typeof module !== "undefined" && module.exports) { module.exports.P7 = fc; module.exports.BimAnotP7 = fc; }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
