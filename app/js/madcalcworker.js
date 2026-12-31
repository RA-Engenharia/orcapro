/*RA:7c61339d5f2ec3785311f558ec3223c2:b2f43cb093649f33039a8f986f9c8a62*/
(function (a) {
"use strict";
var b = typeof a.importScripts === "function" && typeof a.document === "undefined";
var c = ["madmateriais.js", "madviga.js", "maddim7190.js", "madespecie.js", "madmodelo.js", "madanalise.js", "madligcalc.js",
"madpiso.js", "madmercado.js", "madwoodframe.js", "madcatalogo.js", "maddimensionar.js"];
var d = ["prancha.js", "padraodet.js", "acopranchas.js", "madmemorial.js", "madpranchas.js", "madmanual.js", "madcype.js"];
var e = { "madmateriais.js": "MadMateriais", "madviga.js": "MadViga", "maddim7190.js": "MadDim", "madespecie.js": "MadEspecie", "madmodelo.js": "MadModelo",
"madanalise.js": "MadAnalise", "madligcalc.js": "MadLigCalc", "madpiso.js": "MadPiso", "madmercado.js": "MadMercado", "madwoodframe.js": "MadWoodFrame",
"madcatalogo.js": "MadCatalogo", "maddimensionar.js": "MadDimensionar", "prancha.js": "Prancha", "padraodet.js": "PadraoDet", "acopranchas.js": "AcoPranchas",
"madmemorial.js": "MadMemorial", "madpranchas.js": "MadPranchas", "madmanual.js": "MadManual", "madcype.js": "MadCype" };
var f = "orcapro-madeira-obra", g = 1;
function h(P) { return Array.isArray(P) ? P : []; }
function i(P) { return P && typeof P === "object" && !Array.isArray(P); }
function j(P, Q) { var R = Number(P); return P == null || P === "" || !isFinite(R) ? Q : R; }
function k(P, Q) { return i(P) && Q.every(function (R) { return P[R] !== undefined; }); }
function l(P) {
if (P instanceof RegExp) return new RegExp(P.source, P.flags);
if (Array.isArray(P)) return P.map(l);
if (i(P)) { var Q = {}; Object.keys(P).forEach(function (R) { Q[R] = l(P[R]); }); return Q; }
return P;
}
function m(P) { return a[P] || null; }
var n = [
{ id: "fonte", rotulo: "Fonte de peças (peças com seção, espécie e posição)", obrigatorio: true, arquivo: "madeira_*.json", e: function (P) { return i(P) && Array.isArray(P.pecas) && P.piso_pw !== undefined; } },
{ id: "sobreposicao", rotulo: "Sobreposição do modelo (pilaretes e painéis)", obrigatorio: true, arquivo: "*_sobreposicao.json", e: function (P) { return k(P, ["pilaretes_v18"]) || k(P, ["paineis_v18", "novas"]); } },
{ id: "calcPiso", rotulo: "Cargas do piso por zona (calc_piso_v18)", obrigatorio: true, arquivo: "calc_piso_v18.json", e: function (P) { return k(P, ["G_Z_kN_m2", "cargas_area_barrotes"]); } },
{ id: "cargasCype", rotulo: "Cargas da cobertura e das paredes", obrigatorio: true, arquivo: "cargas_cype.json", e: function (P) { return k(P, ["cobertura_g_kN_m2", "piso_SC_kN_m2"]); } },
{ id: "ventoParedes", rotulo: "Vento nas paredes (NBR 6123)", obrigatorio: true, arquivo: "vento_paredes.json", e: function (P) { return k(P, ["q_kPa", "X", "Y"]); } },
{ id: "ligacoes", rotulo: "Ligações da fonte (tipos, quantidades, ferragens)", obrigatorio: false, arquivo: "ligacoes_*.json", e: function (P) { return k(P, ["ligacoes", "ferragens", "regras"]); } },
{ id: "calcLigacoes", rotulo: "Cálculo das ligações emitido (L01–L15)", obrigatorio: false, arquivo: "calc_ligacoes.json", e: function (P) { return i(P) && P.premissas !== undefined && Object.keys(P).some(function (Q) { return /^L\d{2}$/.test(Q); }); } },
{ id: "cena", rotulo: "Cena 3D (piso e manual de montagem)", obrigatorio: false, arquivo: "cena_*.json", e: function (P) { return k(P, ["objetos", "mats"]); } },
{ id: "resultadosCype", rotulo: "Resultados do CYPE 3D (reações e esforços)", obrigatorio: false, arquivo: "resultados_*.json", e: function (P) { return k(P, ["reacoes", "esforcos", "bandas_placas"]); } },
{ id: "calcPisoPrevio", rotulo: "Piso — hold-downs e cortante do vento", obrigatorio: false, arquivo: "calc_piso.json", e: function (P) { return k(P, ["hold_downs", "cortante_vento", "painel"]); } },
{ id: "paredes", rotulo: "Paredes de contraventamento (painéis e planos)", obrigatorio: false, arquivo: "entrada.json (wood frame)", e: function (P) { return i(P) && P.paineis && typeof P.paineis === "object" && Array.isArray(P.planos); } },
{ id: "camadasPiso", rotulo: "Camadas do piso por zona", obrigatorio: false, arquivo: "camadas_piso.json", e: function (P) { return k(P, ["pacotes", "zonas", "camadas"]); } }
];
function o(P) {
if (i(P) && P.formato === f) return "pacote";
for (var Q = 0; Q < n.length; Q++) { try { if (n[Q].e(P)) return n[Q].id; } catch (R) {} }
return null;
}
function p(P) {
return { formato: f, versao: g, nome: (P && P.nome) || "", criadoEm: new Date().toISOString().slice(0, 10), obra: { nome: (P && P.nome) || "", local: (P && P.local) || "" },
arquivos: {}, premissasObra: {} };
}
function q(P, Q, R) {
var S = o(R);
if (S === "pacote") {
if (j(R.versao, 0) > g) return { ok: false, motivo: "“" + Q + "” é de uma versão mais nova do pacote (" + R.versao + "): atualize o OrçaPRO." };
Object.keys(R.arquivos || {}).forEach(function (U) { P.arquivos[U] = R.arquivos[U]; });
if (R.obra) P.obra = R.obra;
if (R.nome) P.nome = R.nome;
if (R.premissasObra) P.premissasObra = R.premissasObra;
if (R.exemplo) P.exemplo = R.exemplo;
return { ok: true, id: "pacote", rotulo: "Pacote da obra (" + Object.keys(R.arquivos || {}).length + " arquivos)" };
}
if (!S) return { ok: false, motivo: "“" + Q + "” não é um arquivo que o cálculo da madeira conheça (fonte de peças, sobreposição, cargas, vento, ligações, cena, piso, paredes)." };
P.arquivos[S] = R;
var T = n.filter(function (U) { return U.id === S; })[0];
return { ok: true, id: S, rotulo: T.rotulo };
}
function r(P) {
var Q = (P && P.arquivos) || {}, R = [], S = [], T = [];
n.forEach(function (V) {
if (Q[V.id]) S.push({ id: V.id, rotulo: V.rotulo, obrigatorio: V.obrigatorio });
else if (V.obrigatorio) R.push({ id: V.id, rotulo: V.rotulo, arquivo: V.arquivo });
else T.push({ id: V.id, rotulo: V.rotulo, arquivo: V.arquivo });
});
var U = [];
if (!Q.cena || !Q.resultadosCype || !Q.calcPisoPrevio || !Q.ligacoes) U.push("Sem cena, resultados do CYPE, piso prévio e ligações da fonte o piso seco não é verificado localmente (fica em “não abrangido”) e o manual de montagem sai sem ilustração.");
if (!Q.paredes) U.push("Sem os painéis de wood frame as paredes de contraventamento ficam fora do cálculo.");
return { ok: !R.length, falta: R, tem: S, opcionais: T, avisos: U,
pecas: Q.fonte ? h(Q.fonte.pecas).length : 0 };
}
var s = [
{ id: "pergolado", rotulo: "Pergolado — pilares compostos e vigas das coberturas", modelo: "^PILAR$|^COB_|^COBINF_", fonte: ["^PILAR_|^COB_"] },
{ id: "embutida", rotulo: "Viga de topo e vergas (embutidas na parede)", modelo: "^GUIA_10x20$|^VERGA_10x20$", fonte: ["^WF_GUIA_SUP$", "^WF_VERGA$"] },
{ id: "piso", rotulo: "Piso seco — barrotes, vigas principais e testeiras", modelo: "^BAR_|^VP_|^DORM_|^TEST_", fonte: ["^PISO_"] },
{ id: "woodframe", rotulo: "Wood frame (montantes, guias) e forro", modelo: "^FORRO_|^GUIA_10x5$", fonte: ["^WF_|^FORRO_"] },
{ id: "aparente", rotulo: "Brise e ripado (fora do modelo analítico)", modelo: null, fonte: ["^BRISE|^RIPADO|^PERGOLADO"] }
];
function t(P, Q) { var R = h(P && P.grupoEspecie); for (var S = 0; S < R.length; S++) if (R[S][0] && R[S][0].source === Q) return R[S]; return null; }
function u(P, Q) { for (var R = 0; R < P.length; R++) if (P[R].grupo && P[R].grupo.source === Q && !P[R].secoes) return P[R]; for (var S = 0; S < P.length; S++) if (P[S].grupo && P[S].grupo.source === Q) return P[S]; return null; }
function v() {
var P = m("MadDimensionar"), Q = m("MadEspecie"), R = P && P.QUIOSQUE, S = (Q && Q.QUIOSQUE) || [], T = {};
s.forEach(function (V) {
var W = V.modelo ? t(R, V.modelo) : null, X = u(S, V.fonte[0]);
T[V.id] = (W && W[1]) || (X && X.especie) || "";
});
var U = {};
Object.keys((R && R.decisoesRT) || {}).forEach(function (V) { var W = R.decisoesRT[V]; U[V] = { ativo: true, b_cm: W.b_cm, h_cm: W.h_cm, especie: W.especie || "", motivo: W.motivo || "" }; });
return { especiePorFuncao: T, classes: { tatajuba: "nativa:D40", itauba: "nativa:D40", pinus_cca: "peca:C20" },
perfil: { umidade: 3, limVao: 350, limBalanco: 175, psi2: 0.4 }, decisoesRT: U };
}
function w() {
var P = m("MadMateriais"), Q = { especies: [], classes: [], funcoes: s.map(function (R) { return { id: R.id, rotulo: R.rotulo, modelo: !!R.modelo }; }) };
if (P) {
Object.keys(P.ESPECIES || {}).forEach(function (R) { Q.especies.push({ id: R, nome: P.ESPECIES[R].nome, classe2022: P.ESPECIES[R].classe2022 }); });
Object.keys(P.CLASSES_2022 || {}).forEach(function (R) { Q.classes.push({ id: R, nome: P.CLASSES_2022[R].nome, grupo: P.CLASSES_2022[R].grupo }); });
}
return Q;
}
function x() {
var P = m("MadCatalogo"), Q = m("MadMercado");
if (!P || !Q || !P.DADOS) return { lista: null, fonte: "" };
var R = P.DADOS.fontes && P.DADOS.fontes.nibra_pro_2025;
var S = Q.catalogoDeJson({ fonte: R, produtos: P.DADOS.produtos.filter(function (T) { return T.catalogo === "nibra_pro_2025"; }) }, "Nibra");
return { lista: S, fonte: "Nibra — " + ((R && (R.titulo || R.arquivo)) || "Catálogo Pro 2025") + " (Wood Framing, p. 5)" };
}
function y(P, Q) {
var R = (P && P.arquivos) || {}, S = Q || v(), T = m("MadDimensionar"), U = m("MadEspecie"), V = m("MadPiso"), W = m("MadCatalogo");
if (!T || !U) throw new Error("os motores da madeira não carregaram (maddimensionar.js / madespecie.js)");
var X = r(P);
if (!X.ok) throw new Error("faltam no pacote: " + X.falta.map(function (ea) { return ea.rotulo; }).join("; "));
var Y = l(T.QUIOSQUE), Z = l(U.QUIOSQUE), _ = new Date().toISOString().slice(0, 10), $ = [];
s.forEach(function (ea) {
var fa = (S.especiePorFuncao || {})[ea.id]; if (!fa) return;
if (ea.modelo) { var ga = t(Y, ea.modelo); if (ga && ga[1] !== fa) { ga[1] = fa; $.push(ea.id); } }
ea.fonte.forEach(function (ha) {
Z.forEach(function (ia) {
if (ia.grupo && ia.grupo.source === ha && ia.especie !== fa) { ia.especie = fa; ia.origem = "premissa alterada na tela do cálculo (" + _ + ")"; ia.data = _; if ($.indexOf(ea.id) < 0) $.push(ea.id); }
});
});
});
var aa = {};
Object.keys(S.decisoesRT || {}).forEach(function (ea) {
var fa = S.decisoesRT[ea], ga = (T.QUIOSQUE.decisoesRT || {})[ea] || {};
if (!fa || fa.ativo === false) return;
aa[ea] = { b_cm: j(fa.b_cm, ga.b_cm), h_cm: j(fa.h_cm, ga.h_cm), especie: fa.especie || ga.especie, grupoFonte: ga.grupoFonte, motivo: fa.motivo || ga.motivo || "decisão do RT (tela do cálculo)" };
});
Y.decisoesRT = aa;
var ba = P.premissasObra || {}, ca = x();
var da = {
fonte: R.fonte, sobreposicao: R.sobreposicao, calcPiso: R.calcPiso, cargasCype: R.cargasCype, ventoParedes: R.ventoParedes,
especies: Z, grupos: Y, semDecisoesRT: !Object.keys(aa).length,
classes: l(S.classes || v().classes),
perfil: { umidade: j(S.perfil && S.perfil.umidade, 3), limVao: j(S.perfil && S.perfil.limVao, 350), limBalanco: j(S.perfil && S.perfil.limBalanco, 175), psi2: j(S.perfil && S.perfil.psi2, 0.4) },
catalogo: W || undefined, catalogoMadeira: ca.lista || undefined, catalogoMadeiraFonte: ca.lista ? ca.fonte : undefined,
calcLigacoes: R.calcLigacoes, ligacoesFonte: R.ligacoes, camadasPiso: R.camadasPiso,
painelPiso: ba.painelPiso, pendenciasObra: h(ba.pendenciasObra).slice()
};
if (R.paredes) { da.paineis = R.paredes.paineis; da.planos = R.paredes.planos; }
if (V && V.entradasQuiosque && R.cena && R.resultadosCype && R.calcPisoPrevio && R.ligacoes) {
da.entradasPiso = V.entradasQuiosque({ madeira: R.fonte, sobreposicao: R.sobreposicao, ligacoes: R.ligacoes, cena: R.cena, cype: R.resultadosCype, calcPiso: R.calcPisoPrevio });
}
da._mudou = $;
return da;
}
var z = ["motores", "especies", "piso", "modelo", "analise", "esforcos", "estabilidade", "verificacao", "compra", "paredes"];
function A(P, Q) {
var R = [], S = 0, T = 0, U = Date.now();
function V(X) { X.ms = Date.now() - U; try { Q(X); } catch (Y) {} }
function W(X, Y, Z) {
if (!X || typeof X[Y] !== "function") return;
var _ = X[Y]; R.push([X, Y, _]);
X[Y] = function () { Z.apply(this, arguments); return _.apply(this, arguments); };
}
W(m("MadEspecie"), "aplicar", function () { V({ etapa: "especies" }); });
W(m("MadPiso"), "calcular", function () { V({ etapa: "piso" }); });
W(m("MadModelo"), "gerar", function () { V({ etapa: "modelo" }); });
W(m("MadAnalise"), "montar", function (X) { V({ etapa: "analise", barras: X && X.barras ? X.barras.length : 0, nos: X && X.nos ? X.nos.length : 0 }); });
W(m("MadAnalise"), "esforcos", function () { V({ etapa: "esforcos" }); });
W(m("MadAnalise"), "estabilidade", function () { V({ etapa: "estabilidade" }); });
W(m("MadDim"), "barra2022", function () { S++; var X = Date.now(); if (X - T > 150) { T = X; V({ etapa: "verificacao", n: S }); } });
W(m("MadMercado"), "listaDeCompra", function () { V({ etapa: "compra" }); });
W(m("MadWoodFrame"), "calcular", function () { V({ etapa: "paredes" }); });
try { return P(); }
finally { R.forEach(function (X) { X[0][X[1]] = X[2]; }); }
}
var B = null;
function C(P, Q, R) {
R = typeof R === "function" ? R : function () {};
var S = m("MadDimensionar");
if (!S || !S.calcular) throw new Error("O motor do cálculo da madeira (js/maddimensionar.js) não carregou.");
var T = Date.now();
var U = A(function () { var V = y(P, Q); var W = S.calcular(V); W._mudou = V._mudou; return W; }, R);
U.msTotal = Date.now() - T;
B = { r: U, pacote: P, premissas: Q || v() };
return U;
}
function D(P) { var Q = m("MadMateriais"); try { return (Q && Q.especie(P).nome) || P; } catch (R) { return P; } }
function E(P) { return String(P || "").split(" (")[0]; }
function F(P) {
if (!P) return null;
var Q = (m("MadDimensionar") || {}).QUIOSQUE || {}, R = Q.funcoes || {}, S = {}, T = [];
h(P.verificacoes).forEach(function (Y) {
var Z = S[Y.grupo];
if (!Z) { Z = S[Y.grupo] = { grupo: Y.grupo, funcao: Y.funcao || R[Y.grupo] || Y.grupo, n: 0, reprovados: 0, max: null }; T.push(Y.grupo); }
Z.n++; if (!(Y.eta <= 1)) Z.reprovados++;
if (!Z.max || Y.eta > Z.max.eta) Z.max = Y;
});
var U = T.map(function (Y) {
var Z = S[Y], _ = Z.max;
return { grupo: Z.grupo, funcao: Z.funcao, n: Z.n, reprovados: Z.reprovados, etaMax: _.eta, governa: _.governa, combinacao: _.combinacao, membro: _.membro,
especie: E(_.especie), classe: _.classe, secao: _.secao, beta: _.beta, ok: Z.reprovados === 0 };
});
var V = P.analise || {}, W = V.estabilidade || {};
var X = P.compra ? { pendencias: h(P.compra.pendencias), catalogoFonte: P.compra.catalogoFonte || "", cotacao: h(P.compra.cotacao), grupos: h(P.compra.grupos).map(function (Y) {
var Z = Y.plano || null;
return { especie: Y.especie, especieNome: E(D(Y.especie)), secao: Y.secao, b_mm: Y.b_mm, h_mm: Y.h_mm, n: Y.n, util_m: Y.util_m, volume_m3: Y.volume_m3,
fornecedor: Y.catalogo ? Y.catalogo.fornecedor : (Y.sobMedida ? Y.sobMedida.fornecedor : ""), produto: Y.catalogo ? (Y.catalogo.nome || Y.catalogo.produtoId) + (Y.origem ? " — " + Y.origem.texto : "") : (Y.sobMedida ? "serrada sob medida (cotação por m³)" : ""), bruta: !!(Y.catalogo && Y.catalogo.bruta),
origem: Y.origem ? Y.origem.texto : "", sobMedida: !!Y.sobMedida,
porComprimento: Z ? Z.porComprimento : null, barras: Z ? h(Z.barras).length : 0, comprado_m: Z ? Z.comprado_m : null, aproveitamento: Z ? Z.aproveitamento : null,
pendencia: Y.pendencia || "" };
}) } : null;
return {
ok: !!P.ok, msTotal: P.msTotal || P.ms || 0, mudou: h(P._mudou),
impedimentos: h(P.impedimentos), pendencias: h(P.pendencias), avisos: h(P.avisos), naoAbrangido: h(P.naoAbrangido),
premissas: h(P.premissas).map(function (Y) { return { item: Y.item, valor: Y.valor, fonte: Y.fonte, confianca: Y.confianca }; }),
alphaCr: V.alphaCr == null ? null : V.alphaCr, alphaCrMin: W.alphaCrMin == null ? null : W.alphaCrMin, combinacaoCritica: W.combinacaoCritica || "",
criterioBeta: V.criterioBeta || "", beta: V.beta || {}, combinacoes: h(P.combinacoes).length,
funcoes: U, verificados: h(P.verificacoes).length,
reprovacoes: h(P.reprovacoes).map(function (Y) { return { grupo: Y.grupo, funcao: Y.funcao, membros: h(Y.membros).length, etaMax: Y.etaMax, mecanismo: Y.mecanismo, alternativas: h(Y.alternativas) }; }),
reacoes: h(P.reacoesFundacao).map(function (Y) {
var Z = { pilarete: Y.pilarete, x: Y.x, y: Y.y, G: Y.G ? Y.G.N : null, Q: Y.Q ? Y.Q.N : null };
["V1", "V2", "V3", "V4"].forEach(function (_) { Z[_] = Y[_] ? { N: Y[_].N, Vx: Y[_].Vx, Vy: Y[_].Vy } : null; });
return Z;
}),
reacoesConvencao: P.reacoesConvencao || "",
ligacoes: h(P.ligacoes).map(function (Y) { return { codigo: Y.codigo, sub: Y.sub || "", tipo: Y.tipo, descricao: Y.descricao, quantidade: Y.quantidade, eta: Y.eta == null ? null : Y.eta, ok: Y.ok }; }),
painelWall: P.painelWall ? { conclusao: P.painelWall.conclusao || "", impedeUso: !!P.painelWall.impedeUso } : null,
nivel: P.nivel || null,
modelo: P.modelo ? { nos: P.modelo.nos, barras: P.modelo.barras, placas: P.modelo.placas } : null,
porEspecie: P.especies && P.especies.porEspecie ? Object.keys(P.especies.porEspecie).map(function (Y) { var Z = P.especies.porEspecie[Y]; return { especie: Y, nome: E(D(Y)), n: Z.n, volume_m3: Z.volume_m3 }; }) : [],
compra: X
};
}
var G = { "\u2014": "-", "\u2013": "-", "\u2212": "-", "\u2264": "<=", "\u2265": ">=", "\u2192": "->", "\u2018": "'", "\u2019": "'", "\u201c": "\"", "\u201d": "\"",
"\u2026": "...", "\u03b7": "eta", "\u03c3": "sigma", "\u03a3": "Soma", "\u03b1": "alfa", "\u03b2": "beta", "\u03b3": "gama", "\u03bb": "lambda", "\u2248": "~", "\u26a0": "!" };
function H(P) { return String(P).replace(/[^\u0000-\u00ff]/g, function (Q) { return G[Q] || "?"; }); }
function I(P, Q) {
if (!B || !B.r) throw new Error("Calcule primeiro: os documentos saem do resultado do cálculo.");
var R = B.r, S = B.pacote.arquivos || {}, T = l(Q || {});
if (P === "memorial") {
var U = m("MadMemorial"); if (!U) throw new Error("o gerador do memorial (js/madmemorial.js) não carregou");
var V = U.gerar(R, T);
return { ok: V.ok, html: V.html, titulo: V.titulo, secoes: h(V.secoes).length, avisos: h(V.avisos) };
}
if (P === "pranchas") {
var W = m("MadPranchas"); if (!W) throw new Error("o gerador das pranchas (js/madpranchas.js) não carregou");
T.fonte = S.fonte; T.ligacoesFonte = S.ligacoes; T.catalogo = m("MadCatalogo");
var X = W.gerar(R, T);
return { ok: X.ok, avisos: h(X.avisos), folhas: h(X.folhas).map(function (ba) { return { id: ba.id, numero: ba.numero, titulo: ba.titulo, formato: ba.formato, escala: ba.escala, svg: ba.svg, dxf: ba.dxf }; }) };
}
if (P === "manual") {
var Y = m("MadManual"); if (!Y) throw new Error("o gerador do manual (js/madmanual.js) não carregou");
T.fonte = S.fonte; T.cena = S.cena; T.catalogo = m("MadCatalogo");
var Z = Y.gerar(R, T);
return { ok: Z.ok, html: Z.html, paginas: h(Z.paginas).length, etapas: h(Z.etapas).length, avisos: h(Z.avisos) };
}
if (P === "cype") {
var _ = m("MadCype"); if (!_) throw new Error("o exportador do CYPE (js/madcype.js) não carregou");
var $ = _.pacote(R, T), aa = {};
Object.keys($.arquivos || {}).forEach(function (ba) { aa[ba] = { latin1: !/\.md$/i.test(ba), texto: /\.md$/i.test(ba) ? $.arquivos[ba] : H(_.paraLatin1($.arquivos[ba])) }; });
return { ok: true, arquivos: aa, avisos: h($.avisos), series: h($.series).length, cargas: h($.cargas).length };
}
throw new Error("saída desconhecida: " + P);
}
var J = { FORMATO: f, VERSAO: g, MOTORES: c, SAIDAS: d, GLOBAL_DE: e, ARQUIVOS: n, FUNCOES: s, ETAPAS: z,
reconhecer: o, novoPacote: p, juntar: q, conferir: r, premissasPadrao: v, opcoes: w,
catalogoMadeira: x, entrada: y, comProgresso: A, rodar: C, resumir: F, gerar: I,
ultimo: function () { return B; }, clonar: l };
if (!b) {
a.MadCalcWorker = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
return;
}
var K = null, L = [], M = "";
try { var N = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); if (N) M = "?v=" + N[1]; } catch (P) {}
function O() {
if (K) return;
K = [];
c.concat(d).forEach(function (P) {
try { a.importScripts(P + M); K.push(P); }
catch (Q) { L.push(P); }
});
}
a.onmessage = function (P) {
var Q = P.data || {}, R = Date.now();
try {
O();
if (Q.tipo === "calcular") {
a.postMessage({ tipo: "motores", id: Q.id, carregados: K, faltam: L });
var S = L.filter(function (W) { return c.indexOf(W) >= 0; });
if (S.length) { a.postMessage({ tipo: "erro", id: Q.id, mensagem: "Não carregou: " + S.join(", ") }); return; }
var T = function (W) { W.tipo = "progresso"; W.id = Q.id; a.postMessage(W); };
var U = C(Q.pacote, Q.premissas, T);
a.postMessage({ tipo: "fim", id: Q.id, ms: Date.now() - R, texto: JSON.stringify(F(U)) });
} else if (Q.tipo === "gerar") {
var V = I(Q.qual, Q.opcoes);
a.postMessage({ tipo: "saida", id: Q.id, qual: Q.qual, ms: Date.now() - R, texto: JSON.stringify(V) });
}
} catch (W) {
a.postMessage({ tipo: "erro", id: Q.id, qual: Q.qual, mensagem: W && W.message ? W.message : String(W), pilha: W && W.stack ? String(W.stack).slice(0, 1200) : "" });
}
};
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
