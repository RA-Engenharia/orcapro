/*RA:8a9db5020354ec79fb3573949d9dca2e:de7a61926b95716f0f46da5205ccdd2c*/
(function (a) {
"use strict";
function b(h, i) {
if (a[h]) return a[h];
if (typeof require === "function") { try { return require(i); } catch (j) {} }
return null;
}
function c(h) { return Array.isArray(h) ? h : []; }
function d(h) { return h == null ? h : JSON.parse(JSON.stringify(h)); }
var e = {
pesos: "Vazão de projeto da água fria pelo método dos pesos (NBR 5626:1998, Anexo A), adotado como método reconhecido conforme a NBR 5626:2020, que deixa a escolha do método ao projetista.",
consumo_maximo: "Vazão de projeto da água fria pelo consumo máximo possível (todos os pontos abertos ao mesmo tempo).",
esgoto: "Esgoto dimensionado pelo método tabular da NBR 8160:1999 (Unidades Hunter de Contribuição × DN, tabelas conferidas no texto da norma). O método hidráulico (Anexo B, alternativo) não foi aplicado: as tabelas binomiais B.1 a B.3 não estão transcritas."
};
function f(h) {
var i = b("BimInst", "./biminst.js"), j = b("HidNormas", "./hidnormas.js"), k = b("HidPrograma", "./hidprograma.js");
var l = b("HidAF", "./hidaf.js"), m = b("HidES", "./hides.js"), n = b("HidBombas", "./hidbombas.js");
var o = b("HidAQ", "./hidaq.js"), p = b("HidAP", "./hidap.js"), q = b("HidPerda", "./hidperda.js");
h = h || {};
var r = h.modelo || {}, s = r.estado || {}, t = h.opcoes || {};
var u = j.contexto();
var v = i.rede(s, r.avaliarFam);
var w = { versao: 1, ok: false, fixture: !!u.fixture, normas: [], premissas: [], programa: null, sistemas: { agua_fria: null, esgoto: null, agua_quente: null, pluvial: null }, recalque: null,
verificacoes: [], avisos: [], pendencias: [], ops: [], opsDesfazer: [], resumo: null };
w.decisoesAutomaticas = c(h.decisoesAutomaticas);
var x = b("HidInc", "./hidinc.js"); if (x && h.incendio) h = x.gancho(h, u, w);
c(h.incendio && h.incendio.confirmacoesRT).forEach(function (xa) {
if (xa && xa.item && !w.premissas.some(function (ya) { return ya.origem === "confirmacao_rt" && ya.item === xa.item; })) w.premissas.push({ item: xa.item, valor: (xa.justificativa || "sem justificativa") + " — responsável: " + (xa.responsavel || "não informado"), origem: "confirmacao_rt" });
});
function y(xa) {
if (!xa.status) xa.status = xa.ok ? "ok" : (c(xa.verificacoes).some(function (ya) { return ya.status === "reprovado"; }) || c(xa.avisos).some(function (ya) { return ya.gravidade === "erro"; }) ? "reprovado" : "pendente");
c(xa.verificacoes).forEach(function (ya) { w.verificacoes.push(ya); });
c(xa.avisos).forEach(function (ya) { w.avisos.push(ya); });
c(xa.premissas).forEach(function (ya) { if (!w.premissas.some(function (za) { return za.item === ya.item; })) w.premissas.push(ya); });
}
function z(xa, ya, za, Aa, Ba) { w.avisos.push({ id: "hd-" + w.avisos.length, sistema: xa, gravidade: ya, texto: za, elementos: Aa || [], corrigir: Ba || null }); }
var A = {}, B = h.aparelhos || {};
c(s.familias).forEach(function (xa) { var ya = B[xa.id] ? k.grupo(B[xa.id]) : l.grupoDaFamilia(xa.famId); if (ya) A[ya] = (A[ya] || 0) + 1; });
if (h.programa) {
w.programa = k.calcular(h.programa, u, A);
c(w.programa.avisos).forEach(function (xa) { z("programa", xa.gravidade, xa.texto, [], xa.corrigir); });
var C = c(h.pavimentos).map(function (xa) { return Number(xa.cota); }).sort(function (xa, ya) { return xa - ya; }), D = h.acessiveis || {};
var E = [];
c(s.familias).forEach(function (xa) {
var ya = B[xa.id] ? k.grupo(B[xa.id]) : l.grupoDaFamilia(xa.famId); if (!ya || ["bacia", "lavatorio", "mictorio", "chuveiro"].indexOf(ya) < 0) return;
var za = null; if (typeof r.avaliarFam === "function") { try { za = r.avaliarFam(xa.famId, xa.tipoId, xa.inst); } catch (Da) { za = null; } }
var Aa = (za && za.valores) || {}, Ba = Number(xa.inst && xa.inst.y != null ? xa.inst.y : xa.y), Ca = -1;
C.forEach(function (Da, Ea) { if (Ba >= Da - 1e-6) Ca = Ea; });
E.push({ id: xa.id, grupo: ya, famId: xa.famId, valores: Aa, pavimento: Ca, acessivel: D[xa.id] != null ? !!D[xa.id] : (Aa.Acessivel != null ? !!Aa.Acessivel : null) });
});
var F = k.acessibilidade(h.programa, E, u);
F.itens.forEach(function (xa) { w.programa.aparelhosMinimos.push(xa); });
F.pendencias.forEach(function (xa) { u.pendencia(xa.chave, xa.motivo, "acessibilidade"); });
F.verificacoes.forEach(function (xa) { w.verificacoes.push({ id: "ac-v" + w.verificacoes.length, sistema: "programa", alvo: xa.alvo, nome: xa.nome, valor: xa.valor, limite: xa.limite, unidade: xa.unidade, eta: null, ok: xa.ok, status: xa.status, passos: xa.passos, fonte: xa.fonte });
if (xa.corrigir) z("programa", "aviso", xa.nome + ": " + xa.passos[0], [xa.alvo], xa.corrigir); });
if (F.itens.some(function (xa) { return xa.status === "reprovado"; }) && w.programa.status === "ok") w.programa.status = "reprovado";
if (F.itens.some(function (xa) { return xa.status === "pendente"; }) && w.programa.status === "ok") w.programa.status = "pendente";
w.acessibilidade = F;
var G = {}; c(t.dispensas).forEach(function (xa) { G[xa] = 1; });
c(w.programa.aparelhosMinimos).forEach(function (xa) {
var ya = !!G[xa.aparelho] && xa.falta > 0;
if (ya) w.premissas.push({ item: "dispensa de " + xa.aparelho, valor: "faltam " + xa.falta + " — dispensado pelo RT", origem: "entrada" });
w.verificacoes.push({ id: "pg-v" + w.verificacoes.length, sistema: "programa", alvo: xa.aparelho, nome: "aparelhos mínimos (" + xa.aparelho + ")", valor: xa.noModelo, limite: xa.exigido, unidade: "un",
eta: xa.exigido && xa.noModelo ? xa.exigido / xa.noModelo : null, ok: xa.status === "pendente" ? null : (xa.falta === 0 || ya),
status: xa.status === "pendente" ? "pendente" : (xa.falta === 0 || ya ? "ok" : "reprovado"), passos: [xa.regra || "pendente: " + xa.base], fonte: xa.fonte || null });
});
if (w.programa.populacao && w.programa.populacao.origem === "entrada") w.premissas.push({ item: "população", valor: w.programa.populacao.valor + " pessoas", origem: "entrada" });
}
var H = h.aguaQuente || null, I;
var J = H && H.alimentacao && H.alimentacao.entradaAF ? [H.alimentacao].concat(c(H.alimentacao.outros)) : [];
if (o) J.forEach(function (xa, ya) {
var za = xa.entradaAF, Aa = h;
if (ya) { Aa = {}; Object.keys(h).forEach(function (Ca) { Aa[Ca] = h[Ca]; }); Aa.aguaQuente = {}; Object.keys(H).forEach(function (Ca) { Aa.aguaQuente[Ca] = H[Ca]; }); Aa.aguaQuente.alimentacao = xa; }
var Ba = o.demanda(o.calcular(Aa, j.contexto(), v, { programa: w.programa, soDemanda: true }));
I = I || { pontosExtra: {} };
I.pontosExtra[za] = Ba ? { aparelho: "aquecedor (" + za + ")", vazao_ls: Ba.vazao_ls, peso: Ba.peso, pressaoMin_kpa: (H.aquecedor || {}).pressaoMin_kpa,
fonte: { doc: "soma da água quente a jusante do aquecedor (HidAQ)", tipo: "calculado" } }
: { aparelho: "aquecedor (" + za + ")" };
if (!Ba) u.pendencia("agua_quente.demanda", "a demanda da água quente na saída do aquecedor não foi calculada (vazão de ponto pendente): a água fria do aquecedor fica sem consumo", "água fria — aquecedor " + za);
});
if (J.length > 1) z("agua_quente", "aviso", "há " + J.length + " aquecedores no modelo: a água fria já conta o consumo de todos; as pressões da água quente são as da rede do " + J[0].entradaAF, J.slice(1).map(function (xa) { return xa.entradaAF; }), null);
if (h.pontosExtraAF && typeof h.pontosExtraAF === "object") {
I = I || { pontosExtra: {} }; I.pontosExtra = I.pontosExtra || {};
Object.keys(h.pontosExtraAF).forEach(function (xa) { if (!I.pontosExtra[xa]) I.pontosExtra[xa] = h.pontosExtraAF[xa]; });
}
var K = l.calcular(h, u, v, I), L = m.calcular(h, u, v);
w.sistemas.agua_fria = K; w.sistemas.esgoto = L;
var M = o ? o.calcular(h, u, v, { programa: w.programa, af: K }) : null;
if (M && M.status !== "vazio") {
var N = o.misturadores(K, M, H || {}, u);
M.misturadores = N.lista; N.verificacoes.forEach(function (xa) { M.verificacoes.push(xa); });
if (N.verificacoes.some(function (xa) { return xa.status === "reprovado"; })) M.status = "reprovado";
else if (M.status === "ok" && N.verificacoes.some(function (xa) { return xa.status === "pendente"; })) M.status = "pendente";
w.sistemas.agua_quente = M;
}
var O = p ? p.calcular(h, u, v) : null;
if (O && O.status !== "vazio") w.sistemas.pluvial = O;
if (h.recalque) {
var P = d(h.recalque);
P.bombas = h.recalque.bombas;
var Q = b("HidPressao", "./hidpressao.js");
if (!(P.bombas && P.bombas.length) && Q && Q.bombasRecalque) { P.bombas = Q.bombasRecalque(); if (P.bombas.length) w.premissas.push({ item: "catálogo de bombas do recalque", valor: P.bombas.length + " motobomba(s) centrífuga(s) do catálogo dos fabricantes (" + P.bombas.map(function (xa) { return xa.nome; }).join(", ") + ")", origem: "catalogo" }); }
if (P.vazao_m3h == null && P.consumoDiario_L == null && w.programa && w.programa.consumoDiario && w.programa.consumoDiario.L != null) {
P.consumoDiario_L = w.programa.consumoDiario.L;
w.premissas.push({ item: "consumo diário do recalque", valor: P.consumoDiario_L + " L/dia (do programa de necessidades)", origem: "norma" });
}
if (P.margemNpsh_m == null && t.margemNpsh_m != null) P.margemNpsh_m = t.margemNpsh_m;
w.recalque = n.calcular(P, u, v);
}
if (h.tratamento) {
var R = b("HidTrat", "./hidtrat.js"), S = d(h.tratamento), T = S.tipo === "ete" ? b("HidETE", "./hidete.js") : (S.tipo === "eta" ? b("HidETA", "./hideta.js") : R);
if (T) {
S.ctx = u;
if (S.populacao == null && !S.programa && h.programa && S.tipo !== "eta") S.programa = d(h.programa);
if (S.tipo === "ete" && S.populacao == null && w.programa && w.programa.populacao && w.programa.populacao.valor != null) { S.populacao = w.programa.populacao.valor; w.premissas.push({ item: "população da ETE", valor: S.populacao + " pessoas (do programa de necessidades)", origem: "norma" }); }
var U = T.calcular(S); delete S.ctx;
w.sistemas.tratamento = U; y(U);
}
}
var V = b("HidInd", "./hidind.js");
if (V && h.industrial) { var W = V.calcular(d(h.industrial), u); w.sistemas.industrial = W; y(W); }
if (V && h.gas) { var X = V.calcular(d(h.gas), u); w.sistemas.gas = X; y(X); }
var Y = b("HidChuva", "./hidchuva.js");
if (Y && h.chuva) { var Z = Y.calcular(d(h.chuva), u); w.sistemas.chuva = Z; y(Z); }
if (w.programa) {
var _ = l.CONECTOR_ALIMENTACAO || {}, $ = [];
c(s.familias).forEach(function (xa) {
if (!_[xa.famId]) return;
var ya = null; if (typeof r.avaliarFam === "function") { try { ya = r.avaliarFam(xa.famId, xa.tipoId, xa.inst); } catch (Oa) { ya = null; } }
var za = (ya && ya.valores) || {}, Aa = c(ya && ya.conectores).filter(function (Oa) { return Oa.id === "saida"; })[0];
var Ba = za.Volume_L != null ? Number(za.Volume_L) : (za.Capacidade_L != null ? Number(za.Capacidade_L) : null);
var Ca = c(ya && ya.conectores).filter(function (Oa) { return Oa.id === "entrada"; })[0];
var Da = za.DN_entrada != null && Number(za.DN_entrada) > 0 ? Number(za.DN_entrada) : (Ca && Number(Ca.dn) > 0 ? Number(Ca.dn) : null), Ea = null, Fa = null;
if (Ca && isFinite(Number(Ca.y)) && isFinite(Number(xa.y))) {
var Ga = r.estadoBruto || s, Ha = Number(xa.y) + Number(Ca.y), Ia = c(Ga.instalacoes && Ga.instalacoes.trechos);
var Ja = function (Oa) { var Pa = "bar-" + String(xa.id) + "-" + Oa + "-"; return function (Qa) { return !!Qa && ((Qa.barParte === Oa && String(Qa.bar) === String(xa.id)) || String(Qa.id).indexOf(Pa) === 0); }; };
var Ka = Ia.filter(Ja("alimentacao")).filter(function (Oa) { return [Oa.p1, Oa.p2].some(function (Pa) { return Pa && Math.abs(Number(Pa.y) - Ha) < 0.02; }); })[0];
var La = Ia.filter(Ja("extravasor"));
if (Ka && Number(Ka.dn) > 0) Fa = Number(Ka.dn);
if (Fa && La.length) {
var Ma = -Infinity, Na = 0;
La.forEach(function (Oa) { [Oa.p1, Oa.p2].forEach(function (Pa) { if (Pa && Number(Pa.y) > Ma) { Ma = Number(Pa.y); Na = Number(Oa.dn) || 0; } }); });
if (Ma > -Infinity && Na > 0) Ea = Math.round(((Ha - Fa / 2000) - (Ma + Na / 2000)) * 1000 * 10) / 10;
}
}
$.push({ id: xa.id, volume_L: isFinite(Ba) ? Ba : null, diametro_m: za.Diametro != null && isFinite(Number(za.Diametro)) ? Number(za.Diametro) : null, ySaida_m: Aa && isFinite(Number(Aa.y)) ? Number(Aa.y) : null,
compartimentos: za.Compartimentos != null ? Number(za.Compartimentos) : null, funcao: (h.reservatorios || {})[xa.id] || null,
dnEntrada: Da != null ? Da : Fa, sepModelo_mm: Ea, familia: xa });
});
var aa = b("HidFamilias", "./hidfamilias.js"), ba = null, ca = [];
try { ba = aa && aa.porId ? aa.porId("hid-caixa-dagua") : null; } catch (xa) { ba = null; }
if (ba) c(ba.tipos).forEach(function (xa) { var ya = xa.valores && Number(xa.valores.Volume_L); if (isFinite(ya)) ca.push({ volume_L: ya, nome: xa.nome }); });
var da = k.verificarReservatorios(w.programa, $, ca, !!(h.alimentacao && h.alimentacao.saidaConsumoAcimaReserva), u, h.programa && h.programa.uso);
c(da.avisos).forEach(function (xa) { z("programa", xa.gravidade, xa.texto, [xa.alvo], xa.corrigir); });
function f1(xa) { return xa == null ? "?" : String(Math.round(xa * 10) / 10).replace(".", ","); }
$.forEach(function (xa) {
var ya = "separação atmosférica na entrada do reservatório (Tabela 1)";
if (xa.dnEntrada == null) { u.pendencia("modelo.reservatorio[" + xa.id + "].entrada", "DN da entrada do reservatório não identificado", "separação atmosférica"); w.verificacoes.push({ id: "rs-v" + w.verificacoes.length, sistema: "programa", alvo: xa.id, nome: ya, valor: null, limite: null, unidade: "mm", eta: null, ok: null, status: "pendente", passos: ["pendente: DN da entrada desconhecido"], fonte: null }); return; }
var za = j.consulta("materiais.diametro_interno", { material: "pvc_soldavel", dn: xa.dnEntrada }, "di_mm"), Aa = za.ok ? Number(za.valor) : xa.dnEntrada;
var Ba = u.linhas("af.separacao_atmosferica", null, "separação atmosférica " + xa.id), Ca = null;
if (Ba) { var Da = Ba.filter(function (Ka) { return Ka.d_max_mm !== "*" && Aa <= Number(Ka.d_max_mm); }).sort(function (Ka, La) { return Ka.d_max_mm - La.d_max_mm; })[0] || Ba.filter(function (Ka) { return Ka.d_max_mm === "*"; })[0];
if (Da) Ca = Da.s_min_mm != null ? Number(Da.s_min_mm) : Number(Da.s_fator_d) * Aa; }
var Ea = u.consulta("af.separacao.obstaculo_fator", null, "valor", "separação atmosférica " + xa.id), Fa = Ea.ok ? Number(Ea.valor) * Aa : null;
var Ga = xa.familia && h.alimentacao && h.alimentacao.separacaoAtmosferica_mm != null ? Number(h.alimentacao.separacaoAtmosferica_mm) : null, Ha = false;
if (Ga == null && xa.sepModelo_mm != null) { Ga = xa.sepModelo_mm; Ha = true; }
var Ia = ["entrada DN " + xa.dnEntrada + " (d = " + f1(Aa) + " mm" + (za.ok ? "" : ", DN usado como d — sem diâmetro interno tabelado") + "): S ≥ " + f1(Ca) + " mm; obstáculo lateral L ≥ " + f1(Fa) + " mm (NBR 5626:2020, Tabela 1 e Figuras 3/4)"];
if (Ha) {
Ia.push("S medida no modelo = " + f1(Ga) + " mm: da geratriz de baixo do tubo de entrada (boia) à geratriz de cima do extravasor lançados pelo barrilete");
if (!w.premissas.some(function (Ka) { return Ka.item === "separação atmosférica medida (" + xa.id + ")"; })) w.premissas.push({ item: "separação atmosférica medida (" + xa.id + ")", valor: f1(Ga) + " mm até a geratriz de baixo do tubo de entrada; a saída da torneira de boia fica abaixo dele (a S real é menor): conferir a cota de saída da boia do fabricante — exigido S ≥ " + f1(Ca) + " mm", origem: "padrao_motor" });
}
if (Ca == null) { w.verificacoes.push({ id: "rs-v" + w.verificacoes.length, sistema: "programa", alvo: xa.id, nome: ya, valor: null, limite: null, unidade: "mm", eta: null, ok: null, status: "pendente", passos: Ia.concat(["pendente: tabela de separação atmosférica"]), fonte: null }); return; }
if (Ga == null) {
u.pendencia("modelo.reservatorio[" + xa.id + "].separacaoAtmosferica", "cota da entrada × extravasor não está no modelo: separação atmosférica S ≥ " + f1(Ca) + " mm e L ≥ " + f1(Fa) + " mm não verificadas", "separação atmosférica");
w.verificacoes.push({ id: "rs-v" + w.verificacoes.length, sistema: "programa", alvo: xa.id, nome: ya, valor: null, limite: Ca, unidade: "mm", eta: null, ok: null, status: "pendente", passos: Ia.concat(["pendente: informe a separação da entrada (entrada.alimentacao.separacaoAtmosferica_mm) ou use família com a cota do extravasor"]), fonte: j.fonte("af.separacao_atmosferica") });
return;
}
var Ja = Ga >= Ca;
w.verificacoes.push({ id: "rs-v" + w.verificacoes.length, sistema: "programa", alvo: xa.id, nome: ya, valor: Ga, limite: Ca, unidade: "mm", eta: Ca / Ga, ok: Ja, status: Ja ? "ok" : "reprovado", passos: Ha ? Ia : Ia.concat(["S informada = " + Ga + " mm"]), fonte: j.fonte("af.separacao_atmosferica") });
if (!Ja) z("programa", "erro", "separação atmosférica da entrada do reservatório " + xa.id + " = " + Ga + " mm < " + Ca + " mm (refluxo para a rede pública)", [xa.id], { texto: "subir a entrada para ≥ " + Ca + " mm acima do extravasor" });
});
if (w.programa.consumoDiario && w.programa.consumoDiario.L != null) {
var ea = l.alimentador(h.alimentador, w.programa.consumoDiario.L, h.programa && h.programa.uso, u);
w.alimentador = ea;
c(ea.verificacoes).forEach(function (xa) { xa.id = "al-v" + w.verificacoes.length; w.verificacoes.push(xa); });
c(ea.avisos).forEach(function (xa) { z("alimentador", xa.gravidade, xa.texto, xa.elementos || [], xa.corrigir); });
}
da.pendencias.forEach(function (xa) { u.pendencia(xa.chave, xa.motivo, "reservatório"); });
da.premissas.forEach(function (xa) { w.premissas.push(xa); });
da.verificacoes.forEach(function (xa) {
w.verificacoes.push({ id: "rs-v" + w.verificacoes.length, sistema: "programa", alvo: xa.alvo, nome: xa.nome, valor: xa.valor, limite: xa.limite, unidade: xa.unidade,
eta: xa.valor && xa.limite ? xa.limite / xa.valor : null, ok: xa.ok, status: xa.status, passos: xa.passos, fonte: xa.fonte });
if (xa.status === "reprovado") z("programa", "erro", xa.nome + ": " + xa.passos.join("; "), [xa.alvo], xa.corrigir);
});
w.reservatorios = { modelo: $, verificacoes: da.verificacoes };
}
if (K.status !== "vazio") {
w.premissas.push({ item: "método de vazão da água fria", valor: e[K.metodoVazao] || K.metodoVazao, origem: t.metodoVazao ? "entrada" : "padrao_motor" });
w.premissas.push({ item: "fórmula de perda de carga", valor: K.formulaPerda, origem: t.formulaPerda ? "entrada" : "padrao_motor" });
w.premissas.push({ item: "temperatura da água", valor: K.temperatura_C + " °C", origem: t.temperatura_C != null ? "entrada" : "padrao_motor" });
}
if (L.status !== "vazio") w.premissas.push({ item: "método do esgoto", valor: e.esgoto, origem: "padrao_motor" });
var fa = [w.sistemas.agua_quente, w.sistemas.pluvial];
[K, L, w.recalque].concat(fa).forEach(function (xa) { c(xa && xa.premissas).forEach(function (ya) { if (!w.premissas.some(function (za) { return za.item === ya.item; })) w.premissas.push(ya); }); });
[K, L, w.recalque].concat(fa).forEach(function (xa) {
if (!xa) return;
c(xa.verificacoes).forEach(function (ya) { w.verificacoes.push(ya); });
c(xa.avisos).forEach(function (ya) { w.avisos.push(ya); });
});
var ga = b("HidPressao", "./hidpressao.js");
if (ga) { try { ga.diagnosticar(w, h, v); } catch (xa) { z("agua_fria", "aviso", "pressurização: o diagnóstico falhou (" + xa.message + ") — as opções de correção da pressão não foram montadas", [], { texto: "dimensionar de novo; se repetir, informar o suporte" }); } }
var ha = {};
var ia = fa.concat(w.sistemas.incendio && w.sistemas.incendio.aplicavel ? [w.sistemas.incendio] : [], w.sistemas.industrial && w.sistemas.industrial.aplicavel ? [w.sistemas.industrial] : []);
[K, L].concat(ia).forEach(function (xa) { c(xa && xa.ops).forEach(function (ya) { if (ha[ya.id]) { z("geral", "erro", "trecho " + ya.id + " recebeu DN de dois sistemas", [ya.id], null); return; } ha[ya.id] = 1; w.ops.push(ya); }); });
[K, L].concat(ia).forEach(function (xa) { c(xa && xa.opsDesfazer).forEach(function (ya) { w.opsDesfazer.push(ya); }); });
w.opsDesfazer.reverse();
var ja = c(s.instalacoes && s.instalacoes.trechos), ka = [];
ja.forEach(function (xa) { if (xa.sistema === "pluvial" && xa.material === "pvc_esgoto") ka.push(xa.id); });
if (ka.length) {
var la = j.consulta("tubo.nbr5688.series", { material: "pvc_esgoto" }, "pluvial");
if (!la.ok) u.consulta("tubo.nbr5688.series", { material: "pvc_esgoto" }, "pluvial", "pluvial em série normal");
else {
u.consulta("tubo.nbr5688.series", { material: "pvc_esgoto" }, "pluvial", "pluvial em série normal");
var ma = la.valor === true;
w.verificacoes.push({ id: "tb-v" + w.verificacoes.length, sistema: "pluvial", alvo: ka[0], nome: "série do tubo de água pluvial (NBR 5688)", valor: null, limite: null, unidade: "", eta: null, ok: ma, status: ma ? "ok" : "reprovado",
passos: ["trechos " + ka.join(", ") + " em PVC série normal (" + (la.linha.usos || "") + "): a NBR 5688 dá a água pluvial à série reforçada (CT 75 °C)"], fonte: la.fonte });
if (!ma) z("pluvial", "erro", "água pluvial em PVC série normal nos trechos " + ka.join(", ") + " (NBR 5688: pluvial é série reforçada)", ka,
{ texto: "trocar para PVC série reforçada (SR)", ops: ka.map(function (xa) { return { op: "instAlterar", id: xa, material: "pvc_serie_r" }; }) });
}
}
if (q && q.conferirCatalogo) {
var na = {};
ja.forEach(function (xa) { var ya = xa.material + "|" + xa.dn; if (!na[ya]) na[ya] = { material: xa.material, dn: xa.dn, ids: [] }; na[ya].ids.push(xa.id); });
Object.keys(na).forEach(function (xa) {
var ya = na[xa], za = q.conferirCatalogo(ya.material, ya.dn); if (!za || !za.divergencias.length) return;
z("geral", "aviso", "catálogo × norma do tubo " + ya.material + " DN " + ya.dn + ": " + za.divergencias.map(function (Aa) { return Aa.texto; }).join(" · ") + " — o cálculo usa o Di da norma (dem − 2·(e_mín + tol))", ya.ids,
{ texto: "conferir com o fabricante; na compra, exigir tubo conforme a norma (" + (za.fonte && za.fonte.doc ? za.fonte.doc : "norma do produto") + ")" });
});
}
w.pecasSemCalculo = [];
if (h.memorial === true) {
var oa = b("HidBiblioteca", "./biminstbiblioteca.js"), pa = [];
try { pa = oa && oa.pecasSemCalculo ? oa.pecasSemCalculo(s) : []; } catch (xa) { pa = []; }
pa.forEach(function (xa) {
w.pecasSemCalculo.push(xa);
w.avisos.push({ id: "peca-sem-calculo-" + xa.id, sistema: "geral", gravidade: "aviso", texto: "peça sem cálculo: " + xa.nome + " (" + xa.id + ") — " + xa.motivo, elementos: [xa.id],
corrigir: { texto: "mapear a peça para um tipo do motor ou trocar pela equivalente do OrçaPRO (a posição e as ligações ficam)", acao: { tipo: "semCalculo", id: xa.id, famId: xa.famId, equivalente: xa.equivalente || null } } });
});
}
w.normas = u.normas();
if (w.sistemas.agua_quente) c(w.sistemas.agua_quente.catalogos).forEach(function (xa) { w.normas.push({ chave: "catalogo:" + xa.json, titulo: xa.uso, norma: xa.fabricante + " — " + xa.linha, edicao: xa.edicao || "", doc: xa.texto, url: xa.url || "", pagina: "", tabela: "", tipo: "secundaria", unidade: "" }); });
w.pendencias = u.pendencias();
var qa = w.normas.filter(function (xa) { return xa.tipo === "secundaria"; });
if (qa.length) z("geral", "aviso", qa.length + " de " + w.normas.length + " tabela(s) de norma usadas vêm de FONTE SECUNDÁRIA (transcrição de terceiros, com página): conferir na norma antes de assinar", [],
{ texto: "comprar/consultar a norma (convênio Confea) e trocar a fonte para primária" });
var ra = w.normas.filter(function (xa) { return xa.exemplarLicenciado === false; });
if (ra.length) z("geral", "aviso", ra.length + " tabela(s) conferida(s) no texto da norma (" + ra.map(function (xa) { return xa.norma + (xa.edicao ? ":" + xa.edicao : ""); }).filter(function (xa, ya, za) { return za.indexOf(xa) === ya; }).join(", ") + ") em cópia NÃO licenciada: a RA precisa do exemplar próprio antes de emitir", [],
{ texto: "adquirir o exemplar da norma (convênio Confea) e marcar exemplarLicenciado = true na fonte" });
if (w.fixture) z("geral", "erro", "TABELAS DE TESTE — NÃO É NORMA: este resultado foi calculado com a fixture de teste e não pode ir a memorial", [], null);
if (w.pendencias.length) z("geral", "aviso", w.pendencias.length + " valor(es) de norma ou de entrada pendente(s): o cálculo não está completo (ver pendências)", [], { texto: "completar as tabelas (dados-fonte/hidro/normas) ou a entrada" });
var sa = w.verificacoes.filter(function (xa) { return xa.status === "reprovado"; }).length, ta = w.verificacoes.filter(function (xa) { return xa.status === "pendente"; }).length;
var ua = w.avisos.filter(function (xa) { return xa.gravidade === "erro"; }).length;
var va = [K.status, L.status, w.recalque ? w.recalque.status : "ok", w.programa ? w.programa.status : "ok"].concat(fa.map(function (xa) { return xa ? xa.status : "ok"; })).concat(w.sistemas.incendio ? [w.sistemas.incendio.status] : []).concat(w.sistemas.tratamento ? [w.sistemas.tratamento.status] : []).concat(w.sistemas.industrial ? [w.sistemas.industrial.status] : []).concat(w.sistemas.gas ? [w.sistemas.gas.status] : []).concat(w.sistemas.chuva ? [w.sistemas.chuva.status] : []);
var wa = va.filter(function (xa) { return xa === "pendente" || xa === "reprovado"; }).length;
w.ok = !sa && !ua && !w.pendencias.length && !ta && !wa;
w.resumo = { sistemasNaoOk: wa, trechosAF: c(K.trechos).length, trechosES: c(L.trechos).length, alterados: w.ops.length, reprovadas: sa, pendentes: ta + w.pendencias.length, erros: ua,
trechosAQ: w.sistemas.agua_quente ? c(w.sistemas.agua_quente.trechos).length : 0, trechosAP: w.sistemas.pluvial ? c(w.sistemas.pluvial.trechos).length : 0,
statusAQ: w.sistemas.agua_quente ? w.sistemas.agua_quente.status : null, statusAP: w.sistemas.pluvial ? w.sistemas.pluvial.status : null,
statusAF: K.status, statusES: L.status, statusRecalque: w.recalque ? w.recalque.status : null, statusPrograma: w.programa ? w.programa.status : null };
return w;
}
var g = { VERSAO: 1, DECLARACOES: e, calcular: f };
a.HidDimensionar = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
