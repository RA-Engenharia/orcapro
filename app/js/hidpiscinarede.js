/*RA:3c5f245fed2622a096831a7b70b57d04:59bc8e428f39221e7125a370def9d3ae*/
(function (a) {
"use strict";
function b(W, X) { if (a[W]) return a[W]; if (typeof require === "function") { try { return require(X); } catch (Y) {} } return null; }
function c() { return b("HidPiscina", "./hidpiscina.js"); }
function d() { return b("HidRota", "./hidrota.js"); }
function e() { return b("BimEdit", "./bimedit.js"); }
function f() { return b("HidNormas", "./hidnormas.js"); }
function g() { return b("HidPiscinaFam", "./hidpiscinafam.js"); }
function h() { return b("BimInst", "./biminst.js"); }
(function () { var W = b("BimInstPiscina", "./biminstpiscina.js"); if (W && W.registrar) W.registrar(); })();
function i(W) { return Array.isArray(W) ? W : []; }
function j(W, X) { if (W === null || W === undefined || W === "") return X; var Y = Number(W); return isFinite(Y) ? Y : X; }
function k(W) { return W == null ? W : JSON.parse(JSON.stringify(W)); }
var l = 10000;
function m(W) { return Math.round(W * l) / l; }
function n(W) { return W == null || !isFinite(W) ? "—" : (Math.round(W * 100) / 100).toFixed(2).replace(".", ","); }
var o = 1e-6;
function p(W, X) { var Y = W.x - X.x, Z = W.z - X.z; return Math.sqrt(Y * Y + Z * Z); }
function q(W, X, Y) { return { x: W.x + X.x * Y, z: W.z + X.z * Y }; }
var r = {
paredePiscina: 0.20,
afastTubo: 0.20,
recobrimento: 0.40,
abaixoCoadeira: 0.10,
camadaRetorno: 0.12,
passo: 0.10,
margemGrade: 2.5,
afastCasa: 1.0,
espacoEquip: 0.30,
margemCasa: 0.30,
faixaBarrilete: 0.45,
circulacao: 0.60,
folgaTopo: 0.40,
afogamento: 0.30,
espCasa: 0.12,
passoSlot: 0.15,
recuoRalo: 0.80,
folgaRalos: 0.10,
profHidro: 0.40,
profSuccaoHidro: 0.60,
profRefletor: 0.50,
espacoHidro: 0.40,
espacoDisp: 0.50,
bordaAcionador: 0.30,
trechoDerivacao: 0.45,
folgaLivre: 0.05,
afastDescarte: 0.50,
folgaCaixa: 0.15,
saidaCaixa: 1.0,
dnSaidaCaixa: 100,
recuoPoco: 0.15,
folgaTetoDreno: 0.10,
foraDreno: 0.30,
dnDrenagem: 32,
dnReposicao: 25,
afastEspera: 0.30,
custoLaje: 3,
custoCurva: 0.3,
custoCruzar: 6,
maxEstados: 400000
};
function s(W, X) { var Y = W && W.geo; return Y && Y[X] != null && isFinite(Number(Y[X])) ? Number(Y[X]) : r[X]; }
function t(W, X, Y, Z, _, $) { return { cx: W, cz: X, ux: Y, uz: Z, hl: _, hw: $ }; }
function u(W, X, Y, Z) { var _ = X - W.cx, $ = Y - W.cz, aa = _ * W.ux + $ * W.uz, ba = -_ * W.uz + $ * W.ux; return Math.abs(aa) <= W.hl + Z + o && Math.abs(ba) <= W.hw + Z + o; }
function v(W, X, Y) { var Z = Y.x - X.x, _ = Y.z - X.z, $ = Z * Z + _ * _, aa = $ > 0 ? ((W.x - X.x) * Z + (W.z - X.z) * _) / $ : 0; aa = Math.max(0, Math.min(1, aa)); return p(W, { x: X.x + Z * aa, z: X.z + _ * aa }); }
function w(W, X) { var Y = Infinity; for (var Z = 0; Z < W.length; Z++) Y = Math.min(Y, v(X, W[Z], W[(Z + 1) % W.length])); return Y; }
function x(W) { return c().catalogo(W); }
function y(W) { return c().deConexao(W); }
function z(W) { return W == null || !isFinite(Number(W)) ? null : Number(W) / 1000; }
function A(W) { return W ? W.fabricante + " " + W.codigo : ""; }
var B = 0.005;
function C(W, X) {
var Y = c(), Z = f(), _ = X.ctx, $ = X.D || {}, aa = function (Ea, Fa, Ga) { return Y._int.param(_, Ea, Fa, Ga); };
function ba(Ea, Fa, Ga, Ha, Ia, Ja, Ka, La) { W.verificacoes.push({ id: Ea, nome: Fa, valor: Ga, limite: Ha, unidade: Ia || "", ok: Ja, status: Ja === true ? "atende" : (Ja === false ? "nao_atende" : "pendente"), fonte: Ka || "", obs: La || "" }); }
var ca = function (Ea) { return X.disps.filter(function (Fa) { return Fa.tipo === Ea; }); };
var da = ca("retorno"), ea = ca("coadeira"), fa = ca("aspiracao");
if ($.retornos != null) ba("pisc.retornos.numero", "Bocais de retorno lançados", da.length, "≥ " + $.retornos + " (1 a cada 50 m² ou 50 m³, o maior; mínimo 2)", "un", da.length >= $.retornos, Y.fonteTxt("pisc.bocal_retorno"));
var ga = aa("pisc.bocal_retorno", "profundidade_min_abaixo_na_m", "retornos");
if (da.length && ga != null) {
var ha = da.filter(function (Ea) { return X.yA - Ea.y < ga - B; }), ia = X.g.profRasa;
var ja = ia == null || ia > ga + B;
ba("pisc.retornos.profundidade", "Retornos abaixo do nível da água", n(Math.min.apply(null, da.map(function (Ea) { return X.yA - Ea.y; }))), "≥ " + n(ga), "m", ha.length ? (ja ? false : null) : true, Y.fonteTxt("pisc.bocal_retorno"), ja ? "" : "o tanque não tem altura para os 0,30 m em toda parte (a norma admite: 'quando a altura permitir')");
}
if ($.coadeiras != null) ba("pisc.coadeiras.numero", "Coadeiras lançadas", ea.length, "≥ " + $.coadeiras + " (1 a cada 25 m² ou 50 m² pela tipologia)", "un", ea.length >= $.coadeiras, Y.fonteTxt("pisc.coadeira") + "; " + Y.fonteTxt("pisc.tipologia_coluna"));
var ka = aa("pisc.bocal_aspiracao", "profundidade_min_m", "aspiração"), la = aa("pisc.bocal_aspiracao", "profundidade_max_m", "aspiração");
if (fa.length && ka != null && la != null) {
var ma = fa.filter(function (Ea) { var Fa = X.yA - Ea.y; return Fa < ka - B || Fa > la + B; });
ba("pisc.aspiracao.profundidade", "Dispositivos de aspiração abaixo do nível da água", fa.map(function (Ea) { return n(X.yA - Ea.y); }).join("; "), n(ka) + " a " + n(la), "m", !ma.length, Y.fonteTxt("pisc.bocal_aspiracao"));
}
var na = aa("pisc.succao_seguranca", "distancia_drenos_min_m", "ralos de fundo"), oa = $.succao || "dois_drenos", pa = null, qa = "";
var ra = X.ralos.length === 2 ? Math.sqrt(Math.pow(X.ralos[0].x - X.ralos[1].x, 2) + Math.pow(X.ralos[0].z - X.ralos[1].z, 2)) : null;
if (oa === "dois_drenos") { pa = X.ralos.length >= 2 && ra != null && ra >= na - B; qa = "opção a): " + X.ralos.length + " drenos com grelha antiaprisionamento, interligados por tê no meio"; }
else if (oa === "coadeiras") { var sa = aa("pisc.succao_seguranca", "coadeiras_min_so_coadeira", "sucção só por coadeira"); pa = !X.ralos.length && ea.length >= sa; qa = "opção b): só coadeiras (" + ea.length + ", mínimo " + sa + ")"; }
else if (oa === "grelha_nao_bloqueavel") { pa = null; qa = "opção d): 1 dreno com grelha NÃO bloqueável ≥ " + n(aa("pisc.succao_seguranca", "grelha_nao_bloqueavel_lado1_m", "grelha")) + " × " + n(aa("pisc.succao_seguranca", "grelha_nao_bloqueavel_lado2_m", "grelha")) + " m — conferir o produto"; }
else { pa = null; qa = "opção c): 1 dreno com tanque intermediário de sucção indireta — projetar o tanque"; }
ba("pisc.succao_segura", "Sucção segura (antiaprisionamento)", qa, "uma das opções a) a d)", "", pa, Y.fonteTxt("pisc.succao_seguranca"));
if (oa === "dois_drenos" && na != null) ba("pisc.drenos.distancia", "Distância entre os drenos de fundo (centro a centro)", ra != null ? n(ra) : "—", "≥ " + n(na), "m", ra != null ? ra >= na - B : false, Y.fonteTxt("pisc.succao_seguranca"));
var ta = aa("pisc.esgoto_separacao", "minimo_m", "descarte"), ua = aa("pisc.esgoto_separacao", "fator_diametro", "descarte");
if (ta != null && ua != null) {
var va = Math.max(ta, ua * X.deR / 1000), wa = X.caixa;
ba("pisc.separacao.esgoto", "Descarte do filtro e drenagem: separação livre até o transbordamento da caixa receptora", wa ? n(wa.livre) : "na obra", "≥ " + n(va) + " (máx(" + ua + " × D; " + n(ta) + "))", "m", wa ? wa.livre >= va - B : null, Y.fonteTxt("pisc.esgoto_separacao"),
wa ? "chegadas abertas acima do topo da caixa receptora (" + wa.id + "), saída para a rede " + (wa.destino === "esgoto" ? "de esgoto" : "pluvial") : "a caixa receptora não está no modelo: conferir na execução");
}
var xa = aa("pisc.abastecimento_separacao", "minimo_m", "abastecimento"), ya = aa("pisc.abastecimento_separacao", "fator_diametro", "abastecimento");
if (xa != null && ya != null) {
var za = X.repos, Aa = za ? Math.max(xa, ya * za.dn / 1000) : null;
ba("pisc.separacao.abastecimento", "Reposição pela rede potável: separação livre até o transbordamento (a borda)", za ? n(za.livre) : "na obra", za ? "≥ " + n(Aa) + " (máx(" + ya + " × D; " + n(xa) + "))" : "≥ máx(" + ya + " × D; " + n(xa) + ")", "m", za ? za.livre >= Aa - B : null, Y.fonteTxt("pisc.abastecimento_separacao"),
za ? "bica de reposição " + za.id + " com a boca acima da borda" : "o ponto de reposição não foi lançado: executar com a descarga livre");
}
if (X.tubos) {
var ma = X.tubos.filter(function (Ea) { return Ea.sis === "pisc_succao" || (Ea.sis === "pisc_hidro" && /hidroS/.test(Ea.linha)); });
var Ba = -Infinity, Ca = 0;
ma.forEach(function (Ea) { [Ea.a, Ea.b].forEach(function (Fa) { if (X.naCasa && X.naCasa(Fa)) return; if (X.dispCon && X.dispCon[m(Fa.x) + "|" + m(Fa.y) + "|" + m(Fa.z)]) return; Ba = Math.max(Ba, Fa.y); if (Fa.y > X.yA + B) Ca++; }); });
if (ma.length) ba("pisc.succao.ponto_alto", "Sucção sem ponto alto acima do nível da água (fora da casa de máquinas)", n(X.yA - Ba), "≥ 0 (abaixo do nível)", "m", !Ca, "critério conservador da RA (a NBR 10339 não fixa a declividade da recirculação)", "tubos em nível na vala, abaixo da saída das coadeiras; a declividade de execução, se houver, sempre caindo para a casa de máquinas");
}
var Da = X.dim.exigencias || {};
ba("pisc.medidor_vazao", "Medidor de vazão no retorno", Da.medidorVazao ? "exigido" : "não exigido", Da.medidorVazao ? "instalar" : "—", "", Da.medidorVazao ? null : true, Y.fonteTxt("pisc.acessorios_obrigatorios") + "; " + Y.fonteTxt("pisc.tipologia_coluna"), Da.medidorVazao ? "lançar o medidor no retorno, depois do filtro" : "a NOTA de 5.4.4.15 dispensa nas residenciais privativas e coletivas");
ba("pisc.visor_lavagem", "Visor de lavagem na tubulação de esgoto do filtro", "visor na saída de descarte", "exigido", "", true, Y.fonteTxt("pisc.acessorios_obrigatorios"), "a família do filtro tem o visor na boca de descarte");
ba("pisc.bomba_reserva", "Bomba reserva", Da.bombaReserva ? "exigida" : "não exigida", Da.bombaReserva ? "instalar" : "—", "", Da.bombaReserva ? null : true, Y.fonteTxt("pisc.tipologia_coluna"), Da.bombaReserva ? "lançar a bomba reserva em paralelo, com registros" : "5.4.4.6.2 d) NOTA 1: não se aplica às residenciais privativas e coletivas");
}
function D(W, X, Y) {
W.verificacoes.filter(function (Z) { return Z.status === "nao_atende" && !/^pisc\.(npsh|autoescorva|bomba)/.test(Z.id); }).forEach(function (Z) {
var _ = [];
if (Z.id === "pisc.temp" && X.aquecimento && X.aquecimento.faixa) _.push({ tipo: "param", campo: "aquecimento.temperatura", valor: m((X.aquecimento.faixa[0] + X.aquecimento.faixa[1]) / 2), texto: "Usar o meio da faixa da norma (" + n((X.aquecimento.faixa[0] + X.aquecimento.faixa[1]) / 2) + " °C)" });
if ((Z.id === "pisc.succao_segura" || Z.id === "pisc.drenos.distancia") && (Y.succao || "dois_drenos") === "dois_drenos") _.push({ tipo: "param", campo: "succao", valor: "coadeiras", texto: "Sucção só pela superfície (opção b: no mínimo 2 coadeiras)" });
if (Z.id === "pisc.succao_segura" && Y.succao === "coadeiras") _.push({ tipo: "param", campo: "succao", valor: "dois_drenos", texto: "Dois drenos de fundo interligados (opção a)" });
W.avisos.push({ texto: Z.nome + " = " + Z.valor + " (limite " + Z.limite + (Z.unidade ? " " + Z.unidade : "") + ") — NÃO ATENDE (" + Z.fonte + ").", acao: _[0] || null, acoes: _ });
});
}
function E(W, X, Y, Z) {
var _ = null; try { _ = W ? W(X, "t-padrao", Y) : null; } catch (aa) { _ = null; }
var $ = _ && _.ok !== false ? i(_.conectores).filter(function (aa) { return aa.id === Z; })[0] : null;
return $ ? { x: m(j($.x, 0)), y: m(j($.y, 0)), z: m(j($.z, 0)) } : null;
}
function F(W, X) { var Y = k(W || {}); Object.keys(X || {}).forEach(function (Z) { Y[Z] = X[Z]; }); Object.keys(Y).forEach(function (Z) { if (Y[Z] == null) delete Y[Z]; }); return Y; }
function G(W, X, Y) {
var Z = F(W.inst, { DN_succao: Y, DN_recalque: Y, Potencia_cv: X ? j(X.norm.potencia_cv, 0) : 0, Produto: X ? A(X) : "a definir", Fonte: X ? X.fonte : "", A_conferir: true });
var _ = X && g() ? g().doProduto("hid-pisc-bomba-aquec", A(X)) : null;
if (_) Object.keys(_.inst).forEach(function ($) { if (/^(Mat_|Aletas$|Caixa_ligacao$|Fonte_forma$)/.test($)) Z[$] = _.inst[$]; });
return Z;
}
function H(W, X, Y) {
var Z = k(Y || {}), _ = g(), $ = _ && X ? _.doProduto(W, X) : null;
if ($) { Object.keys($.inst).forEach(function (aa) { Z[aa] = $.inst[aa]; }); if ($.completo) delete Z.A_conferir; else Z.A_conferir = true; }
if (/^hid-pisc-bomba/.test(W) && _) Z = _.completarBomba(Z);
return { inst: Z, achou: !!$, falta: $ ? $.falta : null };
}
function I(W, X, Y, Z) {
var _ = W.equipamentos || {}, $ = _.filtro, aa = _.bomba, ba = _.bombaHidro, ca = [];
function da(Ha) { var Ia = g() && g().porId(Ha), Ja = {}; i(Ia && Ia.parametros).forEach(function (Ka) { Ja[Ka.nome] = Ka.valor; }); return Ja; }
function ea(Ha, Ia) {
var Ja = Ha && Ha.norm || {}, Ka = { Comprimento: z(Ja.comprimento_mm) || z(Ja.largura_mm && Ja.profundidade_mm ? Math.max(Ja.largura_mm, Ja.profundidade_mm) : null), Largura: z(Ja.largura_mm), Altura: z(Ja.altura_mm) };
Object.keys(Ka).forEach(function (Pa) { if (!Ka[Pa]) delete Ka[Pa]; });
var La = H(Ia, Ha ? A(Ha) : "", Ka), Ma = La.inst, Na = da(Ia);
if (Ia === "hid-pisc-bomba") { if (ja) Ma.DN_succao = ja; if (ka) Ma.DN_recalque = ka; }
var Oa = { C: j(Ma.Comprimento, j(Na.Comprimento, 0)), L: j(Ma.Largura, j(Na.Largura, 0)), H: j(Ma.Altura, j(Na.Altura, 0)), inst: Ma, famId: Ia };
if (!La.achou && (!Ka.Comprimento || !Ka.Largura || !Ka.Altura)) { ca.push("medidas da " + (Ha ? A(Ha) : "motobomba") + " (o catálogo não imprime C×L×A): padrão da família"); Oa.reserva = true; Ma.A_conferir = true; }
else if (La.falta && La.falta.length) ca.push("forma da " + A(Ha) + ": " + La.falta.join(", ") + " pela proporção do desenho (a ficha não imprime)");
Oa.cs = E(Z, Ia, Ma, "succao") || { x: -Oa.C / 2, y: Oa.H / 2, z: 0 };
Oa.cr = E(Z, Ia, Ma, "recalque") || { x: 0, y: Oa.H, z: 0 };
return Oa;
}
var fa = {}; if ($ && $.norm && z($.norm.diametro_mm)) fa.Diametro = z($.norm.diametro_mm); if ($ && $.norm && z($.norm.altura_mm)) fa.Altura = z($.norm.altura_mm);
var ga = H("hid-pisc-filtro", $ ? $.fabricante + " " + $.codigo : "", fa), ha = ga.inst, ia = da("hid-pisc-filtro");
var ja = (W.linhas && W.linhas.succaoGeral || {}).dn, ka = (W.linhas && W.linhas.recalque || {}).dn;
if (ka) ha.DN = ka;
var la = { D: j(ha.Diametro, j(ia.Diametro, 0)), H: j(ha.Altura, j(ia.Altura, 0)), inst: ha };
if (!ga.achou && (!fa.Diametro || !fa.Altura)) { ca.push("medidas do filtro: padrão da família"); la.reserva = true; ha.A_conferir = true; }
la.ce = E(Z, "hid-pisc-filtro", ha, "entrada") || { x: -la.D / 2, y: la.H * 0.8, z: 0 };
la.cs = E(Z, "hid-pisc-filtro", ha, "saida") || { x: la.D / 2, y: la.ce.y, z: 0 };
la.cd = E(Z, "hid-pisc-filtro", ha, "descarte") || { x: 0, y: la.ce.y, z: la.D / 2 };
var ma = ea(aa, "hid-pisc-bomba"), na = ba || (X.hidro && X.hidro.ativo && j(X.hidro.bocais, 0) > 0) ? ea(ba, "hid-pisc-bomba-hidro") : null;
var oa = X.aquecimento && X.aquecimento.tipo === "solar" ? ea(null, "hid-pisc-bomba-aquec") : null;
var pa = s(X, "espacoEquip"), qa = s(X, "margemCasa"), ra = s(X, "faixaBarrilete");
var sa = 0;
["coadeiras", "aspiracoes"].forEach(function (Ha) { sa += j(W.dispositivos[Ha], 0); });
if (j(W.dispositivos.ralosFundo, 0) > 0) sa += 1;
var ta = Math.max(sa, 1) * s(X, "passoSlot") + qa;
var ua = -0;
var va = {}; ua = qa + ta;
va.bomba = ua + ma.C / 2; ua += ma.C + pa;
va.filtro = ua + la.D / 2; ua += la.D + pa;
var wa = X.aquecimento && (X.aquecimento.tipo === "solar" || X.aquecimento.tipo === "bomba_calor");
if (wa) ua += s(X, "trechoDerivacao");
va.retorno = ua; ua += pa;
if (oa) { va.aquec = ua + oa.C / 2; ua += oa.C + pa; }
if (na) { va.hidro = ua + na.C / 2; ua += na.C + pa; }
var xa = ua + qa - pa, ya = Math.max(ma.L, la.D, na ? na.L : 0, oa ? oa.L : 0);
var za = ra + ya + s(X, "circulacao");
var Aa = W.casaMaquinas && W.casaMaquinas.acessoMin;
var Ba = Math.max(Aa || 0, s(X, "circulacao") + qa);
if (xa < Ba + qa) xa = Ba + qa;
var Ca = Math.max(ma.H, la.H, na ? na.H : 0, oa ? oa.H : 0) + s(X, "folgaTopo");
var Da = W.casaMaquinas && W.casaMaquinas.peDireitoRec ? Math.max(Ca, W.casaMaquinas.peDireitoRec) : Ca;
var Ea = -xa / 2, Fa = -za / 2, Ga = Fa + ra + ya / 2;
return { C: m(xa), L: m(za), H: m(Da), alcapao: m(Ba), F: la, B1: ma, B2: na, B3: oa, conferir: ca, nEnt: sa, prof: ya,
x: { bomba: Ea + va.bomba, filtro: Ea + va.filtro, retorno: Ea + va.retorno, hidro: na ? Ea + va.hidro : null, aquec: oa ? Ea + va.aquec : null, slot0: Ea + qa, slotFim: Ea + qa + ta },
zFrente: Fa, zEq: Ga, zFundo: za / 2 };
}
function J(W, X, Y) { var Z = Math.cos(W.rotY), _ = Math.sin(W.rotY); return { x: m(W.x + X * Z + Y * _), z: m(W.z - X * _ + Y * Z) }; }
function K(W, X, Y) { var Z = Math.cos(W.rotY), _ = Math.sin(W.rotY), $ = X - W.x, aa = Y - W.z; return { x: $ * Z - aa * _, z: $ * _ + aa * Z }; }
function L(W, X) {
var Y = null;
W.lados.forEach(function (_) { var $ = v(X, _.a, _.b); if (!Y || $ < Y.d) Y = { d: $, l: _ }; });
var Z = Y ? Y.l.n : { x: 0, z: 1 };
return Math.atan2(Z.x, Z.z);
}
function M(W, X) {
var Y = d(); if (!Y) return { lista: [], lajes: [] };
var Z = Y.obstaculosDoBim(W, X), _ = Y._int.parametros({});
return Y._int.normObstaculos(Z, _);
}
function N(W, X, Y, Z) {
var _ = X.descarte === "esgoto" ? "esgoto" : "pluvial", $ = _ === "esgoto" ? "hid-pisc-caixa-descarte-esgoto" : "hid-pisc-caixa-descarte";
var aa = (Z.linhas && Z.linhas.recalque || {}).dn || 50;
var ba = Z.dreno && Z.dreno.separacao_m, ca = ba != null ? m(ba + s(X, "folgaLivre")) : null, da = s(X, "dnSaidaCaixa"), ea = s(X, "dnDrenagem");
var fa = { DN: aa, DN_saida: da }; if (ca != null) fa.Livre = ca;
var ga = E(Y, $, fa, "chegada"), ha = E(Y, $, fa, "chegada_dreno"), ia = E(Y, $, fa, "saida");
var ja = { DN: ea, A_conferir: true }, ka = E(Y, "hid-pisc-poco-drenagem", ja, "recalque");
var la = { destDesc: _, famCx: $, sepD: ba, livreDesc: ca, dnSai: da, dnDr: ea, instCx: fa, instPoco: ja, cChg: ga, cChgD: ha, cSai: ia, cPoco: ka, ok: false };
if (ca == null || !ga || !ha || !ia || !ka) return la;
var ma = g() && g().porId($), na = {}; i(ma && ma.parametros).forEach(function (qa) { na[qa.nome] = qa.valor; });
la.zDesc = W.zFundo + s(X, "espCasa") + s(X, "afastDescarte"); la.xc = W.x.filtro - ga.x; la.zc = la.zDesc + s(X, "folgaCaixa") + ia.z + s(X, "espCasa");
la.zFora = W.zFundo + s(X, "espCasa") + s(X, "foraDreno"); la.xp = W.C / 2 - s(X, "recuoPoco"); la.zp = W.L / 2 - s(X, "recuoPoco"); la.xDr = la.xc + ha.x;
var oa = j(na.Largura, 0) / 2 + s(X, "espCasa"), pa = j(na.Profundidade, 0) / 2 + s(X, "espCasa");
la.zona = { x0: Math.min(la.xc - oa, la.xDr, W.x.filtro, la.xp), x1: Math.max(la.xc + oa, la.xDr, W.x.filtro, la.xp), z0: W.zFundo + s(X, "espCasa"), z1: Math.max(la.zc + pa, la.zc + ia.z + s(X, "saidaCaixa")) };
la.ok = true;
return la;
}
function O(W, X, Y, Z, _) {
if (!Z) return null;
var $ = 0.1, aa = s(_, "paredePiscina");
for (var ba = Z.x0; ba <= Z.x1 + o; ba += $) for (var ca = Z.z0; ca <= Z.z1 + o; ca += $) {
var da = J(Y, Math.min(ba, Z.x1), Math.min(ca, Z.z1));
if (c().dentro(W.contorno, da) || w(W.contorno, da) < aa) return "o tanque";
for (var ea = 0; ea < X.lista.length; ea++) { var fa = X.lista[ea]; if (fa.tipo !== "familia" && u(fa, da.x, da.z, 0)) return "a obra (" + (fa.tipo || "obstáculo") + ")"; }
if (i(X.lajes).some(function (ga) { return da.x > ga.x0 && da.x < ga.x1 && da.z > ga.z0 && da.z < ga.z1; })) return "a obra (sob a laje)";
}
return null;
}
function P(W, X, Y, Z, _, $) {
if ($) { var aa = P(W, X, Y, Z, _, null); if (!aa) return null; var ba = M(X, Y), ca = aa.todos.filter(function (ja) { return !O(W, ba, ja, $, Z); }); return ca[0] || aa; }
var da = M(X, Y), ea = [], fa = i(X && X.caixas).filter(function (ja) { return ja && ja.tipo === "parede"; });
var ga = _.L / 2 + s(Z, "espCasa"), ha = s(Z, "paredePiscina") + s(Z, "afastCasa") + ga;
var ia = [0.5, 0.25, 0.75];
W.lados.forEach(function (ja) {
ia.forEach(function (ka) {
var la = { x: ja.a.x + (ja.b.x - ja.a.x) * ka, z: ja.a.z + (ja.b.z - ja.a.z) * ka }, ma = q(la, ja.n, ha), na = Math.atan2(ja.n.x, ja.n.z);
var oa = t(ma.x, ma.z, Math.cos(na), -Math.sin(na), _.C / 2 + s(Z, "espCasa"), ga);
var pa = da.lista.some(function (wa) { return wa.tipo !== "familia" ? Math.abs(wa.cx - ma.x) < wa.hl + oa.hl + oa.hw && Math.abs(wa.cz - ma.z) < wa.hl + oa.hl + oa.hw && u(wa, ma.x, ma.z, oa.hl) : false; });
var qa = Math.abs(oa.ux) * oa.hl + Math.abs(oa.uz) * oa.hw, ra = Math.abs(oa.uz) * oa.hl + Math.abs(oa.ux) * oa.hw;
var sa = da.lajes.some(function (wa) { return ma.x + qa > wa.x0 && ma.x - qa < wa.x1 && ma.z + ra > wa.z0 && ma.z - ra < wa.z1; });
var ta = c().dentro(W.contorno, ma);
if (pa || sa || ta) return;
var ua = fa.length ? Math.min.apply(null, fa.map(function (wa) { return p(ma, { x: wa.cx, z: wa.cz }); })) : 0;
var va = 0.3;
ea.push({ x: m(ma.x), z: m(ma.z), rotY: m(na), lado: ja.i, fr: ka, custo: p(ma, W.centroide) + va * ua });
});
});
ea.sort(function (ja, ka) { return ja.custo - ka.custo; });
if (ea[0]) ea[0].todos = ea;
return ea[0] || null;
}
function Q(W, X, Y, Z, _, $) {
var aa = d(), ba = aa._int, ca = s(_, "passo"), da = s(_, "margemGrade");
var ea = [], fa = [];
W.contorno.forEach(function (ia) { ea.push(ia.x); fa.push(ia.z); });
[J(X, -Y.C / 2 - 1, -Y.L / 2 - 1), J(X, Y.C / 2 + 1, Y.L / 2 + 1), J(X, -Y.C / 2 - 1, Y.L / 2 + 1), J(X, Y.C / 2 + 1, -Y.L / 2 - 1)].forEach(function (ia) { ea.push(ia.x); fa.push(ia.z); });
i($).forEach(function (ia) { ea.push(ia.x); fa.push(ia.z); });
this.chaves = [];
this.min = { x: Math.min.apply(null, ea) - da, z: Math.min.apply(null, fa) - da };
this.max = { x: Math.max.apply(null, ea) + da, z: Math.max.apply(null, fa) + da };
this.I = ba; this.pss = ca; this.cm = X; this.casa = Y; this.g = W; this.obs = Z; this.par = _;
this.ocup = {};
this.reserva = {};
this.bloq = {};
this.infTanque = s(_, "paredePiscina") + s(_, "afastTubo") - ca / 2;
var ga = Y.C / 2 + s(_, "espCasa"), ha = Y.L / 2 + s(_, "espCasa");
this.retCasa = t(X.x, X.z, Math.cos(X.rotY), -Math.sin(X.rotY), ga, ha);
}
Q.prototype.montar = function (W) {
var X = this.I, Y = this.cm;
this.xs = X.eixo(this.min.x, this.max.x, this.pss, W.map(function (Z) { return Z.x; }), Y.x);
this.zs = X.eixo(this.min.z, this.max.z, this.pss, W.map(function (Z) { return Z.z; }), Y.z);
this.G = new X.Grade(this.xs, this.zs);
};
Q.prototype.chave = function (W) { return m(W.x) + "|" + m(W.z); };
Q.prototype.bloquear = function (W, X) {
var Y = this.G, Z = this, _ = Math.min(W.x, X.x) - this.pss, $ = Math.max(W.x, X.x) + this.pss, aa = Math.min(W.z, X.z) - this.pss, ba = Math.max(W.z, X.z) + this.pss;
this.xs.forEach(function (ca) { if (ca < _ || ca > $) return; Z.zs.forEach(function (da) { if (da < aa || da > ba) return; if (v({ x: ca, z: da }, W, X) < Z.pss - o) Z.bloq[Z.chave({ x: ca, z: da })] = 1; }); });
};
Q.prototype.livreBase = function (W, X, Y) {
if (Y && Y[this.chave(W)]) return true;
var Z = this.g;
if (c().dentro(Z.contorno, W) || w(Z.contorno, W) < this.infTanque) return false;
if (u(this.retCasa, W.x, W.z, -o)) return false;
var _ = this.obs.lista;
for (var $ = 0; $ < _.length; $++) { var aa = _[$]; if (aa.y1 < X - o || aa.y0 > X + o) continue; if (u(aa, W.x, W.z, 0)) return false; }
return true;
};
Q.prototype.rota = function (W, X, Y, Z, _) {
var $ = this, aa = this.G, ba = aa.idx(W.x, W.z), ca = aa.idx(X.x, X.z);
if (ba < 0 || ca < 0) return null;
var da = {}; da[ca] = 1;
var ea = this.obs.lajes || [], fa = s(this.par, "custoLaje"), ga = s(this.par, "custoCruzar");
var ha = {};
function ia(sa) {
if (ha[sa] != null) return ha[sa];
var ta = aa.pt(sa), ua = $.chave(ta), va = $.ocup[ua], wa = _ && _[ua];
var xa = (wa || ($.reserva[ua] !== Z && !$.bloq[ua])) && (va == null || va !== Z || wa) && $.livreBase(ta, Y, _);
ha[sa] = xa; return xa;
}
function ja(sa, ta) {
var ua = aa.pt(sa), va = aa.pt(ta), wa = p(ua, va), xa = wa;
var ya = { x: (ua.x + va.x) / 2, z: (ua.z + va.z) / 2 };
if (ea.some(function (Aa) { return ya.x >= Aa.x0 && ya.x <= Aa.x1 && ya.z >= Aa.z0 && ya.z <= Aa.z1; })) xa *= fa;
var za = $.ocup[$.chave(va)]; if (za != null && za !== Z) xa += ga * wa;
return { c: xa };
}
var ka = this.I.aEstrela(aa, ba, { livre: ia, aresta: ja, alvos: da, curva: s(this.par, "custoCurva"), max: s(this.par, "maxEstados") });
if (!ka) return null;
var la = ka.nos.map(function (sa) { return aa.pt(sa); });
var ma = [la[0]];
for (var na = 1; na < la.length - 1; na++) { var oa = ma[ma.length - 1], pa = la[na], qa = la[na + 1]; var ra = (pa.x - oa.x) * (qa.z - pa.z) - (pa.z - oa.z) * (qa.x - pa.x); if (Math.abs(ra) > o) ma.push(pa); }
ma.push(la[la.length - 1]);
la.forEach(function (sa) { $.ocup[$.chave(sa)] = Z; });
return ma;
};
function R(W) {
var X = e() && e().achatar ? e().achatar(W) : i(W), Y = {};
X.forEach(function (Z, _) { if (Z && Z.op === "apagar" && Z.id != null) Y[Z.id] = _; });
return X.filter(function (Z, _) { return Z && Z.op !== "apagar" && !(Z.id != null && Y[Z.id] > _); });
}
function S(W) {
W = W || {};
var X = i(W.ops), Y = W.parametros || {};
var Z = { ok: false, ops: [], dispositivos: [], linhas: [], avisos: [], pendencias: [], decisoes: [], verificacoes: [], casa: null, geometria: null, dim: null };
function _(af, bf, cf) { Z.pendencias.push({ chave: af, motivo: bf, acao: cf || null }); }
function $(af, bf) { Z.avisos.push({ texto: af, acao: bf || null }); }
function aa(af, bf) { Z.decisoes.push({ id: af, texto: bf }); }
var ba = W.estado || {}, ca = i(ba.hidPiscinas).filter(function (af) { return String(af.id) === String(W.piscina); })[0];
if (!ca) { _("pisc.op", "a piscina " + W.piscina + " não está no modelo"); return Z; }
var da = String(ca.id);
var ea = { anotar: 0, trecho: 1, familia: 2 }, fa = [];
R(X).forEach(function (af) { if (af.pisc === da && af.id != null && ea[af.op] != null) fa.push(af); });
fa.sort(function (af, bf) { return ea[af.op] - ea[bf.op]; });
var ga = fa.map(function (af) { return { op: af.op === "anotar" ? "desanotar" : "apagar", id: af.id, pisc: da, piscParte: "limpar" }; });
var ha = X.concat(ga), ia = e().aplicar(ha);
var ja = i(ia.hidPiscinas).filter(function (af) { return String(af.id) === da; })[0] || ca;
var ka = c().daOp(ja, ia, W.opcoes || {});
Z.geometria = ka;
if (!ka.ok) { i(ka.erros).forEach(function (af) { _("pisc.geometria", af); }); return Z; }
var la = k(ja.params || {}); Object.keys(Y).forEach(function (af) { la[af] = Y[af]; });
var ma = ka.contorno[0], na = s(la, "passo");
function oa(af, bf) { return m(bf + Math.round((af - bf) / na) * na); }
function pa(af) { return { x: oa(af.x, ma.x), z: oa(af.z, ma.z) }; }
var qa = c().dimensionar(ka, la);
if (!qa.ok) { Z.dim = qa; qa.pendencias.forEach(function (af) { _(af.chave, af.motivo); }); return Z; }
var ra = M(ia, W.avaliarFam), sa = [];
function ta(af, bf) { af.pisc = da; af.piscParte = bf; sa.push(af); return af; }
function ua(af, bf) {
var cf = E(W.avaliarFam, af.famId, af.inst, bf); if (!cf) return null;
var df = Math.cos(j(af.rotY, 0)), ef = Math.sin(j(af.rotY, 0));
return { x: m(af.x + cf.x * df + cf.z * ef), y: m(af.y + cf.y), z: m(af.z - cf.x * ef + cf.z * df), local: cf };
}
var va = I(qa, la, ka, W.avaliarFam), wa;
var xa = N(va, la, W.avaliarFam, qa), ya = xa.ok ? xa.zona : null;
if (ja.cm && isFinite(j(ja.cm.x, NaN))) {
wa = { x: j(ja.cm.x, 0), z: j(ja.cm.z, 0) }; wa.rotY = L(ka, wa); wa.origem = "usuario";
aa("pisc.cm.lugar", "Casa de máquinas onde o projetista pôs (" + n(wa.x) + "; " + n(wa.z) + "), de frente para o lado mais próximo do tanque.");
} else {
var za = P(ka, ia, W.avaliarFam, la, va, ya);
if (!za) { _("pisc.cm.lugar", "não achei lugar livre para a casa de máquinas em volta do tanque (obra ou obstáculo em todos os lados): arraste-a para o lugar", { tipo: "moverCM" }); return Z; }
wa = { x: za.x, z: za.z, rotY: za.rotY, origem: "melhor" };
aa("pisc.cm.lugar", "Casa de máquinas no MELHOR lugar: de frente para o lado " + (za.lado + 1) + " do tanque, " + n(s(la, "afastCasa")) + " m afastada da parede, fora da obra e dos obstáculos, o mais perto da piscina e da casa (critério do projetista). Arraste para mudar: os tubos se refazem.");
}
var Aa = la.cmNivel === "superficie" ? "superficie" : "afogada";
var Ba;
var Ca = va.B1.cs.y;
if (Aa === "afogada") {
var Da = ka.yAgua - s(la, "afogamento") - Ca, Ea = ka.yBorda - s(la, "espCasa") - va.H;
Ba = Math.min(Da, Ea);
aa("pisc.cm.nivel", "Casa de máquinas ENTERRADA, com a laje no nível do deck: o eixo da bomba fica " + n(ka.yAgua - (Ba + Ca)) + " m ABAIXO do nível da água (bomba afogada: escorva garantida e NPSH folgado). Fica abaixo do solo: protegida contra inundação e com ralo de drenagem (NBR 10339 5.2.2).");
} else {
Ba = j(la.cmCota, ka.yBorda);
aa("pisc.cm.nivel", "Casa de máquinas na SUPERFÍCIE (a pedido): a bomba fica " + n(Ba + Ca - ka.yAgua) + " m ACIMA do nível da água — a autoescorva do fabricante é conferida.");
}
Ba = m(Ba);
var Fa = pa(wa); wa.x = Fa.x; wa.z = Fa.z;
wa.yPiso = Ba; Z.casa = { x: wa.x, z: wa.z, rotY: m(wa.rotY), yPiso: Ba, nivel: Aa, C: va.C, L: va.L, H: va.H, alcapao: va.alcapao, origem: wa.origem, conferir: va.conferir };
if (va.conferir.length) va.conferir.forEach(function (af) { $("Casa de máquinas: " + af + " — confira na ficha do fabricante."); });
var Ga = da + "-cm";
ta({ op: "familia", id: Ga, famId: "hid-pisc-casa-maquinas", tipoId: "t-padrao", x: wa.x, y: Ba, z: wa.z, rotY: m(wa.rotY), inst: { Comprimento: va.C, Largura: va.L, Altura: va.H, Alcapao: va.alcapao, Mostrar_tampa: la.mostrarTampa !== false } }, "casa");
var Ha = ka.yAgua, Ia = ka.lados, Ja = s(la, "paredePiscina");
var Ka = Ia.slice().sort(function (af, bf) { return v(wa, af.a, af.b) - v(wa, bf.a, bf.b); })[0];
var La = Ka;
if (la.vento != null && isFinite(Number(la.vento))) {
var Ma = Number(la.vento) * Math.PI / 180, Na = { x: -Math.sin(Ma), z: Math.cos(Ma) };
La = Ia.slice().sort(function (af, bf) { return -(af.n.x * Na.x + af.n.z * Na.z) * af.L + (bf.n.x * Na.x + bf.n.z * Na.z) * bf.L; })[0];
aa("pisc.coadeira.vento", "Coadeiras na parede de JUSANTE do vento predominante (vem de " + Number(la.vento) + "°): a sujeira da superfície vai para elas (NBR 10339 5.4.4.11 c).");
} else aa("pisc.coadeira.lado", "Sem dado de vento: coadeiras e aspiração na parede de frente para a casa de máquinas (linhas de sucção curtas); retornos na parede OPOSTA — a água atravessa o tanque (5.4.4.8.1 a–c). Informe o vento predominante para pôr as coadeiras a jusante.");
function Oa(af) { return Ia.slice().sort(function (bf, cf) { return (bf.n.x * af.n.x + bf.n.z * af.n.z) - (cf.n.x * af.n.x + cf.n.z * af.n.z) || cf.L - bf.L; })[0]; }
var Pa = Oa(La);
var Qa = {};
function Ra(af, bf, cf, df, ef) {
var ff = j(ef, s(la, "espacoDisp")), gf = j(cf, 0) * af.L + ff / 2, hf = j(df, 1) * af.L - ff / 2, jf = Qa[af.i] || (Qa[af.i] = []), kf = [];
if (!(bf > 0)) return [];
for (var lf = gf; lf <= hf + o; lf += ff / 2) if (!jf.some(function (rf) { return Math.abs(rf - lf) < ff - o; })) kf.push(lf);
var mf = []; kf.forEach(function (rf) { if (!mf.length || rf - mf[mf.length - 1] >= ff - o) mf.push(rf); });
var nf = mf.length, pf = [];
if (nf <= bf) pf = mf.slice();
else for (var qf = 0; qf < bf; qf++) pf.push(mf[Math.min(nf - 1, Math.round((qf + 0.5) * nf / bf - 0.5))]);
pf.forEach(function (rf) { jf.push(rf); });
return pf;
}
function Sa(af) { return Math.atan2(-af.n.x, -af.n.z); }
function Ta(af, bf, cf, df, ef) {
var ff = [], gf = j(bf, 0); if (!(gf > 0)) return ff;
var hf = { x: (af.a.x + af.b.x) / 2, z: (af.a.z + af.b.z) / 2 };
var jf = [af].concat(Ia.filter(function (kf) { return kf !== af; }).sort(function (kf, lf) { return v(hf, kf.a, kf.b) - v(hf, lf.a, lf.b); }));
jf.forEach(function (kf) { if (gf <= 0) return; Ra(kf, gf, cf, df).forEach(function (lf) { ff.push({ l: kf, s: lf }); gf--; }); });
if (gf > 0) _("pisc.disp.espaco", ef + ": " + gf + " de " + bf + " sem lugar nas paredes do tanque (espaço mínimo entre dispositivos) — libere parede ou reduza a quantidade");
else if (ff.some(function (kf) { return kf.l !== af; })) aa("pisc.disp.espaco." + ef, ef + ": a parede preferida não comporta todos; " + ff.filter(function (kf) { return kf.l !== af; }).length + " na parede vizinha.");
return ff;
}
var Ua = [], Va = {};
function Wa(af, bf, cf, df, ef, ff, gf, hf) {
var jf = { x: cf.a.x + cf.dir.x * df, z: cf.a.z + cf.dir.z * df };
if (Math.abs(cf.dir.x) > 1 - o) { jf.x = oa(jf.x, ma.x); df = (jf.x - cf.a.x) / cf.dir.x; } else if (Math.abs(cf.dir.z) > 1 - o) { jf.z = oa(jf.z, ma.z); df = (jf.z - cf.a.z) / cf.dir.z; }
var kf = da + "-" + af + (Ua.filter(function (pf) { return pf.tipo === af; }).length + 1);
var lf = H(bf, gf && gf.Produto, {}), mf = k(gf || {});
if (lf.achou) { Object.keys(lf.inst).forEach(function (pf) { if (pf !== "Corpo" && pf !== "DN") mf[pf] = lf.inst[pf]; }); if (!lf.inst.A_conferir) delete mf.A_conferir; }
var nf = { id: kf, tipo: af, famId: bf, lado: cf.i, s: m(df), x: m(jf.x), y: m(ef), z: m(jf.z), rotY: m(Sa(cf)), sistema: ff, n: cf.n, inst: mf };
Object.keys(hf || {}).forEach(function (pf) { nf[pf] = hf[pf]; });
Ua.push(nf); return nf;
}
var Xa = qa.dispositivos, Ya = x("retorno")[0], Za = x("aspiracao")[0], _a = x("skimmer")[0], $a = x("ralo_fundo")[0], ab = x("hidro_bocal")[0], bb = x("refletor")[0];
function cb(af, bf) {
var cf = af && af.norm || {}, df = { Produto: A(af), Fonte: af ? c().fonteItem(af) : "", Corpo: m(Math.max(bf || 0, Ja + 0.05)) };
var ef = z(cf.flange_mm || cf.diametro_mm); if (ef) df.Flange = ef; else df.A_conferir = true;
var ff = y(cf.conexao_pol); if (ff) df.DN = ff;
return df;
}
var db = f(), eb = db.contexto();
function fb(af, bf, cf, df) {
var ef = c()._int.param(eb, af, bf, "profundidade dos dispositivos"), ff = cf ? c()._int.param(eb, af, cf, "profundidade dos dispositivos") : null;
return { min: ef, max: ff };
}
var gb = fb("pisc.bocal_retorno", "profundidade_min_abaixo_na_m", null), hb = fb("pisc.bocal_aspiracao", "profundidade_min_m", "profundidade_max_m");
var ib = db.linhas("pisc.fab.altura_dispositivos", { dispositivo: "retorno" })[0], jb = db.linhas("pisc.fab.altura_dispositivos", { dispositivo: "aspiracao" })[0];
var kb = ib ? (j(ib.min_m, 0) + j(ib.max_m, 0)) / 2 : (gb.min != null ? gb.min + s(la, "afastTubo") / 3 : null);
var lb = hb.min != null && hb.max != null ? (hb.min + hb.max) / 2 : (jb ? (j(jb.min_m, 0) + j(jb.max_m, 0)) / 2 : null);
if (kb == null) _("pisc.bocal_retorno", "sem a profundidade mínima do retorno: retornos não lançados");
Ta(La, j(Xa.coadeiras, 0), 0.1, 0.9, "Coadeiras").forEach(function (af) { var bf = af.s;
var cf = _a && _a.norm || {}, df = { Produto: A(_a), Fonte: _a ? c().fonteItem(_a) : "" };
["Largura:largura_mm", "Profundidade:profundidade_mm", "Altura:altura_mm", "Boca:boca_mm"].forEach(function (ff) { var gf = ff.split(":"), hf = z(cf[gf[1]]); if (hf) df[gf[0]] = hf; else df.A_conferir = true; });
var ef = y(cf.conexao_pol); if (ef) df.DN = ef;
Wa("coadeira", "hid-pisc-skimmer", af.l, bf, Ha, "pisc_succao", df);
});
if (lb != null) Ta(La, j(Xa.aspiracoes, 0), 0.2, 0.8, "Aspirações").forEach(function (af) { Wa("aspiracao", "hid-pisc-aspiracao", af.l, af.s, Ha - lb, "pisc_succao", cb(Za)); });
if (kb != null) Ta(Pa, j(Xa.retornos, 0), 0, 1, "Retornos").forEach(function (af) { Wa("retorno", "hid-pisc-retorno", af.l, af.s, Ha - kb, "pisc_retorno", cb(Ya)); });
if (kb != null) aa("pisc.retorno.altura", "Retornos a " + n(kb) + " m abaixo do nível da água (NBR 10339: ≥ " + n(gb.min) + " m" + (ib ? "; fabricante: " + n(ib.min_m) + " a " + n(ib.max_m) + " m — meio da faixa" : "") + "); aspiração a " + (lb != null ? n(lb) : "—") + " m (faixa da norma: " + n(hb.min) + " a " + n(hb.max) + " m — meio da faixa).");
var mb = [];
if (j(Xa.ralosFundo, 0) >= 1) {
var nb = ka.eixo, ob = j(Xa.distanciaRalos, 0) + s(la, "folgaRalos");
var pb = ka.fundoInvertido ? nb.s0 + s(la, "recuoRalo") : nb.s1 - s(la, "recuoRalo"), qb = (nb.t0 + nb.t1) / 2;
var rb;
if (j(Xa.ralosFundo, 0) >= 2) {
if (nb.largura - 2 * s(la, "recuoRalo") >= ob) rb = [{ s: pb, t: qb - ob / 2 }, { s: pb, t: qb + ob / 2 }];
else { var sb = ka.fundoInvertido ? pb + ob : pb - ob; rb = [{ s: pb, t: qb }, { s: sb, t: qb }]; }
} else rb = [{ s: pb, t: qb }];
var tb = s(la, "espacoDisp") / 2;
var ub = function (af) { var bf = { x: af.s * nb.u.x + af.t * nb.v.x, z: af.s * nb.u.z + af.t * nb.v.z }; return c().dentro(ka.contorno, bf) && w(ka.contorno, bf) >= tb - o; };
if (!rb.every(ub)) {
var vb = null, wb = ka.fundoInvertido ? 1 : -1, xb = Math.ceil(nb.comprimento / na), yb = Math.ceil(nb.largura / na);
for (var zb = 0; zb <= xb && !vb; zb++) {
var Ab = pb + wb * zb * na, Bb = [];
for (var Cb = 0; Cb <= yb; Cb++) Bb.push(nb.t0 + Cb * na);
Bb.sort(function (af, bf) { return Math.abs(af - qb) - Math.abs(bf - qb); });
for (var Db = 0; Db < Bb.length && !vb; Db++) {
var Eb = Bb[Db], Fb = j(Xa.ralosFundo, 0) >= 2 ? [[{ s: Ab, t: Eb - ob / 2 }, { s: Ab, t: Eb + ob / 2 }], [{ s: Ab, t: Eb }, { s: Ab + wb * ob, t: Eb }]] : [[{ s: Ab, t: Eb }]];
for (var Gb = 0; Gb < Fb.length; Gb++) if (Fb[Gb].every(ub)) { vb = Fb[Gb]; break; }
}
}
if (vb) { rb = vb; aa("pisc.ralos.forma", "Forma do tanque fora do retângulo: os ralos de fundo foram postos DENTRO do tanque, o mais perto da ponta funda, a pelo menos " + n(tb) + " m das paredes e na distância mínima entre eles."); }
else { rb = []; _("pisc.ralos.lugar", "não coube " + (j(Xa.ralosFundo, 0) >= 2 ? "o par de ralos de fundo (distância mínima " + n(ob) + " m)" : "o ralo de fundo") + " dentro do tanque: ralos NÃO lançados — escolha outra sucção segura ou desenhe o contorno"); }
}
rb.forEach(function (af) {
var bf = pa({ x: af.s * nb.u.x + af.t * nb.v.x, z: af.s * nb.u.z + af.t * nb.v.z }), cf = Ha - ka.prof(bf), df = $a && $a.norm || {};
var ef = { Produto: A($a), Fonte: $a ? c().fonteItem($a) : "" }, ff = z(df.grelha_mm || df.diametro_mm); if (ff) ef.Grelha = ff; else ef.A_conferir = true;
var gf = y(df.conexao_pol); if (gf) ef.DN = gf;
var hf = H("hid-pisc-ralo", ef.Produto, {}); if (hf.achou) { Object.keys(hf.inst).forEach(function (kf) { if (kf !== "DN") ef[kf] = hf.inst[kf]; }); delete ef.A_conferir; }
var jf = { id: da + "-ralo" + (mb.length + 1), tipo: "ralo", famId: "hid-pisc-ralo", x: m(bf.x), y: m(cf), z: m(bf.z), rotY: 0, sistema: "pisc_succao", inst: ef };
mb.push(jf); Ua.push(jf);
});
if (mb.length === 2) aa("pisc.ralos", "Ralos de fundo no ponto mais fundo, " + n(p(mb[0], mb[1])) + " m de centro a centro (mínimo " + n(j(Xa.distanciaRalos, 0)) + " m), interligados por um tê no MEIO (ramos iguais = equilibrados hidraulicamente, NBR 10339 5.4.4.8.2 a).");
}
var Hb = la.hidro || {}, Ib = [], Jb = [];
if (Hb.ativo && j(Hb.bocais, 0) > 0) {
var Kb = Math.round(j(Hb.bocais, 0)), Lb;
if (Hb.lado != null && Ia[Number(Hb.lado)]) Lb = Ia[Number(Hb.lado)];
else {
var Mb = ka.pontoRaso; Lb = Ia.slice().sort(function (af, bf) { return v(Mb, af.a, af.b) - v(Mb, bf.a, bf.b); })[0];
}
var Nb = j(Xa.distanciaRalos, 0) + s(la, "folgaRalos"), Ob = Math.min(s(la, "profSuccaoHidro"), ka.prof(Lb.meio) - 0.15);
var Pb = Lb.L / 2, Qb = Qa[Lb.i] || (Qa[Lb.i] = []);
[Pb - Nb / 2, Pb + Nb / 2].forEach(function (af) { var bf = Math.max(0.1, Math.min(Lb.L - 0.1, af)); Qb.push(bf); Jb.push(Wa("succao_hidro", "hid-pisc-succao-hidro", Lb, bf, Ha - Ob, "pisc_hidro", cb(null))); });
var Rb = Ra(Lb, Kb, j(Hb.inicio, 0.05), j(Hb.fim, 0.95), s(la, "espacoHidro")), Sb = Kb - Rb.length, Tb = Rb.length;
Rb.forEach(function (af) { Ib.push(Wa("hidro", "hid-pisc-hidro", Lb, af, Ha - s(la, "profHidro"), "pisc_hidro", cb(ab))); });
if (Sb > 0) {
var Ub = Ia.filter(function (af) { return af !== Lb; }).sort(function (af, bf) { return v(Lb.meio, af.a, af.b) - v(Lb.meio, bf.a, bf.b); }).slice(0, 2);
Ub.forEach(function (af, bf) { var cf = Math.ceil(Sb / (Ub.length - bf)); var df = p(af.a, Lb.meio) < p(af.b, Lb.meio); var ef = Ra(af, cf, df ? 0.02 : 0.55, df ? 0.45 : 0.98, s(la, "espacoHidro")); Sb -= ef.length; ef.forEach(function (ff) { Ib.push(Wa("hidro", "hid-pisc-hidro", af, ff, Ha - s(la, "profHidro"), "pisc_hidro", cb(ab))); }); });
if (Sb > 0) _("pisc.hidro.espaco", Sb + " bocal(is) de hidro não couberam nas paredes da ponta escolhida com o espaçamento mínimo: escolha outro trecho (parâmetro hidro.lado) ou menos bocais");
}
aa("pisc.hidro.lugar", Kb + " bocais de hidro na parede " + (Lb.i + 1) + " (ponta " + (Hb.lado != null ? "escolhida" : "rasa") + ")" + (Ib.length > Tb ? " e nas vizinhas" : "") + ", a " + n(s(la, "profHidro")) + " m abaixo do nível da água (a conferir com o fabricante do bocal); sucção da hidro por 2 grelhas de parede antiaprisionamento interligadas a " + n(Nb) + " m (mesma regra de segurança da sucção).");
if (!ab || !ab.norm || ab.norm.profundidade_m == null) _("pisc.fab.hidro_altura", "altura de instalação do bocal de hidromassagem não publicada: adotado " + n(s(la, "profHidro")) + " m abaixo do nível da água (critério do projetista) — confira com o fabricante");
}
var Vb = la.iluminacao || {}, Wb = Vb.ativo ? Math.max(1, Math.round(j(Vb.n, Math.ceil(ka.area / 20)))) : 0;
if (Wb) {
Ta(Ka, Wb, 0.15, 0.85, "Refletores").forEach(function (af) { var bf = bb, cf = cb(bf, 0.12); Wa("refletor", "hid-pisc-refletor", af.l, af.s, Ha - s(la, "profRefletor"), null, cf); });
aa("pisc.refletores", Wb + " refletor(es) LED na parede de frente para a casa de máquinas (a luz vai para longe de quem olha da casa), a " + n(s(la, "profRefletor")) + " m abaixo do nível da água" + (Vb.n == null ? " — quantidade pelo critério 1 a cada 20 m² (informe a do luminotécnico)" : "") + "; alimentação em extrabaixa tensão pelo quadro (NBR 5410, projeto elétrico).");
}
var Xb = s(la, "dnReposicao"), Yb = c()._int.param(eb, "pisc.abastecimento_separacao", "minimo_m", "reposição"), Zb = c()._int.param(eb, "pisc.abastecimento_separacao", "fator_diametro", "reposição");
var _b = Yb != null && Zb != null ? m(Math.max(Yb, Zb * Xb / 1000) + s(la, "folgaLivre")) : null, $b = null;
if (_b != null) {
[Ka].concat(Ia.filter(function (af) { return af !== Ka; })).some(function (af) {
var bf = Ra(af, 1, 0.05, 0.95); if (!bf.length) return false;
var cf = { x: af.a.x + af.dir.x * bf[0], z: af.a.z + af.dir.z * bf[0] }, df = pa(q(cf, af.n, Ja + s(la, "afastTubo")));
$b = { lado: af.i, base: df, rotY: m(Sa(af)), alcance: m(p(df, cf) + s(la, "afastTubo") / 2), livre: _b };
return true;
});
}
if (!$b) _("pisc.reposicao", _b == null ? "sem a separação livre do abastecimento (NBR 10818 4.2.2) na base de normas: reposição não lançada" : "não há espaço livre nas paredes do tanque para a bica de reposição: libere um trecho de borda");
var ac = m(Ba + Ca), bc = m(Ba + va.F.ce.y);
var cc = qa.equipamentos.bomba, dc = qa.equipamentos.filtro, ec = qa.equipamentos.bombaHidro;
var fc = J(wa, va.x.bomba, va.zEq), gc = J(wa, va.x.filtro, va.zEq), hc = m(wa.rotY);
var ic = (qa.linhas.succaoGeral || {}).dn || 50, jc = (qa.linhas.recalque || {}).dn || 50;
ta({ op: "familia", id: da + "-bomba", famId: "hid-pisc-bomba", tipoId: "t-padrao", x: fc.x, y: Ba, z: fc.z, rotY: hc, inst: F(va.B1.inst, { DN_succao: ic, DN_recalque: jc, Potencia_cv: cc ? j(cc.norm.potencia_cv, 0) : 0, Produto: cc ? A(cc) : "", Fonte: cc ? cc.fonte : "" }) }, "equipamento");
ta({ op: "familia", id: da + "-filtro", famId: "hid-pisc-filtro", tipoId: "t-padrao", x: gc.x, y: Ba, z: gc.z, rotY: hc, inst: F(va.F.inst, { DN: jc, Produto: dc ? dc.fabricante + " " + dc.codigo : "", Fonte: dc ? dc.fonte : "" }) }, "equipamento");
var kc = J(wa, va.x.filtro, va.zFundo - 0.08);
ta({ op: "familia", id: da + "-quadro", famId: "hid-pisc-quadro", tipoId: "t-padrao", x: kc.x, y: m(Ba + 1.0), z: kc.z, rotY: m(wa.rotY + Math.PI), inst: {} }, "equipamento");
if (va.B2) { var lc = J(wa, va.x.hidro, va.zEq); ta({ op: "familia", id: da + "-bomba-hidro", famId: "hid-pisc-bomba-hidro", tipoId: "t-padrao", x: lc.x, y: Ba, z: lc.z, rotY: hc, inst: F(va.B2.inst, { Potencia_cv: ec ? j(ec.norm.potencia_cv, 0) : 0, Produto: ec ? A(ec) : "a definir (hidro sem dimensionamento)", Fonte: ec ? ec.fonte : "", A_conferir: !ec || !!va.B2.inst.A_conferir }) }, "equipamento"); }
Ua.forEach(function (af) { Va[af.id] = af; ta({ op: "familia", id: af.id, famId: af.famId, tipoId: "t-padrao", x: af.x, y: af.y, z: af.z, rotY: af.rotY, inst: af.inst }, "dispositivo"); });
var mc = qa.decisoes.some(function (af) { return af.id === "pisc.emergencia"; }) ? c()._int.param(eb, "pisc.emergencia", "distancia_min_borda_m", "emergência") : null;
if (mc != null) {
var nc = q({ x: Ka.meio.x, z: Ka.meio.z }, Ka.n, mc + 0.3), oc = w(ka.contorno, nc);
if (u({ cx: wa.x, cz: wa.z, ux: Math.cos(wa.rotY), uz: -Math.sin(wa.rotY), hl: va.C / 2 + 0.4, hw: va.L / 2 + 0.4 }, nc.x, nc.z, 0)) nc = q(nc, Ka.dir, va.C / 2 + 0.8);
oc = w(ka.contorno, nc);
ta({ op: "familia", id: da + "-emergencia", famId: "hid-pisc-emergencia", tipoId: "t-padrao", x: m(nc.x), y: ka.yBorda, z: m(nc.z), rotY: m(Math.atan2(-Ka.n.x, -Ka.n.z)), inst: {} }, "dispositivo");
Z.verificacoes.push({ id: "pisc.emergencia.dist", nome: "Botão de emergência — distância à borda", valor: n(oc), limite: "≥ " + n(mc), unidade: "m", ok: oc >= mc - o, status: oc >= mc - o ? "atende" : "nao_atende", fonte: c().fonteTxt("pisc.emergencia") });
}
if (Ib.length) { var pc = Ia[Ib[0].lado], qc = q(q(pc.a, pc.dir, pc.L / 2), pc.n, s(la, "bordaAcionador")); ta({ op: "familia", id: da + "-acionador", famId: "hid-pisc-acionador", tipoId: "t-padrao", x: m(qc.x), y: ka.yBorda, z: m(qc.z), rotY: 0, inst: {} }, "dispositivo"); }
var rc = 0;
Ua.filter(function (af) { return af.tipo === "coadeira"; }).forEach(function (af) { var bf = j(af.inst.Altura, 0.55), cf = j(af.inst.Boca, 0.15); rc = Math.min(rc, -bf + cf - 0.1); });
var sc = m(Math.min(ka.yBorda - s(la, "recobrimento"), Ha + rc - s(la, "abaixoCoadeira"))), tc = m(sc + s(la, "camadaRetorno")), uc = m(tc + s(la, "camadaRetorno")), vc = m(uc + s(la, "camadaRetorno"));
aa("pisc.vala", "Tubos enterrados em vala em volta do tanque: sucção a " + n(ka.yBorda - sc) + " m abaixo do deck (abaixo da saída das coadeiras: sucção sem ponto alto); retorno, hidro e aquecimento em camadas " + n(s(la, "camadaRetorno")) + " m acima uma da outra (camadas diferentes nunca se cruzam na mesma cota; a linha que encontra a passagem fechada desce uma camada e cruza por baixo). Traçado ortogonal (A* do HidRota) desviando do tanque, da casa de máquinas, de vigas/pilares e dos outros tubos.");
aa("pisc.caimento", "Declividade da recirculação: a NBR 10339:2018 não fixa declividade para a tubulação de recirculação (os 0,5 % de 5.5.1.1 b são da drenagem das áreas circundantes e não valem aqui; não achei outra fonte). Critério CONSERVADOR adotado: tubos da vala EM NÍVEL, sem ponto alto — a sucção fica toda abaixo do nível da água e abaixo da saída das coadeiras (afogada: o ar não se acumula e a bomba não perde a escorva), conferido no lançamento (pisc.succao.ponto_alto); se a execução der declividade, sempre caindo para a casa de máquinas, nunca formando sifão invertido. O descarte e o recalque da drenagem são pressurizados (bomba) e terminam em descarga livre.");
var wc = [], yb = 0, xc = {}, yc = 0.03;
function zc(af) { return m(af.x) + "|" + m(af.y) + "|" + m(af.z); }
function Ac(af) { var bf = xc[zc(af)]; return bf ? { x: bf.x, y: bf.y, z: bf.z } : af; }
function Bc(af, bf, cf, df, ef, ff, gf) {
cf = Ac(cf); df = Ac(df);
var hf = Math.sqrt(Math.pow(cf.x - df.x, 2) + Math.pow(cf.y - df.y, 2) + Math.pow(cf.z - df.z, 2));
if (hf < yc) { xc[zc(df)] = { x: cf.x, y: cf.y, z: cf.z }; return null; }
var jf = ta({ op: "trecho", id: da + "-t" + (++yb), sistema: af, material: "pvc_soldavel", dn: bf, aplicacao: "reservacao", p1: { x: m(cf.x), y: m(cf.y), z: m(cf.z) }, p2: { x: m(df.x), y: m(df.y), z: m(df.z) } }, "tubo");
jf.piscLinha = ff; if (gf) jf.continua = gf; wc.push({ id: jf.id, linha: ff, papel: ef, sis: af, dn: bf, a: jf.p1, b: jf.p2, L: Math.sqrt(Math.pow(cf.x - df.x, 2) + Math.pow(cf.y - df.y, 2) + Math.pow(cf.z - df.z, 2)) });
return jf;
}
function Cc(af, bf, cf, df, ef) { for (var ff = 1; ff < cf.length; ff++) Bc(af, bf, cf[ff - 1], cf[ff], df, ef); }
function Dc(af) {
var bf = ua(af, "ligacao");
if (bf) return { con: { x: bf.x, y: bf.y, z: bf.z }, pe: q(af, af.n, Ja + s(la, "afastTubo")) };
var cf = q(af, af.n, j(af.inst.Corpo, Ja));
return { con: { x: cf.x, y: af.y, z: cf.z }, pe: q(af, af.n, Ja + s(la, "afastTubo")) };
}
var Ec = { succao: [], retorno: [], hidroS: [], hidroR: [], aquec: [] };
var Fc = va.zFrente - s(la, "espCasa") - s(la, "passo");
function Gc(af) { return pa(J(wa, af, Fc)); }
function Hc(af) { return K(wa, Gc(af).x, Gc(af).z).x; }
function Ic(af) { return J(wa, Hc(af), va.zFrente + 0.05); }
var Jc = [];
Ua.filter(function (af) { return af.tipo === "coadeira" || af.tipo === "aspiracao"; }).forEach(function (af) { var bf = Dc(af); Jc.push({ id: af.id, nome: (af.tipo === "coadeira" ? "Coadeira " : "Aspiração ") + af.id.split("-").pop(), disp: [af], pe: bf.pe, sub: [{ de: bf.con, ate: { x: bf.pe.x, y: bf.con.y, z: bf.pe.z } }], dn: af.tipo === "coadeira" ? (qa.linhas.coadeira || {}).dn : (qa.linhas.aspiracao || {}).dn, papel: af.tipo }); });
if (mb.length) {
var Kc = (qa.linhas.fundo || {}).dn || ic, Lc, Mc = [];
var Nc = mb.map(function (af) { var bf = E(W.avaliarFam, "hid-pisc-ralo", af.inst, "ligacao") || { x: j(af.inst.Grelha, 0) / 2, y: 0 }; return { r: af, y: m(af.y + bf.y), off: bf.x }; });
if (Nc.length === 2) {
Lc = { x: (Nc[0].r.x + Nc[1].r.x) / 2, z: (Nc[0].r.z + Nc[1].r.z) / 2 };
var Oc = Math.min(Nc[0].y, Nc[1].y);
Nc.forEach(function (af) { var bf = { x: (Lc.x - af.r.x) / (p(Lc, af.r) || 1), z: (Lc.z - af.r.z) / (p(Lc, af.r) || 1) }; af.r.rotY = m(Math.atan2(-bf.z, bf.x)); var cf = q(af.r, bf, af.off); Mc.push({ de: { x: cf.x, y: af.y, z: cf.z }, ate: { x: Lc.x, y: Oc, z: Lc.z } }); });
Lc.y = Oc;
} else {
var Gb = Nc[0], Pc = Ia.slice().sort(function (af, bf) { return v(Gb.r, af.a, af.b) - v(Gb.r, bf.a, bf.b); })[0];
Gb.r.rotY = m(Math.atan2(-Pc.n.z, Pc.n.x));
var Qc = q(Gb.r, Pc.n, Gb.off); Lc = { x: m(Qc.x), y: Gb.y, z: m(Qc.z) };
}
var Rc = Ia.slice().sort(function (af, bf) { return v(Lc, af.a, af.b) - v(Lc, bf.a, bf.b); })[0], Sc = v(Lc, Rc.a, Rc.b), Tc = q(Lc, Rc.n, Sc + Ja + s(la, "afastTubo"));
Mc.push({ de: { x: Lc.x, y: Lc.y, z: Lc.z }, ate: { x: Tc.x, y: Lc.y, z: Tc.z } });
mb.forEach(function (af) { sa.forEach(function (bf) { if (bf.id === af.id) bf.rotY = af.rotY; }); });
Jc.push({ id: da + "-fundo", nome: "Ralos de fundo", disp: mb, pe: Tc, sub: Mc, dn: Kc, papel: "fundo" });
}
var Uc = [];
if (Jb.length === 2) {
var Vc = Dc(Jb[0]), Wc = Dc(Jb[1]), Xc = { x: (Vc.pe.x + Wc.pe.x) / 2, z: (Vc.pe.z + Wc.pe.z) / 2 };
Uc.push({ id: da + "-hidroS", nome: "Sucção da hidro", disp: Jb, pe: Xc, sub: [{ de: Vc.con, ate: { x: Vc.pe.x, y: Vc.con.y, z: Vc.pe.z } }, { de: Wc.con, ate: { x: Wc.pe.x, y: Wc.con.y, z: Wc.pe.z } }], par: [Vc.pe, Wc.pe], dn: (qa.linhas.hidroSuccao || {}).dn, papel: "hidroS" });
}
Jc.sort(function (af, bf) { return K(wa, af.pe.x, af.pe.z).x - K(wa, bf.pe.x, bf.pe.z).x; });
var Yc = s(la, "passoSlot");
Jc.forEach(function (af, bf) { af.slotX = va.x.slot0 + Yc * (bf + 0.5); });
Uc.forEach(function (af) { af.slotX = va.x.hidro != null ? va.x.hidro - va.B2.C / 2 - Yc : va.x.retorno + Yc; });
var Zc = va.x.retorno, _c = va.x.hidro != null ? va.x.hidro + va.B2.C / 2 + Yc : null;
var $c = [], ad = [];
function bd(af, bf) { $c.push(af); ad.push(bf); }
Jc.concat(Uc).forEach(function (af) { bd(af.pe, "S"); bd(Gc(af.slotX), "S"); i(af.par).forEach(function (bf) { bd(bf, "S"); }); });
var cd = Ua.filter(function (af) { return af.tipo === "retorno"; }), dd = Ua.filter(function (af) { return af.tipo === "hidro"; });
cd.forEach(function (af) { bd(Dc(af).pe, "R"); });
dd.forEach(function (af) { bd(Dc(af).pe, "H"); });
bd(Gc(Zc), "R"); if (_c != null) bd(Gc(_c), "H");
var ed = la.aquecimento || {}, fd = ed.tipo === "solar" || ed.tipo === "bomba_calor" ? T(wa, va, ka, ia, la, qa, pa) : null;
if (fd) [fd.fora, fd.off, fd.pRiser, fd.pR2].forEach(function (af) { if (af) bd(af, "A"); });
var gd = null, hd = m(tc + s(la, "camadaRetorno") / 2);
if ($b) {
var id = va.C / 2 + s(la, "espCasa") + s(la, "afastEspera"), jd = i(ia.caixas).filter(function (af) { return af && af.tipo === "parede"; });
var kd = [id, -id].map(function (af, bf) { var cf = pa(J(wa, af, 0)); cf.d = jd.length ? Math.min.apply(null, jd.map(function (df) { return p(cf, { x: df.cx, z: df.cz }); })) : bf; return cf; });
kd.sort(function (af, bf) { return af.d - bf.d; });
gd = { x: kd[0].x, z: kd[0].z };
bd(gd, "W"); bd($b.base, "W");
}
var ld = xa.destDesc, md = xa.famCx, nd = xa.sepD, od = xa.livreDesc, pd = xa.dnSai, qd = xa.dnDr, rd = xa.instCx, sd = xa.instPoco;
var td = xa.ok ? O(ka, ra, wa, xa.zona, la) : null;
var ud = null;
if (xa.ok && !td) {
var vd = m(ka.yBorda), wd = m(Ba + va.H - s(la, "folgaTetoDreno"));
var xd = h() && h().SISTEMAS && h().SISTEMAS[ld], yd = h() && h().inclinacaoMinima ? j(h().inclinacaoMinima(ld, pd), 0) : 0;
ud = { xc: xa.xc, zc: xa.zc, zDesc: xa.zDesc, yTopo: vd, yDt: wd, zFora: xa.zFora, xp: xa.xp, zp: xa.zp, xDr: xa.xDr, cChg: xa.cChg, cChgD: xa.cChgD, cSai: xa.cSai, cPoco: xa.cPoco, iMin: yd, material: xd ? xd.material : null };
} else if (td) {
var zd = P(ka, ia, W.avaliarFam, la, va, ya);
_("pisc.descarte.destino", "a caixa receptora do descarte (com a drenagem da casa de máquinas e a espera da saída) não cabe atrás da casa de máquinas: invadiria " + td + ". Descarte e drenagem ficaram em ESPERA — arraste a casa de máquinas para um lugar com espaço atrás, ou ligue na rede pluvial ou de esgoto com descarga LIVRE (NBR 10339 5.4.4.14 a)", { tipo: "moverCM", sugestao: zd });
$("Caixa receptora do descarte não lançada: atrás da casa de máquinas ela invadiria " + td + ". Mova a casa de máquinas para um lugar com espaço atrás.", { tipo: "moverCM", sugestao: zd });
} else _("pisc.descarte.destino", "a caixa receptora do descarte não pôde ser montada (sem a separação livre da norma ou sem a família): ligar o descarte e a drenagem na rede pluvial ou de esgoto com descarga LIVRE (NBR 10339 5.4.4.14 a)", { tipo: "destino", sistema: "pisc_dreno" });
var Ad = new Q(ka, wa, va, ra, la, $c); Ad.montar($c);
$c.forEach(function (af, bf) { Ad.reserva[Ad.chave(af)] = ad[bf]; });
if (ud) {
var Bd = function (af, bf, cf, df) { Ad.bloquear(J(wa, af, bf), J(wa, cf, df)); };
Bd(ud.xp, ud.zFora, ud.xDr, ud.zFora); Bd(ud.xDr, ud.zFora, ud.xDr, ud.zDesc);
[-1, 0, 1].forEach(function (af) { var bf = af * ud.cSai.z * 0.75; Bd(ud.xc - ud.cSai.z - s(la, "passo"), ud.zc + bf, ud.xc + ud.cSai.z + s(la, "passo"), ud.zc + bf); });
Bd(ud.xc, ud.zc + ud.cSai.z, ud.xc, ud.zc + ud.cSai.z + s(la, "saidaCaixa"));
}
var Cd = va.zFundo, Dd = va.zFundo + s(la, "espCasa") + 0.7;
var Ed = [va.x.filtro].concat(fd ? [K(wa, fd.fora.x, fd.fora.z).x, K(wa, fd.off.x, fd.off.z).x] : []);
Ed.forEach(function (af) { Ad.bloquear(J(wa, af, Cd), J(wa, af, Dd)); });
var Fd = [];
function Gd(af, bf, cf, df, ef) {
var ff = {}; ff[Ad.chave(af)] = 1; ff[Ad.chave(bf)] = 1;
var gf = Ad.rota(af, bf, cf, df, ff);
if (gf) return gf.map(function (lf) { return { x: lf.x, y: cf, z: lf.z }; });
var hf = m(cf - s(la, "camadaRetorno")), jf = Ad.rota(af, bf, hf, df + "2", ff);
if (jf) { var kf = jf.map(function (lf) { return { x: lf.x, y: hf, z: lf.z }; }); return [{ x: af.x, y: cf, z: af.z }].concat(kf, [{ x: bf.x, y: cf, z: bf.z }]); }
Fd.push(ef); Z.falhasRota = (Z.falhasRota || []).concat([{ nome: ef, a: af, b: bf, camada: df }]);
return [af, { x: bf.x, z: af.z }, bf].map(function (lf) { return { x: lf.x, y: cf, z: lf.z }; });
}
var Hd = null, Id = [];
function Jd(af, bf, cf, df, ef) {
var ff = af.dn || ic;
af.sub.forEach(function (sf) { Bc(bf, ff, sf.de, sf.ate, "sucção", af.id); });
var gf = af.par ? null : { x: af.pe.x, y: cf, z: af.pe.z };
if (af.par) {
af.sub.forEach(function (sf) { Bc(bf, ff, sf.ate, { x: sf.ate.x, y: cf, z: sf.ate.z }, "sucção", af.id); });
var hf = { x: af.par[0].x, y: cf, z: af.par[0].z }, jf = { x: af.par[1].x, y: cf, z: af.par[1].z }, kf = { x: af.pe.x, y: cf, z: af.pe.z };
Cc(bf, ff, Gd(af.par[0], af.pe, cf, df, af.nome + " (interligação)"), "sucção", af.id); Cc(bf, ff, Gd(af.par[1], af.pe, cf, df, af.nome + " (interligação)"), "sucção", af.id);
gf = kf; void hf; void jf;
} else { var lf = af.sub[af.sub.length - 1].ate; Bc(bf, ff, lf, gf, "sucção", af.id); }
var mf = Gc(af.slotX), nf = Gd(af.pe, mf, cf, df, af.nome);
Cc(bf, ff, nf, "sucção", af.id);
var pf = Ic(af.slotX), qf = J(wa, Hc(af.slotX), va.zEq);
Bc(bf, ff, { x: mf.x, y: cf, z: mf.z }, { x: pf.x, y: cf, z: pf.z }, "sucção", af.id);
Bc(bf, ff, { x: pf.x, y: cf, z: pf.z }, { x: pf.x, y: ac, z: pf.z }, "sucção", af.id);
var rf = { x: (pf.x + qf.x) / 2, z: (pf.z + qf.z) / 2 };
Bc(bf, ff, { x: pf.x, y: ac, z: pf.z }, { x: qf.x, y: ac, z: qf.z }, "sucção", af.id);
ta({ op: "familia", id: af.id + "-reg", famId: "hid-pisc-registro", tipoId: "t-padrao", x: m(rf.x), y: ac, z: m(rf.z), rotY: m(wa.rotY + Math.PI / 2), inst: { DN: ff, Sistema: bf } }, "registro");
return { bar: { x: qf.x, y: ac, z: qf.z }, xl: Hc(af.slotX), dn: ff };
}
Jc.forEach(function (af) { Id.push(Jd(af, "pisc_succao", sc, "S", null)); });
var Kd = J(wa, va.x.bomba + va.B1.cs.x, va.zEq);
if (Id.length) {
Id.sort(function (af, bf) { return af.xl - bf.xl; });
for (var Ld = 0; Ld < Id.length; Ld++) { var Md = Ld + 1 < Id.length ? Id[Ld + 1].bar : { x: Kd.x, y: ac, z: Kd.z }; Bc("pisc_succao", ic, Id[Ld].bar, Md, "barrilete", da + "-barrilete"); }
}
var Nd = J(wa, va.x.bomba + va.B1.cr.x, va.zEq), Od = J(wa, va.x.filtro + va.F.ce.x, va.zEq);
var Pd = m(Ba + va.B1.cr.y);
Bc("pisc_retorno", jc, { x: Nd.x, y: Pd, z: Nd.z }, { x: Nd.x, y: bc, z: Nd.z }, "recalque", da + "-recalque");
Bc("pisc_retorno", jc, { x: Nd.x, y: bc, z: Nd.z }, { x: Od.x, y: bc, z: Od.z }, "recalque", da + "-recalque");
var Qd = J(wa, va.x.filtro + va.F.cs.x, va.zEq), Rd = J(wa, Hc(Zc), va.zEq), Sd = Gc(Zc), Td = Ic(Zc);
var Ud = la.aquecimento || {}, Vd = Ud.tipo === "solar" || Ud.tipo === "bomba_calor";
if (Vd && fd) {
var Wd = bc, Xd = jc / 1000 * 1.2, Yd = function (af, bf) { var cf = J(wa, af, va.zEq + (bf || 0)); return { x: cf.x, y: Wd, z: cf.z }; };
[["T1", fd.xT1, "ida"], ["T2", fd.xT2, "volta"]].forEach(function (af) { var bf = J(wa, af[1], va.zEq); ta({ op: "familia", id: da + "-deriv-" + af[2], famId: "hid-pisc-derivacao", tipoId: "t-padrao", x: bf.x, y: Wd, z: bf.z, rotY: m(wa.rotY), inst: { DN: jc } }, "registro"); });
Bc("pisc_retorno", jc, { x: Qd.x, y: bc, z: Qd.z }, Yd(fd.xT1 - Xd), "retorno", da + "-retorno");
Bc("pisc_retorno", jc, Yd(fd.xT1 + Xd), Yd(fd.xT2 - Xd), "retorno", da + "-retorno");
Bc("pisc_retorno", jc, Yd(fd.xT2 + Xd), { x: Rd.x, y: bc, z: Rd.z }, "retorno", da + "-retorno");
var Zd = J(wa, (fd.xT1 + fd.xT2) / 2, va.zEq);
ta({ op: "familia", id: da + "-reg-bypass", famId: "hid-pisc-registro", tipoId: "t-padrao", x: Zd.x, y: Wd, z: Zd.z, rotY: m(wa.rotY), inst: { DN: jc, Sistema: "pisc_retorno" } }, "registro");
fd.T1 = Yd(fd.xT1, Xd); fd.T2 = Yd(fd.xT2, Xd);
} else Bc("pisc_retorno", jc, { x: Qd.x, y: bc, z: Qd.z }, { x: Rd.x, y: bc, z: Rd.z }, "retorno", da + "-retorno");
Bc("pisc_retorno", jc, { x: Rd.x, y: bc, z: Rd.z }, { x: Rd.x, y: tc, z: Rd.z }, "retorno", da + "-retorno");
Bc("pisc_retorno", jc, { x: Rd.x, y: tc, z: Rd.z }, { x: Td.x, y: tc, z: Td.z }, "retorno", da + "-retorno");
Bc("pisc_retorno", jc, { x: Td.x, y: tc, z: Td.z }, { x: Sd.x, y: tc, z: Sd.z }, "retorno", da + "-retorno");
var _d = (qa.linhas.retornoRamal || {}).dn || jc;
function $d(af, bf, cf, df, ef, ff, gf, hf, jf) {
if (!af.length) return;
af = af.slice().sort(function (pf, qf) { return p(Dc(pf).pe, ef) - p(Dc(qf).pe, ef); });
var kf = [af.shift()]; while (af.length) { var lf = Dc(kf[kf.length - 1]).pe; af.sort(function (pf, qf) { return p(Dc(pf).pe, lf) - p(Dc(qf).pe, lf); }); kf.push(af.shift()); }
var mf = ef, nf = s(la, "passo");
kf.forEach(function (pf, qf) {
var rf = Dc(pf), sf = kf[qf + 1] ? Dc(kf[qf + 1]).pe : null;
var tf = rf.pe;
if (sf) {
var uf = sf.x - rf.pe.x, vf = sf.z - rf.pe.z, wf = Math.abs(uf) >= Math.abs(vf) ? (uf > 0 ? 1 : -1) : 0, xf = wf ? 0 : (vf > 0 ? 1 : -1);
var yf = { x: m(rf.pe.x - wf * nf), z: m(rf.pe.z - xf * nf) };
if (Ad.livreBase(yf, ff, null)) { Cc(bf, cf, Gd(mf, yf, ff, gf, hf + " → " + pf.id), "distribuição", jf); Bc(bf, cf, { x: yf.x, y: ff, z: yf.z }, { x: rf.pe.x, y: ff, z: rf.pe.z }, "distribuição", jf); tf = null; }
}
if (tf) Cc(bf, cf, Gd(mf, rf.pe, ff, gf, hf + " → " + pf.id), "distribuição", jf);
Bc(bf, df, { x: rf.pe.x, y: ff, z: rf.pe.z }, { x: rf.pe.x, y: rf.con.y, z: rf.pe.z }, "ramal", jf);
Bc(bf, df, { x: rf.pe.x, y: rf.con.y, z: rf.pe.z }, rf.con, "ramal", jf);
mf = rf.pe;
});
}
$d(cd, "pisc_retorno", jc, _d, Sd, tc, "R", "Retorno", da + "-retorno");
if (Uc.length && va.B2) {
var ae = Uc[0], be = ae.dn || ic, ce = Jd(ae, "pisc_hidro", sc, "S", null);
var de = J(wa, va.x.hidro + va.B2.cs.x, va.zEq), ee = m(Ba + va.B2.cs.y);
if (Math.abs(ee - ac) < 0.005) Bc("pisc_hidro", be, ce.bar, { x: de.x, y: ac, z: de.z }, "barrilete", da + "-hidroS");
else {
var fe = J(wa, va.x.hidro + va.B2.cs.x - s(la, "passo"), va.zEq);
Bc("pisc_hidro", be, ce.bar, { x: fe.x, y: ac, z: fe.z }, "barrilete", da + "-hidroS");
Bc("pisc_hidro", be, { x: fe.x, y: ac, z: fe.z }, { x: fe.x, y: ee, z: fe.z }, "barrilete", da + "-hidroS");
Bc("pisc_hidro", be, { x: fe.x, y: ee, z: fe.z }, { x: de.x, y: ee, z: de.z }, "barrilete", da + "-hidroS");
}
var ge = J(wa, va.x.hidro + va.B2.cr.x, va.zEq), he = J(wa, Hc(_c), va.zEq), ie = Gc(_c), je = Ic(_c), ke = (qa.linhas.hidroRecalque || {}).dn || jc;
var le = m(Ba + va.B2.cr.y);
Bc("pisc_hidro", ke, { x: ge.x, y: le, z: ge.z }, { x: ge.x, y: le + 0.1, z: ge.z }, "recalque", da + "-hidroR");
Bc("pisc_hidro", ke, { x: ge.x, y: le + 0.1, z: ge.z }, { x: he.x, y: le + 0.1, z: he.z }, "recalque", da + "-hidroR");
Bc("pisc_hidro", ke, { x: he.x, y: le + 0.1, z: he.z }, { x: he.x, y: uc, z: he.z }, "recalque", da + "-hidroR");
Bc("pisc_hidro", ke, { x: he.x, y: uc, z: he.z }, { x: je.x, y: uc, z: je.z }, "recalque", da + "-hidroR");
Bc("pisc_hidro", ke, { x: je.x, y: uc, z: je.z }, { x: ie.x, y: uc, z: ie.z }, "recalque", da + "-hidroR");
$d(dd, "pisc_hidro", ke, (qa.linhas.hidroRamal || {}).dn || ke, ie, uc, "H", "Hidromassagem", da + "-hidroR");
}
var me = J(wa, va.x.filtro + va.F.cd.x, va.zEq + va.F.cd.z), ne = J(wa, va.x.filtro, va.zFundo + s(la, "espCasa") + s(la, "afastDescarte"));
var oe = qa.dreno && qa.dreno.separacao_m, pe = null;
if (!ud) Bc("pisc_dreno", jc, { x: me.x, y: bc, z: me.z }, { x: ne.x, y: bc, z: ne.z }, "descarte", da + "-descarte", "p2");
else {
var qe = function (af, bf, cf) { var df = J(wa, af, bf); return { x: df.x, y: cf, z: df.z }; };
var re = J(wa, ud.xc, ud.zc), se = m(ud.yTopo + ud.cChg.y);
ta({ op: "familia", id: da + "-caixa-descarte", famId: md, tipoId: "t-padrao", x: re.x, y: ud.yTopo, z: re.z, rotY: m(wa.rotY), inst: rd }, "descarte");
Bc("pisc_dreno", jc, { x: me.x, y: bc, z: me.z }, { x: ne.x, y: bc, z: ne.z }, "descarte", da + "-descarte");
Bc("pisc_dreno", jc, { x: ne.x, y: bc, z: ne.z }, { x: ne.x, y: se, z: ne.z }, "descarte", da + "-descarte");
Bc("pisc_dreno", jc, { x: ne.x, y: se, z: ne.z }, qe(va.x.filtro, ud.zc, se), "descarte", da + "-descarte");
var te = J(wa, ud.xp, ud.zp), ue = m(Ba + ud.cPoco.y);
ta({ op: "familia", id: da + "-poco-drenagem", famId: "hid-pisc-poco-drenagem", tipoId: "t-padrao", x: te.x, y: Ba, z: te.z, rotY: m(wa.rotY), inst: sd }, "drenagem");
Cc("pisc_dreno", qd, [qe(ud.xp, ud.zp, ue), qe(ud.xp, ud.zp, ud.yDt), qe(ud.xp, ud.zFora, ud.yDt), qe(ud.xDr, ud.zFora, ud.yDt), qe(ud.xDr, ud.zDesc, ud.yDt), qe(ud.xDr, ud.zDesc, se), qe(ud.xDr, ud.zc, se)], "drenagem", da + "-drenagem");
var ve = m(ud.yTopo + ud.cSai.y), we = s(la, "saidaCaixa"), xe = J(wa, ud.xc, ud.zc + ud.cSai.z), ye = J(wa, ud.xc, ud.zc + ud.cSai.z + we);
var ze = ta({ op: "trecho", id: da + "-saida-descarte", sistema: ld, dn: pd, p1: { x: xe.x, y: ve, z: xe.z }, p2: { x: ye.x, y: m(ve - ud.iMin / 100 * we), z: ye.z }, continua: "p2" }, "tubo");
if (ud.material) ze.material = ud.material;
pe = { id: da + "-caixa-descarte", destino: ld, livre: ud.cChg.y, livreMin: oe, x: re.x, z: re.z, yTopo: ud.yTopo };
aa("pisc.descarte.destino", "Descarte do filtro (lavagem e esvaziamento, pela seletora) e drenagem da casa de máquinas numa CAIXA RECEPTORA fora da parede do fundo: as duas chegadas terminam ABERTAS " + n(ud.cChg.y) + " m acima do topo da caixa (mínimo " + n(oe) + " m = máx(2 × D; 0,30) — NBR 10339 5.4.4.14 a) e a caixa sai para a rede " + (ld === "esgoto" ? "de ESGOTO" : "PLUVIAL") + " (padrão: pluvial; troque em 'Descarte do filtro' conforme a prefeitura). Visor de lavagem na saída da seletora (5.4.4.16). A espera da saída (DN " + pd + " — CRITÉRIO DO PROJETISTA: o menor tubo de rede enterrada; confira com a prefeitura — na declividade mínima da norma) liga na rede da obra.");
aa("pisc.casa.drenagem", "Drenagem da casa de máquinas: poço com grelha no canto do fundo, bomba submersível automática (boia) e válvula de retenção; o recalque (DN " + qd + " — CRITÉRIO DO PROJETISTA: bocal comum de bomba submersível; confira na ficha da bomba escolhida) corre sob a laje, sai pelo fundo e descarrega LIVRE na caixa receptora (NBR 10339 5.2.2: proteção contra inundação e dreno quando abaixo do solo).");
}
var Ae = null;
if (Vd) Ae = U(fd, wa, ka, la, Rd, bc, vc, Bc, Cc, Gd, ta, aa, _, da, va, Ba, function (af, bf, cf) { return E(W.avaliarFam, af, bf, cf); });
var Be = null;
if ($b && gd) {
var Ce = E(W.avaliarFam, "hid-pisc-reposicao", { Altura: $b.livre, Alcance: $b.alcance, DN: Xb }, "entrada") || { x: 0, y: 0, z: 0 };
ta({ op: "familia", id: da + "-reposicao", famId: "hid-pisc-reposicao", tipoId: "t-padrao", x: $b.base.x, y: m(ka.yBorda), z: $b.base.z, rotY: $b.rotY, inst: { Altura: $b.livre, Alcance: $b.alcance, DN: Xb } }, "dispositivo");
var De = Gd(gd, $b.base, hd, "W", "Reposição");
Cc("pisc_reposicao", Xb, De, "reposição", da + "-reposicao");
Bc("pisc_reposicao", Xb, { x: $b.base.x, y: hd, z: $b.base.z }, { x: $b.base.x, y: m(ka.yBorda + Ce.y), z: $b.base.z }, "reposição", da + "-reposicao");
var Ee = sa.filter(function (af) { return af.op === "trecho" && af.sistema === "pisc_reposicao"; });
Ee.forEach(function (af) { delete af.aplicacao; });
if (Ee.length) {
Ee[0].continua = "p1";
var Fe = Ee[0].p1, Ge = Ee[0].p2, He = { x: m((Fe.x + Ge.x) / 2), y: Fe.y, z: m((Fe.z + Ge.z) / 2) };
ta({ op: "familia", id: da + "-reposicao-reg", famId: "hid-pisc-registro", tipoId: "t-padrao", x: He.x, y: He.y, z: He.z, rotY: m(Math.atan2(-(Ge.z - Fe.z), Ge.x - Fe.x)), inst: { DN: Xb, Sistema: "pisc_reposicao" } }, "registro");
}
Be = { id: da + "-reposicao", livre: $b.livre, dn: Xb, espera: { x: gd.x, y: hd, z: gd.z } };
aa("pisc.reposicao", "Reposição de água potável por uma BICA na borda (lado " + ($b.lado + 1) + "), com registro: a boca fica " + n($b.livre) + " m acima da borda (nível de transbordamento) — mínimo máx(2 × D; " + n(Yb) + ") da NBR 10818 4.2.2 + " + n(s(la, "folgaLivre")) + " m de folga: a rede potável nunca encosta na água do tanque. A linha (DN " + Xb + " — CRITÉRIO DO PROJETISTA: ponto de água fria comum, a reposição é por registro e de vazão pequena — PVC soldável) nasce na ESPERA ao lado da casa de máquinas, com registro, e liga no ramal de água fria da obra (a reposição é manual, fora do pico: fora da vazão de pico do prédio).");
}
var Ie = {};
wc.forEach(function (af) { (Ie[af.linha] = Ie[af.linha] || []).push(af); });
function Je(af) {
var bf = {}, cf = 0, df = 0, ef = 0;
af.forEach(function (ff) { [ff.a, ff.b].forEach(function (gf, hf) { var jf = m(gf.x) + "|" + m(gf.y) + "|" + m(gf.z), kf = hf ? ff.a : ff.b, lf = ff.L || 1; (bf[jf] = bf[jf] || []).push({ x: (kf.x - gf.x) / lf, y: (kf.y - gf.y) / lf, z: (kf.z - gf.z) / lf }); }); });
Object.keys(bf).forEach(function (ff) {
var gf = bf[ff], hf = gf.length;
if (hf === 2) { var jf = gf[0].x * gf[1].x + gf[0].y * gf[1].y + gf[0].z * gf[1].z; if (jf > -1 + 1e-3) cf++; }
else if (hf >= 3) {
var kf = false; for (var lf = 0; lf < hf; lf++) for (var mf = lf + 1; mf < hf; mf++) if (gf[lf].x * gf[mf].x + gf[lf].y * gf[mf].y + gf[lf].z * gf[mf].z < -1 + 1e-3) kf = true;
if (kf) ef++; else df++;
}
});
return { joelho_90: cf, te90_passagem_direta: ef, te90_saida_lado: df, registro_gaveta_aberto: 1 };
}
var Ke = [];
var Le = qa.vazao.Q_m3h;
Object.keys(Ie).forEach(function (af) {
var bf = Ie[af], cf = 0; bf.forEach(function (jf) { cf += jf.L; });
var df = bf[0].sis, ef = df === "pisc_succao" || (df === "pisc_hidro" && /hidroS/.test(af)) ? "succao" : "recalque", ff = bf[0].papel;
var gf = df === "pisc_hidro" ? (qa.hidro && qa.hidro.Q_m3h) : (af === da + "-barrilete" ? Le : (/coadeira/.test(af) ? Le * 0.8 : Le));
var hf = bf.reduce(function (jf, kf) { return Math.max(jf, kf.dn); }, 0);
if (df === "pisc_aquec") gf = qa.aquecimento && qa.aquecimento.solar ? qa.aquecimento.solar.Q_m3h : null;
if (df === "pisc_dreno") gf = af === da + "-drenagem" ? null : (qa.dreno ? qa.dreno.Q_m3h : null);
if (df === "pisc_reposicao") gf = null;
Z.linhas.push({ id: af, sistema: df, conjunto: ef, Q: m(gf || 0), dn: hf, L: m(cf), trechos: bf.length, pecas: Je(bf) });
if (df !== "pisc_hidro" && df !== "pisc_aquec" && df !== "pisc_dreno" && df !== "pisc_reposicao") Ke.push({ papel: af, conjunto: ef, Q: gf || Le, dn: hf, L: cf, pecas: Je(bf) });
});
var Me = k(la); Me.linhasReais = Ke; Me.yBomba = ac;
Me.linhasHidro = Z.linhas.filter(function (af) { return af.sistema === "pisc_hidro"; }).map(function (af) { return { papel: af.id, conjunto: af.conjunto, Q: af.Q, dn: af.dn, L: af.L, pecas: af.pecas }; });
if (Ae && Ae.bomba) {
var Ne = qa.aquecimento && qa.aquecimento.solar && qa.aquecimento.solar.Q_m3h, Oe = f().contexto(), Pe = 0, Qe = [];
if (Ne) {
wc.filter(function (af) { return af.sis === "pisc_aquec"; }).reduce(function (af, bf) { (af[bf.linha] = af[bf.linha] || []).push(bf); return af; }, (function () { var af = {}; return af; })());
[da + "-aquecIda", da + "-aquecVolta"].forEach(function (af) {
var bf = wc.filter(function (ef) { return ef.linha === af; }); if (!bf.length) return;
var cf = 0; bf.forEach(function (ef) { cf += ef.L; });
var df = c().perdaLinha(Oe, Ne, bf[0].dn, cf, Je(bf), null, "circuito solar");
if (df.ok) { Pe += df.hf; Qe.push({ papel: af, Q: Ne, dn: bf[0].dn, L: df.L, Leq: df.Leq, v: df.v, hf: df.hf }); }
});
var Re = { estatica: j(Ae.hEstatico, 0), K: Pe / (Ne * Ne), amt: m(j(Ae.hEstatico, 0) + Pe), detalhe: Qe };
var Se = c().escolherBomba(Oe, Ne, Re, null, null, { tipos: ["motobomba"], bomba: la.bombaAquec }, "bomba do aquecimento");
Ae.estimativa = Re; Ae.escolha = Se;
var Te = Ae.bomba.x, Ue = Ae.bomba.B3;
ta({ op: "familia", id: da + "-bomba-aquec", famId: "hid-pisc-bomba-aquec", tipoId: "t-padrao", x: Te.x, y: Ba, z: Te.z, rotY: m(wa.rotY), inst: G(Ue, Se, fd.dn) }, "equipamento");
if (Se && Se.op) Z.verificacoes.push({ id: "pisc.aquec.bomba", nome: "Bomba do aquecimento solar (" + Se.codigo + "): vazão de operação ≥ vazão do circuito", valor: n(Se.op.Q), limite: "≥ " + n(Ne), unidade: "m³/h", ok: Se.op.Q >= Ne - o, status: Se.op.Q >= Ne - o ? "atende" : "nao_atende", fonte: Se.fonte + "; desnível " + n(Re.estatica) + " m + perdas " + n(Pe) + " mca" });
else _("pisc.aquec.bomba", "nenhuma motobomba do catálogo vence o circuito solar (" + n(Ne) + " m³/h a " + n(Re.amt) + " mca): escolha com o fabricante");
}
}
var Ve = c().dimensionar(ka, Me);
Z.dim = Ve;
Ve.decisoes.forEach(function (af) { Z.decisoes.push(af); });
Ve.pendencias.forEach(function (af) { if (!Z.pendencias.some(function (bf) { return bf.chave === af.chave; })) Z.pendencias.push(af); });
Ve.verificacoes.forEach(function (af) { Z.verificacoes.push(af); });
if (Fd.length) $("Traçado sem caminho livre para: " + Fd.join(", ") + " — ficou em L direto (pode cruzar obstáculo). Arraste a casa de máquinas para um lugar mais aberto.", { tipo: "moverCM", sugestao: P(ka, ia, W.avaliarFam, la, va, ya) });
var We = Ve.verificacoes.filter(function (af) { return af.status === "nao_atende" && /^pisc\.(npsh|autoescorva|bomba)/.test(af.id); });
if (We.length) {
var Xe = P(ka, ia, W.avaliarFam, la, va, ya);
We.forEach(function (af) {
var bf = [];
if (Xe && wa.origem === "usuario") bf.push({ tipo: "moverCM", x: Xe.x, z: Xe.z, texto: "Voltar a casa de máquinas para o melhor lugar" });
if (Aa === "superficie") bf.push({ tipo: "param", campo: "cmNivel", valor: "afogada", texto: "Enterrar a casa (bomba afogada)" });
$("Com a casa de máquinas nesta posição: " + af.nome + " = " + af.valor + " (limite " + af.limite + " " + af.unidade + ") — NÃO ATENDE.", bf[0] || null);
Z.avisos[Z.avisos.length - 1].acoes = bf;
});
}
if (!Ve.equipamentos.bomba) {
var Ye = wa.origem === "usuario" ? P(ka, ia, W.avaliarFam, la, va, ya) : null, Ze = [];
if (Aa === "superficie") Ze.push({ tipo: "param", campo: "cmNivel", valor: "afogada", texto: "Enterrar a casa (bomba afogada)" });
if (Ye) Ze.push({ tipo: "moverCM", x: Ye.x, z: Ye.z, texto: "Voltar a casa de máquinas para o melhor lugar" });
$("Com a casa de máquinas nesta posição nenhuma motobomba do catálogo atende: " + n(Le) + " m³/h a " + n(Ve.estimativa && Ve.estimativa.amt) + " mca" + (Aa === "superficie" ? ", com a bomba " + n(ac - ka.yAgua) + " m ACIMA do nível da água (autoescorva do fabricante)" : "") + " — NÃO ATENDE.", Ze[0] || null);
Z.avisos[Z.avisos.length - 1].acoes = Ze;
}
var _e = {}; Ua.forEach(function (af) { var bf = af.tipo === "ralo" ? null : Dc(af); if (bf) _e[m(bf.con.x) + "|" + m(bf.con.y) + "|" + m(bf.con.z)] = 1; });
var $e = t(wa.x, wa.z, Math.cos(wa.rotY), -Math.sin(wa.rotY), va.C / 2 + s(la, "espCasa") + s(la, "passo"), va.L / 2 + s(la, "espCasa") + s(la, "passo"));
C(Z, { disps: Ua, ralos: mb, D: qa.dispositivos, dim: Ve, yA: Ha, g: ka, deR: jc, ctx: eb, caixa: pe, repos: Be, tubos: wc, dispCon: _e, naCasa: function (af) { return u($e, af.x, af.z, 0); } });
if (Ve.aspiracaoPorAlcance || qa.aspiracaoPorAlcance) Ua.filter(function (af) { return af.tipo === "aspiracao"; }).forEach(function (af) {
var bf = 0; ka.contorno.forEach(function (df) { bf = Math.max(bf, p(af, df)); });
var cf = Math.ceil((bf + j(ka.profFunda, 0)) * 2) / 2;
Z.verificacoes.push({ id: "pisc.aspiracao.alcance", nome: "Alcance do aspirador (" + af.id + "): mangueira especificada", valor: n(cf), limite: "≥ " + n(bf + j(ka.profFunda, 0)) + " (ponto mais longe + profundidade)", unidade: "m", ok: true, status: "atende", fonte: c().fonteTxt("pisc.bocal_aspiracao"), obs: "especificação de compra: mangueira do aspirador com no mínimo " + n(cf) + " m" });
aa("pisc.aspiracao.mangueira", "Mangueira do aspirador ESPECIFICADA com no mínimo " + n(cf) + " m: do dispositivo de aspiração " + af.id + " ao ponto mais longe do tanque (" + n(bf) + " m) mais a profundidade máxima (" + n(j(ka.profFunda, 0)) + " m) — o aspirador alcança todas as partes do tanque (NBR 10339 5.4.4.12.3 c).");
});
D(Z, Ve, la);
Z.dispositivos = Ua.map(function (af) { return { id: af.id, tipo: af.tipo, x: af.x, y: af.y, z: af.z, lado: af.lado }; });
Z.vala = { ySuccao: sc, yRetorno: tc, yHidro: uc, yAquecimento: vc };
Z.aquecimento = Ae;
Z.caixaDescarte = pe; Z.reposicao = Be;
Z.cm = wa;
Z.ops = ga.concat(sa);
Z.ok = true;
return Z;
}
function T(W, X, Y, Z, _, $, aa) {
var ba = _.aquecimento || {}, ca = $.aquecimento || {}, da = ($.linhas.solar || $.linhas.recalque || {}).dn || 50;
var ea = { tipo: ba.tipo, dn: da, A: ca };
var fa = X.x.filtro + X.F.cs.x, ga = X.x.retorno;
var ha = da / 1000 * 1.2;
ea.xT1 = fa + ha + 0.05; ea.xT2 = Math.max(ea.xT1 + 2 * ha + 0.12, ga - ha - 0.05);
var ia = X.zFundo + s(_, "espCasa") + 0.6;
ea.fora = aa(J(W, ea.xT1, ia)); ea.xT1 = K(W, ea.fora.x, ea.fora.z).x;
if (ea.xT1 - ha - fa < 0.05) { ea.fora = aa(J(W, ea.xT1 + s(_, "passo"), ia)); ea.xT1 = K(W, ea.fora.x, ea.fora.z).x; }
if (ea.xT2 - ea.xT1 < 2 * ha + 0.1) ea.xT2 = ea.xT1 + 2 * ha + 0.15;
ea.off = aa(J(W, ea.xT2, ia)); ea.xT2 = K(W, ea.off.x, ea.off.z).x;
if (ba.tipo === "bomba_calor") {
var ja = ca.bombaCalor, ka = ja && ja.norm || {};
ea.bc = ja; ea.W = z(ka.largura_mm) || 0.95; ea.Pr = z(ka.profundidade_mm) || 0.40; ea.H = z(ka.altura_mm) || 0.65;
ea.pBC = J(W, X.x.retorno, X.zFundo + s(_, "espCasa") + 0.6 + ea.Pr / 2 + 0.3);
return ea;
}
var la = ca.solar && ca.solar.nPlacas, ma = ca.solar && ca.solar.placa, na = ma && ma.norm || {};
ea.nPl = la; ea.pl = ma;
if (X.B3) {
var oa = X.x.aquec + X.B3.cr.x;
ea.fora = aa(J(W, oa, ia)); ea.xRecA = K(W, ea.fora.x, ea.fora.z).x; ea.xA = ea.xRecA - X.B3.cr.x;
}
ea.Lp = z(na.comprimento_mm) || z(na.largura_mm) || 3.0; ea.Wp = z(na.largura_mm && na.comprimento_mm ? Math.min(na.largura_mm, na.comprimento_mm) : null) || 0.5;
ea.Hp = 0.03; ea.instPl = {};
var pa = ma && g() ? g().doProduto("hid-pisc-coletor", A(ma)) : null;
if (pa) { ea.instPl = pa.inst; ea.Lp = j(pa.inst.Largura, ea.Lp); ea.Wp = j(pa.inst.Profundidade, ea.Wp); ea.Hp = j(pa.inst.Altura, ea.Hp); }
var qa = i(Z.caixas).filter(function (Ca) { return Ca && Ca.tipo === "laje"; }).map(function (Ca) { return { c: Ca, topo: Ca.cy + j(Ca.altura, 0) / 2 }; });
var ra = null;
qa.forEach(function (Ca) { var Da = p({ x: Ca.c.cx, z: Ca.c.cz }, W); if (!ra || Ca.topo > ra.topo + 0.5 || (Math.abs(Ca.topo - ra.topo) <= 0.5 && Da < ra.d)) ra = { l: Ca.c, topo: Ca.topo, d: Da }; });
if (!(ra && ra.topo > Y.yBorda + 1)) return ea;
var sa = ra.l, ta = Math.cos(j(sa.rotY, 0)), ua = Math.sin(j(sa.rotY, 0)), va = j(sa.comprimento, 0) / 2, wa = j(sa.espessura, 0) / 2;
var xa = [[-va, -wa], [va, -wa], [va, wa], [-va, wa]].map(function (Ca) { return { x: sa.cx + Ca[0] * ta + Ca[1] * ua, z: sa.cz - Ca[0] * ua + Ca[1] * ta, q: Ca }; });
xa.sort(function (Ca, Da) { return p(Ca, W) - p(Da, W); });
var ya = xa[0], za = ya.q[0] < 0 ? 1 : -1, Aa = ya.q[1] < 0 ? 1 : -1;
ea.laje = sa; ea.yTop = m(ra.topo); ea.calco = 0.05;
ea.dirX = { x: ta * za, z: -ua * za }; ea.dirZ = { x: ua * Aa, z: ta * Aa };
ea.cabe = Math.max(1, Math.floor((2 * va - 0.4) / ea.Wp));
ea.placas = Math.max(1, j(la, 1));
ea.pIni = q(q(ya, ea.dirX, 0.2 + ea.Wp / 2), ea.dirZ, 0.2 + ea.Lp / 2);
var Ba = q(q(ya, ea.dirX, -(s(_, "passo") * 3)), ea.dirZ, -(s(_, "passo") * 3));
ea.pRiser = aa(Ba); ea.pR2 = aa(q(Ba, ea.dirX, -(s(_, "passo") * 2)));
return ea;
}
function U(W, X, Y, Z, _, $, aa, ba, ca, da, ea, fa, ga, ha, ia, ja, ka) {
var la = W.dn, ma = { tipo: W.tipo };
var na = W.T1, oa = W.T2;
if (W.tipo === "bomba_calor") {
ea({ op: "familia", id: ha + "-bomba-calor", famId: "hid-pisc-bomba-calor", tipoId: "t-padrao", x: W.pBC.x, y: Y.yBorda, z: W.pBC.z, rotY: m(X.rotY), inst: { Largura: W.W, Profundidade: W.Pr, Altura: W.H, DN: la, Produto: W.bc ? W.bc.fabricante + " " + W.bc.codigo : "", Fonte: W.bc ? W.bc.fonte : "", A_conferir: !W.bc } }, "equipamento");
var pa = { Largura: W.W, Profundidade: W.Pr, Altura: W.H, DN: la };
var qa = ka ? ka("hid-pisc-bomba-calor", pa, "entrada") : null, ra = ka ? ka("hid-pisc-bomba-calor", pa, "saida") : null;
if (qa && ra) {
var sa = K(X, W.pBC.x, W.pBC.z), ta = K(X, W.fora.x, W.fora.z), ua = K(X, W.off.x, W.off.z);
var va = function (bb, cb, db) { var eb = J(X, bb, cb); return { x: eb.x, y: m(db), z: eb.z }; };
var wa = Y.yBorda + qa.y, xa = Y.yBorda + ra.y, ya = sa.x + qa.x, za = sa.z + qa.z;
ca("pisc_aquec", la, [na, { x: W.fora.x, y: na.y, z: W.fora.z }, va(ta.x, ta.z, wa), va(ta.x, za, wa), va(ya, za, wa)], "aquecimento", ha + "-aquecIda");
ca("pisc_aquec", la, [va(sa.x + ra.x, sa.z + ra.z, xa), va(ua.x, sa.z + ra.z, xa), va(ua.x, ua.z, xa), { x: W.off.x, y: oa.y, z: W.off.z }, oa], "aquecimento", ha + "-aquecVolta");
fa("pisc.aquec.bc.ligacao", "Ida e volta ligadas aos bocais da bomba de calor na posição da família de reserva (o catálogo não dá a cota dos bocais): confira no modelo comprado e ajuste o último trecho.");
} else {
ba("pisc_aquec", la, na, { x: W.fora.x, y: na.y, z: W.fora.z }, "aquecimento", ha + "-aquecIda", "p2");
ba("pisc_aquec", la, oa, { x: W.off.x, y: oa.y, z: W.off.z }, "aquecimento", ha + "-aquecVolta", "p2");
ga("pisc.aquec.bc.ligacao", "ligar as esperas de ida e volta à bomba de calor conforme a posição dos bocais do modelo escolhido (o catálogo não dá a cota dos bocais)");
}
fa("pisc.aquec.bc", "Bomba de calor ao lado da casa de máquinas (ao ar livre), em DERIVAÇÃO do retorno com by-pass e registros: o fabricante do filtro pede o aquecedor fora da linha do filtro (manual Sodramar FM, PDF p.19).");
return ma;
}
if (!W.nPl) ga("pisc.solar.placas", "número de placas coletoras não calculado (sem a regra do fabricante): lançada 1 placa de referência");
if (ia && ia.B3 && W.xA != null) {
var Aa = ia.B3, Ba = ia.zEq + ia.prof / 2 + 0.12, Ca = m($ + 0.15), Da = m(Ca + 0.15), Ea = m(ja + Aa.cs.y), Fa = m(ja + Aa.cr.y);
var Ga = function (bb, cb, db) { var eb = J(X, bb, cb); return { x: eb.x, y: db, z: eb.z }; };
var Ha = K(X, na.x, na.z).x, Ia = W.xA + Aa.cs.x - 0.12;
var Ja = [na, Ga(Ha, Ba, $), Ga(Ha, Ba, Ca), Ga(Ia, Ba, Ca), Ga(Ia, ia.zEq, Ca), Ga(Ia, ia.zEq, Ea), Ga(W.xA + Aa.cs.x, ia.zEq, Ea)];
ca("pisc_aquec", la, Ja, "aquecimento", ha + "-aquecIda");
ca("pisc_aquec", la, [Ga(W.xRecA, ia.zEq, Fa), Ga(W.xRecA, ia.zEq, Da), { x: W.fora.x, y: Da, z: W.fora.z }, { x: W.fora.x, y: aa, z: W.fora.z }], "aquecimento", ha + "-aquecIda");
ma.bomba = { x: Ga(W.xA, ia.zEq, ja), B3: Aa };
} else {
ba("pisc_aquec", la, na, { x: W.fora.x, y: na.y, z: W.fora.z }, "aquecimento", ha + "-aquecIda");
ba("pisc_aquec", la, { x: W.fora.x, y: na.y, z: W.fora.z }, { x: W.fora.x, y: aa, z: W.fora.z }, "aquecimento", ha + "-aquecIda", W.laje ? null : "p2");
}
ba("pisc_aquec", la, oa, { x: W.off.x, y: oa.y, z: W.off.z }, "aquecimento", ha + "-aquecVolta");
ba("pisc_aquec", la, { x: W.off.x, y: oa.y, z: W.off.z }, { x: W.off.x, y: aa, z: W.off.z }, "aquecimento", ha + "-aquecVolta", W.laje ? null : "p2");
if (!W.laje) {
ga("pisc.solar.telhado", "sem laje/telhado acima do térreo no modelo: as placas coletoras ficam a posicionar no projeto de cobertura (esperas de ida e volta fora da casa de máquinas)");
ma.esperas = true;
return ma;
}
var Ka = Math.min(W.placas, W.cabe);
if (W.placas > W.cabe) ga("pisc.solar.area", W.placas + " placas não cabem numa fila sobre a laje " + W.laje.id + " (cabem " + W.cabe + "): o resto fica para o projeto de cobertura");
var La = m(Math.atan2(-W.dirX.z, W.dirX.x));
for (var Ma = 0; Ma < Ka; Ma++) {
var Na = q(W.pIni, W.dirX, Ma * W.Wp);
ea({ op: "familia", id: ha + "-coletor" + (Ma + 1), famId: "hid-pisc-coletor", tipoId: "t-padrao", x: m(Na.x), y: m(W.yTop + W.calco), z: m(Na.z), rotY: m(La + Math.PI / 2), inst: F(W.instPl, { Largura: m(W.Lp), Profundidade: m(W.Wp), Altura: m(W.Hp), DN: la, Produto: W.pl ? W.pl.fabricante + " " + W.pl.codigo : "", Fonte: W.pl ? W.pl.fonte : "", A_conferir: !W.pl }) }, "equipamento");
}
var Oa = { x: W.dirX.z, z: -W.dirX.x }, Pa = m(W.yTop + W.calco + W.Hp / 2);
var Qa = [], Ra = [], Sa = [], Ta = [], Ua = s(Z, "passo") * 1.5;
for (var Va = 0; Va < Ka; Va++) { var Wa = q(W.pIni, W.dirX, Va * W.Wp); Qa.push(q(Wa, Oa, -W.Lp / 2)); Ra.push(q(Wa, Oa, W.Lp / 2)); Sa.push(q(Wa, Oa, -W.Lp / 2 - Ua)); Ta.push(q(Wa, Oa, W.Lp / 2 + Ua)); }
function Xa(bb, cb, db) { var eb = (cb.x - bb.x) * W.dirZ.x + (cb.z - bb.z) * W.dirZ.z, fb = q(bb, W.dirZ, eb); return [{ x: bb.x, y: db, z: bb.z }, { x: fb.x, y: db, z: fb.z }, { x: cb.x, y: db, z: cb.z }]; }
ca("pisc_aquec", la, da(W.fora, W.pRiser, aa, "A", "Aquecimento (ida)"), "aquecimento", ha + "-aquecIda");
ba("pisc_aquec", la, { x: W.pRiser.x, y: aa, z: W.pRiser.z }, { x: W.pRiser.x, y: Pa, z: W.pRiser.z }, "aquecimento", ha + "-aquecIda");
ca("pisc_aquec", la, Xa(W.pRiser, Sa[0], Pa), "aquecimento", ha + "-aquecIda");
for (var Ya = 1; Ya < Ka; Ya++) ba("pisc_aquec", la, { x: Sa[Ya - 1].x, y: Pa, z: Sa[Ya - 1].z }, { x: Sa[Ya].x, y: Pa, z: Sa[Ya].z }, "aquecimento", ha + "-aquecIda");
for (var Za = 0; Za < Ka; Za++) ba("pisc_aquec", la, { x: Sa[Za].x, y: Pa, z: Sa[Za].z }, { x: Qa[Za].x, y: Pa, z: Qa[Za].z }, "aquecimento", ha + "-aquecIda");
ca("pisc_aquec", la, da(W.off, W.pR2, aa, "A", "Aquecimento (volta)"), "aquecimento", ha + "-aquecVolta");
ba("pisc_aquec", la, { x: W.pR2.x, y: aa, z: W.pR2.z }, { x: W.pR2.x, y: Pa, z: W.pR2.z }, "aquecimento", ha + "-aquecVolta");
ca("pisc_aquec", la, Xa(W.pR2, Ta[0], Pa), "aquecimento", ha + "-aquecVolta");
for (var _a = 1; _a < Ka; _a++) ba("pisc_aquec", la, { x: Ta[_a - 1].x, y: Pa, z: Ta[_a - 1].z }, { x: Ta[_a].x, y: Pa, z: Ta[_a].z }, "aquecimento", ha + "-aquecVolta");
for (var $a = 0; $a < Ka; $a++) ba("pisc_aquec", la, { x: Ta[$a].x, y: Pa, z: Ta[$a].z }, { x: Ra[$a].x, y: Pa, z: Ra[$a].z }, "aquecimento", ha + "-aquecVolta");
var ab = Pa;
ma.placas = Ka; ma.laje = W.laje.id; ma.hEstatico = m(ab - Y.yAgua);
fa("pisc.aquec.solar", Ka + " placa(s) coletora(s) sobre a laje " + W.laje.id + " (canto mais perto da casa de máquinas), em derivação do retorno com by-pass e registros; ida e volta pela vala e subida pela face da obra. Desnível até as placas: " + n(ma.hEstatico) + " m (somado à altura manométrica de quem bombeia o circuito solar).");
return ma;
}
var V = { VERSAO: 1, GEO: r, gerar: S, melhorCasa: P, montarCasa: I, _int: { paraMundo: J, paraLocal: K, orientar: L, distPoligono: w, Vala: Q, vivas: R } };
a.HidPiscinaRede = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
