/*RA:8e2e4468e276150a1db516f619ff5331:e0aa491b3715a1cf874f196cabfedcf4*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) {} } return null; }
function c() { return b("IncRegras", "./incregras.js"); }
function d() { return b("IncAuto", "./incauto.js"); }
function e() { return b("IncAuditor", "./incauditor.js"); }
function f() { return b("EsqAuto", "./esqauto.js"); }
function g() { return b("EsqRegras", "./esqregras.js"); }
function h(w) { return Array.isArray(w) ? w : []; }
function i(w, x) { var y = Number(w); return w != null && w !== "" && typeof w !== "boolean" && isFinite(y) ? y : x; }
function j(w) { return w == null ? "" : String(w); }
function k(w) { return (Math.round(w * 100) / 100).toFixed(2).replace(".", ","); }
function l(w, x) { var y = w[0] - x[0], z = w[1] - x[1]; return Math.sqrt(y * y + z * z); }
function m(w, x) { return w[0] * x[0] + w[1] * x[1]; }
function n(w, x) { return [w[0] - x[0], w[1] - x[1]]; }
function o(w, x, y) { return [w[0] + x[0] * y, w[1] + x[1] * y]; }
function p(w, x, y) { var z = n(y, x), A = m(z, z), B = A > 0 ? Math.max(0, Math.min(1, m(n(w, x), z) / A)) : 0; return l(w, o(x, z, B)); }
function q(w, x) { var y = Infinity; for (var z = 0; z < x.length; z++) y = Math.min(y, p(w, x[z], x[(z + 1) % x.length])); return y; }
var r = { critico: "erro", alto: "aviso", medio: "aviso", info: "aviso", pendente: "aviso" };
var s = { circulacao: 1, escada: 1, garagem: 1, area_gourmet: 1 };
var t = { tecnico: 1, poco: 1 };
function u(w) {
w = w || {};
var x = c(), y = d(), z = e(), A = f(), B = g(), C = w.estado, D = w.avaliarFam, E = w.dados || {}, F = [];
var G = j(E.divisao).toUpperCase(), H = x.acsObrigatoria(G), I = !!(E.acessivel || w.acessivel);
var J = B && B.CRITERIOS && B.CRITERIOS.descontoVaoLivre ? B.CRITERIOS.descontoVaoLivre.valor : 0.05;
function K(za, Aa, Ba, Ca, Da, Ea, Fa, Ga) {
F.push({ tipo: za, codigo: za, gravidade: r[Aa] || "aviso", peso: Aa, nivel: Ga || "A", nivelRotulo: x.rotuloNivel(Ga || "A"), titulo: Ba, texto: Ca + (Da ? " (" + Da + ")" : ""), fonte: Da || "", pecas: h(Ea).map(String), solucoes: h(Fa) });
}
function L(za, Aa) { return { id: "nota-" + za, texto: Aa }; }
if (H.obrigatoria === false && !I) {
K("ACS_NAO_OBRIGATORIA", "info", "Acessibilidade não obrigatória nesta edificação", H.motivo + ". Marque \"projeto acessível\" em Dados da edificação para auditar como acessível.", "Lei 13.146/2015 art. 56; Decreto 5.296/2004 art. 8", [], [L("flag", "Em Incêndio e acessibilidade › Dados da edificação, marque \"Projeto acessível (NBR 9050)\".")]);
return ya(null);
}
if (H.obrigatoria == null && !I) {
var M = y.leitura(C, D, E), N = y.sugerirDivisao(M, E), O = N.sugestoes.map(function (za) {
var Aa = x.divisoes().filter(function (Ba) { return Ba.divisao === za.divisao; })[0] || {};
return { id: "div-" + za.divisao, texto: "Definir a divisão como " + za.divisao + " — " + (Aa.descricao || "") + " (confiança " + za.confianca + ")", muda: za.motivo + ". " + (za.divisao === "A-1" ? "Residência unifamiliar: acessibilidade não obrigatória." : za.divisao === "B-1" ? "Hospedagem: não é isenta; confira a acessibilidade (NBR 9050) dos quartos e áreas comuns." : "Multifamiliar: áreas de uso comum acessíveis.") + " Desfaz em Dados da edificação.", dados: { divisao: za.divisao } };
});
K("ACS_OBRIGATORIEDADE", "critico", "Obrigatoriedade da acessibilidade sem a divisão de ocupação", H.motivo + ". Nada foi auditado: informe a divisão (uso coletivo: tudo; multifamiliar: áreas comuns; residência unifamiliar: não obrigatória) ou marque \"projeto acessível\"." + (O.length ? "" : " " + N.motivo), "Lei 13.146/2015 art. 56; Decreto 5.296/2004 art. 8", M.ambientes.slice(0, 4).map(function (za) { return za.id; }),
O.length ? O : [L("div", "Informe a divisão em Incêndio e acessibilidade › Dados da edificação.")], "X");
return ya(null);
}
var P = y.leitura(C, D, E), Q = H.obrigatoria === "comum" && !I;
var R = {}; P.ambientes.forEach(function (za) { R[za.id] = za; });
function S(za) { if (!za || t[za.tipo.id]) return false; if (!Q) return true; return !!s[za.tipo.id] || /\b(comum|portaria|hall|salao|recepcao|lazer)\b/.test(za.norm); }
var T = P.ambientes.filter(S);
var U = E.usoPublico != null ? !!E.usoPublico : x.usoPublicoPadrao(G);
var V = {}; P.ambientes.forEach(function (za) { V[za.pav] = 1; });
var W = Object.keys(V).length;
var X = x.ACS.vaoLivre(), Y = x.ACS.espacoMacaneta();
var Z = P.vaos.filter(function (za) { return za.tipo === "porta"; });
function _(za) {
var Aa = [];
P.ambientes.forEach(function (Ba) { Ba.trechos.forEach(function (Ca) { if (Ca.paredeId === za.parede && za.t >= Ca.t0 - 0.05 && za.t <= Ca.t1 + 0.05 && !Aa.some(function (Da) { return Da.a.id === Ba.id; })) Aa.push({ a: Ba, tr: Ca }); }); });
return Aa;
}
function $(za, Aa) {
var Ba = B && B.PORTAS ? B.PORTAS : [], Ca = Ba.filter(function (Da) { return Da.folha / 100 >= Aa - 1e-6; })[0];
return za.famId === "ra-porta-giro" && Ca ? [{ id: "tipo", texto: "Trocar para a folha de " + k(Ca.folha / 100) + " m (vão livre ≈ " + k(Ca.folha / 100 - J) + " m)", ops: [{ op: "instancia", id: za.id, tipoId: Ca.tipoId }] }] : [L("tipo", "Troque por porta com vão livre ≥ " + k(X.valor) + " m (folha ≥ " + k(Aa) + " m).")];
}
var aa = {};
Z.forEach(function (za) {
var Aa = _(za); if (!Aa.some(function (Ea) { return S(Ea.a); })) return;
var Ba = (za.correr ? za.largura : za.folha) - J;
aa[za.id] = { v: za, lados: Aa, vl: Ba };
if (Ba < X.valor - 0.02 - 1e-6)
K("ACS_PORTA_VAO", "critico", "Porta " + za.id + ": vão livre ≈ " + k(Ba) + " m (mínimo " + k(X.valor) + " m)", "Rota acessível: vão livre ≥ 0,80 × 2,10 m (tolerância −20 mm). Vão livre ≈ folha − " + k(J) + " m (critério RA). Ambientes: " + Aa.map(function (Ea) { return "\"" + Ea.a.nome + "\""; }).join(" e ") + ".", X.fonte, [za.id], $(za, X.valor + J));
if (!za.correr) {
var Ca = xa(za, Aa, Y);
if (Ca.length) {
var Da = xa({ id: za.id, t: za.t, largura: za.largura, folha: za.folha, abreFora: za.abreFora, maoDireita: !za.maoDireita }, Aa, Y);
K("ACS_PORTA_ESPACO", "alto", "Porta " + za.id + ": falta espaço ao lado da maçaneta", Ca.map(function (Ea) { return "\"" + Ea.amb + "\": " + k(Ea.tem) + " m de " + k(Ea.req) + " m (" + (Ea.puxa ? "lado para onde a folha abre" : "lado de empurrar") + ")"; }).join("; ") + ". Sem o espaço, só com abertura automática.", Y.fonte, [za.id],
!Da.length ? [{ id: "mao", texto: "Espelhar a mão da porta (a maçaneta vai para o lado com espaço)", ops: [{ op: "instancia", id: za.id, inst: { Mao_direita: !za.maoDireita } }] }] : [L("esp", "Desloque a porta na parede (afaste a maçaneta do canto) ou preveja automação.")]);
}
}
});
T.filter(function (za) { return za.tipo.id === "circulacao"; }).forEach(function (za) {
var Aa = z.dimensoes(za), Ba = x.ACS.corredor(Aa.comprimento, U);
if (Aa.largura < Ba.valor - 0.005) K("ACS_CIRCULACAO_LARGURA", "critico", "\"" + za.nome + "\": largura " + k(Aa.largura) + " m (mínimo " + k(Ba.valor) + " m para " + k(Aa.comprimento) + " m de extensão)", "Corredor de uso " + (U ? "público (aberto ao público em geral, 3.1.37): 1,50 m" : "comum: 0,90 m até 4 m, 1,20 m até 10 m, 1,50 m acima de 10 m") + "." + (Aa.irregular ? " Forma irregular: largura pela caixa do lado mais longo — conferir." : "") + " Existente impraticável: bolsão de giro 180° a cada 15 m e largura ≥ 0,90 m (6.11.1.1).", Ba.fonte, [za.id], [L("larg", "Alargue o corredor para " + k(Ba.valor) + " m (mova a parede).")]);
});
var ba = h(C && C.caixas).filter(function (za) { return za && za.tipo === "rampa" && za.rampa; });
var ca = x.ACS.desnivelLivre(), da = x.ACS.desnivelChanfro();
Object.keys(aa).forEach(function (za) {
var Aa = aa[za]; if (Aa.lados.length < 2) return;
var Ba = Aa.lados[0].a, Ca = Aa.lados[1].a, Da = Math.abs(i(Ba.base, 0) - i(Ca.base, 0));
if (Da <= ca.valor + 1e-6) return;
var Ea = A.ptParede(P.porParede[Aa.v.parede], Aa.v.t, 0), Fa = ba.some(function (Ga) { return l([i(Ga.cx, 0), i(Ga.cz, 0)], Ea) <= i(Ga.comprimento, 0) / 2 + 2.0; });
if (Fa) return;
if (Da <= da.valor + 1e-6) K("ACS_DESNIVEL", "medio", "Porta " + za + ": desnível de " + k(Da * 1000) + " mm entre \"" + Ba.nome + "\" e \"" + Ca.nome + "\"", "Desnível de 5 a 20 mm: chanfro com inclinação máxima 1:2 (50 %).", da.fonte, [za], [L("ch", "Especifique o chanfro (soleira chanfrada) na porta.")]);
else K("ACS_DESNIVEL", "critico", "Porta " + za + ": degrau de " + k(Da * 100) + " cm entre \"" + Ba.nome + "\" e \"" + Ca.nome + "\"", "Desnível acima de 20 mm é degrau: na rota acessível precisa de rampa (Tabela 4) ou equipamento (em reforma, até 75 mm a 12,5 %).", "NBR 9050:2020 6.3.4.1, 6.3.4.2", [za, Ba.id, Ca.id], [L("rp", "Lance uma rampa (Arquitetura › Rampa) vencendo " + k(Da) + " m, ou nivele os pisos.")]);
});
var ea = x.ACS.rampaTabela4(), fa = [];
ba.forEach(function (za) {
var Aa = za.rampa.par || {}, Ba = i(Aa.inclinacao, 0), Ca = i(Aa.desnivel, 0), Da = Math.max(1, h(za.rampa.lances).length), Ea = Ca / Da;
var Fa = ea.faixas.filter(function (Ja) { return Ba <= Ja.iMax + 1e-6; })[0];
if (!Fa) K("ACS_RAMPA_INCLINACAO", "critico", "Rampa " + za.id + ": " + k(Ba) + " % (máximo 8,33 %)", "Rampa nova até 8,33 % (Tabela 4); de 8,33 a 12,5 % só em reforma, esgotadas as soluções (Tabela 5).", ea.fonte, [za.id], [{ id: "inc", texto: "Inclinação 8,33 % (os segmentos e patamares se refazem)", ops: [{ op: "ajustar", id: za.id, campos: { rampa: { inclinacao: 8.33 } } }] }]);
else if (Ea > Fa.hMax + 1e-6 || (Fa.segMax && Da > Fa.segMax)) K("ACS_RAMPA_INCLINACAO", "critico", "Rampa " + za.id + ": segmento vence " + k(Ea) + " m a " + k(Ba) + " % (máximo " + k(Fa.hMax) + " m)", "Tabela 4: até " + k(Fa.iMax) + " % cada segmento vence até " + k(Fa.hMax) + " m" + (Fa.segMax ? ", no máximo " + Fa.segMax + " segmentos" : "") + ".", ea.fonte, [za.id], [L("seg", "Divida em mais segmentos com patamar (Propriedades da rampa) ou reduza a inclinação.")]);
var Ga = x.ACS.rampaLargura(), Ha = x.ACS.rampaPatamar(), Ia = [];
if (i(Aa.largura, 0) < Ga.valor - 0.005) Ia.push("largura " + k(i(Aa.largura, 0)) + " m < " + k(Ga.valor) + " m");
if (Da > 1 && i(Aa.patamar, 0) < Ha.valor - 0.005) Ia.push("patamar " + k(i(Aa.patamar, 0)) + " m < " + k(Ha.valor) + " m");
if (Ia.length) K("ACS_RAMPA_LARGURA_PATAMAR", "alto", "Rampa " + za.id + ": " + Ia.join("; "), "Largura livre ≥ 1,20 m (1,50 recomendada); patamar ≥ 1,20 m no início, no fim e entre segmentos.", Ga.fonte + "; " + Ha.fonte, [za.id], [{ id: "aj", texto: "Largura 1,20 m e patamar 1,20 m", ops: [{ op: "ajustar", id: za.id, campos: { rampa: { largura: Math.max(1.2, i(Aa.largura, 0)), patamar: Math.max(1.2, i(Aa.patamar, 0)) } } }] }]);
ga(za, "ACS_RAMPA_CORRIMAO", x.ACS.rampaCorrimao());
if (Ba >= 5 - 1e-6) fa.push(za.id);
});
h(C && C.caixas).filter(function (za) { return za && za.tipo === "escada" && za.escada; }).forEach(function (za) {
var Aa = za.escada.calc || {}, Ba = i(Aa.e, 0), Ca = i(Aa.p, 0), Da = x.ACS.escadaPiso(), Ea = x.ACS.escadaEspelho(), Fa = x.ACS.escadaFormula(), Ga = x.ESC.blondel(), Ha = [];
if (Ca && (Ca < Da.min - 1e-6 || Ca > Da.max + 1e-6)) Ha.push("piso " + k(Ca * 100) + " cm (0,28 a 0,32 m)");
if (Ba && (Ba < Ea.min - 1e-6 || Ba > Ea.max + 1e-6)) Ha.push("espelho " + k(Ba * 100) + " cm (0,16 a 0,18 m)");
if (Ba && Ca && (Ca + 2 * Ba < Fa.min - 1e-6 || Ca + 2 * Ba > Math.min(Fa.max, Ga.max) + 1e-6)) Ha.push("p + 2e = " + k((Ca + 2 * Ba) * 100) + " cm (0,63 a " + k(Math.min(Fa.max, Ga.max)) + " m — a IT 08 de MG limita a 0,64)");
if (Ha.length) K("ACS_ESCADA_DEGRAU", "alto", "Escada " + za.id + ": " + Ha.join("; "), "Degraus da rota: piso, espelho e a fórmula de Blondel (a mais restritiva entre a NBR 9050 e a IT 08).", Da.fonte + "; " + Ea.fonte + "; " + Ga.fonte, [za.id], z.solucaoDegrau(x, za, L));
var Ia = x.ACS.escadaPatamar();
if (i(za.escada.par && za.escada.par.desnivel, 0) > Ia.desnivel + 1e-6 && h(za.escada.lances).length <= 1) K("ACS_ESCADA_DEGRAU", "alto", "Escada " + za.id + ": sem patamar em " + k(i(za.escada.par.desnivel, 0)) + " m de desnível", "Patamar no mínimo a cada 3,20 m de desnível e em toda mudança de direção (≥ 1,20 m).", Ia.fonte, [za.id], [L("pat", "Faça a escada em U ou em L com patamar.")]);
var Ja = x.ACS.escadaLargura(), Ka = i(za.escada.par && za.escada.par.largura, 0);
if (Ka > 0 && Ka < Ja.valor - 0.005) K("ACS_ESCADA_LARGURA", "alto", "Escada " + za.id + ": largura " + k(Ka) + " m (mínimo " + k(Ja.valor) + " m na rota acessível)", "A largura segue o fluxo de pessoas; em rota acessível, no mínimo " + k(Ja.valor) + " m, com guia de balizamento onde não houver parede.", Ja.fonte, [za.id], [{ id: "larg", texto: "Largura " + k(Ja.valor) + " m", ops: [{ op: "ajustar", id: za.id, campos: { escada: { largura: Ja.valor } } }] }]);
ga(za, "ACS_CORRIMAO_ESCADA", x.ACS.escadaCorrimao());
fa.push(za.id);
});
function ga(za, Aa, Ba) {
var Ca = h(C && C.caixas).filter(function (Fa) { return Fa && Fa.tipo === "guarda" && Fa.guarda && Fa.guarda.host && String(Fa.guarda.host.id) === String(za.id); });
var Da = Ca.filter(function (Fa) { var Ga = Fa.guarda.par || {}; return Math.abs(i(Ga.c1Altura, -9) - Ba.alto) <= 0.02 && Math.abs(i(Ga.c2Altura, -9) - Ba.baixo) <= 0.02; });
var Ea = {}; Da.forEach(function (Fa) { Ea[Fa.guarda.host.lado || Fa.id] = 1; });
if (Object.keys(Ea).length < 2) K(Aa, "alto", (za.tipo === "rampa" ? "Rampa " : "Escada ") + za.id + ": corrimão duplo (0,92 e 0,70 m) em " + Object.keys(Ea).length + " lado(s)", "Corrimão nos DOIS lados, em duas alturas (0,92 m e 0,70 m), contínuo, prolongando ≥ 0,30 m; seção 38–45 mm atende a NBR 9050 (30–45) e a IT 08 (38–60).", Ba.fonte + "; CBMMG IT 08 5.8.2.3", [za.id].concat(Ca.map(function (Fa) { return Fa.id; })), (function () { var Fa = za.tipo === "escada" || Ca.length ? z.opsCorrimao(C, za) : []; return Fa.length ? [{ id: "corrimao", texto: "Corrimão duplo (0,92 e 0,70 m) nos dois lados", ops: Fa }] : [L("cd", "Edite o tipo do guarda-corpo: Corrimão 1 a 0,92 m e Corrimão 2 a 0,70 m, nos dois lados.")]; })());
}
if (W > 1 && !ba.length && !P.ambientes.some(function (za) { return /elevador|plataforma/.test(za.norm); }))
K("ACS_CIRC_VERTICAL_UMA_FORMA", "alto", "Circulação vertical só por escada", "A circulação vertical é acessível com no mínimo DUAS formas de deslocamento (escada + rampa, ou escada + elevador/plataforma).", "NBR 9050:2020 6.3", [], [L("cv", "Preveja rampa ou elevador/plataforma (poço: nomeie o ambiente \"Elevador\").")]);
if (fa.length && (H.obrigatoria || I) && !h(C && C.familias).some(function (za) { return za && /tatil|podotatil/i.test(j(za.famId)); }))
K("ACS_PISO_TATIL_ALERTA", "pendente", "Piso tátil de alerta não modelado (" + fa.length + " escada/rampa)", "Alerta no início e no término de escada e de rampa com i ≥ 5 %: " + x.ACS.alertaTatil().texto + "; contraste LRV ≥ 30.", x.ACS.alertaTatil().fonte, fa, [L("tt", "Especifique o piso tátil de alerta nas posições da norma (SINAPI 104658: piso podotátil de concreto, por m²).")]);
var ha = T.filter(function (za) { return za.tipo.id === "banheiro" || za.tipo.id === "lavabo"; });
var ia = {}; ha.forEach(function (za) { (ia[za.pav] = ia[za.pav] || []).push(za); });
var ja = x.ACS.giro();
function ka(za) { return P.moveis.filter(function (Aa) { return Aa.pav === za.pav && Aa.pts && Aa.pts.some(function (Ba) { return A.dentro(Ba, za.pts); }); }); }
function la(za, Aa) {
var Ba = ja.valor / 2, Ca = null, Da = wa(za.pts);
for (var Ea = Da[0] + Ba; Ea <= Da[2] - Ba + 1e-9 && !Ca; Ea += 0.05) for (var Fa = Da[1] + Ba; Fa <= Da[3] - Ba + 1e-9 && !Ca; Fa += 0.05) {
var Ga = [Ea, Fa]; if (!A.dentro(Ga, za.pts) || q(Ga, za.pts) < Ba - 1e-6) continue;
var Ha = Aa.every(function (Ia) { var Ja = /lavatorio/i.test(j(Ia.famId)) ? 0.30 : /bacia|vaso/i.test(j(Ia.famId)) ? 0.10 : 0; return A.dentro(Ga, Ia.pts) ? false : q(Ga, Ia.pts) >= Ba - Ja - 1e-6; });
if (Ha) Ca = Ga;
}
return !!Ca;
}
function ma(za) {
var Aa = h(C && C.familias).some(function (Ta) { return Ta && /barra/i.test(j(Ta.famId)) && A.dentro([i(Ta.x, 0), i(Ta.z, 0)], za.pts); });
if (Aa) return [];
var Ba = ka(za), Ca = Ba.filter(function (Ta) { return /bacia|vaso/i.test(j(Ta.famId) + " " + j(Ta.nome)); })[0];
var Da = Ca ? [i(Ca.x, 0), i(Ca.z, 0)] : [(wa(za.pts)[0] + wa(za.pts)[2]) / 2, (wa(za.pts)[1] + wa(za.pts)[3]) / 2];
var Ea = {}; h(C && C.familias).forEach(function (Ta) { if (Ta) Ea[String(Ta.id)] = 1; });
function Fa() { var Ta = 1; while (Ea["acs-barra-" + Ta]) Ta++; Ea["acs-barra-" + Ta] = 1; return "acs-barra-" + Ta; }
function Ga(Ta) { return Math.round(Ta * 10000) / 10000; }
function Ha(Ta, Ua, Va) {
if (Ua - Va < Ta.tr.t0 + 0.05 || Ua + Va > Ta.tr.t1 - 0.05) return false;
if (P.vaos.some(function (Wa) { return Wa.parede === Ta.w.id && Math.abs(Ua - Wa.t) < Wa.largura / 2 + Va + 0.05; })) return false;
return [Ua - Va, Ua, Ua + Va].every(function (Wa) { return !y.naVarredura(P, A.ptParede(Ta.w, Wa, Ta.tr.lado * Ta.w.espessura / 2), za.pav); });
}
var Ia = y.candidatos(P, C, D, za.pav, function (Ta) { return Ta.id === za.id; }, 0.70, 0.85).filter(function (Ta) { return Ha(Ta, Ta.t, 0.40); });
Ia.sort(function (Ta, Ua) { return l(Ta.P, Da) - l(Ua.P, Da); });
var Ja = Ia[0]; if (!Ja) return [];
var Ka = Ia.filter(function (Ta) { return Ta.w.id !== Ja.w.id; })[0];
var La = [];
function Ma(Ta, Ua, Va) {
var Wa = A.ptParede(Ta.w, Ua, Ta.tr.lado * Ta.w.espessura / 2), Xa = o(Wa, Ta.dir, 0.005);
La.push({ op: "familia", id: Fa(), famId: "acs-barra", tipoId: Va, x: Ga(Xa[0]), y: Ga(i(za.base, 0)), z: Ga(Xa[1]), rotY: Ta.rotY, inst: { Altura_eixo: 0.75 } });
}
Ma(Ja, Ja.t, "reta-80");
if (Ka) Ma(Ka, Ka.t, "reta-80");
if (Ka && Ca && h(Ca.pts).length) {
var Na = 0; Ca.pts.forEach(function (Ta) { Na = Math.max(Na, m(n(Ta, Ja.P), Ja.dir)); });
var Oa = Na + 0.30, Pa = null, Qa = Infinity;
for (var Ra = Ka.tr.t0 + 0.15; Ra <= Ka.tr.t1 - 0.15 + 1e-9; Ra += 0.05) {
if (!Ha(Ka, Ra, 0.05)) continue;
var Sa = Math.abs(m(n(A.ptParede(Ka.w, Ra, Ka.tr.lado * Ka.w.espessura / 2), Ja.P), Ja.dir) - Oa);
if (Sa < Qa) { Qa = Sa; Pa = Ra; }
}
if (Pa != null && Qa <= 0.15) { Ma(Ka, Pa, "reta-70"); La[La.length - 1].inst.Altura_eixo = 0.85; }
}
return La;
}
function na(za) {
var Aa = za.filter(function (Ea) { var Fa = ka(Ea); return la(Ea, Fa) && !Fa.some(function (Ga) { return /lavatorio-coluna|lavatorio_coluna/.test(j(Ga.famId)); }); }).sort(function (Ea, Fa) { return Fa.area - Ea.area; });
if (!Aa.length) return null;
var Ba = Aa[0], Ca = [{ op: "ajustarAmbiente", id: Ba.id, campos: { nome: String(Ba.nome).slice(0, 72) + " PNE" } }];
Z.forEach(function (Ea) {
var Fa = _(Ea).filter(function (Ga) { return Ga.a.id === Ba.id; })[0]; if (!Fa || Ea.correr) return;
if ((Ea.abreFora ? 1 : -1) === Fa.tr.lado) Ca.push({ op: "instancia", id: Ea.id, inst: { Abre_para_fora: !Ea.abreFora } });
});
var Da = ma(Ba); Ca = Ca.concat(Da);
return { ambiente: Ba, ops: Ca, barras: Da.length };
}
Object.keys(ia).forEach(function (za) {
if (!ia[za].some(function (Ba) { return Ba.acessivel; })) {
var Aa = na(ia[za]);
K("ACS_SANIT_QUANTIDADE", "critico", (P.pavs[za] ? P.pavs[za].nome : "Pavimento") + ": nenhum sanitário acessível", "Pelo menos um sanitário acessível (5 % de cada peça, mínimo 1; uso público novo: 1 por sexo por pavimento, com entrada independente). Nenhum dos " + ia[za].length + " banheiro(s) do pavimento está marcado como acessível (PNE/PcD no nome).", x.ACS.sanitarioQuantidade().fonte + "; Decreto 5.296/2004 art. 22; Lei 10.098 art. 11", ia[za].map(function (Ba) { return Ba.id; }),
Aa ? [{ id: "pne", texto: "Marcar \"" + Aa.ambiente.nome + "\" como sanitário acessível (PNE)", muda: "O giro de Ø 1,50 m cabe; a porta " + (Aa.ops.some(function (Ba) { return Ba.op === "instancia"; }) ? "passa a abrir para fora" : "já abre para fora") + "; " + (Aa.barras ? Aa.barras + " barra(s) de apoio entram no modelo e no orçamento (SINAPI 100868 e 100867). Conferir a posição e a transferência (aviso ACS_SANIT_PECAS)." : "nenhuma parede livre para as barras: especifique-as."), ops: Aa.ops }] : [L("q", "Projete um sanitário acessível (giro Ø 1,50 m, transferência, barras, porta de 0,80 abrindo para fora) e nomeie-o \"Banheiro PNE\".")]);
}
});
if (!ha.length && H.obrigatoria === true) K("ACS_SANIT_QUANTIDADE", "alto", "Nenhum sanitário modelado", "A lei pede ao menos um banheiro acessível na edificação de uso coletivo.", "Lei 10.098/2000 art. 11, parágrafo único", [], [L("q0", "Modele o sanitário acessível.")]);
ha.filter(function (za) { return za.acessivel; }).forEach(function (za) {
var Aa = ka(za), Ba = la(za, Aa);
if (!Ba) K("ACS_SANIT_GIRO", "critico", "\"" + za.nome + "\": não cabe o giro de Ø 1,50 m", "O sanitário acessível precisa do círculo de 1,50 m livre (a manobra pode usar até 0,10 m sob a bacia e 0,30 m sob o lavatório) e da área de transferência 0,80 × 1,20 m ao lado da bacia (esta não é medida aqui — conferir).", ja.fonte + "; " + x.ACS.sanitarioDimensao().fonte, [za.id].concat(Aa.map(function (Ia) { return Ia.id; })), [L("giro", "Aumente o ambiente ou reposicione as louças até caber o Ø 1,50 m.")]);
Z.forEach(function (Ia) {
var Ja = _(Ia), Ka = Ja.filter(function (Ma) { return Ma.a.id === za.id; })[0]; if (!Ka || Ia.correr) return;
var La = Ia.abreFora ? 1 : -1;
if (La === Ka.tr.lado) K("ACS_SANIT_PORTA", "alto", "Porta " + Ia.id + " do sanitário acessível abre para dentro", "A porta de eixo vertical do sanitário acessível abre para FORA, com puxador horizontal interno ≥ 0,40 m.", x.ACS.sanitarioPorta().fonte, [Ia.id], [{ id: "inv", texto: "Abrir para fora", ops: [{ op: "instancia", id: Ia.id, inst: { Abre_para_fora: !Ia.abreFora } }] }]);
});
var Ca = Aa.filter(function (Ia) { return /lavatorio-coluna|lavatorio_coluna/.test(j(Ia.famId)); });
if (Ca.length) K("ACS_SANIT_LAVATORIO", "alto", "\"" + za.nome + "\": lavatório com coluna", "No sanitário acessível o lavatório é sem coluna (ou coluna suspensa, ou sobre tampo), superfície a 0,78–0,80 m e torneira de alavanca/sensor.", "NBR 9050:2020 7.5 d), e), 7.8", Ca.map(function (Ia) { return Ia.id; }), [L("lav", "Troque pelo lavatório suspenso (Hidráulica › Aparelho › Lavatório suspenso).")]);
var Da = h(C && C.familias).filter(function (Ia) { return Ia && /barra/i.test(j(Ia.famId)) && A.dentro([i(Ia.x, 0), i(Ia.z, 0)], za.pts); });
var Ea = Da.length ? [] : ma(za);
var Fa = b("AcsBanheiro", "./acsbanheiro.js"), Ga = Fa && Fa.conferir ? Fa.conferir({ estado: C, avaliarFam: D, dados: E, ambienteId: za.id }) : null;
if (Ga && !Ga.faltas.length) { K("ACS_SANIT_PECAS", "pendente", "\"" + za.nome + "\": peças conferidas", Ga.ok.map(function (Ia) { return Ia.texto; }).join("; ") + ". Falta conferir na obra: altura livre de 0,73 m embaixo do lavatório e entrada independente.", "NBR 9050:2020 7.7, 7.8 e 5.6.4.1; Decreto 5.296/2004 art. 22", [za.id], [L("obra", "Confira no produto comprado.")]); return; }
var Ha = Ga ? Ga.faltas.filter(function (Ia) { return Ia.codigo === "TRANSFERENCIA" || Ia.codigo === "BORDA" || Ia.codigo === "LAVATORIO"; }) : [];
Ha.forEach(function (Ia) { K("ACS_SANIT_" + Ia.codigo, "alto", "\"" + za.nome + "\": " + Ia.texto.charAt(0).toLowerCase() + Ia.texto.slice(1), "Medido no modelo.", Ia.fonte, [za.id], [L("ban", "Use o comando Banheiro acessível: ele acha a posição certa e troca as peças.")]); });
K("ACS_SANIT_PECAS", "medio", "\"" + za.nome + "\": conferir bacia, barras, transferência e alarme", (Da.length ? Da.length + " barra(s) modelada(s); " : "Barras de apoio não modeladas; ") + "área de transferência 0,80 × 1,20 m ao lado da bacia e entrada independente (Decreto 5.296/2004 art. 22); bacia a 0,43–0,45 m sem abertura frontal, barras lateral (≥ 0,80 m a 0,75 m) e vertical (≥ 0,70 m), barra do fundo (≥ 0,80 m), alarme a 0,40 m do piso — o modelo não traz essas cotas para o motor medir: o aviso fica até o responsável técnico conferir. A barra vertical (base a 0,85 m, a 0,30 m da borda frontal da bacia, na parede lateral — 7.7.2.2.1, Figuras 106 e 107) só é lançada com a bacia modelada.", "NBR 9050:2020 7.7.1, 7.7.2.2, 5.6.4.1; Decreto 5.296/2004 art. 22", [za.id],
(Ea.length ? [{ id: "barras", texto: "Lançar as barras de apoio (" + Ea.length + " peça(s), SINAPI 100868/100867)", muda: "Entram no modelo e no orçamento; posição indicativa — conferir.", ops: Ea }] : []).concat([L("pec", "Especifique a bacia na altura da norma e o lavatório sem coluna; confira a transferência, a entrada independente e o alarme.")]));
});
var oa = h(P.saidas[i(P.acesso, 0)]).filter(function (za) { return za.v; });
var pa = {}; oa.forEach(function (za) { var Aa = (za.v.correr ? za.v.largura : za.v.folha) - J; if (Aa >= X.valor - 0.02 - 1e-6) pa[za.amb.id] = 1; });
var qa = {}; P.ambientes.forEach(function (za) { qa[za.id] = []; h(za.abertos).forEach(function (Aa) { qa[za.id].push(Aa); }); });
Z.forEach(function (za) {
var Aa = _(za); if (Aa.length < 2) return;
var Ba = (za.correr ? za.largura : za.folha) - J, Ca = Aa[0].a, Da = Aa[1].a, Ea = Math.abs(i(Ca.base, 0) - i(Da.base, 0));
var Fa = A.ptParede(P.porParede[za.parede], za.t, 0), Ga = ba.some(function (Ha) { return l([i(Ha.cx, 0), i(Ha.cz, 0)], Fa) <= i(Ha.comprimento, 0) / 2 + 2.0; });
if (Ba >= X.valor - 0.02 - 1e-6 && (Ea <= da.valor + 1e-6 || Ga)) { qa[Ca.id].push(Da.id); qa[Da.id].push(Ca.id); }
});
var ra = {}, sa = Object.keys(pa); sa.forEach(function (za) { ra[za] = 1; });
while (sa.length) { var ta = sa.shift(); h(qa[ta]).forEach(function (za) { if (!ra[za]) { ra[za] = 1; sa.push(za); } }); }
var ua = T.filter(function (za) { return za.pav === i(P.acesso, 0) && !ra[za.id]; });
if (!oa.length) K("ACS_ROTA_AUSENTE", "critico", "Sem acesso pela rua", "Não há porta em parede externa no pavimento de acesso: a rota acessível não começa.", "Lei 10.098/2000 art. 11; NBR 9050:2020 6.2", [], [L("ac", "Modele a porta de entrada (vão livre ≥ 0,80 m, sem degrau).")]);
else if (!Object.keys(pa).length) K("ACS_ROTA_AUSENTE", "critico", "Entrada sem vão livre de 0,80 m", "Nenhuma porta de entrada tem vão livre ≥ 0,80 m: ninguém em cadeira de rodas entra.", X.fonte, oa.map(function (za) { return za.id; }), $(oa[0].v, X.valor + J));
else if (ua.length) K("ACS_ROTA_AUSENTE", "critico", ua.length + " ambiente(s) fora da rota acessível", "Sem itinerário livre de barreiras (porta de vão livre ≥ 0,80 m, sem degrau) desde a entrada até: " + ua.map(function (za) { return "\"" + za.nome + "\""; }).join(", ") + ".", "Lei 10.098/2000 art. 11; Decreto 5.296/2004 art. 19; NBR 9050:2020 6.1", ua.map(function (za) { return za.id; }), [L("rota", "Corrija as portas estreitas e os degraus apontados acima (ACS_PORTA_VAO, ACS_DESNIVEL) e audite de novo.")]);
var va = T.filter(function (za) { return za.pav !== i(P.acesso, 0); });
if (va.length && !ba.length && !P.ambientes.some(function (za) { return /elevador|plataforma/.test(za.norm); }))
K("ACS_ROTA_AUSENTE", "critico", va.length + " ambiente(s) em pavimento sem acesso acessível", "Os pavimentos de cima só têm escada: sem rampa nem elevador/plataforma, não há rota acessível até eles.", "Decreto 5.296/2004 art. 20; NBR 9050:2020 6.3", va.map(function (za) { return za.id; }).slice(0, 8), [L("elev", "Preveja elevador/plataforma ou rampa.")]);
if (H.obrigatoria === true && oa.length) K("ACS_PORTA_BARRA_ANTIPANICO", "pendente", "Portas da rota de fuga acessível: barra antipânico", "As portas de corredores, acessos, áreas de resgate, escadas de emergência e descargas das rotas de fuga acessíveis têm barra antipânico (NBR 11785): " + oa.map(function (za) { return za.id; }).join(", ") + ".", "NBR 9050:2020 6.4.1.1", oa.map(function (za) { return za.id; }), [L("bap", "Especifique a barra antipânico (SINAPI insumo 39615 — só o material).")]);
if ((H.obrigatoria === true || Q) && P.ambientes.some(function (za) { return za.tipo.id === "garagem"; }))
K("ACS_VAGA_PCD", "pendente", "Vagas PcD: conferir", "2 % das vagas para PcD (mínimo 1), perto dos acessos, faixa adicional ≥ 1,20 m, ≤ 50 m do acesso. As vagas não estão modeladas; a dimensão da vaga (Res. Contran 304/2008) não foi lida — sem fonte.", "Lei 13.146/2015 art. 47 §1; NBR 9050:2020 6.14", P.ambientes.filter(function (za) { return za.tipo.id === "garagem"; }).map(function (za) { return za.id; }), [L("vg", "Demarque as vagas PcD (2 %, mínimo 1) na garagem.")], "X");
if (G === "A-2") K("ACS_MULTIFAMILIAR_UH", "pendente", "Multifamiliar: unidades adaptáveis", "As unidades devem ser ADAPTÁVEIS (leiaute alterável sem mexer em estrutura e instalações) ou, em alvenaria estrutural/paredes de concreto, ≥ 3 % internamente acessíveis (mín. 1). Dispensas: ≤ 1 dormitório e 35 m²; 2 dormitórios e 41 m².", "Decreto 9.451/2018 arts. 3 a 6 e 9", [], [L("uh", "Declare no memorial como as unidades atendem (adaptáveis ou 3 % acessíveis).")]);
K("ACS_PENDENCIAS", "pendente", "Itens da NBR 9050 que o motor não mede", "Iluminância da rota (150 lux a 1,00 m — 6.1.2), manobra com deslocamento (Figura 8, não transcrita), área de transferência ao lado da bacia, ferragens (alavanca a 0,80–1,10 m, ≤ 36 N), piso tátil direcional (NBR 16537 7.3), área de resgate (6.4.2), elevador (NBR NM 313, não lida) e a dimensão da vaga PcD (Res. Contran 304/2008, não lida).", "NBR 9050:2020; NBR 16537:2024", [], [L("pend", "Confira estes itens no projeto executivo.")], "X");
return ya(P);
function wa(za) { var Aa = [Infinity, Infinity, -Infinity, -Infinity]; za.forEach(function (Ba) { Aa[0] = Math.min(Aa[0], Ba[0]); Aa[1] = Math.min(Aa[1], Ba[1]); Aa[2] = Math.max(Aa[2], Ba[0]); Aa[3] = Math.max(Aa[3], Ba[1]); }); return Aa; }
function xa(za, Aa, Ba) {
var Ca = [], Da = za.maoDireita ? 1 : -1, Ea = za.t - Da * za.largura / 2, Fa = -Da, Ga = za.abreFora ? 1 : -1;
Aa.forEach(function (Ha) {
var Ia = Ha.tr.lado === Ga, Ja = Ia ? Ba.valor : Ba.aFavor;
var Ka = Ha.tr.t0, La = Ha.tr.t1, Ma = true, Na = Ha.a.trechos.filter(function (Qa) { return Qa.paredeId === Ha.tr.paredeId && Qa.lado === Ha.tr.lado; });
while (Ma) { Ma = false; Na.forEach(function (Qa) { if (Qa.t1 >= Ka - 0.03 && Qa.t0 < Ka - 1e-6) { Ka = Qa.t0; Ma = true; } if (Qa.t0 <= La + 0.03 && Qa.t1 > La + 1e-6) { La = Qa.t1; Ma = true; } }); }
var Oa = Fa > 0 ? La - Ea : Ea - Ka;
var Pa = P.vaos.filter(function (Qa) { return Qa.id !== za.id && Qa.parede === za.parede; });
Pa.forEach(function (Qa) { var Ra = Qa.t - Qa.largura / 2, Sa = Qa.t + Qa.largura / 2; if (Fa > 0 && Ra >= Ea - 1e-6) Oa = Math.min(Oa, Ra - Ea); if (Fa < 0 && Sa <= Ea + 1e-6) Oa = Math.min(Oa, Ea - Sa); });
if (Oa < Ja - 0.01) Ca.push({ amb: Ha.a.nome, tem: Math.max(0, Oa), req: Ja, puxa: Ia });
});
return Ca;
}
function ya(za) {
F.forEach(function (Ba) { Ba.solucoes.forEach(function (Ca) { if (Ca.ops && !Ca.ops.length) delete Ca.ops; }); });
var Aa = {}; F.forEach(function (Ba) { Aa[Ba.codigo] = (Aa[Ba.codigo] || 0) + 1; });
return { problemas: F, porCodigo: Aa, escopo: { obrigatoria: H.obrigatoria, motivo: H.motivo, projetoAcessivel: I, comum: !!(za && Q) },
resumo: { erros: F.filter(function (Ba) { return Ba.gravidade === "erro"; }).length, avisos: F.filter(function (Ba) { return Ba.gravidade === "aviso" && Ba.peso !== "info" && Ba.peso !== "pendente"; }).length, info: F.filter(function (Ba) { return Ba.peso === "info" || Ba.peso === "pendente"; }).length } };
}
}
var v = { auditar: u };
a.AcsAuditor = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
