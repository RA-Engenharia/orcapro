/*RA:fa42605eb836f4ff74d96a63d89db10f:6058ee8b34bfc7730cf807705d69eaec*/
(function (a) {
"use strict";
var b = 1;
var c = "orcapro:famhidmigra:log";
var d = 200;
function e() {
if (a.FamHidMigraDados) return a.FamHidMigraDados;
if (typeof require === "function") { try { return require("./famhidmigradados.js"); } catch (G) { return null; } }
return null;
}
function f() { var G = e(); return G && G.alias ? G.alias : {}; }
function g() { var G = e(); return G && G.limites ? G.limites : { deslocamentoHorizontalMax_m: 0.6, deslocamentoVerticalMax_m: 0.1, toleranciaLigacao_m: 0.02 }; }
function h(G, H) { return Object.prototype.hasOwnProperty.call(G, H); }
function i(G) { return G == null ? G : JSON.parse(JSON.stringify(G)); }
function j(G, H) { if (G === null || G === undefined || G === "") return H; var I = Number(G); return isFinite(I) ? I : H; }
function k(G) { return Math.round(G * 10000) / 10000; }
function l(G) { return Array.isArray(G) ? G : []; }
function m(G) { return h(f(), String(G)); }
function n(G) { var H = h(f(), String(G)) ? f()[String(G)] : null; return H ? H.para : String(G); }
function o(G) { var H = [], I = f(); Object.keys(I).forEach(function (J) { if (I[J].para === G) H.push(J); }); return H; }
function p(G, H) {
var I = Math.cos(G.rotY), J = Math.sin(G.rotY);
return { x: G.x + j(H.x, 0) * I + j(H.z, 0) * J, y: G.y + j(H.y, 0), z: G.z - j(H.x, 0) * J + j(H.z, 0) * I };
}
function q(G, H) { var I = G.x - H.x, J = G.y - H.y, K = G.z - H.z; return Math.sqrt(I * I + J * J + K * K); }
function r(G, H) {
var I = l(G && G.conectores), J;
for (J = 0; J < I.length; J++) if (I[J] && String(I[J].id) === String(H)) return I[J];
return null;
}
function s(G) {
var H = [];
l(G).forEach(function (I, J) {
if (I && I.op === "lote" && Array.isArray(I.ops)) I.ops.forEach(function (K, L) { if (K && K.op !== "lote") H.push({ op: K, lista: I.ops, i: L }); });
else H.push({ op: I, lista: G, i: J });
});
return H;
}
function t(G, H) {
if (G == null) return H;
if (typeof G === "string" || typeof G === "number") { H[String(G)] = 1; return H; }
if (Array.isArray(G)) { G.forEach(function (I) { t(I, H); }); return H; }
if (typeof G === "object") Object.keys(G).forEach(function (I) { if (I !== "T" && I !== "op") t(G[I], H); });
return H;
}
function u(G) {
var H = {};
G.forEach(function (I) {
var J = I.op; if (!J) return;
if (J.op === "matriz" || J.op === "grupo" || (J.op === "transformar" && (J.copia || (J.T && J.T.tipo === "espelhar")))) t(J, H);
});
return H;
}
function v(G) {
var H = {}, I = {}, J = {};
G.forEach(function (K) {
var L = K.op, M;
if (!L) return;
if (L.op === "familia" && L.id != null && L.famId) {
H[L.id] = { id: L.id, famId: String(L.famId), refs: [K], opsX: [K], opsY: L.y != null ? [K] : [], trocaFam: false };
} else if (L.op === "instancia" && H[L.id]) {
M = H[L.id]; M.refs.push(K);
if (L.famId != null && String(L.famId) !== M.famId) M.trocaFam = true;
if (L.y != null) M.opsY.push(K);
if (L.x != null || L.z != null) M.opsX.push(K);
} else if (L.op === "mover" && H[L.id]) {
M = H[L.id]; M.refs.push(K); M.opsX.push(K);
} else if (L.op === "apagar" && H[L.id]) {
delete H[L.id];
} else if (L.op === "ajustarTipo" && Array.isArray(L.ids)) {
L.ids.forEach(function (O) { I[O] = "tipo da obra editado (ajustarTipo): os valores editados são da família antiga"; });
} else if (L.op !== "orcar" && L.op !== "marcar" && L.op !== "familia" && L.op !== "criar") {
var N = t(L, {}); Object.keys(N).forEach(function (O) { J[O] = 1; });
}
});
return { est: H, bloqueios: I, outras: J };
}
function w(G) {
var H = {};
l(G && G.parametros).forEach(function (I) { if (I && I.escopo === "instancia") H[I.nome] = 1; });
return H;
}
function x(G, H, I) {
var J = I.x - H.x, K = I.y - H.y, L = I.z - H.z, M = J * J + K * K + L * L, N = M > 0 ? ((G.x - H.x) * J + (G.y - H.y) * K + (G.z - H.z) * L) / M : 0;
N = Math.max(0, Math.min(1, N));
return q(G, { x: H.x + J * N, y: H.y + K * N, z: H.z + L * N });
}
function y(G, H) {
var I = f(), J = g(), K = { ops: G, mudou: false, trocas: [], adiadas: [], versao: b };
if (!Array.isArray(G) || !G.length) return K;
var L = s(G), M = false, N;
for (N = 0; N < L.length; N++) { var O = L[N].op; if (O && O.op === "familia" && O.famId != null && h(I, String(O.famId))) { M = true; break; } }
if (!M) return K;
H = H || {};
var P = typeof H.tolConector === "number" ? H.tolConector : (a.BimInst && typeof a.BimInst.TOL_CONECTOR === "number" ? a.BimInst.TOL_CONECTOR : null), Q = P;
var R = v(L), S = u(L), T = i(G), U = s(T), V = {};
L.forEach(function (ca, da) { V[da] = U[da]; });
var W = function (ca) { return L.indexOf(ca); };
var X = null, Y = typeof H.aplicar === "function" ? H.aplicar : (a.BimEdit && typeof a.BimEdit.aplicar === "function" ? function (ca) { return a.BimEdit.aplicar(ca); } : null);
if (Y) { try { X = Y(G); } catch (ca) { X = null; } }
var Z = {}, _ = [];
if (X) {
l(X.familias).forEach(function (ca) { if (ca && ca.id != null) Z[String(ca.id)] = ca; });
var $ = X.instalacoes || {};
l($.trechos).forEach(function (ca) { if (ca && ca.p1 && ca.p2) _.push([ca.p1, ca.p2]); });
l($.acessorios).forEach(function (ca) { if (ca && ca.a && ca.b) _.push([ca.a, ca.b]); });
}
function aa(ca) { for (var da = 0; da < _.length; da++) if (x(ca, _[da][0], _[da][1]) <= Q) return true; return false; }
var ba = X ? Object.keys(Z) : Object.keys(R.est);
ba.forEach(function (ca) {
var da = X ? Z[ca] : { famId: R.est[ca].famId }, ea = h(I, String(da.famId)) ? I[da.famId] : null;
if (!ea) return;
var fa = R.est[ca];
function ga(La) { K.adiadas.push({ id: ca, de: da.famId, para: ea.para, motivo: La }); }
if (S[ca]) return ga("a peça foi tocada por cópia, matriz, espelho ou grupo: migração manual (fica com a família antiga)");
if (!fa) return ga("a instância não nasce de uma op de família (cópia, colagem ou grupo): fica com a família antiga");
if (fa.trocaFam) return ga("a família foi trocada no histórico de operações (TROCAR POR…): migração manual");
if (P == null) return ga("sem o BimInst neste contexto (não sei a tolerância de ligação do motor): nada migra");
if (!X) return ga("sem o replay do projeto neste contexto (não sei a posição final nem onde há tubo)");
if (da.host) return ga("instância hospedada em parede: fora do escopo desta migração");
if (R.bloqueios[ca] != null) return ga(R.bloqueios[ca]);
if (typeof H.avaliar !== "function") return ga("sem o avaliador de famílias neste contexto");
var ha = da.tipoId && h(ea.tipos, da.tipoId) ? da.tipoId : ((da.tipoId === "" || da.tipoId == null) ? ea.tipoPadrao : null);
if (ha == null) return ga("tipo \"" + da.tipoId + "\" não está no mapa de tipos da família " + da.famId);
var ia = ea.tipos[ha];
if (ea.tipoPorInst) {
var ja = (da.inst || {})[ea.tipoPorInst.param];
if (ja == null || ja === "") return ga("a instância não traz o parâmetro " + ea.tipoPorInst.param + ", que escolhe o tipo do destino: fica com a família antiga");
ia = String(ea.tipoPorInst.prefixo) + String(ja);
var ka = typeof H.familia === "function" ? H.familia(ea.para) : null;
if (!ka || !l(ka.tipos).some(function (La) { return La.id === ia; })) return ga("o tipo " + ia + " (" + ea.tipoPorInst.param + " " + ja + ") não existe em " + ea.para + ": fica com a família antiga");
}
var la = typeof H.familia === "function" ? H.familia(ea.para) : null;
var ma = w(la), na = {}, oa = [], pa = da.inst || {};
Object.keys(pa).forEach(function (La) { if (h(ma, La)) na[La] = pa[La]; else oa.push(La); });
if (ea.instFixa) Object.keys(ea.instFixa).forEach(function (La) { na[La] = ea.instFixa[La]; });
var qa = H.avaliar(da.famId, ha, pa), ra = H.avaliar(ea.para, ia, na);
if (!qa || qa.ok === false) return ga("a família antiga " + da.famId + " não avalia neste contexto");
if (!ra || ra.ok === false) return ga("a família nova " + ea.para + " (tipo " + ia + ") não está carregada ou não avalia");
var sa = l(ra.conectores).filter(function (La) { return !r(qa, La.id) && !La.opcional; }).map(function (La) { return String(La.id); });
if (sa.length) return ga("a família nova tem conector que a antiga não tinha (" + sa.join(", ") + "): é outra função; fica com a família antiga");
var ta = { id: ca, x: j(da.x, 0), y: j(da.y, 0), z: j(da.z, 0), rotY: j(da.rotY, 0) }, ua = { x: ta.x, y: ta.y, z: ta.z, rotY: ta.rotY };
var va = Math.cos(ta.rotY), wa = Math.sin(ta.rotY), xa = [];
if (ea.ancora !== "origem") {
var ya = r(qa, ea.ancora), za = r(ra, ea.ancora);
if (!ya || !za) return ga("âncora \"" + ea.ancora + "\" ausente em " + (!ya ? da.famId : ea.para));
var Aa = p(ta, ya);
ua.x = k(Aa.x - (j(za.x, 0) * va + j(za.z, 0) * wa));
ua.y = ea.alinhar === "xz" ? ta.y : k(Aa.y - j(za.y, 0));
ua.z = k(Aa.z - (-j(za.x, 0) * wa + j(za.z, 0) * va));
}
var Ba = k(ua.x - ta.x), Ca = k(ua.y - ta.y), Da = k(ua.z - ta.z);
if (Math.sqrt(Ba * Ba + Da * Da) > J.deslocamentoHorizontalMax_m) return ga("deslocamento horizontal de " + k(Math.sqrt(Ba * Ba + Da * Da)) + " m acima do limite de " + J.deslocamentoHorizontalMax_m + " m");
var Ea = typeof ea.deslocamentoVerticalMax_m === "number" ? ea.deslocamentoVerticalMax_m : J.deslocamentoVerticalMax_m;
if (Math.abs(Ca) > Ea) return ga("deslocamento vertical de " + Ca + " m acima do limite de " + Ea + " m");
if ((Ba || Ca || Da) && R.outras[ca]) return ga("a posição da peça também é alterada por outra operação (girar, esticar…): o deslocamento do ponto de ligação não se reaplica com segurança");
var Fa = [], Ga = [];
l(qa.conectores).forEach(function (La) {
var Ma = r(ra, La.id);
if (!Ma) { Ga.push(String(La.id)); return; }
var Na = q(p(ta, La), p(ua, Ma));
if (Na > J.toleranciaLigacao_m + 1e-9) Fa.push({ conector: String(La.id), cm: Math.round(Na * 1000) / 10 });
});
var Ha = [];
l(qa.conectores).forEach(function (La) {
var Ma = Ga.indexOf(String(La.id)) >= 0, Na = Fa.filter(function (Oa) { return Oa.conector === String(La.id); })[0];
if ((Ma || Na) && aa(p(ta, La))) Ha.push(String(La.id) + (Ma ? " (some na família nova)" : " (" + Na.cm + " cm)"));
});
if (Ha.length) return ga("conector ligado a tubo ficaria a mais de " + Math.round(J.toleranciaLigacao_m * 100) + " cm: " + Ha.join(", ") + " (a instância fica com a família antiga)");
function Ia(La) { if (ea.tipoPorInst) return ia; if (La === "" || La == null) return ia; return h(ea.tipos, La) ? ea.tipos[La] : ia; }
function Ja(La) { var Ma = {}; Object.keys(La || {}).forEach(function (Na) { if (h(ma, Na)) Ma[Na] = La[Na]; }); return Ma; }
fa.refs.forEach(function (La) {
var Ma = V[W(La)].op;
if (Ma.op === "familia") { Ma.famId = ea.para; Ma.migradoDe = da.famId; Ma.migracaoV = b; }
if (Ma.op === "instancia" && Ma.famId != null) Ma.famId = ea.para;
if (Ma.op === "familia" || Ma.tipoId != null) Ma.tipoId = Ia(Ma.tipoId);
if (Ma.inst) Ma.inst = Ja(Ma.inst);
if (Ma.op === "familia" && ea.instFixa) { Ma.inst = Ma.inst || {}; Object.keys(ea.instFixa).forEach(function (Na) { Ma.inst[Na] = ea.instFixa[Na]; }); }
});
if (Ba || Da) fa.opsX.forEach(function (La) {
var Ma = V[W(La)].op;
if (Ma.op === "mover") { if (Ma.cx != null || Ma.cz != null) { Ma.cx = k(j(Ma.cx, ta.x) + Ba); Ma.cz = k(j(Ma.cz, ta.z) + Da); } }
else if (Ma.op === "familia") { Ma.x = k(j(Ma.x, 0) + Ba); Ma.z = k(j(Ma.z, 0) + Da); }
else { if (Ma.x != null) Ma.x = k(j(Ma.x, 0) + Ba); if (Ma.z != null) Ma.z = k(j(Ma.z, 0) + Da); }
});
if (Ca) { var Ka = fa.opsY.length ? V[W(fa.opsY[fa.opsY.length - 1])].op : V[W(fa.refs[0])].op; Ka.y = ua.y; }
if (oa.length) xa.push("parâmetros de instância sem equivalente na família nova (descartados): " + oa.join(", "));
if (Ga.length) xa.push("conector(es) da família antiga sem equivalente na nova: " + Ga.join(", ") + " (soltos: o ponto de ligação deixa de existir)");
K.trocas.push({ id: ca, de: da.famId, para: ea.para, tipoDe: ha, tipoPara: ia, ancora: ea.ancora,
deslocamento: { dx: Ba, dy: Ca, dz: Da }, residuos: Fa, semEquivalente: Ga, instDescartada: oa, avisos: xa, versao: b });
});
if (K.trocas.length) { K.ops = T; K.mudou = true; }
return K;
}
function z(G) { return [G.obra || "", G.tipo, G.id, G.de, G.para, G.tipoPara || "", G.motivo || ""].join("|"); }
function A(G, H, I) {
var J = [], K = H || new Date().toISOString();
l(G && G.trocas).forEach(function (O) { J.push({ quando: K, obra: I || "", tipo: "troca", id: O.id, de: O.de, para: O.para, tipoDe: O.tipoDe, tipoPara: O.tipoPara, deslocamento: O.deslocamento, residuos: O.residuos, descartados: O.instDescartada, avisos: O.avisos }); });
l(G && G.adiadas).forEach(function (O) { J.push({ quando: K, obra: I || "", tipo: "adiada", id: O.id, de: O.de, para: O.para, motivo: O.motivo }); });
if (!J.length) return J;
var L = [], M = [];
try { if (a.localStorage) { L = JSON.parse(a.localStorage.getItem(c) || "[]"); if (!Array.isArray(L)) L = []; } } catch (O) { L = []; }
var N = {}; L.forEach(function (O) { N[z(O)] = 1; });
J.forEach(function (O) { var P = z(O); if (!N[P]) { N[P] = 1; M.push(O); } });
if (!M.length) return M;
try { if (a.localStorage) a.localStorage.setItem(c, JSON.stringify(L.concat(M).slice(-d))); } catch (O) { }
try { if (a.console && a.console.info) a.console.info("[famhidmigra] " + M.length + " linha(s) nova(s) no log", M); } catch (O) { }
return M;
}
function B() { try { return JSON.parse((a.localStorage && a.localStorage.getItem(c)) || "[]"); } catch (G) { return []; } }
function C(G) {
var H = l(G && G.trocas), I = l(G && G.adiadas), J = [], K = [], L = {};
if (!H.length && !I.length) return "";
J.push(H.length + (H.length === 1 ? " peça atualizada" : " peças atualizadas") + " para o catálogo; " + I.length + (I.length === 1 ? " mantida" : " mantidas") + " como estavam");
H.forEach(function (M) { l(M.instDescartada).forEach(function (N) { if (K.indexOf(N) < 0) K.push(N); }); });
I.forEach(function (M) { var N = String(M.motivo || "").split(":")[0].slice(0, 70); L[N] = (L[N] || 0) + 1; });
if (I.length) J.push("mantidas por: " + Object.keys(L).map(function (M) { return M + " (" + L[M] + ")"; }).join("; "));
if (K.length) J.push("parâmetros descartados: " + K.join(", "));
J.push("detalhe no log");
return J.join(". ") + ".";
}
function D() { var G = f(), H = {}; Object.keys(G).forEach(function (I) { H[G[I].para] = 1; }); return Object.keys(H); }
function E(G) {
var H = D(), I = false;
s(G).forEach(function (J) { var K = J.op; if (K && (K.op === "familia" || K.op === "instancia") && K.famId != null && H.indexOf(String(K.famId)) >= 0) I = true; });
return I;
}
var F = {
VERSAO: b, CHAVE_LOG: c,
ehAlias: m, canonico: n, aliasDe: o, tabela: f, limites: g,
migrarOps: y, registrar: A, lerLog: B, resumo: C, alvos: D, usaDestino: E, precisaHidro: false
};
a.FamHidMigra = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
