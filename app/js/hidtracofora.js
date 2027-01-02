/*RA:d5dc3dd7fd3b9589eb847827adc69651:8eff2c9ca5222a422527634009adbe1d*/
(function (a) {
"use strict";
var b = typeof a.importScripts === "function" && typeof a.document === "undefined";
var c = [
"bimvolume.js", "bimedit.js", "corantesfam.js", "escadaformas.js", "bimcurva.js", "bimestrut.js", "bimparam.js", "bimambiente.js", "bimforro.js", "bimcontorno.js", "bimarq.js", "bimtelhado.js", "bimfundacao.js",
"biminstrede.js", "infops.js", "bimprecisao.js", "bimpintar.js", "bimgraute.js", "bimarmadura.js", "metalpeca.js", "metalacab.js", "metalcriar.js",
"metalelemento.js", "acoligobra.js", "bimgrupomovel.js", "bimagua.js", "familia.js", "biminstbiblioteca.js", "bimima.js", "infviaops.js", "bimterreno.js", "infcerca.js", "infcont.js",
"infponte.js", "infbueiro.js", "infilum.js", "infsinal.js", "bimcobertura.js", "bimforrodrywall.js", "bimrodape.js", "bimtabela.js", "bimanot.js", "bimcotas.js", "bimfases.js",
"bimgrupos.js", "bimopcoes.js", "piscinaderiv.js", "biminstsinapi.js", "biminstpadraodados.js", "biminst.js", "biminstpiscina.js", "biminstgeodados.js", "biminstportas.js",
"biminsttransp.js", "biminstprodutodados.js", "biminstgeoreal.js", "hidacabamento.js", "hidpecamotor.js", "biminstgeo.js", "biminstgeoreal-agua.js", "biminstgeoreal-quente.js",
"biminstgeoreal-linhas.js", "biminstembutido.js", "biminstcolocar.js", "biminstprevia.js", "biminstnivel.js", "biminstpadrao.js", "hidnormasdados.js", "hidnormas.js", "hidpecasdados.js", "hidgaleria.js",
"hidpecas.js", "hidhidraulica.js", "hidperda.js", "hidprograma.js", "hidgrafo.js", "hidaf.js", "hides.js", "hidrota.js", "hidencaixe.js", "hidcriterios.js", "hidbocas.js",
"hidcaixaficha.js", "hidfambocas.js", "hidligar.js", "hidmao.js", "hidsugestao.js", "hidperfil.js", "hidlinharef.js", "hidkitdados.js", "hidkit.js", "hidcaimento.js",
"hidambiente.js", "hidtracoinv.js", "hidventprimario.js", "hidjaligado.js", "hidopcoes.js", "hidmanter.js", "hidsemsubir.js", "hidreligar.js", "hidimplantacao.js",
"hidnivel.js", "hidcidados.js", "hidcigeo.js", "hidventgeo.js", "hidprecomercadodados.js", "hidprecomercado.js", "hidrede.js", "hidpredio.js", "hidbombas.js",
"hidpressaodados.js", "hidpressao.js", "hidhidrometro.js", "hidaq.js", "hidap.js", "hidpluvial.js", "hidcaixas.js", "hidcaixa90.js", "hidligacaixa.js", "hidautocorrige.js",
"hidinc.js", "hiddimensionar.js", "hiddncoerente.js", "hidcatalogo.js", "hidloucaforma.js", "hidlouca.js", "hidcatalogosn.js", "hidcatalogotg.js", "hidcatalogoam.js",
"hidfichadesenho.js", "hidmistfam.js", "hidcomplementos.js", "hidfamilias.js", "hidtrat.js", "hidete.js", "hideta.js", "hidtanques.js", "hidind.js", "hidchuva.js", "hidtextodoc.js",
"hidmemorial.js", "hidplanilhas.js", "hidprumadas.js", "hidisometrico.js", "hidquadro.js", "hidpecareal.js", "hiddetreal.js", "hidparedes.js", "hidrender3d.js",
"hidvistaiso.js", "hidtemplates.js", "hidmanual.js", "hiddoclinks.js", "hidbanheira.js", "hidgas.js", "hidgasfam.js", "hidgasrede.js", "hidaqtraco.js", "hidpressaocores.js",
"hidbarrilete.js", "hidbaseapoio.js", "hidlimpar.js", "hidloucapresa.js", "hidkitui.js", "hidequipar.js", "hidsubirtubo.js", "hideditar.js", "hidcanto.js", "hidlados.js",
"hidguias.js", "hidpontas.js", "hideditarui.js", "hidcadtubo.js", "hidparede.js", "hidcaixareligar.js", "hidconflito.js", "hidtransformar.js", "hidpavimentos.js",
"hidpiscinadados.js", "hidpiscina.js", "hidpiscinafam.js", "hidpiscinarede.js", "hidpiscinadoc.js", "hidpiscinaui.js", "hidcalcvivo.js", "hidselecao.js", "hidfichapeca.js",
"hidsubstituir.js", "hidselrede.js", "hidtrava.js", "hidsetas.js", "hidvistacalc.js", "hidmistura.js", "hidtranspauto.js", "hidcalcui.js", "hidpropsdados.js", "hidpeso.js",
"hidmanualpecas.js", "hidprops.js", "bimmodelovista.js", "biminsttipos.js", "biminstcomponentes.js", "biminstcon.js", "biminstarr.js", "bimalinharinst.js", "infloteops.js",
"biminstconectar.js", "biminstpartir.js", "bimunidades.js", "bimvinculos.js", "hidseguirparede.js", "hidligado.js", "bimelevar.js", "biminstjanela.js",
"util.js", "bimacabvis.js", "bimdelimita.js", "bimuniao.js", "partesmoveis.js", "familiamalha.js", "mobgeo.js", "bimtelhadoparam.js", "estofado.js", "familiafundida.js", "familiatubo.js", "familiaforma.js", "familiaspiscina.js", "familiashidroreal.js", "ferragemporta.js", "familiasra.js", "panotextura.js", "panopeca.js", "estofadomoveis.js", "cadeirasmoveis.js", "banquetasmoveis.js", "camasmoveis.js", "familiasmob.js", "familiasandaime.js", "marmorariadados.js", "marmoraria.js", "marcenaria.js", "bimcoreshid.js", "hidpecafoto.js", "elefoto.js", "elefotomodulo.js", "elesimbolos.js", "hidralofoto.js", "hidcaixafoto.js", "climfamilias.js", "esquadriareal.js", "bimpintarcat.js", "bimeixo.js", "elecatalogodados.js", "elefamiliasgeo.js", "elefamilias.js", "elefamilias3.js", "elefamiliasmodulo.js", "elefamiliasdin.js", "elegeo.js"
];
var d = ["uso", "valores", "populacao", "alim", "rec", "opcAF", "aq", "ap", "inc", "tr", "ind", "clima", "destinosAP", "hidTemplate"];
var e = 40000, f = 180000;
function g(z) { return Array.isArray(z) ? z : []; }
function h(z) { return z === undefined ? undefined : JSON.parse(JSON.stringify(z)); }
var i = { malha: 1, medidas: 1, pendente: 1, erro: 1, aguaCheia: 1 };
function j(z) { return z.map(function (A) { if (!A || typeof A !== "object") return A; var B = {}; Object.keys(A).forEach(function (C) { if (!i[C]) B[C] = A[C]; }); return B; }); }
function k(z) {
var A = {};
Object.keys(z || {}).sort().forEach(function (B) { if (typeof z[B] === "function") return; var C; try { C = JSON.stringify(B === "volumes" && Array.isArray(z[B]) ? j(z[B]) : z[B]); } catch (F) { C = "?"; } if (C === undefined) return; var D = 0; for (var E = 0; E < C.length; E++) D = (D * 31 + C.charCodeAt(E)) | 0; A[B] = C.length + ":" + D; });
return A;
}
function l(z, A) { var B = []; Object.keys(z).concat(Object.keys(A)).forEach(function (C) { if (z[C] !== A[C] && B.indexOf(C) < 0) B.push(C); }); return B; }
function m(z, A, B) { return z + "|" + (A || "") + "|" + JSON.stringify(B || {}); }
function n(z, A) {
var B = {}; g(z && z.familias).forEach(function (C) {
var D = m(C.famId, C.tipoId, C.inst); if (B[D] !== undefined) return; var E = null; try { E = A(C.famId, C.tipoId, C.inst); } catch (G) { return; }
if (!E) return; var F = {}; Object.keys(E).forEach(function (G) { if (G !== "mob" && G !== "simboloPlanta") F[G] = E[G]; }); B[D] = h(F);
}); return B;
}
var o = null, p = null;
function q() { if (o) { try { o.terminate(); } catch (z) {} } o = null; }
function r() { return a.HidKitUI; }
function s(z) { var A = {}; Object.keys(z || {}).forEach(function (B) { var C = z[B]; if (typeof C === "function" || C instanceof RegExp || /^_(plano|previa|tracando|cx|vistos|ag|oc|sig)/i.test(B) || B === "ultimo") return; try { var D = h(C); if (D !== undefined) A[B] = D; } catch (E) {} }); return A; }
function t(z) {
var A = a.BIM, B = r()._ctx(), C = a.Gestao, D = a.HidCalcUI, E = a.HidPiscinaUI, F = A.editarOps(), G = {}, H = {}, I = null, J = D && D.estado, K = {};
g(B.estado.familias).forEach(function (P) { if (!(P.famId in G)) G[P.famId] = A.familiaDef ? h(A.familiaDef(P.famId)) : null; });
try { for (var L = 0; L < a.localStorage.length; L++) { var M = a.localStorage.key(L); if (/^orcapro:(hid|ta)[:\-]/.test(M) || M === r().CHAVE_ZERO) H[M] = a.localStorage.getItem(M); } } catch (P) {}
try { var N = C && C._bimSel && a.Store && a.Auth ? a.Store.obter(a.Auth.empresaId(), "obras", C._bimSel) : null; if (N) I = { id: N.id, criadoEm: N.criadoEm, cidade: N.cidade, uf: N.uf, local: N.cidade ? "" : N.local }; } catch (P) {}
if (J) d.forEach(function (P) { K[P] = h(J[P]); });
var O = {}; Object.keys(z).forEach(function (P) { if (P !== "_ctl" && z[P] !== undefined) O[P] = h(z[P]); });
return { tipo: "tracar", opcoes: O, ops: h(F), extra: B.ops !== F ? h(B.ops.slice(0, B.ops.length - F.length)) : null, assina: k(B.estado), medidas: n(B.estado, A.familiaAvaliar), fams: G, ls: H, obra: I, obraSel: C && C._bimSel || "",
obraAtual: A.obraAtual ? h(A.obraAtual()) : null, ent: K, U: s(r()), pisc: E && E.params ? h(E.params) : null, piscIfc: E && E._elementosIfc ? h(E._elementosIfc()) : null, nOps: F.length };
}
function u() { return "js/hidtracofora.js" + (a.ORCAPRO_VER ? "?v=" + a.ORCAPRO_VER : ""); }
function v() { return typeof a.Worker !== "undefined" && !!a.document && !!a.location && /^https?:$/.test(a.location.protocol) && !y.desligado; }
function w(z, A, B) {
var C = r(), D = z._ctl || {}; y.ultimo = { fora: false, motivo: "" };
function E(G) { y.ultimo = { fora: false, motivo: G }; try { console.warn("Traçar: calculando na tela (" + G + ")"); } catch (H) {} return C.planejarPassosTentando(z, A, B); }
if (!v()) return E("sem processo paralelo");
var F; try { F = t(z); } catch (G) { return E("não consegui preparar: " + (G && G.message)); }
F.respostas = {}; clearTimeout(p);
return new Promise(function (G, H) {
var I = false, J = null, K = null, L = String(Math.random()).slice(2), M = false;
function N(Q, R, S) { if (I) return; I = true; clearTimeout(J); clearInterval(K); if (S) q(); else p = setTimeout(q, f); Q(R); }
function O(Q) { if (I) return; if (D.pedido === "cancelar") { N(H, C._erroCancelado(), true); return; } N(function () { E(Q).then(G, H); }, null, true); }
try { if (!o) o = new a.Worker(u()); } catch (Q) { I = true; E("o navegador recusou").then(G, H); return; }
J = setTimeout(function () { O("os módulos não carregaram a tempo"); }, e);
o.onerror = function (Q) { O("erro no processo paralelo: " + (Q && Q.message)); };
o.onmessage = function (Q) {
var R = Q.data || {}; if (R.id !== L || I) return;
if (R.tipo === "carregou") { M = true; clearTimeout(J); return; }
if (R.tipo === "avisa") { if (D.pedido !== "cancelar" && A) A(R.f, R.t); return; }
if (R.tipo === "pode") { D.pode = R.q; if (typeof D.aoPoder === "function") D.aoPoder(R.q); return; }
if (R.tipo === "pergunta") { F.respostas[R.texto] = !!C._confirmar(R.texto); o.postMessage(F); return; }
if (R.tipo === "diferente") { O(R.motivo); return; }
if (R.tipo === "erro") { O(R.motivo); return; }
if (R.tipo === "fim") {
y.ultimo = { fora: true, motivo: "", ms: R.ms, nucleos: R.nucleos || null };
if (a.BIM.editarOps().length !== F.nOps) { N(H, new Error("o modelo mudou enquanto eu calculava. Nada foi gravado: trace de novo.")); return; }
N(G, R.plano);
}
};
var P = false; K = setInterval(function () { if (D.pedido === "cancelar") N(H, C._erroCancelado(), true); else if (D.pedido && !P) { P = true; o.postMessage({ tipo: "parar", pedido: D.pedido, id: L }); } }, 80);
F.id = L; if (A) A(0, "Preparando o cálculo"); o.postMessage(F);
});
}
function x() {
var z = (/\?.*$/.exec(String(a.location && a.location.search || "")) || [""])[0], A = null, B = {}, C = null, D = {}, E = {};
var F = { getItem: function (P) { return Object.prototype.hasOwnProperty.call(B, P) ? B[P] : null; }, setItem: function (P, Q) { B[P] = String(Q); }, removeItem: function (P) { delete B[P]; }, key: function (P) { return Object.keys(B)[P] || null; } };
try { Object.defineProperty(F, "length", { get: function () { return Object.keys(B).length; } }); Object.defineProperty(a, "localStorage", { value: F, configurable: true }); } catch (P) {}
if (typeof a.window === "undefined") a.window = a;
function G(P) { P.id = C && C.id; a.postMessage(P); }
function H() { if (A) return; A = []; c.forEach(function (P) { try { a.importScripts(P + z); } catch (Q) { A.push(P + " (" + (Q && Q.message) + ")"); } }); }
function I(P) {
B = P.ls || {}; E = P.fams || {}; D = {};
var Q = a.BimEdit, R = a.HidKitUI, S = null, T = null, U = a.HidCalcUI;
function V(X) { return E[X] || (a.HidFamilias && a.HidFamilias.porId ? a.HidFamilias.porId(X) : null); }
a.Gestao = { _bimSel: P.obraSel }; a.Auth = { empresaId: function () { return ""; } }; a.Store = { obter: function () { return P.obra; }, listar: function () { return []; } };
a.BIM = {
editarOps: function () { return P.ops; }, editarEstado: function () { S = S || Q.aplicar(P.ops); return { estado: S, ops: P.ops.length }; }, selecao: function () { return { uids: [] }; }, obraAtual: function () { return P.obraAtual; },
refIfcContexto: function () { if (!P.extra || !P.extra.length) return null; if (!T) { var X = P.extra.concat(P.ops); T = { ops: X, estado: Q.aplicar(X) }; } return T; },
familiaBase: function (X) { var Y = V(X); return Y && Y.mob || null; },
familiaAvaliar: function (X, Y, Z) { var _ = V(X); if (!_) return null; var $ = m(X, Y, Z); if (P.medidas && P.medidas[$]) return P.medidas[$]; return D[$] || (D[$] = a.Familia.avaliar(_, Y, Z || {})); }
};
Object.keys(P.U || {}).forEach(function (X) { R[X] = P.U[X]; });
if (U) { try { var W = U.estado; Object.keys(P.ent || {}).forEach(function (X) { if (P.ent[X] !== undefined) W[X] = P.ent[X]; }); } catch (X) {} }
if (a.HidPiscinaUI) { if (P.pisc) a.HidPiscinaUI.params = P.pisc; a.HidPiscinaUI._elementosIfc = function () { return P.piscIfc || []; }; }
}
var J = 4000;
function K(P) {
if (typeof a.XMLHttpRequest === "undefined" || !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(String(a.location && a.location.hostname || ""))) return null;
var Q = { n: null, id: null, usos: 0, falha: null }, R = {};
function S(T, U, V) { var W = new a.XMLHttpRequest(); W.open("POST", a.location.origin + "/__nucleos/" + T, false); W.timeout = V; W.setRequestHeader("Content-Type", "application/json"); W.send(U); if (W.status !== 200) throw new Error("HTTP " + W.status); return JSON.parse(W.responseText); }
Q.lugares = function (T, U, V, W) {
if (Q.falha || Q.n === 0) return null;
var X = false, Y = {}, Z; Object.keys(T).forEach(function (ba) { if (typeof T[ba] !== "function") Y[ba] = T[ba]; });
Z = JSON.stringify(Y, function (ba, ca) { if (ba === "corrigir" && typeof ca === "function") return undefined; if (ba === "_csMemo") return {};
if (typeof ca === "function" || (typeof ca === "number" && !isFinite(ca))) X = true; return ca; }); if (X) return null;
var _ = U + ":" + V + ":" + Z.length + ":" + L(Z); if (R[_] !== undefined) return R[_];
if (Q.n === null && W * (V - U) < J) return null;
try {
if (Q.n === null) { var $ = S("base", JSON.stringify(P), 30000); Q.n = $.n || 0; Q.id = $.id; if (!Q.n) return null; }
if (Q.aoUsar) Q.aoUsar(V - U, Q.n);
var aa = S("lugares", JSON.stringify({ id: Q.id, e: Z, de: U, ate: V }), Math.max(60000, W * (V - U) * 2));
if (!aa.ok) throw new Error(aa.erro || "sem resposta"); Q.usos++; return (R[_] = aa.achou);
} catch (ba) { Q.falha = String(ba && ba.message || ba); return null; }
};
return Q;
}
function L(P) { var Q = 0, R = 7; for (var S = 0; S < P.length; S++) { Q = (Q * 31 + P.charCodeAt(S)) | 0; R = (R * 131 + P.charCodeAt(S)) | 0; } return Q + "/" + R; }
var M = null;
function N(P) {
if (P.tipo === "ajudar") { H(); if (A.length) { a.postMessage({ tipo: "erro", motivo: "faltou módulo" }); return; } I(P.base); a.HidRota.memoria(true); M = { avaliar: a.HidKitUI._ctx().avaliarFam, t: null, e: null }; return; }
if (P.tipo === "limpa") { M.t = M.e = null; return; }
if (M.t !== P.e) { M.t = P.e; M.e = JSON.parse(P.e); M.e.avaliarFam = M.avaliar; }
var Q = a.HidAmbiente._noLugar(M.e, P.i); if (!Q) throw new Error("o lugar " + P.i + " não terminou"); a.postMessage({ tipo: "lugar", i: P.i, vez: P.vez, ok: !!(Q && Q.ok) });
}
function O(P) {
C = { id: P.id, ctl: { pedido: null, pode: null, aoPoder: function (Y) { G({ tipo: "pode", q: Y }); } } }; var Q = C, R = Date.now();
H(); if (A.length) { G({ tipo: "erro", motivo: "faltou módulo: " + A.slice(0, 3).join(", ") }); return; }
G({ tipo: "carregou" }); I(P); var S = a.HidKitUI, T = null, U = [0, ""];
a.HidNucleos = P.semNucleos ? null : K(P); if (a.HidNucleos) a.HidNucleos.aoUsar = function (Y, Z) { if (Q === C && !T) G({ tipo: "avisa", f: U[0], t: U[1] + " · testando " + Y + " lugares do tubo de queda em " + Z + " núcleos" }); };
var V = S._ctx(), W = l(P.assina, k(V.estado)); if (W.length) { G({ tipo: "diferente", motivo: "o modelo lido saiu diferente em " + W.slice(0, 6).join(", ") }); return; }
S._confirmar = function (Y) { if (Object.prototype.hasOwnProperty.call(P.respostas, Y)) return P.respostas[Y]; if (!T) T = Y; return false; };
var X = P.opcoes; X._ctl = C.ctl;
S.planejarPassosTentando(X, function (Y, Z) { U = [Y, Z]; if (Q === C && !T) G({ tipo: "avisa", f: Y, t: Z }); }, function (Y) { setTimeout(function () { if (Q !== C) return; if (T) { G({ tipo: "pergunta", texto: T }); C = { id: P.id }; return; } Y(); }, 0); }).then(function (Y) {
if (Q !== C) return; if (T) { G({ tipo: "pergunta", texto: T }); return; }
var Z = a.HidNucleos; G({ tipo: "fim", plano: Y, ms: Date.now() - R, nucleos: Z ? { n: Z.n, usos: Z.usos, falha: Z.falha } : null });
}).catch(function (Y) { if (Q === C) G({ tipo: "erro", motivo: String(Y && Y.message || Y) }); });
}
a.addEventListener("message", function (P) { var Q = P.data || {}; if (Q.tipo === "parar") { if (C && C.id === Q.id && C.ctl) C.ctl.pedido = Q.pedido; return; } if (Q.tipo === "ajudar" || Q.tipo === "lugar" || Q.tipo === "limpa") { try { N(Q); } catch (R) { a.postMessage({ tipo: "erro", motivo: String(R && R.message || R) }); } return; } if (Q.tipo === "tracar") { try { O(Q); } catch (R) { G({ tipo: "erro", motivo: String(R && R.message || R) }); } } });
}
var y = { planejar: w, MOTORES: c, assinatura: k, difere: l, desligado: false, ultimo: null, _pedido: t, _larga: q };
a.HidTracoFora = y;
if (b) x();
else if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : global));
