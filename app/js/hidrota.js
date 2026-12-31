/*RA:d0f31a62fac51f74e73942190a74a804:11e808290ea51cc8e31afc118ee44817*/
(function (a) {
"use strict";
function b(Qc, Rc) {
if (a[Qc]) return a[Qc];
if (typeof require === "function") { try { return require(Rc); } catch (Sc) {} }
return null;
}
function c() { return b("BimInst", "./biminst.js"); }
var d = "Saida_esgoto", e = "curva", f = "joelho";
function g(Qc) { Qc = Qc && typeof Qc === "object" && Qc.inst ? Qc.inst[d] : (Qc && typeof Qc === "object" ? Qc[d] : Qc); return /^joelho/i.test(String(Qc == null ? "" : Qc)) ? f : e; }
function h(Qc) {
return Qc === "esgoto" || Qc === "pluvial" ? [{ id: e, rotulo: "Curva longa 90°", tipo: "curva90" }, { id: f, rotulo: "Joelho 90°", tipo: "joelho90" }] : [];
}
function i(Qc) {
var Rc = b("HidGeo", "./biminstgeo.js"), Sc = c(), Tc = Math.round(Qc); if (!Rc || !Rc.cotasConexao || !Sc || !Sc.conexaoNoCatalogo || !(Sc.conexaoNoCatalogo("pvc_esgoto", "joelho90", Tc) || (Sc.joelhoOrcado && Sc.joelhoOrcado("joelho90", "pvc_esgoto", Tc, "esgoto", "ramal")))) return null;
try { var Uc = Rc.cotasConexao("pvc_esgoto", "joelho90", Tc); return Uc && Uc.z > 0 ? Uc.z / 1000 : null; } catch (Vc) { return null; }
}
function j(Qc, Rc, Sc) {
if (Rc.entram.length || Rc.sai == null || i(Sc) == null) return false;
var Tc = Qc.arestas[Rc.sai], Uc = Qc.nos[Tc.de], Vc = Qc.nos[Tc.para], Wc = la(Uc, Vc);
return Wc > v && Math.abs((Qc.Y ? Qc.Y[Tc.de] - Qc.Y[Tc.para] : 0)) < Wc;
}
var k = 50;
function l(Qc) {
if (!Qc) return false;
if (Qc.baldrame === true) return true;
var Rc = [Qc.funcao, Qc.funcaoViga, Qc.tipoViga, Qc.classe, Qc.subtipo, Qc.categoria, Qc.uso, Qc.nome, Qc.rotulo].map(t).join(" ");
if (/baldrame/i.test(Rc)) return true;
return [Qc.marca, Qc.rotulo, Qc.nome].some(function (Sc) { return /^\s*vb([-_ .]?\d+\w*)?\s*$/i.test(t(Sc)); });
}
function m(Qc) {
if (!Qc) return false;
if (Qc.cinta === true) return true;
var Rc = [Qc.funcao, Qc.funcaoViga, Qc.tipoViga, Qc.classe, Qc.subtipo, Qc.categoria, Qc.uso].map(t).join(" ");
if (/cinta|amarra[cç]/i.test(Rc)) return true;
return [Qc.marca, Qc.rotulo, Qc.nome, Qc.id].some(function (Sc) { return /^\s*(cinta(\W.*)?|c[ib]([-_ .]?\d+\w*)?)\s*$/i.test(t(Sc)); });
}
function n(Qc) { var Rc = s(Qc && (Qc.limiteDnCintaMm != null ? Qc.limiteDnCintaMm : (Qc.limite_dn_embutir_cinta_mm != null ? Qc.limite_dn_embutir_cinta_mm : Qc.limiteDnEmbutirCintaMm)), k); return Rc > 0 ? Rc : k; }
function o(Qc, Rc) { return s(Qc, 0) <= n(Rc) + v; }
function p() { return b("HidNormas", "./hidnormas.js"); }
function q() { return b("HidCriterios", "./hidcriterios.js"); }
function r(Qc) { return Array.isArray(Qc) ? Qc : []; }
function s(Qc, Rc) { if (Qc === null || Qc === undefined || Qc === "") return Rc; var Sc = Number(Qc); return isFinite(Sc) ? Sc : Rc; }
function t(Qc) { return Qc == null ? "" : String(Qc); }
function u(Qc) { return Qc == null ? Qc : JSON.parse(JSON.stringify(Qc)); }
var v = 1e-6;
var w = 10000;
var x = Infinity;
function y(Qc) { return Math.round(Qc * w) / w; }
function z(Qc) { return Math.ceil(Qc * w - v) / w; }
function A(Qc) { return Math.floor(Qc * w + v) / w; }
function B(Qc) { return (Math.round(Qc * 100) / 100).toFixed(2).replace(".", ","); }
function C(Qc) { return Qc / 1000 / 2; }
function D(Qc, Rc, Sc) { var Tc = { texto: Qc, elementos: r(Rc).filter(function (Uc) { return Uc != null; }) }; if (Sc) Tc.acao = Sc; return Tc; }
function E(Qc, Rc, Sc) { var Tc = D(Qc, Rc, Sc); Tc.erro = Qc; return Tc; }
function F(Qc, Rc, Sc) { var Tc = D(Qc, Rc, Sc); Tc.chave = "rota.cota_fluxo"; return Tc; }
function G(Qc, Rc, Sc, Tc) { var Uc = D(Rc, Sc, Tc); Uc.chave = Qc; Uc.motivo = Rc; return Uc; }
var H = G;
var I = { x: 0, z: 0 };
function J(Qc, Rc) { return "(" + B(Qc + I.x) + "; " + B(Rc + I.z) + ")"; }
function K(Qc, Rc, Sc) { return { x: y(Qc), y: Rc == null ? null : y(Rc), z: y(Sc) }; }
function L(Qc) { return Math.ceil(Qc * 100 - v) / 100; }
function M(Qc) { return String(Math.round(Qc * 100)); }
var N = {
passo: 0.05,
margem: 0.6,
chanfro: 0.15,
margemNo: 0.08,
quedaMin: 0.05,
folga: 0.03,
cobrimento: 0.02,
alturaEnchimento: 0.30,
reservaVentilacao: 0,
alturaRamalAF: 1.20,
peDireito: 2.50,
alturaPlenoInferior: 0.40,
alturaVentForro: 0.25,
espacamentoEntradas: 0.10,
afastamento: 0.10,
distanciaRegistro: 0.20,
tolFace: 0.05,
raioTerminal: 0.30,
recuoCaixaGordura: 0.50,
embutir: 0.05,
maxEstados: 400000
};
var O = { conexao: 0.5, parede: 1.0, laje: 1.5, viga: 5.0, proximidade: 0.3, interferencia: 2.0, criterio: 1.0 };
var P = {
parede: { nome: "Embutido na parede", af: "parede", es: "enchimento",
texto: "água fria embutida na parede na altura do ramal, descendo a cada ponto; esgoto no enchimento do piso" },
piso: { nome: "Pelo piso (enchimento)", af: "enchimento", es: "enchimento",
texto: "água fria e esgoto no enchimento do piso; a água sobe a cada ponto" },
forro: { nome: "Pelo forro", af: "forro", es: "forroInferior",
texto: "água fria no forro do ambiente, descendo a cada ponto; esgoto sob a laje, no forro do pavimento de baixo" }
};
var Q = { nome: "Esgoto pelo forro de baixo, água na parede", af: "parede", es: "forroInferior",
texto: "água fria embutida na parede na altura do ramal; esgoto sob a laje, no forro do pavimento de baixo" };
function R(Qc, Rc) { return Qc === "forro" && Rc && Rc.aguaNaParede ? Q : P[Qc]; }
var S = ["parede", "piso", "forro"];
var T = 0.05;
var U = 1.0;
var V = { fator: 1.5, sobra: 0.40 }, W = 6, X = 40, Y = {}, Z = 0;
var _ = 0.002, $ = 20;
var aa = { min: 0.35, max: 1.25, usual: 0.60, degrau: 0.09 };
var ba = { bacia_caixa_acoplada: 1, bacia_valvula: 1 };
var ca = { caixa_sifonada: 1, ralo_sifonado: 1 };
var da = { espera_maquina: "maquina_lavar_roupa" };
var ea = { lavatorio: 1, chuveiro: 1, chuveiro_eletrico: 1, bide: 1, banheira: 1, ralo_seco: 1, maquina_lavar_roupa: 1, maquina_lavar_louca: 1 };
var fa = ["pia_cozinha"];
var ga = "hid-caixa-gordura", ha = 0.15;
var ia = ["tanque", "maquina_lavar_roupa"];
var ja = { bacia_caixa_acoplada: 1, bacia_valvula: 1, lavatorio: 1, pia_cozinha: 1, tanque: 1, mictorio: 1, bide: 1 };
var ka = "ra-registro-gaveta";
function la(Qc, Rc) { var Sc = Qc.x - Rc.x, Tc = Qc.z - Rc.z; return Math.sqrt(Sc * Sc + Tc * Tc); }
function ma(Qc, Rc) { var Sc = Qc.x - Rc.x, Tc = Qc.y - Rc.y, Uc = Qc.z - Rc.z; return Math.sqrt(Sc * Sc + Tc * Tc + Uc * Uc); }
function na(Qc, Rc) { var Sc = false; for (var Tc = 0, Uc = Rc.length - 1; Tc < Rc.length; Uc = Tc++) { var Vc = Rc[Tc], Wc = Rc[Uc]; if ((Vc.z > Qc.z) !== (Wc.z > Qc.z) && Qc.x < (Wc.x - Vc.x) * (Qc.z - Vc.z) / (Wc.z - Vc.z) + Vc.x) Sc = !Sc; } return Sc; }
function oa(Qc, Rc) { var Sc = x; for (var Tc = 0, Uc = Rc.length - 1; Tc < Rc.length; Uc = Tc++) Sc = Math.min(Sc, qa(Qc, Rc[Uc], Rc[Tc]).d); return Sc; }
function pa(Qc, Rc) { var Sc = la(Qc, Rc) || 1; return { x: (Rc.x - Qc.x) / Sc, z: (Rc.z - Qc.z) / Sc }; }
function qa(Qc, Rc, Sc) {
var Tc = Sc.x - Rc.x, Uc = Sc.z - Rc.z, Vc = Tc * Tc + Uc * Uc, Wc = Vc > 0 ? ((Qc.x - Rc.x) * Tc + (Qc.z - Rc.z) * Uc) / Vc : 0;
Wc = Math.max(0, Math.min(1, Wc));
var Xc = Qc.x - (Rc.x + Tc * Wc), Yc = Qc.z - (Rc.z + Uc * Wc);
return { d: Math.sqrt(Xc * Xc + Yc * Yc), t: Wc };
}
function ra(Qc, Rc, Sc, Tc) {
function Uc(Zc, _c, $c) { var ad = (_c.x - Zc.x) * ($c.z - Zc.z) - (_c.z - Zc.z) * ($c.x - Zc.x); return Math.abs(ad) < v ? 0 : (ad > 0 ? 1 : -1); }
var Vc = Uc(Qc, Rc, Sc), Wc = Uc(Qc, Rc, Tc), Xc = Uc(Sc, Tc, Qc), Yc = Uc(Sc, Tc, Rc);
return Vc !== Wc && Xc !== Yc && Vc !== 0 && Wc !== 0 && Xc !== 0 && Yc !== 0;
}
function sa(Qc, Rc, Sc, Tc) {
if (ra(Qc, Rc, Sc, Tc)) return 0;
return Math.min(qa(Qc, Sc, Tc).d, qa(Rc, Sc, Tc).d, qa(Sc, Qc, Rc).d, qa(Tc, Qc, Rc).d);
}
function ta(Qc, Rc, Sc, Tc, Uc) {
if (Math.min(Qc.x, Rc.x) - Math.max(Sc.x, Tc.x) >= Uc || Math.min(Sc.x, Tc.x) - Math.max(Qc.x, Rc.x) >= Uc || Math.min(Qc.z, Rc.z) - Math.max(Sc.z, Tc.z) >= Uc || Math.min(Sc.z, Tc.z) - Math.max(Qc.z, Rc.z) >= Uc) return false;
return sa(Qc, Rc, Sc, Tc) < Uc;
}
function ua(Qc, Rc, Sc, Tc) {
var Uc = Rc.x - Qc.x, Vc = Rc.y - Qc.y, Wc = Rc.z - Qc.z, Xc = Tc.x - Sc.x, Yc = Tc.y - Sc.y, Zc = Tc.z - Sc.z, _c = Qc.x - Sc.x, $c = Qc.y - Sc.y, ad = Qc.z - Sc.z;
var bd = Uc * Uc + Vc * Vc + Wc * Wc, cd = Xc * Xc + Yc * Yc + Zc * Zc, dd = Xc * _c + Yc * $c + Zc * ad, ed, fd;
if (bd <= v && cd <= v) return ma(Qc, Sc);
if (bd <= v) { ed = 0; fd = Math.max(0, Math.min(1, dd / cd)); }
else {
var gd = Uc * _c + Vc * $c + Wc * ad;
if (cd <= v) { fd = 0; ed = Math.max(0, Math.min(1, -gd / bd)); }
else {
var hd = Uc * Xc + Vc * Yc + Wc * Zc, id = bd * cd - hd * hd;
ed = id > v ? Math.max(0, Math.min(1, (hd * dd - gd * cd) / id)) : 0;
fd = (hd * ed + dd) / cd;
if (fd < 0) { fd = 0; ed = Math.max(0, Math.min(1, -gd / bd)); }
else if (fd > 1) { fd = 1; ed = Math.max(0, Math.min(1, (hd - gd) / bd)); }
}
}
var jd = (Qc.x + Uc * ed) - (Sc.x + Xc * fd), kd = (Qc.y + Vc * ed) - (Sc.y + Yc * fd), ld = (Qc.z + Wc * ed) - (Sc.z + Zc * fd);
return Math.sqrt(jd * jd + kd * kd + ld * ld);
}
function va(Qc, Rc, Sc) {
if (!Qc || !Rc) return null;
var Tc = { x: s(Qc.x, NaN), z: s(Qc.z, NaN) }, Uc = { x: s(Rc.x, NaN), z: s(Rc.z, NaN) };
if (!isFinite(Tc.x) || !isFinite(Tc.z) || !isFinite(Uc.x) || !isFinite(Uc.z)) return null;
var Vc = la(Tc, Uc); if (!(Vc > v) || !(Sc > 0)) return null;
var Wc = pa(Tc, Uc);
return { cx: (Tc.x + Uc.x) / 2, cz: (Tc.z + Uc.z) / 2, ux: Wc.x, uz: Wc.z, hl: Vc / 2, hw: Sc / 2, p1: Tc, p2: Uc };
}
function wa(Qc, Rc, Sc, Tc, Uc) {
var Vc = Math.cos(s(Uc, 0)), Wc = Math.sin(s(Uc, 0));
return { cx: Qc, cz: Rc, ux: Vc, uz: -Wc, hl: Sc / 2, hw: Tc / 2 };
}
function xa(Qc, Rc, Sc) { var Tc = Rc - Qc.cx, Uc = Sc - Qc.cz; return { u: Tc * Qc.ux + Uc * Qc.uz, v: -Tc * Qc.uz + Uc * Qc.ux }; }
function ya(Qc, Rc, Sc, Tc) { var Uc = Rc - Qc.cx, Vc = Sc - Qc.cz; return Math.abs(Uc * Qc.ux + Vc * Qc.uz) <= Qc.hl + Tc + v && Math.abs(-Uc * Qc.uz + Vc * Qc.ux) <= Qc.hw + Tc + v; }
function za(Qc, Rc) {
var Sc = Math.abs(Qc.ux), Tc = Math.abs(Qc.uz), Uc = Qc.hl + Rc, Vc = Qc.hw + Rc, Wc = Uc * Sc + Vc * Tc + Sa, Xc = Uc * Tc + Vc * Sc + Sa;
return { ob: Qc, x0: Qc.cx - Wc, x1: Qc.cx + Wc, z0: Qc.cz - Xc, z1: Qc.cz + Xc };
}
function Aa(Qc, Rc, Sc, Tc) {
var Uc = Rc.x - Qc.cx, Vc = Rc.z - Qc.cz, Wc = Sc.x - Qc.cx, Xc = Sc.z - Qc.cz, Yc = Uc * Qc.ux + Vc * Qc.uz, Zc = Wc * Qc.ux + Xc * Qc.uz, _c = Qc.hl + Tc;
if ((Yc > _c + v && Zc > _c + v) || (Yc < -_c - v && Zc < -_c - v)) return false;
var $c = -Uc * Qc.uz + Vc * Qc.ux, ad = -Wc * Qc.uz + Xc * Qc.ux, bd = Qc.hw + Tc;
if (($c > bd + v && ad > bd + v) || ($c < -bd - v && ad < -bd - v)) return false;
var cd = Zc - Yc, dd = ad - $c, ed = 0, fd = 1, gd;
if (Math.abs(cd) < v) { if (Yc + _c < -v || _c - Yc < -v) return false; }
else {
gd = (cd > 0 ? Yc + _c : _c - Yc) / -Math.abs(cd); if (gd > fd) return false; if (gd > ed) ed = gd;
gd = (cd > 0 ? _c - Yc : Yc + _c) / Math.abs(cd); if (gd < ed) return false; if (gd < fd) fd = gd;
}
if (Math.abs(dd) < v) { if ($c + bd < -v || bd - $c < -v) return false; }
else {
gd = (dd > 0 ? $c + bd : bd - $c) / -Math.abs(dd); if (gd > fd) return false; if (gd > ed) ed = gd;
gd = (dd > 0 ? bd - $c : $c + bd) / Math.abs(dd); if (gd < ed) return false; if (gd < fd) fd = gd;
}
return fd - ed > v;
}
function Ba(Qc, Rc, Sc, Tc) { return Qc < Tc - v && Rc > Sc + v; }
function Ca(Qc) {
var Rc = (Qc && Qc.parametros) || {}, Sc = { assumidos: [] };
Object.keys(N).forEach(function (Vc) {
Sc[Vc] = s(Rc[Vc], N[Vc]);
if (Rc[Vc] == null && Vc !== "maxEstados" && Vc !== "margem") Sc.assumidos.push(Vc);
});
Sc.pesos = {}; Object.keys(O).forEach(function (Vc) { Sc.pesos[Vc] = s((Rc.pesos || {})[Vc], O[Vc]); });
Sc.estrategias = r(Rc.estrategias).filter(function (Vc) { return P[Vc]; });
if (!Sc.estrategias.length) Sc.estrategias = S.slice();
Sc.terreo = !!Rc.terreo;
Sc.rapido = !!Rc.rapido;
Sc.reservaTe = Rc.reservaTe === true;
Sc.atravessarViga = !!Rc.atravessarViga;
Sc.unirNaCaixa = r(Rc.unirNaCaixa).map(String);
Sc.margemAmpla = s(Rc.margemAmpla, Db);
Sc.tracadoParcial = Rc.tracadoParcial === true;
Sc.rasaAgua = Rc.rasaAgua !== false;
Sc.chegadaPrumo = Rc.chegadaPrumo !== false;
Sc.transposicao = Rc.transposicao !== false;
Sc.limiteDnCintaMm = s(Rc.limite_dn_embutir_cinta_mm != null ? Rc.limite_dn_embutir_cinta_mm : Rc.limiteDnEmbutirCintaMm, k);
Sc.embutirExtraAF = Math.max(0, s(Rc.embutirExtraAF, 0));
Sc.dn = Rc.dn || {};
Sc.declividade = s(Rc.declividade, 0);
Sc.prefixo = t(Rc.prefixo) || "hr-";
Sc.cotaForroInferior = s(Rc.cotaForroInferior, null);
Sc.cotaVentilacao = s(Rc.cotaVentilacao, null);
Sc.criterios = Rc;
Sc.paraCaixaGordura = r(Rc.paraCaixaGordura).length ? r(Rc.paraCaixaGordura).map(String) : fa.slice();
Sc.gorduraRecusada = Sc.paraCaixaGordura.filter(function (Vc) { return ia.indexOf(Vc) >= 0; });
Sc.paraCaixaGordura = Sc.paraCaixaGordura.filter(function (Vc) { return ia.indexOf(Vc) < 0; });
Sc.areaTecnica = Rc.areaTecnica && isFinite(s(Rc.areaTecnica.x, NaN)) && isFinite(s(Rc.areaTecnica.z, NaN)) ? { x: y(s(Rc.areaTecnica.x, 0)), z: y(s(Rc.areaTecnica.z, 0)), auto: !!Rc.areaTecnica.auto } : null;
var Tc = c(), Uc = Rc.material || (Qc && Qc.material) || {};
Sc.material = {};
["esgoto", "agua_fria", "ventilacao"].forEach(function (Vc) {
var Wc = Tc.SISTEMAS[Vc]; Sc.material[Vc] = Wc.materiais.indexOf(Uc[Vc]) >= 0 ? Uc[Vc] : Wc.material;
});
return Sc;
}
var Da = {
passo: "grade da busca", chanfro: "perna do desvio de 45°", margemNo: "distância mínima entre nós", quedaMin: "descida mínima do ponto ao ramal",
folga: "folga a obstáculos", cobrimento: "cobrimento do tubo", alturaEnchimento: "altura do enchimento", reservaVentilacao: "faixa da ventilação acima do esgoto no enchimento", alturaRamalAF: "altura do ramal de água na parede",
peDireito: "pé-direito", alturaPlenoInferior: "pleno do forro de baixo", alturaVentForro: "ventilação acima do forro",
espacamentoEntradas: "espaçamento entre entradas no TQ/coluna", afastamento: "afastamento água × esgoto", distanciaRegistro: "posição do registro",
tolFace: "tolerância ponto × face da parede", raioTerminal: "raio livre em volta da coluna/TQ", recuoCaixaGordura: "recuo da caixa de gordura proposta",
embutir: "tubo embutido atrás da face (ponto de parede)"
};
function Ea(Qc) { return Qc && isFinite(s(Qc.x, NaN)) && isFinite(s(Qc.y, NaN)) && isFinite(s(Qc.z, NaN)) ? { x: y(s(Qc.x, 0)), y: y(s(Qc.y, 0)), z: y(s(Qc.z, 0)) } : null; }
var Fa = 0.01;
var Ga = 0.05;
function Ha(Qc, Rc, Sc) {
var Tc = c(), Uc = { aparelhos: [], pecas: [], grupos: [], destinos: Qc.destinos || {} };
var Vc = r(Qc.obstaculos && Qc.obstaculos.paredes).map(function (Zc) { var _c = Zc && Zc.p1 && Zc.p2 ? va(Zc.p1, Zc.p2, s(Zc.espessura, 0)) : null; return _c; }).filter(Boolean);
function Wc(Zc, _c, $c) {
var ad = null;
Vc.forEach(function (bd) {
if (Math.abs(_c * bd.uz - $c * bd.ux) < 1 - 1e-3) return;
var cd = xa(bd, Zc.x, Zc.z); if (Math.abs(cd.u) > bd.hl + v) return;
var dd = Math.abs(cd.v) - bd.hw; if (dd < -v || dd > Ga) return;
if (ad == null || dd < ad) ad = dd;
});
return ad == null ? 0 : y(ad);
}
var Xc = {}; r(Qc.grupos).forEach(function (Zc) { if (Zc && Zc.id != null) Xc[String(Zc.id)] = Zc; });
r(Qc.aparelhos).forEach(function (Zc) {
if (!Zc || Zc.id == null) return;
var _c = r(Zc.conectores).map(function ($c) {
var ad = Ea($c); if (!ad || !Tc.SISTEMAS[$c.sistema]) return null;
var bd = { id: t($c.id || $c.sistema), sistema: $c.sistema, dn: s($c.dn, 0), x: ad.x, y: ad.y, z: ad.z };
var cd = $c.parede, dd = cd ? s(cd.x, NaN) : NaN, ed = cd ? s(cd.z, NaN) : NaN, fd = Math.sqrt(dd * dd + ed * ed);
var gd = cd && cd.d != null ? s(cd.d, 0) : (fd > v ? Wc(ad, dd / fd, ed / fd) : 0);
var hd = Rc.embutir + Math.max(0, gd);
if (cd && cd.prof != null && isFinite(s(cd.prof, NaN)) && s(cd.prof, 0) !== 0) hd = s(cd.prof, 0);
else if ($c.sistema === "agua_fria") hd += Rc.embutirExtraAF;
if (fd > v) bd.nPar = { x: dd / fd, z: ed / fd };
if (Rc.embutir > 0 && fd > v) { bd.ponta = { x: ad.x, y: ad.y, z: ad.z }; bd.x = y(ad.x + dd / fd * hd); bd.z = y(ad.z + ed / fd * hd); }
return bd;
}).filter(Boolean);
Uc.aparelhos.push({ id: String(Zc.id), aparelho: t(Zc.aparelho), aparelhoEs: Zc.aparelhoEs ? t(Zc.aparelhoEs) : null, saidaEsgoto: g(Zc.saidaEsgoto), grupo: Zc.grupo != null ? String(Zc.grupo) : null, direto: !!Zc.direto, naCaixa: !!Zc.naCaixa, conectores: _c });
});
r(Qc.pecas).forEach(function (Zc) {
if (!Zc || Zc.id == null || !Tc.PECAS[Zc.peca]) return;
var _c = Tc.normPeca({ id: Zc.id, peca: Zc.peca, sistema: Zc.sistema || "esgoto", dn: Zc.dn, x: Zc.x, y: Zc.y, z: Zc.z });
if (!_c || _c.sistema !== "esgoto") return;
Uc.pecas.push({ id: String(Zc.id), peca: Zc.peca, dn: _c.dn, grupo: Zc.grupo != null ? String(Zc.grupo) : null, x: y(_c.x), y: y(_c.y), z: y(_c.z), hub: _c.hub, r: Tc.PECAS[Zc.peca].r || 0 });
});
var Yc = [];
Uc.aparelhos.forEach(function (Zc) { if (Zc.grupo == null) Zc.grupo = "1"; if (Yc.indexOf(Zc.grupo) < 0) Yc.push(Zc.grupo); });
Uc.pecas.forEach(function (Zc) {
if (Zc.grupo == null) {
var _c = null, $c = x;
Uc.aparelhos.forEach(function (ad) { ad.conectores.forEach(function (bd) { var cd = la(bd, Zc); if (cd < $c - v) { $c = cd; _c = ad.grupo; } }); });
Zc.grupo = _c || (Yc[0] || "1");
}
if (Yc.indexOf(Zc.grupo) < 0) Yc.push(Zc.grupo);
});
Uc.grupos = Yc.map(function (Zc) {
var _c = Xc[Zc] || {}, $c = {};
Object.keys(Uc.destinos).forEach(function (ad) { $c[ad] = Uc.destinos[ad]; });
Object.keys(_c.destinos || {}).forEach(function (ad) { $c[ad] = _c.destinos[ad]; });
return { id: Zc, piso: s(_c.piso, s(Qc.piso, 0)), destinos: $c };
});
Uc.caixasGordura = r(Qc.caixasGordura).map(function (Zc) {
if (!Zc || Zc.id == null) return null;
var _c = r(Zc.conectores).filter(function (ad) { return ad && (ad.id === "entrada" || /entrada/.test(t(ad.id))); })[0] || r(Zc.conectores)[0], $c = Ea(_c);
return $c ? { id: String(Zc.id), grupo: Zc.grupo != null ? String(Zc.grupo) : null, entrada: { x: $c.x, y: $c.y, z: $c.z, dn: s(_c.dn, 0) }, cotaLivre: !!Zc.cotaLivre } : null;
}).filter(Boolean);
if (!Uc.aparelhos.length) Sc.push(H("rota.aparelhos", "nenhum aparelho com ponto de ligação na entrada", [], { tipo: "selecionar", texto: "selecione os aparelhos do ambiente" }));
return Uc;
}
function Ia(Qc, Rc) {
if (!Qc) return null;
var Sc = t(Qc.tipo) || "ponto", Tc = s(Qc.x, NaN), Uc = s(Qc.z, NaN), Vc = s(Qc.y, NaN);
if (Qc.conector) { Tc = s(Qc.conector.x, Tc); Vc = s(Qc.conector.y, Vc); Uc = s(Qc.conector.z, Uc); }
if (!isFinite(Tc) || !isFinite(Uc)) return null;
var Wc = Sc === "tubo_queda" || Sc === "coluna" || Sc === "shaft";
if (!Wc && !isFinite(Vc)) return null;
return { tipo: Sc, vertical: Wc, x: y(Tc), z: y(Uc), y: isFinite(Vc) ? y(Vc) : null,
yBase: s(Qc.yBase, -x), yTopo: s(Qc.yTopo, x), existente: Qc.existente !== false, id: Qc.id != null ? String(Qc.id) : null,
ventilado: Qc.ventilado != null ? !!Qc.ventilado : (Rc === "esgoto" && Wc), conector: !!Qc.conector, sistema: Rc, chave: Rc + "@" + y(Tc) + "," + y(Uc),
doRamal: !!Qc.doRamal, semRegistro: !!Qc.semRegistro,
cotaLivre: !!Qc.cotaLivre, entradaMax: Qc.entradaMax && typeof Qc.entradaMax === "object" ? Qc.entradaMax : null,
fundo: Qc.fundo != null && isFinite(Number(Qc.fundo)) ? Number(Qc.fundo) : null, topo: Qc.topo != null && isFinite(Number(Qc.topo)) ? Number(Qc.topo) : null };
}
function Ja(Qc, Rc) {
Qc = Qc || {};
var Sc = [], Tc = [];
function Uc(Xc, Yc, Zc) {
var _c = (s(Xc.x, 0) + s(Yc.x, 0)) / 2, $c = (s(Xc.z, 0) + s(Yc.z, 0)) / 2, ad = Zc - Rc.alturaEnchimento;
r(Qc.lajes).forEach(function (bd) {
var cd = Math.min(s(bd.x0, x), s(bd.x1, x)), dd = Math.max(s(bd.x0, -x), s(bd.x1, -x)), ed = Math.min(s(bd.z0, x), s(bd.z1, x)), fd = Math.max(s(bd.z0, -x), s(bd.z1, -x)), gd = s(bd.topo, NaN);
if (!(s(bd.espessura, 0) > Ka)) return;
if (isFinite(gd) && _c >= cd - v && _c <= dd + v && $c >= ed - v && $c <= fd + v && gd <= Zc + v && gd > ad) ad = gd;
});
return ad;
}
r(Qc.paredes).forEach(function (Xc) {
var Yc = va(Xc.p1, Xc.p2, s(Xc.espessura, 0)); if (!Yc) return;
var Zc = s(Xc.base, 0);
Yc.tipo = "parede"; Yc.id = Xc.id; Yc.modo = "penalidade"; Yc.y0 = Uc(Xc.p1, Xc.p2, Zc); Yc.y1 = Zc + s(Xc.altura, x);
Sc.push(Yc);
});
r(Qc.aberturas).forEach(function (Xc) {
var Yc = t(Xc.tipo) !== "janela";
var Zc = q() ? q().caixasAbertura(Xc, Rc.criterios) : null;
if (Zc && Zc.length) {
Zc.forEach(function ($c) {
var ad = $c.caixa; ad.tipo = Yc ? "porta" : "janela"; ad.parte = $c.parte; ad.id = Xc.id; ad.modo = "proibido";
if (Yc && $c.parte === "vao") ad.y0 = Uc(Xc.p1, Xc.p2, s(Xc.y0, 0));
Sc.push(ad);
});
return;
}
var _c = va(Xc.p1, Xc.p2, s(Xc.espessura, 0)); if (!_c) return;
_c.tipo = Yc ? "porta" : "janela"; _c.id = Xc.id; _c.modo = "proibido";
_c.y0 = Yc ? Uc(Xc.p1, Xc.p2, s(Xc.y0, 0)) : s(Xc.y0, 0); _c.y1 = s(Xc.y1, x);
Sc.push(_c);
});
r(Qc.vigas).forEach(function (Xc) {
var Yc = va(Xc.p1, Xc.p2, s(Xc.largura, 0)); if (!Yc) return;
var Zc = s(Xc.topo, 0);
Yc.tipo = "viga"; Yc.id = Xc.id; Yc.modo = Rc.atravessarViga ? "penalidade" : "proibido"; if (Xc.cinta) { Yc.modo = "cinta"; Yc.limiteMm = n(Rc); } Yc.y0 = Zc - s(Xc.altura, 0); Yc.y1 = Zc;
Sc.push(Yc);
});
r(Qc.pilares).forEach(function (Xc) {
var Yc = s(Xc.x, NaN), Zc = s(Xc.z, NaN), _c = s(Xc.largura, 0), $c = s(Xc.profundidade, _c);
if (!isFinite(Yc) || !isFinite(Zc) || !(_c > 0) || !($c > 0)) return;
var ad = wa(Yc, Zc, _c, $c, Xc.rotY); ad.tipo = "pilar"; ad.id = Xc.id; ad.modo = "proibido";
ad.y0 = s(Xc.base, -x); ad.y1 = s(Xc.base, 0) + s(Xc.altura, x);
Sc.push(ad);
});
var Vc = [];
r(Qc.familias).forEach(function (Xc) {
var Yc = s(Xc.cx, NaN), Zc = s(Xc.cz, NaN), _c = s(Xc.hl, 0), $c = s(Xc.hw, 0), ad = s(Xc.ux, 1), bd = s(Xc.uz, 0), cd = Math.sqrt(ad * ad + bd * bd);
if (!isFinite(Yc) || !isFinite(Zc) || !(_c > 0) || !($c > 0) || !(cd > v)) return;
var dd = { tipo: "familia", id: Xc.id, famId: Xc.famId, modo: "proibido", cx: Yc, cz: Zc, ux: ad / cd, uz: bd / cd, hl: _c, hw: $c, y0: s(Xc.y0, -x), y1: s(Xc.y1, x) };
Sc.push(dd); Vc.push(dd);
});
r(Qc.lajes).forEach(function (Xc) {
var Yc = s(Xc.x0, NaN), Zc = s(Xc.x1, NaN), _c = s(Xc.z0, NaN), $c = s(Xc.z1, NaN), ad = s(Xc.topo, NaN), bd = s(Xc.espessura, 0);
if (![Yc, Zc, _c, $c, ad].every(isFinite) || !(bd > Ka)) return;
Tc.push({ id: Xc.id, x0: Math.min(Yc, Zc), x1: Math.max(Yc, Zc), z0: Math.min(_c, $c), z1: Math.max(_c, $c), topo: ad, fundo: ad - bd });
});
var Wc = r(Qc.divisas).filter(function (Xc) { return Xc && r(Xc.contorno).length >= gb; }).map(function (Xc) { return Xc.contorno.map(function (Yc) { return { x: s(Yc.x, 0), z: s(Yc.z, 0) }; }); });
return { lista: Sc, lajes: Tc, familias: Vc, lotes: Wc };
}
var Ka = 0.06;
var La = 0.30;
var Ma = { "interferencia.louca": 1, "interferencia.afastamento": 1 };
var Na = {
abertura: ["usar outra estratégia (piso ou forro)", "mover o aparelho para fora da prumada da janela/porta", "subir o peitoril ou mudar a janela de parede"],
estrutura: ["usar outra estratégia (passar por baixo da viga, no forro)", "levar ao estrutural: furo previsto/passante ou shaft (decisão do RT)", "mover o ponto para fora do pilar"],
interferencia: ["usar outra estratégia", "afastar os pontos dos aparelhos"],
outro: ["usar outra estratégia", "ajustar o modelo e traçar de novo"]
};
function Oa(Qc, Rc, Sc) { return Qc.filter(function (Tc) { return Rc >= Tc.x0 - v && Rc <= Tc.x1 + v && Sc >= Tc.z0 - v && Sc <= Tc.z1 + v; }); }
function Pa(Qc, Rc, Sc, Tc, Uc) {
Uc = y(s(Uc, 0));
var Vc = Math.floor((Qc - Uc) / Sc), Wc = Math.ceil((Rc - Uc) / Sc), Xc = [], Yc = {};
for (var Zc = Vc; Zc <= Wc; Zc++) Xc.push(y(Uc + Zc * Sc));
Tc.forEach(function ($c) { var ad = y($c); Yc[ad] = 1; Xc.push(ad); });
Xc.sort(function ($c, ad) { return $c - ad; });
var _c = [];
Xc.forEach(function ($c) {
var ad = _c.length ? _c[_c.length - 1] : null;
if (ad != null && $c - ad < Ua) { if (Yc[$c] && !Yc[ad]) _c[_c.length - 1] = $c; return; }
_c.push($c);
});
return _c;
}
var Qa = 1e-3;
var Ra = 0.025;
var Sa = 1e-3;
var Ta = 1e-4;
var Ua = 1e-3;
function Va(Qc, Rc) {
var Sc = 0, Tc = Qc.length - 1;
while (Sc <= Tc) { var Uc = (Sc + Tc) >> 1; if (Math.abs(Qc[Uc] - Rc) < Ua) return Uc; if (Qc[Uc] < Rc) Sc = Uc + 1; else Tc = Uc - 1; }
return -1;
}
function Wa(Qc, Rc) { this.xs = Qc; this.zs = Rc; this.nx = Qc.length; this.nz = Rc.length; }
Wa.prototype.idx = function (Qc, Rc) { var Sc = Va(this.xs, Qc), Tc = Va(this.zs, Rc); return Sc < 0 || Tc < 0 ? -1 : Sc + Tc * this.nx; };
Wa.prototype.pt = function (Qc) { var Rc = this.cache || (this.cache = []); return Rc[Qc] || (Rc[Qc] = { x: this.xs[Qc % this.nx], z: this.zs[Math.floor(Qc / this.nx)] }); };
var Xa = [1, 0, -1, 0], Ya = [0, 1, 0, -1];
var Za = { agua_fria: 1, agua_quente: 1 }, _a = 50, $a = 12, ab = 0.005, bb = 0.02, cb = 0.02;
var db = 4, eb = 4, fb = 3, gb = 3, hb = 4, ib = 200, jb = 20;
Wa.prototype.viz = function (Qc, Rc) {
var Sc = Qc % this.nx + Xa[Rc], Tc = Math.floor(Qc / this.nx) + Ya[Rc];
return Sc < 0 || Tc < 0 || Sc >= this.nx || Tc >= this.nz ? -1 : Sc + Tc * this.nx;
};
function kb() { this.h = []; this.seq = 0; }
kb.prototype.menor = function (Qc, Rc) { return Qc.f < Rc.f - Qa || (Math.abs(Qc.f - Rc.f) <= Qa && Qc.s < Rc.s); };
kb.prototype.por = function (Qc, Rc) {
var Sc = this.h, Tc = { f: Qc, s: this.seq++, k: Rc }, Uc = Sc.length; Sc.push(Tc);
while (Uc > 0) { var Vc = (Uc - 1) >> 1; if (!this.menor(Sc[Uc], Sc[Vc])) break; var Wc = Sc[Uc]; Sc[Uc] = Sc[Vc]; Sc[Vc] = Wc; Uc = Vc; }
};
kb.prototype.tirar = function () {
var Qc = this.h, Rc = Qc[0], Sc = Qc.pop();
if (Qc.length) {
Qc[0] = Sc; var Tc = 0;
for (;;) { var Uc = 2 * Tc + 1, Vc = Uc + 1, Wc = Tc; if (Uc < Qc.length && this.menor(Qc[Uc], Qc[Wc])) Wc = Uc; if (Vc < Qc.length && this.menor(Qc[Vc], Qc[Wc])) Wc = Vc; if (Wc === Tc) break; var Xc = Qc[Tc]; Qc[Tc] = Qc[Wc]; Qc[Wc] = Xc; Tc = Wc; }
}
return Rc;
};
function lb(Qc, Rc, Sc) {
var Tc = db + 1, Uc = Object.keys(Sc.alvos).map(Number), Vc = Uc.map(function (xd) { return Qc.pt(xd); });
if (!Uc.length || Rc < 0) return null;
var Wc = Qc.nx * Qc.nz, Xc = Qc.tabelas || (Qc.tabelas = { h: new Float64Array(Wc), g: new Float64Array(Wc * Tc), rn: new Float64Array(Wc * Tc), ant: new Int32Array(Wc * Tc), est: new Uint8Array(Wc * Tc) });
var Yc = Xc.h, Zc = Xc.g, _c = Xc.rn, $c = Xc.ant, ad = Xc.est, bd; for (bd = 0; bd < Wc; bd++) Yc[bd] = -1; for (bd = 0; bd < ad.length; bd++) ad[bd] = 0;
function cd(xd) { var yd = Yc[xd]; return yd >= 0 ? yd : (Yc[xd] = dd(xd)); }
function dd(xd) { var yd = Qc.pt(xd), zd = x; for (var Ad = 0; Ad < Vc.length; Ad++) { var Bd = Math.abs(yd.x - Vc[Ad].x) + Math.abs(yd.z - Vc[Ad].z); if (Bd < zd) zd = Bd; } return zd; }
var ed = new kb(), fd = Rc * Tc + eb, gd = 0;
Zc[fd] = 0; _c[fd] = 0; $c[fd] = -1; ad[fd] = 1; ed.por(cd(Rc), fd);
function hd(xd, yd) { var zd = Qc.pt(xd), Ad = Qc.pt(yd); return Math.abs(zd.x - Ad.x) + Math.abs(zd.z - Ad.z); }
while (ed.h.length) {
var id = ed.tirar(), jd = id.k; if (ad[jd] === 2) continue; ad[jd] = 2;
if (++gd > Sc.max) return null;
var kd = Math.floor(jd / Tc), ld = jd % Tc;
if (Sc.alvos[kd] && kd !== Rc) {
var md = [kd], nd = jd; while ($c[nd] >= 0) { nd = $c[nd]; md.push(Math.floor(nd / Tc)); }
md.reverse();
var od = []; md.forEach(function (xd) { if (!od.length || od[od.length - 1] !== xd) od.push(xd); });
return { nos: od, custo: Zc[jd], alvo: kd };
}
for (var pd = 0; pd < db; pd++) {
if (ld !== eb && pd === (ld + 2) % db) continue;
var qd = Qc.viz(kd, pd); if (qd < 0) continue;
if (!Sc.alvos[qd] && !Sc.livre(qd)) {
var rd = Sc.salto && ld === pd ? Sc.salto(kd, pd) : null;
if (rd && _c[jd] + rd.sa >= rd.need - v) { var sd = Zc[jd] + rd.c, td = rd.v * Tc + pd; if (ad[td] !== 2 && !(ad[td] && Zc[td] <= sd + Qa)) { Zc[td] = sd; ad[td] = 1; $c[td] = jd; _c[td] = _c[jd] + hd(kd, rd.v); ed.por(sd + cd(rd.v), td); } }
continue;
}
var ud = Sc.aresta(kd, qd); if (!ud) continue;
if (ld !== eb && pd !== ld && Sc.semCurva && Sc.semCurva[kd]) continue;
var vd = Zc[jd] + ud.c + (ld !== eb && pd !== ld ? Sc.curva : 0), wd = qd * Tc + pd;
if (ad[wd] === 2 || (ad[wd] && Zc[wd] <= vd + Qa)) continue;
Zc[wd] = vd; ad[wd] = 1; $c[wd] = jd; if (Sc.salto) _c[wd] = (ld !== eb && pd === ld ? _c[jd] : 0) + hd(kd, qd); ed.por(vd + cd(qd), wd);
}
}
return null;
}
function mb(Qc, Rc) {
var Sc = p(), Tc = {};
function Uc(Vc, Wc) { return Qc.linhas(Vc, null, Wc); }
return {
decl: function (Vc, Wc) {
if (Tc[Vc]) return Tc[Vc];
var Xc = c().inclinacaoMinima("esgoto", Vc), Yc = null, Zc = Uc("es.declividade_minima", "traçado: declividade do esgoto");
if (Zc) {
var _c = Zc.filter(function (ad) { return ad.dn_max === "*" || s(ad.dn_max, 0) >= Vc; })
.sort(function (ad, bd) { return (ad.dn_max === "*" ? x : ad.dn_max) - (bd.dn_max === "*" ? x : bd.dn_max); })[0];
if (_c) Yc = s(_c.declividade_pct, null);
else Qc.pendencia("es.declividade_minima[dn=" + Vc + "]", "sem linha de declividade para DN " + Vc, "traçado");
}
var $c = Math.max(Xc, Yc == null ? 0 : Yc, Wc.declividade);
return (Tc[Vc] = { i: $c, tab: Yc, bi: Xc, fonte: Sc ? Sc.fonte("es.declividade_minima") : null });
},
declMax: function (Vc) { var Wc = Uc("es8160.declividade_maxima", Vc); var Xc = Wc && Wc[0] ? s(Wc[0].valor, null) : null; return Xc != null && Xc > 0 ? Xc : null; },
esAparelho: function (Vc, Wc, Xc) { var Yc = Qc.consulta("es.aparelhos", { aparelho: Vc }, Wc, Xc); return Yc.ok ? s(Yc.valor, null) : null; },
esAparelhoSemPend: function (Vc, Wc) { var Xc = Sc ? Sc.consulta("es.aparelhos", { aparelho: Vc }, Wc) : { ok: false }; return Xc.ok ? s(Xc.valor, null) : null; },
uhcPorDn: function (Vc, Wc) { var Xc = Qc.consulta("es.uhc_por_dn", { dn: Vc }, "uhc", Wc); return Xc.ok ? s(Xc.valor, null) : null; },
dnRamal: function (Vc, Wc) {
var Xc = Uc("es.ramal_esgoto", Wc); if (!Xc) return null;
var Yc = Xc.filter(function (Zc) { return s(Zc.uhc_max, -1) >= Vc - v; }).sort(function (Zc, _c) { return s(Zc.dn, 0) - s(_c.dn, 0); })[0];
if (!Yc) { Qc.pendencia("es.ramal_esgoto[uhc=" + Vc + "]", "nenhum DN de ramal comporta " + Vc + " UHC", Wc); return null; }
return s(Yc.dn, null);
},
distVent: function (Vc, Wc) {
var Xc = Uc("es.ventilacao.distancia_maxima", Wc); if (!Xc) return null;
var Yc = Xc.filter(function (Zc) { return s(Zc.dn_ramal, 0) === Vc; })[0];
if (!Yc) { Qc.pendencia("es.ventilacao.distancia_maxima[dn_ramal=" + Vc + "]", "sem linha para o ramal DN " + Vc, Wc); return null; }
return s(Yc.distancia_m, null);
},
dnVent: function (Vc, Wc, Xc) {
var Yc = Uc("es.ventilacao.ramal", Xc); if (!Yc) return null;
var Zc = Yc.filter(function (_c) { return s(_c.com_bacia, -1) === Vc && s(_c.uhc_max, -1) >= Wc - v; }).sort(function (_c, $c) { return s(_c.dn, 0) - s($c.dn, 0); })[0];
if (!Zc) { Qc.pendencia("es.ventilacao.ramal[com_bacia=" + Vc + ", uhc=" + Wc + "]", "nenhum DN de ramal de ventilação comporta " + Wc + " UHC", Xc); return null; }
return s(Zc.dn, null);
},
afDnMin: function (Vc, Wc) {
var Xc = Sc ? Sc.consulta("af.aparelhos.dn_min", { aparelho: Vc }, "dn_min") : { ok: false };
if (Xc.ok) { Qc.consulta("af.aparelhos.dn_min", { aparelho: Vc }, "dn_min", Wc); return s(Xc.valor, null); }
var Yc = Sc ? Sc.consulta("af.aparelhos.dn_min_fabricante", { aparelho: Vc }, "dn_min") : { ok: false }, Zc = Sc ? Sc.consulta("af.aparelhos", { aparelho: Vc }, "dn_min") : { ok: true };
if (!Zc.ok && Yc.ok) { Qc.consulta("af.aparelhos.dn_min_fabricante", { aparelho: Vc }, "dn_min", Wc); return s(Yc.valor, null); }
var _c = Qc.consulta("af.aparelhos", { aparelho: Vc }, "dn_min", Wc);
return _c.ok ? s(_c.valor, null) : null;
}
};
}
function nb(Qc, Rc) {
var Sc = (c().MATERIAIS[Qc] || {}).dns || [];
var Tc = Sc.filter(function (Uc) { return Uc >= Rc - v; });
return Tc.length ? Tc[0] : (Sc.length ? Sc[Sc.length - 1] : Rc);
}
function ob(Qc, Rc) { this.sistema = Qc; this.grupo = Rc; this.nos = []; this.arestas = []; this.raiz = null; this.porRef = {}; }
ob.prototype.no = function (Qc, Rc, Sc, Tc) { var Uc = { id: this.nos.length, x: y(Qc), z: y(Rc), tipo: Sc, ref: Tc || null, sai: null, entram: [] }; this.nos.push(Uc); if (Tc) this.porRef[Tc] = Uc.id; return Uc.id; };
ob.prototype.aresta = function (Qc, Rc, Sc) {
var Tc = { id: this.arestas.length, de: Qc, para: Rc, paraCaixa: !!(Sc && Sc.paraCaixa), igual: (Sc && Sc.igual) || null, r: Sc && Sc.r != null ? Sc.r : null, vivo: true };
this.arestas.push(Tc); this.nos[Qc].sai = Tc.id; this.nos[Rc].entram.push(Tc.id); return Tc.id;
};
ob.prototype.dividir = function (Qc, Rc, Sc) {
var Tc = this.arestas[Qc], Uc = this.no(Rc, Sc, "juncao");
var Vc = Tc.para; this.nos[Vc].entram = this.nos[Vc].entram.filter(function (Wc) { return Wc !== Qc; });
Tc.para = Uc; this.nos[Uc].entram.push(Qc);
this.aresta(Uc, Vc, { paraCaixa: Tc.paraCaixa, igual: Tc.igual, r: Tc.r });
return Uc;
};
ob.prototype.segs = function () { var Qc = this; return this.arestas.map(function (Rc) { return { a: Qc.nos[Rc.de], b: Qc.nos[Rc.para], aresta: Rc }; }); };
function pb(Qc, Rc) {
Object.keys(Rc.cruz).forEach(function (Sc) { Qc.cruz[Sc] = (Qc.cruz[Sc] || 0) + Rc.cruz[Sc]; });
r(Rc.idsCruz).forEach(function (Sc) { var Tc = Qc.idsCruz[Sc.tipo] = Qc.idsCruz[Sc.tipo] || []; if (Tc.indexOf(Sc.id) < 0) Tc.push(Sc.id); });
}
function qb(Qc, Rc, Sc, Tc) {
this.E = Qc; this.P = Rc; this.O = Sc; this.N = Tc;
this.verticais = [];
this.tubos = [];
this.verticaisAQ = [];
this.tubosAgua = [];
this.entradas = {};
this.cruz = { parede: 0, laje: 0, viga: 0 }; this.idsCruz = {};
}
function rb(Qc) {
if (Qc.comCanto) return Qc.comCanto;
var Rc = Qc.lista.filter(function (Sc) { return Sc.tipo === "parede" && Sc.p1 && Sc.p2; });
Qc.comCanto = Rc.map(function (Sc) {
function Tc(Xc) { var Yc = 0; Rc.forEach(function (Zc) { if (Zc !== Sc && Math.abs(Sc.ux * Zc.ux + Sc.uz * Zc.uz) < 0.5 && Ba(Sc.y0, Sc.y1, Zc.y0, Zc.y1) && ya(Zc, Xc.x, Xc.z, Sa)) Yc = Math.max(Yc, Zc.hw); }); return Yc; }
var Uc = Tc(Sc.p1), Vc = Tc(Sc.p2); if (!(Uc > 0) && !(Vc > 0)) return null;
var Wc = va({ x: Sc.p1.x - Sc.ux * Uc, z: Sc.p1.z - Sc.uz * Uc }, { x: Sc.p2.x + Sc.ux * Vc, z: Sc.p2.z + Sc.uz * Vc }, Sc.hw * 2); if (Wc) { Wc.y0 = Sc.y0; Wc.y1 = Sc.y1; Wc.id = Sc.id; } return Wc;
}).filter(Boolean);
return Qc.comCanto;
}
function sb(Qc, Rc, Sc) {
var Tc = Qc.P, Uc = null, Vc = Sc.r, Wc = Qc.O.lista.filter(function (pd) { return Ba(pd.tipo === "familia" && Sc.b0 === -x ? pd.y0 + Cb : pd.y0, pd.y1, Sc.b0, Sc.b1); });
function Xc(pd) { return pd.modo === "proibido" || (pd.modo === "cinta" && 2 * Vc * 1000 > s(pd.limiteMm, k) + v); }
var Yc = Vc + Tc.folga, Zc = Wc.filter(function (pd) { return !Sc.ignorar[pd.id]; }).map(function (pd) { var qd = za(pd, Math.max(Yc, 0)); qd.proib = Xc(pd); return qd; });
var _c = Wc.filter(function (pd) { return pd.tipo === "parede"; });
var $c = Sc.modo === "parede" ? rb(Qc.O).filter(function (pd) { return Ba(pd.y0, pd.y1, Sc.b0, Sc.b1); }) : [];
var ad = Qc.verticais.concat(Sc.sistema === "agua_fria" ? Qc.verticaisAQ : []).filter(function (pd) { return !Sc.ignorar[pd.ref] && Ba(pd.y0, pd.y1, Sc.b0 - Tc.folga, Sc.b1 + Tc.folga); });
var bd = Qc.tubos.filter(function (pd) { return !Sc.ignorar[pd.ref]; });
if (Sc.sistema === "agua_fria") bd = bd.concat(Qc.tubosAgua);
var cd = Sc.arvore ? Sc.arvore.segs() : [];
var dd = [Sc.dePt].concat(Object.keys(Sc.alvos).map(function (pd) { return Rc.pt(Number(pd)); })).filter(Boolean);
function ed(pd) { return pd.sistema && pd.sistema !== Sc.sistema && pd.sistema !== "agua_quente" && (pd.sistema === "agua_fria" || Sc.sistema === "agua_fria") ? Tc.afastamento : Tc.folga; }
function fd(pd, qd) {
function rd(sd) { return ya(sd, pd, qd, -Math.min(Tc.cobrimento, sd.hw / 2)); }
if (_c.some(rd) || $c.some(rd)) return true;
return dd.some(function (sd) { return Math.abs(sd.x - pd) + Math.abs(sd.z - qd) <= Tc.tolFace + Tc.passo + v; }) && _c.some(function (sd) { return ya(sd, pd, qd, Tc.tolFace); });
}
function gd(pd, qd, rd, sd) {
if (Qc.O.lotes && Qc.O.lotes.length && !Qc.O.lotes.some(function (Kd) { return na(pd, Kd) && oa(pd, Kd) >= Vc + Tc.folga - Sa; })) return false;
for (var td = 0; td < Zc.length; td++) { var ud = Zc[td]; if (ud.proib && pd.x >= ud.x0 && pd.x <= ud.x1 && pd.z >= ud.z0 && pd.z <= ud.z1 && ya(ud.ob, pd.x, pd.z, Yc)) return false; }
if (qd) return true;
if (Sc.modo === "parede" && !fd(pd.x, pd.z) && !(Sc.raiz && la(pd, Sc.raiz) <= Tc.raioTerminal + v)) return false;
for (var vd = 0; vd < ad.length; vd++) {
if (Sc.passaVert && Sc.passaVert[ad[vd].ref] && (Math.abs(pd.x - ad[vd].x) < v || Math.abs(pd.z - ad[vd].z) < v)) continue;
if (la(pd, ad[vd]) < Vc + ad[vd].r + (rd ? Tc.folga : ed(ad[vd])) - Sa) return false;
}
for (var wd = 0; wd < bd.length; wd++) {
var xd = bd[wd]; if (xd === sd) continue;
var yd = qa(pd, xd.a, xd.b), zd = rd ? 0 : (xd.sistema === Sc.sistema ? Tc.folga : Tc.afastamento);
if (!rd && Sc.sistema === "agua_fria" && xd.sistema === "agua_fria" && Sc.modo === "parede" && la(xd.a, xd.b) < v) zd = Math.min(zd, Ra);
if (rd && Sc.raiz && (la(xd.a, Sc.raiz) < v || la(xd.b, Sc.raiz) < v)) continue;
if (yd.d >= Vc + xd.r + zd - Sa) continue;
var Ad = la(xd.a, xd.b) < v, Bd = Ad ? Math.min(xd.a.y, xd.b.y) : xd.a.y + (xd.b.y - xd.a.y) * yd.t, Cd = Ad ? Math.max(xd.a.y, xd.b.y) : Bd;
var Dd = Cd < Sc.b0 ? Sc.b0 - Cd : (Bd > Sc.b1 ? Bd - Sc.b1 : 0);
if (Sc.sistema === "agua_fria" && xd.sistema === "esgoto" && Cd < Sc.b0 && Tc.eixoRamalAF && Sc.modo === "parede") zd = Tc.folga;
if (Dd - Vc - xd.r < zd - Sa) return false;
}
if (rd && Sc.sistema === "agua_fria" && !Sc.corredorSolto) {
for (var Ed = 0; Ed < cd.length; Ed++) {
if (qa(pd, cd[Ed].a, cd[Ed].b).d >= Vc + Sc.rArv - Sa) continue;
var Fd = cd[Ed], Gd = pa(Fd.a, Fd.b);
if (Tc.chegadaPrumo && rd.some(function (Kd) { return qa(Kd, Fd.a, Fd.b).d < v && Math.abs((pd.x - Kd.x) * Gd.x + (pd.z - Kd.z) * Gd.z) < v; })) continue;
return false;
}
if (Sc.raiz && Sc.arvore && Sc.arvore.raiz != null && la(pd, Sc.raiz) < Vc + Sc.rArv - Sa) return false;
return true;
}
if (rd && rd.length && Sc.sistema !== "agua_fria") for (var Hd = 0; Hd < cd.length; Hd++) {
var Id = cd[Hd];
if (rd.some(function (Kd) { return qa(Kd, Id.a, Id.b).d < v; })) continue;
if (qa(pd, Id.a, Id.b).d < Vc + (Id.aresta.r != null ? Id.aresta.r : Sc.rArv) - Sa) return false;
}
if (rd) return true;
for (var Jd = 0; Jd < cd.length; Jd++) if (qa(pd, cd[Jd].a, cd[Jd].b).d < Vc + Sc.rArv + Tc.folga - Sa) return false;
return true;
}
var hd = {}, id = Sc.transp ? b("HidTransp", "./biminsttransp.js") : null, jd = (Sc.b0 + Sc.b1) / 2;
function kd(pd, qd) {
var rd = Rc.pt(pd), sd = Xa[qd], td = Ya[qd], ud = Rc.viz(pd, qd); if (ud < 0) return null;
var vd = Rc.pt(ud), wd = null, xd = 0;
for (var yd = 0; yd < bd.length; yd++) {
var zd = bd[yd], Ad = zd.sistema === Sc.sistema ? Tc.folga : Tc.afastamento;
if (qa(vd, zd.a, zd.b).d < Vc + zd.r + Ad - Sa) { xd++; wd = zd; }
}
var Bd = xd === 1 && la(wd.a, wd.b) < v;
if (xd !== 1 || !Za[wd.sistema] || (!Bd && Math.abs(wd.a.y - wd.b.y) > v)) return null;
var Cd, Dd = null;
if (Bd) {
var Ed = wd.a.x - rd.x, Fd = wd.a.z - rd.z, Gd = Ed * sd + Fd * td;
if (Math.abs(-Ed * td + Fd * sd) > ab || Gd < bb || jd < Math.min(wd.a.y, wd.b.y) - ab || jd > Math.max(wd.a.y, wd.b.y) + ab) return null;
Cd = { x: wd.a.x, z: wd.a.z, sa: Gd, sb: x, Lb: x, cos: 0, dy: 0 };
} else {
Cd = id.cruzamento({ p1: { x: rd.x, y: jd, z: rd.z }, p2: { x: rd.x + sd * _a, y: jd, z: rd.z + td * _a } }, { p1: wd.a, p2: wd.b });
if (!Cd || Math.min(Cd.sb, Cd.Lb - Cd.sb) < Tc.margemNo) return null;
}
var Hd = id.avaliar({ sistema: Sc.sistema, material: Sc.transp.material, dn: Sc.transp.dn, cruzadoSistema: wd.sistema, cruzadoDn: Math.round(wd.r * 2 * 1000), cos: Cd.cos, dy: Cd.dy,
retaAntes: _a, retaDepois: _a, margem: Tc.margemNo });
if (!Hd.ok) return null;
if (Bd) {
var Id = [{ x: -td, z: sd }, { x: td, z: -sd }], Jd = Hd.regra.hArco + Vc, Kd = null;
for (var Ld = 0; Ld < _c.length && !Kd; Ld++) if (ya(_c[Ld], Cd.x, Cd.z, 0)) Kd = _c[Ld];
if (Kd) { var Md = xa(Kd, Cd.x, Cd.z).v; Id.sort(function (Yd, Zd) { return (Yd.x * -Kd.uz + Yd.z * Kd.ux) * Md - (Zd.x * -Kd.uz + Zd.z * Kd.ux) * Md; }); }
for (var Nd = 0; Nd < Id.length && !Dd; Nd++) {
var Od = { x: Cd.x + Id[Nd].x * Jd, z: Cd.z + Id[Nd].z * Jd };
if (gd(Od, false, null, wd)) Dd = Id[Nd];
}
if (!Dd) return null;
}
var Pd = { x: Cd.x, z: Cd.z }, Qd = Hd.regra.A + Tc.margemNo, Rd = 0, Sd = pd, Td = ud, Ud = 0, Vd = false;
for (;;) {
if (Sc.alvos[Td]) return null;
var Wd = od.aresta(Sd, Td); if (!Wd) return null;
Rd += Wd.c;
var Xd = od.livre(Td);
if (!Vd) {
if (Xd) Vd = true;
else if (!gd(Rc.pt(Td), Td === Sc.ini, (Sc.corredor && Sc.corredor[Td]) || null, wd)) return null;
} else if (!Xd) return null;
if (Vd && la(Rc.pt(Td), Pd) >= Qd - v) break;
if (++Ud > $a) return null;
Sd = Td; Td = Rc.viz(Td, qd); if (Td < 0) return null;
}
return { v: Td, c: Rd + (Bd ? Math.min(Sc.curva, cb) : Sc.curva), sa: Cd.sa, need: Qd, x: y(Cd.x), z: y(Cd.z), ux: sd, uz: td, ref: wd.ref, grupo: wd.grupo, dnCruzado: Math.round(wd.r * 2 * 1000), regra: Hd.regra, vertical: Bd, lado: Dd };
}
var ld = null, md = [null, null];
function nd(pd, qd) {
var rd = Rc.pt(pd), sd = Rc.pt(qd), td = la(rd, sd), ud = null, vd = null;
var wd = Math.min(rd.x, sd.x), xd = Math.max(rd.x, sd.x), yd = Math.min(rd.z, sd.z), zd = Math.max(rd.z, sd.z);
for (var Ad = 0; Ad < Zc.length; Ad++) {
var Bd = Zc[Ad], Cd = Bd.ob;
if (xd < Bd.x0 || wd > Bd.x1 || zd < Bd.z0 || yd > Bd.z1) continue;
if (Cd.modo === "cinta" && !Bd.proib) continue;
if (Bd.proib) { if (Aa(Cd, rd, sd, Yc) && !(pd === Sc.ini && ya(Cd, rd.x, rd.z, Vc + Tc.folga) && !Aa(Cd, rd, sd, 0))) return null; continue; }
if (Sc.modo === "parede" && Cd.tipo === "parede") continue;
var Dd = { x: (rd.x + sd.x) / 2, z: (rd.z + sd.z) / 2 };
if (!ya(Cd, rd.x, rd.z, -Ta) && (ya(Cd, Dd.x, Dd.z, -Ta) || ya(Cd, sd.x, sd.z, -Ta))) { td += Tc.pesos[Cd.tipo] || 0; (ud = ud || {})[Cd.tipo] = (ud[Cd.tipo] || 0) + 1; if (Cd.id != null) (vd = vd || []).push({ tipo: Cd.tipo, id: Cd.id }); }
}
if (Sc.modo === "parede") { var Ed = { x: (rd.x + sd.x) / 2, z: (rd.z + sd.z) / 2 }; if (!fd(Ed.x, Ed.z) && !(Sc.raiz && la(Ed, Sc.raiz) <= Tc.raioTerminal + v) && !Sc.alvos[qd] && pd !== Sc.ini) return null; }
if (Sc.dirAlvo && Sc.dirAlvo[qd]) { var Fd = pa(rd, sd); if (Fd.x * Sc.dirAlvo[qd].x + Fd.z * Sc.dirAlvo[qd].z < 1 - v) return null; }
if (Sc.passaVert) for (var Gd = 0; Gd < ad.length; Gd++) {
var Hd = ad[Gd]; if (!Sc.passaVert[Hd.ref]) continue;
if ((Math.abs(rd.z - Hd.z) < v && Math.abs(sd.z - Hd.z) < v) || (Math.abs(rd.x - Hd.x) < v && Math.abs(sd.x - Hd.x) < v)) continue;
var Id = qa(Hd, rd, sd).d; if (Id < Vc + Hd.r + ed(Hd) - Sa) return null;
}
if (Sc.folgaPe) for (var Jd = 0; Jd < Sc.folgaPe.length; Jd++) { var Kd = qa(Sc.folgaPe[Jd], rd, sd).d; if (Kd > Ob && Kd < Sc.folgaPe[Jd].d - v) return null; }
for (var Ld = 0; Ld < cd.length; Ld++) {
var Md = cd[Ld]; if (Math.abs(Md.a.x - Md.b.x) < v || Math.abs(Md.a.z - Md.b.z) < v) continue;
if (ta(rd, sd, Md.a, Md.b, Vc + Sc.rArv + Tc.folga) && !Sc.alvos[qd] && !(Sc.corredor && Sc.corredor[qd])) return null;
}
if (Sc.sistema === "agua_fria") for (var Nd = 0; Nd < bd.length; Nd++) { if (bd[Nd].sistema !== Sc.sistema && qa(sd, bd[Nd].a, bd[Nd].b).d < Vc + bd[Nd].r + Tc.afastamento * 2) td += Tc.pesos.proximidade * la(rd, sd); }
return { c: td, cruz: ud, ids: vd };
}
var od = {
livre: function (pd) { if (!Uc) Uc = new Uint8Array(Rc.nx * Rc.nz); if (!Uc[pd]) Uc[pd] = gd(Rc.pt(pd), pd === Sc.ini, (Sc.corredor && Sc.corredor[pd]) || null) ? 1 : 2; return Uc[pd] === 1; },
livrePt: gd,
salto: function (pd, qd) {
if (!id || (Sc.semSalto && Sc.semSalto[pd * db + qd])) return null;
var rd = pd * db + qd; if (hd[rd] === undefined) hd[rd] = kd(pd, qd);
return hd[rd];
},
aresta: function (pd, qd) {
var rd = (pd * db + (qd === pd + 1 ? 0 : qd === pd - 1 ? 2 : qd > pd ? 1 : 3)) * 2 + (Sc.alvos[qd] ? 1 : 0);
if (!ld) ld = new Int32Array(Rc.nx * Rc.nz * db * 2);
var sd = ld[rd]; if (sd) return md[sd];
var td = nd(pd, qd); if (!td) { ld[rd] = 1; return null; }
ld[rd] = md.length; md.push(td); return td;
},
segLivre: function (pd, qd, rd) {
for (var sd = 0; sd < Wc.length; sd++) { var td = Wc[sd]; if (!Sc.ignorar[td.id] && Xc(td) && Aa(td, pd, qd, Vc + Tc.folga)) return false; }
if (Sc.modo === "parede" && !(fd(pd.x, pd.z) && fd(qd.x, qd.z))) return false;
for (var ud = 0; ud < ad.length; ud++) if (qa(ad[ud], pd, qd).d < Vc + ad[ud].r + ed(ad[ud])) return false;
for (var vd = 0; vd < cd.length; vd++) { if (cd[vd].aresta.id === rd) continue; if (ta(pd, qd, cd[vd].a, cd[vd].b, Vc + Sc.rArv + Tc.folga)) return false; }
return true;
}
};
return od;
}
function tb(Qc, Rc, Sc) {
var Tc = Qc.map(function (Zc) { return Zc.x; }), Uc = Qc.map(function (Zc) { return Zc.z; });
var Vc = Math.min.apply(null, Tc) - Rc.margem, Wc = Math.max.apply(null, Tc) + Rc.margem, Xc = Math.min.apply(null, Uc) - Rc.margem, Yc = Math.max.apply(null, Uc) + Rc.margem;
return new Wa(Pa(Vc, Wc, Rc.passo, Tc, Sc.x), Pa(Xc, Yc, Rc.passo, Uc, Sc.z));
}
function ub(Qc, Rc, Sc) {
var Tc = b("HidGeo", "./biminstgeo.js"), Uc = Math.round(Qc * 2000), Vc = Sc.margemNo;
if (!Tc || !Tc.faceProduto || !(Uc > 0)) return Vc;
var Wc = null, Xc = null;
try { Wc = Tc.faceProduto("pvc_esgoto", "joelho45", Uc, "luva", 45); Xc = Rc === "juncao" ? Tc.faceProduto("pvc_esgoto", "juncao", Uc, "derivacao") : Tc.faceProduto("pvc_esgoto", "joelho45", Uc, "bolsa", 45); } catch (Yc) { Wc = Xc = null; }
if (!(Wc > 0) || !(Xc > 0)) return Vc;
return Math.max(Vc, y(Wc + Xc + Eb));
}
var vb = {};
function wb(Qc, Rc, Sc) {
var Tc = b("HidGeo", "./biminstgeo.js"), Uc = Math.round(Qc * 2000), Vc = Sc.chanfro;
if (!(Rc > 0)) return Vc;
var Wc = Uc + "|" + Rc + "|" + Sc.chanfro + "|" + Sc.margemNo; if (vb[Wc] !== undefined) return vb[Wc];
try {
var Xc = Tc && Tc.faceProduto ? Tc.faceProduto("pvc_esgoto", "joelho45", Uc, "luva", 45) : null, Yc = Tc && Tc.cotasConexao ? Tc.cotasConexao("pvc_esgoto", "luva", Uc) : null;
if (Xc > 0 && Yc) Vc = Math.max(Vc, y(Rc + Xc));
else Vc = Math.max(Vc, y(Rc + 0.05 + Sc.margemNo));
} catch (Zc) { Vc = Math.max(Vc, y(Rc + 0.05 + Sc.margemNo)); }
return (vb[Wc] = Vc);
}
var xb = {};
function yb(Qc) {
var Rc = Math.round(Qc * 2000), Sc = String(Rc); if (xb[Sc] !== undefined) return xb[Sc];
var Tc = 0, Uc = b("HidGeo", "./biminstgeo.js");
try {
if (Uc && Uc.faceProduto && Rc > 0 && Rc <= 50) {
var Vc = Uc.faceProduto("pvc_esgoto", "te", Rc, "bolsa"), Wc = Uc.cotasConexao("pvc_esgoto", "luva", Rc), Xc = s(Wc && (Wc.pb2 || Wc.pb), 0) / 1000;
var Yc = Uc.faceProduto("pvc_esgoto", "joelho45", Rc, "luva", 45), Zc = Uc.faceProduto("pvc_esgoto", "joelho45", Rc, "bolsa", 45);
if (Vc > 0 && Yc > 0 && Zc > 0 && Xc > 0) Tc = y(2 * Vc + Yc + Zc + 4 * Xc - 0.004);
}
} catch (_c) { Tc = 0; }
return (xb[Sc] = Tc);
}
var zb = 0.15;
var Ab = {};
function Bb(Qc) {
var Rc = Math.round(Qc * 2000), Sc = String(Rc); if (Ab[Sc] !== undefined) return Ab[Sc];
var Tc = 0, Uc = b("HidGeo", "./biminstgeo.js");
try {
if (Uc && Uc.faceProduto && Rc > 0 && Rc <= 50) {
var Vc = Uc.faceProduto("pvc_esgoto", "te", Rc, "bolsa"), Wc = Uc.cotasConexao("pvc_esgoto", "luva", Rc), Xc = s(Wc && (Wc.pb2 || Wc.pb), 0) / 1000, Yc = 0;
[Math.min(100, Rc * 2), Rc].forEach(function (_c) { var $c = Uc.faceProduto("pvc_esgoto", "juncao", _c, "derivacao"); if ($c > Yc) Yc = $c; });
var Zc = Uc.faceProduto("pvc_esgoto", "joelho45", Rc, "luva", 45); if (Zc > Yc) Yc = Zc;
if (Vc > 0 && Yc > 0 && Xc > 0) Tc = y(2 * (Vc + Yc + 2 * Xc - 0.002));
}
} catch (_c) { Tc = 0; }
return (Ab[Sc] = Tc);
}
var Cb = 0.06;
var Db = 3.0;
var Eb = 0.005;
function Fb(Qc) {
var Rc = [];
Qc.forEach(function (Sc) {
if (Rc.length >= 2) {
var Tc = Rc[Rc.length - 2], Uc = Rc[Rc.length - 1], Vc = pa(Tc, Uc), Wc = pa(Uc, Sc);
if (Math.abs(Vc.x * Wc.z - Vc.z * Wc.x) < v && Vc.x * Wc.x + Vc.z * Wc.z > 0) Rc[Rc.length - 1] = Sc; else Rc.push(Sc);
} else if (!Rc.length || la(Rc[Rc.length - 1], Sc) > v) Rc.push(Sc);
});
return Rc;
}
function Gb(Qc, Rc, Sc) {
var Tc = 0, Uc = 0, Vc = hb - 1;
while (Tc + Vc < Qc.length && Uc++ < ib) {
var Wc = Qc[Tc], Xc = Qc[Tc + 1], Yc = Qc[Tc + 2], Zc = Qc[Tc + Vc], _c = pa(Wc, Xc), $c = pa(Xc, Yc), ad = pa(Yc, Zc);
var bd = la(Xc, Yc), cd = la(Wc, Xc), dd = la(Yc, Zc);
if (Math.abs(_c.x * $c.x + _c.z * $c.z) > v || Math.abs(_c.x * ad.x + _c.z * ad.z - 1) > v || !(bd < 2 * Rc.chanfro - v) || bd * Math.SQRT2 < Rc.margemNo - v) { Tc++; continue; }
var ed = [bd / 2, Math.min(bd, cd), Math.max(0, bd - dd)], fd = false;
for (var gd = 0; gd < ed.length && !fd; gd++) {
var hd = y(ed[gd]), id = cd - hd, jd = dd - (bd - hd);
if (hd < -v || hd > bd + v || id < -v || jd < -v) continue;
if ((id > v && id < Rc.margemNo / 2 - v) || (jd > v && jd < Rc.margemNo / 2 - v)) continue;
var kd = { x: y(Xc.x - _c.x * hd), z: y(Xc.z - _c.z * hd) }, ld = { x: y(Yc.x + _c.x * (bd - hd)), z: y(Yc.z + _c.z * (bd - hd)) }, md = pa(kd, ld);
if (Tc > 0 && la(kd, Wc) <= v) { var nd = pa(Qc[Tc - 1], Wc); if (nd.x * md.x + nd.z * md.z < Math.SQRT1_2 - v) continue; }
if (Tc + Vc < Qc.length - 1 && la(ld, Zc) <= v) { var od = pa(Zc, Qc[Tc + Vc + 1]); if (md.x * od.x + md.z * od.z < Math.SQRT1_2 - v) continue; }
if (!Sc(kd, ld)) continue;
var pd = [];
if (la(kd, Wc) > v) pd.push(kd); else Qc[Tc] = kd;
if (la(ld, Zc) > v) pd.push(ld); else Qc[Tc + Vc] = ld;
Qc.splice.apply(Qc, [Tc + 1, 2].concat(pd)); fd = true;
}
if (!fd) Tc++;
}
return Qc;
}
function Hb(Qc, Rc, Sc, Tc, Uc, Vc) {
if (!(Tc > 0)) return Qc;
var Wc = y(Math.ceil(ub(Tc, "joelho45", Rc) / Math.SQRT2 / Rc.passo - v) * Rc.passo);
if (!(Wc > 0)) return Qc;
for (var Xc = 0; Xc + hb - 1 < Qc.length; Xc++) {
if (Xc + hb === Qc.length && Vc > 0) continue;
if (Xc === 0 && Uc > 0 && (Tc > 0.025 + v || la(Qc[1], Qc[2]) / 2 - Rc.margemNo / 2 < Wc - v || Wc > 2 * Rc.chanfro)) continue;
var Yc = Qc[Xc], Zc = Qc[Xc + 1], _c = Qc[Xc + 2], $c = Qc[Xc + 3], ad = la(Yc, Zc), bd = la(_c, $c), cd = pa(Yc, Zc), dd = pa(_c, $c), ed = pa(Zc, _c);
if (Math.abs(cd.x * ed.x + cd.z * ed.z) > v || Math.abs(cd.x * dd.x + cd.z * dd.z + 1) > v || Math.min(ad, bd) >= Wc - v || Math.min(ad, bd) < v) continue;
var fd = y(Wc - Math.min(ad, bd)), gd = { x: y(Zc.x + cd.x * fd), z: y(Zc.z + cd.z * fd) }, hd = { x: y(_c.x + cd.x * fd), z: y(_c.z + cd.z * fd) };
if (la(gd, hd) < Wc * 2 || !Sc(Yc, gd) || !Sc(gd, hd) || !Sc(hd, $c)) continue;
Qc[Xc + 1] = gd; Qc[Xc + 2] = hd;
}
return Qc;
}
var Ib = 0.02;
function Jb(Qc, Rc, Sc, Tc, Uc, Vc, Wc, Xc, Yc) {
if (Qc.length < gb) return Qc;
if (Xc > 0 && Yc > 0 && Qc.length === hb && la(Qc[1], Qc[2]) <= T + v) {
var Zc = Qc[Qc.length - 1], _c = pa(Qc[0], Zc), $c = la(Qc[0], Zc) - Yc - 2 * Wc - Rc.folga;
if ($c > v && Sc(Qc[0], { x: y(Qc[0].x + _c.x * $c), z: y(Qc[0].z + _c.z * $c) })) return [Qc[0], Zc];
}
Qc = Gb(Hb(Qc.slice(), Rc, Sc, Wc, Xc, Yc), Rc, Sc);
var ad = [Qc[0]];
for (var bd = 1; bd < Qc.length - 1; bd++) {
var cd = ad[ad.length - 1], dd = Qc[bd], ed = Qc[bd + 1], fd = pa(cd, dd), gd = pa(dd, ed);
if (Math.abs(fd.x * gd.x + fd.z * gd.z) > v) { ad.push(dd); continue; }
var hd = bd === 1, id = bd + 1 === Qc.length - 1;
if (id && Vc && ((dd.x + gd.x * la(dd, ed)) - (dd.x - fd.x * Math.min(Rc.chanfro, la(dd, ed)))) * Vc.x + ((dd.z + gd.z * la(dd, ed)) - (dd.z - fd.z * Math.min(Rc.chanfro, la(dd, ed)))) * Vc.z < -v) id = false;
var jd = hd ? la(cd, dd) : la(cd, dd) - Rc.margemNo, kd = id ? la(dd, ed) : la(dd, ed) / 2 - Rc.margemNo / 2;
var ld = y(Math.min(Rc.chanfro, jd, kd)), md = false;
[hd ? la(cd, dd) : 0, id ? la(dd, ed) : 0].forEach(function (vd) { if (vd - ld > v && vd - ld < Ib && (hd || la(cd, dd) - vd >= Rc.margemNo / 2) && (id || la(dd, ed) - vd >= Rc.margemNo / 2)) ld = y(vd); });
if (hd && Xc > 0 || id && Yc > 0) {
var nd = hd && Xc > 0 ? wb(Wc, Xc, Rc) : 0, od = id && Yc > 0 ? wb(Wc, Yc, Rc) : 0;
var pd = hd ? la(cd, dd) - ld : Infinity, qd = id ? la(dd, ed) - ld : Infinity;
if ((pd > v && pd < nd - v) || (qd > v && qd < od - v)) {
var rd = y(Math.min(hd && pd < nd - v ? la(cd, dd) : Infinity, id && qd < od - v ? la(dd, ed) : Infinity, hd ? la(cd, dd) : jd, id ? la(dd, ed) : kd));
if (rd >= Rc.margemNo / 2 - v && rd <= 2 * Rc.chanfro + v) ld = rd;
}
}
for (var sd = 0; sd < fb && !md && ld >= Rc.margemNo / 2; sd++) {
var td = { x: y(dd.x - fd.x * ld), z: y(dd.z - fd.z * ld) }, ud = { x: y(dd.x + gd.x * ld), z: y(dd.z + gd.z * ld) };
if (Sc(td, ud)) { if (la(td, cd) > v) ad.push(td); if (la(ud, ed) > v) ad.push(ud); md = true; } else ld = y(ld / 2);
}
if (!md) { ad.push(dd); if (Uc) Uc.push(dd); Tc.push(D("curva de 90° no esgoto em " + J(dd.x, dd.z) + ": sem espaço para dois desvios de 45° — ajuste à mão ou refaça com a grade mais fina", [K(dd.x, null, dd.z)], { tipo: "parametro", campo: "passo", sugerido: y(Rc.passo / 2) })); }
}
ad.push(Qc[Qc.length - 1]);
return ad;
}
function Kb(Qc, Rc, Sc, Tc, Uc) {
var Vc = s(Tc.de && Tc.de.peca && Tc.de.peca.hub && Tc.de.peca.hub.r, 0); if (!(Vc > 0) || !(la(Rc, Sc) > v)) return null;
var Wc = pa(Rc, Sc), Xc = ub(Tc.r, "juncao", Uc) / Math.SQRT2, Yc = (Qc.x - Rc.x) * Wc.x + (Qc.z - Rc.z) * Wc.z, Zc = Math.abs((Qc.x - Rc.x) * Wc.z - (Qc.z - Rc.z) * Wc.x);
if (Zc < Math.max(Xc, Vc + Uc.margemNo) - v || Zc > U || Yc + Zc < Uc.margemNo + Xc || la(Rc, Sc) - Yc - Zc < Math.max(zb, Uc.margemNo) - v || Zc * Math.SQRT2 < 0.85 * Bb(Tc.r) - v) return null;
return { x: y(Rc.x + Wc.x * (Yc + Zc)), z: y(Rc.z + Wc.z * (Yc + Zc)) };
}
function Lb(Qc, Rc, Sc, Tc) {
var Uc = Qc.P, Vc = Rc.idx(Tc.de.x, Tc.de.z);
if (Vc < 0) return { erro: "ponto fora da grade" };
var Wc = {}, Xc = Tc.ignorar || {};
if (Tc.alvoPeca != null) { var Yc = Rc.idx(Tc.alvoPeca.x, Tc.alvoPeca.z); if (Yc >= 0) Wc[Yc] = { tipo: "peca", no: Tc.alvoPeca.no }; }
if (Tc.alvoPeca == null || Tc.igual) {
if (Tc.raiz) { var Zc = Rc.idx(Tc.raiz.x, Tc.raiz.z); if (Zc >= 0) Wc[Zc] = { tipo: "raiz" }; }
Sc.arestas.forEach(function (re) {
if (!re.vivo) return;
if (Tc.alvoPeca != null ? !(Tc.igual && re.igual === Tc.igual) : (re.paraCaixa && !Tc.aceitaCaixa)) return;
var se = Sc.nos[re.de], te = Sc.nos[re.para], ue = Math.abs(se.z - te.z) < v, ve = Math.abs(se.x - te.x) < v;
if (!ue && !ve) return;
var we = Tc.folgaJuncao, xe = ue ? Rc.xs : Rc.zs, ye = ue ? se.z : se.x, ze = ue ? Math.min(se.x, te.x) : Math.min(se.z, te.z), Ae = ue ? Math.max(se.x, te.x) : Math.max(se.z, te.z);
xe.forEach(function (Be) {
if (Be < ze + we - v || Be > Ae - we + v) return;
var Ce = ue ? { x: Be, z: ye } : { x: ye, z: Be };
if (la(Ce, se) < we - v || la(Ce, te) < we - v) return;
if (Tc.proibirPerto && Tc.proibirPerto.some(function (Ee) { return la(Ce, Ee) < Ee.raio; })) return;
var De = Rc.idx(Ce.x, Ce.z); if (De >= 0 && !Wc[De]) Wc[De] = { tipo: "aresta", aresta: re.id };
});
});
}
var _c = null;
if (Tc.raizTe) { var $c = Rc.idx(Tc.raizTe.x, Tc.raizTe.z); if ($c >= 0 && $c !== Vc) { Wc[$c] = { tipo: "raiz" }; (_c = {})[$c] = Tc.raizTe.dir; } }
r(Tc.teNos).forEach(function (re) { var se = Rc.idx(re.x, re.z); if (se >= 0 && se !== Vc && !Wc[se]) { Wc[se] = { tipo: "peca", no: re.no }; (_c = _c || {})[se] = re.dir; } });
delete Wc[Vc];
var ad = {}, bd = Tc.r + Tc.rArv + Uc.folga + Uc.afastamento + Uc.passo;
Object.keys(Wc).concat([String(Vc)]).forEach(function (re) {
var se = Number(re), te = Rc.pt(se), ue = [];
Sc.segs().forEach(function (xe) {
if (la(xe.a, te) < v) ue.push(pa(xe.a, xe.b)); else if (la(xe.b, te) < v) ue.push(pa(xe.b, xe.a));
else if (qa(te, xe.a, xe.b).d < v) { ue.push(pa(xe.a, xe.b)); ue.push(pa(xe.b, xe.a)); }
});
Qc.tubos.forEach(function (xe) { if (la(xe.a, xe.b) < v) return; if (la(xe.a, te) < v) ue.push(pa(xe.a, xe.b)); else if (la(xe.b, te) < v) ue.push(pa(xe.b, xe.a)); });
for (var ve = 0; ve < db; ve++) {
if (ue.some(function (xe) { return xe.x * Xa[ve] + xe.z * Ya[ve] > Math.SQRT1_2; })) continue;
var we = Rc.viz(se, ve);
while (we >= 0 && la(Rc.pt(we), te) <= bd + v) { (ad[we] = ad[we] || []).push(te); we = Rc.viz(we, ve); }
}
});
var cd = {};
var dd = sb(Qc, Rc, { b0: Tc.b0, b1: Tc.b1, r: Tc.r, rArv: Tc.rArv, modo: Tc.modo, sistema: Sc.sistema, arvore: Sc, ignorar: Xc, ini: Vc, alvos: Wc, raiz: Tc.raizPlanta, corredor: ad, dePt: { x: Tc.de.x, z: Tc.de.z }, corredorSolto: !!Tc.corredorSolto, passaVert: Tc.passaVert || null, dirAlvo: _c, transp: Tc.transp || null, semSalto: cd, curva: Tc.curva, folgaPe: Tc.folgaPe || null });
var ed = {}, fd = null, gd = Tc.transp ? b("HidTransp", "./biminsttransp.js") : null;
if (Tc.retoDaPeca > 0) for (var hd = 0; hd < Rc.nx * Rc.nz; hd++) { if (la(Rc.pt(hd), Tc.de) <= Tc.retoDaPeca + v) ed[hd] = 1; }
function id(re) {
var se = [];
for (var te = 1; te < re.length; te++) {
var ue = re[te - 1], ve = re[te], we = Math.abs(ve - ue); if (we === 1 || we === Rc.nx) continue;
var xe = Rc.pt(ue), ye = Rc.pt(ve), ze = pa(xe, ye), Ae = 0;
while (Ae < db - 1 && !(Xa[Ae] === Math.round(ze.x) && Ya[Ae] === Math.round(ze.z))) Ae++;
var Be = dd.salto(ue, Ae);
if (Be) se.push({ de: ue, d: Ae, sl: Be });
}
return se;
}
for (var jd = 0; jd < jb; jd++) {
var kd = lb(Rc, Vc, { livre: dd.livre, aresta: dd.aresta, alvos: Wc, curva: Tc.curva, max: Uc.maxEstados, semCurva: ed, salto: gd ? dd.salto : null });
if (!kd) break;
var ld = Fb(kd.nos.map(function (re) { return Rc.pt(re); })), md = Wc[kd.alvo], nd = null, od = [];
var pd = gd ? id(kd.nos) : [], qd = null;
pd.forEach(function (re) {
if (qd) return;
var se = { x: re.sl.x, z: re.sl.z }, te = -1;
for (var ue = 1; ue < ld.length && te < 0; ue++) if (qa(se, ld[ue - 1], ld[ue]).d < v) te = ue;
var ve = te < 0 ? { ok: false } : gd.avaliar({ sistema: Sc.sistema, material: Tc.transp.material, dn: Tc.transp.dn, cruzadoSistema: "agua_fria", cruzadoDn: re.sl.dnCruzado, cos: 0, dy: 0,
retaAntes: la(se, ld[te - 1]), retaDepois: la(se, ld[te]), margem: Uc.margemNo });
if (!ve.ok) qd = re;
});
if (qd) { cd[qd.de * db + qd.d] = 1; continue; }
if (md.tipo === "aresta") {
var rd = Sc.arestas[md.aresta], sd = Sc.nos[rd.de], td = Sc.nos[rd.para], ud = ld[ld.length - 1];
nd = { aresta: rd.id, x: ud.x, z: ud.z };
var vd = Tc.juncao45 && ld.length >= 2;
if (vd && jd === 0 && ld.length >= gb) {
var wd = 0, xd = null; for (var yd = 1; yd < ld.length; yd++) wd += la(ld[yd - 1], ld[yd]);
Sc.arestas.forEach(function (re) {
if (!re.vivo || re.paraCaixa) return;
var se = Kb(ld[0], Sc.nos[re.de], Sc.nos[re.para], Tc, Uc); if (!se) return;
var te = la(ld[0], se); if (te > wd + 0.1 || (xd && te >= xd.L - v) || !dd.segLivre(ld[0], se, re.id)) return;
xd = { L: te, J: se, id: re.id };
});
if (xd) { ld = [ld[0], xd.J]; nd = { aresta: xd.id, x: xd.J.x, z: xd.J.z }; vd = false; }
}
if (vd) {
var zd = pa(sd, td), Ad = ld[ld.length - 2], Bd = pa(Ad, ud), Cd = la(Ad, ud);
var Dd = ld.length >= gb ? Cd / 2 - Uc.margemNo / 2 : Cd - Uc.margemNo;
var Ed = ub(Tc.r, "juncao", Uc) / Math.SQRT2;
var Fd = y(Math.min(Math.max(Uc.chanfro, Ed), Dd, la(ud, td) - Uc.margemNo)), Gd = false;
var Hd = Tc.reservaTe ? Bb(Tc.r) : 0;
if (ld.length >= gb && ld.length <= hb && !od.length) {
var Id = ld[0], Jd = 0, Kd = Kb(Id, sd, td, Tc, Uc);
for (var Ld = 1; Ld < ld.length; Ld++) Jd += la(ld[Ld - 1], ld[Ld]);
if (Kd && la(Id, Kd) <= Jd + v && dd.segLivre(Id, Kd, rd.id)) { ld = [Id, Kd]; nd.x = Kd.x; nd.z = Kd.z; Gd = true; }
}
if (Hd > 0 && ld.length === gb && !Gd) {
var Md = yb(Tc.r), Nd = ld[0], Od = pa(Nd, Ad), Pd = la(Nd, Ad), Qd = s(Tc.de && Tc.de.peca && Tc.de.peca.hub && Tc.de.peca.hub.r, 0);
if (Md > 0 && Cd - 2 * Uc.chanfro >= Md - v && Od.x * zd.x + Od.z * zd.z >= 1 - v) {
var Rd = y(Math.max(0, wb(Tc.r, Qd, Uc) + Uc.chanfro - Pd));
if (Rd > v && la(ud, td) - Rd - Uc.chanfro >= zb - v) {
var Sd = { x: y(Ad.x + Od.x * Rd), z: y(Ad.z + Od.z * Rd) }, Td = { x: y(ud.x + zd.x * Rd), z: y(ud.z + zd.z * Rd) };
if (dd.segLivre(Nd, Sd, rd.id) && dd.segLivre(Sd, Td, rd.id)) { Ad = Sd; ud = Td; ld[ld.length - 2] = Sd; ld[ld.length - 1] = Td; nd.x = Td.x; nd.z = Td.z; Cd = la(Ad, ud); }
}
}
}
if (!Gd && Hd > 0 && Fd * Math.SQRT2 < Hd - v && Cd * Math.SQRT2 >= Hd - v && ld.length >= gb) {
var Ud = ld[ld.length - 3], Vd = pa(Ud, Ad), Wd = la(Ud, Ad);
if (Vd.x * zd.x + Vd.z * zd.z >= 1 - v) {
var Xd = ld.length === gb ? wb(Tc.r, s(Tc.de && Tc.de.peca && Tc.de.peca.hub && Tc.de.peca.hub.r, 0), Uc) : Uc.chanfro;
var Yd = Math.max(0, Math.min(Cd, Wd - Math.max(Uc.chanfro, Xd))), Zd = y(Cd - Yd);
if (la(ud, td) - Zd >= zb - v) {
var _d = { x: y(Ad.x - Vd.x * Yd), z: y(Ad.z - Vd.z * Yd) }, $d = { x: y(ud.x + zd.x * Zd), z: y(ud.z + zd.z * Zd) };
if (dd.segLivre(_d, $d, rd.id) && (Yd < v || dd.segLivre(Ud, _d, rd.id))) { ld[ld.length - 2] = _d; ld[ld.length - 1] = $d; nd.x = $d.x; nd.z = $d.z; Gd = true; }
}
}
}
if (!Gd && ld.length === 2) {
var ae = s(Tc.de && Tc.de.peca && Tc.de.peca.hub && Tc.de.peca.hub.r, 0);
if (ae > 0 && Cd - Fd > v && Cd - Fd < wb(Tc.r, ae, Uc) - v && Cd <= 2 * Uc.chanfro + v && Cd >= Ed - v && la(ud, td) - Cd >= zb - v) {
var be = { x: y(ud.x + zd.x * Cd), z: y(ud.z + zd.z * Cd) };
if (dd.segLivre(Ad, be, rd.id)) { ld[1] = be; nd.x = be.x; nd.z = be.z; Gd = true; }
}
}
for (var ce = 0; ce < fb && !Gd && Fd >= (Tc.dMinJ ? Ed : Uc.margemNo / 2); ce++) {
var de = { x: y(ud.x - Bd.x * Fd), z: y(ud.z - Bd.z * Fd) }, ee = { x: y(ud.x + zd.x * Fd), z: y(ud.z + zd.z * Fd) };
if (dd.segLivre(de, ee, rd.id)) { ld[ld.length - 1] = de; ld.push(ee); nd.x = ee.x; nd.z = ee.z; Gd = true; } else Fd = y(Fd / 2);
}
if (!Gd) {
var fe = null;
for (var ge = kd.nos.length - 2; ge > 0 && fe == null; ge--) { var he = pa(Rc.pt(kd.nos[ge - 1]), Rc.pt(kd.nos[ge])), ie = pa(Rc.pt(kd.nos[ge]), Rc.pt(kd.nos[ge + 1])); if (Math.abs(he.x * ie.x + he.z * ie.z - 1) > v) fe = kd.nos[ge]; }
if (fe != null && fe !== Vc && !ed[fe] && jd < jb - 1) { ed[fe] = 1; continue; }
delete Wc[kd.alvo];
if (Object.keys(Wc).length && jd < jb - 1) continue;
od.push(D("junção a 90° no esgoto em " + J(ud.x, ud.z) + ": sem espaço para a de 45° — ajuste à mão ou refaça com a grade mais fina", [K(ud.x, null, ud.z)], { tipo: "parametro", campo: "passo", sugerido: y(Uc.passo / 2) }));
}
}
}
var je = [];
var ke = nd && od.length && md.tipo === "aresta" ? pa(Sc.nos[Sc.arestas[nd.aresta].de], Sc.nos[Sc.arestas[nd.aresta].para]) : null;
if (Tc.chanfrar) ld = Jb(ld, Uc, function (re, se) { return dd.segLivre(re, se, nd ? nd.aresta : null); }, od, je, ke, Tc.r, s(Tc.de && Tc.de.peca && Tc.de.peca.hub && Tc.de.peca.hub.r, 0), md.tipo === "peca" ? s(Tc.alvoPeca && Tc.alvoPeca.r, 0) : 0);
fd = { res: kd, pts: ld, alvo: md, juncao: nd, avisos: od, transp: pd.map(function (re) { return { x: re.sl.x, z: re.sl.z, ux: re.sl.ux, uz: re.sl.uz, ref: re.sl.ref, dnCruzado: re.sl.dnCruzado, regra: re.sl.regra, vertical: re.sl.vertical, lado: re.sl.lado }; }) };
if (!je.length) break;
var le = false;
je.forEach(function (re) { var se = Rc.idx(re.x, re.z); if (se >= 0 && !ed[se]) { ed[se] = 1; le = true; } });
if (!le) break;
}
if (!fd) return { erro: "sem caminho livre" };
var me = {}, ne = [], oe = fd.res;
for (var pe = 1; pe < oe.nos.length; pe++) { var qe = dd.aresta(oe.nos[pe - 1], oe.nos[pe]); if (qe && qe.cruz) Object.keys(qe.cruz).forEach(function (re) { me[re] = (me[re] || 0) + qe.cruz[re]; }); if (qe && qe.ids) ne = ne.concat(qe.ids); }
return { pts: fd.pts, alvo: fd.alvo, juncao: fd.juncao, cruz: me, idsCruz: ne, avisos: fd.avisos, custo: oe.custo, transp: fd.transp };
}
function Mb(Qc, Rc, Sc, Tc) {
var Uc = Rc.pts, Vc = [];
var Wc = Sc.no != null ? Sc.no : Qc.no(Uc[0].x, Uc[0].z, Sc.tipo, Sc.ref);
Vc.push(Wc);
for (var Xc = 1; Xc < Uc.length - 1; Xc++) Vc.push(Qc.no(Uc[Xc].x, Uc[Xc].z, "curva"));
var Yc;
if (Rc.alvo.tipo === "raiz") { if (Qc.raiz == null) Qc.raiz = Qc.no(Uc[Uc.length - 1].x, Uc[Uc.length - 1].z, "raiz"); Yc = Qc.raiz; }
else if (Rc.alvo.tipo === "peca") Yc = Rc.alvo.no;
else Yc = Qc.dividir(Rc.juncao.aresta, Rc.juncao.x, Rc.juncao.z);
Vc.push(Yc);
for (var Zc = 1; Zc < Vc.length; Zc++) Qc.aresta(Vc[Zc - 1], Vc[Zc], Tc);
return Wc;
}
var Nb = 1.2, Ob = 0.01, Pb = 0.005;
function Qb(Qc, Rc) { var Sc = b("HidGeo", "./biminstgeo.js"); if (!Sc || !Sc.facesNo) return null; try { return Sc.facesNo(Qc, Rc); } catch (Tc) { return null; } }
function Rb(Qc, Rc, Sc, Tc, Uc) {
var Vc = Qc.P, Wc = Math.round(Uc.r * 2000), Xc = null, Yc = Math.SQRT1_2;
var Zc = sb(Qc, Rc, { b0: Uc.b0, b1: Uc.b1, r: Uc.r, rArv: Uc.rArv, modo: "livre", sistema: Sc.sistema, arvore: Sc, ignorar: Uc.ignorar, ini: -1, alvos: {}, dePt: { x: Tc.x, z: Tc.z }, raiz: Uc.raizPlanta, curva: Uc.curva });
var _c = b("HidGeo", "./biminstgeo.js"), $c = null; try { $c = _c && _c.cotasConexao ? _c.cotasConexao("pvc_esgoto", "luva", Wc) : null; } catch (jd) { $c = null; }
var ad = 2 * ($c ? ($c.pb2 || $c.pb || 0) / 1000 : 0);
var bd = null, cd = 0, dd = 0;
if (Tc.ponta && la(Tc.ponta, Tc) > v) {
var ed = la(Tc.ponta, Tc); bd = { x: (Tc.x - Tc.ponta.x) / ed, z: (Tc.z - Tc.ponta.z) / ed };
var fd = Qc.O.lista.filter(function (jd) { return jd.tipo === "parede" && ya(jd, Tc.x, Tc.z, -Uc.r); })[0];
if (fd) for (var gd = Pb; gd <= 2 * fd.hw + v; gd += Pb) { if (ya(fd, Tc.x + bd.x * gd, Tc.z + bd.z * gd, -Uc.r)) cd = gd; else break; }
}
Sc.arestas.forEach(function (jd) {
if (!jd.vivo || jd.paraCaixa || jd.r == null || jd.r < Uc.r - v) return;
var kd = Sc.nos[jd.de], ld = Sc.nos[jd.para], md = la(kd, ld); if (!(md > v)) return;
var nd = pa(kd, ld), od = Math.round(jd.r * 2000);
for (var pd = 0; pd <= cd + v; pd += Pb) {
if (pd > v && !bd) break;
var qd = pd > v ? { x: y(Tc.x + bd.x * pd), z: y(Tc.z + bd.z * pd) } : { x: Tc.x, z: Tc.z };
var rd = qd.x - kd.x, sd = qd.z - kd.z, td = rd * nd.x + sd * nd.z, ud = Math.abs(rd * nd.z - sd * nd.x), vd = ud <= Ob;
var wd = { x: kd.x + nd.x * td, z: kd.z + nd.z * td };
if (ud * Math.SQRT2 > Nb) continue;
var xd = ud > v ? { x: (wd.x - qd.x) / ud, z: (wd.z - qd.z) / ud } : { x: 0, z: 0 };
var yd = vd ? [-nd.x * Yc, Yc, -nd.z * Yc] : [-nd.x * Yc - xd.x * Yc, 0, -nd.z * Yc - xd.z * Yc];
var zd = Qb({ tipo: "juncao", material: "pvc_esgoto", dn: od }, [{ d: [nd.x, 0, nd.z], passante: true, dn: od }, { d: yd, chega: true, dn: Wc }]);
var Ad = Qb({ tipo: vd ? "joelho45" : "joelho90", material: "pvc_esgoto", dn: Wc }, [{ d: [0, 1, 0], chega: true, dn: Wc }, { d: [-yd[0], -yd[1], -yd[2]], chega: false, dn: Wc }]);
if (!zd || zd[1] == null || !Ad || Ad[1] == null) continue;
var Bd = zd[1] + Ad[1] + ad + Eb, Cd = vd ? L(Bd * Yc) : 0;
if (!vd && ud * Math.SQRT2 < Bd - v) { if (!pd && td > 0 && td < md) dd = Math.max(dd, Bd / Math.SQRT2); continue; }
var Dd = td + (vd ? Cd : ud);
if (Dd < Vc.chanfro - v || md - Dd < Vc.chanfro - v) continue;
var Ed = { x: y(kd.x + nd.x * Dd), z: y(kd.z + nd.z * Dd) };
if (!vd && !Zc.segLivre(qd, Ed, jd.id)) continue;
var Fd = (vd ? Cd : ud * Math.SQRT2) + pd;
if (!Xc || Fd < Xc.custo - v) Xc = { custo: Fd, a: jd, E: qd, J: Ed, porCima: vd };
break;
}
});
if (!Xc) { if (dd) (Sc.faltaPe = Sc.faltaPe || {})[Tc.ref] = { x: Tc.x, z: Tc.z, d: L(dd) }; return null; }
var hd = Xc.E;
if (!Xc.porCima) Tc.peJoelho = true;
if (la(hd, Tc) > v) {
Qc.verticais.forEach(function (jd) { if (jd.ref === Tc.ref) { jd.x = hd.x; jd.z = hd.z; } });
Tc.x = hd.x; Tc.z = hd.z;
}
var id = { pts: [{ x: hd.x, z: hd.z }, { x: Xc.J.x, z: Xc.J.z }], alvo: { tipo: "aresta", aresta: Xc.a.id }, juncao: { aresta: Xc.a.id, x: Xc.J.x, z: Xc.J.z }, cruz: {}, idsCruz: [], avisos: [], custo: Xc.custo, transp: [] };
if (Xc.porCima) id.porCima = true;
return id;
}
function Sb(Qc, Rc, Sc, Tc, Uc) {
var Vc = Qc.P, Wc = null;
var Xc = sb(Qc, Rc, { b0: Uc.b0, b1: Uc.b1, r: Uc.r, rArv: Uc.rArv, modo: "livre", sistema: Sc.sistema, arvore: Sc, ignorar: Uc.ignorar, ini: -1, alvos: {}, dePt: { x: Tc.x, z: Tc.z }, raiz: Uc.raizPlanta, curva: Uc.curva });
var Yc = Math.max(Vc.chanfro, ub(Uc.r, "juncao", Vc) / Math.SQRT2);
Sc.arestas.forEach(function (Zc) {
if (!Zc.vivo || Zc.paraCaixa) return;
var _c = Sc.nos[Zc.de], $c = Sc.nos[Zc.para], ad = la(_c, $c); if (!(ad > v)) return;
var bd = pa(_c, $c), cd = Tc.x - _c.x, dd = Tc.z - _c.z, ed = cd * bd.x + dd * bd.z, fd = Math.abs(cd * bd.z - dd * bd.x); if (!(fd > v)) return;
var gd = { x: _c.x + bd.x * ed, z: _c.z + bd.z * ed }, hd = { x: (Tc.x - gd.x) / fd, z: (Tc.z - gd.z) / fd };
var id = Math.max(Yc, Vc.chanfro - ed); if (ed + id > ad - Vc.chanfro + v || fd - id < s(Tc.peca.hub && Tc.peca.hub.r, 0) + Vc.chanfro - v) return;
var jd = { x: y(gd.x + hd.x * id), z: y(gd.z + hd.z * id) }, kd = { x: y(gd.x + bd.x * id), z: y(gd.z + bd.z * id) };
if (!Xc.segLivre({ x: Tc.x, z: Tc.z }, jd, Zc.id) || !Xc.segLivre(jd, kd, Zc.id)) return;
var ld = (fd - id) + id * Math.SQRT2; if (!Wc || ld < Wc.c - v) Wc = { c: ld, a: Zc, Pp: jd, J: kd };
});
if (!Wc) return null;
return { pts: [{ x: Tc.x, z: Tc.z }, Wc.Pp, Wc.J], alvo: { tipo: "aresta", aresta: Wc.a.id }, juncao: { aresta: Wc.a.id, x: Wc.J.x, z: Wc.J.z }, cruz: {}, idsCruz: [], avisos: [], custo: Wc.c, transp: [] };
}
function Tb(Qc, Rc, Sc, Tc, Uc, Vc) {
var Wc = Math.SQRT1_2, Xc = pa(Qc, Rc);
var Yc = Qb({ tipo: "juncao", material: "pvc_esgoto", dn: Sc }, [{ d: [0, -1, 0], passante: true, dn: Sc }, { d: [Xc.x * Wc, Wc, Xc.z * Wc], chega: true, dn: Tc }]);
var Zc = Qb({ tipo: "joelho45", material: "pvc_esgoto", dn: Tc }, [{ d: [Xc.x, 0, Xc.z], chega: true, dn: Tc }, { d: [-Xc.x * Wc, -Wc, -Xc.z * Wc], chega: false, dn: Tc }]);
var _c = b("HidGeo", "./biminstgeo.js"), $c = Qb({ tipo: "joelho90", material: "pvc_esgoto", dn: Tc }, [{ d: [0, 1, 0], chega: true, dn: Tc }, { d: [Xc.x, 0, Xc.z], chega: false, dn: Tc }]), ad = null;
try { ad = _c && _c.cotasConexao ? _c.cotasConexao("pvc_esgoto", "luva", Tc) : null; } catch (ed) { ad = null; }
var bd = ad ? (ad.pb2 || ad.pb || 0) / 1000 : 0;
var cd = (Yc && Yc[1] != null ? Yc[1] : Vc.margemNo) + (Zc && Zc[1] != null ? Zc[1] : Vc.margemNo) + 2 * bd + Eb;
var dd = L(($c && $c[0] != null ? $c[0] : Vc.margemNo) + ($c && $c[1] != null ? $c[1] : Vc.margemNo) + 2 * bd + Eb);
return { h: L(cd * Wc), queda: dd };
}
function Ub(Qc, Rc, Sc, Tc, Uc, Vc) {
var Wc = Qc.P, Xc = {}, Yc = {};
Rc.forEach(function (Zc) { if (Zc.direto && Zc.ap && Zc.tipo === "aparelho") (Xc[Zc.ap.id] = Xc[Zc.ap.id] || []).push(Zc); });
Object.keys(Xc).forEach(function (Zc) {
var _c = Xc[Zc]; if (_c.length !== 2) return;
var $c = _c[0], ad = _c[1], bd = Math.abs($c.x - ad.x), cd = Math.abs($c.z - ad.z), dd = la($c, ad);
if (!(dd > v) || (bd > v && cd > v) || Math.abs($c.y - ad.y) > Wc.margemNo) return;
var ed = la($c, Sc) <= la(ad, Sc) ? $c : ad, fd = ed === $c ? ad : $c;
var gd = Vc.esAparelho("lavatorio_uso_geral", "uhc", "traçado: ramal do par de cubas"), hd = Math.max(s($c.uhc, 0) + s(ad.uhc, 0), gd != null ? 2 * gd : 0), id = Vc.dnRamal(hd, "traçado: ramal do par de cubas"), jd = Math.max(s($c.dn, 0), s(ad.dn, 0)), kd = nb(Uc, Math.max(jd, id != null ? id : 0));
var ld = (Vc.decl(jd, Wc) || {}).i / 100, md = Tb(ed, fd, kd, jd, ld, Wc);
if (dd - md.h < Wc.margemNo) return;
if (Math.min($c.y, ad.y) - md.queda - ld * dd - md.h < Tc + Wc.margemNo) return;
ed.uniao = fd; ed.dnCuba = jd; ed.dn = kd; ed.uhc = hd; Yc[fd.ref] = 1;
Qc.verticais.forEach(function (nd) { if (nd.ref === fd.ref) nd.y0 = y(fd.y - md.queda - md.h); });
});
return Rc.filter(function (Zc) { return !Yc[Zc.ref]; });
}
function Vb(Qc, Rc, Sc) {
var Tc = Qc.P, Uc = Qc.E;
if (Uc.es === "enchimento") return { b0: Tc.terreo ? -x : Rc.piso - Tc.alturaEnchimento, b1: Rc.piso - Tc.cobrimento - s(Tc.reservaVentilacao, 0), nome: "enchimento do piso" };
var Vc = [];
Rc._pontos.forEach(function (Yc) { Oa(Qc.O.lajes, Yc.x, Yc.z).forEach(function (Zc) { if (Zc.topo <= Rc.piso + v && Vc.indexOf(Zc) < 0) Vc.push(Zc); }); });
if (!Vc.length) return E("nenhuma laje sob o ambiente (térreo, ou a laje não veio nos obstáculos): não há forro de baixo", Rc._pontos.slice(0, 1).map(function (Yc) { return K(Yc.x, Yc.y, Yc.z); }), { tipo: "obstaculos", falta: "laje", texto: "modele a laje sob o ambiente (ou use parede/piso)" });
var Wc = Math.min.apply(null, Vc.map(function (Yc) { return Yc.fundo; }));
var Xc = Tc.cotaForroInferior != null ? Tc.cotaForroInferior : Wc - Tc.alturaPlenoInferior;
if (!(Xc < Wc - v)) return E("forro de baixo acima da laje", Vc.map(function (Yc) { return Yc.id; }), { tipo: "parametro", campo: "cotaForroInferior", sugerido: y(Wc - Tc.alturaPlenoInferior) });
return { b0: Xc + Tc.cobrimento, b1: Wc - Tc.cobrimento, nome: "forro do pavimento de baixo", lajes: Vc };
}
function Wb(Qc, Rc, Sc, Tc) {
var Uc = Qc.P, Vc = Qc.N, Wc = c(), Xc = Uc.material.esgoto, Yc = Ia(Rc.destinos.esgoto, "esgoto");
var Zc = new ob("esgoto", Rc.id), _c = [], $c = [];
Rc.aparelhos.forEach(function (we) {
if (Rc.semEsgoto && Rc.semEsgoto[we.id]) return;
we.conectores.filter(function (xe) { return xe.sistema === "esgoto"; }).forEach(function (xe) {
_c.push({ tipo: "aparelho", ref: we.id + ":" + xe.id, ap: we, saida: g(we.saidaEsgoto), aparelho: we.aparelho, aparelhoEs: we.aparelhoEs || null, direto: !!we.direto, naCaixa: !!we.naCaixa, x: xe.x, y: xe.y, z: xe.z, dnCon: xe.dn, ponta: xe.ponta || null });
});
});
Rc.pecas.forEach(function (we) {
var xe = t(we.dn || Wc.PECAS[we.peca].dn).split("x"), ye = s(xe[xe.length - 1], 0);
_c.push({ tipo: "peca", ref: we.id, peca: we, aparelho: da[we.peca] || we.peca, x: we.x, y: we.y, z: we.z, dnCon: ye });
});
if (!_c.length) return { arv: null, ops: [], vazio: true };
if (!Yc) return E("esgoto: destino (tubo de queda, caixa de inspeção ou ponto) não informado para o ambiente " + Rc.id, [], { tipo: "destino", sistema: "esgoto", grupo: Rc.id });
var ad = Vb(Qc, Rc, Yc); if (ad.erro) return ad;
_c.forEach(function (we) {
var xe = "traçado: " + we.ref, ye = s(Uc.dn[we.ref], s(Uc.dn[we.ap ? we.ap.id : we.ref], null));
if (ca[we.aparelho]) { we.uhc = 0; we.dn = nb(Xc, ye != null ? ye : (we.dnCon || Wc.MATERIAIS[Xc].dn)); return; }
var ze = we.aparelhoEs || we.aparelho, Ae = we.tipo === "aparelho" && ze === "ralo_seco";
var Be = Ae ? null : Vc.esAparelho(ze, "dn_min", xe);
we.dn = ye != null ? ye : (Be != null ? Be : (we.dnCon > 0 ? we.dnCon : null));
we.uhc = Ae ? null : Vc.esAparelho(ze, "uhc", xe);
if (we.uhc == null && we.dn != null) we.uhc = Vc.uhcPorDn(we.dn, xe);
if (we.uhc == null) we.uhc = 0;
if (we.dn == null && !ca[we.aparelho]) { Tc.pendencias.push(G("es.aparelhos[" + we.aparelho + "].dn_min", "DN do ramal de descarga de " + we.ref + " sem tabela nem DN no ponto — usado o DN padrão do material; rode o dimensionamento", [we.ap ? we.ap.id : we.ref], { tipo: "dimensionar" })); we.dn = Wc.MATERIAIS[Xc].dn; }
if (we.dn != null) we.dn = nb(Xc, we.dn);
});
_c = Ub(Qc, _c, Yc, Rc.piso, Xc, Vc);
function bd(we) { return (ea[we.aparelho] || we.naCaixa) && !(we.direto && ja[we.aparelho]); }
var cd = _c.filter(function (we) { return ca[we.aparelho]; });
var dd = _c.filter(bd);
var ed = _c.filter(function (we) { return ba[we.aparelho]; });
var fd = _c.filter(function (we) { return !ca[we.aparelho] && !bd(we) && !ba[we.aparelho] && !we.direto; });
var gd = _c.filter(function (we) { return !ca[we.aparelho] && !bd(we) && !ba[we.aparelho] && we.direto; });
function hd(we) { return la(we, Yc); }
function id(we) { return we.slice().sort(function (xe, ye) { return hd(xe) - hd(ye) || (xe.ref < ye.ref ? -1 : 1); }); }
var jd = tb(_c.concat([Yc]), Uc, Yc);
var kd = Math.max.apply(null, _c.map(function (we) { return (we.dn || 0) / 1000 / 2; }));
var ld = false, md = {};
if (!cd.length && dd.length) Tc.pendencias.push(G("rota.caixa_sifonada", "ambiente " + Rc.id + " sem caixa sifonada: " + dd.map(function (we) { return we.ref; }).join(", ") + " ligados direto ao ramal (cada um precisa de sifão e ventilação) — ponha a caixa no modelo", dd.map(function (we) { return we.ap ? we.ap.id : we.ref; }), { tipo: "inserirPeca", peca: "caixa_sifonada", grupo: Rc.id }));
function nd(we) { return Uc.unirNaCaixa.indexOf(String(we.peca ? we.peca.id : we.ap ? we.ap.id : we.ref)) >= 0 ? "unidos" : we.aparelho; }
function od(we) {
var xe = id(we), ye = {}; xe.forEach(function (ze) { var Ae = nd(ze); ye[Ae] = (ye[Ae] || 0) + 1; });
Object.keys(ye).forEach(function (ze) {
if (ye[ze] < 2) return;
var Ae = [], Be = []; xe.forEach(function (Ce, De) { if (nd(Ce) === ze) { Ae.push(De); Be.push(Ce); } });
Be.reverse(); Ae.forEach(function (Ce, De) { xe[Ce] = Be[De]; });
});
if (Uc.unirNaCaixa.length) xe = xe.filter(function (ze) { return nd(ze) === "unidos"; }).concat(xe.filter(function (ze) { return nd(ze) !== "unidos"; }));
return xe;
}
var pd = [gd.length ? id(ed).concat(id(fd), id(gd), id(cd), od(dd)) : id(ed).concat(id(cd), id(fd), od(dd))];
if (fd.length > 1) pd.push(id(ed).concat(id(cd), id(fd).reverse(), id(gd), od(dd)));
if (fd.length && cd.length) pd.push(id(ed).concat(id(fd), id(cd), id(gd), od(dd)));
var qd = u(Qc.cruz), rd = u(Qc.idsCruz), sd = null, td = null;
var ud = s(Uc.margemAmpla, 0), vd = [Uc.margem]; if (ud > Uc.margem + v) vd.push(ud);
for (var wd = 0, xd = 0; wd < pd.length || (sd && ++xd < vd.length && (wd = 0) === 0); wd++) {
if (xd && wd === 0) { var yd = u(Uc); yd.margem = vd[xd]; jd = tb(_c.concat([Yc]), yd, Yc); sd = null; }
var zd = pd[wd];
if (wd || xd) { Zc = new ob("esgoto", Rc.id); $c = []; ld = false; md = {}; Qc.cruz = u(qd); Qc.idsCruz = u(rd); }
var Ad = Od(zd);
if (!Ad) { if (wd) Tc.justificativa.push("esgoto: " + fd.map(function (we) { return we.ref; }).join(", ") + " no mesmo ramal — o mais a montante traçado primeiro, os outros entram nele com junção de 45° antes do destino"); sd = null; break; }
if (!sd) sd = Ad;
}
if (sd) return sd;
if (!Uc.ordemFixa && (Ld(Zc).length || (fd.length && cd.length))) {
var Bd = { arv: Zc, avisos: $c, usadaRaiz: ld, caixaAlvo: md, cruz: u(Qc.cruz), ids: u(Qc.idsCruz), custo: Md(Zc) }, Cd = 0;
var Dd = Kd(), Ed = Y[Dd], Fd = -1;
Nd(pd[Math.min(wd, pd.length - 1)] || pd[0]).forEach(function (we) {
if (Cd >= W) return; Cd++;
if (Ed !== undefined && Ed !== Cd) return;
Zc = new ob("esgoto", Rc.id); $c = []; ld = false; md = {}; Qc.cruz = u(qd); Qc.idsCruz = u(rd);
var xe = Qc.verticais.length; if (we.porFora) Jd(fd);
var ye = Od(we, Bd.custo); Qc.verticais.length = xe;
if (ye) return;
var ze = Md(Zc); if (ze < Bd.custo - v) Fd = Cd; if (ze < Bd.custo - v) Bd = { arv: Zc, avisos: $c, usadaRaiz: ld, caixaAlvo: md, cruz: u(Qc.cruz), ids: u(Qc.idsCruz), custo: ze };
});
if (Ed === undefined) { if (++Z > X) { Y = {}; Z = 1; } Y[Dd] = Fd; }
Zc = Bd.arv; $c = Bd.avisos; ld = Bd.usadaRaiz; md = Bd.caixaAlvo; Qc.cruz = Bd.cruz; Qc.idsCruz = Bd.ids;
}
if (Zc.faltaPe && !Uc.ordemFixa) {
var Gd = { arv: Zc, avisos: $c, usadaRaiz: ld, caixaAlvo: md, cruz: u(Qc.cruz), ids: u(Qc.idsCruz) }, Hd = Qc.verticais.length;
td = Object.keys(Zc.faltaPe).map(function (we) { return Zc.faltaPe[we]; });
Zc = new ob("esgoto", Rc.id); $c = []; ld = false; md = {}; Qc.cruz = u(qd); Qc.idsCruz = u(rd);
var Id = Od(pd[Math.min(wd, pd.length - 1)] || pd[0]); td = null; Qc.verticais.length = Hd;
if (Id || Zc.faltaPe) { Zc = Gd.arv; $c = Gd.avisos; ld = Gd.usadaRaiz; md = Gd.caixaAlvo; Qc.cruz = Gd.cruz; Qc.idsCruz = Gd.ids; }
else Tc.justificativa.push("esgoto: o ramal passa mais longe da descida ao lado, para ela entrar nele por junção de 45°");
}
function Jd(we) {
we.forEach(function (xe) {
var ye = r(xe.ap && xe.ap.conectores).filter(function (Ae) { return Ae.sistema === "esgoto" && Ae.nPar; })[0]; if (!ye) return;
for (var ze = 1; ze <= 20; ze++) Qc.verticais.push({ x: y(xe.x - ye.nPar.x * 0.05 * ze), z: y(xe.z - ye.nPar.z * 0.05 * ze), y0: -x, y1: x, r: 0.025, ref: xe.ref, sistema: "esgoto" });
});
}
function Kd() {
var we = u(Uc); delete we.alturaRamalAF; delete we.eixoRamalAF; delete we.alturaRG;
function xe(ye) { return [ye.sistema, ye.r, ye.a, ye.b, ye.ref, ye.grupo]; }
return JSON.stringify([_c.map(function (ye) { return [ye.ref, ye.x, ye.y, ye.z, ye.dn, ye.direto, nd(ye)]; }), [Yc.id, Yc.x, Yc.z, Yc.dir], ad.b0, ad.b1, Qc.tubos.map(xe), Qc.verticais, Qc.O, we]);
}
function Ld(we) {
return _c.filter(function (xe) {
var ye = we.porRef[xe.ref]; if (ye == null) return false;
var ze = md[xe.ref] != null ? we.porRef[md[xe.ref]] : we.raiz, Ae = 0, Be = ye, Ce = 0;
while (Be !== ze && we.nos[Be].sai != null && Ce++ < we.arestas.length + 1) { var De = we.arestas[we.nos[Be].sai]; Ae += la(we.nos[De.de], we.nos[De.para]); Be = De.para; }
var Ee = we.nos[ye], Fe = we.nos[ze]; if (!Ee || !Fe) return false;
return Ae > (Math.abs(Ee.x - Fe.x) + Math.abs(Ee.z - Fe.z)) * V.fator + V.sobra;
});
}
function Md(we) {
var xe = 0;
we.arestas.forEach(function (ye) { if (ye.vivo) xe += la(we.nos[ye.de], we.nos[ye.para]); });
we.nos.forEach(function (ye) {
if (ye.sai == null || (ye.folha && ca[ye.folha.aparelho])) return;
var ze = we.arestas[ye.sai], Ae = pa(ye, we.nos[ze.para]);
ye.entram.forEach(function (Be) { var Ce = pa(we.nos[we.arestas[Be].de], ye), De = Ce.x * Ae.x + Ce.z * Ae.z; if (De < 1 - v) xe += Uc.pesos.conexao * (De < 0.5 ? 2 : 1); });
if (ye.entram.length > 1) xe += Uc.pesos.conexao;
});
return xe;
}
function Nd(we) {
var xe = we.filter(function (Ce) { return dd.indexOf(Ce) >= 0; }), ye = [];
function ze(Ce, De) { if (!Ce.length) { ye.push(De); return; } Ce.forEach(function (Ee, Fe) { ze(Ce.slice(0, Fe).concat(Ce.slice(Fe + 1)), De.concat([Ee])); }); }
if (xe.length > 1 && xe.length <= 3) ze(xe, []);
else if (xe.length > 3) xe.forEach(function (Ce) { ye.push([Ce].concat(xe.filter(function (De) { return De !== Ce; }))); });
var Ae = fd.length && cd.length ? [id(ed).concat(id(fd), id(cd), id(gd), od(dd)), id(ed).concat(id(fd).reverse(), id(cd), id(gd), od(dd))].slice(0, fd.length > 1 ? 2 : 1) : [];
if (Ae.length) { var Be = we.slice(); Be.porFora = true; Ae.unshift(Be); }
return Ae.concat(ye.map(function (Ce) { var De = 0; return we.map(function (Ee) { return xe.indexOf(Ee) >= 0 ? Ce[De++] : Ee; }); })).filter(function (Ce) { return Ce.porFora || Ce.some(function (De, Ee) { return De !== we[Ee]; }); });
}
function Od(we, xe) {
for (var ye = 0; ye < we.length; ye++) {
var ze = we[ye], Ae = {};
Ae[ze.ref] = 1; if (ze.peca) Ae[ze.peca.id] = 1;
var Be = { de: ze, b0: ad.b0, b1: ad.b1, r: (ze.dn || 0) / 1000 / 2, rArv: kd, modo: "livre", ignorar: Ae, curva: Uc.pesos.conexao * 2,
folgaJuncao: ze.direto || (gd.length && ca[ze.aparelho]) ? Uc.chanfro + Uc.margemNo : Uc.chanfro + Uc.margemNo * 2, juncao45: true, chanfrar: true, raizPlanta: Yc, aceitaCaixa: false, reservaTe: Uc.reservaTe };
var Ce = bd(ze) && cd.length;
if (gd.length && ze.peca && ca[ze.aparelho]) { Be.retoDaPeca = s(ze.peca.hub && ze.peca.hub.r, 0) + Uc.chanfro + Uc.margemNo; Be.dMinJ = true; }
if (Ce) {
var De = cd.slice().sort(function (Ie, Je) { return (Ie.aparelho === "caixa_sifonada" ? 0 : 1) - (Je.aparelho === "caixa_sifonada" ? 0 : 1) || la(ze, Ie) - la(ze, Je) || (Ie.ref < Je.ref ? -1 : 1); })[0];
var Ee = Zc.porRef[De.ref];
if (Ee == null) return E("caixa sifonada " + De.ref + " sem rota até o destino", [De.ref], { tipo: "ajustar", ids: [De.ref] });
Be.alvoPeca = { x: De.x, z: De.z, no: Ee, r: s(De.peca && De.peca.hub && De.peca.hub.r, 0) }; Ae[De.ref] = 1; Ae[De.peca.id] = 1; md[ze.ref] = De.ref;
if (dd.filter(function (Ie) { return nd(Ie) === nd(ze); }).length > 1) Be.igual = nd(ze) + "@" + De.ref;
} else {
Be.raiz = ld ? null : Yc; Ae[Yc.id || "destino-es"] = 1;
}
if (!Be.raiz && !Be.alvoPeca && !Zc.arestas.length) return E("sem destino para " + ze.ref, [ze.ap ? ze.ap.id : ze.ref], { tipo: "destino", sistema: "esgoto", grupo: Rc.id });
if (gd.length && !ze.direto && o(ze.dn, Uc)) { var Fe = {}; gd.forEach(function (Ie) { if (Ie !== ze) Fe[Ie.ref] = 1; }); Be.passaVert = Fe; }
if (td && !ze.direto) Be.folgaPe = td;
var Ge = (ze.direto && !Ce ? Rb(Qc, jd, Zc, ze, Be) : null) || (Be.dMinJ ? Sb(Qc, jd, Zc, ze, Be) : null) || Lb(Qc, jd, Zc, Be);
if (Ge.erro) return E("esgoto de " + ze.ref + ": " + Ge.erro + " até " + (Ce ? "a caixa sifonada" : "o destino") + " (" + ad.nome + ")", [ze.ap ? ze.ap.id : ze.ref, K(ze.x, ze.y, ze.z)], { tipo: "parametro", campo: "passo", sugerido: y(Uc.passo / 2) });
if (Ge.alvo.tipo === "raiz") ld = true;
pb(Qc, Ge);
Ge.avisos.forEach(function (Ie) { $c.push(Ie); });
var He = Mb(Zc, Ge, { tipo: ze.tipo, ref: ze.ref, no: Zc.porRef[ze.ref] }, { paraCaixa: !!Ce, igual: Be.igual || null, r: Be.r });
Zc.nos[He].folha = ze;
if (xe != null && Md(Zc) >= xe) return true;
if (Ge.porCima) { Zc.nos[He].porCima = true; Zc.arestas[Zc.nos[He].sai].iFixa = 100; }
}
return null;
}
var Pd = {}; Zc.nos.forEach(function (we) { Pd[we.id] = we; });
function Qd(we, xe) {
if (xe[we]) return xe[we];
var ye = Zc.nos[we], ze = 0, Ae = 0, Be = [];
if (ye.folha) { ze += ye.folha.uhc || 0; Ae = Math.max(Ae, ye.folha.dn || 0); Be.push(ye.folha.ref); }
ye.entram.forEach(function (Ce) { var De = Qd(Zc.arestas[Ce].de, xe); ze += De.u; Ae = Math.max(Ae, De.dn); Be = Be.concat(De.refs); });
return (xe[we] = { u: ze, dn: Ae, refs: Be });
}
var Rd = {};
Zc.arestas.forEach(function (we) {
var xe = Qd(we.de, Rd), ye = xe.dn;
if (xe.refs.length > 1 || ca[(Zc.nos[we.de].folha || {}).aparelho]) { var ze = Vc.dnRamal(xe.u, "traçado: ramal de esgoto"); if (ze != null) ye = Math.max(ye, ze); }
we.dn = nb(Xc, ye || Wc.MATERIAIS[Xc].dn); we.uhc = xe.u; we.decl = Vc.decl(we.dn, Uc);
if (we.iFixa != null) { var Ae = u(we.decl); Ae.i = we.iFixa; we.decl = Ae; }
});
var Sd = {}, Td = [];
(function we(xe, ye) { Sd[xe] = ye; Td.push(xe); Zc.nos[xe].entram.forEach(function (ze) { var Ae = Zc.arestas[ze], Be = Zc.nos[Ae.de], Ce = Zc.nos[Ae.para]; we(Ae.de, ye + Ae.decl.i / 100 * la(Be, Ce)); }); })(Zc.raiz, 0);
var Ud = x, Vd = -x, Wd = "", Xd = "";
var Yd = null;
function Zd(we, xe, ye, ze, Ae, Be) {
if (xe - Sd[we] < Ud) { Ud = xe - Sd[we]; Wd = ze; }
if (ye - Sd[we] > Vd) { Vd = ye - Sd[we]; Xd = Ae; Yd = Be || null; }
}
Zc.nos.forEach(function (we) {
var xe = Math.max.apply(null, [0].concat(we.entram.map(function (Be) { return C(Zc.arestas[Be].dn); }), we.sai != null ? [C(Zc.arestas[we.sai].dn)] : []));
if (!we.porCima) Zd(we.id, ad.b1 - xe, ad.b0 + xe, "topo da faixa (" + ad.nome + ")", "fundo da faixa (" + ad.nome + ")", { tipo: "faixa" });
var ye = we.folha;
if (ye && ye.tipo === "aparelho") {
var ze = Uc.terreo && s(ye.dn, 0) > 0 && ye.dn <= 50 && ye.y <= Rc.piso + 0.02 && ye.y > Rc.piso - 0.02;
Zd(we.id, ye.y - (ze ? Math.max(Uc.quedaMin, 0.20) : Uc.quedaMin), -x, "ponto de " + ye.ref + " (descida mínima)", "");
}
if (ye && ye.tipo === "peca") {
var Ae = !!ca[ye.aparelho] || we.entram.length > 0;
Zd(we.id, Math.min(ye.y, ye.peca.hub.yTop) - v, Ae ? ye.peca.hub.yBot + Uc.folga : -x, "topo da " + ye.ref, "fundo da " + ye.ref, { tipo: "peca", id: ye.peca.id });
}
});
if (Yc.vertical) Zd(Zc.raiz, Yc.yTopo - Uc.margemNo, Yc.yBase + Uc.margemNo, "topo do " + (Yc.id || "TQ"), "base do " + (Yc.id || "TQ"), { tipo: "destino", id: Yc.id });
var _d;
if (!Yc.vertical && !Yc.cotaLivre) {
_d = Yc.y;
if (_d > Ud + v || _d < Vd - v) return E("a cota do destino (" + B(_d) + " m) não fecha com a declividade mínima: " + (_d > Ud ? "o ponto mais alto pede a raiz até " + B(Ud) + " m (" + Wd + ")" : "falta altura: raiz no mínimo " + B(Vd) + " m (" + Xd + ")"), [Yc.id || K(Yc.x, Yc.y, Yc.z)], { tipo: "moverDestino", sistema: "esgoto", id: Yc.id, y: _d > Ud ? A(Ud) : z(Vd) });
} else {
_d = A(Ud);
var $d = null, ae = null;
if (Yc.entradaMax) {
var be = Math.max.apply(null, [0].concat(Zc.nos[Zc.raiz].entram.map(function (we) { return Zc.arestas[we].dn; })));
var ce = Object.keys(Yc.entradaMax).map(Number).sort(function (we, xe) { return we - xe; }), de = ce.filter(function (we) { return we >= be - v; })[0];
if (de == null) de = ce[ce.length - 1];
var ee = de != null ? A(s(Yc.entradaMax[de], x)) : x;
var fe = ee < _d ? Vc.declMax("traçado: declividade máxima do esgoto (chegada na caixa)") : null;
if (ee < _d && fe == null) {
Tc.pendencias.push(G("es8160.declividade_maxima", "declividade máxima do esgoto sem tabela: o ramal desceu inteiro até a entrada da caixa " + (Yc.id || "") + " em vez de ajustar só o fim", [Yc.id || K(Yc.x, null, Yc.z)], { tipo: "dimensionar" }));
_d = ee < Vd - v && Vd <= _d + v ? z(Vd) : ee;
} else if (ee < _d) {
var ge = _d, he = Zc.nos[Zc.raiz].entram;
function iUlt(we) { return naLinhaDeJuncao(we) ? we.decl.i : Math.max(fe, we.decl.i); }
function naLinhaDeJuncao(we) {
var xe = Zc.nos[we.de]; if (!xe || xe.entram.length < 2) return false;
var ye = Zc.nos[we.para].x - xe.x, ze = Zc.nos[we.para].z - xe.z, Ae = Math.hypot(ye, ze) || 1;
return xe.entram.some(function (Be) { var Ce = Zc.arestas[Be], De = xe.x - Zc.nos[Ce.de].x, Ee = xe.z - Zc.nos[Ce.de].z, Fe = Math.hypot(De, Ee) || 1; return (ye * De + ze * Ee) / (Ae * Fe) > 0.94; });
}
function Lde(we) { return la(Zc.nos[we.de], Zc.nos[we.para]); }
var ie = -x; he.forEach(function (we) { var xe = Zc.arestas[we], ye = z(ge + xe.decl.i / 100 * Lde(xe)); ie = Math.max(ie, z(ye - iUlt(xe) / 100 * Lde(xe))); });
var je = Math.max(0, ie - ee);
$d = y(ge - je);
if ($d < Vd - v) $d = z(Vd);
var ke = ee; he.forEach(function (we) { var xe = Zc.arestas[we], ye = z($d + xe.decl.i / 100 * Lde(xe)); ke = Math.max(ke, z(ye - iUlt(xe) / 100 * Lde(xe))); });
_d = ke; ae = { Rnat: ge, iMax: fe };
var le = [Yc.id || K(Yc.x, null, Yc.z)], me = { tipo: "ajustar", ids: Yc.id ? [Yc.id] : [] };
if (ge - $d > v) $c.push(F("para entrar na caixa " + (Yc.id || "de destino") + " (entrada pela parede a " + B(ee) + " m) com o último trecho na declividade máxima (" + fe + " %), o esgoto do " + ad.nome + " partiu " + M(ge - $d) + " cm abaixo do cobrimento mínimo, em declividade constante: para partir no mínimo, a caixa teria de estar " + M(ge - $d) + " cm mais alta (ou mais longe)", le, me));
if (_d > ee + v) $c.push(F("o esgoto do " + ad.nome + " chega na caixa " + (Yc.id || "de destino") + " a " + B(_d) + " m e a entrada pela parede dela fica em " + B(ee) + " m: QUEDA de " + M(_d - ee) + " cm antes da caixa (tubo de queda) — o " + (Xd || "fundo do " + ad.nome) + " não deixa a partida descer mais. Para chegar sem queda, a caixa teria de estar " + M(_d - ee) + " cm mais alta", le, me));
}
if (Yc.fundo != null && _d - C(be) < Yc.fundo - v) $c.push(D("a caixa " + (Yc.id || "de destino") + " é rasa para o esgoto do " + ad.nome + ": o tubo chega com o fundo a " + B(_d - C(be)) + " m e o fundo da caixa está a " + B(Yc.fundo) + " m — profundidade necessária de pelo menos " + B(s(Yc.topo, 0) - (_d - C(be))) + " m", [Yc.id || K(Yc.x, null, Yc.z)], { tipo: "ajustar", ids: Yc.id ? [Yc.id] : [], profundidade: y(s(Yc.topo, 0) - (_d - C(be))) }));
if (ee < x) Zc.cotaControle = { cota: _d, caixa: Yc.id, partida: $d != null ? $d : _d, natural: ae ? ae.Rnat : _d };
}
var ne = Qc.entradas[Yc.chave] || [];
for (var oe = 0; oe < ne.length + 1; oe++) {
var pe = ne.filter(function (we) { return Math.abs(we - _d) < Uc.espacamentoEntradas - v; });
if (!pe.length) break;
var qe = _d; _d = A(Math.min.apply(null, pe) - Uc.espacamentoEntradas);
if ($d != null) $d = y($d - (qe - _d));
}
if (($d != null ? $d : _d) < Vd - v) {
var re = L(Vd - _d), se = "falta " + M(Vd - _d) + " cm de altura no " + ad.nome + " para a declividade mínima (" + Wd + " × " + Xd + ")";
if (Yd && Yd.tipo === "faixa") {
var te = Qc.E.es === "enchimento" ? "alturaEnchimento" : (Uc.cotaForroInferior != null ? "cotaForroInferior" : "alturaPlenoInferior");
var ue = te === "cotaForroInferior" ? y(Uc.cotaForroInferior - re) : y(Uc[te] + re);
return E(se, [Yc.id || K(Yc.x, null, Yc.z)], { tipo: "parametro", campo: te, sugerido: ue, falta: re });
}
if (Yd && Yd.tipo === "peca") return E(se + " — a peça " + Yd.id + " é rasa para o ramal que chega nela: aproxime-a do destino ou dos aparelhos", [Yd.id], { tipo: "ajustar", ids: [Yd.id], falta: re });
return E(se, [Yc.id || K(Yc.x, null, Yc.z)], { tipo: "moverDestino", sistema: "esgoto", id: Yc.id, yBase: y(Yc.yBase - re) });
}
(Qc.entradas[Yc.chave] = ne).push(_d);
}
var ve = {}; ve[Zc.raiz] = $d != null ? $d : _d;
Td.forEach(function (we) { Zc.nos[we].entram.forEach(function (xe) { var ye = Zc.arestas[xe]; ve[ye.de] = z(ve[ye.para] + ye.decl.i / 100 * la(Zc.nos[ye.de], Zc.nos[ye.para])); }); });
ve[Zc.raiz] = _d;
if (ae) Zc.ajusteFluxo = { natural: ae.Rnat, partida: $d, raiz: _d, declMax: ae.iMax };
Zc.Y = ve; Zc.faixa = ad; Zc.destino = Yc; Zc.caixaAlvo = md;
return { arv: Zc, avisos: $c };
}
function Xb(Qc, Rc, Sc, Tc, Uc) {
var Vc = Qc.P, Wc = Qc.N, Xc = Sc.arv, Yc = { trechos: [], avisos: [], contatos: [], descr: [] };
if (!Xc) return Yc;
var Zc = Ia(Rc.destinos.ventilacao, "ventilacao");
var _c = Xc.nos.filter(function (ld) { var md = ld.folha; return md && (ca[md.aparelho] || (ja[md.aparelho] && !Xc.caixaAlvo[md.ref])); });
var $c = [];
_c.forEach(function (ld) {
var md = ld.folha, nd = md.tipo === "aparelho" ? md.y - Xc.Y[ld.id] : 0, od = [], pd = ld.id, qd = 0;
while (Xc.nos[pd].sai != null && qd++ <= Xc.arestas.length) { var rd = Xc.arestas[Xc.nos[pd].sai]; od.push(rd); nd += ma(Yb(Xc, rd.de), Yb(Xc, rd.para)); pd = rd.para; }
var sd = od.length ? od[0].dn : md.dn, td = "traçado: ventilação de " + md.ref;
var ud = Wc.distVent(sd, td);
if (ud == null) { Yc.descr.push(md.ref + ": distância até a ventilação não verificada (tabela pendente)"); return; }
if (Xc.destino.ventilado && nd <= ud + v) { Yc.descr.push(md.ref + ": " + B(nd) + " m até o " + (Xc.destino.id || "TQ") + " ventilado ≤ " + B(ud) + " m (DN " + sd + ") — sem ramal de ventilação"); return; }
$c.push({ no: ld, f: md, cam: od, L: nd, limite: ud, dn: sd, quedaIni: md.tipo === "aparelho" ? md.y - Xc.Y[ld.id] : 0 });
});
if (!$c.length) return Yc;
if (!Zc) {
$c.forEach(function (ld) { Tc.pendencias.push(G("rota.coluna_ventilacao", ld.f.ref + " a " + B(ld.L) + " m do ponto ventilado (máximo " + B(ld.limite) + " m, DN " + ld.dn + ") e nenhuma coluna de ventilação indicada — ramal de ventilação não traçado", [ld.f.ap ? ld.f.ap.id : ld.f.ref], { tipo: "destino", sistema: "ventilacao", grupo: Rc.id })); });
return Yc;
}
var ad = y(Vc.cotaVentilacao != null ? Vc.cotaVentilacao : Rc.piso + Vc.peDireito + Vc.alturaVentForro), bd = Qc.entradas[Zc.chave] || [];
for (var cd = 0; cd <= bd.length; cd++) {
var dd = bd.filter(function (ld) { return Math.abs(ld - ad) < Vc.espacamentoEntradas - v; });
if (!dd.length) break;
ad = y(Math.min.apply(null, dd) - Vc.espacamentoEntradas);
}
(Qc.entradas[Zc.chave] = bd).push(ad);
if (Zc.vertical && (ad < Zc.yBase + Vc.margemNo || ad > Zc.yTopo - Vc.margemNo)) {
Tc.pendencias.push(G("rota.coluna_ventilacao", "a coluna de ventilação " + (Zc.id || "") + " não chega à cota do ramal de ventilação (" + B(ad) + " m)", [Zc.id || K(Zc.x, null, Zc.z)], { tipo: "parametro", campo: "cotaVentilacao", sugerido: y(Math.min(Zc.yTopo, ad) - Vc.margemNo * 2) }));
return Yc;
}
var ed = Vc.material.ventilacao, fd = new ob("ventilacao", Rc.id), gd = false;
var hd = Qc.O.lista.filter(function (ld) { return ld.tipo === "parede"; });
function id(ld) {
return hd.reduce(function (md, nd) { var od = xa(nd, ld.x, ld.z), pd = Math.max(0, Math.abs(od.u) - nd.hl), qd = Math.max(0, Math.abs(od.v) - nd.hw); return Math.min(md, Math.sqrt(pd * pd + qd * qd)); }, x);
}
var jd = [];
$c.forEach(function (ld) {
var md = [], nd = ld.quedaIni;
ld.cam.forEach(function (qd) {
var rd = Yb(Xc, qd.de), sd = Yb(Xc, qd.para), td = ma(rd, sd), ud = Math.floor(td / Vc.passo);
for (var vd = 1; vd < ud; vd++) {
var wd = vd * Vc.passo; if (wd < Vc.margemNo || td - wd < Vc.margemNo || nd + wd > ld.limite - Vc.margemNo) continue;
var xd = wd / td, yd = { x: y(rd.x + (sd.x - rd.x) * xd), z: y(rd.z + (sd.z - rd.z) * xd), dist: nd + wd };
var zd = la(rd, yd) / (la(rd, sd) || 1); yd.y = y(rd.y + (sd.y - rd.y) * zd);
yd.parede = id(yd);
if (Rc.pecas.some(function (Bd) { return la(yd, Bd) <= Bd.hub.r + Vc.folga + C(ld.dn); })) continue;
var Ad = { x: yd.x, y: ad, z: yd.z };
if (Qc.tubos.some(function (Bd) { return Bd.sistema === "agua_fria" && ua(yd, Ad, Bd.a, Bd.b) - Bd.r - C(ld.dn) < Vc.afastamento - Sa; })) continue;
md.push(yd);
}
nd += td;
});
if (!md.length) { Tc.pendencias.push(G("rota.ventilacao." + ld.f.ref, "nenhum ponto do ramal de " + ld.f.ref + " a menos de " + B(ld.limite) + " m dele para ligar a ventilação — ponha a ventilação à mão", [ld.f.ap ? ld.f.ap.id : ld.f.ref], { tipo: "ajustar", ids: [ld.f.ap ? ld.f.ap.id : ld.f.ref] })); return; }
md.sort(function (qd, rd) { return qd.parede - rd.parede || qd.dist - rd.dist; });
ld.c = md[0];
var od = ld.cam.length ? ld.cam[0].uhc : 0, pd = Wc.dnVent(ba[ld.f.aparelho] ? 1 : 0, od, "traçado: ventilação de " + ld.f.ref);
if (pd == null) { Tc.pendencias.push(G("es.ventilacao.ramal", "DN do ramal de ventilação de " + ld.f.ref + " sem tabela: usado o DN do ramal de esgoto (" + ld.dn + ") — confira", [ld.f.ap ? ld.f.ap.id : ld.f.ref], { tipo: "tabela", chave: "es.ventilacao.ramal" })); pd = ld.dn; }
ld.dnV = nb(ed, pd);
jd.push(ld);
Qc.verticais.push({ x: ld.c.x, z: ld.c.z, y0: ld.c.y, y1: ad, r: C(ld.dnV), ref: "vent:" + ld.f.ref, sistema: "ventilacao" });
});
if (!jd.length) return Yc;
var kd = tb(jd.map(function (ld) { return ld.c; }).concat([Zc]), Vc, Zc);
jd.forEach(function (ld) {
var md = ld.c, nd = { x: md.x, y: ad, z: md.z }, od = C(ld.dnV);
if (md.parede > Vc.tolFace) Yc.avisos.push(D("ventilação de " + ld.f.ref + " sobe a " + B(md.parede) + " m da parede mais perto em " + J(md.x, md.z) + ": leve o tubo para dentro da parede ou do shaft", [K(md.x, md.y, md.z)], { tipo: "ajustar", ids: ["vent:" + ld.f.ref] }));
var pd = {}; pd[Zc.id || "destino-ve"] = 1; pd["vent:" + ld.f.ref] = 1;
var qd = Lb(Qc, kd, fd, { de: md, b0: ad - od, b1: ad + od, r: od, rArv: od, modo: "livre", ignorar: pd, curva: Vc.pesos.conexao,
folgaJuncao: Vc.margemNo, juncao45: false, chanfrar: false, raiz: gd ? null : Zc, raizPlanta: Zc, aceitaCaixa: true });
if (qd.erro) { Tc.pendencias.push(G("rota.ventilacao." + ld.f.ref, "ramal de ventilação de " + ld.f.ref + ": " + qd.erro + " até a coluna", [ld.f.ap ? ld.f.ap.id : ld.f.ref, Zc.id], { tipo: "parametro", campo: "passo", sugerido: y(Vc.passo / 2) })); return; }
if (qd.alvo.tipo === "raiz") gd = true;
pb(Qc, qd);
Yc.trechos.push({ sistema: "ventilacao", material: ed, dn: ld.dnV, p1: { x: md.x, y: md.y, z: md.z }, p2: nd, tipo: "subida", ref: ld.f.ref });
Yc.contatos.push({ x: md.x, y: md.y, z: md.z, ref: ld.f.ref });
Yc.descr.push(ld.f.ref + ": " + B(ld.L) + " m até o ponto ventilado > " + B(ld.limite) + " m (DN " + ld.dn + ") → ramal de ventilação DN " + ld.dnV + " a " + B(md.dist) + " m dele, até a coluna " + (Zc.id || ""));
var rd = Mb(fd, qd, { tipo: "contato", ref: "vent:" + ld.f.ref }, {});
fd.nos[rd].dn = ld.dnV;
fd.arestas.forEach(function (sd) { if (sd.dn == null) sd.dn = ld.dnV; });
});
ec(fd).forEach(function (ld) {
var md = fd.nos[ld.de], nd = fd.nos[ld.para];
Yc.trechos.push({ sistema: "ventilacao", material: ed, dn: ld.dn, p1: { x: md.x, y: ad, z: md.z }, p2: { x: nd.x, y: ad, z: nd.z }, tipo: "ramal" });
});
Yc.cota = ad; Yc.coluna = Zc;
return Yc;
}
function Yb(Qc, Rc) { var Sc = Qc.nos[Rc]; return { x: Sc.x, y: Qc.Y[Rc], z: Sc.z }; }
function Zb(Qc, Rc, Sc) {
var Tc = Qc.P, Uc = Qc.E, Vc = Sc * Tc.espacamentoEntradas;
if (Uc.af === "parede") return { cota: Rc.piso + Tc.alturaRamalAF + Vc, modo: "parede", nome: "parede (" + B(Tc.alturaRamalAF) + " m do piso)" };
if (Uc.af === "forro") return { cota: Rc.piso + Tc.peDireito + Tc.cobrimento + Vc, modo: "livre", nome: "forro do ambiente" };
return { cota: Rc.piso - Tc.cobrimento - Vc, modo: "livre", nome: "enchimento do piso", desce: true };
}
function _b(Qc, Rc, Sc, Tc) {
var Uc = Qc.P, Vc = Qc.N, Wc = c(), Xc = Uc.material.agua_fria, Yc = Ia(Rc.destinos.agua_fria, "agua_fria");
var Zc = [];
Rc.aparelhos.forEach(function (ge) { ge.conectores.filter(function (he) { return he.sistema === "agua_fria"; }).forEach(function (he) { Zc.push({ ref: ge.id + ":" + he.id, ap: ge, aparelho: ge.aparelho, x: he.x, y: he.y, z: he.z, dnCon: he.dn, ponta: he.ponta || null }); }); });
if (!Zc.length) return { vazio: true };
if (!Yc) return E("água fria: coluna ou ponto de alimentação não informado para o ambiente " + Rc.id, [], { tipo: "destino", sistema: "agua_fria", grupo: Rc.id });
var _c = Zb(Qc, Rc, Sc);
Zc.forEach(function (ge) {
var he = "traçado: " + ge.ref, ie = s(Uc.dn[ge.ref], s(Uc.dn[ge.ap.id], null)), je = Vc.afDnMin(ge.aparelho, he);
ge.dn = ie != null ? ie : (je != null ? je : (ge.dnCon > 0 ? ge.dnCon : null));
if (ge.dn == null) { Tc.pendencias.push(G("af.aparelhos.dn_min[" + ge.aparelho + "]", "DN do sub-ramal de " + ge.ref + " sem tabela nem DN no ponto — usado o DN padrão do material; rode o dimensionamento", [ge.ap.id], { tipo: "dimensionar" })); ge.dn = Wc.MATERIAIS[Xc].dn; }
ge.dn = nb(Xc, ge.dn);
});
var $c = Math.max.apply(null, Zc.map(function (ge) { return C(ge.dn); }));
var ad = Uc.transposicao ? b("HidTransp", "./biminsttransp.js") : null, bd = Math.max.apply(null, Zc.map(function (ge) { return ge.dn; }));
var cd = ad && Xc === ad.MATERIAL && ad.regra(bd) ? { dn: bd, material: Xc, regra: ad.regra(bd) } : null;
var dd = y(_c.cota + (_c.desce ? -$c : Uc.eixoRamalAF && _c.modo === "parede" ? 0 : $c));
if (Yc.doRamal && !Yc.vertical && isFinite(s(Yc.y, NaN)) && Math.abs(Yc.y - dd) < Uc.alturaEnchimento) dd = y(Yc.y);
if (_c.desce && Uc.rasaAgua) {
var ed = Zc.concat([Yc]), fd = Math.min.apply(null, ed.map(function (ge) { return ge.x; })) - Uc.margem, gd = Math.max.apply(null, ed.map(function (ge) { return ge.x; })) + Uc.margem;
var hd = Math.min.apply(null, ed.map(function (ge) { return ge.z; })) - Uc.margem, id = Math.max.apply(null, ed.map(function (ge) { return ge.z; })) + Uc.margem, jd = 0;
Qc.O.lista.forEach(function (ge) {
if (ge.tipo !== "familia" || !(ge.y0 < 0) || ge.y0 < -Cb - v || !Ba(dd - $c - Uc.folga, dd + $c + Uc.folga, ge.y0, ge.y1)) return;
var he = [ge.cx - ge.ux * ge.hl + ge.uz * ge.hw, ge.cx + ge.ux * ge.hl + ge.uz * ge.hw, ge.cx - ge.ux * ge.hl - ge.uz * ge.hw, ge.cx + ge.ux * ge.hl - ge.uz * ge.hw], ie = [ge.cz - ge.uz * ge.hl - ge.ux * ge.hw, ge.cz + ge.uz * ge.hl - ge.ux * ge.hw, ge.cz - ge.uz * ge.hl + ge.ux * ge.hw, ge.cz + ge.uz * ge.hl + ge.ux * ge.hw];
if (Math.max.apply(null, he) < fd || Math.min.apply(null, he) > gd || Math.max.apply(null, ie) < hd || Math.min.apply(null, ie) > id) return;
jd = Math.min(jd, ge.y0);
});
if (jd < 0) { var kd = y(jd - $c - Uc.folga - Sa); if (kd < dd) { dd = kd; Tc.avisos.push(D("água fria (" + Rc.id + "): o ramal desce para a cota " + B(dd) + " m para passar POR BAIXO do trilho/soleira de família embutida no contrapiso (" + B(-jd) + " m) — confira a espessura do enchimento", [K(Yc.x, dd, Yc.z)], null)); } }
}
if (_c.modo === "parede") {
var ld = function (ge) { return Zc.some(function (he) { var ie = { x: he.x - ge.cx, z: he.z - ge.cz }, je = ie.x * ge.ux + ie.z * ge.uz, ke = -ie.x * ge.uz + ie.z * ge.ux; return Math.abs(je) <= ge.hl + La && Math.abs(ke) <= ge.hw + La; }); };
var md = Qc.O.lista.filter(function (ge) { return ge.tipo === "janela" && Ba(dd - $c - Uc.folga, dd + $c + Uc.folga, ge.y0, ge.y1) && ld(ge); });
if (md.length) {
var nd = mc(md.map(function (ge) { return ge.id; })), od = Qc.O.lista.filter(function (ge) { return ge.tipo === "janela" && nd.indexOf(ge.id) >= 0; });
var pd = y(Math.min.apply(null, od.map(function (ge) { return ge.y0; })) - $c - Uc.folga - Sa);
var qd = s((q() && q().GEO || {}).registroMin, 0);
if (pd - $c >= Rc.piso + qd - v) { dd = pd; _c = { cota: _c.cota, modo: _c.modo, nome: "parede, abaixo da contraverga da janela " + mc(md.map(function (ge) { return ge.id; })).join(", ") + " (" + B(pd - Rc.piso) + " m do piso)" }; }
}
}
if (_c.desce && !Qc.P.terreo && dd - $c < Rc.piso - Uc.alturaEnchimento - v) return E("água fria no enchimento: não cabe (cota " + B(dd) + " m abaixo do fundo do enchimento)", [], { tipo: "parametro", campo: "alturaEnchimento", sugerido: y(Uc.alturaEnchimento + L(Rc.piso - Uc.alturaEnchimento - (dd - $c))) });
if (Yc.vertical && dd < Yc.yBase + Uc.margemNo) Yc = { id: Yc.id, x: Yc.x, z: Yc.z, y: Yc.yBase, vertical: false, peDeColuna: true };
if (Yc.vertical && (dd < Yc.yBase + Uc.margemNo || dd > Yc.yTopo - Uc.margemNo)) return E("a coluna de água fria " + (Yc.id || "") + " não chega à cota do ramal (" + B(dd) + " m)", [Yc.id || K(Yc.x, null, Yc.z)], { tipo: "moverDestino", sistema: "agua_fria", id: Yc.id, yBase: y(Math.min(Yc.yBase, dd - Uc.margemNo * 2)), yTopo: y(Math.max(Yc.yTopo, dd + Uc.margemNo * 2)) });
var rd = Zc.concat([Yc]), sd = Math.min.apply(null, rd.map(function (ge) { return ge.x; })) - Uc.margem, td = Math.max.apply(null, rd.map(function (ge) { return ge.x; })) + Uc.margem;
var ud = Math.min.apply(null, rd.map(function (ge) { return ge.z; })) - Uc.margem, vd = Math.max.apply(null, rd.map(function (ge) { return ge.z; })) + Uc.margem, wd = [];
Qc.tubosAgua.forEach(function (ge) {
if (la(ge.a, ge.b) > v || !Ba(Math.min(ge.a.y, ge.b.y), Math.max(ge.a.y, ge.b.y), dd - $c - Uc.folga, dd + $c + Uc.folga)) return;
if (ge.a.x < sd || ge.a.x > td || ge.a.z < ud || ge.a.z > vd) return;
var he = $c + ge.r + Uc.folga + Sa * 2;
wd.push({ x: y(ge.a.x + he), z: y(ge.a.z + he) }, { x: y(ge.a.x - he), z: y(ge.a.z - he) });
});
var xd = new ob("agua_fria", Rc.id), yd = tb(rd.concat(wd), Uc, Yc), zd = false, Ad = [], Bd = null;
var Cd = Zc.slice().sort(function (ge, he) { return (Math.abs(he.x - Yc.x) + Math.abs(he.z - Yc.z)) - (Math.abs(ge.x - Yc.x) + Math.abs(ge.z - Yc.z)) || (ge.ref < he.ref ? -1 : 1); });
var Dd = [];
var Ed = !Yc.vertical && isFinite(s(Yc.y, NaN)) && Math.abs(Yc.y - dd) >= Wc.ACESSORIO_PADRAO + 2 * Uc.margemNo - v;
var Fd = Ed ? Cd.filter(function (ge) { return la(ge, Yc) < v && Math.abs(ge.y - dd) > v && (ge.y - dd) * (Yc.y - dd) < 0; })[0]
: Yc.doRamal && Math.abs(Yc.y - dd) < v ? Cd.filter(function (ge) { return la(ge, Yc) < v; })[0] || null : null;
if (Fd) { Cd = Cd.filter(function (ge) { return ge !== Fd; }); Cd.push(Fd); }
for (var Gd = 0; Gd < Cd.length; Gd++) {
var Hd = Cd[Gd], Id = {}; Id[Hd.ref] = 1; Id[Yc.id || "destino-af"] = 1;
if (Hd === Fd) {
if (xd.raiz == null) xd.raiz = xd.no(Yc.x, Yc.z, "raiz");
xd.nos[xd.raiz].folha = Hd; xd.porRef[Hd.ref] = xd.raiz; xd.teRaiz = null; zd = true; xd.registroDescida = true;
continue;
}
var Jd = { de: Hd, b0: dd - C(Hd.dn), b1: dd + C(Hd.dn), r: C(Hd.dn), rArv: $c, modo: _c.modo, ignorar: Id, curva: Uc.pesos.conexao,
folgaJuncao: Uc.margemNo, juncao45: false, chanfrar: false, raiz: zd ? null : Yc, raizPlanta: Yc, aceitaCaixa: true, proibirPerto: Dd,
raizTe: zd && xd.teRaiz ? xd.teRaiz : null, teNos: $b(xd), transp: cd };
if (zd && bc(xd, Hd, Uc.margemNo, Dd, _c.modo === "parede" ? Uc.embutir + Uc.passo : 0)) continue;
var Kd = {}; Cd.slice(Gd + 1).forEach(function (ge) { if (ge !== Fd) Kd[ge.ref] = 1; });
if (Fd) Kd[Fd.ref] = 1;
Jd.teNos.forEach(function (ge) { Kd[ge.ref] = 1; });
var Ld = null, Md = null, Nd = [];
for (var Od = 0; Od <= Cd.length; Od++) {
Jd.passaVert = Object.keys(Kd).length ? Kd : null; Jd.corredorSolto = false;
Ld = Lb(Qc, yd, xd, Jd);
var Pd = false;
if (Ld.erro && zd) { Jd.corredorSolto = true; var Qd = Lb(Qc, yd, xd, Jd); if (!Qd.erro) { Ld = Qd; Pd = true; } }
if (Ld.erro) break;
Md = null; Nd = [];
if (Ld.alvo.tipo === "raiz" && !zd && !Ed) { var Rd = ac(Ld.pts, Uc, Wc.ACESSORIO_PADRAO, r(Ld.transp).map(function (ge) { return { x: ge.x, z: ge.z, raio: ge.regra.A + Uc.margemNo + Wc.ACESSORIO_PADRAO / 2 }; })); Md = Rd.registro; Nd = Rd.proibir; }
var Sd = Dd.concat(Nd), Td = Cd.slice(Gd + 1).filter(function (ge) {
if (!Kd[ge.ref] || ge === Fd) return false;
var he = false; for (var ie = 1; ie < Ld.pts.length && !he; ie++) if (qa(ge, Ld.pts[ie - 1], Ld.pts[ie]).d < v) he = true;
if (!he) return false;
return Ld.pts.some(function (je) { return la(je, ge) < Uc.margemNo - v; }) || Sd.some(function (je) { return la(ge, je) < je.raio; });
});
if (!Td.length) break;
Td.forEach(function (ge) { delete Kd[ge.ref]; });
}
if (Ld && !Ld.erro && Pd) Tc.avisos.push(D("água fria de " + Hd.ref + ": o único caminho encosta no próprio ramal — confira se o ponto passa pelo registro do ambiente", [Hd.ap.id, K(Hd.x, Hd.y, Hd.z)], { tipo: "parametro", campo: "passo", sugerido: y(Uc.passo / 2) }));
if (Ld.erro) {
var Ud = _c.modo === "parede" && !Qc.O.lista.some(function (ge) { return ge.tipo === "parede"; });
return E("água fria de " + Hd.ref + ": " + (Ud ? "não há paredes no modelo para embutir o ramal" : Ld.erro) + " (" + _c.nome + ")", [Hd.ap.id, K(Hd.x, Hd.y, Hd.z)],
Ud ? { tipo: "obstaculos", falta: "parede", texto: "modele as paredes do ambiente (ou use piso/forro)" } : { tipo: "parametro", campo: "afastamento", sugerido: y(Uc.afastamento / 2) });
}
if (Ld.pts.length >= gb && Math.abs(Hd.y - dd) > v && la(Ld.pts[0], Ld.pts[1]) < Fa) Ld.pts.shift();
if (_c.modo === "parede" && Hd.ponta && Ld.pts.length >= gb && Math.abs(Hd.y - dd) > v) {
var Vd = Ld.pts[0], Wd = Ld.pts[1], Xd = la(Vd, Wd), Yd = Hd.ponta.x - Hd.x, Zd = Hd.ponta.z - Hd.z, _d = Math.sqrt(Yd * Yd + Zd * Zd), $d = Vd.x - Wd.x, ae = Vd.z - Wd.z;
if (Xd > v && Xd <= Uc.embutir + Uc.passo + v && la(Hd, Vd) < v && _d > v && Math.abs($d * Zd - ae * Yd) / _d <= v && $d * Yd + ae * Zd > 0) { Ld.pts.shift(); Hd.x = Wd.x; Hd.z = Wd.z; }
}
var be = Ld.alvo.tipo === "raiz" && !zd;
if (Ld.alvo.tipo === "peca" && xd.nos[Ld.alvo.no]) xd.nos[Ld.alvo.no].teUsado = true;
if (Ld.alvo.tipo === "raiz" && zd) xd.teRaiz = null;
if (be) {
zd = true; Bd = Hd.ref;
if (Md) xd.registro = Md;
Nd.forEach(function (ge) { Dd.push(ge); });
}
pb(Qc, Ld);
var ce = Mb(xd, Ld, { tipo: "aparelho", ref: Hd.ref }, {});
xd.nos[ce].folha = Hd;
r(Ld.transp).forEach(function (ge) {
for (var he = 0; he < xd.arestas.length; he++) {
var ie = xd.arestas[he]; if (!ie.vivo) continue;
var je = xd.nos[ie.de], ke = xd.nos[ie.para], le = { x: ge.x, z: ge.z };
if (qa(le, je, ke).d > v || la(le, je) < v || la(le, ke) < v) continue;
var me = xd.dividir(ie.id, ge.x, ge.z); xd.nos[me].transp = { ref: ge.ref, ux: ge.ux, uz: ge.uz, regra: ge.regra, vertical: ge.vertical, lado: ge.lado }; break;
}
Dd.push({ x: ge.x, z: ge.z, raio: ge.regra.A + Uc.margemNo });
});
if (Math.abs(Hd.y - dd) > v) xd.nos[ce].teDescida = Hd.ref;
if (be && Ed) {
var de = xd.nos[xd.raiz], ee = Ld.pts[Ld.pts.length - 2];
xd.registroDescida = true;
if (ee && la(ee, de) > v && !Fd) xd.teRaiz = { x: de.x, z: de.z, dir: pa(de, ee) };
}
}
function fe(ge) { var he = xd.nos[ge], ie = he.folha ? he.folha.dn : 0; he.entram.forEach(function (je) { ie = Math.max(ie, fe(xd.arestas[je].de)); }); return ie; }
xd.arestas.forEach(function (ge) { ge.dn = nb(Xc, fe(ge.de)); });
xd.cota = dd; xd.destino = Yc; xd.faixa = _c;
return { arv: xd, avisos: Ad };
}
function $b(Qc) {
var Rc = [];
Qc.nos.forEach(function (Sc, Tc) {
if (!Sc || !Sc.teDescida || Sc.teUsado) return;
var Uc = Sc.entram.slice(); if (Sc.sai != null) Uc.push(Sc.sai);
if (Uc.length !== 1) return;
var Vc = Qc.arestas[Uc[0]]; if (!Vc || !Vc.vivo) return;
var Wc = Qc.nos[Vc.de === Tc ? Vc.para : Vc.de]; if (!Wc || la(Wc, Sc) < v) return;
Rc.push({ no: Tc, x: Sc.x, z: Sc.z, dir: pa(Sc, Wc), ref: Sc.teDescida });
});
return Rc;
}
function ac(Qc, Rc, Sc, Tc) {
var Uc = Qc.slice().reverse(), Vc = 0, Wc = null, Xc = [];
for (var Yc = 1; Yc < Uc.length && !Wc; Yc++) {
var Zc = Uc[Yc - 1], _c = Uc[Yc], $c = la(Zc, _c), ad = Math.max(Rc.distanciaRegistro - Vc, Sc / 2 + Rc.margemNo);
if (ad + Sc / 2 + Rc.margemNo <= $c + v) { var bd = pa(Zc, _c); Wc = { x: y(Zc.x + bd.x * ad), z: y(Zc.z + bd.z * ad) }; if (r(Tc).some(function (gd) { return la(Wc, gd) < gd.raio; })) Wc = null; }
var cd = Wc ? ad + Sc / 2 + Rc.margemNo * 2 : $c;
for (var dd = 0; dd <= cd + v; dd += Rc.passo) { var ed = pa(Zc, _c), fd = Math.min(dd, $c); Xc.push({ x: Zc.x + ed.x * fd, z: Zc.z + ed.z * fd, raio: Rc.passo + Rc.margemNo }); }
Vc += $c;
}
return { registro: Wc, proibir: Xc };
}
function bc(Qc, Rc, Sc, Tc, Uc) {
for (var Vc = 0; Vc < Qc.arestas.length; Vc++) {
var Wc = Qc.arestas[Vc]; if (!Wc.vivo || Wc.paraCaixa) continue;
var Xc = Qc.nos[Wc.de], Yc = Qc.nos[Wc.para], Zc = la(Xc, Yc); if (Zc < v) continue;
var _c = qa(Rc, Xc, Yc), $c = { x: y(Xc.x + (Yc.x - Xc.x) * _c.t), z: y(Xc.z + (Yc.z - Xc.z) * _c.t) };
if (_c.d > v) {
if (!Rc.ponta || _c.d > Uc + v) continue;
var ad = Rc.ponta.x - Rc.x, bd = Rc.ponta.z - Rc.z, cd = Math.sqrt(ad * ad + bd * bd), dd = Rc.x - $c.x, ed = Rc.z - $c.z;
if (cd < v || Math.abs(dd * bd - ed * ad) / cd > v || dd * ad + ed * bd < 0) continue;
}
if (la($c, Xc) < Sc - v || la($c, Yc) < Sc - v) continue;
if (r(Tc).some(function (gd) { return la($c, gd) < gd.raio; })) continue;
Rc.x = $c.x; Rc.z = $c.z;
var fd = Qc.dividir(Wc.id, $c.x, $c.z);
Qc.nos[fd].tipo = "aparelho"; Qc.nos[fd].ref = Rc.ref; Qc.porRef[Rc.ref] = fd; Qc.nos[fd].folha = Rc;
return true;
}
return false;
}
function cc(Qc, Rc, Sc, Tc) {
var Uc = Qc.O.lista.filter(function (Xc) { return Xc.tipo === "parede" && ya(Xc, Sc.x, Sc.z, v) && (Tc == null || (Tc >= Xc.y0 - v && Tc <= Xc.y1 + v)); });
if (!Uc.length) return null;
Uc.sort(function (Xc, Yc) { return Math.abs(xa(Xc, Sc.x, Sc.z).v) - Math.abs(xa(Yc, Sc.x, Sc.z).v); });
var Vc = Uc[0], Wc = null;
[true, false].forEach(function (Xc) {
if (Wc) return;
r(Rc.aparelhos).forEach(function (Yc) { r(Yc.conectores).forEach(function (Zc) {
var _c = Zc.ponta || Zc, $c = xa(Vc, _c.x, _c.z).v, ad = la(_c, Sc);
if (Math.abs($c) <= v || (Xc && Math.abs($c) < Vc.hw - Sa)) return;
if (!Wc || ad < Wc.d - v) Wc = { d: ad, s: $c > 0 ? 1 : -1 };
}); });
});
if (!Wc) return null;
return { x: -Vc.uz * Wc.s, y: 0, z: Vc.ux * Wc.s };
}
function dc(Qc, Rc) { var Sc = {}; return function (Tc) { Sc[Tc] = (Sc[Tc] || 0) + 1; return Qc.prefixo + Rc + "-" + c().SISTEMAS[Tc].abrev.toLowerCase() + "-" + Sc[Tc]; }; }
function ec(Qc, Rc, Sc) {
var Tc = [], Uc = {};
Qc.arestas.forEach(function (Wc) {
if (Uc[Wc.id]) return;
var Xc = Qc.nos[Wc.de];
if (Vc(Qc, Xc)) return;
var Yc = Wc, Zc = Wc.de, _c = Wc.para; Uc[Wc.id] = 1;
for (;;) {
var $c = Qc.nos[_c];
if (!Vc(Qc, $c)) break;
var ad = Qc.arestas[$c.sai]; Uc[ad.id] = 1; _c = ad.para; Yc = ad;
}
Tc.push({ de: Zc, para: _c, dn: Wc.dn, aresta: Wc.id });
});
return Tc;
function Vc(Wc, Xc) {
if (Xc.entram.length !== 1 || Xc.sai == null || Xc.folha || Xc.tipo === "raiz" || Xc.transp) return false;
var Yc = Wc.arestas[Xc.entram[0]], Zc = Wc.arestas[Xc.sai]; if (Yc.dn !== Zc.dn) return false;
var _c = Wc.nos[Yc.de], $c = Wc.nos[Zc.para], ad = pa(_c, Xc), bd = pa(Xc, $c);
return Math.abs(ad.x * bd.z - ad.z * bd.x) < v && ad.x * bd.x + ad.z * bd.z > 0 && (!Yc.decl || Yc.decl.i === Zc.decl.i);
}
}
var fc = 0.10;
var gc = 0.005;
function hc(Qc, Rc, Sc, Tc) {
var Uc = 0, Vc = 1, Wc = Rc.x - Qc.cx, Xc = Rc.z - Qc.cz, Yc = Sc.x - Qc.cx, Zc = Sc.z - Qc.cz;
var _c = { u: Wc * Qc.ux + Xc * Qc.uz, w: -Wc * Qc.uz + Xc * Qc.ux, y: Rc.y }, $c = { u: Yc * Qc.ux + Zc * Qc.uz, w: -Yc * Qc.uz + Zc * Qc.ux, y: Sc.y };
var ad = [["u", -Qc.hl + Tc, Qc.hl - Tc], ["w", -Qc.hw + Tc, Qc.hw - Tc], ["y", Qc.y0 + Tc, Qc.y1 - Tc]];
for (var bd = 0; bd < ad.length; bd++) {
var cd = ad[bd][0], dd = ad[bd][1], ed = ad[bd][2], fd = _c[cd], gd = $c[cd] - fd;
if (!(ed > dd)) return 0;
if (Math.abs(gd) < v) { if (fd <= dd || fd >= ed) return 0; continue; }
var hd = (dd - fd) / gd, id = (ed - fd) / gd; if (hd > id) { var jd = hd; hd = id; id = jd; }
if (hd > Uc) Uc = hd; if (id < Vc) Vc = id; if (Uc >= Vc) return 0;
}
return (Vc - Uc) * Math.sqrt(Math.pow(Sc.x - Rc.x, 2) + Math.pow(Sc.y - Rc.y, 2) + Math.pow(Sc.z - Rc.z, 2));
}
function ic(Qc, Rc, Sc, Tc, Uc) {
var Vc = c(), Wc = (Vc && Vc.TOL_CONECTOR != null ? Vc.TOL_CONECTOR : 0.03);
var Xc = r(Sc).some(function (cd) { return [Rc.p1, Rc.p2].some(function (dd) { return Math.sqrt(Math.pow(cd.x - dd.x, 2) + Math.pow(cd.y - dd.y, 2) + Math.pow(cd.z - dd.z, 2)) <= Wc; }); });
if (!Xc) return false;
var Yc = Math.abs(Rc.p1.x - Rc.p2.x) <= gc && Math.abs(Rc.p1.z - Rc.p2.z) <= gc;
if (Yc) {
var Zc = Rc.p1.x - Qc.cx, _c = Rc.p1.z - Qc.cz, $c = Zc * Qc.ux + _c * Qc.uz, ad = -Zc * Qc.uz + _c * Qc.ux, bd = Tc + Uc;
return Math.abs($c) <= Qc.hl - bd && Math.abs(ad) <= Qc.hw - bd;
}
return hc(Qc, Rc.p1, Rc.p2, Uc - Tc) <= fc;
}
function jc(Qc, Rc, Sc) {
var Tc = c(), Uc = (Tc && Tc.TOL_CONECTOR != null ? Tc.TOL_CONECTOR : 0.03);
if (!Qc || !Qc.p1 || !Qc.p2 || ma(Qc.p1, Qc.p2) > fc + Uc) return false;
if (/caixa-dagua|reservatorio/.test(String(Rc && Rc.famId))) return false;
return r(Sc).some(function (Vc) { return Vc && [Qc.p1, Qc.p2].some(function (Wc) { return ma(Vc, Wc) <= Uc; }); });
}
function kc(Qc, Rc) {
if (Qc.sistema !== "agua_fria" || Rc.sistema !== "esgoto" || Rc.ap == null || Math.abs(Qc.p1.y - Qc.p2.y) > v) return false;
if (!(la(Rc.p1, Rc.p2) <= fc)) return false;
return Qc.p1.y - C(Qc.dn) > Math.max(Rc.p1.y, Rc.p2.y);
}
function lc(Qc, Rc, Sc, Tc, Uc, Vc) {
var Wc = R(Qc, Tc), Xc = new qb(Wc, Tc, Uc, Vc), Yc = c();
var Zc = { pendencias: [], avisos: [], justificativa: [], ops: [], trechos: [], colisoes: [], interferencias: 0, familias: [] }, _c = dc(Tc, Qc);
Sc.grupos.forEach(function (Pd, Qd) {
Pd.aparelhos = Sc.aparelhos.filter(function (Sd) { return Sd.grupo === Pd.id; });
Pd.pecas = Sc.pecas.filter(function (Sd) { return Sd.grupo === Pd.id; });
Pd.gordura = Pd.aparelhos.filter(function (Sd) { return Tc.paraCaixaGordura.indexOf(Sd.aparelho) >= 0 && Sd.conectores.some(function (Td) { return Td.sistema === "esgoto"; }); });
Pd.semEsgoto = {}; Pd.gordura.forEach(function (Sd) { Pd.semEsgoto[Sd.id] = 1; });
Pd._pontos = []; Pd.aparelhos.forEach(function (Sd) { Sd.conectores.forEach(function (Td) { Pd._pontos.push(Td); }); }); Pd.pecas.forEach(function (Sd) { Pd._pontos.push(Sd); });
var Rd = Zb(Xc, Pd, Qd);
Pd.aparelhos.forEach(function (Sd) { Sd.conectores.forEach(function (Td) {
if (Td.sistema === "esgoto") Xc.verticais.push({ x: Td.x, z: Td.z, y0: -x, y1: Td.y, r: C(Td.dn || 0), ref: Sd.id + ":" + Td.id, sistema: "esgoto" });
if (Td.sistema === "agua_fria") Xc.verticais.push({ x: Td.x, z: Td.z, y0: Math.min(Td.y, Rd.cota), y1: Math.max(Td.y, Rd.cota), r: C(Td.dn || 0), ref: Sd.id + ":" + Td.id, sistema: "agua_fria" });
}); });
Pd.pecas.forEach(function (Sd) { Xc.O.lista.push({ tipo: "peca", id: Sd.id, modo: "proibido", cx: Sd.x, cz: Sd.z, ux: 1, uz: 0, hl: Sd.r, hw: Sd.r, y0: Sd.hub.yBot, y1: Sd.y }); });
["esgoto", "ventilacao", "agua_fria"].forEach(function (Sd) {
var Td = Ia(Pd.destinos[Sd], Sd);
if (Td && Td.vertical && !Xc.verticais.some(function (Ud) { return Ud.ref === (Td.id || "destino-" + Sd.slice(0, 2)); })) Xc.verticais.push({ x: Td.x, z: Td.z, y0: Td.yBase, y1: Td.yTopo, r: Tc.folga, ref: Td.id || "destino-" + Sd.slice(0, 2), sistema: Sd });
});
});
(function () {
var Pd = (Yc && Yc.TOL) || 0.02, Qd = [];
Sc.aparelhos.forEach(function (Rd) { Rd.conectores.forEach(function (Sd) { if (Sd.sistema === "agua_fria") { Qd.push(Sd); if (Sd.ponta) Qd.push(Sd.ponta); } }); });
Sc.grupos.forEach(function (Rd) { var Sd = Ia(Rd.destinos.agua_fria, "agua_fria"); if (Sd) Qd.push(Sd); });
(function Rd(Sd) { r(Sd).forEach(function (Td) {
if (!Td) return; if (Td.op === "lote") { Rd(Td.ops); return; }
if (Td.op !== "trecho" || Td.sistema !== "agua_fria" || !Ea(Td.p1) || !Ea(Td.p2)) return;
var Ud = Ea(Td.p1), Vd = Ea(Td.p2);
if (Qd.some(function (Wd) { return [Ud, Vd].some(function (Xd) { return Math.abs(Xd.x - Wd.x) <= Pd && Math.abs(Xd.z - Wd.z) <= Pd && (Wd.y == null || Math.abs(Xd.y - Wd.y) <= Pd); }); })) return;
Xc.tubosAgua.push({ a: Ud, b: Vd, r: C(s(Td.dn, 0)), sistema: "agua_fria", ref: "modelo:" + Td.id });
}); })(Rc.opsModelo);
})();
r(Rc.reservaAQ).forEach(function (Pd, Qd) { var Rd = Ea(Pd); if (Rd) Xc.verticaisAQ.push({ x: Rd.x, z: Rd.z, y0: Rd.y, y1: x, r: C(s(Pd.dn, 0)), ref: "reservaAQ:" + Qd, sistema: "agua_quente" }); });
var $c = [], ad = [], bd = 0, cd = { contato: [] };
function dd(Pd, Qd, Rd, Sd) { Xc.O.lajes.forEach(function (Td) { if (Pd >= Td.x0 && Pd <= Td.x1 && Qd >= Td.z0 && Qd <= Td.z1 && Math.min(Rd, Sd) < Td.fundo + v && Math.max(Rd, Sd) > Td.topo - v) bd++; }); }
var ed = [];
function fd(Pd) {
var Qd = Pd.g, Rd = Pd.es, Sd = Pd.gi;
var Td = Xb(Xc, Qd, Rd, Zc, Sd);
Td.descr.forEach(function (Ud) { Zc.justificativa.push("ventilação: " + Ud); });
Td.avisos.forEach(function (Ud) { Zc.avisos.push(Ud); });
Td.trechos.forEach(function (Ud) { $c.push(Ud); if (Ud.tipo === "subida") dd(Ud.p1.x, Ud.p1.z, Ud.p1.y, Ud.p2.y); Xc.tubos.push({ a: Ud.p1, b: Ud.p2, r: C(Ud.dn), sistema: "ventilacao", grupo: Qd.id, ref: "ve" }); });
Td.contatos.forEach(function (Ud) { cd.contato.push(Ud); });
}
function gd(Pd, Qd) {
var Rd = Pd.uniao, Sd = Tc.material.esgoto, Td = Pd.dnCuba, Ud = Qd.dn, Vd = hd(Td) / 100;
var Wd = { x: Pd.x, z: Pd.z, y: Rd.y, ponta: Rd.ponta, ap: Rd.ap }, Xd = Math.abs(Rd.x - Pd.x), Yd = Math.abs(Rd.z - Pd.z); if (Xd > Yd) Wd.x = Rd.x; else Wd.z = Rd.z;
var Zd = pa(Pd, Wd), _d = Tb(Pd, Wd, Ud, Td, Vd, Tc);
var $d = Wd.ponta ? A(Wd.ponta.y - Vd * la(Wd.ponta, Wd)) : Wd.y, ae = A($d - _d.queda), be = A(ae - Vd * (la(Pd, Wd) - _d.h)), ce = A(be - _d.h);
var de = { x: y(Pd.x + Zd.x * _d.h), y: be, z: y(Pd.z + Zd.z * _d.h) }, ee = { x: Qd.p1.x, y: ce, z: Qd.p1.z };
$c.push({ sistema: "esgoto", material: Sd, dn: Td, p1: Qd.p1, p2: ee, ap: Qd.ap });
var fe = { sistema: "esgoto", material: Sd, dn: Ud, p1: ee, p2: Qd.p2, aplicacao: "ramal" }; if (Qd.pecaFim) fe.pecaFim = Qd.pecaFim; $c.push(fe);
if (Wd.ponta) $c.push({ sistema: "esgoto", material: Sd, dn: Td, p1: { x: Wd.ponta.x, y: Wd.ponta.y, z: Wd.ponta.z }, p2: { x: Wd.x, y: $d, z: Wd.z }, toco: true, ap: Wd.ap.id });
$c.push({ sistema: "esgoto", material: Sd, dn: Td, p1: { x: Wd.x, y: $d, z: Wd.z }, p2: { x: Wd.x, y: ae, z: Wd.z }, ap: Wd.ap.id });
$c.push({ sistema: "esgoto", material: Sd, dn: Td, p1: { x: Wd.x, y: ae, z: Wd.z }, p2: de });
$c.push({ sistema: "esgoto", material: Sd, dn: Td, p1: de, p2: ee });
}
function hd(Pd) { return (Vc.decl(Pd, Tc) || {}).i; }
function id(Pd, Qd) {
var Rd = Wb(Xc, Pd, Qd, Zc);
if (Rd.erro) return Rd;
var Sd = $c.length;
if (Rd.arv) {
var Td = Rd.arv, Ud = Td.Y;
Rd.avisos.forEach(function (Xd) { Zc.avisos.push(Xd); });
ec(Td).forEach(function (Xd) {
var Yd = Td.nos[Xd.de], Zd = Td.nos[Xd.para];
$c.push({ sistema: "esgoto", material: Tc.material.esgoto, dn: Xd.dn, p1: { x: Yd.x, y: Ud[Xd.de], z: Yd.z }, p2: { x: Zd.x, y: Ud[Xd.para], z: Zd.z } });
});
Td.nos.forEach(function (Xd) {
var Yd = Xd.folha; if (!Yd) return;
var Zd = Td.arestas[Xd.sai].dn;
if (Yd.tipo === "aparelho") {
var _d = Yd.y, $d = Yd.x, ae = Yd.z, be = false, ce = { x: Xd.x, y: Ud[Xd.id], z: Xd.z };
if (Yd.ponta && !Xd.entram.length && !Yd.uniao && Tc.paraCaixaGordura.indexOf(Yd.aparelho) < 0) {
var de = $c.slice(Sd).filter(function (te) { return te.sistema === "esgoto" && !te.ap && !te.toco && Math.abs(te.p1.x - Xd.x) < v && Math.abs(te.p1.z - Xd.z) < v && Math.abs(te.p1.y - Ud[Xd.id]) < v; })[0];
var ee = Yd.x - Yd.ponta.x, fe = Yd.z - Yd.ponta.z, ge = Math.sqrt(ee * ee + fe * fe);
if (de && ge > v) {
var he = de.p2.x - de.p1.x, ie = de.p2.z - de.p1.z, je = Math.sqrt(he * he + ie * ie);
if (je > v && (ee * he + fe * ie) / (ge * je) > 0.999) {
var ke = { x: Yd.ponta.x, y: y(Ud[Xd.id] + Td.arestas[Xd.sai].decl.i / 100 * ge), z: Yd.ponta.z };
var le = { p1: { x: Yd.ponta.x, y: Yd.ponta.y, z: Yd.ponta.z }, p2: ke, ap: Yd.ap.id, dn: Zd }, me = { p1: ke, p2: de.p2, ap: null, dn: Zd }, ne = 0.002;
var oe = r(Uc.familias).every(function (te) {
var ue = []; Sc.aparelhos.forEach(function (ve) { if (String(ve.id) === String(te.id)) ve.conectores.forEach(function (we) { ue.push(we.ponta || we); }); });
if (hc(te, ke, { x: Xd.x, y: ke.y, z: Xd.z }, 0) > 0.001) return false;
return [le, me].every(function (ve) {
if (ve.ap != null && String(ve.ap) === String(te.id) && ic(te, ve, ue, C(ve.dn), ne)) return true;
return !Yc.tuboEmVolume(te, ve.p1, ve.p2, C(ve.dn), ue, ne);
});
});
if (oe) { be = true; $d = Yd.ponta.x; ae = Yd.ponta.z; _d = Yd.ponta.y; de.p1 = ce = ke; }
}
}
}
if (Yd.ponta && !be) { _d = A(Yd.ponta.y - Td.arestas[Xd.sai].decl.i / 100 * la(Yd.ponta, Yd)); $c.push({ sistema: "esgoto", material: Tc.material.esgoto, dn: Yd.dnCuba || Zd, p1: { x: Yd.ponta.x, y: Yd.ponta.y, z: Yd.ponta.z }, p2: { x: Yd.x, y: _d, z: Yd.z }, toco: true, ap: Yd.ap.id }); }
var pe = { sistema: "esgoto", material: Tc.material.esgoto, dn: Zd, p1: { x: $d, y: _d, z: ae }, p2: ce, ap: Yd.ap.id };
if (Yd.saida === f && j(Td, Xd, Zd)) {
pe.pecaFim = "joelho90";
var qe = i(Zd), re = _d - ce.y;
if (qe != null && re + v < qe) Zc.avisos.push(D("joelho 90° de esgoto DN " + Zd + " em " + Yd.ref + ": a descida disponível (" + M(re) + " cm) é menor que a perna da peça (" + M(qe) + " cm) — o ramal não foi baixado; suba o ponto do aparelho ou baixe o ramal", [Yd.ap.id], { tipo: "ajustar", ids: [Yd.ap.id] }));
}
else if (Yd.saida === f && !Xd.entram.length && i(Zd) == null)
Zc.avisos.push(D("joelho 90° de esgoto DN " + Zd + " não consta no catálogo dos fabricantes (sem cota): " + Yd.ref + " ficou na curva longa — pendente (cadastre a peça)", [Yd.ap.id], { tipo: "ajustar", ids: [Yd.ap.id] }));
if (Yd.peJoelho) pe.pecaFim = "joelho90";
if (Yd.uniao) gd(Yd, pe); else $c.push(pe);
dd(Yd.x, Yd.z, Yd.y, Ud[Xd.id]);
}
else {
var se = y(Yd.peca.hub.yBot + Tc.folga);
if (Ud[Xd.id] < se - v) $c.push({ sistema: "esgoto", material: Tc.material.esgoto, dn: Zd, p1: { x: Yd.x, y: se, z: Yd.z }, p2: { x: Xd.x, y: Ud[Xd.id], z: Xd.z } });
dd(Yd.x, Yd.z, Yd.y, Ud[Xd.id]);
}
});
$c.slice(Sd).forEach(function (Xd) { Xc.tubos.push({ a: Xd.p1, b: Xd.p2, r: C(Xd.dn), sistema: "esgoto", grupo: Pd.id, ref: "es" }); });
var Vd = Td.destino;
if (Vd.vertical && !Vd.existente) {
var Wd = Xc.entradas[Vd.chave] || [Ud[Td.raiz]];
$c.push({ sistema: "esgoto", material: Tc.material.esgoto, dn: Math.max.apply(null, Td.arestas.map(function (Xd) { return Xd.dn; })),
p1: { x: Vd.x, y: y(Math.max.apply(null, Wd) + Tc.margemNo * 2), z: Vd.z }, p2: { x: Vd.x, y: y(Math.min.apply(null, Wd) - Tc.margemNo * 2), z: Vd.z }, tq: true });
Zc.avisos.push(D("tubo de queda gerado entre as entradas do ambiente: prolongue até o subcoletor e acima da cobertura (ventilação primária)", [K(Vd.x, null, Vd.z)], { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" }));
}
Zc.justificativa.push("esgoto (" + Td.faixa.nome + "): " + Td.arestas.length + " trechos até " + (Vd.id || Vd.tipo) + " na cota " + B(Ud[Td.raiz]) + " m" + (Td.cotaControle ? " (cota de controle: entrada de " + (Td.cotaControle.caixa || "caixa") + ", " + M(Pd.piso - Ud[Td.raiz]) + " cm abaixo do piso; os ramais já nascem nessa profundidade e sobem em declividade constante, sem degrau perto da caixa)" : "") + "; " +
mc(Td.arestas.map(function (Xd) { return "DN " + Xd.dn + " a " + B(Xd.decl.i) + "%" + (Xd.decl.tab == null ? " (regra do modelador — tabela pendente)" : ""); })).join(", "));
ed.push({ g: Pd, es: Rd, gi: Qd });
}
return Rd;
}
function jd(Pd, Qd) {
var Rd = Pd.gordura, Sd = Rd.map(function (Oe) { return Oe.id; });
function Td(Oe) { return Oe.sistema === "esgoto"; }
var Ud = Rd[0].conectores.filter(Td)[0];
function Vd(Oe) {
var Pe = Rd.map(function (Re) { return { id: Re.id, aparelho: Re.aparelho, grupo: Re.grupo, conectores: Re.conectores.filter(Td) }; }), Qe = [];
Pe.forEach(function (Re) { Re.conectores.forEach(function (Se) { Qe.push(Se); }); });
return { id: Pd.id + "-cg", piso: Pd.piso, destinos: { esgoto: Oe, ventilacao: Pd.destinos.ventilacao }, aparelhos: Pe, pecas: [], _pontos: Qe, semEsgoto: {}, gordura: [] };
}
function Wd() { return { cruz: u(Xc.cruz), ids: u(Xc.idsCruz), nt: $c.length, nTub: Xc.tubos.length, nVert: Xc.verticais.length, ent: u(Xc.entradas), nAv: Zc.avisos.length, nJ: Zc.justificativa.length, nP: Zc.pendencias.length, fl: bd, nC: cd.contato.length, nV: ed.length }; }
function Xd(Oe) { Xc.cruz = Oe.cruz; Xc.idsCruz = Oe.ids; $c.length = Oe.nt; Xc.tubos.length = Oe.nTub; Xc.verticais.length = Oe.nVert; Xc.entradas = Oe.ent; Zc.avisos.length = Oe.nAv; Zc.justificativa.length = Oe.nJ; Zc.pendencias.length = Oe.nP; bd = Oe.fl; cd.contato.length = Oe.nC; ed.length = Oe.nV; }
function Yd(Oe) { Zc.avisos.push(D("saída da caixa de gordura " + Oe + ": ligue ao coletor ou à caixa de inspeção (fora do traçado do ambiente)", [Oe], { tipo: "destino", sistema: "esgoto", de: Oe })); }
var Zd = r(Sc.caixasGordura).filter(function (Oe) { return Oe.grupo == null || Oe.grupo === Pd.id; })
.sort(function (Oe, Pe) { return la(Oe.entrada, Ud) - la(Pe.entrada, Ud) || (Oe.id < Pe.id ? -1 : 1); });
if (Zd.length) {
var _d = Zd[0], $d = Wd(), ae = id(Vd(_d.cotaLivre ? { tipo: "ponto", id: _d.id, conector: { x: _d.entrada.x, y: Pd.piso, z: _d.entrada.z, dn: _d.entrada.dn }, cotaLivre: true, entradaMax: Rc.entradaMaxCG } : { tipo: "ponto", id: _d.id, conector: _d.entrada }), Qd);
if (ae.erro) { Xd($d); return E("pia → caixa de gordura " + _d.id + ": " + ae.erro, Sd.concat([_d.id]), ae.acao || { tipo: "ajustar", ids: [_d.id] }); }
Zc.justificativa.push("caixa de gordura: " + Sd.join(", ") + " → " + _d.id + " (já no modelo); pia nunca no ramal do esgoto primário (decisão do RT)");
Yd(_d.id); return null;
}
var be = b("HidFamilias", "./hidfamilias.js"), ce = be && be.porId ? be.porId(ga) : null, de = null, ee = [], fe = null;
if (!ce) de = "família de caixa de gordura (" + ga + ") não carregada";
else if (!Tc.terreo) de = "o ambiente não está no térreo: a gordura desce por tubo próprio até a caixa no térreo — indique a caixa de gordura no modelo";
var ge = ce ? (ce.tipos.filter(function (Oe) { return /^t-tigre-100019323.*-ficha$/.test(Oe.id); })[0] || ce.tipos.filter(function (Oe) { return /^t-tigre-100019323/.test(Oe.id); })[0] || ce.tipos[0]) : null;
var he = ce ? { op: "familia", famId: ga, tipoId: ge.id, x: 0, y: 0, z: 0, rotY: 0, inst: {} } : null;
var ie = he ? qc(he).filter(function (Oe) { return Oe.id === "entrada"; })[0] : null;
if (!de && !ie) de = "a família de caixa de gordura não tem o ponto de entrada";
var je = ie ? Math.sqrt(ie.x * ie.x + ie.z * ie.z) : 0;
if (!de) {
if (Tc.areaTecnica) ee.push({ x: Tc.areaTecnica.x, z: Tc.areaTecnica.z });
else {
var ke = [], le = [];
Xc.O.lista.forEach(function (Oe) { if (Oe.tipo !== "parede") return; [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Pe) { ke.push(Oe.cx + Pe[0] * Oe.hl * Oe.ux - Pe[1] * Oe.hw * Oe.uz); le.push(Oe.cz + Pe[0] * Oe.hl * Oe.uz + Pe[1] * Oe.hw * Oe.ux); }); });
Xc.O.lajes.forEach(function (Oe) { ke.push(Oe.x0, Oe.x1); le.push(Oe.z0, Oe.z1); });
if (!ke.length) de = "sem paredes nem lajes nos obstáculos para saber onde fica o lado de fora (informe parametros.areaTecnica)";
else {
var me = Math.min.apply(null, ke), ne = Math.max.apply(null, ke), oe = Math.min.apply(null, le), pe = Math.max.apply(null, le), qe = Tc.recuoCaixaGordura + je;
var re = Math.max(me, Math.min(ne, Ud.x)), se = Math.max(oe, Math.min(pe, Ud.z));
ee = [{ x: me - qe, z: se }, { x: ne + qe, z: se }, { x: re, z: oe - qe }, { x: re, z: pe + qe }]
.map(function (Oe, Pe) { return { x: y(Oe.x), z: y(Oe.z), i: Pe }; })
.filter(function (Oe) { return !Xc.O.lista.some(function (Pe) { return ya(Pe, Oe.x, Oe.z, je); }); })
.sort(function (Oe, Pe) { return (Math.abs(Oe.x - Ud.x) + Math.abs(Oe.z - Ud.z)) - (Math.abs(Pe.x - Ud.x) + Math.abs(Pe.z - Ud.z)) || Oe.i - Pe.i; });
}
}
}
for (var te = 0; !de && te < ee.length; te++) {
var ue = u(he); ue.id = Tc.prefixo + Qc + "-cg-" + (Zc.familias.length + 1); ue.x = ee[te].x; ue.z = ee[te].z;
var ve = [0, Math.PI / 2, Math.PI, -Math.PI / 2], we = null;
ve.forEach(function (Oe) { ue.rotY = Oe; var Pe = qc(ue).filter(function (Qe) { return Qe.id === "entrada"; })[0]; if (Pe && (!we || la(Pe, Ud) < we.d - v)) we = { rt: Oe, d: la(Pe, Ud), e: Pe }; });
ue.rotY = y(we.rt);
var xe = we.e, ye = xe.y - ue.y, ze = Wd();
var Ae = id(Vd({ tipo: "ponto", id: ue.id, conector: { x: xe.x, y: Pd.piso, z: xe.z, dn: xe.dn }, cotaLivre: true, entradaMax: Rc.entradaMaxCG }), Qd);
if (Ae.erro) { Xd(ze); fe = Ae; continue; }
var Be = $c.slice(ze.nt).filter(function (Oe) { return Oe.sistema === "esgoto" && la(Oe.p2, xe) < 0.002 && la(Oe.p1, Oe.p2) > 0.005 && la(Oe.p1, Oe.p2) < ha; })[0];
if (Be && (!Tc.areaTecnica || Tc.areaTecnica.auto)) {
var Ce = { x: ue.x, z: ue.z }, De = Math.cos(ue.rotY), Ee = -Math.sin(ue.rotY), Fe = Be.p1.x - xe.x, Ge = Be.p1.z - xe.z, He = Fe * De + Ge * Ee;
ue.x = y(ue.x + Fe - He * De); ue.z = y(ue.z + Ge - He * Ee);
var Ie = qc(ue).filter(function (Oe) { return Oe.id === "entrada"; })[0]; Xd(ze); ze = Wd();
var Je = Ie ? id(Vd({ tipo: "ponto", id: ue.id, conector: { x: Ie.x, y: Pd.piso, z: Ie.z, dn: Ie.dn }, cotaLivre: true, entradaMax: Rc.entradaMaxCG }), Qd) : { erro: "sem entrada" };
if (!Je.erro) { Ae = Je; xe = Ie; ye = xe.y - ue.y; }
else { Xd(ze); ze = Wd(); ue.x = Ce.x; ue.z = Ce.z; Ae = id(Vd({ tipo: "ponto", id: ue.id, conector: { x: xe.x, y: Pd.piso, z: xe.z, dn: xe.dn }, cotaLivre: true, entradaMax: Rc.entradaMaxCG }), Qd); if (Ae.erro) { Xd(ze); fe = Ae; continue; } }
}
var Ke = Ae.arv.Y[Ae.arv.raiz]; ue.y = y(Ke - ye);
if (ue.y < Pd.piso - v) {
var Le = u(ue), Me = y(Pd.piso - ue.y); Le.y = Pd.piso; Le.inst = u(ue.inst || {}); Le.inst.Prolongador = Me;
var Ne = qc(Le).filter(function (Oe) { return Oe.id === "entrada"; })[0];
if (Ne && Math.abs(Ne.y - Ke) <= 0.001) { ue.y = Pd.piso; ue.inst = Le.inst; }
}
Zc.familias.push(ue);
Zc.justificativa.push("caixa de gordura PROPOSTA " + ue.id + " fora da edificação em " + J(ue.x, ue.z) + " (" + ce.nome + "), " + Sd.join(", ") + " ligados nela; pia nunca no ramal do esgoto primário (decisão do RT)");
Zc.avisos.push(D("caixa de gordura proposta " + ue.id + ": a entrada ficou na cota " + B(Ke) + " m (" + M(Pd.piso - Ke) + " cm abaixo do piso) — confira a tampa no terreno e a posição na área externa", [ue.id, K(ue.x, Ke, ue.z)], { tipo: "ajustar", ids: [ue.id] }));
Yd(ue.id); return null;
}
if (!de && fe) return E("pia → caixa de gordura proposta: " + fe.erro, Sd, fe.acao || { tipo: "inserirPeca", peca: "caixa_gordura", grupo: Pd.id });
if (!de) de = "nenhum lugar fora da edificação livre de obstáculos";
Xd(Wd());
Zc.pendencias.push(H("rota.caixa_gordura", Sd.join(", ") + " sem caixa de gordura: " + de + " — a pia ficou SEM rota (não vai ao ramal do banheiro)", Sd, { tipo: "inserirPeca", peca: "caixa_gordura", grupo: Pd.id, sugerido: ee[0] ? { x: ee[0].x, z: ee[0].z } : null }));
return null;
}
for (var kd = 0; kd < Sc.grupos.length; kd++) {
var ld = Sc.grupos[kd], md = $c.length;
var nd = id(ld, kd);
if (nd.erro) { if (!Tc.parcial) return nd; Zc.pendencias.push(G("rota.parcial.esgoto", "ESGOTO NÃO TRAÇADO (" + ld.id + "): " + nd.erro + " — a água fria foi traçada; ligue o esgoto à mão ou libere o caminho", r(nd.elementos), nd.acao || null)); }
if (ld.gordura.length) { var od = jd(ld, kd); if (od) { if (!Tc.parcial) return od; Zc.pendencias.push(G("rota.parcial.gordura", "PIA SEM ESGOTO (" + ld.id + "): " + od.erro + " — o resto do ambiente foi traçado; ligue a pia à caixa de gordura à mão", r(od.elementos), od.acao || null)); } }
md = $c.length;
var pd = _b(Xc, ld, kd, Zc);
if (pd.erro) { if (!Tc.parcial) return pd; Zc.pendencias.push(G("rota.parcial.agua_fria", "ÁGUA FRIA NÃO TRAÇADA (" + ld.id + "): " + pd.erro + " — o esgoto foi traçado; ligue a água à mão ou libere o caminho", r(pd.elementos), pd.acao || null)); }
if (pd.arv) {
var qd = pd.arv, rd = qd.cota, sd = null;
ec(qd).forEach(function (Pd) {
var Qd = qd.nos[Pd.de], Rd = qd.nos[Pd.para];
var Sd = { sistema: "agua_fria", material: Tc.material.agua_fria, dn: Pd.dn, p1: { x: Qd.x, y: rd, z: Qd.z }, p2: { x: Rd.x, y: rd, z: Rd.z }, raiz: qd.nos[Pd.para].tipo === "raiz" };
$c.push(Sd);
if (Sd.raiz) sd = Sd;
});
$c.slice(md).forEach(function (Pd) { if (Pd.sistema === "agua_fria" && !Pd._inv) { var Qd = Pd.p1; Pd.p1 = Pd.p2; Pd.p2 = Qd; Pd._inv = true; } });
var td = 0;
qd.nos.forEach(function (Pd) {
if (!Pd.transp) return;
var Qd = $c.slice(md).filter(function (Rd) { return Rd.sistema === "agua_fria" && la(Rd.p2, Pd) < v && Math.abs(Rd.p1.y - Rd.p2.y) < v && la(Rd.p1, Rd.p2) > v; })[0];
if (!Qd) return;
Qd.pecaFim = Pd.transp.regra.tipo; Qd.transposicao = Pd.transp.ref; td++;
if (Pd.transp.vertical && Pd.transp.lado) Qd.transpLado = { x: y(Pd.transp.lado.x), z: y(Pd.transp.lado.z) };
Zc.justificativa.push("água fria: curva de transposição em " + J(Pd.x, Pd.z) + " (cruza " + Pd.transp.ref + (Pd.transp.vertical ? " — subida/descida vertical —, o arco passa atrás dela, no plano horizontal, a 90°, DN " : " por cima, a 90°, DN ") + Pd.transp.regra.dn + "; reta livre de " + B(Pd.transp.regra.A + Tc.margemNo) + " m de cada lado; " + Pd.transp.regra.fonte + ") — no lugar do desvio, que custaria mais conexões");
});
qd.nos.forEach(function (Pd) {
var Qd = Pd.folha; if (!Qd) return;
if (Math.abs(Qd.y - rd) > v) { $c.push({ sistema: "agua_fria", material: Tc.material.agua_fria, dn: Qd.dn, p1: { x: Pd.x, y: rd, z: Pd.z }, p2: { x: Qd.x, y: Qd.y, z: Qd.z }, _inv: true, ap: Qd.ap.id }); dd(Qd.x, Qd.z, Qd.y, rd); }
if (Qd.ponta) $c.push({ sistema: "agua_fria", material: Tc.material.agua_fria, dn: Qd.dn, p1: { x: Qd.x, y: Qd.y, z: Qd.z }, p2: { x: Qd.ponta.x, y: Qd.ponta.y, z: Qd.ponta.z }, _inv: true, toco: true, ap: Qd.ap.id });
});
var ud = qd.destino;
var vd = null;
if (!ud.vertical && Math.abs(ud.y - rd) > v) $c.push(vd = { sistema: "agua_fria", material: Tc.material.agua_fria, dn: Math.max.apply(null, qd.arestas.map(function (Pd) { return Pd.dn; })), p1: { x: ud.x, y: ud.y, z: ud.z }, p2: { x: ud.x, y: rd, z: ud.z }, _inv: true });
if (ud.vertical && !ud.existente) Zc.avisos.push(D("coluna de água fria " + (ud.id || "") + " não existe no modelo: o ramal sai dela — modele a coluna", [K(ud.x, null, ud.z)], { tipo: "modelar", sistema: "agua_fria", elemento: "coluna" }));
var wd = qd.registro && !ud.semRegistro ? $c.slice(md).filter(function (Pd) { return Pd.sistema === "agua_fria" && Math.abs(Pd.p1.y - Pd.p2.y) < v && qa(qd.registro, Pd.p1, Pd.p2).d < v; })[0] : null;
if (wd) wd.registro = { x: qd.registro.x, y: rd, z: qd.registro.z, comprimento: Yc.ACESSORIO_PADRAO, frente: cc(Xc, ld, qd.registro, rd) };
else if (qd.registroDescida && vd && !ud.semRegistro) {
var xd = Math.min(ud.y, rd) + Yc.ACESSORIO_PADRAO / 2 + Tc.margemNo, yd = Math.max(ud.y, rd) - Yc.ACESSORIO_PADRAO / 2 - Tc.margemNo;
var zd = y(Math.max(xd, Math.min(yd, ld.piso + s(Tc.alturaRG, Tc.alturaRamalAF))));
wd = vd; wd.registro = { x: ud.x, y: zd, z: ud.z, comprimento: Yc.ACESSORIO_PADRAO, frente: cc(Xc, ld, ud, zd) };
}
else if (!ud.semRegistro) Zc.avisos.push(D("registro de gaveta do ambiente " + ld.id + " não coube no tronco do ramal: ponha à mão", [K(ud.x, rd, ud.z)], { tipo: "parametro", campo: "distanciaRegistro", sugerido: y(Yc.ACESSORIO_PADRAO / 2 + Tc.margemNo) }));
Zc.justificativa.push("água fria (" + qd.faixa.nome + "): ramal na cota " + B(rd) + " m a partir de " + (ud.id || ud.tipo) + ", " + qd.arestas.length + " trechos, descida/subida a cada ponto; registro de gaveta " + (ud.semRegistro ? "o que já está no ramal mantido" : qd.registroDescida ? "na descida da entrada (o pé dela é o tê do ramal)" : "no início do ramal") + "; DN do trecho = maior sub-ramal a jusante (rode o dimensionamento e aplique)");
$c.slice(md).filter(function (Pd) { return Pd.sistema === "agua_fria"; }).forEach(function (Pd) { Xc.tubos.push({ a: Pd.p1, b: Pd.p2, r: C(Pd.dn), sistema: "agua_fria", grupo: ld.id, ref: "af" }); });
}
ed.splice(0).forEach(fd);
}
$c.forEach(function (Pd) {
Pd.id = _c(Pd.sistema);
var Qd = { op: "trecho", id: Pd.id, sistema: Pd.sistema, material: Pd.material, dn: Pd.dn, p1: { x: y(Pd.p1.x), y: y(Pd.p1.y), z: y(Pd.p1.z) }, p2: { x: y(Pd.p2.x), y: y(Pd.p2.y), z: y(Pd.p2.z) } };
if (Pd.pecaFim) Qd.pecaFim = Pd.pecaFim;
if (Pd.transpLado) Qd.transpLado = Pd.transpLado;
if (Pd.aplicacao) Qd.aplicacao = Pd.aplicacao;
else if (Pd.sistema === "esgoto" && Math.abs(Pd.p1.x - Pd.p2.x) < 1e-4 && Math.abs(Pd.p1.z - Pd.p2.z) < 1e-4 && Math.abs(Pd.p1.y - Pd.p2.y) > 1e-4) Qd.aplicacao = "ramal";
Zc.ops.push(Qd);
});
Zc.familias.forEach(function (Pd) { Zc.ops.push(Pd); });
$c.forEach(function (Pd) {
if (!Pd.registro) return;
var Qd = Tc.prefixo + Qc + "-rg-" + (ad.length + 1);
ad.push(Qd);
var Rd = b("BimInst", "./biminst.js"), Sd = Rd && Rd.varianteAuto ? Rd.varianteAuto("registro_gaveta", { sistema: Pd.sistema, material: Pd.material, aplicacao: "ramal" }) : "acabamento";
var Td = { op: "acessorio", id: Qd, famId: ka, tipoId: Sd, trecho: Pd.id, novoId: Pd.id + "b", x: Pd.registro.x, y: Pd.registro.y, z: Pd.registro.z, comprimento: Pd.registro.comprimento };
var Ud = b("BimInstColocar", "./biminstcolocar.js"), Vd = Pd.registro.frente && Ud && Ud.giroPara ? Ud.giroPara({ x: Pd.p2.x - Pd.p1.x, y: Pd.p2.y - Pd.p1.y, z: Pd.p2.z - Pd.p1.z }, Pd.registro.frente) : 0;
if (Vd) Td.giro = Vd;
Zc.ops.push(Td);
});
for (var Ad = 0; Ad < $c.length; Ad++) for (var Bd = Ad + 1; Bd < $c.length; Bd++) {
var Cd = $c[Ad], Dd = $c[Bd]; if (Cd.sistema === Dd.sistema) continue;
if ((Cd.tipo === "subida" && Dd.sistema === "esgoto") || (Dd.tipo === "subida" && Cd.sistema === "esgoto")) continue;
var Ed = Cd.ap != null && Cd.ap === Dd.ap;
var Fd = !Ed && (Cd.sistema === "agua_fria" || Dd.sistema === "agua_fria") ? Tc.afastamento : 0, Gd = ua(Cd.p1, Cd.p2, Dd.p1, Dd.p2) - C(Cd.dn) - C(Dd.dn);
if (Fd > 0 && (kc(Cd, Dd) || kc(Dd, Cd))) Fd = Tc.folga;
if (Gd <= v) { Zc.colisoes.push({ a: Cd.id, b: Dd.id }); continue; }
if (Gd < Fd - v) Zc.interferencias = (Zc.interferencias || 0) + 1;
if (Gd < Fd - v) Zc.avisos.push(D("interferência: " + Cd.id + " × " + Dd.id + " a " + M(Math.max(0, Gd)) + " cm (mínimo " + M(Fd) + " cm) — confira", [Cd.id, Dd.id], { tipo: "ajustar", ids: [Cd.id, Dd.id] }));
}
Zc.batidas = 0;
(function Pd(Qd) { r(Qd).forEach(function (Rd) {
if (!Rd) return; if (Rd.op === "lote") { Pd(Rd.ops); return; }
if (Rd.op !== "trecho" || !/^(esgoto|ventilacao|pluvial)$/.test(String(Rd.sistema)) || !Ea(Rd.p1) || !Ea(Rd.p2)) return;
var Sd = Ea(Rd.p1), Td = Ea(Rd.p2), Ud = C(s(Rd.dn, 0));
$c.forEach(function (Vd) { if (Vd.sistema === "agua_fria" && ua(Vd.p1, Vd.p2, Sd, Td) - C(Vd.dn) - Ud < -_) Zc.batidas++; });
}); })(Rc.opsModelo);
var Hd = 0.002;
r(Uc.familias).forEach(function (Pd) {
var Qd = []; Sc.aparelhos.forEach(function (Rd) { if (String(Rd.id) === String(Pd.id)) Rd.conectores.forEach(function (Sd) { Qd.push(Sd.ponta || Sd); }); });
$c.forEach(function (Rd) {
if (Rd.ap != null && String(Rd.ap) === String(Pd.id) && ic(Pd, Rd, Qd, C(Rd.dn), Hd)) return;
if (!Yc.tuboEmVolume(Pd, Rd.p1, Rd.p2, C(Rd.dn), Qd, Hd)) return;
var Sd = []; if (Rd.ap != null && String(Rd.ap) !== String(Pd.id)) Sc.aparelhos.forEach(function (Td) { if (String(Td.id) === String(Rd.ap)) Td.conectores.forEach(function (Ud) { Sd.push(Ud.ponta || Ud); }); });
if (jc(Rd, Pd, Sd)) { Zc.avisos.push(D("a ligação de " + Rd.ap + " fica atrás de " + Pd.id + ": confira se dá para apertar o engate, ou afaste as duas peças", [Rd.ap, Pd.id], { tipo: "ajustar", ids: [Rd.ap, Pd.id] })); return; }
Zc.colisoes.push({ a: Rd.id, b: Pd.id, familia: true });
});
});
var Id = q();
Zc.violacoes = [];
if (Id) {
var Jd = Sc.aparelhos.map(function (Pd) { var Qd = []; Pd.conectores.forEach(function (Rd) { Qd.push({ sistema: Rd.sistema, x: Rd.x, y: Rd.y, z: Rd.z }); if (Rd.ponta) Qd.push({ sistema: Rd.sistema, x: Rd.ponta.x, y: Rd.ponta.y, z: Rd.ponta.z }); }); return { id: Pd.id, aparelho: Pd.aparelho, pontos: Qd }; });
var Kd = Zc.ops.filter(function (Pd) { return Pd.op === "acessorio"; }).map(function (Pd) { return { id: Pd.id, acessorio: "registro_gaveta", trecho: Pd.trecho, centro: { x: Pd.x, y: Pd.y, z: Pd.z } }; });
var Ld = Zc.familias.map(function (Pd) { return { id: Pd.id, tipo: "caixa_gordura", x: Pd.x, y: Pd.y, z: Pd.z }; }).concat(r(Sc.caixasGordura).map(function (Pd) { return { id: Pd.id, tipo: "caixa_gordura", x: Pd.entrada.x, y: Pd.entrada.y, z: Pd.entrada.z }; }));
var Md = []; Sc.grupos.forEach(function (Pd) { r(Pd.pecas).forEach(function (Qd) { Md.push({ id: Qd.id, peca: Qd.peca, x: Qd.x, y: Qd.y, z: Qd.z, r: Qd.r }); }); });
var Nd = {}; Object.keys(Tc.criterios || {}).forEach(function (Pd) { Nd[Pd] = Tc.criterios[Pd]; });
Nd.atravessarViga = Tc.atravessarViga; if (Nd.afastamento == null) Nd.afastamento = Tc.afastamento;
Nd.limiteDnEmbutirCintaMm = Tc.limiteDnCintaMm;
var Od = Id.auditar({ trechos: $c.map(function (Pd) { return { id: Pd.id, sistema: Pd.sistema, dn: Pd.dn, material: Pd.material, p1: Pd.p1, p2: Pd.p2, ap: Pd.ap }; }),
acessorios: Kd, pecas: Md, caixas: Ld, aparelhos: Jd, obstaculos: Rc.obstaculos || {}, ambientes: (Rc.obstaculos || {}).ambientes, parametros: Nd, piso: Sc.grupos.length ? Sc.grupos[0].piso : null });
Zc.criterios = Od;
Zc.violacoes = Od.apontamentos.filter(function (Pd) { return Pd.gravidade === "dura" && !Ma[Pd.regra]; });
}
Zc.trechos = $c; Zc.contatos = cd.contato;
Zc.cruz = Xc.cruz; Zc.idsCruz = Xc.idsCruz; Zc.furosLaje = bd;
Zc.comprimento = y($c.reduce(function (Pd, Qd) { return Pd + ma(Qd.p1, Qd.p2); }, 0));
return Zc;
}
function mc(Qc) { var Rc = []; Qc.forEach(function (Sc) { if (Rc.indexOf(Sc) < 0) Rc.push(Sc); }); return Rc; }
function nc(Qc, Rc, Sc, Tc) {
Qc = Qc || {};
var Uc = s(Tc && Tc.folga, N.folga), Vc = s(Sc, 0) / 2000, Wc = Vc + Uc;
var Xc = r(Qc.paredes).map(function (id) { var jd = va(id.p1, id.p2, s(id.espessura, 0)); if (jd) jd.id = id.id; return jd; }).filter(Boolean);
var Yc = Xc.slice();
r(Qc.pilares).forEach(function (id) { var jd = s(id.largura, 0), kd = s(id.profundidade, jd); if (jd > 0 && kd > 0 && isFinite(s(id.x, NaN))) { var ld = wa(s(id.x, 0), s(id.z, 0), jd, kd, id.rotY); ld.id = id.id; Yc.push(ld); } });
var Zc = null;
for (var _c = 0; _c < Xc.length; _c++) for (var $c = _c + 1; $c < Xc.length; $c++) {
var ad = Xc[_c], bd = Xc[$c], cd = ad.ux * bd.uz - ad.uz * bd.ux;
if (Math.abs(cd) < 0.5) continue;
var dd = bd.cx - ad.cx, ed = bd.cz - ad.cz, fd = (dd * bd.uz - ed * bd.ux) / cd, gd = (dd * ad.uz - ed * ad.ux) / cd;
if (Math.abs(fd) > ad.hl + bd.hw + v || Math.abs(gd) > bd.hl + ad.hw + v) continue;
var hd = { x: ad.cx + ad.ux * fd, z: ad.cz + ad.uz * fd };
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (id) {
var jd = { x: hd.x + id[0] * ad.ux * (bd.hw + Wc) + id[1] * bd.ux * (ad.hw + Wc), z: hd.z + id[0] * ad.uz * (bd.hw + Wc) + id[1] * bd.uz * (ad.hw + Wc) };
if (Yc.some(function (md) { return ya(md, jd.x, jd.z, Wc - 0.001); })) return;
var kd = [ad, bd].every(function (md) { var nd = xa(md, Rc.x, Rc.z).v, od = xa(md, jd.x, jd.z).v; return Math.abs(nd) <= md.hw + v || nd * od > 0; });
if (!kd) return;
var ld = la(jd, Rc);
if (!Zc || ld < Zc.dist - v) Zc = { x: y(jd.x), z: y(jd.z), canto: { x: y(hd.x), z: y(hd.z) }, paredes: [ad.id, bd.id], dist: y(ld) };
});
}
return Zc;
}
function oc(Qc, Rc, Sc, Tc) {
var Uc = { ops: r(Qc).slice(), avisos: [], pendencias: [], deslocados: [] };
Rc = Rc || {};
var Vc = n(Sc), Wc = [];
r(Rc.vigas).forEach(function (ad) { if (!ad || !ad.cinta) return; var bd = va(ad.p1, ad.p2, s(ad.largura, 0)); if (!bd) return; bd.id = ad.id; bd.y0 = s(ad.topo, 0) - s(ad.altura, 0); bd.y1 = s(ad.topo, 0); Wc.push(bd); });
if (!Wc.length) return Uc;
var Xc = s(Sc && Sc.folga, N.folga), Yc = 0.01;
var Zc = null; try { Zc = mb(p().contexto(), []); } catch (ad) { Zc = null; }
function _c(ad, bd) {
var cd = ad[bd];
if (ad.ap != null && cd.y >= Math.max(ad.p1.y, ad.p2.y) - v) return true;
if (r(Tc).some(function (dd) { return dd && ma(dd, cd) <= Yc * 2; })) return true;
return r(Qc).some(function (dd) { return dd !== ad && dd.op === "trecho" && dd.p1 && dd.p2 && (ma(dd.p1, cd) <= Yc || ma(dd.p2, cd) <= Yc); }) ||
r(Qc).some(function (dd) { return dd.op === "peca" && Math.abs(s(dd.x, 1e9) - cd.x) <= Yc && Math.abs(s(dd.z, 1e9) - cd.z) <= Yc && Math.abs(s(dd.y, 1e9) - cd.y) <= Yc * 5; });
}
var $c = [];
r(Qc).forEach(function (ad, bd) {
if (!ad || ad.op !== "trecho" || !ad.p1 || !ad.p2 || !(s(ad.dn, 0) > Vc + v)) return;
var cd = Math.abs(ad.p1.x - ad.p2.x) + Math.abs(ad.p1.z - ad.p2.z);
if (cd > v || Math.abs(ad.p1.y - ad.p2.y) < v) return;
var dd = s(ad.dn, 0) / 2000, ed = Math.min(ad.p1.y, ad.p2.y), fd = Math.max(ad.p1.y, ad.p2.y);
var gd = Wc.filter(function (ud) { return Ba(ed, fd, ud.y0, ud.y1) && ya(ud, ad.p1.x, ad.p1.z, dd + Xc); })[0];
if (!gd) return;
var hd = nc(Rc, { x: ad.p1.x, z: ad.p1.z }, ad.dn, Sc);
if (!hd) { Uc.pendencias.push({ regra: "rota.shaft_cinta", texto: "o tubo " + ad.id + " (DN " + ad.dn + " > " + Vc + " mm) atravessa a cinta " + gd.id + " e não achei canto livre para o shaft — decisão do projeto", elementos: [ad.id, gd.id] }); return; }
var id = 1.0;
try { var jd = Zc && Zc.decl ? Zc.decl(s(ad.dn, 0), Sc) : null; if (jd && jd.i > 0) id = jd.i; } catch (ud) {}
var kd = ad.p1.y >= ad.p2.y ? "p1" : "p2", ld = kd === "p1" ? "p2" : "p1";
var md = u(ad[kd]), nd = u(ad[ld]);
function od(ud, vd, wd) { var xd = u(ad); xd.id = ud; xd.p1 = vd; xd.p2 = wd; delete xd.continua; delete xd.tomada; delete xd.ap; xd.ambParte = "shaft_cinta"; return xd; }
var pd = u(ad); pd.shaft = true; pd.ambParte = "shaft_cinta"; delete pd.continua; delete pd.tomada;
pd[kd] = { x: hd.x, y: md.y, z: hd.z }; pd[ld] = { x: hd.x, y: nd.y, z: hd.z };
var qd = [], rd = la(md, hd) * id / 100;
if (_c(ad, kd)) {
pd[kd].y = y(md.y - rd);
var sd = od(ad.id + "-sh1", { x: md.x, y: md.y, z: md.z }, { x: hd.x, y: pd[kd].y, z: hd.z });
if (ad.continua === kd || ad.continua === "ambos") sd.continua = "p1";
if (ad.tomada != null) sd.tomada = ad.tomada;
if (ad.ap != null) sd.ap = ad.ap;
qd.push(sd);
}
if (_c(ad, ld)) {
pd[ld].y = y(nd.y + la(nd, hd) * id / 100);
var td = od(ad.id + "-sh2", { x: hd.x, y: pd[ld].y, z: hd.z }, { x: nd.x, y: nd.y, z: nd.z });
if (ad.continua === ld || ad.continua === "ambos") td.continua = "p2";
qd.push(td);
}
Uc.ops[bd] = pd;
$c = $c.concat(qd);
Uc.deslocados.push(ad.id);
Uc.avisos.push(D("shaft no canto (DN " + ad.dn + " > " + Vc + " mm): o prumo " + ad.id + " cruzaria a cinta " + gd.id + " e foi para o canto das paredes " + hd.paredes.join(" / ") + ", em " + J(hd.x, hd.z) + " — o tubo acima de DN " + Vc + " não embute na cinta", [ad.id, gd.id].concat(hd.paredes.filter(function (ud) { return ud != null; })), null));
});
Uc.ops = Uc.ops.concat($c);
return Uc;
}
function pc(Qc) {
if (Array.isArray(Qc.opsModelo)) return Qc.opsModelo.slice();
var Rc = [];
r(Qc.pecas).forEach(function (Sc) { Rc.push({ op: "peca", id: Sc.id, peca: Sc.peca, sistema: Sc.sistema || "esgoto", x: Sc.x, y: Sc.y, z: Sc.z }); });
return Rc;
}
function qc(Qc) {
var Rc = b("Familia", "./familia.js"), Sc = b("HidFamilias", "./hidfamilias.js"), Tc = Sc && Sc.porId ? Sc.porId(Qc.famId) : null;
if (!Rc || !Tc) return [];
var Uc = null; try { Uc = Rc.avaliar(Tc, Qc.tipoId, Qc.inst || {}); } catch (Vc) { Uc = null; }
return Uc ? c().conectoresDe(Uc, { id: Qc.id, x: Qc.x, y: Qc.y, z: Qc.z, rotY: Qc.rotY }).map(function (Vc) { return { id: c().cidDoPonto(Vc.id), sistema: Vc.sistema, dn: Vc.dn, x: Vc.x, y: Vc.y, z: Vc.z }; }) : [];
}
function rc(Qc, Rc) {
var Sc = [], Tc = {};
r(Qc.aparelhos).forEach(function (Vc) { Sc.push(Vc.id); Tc[Vc.id] = r(Vc.conectores); });
r(Qc.caixasGordura).forEach(function (Vc) { if (Vc && Vc.id != null && !Tc[Vc.id]) { Sc.push(String(Vc.id)); Tc[Vc.id] = r(Vc.conectores); } });
r(Rc).forEach(function (Vc) { if (!Tc[Vc.id]) { Sc.push(String(Vc.id)); Tc[Vc.id] = qc(Vc); } });
var Uc = Qc.destinos || {};
Object.keys(Uc).forEach(function (Vc) { var Wc = Uc[Vc]; if (Wc && Wc.conector) { var Xc = String(Wc.id || "destino-" + Vc); Sc.push(Xc); Tc[Xc] = [{ id: "entrada", sistema: Vc, dn: s(Wc.conector.dn, 0), x: Wc.conector.x, y: Wc.conector.y, z: Wc.conector.z }]; } });
r(Qc.grupos).forEach(function (Vc) { Object.keys((Vc && Vc.destinos) || {}).forEach(function (Wc) { var Xc = Vc.destinos[Wc]; if (Xc && Xc.conector) { var Yc = String(Xc.id || "destino-" + Wc + "-" + Vc.id); if (!Tc[Yc]) { Sc.push(Yc); Tc[Yc] = [{ id: "entrada", sistema: Wc, dn: s(Xc.conector.dn, 0), x: Xc.conector.x, y: Xc.conector.y, z: Xc.conector.z }]; } } }); });
return {
estado: Sc.map(function (Vc) { return { id: Vc, famId: "hidrota:aparelho", tipoId: "", inst: { id: Vc, x: 0, y: 0, z: 0, rotY: 0 }, x: 0, y: 0, z: 0, rotY: 0 }; }),
avaliar: function (Vc, Wc, Xc) { var Yc = Tc[Xc && Xc.id]; return Yc ? { conectores: Yc.map(function (Zc) { return { id: Zc.id, sistema: Zc.sistema, dn: s(Zc.dn, 0), x: Zc.x, y: Zc.y, z: Zc.z, nome: Zc.id }; }) } : null; }
};
}
function sc(Qc, Rc) {
if (!Rc) return "operação vazia";
var Sc = Rc.id, Tc = String(Rc.op || "?");
if (Sc != null && (Qc.trechos[Sc] || Qc.pecas[Sc] || (Qc.acessorios && Qc.acessorios[Sc]))) return "o id " + Sc + " já existe no modelo (repetido)";
if (Rc.op === "acessorio") {
if (Rc.trecho == null) return "registro sem o tubo em que ele entra";
var Uc = Qc.trechos[Rc.trecho];
if (!Uc) return "o tubo " + Rc.trecho + " em que o registro entra não existe (foi apagado ou ainda não foi lançado)";
if (Rc.novoId != null && (Qc.trechos[Rc.novoId] || Qc.pecas[Rc.novoId] || (Qc.acessorios && Qc.acessorios[Rc.novoId]))) return "o id " + Rc.novoId + " da metade nova do tubo já existe";
var Vc = Uc.p1, Wc = Uc.p2, Xc = Math.sqrt(Math.pow(Wc.x - Vc.x, 2) + Math.pow(Wc.y - Vc.y, 2) + Math.pow(Wc.z - Vc.z, 2)), Yc = s(Rc.comprimento, 0);
if (Xc > 0) {
var Zc = { x: (Wc.x - Vc.x) / Xc, y: (Wc.y - Vc.y) / Xc, z: (Wc.z - Vc.z) / Xc }, _c = (s(Rc.x, 0) - Vc.x) * Zc.x + (s(Rc.y, 0) - Vc.y) * Zc.y + (s(Rc.z, 0) - Vc.z) * Zc.z;
var $c = Vc.x + Zc.x * _c - s(Rc.x, 0), ad = Vc.y + Zc.y * _c - s(Rc.y, 0), bd = Vc.z + Zc.z * _c - s(Rc.z, 0);
if (Math.sqrt($c * $c + ad * ad + bd * bd) > 0.05) return "o ponto do registro não está no eixo do tubo " + Rc.trecho;
if (_c - Yc / 2 < 0.001 || _c + Yc / 2 > Xc - 0.001) return "o registro (" + Math.round(Yc * 1000) + " mm) não cabe no tubo " + Rc.trecho + " (" + Math.round(Xc * 1000) + " mm): falta tubo de um dos lados";
}
return "o modelador não aceitou o registro (dados ou material do tubo " + Rc.trecho + " incompatíveis)";
}
if (Rc.op === "trecho" || Rc.op === "peca") return "o modelador não aceitou " + (Rc.op === "peca" ? "a peça" : "o tubo") + " (dado inválido: ponto, DN ou material)";
return "o modelador não aceitou a operação " + Tc;
}
function tc(Qc, Rc) {
var Sc = c(), Tc = Sc.novoEstado(), Uc = [], Vc = [];
var Wc = r(Rc).filter(function (_c) { return _c && _c.op === "familia"; });
var Xc = [];
pc(Qc).forEach(function (_c) { if (!Sc.aplicarOp(Tc, _c)) Xc.push(_c && _c.id); });
r(Rc).filter(function (_c) { return !(_c && _c.op === "familia"); }).forEach(function (_c) { if (!Sc.aplicarOp(Tc, _c)) { var $c = null; try { $c = sc(Tc, _c); } catch (ad) { $c = null; } Uc.push(_c.id); Vc.push($c); } });
Wc.forEach(function (_c) { if (!qc(_c).length) { Uc.push(_c.id); Vc.push("a família " + _c.famId + " não tem ponto de ligação reconhecido"); } });
var Yc = rc(Qc, Wc), Zc = { instalacoes: Sc.fechar(Tc), familias: Yc.estado };
return { recusadas: Uc, recusadasDoModelo: Xc, motivos: Vc, verificacao: Sc.verificar(Zc, Yc.avaliar), estado: Zc, avaliarFam: Yc.avaliar };
}
function uc(Qc) {
var Rc = (Qc && Qc.destinos) || {}, Sc = ["esgoto", "agua_fria", "ventilacao"];
for (var Tc = 0; Tc < Sc.length; Tc++) { var Uc = Ia(Rc[Sc[Tc]], Sc[Tc]); if (Uc) return { x: Uc.x, z: Uc.z }; }
var Vc = r(Qc && Qc.aparelhos)[0], Wc = Vc ? r(Vc.conectores)[0] : null;
return Wc && isFinite(s(Wc.x, NaN)) && isFinite(s(Wc.z, NaN)) ? { x: y(s(Wc.x, 0)), z: y(s(Wc.z, 0)) } : { x: 0, z: 0 };
}
function vc(Qc, Rc, Sc) { if (Qc && typeof Qc === "object") { if (isFinite(s(Qc.x, NaN))) Qc.x = y(s(Qc.x, 0) + Rc); if (isFinite(s(Qc.z, NaN))) Qc.z = y(s(Qc.z, 0) + Sc); } return Qc; }
function wc(Qc, Rc, Sc) {
Qc = u(Qc);
r(Qc.aparelhos).forEach(function (Wc) { r(Wc && Wc.conectores).forEach(function (Xc) { vc(Xc, Rc, Sc); }); });
r(Qc.pecas).forEach(function (Wc) { vc(Wc, Rc, Sc); });
r(Qc.reservaAQ).forEach(function (Wc) { vc(Wc, Rc, Sc); });
r(Qc.caixasGordura).forEach(function (Wc) { r(Wc && Wc.conectores).forEach(function (Xc) { vc(Xc, Rc, Sc); }); });
if (Qc.parametros && Qc.parametros.areaTecnica) vc(Qc.parametros.areaTecnica, Rc, Sc);
function Tc(Wc) { Object.keys(Wc || {}).forEach(function (Xc) { var Yc = Wc[Xc]; if (Yc) { vc(Yc, Rc, Sc); if (Yc.conector) vc(Yc.conector, Rc, Sc); } }); }
Tc(Qc.destinos); r(Qc.grupos).forEach(function (Wc) { if (Wc) Tc(Wc.destinos); });
var Uc = Qc.obstaculos || {};
["paredes", "aberturas", "vigas"].forEach(function (Wc) { r(Uc[Wc]).forEach(function (Xc) { if (Xc) { vc(Xc.p1, Rc, Sc); vc(Xc.p2, Rc, Sc); } }); });
r(Uc.pilares).forEach(function (Wc) { vc(Wc, Rc, Sc); });
r(Uc.familias).forEach(function (Wc) { if (Wc) { if (isFinite(s(Wc.cx, NaN))) Wc.cx = y(s(Wc.cx, 0) + Rc); if (isFinite(s(Wc.cz, NaN))) Wc.cz = y(s(Wc.cz, 0) + Sc); } });
r(Uc.ambientes).forEach(function (Wc) { r(Wc && Wc.contorno).forEach(function (Xc) { vc(Xc, Rc, Sc); }); });
r(Uc.divisas).forEach(function (Wc) { r(Wc && Wc.contorno).forEach(function (Xc) { vc(Xc, Rc, Sc); }); });
r(Uc.aberturas).forEach(function (Wc) { if (Wc && Wc.dobradica) vc(Wc.dobradica, Rc, Sc); });
function Vc(Wc) { if (!Wc) return; ["x0", "x1"].forEach(function (Xc) { if (isFinite(s(Wc[Xc], NaN))) Wc[Xc] = y(s(Wc[Xc], 0) + Rc); }); ["z0", "z1"].forEach(function (Xc) { if (isFinite(s(Wc[Xc], NaN))) Wc[Xc] = y(s(Wc[Xc], 0) + Sc); }); }
r(Uc.telhados).forEach(function (Wc) { r(Wc && Wc.planos).forEach(function (Xc) { Xc.a = y(s(Xc.a, 0) - s(Xc.bx, 0) * Rc - s(Xc.bz, 0) * Sc); r(Xc.poligonos).forEach(function (Yc) { r(Yc).forEach(function (Zc) { vc(Zc, Rc, Sc); }); }); }); });
r(Uc.shafts).forEach(Vc); r(Uc.lajes).forEach(function (Wc) { r(Wc && Wc.passantes).forEach(Vc); });
r(Uc.lajes).forEach(function (Wc) { if (!Wc) return; ["x0", "x1"].forEach(function (Xc) { if (isFinite(s(Wc[Xc], NaN))) Wc[Xc] = y(s(Wc[Xc], 0) + Rc); }); ["z0", "z1"].forEach(function (Xc) { if (isFinite(s(Wc[Xc], NaN))) Wc[Xc] = y(s(Wc[Xc], 0) + Sc); }); });
r(Qc.opsModelo).forEach(function (Wc) { if (!Wc) return; if (Wc.p1 || Wc.p2) { vc(Wc.p1, Rc, Sc); vc(Wc.p2, Rc, Sc); } else vc(Wc, Rc, Sc); });
return Qc;
}
function xc(Qc, Rc, Sc) {
function Tc(Vc) { r(Vc).forEach(function (Wc) { if (Wc && typeof Wc === "object") vc(Wc, Rc, Sc); }); }
function Uc(Vc) { r(Vc).forEach(function (Wc) { if (Wc) Tc(Wc.elementos); }); }
Qc.opcoes.forEach(function (Vc) {
Vc.ops.forEach(function (Wc) { if (Wc.op === "trecho") { vc(Wc.p1, Rc, Sc); vc(Wc.p2, Rc, Sc); } else vc(Wc, Rc, Sc); });
Uc(Vc.problemas); Uc(Vc.pendencias);
});
Uc(Qc.descartadas); Uc(Qc.pendencias);
return Qc;
}
var yc = null, zc = 0, Ac = { feitas: 0, lembradas: 0 };
function Bc(Qc) {
var Rc = false, Sc = JSON.stringify(Qc, function (Yc, Zc) { if (typeof Zc === "function") { Rc = true; return "f"; } return Zc === undefined ? "\u0001u" : (typeof Zc === "number" && !isFinite(Zc) ? "\u0001" + Zc : Zc); });
if (Rc) return null;
var Tc = 2166136261, Uc = 5381, Vc, Wc = Sc.length, Xc;
for (Vc = 0; Vc < Wc; Vc++) { Xc = Sc.charCodeAt(Vc); Tc = Math.imul(Tc ^ Xc, 16777619); Uc = (Math.imul(Uc, 33) + Xc) | 0; }
return Wc + ":" + Tc + ":" + Uc;
}
function Cc(Qc) { if (Qc === null || typeof Qc !== "object") return Qc; var Rc, Sc; if (Array.isArray(Qc)) { Rc = new Array(Qc.length); for (Sc = 0; Sc < Qc.length; Sc++) Rc[Sc] = Cc(Qc[Sc]); return Rc; } Rc = {}; for (Sc in Qc) if (Object.prototype.hasOwnProperty.call(Qc, Sc)) Rc[Sc] = Cc(Qc[Sc]); return Rc; }
function Dc(Qc) { zc = Math.max(0, zc + (Qc ? 1 : -1)); if (!zc) yc = null; else if (!yc) { yc = {}; Ac = { feitas: 0, lembradas: 0 }; } }
function Ec(Qc) {
var Rc = yc ? Bc(Qc || {}) : null; if (Rc == null) return Fc(Qc);
if (yc[Rc]) { Ac.lembradas++; return Cc(yc[Rc]); }
var Sc = Fc(Qc); Ac.feitas++; yc[Rc] = Cc(Sc); return Sc;
}
function Fc(Qc) {
Qc = Qc || {};
var Rc = uc(Qc);
if (!(Rc.x || Rc.z)) return Gc(Qc);
I = Rc;
try { return xc(Gc(wc(Qc, -Rc.x, -Rc.z)), Rc.x, Rc.z); } finally { I = { x: 0, z: 0 }; }
}
function Gc(Qc) {
var Rc = [], Sc = Ca(Qc), Tc = Sc, Uc = p().contexto(), Vc = mb(Uc, Rc);
var Wc = Ha(Qc, Tc, Rc), Xc = [], Yc = [];
if (Tc.gorduraRecusada.length) Rc.push(H("rota.gordura_recusada", "paraCaixaGordura pediu " + Tc.gorduraRecusada.join(", ") + ": o tanque e a máquina de lavar roupa nunca deságuam na caixa de gordura nem a montante dela (regra de projeto) — seguem pelo ramal do esgoto e caem na caixa de inspeção depois da caixa de gordura", [], null));
var Zc = tc(Qc, []), _c = {};
Zc.verificacao.itens.forEach(function (id) { _c[id.texto] = (_c[id.texto] || 0) + 1; });
var $c = Zc.verificacao.rede.conexoes.length;
function ad(id, jd) {
return { estrategia: id, nome: R(id, Tc).nome, motivo: jd.erro, texto: jd.erro, elementos: r(jd.elementos), acao: jd.acao || null };
}
var bd = false;
function cd() {
if (Qc.parametros && Qc.parametros.ramalBaixo === false) return null;
var id = {}, jd = [], kd = [];
Wc.aparelhos.forEach(function (pd) { pd.conectores.forEach(function (qd) { if (qd.sistema !== "agua_fria") return; var rd = Wc.grupos.filter(function (td) { return String(td.id) === String(pd.grupo); })[0], sd = y(qd.y - s(rd && rd.piso, 0)); kd.push(sd); if (sd < aa.min - v || sd > aa.max + v) return; if (!id[sd]) { id[sd] = 0; jd.push(sd); } id[sd]++; }); });
jd.sort(function (pd, qd) { return id[qd] - id[pd] || Math.abs(pd - aa.usual) - Math.abs(qd - aa.usual); });
var ld = jd.length ? jd[0] : aa.usual;
function md(pd) { return kd.every(function (qd) { var rd = Math.abs(qd - pd); return rd < v * 10 || rd > aa.degrau - v; }); }
bd = !md(Sc.alturaRamalAF);
if (!md(ld)) for (var nd = 1, od; (od = y(ld - 0.05 * nd)) >= aa.min - v; nd++) if (md(od)) { ld = od; break; }
return ld < Sc.alturaRamalAF - Sc.margemNo * 2 ? ld : null;
}
function dd(id) {
if (id !== "forro" || Sc.parcial || (Qc.parametros && Qc.parametros.aguaNaParede === false)) return ed(id);
var jd = Xc.length, kd = Yc.length;
Sc.aguaNaParede = true; try { ed(id); } finally { delete Sc.aguaNaParede; Tc = Sc; }
if (Xc.length > jd) return;
Yc.length = kd; ed(id);
}
function ed(id) {
var jd = (id === "parede" || Sc.aguaNaParede) && !Sc.parcial ? cd() : null, kd = Xc.length, ld = Yc.length;
Sc.alturaRG = Sc.alturaRamalAF; Tc = Sc; fd(id);
if (Xc.length === kd && Yc.slice(ld).some(function (qd) { return /^água fria/.test(String(qd.motivo || "")); })) {
var md = Yc.slice(ld); Yc.length = ld; Tc = u(Sc); Tc.ordemFixa = true;
try { fd(id); } finally { Tc = Sc; }
if (Xc.length === kd) { Yc.length = ld; md.forEach(function (qd) { Yc.push(qd); }); }
}
if (jd == null) return;
var nd = Xc.slice(kd)[0], od = Yc.slice(ld); Xc.length = kd; Yc.length = ld;
Tc = u(Sc); Tc.alturaRamalAF = jd; Tc.eixoRamalAF = true;
try { fd(id); } finally { Tc = Sc; }
var pd = Xc.slice(kd)[0]; Xc.length = kd; if (pd) Yc.length = ld;
if (pd && (!nd || bd || pd.custo < nd.custo - v)) { if (nd) pd.justificativa.push("ramal baixo, a " + B(jd) + " m do piso: " + pd.conexoes + " conexões contra " + nd.conexoes + " com o ramal a " + B(Sc.alturaRamalAF) + " m"); Xc.push(pd); }
else if (nd) { Yc.length = ld; Xc.push(nd); }
else { Yc.length = ld; od.forEach(function (qd) { Yc.push(qd); }); }
}
function fd(id) {
var jd = Ja(Qc.obstaculos, Tc);
var kd = { aparelhos: u(Wc.aparelhos), pecas: u(Wc.pecas), grupos: u(Wc.grupos), caixasGordura: u(Wc.caixasGordura) };
var ld = lc(id, Qc, kd, Tc, jd, Vc);
if (ld.erro) {
var md = ad(id, ld);
if (!Tc.atravessarViga && r((Qc.obstaculos || {}).vigas).length) {
var nd = u(Tc); nd.atravessarViga = true;
var od = lc(id, Qc, { aparelhos: u(Wc.aparelhos), pecas: u(Wc.pecas), grupos: u(Wc.grupos), caixasGordura: u(Wc.caixasGordura) }, nd, Ja(Qc.obstaculos, nd), Vc);
var pd = !od.erro && !r(od.violacoes).length && od.idsCruz && od.idsCruz.viga ? od.idsCruz.viga : [];
if (pd.length) {
md.texto = md.motivo = ld.erro + " — fecha se furar a viga " + pd.join(", ") + " (com o aval do estrutural)";
md.elementos = pd.slice(); md.acao = { tipo: "permitirFuroViga", ids: pd.slice(), parametros: { atravessarViga: true } };
}
}
Yc.push(md); return;
}
if (ld.colisoes.length) {
var qd = mc([].concat.apply([], ld.colisoes.map(function (Jd) { return [Jd.a, Jd.b]; }))), rd = ld.colisoes.every(function (Jd) { return Jd.familia; });
Yc.push(ad(id, E((rd ? "tubo atravessando louça/equipamento (" : "colisão física entre tubos de sistemas diferentes (") + ld.colisoes.map(function (Jd) { return Jd.a + " × " + Jd.b; }).join("; ") + ")", qd,
rd ? { tipo: "ajustar", ids: qd.slice() } : { tipo: "parametro", campo: "afastamento", sugerido: y(Tc.afastamento * 2) }))); return;
}
if (ld.violacoes && ld.violacoes.length) {
var sd = ld.violacoes[0], td = mc([].concat.apply([], ld.violacoes.map(function (Jd) { return Jd.ids; })).concat(ld.violacoes.map(function (Jd) { return Jd.obstaculo; }).filter(Boolean)));
var ud = ad(id, E("critério de projetista — " + ld.violacoes.slice(0, 2).map(function (Jd) { return Jd.titulo + ": " + Jd.texto; }).join(" · ") + (ld.violacoes.length > 2 ? " (+" + (ld.violacoes.length - 2) + ")" : ""), td,
{ tipo: "criterio", regra: sd.regra, ids: td.slice(), texto: sd.corrigir && sd.corrigir.texto, opcoes: Na[sd.regra.split(".")[0]] || Na.outro }));
ud.criterios = ld.violacoes; Yc.push(ud); return;
}
var vd = []; r(Qc.aparelhos).forEach(function (Jd) { r(Jd.conectores).forEach(function (Kd) { vd.push({ x: s(Kd.x, 0), y: s(Kd.y, 0), z: s(Kd.z, 0) }); if (Kd.ponta) vd.push({ x: s(Kd.ponta.x, 0), y: s(Kd.ponta.y, 0), z: s(Kd.ponta.z, 0) }); }); });
r(Qc.pecas).forEach(function (Jd) { vd.push({ x: s(Jd.x, 0), y: s(Jd.y, 0), z: s(Jd.z, 0) }); });
r(Qc.caixasGordura).forEach(function (Jd) { r(Jd.conectores).forEach(function (Kd) { vd.push({ x: s(Kd.x, 0), y: s(Kd.y, 0), z: s(Kd.z, 0) }); }); });
var wd = oc(ld.ops, Qc.obstaculos, Tc, vd);
if (wd.deslocados.length) ld.ops = wd.ops;
wd.pendencias.forEach(function (Jd) { ld.pendencias.push(H(Jd.regra, Jd.texto, Jd.elementos, null)); });
var xd = tc(Qc, ld.ops), yd = ld.avisos.slice().concat(wd.avisos), zd = {};
if (xd.recusadas.length) { Yc.push(ad(id, E("o modelador recusou " + xd.recusadas.length + " operação(ões): " + xd.recusadas.map(function (Jd, Kd) { return Jd + (xd.motivos[Kd] ? " (" + xd.motivos[Kd] + ")" : ""); }).join("; "), xd.recusadas, { tipo: "ajustar", ids: xd.recusadas.slice() }))); return; }
var Ad = r(Qc.obstaculos && Qc.obstaculos.telhados), Bd = [];
if (Ad.length) r(ld.ops).forEach(function (Jd) {
if (!Jd || Jd.op !== "trecho" || !Jd.p1 || !Jd.p2) return;
var Kd = Lc(Ad, Jd.p1, Jd.p2, s(Jd.dn, 0) / 2000, 0);
if (Kd) Bd.push({ id: String(Jd.id), telhado: Kd.id, onde: Kd.onde, y: Kd.y });
});
if (Bd.length) { Yc.push(ad(id, E("tubo sobre o telhado — " + Bd.slice(0, 2).map(function (Jd) { return Jd.id + " passa a " + B(Jd.onde.y) + " m onde a face de baixo do telhado " + Jd.telhado + " está a " + B(Jd.y) + " m"; }).join(" · ") + (Bd.length > 2 ? " (+" + (Bd.length - 2) + ")" : "") + ". A horizontal corre abaixo da cobertura (sobre a laje, ou no entreforro) e desce embutida na parede", Bd.map(function (Jd) { return Jd.id; }), { tipo: "ajustar", ids: Bd.map(function (Jd) { return Jd.id; }) }))); return; }
xd.verificacao.itens.forEach(function (Jd) {
if (_c[Jd.texto] && (zd[Jd.texto] = (zd[Jd.texto] || 0) + 1) <= _c[Jd.texto]) return;
var Kd = Jd.x == null ? [] : [K(Jd.x, Jd.y, Jd.z)];
var Ld = Jd.tipo === "ponta" && ld.contatos.some(function (Md) { return Math.abs(Md.x - Jd.x) < Ua * Hc && Math.abs(Md.z - Jd.z) < Ua * Hc; });
if (Ld) { yd.push(D("ligação da ventilação no ramal de esgoto em " + J(Jd.x, Jd.z) + ": o modelador não liga sistemas diferentes (aparece como ponta solta) — é a junção de ventilação", r(Jd.ids).concat(Kd), { tipo: "orcarAParte", item: "junção 45° esgoto × ventilação", ids: r(Jd.ids).slice() })); return; }
yd.push(D("[" + Jd.rotuloTipo + "] " + Jd.texto, r(Jd.ids).concat(Kd), r(Jd.ids).length ? { tipo: "ajustar", ids: r(Jd.ids).slice() } : null));
});
var Cd = xd.verificacao.rede.conexoes.length - $c;
var Dd = Tc.pesos, Ed = ld.criterios ? ld.criterios.custoMotor : 0, Fd = ld.comprimento + Dd.conexao * Cd + Dd.parede * ld.cruz.parede + Dd.laje * ld.furosLaje + Dd.viga * ld.cruz.viga + Dd.interferencia * ld.interferencias + Dd.criterio * Ed + $ * s(ld.batidas, 0);
var Gd = [R(id, Tc).nome + ": " + R(id, Tc).texto + "."].concat(ld.justificativa);
Gd.push("custo " + B(Fd) + " m equivalentes = " + B(ld.comprimento) + " m de tubo + " + Cd + " conexões × " + B(Dd.conexao) +
(ld.cruz.parede ? " + " + ld.cruz.parede + " travessias de parede × " + B(Dd.parede) : "") + (ld.furosLaje ? " + " + ld.furosLaje + " furos de laje × " + B(Dd.laje) : "") +
(ld.cruz.viga ? " + " + ld.cruz.viga + " furos de viga × " + B(Dd.viga) : "") + (ld.interferencias ? " + " + ld.interferencias + " interferências × " + B(Dd.interferencia) : "") + (ld.batidas ? " + " + ld.batidas + " cruzamentos com tubo que já está no modelo × " + B($) : "") +
(Ed ? " + " + B(Ed) + " m de critério de projetista × " + B(Dd.criterio) : ""));
if (ld.criterios) Gd.push(q().resumo(ld.criterios) + (ld.criterios.apontamentos.length ? " " + mc(ld.criterios.apontamentos.map(function (Jd) { return Jd.titulo; })).join("; ") + "." : ""));
if (Tc.assumidos.length) Gd.push("assumido (informe o do projeto): " + Tc.assumidos.filter(function (Jd) { return Da[Jd]; }).map(function (Jd) { return Da[Jd] + " " + B(Tc[Jd]) + (Jd === "maxEstados" ? "" : " m"); }).join("; "));
Xc.push({ estrategia: id, nome: R(id, Tc).nome, ops: ld.ops, comprimento: ld.comprimento, conexoes: Cd,
travessias: { parede: ld.cruz.parede, laje: ld.furosLaje, viga: ld.cruz.viga }, elementosTravessia: u(ld.idsCruz || {}),
custo: y(Fd), justificativa: Gd, avisos: yd.map(function (Jd) { return Jd.texto; }), problemas: yd, pendencias: ld.pendencias,
criterios: ld.criterios ? { nota: ld.criterios.nota, conceito: ld.criterios.conceito, contagem: ld.criterios.contagem, custo: ld.criterios.custoMotor, apontamentos: ld.criterios.apontamentos } : null });
if (Tc.parcial) { var Hd = Xc[Xc.length - 1]; Hd.parcial = true; var Id = "TRAÇADO PARCIAL: nenhuma estratégia fechou o ambiente inteiro — saiu o que tem caminho; o que falhou está nas pendências"; Hd.avisos.unshift(Id); Hd.problemas.unshift(D(Id, [], null)); }
}
if (Wc.aparelhos.length) { if (Tc.rapido) Tc.estrategias.some(function (id) { dd(id); return Xc.length > 0; }); else Tc.estrategias.forEach(dd); }
if (!Xc.length && Wc.aparelhos.length && Tc.tracadoParcial) { Tc.parcial = true; Tc.estrategias.forEach(dd); Tc.parcial = false; }
Xc.sort(function (id, jd) { return id.custo - jd.custo || S.indexOf(id.estrategia) - S.indexOf(jd.estrategia); });
Xc = Xc.slice(0, S.length);
var gd = Xc.length ? Xc[0].custo : 0;
Xc.forEach(function (id, jd) { id.ordem = jd + 1; id.custoRelativo = gd > 0 ? Math.round(id.custo / gd * 100) / 100 : 1; });
var hd = Rc.concat(Uc.pendencias().map(function (id) { var jd = H(id.chave, id.motivo, [], { tipo: "tabela", chave: id.chave }); jd.usadoEm = id.usadoEm; return jd; }));
Xc.forEach(function (id) { id.pendencias.forEach(function (jd) { if (!hd.some(function (kd) { return kd.chave === jd.chave && kd.motivo === jd.motivo; })) hd.push(jd); }); });
Yc.forEach(function (id) { hd.push(H("rota.estrategia." + id.estrategia, id.nome + " descartada: " + id.motivo, id.elementos, id.acao)); });
if (!Xc.length && Wc.aparelhos.length) hd.push(H("rota.sem_opcao", "nenhuma estratégia fechou: veja os motivos em descartadas", [], Yc.filter(function (id) { return id.acao; }).map(function (id) { return id.acao; })[0] || null));
return { versao: 1, fixture: !!Uc.fixture, opcoes: Xc, descartadas: Yc, pendencias: hd, normas: Uc.normas() };
}
var Hc = 10;
function Ic(Qc, Rc, Sc) {
var Tc = false;
for (var Uc = 0, Vc = Sc.length - 1; Uc < Sc.length; Vc = Uc++) {
var Wc = Sc[Uc], Xc = Sc[Vc];
if (((Wc.z > Rc) !== (Xc.z > Rc)) && (Qc < (Xc.x - Wc.x) * (Rc - Wc.z) / (Xc.z - Wc.z) + Wc.x)) Tc = !Tc;
}
return Tc;
}
function Jc(Qc, Rc, Sc) {
var Tc = null;
r(Qc).forEach(function (Uc) {
r(Uc && Uc.planos).forEach(function (Vc) {
if (!r(Vc.poligonos).some(function (Xc) { return Ic(Rc, Sc, Xc); })) return;
var Wc = s(Vc.a, 0) + s(Vc.bx, 0) * Rc + s(Vc.bz, 0) * Sc;
if (!Tc || Wc < Tc.y) Tc = { y: y(Wc), id: String(Uc.id), topo: y(Wc + s(Uc.esp, 0)) };
});
});
return Tc;
}
var Kc = 0.1;
function Lc(Qc, Rc, Sc, Tc, Uc) {
if (!r(Qc).length) return null;
var Vc = Sc.x - Rc.x, Wc = Sc.y - Rc.y, Xc = Sc.z - Rc.z, Yc = Math.sqrt(Vc * Vc + Wc * Wc + Xc * Xc);
if (!(Yc > 0) || Math.abs(Wc) > 0.9 * Yc) return null;
var Zc = Math.max(1, Math.ceil(Yc / Kc)), _c = null;
for (var $c = 0; $c <= Zc && !_c; $c++) {
var ad = $c / Zc, bd = Rc.x + Vc * ad, cd = Rc.y + Wc * ad, dd = Rc.z + Xc * ad, ed = Jc(Qc, bd, dd);
if (ed && cd + s(Tc, 0) > ed.y - s(Uc, 0) + v) _c = { id: ed.id, y: ed.y, onde: { x: y(bd), y: y(cd), z: y(dd) } };
}
return _c;
}
function Mc(Qc) { return !!(Qc && Qc.faseDemolida && String(Qc.faseDemolida) !== "Nenhum"); }
function Nc(Qc, Rc, Sc) {
var Tc = { paredes: [], aberturas: [], vigas: [], pilares: [], lajes: [], familias: [], ambientes: [], divisas: [], telhados: [], baldrames: [] }, Uc = {}, Vc = {};
r(Qc && Qc.fundacoes).forEach(function (_c) {
if (!_c || _c.tipoFundacao !== "baldrame" || _c.ok === false || Mc(_c)) return;
var $c = Number(_c.x), ad = Number(_c.z), bd = Number(_c.x1), cd = Number(_c.z1);
if (!isFinite($c) || !isFinite(ad) || !isFinite(bd) || !isFinite(cd)) return;
Tc.baldrames.push({ id: String(_c.id), p1: { x: $c, z: ad }, p2: { x: bd, z: cd }, largura: s(_c.largura, 0) });
});
r(Qc && Qc.telhados).forEach(function (_c) {
if (!_c || !_c.ok && !r(_c.aguasCalc).length) return;
var $c = [];
r(_c.aguasCalc).forEach(function (ad) {
if (!ad || !ad.plano) return;
$c.push({ a: s(ad.plano.a, 0), bx: s(ad.plano.bx, 0), bz: s(ad.plano.bz, 0), poligonos: r(ad.pecas).map(function (bd) { return r(bd.pts).map(function (cd) { return { x: s(cd.x, 0), z: s(cd.z, 0) }; }); }).filter(function (bd) { return bd.length >= gb; }) });
});
if ($c.length) Tc.telhados.push({ id: String(_c.id), esp: s(_c.espessura, 0), planos: $c });
});
r(Qc && Qc.familias).forEach(function (_c) { if (_c && _c.id != null) Vc[String(_c.id)] = _c; });
r(Qc && Qc.caixas).forEach(function (_c) {
if (!_c || _c.id == null || Mc(_c)) return;
var $c = Math.cos(s(_c.rotY, 0)), ad = Math.sin(s(_c.rotY, 0)), bd = s(_c.comprimento, 0) / 2;
var cd = { x: _c.cx - bd * $c, z: _c.cz + bd * ad }, dd = { x: _c.cx + bd * $c, z: _c.cz - bd * ad }, ed = s(_c.altura, 0);
if (_c.tipo === "parede" && !_c.shaft) {
var fd = { id: _c.id, p1: cd, p2: dd, espessura: _c.espessura, base: _c.cy - ed / 2, altura: ed }; if (_c.tipoParede) fd.tipoParede = _c.tipoParede; Tc.paredes.push(fd); Uc[_c.id] = { c: _c, cs: $c, sn: ad }; }
else if (_c.tipo === "viga") { var gd = { id: _c.id, p1: cd, p2: dd, largura: _c.espessura, altura: ed, topo: _c.cy + ed / 2 }; if (m(_c)) gd.cinta = true; Tc.vigas.push(gd);
if (l(_c)) Tc.baldrames.push({ id: String(_c.id), p1: cd, p2: dd, largura: s(_c.espessura, 0) }); }
else if (_c.tipo === "pilar") Tc.pilares.push({ id: _c.id, x: _c.cx, z: _c.cz, largura: _c.comprimento, profundidade: _c.espessura, rotY: _c.rotY, base: _c.cy - ed / 2, altura: ed });
else if (_c.tipo === "laje") {
var hd = s(_c.espessura, 0) / 2, id = [], jd = [];
[[-bd, -hd], [bd, -hd], [bd, hd], [-bd, hd]].forEach(function (kd) { id.push(_c.cx + kd[0] * $c + kd[1] * ad); jd.push(_c.cz - kd[0] * ad + kd[1] * $c); });
Tc.lajes.push({ id: _c.id, x0: Math.min.apply(null, id), x1: Math.max.apply(null, id), z0: Math.min.apply(null, jd), z1: Math.max.apply(null, jd), topo: _c.cy + ed / 2, espessura: ed, tipoPiso: _c.tipoPiso || null });
}
});
var Wc = Tc.lajes.filter(function (_c) { return s(_c.espessura, 0) > Ka; }), Xc = Wc.length ? Math.min.apply(null, Wc.map(function (_c) { return _c.topo; })) : x;
Tc.lajes = Tc.lajes.filter(function (_c) {
var $c = _c.tipoPiso === "contrapiso" || _c.tipoPiso === "radier" || _c.tipoPiso === "laje" ? _c.tipoPiso : (_c.topo <= Xc + 1 + v && _c.topo <= 1 + v ? "contrapiso" : "laje");
_c.tipoPiso = $c; return $c !== "contrapiso";
});
if (typeof Rc === "function" && c().volumesFamilias) Tc.familias = c().volumesFamilias(Qc, Rc);
if (Sc && Sc.leve) return Tc;
r(Qc && Qc.ambientes).forEach(function (_c) {
var $c = _c && _c.calc, ad = r($c && $c.contorno); if (ad.length < gb) return;
Tc.ambientes.push({ id: _c.id, nome: t(_c.nome) || t($c.numeroAuto) || String(_c.id), contorno: ad.map(function (bd) { return { x: s(bd.x, 0), z: s(bd.z, 0) }; }), base: s($c.base, 0), topo: s($c.topo, x) });
});
r(Qc && Qc.terreno && Qc.terreno.divisas).forEach(function (_c) { if (_c && _c.ok !== false && r(_c.contorno).length >= gb) Tc.divisas.push({ id: _c.id, contorno: _c.contorno.map(function ($c) { return { x: s($c.x, 0), z: s($c.z, 0) }; }) }); });
var Yc = b("BimEdit", "./bimedit.js");
if (Yc && Yc.vaosDasParedes && typeof Rc === "function") {
var Zc = Yc.vaosDasParedes(Qc, Rc);
Object.keys(Zc).forEach(function (_c) {
var $c = Uc[_c]; if (!$c) return;
var ad = $c.c, bd = ad.cy - s(ad.altura, 0) / 2;
r(Zc[_c].aceitos).forEach(function (cd) {
var dd = !!(Vc[String(cd.id)] && Vc[String(cd.id)].famId === "hid-hidrometro");
var ed = { id: cd.id, tipo: cd.y0 <= v ? "porta" : "janela", espessura: ad.espessura,
p1: { x: ad.cx + cd.x0 * $c.cs, z: ad.cz - cd.x0 * $c.sn }, p2: { x: ad.cx + cd.x1 * $c.cs, z: ad.cz - cd.x1 * $c.sn }, y0: bd + cd.y0, y1: bd + cd.y1 };
var fd = Vc[String(cd.id)];
if (ed.tipo === "porta" && fd) {
var gd = null; try { gd = Rc(fd.famId, fd.tipoId, fd.inst || {}); } catch (pd) { gd = null; }
var hd = (gd && gd.valores) || {}, id = s(hd.Largura, NaN), jd = s(hd.Batente, 0), kd = s(hd.Lado_folha, NaN), ld = s(fd.rotY, 0);
if (isFinite(id) && isFinite(kd)) {
var md = { x: Math.cos(ld), z: -Math.sin(ld) }, nd = { x: Math.sin(ld), z: Math.cos(ld) }, od = -(id / 2 + jd);
ed.largura = y(id); ed.dobradica = { x: y(s(fd.x, 0) + md.x * od), z: y(s(fd.z, 0) + md.z * od) };
ed.folha = { x: y(-md.x), z: y(-md.z) }; ed.lado = { x: y(nd.x * kd), z: y(nd.z * kd) };
}
}
if (dd) ed.hidrometro = String(cd.id);
Tc.aberturas.push(ed);
});
});
}
return Tc;
}
function Oc(Qc, Rc, Sc) {
Sc = Sc || {};
var Tc = c(), Uc = b("HidAF", "./hidaf.js"), Vc = {}, Wc = [];
var Xc = b("HidComplementos", "./hidcomplementos.js"), Yc = {};
if (Xc) r(Qc && Qc.familias).forEach(function (gd) { if (Xc.ehComplemento(gd.famId)) Yc[String(gd.id)] = 1; });
Tc.conectoresDoEstado(Qc, Rc).forEach(function (gd) {
if (Yc[String(gd.famInst)]) return;
if (!Vc[gd.famInst]) { Vc[gd.famInst] = []; Wc.push(gd.famInst); }
Vc[gd.famInst].push({ id: Tc.cidDoPonto(gd.id) || gd.sistema, sistema: gd.sistema, dn: gd.dn, x: gd.x, y: gd.y, z: gd.z, parede: gd.parede || null });
});
var Zc = {}, _c = {}, $c = {}; r(Qc && Qc.familias).forEach(function (gd) { Zc[gd.id] = gd.famId; _c[gd.id] = gd.inst; $c[gd.id] = gd.tipoId; });
var ad = Sc.aparelhos || {}, bd = Sc.grupoDe || {}, cd = b("HidES", "./hides.js");
var dd = Wc.filter(function (gd) { return Zc[gd] === ga; }).map(function (gd) { return { id: String(gd), grupo: bd[gd] != null ? bd[gd] : null, conectores: Vc[gd] }; });
Wc = Wc.filter(function (gd) { return Zc[gd] !== ga; });
var ed = Wc.map(function (gd) {
var hd = ad[gd] || (Uc && Uc.aparelhoDaFamilia ? Uc.aparelhoDaFamilia(Zc[gd], $c[gd], (_c[gd] || {}).Uso) : null) || "";
var id = hd === "mictorio" && cd && cd.mictorioDe ? cd.mictorioDe(_c[gd]).aparelho : null;
return { id: String(gd), aparelho: hd, aparelhoEs: id, saidaEsgoto: g(_c[gd]), grupo: bd[gd] != null ? bd[gd] : null, conectores: Vc[gd] };
}).filter(function (gd) { return !Sc.so || Sc.so.indexOf(gd.id) >= 0; });
var fd = r(Qc && Qc.instalacoes && Qc.instalacoes.pecas).filter(function (gd) { return gd.sistema === "esgoto" && ca[gd.peca] || gd.peca === "ralo_seco" || gd.peca === "espera_maquina"; })
.map(function (gd) { return { id: gd.id, peca: gd.peca, sistema: gd.sistema, dn: gd.dn, x: gd.x, y: gd.y, z: gd.z, grupo: bd[gd.id] != null ? bd[gd.id] : null }; });
return { aparelhos: ed, pecas: fd, caixasGordura: dd, obstaculos: Nc(Qc, Rc), destinos: Sc.destinos || {}, grupos: Sc.grupos || [],
piso: Sc.piso, parametros: Sc.parametros || {}, opsModelo: Sc.opsModelo };
}
var Pc = {
VERSAO: 1, GEO: N, PESOS: O, ESTRATEGIAS: P, ORDEM: S,
BACIA: ba, RECEPTOR: ca, PARA_CAIXA: ea, SIFAO_PROPRIO: ja,
CHAVE_SAIDA_ES: d, SAIDA_CURVA: e, SAIDA_JOELHO: f, saidaEsgoto: g, pernaJoelho: i, opcoesSaida: h,
propor: Ec, memoria: Dc, usoMemoria: function () { return Cc(Ac); }, validar: tc, obstaculosDoBim: Nc, demolida: Mc, entradaDoModelo: Oc,
NUNCA_NA_GORDURA: ia, ehCinta: m, cintaPassa: o, shaftNoCanto: nc, shaftsDaCinta: oc, LIMITE_DN_CINTA_MM: k,
telhadoAbaixoDe: Jc, tuboSobreTelhado: Lc,
tocoNoPontoFixo: jc, ligacaoDoProprioAparelho: ic,
_int: { frenteRegistro: cc, juncaoDoPe: Rb, uniaoCubas: Ub, saidaDaCaixa: Sb, Arvore: ob, Mundo: qb, LAJE_MIN: Ka, FOLGA_CRUZA: Ra, contextoRota: sb, aEstrela: lb, Grade: Wa, eixo: Pa, corta: Aa, retSeg: va, retCentro: wa, segSeg3: ua, chanfrar: Jb, normObstaculos: Ja, parametros: Ca }
};
a.HidRota = Pc;
if (typeof module !== "undefined" && module.exports) module.exports = Pc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
