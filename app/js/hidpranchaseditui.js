/*RA:a9555a3ed749fe389f0150421430d1c4:b0a3bd02258eb49f820cbec13e513d61*/
(function (a) {
"use strict";
function b(aa, ba) {
if (a[aa]) return a[aa];
if (typeof require === "function") { try { return require(ba); } catch (ca) { } }
return null;
}
function c() { return b("HidPranchasEdit", "./hidpranchasedit.js"); }
function d(aa) { return Array.isArray(aa) ? aa : []; }
function e(aa) { return aa == null ? "" : String(aa); }
function f(aa) { return e(aa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(aa) { return Math.round(aa * 100) / 100; }
function h(aa) { return Math.round(aa * 1000) / 1000; }
function i(aa) { return aa == null ? aa : JSON.parse(JSON.stringify(aa)); }
function j(aa, ba) { try { if (a.UI && a.UI.toast) a.UI.toast(aa, ba || "info"); } catch (ca) { } }
function k(aa) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(aa); }
var l = "data:image/svg+xml;charset=utf-8,";
function m(aa) { aa = String(aa); try { return decodeURIComponent(aa.indexOf(l) === 0 ? aa.slice(l.length) : aa); } catch (ba) { return ""; } }
var n = { alca: 4, ponto: 2.2, passo: 0.1, esperaFoto: 450, planoW: 250, planoH: 160, maxPecas: 300, margemPecas: 0.5, margemPlano: 0.35, limiarMover: 0.8, kMin: 0.3, minLadoCrop: 0.1 };
var o = { "HID-AF-TUBO": "Tubo de água fria", "HID-AQ-TUBO": "Tubo de água quente", "HID-ES-TUBO": "Tubo de esgoto", "HID-VE-TUBO": "Tubo de ventilação", "HID-CONTEXTO": "Arquitetura e contexto", "HID-PAREDE": "Paredes", "HID-COTA": "Cotas e chamadas", "HID-TITULO": "Títulos", "HID-CONEXAO": "Conexões" };
var p = {};
var q = { vistas: {}, imagens: {} };
var r = { obra: null, aj: null, sel: {}, modo: {}, msg: "", painel: null, pecas: null, foto: null, ocupado: false };
function s(aa) { try { return aa && aa.obraKey ? aa.obraKey() : "geral"; } catch (ba) { return "geral"; } }
function t(aa) { if (r.obra !== aa || !r.aj) { r.obra = aa; r.aj = c().ler(aa); } return r.aj; }
function u(aa, ba) {
r.obra = aa; r.aj = c().normalizar(ba);
r.naoGravou = c().gravar(aa, r.aj) === false;
}
function v(aa) { var ba = p[aa]; return ba ? c().aplicarSvg(ba.svgBase, t(r.obra || "geral")) : ""; }
function w(aa) {
var ba = {}; Object.keys(aa.vistas).forEach(function (ca) { var da = aa.vistas[ca], ea = {}; if (da.cam) ea.cam = da.cam; if (da.crop) ea.crop = da.crop; if (da.oculto && (da.oculto.cats.length || da.oculto.discs.length || da.oculto.uids.length)) ea.oc = { c: da.oculto.cats, d: da.oculto.discs, u: da.oculto.uids }; if (Object.keys(ea).length) ba[ca] = ea; });
return JSON.stringify(ba);
}
function x(aa, ba) { return "hidpr:" + aa + ":" + ba; }
function y(aa, ba) {
var ca = a.Idb; if (!ca || !ca.set) return Promise.resolve(false);
var da = ba.folhas.map(function (fa) { return fa.id; }), ea = [];
ba.folhas.forEach(function (fa) { ea.push(Promise.resolve(ca.set(x(aa, "folha:" + fa.id), { id: fa.id, numero: fa.numero, titulo: fa.titulo, svgBase: fa.svgBase || fa.svg, editaveis: fa.editaveis || [] }))["catch"](function () { return null; })); });
ea.push(Promise.resolve(ca.set(x(aa, "meta"), { vistas: ba.vistasModelo || {}, imagens: ba.imagensPorChave || {} }))["catch"](function () { return null; }));
ea.push(Promise.resolve(ca.set(x(aa, "indice"), { ids: da, ts: Date.now() }))["catch"](function () { return null; }));
return Promise.all(ea).then(function () { return true; });
}
function z(aa, ba) {
if (!aa || !aa.ok) return false;
ba = ba || "geral"; r.obra = ba;
p = {};
d(aa.folhas).forEach(function (ca) { p[ca.id] = { id: ca.id, numero: ca.numero, titulo: ca.titulo, svgBase: ca.svgBase || ca.svg, editaveis: d(ca.editaveis) }; });
q = { vistas: aa.vistasModelo || {}, imagens: aa.imagensPorChave || {} };
y(ba, aa);
return true;
}
function A(aa) {
var ba = a.Idb; aa = aa || "geral";
if (!ba || !ba.get) return Promise.resolve(false);
return Promise.resolve(ba.get(x(aa, "indice"))).then(function (ca) {
if (!ca || !d(ca.ids).length) return false;
return Promise.all(ca.ids.map(function (da) { return Promise.resolve(ba.get(x(aa, "folha:" + da)))["catch"](function () { return null; }); }).concat([Promise.resolve(ba.get(x(aa, "meta")))["catch"](function () { return null; })])).then(function (da) {
var ea = da[da.length - 1]; p = {}; r.obra = aa;
da.slice(0, -1).forEach(function (fa) { if (fa && fa.id) p[fa.id] = fa; });
q = { vistas: (ea && ea.vistas) || {}, imagens: (ea && ea.imagens) || {} };
return Object.keys(p).length > 0;
});
})["catch"](function () { return false; });
}
function B(aa) {
aa._imagensExternas = aa._imagensExternas || {};
Object.keys(p).forEach(function (ba) { aa._imagensExternas["hidsvg:" + ba] = k(v(ba)); });
}
function C(aa) {
B(aa);
Object.keys(aa._telas || {}).forEach(function (ba) { try { var ca = aa.achar(ba); if (ca && /^hidsvg:/.test(ca.folha.imagemInteira || "")) aa.pintar(ba); } catch (da) { } });
}
function D(aa, ba) {
return Object.keys(ba.vistas).filter(function (ca) {
var da = ba.vistas[ca].vp, ea = (aa.vistas[ca] || {}).vp;
if (!da || (ea && ea.dx === da.dx && ea.dy === da.dy && ea.k === da.k)) return false;
Object.keys(p).forEach(function (fa) { var ga = I(p[fa], ca); if (ga) da.em = [g(ga.x), g(ga.y), g(ga.w), g(ga.h)]; });
return true;
});
}
function E(aa, ba) {
var ca = s(aa), da = t(ca), ea = c().normalizar(ba(i(da)));
var fa = w(da) !== w(ea);
var ga = D(da, ea), ha = null;
Object.keys(p).forEach(function (ia) { if (ga.length) c().semSobreposicao(p[ia].svgBase, ea).cruzando.forEach(function (ja) { if (ga.indexOf(ja.chave) >= 0) ha = ja; }); });
if (ha) r.msg = "Atenção: a vista ficou por cima de \"" + ha.com + "\".";
u(ca, ea); C(aa);
if (r.naoGravou) { r.msg = "Atenção: não consegui guardar o ajuste neste computador (armazenamento cheio ou bloqueado). Ele vale até fechar o app."; Y(aa); }
if (fa) F(aa);
}
function F(aa) {
r.msg = "Foto do 3D vai ser refeita…"; Y(aa);
if (r.foto) clearTimeout(r.foto);
r.foto = setTimeout(function () { r.foto = null; G(aa); }, n.esperaFoto);
}
function G(aa) {
var ba = a.HidPranchasUI;
if (!ba || !ba.regerar) { r.msg = "O gerador de pranchas não está carregado."; Y(aa); return null; }
r.msg = "Refazendo a foto do 3D…"; r.ocupado = true; Y(aa);
var ca = null;
try { ca = ba.regerar(); } catch (ea) { ca = null; }
r.ocupado = false;
if (ca && ca.bloqueado) {
r.msg = "Ajuste guardado. As folhas não foram refeitas: " + ca.texto; Y(aa);
var da = a.HidCalcUI; if (da && da.porta) da.porta(function () { G(aa); }, "refazer as folhas");
return null;
}
if (ca && ca.cancelado) { r.msg = "Ajuste guardado. As folhas ficaram como estavam."; Y(aa); return null; }
if (!ca || !ca.ok) { r.msg = "Ajuste guardado. Para refazer a foto do 3D, dimensione de novo (Instalações › Dimensionar): ele entra na próxima geração."; Y(aa); return null; }
r.msg = "Foto do 3D refeita com o seu ajuste."; C(aa);
return ca;
}
function H() { if (r.painel && r.painel.parentNode) r.painel.parentNode.removeChild(r.painel); r.painel = null; }
function I(aa, ba) { var ca = null; d(aa && aa.editaveis).forEach(function (da) { if (da.chave === ba) ca = da; }); return ca; }
function J(aa, ba) { return c().retanguloVista(aa, ba); }
function K(aa, ba) { return aa ? c().semSobreposicao(aa.svgBase, ba).aj : ba; }
function L(aa) { return h(aa) + "mm"; }
function M(aa, ba, ca, da) {
H();
var ea = e(ca && ca.folha && ca.folha.imagemInteira); if (!/^hidsvg:/.test(ea)) return false;
var fa = ea.replace(/^hidsvg:/, ""), ga = s(aa);
if (!p[fa]) {
if (!r.restaurando) {
r.restaurando = A(ga).then(function (qa) { r.restaurando = null; if (qa && p[fa]) { B(aa); try { aa.pintar(ba); } catch (ra) { } } else if (qa) j("Esta folha não está mais guardada: gere as pranchas de novo.", "aviso"); });
}
return false;
}
if (!(aa._imagensExternas || {})[ea]) { B(aa); try { aa.pintar(ba); } catch (qa) { } return true; }
var ha = da && da.el ? da.el.querySelector(".folha") : null; if (!ha) return false;
var ia = p[fa], ja = K(ia, t(ga)), ka = a.document.createElement("div");
ka.setAttribute("data-hid-edit", fa); ka.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none";
var la = r.sel[ba] && I(ia, r.sel[ba]) ? r.sel[ba] : null;
d(ia.editaveis).forEach(function (qa) {
if (!(qa.w > 0 && qa.h > 0)) return;
var ra = ja.vistas[qa.chave], sa = J(qa, ra), ta = qa.chave === la, ua = a.document.createElement("div");
ua.setAttribute("data-hid-bloco", qa.chave);
ua.style.cssText = "position:absolute;pointer-events:auto;box-sizing:border-box;cursor:" + (ta ? "move" : "pointer") + ";left:" + L(sa.x) + ";top:" + L(sa.y) + ";width:" + L(sa.w) + ";height:" + L(sa.h) + ";" +
(ta ? "z-index:3;outline:0.7mm solid #1a6cb5;background:rgba(26,108,181,.07)" : (ra ? "outline:0.4mm dashed rgba(200,120,0,.8)" : "outline:0.25mm dashed rgba(26,108,181,.35)"));
ua.title = "Vista: " + qa.chave + (ra ? " (ajustada à mão)" : " (automática)") + " — clique para editar";
if (ta) {
if (r.modo[ba] === "mold") {
[["nw", "0", "0"], ["n", "50", "0"], ["ne", "100", "0"], ["e", "100", "50"], ["se", "100", "100"], ["s", "50", "100"], ["sw", "0", "100"], ["w", "0", "50"]].forEach(function (ya) {
var za = a.document.createElement("div"); za.setAttribute("data-hid-mold", ya[0]);
za.style.cssText = "position:absolute;z-index:4;width:max(" + L(n.alca) + ",14px);height:max(" + L(n.alca) + ",14px);margin:min(" + L(-n.alca / 2) + ",-7px) 0 0 min(" + L(-n.alca / 2) + ",-7px);left:" + ya[1] + "%;top:" + ya[2] + "%;background:#d97706;border:0.3mm solid #fff;cursor:" + (ya[0] === "n" || ya[0] === "s" ? "ns" : (ya[0] === "e" || ya[0] === "w" ? "ew" : (ya[0] === "nw" || ya[0] === "se" ? "nwse" : "nesw"))) + "-resize";
za.title = "Puxe para ajustar só a moldura (a escala não muda)"; ua.appendChild(za);
});
} else {
var va = a.document.createElement("div"); va.setAttribute("data-hid-alca", "1");
var wa = "max(" + L(n.alca) + ",14px)", xa = "min(" + L(-n.alca / 2) + ",-7px)";
va.style.cssText = "position:absolute;z-index:4;right:" + xa + ";bottom:" + xa + ";width:" + wa + ";height:" + wa + ";background:#1a6cb5;cursor:nwse-resize;border:0.3mm solid #fff";
va.title = "Puxe para redimensionar a viewport (a escala acompanha)"; ua.appendChild(va);
}
}
ka.appendChild(ua);
});
if (la && r.modo[ba] === "rot") {
var ma = I(ia, la), na = ja.vistas[la] || {}, oa = J(ma, na), pa = na.rot || {};
d(ma.rotulos).forEach(function (qa) {
var ra = pa[qa.id] || { dx: 0, dy: 0 }, sa = oa.ox + (qa.x + ra.dx - ma.x) * oa.k, ta = oa.oy + (qa.y + ra.dy - ma.y) * oa.k, ua = a.document.createElement("div");
ua.setAttribute("data-hid-rot", qa.id);
ua.style.cssText = "position:absolute;z-index:5;pointer-events:auto;cursor:grab;border-radius:50%;background:" + (pa[qa.id] ? "#d97706" : "#1a6cb5") + ";opacity:.85;border:0.25mm solid #fff;width:" + L(n.ponto * 2) + ";height:" + L(n.ponto * 2) + ";left:" + L(sa - n.ponto) + ";top:" + L(ta - n.ponto);
ua.title = (qa.balao ? "Balão " : "Rótulo ") + "“" + qa.texto + "”: arraste"; ka.appendChild(ua);
});
}
if (la && r.modo[ba] === "tit") {
d(c().titulosDoBloco(ia.svgBase, ja, la)).forEach(function (qa) {
var ra = a.document.createElement("div"); ra.setAttribute("data-hid-tit", qa.id);
ra.style.cssText = "position:absolute;z-index:5;pointer-events:auto;cursor:grab;box-sizing:border-box;outline:0.4mm dashed #d97706;background:rgba(217,119,6,.15);left:" + L(qa.x) + ";top:" + L(qa.y) + ";width:" + L(qa.w) + ";height:" + L(qa.h);
ra.title = "Título “" + qa.id.replace(/#\d+$/, "") + "”: arraste (fica preso à moldura)"; ka.appendChild(ra);
});
}
ha.appendChild(ka);
N(aa, ba, ka, ia);
X(aa, ba, ia);
return true;
}
function N(aa, ba, ca, da) {
var ea = a.document, fa = null;
function ga(ia) { return aa._mm(ba, ia); }
function ha(ia, ja, ka) {
fa = { ini: ia, moveu: false };
function la(na) { var oa = ga(na); if (!oa) return; fa.moveu = fa.moveu || Math.abs(oa.x - ia.x) + Math.abs(oa.y - ia.y) > n.limiarMover; ja(oa, na); }
function ma(na) { ea.removeEventListener("pointermove", la, true); ea.removeEventListener("pointerup", ma, true); var oa = fa; fa = null; ka(ga(na), oa); }
ea.addEventListener("pointermove", la, true); ea.addEventListener("pointerup", ma, true);
}
ca.addEventListener("pointerdown", function (ia) {
if (aa._editor) return;
if (aa._ferr && aa._ferr.id === ba) return;
var ja = ia.target, ka = ga(ia); if (!ka) return;
var la = ja.closest ? ja.closest("[data-hid-bloco],[data-hid-rot],[data-hid-alca],[data-hid-mold],[data-hid-tit]") : null; if (!la) return;
ia.stopPropagation(); ia.preventDefault();
var ma = s(aa), na = K(da, t(ma));
if (la.hasAttribute("data-hid-rot")) {
var oa = la.getAttribute("data-hid-rot"), pa = r.sel[ba], qa = I(da, pa), ra = na.vistas[pa] || {}, sa = (ra.rot && ra.rot[oa]) || { dx: 0, dy: 0 }, ta = J(qa, ra).k, ua = parseFloat(la.style.left), va = parseFloat(la.style.top);
ha(ka, function (Za) { la.style.left = L(ua + (Za.x - ka.x)) ; la.style.top = L(va + (Za.y - ka.y)); }, function (Za, _a) {
if (!Za || !_a.moveu) return;
E(aa, function ($a) { var ab = ($a.vistas[pa] && $a.vistas[pa].rot) || {}; ab = i(ab); ab[oa] = { dx: sa.dx + (Za.x - ka.x) / ta, dy: sa.dy + (Za.y - ka.y) / ta }; return c().definir($a, pa, "rot", ab); });
});
return;
}
if (la.hasAttribute("data-hid-tit")) {
var wa = la.getAttribute("data-hid-tit"), xa = r.sel[ba], ya = I(da, xa), za = na.vistas[xa] || {}, Aa = (za.titulos && za.titulos[wa]) || { dx: 0, dy: 0 }, Ba = J(ya, za).k, Ca = parseFloat(la.style.left), Da = parseFloat(la.style.top);
ha(ka, function (Za) { la.style.left = L(Ca + Za.x - ka.x); la.style.top = L(Da + Za.y - ka.y); }, function (Za, _a) {
if (!Za || !_a.moveu) return;
var $a = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(da.svgBase || ""), ab = parseFloat(la.style.width), bb = parseFloat(la.style.height), cb = Za.x - ka.x, db = Za.y - ka.y;
if ($a) { cb = Math.max(-Ca - ab / 2, Math.min(+$a[1] - Ca - ab / 2, cb)); db = Math.max(-Da - bb / 2, Math.min(+$a[2] - Da - bb / 2, db)); }
E(aa, function (eb) { var fb = i((eb.vistas[xa] && eb.vistas[xa].titulos) || {}); fb[wa] = { dx: Aa.dx + cb / Ba, dy: Aa.dy + db / Ba }; return c().definir(eb, xa, "titulos", fb); });
});
return;
}
if (la.hasAttribute("data-hid-mold")) {
var Ea = r.sel[ba], Fa = I(da, Ea), Ga = na.vistas[Ea] || {}, Ha = J(Fa, Ga), Ia = la.getAttribute("data-hid-mold"), Ja = la.parentNode, Ka = null;
ha(ka, function (Za) {
Ka = c().moverBorda(Fa, Ga.moldura, Ia, { dx: (Za.x - ka.x) / Ha.k, dy: (Za.y - ka.y) / Ha.k });
var _a = c().retanguloVista(Fa, { vp: Ga.vp, moldura: Ka }); Ja.style.left = L(_a.x); Ja.style.top = L(_a.y); Ja.style.width = L(_a.w); Ja.style.height = L(_a.h);
}, function (Za, _a) {
if (!Za || !_a.moveu || !Ka) return;
E(aa, function ($a) { return c().definir($a, Ea, "moldura", c().moldoEfetivo(Fa, Ka) ? Ka : null); });
});
return;
}
if (la.hasAttribute("data-hid-alca")) {
var La = r.sel[ba], Ma = I(da, La), Na = na.vistas[La] || {}, Oa = Na.vp || { dx: 0, dy: 0, k: 1 }, Pa = la.parentNode, Qa = J(Ma, Na), Ra = Qa.w, Sa = Qa.h;
ha(ka, function (Za) { var _a = Math.max(n.kMin, Math.max((Ra + Za.x - ka.x) / Ra, (Sa + Za.y - ka.y) / Sa)); Pa.style.width = L(Ra * _a); Pa.style.height = L(Sa * _a); }, function (Za, _a) {
if (!Za || !_a.moveu) return;
var $a = Math.max((Ra + Za.x - ka.x) / Ra, (Sa + Za.y - ka.y) / Sa);
E(aa, function (ab) { return c().definir(ab, La, "vp", { dx: Oa.dx, dy: Oa.dy, k: Oa.k * $a }); });
});
return;
}
var Ta = la.getAttribute("data-hid-bloco");
if (r.sel[ba] !== Ta) { r.sel[ba] = Ta; r.pecas = null; r.msg = ""; try { aa.pintar(ba); } catch (Za) { } return; }
var Ua = I(da, Ta), Va = na.vistas[Ta] || {}, Wa = Va.vp || { dx: 0, dy: 0, k: 1 }, Xa = parseFloat(la.style.left), Ya = parseFloat(la.style.top);
ha(ka, function (Za) { la.style.left = L(Xa + Za.x - ka.x); la.style.top = L(Ya + Za.y - ka.y); }, function (Za, _a) {
if (!Za || !_a.moveu) return;
E(aa, function ($a) { return c().definir($a, Ta, "vp", { dx: Wa.dx + (Za.x - ka.x), dy: Wa.dy + (Za.y - ka.y), k: Wa.k }); });
});
}, true);
}
function O(aa, ba, ca, da) {
return aa.map(function (ea) { var fa = ea.id != null ? ea.id : (ea.uid != null ? ea.uid : ea); return '<label style="display:block"><input type="checkbox" ' + ba + '="' + f(fa) + '"' + (ca.indexOf(fa) >= 0 ? " checked" : "") + "> " + f(da ? da(ea) : fa) + "</label>"; }).join("");
}
function P(aa, ba) {
var ca = aa.caixaAuto, da = n.planoW, ea = n.planoH, fa = (ca.x1 - ca.x0) * n.margemPlano, ga = (ca.z1 - ca.z0) * n.margemPlano, ha = ca.x0 - fa, ia = ca.z0 - ga, ja = (ca.x1 - ca.x0) + 2 * fa, ka = (ca.z1 - ca.z0) + 2 * ga, la = Math.min(da / ja, ea / ka);
function ma(pa) { return g((pa - ha) * la); } function na(pa) { return g((pa - ia) * la); }
var oa = ba;
return '<svg data-hid-plano="1" data-x0="' + h(ha) + '" data-z0="' + h(ia) + '" data-s="' + h(la) + '" width="' + da + '" height="' + ea + '" viewBox="0 0 ' + da + " " + ea + '" style="background:#fff;border:1px solid #bbb;touch-action:none;display:block;margin:4px 0">' +
'<rect x="' + ma(ca.x0) + '" y="' + na(ca.z0) + '" width="' + g((ca.x1 - ca.x0) * la) + '" height="' + g((ca.z1 - ca.z0) * la) + '" fill="none" stroke="#999" stroke-dasharray="4 3"/>' +
'<rect data-hid-crop-ret="1" x="' + ma(oa.x0) + '" y="' + na(oa.z0) + '" width="' + g((oa.x1 - oa.x0) * la) + '" height="' + g((oa.z1 - oa.z0) * la) + '" fill="rgba(26,108,181,.12)" stroke="#1a6cb5" stroke-width="1.5" style="cursor:move"/>' +
'<rect data-hid-crop-alca="nw" x="' + (ma(oa.x0) - 5) + '" y="' + (na(oa.z0) - 5) + '" width="10" height="10" fill="#1a6cb5" style="cursor:nwse-resize"/>' +
'<rect data-hid-crop-alca="se" x="' + (ma(oa.x1) - 5) + '" y="' + (na(oa.z1) - 5) + '" width="10" height="10" fill="#1a6cb5" style="cursor:nwse-resize"/>' +
'<text x="4" y="12" font-size="10" fill="#666">planta: x →, z ↓ (tracejado = recorte automático)</text></svg>';
}
var Q = [20, 25, 50, 75, 100, 125];
function R(aa) { var ba = /^1:(\d+)$/.exec(e(aa && aa.escala)); return ba ? +ba[1] : null; }
function S(aa, ba) {
var ca = R(aa); if (!ca) return "";
var da = Math.max(1, Math.round(ca / (ba.k || 1))), ea = Q.indexOf(da) < 0 ? Q.concat([da]).sort(function (fa, ga) { return fa - ga; }) : Q;
return '<label style="display:block;margin-top:4px">Escala <select data-hid-esc="1">' + ea.map(function (fa) { return '<option value="' + fa + '"' + (fa === da ? " selected" : "") + ">1:" + fa + (fa === ca ? " (gerada)" : "") + "</option>"; }).join("") + "</select></label>";
}
function T(aa, ba, ca, da) {
var ea = ca.vistas[ba.chave] || {}, fa = ea.cam || {}, ga = ea.oculto || { cats: [], discs: [], camadas: [], uids: [] }, ha = ea.vp || { dx: 0, dy: 0, k: 1 }, ia = a.BimFoco, ja = c();
var ka = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:13px">Vista da folha ' + f(aa.numero) + '</b><button class="btn sm ghost" data-hid-p="fechar" title="Fechar o painel (o ajuste fica)">×</button></div>' +
'<div style="font-size:11.5px;color:#555;margin:2px 0 6px">' + f(aa.titulo) + '<br><code style="font-size:10.5px">' + f(ba.chave) + "</code>" + (ea && Object.keys(ea).length ? ' · <span style="color:#b45309"><b>ajustada à mão</b></span>' : " · automática") + "</div>";
ka += '<div data-hid-msg="1" style="font-size:12px;min-height:16px;margin:0 0 6px;' + (r.msg ? "padding:4px 6px;border-radius:4px;background:" + (/não|Atenção|falh/i.test(r.msg) ? "#fef3c7;color:#92400e" : "#e8f1fb;color:#1e3a5f") : "color:#374151") + '">' + f(r.msg || "") + "</div>";
ka += '<div style="display:flex;gap:6px;margin-bottom:6px"><button class="btn sm" data-hid-p="auto" title="Tira todo o ajuste manual desta vista e volta ao que o gerador decidiu (a câmera travada fica)"' + (Object.keys(ea).length ? "" : " disabled") + ">Voltar ao automático</button>" +
'<button class="btn sm ' + (r.modo[r.tab] === "rot" ? "primary" : "ghost") + '" data-hid-p="rot" title="Mostra um ponto em cada rótulo e balão desta vista: arraste para mover">Mover rótulos e balões</button></div>';
ka += '<fieldset style="border:1px solid #ccd;border-radius:4px;padding:6px;margin:0 0 6px"><legend><b>Viewport na folha</b></legend>' +
'<div class="muted" style="font-size:11.5px">Arraste a vista na folha; a alça azul do canto muda o tamanho.</div>' +
'<label>x <input data-hid-vp="dx" type="number" step="1" value="' + g(ha.dx) + '" style="width:60px"></label> <label>y <input data-hid-vp="dy" type="number" step="1" value="' + g(ha.dy) + '" style="width:60px"></label> ' +
'<label>tamanho <input data-hid-vp="k" type="number" step="5" min="20" max="500" value="' + Math.round(ha.k * 100) + '" style="width:56px"> %</label>' + S(ba, ha) + "</fieldset>";
var la = !!ea.moldura;
ka += '<fieldset style="border:1px solid #ccd;border-radius:4px;padding:6px;margin:0 0 6px"><legend><b>Moldura da vista</b></legend>' +
'<div class="muted" style="font-size:11.5px">Encurta só a caixa que a vista ocupa (corta o que sobra e libera a folha para selecionar as outras vistas). <b>A escala não muda' + (R(ba) ? ": segue 1:" + Math.max(1, Math.round(R(ba) / (ha.k || 1))) : "") + ".</b></div>" +
'<div style="display:flex;gap:6px;margin-top:4px"><button class="btn sm ' + (r.modo[r.tab] === "mold" ? "primary" : "ghost") + '" data-hid-p="mold" title="Mostra alças nos 4 cantos e 4 lados da moldura desta vista">Editar moldura</button>' +
'<button class="btn sm ' + (r.modo[r.tab] === "tit" ? "primary" : "ghost") + '" data-hid-p="tit" title="Mostra uma caixa sobre o título da vista (e, no mosaico, de cada vista): arraste. O título fica preso à moldura">Mover título</button>' +
'<button class="btn sm" data-hid-p="titauto" title="Devolve só os títulos ao lugar automático (moldura, viewport e rótulos ficam)"' + (ea.titulos ? "" : " disabled") + ">Títulos ao automático</button>" +
'<button class="btn sm" data-hid-p="moldauto" title="Devolve a moldura ao tamanho automático (a escala não muda)"' + (la ? "" : " disabled") + ">Voltar moldura ao automático</button></div></fieldset>";
if (da) {
var ma = ja.anguloDe(fa), na = ma != null ? ma : (da.vista && /^A/.test(da.vista) ? +da.vista.slice(1) : (ja.anguloDe({ vista: da.vista }) || 0)), oa = fa.vista || (fa.az != null ? "" : da.vista);
ka += '<fieldset style="border:1px solid #ccd;border-radius:4px;padding:6px;margin:0 0 6px"><legend><b>Câmera do isométrico</b></legend><div>' +
ja.VISTAS.map(function (qa) { return '<button class="btn sm ' + (oa === qa ? "primary" : "ghost") + '" data-hid-cam="' + qa + '">' + qa + "</button>"; }).join(" ") + ' <span class="muted" style="font-size:11.5px">' + (fa.az == null && !fa.vista ? "automática: " + f(da.vista) : (fa.travada ? "🔒 travada" : "manual")) + "</span></div>" +
'<label style="display:block;margin-top:4px">Órbita livre <input data-hid-az="1" type="range" min="0" max="359" step="1" value="' + Math.round(na) + '" style="width:130px"> <b data-hid-azv="1">' + Math.round(na) + "°</b></label>" +
'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px"><button class="btn sm" data-hid-p="pegar3d" title="Usa o ângulo em que o 3D está agora (gire o 3D, trave a câmera e clique aqui)">Pegar câmera do 3D</button>' +
'<button class="btn sm" data-hid-p="travar3d" title="Trava a câmera do 3D (o BIM.travar da fita Vista)">Travar câmera 3D</button><button class="btn sm" data-hid-p="salvar3d" title="Guarda a câmera do 3D como vista 3D com nome (Navegador › Vistas 3D)">Salvar como vista 3D</button>' +
'<button class="btn sm ' + (fa.travada ? "primary" : "ghost") + '" data-hid-p="travarcam" title="Trava a câmera DESTA vista: o Voltar ao automático não a muda"' + (fa.vista || fa.az != null ? "" : " disabled") + ">" + (fa.travada ? "Destravar câmera" : "Travar câmera") + "</button></div></fieldset>";
var pa = da.caixa;
ka += '<fieldset style="border:1px solid #ccd;border-radius:4px;padding:6px;margin:0 0 6px"><legend><b>Recorte (crop) e profundidade</b></legend>' + P(da, pa) +
'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font-size:11.5px">' + ["x0", "x1", "z0", "z1", "y0", "y1"].map(function (qa) { return '<label>' + qa + ' <input data-hid-crop="' + qa + '" type="number" step="0.05" value="' + g(pa[qa]) + '" style="width:62px"></label>'; }).join("") + "</div>" +
'<div class="muted" style="font-size:11px">x, z = planta; y0 = fundo e y1 = topo (profundidade) em metros do modelo.</div></fieldset>';
ka += '<fieldset style="border:1px solid #ccd;border-radius:4px;padding:6px;margin:0 0 6px"><legend><b>Esconder no 3D</b></legend>';
if (ia) {
ka += "<div><b>Disciplinas</b></div>" + O(ia.DISC_VIS, "data-hid-disc", ga.discs, function (qa) { return qa.rotulo; });
ka += '<details style="margin-top:4px"><summary><b>Categorias</b> (' + ga.cats.length + ' escondida(s))</summary>' + O(ia.CATEGORIAS, "data-hid-cat", ga.cats, function (qa) { return qa.rotulo; }) + "</details>";
}
ka += '<div style="margin-top:4px"><button class="btn sm" data-hid-p="pecas" title="Lista as peças do modelo dentro do recorte desta vista: marque a que deve sair da foto">Peças desta vista…</button></div>';
if (r.pecas) ka += '<div style="max-height:170px;overflow:auto;border:1px solid #e3e3e3;padding:4px;margin-top:4px;font-size:11.5px">' + (r.pecas.length ? O(r.pecas, "data-hid-uid", ga.uids, function (qa) { return qa.nome + " · " + qa.catRotulo; }) : "Nenhuma peça do modelo no recorte.") + "</div>";
ka += "</fieldset>";
}
if (d(ba.camadas).length) ka += '<fieldset style="border:1px solid #ccd;border-radius:4px;padding:6px;margin:0 0 6px"><legend><b>Camadas do desenho</b></legend>' + O(ba.camadas.map(function (qa) { return qa.id; }), "data-hid-camada", ga.camadas, function (qa) { return o[qa] || qa; }) + "</fieldset>";
return ka;
}
function U(aa) { var ba = a.Gestao, ca = null; try { ca = ba && ba._bimVxEst ? ba._bimVxEst() : null; } catch (da) { ca = null; } return !ca || !ca.ativa || ca.ativa === aa; }
function V(aa) { if (r.painel) r.painel.style.display = r.tab === aa ? "" : "none"; }
function W(aa) { var ba = aa.querySelector(".bim-revit .bim-grade, .bim-revit #bim-grade"), ca = ba && ba.getBoundingClientRect ? ba.getBoundingClientRect() : null; return ca && ca.top > 0 ? Math.round(ca.top + 8) : 92; }
function X(aa, ba, ca) {
H(); r.tab = ba;
var da = r.sel[ba], ea = da ? I(ca, da) : null, fa = a.document;
if (!ea) return;
var ga = fa.createElement("div"); ga.setAttribute("data-hid-painel", ba);
var ha = W(fa);
ga.style.cssText = "position:fixed;right:14px;top:" + ha + "px;width:300px;max-height:calc(100vh - " + (ha + 16) + "px);overflow:auto;z-index:45;background:#fff;color:#111;border:1px solid #9aa4b2;border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.28);padding:10px;font-size:12.5px";
if (!ea) ga.innerHTML = '<b>Folha ' + f(ca.numero) + '</b><div class="muted" style="margin-top:4px">Clique numa vista da folha (contorno pontilhado) para editar: câmera, recorte, o que aparece, tamanho e rótulos. O ajuste fica guardado e <b>regerar não o apaga</b>.</div>' + (Object.keys(t(r.obra || "geral").vistas).length ? '<div style="margin-top:6px;font-size:11.5px;color:#b45309">' + Object.keys(t(r.obra || "geral").vistas).length + " vista(s) da obra com ajuste manual.</div>" : "");
else {
ga.innerHTML = T(ca, ea, K(ca, t(r.obra || "geral")), q.vistas[da] || null);
var ia = c().semSobreposicao(ca.svgBase, t(r.obra || "geral")).recusados.filter(function (ja) { return ja.chave === ea.chave; })[0];
if (ia) ga.insertAdjacentHTML("afterbegin", '<div data-hid-recusado="1" style="background:#fef3c7;border-radius:4px;padding:4px 6px;margin-bottom:6px;font-size:12px">O deslocamento guardado desta vista não foi aplicado: cobriria "' + f(ia.com) + '". "Voltar ao automático" apaga o que está guardado.</div>');
}
(fa.body || fa.documentElement).appendChild(ga); r.painel = ga;
if (!U(ba)) ga.style.display = "none";
Z(aa, ba, ga, ca, ea);
}
function Y(aa) {
var ba = r.tab, ca = null; try { ca = ba ? aa.achar(ba) : null; } catch (ea) { ca = null; }
if (!ca) return; var da = e(ca.folha.imagemInteira).replace(/^hidsvg:/, ""); if (p[da]) X(aa, ba, p[da]);
}
function Z(aa, ba, ca, da, ea) {
var fa = ea ? ea.chave : null;
function ga(na, oa) { return [].slice.call(ca.querySelectorAll("[" + oa + "]")).filter(function (pa) { return pa.checked; }).map(function (pa) { return pa.getAttribute(oa); }); }
function ha(na, oa) { return i((na.vistas[fa] && na.vistas[fa][oa]) || null); }
function ia(na) { var oa = ha(na, "oculto") || { cats: [], discs: [], camadas: [], uids: [] }; return oa; }
ca.addEventListener("click", function (na) {
var oa = na.target.closest ? na.target.closest("[data-hid-p],[data-hid-cam]") : null; if (!oa) return;
var pa = oa.getAttribute("data-hid-p"), qa = oa.getAttribute("data-hid-cam");
if (qa) { E(aa, function (Aa) { var Ba = ha(Aa, "cam") || {}; return c().definir(Aa, fa, "cam", { vista: qa, travada: Ba.travada }); }); return; }
if (pa === "fechar") { delete r.sel[ba]; try { aa.pintar(ba); } catch (Aa) { } return; }
if (pa === "auto") {
E(aa, function (Aa) { var Ba = ha(Aa, "cam"); return c().voltarAutomatico(Aa, fa, Ba && Ba.travada ? ["crop", "oculto", "vp", "rot", "moldura", "titulos"] : null); });
r.msg = "Vista de volta ao automático."; Y(aa); return;
}
if (pa === "mold") { r.modo[ba] = r.modo[ba] === "mold" ? null : "mold"; try { aa.pintar(ba); } catch (Aa) { } return; }
if (pa === "tit") { r.modo[ba] = r.modo[ba] === "tit" ? null : "tit"; try { aa.pintar(ba); } catch (Aa) { } return; }
if (pa === "titauto") { E(aa, function (Aa) { return c().voltarAutomatico(Aa, fa, ["titulos"]); }); r.msg = "Títulos de volta ao lugar automático."; Y(aa); return; }
if (pa === "moldauto") { E(aa, function (Aa) { return c().voltarAutomatico(Aa, fa, ["moldura"]); }); r.msg = "Moldura de volta ao automático (a escala não mudou)."; Y(aa); return; }
if (pa === "rot") { r.modo[ba] = r.modo[ba] === "rot" ? null : "rot"; try { aa.pintar(ba); } catch (Aa) { } return; }
if (pa === "travarcam") { E(aa, function (Aa) { var Ba = ha(Aa, "cam"); if (!Ba) return Aa; Ba.travada = !Ba.travada; return c().definir(Aa, fa, "cam", Ba); }); return; }
if (pa === "pegar3d") {
var ra = null; try { ra = a.BIM && a.BIM.estadoVista ? a.BIM.estadoVista() : null; } catch (Aa) { ra = null; }
var sa = ra && (ra.camera || ra.cam);
if (!sa || !sa.pos) { r.msg = "Não consegui ler a câmera do 3D: abra o 3D do modelo."; Y(aa); return; }
var ta = c().azDeCamera(sa.pos, sa.alvo); E(aa, function (Aa) { return c().definir(Aa, fa, "cam", { az: ta }); }); r.msg = "Câmera do 3D: " + ta + "° (" + c().quadranteDe(ta) + " mais próximo)."; Y(aa); return;
}
if (pa === "travar3d") { var ua = false; try { ua = a.BIM && a.BIM.travar ? a.BIM.travar(true) !== false : false; } catch (Aa) { ua = false; } r.msg = ua ? "Câmera do 3D travada." : "O 3D não está aberto."; Y(aa); return; }
if (pa === "salvar3d") { var va = a.Gestao, wa = false; try { wa = !!(va && va._bimVistaSalvar3d && va._bimVistaSalvar3d()); } catch (Aa) { wa = false; } r.msg = wa ? "Vista 3D salva no Navegador." : "Abra o 3D do modelo para salvar a vista."; Y(aa); return; }
if (pa === "pecas") {
var xa = q.vistas[fa]; if (!xa || !a.BIM || !a.BIM.pecasNaCaixa) { r.msg = "Abra o 3D do modelo para listar as peças."; Y(aa); return; }
var ya = xa.caixa, za = n.margemPecas; r.pecas = a.BIM.pecasNaCaixa([ya.x0 - za, ya.y0 - za, ya.z0 - za], [ya.x1 + za, ya.y1 + za, ya.z1 + za], n.maxPecas); Y(aa); return;
}
});
ca.addEventListener("change", function (na) {
var oa = na.target; if (!fa || !oa) return;
if (oa.hasAttribute("data-hid-vp")) {
var pa = {}; [].slice.call(ca.querySelectorAll("[data-hid-vp]")).forEach(function (xa) { pa[xa.getAttribute("data-hid-vp")] = parseFloat(xa.value); }); pa.k = (pa.k || 100) / 100;
E(aa, function (xa) { return c().definir(xa, fa, "vp", pa); }); return;
}
if (oa.hasAttribute("data-hid-esc")) {
var qa = R(ea), ra = parseFloat(oa.value); if (!qa || !(ra > 0)) return;
E(aa, function (xa) { var ya = ha(xa, "vp") || { dx: 0, dy: 0, k: 1 }; return c().definir(xa, fa, "vp", { dx: ya.dx || 0, dy: ya.dy || 0, k: qa / ra }); });
r.msg = "Vista em 1:" + ra + " (o texto e as penas ficam no tamanho do papel)."; Y(aa); return;
}
if (oa.hasAttribute("data-hid-crop")) {
var sa = {}; [].slice.call(ca.querySelectorAll("[data-hid-crop]")).forEach(function (xa) { sa[xa.getAttribute("data-hid-crop")] = parseFloat(xa.value); });
E(aa, function (xa) { return c().definir(xa, fa, "crop", sa); }); return;
}
if (oa.hasAttribute("data-hid-disc") || oa.hasAttribute("data-hid-cat") || oa.hasAttribute("data-hid-camada") || oa.hasAttribute("data-hid-uid")) {
var ta = ga(na, "data-hid-disc"), ua = ga(na, "data-hid-cat"), va = ga(na, "data-hid-camada"), wa = ga(na, "data-hid-uid");
E(aa, function (xa) {
var ya = ia(xa); ya.discs = ta; ya.camadas = va;
if (ca.querySelector("[data-hid-cat]")) ya.cats = ua;
if (ca.querySelector("[data-hid-uid]")) { var za = [].slice.call(ca.querySelectorAll("[data-hid-uid]")).map(function (Aa) { return Aa.getAttribute("data-hid-uid"); }); ya.uids = ya.uids.filter(function (Aa) { return za.indexOf(Aa) < 0; }).concat(wa); }
return c().definir(xa, fa, "oculto", ya);
});
}
});
ca.addEventListener("input", function (na) {
var oa = na.target; if (oa && oa.hasAttribute && oa.hasAttribute("data-hid-az")) { var pa = ca.querySelector("[data-hid-azv]"); if (pa) pa.textContent = oa.value + "°"; }
});
var ja = ca.querySelector("[data-hid-az]");
if (ja) ja.addEventListener("change", function () { var na = parseFloat(ja.value); E(aa, function (oa) { var pa = ha(oa, "cam") || {}; return c().definir(oa, fa, "cam", { az: na, travada: pa.travada }); }); });
var ka = ca.querySelector("[data-hid-plano]");
if (ka && ea) {
var la = q.vistas[fa], ma = a.document;
ka.addEventListener("pointerdown", function (na) {
var oa = na.target, pa = oa.getAttribute && oa.getAttribute("data-hid-crop-alca") ? oa.getAttribute("data-hid-crop-alca") : (oa.hasAttribute && oa.hasAttribute("data-hid-crop-ret") ? "mover" : null); if (!pa) return;
na.preventDefault(); na.stopPropagation();
var qa = +ka.getAttribute("data-x0"), ra = +ka.getAttribute("data-z0"), sa = +ka.getAttribute("data-s"), ta = ka.getBoundingClientRect(), ua = i(la.caixa);
function va(Ba) { return { x: qa + (Ba.clientX - ta.left) / sa, z: ra + (Ba.clientY - ta.top) / sa }; }
var wa = va(na), xa = i(ua), ya = n.minLadoCrop;
function za(Ba) {
var Ca = va(Ba), Da = Ca.x - wa.x, Ea = Ca.z - wa.z; xa = i(ua);
if (pa === "mover") { xa.x0 += Da; xa.x1 += Da; xa.z0 += Ea; xa.z1 += Ea; }
else if (pa === "nw") { xa.x0 = Math.min(ua.x0 + Da, Math.max(ua.x0, ua.x1 - ya)); xa.z0 = Math.min(ua.z0 + Ea, Math.max(ua.z0, ua.z1 - ya)); }
else {
xa.x1 = Math.max(ua.x1 + Da, Math.min(ua.x1, ua.x0 + ya)); xa.z1 = Math.max(ua.z1 + Ea, Math.min(ua.z1, ua.z0 + ya)); }
var Fa = ka.querySelector("[data-hid-crop-ret]"); if (Fa) { Fa.setAttribute("x", (xa.x0 - qa) * sa); Fa.setAttribute("y", (xa.z0 - ra) * sa); Fa.setAttribute("width", (xa.x1 - xa.x0) * sa); Fa.setAttribute("height", (xa.z1 - xa.z0) * sa); }
}
function Aa() { ma.removeEventListener("pointermove", za, true); ma.removeEventListener("pointerup", Aa, true); if (JSON.stringify(xa) !== JSON.stringify(ua)) E(aa, function (Ba) { return c().definir(Ba, fa, "crop", xa); }); }
ma.addEventListener("pointermove", za, true); ma.addEventListener("pointerup", Aa, true);
});
}
}
function _(aa, ba, ca) {
var da = b("SvgPdf", "./svgpdf.js"), ea = [], fa = 0;
if (!da || !da.pdf) return null;
var ga = a.FolhaPdf || (typeof require === "function" ? require("./folhapdf.js") : null);
if (d(ba).some(function (ia) { return d(ia.folha.blocos).some(function (ja) { return ja.tipo === "viewport" || ja.tipo === "vista" || ja.tipo === "imagem" || (ja.tipo === "desenho" && ja.forma === "imagem"); }); })) return null;
d(ba).forEach(function (ia) {
var ja = e(ia.folha.imagemInteira).replace(/^hidsvg:/, ""), ka = "";
if (p[ja]) ka = v(ja);
else { var la = (aa._imagensExternas || {})[ia.folha.imagemInteira]; if (la) ka = m(la); else fa++; }
if (ka) ea.push(ga && ga.comBlocos ? ga.comBlocos(ka, ia.folha.blocos) : ka);
});
if (!ea.length || fa) return null;
var ha = da.pdf(ea, { titulo: e(ca).replace(/\.pdf$/, ""), imagensPorChave: q.imagens || {} });
return { bytes: ha, paginas: ea.length };
}
var $ = { aoAtivarVista: V, aoPintar: M, registrar: z, restaurar: A, publicar: B, limparPainel: H, pdfVetorial: _, svgAtual: v,
ajustes: function (aa) { return t(aa || r.obra || "geral"); },
mudar: E, refazerFoto: G,
_int: { FOLHAS: function () { return p; }, MODELO: function () { return q; }, ST: r, retangulo: J, assinaturaFoto: w, guardar: y } };
a.HidPranchasEditUI = $;
if (typeof module !== "undefined" && module.exports) module.exports = $;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
