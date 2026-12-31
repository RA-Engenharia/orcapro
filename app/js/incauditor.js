/*RA:bdb4553a97fe01e687b433e3dd4c5900:7e56ef609dc9d1c02dbd3fefde64b8df*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c() { return b("IncRegras", "./incregras.js"); }
function d() { return b("IncGeo", "./incgeo.js"); }
function e() { return b("IncAuto", "./incauto.js"); }
function f() { return b("EsqAuto", "./esqauto.js"); }
function g() { return b("EsqRegras", "./esqregras.js"); }
function h(z) { return Array.isArray(z) ? z : []; }
function i(z, A) { var B = Number(z); return z != null && z !== "" && typeof z !== "boolean" && isFinite(B) ? B : A; }
function j(z) { return z == null ? "" : String(z); }
function k(z) { return (Math.round(z * 100) / 100).toFixed(2).replace(".", ","); }
function l(z) { return Math.round(z * 10000) / 10000; }
function m(z, A) { var B = z[0] - A[0], C = z[1] - A[1]; return Math.sqrt(B * B + C * C); }
function n(z, A, B) { return [z[0] + A[0] * B, z[1] + A[1] * B]; }
function o(z, A) { return z[0] * A[0] + z[1] * A[1]; }
var p = { critico: "erro", alto: "aviso", medio: "aviso", info: "aviso", pendente: "aviso" };
function q(z) {
var A = h(z.pts), B = null;
for (var C = 0; C < A.length; C++) { var D = A[(C + 1) % A.length], E = m(A[C], D); if (!B || E > B.l) B = { l: E, u: [(D[0] - A[C][0]) / (E || 1), (D[1] - A[C][1]) / (E || 1)] }; }
if (!B) return { largura: 0, comprimento: 0, irregular: true };
var F = B.u, G = [-F[1], F[0]], H = Infinity, I = -Infinity, J = Infinity, K = -Infinity;
A.forEach(function (N) { var O = o(N, F), P = o(N, G); H = Math.min(H, O); I = Math.max(I, O); J = Math.min(J, P); K = Math.max(K, P); });
var L = I - H, M = K - J;
return { largura: Math.min(L, M), comprimento: Math.max(L, M), irregular: i(z.area, L * M) / Math.max(1e-6, L * M) < 0.85 };
}
function r(z) { var A = /(\d+)\s*-\s*B/i.exec(j(z)); return A ? Number(A[1]) : null; }
function s(z) { var A = /(\d+)\s*-\s*A/i.exec(j(z)); if (A) return Number(A[1]); return /B\s*:?\s*C|-B/i.test(j(z)) ? 0 : null; }
function t(z) {
z = z || {};
var A = c(), B = d(), C = e(), D = f(), E = g(), F = z.estado, G = z.avaliarFam, H = z.dados || {};
var I = C.leitura(F, G, H), J = j(H.divisao).toUpperCase(), K = C.medidasDoModelo(I, J), L = A.classificar(H, K), M = [];
var N = E && E.CRITERIOS && E.CRITERIOS.descontoVaoLivre ? E.CRITERIOS.descontoVaoLivre.valor : 0.05;
function O(aa, ba, ca, da, ea, fa, ga, ha) {
M.push({ tipo: aa, codigo: aa, gravidade: p[ba] || "aviso", peso: ba, nivel: ca || "A", nivelRotulo: A.rotuloNivel(ca || "A"), titulo: da, texto: ea + (fa ? " (" + fa + ")" : ""), fonte: fa || "", pecas: h(ga).map(String), solucoes: h(ha) });
}
function P(aa, ba) { return { id: "nota-" + aa, texto: ba }; }
function Q(aa, ba) { var ca = C.gerar({ estado: ba || F, avaliarFam: G, dados: H, so: aa, loteId: "corr" }); return ca.ok ? ca.ops : []; }
function R(aa) {
var ba = a.BimEdit;
if (!aa.length || !h(z.ops).length || !ba || !ba.aplicar) return aa;
try {
var ca = ba.aplicar(JSON.parse(JSON.stringify(z.ops.concat(aa))));
return aa.concat(Q(["saida", "luminaria", "orientacao"], ca));
} catch (da) { return aa; }
}
function S(aa) { var ba = {}; Object.keys(F || {}).forEach(function (ca) { ba[ca] = F[ca]; }); ba.familias = h(F && F.familias).filter(function (ca) { return ca && aa.indexOf(String(ca.id)) < 0; }); return ba; }
var T = {}; I.ambientes.forEach(function (aa) { T[aa.id] = aa; });
L.pendencias.forEach(function (aa) {
if (aa.codigo === "INC_OCUPACAO_AUSENTE") {
var ba = C.sugerirDivisao(I, H), ca = ba.sugestoes.map(function (da) {
var ea = A.divisoes().filter(function (fa) { return fa.divisao === da.divisao; })[0] || {};
return { id: "div-" + da.divisao, texto: "Definir a divisão como " + da.divisao + " — " + (ea.descricao || "") + " (confiança " + da.confianca + ")", muda: da.motivo + "." + (da.divisao === "A-1" ? " A residência unifamiliar é isenta das medidas (CBMMG IT 01 A.4.1); desfaz em Dados da edificação." : " Passa a valer a tabela da divisão; desfaz em Dados da edificação."), dados: { divisao: da.divisao } };
});
O(aa.codigo, "critico", "X", "Divisão de ocupação não informada", aa.texto + " Nenhuma medida foi auditada: informe a divisão e audite de novo (residência unifamiliar, A-1, é isenta — IT 01 A.4.1)." + (ca.length ? "" : " " + ba.motivo), aa.fonte, I.ambientes.slice(0, 4).map(function (da) { return da.id; }),
ca.length ? ca : [P("div", "Informe a divisão (ex.: A-1 residência, D-1 escritório, C-1 comércio) em Incêndio › Dados da edificação.")]);
}
else if (aa.codigo === "INC_ALTURA_AREA_AUSENTE") O(aa.codigo, "alto", "X", "Altura ou área da edificação sem dado", aa.texto, aa.fonte, I.ambientes.slice(0, 4).map(function (da) { return da.id; }), [P("alt", "Informe a altura e a área total em Dados da edificação (ou modele os pavimentos e ambientes).")]);
else if (aa.codigo === "INC_CARGA_ASSUMIDA" || aa.codigo === "INC_CARGA_AUSENTE") O(aa.codigo, "medio", "C", "Carga de incêndio assumida", aa.texto, aa.fonte, [],
L.cargaAssumida ? [{ id: "carga", texto: "Adotar a atividade \"" + L.cargaAssumida.descricao + "\" (" + L.cargaAssumida.qfi + " MJ/m², a maior da divisão)", muda: "Fixa a carga assumida em Dados da edificação (lado seguro); troque pela atividade real quando a souber.", dados: { atividade: L.cargaAssumida.i } }] : [P("qfi", "Escolha a atividade (IT 09, Tabela A.1) em Dados da edificação: o risco e o extintor seguem dela.")]);
});
if (!L.divisao) return $();
if (L.isentaA1) {
O("INC_A1_ISENTA", "info", "A", "Residência unifamiliar (A-1): isenta", "A residência exclusivamente unifamiliar é isenta das medidas de segurança contra incêndio e pânico (extintor, iluminação, sinalização e saídas não são exigidos pelo CBMMG). Áreas comuns de condomínio (guarita, salão de festas) seguem a regra normal.", "CBMMG IT 01 A.4.1", [], [P("a1", "Se a edificação tiver outro uso, mude a divisão em Dados da edificação.")]);
return $();
}
O("INC_PSCIP_TIPO", "info", "A", "Nível de risco " + L.nivel.nivel + " · processo " + L.pscip.tipo, "Divisão " + (L.divisao || "?") + ", altura " + k(L.altura) + " m, área " + k(L.area) + " m², população " + (L.populacao != null ? Math.ceil(L.populacao - 1e-9) : "?") + ", carga " + (L.qfi != null ? L.qfi + " MJ/m² (risco " + L.risco.rotulo.toLowerCase() + ")" : "?") + ". " + L.nivel.motivos.join("; ") + ". Documento: " + L.pscip.documento + ". Não avaliado: " + L.nivel.naoAvaliado + ".", L.nivel.fonte + "; " + L.pscip.fonte, [], [P("pscip", "Composição do PSCIP: IT 03 (não lida pela RA) — conferir a lista de documentos.")]);
if (L.divisao) {
["Alarme de Incêndio", "Detecção de Incêndio", "Hidrantes e Mangotinhos", "Chuveiros Automáticos", "Brigada de Incêndio", "Controle de Materiais de Acabamento e de Revestimento", "Compartimentação Horizontal", "Compartimentação Vertical", "Segurança Estrutural contra Incêndio", "Acesso de Viaturas", "Plano de Intervenção de Incêndio", "Controle de Fumaça"].forEach(function (aa) {
var ba = A.medida(L.divisao, L.altura, aa, { area: L.area, populacao: L.populacao != null ? L.populacao : NaN, ate2005: !!H.ate2005 }); if (!ba.exige) return;
O("INC_NAO_PROJETADO", "info", "X", aa + ": exigida pela tabela" + (ba.nota ? " (com nota)" : ""), "A IT 01 exige \"" + aa + "\" (célula " + ba.celula + (ba.nota ? "; " + ba.nota : "") + "). Este motor não a projeta" + (/Hidrantes|Chuveiros/.test(aa) ? ": use Hidráulica › Incêndio (hidrantes/chuveiros)" : " (IT específica não lida pela RA)") + " — a nota da célula decide se vale para esta edificação.", ba.fonte, [], [P("np-" + aa.length, "Projete a medida pela IT específica ou confirme pela nota que ela não se aplica.")]);
});
}
var U = function (aa) { return I.pavs[aa] ? I.pavs[aa].nome : "pavimento " + (aa + 1); };
K.pavimentos.forEach(function (aa) {
var ba = I.rede(aa); if (!ba) return;
var ca = h(I.saidas[aa]), da = ba.lista.filter(function (yb) { return !!T[ba.amb[yb]]; });
var ea = 0; I.ambientes.forEach(function (yb) { if (yb.pav === aa) { var zb = K.porAmb[yb.id]; if (zb && zb.p != null) ea += zb.p; } });
var fa = L.divisao ? A.capacidade(L.divisao) : null;
if (L.exige.saidas.exige) {
var ga = ca.map(function (yb) { return yb.interno; }).filter(Boolean);
if (!ga.length) {
O("INC_SAI_SEM_SAIDA", "critico", "A", U(aa) + " sem saída", aa === I.acesso ? "Nenhuma porta em parede externa: o pavimento não tem saída para o exterior." : "Nenhuma escada (ambiente \"Escada\" ou escada modelada) chega a este pavimento: a distância até a saída não pôde ser medida." + (I.portasAltas.some(function (yb) { return yb.pav === aa; }) ? " A porta para fora daqui dá para uma sacada; se der para a rua, marque-a como entrada em Dados da edificação." : ""), "CBMMG IT 08 5.5", I.ambientes.filter(function (yb) { return yb.pav === aa; }).map(function (yb) { return yb.id; }).slice(0, 4),
(function () { var yb = aa === I.acesso ? x(I, { pav: aa, id: "-" }, null) : []; return yb.length ? [{ id: "porta0", texto: "Lançar a porta de saída (0,90 m, abrindo para fora) numa parede externa, com a placa e a luminária", ops: R(yb) }] : [P("sem", aa === I.acesso ? "Lance a porta de entrada numa parede externa (Arquitetura › Porta)." : "Modele a escada (ou o ambiente \"Escada\") que liga este pavimento à saída.")]; })());
} else {
var ha = B.distancias(ba, ga);
var ia = {}; B.semCaminho(ba, ha, function (yb) { return !!T[ba.amb[yb]]; }).forEach(function (yb) { ia[ba.amb[yb]] = (ia[ba.amb[yb]] || 0) + 1; });
Object.keys(ia).forEach(function (yb) {
var zb = T[yb], Ab = ba.lista.filter(function (Db) { return ba.amb[Db] === yb; }).length; if (ia[yb] < Ab * 0.5) return;
var Bb = D.gerar({ estado: F, avaliarFam: G, ambientes: [yb], loteId: "inc-porta-" + yb });
var Cb = Bb.ok ? Bb.ops.filter(function (Db) { return /porta/.test(j(Db.famId)); }) : [];
O("INC_SAI_SEM_CAMINHO", "critico", "A", "\"" + zb.nome + "\" sem caminho até a saída", "Do ambiente não se chega a nenhuma saída pela rede de portas e circulações (" + ia[yb] + " de " + Ab + " pontos presos).", "CBMMG IT 08 5.5 (rota de saída)", [yb],
Cb.length ? [{ id: "porta", texto: "Lançar a porta do ambiente", ops: Cb }] : [P("pr", "Abra uma porta do ambiente para a circulação.")]);
});
var ja = B.maisLonge(ba, ha, function (yb) { return !!T[ba.amb[yb]]; }), ka = ca.length;
var la = A.distanciaMaxima({ tipo: L.tipo.tipo, divisao: L.divisao || "D-1", terreo: aa === I.acesso, varias: ka >= 2, chuveiros: L.chuveiros, deteccao: L.deteccao });
var ma = true;
if (ja && la && ja.d > la.valor + 1e-6) {
ma = false;
var na = T[ja.amb], oa = aa === I.acesso ? x(I, na, ja.p) : [];
O("INC_SAI_DISTANCIA", "critico", "A", U(aa) + ": caminhamento de " + k(ja.d) + " m até a saída (máximo " + la.valor + " m)", "O ponto mais distante (em \"" + (na ? na.nome : "?") + "\") fica a " + k(ja.d) + " m de percurso da saída mais próxima; a Tabela 5 dá " + la.valor + " m para edificação tipo " + la.tipo + " (" + L.tipo.fonte + "), " + la.linha + ", " + la.coluna + ". A malha mede até ~5 % a mais que a geodésica (lado seguro)." + (L.tipo.informado ? "" : " TRRF e compartimentação não informados: tipo assumido."), la.fonte, [ja.amb].concat(ca.map(function (yb) { return yb.id; }).filter(function (yb) { return !/^escada:/.test(yb); })),
(oa.length ? [{ id: "saida", texto: "Acrescentar uma saída para o exterior perto do ponto (decisão do RT), com a placa e a luminária", ops: R(oa) }] : []).concat([P("dist", "Ou: prever detecção (IT 14) / chuveiros (IT 18), que aumentam o limite da Tabela 5, e informar em Dados da edificação.")]));
}
var pa = L.divisao ? A.saidas(L.divisao, L.altura) : null;
if (pa && !pa.pendente && aa >= I.acesso && ka < pa.n) {
var qa = pa.dispensavelAte36 && L.altura <= 36 && ma;
var ra = ja ? T[ja.amb] : null, sa = aa === I.acesso ? x(I, ra, ja ? ja.p : null) : [];
O("INC_SAI_NUM_SAIDAS", qa ? "medio" : "critico", "A", U(aa) + ": " + ka + " saída(s) — a Tabela 6 pede " + pa.n + " (" + pa.escada + ")", "Divisão " + L.divisao + " até " + (L.altura <= 12 ? "12" : "30") + " m: " + pa.n + " saída(s), escada " + pa.escada + "." + (qa ? " A nota F permite desconsiderar o número mínimo até 36 m quando as distâncias e as UP são atendidas (atendidas aqui) — fica como aviso." : ""), pa.fonte, ca.map(function (yb) { return yb.id; }),
(sa.length ? [{ id: "saida2", texto: "Acrescentar a segunda saída para o exterior, com a placa e a luminária", ops: R(sa) }] : []).concat([P("ns", "Crie a saída/escada adicional em lado oposto (≥ 10 m da outra).")]));
}
if (pa && !pa.pendente && pa.n >= 2 && ca.length >= 2) {
var ta = A.distanciaEntreSaidas();
for (var ua = 0; ua < ca.length; ua++) for (var va = ua + 1; va < ca.length; va++) if (ca[ua].centro && ca[va].centro && m(ca[ua].centro, ca[va].centro) < ta.valor - 1e-6)
O("INC_SAI_ENTRE_SAIDAS", "alto", "A", "Saídas " + ca[ua].id + " e " + ca[va].id + " a " + k(m(ca[ua].centro, ca[va].centro)) + " m uma da outra", "Com duas ou mais saídas exigidas, a distância mínima entre elas é " + ta.valor + " m.", ta.fonte, [ca[ua].id, ca[va].id], [P("es", "Afaste as saídas (lados opostos do pavimento).")]);
}
if (fa && L.populacao != null) {
var wa = A.unidades(ea, fa.acessos), xa = Math.max(A.larguraMinima(L.divisao).valor, wa * A.UP().valor), ya = ea <= 20 + 1e-9;
if (ya) xa = Math.max(A.larguraRestrita().valor, wa * A.UP().valor);
I.ambientes.filter(function (yb) { return yb.pav === aa && yb.tipo.id === "circulacao"; }).forEach(function (yb) {
var zb = q(yb);
if (zb.largura < xa - 0.005) O("INC_SAI_LARGURA", "critico", "A", "\"" + yb.nome + "\": largura " + k(zb.largura) + " m (mínimo " + k(xa) + " m)", "Acesso da rota de saída: N = P/C = " + Math.ceil(ea - 1e-9) + "/" + fa.acessos + " → " + wa + " UP × 0,55 m, nunca menos que " + k(ya ? A.larguraRestrita().valor : A.larguraMinima(L.divisao).valor) + " m" + (ya ? " (acesso restrito, ≤ 20 pessoas)" : "") + "." + (zb.irregular ? " Forma irregular: largura medida pela caixa do lado mais longo — conferir." : ""), (ya ? A.larguraRestrita().fonte : A.larguraMinima(L.divisao).fonte) + "; " + A.UP().fonte, [yb.id], [P("larg", "Alargue o corredor para " + k(xa) + " m (mova a parede) ou reduza a população declarada.")]);
});
ca.filter(function (yb) { return yb.v; }).forEach(function (yb) {
var zb = A.unidades(ea / Math.max(1, ca.length), fa.portas), Ab = A.portaVao(zb), Bb = yb.v.folha - N;
if (Bb < Ab.valor - 0.005) O("INC_SAI_PORTA_VAO", "alto", "A", "Porta de saída " + yb.id + ": vão livre ≈ " + k(Bb) + " m (mínimo " + k(Ab.valor) + " m)", "N = " + Math.ceil(ea / Math.max(1, ca.length) - 1e-9) + " pessoas / " + fa.portas + " → " + zb + " UP. Vão livre ≈ folha − " + k(N) + " m (critério RA).", Ab.fonte, [yb.id], W(yb.v, Ab.valor + N));
if (yb.v.folha > A.duasFolhasAcima().valor + 1e-6 && !/duas|2f/.test(j(yb.v.famId))) O("INC_SAI_PORTA_VAO", "alto", "A", "Porta " + yb.id + " com mais de " + k(A.duasFolhasAcima().valor) + " m numa folha só", "Porta de rota acima de 1,20 m deve ter duas folhas.", A.duasFolhasAcima().fonte, [yb.id], [P("2f", "Troque por porta de duas folhas.")]);
if (yb.v.correr) O("INC_SAI_PORTA_ROLO", "alto", "A", "Porta de saída " + yb.id + " de correr", "Porta de enrolar ou de correr é vedada na rota de saída (exceto porta de segurança para o logradouro, aberta no funcionamento, com placa).", "CBMMG IT 08 5.5.4.8", [yb.id], X(yb));
var Cb = yb.v.abreFora ? 1 : -1, Db = Cb === yb.lado;
if (Db && !/^A-(1|2)$/.test(L.divisao) && !yb.v.correr) O("INC_SAI_PORTA_SENTIDO", "critico", "A", "Porta de saída " + yb.id + " abre para dentro", "As portas das rotas de saída abrem no sentido do trânsito de saída (para fora).", "CBMMG IT 08 5.5.4.1", [yb.id], [{ id: "inverter", texto: "Inverter: abrir para fora", ops: [{ op: "instancia", id: yb.id, inst: { Abre_para_fora: !yb.v.abreFora } }] }]);
});
I.ambientes.filter(function (yb) { return yb.pav === aa; }).forEach(function (yb) {
var zb = K.porAmb[yb.id]; if (!zb || zb.p == null || zb.p <= 50) return;
w(I, yb).forEach(function (Ab) {
if (Ab.v.correr || Ab.tr.vizinho == null) return;
var Bb = Ab.v.abreFora ? 1 : -1;
if (Bb === Ab.tr.lado) O("INC_SAI_PORTA_SENTIDO", "critico", "A", "Porta " + Ab.v.id + " de \"" + yb.nome + "\" (" + Math.round(zb.p) + " pessoas) abre para dentro", "Sala com capacidade acima de 50 pessoas: a porta abre no sentido da saída.", "CBMMG IT 08 5.5.4.1", [Ab.v.id, yb.id], [{ id: "inverter", texto: "Inverter: abrir para a circulação", ops: [{ op: "instancia", id: Ab.v.id, inst: { Abre_para_fora: !Ab.v.abreFora } }] }]);
var Cb = A.unidades(zb.p, fa.portas), Db = A.portaVao(Cb), Eb = Ab.v.folha - N;
if (Eb < Db.valor - 0.005) O("INC_SAI_PORTA_VAO", "alto", "A", "Porta " + Ab.v.id + " de \"" + yb.nome + "\": vão livre ≈ " + k(Eb) + " m (mínimo " + k(Db.valor) + " m)", Math.round(zb.p) + " pessoas → " + Cb + " UP.", Db.fonte, [Ab.v.id], W(Ab.v, Db.valor + N));
});
});
if (L.grupo === "F" && ea > 200) O("INC_SAI_BARRA_ANTIPANICO", "pendente", "A", "Grupo F com " + Math.round(ea) + " pessoas: barra antipânico nas portas de saída (o modelo não a representa)", "Exigida barra antipânico (NBR 11785) nas portas de saída; a porta do modelo não tem esse acessório, então o motor não confere — especifique no memorial.", "CBMMG IT 08 5.5.4.7", ca.map(function (yb) { return yb.id; }), [P("bap", "Especifique a barra antipânico nas portas de saída (SINAPI insumo 39615 — só o material; a instalação: cotar).")]);
}
}
}
h(F && F.caixas).forEach(function (yb) {
if (!yb || (yb.tipo !== "escada" && yb.tipo !== "rampa")) return;
var zb = yb.tipo === "escada" ? i(yb.escada && yb.escada.par && yb.escada.par.base, 0) : i(yb.rampa && yb.rampa.par && yb.rampa.par.base, 0);
if (I.pavDe(zb + 0.05) !== aa) return;
if (yb.tipo === "escada") Z(yb, aa); else _(yb, aa);
});
if (L.exige.extintores.exige) {
var za = I.extintores.filter(function (yb) { return yb.pav === aa; });
var Aa = null, Ba = function () { if (!Aa) Aa = Q(["extintor"]); return Aa; };
if (!za.length) O("INC_EXT_AUSENTE_PAVIMENTO", "critico", "A", U(aa) + " sem extintor", "Cada pavimento deve ter no mínimo uma unidade extintora de pó ABC que atenda à distância máxima e à capacidade.", "CBMMG IT 16 6.2.1", I.ambientes.filter(function (yb) { return yb.pav === aa; }).map(function (yb) { return yb.id; }).slice(0, 3), [{ id: "lancar", texto: "Lançar os extintores do pavimento", ops: Ba() }]);
else {
var Ca = L.risco.risco, Da = A.extintor(Ca, "A"), Ea = A.extintor(Ca, "B"), Fa = Number((/(\d+)/.exec(Da.capacidade) || [0, 2])[1]);
var Ga = [], Ha = [], Ia = [], Ja = [];
var Ka = da.some(function (yb) { return T[ba.amb[yb]].tipo.id === "garagem"; }), La = Ka && Ca !== "baixo";
var Ma = function (yb) { if (yb == null) return null; var zb = Ea.alternativas.filter(function (Ab) { return Number((/(\d+)/.exec(Ab.capacidade) || [0, 0])[1]) <= yb; }); return zb.length ? Math.max.apply(null, zb.map(function (Ab) { return Ab.distancia; })) : null; };
za.forEach(function (yb) {
if (yb.legado) { Ja.push(yb); Ga.push({ e: yb, alc: Da.distancia, alcB: null }); return; }
var zb = s(yb.cap), Ab = Da.distancia;
if (zb == null) { Ia.push(yb); return; }
if (zb != null && zb > 0) { var Bb = Da.alternativas.filter(function (Cb) { return Number((/(\d+)/.exec(Cb.capacidade) || [0, 0])[1]) <= zb; }); if (Bb.length) Ab = Math.max.apply(null, Bb.map(function (Cb) { return Cb.distancia; })); else { Ha.push(yb); return; } }
if (zb === 0) { Ha.push(yb); return; }
Ga.push({ e: yb, alc: Ab, alcB: La ? Ma(r(yb.cap)) : null });
});
var Na = {}, Oa = {};
Ga.forEach(function (yb) {
var zb = B.celula(ba, n(yb.e.p, yb.e.dir, 0.15), 0.6); if (!zb) return;
var Ab = Math.min(yb.alc, Ka ? Ea.distancia : yb.alc), Bb = B.distancias(ba, [zb], yb.alc);
da.forEach(function (Cb) {
var Db = La && T[ba.amb[Cb]].tipo.id === "garagem", Eb = Ab;
if (Db && yb.alcB != null) { Eb = Math.min(yb.alc, yb.alcB); if (Bb[Cb] <= Eb) Oa[Cb] = 1; }
if (Bb[Cb] <= Eb) Na[Cb] = 1;
});
});
var Pa = da.filter(function (yb) { return !Na[yb]; });
if (Pa.length) {
var Qa = {}; Pa.forEach(function (yb) { Qa[ba.amb[yb]] = (Qa[ba.amb[yb]] || 0) + 1; });
O("INC_EXT_DISTANCIA", "critico", "A", U(aa) + ": " + k(Pa.length * ba.h * ba.h) + " m² sem extintor a ≤ " + (Ka ? Math.min(Da.distancia, Ea.distancia) : Da.distancia) + " m de percurso", "Risco " + L.risco.rotulo.toLowerCase() + " (" + (L.qfi != null ? L.qfi + " MJ/m², " : "") + L.risco.fonte + "): classe A " + Da.capacidade + " a ≤ " + Da.distancia + " m" + (Ka ? "; classe B " + Ea.capacidade + " a ≤ " + Ea.distancia + " m na garagem" : "") + ", medida pelo PERCURSO real (contornando paredes). Descobertos: " + Object.keys(Qa).map(function (yb) { return "\"" + (T[yb] || {}).nome + "\""; }).join(", ") + ".", Da.fonte + (Ka ? "; " + Ea.fonte : ""), Object.keys(Qa), [{ id: "lancar", texto: "Lançar os extintores que faltam", ops: Ba() }]);
}
if (La) {
var Ra = da.filter(function (yb) { return T[ba.amb[yb]].tipo.id === "garagem" && !Oa[yb]; });
if (Ra.length) {
var Sa = {}; Ra.forEach(function (yb) { Sa[ba.amb[yb]] = 1; });
var Ta = Ga.filter(function (yb) { return yb.alcB == null; }).map(function (yb) { return yb.e; });
O("INC_EXT_CAPACIDADE_B", "critico", "A", U(aa) + ": garagem sem extintor de capacidade B suficiente (" + Ea.capacidade + ")", "Risco " + L.risco.rotulo.toLowerCase() + ": a garagem é risco de classe B e pede " + Ea.alternativas.map(function (yb) { return yb.capacidade + " a ≤ " + yb.distancia + " m"; }).join(" ou ") + " — não basta a distância. Extintor(es) sem essa capacidade B: " + (Ta.length ? Ta.map(function (yb) { return yb.id + " (" + (yb.cap || "?") + ")"; }).join(", ") : "nenhum a alcance") + ". Ambientes: " + Object.keys(Sa).map(function (yb) { return "\"" + (T[yb] || {}).nome + "\""; }).join(", ") + ".", Ea.fonte, Ta.map(function (yb) { return yb.id; }).concat(Object.keys(Sa)),
Ta.filter(function (yb) { return yb.famId === "inc-extintor"; }).length ? [{ id: "capB", texto: "Trocar por extintor de pó com classe B ≥ " + Ea.alternativas[0].capacidade + " (especificar o fabricante)", ops: Ta.filter(function (yb) { return yb.famId === "inc-extintor"; }).map(function (yb) { return { op: "instancia", id: yb.id, tipoId: "abc-40b" }; }) }] : [{ id: "lancar", texto: "Lançar os extintores com classe B ≥ " + Ea.alternativas[0].capacidade + " na garagem", ops: Ba() }]);
}
}
if (za.some(function (yb) { return /especificar/i.test(yb.cap); }))
O("INC_EXT_ESPECIFICAR", "medio", "A", U(aa) + ": extintor de classe B ≥ 40-B com fabricante e capacidade ainda por especificar", "O tipo \"classe B ≥ 40-B (especificar fabricante)\" leva a exigência das Tabelas 4 e 5 da IT 16 (3-A:40-B:C; classe B " + Ea.capacidade + "), não o rótulo de um produto: especificar o fabricante. Escolha o extintor de pó com a capacidade B declarada no rótulo/INMETRO e troque o tipo. O preço é provisório (o maior preço público de extintor de pó lido) — cotar com o fornecedor.", Ea.fonte, za.filter(function (yb) { return /especificar/i.test(yb.cap); }).map(function (yb) { return yb.id; }), [P("espec", "Especifique o extintor (capacidade B declarada ≥ " + Ea.alternativas[0].capacidade + ") e cote com o fornecedor.")]);
Ja.forEach(function (yb) {
var zb = T[yb.amb], Ab = C.candidatos(I, F, G, aa, function (Eb) { return !zb || Eb.id === zb.id; }, 0.95, 2.0).sort(function (Eb, Fb) { return m(Eb.P, yb.p) - m(Fb.P, yb.p); }), Bb = Ab[0];
var Cb = Bb ? n(Bb.P, Bb.dir, 0.005) : yb.p, Db = La ? "abc-40b" : (Ca === "baixo" ? "abc4" : "abc6-3a");
O("INC_EXT_LEGADO", "medio", "A", "Extintor " + yb.id + " (peça do Hidro) sem capacidade gravada", "Peça de um projeto antigo, sem a capacidade extintora: conta como pó ABC de " + A.capacidadeMinimaABC() + " (Tabela 1) pela distância, mas a Tabela 4/5 do risco " + L.risco.rotulo.toLowerCase() + " pode pedir mais. Troque pela família inc-extintor (capacidade no rótulo) ou rode o Hidro de novo.", Da.fonte, [yb.id],
[{ id: "trocar", texto: "Trocar pela família inc-extintor (" + Db + ")", ops: [{ op: "apagar", id: yb.id }, { op: "familia", id: "inc-ext-" + yb.id + "-f", famId: "inc-extintor", tipoId: Db, x: Math.round(Cb[0] * 10000) / 10000, y: Bb ? Math.round(i(Bb.amb.base, 0) * 10000) / 10000 : i(yb.y, 0), z: Math.round(Cb[1] * 10000) / 10000, rotY: Bb ? Bb.rotY : yb.rotY, inst: { Altura_alca: 1.5 } }] }]);
});
Ia.forEach(function (yb) {
O("INC_EXT_SEM_CAPACIDADE", "medio", "A", "Extintor " + yb.id + ": sem capacidade declarada", "Sem a capacidade extintora do rótulo (ex.: 2-A:20-B:C) não se sabe se o extintor atende à Tabela 4/5: ele NÃO conta como cobertura de classe A até ser declarado.", Da.fonte, [yb.id], [P("semcap", "Declare a capacidade extintora do rótulo no extintor (ou troque por um tipo da biblioteca).")]);
});
if (!za.some(function (yb) { return /ABC/i.test(yb.classe + " " + yb.agente + " " + yb.cap); }) && !(za.some(function (yb) { return s(yb.cap) > 0 && !/BC/i.test(yb.classe); }) && za.some(function (yb) { return /BC/i.test(yb.classe); }))) {
var Ua = za.filter(function (yb) { return yb.famId === "inc-extintor"; })[0];
O("INC_EXT_ABC_PAVIMENTO", "alto", "A", U(aa) + ": sem extintor de pó ABC", "Cada pavimento precisa de ≥ 1 unidade de pó ABC (ou o par classe A + classe B/C); garagem e edificação sem brigada: pó ABC obrigatório.", "CBMMG IT 16 6.2.1, 6.2.1.2", za.map(function (yb) { return yb.id; }),
Ua ? [{ id: "abc", texto: "Trocar " + Ua.id + " por pó ABC", ops: [{ op: "instancia", id: Ua.id, tipoId: Ca === "baixo" ? "abc4" : "abc6-3a" }] }] : [P("abc", "Especifique um extintor de pó ABC no pavimento.")]);
}
Ha.forEach(function (yb) {
O("INC_EXT_CAPACIDADE", "alto", "A", "Extintor " + yb.id + ": capacidade " + (yb.cap || "?") + " abaixo de " + Da.capacidade, "Risco " + L.risco.rotulo.toLowerCase() + ": a unidade extintora de classe A é " + Da.capacidade + " (" + Da.alternativas.map(function (zb) { return zb.capacidade + " a " + zb.distancia + " m"; }).join(" ou ") + "). Este não conta para a cobertura de classe A.", Da.fonte, [yb.id],
yb.famId === "inc-extintor" ? [{ id: "cap", texto: "Trocar por pó ABC " + (Fa <= 2 ? "4 kg (2-A)" : "6 kg (3-A)"), ops: [{ op: "instancia", id: yb.id, tipoId: Fa <= 2 ? "abc4" : "abc6-3a" }] }] : [P("cap", "Troque pelo extintor da capacidade da tabela.")]);
});
var Va = A.EXT.entrada();
h(I.avisosEntrada).forEach(function (yb) { if (yb.pav === aa) O("INC_ENTRADA_PRINCIPAL_INFERIDA", yb.multiplas ? "medio" : "info", "C", "Entrada principal de " + U(aa) + " não marcada", yb.texto, "CBMMG IT 16 5.2.2.9", [yb.id], [P("entp", "Marque a entrada principal em Incêndio › Dados da edificação.")]); });
ca.forEach(function (yb) {
if (!yb.interno || !yb.principal) return;
var zb = B.distancias(ba, [yb.interno], Va.valor);
var Ab = za.some(function (Bb) { var Cb = B.celula(ba, n(Bb.p, Bb.dir, 0.15), 0.6); return Cb && zb[Cb.i] <= Va.valor; });
if (!Ab) O("INC_EXT_ENTRADA", "alto", "A", "Nenhum extintor a ≤ " + Va.valor + " m da entrada principal " + yb.id, "Deve haver no mínimo um extintor a até " + Va.valor + " m (percurso) da porta de acesso da entrada principal da edificação, do pavimento ou do espaço coletivo (as demais portas não levam esta regra).", Va.fonte, [yb.id], [{ id: "lancar", texto: "Lançar o extintor junto da entrada", ops: Ba() }]);
});
za.forEach(function (yb) {
var zb = T[yb.amb];
if (yb.alca != null && (yb.alca > A.EXT.alca().valor + 1e-6 || (yb.baseExt != null && yb.baseExt < A.EXT.base().valor - 1e-6)))
O("INC_EXT_ALTURA", "alto", "A", "Extintor " + yb.id + ": alça a " + k(yb.alca) + " m, base a " + k(yb.baseExt) + " m", "Alça até " + k(A.EXT.alca().valor) + " m do piso e a parte de baixo a ≥ " + k(A.EXT.base().valor) + " m.", A.EXT.alca().fonte, [yb.id], [{ id: "alt", texto: "Alça a 1,50 m", ops: [{ op: "instancia", id: yb.id, inst: { Altura_alca: 1.5 } }] }]);
if (zb && zb.tipo.id === "escada") {
var Ab = S([yb.id]);
O("INC_EXT_ESCADA", "alto", "A", "Extintor " + yb.id + " dentro da escada", "Extintores não devem ser instalados em escadas.", "CBMMG IT 16 5.2.2.3", [yb.id], [{ id: "mover", texto: "Tirar da escada e relançar fora", ops: [{ op: "apagar", id: yb.id }].concat(Q(["extintor"], Ab)) }]);
}
if (L.exige.sinalizacao.exige) {
var Bb = I.placas.some(function (Cb) { return Cb.pav === aa && Cb.funcao === "equipamento" && m(Cb.p, yb.p) <= 0.6 && (Cb.baseH >= (yb.alca || 1.2) - 0.05); });
if (!Bb) O("INC_EXT_SEM_SINAL", "alto", "A", "Extintor " + yb.id + " sem placa E5", "Equipamento sinalizado imediatamente acima, com a base da placa a 1,80 m.", A.SIN.equipamento().fonte, [yb.id], [{ id: "e5", texto: "Lançar a placa E5 acima do extintor", ops: [V(yb, "extintor-20x20", A.SIN.equipamento().valor)] }]);
if (zb && zb.tipo.id === "garagem" && !I.placas.some(function (Cb) { return Cb.pav === aa && Cb.funcao === "piso" && m(Cb.p, yb.p) <= 1.2; }))
O("INC_EXT_SINAL_PISO", "medio", "A", "Extintor " + yb.id + " em garagem sem sinalização de piso", "Em garagem, depósito, fabricação e grande varejo a sinalização de piso E12 (1,00 × 1,00 m) é obrigatória.", A.SIN.piso().fonte, [yb.id], [{ id: "e12", texto: "Lançar o E12 no piso", ops: [V(yb, "piso-E12", 0)] }]);
}
});
I.ambientes.filter(function (yb) { return yb.pav === aa && yb.especial; }).forEach(function (yb) {
var zb = w(I, yb); if (!zb.length) return;
var Ab = D.ptParede(I.porParede[zb[0].v.parede], zb[0].v.t, 0);
var Bb = za.some(function (Cb) { return Cb.amb !== yb.id && m(Cb.p, Ab) <= A.EXT.riscoEspecial().valor + 1e-6; });
if (!Bb) O("INC_EXT_RISCO_ESPECIAL", "alto", "A", "\"" + yb.nome + "\" (risco especial) sem extintor do lado de fora", "Locais fechados de risco especial têm o extintor no lado EXTERNO, junto da entrada (a unidade geral pode servir se estiver a ≤ 5 m).", "CBMMG IT 16 5.2.2.10, 5.2.2.11", [yb.id], [{ id: "lancar", texto: "Lançar o extintor junto da porta, do lado de fora", ops: Ba() }]);
});
}
}
if (L.exige.iluminacao.exige) {
if (L.iluminacaoIsenta) { if (aa === K.pavimentos[0]) O("INC_ILUM_ISENCAO", "info", "A", "Iluminação de emergência isenta", L.iluminacaoIsenta.texto, L.iluminacaoIsenta.fonte, [], [P("is", "Nada a lançar; a isenção fica registrada.")]); }
else {
var Wa = I.luminariasEm.filter(function (yb) { return yb.pav === aa; });
var Xa = null, Ya = function () { if (!Xa) Xa = Q(["luminaria"]); return Xa; };
var Za = ba.lista.filter(function (yb) { var zb = T[ba.amb[yb]]; return zb && !C.semLuz(zb); });
if (!Wa.length) O("INC_ILUM_AUSENTE", "critico", "A", U(aa) + " sem iluminação de emergência", "A coluna \"Iluminação de Emergência\" do Anexo A exige o sistema (" + L.exige.iluminacao.fonte + ").", "CBMMG IT 01 Anexo A; IT 13", [], [{ id: "lancar", texto: "Lançar as luminárias de emergência", ops: Ya() }]);
else {
var _a = A.ILUM.distancia().valor, $a = _a / Math.SQRT2, ab = 0.5, bb = {}, cb = [];
Wa.forEach(function (yb) { var zb = B.celula(ba, n(yb.p, yb.dir, 0.15), 0.6); cb.push(zb); if (!zb) return; var Ab = B.distancias(ba, [zb], $a); Za.forEach(function (Bb) { if (Ab[Bb] <= $a) bb[Bb] = 1; }); });
var db = Za.filter(function (yb) { return !bb[yb]; });
if (db.length) { var eb = {}; db.forEach(function (yb) { eb[ba.amb[yb]] = 1; });
O("INC_ILUM_COBERTURA", "alto", "C", U(aa) + ": " + k(db.length * ba.h * ba.h) + " m² a mais de " + k($a) + " m da luminária de emergência", "Com 15 m entre pontos (IT 13 5.4) nenhum ponto fica a mais de 15/√2 = " + k($a) + " m de uma luminária (critério RA, conferir). Descobertos: " + Object.keys(eb).map(function (yb) { return "\"" + (T[yb] || {}).nome + "\""; }).join(", ") + ".", A.ILUM.distancia().fonte, Object.keys(eb), [{ id: "lancar", texto: "Lançar as luminárias que faltam", ops: Ya() }]); }
var fb = [];
cb.forEach(function (yb, zb) { if (!yb) return; var Ab = B.distancias(ba, [yb], 4 * _a); cb.forEach(function (Bb, Cb) { if (Cb > zb && Bb && isFinite(Ab[Bb.i])) fb.push([Ab[Bb.i], zb, Cb]); }); });
fb.sort(function (yb, zb) { return yb[0] - zb[0]; });
var gb = Wa.map(function (yb, zb) { return zb; }), hb = function (yb) { while (gb[yb] !== yb) { gb[yb] = gb[gb[yb]]; yb = gb[yb]; } return yb; };
fb.forEach(function (yb) {
var zb = hb(yb[1]), Ab = hb(yb[2]); if (zb === Ab) return; gb[zb] = Ab;
if (yb[0] > _a + ab) O("INC_ILUM_ESPACAMENTO", "alto", "A", U(aa) + ": luminárias " + Wa[yb[1]].id + " e " + Wa[yb[2]].id + " a " + k(yb[0]) + " m de percurso (máximo " + _a + " m)", "A distância máxima entre dois pontos de iluminação de aclaramento é " + _a + " m ponto a ponto; entre estas duas (as vizinhas mais próximas dos dois grupos) não há outra luminária.", A.ILUM.distancia().fonte, [Wa[yb[1]].id, Wa[yb[2]].id], [{ id: "lancar", texto: "Lançar as luminárias que faltam", ops: Ya() }]);
});
ca.filter(function (yb) { return yb.v; }).forEach(function (yb) {
if (!Wa.some(function (zb) { return m(n(zb.p, zb.dir, 0.15), yb.interno) <= C.CRIT.pertoPorta.valor + 0.4; }))
O("INC_ILUM_PORTA", "alto", "N", "Porta de saída " + yb.id + " sem luminária de emergência junto", "Uma luminária junto de cada porta de saída destinada a ser usada na emergência (" + A.ILUM.nbr10898.portaDeSaida.item + ").", A.ILUM.nbr10898.norma + " (cópia não licenciada — conferir)", [yb.id], [{ id: "lancar", texto: "Lançar a luminária junto da porta", ops: Ya() }]);
});
Wa.forEach(function (yb) {
if (yb.h < A.ILUM.alturaTensao.valor - 1e-6 && (yb.tensao == null || yb.tensao > A.ILUM.tensao().valor + 1e-6))
O("INC_ILUM_TENSAO", "medio", "A", "Luminária " + yb.id + " a " + k(yb.h) + " m: tensão " + (yb.tensao == null ? "não declarada" : yb.tensao + " V"), "Abaixo de 2,5 m de altura a luminária trabalha com até 30 V (ou DR 30 mA + disjuntor 10 A).", A.ILUM.tensao().fonte, [yb.id], yb.famId === "inc-luminaria" ? [{ id: "tens", texto: "Luminária de " + A.ILUM.tensao().valor + " V", ops: [{ op: "instancia", id: yb.id, inst: { Tensao_V: A.ILUM.tensao().valor } }] }] : [P("tens", "Especifique luminária de 30 V ou preveja DR de 30 mA + disjuntor de 10 A no circuito.")]);
});
var ib = Wa.filter(function (yb) { return yb.fluxo < A.ILUM.nbr10898.fluxoBlocoMin_lm.valor; }), jb = ib.every(function (yb) { return !yb.fluxo; });
if (ib.length) O("INC_ILUM_FLUXO", jb ? "pendente" : "medio", "N", U(aa) + ": " + ib.length + " luminária(s) " + (jb ? "sem fluxo declarado" : "com fluxo < " + A.ILUM.nbr10898.fluxoBlocoMin_lm.valor + " lm"), "Bloco autônomo com fluxo ≥ " + A.ILUM.nbr10898.fluxoBlocoMin_lm.valor + " lm, ou estudo luminotécnico que comprove a iluminância mínima (" + A.ILUM.nbr10898.fluxoBlocoMin_lm.item + "). A composição da SINAPI (97599) não declara o fluxo: " + ib.map(function (yb) { return yb.id + (yb.fluxo ? " " + yb.fluxo + " lm" : ""); }).join(", ") + ".", A.ILUM.nbr10898.norma + " (cópia não licenciada; a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999; edição adotada em MG: conferir)", ib.map(function (yb) { return yb.id; }), [P("flx", "Confira o fluxo na ficha do produto comprado (ou faça o estudo luminotécnico) e informe em Propriedades › Fluxo_lm.")]);
var kb = A.ILUM.nbr10898;
if (aa === K.pavimentos[0]) O("INC_ILUM_NBR10898", "pendente", "N", "Iluminância e autonomia: conferir na NBR 10898", "Os números 3 lx (plano) / 5 lx (escada, desnível, equipamento), autonomia ≥ " + kb.autonomiaMin_h.valor + " h e comutação ≤ " + kb.comutacaoMax_s.valor + " s são da NBR 10898:2023 (cópia não licenciada; a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999; edição adotada em MG: conferir). O motor não afirma \"atende\" nisso.", "CBMMG IT 13 (1ª ed., Portaria 5/2005); " + kb.norma + " " + [kb.iluminanciaPlano_lx.item, kb.autonomiaMin_h.item].join(", "), [], [P("10898", "Obter o exemplar (convênio Confea) e conferir com a ficha das luminárias.")]);
}
}
}
if (L.exige.sinalizacao.exige) {
var lb = I.placas.filter(function (yb) { return yb.pav === aa; });
var mb = null, nb = function () { if (!mb) mb = Q(["orientacao"]); return mb; };
ca.filter(function (yb) { return yb.v; }).forEach(function (yb) {
var zb = yb.v.peitoril + yb.v.altura, Ab = lb.filter(function (Bb) { return Bb.funcao === "saida" && m(Bb.p, yb.centro) <= yb.v.largura / 2 + 0.4; });
if (!Ab.length) { O("INC_SIN_SAIDA_PORTA", "alto", "A", "Porta de saída " + yb.id + " sem placa SAÍDA", "Sinalização de saída acima da porta, a no máximo 0,10 m da verga (ou na folha, base a 1,80 m).", A.SIN.baseSaida().fonte, [yb.id], [{ id: "s12", texto: "Lançar a placa S12 acima da porta", ops: Q(["saida"]) }]); return; }
Ab.forEach(function (Bb) {
var Cb = (Bb.baseH >= zb - 0.01 && Bb.baseH <= zb + A.SIN.baseSaida().valor + 0.01) || Math.abs(Bb.baseH - A.SIN.altura().valor) <= 0.05;
if (!Cb) O("INC_SIN_ALTURA", "medio", "A", "Placa " + Bb.id + ": base a " + k(Bb.baseH) + " m (verga a " + k(zb) + " m)", "A placa de saída fica acima da porta, a no máximo 0,10 m da verga (ou na folha, base a 1,80 m).", A.SIN.baseSaida().fonte, [Bb.id, yb.id], [{ id: "alt", texto: "Base a " + k(zb + 0.05) + " m", ops: [{ op: "instancia", id: Bb.id, inst: { Altura_base: l(zb + 0.05) } }] }]);
});
});
lb.forEach(function (yb) {
if (yb.funcao === "piso" || yb.funcao === "saida") return;
if (Math.abs(yb.baseH - A.SIN.altura().valor) > 0.05) O("INC_SIN_ALTURA", "medio", "A", "Placa " + yb.id + ": base a " + k(yb.baseH) + " m", "Placas de orientação, equipamento e pavimento com a base a 1,80 m do piso.", A.SIN.altura().fonte, [yb.id], [{ id: "alt", texto: "Base a 1,80 m", ops: [{ op: "instancia", id: yb.id, inst: { Altura_base: A.SIN.altura().valor } }] }]);
var zb = T[yb.amb], Ab = zb ? Math.min(30, Math.max.apply(null, zb.pts.map(function (Db) { return m(Db, yb.p); }))) : yb.leitura, Bb = yb.funcao === "orientacao" ? yb.leitura : Math.max(yb.leitura, yb.funcao === "equipamento" ? 4 : Math.min(15, Ab)), Cb = A.placaAreaMinima(Bb);
if (yb.larg * yb.alt < Cb.area - 1e-6) O("INC_SIN_DIMENSAO", "medio", "A", "Placa " + yb.id + ": " + k(yb.larg) + " × " + k(yb.alt) + " m pequena para " + k(Cb.L) + " m de leitura", "Área ≥ L²/2000 = " + k(Cb.area) + " m².", Cb.fonte, [yb.id], yb.larg * yb.alt < 0.08 && Cb.area <= 0.08 ? [{ id: "maior", texto: "Trocar pela de 0,40 × 0,20 m", ops: [{ op: "instancia", id: yb.id, tipoId: yb.funcao === "orientacao" ? "rota-40x20" : "saida-40x20", inst: { Distancia_leitura: l(Cb.L) } }] }] : [P("dim", "Especifique placa com área ≥ " + k(Cb.area) + " m² (sem item nas bases lidas: cotar).")]);
});
lb.filter(function (yb) { return yb.funcao === "saida"; }).forEach(function (yb) {
var zb = T[yb.amb], Ab = zb ? Math.min(30, Math.max.apply(null, zb.pts.map(function (Cb) { return m(Cb, yb.p); }))) : yb.leitura, Bb = A.placaAreaMinima(Math.max(yb.leitura, Ab));
if (yb.larg * yb.alt < Bb.area - 1e-6) O("INC_SIN_DIMENSAO", "medio", "A", "Placa " + yb.id + ": " + k(yb.larg) + " × " + k(yb.alt) + " m pequena para " + k(Bb.L) + " m de leitura", "Área ≥ L²/2000 = " + k(Bb.area) + " m².", Bb.fonte, [yb.id], Bb.area <= 0.08 ? [{ id: "maior", texto: "Trocar pela de 0,40 × 0,20 m", ops: [{ op: "instancia", id: yb.id, tipoId: "saida-40x20", inst: { Distancia_leitura: l(Bb.L) } }] }] : [P("dim", "Especifique placa com área ≥ " + k(Bb.area) + " m² (sem item nas bases lidas: cotar).")]);
});
var ob = ca.map(function (yb) { return yb.interno; }).filter(Boolean);
if (ob.length) {
var pb = B.distancias(ba, ob), qb = 0; da.forEach(function (yb) { if (isFinite(pb[yb])) qb = Math.max(qb, pb[yb]); });
var rb = A.SIN.isencao(), sb = A.SIN.orientacao().valor;
if (aa === I.acesso && qb < rb.valor) O("INC_SIN_ISENCAO_TERREO", "info", "A", "Orientação da rota dispensada (percurso " + k(qb) + " m < " + rb.valor + " m)", "Térreo com saída direta ao logradouro e percurso menor que 15 m: dispensa a sinalização de orientação, DESDE QUE a saída seja visível de todos os pontos (o motor não mede a visibilidade — conferir).", rb.fonte, [], [P("vis", "Confira se a saída é visível de todo o pavimento; se não for, lance a orientação.")]);
else {
var tb = ba.lista.filter(function (yb) { var zb = T[ba.amb[yb]]; return zb && (C.ROTA[zb.tipo.id] || ca.some(function (Ab) { return Ab.amb && Ab.amb.id === zb.id; })); });
var ub = lb.filter(function (yb) { return yb.funcao === "saida" || yb.funcao === "orientacao"; });
var vb = {}; ub.forEach(function (yb) { var zb = B.celula(ba, n(yb.p, yb.dir, 0.15), 0.6); if (!zb) return; var Ab = Math.min(sb, Math.sqrt(2000 * yb.larg * yb.alt)), Bb = B.distancias(ba, [zb], Ab); tb.forEach(function (Cb) { if (Bb[Cb] <= Ab) vb[Cb] = 1; }); });
var wb = tb.filter(function (yb) { return !vb[yb]; });
if (wb.length) { var xb = {}; wb.forEach(function (yb) { xb[ba.amb[yb]] = 1; });
O("INC_SIN_ROTA_15M", "alto", "A", U(aa) + ": trecho da rota a mais de " + sb + " m de uma placa", "Orientação das rotas: de qualquer ponto da rota a distância de percurso até a sinalização é ≤ " + sb + " m; em toda mudança de direção e escada (a próxima visível, limite 30 m). Sem placa: " + Object.keys(xb).map(function (yb) { return "\"" + (T[yb] || {}).nome + "\""; }).join(", ") + ".", A.SIN.orientacao().fonte, Object.keys(xb), [{ id: "lancar", texto: "Lançar a sinalização de orientação", ops: nb() }]); }
}
}
if (K.pavimentos.length > 1) I.ambientes.filter(function (yb) { return yb.pav === aa && yb.tipo.id === "escada"; }).forEach(function (yb) {
if (!lb.some(function (Bb) { return Bb.funcao === "pavimento" && Bb.amb === yb.id; })) {
var zb = C.candidatos(I, F, G, aa, function (Bb) { return Bb.id === yb.id; }, 1.8, 1.95), Ab = zb[0];
O("INC_SIN_PAVIMENTO_ESCADA", "medio", "A", "Escada \"" + yb.nome + "\" sem o número do pavimento (S17)", "Identificação do pavimento a 1,80 m, junto à parede sobre o patamar, visível na subida e na descida.", "CBMMG IT 15 6.1.3 c)", [yb.id], Ab ? [{ id: "s17", texto: "Lançar a placa S17", ops: [{ op: "familia", id: "inc-pl-s17-" + yb.id, famId: "inc-placa", tipoId: "pavimento-15x15", x: l(n(Ab.P, Ab.dir, 0.005)[0]), y: l(yb.base), z: l(n(Ab.P, Ab.dir, 0.005)[1]), rotY: Ab.rotY, inst: { Altura_base: 1.8, Distancia_leitura: 4 } }] }] : [P("s17", "Fixe a placa S17 na parede do patamar.")]);
}
});
}
});
return $();
function V(aa, ba, ca) {
return { op: "familia", id: "inc-pl-" + aa.id, famId: "inc-placa", tipoId: ba, x: l(aa.p[0] + aa.dir[0] * (ba === "piso-E12" ? 0.02 : 0)), y: l(I.ambientes.filter(function (da) { return da.id === aa.amb; }).map(function (da) { return da.base; })[0] || 0), z: l(aa.p[1] + aa.dir[1] * (ba === "piso-E12" ? 0.02 : 0)), rotY: aa.rotY, inst: { Altura_base: ca, Distancia_leitura: 4 } };
}
function W(aa, ba) {
var ca = E && E.PORTAS ? E.PORTAS : [], da = ca.filter(function (ea) { return ea.folha / 100 >= ba - 1e-6; })[0];
return aa.famId === "ra-porta-giro" && da ? [{ id: "tipo", texto: "Trocar para a folha de " + k(da.folha / 100) + " m", ops: [{ op: "instancia", id: aa.id, tipoId: da.tipoId }] }] : [P("tipo", "Troque por porta com folha ≥ " + k(ba) + " m (duas folhas acima de 1,20 m).")];
}
function X(aa) {
var ba = aa.v, ca = E && E.PORTAS ? E.PORTAS : [], da = ca.filter(function (ea) { return ea.folha === 90; })[0];
if (!da || !ba || !ba.parede || aa.lado == null) return [P("rolo", "Troque por porta de abrir no sentido da saída.")];
return [{ id: "giro", texto: "Trocar por porta de giro de 0,90 m abrindo para fora", ops: [{ op: "apagar", id: ba.id }, { op: "familia", id: "inc-giro-" + ba.id, famId: "ra-porta-giro", tipoId: da.tipoId, host: { id: ba.parede, t: l(ba.t) }, inst: { Abre_para_fora: aa.lado === -1, Mao_direita: false } }] }];
}
function Y(aa) { return u(A, aa, P); }
function Z(aa, ba) {
var ca = aa.escada.calc || {}, da = aa.escada.par || {}, ea = A.ESC.espelho(), fa = A.ESC.blondel(), ga = i(ca.e, 0), ha = i(ca.p, 0);
if (ga && (ga < ea.min - ea.tol - 1e-6 || ga > ea.max + ea.tol + 1e-6 || 2 * ga + ha < fa.min - 1e-6 || 2 * ga + ha > fa.max + 1e-6))
O("INC_SAI_ESCADA_DEGRAU", "alto", "A", "Escada " + aa.id + ": espelho " + k(ga * 100) + " cm, piso " + k(ha * 100) + " cm (2h + b = " + k((2 * ga + ha) * 100) + " cm)", "Espelho de 16 a 18 cm (±0,5) e 63 ≤ 2h + b ≤ 64 cm (a NBR 9050 aceita até 65: use 63–64 para atender as duas).", ea.fonte + "; " + fa.fonte, [aa.id], Y(aa));
var ia = A.ESC.lancoMax(), ja = h(aa.escada.lances);
if (i(da.desnivel, 0) > ia.valor + 1e-6 && ja.length <= 1) O("INC_SAI_ESCADA_PATAMAR", "alto", "A", "Escada " + aa.id + ": lanço de " + k(i(da.desnivel, 0)) + " m sem patamar", "O lanço vence no máximo " + k(ia.valor) + " m entre patamares.", ia.fonte, [aa.id], [P("pat", "Divida em dois lances (escada em U ou em L) com patamar.")]);
var ka = 0; I.ambientes.forEach(function (wa) { if (wa.pav >= ba) { var xa = K.porAmb[wa.id]; if (xa && xa.p != null) ka += xa.p; } });
var la = L.divisao ? A.capacidade(L.divisao) : null, ma = A.larguraMinima(L.divisao || "D-1").valor;
if (la && la.escadas) ma = Math.max(ma, A.unidades(ka, la.escadas) * A.UP().valor);
var na = null;
if ((/^(A|B|D|G)$/.test(L.grupo) || L.divisao === "J-1") && L.altura <= 6 + 1e-9 && K.populacao != null && ka <= 50 + 1e-9) {
var oa = A.param("in.it08.escadas_rampas_guardas", "escada_NE_ate_50_pessoas"), pa = Number((/largura\s*([\d,]+)\s*m/.exec(String(oa.valor)) || [0, "0"])[1].replace(",", "."));
if (pa > 0) { na = { valor: pa, fonte: oa.fonte }; ma = Math.min(ma, pa); }
}
if (i(da.largura, 0) < ma - 0.005 && !(ka <= 20 && i(da.largura, 0) >= A.larguraRestrita().valor - 0.005)) O("INC_SAI_ESCADA_LARGURA", "alto", "A", "Escada " + aa.id + ": largura " + k(i(da.largura, 0)) + " m (mínimo " + k(ma) + " m)", "Escada da rota: N × 0,55 m, nunca menos que " + k(na ? na.valor : A.larguraMinima(L.divisao || "D-1").valor) + " m" + (na ? " (até 50 pessoas, grupo " + L.grupo + ", altura ≤ 6 m)" : "") + " (escada de acesso restrito ≤ 20 pessoas: 0,80 m).", na ? na.fonte : A.larguraMinima(L.divisao || "D-1").fonte, [aa.id], [{ id: "larg", texto: "Largura " + k(ma) + " m", ops: [{ op: "ajustar", id: aa.id, campos: { escada: { largura: l(ma) } } }] }]);
var qa = h(F && F.caixas).filter(function (wa) { return wa && wa.tipo === "guarda" && wa.guarda && wa.guarda.host && String(wa.guarda.host.id) === String(aa.id); });
var ra = A.ESC.corrimao(), sa = {}; qa.forEach(function (wa) { var xa = i(wa.guarda.par && wa.guarda.par.c1Altura, null); if (xa != null) sa[wa.guarda.host.lado || wa.id] = xa; });
var ta = Object.keys(sa).length, ua = Object.keys(sa).filter(function (wa) { return sa[wa] < ra.min - 1e-6 || sa[wa] > ra.max + 1e-6; });
if (ta < 2 || ua.length) O("INC_SAI_CORRIMAO", "alto", "A", "Escada " + aa.id + ": corrimão " + (ta < 2 ? "em " + ta + " lado(s)" : "fora de 0,80–0,92 m"), "Corrimão nos dois lados, a 0,80–0,92 m, contínuo, prolongando ≥ 20 cm; seção 38–45 mm atende também a NBR 9050.", ra.fonte, [aa.id].concat(qa.map(function (wa) { return wa.id; })), (function () { var wa = v(F, aa); return wa.length ? [{ id: "corrimao", texto: "Corrimão dos dois lados (0,92 m e 0,70 m)", ops: wa }] : [P("cor", "Lance o guarda-corpo com corrimão dos dois lados (Editar tipo › Corrimão 1 a 0,92 m).")]; })());
var va = A.ESC.guarda();
qa.forEach(function (wa) { var xa = i(wa.guarda.par && wa.guarda.par.altura, null); if (xa != null && xa < va.escadaInterna - 1e-6) O("INC_SAI_GUARDA", "alto", "A", "Guarda-corpo " + wa.id + " da escada com " + k(xa) + " m", "Guarda de 1,05 m (0,92 m em escada interna; 1,30 m em escada aberta externa).", va.fonte, [wa.id], [{ id: "gd", texto: "Guarda a 1,05 m", ops: [{ op: "ajustar", id: wa.id, campos: { guarda: { altura: va.geral } } }] }]); });
}
function _(aa, ba) {
var ca = aa.rampa.par || {}, da = A.rampaMaxima(L.divisao || "A-2", false), ea = i(ca.inclinacao, 0), fa = i(ca.patamar, 0), ga = A.ESC.rampaPatamar();
if (ea > da.valor + 1e-6) O("INC_SAI_RAMPA", "alto", "A", "Rampa " + aa.id + ": " + k(ea) + " % (máximo " + k(da.valor) + " % para o grupo " + (L.grupo || "?") + ")", "Declividade máxima da rampa da rota de saída pelo grupo de ocupação.", da.fonte, [aa.id], [{ id: "inc", texto: "Inclinação " + k(Math.min(da.valor, 8.33)) + " %", ops: [{ op: "ajustar", id: aa.id, campos: { rampa: { inclinacao: Math.min(da.valor, 8.33) } } }] }]);
if (h(aa.rampa.lances).length > 1 && fa < ga.valor - 1e-6) O("INC_SAI_RAMPA", "alto", "A", "Rampa " + aa.id + ": patamar de " + k(fa) + " m", "Patamar ≥ " + k(ga.valor) + " m, em nível.", ga.fonte, [aa.id], [{ id: "pat", texto: "Patamar 1,20 m", ops: [{ op: "ajustar", id: aa.id, campos: { rampa: { patamar: 1.2 } } }] }]);
}
function $() {
M.forEach(function (ba) { ba.solucoes.forEach(function (ca) { if (ca.ops && !ca.ops.length) delete ca.ops; }); });
var aa = {}; M.forEach(function (ba) { aa[ba.codigo] = (aa[ba.codigo] || 0) + 1; });
return { problemas: M, porCodigo: aa, classe: L, medidas: { altura: K.altura, area: K.area, populacao: K.populacao, terrea: K.terrea, pavimentos: K.pavimentos },
resumo: { erros: M.filter(function (ba) { return ba.gravidade === "erro"; }).length, avisos: M.filter(function (ba) { return ba.gravidade === "aviso" && ba.peso !== "info" && ba.peso !== "pendente"; }).length, info: M.filter(function (ba) { return ba.peso === "info" || ba.peso === "pendente"; }).length,
extintores: I.extintores.length, placas: I.placas.length, luminarias: I.luminariasEm.length } };
}
}
function u(z, A, B) {
var C = a.BimArq, D = A.escada && A.escada.par || {}, E = z.ESC.espelho(), F = z.ESC.blondel(), G = z.ACS.escadaPiso();
if (C && C.escadaCalc && D.regra !== "blondel") {
var H = C.escadaCalc(D.desnivel, { n: D.n, emax: D.emax, pmin: D.pmin, piso: D.piso, tipoId: D.tipoId, larguraMin: D.larguraMin, largura: D.largura, regra: "blondel" });
if (H && H.ok && H.e >= E.min - E.tol - 1e-6 && H.e <= E.max + E.tol + 1e-6 && 2 * H.e + H.p >= F.min - 1e-6 && 2 * H.e + H.p <= F.max + 1e-6 && H.p >= G.min - 1e-6 && H.p <= G.max + 1e-6)
return [{ id: "blondel", texto: "Regra Blondel RA: espelho " + k(H.e * 100) + " cm, piso " + k(H.p * 100) + " cm", muda: "O piso passa a " + k(H.p * 100) + " cm (2h + b = " + k((2 * H.e + H.p) * 100) + " cm).", ops: [{ op: "ajustar", id: A.id, campos: { escada: { regra: "blondel" } } }] }];
}
return [B("deg", "Ajuste o tipo da escada (espelho máximo/piso mínimo) em Propriedades › Editar tipo.")];
}
function v(z, A) {
var B = a.BimArq, C = [], D = {};
h(z && z.caixas).forEach(function (E) {
if (!E || E.tipo !== "guarda" || !E.guarda || !E.guarda.host || String(E.guarda.host.id) !== String(A.id)) return;
D[E.guarda.host.lado] = 1; C.push({ op: "ajustar", id: E.id, campos: { guarda: { c1Altura: 0.92, c2Altura: 0.70 } } });
});
if (A.tipo === "escada" && B && B.guardasDaEscada && B.paraOp && A.escada && A.escada.caminhos) {
h(B.guardasDaEscada(A, A.id, {})).forEach(function (E) {
var F = E.guarda.host.lado; if (D[F]) return;
E.guarda.par.c1Altura = 0.92; E.guarda.par.c2Altura = 0.70;
C.push({ op: "criar", id: "inc-gd-" + A.id + "-" + F, caixa: B.paraOp(E) });
});
}
return C;
}
function w(z, A) {
var B = [];
z.vaos.forEach(function (C) { if (C.tipo !== "porta") return; A.trechos.forEach(function (D) { if (D.paredeId === C.parede && C.t >= D.t0 - 0.05 && C.t <= D.t1 + 0.05 && !B.some(function (E) { return E.v.id === C.id; })) B.push({ v: C, tr: D }); }); });
return B;
}
function x(z, A, B) {
var C = f(), D = [];
z.ambientes.forEach(function (F) {
if (A && F.pav !== A.pav) return;
F.trechos.forEach(function (G) {
if (G.vizinho != null) return;
var H = z.porParede[G.paredeId]; if (!H) return;
var I = z.vaos.filter(function (M) { return M.parede === H.id; }).map(function (M) { return [M.t - M.largura / 2 - 0.3, M.t + M.largura / 2 + 0.3]; });
for (var J = G.t0 + 0.8; J <= G.t1 - 0.8 + 1e-9; J += 0.5) {
if (I.some(function (M) { return J + 0.55 > M[0] && J - 0.55 < M[1]; })) continue;
var K = C.ptParede(H, J, 0), L = B ? m(K, B) : 0;
D.push({ b: F, w: H, tr: G, t: J, d: L + (A && F.id === A.id ? 0 : 3) });
}
});
});
D.sort(function (F, G) { return F.d - G.d; });
var E = D[0]; if (!E) return [];
return [{ op: "familia", id: "inc-saida-" + E.b.id, famId: "ra-porta-giro", tipoId: "p90", host: { id: E.w.id, t: l(E.t) }, inst: { Abre_para_fora: E.tr.lado === -1, Mao_direita: false } }];
}
var y = { auditar: t, dimensoes: q, capA: s, capB: r, portasDe: w, portaNova: x, opsCorrimao: v, solucaoDegrau: u };
a.IncAuditor = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
