/*RA:c235f3d4be35462e2ecdf21adf712ade:da2989d182fb9c26e4277ae05b46752d*/
(function (a) {
"use strict";
function b(Ma) { return String(Ma == null ? "" : Ma).replace(/[&<>"']/g, function (Na) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[Na]; }); }
function c() { return a.PainelDados; }
function d(Ma) { return c().moeda(Ma); }
function e(Ma) { return d(Ma).replace(/^(−?)R\$ /, "$1"); }
function f(Ma, Na, Oa) { return Ma + " " + (Ma === 1 ? Na : Oa); }
function g(Ma, Na) { return Number(Ma).toFixed(Na === undefined ? 1 : Na); }
function h(Ma, Na) { return g(Ma, Na).replace(".", ","); }
function i(Ma) { return typeof Ma === "number" && isFinite(Ma); }
function j(Ma, Na, Oa) {
if (!(Na > Ma)) { Na = Ma + 1; }
var Pa = (Na - Ma) / Math.max(1, Oa || 4);
var Qa = Math.pow(10, Math.floor(Math.log(Pa) / Math.LN10)), Ra = Pa / Qa;
var Sa = (Ra <= 1 ? 1 : (Ra <= 2 ? 2 : (Ra <= 2.5 ? 2.5 : (Ra <= 5 ? 5 : 10)))) * Qa;
var Ta = Math.floor(Ma / Sa + 1e-9) * Sa, Ua = Math.ceil(Na / Sa - 1e-9) * Sa, Va = [], Wa;
for (Wa = Ta; Wa <= Ua + Sa * 1e-6; Wa += Sa) Va.push(Math.round(Wa / Sa * 1e6) / 1e6 * Sa);
return { min: Ta, max: Ua, passo: Sa, marcas: Va };
}
function k(Ma) { return String(Ma).length * 6.7 + 6; }
function l(Ma, Na, Oa, Pa) {
var Qa = k(Oa), Ra = Pa === "end" ? Ma - Qa : (Pa === "start" ? Ma : Ma - Qa / 2);
return { x0: Ra, x1: Ra + Qa, y0: Na - 12, y1: Na + 4 };
}
function m(Ma, Na) { return !(Ma.x1 < Na.x0 || Ma.x0 > Na.x1 || Ma.y1 < Na.y0 || Ma.y0 > Na.y1); }
function n(Ma, Na, Oa) {
var Pa, Qa, Ra, Sa, Ta, Ua, Va = Oa || 1.5;
for (Pa = 0; Pa + 1 < Na.length; Pa++) {
var Wa = Na[Pa], Xa = Na[Pa + 1];
if (Wa === null || Xa === null) continue;
var Ya = Xa[0] - Wa[0], Za = Xa[1] - Wa[1], _a = Math.sqrt(Ya * Ya + Za * Za);
Ra = Math.max(1, Math.ceil(_a / 2));
for (Qa = 0; Qa <= Ra; Qa++) {
Ua = Qa / Ra; Sa = Wa[0] + Ya * Ua; Ta = Wa[1] + Za * Ua;
if (Sa >= Ma.x0 - Va && Sa <= Ma.x1 + Va && Ta >= Ma.y0 - Va && Ta <= Ma.y1 + Va) return true;
}
}
if (Na.length === 1 && Na[0]) { var $a = Na[0]; return $a[0] >= Ma.x0 - Va && $a[0] <= Ma.x1 + Va && $a[1] >= Ma.y0 - Va && $a[1] <= Ma.y1 + Va; }
return false;
}
function o(Ma, Na, Oa, Pa, Qa) {
var Ra;
for (Ra = 0; Ra < Na.length; Ra++) {
var Sa = Na[Ra], Ta = l(Sa[0], Sa[1], Ma, Sa[2]);
if (Qa && (Ta.x0 < Qa.x0 || Ta.x1 > Qa.x1 || Ta.y0 < Qa.y0 || Ta.y1 > Qa.y1)) continue;
var Ua = Oa.some(function (Va) { return m(Ta, Va); });
if (!Ua) Ua = Pa.some(function (Va) { return Va.rect ? m(Ta, Va.rect) : n(Ta, Va.pts); });
if (Ua) continue;
Oa.push(Ta);
return { x: Sa[0], y: Sa[1], ancora: Sa[2], rect: Ta };
}
return null;
}
function p(Ma, Na) {
if (!Ma || Ma.length < 2) return "";
var Oa = Ma.filter(function ($a) { return i($a); });
if (Oa.length < 2) return "";
var Pa = Math.min.apply(null, Oa), Qa = Math.max.apply(null, Oa), Ra = 100, Sa = 30, Ta = Ma.length;
var Ua = function ($a) { return Qa === Pa ? Sa / 2 : (Sa - 4) - ($a - Pa) / (Qa - Pa) * (Sa - 8) + 2; };
var Va = function ($a) { return $a / (Ta - 1) * Ra; };
var Wa = [], Xa = [], Ya = null;
Ma.forEach(function ($a, ab) {
if (!i($a)) { if (Xa.length) Wa.push(Xa); Xa = []; return; }
Xa.push(g(Va(ab), 1) + "," + g(Ua($a), 1)); Ya = ab;
});
if (Xa.length) Wa.push(Xa);
var Za = Wa.map(function ($a) { return $a.length > 1 ? '<polyline class="pv-spark-l" vector-effect="non-scaling-stroke" points="' + $a.join(" ") + '"/>' : ""; }).join("");
var _a = Ya === null ? "" : '<i class="pv-spark-ponto" style="left:' + g(Va(Ya) / Ra * 100, 1) + "%;top:" + g(Ua(Ma[Ya]) / Sa * 100, 1) + '%"></i>';
return '<span class="pv-spark" role="img" aria-label="' + b("Tendência: " + (Na || "")) + '" title="' + b(Na || "") + '"><svg viewBox="0 0 ' + Ra + " " + Sa + '" preserveAspectRatio="none" aria-hidden="true">' + Za + "</svg>" + _a + "</span>";
}
var q = {
alta: '<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M5 1.5 9 7.5H1z" fill="currentColor"/></svg>',
baixa: '<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M5 8.5 1 2.5h8z" fill="currentColor"/></svg>',
igual: '<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M1.5 5h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
};
function r(Ma) {
if (!Ma) return "";
if (Ma.dir === "novo") return '<span class="pv-delta pv-d-neu" title="Sem valor no período de comparação">novo</span>';
if (Ma.dir === "sem" || Ma.pct === null || Ma.pct === undefined) return "";
var Na = Ma.dir === "alta" ? "alta" : (Ma.dir === "baixa" ? "baixa" : "igual");
var Oa = Na === "igual" ? "neu" : (Na === Ma.bom ? "bom" : "ruim");
var Pa = c().pctTxt(Ma.pct, Ma.pp);
return '<span class="pv-delta pv-d-' + Oa + '" title="' + b((Ma.pp ? "Variação em pontos percentuais " : "Variação ") + (Ma.rotulo || "")) + '">' + q[Na] + "<b>" + b(Pa) + "</b>" + (Ma.rotulo ? '<span class="pv-d-rot">' + b(Ma.rotulo) + "</span>" : "") + "</span>";
}
function s(Ma) {
var Na = { andamento: "Em andamento", planejamento: "Planejamento", pausada: "Pausada", concluida: "Concluída" };
var Oa = { andamento: "pv-pil-and", concluida: "pv-pil-conc", pausada: "pv-pil-paus", planejamento: "pv-pil-plan" };
return '<span class="pv-pil ' + (Oa[Ma] || "") + '">' + b(Na[Ma] || Ma || "") + "</span>";
}
function t(Ma, Na, Oa) {
return '<div class="pv-vazio"><b>' + b(Ma) + "</b>" + (Na ? "<p>" + b(Na) + "</p>" : "") + (Oa || "") + "</div>";
}
var u = 0;
function v(Ma) {
var Na = "pv-hach-" + (++u);
var Oa = Ma.colunas || [], Pa = Oa.length;
if (!Pa) return "";
var Qa = Math.max(300, Math.round(Ma.largura || 560)), Ra = Ma.altura || 290;
var Sa = Qa < 460;
var Ta = 0, Ua = [0], Va;
var Wa = 0;
Oa.forEach(function (Gb) {
Ta = Math.max(Ta, Gb.a || 0, Gb.b || 0);
if (Gb.tipoCol !== "vencido") Wa = Math.max(Wa, Gb.a || 0, Gb.b || 0);
if (i(Gb.linha)) Ua.push(Gb.linha); if (i(Gb.comp)) Ua.push(Gb.comp);
});
var Xa = j(0, (Wa > 0 ? Wa : Ta) > 0 ? (Wa > 0 ? Wa : Ta) : 1, 4);
var Ya = Math.min.apply(null, Ua), Za = Math.max.apply(null, Ua);
var _a = j(Ya, Za, 4);
var $a = Xa.marcas.map(function (Gb) { return e(Gb); }), ab = _a.marcas.map(function (Gb) { return e(Gb); });
var bb = Math.round(Math.max.apply(null, $a.map(function (Gb) { return Gb.length; })) * 6.4 + 14);
var cb = Math.round(Math.max.apply(null, ab.map(function (Gb) { return Gb.length; })) * 6.4 + 16);
var db = 26, eb = 34, fb = Qa - bb - cb, gb = Ra - db - eb, hb = db + gb;
var ib = function (Gb) { return db + (1 - (Gb - Xa.min) / (Xa.max - Xa.min)) * gb; };
var jb = function (Gb) { return db + (1 - (Gb - _a.min) / (_a.max - _a.min)) * gb; };
var kb = fb / Pa, lb = 3, mb = Math.max(4, Math.min(28, (kb - 8 - lb) / 2));
var nb = function (Gb) { return bb + kb * (Gb + 0.5); };
var ob = '<svg class="pv-graf" viewBox="0 0 ' + Qa + " " + Ra + '" width="' + Qa + '" role="img" aria-label="' + b(Ma.resumo || "") + '">';
Xa.marcas.forEach(function (Gb, Hb) {
ob += '<line class="pv-grade" x1="' + bb + '" y1="' + g(ib(Gb), 1) + '" x2="' + (Qa - cb) + '" y2="' + g(ib(Gb), 1) + '"/>'
+ '<text class="pv-eixo" x="' + (bb - 8) + '" y="' + g(ib(Gb) + 4, 1) + '" text-anchor="end">' + b($a[Hb]) + "</text>";
});
var pb = Ua.length > 1;
if (pb) {
_a.marcas.forEach(function (Gb, Hb) {
ob += '<line class="pv-marca-r" x1="' + (Qa - cb) + '" y1="' + g(jb(Gb), 1) + '" x2="' + (Qa - cb + 4) + '" y2="' + g(jb(Gb), 1) + '"/>'
+ '<text class="pv-eixo pv-eixo-r" x="' + (Qa - cb + 8) + '" y="' + g(jb(Gb) + 4, 1) + '" text-anchor="start">' + b(ab[Hb]) + "</text>";
});
if (_a.min < 0 && _a.max > 0) ob += '<line class="pv-zero-r" x1="' + bb + '" y1="' + g(jb(0), 1) + '" x2="' + (Qa - cb) + '" y2="' + g(jb(0), 1) + '"/>';
}
var qb = [], rb = [], sb = [];
Oa.forEach(function (Gb, Hb) {
var Ib = nb(Hb), Jb = Ib - lb / 2 - mb, Kb = Ib + lb / 2;
[["a", Gb.a, Jb, "a"], ["b", Gb.b, Kb, "b"]].forEach(function (Lb) {
var Mb = Lb[1] || 0;
if (!(Mb > 0)) return;
var Nb = ib(Mb), Ob = Nb < db, Pb = Math.max(2, hb - Math.max(Nb, db));
qb.push({ serie: Lb[0], v: Mb, x: Lb[2], y: hb - Pb, h: Pb, col: Hb, cortada: Ob });
var Qb = Gb.tipoCol === "vencido" && Lb[0] === "b";
var Rb = Math.min(4, mb / 2, Pb), Sb = Lb[2], Tb = Lb[2] + mb, Ub = hb - Pb;
ob += '<path class="pv-barra pv-barra-' + Lb[0] + (Qb ? " pv-barra-venc" : "") + '" data-gt-serie="' + Lb[0] + '" d="M' + g(Sb, 1) + "," + g(hb, 1) + " V" + g(Ub + Rb, 1) + " Q" + g(Sb, 1) + "," + g(Ub, 1) + " " + g(Sb + Rb, 1) + "," + g(Ub, 1) + " H" + g(Tb - Rb, 1) + " Q" + g(Tb, 1) + "," + g(Ub, 1) + " " + g(Tb, 1) + "," + g(Ub + Rb, 1) + " V" + g(hb, 1) + 'Z"' + (Qb ? ' style="fill:url(#' + Na + ')"' : ' style="fill:url(#' + Na + "g" + Lb[0] + ')"') + "/>";
sb.push({ rect: { x0: Lb[2], x1: Lb[2] + mb, y0: hb - Pb, y1: hb } });
if (Ob) ob += '<path class="pv-quebra" d="M' + g(Lb[2] - 1, 1) + "," + g(db + 9, 1) + " l" + g(mb + 2, 1) + ',-5 M' + g(Lb[2] - 1, 1) + "," + g(db + 14, 1) + " l" + g(mb + 2, 1) + ',-5"/>';
});
});
var tb = Oa.map(function (Gb, Hb) { return i(Gb.comp) ? [nb(Hb), jb(Gb.comp)] : null; });
var ub = Oa.map(function (Gb, Hb) { return i(Gb.linha) ? [nb(Hb), jb(Gb.linha)] : null; });
var vb = ub.filter(Boolean).length > 2 ? w(ub.filter(Boolean)) : ub.filter(Boolean), wb = tb.filter(Boolean).length > 2 ? w(tb.filter(Boolean)) : tb.filter(Boolean);
if (tb.some(function (Gb) { return Gb; })) ob += '<polyline class="pv-linha-comp" data-gt-serie="p" points="' + x(wb) + '"/>';
if (pb) {
ob += '<polyline class="pv-linha" pathLength="1" data-gt-serie="c" points="' + x(vb) + '"/>';
var xb = -1; ub.forEach(function (Gb, Hb) { if (Gb) xb = Hb; });
if (xb >= 0) ob += '<circle class="pv-ponto g-fim" data-gt-serie="c" cx="' + g(ub[xb][0], 1) + '" cy="' + g(ub[xb][1], 1) + '" r="4.5"/>';
}
var yb = { x0: bb - 2, x1: Qa - 2, y0: 2, y1: Ra - 2 };
var zb = vb.length ? [{ pts: vb }] : [];
if (wb.length) zb.push({ pts: wb });
var Ab = "";
if (pb) {
var Bb = [], Cb = ub.map(function (Gb, Hb) { return Gb ? Hb : -1; }).filter(function (Gb) { return Gb >= 0; });
if (Cb.length) {
var Db = Cb[0], Eb = Cb[0];
Cb.forEach(function (Gb) { if (Oa[Gb].linha < Oa[Db].linha) Db = Gb; if (Oa[Gb].linha > Oa[Eb].linha) Eb = Gb; });
[Cb[Cb.length - 1], Eb, Db, Cb[0]].forEach(function (Gb) { if (Bb.indexOf(Gb) < 0) Bb.push(Gb); });
}
Bb.forEach(function (Gb) {
var Hb = ub[Gb], Ib = e(Oa[Gb].linha);
var Jb = o(Ib, [[Hb[0], Hb[1] - 10, "middle"], [Hb[0], Hb[1] + 18, "middle"], [Hb[0] - 8, Hb[1] - 10, "end"], [Hb[0] + 8, Hb[1] - 10, "start"], [Hb[0] - 8, Hb[1] + 18, "end"]], rb, sb.concat(zb), yb);
if (Jb) Ab += '<text class="pv-rot pv-rot-c" x="' + g(Jb.x, 1) + '" y="' + g(Jb.y, 1) + '" text-anchor="' + Jb.ancora + '">' + b(Ib) + "</text>";
});
}
qb.slice().sort(function (Gb, Hb) { return Hb.v - Gb.v; }).forEach(function (Gb) {
var Hb = e(Gb.v), Ib = Gb.x + mb / 2;
var Jb = o(Hb, [[Ib, Gb.y - 5, "middle"], [Ib - 6, Gb.y - 5, "end"], [Ib + 6, Gb.y - 5, "start"]].concat(Gb.cortada ? [[Gb.x + mb + 5, Gb.y + 14, "start"]] : []), rb, sb.filter(function (Kb) { return !(Kb.rect && Kb.rect.x0 === Gb.x && Kb.rect.y0 === Gb.y); }).concat(zb), yb);
if (Jb) Ab += '<text class="pv-rot pv-rot-' + Gb.serie + '" data-gt-serie="' + Gb.serie + '" x="' + g(Jb.x, 1) + '" y="' + g(Jb.y, 1) + '" text-anchor="' + Jb.ancora + '">' + b(Hb) + "</text>";
});
ob += Ab;
var Fb = kb < 50 ? 2 : 1;
Oa.forEach(function (Gb, Hb) {
var Ib = Hb === Pa - 1;
var Jb = Oa[0].tipoCol === "vencido", Kb = Gb.tipoCol === "vencido" || (Fb === 1 ? true : (Jb ? (Hb >= 3 && (Hb - 1) % Fb === 0) : Hb % Fb === 0));
if (!Kb) return;
ob += '<text class="pv-mes' + (Gb.tipoCol === "vencido" ? " pv-mes-venc" : "") + (Gb.atual ? " pv-mes-atual" : "") + '" x="' + g(nb(Hb), 1) + '" y="' + (Ra - 10) + '" text-anchor="middle">' + b(Gb.rot) + "</text>";
});
Oa.forEach(function (Gb, Hb) {
var Ib = bb + kb * Hb, Jb = ub[Hb];
ob += '<g class="g-col" tabindex="0" role="img" aria-label="' + b(Gb.aria || Gb.rot) + '"' + (Ma.destino ? ' data-gacao="graf-ir" data-destino="' + b(Ma.destino) + '"' : "") + (Ma.gt ? Ma.gt(Gb.tip) : "") + ">"
+ '<rect class="g-hit" x="' + g(Ib, 1) + '" y="' + db + '" width="' + g(kb, 1) + '" height="' + gb + '"/>'
+ '<line class="g-guia" x1="' + g(nb(Hb), 1) + '" y1="' + db + '" x2="' + g(nb(Hb), 1) + '" y2="' + hb + '"/>'
+ (Jb ? '<circle class="g-pt" cx="' + g(Jb[0], 1) + '" cy="' + g(Jb[1], 1) + '" r="5" fill="' + (Ma.corL || "var(--graf-c)") + '"/>' : "") + "</g>";
});
ob += '<defs>' + y(Na + "ga", "var(--graf-a)", 1, 0.72) + y(Na + "gb", "var(--graf-b)", 1, 0.72) + '<pattern id="' + Na + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--graf-b)" opacity=".28"/><rect width="3" height="6" fill="var(--graf-b)"/></pattern></defs>';
return ob + "</svg>";
}
function w(Ma, Na) {
var Oa = Ma.length, Pa, Qa;
if (Oa < 3) return Ma.slice();
var Ra = [], Sa = [], Ta = [], Ua = [];
for (Pa = 0; Pa < Oa - 1; Pa++) { Ra[Pa] = Ma[Pa + 1][0] - Ma[Pa][0]; Sa[Pa] = Ma[Pa + 1][1] - Ma[Pa][1]; Ta[Pa] = Ra[Pa] ? Sa[Pa] / Ra[Pa] : 0; }
Ua[0] = Ta[0]; Ua[Oa - 1] = Ta[Oa - 2];
for (Pa = 1; Pa < Oa - 1; Pa++) Ua[Pa] = (Ta[Pa - 1] * Ta[Pa] <= 0) ? 0 : (Ta[Pa - 1] + Ta[Pa]) / 2;
for (Pa = 0; Pa < Oa - 1; Pa++) {
if (Ta[Pa] === 0) { Ua[Pa] = 0; Ua[Pa + 1] = 0; continue; }
var Va = Ua[Pa] / Ta[Pa], Wa = Ua[Pa + 1] / Ta[Pa], Xa = Va * Va + Wa * Wa;
if (Xa > 9) { Qa = 3 / Math.sqrt(Xa); Ua[Pa] = Qa * Va * Ta[Pa]; Ua[Pa + 1] = Qa * Wa * Ta[Pa]; }
}
var Ya = [];
for (Pa = 0; Pa < Oa - 1; Pa++) {
var Za = Math.max(2, Math.ceil(Ra[Pa] / (Na || 5)));
for (var _a = 0; _a < Za; _a++) {
var $a = _a / Za, ab = $a * $a, bb = ab * $a;
Ya.push([Ma[Pa][0] + $a * Ra[Pa], (2 * bb - 3 * ab + 1) * Ma[Pa][1] + (bb - 2 * ab + $a) * Ra[Pa] * Ua[Pa] + (-2 * bb + 3 * ab) * Ma[Pa + 1][1] + (bb - ab) * Ra[Pa] * Ua[Pa + 1]]);
}
}
Ya.push(Ma[Oa - 1]);
return Ya;
}
function x(Ma) { return Ma.map(function (Na) { return g(Na[0], 1) + "," + g(Na[1], 1); }).join(" "); }
function y(Ma, Na, Oa, Pa) {
return '<linearGradient id="' + Ma + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + Na + '" stop-opacity="' + Oa + '"/><stop offset="1" style="stop-color:' + Na + '" stop-opacity="' + Pa + '"/></linearGradient>';
}
function z(Ma) {
var Na = Ma.rotulosX || [], Oa = Na.length, Pa = Ma.series || [];
if (!Oa || !Pa.length) return "";
var Qa = Ma.fmt || e, Ra = Math.max(300, Math.round(Ma.largura || 560)), Sa = Ma.altura || 270, Ta = "pv-ga-" + (++u);
var Ua = i(Ma.min) ? Ma.min : 0, Va = 0;
Pa.forEach(function (pb) { pb.valores.forEach(function (qb) { if (i(qb)) { Va = Math.max(Va, qb); Ua = Math.min(Ua, qb); } }); });
if (Ma.meta && i(Ma.meta.v)) Va = Math.max(Va, Ma.meta.v);
var Wa = Va + Math.max(Math.abs(Va), 1) * 0.1;
var Xa = j(Ua, Wa > Ua ? Wa : Ua + 1, Ma.ticks || 4);
var Ya = Xa.marcas.map(function (pb) { return Qa(pb); });
var Za = Math.round(Math.max.apply(null, Ya.map(function (pb) { return String(pb).length; })) * 6.4 + 14), _a = 16, $a = 14, ab = 30;
var bb = Ra - Za - _a, cb = Sa - $a - ab, db = $a + cb;
var eb = function (pb) { return $a + (1 - (pb - Xa.min) / (Xa.max - Xa.min)) * cb; };
var fb = bb / Oa, gb = function (pb) { return Za + fb * (pb + 0.5); };
var hb = '<svg class="pv-graf pv-graf-area" viewBox="0 0 ' + Ra + " " + Sa + '" width="' + Ra + '" role="img" aria-label="' + b(Ma.resumo || "") + '"><defs>';
Pa.forEach(function (pb, qb) { pb.gid = Ta + "-" + qb; hb += y(pb.gid, pb.cor, pb.area === false ? 0 : (qb === 0 ? 0.55 : 0.28), 0.02); });
hb += "</defs>";
var ib = "";
Xa.marcas.forEach(function (pb, qb) { hb += '<line class="pv-grade" x1="' + Za + '" y1="' + g(eb(pb), 1) + '" x2="' + (Ra - _a) + '" y2="' + g(eb(pb), 1) + '"/>'; ib += '<text class="pv-eixo" x="' + (Za - 8) + '" y="' + g(eb(pb) + 4, 1) + '" text-anchor="end">' + b(Ya[qb]) + "</text>"; });
if (Xa.min < 0 && Xa.max > 0) hb += '<line class="g-zero pv-zero" x1="' + Za + '" y1="' + g(eb(0), 1) + '" x2="' + (Ra - _a) + '" y2="' + g(eb(0), 1) + '"/>';
if (Ma.meta && i(Ma.meta.v)) hb += '<rect class="pv-meta-faixa" x="' + Za + '" y="' + g(eb(Xa.max), 1) + '" width="' + bb + '" height="' + g(Math.max(0, eb(Ma.meta.v) - eb(Xa.max)), 1) + '"/><line class="pv-meta-linha" x1="' + Za + '" y1="' + g(eb(Ma.meta.v), 1) + '" x2="' + (Ra - _a) + '" y2="' + g(eb(Ma.meta.v), 1) + '"/><text class="pv-meta-txt" x="' + (Ra - _a - 4) + '" y="' + g(eb(Ma.meta.v) - 5, 1) + '" text-anchor="end">' + b(Ma.meta.txt || "") + "</text>";
var jb = [], kb = [], lb = [];
Pa.forEach(function (pb, qb) {
var rb = [], sb = [];
pb.valores.forEach(function (tb, ub) { if (!i(tb)) { if (rb.length) sb.push(rb); rb = []; } else rb.push([gb(ub), eb(tb), ub]); });
if (rb.length) sb.push(rb);
pb.pts = [];
sb.forEach(function (tb) {
pb.pts = pb.pts.concat(tb);
var ub = w(tb.map(function (vb) { return [vb[0], vb[1]]; }));
if (ub.length > 1 && pb.area !== false) hb += '<path class="pv-area" data-gt-serie="' + pb.id + '" style="fill:url(#' + pb.gid + ')" d="M' + g(ub[0][0], 1) + "," + g(db, 1) + " L" + ub.map(function (vb) { return g(vb[0], 1) + "," + g(vb[1], 1); }).join(" L") + " L" + g(ub[ub.length - 1][0], 1) + "," + g(db, 1) + ' Z"/>';
if (ub.length > 1) { hb += '<polyline class="pv-linha pv-linha-ser" data-gt-serie="' + pb.id + '" style="stroke:' + pb.cor + '" points="' + x(ub) + '"/>'; jb.push({ pts: ub }); }
});
});
var mb = { x0: Za - 2, x1: Ra - 2, y0: 2, y1: db - 1 }, nb = "";
Pa.forEach(function (pb) {
pb.pts.forEach(function (qb) { hb += '<circle class="pv-marc" data-gt-serie="' + pb.id + '" style="stroke:' + pb.cor + '" cx="' + g(qb[0], 1) + '" cy="' + g(qb[1], 1) + '" r="3.6"/>'; });
});
Pa.forEach(function (pb, qb) {
pb.pts.slice().sort(function (rb, sb) { return rb[1] - sb[1]; }).forEach(function (rb) {
var sb = pb.valores[rb[2]], tb = Qa(sb);
var ub = o(tb, qb === 0 ? [[rb[0], rb[1] - 10, "middle"], [rb[0], rb[1] + 19, "middle"]] : [[rb[0], rb[1] + 19, "middle"], [rb[0], rb[1] - 10, "middle"]], kb, jb, mb);
if (ub) nb += '<text class="pv-rot pv-rot-ser" data-gt-serie="' + pb.id + '" x="' + g(ub.x, 1) + '" y="' + g(ub.y, 1) + '" text-anchor="' + ub.ancora + '">' + b(tb) + "</text>";
});
});
hb += ib + nb;
var ob = fb < 44 ? 2 : 1;
Na.forEach(function (pb, qb) { if (ob === 2 && qb % 2 !== 0 && qb !== Oa - 1) return; hb += '<text class="pv-mes' + (qb === Oa - 1 ? " pv-mes-atual" : "") + '" x="' + g(gb(qb), 1) + '" y="' + (Sa - 9) + '" text-anchor="middle">' + b(pb) + "</text>"; });
Na.forEach(function (pb, qb) {
var rb = (Ma.tips || [])[qb] || { t: pb, l: [], r: "" };
hb += '<g class="g-col" tabindex="0" role="img" aria-label="' + b(rb.aria || pb) + '"' + (Ma.destino ? ' data-gacao="graf-ir" data-destino="' + b(Ma.destino) + '"' : "") + (Ma.gt ? Ma.gt(rb) : "") + '><rect class="g-hit" x="' + g(Za + fb * qb, 1) + '" y="' + $a + '" width="' + g(fb, 1) + '" height="' + cb + '"/><line class="g-guia" x1="' + g(gb(qb), 1) + '" y1="' + $a + '" x2="' + g(gb(qb), 1) + '" y2="' + db + '"/></g>';
});
return hb + "</svg>";
}
function A(Ma, Na) {
Na = Na || {};
if (!Ma.length) return "";
var Oa = Math.max.apply(null, Ma.map(function (Pa) { return Pa.valor; })) || 1;
return '<ol class="pv-t10 pv-t10-' + (Na.tom || "azul") + '">' + Ma.map(function (Pa, Qa) {
var Ra = Math.max(2, Math.round(Pa.valor / Oa * 100)), Sa = Math.round(Ra * 0.7);
var Ta = Pa.id ? ' data-gacao="graf-ir" data-destino="painel-obra" data-id="' + b(Pa.id) + '"' : "";
var Ua = Na.gt ? Na.gt(Pa.rotulo, [[Na.rotuloValor || "Valor", Na.fmtExato ? Na.fmtExato(Pa.valor) : d(Pa.valor), Pa.cor || "var(--cat-obra)"]], Pa.id ? "Clique: ver só esta obra no Painel" : "") : "";
return '<li><button type="button" class="pv-t10-i"' + Ta + Ua + (Pa.id ? "" : " disabled") + '><span class="pv-t10-n" aria-hidden="true">' + (Qa + 1) + '</span><span class="pv-t10-r" title="' + b(Pa.rotulo) + '">' + b(Pa.rotulo) + '</span><span class="pv-t10-b"><i style="width:' + Sa + '%"></i><b class="pv-tn">' + b(d(Pa.valor)) + "</b></span></button></li>";
}).join("") + "</ol>";
}
function B(Ma) {
return '<div class="pv-leg">' + Ma.map(function (Na) {
return '<button type="button" class="g-leg pv-leg-b" data-gt-serie-bt="' + Na.serie + '" aria-pressed="true" title="Mostrar ou esconder: ' + b(Na.rotulo) + '"><i class="pv-leg-cor pv-leg-' + Na.forma + '" style="' + (Na.forma === "linha" || Na.forma === "tracejada" ? "color:" : "background:") + Na.cor + '"></i>'
+ b(Na.rotulo) + (Na.valor ? " <b>" + b(Na.valor) + "</b>" : "") + "</button>";
}).join("") + "</div>";
}
function C(Ma) { return String(Ma || "").slice(5, 7) + "/" + String(Ma || "").slice(2, 4); }
function D(Ma) { var Na = String(Ma || ""); return /^\d{4}-\d{2}-\d{2}/.test(Na) ? Na.slice(8, 10) + "/" + Na.slice(5, 7) : Na; }
function E(Ma) {
if (!Ma) return "";
if (Ma.dir === "novo") return "novo";
if (Ma.dir === "sem") return "—";
if (Ma.dir === "igual") return "igual";
return (Ma.pct > 0 ? "+" : "−") + Math.abs(Ma.pct) + "%";
}
var F = { financeiro: "financeiro", obras: "obras", comercial: "orcamentos", medicoes: "medicoes" };
function G(Ma, Na) {
var Oa = (Ma || []).map(function (Pa, Qa) { return { x: Pa, i: Qa }; });
Oa.sort(function (Pa, Qa) {
var Ra = Pa.x.unidade === "R$" ? Pa.x.valor : -1, Sa = Qa.x.unidade === "R$" ? Qa.x.valor : -1;
if (Ra !== Sa) return Sa - Ra;
if (Qa.x.gravidade !== Pa.x.gravidade) return Qa.x.gravidade - Pa.x.gravidade;
return Pa.i - Qa.i;
});
return Oa.slice(0, Na || 4).map(function (Pa) { return Pa.x; });
}
function H(Ma, Na) {
if (Ma.unidade === "R$") return Na.podeFin === false ? "" : d(Ma.valor);
if (Ma.unidade === "dias") return f(Ma.valor, "dia", "dias");
if (Ma.unidade === "un") return String(Ma.valor);
return "";
}
function I(Ma, Na) {
var Oa = function (Ra) {
if (!Ra.itens || !Ra.itens.length) return "";
var Sa = function (Ua) {
if (Ra.itensAcao === "aprovar-medicao") return (Na.podeAprovar && Na.podeMod("medicoes")) ? '<button type="button" class="pn-btn pn-btn-mini pn-btn-p" data-gacao="aprovar-medicao" data-id="' + b(Ua.id) + '">Aprovar</button>' : "";
if (Ra.itensAcao === "pagar-medicao") return (Na.podeFin && Na.podeMod("medicoes")) ? '<button type="button" class="pn-btn pn-btn-mini pn-btn-p" data-gacao="pagar-medicao" data-id="' + b(Ua.id) + '">Registrar pagamento</button>' : "";
if (Ra.itensAcao === "abrir-lancamento") return Na.podeFin ? '<button type="button" class="pn-btn pn-btn-mini" data-gopen="financeiro:' + b(Ua.id) + '">Abrir</button>' : "";
return "";
};
var Ta = Ra.itens.map(function (Ua) {
var Va = Sa(Ua); if (!Va) return "";
return '<li><span class="pn-it-t">' + b(Ua.rotulo) + (Ua.sub ? "<small>, " + b(Ua.sub) + "</small>" : "") + "</span>"
+ (Ua.valor !== null && Ua.valor !== undefined && Na.podeFin ? '<span class="pn-it-v pv-tn">' + b(d(Ua.valor)) + "</span>" : "") + Va + "</li>";
}).join("");
if (!Ta) return "";
return '<ul class="pn-itens">' + Ta + (Ra.n > Ra.itens.length ? '<li class="pn-it-mais">e mais ' + (Ra.n - Ra.itens.length) + " na lista completa</li>" : "") + "</ul>";
};
var Pa = function (Ra) {
var Sa = Na.decisao(Ra), Ta = H(Ra, Na) || '<span class="pn-tag">' + b(Ra.tag || "") + "</span>";
var Ua = Ra.gravidade >= 3 ? "pn-critico" : (Ra.gravidade === 2 ? "pn-atencao" : "pn-info");
return '<li class="pn-decisao ' + Ua + (Ra.adiadoAte ? " pn-adiada" : "") + '"><span class="pn-quanto"><i></i>' + Ta + '</span><span class="pn-oque">' + Sa.titulo + "</span>"
+ '<span class="pn-onde">' + Sa.detalhe + (Sa.acaoTexto ? '<span class="pn-porque-a">' + Sa.acaoTexto + "</span>" : "") + (Ra.adiadoAte ? '<span class="pn-porque-t">Adiado até ' + D(Ra.adiadoAte) + ".</span>" : "") + "</span>"
+ '<span class="pn-acao">' + Na.botao(Ra, Sa.botao) + (Ra.adiadoAte
? '<button class="pn-btn pn-btn-mini" data-gacao="painel-desadiar" data-id="' + b(Ra.chave) + '" title="Trazer de volta para a fila agora">Trazer de volta</button>'
: '<button class="pn-btn pn-btn-mini" data-gacao="painel-adiar" data-id="' + b(Ra.chave) + '" title="Sai da fila por ' + c().DIAS_ADIAR + ' dias e volta sozinho">Adiar ' + c().DIAS_ADIAR + "d</button>") + "</span>" + (Ra.adiadoAte ? "" : Oa(Ra)) + "</li>";
};
var Qa = '<div class="pn-fila-modal" data-modal-largo>';
if (!Ma.decisoes.length) Qa += '<p class="pv-vazio-p">Nenhuma decisão esperando.</p>';
Ma.grupos.forEach(function (Ra) {
Qa += '<details class="pn-grupo"' + (Ra.aberto ? " open" : "") + '><summary><span class="pn-grupo-nome">' + b(Ra.nome) + '</span><span class="pn-grupo-n">' + b(f(Ra.itens.length, "ponto", "pontos")) + (Ra.emJogo > 0 && Na.podeFin ? ", " + b(d(Ra.emJogo)) : "") + "</span></summary><ol>" + Ra.itens.map(Pa).join("") + "</ol></details>";
});
if (Ma.decisoesAdiadas.length) Qa += '<details class="pn-grupo pn-grupo-adiados"><summary><span class="pn-grupo-nome">Adiados</span><span class="pn-grupo-n">' + b(f(Ma.decisoesAdiadas.length, "ponto volta", "pontos voltam")) + " sozinho quando vencer</span></summary><ol>" + Ma.decisoesAdiadas.map(Pa).join("") + "</ol></details>";
return Qa + "</div>";
}
function J(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = Ma.previsao13, Pa = "o que está em aberto, com data de vencimento. É previsão, não caixa. Boletim aprovado entra " + f(Na.metas.prazoReceber, "dia", "dias") + " depois da medição.";
var Qa = "Nada com vencimento nas próximas 13 semanas. Lance as contas a pagar e as receitas previstas com a data de vencimento no Financeiro para ver o caixa projetado.";
var Ra = "";
if (Oa.temVencido) {
var Sa = Oa.vencido;
Ra = '<div class="pv-venc"><div><span class="pv-venc-r">Já venceu e segue em aberto</span><b class="pv-venc-v">' + b(d(Sa.saidas)) + "</b><span class=\"pv-venc-s\">" + b(f(Sa.nS, "conta a pagar", "contas a pagar"))
+ (Sa.nE ? "; mais " + b(d(Sa.entradas)) + " a receber em atraso, que não entram na posição" : "") + "</span></div></div>";
}
if (Oa.vazioTotal) return '<section class="pv-card pv-previsao" aria-labelledby="pv-prev-t">' + W("Previsão de 13 semanas", Pa, "", "pv-prev-t") + t("Nada em aberto com data", Qa, '<button type="button" class="pn-btn pn-btn-p" data-view="financeiro">Abrir o Financeiro</button>') + "</section>";
if (Oa.vazia) return '<section class="pv-card pv-previsao" aria-labelledby="pv-prev-t">' + W("Previsão de 13 semanas", Pa, "", "pv-prev-t") + Ra + '<p class="pv-frase">' + b(Qa) + '</p><button type="button" class="pn-btn pn-btn-p" data-view="financeiro">Abrir o Financeiro</button></section>';
var Ta = [], Ua = Oa.vencido;
if (Oa.temVencido) {
Ta.push({ rot: "Vencido", tipoCol: "vencido", a: Ua.entradas, b: Ua.saidas, linha: Oa.saldoInicial, tip: { t: "Vencido e em aberto", l: [["Receita atrasada", Na.fmtMoeda(Ua.entradas), "var(--graf-a)"], ["Contas a pagar vencidas", Na.fmtMoeda(Ua.saidas), "var(--graf-b)"], ["Posição de partida", Na.fmtMoeda(Oa.saldoInicial), "var(--graf-c)"]], r: "Receita atrasada não entra na posição. Clique: abrir o Financeiro" },
aria: "Vencido: contas a pagar " + d(Ua.saidas) + ", receita atrasada " + d(Ua.entradas) });
}
Oa.semanas.forEach(function (Za) {
Ta.push({ rot: D(Za.ini), a: Za.entradas, b: Za.saidas, linha: Za.posicao, atual: Za.i === 0,
tip: { t: "Semana de " + D(Za.ini) + " a " + D(Za.fim), l: [["Entradas previstas", Na.fmtMoeda(Za.entradas), "var(--graf-a)"], ["Saídas previstas", Na.fmtMoeda(Za.saidas), "var(--graf-b)"], ["Posição ao fim da semana", Na.fmtMoeda(Za.posicao), "var(--graf-c)"]], r: "Clique: abrir o Financeiro e programar o que vence" },
aria: "Semana de " + D(Za.ini) + ": entradas " + d(Za.entradas) + ", saídas " + d(Za.saidas) + ", posição " + d(Za.posicao) });
});
var Va = "Previsão de caixa de 13 semanas: entradas previstas " + d(Oa.entradas) + ", saídas previstas " + d(Oa.saidas) + ", posição ao fim " + d(Oa.posicaoFinal) + ". É previsão do que está em aberto com data, não caixa.";
var Wa = v({ largura: X(Na, 6), colunas: Ta, destino: "financeiro", resumo: Va, altura: 150, gt: function (Za) { return Na.gt(Za.t, Za.l, Za.r); } });
var Xa = B([{ serie: "a", rotulo: "Entradas previstas", forma: "barra", cor: "var(--graf-a)", valor: d(Oa.entradas) }, { serie: "b", rotulo: "Saídas previstas", forma: "barra", cor: "var(--graf-b)", valor: d(Oa.saidas) }, { serie: "c", rotulo: "Posição de caixa", forma: "linha", cor: "var(--graf-c)", valor: d(Oa.posicaoFinal) }]);
var Ya = [];
if (Oa.minimo && Oa.minimo.valor < Oa.saldoHoje) Ya.push("Ponto mais baixo: " + b(d(Oa.minimo.valor)) + " na semana " + (Oa.minimo.semana + 1) + ".");
if (Oa.semData.nE + Oa.semData.nS) Ya.push(b(f(Oa.semData.nE + Oa.semData.nS, "lançamento sem data fica", "lançamentos sem data ficam")) + " de fora: " + b(d(Oa.semData.entradas)) + " a entrar, " + b(d(Oa.semData.saidas)) + " a sair.");
if (Oa.depois.nE + Oa.depois.nS) Ya.push("Depois de 13 semanas: " + b(d(Oa.depois.entradas)) + " a entrar, " + b(d(Oa.depois.saidas)) + " a sair.");
return '<section class="pv-card pv-previsao" aria-labelledby="pv-prev-t">' + W("Previsão de 13 semanas", Pa + " " + Ya.join(" "), "", "pv-prev-t") + '<div class="gt-graf pv-graf-box" data-gt-grafico>' + Wa + Xa + "</div></section>";
}
var K = { andamento: "Em andamento", planejamento: "Planejamento", pausada: "Pausadas", concluida: "Concluídas", todas: "Todas" };
function L(Ma) {
var Na = Ma.prazo || {}, Oa = Ma.avanco, Pa = Na.temDatas ? Math.min(100, Na.prazoPct || 0) : null, Qa = Oa === null || Oa === undefined ? null : Math.min(100, Math.max(0, Oa));
if (Ma.status === "concluida" || Na.entregue) return '<span class="pv-dupla pv-dupla-ok"><span class="pv-dupla-b"><span class="pv-dupla-t"><i class="pv-fis" style="width:100%"></i></span></span><span class="pv-dupla-l">entregue</span></span>';
var Ra = Ma.nome + ": " + (Qa === null ? "sem medição" : "físico " + Oa + "%") + (Pa === null ? ", sem datas" : ", calendário consumido " + (Na.prazoTexto || Pa + "%"));
return '<span class="pv-dupla" role="img" aria-label="' + b(Ra) + '" title="' + b(Ra) + '">'
+ '<span class="pv-dupla-b"><span class="pv-dupla-t pv-dupla-fis"><i class="pv-fis" style="width:' + (Qa === null ? 0 : Qa) + '%"></i></span>'
+ '<span class="pv-dupla-t pv-dupla-pra">' + (Pa === null ? "" : '<i class="pv-pra" style="width:' + Pa + '%"></i>') + "</span>"
+ (Pa === null ? "" : '<b class="pv-hoje" style="left:' + Pa + '%" title="Hoje: ' + b(Na.prazoTexto || Pa + "%") + ' do calendário"></b>') + "</span>"
+ '<span class="pv-dupla-l"><span>físico <b>' + (Qa === null ? "—" : Oa + "%") + "</b></span><span>prazo <b>" + (Pa === null ? "—" : b(Na.prazoTexto || Pa + "%")) + "</b></span></span></span>";
}
function M(Ma) {
var Na = Ma.orcado;
if (!Na || !(Na.previsto > 0)) return '<span class="pv-fraco" title="Sem orçamento vinculado a esta obra: vincule em Obras para comparar o gasto com o orçado">sem orçamento</span>';
var Oa = Na.consumidoPct === null ? 0 : Na.consumidoPct, Pa = Math.min(100, Math.max(0, Oa));
if (Na.gasto < 0) return '<span class="pv-orc" title="' + b("O custo lançado da obra é um crédito (estorno sem a despesa de origem): não há percentual do orçado para mostrar") + '"><b class="pv-tn">crédito</b><small class="pv-orc-s">estorno sem origem</small></span>';
var Qa = Ma.avanco !== null && Ma.avanco !== undefined && Na.consumidoPct !== null && Na.consumidoPct - Ma.avanco >= c().DEFASAGEM_PONTOS;
var Ra = "Gasto " + (Na.gasto ? Number(Na.gasto).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "R$ 0,00") + " de " + Number(Na.previsto).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) + " orçados" + (Ma.avanco !== null && Ma.avanco !== undefined ? ". Medido " + Ma.avanco + "% do escopo" : "");
return '<span class="pv-orc' + (Na.estourou ? " pv-orc-estouro" : (Qa ? " pv-orc-atencao" : "")) + '" title="' + b(Ra) + '"><span class="pv-orc-t"><i style="width:' + Pa + '%"></i></span><b class="pv-tn">' + Oa + "%</b>"
+ (Na.estourou ? '<small class="pv-orc-s">acima do orçado</small>' : (Qa ? '<small class="pv-orc-s">gasto à frente da obra</small>' : "")) + "</span>";
}
function N(Ma, Na) {
if (Ma.margem === null || Ma.margem === undefined) return '<span class="pv-fraco" title="' + (Ma.recebido > 0 ? "Sem custo pago lançado: a margem ainda não existe" : "Sem receita") + '">—</span>';
var Oa = Ma.custoIncompleto && Ma.custoIncompleto.sim;
var Pa = Oa ? "O custo pago é " + Math.round(Ma.custoIncompleto.razao * 100) + "% do recebido: a margem ainda não é confiável" : "Resultado sobre o recebido, acumulado da obra";
return '<span class="pv-margem ' + (Oa ? "pv-fraco" : (Ma.margem >= Na.metas.margem ? "pv-ok" : "pv-ruim")) + '" title="' + b(Pa) + '">' + h(Ma.margem, 1) + "%" + (Oa ? '<i class="pv-selo-mini" aria-label="custo incompleto" title="' + b(Pa) + '">!</i>' : "") + "</span>";
}
function O(Ma, Na, Oa) {
var Pa = (Ma.atencao && Ma.atencao.motivos || []).filter(function (Ua) { return Ua.cod === "vencidas" || Ua.cod === "estouro" || Ua.cod === "sem-diario"; })[0];
var Qa = Ma.desvio || { tom: "neutro", texto: "" }, Ra = Ma.marco || { tom: "neutro", texto: "" };
var Sa = '<th scope="row" class="pv-ob-nome"><button type="button" class="pv-ob-link" data-gopen="obras:' + b(Ma.id) + '" title="' + b(Ma.nome) + '">' + b(Ma.nome) + "</button>" + s(Ma.status) + (Pa ? '<small class="pv-ob-mot">' + b(Pa.texto) + "</small>" : "") + "</th>";
var Ta = function (Ua, Va, Wa) { return '<td class="' + Va + '" data-rotulo="' + b(Ua) + '">' + Wa + "</td>"; };
return '<tr class="pv-ob pv-ob-s-' + b(Ma.status) + '">' + Sa
+ Ta("Físico e prazo", "pv-c-dupla", L(Ma))
+ Ta("Desvio", "pv-c-desv", '<span class="pv-desv pv-desv-' + b(Qa.tom) + '">' + b(Qa.texto) + "</span>")
+ (Oa ? Ta("Contratado", "pv-num", Ma.base > 0 ? '<span title="' + b(Na.fmtMoeda(Ma.base) + (Ma.semContrato ? " (valor cadastrado na obra, sem contrato)" : "")) + '">' + b(d(Ma.base)) + (Ma.semContrato ? '<small class="pv-sc">sem contrato</small>' : "") + "</span>" : '<span class="pv-fraco">—</span>')
+ Ta("Recebido", "pv-num", Ma.recebido > 0 ? '<span title="' + b(Na.fmtMoeda(Ma.recebido)) + '">' + b(d(Ma.recebido)) + "</span>" : '<span class="pv-fraco">nenhum</span>')
+ Ta("Custo pago", "pv-num", Ma.custoPago > 0 ? '<span title="' + b(Na.fmtMoeda(Ma.custoPago)) + '">' + b(d(Ma.custoPago)) + "</span>" : '<span class="pv-fraco">nenhum</span>')
+ Ta("Margem", "pv-num", N(Ma, Na))
+ Ta("Orçado e realizado", "pv-c-orc", M(Ma)) : "")
+ Ta("Próximo marco", "pv-c-marco", '<span class="pv-marco pv-marco-' + b(Ra.tom) + '">' + b(Ra.texto) + "</span>") + "</tr>";
}
function P(Ma, Na, Oa) {
var Pa = Ma.desvio || {}, Qa = Ma.marco || {}, Ra = Na.iniciais(Ma.nome);
var Sa = Na.fotoDe ? Na.fotoDe(Ma) : null, Ta = "";
if (Sa && Sa.ref) { Na.obrasFotos.push({ id: Ma.id, ref: Sa.ref }); if (Sa.origem === "diario" && Sa.data) Ta = "Foto do diário de " + D(Sa.data); }
var Ua = [];
if (Oa && Ma.recebido > 0) Ua.push("<div><dt>Recebido</dt><dd>" + b(d(Ma.recebido)) + "</dd></div>");
if (Oa && Ma.margem !== null && Ma.margem !== undefined) Ua.push("<div><dt>Margem</dt><dd>" + N(Ma, Na) + "</dd></div>");
if (Qa.texto) Ua.push("<div><dt>Marco</dt><dd class=\"pv-marco-" + b(Qa.tom) + '">' + b(Qa.texto) + "</dd></div>");
return '<li class="pv-gc" data-gopen="obras:' + b(Ma.id) + '"><span class="pv-gc-foto" data-pn-foto="' + b(Ma.id) + '" data-credito="' + b(Ta) + '"><span class="pv-gc-ph" aria-hidden="true">' + (Ra ? "<i>" + b(Ra) + "</i>" : "") + "</span></span>"
+ '<div class="pv-gc-c"><div class="pv-gc-topo">' + s(Ma.status) + (Pa.texto ? '<span class="pv-desv pv-desv-' + b(Pa.tom) + '">' + b(Pa.texto) + "</span>" : "") + "</div>"
+ '<button type="button" class="pv-gc-nome" data-gopen="obras:' + b(Ma.id) + '" title="' + b(Ma.nome) + '">' + b(Ma.nome) + "</button>" + L(Ma)
+ (Ua.length ? '<dl class="pv-gc-fatos">' + Ua.join("") + "</dl>" : "") + "</div></li>";
}
function Q(Ma, Na) {
var Oa = Na.obrasEstado || {}, Pa = c().carteiraObras(Ma.obras.todas || [], { aba: Oa.aba, busca: Oa.busca, ordem: Oa.ordem, dir: Oa.dir });
var Qa = !!Na.podeFin, Ra, Sa = Oa.vista === "galeria" ? "galeria" : "tabela";
var Ta = Oa.todas ? 9999 : 6, Ua = 0;
if (Sa === "tabela" && Pa.itens.length > Ta) { Ua = Pa.itens.length - Ta; Pa.itens = Pa.itens.slice(0, Ta); }
if (!Pa.itens.length && !Pa.semMovimento.length) {
var Va = Pa.busca ? 'Nenhuma obra com "' + b(Oa.busca) + '" no nome.' : "Nenhuma obra " + ({ andamento: "em andamento", planejamento: "em planejamento", pausada: "pausada", concluida: "concluída", todas: "" }[Pa.aba] || "") + ".";
Ra = '<div class="pv-vazio pv-vazio-linha"><b>' + Va + "</b><p>" + (Pa.busca ? "Confira a grafia ou limpe a busca." : (Pa.aba !== "todas" && Pa.cont.todas ? "Há " + f(Pa.cont.todas, "obra cadastrada", "obras cadastradas") + ". Veja todas." : "")) + "</p>"
+ (Pa.busca ? '<button type="button" class="pn-btn" data-gacao="painel-obras-limpar">Limpar busca</button>' : (Pa.aba !== "todas" && Pa.cont.todas ? '<button type="button" class="pn-btn pn-btn-p" data-gacao="painel-obras-aba" data-value="todas">Ver todas as obras</button>' : "")) + "</div>";
} else if (Sa === "galeria") {
Ra = '<ul class="pv-galeria">' + Pa.itens.concat(Pa.semMovimento).map(function (ab) { return P(ab, Na, Qa); }).join("") + "</ul>";
} else if (Na.modelo === "c") {
Ra = Ka(Pa, Na, Qa, Ua);
} else {
var Wa = [{ k: "nome", r: "Obra" }, { k: null, r: "Físico e prazo" }, { k: "desvio", r: "Desvio" }]
.concat(Qa ? [{ k: "contratado", r: "Contratado", n: 1 }, { k: "recebido", r: "Recebido", n: 1 }, { k: "custo", r: "Custo pago", n: 1 }, { k: "margem", r: "Margem", n: 1 }, { k: "orcado", r: "Orçado e realizado" }] : [])
.concat([{ k: "marco", r: "Próximo marco" }]);
var Xa = Wa.map(function (ab) {
if (!ab.k) return '<th scope="col" class="pv-th-s">' + b(ab.r) + "</th>";
var bb = Pa.ordem === ab.k, cb = bb ? (Pa.dir === "asc" ? "ascending" : "descending") : "none";
return '<th scope="col" class="' + (ab.n ? "pv-num" : "") + '" aria-sort="' + cb + '"><button type="button" class="pv-th' + (bb ? " on" : "") + '" data-gacao="painel-obras-ordem" data-value="' + ab.k + '" title="Ordenar por ' + b(ab.r.toLowerCase()) + '">' + b(ab.r)
+ '<svg viewBox="0 0 8 12" width="8" height="12" aria-hidden="true"><path d="M4 1 7 4.6H1z" fill="currentColor" opacity="' + (bb && Pa.dir === "asc" ? 1 : 0.35) + '"/><path d="M4 11 1 7.4h6z" fill="currentColor" opacity="' + (bb && Pa.dir === "desc" ? 1 : 0.35) + '"/></svg></button></th>';
}).join("");
var Ya = Pa.itens.map(function (ab) { return O(ab, Na, Qa); }).join("");
var Za = { b: 0, r: 0, c: 0 };
Pa.itens.forEach(function (ab) { Za.b += ab.base || 0; Za.r += ab.recebido || 0; Za.c += ab.custoPago || 0; });
var _a = Qa && Pa.itens.length > 1 ? '<tfoot><tr><th scope="row" colspan="3">Total de ' + f(Pa.itens.length, "obra", "obras") + '</th><td class="pv-num" data-rotulo="Contratado">' + b(d(Za.b)) + '</td><td class="pv-num" data-rotulo="Recebido">' + b(d(Za.r)) + '</td><td class="pv-num" data-rotulo="Custo pago">' + b(d(Za.c)) + '</td><td colspan="3"></td></tr></tfoot>' : "";
Ra = '<div class="pv-tabela-wrap"><table class="pv-tab pv-tab-obras"><caption class="pv-sr">Carteira de obras: físico, prazo, desvio' + (Qa ? ", valores e orçado" : "") + ' e próximo marco</caption><thead><tr>' + Xa + "</tr></thead><tbody>" + Ya + "</tbody>" + _a + "</table></div>";
if (Ua) Ra += '<div class="pv-vertodas"><button type="button" class="pn-ctl" data-gacao="painel-obras-mais">Ver todas as ' + (Pa.itens.length + Ua) + " obras</button></div>";
if (Pa.semMovimento.length) {
Ra += '<details class="pv-semmov"><summary>Mais ' + f(Pa.semMovimento.length, "obra", "obras") + " sem movimento</summary><ul>"
+ Pa.semMovimento.map(function (ab) { return '<li><button type="button" class="pv-ob-link" data-gopen="obras:' + b(ab.id) + '">' + b(ab.nome) + "</button>" + s(ab.status) + "</li>"; }).join("") + "</ul></details>";
}
}
var $a = Pa.busca ? f(Pa.total, "obra encontrada", "obras encontradas") : f(Pa.total, "obra", "obras");
return { html: Ra, ct: $a, aba: Pa.aba, cont: Pa.cont, ordem: Pa.ordem, dir: Pa.dir, vista: Sa };
}
function R(Ma, Na) {
var Oa = !!Na.podeFin;
if (!Ma.obras.total) {
return '<section class="pv-card pv-obras" aria-labelledby="pv-ob-t">' + W("Carteira de obras", "", "", "pv-ob-t")
+ t("Nenhuma obra cadastrada", "Cadastre a primeira obra, ou gere uma a partir de um orçamento aprovado. Com a obra criada, o avanço, o prazo e o caixa dela aparecem aqui.", '<button type="button" class="pn-btn pn-btn-p" data-view="obras">Cadastrar obra</button>') + "</section>";
}
var Pa = Q(Ma, Na), Qa = Na.obrasEstado || {};
var Ra = function (Xa) {
var Ya = Xa === "todas" ? Pa.cont.todas : Pa.cont[Xa], Za = Pa.aba === Xa;
if (!Ya && !Za && Xa !== "andamento" && Xa !== "todas") return "";
return '<button type="button" role="tab" class="pn-seg-b' + (Za ? " on" : "") + '" aria-selected="' + (Za ? "true" : "false") + '" data-gacao="painel-obras-aba" data-value="' + Xa + '">' + b(K[Xa]) + ' <span class="pn-seg-n">' + Ya + "</span></button>";
};
var Sa = function (Xa, Ya) { var Za = Pa.vista === Xa; return '<button type="button" class="pn-seg-b' + (Za ? " on" : "") + '" aria-pressed="' + (Za ? "true" : "false") + '" data-gacao="painel-obras-vista" data-value="' + Xa + '">' + Ya + "</button>"; };
var Ta = '<div class="pn-seg" role="group" aria-label="Como mostrar as obras">' + Sa("tabela", "Tabela") + Sa("galeria", "Galeria") + "</div>";
var Ua = (Oa ? "Valores acumulados desde o início, em regime de caixa. " : "") + (Na.modelo === "c" ? "Progresso físico é o que foi medido; o financeiro é o recebido dividido pelo contratado. Status: atrasada tem prazo vencido sem 100% medido; atenção tem entrega próxima, ritmo lento ou custo acima do orçado." : "Barra de cima: o físico medido; a de baixo, o calendário consumido; a marca é hoje.");
var Va = "";
var Wa = Na.fin && Na.fin.obrasSemOrcamento ? Na.fin.obrasSemOrcamento : 0;
if (Oa && Wa) Va = '<p class="pv-nota">' + b(f(Wa, "obra sem orçamento vinculado fica", "obras sem orçamento vinculado ficam")) + " sem a coluna de orçado. Vincule o orçamento em Obras para comparar o gasto com o previsto.</p>";
return '<section class="pv-card pv-obras" aria-labelledby="pv-ob-t">' + W("Carteira de obras", Ua + (Va ? " " + T(Va) : ""), '<span class="pv-ct" data-pn-ct aria-live="polite">' + b(Pa.ct) + '</span><label class="pn-busca"><span class="pn-busca-r">Buscar obra</span><input type="search" data-pn-busca placeholder="Buscar obra" autocomplete="off" value="' + b(Qa.busca || "") + '"></label>' + Ta, "pv-ob-t")
+ '<div class="pv-obras-corpo" data-pn-corpo>' + Pa.html + "</div></section>";
}
var S = null;
function T(Ma) { return String(Ma == null ? "" : Ma).replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim(); }
function U(Ma, Na, Oa) {
var Pa = T(Na);
if (!Pa || !S || !S.gt) return "";
return '<button type="button" class="pv-info" aria-label="Sobre ' + b(Ma) + '"' + S.gt(Ma, Oa || [], Pa) + ">i</button>";
}
function V(Ma, Na, Oa) { return (Ma && Ma.titulos && Ma.titulos[Na]) || Oa; }
function W(Ma, Na, Oa, Pa) {
if (S && S.cabExtra) Oa = S.cabExtra + (Oa || "");
return '<div class="pv-cab"><div class="pv-cab-t"><h2' + (Pa ? ' id="' + Pa + '"' : "") + ">" + b(Ma) + "</h2>" + U(Ma, Na) + "</div>" + (Oa ? '<div class="pv-cab-d">' + Oa + "</div>" : "") + "</div>";
}
function X(Ma, Na) { return Ma.largura ? Ma.largura(Na) : (Ma.larguraGraf || 560); }
var Y = {
caixaHoje: '<path d="M3 7.5h15a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5zm0 0V6a2 2 0 0 1 2-2h11"/><circle cx="16.2" cy="13.8" r="1.3"/>',
projetado: '<path d="M3 17l5.5-5.5 4 4L21 7"/><path d="M15 7h6v6"/>',
aReceber: '<path d="M4 4v16h16"/><path d="M19 5l-9 9"/><path d="M10 8.5V14h5.5"/>',
aPagar: '<path d="M5 19L19 5"/><path d="M9.5 5H19v9.5"/><path d="M4 20h16"/>',
margem: '<circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/><path d="M18 5.5L6 18.5"/>',
saldoFaturar: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 10h7M8.5 14h7M8.5 17.5h4"/>',
obrasAtivas: '<path d="M3 20V9.5l9-5.5 9 5.5V20"/><path d="M9 20v-6h6v6"/><path d="M3 20h18"/>',
alertas: '<path d="M6 17v-5.5a6 6 0 0 1 12 0V17l1.6 2H4.4z"/><path d="M10 21.5h4"/>',
dash: '<rect x="3" y="3" width="7" height="9" rx="1.2"/><rect x="14" y="3" width="7" height="5" rx="1.2"/><rect x="14" y="12" width="7" height="9" rx="1.2"/><rect x="3" y="16" width="7" height="5" rx="1.2"/>'
};
function Z(Ma) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (Y[Ma] || "") + "</svg>"; }
function _(Ma, Na) {
var Oa = (Ma.resumo || []).map(function (Qa) {
var Ra = F[Qa.destino], Sa = b(Qa.texto);
var Ta = Ra ? '<button type="button" class="pv-fr-t" data-view="' + Ra + '">' + Sa + "</button>" : '<span class="pv-fr-t">' + Sa + "</span>";
return '<li class="pv-fr pv-fr-' + b(Qa.tom) + '"><i aria-hidden="true"></i>' + Ta + "</li>";
}).join("");
var Pa = "";
if (Na.iaOferta) {
Pa = '<div class="pv-ia"><button type="button" class="pn-ctl pv-ia-bt" data-gacao="painel-analisar-ia" title="Manda só números somados (nada de nome de cliente, obra ou fornecedor) e traz uma leitura em texto. Se falhar, vale o resumo ao lado.">Analisar com IA</button>'
+ '<div class="pv-ia-saida" data-pv-ia aria-live="polite"' + (Na.iaTexto ? "" : " hidden") + ">" + (Na.iaTexto ? "<p>" + b(Na.iaTexto) + "</p><small>Leitura da IA sobre números somados. Confira nos blocos abaixo.</small>" : "") + "</div></div>";
}
return '<section class="pv-resumo" aria-labelledby="pv-res-t"><p class="pv-saud" id="pv-res-t">' + (Na.saudacao || "Resumo do dia") + '</p><ul class="pv-frases">' + Oa + "</ul>" + Pa + "</section>";
}
function $(Ma, Na, Oa) {
var Pa = Ma.id === "margem", Qa = Pa ? (Ma.valor === null ? "—" : h(Ma.valor, 1) + "%") : d(Ma.valor);
var Ra = Pa && Ma.custoIncompleto && Ma.custoIncompleto.sim, Sa = Pa && (Ma.valor === null || Ra);
var Ta = "pv-kpi pv-k-" + Ma.id + (Ma.tom === "neg" ? " pv-kpi-neg" : "") + (Sa ? " pv-kpi-fraco" : "");
var Ua = Pa ? [["Margem de caixa", Ma.valor === null ? "sem dado" : h(Ma.valor, 1) + "%"], ["Meta", h(Ma.meta, 0) + "%"]] : [["Valor exato", Oa.fmtMoeda(Ma.valor)]];
if (Ma.vencido) Ua.push(["Vencido", Oa.fmtMoeda(Ma.vencido.valor)]);
var Va = Ma.ir === "medicoes" ? ' data-view="medicoes"' : ' data-gacao="graf-ir" data-destino="financeiro"', Wa = "";
if (Ra) {
var Xa = Ma.custoIncompleto.motivo === "sem-custo" ? "Nenhum custo pago lançado no período." : "O custo pago é " + Math.round(Ma.custoIncompleto.razao * 100) + "% do recebido. Abaixo de 15% a margem ainda não é confiável.";
Wa = '<span class="pv-selo pv-selo-aviso" title="' + b(Xa) + '">custo incompleto</span>';
Ua.push(["Atenção", Xa]);
}
var Ya = "";
if (Ma.vencido) Ya = '<span class="pv-kpi-venc"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 1.2 11 10.5H1z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 4.6v2.8M6 8.8v.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><b>' + b(d(Ma.vencido.valor)) + "</b> " + b(f(Ma.vencido.n, "vencida", "vencidas")) + "</span>";
else if (Ma.sub) Ya = '<span class="pv-kpi-sub">' + b(Ma.sub) + "</span>";
return '<li class="pv-kpi-li"><button type="button" class="' + Ta + '"' + Va + Oa.gt(Ma.rotulo, Ua, Ma.ajuda || "") + ">"
+ '<span class="pv-k-ic" aria-hidden="true">' + Z(Ma.id) + "</span>"
+ '<span class="pv-k-corpo"><span class="pv-kpi-r">' + b(Ma.rotulo) + Wa + '</span><span class="pv-kpi-v">' + b(Qa) + "</span>"
+ (Ma.delta ? '<span class="pv-kpi-d">' + r(Ma.delta) + "</span>" : "") + Ya + "</span>" + p(Ma.spark, Ma.sparkRotulo) + "</button></li>";
}
function aa(Ma, Na) {
if (!Na.podeFin) return "";
if (!Na.temFin) return '<section class="pv-card pv-card-vazio"><h2 class="pv-sr">Indicadores principais</h2>' + t("Sem lançamentos no Financeiro ainda", "Registre uma receita ou uma despesa e o caixa, a previsão e a margem aparecem aqui.", '<button type="button" class="pn-btn pn-btn-p" data-view="financeiro">Abrir o Financeiro</button>') + "</section>";
var Oa = Ma.comparacao;
var Pa = (Oa ? (Oa.existe ? "As variações são em relação " + Oa.rotuloPrep + " (" + D(Oa.ini) + " a " + D(Oa.fim) + "). " : "Não há lançamento pago " + Oa.rotuloPrep + " (" + D(Oa.ini) + " a " + D(Oa.fim) + "): sem variação para mostrar. ") : "Em “desde sempre” não há período para comparar. ")
+ "Setas sem variação: o sistema só guarda o que está em aberto agora, sem histórico.";
return '<section class="pv-kpis-sec" aria-labelledby="pv-kpis-t"><h2 class="pv-sr" id="pv-kpis-t">Indicadores principais</h2><ul class="pv-kpis">' + Ma.kpis.map(function (Qa) { return $(Qa, Ma, Na); }).join("") + "</ul>"
+ '<span class="pv-kpis-info">' + U("Variações dos indicadores", Pa) + "</span></section>";
}
function ba(Ma, Na) {
var Oa = Ma.decisoes || [], Pa = Oa.length;
var Qa = '<div class="pv-fila-cab"><h2 id="pv-fila-t">Precisa de você hoje</h2><p class="pv-sub">' + (Pa ? b(f(Pa, "ponto", "pontos")) + (Ma.emJogo > 0 && Na.podeFin ? ", " + b(d(Ma.emJogo)) + " em jogo" : "") + (Ma.avisosDoSino ? ", inclui " + b(f(Ma.avisosDoSino, "aviso do sino", "avisos do sino")) : "") : "nada pendente") + "</p>"
+ (Pa ? '<button type="button" class="pn-ctl pv-fila-todos" data-gacao="painel-fila-abrir">Ver ' + (Pa > 4 ? "os " + Pa : "todos") + "</button>" : "") + "</div>";
if (!Pa) return '<section class="pv-fila pv-fila-vazia pn-hoje" aria-labelledby="pv-fila-t">' + Qa + '<p class="pv-fila-ok">Nenhuma decisão esperando.</p></section>';
var Ra = G(Oa, 4).map(function (Sa) {
var Ta = Na.decisao(Sa), Ua = H(Sa, Na) || '<span class="pv-fq-tag">' + b(Sa.tag || "") + "</span>";
var Va = Sa.gravidade >= 3 ? "pv-g3" : (Sa.gravidade === 2 ? "pv-g2" : "pv-g1"), Wa = Sa.gravidade >= 3 ? "urgente" : (Sa.gravidade === 2 ? "atenção" : "informação");
return '<li class="pv-fcard ' + Va + '"><span class="pv-fq"><i aria-hidden="true"></i><b>' + Ua + '</b><small class="pv-sr">' + Wa + "</small></span>"
+ '<span class="pv-ft" title="' + b(String(Ta.titulo).replace(/<[^>]*>/g, "")) + '">' + Ta.titulo + "</span>"
+ '<span class="pv-fa">' + Na.botao(Sa, Ta.botao) + "</span></li>";
}).join("");
return '<section class="pv-fila pn-hoje" aria-labelledby="pv-fila-t">' + Qa + '<ol class="pv-fila-lista">' + Ra + "</ol></section>";
}
function ca(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = Ma.caixa.porMes || [], Pa = Ma.caixa, Qa = Pa.cmp, Ra = Oa.length;
var Sa = Na.periodoRotulo + ", mês a mês. A área azul é o que foi recebido; a laranja, o que foi pago. Cada ponto traz o valor; passe o mouse ou toque na coluna para ver o mês inteiro. Variações em relação " + (Qa ? Qa.rotuloPrep : "ao período anterior") + ".";
if (!Ra) return '<section class="pv-card pv-faturamento">' + W(V(Na, "faturamento", "Recebido e pago por mês"), Sa) + t("Sem lançamentos pagos no período", "Quando houver receita ou despesa paga neste período, as áreas aparecem aqui.") + "</section>";
var Ta = Qa && Qa.existe ? Qa.delta : {};
var Ua = function (Za, _a, $a, ab, bb) { return '<li><span class="pv-st-r"><i style="background:' + bb + '"></i>' + Za + '</span><b class="pv-st-v">' + b(d(_a)) + "</b>" + ($a ? r({ pct: $a.pct, dir: $a.dir, bom: ab, rotulo: $a.pct === null || $a.pct === undefined ? "" : "vs. " + Qa.rotuloCurto }) : "") + "</li>"; };
var Va = '<ul class="pv-stats">' + Ua("Recebido", Pa.recebido, Ta.recebido, "alta", "var(--graf-a)") + Ua("Pago", Pa.pago, Ta.pago, "baixa", "var(--graf-b)") + Ua("Resultado", Pa.resultado, Ta.resultado, "alta", "var(--graf-c)") + "</ul>";
var Wa = Oa.map(function (Za) { var _a = C(Za.mes); return { t: _a, l: [["Recebido", Na.fmtMoeda(Za.recebido), "var(--graf-a)"], ["Pago", Na.fmtMoeda(Za.pago), "var(--graf-b)"], ["Resultado do mês", Na.fmtMoeda(Za.recebido - Za.pago)], ["Saldo acumulado", Na.fmtMoeda(Za.saldo), "var(--graf-c)"]], r: "Clique: abrir o Financeiro", aria: _a + ": recebido " + d(Za.recebido) + ", pago " + d(Za.pago) }; });
var Xa = z({ largura: X(Na, 8), altura: 140, rotulosX: Oa.map(function (Za) { return C(Za.mes); }), series: [{ id: "a", cor: "var(--graf-a)", valores: Oa.map(function (Za) { return Za.recebido; }) }, { id: "b", cor: "var(--graf-b)", valores: Oa.map(function (Za) { return Za.pago; }) }], tips: Wa, destino: "financeiro",
resumo: "Recebido e pago por mês: recebido " + d(Pa.recebido) + ", pago " + d(Pa.pago) + ".", gt: function (Za) { return Na.gt(Za.t, Za.l, Za.r); } });
var Ya = B([{ serie: "a", rotulo: "Recebido", forma: "barra", cor: "var(--graf-a)" }, { serie: "b", rotulo: "Pago", forma: "barra", cor: "var(--graf-b)" }]);
return '<section class="pv-card pv-faturamento" aria-labelledby="pv-fat-t">' + W(V(Na, "faturamento", "Recebido e pago por mês"), Sa, Va, "pv-fat-t") + '<div class="gt-graf pv-graf-box" data-gt-grafico>' + Xa + Ya + "</div></section>";
}
function da(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = Ma.caixa.porMes || [], Pa = Ma.caixa, Qa = Pa.porMesComp, Ra = Pa.cmp, Sa = Oa.length;
var Ta = Na.periodoRotulo + ", por mês. Barras no eixo da esquerda: recebido e pago. Linha no eixo da direita: saldo acumulado" + (Qa ? ". Tracejado: o saldo " + (Ra ? Ra.rotuloPrep : "do período de comparação") : "") + ".";
if (!Sa) return '<section class="pv-card pv-fluxo">' + W("Fluxo de caixa e saldo", Ta) + t("Sem lançamentos pagos no período", "Quando houver receita ou despesa paga neste período, as barras e o saldo aparecem aqui.") + "</section>";
var Ua = Oa.map(function (Za, _a) {
var $a = C(Za.mes), ab = Qa && Qa[_a] ? Qa[_a] : null, bb = [["Recebido", Na.fmtMoeda(Za.recebido), "var(--graf-a)"], ["Pago", Na.fmtMoeda(Za.pago), "var(--graf-b)"], ["Resultado do mês", Na.fmtMoeda(Za.recebido - Za.pago)], ["Saldo acumulado", Na.fmtMoeda(Za.saldo), "var(--graf-c)"]];
if (ab) bb.push(["Saldo na comparação (" + C(ab.mes) + ")", Na.fmtMoeda(ab.saldo), "var(--texto-fraco)"]);
return { rot: $a, a: Za.recebido, b: Za.pago, linha: Za.saldo, comp: ab ? ab.saldo : null, atual: _a === Sa - 1, tip: { t: $a, l: bb, r: "Clique: abrir o Financeiro" }, aria: $a + ": recebido " + d(Za.recebido) + ", pago " + d(Za.pago) + ", saldo " + d(Za.saldo) };
});
var Va = Oa[Sa - 1];
var Wa = v({ largura: X(Na, 4), altura: 152, colunas: Ua, destino: "financeiro", resumo: "Fluxo de caixa por mês, " + Sa + (Sa === 1 ? " mês" : " meses") + ": recebido " + d(Pa.recebido) + ", pago " + d(Pa.pago) + ", saldo acumulado ao final " + d(Va.saldo) + ".", gt: function (Za) { return Na.gt(Za.t, Za.l, Za.r); } });
var Xa = B([{ serie: "a", rotulo: "Recebido", forma: "barra", cor: "var(--graf-a)" }, { serie: "b", rotulo: "Pago", forma: "barra", cor: "var(--graf-b)" }, { serie: "c", rotulo: "Saldo", forma: "linha", cor: "var(--graf-c)", valor: d(Va.saldo) }].concat(Qa ? [{ serie: "p", rotulo: "Comparação", forma: "tracejada", cor: "var(--texto-fraco)" }] : []));
var Ya = Pa.custoIncompleto && Pa.custoIncompleto.sim ? " Atenção: o pago cobre só " + Math.round((Pa.custoIncompleto.razao || 0) * 100) + "% do recebido, então o saldo parece mais folgado do que o custo real da obra permite." : "";
return '<section class="pv-card pv-fluxo" aria-labelledby="pv-fluxo-t">' + W("Fluxo de caixa e saldo", Ta + Ya, "", "pv-fluxo-t") + '<div class="gt-graf pv-graf-box" data-gt-grafico>' + Wa + Xa + "</div></section>";
}
function ea(Ma, Na, Oa, Pa) {
return '<div class="pn-seg pv-seg2" role="group" aria-label="Escolher o ranking">' + Pa.map(function (Qa) { var Ra = Oa === Qa[0]; return '<button type="button" class="pn-seg-b' + (Ra ? " on" : "") + '" aria-pressed="' + (Ra ? "true" : "false") + '" data-gacao="' + Ma + '" data-grupo="' + Na + '" data-value="' + Qa[0] + '">' + Qa[1] + "</button>"; }).join("") + "</div>";
}
function fa(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = (Na.top && Na.top.obras) === "custo" ? "custo" : "faturamento";
var Pa = Oa === "custo" ? Ma.porObra.map(function (Sa) { return { id: Sa.id, rotulo: Sa.nome, valor: Sa.valor, cor: "var(--graf-b)" }; }) : (Ma.topFaturamento || []).map(function (Sa) { return { id: Sa.id, rotulo: Sa.nome, valor: Sa.valor, cor: "var(--graf-a)" }; });
var Qa = Oa === "custo" ? "As obras que mais gastaram, em dinheiro pago " + Na.periodoRotulo + ". Clique numa obra para ver só ela no painel." : "As obras que mais receberam, acumulado desde o início (regime de caixa). Clique numa obra para ver só ela no painel.";
var Ra = Pa.length ? A(Pa, { tom: Oa === "custo" ? "laranja" : "verde", gt: Na.gt, rotuloValor: Oa === "custo" ? "Pago no período" : "Recebido (acumulado)", fmtExato: Na.fmtMoeda }) : t(Oa === "custo" ? "Sem despesa paga com obra" : "Nenhuma obra recebeu ainda", "Escolha a obra ao lançar a receita ou a despesa e o ranking aparece aqui.");
return '<section class="pv-card pv-topobras" aria-labelledby="pv-tob-t">' + W("Top 10 obras", Qa, ea("painel-top", "obras", Oa, [["faturamento", "Faturamento"], ["custo", "Custo"]]), "pv-tob-t") + Ra + "</section>";
}
function ga(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = (Na.top && Na.top.desp) === "abertas" ? "abertas" : "pagas", Pa = Ma.topFornecedores || { pagas: [], abertas: [] };
var Qa = (Oa === "abertas" ? Pa.abertas : Pa.pagas).map(function (Ta) { return { rotulo: Ta.rotulo, valor: Ta.valor, cor: Oa === "abertas" ? "var(--graf-d)" : "var(--cat-material)" }; });
var Ra = Oa === "abertas" ? "Os fornecedores (ou descrições) com mais contas ainda em aberto, somando tudo que falta pagar." : "Os fornecedores (ou descrições) que mais receberam em dinheiro pago " + Na.periodoRotulo + ". O nome é o do fornecedor do lançamento; sem ele, a descrição.";
var Sa = Qa.length ? A(Qa, { tom: Oa === "abertas" ? "roxo" : "laranja", gt: Na.gt, rotuloValor: Oa === "abertas" ? "Em aberto" : "Pago no período", fmtExato: Na.fmtMoeda }) : t(Oa === "abertas" ? "Nada em aberto" : "Sem despesa paga no período", "Lance as despesas com o fornecedor e o ranking aparece aqui.");
return '<section class="pv-card pv-topdesp" aria-labelledby="pv-tdp-t">' + W("Top 10 fornecedores e contas", Ra, ea("painel-top", "desp", Oa, [["pagas", "Pagos"], ["abertas", "A pagar"]]), "pv-tdp-t") + Sa + "</section>";
}
function ha(Ma, Na, Oa, Pa) {
var Qa = 48, Ra = 20, Sa = 2 * Math.PI * Qa, Ta = 0, Ua = "", Va = "", Wa = Na > 0 ? Na : 1;
Ma.forEach(function (Ya, Za) {
var _a = Ya.valor / Wa * Sa, $a = Ma.length > 1 ? 2.5 : 0, ab = Math.max(0.6, _a - $a), bb = Math.round(Ya.valor / Wa * 100);
Ua += '<circle class="pv-fatia" cx="70" cy="70" r="' + Qa + '" fill="none" stroke="' + Ya.cor + '" stroke-width="' + Ra + '" stroke-dasharray="' + g(ab, 2) + " " + g(Sa, 2) + '" stroke-dashoffset="' + g(-Ta, 2) + '" transform="rotate(-90 70 70)" data-gt-serie="k' + Za + '" data-gt-k="' + Za + '" tabindex="0" role="img" aria-label="' + b(Ya.rotulo + ": " + d(Ya.valor) + ", " + bb + "%") + '" data-gacao="graf-ir" data-destino="financeiro"'
+ Pa.gt(Ya.rotulo, [["Pago no período", Pa.fmtMoeda(Ya.valor), Ya.cor], ["Parte do total", bb + "%"]], "Clique: abrir o Financeiro") + "/>";
if (bb >= 7) { var cb = (Ta + _a / 2) / Sa * 2 * Math.PI - Math.PI / 2; Va += '<text class="pv-d-pct" data-gt-serie="k' + Za + '" x="' + g(70 + Qa * Math.cos(cb), 1) + '" y="' + g(70 + Qa * Math.sin(cb) + 3.5, 1) + '" text-anchor="middle">' + bb + "%</text>"; }
Ta += _a;
});
var Xa = Ma.map(function (Ya, Za) {
var _a = Math.round(Ya.valor / Wa * 100);
return '<li data-gt-k="' + Za + '"><button type="button" class="pv-dl-b" data-gt-serie-bt="k' + Za + '" aria-pressed="true" title="Mostrar ou esconder: ' + b(Ya.rotulo) + '"><i style="background:' + Ya.cor + '"></i><span class="pv-dl-n">' + b(Ya.rotulo) + '</span><b class="pv-tn">' + b(d(Ya.valor)) + '</b><em class="pv-tn">' + (_a === 0 && Ya.valor > 0 ? "<1" : _a) + "%</em></button></li>";
}).join("");
return '<div class="pv-donut" data-gt-grafico><svg viewBox="0 0 140 140" role="img" aria-label="' + b(Oa.rotulo + " " + Oa.valor + ": " + Ma.map(function (Ya) { return Ya.rotulo + " " + Math.round(Ya.valor / Wa * 100) + "%"; }).join(", ")) + '"><circle cx="70" cy="70" r="' + Qa + '" fill="none" class="pv-trilho-d" stroke-width="' + Ra + '"/>' + Ua + Va
+ (function () { var Ya = String(Oa.valor).split("\u00a0"), Za = Ya.length >= 3 ? Ya[0] + " " + Ya[1] : Oa.valor, _a = (Ya.length >= 3 ? Ya[2] + " " : "") + Oa.rotulo; return '<text class="pv-d-val" x="70" y="68" text-anchor="middle">' + b(Za) + '</text><text class="pv-d-rot" x="70" y="83" text-anchor="middle">' + b(_a) + "</text>"; })() + '</svg><ul class="pv-dl">' + Xa + "</ul></div>";
}
function ia(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = Ma.caixa, Pa = Ma.categorias.map(function (Ra) { return { rotulo: Na.catRotulo(Ra.cat), valor: Ra.valor, cor: Na.catCor(Ra.cat) }; });
if (Pa.length > 6) { var Qa = Pa.slice(5).reduce(function (Ra, Sa) { return Ra + Sa.valor; }, 0); Pa = Pa.slice(0, 5).concat([{ rotulo: "Outras categorias", valor: Qa, cor: "var(--cat-outros)" }]); }
return '<section class="pv-card pv-composicao" aria-labelledby="pv-cat-t">' + W("Despesas por categoria", "Dinheiro pago " + Na.periodoRotulo + ", dividido pela categoria do lançamento. Clique numa fatia para abrir o Financeiro; clique na legenda para esconder uma categoria.", "", "pv-cat-t")
+ (Pa.length ? ha(Pa, Oa.pago, { rotulo: "pago", valor: d(Oa.pago) }, Na) : t("Sem despesa paga no período", "Lance as despesas pagas no Financeiro, com a categoria, e a divisão aparece aqui.")) + "</section>";
}
function ja(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = Na.metas.margem, Pa = Ma.caixa.porMes || [], Qa = Pa.filter(function (_a) { return _a.comDado; }), Ra = Pa.length - Qa.length;
var Sa = [];
if (Qa.some(function (_a) { return _a.incompleto; })) Sa.push("Marcador tracejado com asterisco: custo pago abaixo de 15% do recebido, o número ainda não é margem de verdade e não entra na curva.");
if (Qa.some(function (_a) { return _a.lucratividade === null; })) Sa.push("Mês só com receita ou só com despesa não tem lucratividade para calcular e fica sem ponto.");
if (Ra > 0) Sa.push(f(Ra, "mês sem nenhum lançamento ficou", "meses sem nenhum lançamento ficaram") + " fora do gráfico.");
var Ta = "Resultado sobre o recebido, mês a mês, contra a meta de margem (a faixa verde é a zona acima da meta). " + Sa.join(" ");
if (!Qa.length) return '<section class="pv-card pv-lucro" aria-labelledby="pv-luc-t">' + W(V(Na, "lucro", "Lucratividade por mês"), Ta, "", "pv-luc-t") + t("Nenhum mês com lançamento no período", "Quando houver receita e despesa pagas no mesmo mês, a lucratividade dele aparece aqui.") + "</section>";
var Ua = Qa.map(function (_a) { return (_a.lucratividade !== null && !_a.incompleto) ? _a.lucratividade : null; });
var Va = Qa.map(function (_a) { return (_a.lucratividade !== null && _a.incompleto) ? _a.lucratividade : null; });
var Wa = Qa.map(function (_a) {
var $a = C(_a.mes), ab = _a.lucratividade, bb = [["Recebido", Na.fmtMoeda(_a.recebido), "var(--graf-a)"], ["Pago", Na.fmtMoeda(_a.pago), "var(--graf-b)"]];
if (ab === null) bb.push(["Lucratividade", _a.recebido > 0 ? "sem custo lançado" : "sem receita"]); else { bb.push(["Lucratividade", h(ab, 0) + "%"], ["Meta de margem", Oa + "%"]); if (_a.incompleto) bb.push(["Atenção", "custo pago abaixo de 15% do recebido: o número não é margem de verdade"]); }
return { t: $a, l: bb, r: "", aria: $a + ": " + (ab === null ? "sem custo lançado" : "lucratividade " + ab + "%") };
});
var Xa = function (_a) { return h(_a, 0) + "%"; };
var Ya = z({ largura: X(Na, 6), altura: 152, rotulosX: Qa.map(function (_a) { return C(_a.mes); }), min: Math.min(0, Math.min.apply(null, Qa.map(function (_a) { return _a.lucratividade === null ? 0 : _a.lucratividade; }))),
series: [{ id: "a", cor: "var(--verde)", valores: Ua, fmt: Xa }, { id: "c", cor: "var(--texto-fraco)", valores: Va, area: false, fmt: function (_a) { return Xa(_a) + "*"; } }],
ticks: 5, fmt: function (_a) { return Math.round(_a) + "%"; }, meta: { v: Oa, txt: "meta " + Oa + "%" }, tips: Wa,
resumo: "Lucratividade por mês: " + Qa.map(function (_a) { return C(_a.mes) + " " + (_a.lucratividade === null ? "sem custo lançado" : _a.lucratividade + "%" + (_a.incompleto ? " (custo incompleto)" : "")); }).join(", ") + ". Meta " + Oa + "%.", gt: function (_a) { return Na.gt(_a.t, _a.l, _a.r); } });
var Za = "";
if (Na.modelo === "c") Za = B([{ serie: "a", rotulo: "Lucratividade (resultado ÷ recebido)", forma: "linha", cor: "var(--verde)" }].concat(Va.some(function (_a) { return _a !== null; }) ? [{ serie: "c", rotulo: "Custo incompleto (*)", forma: "tracejada", cor: "var(--texto-fraco)" }] : []));
return '<section class="pv-card pv-lucro" aria-labelledby="pv-luc-t">' + W(V(Na, "lucro", "Lucratividade por mês"), Ta, "", "pv-luc-t") + '<div class="gt-graf pv-graf-box" data-gt-grafico>' + Ya + "</div>" + Za + "</section>";
}
function ka(Ma, Na, Oa, Pa, Qa) { return '<button type="button" class="pv-chipseg' + (Pa ? " on" : "") + '" data-gacao="' + Ma + '" data-value="' + b(Na) + '" aria-pressed="' + (Pa ? "true" : "false") + '"' + (Qa || "") + ">" + b(Oa) + "</button>"; }
function la(Ma, Na) {
var Oa = Na.seg || {};
var Pa = '<section class="pv-seg" aria-label="Filtros do painel">';
Pa += '<div class="pv-seg-g"><span class="pv-seg-t">Período</span><div class="pv-seg-c">' + ["mes", "6m", "ano", "tudo"].map(function (Qa) { return ka("dash-periodo", Qa, { mes: "Este mês", "6m": "6 meses", ano: "Este ano", tudo: "Tudo" }[Qa], Oa.per === Qa); }).join("") + "</div></div>";
if (Na.podeFin) Pa += '<div class="pv-seg-g"><span class="pv-seg-t">Comparar com</span><div class="pv-seg-c">' + ka("dash-cmp", "anterior", "Período anterior", Oa.cmp === "anterior", Oa.cmpOff ? " disabled" : "") + ka("dash-cmp", "ano", "Ano passado", Oa.cmp === "ano", Oa.cmpOff ? " disabled" : "") + "</div></div>";
Pa += '<div class="pv-seg-g pv-seg-obra"><span class="pv-seg-t">Obra</span><div class="pv-seg-c">' + (Oa.obraHtml || "") + "</div></div>";
Pa += '<div class="pv-seg-g"><span class="pv-seg-t">Status das obras</span><div class="pv-seg-c">' + ["todas", "andamento", "planejamento", "pausada", "concluida"].map(function (Qa) { return ka("painel-status", Qa, K[Qa], (Oa.status || "todas") === Qa); }).join("") + "</div></div>";
return Pa + "</section>";
}
function ma(Ma, Na) {
var Oa = Na.topo || {}, Pa = '<span class="mod-ic" aria-hidden="true">' + (Na.icone ? Na.icone("dashboard") : "") + "</span>";
var Qa = '<div class="pn-seg pv-modelo" role="group" aria-label="Modelo do painel">' + [["c", "Executivo claro (padrão)"], ["a", "Modelo A"], ["b", "Modelo B"]].map(function (Za) { var _a = Oa.modelo === Za[0]; return '<button type="button" class="pn-seg-b' + (_a ? " on" : "") + '" aria-pressed="' + (_a ? "true" : "false") + '" data-gacao="painel-modelo" data-value="' + Za[0] + '" title="' + ({ c: "Saudação, seis indicadores, atenção necessária, gráficos e carteira, em fundo claro", a: "Executivo BI com faixa navy", b: "Central escura" })[Za[0]] + '">' + Za[1] + "</button>"; }).join("") + "</div>";
var Ra = '<label class="pn-filtro pv-auto">Auto <select data-gacao="painel-auto" title="Atualiza sozinho a cada N minutos, enquanto o painel está aberto">' + [[0, "desligada"], [1, "1 min"], [5, "5 min"], [10, "10 min"], [30, "30 min"]].map(function (Za) { return '<option value="' + Za[0] + '"' + (Oa.auto === Za[0] ? " selected" : "") + ">" + Za[1] + "</option>"; }).join("") + "</select></label>";
var Sa = '<button type="button" class="pn-ctl pv-bt" data-gacao="painel-expandir" aria-pressed="' + (Oa.tv ? "true" : "false") + '" title="Tela cheia, sem o menu lateral (modo TV). Esc sai.">Expandir</button>';
var Ta = '<button type="button" class="pn-ctl pv-bt" data-gacao="painel-reduzir" aria-pressed="' + (Oa.compacto ? "true" : "false") + '" title="' + (Oa.tv ? "Sai da tela cheia" : "Modo compacto: menos espaço entre os cartões") + '">Reduzir</button>';
var Ua = '<button class="btn" data-gacao="painel-organizar" title="Escolher quais blocos aparecem e em que ordem">Organizar</button>';
var Va = (typeof a.Modulo !== "undefined" && a.Modulo.SEP) || "-";
var Wa = [Qa, Ra, Va, Sa, Ta, Ua, Va, Oa.metasHtml || "", Oa.criarDemoHtml || ""];
var Xa = (typeof a.Modulo !== "undefined" && a.Modulo.mais) ? a.Modulo.mais(Wa) : Wa.filter(function (Za) { return Za && Za !== Va; }).join("");
var Ya = '<div class="pv-acoes">'
+ '<div class="pv-atualiza"><button type="button" class="pv-bt pv-bt-prim" data-gacao="painel-atualizar" title="Recalcula tudo agora">Atualizar</button><span class="pv-atualiz" data-pv-atualiz aria-live="polite">Atualizado às ' + b(Oa.hora || "") + "</span></div>"
+ '<div class="pv-vistas"><button class="btn" data-gacao="painel-imprimir" title="Abre o painel numa janela de impressão; salve como PDF">Relatório</button>' + Xa + "</div></div>";
if (Oa.modelo === "c") return '<header class="pc-cab"><div class="pc-cab-t"><h1>' + b(Oa.titulo || "Painel de Gestão") + '</h1><p class="pc-cab-sub">Aqui está o resumo da sua operação.</p><p class="pc-cab-data">' + b(Oa.dataTxt || "") + (Oa.chipHtml ? " " + Oa.chipHtml : "") + "</p></div>" + Ya + "</header>";
return '<header class="mod-cab pv-topo"><div class="mod-tit">' + Pa + '<div><h1>Painel de Gestão</h1><p class="mod-sub">' + (Oa.subHtml || "") + "</p></div></div>" + Ya + "</header>";
}
function na(Ma, Na) {
if (!Na.podeMod("orcamentos")) return "";
var Oa = Ma.comercial;
if (!Oa || !Oa.temDado) return '<section class="pv-card pv-comercial" aria-labelledby="pv-com-t">' + W("Comercial", "orçamentos e propostas", "", "pv-com-t")
+ t("Nenhum orçamento ainda", "Crie o primeiro orçamento: o funil, o valor médio e a conversão em venda passam a aparecer aqui.", '<button type="button" class="pn-btn pn-btn-p" data-acao="novo">Novo orçamento</button>') + "</section>";
var Pa = Math.max.apply(null, Oa.faixas.map(function (Xa) { return Xa.valor; })) || 1;
var Qa = Oa.faixas.filter(function (Xa) { return Xa.n > 0; }), Ra = Oa.faixas.length - Qa.length;
var Sa = '<ol class="pv-funil">' + Qa.map(function (Xa) {
var Ya = Xa.n ? Math.max(3, Math.round(Xa.valor / Pa * 100)) : 0;
return '<li class="pv-fu pv-fu-' + Xa.id + (Xa.n ? "" : " pv-fu-zero") + '"><span class="pv-fu-n">' + b(Xa.rotulo) + '</span><span class="pv-fu-b"><i style="width:' + Ya + '%"></i></span><b class="pv-tn">' + Xa.n + '</b><span class="pv-fu-v pv-tn">' + (Xa.n ? b(d(Xa.valor)) : "—") + "</span></li>";
}).join("") + "</ol>" + "";
var Ta = Oa.conversao === null ? '<span class="pv-fraco">sem proposta enviada</span>' : h(Oa.conversao, 0) + "%";
var Ua = '<dl class="pv-cstats">'
+ '<div><dt>Carteira</dt><dd class="pv-tn" title="Soma do preço de venda de todos os orçamentos: o mesmo número da tela Orçamentos">' + b(d(Oa.carteira)) + "</dd><small>" + b(f(Oa.total, "orçamento", "orçamentos")) + "</small></div>"
+ '<div><dt>Valor médio</dt><dd class="pv-tn">' + b(d(Oa.medio)) + "</dd><small>por orçamento</small></div>"
+ '<div><dt>Conversão</dt><dd class="pv-tn" title="Propostas aceitas dividido pelas enviadas ao cliente">' + Ta + "</dd><small>" + (Oa.enviadas ? b(Oa.aceitas + " de " + f(Oa.enviadas, "enviada", "enviadas")) : "aceitas de enviadas") + "</small></div>"
+ '<div><dt>Em aberto</dt><dd class="pv-tn">' + b(d(Oa.emAberto.valor)) + "</dd><small>" + b(f(Oa.emAberto.n, "orçamento", "orçamentos")) + "</small></div></dl>";
var Va = Oa.top.length ? '<div class="pv-top"><h3>Maiores em aberto</h3><ol>' + Oa.top.slice(0, 5).map(function (Xa) {
return '<li><button type="button" class="pv-top-i" data-abrir="' + b(Xa.id) + '" title="Abrir o orçamento"><span class="pv-top-n">' + b(Xa.nome || "Sem nome") + (Xa.cliente ? "<small>" + b(Xa.cliente) + "</small>" : "") + '</span><span class="pv-top-s">' + b(Xa.rotuloFaixa) + '</span><b class="pv-tn">' + b(d(Xa.valor)) + "</b></button></li>";
}).join("") + "</ol></div>" : "";
var Wa = Oa.semResposta.length ? b(f(Oa.semResposta.length, "proposta enviada espera", "propostas enviadas esperam")) + " resposta há mais de " + Oa.limiteSemResposta + " dias (" + b(d(Oa.semResposta.reduce(function (Xa, Ya) { return Xa + Ya.valor; }, 0))) + "). Um telefonema resolve mais que uma proposta nova." : "";
return '<section class="pv-card pv-comercial" aria-labelledby="pv-com-t">' + W("Comercial", "Todos os orçamentos da empresa, em qualquer obra. Carteira = soma do preço de venda; conversão = aceitas ÷ enviadas ao cliente. " + Wa, '<button type="button" class="pn-ctl" data-view="orcamentos">Abrir Orçamentos</button>', "pv-com-t")
+ '<div class="pv-com-grade"><div class="pv-com-esq">' + Ua + Sa + "</div>" + Va + "</div></section>";
}
function oa(Ma, Na, Oa, Pa, Qa, Ra, Sa) {
var Ta = 180, Ua = 104, Va = 90, Wa = 90, Xa = 70, Ya = Math.PI * Xa;
var Za = Oa === null || Oa === undefined;
var _a = Za ? 0 : Math.max(0, Math.min(1.5, Oa)) / 1.5;
var $a = Za ? "pv-g-vazio" : (Oa >= 1 ? "pv-g-ok" : (Oa >= 0.7 ? "pv-g-aten" : "pv-g-ruim"));
var ab = "M" + (Va - Xa) + "," + Wa + " A" + Xa + "," + Xa + " 0 0,1 " + (Va + Xa) + "," + Wa;
var bb = Math.PI * (1 - 1 / 1.5), cb = Va + Xa * Math.cos(Math.PI - bb), db = Wa - Xa * Math.sin(Math.PI - bb), eb = Va + (Xa + 11) * Math.cos(Math.PI - bb), fb = Wa - (Xa + 11) * Math.sin(Math.PI - bb);
return '<div class="pv-gauge ' + $a + (Ra ? " pv-g-fraco" : "") + '" data-gacao="graf-ir" data-destino="metas" tabindex="0" role="button"' + Sa.gt(Ma, [["Atingido", Na], ["Meta", Pa]], (Qa ? Qa + ". " : "") + "Clique: ajustar as metas") + '><svg viewBox="0 0 ' + Ta + " " + Ua + '" role="img" aria-label="' + b(Ma + ": " + Na + ", meta " + Pa) + '">'
+ '<path class="pv-g-trilho" d="' + ab + '"/><path class="pv-g-fill" d="' + ab + '" stroke-dasharray="' + g(Ya * _a, 1) + " " + g(Ya + 2, 1) + '"/><line class="pv-g-meta" x1="' + g(cb, 1) + '" y1="' + g(db, 1) + '" x2="' + g(eb, 1) + '" y2="' + g(fb, 1) + '"/>'
+ '<text class="pv-g-val" x="' + Va + '" y="' + (Wa - 8) + '" text-anchor="middle">' + b(Na) + "</text></svg>"
+ '<div class="pv-g-rot">' + b(Ma) + "<span>meta " + b(Pa) + "</span></div></div>";
}
function pa(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = Ma.caixa, Pa = Ma.metas, Qa = [], Ra = [], Sa = Oa.custoIncompleto && Oa.custoIncompleto.sim;
Qa.push(oa("Margem de caixa", Oa.margem === null ? "—" : h(Oa.margem, 1) + "%", Oa.margem === null ? null : Pa.margem.atingido, h(Na.metas.margem, 0) + "%", Sa ? "Custo incompleto: o número ainda não é margem de verdade" : "Resultado de caixa dividido pelo recebido no período", Sa || Oa.margem === null, Na));
if (Pa.recebimento) Qa.push(oa("Recebimento", d(Pa.recebimento.valor), Pa.recebimento.atingido, d(Pa.recebimento.meta), Na.fmtMoeda(Pa.recebimento.metaMes) + " por mês, " + f(Pa.recebimento.meses, "mês", "meses"), false, Na));
else Ra.push('<button type="button" class="pv-chip-meta" data-gacao="dash-metas">Definir meta de recebimento</button>');
if (Pa.ppc.valor !== null) Qa.push(oa("PPC da semana", Pa.ppc.valor + "%", Pa.ppc.atingido, h(Na.metas.ppc, 0) + "%", "Tarefas feitas sobre as comprometidas na semana do Last Planner", false, Na));
return '<section class="pv-card pv-metas" aria-labelledby="pv-met-t">' + W("Metas", "O arco vai até 150% da meta; a marca é a meta. Meta indefinida vira o botão “Definir meta”.", '<button type="button" class="pn-ctl" data-gacao="dash-metas">Ajustar metas</button>', "pv-met-t")
+ '<div class="pv-gauges">' + Qa.join("") + "</div>" + (Ra.length ? '<div class="pv-chips-meta">' + Ra.join("") + "</div>" : "") + "</section>";
}
function qa(Ma, Na) {
var Oa = Ma.agenda, Pa = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
var Qa = { vencimento: "Pagar", entrega: "Entrega da obra", medicao: "Medição", recebimento: "Receber", compra: "Compra", tarefa: "Tarefa" };
var Ra = function (Wa) {
if (Wa.tipo === "vencimento" || Wa.tipo === "recebimento") return !!Na.podeFin;
if (Wa.tipo === "medicao") return Na.podeMod("medicoes");
if (Wa.tipo === "compra") return Na.podeMod("compras");
if (Wa.tipo === "tarefa") return Na.podeMod("tarefas");
return true;
};
var Sa = 0;
var Ta = (Oa.dias || []).map(function (Wa) { var Xa = Wa.eventos.filter(Ra); Sa += Xa.length; return { d: Wa, evs: Xa }; }).filter(function (Wa) { return Wa.evs.length; });
var Ua = Ta.map(function (Wa) {
var Xa = new Date(Wa.d.data + "T00:00:00"), Ya = (Wa.d.hoje ? "Hoje" : Pa[Xa.getDay()]) + " " + Wa.d.data.slice(8, 10);
var Za = Wa.evs.slice(0, 4).map(function (_a) {
var $a = _a.view ? ' data-view="' + b(_a.view) + '"' : "";
var ab = _a.titulo + (_a.obraNome && _a.obraNome !== _a.titulo ? ", " + _a.obraNome : "") + (_a.detalhe ? ", " + _a.detalhe : "");
return '<button type="button" class="pv-ev pv-ev-' + b(_a.tipo) + '"' + $a + ' title="' + b(Qa[_a.tipo] + ": " + ab) + '"><i aria-hidden="true"></i><span class="pv-ev-t"><b>' + b(Qa[_a.tipo] || "") + "</b> " + b(_a.titulo) + "</span>"
+ (_a.valor && Na.podeFin ? '<span class="pv-ev-v pv-tn">' + b(d(_a.valor)) + "</span>" : "") + "</button>";
}).join("") + (Wa.evs.length > 4 ? '<span class="pv-ev-mais">+' + (Wa.evs.length - 4) + " mais</span>" : "");
return '<li class="pv-dia' + (Wa.d.hoje ? " pv-dia-hoje" : "") + '"><span class="pv-dia-r">' + b(Ya) + '</span><div class="pv-dia-e">' + Za + "</div></li>";
});
var Va = [];
if (Na.podeFin && Oa.atrasados && Oa.atrasados.contas.n) Va.push('<button type="button" class="pv-chip pv-chip-alerta" data-view="financeiro"><b>' + b(d(Oa.atrasados.contas.valor)) + "</b> em " + b(f(Oa.atrasados.contas.n, "conta já vencida", "contas já vencidas")) + "</button>");
if (Na.podeMod("tarefas") && Oa.atrasados && Oa.atrasados.tarefas) Va.push('<button type="button" class="pv-chip pv-chip-alerta" data-view="tarefas"><b>' + b(f(Oa.atrasados.tarefas, "tarefa atrasada", "tarefas atrasadas")) + "</b></button>");
if (Na.podeMod("medicoes") && Oa.medicoesAAprovar) Va.push('<button type="button" class="pv-chip pv-chip-aviso" data-view="medicoes"><b>' + b(f(Oa.medicoesAAprovar, "medição", "medições")) + "</b> a aprovar</button>");
return '<section class="pv-card pv-agenda" aria-labelledby="pv-ag-t">' + W("Próximos 7 dias", Sa ? b(f(Sa, "compromisso", "compromissos")) + " com data" : "", "", "pv-ag-t")
+ (Va.length ? '<div class="pv-chips"><span class="pv-chips-r">Já passou ou espera por você</span>' + Va.join("") + "</div>" : "")
+ (Ua.length ? '<ol class="pv-semana">' + Ua.join("") + "</ol>" : '<p class="pv-vazio-linha-t">Nada marcado nos próximos 7 dias.</p>') + "</section>";
}
function ra(Ma, Na) {
var Oa = Ma.operacao, Pa = [], Qa = [], Ra = Na.podeMod;
var Sa = function (Va, Wa, Xa, Ya, Za) { return '<li><button type="button" class="pv-op" ' + Za + '><span class="pv-op-r">' + Va + '</span><b class="pv-op-v pv-tn">' + Wa + "</b>" + (Xa ? '<span class="pv-op-s' + (Ya ? " " + Ya : "") + '">' + Xa + "</span>" : "") + "</button></li>"; };
if (Ra("medicoes")) Pa.push(Sa("Medições a aprovar", Oa.medicoesAAprovar, Oa.aprovadasSemPgto.n ? b(f(Oa.aprovadasSemPgto.n, "aprovada aguarda", "aprovadas aguardam")) + " pagamento" : "", "", 'data-view="medicoes"'));
if (Oa.pendentes && Oa.pendentes.total) {
var Ta = [];
if (Oa.pendentes.medicoes) Ta.push(f(Oa.pendentes.medicoes, "medição", "medições"));
if (Oa.pendentes.compras) Ta.push(f(Oa.pendentes.compras, "pedido", "pedidos"));
if (Oa.pendentes.requisicoes) Ta.push(f(Oa.pendentes.requisicoes, "requisição", "requisições"));
if (Oa.pendentes.producao) Ta.push(Oa.pendentes.producao + " de produção");
var Ua = Oa.pendentes.medicoes ? "medicoes" : (Oa.pendentes.compras ? "compras" : (Oa.pendentes.requisicoes ? "requisicoes" : "producao"));
Pa.push(Sa("Pendentes de aprovação", Oa.pendentes.total, b(Ta.join(", ") + (Ma.filtrado ? ", de todas as obras" : "")), "pv-op-aviso", 'data-view="' + Ua + '"'));
}
if (Ra("compras")) Pa.push(Sa("Compras em aberto", Oa.comprasAbertas, "requisições e pedidos", "", 'data-view="compras"'));
if (Oa.lp) {
Pa.push(Sa("Last Planner, semana", (Oa.lp.ppc === null ? "—" : Math.round(Oa.lp.ppc * 100) + "%") + " <small>PPC</small>", b(Oa.lp.impedida ? f(Oa.lp.impedida, "impedimento", "impedimentos") + ", " + Oa.lp.execucao + " em execução" : Oa.lp.execucao + " em execução, " + f(Oa.lp.liberada, "liberada", "liberadas")), Oa.lp.impedida ? "pv-op-alerta" : "", 'data-view="lastplanner"'));
Qa.push('<details class="pv-detalhe"><summary>Last Planner da semana</summary><div class="pv-detalhe-c"><dl class="pv-fatos">'
+ "<div><dt>PPC</dt><dd class=\"pv-tn" + (Oa.lp.ppc === null ? " pv-fraco" : (Oa.lp.ppc * 100 >= Na.metas.ppc ? " pv-ok" : " pv-ruim")) + '">' + (Oa.lp.ppc === null ? "—" : Math.round(Oa.lp.ppc * 100) + "%") + "</dd></div>"
+ '<div><dt>Feitas e comprometidas</dt><dd class="pv-tn">' + Oa.lp.feitas + " de " + Oa.lp.comprometidas + "</dd></div><div><dt>Em execução</dt><dd class=\"pv-tn\">" + Oa.lp.execucao + "</dd></div><div><dt>Liberadas</dt><dd class=\"pv-tn\">" + Oa.lp.liberada + "</dd></div>"
+ '<div><dt>Impedimentos</dt><dd class="pv-tn' + (Oa.lp.impedida ? " pv-alerta" : " pv-ok") + '">' + Oa.lp.impedida + '</dd></div></dl><button type="button" class="pn-btn" data-view="lastplanner">Abrir o quadro</button></div></details>');
}
if (Oa.tarefas && (Oa.tarefas.afazer || Oa.tarefas.atrasadas)) Pa.push(Sa("Tarefas", Oa.tarefas.afazer + " <small>a fazer</small>", Oa.tarefas.atrasadas ? b(f(Oa.tarefas.atrasadas, "atrasada", "atrasadas")) : "", Oa.tarefas.atrasadas ? "pv-op-alerta" : "", 'data-view="tarefas"'));
if (Ra("rdo")) Pa.push(Sa("Diários (RDO)", Oa.rdos, "", "", 'data-view="rdo"'));
if (Oa.m2) {
Pa.push(Sa("Executado nos diários", b(h(Oa.m2.executado, 0)) + " <small>m²</small>", b(h(Oa.m2.atribuido, 0)) + " m² com dono e aprovados", "", 'data-view="producao"'));
if (Oa.m2.porServico && Oa.m2.porServico.length) Qa.push('<details class="pv-detalhe"><summary>Metragem por serviço</summary><div class="pv-detalhe-c">' + (Na.barH ? Na.barH(Oa.m2.porServico) : "") + (Oa.m2.aviso ? '<p class="pv-nota">' + b(Oa.m2.aviso) + "</p>" : "") + "</div></details>");
}
if (Oa.retencao > 0 && Na.podeFin) Pa.push(Sa("Retenção presa", b(d(Oa.retencao)), "em contratos vivos", "", 'data-gacao="abrir-retencao"'));
if (!Pa.length) return "";
return '<section class="pv-card pv-operacao" aria-labelledby="pv-op-t">' + W("Operação", "Contadores de " + (Na.escopoRotulo || "todas as obras") + ". Last Planner e metragem expandem abaixo.", "", "pv-op-t") + '<ul class="pv-ops" aria-label="Contadores de operação">' + Pa.join("") + "</ul>" + (Qa.length ? '<div class="pv-detalhes">' + Qa.join("") + "</div>" : "") + "</section>";
}
function sa(Ma) {
var Na = [], Oa = 0;
while (Oa < Ma.length) {
var Pa = Ma[Oa];
if (Pa.larg === "meia" && Ma[Oa + 1] && Ma[Oa + 1].larg === "meia") { Na.push({ tipo: "par", itens: [Pa, Ma[Oa + 1]] }); Oa += 2; }
else { Na.push({ tipo: "cheia", itens: [Pa] }); Oa++; }
}
return Na;
}
function ta(Ma, Na, Oa) {
if (!Na || !Na.length) return "";
var Pa = Na.map(function (Sa) { return Sa.id; });
if (Pa.indexOf(Oa) < 0) Oa = Pa[0];
var Qa = Na.map(function (Sa) {
var Ta = Sa.id === Oa;
return '<button type="button" class="pn-seg-b' + (Ta ? " on" : "") + '" aria-pressed="' + (Ta ? "true" : "false") + '" data-gacao="painel-aba" data-grupo="' + b(Ma.id) + '" data-value="' + b(Sa.id) + '">' + b((Ma.rotulos && Ma.rotulos[Sa.id]) || Sa.id) + "</button>";
}).join("");
var Ra = Na.map(function (Sa) { return '<div class="pv-aba-p" data-bloco="' + b(Sa.id) + '"' + (Sa.id === Oa ? "" : " hidden") + ">" + Sa.html + "</div>"; }).join("");
return '<div class="pv-abas-cartao" data-abas="' + b(Ma.id) + '"><div class="pn-seg pv-abas" role="group" aria-label="' + b(Ma.nome) + ': escolher o gráfico">' + Qa + "</div>" + Ra + "</div>";
}
function ua(Ma) { var Na = String(Ma || ""); return /^\d{4}-\d{2}-\d{2}/.test(Na) ? Na.slice(8, 10) + "/" + Na.slice(5, 7) + "/" + Na.slice(0, 4) : ""; }
var va = function (Ma) { return '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + Ma + "</svg>"; };
var wa = {
critico: va('<path d="M8 1.8 15 14H1z"/><path d="M8 6.2v3.6M8 12v.1"/>'),
atencao: va('<circle cx="8" cy="8" r="6.4"/><path d="M8 4.8v4M8 11v.1"/>'),
prazo: va('<circle cx="8" cy="8" r="6.4"/><path d="M8 4.6V8l2.5 1.7"/>')
};
var xa = {
normal: va('<circle cx="8" cy="8" r="6.4"/><path d="M5.2 8.2 7.2 10.2 10.9 6"/>'),
atencao: wa.atencao,
atrasada: wa.critico,
concluida: va('<path d="M3.5 14V2.5"/><path d="M3.5 3h8.5l-2 3 2 3H3.5"/>')
};
var ya = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M4.5 2.5 8 6 4.5 9.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function za(Ma) {
var Na = (Ma.seg && Ma.seg.per) || "6m", Oa = { mes: "Mês", "6m": "6 meses", ano: "Ano", tudo: "Tudo" };
return '<div class="pc-per" role="group" aria-label="Período mostrado neste gráfico">' + ["mes", "6m", "ano", "tudo"].map(function (Pa) {
var Qa = Na === Pa;
return '<button type="button" class="pc-per-b' + (Qa ? " on" : "") + '" data-gacao="dash-periodo" data-value="' + Pa + '" aria-pressed="' + (Qa ? "true" : "false") + '">' + Oa[Pa] + "</button>";
}).join("") + "</div>";
}
function Aa(Ma, Na, Oa) {
var Pa = Ma.tipo === "pct" ? (Ma.valor === null ? "—" : h(Ma.valor, 1) + "%") : (Ma.tipo === "n" ? String(Ma.valor) : d(Ma.valor));
var Qa = Ma.id === "margem", Ra = Qa && Ma.custoIncompleto && Ma.custoIncompleto.sim, Sa = Qa && (Ma.valor === null || Ra);
var Ta = [], Ua = "", Va = "", Wa = "";
if (Ma.tipo === "moeda") Ta.push(["Valor exato", Oa.fmtMoeda(Ma.valor)]);
if (Qa) Ta.push(["Meta", h(Ma.meta, 0) + "%"]);
if (Ma.vencido) Ta.push(["Vencido", Oa.fmtMoeda(Ma.vencido.valor)]);
var Xa = "";
if (Ra) {
var Ya = Ma.custoIncompleto.motivo === "sem-custo" ? "Nenhum custo pago lançado no período." : "O custo pago é " + Math.round(Ma.custoIncompleto.razao * 100) + "% do recebido. Abaixo de 15% a margem ainda não é confiável.";
Xa = '<span class="pv-selo pv-selo-aviso" title="' + b(Ya) + '">custo incompleto</span>';
Ta.push(["Atenção", Ya]);
}
if (Ma.financeiro) {
Ua = Ma.delta ? r(Ma.delta) : '<span class="pc-k-sem">sem comparação no período</span>';
if (Ma.vencido) Va = '<span class="pc-k-venc">' + wa.critico + "<b>" + b(d(Ma.vencido.valor)) + "</b> " + b(f(Ma.vencido.n, "vencida", "vencidas")) + "</span>";
else if (Ma.sub) Va = '<span class="pc-k-sub">' + b(Ma.sub) + "</span>";
} else if (Ma.id === "obrasAtivas") {
Ua = '<span class="pc-k-cmp">de ' + b(f(Ma.de, "obra", "obras")) + " cadastradas</span>";
Va = Ma.atrasadas > 0 ? '<span class="pc-k-venc">' + wa.critico + "<b>" + Ma.atrasadas + "</b> " + (Ma.atrasadas === 1 ? "atrasada" : "atrasadas") + "</span>" : '<span class="pc-k-sub">nenhuma atrasada</span>';
} else {
var Za = [["critico", Ma.critico, Ma.critico === 1 ? "crítico" : "críticos"], ["atencao", Ma.atencao, "atenção"], ["prazo", Ma.prazo, "prazo"]].filter(function (_a) { return _a[1] > 0; });
Ua = Za.length ? '<span class="pc-k-niveis">' + Za.map(function (_a) { return '<span class="pc-k-nv pc-nv-' + _a[0] + '">' + wa[_a[0]] + "<b>" + _a[1] + "</b> " + _a[2] + "</span>"; }).join("") + "</span>" : '<span class="pc-k-cmp">nada esperando você</span>';
}
if (Ma.ir === "fila") Wa = '<button type="button" class="pc-k-ver" data-gacao="painel-fila-abrir">Ver detalhes' + ya + "</button>";
else if (Ma.ir === "financeiro") Wa = '<button type="button" class="pc-k-ver" data-gacao="graf-ir" data-destino="financeiro">Ver detalhes' + ya + "</button>";
else Wa = '<button type="button" class="pc-k-ver" data-view="' + b(Ma.ir) + '">Ver detalhes' + ya + "</button>";
return '<li class="pc-kpi pc-k-' + Ma.id + (Sa ? " pc-kpi-fraco" : "") + (Ma.tom === "neg" ? " pc-kpi-neg" : "") + '"><div class="pc-k-topo"><span class="pc-k-r">' + b(Ma.rotulo) + Xa + "</span>" + U(Ma.rotulo, Ma.ajuda, Ta)
+ '<span class="pc-k-ic" aria-hidden="true">' + Z(Ma.id) + '</span></div><div class="pc-k-v pv-tn" style="--n:' + String(Pa).length + '">' + b(Pa) + '</div><div class="pc-k-t">' + Ua + "</div>" + (Va ? '<div class="pc-k-s">' + Va + "</div>" : "") + Wa + "</li>";
}
function Ba(Ma, Na) {
var Oa = c().cartoesExecutivo(Ma), Pa = [], Qa = "";
Oa.forEach(function (Ta) {
if (Ta.financeiro && !Na.podeFin) return;
if (Ta.financeiro && !Na.temFin) return;
Pa.push(Ta);
});
if (Na.podeFin && !Na.temFin) Qa = '<li class="pc-kpi pc-kpi-vazio"><b>Sem lançamentos no Financeiro ainda</b><p>Registre uma receita ou uma despesa e o caixa, a margem e o que falta receber e pagar aparecem aqui.</p><button type="button" class="pn-btn pn-btn-p" data-view="financeiro">Abrir o Financeiro</button></li>';
var Ra = Ma.comparacao;
var Sa = (Ra ? (Ra.existe ? "As variações são em relação " + Ra.rotuloPrep + " (" + D(Ra.ini) + " a " + D(Ra.fim) + "). " : "Não há lançamento pago " + Ra.rotuloPrep + " (" + D(Ra.ini) + " a " + D(Ra.fim) + "): sem variação para mostrar. ") : "Em “desde sempre” não há período para comparar. ")
+ "Onde não aparece seta, o sistema não guarda histórico para comparar (só o que está em aberto agora).";
return '<section class="pc-kpis-sec" aria-labelledby="pc-kpis-t"><h2 class="pv-sr" id="pc-kpis-t">Indicadores principais</h2><ul class="pc-kpis">' + Qa + Pa.map(function (Ta) { return Aa(Ta, Ma, Na); }).join("") + "</ul>"
+ '<p class="pc-kpis-info">Como as variações são calculadas' + U("Variações dos indicadores", Sa) + "</p></section>";
}
function Ca(Ma, Na) {
var Oa = Ma.x, Pa = Na.decisao(Oa), Qa = H(Oa, Na), Ra = c().NIVEIS_ALERTA[Ma.nivel];
return '<li class="pc-al pc-al-' + Ma.nivel + '"><span class="pc-al-nivel">' + wa[Ma.nivel] + "<b>" + b(Ra.rotulo) + "</b></span>"
+ '<span class="pc-al-corpo"><span class="pc-al-t">' + Pa.titulo + '</span><span class="pc-al-d">' + Pa.detalhe + "</span></span>"
+ '<span class="pc-al-v pv-tn">' + b(Qa) + "</span>"
+ '<span class="pc-al-ac">' + Na.botao(Oa, Pa.botao) + '<button type="button" class="pn-btn pc-al-adiar" data-gacao="painel-adiar" data-id="' + b(Oa.chave) + '" title="Sai da fila por ' + c().DIAS_ADIAR + ' dias e volta sozinho">Adiar ' + c().DIAS_ADIAR + "d</button></span></li>";
}
function Da(Ma, Na) {
var Oa = c().alertasAtencao(Ma), Pa = Oa.length, Qa = (Ma.decisoesAdiadas || []).length;
var Ra = Pa ? b(f(Pa, "ponto espera", "pontos esperam")) + " por você" + (Ma.emJogo > 0 && Na.podeFin ? ", " + b(d(Ma.emJogo)) + " em jogo" : "") : "nada pendente";
var Sa = (Pa || Qa) ? '<button type="button" class="pn-ctl pc-al-todas" data-gacao="painel-fila-abrir">Ver todas (' + Pa + ")</button>" : "";
var Ta = Pa ? '<ol class="pc-alertas">' + Oa.slice(0, 6).map(function (Ua) { return Ca(Ua, Na); }).join("") + "</ol>"
: '<p class="pc-al-vazio">Nenhuma decisão esperando você.' + (Qa ? " " + b(f(Qa, "ponto adiado volta", "pontos adiados voltam")) + " sozinho quando vencer." : "") + "</p>";
return '<section class="pc-card pc-atencao pn-hoje" aria-labelledby="pc-at-t"><div class="pc-sec-cab"><div><h2 id="pc-at-t">Atenção necessária</h2><p class="pc-sec-sub">' + Ra + "</p></div>" + Sa + "</div>" + Ta
+ (Pa > 6 ? '<p class="pc-al-resto">Mostrando as 6 primeiras, de ' + Pa + ".</p>" : "") + "</section>";
}
function Ea(Ma, Na) {
if (!Na.podeFin || !Na.temFin) return "";
var Oa = (Ma.topFaturamento || []).map(function (Ra) { return { id: Ra.id, rotulo: Ra.nome, valor: Ra.valor, cor: "var(--graf-a)" }; });
var Pa = "As obras que mais receberam, acumulado desde o início (regime de caixa). Não muda com o período: o recebido de cada obra é de toda a vida dela. Clique numa obra para ver só ela no painel.";
var Qa = Oa.length ? A(Oa, { tom: "azul", gt: Na.gt, rotuloValor: "Recebido (acumulado)", fmtExato: Na.fmtMoeda }) : t("Nenhuma obra recebeu ainda", "Escolha a obra ao lançar a receita e o ranking aparece aqui.");
return '<section class="pv-card pv-topobras" aria-labelledby="pv-tob-t">' + W("Faturamento por obra", Pa, '<span class="pc-per-fixo">acumulado desde o início</span>', "pv-tob-t") + Qa + "</section>";
}
function Fa(Ma, Na, Oa) {
if (Ma === null || Ma === undefined) return '<span class="pv-fraco" title="' + b(Oa) + '">—</span>';
var Pa = Math.max(0, Math.min(100, Ma)), Qa = Oa.split(".")[0] + ": " + Ma + "%";
return '<span class="pc-barra pc-barra-' + Na + '" role="img" aria-label="' + b(Qa) + '" title="' + b(Qa) + '"><span class="pc-barra-t"><i style="width:' + Pa + '%"></i></span><b class="pv-tn">' + Ma + "%</b></span>";
}
function Ga(Ma) {
var Na = Ma.prazo || {};
if (Ma.status === "concluida" || Na.entregue || Ma.entregue) return '<span class="pc-prazo"><b>Entregue</b></span>';
if (!Na.temDatas) return '<span class="pv-fraco" title="Informe o início e o término da obra para ver o prazo">—</span>';
var Oa = Na.dias, Pa = Oa < 0 ? "vencido há " + f(-Oa, "dia", "dias") : (Oa === 0 ? "vence hoje" : "faltam " + f(Oa, "dia", "dias"));
return '<span class="pc-prazo' + (Oa < 0 ? " pc-prazo-venc" : "") + '"><b class="pv-tn">' + b(ua(Ma.fim)) + '</b><small>' + b(Pa) + (Na.terminoSuspeito ? ", confira a data" : "") + "</small></span>";
}
function Ha(Ma) {
var Na = c().statusCarteira(Ma);
return '<span class="pc-pil pc-pil-' + Na + '">' + xa[Na] + b(c().STATUS_CARTEIRA[Na].rotulo) + "</span>";
}
var Ia = { andamento: "Em andamento", planejamento: "Planejamento", pausada: "Pausada", concluida: "Concluída" };
function Ja(Ma, Na, Oa) {
var Pa = (Ma.atencao && Ma.atencao.motivos || []).filter(function (Ua) { return Ua.cod === "vencidas" || Ua.cod === "estouro" || Ua.cod === "sem-diario"; })[0];
var Qa = function (Ua, Va, Wa) { return '<td class="' + Va + '" data-rotulo="' + b(Ua) + '">' + Wa + "</td>"; };
var Ra = c().progressoFinanceiro(Ma), Sa = c().statusCarteira(Ma);
var Ta = '<th scope="row" class="pc-ob-nome"><button type="button" class="pv-ob-link" data-gopen="obras:' + b(Ma.id) + '" title="' + b(Ma.nome) + '">' + b(Ma.nome) + '</button><small class="pc-ob-cad">' + b(Ia[Ma.status] || Ma.status || "") + "</small>" + (Pa && Sa !== "concluida" ? '<small class="pv-ob-mot">' + b(Pa.texto) + "</small>" : "") + "</th>";
return '<tr class="pv-ob pc-ob pc-ob-' + Sa + '">' + Ta
+ Qa("Progresso físico", "pc-c-bar", Fa(Ma.avanco, "fis", Ma.avanco === null || Ma.avanco === undefined ? "Sem medição lançada: o físico ainda não foi medido" : "Progresso físico medido"))
+ (Oa ? Qa("Progresso financeiro", "pc-c-bar", Fa(Ra.pct, "fin", Ra.semContrato ? "Sem contrato cadastrado: não há valor contratado para comparar com o recebido" : (Ra.acima ? "Recebido acima do valor contratado: confira se falta lançar um aditivo" : "Progresso financeiro (recebido dividido pelo contratado)")) + (Ra.acima ? '<small class="pv-sc">acima do contratado</small>' : "")) : "")
+ Qa("Prazo", "pc-c-prazo", Ga(Ma))
+ (Oa ? Qa("Valor contratado", "pv-num", Ma.contratado > 0 ? '<span title="' + b(Na.fmtMoeda(Ma.contratado)) + '">' + b(d(Ma.contratado)) + "</span>" : (Ma.base > 0 ? '<span title="' + b(Na.fmtMoeda(Ma.base) + " (valor cadastrado na obra, sem contrato)") + '">' + b(d(Ma.base)) + '<small class="pv-sc">sem contrato</small></span>' : '<span class="pv-fraco">—</span>'))
+ Qa("Valor recebido", "pv-num", Ma.recebido > 0 ? '<span title="' + b(Na.fmtMoeda(Ma.recebido)) + '">' + b(d(Ma.recebido)) + "</span>" : '<span class="pv-fraco">nenhum</span>')
+ Qa("Custos", "pv-num", Ma.custoPago > 0 ? '<span title="' + b(Na.fmtMoeda(Ma.custoPago)) + '">' + b(d(Ma.custoPago)) + "</span>" : '<span class="pv-fraco">nenhum</span>')
+ Qa("Margem", "pv-num", N(Ma, Na)) : "")
+ Qa("Status", "pc-c-status", Ha(Ma))
+ Qa("Ação", "pc-c-acao", '<button type="button" class="pn-btn pc-ver" data-gopen="obras:' + b(Ma.id) + '" aria-label="Ver detalhes de ' + b(Ma.nome) + '">Ver detalhes</button>') + "</tr>";
}
function Ka(Ma, Na, Oa, Pa) {
var Qa = [{ k: "nome", r: "Obra" }, { k: "fisico", r: "Progresso físico" }]
.concat(Oa ? [{ k: "financeiro", r: "Progresso financeiro" }] : [])
.concat([{ k: "marco", r: "Prazo" }])
.concat(Oa ? [{ k: "contratado", r: "Valor contratado", n: 1 }, { k: "recebido", r: "Valor recebido", n: 1 }, { k: "custo", r: "Custos", n: 1 }, { k: "margem", r: "Margem", n: 1 }] : [])
.concat([{ k: "status", r: "Status" }, { k: null, r: "Ação" }]);
var Ra = Qa.map(function (Wa) {
if (!Wa.k) return '<th scope="col" class="pc-th-s">' + b(Wa.r) + "</th>";
var Xa = Ma.ordem === Wa.k, Ya = Xa ? (Ma.dir === "asc" ? "ascending" : "descending") : "none";
return '<th scope="col" class="' + (Wa.n ? "pv-num " : "") + 'pc-th-' + Wa.k + '" aria-sort="' + Ya + '"><button type="button" class="pv-th' + (Xa ? " on" : "") + '" data-gacao="painel-obras-ordem" data-value="' + Wa.k + '" title="Ordenar por ' + b(Wa.r.toLowerCase()) + '">' + b(Wa.r)
+ '<svg viewBox="0 0 8 12" width="8" height="12" aria-hidden="true"><path d="M4 1 7 4.6H1z" fill="currentColor" opacity="' + (Xa && Ma.dir === "asc" ? 1 : 0.35) + '"/><path d="M4 11 1 7.4h6z" fill="currentColor" opacity="' + (Xa && Ma.dir === "desc" ? 1 : 0.35) + '"/></svg></button></th>';
}).join("");
var Sa = Ma.itens.map(function (Wa) { return Ja(Wa, Na, Oa); }).join("");
var Ta = { b: 0, r: 0, c: 0 };
Ma.itens.forEach(function (Wa) { Ta.b += (Wa.contratado > 0 ? Wa.contratado : (Wa.base || 0)); Ta.r += Wa.recebido || 0; Ta.c += Wa.custoPago || 0; });
var Ua = Oa && Ma.itens.length > 1 ? '<tfoot><tr><th scope="row" colspan="4">Total de ' + f(Ma.itens.length, "obra", "obras") + '</th><td class="pv-num" data-rotulo="Valor contratado">' + b(d(Ta.b)) + '</td><td class="pv-num" data-rotulo="Valor recebido">' + b(d(Ta.r)) + '</td><td class="pv-num" data-rotulo="Custos">' + b(d(Ta.c)) + '</td><td colspan="3"></td></tr></tfoot>' : "";
var Va = '<div class="pv-tabela-wrap pc-tabela-wrap"><table class="pv-tab pc-tab"><caption class="pv-sr">Carteira de obras: progresso físico e financeiro, prazo' + (Oa ? ", valores, custos e margem" : "") + ', status e ação</caption><thead><tr>' + Ra + "</tr></thead><tbody>" + Sa + "</tbody>" + Ua + "</table></div>";
if (Pa) Va += '<div class="pv-vertodas"><button type="button" class="pn-ctl" data-gacao="painel-obras-mais">Ver todas as ' + (Ma.itens.length + Pa) + " obras</button></div>";
if (Ma.semMovimento.length) {
Va += '<details class="pv-semmov"><summary>Mais ' + f(Ma.semMovimento.length, "obra", "obras") + " sem movimento</summary><ul>"
+ Ma.semMovimento.map(function (Wa) { return '<li><button type="button" class="pv-ob-link" data-gopen="obras:' + b(Wa.id) + '">' + b(Wa.nome) + "</button>" + s(Wa.status) + "</li>"; }).join("") + "</ul></details>";
}
return Va;
}
var La = {
periodoCab: za, tabelaC: Ka,
blocosC: { kpis: function (Ma, Na) { S = Na; return Ba(Ma, Na); }, atencao: function (Ma, Na) { S = Na; return Da(Ma, Na); }, topobras: function (Ma, Na) { var Oa = Object.create(Na); Oa.cabExtra = ""; S = Oa; return Ea(Ma, Oa); } },
abas: ta,
escala: j, colocar: o, retRotulo: l, cruzaLinha: n, graficoBL: v, spark: p, delta: r, agrupar: sa, escolherFila: G,
obrasCorpo: function (Ma, Na) { S = Na; return Q(Ma, Na); }, filaCompleta: I, duplaBarra: L,
topo: ma, segmentadores: la, graficoArea: z, suave: w, topLista: A, icone: Z,
blocos: (function () { var Ma = { resumo: _, kpis: aa, faturamento: ca, composicao: ia, fluxo: da, topobras: fa, topdespesas: ga, obras: R, comercial: na, lucro: ja, previsao: J, metas: pa, agenda: qa, operacao: ra }, Na = {};
Object.keys(Ma).forEach(function (Oa) { Na[Oa] = function (Pa, Qa) { S = Qa; return Ma[Oa](Pa, Qa); }; });
return Na; })(),
fila: function (Ma, Na) { S = Na; return ba(Ma, Na); }
};
a.PainelUI = La;
if (typeof module !== "undefined" && module.exports) module.exports = La;
})(typeof window !== "undefined" ? window : this);
