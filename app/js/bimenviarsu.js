/*RA:1935de1eeb3d349353633b76091e0ab5:fc5e1d46bb2eb276ded4ecf6bd4a1c31*/
(function (a) {
"use strict";
function b(B) { return Array.isArray(B) ? B : []; }
function c(B) { return B == null ? "" : String(B); }
function d(B, C) { var D = Number(B); return isFinite(D) ? D : C; }
function e(B) { return Math.round(B * 10000) / 10000; }
var f = {
IFCWALL: "IfcWall", IFCWALLSTANDARDCASE: "IfcWall", IFCSLAB: "IfcSlab", IFCCOLUMN: "IfcColumn", IFCBEAM: "IfcBeam", IFCROOF: "IfcRoof",
IFCDOOR: "IfcDoor", IFCWINDOW: "IfcWindow", IFCSTAIR: "IfcStair", IFCSTAIRFLIGHT: "IfcStairFlight", IFCRAILING: "IfcRailing",
IFCCOVERING: "IfcCovering", IFCFOOTING: "IfcFooting", IFCPLATE: "IfcPlate", IFCMEMBER: "IfcMember", IFCSPACE: "IfcSpace",
IFCFURNISHINGELEMENT: "IfcFurnishingElement", IFCBUILDINGELEMENTPROXY: "IfcBuildingElementProxy", IFCSANITARYTERMINAL: "IfcSanitaryTerminal",
IFCPIPESEGMENT: "IfcPipeSegment", IFCPIPEFITTING: "IfcPipeFitting", IFCFLOWTERMINAL: "IfcFlowTerminal", IFCLIGHTFIXTURE: "IfcLightFixture",
IFCCABLECARRIERSEGMENT: "IfcCableCarrierSegment", IFCFLOWSEGMENT: "IfcFlowSegment", IFCFLOWFITTING: "IfcFlowFitting",
IFCSITE: "IfcSite", IFCGEOGRAPHICELEMENT: "IfcGeographicElement", IFCPILE: "IfcPile", IFCELEMENTASSEMBLY: "IfcElementAssembly"
};
function g(B) { var C = c(B).toUpperCase(); return f[C] || (C ? "IfcBuildingElementProxy" : ""); }
var h = {
parede: "Paredes", laje: "Pisos", forro: "Forros", cobertura: "Cobertura", telhado: "Cobertura", borda: "Cobertura", platibanda: "Cobertura",
porta: "Esquadrias", janela: "Esquadrias", pilar: "Estrutura", viga: "Estrutura", fundacao: "Estrutura", escada: "Escadas", lance: "Escadas", patamar: "Escadas",
guarda: "Guarda-corpos", rodape: "Rodapés", ambiente: "Ambientes", generico: "Mobiliário",
dispositivo_eletrico: "Instalações", luminaria: "Instalações", equipamento_eletrico: "Instalações", mep: "Instalações",
topossolido: "Terreno", subregiao: "Terreno", plataforma: "Terreno", divisa: "Terreno", componente_terreno: "Terreno"
};
var i = {
loucas: "Louças e metais", equipamento: "Equipamentos", acessorio_tubulacao: "Instalações", andaime: "Andaime", pilar: "Estrutura", viga: "Estrutura", estrutural: "Estrutura",
porta: "Esquadrias", janela: "Esquadrias", mobiliario: "Mobiliário", moveis: "Mobiliário"
};
var j = {
IfcWall: "Paredes", IfcSlab: "Pisos", IfcColumn: "Estrutura", IfcBeam: "Estrutura", IfcMember: "Estrutura", IfcPlate: "Estrutura", IfcFooting: "Estrutura", IfcPile: "Estrutura",
IfcRoof: "Cobertura", IfcCovering: "Forros e revestimentos", IfcDoor: "Esquadrias", IfcWindow: "Esquadrias", IfcStair: "Escadas", IfcStairFlight: "Escadas", IfcRailing: "Guarda-corpos",
IfcPipeSegment: "Instalações", IfcPipeFitting: "Instalações", IfcFlowSegment: "Instalações", IfcFlowFitting: "Instalações", IfcFlowTerminal: "Instalações",
IfcSanitaryTerminal: "Louças e metais", IfcLightFixture: "Instalações", IfcCableCarrierSegment: "Instalações", IfcFurnishingElement: "Mobiliário",
IfcSite: "Terreno", IfcGeographicElement: "Terreno", IfcBuildingElementProxy: "Volumes e outros"
};
var k = { arquitetura: "Arquitetura", estrutura: "Estrutura", hidro: "Hidrossanitário", hidraulica: "Hidrossanitário", hidrossanitario: "Hidrossanitário", eletrica: "Elétrica", climatizacao: "Climatização", metalica: "Estrutura metálica", madeira: "Estrutura de madeira", marmoraria: "Marmoraria", outros: "Outros" };
function l(B) { var C = c(B).toLowerCase(); return k[C] || (C ? C.charAt(0).toUpperCase() + C.slice(1) : "Arquitetura"); }
function m(B, C, D, E) {
return [B[0] * C + B[4] * D + B[8] * E + B[12], B[1] * C + B[5] * D + B[9] * E + B[13], B[2] * C + B[6] * D + B[10] * E + B[14]];
}
function n(B) {
var C = B[0], D = B[4], E = B[8], F = B[1], G = B[5], H = B[9], I = B[2], J = B[6], K = B[10];
var L = C * (G * K - H * J) - D * (F * K - H * I) + E * (F * J - G * I);
if (Math.abs(L) < 1e-12) return null;
var M = 1 / L;
var N = (G * K - H * J) * M, O = (E * J - D * K) * M, P = (D * H - E * G) * M,
Q = (H * I - F * K) * M, R = (C * K - E * I) * M, S = (E * F - C * H) * M,
T = (F * J - G * I) * M, U = (D * I - C * J) * M, V = (C * G - D * F) * M;
var W = B[12], X = B[13], Y = B[14];
return [N, Q, T, 0, O, R, U, 0, P, S, V, 0, -(N * W + O * X + P * Y), -(Q * W + R * X + S * Y), -(T * W + U * X + V * Y), 1];
}
function o(B, C) {
var D = new Array(16), E, F, G;
for (F = 0; F < 4; F++) for (E = 0; E < 4; E++) { var H = 0; for (G = 0; G < 4; G++) H += B[G * 4 + E] * C[F * 4 + G]; D[F * 4 + E] = H; }
return D;
}
function p(B, C) { var D = Math.pow(10, C); return B.map(function (E) { var F = Math.round(E * D) / D; return F === 0 ? 0 : F; }); }
function q(B) {
var C = 0x811c9dc5 >>> 0, D = B.join("|"), E;
for (E = 0; E < D.length; E++) { C ^= D.charCodeAt(E); C = Math.imul(C, 0x01000193) >>> 0; }
return ("00000000" + C.toString(16)).slice(-8);
}
function r(B, C) {
var D = 0x811c9dc5 >>> 0, E = Math.pow(10, C), F;
for (F = 0; F < B.length; F++) { var G = Math.round(B[F] * E); D ^= (G & 0xffff); D = Math.imul(D, 0x01000193) >>> 0; D ^= ((G >> 16) & 0xffff); D = Math.imul(D, 0x01000193) >>> 0; }
return ("00000000" + D.toString(16)).slice(-8) + ":" + B.length;
}
function s(B) { return [0, 1, 2].map(function (C) { return ("0" + Math.max(0, Math.min(255, Math.round(d(B[C], 0.8) * 255))).toString(16)).slice(-2); }).join("").toUpperCase(); }
function t(B) { return [0, 1, 2].map(function (C) { return Math.max(0, Math.min(255, Math.round(d(B[C], 0.8) * 255))); }); }
function u(B) {
var C = Math.round(d(B.opacidade, 1) * 100);
var D = c(B.matNome).replace(/\s+/g, " ").trim();
if (!D) D = "Cor " + s(B.cor || [0.8, 0.8, 0.8]);
if (C < 100 && !/%/.test(D)) D += " " + C + "%";
return "OrcaPRO · " + D;
}
function v(B, C, D) {
var E = false, F, G;
for (F = 0, G = D.length - 1; F < D.length; G = F++) {
var H = D[F].x, I = D[F].z, J = D[G].x, K = D[G].z;
if (((I > C) !== (K > C)) && (B < (J - H) * (C - I) / (K - I) + H)) E = !E;
}
return E;
}
function w(B, C, D) {
var E = 1e9, F, G;
for (F = 0, G = D.length - 1; F < D.length; G = F++) {
var H = D[G].x, I = D[G].z, J = D[F].x, K = D[F].z, L = J - H, M = K - I, N = L * L + M * M;
var O = N > 0 ? Math.max(0, Math.min(1, ((B - H) * L + (C - I) * M) / N)) : 0;
var P = Math.sqrt(Math.pow(B - (H + O * L), 2) + Math.pow(C - (I + O * M), 2));
if (P < E) E = P;
}
return E;
}
function x(B, C) {
var D = null;
b(B).forEach(function (E) { if (d(E.elevacao, 0) <= C + 0.05 && (!D || d(E.elevacao, 0) >= d(D.elevacao, 0))) D = E; });
return D || (b(B)[0] || null);
}
function y(B) { return c(B && B.def && B.def.grupo) || "Outros"; }
function z(B) {
B = B || {};
var C = [], D = b(B.niveis).map(function (Z) { return { id: c(Z.id), nome: c(Z.nome), elevacao: e(d(Z.elevacao, 0)) }; });
var E = {}; b(B.elementos).forEach(function (Z) { if (Z && Z.id != null) E[String(Z.id)] = Z; });
var F = (B.res && B.res.porId) || {};
var G = b(B.estado && B.estado.ambientes).filter(function (Z) { return Z && Z.calc && b(Z.calc.contorno).length >= 3; });
var H = [], I = {};
b(B.malhas).forEach(function (Z) {
if (!Z || !Z.pos || Z.pos.length < 9) return;
var _ = String(Z.id);
if (!I[_]) { I[_] = []; H.push(_); }
I[_].push(Z);
});
var J = {}, K = [];
function L(Z) {
var _ = u(Z);
if (!J[_]) { J[_] = { nome: _, cor: t(Z.cor || [0.8, 0.8, 0.8]), opacidade: Math.round(d(Z.opacidade, 1) * 1000) / 1000, pecas: 0 }; K.push(_); }
return J[_];
}
var M = {}, N = [], O = {};
var P = [], Q = 0, R = 0, S = 0, T = { min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9] };
function U(Z) { for (var _ = 0; _ < 3; _++) { if (Z[_] < T.min[_]) T.min[_] = Z[_]; if (Z[_] > T.max[_]) T.max[_] = Z[_]; } }
H.forEach(function (Z) {
var _ = I[Z], $ = E[Z] || {}, aa = F[Z] || null;
var ba = !!($.familia && $.familia.famId != null);
var ca = aa ? aa.categoria : (ba ? "generico" : "");
var da = g($.tipo);
var ea;
if (aa && aa.origem === "mep") ea = "Instalações";
else if (ca === "generico" && ba && i[c($.famCategoria)]) ea = i[c($.famCategoria)];
else if (aa && h[ca]) ea = h[ca];
else if ($.volume && $.volume.categoria && h[$.volume.categoria] && $.volume.categoria !== "generico") ea = h[$.volume.categoria];
else ea = j[da] || (ba ? "Mobiliário" : "Outros");
var fa = l($.disciplina);
var ga = fa === ea ? fa : fa + " - " + ea;
var ha = c($.nome) || (aa ? aa.nomeCategoria : Z);
var ia = aa && aa.marca != null ? c(aa.marca) : "";
var ja = aa ? c(aa.tipoNome) : c($.tipoNome);
var ka = c($.famNome);
var la = ba ? ((ka || ha) + (ja && ja !== ka && (ka || ha).indexOf(ja) < 0 ? " : " + ja : "")) : "";
var ma = {}, na = -1, oa = null;
_.forEach(function (Sa) {
var Ta = L(Sa), Ua = (Sa.idx ? Sa.idx.length : Sa.pos.length / 3) / 3;
ma[Ta.nome] = (ma[Ta.nome] || 0) + Ua;
if (ma[Ta.nome] > na) { na = ma[Ta.nome]; oa = Ta; }
});
if (oa) oa.pecas++;
var pa = [];
if (aa) b(aa.params).forEach(function (Sa) {
var Ta = c(Sa.texto);
if (Sa.valor == null && !Ta) return;
if (Ta === "" && (Sa.valor === "" || Sa.valor == null)) return;
pa.push({ grupo: y(Sa), nome: c(Sa.def.nome), id: c(Sa.def.id), lado: c(Sa.def.lado), un: c(Sa.def.un), valor: (typeof Sa.valor === "number" || typeof Sa.valor === "boolean") ? Sa.valor : c(Sa.valor), texto: Ta });
});
if (!aa) {
var qa = [["comprimento", "Comprimento", "m"], ["area", "Área", "m²"], ["areaVaos", "Área dos vãos", "m²"], ["volume", "Volume", "m³"], ["quantidade", "Quantidade", ""], ["contagem", "Contagem", ""]];
qa.forEach(function (Sa) { var Ta = $.qto ? $.qto[Sa[0]] : null; if (typeof Ta === "number" && isFinite(Ta)) pa.push({ grupo: "Quantitativo", nome: Sa[1], id: "QTO_" + Sa[0], lado: "instancia", un: Sa[2], valor: Ta, texto: String(Math.round(Ta * 10000) / 10000).replace(".", ",") }); });
pa.push({ grupo: "Dados de identidade", nome: "Nome", id: "NOME", lado: "instancia", un: "", valor: c($.nome), texto: c($.nome) });
if ($.volume && $.volume.material) pa.push({ grupo: "Materiais e acabamentos", nome: "Material", id: "MATERIAL", lado: "instancia", un: "", valor: c($.volume.material), texto: c($.volume.material) });
}
function ra(Sa) { for (var Ta = 0; Ta < pa.length; Ta++) if (pa[Ta].id === Sa) return pa[Ta]; return null; }
var sa = [1e9, 1e9, 1e9], ta = [-1e9, -1e9, -1e9];
var ua = _.map(function (Sa) {
var Ta = new Array(Sa.pos.length), Ua, Va;
for (Ua = 0; Ua < Sa.pos.length; Ua += 3) {
Va = m(Sa.matriz, Sa.pos[Ua], Sa.pos[Ua + 1], Sa.pos[Ua + 2]);
Ta[Ua] = e(Va[0]); Ta[Ua + 1] = e(Va[1]); Ta[Ua + 2] = e(Va[2]);
for (var Wa = 0; Wa < 3; Wa++) { if (Va[Wa] < sa[Wa]) sa[Wa] = Va[Wa]; if (Va[Wa] > ta[Wa]) ta[Wa] = Va[Wa]; }
}
return Ta;
});
U(sa); U(ta);
var va = (sa[0] + ta[0]) / 2, wa = (sa[2] + ta[2]) / 2;
var xa = x(D, sa[1]);
var ya = null;
if (B.estado) {
var za = (B.estado.caixas || []).concat(B.estado.familias || []);
for (var Aa = 0; Aa < za.length; Aa++) if (za[Aa] && String(za[Aa].id) === Z) { ya = za[Aa]; break; }
}
if (ya && ya.nivelId != null) { var Ba = D.filter(function (Sa) { return Sa.id === String(ya.nivelId); })[0]; if (Ba) xa = Ba; }
var Ca = [];
if (ca !== "ambiente") {
G.forEach(function (Sa) {
var Ta = d(Sa.calc.base, null), Ua = d(Sa.calc.topo, null);
if (Ta != null && Ua != null && (sa[1] > Ua - 0.05 || ta[1] < Ta - 0.05)) return;
if (v(va, wa, Sa.calc.contorno) || w(va, wa, Sa.calc.contorno) <= 0.35) Ca.push(Sa);
});
}
var Da = Ca.slice(0, 3).map(function (Sa) { return c(Sa.nome) + (Sa.numero ? " (" + Sa.numero + ")" : ""); }).join(" / ");
var Ea = ra("PHASE_CREATED"), Fa = ra("ALL_MODEL_INSTANCE_COMMENTS");
var Ga = [];
if ($.codOrc) Ga.push(c($.codOrc));
b(ya && ya.servicos).forEach(function (Sa) { if (Sa && Sa.codigo && Ga.indexOf(c(Sa.codigo)) < 0) Ga.push(c(Sa.codigo)); });
["RA_FAM_CODIGO", "RA_MEP_CODIGO"].forEach(function (Sa) { var Ta = ra(Sa); if (Ta && Ta.texto && Ta.texto !== "pendente" && Ga.indexOf(Ta.texto) < 0) Ga.push(Ta.texto); });
var Ha = {
Id: Z, GlobalId: (ra("IFC_GUID") && ra("IFC_GUID").texto) || c($.guid), Categoria: aa ? c(aa.nomeCategoria) : ea, ClasseIFC: da,
Disciplina: fa, Etiqueta: ga, Familia: ka, Tipo: ja, Marca: ia,
Comentarios: Fa ? Fa.texto : "", Fase: Ea ? Ea.texto : "",
CodigoOrcamento: Ga.join("; "), Nivel: xa ? xa.nome : "", Ambiente: Da,
Material: oa ? oa.nome : ""
};
var Ia = { OrcaPRO: Ha, "OrcaPRO_Parametros": {} };
pa.forEach(function (Sa) {
var Ta = Sa.grupo + " | " + Sa.nome;
if (Ia.OrcaPRO_Parametros[Ta] === undefined) Ia.OrcaPRO_Parametros[Ta] = Sa.texto || c(Sa.valor);
});
var Ja = {
id: Z, nome: ha + (ia ? " · " + ia : ""), definicao: ba ? la : "", tag: ga, disciplina: fa, categoria: ea,
ifc: da, material: oa ? oa.nome : "", cor: oa ? oa.cor : [200, 204, 210], opacidade: oa ? oa.opacidade : 1,
nivel: Ha.Nivel, ambiente: Ha.Ambiente, marca: ia, fase: Ha.Fase, comentarios: Ha.Comentarios, codigoOrcamento: Ha.CodigoOrcamento,
guid: Ha.GlobalId || Z, caminho: [fa, ea, ha].join(" › "), atributos: Ia, parametros: pa
};
if (ba) {
var Ka = _[0].matriz, La = n(Ka);
if (!La) { ba = false; C.push("Peça " + Z + ": matriz não inversível; foi como geometria solta."); }
else {
var Ma = _.map(function (Sa, Ta) {
var Ua = Ta === 0 ? [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] : p(o(La, Sa.matriz), 4);
var Va = L(Sa);
var Wa = new Array(Sa.pos.length);
for (var Xa = 0; Xa < Sa.pos.length; Xa++) Wa[Xa] = e(Sa.pos[Xa]);
var Ya = Sa.idx ? Array.prototype.slice.call(Sa.idx) : (function () { var Za = []; for (var _a = 0; _a < Sa.pos.length / 3; _a++) Za.push(_a); return Za; })();
return { matriz: Ua, material: Va.nome, posicoes: Wa, indices: Ya, _sig: q([r(Wa, 3), r(Ya, 0), Ua.join(","), Va.nome]) };
});
var Na = la + "#" + q(Ma.map(function (Sa) { return Sa._sig; }));
if (!M[Na]) {
var Oa = la, Pa = 2;
while (O[Oa]) { Oa = la + " #" + Pa; Pa++; }
O[Oa] = 1;
Ma.forEach(function (Sa) { delete Sa._sig; });
M[Na] = { nome: Oa, familia: ka, tipo: ja, ifc: da, tag: ga, partes: Ma, usos: 0 };
N.push(Na);
}
M[Na].usos++;
Ja.definicao = M[Na].nome;
Ja.instancia = { definicao: M[Na].nome, matriz: p(Ka, 5) };
R++;
Ma.forEach(function (Sa) { Q += Sa.indices.length / 3; });
}
}
if (!ba) {
var Qa = [], Ra = [];
_.forEach(function (Sa, Ta) {
var Ua = Qa.length / 3, Va = ua[Ta], Wa;
for (Wa = 0; Wa < Va.length; Wa++) Qa.push(Va[Wa]);
if (Sa.idx) for (Wa = 0; Wa < Sa.idx.length; Wa++) Ra.push(Ua + Sa.idx[Wa]);
else for (Wa = 0; Wa < Va.length / 3; Wa++) Ra.push(Ua + Wa);
});
Ja.posicoes = Qa; Ja.indices = Ra; Q += Ra.length / 3;
if (!Ra.length) { S++; return; }
}
P.push(Ja);
});
var V = {
pecas: P.length, triangulos: Q, instancias: R, definicoes: N.length, materiais: K.length,
ocultosNaoExportados: 0, semMalha: S,
porEtiqueta: {}, comParametros: P.filter(function (Z) { return Z.parametros.length; }).length
};
P.forEach(function (Z) { V.porEtiqueta[Z.tag] = (V.porEtiqueta[Z.tag] || 0) + 1; });
if (!P.length) return { ok: false, erro: "nada modelado para enviar", avisos: C };
var W = Object.keys(V.porEtiqueta).sort();
var X = [{ nome: "OrçaPRO - 3D", tipo: "3d" }];
D.forEach(function (Z) { X.push({ nome: "OrçaPRO - Planta " + Z.nome, tipo: "planta", nivel: Z.nome, elevacao: Z.elevacao, corte: e(Z.elevacao + 1.2) }); });
var Y = {
formato: "OrcaPRO-Malha", versao: 1, programa: "OrçaPRO", subformato: "orcapro-su", subversao: 1,
versaoPrograma: c(B.versaoApp), extensao: "", modelo: c(B.projeto) || "Projeto OrçaPRO", arquivo: "", unidade: "m", eixoY: "cima",
criadoEm: B.agora || new Date().toISOString(),
resumo: V,
niveis: D,
etiquetas: W.map(function (Z) { return { nome: Z, pecas: V.porEtiqueta[Z] }; }),
materiais: K.map(function (Z) { return J[Z]; }),
definicoes: N.map(function (Z) { return M[Z]; }),
cenas: X,
caixa: { min: T.min.map(e), max: T.max.map(e) },
vistas: [], pranchas: [],
objetos: P
};
return { ok: true, doc: Y, resumo: V, avisos: C };
}
var A = { montar: z, ifcNome: g, nomeMaterial: u, inversaAfim: n, mulMat: o, ROTULO_CAT: h, IFC_NOME: f };
a.BimEnviarSU = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
