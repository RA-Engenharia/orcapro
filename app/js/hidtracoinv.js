/*RA:8f1b5fa9f0edc28b5d045b960f116694:d09852995c205d4db59fdef8900327d3*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
function c(r) { return Array.isArray(r) ? r : []; }
var d = 2;
var e = /^hid-caixa-dagua|reservatorio/;
var f = /^hid-(base-caixa|torneira-boia|cisterna|bomba|motobomba|pressurizador|central-agua|boiler|aquecedor|registro|valvula|sn-|tela-ponta)/;
function g(r, s) { return c(r && r.familias).filter(function (t) { return String(t.id) === String(s); })[0] || null; }
function h(r) { return !!r && /bacia/.test(String(r.famId)); }
function i(r) {
r = r || {};
var s = r.estado, t = r.avaliarFam, u = [], v = b("BimInst", "./biminst.js"), w = b("HidGrafo", "./hidgrafo.js"), x = b("HidAmbiente", "./hidambiente.js");
function y(ba, ca, da) { u.push({ chave: ba, texto: ca, elementos: c(da).map(String) }); }
if (!s || !v) return { ok: false, falhas: [{ chave: "inv.motores", texto: "validador do traçado sem o estado ou o BimInst", elementos: [] }] };
var z = c(s.instalacoes && s.instalacoes.trechos), A = c(s.instalacoes && s.instalacoes.pecas);
var B = (v.PECAS && v.PECAS.caixa_sifonada && v.PECAS.caixa_sifonada.captura) || v.TOL;
function C(ba) { return z.some(function (ca) { return ca.sistema === "esgoto" && [ca.p1, ca.p2].some(function (da) { return da && Math.sqrt((da.x - ba.x) * (da.x - ba.x) + (da.z - ba.z) * (da.z - ba.z)) <= B; }); }); }
c(r.ambientes).forEach(function (ba) {
if (!ba) return;
var ca = ba._seed != null && c(r.ambientes).some(function (ma) { return ma && ma !== ba && ma.ok && ma.ambiente && c(ma.ambiente.aparelhos).some(function (na) { return String(na && na.id != null ? na.id : na) === String(ba._seed); }); });
if (!ba.ambiente) { if (!ba.ok && !ca) y("inv.ambiente_nao_fechou", "o traçado do aparelho " + (ba._seed != null ? ba._seed : "?") + " não fechou (" + (c(ba.pendencias).map(function (ma) { return ma.motivo || ma.texto; })[0] || "cômodo não identificado") + ")", ba._seed != null ? [ba._seed] : []); return; }
var da = String(ba.ambiente.id), ea = c(ba.ambiente.aparelhos).map(function (ma) { return g(s, ma && ma.id != null ? ma.id : ma); }).filter(Boolean);
var fa = "Ambiente " + da;
var ga = !ea.some(function (ma) { return /lavatorio|chuveiro|banheira|ralo|bide/.test(String(ma.famId)); });
var ha = ea.some(h);
if (!ba.ok) { y("inv.ambiente_nao_fechou", fa + ": o traçado do cômodo não fechou (" + (c(ba.pendencias).map(function (ma) { return ma.motivo || ma.texto; })[0] || "sem rota") + ")", ea.map(function (ma) { return ma.id; })); return; }
var ia = c(ba.ops), ja = A.some(function (ma) { return (ma.peca === "caixa_sifonada" || ma.peca === "ralo_sifonado") && C(ma) && (String(ma.amb) === da || (ba.caixaSifonada && String(ma.id) === String(ba.caixaSifonada.id))); });
var ka = !!(ba.caixaSifonada && ba.caixaSifonada.id) || ja || ea.some(function (ma) { return /caixa-sifonada|ralo-sifonado/.test(String(ma.famId)); });
if (!ga && !ka) y("inv.caixa_sifonada", fa + ": área molhada sem caixa sifonada (NBR 8160) — o traçado não pôs o desconector do cômodo (" + ea.map(function (ma) { return ma.famId; }).join(", ") + ")", ea.map(function (ma) { return ma.id; }));
var la = ia.some(function (ma) { return ma && ma.op === "trecho" && ma.sistema === "ventilacao"; }) || z.some(function (ma) { return ma.sistema === "ventilacao" && String(ma.amb) === da; }) || !!(ba.ventilacao && ba.ventilacao.coluna)
|| z.some(function (ma) { return ma.sistema === "ventilacao" && c(ba.ventMantida).indexOf(String(ma.id)) >= 0; });
if ((ha || ka) && !la) y("inv.ventilacao", fa + ": sem ramal/coluna de ventilação (NBR 8160 4.3) — " + (ha ? "a bacia" : "a caixa sifonada") + " ficaria sem ventilação", ea.map(function (ma) { return ma.id; }));
});
var D = null; try { var E = x && (x.arvoreEsgoto || (x._int && x._int.arvoreEsgoto)); D = E ? E(s, t) : null; } catch (ba) { D = null; }
if (!D) y("inv.esgoto_sem_conferencia", "não consegui conferir se o esgoto é árvore (HidAmbiente/HidGrafo não carregou)", []);
var F = r.novos || null;
function G(ba) { return !F || !!F[String(ba)] || !!F[String(ba).replace(/(#\d+|b)$/, "")]; }
function H(ba) { return !D.G || !D.G.nos[ba] ? true : c(D.G.nos[ba].arestas).some(function (ca) { var da = D.G.arestas[ca]; return da && G(da.trecho); }); }
if (D && !D.ok) {
var I = c(D.divide).filter(H), J = Object.keys(D.restam || {}).filter(H);
if (I.length) y("inv.esgoto_divide", "o esgoto se divide em " + I.length + " nó(s) (" + I.slice(0, 3).join(", ") + "): esgoto só se junta, nunca se divide", []);
if (J.length) y("inv.esgoto_ciclo", "o esgoto tem um ciclo: " + J.length + " nó(s) fora do escoamento", []);
}
z.forEach(function (ba) {
if (ba.sistema !== "esgoto" || ba.vertical || !G(ba.id)) return;
if (ba.inclinacao == null || !isFinite(+ba.inclinacao)) { y("inv.declividade", "trecho de esgoto " + ba.id + " (DN " + ba.dn + ") sem declividade definida (cota de montante = jusante)", [ba.id]); return; }
if (+ba.inclinacao <= 0 || v.abaixoDaMinima("esgoto", ba.dn, ba.inclinacao)) y("inv.declividade", "trecho de esgoto " + ba.id + " (DN " + ba.dn + ") com " + String(Math.round(+ba.inclinacao * 100) / 100).replace(".", ",") + " % — abaixo da mínima de " + String(v.inclinacaoMinima("esgoto", ba.dn)).replace(".", ",") + " % (NBR 8160)", [ba.id]);
});
var K = c(s.familias).filter(function (ba) { return e.test(String(ba.famId)); });
var L = {}; c(r.aparelhos).forEach(function (ba) { L[String(ba)] = 1; });
var M = null; if (t) { try { M = v.rede(s, t); } catch (ba) { M = null; } }
if (M) c(M.conectoresLivres).forEach(function (ba) { if (ba.sistema === "agua_fria" && L[String(ba.famInst)]) y("inv.af_ponto_sem_tubo", "ponto de água fria de " + ba.famInst + " sem tubo", [ba.famInst]); });
if (K.length && w && t) {
if (M) {
var N = null; try { N = w.montar(M, s, ["agua_fria"]); } catch (ba) { N = null; }
if (N) {
var O = {}; K.forEach(function (ba) { O[String(ba.id)] = 1; });
var P = {}; N.ordemN.forEach(function (ba) { P[ba] = []; });
N.ordemA.forEach(function (ba) { var ca = N.arestas[ba]; P[ca.a].push(ca.b); P[ca.b].push(ca.a); });
var Q = {}, R = N.ordemN.filter(function (ba) { var ca = N.nos[ba].aparelho; return ca && O[String(ca.famInst)] && /^saida\d*$/.test(String(ca.cid)); });
R.forEach(function (ba) { Q[ba] = 1; });
var S = {}; N.ordemN.forEach(function (ba) { var ca = N.nos[ba].aparelho; if (ca && !O[String(ca.famInst)]) (S[String(ca.famInst)] = S[String(ca.famInst)] || []).push(ba); });
while (R.length) {
var T = R.shift(), U = N.nos[T].aparelho, V = U && !O[String(U.famInst)] ? S[String(U.famInst)] : [];
P[T].concat(V || []).forEach(function (ba) { if (!Q[ba]) { Q[ba] = 1; R.push(ba); } });
}
var W = {};
N.ordemN.forEach(function (ba) { var ca = N.nos[ba].aparelho; if (ca && L[String(ca.famInst)] && !O[String(ca.famInst)] && !Q[ba]) W[String(ca.famInst)] = 1; });
Object.keys(W).forEach(function (ba) { y("inv.af_sem_caixa", "o ponto de água fria de " + ba + " não está ligado à caixa d'água (" + Object.keys(O).join(", ") + "): falta trecho entre a saída da caixa e o ponto — a pressão não pode ser calculada", [ba]); });
}
}
}
var X = c(s.familias).filter(function (ba) { return L[String(ba.id)] && /bacia/.test(String(ba.famId)); });
if (X.length) {
var Y = b("HidNormas", "./hidnormas.js"), Z = null;
try { var _ = Y && Y.consulta ? Y.consulta("es8160.ventilacao_regras", { parametro: "ventilador_predio_terreo_dn" }, "valor") : null; Z = _ && _.ok ? +_.valor : null; } catch (ba) { Z = null; }
if (Z == null || !isFinite(Z)) y("inv.ventilador_primario", "não consegui ler a regra do ventilador primário no HidNormas", []);
else if (!z.some(function (ba) { return ba.sistema === "ventilacao" && +ba.dn >= Z && m(s, ba); }) && !(o(s).length <= 1 && q.ventiladorTerreo(s)))
y("inv.ventilador_primario", "edificação com bacia sem ventilador primário DN " + Z + " ligado ao coletor ou ao tubo de queda (NBR 8160 4.3.11 pede o ventilador; o DN é o padrão do traçado automático)" + (z.some(function (ba) { return ba.sistema === "ventilacao" && +ba.dn >= Z; }) ? " — há ventilação DN " + Z + ", mas solta do esgoto" : ""), X.map(function (ba) { return ba.id; }));
}
var $ = b("HidConflito", "./hidconflito.js"), aa = null; try { aa = $ && $.entreTubos ? $.entreTubos(s, { novos: F, avaliarFam: t, rede: M }) : null; } catch (ba) { aa = null; }
if (!aa) y("inv.choque_sem_conferencia", "não consegui conferir se algum tubo do traçado atravessa outro (HidConflito não carregou): confira no 3D", []);
else aa.forEach(function (ba) { y("inv.choque", l(ba.a) + " atravessa " + l(ba.b) + " em (" + j(ba.x) + "; " + j(ba.y) + "; " + j(ba.z) + ") m: não achei passagem livre ali (faltam " + j(-ba.folga * 100) + " cm)", [ba.a.id, ba.b.id]); });
return { ok: !u.length, falhas: u };
}
function j(r) { return (Math.round(r * 100) / 100).toFixed(2).replace(".", ","); }
var k = { esgoto: "esgoto", agua_fria: "água fria", agua_quente: "água quente", ventilacao: "ventilação", pluvial: "pluvial", gas: "gás", dreno: "dreno" };
function l(r) { return "o tubo " + r.id + " (" + (k[r.sistema] || String(r.sistema || "").replace(/_/g, " ")) + " DN " + r.dn + ")"; }
function m(r, s) {
var t = b("BimInst", "./biminst.js"), u = (t && t.TOL) || 0.02;
function v(x, y, z) {
var A = z.x - y.x, B = z.y - y.y, C = z.z - y.z, D = A * A + B * B + C * C, E = D > 0 ? ((x.x - y.x) * A + (x.y - y.y) * B + (x.z - y.z) * C) / D : 0;
E = Math.max(0, Math.min(1, E)); var F = y.x + A * E - x.x, G = y.y + B * E - x.y, H = y.z + C * E - x.z; return Math.sqrt(F * F + G * G + H * H);
}
var w = c(r && r.instalacoes && r.instalacoes.trechos).filter(function (x) { return x && x.sistema === "esgoto" && x.p1 && x.p2; });
return !!s && !!s.p1 && !!s.p2 && [s.p1, s.p2].some(function (x) { return w.some(function (y) { return v(x, y.p1, y.p2) <= u; }); });
}
function n(r) {
var s = b("BimInst", "./biminst.js"), t = (s && s.TOL) || 0.02, u = c(r && r.instalacoes && r.instalacoes.trechos).filter(function (C) { return C && C.sistema === "ventilacao" && C.p1 && C.p2; });
if (!u.length) return null;
var v = b("HidAmbiente", "./hidambiente.js"), w = b("HidNormas", "./hidnormas.js"), x = null;
try { x = v && v._int && v._int.topoVentilacao ? v._int.topoVentilacao(r, 0, { y: 0, origem: "" }, { terminal: function (C, D) { var E = w && w.consulta ? w.consulta("es8160.terminal_ventilacao", { parametro: C }, "valor", D) : null; return E && E.ok ? +E.valor : null; } }) : null; } catch (C) { x = null; }
if (!x || !isFinite(x.y)) return null;
function y(C, D) { return Math.abs(C.x - D.x) <= t && Math.abs(C.y - D.y) <= t && Math.abs(C.z - D.z) <= t; }
function z(C, D) { return y(C.p1, D.p1) || y(C.p1, D.p2) || y(C.p2, D.p1) || y(C.p2, D.p2); }
var A = null, B = {};
u.forEach(function (C, D) {
if (B[D] || !m(r, C)) return;
var E = [D], F = C; B[D] = 1;
while (E.length) {
var G = u[E.shift()]; if (Math.max(G.p1.y, G.p2.y) > Math.max(F.p1.y, F.p2.y)) F = G;
u.forEach(function (I, J) { if (!B[J] && z(G, I)) { B[J] = 1; E.push(J); } });
}
var H = Math.max(F.p1.y, F.p2.y); if (H >= x.y - t && (!A || H > A.topo)) A = { id: F.id, dn: +F.dn || 0, topo: H, minimo: x.y };
});
return A;
}
function o(r) {
var s = c(r && r.caixas).filter(function (x) { return x && x.tipo === "parede" && isFinite(+x.cy) && isFinite(+x.altura); });
var t = Math.max.apply(null, [0].concat(s.map(function (x) { return +x.altura; })));
var u = s.filter(function (x) { return +x.altura >= t / 2; }).map(function (x) { return +x.cy - +x.altura / 2; }).sort(function (x, y) { return x - y; });
var v = []; u.forEach(function (x) { if (!v.length || x - v[v.length - 1] >= d) v.push(x); });
var w = c(r && r.familias).filter(function (x) { return /^hid-/.test(String(x.famId)) && !e.test(String(x.famId)) && !f.test(String(x.famId)); }).map(function (x) { return +x.y || 0; });
return v.filter(function (x, y) { return y === 0 || w.some(function (z) { return z >= x - d / 2 && z < x + d; }); });
}
function p(r, s) {
var t = {}; c(s).forEach(function (x) { t[String(x && x.id != null ? x.id : x)] = 1; });
var u = c(r && r.familias).filter(function (x) { return /^hid-bacia/.test(String(x.famId)) && t[String(x.id)]; });
if (!u.length) return false;
var v = o(r); if (v.length > 1) return false;
var w = v.length ? v[0] : 0;
return u.every(function (x) { var y = +x.y || 0; return y >= w - d / 2 && y < w + d; });
}
var q = { validar: i, terreoComBacia: p, ligadoAoEsgoto: m, ventiladorTerreo: n, pisos: o };
a.HidTracoInv = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
