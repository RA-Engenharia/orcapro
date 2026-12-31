/*RA:4f4dace235f5cb982b2183e07e745fa3:79af5da01f887bc9632e95fa275f54c0*/
(function (a) {
"use strict";
function b(T, U) { if (a[T]) return a[T]; if (typeof require === "function") { try { return require(U); } catch (V) {} } return null; }
function c() { return b("InfEixoUI", "./infeixoui.js"); }
function d() { return b("InfEixo", "./infeixo.js"); }
function e() { return b("InfViaSecao", "./infviasecao.js"); }
function f() { return b("InfViaCorredor", "./infviacorredor.js"); }
function g() { return b("InfViaInterseccao", "./infviainterseccao.js"); }
function h() { return b("InfFamilias", "./inffamilias.js"); }
function i() { return b("InfViaOrc", "./infviaorc.js"); }
function j() { return b("BimTerreno", "./bimterreno.js"); }
function k(T) { return Array.isArray(T) ? T : []; }
function l(T) { return T == null ? "" : String(T); }
function m(T) { return typeof T === "number" && isFinite(T); }
function n(T, U) { if (T == null || T === "") return U; var V = Number(String(T).replace(",", ".")); return isFinite(V) ? V : U; }
function o(T) { return Math.round(T * 1e4) / 1e4; }
function p(T) { return Number(T) < 0 ? -1 : 1; }
var q = 256 * 1024;
var r = ["infSecaoTipo", "infSecaoTipoApagar", "infCorredor", "infCorredorApagar", "infIntersecao", "infIntersecaoApagar", "infFamiliaVia", "infFamiliaViaApagar", "infPavimento", "infPavimentoApagar"];
var s = { boca_lobo: "Boca de lobo", pv: "Poço de visita", rampa: "Rampa de acessibilidade" };
function t(T) { return !!T && typeof T.op === "string" && r.indexOf(T.op) >= 0; }
function u(T) { return !!T && typeof T.op === "string" && /^inf[A-Z]/.test(T.op); }
function v(T) {
T = T || {}; if (T.id == null || T.eixoId == null || !l(T.tipoPadrao)) return null;
var U = T.talude || {};
return { op: "infCorredor", id: String(T.id), nome: l(T.nome).slice(0, 80), eixoId: String(T.eixoId), tipoPadrao: l(T.tipoPadrao), passo: n(T.passo, 0) > 0 ? n(T.passo, 0) : undefined,
talude: { ativo: U.ativo !== false, corteH: n(U.corteH, 1), aterroH: n(U.aterroH, 1.5), bAlturaH: n(U.bAlturaH, 0), bLargura: n(U.bLargura, 0) }, fh: n(T.fh, null),
regioes: k(T.regioes).slice(0, 50).map(function (V) { return { s0: o(n(V && V.s0, 0)), s1: o(n(V && V.s1, 0)), tipo: l(V && V.tipo), transicao: Math.max(0, o(n(V && V.transicao, 0))) }; }) };
}
function w(T) {
T = T || {}; if (T.id == null || T.corredorA == null || T.corredorB == null || String(T.corredorA) === String(T.corredorB)) return null;
var U = n(T.raio, null), V = { op: "infIntersecao", id: String(T.id), tipo: T.tipo === "T" ? "T" : "cruz", corredorA: String(T.corredorA), corredorB: String(T.corredorB) };
if (U != null && U > 0) V.raio = o(U);
if (T.lado != null && T.lado !== "") V.lado = p(T.lado);
return V;
}
function x(T) {
T = T || {}; if (T.id == null || T.corredorId == null || !s[T.familia] || !m(n(T.s, NaN))) return null;
var U = { op: "infFamiliaVia", id: String(T.id), familia: T.familia, corredorId: String(T.corredorId), s: o(n(T.s, 0)), lado: p(T.lado) };
if (T.familia === "boca_lobo") { U.tipoBL = T.tipoBL === "BLG" ? "BLG" : "BLS"; U.h = Math.min(1.5, Math.max(0.5, n(T.h, 1))); }
if (T.familia === "pv") U.D = [40, 60, 80, 100, 120, 150].indexOf(n(T.D, 80)) >= 0 ? n(T.D, 80) : 80;
if (T.familia === "rampa") { U.largura = Math.max(0.9, n(T.largura, 1.5)); U.direcional = T.direcional === true; }
return U;
}
function y(T, U, V) { return { op: T, id: String(U || ("ap" + Date.now().toString(36))), alvo: String(V) }; }
function z(T, U) {
if (U > 12) return false;
if (Array.isArray(T)) { for (var V = 0; V < T.length; V++) { if (Array.isArray(T[V])) return false; if (T[V] && typeof T[V] === "object" && !z(T[V], U + 1)) return false; } return true; }
if (T && typeof T === "object") { var W; for (W in T) { if (Array.isArray(T[W]) ? !z(T[W], U + 1) : (T[W] && typeof T[W] === "object" && !z(T[W], U + 1))) return false; } }
return true;
}
function A(T) { return T == null || m(T); }
function B(T) {
if (!t(T)) return undefined;
var U; try { U = JSON.stringify(T).length; } catch (_) { return false; }
if (U > q || !z(T, 0)) return false;
if (T.id == null) return false;
if (/Apagar$/.test(T.op)) return T.alvo != null;
var V = e(), W;
if (T.op === "infSecaoTipo") {
if (!Array.isArray(T.lado) || !T.lado.length || T.lado.length > 30) return false;
for (W = 0; W < T.lado.length; W++) {
var X = T.lado[W]; if (!X || typeof X !== "object" || (V && !V.TIPOS[X.tipo])) return false;
if (!A(X.largura) || !A(X.caimento) || !A(X.altura) || !A(X.faixaServico) || !A(X.faixaLivre) || !A(X.faixaAcesso)) return false;
if (m(X.largura) && (X.largura < 0 || X.largura > 60)) return false;
}
if (T.ladoE != null && (!Array.isArray(T.ladoE) || T.ladoE.length > 30)) return false;
if (!Array.isArray(T.camadas) || T.camadas.length > 20) return false;
for (W = 0; W < T.camadas.length; W++) { if (!T.camadas[W] || !m(T.camadas[W].espessura) || T.camadas[W].espessura < 0) return false; }
if (T.camadasCalcada != null && (!Array.isArray(T.camadasCalcada) || T.camadasCalcada.length > 20)) return false;
return true;
}
if (T.op === "infCorredor") {
if (T.eixoId == null || !l(T.tipoPadrao)) return false;
if (T.passo != null && !(m(T.passo) && T.passo > 0 && T.passo <= 200)) return false;
if (T.regioes != null) { if (!Array.isArray(T.regioes) || T.regioes.length > 50) return false; for (W = 0; W < T.regioes.length; W++) { var Y = T.regioes[W]; if (!Y || !m(Y.s0) || !m(Y.s1) || !(Y.s1 > Y.s0) || !l(Y.tipo)) return false; } }
if (T.talude != null) { var Z = T.talude; if (typeof Z !== "object" || !A(Z.corteH) || !A(Z.aterroH) || (m(Z.corteH) && Z.corteH <= 0) || (m(Z.aterroH) && Z.aterroH <= 0)) return false; }
return T.fh == null || m(T.fh);
}
if (T.op === "infIntersecao") {
if (T.tipo !== "T" && T.tipo !== "cruz") return false;
if (T.corredorA == null || T.corredorB == null || String(T.corredorA) === String(T.corredorB)) return false;
if (T.raio != null && !(m(T.raio) && T.raio >= 0.5 && T.raio <= 100)) return false;
return T.lado == null || T.lado === 1 || T.lado === -1;
}
if (T.op === "infPavimento") {
if (T.metodo !== "flexivel" && T.metodo !== "intertravado" && T.metodo !== "permeavel") return false;
if (!Array.isArray(T.camadas) || !T.camadas.length || T.camadas.length > 20) return false;
for (W = 0; W < T.camadas.length; W++) { if (!T.camadas[W] || !m(T.camadas[W].espessura) || T.camadas[W].espessura < 0 || T.camadas[W].espessura > 3) return false; }
if (T.entrada != null && (typeof T.entrada !== "object" || Array.isArray(T.entrada))) return false;
if (T.densidadeCBUQ != null && !(m(T.densidadeCBUQ) && T.densidadeCBUQ > 0 && T.densidadeCBUQ < 10)) return false;
return T.alvo == null || (typeof T.alvo === "object" && (T.alvo.corredores == null || Array.isArray(T.alvo.corredores)));
}
if (T.op === "infFamiliaVia") {
if (!s[T.familia] || T.corredorId == null || !m(T.s) || !(T.lado === 1 || T.lado === -1)) return false;
if (T.h != null && !(m(T.h) && T.h >= 0.3 && T.h <= 3)) return false;
if (T.D != null && !m(T.D)) return false;
return T.largura == null || (m(T.largura) && T.largura >= 0.5 && T.largura <= 10);
}
return false;
}
function C(T, U) {
var V = {}, W = [];
k(T).forEach(function (Y) {
if (!Y || typeof Y.op !== "string") return;
if (Y.op === U && Y.id != null) { if (!V[Y.id]) W.push(String(Y.id)); V[Y.id] = Y; }
else if (Y.op === U + "Apagar" && Y.alvo != null) { delete V[Y.alvo]; W = W.filter(function (Z) { return Z !== String(Y.alvo); }); }
});
var X = {}; return W.filter(function (Y) { if (X[Y] || !V[Y]) return false; X[Y] = 1; return true; }).map(function (Y) { return V[Y]; });
}
function D(T) {
return { secoes: C(T, "infSecaoTipo"), corredores: C(T, "infCorredor"), intersecoes: C(T, "infIntersecao"), familias: C(T, "infFamiliaVia"), pavimentos: C(T, "infPavimento") };
}
function E(T, U) {
var V = null, W = 1e18;
k(T && T.estacoes).forEach(function (X) { if (X.ok && X.perfil) { var Y = Math.abs(X.s - U); if (Y < W) { W = Y; V = X; } } });
return V;
}
function F(T, U) { var V = null; T.perfil.trechos.forEach(function (W) { if (W.cls === "meio_fio" && W.lado === U && W.sinal > 0 && !V) V = W; }); return V; }
function G(T, U) {
var V = h(), W = { id: T.id, op: T, ok: false, grupos: [], medidas: null, pendencias: [], avisos: [], chaves: [], pegada: null };
var X = E(U, T.s);
if (!V || !X) { W.motivo = "Sem seção calculada perto da estaca " + T.s + " (o corredor não tem essa estaca ou o greide falta)."; return W; }
var Y = [X.nn[1], -X.nn[0]], Z = T.lado, _ = [X.nn[0] * Z, X.nn[1] * Z];
W.x = X.x; W.z = X.z; W.s = X.s;
try {
if (T.familia === "pv") {
var $ = V.pocoVisita({ D: T.D || 80, centro: [X.x, X.z], y: X.cotaEixo });
W.grupos = $.grupos; W.medidas = $.medidas; W.pendencias = $.pendencias || []; W.chaves = $.chaves || []; W.ok = true; W.pos = [X.x, X.z];
return W;
}
var aa = F(X, Z);
if (!aa) { W.motivo = "A seção-tipo não tem meio-fio deste lado."; return W; }
var ba = Z > 0 ? aa.off0 : aa.off1, ca = Z > 0 ? aa.y0 : aa.y1, da = X.x + X.nn[0] * ba, ea = X.z + X.nn[1] * ba;
W.pos = [da, ea];
if (T.familia === "boca_lobo") {
var fa = V.bocaDeLobo({ ponto: [da, ea], yRua: ca, tang: Y, fora: _, tipo: T.tipoBL, h: T.h });
W.grupos = fa.grupos; W.medidas = fa.medidas; W.pendencias = fa.pendencias || []; W.chaves = fa.chaves || []; W.pegada = fa.recorte; W.ok = true;
if (T.tipoBL !== "BLG") W.rebaixo = { lado: Z, s: X.s, largura: V.BOCA_LOBO.abertura, altura: 0, rampa: 0.03 };
} else {
var ga = Math.abs(aa.y1 - aa.y0) || 0.15, ha = V.rampaAcessibilidade({ ponto: [da, ea], yRua: ca, tang: Y, fora: _, altura: ga, largura: T.largura, direcional: T.direcional });
W.grupos = ha.grupos; W.medidas = ha.medidas; W.pendencias = ha.pendencias || []; W.avisos = ha.avisos || []; W.ok = true;
W.chaves = [{ chave: "piso_tatil", unidade: "m2", quantidade: ha.medidas && ha.medidas.alerta ? ha.medidas.alerta.area : 0 }];
W.rebaixo = { lado: Z, s: X.s, largura: T.largura || 1.5, altura: 0.015, rampa: ha.medidas.abaAoLongoDoMeioFio || 0.3 };
var ia = T.largura / 2, ja = ha.medidas.comprimento, ka = ha.medidas.abaAoLongoDoMeioFio || 0;
W.pegada = [[da + Y[0] * (-ia - ka) , ea + Y[1] * (-ia - ka)], [da + Y[0] * (ia + ka), ea + Y[1] * (ia + ka)], [da + Y[0] * (ia + ka) + _[0] * ja, ea + Y[1] * (ia + ka) + _[1] * ja], [da + Y[0] * (-ia - ka) + _[0] * ja, ea + Y[1] * (-ia - ka) + _[1] * ja]];
}
} catch (la) { W.ok = false; W.motivo = "Falha ao montar a família: " + (la && la.message ? la.message : la); }
return W;
}
function H(T, U) {
var V = { ok: true, tipos: {}, corredores: [], intersecoes: [], familias: [], pavimentos: [], recortes: {}, avisos: [], pendencias: [], resumo: null };
var W = e(), X = f(), Y = g(), Z = c(), _ = j(); if (!W || !X || !Z) { V.ok = false; V.avisos.push("Os motores das vias não carregaram."); return V; }
var $ = D(T);
var aa = W.biblioteca(); Object.keys(aa).forEach(function (ea) { V.tipos[ea] = aa[ea]; });
$.secoes.forEach(function (ea) { var fa = W.normalizar(ea); V.tipos[fa.id] = fa; });
V.pavimentos = $.pavimentos;
var ba = {}; Z.eixosDasOps(T).forEach(function (ea) { ba[ea.eixo.id] = ea; });
var ca = {};
$.corredores.forEach(function (ea) {
var fa = ba[ea.eixoId];
if (!fa) { V.avisos.push("Corredor " + (ea.nome || ea.id) + ": o eixo " + ea.eixoId + " não existe (apagado?)."); return; }
if (!V.tipos[ea.tipoPadrao]) { V.avisos.push("Corredor " + (ea.nome || ea.id) + ": seção-tipo '" + ea.tipoPadrao + "' não existe."); return; }
var ga; try { ga = Z.dadosDe(fa, U); } catch (ha) { V.avisos.push("Corredor " + (ea.nome || ea.id) + ": " + (ha && ha.message ? ha.message : ha)); return; }
if (!ga.A.ok || !ga.G || !ga.G.ok) { V.avisos.push("Corredor " + (ea.nome || ea.id) + ": " + (!ga.A.ok ? (ga.A.motivo || "eixo inválido") : "falta o greide do eixo (aba Perfil e greide)") + "."); return; }
ca[ea.id] = { op: ea, dado: ga, ext: { aberturas: [], estacoesExtras: [], cortes: [], sIni: null, sFim: null }, tipos: {} };
});
$.intersecoes.forEach(function (ea) {
var fa = ca[ea.corredorA], ga = ca[ea.corredorB], ha = { id: ea.id, op: ea, ok: false, plano: null, M: null, avisos: [], pendencias: [] };
V.intersecoes.push(ha);
if (!fa || !ga) { ha.motivo = "Interseção: o corredor " + (!fa ? ea.corredorA : ea.corredorB) + " não existe ou não está calculado."; V.avisos.push(ha.motivo); return; }
var ia; try { ia = Y.planejar({ tipo: ea.tipo, A1: fa.dado.A, A2: ga.dado.A, raio: ea.raio, lado: ea.lado, tipoA: V.tipos[fa.op.tipoPadrao], tipoB: V.tipos[ga.op.tipoPadrao] }); } catch (ka) { ia = { ok: false, motivo: ka && ka.message ? ka.message : String(ka) }; }
ha.plano = ia; if (!ia.ok) { ha.motivo = ia.motivo || "Não foi possível planejar a interseção."; V.avisos.push("Interseção " + ea.id + ": " + ha.motivo); return; }
ia.principal.aberturas.forEach(function (ka) { fa.ext.aberturas.push(ka); }); ia.principal.estacoesExtras.forEach(function (ka) { fa.ext.estacoesExtras.push(ka); });
var ja = ia.secundaria; ja.estacoesExtras.forEach(function (ka) { ga.ext.estacoesExtras.push(ka); });
if (ja.sIni != null) ga.ext.sIni = ga.ext.sIni == null ? ja.sIni : Math.max(ga.ext.sIni, ja.sIni);
if (ja.sFim != null) ga.ext.sFim = ga.ext.sFim == null ? ja.sFim : Math.min(ga.ext.sFim, ja.sFim);
ja.cortes.forEach(function (ka) { ga.ext.cortes.push(ka); });
ia.avisos.forEach(function (ka) { ha.avisos.push(ka); }); ia.pendencias.forEach(function (ka) { ha.pendencias.push(ka); });
});
Object.keys(ca).forEach(function (ea) {
var fa = ca[ea], ga = fa.op, ha = fa.dado, ia = {};
ia[ga.tipoPadrao] = V.tipos[ga.tipoPadrao]; k(ga.regioes).forEach(function (ma) { if (V.tipos[ma.tipo]) ia[ma.tipo] = V.tipos[ma.tipo]; });
var ja = { A: ha.A, G: ha.G, tipos: ia, tipoPadrao: ga.tipoPadrao, passo: ga.passo, talude: ga.talude, fh: ga.fh != null ? ga.fh : ha.eixo.fh, regioes: ga.regioes,
super: ha.eixo.secao && ha.eixo.secao.super, superelevMax: ha.eixo.secao && ha.eixo.secao.superelevMax, aberturas: fa.ext.aberturas, estacoesExtras: fa.ext.estacoesExtras, cortes: fa.ext.cortes };
if (fa.ext.sIni != null) ja.sIni = fa.ext.sIni; if (fa.ext.sFim != null) ja.sFim = fa.ext.sFim;
var ka; try { ka = X.calcular(ja, ha.S); } catch (ma) { ka = { ok: false, motivo: ma && ma.message ? ma.message : String(ma), avisos: [], pendencias: [], estacoes: [] }; }
var la = { id: ea, op: ga, nome: ga.nome || ("Corredor " + ea), dado: ha, R: ka, S: ha.S, topoId: ha.topoId, ok: !!ka.ok, motivo: ka.motivo || "" };
V.corredores.push(la);
if (!ka.ok) V.avisos.push("Corredor " + la.nome + ": " + (ka.motivo || "falhou"));
else { k(ka.avisos).forEach(function (ma) { if (V.avisos.indexOf(ma) < 0) V.avisos.push(ma); }); k(ka.pendencias).forEach(function (ma) { if (V.pendencias.indexOf(ma) < 0) V.pendencias.push(ma); }); }
fa.item = la;
});
V.intersecoes.forEach(function (ea) {
if (!ea.plano || !ea.plano.ok) return;
var fa = ca[ea.op.corredorA], ga = ca[ea.op.corredorB]; if (!fa || !ga || !fa.item || !ga.item || !fa.item.ok || !ga.item.ok) { ea.motivo = "Corredor da interseção sem cálculo."; return; }
var ha = fa.item.S, ia;
try { ia = Y.montar(ea.plano, fa.item.R, ga.item.R, { cota: function (ja, ka) { return ha && _ ? _.cota(ha, ja, ka) : null; } }); } catch (ja) { ia = { ok: false, motivo: ja && ja.message ? ja.message : String(ja), grupos: [], pegadas: [], avisos: [], pendencias: [], quant: null }; }
ea.M = ia; ea.ok = !!ia.ok; if (!ia.ok) { ea.motivo = ia.motivo || "A esquina não foi montada."; V.avisos.push("Interseção " + ea.id + ": " + ea.motivo); }
else { k(ia.avisos).forEach(function (ja) { if (ea.avisos.indexOf(ja) < 0) ea.avisos.push(ja); }); k(ia.pendencias).forEach(function (ja) { if (ea.pendencias.indexOf(ja) < 0) ea.pendencias.push(ja); }); }
ea.pendencias.forEach(function (ja) { if (V.pendencias.indexOf(ja) < 0) V.pendencias.push(ja); });
ea.avisos.forEach(function (ja) { if (V.avisos.indexOf(ja) < 0) V.avisos.push(ja); });
});
$.familias.forEach(function (ea) {
var fa = ca[ea.corredorId], ga;
if (!fa || !fa.item || !fa.item.ok) { ga = { id: ea.id, op: ea, ok: false, grupos: [], pendencias: [], motivo: "O corredor " + ea.corredorId + " não existe ou não está calculado." }; }
else ga = G(ea, fa.item.R);
V.familias.push(ga);
if (!ga.ok) V.avisos.push((s[ea.familia] || "Família") + " " + ea.id + ": " + ga.motivo);
else k(ga.pendencias).forEach(function (ha) { if (V.pendencias.indexOf(ha) < 0) V.pendencias.push(ha); });
});
var da = {};
V.corredores.forEach(function (ea) { if (ea.ok && ea.S && ea.S.ok) { var fa = String(ea.topoId); (da[fa] = da[fa] || { S: ea.S, Rs: [], extras: [] }).Rs.push(ea.R); } });
V.intersecoes.forEach(function (ea) { if (ea.ok && ea.M) { var fa = ca[ea.op.corredorA]; if (fa && fa.item && fa.item.S) { var ga = da[String(fa.item.topoId)]; if (ga) k(ea.M.pegadas).forEach(function (ha) { ga.extras.push(ha); }); } } });
V.familias.forEach(function (ea) { if (ea.ok && ea.pegada) { var fa = ca[ea.op.corredorId]; if (fa && fa.item) { var ga = da[String(fa.item.topoId)]; if (ga) ga.extras.push(ea.pegada); } } });
Object.keys(da).forEach(function (ea) { var fa = da[ea]; try { V.recortes[ea] = X.recorteTerreno(fa.S, fa.Rs, fa.extras); } catch (ga) { V.avisos.push("Recorte do terreno: " + (ga && ga.message ? ga.message : ga)); } });
V.resumo = I(V);
return V;
}
function I(T) {
var U = { comprimento: 0, corte: 0, aterro: 0, revestimento: 0, calcada: 0, meioFioM: 0, sarjetaM: 0, taludeArea: 0, pisoTatilM2: 0, nBocas: 0, nPvs: 0, nRampas: 0, areaEsquinas: 0 };
k(T.corredores).forEach(function (V) {
if (!V.ok) return; var W = V.R.totais || {};
U.comprimento += W.comprimento || 0; U.corte += V.R.volCorte || 0; U.aterro += V.R.volAterro || 0; U.revestimento += W.revestimento || 0; U.calcada += W.calcada || 0; U.meioFioM += W.meioFioM || 0; U.sarjetaM += W.sarjetaM || 0; U.taludeArea += W.taludeArea || 0;
});
k(T.intersecoes).forEach(function (V) {
if (!V.ok || !V.M || !V.M.quant) return; var W = V.M.quant;
U.meioFioM += W.meioFioM; U.sarjetaM += W.sarjetaM; U.calcada += W.calcadaM2; U.revestimento += W.revestimentoM2; U.pisoTatilM2 += W.pisoTatilM2; U.nRampas += W.nRampas;
k(V.M.lados).forEach(function (X) { U.areaEsquinas += X.areaPavimento || 0; });
});
k(T.familias).forEach(function (V) {
if (!V.ok) return;
if (V.op.familia === "boca_lobo") U.nBocas++; else if (V.op.familia === "pv") U.nPvs++;
else { U.nRampas++; U.pisoTatilM2 += V.medidas && V.medidas.alerta ? V.medidas.alerta.area : 0; }
});
Object.keys(U).forEach(function (V) { U[V] = o(U[V]); });
return U;
}
function J(T, U) {
var V = i(); if (!V || !T) return [];
var W = { camadas: {}, camadasCalcada: {}, meioFioM: 0, sarjetaM: 0, calcada: 0, revestimento: 0, taludeArea: 0 }, X = 0, Y = 0, Z = 0, _ = false;
function $(ka, la) {
Object.keys(la || {}).forEach(function (ma) {
var na = la[ma], oa = ma, pa = 1;
while (ka[oa] && (ka[oa].material !== na.material || Math.abs(n(ka[oa].espessura, 0) - n(na.espessura, 0)) > 1e-9)) { pa++; oa = ma + "~" + pa; }
if (!ka[oa]) ka[oa] = { volume: 0, material: na.material, nome: na.nome, espessura: na.espessura };
ka[oa].volume += na.volume;
});
}
k(T.corredores).forEach(function (ka) {
if (!ka.ok || !ka.R.totais) return; var la = ka.R.totais; _ = true;
W.meioFioM += la.meioFioM || 0; W.sarjetaM += la.sarjetaM || 0; W.calcada += la.calcada || 0; W.revestimento += la.revestimento || 0; W.taludeArea += la.taludeArea || 0;
$(W.camadas, la.camadas); $(W.camadasCalcada, la.camadasCalcada); X += ka.R.volCorte || 0; Y += ka.R.volAterro || 0;
});
k(T.intersecoes).forEach(function (ka) {
if (!ka.ok || !ka.M || !ka.M.quant) return; var la = ka.M.quant;
W.meioFioM += la.meioFioM; W.sarjetaM += la.sarjetaM; W.calcada += la.calcadaM2; W.revestimento += la.revestimentoM2; Z += la.pisoTatilM2;
$(W.camadas, la.camadas); $(W.camadasCalcada, la.camadasCalcada);
});
var aa = [], ba = [];
k(T.familias).forEach(function (ka) {
if (!ka.ok) return;
if (ka.op.familia === "boca_lobo") aa.push({ profundidade_m: ka.op.h == null ? 1 : ka.op.h, quantidade: 1 });
else if (ka.op.familia === "pv") ba.push({ altura_m: ka.medidas && ka.medidas.H ? ka.medidas.H : 1.3, quantidade: 1 });
else if (ka.medidas && ka.medidas.alerta) Z += ka.medidas.alerta.area;
});
if (!_ && !aa.length && !ba.length) return [];
var ca = null, da = "";
k(T.pavimentos).forEach(function (ka) { if (ka.densidadeCBUQ > 0) ca = ka.densidadeCBUQ; if (ka.revestimentoTipo === "tsd") da = "tratamento superficial betuminoso"; });
var ea = {};
k(T.pavimentos).forEach(function (ka) { k(ka.alvo && ka.alvo.corredores).forEach(function (la) { ea[String(la)] = ka.densidadeCBUQ > 0 ? ka.densidadeCBUQ : 0; }); });
var fa = V.BETUMINOSO, ga = { t: 0, volComDens: 0, volSemDens: 0, material: null, densidades: {} };
function ha(ka, la) { if (!ka || !fa.test(String(ka.material))) return; var ma = n(ka.volume, 0); ga.material = ga.material || ka.material; if (la > 0) { ga.t += ma * la; ga.volComDens += ma; ga.densidades[la] = (ga.densidades[la] || 0) + ma; } else ga.volSemDens += ma; }
k(T.corredores).forEach(function (ka) { if (ka.ok && ka.R && ka.R.totais) ha(ka.R.totais.camadas && ka.R.totais.camadas.rev, ea[String(ka.id)] || 0); });
k(T.intersecoes).forEach(function (ka) { if (ka.ok && ka.M && ka.M.quant) ha(ka.M.quant.camadas && ka.M.quant.camadas.rev, ea[String(ka.op && ka.op.corredorA)] || 0); });
var ia = {}; k(T.pavimentos).forEach(function (ka) { k(ka.sobrelarguraPendente).forEach(function (la) { ia[String(la)] = 1; }); });
var ja = V.linhas({ totais: W, volCorte: X, volAterro: Y }, { bocasLobo: aa, pvs: ba, pisoTatilM2: Z, densidadeCBUQ: ca, cbuq: ga, sobrelarguraPendente: Object.keys(ia), tipoRevestimento: da, pavimentado: k(T.pavimentos).length > 0 });
return U ? V.comCandidatos(ja, U) : ja;
}
var K = { sig: null, res: null };
function L(T) {
var U = T && T.terreno, V = ""; if (!U) return "";
k(U.topos).forEach(function (W) { V += "|" + W.id + ":" + k(W.pontos).length + ":" + (W.volume == null ? "" : W.volume) + ":" + (W.areaSuperficie == null ? "" : W.areaSuperficie); });
return V;
}
function M(T, U) {
var V = ""; k(T).forEach(function (W) { if (u(W)) V += JSON.stringify(W) + "\n"; });
return V ? V + L(U) : "";
}
function N(T, U) {
var V = M(T, U); if (!V) return null;
if (K.sig === V && K.res) return K.res;
var W = H(T, U); K = { sig: V, res: W }; return W;
}
function O() { K = { sig: null, res: null }; }
function P(T, U) {
var V = T && T.infVias && T.infVias.ops; if (!V || !V.length) return [];
var W = N(V, T); if (!W || !W.corredores.length) return [];
return J(W, U);
}
var Q = {
nome: "infViaOps",
valida: B,
aplicar: function (T, U) {
if (!u(T) || T.id == null) return false;
if (U) { (U.__infOps = U.__infOps || []).push(T); }
return t(T) && B(T) === true;
},
fim: function (T, U) {
if (!T || !U || !T.__infOps || !T.__infOps.length) return;
try { Object.defineProperty(U, "infVias", { value: { ops: T.__infOps }, enumerable: false, configurable: true, writable: true }); } catch (V) {}
}
};
function R() {
var T = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (V) { return null; } })() : null);
if (!T || !T.estender) return false;
T.estender(Q);
var U = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (V) { return null; } })() : null);
if (U && U.registrar) U.registrar();
return true;
}
R();
var S = { VERSAO: 1, OPS: r, FAMILIAS: s, opCorredor: v, opIntersecao: w, opFamiliaVia: x, opApagar: y, valida: B, dasOps: D, ultimas: C,
resolver: H, obter: N, limparCache: O, resumir: I, linhasOrc: J, linhasOrcDe: P, colocar: G, estacaoPerto: E, registrar: R, ehVia: t };
a.InfViaOps = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
