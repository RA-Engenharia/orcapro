/*RA:ddaf44e04657b2fdcc0456cfcbb1de12:26580d51ab11ac44080a756fcd79c11f*/
(function (a) {
"use strict";
function b(Va) { return Va == null ? "" : String(Va); }
function c(Va, Wa) { var Xa = parseFloat(Va); return isFinite(Xa) ? Xa : Wa; }
function d(Va) { return Array.isArray(Va) ? Va : []; }
function e(Va) { return Math.round(Va * 1000) / 1000; }
function f(Va) { return b(Va).replace(/[&<>"]/g, function (Wa) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[Wa]; }); }
function g(Va, Wa) { if (a[Va]) return a[Va]; if (typeof require === "function") { try { return require(Wa); } catch (Xa) {} } return null; }
function h() { return g("SvgPdf", "./svgpdf.js"); }
function i() { return g("Prancha", "./prancha.js"); }
function j(Va, Wa, Xa) { var Ya = h(); return Ya ? Ya.largura(Va, Wa, Xa) : b(Va).length * Wa * 0.55; }
function k(Va, Wa) { return (Math.round(Va * Math.pow(10, Wa)) / Math.pow(10, Wa)).toFixed(Wa).replace(".", ","); }
var l = ["arquitetura", "estrutural", "hidraulica", "eletrica", "mecanica", "coordenacao"];
var m = { arquitetura: "Arquitetura", estrutural: "Estrutura", hidraulica: "Hidrossanitário", eletrica: "Elétrica", mecanica: "Mecânica", coordenacao: "Coordenação" };
var n = "#00406A", o = "#5a6b7b", p = "#0b57a4";
function q(Va) { var Wa = i(); return Wa && Wa.numeroFolha ? Wa.numeroFolha(Va.pr, Va.folha) : b(Va.folha && (Va.folha.numero || Va.folha.n)); }
function r(Va) {
var Wa = "";
d(Va.folha && Va.folha.blocos).forEach(function (Ya) {
if (Wa || !Ya || Ya.tipo !== "viewport") return;
var Za = Va.rec && Va.rec.viewports && (Va.rec.viewports[Ya.vistaId + "@" + Ya.escala] || Va.rec.viewports[Ya.vistaId]);
var _a = Za && ((Za.def && Za.def.disciplina) || Za.disciplina); if (_a && l.indexOf(_a) >= 0) Wa = _a;
});
if (!Wa) { var Xa = /^g:([a-z]+):/.exec(b(Va.folha && Va.folha.auto)); if (Xa && l.indexOf(Xa[1]) >= 0) Wa = Xa[1]; }
return Wa || "arquitetura";
}
function s(Va, Wa) {
var Xa = /<(\/?)g\b[^>]*?(\/?)>/g, Ya = 1, Za; Xa.lastIndex = Wa;
while ((Za = Xa.exec(Va))) { if (Za[1]) Ya--; else if (!Za[2]) Ya++; if (Ya === 0) return Xa.lastIndex; }
return -1;
}
function t(Va, Wa) { var Xa = new RegExp("\\b" + Wa + "=\"([^\"]*)\"").exec(Va); return Xa ? Xa[1] : ""; }
function u(Va) {
var Wa = [], Xa = b(Va), Ya = /<g\b([^>]*)>/g, Za;
while ((Za = Ya.exec(Xa))) {
var _a = Za[1], $a = t(_a, "class"), ab = t(_a, "data-d2-corte"), bb = t(_a, "data-d2-vista");
if (!ab && !bb) continue;
if (!(/\bd2-marca\b/.test($a) || /\bd2-p6-elev\b/.test($a) || /\bd2-p6-chamada\b/.test($a))) continue;
var cb = s(Xa, Ya.lastIndex); if (cb < 0) continue;
var db = Xa.slice(Za.index, cb), eb = ab ? "d2c-" + ab : bb;
(db.match(/<circle\b[^>]*>/g) || []).forEach(function (fb) {
if (!/\bd2-marca-circ\b/.test(t(fb, "class"))) return;
var gb = c(t(fb, "cx"), NaN), hb = c(t(fb, "cy"), NaN), ib = c(t(fb, "r"), NaN); if (!isFinite(gb) || !isFinite(hb) || !(ib > 0)) return;
Wa.push({ vistaId: eb, x0: gb - ib, y0: hb - ib, x1: gb + ib, y1: hb + ib });
});
}
return Wa;
}
function v(Va, Wa, Xa, Ya, Za) { return { x: e(Va.ox + Wa * Va.k), y: e(Va.oy + Xa * Va.k), w: e((Ya - Wa) * Va.k), h: e((Za - Xa) * Va.k) }; }
function w(Va, Wa) {
var Xa = Math.max(Va.x, Wa.x), Ya = Math.max(Va.y, Wa.y), Za = Math.min(Va.x + Va.w, Wa.x + Wa.w), _a = Math.min(Va.y + Va.h, Wa.y + Wa.h);
return Za - Xa > 0.4 && _a - Ya > 0.4 ? { x: e(Xa), y: e(Ya), w: e(Za - Xa), h: e(_a - Ya) } : null;
}
function x(Va) {
var Wa = 1e18, Xa = 1e18, Ya = -1e18, Za = -1e18;
d(Va).forEach(function (_a) { if (_a && isFinite(_a[0]) && isFinite(_a[1])) { if (_a[0] < Wa) Wa = _a[0]; if (_a[0] > Ya) Ya = _a[0]; if (_a[1] < Xa) Xa = _a[1]; if (_a[1] > Za) Za = _a[1]; } });
return Ya >= Wa ? { x0: Wa, y0: Xa, x1: Ya, y1: Za } : null;
}
function y(Va) { var Wa = 0, Xa = d(Va); for (var Ya = 0; Ya < Xa.length; Ya++) { var Za = Xa[Ya], _a = Xa[(Ya + 1) % Xa.length]; Wa += Za[0] * _a[1] - _a[0] * Za[1]; } return Math.abs(Wa) / 2; }
function z(Va, Wa) { var Xa = 0, Ya = d(Va); for (var Za = 0; Za + 1 < Ya.length; Za++) Xa += Math.hypot(Ya[Za + 1][0] - Ya[Za][0], Ya[Za + 1][1] - Ya[Za][1]); if (Wa && Ya.length > 2) Xa += Math.hypot(Ya[0][0] - Ya[Ya.length - 1][0], Ya[0][1] - Ya[Ya.length - 1][1]); return Xa; }
function A(Va, Wa, Xa) {
var Ya = d(Xa), Za = false;
for (var _a = 0, $a = Ya.length - 1; _a < Ya.length; $a = _a++) { if (((Ya[_a][1] > Wa) !== (Ya[$a][1] > Wa)) && (Va < (Ya[$a][0] - Ya[_a][0]) * (Wa - Ya[_a][1]) / (Ya[$a][1] - Ya[_a][1]) + Ya[_a][0])) Za = !Za; }
return Za;
}
function B(Va) { try { return Va(); } catch (Wa) { return null; } }
var C = [
{ re: /^IFCDOOR/, tipo: "porta", nome: "Porta", ord: 1 }, { re: /^IFCWINDOW/, tipo: "janela", nome: "Janela", ord: 2 },
{ re: /^IFCSANITARYTERMINAL/, tipo: "louca", nome: "Louça sanitária", ord: 3 }, { re: /^IFCVALVE/, tipo: "registro", nome: "Registro / válvula", ord: 4 },
{ re: /^IFCBEAM/, tipo: "viga", nome: "Viga", ord: 5 }, { re: /^IFCCOLUMN/, tipo: "pilar", nome: "Pilar", ord: 6 }, { re: /^IFCSLAB/, tipo: "laje", nome: "Laje", ord: 7 },
{ re: /^IFC(LIGHTFIXTURE|ELECTRICAPPLIANCE|OUTLET|ELECTRICDISTRIBUTION|SWITCHINGDEVICE|ELECTRICFLOW)/, tipo: "eletrica", nome: "Elétrica", ord: 8 },
{ re: /^IFC(PIPE|FLOW|DUCT|CABLE)/, tipo: "tubo", nome: "Tubulação", ord: 9 }, { re: /^IFCWALL/, tipo: "parede", nome: "Parede", ord: 10 }];
var D = {}; C.forEach(function (Va) { D[Va.tipo] = Va.nome; });
function E(Va, Wa) {
var Xa = b(Va).toUpperCase();
for (var Ya = 0; Ya < C.length; Ya++) if (C[Ya].re.test(Xa)) return C[Ya];
return Wa ? C[8] : null;
}
function F(Va) {
var Wa = [], Xa = {}, Ya = 0;
function Za(bb, cb, db, eb, fb) {
var gb = x(eb); if (!gb) return;
var hb = bb ? bb : "n" + (Ya++), ib = Xa[hb];
if (!ib) { ib = Xa[hb] = { uid: bb || "", ifc: b(cb), cls: db, bb: { x0: gb.x0, y0: gb.y0, x1: gb.x1, y1: gb.y1 }, area: 0, comp: 0, n: 0, polis: [] }; Wa.push(ib); }
else { ib.bb.x0 = Math.min(ib.bb.x0, gb.x0); ib.bb.y0 = Math.min(ib.bb.y0, gb.y0); ib.bb.x1 = Math.max(ib.bb.x1, gb.x1); ib.bb.y1 = Math.max(ib.bb.y1, gb.y1); }
if (fb) ib.area += y(eb); else ib.comp += z(eb, false);
if (ib.polis.length < 8) ib.polis.push({ pts: eb, fechado: !!fb });
ib.n++;
}
d(Va && Va.cortes).forEach(function (bb) {
if (!bb || !bb.pts) return;
var cb = E(bb.ifc, bb.inst || /\|inst:/.test(b(bb.k))); if (!cb) return;
Za(b(bb.u), bb.ifc, cb, bb.pts, !!bb.fechado);
});
var _a = d(Va && Va.linhas), $a = d(Va && Va.linhasIfc), ab = d(Va && Va.linhasUd);
_a.forEach(function (bb, cb) {
var db = E($a[cb], ab[cb] && ab[cb].inst); if (!db || !(db.tipo === "tubo" || db.tipo === "eletrica")) return;
if (!b(ab[cb] && ab[cb].u)) return;
Za(b(ab[cb] && ab[cb].u), $a[cb], db, [[bb[0], bb[1]], [bb[2], bb[3]]], false);
});
Wa.sort(function (bb, cb) { return bb.cls.ord - cb.cls.ord; });
return Wa;
}
function G(Va) { return k(Va, 2) + " m²"; }
function H(Va, Wa) { return Wa == null || Wa === "" ? null : [Va, Wa]; }
function I(Va) { return d(Va).filter(function (Wa) { return Wa && Wa[1] != null && Wa[1] !== ""; }); }
function J(Va) { return Va !== null && Va !== undefined && Va !== "" && isFinite(+Va); }
function K(Va, Wa, Xa) {
Wa = Wa || {};
var Ya = [H("Ambiente", b(Wa.nome || Va.linha1)), H("Número", b(Wa.numero)), H("Área", J(Wa.area) ? G(+Wa.area) : null),
H("Perímetro", J(Wa.perimetro) ? k(+Wa.perimetro, 2) + " m" : null), H("Pé-direito", J(Wa.peDireito) ? k(+Wa.peDireito, 2) + " m" : null),
H("Volume", J(Wa.volume) ? k(+Wa.volume, 2) + " m³" : null), H("Piso", b(Wa.acabPiso)), H("Rodapé", b(Wa.acabBase)), H("Parede", b(Wa.acabParede)), H("Forro", b(Wa.acabForro)),
H("Ocupação", b(Wa.ocupacao)), H("Departamento", b(Wa.departamento))];
if (!Wa.nome && !J(Wa.area) && Va.linha2) Ya.push(H("Identificação", b(Va.linha2)));
var Za = d(Xa); if (Za.length) Ya.push(["Louças e peças", Za.join(", ")]);
if (Wa.comentarios) Ya.push(["Observações", b(Wa.comentarios)]);
return I(Ya);
}
function L(Va) { var Wa = /(\d+[,.]\d+)\s*[x×X]\s*(\d+[,.]\d+)/.exec(b(Va)); return Wa ? Wa[1].replace(".", ",") + " × " + Wa[2].replace(".", ",") + " m" : ""; }
function M(Va, Wa) {
if (b(Wa.dimensoes)) return b(Wa.dimensoes);
var Xa = Wa.medidas || {}, Ya = Xa.largura || Xa.comprimento, Za = Xa.altura;
if (Ya && Za) return Ya + " × " + Za;
return L(Wa.nome) || L(Wa.familia) || "";
}
function N(Va) {
var Wa = [];
if (Va.abreFora === true) Wa.push("Abre para fora"); else if (Va.abreFora === false) Wa.push("Abre para dentro");
if (Va.maoDireita === true) Wa.push("mão direita"); else if (Va.maoDireita === false) Wa.push("mão esquerda");
return Wa.join(" · ");
}
function O(Va, Wa) {
Wa = Wa || {}; var Xa = Va.cls.tipo, Ya = Va.bb.x1 - Va.bb.x0, Za = Va.bb.y1 - Va.bb.y0, _a = Math.min(Ya, Za);
var $a = [H("Tipo", D[Xa]), H("Nome", b(Wa.nome)), H("Família / tipo", b(Wa.familia)), H("Fabricante", b(Wa.fabricante)), H("Código", b(Wa.codigo))];
var ab = M(Va, Wa); if (ab) $a.push(["Dimensões", ab]);
if (Xa === "parede" && _a >= 0.03) $a.push(["Espessura", k(_a * 100, 0) + " cm"]);
if (Xa === "porta" || Xa === "janela") $a.push(H("Peitoril", b(Wa.peitoril)));
if (Xa === "porta") $a.push(H("Abertura", N(Wa)));
$a.push(H("DN", b(Wa.dn)), H("Vazão", b(Wa.vazao)), H("Circuito", b(Wa.circuito)), H("Material", b(Wa.material)));
if (J(Wa.area) && +Wa.area >= 0.005) $a.push(["Área", G(+Wa.area)]); else if (Xa === "laje" && Va.area >= 0.005) $a.push(["Área em planta", G(Va.area)]);
if (J(Wa.volume) && +Wa.volume > 0) $a.push(["Volume", k(+Wa.volume, 3) + " m³"]);
$a.push(H("Marca", b(Wa.marca)), H("Etapa", b(Wa.etapa)), H("Fase", b(Wa.fase)));
d(Wa.extra).forEach(function (bb) { if (bb && bb[0] && bb[1] != null && bb[1] !== "") $a.push([b(bb[0]), b(bb[1])]); });
return I($a);
}
function P(Va) { return d(Va).map(function (Wa) { return Wa[0] + ": " + Wa[1]; }).join("\n"); }
var Q = 700;
function R(Va, Wa, Xa, Ya) {
var Za = Wa.vp && Wa.vp.dados; if (!Za) return;
var _a = F(Za), $a = c(Wa.vp.escala, 50) / 1000;
var ab = _a.filter(function (bb) { return bb.cls.tipo === "louca"; });
d(Za.ambientes && Za.ambientes.itens).forEach(function (bb) {
if (!bb || d(bb.pts).length < 3) return;
var cb = typeof Xa.ambiente === "function" ? B(function () { return Xa.ambiente(b(bb.id), bb); }) : null;
var db = ab.filter(function (mb) { return A((mb.bb.x0 + mb.bb.x1) / 2, (mb.bb.y0 + mb.bb.y1) / 2, bb.pts); }).map(function (mb) {
var nb = typeof Xa.peca === "function" ? B(function () { return Xa.peca(mb.uid, mb.ifc, mb); }) : null; return b(nb && (nb.nome || nb.familia)) || D.louca;
});
var eb = {}; db.forEach(function (mb) { eb[mb] = (eb[mb] || 0) + 1; });
var fb = Object.keys(eb).map(function (mb) { return eb[mb] > 1 ? eb[mb] + " x " + mb : mb; });
var gb = K(bb, cb, fb); if (!gb.length) return;
var hb = x(bb.pts), ib;
if (isFinite(bb.x) && isFinite(bb.y)) {
var jb = 3 * $a, kb = 2.5 * $a, lb = Math.max(b(bb.linha1).length * jb * 0.6, b(bb.linha2).length * kb * 0.58, 8 * $a);
ib = v(Wa, bb.x - lb / 2 - $a, bb.y - jb - 1.2 * $a, bb.x + lb / 2 + $a, bb.y + kb + 2.2 * $a);
} else ib = v(Wa, hb.x0, hb.y0, hb.x1, hb.y1);
ib = w(ib, Wa.b); if (!ib) return;
Ya.push({ pg: Va, x: ib.x, y: ib.y, w: ib.w, h: ib.h, tipo: "nota", titulo: b((cb && cb.nome) || bb.linha1 || "Ambiente"), texto: P(gb), amb: b(bb.id), z: 1 });
});
}
function S(Va) {
Va = Va || a;
function Wa($a) {
var ab = Va.BimAmbienteUI, bb = ab && ab.estado ? B(function () { return ab.estado(); }) : null, cb = null;
d(bb && bb.ambientes).forEach(function (gb) { if (!cb && gb && String(gb.id) === String($a)) cb = gb; });
if (!cb) return null;
var db = cb.calc || {}, eb = db.estado === "delimitado", fb = ab && ab.numero ? B(function () { return ab.numero(cb); }) : cb.numero;
return { nome: b(cb.nome).trim(), numero: b(fb), area: eb ? db.area : null, perimetro: eb ? db.perimetro : null, peDireito: J(db.altura) ? db.altura : null, volume: eb ? db.volume : null,
acabPiso: cb.acabPiso, acabBase: cb.acabBase, acabParede: cb.acabParede, acabForro: cb.acabForro, ocupacao: cb.ocupacao, departamento: cb.departamento, comentarios: cb.comentarios };
}
function Xa($a, ab) {
$a = b($a); if (!$a) return null;
var bb = { extra: [] }, cb = false, db = $a.replace(/^edit:/, "");
var eb = Va.BimPropsUI, fb = eb && eb.contextoTela ? B(function () { return eb.contextoTela(); }) : null;
var gb = fb && eb.modelo ? B(function () { return eb.modelo(fb, [db], null); }) : null;
if (gb && d(gb.pecas).length) {
cb = true;
if (gb.tipo) { bb.familia = b(gb.tipo.familia); bb.nome = b(gb.tipo.nome); }
d(gb.secoes).forEach(function (ib) {
d(ib.linhas).forEach(function (jb) {
var kb = b(jb.texto).trim(), lb = b(jb.nome).trim(); if (!kb || jb.varios || /^<[^>]*>$/.test(kb)) return;
var mb = kb + (jb.un && kb.slice(-String(jb.un).length) !== jb.un ? " " + jb.un : "");
if (/^https?:\/\//i.test(kb)) { if (!bb.uri) bb.uri = kb; return; }
if (/^fabricante/i.test(lb)) bb.fabricante = mb;
else if (/^(dn|di[aâ]metro nominal)\b/i.test(lb)) bb.dn = mb;
else if (/vaz[aã]o/i.test(lb)) bb.vazao = mb;
else if (/^circuito/i.test(lb)) bb.circuito = mb;
else if (/^c[oó]digo\b/i.test(lb)) bb.codigo = mb;
else if (/^(largura|altura|comprimento|espessura|profundidade|di[aâ]metro)$/i.test(lb)) { bb.medidas = bb.medidas || {}; bb.medidas[lb.toLowerCase().replace("â", "a")] = mb; }
else if (/peitoril/i.test(lb)) bb.peitoril = mb;
else if (/^abre para fora$/i.test(lb)) bb.abreFora = /^s/i.test(kb);
else if (/^m[aã]o direita$/i.test(lb)) bb.maoDireita = /^s/i.test(kb);
else if (/^[áa]rea$/i.test(lb)) bb.area = parseFloat(kb.replace(/\./g, "").replace(",", "."));
else if (/^volume$/i.test(lb)) bb.volume = parseFloat(kb.replace(/\./g, "").replace(",", "."));
else if (/^material$/i.test(lb)) bb.material = mb;
else if (/^marca$/i.test(lb)) bb.marca = mb;
else if (/^fase criada$/i.test(lb)) bb.fase = mb;
});
});
}
var hb = null; d(Va.BIM && Va.BIM.elementos).forEach(function (ib) { if (!hb && ib && b(ib.uid) === $a) hb = ib; });
if (hb) {
cb = true;
if (!bb.nome && hb.nome && hb.nome !== "—") bb.nome = b(hb.nome);
if (!bb.familia && hb.familia) bb.familia = b(hb.familia);
if (hb.etapa) bb.etapa = b(hb.etapa);
if (hb.tag) bb.extra.push(["Marca", b(hb.tag)]);
if (hb.codOrc) bb.extra.push(["Código de orçamento", b(hb.codOrc)]);
}
return cb ? bb : null;
}
function Ya($a, ab) {
var bb = Va.RvNuvem;
if (!$a || !$a._rvPodePlaca || !$a._rvPlacaPost || !bb || !bb.resumoPlaca) return Promise.resolve(null);
if (!B(function () { return $a._rvPodePlaca(); })) return Promise.resolve(null);
var cb = new Promise(function (eb) { setTimeout(function () { eb(null); }, ab || 6000); });
var db = Promise.resolve(B(function () { return $a._rvPlacaPost("/rv/placas"); })).then(function (eb) {
var fb = d(eb && eb.placas).filter(function (gb) { return String(gb.obraId || "") === String($a._bimSel || ""); })[0];
if (!fb || !/^https?:\/\/[^\s]+$/i.test(b(fb.url))) return null;
if (bb.resumoPlaca(fb).estado !== "no ar") return null;
return { url: fb.url, urlPv: fb.url + (fb.url.indexOf("?") >= 0 ? "&" : "?") + "pv=1" };
})["catch"](function () { return null; });
return Promise.race([db, cb]);
}
function Za($a) {
var ab = Va.BimTabelaUI, bb = Va.BimTabela, cb = Va.ExcelOrc || Va.Excel, db = [], eb = Promise.resolve(), fb = [];
try { if (ab && ab.ativo && ab.ativo() && ab.tabelas) fb = ab.tabelas().slice(0, 6); } catch (gb) { fb = []; }
if (fb.length && bb && bb.construirXlsx && cb && cb.ensureExcelJS) {
eb = eb.then(function () { return new Promise(function (gb) { try { cb.ensureExcelJS(function () { gb(true); }); } catch (hb) { gb(false); } }); }).then(function (gb) {
if (!gb || !Va.ExcelJS) return null;
var hb = Promise.resolve();
fb.forEach(function (ib) {
hb = hb.then(function () {
var jb = ab.gerar(ib.id); if (!jb || !jb.tabela) return null;
return bb.construirXlsx(Va.ExcelJS, jb, {}).xlsx.writeBuffer().then(function (kb) {
db.push({ nome: bb.nomeArquivo(ib.nome) + ".xlsx", bytes: new Uint8Array(kb), mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", desc: "Quantitativo do modelo: " + ib.nome });
});
})["catch"](function () {});
});
return hb;
});
}
d($a).forEach(function (gb) { eb = eb.then(function () { return gb(); }).then(function (hb) { d(hb).forEach(function (ib) { db.push(ib); }); })["catch"](function () {}); });
return eb.then(function () { return db; });
}
function _a($a) {
var ab = null; d(Va.BIM && Va.BIM.elementos).forEach(function (bb) { if (!ab && bb && b(bb.uid) === b($a)) ab = bb; });
return ab ? b(ab.etapa || ab.fase) : "";
}
return { ambiente: Wa, peca: Xa, etapaDe: _a, portal: Ya, anexos: Za };
}
function T(Va) { return /^https?:\/\/[^\s]+$/i.test(b(Va)); }
function U(Va, Wa, Xa, Ya, Za) {
var _a = Va.n, $a = _a + 2 * Za, ab = Ya / $a, bb = "";
for (var cb = 0; cb < _a; cb++) {
var db = 0;
while (db < _a) {
if (!Va.escuro(cb, db)) { db++; continue; }
var eb = db; while (db < _a && Va.escuro(cb, db)) db++;
bb += "<rect x=\"" + e(Wa + (eb + Za) * ab) + "\" y=\"" + e(Xa + (cb + Za) * ab) + "\" width=\"" + e((db - eb) * ab + 0.02) + "\" height=\"" + e(ab + 0.02) + "\" fill=\"#000\"/>";
}
}
return bb;
}
function V(Va, Wa) { return Va.x < Wa.x + Wa.w && Va.x + Va.w > Wa.x && Va.y < Wa.y + Wa.h && Va.y + Va.h > Wa.y; }
function W(Va, Wa) {
var Xa = [];
d(Va.folha && Va.folha.blocos).forEach(function (Ya) {
if (!Ya) return;
Xa.push({ x: Ya.x - 2, y: Ya.y - 2, w: Ya.w + 4, h: Ya.h + (Ya.tipo === "viewport" ? 15 : 6) });
});
if (Wa && Wa.carimbo) Xa.push({ x: Wa.carimbo.x - 2, y: Wa.carimbo.y - 2, w: Wa.carimbo.w + 4, h: Wa.carimbo.h + 4 });
if (Wa && Wa.coluna && !Wa.semColuna) Xa.push({ x: Wa.coluna.x - 1, y: Wa.coluna.y, w: Wa.coluna.w + 2, h: Wa.coluna.h });
return Xa;
}
function X(Va, Wa, Xa) {
var Ya = Xa && Xa.portal;
if (!Ya || !T(Ya.url)) return { svg: "", anot: [], aviso: "Sem placa da obra publicada: QR e link da Prancha Viva omitidos (publique a placa da obra e gere o PDF de novo)." };
var Za = typeof Xa.qr === "function" ? B(function () { return Xa.qr(b(Ya.urlQr || Ya.url)); }) : null;
if (!Za || !(Za.n > 0)) return { svg: "", anot: [], aviso: "QR indisponível neste aparelho: omitido." };
var _a = Wa.papel.w, $a = _a >= 594 ? 22 : _a >= 420 ? 18 : 14, ab = $a >= 18 ? 2.1 : 1.7, bb = "Abrir em 3D (Prancha Viva)", cb = j(bb, ab, false) + 1.5, db = Math.max($a, cb), eb = $a + ab * 3.2;
var fb = Wa.area, gb = [[fb.x + 2, fb.y + fb.h - eb - 2], [fb.x + fb.w - db - 2, fb.y + fb.h - eb - 2], [fb.x + fb.w - db - 2, fb.y + 2], [fb.x + 2, fb.y + 2]], hb = W(Va, Wa), ib = null;
gb.forEach(function (nb) { if (ib) return; var ob = { x: nb[0], y: nb[1], w: db, h: eb }; if (!hb.some(function (pb) { return V(ob, pb); })) ib = ob; });
if (!ib) return { svg: "", anot: [], aviso: "Folha " + q(Va) + ": sem espaço livre para o QR (omitido)." };
var jb = ib.x, kb = ib.y, lb = "<rect x=\"" + e(jb - 0.8) + "\" y=\"" + e(kb - 0.8) + "\" width=\"" + e(db + 1.6) + "\" height=\"" + e(eb + 1.6) + "\" fill=\"#fff\" stroke=\"#9aa7b4\" stroke-width=\"0.15\"/>";
lb += U(Za, jb + (db - $a) / 2, kb, $a, 1);
lb += Ka(jb + db / 2, kb + $a + ab * 1.15, "PORTAL DA OBRA E 3D", ab, { anc: "middle", neg: 1, cor: "#111" });
lb += Ka(jb + db / 2, kb + $a + ab * 2.6, bb, ab, { anc: "middle", cor: p });
lb += "<line x1=\"" + e(jb + db / 2 - cb / 2 + 0.7) + "\" y1=\"" + e(kb + $a + ab * 2.8) + "\" x2=\"" + e(jb + db / 2 + cb / 2 - 0.7) + "\" y2=\"" + e(kb + $a + ab * 2.8) + "\" stroke=\"" + p + "\" stroke-width=\"0.12\"/>";
var mb = [{ x: e(jb + (db - $a) / 2), y: e(kb), w: $a, h: $a, tipo: "uri", uri: b(Ya.urlQr || Ya.url), titulo: "Portal da obra (QR)" }];
mb.push({ x: e(jb), y: e(kb + $a + ab * 1.5), w: db, h: ab * 1.9, tipo: "uri", uri: b(Ya.urlPv || Ya.url), titulo: "Abrir em 3D (Prancha Viva)" });
return { svg: lb, anot: mb, aviso: "" };
}
function Y(Va) {
if (typeof Va === "string") return Va;
var Wa = "", Xa = 0x8000, Ya = Va; if (!Ya || typeof Ya.length !== "number") return "";
for (var Za = 0; Za < Ya.length; Za += Xa) Wa += String.fromCharCode.apply(null, Array.prototype.slice.call(Ya, Za, Za + Xa));
return Wa;
}
function Z(Va, Wa) {
var Xa = [], Ya = {};
d(Va).forEach(function (Za) {
if (!Za || !b(Za.nome)) return;
var _a = Y(Za.dados != null ? Za.dados : Za.bytes); if (!_a.length) { Wa.push("Anexo vazio ignorado: " + b(Za.nome)); return; }
var $a = b(Za.nome).replace(/[\\\/:*?"<>|]/g, "_"), ab = $a, bb = 2; while (Ya[$a]) $a = ab.replace(/(\.[^.]*)?$/, "-" + (bb++) + "$1");
Ya[$a] = 1; Xa.push({ nome: $a, dados: _a, mime: b(Za.mime) || "application/octet-stream", desc: b(Za.desc) || $a });
});
return Xa;
}
function _(Va) { return Va >= 1048576 ? k(Va / 1048576, 1) + " MB" : Math.max(1, Math.round(Va / 1024)) + " KB"; }
var $ = 238;
function aa(Va, Wa, Xa, Ya, Za) {
var _a = "", $a = [], ab = 30;
_a += "<rect x=\"" + ($ - 3) + "\" y=\"" + (ab - 4) + "\" width=\"" + (Ia.w - $ - 7) + "\" height=\"" + (Ia.h - 12 - (ab - 4) - 6) + "\" fill=\"#f6f8fa\" stroke=\"#c9d2db\" stroke-width=\"0.2\"/>";
_a += Ka($, ab, "PORTAL DA OBRA E 3D", 2.6, { neg: 1, cor: n }); ab += 3;
var bb = Va && Va.portal;
if (bb && T(bb.url) && Xa && Xa.n > 0) {
_a += U(Xa, $, ab, 30, 1);
$a.push({ x: $, y: ab, w: 30, h: 30, tipo: "uri", uri: b(bb.urlQr || bb.url), titulo: "Portal da obra (QR)" });
ab += 33; _a += Ka($, ab, "Abrir em 3D (Prancha Viva)", 2.3, { cor: p }); $a.push({ x: $, y: ab - 3, w: j("Abrir em 3D (Prancha Viva)", 2.3, false), h: 4, tipo: "uri", uri: b(bb.urlPv || bb.url), titulo: "Abrir em 3D (Prancha Viva)" });
ab += 8;
} else { _a += Ka($, ab + 3, "Sem placa da obra publicada:", 2.2, { cor: o }) + Ka($, ab + 6.4, "QR e link 3D omitidos.", 2.2, { cor: o }); ab += 14; }
if (Za >= 0) { _a += Ka($, ab, "Modelo 3D (imagem): pág. " + (Za + 1), 2.3, { cor: p }); $a.push({ x: $, y: ab - 3, w: 40, h: 4, tipo: "ir", titulo: "Ir para a página do modelo 3D", dest: { pg: Za } }); ab += 7; }
if (d(Ya).length) {
_a += Ka($, ab, "MODOS DE VISUALIZAÇÃO", 2.6, { neg: 1, cor: n }); ab += 3;
Ya.forEach(function (cb) {
_a += "<rect x=\"" + $ + "\" y=\"" + e(ab) + "\" width=\"" + (Ia.w - $ - 13) + "\" height=\"6\" fill=\"#fff\" stroke=\"" + p + "\" stroke-width=\"0.25\"/>" + Ka($ + (Ia.w - $ - 13) / 2, ab + 4.1, cb.nome, 2.5, { anc: "middle", cor: p });
$a.push({ x: $, y: ab, w: Ia.w - $ - 13, h: 6, tipo: "modo", titulo: cb.nome + " (liga e desliga camadas)", acoes: [{ liga: cb.liga, desliga: cb.desliga }] });
ab += 7.5;
});
_a += Ka($, ab + 1, "Camadas: painel do leitor (Acrobat).", 1.9, { cor: o }); ab += 7;
}
_a += Ka($, ab, "ANEXOS DO PDF", 2.6, { neg: 1, cor: n }); ab += 5;
if (!Wa.length) _a += Ka($, ab, "Nenhum anexo.", 2.2, { cor: o });
Wa.forEach(function (cb) {
if (ab > Ia.h - 24) return;
_a += Ka($ + 4.5, ab, La(cb.nome, 2.2, 38), 2.2, { cor: "#111" }) + Ka($ + 4.5, ab + 2.7, _(cb.dados.length), 1.8, { cor: o });
$a.push({ x: $, y: ab - 3, w: 4, h: 4, tipo: "anexo", nome: cb.nome, titulo: cb.desc });
ab += 7;
});
return { svg: _a, anot: $a, fimY: ab };
}
var ba = ["#d9480f", "#1c7ed6", "#2f9e44", "#ae3ec9", "#f08c00", "#0b7285", "#c2255c", "#5f3dc4", "#e67700", "#087f5b", "#495057", "#a61e4d"];
var ca = 12, da = 300;
function ea(Va) {
var Wa = b(Va).toLowerCase(); if (typeof Wa.normalize === "function") Wa = Wa.normalize("NFD").replace(/[̀-ͯ]/g, "");
Wa = Wa.replace(/[^a-z]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24); return Wa || "etapa";
}
function fa(Va, Wa) { var Xa = ""; d(Va).forEach(function (Ya, Za) { Xa += (Za ? "L" : "M") + e(Ya[0]) + " " + e(Ya[1]); }); return Xa + (Wa ? "Z" : ""); }
function ga(Va) {
var Wa = 0x811c9dc5, Xa = d(Va).map(function (Za) { return Math.round(Za[0] * 1000) + "," + Math.round(Za[1] * 1000); }).join(";");
for (var Ya = 0; Ya < Xa.length; Ya++) { Wa ^= Xa.charCodeAt(Ya); Wa = (Wa + ((Wa << 1) + (Wa << 4) + (Wa << 7) + (Wa << 8) + (Wa << 24))) >>> 0; }
return Wa.toString(16);
}
function ha(Va, Wa) {
var Xa = {}, Ya = 0;
d(Va && Va.dados && Va.dados.cortes).forEach(function (_a) {
var $a = b(_a && _a.u); if (!$a || !_a.pts) return;
var ab = x(_a.pts); if (!ab) return;
var bb = Xa[$a]; if (!bb) { bb = Xa[$a] = { h: "", bb: [ab.x0, ab.y0, ab.x1, ab.y1] }; Ya++; }
bb.h += ga(_a.pts) + "."; bb.bb = [Math.min(bb.bb[0], ab.x0), Math.min(bb.bb[1], ab.y0), Math.max(bb.bb[2], ab.x1), Math.max(bb.bb[3], ab.y1)];
});
var Za = b(Wa);
return { v: 1, svg: Za.length <= 3000000 ? Za : "", mapa: Xa, n: Ya };
}
function ia(Va, Wa) {
var Xa = ha(Wa, "").mapa, Ya = [];
Object.keys(Xa).forEach(function (Za) { var _a = Va.mapa[Za]; if (!_a || _a.h !== Xa[Za].h) Ya.push(Xa[Za].bb); });
Object.keys(Va.mapa).forEach(function (Za) { if (!Xa[Za]) Ya.push(Va.mapa[Za].bb); });
return Ya;
}
function ja(Va, Wa) {
var Xa = Va.map(function (bb) { return [bb[0] - Wa, bb[1] - Wa, bb[2] + Wa, bb[3] + Wa]; }), Ya = true;
while (Ya && Xa.length > 1) {
Ya = false;
for (var Za = 0; Za < Xa.length && !Ya; Za++) for (var _a = Za + 1; _a < Xa.length && !Ya; _a++) {
var $a = Xa[Za], ab = Xa[_a];
if ($a[0] <= ab[2] && $a[2] >= ab[0] && $a[1] <= ab[3] && $a[3] >= ab[1]) { Xa[Za] = [Math.min($a[0], ab[0]), Math.min($a[1], ab[1]), Math.max($a[2], ab[2]), Math.max($a[3], ab[3])]; Xa.splice(_a, 1); Ya = true; }
}
}
return Xa;
}
function ka(Va, Wa) {
var Xa = [[Va[0], Va[1]], [Va[2], Va[1]], [Va[2], Va[3]], [Va[0], Va[3]]], Ya = "M" + e(Xa[0][0]) + " " + e(Xa[0][1]);
for (var Za = 0; Za < 4; Za++) {
var _a = Xa[Za], $a = Xa[(Za + 1) % 4], ab = $a[0] - _a[0], bb = $a[1] - _a[1], cb = Math.hypot(ab, bb), db = Math.max(2, Math.round(cb / Wa)), eb = ab / cb, fb = bb / cb, gb = fb, hb = -eb;
for (var ib = 0; ib < db; ib++) {
var jb = ib / db, kb = (ib + 1) / db, lb = [_a[0] + ab * kb, _a[1] + bb * kb], mb = [_a[0] + ab * (jb + kb) / 2 + gb * cb / db * 0.55, _a[1] + bb * (jb + kb) / 2 + hb * cb / db * 0.55];
Ya += "Q" + e(mb[0]) + " " + e(mb[1]) + " " + e(lb[0]) + " " + e(lb[1]);
}
}
return Ya + "Z";
}
function la(Va, Wa, Xa) {
var Ya = b(Va).replace(/^[\s\S]*?<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, "");
Ya = Ya.replace(/<style>[\s\S]*?<\/style>/g, "").replace(/<defs>[\s\S]*?<\/defs>/g, "").replace(/<pattern\b[\s\S]*?<\/pattern>/g, "").replace(/<clipPath\b[\s\S]*?<\/clipPath>/g, "")
.replace(/<text\b[\s\S]*?<\/text>/g, "").replace(/<image\b[^>]*?\/?>/g, "");
Ya = Ya.replace(/\bstyle="([^"]*)"/g, function (Za, _a) {
var $a = _a.split(";").filter(function (ab) { var bb = ab.indexOf(":"); if (bb < 1) return false; var cb = ab.slice(0, bb).trim().toLowerCase(), db = ab.slice(bb + 1).trim().toLowerCase(); if (/^(opacity|fill-opacity|stroke-opacity)$/.test(cb)) return false; if (cb === "fill") return false; if (cb === "stroke") return db === "none" || db === "transparent"; return true; }).join(";");
return $a ? "style=\"" + $a + "\"" : "";
});
Ya = Ya.replace(/\bfill="[^"]*"/g, "fill=\"none\"").replace(/\bstroke="([^"]*)"/g, function (Za, _a) { return /^(none|transparent)$/i.test(_a) ? Za : "stroke=\"" + Wa + "\""; });
return "<g fill=\"none\" stroke=\"" + Wa + "\" stroke-width=\"" + e(Xa || 0.02) + "\">" + Ya + "</g>";
}
function ma(Va, Wa) { var Xa = Va && typeof Va.atualDe === "function" ? B(function () { return Va.atualDe(Wa); }) : (Va && Va.atual) || null; return Xa || null; }
function na(Va) {
var Wa = Va.vp, Xa = Va.I || {}, Ya = Va.cam, Za = Va.cfg, _a = Wa && Wa.dados, $a = "", ab = c(Wa && Wa.escala, 50) / 1000 > 0 ? 1000 / c(Wa.escala, 50) : 20;
if (!_a || !Ya || !Ya.dyn) return "";
function bb(pb, qb, rb) { if (!Ya.dyn.nomes[pb]) { Ya.dyn.ordem.push(pb); Ya.dyn.nomes[pb] = qb; if (rb) Ya.dyn.off[pb] = true; } Ya.usados[pb] = 1; }
function cb(pb) { return !(Za && Za.incluir && Za.incluir[pb] === false); }
if (typeof Xa.etapaDe === "function") {
var db = {}, eb = [];
d(_a.cortes).forEach(function (pb) {
var qb = b(pb && pb.u); if (!qb || !pb.pts || pb.pts.length < 2) return;
var rb = b(B(function () { return Xa.etapaDe(qb); })).trim(); if (!rb) return;
if (!db[rb]) { if (eb.length >= ca) return; db[rb] = []; eb.push(rb); }
db[rb].push(pb);
});
eb.forEach(function (pb, qb) {
var rb = "etapa-" + ea(pb); if (!cb(rb)) return;
var sb = ba[qb % ba.length], tb = e(0.35 / ab), ub = "";
db[pb].forEach(function (vb) { ub += "<path d=\"" + fa(vb.pts, !!vb.fechado) + "\" fill=\"" + (vb.fechado ? sb : "none") + "\" fill-opacity=\"0.4\" stroke=\"" + sb + "\" stroke-width=\"" + tb + "\"/>"; });
bb(rb, "Etapa: " + pb, true); $a += "<g data-ocg=\"" + rb + "\">" + ub + "</g>";
});
}
var fb = Xa.revisao;
if (fb && typeof fb.anterior === "function") {
var gb = b(Va.pr && Va.pr.id) + "|" + b(Va.folha && Va.folha.id) + "|" + b(Va.b && Va.b.vistaId) + "#" + b(Va.ix), hb = B(function () { return fb.anterior(gb, Va.folha); });
if (hb && hb.mapa) {
var ib = b(hb.rotulo || (fb.anteriorNumero) || "anterior"), jb = b((ma(fb, Va.folha) || {}).numero);
if (hb.svg && cb("revant")) { bb("revant", "Revisão anterior (" + ib + ")", true); $a += "<g data-ocg=\"revant\">" + la(hb.svg, "#7a8ba0", 0.3 / ab) + "</g>"; }
var kb = ia(hb, Wa);
if (kb.length && cb("nuvem")) {
var lb = ja(kb, 0.3);
if (lb.length <= da) {
var mb = 6 / ab, nb = e(0.5 / ab), ob = "";
lb.forEach(function (pb) {
ob += "<path d=\"" + ka(pb, mb) + "\" fill=\"none\" stroke=\"#d00000\" stroke-width=\"" + nb + "\"/>";
if (jb) ob += "<text x=\"" + e(pb[2] + 0.4) + "\" y=\"" + e(pb[1] - 0.4) + "\" font-size=\"" + e(2.4 / ab) + "\" font-weight=\"bold\" fill=\"#d00000\">" + f(jb) + "</text>";
if (Va.saida) (Va.saida.nuvens = Va.saida.nuvens || []).push({ x0: pb[0], y0: pb[1], x1: pb[2], y1: pb[3] });
});
bb("nuvem", "Nuvem de revisão" + (jb ? " (" + jb + ")" : ""), false); $a += "<g data-ocg=\"nuvem\">" + ob + "</g>";
}
}
}
}
return $a;
}
function oa(Va, Wa, Xa) {
var Ya = {
atualDe: function (Za) { var _a = Va && Va.revisaoAtual ? Va.revisaoAtual(Za, Wa) : null; return _a ? { id: _a.id, numero: _a.numero, descricao: _a.descricao, emitida: !!_a.emitida } : null; },
anterior: function (Za, _a) { var $a = (Xa || {})[Za], ab = Ya.atualDe(_a); return $a && ab && $a.revId && $a.revId !== ab.id ? $a : null; }
};
return Ya;
}
function pa(Va, Wa, Xa, Ya, Za) {
var _a = [];
d(Va).forEach(function ($a) {
var ab = d(Wa).filter(function (db) { return db.folha.id === $a.folhaId; })[0], bb = ab && Ya && Ya.revisaoAtual ? Ya.revisaoAtual(ab.folha, Xa) : null;
if (!bb || !bb.emitida || $a.snap.revId !== bb.id) return;
var cb = (Za || {})[$a.chave]; if (cb && cb.revId === bb.id) return;
_a.push($a);
});
return _a;
}
var qa = 120, ra = [5, 10, 20, 25, 50, 75, 100, 200, 250, 500];
var sa = { viga: 1, pilar: 1, laje: 1 };
function ta(Va) { return /^[A-Za-z0-9_.:-]{1,64}$/.test(b(Va)); }
function ua(Va, Wa, Xa) {
Wa = Wa || {};
var Ya = Va.bb.x1 - Va.bb.x0, Za = Va.bb.y1 - Va.bb.y0, _a = Math.max(Ya, Za), $a = Math.min(Ya, Za), ab = Va.cls.tipo, bb = b(Wa.familia || Wa.nome);
if (sa[ab] && Va.uid && Xa) return ab + "|" + Va.uid;
if (Wa.chave) return ab + "|" + Wa.chave;
if (ab === "parede") return ab + "|" + bb + "|esp " + k($a * 100, 0);
if (ab === "porta" || ab === "janela") return ab + "|" + (bb || "larg " + k(_a * 100, 0)) + "|" + b(Wa.dimensoes);
if (ab === "tubo") return ab + "|" + bb + "|" + b(Wa.dn) + "|" + Va.ifc;
if (ab === "viga" || ab === "pilar" || ab === "laje") return ab + "|" + bb + "|sec " + k($a * 100, 0);
return ab + "|" + (bb || Va.ifc) + "|" + b(Wa.dn) + b(Wa.dimensoes);
}
function va(Va, Wa) {
Wa = Wa || {}; var Xa = D[Va.cls.tipo], Ya = b(Wa.nome || Wa.familia), Za = Va.bb.x1 - Va.bb.x0, _a = Va.bb.y1 - Va.bb.y0, $a = Math.min(Za, _a), ab = Math.max(Za, _a);
if (Ya) return Xa + ": " + Ya;
if (Va.cls.tipo === "parede") return Xa + " de " + k($a * 100, 0) + " cm";
if ((Va.cls.tipo === "porta" || Va.cls.tipo === "janela") && ab > 0) return Xa + " de " + k(ab * 100, 0) + " cm de vão";
if (Va.cls.tipo === "tubo" && Wa.dn) return Xa + " DN " + b(Wa.dn);
return Xa;
}
function wa(Va, Wa, Xa, Ya) {
var Za = {}, _a = [], $a = {};
function ab(bb, cb) { if (!Za[bb]) { Za[bb] = cb(); Za[bb].chave = bb; _a.push(Za[bb]); } return Za[bb]; }
Va.forEach(function (bb, cb) {
d((Wa[cb] || {}).vps).forEach(function (db) {
var eb = db.vp && db.vp.dados; if (!eb) return;
var fb = F(eb), gb = fb.filter(function (ib) { return ib.cls.tipo === "louca"; });
d(eb.ambientes && eb.ambientes.itens).forEach(function (ib) {
if (!ib || d(ib.pts).length < 3 || !ta(ib.id)) return;
var jb = typeof Xa.ambiente === "function" ? B(function () { return Xa.ambiente(b(ib.id), ib); }) : null, kb = x(ib.pts);
var lb = ab("ambiente|" + ib.id, function () {
var nb = gb.filter(function (qb) { return A((qb.bb.x0 + qb.bb.x1) / 2, (qb.bb.y0 + qb.bb.y1) / 2, ib.pts); }), ob = {};
nb.forEach(function (qb) { var rb = typeof Xa.peca === "function" ? B(function () { return Xa.peca(qb.uid, qb.ifc, qb); }) : null, sb = b(rb && (rb.nome || rb.familia)) || D.louca; ob[sb] = (ob[sb] || 0) + 1; });
var pb = Object.keys(ob).map(function (qb) { return ob[qb] > 1 ? ob[qb] + " x " + qb : qb; });
return { tipo: "ambiente", cls: { tipo: "ambiente", ord: 0 }, nome: "Ambiente: " + b((jb && jb.nome) || ib.linha1 || ib.id), ficha: K(ib, jb, pb), amb: ib, d: jb, v: db, pg: Ya + cb, bb: kb, inst: [], n: 0, area: J(jb && jb.area) ? +jb.area : 0, comp: J(jb && jb.perimetro) ? +jb.perimetro : 0, porFolha: {}, loucas: pb };
});
var mb = w(v(db, kb.x0, kb.y0, kb.x1, kb.y1), db.b); if (!mb) return;
lb.inst.push({ pg: Ya + cb, rect: mb, z: 0 }); lb.n = 1; lb.porFolha[Ya + cb] = 1;
});
var hb = 0;
fb.forEach(function (ib) {
if (hb >= Q) return;
var jb = typeof Xa.peca === "function" ? B(function () { return Xa.peca(ib.uid, ib.ifc, ib); }) : null;
var kb = sa[ib.cls.tipo] && ib.uid && typeof Xa.detalheArmacao === "function" && !!B(function () { var tb = Xa.detalheArmacao(ib.uid, ib); return tb && tb.ok; }), lb = ua(ib, jb, kb);
var mb = ab(lb, function () { return { tipo: ib.cls.tipo, cls: ib.cls, nome: va(ib, jb), ficha: O(ib, jb), q: ib, d: jb, v: db, pg: Ya + cb, bb: ib.bb, inst: [], n: 0, area: 0, comp: 0, porFolha: {} }; });
var nb = v(db, ib.bb.x0, ib.bb.y0, ib.bb.x1, ib.bb.y1), ob = nb.x + nb.w / 2, pb = nb.y + nb.h / 2, qb = Math.max(nb.w, 3), rb = Math.max(nb.h, 3);
var sb = w({ x: ob - qb / 2, y: pb - rb / 2, w: qb, h: rb }, db.b); if (!sb) return;
mb.inst.push({ pg: Ya + cb, rect: sb, z: 2 }); hb++;
if (ib.uid) { if ($a[ib.uid + "|" + lb]) return; $a[ib.uid + "|" + lb] = 1; }
mb.n++; mb.area += ib.area; mb.comp += ib.comp > 0 ? ib.comp : Math.max(ib.bb.x1 - ib.bb.x0, ib.bb.y1 - ib.bb.y0); mb.porFolha[Ya + cb] = (mb.porFolha[Ya + cb] || 0) + 1;
});
});
});
return _a;
}
function xa(Va, Wa, Xa) {
var Ya = Va.tipo, Za = [];
if (Ya === "ambiente") {
if (Va.area > 0) Za.push(["Área", "m²", k(Va.area, 2)]); if (Va.comp > 0) Za.push(["Perímetro", "m", k(Va.comp, 2)]);
d(Va.loucas).forEach(function ($a) { Za.push([$a, "", ""]); });
return Za;
}
Za.push(["Quantidade neste PDF", "un", String(Va.n)]);
if (Ya === "parede" || Ya === "viga" || Ya === "tubo") Za.push(["Comprimento total", "m", k(Va.comp, 2)]);
if (Ya === "parede" || Ya === "laje") Za.push(["Área em planta", "m²", k(Va.area, 2)]);
var _a = Object.keys(Va.porFolha); if (_a.length > 1) _a.forEach(function ($a) { var ab = Wa[+$a - Xa]; Za.push(["  " + q(ab), "un", String(Va.porFolha[$a])]); });
return Za;
}
function ya(Va) {
if (!Va || !(Va.r > 0) || !Va.c || !Va.de || !Va.ate) return null;
var Wa = Math.atan2(Va.de[1] - Va.c[1], Va.de[0] - Va.c[0]), Xa = Math.atan2(Va.ate[1] - Va.c[1], Va.ate[0] - Va.c[0]), Ya = Xa - Wa;
while (Ya > Math.PI) Ya -= 2 * Math.PI;
while (Ya < -Math.PI) Ya += 2 * Math.PI;
var Za = Math.max(6, Math.ceil(Math.abs(Ya) / (Math.PI / 30))), _a = [];
for (var $a = 0; $a <= Za; $a++) { var ab = Wa + Ya * $a / Za; _a.push([Va.c[0] + Va.r * Math.cos(ab), Va.c[1] + Va.r * Math.sin(ab)]); }
return _a;
}
function za(Va, Wa) {
var Xa = Wa.q, Ya = Xa.bb, Za = d(Va.portas), _a = null;
Za.forEach(function (fb) { if (!_a && fb && Xa.uid && b(fb.u) === Xa.uid) _a = fb; });
if (_a) return _a;
var $a = g("Desenho2D", "./desenho2d.js"), ab = (Ya.x0 + Ya.x1) / 2, bb = (Ya.y0 + Ya.y1) / 2, cb = null, db = Infinity, eb = Math.max(Ya.x1 - Ya.x0, Ya.y1 - Ya.y0) + 0.4;
Za.forEach(function (fb) {
var gb = $a && $a.pontosPorta ? $a.pontosPorta(fb) : [], hb = gb.length ? x(gb) : null; if (!hb) return;
var ib = (hb.x0 + hb.x1) / 2 - ab, jb = (hb.y0 + hb.y1) / 2 - bb, kb = Math.sqrt(ib * ib + jb * jb);
if (kb < db && kb <= eb) { db = kb; cb = fb; }
});
return cb;
}
function Aa(Va, Wa, Xa) {
var Ya = Va.q; if (!Ya || !Ya.bb) return null;
var Za = Ya.bb, _a = Za.x1 - Za.x0, $a = Za.y1 - Za.y0, ab = _a >= $a, bb = Math.max(_a, $a), cb = "", db = { x0: Za.x0, y0: Za.y0, x1: Za.x1, y1: Za.y1 }, eb = false;
function fb(Ab) { db.x0 = Math.min(db.x0, Ab[0]); db.y0 = Math.min(db.y0, Ab[1]); db.x1 = Math.max(db.x1, Ab[0]); db.y1 = Math.max(db.y1, Ab[1]); }
if (Va.tipo === "porta") {
var gb = za(Wa, Va);
if (gb) {
var hb = "", ib = "";
d(gb.folhas).forEach(function (Ab) { d(Ab).forEach(fb); hb += Xa(Ab, true); });
d(gb.arcos).forEach(function (Ab) { var Bb = ya(Ab); if (Bb) { Bb.forEach(fb); ib += Xa(Bb, false); } });
d(gb.linhas).forEach(function (Ab) { fb([Ab[0], Ab[1]]); fb([Ab[2], Ab[3]]); ib += Xa([[Ab[0], Ab[1]], [Ab[2], Ab[3]]], false); });
if (hb) cb += "<path d=\"" + hb + "\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"0.4\"/>";
if (ib) cb += "<path d=\"" + ib + "\" fill=\"none\" stroke=\"#111\" stroke-width=\"0.2\"/>";
eb = !!(hb || ib);
}
} else {
var jb = (Za.x0 + Za.x1) / 2, kb = (Za.y0 + Za.y1) / 2, lb = (ab ? $a : _a), mb = Math.round(c(Va.d && (Va.d.folhas || Va.d.nFolhas), 0)), nb = [];
var ob = ab ? Za.x0 : Za.y0, pb = ab ? Za.x1 : Za.y1, qb = [-lb * 0.12, lb * 0.12];
qb.forEach(function (Ab) { nb.push(ab ? [[ob, kb + Ab], [pb, kb + Ab]] : [[jb + Ab, ob], [jb + Ab, pb]]); });
if (mb > 1 && mb <= 6) for (var rb = 1; rb < mb; rb++) { var sb = ob + (pb - ob) * rb / mb; nb.push(ab ? [[sb, kb - lb * 0.2], [sb, kb + lb * 0.2]] : [[jb - lb * 0.2, sb], [jb + lb * 0.2, sb]]); }
nb.forEach(function (Ab) { cb += "<path d=\"" + Xa(Ab, false) + "\" fill=\"none\" stroke=\"#111\" stroke-width=\"0.25\"/>"; });
eb = true;
}
var tb = ab ? ((db.y1 - Za.y1) > (Za.y0 - db.y0) ? -1 : 1) : ((db.x1 - Za.x1) > (Za.x0 - db.x0) ? -1 : 1), ub = 0.3;
var vb = /(\d+[,.]\d+)/.exec(b(M(Ya, Va.d || {}))), wb = vb ? parseFloat(vb[1].replace(",", ".")) : 0;
var xb = [];
if (wb > 0.05 && wb < bb * 1.5) {
xb.push({ v: wb, rot: (Va.tipo === "janela" ? "Janela " : "Porta ") + k(wb, 2) + " m" });
if (Math.abs(bb - wb) > 0.01) xb.push({ v: bb, rot: "Vão na parede " + k(bb, 2) + " m" });
} else xb.push({ v: bb, rot: "Vão " + k(bb, 2) + " m" });
var yb = xb.map(function (Ab) { return Ab.rot; }).join(" | ");
function zb(Ab, Bb, Cb) {
var Db = "";
xb.forEach(function (Eb, Fb) {
var Gb = 0.3 + 0.32 * Fb, Hb = ab ? (tb > 0 ? db.y1 : db.y0) + tb * Gb : (tb > 0 ? db.x1 : db.x0) + tb * Gb;
var Ib = ab ? (Za.x0 + Za.x1) / 2 : (Za.y0 + Za.y1) / 2, Jb = Ib - Eb.v / 2, Kb = Ib + Eb.v / 2;
var Lb = ab ? Ab + Jb * Cb : Ab + Hb * Cb, Mb = ab ? Bb + Hb * Cb : Bb + Jb * Cb, Nb = ab ? Ab + Kb * Cb : Lb, Ob = ab ? Mb : Bb + Kb * Cb;
var Pb = Fb ? "#5a6b7b" : "#0b57a4";
Db += "<path d=\"M" + e(Lb) + " " + e(Mb) + "L" + e(Nb) + " " + e(Ob) + "\" fill=\"none\" stroke=\"" + Pb + "\" stroke-width=\"0.25\"/>";
[[Lb, Mb], [Nb, Ob]].forEach(function (Ub) { Db += "<path d=\"M" + e(Ub[0] - 1) + " " + e(Ub[1] + 1) + "L" + e(Ub[0] + 1) + " " + e(Ub[1] - 1) + "\" fill=\"none\" stroke=\"" + Pb + "\" stroke-width=\"0.3\"/>"; });
var Qb = ab ? [Ab + Jb * Cb, Bb + (tb > 0 ? Za.y1 : Za.y0) * Cb] : [Ab + (tb > 0 ? Za.x1 : Za.x0) * Cb, Bb + Jb * Cb], Rb = ab ? [Ab + Kb * Cb, Qb[1]] : [Qb[0], Bb + Kb * Cb];
[[Qb, [Lb, Mb]], [Rb, [Nb, Ob]]].forEach(function (Ub) { Db += "<path d=\"M" + e(Ub[0][0]) + " " + e(Ub[0][1]) + "L" + e(Ub[1][0]) + " " + e(Ub[1][1]) + "\" fill=\"none\" stroke=\"" + Pb + "\" stroke-width=\"0.15\"/>"; });
var Sb = ab ? (Lb + Nb) / 2 : Lb + (tb > 0 ? 2 : -2), Tb = ab ? Mb + (tb > 0 ? 4 : -2) : (Mb + Ob) / 2 + 0.8;
Db += Ka(Sb, Tb, Eb.rot, 2.6, { anc: ab ? "middle" : (tb > 0 ? "start" : "end"), cor: Pb, neg: Fb ? 0 : 1 });
});
return Db;
}
return { svg: cb, cota: zb, vao: bb, rotulo: yb, simbolo: eb };
}
function Ba(Va, Wa, Xa, Ya, Za, _a) {
var $a = Va.v && Va.v.vp && Va.v.vp.dados; if (!$a) return { svg: "", esc: 0 };
var ab = Va.bb, bb = Math.max(ab.x1 - ab.x0, 0.05), cb = Math.max(ab.y1 - ab.y0, 0.05), db = Math.max(0.5, 0.6 * Math.max(bb, cb)), eb = bb + 2 * db, fb = cb + 2 * db;
var gb = Math.min((Ya - 18) / eb, (Za - 14) / fb), hb = ra[ra.length - 1];
for (var ib = 0; ib < ra.length; ib++) if (1000 / ra[ib] <= gb) { hb = ra[ib]; break; }
var jb = 1000 / hb, kb = (ab.x0 + ab.x1) / 2, lb = (ab.y0 + ab.y1) / 2, mb = Wa + Ya / 2 - kb * jb, nb = Xa + Za / 2 - lb * jb;
var ob = (Ya / jb) / 2, pb = (Za / jb) / 2, qb = { x0: kb - ob, y0: lb - pb, x1: kb + ob, y1: lb + pb };
function rb(yb, zb) { var Ab = ""; d(yb).forEach(function (Bb, Cb) { Ab += (Cb ? "L" : "M") + e(mb + Bb[0] * jb) + " " + e(nb + Bb[1] * jb); }); return Ab + (zb ? "Z" : ""); }
var sb = "<clipPath id=\"" + _a + "\"><rect x=\"" + Wa + "\" y=\"" + Xa + "\" width=\"" + Ya + "\" height=\"" + Za + "\"/></clipPath><rect x=\"" + Wa + "\" y=\"" + Xa + "\" width=\"" + Ya + "\" height=\"" + Za + "\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"0.35\"/><g clip-path=\"url(#" + _a + ")\">";
var tb = {}; d(Va.q && Va.q.polis).forEach(function () {}); if (Va.q && Va.q.uid) tb[Va.q.uid] = 1;
var ub = 0, vb = Va.tipo === "porta" || Va.tipo === "janela";
var wb = _a + "h";
if (vb) sb += "<pattern id=\"" + wb + "\" patternUnits=\"userSpaceOnUse\" width=\"1.6\" height=\"1.6\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1.6\" stroke=\"#1a1a1a\" stroke-width=\"0.12\"/></pattern>";
d($a.cortes).forEach(function (yb) {
if (!yb || d(yb.pts).length < 2 || ub > 600) return;
var zb = x(yb.pts); if (!zb || zb.x1 < qb.x0 || zb.x0 > qb.x1 || zb.y1 < qb.y0 || zb.y0 > qb.y1) return;
if (Va.q && Va.q.uid && b(yb.u) === Va.q.uid) return;
var Ab = E(yb.ifc, false), Bb = vb && yb.fechado && Ab && Ab.tipo === "parede";
ub++; sb += "<path d=\"" + rb(yb.pts, !!yb.fechado) + "\" fill=\"" + (Bb ? "url(#" + wb + ")" : (yb.fechado ? "#e4e7ea" : "none")) + "\" stroke=\"" + (Bb ? "#333" : "#8a949e") + "\" stroke-width=\"" + (Bb ? 0.3 : 0.2) + "\"/>";
});
d($a.linhas).slice(0, 1500).forEach(function (yb) {
if (Math.max(yb[0], yb[2]) < qb.x0 || Math.min(yb[0], yb[2]) > qb.x1 || Math.max(yb[1], yb[3]) < qb.y0 || Math.min(yb[1], yb[3]) > qb.y1) return;
sb += "<path d=\"" + rb([[yb[0], yb[1]], [yb[2], yb[3]]], false) + "\" fill=\"none\" stroke=\"#aab2ba\" stroke-width=\"0.15\"/>";
});
if (Va.tipo === "ambiente") sb += "<path d=\"" + rb(Va.amb.pts, true) + "\" fill=\"#cfe8cf\" fill-opacity=\"0.6\" stroke=\"#d00000\" stroke-width=\"0.5\"/>";
else d(Va.q && Va.q.polis).forEach(function (yb) { sb += "<path d=\"" + rb(yb.pts, yb.fechado) + "\" fill=\"" + (yb.fechado ? "#fdecea" : "none") + "\" stroke=\"#d00000\" stroke-width=\"" + (vb ? 0.35 : 0.5) + "\"/>"; });
var xb = vb ? Aa(Va, $a, rb) : null;
if (xb) sb += xb.svg;
sb += "</g>";
if (xb && xb.cota) sb += xb.cota(mb, nb, jb);
sb += Ka(Wa + 2, Xa + Za - 2, "ESC 1:" + hb + " (contornos do desenho; elemento em vermelho; " + (xb && xb.cota ? "vão cotado; demais medidas na ficha" : "medidas na ficha") + ")", 2.2, { cor: o });
return { svg: sb, esc: hb };
}
function Ca(Va) { return f(Va); }
function Da(Va, Wa) {
var Xa = Wa.I, Ya = [], Za = Wa.pgDet, _a = Wa.itens[Va.pg - Wa.nIdx], $a = Va.tipo;
var ab = (_a ? "Folha " + q(_a) + " - " + b(_a.folha.conteudo) : "") + (Va.n > 1 ? "  -  " + Va.n + " unidades" : "");
var bb = Na(La(Va.nome, 4.6, 200).toUpperCase(), ab, "Detalhe " + Wa.k + " / " + Wa.tot);
var cb = sa[$a] && Va.q && Va.q.uid && typeof Xa.detalheArmacao === "function" ? B(function () { return Xa.detalheArmacao(Va.q.uid, Va.q); }) : null;
var db = cb && cb.ok ? 74 : 150, eb = Ba(Va, 10, 32, 172, db, "cd" + Wa.k);
bb += eb.svg;
if (cb && cb.ok && cb.svg) {
var fb = 32 + db + 4, gb = 210 - 14 - fb, hb = Math.min(168 / cb.w, (gb - 8) / cb.h), ib = b(cb.svg).replace(/^[\s\S]*?<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, "");
bb += "<rect x=\"10\" y=\"" + fb + "\" width=\"172\" height=\"" + gb + "\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"0.35\"/><g transform=\"translate(" + e(12 + (168 - cb.w * hb) / 2) + " " + e(fb + 2) + ") scale(" + e(hb) + ")\">" + ib + "</g>" +
Ka(12, fb + gb - 1.6, "DETALHAMENTO DE ARMAÇÃO - " + b(cb.titulo) + (cb.naoLiberado ? " (PEÇA NÃO LIBERADA)" : "") + (isFinite(cb.pesoKg) ? " - aço " + k(cb.pesoKg, 1) + " kg" : ""), 2.2, { cor: cb.naoLiberado ? "#d00000" : o });
} else if (sa[$a]) bb += Ka(12, 32 + db + 4, "Sem detalhamento de armação: calcule a estrutura (Calcular) para a armação desta peça entrar aqui.", 2.4, { cor: o });
var jb = 188, kb = 34, lb = 98 - 36;
bb += Ka(jb, kb, "FICHA (DADOS DO MODELO)", 2.8, { neg: 1, cor: n }); kb += 2;
bb += "<line x1=\"" + jb + "\" y1=\"" + kb + "\" x2=\"286\" y2=\"" + kb + "\" stroke=\"#111\" stroke-width=\"0.25\"/>";
d(Va.ficha).forEach(function (sb) {
var tb = Ma(sb[1], 2.5, lb, false); if (kb > 120) return;
kb += 4; bb += Ka(jb, kb, La(sb[0], 2.4, 33), 2.4, { cor: o });
tb.forEach(function (ub, vb) { if (vb) kb += 3.4; bb += Ka(jb + 36, kb, ub, 2.5, { cor: "#111" }); });
kb += 0.8;
});
if (!d(Va.ficha).length) bb += Ka(jb, kb + 5, "O modelo não traz dados para este item.", 2.4, { cor: o });
kb = Math.max(kb + 8, 78);
bb += Ka(jb, kb, "QUANTITATIVO", 2.8, { neg: 1, cor: n }); kb += 2;
bb += "<line x1=\"" + jb + "\" y1=\"" + kb + "\" x2=\"286\" y2=\"" + kb + "\" stroke=\"#111\" stroke-width=\"0.25\"/>";
xa(Va, Wa.itens, Wa.nIdx).forEach(function (sb) {
if (kb > 150) return;
kb += 4; bb += Ka(jb, kb, La(sb[0], 2.5, 60), 2.5, { cor: "#111" }) + Ka(jb + 70, kb, sb[1], 2.5, { cor: o }) + Ka(286, kb, sb[2], 2.5, { anc: "end", neg: 1 });
});
var mb = 156;
function nb(sb, tb, ub) { return "<rect x=\"" + jb + "\" y=\"" + tb + "\" width=\"98\" height=\"7\" fill=\"#fff\" stroke=\"" + ub + "\" stroke-width=\"0.3\"/>" + Ka(jb + 49, tb + 4.6, sb, 2.7, { anc: "middle", cor: ub }); }
var ob = { pg: Va.pg, x: Math.max(0, Va.inst[0] ? Va.inst[0].rect.x - 30 : 0), y: Math.max(0, Va.inst[0] ? Va.inst[0].rect.y - 20 : 0), w: 90, h: 60 };
if (Va.inst[0]) { bb += nb("Voltar à folha (ir ao elemento)", mb, p); Ya.push({ pg: Za, x: jb, y: mb, w: 98, h: 7, tipo: "ir", titulo: "Voltar à folha", dest: ob }); mb += 9; }
var pb = Xa.portal;
if (pb && T(pb.url)) {
var qb = $a === "ambiente" && ta(Va.amb && Va.amb.id) ? pb.url + (pb.url.indexOf("?") >= 0 ? "&" : "?") + "amb=" + encodeURIComponent(Va.amb.id) : b(pb.urlPv || pb.url);
bb += nb($a === "ambiente" ? "Ver este ambiente em 3D (Prancha Viva)" : "Abrir em 3D (Prancha Viva)", mb, p); Ya.push({ pg: Za, x: jb, y: mb, w: 98, h: 7, tipo: "uri", titulo: "Abrir em 3D", uri: qb }); mb += 9;
if ($a !== "ambiente") { bb += Ka(jb, mb + 1.5, "O visor abre na Prancha Viva da obra (ainda não há rota por peça).", 2, { cor: o }); mb += 4; }
}
var rb = b(Va.d && Va.d.uri);
if (/^https?:\/\//i.test(rb)) { bb += nb("Catálogo / ficha do fabricante", mb, p); Ya.push({ pg: Za, x: jb, y: mb, w: 98, h: 7, tipo: "uri", titulo: "Catálogo do fabricante", uri: rb }); mb += 9; }
bb += Ka(10, 198, Ea(Wa), 2.2, { cor: o });
if (Wa.comIndice) { Ya.push({ pg: Za, x: 8, y: 202.6, w: 30, h: 5, tipo: "ir", titulo: "Voltar ao índice", dest: { pg: 0 } }); bb += Ka(10, 206.4, "Índice de folhas", 2.4, { cor: p }); }
return { svg: bb, anot: Ya };
}
function Ea(Va) { return "Detalhe gerado do modelo: dados que o modelo não traz não aparecem."; }
function Fa(Va, Wa) {
var Xa = Va.portal, Ya = Va._capa3d, Za = 10, _a = 32, $a = 172, ab = 112, bb = Na("MODELO 3D", "Imagem de capa do modelo", "PDF interativo"), cb = [];
var db = Math.min($a / Ya.w, ab / Ya.h), eb = Ya.w * db, fb = Ya.h * db, gb = Za + ($a - eb) / 2, hb = _a + (ab - fb) / 2;
bb += "<rect x=\"" + Za + "\" y=\"" + _a + "\" width=\"" + $a + "\" height=\"" + ab + "\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"0.35\"/><image data-im=\"capa3d\" x=\"" + e(gb) + "\" y=\"" + e(hb) + "\" width=\"" + e(eb) + "\" height=\"" + e(fb) + "\"/>";
cb.push({ x: Za, y: _a, w: $a, h: ab, tipo: "uri", uri: b(Xa.urlPv || Xa.url), titulo: "Abrir o modelo em 3D (Prancha Viva)" });
var ib = typeof Va.qr === "function" ? B(function () { return Va.qr(b(Xa.urlQr || Xa.url)); }) : null, jb = 190;
bb += Ka(jb, 38, "ABRIR O MODELO EM 3D", 3, { neg: 1, cor: n });
Ma("O modelo gira e se explora na Prancha Viva, direto no navegador, em qualquer celular ou computador, sem instalar nada. Clique na imagem, no botão ou leia o QR.", 2.6, 94, false).forEach(function (kb, lb) { bb += Ka(jb, 45 + lb * 4, kb, 2.6, { cor: "#111" }); });
if (ib && ib.n > 0) { bb += U(ib, jb, 70, 40, 1); cb.push({ x: jb, y: 70, w: 40, h: 40, tipo: "uri", uri: b(Xa.urlQr || Xa.url), titulo: "Portal da obra (QR)" }); }
bb += "<rect x=\"" + jb + "\" y=\"118\" width=\"96\" height=\"8\" fill=\"#fff\" stroke=\"" + p + "\" stroke-width=\"0.3\"/>" + Ka(jb + 48, 123.2, "Abrir em 3D (Prancha Viva)", 3, { anc: "middle", cor: p });
cb.push({ x: jb, y: 118, w: 96, h: 8, tipo: "uri", uri: b(Xa.urlPv || Xa.url), titulo: "Abrir em 3D (Prancha Viva)" });
bb += Ka(10, 154, "Por que não há 3D girável dentro do PDF: os formatos U3D e PRC (que só o Acrobat abre) não são gerados por este sistema; a Prancha Viva faz o mesmo em qualquer leitor.", 2.3, { cor: o });
bb += Ka(10, 198, "Imagem do modelo aberto no momento de gerar o PDF.", 2.2, { cor: o });
cb.push({ x: 8, y: 202.6, w: 30, h: 5, tipo: "ir", titulo: "Voltar ao índice", dest: { pg: 0 } }); bb += Ka(10, 206.4, "Índice de folhas", 2.4, { cor: p });
return { svg: bb, anot: cb };
}
function Ga(Va) {
if (!Va || !d(Va.ordem).length) return [];
var Wa = [];
(function bb(cb) { d(cb).forEach(function (db) { if (Array.isArray(db)) bb(db); else Wa.push(db); }); })(Va.ordem);
var Xa = Object.keys(Va.off || {}).filter(function (bb) { return Wa.indexOf(bb) >= 0; });
function Ya(bb) { return Wa.indexOf(bb) >= 0; }
function Za(bb, cb, db, eb) {
var fb = db.filter(Ya), gb = eb.filter(Ya).filter(function (hb) { return fb.indexOf(hb) < 0; });
Xa.forEach(function (hb) { if (fb.indexOf(hb) < 0 && gb.indexOf(hb) < 0) gb.push(hb); });
return { id: bb, nome: cb, liga: fb, desliga: gb };
}
var _a = Wa.filter(function (bb) { return /^etapa-/.test(bb); }), $a = ["estrutura", "hidro", "eletrica", "climat", "inst"];
var ab = [];
ab.push(Za("cliente", "Modo Cliente", ["mobiliario", "cores", "textos", "parede", "paginacao", "construir", "existente"], ["cotas", "cotas-cor", "cotas-preta", "niveis", "eixos", "demolir", "revant", "nuvem"].concat($a, _a)));
ab.push(Za("obra", "Modo Obra", ["cotas", "cotas-cor", "niveis", "eixos", "textos", "parede", "paginacao", "construir", "existente", "demolir", "nuvem"].concat($a), ["mobiliario", "cores", "cotas-preta", "revant"].concat(_a)));
ab.push({ id: "padrao", nome: "Padrão do PDF", liga: Wa.filter(function (bb) { return Xa.indexOf(bb) < 0; }), desliga: Xa.slice() });
return ab;
}
function Ha(Va, Wa, Xa, Ya, Za) {
var _a = "", $a = [], ab = Wa;
if (Za) { _a += Ka(ab, Xa, Za, Ya, { cor: o }); ab += j(Za, Ya, false) + 3; }
Va.forEach(function (bb) {
var cb = j(bb.nome, Ya, false);
_a += Ka(ab, Xa, bb.nome, Ya, { cor: p }) + "<line x1=\"" + e(ab) + "\" y1=\"" + e(Xa + 0.8) + "\" x2=\"" + e(ab + cb) + "\" y2=\"" + e(Xa + 0.8) + "\" stroke=\"" + p + "\" stroke-width=\"0.15\"/>";
$a.push({ x: e(ab - 0.6), y: e(Xa - Ya - 0.2), w: e(cb + 1.2), h: e(Ya + 1.6), tipo: "modo", titulo: bb.nome + " (liga e desliga camadas)", acoes: [{ liga: bb.liga, desliga: bb.desliga }] });
ab += cb + 5;
});
return { svg: _a, anot: $a, fimX: ab };
}
var Ia = { w: 297, h: 210 };
function Ja(Va, Wa, Xa) {
return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"" + Wa + "mm\" height=\"" + Xa + "mm\" viewBox=\"0 0 " + Wa + " " + Xa + "\"><rect x=\"0\" y=\"0\" width=\"" + Wa + "\" height=\"" + Xa + "\" fill=\"#fff\"/>" + Va + "</svg>";
}
function Ka(Va, Wa, Xa, Ya, Za) {
Za = Za || {};
return "<text x=\"" + e(Va) + "\" y=\"" + e(Wa) + "\" font-size=\"" + Ya + "\"" + (Za.neg ? " font-weight=\"bold\"" : "") + (Za.anc ? " text-anchor=\"" + Za.anc + "\"" : "") + " fill=\"" + (Za.cor || "#111") + "\">" + f(Xa) + "</text>";
}
function La(Va, Wa, Xa, Ya) { Va = b(Va); if (j(Va, Wa, Ya) <= Xa) return Va; while (Va.length > 1 && j(Va + "...", Wa, Ya) > Xa) Va = Va.slice(0, -1); return Va + "..."; }
function Ma(Va, Wa, Xa, Ya) {
var Za = b(Va).split(/\s+/), _a = [], $a = "";
Za.forEach(function (ab) { var bb = $a ? $a + " " + ab : ab; if ($a && j(bb, Wa, Ya) > Xa) { _a.push($a); $a = ab; } else $a = bb; });
if ($a) _a.push($a); return _a;
}
function Na(Va, Wa, Xa) {
return "<rect x=\"8\" y=\"8\" width=\"" + (Ia.w - 16) + "\" height=\"" + (Ia.h - 16) + "\" fill=\"none\" stroke=\"#111\" stroke-width=\"0.5\"/>" +
"<rect x=\"8\" y=\"8\" width=\"" + (Ia.w - 16) + "\" height=\"14\" fill=\"" + n + "\"/>" + Ka(13, 17.4, Va, 5, { neg: 1, cor: "#fff" }) +
(Xa ? Ka(Ia.w - 13, 17, Xa, 3, { anc: "end", cor: "#fff" }) : "") + (Wa ? Ka(13, 28, Wa, 3.2, { cor: o }) : "");
}
var Oa = 6.2, Pa = 36, Qa = 23;
function Ra(Va, Wa, Xa, Ya) {
var Za = {}, _a = [];
Va.forEach(function (hb, ib) { var jb = r(hb); if (!Za[jb]) { Za[jb] = []; _a.push(jb); } Za[jb].push(ib); });
_a.sort(function (hb, ib) { return l.indexOf(hb) - l.indexOf(ib); });
var $a = [];
_a.forEach(function (hb) { $a.push({ cab: m[hb] || hb }); Za[hb].forEach(function (ib) { $a.push({ i: ib }); }); });
var ab = [], bb = [];
$a.forEach(function (hb) { if (bb.length >= Qa) { ab.push(bb); bb = []; } bb.push(hb); });
if (bb.length) ab.push(bb);
var cb = (Va[0] && Va[0].pr && Va[0].pr.carimbo) || {}, db = b(cb.obra || cb.projeto || (Va[0] && Va[0].pr && Va[0].pr.nome)), eb = b(cb.empresa || (Va[0] && Va[0].rec && Va[0].rec.empresa && Va[0].rec.empresa.nome));
var fb = [], gb = [];
ab.forEach(function (hb, ib) {
var jb = Na("ÍNDICE DE FOLHAS", db + (db && eb ? "  -  " : "") + eb, "PDF interativo"), kb = Pa;
jb += Ka(14, kb - 2, "Nº", 2.8, { neg: 1, cor: o }) + Ka(48, kb - 2, "CONTEÚDO", 2.8, { neg: 1, cor: o }) + Ka(190, kb - 2, "ESCALA", 2.8, { neg: 1, cor: o }) + Ka(214, kb - 2, "FOLHA", 2.8, { neg: 1, cor: o });
jb += "<line x1=\"12\" y1=\"" + (kb - 0.6) + "\" x2=\"" + (Ia.w - 12) + "\" y2=\"" + (kb - 0.6) + "\" stroke=\"#111\" stroke-width=\"0.25\"/>";
hb.forEach(function (lb) {
kb += Oa;
if (lb.cab !== undefined) { jb += "<rect x=\"12\" y=\"" + e(kb - 4.4) + "\" width=\"" + (Ia.w - 24) + "\" height=\"5.6\" fill=\"#eef2f5\"/>" + Ka(14, kb - 0.4, lb.cab.toUpperCase(), 3, { neg: 1, cor: n }); return; }
var mb = Va[lb.i], nb = q(mb), ob = Xa + lb.i;
jb += Ka(14, kb, nb, 3.2, { neg: 1, cor: p }) + Ka(48, kb, La(b(mb.folha.conteudo || mb.pr.nome), 3.2, 136), 3.2, { cor: "#111" }) +
Ka(190, kb, b(mb.folha.escala === "indicada" ? "indicada" : mb.folha.escala), 3, { cor: "#111" }) + Ka(214, kb, "pág. " + (ob + 1), 3, { cor: o }) +
"<line x1=\"14\" y1=\"" + e(kb + 0.9) + "\" x2=\"" + e(14 + j(nb, 3.2, true)) + "\" y2=\"" + e(kb + 0.9) + "\" stroke=\"" + p + "\" stroke-width=\"0.2\"/>";
gb.push({ pg: ib, x: 12, y: e(kb - 4.2), w: Ia.w - 24, h: 5.6, tipo: "ir", titulo: "Ir para a folha " + nb + " - " + b(mb.folha.conteudo), dest: { pg: ob } });
});
jb += Ka(13, Ia.h - 12, "Clique no número da folha para ir até ela. Marcadores (painel lateral): disciplina > folha.", 2.6, { cor: o }) + Ka(Ia.w - 13, Ia.h - 12, (ib + 1) + " / " + ab.length, 2.6, { anc: "end", cor: o });
if (ib === 0 && Ya) { jb += Ya.svg; Ya.anot.forEach(function (lb) { lb.pg = 0; gb.push(lb); }); }
fb.push(jb);
});
return { corpos: fb, anot: gb, linhasPorPagina: ab.length };
}
function Sa(Va, Wa, Xa) {
var Ya = {}, Za = [], _a = [];
Va.forEach(function ($a, ab) { var bb = r($a); if (!Ya[bb]) { Ya[bb] = []; Za.push(bb); } Ya[bb].push(ab); });
Za.sort(function ($a, ab) { return l.indexOf($a) - l.indexOf(ab); });
Za.forEach(function ($a) {
_a.push({ t: m[$a] || $a, pg: Wa + Ya[$a][0], f: Ya[$a].map(function (ab) { return { t: q(Va[ab]) + " - " + b(Va[ab].folha.conteudo || Va[ab].pr.nome), pg: Wa + ab }; }) });
});
return d(Xa).length ? _a.concat(Xa) : _a;
}
function Ta(Va) {
var Wa = Va.itens, Xa = Va.I || {}, Ya = d(Va.avisos).slice(), Za = [], _a = [];
var $a = Xa.indice !== false && Wa.length >= 1;
var ab = Z(Xa.anexos, Ya), bb = Xa.portal && T(Xa.portal.url) && typeof Xa.qr === "function" ? B(function () { return Xa.qr(b(Xa.portal.urlQr || Xa.portal.url)); }) : null;
var cb = Xa.modos === false ? [] : Ga(Va.camadas);
var db = !!(Xa.imagem3d && Xa._capa3d && Xa._capa3d.w > 0 && Xa.portal && T(Xa.portal.url));
if (Xa.imagem3d && !db && !(Xa.portal && T(Xa.portal.url))) Ya.push("Modelo 3D: sem placa da obra publicada, a página do modelo 3D foi omitida (a imagem sozinha não leva a lugar nenhum).");
var eb = $a ? Ra(Wa, Xa, 0, null).corpos.length : 0, fb = db ? eb : -1;
var gb = $a ? aa(Xa, ab, bb, cb, fb) : null;
var hb = eb + (db ? 1 : 0), ib = $a ? Ra(Wa, Xa, hb, gb) : null;
var jb = ib ? ib.corpos.map(function (wb) { return Ja(wb, Ia.w, Ia.h); }) : [];
if (ib) ib.anot.forEach(function (wb) { Za.push(wb); });
if (db) { var kb = Fa(Xa, hb); jb.push(Ja(kb.svg, Ia.w, Ia.h)); kb.anot.forEach(function (wb) { wb.pg = fb; Za.push(wb); }); }
var lb = !(Xa.portal && T(Xa.portal.url)) ? "Sem placa da obra publicada: QR e link da Prancha Viva omitidos (publique a placa da obra e gere o PDF de novo)." : (!bb ? "QR indisponível neste aparelho: omitido." : "");
if (lb) Ya.push(lb);
var mb = {};
Wa.forEach(function (wb, xb) { d(wb.folha && wb.folha.blocos).forEach(function (yb) { if (yb && yb.tipo === "viewport" && !mb[yb.vistaId]) mb[yb.vistaId] = { pg: hb + xb, b: yb }; }); });
Wa.forEach(function (wb, xb) {
var yb = Va.res[xb]; if (!yb) return;
d(yb.vps).forEach(function (Bb) {
u(Bb.svg).forEach(function (Cb) {
var Db = mb[Cb.vistaId]; if (!Db) return;
var Eb = w(v(Bb, Cb.x0, Cb.y0, Cb.x1, Cb.y1), Bb.b); if (!Eb) return;
var Fb = b((Db.b.tituloVista || Cb.vistaId));
Za.push({ pg: hb + xb, x: Eb.x, y: Eb.y, w: Eb.w, h: Eb.h, tipo: "ir", titulo: "Ir para a vista: " + Fb, dest: { pg: Db.pg, x: Db.b.x, y: Db.b.y, w: Db.b.w, h: Db.b.h + 12 } });
});
R(hb + xb, Bb, Xa, Za);
});
if (yb.rodape) { d(yb.rodape.anot).forEach(function (Bb) { Bb.pg = hb + xb; Za.push(Bb); }); if (yb.rodape.aviso && yb.rodape.aviso.indexOf("Sem placa") !== 0 && yb.rodape.aviso.indexOf("QR indispon") !== 0 && Ya.indexOf(yb.rodape.aviso) < 0) Ya.push(yb.rodape.aviso); }
if ($a) {
var zb = wb.geo && wb.geo.norma && a.FolhaNorma ? wb.geo : null;
var Ab = zb ? a.FolhaNorma.vagaTopo(zb, 22) : 20;
if (Ab >= 0) Za.push({ pg: hb + xb, x: Ab, y: zb ? 0.6 : 3.2, w: 26, h: 5, tipo: "ir", titulo: "Voltar ao índice de folhas", dest: { pg: 0 } });
}
});
var nb = [], ob = [];
Wa.forEach(function (wb, xb) {
var yb = Va.res[xb] || {}, zb = "";
d(yb.vps).forEach(function (Cb) {
d(Cb.nuvens).forEach(function (Db) {
var Eb = w(v(Cb, Db.x0, Db.y0, Db.x1, Db.y1), Cb.b); if (!Eb) return;
Za.push({ pg: hb + xb, x: Eb.x, y: Eb.y, w: Eb.w, h: Eb.h, tipo: "nota", titulo: "Revisão " + b((ma(Xa.revisao, wb.folha) || {}).numero), texto: "Elemento novo, alterado ou removido em relação à revisão anterior." + ((ma(Xa.revisao, wb.folha) || {}).descricao ? "\n" + b(ma(Xa.revisao, wb.folha).descricao) : "") });
});
if (Xa.revisao && typeof Xa.revisao.anterior === "function" && Xa.revisao.salvar !== false && Cb.vp && Cb.vp.dados) ob.push({ chave: b(wb.pr.id) + "|" + b(wb.folha.id) + "|" + b(Cb.b.vistaId) + "#" + b(Cb.ix), folhaId: b(wb.folha.id), snap: (function () { var Db = ha(Cb.vp, Cb.svg); var Eb = ma(Xa.revisao, wb.folha) || {}; Db.rotulo = b(Eb.numero); Db.revId = b(Eb.id); Db.emitida = !!Eb.emitida; return Db; })() });
});
if (cb.length) {
var Ab = Ha(cb, 50, 7.4, 2.6, "Camadas:");
if (wb.geo && wb.geo.norma && a.FolhaNorma) { var Bb = a.FolhaNorma.vagaTopo(wb.geo, Ab.fimX - 50, a.FolhaNorma.vagaTopo(wb.geo, 22) + 26); Ab = Bb >= 0 ? Ha(cb, Bb, 4.2, 2.6, "Camadas:") : { svg: "", anot: [] }; }
zb = Ab.svg; Ab.anot.forEach(function (Cb) { Cb.pg = hb + xb; Za.push(Cb); });
}
nb.push(zb);
});
var pb = Xa.detalhes === false ? [] : wa(Wa, Va.res, Xa, hb), qb = [];
pb.sort(function (wb, xb) { return wb.cls.ord - xb.cls.ord; });
var rb = pb.slice(0, qa), sb = hb + Wa.length;
if (pb.length > qa) Ya.push("Anexo de detalhes: " + pb.length + " conjuntos de peças; só os " + qa + " primeiros (por tipo) ganharam página de detalhe.");
rb.forEach(function (wb, xb) {
wb.pgDet = sb + xb;
var yb = Da(wb, { itens: Wa, nIdx: hb, I: Xa, pgDet: sb + xb, tot: rb.length, k: xb + 1, comIndice: $a });
_a.push(Ja(yb.svg, Ia.w, Ia.h)); yb.anot.forEach(function (zb) { Za.push(zb); });
wb.inst.forEach(function (zb) { Za.push({ pg: zb.pg, x: zb.rect.x, y: zb.rect.y, w: zb.rect.w, h: zb.rect.h, tipo: "ir", titulo: "Detalhe: " + wb.nome, dest: { pg: sb + xb }, z: zb.z }); });
});
if (rb.length) {
var tb = {}, ub = [];
rb.forEach(function (wb) { var xb = wb.tipo === "ambiente" ? "Ambientes" : (D[wb.tipo] || wb.tipo) + (wb.tipo === "parede" ? "s" : wb.tipo === "porta" || wb.tipo === "janela" || wb.tipo === "viga" || wb.tipo === "laje" ? "s" : wb.tipo === "pilar" ? "es" : ""); if (!tb[xb]) { tb[xb] = []; ub.push(xb); } tb[xb].push({ t: wb.nome, pg: wb.pgDet }); });
qb.push({ t: "Anexo de detalhes", pg: sb, f: ub.map(function (wb) { return { t: wb + " (" + tb[wb].length + ")", pg: tb[wb][0].pg, f: tb[wb] }; }) });
}
Za = Za.map(function (wb, xb) { return { a: wb, i: xb }; }).sort(function (wb, xb) { var yb = wb.a.z == null ? 3 : wb.a.z, zb = xb.a.z == null ? 3 : xb.a.z; return yb - zb || wb.i - xb.i; }).map(function (wb) { return wb.a; });
var vb = [];
if ($a) vb.push({ t: "Índice de folhas", pg: 0 });
if (db) vb.push({ t: "Modelo 3D (Prancha Viva)", pg: fb });
vb = vb.concat(Sa(Wa, hb, qb));
return { antes: jb, depois: _a, anot: Za, outline: vb, anexos: ab, modos: cb, avisos: Ya, nAntes: hb, acrescimos: nb, snapshots: ob };
}
var Ua = { planejar: Ta, criarRevisao: oa, guardaveis: pa, sobreposicao: na, modosDe: Ga, snapshotDe: ha, mudancas: ia, nuvemD: ka, rodapeFolha: X, qrRects: U, normAnexos: Z, adaptadorApp: S, pecasDeVp: F, fichaAmbiente: K, fichaPeca: O, classeDe: E, bolhasDe: u, discDe: r, numeroDe: q, svgPagina: Ja, A4: Ia, ORDEM_DISC: l, NOME_DISC: m,
_i: { fimDoG: s, paraFolha: v, noQuadro: w, T: Ka, cortar: La, quebrar: Ma, cabecalhoPag: Na, fmt: k, esc: f, n3: e, larg: j } };
a.PdfInterativo = Ua;
if (typeof module !== "undefined" && module.exports) module.exports = Ua;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
