/*RA:f2dbd72de4bf7fc07db700f9cfaf0873:69b66ea08e21c79a6aabb958412befe3*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function c() { return b("EleTabelas", "./eletabelas.js"); }
function d() { return b("EleCircuitos", "./elecircuitos.js"); }
function e(m) { return Array.isArray(m) ? m : []; }
function f(m, n) { var o = Number(m); return m != null && m !== "" && isFinite(o) ? o : n; }
function g(m) { return m == null ? "" : String(m); }
function h(m) { return (Math.round(m * 100) / 100).toFixed(2).replace(".", ","); }
function i(m) { return m == null ? m : JSON.parse(JSON.stringify(m)); }
function j(m, n) {
var o = i(m), p = d();
var q = {}; e(o.familias).forEach(function (s) { q[String(s.id)] = s; });
var r = [];
n.forEach(function (s) {
if (s.op === "instancia" && q[String(s.id)]) { var t = q[String(s.id)]; t.inst = t.inst || {}; Object.keys(s.inst || {}).forEach(function (u) { if (s.inst[u] === "" || s.inst[u] == null) delete t.inst[u]; else t.inst[u] = i(s.inst[u]); }); }
else if (s.op === "instAlterar") { e(o.instalacoes && o.instalacoes.trechos).forEach(function (u) { if (String(u.id) === String(s.id)) Object.keys(s).forEach(function (v) { if (v !== "op" && v !== "id") u[v] = s[v]; }); }); }
else r.push(s);
});
return r.length ? p._baseMaisOps(o, r) : o;
}
function k(m) {
m = m || {};
var n = c(), o = d(), p = m.estado, q = m.avaliarFam, r = [];
function s(V, W, X, Y, Z, _, $) {
r.push({ tipo: V, codigo: V, gravidade: W, nivel: X, nivelRotulo: t(X), titulo: Y, texto: Z, pecas: e(_).filter(function (aa) { return aa != null; }).map(String), solucoes: e($) });
}
function t(V) { var W = b("EleRegras", "./eleregras.js"); return W ? W.rotuloNivel(V) : V; }
var u = o.analisar({ estado: p, avaliarFam: q, criterios: m.criterios });
if (!u.ok) return { problemas: [], porCodigo: {}, analise: u, aviso: u.motivo, norma: n.NORMA };
var v = u.criterios, w = u.quadro, x = u.projetoGravado;
var y = null;
function z(V) {
if (!V && y) return JSON.parse(JSON.stringify(y));
var W = o.lancar({ estado: V || p, avaliarFam: q, criterios: m.criterios, loteId: "corr" }), X = W.ok ? W.ops : [];
if (!V) y = JSON.parse(JSON.stringify(X));
return X;
}
function A(V) { return { id: "relancar", texto: V || "Refazer circuitos, quadro e eletrodutos (o que atende fica)", ops: z() }; }
function B(V, W) {
var X = [], Y = Array.isArray(V) ? V : [V], Z = Y[0], _ = {}; Y.forEach(function (ca) { _[ca.id] = 1; });
Y.forEach(function (ca) { ca.pontos.forEach(function (da) { var ea = u.existe[da]; if (!ea || !ea.familia) return; var fa = {}; fa[o.campoCircuito ? o.campoCircuito(ea.kind) : "Circuito"] = ""; X.push({ op: "instancia", id: da, inst: fa }); }); });
if (w && w.existente && x) { var $ = i(x); $.circuitos = e($.circuitos).filter(function (ca) { return !_[ca.id]; }); X.push({ op: "instancia", id: w.id, inst: { Projeto_eletrico: JSON.stringify($) } }); }
var aa = j(p, X), ba = z(aa);
return { id: "redividir", texto: W || "Dividir de novo os pontos do " + Z.id + " pelas regras (luz × tomada, cozinha/serviço, aparelho > 10 A, limite RA)", ops: X.concat(ba) };
}
function C(V) { return B(u.circuitos.filter(function (W) { return W.tipo === "luz" && W.chave === V.chave; }), "Dividir de novo a iluminação do pavimento por setor (social, serviço, íntimo)"); }
var D = u.pontos.filter(function (V) { return V.kind !== "interruptor"; }).map(function (V) { return V.id; });
if (!w || !w.existente || !x) {
s("ELE_CIRC_SEM_PROJETO", "erro", "C", "Pontos elétricos sem circuitos nem quadro", "Há " + u.pontos.length + " pontos elétricos e nenhum quadro com o projeto dos circuitos: o modelo fica sem disjuntor, cabo, DR e DPS no orçamento.", D.slice(0, 20),
[A("Lançar circuitos, quadro e eletrodutos")]);
return U();
}
var E = {}; e(x.circuitos).forEach(function (V) { e(V.pontos).forEach(function (W) { E[W] = V.id; }); });
var F = u.pontos.filter(function (V) { return !E[V.id] && !V.circManual; });
if (F.length) s("ELE_CIRC_SEM_CIRCUITO", "erro", "C", F.length + " ponto(s) fora dos circuitos do quadro", "Pontos lançados depois dos circuitos (ou apagados do projeto): sem circuito, ficam sem disjuntor e sem cabo no orçamento.", F.map(function (V) { return V.id; }),
[A("Pôr os pontos novos nos circuitos (e traçar os eletrodutos deles)")]);
var G = n.fatorTemperatura(v.tempAmbiente.valor);
u.circuitos.forEach(function (V) {
var W = V.guardado, X = V.pontos.map(function (qa) { return u.existe[qa]; }).filter(Boolean), Y = V.id + " (" + V.nome + ")";
var Z = V.pontos.slice().concat(w ? [w.id] : []);
var _ = X.some(function (qa) { return qa.kind === "luz"; }), $ = X.some(function (qa) { return qa.kind === "tug" || qa.kind === "tue"; });
if (_ && $) s("ELE_CIRC_MISTURA", "erro", "N", Y + ": luz e tomada no mesmo circuito", "Circuitos terminais distintos para pontos de iluminação e de tomada — " + n.n5410("4.2.5.5") + " (o projeto RA não usa a exceção da 9.5.3.3).", Z, [B(V)]);
function aa(qa) { return qa.grupo === "cozinha_servico" && (qa.kind === "tug" || o.aparelhoLeve(qa, v)); }
var ba = X.filter(function (qa) { return qa.kind === "tug" && aa(qa); });
if (ba.length && X.some(function (qa) { return qa.kind !== "interruptor" && !aa(qa); }))
s("ELE_CIRC_COZINHA", "erro", "N", Y + ": tomada de cozinha/serviço junto de outra carga", "As tomadas de cozinhas, copas, áreas de serviço e lavanderias ficam em circuitos só delas — " + n.n5410("9.5.3.2") + ".", Z, [B(V)]);
var ca = X.filter(function (qa) { return qa.kind === "tue" && qa.va / (qa.tensao || v.tensaoFN.valor) > 10 + 1e-9; });
if (ca.length && X.length > 1) s("ELE_CIRC_TUE", "erro", "N", Y + ": aparelho acima de 10 A sem circuito independente", ca.map(function (qa) { return qa.aparelhoNome; }).join(", ") + ": todo ponto de equipamento com corrente nominal acima de 10 A constitui circuito independente — " + n.n5410("9.5.3.1") + ".", Z, [B(V)]);
var da = X.filter(function (qa) { return qa.kind === "tue" && Math.abs(f(qa.tensao, v.tensaoFN.valor) - f(V.tensao, v.tensaoFN.valor)) > 1; });
if (da.length) s("ELE_CIRC_TUE", "erro", "N", Y + ": aparelho em " + da[0].tensao + " V num circuito de " + V.tensao + " V", da.map(function (qa) { return qa.aparelhoNome + " (" + qa.tensao + " V)"; }).join(", ") + ": o aparelho fica num circuito independente na tensão dele (2 fases para 220 V; o dispositivo secciona todas as fases — " + n.n5410("9.5.3.1 e 9.5.4") + ").", Z, [B(V)]);
if (!V.fases) s("ELE_CIRC_220_1F", "erro", "A", Y + ": 220 V num fornecimento de uma fase", "O fornecimento tipo A da CEMIG é fase-neutro em 127 V (ND-5.1 4.5.1.1): aparelho em 220 V pede o tipo B (2 fases).", Z, [A("Refazer com o fornecimento de 2 fases")]);
var ea = V.tipo === "luz" ? v.luzIbMax.valor : (V.tipo === "tug" ? v.tugIbMax.valor : null);
if (ea != null && V.dim.ib > ea + 1e-9) s("ELE_CIRC_LIMITE", "aviso", "C", Y + ": " + h(V.dim.ib) + " A (critério RA: até " + h(ea) + " A)", "Acima do limite de projeto RA para o circuito (" + (V.tipo === "luz" ? v.luzIbMax.fonte : v.tugIbMax.fonte) + ").", Z, [V.tipo === "luz" ? C(V) : B(V)]);
var fa = V.tipo === "luz" ? X.filter(function (qa) { return qa.kind === "luz"; }).length : (V.tipo === "tug" ? X.filter(function (qa) { return qa.kind !== "interruptor"; }).length : 0);
var ga = V.tipo === "luz" ? v.luzPontosMax : (V.tipo === "tug" ? v.tugPontosMax : null);
if (ga && fa > ga.valor + 1e-9) s("ELE_CIRC_LIMITE", "aviso", "C", Y + ": " + fa + " pontos (critério RA: até " + ga.valor + ")", "Acima do número de pontos do critério RA para o circuito (" + ga.fonte + ").", Z, [V.tipo === "luz" ? C(V) : B(V)]);
if (!W) return;
var ha = f(W.secao, null), ia = f(W.disjuntor, null), ja = V.tipo === "luz" ? n.T47.iluminacao : n.T47.forca;
if (ha != null && ha < ja - 1e-9) s("ELE_CIRC_SECAO_MINIMA", "erro", "N", Y + ": condutor de " + String(ha).replace(".", ",") + " mm² abaixo do mínimo", "Seção mínima de cobre para circuito de " + (V.tipo === "luz" ? "iluminação: 1,5 mm²" : "força (tomadas): 2,5 mm²") + " — " + n.n5410(n.T47.item) + ".", Z, [A("Redimensionar o " + V.id)]);
if (ha != null && ia != null) {
var ka = n.iz(V.dim.metodo.ref, 2, ha), la = n.fatorAgrupamento(V.dim.nAgrup), ma = ka != null ? ka * G * la : null;
if (V.dim.ib > ia + 1e-9 || (ma != null && ia > ma + 1e-9))
s("ELE_CIRC_SOBRECARGA", "erro", "N", Y + ": " + (V.dim.ib > ia + 1e-9 ? "corrente de projeto " + h(V.dim.ib) + " A acima do disjuntor de " + ia + " A" : "disjuntor de " + ia + " A acima da capacidade do condutor (" + h(ma) + " A)"),
"Coordenação IB ≤ In ≤ Iz — " + n.n5410(n.COORD.item) + "; Iz = " + ka + " A (Tabela 36, método " + V.dim.metodo.ref + ", 2 condutores carregados) × " + G + " (Tabela 40) × " + la + " (Tabela 42, " + V.dim.nAgrup + " circuito(s) no eletroduto mais cheio).", Z,
[A("Redimensionar o " + V.id + " (seção e disjuntor)"), B(V)]);
var na = n.r70(ha), oa = na != null ? 200 * (na / 1000) * V.dim.L * V.dim.ib / V.tensao : null, pa = V.dim.limiteQueda;
if (oa != null && oa > pa + 1e-9) s("ELE_CIRC_QUEDA", "erro", "N", Y + ": queda de tensão de " + h(oa) + " % (limite " + h(pa) + " %)", "No máximo 4 % no circuito terminal e 5 % do ponto de entrega com o alimentador — " + n.n5410(n.QUEDA.item) + "; " + h(V.dim.L) + " m até o ponto mais longe" + (V.dim.estimado ? " (ESTIMADO: falta eletroduto)" : "") + ", cobre a 70 °C (" + n.RESISTENCIA.fonte + ").", Z,
[A("Aumentar a seção do " + V.id), B(V)]);
}
if (V.dr.length && !W.dr) s("ELE_CIRC_DR_FALTA", "erro", "N", Y + ": sem DR de 30 mA", "Proteção adicional por DR de alta sensibilidade (≤ 30 mA) obrigatória — " + n.n5410(n.DR.item + " " + V.dr.map(function (qa) { return qa + ")"; }).join(", ")) + ": " + V.dr.map(function (qa) { return n.DR.casos[qa]; }).join("; ") + ".", Z, [A("Pôr o " + V.id + " sob um DR de 30 mA")]);
if (V.semRota.length) s("ELE_PONTO_SEM_ROTA", "aviso", "C", Y + ": " + V.semRota.length + " ponto(s) sem eletroduto até o quadro", "Sem o eletroduto, o comprimento (queda de tensão), o agrupamento e o cabo do orçamento saem ESTIMADOS (em L pelo teto).", V.semRota.concat(w ? [w.id] : []), [A("Traçar os eletrodutos que faltam")]);
});
if (o.equilibrioLuz) o.equilibrioLuz(u.circuitos, u.existe, v).forEach(function (V) {
if (V.razao <= v.luzEquilibrio.valor + 1e-9 || !(V.razaoNova < V.razao * 0.8)) return;
var W = u.circuitos.filter(function (X) { return V.circuitos.indexOf(X.id) >= 0; });
s("ELE_CIRC_DESEQUILIBRIO", "aviso", "C", "Iluminação desequilibrada: " + W.map(function (X) { return X.id; }).join(" e ") + " vão de " + Math.round(V.menor) + " a " + Math.round(V.maior) + " VA",
"Um circuito leva " + h(V.razao) + " vezes a carga do outro (critério RA: até " + h(v.luzEquilibrio.valor) + " vezes) e a casa quase toda fica no escuro com um disjuntor. Por setor (social, serviço, íntimo) ficam " + V.novos.map(Math.round).join(" e ") + " VA.",
W.reduce(function (X, Y) { return X.concat(Y.pontos); }, [w.id]), [B(W, "Dividir a iluminação por setor (" + V.novos.map(Math.round).join(" e ") + " VA)")]);
});
var H = u.estadoRede || p;
e(H && H.instalacoes && H.instalacoes.pecas).forEach(function (V) {
if (!V || !/^caixa_octog/.test(String(V.peca)) || (V.sistema && V.sistema !== "eletrica")) return;
var W = e(H.instalacoes.trechos).filter(function (X) {
if (!X || X.sistema !== "eletrica" || !X.p1 || !X.p2 || Math.sqrt(Math.pow(X.p1.x - X.p2.x, 2) + Math.pow(X.p1.y - X.p2.y, 2) + Math.pow(X.p1.z - X.p2.z, 2)) < 0.12) return false;
return [X.p1, X.p2].some(function (Y) { return Math.sqrt(Math.pow(f(Y.x, 0) - f(V.x, 0), 2) + Math.pow(f(Y.y, 0) - f(V.y, 0), 2) + Math.pow(f(Y.z, 0) - f(V.z, 0), 2)) <= 0.12; });
});
if (W.length <= v.bocasMax.valor) return;
s("ELE_CIRC_CAIXA_CHEIA", "aviso", "A", "Caixa " + V.id + " com " + W.length + " eletrodutos", "A caixa octogonal 4 × 4 tem " + v.bocasMax.valor + " entradas (" + v.bocasMax.fonte + "): os outros não têm onde entrar.", [V.id].concat(W.map(function (X) { return X.id; })),
[{ id: "nota-caixa-cheia", texto: "Passe o aparelho de circuito próprio direto do quadro até o ponto dele, ou ponha outra caixa no teto e divida os eletrodutos entre as duas." }]);
});
var I = u.geral && u.geral.In, J = {}; e(x.circuitos).forEach(function (V) { J[V.id] = Number(V.disjuntor) || 0; });
e(x.drs).forEach(function (V) {
var W = e(V.circuitos).reduce(function (Y, Z) { return Y + (J[Z] || 0); }, 0), X = I != null ? Math.min(W, I) : W;
if (Number(V.In) + 1e-9 < X) s("ELE_CIRC_DR_SOBRECARGA", "erro", "C", V.id + ": DR de " + V.In + " A atrás de " + W + " A de disjuntores", "O interruptor DR não se protege contra sobrecarga: a corrente nominal dele deve cobrir a soma dos disjuntores a jusante (" + W + " A" + (I != null && I < W ? ", limitada ao geral de " + I + " A" : "") + ") — " + n.n5410("6.3.6.2.2 a)") + " (critério RA conservador). Sem DR em série no quadro, a seletividade entre DR (6.3.6.3) não se aplica; um DR geral a montante precisaria de IΔn de pelo menos 3 × 30 mA e de não atuar antes do de 30 mA — o tipo S é a forma usual (6.3.6.3.2 e a NOTA).",
[w.id].concat(e(V.circuitos).reduce(function (Y, Z) { var _ = u.circuitos.filter(function ($) { return $.id === Z; })[0]; return Y.concat(_ ? _.pontos : []); }, [])), [A("Refazer o quadro: DR de " + (K(X) || "?") + " A ou dividir o grupo")]);
});
function K(V) { var W = n.DR_A; for (var X = 0; X < W.length; X++) if (W[X] >= V - 1e-9) return W[X]; return null; }
if (u.dps.exigido && !x.dps) s("ELE_CIRC_DPS_FALTA", "erro", "N", "Quadro sem DPS", (u.dps.classe === "I" ? "A edificação pede DPS classe I na entrada (NBR 5419-4:2026, C.1.7)." : "Com a linha da distribuidora aérea em região AQ2 a proteção contra sobretensões é obrigatória — " + n.n5410(n.DPS.item) + " (" + v.dpsAQ2.fonte + ")."), [w.id], [A("Pôr os DPS no quadro")]);
if (x.dps && u.dps.classe === "I" && (x.dps.classe !== "I" || !(Number(x.dps.iimp_kA) + 1e-9 >= u.dps.iimp_kA))) s("ELE_CIRC_DPS_CLASSE", "erro", "N", "DPS do quadro não serve para a edificação com SPDA", "O quadro gravado tem DPS " + (x.dps.classe === "I" ? "classe I de " + String(x.dps.iimp_kA).replace(".", ",") + " kA" : "classe II") + "; é preciso " + u.dps.nome + " (NBR 5419-4:2026, C.1.7).", [w.id], [A("Trocar os DPS do quadro")]);
if (u.dps.spdaGravado >= 0 && u.dps.spdaGravado !== u.dps.spda) s("ELE_CIRC_DPS_SPDA_MUDOU", "aviso", "N", "A resposta sobre o SPDA mudou depois do quadro", "O quadro foi feito com outra resposta sobre o SPDA (para-raios). Confira qual vale e refaça Circuitos e quadro.", [w.id], [A("Refazer o quadro com a resposta atual")]);
if (u.dps.spda < 0) s("ELE_CIRC_DPS_SPDA", "aviso", "N", "Confirme se a edificação tem SPDA", (x.dps ? "O quadro tem DPS classe II." : "O quadro está sem DPS.") + " Com para-raios (SPDA) o DPS classe I na entrada é obrigatório (NBR 5419-4:2026, C.1.7): responda na janela Circuitos e quadro.", [w.id], []);
var L = u.demanda && u.demanda.entrada, M = u.geral && u.geral.In, N = u.alimentador && u.alimentador.secao;
var O = [];
if (M == null) O.push("disjuntor geral sem corrente nominal (" + h(u.geral.ib) + " A por fase passa de 250 A)");
else if (L && M > L.disjuntor_A) O.push("disjuntor geral de " + M + " A acima do disjuntor da entrada CEMIG (" + L.disjuntor_A + " A, " + L.tabela + " faixa " + L.faixa + ")");
if (M != null && N == null) O.push("alimentador sem seção: nenhuma até 95 mm² atende " + M + " A e a queda de " + h(v.quedaAlimentadorMax.valor) + " % em " + h(u.alimentador.comprimento) + " m");
if (O.length) s("ELE_CIRC_GERAL", "erro", "N", "Quadro: " + O.join("; "), "O disjuntor geral protege o alimentador (IB ≤ In ≤ Iz — " + n.n5410(n.COORD.item) + ", queda pela " + n.n5410(n.QUEDA.item) + ") e não passa do disjuntor do padrão de entrada (critério RA, seletividade).", [w.id],
[{ id: "nota-geral", texto: "Confira a distância real do medidor ao quadro em Critérios dos circuitos (o alimentador de " + h(u.alimentador.comprimento) + " m é " + (u.alimentador.provisorio ? "PROVISÓRIO" : (u.alimentador.origem === "modelo" ? "o medido no modelo" : "o informado")) + "), ponha o quadro mais perto do medidor ou reveja o tipo de fornecimento; depois rode Circuitos e quadro de novo." }]);
Object.keys(u.eletrodutos).forEach(function (V) {
var W = u.eletrodutos[V]; if (!W.lotado) return;
var X = [];
if (W.dnMinimo != null) X.push({ id: "dn", texto: "Trocar o eletroduto " + V + " para DN " + W.dnMinimo, ops: [{ op: "instAlterar", id: V, dn: W.dnMinimo }] });
else {
var Y = u.grafo.trechos[V], Z = Math.ceil(W.circuitos.length / 2), _ = { op: "trecho", id: V + "-b", sistema: "eletrica", material: Y.material, dn: 32, p1: i(Y.p1), p2: i(Y.p2), aplicacao: Y.aplicacao };
var $ = f(Y.p2.x, 0) - f(Y.p1.x, 0), aa = f(Y.p2.z, 0) - f(Y.p1.z, 0), ba = Math.sqrt($ * $ + aa * aa) || 1, ca = -aa / ba * 0.04, da = $ / ba * 0.04;
if (ba < 0.05) { ca = 0.04; da = 0; }
_.p1.x += ca; _.p1.z += da; _.p2.x += ca; _.p2.z += da;
var ea = i(x); ea.eletrodutos = ea.eletrodutos || {}; ea.eletrodutos[V] = W.circuitos.slice(0, Z); ea.eletrodutos[V + "-b"] = W.circuitos.slice(Z);
X.push({ id: "paralelo", texto: "Passar um eletroduto DN 32 ao lado (" + V + "-b) com " + (W.circuitos.length - Z) + " dos " + W.circuitos.length + " circuitos — confira as pontas nas caixas", ops: [_, { op: "instAlterar", id: V, dn: 32 }, { op: "instancia", id: w.id, inst: { Projeto_eletrico: JSON.stringify(ea) } }] });
}
s("ELE_ELETRODUTO_LOTADO", "erro", "A", "Eletroduto " + V + " lotado: " + W.condutores + " condutores em DN " + W.dn, "Pela ficha do fabricante (" + n.OCUPACAO.fonte + "), " + W.condutores + " condutores de " + String(W.secaoMaior).replace(".", ",") + " mm² pedem " + (W.dnMinimo ? "DN " + W.dnMinimo : "mais que um DN 32") + " — taxa de ocupação da " + n.n5410("6.2.11.1.6 a)") + " (40 % para 3 ou mais condutores). Circuitos: " + W.circuitos.join(", ") + ".", [V], X);
});
e(u.grafo && u.grafo.trechos ? Object.keys(u.grafo.trechos) : []).forEach(function (V) {
var W = u.grafo.trechos[V], X = f(W.comprimento, null); if (X == null) return;
if (X > n.ELETRODUTO.trechoInterno_m + 1e-6) {
var Y = { x: (f(W.p1.x, 0) + f(W.p2.x, 0)) / 2, y: (f(W.p1.y, 0) + f(W.p2.y, 0)) / 2, z: (f(W.p1.z, 0) + f(W.p2.z, 0)) / 2 };
s("ELE_ELETRODUTO_LONGO", "aviso", "N", "Eletroduto " + V + " com " + h(X) + " m sem caixa", "Trecho contínuo sem caixa até 15 m (interno), menos 3 m por curva — " + n.n5410("6.2.11.1.6 b)") + ".", [V],
[{ id: "caixa", texto: "Partir o eletroduto ao meio com uma caixa de passagem", ops: [{ op: "apagar", id: V }, { op: "trecho", id: V + "-1", sistema: "eletrica", material: W.material, dn: W.dn, p1: i(W.p1), p2: Y, aplicacao: W.aplicacao }, { op: "trecho", id: V + "-2", sistema: "eletrica", material: W.material, dn: W.dn, p1: i(Y), p2: i(W.p2), aplicacao: W.aplicacao },
{ op: "peca", id: "elecp-" + V, peca: W.aplicacao === "parede" ? "caixa_4x4" : "caixa_octogonal", sistema: "eletrica", material: "pvc", x: Y.x, y: Y.y, z: Y.z, rotY: 0 }] }]);
}
});
var P = u.leitura.ambDe ? u.leitura.ambDe([w.p[0] + w.dir[0] * 0.3, w.p[2] + w.dir[1] * 0.3], 0) : null, Q = u.leitura.ambientes.filter(function (V) { return V.id === P; })[0];
if (Q && (Q.cls.grupo === "banheiro" || Q.tipo.id === "area_servico" || Q.cls.grupo === "externa" || Q.cls.grupo === "varanda"))
s("ELE_QUADRO_LOCAL", "aviso", "C", "Quadro em \"" + Q.nome + "\"", "O quadro fica em local de fácil acesso (" + n.n5410("6.5.4.8") + ") e, pelo critério RA, fora de área molhada, sujeita a lavagem ou externa.", [w.id],
[{ id: "nota-mover", texto: "Arraste o quadro para a circulação ou a sala e rode \"Circuitos e quadro\" de novo (os eletrodutos novos saem do lugar novo)." }]);
var R = !!(w.f && w.f.famId === "ele-quadro");
var S = f(w.f && w.f.inst && w.f.inst.$tipo && w.f.inst.$tipo.Disjuntores, R ? f(w.espacos, null) : null);
if (S != null && u.modulos > S) s("ELE_QUADRO_ESPACO", "aviso", "N", "Quadro com " + S + " espaços para " + u.modulos + " módulos", "Disjuntores, DR, DPS, geral e a reserva para ampliação (" + u.reserva + " — " + n.n5410(n.T59.item) + ") não cabem no quadro.", [w.id],
[u.quadroModelo ? { id: "quadro", texto: "Trocar o quadro pelo de " + u.quadroModelo.espacos + " espaços", ops: R && d().instQuadroEle ? [{ op: "instancia", id: w.id, tipoId: d().instQuadroEle(u.quadroModelo, u.modulos).tipoId, inst: { $tipo: d().instQuadroEle(u.quadroModelo, u.modulos).$tipo } }] : [{ op: "instancia", id: w.id, inst: { $tipo: { Material_quadro: u.quadroModelo.material, Instalacao: u.quadroModelo.instalacao, Disjuntores: u.quadroModelo.espacos, Corrente: u.quadroModelo.corrente, Largura: 0.40, Altura: 0.50, Profundidade: 0.12 } } }] } : { id: "nota-quadro", texto: "Divida a instalação em dois quadros." }]);
return U();
function T() {
var V = b("EleEnterrada", "./eleenterrada.js"); if (!V) return;
var W = null; try { W = V.analisar(p, { A: u }); } catch (X) { r.push({ tipo: "ELE_ENTERRADA_FALHA", codigo: "ELE_ENTERRADA_FALHA", gravidade: "aviso", nivel: "C", nivelRotulo: t("C"), titulo: "Linha enterrada não conferida", texto: String(X && X.message || X), pecas: [], solucoes: [] }); return; }
e(W && W.redes).forEach(function (X) {
e(X.violacoes).forEach(function (Y) {
var Z = Y.texto; e(X.trechos).slice().sort(function (ca, da) { return String(da.id).length - String(ca.id).length; }).forEach(function (ca) { if (ca.nome) Z = Z.split("Eletroduto " + ca.id + " ").join("Trecho " + ca.nome + " "); });
var _ = Y.trecho ? [Y.trecho] : e(X.trechos).map(function (ca) { return ca.id; }), $ = [];
if (Y.tipo === "cabo") {
var aa = e(X.trechos).filter(function (ca) { return !ca.caboOk; }), ba = (a.BimInst && a.BimInst.CABO_1KV) || "Cabo unipolar 0,6/1 kV";
$.push({ id: "cabo-1kv", texto: "Trocar para " + ba + " nos " + aa.length + " trecho(s) enterrados desta linha", ops: aa.map(function (ca) { return { op: "instAlterar", id: ca.id, cabo: ba }; }) });
}
s("ELE_ENTERRADA_" + String(Y.tipo).toUpperCase(), "erro", "N", X.nome + ": linha enterrada fora da norma", Z + " (" + Y.norma + ").", _, $);
});
});
e(W && W.avisos).forEach(function (X) { s("ELE_ENTERRADA_CAIXA_SEM_ENTRADA", "aviso", "C", "Caixa sobre a linha sem eletroduto ligado", X.texto, [X.caixa, X.trecho], []); });
}
function U() {
T();
r.forEach(function (W) { W.solucoes.forEach(function (X) { if (X.ops && !X.ops.length) { delete X.ops; X.id = "nota-" + X.id; X.texto = "Nada a refazer automaticamente: ajuste à mão e rode o auditor de novo."; } }); });
var V = {}; r.forEach(function (W) { V[W.codigo] = (V[W.codigo] || 0) + 1; });
return { problemas: r, porCodigo: V, analise: u, norma: n.NORMA, aviso: n.NORMA.ressalva };
}
}
var l = { auditar: k, aplicarOps: j };
a.EleCircAuditor = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
