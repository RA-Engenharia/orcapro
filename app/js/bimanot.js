/*RA:c994186034486775c61694bfbc6efa38:89af84ae0d251f7f45c2b961d4a281cf*/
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
function b(lc) { return Array.isArray(lc) ? lc : []; }
function c(lc) { return typeof lc === "number" && isFinite(lc); }
function d(lc, mc) { if (lc == null || lc === "") return mc; var nc = Number(lc); return isFinite(nc) ? nc : mc; }
function e(lc) { return Math.round(lc * 10000) / 10000; }
function f(lc) { return Math.round(lc * 1e6) / 1e6; }
function g(lc) { return lc == null ? lc : JSON.parse(JSON.stringify(lc)); }
function h(lc) { return lc == null ? "" : String(lc); }
function i(lc, mc) {
if (a[lc]) return a[lc];
if (typeof require === "function") { try { return require(mc); } catch (nc) {} }
return null;
}
function j() { return i("Desenho2D", "./desenho2d.js"); }
function k(lc, mc) { return [lc, mc]; }
function l(lc, mc) { return [lc[0] + mc[0], lc[1] + mc[1]]; }
function m(lc, mc) { return [lc[0] - mc[0], lc[1] - mc[1]]; }
function n(lc, mc) { return [lc[0] * mc, lc[1] * mc]; }
function o(lc, mc) { return lc[0] * mc[0] + lc[1] * mc[1]; }
function p(lc) { return Math.sqrt(lc[0] * lc[0] + lc[1] * lc[1]); }
function q(lc) { var mc = p(lc); return mc > 1e-12 ? [lc[0] / mc, lc[1] / mc] : null; }
function r(lc) { return [-lc[1], lc[0]]; }
function s(lc) { return lc && c(+lc.x) && c(+lc.y) ? [+lc.x, +lc.y] : null; }
function t(lc) { return { x: f(lc[0]), y: f(lc[1]) }; }
var u = { 1: 0.13, 2: 0.18, 3: 0.25, 4: 0.35, 5: 0.50, 6: 0.70, 7: 0.25, 8: 0.13, 9: 0.09 };
var v = { fina: 0.75, media: 1, grossa: 1.35 };
function w(lc, mc) {
var nc = u[Math.round(d(lc, 1))] || 0.13;
return Math.round(Math.max(0.45, nc * 5.5) * (v[mc] || 1) * 100) / 100;
}
var x = { fonte: "Arial", texto: 2.5, pena: 1, penaMarca: 4, marca: "obliquo", tamMarca: 1.5,
extLinha: 1.5, extChamada: 1.5, intervalo: 1.0, deslocTexto: 0.8, unidade: "m", casas: 2,
prefixo: "", sufixo: "", textoEq: "EQ", fundo: "Transparente", sequencia: "Contínuo",
negrito: false, italico: false, sublinhado: false, fatorLargura: 1, cor: "" };
function y(lc) { var mc = { texto: 3, tamMarca: 3, extLinha: 3, extChamada: 3, intervalo: 2 }; Object.keys(lc || {}).forEach(function (nc) { mc[nc] = lc[nc]; }); return mc; }
function z(lc, mc, nc, oc) {
var pc = g(x); pc.id = lc; pc.nome = mc; pc.estilo = nc; pc.ra = true;
Object.keys(oc || {}).forEach(function (qc) { pc[qc] = oc[qc]; });
return pc;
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
function H(lc, mc, nc, oc) {
var pc = g(G); pc.id = lc; pc.nome = mc; pc.texto = nc; pc.ra = true;
Object.keys(oc || {}).forEach(function (qc) { pc[qc] = oc[qc]; });
return pc;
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
function Q(lc) {
var mc = b(lc), nc = [];
if (mc.length < 2 || mc.length > 12 || mc.length % 2) return { ok: false, motivo: "A sequência alterna traço (ou ponto) e espaço, e tem de ter um número par de partes (2 a 12)." };
for (var oc = 0; oc < mc.length; oc++) {
var pc = mc[oc] || {}, qc = oc % 2 === 0;
if (qc && pc.k !== "traco" && pc.k !== "ponto") return { ok: false, motivo: "A parte " + (oc + 1) + " tem de ser traço ou ponto." };
if (!qc && pc.k !== "espaco") return { ok: false, motivo: "A parte " + (oc + 1) + " tem de ser espaço." };
var rc = pc.k === "ponto" ? P : Number(String(pc.v == null ? "" : pc.v).replace(",", "."));
if (!c(rc) || rc < 0.05 || rc > 60) return { ok: false, motivo: "A parte " + (oc + 1) + " precisa de um valor entre 0,05 e 60 mm." };
nc.push(e(rc));
}
return { ok: true, mm: nc };
}
function R(lc) {
return b(lc).map(function (mc, nc) { return nc % 2 ? { k: "espaco", v: mc } : (mc <= 0.3 ? { k: "ponto", v: mc } : { k: "traco", v: mc }); });
}
var S = /^[A-Za-z0-9_\-]{1,40}$/;
function T(lc) { return String(lc == null ? "" : lc).replace(/\s+/g, " ").trim().slice(0, 60); }
function U(lc) {
var mc = lc && lc.anot2d, nc = b(mc && mc.padroes).map(function (oc) { return { id: oc.id, nome: oc.nome, mm: oc.mm.slice(), ra: false }; });
return O.map(function (oc) { return { id: oc.id, nome: oc.nome, mm: oc.mm.slice(), ra: true }; }).concat(nc);
}
function V(lc, mc) { var nc = U(lc); for (var oc = 0; oc < nc.length; oc++) if (nc[oc].id === mc) return nc[oc]; return null; }
function W(lc) {
var mc = Object.keys(M).map(function (nc) { var oc = M[nc]; return { id: nc, nome: nc, pena: oc.pena, traco: oc.traco ? oc.traco.slice() : null, cor: "", invisivel: !!oc.invisivel, ra: true }; });
b(lc && lc.anot2d && lc.anot2d.estilos).forEach(function (nc) {
var oc = V(lc, nc.padrao), pc = oc && oc.mm.length ? oc.mm.slice() : null;
mc.push({ id: nc.id, nome: nc.nome, pena: nc.pena, traco: pc, cor: nc.cor || "", invisivel: false, ra: false, padrao: nc.padrao || "continua" });
});
return mc;
}
function X(lc) { var mc = {}; W(lc).forEach(function (nc) { mc[nc.id] = nc; }); return mc; }
function Y(lc, mc, nc) {
var oc = T(mc).toLowerCase(); if (!oc) return false;
return !W(lc).some(function (pc) { return pc.id !== nc && pc.nome.toLowerCase() === oc; });
}
function Z(lc, mc, nc) {
var oc = T(mc).toLowerCase(); if (!oc) return false;
return !U(lc).some(function (pc) { return pc.id !== nc && pc.nome.toLowerCase() === oc; });
}
function _(lc, mc, nc) {
return (lc && lc[mc]) || M[mc] || M[nc ? "<Linhas invisíveis>" : "<Linhas finas>"];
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
function fa(lc) { var mc = lc && lc.anot2d; return (mc && mc.tipos) || { cota: [], texto: [] }; }
function ga(lc) { return A.concat(b(fa(lc).cota)); }
function ha(lc) { return I.concat(b(fa(lc).texto)); }
function ia(lc, mc) { for (var nc = 0; nc < lc.length; nc++) if (lc[nc].id === mc) return lc[nc]; return null; }
function ja(lc, mc) {
var nc = ga(lc), oc = ia(nc, mc && mc.tipoCota);
if (oc && B[mc.cota] && oc.estilo !== B[mc.cota] && !(oc.estilo === "Linear" && B[mc.cota] === "Linear")) oc = null;
return oc || ia(A, C[(mc && mc.cota) || "linear"]) || A[0];
}
function ka(lc, mc) { return ia(ha(lc), mc && mc.tipoTexto) || I[1]; }
function la(lc, mc) {
var nc = j(); if (nc && nc.fmtNum) return nc.fmtNum(lc, mc);
var oc = (Math.round(lc * Math.pow(10, mc)) / Math.pow(10, mc)).toFixed(mc), pc = oc.charAt(0) === "-"; if (pc) oc = oc.slice(1);
var qc = oc.split("."); return (pc ? "-" : "") + qc[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (qc[1] ? "," + qc[1] : "");
}
function ma(lc, mc) {
var nc = Math.max(0, Math.min(3, Math.round(d(mc.casas, 2))));
if (mc.unidade === "cm") return la(lc * 100, nc > 1 ? 0 : nc);
if (mc.unidade === "mm") return String(Math.round(lc * 1000));
return la(lc, nc);
}
function na(lc, mc) {
var nc = !!mc && mc.casas != null && mc.casas !== "" && c(+mc.casas), oc = !!mc && (mc.unidade === "m" || mc.unidade === "cm" || mc.unidade === "mm");
if (!nc && !oc) return lc;
var pc = {}; Object.keys(lc).forEach(function (qc) { pc[qc] = lc[qc]; });
if (oc) { pc.unidade = mc.unidade; if (!nc) pc.casas = mc.unidade === "m" ? 2 : 0; }
if (nc) pc.casas = +mc.casas;
return pc;
}
function oa(lc, mc) { var nc = Math.max(0, Math.min(3, Math.round(d(mc.casas, 2)))); var oc = Math.abs(lc) < 0.5 * Math.pow(10, -nc) ? 0 : lc; return (oc > 0 ? "+" : oc < 0 ? "−" : "±") + la(Math.abs(oc), nc); }
function pa(lc, mc) { var nc = ma(lc, mc); return mc && mc.semMilhar ? nc.replace(/\./g, "") : nc; }
function qa(lc, mc, nc, oc) {
if (oc) return h(mc.textoEq || "EQ");
mc = na(mc, lc);
var pc = lc.prefixo != null && lc.prefixo !== "" ? lc.prefixo : h(mc.prefixo), qc = lc.sufixo != null && lc.sufixo !== "" ? lc.sufixo : h(mc.sufixo);
var rc;
if (lc.cota === "angular") rc = la(nc, Math.max(0, Math.min(3, Math.round(d(mc.casas, 2))))) + "°";
else if (lc.cota === "elevacao") rc = oa(nc, mc);
else if (lc.cota === "inclinacao") rc = la(nc, Math.max(0, Math.min(3, Math.round(d(mc.casas, 1)))));
else rc = pa(nc, mc);
if (lc.txt != null && String(lc.txt) !== "") rc = String(lc.txt).replace(/<>/g, rc);
var sc = pc + rc + qc;
if (lc.cota === "inclinacao" && lc.graus && c(nc)) sc += " (" + la(Math.atan(nc / 100) * 180 / Math.PI, 1) + "°)";
if (lc.orfa) sc += " (órfã)";
return sc;
}
function ra(lc) { return [Math.cos(lc), -Math.sin(lc)]; }
function sa(lc) { return [Math.sin(lc), Math.cos(lc)]; }
function ta(lc) {
var mc = { caixa: {}, familia: {}, eixo: {}, cobertura: {}, anot: {} };
b(lc && lc.caixas).forEach(function (oc) { if (oc && oc.id != null) mc.caixa[oc.id] = oc; });
b(lc && lc.familias).forEach(function (oc) { if (oc && oc.id != null) mc.familia[oc.id] = oc; });
b(lc && lc.eixos).forEach(function (oc) { if (oc && oc.id != null) mc.eixo[oc.id] = oc; });
b(lc && lc.coberturas).forEach(function (oc) { if (oc && oc.id != null) mc.cobertura[oc.id] = oc; });
var nc = lc && lc.anot2d; b(nc && nc.itens).forEach(function (oc) { if (oc && oc.id != null) mc.anot[oc.id] = oc; });
mc.estado = lc;
return mc;
}
var ua = null;
function va(lc, mc) {
if (mc && mc.proj) return mc.proj;
if (ua) { try { var nc = ua(lc); if (nc) return nc; } catch (oc) {} }
return /^d2c-/.test(String(lc || "")) ? null : { tipo: "planta" };
}
function wa(lc) {
var mc = lc && lc.perfil; if (!mc) return null;
if (mc.forma === "circ") return d(mc.d, 0) / 2 || null;
if (mc.forma === "tubo-circ") return d(mc.D, 0) / 2 || null;
return null;
}
function xa(lc, mc, nc) {
var oc = [d(lc.cx, 0), d(lc.cz, 0)], pc = d(lc.rotY, 0), qc = ra(pc), rc = sa(pc), sc = d(lc.comprimento, 0), tc = d(lc.espessura, 0);
if (mc === "eixo") return { b: oc, d: qc };
if (mc === "face+") return { b: l(oc, n(rc, tc / 2)), d: qc };
if (mc === "face-") return { b: l(oc, n(rc, -tc / 2)), d: qc };
if (mc === "fim0") return { b: l(oc, n(qc, -sc / 2)), d: rc };
if (mc === "fim1") return { b: l(oc, n(qc, sc / 2)), d: rc };
if (mc === "eixoN") return { b: oc, d: rc };
if (mc === "aresta" && Array.isArray(lc.contorno) && lc.contorno.length >= 2) {
var uc = Math.round(d(nc, 0)), vc = lc.contorno, wc = vc[((uc % vc.length) + vc.length) % vc.length], xc = vc[(uc + 1) % vc.length];
var yc = q([xc.x - wc.x, xc.z - wc.z]); if (!yc) return null;
return { b: [wc.x, wc.z], d: yc };
}
return null;
}
function ya(lc, mc, nc) {
nc = nc || {};
if (!mc) return { ok: false };
var oc = c(+mc.x) && c(+mc.y) ? [+mc.x, +mc.y] : null, pc = d(mc.s, 0), qc = mc.el;
function rc() { return oc ? { ok: true, p: oc, d: null, solto: true } : { ok: false }; }
if (mc.r === "p3" || mc.r === "nivelc") {
var sc = i("BimCotas", "./bimcotas.js");
if (!sc || !lc.estado) return rc();
var tc = nc.proj || (nc.vista != null ? va(nc.vista) : (nc.corte ? null : { tipo: "planta" }));
if (!tc) return rc();
return sc.resolverP7(lc.estado, mc, { proj: tc, niveis: nc.niveis });
}
if (mc.r === "lin") { var uc = q([d(mc.dx, 1), d(mc.dy, 0)]); return oc && uc ? { ok: true, p: oc, d: uc } : { ok: false }; }
if (mc.r === "ponto" || qc == null || qc === "") {
if (mc.r === "nivel") return oc ? { ok: true, p: oc, d: null, y: d(nc.nivelY, d(mc.yRef, 0)) } : { ok: false };
return rc();
}
var vc = lc.caixa[qc];
if (vc) {
if (mc.r === "rampa") {
var wc = vc.rampa ? b(vc.rampa.lances)[Math.round(d(mc.i, 0))] : null; if (!wc) return { ok: false, orfa: !vc.rampa };
var xc = [Math.cos(d(wc.ang, 0)), Math.sin(d(wc.ang, 0))], yc = vc.rampa.par || {}, zc = vc.rampa.calc || {};
var Ac = c(+yc.inclinacao) ? +yc.inclinacao : d(zc.inclinacao, 0);
return { ok: true, p: oc || [d(wc.x, 0), d(wc.z, 0)], d: null, incl: Ac, desce: n(xc, -1) };
}
if (vc.arco && (mc.r === "eixo" || mc.r === "face+" || mc.r === "face-" || mc.r === "contorno")) {
var Bc = i("BimCurva", "./bimcurva.js"), Cc = Bc ? Bc.refArco(vc, mc.r) : null; if (Cc) return Cc;
}
if (mc.r === "topo") {
var Dc = vc.tipo === "viga" && vc.topoViga != null ? d(vc.topoViga, 0) : d(vc.cy, 0) + d(vc.altura, 0) / 2;
return { ok: true, p: oc || [d(vc.cx, 0), d(vc.cz, 0)], d: null, y: Dc };
}
if (mc.r === "centro") return { ok: true, p: [d(vc.cx, 0), d(vc.cz, 0)], d: null };
if (mc.r === "contorno") {
var Ec = wa(vc); if (!Ec) return { ok: false };
return { ok: true, p: [d(vc.cx, 0), d(vc.cz, 0)], d: null, c: [d(vc.cx, 0), d(vc.cz, 0)], r: Ec, circulo: true };
}
var Fc = xa(vc, mc.r, mc.i); if (!Fc) return { ok: false };
return { ok: true, p: l(Fc.b, n(Fc.d, pc)), d: Fc.d, base: Fc.b };
}
var Gc = lc.familia[qc];
if (Gc) {
var Hc = d(Gc.rotY, 0), Ic = [d(Gc.x, 0), d(Gc.z, 0)];
if (mc.r === "centro") { var Jc = sa(Hc); return { ok: true, p: l(Ic, n(Jc, pc)), d: Jc, base: Ic }; }
if (mc.r === "topo") return { ok: true, p: Ic, d: null, y: d(Gc.y, 0) };
return { ok: true, p: Ic, d: null };
}
var Kc = lc.eixo[qc];
if (Kc) {
var Lc = [d(Kc.x0, 0), d(Kc.z0, 0)], Mc = q([d(Kc.x1, 0) - Lc[0], d(Kc.z1, 0) - Lc[1]]); if (!Mc) return { ok: false };
return { ok: true, p: l(Lc, n(Mc, pc)), d: Mc, base: Lc };
}
var Nc = lc.cobertura[qc];
if (Nc && mc.r === "plano") {
var Oc = b(Nc.planos)[Math.round(d(mc.i, 0))]; if (!Oc) return { ok: false };
var Pc = d(Oc.rotX, 0), Qc = n(sa(d(Oc.rotY, 0)), Pc >= 0 ? 1 : -1);
return { ok: true, p: oc || [d(Oc.cx, 0), d(Oc.cz, 0)], d: null, incl: c(Nc.inclinacao) ? Nc.inclinacao : Math.tan(Math.abs(Pc)) * 100, desce: Qc };
}
var Rc = lc.anot[qc];
if (Rc && Rc.tipo === "linha") {
if (Rc.arco) {
var Sc = Rc.arco; return { ok: true, p: [d(Sc.cx, 0), d(Sc.cy, 0)], d: null, c: [d(Sc.cx, 0), d(Sc.cy, 0)], r: d(Sc.r, 0), a0: d(Sc.a0, 0), a1: d(Sc.a1, 0), circulo: !(c(Sc.a0) && c(Sc.a1)) };
}
var Tc = b(Rc.pts), Uc = Math.round(d(mc.i, 0)); if (!Tc[Uc] || !Tc[Uc + 1]) return { ok: false };
var Vc = [Tc[Uc].x, Tc[Uc].y], Wc = q(m([Tc[Uc + 1].x, Tc[Uc + 1].y], Vc)); if (!Wc) return { ok: false };
return { ok: true, p: l(Vc, n(Wc, pc)), d: Wc, base: Vc };
}
return { ok: false, orfa: true };
}
function za(lc, mc, nc, oc) {
var pc = mc[0] * oc[1] - mc[1] * oc[0]; if (Math.abs(pc) < 1e-9) return null;
var qc = ((nc[0] - lc[0]) * oc[1] - (nc[1] - lc[1]) * oc[0]) / pc;
return l(lc, n(mc, qc));
}
function Aa(lc, mc, nc) {
var oc = b(mc.refs).map(function (Pc) { return ya(lc, Pc, nc); });
if (!oc.length || oc.some(function (Pc) { return !Pc.ok; })) return { ok: false, orfa: oc.some(function (Pc) { return Pc.orfa; }) };
var pc = mc.cota;
if (pc === "linear" || pc === "alinhada" || pc === "coordenada") {
if (oc.length < 2) return { ok: false };
var qc = null;
if (mc.orient === "h") qc = [1, 0]; else if (mc.orient === "v") qc = [0, 1];
else if (mc.dirMed && c(+mc.dirMed.x) && c(+mc.dirMed.y)) qc = q([+mc.dirMed.x, +mc.dirMed.y]);
if (!qc && pc !== "linear") {
for (var rc = 0; rc < oc.length && !qc; rc++) if (oc[rc].d) qc = r(oc[rc].d);
if (!qc) qc = q(m(oc[oc.length - 1].p, oc[0].p));
if (!qc && mc.dir) qc = q([d(mc.dir.x, 1), d(mc.dir.y, 0)]);
}
if (!qc) qc = [1, 0];
if (o(m(oc[oc.length - 1].p, oc[0].p), qc) < 0) qc = n(qc, -1);
var sc = r(qc), tc = oc.map(function (Pc) { return o(Pc.p, qc); });
var uc = [];
if (pc === "coordenada") {
for (var vc = 0; vc < tc.length; vc++) uc.push({ valor: f(Math.abs(tc[vc] - tc[0])) });
var wc = 0; uc.forEach(function (Pc) { if (Pc.valor > wc) wc = Pc.valor; });
return { ok: true, tipo: pc, valor: wc, total: wc, segs: uc, eqOk: true,
geo: { n: qc, t: sc, ts: tc, lineT: o(oc[0].p, sc) + d(mc.off, 0.6), pts: oc.map(function (Pc) { return Pc.p; }) } };
}
for (var xc = 0; xc + 1 < tc.length; xc++) uc.push({ valor: f(Math.abs(tc[xc + 1] - tc[xc])) });
var yc = f(Math.abs(tc[tc.length - 1] - tc[0]));
var zc = uc.length >= 2 ? uc.every(function (Pc) { return Math.abs(Pc.valor - uc[0].valor) < 0.0005; }) : true;
var Ac = o(oc[0].p, sc) + d(mc.off, 0.6);
return { ok: true, tipo: pc, valor: uc.length === 1 ? uc[0].valor : yc, total: yc, segs: uc, eqOk: zc,
geo: { n: qc, t: sc, ts: tc, lineT: Ac, pts: oc.map(function (Pc) { return Pc.p; }) } };
}
if (pc === "angular") {
if (oc.length < 2 || !oc[0].d || !oc[1].d) return { ok: false };
var Bc = za(oc[0].p, oc[0].d, oc[1].p, oc[1].d); if (!Bc) return { ok: false, paralelas: true };
var Cc = q(m(oc[0].p, Bc)) || oc[0].d, Dc = q(m(oc[1].p, Bc)) || oc[1].d;
var Ec = Math.acos(Math.max(-1, Math.min(1, o(Cc, Dc)))) * 180 / Math.PI;
return { ok: true, tipo: pc, valor: f(Ec), total: f(Ec), segs: [{ valor: f(Ec) }], eqOk: true, geo: { O: Bc, v1: Cc, v2: Dc, raio: Math.max(0.05, d(mc.off, 0.8)) } };
}
if (pc === "radial" || pc === "diametro" || pc === "arco") {
var Fc = oc[0]; if (!Fc.c || !(Fc.r > 0)) return { ok: false };
var Gc = d(mc.ang, Math.PI / 4), Hc;
if (pc === "radial") Hc = Fc.r; else if (pc === "diametro") Hc = 2 * Fc.r;
else { if (!c(Fc.a0) || !c(Fc.a1)) return { ok: false }; var Ic = Fc.a1 - Fc.a0; while (Ic < 0) Ic += 2 * Math.PI; Hc = Fc.r * Ic; }
return { ok: true, tipo: pc, valor: f(Hc), total: f(Hc), segs: [{ valor: f(Hc) }], eqOk: true, geo: { c: Fc.c, r: Fc.r, ang: Gc, a0: Fc.a0, a1: Fc.a1, off: d(mc.off, 0.3) } };
}
if (pc === "elevacao") {
var Jc = oc[0], Kc = null;
if (c(Jc.y)) Kc = Jc.y;
else if (nc.corte) Kc = -Jc.p[1];
else if (c(nc.nivelY)) Kc = nc.nivelY;
if (!c(Kc)) return { ok: false };
return { ok: true, tipo: pc, valor: f(Kc), total: f(Kc), segs: [{ valor: f(Kc) }], eqOk: true, geo: { p: Jc.p } };
}
if (pc === "inclinacao") {
var Lc = oc[0], Mc = null, Nc = null;
if (c(Lc.incl)) { Mc = Lc.incl; Nc = Lc.desce; }
else if (oc.length >= 2) {
var Oc = m(oc[1].p, oc[0].p);
if (nc.corte && Math.abs(Oc[0]) > 1e-6) { Mc = Math.abs(Oc[1] / Oc[0]) * 100; Nc = q(Oc[1] > 0 ? Oc : n(Oc, -1)); Lc = { p: n(l(oc[0].p, oc[1].p), 0.5) }; }
else if (!nc.corte && c(oc[0].y) && c(oc[1].y) && p(Oc) > 1e-6) { Mc = Math.abs(oc[1].y - oc[0].y) / p(Oc) * 100; Nc = q(oc[1].y <= oc[0].y ? Oc : n(Oc, -1)); Lc = { p: n(l(oc[0].p, oc[1].p), 0.5) }; }
} else if (c(+mc.inclManual)) { Mc = +mc.inclManual; Nc = q([d(mc.dir && mc.dir.x, 1), d(mc.dir && mc.dir.y, 0)]); }
if (!c(Mc)) return { ok: false };
return { ok: true, tipo: pc, valor: f(Mc), total: f(Mc), segs: [{ valor: f(Mc) }], eqOk: true, geo: { p: Lc.p, desce: Nc || [1, 0] } };
}
return { ok: false };
}
function Ba(lc) {
if (!lc.ext.anot7) lc.ext.anot7 = { itens: {}, ordem: [], revs: {}, ordemR: [], tipos: { cota: {}, texto: {} }, ordemT: [], estilos: {}, ordemEst: [], padroes: {}, ordemPad: [] };
return lc.ext.anot7;
}
function Ca(lc, mc) { return Array.isArray(lc) && lc.length >= (mc || 1) && lc.every(function (nc) { return !!nc && c(+nc.x) && c(+nc.y); }); }
function Da(lc) { return Array.isArray(lc) && lc.length >= 1 && lc.length <= 60 && lc.every(function (mc) { return !!mc && typeof mc === "object" && !Array.isArray(mc) && (mc.el != null || (c(+mc.x) && c(+mc.y))); }); }
function Ea(lc) {
if (!lc || lc.id == null || typeof lc.vista !== "string" || !lc.vista || !ba[lc.tipo]) return false;
switch (lc.tipo) {
case "cota": return !!ca[lc.cota] && Da(lc.refs) && (lc.off == null || c(+lc.off)) &&
(lc.cota === "linear" || lc.cota === "alinhada" || lc.cota === "angular" || lc.cota === "coordenada" ? lc.refs.length >= 2 : true);
case "texto": return c(+lc.x) && c(+lc.y) && String(lc.texto || "").trim().length > 0;
case "simbolo": return c(+lc.x) && c(+lc.y) && !!$[lc.simbolo];
case "nivelCota": return c(+lc.x) && c(+lc.y) && c(+lc.cotaZ) && Math.abs(+lc.cotaZ) < 1e4;
case "notaChave": return c(+lc.x) && c(+lc.y) && String(lc.chave || "").trim().length > 0;
case "nuvem": return Ca(lc.pts, 3) && lc.revisao != null && lc.revisao !== "";
case "linha": return lc.arco ? (c(+lc.arco.cx) && c(+lc.arco.cy) && +lc.arco.r > 0) : Ca(lc.pts, 2);
case "regiao": return Ca(lc.pts, 3);
case "componente": return c(+lc.x) && c(+lc.y) && !!aa[lc.comp];
case "legenda": return c(+lc.x) && c(+lc.y);
}
return false;
}
function Fa(lc) {
var mc = g(lc); delete mc.op;
if (mc.texto != null) mc.texto = String(mc.texto).slice(0, 2000);
if (mc.chave != null) mc.chave = String(mc.chave).slice(0, 20);
return mc;
}
function Ga(lc) {
if (!lc || !da[lc.op]) return undefined;
if (lc.op === "anot2d") return Ea(lc);
if (lc.op === "anot2dAjustar") return lc.id != null && !!lc.campos && typeof lc.campos === "object" && !Array.isArray(lc.campos) &&
Object.keys(lc.campos).length > 0 && Object.keys(lc.campos).every(function (mc) { return ea[mc]; }) &&
(lc.campos.refs == null || Da(lc.campos.refs)) && (lc.campos.pts == null || Ca(lc.campos.pts, 2)) &&
(lc.campos.cor == null || lc.campos.cor === "" || /^#[0-9a-fA-F]{6}$/.test(String(lc.campos.cor)));
if (lc.op === "anot2dTipo") return lc.id != null && (lc.cat === "cota" || lc.cat === "texto") && (lc.remover === true || String(lc.nome || "").trim().length > 0) &&
(lc.valores == null || (typeof lc.valores === "object" && !Array.isArray(lc.valores)));
if (lc.op === "anot2dEstilo") {
if (typeof lc.id !== "string" || !S.test(lc.id)) return false;
if (lc.remover === true) return true;
return T(lc.nome).length > 0 && !!u[Math.round(d(lc.pena, 0))] && (lc.cor == null || lc.cor === "" || /^#[0-9a-fA-F]{6}$/.test(String(lc.cor))) &&
(lc.padrao == null || (typeof lc.padrao === "string" && S.test(lc.padrao)));
}
if (lc.op === "anot2dPadrao") {
if (typeof lc.id !== "string" || !S.test(lc.id)) return false;
if (lc.remover === true) return true;
return T(lc.nome).length > 0 && Array.isArray(lc.mm) && lc.mm.length >= 2 && lc.mm.length <= 12 && lc.mm.length % 2 === 0 &&
lc.mm.every(function (mc) { return typeof mc === "number" && isFinite(mc) && mc >= 0.05 && mc <= 60; });
}
if (lc.op === "revisao") return lc.id != null && String(lc.numero || "").trim().length > 0;
return undefined;
}
function Ha(lc, mc) {
if (!lc || !lc.op) return false;
var nc = mc.ext.anot7;
if (lc.op === "anot2d") {
if (!Ea(lc)) return false;
nc = Ba(mc);
nc.itens[lc.id] = Fa(lc); nc.itens[lc.id].id = lc.id;
if (nc.ordem.indexOf(lc.id) < 0) nc.ordem.push(lc.id);
return true;
}
if (lc.op === "anot2dAjustar") {
if (!nc || !nc.itens[lc.id] || Ga(lc) !== true) return false;
var oc = nc.itens[lc.id], pc = g(oc);
Object.keys(lc.campos).forEach(function (Dc) { pc[Dc] = g(lc.campos[Dc]); });
if (!Ea(pc)) return false;
nc.itens[lc.id] = pc;
return true;
}
if (lc.op === "anot2dEstilo" || lc.op === "anot2dPadrao") {
if (Ga(lc) !== true) return false;
nc = Ba(mc);
var qc = lc.op === "anot2dEstilo", rc = qc ? nc.estilos : nc.padroes, sc = qc ? nc.ordemEst : nc.ordemPad;
if (lc.remover === true) { if (!rc[lc.id]) return false; delete rc[lc.id]; sc.splice(sc.indexOf(lc.id), 1); return true; }
var tc = T(lc.nome).toLowerCase(), uc = false;
(qc ? Object.keys(M).map(function (Dc) { return { id: Dc, nome: Dc }; }) : O).forEach(function (Dc) { if (Dc.id !== lc.id && Dc.nome.toLowerCase() === tc) uc = true; });
sc.forEach(function (Dc) { if (Dc !== lc.id && rc[Dc].nome.toLowerCase() === tc) uc = true; });
if (uc) return false;
if (qc) rc[lc.id] = { id: lc.id, nome: T(lc.nome), pena: Math.round(d(lc.pena, 1)), cor: lc.cor || "", padrao: lc.padrao || "continua" };
else rc[lc.id] = { id: lc.id, nome: T(lc.nome), mm: lc.mm.map(function (Dc) { return e(Dc); }) };
if (sc.indexOf(lc.id) < 0) sc.push(lc.id);
return true;
}
if (lc.op === "anot2dTipo" && lc.remover === true) {
if (Ga(lc) !== true || !nc || !nc.tipos[lc.cat] || !nc.tipos[lc.cat][lc.id]) return false;
delete nc.tipos[lc.cat][lc.id]; var vc = nc.ordemT.indexOf(lc.cat + ":" + lc.id); if (vc >= 0) nc.ordemT.splice(vc, 1);
return true;
}
if (lc.op === "anot2dTipo") {
if (Ga(lc) !== true) return false;
nc = Ba(mc);
var wc = lc.cat === "cota" ? A : I;
var xc = nc.tipos[lc.cat][lc.base] || ia(wc, lc.base) || nc.tipos[lc.cat][lc.id] || ia(wc, lc.id) || wc[lc.cat === "cota" ? 0 : 1];
var yc = g(xc); yc.id = String(lc.id); yc.nome = String(lc.nome).trim().slice(0, 80); yc.ra = false;
Object.keys(lc.valores || {}).forEach(function (Dc) { if (Dc !== "id" && Dc !== "estilo" && Dc !== "ra") yc[Dc] = g(lc.valores[Dc]); });
if (ia(wc, yc.id)) yc.id = yc.id + "-p";
nc.tipos[lc.cat][yc.id] = yc; if (nc.ordemT.indexOf(lc.cat + ":" + yc.id) < 0) nc.ordemT.push(lc.cat + ":" + yc.id);
return true;
}
if (lc.op === "revisao") {
if (Ga(lc) !== true) return false;
nc = Ba(mc);
nc.revs[lc.id] = { id: lc.id, numero: String(lc.numero).trim().slice(0, 12), data: h(lc.data).slice(0, 20), descricao: h(lc.descricao).slice(0, 300), emitidoPor: h(lc.emitidoPor).slice(0, 80) };
if (nc.ordemR.indexOf(lc.id) < 0) nc.ordemR.push(lc.id);
return true;
}
if (lc.op === "mover" && nc && nc.itens[lc.id]) {
var zc = d(lc.dx, 0), Ac = d(lc.dy, 0), Bc = nc.itens[lc.id];
if (!zc && !Ac) return true;
["x", "lx"].forEach(function (Dc) { if (c(+Bc[Dc])) Bc[Dc] = f(+Bc[Dc] + zc); });
["y", "ly"].forEach(function (Dc) { if (c(+Bc[Dc])) Bc[Dc] = f(+Bc[Dc] + Ac); });
b(Bc.pts).forEach(function (Dc) { Dc.x = f(+Dc.x + zc); Dc.y = f(+Dc.y + Ac); });
if (Bc.arco) { Bc.arco.cx = f(+Bc.arco.cx + zc); Bc.arco.cy = f(+Bc.arco.cy + Ac); }
b(Bc.refs).forEach(function (Dc) { if (Dc.el == null || Dc.el === "") { if (c(+Dc.x)) Dc.x = f(+Dc.x + zc); if (c(+Dc.y)) Dc.y = f(+Dc.y + Ac); } });
return true;
}
if (lc.op === "apagar" && nc && nc.itens[lc.id]) {
delete nc.itens[lc.id]; nc.ordem.splice(nc.ordem.indexOf(lc.id), 1); return true;
}
if (lc.op === "apagar" && nc && nc.revs[lc.id]) {
var Cc = nc.ordem.some(function (Dc) { var Ec = nc.itens[Dc]; return Ec && Ec.tipo === "nuvem" && String(Ec.revisao) === String(lc.id); });
if (Cc) return false;
delete nc.revs[lc.id]; nc.ordemR.splice(nc.ordemR.indexOf(lc.id), 1); return true;
}
return false;
}
function Ia(lc, mc) {
var nc = parseInt(String(lc.numero).replace(/\D+/g, ""), 10), oc = parseInt(String(mc.numero).replace(/\D+/g, ""), 10);
if (isFinite(nc) && isFinite(oc) && nc !== oc) return nc - oc;
return String(lc.numero) < String(mc.numero) ? -1 : String(lc.numero) > String(mc.numero) ? 1 : 0;
}
function Ja(lc, mc) {
var nc = lc.ext.anot7; if (!nc) return;
var oc = { cota: [], texto: [] };
nc.ordemT.forEach(function (tc) { var uc = tc.split(":"), vc = uc.shift(), wc = uc.join(":"); if (nc.tipos[vc] && nc.tipos[vc][wc]) oc[vc].push(nc.tipos[vc][wc]); });
var pc = nc.ordem.map(function (tc) { return nc.itens[tc]; });
var qc = nc.ordemR.map(function (tc) { return g(nc.revs[tc]); }).sort(Ia);
var rc = { itens: pc, revisoes: qc, tipos: oc, violadas: [], orfas: [],
estilos: b(nc.ordemEst).map(function (tc) { return g(nc.estilos[tc]); }), padroes: b(nc.ordemPad).map(function (tc) { return g(nc.padroes[tc]); }) };
mc.anot2d = rc;
var sc = ta(mc);
pc.forEach(function (tc) {
if (tc.tipo !== "cota") return;
var uc = Aa(sc, tc, { corte: /^d2c-/.test(tc.vista), vista: tc.vista, proj: va(tc.vista) });
tc.calc = uc.ok ? { valor: uc.valor, total: uc.total, segs: uc.segs.map(function (vc) { return vc.valor; }), eqOk: uc.eqOk } : { erro: true, orfa: !!uc.orfa };
if (!uc.ok && uc.orfa) rc.orfas.push(tc.id);
if (uc.ok && tc.travada && c(+tc.valorTravado) && Math.abs(uc.valor - +tc.valorTravado) > 0.0005)
rc.violadas.push({ id: tc.id, valor: uc.valor, travado: +tc.valorTravado, motivo: "travada" });
if (uc.ok && tc.eq && !uc.eqOk) rc.violadas.push({ id: tc.id, valor: uc.valor, motivo: "igualdade" });
});
qc.forEach(function (tc) {
var uc = {}, vc = 0;
pc.forEach(function (wc) { if (wc.tipo === "nuvem" && String(wc.revisao) === String(tc.id)) { vc++; uc[wc.vista] = 1; } });
tc.nuvens = vc; tc.vistas = Object.keys(uc);
});
}
var Ka = null;
function La(lc) {
if (!lc || typeof lc.estender !== "function") return false;
Ka = lc;
lc.estender({ nome: "anotacaoP7", aplicar: Ha, fim: Ja, valida: Ga });
return true;
}
function Ma(lc) { try { var mc = a.BimModeloVista; return mc && mc.raizAnotacao ? mc.raizAnotacao(lc) : lc; } catch (nc) { return lc; } }
function Na(lc, mc) {
var nc = lc && lc.anot2d, oc = Ma(mc), pc = b(nc && nc.itens).filter(function (sc) { return sc && sc.vista === oc; }), qc = a.BimAnotDerivadas;
if (qc) { var rc = b(qc(lc, oc)); if (rc.length) pc = pc.concat(rc); }
return pc;
}
function Oa(lc, mc) {
var nc = lc && lc.anot2d; var oc = b(nc && nc.itens); for (var pc = 0; pc < oc.length; pc++) if (String(oc[pc].id) === String(mc)) return oc[pc];
var qc = a.BimAnotDerivadas; if (qc && String(mc).indexOf("di|") === 0) { var rc = b(qc(lc, String(mc).split("|")[1])); for (var sc = 0; sc < rc.length; sc++) if (rc[sc].id === mc) return rc[sc]; }
return null;
}
function Pa(lc) { var mc = lc && lc.anot2d; return b(mc && mc.revisoes).map(g); }
function Qa(lc) { var mc = Pa(lc); return mc.length ? mc[mc.length - 1] : null; }
function Ra(lc) {
var mc = 0; Pa(lc).forEach(function (oc) { var pc = parseInt(String(oc.numero).replace(/\D+/g, ""), 10); if (isFinite(pc) && pc > mc) mc = pc; });
var nc = Pa(lc).length ? mc + 1 : 1;
return "R" + (nc < 10 ? "0" : "") + nc;
}
function Sa(lc) { var mc = lc && lc.anot2d; return b(mc && mc.violadas).map(g); }
function Ta(lc, mc, nc) {
var oc = m(nc, mc), pc = o(oc, oc); if (pc < 1e-12) return p(m(lc, mc));
var qc = Math.max(0, Math.min(1, o(m(lc, mc), oc) / pc)); return p(m(lc, l(mc, n(oc, qc))));
}
function Ua(lc, mc) {
var nc = [d(mc.cx, 0), d(mc.cz, 0)], oc = d(mc.rotY, 0), pc = ra(oc), qc = sa(oc), rc = m(lc, nc);
return Math.abs(o(rc, pc)) <= d(mc.comprimento, 0) / 2 + 1e-9 && Math.abs(o(rc, qc)) <= d(mc.espessura, 0) / 2 + 1e-9;
}
function Va(lc, mc) {
var nc = false;
for (var oc = 0, pc = mc.length - 1; oc < mc.length; pc = oc++) {
var qc = mc[oc], rc = mc[pc];
if (((qc[1] > lc[1]) !== (rc[1] > lc[1])) && (lc[0] < (rc[0] - qc[0]) * (lc[1] - qc[1]) / (rc[1] - qc[1]) + qc[0])) nc = !nc;
}
return nc;
}
function Wa(lc, mc, nc, oc, pc, qc, rc) {
var sc = null, tc = ta(lc);
var uc = /^d2c-/.test(String(pc == null ? "" : pc));
var vc = qc === "face" ? { eixo: 1, centro: 1 } : qc === "eixo" ? { "face+": 1, "face-": 1, fim0: 1, fim1: 1, aresta: 1 } : {};
function wc(Bc, Cc, Dc) { if (vc[Bc.r] && Bc.el != null && !(tc.eixo[Bc.el])) return; if (Cc <= nc && (!sc || Cc < sc.dist - 1e-9)) sc = { ref: Bc, dist: Cc, rotulo: Dc }; }
function xc(Bc, Cc) { return f(o(m(mc, Bc), Cc)); }
var yc = { x: f(mc[0]), y: f(mc[1]) };
if (uc && (oc === "topo" || oc === "plano")) return null;
if (oc === "topo") {
var zc = null;
b(lc && lc.caixas).forEach(function (Bc) {
if (!Bc || (Bc.tipo !== "laje" && Bc.tipo !== "pilar" && Bc.tipo !== "viga" && Bc.tipo !== "parede")) return;
var Cc = Bc.contorno ? Va(mc, Bc.contorno.map(function (Ec) { return [Ec.x, Ec.z]; })) : Ua(mc, Bc);
if (!Cc) return;
var Dc = d(Bc.cy, 0) + d(Bc.altura, 0) / 2;
if (rc && c(+rc.yMax) && Dc > +rc.yMax + 1e-6) return;
if (!zc || Dc > zc.top) zc = { c: Bc, top: Dc };
});
if (zc) return { ref: { el: zc.c.id, r: "topo", x: yc.x, y: yc.y }, dist: 0, rotulo: "topo da " + (zc.c.tipo || "peça") };
return { ref: { r: "nivel", x: yc.x, y: yc.y }, dist: 0, rotulo: "nível da vista" };
}
if (oc === "plano") {
var Ac = null;
b(lc && lc.coberturas).forEach(function (Bc) {
b(Bc.planos).forEach(function (Cc, Dc) {
var Ec = { cx: Cc.cx, cz: Cc.cz, rotY: Cc.rotY, comprimento: Cc.comprimento, espessura: d(Cc.largura, 0) * Math.cos(d(Cc.rotX, 0)) };
if (Ua(mc, Ec)) Ac = { ref: { el: Bc.id, r: "plano", i: Dc, x: yc.x, y: yc.y }, dist: 0, rotulo: "água " + (Dc + 1) + " da cobertura" };
});
});
if (!Ac) b(lc && lc.caixas).forEach(function (Bc) {
if (!Bc || Bc.tipo !== "rampa" || !Bc.rampa) return;
var Cc = d(Bc.rampa.calc && Bc.rampa.calc.comprimentoSegmento, 0);
b(Bc.rampa.lances).forEach(function (Dc, Ec) {
var Fc = [Math.cos(d(Dc.ang, 0)), Math.sin(d(Dc.ang, 0))], Gc = m(mc, [d(Dc.x, 0), d(Dc.z, 0)]), Hc = o(Gc, Fc), Ic = o(Gc, [-Fc[1], Fc[0]]);
var Jc = Cc > 0 ? Cc : Math.max.apply(null, b(Dc.perfil).map(function (Kc) { return d(Kc.u, 0); }).concat([0]));
if (Hc >= -1e-9 && Hc <= Jc + 1e-9 && Math.abs(Ic) <= d(Dc.largura, 1.2) / 2 + 1e-9) Ac = { ref: { el: Bc.id, r: "rampa", i: Ec, x: yc.x, y: yc.y }, dist: 0, rotulo: "rampa (segmento " + (Ec + 1) + ")" };
});
});
return Ac;
}
b(lc && lc.caixas).forEach(function (Bc) {
if (!Bc || Bc.id == null || uc) return;
var Cc = wa(Bc);
if (Cc) {
var Dc = [d(Bc.cx, 0), d(Bc.cz, 0)], Ec = Math.abs(p(m(mc, Dc)) - Cc);
if (oc === "circulo") wc({ el: Bc.id, r: "contorno", x: yc.x, y: yc.y }, Ec, "contorno do pilar");
else wc({ el: Bc.id, r: "centro", x: yc.x, y: yc.y }, p(m(mc, Dc)), "centro do pilar");
return;
}
if (Bc.arco) {
var Fc = oc === "circulo" ? i("BimCurva", "./bimcurva.js") : null;
if (Fc) ["face+", "face-", "eixo"].forEach(function (Qc) { var Rc = Fc.refArco(Bc, Qc); if (Rc) wc({ el: Bc.id, r: Qc, x: yc.x, y: yc.y }, Math.abs(p(m(mc, Rc.c)) - Rc.r) * (Qc === "eixo" ? 1.6 : 1), (Qc === "eixo" ? "eixo" : "face") + " da parede curva"); });
return;
}
if (oc === "circulo") return;
if (Array.isArray(Bc.contorno) && Bc.contorno.length >= 3) {
Bc.contorno.forEach(function (Qc, Rc) {
var Sc = [Qc.x, Qc.z], Tc = [Bc.contorno[(Rc + 1) % Bc.contorno.length].x, Bc.contorno[(Rc + 1) % Bc.contorno.length].z], Uc = q(m(Tc, Sc)); if (!Uc) return;
wc({ el: Bc.id, r: "aresta", i: Rc, s: xc(Sc, Uc), x: yc.x, y: yc.y }, Ta(mc, Sc, Tc), "aresta da laje");
});
return;
}
var Gc = [d(Bc.cx, 0), d(Bc.cz, 0)], Hc = d(Bc.rotY, 0), Ic = ra(Hc), Jc = sa(Hc), Kc = d(Bc.comprimento, 0), Lc = d(Bc.espessura, 0);
var Mc = Bc.tipo === "parede" ? "parede" : (Bc.tipo || "peça");
var Nc = Bc.tipo === "laje" ? 2 : 1;
[["face+", Lc / 2], ["face-", -Lc / 2]].forEach(function (Qc) {
var Rc = l(Gc, n(Jc, Qc[1])), Sc = l(Rc, n(Ic, -Kc / 2)), Tc = l(Rc, n(Ic, Kc / 2));
wc({ el: Bc.id, r: Qc[0], s: xc(Rc, Ic), x: yc.x, y: yc.y }, Ta(mc, Sc, Tc) * Nc, (Bc.tipo === "laje" ? "borda da " : "face da ") + Mc);
});
[["fim0", -Kc / 2], ["fim1", Kc / 2]].forEach(function (Qc) {
var Rc = l(Gc, n(Ic, Qc[1])), Sc = l(Rc, n(Jc, -Lc / 2)), Tc = l(Rc, n(Jc, Lc / 2));
wc({ el: Bc.id, r: Qc[0], s: xc(Rc, Jc), x: yc.x, y: yc.y }, Ta(mc, Sc, Tc) * Nc, (Bc.tipo === "laje" ? "borda da " : "ponta da ") + Mc);
});
if (Bc.tipo === "parede" || Bc.tipo === "viga") {
var Oc = l(Gc, n(Ic, -Kc / 2)), Pc = l(Gc, n(Ic, Kc / 2));
wc({ el: Bc.id, r: "eixo", s: xc(Gc, Ic), x: yc.x, y: yc.y }, Ta(mc, Oc, Pc) * 1.6, "eixo da " + Mc);
}
});
if (oc !== "circulo" && !uc) {
b(lc && lc.familias).forEach(function (Bc) {
if (!Bc || Bc.id == null) return;
var Cc = [d(Bc.x, 0), d(Bc.z, 0)], Dc = sa(d(Bc.rotY, 0));
wc({ el: Bc.id, r: "centro", s: xc(Cc, Dc), x: yc.x, y: yc.y }, p(m(mc, Cc)) * 1.2, "centro da " + (Bc.host ? "abertura" : "família"));
});
b(lc && lc.eixos).forEach(function (Bc) {
var Cc = [d(Bc.x0, 0), d(Bc.z0, 0)], Dc = [d(Bc.x1, 0), d(Bc.z1, 0)], Ec = q(m(Dc, Cc)); if (!Ec) return;
wc({ el: Bc.id, r: "eixo", s: xc(Cc, Ec), x: yc.x, y: yc.y }, Ta(mc, Cc, Dc), "eixo " + (Bc.nome || ""));
});
}
Na(lc, pc).forEach(function (Bc) {
if (Bc.tipo !== "linha") return;
if (Bc.arco) {
var Cc = Bc.arco, Dc = Math.abs(p(m(mc, [d(Cc.cx, 0), d(Cc.cy, 0)])) - d(Cc.r, 0));
if (oc === "circulo") wc({ el: Bc.id, r: "arco", x: yc.x, y: yc.y }, Dc, "arco de detalhe");
return;
}
if (oc === "circulo") return;
var Ec = b(Bc.pts);
for (var Fc = 0; Fc + 1 < Ec.length; Fc++) {
var Gc = [Ec[Fc].x, Ec[Fc].y], Hc = [Ec[Fc + 1].x, Ec[Fc + 1].y], Ic = q(m(Hc, Gc)); if (!Ic) continue;
wc({ el: Bc.id, r: "seg", i: Fc, s: xc(Gc, Ic), x: yc.x, y: yc.y }, Ta(mc, Gc, Hc), "linha de detalhe");
}
});
return sc;
}
function Xa(lc) {
var mc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "cota", cota: lc.cota || "alinhada", refs: g(b(lc.refs)), off: e(d(lc.off, 0.6)) };
if (lc.tipoCota) mc.tipoCota = lc.tipoCota;
if (lc.orient === "h" || lc.orient === "v") mc.orient = lc.orient;
if (lc.prefixo) mc.prefixo = String(lc.prefixo); if (lc.sufixo) mc.sufixo = String(lc.sufixo);
if (lc.eq) mc.eq = true;
if (c(+lc.ang)) mc.ang = e(+lc.ang);
if (c(+lc.lx) && c(+lc.ly)) { mc.lx = e(+lc.lx); mc.ly = e(+lc.ly); }
if (lc.dir) mc.dir = { x: f(d(lc.dir.x, 1)), y: f(d(lc.dir.y, 0)) };
if (c(+lc.inclManual)) mc.inclManual = +lc.inclManual;
if (lc.dirMed && c(+lc.dirMed.x) && c(+lc.dirMed.y)) mc.dirMed = { x: f(+lc.dirMed.x), y: f(+lc.dirMed.y) };
if (lc.txt != null && lc.txt !== "") mc.txt = String(lc.txt).slice(0, 120);
if (lc.unidade === "m" || lc.unidade === "cm" || lc.unidade === "mm") mc.unidade = lc.unidade;
if (c(+lc.casas) && lc.casas !== "" && lc.casas != null) mc.casas = Math.max(0, Math.min(4, Math.round(+lc.casas)));
if (lc.graus) mc.graus = true;
if (lc.auto) mc.auto = String(lc.auto).slice(0, 30);
return Ea(mc) ? { ok: true, op: mc } : { ok: false, motivo: "Cota incompleta: faltam referências." };
}
function Ya(lc, mc, nc, oc) {
var pc = Aa(ta(lc), mc, oc || {}); if (!pc.ok) return d(mc.off, 0.6);
if (pc.geo && pc.geo.t) return e(o(nc, pc.geo.t) - o(pc.geo.pts[0], pc.geo.t));
if (pc.geo && pc.geo.O) return e(Math.max(0.05, p(m(nc, pc.geo.O))));
if (pc.geo && pc.geo.c) return e(p(m(nc, pc.geo.c)) - pc.geo.r);
return d(mc.off, 0.6);
}
function Za(lc) {
var mc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "texto", x: e(+lc.x), y: e(+lc.y), texto: String(lc.texto || "").trim(), tipoTexto: lc.tipoTexto || "t25" };
if (lc.comLider && c(+lc.lx) && c(+lc.ly)) { mc.comLider = true; mc.lx = e(+lc.lx); mc.ly = e(+lc.ly); }
if (lc.alinhH) mc.alinhH = lc.alinhH; if (c(+lc.rot)) mc.rot = e(+lc.rot);
if (lc.cot === "o" || lc.cot === "d") mc.cot = lc.cot;
return Ea(mc) ? { ok: true, op: mc } : { ok: false, motivo: "Escreva o texto." };
}
function _a(lc) {
var mc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "simbolo", x: e(+lc.x), y: e(+lc.y), simbolo: lc.simbolo || "norte", rot: e(d(lc.rot, 0)) };
return Ea(mc) ? { ok: true, op: mc } : { ok: false, motivo: "Símbolo desconhecido." };
}
function $a(lc) {
var mc = String(lc.cotaZ == null ? "" : lc.cotaZ).trim(), nc = mc === "" ? NaN : Number(mc.replace(",", "."));
var oc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "nivelCota", x: e(+lc.x), y: e(+lc.y), nomeNivel: String(lc.nomeNivel == null ? "Nível" : lc.nomeNivel).trim().slice(0, 40), cotaZ: isFinite(nc) ? e(nc) : NaN, lado: lc.lado === "esq" ? "esq" : "dir" };
if (lc.auto) oc.auto = true;
return Ea(oc) ? { ok: true, op: oc } : { ok: false, motivo: "Informe a cota do nível (em metros, ex.: 3,00)." };
}
function ab(lc) {
var mc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "notaChave", x: e(+lc.x), y: e(+lc.y), chave: String(lc.chave || "").trim(), texto: String(lc.texto || "").trim() };
if (c(+lc.lx) && c(+lc.ly)) { mc.comLider = true; mc.lx = e(+lc.lx); mc.ly = e(+lc.ly); }
return Ea(mc) ? { ok: true, op: mc } : { ok: false, motivo: "A nota-chave precisa da chave (ex.: 02.01)." };
}
function bb(lc) {
var mc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "nuvem", pts: b(lc.pts).map(function (nc) { return { x: e(+nc.x), y: e(+nc.y) }; }), revisao: lc.revisao };
return Ea(mc) ? { ok: true, op: mc } : { ok: false, motivo: "A nuvem precisa de 3 pontos e de uma revisão." };
}
function cb(lc, mc) {
var nc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "linha", estilo: (M[lc.estilo] || (mc && X(mc)[lc.estilo])) ? lc.estilo : "<Linhas finas>" };
if (lc.arco) nc.arco = { cx: e(+lc.arco.cx), cy: e(+lc.arco.cy), r: e(+lc.arco.r), a0: c(+lc.arco.a0) ? f(+lc.arco.a0) : undefined, a1: c(+lc.arco.a1) ? f(+lc.arco.a1) : undefined };
else nc.pts = b(lc.pts).map(function (oc) { return { x: e(+oc.x), y: e(+oc.y) }; });
if (nc.arco) { if (nc.arco.a0 === undefined) delete nc.arco.a0; if (nc.arco.a1 === undefined) delete nc.arco.a1; }
return Ea(nc) ? { ok: true, op: nc } : { ok: false, motivo: "A linha precisa de 2 pontos." };
}
function db(lc, mc) {
var nc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "regiao", pts: b(lc.pts).map(function (oc) { return { x: e(+oc.x), y: e(+oc.y) }; }),
mascara: !!lc.mascara, padrao: lc.mascara ? null : (N[lc.padrao] ? lc.padrao : "Diagonal ascendente"),
estilo: (M[lc.estilo] || (mc && X(mc)[lc.estilo])) ? lc.estilo : (lc.mascara ? "<Linhas invisíveis>" : "<Linhas finas>") };
if (nc.padrao == null) delete nc.padrao;
return Ea(nc) ? { ok: true, op: nc } : { ok: false, motivo: "A região precisa de 3 pontos." };
}
function eb(lc) {
var mc = aa[lc.comp];
var nc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "componente", comp: lc.comp, x: e(+lc.x), y: e(+lc.y), rot: e(d(lc.rot, 0)),
larg: e(d(lc.larg, mc ? mc.larg : 0.2)), alt: e(d(lc.alt, mc ? mc.alt : 0.1)) };
return Ea(nc) ? { ok: true, op: nc } : { ok: false, motivo: "Componente desconhecido." };
}
function fb(lc) {
var mc = { op: "anot2d", id: lc.id, vista: Ma(lc.vista), tipo: "legenda", x: e(+lc.x), y: e(+lc.y), titulo: String(lc.titulo || "LEGENDA").slice(0, 80) };
return Ea(mc) ? { ok: true, op: mc } : { ok: false, motivo: "Posição inválida." };
}
function gb(lc) {
var mc = { op: "revisao", id: lc.id, numero: String(lc.numero || "").trim(), data: h(lc.data), descricao: h(lc.descricao), emitidoPor: h(lc.emitidoPor) };
return Ga(mc) === true ? { ok: true, op: mc } : { ok: false, motivo: "A revisão precisa de número (ex.: R01)." };
}
function hb(lc, mc, nc) {
var oc = Oa(lc, mc); if (!oc || oc.tipo !== "cota") return { ok: false, motivo: "Selecione uma cota." };
if (!nc) return { ok: true, op: { op: "anot2dAjustar", id: mc, campos: { travada: false } } };
var pc = oc.calc || {}; if (!c(pc.valor)) return { ok: false, motivo: "A cota não está medindo nada agora." };
return { ok: true, op: { op: "anot2dAjustar", id: mc, campos: { travada: true, valorTravado: pc.valor } } };
}
function ib(lc, mc, nc, oc) {
var pc = n(oc, nc);
if (lc.caixa[mc.el]) { var qc = lc.caixa[mc.el]; return { op: "mover", id: qc.id, cx: e(d(qc.cx, 0) + pc[0]), cz: e(d(qc.cz, 0) + pc[1]) }; }
if (lc.familia[mc.el]) { var rc = lc.familia[mc.el]; return { op: "mover", id: rc.id, cx: e(d(rc.x, 0) + pc[0]), cz: e(d(rc.z, 0) + pc[1]) }; }
if (lc.eixo[mc.el]) { var sc = lc.eixo[mc.el]; return { op: "mover", id: sc.id, cx: e((d(sc.x0, 0) + d(sc.x1, 0)) / 2 + pc[0]), cz: e((d(sc.z0, 0) + d(sc.z1, 0)) / 2 + pc[1]) }; }
return null;
}
function jb(lc, mc) {
var nc = Oa(lc, mc); if (!nc || nc.tipo !== "cota" || (nc.cota !== "linear" && nc.cota !== "alinhada")) return { ok: false, motivo: "EQ vale para cota linear ou alinhada." };
if (b(nc.refs).length < 3) return { ok: false, motivo: "EQ precisa de 3 referências ou mais (cota em cadeia)." };
var oc = ta(lc), pc = Aa(oc, nc, {}); if (!pc.ok) return { ok: false, motivo: "A cota não está medindo." };
var qc = pc.geo.ts, rc = qc.length, sc = (qc[rc - 1] - qc[0]) / (rc - 1), tc = [], uc = {};
for (var vc = 1; vc < rc - 1; vc++) {
var wc = qc[0] + sc * vc - qc[vc]; if (Math.abs(wc) < 1e-6) continue;
var xc = nc.refs[vc]; if (uc[xc.el]) continue; uc[xc.el] = 1;
var yc = ib(oc, xc, wc, pc.geo.n);
if (!yc) return { ok: false, motivo: "Uma referência do meio não é uma peça que se move (ponto solto ou linha de detalhe)." };
tc.push(yc);
}
return { ok: true, ops: tc };
}
function kb(lc, mc, nc) {
var oc = Oa(lc, mc); if (!oc || !oc.travada || (oc.cota !== "linear" && oc.cota !== "alinhada")) return { ok: false, motivo: "A cota não está travada." };
var pc = ta(lc), qc = Aa(pc, oc, {}); if (!qc.ok) return { ok: false, motivo: "A cota não está medindo." };
var rc = b(oc.refs), sc = 0, tc = rc.length - 1;
var uc = nc != null ? (String(rc[tc].el) === String(nc) ? tc : sc) : tc;
var vc = uc === tc ? sc : tc, wc = vc === sc ? 1 : -1;
var xc = wc * (qc.valor - +oc.valorTravado);
var yc = ib(pc, rc[vc], xc, qc.geo.n);
return yc ? { ok: true, ops: [yc] } : { ok: false, motivo: "A outra ponta da cota não é uma peça que se move." };
}
function lb(lc) { return String(lc == null ? "" : lc).replace(/[&<>"]/g, function (mc) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[mc]; }); }
function mb(lc) { return Math.round(lc * 10000) / 10000; }
var nb = 'vector-effect="non-scaling-stroke"';
function ob(lc) { return /^#[0-9a-fA-F]{3,8}$/.test(String(lc || "")) ? lc : ""; }
function pb(lc) { var mc = ob(lc); return mc ? ' stroke="' + mc + '"' : ""; }
function qb(lc, mc, nc, oc, pc) { return '<line x1="' + mb(lc[0]) + '" y1="' + mb(lc[1]) + '" x2="' + mb(mc[0]) + '" y2="' + mb(mc[1]) + '" stroke-width="' + nc + '" ' + nb + (oc ? ' class="' + oc + '"' : "") + (pc || "") + "/>"; }
function rb(lc, mc, nc, oc, pc, qc, rc, sc) {
var tc = mc / 100, uc = rc && rc.negrito ? ' font-weight="700"' : "", vc = rc && rc.italico ? ' font-style="italic"' : "", wc = rc && rc.sublinhado ? ' text-decoration="underline"' : "";
var xc = rc && c(+rc.fatorLargura) && +rc.fatorLargura > 0 ? tc * +rc.fatorLargura : tc;
return '<text x="0" y="0" font-size="100"' + (pc ? ' text-anchor="' + pc + '"' : "") + (sc ? ' dominant-baseline="' + sc + '"' : "") + uc + vc + wc +
(rc && rc.fonte ? ' font-family="' + lb(rc.fonte) + ', Arial, sans-serif"' : "") +
' transform="translate(' + mb(lc[0]) + " " + mb(lc[1]) + ")" + (qc ? " rotate(" + mb(qc) + ")" : "") + " scale(" + mb(xc * 1e3) / 1e3 + " " + mb(tc * 1e3) / 1e3 + ')" class="' + oc + '">' + nc + "</text>";
}
function sb(lc, mc, nc) { return String(lc).length * mc * 0.56 * (nc && +nc.fatorLargura > 0 ? +nc.fatorLargura : 1); }
function tb(lc, mc, nc, oc) {
var pc = d(mc && mc.texto, 2.5) * nc, qc = oc || String(lc.texto || "").split(/\r?\n/), rc = i("SvgPdf", "./svgpdf.js"), sc = mc && +mc.fatorLargura > 0 ? +mc.fatorLargura : 1, tc = 0;
qc.forEach(function (uc) { tc = Math.max(tc, rc && rc.largura ? rc.largura(uc, pc, !!(mc && mc.negrito)) * sc : sb(uc, pc, mc)); });
return { h: pc, lh: pc * 1.45, linhas: qc, w: tc, x0: lc.alinhH === "Centro" ? -tc / 2 : lc.alinhH === "Direita" ? -tc : 0 };
}
function ub(lc) { var mc = Math.atan2(lc[1], lc[0]) * 180 / Math.PI; if (mc >= 89) mc -= 180; else if (mc < -91) mc += 180; return mc; }
function vb(lc, mc, nc, oc, pc) {
var qc = pc === "middle" ? -mc / 2 : pc === "end" ? -mc : 0;
return '<rect x="' + mb(qc - nc * 0.15) + '" y="' + mb(-nc * 0.95) + '" width="' + mb(mc + nc * 0.3) + '" height="' + mb(nc * 1.25) + '" class="a7-fundo" transform="translate(' + mb(lc[0]) + " " + mb(lc[1]) + ")" + (oc ? " rotate(" + mb(oc) + ")" : "") + '"/>';
}
function wb(lc, mc, nc, oc, pc) {
var qc = nc.marca, rc = d(nc.tamMarca, 1.5) * oc;
if (qc === "nenhuma") return "";
if (qc === "ponto") return '<circle cx="' + mb(lc[0]) + '" cy="' + mb(lc[1]) + '" r="' + mb(0.5 * oc) + '" class="a7-cheio"/>';
if (qc === "seta") {
var sc = 2.6 * oc, tc = 0.8 * oc, uc = r(mc), vc = m(lc, n(mc, sc));
return '<path d="M' + mb(lc[0]) + " " + mb(lc[1]) + "L" + mb(vc[0] + uc[0] * tc) + " " + mb(vc[1] + uc[1] * tc) + "L" + mb(vc[0] - uc[0] * tc) + " " + mb(vc[1] - uc[1] * tc) + 'Z" class="a7-cheio"/>';
}
var wc = q(l(mc, r(mc))) || mc;
return qb(m(lc, n(wc, rc / 2)), l(lc, n(wc, rc / 2)), pc, "a7-marca");
}
function xb(lc, mc) {
return String(lc).replace(/<(line|path|circle|rect|text|polygon|polyline)\b([^>]*?)(\/?)>/g, function (nc, oc, pc, qc) {
var rc = /\bclass="([^"]*)"/.exec(pc), sc = rc ? " " + rc[1] + " " : ""; if (!sc || /\sstyle=/.test(pc)) return nc;
var tc = /\sa7-(l|marca|hach|trava)\s/.test(sc) ? "stroke:" + mc : /\sa7-(cheio|tx|hach-p)\s/.test(sc) ? "fill:" + mc : "";
return tc ? "<" + oc + pc + ' style="' + tc + '"' + qc + ">" : nc;
});
}
function yb(lc) { return lc > 0 ? mb(lc * 96 / 25.4) + '" data-mm="' + lc : 0; }
function zb(lc, mc) { var nc = a.BimAparencia; return nc && nc.tipoCota ? nc.tipoCota(lc, mc) : lc; }
function Ab(lc, mc) {
var nc = { numeros: [], linhas: [] }, oc = (mc && mc.escala ? mc.escala : 50) / 1000;
b(lc && lc.itens).forEach(function (pc) {
var qc = pc.it, rc = pc.m, sc = rc && rc.ok && rc.geo; if (!qc || qc.tipo !== "cota" || !sc || !sc.ts || !sc.n || !sc.t || !(rc.tipo === "linear" || rc.tipo === "alinhada")) return;
var tc = zb(pc.t, mc), uc = d(tc.texto, 2.5) * oc, vc = sc.ts.map(function (Bc) { return l(n(sc.n, Bc), n(sc.t, sc.lineT)); }), wc = vc[vc.length - 1];
nc.linhas.push([vc[0][0], vc[0][1], wc[0], wc[1]]);
var xc = ub(q(m(wc, vc[0])) || sc.n) * Math.PI / 180, yc = Math.cos(xc), zc = Math.sin(xc), Ac = d(tc.deslocTexto, 0.8) * oc + uc / 2;
b(rc.segs).forEach(function (Bc, Cc) {
if (!vc[Cc + 1]) return; var Dc = qc.tmov && qc.tmov[String(Cc)], Ec = sb(qa(qc, tc, Bc.valor, false), uc, tc);
var Fc = (vc[Cc][0] + vc[Cc + 1][0]) / 2 + zc * Ac + d(Dc && Dc.x, 0), Gc = (vc[Cc][1] + vc[Cc + 1][1]) / 2 - yc * Ac + d(Dc && Dc.y, 0);
var Hc = Math.abs(yc) * Ec / 2 + Math.abs(zc) * uc / 2, Ic = Math.abs(zc) * Ec / 2 + Math.abs(yc) * uc / 2; nc.numeros.push([Fc - Hc, Gc - Ic, Fc + Hc, Gc + Ic]);
});
});
return nc;
}
function Bb(lc, mc, nc, oc, pc, qc, rc) {
var sc = yb(nc.penaMm) || w(nc.pena, pc), tc = yb(nc.penaMarcaMm) || w(nc.penaMarca, pc), uc = d(nc.texto, 2.5) * oc, vc = "", wc = pb(nc.cor);
var xc = d(nc.intervalo, 1) * oc, yc = d(nc.extChamada, 1.5) * oc, zc = d(nc.extLinha, 1.5) * oc, Ac = d(nc.deslocTexto, 0.8) * oc;
var Bc = false;
function Cc(Ud) { var Vd = lc.tmov && lc.tmov[String(Ud)]; return Vd && c(+Vd.x) && c(+Vd.y) ? [+Vd.x, +Vd.y] : [0, 0]; }
function Dc(Ud, Vd) { return Ud.replace("<text ", '<text data-a7-seg="' + Vd + '" '); }
if (mc.tipo === "coordenada") {
var Ec = mc.geo, Fc = Ec.n, Gc = Ec.t;
Ec.pts.forEach(function (Ud, Vd) {
var Wd = l(n(Fc, Ec.ts[Vd]), n(Gc, Ec.lineT)), Xd = m(Wd, Ud), Yd = p(Xd), Zd = Yd > 1e-9 ? n(Xd, 1 / Yd) : Gc;
if (Yd > 1e-9) vc += qb(l(Ud, n(Zd, Math.min(xc, Yd * 0.5))), Wd, sc, "a7-l");
if (Vd === 0) vc += '<circle cx="' + mb(Wd[0]) + '" cy="' + mb(Wd[1]) + '" r="' + mb(0.7 * oc) + '" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>';
var _d = qa(lc, nc, mc.segs[Vd].valor, false), $d = sb(_d, uc, nc), ae = ub(Zd), be = l(l(Wd, n(Zd, Ac + $d / 2)), Cc(Vd));
if (Bc) vc += vb(be, $d, uc, ae, "middle");
vc += Dc(rb(l(be, n(r(Zd), uc * 0.35)), uc, lb(_d), "a7-tx", "middle", ae, nc), Vd);
});
} else if (mc.tipo === "linear" || mc.tipo === "alinhada") {
var Hc = mc.geo, Ic = Hc.n, Jc = Hc.t, Kc = Hc.ts.map(function (Ud) { return l(n(Ic, Ud), n(Jc, Hc.lineT)); });
Hc.pts.forEach(function (Ud, Vd) {
var Wd = Kc[Vd], Xd = m(Wd, Ud), Yd = p(Xd); if (Yd < 1e-9) return;
var Zd = n(Xd, 1 / Yd);
vc += qb(l(Ud, n(Zd, Math.min(xc, Yd * 0.5))), l(Wd, n(Zd, yc)), sc, "a7-l");
});
var Lc = Kc[0], Mc = Kc[Kc.length - 1], Nc = q(m(Mc, Lc)) || Ic;
var Oc = ub(Nc);
var Pc = n(r([Math.cos(Oc * Math.PI / 180), Math.sin(Oc * Math.PI / 180)]), -1);
var Qc = mc.segs.length, Rc = 0, Sc = 0, Tc = 0, Uc = uc * 0.5;
var Vc = mc.segs.map(function (Ud, Vd) {
var Wd = n(l(Kc[Vd], Kc[Vd + 1]), 0.5), Xd = qa(lc, nc, Ud.valor, lc.eq && Qc >= 2), Yd = sb(Xd, uc, nc), Zd = p(m(Kc[Vd + 1], Kc[Vd]));
var _d = l(Wd, n(Pc, Ac));
if (Yd + Uc > Zd) {
if (Vd === Qc - 1) { var $d = zc + Yd / 2 + Uc; _d = l(l(Mc, n(Nc, $d)), n(Pc, Ac)); Sc = Math.max(Sc, $d + Yd / 2); Tc = 0; }
else if (Vd === 0) { var ae = zc + Yd / 2 + Uc; _d = l(m(Lc, n(Nc, ae)), n(Pc, Ac)); Rc = Math.max(Rc, ae + Yd / 2); }
else { Tc = Tc === 1 ? 2 : 1; _d = l(_d, n(Pc, (uc * 1.25) * Tc)); }
} else Tc = 0;
return { tx: Xd, p: l(_d, Cc(Vd)), w: Yd };
});
var Wc = Math.max(nc.marca === "obliquo" ? zc : 0, Rc), Xc = Math.max(nc.marca === "obliquo" ? zc : 0, Sc);
vc += qb(m(Lc, n(Nc, Wc)), l(Mc, n(Nc, Xc)), sc, "a7-l");
Kc.forEach(function (Ud, Vd) { vc += wb(Ud, Vd === 0 ? n(Nc, -1) : Nc, nc, oc, tc); });
Vc.forEach(function (Ud, Vd) {
if (Bc) vc += vb(Ud.p, Ud.w, uc, Oc, "middle");
vc += Dc(rb(Ud.p, uc, lb(Ud.tx), "a7-tx", "middle", Oc, nc), Vd);
});
if (lc.travada) {
var Yc = n(l(Lc, Mc), 0.5), Zc = 1.2 * oc, _c = l(Yc, n(Pc, -1.6 * oc));
vc += '<rect x="' + mb(_c[0] - Zc / 2) + '" y="' + mb(_c[1] - Zc / 2) + '" width="' + mb(Zc) + '" height="' + mb(Zc) + '" class="a7-trava" stroke-width="' + sc + '" ' + nb + "/>";
}
} else if (mc.tipo === "angular") {
var $c = mc.geo, ad = $c.raio, bd = Math.atan2($c.v1[1], $c.v1[0]), cd = Math.atan2($c.v2[1], $c.v2[0]);
var dd = cd - bd; while (dd <= -Math.PI) dd += 2 * Math.PI; while (dd > Math.PI) dd -= 2 * Math.PI;
var ed = l($c.O, n($c.v1, ad)), fd = l($c.O, n($c.v2, ad));
vc += '<path d="M' + mb(ed[0]) + " " + mb(ed[1]) + "A" + mb(ad) + " " + mb(ad) + " 0 0 " + (dd > 0 ? 1 : 0) + " " + mb(fd[0]) + " " + mb(fd[1]) + '" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>';
vc += qb($c.O, l($c.O, n($c.v1, ad + yc)), sc, "a7-l") + qb($c.O, l($c.O, n($c.v2, ad + yc)), sc, "a7-l");
vc += wb(ed, r($c.v1), nc, oc, tc) + wb(fd, r($c.v2), nc, oc, tc);
var gd = bd + dd / 2, hd = l(l($c.O, n([Math.cos(gd), Math.sin(gd)], ad + Ac + uc * 0.4)), Cc(0)), id = qa(lc, nc, mc.valor, false), jd = ub(r([Math.cos(gd), Math.sin(gd)]));
var kd = sb(id, uc, nc);
if (ad * Math.abs(dd) < kd + uc * 0.5) { var ld = [Math.cos(gd), Math.sin(gd)]; hd = l(l($c.O, n(ld, ad + Ac + Math.abs(ld[0]) * (kd / 2 + uc * 0.3) + Math.abs(ld[1]) * uc * 0.9)), Cc(0)); jd = 0; }
if (Bc) vc += vb(hd, sb(id, uc, nc), uc, jd, "middle");
vc += rb(hd, uc, lb(id), "a7-tx", "middle", jd, nc);
} else if (mc.tipo === "radial" || mc.tipo === "diametro" || mc.tipo === "arco") {
var md = mc.geo, nd = [Math.cos(md.ang), Math.sin(md.ang)], od = l(md.c, n(nd, md.r)), pd = qa(lc, nc, mc.valor, false);
if (mc.tipo === "arco") {
var qd = md.r + Math.max(0.05, md.off), rd = l(md.c, n([Math.cos(md.a0), Math.sin(md.a0)], qd)), sd = l(md.c, n([Math.cos(md.a1), Math.sin(md.a1)], qd));
var td = md.a1 - md.a0; while (td < 0) td += 2 * Math.PI;
vc += '<path d="M' + mb(rd[0]) + " " + mb(rd[1]) + "A" + mb(qd) + " " + mb(qd) + " 0 " + (td > Math.PI ? 1 : 0) + " 1 " + mb(sd[0]) + " " + mb(sd[1]) + '" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>';
vc += qb(l(md.c, n([Math.cos(md.a0), Math.sin(md.a0)], md.r + xc)), l(rd, n([Math.cos(md.a0), Math.sin(md.a0)], yc)), sc, "a7-l");
vc += qb(l(md.c, n([Math.cos(md.a1), Math.sin(md.a1)], md.r + xc)), l(sd, n([Math.cos(md.a1), Math.sin(md.a1)], yc)), sc, "a7-l");
vc += wb(rd, r([Math.cos(md.a0), Math.sin(md.a0)]), nc, oc, tc) + wb(sd, n(r([Math.cos(md.a1), Math.sin(md.a1)]), -1), nc, oc, tc);
var ud = md.a0 + td / 2, vd = l(l(md.c, n([Math.cos(ud), Math.sin(ud)], qd + Ac + uc * 0.4)), Cc(0)), wd = ub(r([Math.cos(ud), Math.sin(ud)]));
if (Bc) vc += vb(vd, sb(pd, uc, nc), uc, wd, "middle");
vc += rb(vd, uc, lb(pd), "a7-tx", "middle", wd, nc);
} else {
var xd = mc.tipo === "diametro" ? l(md.c, n(nd, -md.r)) : md.c, yd = l(od, n(nd, Math.max(0, md.off)));
vc += qb(xd, yd, sc, "a7-l");
vc += wb(od, nd, { marca: "seta" }, oc, tc);
if (mc.tipo === "diametro") vc += wb(xd, n(nd, -1), { marca: "seta" }, oc, tc);
var zd = ub(nd), Ad = n(r([Math.cos(zd * Math.PI / 180), Math.sin(zd * Math.PI / 180)]), -1);
var Bd = l(l(n(l(xd, od), 0.5), n(Ad, Ac)), Cc(0));
if (Bc) vc += vb(Bd, sb(pd, uc, nc), uc, zd, "middle");
vc += rb(Bd, uc, lb(pd), "a7-tx", "middle", zd, nc);
}
} else if (mc.tipo === "elevacao") {
var Cd = mc.geo.p, Dd = qa(lc, nc, mc.valor, false), Ed = c(+lc.lx) && c(+lc.ly) ? [+lc.lx, +lc.ly] : l(Cd, [6 * oc, -6 * oc]);
if (nc.simbolo === "alvo") {
var Fd = 1.6 * oc;
vc += '<circle cx="' + mb(Cd[0]) + '" cy="' + mb(Cd[1]) + '" r="' + mb(Fd) + '" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>';
vc += '<path d="M' + mb(Cd[0]) + " " + mb(Cd[1]) + "L" + mb(Cd[0] + Fd) + " " + mb(Cd[1]) + "A" + mb(Fd) + " " + mb(Fd) + " 0 0 1 " + mb(Cd[0]) + " " + mb(Cd[1] + Fd) + 'Z" class="a7-cheio"/>';
vc += '<path d="M' + mb(Cd[0]) + " " + mb(Cd[1]) + "L" + mb(Cd[0] - Fd) + " " + mb(Cd[1]) + "A" + mb(Fd) + " " + mb(Fd) + " 0 0 1 " + mb(Cd[0]) + " " + mb(Cd[1] - Fd) + 'Z" class="a7-cheio"/>';
} else {
var Gd = 1.4 * oc;
vc += '<path d="M' + mb(Cd[0]) + " " + mb(Cd[1]) + "L" + mb(Cd[0] - Gd) + " " + mb(Cd[1] - Gd * 1.5) + "L" + mb(Cd[0] + Gd) + " " + mb(Cd[1] - Gd * 1.5) + 'Z" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>';
}
var Hd = sb(Dd, uc, nc);
vc += qb(Cd, Ed, sc, "a7-l") + qb(Ed, l(Ed, [Hd + 1 * oc, 0]), sc, "a7-l");
var Id = l(l(Ed, [0.5 * oc, -Ac]), Cc(0));
if (Bc) vc += vb(Id, Hd, uc, 0, "start");
vc += rb(Id, uc, lb(Dd), "a7-tx", "start", 0, nc);
} else if (mc.tipo === "inclinacao") {
var Jd = mc.geo.p, Kd = q(mc.geo.desce) || [1, 0], Ld = 12 * oc, Md = m(Jd, n(Kd, Ld / 2)), Nd = l(Jd, n(Kd, Ld / 2)), Od = qa(lc, nc, mc.valor, false);
vc += qb(Md, Nd, sc, "a7-l") + wb(Nd, Kd, { marca: "seta" }, oc, tc);
var Pd = ub(Kd), Qd = n(r([Math.cos(Pd * Math.PI / 180), Math.sin(Pd * Math.PI / 180)]), -1), Rd = l(l(Jd, n(Qd, Ac)), Cc(0));
if (Bc) vc += vb(Rd, sb(Od, uc, nc), uc, Pd, "middle");
vc += rb(Rd, uc, lb(Od), "a7-tx", "middle", Pd, nc);
}
var Sd = ob(lc.cor) || ob(nc.cor) || ob(rc);
if (Sd && !qc && !lc.violada && !lc.orfa) vc = xb(vc, Sd);
var Td = "a7-item a7-cota a7-cota-" + mc.tipo + (/^arq/.test(String(lc.auto || "")) ? " a7-arq" : "") + (qc ? " a7-sel" : "") + (lc.violada ? " a7-violada" : "") + (lc.orfa ? " a7-orfa" : "");
return '<g class="' + Td + '" data-a7="' + lb(lc.id) + '"' + wc + ">" + vc + "</g>";
}
function Cb(lc, mc, nc, oc, pc, qc) {
var rc = tb(lc, mc, nc, qc), sc = rc.h, tc = rc.linhas, uc = rc.lh, vc = rc.w, wc = rc.x0, xc = w(mc.pena, oc), yc = "", zc = [d(lc.x, 0), d(lc.y, 0)];
var Ac = lc.alinhH === "Centro" ? "middle" : lc.alinhH === "Direita" ? "end" : "start", Bc = d(lc.rot, 0);
if (lc.comLider && c(+lc.lx) && c(+lc.ly)) {
var Cc = [+lc.lx, +lc.ly], Dc = d(mc.deslocChamada, 2) * nc;
var Ec = [zc[0] + (Cc[0] < zc[0] ? wc - Dc : wc + vc + Dc), zc[1] - sc * 0.35];
if (Cc[0] >= zc[0] + wc && Cc[0] <= zc[0] + wc + vc) Ec = [zc[0] + wc + vc / 2, Cc[1] < zc[1] ? zc[1] - sc * 1.2 : zc[1] + (tc.length - 1) * uc + sc * 0.5];
var Fc = lc.cot === "o" ? [Cc[0], Ec[1]] : lc.cot === "d" ? [Ec[0] + (Cc[0] < zc[0] ? -3 : 3) * nc, Ec[1]] : null;
var Gc = Fc || Ec, Hc = mc.seta === "bolinha" ? 1 * nc : 0, Ic = Cc;
if (Hc) { var Jc = m(Cc, Gc), Kc = Math.sqrt(Jc[0] * Jc[0] + Jc[1] * Jc[1]); if (Kc > Hc) Ic = m(Cc, n(Jc, Hc / Kc)); }
if (Fc) yc += qb(Ec, Fc, xc, "a7-l");
if (!Fc || Math.abs(Fc[0] - Ic[0]) > 1e-6 || Math.abs(Fc[1] - Ic[1]) > 1e-6) yc += qb(Gc, Ic, xc, "a7-l");
var Lc = q(m(Cc, Gc)) || [1, 0];
if (Hc) yc += '<circle cx="' + mb(Cc[0]) + '" cy="' + mb(Cc[1]) + '" r="' + mb(Hc) + '" fill="none" stroke-width="' + xc + '" ' + nb + ' class="a7-l a7-bolinha"/>';
else if (mc.seta === "ponto") yc += '<circle cx="' + mb(Cc[0]) + '" cy="' + mb(Cc[1]) + '" r="' + mb(0.5 * nc) + '" class="a7-cheio"/>';
else if (mc.seta !== "nenhuma") yc += wb(Cc, Lc, { marca: "seta" }, nc, xc);
}
if (mc.fundo !== "Transparente" || mc.borda) {
yc += '<rect x="' + mb(zc[0] + wc - sc * 0.3) + '" y="' + mb(zc[1] - sc * 1.05) + '" width="' + mb(vc + sc * 0.6) + '" height="' + mb(tc.length * uc + sc * 0.2) + '" class="' + (mc.fundo !== "Transparente" ? "a7-fundo" : "") + (mc.borda ? " a7-borda" : "") + '"' +
(mc.borda ? ' stroke-width="' + xc + '" ' + nb : "") + (Bc ? ' transform="rotate(' + mb(Bc) + " " + mb(zc[0]) + " " + mb(zc[1]) + ')"' : "") + "/>";
}
tc.forEach(function (Mc, Nc) { yc += rb([zc[0], zc[1] + Nc * uc], sc, lb(Mc), "a7-tx", Ac, Bc, mc); });
return '<g class="a7-item a7-texto' + (pc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '"' + pb(mc.cor) + ">" + yc + "</g>";
}
function Db(lc, mc, nc, oc, pc) {
var qc = [d(lc.x, 0), d(lc.y, 0)], rc = d(lc.rot, 0), sc = w(3, nc), tc = "", uc = 5 * mc;
var vc = ' transform="translate(' + mb(qc[0]) + " " + mb(qc[1]) + ")" + (rc ? " rotate(" + mb(rc) + ")" : "") + '"';
if (lc.simbolo === "norte") {
tc += '<circle cx="0" cy="0" r="' + mb(uc) + '" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>';
tc += '<path d="M0 ' + mb(-uc) + "L" + mb(uc * 0.45) + " " + mb(uc * 0.6) + "L0 " + mb(uc * 0.25) + 'Z" class="a7-cheio"/>';
tc += '<path d="M0 ' + mb(-uc) + "L" + mb(-uc * 0.45) + " " + mb(uc * 0.6) + "L0 " + mb(uc * 0.25) + 'Z" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>';
tc += rb([0, -uc - 1.2 * mc], 3.5 * mc, "N", "a7-tx", "middle", 0, { negrito: true });
} else if (lc.simbolo === "seta") {
tc += qb([-uc * 1.4, 0], [uc * 1.4, 0], sc, "a7-l") + wb([uc * 1.4, 0], [1, 0], { marca: "seta" }, mc, sc);
} else if (lc.simbolo === "referencia") {
tc += '<circle cx="0" cy="0" r="' + mb(uc * 0.6) + '" fill="none" stroke-width="' + sc + '" ' + nb + ' class="a7-l"/>' + qb([-uc, 0], [uc, 0], sc, "a7-l") + qb([0, -uc], [0, uc], sc, "a7-l");
} else if (lc.simbolo === "escala-grafica") {
var wc = pc && pc.escala <= 25 ? 0.25 : pc && pc.escala <= 50 ? 0.5 : 1, xc = 1.6 * mc;
for (var yc = 0; yc < 4; yc++) tc += '<rect x="' + mb(yc * wc) + '" y="0" width="' + mb(wc) + '" height="' + mb(xc) + '" class="' + (yc % 2 ? "a7-fundo" : "a7-cheio") + '" stroke-width="' + sc + '" ' + nb + "/>";
for (var zc = 0; zc <= 4; zc++) tc += rb([zc * wc, -1 * mc], 2 * mc, la(zc * wc, wc < 1 ? 2 : 0), "a7-tx", "middle", 0, null);
tc += rb([4 * wc + 1.5 * mc, xc], 2 * mc, "m", "a7-tx", "start", 0, null);
}
return '<g class="a7-item a7-simbolo' + (oc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '"' + vc + ">" + tc + "</g>";
}
function Eb(lc) {
var mc = +lc.cotaZ, nc = Math.round(Math.abs(mc) * 100) / 100, oc = la(nc, 2);
var pc = nc === 0 ? "±" : mc > 0 ? "+" : "-";
return (String(lc.nomeNivel || "").trim() ? String(lc.nomeNivel).trim() + " " : "") + pc + oc;
}
function Fb(lc, mc, nc, oc) {
var pc = [d(lc.x, 0), d(lc.y, 0)], qc = 2.5 * mc, rc = w(2, nc), sc = lc.lado === "esq" ? -1 : 1, tc = Eb(lc), uc = sb(tc, qc, null), vc = 1.8 * mc, wc = "";
wc += qb([pc[0] - sc * 3.5 * mc, pc[1]], [pc[0] + sc * (uc + 5.5 * mc), pc[1]], rc, "a7-l");
wc += '<path d="M' + mb(pc[0]) + " " + mb(pc[1]) + "L" + mb(pc[0] - vc) + " " + mb(pc[1] - vc * 1.4) + "L" + mb(pc[0] + vc) + " " + mb(pc[1] - vc * 1.4) + 'Z" class="a7-cheio"/>';
wc += rb([pc[0] + sc * 2.6 * mc, pc[1] - 1.1 * mc], qc, lb(tc), "a7-tx", sc < 0 ? "end" : "start", 0, null);
return '<g class="a7-item a7-nivelcota' + (oc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '">' + wc + "</g>";
}
function Gb(lc, mc, nc, oc) {
var pc = [d(lc.x, 0), d(lc.y, 0)], qc = 2.5 * mc, rc = w(1, nc), sc = String(lc.chave || ""), tc = Math.max(sb(sc, qc, null) + 1.6 * mc, 6 * mc), uc = qc * 1.7, vc = "";
if (lc.comLider && c(+lc.lx) && c(+lc.ly)) { var wc = [+lc.lx, +lc.ly], xc = [pc[0] + (wc[0] < pc[0] ? -tc / 2 : tc / 2), pc[1]]; vc += qb(xc, wc, rc, "a7-l") + wb(wc, q(m(wc, xc)) || [1, 0], { marca: "seta" }, mc, rc); }
vc += '<rect x="' + mb(pc[0] - tc / 2) + '" y="' + mb(pc[1] - uc / 2) + '" width="' + mb(tc) + '" height="' + mb(uc) + '" class="a7-fundo a7-borda" stroke-width="' + rc + '" ' + nb + "/>";
vc += rb([pc[0], pc[1] + qc * 0.36], qc, lb(sc), "a7-tx", "middle", 0, null);
return '<g class="a7-item a7-nota' + (oc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '">' + vc + "</g>";
}
function Hb(lc) { var mc = 0; for (var nc = 0; nc < lc.length; nc++) { var oc = lc[nc], pc = lc[(nc + 1) % lc.length]; mc += oc[0] * pc[1] - pc[0] * oc[1]; } return mc / 2; }
function Ib(lc, mc, nc, oc, pc) {
var qc = b(lc.pts).map(s).filter(Boolean); if (qc.length < 3) return "";
var rc = Hb(qc) > 0, sc = 5 * nc, tc = "M" + mb(qc[0][0]) + " " + mb(qc[0][1]), uc = w(3, oc);
for (var vc = 0; vc < qc.length; vc++) {
var wc = qc[vc], xc = qc[(vc + 1) % qc.length], yc = p(m(xc, wc)), zc = Math.max(1, Math.round(yc / sc));
for (var Ac = 1; Ac <= zc; Ac++) { var Bc = l(wc, n(m(xc, wc), Ac / zc)), Cc = (yc / zc) * 0.62; tc += "A" + mb(Cc) + " " + mb(Cc) + " 0 0 " + (rc ? 0 : 1) + " " + mb(Bc[0]) + " " + mb(Bc[1]); }
}
var Dc = '<path d="' + tc + 'Z" fill="none" stroke-width="' + uc + '" ' + nb + ' class="a7-nuvem-l"/>';
var Ec = qc[0]; qc.forEach(function (Ic) { if (Ic[1] < Ec[1] || (Ic[1] === Ec[1] && Ic[0] > Ec[0])) Ec = Ic; });
var Fc = mc ? mc.numero : "?", Gc = 3.2 * nc, Hc = l(Ec, [3 * nc, -3.5 * nc]);
Dc += '<path d="M' + mb(Hc[0]) + " " + mb(Hc[1] - Gc) + "L" + mb(Hc[0] + Gc * 1.05) + " " + mb(Hc[1] + Gc * 0.75) + "L" + mb(Hc[0] - Gc * 1.05) + " " + mb(Hc[1] + Gc * 0.75) + 'Z" class="a7-fundo a7-nuvem-tag" stroke-width="' + uc + '" ' + nb + "/>";
Dc += rb([Hc[0], Hc[1] + Gc * 0.52], 1.9 * nc, lb(String(Fc).replace(/^R/i, "")), "a7-tx a7-nuvem-tx", "middle", 0, { negrito: true });
return '<g class="a7-item a7-nuvem' + (pc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '" data-a7-rev="' + lb(Fc) + '">' + Dc + "</g>";
}
function Jb(lc, mc) {
if (!lc || !lc.traco) return "";
var nc = lc.traco.map(function (qc) { return mb(Math.max(0.0001, qc * mc)); }).join(" "), oc = (typeof window !== "undefined" ? window : a).Desenho2D;
var pc = oc && oc.TRACO_PX_POR_MM ? oc.TRACO_PX_POR_MM : 5 / 3;
return ' stroke-dasharray="' + lc.traco.map(function (qc) { return Math.round(Math.max(1, Math.abs(+qc || 0) * pc) * 1000) / 1000; }).join(" ") + '" data-traco="' + nc + '"';
}
function Kb(lc, mc, nc, oc, pc) {
var qc = _(pc, lc.estilo), rc = w(qc.pena, nc), sc = "";
if (lc.arco) {
var tc = lc.arco, uc = d(tc.r, 0), vc = [d(tc.cx, 0), d(tc.cy, 0)];
if (c(tc.a0) && c(tc.a1)) {
var wc = tc.a1 - tc.a0; while (wc < 0) wc += 2 * Math.PI;
var xc = l(vc, n([Math.cos(tc.a0), Math.sin(tc.a0)], uc)), yc = l(vc, n([Math.cos(tc.a1), Math.sin(tc.a1)], uc));
sc = "M" + mb(xc[0]) + " " + mb(xc[1]) + "A" + mb(uc) + " " + mb(uc) + " 0 " + (wc > Math.PI ? 1 : 0) + " 1 " + mb(yc[0]) + " " + mb(yc[1]);
} else sc = "M" + mb(vc[0] - uc) + " " + mb(vc[1]) + "A" + mb(uc) + " " + mb(uc) + " 0 1 0 " + mb(vc[0] + uc) + " " + mb(vc[1]) + "A" + mb(uc) + " " + mb(uc) + " 0 1 0 " + mb(vc[0] - uc) + " " + mb(vc[1]);
} else b(lc.pts).forEach(function (zc, Ac) { sc += (Ac ? "L" : "M") + mb(+zc.x) + " " + mb(+zc.y); });
return '<g class="a7-item a7-linha' + (oc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '" data-a7-estilo="' + lb(lc.estilo) + '"><path d="' + sc + '" fill="none" stroke-width="' + rc + '" ' + nb + Jb(qc, mc) +
(ob(qc.cor) ? ' style="stroke:' + ob(qc.cor) + '"' : "") + ' class="a7-l' + (qc.invisivel ? " a7-invisivel" : "") + '"/></g>';
}
function Lb(lc, mc) { return "a7p-" + String(lc).replace(/[^a-z0-9]+/gi, "_") + "-" + mc; }
function Mb(lc, mc, nc) {
var oc = N[lc]; if (!oc || oc.solido || oc.cinza) return "";
var pc = d(oc.passo, 1.5) * mc, qc = mb(0.09 * 5.5 * mc * 0.2 + 0.06 * mc), rc = Lb(lc, nc), sc = "";
if (oc.linhas) {
return oc.linhas.map(function (tc, uc) {
return '<pattern id="' + rc + (uc ? "-" + uc : "") + '" patternUnits="userSpaceOnUse" width="' + mb(pc) + '" height="' + mb(pc) + '" patternTransform="rotate(' + tc + ')"><line x1="0" y1="0" x2="0" y2="' + mb(pc) + '" class="a7-hach" stroke-width="' + qc + '"/></pattern>';
}).join("");
}
if (oc.concreto) sc = '<circle cx="' + mb(pc * 0.2) + '" cy="' + mb(pc * 0.3) + '" r="' + mb(pc * 0.05) + '" class="a7-hach-p"/><circle cx="' + mb(pc * 0.7) + '" cy="' + mb(pc * 0.75) + '" r="' + mb(pc * 0.04) + '" class="a7-hach-p"/>' +
'<path d="M' + mb(pc * 0.55) + " " + mb(pc * 0.15) + "l" + mb(pc * 0.16) + " " + mb(pc * 0.05) + "l" + mb(-pc * 0.1) + " " + mb(pc * 0.13) + 'Z" fill="none" class="a7-hach" stroke-width="' + qc + '"/>' +
'<path d="M' + mb(pc * 0.12) + " " + mb(pc * 0.7) + "l" + mb(pc * 0.12) + " " + mb(-pc * 0.06) + "l" + mb(pc * 0.02) + " " + mb(pc * 0.14) + 'Z" fill="none" class="a7-hach" stroke-width="' + qc + '"/>';
else if (oc.pontos) sc = [[0.15, 0.2], [0.6, 0.1], [0.4, 0.55], [0.85, 0.5], [0.2, 0.85], [0.7, 0.85]].map(function (tc) { return '<circle cx="' + mb(tc[0] * pc) + '" cy="' + mb(tc[1] * pc) + '" r="' + mb(pc * 0.04) + '" class="a7-hach-p"/>'; }).join("");
else if (oc.terra) sc = '<path d="M' + mb(pc * 0.1) + " " + mb(pc * 0.3) + "h" + mb(pc * 0.3) + "M" + mb(pc * 0.15) + " " + mb(pc * 0.42) + "h" + mb(pc * 0.2) + "M" + mb(pc * 0.55) + " " + mb(pc * 0.78) + "h" + mb(pc * 0.3) + "M" + mb(pc * 0.6) + " " + mb(pc * 0.9) + "h" + mb(pc * 0.2) + '" class="a7-hach" stroke-width="' + qc + '"/>';
else if (oc.madeira) sc = '<path d="M0 ' + mb(pc * 0.3) + "Q" + mb(pc * 0.25) + " " + mb(pc * 0.1) + " " + mb(pc * 0.5) + " " + mb(pc * 0.3) + "T" + mb(pc) + " " + mb(pc * 0.3) + "M0 " + mb(pc * 0.8) + "Q" + mb(pc * 0.25) + " " + mb(pc * 0.6) + " " + mb(pc * 0.5) + " " + mb(pc * 0.8) + "T" + mb(pc) + " " + mb(pc * 0.8) + '" fill="none" class="a7-hach" stroke-width="' + qc + '"/>';
return '<pattern id="' + rc + '" patternUnits="userSpaceOnUse" width="' + mb(pc) + '" height="' + mb(pc) + '">' + sc + "</pattern>";
}
function Nb(lc, mc) {
var nc = N[lc]; if (!nc) return [];
if (nc.solido) return ['class="a7-solido"'];
if (nc.cinza) return ['class="a7-cinza"'];
if (nc.linhas) return nc.linhas.map(function (oc, pc) { return 'fill="url(#' + Lb(lc, mc) + (pc ? "-" + pc : "") + ')"'; });
return ['fill="url(#' + Lb(lc, mc) + ')"'];
}
function Ob(lc) { var mc = ""; lc.forEach(function (nc, oc) { mc += (oc ? "L" : "M") + mb(nc[0]) + " " + mb(nc[1]); }); return mc + "Z"; }
function Pb(lc, mc, nc, oc, pc, qc) {
var rc = b(lc.pts).map(s).filter(Boolean); if (rc.length < 3) return "";
var sc = Ob(rc), tc = "", uc = _(qc, lc.estilo, lc.mascara);
if (lc.mascara) tc += '<path d="' + sc + '" class="a7-mascara"/>';
else Nb(lc.padrao, pc).forEach(function (vc) { tc += '<path d="' + sc + '" ' + vc + ' fill-rule="evenodd"/>'; });
if (!uc.invisivel) tc += '<path d="' + sc + '" fill="none" stroke-width="' + w(uc.pena, nc) + '" ' + nb + Jb(uc, mc) + (ob(uc.cor) ? ' style="stroke:' + ob(uc.cor) + '"' : "") + ' class="a7-l"/>';
else if (oc) tc += '<path d="' + sc + '" fill="none" stroke-width="1" ' + nb + ' class="a7-l a7-contorno-sel"/>';
return '<g class="a7-item a7-regiao' + (lc.mascara ? " a7-mascarado" : "") + (oc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '"' + (lc.padrao ? ' data-a7-padrao="' + lb(lc.padrao) + '"' : "") + ">" + tc + "</g>";
}
function Qb(lc, mc, nc, oc, pc) {
var qc = aa[lc.comp]; if (!qc) return "";
var rc = d(lc.larg, qc.larg), sc = d(lc.alt, qc.alt), tc = w(3, nc), uc = w(1, nc), vc = "";
var wc = function (Gc, Hc, Ic, Jc, Kc, Lc) { return '<rect x="' + mb(Gc) + '" y="' + mb(Hc) + '" width="' + mb(Ic) + '" height="' + mb(Jc) + '" ' + (Kc || 'fill="none"') + ' stroke-width="' + tc + '" ' + nb + ' class="' + (Lc || "a7-l") + '"/>'; };
if (lc.comp === "madeira") vc += wc(0, 0, rc, sc) + qb([0, 0], [rc, sc], uc, "a7-l") + qb([rc, 0], [0, sc], uc, "a7-l");
else if (lc.comp === "perfil-u") {
var xc = d(qc.esp, 0.003);
vc += '<path d="M' + mb(rc) + " 0H0V" + mb(sc) + "H" + mb(rc) + "V" + mb(sc - xc) + "H" + mb(xc) + "V" + mb(xc) + "H" + mb(rc) + 'Z" class="a7-solido" stroke-width="' + uc + '" ' + nb + "/>";
} else if (lc.comp === "junta") {
vc += qb([0, 0], [0, sc], tc, "a7-l") + qb([rc, 0], [rc, sc], tc, "a7-l");
var yc = "M0 0", zc = Math.max(2, Math.round(sc / Math.max(rc, 0.005)));
for (var Ac = 1; Ac <= zc; Ac++) yc += "L" + mb(Ac % 2 ? rc : 0) + " " + mb(sc * Ac / zc);
vc += '<path d="' + yc + '" fill="none" stroke-width="' + uc + '" ' + nb + ' class="a7-l"/>';
} else {
Nb(qc.padrao, pc).forEach(function (Gc) { vc += wc(0, 0, rc, sc, Gc, "a7-semtraco"); });
vc += wc(0, 0, rc, sc);
if (lc.comp === "bloco-ceramico" || lc.comp === "bloco-concreto") {
var Bc = Math.min(rc, sc) * 0.18, Cc = lc.comp === "bloco-ceramico" ? 3 : 2, Dc = (sc - Bc * (Cc + 1)) / Cc;
for (var Ec = 0; Ec < Cc; Ec++) vc += wc(Bc, Bc + Ec * (Dc + Bc), rc - 2 * Bc, Dc, 'class="a7-fundo"', "a7-l a7-fundo");
}
}
var Fc = ' transform="translate(' + mb(d(lc.x, 0)) + " " + mb(d(lc.y, 0)) + ")" + (d(lc.rot, 0) ? " rotate(" + mb(d(lc.rot, 0)) + ")" : "") + '"';
return '<g class="a7-item a7-comp' + (oc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '" data-a7-comp="' + lb(lc.comp) + '"' + Fc + ">" + vc + "</g>";
}
function Rb(lc) {
var mc = {}, nc = {}, oc = {}, pc = {}, qc = [];
lc.forEach(function (rc) {
if (rc.tipo === "linha" && !mc[rc.estilo]) { mc[rc.estilo] = 1; qc.push({ k: "linha", nome: rc.estilo, rotulo: rc.estilo.replace(/[<>]/g, "") }); }
if (rc.tipo === "regiao" && !rc.mascara && rc.padrao && !nc[rc.padrao]) { nc[rc.padrao] = 1; qc.push({ k: "regiao", nome: rc.padrao, rotulo: rc.padrao }); }
if (rc.tipo === "componente" && !oc[rc.comp]) { oc[rc.comp] = 1; qc.push({ k: "componente", nome: rc.comp, rotulo: (aa[rc.comp] || {}).nome || rc.comp }); }
if (rc.tipo === "notaChave" && !pc[rc.chave]) { pc[rc.chave] = 1; qc.push({ k: "nota", nome: rc.chave, rotulo: rc.chave + " — " + (rc.texto || "") }); }
});
return qc;
}
function Sb(lc, mc, nc, oc, pc, qc, rc) {
var sc = [d(lc.x, 0), d(lc.y, 0)], tc = 2.5 * nc, uc = w(1, oc), vc = "", wc = 6 * nc;
vc += rb([sc[0], sc[1]], 3.5 * nc, lb(String(lc.titulo || "LEGENDA").toUpperCase()), "a7-tx", "start", 0, { negrito: true });
if (!mc.length) vc += rb([sc[0], sc[1] + wc], tc, "(nada a listar nesta vista)", "a7-tx a7-fraco", "start", 0, null);
mc.forEach(function (xc, yc) {
var zc = sc[1] + (yc + 1) * wc, Ac = [sc[0], zc - tc * 0.4], Bc = [sc[0] + 10 * nc, zc - tc * 0.4];
if (xc.k === "linha") { var Cc = (rc && rc[xc.nome]) || M[xc.nome] || {}; vc += '<path d="M' + mb(Ac[0]) + " " + mb(Ac[1]) + "L" + mb(Bc[0]) + " " + mb(Bc[1]) + '" stroke-width="' + w(Cc.pena, oc) + '" ' + nb + Jb(Cc, nc) + (ob(Cc.cor) ? ' style="stroke:' + ob(Cc.cor) + '"' : "") + ' class="a7-l"/>'; }
else if (xc.k === "regiao") Nb(xc.nome, qc).concat(['fill="none" stroke-width="' + uc + '" ' + nb + ' class="a7-l"']).forEach(function (Dc) { vc += '<rect x="' + mb(sc[0]) + '" y="' + mb(zc - tc * 1.1) + '" width="' + mb(10 * nc) + '" height="' + mb(tc * 1.4) + '" ' + Dc + "/>"; });
else if (xc.k === "componente") vc += '<rect x="' + mb(sc[0] + 2 * nc) + '" y="' + mb(zc - tc * 1.1) + '" width="' + mb(6 * nc) + '" height="' + mb(tc * 1.4) + '" fill="none" stroke-width="' + uc + '" ' + nb + ' class="a7-l"/>';
vc += rb([sc[0] + 13 * nc, zc], tc, lb(xc.rotulo), "a7-tx", "start", 0, null);
});
return '<g class="a7-item a7-legenda' + (pc ? " a7-sel" : "") + '" data-a7="' + lb(lc.id) + '">' + vc + "</g>";
}
function Tb(lc, mc, nc) {
nc = nc || {};
var oc = Na(lc, mc); if (!oc.length) return null;
var pc = ta(lc), qc = /^d2c-/.test(String(mc)), rc = {}, sc = {};
Pa(lc).forEach(function (wc) { rc[wc.id] = wc; });
Sa(lc).forEach(function (wc) { sc[wc.id] = 1; });
var tc = oc.map(function (wc) {
var xc = g(wc); if (sc[wc.id]) xc.violada = true;
var yc = { it: xc };
if (wc.tipo === "cota") {
var zc = { corte: qc, nivelY: nc.nivelY, vista: mc, proj: va(mc, nc) };
yc.m = Aa(pc, wc, zc); yc.t = ja(lc, wc);
if (!yc.m.ok && yc.m.orfa) {
var Ac = g(wc); Ac.refs = b(wc.refs).map(function (Cc) { return c(+Cc.x) && c(+Cc.y) ? { x: +Cc.x, y: +Cc.y } : Cc; });
var Bc = Aa(pc, Ac, zc);
if (Bc.ok) { yc.m = Bc; xc.orfa = true; }
}
}
if (wc.tipo === "texto") yc.t = ka(lc, wc);
return yc;
});
var uc = X(lc), vc = Rb(oc);
vc.forEach(function (wc) { if (wc.k === "linha" && uc[wc.nome] && !uc[wc.nome].ra) wc.rotulo = uc[wc.nome].nome; });
return { vista: mc, itens: tc, revs: rc, sel: nc.sel || null, sels: nc.sels || null, estilos: uc, legenda: vc };
}
function Ub(lc, mc, nc, oc) {
if (!lc || !lc.itens) return "";
var pc = (mc && mc.escala ? mc.escala : 50) / 1000, qc = (mc && mc.pena) || "media", rc = (mc && mc.escala) || 50, sc = "", tc = {}, uc = "", vc = "", wc = "";
function xc(zc) { if (zc && !tc[zc]) tc[zc] = Mb(zc, pc, rc); }
lc.itens.forEach(function (zc) {
var Ac = zc.it, Bc = lc.sels ? !!lc.sels[Ac.id] : (lc.sel != null && String(lc.sel) === String(Ac.id));
if (Ac.tipo === "regiao") { if (!Ac.mascara) xc(Ac.padrao); if (Ac.mascara) wc += Pb(Ac, pc, qc, Bc, rc, lc.estilos); else uc += Pb(Ac, pc, qc, Bc, rc, lc.estilos); }
else if (Ac.tipo === "componente") { xc((aa[Ac.comp] || {}).padrao); vc += Qb(Ac, pc, qc, Bc, rc); }
else if (Ac.tipo === "cota") { if (zc.m && zc.m.ok) vc += Bb(Ac, zc.m, zb(zc.t, mc), pc, qc, Bc, mc && mc.corCotas); }
else if (Ac.tipo === "texto") vc += Cb(Ac, zc.t, pc, qc, Bc);
else if (Ac.tipo === "simbolo") vc += Db(Ac, pc, qc, Bc, mc);
else if (Ac.tipo === "nivelCota") vc += Fb(Ac, pc, qc, Bc);
else if (Ac.tipo === "notaChave") vc += Gb(Ac, pc, qc, Bc);
else if (Ac.tipo === "nuvem") vc += Ib(Ac, lc.revs[Ac.revisao], pc, qc, Bc);
else if (Ac.tipo === "linha") vc += Kb(Ac, pc, qc, Bc, lc.estilos);
else if (Ac.tipo === "legenda") { (lc.legenda || []).forEach(function (Cc) { if (Cc.k === "regiao") xc(Cc.nome); }); vc += Sb(Ac, lc.legenda || [], pc, qc, Bc, rc, lc.estilos); }
});
var yc = Object.keys(tc).map(function (zc) { return tc[zc]; }).join("");
if (oc === "fundo") vc = "";
else if (oc === "frente") { uc = ""; wc = ""; }
sc = (yc ? "<defs>" + yc + "</defs>" : "") + uc + wc + vc;
return sc ? '<g class="a7-anot' + (oc ? " a7-" + oc : "") + '" data-a7-vista="' + lb(lc.vista) + '">' + sc + "</g>" : "";
}
function Vb(lc, mc) {
if (!lc || !lc.itens || !lc.itens.length) return null;
var nc = (mc && mc.escala ? mc.escala : 50) / 1000, oc = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function pc(qc, rc) { rc = rc || 0; if (!qc || !c(qc[0]) || !c(qc[1])) return; oc.x0 = Math.min(oc.x0, qc[0] - rc); oc.y0 = Math.min(oc.y0, qc[1] - rc); oc.x1 = Math.max(oc.x1, qc[0] + rc); oc.y1 = Math.max(oc.y1, qc[1] + rc); }
lc.itens.forEach(function (qc) {
var rc = qc.it;
if (c(+rc.x)) pc([+rc.x, +rc.y], 12 * nc);
if (rc.tipo === "texto" && c(+rc.x) && c(+rc.y)) {
var sc = tb(rc, qc.t, nc), tc = d(rc.rot, 0) * Math.PI / 180, uc = Math.cos(tc), vc = Math.sin(tc);
[[sc.x0, -sc.h], [sc.x0 + sc.w, -sc.h], [sc.x0, (sc.linhas.length - 1) * sc.lh], [sc.x0 + sc.w, (sc.linhas.length - 1) * sc.lh]].forEach(function (xc) { pc([+rc.x + xc[0] * uc - xc[1] * vc, +rc.y + xc[0] * vc + xc[1] * uc], 2 * nc); });
}
if (rc.tipo === "nivelCota") pc([+rc.x + (rc.lado === "esq" ? -1 : 1) * (sb(Eb(rc), 2.5 * nc, null) + 6 * nc), +rc.y], 3 * nc);
if (c(+rc.lx)) pc([+rc.lx, +rc.ly], 4 * nc);
b(rc.pts).forEach(function (xc) { pc([+xc.x, +xc.y], 4 * nc); });
if (rc.arco) pc([+rc.arco.cx, +rc.arco.cy], +rc.arco.r + 2 * nc);
if (rc.tipo === "legenda") pc([+rc.x + 60 * nc, +rc.y + (lc.legenda || []).length * 6 * nc + 8 * nc]);
if (qc.m && qc.m.ok && qc.m.geo) {
var wc = qc.m.geo;
if (wc.pts && wc.t) wc.ts.forEach(function (xc) { pc(l(n(wc.n, xc), n(wc.t, wc.lineT)), 5 * nc); });
if (wc.O) pc(wc.O, wc.raio + 6 * nc);
if (wc.c) pc(wc.c, wc.r + Math.max(0, wc.off || 0) + 6 * nc);
if (wc.p) pc(wc.p, 14 * nc);
}
});
return oc.x0 === Infinity ? null : oc;
}
function Wb(lc, mc) {
var nc = mc.id || ("pe" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36)), oc = T(mc.nome);
if (!oc) return { ok: false, motivo: "Dê um nome ao estilo." };
if (M[nc]) return { ok: false, motivo: "Os estilos da RA não mudam: duplique para editar." };
if (!Y(lc, oc, nc)) return { ok: false, motivo: "Já existe um estilo de linha com o nome \"" + oc + "\"." };
if (!u[Math.round(d(mc.pena, 0))]) return { ok: false, motivo: "Escolha uma espessura (pena) de 1 a 9." };
var pc = { op: "anot2dEstilo", id: nc, nome: oc, pena: Math.round(d(mc.pena, 1)), cor: mc.cor || "", padrao: mc.padrao || "continua" };
return Ga(pc) === true ? { ok: true, op: pc, id: nc } : { ok: false, motivo: "Estilo inválido." };
}
function Xb(lc, mc, nc) {
var oc = b(lc && lc.anot2d && lc.anot2d.estilos).some(function (rc) { return rc.id === mc; });
if (!oc) return { ok: false, motivo: "Só se exclui estilo do projeto (os da RA são fixos)." };
var pc = b(lc.anot2d.itens).filter(function (rc) { return rc && (rc.tipo === "linha" || rc.tipo === "regiao") && rc.estilo === mc; }), qc = [];
if (pc.length) {
if (!nc || nc === mc || !X(lc)[nc]) return { ok: false, motivo: "O estilo está em uso em " + pc.length + " linha(s)/região(ões): escolha o estilo substituto.", emUso: pc.length };
pc.forEach(function (rc) { qc.push({ op: "anot2dAjustar", id: rc.id, campos: { estilo: nc } }); });
}
qc.push({ op: "anot2dEstilo", id: mc, remover: true });
return { ok: true, ops: qc, emUso: pc.length };
}
function Yb(lc, mc) {
var nc = mc.id || ("pp" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36)), oc = T(mc.nome);
if (!oc) return { ok: false, motivo: "Dê um nome ao padrão." };
if (O.some(function (sc) { return sc.id === nc; })) return { ok: false, motivo: "Os padrões da RA não mudam: duplique para editar." };
if (!Z(lc, oc, nc)) return { ok: false, motivo: "Já existe um padrão de linha com o nome \"" + oc + "\"." };
var pc = mc.mm || (mc.sequencia ? (Q(mc.sequencia) || {}).mm : null), qc = mc.sequencia ? Q(mc.sequencia) : null;
if (qc && !qc.ok) return { ok: false, motivo: qc.motivo };
var rc = { op: "anot2dPadrao", id: nc, nome: oc, mm: qc ? qc.mm : pc };
return Ga(rc) === true ? { ok: true, op: rc, id: nc } : { ok: false, motivo: "Padrão inválido." };
}
function Zb(lc, mc) {
var nc = b(lc && lc.anot2d && lc.anot2d.padroes).some(function (pc) { return pc.id === mc; });
if (!nc) return { ok: false, motivo: "Só se exclui padrão do projeto (os da RA são fixos)." };
var oc = b(lc.anot2d.estilos).filter(function (pc) { return pc.padrao === mc; });
if (oc.length) return { ok: false, motivo: "O padrão é usado por " + oc.length + " estilo(s) de linha (" + oc.map(function (pc) { return pc.nome; }).join(", ") + "): troque o padrão deles antes.", emUso: oc.length };
return { ok: true, op: { op: "anot2dPadrao", id: mc, remover: true } };
}
function _b(lc, mc, nc, oc) {
var pc = mc === "cota" ? ga(lc) : ha(lc), qc = ia(pc, nc);
if (!qc) return { ok: false, motivo: "Tipo não encontrado." };
var rc = T(oc || (qc.nome + " (cópia)")), sc = "tp" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
if (pc.some(function (tc) { return tc.nome.toLowerCase() === rc.toLowerCase(); })) return { ok: false, motivo: "Já existe um tipo com o nome \"" + rc + "\"." };
return { ok: true, op: { op: "anot2dTipo", id: sc, cat: mc, nome: rc, base: nc, valores: {} }, id: sc };
}
function $b(lc, mc, nc, oc) {
var pc = mc === "cota" ? ga(lc) : ha(lc), qc = ia(pc, nc), rc = T(oc);
if (!qc) return { ok: false, motivo: "Tipo não encontrado." };
if (qc.ra) return { ok: false, motivo: "O tipo da RA não se renomeia: duplique para editar." };
if (!rc) return { ok: false, motivo: "Dê um nome ao tipo." };
if (pc.some(function (sc) { return sc.id !== nc && sc.nome.toLowerCase() === rc.toLowerCase(); })) return { ok: false, motivo: "Já existe um tipo com o nome \"" + rc + "\"." };
return { ok: true, op: { op: "anot2dTipo", id: nc, cat: mc, nome: rc, base: nc, valores: {} } };
}
function ac(lc, mc, nc, oc) {
var pc = mc === "cota" ? ga(lc) : ha(lc), qc = ia(pc, nc);
if (!qc) return { ok: false, motivo: "Tipo não encontrado." };
if (qc.ra) return { ok: false, motivo: "O tipo da RA não se exclui." };
var rc = mc === "cota" ? "tipoCota" : "tipoTexto", sc = [];
var tc = b(lc && lc.anot2d && lc.anot2d.itens).filter(function (vc) { return vc && vc.tipo === mc && vc[rc] === nc; });
if (tc.length) {
var uc = ia(pc, oc);
if (!uc || uc.id === nc) return { ok: false, motivo: "O tipo está em uso em " + tc.length + " anotação(ões): escolha o tipo substituto.", emUso: tc.length };
tc.forEach(function (vc) {
if (mc === "cota" && B[vc.cota] && uc.estilo !== B[vc.cota]) return;
var wc = {}; wc[rc] = uc.id; sc.push({ op: "anot2dAjustar", id: vc.id, campos: wc });
});
}
sc.push({ op: "anot2dTipo", id: nc, cat: mc, remover: true });
return { ok: true, ops: sc, emUso: tc.length };
}
var bc = { texto: 1, simbolo: 1, nivelCota: 1, notaChave: 1, nuvem: 1, linha: 1, regiao: 1, componente: 1 };
function cc(lc) { return !!(lc && bc[lc.tipo]); }
function dc(lc) {
if (!lc) return null;
if (c(+lc.x) && c(+lc.y)) return [+lc.x, +lc.y];
if (lc.arco && c(+lc.arco.cx) && c(+lc.arco.cy)) return [+lc.arco.cx, +lc.arco.cy];
var mc = b(lc.pts)[0]; return mc && c(+mc.x) && c(+mc.y) ? [+mc.x, +mc.y] : null;
}
function ec(lc, mc, nc) {
["x", "lx"].forEach(function (oc) { if (c(+lc[oc])) lc[oc] = f(+lc[oc] + mc); });
["y", "ly"].forEach(function (oc) { if (c(+lc[oc])) lc[oc] = f(+lc[oc] + nc); });
b(lc.pts).forEach(function (oc) { oc.x = f(+oc.x + mc); oc.y = f(+oc.y + nc); });
if (lc.arco) { lc.arco.cx = f(+lc.arco.cx + mc); lc.arco.cy = f(+lc.arco.cy + nc); }
}
function fc(lc, mc, nc, oc) {
var pc = b(lc).filter(cc), qc = b(lc).length - pc.length;
if (!pc.length || !mc || !nc || !c(+nc.x) || !c(+nc.y)) return { ok: false, motivo: "Nada para colar.", ops: [], ids: [], ignoradas: qc };
var rc = Infinity, sc = Infinity, tc = -Infinity, uc = -Infinity;
pc.forEach(function (zc) { var Ac = dc(zc); if (!Ac) return; rc = Math.min(rc, Ac[0]); sc = Math.min(sc, Ac[1]); tc = Math.max(tc, Ac[0]); uc = Math.max(uc, Ac[1]); });
if (rc === Infinity) return { ok: false, motivo: "Nada para colar.", ops: [], ids: [], ignoradas: qc };
var vc = +nc.x - (rc + tc) / 2, wc = +nc.y - (sc + uc) / 2, xc = [], yc = [];
pc.forEach(function (zc) {
var Ac = g(zc); delete Ac.calc; delete Ac.violada; delete Ac.orfa;
Ac.op = "anot2d"; Ac.id = oc(); Ac.vista = Ma(mc);
ec(Ac, vc, wc);
if (!Ea(Ac)) { qc++; return; }
xc.push(gc(Ac)); yc.push(Ac.id);
});
return xc.length ? { ok: true, ops: xc, ids: yc, ignoradas: qc } : { ok: false, motivo: "Nada para colar.", ops: [], ids: [], ignoradas: qc };
}
function gc(lc) { var mc = g(lc); mc.op = "anot2d"; return mc; }
function hc(lc, mc) { var nc = c(+lc) && +lc > 0 ? +lc : 50; return f((nc / 1000) * (mc ? 10 : 1)); }
function ic(lc, mc) {
if (!lc || !mc || !c(+lc.x) || !c(+lc.y) || !c(+lc.width) || !c(+lc.height)) return false;
var nc = +lc.x, oc = +lc.y, pc = nc + +lc.width, qc = oc + +lc.height;
if (mc.modo === "cruzando") return !(pc < mc.x0 || nc > mc.x1 || qc < mc.y0 || oc > mc.y1);
return nc >= mc.x0 && pc <= mc.x1 && oc >= mc.y0 && qc <= mc.y1;
}
var jc = {
PADROES_LINHA: O, compilarSequencia: Q, sequenciaDe: R, padroesLinha: U, estilosLinha: W, mapaEstilos: X, estiloDe: _,
opEstilo: Wb, opsEstiloRemover: Xb, opPadrao: Yb, opPadraoRemover: Zb, nomeEstiloLivre: Y, nomePadraoLivre: Z,
opTipoDuplicar: _b, opTipoRenomear: $b, opsTipoExcluir: ac,
janelaPega: ic, copiavel: cc, opsColar: fc, passoSeta: hc, COPIAVEIS: bc,
PENAS_RA: u, TIPOS_COTA: A, TIPOS_TEXTO: I, PARAMS_TIPO_COTA: E, PARAMS_INST_COTA: F,
PARAMS_TIPO_TEXTO: K, PARAMS_INST_TEXTO: L, ESTILOS_LINHA: M, PADROES: N,
SIMBOLOS: $, COMPONENTES: aa, MARCAS: D, SETAS: J, ESTILO_DA_COTA: B, TIPOS_DE_COTA: ca,
ehOp: function (lc) { return !!da[lc]; },
penaPx: w, fmtComp: ma, fmtElev: oa, textoCota: qa,
tiposCota: ga, tiposTexto: ha, tipoCotaDe: ja, tipoTextoDe: ka,
indice: ta, resolverRef: ya, medirCota: function (lc, mc, nc) { return Aa(ta(lc), mc, nc || {}); },
acharRef: Wa, offsetPara: Ya,
validaOp: Ga, aplicarOp: Ha, fimOp: Ja, registrar: La,
tingir: xb, itensDaVista: Na, item: Oa, revisoes: Pa, revisaoAtual: Qa, proximoNumero: Ra, violacoes: Sa,
opCota: Xa, opTexto: Za, opSimbolo: _a, opNivelCota: $a, textoNivelCota: Eb, opNotaChave: ab, opNuvem: bb, opLinha: cb, opRegiao: db,
opComponente: eb, opLegenda: fb, opRevisao: gb, opTravar: hb, opsIgualar: jb, opsManterTrava: kb,
anotarVista: Tb, svg: Ub, caixa: Vb, ocupaCotas: Ab, conteudoLegenda: Rb,
fonteVistas: function (lc) { ua = typeof lc === "function" ? lc : null; return true; },
projDe: function (lc, mc) { return va(lc, mc); }, comPrecisao: na
};
if (a.BimEdit) La(a.BimEdit);
else if (typeof require === "function") { try { var kc = require("./bimedit.js"); if (kc) La(kc); } catch (lc) {} }
a.BimAnotP7 = jc;
(a.BimAnot = a.BimAnot || {}).P7 = jc;
if (typeof module !== "undefined" && module.exports) { module.exports.P7 = jc; module.exports.BimAnotP7 = jc; }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
