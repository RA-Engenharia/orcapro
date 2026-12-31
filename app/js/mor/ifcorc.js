/*RA:7e8ebe7b50b864d241072fb46f326eb9:69e2cb13309eab18ed48f012fed9e85c*/
(function (a) {
"use strict";
function b(G, H) { if (a[G]) return a[G]; if (typeof require === "function") { try { return require(H); } catch (I) { return null; } } return null; }
var c = b("MorRegras", "./regras.js"), d = b("MorCatalogo", "./catalogo.js");
function e() {
if (!(a.MorDados && a.MorDados.implicitos) && typeof require === "function") { try { require("./catalogo-dados/implicitos.js"); } catch (G) { } }
return a.MorDados && a.MorDados.implicitos;
}
function f(G) { return Object.prototype.toString.call(G) === "[object Array]" ? G : []; }
function g(G, H) { return Object.prototype.hasOwnProperty.call(G, H); }
function h(G) { return Math.round((Number(G) || 0) * 100) / 100; }
function i(G) { return typeof G === "number" ? (Math.floor(G) === G ? String(G) : String(h(G)).replace(".", ",")) : String(G); }
function j(G) { var H = String(G == null ? "" : G); try { H = H.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (I) { } return H.toLowerCase(); }
var k = { baixo: "popular", popular: "popular", medio: "normal", "médio": "normal", normal: "normal", alto: "alto" };
function l() {
if (d && d.etapas) d.etapas();
var G = a.MorDados || {}, H = G.codigos || {}, I = {}, J;
[H.TUDO || {}, H.F13 || {}].forEach(function (K) { for (J in K) if (g(K, J) && !g(I, J)) I[J] = K[J]; });
return I;
}
function m(G) { return typeof G === "number" && isFinite(G) ? G : undefined; }
function n(G) { return typeof G === "number" && G > 0 ? G : undefined; }
function o(G) {
var H = 0;
Object.keys(G.psets || {}).forEach(function (I) { Object.keys(G.psets[I]).forEach(function (J) { var K = j(J), L = G.psets[I][J]; if (typeof L === "number" && L > 0 && !(H > 0) && /taxa.*(aco|armad)|reinforcementvolumeratio|taxa de armadura|aco.*m3/.test(K)) H = L; }); });
return H;
}
function p(G) {
var H = j([G.nome, G.tipoNome, G.conjuntoNome, (G.materiais || []).join(" ")].join(" "));
if (/fibrocimento|eternit|onduline|brasilit/.test(H)) return "fibro";
if (/metalic|zinco|sanduiche|termoacustic|aluzinc|trapezoidal|galvaliume/.test(H)) return "metalica";
if (/telha.*concreto|concreto.*telha|encaixe/.test(H)) return "concreto";
if (/ceramic|barro|colonial|romana|portuguesa|paulista|francesa/.test(H)) return "ceramica";
return "";
}
function q(G) {
var H = /(\d+(?:[.,]\d+)?)\s*(?:mm2|mm²|mm\^2|mm)/i.exec([G.nome, G.tipoNome].join(" ")), I = H ? parseFloat(H[1].replace(",", ".")) : 0;
Object.keys(G.psets || {}).forEach(function (J) { Object.keys(G.psets[J]).forEach(function (K) { if (!(I > 0) && /secao|section|bitola|cross.*area/.test(j(K)) && typeof G.psets[J][K] === "number") { I = G.psets[J][K]; if (I < 0.001) I = I * 1e6; } }); });
return I > 0 ? String(Math.round(I * 10) / 10) : "";
}
function r(G, H) {
var I = f(G.camadas), J = null, K, L;
for (K = 0; K < I.length; K++) { L = H.materialClasse(I[K].material); if ((L === "bloco-ceramico" || L === "alvenaria" || L === "bloco-concreto" || L === "celular" || L === "") && I[K].espessura > 0 && (!J || I[K].espessura > J.espessura)) J = I[K]; }
if (!J) for (K = 0; K < I.length; K++) if (I[K].espessura > 0 && (!J || I[K].espessura > J.espessura)) J = I[K];
if (J) return { esp: J.espessura, conhecido: true };
var M = (G.qto && G.qto.largura) || 0;
if (G.classe === "DXF-PAREDE" && M > 0) {
var N = e(), O = N && N.tabelas ? f(N.tabelas.NUCLEO_TOTAL) : [], P = Math.round(M * 100), Q;
for (Q = 0; Q < O.length; Q++) if (P >= O[Q].de && P <= O[Q].ate) return { esp: O[Q].nucleo / 100, conhecido: true, deduzido: true, total: P, nucleo: O[Q].nucleo };
return { esp: M, conhecido: false, total: P, semFaixa: true };
}
return { esp: M, conhecido: false };
}
function s(G, H, I) {
var J = 0; f(G.camadas).forEach(function (K) { if (I.indexOf(H.materialClasse(K.material + " " + (K.nome || ""))) >= 0) J++; });
return J;
}
function t(G, H) {
var I = G.qto || {}, J = { papel: G.papel, padrao: H.padrao, empolamento: H.empolamento, mat: H.Ler._matEl(G) }, K = G.papel, L;
var M = n(I.comprimento), N = n(I.largura), O = n(I.altura), P = n(I.area) || n(I.areaBruta), Q = n(I.volume) || n(I.volumeBruto), R = n(I.perimetro);
J.mat = J.mat || "";
J.ext = 0; J.peso = I.peso > 0 ? I.peso : 0;
var S = o(G); J.taxaAco = S; J.temTaxa = S > 0 ? 1 : 0;
J.matAssumido = G.sub === "material-assumido" ? 1 : 0;
if (H.params.folga !== undefined) J.folga = H.params.folga;
if (H.params.dmt !== undefined) J.dmt = H.params.dmt;
if (H.params.espSuporte !== undefined) J.espSuporte = H.params.espSuporte;
if (M !== undefined) J.L = M;
if (Q !== undefined) J.V = Q;
if (R !== undefined) J.P = R;
if (K === "parede-alvenaria" || K === "parede-drywall" || K === "parede-concreto") {
var T = n(I.altura), U = T;
if (T !== undefined) J.H = T;
if (N !== undefined) J.B = N;
var V = f(G.vaos), W = 0, X = 0, Y = 0, Z = 0, _;
for (L = 0; L < V.length; L++) { _ = V[L]; W += _.area || 0; if ((_.area || 0) > 2) X += _.area; if (_.largura > 0) { Y += _.largura + 0.6; if (_.classe === "IFCWINDOW") Z += _.largura + 0.6; } }
var $ = n(I.areaLateralBruta) || (M !== undefined && U !== undefined ? M * U : 0), aa = n(I.areaLateral), ba = $, ca = "";
if (!ba && aa) { ba = aa + W; ca = "área bruta = área líquida do IFC + vãos"; }
var da = ba ? ba - X : (aa || 0);
J.Abruta = ba || 0; J.Avaos = W; J.AvaosDesc = X; J.nVaos = V.length; J.Lverga = Y; J.Lcontra = Z;
if (da > 0) J.Aliq = da;
var ea = f(G.ambientesCat), fa = 0, ga = 0;
for (L = 0; L < ea.length; L++) { if (ea[L] === "molhado") fa++; else if (ea[L] === "externo") ga++; }
var ha = (G.externo === true || ga > 0) ? 1 : 0, ia = 2 - ha, ja = Math.min(ia, fa >= 2 ? 2 : (fa === 1 ? 1 : 0)), ka = ia - ja;
var la = J.Aliq || 0;
J.Af_ext = ha * la; J.Af_mol = ja * la; J.Af_seca = ka * la; J.Lf_mol = ja * (M || 0);
J.externa = ha;
J.camChapisco = s(G, H.Ler, ["chapisco"]); J.camEmboco = s(G, H.Ler, ["argamassa"]); J.camCeramica = s(G, H.Ler, ["ceramica", "porcelanato"]); J.camPintura = s(G, H.Ler, ["pintura"]);
var ma = r(G, H.Ler), na = Math.round(ma.esp * 100); J.ecm = na;
var oa = J.mat; J.alvCasa = !ma.conhecido ? 0 : ((na >= 8 && na <= 10 && oa !== "celular") || (na >= 13 && na <= 15 && oa !== "celular") || (na >= 18 && na <= 20 && oa !== "celular") || (oa === "celular" && na >= 14 && na <= 16)) ? 1 : 0;
J._notas = [];
if (ca) J._notas.push(ca);
J.nucDeduzido = ma.deduzido ? 1 : 0;
if (ma.deduzido) J._notas.push("espessura total " + ma.total + " cm medida no projeto → núcleo de " + ma.nucleo + " cm adotado (bloco " + ma.nucleo + " + revestimento de " + i(h((ma.total - ma.nucleo) / 2)) + " cm em cada face); DEDUZIDO, confira o bloco");
else if (ma.semFaixa) J._notas.push("espessura total " + ma.total + " cm medida no projeto não fecha com nenhum bloco do catálogo + revestimento de 1,5 a 3 cm por face (9→12–15, 14→17–20, 19→22–25 cm): pode ser drywall, bloco sem reboco, parede dupla ou estrutura; confira");
else if (!ma.conhecido) J._notas.push("espessura total do modelo, núcleo desconhecido; confira o bloco");
} else if (K === "porta" || K === "janela") {
var pa = n(I.largura), qa = n(I.altura);
if (pa !== undefined) J.W = pa; if (qa !== undefined) { J.Hj = qa; } if (pa !== undefined && qa !== undefined) J.Aj = pa * qa;
J.ext = (G.externo === true || f(G.ambientesCat).indexOf("externo") >= 0) ? 1 : 0;
} else if (K === "sapata" || K === "sapata-corrida" || K === "bloco" || K === "baldrame") {
if (N !== undefined) J.B = N; if (O !== undefined) J.Hs = O;
var ra = K === "baldrame" ? (M !== undefined && N !== undefined ? M * N : undefined) : (P !== undefined ? P : (M !== undefined && N !== undefined ? M * N : undefined));
if (ra !== undefined) J.A = ra;
if (J.P === undefined && M !== undefined && N !== undefined) J.P = 2 * (M + N);
J._notas = [];
if (H.params.profEsc !== undefined) {
J.profEsc = H.params.profEsc;
if (O !== undefined && J.profEsc < O + 0.05) J._notas.push("profundidade de escavação informada (" + i(h(J.profEsc)) + " m) menor que a altura da peça + lastro de 5 cm (" + i(h(O + 0.05)) + " m): reaterro e escavação não são confiáveis, confira");
} else if (O !== undefined) J.profEsc = O + 0.05;
} else if (K === "pilar-concreto" || K === "viga-concreto") {
if (N !== undefined) J.B = N; if (O !== undefined) J.Hs = O;
} else if (K === "laje" || K === "laje-cobertura" || K === "radier" || K === "piso-acabamento" || K === "piso-laje" || K === "forro" || K === "revestimento-parede" || K === "cobertura-telhado") {
if (P !== undefined) J.A = P; if (N !== undefined) J.B = N;
if (K === "piso-acabamento" || K === "piso-laje") J.matAcab = H.Ler.materialClasse((G.materiais || []).join(" ")) || H.Ler.materialClasse(G.nome + " " + G.tipoNome) || "";
if (K === "cobertura-telhado") J.telha = p(G);
} else if (K === "estaca") {
var sa = G._geo && G._geo.forma === "circ" ? Math.round(G._geo.x * 100) : Math.round((H.Ler._diametroMm(G) || 0) / 10);
J.dcm = sa;
} else if (K === "tubo") {
J.sis = G.sub || ""; J.mat = G.matTubo || J.mat || "pvc"; J.dn = G.dn || 0;
} else if (K === "conexao") {
J.sis = G.sub || ""; J.dn = G.dn || 0; J.tp = G.tipoConexao || ""; J.ang = G.angulo || 90; J.n = 1; J.mat = J.mat || "pvc";
} else if (K === "louca") { J.sub = G.sub || ""; }
else if (K === "tomada") { J.sub = G.sub || "10A"; }
else if (K === "eletroduto" || K === "eletroduto-conexao") { J.dn = G.dn || 0; }
else if (K === "cabo") { J.secmm = q(G); }
else if (K === "incendio-terminal") { J.sub = G.sub || "outro"; }
else if (K === "estrutura-telhado") { J.mat = G.matTubo || J.mat || ""; }
J.nPecasPesadas = 0;
return J;
}
function u(G, H) {
var I = { padrao: H.padrao, empolamento: H.empolamento }, J, K, L = 0;
I.molhado = G.categoria === "molhado" ? 1 : 0; I.externo = G.categoria === "externo" ? 1 : 0;
if (G.areaPiso > 0) I.Apiso = G.areaPiso;
if (G.perimetroPiso > 0) I.Pp = G.perimetroPiso;
if (G.altura > 0) I.Hp = G.altura;
for (J = 0; J < H.elementos.length; J++) {
K = H.elementos[J]; if (K.papel !== "porta" || f(K.ambientes).indexOf(G.id) < 0) continue;
L += K.qto.largura || 0;
}
I.Lportas = L;
var M = H.obra.nForroSemAmb || 0, N = H.obra.nPisoSemAmb || 0;
for (J = 0; J < H.elementos.length; J++) {
K = H.elementos[J]; if (f(K.ambientes).indexOf(G.id) < 0) continue;
if (K.papel === "forro") M++; else if (K.papel === "piso-acabamento" || K.papel === "piso-laje") N++;
}
I.nForro = M; I.nPisoModelado = N;
return I;
}
function v(G) {
var H = G.elementos, I = {}, J, K, L = {};
H.forEach(function (U) { if (U.papel) { var V = "n_" + U.papel.replace(/-/g, "_"); L[V] = (L[V] || 0) + 1; } });
L.n_ambiente = G.espacos.length; L.n_ambiente_molhado = G.espacos.filter(function (U) { return U.categoria === "molhado"; }).length;
L.n_louca = L.n_louca || 0;
var M; for (M in L) I[M] = L[M];
var N = e(); (N ? N.pares : []).forEach(function (U) { (String(U.quando).match(/n_[a-z_]+/g) || []).forEach(function (V) { if (!(V in I)) I[V] = 0; }); });
var O = function (U) { return H.filter(function (V) { return V.papel === U; }).length; };
var P = function (U, V) { var W = 0; H.forEach(function (X) { if (X.papel === U) W += V(X) || 0; }); return W; };
I.nElementos = H.filter(function (U) { return !!U.papel; }).length;
I.nForro = O("forro"); I.nPisoModelado = O("piso-acabamento") + O("piso-laje");
I.nForroSemAmb = H.filter(function (U) { return U.papel === "forro" && !f(U.ambientes).length; }).length;
I.nPisoSemAmb = H.filter(function (U) { return (U.papel === "piso-acabamento" || U.papel === "piso-laje") && !f(U.ambientes).length; }).length;
I.Lsoleira = 0;
H.forEach(function (U) {
if (U.papel !== "porta" || !f(U.ambientes).length) return;
if (U.externo === true || f(U.ambientesCat).indexOf("externo") >= 0 || f(U.ambientesCat).indexOf("molhado") >= 0) I.Lsoleira += (U.qto && U.qto.largura) || 0;
});
var Q = {}, R = [], S = 0;
H.forEach(function (U) { if (U.pavimento) { Q[U.pavimento] = true; if (G.pavCota && typeof G.pavCota[U.pavimento] === "number") R.push(G.pavCota[U.pavimento]); } if (U.papel === "parede-alvenaria" || U.papel === "parede-concreto" || U.papel === "parede-drywall") S = Math.max(S, (U.qto && U.qto.altura) || 0); });
I.nPavimentos = Object.keys(Q).length;
I.alturaEdif = S + (R.length > 1 ? Math.max.apply(null, R) - Math.min.apply(null, R) : 0);
I.edifAlta = (I.nPavimentos > 1 || I.alturaEdif > 4) ? 1 : 0;
I.nEstTelhado = O("estrutura-telhado"); I.nRalo = O("ralo"); I.nCabo = O("cabo");
I.nEletroduto = P("eletroduto", function (U) { return U.qto.comprimento; });
I.nTubos = O("tubo");
I.nCalhaModelada = H.filter(function (U) { return U.predef === "GUTTER"; }).length;
I.nBacia = H.filter(function (U) { return U.papel === "louca" && U.sub === "bacia"; }).length;
I.nLav = H.filter(function (U) { return U.papel === "louca" && U.sub === "lavatorio"; }).length;
I.Aj_total = P("janela", function (U) { var V = U.qto.largura, W = U.qto.altura; return V > 0 && W > 0 ? V * W : 0; });
I.Autil = G.espacos.reduce(function (U, V) { return U + (V.categoria !== "externo" && V.areaPiso > 0 ? V.areaPiso : 0); }, 0);
var T = H.filter(function (U) { return U.qto && U.qto.peso > 0; });
I.nPecasPesadas = T.length; I.pesoMax = T.reduce(function (U, V) { return Math.max(U, V.qto.peso); }, 0);
I.padrao = G.padrao; I.empolamento = G.empolamento;
["folga", "dmt", "espSuporte"].forEach(function (U) { if (G.params[U] !== undefined) I[U] = G.params[U]; });
return I;
}
function w(G, H) {
return String(G).replace(/\{([A-Za-z_][A-Za-z0-9_.]*)\}/g, function (I, J) {
if (!g(H, J) || H[J] === undefined || H[J] === null) return "não informado";
var K = H[J]; if ((J === "dn" || J === "dcm" || J === "ecm") && K === 0) return "não informado";
if (K === "") return "não informado";
return i(K);
});
}
function x(G, H) { try { return c.tentar(G, H); } catch (I) { return { ok: false, erro: String(I.message || I) }; } }
function y(G) { return (String(G || "").match(/[A-Za-z_][A-Za-z0-9_]*/g) || []); }
var z = { L: ["comprimento"], H: ["altura"], B: ["largura"], Hs: ["altura"], A: ["area", "areaBruta"], V: ["volume", "volumeBruto"], P: ["perimetro"], W: ["largura"], Hj: ["altura"], Aj: ["largura", "altura"], Aliq: ["areaLateral", "areaLateralBruta", "comprimento", "altura"], Af_seca: ["areaLateral", "areaLateralBruta", "comprimento", "altura"], Af_ext: ["areaLateral", "areaLateralBruta", "comprimento", "altura"], Af_mol: ["areaLateral", "areaLateralBruta", "comprimento", "altura"], Lf_mol: ["comprimento"], Lverga: ["largura"], Lcontra: ["largura"] };
function A(G, H) {
var I = y(G), J = false, K = false;
I.forEach(function (L) { f(z[L]).forEach(function (M) { if (H.qtoFonte && H.qtoFonte[M] === "estimado") J = true; if (H.qtoFonte && H.qtoFonte[M] === "ifc") K = true; }); });
return J ? "estimado" : (K ? "ifc" : "");
}
function B(G, H) {
var I;
if (G.cod) return { chave: G.cod, via: "fixo" };
if (G.codPor) {
if (G.porMaterial && G.matVar && g(H, G.matVar) && g(G.porMaterial, H[G.matVar])) return { chave: G.porMaterial[H[G.matVar]], via: "ifc" };
I = G.codPor[H.padrao]; return I ? { chave: I, via: "padrao" } : null;
}
if (G.cods) { I = G.cods[H[G.chaveCod]]; return I ? { chave: I, via: "tabela" } : null; }
if (G.tabela) {
var J = String(G.chaveTab).split("|"), K = J.map(function (L) { var M = H[L]; return M === undefined || M === null ? "" : String(M); }).join("|");
I = G.tabela[K]; if (I === undefined && G.chaveTab === "dn") I = G.tabela[String(H.dn)];
return I ? { chave: I, via: "tabela" } : null;
}
return null;
}
function C(G, H) {
H = H || {};
var I = e(), J = b("MorIfcLer", "./ifcler.js");
if (!I || !c || !d || !J) return { ok: false, erro: "Os dados do motor (implicitos.js, regras, catálogo ou leitor) não carregaram.", linhas: [] };
if (!G || !G.ok) return { ok: false, erro: (G && G.erro) || "Modelo IFC não lido.", linhas: [] };
var K = l();
var L = { Ler: J, padrao: k[j(H.padrao || "normal")] || "normal", empolamento: I.empolamento, params: {}, elementos: f(G.elementos).filter(function (ka) { return !!ka.papel; }), espacos: f(G.espacos), obra: {}, pavCota: {} };
f(G.modelo && G.modelo.pavimentos).forEach(function (ka) { if (ka && ka.nome && typeof ka.cota === "number") L.pavCota[ka.nome] = ka.cota; });
var M = H.params || {}, N;
for (N in M) if (g(M, N) && typeof M[N] === "number" && isFinite(M[N])) L.params[N] = M[N];
if (L.params.empolamento !== undefined) L.empolamento = L.params.empolamento;
L.obra = v(L);
L.obra.nForro = L.obra.nForro || 0;
var O = {};
L.elementos.forEach(function (ka) { O[ka.id] = t(ka, L); });
var P = {}; L.elementos.forEach(function (ka) { (P[ka.papel] = P[ka.papel] || []).push(ka); });
L.obra.Amol = L.elementos.reduce(function (ka, la) { return ka + (la.papel === "parede-alvenaria" ? (O[la.id].Af_mol || 0) : 0); }, 0);
var Q = {}, R = [], S = [], T = {}, U = {}, V = [], W = {}, X = {};
function Y(ka, la) { if (!Q[ka]) { Q[ka] = { chave: ka, regra: la, contrib: [], erros: [], ctx0: null }; R.push(ka); } return Q[ka]; }
function Z(ka, la, ma) { S.push({ regra: ka.id, tipo: ma ? "modelado" : "incluso", rotulo: ka.rotulo || "", motivo: ma || ka.motivo, comps: f(ka.comps), origem: ka.origem || null, elementos: la.map(function (na) { return na.id; }), etapa: ka.etapa }); T[ka.id] = true; }
I.regras.forEach(function (ka) {
var la, ma;
if (ka.papeis) { la = []; ka.papeis.forEach(function (pa) { f(P[pa]).forEach(function (qa) { la.push(qa); }); }); ma = "elemento"; la.sort(function (pa, qa) { return pa.id < qa.id ? -1 : (pa.id > qa.id ? 1 : 0); }); }
else if (ka.escopo === "ambiente") { la = L.espacos.slice(); ma = "ambiente"; }
else { la = [{ id: "obra", nome: "a obra", classe: "obra" }]; ma = "obra"; }
var na = [], oa = {};
la.forEach(function (pa) {
var qa;
if (ma === "elemento") { qa = {}; var ra = O[pa.id], sa; for (sa in ra) qa[sa] = ra[sa]; for (sa in L.obra) if (!g(qa, sa)) qa[sa] = L.obra[sa]; qa.semCodConexao = W[pa.id] ? 1 : 0; }
else if (ma === "ambiente") { qa = u(pa, L); var ta; for (ta in L.obra) if (!g(qa, ta)) qa[ta] = L.obra[ta]; }
else { qa = {}; var ua; for (ua in L.obra) qa[ua] = L.obra[ua]; }
f(ka.vars).forEach(function (La) { var Ma = x(La[1], qa); if (Ma.ok) qa[La[0]] = Ma.valor; });
var va = f(ka.suprime), wa = null;
for (var xa = 0; xa < va.length; xa++) { var ya = x(va[xa].quando, qa); if (ya.ok && ya.valor) { wa = va[xa]; break; } }
if (wa) { (oa[wa.motivo] = oa[wa.motivo] || []).push(pa); return; }
if (ka.quando) {
var za = x(ka.quando, qa);
if (!za.ok) { if (ka.tipo !== "incluso") { var Aa = ka.id + "|" + za.erro; if (!U[Aa]) U[Aa] = { regra: ka.id, erro: za.erro, elementos: [] }; U[Aa].elementos.push(pa.id); } return; }
if (!za.valor) return;
}
if (ka.tipo === "incluso") { na.push(pa); return; }
var Ba = f(ka.agrupar).map(function (La) { return La + "=" + (qa[La] === undefined ? "" : qa[La]); }).join(",");
var Ca = Y(ka.id + (Ba ? "#" + Ba : ""), ka); Ca.ctx0 = Ca.ctx0 || qa;
var Da = B(ka, qa);
if (ka.id === "med.conexao" && !Da) W[pa.id] = true;
var Ea = null, Fa = "";
if (ka.qtd === null) Fa = ka.formula;
else { var Ga = x(ka.qtd, qa); if (Ga.ok) Ea = Ga.valor; else Fa = Ga.erro; }
var Ha = []; f(ka.notas).forEach(function (La) { var Ma = x(La.quando, qa); if (Ma.ok && Ma.valor && Ha.indexOf(La.texto) < 0) Ha.push(La.texto); });
f(qa._notas).forEach(function (La) { if (Ha.indexOf(La) < 0) Ha.push(La); });
var Ia = false; if (ka.sugestaoSe) { var Ja = x(ka.sugestaoSe, qa); Ia = Ja.ok && !!Ja.valor; }
var Ka = { el: pa, q: Ea, erro: Fa, fonte: ma === "elemento" && ka.qtd !== null ? A(ka.qtd, pa) : "", notas: Ha, sugerido: Ia, esc: Da };
if (ka.menos) Ka.menosVar = null;
Ca.contrib.push(Ka);
if (Ca.erros.length === 0 || true) { if (Fa) Ca.erros.push({ el: pa, erro: Fa }); }
if (!Ca.ctxCod) { Ca.ctxCod = qa; Ca.esc = Da; }
if (Ea !== null) Ca.ultimoQ = Ea;
});
if (ka.tipo === "incluso" && na.length) {
if (f(ka.comps).length) X[ka.id] = na;
else Z(ka, na);
}
Object.keys(oa).forEach(function (pa) { Z(ka, oa[pa], pa); S[S.length - 1].tipo = "modelado"; });
});
var _ = [], $ = [];
R.forEach(function (ka) {
var la = Q[ka], ma = la.regra, na = la.ctxCod || la.ctx0 || {}, oa = la.esc || null;
var pa = 0, qa = 0, ra = 0, sa = {}, ta = [], ua = false, va = [];
la.contrib.forEach(function (Na) {
va.push(Na.el);
if (Na.q !== null && Na.q !== undefined) { pa += Math.max(0, Na.q); qa++; if (Na.fonte) sa[Na.fonte] = 1; } else ra++;
Na.notas.forEach(function (Oa) { if (ta.indexOf(Oa) < 0) ta.push(Oa); });
if (Na.sugerido) ua = true;
});
var wa = "";
if (ma.menos && qa > 0) { var xa = 0; f(P[ma.menos.papel]).forEach(function (Na) { xa += (Na.qto && Na.qto.comprimento) || 0; }); if (!(xa > 0) && f(P[ma.menos.papel]).length) wa = "há " + f(P[ma.menos.papel]).length + " peça(s) modelada(s) (" + ma.menos.papel + ") SEM comprimento no IFC: nada foi descontado — confira";
if (xa > 0) { pa = Math.max(0, pa - xa); wa = ma.menos.motivo + " (−" + i(h(xa)) + ")"; S.push({ regra: ma.id, tipo: "modelado", rotulo: "verga", motivo: ma.menos.motivo, comps: [], elementos: f(P[ma.menos.papel]).map(function (Na) { return Na.id; }), etapa: ma.etapa }); } }
var ya = h(pa);
var za = qa === 0;
if (!za && !(ya > 0)) { V.push({ regra: ma.id, motivo: "a quantidade calculada é zero" + (ma.id === "fun.reaterro" ? " (a profundidade escavada não foi informada: a cava só tem o tamanho da peça)" : ""), elementos: va.length }); return; }
var Aa = oa ? K[oa.chave] : null;
var Ba = Aa ? Aa[1] : w(ma.desc || ma.intencao || ma.id, na);
var Ca = Aa ? Aa[2] : (ma.un || "un");
var Da = "ok", Ea = [];
if (za) { Da = "pendente"; Ea.push(la.erros.length ? la.erros[0].erro : "falta a medida"); }
else if (ra > 0) { Da = "pendente"; Ea.push(ra + " de " + (qa + ra) + " elemento(s) sem a medida necessária (" + la.erros[0].erro + "): a quantidade é PARCIAL"); }
if (!Aa) { Da = "pendente"; Ea.push(oa ? "a chave «" + oa.chave + "» não existe nas tabelas de código" : "sem composição no catálogo para esta combinação (o código fica pendente)"); }
if (H.obter && Aa && !H.obter(String(Aa[0]), "SINAPI")) { Da = "pendente"; Ea.push("o código " + Aa[0] + " não está na base instalada"); }
var Fa = sa.estimado ? (sa.ifc ? "misto" : "estimado") : (sa.ifc ? "ifc" : "");
var Ga;
if (Da === "pendente") Ga = "pendente";
else if (ma.tipo === "medido") Ga = ua ? "sugerido" : (Fa === "estimado" || Fa === "misto" ? "estimado" : "medido");
else if (ma.tipo === "sugerido" || ma.sug) Ga = "sugerido";
else Ga = "implicito";
if (ma.tipo === "medido" && Ga === "medido" && oa && oa.via === "padrao") Ga = "sugerido";
var Ha = {}; y(ma.qtd).concat(y(ma.quando)).forEach(function (Na) { if (g(na, Na) && typeof na[Na] === "number") Ha[Na] = h(na[Na]); });
var Ia = va.slice(0, 6).map(function (Na) { return (Na.nome || Na.classe || String(Na.id)); });
var Ja = ma.porque ? w(ma.porque, na) : "";
var Ka = [];
if (oa && oa.via === "padrao") Ka.push("material pelo padrão do orçamento («" + L.padrao + "»): o IFC não diz o material");
if (oa && oa.via === "ifc") Ka.push("material do IFC («" + (na[ma.matVar] || "") + "») vence o padrão");
if (Fa === "estimado" || Fa === "misto") Ka.push("quantidade ESTIMADA pela geometria do arquivo (o IFC não trouxe o Qto): conferir");
ta.forEach(function (Na) { Ka.push(Na); });
if (wa) Ka.push(wa);
var La = d.etapa(ma.etapa) || {}, Ma = {
id: ka, etapa: La.etapa || ma.etapa, etapaId: ma.etapa, ordemEtapa: La.ordem || 99,
codigo: Aa ? String(Aa[0]) : "", fonte: Aa ? "SINAPI" : "", descricao: Ba, unidade: Ca,
quantidade: za ? 0 : ya, formula: ma.formula, parametrico: true, estado: Da, erro: Ea.join(" · "),
origem: Ga, qtdFonte: Fa, ifc: true,
elementos: va.map(function (Na) { return { id: Na.id, chave: Na.chave || "", nome: Na.nome || "", classe: Na.classe || "" }; }),
mor: {
regra: ka, formula: ma.qtd === null ? "" : ma.qtd, premissas: Ka, origem: "ifc", qtdOrigem: Ga === "pendente" ? (ma.tipo === "medido" ? "medido" : (ma.tipo === "sugerido" || ma.sug ? "sugerido" : "implicito")) : Ga,
porque: Ja, confianca: Da === "ok" ? (Ga === "medido" ? "alta" : "media") : "pendente", codigos: Aa ? [String(Aa[0])] : [], intencao: ma.intencao || "",
vars: Ha, elementoOrigem: va.length + " elemento(s): " + Ia.join("; ") + (va.length > 6 ? "…" : ""), conferido: false,
ifc: { tipoRegra: ma.tipo, origemRegra: ma.origem || null, fonteQuantidade: Fa, via: oa ? oa.via : "", nElementos: va.length, motivo: Ea.join(" · ") }
}
};
if (!Aa) { Ma.mor.pendencia = { casador: "", sugestoes: [], compositor: "", faltou: Ea.slice() }; }
_.push(Ma); T[ma.id] = true;
});
var aa = {}; _.forEach(function (ka) { if (ka.codigo) aa[ka.codigo] = true; });
I.regras.forEach(function (ka) {
if (!X[ka.id]) return;
var la = f(ka.comps).filter(function (oa) { return aa[oa.comp]; });
if (la.length) { var ma = {}, na; for (na in ka) ma[na] = ka[na]; ma.comps = la; Z(ma, X[ka.id]); }
});
var ba = {}; R.forEach(function (ka, la) { ba[ka] = la; });
_.sort(function (ka, la) { return ka.ordemEtapa !== la.ordemEtapa ? ka.ordemEtapa - la.ordemEtapa : ba[ka.id] - ba[la.id]; });
var ca = {}; for (N in L.obra) ca[N] = L.obra[N];
var da = [];
I.pares.forEach(function (ka) {
var la = x(ka.quando, ca);
if (!la.ok) { la = { ok: true, valor: false }; }
if (!la.valor) return;
var ma = f(ka.exige).some(function (na) { return T[na]; });
da.push({ id: ka.id, disciplina: ka.disciplina, ok: ma, aviso: ma ? "" : ka.aviso, exige: ka.exige.slice() });
});
var ea = ["Padrão do orçamento: «" + L.padrao + "» (baixo = popular, médio = normal, alto = alto do catálogo). Só preenche o que o IFC não diz; material informado no IFC vence."];
var fa = L.elementos.filter(function (ka) { return ka.papel === "parede-alvenaria" && !f(ka.ambientes).length && ka.externo === null; }).length;
if (fa) ea.push(fa + " parede(s) sem ambiente (IfcSpace) e sem Pset IsExternal: as duas faces foram tratadas como INTERNAS SECAS (revestimento e pintura saem como sugestão — confira fachada e áreas molhadas).");
if (!L.espacos.length) ea.push("O IFC não tem ambientes (IfcSpace): piso, rodapé, contrapiso e teto não têm perímetro/área por ambiente — saem pendentes ou não saem; informe os ambientes no modelo.");
var ga = L.elementos.filter(function (ka) { return Object.keys(ka.qtoFonte || {}).some(function (la) { return ka.qtoFonte[la] === "estimado"; }); }).length;
if (ga) ea.push(ga + " elemento(s) sem Qto no IFC tiveram a quantidade ESTIMADA pela geometria simples do arquivo (extrusão): aparecem como «estimado», nunca como medido.");
if (L.elementos.some(function (ka) { return ka.papel === "viga-concreto"; })) ea.push("Viga: largura = menor lado e altura = maior lado da seção (o IFC não diz a orientação).");
ea.push("Desconto de vãos: só vãos maiores que 2 m² são descontados da alvenaria e do revestimento (critério SINAPI da especificação); conferir com o critério de medição do contrato.");
ea.push("Rasgo/chumbamento: supõe todo eletroduto e todo tubo de água ≤ DN 40 embutidos em alvenaria (reduza o que vai em laje, piso ou forro).");
ea.push("Escavação: sem a cota do terreno no IFC, a profundidade = altura da peça + 5 cm de lastro; informe «profEsc» (m) para reaterro e bota-fora reais. Sobrescavação, distância de bota-fora (dmt) e espaçamento de suportes não têm padrão: ficam pendentes até a pessoa informar.");
var ha = { medido: 0, estimado: 0, implicito: 0, sugerido: 0, pendente: 0 };
_.forEach(function (ka) { ha[ka.origem] = (ha[ka.origem] || 0) + 1; });
var ia = [], ja = {};
_.forEach(function (ka) { if (!(ka.etapaId in ja)) { ja[ka.etapaId] = ia.length; ia.push({ id: ka.etapaId, nome: ka.etapa, ordem: ka.ordemEtapa, linhas: [] }); } ia[ja[ka.etapaId]].linhas.push(ka); });
return {
ok: true, erro: "", padrao: L.padrao, linhas: _, etapas: ia, incluidos: S, zerados: V, semMedida: Object.keys(U).map(function (ka) { return U[ka]; }), checklist: da,
faltas: da.filter(function (ka) { return !ka.ok; }), premissas: ea, params: L.params, contagem: ha,
cobertura: G.cobertura, avisos: f(G.avisos).slice()
};
}
function D(G, H) {
var I = [], J = {};
f(G).forEach(function (K) { if (K.codigo) (J[K.codigo] = J[K.codigo] || []).push(K); });
f(G).forEach(function (K) {
if (!K.codigo) return;
var L = H && H[K.codigo]; if (!L) return;
f(L.insumos).forEach(function (M) {
var N = String(M.codigo);
if (N === K.codigo) return;
f(J[N]).forEach(function (O) {
if (O === K) return;
var P = f(K.elementos).map(function (R) { return R.id; }), Q = f(O.elementos).map(function (R) { return R.id; });
if (P.length && Q.length && !P.some(function (R) { return Q.indexOf(R) >= 0; })) return;
I.push({ linha: O.id, codigo: N, incluidaEm: K.id, composicao: K.codigo });
});
});
});
return I;
}
function E(G) {
var H = { medido: 0, estimado: 0, implicito: 0, sugerido: 0, pendente: 0 };
f(G.linhas).forEach(function (I) { H[I.origem] = (H[I.origem] || 0) + 1; });
return H;
}
var F = { orcar: C, duplaContagem: D, resumoEtapa: E, PADRAO: k, _tabelaCodigos: l, _ctxElemento: t };
if (typeof module !== "undefined" && module.exports) module.exports = F;
a.MorIfcOrc = F;
})(typeof window !== "undefined" ? window : globalThis);
