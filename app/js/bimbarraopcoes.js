/*RA:4640716f306a171646043d40f5d02d91:1563c54f7d7d02fe59ca86661e35b680*/
(function (a) {
"use strict";
var b = "orcapro:bim:barra-opcoes:v1";
var c = [15, 30, 45, 90, 180];
var d = [45, 90, 180];
var e = 5;
var f = ["fim", "intersecao", "meio", "centro", "centroide", "quadrante", "insercao", "no",
"perpendicular", "tangente", "aparente", "extensao", "paralelo", "rastreamento", "eixo", "proximo", "grade",
"eixos", "vertice", "aresta", "face"];
var g = {}; f.forEach(function (Z) { g[Z] = Z !== "face"; });
function h(Z, _) { return Z && typeof Z[_] === "boolean" ? Z[_] : g[_]; }
var i = { parede: 1, viga: 1, eixo: 1, laje: 1, furo: 1, forro: 1, guarda: 1, escada: 1, rampa: 1, trelica: 1, inst: 1,
extrusao: 1, varredura: 1, mover: 1, copiar: 1, espelhar: 1, girar: 1, matriz: 1, cota: 1, separador: 1 };
var j = { "cob-descida": "Posicionar descida", parede: "Parede", laje: "Laje", furo: "Furo na laje", forro: "Forro", pilar: "Pilar", viga: "Viga", eixo: "Eixo", escada: "Escada",
rampa: "Rampa", trelica: "Treliça", guarda: "Guarda-corpo", familia: "Componente", inst: "Instalações", cobertura: "Cobertura",
mover: "Mover", copiar: "Copiar", espelhar: "Espelhar", girar: "Girar", matriz: "Matriz", cota: "Cota", apagar: "Apagar",
anotar: "Anotar", ambiente: "Ambiente", separador: "Separador de ambiente", extrusao: "Extrusão", revolucao: "Revolução",
varredura: "Varredura", unir: "Unir", subtrair: "Subtrair", empurrar: "Empurrar/puxar", volprops: "Propriedades do volume",
telhado: "Telhado", fundacao: "Fundação", "met-pronta-colocar": "Peça pronta" };
var k = { extrusao: 1, revolucao: 1, varredura: 1, unir: 1, subtrair: 1, empurrar: 1, volprops: 1 };
function l(Z) { return typeof Z === "number" && isFinite(Z); }
function m(Z, _) { if (Z == null || Z === "") return _; var $ = Number(String(Z).replace(",", ".")); return isFinite($) ? $ : _; }
function n(Z) { return Z == null ? Z : JSON.parse(JSON.stringify(Z)); }
function o(Z) { return String(Z == null ? "" : Z).replace(/[&<>"]/g, function (_) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[_]; }); }
function p(Z, _) { return (Math.round(Z * Math.pow(10, _ == null ? 2 : _)) / Math.pow(10, _ == null ? 2 : _)).toFixed(_ == null ? 2 : _).replace(".", ","); }
function q(Z) { var _ = Math.round(Z * 10) / 10; return String(_).replace(".", ",") + "°"; }
function r(Z) {
return { orto: true, inc: d.slice(), snap: true, tipos: null, grade: true, passo: 0.10,
forma: "linha", encadear: true, desloc: 0, raio: 0, linhaLoc: "eixo", lados: 6, virar: false, mao: false,
unir: true,
marcar: true };
}
function s(Z, _) {
var $ = r(_), aa = {};
Z = Z && typeof Z === "object" ? Z : {};
aa.orto = typeof Z.orto === "boolean" ? Z.orto : $.orto;
var ba = Array.isArray(Z.inc) ? Z.inc.map(Number).filter(function (ga) { return c.indexOf(ga) >= 0; }) : null;
aa.inc = ba ? c.filter(function (ga) { return ba.indexOf(ga) >= 0; }) : $.inc;
aa.snap = typeof Z.snap === "boolean" ? Z.snap : $.snap;
if (Z.tipos && typeof Z.tipos === "object") { aa.tipos = {}; f.forEach(function (ga) { aa.tipos[ga] = h(Z.tipos, ga); }); } else aa.tipos = null;
aa.grade = typeof Z.grade === "boolean" ? Z.grade : $.grade;
var ca = m(Z.passo, $.passo); aa.passo = ca > 0 && ca <= 10 ? ca : $.passo;
aa.forma = typeof Z.forma === "string" && /^[a-zA-Z0-9_-]{1,40}$/.test(Z.forma) ? Z.forma : $.forma;
aa.encadear = typeof Z.encadear === "boolean" ? Z.encadear : $.encadear;
var da = m(Z.desloc, 0); aa.desloc = Math.abs(da) <= 50 ? da : 0;
var ea = m(Z.raio, 0); aa.raio = ea >= 0 && ea <= 100 ? ea : 0;
aa.linhaLoc = typeof Z.linhaLoc === "string" && /^[a-zA-Z]{1,20}$/.test(Z.linhaLoc) ? Z.linhaLoc : $.linhaLoc;
var fa = Math.round(m(Z.lados, $.lados)); aa.lados = fa >= 3 && fa <= 64 ? fa : $.lados;
aa.virar = !!Z.virar; aa.mao = !!Z.mao;
aa.unir = typeof Z.unir === "boolean" ? Z.unir : $.unir;
aa.marcar = typeof Z.marcar === "boolean" ? Z.marcar : $.marcar;
return aa;
}
var t = ["orto", "inc", "snap", "tipos", "grade", "passo", "vinculos", "vincInst"];
var u = { fim: 1, intersecao: 1, meio: 1, centro: 1, perpendicular: 1,
centroide: 1, quadrante: 1, insercao: 1, no: 1, tangente: 1, aparente: 1, paralelo: 1, rastreamento: 1 };
function v(Z) {
var _ = r(), $ = {};
Z = Z && typeof Z === "object" ? Z : {};
$.orto = typeof Z.orto === "boolean" ? Z.orto : _.orto;
var aa = Array.isArray(Z.inc) ? Z.inc.map(Number).filter(function (da) { return c.indexOf(da) >= 0; }) : null;
$.inc = aa ? c.filter(function (da) { return aa.indexOf(da) >= 0; }) : _.inc;
$.snap = typeof Z.snap === "boolean" ? Z.snap : _.snap;
var ba = Z.tipos && typeof Z.tipos === "object" ? Z.tipos : {};
$.tipos = {}; f.forEach(function (da) { $.tipos[da] = h(ba, da); });
$.grade = typeof Z.grade === "boolean" ? Z.grade : _.grade;
$.tipos.grade = $.grade;
var ca = m(Z.passo, _.passo); $.passo = ca > 0 && ca <= 10 ? ca : _.passo;
$.vinculos = typeof Z.vinculos === "boolean" ? Z.vinculos : true;
$.vincInst = typeof Z.vincInst === "boolean" ? Z.vincInst : true;
return $;
}
function w(Z) { var _ = Z % 360; if (_ < 0) _ += 360; return Math.abs(_ - 360) < 1e-9 ? 0 : _; }
function x(Z, _) { var $ = Math.abs(w(Z) - w(_)); return $ > 180 ? 360 - $ : $; }
function y(Z, _) {
var $ = _ && _.length ? _ : [90], aa = null, ba = Infinity;
$.forEach(function (ca) {
var da = w(Math.round(Z / ca) * ca), ea = x(Z, da);
if (ea < ba - 1e-9) { ba = ea; aa = da; }
});
return { graus: aa, dif: ba };
}
function z(Z, _, $) {
_ = _ || r();
var aa = !!_.orto !== !!$, ba = y(w(Z), _.inc);
if (aa) return { graus: ba.graus, travado: true };
if (_.inc && _.inc.length && ba.dif <= e) return { graus: ba.graus, travado: true };
return { graus: w(Z), travado: false };
}
function A(Z, _) { var $ = Math.atan2(-(_.z - Z.z), _.x - Z.x) * 180 / Math.PI; return w($); }
function B(Z, _, $, aa) {
if (!Z || !_ || !l(Z.x) || !l(Z.z) || !l(_.x) || !l(_.z)) return { p: _, graus: null, dist: 0, travado: false };
var ba = _.x - Z.x, ca = _.z - Z.z, da = Math.sqrt(ba * ba + ca * ca);
if (da < 1e-9) return { p: { x: _.x, z: _.z }, graus: null, dist: 0, travado: false };
var ea = A(Z, _), fa = z(ea, $, aa);
if (!fa.travado) return { p: { x: _.x, z: _.z }, graus: ea, dist: da, travado: false };
var ga = fa.graus * Math.PI / 180, ha = Math.cos(ga), ia = -Math.sin(ga), ja = ba * ha + ca * ia;
if (ja < 0) ja = 0;
return { p: { x: Z.x + ha * ja, z: Z.z + ia * ja }, graus: fa.graus, dist: ja, travado: true };
}
function C(Z, _, $) {
if (!_ || !_.travado || !($ > 0) || _.graus == null) return _;
var aa = Math.round(_.dist / $) * $, ba = _.graus * Math.PI / 180;
aa = Math.round(aa * 1e6) / 1e6;
return { p: { x: Z.x + Math.cos(ba) * aa, z: Z.z - Math.sin(ba) * aa }, graus: _.graus, dist: aa, travado: true };
}
function D() { try { return a.localStorage || null; } catch (Z) { return null; } }
function E() {
try { var Z = a.Auth && a.Auth._usuario; return Z ? String(Z.uid || Z.email || "local").slice(0, 80) : "local"; } catch (_) { return "local"; }
}
var F = {
CHAVE: b, INCREMENTOS: c, PADRAO_INC: d, JANELA: e, TRACO: i, TIPOS_SNAP: f, TIPO_PADRAO: g, CAMPOS_PREC: t,
padrao: r, sanear: s, sanearPrec: v, ajustarAngulo: z, ajustarPontoCom: B, arredondar: C, grausDe: A, maisPerto: y,
_armaz: null,
_cache: null,
_ouvintes: [],
_chave: function () { return b + ":" + E(); },
_ler: function () {
if (this._cache && this._cache.k === this._chave()) return this._cache.v;
var Z = this._armaz || D(), _ = null;
try { _ = Z ? JSON.parse(Z.getItem(this._chave()) || "null") : null; } catch (aa) { _ = null; }
if (!_ || typeof _ !== "object" || typeof _.ferr !== "object" || !_.ferr) _ = { v: 1, ferr: {} };
if (!_.prec || typeof _.prec !== "object") {
var $ = _.ferr.parede || _.ferr[Object.keys(_.ferr)[0]] || null;
_.prec = v($);
} else _.prec = v(_.prec);
this._cache = { k: this._chave(), v: _ };
return _;
},
_salvar: function (Z) {
var _ = this._armaz || D();
try { if (_) _.setItem(this._chave(), JSON.stringify(Z)); } catch ($) { }
},
precisao: function () { return n(this._ler().prec); },
precisaoMudar: function (Z) {
var _ = this._ler(), $ = _.prec, aa = n($);
Z = Z && typeof Z === "object" ? Z : {};
t.forEach(function (ca) {
if (!(ca in Z)) return;
if (ca === "tipos") { var da = Z.tipos || {}; Object.keys(da).forEach(function (ea) { if (f.indexOf(ea) >= 0) aa.tipos[ea] = da[ea] !== false; }); if ("grade" in da && !("grade" in Z)) aa.grade = da.grade !== false; }
else aa[ca] = Z[ca];
});
aa = v(aa);
if (JSON.stringify(aa) === JSON.stringify($)) return n($);
_.prec = aa; this._salvar(_);
var ba = n(aa);
this._ouvintes.slice().forEach(function (ca) { try { ca(n(ba)); } catch (da) {} });
return ba;
},
alternar: function (Z) {
var _ = this.precisao(), $ = {};
if (/^tipo:/.test(Z)) { var aa = Z.slice(5); if (f.indexOf(aa) < 0) return null; $.tipos = {}; $.tipos[aa] = !_.tipos[aa]; if (aa === "grade") $.grade = !_.tipos[aa]; return this.precisaoMudar($).tipos[aa]; }
if (Z !== "orto" && Z !== "snap" && Z !== "grade" && Z !== "vinculos" && Z !== "vincInst") return null;
$[Z] = !_[Z];
return this.precisaoMudar($)[Z];
},
tiposTodos: function (Z) { var _ = {}; f.forEach(function ($) { _[$] = !!Z; }); return this.precisaoMudar({ tipos: _, grade: !!Z }); },
snapLigado: function (Z) { var _ = this._ler().prec; return !!_.snap && (Z == null || _.tipos[Z] !== false); },
assinar: function (Z) {
if (typeof Z !== "function") return function () {};
var _ = this._ouvintes; _.push(Z);
return function () { var $ = _.indexOf(Z); if ($ >= 0) _.splice($, 1); };
},
cfg: function (Z) {
var _ = String(Z || "geral"), $ = this._ler(), aa = s($.ferr[_], _), ba = $.prec;
t.forEach(function (ca) { aa[ca] = n(ba[ca]); });
return aa;
},
gravar: function (Z, _) {
var $ = String(Z || "geral"), aa = this._ler(), ba = s(_, $), ca = {};
t.forEach(function (da) { if (_ && typeof _ === "object" && da in _ && _[da] != null) ca[da] = ba[da]; delete ba[da]; });
if (ca.tipos === null) delete ca.tipos;
aa.ferr[$] = ba;
this._salvar(aa);
if (Object.keys(ca).length) this.precisaoMudar(ca);
return this.cfg($);
},
mudar: function (Z, _, $) {
if (t.indexOf(_) >= 0) { var aa = {}; aa[_] = $; this.precisaoMudar(aa); return this.cfg(Z); }
var ba = this.cfg(Z); ba[_] = $; return this.gravar(Z, ba);
},
ajustarPonto: function (Z, _, $, aa, ba) {
var ca = this.cfg(Z), da = this.ajustarPontoCom(_, $, ca, aa);
return (ba && ba.grade && ca.snap && ca.grade) ? this.arredondar(_, da, ca.passo) : da;
},
travar: function (Z, _, $) {
$ = $ || {};
if (!Z || !_ || !l(Z.x) || !l(Z.z) || !l(_.x) || !l(_.z)) return { p: _, graus: null, dist: 0, travado: false };
if ($.tipoSnap && u[$.tipoSnap]) return { p: { x: _.x, z: _.z }, graus: A(Z, _), dist: Math.sqrt(Math.pow(_.x - Z.x, 2) + Math.pow(_.z - Z.z, 2)), travado: false, forte: true };
var aa = this.precisao(), ba = B(Z, _, aa, !!$.shift);
if (ba.travado && (!$.tipoSnap || $.tipoSnap === "grade") && aa.snap && aa.grade) ba = C(Z, ba, aa.passo);
return ba;
},
EIXOS_CRIAR: { fundacao: 1, pilar: 1 },
querEixos: function (Z) {
if (!Z) return false;
if (f.indexOf("eixos") >= 0) return this.snapLigado("eixos");
if (this.EIXOS_CRIAR[Z]) return true;
try {
if (a.MetalCriarUI && a.MetalCriarUI.querEixos && a.MetalCriarUI.querEixos(Z)) return true;
if (a.MetalProntasUI && a.MetalProntasUI.querEixos && a.MetalProntasUI.querEixos(Z)) return true;
} catch (_) {}
return false;
},
ehTraco: function (Z) { return !!i[Z]; },
declarar: function (Z, _) {
if (!Z || !_ || typeof Z !== "string") return false;
if (_.rotulo) j[Z] = String(_.rotulo).slice(0, 40);
if (_.traco) i[Z] = 1; else delete i[Z];
return true;
},
rotulo: function (Z) { var _ = Z ? String(Z) : ""; return j[Z] || _.charAt(0).toUpperCase() + _.slice(1).replace(/-/g, " "); },
textoInc: function (Z) { return Z && Z.length ? Z.map(function (_) { return _ + "°"; }).join(" ") : "livre"; },
fmtAng: q
};
function G() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (Z) { return false; } }
function H() { return a.BIM || null; }
function I() { return a.BimArqUI || null; }
function J() { return a.BimArq || null; }
function K() { return a.BimPlantaModelar || null; }
function L(Z) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(Z); } catch (_) {} }
function M(Z, _) { var $ = a.IconesBim || a.Icones, aa = !_ || _ < 20 ? 16 : (_ > 28 ? 32 : 24); try { return $ && $.get ? ($.get(Z, aa) || "") : ""; } catch (ba) { return ""; } }
var N = {
linha: '<path d="M4 18 L20 6"/>',
retangulo: '<rect x="4" y="6" width="16" height="12"/>',
poligonoInscrito: '<circle cx="12" cy="12" r="8" stroke-dasharray="2 2"/><path d="M12 4 L19 8 L19 16 L12 20 L5 16 L5 8 Z"/>',
poligonoCircunscrito: '<circle cx="12" cy="12" r="6.5" stroke-dasharray="2 2"/><path d="M12 3 L20 7.5 L20 16.5 L12 21 L4 16.5 L4 7.5 Z"/>',
circulo: '<circle cx="12" cy="12" r="8"/>',
arco3p: '<path d="M4 17 Q12 3 20 17"/><circle cx="4" cy="17" r="1.3"/><circle cx="12" cy="10" r="1.3"/><circle cx="20" cy="17" r="1.3"/>',
arcoCentro: '<path d="M5 15 A8 8 0 0 1 19 15"/><circle cx="12" cy="15" r="1.3"/>',
arcoTangente: '<path d="M3 18 L10 18 A7 7 0 0 0 17 11"/>',
arcoConcordancia: '<path d="M5 20 L5 11 A6 6 0 0 1 11 5 L20 5"/>',
selecionarLinhas: '<path d="M4 18 L20 6" stroke-dasharray="3 2"/><path d="M14 14 L19 19"/>'
};
function O(Z) {
if (Z && typeof Z.icone === "string" && /^<svg/i.test(Z.icone)) return Z.icone;
var _ = Z && N[Z.id];
if (_) return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' + _ + "</svg>";
return M(Z && Z.icone, 16) || o((Z && Z.rotulo || "?").slice(0, 3));
}
var P = { el: null, sub: null, menu: null, tProps: 0 };
F.ativa = function () { return G() && typeof document !== "undefined"; };
F.substituiPainel = function () {
if (!this.ativa()) return false;
try { return !!(a.BimShell && a.BimShell.raiz && a.BimShell.raiz() && a.BimShell.raiz().querySelector(".rv-fita")); } catch (Z) { return false; }
};
F.externa = function (Z) {
var _ = P.ext; P.ext = Z && Z.campos ? Z : null;
if (this.ativa()) { this.pintar(); if (!!_ !== !!P.ext || (_ && P.ext && _.rotulo !== P.ext.rotulo)) this._avisarFita(); }
return !!P.ext;
};
F._avisarFita = function () {
var Z = a.BimFita, _ = this; if (!Z || !Z.armou) return;
Z.armou(P.sub || (P.ext ? "externa" : null), P.sub ? this._nome(P.sub) : P.ext ? P.ext.rotulo : "");
if (P.agFita) return; P.agFita = true;
var $ = function () { P.agFita = false; try { if (_.ativa() && a.BimShell && a.BimShell.raiz && a.BimShell.raiz()) a.BimShell.pintarFita(); } catch (aa) {} };
if (a.Promise) a.Promise.resolve().then($); else setTimeout($, 0);
};
F.slot = function () { var Z = this._garantir(); return Z ? Z.querySelector('[data-bbo="slot"]') : null; };
function Q(Z) {
var _ = a.BimShell, $;
try { $ = new a.KeyboardEvent("keydown", { key: Z, code: Z, bubbles: true, cancelable: true }); } catch (aa) { return; }
if (_) _._semRepetir = true;
try { document.body.dispatchEvent($); } finally { if (_) _._semRepetir = false; }
}
F.cancelar = function () { for (var Z = 0; Z < 3 && P.sub; Z++) Q("Escape"); return !P.sub; };
F.concluir = function () {
var Z = this; Q("Enter");
setTimeout(function () {
var _ = K(), $ = null, aa = false;
try { $ = _ && _.api && _.api() ? _.api().traco() : null; } catch (ba) { $ = null; }
if ($ && ($.p1 || ($.pts && $.pts.length))) aa = true;
if (_ && _.formaPendente && _.formaPendente()) aa = true;
if (!aa) Z.cancelar();
}, 0);
return true;
};
F.elemento = function () { return P.el; };
F.ferramenta = function () { return P.sub; };
F._garantir = function () {
if (!this.ativa()) return null;
var Z = null; try { Z = a.BimShell && a.BimShell.raiz ? a.BimShell.raiz() : null; } catch (ba) { Z = null; }
if (!Z) return null;
var _ = Z.querySelector(".rv-fita"); if (!_) return null;
var $ = P.el;
if (!$ || !Z.contains($)) {
$ = document.createElement("div");
$.className = "bbo"; $.setAttribute("data-bbo", "barra"); $.setAttribute("role", "toolbar"); $.setAttribute("aria-label", "Opções da ferramenta");
$.innerHTML = '<div class="bbo-corpo" data-bbo="corpo"></div><span class="bbo-slot" data-bbo="slot"></span>';
P.el = $; this._ligar($);
}
var aa = this._naFita(Z);
if (aa ? $.parentNode !== _ : $.previousElementSibling !== _) {
if (aa) _.appendChild($); else _.parentNode.insertBefore($, _.nextSibling);
$.setAttribute("data-bbo-lugar", aa ? "fita" : "barra");
try { requestAnimationFrame(function () { try { var ba = H(); if (ba && ba.redimensionar) ba.redimensionar(); if (ba && ba.vistasRedimensionar) ba.vistasRedimensionar(); } catch (ca) {} }); } catch (ba) {}
}
this._vigiarLargura($);
return $;
};
F._naFita = function (Z) {
var _ = a.innerWidth || 1280;
return _ > 900 && Z.getAttribute("data-rv-fita-rec") !== "1" && Z.getAttribute("data-rv-foco") !== "1";
};
F.lugar = function () { return P.el && this.ativa() ? !!this._garantir() : false; };
F._vigiarLargura = function (Z) {
if (P.roEl === Z || !a.ResizeObserver) return;
P.roEl = Z;
try {
if (P.ro) P.ro.disconnect();
P.ro = new a.ResizeObserver(function () {
var _ = P.el, $ = a.BimShell; if (!_ || !$ || !$._ajustarFita) return;
var aa = _.getAttribute("data-bbo-lugar") === "fita" ? _.offsetWidth : 0;
if (aa === P.larg) return; P.larg = aa;
(a.requestAnimationFrame || setTimeout)(function () { try { $._ajustarFita(); } catch (ba) {} });
});
P.ro.observe(Z);
} catch (_) { P.ro = null; }
};
F.montar = function () {
if (!this.ativa()) return false;
try { var Z = H(), _ = Z && Z.planta2d ? Z.planta2d() : null, $ = _ ? _.traco() : null; P.sub = $ && $.on ? $.sub : null; } catch (aa) { P.sub = null; }
try { if (a.BimBarraSnaps && a.BimBarraSnaps.garantir) a.BimBarraSnaps.garantir(); } catch (aa) {}
return this.pintar();
};
function R(Z, _) {
function $(da) { return '<option value="' + o(da.id) + '"' + (String(da.id) === String(_) ? " selected" : "") + (da.inativo ? " disabled" : "") + ">" + o(da.rotulo) + "</option>"; }
if (!Z.some(function (da) { return da.grupo; })) return Z.map($).join("");
var aa = [], ba = [], ca = {};
Z.forEach(function (da) { if (!da.grupo) { aa.push(da); return; } if (!ca[da.grupo]) { ca[da.grupo] = []; ba.push(da.grupo); } ca[da.grupo].push(da); });
return aa.map($).join("") + ba.map(function (da) { return '<optgroup label="' + o(da) + '">' + ca[da].map($).join("") + "</optgroup>"; }).join("");
}
function S(Z, _, $, aa) { return '<span class="bbo-grupo' + ($ ? " " + $ : "") + '"' + (Z ? ' data-bbo-grupo="' + o(Z) + '"' : "") + ">" + (Z && !aa ? '<span class="bbo-rot">' + o(Z) + "</span>" : "") + _ + "</span>"; }
var T = '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M9 9 L23 23 M23 9 L9 23" fill="none" stroke="#e5484d" stroke-width="5" stroke-linecap="square"/></svg>';
var U = '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M7 17 L13.5 23.5 L25.5 9.5" fill="none" stroke="#2f9e44" stroke-width="5" stroke-linecap="square"/></svg>';
function V() {
return S("Modo", '<button type="button" class="bbo-modo-b" data-bbo="cancelar" title="Cancelar o contorno (Esc)" aria-label="Cancelar o contorno">' + T + '</button><button type="button" class="bbo-modo-b" data-bbo="concluir" title="Concluir o contorno (Enter)" aria-label="Concluir o contorno">' + U + "</button>", "bbo-modo", true);
}
function W(Z, _, $, aa, ba) {
return '<button type="button" class="bbo-liga" data-bbo="' + Z + '" aria-pressed="' + ($ ? "true" : "false") + '" title="' + o(aa) + '">' + (ba ? M(ba, 15) : "") + "<span>" + o(_) + "</span></button>";
}
function X(Z, _, $, aa, ba, ca) {
return '<label class="bbo-campo" title="' + o(ba || "") + '">' + o(_) + ' <input data-bbo="' + Z + '" inputmode="decimal" autocomplete="off" value="' + o($) + '"' + (ca ? ' style="width:' + ca + '"' : "") + ">" + (aa ? " " + o(aa) : "") + "</label>";
}
function Y(Z, _, $, aa, ba) {
return '<label class="bbo-campo" title="' + o(ba || "") + '">' + o(_) + ' <select data-bbo="' + Z + '">' + R($, aa) + "</select></label>";
}
F._formas = function (Z) {
var _ = K(), $ = _ && _.desenho ? _.desenho() : null, aa = [];
if (!_ || !_.aceitaForma || !_.aceitaForma(Z)) return aa;
try { aa = $ && $.ferramentas ? ($.ferramentas(_.alvoForma ? _.alvoForma(Z) : Z) || []) : []; } catch (ba) { aa = []; }
return aa.filter(function (ba) { return ba && ba.id; });
};
F.formaAtual = function (Z) {
var _ = this._formas(Z), $ = this.cfg(Z);
if (!_.length) return null;
var aa = _.filter(function (ba) { return ba.id === $.forma; })[0];
return aa || _[0];
};
F._esquadria = function () {
var Z = K(), _ = Z && Z.api ? Z.api() : null, $ = null, aa = H();
try { $ = _ && _.traco ? _.traco() : null; } catch (ka) { $ = null; }
var ba = $ && $.famSel; if (!ba || !aa || !aa.familiaAvaliar) return null;
var ca = null, da = null;
try { ca = aa.familiaAvaliar(ba.famId, ba.tipoId, ba.inst || {}); } catch (ka) { ca = null; }
try { da = aa.familiaAbertura ? aa.familiaAbertura(ba.famId) : null; } catch (ka) { da = null; }
if (!ca || !ca.valores) return null;
da = da || {};
var ea = ca.valores;
var fa = typeof da.altura === "string" && !Object.prototype.hasOwnProperty.call(ea, da.altura);
var ga = da.peitoril || "Peitoril", ha = fa ? "Altura" : (da.altura || "Altura");
var ia = Object.prototype.hasOwnProperty.call(ea, ga) && l(+ea[ga]), ja = Object.prototype.hasOwnProperty.call(ea, ha) && l(+ea[ha]);
if (!ia && !ja) return null;
return { peitoril: ia ? +ea[ga] : null, altura: ja ? +ea[ha] : null, daFolha: ja && fa, nomePeitoril: ia ? ga : null };
};
F._nome = function (Z) {
var _ = a.BimArqTipos, $ = K(), aa = $ && $.api ? $.api() : null, ba = null, ca = "";
if (Z === "familia" && _ && _._atual && aa) {
try { ba = aa.traco ? aa.traco() : null; } catch (da) { ba = null; }
if (ba && ba.famSel) (_.ORDEM || []).forEach(function (da) { if (!ca && String(_._atual[da] || "").indexOf(da + ":" + ba.famSel.famId + ":") === 0) ca = _.CATS[da].rotulo; });
}
return ca || this.rotulo(Z);
};
F._camposB2 = function (Z, _) {
var $ = I(), aa = J(), ba = "";
if (!$ || !aa || !$.ativo || !$.ativo()) return ba;
var ca = [], da = null;
try { ca = $.niveis() || []; da = $.nivelAtivo(); } catch (na) { ca = []; }
var ea = { parede: 1, laje: 1, furo: 1, forro: 1, pilar: 1, viga: 1, escada: 1, rampa: 1, guarda: 1, familia: 1, eixo: 0, trelica: 1 };
if (Z === "parede") {
var fa = a.AlvTipos ? a.AlvTipos.listar().map(function (na) { return { id: na.id, rotulo: na.rotulo, grupo: na.grupo }; }) : [];
var ga = a.Gestao, ha = ga && ga._alvTipoId ? ga._alvTipoId : "";
if (fa.length) ba += Y("tipoParede", "Tipo", fa, ha, "Tipo de parede: espessura e camadas (o mesmo de Propriedades)");
}
if (Z === "laje" && aa.TIPOS_LAJE) ba += Y("tipoLaje", "Tipo", aa.TIPOS_LAJE.map(function (na) { return { id: na.id, rotulo: na.rotulo }; }), ($.cfg() || {}).tipoLajeId, "Tipo de laje");
if (ea[Z] && ca.length && da) ba += Y("nivel", "Nível", ca.map(function (na) { return { id: String(na.id), rotulo: na.nome }; }), String(da.id), "Nível em que a peça nasce (a planta aberta passa a ser o nível)");
if ((Z === "parede" || Z === "pilar") && aa.nivelAcima) {
var ia = (($.cfg() || {}).rs || {})[Z] || {}, ja = ca.length && da ? aa.nivelAcima(ca, da.id) : null;
var ka = [{ id: "", rotulo: "Não conectada" }].concat(ja ? [{ id: "acima", rotulo: "Até " + ja.nome + " (acima)" }] : [])
.concat(ca.filter(function (na) { return da && na.elevacao > da.elevacao && (!ja || String(na.id) !== String(ja.id)); }).map(function (na) { return { id: String(na.id), rotulo: "Até " + na.nome }; }));
if (ca.length && da) {
var la = ia.sup === "acima" && !ja ? "" : (ia.sup || "");
ba += Y("sup", "Altura", ka, la, "Topo: preso a um nível (acompanha quando o nível muda) ou altura não conectada");
if (!la) {
var ma = ia.alturaNaoConectada > 0 ? ia.alturaNaoConectada : (da.peDireito > 0 ? da.peDireito : 2.8);
ba += X("alturaNC", "", p(ma), "m", "Altura não conectada", "3.4em");
}
}
}
return ba;
};
F.pintar = function () {
var Z = this._garantir(); if (!Z) return false;
var _ = P.sub, $ = Z.querySelector('[data-bbo="corpo"]'), aa = Z.querySelector('[data-bbo="slot"]');
Z.setAttribute("data-bbo-sub", _ || "");
if (!_ && !P.ext) Z.setAttribute("data-bbo-vazio", "1"); else Z.removeAttribute("data-bbo-vazio");
if (!_ && P.ext) {
var ba = P.ext;
$.innerHTML = '<span class="bbo-nome">' + o(ba.rotulo) + "</span>" + S("Opções", ba.campos.map(function (wa) { return Y("ext:" + wa.id, wa.rotulo, wa.opcoes, wa.valor, wa.dica); }).join(""), "bbo-cmd", true);
this._fecharMenu(); return true;
}
if (!_) { $.innerHTML = '<span class="bbo-nome bbo-vazio">Modificar</span>'; this._fecharMenu(); return true; }
var ca = this.cfg(_), da = '<span class="bbo-nome">' + o(this._nome(_)) + "</span>";
var ea = a.BimFita;
if (ea && ea.CONTORNO && ea.CONTORNO[_]) da += V();
var fa = this._camposB2(_, ca);
var ga = "";
if (_ === "parede") {
var ha = (J() && J().LINHAS_LOC) ? J().LINHAS_LOC.map(function (wa) { return { id: wa.id, rotulo: wa.nome }; }) : [];
if (ha.length) ga += Y("linhaLoc", "Localização", ha, ca.linhaLoc, "Linha de localização: qual linha da parede é a linha que você desenha");
ga += W("encadear", "Encadear", ca.encadear, "Cada parede continua do fim da anterior (Esc encerra o traço)");
ga += W("unir", "Unir automaticamente", ca.unir, "Ligado: a parede nova une com as que encontra (canto em L, T, X, emenda) e a planta sai sem a linha no encontro. Desligado: a junta fica separada. Para mudar depois: Propriedades › Unir nos cantos, ou Modificar › Desunir geometria.", "parede");
ga += X("desloc", "Desloc.", p(ca.desloc), "m", "Deslocamento: a parede nasce paralela à linha clicada, a esta distância (positivo: à esquerda de quem desenha)", "3.4em");
ga += X("raio", "Raio", p(ca.raio), "m", "Raio de concordância nos cantos do traço (0 = canto vivo)", "3.4em");
}
if (_ === "familia") {
var ia = K(), ja = ia && ia.familiaVira ? ia.familiaVira() : null;
if (ja) ga += W("virar", "Abrir para fora", !!ja.valor, "Lado para onde a folha abre. O Espaço passa pelas quatro posições.");
var ka = ia && ia.familiaPosicao ? ia.familiaPosicao() : null;
if (ka && ka.mao != null) ga += W("mao", "Trocar o lado da dobradiça", ka.mao, "A dobradiça (ou o lado em que a folha corre) passa para a outra ponta do vão. O Espaço passa pelas quatro posições.");
var la = this._esquadria();
if (la && la.peitoril != null) ga += X("fam:peitoril", "Peitoril", p(la.peitoril), "m", "Peitoril: altura do piso até a base do vão. Vale para as próximas que você colocar (cada uma guarda o seu).", "3.4em");
if (la && la.altura != null) ga += '<span class="bbo-campo bbo-leitura" data-bbo-ler="altura" title="Altura ' + (la.daFolha ? "da folha" : "do vão") + ' — é do tipo (vale para todas as deste tipo); muda em Propriedades › Editar tipo.">Altura <b>' + o(p(la.altura)) + "</b> m</span>";
var ma = a.BimMarcaAuto, na = ma && ma.catArmada ? ma.catArmada() : null;
if (na) ga += W("marcar", "Marcador", ca.marcar !== false, "Ligado: cada " + na + " nasce com o identificador (a marca, P01/J01) na planta aberta — um Ctrl+Z tira a peça e a etiqueta juntas. Desligado: identifique depois (Anotar › Identificar todos).", (a.Icones && a.Icones.deComando) ? a.Icones.deComando("identificar-categoria", "nota") : "nota");
}
if (_ === "pilar") {
var oa = I(); if (oa && oa.ativo && oa.ativo()) ga += X("giroPilar", "Giro", String(+(oa.cfg() || {}).giroPilar || 0).replace(".", ","), "°", "Giro do pilar na planta", "3.4em");
}
if (_ === "inst") {
var pa = a.BimInstUI, qa = pa && pa.cfg, ra = a.BimInst;
if (qa && qa.ferramenta !== "peca" && qa.ferramenta !== "acessorio") {
var sa = qa.ferramenta === "tubo" && pa.escolhasTubo ? pa.escolhasTubo() : null;
if (sa) ga += Y("inst:sistema", "Sistema", sa.sistema.opcoes, sa.sistema.valor, "Do tubo clicado: clique em cima de um tubo e o traço sai igual a ele. Ou escolha o sistema.") +
Y("inst:dn", "Diâmetro", sa.dn.opcoes, sa.dn.valor, "Do tubo clicado: o mesmo DN do tubo onde você clicar. Ou escolha outro; a redução entra sozinha.");
if (qa.ferramenta === "eletroduto" && qa.sistema === "eletrica" && a.EleManual && pa.caminhoElet) ga += Y("inst:caminho", "Caminho", [{ id: "teto", rotulo: "Por cima (teto)" }, { id: "parede", rotulo: "Pela parede" }], pa.caminhoElet(), "Entre duas caixas ou tomadas: por cima (sobe até o teto) ou pela parede. Durante o traço a tecla C troca.");
ga += X("inst:cota", "Deslocamento", p(pa.cotaMostrada ? pa.cotaMostrada() : (pa.alturaTrabalho ? pa.alturaTrabalho(false) : qa.cota)), "m", "Altura em relação ao nível (piso). Clicando num tubo, vale a altura dele; este número é para o ponto solto. Mudar no meio do traço sobe/desce na vertical no ponto atual.", "4em");
if (ra && ra.SISTEMAS[qa.sistema] && ra.SISTEMAS[qa.sistema].gravidade) ga += X("inst:incl", "Inclinação", p(qa.inclinacao), "%", "Inclinação do esgoto/pluvial (padrão: a mínima do DN pela norma)", "3.4em");
}
}
if (a.BimSubFerr) ga += a.BimSubFerr.campos(_, X, Y);
if (_ === "anotar") ga += '<label class="bbo-campo">Texto <input data-bbo="texto" maxlength="200" style="width:14em" value="' + o((this._texto || "")) + '"></label>';
if (k[_]) {
var ta = null; try { ta = H() && H().volumeParametros ? H().volumeParametros({}) : null; } catch (wa) { ta = null; }
if (ta) {
if (_ === "extrusao") ga += X("vol:altura", "Altura", p(m(ta.altura, 1)), "m", "", "4.2em");
if (_ === "revolucao") ga += X("vol:angulo", "Ângulo", String(m(ta.angulo, 360)), "°", "", "3.6em");
if (_ === "varredura") {
ga += Y("vol:perfil", "Perfil", [{ id: "retangulo", rotulo: "Retângulo" }, { id: "circulo", rotulo: "Círculo" }], ta.perfil, "");
if (ta.perfil === "circulo") ga += X("vol:diametro", "Ø", p(m(ta.diametro, 0.1)), "m", "", "4em");
else ga += X("vol:largura", "L", p(m(ta.largura, 0.2)), "m", "", "4em") + X("vol:alturaPerfil", "A", p(m(ta.alturaPerfil, 0.4)), "m", "", "4em");
}
if (_ === "extrusao" || _ === "revolucao" || _ === "varredura" || _ === "volprops") ga += '<label class="bbo-campo">Material <input data-bbo="vol:material" maxlength="60" style="width:8em" value="' + o(ta.material || "") + '"></label>';
}
}
if (_ === "telhado" && a.BimP3UI && a.BimP3UI.barraTelhado) { try { da += a.BimP3UI.barraTelhado(); } catch (wa) {} }
var ua = this._formas(_);
if (ua.length > 1) {
var va = this.formaAtual(_);
da += S("Desenhar", ua.map(function (wa) {
return '<button type="button" class="bbo-forma" data-bbo="forma" data-forma="' + o(wa.id) + '" aria-pressed="' + (va && va.id === wa.id ? "true" : "false") + '" title="' + o(wa.rotulo + (wa.dica ? " — " + wa.dica : "")) + '" aria-label="' + o(wa.rotulo) + '">' + O(wa) + "</button>";
}).join("") + (va && /^poligono/.test(va.id) ? X("lados", "Lados", String(ca.lados), "", "Número de lados do polígono", "2.6em") : ""), "bbo-desenhar");
}
void ca;
if (fa) da += S("Tipo e nível", fa, "bbo-cmd", true);
if (ga) da += S("Opções", ga, "bbo-cmd", true);
$.innerHTML = da;
void aa;
if (P.menu) this._abrirMenu(P.menu, true);
try { if (a.BimFavoritosUI && a.BimFavoritosUI.aoPintarBarra) a.BimFavoritosUI.aoPintarBarra(); } catch (wa) {}
return true;
};
F._fecharMenu = function () {
var Z = P.el, _ = Z ? Z.querySelector(".bbo-pop") : null;
if (_) _.parentNode.removeChild(_);
P.menu = null;
};
F._abrirMenu = function () { P.menu = null; };
F._ligar = function (Z) {
var _ = this;
Z.addEventListener("click", function ($) {
var aa = $.target.closest ? $.target.closest("[data-bbo]") : null; if (!aa || !Z.contains(aa)) return;
var ba = aa.getAttribute("data-bbo"), ca = P.sub; if (!ca) return;
if (ba === "cancelar" || ba === "concluir") { _[ba](); return; }
if (ba === "forma") { _.mudar(ca, "forma", aa.getAttribute("data-forma")); _._aplicar(ca, "forma"); _.pintar(); return; }
if (ba === "p3") { if (a.BimP3UI && a.BimP3UI.barraClique) a.BimP3UI.barraClique(aa.getAttribute("data-p3")); _.pintar(); _._repintarProps(ca); return; }
if (ba === "orto" || ba === "snap" || ba === "grade" || ba === "encadear" || ba === "virar" || ba === "mao" || ba === "unir" || ba === "marcar") {
var da = _.cfg(ca), ea = !da[ba];
if (ba === "virar") { var fa = K(); if (fa && fa.familiaVirar) fa.familiaVirar(ea); }
if (ba === "mao") { var ga = K(); if (ga && ga.familiaPor) ga.familiaPor({ Mao_direita: ea }); }
_.mudar(ca, ba, ea); _._aplicar(ca, ba); _.pintar();
L(({ orto: ea ? "Ortogonal ligado: o traço anda só nos ângulos dos incrementos." : "Ortogonal desligado: ângulo livre (atraído a ±" + e + "° dos incrementos).",
snap: ea ? "Snaps ligados." : "Snaps desligados: o ponto fica onde o cursor está.", grade: ea ? "Grade ligada." : "Grade desligada.",
encadear: ea ? "Encadear ligado: cada parede continua da anterior." : "Encadear desligado.", virar: ea ? "A folha abre para fora." : "A folha abre para dentro.", mao: "A dobradiça passou para a outra ponta do vão.",
unir: ea ? "Unir automaticamente: a parede nova une com as que encontra (sem linha no encontro)." : "Unir desligado: a parede nova nasce com a junta separada.",
marcar: ea ? "Marcador ligado: a próxima porta/janela já nasce identificada na planta." : "Marcador desligado: a peça nasce sem identificador (Anotar › Identificar todos faz depois)." })[ba]);
}
});
Z.addEventListener("change", function ($) {
var aa = $.target, ba = P.sub; if (!aa) return;
var ca = aa.getAttribute("data-bbo"); if (!ca) return;
if (ca.indexOf("ext:") === 0) { var da = P.ext; if (da) { da.campos.forEach(function (ea) { if ("ext:" + ea.id === ca) ea.valor = aa.value; }); if (da.mudar) da.mudar(ca.slice(4), aa.value); } return; }
if (!ba) return;
_._campo(ba, ca, aa.value, aa);
});
Z.addEventListener("wheel", function ($) {
var aa = Z.querySelector('[data-bbo="corpo"]'); if (!aa || aa.scrollWidth <= aa.clientWidth + 1 || !$.deltaY) return;
aa.scrollLeft += $.deltaY; $.preventDefault();
}, { passive: false });
Z.addEventListener("keydown", function ($) {
$.stopPropagation();
if ($.key === "Enter" && $.target && $.target.tagName === "INPUT") {
$.preventDefault();
var aa = $.target.getAttribute("data-bbo");
if (aa && aa.indexOf("p3:") === 0 && P.sub) { _._campo(P.sub, aa, $.target.value, $.target); return; }
$.target.blur();
}
if ($.key === "Escape") { _._fecharMenu(); if ($.target && $.target.blur) $.target.blur(); }
});
if (P.docLigado) return;
P.docLigado = true;
document.addEventListener("pointerdown", function ($) { if (P.menu && P.el && !P.el.contains($.target)) _._fecharMenu(); }, true);
document.addEventListener("change", function ($) {
if (!P.sub || !$.target || !$.target.closest || !$.target.closest(".rv-props")) return;
clearTimeout(P.tProps); P.tProps = setTimeout(function () { _.pintar(); }, 60);
});
};
F.pintarInst = function () { if (P.sub === "inst") this.pintar(); };
F._campo = function (Z, _, $, aa) {
var ba = I();
if (_ === "fam:peitoril") {
var ca = m($, NaN), da = K() && K().api ? K().api() : null, ea = this._esquadria();
if (!(ca >= 0 && ca <= 10) || !da || !ea || !ea.nomePeitoril) { if (aa && ea && ea.peitoril != null) aa.value = p(ea.peitoril); L("Peitoril entre 0 e 10 m."); return; }
var fa = {}; fa[ea.nomePeitoril] = ca; da.famInst(fa);
L("Peitoril " + p(ca) + " m para as próximas.");
this.pintar(); return;
}
function ga(ra, sa) { if (!ba || !ba.mudarFerramenta) return; ba.mudarFerramenta(Z, ra, sa); try { if (ba._sub === Z && ba._repintar) ba._repintar(); } catch (ta) {} }
if (_.indexOf("ex:") === 0) { if (a.BimSubFerr) a.BimSubFerr.mudar(Z, _.slice(3), $); this.pintar(); return; }
if (_.indexOf("p3:") === 0) { if (a.BimP3UI && a.BimP3UI.barraCampo) a.BimP3UI.barraCampo(_.slice(3), $); this.pintar(); this._repintarProps(Z); return; }
if (_ === "tipoParede") { ga("b2f:tipoParede", $); this.pintar(); return; }
if (_ === "tipoLaje") { ga("b2f:tipoLaje", $); return; }
if (_ === "nivel") { ga("b2f:nivel", $); L("Nível atual: " + (aa && aa.selectedOptions && aa.selectedOptions[0] ? aa.selectedOptions[0].textContent : $) + "."); this.pintar(); return; }
if (_ === "sup") { ga("b2f:rs:sup", $); this.pintar(); return; }
if (_ === "alturaNC") { var ha = m($, NaN); if (ha >= 0.1 && ha <= 30) ga("b2f:rs:alturaNaoConectada", ha); this.pintar(); return; }
if (_ === "giroPilar") { ga("b2f:giroPilar", m($, 0)); return; }
if (_ === "inst:sistema" || _ === "inst:dn") { var ia = a.BimInstUI; if (ia && ia.mudarCfg) { ia.mudarCfg(_ === "inst:dn" ? "i:dn" : "i:sistema", $); ia.pintarProps(); } this.pintar(); return; }
if (_ === "inst:caminho") { var ja = a.BimInstUI; if (ja && ja.mudarCfg) { ja.mudarCfg("i:caminho", $); ja.pintarProps(); } this.pintar(); return; }
if (_ === "inst:cota" || _ === "inst:incl") { var ka = a.BimInstUI, la = m($, NaN); if (ka && ka.mudarCfg && isFinite(la)) { ka.mudarCfg(_ === "inst:cota" ? "i:cota" : "i:inclinacao", la); ka.pintarProps(); } this.pintar(); return; }
if (_ === "linhaLoc") { this.mudar(Z, "linhaLoc", $); this._aplicar(Z, "linhaLoc"); return; }
if (_ === "desloc" || _ === "raio" || _ === "passo" || _ === "lados") {
var ma = this.cfg(Z), na = _ === "lados" ? Math.round(m($, ma.lados)) : m($, ma[_]);
if (_ === "raio" && na < 0) na = 0;
ma[_] = na; ma = this.gravar(Z, ma);
if (aa) aa.value = _ === "lados" ? String(ma.lados) : p(ma[_]);
this._aplicar(Z, _); return;
}
if (_ === "texto") { this._texto = String($ || ""); var oa = K(); if (oa && oa.textoAnotar) oa.textoAnotar(this._texto); return; }
if (_.indexOf("vol:") === 0) {
var pa = {}, qa = _.slice(4); pa[qa] = (qa === "perfil" || qa === "material") ? $ : m($, undefined);
try { if (H() && H().volumeParametros) H().volumeParametros(pa); } catch (ra) {}
if (qa === "perfil") this.pintar();
}
};
F._repintarProps = function (Z) { var _ = I(); try { if (_ && _._sub === Z && _._repintar) _._repintar(); } catch ($) {} };
F._aplicar = function (Z, _) {
var $ = this.cfg(Z), aa = H();
if (!aa) return;
try {
if ((!_ || _ === "encadear") && Z === "parede" && aa.planta2d && aa.planta2d()) aa.planta2d().encadear($.encadear);
var ba = aa.planta2d ? aa.planta2d() : null;
if ((!_ || _ === "linhaLoc") && Z === "parede" && aa.editarB2 && ba && ba.traco().b2) aa.editarB2({ linhaLoc: $.linhaLoc === "eixo" ? null : $.linhaLoc });
if ((!_ || _ === "unir") && Z === "parede") {
var ca = I(), da = ca && ca.cfg ? ca.cfg() : null;
if (da) da.unir = $.unir !== false;
if (aa.editarB2 && ba && ba.traco().b2) aa.editarB2({ unir: $.unir !== false });
}
} catch (fa) {}
var ea = K(); if (ea && ea.aoMudarBarra) ea.aoMudarBarra(Z, _);
};
F.armou = function (Z) {
if (!this.ativa()) return;
var _ = Z !== P.sub;
P.sub = Z || null;
if (_) this._fecharMenu();
if (Z) this._aplicar(Z, null);
var $ = K(); if ($ && $.aoSub) $.aoSub(Z || null);
try { if (a.BimBarraSnaps && a.BimBarraSnaps.garantir && !a.BimBarraSnaps.elemento()) a.BimBarraSnaps.garantir(); } catch (ca) {}
if (!Z) {
try {
var aa = a.BimShell, ba = aa && aa._estado ? aa._estado.props : null;
if (ba && (ba.arqCat || /^Ferramenta: /.test(String(ba.titulo || ""))) && aa.pintarProps) aa.pintarProps(null);
} catch (ca) {}
}
try { if (a.BimFavoritosUI && a.BimFavoritosUI.aoArmar) a.BimFavoritosUI.aoArmar(Z || null); } catch (ca) {}
this.pintar();
if (_) this._avisarFita();
};
a.BimBarraOpcoes = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
