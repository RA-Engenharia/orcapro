/*RA:8b29f1d5c3c327c409b34d494a599e6f:4cc3268906c22401b91fbcc6c8a171d8*/
(function (a) {
"use strict";
function b(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) {} } return null; }
function c() { return b("EleRegras", "./eleregras.js"); }
function d() { return b("EleAuto", "./eleauto.js"); }
function e() { return b("EsqAuto", "./esqauto.js"); }
function f() { return b("EleCircuitos", "./elecircuitos.js"); }
function g() { return b("EleTracado", "./eletracado.js"); }
function h() { return b("EleParede", "./eleparede.js"); }
function i() { return b("BimInst", "./biminst.js"); }
function j(t) { return Array.isArray(t) ? t : []; }
function k(t) { return (Math.round(t * 100) / 100).toFixed(2).replace(".", ","); }
function l(t) { return Math.round(t * 10000) / 10000; }
function m(t, u) { return t[0] * u[0] + t[1] * u[1]; }
function n(t, u) { return [t[0] - u[0], t[1] - u[1]]; }
function o(t, u) { var v = n(t, u); return Math.sqrt(m(v, v)); }
function p(t, u) {
var v = {}, w = {}; u.forEach(function (y) { w[String(y)] = 1; });
Object.keys(t || {}).forEach(function (y) { v[y] = t[y]; });
v.familias = j(t && t.familias).filter(function (y) { return y && !w[String(y.id)]; });
if (t && t.instalacoes) { var x = {}; Object.keys(t.instalacoes).forEach(function (y) { x[y] = t.instalacoes[y]; }); x.pecas = j(t.instalacoes.pecas).filter(function (y) { return y && !w[String(y.id)]; }); v.instalacoes = x; }
return v;
}
function q(t, u, v) {
var w = e(), x = null;
t.paredes.forEach(function (y) {
if (y.pav !== v) return;
var z = w.eixoU(y.rotY), A = w.eixoN(y.rotY), B = n(u.p, [y.cx, y.cz]), C = m(B, z), D = m(B, A);
if (Math.abs(C) > y.comprimento / 2 + 0.02) return;
var E = Math.abs(Math.abs(D) - y.espessura / 2); if (E > 0.06) return;
var F = D > 0 ? 1 : -1;
if (!x || E < x.d) x = { d: E, w: y, t: l(C), P: w.ptParede(y, C, F * y.espessura / 2), dir: [A[0] * F, A[1] * F], lado: F, pav: v };
});
return x;
}
function r(t) {
t = t || {};
var u = c(), v = d(), w = e(), x = u.criterios(t.criterios), y = t.estado, z = t.avaliarFam;
var A = v.leitura(y, z), B = w.dentro, C = [];
function D(ea, fa, ga, ha, ia, ja, ka) {
C.push({ tipo: ea, codigo: ea, gravidade: fa, nivel: ga, nivelRotulo: u.rotuloNivel(ga), titulo: ha, texto: ia, pecas: j(ja).map(String), solucoes: j(ka) });
}
function E(ea, fa) {
var ga = {}; Object.keys(t.criterios || {}).forEach(function (ia) { ga[ia] = t.criterios[ia]; }); ga.luzExterna = false; ga.fitaSanca = false; ga.chuveiroTodos = false;
var ha = v.gerar({ estado: fa || y, avaliarFam: z, ambientes: [ea], criterios: ga, loteId: "corr-" + ea });
return ha.ok ? ha.ops : [];
}
var F;
function G(ea) {
var fa = f(); if (!fa || !fa.doPonto || !fa.analisar) return null;
if (F === undefined) {
F = null;
if (j(y && y.instalacoes && y.instalacoes.trechos).some(function (ga) { return ga && ga.sistema === "eletrica"; })) { try { F = fa.analisar({ estado: y, avaliarFam: z, criterios: t.criterios }); } catch (ga) { F = null; } }
}
return F && F.ok !== false && F.grafo ? fa.doPonto(F, ea) : null;
}
var H = null, I = {};
function J(ea) {
ea = String(ea); if (I[ea]) return I[ea];
if (!H) { H = {}; [y && y.familias, y && y.instalacoes && y.instalacoes.pecas, y && y.instalacoes && y.instalacoes.trechos].forEach(function (ia) { j(ia).forEach(function (ja) { if (ja && ja.id != null) H[String(ja.id)] = 1; }); }); }
var fa = "elecp-" + ea, ga = fa, ha = 1; while (H[ga]) ga = fa + "-" + (++ha);
H[ga] = 1; I[ea] = ga; return ga;
}
function K(ea, fa) {
var ga = [ea.id].concat(ea.caixa ? [ea.caixa] : []), ha = G(ea.id);
var ia = ga.map(function (qa) { return { op: "apagar", id: qa }; }).concat(ha ? ha.apagar.map(function (qa) { return { op: "apagar", id: qa }; }) : []);
var ja = ha && ha.caixaFica && ea.caixa ? j(y && y.instalacoes && y.instalacoes.pecas).filter(function (qa) { return qa && String(qa.id) === String(ea.caixa); })[0] : null;
if (ja) ia.push({ op: "peca", id: J(ea.caixa), peca: ja.peca, sistema: ja.sistema || "eletrica", material: ja.material || "pvc", x: ja.x, y: ja.y, z: ja.z, rotY: ja.rotY || 0, alturaPiso: ja.alturaPiso });
var ka = (ha && ha.apagar.length ? " e os " + ha.apagar.length + " eletroduto(s) só dele" : "") + (ja ? " (a caixa fica como caixa de passagem)" : "");
var la = fa ? E(fa, p(y, ga)) : [];
var ma = j(y && y.familias).filter(function (qa) { return qa && String(qa.id) === String(ea.id); })[0], na = {};
["Comandos", "Comando", "Esquemas", "Circuito"].forEach(function (qa) { if (ma && ma.inst && ma.inst[qa] != null && ma.inst[qa] !== "") na[qa] = ma.inst[qa]; });
if (Object.keys(na).length) {
var oa = la.filter(function (qa) { return qa.op === "familia" && qa.famId === ma.famId; }), pa = oa.filter(function (qa) { return String(qa.id) === String(ea.id); })[0] || (oa.length === 1 ? oa[0] : null);
if (pa) { pa.inst = pa.inst || {}; Object.keys(na).forEach(function (qa) { pa.inst[qa] = na[qa]; }); }
}
return [{ id: "relancar", texto: "Tirar o ponto e relançar no lugar certo" + ka, ops: ia.concat(la) },
{ id: "apagar", texto: "Só tirar o ponto" + ka, ops: ia.slice() }];
}
var L = {}, M = {};
A.aparelhos.forEach(function (ea) {
if (ea.def.semParede) return;
var fa = "elee-" + ea.chave, ga = x.distTue.valor, ha = null, ia = u.tueDe(ea.def, Number((ea.f.inst && ea.f.inst.Capacidade_BTUh) || ea.va.Capacidade_BTUh || 0), x);
A.pontos.filter(function (ja) { return ja.kind === "tomada" && ja.pav === ea.pav && !M[ja.id] && !/^elet-/.test(ja.id); }).concat(A.caixas.filter(function (ja) { return !ja.dono && ja.pav === ea.pav && !M[ja.id]; })).forEach(function (ja) {
if (!v.serveTue(ia, ja)) return;
var ka = o(ja.p, ea.p), la = ja.id === fa ? -1 : ka;
if (ka <= ga + 1e-6 && (!ha || la < ha.d)) ha = { q: ja, d: la };
});
if (ha) { L[ea.chave] = ha.q.id; M[ha.q.id] = ea.id; }
});
j(A.ambientesIgnorados).forEach(function (ea) {
var fa = j(y && y.ambientes).filter(function (ja) { return ja && String(ja.id) === ea.id; })[0], ga = null;
var ha = fa && fa.calc ? j(fa.calc.contorno).map(function (ja) { return [Number(ja.x) || 0, Number(ja.z) || 0]; }) : [], ia = [0, 0];
ha.forEach(function (ja) { ia[0] += ja[0] / ha.length; ia[1] += ja[1] / ha.length; });
if (ha.length) A.ambientes.forEach(function (ja) { if (ja.base < ea.base - 0.3 && B(ia, ja.pts) && (!ga || ja.base > ga.base)) ga = ja; });
D("ELE_AMB_IGNORADO", "aviso", "C", "\"" + ea.nome + "\" (" + k(ea.area) + " m², nível " + k(ea.base) + " m) ignorado pela elétrica",
"Ambiente " + (ea.motivo || "sem nome e sem parede em volta") + (ga && !/pé-direito/.test(ea.motivo || "") ? ", por cima do \"" + ga.nome + "\"" : "") + ": não é cômodo — não recebe ponto, não entra nos circuitos e não gera folha. " +
"Se ele existe, dê o nome e levante as paredes; se foi desenhado por engano, apague-o.", [ea.id],
[{ id: "nota-nome", texto: "Abrir o ambiente (Propriedades › Nome) e dar o nome do cômodo" }, { id: "apagar-ambiente", texto: "Apagar o ambiente", ops: [{ op: "apagar", id: ea.id }] }]);
});
A.ambientes.forEach(function (ea) {
var fa = ea.cls, ga = fa.grupo, ha = "\"" + ea.nome + "\"";
if (!fa.casou) D("ELE_NOME", "aviso", "C", ha + ": nome sem tipo conhecido", "Sem tipo, vale a regra dos demais cômodos. Renomeie (Sala, Quarto, Cozinha, Banheiro…) para a regra certa.", [ea.id], [{ id: "nota-nome", texto: "Renomeie o ambiente em Propriedades › Nome." }]);
var ia = A.pontos.filter(function (ua) { return ua.amb === ea.id && ua.kind === "luminaria"; }), ja = A.pontos.filter(function (ua) { return ua.amb === ea.id && ua.kind === "interruptor"; });
var ka = A.pontos.filter(function (ua) { return ua.amb === ea.id && ua.kind === "tomada" && !M[ua.id]; });
if (!ia.length) D("ELE_SEM_LUZ", "erro", "N", ha + " sem ponto de luz", "Todo cômodo tem ao menos " + x.luzMinimo.valor + " ponto de luz fixo no teto, comandado por interruptor — " + u.citar(x.luzMinimo) + " (" + x.luzMinimo.fonte + ").", [ea.id],
[{ id: "gerar", texto: "Lançar os pontos que faltam no ambiente", ops: E(ea.id) }]);
else {
var la = u.nLuminarias(ea.area, ea.alongado, ea.comprimento, x);
if (ia.length < la) D("ELE_LUZ_POUCA", "aviso", "C", ha + ": " + ia.length + " ponto(s) de luz (critério RA: " + la + ")", "Pela área (" + k(ea.area) + " m²) o critério RA sugere " + la + " ponto(s); a NBR 5410 só exige 1 (" + u.rotuloNivel("S") + "). Carga mínima de iluminação: " + u.vaIluminacao(ea.area, x) + " VA. Projeto luminotécnico manda.", [ea.id].concat(ia.map(function (ua) { return ua.id; })),
[{ id: "nota-luz", texto: "Acrescente luminárias à mão (Instalações › Luminária) ou siga o projeto luminotécnico." }]);
if (!ja.length) D("ELE_SEM_INTERRUPTOR", "erro", "N", ha + ": luz sem interruptor", "O ponto de luz do cômodo é comandado por interruptor — " + u.citar(x.luzMinimo) + ".", [ea.id].concat(ia.map(function (ua) { return ua.id; })),
[{ id: "gerar", texto: "Lançar o interruptor junto à porta", ops: E(ea.id) }]);
}
var ma = u.nTug(ga, ea.area, ea.perimetro, x), na = u.regraTug(ga, x);
if (ka.length < ma) D("ELE_TUG_MINIMO", "erro", "N", ha + ": " + ka.length + " de " + ma + " tomadas", "Mínimo de tomadas de uso geral para " + fa.grupoRotulo + " (área " + k(ea.area) + " m², perímetro " + k(ea.perimetro) + " m): " + ma + " — " + u.citar(na) + " (" + na.fonte + ").", [ea.id].concat(ka.map(function (ua) { return ua.id; })),
[{ id: "gerar", texto: "Lançar as tomadas que faltam", ops: E(ea.id) }]);
if (ga === "cozinha_servico" && ea.tipo.id !== "area_servico") {
var oa = A.pias.filter(function (ua) { return ua.pav === ea.pav && B(ua.p, ea.pts); })[0];
if (oa) {
var pa = ka.filter(function (ua) { return ua.h >= 1.0 && o(ua.p, oa.p) <= 2.0; });
if (pa.length < x.tugMinBancadaPia.valor) D("ELE_TUG_BANCADA", "erro", "N", ha + ": " + pa.length + " tomada(s) acima da bancada da pia", "Acima da bancada da pia, no mínimo " + x.tugMinBancadaPia.valor + " tomadas — " + u.citar(x.tugMinBancadaPia) + ".", [ea.id, oa.id].concat(pa.map(function (ua) { return ua.id; })),
[{ id: "gerar", texto: "Lançar as tomadas acima da bancada", ops: E(ea.id) }]);
}
}
if (ga === "banheiro") {
var qa = A.lavatorios.filter(function (ua) { return ua.pav === ea.pav && B(ua.p, ea.pts); }), ra = qa[0];
if (ra && ka.length && !ka.some(function (ua) { return qa.some(function (va) { return va.torneiras.some(function (wa) { return o(ua.p, wa) <= x.distLavatorio.valor + 0.02; }); }); })) D("ELE_TUG_LAVATORIO", "aviso", "N", ha + ": tomada longe do lavatório", "A tomada do banheiro fica junto ao lavatório — " + u.citar(x.tugBanheiro) + ".", [ea.id, ra.id].concat(ka.map(function (ua) { return ua.id; })),
[{ id: "relancar", texto: "Tirar a tomada e relançar junto ao lavatório", ops: ka.map(function (ua) { return { op: "apagar", id: ua.id }; }).concat(ka.filter(function (ua) { return ua.caixa; }).map(function (ua) { return { op: "apagar", id: ua.caixa }; })).concat(E(ea.id, p(y, ka.map(function (ua) { return ua.id; }).concat(ka.filter(function (ua) { return ua.caixa; }).map(function (ua) { return ua.caixa; }))))) }]);
}
if (ga === "sala_dormitorio" && ka.length >= 2) {
var sa = ea.aberto ? v.passagens(ea, v.candidatos(A, y, z, ea, x)) : [];
var ta = v.maiorTrecho(ea.perimetro, ka.map(function (ua) { return v.perimetroDe(ea.pts, ua.p); }), sa);
if (ta > x.vaoTugMax.valor + 1e-6) D("ELE_TUG_ESPACO", "aviso", "C", ha + ": " + k(ta) + " m de perímetro sem tomada", "As tomadas ficam espaçadas tão uniformemente quanto possível (" + u.citar(x.tugPerimSalaDorm) + "); o alerta do critério RA é acima de " + k(x.vaoTugMax.valor) + " m.", [ea.id].concat(ka.map(function (ua) { return ua.id; })),
[{ id: "nota-espaco", texto: "Arraste uma tomada para o trecho vazio (a planta mostra as cotas)." }]);
}
});
A.aparelhos.forEach(function (ea) {
if (ea.def.semParede || L[ea.chave]) return;
var fa = u.tueDe(ea.def, Number((ea.f.inst && ea.f.inst.Capacidade_BTUh) || ea.va.Capacidade_BTUh || 0), x);
D("ELE_TUE_FALTA", fa.exclusivo ? "erro" : "aviso", fa.exclusivo ? "N" : "C", ea.def.rotulo + " (" + ea.id + ") sem ponto de uso específico",
(fa.exclusivo ? "Aparelho acima de 10 A (ou de ligação direta) constitui circuito independente (" + u.citar(x.correnteExclusivo) + ")" : "Ponto dedicado ao aparelho (critério RA; até 10 A a 9.5.3.1 não exige circuito independente)") + "; o ponto fica a ≤ " + k(x.distTue.valor) + " m dele (" + u.citar(x.distTue) + ").", [ea.id],
ea.amb ? [{ id: "gerar", texto: "Lançar o ponto do aparelho", ops: E(ea.amb) }] : [{ id: "nota-amb", texto: "O aparelho está fora de ambiente delimitado: lance o ponto à mão." }]);
});
A.pontos.filter(function (ea) { return ea.kind === "tomada"; }).concat(A.caixas.filter(function (ea) { return !ea.dono; })).forEach(function (ea) {
if (!/^elee-/.test(ea.id) || M[ea.id]) return;
var fa = [ea.id].concat(ea.caixa ? [ea.caixa] : []);
D("ELE_TUE_ORFA", "aviso", "C", "Ponto de uso específico " + ea.id + " sem aparelho", "Nenhum aparelho a ≤ " + k(x.distTue.valor) + " m usa este ponto (" + u.citar(x.distTue) + "): o aparelho foi apagado ou movido. O orçamento conta o ponto.", [ea.id],
[{ id: "apagar", texto: "Tirar o ponto", ops: fa.map(function (ga) { return { op: "apagar", id: ga }; }) }]);
M[ea.id] = "orfa";
});
A.chuveirosIndef.forEach(function (ea) {
D("ELE_CHUVEIRO_INDEF", "aviso", "X", "Chuveiro " + ea.id + ": elétrico ou não?", "A família não diz se o chuveiro é elétrico; se for, falta o ponto de ligação direta (circuito exclusivo).", [ea.id],
[{ id: "nota-chuveiro", texto: "Troque pelo chuveiro do Hidro e marque \"Elétrico\" = sim (o ponto sai pelo Lançar pontos elétricos)." }]);
});
A.pontos.forEach(function (ea) {
if (ea.kind === "luminaria") return;
var fa = A.ambientes.filter(function (ka) { return ka.id === ea.amb; })[0];
if (ea.kind === "tomada" && !M[ea.id] && fa && fa.cls.grupo === "banheiro" && ea.h < x.alturaTugBanheiro.valor - 0.30 + 1e-6)
D("ELE_TUG_BANHO_BAIXA", "erro", "C", "Tomada " + ea.id + " baixa (" + k(ea.h) + " m) no banheiro \"" + fa.nome + "\"", "No banheiro a tomada fica a " + k(x.alturaTugBanheiro.valor) + " m, junto do lavatório e fora da torneira — " + u.citar(x.tugBanheiro) + "; altura: " + u.rotuloNivel("C") + "." + (fa.cls.porPecas ? " O ambiente tem " + fa.usoPecas + ": é banheiro, mesmo com outro nome." : ""), [ea.id], K(ea, ea.amb));
var ga = q(A, ea, ea.pav); if (!ga) return;
var ha = M[ea.id] ? M[ea.id] : null;
var ia = v.verificar(A, x, ga, ea.h, { ignorar: ea.id, exceto: ha, semBox: !!(ha && /chuveiro/.test(String((A.aparelhos.filter(function (ka) { return ka.id === ha; })[0] || { def: {} }).def.id))) });
var ja = (ea.kind === "tomada" ? "Tomada " : "Interruptor ") + ea.id;
if (ia && /^no vão/.test(ia)) D("ELE_EM_VAO", "erro", "C", ja + " " + ia, "Ponto não pode ficar no vão de porta/janela (folga de " + k(x.folgaVao.valor) + " m do vão, pela altura — critério RA).", [ea.id], K(ea, ea.amb));
else if (ia && /folha aberta|varredura/.test(ia)) D("ELE_ATRAS_PORTA", "aviso", "C", ja + " " + ia, "Nenhum ponto atrás da folha aberta nem no giro da porta (critério RA da pesquisa).", [ea.id], K(ea, ea.amb));
else if (ia && /^atrás de/.test(ia)) D("ELE_ATRAS_MOVEL", "aviso", "C", ja + " " + ia, "Tomada atrás de móvel fixo fica inacessível (critério RA). A TUE atrás do próprio aparelho pode.", [ea.id], K(ea, ea.amb));
else if (ia && /box/.test(ia)) D("ELE_BOX", "erro", "N", ja + " " + ia, "Nenhum dispositivo de comando nem tomada nos volumes 0, 1 e 2 (" + u.citar(x.afastBox) + "): o volume 2 vai " + k(x.afastBox.valor) + " m além do box (sem box, o volume 1 é o raio de " + k(x.raioVolume1.valor) + " m em volta da saída do chuveiro — Figura 18).", [ea.id], K(ea, ea.amb));
else if (ia && /^baixa .* junto do lavatório/.test(ia)) { if (!(fa && fa.cls.grupo === "banheiro")) D("ELE_TUG_BANHO_BAIXA", "erro", "C", ja + " " + ia, "Tomada baixa a menos de " + k(x.baixaLavatorio.valor) + " m do lavatório: a água escorre até ela (critério RA).", [ea.id], K(ea, ea.amb)); }
else if (ia && /^junto da torneira/.test(ia)) D("ELE_TORNEIRA", "aviso", "C", ja + " " + ia, "Tomada e interruptor ficam a pelo menos " + k(x.afastTorneira.valor) + " m do centro da cuba, na parede: ali a mão passa molhada (critério RA; a NBR 5410 não fixa a distância do lavatório).", [ea.id], K(ea, ea.amb));
if (ea.kind === "interruptor") {
A.vaos.forEach(function (ka) {
if (ka.tipo !== "porta" || ka.correr || ka.parede !== ga.w.id) return;
var la = ga.t - ka.t; if (Math.abs(la) > ka.largura / 2 + 0.45) return;
var ma = ka.maoDireita ? 1 : -1;
if (la * ma > 0) D("ELE_INTERRUPTOR_LADO", "aviso", "X", ja + " do lado da dobradiça da porta " + ka.id, "O interruptor fica do lado da maçaneta, a " + k(x.distBatente.valor) + " m do batente (" + x.distBatente.fonte + ").", [ea.id, ka.id], K(ea, ea.amb));
});
}
if (!ea.caixa) D("ELE_SEM_CAIXA", "aviso", "C", ja + " sem caixa elétrica", "Todo ponto de parede tem caixa 4×2 embutida (SINAPI 91939–91941 pela altura — " + u.rotuloNivel("A") + "); sem ela o orçamento fica sem a caixa.", [ea.id],
[{ id: "caixa", texto: "Pôr a caixa 4×2 atrás do ponto", ops: [{ op: "peca", id: ea.id + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: l(ga.P[0] - ga.dir[0] * 0.025), y: l(ea.y + ea.h), z: l(ga.P[1] - ga.dir[1] * 0.025), rotY: l(Math.atan2(ga.dir[0], ga.dir[1])), alturaPiso: l(ea.h) }] }]);
});
A.pontos.forEach(function (ea) {
if (ea.kind !== "luminaria" || ea.caixa) return;
D("ELE_SEM_CAIXA", "aviso", "C", "Luminária " + ea.id + " sem caixa octogonal", "O ponto de luz tem caixa octogonal 4×4 no teto (SINAPI 91936 — " + u.rotuloNivel("A") + "); sem ela o orçamento fica sem a caixa.", [ea.id],
[{ id: "caixa", texto: "Pôr a caixa octogonal no teto", ops: [{ op: "peca", id: ea.id + "-cx", peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: l(ea.p[0]), y: l(ea.y + ea.h), z: l(ea.p[1]), rotY: 0 }] }]);
});
var N = g(), O = (N && N.CAPT) || 0.12, P = (N && N.TOL) || 0.03;
var Q = j(y && y.instalacoes && y.instalacoes.trechos).filter(function (ea) { return ea && ea.sistema === "eletrica" && ea.p1 && ea.p2; }).map(function (ea) {
function fa(ga) { return [Number(ga.x) || 0, Number(ga.y) || 0, Number(ga.z) || 0]; }
return [fa(ea.p1), fa(ea.p2)];
});
function R(ea, fa) { return Math.sqrt(Math.pow(ea[0] - fa[0], 2) + Math.pow(ea[1] - fa[1], 2) + Math.pow(ea[2] - fa[2], 2)); }
function S(ea, fa, ga) {
var ha = [ga[0] - fa[0], ga[1] - fa[1], ga[2] - fa[2]], ia = ha[0] * ha[0] + ha[1] * ha[1] + ha[2] * ha[2], ja = ia > 1e-12 ? ((ea[0] - fa[0]) * ha[0] + (ea[1] - fa[1]) * ha[1] + (ea[2] - fa[2]) * ha[2]) / ia : 0;
ja = Math.max(0, Math.min(1, ja)); return R(ea, [fa[0] + ha[0] * ja, fa[1] + ha[1] * ja, fa[2] + ha[2] * ja]);
}
function T(ea) {
var fa = [ea.p[0], ea.y, ea.p[1]], ga = /^caixa_4x/.test(String(ea.peca));
return Q.some(function (ha) {
return ha.some(function (ia) { return ga ? Math.sqrt(Math.pow(ia[0] - fa[0], 2) + Math.pow(ia[2] - fa[2], 2)) <= 0.07 + 1e-9 && Math.abs(ia[1] - fa[1]) <= O + 1e-9 : R(ia, fa) <= O + 1e-9; }) ||
S(fa, ha[0], ha[1]) <= P + 1e-9;
});
}
var U = {};
A.caixas.forEach(function (ea, fa) {
var ga = /^caixa_4x/.test(String(ea.peca)); if (!ga && !/octogonal/.test(String(ea.peca))) return;
A.caixas.slice(fa + 1).forEach(function (ha) {
var ia = /^caixa_4x/.test(String(ha.peca)); if ((!ia && !/octogonal/.test(String(ha.peca))) || U[ha.id]) return;
var ja = R([ea.p[0], ea.y, ea.p[1]], [ha.p[0], ha.y, ha.p[1]]); if (ga && ia && m(ea.dir, ha.dir) < 0.5) return;
if (ja >= (ga && ia ? 0.05 : (ga || ia ? 0.06 : 0.09))) return;
var ka = [ea, ha].filter(function (la) { return /^elecp-/.test(String(la.id)) && !la.dono && !M[la.id]; }).pop();
U[ha.id] = 1;
D("ELE_CAIXA_DUPLICADA", "erro", "C", "Caixas " + ea.id + " e " + ha.id + " no mesmo lugar", "As duas estão a " + k(ja * 100) + " cm uma da outra, a " + k(ea.y) + " m: na obra é uma caixa só, e o orçamento conta duas.", [ea.id, ha.id],
ka ? [{ id: "apagar", texto: "Tirar a caixa de passagem " + ka.id + " (os eletrodutos chegam na outra)", ops: [{ op: "apagar", id: ka.id }] }] : [{ id: "nota-duplicada", texto: "Apague a que sobra, ou afaste uma da outra." }]);
});
});
var V = N && N.tetos && y ? N.tetos(y) : null;
A.caixas.forEach(function (ea) {
var fa = /^caixa_4x/.test(String(ea.peca)), ga = A.ambientes.filter(function (na) { return na.id === ea.amb; })[0], ha = null, ia = "";
if (ea.dono) { var ja = A.pontos.filter(function (na) { return na.id === ea.dono; })[0]; if (ja && ja.kind !== "luminaria") return; }
if (fa) {
var ka = A.paredes.filter(function (na) { var oa = w.eixoU(na.rotY), pa = w.eixoN(na.rotY), qa = n(ea.p, [na.cx, na.cz]); return Math.abs(m(qa, oa)) <= na.comprimento / 2 + 0.05 && Math.abs(m(qa, pa)) <= na.espessura / 2 + 0.05 && ea.y >= na.base - 0.05; });
if (!ka.length) return;
ha = ka.reduce(function (na, oa) { return Math.max(na, oa.topo != null && isFinite(Number(oa.topo)) ? Number(oa.topo) : oa.base + oa.altura); }, -Infinity) - 0.05; ia = "o topo da parede (" + k(ha + 0.05) + " m)";
} else {
if (!ga) return;
var la = V ? V.emAmb(ea.p[0], ea.p[1], ga.base, ga) : null, ma = V ? V.emReal(ea.p[0], ea.p[1], ga.base, function (na) { return na.tipo !== "forro"; }) : null;
ha = Math.max(la ? la.y : ga.base + ga.pe, ma ? ma.y : -Infinity) + 0.15; ia = "o teto (" + k(ha - 0.15) + " m)";
}
if (ea.y <= ha + 1e-6) return;
D("ELE_CAIXA_TETO", "erro", "C", "Caixa " + ea.id + " a " + k(ea.y) + " m, acima d" + ia, (fa ? "A caixa de embutir fica dentro da parede; ali não há parede." : "A caixa fica no teto do cômodo; acima dele não há como abrir para emendar o fio.") + " O orçamento conta a caixa.", [ea.id],
/^elecp-/.test(String(ea.id)) ? [{ id: "apagar", texto: "Tirar a caixa de passagem", ops: [{ op: "apagar", id: ea.id }] }] : [{ id: "nota-altura", texto: "Acerte a altura da luminária ou da caixa (Propriedades › Altura de montagem)." }]);
});
A.caixas.forEach(function (ea) {
if (ea.dono || M[ea.id] || ea.ladoSanca) return;
var fa = /^(exab-.+-)ponto$/.exec(String(ea.id)); if (fa && j(y && y.familias).some(function (ga) { return ga && String(ga.id).indexOf(fa[1]) === 0; })) return;
if (/^elecp-/.test(String(ea.id))) {
if (T(ea)) return;
D("ELE_CAIXA_SOLTA", "aviso", "C", "Caixa de passagem " + ea.id + " sem eletroduto", "Nenhum eletroduto chega nesta caixa de passagem: o ponto dela foi tirado ou relançado e a rede foi refeita por outro caminho, ou o eletroduto que chegava nela foi apagado (o orçamento conta a caixa).", [ea.id],
[{ id: "apagar", texto: "Tirar a caixa", ops: [{ op: "apagar", id: ea.id }] }]);
return;
}
D("ELE_CAIXA_SOLTA", "aviso", "C", "Caixa elétrica " + ea.id + " sem ponto", "A caixa não tem tomada, interruptor ou luminária junto (a ≤ 10 cm) nem aparelho a ≤ " + k(x.distTue.valor) + " m: ponto movido sem a caixa, ou caixa sobrando (o orçamento conta a caixa).", [ea.id],
[{ id: "apagar", texto: "Tirar a caixa", ops: [{ op: "apagar", id: ea.id }] }]);
});
if (V && V.fechados) (function () {
var ea = {}, fa = [], ga = [], ha = [];
V.fechados().forEach(function (ia) { ea[ia.id] = ia; });
A.ambientes.forEach(function (ia) {
var ja = ea[ia.id], ka = A.pontos.filter(function (pa) { return pa.kind === "luminaria" && pa.amb === ia.id; }); if (!ja || !ka.length) return;
var la = V.dominante(ia, ia.base), ma = !la ? ia.base + ia.pe : (la.assumido ? ja.y : null); if (ma == null) return;
var na = ga.length; ka.forEach(function (pa) { var qa = A.caixas.filter(function (ra) { return ra.dono === pa.id; })[0]; qa = qa ? qa.y : null; if (qa != null && qa > ma + 0.15) ga.push({ id: pa.id, y: qa - ia.base, pe: ma - ia.base }); });
if (ga.length - na === ka.length) return;
fa.push({ a: ia, lum: ka }); var oa = k(ma - ia.base); if (ha.indexOf(oa) < 0) ha.push(oa);
});
if (fa.length) D("ELE_TETO_ASSUMIDO", "aviso", "C", "Altura do teto assumida em " + fa.length + (fa.length > 1 ? " cômodos" : " cômodo") + ": " + ha.join(" e ") + " m",
"O modelo não tem laje nem forro em " + fa.map(function (ia) { return "\"" + ia.a.nome + "\""; }).join(", ") + ". Luminárias, caixas e eletrodutos do teto ficaram no pé-direito (topo das paredes), e a altura não é do projeto.",
fa.reduce(function (ia, ja) { return ia.concat(ja.lum.map(function (ka) { return ka.id; })); }, []),
[{ id: "nota-teto", texto: "Lance a laje ou o forro desses cômodos. Se o telhado é aparente de propósito, escreva \"telhado aparente\" no Acabamento do forro do ambiente: a elétrica passa a seguir o telhado." }]);
if (ga.length) D("ELE_LUZ_ACIMA_PE", "aviso", "C", ga.length + (ga.length > 1 ? " luminárias" : " luminária") + " acima do pé-direito", ga.map(function (ia) { return ia.id + " a " + k(ia.y) + " m (pé-direito " + k(ia.pe) + " m)"; }).join("; ") + ". O projeto foi feito seguindo a água do telhado, por cima das paredes.",
ga.map(function (ia) { return ia.id; }), [{ id: "nota-acima", texto: "Apague as luminárias e os eletrodutos automáticos desses cômodos e rode o projeto elétrico de novo: elas saem no pé-direito." }]);
})();
var W = {}; j(A.caixasLadoSanca).forEach(function (ea) { (W[ea.sanca] = W[ea.sanca] || []).push(ea); });
Object.keys(W).forEach(function (ea) {
D("ELE_SANCA_LADOS", "aviso", "C", "Sanca " + ea + " com caixa em " + W[ea].length + " lado(s) além do driver", "A fita de LED da sanca tem um ponto só, o do driver; os outros lados emendam na fita, em baixa tensão. Estas caixas e os eletrodutos delas são de um projeto feito antes desta regra (o orçamento conta).", W[ea].map(function (fa) { return fa.id; }),
[{ id: "nota-sanca", texto: "Rode Instalações › Projeto elétrico completo: ele refaz a ligação da sala só pelo driver." }]);
});
var X = j(y && y.instalacoes && y.instalacoes.trechos).filter(function (ea) { return ea && ea.sistema === "eletrica" && ea.p1 && ea.p2; }), Y = i(), Z = u.TRAJETO && u.TRAJETO.raioCurva;
if (Y && Y.curvasDe && Z && X.length) (function () {
var ea = j(y.instalacoes.pecas), fa = Y.curvasDe(X, ea), ga = Y.curvasDe(X.map(function (ka) { var la = {}; Object.keys(ka).forEach(function (ma) { la[ma] = ka[ma]; }); la.curvaDN = Z.valor; return la; }), ea), ha = {}, ia = 0;
Object.keys(ga).forEach(function (ka) {
["p1", "p2"].forEach(function (la) {
var ma = ga[ka][la], na = fa[ka] && fa[ka][la]; if (!ma || na || ma.del < 75 * Math.PI / 180 || ma.del > 105 * Math.PI / 180) return;
ha[ka] = 1; if (String(ka) < String(ma.viz)) ia++;
});
});
var ja = Object.keys(ha); if (!ja.length) return;
D("ELE_CANTO_VIVO", "aviso", "C", ia + (ia > 1 ? " cantos" : " canto") + " de 90° no eletroduto corrugado, sem curva", "O corrugado não vira em esquina: ele estrangula e o fio não passa. Entre duas caixas ele faz uma curva aberta (raio de " + Z.valor + " vezes o diâmetro, critério RA), e é por ela que o 3D, a planta e o orçamento medem.", ja.slice(0, 40),
[{ id: "curva", texto: "Trocar os cantos por curvas", ops: ja.map(function (ka) { return { op: "instAlterar", id: ka, curvaDN: Z.valor }; }) }]);
})();
var _ = h(), $ = _ && _.cortesEstruturais ? _.cortesEstruturais(y) : [];
if ($.length) {
var aa = $.filter(function (ea) { return /^elec-/.test(ea.id); }), ba = $.filter(function (ea) { return !/^elec-/.test(ea.id); });
if (aa.length) (function () {
var ea = f(), fa = null; try { fa = ea && ea.lancar ? ea.lancar({ estado: y, avaliarFam: z, criterios: t.criterios, loteId: "corr" }) : null; } catch (ga) { fa = null; }
ca(aa, fa && fa.ok && j(fa.ops).length ? { id: "relancar", texto: "Refazer esses eletrodutos em pé, pelo teto (o que atende fica)", ops: fa.ops } : { id: "nota-corte", texto: "Rode Instalações › Projeto elétrico completo: ele refaz esses eletrodutos em pé." });
})();
if (ba.length) ca(ba, { id: "nota-corte-mao", texto: "Este eletroduto foi feito à mão. Passe-o pelo teto ou pelo piso e desça em pé no furo do bloco, ou confirme com quem calculou a estrutura." });
}
function ca(ea, fa) {
var ga = ea.map(function (ia) { return ia.parede; }).filter(function (ia, ja, ka) { return ka.indexOf(ia) === ja; }), ha = ea.reduce(function (ia, ja) { return ia + ja.m; }, 0);
D("ELE_CORTE_ESTRUTURAL", "erro", "C", k(ha) + " m de eletroduto deitado em parede de bloco estrutural (" + ga.join(", ") + ")", "Parede estrutural não leva corte na horizontal nem inclinado: o bloco cortado deixa de carregar. O eletroduto passa em pé, pelo furo do bloco.", ea.map(function (ia) { return ia.id; }).concat(ga), [fa]);
}
C.forEach(function (ea) { ea.solucoes.forEach(function (fa) { if (fa.ops && !fa.ops.length) { delete fa.ops; fa.id = "nota-" + fa.id; fa.texto = "Sem posição livre automática para isso: lance à mão (Instalações › Tomada e interruptor) e rode o auditor de novo."; } }); });
var da = {}; C.forEach(function (ea) { da[ea.codigo] = (da[ea.codigo] || 0) + 1; });
return { problemas: C, porCodigo: da, criterios: x, aviso: "NBR 5410:2004 conferida no item (versão corrigida de 2008). Circuitos, quadro e condutor: Instalações › Auditar circuitos.", norma: u.NORMA,
ambientes: A.ambientes.map(function (ea) { return { id: ea.id, nome: ea.nome, grupo: ea.cls.grupo, area: ea.area, perimetro: ea.perimetro }; }) };
}
var s = { auditar: r, semPecas: p, naParede: q };
a.EleAuditor = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
