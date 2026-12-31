/*RA:6ba44b5d0f5205c59b75d0080e257a35:72cea8457de36419ccc00e68cf57bf06*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(a);
else a.BlocokOrc = b(a);
})(typeof self !== "undefined" ? self : this, function (a) {
"use strict";
function b(ba, ca) { var da = +ba; return isFinite(da) ? da : (ca == null ? 0 : ca); }
function c(ba) { return Math.round((+ba || 0) * 100) / 100; }
function d(ba) { return Math.round((+ba || 0) * 1000) / 1000; }
function e(ba) { return Math.round((+ba || 0) * 10000) / 10000; }
function f(ba) { return JSON.parse(JSON.stringify(ba)); }
function g(ba, ca) { return (+ba).toFixed(ca == null ? 2 : ca).replace(".", ","); }
function h(ba) { return !!ba && typeof ba === "object" && !Array.isArray(ba); }
function i(ba, ca) {
var da = a && a[ba];
if (!da && typeof require !== "undefined") { try { da = require(ca); } catch (ea) { da = null; } }
return da;
}
function j() {
var ba = i("BlocokExec", "./blocokexec.js");
if (!ba) throw new Error("BlocokOrc: BlocokExec ausente (carregue js/blocokexec.js antes)");
return ba;
}
var k = { pedreiro: "Pedreiro (montador)", ajudante: "Ajudante", armador: "Armador" };
var l = { pedreiro: "mo.pedreiro", ajudante: "mo.ajudante", armador: "mo.armador" };
var m = {
premissa: "Parâmetro RA (editável em cfg.coeficientes) — prática de obra da RA, sem fonte publicada; confirme com o franqueado/fabricante ou com a obra",
motor: "Derivado dos quantitativos do motor BlocokExec",
fabricante: "Fabricante (franquia Blocok): 45 m²/dia por equipe (vídeo Pindamonhangaba, 05/2025); equipe NÃO informada"
};
var n = { param: "parâmetro RA (editável)", fab: "fabricante", norma: "diretriz SiNAT 019", usuario: "informado pelo usuário" };
var o = "out/2026";
var p = "referência RA de mercado — editável";
function q(ba, ca, da, ea) { return { preco: ba, unidade: ca, descricao: da, nota: ea || "" }; }
var r = {
"mat.cimento-cpv": q(0.85, "kg", "Cimento CP-V ARI (micro concreto das faces)", "saco 50 kg ≈ R$ 42,50"),
"mat.areia": q(130, "m³", "Areia média/industrial", "posta em obra"),
"mat.pedrisco": q(125, "m³", "Pedrisco", "posta em obra"),
"mat.aditivo-micro": q(14, "kg", "Aditivo polimérico do micro concreto"),
"mat.eps": q(380, "m³", "EPS classe F (antichama), núcleo da peça", "≈ 13 kg/m³ × R$ 29/kg"),
"mat.concreto": q(650, "m³", "Concreto/graute C25 fluido para preenchimento", "volume pequeno: usinado com taxa de carga mínima ou graute; inclui lançamento em balde"),
"mat.argamassa-assentamento": q(1890, "m³", "Argamassa de assentamento/cola polimérica pronta", "≈ R$ 1,05/kg × 1.800 kg/m³ (produto do fabricante não definido: usa o preço mais alto)"),
"aco.ca60-5": q(9.6, "kg", "Aço CA-60 φ 5,0 mm (estribos)"),
"aco.ca50-6.3": q(9.2, "kg", "Aço CA-50 φ 6,3 mm"),
"aco.ca50-8": q(8.8, "kg", "Aço CA-50 φ 8,0 mm"),
"aco.ca50-10": q(8.5, "kg", "Aço CA-50 φ 10,0 mm"),
"aco.ca50-12.5": q(8.4, "kg", "Aço CA-50 φ 12,5 mm"),
"aco.ca50-16": q(8.4, "kg", "Aço CA-50 φ 16,0 mm"),
"aco.ca50-20": q(8.4, "kg", "Aço CA-50 φ 20,0 mm"),
"mat.aco": q(8.8, "kg", "Aço CA para armadura — média", "com resultado vira a média ponderada pelas bitolas do projeto (aco.*)"),
"mat.arame": q(14, "kg", "Arame recozido nº 18"),
"mat.espacador": q(0.6, "un", "Espaçador plástico (cobrimento)"),
"mat.ac3": q(1.15, "kg", "Argamassa AC-III", "saco 25 kg ≈ R$ 28,75"),
"mat.aditivo-ac3": q(28, "L", "Aditivo de rejunte (resina para AC-III)"),
"mat.tela-fibra": q(1.6, "m", "Tela de fibra de vidro 10 cm"),
"mat.selador": q(15, "L", "Selador acrílico", "balde 18 L ≈ R$ 270"),
"mat.escora": q(18, "un", "Escora/gabarito de madeira (preço da peça; o reaproveitamento está no coeficiente)"),
"mat.grampo": q(3.5, "un", "Grampo de ligação (vergalhão dobrado/chumbado)"),
"mat.encunhamento": q(4800, "m³", "Argamassa expansiva/graute de encunhamento", "≈ R$ 2,50/kg × 1.900 kg/m³"),
"mat.disco-corte": q(70, "un", "Disco de corte diamantado"),
"mo.pedreiro": q(31, "h", "Pedreiro/montador, com encargos"),
"mo.ajudante": q(22, "h", "Ajudante/servente, com encargos"),
"mo.armador": q(31, "h", "Armador, com encargos"),
"mo.carpinteiro": q(31, "h", "Carpinteiro, com encargos", "disponível para o usuário; a produtividade padrão não usa carpinteiro"),
"eq.misturador": q(6, "h", "Misturador de argamassa"),
"eq.maquita": q(7, "h", "Serra/maquita com disco"),
"eq.nivel-laser": q(5, "h", "Nível a laser"),
"eq.vibrador": q(8, "h", "Vibrador de imersão"),
"mat.epi-pedreiro": q(1.2, "h", "Rateio de EPI por hora — pedreiro"),
"mat.epi-ajudante": q(1.2, "h", "Rateio de EPI por hora — ajudante"),
"mat.epi-armador": q(1.2, "h", "Rateio de EPI por hora — armador")
};
function s(ba) {
var ca = +ba;
if (ca <= 5.5) return "aco.ca60-5";
var da = [[6.3, "aco.ca50-6.3"], [8, "aco.ca50-8"], [10, "aco.ca50-10"], [12.5, "aco.ca50-12.5"], [16, "aco.ca50-16"], [20, "aco.ca50-20"]], ea = da[0], fa;
for (fa = 1; fa < da.length; fa++) if (Math.abs(da[fa][0] - ca) < Math.abs(ea[0] - ca)) ea = da[fa];
return ea[1];
}
function t(ba, ca) {
if (!ba.precos || !Object.prototype.hasOwnProperty.call(ba.precos, ca)) return { achou: false };
var da = ba.precos[ca];
if (da === undefined) return { achou: false };
if (da === null || da === "" || !isFinite(+da)) return { achou: true, preco: null };
return { achou: true, preco: +da };
}
function u(ba, ca) {
var da = ba.base && ba.base[ca];
if (da == null) return null;
var ea = h(da) ? da.preco : da;
return (ea != null && ea !== "" && isFinite(+ea)) ? { preco: +ea, fonte: h(da) && da.fonte ? da.fonte : "base informada em cfg.base" } : null;
}
function v(ba, ca, da) {
var ea = t(ba, ca);
if (ea.achou) return ea.preco == null ? { preco: null, origem: null, fonte: "preço apagado pelo usuário" } : { preco: ea.preco, origem: "configurado", fonte: "cfg.precos" };
var fa = u(ba, ca);
if (fa) return { preco: fa.preco, origem: "base", fonte: fa.fonte };
var ga = /^mat\.peca-(\d+)$/.exec(ca);
if (ga) { var ha = w(+ga[1], ba); return { preco: ha.preco, origem: "referência RA", fonte: "custo de produção × fator de fábrica " + g(ha.conta.fator, 1) }; }
if (ca === "mat.aco" && da && da.acoPreco != null) return { preco: da.acoPreco, origem: "referência RA", fonte: "média ponderada por bitola do projeto — " + p + " (" + o + ")" };
var ia = r[ca];
if (ia) return { preco: ia.preco, origem: "referência RA", fonte: p + " (" + o + ")" };
return { preco: null, origem: null, fonte: "sem preço de referência para esta chave" };
}
function w(ba, ca) {
var da = ca && ca._lida ? ca : A(ca), ea = da.peca, fa = j();
var ga = fa.CATALOGO[ba];
if (!ga) return { espessura: ba, preco: null, conta: null, texto: "Espessura sem catálogo" };
var ha = function (ua) { return v(da, ua).preco || 0; };
var ia = ea.mix, ja = ea.areaM2;
var ka = ja * 2 * ea.faceM;
var la = ia.cimento * ha("mat.cimento-cpv") + ia.areia * ha("mat.areia") + ia.pedrisco * ha("mat.pedrisco") + ia.aditivo * ha("mat.aditivo-micro");
var ma = ka * la, na = ja * ga.nucleo, oa = na * ha("mat.eps");
var pa = ma + oa, qa = b(ea.fatorFabrica, 2), ra = pa * qa;
var sa = { espessura: ba, areaM2: ja, facesM3: e(ka), custoTracoM3: c(la), custoFaces: c(ma), epsM3: e(na), custoEPS: c(oa),
custoMaterial: c(pa), fator: qa, preco: c(ra), precoM2: c(ra / ja) };
sa.texto = "Peça " + ba + " cm: faces " + g(ja, 2) + " m² × 2 × " + g(ea.faceM, 3) + " m = " + g(ka, 4) + " m³ × traço R$ " + g(la) + "/m³ = R$ " + g(ma) +
"; EPS " + g(ja, 2) + " × " + g(ga.nucleo, 2) + " = " + g(na, 4) + " m³ × R$ " + g(ha("mat.eps")) + " = R$ " + g(oa) +
"; material R$ " + g(pa) + " × fator de fábrica " + g(qa, 1) + " = R$ " + g(ra) + " por peça (R$ " + g(ra / ja) + "/m²).";
var ta = b(da.mercadoRefM2, 400);
sa.comparacao = "Informativo: só o painel custa R$ " + g(ra / ja) + "/m²; a referência pública de parede PRONTA com mão de obra é R$ " + g(ta) + "/m² (fábrica de Pindamonhangaba, 05/2025) — diferença de R$ " + g(ta - ra / ja) + "/m² para assentamento, concreto, aço e acabamento.";
return { espessura: ba, preco: c(ra), precoM2: c(ra / ja), conta: sa, texto: sa.texto + " " + sa.comparacao };
}
function x(ba, ca) {
var da = ba && ba._lida ? ba : A(ba), ea = j(), fa = [];
Object.keys(ea.CATALOGO).forEach(function (ga) {
var ha = v(da, "mat.peca-" + ga);
fa.push({ chave: "mat.peca-" + ga, descricao: "Painel Blocok 90×90 cm, esp. " + ga + " cm (custo de produção × fator de fábrica; frete à parte)", unidade: "un", referencia: w(+ga, A({ peca: da.peca })).preco,
preco: ha.preco, origem: ha.origem, nota: "" });
});
Object.keys(r).forEach(function (ga) {
var ha = r[ga], ia = v(da, ga, ca);
fa.push({ chave: ga, descricao: ha.descricao, unidade: ha.unidade, referencia: ha.preco, preco: ia.preco, origem: ia.origem, nota: ha.nota });
});
return fa;
}
function y() {
return {
jornadaH: 8,
equipes: 1,
assentamento: { pedreiro: 1, ajudante: 2, m2Dia: 45, discoM2PorUn: 27.5 },
concretagem: { pedreiro: 1, ajudante: 2, m3Dia: 2.0 },
armacao: { armador: 1, ajudante: 1, kgDia: 100, arameKgPorKgAco: 0.025, espacadorUnPorMVerga: 2, espacadorUnPorMPilarete: 2 },
escoramento: { pedreiro: 1, ajudante: 1, unDia: 8, escorasPorVerga: 2, reusos: 5 },
juntas: { pedreiro: 1, ajudante: 1, mDia: 40, aditivoLPorKgAc3: 0.15 },
grampos: { pedreiro: 1, ajudante: 1, unDia: 40 },
encunhamento: { pedreiro: 1, ajudante: 1, mDia: 30, espRef: 0.15 },
perdas: { concreto: 0.05, aco: 0.10 },
ferramentas: { verbaPctMO: 3 },
peca: { areaM2: 0.81, faceM: 0.015, mix: { cimento: 380, areia: 0.50, pedrisco: 0.45, aditivo: 5.7 }, fatorFabrica: 2.0 },
exec: {},
precos: {},
base: {},
codigosSinapi: {},
coeficientes: {},
incluirEPI: false,
mercadoRefM2: 400,
agrupar: "lote",
fundacaoDias: null,
marcacaoDias: 1,
curaConcretoDias: 3,
lajeDias: null,
lajeCuraDias: 7,
acabamentoDias: null
};
}
function z(ba, ca) {
if (!h(ca)) return ba;
Object.keys(ca).forEach(function (da) {
var ea = ca[da];
if (h(ea) && h(ba[da])) z(ba[da], ea);
else if (ea !== undefined) ba[da] = ea;
});
return ba;
}
function A(ba) { var ca = z(y(), ba ? f(ba) : null); ca._lida = true; return ca; }
function B(ba) {
var ca = Array.isArray(ba) ? ba : (ba && (ba.paredes || ba.paginas)) || [];
return ca.map(function (da) { return da && da.quant ? da : (da && da.pag); }).filter(function (da) { return da && da.quant; });
}
function C(ba, ca) {
if (ba && !Array.isArray(ba) && ba.consolidado && ba.consolidado.totais) return ba.consolidado;
return j().consolidar(ca);
}
function D(ba) { return ba.reduce(function (ca, da) { return ca + b(da.quant.encunhamentoM); }, 0); }
function E(ba, ca) {
var da = ba.codigosSinapi && ba.codigosSinapi[ca];
return da ? String(da) : null;
}
function F(ba, ca, da, ea, fa, ga, ha, ia, ja, ka) {
var la = ba.coeficientes && ba.coeficientes[ca + ":" + da];
if (la != null && la !== "" && isFinite(+la)) { ga = +la; ja = n.usuario; ia = "Informado pelo usuário (cfg.coeficientes)"; }
var ma = {
chave: da, descricao: ea, unidade: fa, coeficiente: ga == null ? null : ga,
tipo: ha, origem: ja, fonte: ia,
pendente: ga == null, codigoSinapi: E(ba, da)
};
if (ka) Object.keys(ka).forEach(function (na) { ma[na] = ka[na]; });
return ma;
}
function G(ba, ca, da, ea, fa, ga, ha) {
var ia = [];
["pedreiro", "ajudante", "armador"].forEach(function (ja) {
var ka = b(da[ja]);
if (ka <= 0) return;
var la = ea > 0 ? ka * ba.jornadaH / ea : null;
ia.push(F(ba, ca, l[ja], k[ja], "h", la, "MO", ga + " · " + ka + " " + ja + "(s) × " + ba.jornadaH + " h ÷ " + ea + " " + fa + "/dia", ha, { funcao: k[ja] }));
});
return ia;
}
function H(ba, ca, da, ea, fa, ga) {
return F(ba, ca, da, ea, "h", fa > 0 ? ba.jornadaH / fa : null, "EQ",
"Uso contínuo na jornada de 1 equipe (" + ba.jornadaH + " h ÷ " + fa + " " + ga + "/dia) — pode superestimar o tempo real de máquina; " + m.premissa, n.param);
}
function I(ba, ca) {
return F(ba, ca, "eq.ferramentas-verba", "Ferramentas manuais e pequenos equipamentos (linha, prumo, régua, mangueira de nível, espátula, colher) — verba % da MO",
"%MO", b(ba.ferramentas.verbaPctMO), "EQ", m.premissa + " (percentual sobre o custo da mão de obra desta composição)", n.param);
}
function J(ba) {
var ca = 0, da = 0;
ba.forEach(function (ea) {
var fa = ea.reforcos || {};
(fa.vergas || []).concat(fa.contravergas || [], fa.cintas || []).forEach(function (ga) { ca += b(ga.compReal || ga.w); });
(fa.pilaretes || []).forEach(function (ga) { da += b(ga.hMed || ga.h); });
});
return { verga: ca, pilarete: da };
}
function K(ba) {
if (!ba) return null;
var ca = B(ba);
if (!ca.length) return null;
var da = C(ba, ca), ea = da.totais;
return { totais: ea, porEspessura: da.porEspessura, aco: da.aco || [], pags: ca, encunhamentoM: D(ca) };
}
function L(ba, ca) {
if (!ca || !ca.aco.length) return null;
var da = 0, ea = 0;
ca.aco.forEach(function (fa) { var ga = v(ba, s(fa.bitola)); da += b(fa.kg); ea += b(fa.kg) * (ga.preco == null ? 0 : ga.preco); });
return da > 0 ? ea / da : null;
}
function M(ba, ca) {
var da = A(ba), ea = j(), fa = ea.cfgPadrao();
var ga = z(fa, da.exec ? f(da.exec) : null);
var ha = K(ca), ia = [];
var ja = da.assentamento, ka = da.concretagem, la = da.armacao, ma = da.escoramento, na = da.juntas, oa = da.grampos, pa = da.encunhamento;
var qa = da.perdas;
var ra = { acoPreco: L(da, ha) };
Object.keys(ea.CATALOGO).forEach(function (xa) {
var ya = "BLK-01-" + xa;
ia.push({
codigo: ya, etapa: "Fornecimento", descricao: "Fornecimento de painel Blocok 90×90 cm, espessura " + xa + " cm (placa cheia, quantidade de compra com aproveitamento de retalho)",
unidade: "un", espessura: +xa, propria: true, quantidadeDe: "placasCompra[" + xa + "]",
insumos: [F(da, ya, "mat.peca-" + xa, "Painel Blocok 90×90 cm, esp. " + xa + " cm — preço por custo de produção × fator de fábrica (frete à parte)", "un", 1, "MAT", ea.FONTES.peca, n.fab, { peso: ea.CATALOGO[xa].peso })]
});
});
var sa = ha && ha.totais.areaLiquida > 0 ? ha.totais.argamassaM3 / ha.totais.areaLiquida : null;
ia.push({
codigo: "BLK-02", etapa: "Assentamento", descricao: "Assentamento de painel Blocok em amarração, junta cheia nos dois sentidos, com linha, prumo e nível — por m² de parede (área líquida, vãos descontados)",
unidade: "m²", propria: true, quantidadeDe: "totais.areaLiquida",
insumos: G(da, "BLK-02", ja, ja.m2Dia, "m²", m.fabricante + "; equipe = parâmetro RA", n.param).concat([
F(da, "BLK-02", "mat.argamassa-assentamento", "Argamassa de assentamento (volume pronto: juntas verticais e horizontais + nivelamento + perda) — traço/produto NÃO definido pelo fabricante", "m³", sa, "MAT",
ha ? m.motor + ": (juntas × " + Math.round(ga.junta * 1000) + " mm × espessura + nivelamento) × (1 + perda " + Math.round(ga.argamassa.perda * 100) + " %) ÷ área líquida = " + g(ha.totais.argamassaM3, 4) + " m³ ÷ " + g(ha.totais.areaLiquida, 3) + " m²; consumo = parâmetro RA (fabricante não publica)"
: "Depende da obra (juntas × espessura): informe o resultado do motor", n.param),
H(da, "BLK-02", "eq.misturador", "Misturador de argamassa (1 por equipe)", ja.m2Dia, "m²"),
H(da, "BLK-02", "eq.maquita", "Serra/maquita com disco para corte de peças (1 por equipe)", ja.m2Dia, "m²"),
H(da, "BLK-02", "eq.nivel-laser", "Nível a laser (ou mangueira) para alinhar as fiadas (1 por equipe)", ja.m2Dia, "m²"),
I(da, "BLK-02"),
F(da, "BLK-02", "mat.disco-corte", "Disco de corte diamantado (1 disco a cada " + g(ja.discoM2PorUn, 1) + " m² de parede)", "un", ja.discoM2PorUn > 0 ? 1 / ja.discoM2PorUn : null, "MAT",
m.premissa + " — ~1 disco a cada 25–30 m² de recortes; aqui aplicado a toda a área líquida (conservador). cfg.assentamento.discoM2PorUn", n.param)
])
});
ia.push({
codigo: "BLK-03", etapa: "Pilaretes, vergas e cintas", descricao: "Concreto de preenchimento de pilaretes, vergas, contravergas e cintas (EPS retirado; faces como fôrma) — lançamento em faixa estreita e adensamento, por m³",
unidade: "m³", propria: true, quantidadeDe: "totais.concretoM3",
insumos: [F(da, "BLK-03", "mat.concreto", "Concreto de preenchimento (C25 fluido de referência; fck e traço conforme o projeto/cálculo) incl. perda", "m³", 1 + qa.concreto, "MAT", m.premissa + " (perda " + Math.round(qa.concreto * 100) + " %)", n.param)]
.concat(G(da, "BLK-03", ka, ka.m3Dia, "m³", m.premissa, n.param))
.concat([H(da, "BLK-03", "eq.vibrador", "Vibrador de imersão de agulha fina", ka.m3Dia, "m³"), I(da, "BLK-03")])
});
var ta = ha ? J(ha.pags) : null, ua = ha ? ha.totais.acoKg : 0;
var va = ta ? ta.verga * la.espacadorUnPorMVerga + ta.pilarete * la.espacadorUnPorMPilarete : null;
ia.push({
codigo: "BLK-04", etapa: "Armação", descricao: "Armação de pilaretes, vergas, contravergas e cintas — corte, dobra e montagem, por kg",
unidade: "kg", propria: true, quantidadeDe: "totais.acoKg",
insumos: [F(da, "BLK-04", "mat.aco", "Aço CA para armadura (bitolas do projeto) incl. perda", "kg", 1 + qa.aco, "MAT", m.premissa + " (perda " + Math.round(qa.aco * 100) + " %)", n.param),
F(da, "BLK-04", "mat.arame", "Arame recozido (amarração)", "kg", la.arameKgPorKgAco, "MAT", m.premissa + " — " + g(la.arameKgPorKgAco, 3) + " kg de arame por kg de aço (prática de armação). cfg.armacao.arameKgPorKgAco", n.param),
F(da, "BLK-04", "mat.espacador", "Espaçadores plásticos de cobrimento", "un", va != null && ua > 0 ? va / ua : null, "MAT",
ta ? m.premissa + " — " + g(la.espacadorUnPorMVerga, 1) + " un/m de verga/contraverga/cinta (" + g(ta.verga, 1) + " m) + " + g(la.espacadorUnPorMPilarete, 1) + " un/m de pilarete (" + g(ta.pilarete, 1) + " m) = " + g(va, 0) + " un ÷ " + g(ua, 1) + " kg de aço"
: "Depende da obra (metros de verga, cinta e pilarete): informe o resultado do motor", n.param)]
.concat(G(da, "BLK-04", la, la.kgDia, "kg", m.premissa, n.param)).concat([I(da, "BLK-04")])
});
ia.push({
codigo: "BLK-05", etapa: "Escoramento", descricao: "Escoramento do fundo da verga (montagem e retirada), por verga",
unidade: "un", propria: true, quantidadeDe: "totais.escoramentoVergas",
insumos: G(da, "BLK-05", ma, ma.unDia, "un", m.premissa, n.param).concat([
F(da, "BLK-05", "mat.escora", "Escoras e gabarito de madeira, com reaproveitamento (" + ma.escorasPorVerga + " escoras por verga ÷ " + ma.reusos + " usos)", "un", ma.reusos > 0 ? ma.escorasPorVerga / ma.reusos : null, "MAT",
m.premissa + " — " + ma.escorasPorVerga + " escoras por verga, " + ma.reusos + " reusos. cfg.escoramento.escorasPorVerga / reusos", n.param)
])
});
var wa = ga.tratamento;
ia.push({
codigo: "BLK-06", etapa: "Tratamento de juntas", descricao: "Tratamento de juntas: raspagem, desbaste com maquita/disco flap, selador, AC-III aditivada, tela de fibra de vidro e 2ª demão — por m de junta tratada (cada face conta)",
unidade: "m", propria: true, quantidadeDe: "totais.telaM",
insumos: [
F(da, "BLK-06", "mat.selador", "Selador acrílico (diluído 1:1)", "L", wa.seladorLPorM, "MAT", m.motor + " (cfg.exec.tratamento.seladorLPorM, parâmetro RA — vídeo oficial 11/06/2026 não dá consumo)", n.param),
F(da, "BLK-06", "mat.ac3", "Argamassa AC-III aditivada (2 demãos)", "kg", wa.acIIIkgPorM, "MAT", m.motor + " (cfg.exec.tratamento.acIIIkgPorM, parâmetro RA)", n.param),
F(da, "BLK-06", "mat.tela-fibra", "Tela de fibra de vidro, largura " + Math.round(wa.telaLarguraM * 100) + " cm", "m", 1, "MAT", m.motor + " (1 m de tela por m de junta)", n.param),
F(da, "BLK-06", "mat.aditivo-ac3", "Aditivo da AC-III (resina de rejunte)", "L", wa.acIIIkgPorM * na.aditivoLPorKgAc3, "MAT", m.premissa + " — " + g(na.aditivoLPorKgAc3, 2) + " L por kg de AC-III (dosagem do fabricante não publicada). cfg.juntas.aditivoLPorKgAc3", n.param)
].concat(G(da, "BLK-06", na, na.mDia, "m", m.premissa, n.param)).concat([
H(da, "BLK-06", "eq.maquita", "Maquita com disco flap para desbaste", na.mDia, "m"), I(da, "BLK-06")
])
});
ia.push({
codigo: "BLK-07", etapa: "Ligações", descricao: "Grampo de ligação da parede à estrutura/parede transversal a cada fiada, ancorado ≥ 15 cm (Diretriz SiNAT 019), por unidade",
unidade: "un", propria: true, quantidadeDe: "totais.grampos",
insumos: [F(da, "BLK-07", "mat.grampo", "Grampo de ligação — bitola e comprimento a confirmar no projeto", "un", 1, "MAT", ea.FONTES.diretriz + " (1 grampo por fiada)", n.norma)]
.concat(G(da, "BLK-07", oa, oa.unDia, "un", m.premissa, n.param))
});
ia.push({
codigo: "BLK-08", etapa: "Encunhamento", descricao: "Encunhamento do topo da parede sob a estrutura (folga ≥ 30 mm — SiNAT 019), por m",
unidade: "m", propria: true, quantidadeDe: "encunhamentoM",
insumos: [F(da, "BLK-08", "mat.encunhamento", "Material de encunhamento (argamassa expansiva/graute): " + Math.round(Math.max(ga.encunhamento, ea.DIRETRIZ.encunhamentoMin) * 1000) + " mm × espessura " + Math.round(pa.espRef * 100) + " cm", "m³",
Math.max(ga.encunhamento, ea.DIRETRIZ.encunhamentoMin) * pa.espRef, "MAT", "Volume geométrico da folga × espessura de referência " + g(pa.espRef, 2) + " m (cfg.encunhamento.espRef)", n.param)]
.concat(G(da, "BLK-08", pa, pa.mDia, "m", m.premissa, n.param))
});
if (da.incluirEPI) {
["pedreiro", "ajudante", "armador"].forEach(function (xa, ya) {
var za = "BLK-09-" + xa;
ia.push({
codigo: za, etapa: "Segurança (EPI)", descricao: "EPI — " + k[xa] + " (capacete, óculos, luvas, protetor auricular, máscara PFF2 no corte, botina) — rateio por hora trabalhada",
unidade: "h", propria: true, opcional: true, funcao: k[xa], quantidadeDe: "horas." + xa,
insumos: [F(da, za, "mat.epi-" + xa, "Rateio de EPI por hora trabalhada — " + k[xa], "h", 1, "MAT", "1 h de EPI por hora de MO; preço do kit por hora = referência RA", n.param)]
});
});
}
ia.forEach(function (xa) {
xa.insumos.forEach(function (ya) {
if (ya.unidade === "%MO") return;
var za = v(da, ya.chave, ra);
ya.precoUnitario = za.preco; ya.origemPreco = za.origem; ya.fontePreco = za.fonte;
});
});
return ia;
}
function N(ba, ca) { return v(ba, ca).preco; }
function O(ba, ca) { return ba.precoUnitario !== undefined ? ba.precoUnitario : N(ca, ba.chave); }
function P(ba, ca) {
var da = { MO: 0, MAT: 0, EQ: 0 }, ea = [], fa = {}, ga = true, ha, ia, ja, ka = [];
for (ha = 0; ha < ba.insumos.length; ha++) {
ia = ba.insumos[ha];
if (ia.unidade === "%MO") continue;
if (ia.tipo === "MO" && ia.coeficiente != null) fa[ia.funcao] = (fa[ia.funcao] || 0) + ia.coeficiente;
if (ia.coeficiente == null) { ea.push({ chave: ia.chave, descricao: ia.descricao, motivo: "coeficiente pendente" }); ga = false; continue; }
ja = O(ia, ca);
if (ja == null) { ea.push({ chave: ia.chave, descricao: ia.descricao, motivo: "sem preço" }); ga = false; continue; }
da[ia.tipo] += ia.coeficiente * ja;
var la = ia.origemPreco || v(ca, ia.chave).origem;
if (la && ka.indexOf(la) < 0) ka.push(la);
}
for (ha = 0; ha < ba.insumos.length; ha++) {
ia = ba.insumos[ha];
if (ia.unidade !== "%MO") continue;
if (ia.coeficiente == null) { ea.push({ chave: ia.chave, descricao: ia.descricao, motivo: "coeficiente pendente" }); ga = false; continue; }
var ma = ba.insumos.every(function (na) { return na.tipo !== "MO" || (na.coeficiente != null && O(na, ca) != null); });
if (!ma) { ea.push({ chave: ia.chave, descricao: ia.descricao, motivo: "depende do preço da mão de obra" }); ga = false; continue; }
da.EQ += ia.coeficiente / 100 * da.MO;
}
return { MO: da.MO, MAT: da.MAT, EQ: da.EQ, total: da.MO + da.MAT + da.EQ, completo: ga, semPreco: ea, horasPorUnidade: fa, origensPreco: ka };
}
function Q(ba, ca) {
var da = {};
ba.porEspessura.forEach(function (ea) { da["BLK-01-" + ea.espessura] = ea.placasCompra; });
da["BLK-02"] = ba.totais.areaLiquida;
da["BLK-03"] = ba.totais.concretoM3;
da["BLK-04"] = ba.totais.acoKg;
da["BLK-05"] = ba.totais.escoramentoVergas;
da["BLK-06"] = ba.totais.telaM;
da["BLK-07"] = ba.totais.grampos;
da["BLK-08"] = ba.encunhamentoM;
return da;
}
function R(ba, ca) {
var da = {};
ba.forEach(function (ea) {
if (ea.opcional) return;
var fa = b(ca[ea.codigo]);
ea.insumos.forEach(function (ga) { if (ga.tipo === "MO" && ga.coeficiente != null) da[ga.funcao] = (da[ga.funcao] || 0) + ga.coeficiente * fa; });
});
return da;
}
function S(ba, ca) {
var da = A(ca), ea = K(ba);
if (!ea) return { ok: false, erro: "Sem paredes paginadas no resultado.", linhas: [], totais: null, pendencias: [] };
var fa = M(ca, ba), ga = Q(ea, fa);
var ha = R(fa, ga), ia = [], ja = [];
var ka = {};
fa.forEach(function (ua) {
if (ua.opcional) {
var va = ua.funcao, wa = ha[va] || 0;
if (wa > 0) ka[ua.codigo] = wa;
ga[ua.codigo] = wa;
}
});
var la = { MO: 0, MAT: 0, EQ: 0, total: 0, parcial: false, linhasSemPreco: 0, horas: {}, horasTotal: 0, origensPreco: [] };
fa.forEach(function (ua) {
var va = b(ga[ua.codigo]);
if (va <= 0) return;
var wa = P(ua, da), xa = {};
Object.keys(wa.horasPorUnidade).forEach(function (Ba) { xa[Ba] = d(wa.horasPorUnidade[Ba] * va); });
var ya = wa.origensPreco.length ? wa.origensPreco.join(" + ") : null;
var za = ua.insumos.filter(function (Ba) { return Ba.unidade !== "%MO"; }).map(function (Ba) {
return { chave: Ba.chave, descricao: Ba.descricao, unidade: Ba.unidade, tipo: Ba.tipo, coeficiente: Ba.coeficiente, preco: Ba.precoUnitario == null ? null : Ba.precoUnitario, origemPreco: Ba.origemPreco || null, origemCoeficiente: Ba.origem };
});
var Aa = {
etapa: ua.etapa, codigo: ua.codigo, descricao: ua.descricao, unidade: ua.unidade, quantidade: e(va),
quantidadeUnidade: ua.unidade, quantidadeDe: ua.quantidadeDe,
custoUnitario: wa.completo ? c(wa.total) : null,
custoUnitarioParcial: c(wa.total),
custoTotal: wa.completo ? c(wa.total * va) : null,
MO: c(wa.MO * va), MAT: c(wa.MAT * va), EQ: c(wa.EQ * va),
horas: xa, semPreco: !wa.completo, insumosSemPreco: wa.semPreco,
origemPreco: ya, insumosPreco: za,
origem: "Quantidade do consolidar() do BlocokExec (" + ua.quantidadeDe + ") × composição própria " + ua.codigo + " · preço: " + (ya || "sem preço") + " · coeficientes: " + (ua.insumos.some(function (Ba) { return Ba.origem === n.param; }) ? "parâmetro RA (editável)" : "fabricante/diretriz")
};
ia.push(Aa);
la.MO += wa.MO * va; la.MAT += wa.MAT * va; la.EQ += wa.EQ * va;
wa.origensPreco.forEach(function (Ba) { if (la.origensPreco.indexOf(Ba) < 0) la.origensPreco.push(Ba); });
if (wa.completo) la.total += wa.total * va; else { la.parcial = true; la.linhasSemPreco++; la.total += wa.total * va; }
Object.keys(xa).forEach(function (Ba) { la.horas[Ba] = (la.horas[Ba] || 0) + xa[Ba]; la.horasTotal += xa[Ba]; });
wa.semPreco.forEach(function (Ba) { ja.push({ tipo: Ba.motivo === "coeficiente pendente" ? "coeficiente" : "sem-preco", composicao: ua.codigo, chave: Ba.chave, texto: ua.codigo + " · " + Ba.descricao + " — " + Ba.motivo }); });
});
["MO", "MAT", "EQ", "total", "horasTotal"].forEach(function (ua) { la[ua] = c(la[ua]); });
Object.keys(la.horas).forEach(function (ua) { la.horas[ua] = d(la.horas[ua]); });
var ma = ea.totais.areaLiquida;
la.areaParedeM2 = d(ma);
la.custoPorM2 = (!la.parcial && ma > 0) ? c(la.total / ma) : null;
la.custoPorM2Parcial = ma > 0 ? c(la.total / ma) : null;
la.horasPorM2 = ma > 0 ? e(la.horasTotal / ma) : null;
la.porM2 = ma > 0 ? { MO: c(la.MO / ma), MAT: c(la.MAT / ma), EQ: c(la.EQ / ma), total: c(la.total / ma) } : null;
la.bdiIncluso = false;
la.precosDeReferencia = la.origensPreco.indexOf("referência RA") >= 0;
var na = b(da.mercadoRefM2, 400), oa = la.custoPorM2;
var pa = {
referenciaM2: na, ehPreco: false,
fonte: "Fábrica de Pindamonhangaba-SP, vídeo de 05/2025: \"R$ 400 o m² com mão de obra, com material\" (parede pronta, parte cinza)",
nota: "REFERÊNCIA de mercado, não preço deste orçamento. Não inclui BDI/impostos desta obra nem as condições locais.",
comparavel: oa != null,
diferencaPct: oa != null && na > 0 ? c((oa / na - 1) * 100) : null,
diferencaM2: oa != null ? c(oa - na) : null,
texto: oa != null ? ("Custo direto calculado R$ " + g(oa) + "/m² (material R$ " + g(la.porM2.MAT) + " + mão de obra R$ " + g(la.porM2.MO) + " + equipamento R$ " + g(la.porM2.EQ) + ") contra R$ " + g(na) + "/m² de referência de parede pronta com mão de obra (" + (oa - na >= 0 ? "+" : "") + g((oa / na - 1) * 100, 1) + " %). BDI NÃO incluso.") : "Comparação indisponível: o usuário apagou algum preço — o custo por m² ficaria parcial."
};
var qa = [];
if (la.precosDeReferencia) qa.push({ tipo: "preco-referencia", texto: "Preços de referência RA (" + o + ") — confira com o seu fornecedor. Sobrescreva em cfg.precos[chave]; a origem do preço está em cada linha." });
qa.push({ tipo: "bdi", texto: "BDI e impostos NÃO estão incluídos: o total é custo direto." });
qa.push({ tipo: "peca", texto: "Preço da peça Blocok por CUSTO DE PRODUÇÃO (faces + EPS) × fator de fábrica " + g(da.peca.fatorFabrica, 1) + " — não é tabela do fabricante; frete à parte." });
var ra = true;
ja.push({ tipo: "codigo", texto: "Sem código SINAPI associado: as composições BLK-xx são PRÓPRIAS (não existem na SINAPI). Informe cfg.codigosSinapi[chave] só onde houver equivalente confirmado na base." });
fa.forEach(function (ua) { ua.insumos.forEach(function (va) { if (va.codigoSinapi) ra = false; }); });
ja = ja.concat(U(ba, ea));
var sa = Object.keys(j().CATALOGO).map(function (ua) { return w(+ua, da); });
var ta = { acoPreco: L(da, ea) };
return { ok: true, linhas: ia, totais: la, mercado: pa, composicoes: fa, quantidades: ga, pendencias: ja, notas: qa, semCodigoSinapi: ra,
pecas: sa, tabelaPrecos: x(da, ta), dataBasePrecos: o,
produtividade: V(ca) };
}
function T(ba) {
var ca = /^\s*(\d+)\s*[φϕØ]\s*([\d.,]+)/.exec(String(ba || ""));
return ca ? { n: +ca[1], bit: parseFloat(ca[2].replace(",", ".")) } : null;
}
function U(ba, ca) {
var da = [];
try {
var ea = ba && !Array.isArray(ba) ? ba.paredes || [] : [];
var fa = [], ga = 0;
ea.forEach(function (ha) {
if (!ha.pag || ha.pag.quant.acoConstrutivo === false) return;
var ia = {};
ha.pag.quant.aco.forEach(function (ka) {
var la = /^(?:pilarete|verga|viga|contraverga|cinta[^]*?)\s+(\S+)$/.exec(ka.elemento);
if (la && !/^estribos/.test(ka.elemento)) ia[la[1]] = { n: ka.barras, bit: ka.bitola };
});
function ja(ka, la) {
var ma = T(la), na = ia[ka];
if (!ma || !na) return;
ga++;
if (ma.n !== na.n || Math.abs(ma.bit - na.bit) > 0.01) fa.push(ha.id + " " + ka + ": calculado " + ma.n + " φ" + ma.bit + " × orçado " + na.n + " φ" + na.bit);
}
(ha.pilaretes || []).forEach(function (ka) { ja(ka.id, ka.armadura); });
(ha.vergas || []).forEach(function (ka) { ja(ka.id, ka.armadura); });
if (ha.cinta && ha.pag.reforcos.cintas[0]) ja(ha.pag.reforcos.cintas[0].id, ha.cinta.armadura);
});
if (fa.length) da.push({ tipo: "aco", texto: "Aço orçado = armadura CONSTRUTIVA do motor executivo (" + g(ca.totais.acoKg, 1) + " kg). O cálculo (blocokcalc) pede armadura diferente em " + fa.length + " de " + ga + " elementos conferidos (ex.: " + fa.slice(0, 3).join("; ") + "). Ao fechar o projeto, trocar o aço do orçamento pelo calculado.", itens: fa });
} catch (ha) { }
return da;
}
function V(ba) {
var ca = A(ba), da = ca.assentamento, ea = ca.jornadaH;
var fa = da.pedreiro * ea / da.m2Dia, ga = da.ajudante * ea / da.m2Dia;
return {
m2Dia: da.m2Dia, jornadaH: ea, pedreiros: da.pedreiro, ajudantes: da.ajudante,
hPorM2: { pedreiro: fa, ajudante: ga, total: fa + ga },
conferencia: { blocomTccHPorM2: [0.44, 0.51], sinapi101154: { pedreiro: 0.803, servente: 0.402, total: 1.205 } },
texto: "Fabricante: " + da.m2Dia + " m²/dia por equipe (tamanho da equipe NÃO informado). Premissa RA: " + da.pedreiro + " pedreiro + " + da.ajudante + " ajudantes, " + ea + " h/dia. " +
"Pedreiro = " + da.pedreiro + " × " + ea + " ÷ " + da.m2Dia + " = " + g(fa, 4) + " h/m²; ajudante = " + da.ajudante + " × " + ea + " ÷ " + da.m2Dia + " = " + g(ga, 4) + " h/m²; total " + g(fa + ga, 4) + " h/m². " +
"Conferência: TCCs Blocom 0,44 a 0,51 h/m²; SINAPI 101154 (bloco de concreto celular) 0,803 + 0,402 = 1,205 h/m²."
};
}
function W(ba, ca, da) { return ca > 0 && da > 0 ? ba / ca / da : 0; }
function X(ba, ca) { var da = {}; [ba, ca].forEach(function (ea) { Object.keys(ea || {}).forEach(function (fa) { da[fa] = (da[fa] || 0) + ea[fa]; }); }); return da; }
function Y(ba, ca) { var da = {}; Object.keys(ba || {}).forEach(function (ea) { da[ea] = ba[ea] * ca; }); return da; }
function Z(ba, ca) {
var da = {};
if (!ba) return da;
ba.insumos.forEach(function (ea) { if (ea.tipo === "MO" && ea.coeficiente != null) da[ea.funcao] = (da[ea.funcao] || 0) + ea.coeficiente * ca; });
return da;
}
function _(ba, ca, da, ea) {
var fa = 0;
["pedreiro", "ajudante", "armador"].forEach(function (ga) {
var ha = ba[k[ga]] || 0, ia = b(ca[ga]);
if (ha > 0 && ia > 0) fa = Math.max(fa, ha / (ia * da * ea));
});
return fa;
}
function $(ba, ca) {
var da = A(ca), ea = K(ba);
if (!ea) return { ok: false, erro: "Sem paredes paginadas no resultado.", atividades: [] };
var fa = M(ca, ba), ga = {};
fa.forEach(function ($a) { ga[$a.codigo] = $a; });
var ha = Math.max(1, Math.floor(b(da.equipes, 1))), ia = da.jornadaH, ja = da.assentamento;
var ka = [], la = [];
function ma($a) {
$a.tipo = "TI"; $a.lag = $a.lag || 0; $a.predecessoras = $a.predecessoras || [];
$a.marco = !!$a.marco; $a.foraEscopo = !!$a.foraEscopo; $a.horas = $a.horas || {};
if ($a.duracao === undefined) $a.duracao = null;
$a.aDefinir = $a.duracao === null && !$a.marcoPuro;
$a.duracaoCalc = $a.duracao === null ? 0 : $a.duracao;
la.push($a); return $a;
}
function na($a, ab) { var bb = Math.ceil($a - 1e-9); return ab ? Math.max(1, bb) : Math.max(0, bb); }
var oa = ea.pags.map(function ($a) {
var ab = 0; $a.pecas.forEach(function (cb) { if (cb.fiada === 1) ab += cb.area; });
var bb = $a.quant.areaPecas > 0 ? Math.min(1, ab / $a.quant.areaPecas) : 0;
return { id: $a.id, nome: $a.nome || $a.id, area: $a.quant.areaLiquida, a1: $a.quant.areaLiquida * bb, grampos: $a.quant.grampos };
});
var pa = oa.reduce(function ($a, ab) { return $a + ab.a1; }, 0);
var qa = ga["BLK-02"], ra = ga["BLK-07"];
var sa = ma({ id: "blk_fund", nome: "Fundação (fora do escopo Blocok)", categoria: "fundacao", foraEscopo: true,
duracao: da.fundacaoDias == null ? null : Math.max(0, Math.ceil(+da.fundacaoDias)), origem: da.fundacaoDias == null ? "A definir pelo usuário" : "Informado pelo usuário" });
if (sa.aDefinir) ka.push("Duração da fundação a definir: as datas relativas contam 0 dia para ela.");
var ta = Z(qa, pa);
var ua = na(b(da.marcacaoDias) + W(pa, ja.m2Dia, ha), true);
var va = ma({ id: "blk_marc", nome: "Marcação e 1ª fiada", categoria: "alvenaria", predecessoras: ["blk_fund"], duracao: ua, horas: ta, origemDur: "parâmetro RA (editável)",
origem: "Marcação " + da.marcacaoDias + " dia(s) (parâmetro RA) + 1ª fiada " + g(pa, 2) + " m² ÷ " + ja.m2Dia + " m²/dia" });
var wa = [];
var xa = oa.map(function ($a) {
var ab = Math.max(0, $a.area - $a.a1), bb = W(ab, ja.m2Dia, 1) + (ra ? W($a.grampos, da.grampos.unDia, 1) : 0);
return { w: $a, ar: ab, dias: bb, horas: X(Z(qa, ab), Z(ra, $a.grampos)) };
});
if (da.agrupar === "parede" && oa.length > 1) {
var ya = []; for (var za = 0; za < ha; za++) ya.push({ ult: null, fim: 0 });
xa.forEach(function ($a) {
var ab = 0; for (var bb = 1; bb < ya.length; bb++) if (ya[bb].fim < ya[ab].fim) ab = bb;
var cb = ["blk_marc"]; if (ya[ab].ult) cb.push(ya[ab].ult);
var db = na($a.dias, $a.ar > 0 || $a.horas && Object.keys($a.horas).length > 0);
var eb = ma({ id: "blk_ass_" + $a.w.id, nome: "Assentamento — " + $a.w.nome, categoria: "alvenaria", predecessoras: cb, duracao: db, horas: $a.horas, origemDur: "parâmetro RA (editável)",
origem: g($a.ar, 2) + " m² ÷ " + ja.m2Dia + " m²/dia + grampos", equipe: ab + 1 });
ya[ab].ult = eb.id; ya[ab].fim += db; wa.push(eb.id);
});
} else {
var Aa = xa.reduce(function ($a, ab) { return $a + ab.dias; }, 0), Ba = {};
xa.forEach(function ($a) { Ba = X(Ba, $a.horas); });
var Ca = xa.reduce(function ($a, ab) { return $a + ab.ar; }, 0);
ma({ id: "blk_ass", nome: "Assentamento das paredes (amarração + grampos)", categoria: "alvenaria", predecessoras: ["blk_marc"],
duracao: na(Aa / ha, Ca > 0), horas: Ba, origemDur: "parâmetro RA (editável)",
origem: g(Ca, 2) + " m² ÷ " + ja.m2Dia + " m²/dia ÷ " + ha + " equipe(s), mais grampos" });
wa.push("blk_ass");
}
var Da = ea.totais;
var Ea = Z(ga["BLK-04"], Da.acoKg), Fa = Z(ga["BLK-05"], Da.escoramentoVergas);
var Ga = _(Ea, da.armacao, ia, ha), Ha = _(Fa, da.escoramento, ia, ha);
var Ia = Da.acoKg > 0 || Da.escoramentoVergas > 0;
var Ja = ma({ id: "blk_arm", nome: "Armação e escoramento (pilaretes, vergas, cintas)", categoria: "estrutura", predecessoras: wa.slice(),
duracao: na(Ga + Ha, Ia), horas: X(Ea, Fa), origemDur: "parâmetro RA (editável)", origem: g(Da.acoKg, 1) + " kg de aço + " + Da.escoramentoVergas + " escoramento(s) de verga" });
var Ka = Z(ga["BLK-03"], Da.concretoM3);
var La = ma({ id: "blk_conc", nome: "Concretagem de pilaretes, vergas e cintas", categoria: "estrutura", predecessoras: ["blk_arm"],
duracao: na(_(Ka, da.concretagem, ia, ha), Da.concretoM3 > 0), horas: Ka, origemDur: "parâmetro RA (editável)", origem: g(Da.concretoM3, 3) + " m³" });
var Ma = ma({ id: "blk_cura", nome: "Cura do concreto (espera)", categoria: "estrutura", predecessoras: ["blk_conc"],
duracao: Math.max(0, Math.ceil(b(da.curaConcretoDias))), origemDur: "parâmetro RA (editável)", espera: true, origem: "Espera parametrizada (cfg.curaConcretoDias) — premissa RA" });
var Na = ma({ id: "blk_laje", nome: "Laje (fora do escopo Blocok — marco)", categoria: "estrutura", foraEscopo: true, marco: true, predecessoras: ["blk_cura"],
duracao: da.lajeDias == null ? null : Math.max(0, Math.ceil(+da.lajeDias)), origem: da.lajeDias == null ? "A definir pelo usuário" : "Informado pelo usuário" });
if (Na.aDefinir) ka.push("Duração da laje a definir: as datas relativas contam 0 dia para ela.");
var Oa = ma({ id: "blk_escoras", nome: "Cura da laje e retirada do escoramento", categoria: "estrutura", foraEscopo: true, predecessoras: ["blk_laje"],
duracao: Math.max(0, Math.ceil(b(da.lajeCuraDias))), origemDur: "parâmetro RA (editável)", espera: true, origem: "Espera parametrizada (cfg.lajeCuraDias) — premissa RA" });
var Pa = Z(ga["BLK-06"], Da.telaM);
var Qa = ma({ id: "blk_juntas", nome: "Tratamento de juntas (só após retirar o escoramento da laje)", categoria: "acabamento", predecessoras: ["blk_escoras"],
duracao: na(_(Pa, da.juntas, ia, ha), Da.telaM > 0), horas: Pa, origemDur: "parâmetro RA (editável)", origem: g(Da.telaM, 1) + " m de junta (cada face conta)" });
var Ra = ["blk_juntas"];
if (ea.encunhamentoM > 0) {
var Sa = Z(ga["BLK-08"], ea.encunhamentoM);
ma({ id: "blk_encunh", nome: "Encunhamento do topo sob a estrutura", categoria: "alvenaria", predecessoras: ["blk_escoras"],
duracao: na(_(Sa, da.encunhamento, ia, ha), true), horas: Sa, origemDur: "parâmetro RA (editável)", origem: g(ea.encunhamentoM, 2) + " m" });
Ra.push("blk_encunh");
}
var Ta = ma({ id: "blk_acab", nome: "Acabamento (massa e pintura — fora do escopo Blocok)", categoria: "acabamento", foraEscopo: true, predecessoras: Ra,
duracao: da.acabamentoDias == null ? null : Math.max(0, Math.ceil(+da.acabamentoDias)), origem: da.acabamentoDias == null ? "A definir pelo usuário" : "Informado pelo usuário" });
if (Ta.aDefinir) ka.push("Duração do acabamento a definir.");
void Ta; void Qa; void Oa; void Ma; void La; void Ja; void va;
var Ua = {}; la.forEach(function ($a) { Ua[$a.id] = $a; });
la.forEach(function ($a) {
var ab = 0;
$a.predecessoras.forEach(function (bb) { ab = Math.max(ab, Ua[bb].fim + $a.lag); });
$a.inicio = ab; $a.fim = ab + $a.duracaoCalc;
});
var Va = la.reduce(function ($a, ab) { return Math.max($a, ab.fim); }, 0);
var Wa = {}; la.forEach(function ($a) { $a.predecessoras.forEach(function (ab) { (Wa[ab] = Wa[ab] || []).push($a.id); }); });
for (var Xa = la.length - 1; Xa >= 0; Xa--) {
var Ya = la[Xa], Za = Va;
(Wa[Ya.id] || []).forEach(function ($a) { Za = Math.min(Za, Ua[$a].tardio - Ua[$a].lag); });
Ya.tardioFim = Za; Ya.tardio = Za - Ya.duracaoCalc;
}
la.forEach(function ($a) { $a.folga = $a.tardio - $a.inicio; $a.critica = $a.folga === 0; });
var _a = la.filter(function ($a) { return $a.critica; }).map(function ($a) { return $a.id; });
la.forEach(function ($a) { delete $a.tardio; delete $a.tardioFim; delete $a.marcoPuro; });
return { ok: true, atividades: la, caminhoCritico: _a, duracaoTotal: Va, equipes: ha, agrupar: da.agrupar === "parede" ? "parede" : "lote",
unidadeTempo: "dias úteis relativos (dia 0 = início da obra; fim exclusivo)", avisos: ka, produtividade: V(ca) };
}
function aa(ba, ca, da) {
var ea = A(ca), fa = da || $(ba, ca);
if (!fa.ok) return { ok: false, dias: [], porFuncao: {}, totalHoras: 0 };
var ga = fa.duracaoTotal, ha = [], ia;
for (ia = 0; ia < ga; ia++) ha.push({ dia: ia, horas: {}, total: 0 });
fa.atividades.forEach(function (la) {
if (la.duracaoCalc <= 0) return;
Object.keys(la.horas).forEach(function (ma) {
var na = la.horas[ma] / la.duracaoCalc;
for (var oa = la.inicio; oa < la.fim; oa++) { ha[oa].horas[ma] = (ha[oa].horas[ma] || 0) + na; ha[oa].total += na; }
});
});
var ja = {}, ka = 0;
ha.forEach(function (la) {
Object.keys(la.horas).forEach(function (ma) {
ja[ma] = ja[ma] || { horas: 0, picoPessoas: 0 };
ja[ma].horas += la.horas[ma]; ja[ma].picoPessoas = Math.max(ja[ma].picoPessoas, Math.ceil(la.horas[ma] / ea.jornadaH - 1e-9));
la.horas[ma] = d(la.horas[ma]);
});
ka += la.total; la.total = d(la.total);
});
Object.keys(ja).forEach(function (la) { ja[la].horas = d(ja[la].horas); });
return { ok: true, dias: ha, porFuncao: ja, totalHoras: d(ka), jornadaH: ea.jornadaH };
}
return {
FUNC: k, ORIGEM: m, ORI: n, cfgPadrao: y,
PRECOS_REFERENCIA: r, DATA_BASE_PRECOS: o, precoPeca: w, precoEfetivo: function (ba, ca) { return v(A(ba), ca); },
composicoes: M, orcar: S, cronograma: $, histograma: aa, produtividade: V,
_custoComposicao: P, _refDe: K
};
});
