/*RA:de86ee767b178c01390bb2f2ceeb6c72:8a578e8950a85389d0a4ac69d2c95df4*/
(function (a) {
"use strict";
function b(T, U) {
if (a[T]) return a[T];
if (typeof require === "function") { try { return require(U); } catch (V) {} }
return null;
}
function c(T) { return Array.isArray(T) ? T : []; }
function d(T, U) { var V = Number(T); return T !== null && T !== "" && isFinite(V) ? V : U; }
function e() { return b("HidHidraulica", "./hidhidraulica.js"); }
function f() { return b("BimInst", "./biminst.js"); }
function g() { return b("HidGrafo", "./hidgrafo.js"); }
function h() { return b("HidNormas", "./hidnormas.js"); }
function i() { return b("HidPerda", "./hidperda.js"); }
function j(T) { return T == null ? "—" : String(Math.round(T * 100) / 100).replace(".", ","); }
function k(T) { return T == null ? "—" : String(Math.round(T * 1000) / 1000).replace(".", ","); }
var l = 1000;
var m = 1000;
var n = 1000;
var o = 1e9;
var p = 0.60;
var q = 0.01;
var r = 0.01;
var s = { "ra-bacia": "bacia_caixa_acoplada", "ra-lavatorio": "lavatorio", "ra-chuveiro": "chuveiro",
"hid-misturador-embutir": "chuveiro",
"hid-caixa-descarga-embutida": "bacia_caixa_acoplada" };
var t = { bacia: "bacia_caixa_acoplada", lavatorio: "lavatorio", pia: "pia_cozinha", tanque: "tanque", mictorio: "mictorio", chuveiro: "chuveiro" };
var u = { "hid-bacia-convencional": "bacia_valvula" };
var v = { ducha_higienica: { tabela: "chuveiro", texto: "ducha higiênica: adotadas a vazão e o peso da linha do chuveiro da tabela de aparelhos da norma (a fonte vai junto, no ponto) — a tabela não tem a ducha e o fabricante não informa a vazão; decisão RA de 19/12/2026, substituir pela ficha do fabricante quando houver (entrada.pontosExtraAF)" } };
function w(T, U, V) {
var W = x(T), X = W && W.aparelhoPrograma;
if (!X && T === "hid-ducha-higienica") X = "ducha_higienica";
if (!X) X = B(T, U, V);
return X && v[X] ? { nome: X, tabela: v[X].tabela, texto: v[X].texto } : null;
}
function x(T) {
var U = b("HidFamilias", "./hidfamilias.js");
try { return U && U.porId ? U.porId(T) : null; } catch (V) { return null; }
}
var y = { "hid-torneira": 1, "hid-misturador": 1 };
var z = [[/m[aá]quina/i, "maquina_lavar_roupa"], [/banheira/i, "banheira"], [/tanque|lavanderia/i, "tanque"], [/cozinha|\bpia\b/i, "pia_cozinha"], [/chuveiro/i, "chuveiro"],
[/higi[eê]nica/i, "ducha_higienica"], [/jardim|lavagem|limpeza/i, "torneira_jardim"], [/lavat[oó]rio|cuba/i, "lavatorio"], [/bid[eê]/i, "bide"]];
function A(T) { for (var U = 0; U < z.length; U++) if (z[U][0].test(T)) return z[U][1]; return null; }
function B(T, U, V) {
if (!y[T]) return null;
var W = V != null ? A(String(V)) : null; if (W) return W;
var X = U != null ? x(T) : null, Y = X ? c(X.tipos).filter(function (_) { return _.id === U; })[0] : null, Z = Y ? String(Y.nome || "") : "";
if (!Z || /boia/i.test(Z)) return null;
return A(Z) || (/torneira longa/i.test(Z) ? "torneira_jardim" : null);
}
function C(T, U, V) {
var W = B(T, U, V); if (W) return v[W] ? null : W;
if (s[T]) return s[T];
var X = b("HidBiblioteca", "./biminstbiblioteca.js");
if (X && X.ehEscritorio(T)) return X.aparelho(T);
var Y = x(T);
if (Y && Y.aparelhoPrograma) return u[T] || t[Y.aparelhoPrograma] || null;
return G(T) || D(T, U, V);
}
function D(T, U, V) {
var W = a.BIM, X = x(T), Y = (X && X.mob) || null;
if (!Y && W && W.familiaBase) { try { Y = W.familiaBase(T) || null; } catch (Z) { Y = null; } }
return Y && Y !== T ? C(Y, U, V) : null;
}
var E = { bacia_caixa_acoplada: 1, bacia_valvula: 1, lavatorio: 1, chuveiro: 1, pia_cozinha: 1, tanque: 1, banheira: 1 };
var F = null;
function G(T) {
if (!F) {
F = {};
var U = b("HidKitDados", "./hidkitdados.js"), V = (U && U.kits) || {};
Object.keys(V).forEach(function (X) {
var Y = (V[X] && V[X].aparelhoNorma) || X;
if (!E[Y]) return;
c(V[X] && V[X].familias).forEach(function (Z) { if (F[Z] == null) F[Z] = Y; });
});
}
if (F[T]) return F[T];
var W = String(T == null ? "" : T);
if (/^ra-/.test(W)) {
if (/(^|-)(ilha)(-|$)/.test(W) && /(^|-)(coz|cozinha)(-|$)/.test(W)) return "pia_cozinha";
if (/(hidromassagem|banheira)/.test(W)) return "banheira";
if (/(bancada|gabinete|cuba)/.test(W) && /(banho|banheiro|wc)/.test(W)) return "lavatorio";
}
return null;
}
function H(T, U) {
var V = b("HidMistFam", "./hidmistfam.js"), W = V && V.modelo ? V.modelo(U) : null, X = {}; Object.keys(T).forEach(function (Y) { X[Y] = T[Y]; });
X.registros = !!W && W.forma <= 3; X.dnRegistro = W ? d(W.dn, T.dn) : T.dn; X.pmin_kpa = W ? d(W.pmin, 0) : 0;
X.fonte = W ? { doc: "Catálogo Geral Docol, pág. " + W.pag + " (" + W.codigo + ")", tipo: "catálogo do fabricante" } : null; return X;
}
function I(T) {
var U = b("HidPrograma", "./hidprograma.js");
var V = b("HidBiblioteca", "./biminstbiblioteca.js");
if (V && V.ehEscritorio(T)) return V.grupo(T);
if (s[T]) return U && U.grupo ? U.grupo(s[T]) : s[T];
var W = x(T);
return W && W.aparelhoPrograma ? W.aparelhoPrograma : null;
}
var J = { "ra-caixa-dagua": { saida: "alimentacao", entrada: "chegada" }, "hid-caixa-dagua": { saida: "alimentacao", entrada: "chegada" }, "hid-reservatorio-tanque": { saida: "alimentacao", entrada: "chegada" } };
var K = {
pesos: function (T, U, V) {
var W = U.consulta("af.pesos.coeficiente", null, "valor", V);
if (!W.ok) return { ok: false, passos: ["pendente: " + W.motivo] };
var X = d(W.valor, 0) * Math.sqrt(T.somaPesos), Y = Math.max(X, T.maxVazao);
var Z = ["Q = C·√ΣP = " + k(d(W.valor, 0)) + " × √" + j(T.somaPesos) + " = " + k(X) + " L/s"];
if (Y > X) Z.push("Q ≥ maior vazão de um aparelho a jusante (" + k(T.maxVazao) + " L/s) → Q = " + k(Y) + " L/s");
return { ok: true, q: Y, passos: Z };
},
consumo_maximo: function (T) {
return { ok: true, q: T.somaVazao, passos: ["Q = ΣQ (consumo máximo possível) = " + k(T.somaVazao) + " L/s"] };
}
};
function L(T, U, V, W) {
var X = h().consulta(U, V, W);
if (!X.ok) return null;
return T.consulta(U, V, W);
}
function M(T, U, V, W, X, Y) {
T.push({ id: "af-" + T.length, sistema: U, gravidade: V, texto: W, elementos: X || [], corrigir: Y || null });
}
function N(T, U) {
var V = b("HidBarrilete", "./hidbarrilete.js"), W = V && V.GEO_BAR ? V.GEO_BAR.nivelGrupo : 0.30;
if (U.some(function (_) { return Math.abs(T.nos[_].y - T.nos[U[0]].y) > W + 1e-9; })) return false;
var X = {}, Y = [U[0]]; X[U[0]] = 1;
for (var Z = 0; Z < Y.length; Z++) T.nos[Y[Z]].arestas.forEach(function (_) { var $ = T.outro(T.arestas[_], Y[Z]); if (!X[$]) { X[$] = 1; Y.push($); } });
return U.every(function (_) { return X[_]; });
}
function O(T, U, V, W) {
U = U || {};
var X = T.ordemN, Y = null;
if (U.conector) X.forEach(function (aa) { var ba = T.nos[aa]; if (!Y && ba.aparelho && ba.aparelho.conector === U.conector) Y = aa; });
else if (U.ponto) {
var Z = f().TOL, _ = Infinity;
X.forEach(function (aa) { var ba = T.nos[aa], ca = ba.x - U.ponto.x, da = ba.y - U.ponto.y, ea = ba.z - U.ponto.z, fa = Math.sqrt(ca * ca + da * da + ea * ea); if (fa <= Z && fa < _) { _ = fa; Y = aa; } });
} else {
var $ = X.filter(function (aa) { var ba = T.nos[aa].aparelho; return ba && J[ba.famId] && J[ba.famId][ba.cid] === "alimentacao"; });
if ($.length === 1) Y = $[0];
else if ($.length > 1 && N(T, $)) {
Y = $.slice().sort(function (aa, ba) { return String(T.nos[aa].aparelho.famInst) < String(T.nos[ba].aparelho.famInst) ? -1 : 1; })[0];
M(V, W || "agua_fria", "info", "reservatórios interligados (" + $.map(function (aa) { return T.nos[aa].aparelho.famInst; }).join(", ") + "): mesmo nível d'água, barrilete comum — a rede é calculada a partir de " + T.nos[Y].aparelho.famInst + " com todas as colunas; o volume útil é a soma", $.map(function (aa) { return T.nos[aa].aparelho.famInst; }), null);
}
else if ($.length > 1) M(V, W || "agua_fria", "erro", "há " + $.length + " reservatórios ligados à rede de água fria: diga qual alimenta (entrada.alimentacao.conector)", $.map(function (aa) { return T.nos[aa].aparelho.famInst; }), { texto: "escolher o reservatório de alimentação" });
}
return Y;
}
function P(T, U, V, W) {
W = W || {};
var X = W.sistema || "agua_fria", Y = W.nome || "água fria";
var Z = e(), _ = f(), $ = g();
T = T || {}; U = U || h().contexto();
var aa = T.opcoes || {}, ba = T.modelo || {}, ca = ba.estado || {};
V = V || _.rede(ca, ba.avaliarFam);
var da = aa.metodoVazao || "pesos", ea = aa.formulaPerda || "auto";
var fa = W.temperatura_C != null ? W.temperatura_C : (aa.temperatura_C == null ? Z.T_PADRAO_C : aa.temperatura_C), ga = W.temperatura_C != null || aa.temperatura_C != null;
var ha = Z.agua(fa);
var ia = {}; c(aa.travados).forEach(function (oc) { ia[oc] = 1; });
var ja = { status: "ok", metodoVazao: da, formulaPerda: ea, temperatura_C: ha.T,
fluido: { rho: ha.rho, nu: ha.nu, fonte: ha.fonte }, alimentacao: null,
trechos: [], pontos: [], pontoCritico: null, verificacoes: [], avisos: [], premissas: [], ops: [], opsDesfazer: [] };
function ka(oc, pc) { if (!ja.premissas.some(function (qc) { return qc.item === oc; })) ja.premissas.push({ item: oc, valor: pc, origem: "padrao_motor" }); }
var la = $.montar(V, ca, [X]);
if (!la.ordemA.length) { ja.status = "vazio"; return ja; }
if (ha.foraDaTabela) M(ja.avisos, X, "aviso", "temperatura " + ha.T + " °C fora da tabela de propriedades da água (0–100 °C): extrapolada", []);
var ma = K[da];
if (!ma) { U.pendencia("opcoes.metodoVazao", "método de vazão \"" + da + "\" desconhecido (" + Object.keys(K).join(", ") + ")", Y); ja.status = "pendente"; return ja; }
var na = (W.alimentacao !== undefined ? W.alimentacao : T.alimentacao) || {}, oa = O(la, na, ja.avisos, X);
if (!oa) {
U.pendencia("entrada.alimentacao", "a rede de " + Y + " não tem ponto de partida: ligue a saída de um reservatório ou informe entrada.alimentacao", Y);
M(ja.avisos, X, "erro", "rede de " + Y + " sem alimentação: nenhum reservatório ligado nem ponto informado", [], { texto: "ligar a saída do reservatório à rede ou informar o ponto de alimentação" });
ja.status = "pendente"; return ja;
}
var pa = la.nos[oa], qa = na.tipo === "rede_publica" || na.tipo === "pressao";
var ra, sa = null;
if (qa && d(na.carga_m, null) != null) ra = d(na.carga_m, 0);
else if (qa) {
if (d(na.pressao_kpa, null) == null && d(na.pressaoPremissa_kpa, null) != null) {
na = JSON.parse(JSON.stringify(na)); na.pressao_kpa = d(na.pressaoPremissa_kpa, 0);
M(ja.avisos, X, "aviso", "pressão da rede pública não informada: adotada a premissa de " + j(na.pressao_kpa) + " kPa (" + (na.pressaoPremissaFonte || "premissa de projeto") + ") — confirmar com a concessionária", [], { texto: "informar a pressão disponível fornecida pela concessionária" });
if (typeof ka === "function") ka("pressão disponível da rede pública", j(na.pressao_kpa) + " kPa — " + (na.pressaoPremissaFonte || "premissa de projeto") + "; confirmar com a concessionária");
}
if (d(na.pressao_kpa, null) == null) { U.pendencia(na.chavePressao || "entrada.alimentacao.pressao_kpa", na.motivoSemPressao || "pressão disponível da rede pública não informada", Y); ja.status = "pendente"; return ja; }
ra = pa.y + Z.kpaParaM(d(na.pressao_kpa, 0), ha.rho);
} else if (d(na.nivelAgua, null) != null) ra = d(na.nivelAgua, 0);
else if (na.nivelMinimoNaSaida) { ra = pa.y; sa = "nível d'água mínimo na cota da saída do reservatório (premissa de projeto: a caixa pode esvaziar até a saída)"; ka("nível d'água mínimo", "cota da saída do reservatório (" + j(pa.y) + " m): a caixa pode esvaziar até a saída quando falta água da rede pública; sem folga por boia"); }
else { ra = pa.y; sa = na.motivoSemNivel || "nível d'água mínimo não informado: considerado na cota da saída do reservatório (o mais desfavorável)"; M(ja.avisos, X, "aviso", sa, pa.aparelho ? [pa.aparelho.famInst] : [], { texto: "informar o nível d'água mínimo do reservatório (entrada.alimentacao.nivelAgua)" }); }
var ta = null, ua = null;
if (!qa && na.motivoSemNivelMax) M(ja.avisos, X, "aviso", na.motivoSemNivelMax, pa.aparelho ? [pa.aparelho.famInst] : [], { texto: "corrigir o nível d'água máximo do reservatório" });
if (qa && d(na.cargaEstatica_m, null) != null) { ta = d(na.cargaEstatica_m, 0); ua = na.origemCargaEstatica || "carga estática informada"; }
else if (qa && na.tipo === "pressao") { ta = null; }
else if (qa) { ta = ra; ua = "pressão disponível da rede pública"; }
else if (d(na.nivelAguaMax, null) != null) { ta = d(na.nivelAguaMax, 0); ua = "nível máximo informado"; }
else if (d(na.nivelAgua, null) != null && d(na.alturaUtil, null) != null) { ta = d(na.nivelAgua, 0) + d(na.alturaUtil, 0); ua = "nível mínimo + altura útil informada"; }
else {
var va = pa.aparelho ? c(ca.familias).filter(function (oc) { return oc.id === pa.aparelho.famInst; })[0] : null, wa = null;
if (va && typeof ba.avaliarFam === "function") { try { wa = ba.avaliarFam(va.famId, va.tipoId, va.inst); } catch (oc) { wa = null; } }
var xa = wa && wa.valores ? d(wa.valores.Altura, null) : null, ya = va ? d(va.inst && va.inst.y != null ? va.inst.y : va.y, null) : null;
if (xa != null && ya != null) {
ta = ya + xa; ua = "topo do reservatório da família (cota " + j(ta) + " m)";
ka("nível d'água máximo (estática)", "topo do reservatório " + va.id + " = " + j(ta) + " m — informe o nível do extravasor (entrada.alimentacao.nivelAguaMax)");
}
}
ja.alimentacao = { no: oa, tipo: qa ? (na.tipo === "pressao" ? "pressao" : "rede_publica") : "reservatorio", cota: pa.y, nivelAgua: qa ? null : ra, nivelAguaMax: qa ? null : ta, origemNivelMax: ua, pressao_kpa: qa && na.tipo !== "pressao" ? d(na.pressao_kpa, null) : null, carga_m: ra, aviso: sa,
famInst: pa.aparelho ? pa.aparelho.famInst : null };
var za = {}, Aa = {}, Ba = [oa], Ca = {}, Da = {};
Ca[oa] = 1; Aa[oa] = [];
for (var Ea = 0; Ea < Ba.length; Ea++) {
var Fa = Ba[Ea];
la.nos[Fa].arestas.forEach(function (oc) {
if (oc === za[Fa]) return;
var pc = la.arestas[oc], qc = la.outro(pc, Fa);
if (Ca[qc]) { if (!Da[oc] && za[qc] !== oc) { Da[oc] = 1; } return; }
Ca[qc] = 1; za[qc] = oc; Aa[qc] = []; Aa[Fa].push(oc); pc.de = Fa; pc.para = qc; Ba.push(qc);
});
}
Object.keys(Da).forEach(function (oc) {
var pc = la.arestas[oc];
M(ja.avisos, X, "aviso", "o trecho " + (pc.trecho || pc.acessorio) + " fecha um anel na rede de " + Y + ": rede em malha não é calculada nesta fase (o trecho fica sem dimensionar)", [pc.trecho || pc.acessorio], { texto: "abrir o anel (rede ramificada) ou dimensionar o trecho à mão" });
});
la.ordemA.forEach(function (oc) {
var pc = la.arestas[oc];
if (pc.tipo === "acessorio" && pc.conexao === "valvula_retencao" && pc.de && pc.noFaceE && pc.para === pc.noFaceE)
M(ja.avisos, X, "aviso", "válvula de retenção instalada ao contrário (" + pc.acessorio + "): o escoamento chega pela face de SAÍDA — gire a válvula (a seta aponta para o consumo)", [pc.acessorio]);
});
var Ga = la.ordemA.filter(function (oc) { return !la.arestas[oc].de && !Da[oc]; });
if (Ga.length) M(ja.avisos, X, "aviso", Ga.length + " trecho(s) de " + Y + " sem ligação com a alimentação: não foram calculados", Ga.map(function (oc) { return la.arestas[oc].trecho || la.arestas[oc].acessorio; }), { texto: "ligar os trechos à rede alimentada" });
var Ha = b("HidPressao", "./hidpressao.js"), Ia = {};
Ba.forEach(function (oc) { if (oc === oa) Ia[oc] = 0; Aa[oc].forEach(function (pc) { var qc = la.arestas[pc]; Ia[qc.para] = (Ia[oc] || 0) + (qc.tipo === "bomba" && qc.equipamento && qc.equipamento.papel === "bomba" && qc.de === qc.equipamento.entrada && Ha ? d(Ha.ganhoMax(qc.equipamento.famId), 0) : 0); }); });
var Ja = T.aparelhos || {}, Ka = {};
Ba.forEach(function (oc) {
var pc = la.nos[oc];
if (oc === oa) return;
if (!pc.aparelho) {
if (pc.arestas.length === 1 && !pc.peca) M(ja.avisos, X, "info", "ponta de tubo sem aparelho (" + j(pc.x) + "; " + j(pc.y) + "; " + j(pc.z) + "): não consome", [la.arestas[pc.arestas[0]].trecho], null);
return;
}
var qc = pc.aparelho, rc = J[qc.famId] && J[qc.famId][qc.cid];
if (rc === "alimentacao" && la.nos[oa].aparelho && J[la.nos[oa].aparelho.famId] && N(la, [oa, oc])) { M(ja.avisos, X, "info", "a saída do reservatório " + qc.famInst + " está ligada ao barrilete comum com " + la.nos[oa].aparelho.famInst + " (mesmo nível d'água): fonte irmã, não é ponto de consumo", [qc.famInst], null); return; }
if (rc) { M(ja.avisos, X, "aviso", "a " + (rc === "chegada" ? "entrada (boia)" : "saída") + " do reservatório " + qc.famInst + " está no meio da rede alimentada por outro ponto: confira o esquema", [qc.famInst], null); return; }
var sc = Ja[qc.famInst] || C(qc.famId, qc.tipoId, qc.uso);
var tc = W.pontosExtra ? W.pontosExtra[qc.famInst] : null;
var uc = (!sc && !tc && !W.aparelho) ? w(qc.famId, qc.tipoId, qc.uso) : null;
if (uc) {
sc = uc.tabela;
if (!ja.premissas.some(function (Ec) { return Ec.item === "Vazão e peso da ducha higiênica"; })) ja.premissas.push({ item: "Vazão e peso da ducha higiênica", valor: uc.texto, origem: "criterio_projetista" });
}
var vc = { no: oc, famInst: qc.famInst, famId: qc.famId, conector: qc.conector, aparelho: uc ? uc.nome : sc, cota: pc.y, vazao_ls: null, peso: null, pressaoMinima_kpa: null, dnMin: null,
pressaoDinamica_kpa: null, pressaoEstatica_kpa: null, ok: null, eta: null, status: "pendente", fontePmin: null };
if (uc) { vc.adotadoComo = uc.tabela; vc.premissa = uc.texto; }
if (tc) { vc.aparelho = sc = tc.aparelho || sc || "ponto"; vc.extra = true; }
if (y[qc.famId] && sc && !Ja[qc.famInst] && !tc && !ja.premissas.some(function (Ec) { return Ec.item === "Vazão e peso das torneiras e misturadores avulsos"; }))
ja.premissas.push({ item: "Vazão e peso das torneiras e misturadores avulsos", valor: "linha da tabela de aparelhos pelo uso escrito na peça (campo Uso) ou no nome do produto; nome com dois usos conta pelo de maior vazão (tanque/máquina = máquina de lavar) e torneira de parede sem uso escrito conta como torneira de lavagem em geral", origem: "criterio_projetista" });
if (!sc) U.pendencia("entrada.aparelhos[" + qc.famInst + "]", y[qc.famId] ? "o produto de " + qc.famInst + " não diz para que serve: escreva o Uso em Propriedades (jardim, tanque, máquina de lavar, pia de cozinha, lavatório, chuveiro, banheira ou bidê) e o cálculo usa a vazão da norma"
: "a família " + (qc.famId || "?") + " não tem aparelho de norma associado (vazão e peso)", Y);
else {
var wc = tc ? { ok: d(tc.vazao_ls, null) != null, valor: tc.vazao_ls } : (W.aparelho ? W.aparelho(U, sc, "vazao_ls", "ponto " + qc.famInst) : U.consulta("af.aparelhos", { aparelho: sc }, "vazao_ls", "ponto " + qc.famInst));
if (wc.ok) vc.vazao_ls = d(wc.valor, null);
vc.fonteVazao = wc.ok ? (wc.fonte || (tc ? tc.fonte : null)) : null;
if (da === "pesos") { var xc = tc ? { ok: d(tc.peso, null) != null, valor: tc.peso } : (W.aparelho ? W.aparelho(U, sc, "peso", "ponto " + qc.famInst) : U.consulta("af.aparelhos", { aparelho: sc }, "peso", "ponto " + qc.famInst)); if (xc.ok) vc.peso = d(xc.valor, null); }
var yc = uc ? uc.nome : sc;
var zc = U.consulta("af.pressao.dinamica_minima_ponto", null, "valor", "ponto " + qc.famInst);
var Ac = tc && d(tc.pressaoMin_kpa, null) != null ? { ok: true, valor: d(tc.pressaoMin_kpa, 0), fonte: tc.fontePressao || tc.fonte || null } : (W.aparelho ? null : L(U, "af.aparelhos", { aparelho: yc }, "pressao_min_kpa"));
var Bc = !W.aparelho && aa.pressaoMinimaPontos && aa.pressaoMinimaPontos[qc.famInst];
Bc = Bc && d(Bc.kpa, null) != null ? { ok: true, valor: d(Bc.kpa, 0), fonte: Bc.fonte || "ficha do fabricante" } : null;
var Cc = [zc, Ac, Bc].filter(function (Ec) { return Ec && Ec.ok; }).sort(function (Ec, Fc) { return d(Fc.valor, 0) - d(Ec.valor, 0); });
if (Cc.length) { vc.pminGeral = d(Cc[0].valor, null); vc.fonteGeral = Cc[0].fonte; vc.pressaoMinima_kpa = vc.pminGeral; vc.fontePmin = vc.fonteGeral; }
vc.temPminPeca = !W.semPminPeca && h().linhas("af.aparelhos.pressao_min", { aparelho: yc }).length > 0;
var Dc = W.semDnMin ? null : (L(U, "af.aparelhos.dn_min", { aparelho: yc }, "dn_min") || L(U, "af.aparelhos", { aparelho: yc }, "dn_min"));
if (Dc) vc.dnMin = d(Dc.valor, null);
}
if (la.misturas && la.misturas[qc.famInst] && sc) vc.mistura = H(la.misturas[qc.famInst], qc.tipoId);
Ka[oc] = vc; ja.pontos.push(vc);
});
var La = {};
for (var Ma = Ba.length - 1; Ma >= 0; Ma--) {
var Na = Ba[Ma], Oa = Ka[Na];
var Pa = { somaPesos: 0, somaVazao: 0, maxVazao: 0, nPontos: 0, pend: false };
if (Oa) {
Pa.nPontos = 1;
if (Oa.vazao_ls == null || (da === "pesos" && Oa.peso == null)) Pa.pend = true;
else { Pa.somaVazao = Oa.vazao_ls; Pa.maxVazao = Oa.vazao_ls; Pa.somaPesos = da === "pesos" ? Oa.peso : 0; }
}
Aa[Na].forEach(function (oc) { var pc = La[la.arestas[oc].para]; Pa.somaPesos += pc.somaPesos; Pa.somaVazao += pc.somaVazao; Pa.maxVazao = Math.max(Pa.maxVazao, pc.maxVazao); Pa.nPontos += pc.nPontos; Pa.pend = Pa.pend || pc.pend; });
La[Na] = Pa;
}
var Qa = {};
Ba.forEach(function (oc) {
Aa[oc].forEach(function (pc) {
var qc = la.arestas[pc], rc = La[qc.para], sc = { e: qc, q: null, passosQ: [], pend: [], dn: qc.tipo === "acessorio" ? null : qc.dn, travado: !!(qc.trecho != null && (ia[qc.trecho] || (Ha && Ha.travado && Ha.travado(qc.trecho)))) || !!(aa.conferencia && qc.acessorio != null && ia[qc.acessorio]) };
if (rc.nPontos === 0) { sc.q = 0; sc.passosQ.push("sem aparelho a jusante: Q = 0"); }
else if (rc.pend) { sc.pend.push("vazão/peso de aparelho a jusante"); sc.passosQ.push("pendente: falta vazão ou peso de aparelho a jusante"); }
else { var tc = ma(rc, U, "trecho " + (qc.trecho || qc.acessorio)); if (tc.ok) sc.q = tc.q; else sc.pend.push("método de vazão"); sc.passosQ = tc.passos; }
sc.somaPesos = rc.somaPesos; sc.somaVazao = rc.somaVazao;
Qa[pc] = sc;
});
});
var Ra = U.consulta("af.velocidade.maxima", null, "valor", Y + " — velocidade");
var Sa = Ra.ok ? d(Ra.valor, null) : null;
function Ta(oc, pc, qc) {
var rc = h().consulta("af.velocidade.maxima_por_dn", { material: oc, dn: pc }, "v_max");
var sc = rc.ok ? d(U.consulta("af.velocidade.maxima_por_dn", { material: oc, dn: pc }, "v_max", qc).valor, null) : null;
if (sc != null && Sa != null) return { v: Math.min(sc, Sa), fonte: sc < Sa ? rc.fonte : Ra.fonte };
if (sc != null) return { v: sc, fonte: rc.fonte };
return { v: Sa, fonte: Ra.ok ? Ra.fonte : null };
}
function Ua(oc) { var pc = _.MATERIAIS[oc]; return pc ? pc.dns.slice().sort(function (qc, rc) { return qc - rc; }) : []; }
function Va(oc, pc, qc) {
if (W.di) return W.di(oc, pc, qc, false);
var rc = h().consulta("materiais.diametro_interno", { material: oc, dn: pc }, "di_mm");
if (!rc.ok) return null;
U.consulta("materiais.diametro_interno", { material: oc, dn: pc }, "di_mm", qc);
return d(rc.valor, null) / m;
}
var Wa = b("HidBarrilete", "./hidbarrilete.js");
function Xa(oc) { var pc = Wa && Wa.dnMinimoDe && oc && oc.trecho != null ? Wa.dnMinimoDe(oc.trecho) : null; return pc != null ? pc : 0; }
function Ya(oc) {
var pc = i(), qc = 0, rc = null; if (!pc || !pc.dnMinimoComK) return 0;
(Aa[oc.para] || []).forEach(function (tc) {
var uc = Qa[tc] && Qa[tc].e; if (!uc || uc.tipo !== "acessorio" || uc.material !== oc.material) return;
var vc = pc.dnMinimoComK(uc.material, uc.conexao); if (vc != null && vc > qc) { qc = vc; rc = uc.conexao; }
});
var sc = Ka[oc.para]; if (sc && sc.mistura && oc.material === "pvc_soldavel" && d(sc.mistura.dnRegistro, 0) > qc) { qc = d(sc.mistura.dnRegistro, 0); rc = "misturador"; }
return { dn: qc, conexao: rc };
}
Object.keys(Qa).forEach(function (oc) {
var pc = Qa[oc], qc = pc.e;
if (qc.tipo !== "tubo" || pc.travado || pc.q == null) return;
var rc = Ya(qc), sc = Ua(qc.material).filter(function (yc) { return yc >= Xa(qc) && yc >= (rc.dn || 0); }), tc = [], uc = null;
sc.forEach(function (yc) { var zc = Va(qc.material, yc, "trecho " + qc.trecho); if (zc) tc.push({ dn: yc, di: zc }); });
if (!tc.length) {
if (W.di) W.di(qc.material, sc[0], "trecho " + qc.trecho, true);
else U.consulta("materiais.diametro_interno", { material: qc.material, dn: sc[0] }, "di_mm", "trecho " + qc.trecho);
pc.pend.push("diâmetro interno de " + qc.material); return;
}
for (var vc = 0; vc < tc.length && !uc; vc++) {
var wc = pc.q / l / Z.area(tc[vc].di);
var xc = Ta(qc.material, tc[vc].dn, "trecho " + qc.trecho).v;
if (xc == null || wc <= xc) uc = tc[vc].dn;
}
pc.dn = uc || tc[tc.length - 1].dn;
pc.dnsPossiveis = tc.map(function (yc) { return yc.dn; });
if (rc.dn && pc.dn === rc.dn && Ua(qc.material)[0] < rc.dn) ka("DN mínimo do tubo que chega ao " + String(rc.conexao).replace(/_/g, " ") + " de " + qc.material, "DN " + rc.dn + (rc.conexao === "misturador" ? ": a bitola da rosca do corpo" : ": o menor em que o fabricante publica a perda de carga da peça"));
});
var Za = [], _a = {};
(function () {
var oc = {}, pc = {};
Ba.forEach(function (qc) { oc[qc] = za[qc] ? oc[la.arestas[za[qc]].de] + 1 : 0; });
Ba.forEach(function (qc) {
var rc = za[qc], sc = rc && Qa[rc]; if (!sc || sc.e.tipo !== "tubo" || sc.travado || !sc.dnsPossiveis || sc.dn == null) return;
var tc = sc.e.trecho, uc = za[sc.e.de], vc = tc != null && pc[tc] ? pc[tc] : null, wc = false;
while (!vc && uc && Qa[uc] && Qa[uc].e.tipo === "acessorio" && Aa[Qa[uc].e.para].length === 1) { wc = true; uc = za[Qa[uc].e.de]; }
if (!vc && wc && uc && Qa[uc] && Qa[uc].e.tipo === "tubo" && Qa[uc].e.material === sc.e.material && Aa[Qa[uc].e.para].length === 1) vc = _a[uc] || null;
if (vc) { vc.l.push(rc); vc.prof = Math.max(vc.prof, oc[qc]); } else { vc = { l: [rc], prof: oc[qc] }; Za.push(vc); }
_a[rc] = vc; if (tc != null) pc[tc] = vc;
});
})();
function $a() {
var oc = false;
Za.forEach(function (pc) {
var qc = pc.l.reduce(function (rc, sc) { return Math.max(rc, Qa[sc].dn); }, 0);
pc.l.forEach(function (rc) { var sc = Qa[rc]; if (sc.dn < qc && sc.dnsPossiveis.indexOf(qc) >= 0) { sc.dn = qc; oc = true; } });
});
return oc;
}
function ab() {
if (aa.dnNaoAumentaAJusante === false) return;
for (var oc = Ba.length - 1; oc >= 0; oc--) {
var pc = Ba[oc], qc = za[pc]; if (!qc || !Qa[qc]) continue;
var rc = Qa[qc]; if (rc.travado) continue;
Aa[pc].forEach(function (sc) {
var tc = Qa[sc]; if (!tc || tc.dn == null) return;
var uc = tc.dn;
if (rc.e.tipo === "acessorio") { if (rc.dn == null || uc > rc.dn) rc.dn = uc; return; }
if (uc > rc.dn && (rc.dnsPossiveis || []).indexOf(uc) >= 0) rc.dn = uc;
});
}
}
function bb() { do { ab(); } while ($a()); }
bb();
Object.keys(Qa).forEach(function (oc) { Qa[oc].dn0 = Qa[oc].dn; });
function cb(oc) {
var pc = Qa[oc].dn, qc = _a[oc], rc = qc ? qc.l.filter(function (sc) { return sc === oc || Qa[sc].dn === pc; }) : [oc];
rc.forEach(function (sc) { var tc = Qa[sc], uc = tc.dnsPossiveis[tc.dnsPossiveis.indexOf(tc.dn) + 1]; if (uc == null) return; tc.dn = uc; tc.aumentado = (tc.aumentado || 0) + 1; });
}
var db = U.consulta("af.pressao.dinamica_minima_rede", null, "valor", Y + " — rede");
var eb = U.consulta("af.pressao.estatica_maxima", null, "valor", Y + " — estática");
var fb = i().criar(U, ha, ea, ka);
function gb(oc) { return fb.formulaMat(oc); }
function hb(oc, pc, qc, rc, sc) { return fb.distribuida(oc, pc, qc, rc, sc); }
function ib(oc, pc, qc, rc, sc, tc, uc, vc) { return fb.local(oc, pc, qc, rc, sc, tc, uc, vc); }
var jb = 0.02, kb = c(ca.instalacoes && ca.instalacoes.ramosMortos).filter(function (oc) { return oc.sistema === X; });
var lb = [];
c(ca.instalacoes && ca.instalacoes.trechos).forEach(function (oc) {
if (!oc || oc.sistema !== X) return;
[["pecaIni", oc.p1], ["pecaFim", oc.p2]].forEach(function (pc) { if (pc[1] && (oc[pc[0]] === "curva90" || oc[pc[0]] === "curva45")) lb.push({ peca: oc[pc[0]], p: pc[1] }); });
});
function mb(oc, pc, qc) {
var rc = la.nos[oc], sc = rc && lb.filter(function (tc) { return Math.abs(tc.p.x - rc.x) + Math.abs(tc.p.y - rc.y) + Math.abs(tc.p.z - rc.z) <= jb; })[0];
if (!sc) return undefined;
return h().consulta("af.perda.localizada.leq", { material: pc, conexao: sc.peca, dn: qc }, "leq_m").ok || h().consulta("af.perda.localizada.k", { material: pc, conexao: sc.peca }, "k").ok ? sc.peca : undefined;
}
function nb(oc) {
var pc = oc.de, qc = za[pc], rc = [];
rc.extra = [];
if (pc === oa) { if (!qa) rc.push("entrada_normal"); return rc; }
if (!qc) return rc;
var sc = la.arestas[qc];
if (oc.tipo === "acessorio" || sc.tipo === "acessorio" || oc.tipo === "bomba" || sc.tipo === "bomba") return rc;
var tc = Aa[pc], uc = $.dirSaindo(sc, pc), vc = (Qa[qc] && Qa[qc].dn) || sc.dn, wc = Qa[oc.id].dn;
if (tc.length === 1) {
var xc = la.nos[pc], yc = kb.filter(function (Sc) { return Math.abs(Sc.x - xc.x) + Math.abs(Sc.y - xc.y) + Math.abs(Sc.z - xc.z) <= jb; })[0];
if (yc) {
var zc = Math.sqrt(yc.dir.x * yc.dir.x + yc.dir.y * yc.dir.y + yc.dir.z * yc.dir.z) || 1, Ac = { x: yc.dir.x / zc, y: yc.dir.y / zc, z: yc.dir.z / zc }, Bc = $.dirSaindo(oc, pc);
var Cc = $.desvio(uc, Bc), Dc = $.desvio(uc, Ac), Ec = $.desvio(Bc, Ac);
rc.push(Ec < Cc && Ec < Dc ? "te_saida_bilateral" : (Cc <= Dc ? "te_passagem_direta" : "te_saida_lateral")); rc.extra.push({ dnMont: vc });
if (Math.abs(wc - vc) > 0) { rc.push("reducao"); rc.extra.push({ dnMont: vc }); }
return rc;
}
var Fc = [], Gc = _.decidir([{ dir: uc, dn: vc, material: sc.material, aplicacao: sc.aplicacao, vertical: sc.vertical, pecaLinha: lb.length ? mb(pc, oc.material, wc) : undefined },
{ dir: $.dirSaindo(oc, pc), dn: wc, material: oc.material, aplicacao: oc.aplicacao, vertical: oc.vertical }], X, null, Fc);
Gc.forEach(function (Sc) { rc.push(Sc.tipo === "te_reducao" ? "reducao" : Sc.tipo); rc.extra.push({ dnMont: vc }); });
return rc;
}
if (tc.length === 2) {
var Hc = la.arestas[tc[0]], Ic = la.arestas[tc[1]], Jc = $.dirSaindo(Hc, pc), Kc = $.dirSaindo(Ic, pc);
var Lc = $.desvio(uc, Jc), Mc = $.desvio(uc, Kc), Nc = $.desvio(Jc, Kc);
var Oc = Qa[Hc.id].dn, Pc = Qa[Ic.id].dn, Qc = Nc < Lc && Nc < Mc, Rc;
Rc = Qc ? vc < Math.max(Oc, Pc) : Math.min(Oc, Pc) < vc;
if (Qc) rc.push("te_saida_bilateral");
else rc.push((oc.id === Hc.id ? Lc <= Mc : Mc < Lc) ? "te_passagem_direta" : "te_saida_lateral");
rc.extra.push({ dnMont: vc, reducaoCentral: Rc });
if (Math.abs(wc - vc) > 0) { rc.push("reducao"); rc.extra.push({ dnMont: vc, jaNoTe: Rc }); }
return rc;
} else { rc.push("te_saida_lateral"); rc.extra.push({ dnMont: vc }); }
if (Math.abs(wc - vc) > 0) { rc.push("reducao"); rc.extra.push({ dnMont: vc }); }
return rc;
}
var ob, pb;
function qb() {
ob = {}; pb = {};
ob[oa] = ra; pb[oa] = false;
Ba.forEach(function (oc) {
Aa[oc].forEach(function (pc) {
var qc = Qa[pc], rc = qc.e, sc = "trecho " + (rc.trecho || rc.acessorio);
qc.hf = null; qc.conexoes = []; qc.passosH = []; qc.pendH = [];
if (rc.tipo === "bomba") {
var tc = rc.equipamento || {};
var uc = za[oc] && Qa[za[oc]] ? Qa[za[oc]].J : null, vc = tc.papel === "passagem" && Ha && Ha.leqExtra && uc != null ? Ha.leqExtra("uniao", "pvc_soldavel", Qa[za[oc]].dn) : null;
if (vc) { qc.hf = vc.leq_m * uc; qc.ganho = 0; qc.conexoes.push({ tipo: "uniao", leq_m: vc.leq_m, perda_m: qc.hf, fonteFicha: vc.fonte }); qc.passosH.push("união: Leq " + j(vc.leq_m) + " m × J " + k(uc) + " = " + k(qc.hf) + " m (" + vc.fonte.doc.split(" — ")[0] + ", p. " + vc.fonte.pagina + ")"); }
else if (tc.papel !== "bomba" || rc.de !== tc.entrada) { qc.hf = 0; qc.ganho = 0; if (tc.papel === "bomba") qc.passosH.push("bomba percorrida do recalque para a sucção (reserva/retenção): sem ganho, sem vazão"); }
else if (qc.q == null) qc.pendH.push("vazão");
else { var wc = Ha ? Ha.ganho(tc.famId, qc.q) : null; if (!wc || wc.H == null) { qc.pendH.push("vazão fora da curva do pressurizador"); qc.passosH = wc ? wc.passos.slice() : []; } else { qc.hf = -wc.H; qc.ganho = wc.H; qc.Qbomba = wc.Q; qc.passosH = wc.passos.slice(); } }
var xc = pb[oc] || qc.pendH.length > 0; pb[rc.para] = xc;
ob[rc.para] = ob[oc] == null || qc.hf == null ? null : ob[oc] - qc.hf; qc.Hmont = ob[oc]; qc.Hjus = ob[rc.para];
return;
}
if (rc.tipo === "acessorio") { var yc = za[oc] && Qa[za[oc]] ? Qa[za[oc]].dn : null, zc = Aa[rc.para][0] && Qa[Aa[rc.para][0]] ? Qa[Aa[rc.para][0]].dn : null; qc.dn = yc != null ? yc : (zc != null ? zc : rc.dn); }
var Ac = qc.dn != null ? Va(rc.material, qc.dn, sc) : null;
qc.di = Ac;
if (qc.q == null || Ac == null) { qc.pendH.push(Ac == null ? "diâmetro interno" : "vazão"); }
else {
var Bc = rc.tipo === "tubo" ? hb(qc.q, Ac, rc.comprimento, rc.material, sc) : hb(qc.q, Ac, 0, rc.material, sc);
if (!Bc) qc.pendH.push("parâmetro da fórmula " + gb(rc.material));
else {
qc.v = Bc.v; qc.J = Bc.J; qc.hfDist = rc.tipo === "tubo" ? Bc.hf : 0; qc.passosH = Bc.passos.slice(); qc.Re = Bc.Re;
var Cc = rc.tipo === "acessorio" ? [rc.conexao] : nb(rc), Dc = Cc.extra || [], Ec = 0, Fc = true;
var Gc = rc.tipo === "tubo" && la.nos[rc.para] && la.nos[rc.para].aparelho ? la.nos[rc.para].aparelho.pontoAgua : null;
if (Gc && (Gc.material === "pvc_soldavel" || (Gc.tipo === "joelho_bucha" && h().consulta("af.perda.localizada.k", { material: Gc.material, conexao: Gc.tipo }, "k").ok)) && (Gc.tipo === "joelho_bucha" || Gc.tipo === "luva_bucha") && !(Aa[rc.para] && Aa[rc.para].length)) Cc = Cc.concat([Gc.tipo]);
Cc.forEach(function (Ic, Jc) {
var Kc = rc.tipo === "acessorio" && Ha && Ha.leqExtra && !h().consulta("af.perda.localizada.leq", { material: rc.material, conexao: Ic, dn: qc.dn }, "leq_m").ok ? Ha.leqExtra(Ic, rc.material, qc.dn) : null;
var Lc = Ic;
if (!Kc && rc.tipo === "acessorio" && Ic === "registro_esfera" && !h().consulta("af.perda.localizada.leq", { material: rc.material, conexao: Ic, dn: qc.dn }, "leq_m").ok
&& h().consulta("af.perda.localizada.leq", { material: rc.material, conexao: "registro_gaveta", dn: qc.dn }, "leq_m").ok) {
Lc = "registro_gaveta"; ka("registro de esfera DN " + qc.dn + ": comprimento equivalente", "Leq do registro de gaveta da tabela do Tigre adotado — a linha de registro de esfera do fabricante (Schneider/Franklin 2026-09, p. 88) só vai até DN 60");
}
var Mc = Kc ? { tipo: Ic, leq_m: Kc.leq_m, perda_m: Kc.leq_m * Bc.J, fonteFicha: Kc.fonte } : ib(Lc, rc.material, qc.dn, Bc.J, Bc.v, sc, rc.tipo === "acessorio" ? rc.variante : null, Dc[Jc]);
if (Mc && Lc !== Ic) Mc.tipo = Ic;
if (Mc) { qc.conexoes.push(Mc); Ec += Mc.perda_m; if (Kc && Kc.premissa) ka(Kc.premissa.item, Kc.premissa.valor); } else Fc = false;
});
if (!Fc) qc.pendH.push("perda localizada");
qc.hfLoc = Ec; qc.hf = qc.hfDist + Ec;
if (qc.conexoes.length) qc.passosH.push("perdas localizadas: " + qc.conexoes.map(function (Ic) { return Ic.tipo + (Ic.leq_m != null ? " (Leq " + j(Ic.leq_m) + " m)" : " (K " + j(Ic.k) + ")") + " = " + k(Ic.perda_m) + " m"; }).join(" + ") + " = " + k(Ec) + " m");
}
}
var Hc = pb[oc] || qc.pendH.length > 0;
pb[rc.para] = Hc;
ob[rc.para] = (ob[oc] != null && qc.hf != null) ? ob[oc] - qc.hf : null;
qc.Hmont = ob[oc]; qc.Hjus = ob[rc.para];
});
});
}
function rb(oc) { return ob[oc] == null ? null : Z.mParaKpa(ob[oc] - la.nos[oc].y, ha.rho); }
function sb(oc) { return ta == null ? null : Z.mParaKpa(ta + (Ia[oc] || 0) - la.nos[oc].y, ha.rho); }
function tb(oc) { return Z.mParaKpa(ra + (Ia[oc] || 0) - la.nos[oc].y, ha.rho); }
function ub(oc, pc) {
var qc = vb(oc, pc), rc = oc && oc.mistura; if (!rc || qc.v == null || oc.vazao_ls == null) return qc;
var sc = "água misturada de " + oc.famInst, tc = Va(rc.material, rc.dn, sc), uc = rc.desnivel, vc = [], wc, xc, yc, zc = null, Ac = null;
if (tc) { wc = hb(oc.vazao_ls, tc, rc.comprimento, rc.material, sc); if (wc) { uc += wc.hf; zc = wc.J; Ac = wc.v; } } if (!wc) vc.push("tubo");
if (rc.joelhos && wc) { xc = ib("joelho90", rc.material, rc.dn, zc, Ac, sc); if (xc) uc += rc.joelhos * xc.perda_m; else vc.push("joelho"); }
if (rc.registros) {
var Bc = rc.dnRegistro, Cc = h().consulta("materiais.diametro_interno", { material: "pvc_soldavel", dn: Bc }, "di_mm");
if (Cc.ok) { var Dc = hb(oc.vazao_ls, d(Cc.valor, 0) / m, 1, "pvc_soldavel", sc); yc = Dc ? ib("registro_pressao", "pvc_soldavel", Bc, Dc.J, Dc.v, sc) : null; }
if (yc) uc += yc.perda_m; else vc.push("registro");
}
var Ec = qc.v + Z.mParaKpa(uc, ha.rho), Fc = { v: Ec, fonte: qc.fonte, mistura: { ponto_kpa: qc.v, desnivel_m: rc.desnivel, perda_m: uc - rc.desnivel, falta: vc } };
if (rc.pmin_kpa > Ec) { Fc.v = rc.pmin_kpa; Fc.fonte = rc.fonte; Fc.mistura.fabricante = true; }
if (pc) ka("Pressão mínima na entrada do misturador de embutir", "a do ponto de uso mais o desnível até ele, a perda do tubo de água misturada na vazão do ponto e a do registro de pressão da peça (linha do PVC); a mínima do fabricante, se maior" + (vc.length ? ". Sem tabela para: " + vc.join(", ") + " (não somado)" : ""));
return Fc;
}
function vb(oc, pc) {
if (!oc) return { v: null, fonte: null };
var qc = { v: oc.pminGeral == null ? null : oc.pminGeral, fonte: oc.fonteGeral || null };
if (!oc.temPminPeca) return qc;
var rc = za[oc.no], sc = rc && Qa[rc] ? Qa[rc].dn : null, tc = { aparelho: oc.aparelho, dn: sc };
var uc = h().linhas("af.aparelhos.pressao_min", { aparelho: oc.aparelho }).filter(function (zc) { return typeof zc.pressao_min_mca === "number"; });
if (!uc.length) { qc.semLinhaPeca = "sem pressão de serviço numérica da peça: limite geral da norma"; return qc; }
var vc = uc.filter(function (zc) { return d(zc.dn, 0) <= d(sc, 0); }).sort(function (zc, Ac) { return Ac.dn - zc.dn; });
var wc = vc.length ? vc[0] : uc.slice().sort(function (zc, Ac) { return zc.dn - Ac.dn; })[0];
tc = { aparelho: oc.aparelho, dn: wc.dn };
var xc = h().consulta("af.aparelhos.pressao_min", tc, "pressao_min_mca");
if (pc) U.consulta("af.aparelhos.pressao_min", tc, "pressao_min_mca", "ponto " + oc.famInst);
if (wc.dn !== sc) qc.semLinhaPeca = "linha da peça para DE " + wc.dn + " (o sub-ramal é DE " + sc + "; a tabela não tem esse DE)";
var yc = Z.mParaKpa(d(xc.valor, 0), ha.rho);
return qc.v != null && qc.v >= yc ? qc : { v: yc, fonte: xc.fonte, peca: true, mca: d(xc.valor, 0), dnSub: sc, dnLinha: wc.dn, semLinhaPeca: qc.semLinhaPeca };
}
var wb = {};
(function () {
if (qa) return;
function oc(pc) { return (Aa[pc] || []).filter(function (qc) { return La[la.arestas[qc].para] && La[la.arestas[qc].para].nPontos > 0; }); }
oc(oa).forEach(function (pc) {
var qc = oa, rc = 0, sc = false, tc = [], uc = 0, vc = pc;
while (uc++ <= la.ordemA.length) {
var wc = vc != null ? [vc] : oc(qc); vc = null; if (wc.length !== 1) break;
var xc = la.arestas[wc[0]], yc = la.nos[xc.para].y - la.nos[xc.de].y;
if (xc.tipo === "acessorio") { }
else if (xc.vertical && yc < 0) sc = true;
else if (!sc && !xc.vertical && Math.abs(la.nos[xc.para].y - pa.y) <= r && (rc += d(xc.comprimento, 0)) <= p) { }
else break;
tc.push({ no: qc, desceu: sc });
qc = xc.para;
}
if (sc) tc.forEach(function (zc) { if (zc.no !== oa) wb[zc.no] = 1; });
});
})();
(function () {
if (qa) return;
la.ordemN.forEach(function (oc) {
if (oc === oa) return;
var pc = la.nos[oc].aparelho;
if (!(pc && J[pc.famId] && J[pc.famId][pc.cid] === "alimentacao" && N(la, [oa, oc]))) return;
var qc = oc, rc = false, sc = 0, tc = 0, uc = [];
while (tc++ < la.ordemA.length && za[qc] != null) {
var vc = la.arestas[za[qc]], wc = vc.de, xc = la.nos[wc].y - la.nos[qc].y;
uc.push(qc);
if (vc.tipo === "acessorio") { }
else if (vc.vertical && xc < 0) rc = true;
else if (!rc && !vc.vertical && Math.abs(la.nos[wc].y - la.nos[oc].y) <= r && (sc += d(vc.comprimento, 0)) <= p) { }
else break;
qc = wc;
}
if (rc) uc.forEach(function (yc) { wb[yc] = 1; });
});
})();
var xb = {};
if (sa) Object.keys(wb).forEach(function (oc) { if (Math.abs(la.nos[oc].y - pa.y) <= r) xb[oc] = 1; });
var yb = {};
(function () {
var oc = {}; c(ca.instalacoes && ca.instalacoes.trechos).forEach(function (pc) { if (pc && pc.sistema === X && /^ventila/i.test(String(pc.saidaLivre || ""))) oc[String(pc.id)] = 1; });
Ba.forEach(function (pc) {
if (!za[pc] || (Aa[pc] || []).length || Ka[pc]) return;
var qc = la.arestas[za[pc]], rc = pc, sc = 0; if (qc.trecho == null || !oc[String(qc.trecho)]) return;
while (rc !== oa && za[rc] && (Aa[rc] || []).length <= 1 && !Ka[rc] && sc++ <= la.ordemA.length) { yb[rc] = 1; rc = la.arestas[za[rc]].de; }
});
})();
function zb(oc) { return xb[oc] || yb[oc] ? null : (wb[oc] ? 0 : (db.ok ? d(db.valor, 0) : null)); }
function Ab(oc) {
var pc = rb(oc); if (pc == null) return 0;
var qc = Ka[oc] ? ub(Ka[oc], false).v : null;
var rc = qc != null ? qc : zb(oc);
if (rc == null) return 0;
var sc = rc - pc;
if (db.ok && qc != null) sc = Math.max(sc, zb(oc) - pc);
return sc > 0 ? sc : 0;
}
function Bb(oc) { var pc = []; while (za[oc]) { pc.unshift(za[oc]); oc = la.arestas[za[oc]].de; } return pc; }
var Cb = aa.maxIteracoes != null ? d(aa.maxIteracoes, 0) : Object.keys(Qa).reduce(function (oc, pc) { return oc + (Qa[pc].dnsPossiveis || []).length; }, 0);
var Db = 0, Eb = [], Fb = {};
function Gb(oc) {
var pc = Ka[oc] ? ub(Ka[oc], false).v : null, qc = zb(oc);
return pc == null ? qc : (qc == null ? pc : Math.max(pc, qc));
}
Ba.forEach(function (oc) { var pc = Gb(oc); if (oc !== oa && pc != null && tb(oc) < pc) { Fb[oc] = 1; Eb.push({ no: oc, deficit: pc - tb(oc), estatica: true }); } });
function Hb(oc, pc) {
var qc = Qa[oc];
if (qc && qc.e.tipo === "bomba") { var rc = qc.e.equipamento || {}; if (rc.papel !== "bomba" || qc.e.de !== rc.entrada) return 0; var sc = Ha ? Ha.ganho(rc.famId, pc) : null; return sc && sc.H != null ? -sc.H : null; }
if (!qc || qc.di == null) return null;
if (!(pc > 0)) return 0;
var tc = qc.e, uc = fb.distribuida(pc, qc.di, tc.tipo === "tubo" ? tc.comprimento : 0, tc.material, "ducha, conforto"); if (!uc) return null;
var vc = c(qc.conexoes).reduce(function (wc, xc) { return wc + (xc.leq_m != null ? xc.leq_m * uc.J : (xc.k != null ? Z.perdaK(xc.k, uc.v) : 0)); }, 0);
return (tc.tipo === "tubo" ? uc.hf : 0) + vc;
}
function Ib(oc) { return oc.aparelho === "chuveiro" || oc.aparelho === "chuveiro_eletrico" || oc.aparelho === "ducha"; }
function Jb(oc, pc) {
if (oc.vazao_ls == null) return null;
var qc = Bb(oc.no);
function rc(uc) {
var vc = ra;
for (var wc = 0; wc < qc.length; wc++) {
var xc = qc[wc], yc = oc.vazao_ls;
if (uc && uc.cam.indexOf(xc) >= 0) yc += uc.q;
var zc = Hb(xc, yc); if (zc == null) return null; vc -= zc;
}
return Z.mParaKpa(vc - oc.cota, ha.rho);
}
var sc = rc(null); if (sc == null || !(sc > 0)) return null;
var tc = null;
ja.pontos.forEach(function (uc) {
if (uc === oc || uc.vazao_ls == null || (pc && uc !== pc)) return;
var vc = Bb(uc.no), wc = rc({ cam: vc, q: uc.vazao_ls }); if (wc == null) return;
var xc = (sc - wc) / sc * 100; if (!tc || xc > tc.q) tc = { q: xc, pj: uc, p2: wc, comum: qc.filter(function (yc) { return vc.indexOf(yc) >= 0; }) };
});
return tc ? { p1: sc, pior: tc } : null;
}
var Kb = X === "agua_fria" ? h().consulta("af.ducha.queda_max_pct", null, "valor") : { ok: false }, Lb = {};
function Mb() {
if (!Kb.ok) return null;
var oc = d(Kb.valor, 0), pc = null;
ja.pontos.forEach(function (qc) { if (!Ib(qc) || Lb[qc.no] || pb[qc.no]) return; var rc = Jb(qc); if (rc && rc.pior.q > oc && (!pc || rc.pior.q > pc.dq.pior.q)) pc = { pd: qc, dq: rc }; });
return pc;
}
qb();
while (Db < Cb) {
var Nb = null, Ob = 0;
Ba.forEach(function (oc) { if (oc === oa || pb[oc] || Fb[oc]) return; var pc = Ab(oc); if (pc > Ob) { Ob = pc; Nb = oc; } });
if (!Nb) {
var Pb = Mb(); if (!Pb) break;
var Qb = Pb.dq.pior.comum.filter(function (oc) { var pc = Qa[oc]; return pc && pc.e.tipo === "tubo" && !pc.travado && pc.dnsPossiveis && pc.dnsPossiveis.indexOf(pc.dn) < pc.dnsPossiveis.length - 1; });
var Rb = Bb(Pb.pd.no);
Qb = Qb.filter(function (oc) { var pc = Rb.indexOf(oc), qc = Infinity; for (var rc = 0; rc < pc; rc++) if (Qa[Rb[rc]].travado && aa.dnNaoAumentaAJusante !== false) qc = Math.min(qc, Qa[Rb[rc]].dn); return Qa[oc].dnsPossiveis[Qa[oc].dnsPossiveis.indexOf(Qa[oc].dn) + 1] <= qc; });
var Sb = {};
Qb.forEach(function (oc) { var pc = Qa[oc], qc = pc.dnsPossiveis[pc.dnsPossiveis.length - 1]; Sb[oc] = pc.di; pc.di = Va(pc.e.material, qc, "ducha, conforto") || pc.di; });
var Tb = Jb(Pb.pd, Pb.dq.pior.pj);
Qb.forEach(function (oc) { Qa[oc].di = Sb[oc]; });
if (!Qb.length || !Tb || Tb.pior.q > d(Kb.valor, 0)) { Lb[Pb.pd.no] = 1; continue; }
Qb.sort(function (oc, pc) { return (Hb(pc, Qa[pc].q) || 0) - (Hb(oc, Qa[oc].q) || 0); });
cb(Qb[0]);
bb(); qb(); Db++;
continue;
}
var Ub = Bb(Nb), Vb = false;
var Wb = Ub.filter(function (oc) {
var pc = Qa[oc]; if (pc.travado) Vb = true;
if (pc.e.tipo !== "tubo" || pc.travado || !pc.dnsPossiveis) return false;
var qc = pc.dnsPossiveis.indexOf(pc.dn);
return qc < pc.dnsPossiveis.length - 1;
}).filter(function (oc) {
var pc = Qa[oc], qc = Ub.indexOf(oc), rc = Infinity;
for (var sc = 0; sc < qc; sc++) if (Qa[Ub[sc]].travado && aa.dnNaoAumentaAJusante !== false) rc = Math.min(rc, Qa[Ub[sc]].dn);
return pc.dnsPossiveis[pc.dnsPossiveis.indexOf(pc.dn) + 1] <= rc;
});
var Xb = Ub.reduce(function (oc, pc) { return oc + (Wb.indexOf(pc) < 0 ? (Qa[pc].hf || 0) : 0); }, 0);
if (!Wb.length || Z.mParaKpa(ra - Xb - la.nos[Nb].y, ha.rho) < Gb(Nb)) {
Eb.push({ no: Nb, deficit: Ob, travado: Vb }); Fb[Nb] = 1; continue;
}
Wb.sort(function (oc, pc) { return (Qa[pc].hf || 0) - (Qa[oc].hf || 0); });
cb(Wb[0]);
bb();
qb(); Db++;
}
ja.iteracoes = Db;
(function oc() {
if (!Db || Eb.some(function (vc) { return !vc.estatica; })) return;
function pc(vc, wc) {
return (Aa[Qa[vc].e.para] || []).reduce(function (xc, yc) { var zc = Qa[yc]; if (!zc || wc.l.indexOf(yc) >= 0) return xc; return Math.max(xc, zc.e.tipo === "tubo" ? d(zc.dn, 0) : pc(yc, wc)); }, 0);
}
var qc = {}; ja.pontos.forEach(function (vc) { if (Ib(vc) && Lb[vc.no]) { var wc = Jb(vc); qc[vc.no] = wc ? wc.pior.q : null; } });
function rc() {
if (Ba.some(function (vc) { return vc !== oa && !pb[vc] && !Fb[vc] && Ab(vc) > 0; })) return false;
if (Mb()) return false;
return !ja.pontos.some(function (vc) { if (qc[vc.no] == null) return false; var wc = Jb(vc); return !wc || wc.pior.q > qc[vc.no] + q; });
}
function sc(vc) { return vc.l.reduce(function (wc, xc) { return Math.max(wc, Qa[xc].dn); }, 0); }
var tc = true, uc = 0;
while (tc && uc++ < Cb) {
tc = false;
Za.sort(function (vc, wc) { return sc(wc) - sc(vc) || wc.prof - vc.prof; });
Za.forEach(function (vc) {
for (;;) {
var wc = sc(vc), xc = vc.l.filter(function (zc) { return Qa[zc].dn === wc; }), yc = null;
if (xc.some(function (zc) { return !(Qa[zc].dn > Qa[zc].dn0); })) return;
xc.forEach(function (zc) { var Ac = Qa[zc].dnsPossiveis, Bc = Ac[Ac.indexOf(wc) - 1]; yc = yc == null ? Bc : Math.max(yc, Bc); });
if (yc == null || xc.some(function (zc) { return yc < Qa[zc].dn0; })) return;
if (aa.dnNaoAumentaAJusante !== false && vc.l.some(function (zc) { return pc(zc, vc) > yc; })) return;
xc.forEach(function (zc) { Qa[zc].dn = yc; }); qb();
if (!rc()) { xc.forEach(function (zc) { Qa[zc].dn = wc; }); qb(); return; }
xc.forEach(function (zc) { if (Qa[zc].aumentado) Qa[zc].aumentado--; }); tc = true;
}
});
}
})();
function Yb(oc, pc, qc, rc, sc, tc, uc, vc, wc, xc) {
var yc = { id: "af-v" + ja.verificacoes.length, sistema: X, alvo: oc, nome: pc, valor: qc, limite: rc, unidade: sc, eta: tc, ok: uc,
status: xc || (uc === null ? "pendente" : (uc ? "ok" : "reprovado")), passos: vc || [], fonte: wc || null };
ja.verificacoes.push(yc); return yc;
}
ja.bombas = [];
la.ordemA.forEach(function (oc) {
var pc = Qa[oc]; if (!pc) return;
var qc = pc.e, rc = pc.pend.concat(pc.pendH);
if (qc.tipo === "bomba") {
var sc = qc.equipamento || {};
if (sc.papel === "bomba") {
var tc = qc.de !== sc.entrada, uc = !rc.length;
ja.bombas.push({ famInst: sc.famInst, famId: sc.famId, aresta: oc, Q_m3h: pc.Qbomba != null ? pc.Qbomba : (pc.q != null ? pc.q * 3600 / l : null), H_m: pc.ganho != null ? pc.ganho : null, reserva: tc,
pressaoSucao_kpa: rb(qc.de), pressaoRecalque_kpa: rb(qc.para), status: tc ? "reserva" : (uc ? "ok" : "pendente"), passos: pc.passosQ.concat(pc.passosH || []), pendencias: rc });
if (!tc) Yb(sc.famInst, "pressurizador: ponto de operação na rede", pc.ganho != null ? pc.ganho : null, null, "m", null, uc ? true : null, pc.passosQ.concat(pc.passosH || []), null, uc ? "ok" : "pendente");
if (!tc && rc.length) M(ja.avisos, X, "erro", "pressurizador " + sc.famInst + ": " + rc.join("; "), [sc.famInst], { texto: "trocar o modelo por um de vazão maior (Corrigir do aviso de pressão) ou dividir a rede" });
} else ja.trechos.push({ id: sc.famInst, aresta: oc, tipo: "uniao", conexao: "uniao", de: qc.de, para: qc.para, pDe: qc.de === qc.a ? qc.pa : qc.pb, pPara: qc.de === qc.a ? qc.pb : qc.pa,
vazao_ls: pc.q, perda_m: pc.hf, conexoes: pc.conexoes || [], pressaoMontante_kpa: rb(qc.de), pressaoJusante_kpa: rb(qc.para), status: rc.length ? "pendente" : "ok", passos: pc.passosQ.concat(pc.passosH || []), pendencias: rc });
return;
}
var vc = { id: qc.trecho != null ? qc.trecho : qc.acessorio, aresta: oc, parte: qc.parte, tipo: qc.tipo, conexao: qc.conexao || null, de: qc.de, para: qc.para,
pDe: qc.de === qc.a ? qc.pa : qc.pb, pPara: qc.de === qc.a ? qc.pb : qc.pa,
material: qc.material, dnModelo: qc.dn, dn: pc.dn, di_mm: pc.di != null ? pc.di * m : null, travado: pc.travado,
comprimento_m: qc.comprimento, desnivel_m: qc.desnivel, somaPesos: pc.somaPesos, vazao_ls: pc.q, velocidade_ms: pc.v != null ? pc.v : null,
J_m_m: pc.J != null ? pc.J : null, perdaDistribuida_m: pc.hfDist != null ? pc.hfDist : null, conexoes: pc.conexoes || [], perdaLocalizada_m: pc.hfLoc != null ? pc.hfLoc : null,
perda_m: pc.hf, pressaoMontante_kpa: rb(qc.de), pressaoJusante_kpa: rb(qc.para),
tomada: !!wb[qc.para], tocoNaSaida: !!xb[qc.para], ventLivre: !!yb[qc.para],
status: rc.length ? "pendente" : "ok", passos: pc.passosQ.concat(pc.passosH || []), pendencias: rc };
if (pc.aumentado) vc.passos.push("DN aumentado " + pc.aumentado + " vez(es) para atender a pressão a jusante");
if (qc.tipo === "tubo" && pc.v != null) {
var wc = Ta(qc.material, pc.dn, "trecho " + vc.id);
if (wc.v == null) Yb(vc.id, "velocidade", pc.v, null, "m/s", null, null, ["pendente: " + Ra.motivo], null);
else {
var xc = Yb(vc.id, "velocidade", pc.v, wc.v, "m/s", pc.v / wc.v, pc.v <= wc.v, ["v = " + k(pc.v) + " m/s ≤ " + j(wc.v) + " m/s — critério do projetista contra ruído (o menor entre 3 m/s, nota 6.8.3 da NBR 5626:2020, e o limite por DN da prática de 1998); a 2020 não fixa limite de velocidade"], wc.fonte);
if (!xc.ok) { vc.status = "reprovado"; M(ja.avisos, X, "erro", "trecho " + vc.id + ": velocidade " + j(pc.v) + " m/s acima de " + j(wc.v) + " m/s" + (pc.travado ? " (trecho travado)" : " mesmo no maior DN com diâmetro interno tabelado"), [vc.id], { texto: pc.travado ? "destravar o trecho para o motor aumentar o DN" : "dividir a vazão (outra coluna/ramal) ou usar material com DN maior" }); }
}
}
if (qc.tipo === "acessorio" && pc.dn != null && pc.dn !== qc.dn) M(ja.avisos, X, "aviso", (qc.conexao || "acessório") + " " + qc.acessorio + " é DN " + qc.dn + " e o tubo ficou DN " + pc.dn + ": troque o acessório", [qc.acessorio], { texto: "trocar o acessório para DN " + pc.dn });
ja.trechos.push(vc);
});
var Zb = null;
ja.pontos.forEach(function (oc) {
oc.pressaoDinamica_kpa = rb(oc.no); oc.pressaoEstatica_kpa = sb(oc.no);
var pc = ub(oc, true);
oc.pressaoMinima_kpa = pc.v; oc.fontePmin = pc.fonte;
if (pc.peca) oc.pminPeca = { mca: pc.mca, dnSubRamal: pc.dnSub };
if (pb[oc.no] || oc.pressaoDinamica_kpa == null) { oc.status = "pendente"; Yb(oc.famInst, "pressão dinâmica no ponto", null, oc.pressaoMinima_kpa, "kPa", null, null, ["pendente: perda de carga a montante não calculada"], oc.fontePmin); return; }
if (oc.pressaoMinima_kpa == null) { oc.status = "pendente"; Yb(oc.famInst, "pressão dinâmica no ponto", oc.pressaoDinamica_kpa, null, "kPa", null, null, ["pendente: " + (pc.pendente ? "pressão de serviço da peça para o DN do sub-ramal — " + pc.pendente : "pressão mínima do aparelho sem tabela")], null); return; }
var qc = oc.pressaoDinamica_kpa, rc = qc >= oc.pressaoMinima_kpa;
oc.ok = rc; oc.eta = qc > 0 ? oc.pressaoMinima_kpa / qc : null; oc.status = rc ? "ok" : "reprovado";
Yb(oc.famInst, "pressão dinâmica no ponto (" + (oc.aparelho || "?") + ")", qc, oc.pressaoMinima_kpa, "kPa", oc.eta, rc,
["p = (H − z)·ρg = (" + k(ob[oc.no]) + " − " + k(oc.cota) + ") m × ρg = " + j(qc) + " kPa ≥ " + j(oc.pressaoMinima_kpa) + " kPa" +
(pc.mistura ? (pc.mistura.fabricante ? " (mínima do fabricante do misturador)" : " (na entrada do misturador: " + j(pc.mistura.ponto_kpa) + " kPa no ponto de uso + " + j(pc.mistura.desnivel_m) + " m de desnível + " + j(pc.mistura.perda_m) + " m de perda do registro e do tubo de água misturada)")
: pc.peca ? " (pressão de serviço da peça com sub-ramal DE " + pc.dnSub + ": " + j(pc.mca) + " mca, tabela do fabricante — maior que a geral da norma" + (pc.dnLinha !== pc.dnSub ? "; " + pc.semLinhaPeca : "") + ")" : " (mínima geral da norma" + (pc.semLinhaPeca ? "; " + pc.semLinhaPeca : "") + ")")], oc.fontePmin);
var sc = qc - oc.pressaoMinima_kpa;
if (!Zb || sc < Zb.folga_kpa) Zb = { no: oc.no, famInst: oc.famInst, aparelho: oc.aparelho, folga_kpa: sc, caminho: Bb(oc.no).map(function (tc) { return la.arestas[tc].trecho || la.arestas[tc].acessorio; }) };
});
ja.pontoCritico = Zb;
var _b = false;
var $b = [];
if (X === "agua_fria") mc();
ja.pontos.forEach(function (oc) {
if (oc.mistura) return;
var pc = oc.no, qc = false, rc = 0;
while (za[pc] && rc++ <= la.ordemA.length) {
var sc = la.arestas[za[pc]]; if (sc.tipo === "acessorio") { qc = true; break; }
pc = sc.de; if (pc === oa || Aa[pc].length > 1) break;
}
if (!qc) M(ja.avisos, X, "aviso", "ponto " + oc.famInst + " (" + (oc.aparelho || "?") + ") sem registro modelado no sub-ramal: a perda localizada do registro não entra na pressão calculada", [oc.famInst],
{ texto: "inserir o registro (acessório) no sub-ramal do ponto " + oc.famInst });
});
var ac = null, bc = null, cc = null, dc = null, ec = null, fc = null;
Ba.forEach(function (oc) {
if (oc === oa) return;
if (!pb[oc] && !wb[oc] && !yb[oc]) { var pc = rb(oc); if (pc != null && (bc == null || pc < bc)) { bc = pc; ac = oc; } }
if (!pb[oc] && wb[oc] && xb[oc]) { var qc = rb(oc); if (qc != null && qc < 0) ka("toco da saída do reservatório (tomada d'água)", (na.nivelMinimoNaSaida ? "nível d'água mínimo na cota da saída: no toco deitado nessa cota a pressão é só a perda de entrada (" + j(qc) + " kPa) — não julgada neste trecho (tomada d'água; NBR 5626:2020, 6.9.3)" : "nível d'água mínimo não informado: no toco deitado na cota da saída a pressão calculada é só a perda de entrada (" + j(qc) + " kPa) — não julgada; informe o nível d'água mínimo para conferir a tomada (NBR 5626:2020, 6.9.3)")); }
else if (!pb[oc] && wb[oc]) { var rc = rb(oc); if (rc != null && (ec == null || rc < ec)) { ec = rc; fc = oc; } }
var sc = sb(oc); if (sc != null && (cc == null || sc > cc)) { cc = sc; dc = oc; }
});
function gc(oc) { var pc = za[oc]; return pc ? [la.arestas[pc].trecho || la.arestas[pc].acessorio] : []; }
if (ac != null) {
if (db.ok) Yb(gc(ac)[0] || ac, "pressão dinâmica mínima na rede", bc, d(db.valor, 0), "kPa", bc > 0 ? d(db.valor, 0) / bc : null, bc >= d(db.valor, 0), ["menor pressão dinâmica da rede: " + j(bc) + " kPa (nó " + ac + ")"], db.fonte);
else Yb(gc(ac)[0] || ac, "pressão dinâmica mínima na rede", bc, null, "kPa", null, null, ["pendente: " + db.motivo], null);
if (bc < 0) M(ja.avisos, X, "erro", "pressão NEGATIVA (" + j(bc) + " kPa) na rede de " + Y + ": o tubo trabalha em sucção e entra ar", gc(ac), { texto: "elevar o reservatório em " + j(Z.kpaParaM(-bc, ha.rho)) + " m ou rebaixar o trecho" });
}
if (fc != null) {
Yb(gc(fc)[0] || fc, "pressão na tomada vertical do reservatório (6.9.3)", ec, 0, "kPa", null, ec >= 0,
["trecho vertical de tomada na saída do reservatório elevado até o barrilete: a pressão é o desnível até o nível d'água mais baixo menos a perda = " + j(ec) + " kPa (sem o mínimo de 5 kPa; NBR 5626:2020, 6.9.3)"], db.ok ? db.fonte : null);
if (ec < 0) M(ja.avisos, X, "erro", "pressão negativa na tomada vertical do reservatório (" + j(ec) + " kPa)", gc(fc), { texto: "aumentar o DN da tomada ou elevar o nível d'água mínimo" });
}
if (ta == null && Ba.length > 1) {
U.pendencia("entrada.alimentacao.nivelAguaMax", "nível d'água MÁXIMO do reservatório (extravasor) não informado e sem altura na família: a pressão estática máxima não foi verificada", Y + " — estática");
Yb(gc(Ba[Ba.length - 1])[0] || X, "pressão estática máxima", null, eb.ok ? d(eb.valor, 0) : null, "kPa", null, null, ["pendente: nível d'água máximo não informado (nunca se usa o mínimo para a estática)"], eb.ok ? eb.fonte : null);
}
if (dc != null) {
if (eb.ok) {
var hc = d(eb.valor, 0), ic = cc <= hc;
Yb(gc(dc)[0] || dc, "pressão estática máxima", cc, hc, "kPa", cc / hc, ic, ["maior pressão estática: " + j(cc) + " kPa (nó " + dc + ", cota " + j(la.nos[dc].y) + " m; " + ua + ")"], eb.fonte);
if (!ic) M(ja.avisos, X, "erro", "pressão estática de " + j(cc) + " kPa passa do limite de " + j(hc) + " kPa: precisa de válvula redutora de pressão", gc(dc), { texto: "instalar VRP no ramal antes da cota " + j(ta - Z.kpaParaM(hc, ha.rho)) + " m (abaixo dela a estática passa do limite)" });
} else Yb(gc(dc)[0] || dc, "pressão estática máxima", cc, null, "kPa", null, null, ["pendente: " + eb.motivo], null);
}
Eb.forEach(function (oc) {
var pc = Ka[oc.no], qc = pc ? pc.famInst + " (" + pc.aparelho + ")" : "nó " + oc.no + " (cota " + j(la.nos[oc.no].y) + " m)";
M(ja.avisos, X, "erro", "pressão insuficiente em " + qc + ": faltam " + j(oc.deficit) + " kPa " + (oc.estatica ? "já na carga estática — nenhum DN resolve" : (oc.travado ? "e os trechos travados não deixam aumentar o DN o bastante" : "mesmo com os maiores DN possíveis")),
pc ? [pc.famInst] : gc(oc.no), { texto: (oc.travado ? "destravar os trechos do caminho (o DN travado limita), ou " : "") + "elevar o nível d'água mínimo em " + j(Z.kpaParaM(oc.deficit, ha.rho)) + " m, ou pressurizar o ramal" });
});
var jc = [];
Eb.forEach(function (oc) { var pc = Ka[oc.no]; if (oc.estatica && pc && !qa) jc.push({ quem: pc.famInst + " (" + pc.aparelho + ")", deficit: oc.deficit }); });
if (!qa) Object.keys(la.nos).forEach(function (oc) {
var pc = la.nos[oc]; if (Ca[oc] || !pc.aparelho) return;
var qc = pc.aparelho, rc = J[qc.famId] && J[qc.famId][qc.cid]; if (rc) return;
var sc = W.aparelho ? null : w(qc.famId, qc.tipoId, qc.uso);
var tc = Ja[qc.famInst] || C(qc.famId, qc.tipoId, qc.uso) || (sc ? sc.nome : null); if (!tc) return;
var uc = U.consulta("af.pressao.dinamica_minima_ponto", null, "valor", "ponto " + qc.famInst), vc = W.aparelho ? null : L(U, "af.aparelhos", { aparelho: tc }, "pressao_min_kpa");
var wc = [uc, vc].filter(function (zc) { return zc && zc.ok; }).sort(function (zc, Ac) { return d(Ac.valor, 0) - d(zc.valor, 0); });
if (!wc.length) return;
var xc = d(wc[0].valor, null), yc = tb(oc); if (xc == null || yc >= xc) return;
Yb(qc.famInst, "pressão estática do ponto (ligação à caixa não fechou)", yc, xc, "kPa", xc > 0 ? yc / xc : null, false, ["nível d'água mínimo (" + j(ra) + " m) menos a cota do ponto (" + j(pc.y) + " m) = " + j(yc) + " kPa, sem perda de carga: é o teto da pressão do ponto " + qc.famInst + " (" + tc + ")"], wc[0].fonte);
M(ja.avisos, X, "erro", "pressão insuficiente em " + qc.famInst + " (" + tc + "): a carga estática (" + j(yc) + " kPa) não atinge o mínimo de " + j(xc) + " kPa, mesmo sem perda de carga", [qc.famInst], { texto: "elevar o nível d'água mínimo em " + j(Z.kpaParaM(xc - yc, ha.rho)) + " m, ou pressurizar o ramal" });
jc.push({ quem: qc.famInst + " (" + tc + ")", deficit: xc - yc });
});
if (jc.length) {
var kc = jc.reduce(function (oc, pc) { return Math.max(oc, pc.deficit); }, 0), lc = Math.ceil(Z.kpaParaM(kc, ha.rho) * 100 - 1e-9) / 100;
U.pendencia("af.pressao.carga_estatica[" + (pa.aparelho ? pa.aparelho.famInst : "reservatorio") + "]",
"Pressão insuficiente por carga estática em " + jc.map(function (oc) { return oc.quem; }).slice(0, 4).join(", ") + ": faltam " + j(kc) + " kPa (" + j(lc) + " m.c.a.) com o nível d'água mínimo a +" + j(ra) + " m. Solução: subir a caixa d'água no mínimo " + j(lc) + " m (nível d'água mínimo a +" + j(ra + lc) + " m, antes das perdas de carga, que somam ao valor) ou instalar pressurizador na saída da caixa; o responsável técnico escolhe e confirma", Y);
}
la.ordemN.forEach(function (oc) { if (Ca[oc] && Aa[oc] && Aa[oc].length > 2) M(ja.avisos, X, "aviso", "nó com " + (Aa[oc].length + 1) + " trechos (cruzeta): perda localizada assumida como saída lateral de tê", gc(oc), { texto: "desdobrar em dois tês" }); });
function mc() {
function oc(yc) { return Bb(yc).reduce(function (zc, Ac) { return zc + la.arestas[Ac].comprimento; }, 0); }
function pc(yc) { var zc = za[yc.no]; return zc && Qa[zc] ? Qa[zc] : null; }
var qc = {}; c(V.conectores).forEach(function (yc) { qc[yc.id] = d(yc.dn, null); });
ja.pontos.forEach(function (yc) {
var zc = pc(yc), Ac = qc[yc.conector];
if (zc && zc.dn != null && Ac != null && Ac > zc.dn) M(ja.avisos, X, "aviso", "recomendação do fabricante: o ponto " + yc.famInst + " tem conexão DN " + Ac + " e o sub-ramal ficou DN " + zc.dn + " (a NBR 5626:2020, 6.14.3, não fixa DN mínimo de sub-ramal)", [yc.famInst],
{ texto: "usar DN " + Ac + " no sub-ramal do ponto " + yc.famInst, ops: zc.e.trecho != null ? [{ op: "instAlterar", id: zc.e.trecho, dn: Ac }] : [] });
});
var rc = h().consulta("af.golpe.sobrepressao_max", null, "valor"), sc = aa.golpe || {};
var tc = "Válvula de descarga em conformidade com a ABNT NBR 15857 (ensaio de sobrepressão de fechamento do produto); tempo de fechamento não publicado pelo fabricante. A verificação por Joukowsky (fechamento instantâneo) é apresentada apenas como limite superior teórico.";
ja.golpe = [];
ja.pontos.filter(function (yc) { return /_valvula$|solenoide|fechamento_rapido/.test(yc.aparelho || ""); }).forEach(function (yc) {
var zc = pc(yc), Ac = "sobrepressão de golpe no fechamento (" + yc.aparelho + ")", Bc = [];
if (!rc.ok) { U.consulta("af.golpe.sobrepressao_max", null, "valor", "golpe " + yc.famInst); Yb(yc.famInst, Ac, null, null, "kPa", null, null, ["pendente: " + rc.motivo], null); return; }
var Cc = d(U.consulta("af.golpe.sobrepressao_max", null, "valor", "golpe " + yc.famInst).valor, 0);
var Dc = d((sc[yc.aparelho] || {}).tempoFechamento_s, null), Ec = Dc != null && Dc > 0 ? Dc : 0;
if (/^mictorio_valvula$/.test(yc.aparelho || "") && Dc == null) {
var Fc = "tempo de fechamento da válvula do mictório não informado — confira com o fabricante";
var Gc = Yb(yc.famInst, Ac + " — tempo não informado", null, null, "kPa", null, true, [Fc + " (opcoes.golpe.mictorio_valvula.tempoFechamento_s); sem o tempo o golpe do mictório não é verificado"], rc.fonte);
Gc.informativo = true;
ja.golpe.push({ ponto: yc.famInst, aparelho: yc.aparelho, dp_kpa: null, limite_kpa: Cc, porPremissa: false, informativo: true, semTempo: true, status: "ok" });
M(ja.avisos, X, "info", "golpe de " + yc.famInst + ": " + Fc, [yc.famInst], { texto: "informar o tempo de fechamento do fabricante (opcoes.golpe." + yc.aparelho + ".tempoFechamento_s) para verificar por Michaud" });
return;
}
var Hc = /^bacia_valvula$/.test(yc.aparelho || "") && Dc == null;
if (Hc) { Ac += " — atende por premissa"; _b = true; }
var Ic = zc ? zc.e.material : null, Jc = Ic ? h().consulta("ind.material.elasticidade", { material: Ic }, "E_GPa") : { ok: false }, Kc = "ind.material.elasticidade";
if (!Jc.ok && Ic) { var Lc = h().consulta("af.golpe.elasticidade_polimeros", { material: Ic }, "E_GPa"); if (Lc.ok) { Jc = Lc; Kc = "af.golpe.elasticidade_polimeros"; } }
var Mc = !Jc.ok && Ic ? h().consulta("af.golpe.allievi_k", { material: Ic }, "k") : { ok: false };
if (!Jc.ok && !Mc.ok) Bc.push("módulo de elasticidade ou k de Allievi de " + (Ic || "?") + " (ind.material.elasticidade; af.golpe.elasticidade_polimeros; af.golpe.allievi_k)");
if (!zc || zc.di == null || zc.v == null) Bc.push("velocidade/diâmetro do sub-ramal");
if (Hc) ka("golpe: tempo de fechamento da válvula " + yc.famInst, tc + " Informe opcoes.golpe." + yc.aparelho + ".tempoFechamento_s com o dado do fabricante para verificar por Michaud.");
if (Bc.length) {
if (Hc) {
var Nc = Yb(yc.famInst, Ac, null, null, "kPa", null, true, [tc, "limite superior teórico (Joukowsky) não calculado: falta " + Bc.join("; ")], rc.fonte);
Nc.porPremissa = true;
ja.golpe.push({ ponto: yc.famInst, aparelho: yc.aparelho, material: Ic, dp_kpa: null, limite_kpa: Cc, porPremissa: true, informativo: true, premissa: tc, status: "ok" });
M(ja.avisos, X, "info", "golpe de " + yc.famInst + ": limite superior teórico (Joukowsky) não calculado — falta " + Bc.join("; "), [yc.famInst], null);
return;
}
U.pendencia("af.golpe[" + yc.famInst + "]", "falta " + Bc.join("; "), "golpe de aríete " + yc.famInst);
Yb(yc.famInst, Ac, null, Cc, "kPa", null, null, ["pendente: falta " + Bc.join("; ")], rc.fonte);
return;
}
var Oc = (zc.dn / m - zc.di) / 2, Pc, Qc;
if (Jc.ok) { U.consulta(Kc, { material: Ic }, "E_GPa", "golpe " + yc.famInst); Pc = Z.celeridade(Z.moduloAgua(), ha.rho, zc.di, d(Jc.valor, 0) * o, Oc); Qc = "a = √((K/ρ)/(1 + K·D/(E·e))) (E de " + Ic + ")"; }
else { U.consulta("af.golpe.allievi_k", { material: Ic }, "k", "golpe " + yc.famInst); Pc = Z.celeridadeAllievi(d(Mc.valor, 0), zc.di, Oc); Qc = "Allievi: a = 9900/√(48,3 + k·D/e), k = " + j(d(Mc.valor, 0)) + " (" + Ic + "; fonte secundária)"; }
var Rc = oc(yc.no), Sc = Z.golpe(ha.rho, Pc, zc.v, Rc, Ec), Tc = Sc.dp_Pa / n, Uc = Tc <= Cc;
var Vc = yc.pressaoEstatica_kpa != null ? yc.pressaoEstatica_kpa + Tc : null;
var Wc = { ponto: yc.famInst, aparelho: yc.aparelho, material: Ic, a_ms: Pc, L_m: Rc, tCritico_s: Sc.tCritico, tc_s: Ec, tcInformado: Dc != null, regime: Sc.rapido ? "joukowsky" : "michaud", v_ms: zc.v,
dp_kpa: Tc, pEstatica_kpa: yc.pressaoEstatica_kpa, pTotal_kpa: Vc, limite_kpa: Cc };
var Xc = (Sc.rapido ? "Joukowsky: Δp = ρ·a·v" : "Michaud: Δp = 2·ρ·L·v/tc") + " = " + j(Tc) + " kPa";
var Yc = Qc + " = " + j(Pc) + " m/s; v = " + j(zc.v) + " m/s; L = " + j(Rc) + " m; tc " + (Dc == null ? "adotado = 0 s (instantâneo)" : "informado = " + Dc + " s") + (Sc.rapido ? " ≤ " : " > ") + "2L/a = " + k(Sc.tCritico) + " s";
if (Hc) {
var Zc = Yb(yc.famInst, Ac, Tc, null, "kPa", null, true, [tc, Yc, Xc + " — limite superior teórico (fechamento instantâneo), INFORMATIVO: não reprova" + (Tc > Cc ? " (acima dos " + j(Cc) + " kPa da NBR 5626:2020, 6.9.6 e 6.17.1, que o produto comprova pelo ensaio da NBR 15857)" : "")], rc.fonte);
Zc.porPremissa = true;
Wc.porPremissa = true; Wc.informativo = true; Wc.premissa = tc; Wc.status = "ok"; ja.golpe.push(Wc);
if (Tc > Cc) M(ja.avisos, X, "info", "golpe de " + yc.famInst + ": limite superior teórico (fechamento instantâneo) " + j(Tc) + " kPa > " + j(Cc) + " kPa; atende por premissa (NBR 15857)", [yc.famInst], { texto: "informar o tempo de fechamento do fabricante (opcoes.golpe." + yc.aparelho + ".tempoFechamento_s) para verificar por Michaud" });
return;
}
$b.push(Tc);
Wc.porPremissa = false; Wc.informativo = false; Wc.premissa = null; Wc.status = Uc ? "ok" : "reprovado"; ja.golpe.push(Wc);
Yb(yc.famInst, Ac, Tc, Cc, "kPa", Tc / Cc, Uc, [(Dc == null ? "Aparelho de fechamento rápido sem tempo informado: pior caso, fechamento instantâneo. " : "") + Yc, Xc + " " + (Uc ? "≤" : ">") + " " + j(Cc) + " kPa (NBR 5626:2020, 6.9.6 e 6.17.1)"
+ (Vc != null ? "; pressão total no fechamento = estática " + j(yc.pressaoEstatica_kpa) + " + Δp " + j(Tc) + " = " + j(Vc) + " kPa" : "")], rc.fonte);
if (!Uc) M(ja.avisos, X, "erro", "golpe de aríete no fechamento de " + yc.famInst + ": " + j(Tc) + " kPa > " + j(Cc) + " kPa" + (Dc == null ? " (fechamento instantâneo, pior caso)" : ""), [yc.famInst],
{ texto: "fechamento mais lento com o tempo informado pelo fabricante (opcoes.golpe." + yc.aparelho + ".tempoFechamento_s), reduzir a velocidade/aumentar o DN do ramal, ou dispositivo amortecedor (6.17.2)" });
});
ja.pontos.filter(Ib).forEach(function (yc) {
if (yc.vazao_ls == null || yc.status === "pendente") return;
if (!Kb.ok) { U.consulta("af.ducha.queda_max_pct", null, "valor", "ducha " + yc.famInst); Yb(yc.famInst, "queda de pressão na ducha ao abrir outro ponto (conforto, critério RA)", null, null, "%", null, null, ["pendente: " + Kb.motivo], null); return; }
var zc = d(U.consulta("af.ducha.queda_max_pct", null, "valor", "ducha " + yc.famInst).valor, 0), Ac = Jb(yc);
if (!Ac) return;
var Bc = Ac.pior, Cc = Bc.q <= zc;
Yb(yc.famInst, "queda de pressão na ducha ao abrir outro ponto (conforto, critério RA)", Bc.q, zc, "%", Bc.q / zc, Cc ? true : null,
["ducha " + yc.famInst + " sozinha na vazão de projeto: " + j(Ac.p1) + " kPa; com " + Bc.pj.famInst + " aberto (o que mais derruba): " + j(Bc.p2) + " kPa → queda " + j(Bc.q) + " % ≤ " + j(zc) + " % (critério de conforto da RA; a NBR 5626:2020 não fixa este limite)"], Kb.fonte, Cc ? "ok" : "recomendacao");
var Dc = 100;
if (!Cc) M(ja.avisos, X, "aviso", "ducha " + yc.famInst + ": abrir " + Bc.pj.famInst + (Bc.q >= Dc ? " deixa a ducha sem pressão (recomendado: queda de até " : " derruba a pressão em " + j(Bc.q) + " % (recomendado até ") + j(zc) + " %, conforto)", [yc.famInst, Bc.pj.famInst],
{ texto: "aumentar o DN do trecho comum (" + Bc.comum.map(function (Ec) { return Qa[Ec] && Qa[Ec].e.trecho; }).filter(function (Ec, Fc, Gc) { return Ec != null && Gc.indexOf(Ec) === Fc; }).join(", ") + ") ou dar à ducha um ramal próprio" });
});
if (!qa) {
var uc = oa, vc = false, wc = 0;
while (Aa[uc] && Aa[uc].length === 1 && wc++ <= la.ordemA.length) { var xc = la.arestas[Aa[uc][0]]; if (xc.tipo === "acessorio") vc = true; uc = xc.para; }
if (!vc && Aa[oa] && Aa[oa].length) M(ja.avisos, X, "aviso", "sem registro de setorização entre o reservatório e o barrilete/1ª derivação (NBR 5626:2020, 6.5.12.4)", [la.arestas[Aa[oa][0]].trecho].filter(Boolean),
{ texto: "inserir registro de gaveta no trecho reservatório → barrilete" });
Ba.forEach(function (yc) {
if (!Aa[yc] || Aa[yc].length < 2) return;
Aa[yc].forEach(function (zc) {
var Ac = la.arestas[zc]; if (!(Ac.vertical && la.nos[Ac.para].y < la.nos[Ac.de].y)) return;
var Bc = yc, Cc = false, Dc = 0, Ec = Ac;
while (Ec && Dc++ <= la.ordemA.length) { if (Ec.tipo === "acessorio") { Cc = true; break; } Bc = Ec.para; if (!Aa[Bc] || Aa[Bc].length !== 1) break; Ec = la.arestas[Aa[Bc][0]]; }
if (!Cc) M(ja.avisos, X, "aviso", "coluna " + (Ac.trecho || Ac.acessorio) + " sem registro a montante do 1º ramal (NBR 5626:2020, 6.5.12.4)", [Ac.trecho].filter(Boolean),
{ texto: "inserir registro de gaveta no topo da coluna " + (Ac.trecho || Ac.acessorio) });
});
});
}
ja.pontos.forEach(function (yc) {
var zc = x(yc.famId), Ac = yc.aparelho === "ducha_higienica" || (zc && zc.aparelhoPrograma === "ducha_higienica");
if (!Ac) return;
var Bc = yc.no, Cc = false, Dc = 0;
while (za[Bc] && Dc++ <= la.ordemA.length) { var Ec = la.arestas[za[Bc]]; if (Ec.tipo === "acessorio" && Ec.conexao === "valvula_retencao") { Cc = true; break; } Bc = Ec.de; if (Bc === oa || Aa[Bc].length > 1) break; }
if (!Cc) M(ja.avisos, X, "aviso", "ducha higiênica " + yc.famInst + " sem válvula de retenção no aparelho ou no ponto (NBR 5626:2020, 6.5.12.8)", [yc.famInst], { texto: "inserir válvula de retenção no sub-ramal de " + yc.famInst });
});
}
(function oc() {
var pc = [], qc = {};
Object.keys(Qa).forEach(function (Bc) { var Cc = Qa[Bc].e; if (Cc.tipo === "tubo" && Cc.material === "pvc_soldavel" && Cc.trecho != null && !qc[Cc.trecho]) { qc[Cc.trecho] = 1; pc.push(Cc.trecho); } });
if (!pc.length) return;
var rc = Y + " — pressão de serviço do tubo (NBR 5648)", sc = "pressão de serviço do PVC soldável (NBR 5648)";
if (!ga) ka("temperatura da água no PVC soldável (" + Y + ")", j(fa) + " °C (padrão do motor; informe opcoes.temperatura_C se for outra)");
var tc = i().pressaoServico("pvc_soldavel", fa, U, rc);
if (!tc) return;
if (tc.status === "reprovado") {
Yb(pc[0], "temperatura máxima do PVC soldável (NBR 5648, 4.1)", fa, tc.tMax, "°C", fa / tc.tMax, false, tc.passos, tc.fonte);
M(ja.avisos, X, "erro", "PVC soldável com água a " + j(fa) + " °C (máximo " + j(tc.tMax) + " °C, NBR 5648): trocar o material", pc,
{ texto: "usar CPVC, PPR ou cobre nos trechos " + pc.join(", "), ops: pc.map(function (Bc) { return { op: "instAlterar", id: Bc, material: "cpvc" }; }) });
return;
}
if (tc.ok === null) { Yb(pc[0], sc, null, null, "kPa", null, null, tc.passos, null); return; }
if (cc == null) { Yb(pc[0], sc, null, tc.ps_kpa, "kPa", null, null, tc.passos.concat(["pendente: a pressão estática máxima não foi calculada (nível d'água máximo)"]), tc.fonte); return; }
var uc, vc;
if ($b.length) {
uc = Math.max.apply(null, $b); vc = "maior sobrepressão de golpe calculada (6.9.6 e 6.17.1)";
if (_b) {
var wc = U.consulta("af.golpe.sobrepressao_max", null, "valor", rc);
if (!wc.ok) { Yb(pc[0], sc, null, tc.ps_kpa, "kPa", null, null, tc.passos.concat(["pendente: sem o limite da NBR 5626 para a envoltória da premissa (" + wc.motivo + ")"]), tc.fonte); return; }
var xc = d(wc.valor, 0);
if (xc > uc) { uc = xc; vc = "envoltória da premissa NBR 15857 (limite 6.9.6 e 6.17.1), maior que o golpe calculado"; }
else vc += "; maior que a envoltória da premissa NBR 15857 (" + j(xc) + " kPa)";
}
}
else {
var yc = U.consulta("af.golpe.sobrepressao_max", null, "valor", rc);
if (!yc.ok) { Yb(pc[0], sc, null, tc.ps_kpa, "kPa", null, null, tc.passos.concat(["pendente: sem golpe calculado e sem o limite da NBR 5626 (" + yc.motivo + ")"]), tc.fonte); return; }
uc = d(yc.valor, 0); vc = "sem golpe calculado: limite da NBR 5626 (6.9.6 e 6.17.1) como envoltória";
}
var zc = cc + uc, Ac = zc <= tc.ps_kpa;
Yb(gc(dc)[0] || pc[0], sc, zc, tc.ps_kpa, "kPa", zc / tc.ps_kpa, Ac,
tc.passos.concat(["estática máxima " + j(cc) + " kPa + golpe " + j(uc) + " kPa (" + vc + ") = " + j(zc) + " kPa " + (Ac ? "≤" : ">") + " PS " + j(tc.ps_kpa) + " kPa"]), tc.fonte);
if (!Ac) M(ja.avisos, X, "erro", "PVC soldável acima da pressão de serviço: " + j(zc) + " kPa > " + j(tc.ps_kpa) + " kPa (NBR 5648)", gc(dc),
{ texto: "válvula redutora de pressão, dispositivo antigolpe ou tubo de classe de pressão maior (PPR/CPVC/cobre)" });
})();
Object.keys(la.partes).forEach(function (oc) {
var pc = la.partes[oc].map(function (sc) { return Qa[sc]; }).filter(Boolean);
if (!pc.length || pc.some(function (sc) { return sc.dn == null || sc.pend.length || (sc.pendH && sc.pendH.length); }) || pc[0].travado) return;
var qc = Math.max.apply(null, pc.map(function (sc) { return sc.dn; })), rc = pc[0].e.dn;
if (pc.length > 1 && pc.some(function (sc) { return sc.dn !== qc; })) M(ja.avisos, X, "info", "trecho " + oc + " é atravessado por derivação: fica com o maior DN das partes (" + qc + ")", [oc], null);
if (qc !== rc) { ja.ops.push({ op: "instAlterar", id: oc, dn: qc }); ja.opsDesfazer.push({ op: "instAlterar", id: oc, dn: rc }); }
});
Object.keys(Qa).forEach(function (oc) {
var pc = Qa[oc]; if (!pc || !pc.e || pc.e.tipo !== "acessorio" || pc.dn == null || pc.pend.length || (pc.pendH && pc.pendH.length) || pc.travado) return;
if (pc.dn !== pc.e.dn) { ja.ops.push({ op: "instAlterar", id: pc.e.acessorio, dn: pc.dn }); ja.opsDesfazer.push({ op: "instAlterar", id: pc.e.acessorio, dn: pc.e.dn }); }
});
if (ea === "auto") ja.formulaPerda = fb.formulasUsadas() || "auto";
if (W.prefixo) { ja.avisos.forEach(function (oc) { oc.id = String(oc.id).replace(/^af-/, W.prefixo + "-"); oc.sistema = X; }); ja.verificacoes.forEach(function (oc) { oc.id = String(oc.id).replace(/^af-/, W.prefixo + "-"); }); }
var nc = ja.trechos.map(function (oc) { return oc.status; }).concat(ja.pontos.map(function (oc) { return oc.status; })).concat(ja.verificacoes.map(function (oc) { return oc.status; }));
ja.status = nc.indexOf("reprovado") >= 0 ? "reprovado" : (nc.indexOf("pendente") >= 0 ? "pendente" : "ok");
if (ja.avisos.some(function (oc) { return oc.gravidade === "erro"; }) && ja.status === "ok") ja.status = "reprovado";
return ja;
}
function Q(T, U, V, W) {
var X = e(), Y = f(), Z = X.agua(X.T_PADRAO_C), _ = { status: "pendente", vazao_ls: null, horas: null, dn: null, verificacoes: [], avisos: [], passos: [] };
var $ = "alimentador predial: reposição do consumo diário (6.7.2)";
function aa(pa, qa, ra, sa, ta) { _.verificacoes.push({ sistema: "agua_fria", alvo: "alimentador", nome: $, valor: pa, limite: qa, unidade: "kPa", eta: pa && qa ? qa / pa : null, ok: ra, status: ra === null ? "pendente" : (ra ? "ok" : "reprovado"), passos: sa, fonte: ta || null }); }
var ba = W.consulta("af.alimentador.reposicao_h", { uso: V || "" }, "horas_max", "alimentador predial");
if (!ba.ok) { aa(null, null, null, ["pendente: " + ba.motivo], null); return _; }
_.horas = d(ba.valor, null);
var ca = T ? d(T.volumeReposicao_L, null) : null;
if (ca != null && ca > U) { _.passos.push("volume a repor adotado = reservação instalada (" + j(ca) + " L), maior que o consumo diário (" + j(U) + " L): lado seguro"); U = ca; }
_.vazao_ls = U / (_.horas * R);
_.passos.push("Q = volume a repor ÷ (" + _.horas + " h × 3600) = " + j(U) + " L ÷ " + j(_.horas * R) + " s = " + k(_.vazao_ls) + " L/s");
if (!T || d(T.pressao_kpa, null) == null || d(T.comprimento_m, null) == null) {
W.pendencia("entrada.alimentador", "pressão mínima da rede pública e/ou traçado do alimentador (comprimento, desnível) não informados: o alimentador predial (" + k(_.vazao_ls) + " L/s em ≤ " + _.horas + " h) não foi dimensionado", "alimentador predial");
aa(null, null, null, _.passos.concat(["pendente: informe entrada.alimentador.pressao_kpa (pressão MÍNIMA da rede pública), comprimento_m e desnivel_m"]), ba.fonte);
return _;
}
var da = W.consulta("af.pressao.dinamica_minima_rede", null, "valor", "alimentador predial");
if (!da.ok) { aa(null, null, null, _.passos.concat(["pendente: " + da.motivo]), null); return _; }
var ea = T.material || "pvc_soldavel", fa = Y.MATERIAIS[ea], ga = d(T.comprimento_m, 0), ha = d(T.desnivel_m, 0), ia = d(T.pressao_kpa, 0), ja = d(da.valor, 0);
var ka = i().criar(W, Z, "auto", function () {}), la = null, ma = null;
(fa ? fa.dns.slice().sort(function (pa, qa) { return pa - qa; }) : []).forEach(function (pa) {
if (la) return;
var qa = ka.di(ea, pa, "alimentador predial"); if (qa == null) return;
var ra = ka.distribuida(_.vazao_ls, qa, ga, ea, "alimentador predial"); if (!ra) return;
var sa = c(T.conexoes).reduce(function (ua, va) { var wa = ka.local(va, ea, pa, ra.J, ra.v, "alimentador predial"); return ua + (wa ? wa.perda_m : 0); }, 0);
var ta = ia - X.mParaKpa(ha + ra.hf + sa, Z.rho);
ma = { dn: pa, resid: ta, hf: ra.hf + sa, v: ra.v };
if (ta >= ja) la = ma;
});
var na = la || ma;
if (!na) { aa(null, ja, null, _.passos.concat(["pendente: material " + ea + " sem diâmetro interno tabelado"]), da.fonte); return _; }
_.dn = la ? la.dn : null;
var oa = _.passos.concat(["DN " + na.dn + ": v = " + j(na.v) + " m/s; perda = " + k(na.hf) + " m; pressão na chegada = " + j(ia) + " kPa − ρg·(desnível " + j(ha) + " m + perda) = " + j(na.resid) + " kPa ≥ " + j(ja) + " kPa"]);
aa(na.resid, ja, !!la, oa, ba.fonte);
_.status = la ? "ok" : "reprovado";
if (!la) _.avisos.push({ gravidade: "erro", texto: "a pressão mínima da rede pública (" + j(ia) + " kPa) não repõe o consumo diário em " + _.horas + " h com nenhum DN de " + (fa ? fa.nome : ea), corrigir: { texto: "cisterna com recalque, ou confirmar com a concessionária uma pressão maior" } });
else if (d(T.dn, null) != null && d(T.dn, 0) < la.dn) _.avisos.push({ gravidade: "erro", texto: "alimentador predial desenhado em DN " + T.dn + ": precisa de DN " + la.dn + " para repor o consumo em " + _.horas + " h", corrigir: { texto: "trocar o alimentador para DN " + la.dn } });
return _;
}
var R = 3600;
var S = { VERSAO: 1, alimentador: Q, METODOS: K, APARELHO_DA_FAMILIA: s, aparelhoDaFamilia: C, adotadoRA: w, grupoDaFamilia: I, CONECTOR_ALIMENTACAO: J, calcular: P };
a.HidAF = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
