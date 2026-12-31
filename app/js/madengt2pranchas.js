/*RA:54ff7e62da2aa2220925b6eef48cbc87:126cf0c89c63e4fe9dd1258df40aa7f0*/
(function (a) {
"use strict";
function b(Y, Z) { if (a[Y]) return a[Y]; if (typeof require === "function") { try { return require(Z); } catch (_) { } } return null; }
var c = b("MadEngPranchas", "./madengpranchas.js"), d = c && c._p, e = d && d.I;
var f = "#c00000";
var g = { P: "pilar do perímetro", PO: "pilar de oitão", PC: "pilar de cumeeira", FR: "frechal", BS: "banzo superior da tesoura", BI: "banzo inferior (tirante) da tesoura", PD: "montante da tesoura", DG: "diagonal da tesoura", LB: "linha longitudinal do banzo inferior", DX: "diagonal de madeira do contraventamento das águas", DV: "diagonal de madeira do contraventamento vertical", DP: "diagonal de madeira do painel da parede", T: "terça", CM: "viga de cumeeira", CB: "caibro principal" };
var h = { P: "PL", PO: "PL", PC: "PL", FR: "FR", BS: "BS", BI: "BI", PD: "PD", DG: "DG", T: "TL", CM: "CM", CB: "CB", LB: "LB", DX: "DX", DV: "DV", DP: "DP" };
var i = { PL: "pilar", FR: "frechal", BS: "banzo superior", BI: "banzo inferior", PD: "montante", DG: "diagonal", TL: "terça", CM: "cumeeira", CB: "caibro", LB: "linha do banzo inferior", DX: "diagonal de contraventamento", DV: "diagonal de contraventamento vertical" };
var j = [50, 100];
function k(Y) { return Array.isArray(Y) ? Y : []; }
function l(Y, Z) { var _ = Number(Y); return Y == null || Y === "" || !isFinite(_) ? Z : _; }
function m(Y, Z) { var _ = Math.pow(10, Z == null ? 3 : Z); return Math.round(Y * _) / _; }
function n(Y, Z) { return e.br(Y, Z); }
function o(Y) { var Z = k(Y.fonte && Y.fonte.pecas).filter(function (_) { return /MLC/.test(_.material || ""); })[0]; return Z ? Z.material : "MLC GL24h (EN 14080)"; }
function p(Y) {
var Z = o(Y), _ = [];
if (!Y || !Y.t2) return _;
k(Y.t2.membros).forEach(function ($) {
var aa = Y.secoes && Y.secoes[$.g === "DV" ? "DX" : $.g]; if (!h[$.g] || !aa || !aa.b || !aa.h) return;
var ba = $.p1[0] - $.p0[0], ca = $.p1[1] - $.p0[1], da = $.p1[2] - $.p0[2], ea = Math.sqrt(ba * ba + ca * ca + da * da), fa = Math.sqrt(ca * ca + da * da);
var ga = Y.t2.params.incl, ha = Math.sqrt(1 + ga * ga), ia = $.g === "DX" ? [0, ($.agua === "F" ? -1 : 1) * ga / ha, 1 / ha] : ($.g === "DV" ? [0, 1, 0] : (fa < 1e-6 ? [0, 0, 1] : (fa < 0.3 * ea ? [0, 0, 1] : (Math.abs(da) > 0.9 * ea && /^(P|PO|PC)$/.test($.g) ? [1, 0, 0] : [0, -da / fa * (ca >= 0 ? 1 : -1), Math.abs(ca) / fa]))));
_.push({ id: $.id, g: $.g, marca: $.g, grupo: "Casa T2 — " + g[$.g], descricao: g[$.g].charAt(0).toUpperCase() + g[$.g].slice(1), material: Z, especificacao: "MLC " + (d.classeDe(Z)) + " " + e.cm(aa.b) + "×" + e.cm(aa.h) + " cm",
secao: { tipo: "ret", b: aa.b, h: aa.h }, p0: $.p0, p1: $.p1, up: ia, qtd: 1, comprimento_m: ea, volume_m3: aa.b * aa.h * ea, unidade: "peça", tes: $.tes, agua: $.agua });
});
return _;
}
function q(Y) {
var Z = p(Y), _ = d.desenhaveis(Z), $ = {}, aa = { res: Y, pecasM: Z };
Z.forEach(function (ba) { $[ba.id] = ba; });
_.forEach(function (ba) { var ca = $[ba.id]; ba.g = ca.g; ba.tes = ca.tes; ba.agua = ca.agua; ba.prefixo = h[ca.g]; });
aa.pcs = _; aa.marcas = d.marcar(_);
aa.grupo = function () { var ba = Array.prototype.slice.call(arguments); return _.filter(function (ca) { return ba.indexOf(ca.g) >= 0; }); };
aa.pilares = aa.grupo("P", "PO", "PC");
aa.fitas = k(Y.t2.membros).filter(function (ba) { return ba.g === "FX" || ba.g === "FP" || ba.g === "DP" || ba.g === "TI" || ba.g === "FV"; });
aa.fonteTodos = k(Y.fonte && Y.fonte.pecas);
aa.pend = {}; k(Y.auditoria && Y.auditoria.achados).forEach(function (ba) { if (ba.peca) aa.pend[ba.peca] = ba.mensagem; });
_.forEach(function (ba) { if (!ba.marca) ba.marca = aa.marcas.porId[ba.id]; });
return aa;
}
function r(Y, Z) {
var _ = []; Y.forEach(function ($) { var aa = m($.p0[Z], 3); if (_.indexOf(aa) < 0) _.push(aa); });
_.sort(function ($, aa) { return $ - aa; });
return _.map(function ($, aa) { return { v: $, nome: Z === 0 ? String(aa + 1) : String.fromCharCode(65 + aa) }; });
}
function s(Y, Z) { var _ = Object.keys(Y.reacoes || {}); for (var $ = 0; $ < _.length; $++) if (Y.reacoes[_[$]].mem === Z) return { k: _[$], q: Y.reacoes[_[$]] }; return null; }
function t(Y) { return function (Z) { var _ = Y.incl, $ = Y.b; return Z < 0 ? Y.Hp + _ * Z : (Z > $ ? Y.Hp + _ * ($ - Z) : Y.Hp + _ * Math.min(Z, $ - Z)); }; }
function u(Y, Z, _, $, aa, ba) {
var ca = Y.raioBalao(String(ba)), da = Math.sqrt($ * $ + aa * aa) || 10, ea = Math.atan2(aa, $), fa = [[$, aa]], ga, ha, ia;
for (ha = 0; ha < 5; ha++) for (ga = 0; ga < 12; ga++) { ia = ea + (ga % 2 ? 1 : -1) * Math.ceil(ga / 2) * Math.PI / 6; fa.push([Math.cos(ia) * da * (1 + 0.6 * ha), Math.sin(ia) * da * (1 + 0.6 * ha)]); }
for (ga = 0; ga < fa.length; ga++) {
var ja = Z + fa[ga][0], ka = _ + fa[ga][1], la = Math.sqrt(fa[ga][0] * fa[ga][0] + fa[ga][1] * fa[ga][1]) || 1;
if (!Y.livre([ja - ca, ka - ca, ja + ca, ka + ca], 0.5)) continue;
if (Y.cortaTexto(Z, _, ja - fa[ga][0] / la * ca, ka - fa[ga][1] / la * ca)) continue;
return fa[ga];
}
return fa[0];
}
function v(Y, Z, _, $, aa, ba) {
var ca = u(Y, Z, _, $, aa, ba); $ = ca[0]; aa = ca[1];
var da = Y.raioBalao(String(ba)), ea = Math.sqrt($ * $ + aa * aa) || 1;
Y.linha(Z, _, Z + $ - $ / ea * da, _ + aa - aa / ea * da, "MAD-FINA"); Y.ponto(Z, _, 0.45); Y.balao(Z + $, _ + aa, String(ba), ' data-bal="' + ba + '"');
}
function w(Y, Z, _, $, aa, ba) {
var ca = Y.E.T.cota, da = Math.sqrt(Math.pow(_[0] - Z[0], 2) + Math.pow(_[1] - Z[1], 2)), ea = (_[0] - Z[0]) / da, fa = (_[1] - Z[1]) / da, ga = fa, ha = -ea;
var ia = Math.atan2(fa, ea) * 180 / Math.PI, ja = ea, ka = fa; if (ia > 90.01 || ia < -90.01) { ia = ia > 0 ? ia - 180 : ia + 180; ja = -ea; ka = -fa; }
var la = ka, ma = -ja, na = String(aa).length * ca * 0.62, oa = Math.abs(ia) > 45;
Y.cota(Z[0], Z[1], _[0], _[1], $, "", ba);
var pa = [Z[0] + ga * $, Z[1] + ha * $], qa = [_[0] + ga * $, _[1] + ha * $], ra = [[qa, 1], [pa, -1]], sa = null, ta;
for (ta = 0; ta < 2 && !sa; ta++) {
var ua = ra[ta][0], va = ra[ta][1], wa = [0.8, -(ca + 0.8)];
for (var xa = 0; xa < 2 && !sa; xa++) {
var ya = ua[0] + va * ea * (na / 2 + 1.6) + la * wa[xa], za = ua[1] + va * fa * (na / 2 + 1.6) + ma * wa[xa], Aa = oa ? ca * 0.55 : na / 2, Ba = oa ? na / 2 : ca * 0.55;
if (Y.livre([ya - Aa, za - Ba - (oa ? 0 : ca * 0.2), ya + Aa, za + Ba], 0.25) || (ta === 1 && xa === 1)) sa = { mx: ya, my: za, Q0: ua, sg: va };
}
}
Y.linha(sa.Q0[0] + sa.sg * ea * 1.2, sa.Q0[1] + sa.sg * fa * 1.2, sa.Q0[0] + sa.sg * ea * (na + 2.4), sa.Q0[1] + sa.sg * fa * (na + 2.4), "MET-COTA");
Y.texto(sa.mx, sa.my, String(aa), ca, { al: "C", rot: ia, attr: ba && ba.attrs ? (Array.isArray(ba.attrs) ? ba.attrs[0] : ba.attrs) : "" });
}
function x(Y) { return Y.g === "BS" || Y.g === "T" || Y.g === "CM" || Y.g === "CB" ? "MAD-PRINCIPAL" : "MAD-PECA"; }
function y(Y, Z, _, $, aa) {
aa = aa || {};
var ba = Y.D, ca = ba.E.T, da = d.caixaPontos(Z), ea = _ === "YZ" ? da.y1 - da.y0 : da.x1 - da.x0, fa = _ === "XY" ? da.y1 - da.y0 : da.z1 - da.z0, ga = aa.mx || 34, ha = aa.my || 30, ia = 14;
var ja = e.escolher(aa.escs || [20, 25, 50, 100], function (pa) { var qa = 1000 / pa; return ea * qa + 2 * ga <= $.w && fa * qa + 2 * ha + ia <= $.h; }), ka = 1000 / ja;
var la = $.x + ga + Math.max(0, ($.w - 2 * ga - ea * ka) / 2), ma = $.y + ia + ha, na;
if (_ === "YZ") na = d.planoYZ(ka, la, ma, da.y0, da.z1); else if (_ === "XZ") na = d.planoXZ(ka, la, ma, da.x0, da.z1); else na = d.planoXY(ka, la, ma, da.x0, da.y1);
e.tituloVista(ba, $.x, $.y, aa.titulo, "ESC 1:" + ja);
var oa = d.desenharLista(ba, Y, Z, na, aa.cam || x);
return { f3: na, s: ka, esc0: ja, cx: da, ox: la, oy: ma, itens: oa, W: ea * ka, H: fa * ka };
}
function z(Y) {
var Z = Y.D, _ = Y.d, $ = Y.geo.area, aa = Z.E.T, ba = _.pilares, ca = Y.res;
if (!ba.length) { Z.texto($.x + 10, $.y + 20, "Fonte sem pilares: sem locação, não emitir.", aa.titulo, { cor: f }); return { escala: "INDICADA" }; }
var da = r(ba, 0), ea = r(ba, 1), fa = da[da.length - 1].v - da[0].v, ga = ea[ea.length - 1].v - ea[0].v;
var ha = e.escolher(j, function (Fa) { var Ga = 1000 / Fa; return fa * Ga + 90 <= $.w * 0.54 && ga * Ga + 90 <= $.h * 0.55; }), ia = 1000 / ha, ja = $.x + 40, ka = $.y + 54, la = ea[ea.length - 1].v, ma = d.planoXY(ia, ja, ka, da[0].v, la);
e.tituloVista(Z, $.x + 4, $.y + 2, "PLANTA DE LOCAÇÃO DAS BASES", "ESC 1:" + ha);
var na = ma([da[0].v, la]), oa = ma([da[da.length - 1].v, ea[0].v]), pa = [na[0], na[1], oa[0], oa[1]];
d.eixosEmPlanta(Y, ma, da, ea, pa, 14);
var qa = ca.ligacoes, ra = qa.placaBase.dimensoes_mm[0] / 1000, sa = [];
ba.forEach(function (Fa, Ga) {
var Ha = ma([Fa.p0[0], Fa.p0[1]]), Ia = ra * ia, Ja = Fa.b * ia, Ka = s(ca, Fa.id), La = da.filter(function (Na) { return Math.abs(Na.v - m(Fa.p0[0], 3)) < 1e-6; })[0], Ma = ea.filter(function (Na) { return Math.abs(Na.v - m(Fa.p0[1], 3)) < 1e-6; })[0];
Z.ret(Ha[0] - Ia / 2, Ha[1] - Ia / 2, Ia, Ia, "MAD-ACO", ' data-base="' + Fa.id + '" data-peca="' + e.esc(Fa.id) + '" data-marca="' + e.esc(Fa.marca) + '"');
Z.ret(Ha[0] - Ja / 2, Ha[1] - Ja / 2, Ja, Ja, "MAD-OCULTA");
Z.linha(Ha[0] - Ja * 0.35, Ha[1], Ha[0] + Ja * 0.35, Ha[1], "MAD-ACO"); Z.linha(Ha[0], Ha[1] - Ja * 0.35, Ha[0], Ha[1] + Ja * 0.35, "MAD-ACO");
[-1, 1].forEach(function (Na) { [-1, 1].forEach(function (Oa) { Z.circ(Ha[0] + Na * (ra - 0.1) / 2 * ia, Ha[1] + Oa * (ra - 0.1) / 2 * ia, 0.8, "MAD-LIG"); }); });
Z.texto(Ha[0] + 1.5, Ha[1] - Ia / 2 - 1.3, "BA-" + ("0" + (Ga + 1)).slice(-2), aa.marca, { attr: ' data-rotulo="BA-' + (Ga + 1) + '"' });
Z.texto(Ha[0] + 1.5, Ha[1] + Ia / 2 + aa.marcaDensa * 0.76 + 1.0, (La ? La.nome : "?") + "-" + (Ma ? Ma.nome : "?"), aa.marcaDensa);
sa.push({ ba: "BA-" + ("0" + (Ga + 1)).slice(-2), pc: Fa, rc: Ka, eixo: (La ? La.nome : "?") + "-" + (Ma ? Ma.nome : "?"), x: Fa.p0[0] - da[0].v, y: Fa.p0[1] - ea[0].v });
});
var ta = Math.max(pa[2] + 50, $.x + 270), ua = ($.x + $.w - ta) >= 380 ? 5 : 10, va = $.y + 2;
e.tituloVista(Z, ta, va, "BASE BA-01 (LG01) - PLANTA E ELEVAÇÃO", "ESC 1:" + ua);
var wa = d.basePlanta(Y, Z, ta, va + 22, ua), xa = d.baseElevacao(Y, Z, ta + wa.w + 4, va + 22, ua);
var ya = Math.max(pa[3] + 40, Math.max(va + 22 + wa.h, xa.y1) + 30), za = $.x + 4;
var Aa = e.tituloVista(Z, za, ya, "QUADRO DE REAÇÕES NA FUNDAÇÃO (kN, kN.m) - VALORES DE CÁLCULO", null) + 1;
var Ba = [{ t: "BASE" }, { t: "PILAR" }, { t: "EIXO" }, { t: ["x", "(cm)"] }, { t: ["y", "(cm)"] }, { t: ["N compressão", "máx (kN)"] }, { t: ["N tração", "mín (kN)"] }, { t: ["H", "máx (kN)"] }, { t: ["M", "máx (kN.m)"] }, { t: "OBS.", al: "E" }];
var Ca = sa.map(function (Fa) {
var Ga = Fa.rc ? Fa.rc.q : null, Ha = Fa.rc ? Fa.rc.k : "-";
function Ia(Ja, Ka) { return { t: Ga ? n(Ka, 2) : "-", attr: Ga ? ' data-rN="' + Ha + '|' + Ja + '|' + m(Ka, 2) + '"' : "" }; }
return [{ t: Fa.ba + " (" + Ha + ")", attr: ' data-reacao="' + Ha + '"' }, Fa.pc.id, Fa.eixo, e.cm(Fa.x), e.cm(Fa.y), Ia("Nmax", Ga && Ga.Nmax), Ia("Nmin", Ga && Ga.Nmin), Ia("Hmax", Ga && Ga.Hmax), Ia("Mmax", Ga && Ga.Mmax),
{ t: Ga && Ga.Nmin < 0 ? "ARRANCAMENTO: a fundação resiste à tração (" + d.ponto(Y, "arrancamento", "E01", "Reação de arrancamento (N < 0) em bases do quadro: a fundação (outra empresa) precisa resistir à tração e ancorar os chumbadores", "", "fundação") + ")" : "" }];
});
var Da = Z.tabela(za, ya + Aa, Ba, Ca, { fs: aa.tabela, hl: 5.2 }), Ea = ya + Aa + Da.h + 3;
Z.textos(za, Ea, [
"Valores de CÁLCULO (combinações últimas, NBR 8681), na base de cada pilar; N > 0 compressão, N < 0 arrancamento. Base engastada: o momento M entra no bloco/sapata. A base BA-01 detalhada é a do pilar de maior momento; as demais seguem a mesma ligação (LG01) com a placa de " + Math.round(ra * 1000) + " mm.",
{ t: "Decomposição característica G / Q / vento (a ser pedida pela fundação): o motor devolve só a envoltória de cálculo (" + d.ponto(Y, "reacoes-carac", "E01", "Decomposição característica das reações em G / Q / vento: o motor devolve só a envoltória de cálculo", "reações de cálculo da tabela; a fundação pede a decomposição ao calculista", "RT") + ").", attr: ' data-pend="reacoes-caracteristicas"' },
"Tolerância de locação dos chumbadores e de nível da placa: definir com a fundação (" + d.ponto(Y, "embutimento", "LG01, E01", "Embutimento e sistema químico do chumbador M20, argamassa de nivelamento sob a placa e tolerância de locação dos chumbadores: pela fundação (outra empresa)", "", "fundação") + ")."
], aa.nota * 0.9, { wmax: 560 });
Y.rows = sa;
return { escala: "1:" + ha + " e 1:" + ua };
}
function A(Y) {
var Z = Y.D, _ = Y.d, $ = Z.E.T, aa = Y.geo.area, ba = Y.res, ca = ba.sistema, da = ba.t2.info;
var ea = _.pcs.filter(function (ya) { return ya.g !== "PD" && ya.g !== "DG" && ya.g !== "DP"; }), fa = !_.fitas.some(function (ya) { return ya.g === "FX"; }) && _.pcs.some(function (ya) { return ya.g === "DX"; });
var ga = d.plantaPecas(Y, ea, { tit: "PLANTA DE COBERTURA - " + (ca === "tesoura" ? "TESOURAS, TERÇAS, CUMEEIRA" : "CUMEEIRA PORTANTE, CAIBROS") + ", FRECHAIS E " + (fa ? "CONTRAVENTAMENTO" : "FITA"), fw: 0.64 }), ha = ga.f3;
var ia = { P: 0, PO: 0, PC: 0, FR: 1, T: 2, CM: 3, BS: 2, BI: 3, CB: 2, LB: 3, DX: 3, DV: 3 };
var ja = d.desenharLista(Z, Y, ea.slice().sort(function (ya, za) { return ia[ya.g] - ia[za.g]; }), ha, function (ya) { return ya.g === "BI" || ya.g === "CM" || ya.g === "T" || ya.g === "DX" ? "MAD-PRINCIPAL" : "MAD-PECA"; });
var ka = _.fitas.filter(function (ya) { return ya.g === "FX"; });
ka.forEach(function (ya) { var za = ha(ya.p0), Aa = ha(ya.p1); Z.linha(za[0], za[1], Aa[0], Aa[1], "MAD-FINA", ' data-peca="' + e.esc(ya.id) + '" data-marca="TI-01"'); });
_.fitas.filter(function (ya) { return ya.g === "FV"; }).forEach(function (ya) { var za = ha(ya.p0), Aa = ha(ya.p1); Z.linha(za[0], za[1], Aa[0], Aa[1], "MAD-FINA", ' data-peca="' + e.esc(ya.id) + '" data-marca="TI-03"'); });
d.eixosEmPlanta(Y, ha, r(_.pilares, 0), r(_.pilares, 1).slice(0, 0), ga.caixa, 12);
d.rotular(Y, ja.filter(function (ya) { return ya.pc.g === "T" || ya.pc.g === "CM" || ya.pc.g === "BI" || ya.pc.g === "FR"; }), $.marca, { umaPorMarca: true, raio: 30 });
d.rotular(Y, ja.filter(function (ya) { return ya.pc.g === "BS" || ya.pc.g === "CB" || ya.pc.g === "DX"; }), $.marcaDensa, { umaPorMarca: true, raio: 34 });
d.rotular(Y, ja.filter(function (ya) { return ya.pc.prefixo === "PL"; }), $.marcaDensa, { umaPorMarca: true, raio: 30 });
var la = ka[0];
if (la) { var ma = ha(la.p0), na = ha(la.p1), oa = (ma[0] + na[0]) / 2, pa = (ma[1] + na[1]) / 2, qa = Z.procura([oa, pa - 10], 14, 4, [ga.caixa[0] - 2, ga.caixa[1] - 2, ga.caixa[2] + 2, ga.caixa[3] + 2], { raio: 40 }); if (qa) { Z.texto(qa[0], qa[1], "TI-01", $.marcaDensa, { al: "C", meio: true }); Z.linha(oa, pa, d.tipoChamada(qa, oa, pa)[0], d.tipoChamada(qa, oa, pa)[1], "MAD-FINA"); Z.ponto(oa, pa, 0.4); } }
var ra = aa.x + aa.w * 0.66, sa = aa.y + 18;
var ta = d.legenda(Z, ra, sa, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: (ca === "tesoura" ? "terça TL, cumeeira CM e banzo inferior BI (tirante)" : "cumeeira CM e terça/caibro") }, { tipo: "ret", cam: "MAD-PECA", t: "pilar PL, frechal FR, " + (ca === "tesoura" ? "banzo superior BS" : "caibro CB") },
(fa ? { tipo: "ret", cam: "MAD-PRINCIPAL", t: "diagonal de madeira DX em X nas águas (ver E07); linhas LB no banzo inferior" } : { tipo: "linha", cam: "MAD-FINA", t: "fita metálica em X nas águas, TI-01 (ver E07)" }), { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria (vermelho)" }], $.nota * 0.9);
var ua = sa + ta + 6;
Z.texto(ra, ua + 3, "Inclinação das águas: i = " + d.pct(da.incl) + ", caindo para os beirais (frente -y e fundo +y).", $.nota * 0.95);
Z.seta(ra + 90, ua + 8, 0, 1, 3);
var va = ua + 14, wa = [];
if (ca === "tesoura") wa.push(da.nCol + 1 + " tesouras a cada " + n(da.xs[1] - da.xs[0], 2) + " m (eixos 1 a " + (da.nCol + 1) + "); terças nos nós do banzo superior; elevação da tesoura na folha E04.");
else wa.push("Cumeeira apoiada em " + _.grupo("PC").length + " pilares de cumeeira (vão máx. " + n(ba.t2.params.vMaxPilar, 1) + " m); " + _.grupo("CB").length + " caibros principais; pórtico típico na folha E04; assento deslizante do caibro no frechal (LG-CP3).");
wa.push("Cortes A-A e elevações do oitão e lateral: folha E05.");
va += Z.textos(ra, va, wa, $.nota * 0.9, { wmax: aa.x + aa.w - ra - 3 }) + 2;
var xa = ["PL", "FR", "BS", "BI", "PD", "DG", "TL", "CM", "CB", "DX", "DV", "DP", "LB"].filter(function (ya) { return ea.some(function (za) { return h[za.g] === ya; }); });
d.tabMarcas(Y, ra, va + 4, xa, "QUADRO DE MARCAS DA COBERTURA E DA CASA", 150);
return { escala: "1:" + ga.esc0 };
}
function B(Y) {
var Z = Y.res, _ = Z.t2.info, $ = t(_), aa = _.b, ba = _.dz, ca = _.Hp, da = Z.ligacoesT2.ligacoes, ea = _.tesouraTipo === "howe";
if (Z.sistema === "tesoura" && _.tesouraTipo === "fink") {
var fa = _.dzF, ga = 1.5 * fa, ha = fa, ia = Math.min(2 * fa, aa / 2);
return [
{ n: 1, y: 0, z: ca, cod: "TS-5", t: "Apoio da tesoura no pilar (chapa em T / garfo)", eta: da.tesouraPilar && da.tesouraPilar.eta },
{ n: 2, y: aa / 2, z: $(aa / 2), cod: "TS-1", t: "Nó do banzo superior na cumeeira (chapa interna 8 mm)", eta: da.noBanzoSuperior && da.noBanzoSuperior.eta },
{ n: 3, y: ga, z: ca, cod: "TS-2", t: "Nó do banzo inferior com 3+ barras (BI, escora e tirante; chapa interna + resultante das almas)", eta: Math.max(da.noBanzoInferior ? da.noBanzoInferior.eta : 0, da.noBanzoInferior3 ? da.noBanzoInferior3.eta : 0) },
{ n: 4, y: (ga + ia) / 2, z: (ca + $(ia)) / 2, cod: "TS-3", t: "Tirante tracionado (chapa interna + pinos nas duas pontas; grupo em cada banzo)", eta: da.noPendural && da.noPendural.eta },
{ n: 5, y: (ha + ga) / 2, z: (ca + $(ha)) / 2, cod: "TS-4", t: "Escora comprimida (chapa interna + pinos; banzo com compressão inclinada)", eta: da.noDiagonal && da.noDiagonal.eta },
{ n: 6, y: ha, z: $(ha), cod: "TS-6", t: "Terça sobre o banzo superior (rosca total a 45 gr)", eta: da.tercaTesoura && da.tercaTesoura.eta }];
}
if (Z.sistema === "tesoura") return [
{ n: 1, y: 0, z: ca, cod: "TS-5", t: "Apoio da tesoura no pilar (chapa em T / garfo)", eta: da.tesouraPilar && da.tesouraPilar.eta },
{ n: 2, y: aa / 2, z: $(aa / 2), cod: "TS-1", t: "Nó do banzo superior na cumeeira (chapa interna 8 mm)", eta: da.noBanzoSuperior && da.noBanzoSuperior.eta },
{ n: 3, y: ba, z: ca, cod: "TS-2", t: "Nó do banzo inferior (tirante)", eta: da.noBanzoInferior && da.noBanzoInferior.eta },
{ n: 4, y: ba, z: (ca + $(ba)) / 2, cod: "TS-3", t: ea ? "Montante tracionado (chapa interna + pinos nas duas pontas)" : "Pendural (chapa interna + pinos nas duas pontas)", eta: da.noPendural && da.noPendural.eta },
{ n: 5, y: ba * 1.5, z: (ca + $(ba * (ea ? 1 : 2))) / 2 - 0.0, cod: "TS-4", t: ea ? "Diagonal comprimida (chapa interna + pinos; banzo com compressão inclinada)" : "Diagonal (chapa interna + pinos nas duas pontas)", eta: da.noDiagonal && da.noDiagonal.eta },
{ n: 6, y: ba, z: $(ba), cod: "TS-6", t: "Terça sobre o banzo superior (rosca total a 45 gr)", eta: da.tercaTesoura && da.tercaTesoura.eta }];
return [
{ n: 1, y: aa / 2, z: $(aa / 2) - 0.0, cod: "CP-1", t: "Cumeeira sobre o pilar de cumeeira (chapa em T + garfo)", eta: da.cumeeiraPilar && da.cumeeiraPilar.eta },
{ n: 2, y: aa / 4, z: ($(aa / 2) + ca) / 2, cod: "CP-2", t: "Caibro na cumeeira (rosca total a 45 gr)", eta: da.caibroCumeeira && da.caibroCumeeira.eta },
{ n: 3, y: 0, z: ca, cod: "CP-3", t: "Caibro no frechal (assento deslizante)", eta: da.caibroFrechal && da.caibroFrechal.eta },
{ n: 4, y: aa, z: ca, cod: "CP-4", t: "Frechal sobre o pilar (garfo + pinos)", eta: da.frechalPilar && da.frechalPilar.eta }];
}
function C(Y) {
var Z = Y.D, _ = Y.d, $ = Z.E.T, aa = Y.geo.area, ba = Y.res, ca = ba.sistema, da = ba.t2.info, ea = t(da), fa = da.b, ga = da.Hp, ha = ba.t2.params.baseZ || 0, ia = da.incl;
var ja = da.xs[Math.min(1, da.xs.length - 1)];
if (ca === "cumeeira") { var ka = _.grupo("PC").filter(function (Na) { return Na.p0[0] > 1e-6 && Na.p0[0] < da.a - 1e-6; })[0]; ja = ka ? ka.p0[0] : da.xs[0]; }
function la(Na) { return Math.abs(Na.p0[0] - ja) < 1e-3 && Math.abs(Na.p1[0] - ja) < 1e-3; }
var ma = _.pcs.filter(function (Na) { return (la(Na) && ["P", "PC", "BS", "BI", "PD", "DG", "CB"].indexOf(Na.g) >= 0) || (["T", "CM", "FR"].indexOf(Na.g) >= 0); });
var na = { x: aa.x + 4, y: aa.y + 2, w: aa.w - 8, h: aa.h * 0.62 };
var oa = y(Y, ma, "YZ", na, { titulo: ca === "tesoura" ? "ELEVAÇÃO DA TESOURA TÍPICA (EIXO " + (da.xs.indexOf(ja) + 1) + ") - GEOMETRIA, SEÇÕES E NÓS" : "PÓRTICO TÍPICO DA CUMEEIRA PORTANTE - CORTE NO PILAR DE CUMEEIRA", mx: 46, my: 34, escs: [20, 25, 50, 100] }), pa = oa.f3, qa = oa.oy + oa.H + 40;
var ra = pa([0, oa.cx.y0, oa.cx.z0])[1] + 8, sa = [[-(ba.t2.params.beiral.frente), "bf"], [0, ""], [fa, ""], [fa + ba.t2.params.beiral.fundo, "bb"]];
var ta = sa.map(function (Na) { return [pa([0, Na[0], 0])[0], ra]; }), ua = [e.cm(ba.t2.params.beiral.frente), e.cm(fa), e.cm(ba.t2.params.beiral.fundo)];
Z.cadeia(ta, -7, ua, { semExt: true, offs: [7, -14], attrs: ua.map(function () { return ' data-cota="vao"'; }) });
var va = pa([0, oa.cx.y0, 0])[0] - 8;
Z.cota(va, pa([0, 0, ha])[1], va, pa([0, 0, ga])[1], -6, e.cm(ga - ha), { semExt: true, attrs: ' data-cota="pe-direito"' });
Z.cota(va - 14, pa([0, 0, ha])[1], va - 14, pa([0, 0, ea(fa / 2)])[1], -6, e.cm(ea(fa / 2) - ha), { semExt: true, attrs: ' data-cota="altura-cumeeira"' });
if (ca === "tesoura") {
var wa = []; for (var xa = 0; xa <= 2 * da.nH; xa++) wa.push(xa * da.dz);
if (da.tesouraTipo === "fink") wa = [0].concat(da.zsBIint).concat([fa]);
var ya = pa([0, 0, ea(fa / 2)])[1] - 26, za = wa.map(function (Na) { return [pa([0, Na, 0])[0], ya]; }), Aa = []; for (var Ba = 0; Ba < wa.length - 1; Ba++) Aa.push(e.cm(wa[Ba + 1] - wa[Ba]));
Z.cadeia(za, 6, Aa, { semExt: true, attrs: Aa.map(function () { return ' data-cota="painel"'; }) });
}
d.rotular(Y, oa.itens.filter(function (Na) { return la(Na.pc) || Na.pc.g === "CM" || Na.pc.g === "T" || Na.pc.g === "FR"; }), $.marca, { umaPorMarca: true, raio: 30, raio2: 60 });
Z.nivel(pa([0, oa.cx.y1, 0])[0] + 4, pa([0, 0, ha])[1], "+0,000m", 1, ' data-nivel="1"');
Z.nivel(pa([0, oa.cx.y1, 0])[0] + 4, pa([0, 0, ga])[1], d.nv((ga - ha) * 1000), 1, ' data-nivel="1"');
Z.nivel(pa([0, oa.cx.y1, 0])[0] + 4, pa([0, 0, ea(fa / 2)])[1], d.nv((ea(fa / 2) - ha) * 1000), 1, ' data-nivel="1"');
var Ca = B(Y);
Ca.forEach(function (Na, Oa) { var Pa = pa([0, Na.y, Na.z]); v(Z, Pa[0], Pa[1], (Oa % 2 ? 1 : -1) * 15, -(14 + (Oa % 3) * 5), Na.n); });
Z.texto(na.x + 2, qa - 6, "Inclinação das águas i = " + d.pct(ia) + ". Seções em cm (b x h); comprimentos em cm; nós de 1 a " + Ca.length + " detalhados na folha E06.", $.nota * 0.95);
var Da = aa.x + 4, Ea = qa + 4;
var Fa = e.tituloVista(Z, Da, Ea, "NÓS E LIGAÇÕES DESTA ELEVAÇÃO", null) + 1;
var Ga = Ca.map(function (Na) { return [{ t: String(Na.n), attr: ' data-no="' + Na.n + '"' }, Na.cod, { t: Na.t, al: "E" }, Na.eta == null ? "-" : n(Na.eta, 3)]; });
var Ha = Z.tabela(Da, Ea + Fa, [{ t: "Nº" }, { t: "DETALHE" }, { t: "LIGAÇÃO", al: "E" }, { t: "η" }], Ga, { fs: $.tabela * 0.92, hl: 5 }), Ia = Ea + 2, Ja = aa.x + aa.w * 0.5;
var Ka = ba.secoes;
var La = Object.keys(Ka).filter(function (Na) { return h[Na] && Ka[Na] && Ka[Na].b && _.pcs.some(function (Oa) { return Oa.g === Na; }); }).map(function (Na) { return h[Na] === "PL" ? Na : Na; });
var Ma = ["Seções adotadas (cm): " + La.map(function (Na) { return Na + " " + e.cm(Ka[Na].b) + "x" + e.cm(Ka[Na].h); }).join("; ") + ".", "η máximo por grupo: " + Object.keys(ba.pior || {}).map(function (Na) { return Na + " " + n(ba.pior[Na], 2); }).join("; ") + "."];
if (ca === "tesoura" && da.tesouraTipo === "fink") Ma.push("Tesoura tipo FINK (W): ESCORAS comprimidas (do banzo superior ao inferior, descendo para o centro) e TIRANTES tracionados (do banzo inferior ao superior, subindo para o centro) sob gravidade; sob sucção do vento os sinais se invertem e as duas almas são dimensionadas à tração e à compressão. " + da.nF + " painéis de alma por água (Fink " + (da.nF === 2 ? "simples" : "com " + (da.nF - 1) + " W") + "), banzo inferior em " + da.nBI + " painéis, " + da.kF + " terça(s) por painel de alma (terças dos meios de painel apoiam o BS entre nós); nós do banzo inferior com 3+ barras (BI, escora e tirante). Tesouras de oitão (eixos 1 e " + (da.nCol + 1) + ") têm os pilares de oitão PL sob o banzo inferior.");
else if (ca === "tesoura") Ma.push((da.tesouraTipo === "howe" ? "Tesoura tipo HOWE (diagonais COMPRIMIDAS descendo para o centro e montantes TRACIONADOS sob gravidade)" : "Tesoura tipo Pratt (diagonais tracionadas sob gravidade)") + ": " + (2 * da.nH) + " painéis de " + n(da.dz, 3) + " m na planta; 1 banzo inferior contínuo, 2 banzos superiores, " + (da.tesouraTipo === "howe" ? "montantes" : "pendurais") + " e diagonais com chapa interna de 8 mm. Tesouras de oitão (eixos 1 e " + (da.nCol + 1) + ") têm os pilares de oitão PL sob o banzo inferior.");
else Ma.push("Cumeeira portante: o caibro apoia no frechal por assento deslizante (livre transversalmente: sem empuxo na parede) e na viga de cumeeira com rosca total a 45 gr; viga de cumeeira multiapoiada nos pilares de cumeeira.");
Z.textos(Ja, Ia, Ma, $.nota * 0.95, { wmax: aa.x + aa.w - Ja - 3 });
return { escala: "1:" + oa.esc0 };
}
function D(Y) {
var Z = Y.D, _ = Y.d, $ = Z.E.T, aa = Y.geo.area, ba = Y.res, ca = ba.t2.info, da = t(ca), ea = ca.b, fa = ca.Hp, ga = ba.t2.params.baseZ || 0, ha = ba.t2.params.beiral, ia = ca.a;
var ja = (ca.xs[0] + ca.xs[Math.min(1, ca.xs.length - 1)]) / 2;
var ka = ca.xs[Math.min(1, ca.xs.length - 1)];
function la(Ja) { return Math.abs(Ja.p0[0] - ka) < 1e-3 && Math.abs(Ja.p1[0] - ka) < 1e-3; }
var ma = _.pcs.filter(function (Ja) { return (la(Ja) && ["P", "PC", "BS", "BI", "PD", "DG", "CB"].indexOf(Ja.g) >= 0) || ["T", "CM", "FR"].indexOf(Ja.g) >= 0; });
var na = { x: aa.x + 4, y: aa.y + 2, w: aa.w * 0.44, h: aa.h * 0.5 - 4 };
var oa = y(Y, ma, "YZ", na, { titulo: "CORTE TRANSVERSAL A-A - AS DUAS ÁGUAS, BEIRAIS E NÍVEIS", mx: 40, my: 30, escs: [25, 50, 100], cam: function (Ja) { return la(Ja) && Ja.g !== "T" && Ja.g !== "CM" && Ja.g !== "FR" ? "MAD-OCULTA" : "MAD-CORTE"; } }), pa = oa.f3;
var qa = pa([0, oa.cx.y0, 0])[0] - 8;
Z.cota(qa, pa([0, 0, ga])[1], qa, pa([0, 0, fa])[1], -6, e.cm(fa - ga), { semExt: true, attrs: ' data-cota="pe-direito"' });
var ra = [[-ha.frente, 0], [0, 0], [ea, 0], [ea + ha.fundo, 0]].map(function (Ja) { return [pa([0, Ja[0], 0])[0], pa([0, 0, oa.cx.z0])[1] + 8]; });
Z.cadeia(ra, -7, [e.cm(ha.frente), e.cm(ea), e.cm(ha.fundo)], { semExt: true, offs: [7, -14], attrs: [0, 1, 2].map(function () { return ' data-cota="vao"'; }) });
[[ga, "+0,000m"], [fa, d.nv((fa - ga) * 1000)], [da(ea / 2), d.nv((da(ea / 2) - ga) * 1000)], [da(-ha.frente), d.nv((da(-ha.frente) - ga) * 1000)]].forEach(function (Ja) { Z.nivel(pa([0, oa.cx.y1, 0])[0] + 4, pa([0, 0, Ja[0]])[1], Ja[1], 1, ' data-nivel="1"'); });
var sa = pa([0, -ha.frente, da(-ha.frente)]), ta = pa([0, ea / 2, da(ea / 2)]), ua = pa([0, ea + ha.fundo, da(ea + ha.fundo)]);
Z.linha(sa[0], sa[1], ta[0], ta[1], "MAD-FINA"); Z.linha(ta[0], ta[1], ua[0], ua[1], "MAD-FINA");
d.rotular(Y, oa.itens.filter(function (Ja) { return Ja.pc.g === "T" || Ja.pc.g === "CM" || Ja.pc.g === "FR"; }), $.marca, { umaPorMarca: true, raio: 30, raio2: 60 });
var va = _.pcs.filter(function (Ja) { return Math.abs(Ja.p0[0]) < 1e-3 && Math.abs(Ja.p1[0]) < 1e-3 && ["P", "PO", "PC", "BS", "BI", "PD", "DG", "CB"].indexOf(Ja.g) >= 0; }).concat(_.pcs.filter(function (Ja) { return Ja.g === "CM" || Ja.g === "FR"; }));
var wa = { x: aa.x + 4 + aa.w * 0.46, y: aa.y + 2, w: aa.w * 0.44, h: aa.h * 0.5 - 4 };
var xa = y(Y, va, "YZ", wa, { titulo: "ELEVAÇÃO DO OITÃO (EIXO 1) - PILARES, " + (ba.sistema === "tesoura" ? "TESOURA" : "CAIBROS") + " E CONTRAVENTAMENTO DA PAREDE", mx: 40, my: 30, escs: [25, 50, 100] }), ya = xa.f3;
_.fitas.filter(function (Ja) { return (Ja.g === "FP" || Ja.g === "DP") && Math.abs(Ja.p0[0]) < 1e-3 && Math.abs(Ja.p1[0]) < 1e-3; }).forEach(function (Ja) { var Ka = ya(Ja.p0), La = ya(Ja.p1); Z.linha(Ka[0], Ka[1], La[0], La[1], Ja.g === "DP" ? "MAD-PRINCIPAL" : "MAD-FINA", ' data-peca="' + e.esc(Ja.id) + '" data-marca="' + (Ja.g === "DP" ? (_.marcas.porId[Ja.id] || "DP") : "TI-02") + '"'); });
d.rotular(Y, xa.itens.filter(function (Ja) { return Ja.pc.g !== "PD" && Ja.pc.g !== "DG"; }), $.marcaDensa, { umaPorMarca: true, raio: 30, raio2: 60 });
var za = ya([0, 0.2 * ea, 1.0]); Z.texto(za[0], za[1], _.fitas.some(function (Ja) { return Ja.g === "DP"; }) ? "DP" : "TI-02", $.marcaDensa, { al: "C", meio: true });
var Aa = _.pcs.filter(function (Ja) { return (["P"].indexOf(Ja.g) >= 0 && Math.abs(Ja.p0[1]) < 1e-3) || Ja.g === "FR" && Math.abs(Ja.p0[1]) < 1e-3; });
var Ba = { x: aa.x + 4, y: aa.y + aa.h * 0.5 + 2, w: aa.w * 0.62, h: aa.h * 0.5 - 6 };
var Ca = y(Y, Aa, "XZ", Ba, { titulo: "ELEVAÇÃO LATERAL (FACE -y) - PILARES, FRECHAL E CONTRAVENTAMENTO DA PAREDE", mx: 40, my: 30, escs: [50, 100] }), Da = Ca.f3;
_.fitas.filter(function (Ja) { return (Ja.g === "FP" || Ja.g === "DP") && Math.abs(Ja.p0[1]) < 1e-3 && Math.abs(Ja.p1[1]) < 1e-3; }).forEach(function (Ja) { var Ka = Da(Ja.p0), La = Da(Ja.p1); Z.linha(Ka[0], Ka[1], La[0], La[1], Ja.g === "DP" ? "MAD-PRINCIPAL" : "MAD-FINA", ' data-peca="' + e.esc(Ja.id) + '" data-marca="' + (Ja.g === "DP" ? (_.marcas.porId[Ja.id] || "DP") : "TI-02") + '"'); });
var Ea = Da([-ha.esq, 0, da(0)]), Fa = Da([ia + ha.dir, 0, da(0)]); Z.linha(Ea[0], Ea[1], Fa[0], Fa[1], "MAD-FINA");
d.rotular(Y, Ca.itens, $.marcaDensa, { umaPorMarca: true, raio: 30, raio2: 60 });
var Ga = ca.xs; Z.cadeia(Ga.map(function (Ja) { return [Da([Ja, 0, 0])[0], Da([0, 0, Ca.cx.z0])[1] + 8]; }), 7, Ga.slice(1).map(function (Ja, Ka) { return e.cm(Ja - Ga[Ka]); }), { semExt: true, attrs: Ga.slice(1).map(function () { return ' data-cota="eixos-x"'; }) });
var Ha = aa.x + aa.w * 0.66, Ia = aa.y + aa.h * 0.5 + 6;
Z.textos(Ha, Ia, ["Níveis relativos ao piso acabado da base (+0,000 = cota " + n(ga, 3) + " do modelo).", "Telhado de duas águas, inclinação i = " + d.pct(ca.incl) + "; beirais " + [ha.frente, ha.fundo, ha.esq, ha.dir].map(function (Ja) { return e.cm(Ja); }).join("/") + " cm (frente/fundo/esq./dir.).",
"Corte A-A passa entre os eixos 1 e 2: terças, cumeeira e frechais cortados; o pórtico do eixo 2 ao fundo, em tracejado.", "Contraventamento das paredes (mínimo de 2 painéis por fachada): diagonais de madeira DP em X (folha E07)" + (ba.t2.membros.some(function (Ja) { return Ja.g === "FP"; }) ? "; fita TI-02 com tensor" : "") + "."], $.nota * 0.95, { wmax: aa.x + aa.w - Ha - 3 });
return { escala: "1:" + oa.esc0 + " e 1:" + Ca.esc0 };
}
function E(Y, Z, _, $) {
var aa = Z.centroGrupo || {}, ba = Z.nc > 1 ? 2 * (aa.a || 0) * 1000 : null, ca = _.h * 1000, da = ba == null ? ca / 2 : (ca - ba) / 2;
return { nome: Y, d: Z.d * 1000, a1: Z.nr > 1 ? Z.a1 * 1000 : null, a2: ba, a3: Z.a3 * 1000, a3c: Z.a3 * 1000, a4t: da, a4c: da, alfa: Z.alfa == null ? Math.PI / 2 : Z.alfa, n: Z.n, nc: Z.nc, nr: Z.nr, eta: Z.eta, ok: Z.ok !== false, quem: $ };
}
function F(Y, Z, _) {
var $ = (Y.res && Y.res.reacoes) || {}, aa = 0, ba = 0, ca = _.F_d || 0, da = Math.sqrt(ca * ca + aa * aa);
Object.keys($).forEach(function (ea) { var fa = $[ea]; if (fa && fa.grupo === Z.g) { aa = Math.max(aa, fa.HmaxEq != null ? fa.HmaxEq : (fa.Hmax || 0)); ba = Math.max(ba, fa.Nmax || 0); } });
da = Math.sqrt(ca * ca + aa * aa);
if (!(aa > 0)) return "Esforço de cálculo no nó: F = " + n(_.F_d, 1) + " kN" + (_.F_eq ? " (equivalente de madeira " + n(_.F_eq, 1) + " kN)" : "");
return "Esforço de cálculo no nó: " + (ca > 0.01 ? "sucção (tração) F = " + n(ca, 1) + " kN" : "sem sucção (o nó só comprime)") + "; reação horizontal H = " + n(aa, 1) + " kN nos " + _.pinos.n + " pinos (pino mais carregado " + n(_.pinos.Fmax, 2) + " kN); esforço na chapa = " + n(da, 1) + " kN; compressão por contato N = " + n(ba, 1) + " kN (verificada perpendicular à fibra)";
}
function G(Y, Z) {
var _ = Y.res, $ = _.ligacoesT2.ligacoes[Z.chave], aa = $.pinos, ba = $.chapa, ca = _.secoes[Z.g], da = Math.round(aa.d * 1000), ea = aa.nc, fa = aa.nr, ga = Math.round(aa.a1 * 1000), ha = Math.round(aa.a3 * 1000),
ia = ea > 1 ? Math.round(2 * aa.centroGrupo.a * 1000) : 0, ja = Math.round(ca.b * 1000), ka = Math.round(ca.h * 1000), la = ba.t_mm, ma = ba.largura_mm, na = Math.round(aa.comprimento * 1000), oa = E(Z.cod + " " + Z.quem, aa, ca, Z.quem);
var pa = d.ponto(Y, "furos-aco", "LG01, E06", "Folga dos furos nas chapas (Ø do furo = d + folga do fabricante)", "d + 1 mm nos furos dos pinos (Ø17 para Ø16)", "fabricante");
var qa = d.ponto(Y, "lamela", "E06", "Espessura de lamela da ficha do fabricante (lamela desenhada com " + d.LAM + " mm)", d.LAM + " mm ilustrativa", "fabricante");
var ra = d.ponto(Y, "geo-" + Z.chave, Z.cod + ", E06", "Posição do grupo de pinos em relação ao nó (excentricidade) e comprimento da chapa: o cálculo dá o grupo (n, a1, a3) e a largura da chapa; o contorno exato da chapa é do detalhamento de oficina", "chapa " + ma + " x " + na + " mm, pinos centrados na barra", "RT/fabricante");
var sa = []; for (var ta = 0; ta < ea; ta++) sa.push((ta - (ea - 1) / 2) * ia);
var ua = []; for (var va = 0; va < fa; va++) ua.push(ha + va * ga);
function wa(Ja, Ka, La, Ma) {
var Na = Math.round(Ja.d * 1000), Oa = Ja.nc, Pa = Ja.nr, Qa = Math.round(Ja.a1 * 1000), Ra = Math.round(Ja.a3 * 1000), Sa = Oa > 1 ? Math.round(2 * Ja.centroGrupo.a * 1000) : 0, Ta = Math.round(Ka.h * 1000), Ua = Math.round(Ja.comprimento * 1000), Va = La, Wa = [], Xa = [], Ya, Za;
for (Ya = 0; Ya < Oa; Ya++) Wa.push((Ya - (Oa - 1) / 2) * Sa); for (Za = 0; Za < Pa; Za++) Xa.push(Ra + Za * Qa);
return function (_a, $a) {
(_a.cels.pinosDes = _a.cels.pinosDes || []).push({ cod: Z.cod, grupo: Ma || Z.g, n: Xa.length * Wa.length, d: Na });
var ab = Ua + 80, bb = H(_a, $a, { x0: -40, x1: ab - 40 + 20, z0: -Ta / 2, z1: Ta / 2 }, [18, 22, 8, 18], [5, 10, 20]);
bb.fundo(-40, -Ta / 2, ab, Ta); bb.mad(-40, -Ta / 2, ab, Ta, { horiz: true }); bb.vis(-40, -Ta / 2, ab, Ta, "MAD-PECA");
bb.oc(0, -Va / 2, Ua, Va);
Xa.forEach(function (cb) { Wa.forEach(function (db) { bb.pino(cb, db, Na, true); }); });
bb.cadH([0].concat(Xa).concat([Ua]), -Ta / 2, -6, [String(Ra)].concat(Xa.slice(1).map(function () { return String(Qa); })).concat([String(Ra)]), { semExt: true });
if (Oa > 1) bb.cv(Sa / 2, -Sa / 2, Xa[Xa.length - 1] + 0, 6, String(Sa), { semExt: true });
if (Ta / bb.esc >= 8) bb.cv(Ta / 2, -Ta / 2, -40, -6, String(Ta), { semExt: true }); bb.ch(0, Ua, Va / 2, 5, String(Ua), { semExt: true });
bb.bal(Xa[0], Wa[0] + (Oa > 1 ? 0 : Na), -14, -14, 1); bb.bal(Ua, -Va / 2, 8, 12, 2);
return bb;
};
}
var xa = wa(aa, ca, ma, Z.g);
function ya(Ja, Ka) {
var La = H(Ja, Ka, { x0: -20, x1: ja + 20, z0: -ka / 2, z1: ka / 2 }, [20, 22, 8, 16], [5, 10, 20]);
La.fundo(0, -ka / 2, ja, ka); La.mad(0, -ka / 2, ja, ka, { horiz: true });
La.aco(ja / 2 - la / 2, -ma / 2, la, ma);
sa.forEach(function (Ma) { La.fundo(-12, Ma - da / 2, ja + 24, da); La.vis(-12, Ma - da / 2, ja + 24, da, "MAD-LIG"); La.ret(-12, Ma - 15, 12, 30, "MAD-LIG"); La.ret(ja, Ma - 15, 12, 30, "MAD-LIG"); La.eixoH(-18, ja + 18, Ma); });
La.ch(0, ja, ka / 2, 5, String(ja), { semExt: true }); La.cv(ka / 2, -ka / 2, 0, -6, String(ka), { semExt: true });
La.ch(ja / 2 - la / 2, ja / 2 + la / 2, -ka / 2, -5, String(la), { semExt: true });
if (ea > 1) La.cv(sa[1] + 0, sa[0], ja, 6, String(ia), { semExt: true });
La.bal(ja / 2, ma / 2, 6, -10, 2); La.bal(ja + 6, sa[ea - 1], 8, -8, 1);
return La;
}
function za(Ja, Ka) {
var La = H(Ja, Ka, { x0: 0, x1: na, z0: -ma / 2, z1: ma / 2 }, [14, 16, 12, 18], [5, 10, 20]);
La.acoV(0, -ma / 2, na, ma);
ua.forEach(function (Ma) { sa.forEach(function (Na) { La.furo(Ma, Na, da + 1, true); }); });
La.cadH([0].concat(ua).concat([na]), -ma / 2, -6, [String(ha)].concat(ua.slice(1).map(function () { return String(ga); })).concat([String(ha)]), { semExt: true });
La.cv(ma / 2, -ma / 2, 0, -6, String(ma), { semExt: true });
if (ea > 1) La.cv(ia / 2, -ia / 2, na, 6, String(ia), { semExt: true });
La.bal(na, ma / 2, 6, -8, 3);
return La;
}
var Aa = [{ t: Z.cod + " - " + Z.titulo + ": grupo de pinos na barra " + Z.quem + " (seção " + e.cm(ca.b) + "x" + e.cm(ca.h) + " cm). " + $.descricao },
"1 - chapa interna de aço t = " + la + " mm, " + ma + " x " + na + " mm, em fenda na barra (kerf); 2 - " + aa.n + " pinos inox A4 Ø" + da + " (" + ea + " coluna" + (ea > 1 ? "s" : "") + " x " + fa + " linha" + (fa > 1 ? "s" : "") + "), furo da chapa Ø" + (da + 1) + " (" + pa + "); 3 - chapa isolada (vista 3).",
"Espaçamentos real | mínimo (mm): " + d.esp2(oa) + ". Mínimo: " + d.FONTE_MIN + "; conferir o ETA do fabricante.",
d.etaLinha(aa, Z.cod + "-pinos", "Pinos (Johansen):"), d.etaLinha(ba, Z.cod + "-chapa", "Chapa em tração (NBR 8800):"),
F(Y, Z, $) + ". Geometria do contorno da chapa (" + ra + "). Lamela de " + d.LAM + " mm ilustrativa (" + qa + ")."].concat(Z.extra || []);
var Ba = (Z.howe || Z.fink) && $.banzo && $.banzo.BS && $.banzo.BI ? $.banzo : null, Ca = Z.fink ? (Z.g === "DG" ? "escora" : "tirante") : "diagonal", Da = Z.fink ? (Z.g === "DG" ? "COMPRIMIDA" : "TRACIONADO") : "COMPRIMIDA", Ea = Z.fink ? "FINK" : "HOWE";
if (Ba) {
var Fa = function (Ja) { return Math.max(ma, Math.round(Ja.nc > 1 ? 2 * Ja.centroGrupo.a * 1000 + 4 * Ja.d * 1000 : 0)); };
var Ga = E(Z.cod + " " + Ca + " no BS", Ba.BS.pinos, _.secoes.BS, "BS"), Ha = E(Z.cod + " " + Ca + " no BI", Ba.BI.pinos, _.secoes.BI, "BI");
var Ia = [{ t: Z.cod + " - " + Z.titulo + " (" + Ea + ", " + Ca + " " + Da + "): " + $.descricao },
"1 - chapa interna de aço t = " + la + " mm em fenda, comprimento do maior grupo e largura alargada no banzo (" + Fa(Ba.BS.pinos) + " mm: 2a + 4d); 2 - " + aa.n + " pinos inox A4 Ø" + da + " na " + Ca + " (" + ea + " coluna x " + fa + " linhas), furo da chapa Ø" + (da + 1) + " (" + pa + "); 3 - " + Ba.BS.pinos.n + " pinos no banzo superior BS (" + Ba.BS.pinos.nc + " colunas x " + Ba.BS.pinos.nr + " linhas) e " + Ba.BI.pinos.n + " no banzo inferior BI (" + Ba.BI.pinos.nc + " x " + Ba.BI.pinos.nr + "); 4 - ponta da " + Ca + " em BISEL (plano paralelo à face do banzo) com FOLGA CONSTRUTIVA mínima de 10 mm até o banzo e " + (Z.fink ? "as outras almas do nó" : "o montante") + ": NADA encosta, a " + (Z.fink ? "força" : "compressão") + " passa SÓ por chapa + pinos.",
"β da " + Ca + " com o banzo: " + e.br(Ba.BS.beta_graus, 1) + " gr (BS) e " + e.br(Ba.BI.beta_graus, 1) + " gr (BI); componentes da força no BS: axial " + e.br(Ba.BS.componente_axial_eq, 1) + " kN e transversal " + e.br(Ba.BS.componente_transversal_eq, 1) + " kN.",
"Espaçamentos real | mínimo (mm) - " + Ca + ": " + d.esp2(oa) + "; BS: " + d.esp2(Ga) + "; BI: " + d.esp2(Ha) + ". Mínimo: " + d.FONTE_MIN + "; conferir o ETA do fabricante.",
d.etaLinha(aa, Z.cod + "-pinos", "Pinos da " + Ca + " (Johansen):"), d.etaLinha(Ba.BS.pinos, Z.cod + "-pinos-bs", "Pinos no banzo superior (força inclinada às fibras):"), d.etaLinha(Ba.BI.pinos, Z.cod + "-pinos-bi", "Pinos no banzo inferior (força inclinada às fibras):"), d.etaLinha(ba, Z.cod + "-chapa", "Chapa em tração (NBR 8800):"),
F(Y, Z, $) + ". Geometria do contorno da chapa (" + ra + "). Lamela de " + d.LAM + " mm ilustrativa (" + qa + ")."].concat(Z.extra || []);
return { cod: Z.cod, titulo: Z.titulo, layout: "T", fracW: 0.40, frac: [0.43, 0.22], vistas: [{ t: (Z.fink ? (Z.g === "DG" ? "ESCORA DG" : "TIRANTE PD") : "DIAGONAL DG") + " (" + aa.n + " pinos, corte na fenda)", fn: xa }, { t: "BANZO SUPERIOR BS (" + Ba.BS.pinos.n + " pinos)", fn: wa(Ba.BS.pinos, _.secoes.BS, Fa(Ba.BS.pinos), "BS") }, { t: "BANZO INFERIOR BI (" + Ba.BI.pinos.n + " pinos)", fn: wa(Ba.BI.pinos, _.secoes.BI, Fa(Ba.BI.pinos), "BI") }], notas: Ia };
}
return { cod: Z.cod, titulo: Z.titulo, layout: "T", fracW: 0.40, frac: [0.43, 0.22], vistas: [{ t: "ELEVAÇÃO DA BARRA (corte na fenda)", fn: xa }, { t: "CORTE TRANSVERSAL", fn: ya }, { t: "CHAPA CM (peça isolada)", fn: za }], notas: Aa };
}
var H = function (Y, Z, _, $, aa) {
var ba = d.vista(Y, Z, _, $, aa), ca = ba.D, da = ba.X, ea = ba.Y, fa = ca.E.T.cota;
function ga(ia, ja, ka) { var la = Math.sqrt(Math.pow(ka[0] - ja[0], 2) + Math.pow(ka[1] - ja[1], 2)); return ia != null && String(ia) !== "" && String(ia).length * fa * 0.62 + 1.0 > la; }
function ha(ia, ja) { var ka = Math.abs(ja), la = {}; Object.keys(ia || {}).forEach(function (ma) { la[ma] = ia[ma]; }); la.offs = [-ja, 2 * ja, -2 * ja, 3 * ka, -3 * ka]; return la; }
ba.ch = function (ia, ja, ka, la, ma, na) { var oa = [da(ia), ea(ka)], pa = [da(ja), ea(ka)]; if (ga(ma, oa, pa)) w(ca, oa, pa, la, ma, na || {}); else ca.cota(oa[0], oa[1], pa[0], pa[1], la, ma, ha(na, la)); };
ba.cv = function (ia, ja, ka, la, ma, na) {
var oa, pa, qa; if (la < 0) { oa = [da(ka), ea(ja)]; pa = [da(ka), ea(ia)]; qa = -la; } else { oa = [da(ka), ea(ia)]; pa = [da(ka), ea(ja)]; qa = la; }
if (ga(ma, oa, pa)) w(ca, oa, pa, qa, ma, na || {}); else ca.cota(oa[0], oa[1], pa[0], pa[1], qa, ma, ha(na, qa));
};
ba.cadH = function (ia, ja, ka, la, ma) { ca.cadeia(ia.map(function (na) { return [da(na), ea(ja)]; }), ka, la, ha(ma, ka)); };
ba.cadV = function (ia, ja, ka, la, ma) { var na = ia.map(function (oa) { return [da(ja), ea(oa)]; }); if (ka < 0) ca.cadeia(na.slice().reverse(), -ka, la.slice().reverse(), ha(ma, -ka)); else ca.cadeia(na, ka, la, ha(ma, ka)); };
ba.txLivre = function (ia, ja, ka, la, ma) {
var na = String(ka).length * la * 0.62, oa = da(ia), pa = ea(ja), qa, ra, sa, ta, ua, va = [[0, 0]];
for (ra = 1; ra <= 8; ra++) for (qa = 0; qa < 8; qa++) { sa = qa * Math.PI / 4; va.push([Math.cos(sa) * ra * 3, Math.sin(sa) * ra * 3]); }
for (qa = 0; qa < va.length; qa++) { ta = va[qa][0]; ua = va[qa][1]; if (ca.livre([oa + ta - 0.5, pa + ua - la * 0.85, oa + ta + na + 0.5, pa + ua + la * 0.3], 0.3)) { ca.texto(oa + ta, pa + ua, ka, la, ma || {}); return; } }
ca.texto(oa, pa, ka, la, ma || {});
};
return ba;
};
function I(Y, Z) {
var _ = Y.res, $ = _.ligacoesT2.ligacoes[Z.chave], aa = _.secoes[Z.sup], ba = _.secoes[Z.apoiada], ca = _.ligacoes.rosca || {}, da = $.porApoio, ea = Math.round(aa.b * 1000), fa = Math.round(aa.h * 1000), ga = Math.round(ba.b * 1000), ha = Math.round(ba.h * 1000), ia = 300, ja = 8.2;
var ka = d.ponto(Y, "wtt-eta", "LG03, LG06, LG11, E06", "Mínimos a1–a4 dos parafusos de rosca total SFS WT-T 8,2 pelo ETA-12/0063 (texto não lido) e dos parafusos 5x50 da fita", "espaçamentos desenhados conferidos só pelo critério da EN 1995-1-1 para parafusos autoperfurantes (a1 >= 7d, a2 >= 5d); sem redução", "RT (ler o ETA)");
var la = d.ponto(Y, "wtt-posicao-" + Z.chave, Z.cod + ", E06", "Posição dos parafusos de rosca total no apoio (" + da + " por apoio, par cruzado a 45 gr): o cálculo dá a quantidade e o ângulo, não as cotas", "pares cruzados a 1/4 e 3/4 da largura do apoio, centrados na altura", "RT/fabricante");
function ma(qa, ra) {
var sa = H(qa, ra, { x0: -60, x1: Math.max(ga, 160) + 60, z0: -fa, z1: ha + 20 }, [20, 24, 8, 22], [5, 10, 20]), ta = 0;
sa.fundo(-60, -fa, Math.max(ga, 160) + 120, fa); sa.mad(-60, -fa, Math.max(ga, 160) + 120, fa, { horiz: true });
sa.fundo(ta, 0, ga, ha); sa.mad(ta, 0, ga, ha, { horiz: false }); sa.vis(ta, 0, ga, ha, "MAD-PECA");
[0.25, 0.75].forEach(function (ua) { var va = ta + ua * ga, wa = 100; sa.lin(va - wa, wa * 0 + 0 - wa, va + wa, wa * 0 + 0 + wa, "MAD-LIG"); sa.lin(va + wa, -wa, va - wa, wa, "MAD-LIG"); });
sa.ch(ta, ta + ga, ha, 5, String(ga), { semExt: true }); sa.cv(ha, 0, ta + ga, 6, String(ha), { semExt: true }); sa.cv(0, -fa, -60, -6, String(fa), { semExt: true });
sa.txLivre(ta + ga / 2 - 40, -fa / 2, "45 gr", d.nv ? sa.D.E.T.nota : 2.4, {});
sa.bal(ta + 0.25 * ga, 0, -22, 14, 1); sa.bal(ta + ga / 2, ha, 6, 10, 2);
return sa;
}
function na(qa, ra) {
var sa = Math.max(ga, 160) + 120, ta = H(qa, ra, { x0: -60, x1: sa - 60, z0: -ea / 2 - 30, z1: ea / 2 + 30 }, [18, 22, 8, 18], [5, 10, 20]);
ta.fundo(-60, -ea / 2, sa, ea); ta.vis(-60, -ea / 2, sa, ea, "MAD-PECA");
ta.fundo(0, -ea / 2 - 10, ga, ea + 20); ta.vis(0, -ea / 2 - 10, ga, ea + 20, "MAD-PECA");
[0.25, 0.75].forEach(function (ua) { [-1, 1].forEach(function (va) { ta.furo(ua * ga, va * ea / 4, ja, true); }); });
ta.ch(0, ga, ea / 2 + 10, 5, String(ga), { semExt: true }); ta.cv(ea / 2, -ea / 2, -60, -6, String(ea), { semExt: true });
ta.bal(0.25 * ga, ea / 4, -20, -14, 3);
return ta;
}
function oa(qa, ra) {
var sa = H(qa, ra, { x0: 0, x1: ia, z0: -12, z1: 12 }, [14, 18, 10, 20], [1, 2, 5]);
sa.acoV(0, -ja / 2, ia, ja); for (var ta = 20; ta < ia - 10; ta += 10) sa.lin(ta, -ja / 2, ta, ja / 2, "MAD-FINA");
sa.ch(0, ia, ja / 2, 4, String(ia), { semExt: true }); sa.cv(ja / 2, -ja / 2, ia, 4, String(ja).replace(".", ","), { semExt: true });
sa.bal(ia - 20, ja / 2, 8, -8, 4);
return sa;
}
var pa = [{ t: Z.cod + " - " + Z.titulo + ": " + $.descricao },
"1 - " + da + " parafusos de rosca total " + $.parafuso + " por apoio, em pares cruzados a 45 gr (" + la + "); 2 - peça apoiada " + Z.nomeApoiada + " (" + e.cm(ba.b) + "x" + e.cm(ba.h) + " cm) sobre " + Z.nomeSup + " (" + e.cm(aa.b) + "x" + e.cm(aa.h) + " cm); 3 - furos de passagem não são necessários (autoperfurante);",
"Ponta mínima do parafuso na peça de apoio: " + (ca.ponta_min_mm ? Math.round(ca.ponta_min_mm) : 49) + " mm; comprimento efetivo mínimo " + (ca.lef_min_mm || 150) + " mm. Espaçamentos a1-a4 pelo ETA (" + ka + ").",
"Reação do apoio F = " + n($.F_d, 2) + " kN; componente ao longo da água H = " + n($.H_d, 2) + " kN. Rax,d por parafuso = " + n($.Rax_d, 2) + " kN.",
{ t: ($.eta <= 1 + 1e-9 && $.ok !== false ? "VERIFICADA: eta = " : "NÃO ATENDE: eta = ") + n($.eta, 3) + ". NBR 7190-1:2022 / ETA-12/0063", cor: $.eta <= 1 + 1e-9 && $.ok !== false ? null : f, attr: ' data-lig-ok="' + Z.cod + '"' }];
return { cod: Z.cod, titulo: Z.titulo, layout: "T", fracW: 0.40, frac: [0.43, 0.22], vistas: [{ t: "CORTE LONGITUDINAL", fn: ma }, { t: "PLANTA", fn: na }, { t: "PARAFUSO WT-T 8,2 x 300", fn: oa }], notas: pa };
}
function J(Y, Z) {
var _ = Y.res, $ = _.ligacoesT2.apoios90 && _.ligacoesT2.apoios90[Z.chave], aa = _.secoes[Z.cima], ba = _.secoes[Z.baixo];
if (!$) return { cod: Z.cod, titulo: Z.titulo, layout: "G", fracW: 0.5, vistas: [], notas: [Z.cod + " - apoio ⊥ não verificado nesta rodada."] };
var ca = Math.round(aa.b * 1000), da = Math.round(aa.h * 1000), ea = Math.round(ba.b * 1000), fa = Math.round(ba.h * 1000), ga = Math.max(ea + 160, 300);
function ha(ka, la) {
var ma = H(ka, la, { x0: -80, x1: ga + 80, z0: -fa - 20, z1: da + 40 }, [18, 22, 8, 20], [5, 10, 20]);
var na = (ga - ca) / 2;
ma.fundo(0, -fa, ga, fa); ma.mad(0, -fa, ga, fa, { horiz: true }); ma.vis(0, -fa, ga, fa, "MAD-PECA");
ma.fundo(na, 0, ca, da); ma.mad(na, 0, ca, da, { horiz: false }); ma.vis(na, 0, ca, da, "MAD-PECA");
ma.ch(na, na + ca, da, 6, String(ca), { semExt: true }); ma.cv(0, -fa, ga, 6, String(fa), { semExt: true });
ma.txLivre(na + ca + 14, da / 2, "R,d = " + n($.R_d, 1) + " kN", ma.D.E.T.nota * 0.9, {});
ma.bal(na + ca / 2, da / 2, 30, 30, 1); ma.bal(ga * 0.12, -fa / 2, -4, -10, 2);
return ma;
}
function ia(ka, la) {
var ma = H(ka, la, { x0: -40, x1: ga + 40, z0: -ea / 2 - 40, z1: ea / 2 + 40 }, [20, 22, 8, 18], [5, 10, 20]);
var na = (ga - ca) / 2;
ma.fundo(0, -ea / 2, ga, ea); ma.vis(0, -ea / 2, ga, ea, "MAD-PECA");
ma.vis(na, -ea / 2, ca, ea, "MAD-PRINCIPAL");
ma.ch(na, na + ca, ea / 2, 5, String(ca), { semExt: true }); ma.cv(ea / 2, -ea / 2, ga, 6, String(ea), { semExt: true });
ma.bal(na + ca / 2, 0, 6, 12, 3);
return ma;
}
var ja = [{ t: Z.cod + " - " + Z.titulo + ": " + $.descricao + "." },
"1 - " + Z.nomeCima + " " + e.cm(aa.b) + "x" + e.cm(aa.h) + " cm; 2 - " + Z.nomeBaixo + " " + e.cm(ba.b) + "x" + e.cm(ba.h) + " cm; 3 - área de contato = " + ca + " x " + ea + " mm = " + n($.area_cm2, 0) + " cm2 (alfa,n = " + n($.alphaN, 2) + ").",
"Reação de cálculo R,d = " + n($.R_d, 2) + " kN: sigma,c,90 = " + n($.sigma_c90_MPa, 3) + " MPa <= fc90,d x alfa,n = " + n($.fc90d_MPa, 3) + " MPa (limite 0,25 x fc0,d x alfa,n; kmod de longa duração).",
{ t: ($.ok ? "VERIFICADA: eta = " : "NÃO ATENDE: eta = ") + n($.eta, 3) + ". NBR 7190-1:2022, 6.3.3 e Tabela 6", cor: $.ok ? null : f, attr: ' data-lig-ok="' + Z.cod + '"' }];
return { cod: Z.cod, titulo: Z.titulo, layout: "G", fracW: 0.5, vistas: [{ t: "CORTE", fn: ha }, { t: "PLANTA DO CONTATO", fn: ia }], notas: ja };
}
function K(Y, Z) {
var _ = Y.res, $ = _.ligacoesT2.ligacoes.caibroFrechal, aa = _.secoes.FR, ba = _.secoes.CB, ca = Math.round(aa.b * 1000), da = Math.round(aa.h * 1000), ea = Math.round(ba.b * 1000), fa = Math.round(ba.h * 1000), ga = _.t2.info.incl, ha = Math.atan(ga), ia = 8, ja = ($.apoio && $.apoio.comprimento_mm) || 200, ka = 20, la = $.cinta && $.cinta.parafusos || 2;
var ma = d.ponto(Y, "assento-folga", Z.cod + ", E06", "Folga transversal do assento deslizante (>= 20 mm do cálculo) e furos oblongos: dimensão final do furo oblongo e da cinta", "folga de " + ka + " mm para cada lado; cinta de aço t 2 mm", "RT/fabricante");
function na(qa, ra) {
var sa = H(qa, ra, { x0: -80, x1: 380, z0: -da - 20, z1: 380 }, [18, 22, 8, 20], [5, 10, 20]);
sa.fundo(0, -da, ca + 160, da); sa.mad(0, -da, ca + 160, da, { horiz: true }); sa.vis(0, -da, ca + 160, da, "MAD-PECA");
sa.aco(ca / 2 + 80 - ja / 2, 0, ja, ia);
var ta = 300, ua = Math.cos(ha), va = Math.sin(ha), wa = ca / 2 + 80 - ea / 2 / ua, xa = [[wa, ia], [wa + ta * ua, ia + ta * va], [wa + ta * ua - fa * va, ia + ta * va + fa * ua], [wa - fa * va, ia + fa * ua]];
sa.D.poli(xa.map(function (ya) { return [sa.X(ya[0]), sa.Y(ya[1])]; }), "MAD-PECA", true);
sa.ch(ca / 2 + 80 - ja / 2, ca / 2 + 80 + ja / 2, 0, -5 - 3, String(ja), { semExt: true }); sa.cv(0, -da, 0, -6, String(da), { semExt: true });
sa.txLivre(wa + 120, ia + fa + 40, "caibro CB " + e.cm(ba.b) + "x" + e.cm(ba.h) + " (i = " + d.pct(ga) + ")", sa.D.E.T.nota * 0.9, {});
sa.bal(ca / 2 + 80, ia / 2, 40, 50, 1); sa.bal(0, -da / 2, -10, -4, 2);
return sa;
}
function oa(qa, ra) {
var sa = H(qa, ra, { x0: -60, x1: 460, z0: -ea - 40, z1: ca + 40 }, [20, 22, 8, 20], [5, 10, 20]);
sa.fundo(-60, 0, 520, ca); sa.vis(-60, 0, 520, ca, "MAD-PECA");
var ta = 180; sa.aco(ta, ca / 2 - 60, ja, 120);
sa.vis(ta + 10, ca / 2 - ea / 2, 260, ea, "MAD-PECA");
[-1, 1].forEach(function (ua) { sa.oc(ta + 30, ca / 2 + ua * 40 - 8, 60 + ka * 2, 16); sa.furo(ta + 60, ca / 2 + ua * 40, 14, false); });
sa.ch(ta, ta + ja, ca / 2 + 62, 5, String(ja), { semExt: true }); sa.cv(ca / 2 + 60, ca / 2 - 60, ta + ja, 6, "120", { semExt: true });
sa.ch(ta + 30, ta + 30 + ka, ca / 2 - 52, -4, String(ka), { semExt: true });
sa.bal(ta + ja / 2, ca / 2 + 60, 6, 12, 3);
return sa;
}
var pa = [{ t: Z.cod + " - " + Z.titulo + ": " + $.descricao },
"1 - chapa de apoio t = " + ia + " mm x " + ja + " mm com furos oblongos (folga " + ka + " mm transversal à parede, " + ma + "); 2 - frechal FR " + e.cm(aa.b) + "x" + e.cm(aa.h) + " cm; 3 - cinta de tração, " + la + " parafusos só no caibro (passa pela folga).",
"Reação vertical no apoio = " + n($.apoio && $.apoio.sigma_c90_MPa, 3) + " MPa de compressão ⊥ às fibras na área de " + ja + " x " + ca + " mm; reação longitudinal (ao longo da parede) = " + n($.longitudinal_kN, 2) + " kN. Sem reação transversal (assento livre em uz): sem empuxo na parede.",
{ t: ($.eta <= 1 + 1e-9 && $.ok !== false ? "VERIFICADA: eta = " : "NÃO ATENDE: eta = ") + n($.eta, 3) + " (cinta de tração). NBR 7190-1:2022 / ETA-12/0063", cor: $.eta <= 1 + 1e-9 && $.ok !== false ? null : f, attr: ' data-lig-ok="' + Z.cod + '"' }];
return { cod: Z.cod, titulo: Z.titulo, layout: "G", fracW: 0.5, vistas: [{ t: "CORTE (plano do caibro)", fn: na }, { t: "PLANTA DO ASSENTO", fn: oa }], notas: pa };
}
function L(Y) {
var Z = Y.res.ligacoesT2.ligacoes, _ = Z.noBanzoInferior3; if (!_) return [];
var $ = _.nos.BI, aa = $.espacamento || {}; return ["UMA chapa interna por nó do BI (" + Math.round(($.chapa.comprimento_mm || 0)) + " x " + Math.round($.chapa.largura_mm || 0) + " x " + ($.chapa.t_mm || 8) + " mm) cobre os grupos do banzo da escora e do tirante, em sequência ao longo da fibra, sem sobreposição (menor distância entre pinos " + n(aa.menor_entre_pinos_mm || 0, 0) + " mm, mínimo a1 " + n(aa.minimo_a1_mm || 0, 0) + " mm); excentricidade dos grupos M = " + n(($.excentricidade || {}).M_eq_kNm || 0, 3) + " kN.m já nos grupos; chapa: bruta " + n($.chapa.eta_bruta || 0, 3) + ", líquida " + n($.chapa.eta_liquida || 0, 3) + ", esmagamento " + n($.chapa.eta_esmagamento || 0, 3) + ".", "Nó do BI com 3+ barras (BI, escora e tirante), ver TS-3 e TS-4 para os grupos de pinos de cada alma no banzo: resultante vetorial das forças das almas no nó = " + n(_.nos.BI.F_res_d, 2) + " kN (pior combinação); chapa do nó η = " + n(_.nos.BI.eta, 3) + "; no banzo superior " + n(_.nos.BS.F_res_d, 2) + " kN (η " + n(_.nos.BS.eta, 3) + "). F90 pela resultante perpendicular ao banzo: η " + n(Z.noBanzoInferior.f90 ? Z.noBanzoInferior.f90.eta : 0, 3) + (Z.noBanzoInferior.f90 && Z.noBanzoInferior.f90.reforco ? " (reforço de " + Z.noBanzoInferior.f90.reforco.parafusos + " parafusos de rosca total)" : "") + "."];
}
function M(Y) {
var Z = Y.res;
var _ = { cod: "LG01", fn: d.lg01 };
if (Z.sistema === "tesoura") return [_,
{ cod: "TS-1", fn: function ($) { return G($, { cod: "TS-1", titulo: "NÓ DO BANZO SUPERIOR", chave: "noBanzoSuperior", g: "BS", quem: "BS (banzo superior)" }); } },
{ cod: "TS-2", fn: function ($) { return G($, { cod: "TS-2", titulo: "NÓ DO BANZO INFERIOR", chave: "noBanzoInferior", g: "BI", quem: "BI (banzo inferior)", extra: L($) }); } },
{ cod: "TS-3", fn: function ($) { var aa = Z.t2.info.tesouraTipo === "fink"; return G($, { cod: "TS-3", titulo: aa ? "NÓ DO TIRANTE" : "NÓ DO MONTANTE", chave: "noPendural", g: "PD", quem: aa ? "PD (tirante)" : "PD (montante)", fink: aa }); } },
{ cod: "TS-4", fn: function ($) { var aa = Z.t2.info.tesouraTipo === "fink"; return G($, { cod: "TS-4", titulo: aa ? "NÓ DA ESCORA" : "NÓ DA DIAGONAL", chave: "noDiagonal", g: "DG", quem: aa ? "DG (escora)" : "DG (diagonal)", howe: Z.t2.info.tesouraTipo === "howe", fink: aa }); } },
{ cod: "TS-5", fn: function ($) { return G($, { cod: "TS-5", titulo: "TESOURA SOBRE O PILAR (GARFO)", chave: "tesouraPilar", g: "P", quem: "PL (pilar, garfo no topo)" }); } },
{ cod: "TS-5a", fn: function ($) { return J($, { cod: "TS-5a", titulo: "APOIO DA TESOURA NO FRECHAL (COMPRESSÃO PERPENDICULAR)", chave: "apoioTesouraFrechal", cima: "BI", baixo: "FR", nomeCima: "banzo inferior BI", nomeBaixo: "frechal FR" }); } },
{ cod: "TS-5b", fn: function ($) { return J($, { cod: "TS-5b", titulo: "APOIO DO FRECHAL NO PILAR (COMPRESSÃO PERPENDICULAR)", chave: "apoioFrechalPilar", cima: "FR", baixo: "P", nomeCima: "frechal FR", nomeBaixo: "pilar PL" }); } },
{ cod: "CV-1", fn: function ($) { return G($, { cod: "CV-1", titulo: "PONTA DA DIAGONAL DE MADEIRA DO CONTRAVENTAMENTO", chave: "contravDiagonal", g: "DX", quem: "DX (diagonal de madeira)" }); } },
{ cod: "CV-2", fn: function ($) { return G($, { cod: "CV-2", titulo: "PONTA DA DIAGONAL DE MADEIRA DO PAINEL DA PAREDE", chave: "contravParede", g: "DP", quem: "DP (diagonal de madeira da parede)" }); } },
{ cod: "CV-3", fn: function ($) { return G($, { cod: "CV-3", titulo: "LIGAÇÃO DA LINHA DE TRAVAMENTO LB AO BANZO INFERIOR", chave: "contravLB", g: "LB", quem: "LB (linha de travamento)" }); } },
{ cod: "TS-6", fn: function ($) { return I($, { cod: "TS-6", titulo: "TERÇA SOBRE O BANZO SUPERIOR", chave: "tercaTesoura", sup: "BS", apoiada: "T", nomeSup: "banzo BS", nomeApoiada: "terça TL" }); } }];
return [_,
{ cod: "CP-1", fn: function ($) { return G($, { cod: "CP-1", titulo: "CUMEEIRA SOBRE O PILAR (CHAPA EM T + GARFO)", chave: "cumeeiraPilar", g: "PC", quem: "PL (pilar de cumeeira)" }); } },
{ cod: "CP-2", fn: function ($) { return I($, { cod: "CP-2", titulo: "CAIBRO NA VIGA DE CUMEEIRA", chave: "caibroCumeeira", sup: "CM", apoiada: "CB", nomeSup: "cumeeira CM", nomeApoiada: "caibro CB" }); } },
{ cod: "CP-3", fn: function ($) { return K($, { cod: "CP-3", titulo: "CAIBRO NO FRECHAL (ASSENTO DESLIZANTE)" }); } },
{ cod: "CP-4", fn: function ($) { return G($, { cod: "CP-4", titulo: "FRECHAL SOBRE O PILAR (GARFO)", chave: "frechalPilar", g: "P", quem: "PL (pilar, garfo no topo)" }); } },
{ cod: "CV-1", fn: function ($) { return G($, { cod: "CV-1", titulo: "PONTA DA DIAGONAL DE MADEIRA DO CONTRAVENTAMENTO", chave: "contravDiagonal", g: "DX", quem: "DX (diagonal de madeira)" }); } },
{ cod: "CV-2", fn: function ($) { return G($, { cod: "CV-2", titulo: "PONTA DA DIAGONAL DE MADEIRA DO PAINEL DA PAREDE", chave: "contravParede", g: "DP", quem: "DP (diagonal de madeira da parede)" }); } }];
}
function N(Y) {
var Z = Y.res, _ = Z.ligacoes, $ = Z.secoes.P, aa = d.aBase(_, $) * 1000, ba = d.ladoPilar($), ca = [], da = Z.ligacoesT2.ligacoes, ea = _.base;
ca.push({ nome: "LG01 base (por chapa)", d: ea.d * 1000, a1: ea.a1 * 1000, a3: ea.a3 * 1000, a2: 2 * aa, a4t: ba * 500 - aa, a4c: ba * 500 - aa, a3c: ea.a3 * 1000, alfa: ea.alfa, ok: ea.ok !== false });
[["noBanzoSuperior", "TS-1 nó BS", "BS"], ["noBanzoInferior", "TS-2 nó BI", "BI"], ["noPendural", "TS-3 nó PD", "PD"], ["noDiagonal", "TS-4 nó DG", "DG"], ["tesouraPilar", "TS-5 tesoura-pilar", "P"], ["cumeeiraPilar", "CP-1 cumeeira-pilar", "PC"], ["frechalPilar", "CP-4 frechal-pilar", "P"], ["contravDiagonal", "CV-1 diagonal DX", "DX"], ["contravParede", "CV-2 diagonal DP", "DP"], ["contravLB", "CV-3 linha LB", "LB"]].forEach(function (fa) {
if (da[fa[0]] && da[fa[0]].pinos) ca.push(E(fa[1], da[fa[0]].pinos, Z.secoes[fa[2]], fa[2]));
});
[["noDiagonal", "TS-4", Z.t2.info.tesouraTipo === "fink" ? "escora" : "diagonal"], ["noPendural", "TS-3", "tirante"]].forEach(function (fa) {
var ga = da[fa[0]] && da[fa[0]].banzo; if (ga && ga.BS && ga.BI) { ca.push(E(fa[1] + " " + fa[2] + " no BS", ga.BS.pinos, Z.secoes.BS, "BS")); ca.push(E(fa[1] + " " + fa[2] + " no BI", ga.BI.pinos, Z.secoes.BI, "BI")); }
});
return ca;
}
function O(Y, Z, _, $) {
var aa = Y.D, ba = aa.E.T, ca = N(Y), da = e.tituloVista(aa, Z, _, "ESPAÇAMENTOS A1-A4 DOS PINOS (mm): REAL | MÍNIMO", null) + 1;
var ea = [{ t: ["FIXADOR", "(Ø mm)"], al: "E" }, { t: "a1" }, { t: "a2" }, { t: "a3,t" }, { t: "a3,c" }, { t: "a4,t" }, { t: "a4,c" }, { t: "OK?" }];
var fa = ca.map(function (ha) {
var ia = d.espacos(ha), ja = {}; ia.forEach(function (ma) { ja[ma.nome] = ma; });
function ka(ma) { var na = ja[ma]; return na ? { t: Math.round(na.real) + " | " + e.br(na.min, 0), cor: na.ok ? null : f } : "-"; }
var la = ia.every(function (ma) { return ma.ok; });
return [{ t: ha.nome + " (Ø" + Math.round(ha.d) + ")", al: "E" }, ka("a1"), ka("a2"), ka("a3,t"), ka("a3,c"), ka("a4,t"), ka("a4,c"), { t: la ? "OK" : "NÃO ATENDE", cor: la ? null : f, attr: ' data-espacos-ok="' + (la ? 1 : 0) + '"' }];
});
var ga = aa.tabela(Z, _ + da, ea, fa, { fs: ba.tabela * 0.9, hl: 5.0 });
return da + ga.h;
}
function P(Y) {
var Z = M(Y).filter(function (aa) { return (aa.cod !== "CV-2" || (Y.res.ligacoesT2.ligacoes.contravParede && Y.res.ligacoesT2.ligacoes.contravParede.pinos)) && (aa.cod !== "CV-3" || (Y.res.ligacoesT2.ligacoes.contravLB && Y.res.ligacoesT2.ligacoes.contravLB.pinos)); }), _ = [], $;
for ($ = 0; $ < Z.length; $ += 4) _.push(Z.slice($, $ + 4));
if (_[_.length - 1].length >= 4) _.push([]);
_[_.length - 1].push({ cod: "QUADRO" });
return _;
}
function Q(Y, Z) {
var _ = Y.D, $ = Y.geo.area, aa = _.E.T, ba = 6, ca = ($.w - 4 - ba) / 2, da = ($.h - 4 - ba) / 2, ea = [];
Z.forEach(function (ia, ja) {
var ka = $.x + 2 + (ja % 2) * (ca + ba), la = $.y + 2 + Math.floor(ja / 2) * (da + ba);
if (ia.cod === "QUADRO") {
var ma = O(Y, ka + 2, la + 1, ca - 4), na = d.ponto(Y, "lamela", "E06", "", "");
var oa = d.ponto(Y, "wtt-eta", "LG03, LG06, LG11, E06", "Mínimos a1–a4 dos parafusos de rosca total SFS WT-T 8,2 pelo ETA-12/0063 (texto não lido) e dos parafusos 5x50 da fita", "espaçamentos desenhados conferidos só pelo critério da EN 1995-1-1 para parafusos autoperfurantes (a1 >= 7d, a2 >= 5d); sem redução", "RT (ler o ETA)");
var pa = _.textos(ka + 2, la + ma + 4, [
"Real = o desenhado nas vistas desta folha (o do cálculo); mínimo = " + d.FONTE_MIN + ". Nenhum espaçamento é reduzido em obra.",
"Parafusos de rosca total (WT-T 8,2) e parafusos 5x50 da fita: mínimos pelo ETA do fabricante (" + oa + ").",
"Lamelas desenhadas por linhas (padrão engenharada: sem anel de crescimento); lamela de " + d.LAM + " mm é ilustrativa (" + na + ").",
"Chapas de aço em corte: contorno 0,50 e hachura a 45 gr; pinos e parafusos 0,35 com eixo em traço-ponto; aço visto (sem corte) só em contorno.",
"Cada ligação tem no mínimo duas vistas, a peça de aço isolada, os espaçamentos a1-a4 cotados e a nota técnica ao lado."], aa.nota, { wmax: ca - 6 });
Y.pc.pos = { x: ka + 2, y: la + ma + 4 + pa + 4, w: ca - 4, yb: la + da - 2, rotulo: Y.rotulo };
return;
}
ea = ea.concat(d.celulaDet(Y, ka, la, ca, da, ia.fn(Y)));
});
var fa = $.y + 2 + da + ba / 2; _.linha($.x + 2, fa, $.x + $.w - 2, fa, "MAD-COTA");
var ga = $.x + 2 + ca + ba / 2; _.linha(ga, $.y + 2, ga, $.y + $.h - 2, "MAD-COTA");
var ha = []; ea.sort(function (ia, ja) { return ia - ja; }).forEach(function (ia) { if (ha.indexOf(ia) < 0) ha.push(ia); });
return { escala: ha.length ? ha.map(function (ia) { return "1:" + ia; }).join(" e ") : "1:5 e 1:10" };
}
function R(Y) {
var Z = Y.D, _ = Y.d, $ = Z.E.T, aa = Y.geo.area, ba = Y.res, ca = ba.ligacoesT2.ligacoes, da = ca.fita, ea = ba.t2.info;
var fa = _.pcs.filter(function (La) { return ["P", "PO", "PC", "BI", "CM", "FR", "T", "CB"].indexOf(La.g) >= 0; });
var ga = _.pcs.filter(function (La) { return La.g === "DX"; }), ha = _.pcs.filter(function (La) { return La.g === "DV"; }), ia = ga.length > 0;
var ja = d.plantaPecas(Y, fa.concat(ga), { tit: "CONTRAVENTAMENTO DA COBERTURA - PLANTA (" + (ia ? "DIAGONAIS DE MADEIRA NAS ÁGUAS" : "FITA NAS ÁGUAS") + ")", fw: 0.64 }), ka = ja.f3;
d.desenharLista(Z, Y, fa, ka, function () { return "MAD-CONTEXTO"; });
var la = d.desenharLista(Z, Y, ga, ka, function () { return "MAD-PRINCIPAL"; });
d.rotular(Y, la, $.marcaDensa, { umaPorMarca: true, raio: 34 });
var ma = _.fitas.filter(function (La) { return La.g === "FX"; });
ma.forEach(function (La) { var Ma = ka(La.p0), Na = ka(La.p1); Z.linha(Ma[0], Ma[1], Na[0], Na[1], "MAD-PRINCIPAL", ' data-peca="' + e.esc(La.id) + '" data-marca="TI-01"'); });
d.eixosEmPlanta(Y, ka, r(_.pilares, 0), [], ja.caixa, 12);
var na = ma[0];
if (na) { var oa = ka(na.p0), pa = ka(na.p1), qa = (oa[0] + pa[0]) / 2, ra = (oa[1] + pa[1]) / 2, sa = Z.procura([qa, ra - 10], 14, 4, [ja.caixa[0] - 2, ja.caixa[1] - 2, ja.caixa[2] + 2, ja.caixa[3] + 2], { raio: 40 }); if (sa) { Z.texto(sa[0], sa[1], "TI-01", $.marca, { al: "C", meio: true }); Z.linha(qa, ra, d.tipoChamada(sa, qa, ra)[0], d.tipoChamada(sa, qa, ra)[1], "MAD-FINA"); Z.ponto(qa, ra, 0.4); } }
var ta = _.pcs.filter(function (La) { return La.g === "P" && Math.abs(La.p0[1]) < 1e-3; }).concat(_.pcs.filter(function (La) { return La.g === "FR" && Math.abs(La.p0[1]) < 1e-3; }));
var ua = { x: aa.x + 4, y: ja.caixa[3] + 28, w: aa.w * 0.31, h: aa.y + aa.h - ja.caixa[3] - 34 }, va = { x: aa.x + 8 + aa.w * 0.31, y: ja.caixa[3] + 28, w: aa.w * 0.31, h: aa.y + aa.h - ja.caixa[3] - 34 };
var wa = y(Y, ta, "XZ", ua, { titulo: "CONTRAVENTAMENTO DA PAREDE LATERAL (FACE -y) - ELEVAÇÃO", mx: 30, my: 24, escs: [50, 100], cam: function () { return "MAD-CONTEXTO"; } });
var xa = _.fitas.filter(function (La) { return (La.g === "FP" || La.g === "DP") && Math.abs(La.p0[1]) < 1e-3 && Math.abs(La.p1[1]) < 1e-3; });
xa.forEach(function (La) { var Ma = wa.f3(La.p0), Na = wa.f3(La.p1); Z.linha(Ma[0], Ma[1], Na[0], Na[1], "MAD-PRINCIPAL", ' data-peca="' + e.esc(La.id) + '" data-marca="' + (La.g === "DP" ? (_.marcas.porId[La.id] || "DP") : "TI-02") + '"'); });
if (ba.sistema === "tesoura") {
var ya = ba.t2.params.b / 2, za = _.pcs.filter(function (La) { return (La.g === "LB" || La.g === "CM" || (La.g === "PD" && Math.abs(La.p0[1] - ya) < 1e-3)) && (La.g !== "LB" || Math.abs(La.p0[1] - ya) < 1e-3); });
var Aa = y(Y, za, "XZ", va, { titulo: "TRELIÇA VERTICAL ENTRE TESOURAS (6.6.4) - PLANO DA CUMEEIRA, ELEVAÇÃO", mx: 30, my: 24, escs: [50, 100], cam: function () { return "MAD-CONTEXTO"; } });
ba.t2.membros.filter(function (La) { return La.g === "DV" && Math.abs(La.p0[1] - ya) < 1e-3; }).forEach(function (La) { var Ma = Aa.f3(La.p0), Na = Aa.f3(La.p1); Z.linha(Ma[0], Ma[1], Na[0], Na[1], "MAD-PRINCIPAL", ' data-peca="' + e.esc(La.id) + '" data-marca="DV"'); });
_.fitas.filter(function (La) { return La.g === "FV" && Math.abs(La.p0[1] - ya) < 1e-3; }).forEach(function (La) { var Ma = Aa.f3(La.p0), Na = Aa.f3(La.p1); Z.linha(Ma[0], Ma[1], Na[0], Na[1], "MAD-PRINCIPAL", ' data-peca="' + e.esc(La.id) + '" data-marca="TI-03"'); });
}
var Ba = aa.x + aa.w * 0.66, Ca = aa.y + 18;
Ca += e.tituloVista(Z, Ba, Ca, ia ? "DX/DV/DP - DIAGONAIS DE MADEIRA EM X (ÁGUAS, VERTICAL E PAREDES)" : "TI - FITA EM X (ÁGUAS, PLANOS VERTICAIS E PAREDES)", "ver detalhes de ligação (CV-1, CV-2) na folha E06") + 2;
var Da = _.fitas.filter(function (La) { return La.g === "FV"; }).length, Ea = ma.length, Fa = _.fitas.filter(function (La) { return La.g === "FP"; }).length, Ga = _.fitas.filter(function (La) { return La.g === "DP"; }).length, Ha = ba.secoes.DX || {}, Ia = ba.secoes.DP || {}, Ja = ca.contravDiagonal, Ka = ca.contravParede;
Ca += Z.textos(Ba, Ca, [
ia ? "DX - " + ga.length + " diagonais de MLC " + n((Ha.b || 0) * 100, 0) + "x" + n((Ha.h || 0) * 100, 0) + " cm em X no plano das águas, painel a painel (nó em cada terça), nos vãos extremos; seção dada pela rigidez K_br,1 (NBR 7190-1, 6.6.2) e pela esbeltez (L0 = comprimento da diagonal, sem crédito do cruzamento)." : null,
ia && ha.length ? "DV - " + ha.length + " diagonais de MLC em X nos planos verticais das linhas LB entre tesouras (vãos extremos), com as linhas LB nos nós do banzo inferior (6.6.4, Figura 5); ligação CV-1 (chapa interna + pinos) nas duas pontas." : null,
ia && Ja ? "CV-1 - força axial de cálculo na diagonal = " + n(Ja.F_d, 2) + " kN (ELU e F1d = Nd/150); η = " + n(Ja.eta, 3) + (Ja.ok ? " (VERIFICADA)" : " (NÃO ATENDE)") + "." : null,
!ia ? "TI-01 - " + Ea + " trechos de fita/chapa " + n(((ba.secoes.FT && ba.secoes.FT.b) || 0.06) * 1000, 0) + " x " + n(((ba.secoes.FT && ba.secoes.FT.e) || 0.002) * 1000, 1) + " mm em X no plano das águas, painel a painel (nó em cada terça), vãos extremos, sob a telha/ripa, com tensor; dimensionada pela rigidez K_br,1 (NBR 7190-1, 6.6.2)." : null,
!ia && Da ? "TI-03 - " + Da + " trechos de fita em X nos planos verticais das linhas LB entre tesouras (vãos extremos), com as linhas longitudinais LB nos nós do banzo inferior (6.6.4, Figura 5)." : null,
ba.t2.contrav ? "K_br,1 medido x exigido: banzo superior " + n(ba.t2.contrav.BS.Kbr, 0) + " x " + n(ba.t2.contrav.BS.Kmin, 0) + " kN/m; banzo inferior " + n(ba.t2.contrav.BI.Kbr, 0) + " x " + n(ba.t2.contrav.BI.Kmin, 0) + " kN/m. F1d = Nd/150 = " + n(ba.t2.contrav.F1d.BS, 2) + " kN por nó (banzo superior)." : null,
Ga ? "DP - " + Ga + " diagonais de MLC " + n((Ia.b || 0) * 100, 0) + "x" + n((Ia.h || 0) * 100, 0) + " cm em X nos painéis das paredes, do pé do pilar ao frechal (mínimo de 2 painéis contraventados por fachada: primeiro e último vão); só tração no modelo, L0 = comprimento da diagonal; seção pelo laço (esbeltez e rigidez K_br,1)." : null,
Ga && Ka ? "CV-2 - força axial de cálculo na diagonal da parede = " + n(Ka.F_d, 2) + " kN (ELU e F1d = Nd/150); η = " + n(Ka.eta, 3) + (Ka.ok ? " (VERIFICADA)" : " (NÃO ATENDE)") + "; ligação: chapa interna t = 8 mm + pinos inox nas duas pontas." : null,
Fa ? "TI-02 - " + Fa + " trechos de fita em X nos planos das paredes (vãos extremos e oitões), do pé do pilar ao frechal, com tensor." : null,
da ? "N de cálculo na fita = " + n(da.N_d, 2) + " kN; η = " + n(da.eta, 3) + (da.ok ? " (VERIFICADA)" : " (NÃO ATENDE)") + ". " + da.parafusosPorPonta + " parafusos 5x50 por ponta." : null,
da ? { t: "Rk do parafuso 5x50: adotado pelo RT (24/10/2026), docs/madeira/CONFIRMACAO-RT.md.", attr: ' data-fonte="fita-rk"' } : null,
ba.t2.params.vedacaoRigida ? "VEDAÇÃO RÍGIDA informada pelo usuário (alvenaria/OSB estrutural): não há diagonais nas paredes; a vedação TEM de ser projetada para a força horizontal informada (premissa declarada, a validar pelo RT)." : "Sem vedação rígida estruturada nas paredes (premissa: nenhuma vedação rígida informada): a estabilidade lateral é das diagonais das paredes e dos pilares engastados."].filter(Boolean), $.nota * 0.95, { wmax: aa.x + aa.w - Ba - 3 });
d.legenda(Z, Ba, Ca + 4, [{ tipo: ia ? "ret" : "linha", cam: "MAD-PRINCIPAL", t: ia ? "diagonais de madeira em X (DX águas, DV vertical, DP paredes)" : "fita em X (TI-01 águas, TI-02 paredes)" }, { tipo: "ret", cam: "MAD-CONTEXTO", t: "pilares, frechais, terças e cumeeira (contexto)" }], $.nota * 0.9);
return { escala: "1:" + ja.esc0 + " e 1:" + wa.esc0 };
}
function S(Y) {
var Z = Y.res, _ = Z.ligacoes, $ = Z.ligacoesT2.ligacoes, aa = Y.d.pcs, ba = [];
function ca(pa) { return aa.filter(function (qa) { return qa.g === pa; }).length; }
var da = Z.secoes.P, ea = Y.d.pilares.length, fa = _.placaBase, ga = fa.dimensoes_mm, ha = fa.espessura_mm, ia = _.base;
var ja = ca("BI"), ka = ca("CB");
ba.push({ ferr: "Placa de base " + ga[0] + "x" + ga[1] + "x" + ha + " mm, aço A36 galv. a fogo" + (fa.solda && fa.solda.tipo === "penetracao-total" ? " (solda chapa-placa de penetração total)" : ""), cod: "-", fab: "-", mat: "ASTM A36 galv. fogo (NBR 6323)", qtd: ea, kg: ea * ga[0] / 1000 * ga[1] / 1000 * ha / 1000 * 7850, est: true, lig: "LG01" });
ba.push({ ferr: "Chapa em cruz t = 16 mm (" + (ia.chapa ? ia.chapa.largura_mm : 0) + " x " + Math.round(ia.comprimento * 1000 + d.FOLGA_PE) + " mm)", cod: "-", fab: "-", mat: "ASTM A36 galv. fogo", qtd: 2 * ea, kg: 2 * ea * 0.016 * (ia.chapa ? ia.chapa.largura_mm : 0) / 1000 * (ia.comprimento + d.FOLGA_PE / 1000) * 7850, est: true, lig: "LG01" });
ba.push({ ferr: "Pino liso inox Ø" + Math.round(ia.d * 1000) + " (base)", cod: "-", fab: "-", mat: "inox A4-70", qtd: 2 * ia.n * ea, kg: null, est: false, lig: "LG01" });
ba.push({ ferr: "Chumbador químico M20 A4-70", cod: "-", fab: "-", mat: "inox A4-70", qtd: fa.chumbadores.total * ea, kg: null, est: false, lig: "LG01" });
var la = Z.sistema === "tesoura" ? { noBanzoSuperior: ja * 2, noBanzoInferior: ja * 4, noPendural: ca("PD") * 4, noDiagonal: ca("DG") * 4, tesouraPilar: ja * 4, contravDiagonal: (ca("DX") + ca("DV")) * 4, contravParede: ca("DP") * 4, contravLB: ca("LB") * Math.max(0, ja - 2) * 2 } : { cumeeiraPilar: ca("PC") * 2, frechalPilar: (ca("P") + ca("PO")) * 2, contravDiagonal: (ca("DX") + ca("DV")) * 4, contravParede: ca("DP") * 4 };
var ma = { noBanzoSuperior: "TS-1", noBanzoInferior: "TS-2", noPendural: "TS-3", noDiagonal: "TS-4", tesouraPilar: "TS-5", contravDiagonal: "CV-1", contravParede: "CV-2", contravLB: "CV-3", cumeeiraPilar: "CP-1", frechalPilar: "CP-4" };
Object.keys(la).forEach(function (pa) {
var qa = $[pa]; if (!qa || !qa.pinos) return;
if ((pa === "noDiagonal" || pa === "noPendural") && qa.banzo && qa.banzo.BS && qa.banzo.BI) {
var ra = !!($.noBanzoInferior3 && $.noBanzoInferior3.nos && $.noBanzoInferior3.nos.BI && $.noBanzoInferior3.nos.BI.chapaUnica), sa = ra ? $.noBanzoInferior3.nos.BI : null;
var ta = ca(pa === "noDiagonal" ? "DG" : "PD"), ua = ra ? [qa.pinos, qa.banzo.BS.pinos] : [qa.pinos, qa.banzo.BS.pinos, qa.banzo.BI.pinos], va = Math.max.apply(null, ua.map(function (Ba) { return Ba.comprimento; })), wa = qa.chapa.largura_mm / 1000;
ua.forEach(function (Ba) { if (Ba.nc > 1 && Ba.centroGrupo) wa = Math.max(wa, 2 * Ba.centroGrupo.a + 4 * Ba.d); });
if (ra) {
ba.push({ ferr: "Chapa interna t = " + qa.chapa.t_mm + " mm, " + Math.round(wa * 1000) + " x " + Math.round((va + 0.05) * 1000) + " mm (" + ma[pa] + ", ponta no banzo superior)", cod: "-", fab: "-", mat: "ASTM A36 galv. fogo", qtd: ta, kg: (qa.chapa.t_mm / 1000) * wa * (va + 0.05) * 7850 * ta, est: true, lig: ma[pa] });
if (pa === "noDiagonal") { var xa = ca("DG"), ya = Math.max(0.03, sa.chapa.largura_mm / 1000), za = sa.chapa.comprimento_mm / 1000 + ($.noDiagonal.pinos.comprimento || 0.2) + ($.noPendural.pinos.comprimento || 0.2) + 0.05;
ba.push({ ferr: "Chapa interna ÚNICA do nó do banzo inferior t = " + qa.chapa.t_mm + " mm, " + Math.round(ya * 1000) + " x " + Math.round(za * 1000) + " mm (TS-2/TS-3/TS-4: grupos do banzo da escora e do tirante + pontas das duas almas)", cod: "-", fab: "-", mat: "ASTM A36 galv. fogo", qtd: xa, kg: (qa.chapa.t_mm / 1000) * ya * za * 7850 * xa, est: true, lig: "TS-2" }); }
} else
ba.push({ ferr: "Chapa interna t = " + qa.chapa.t_mm + " mm, " + Math.round(wa * 1000) + " x " + Math.round(va * 1000) + " mm (" + ma[pa] + ", pelo maior grupo)", cod: "-", fab: "-", mat: "ASTM A36 galv. fogo", qtd: la[pa], kg: (qa.chapa.t_mm / 1000) * wa * va * 7850 * la[pa], est: true, lig: ma[pa] });
ba.push({ ferr: "Pino inox Ø" + Math.round(qa.pinos.d * 1000) + " (" + ma[pa] + ", " + qa.pinos.n + " por ponta, na alma)", cod: "-", fab: "-", mat: "inox A4-70", qtd: qa.pinos.n * ta * 2, kg: null, est: false, lig: ma[pa] });
ba.push({ ferr: "Pino inox Ø" + Math.round(qa.banzo.BS.pinos.d * 1000) + " (" + ma[pa] + ", " + qa.banzo.BS.pinos.n + " no banzo superior por alma)", cod: "-", fab: "-", mat: "inox A4-70", qtd: qa.banzo.BS.pinos.n * ta, kg: null, est: false, lig: ma[pa] });
ba.push({ ferr: "Pino inox Ø" + Math.round(qa.banzo.BI.pinos.d * 1000) + " (" + ma[pa] + ", " + qa.banzo.BI.pinos.n + " no banzo inferior por alma)", cod: "-", fab: "-", mat: "inox A4-70", qtd: qa.banzo.BI.pinos.n * ta, kg: null, est: false, lig: ma[pa] });
return;
}
var Aa = (qa.chapa.t_mm / 1000) * (qa.chapa.largura_mm / 1000) * qa.pinos.comprimento * 7850;
ba.push({ ferr: "Chapa interna t = " + qa.chapa.t_mm + " mm, " + qa.chapa.largura_mm + " x " + Math.round(qa.pinos.comprimento * 1000) + " mm (" + ma[pa] + ")", cod: "-", fab: "-", mat: "ASTM A36 galv. fogo", qtd: la[pa], kg: Aa * la[pa], est: true, lig: ma[pa] });
ba.push({ ferr: "Pino inox Ø" + Math.round(qa.pinos.d * 1000) + " (" + ma[pa] + ", " + qa.pinos.n + " por chapa)", cod: "-", fab: "-", mat: "inox A4-70", qtd: qa.pinos.n * la[pa], kg: null, est: false, lig: ma[pa] });
if (qa.f90 && qa.f90.reforco && la[pa]) ba.push({ ferr: "Parafuso rosca total SFS WT-T 8,2 x 300 (reforço ⊥ às fibras contra o fendilhamento F90, " + qa.f90.reforco.parafusos + " por nó, " + ma[pa] + ")", cod: "WT-T-8,2x300", fab: "SFS", eta: "ETA-12/0063", mat: "aço c/ revestimento p/ classe de serviço", qtd: qa.f90.reforco.parafusos * la[pa], kg: null, est: false, lig: ma[pa] });
});
if (Z.sistema === "tesoura" && $.tercaTesoura) ba.push({ ferr: "Parafuso rosca total SFS WT-T 8,2 x 300 (terça-banzo, " + $.tercaTesoura.porApoio + " por apoio)", cod: "WT-T-8,2x300", fab: "SFS", eta: "ETA-12/0063", mat: "aço c/ revestimento p/ classe de serviço", qtd: ca("T") * ja * $.tercaTesoura.porApoio, kg: null, est: false, lig: "TS-6" });
if (Z.sistema === "cumeeira") {
if ($.caibroCumeeira) ba.push({ ferr: "Parafuso rosca total SFS WT-T 8,2 x 300 (caibro-cumeeira, " + $.caibroCumeeira.porApoio + " por apoio)", cod: "WT-T-8,2x300", fab: "SFS", eta: "ETA-12/0063", mat: "aço c/ revestimento p/ classe de serviço", qtd: ka * $.caibroCumeeira.porApoio, kg: null, est: false, lig: "CP-2" });
ba.push({ ferr: "Assento deslizante do caibro: chapa de apoio 8 x 200 mm com furo oblongo + cinta de tração", cod: "-", fab: "-", mat: "ASTM A36 galv. fogo", qtd: ka, kg: ka * 0.008 * 0.2 * (da.b || 0.2) * 7850, est: true, lig: "CP-3", un: "cj" });
}
var na = {}; Y.d.fitas.forEach(function (pa) { var qa = Math.sqrt(Math.pow(pa.p1[0] - pa.p0[0], 2) + Math.pow(pa.p1[1] - pa.p0[1], 2) + Math.pow(pa.p1[2] - pa.p0[2], 2)); na[pa.g] = (na[pa.g] || 0) + qa; });
var oa = (na.FX || 0) + (na.FP || 0);
if ($.fita && oa > 0) ba.push({ ferr: "Fita metálica perfurada 60 x 2,0 mm em X (" + (na.FX ? "águas TI-01 e " : "") + "paredes TI-02) + " + $.fita.parafusosPorPonta + " parafusos 5x50/ponta + tensor", cod: "-", fab: "-", mat: "ASTM A36 galv. fogo (ou inox)", qtd: m(oa, 2), kg: oa * 0.06 * 0.002 * 7850, est: true, lig: "E07", un: "m" });
return ba;
}
function T(Y) {
var Z = Y.D, _ = Y.geo.area, $ = Z.E.T, aa = S(Y);
var ba = e.tituloVista(Z, _.x + 4, _.y + 2, "TABELA DE FERRAGENS E CONECTORES", "SEM ESCALA - * kg estimado (volume da chapa x 7.850 kg/m3); a definir = sem código do fabricante/ETA (quadro de pontos a confirmar, folha E06)") + 2;
var ca = [{ t: "ITEM" }, { t: "FERRAGEM", al: "E" }, { t: ["CÓDIGO DO", "FABRICANTE"] }, { t: "FABRICANTE" }, { t: "ETA / FICHA" }, { t: ["MATERIAL /", "ACABAMENTO"], al: "E" }, { t: "QTD" }, { t: "UN." }, { t: "kg" }, { t: "LIGAÇÃO" }];
var da = 0, ea = aa.map(function (ga, ha) {
da += ga.kg || 0; var ia = ga.cod === "-";
return [String(ha + 1), { t: ga.ferr, al: "E" }, ia ? { t: "a definir (" + d.ponto(Y, "ferragem-codigo", "E11", "Código do fabricante e ETA dos pinos, chapas, placa e chumbadores: vêm do dimensionamento (ligações), não de catálogo", "", "RT/fabricante") + ")", attr: ' data-pend="ferragem-' + (ha + 1) + '"' } : ga.cod, ia ? { t: "-" } : ga.fab, ia ? { t: "a definir" } : ga.eta,
{ t: ga.mat, al: "E" }, { t: ga.qtd == null ? "-" : e.br(ga.qtd, ga.un === "m" ? 2 : 0), attr: ' data-ferr-qtd="' + (ha + 1) + '|' + ga.qtd + '"' }, ga.un || "un", ga.kg ? e.br(ga.kg, 1) + (ga.est ? " *" : "") : "-", ga.lig];
});
ea.push({ total: ["", { t: "TOTAL kg (itens com massa)" }, "", "", "", "", "", "", { t: e.br(da, 1) }, ""] });
var fa = Z.tabela(_.x + 4, _.y + 2 + ba, ca, ea, { fs: $.tabela, hl: 5.6 });
Z.textos(_.x + 4, _.y + 2 + ba + fa.h + 6, [
"Quantidade escrita uma vez por ligação e totalizada aqui (" + (Y.res.sistema === "tesoura" ? "nós da tesoura: cada extremidade de barra = um grupo de pinos na barra e outro na peça em que ela se prende" : "nós da cumeeira portante, do frechal e do contraventamento: cada ligação = um grupo de pinos na barra e outro na peça em que ela se prende") + ", como no orçamento). Conector de catálogo (SFS WT-T): conferir o relatório de avaliação ETA-12/0063.",
"Alumínio nunca em contato com aço (galvânica); eletrolítico NÃO em área externa.",
"Itens 'a definir': pinos, chapas, placa e chumbadores vêm do dimensionamento (ligações), não de catálogo; o código do fabricante e a ETA entram no quadro 'Pontos a confirmar' (folha E06)."], $.nota * 0.95, { wmax: _.w - 10 });
return { escala: "SEM ESCALA" };
}
function U(Y) {
var Z = [];
if (Y.semSolucao) Z.push("O dimensionamento não encontrou solução: projeto NÃO EMITIDO para execução.");
if (Y.ligacoes && Y.ligacoes.ok === false) Z.push("Ligação da base que NÃO ATENDE: ver folha E06 (LG01) e o memorial.");
if (Y.ligacoesT2 && Y.ligacoesT2.ok === false) Z.push("Ligação dos nós que NÃO ATENDE: ver folha E06.");
k(Y.auditoria && Y.auditoria.achados).forEach(function (_) { Z.push("Auditoria: " + String(_.mensagem || "").slice(0, 110)); });
return Z;
}
function V(Y, Z, _) {
var $ = U(Y.res).map(function (da) { return { t: da, cor: f }; });
var aa = ["E01 - Locação, bases e reações", "E02 - Decks: NÃO SE APLICA", "E03 - Planta de cobertura", "E04 - " + (Y.res.sistema === "tesoura" ? "Elevação da tesoura cotada" : "Pórtico da cumeeira portante"), "E05 - Cortes e elevações gerais", "E06 - Detalhes das ligações; pontos a confirmar",
"E07 - Contraventamento", "E08 - Oficina: por conta do fabricante a partir do IFC (nota)", "E09 - Painéis CLT: NÃO SE APLICA", "E10 - Tabela de peças", "E11 - Tabela de ferragens", "E12 - Manual de montagem: caderno A3 separado"];
var ba = [
"Cotas e seções de madeira em centímetros; ferragem e chapa em milímetros; níveis em metros. Não medir no desenho.",
"Marca da peça: {marca} - {classe} - {b}x{h} x {L} (cm), igual em todas as folhas, na tabela e no IFC.",
"MLC: classe " + _ + " (EN 14080), nunca inferior à do memorial; certificado do lote na entrega. Lamela máx. 45 mm (ficha); umidade de entrega 12 % +/- 2 %.",
"Tratamento NBR 16143 e acabamento: conforme tabela E10; peça sem definição fica 'a definir' no quadro de pontos a confirmar. Proteção de topo em toda peça exposta.",
"Ferragem inox A4 ou galvanizada a fogo em área externa/litorânea; alumínio não toca o aço. Mínimo de 2 fixadores onde o fixador é o caminho principal da carga.",
"Espaçamentos a1-a4 cotados são os do cálculo (mínimo da NBR 7190-1:2022, Tab. 14, ao lado); não reduzir em obra. Madeira nunca em contato com o concreto.",
"Tolerâncias EN 14080: largura +/- 2 mm; h <= 400 mm: +4/-2 mm; h > 400 mm: +1 %/-0,5 %; empenamento 4 mm em 2 m.",
"Desenho de oficina por conta do fabricante a partir do IFC/BTLx, com aprovação da RT antes da fabricação (TFEC 061719).",
"VERMELHO = o que impede emitir (ligação que não atende, achado aberto da auditoria): não fabricar nem comprar o item antes de resolver. Os pontos a confirmar e os valores adotados ficam em preto, no quadro da folha E06.",
"Não modelados no cálculo (declarado): vergas de vidro, caibros secundários, vento oblíquo de duas águas (a Tabela 5 da NBR 6123 não traz coeficientes; a torção por excentricidade, 6.6, está modelada); travamento inferior de terças e caibros = vão (a favor da segurança) até o RT definir os bloqueadores.",
"Projeto executivo - revisão " + Z + "."];
var ca = [];
if (Y.op && Y.op.preliminar) ca.push({ titulo: "PRELIMINAR — NÃO ATENDE", cor: f, itens: [{ t: "Estrutura que NÃO atende: documento PRELIMINAR, não serve para compra, fabricação nem execução.", cor: f }] }); if ($.length) ca.push({ titulo: "NÃO EMITIR PARA EXECUÇÃO", cor: f, itens: $ });
ca.push({ titulo: "LISTA DE DESENHOS", itens: aa }, { titulo: "NOTAS GERAIS", numerar: true, itens: ba }, { titulo: "NORMAS", itens: ["NBR 7190-1:2022; NBR 7190:1997 Anexo A (desenho)", "EN 14080; EN 1995-1-1", "NBR 6123:2023/1988, 6120:2019, 8681:2003", "NBR 16143 (preservação)"] });
return ca;
}
function W(Y, Z) {
Z = Z || {};
var _ = [];
if (!c || !d || !e) return { ok: false, folhas: [], avisos: ["js/madengpranchas.js não carregou."] };
var $ = d.PR();
if (!$ || !$.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
if (!Y || !Y.t2 || !Y.fonte || !k(Y.fonte.pecas).length || !Y.ligacoes || !Y.ligacoesT2 || !Y.secoes) return { ok: false, folhas: [], avisos: ["Resultado do cálculo da T2 sem fonte/ligações: não há pranchas."] };
var aa = e.estilo(Z.padrao);
Object.keys(d.PADRAO_ENG.base).forEach(function (va) { var wa = aa.camadas[d.PADRAO_ENG.base[va]]; aa.camadas[va] = { mm: wa.mm, dash: wa.dash, cor: wa.cor }; });
var ba = $.FORMATOS[Z.formato] ? Z.formato : "A1", ca = $.geometria(ba, "paisagem", "RA");
var da = d.txt(Z.codigo).trim() || "EST-MAD-ENG", ea = (d.txt(Z.revisao).trim() || "R00").toUpperCase(), fa = d.txt(Z.data).trim() || d.hoje();
var ga = d.txt(Z.classe) || d.classeDe(o(Y));
var ha = { res: Y, E: aa, geo: ca, op: Z, rev: ea, avisos: _, classe: ga, pc: [], cels: [] };
ha.d = q(Y); ha.pend = ha.d.pend;
var ia = [["E01", "locacao", z], ["E03", "cobertura", A], ["E04", "porticos", C], ["E05", "cortes", D]];
var ja = P(ha);
ja.forEach(function (va, wa) { var xa = ["06A", "06B", "06C", "06D"][wa]; ia.push(["E06", "ligacoes-" + xa.slice(2).toLowerCase(), function (ya) { return Q(ya, va); }, xa]); });
ia.push(["E07", "contraventamento", R], ["E10", "pecas", d.folhaE10], ["E11", "ferragens", T]);
var ka = [];
ia.forEach(function (va) {
var wa = new e.Desenho(aa, Z.depurar ? [] : null), xa = {}, ya = {};
Object.keys(ha).forEach(function (Aa) { xa[Aa] = ha[Aa]; }); xa.D = wa; xa.rotulo = va[3] || va[0].slice(1);
var za = d.PADRAO_ENG.folhas[va[0]] + (va[3] ? " (" + (va[3].charCodeAt(2) - 64) + "/" + ja.length + ")" : "");
if (va[0] === "E04") za = (Y.sistema === "tesoura" ? "TESOURA - ELEVAÇÃO COTADA, SEÇÕES E NÓS" : "PÓRTICO DA CUMEEIRA PORTANTE - ELEVAÇÃO COTADA");
try { ya = va[2](xa) || {}; } catch (Aa) { _.push("Folha " + va[0] + ": " + (Aa && Aa.message ? Aa.message : String(Aa)) + (Aa && Aa.stack ? " @ " + String(Aa.stack).split("\n")[1] : "")); wa.texto(ca.area.x + 10, ca.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", aa.T.titulo, { cor: f }); }
ka.push({ def: va, D: wa, escala: ya.escala || "INDICADA", rotulo: xa.rotulo, titulo: za });
});
var la = ka.filter(function (va) { return va.def[3]; }); la = la[la.length - 1];
if (la) { var ma = {}; Object.keys(ha).forEach(function (va) { ma[va] = ha[va]; }); ma.D = la.D; ma.rotulo = la.rotulo; try { d.quadroPontos(ma); } catch (va) { _.push("Quadro de pontos a confirmar: " + (va && va.message ? va.message : String(va))); } }
var na = Z.empresa, oa = na && typeof na === "object" ? na : null, pa = ea.replace(/^R/i, "") || "00";
var qa = $.normalizar({ id: "madengt2pranchas", nome: "Estrutura de madeira engenharada (T2, duas águas) - projeto executivo", formato: ba, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: oa ? "" : d.txt(na), responsavel: d.txt(Z.responsavel), registro: d.txt(Z.registro), titulo: d.txt(Z.tituloProfissional), obra: d.txt((Z.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + (Z.obra || "")), proprietario: d.txt(Z.proprietario),
contratante: d.txt(Z.contratante), local: d.txt(Z.local), codigo: da, data: fa, revisoes: [[pa, d.txt(Z.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", fa]] },
folhas: ka.map(function (va, wa) { return { id: va.def[1], n: wa + 1, conteudo: va.titulo, escala: va.escala, numero: da + " " + ea }; }) });
var ra = V(ha, ea, ga), sa = {};
Object.keys(d.MP.PADRAO_MAD.camadas).forEach(function (va) { sa[va] = d.MP.PADRAO_MAD.camadas[va]; }); Object.keys(d.PADRAO_ENG.layers).forEach(function (va) { sa[va] = d.PADRAO_ENG.layers[va]; });
var ta = ka.map(function (va, wa) {
var xa = va.D, ya = qa.folhas[wa], za = ca.papel.w, Aa = ca.papel.h, Ba = ca.moldura, Ca = new e.Desenho(aa, null);
Ca.ret(Ba.x, Ba.y, Ba.w, Ba.h, "MAD-MOLDURA");
if (!e.colunaNotas(Ca, ca, ra) && wa === 0) _.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
var Da = va.rotulo + "/12";
e.carimbo(Ca, qa, ya, ca, oa, Z.logo || null, Da);
var Ea = da + "-E" + va.rotulo;
var Fa = '<svg xmlns="http://www.w3.org/2000/svg" width="' + e.n(za) + 'mm" height="' + e.n(Aa) + 'mm" viewBox="0 0 ' + e.n(za) + " " + e.n(Aa) + '" font-family="' + e.FONTE + '" data-folha="' + va.def[1] + '" data-numero="' + e.esc(Ea) + '">' +
"<title>" + e.esc(Ea + " - " + va.titulo + " - " + ea) + "</title>" + '<rect x="0" y="0" width="' + e.n(za) + '" height="' + e.n(Aa) + '" fill="#fff"/>' + '<g data-corpo="1">' + xa.svg() + "</g>" + Ca.svg() + '<text x="' + e.n(za / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + e.esc((Z.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + d.FAIXA) + "</text></svg>";
var Ga = { id: va.def[1], rotulo: va.rotulo, numero: Ea, titulo: va.titulo, formato: ba, escala: va.escala, svg: Fa, rotuloCarimbo: Da };
Ga.dxf = { familia: "madeira", pr: qa, folha: ya, geo: ca, empresa: oa, rotulo: Da, logo: !!Z.logo, padrao: Z.padrao || null, camadas: sa, tituloH: aa.T.titulo, codigo: da };
if (Z.depurar) Ga.caixasTexto = xa.caixas;
return Ga;
});
ta.forEach(function (va) { if (/NaN|undefined/.test(va.svg)) _.push("Folha " + va.numero + ": há valor inválido (NaN/undefined) no desenho."); });
var ua = (ha.rows || []).map(function (va) { return va; });
return { ok: true, folhas: ta, avisos: _, tabela: ha.d.marcas.tab, ferragens: S(ha), reacoes: Object.keys(Y.reacoes || {}).map(function (va) { var wa = Y.reacoes[va]; return { no: va, mem: wa.mem, Nmax: wa.Nmax, Nmin: wa.Nmin, Hmax: wa.Hmax, Mmax: wa.Mmax }; }), marcas: ha.d.marcas.porId,
desenhaveis: ha.d.pcs, celulas: ha.cels, pontos: ha.pc, naoEmitir: U(Y), linhasReac: ua };
}
var X = { gerar: W, pecasMembros: p, contexto: q, ferragens: function (Y) { return S({ res: Y, d: q(Y) }); }, naoEmitir: U };
a.MadEngT2 = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
