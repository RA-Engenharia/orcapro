/*RA:a89f276d34ab185921fe827483514ed9:9e9df96175a16e635b059740e115e6e0*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c() { return b("BimEdit", "./bimedit.js"); }
function d() { return b("EleAuto", "./eleauto.js"); }
function e() { return b("EletIlum", "./eletilum.js"); }
function f() { return b("EleCircuitos", "./elecircuitos.js"); }
function g() { return b("EleAuditor", "./eleauditor.js"); }
function h() { return b("EleCircAuditor", "./elecircauditor.js"); }
function i() { return b("EleFamilias", "./elefamilias.js"); }
function j() { return b("EleTracado", "./eletracado.js"); }
function k(v) { return Array.isArray(v) ? v : []; }
function l(v) { return JSON.parse(JSON.stringify(v)); }
function m(v, w) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : w; }
function n(v) { var w = []; k(v).forEach(function (x) { if (x && x.op === "lote") k(x.ops).forEach(function (y) { if (y) w.push(y); }); else if (x) w.push(x); }); return w; }
function o(v) { try { return JSON.stringify([v.familias, v.instalacoes, v.caixas, v.ambientes && v.ambientes.length]); } catch (w) { return String(Math.random()); } }
function p(v, w, x) {
var y = f(), z = j(), A = d(); if (!y || !z || !z.grafo || !A || !A.leitura || !y.lerPontos) return null;
try {
var B = A.leitura(v, w), C = y.lerPontos(v, w, B, y.criterios(x)), D = y.quadroDe(v, w);
return z.grafo(v, D && D.p ? { id: D.id || "QD", p: D.p, raio: D.raio, u: D.u, dir: D.dir, largura: D.largura, altura: D.altura } : null, C.map(function (E) { return { id: E.id, no: E.caixaP, caixa: E.caixa }; }));
} catch (E) { return null; }
}
function q(v) { if (!v) return null; var w = 0; v.nos.forEach(function (x) { if (x.tipo === "ponta" && v.adj[x.k].length === 1 && v.adj[x.k][0].trecho) w++; }); return w; }
function r(v, w, x, y) {
var z = k(y && y.ops).filter(function (I) { return I && I.op === "apagar" && String(I.id) !== String(w) && !/^(elec|lig)-/.test(String(I.id)); }).map(function (I) { return String(I.id); })[0];
var A = k(y && y.ops).filter(function (I) { return I && I.op === "peca" && /^elecp-/.test(String(I.id)); }).map(function (I) { return String(I.id); })[0] || ("elecp-" + z);
var B = "segue para outros pontos", C = "liga à rede um eletroduto que fica";
function D(I) { return k(x.ficam).filter(function (J) { return J.porque === I; }).map(function (J) { return J.id; }); }
var E = k(x.ficam).filter(function (I) { return I.porque !== B && I.porque !== C; }), F = D(B), G = D(C);
var H = v.titulo + ": " + x.motivo + " — não foi relançado sozinho. Use o Corrigir (Tirar o ponto e relançar no lugar certo) no auditor dos pontos: ele tira o ponto";
H += k(x.apagar).length ? " e os eletrodutos só dele (" + x.apagar.join(", ") + ")" : "";
H += x.caixaFica && z ? "; a caixa " + z + " fica como caixa de passagem (" + A + "), porque outros eletrodutos chegam nela" : "";
H += ".";
if (E.length) H += " Ficam " + E.map(function (I) { return I.id + " (" + I.porque + ")"; }).join(", ") + ": não são do traçado — apague ou ligue de novo à mão.";
if (F.length) H += " Ficam " + F.join(", ") + ": seguem para outros pontos.";
if (G.length) H += " Ficam " + G.join(", ") + ": ligam à rede um eletroduto que fica (sem eles a ponta dele ficava solta).";
return H + " Depois rode Circuitos e quadro.";
}
function s(v, w, x) {
var y = f(), z = y && v ? y.analisar({ estado: v, avaliarFam: w, criterios: x }) : null, A = { ok: false };
if (!z) return A;
if (!z.ok) { A.motivo = z.motivo; A.pendencias = k(z.pendencias).map(function (P) { return P.texto; }); return A; }
var B = { luz: 0, interruptor: 0, tug: 0, tue: 0, ld: 0 }, C = {};
k(z.pontos).forEach(function (P) {
var Q = P.kind === "ld" || P.kind === "direta" ? "ld" : P.kind; B[Q] = (B[Q] || 0) + 1;
var R = C[P.amb] = C[P.amb] || { id: P.amb, nome: P.ambNome, luz: 0, interruptor: 0, tug: 0, tue: 0, ld: 0 };
R[Q] = (R[Q] || 0) + 1;
});
var D = z.quadro, E = null, F = i(), G = z.projeto;
if (F && F.montarQuadro && G) {
try {
var H = D && D.f ? D.f : null, I = null; try { I = H && typeof w === "function" ? w(H.famId, H.tipoId, H.inst) : null; } catch (P) { I = null; }
var J = (I && I.valores) || {}, K = Math.max(1, Math.round(m(J.Disjuntores, D && D.espacos ? D.espacos : 12)));
var L = F.montarQuadro(JSON.stringify(G), { capacidade: K, fileiras: Math.max(1, Math.round(m(J.Fileiras, 1))), capFileira: Math.max(1, Math.round(m(J.Modulos_fileira, K))), disjuntores: K });
E = { itens: k(L.itens).length, porTipo: {}, disjuntores: 0, dr: 0, dps: 0, geral: 0, avisos: k(L.avisos).slice() };
k(L.itens).forEach(function (P) { var Q = String(P.tipo || ""); E.porTipo[Q] = (E.porTipo[Q] || 0) + 1; });
E.disjuntores = E.porTipo.disj || 0; E.dr = E.porTipo.dr || 0; E.dps = E.porTipo.dps || 0; E.geral = E.porTipo.geral || 0;
} catch (P) { E = null; }
}
var M = z.demanda || {}, N = M.entrada || null;
A = { ok: true, pontosPorTipo: B, porAmbiente: Object.keys(C).map(function (P) { return C[P]; }), totalPontos: k(z.pontos).length,
circuitos: { total: z.circuitos.length, luz: z.circuitos.filter(function (P) { return P.tipo === "luz"; }).length, tug: z.circuitos.filter(function (P) { return P.tipo === "tug"; }).length, tue: z.circuitos.filter(function (P) { return P.tipo === "tue"; }).length, dr: k(z.drs).length },
quadro: D ? { id: D.id, espacos: D.espacos || (z.quadroModelo && z.quadroModelo.espacos) || null, modulos: z.modulos, modelo: z.quadroModelo || null, montado: E } : null,
dps: z.dps ? { exigido: !!z.dps.exigido, quantidade: z.dps.quantidade || 0, classe: z.dps.classe } : null,
demanda: { instalada_kW: M.cargaInstalada_kW, demanda_kVA: M.demanda_kVA, tipo: M.tipo || null },
entrada: N ? { faixa: N.faixa, disjuntor_A: N.disjuntor_A } : null,
geral: z.geral ? { In: z.geral.In, polos: z.geral.polos } : null, alimentador: z.alimentador ? { secao: z.alimentador.secao, comprimento: z.alimentador.comprimento, provisorio: !!z.alimentador.provisorio } : null,
eletrodutosMetros: 0, pendencias: k(z.pendencias).map(function (P) { return P.texto; }), avisos: k(z.avisos).slice() };
var O = v.instalacoes && k(v.instalacoes.trechos) || [];
O.forEach(function (P) { if (P && P.sistema === "eletrica" && P.p1 && P.p2) A.eletrodutosMetros += Math.sqrt(Math.pow(P.p1.x - P.p2.x, 2) + Math.pow(P.p1.y - P.p2.y, 2) + Math.pow(P.p1.z - P.p2.z, 2)); });
A.eletrodutosMetros = Math.round(A.eletrodutosMetros * 10) / 10;
return A;
}
function t(v) {
v = v || {};
var w = { ok: false, motivo: "", lote: null, ops: [], passos: [], relatorio: null, auditoria: null, avisos: [], pendencias: [] };
var x = c(), y = d(), z = f(), A = v.avaliarFam;
if (!x || !y || !z) { w.motivo = "os motores da elétrica não carregaram (eleauto, elecircuitos)."; return w; }
var B = n(v.ops);
if (!B.length && v.estado) { w.motivo = "passe as ops do modelo (ops), não só o estado: o lote único precisa refazer o estado a cada passo."; return w; }
var C = [], D = x.aplicar(l(B)), E = o(D);
if (!k(D.ambientes).length) { w.motivo = "O modelo não tem ambiente: crie os ambientes (Ambiente › clique na sala) e as paredes antes do projeto elétrico."; return w; }
function F() { return x.aplicar(l(B.concat(C))); }
function G(Sb, Tb, Ub) {
Ub = n(Ub); var Vb = C.length;
C = C.concat(l(Ub));
var Wb = F(), Xb = o(Wb), Yb = Xb !== E;
if (!Yb) C.length = Vb; else { D = Wb; E = Xb; }
w.passos.push({ id: Sb, rotulo: Tb, ops: Yb ? Ub.length : 0, mudou: Yb });
return Yb;
}
var H = v.partida && v.partida.nOps === B.length ? v.partida : null;
var I = H ? { ok: true, ops: [] } : y.gerar({ estado: D, avaliarFam: A, ambientes: v.ambientes || null, criterios: v.criterios, loteId: "ep" });
if (!I.ok) { w.motivo = I.motivo || "o lançamento dos pontos não rodou."; return w; }
k(I.avisos).forEach(function (Sb) { w.avisos.push(Sb); }); k(I.pendencias).forEach(function (Sb) {
var Tb = Sb.texto || String(Sb);
if (/rode Instalações › Circuitos e quadro/.test(Tb)) return;
w.pendencias.push(Tb);
});
if (!H) G("pontos", "Pontos elétricos (luz, TUG, TUE, interruptores)", I.ops || (I.lote ? I.lote.ops : []));
w.corrigidos = [];
var J = [], K = { ELE_BOX: 1, ELE_EM_VAO: 1, ELE_TUG_BANHO_BAIXA: 1 }, L = g();
var M = null, N = 0, O = "", P = 0;
function Q() { try { return k(L.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas).filter(function (Sb) { return Sb.gravidade === "erro"; }); } catch (Sb) { return null; } }
function R() { var Sb = e(); try { return Sb && Sb.auditar ? k(Sb.auditar(D, A, B.concat(C)).itens).filter(function (Tb) { return Tb.gravidade === "erro"; }).length : 0; } catch (Tb) { return 0; } }
function S() { return k(D.instalacoes && D.instalacoes.trechos).some(function (Sb) { return Sb && Sb.sistema === "eletrica"; }); }
function T() { var Sb = h(); try { return Sb && S() ? k(Sb.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas).filter(function (Tb) { return Tb.gravidade === "erro"; }).length : 0; } catch (Tb) { return 0; } }
function U() { return S() ? q(p(D, A, v.criterios)) : 0; }
function V(Sb) {
var Tb = null; try { Tb = z.analisar({ estado: Sb, avaliarFam: A, criterios: v.criterios }); } catch (Vb) { Tb = null; }
if (!Tb || !Tb.rotas) return null;
var Ub = {}; Object.keys(Tb.rotas).forEach(function (Vb) { k(Tb.rotas[Vb] && Tb.rotas[Vb].trechos).forEach(function (Wb) { Ub[Wb] = 1; }); });
return k(Sb.instalacoes && Sb.instalacoes.trechos).filter(function (Vb) { return Vb && Vb.sistema === "eletrica" && /^elec-/.test(String(Vb.id)) && !Ub[Vb.id]; }).map(function (Vb) { return String(Vb.id); });
}
function W(Sb, Tb) {
var Ub = {}; function Vb(Wb) { return k(Wb && Wb.instalacoes && Wb.instalacoes.trechos).filter(function (Xb) { return Xb && Xb.sistema === "eletrica" && /^elec-/.test(String(Xb.id)); }).map(function (Xb) { return String(Xb.id); }); }
Vb(Tb).forEach(function (Wb) { Ub[Wb] = 1; });
return Vb(Sb).filter(function (Wb) { return !Ub[Wb]; });
}
function X(Sb) {
var Tb = p(Sb, A, v.criterios), Ub = {};
if (Tb) Tb.nos.forEach(function (Vb) { var Wb = Tb.adj[Vb.k][0], Xb = Vb.tipo === "ponta" && Tb.adj[Vb.k].length === 1 && Wb.trecho ? /^lig-(.+?)-el-\d/.exec(Wb.trecho) : null; if (Xb) Ub[Wb.trecho] = Xb[1]; });
return Ub;
}
if (!H && v.autoCorrigir !== false && L && L.auditar) {
var Y = {}, Z = Q(), _ = Z ? R() : 0, $ = Z ? T() : 0, aa = Z ? U() : 0, ba = false;
for (var ca = 0; ca < 20 && Z; ca++) {
var da = [], ea = {}, fa = null, ga = {}, ha = {};
try { k(y.leitura(D, A).pontos).forEach(function (Sb) { ga[String(Sb.id)] = String(Sb.amb || ""); }); } catch (Sb) { ga = {}; }
if (S()) { try { fa = z.analisar({ estado: D, avaliarFam: A, criterios: v.criterios }); } catch (Sb) { fa = null; } if (!fa || !fa.ok || !fa.grafo) break; }
Z.forEach(function (Sb) {
var Tb = String(k(Sb.pecas)[0] || ""), Ub = Sb.codigo + "|" + Tb;
if (!K[Sb.codigo] || !Tb || Y[Ub] || (ba && da.length) || (ga[Tb] && ha[ga[Tb]])) return;
if (!/^(elet|elee|elei)-/.test(Tb)) { Y[Ub] = 1; J.push(Sb.titulo + ": posto à mão, não foi relançado sozinho — use o Corrigir (Tirar o ponto e relançar no lugar certo) no auditor dos pontos."); return; }
var Vb = k(Sb.solucoes).filter(function (ac) { return ac && ac.id === "relancar"; })[0], Wb = k(Sb.solucoes).filter(function (ac) { return ac && ac.id === "apagar"; })[0], Xb = {};
k(Wb && Wb.ops).forEach(function (ac) { if (ac && ac.op === "apagar") Xb[String(ac.id)] = 1; });
if (!Vb || !k(Vb.ops).length || !Xb[Tb] || k(Vb.ops).some(function (ac) { return ac && ac.op === "apagar" && !Xb[String(ac.id)]; })) { Y[Ub] = 1; return; }
var Yb = fa && z.doPonto ? z.doPonto(fa, Tb) : { ok: true, apagar: [], ficam: [] };
if (!Yb.ok) { Y[Ub] = 1; J.push(r(Sb, Tb, Yb, Vb)); return; }
var Zb = {}; k(Vb.ops).forEach(function (ac) { if (ac && ac.op === "apagar") Zb[String(ac.id)] = 1; });
var _b = k(Vb.ops).concat(Yb.apagar.filter(function (ac) { return !Zb[ac]; }).map(function (ac) { return { op: "apagar", id: ac }; }));
var $b = _b.map(function (ac) { return String(ac && ac.id); });
if ($b.some(function (ac) { return ea[ac]; })) return;
$b.forEach(function (ac) { ea[ac] = 1; }); if (ga[Tb]) ha[ga[Tb]] = 1;
da.push({ q: Sb, s: Vb, k: Ub, id: Tb, ops: _b, rede: Yb.apagar.length > 0 });
});
if (!da.length) break;
var ia = C.slice(), ja = D, ka = E, la = w.passos.length, ma = w.avisos.length, na = w.pendencias.length, oa = O, pa = N, qa = M;
if (!G("reposicionar" + ca, da.length > 1 ? "Relançados sozinhos: " + da.length + " pontos em lugar proibido" : "Relançado sozinho: " + da[0].q.titulo,
da.reduce(function (Sb, Tb) { return Sb.concat(Tb.ops); }, []))) { da.forEach(function (Sb) { Y[Sb.k] = 1; }); continue; }
if (da.some(function (Sb) { return Sb.rede; })) xa();
var ra = Q(), sa = R(), ta = T(), ua = U();
var va = !ra || da.some(function (Sb) { return ra.some(function (Tb) { return Tb.codigo === Sb.q.codigo && String(k(Tb.pecas)[0]) === Sb.id; }); });
if (va || O || ra.length + sa + ta > Z.length + _ + $ - da.length || ua == null || ua > aa) {
C = ia; D = ja; E = ka; w.passos.length = la; w.avisos.length = ma; w.pendencias.length = na; O = oa; N = pa; M = qa;
if (da.length > 1) ba = true; else Y[da[0].k] = 1;
continue;
}
Z = ra; _ = sa; $ = ta; aa = ua;
da.forEach(function (Sb) { Y[Sb.k] = 1; w.corrigidos.push({ tipo: Sb.q.codigo, texto: Sb.q.titulo, solucao: k(Sb.s.ops).some(function (Tb) { return Tb && Tb.op === "familia"; }) ? "Tirar o ponto e relançar no lugar certo" : "Tirar o ponto (os outros do ambiente já atendem)", ops: Sb.ops.length }); });
}
}
var wa = e();
if (!H && wa && wa.ligar) {
k(D.ambientes).forEach(function (Sb) {
if (!Sb || !Sb.calc || k(Sb.calc.contorno).length < 3) return;
if (!k(D.familias).some(function (Wb) { return Wb && /^ra-luminaria$|^ra-ilum-/.test(String(Wb.famId)); })) return;
var Tb = {}; k(D.familias).forEach(function (Wb) { var Xb = Wb && Wb.inst && Wb.inst.Comando; if (Xb) Tb[String(Xb)] = 1; });
if (k(D.instalacoes && D.instalacoes.ligacoes).some(function (Wb) { return Wb && (Wb.amb === Sb.id || Wb.id === "lig-" + Sb.id) && k(Wb.comandos).some(function (Xb) { return Xb && Tb[String(Xb.id)]; }); })) return;
var Ub = null; try { Ub = wa.ligar({ estado: D, avaliarFam: A, ambiente: Sb.id }); } catch (Wb) { Ub = null; }
if (!Ub || !Ub.ok) { if (Ub && k(Ub.pendencias).length) { var Vb = Ub.pendencias[0]; if (Vb && !/^(ambiente|luminarias)$/.test(String(Vb.chave || ""))) w.pendencias.push("Ligação da iluminação de \"" + (Sb.nome || Sb.id) + "\": " + (Vb.motivo || Vb)); } return; }
G("ilum-" + Sb.id, "Ligação da iluminação: " + (Sb.nome || Sb.id), Ub.ops);
k(Ub.pendencias).forEach(function (Wb) { if (Wb && /^(interruptor|luminarias|teto)/.test(String(Wb.chave || ""))) w.pendencias.push("Ligação da iluminação de \"" + (Sb.nome || Sb.id) + "\": " + Wb.motivo); });
});
}
function xa() {
for (var Sb = 0; Sb < 3; Sb++) {
M = z.lancar({ estado: D, avaliarFam: A, criterios: v.criterios, loteId: "ep" + P, tracar: true, tracado: v.tracado });
N++;
if (!M.ok) { O = M.motivo || "os circuitos não rodaram."; break; }
k(M.avisos).forEach(function (Ub) { if (w.avisos.indexOf(Ub) < 0) w.avisos.push(Ub); });
w.tracado = M.tracado; if (M.parede && (M.parede.ligacoes || k(M.parede.semUso).length)) w.parede = M.parede;
var Tb = P++;
if (!M.lote || !G("circuitos" + Tb, "Circuitos, quadro e eletrodutos" + (Tb ? " (acerto " + Tb + ")" : ""), M.ops)) break;
}
}
if (H) {
C = l(H.acc); D = F(); E = o(D); w.passos = l(H.passos); w.avisos = H.avisos.slice(); w.pendencias = H.pendencias.slice(); w.corrigidos = l(H.corrigidos); J = H.manuais.slice();
} else if (v.guarda && !P) {
v.guarda.nOps = B.length; v.guarda.acc = l(C); v.guarda.passos = l(w.passos); v.guarda.avisos = w.avisos.slice(); v.guarda.pendencias = w.pendencias.slice(); v.guarda.corrigidos = l(w.corrigidos); v.guarda.manuais = J.slice();
}
xa();
var ya = { interruptor_atras_porta: "mover", comando_sem_interruptor: "religar" }, za = {};
function Aa() { var Sb = null; try { Sb = wa && wa.auditar ? wa.auditar(D, A, B.concat(C)) : null; } catch (Tb) { Sb = null; } return k(Sb && Sb.itens).filter(function (Tb) { return Tb.gravidade === "erro"; }); }
function Ba() {
var Sb = Aa().length, Tb = g(), Ub = h();
try { if (Tb) Sb += k(Tb.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas).filter(function (Vb) { return Vb.gravidade === "erro"; }).length; } catch (Vb) { }
try { if (Ub) Sb += k(Ub.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas).filter(function (Vb) { return Vb.gravidade === "erro"; }).length; } catch (Vb) { }
return Sb;
}
if (v.autoCorrigir !== false && !O && wa && wa.auditar) {
for (var Ca = 0; Ca < 6; Ca++) {
var Da = Aa(), Ea = null, Fa = null;
Da.some(function (Sb) {
var Tb = Sb.tipo + "|" + k(Sb.ids).join(","); if (za[Tb]) return false;
var Ub = k(Sb.solucoes).filter(function (Vb) { return Vb && Vb.id === ya[Sb.tipo] && k(Vb.ops).length; })[0];
if (!Ub) return false; za[Tb] = 1;
if (ya[Sb.tipo] === "mover" && !k(Sb.ids).slice(0, 1).every(function (Vb) { return /^(lig|elei)-/.test(String(Vb)); })) {
J.push("Interruptor " + k(Sb.ids)[0] + " atrás da porta" + (k(Sb.ids)[1] ? " " + Sb.ids[1] : "") + ": posto à mão, não foi movido sozinho — use o Corrigir (Mover o interruptor e a caixa) no auditor da ligação.");
return false;
}
Ea = Sb; Fa = Ub; return true;
});
if (!Ea) break;
var Ga = C.slice(), Ha = D, Ia = E, Ja = w.passos.length, Ka = w.avisos.length, La = w.pendencias.length, Ma = Ba(), Na = U();
if (!G("corrigir" + Ca, "Corrigido sozinho: " + Ea.texto, Fa.ops)) continue;
xa();
var ua = U();
if (Na != null && ua != null && ua > Na) {
var Oa = X(Ha), Pa = X(D), Qa = {};
Object.keys(Pa).forEach(function (Sb) { if (!Oa[Sb]) Qa[Pa[Sb]] = 1; });
Object.keys(Qa).forEach(function (Sb) { var Tb = null; try { Tb = wa.ligar({ ops: B.concat(C), estado: D, avaliarFam: A, ambiente: Sb }); } catch (Ub) { Tb = null; } if (Tb && Tb.ok) G("religar" + Ca + "-" + Sb, "Ligação da iluminação refeita: " + Sb, Tb.ops); });
if (Object.keys(Qa).length) { xa(); ua = U(); }
var Ra = null;
if (ua != null && ua > Na) { var Sa = V(Ha), Ta = V(D); if (Sa && Ta) Ra = Ta.filter(function (Sb) { return Sa.indexOf(Sb) < 0; }); }
if (Ra && Ra.length && G("limpar" + Ca, "Eletrodutos sem uso retirados: " + Ra.join(", "), Ra.map(function (Sb) { return { op: "apagar", id: Sb }; }))) { xa(); ua = U(); }
}
var Ua = Aa(), Va = Ua.some(function (Sb) { return Sb.tipo === Ea.tipo && k(Sb.ids).join(",") === k(Ea.ids).join(","); });
if (Va || Ba() >= Ma || (Na != null && (ua == null || ua > Na))) { C = Ga; D = Ha; E = Ia; w.passos.length = Ja; w.avisos.length = Ka; w.pendencias.length = La; O = ""; continue; }
w.corrigidos.push({ tipo: Ea.tipo, texto: Ea.texto, solucao: String(Fa.texto || Fa.id).split(" — ")[0], ops: Fa.ops.length, retirados: W(Ha, D) });
}
}
function Wa() { try { return k(y.leitura(D, A).caixasLadoSanca); } catch (Sb) { return []; } }
if (v.autoCorrigir !== false && !O && wa && wa.ligar) {
var Xa = Wa();
if (Xa.length) {
var Ya = C.slice(), Za = D, _a = E, $a = w.passos.length, ab = w.avisos.length, bb = w.pendencias.length, cb = N, db = M, eb = Ba(), fb = U(), gb = V(D), hb = {}, ib = {}, jb = {};
Xa.forEach(function (Sb) { hb[Sb.id] = 1; if (Sb.amb) ib[Sb.amb] = 1; jb[Sb.sanca] = 1; });
var kb = k(D.instalacoes && D.instalacoes.pecas).filter(function (Sb) { return Sb && hb[String(Sb.id)]; }), lb = kb.map(function (Sb) { return { op: "apagar", id: String(Sb.id) }; });
k(D.instalacoes && D.instalacoes.trechos).forEach(function (Sb) {
if (!Sb || !/^(lig|elec)-/.test(String(Sb.id)) || !Sb.p1 || !Sb.p2) return;
if (kb.some(function (Tb) { return [Sb.p1, Sb.p2].some(function (Ub) { return Math.sqrt(Math.pow(m(Ub.x, 0) - m(Tb.x, 0), 2) + Math.pow(m(Ub.y, 0) - m(Tb.y, 0), 2) + Math.pow(m(Ub.z, 0) - m(Tb.z, 0), 2)) <= 0.12; }); })) lb.push({ op: "apagar", id: String(Sb.id) });
});
k(D.sancas).forEach(function (Sb) {
if (!Sb || !Sb.ok || !jb[String(Sb.id)]) return;
k(D.familias).forEach(function (Tb) {
if (!Tb || Tb.famId !== "ra-ilum-fita" || !/^elef-/.test(String(Tb.id)) || String(Tb.inst && Tb.inst.Sanca) !== String(Sb.id) || Math.abs(m(Tb.y, 0) + m(Tb.inst.Altura_montagem, 0) - m(Sb.cota, 0)) > 0.005) return;
lb.push({ op: "instancia", id: String(Tb.id), inst: { Altura_montagem: Math.round((m(Sb.cotaFaixa, 0) - 0.015 - m(Tb.y, 0)) * 1e4) / 1e4 } });
});
});
G("sanca-um-ponto", "Sanca com um ponto só, no driver: " + Object.keys(jb).join(", "), lb);
Object.keys(ib).forEach(function (Sb) { var Tb = null; try { Tb = wa.ligar({ ops: B.concat(C), estado: D, avaliarFam: A, ambiente: Sb }); } catch (Ub) { Tb = null; } if (Tb && Tb.ok) G("sanca-religar-" + Sb, "Ligação da iluminação refeita: " + Sb, Tb.ops); });
xa();
var mb = V(D), nb = gb && mb ? mb.filter(function (Sb) { return gb.indexOf(Sb) < 0; }) : [];
if (nb.length && G("sanca-limpar", "Eletrodutos sem uso retirados: " + nb.join(", "), nb.map(function (Sb) { return { op: "apagar", id: Sb }; }))) xa();
var ob = U();
if (O || Wa().length || Ba() > eb || ob == null || (fb != null && ob > fb)) {
C = Ya; D = Za; E = _a; w.passos.length = $a; w.avisos.length = ab; w.pendencias.length = bb; O = ""; N = cb; M = db;
J.push("Sanca " + Object.keys(jb).join(", ") + ": tem caixa e eletroduto em mais de um lado, e não consegui refazer sozinho sem piorar a rede. O ponto é um só, o do driver: apague à mão as caixas " + Object.keys(hb).join(", ") + " e os eletrodutos delas e rode Circuitos e quadro.");
} else w.corrigidos.push({ tipo: "ELE_SANCA_LADOS", texto: "Sanca " + Object.keys(jb).join(", ") + " com caixa em " + Xa.length + " lado(s) além do driver", solucao: "Refazer a ligação da sala só pelo driver", ops: lb.length, retirados: W(Za, D).filter(function (Sb) { return !lb.some(function (Tb) { return Tb.op === "apagar" && Tb.id === Sb; }); }) });
}
}
var pb = { ELE_CAIXA_DUPLICADA: 1, ELE_CAIXA_TETO: 1 }, qb = null, rb = null;
function sb() {
var Sb = null, Tb = {}; try { Sb = k(L.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas); qb = Sb; rb = D; } catch (Ub) { return []; }
return Sb.map(function (Ub) {
var Vb = pb[Ub.codigo] ? k(Ub.solucoes).filter(function (Xb) { return Xb && Xb.id === "apagar" && k(Xb.ops).length === 1 && Xb.ops[0].op === "apagar" && /^elecp-/.test(String(Xb.ops[0].id)); })[0] : null;
var Wb = Vb ? String(Vb.ops[0].id) : ""; if (!Wb || Tb[Wb]) return null; Tb[Wb] = 1; return { id: Wb, q: Ub };
}).filter(Boolean);
}
if (v.autoCorrigir !== false && !O && L && L.auditar) {
var tb = {}, ub = false;
for (var vb = 0; vb < 12; vb++) {
var wb = sb().filter(function (Sb) { return !tb[Sb.id]; }); if (ub) wb = wb.slice(0, 1); if (!wb.length) break;
var xb = C.slice(), yb = D, zb = E, Ab = w.passos.length, Bb = w.avisos.length, Cb = w.pendencias.length, Db = N, Eb = M, Fb = Ba(), Gb = U();
if (!G("caixas-repetidas" + vb, "Caixas de passagem repetidas ou acima do teto retiradas: " + wb.map(function (Sb) { return Sb.id; }).join(", "), wb.map(function (Sb) { return { op: "apagar", id: Sb.id }; }))) break;
xa();
var Hb = sb(), Ib = U();
if (O || wb.some(function (Sb) { return Hb.some(function (Tb) { return Tb.id === Sb.id; }); }) || Ba() > Fb - wb.length || Ib == null || Ib > Gb) {
C = xb; D = yb; E = zb; w.passos.length = Ab; w.avisos.length = Bb; w.pendencias.length = Cb; O = ""; N = Db; M = Eb;
if (wb.length > 1) ub = true; else tb[wb[0].id] = 1;
continue;
}
wb.forEach(function (Sb) { tb[Sb.id] = 1; w.corrigidos.push({ tipo: Sb.q.codigo, texto: Sb.q.titulo, solucao: "Tirar a caixa de passagem " + Sb.id, ops: 1 }); });
}
}
if (v.autoCorrigir !== false && !O && L) {
var Jb = null, Kb = null; try { Jb = qb && rb === D ? qb : k(L.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas); Kb = D; } catch (Sb) { Jb = null; }
var Lb = [], Mb = [];
k(Jb).forEach(function (Sb) {
var Tb = String(k(Sb.pecas)[0] || ""), Ub = k(Sb.solucoes).filter(function (Vb) { return Vb && Vb.id === "apagar"; })[0];
if (Sb.codigo !== "ELE_CAIXA_SOLTA" || !/^elecp-/.test(Tb) || !Ub || !k(Ub.ops).length || k(Ub.ops).some(function (Vb) { return !Vb || Vb.op !== "apagar" || String(Vb.id) !== Tb; })) return;
Lb.push({ op: "apagar", id: Tb }); Mb.push(Sb);
});
if (Lb.length && G("caixas-soltas", "Caixas de passagem sem eletroduto retiradas: " + Mb.map(function (Sb) { return Sb.pecas[0]; }).join(", "), Lb))
Mb.forEach(function (Sb) { w.corrigidos.push({ tipo: Sb.codigo, texto: Sb.titulo, solucao: "Tirar a caixa", ops: 1 }); });
}
w.corrigidos.forEach(function (Sb) { w.avisos.push("Corrigido sozinho: " + Sb.texto + " → " + Sb.solucao + "." + (k(Sb.retirados).length ? " Eletrodutos retirados (ficaram sem uso depois da correção): " + Sb.retirados.join(", ") + "." : "")); });
J.forEach(function (Sb) { if (w.avisos.indexOf(Sb) < 0) w.avisos.push(Sb); });
if (O && !w.passos.some(function (Sb) { return /^circuitos/.test(Sb.id) && Sb.mudou; })) { w.motivo = O; w.relatorio = { ok: false, motivo: O, pendencias: w.pendencias.slice() }; return w; }
if (O) w.pendencias.push(O);
w.ops = C.slice();
w.lote = C.length ? { op: "lote", id: "eleproj-" + (v.loteId || Date.now().toString(36)), origem: "eletrica-projeto", pedido: "Projeto elétrico completo", ops: C.slice() } : null;
var Nb = g(), Ob = h(), Pb = { pontos: [], circuitos: [] };
try { if (Nb) Pb.pontos = Jb && Kb === D ? Jb : Nb.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas; } catch (Sb) { Pb.pontos = []; }
try { if (Ob) Pb.circuitos = Ob.auditar({ estado: D, avaliarFam: A, criterios: v.criterios }).problemas; } catch (Sb) { Pb.circuitos = []; }
function Qb(Sb, Tb) { return Sb.filter(function (Ub) { return Tb === "erro" ? Ub.gravidade === "erro" : Ub.gravidade !== "erro"; }).length; }
w.auditoria = { pontos: { erros: Qb(Pb.pontos, "erro"), avisos: Qb(Pb.pontos, "aviso") }, circuitos: { erros: Qb(Pb.circuitos, "erro"), avisos: Qb(Pb.circuitos, "aviso") },
problemas: Pb.pontos.concat(Pb.circuitos).map(function (Sb) { return { codigo: Sb.codigo, gravidade: Sb.gravidade, titulo: Sb.titulo }; }) };
var Rb = s(D, A, v.criterios);
Rb.auditoria = w.auditoria; Rb.passos = w.passos.slice(); Rb.voltas = N; Rb.corrigidos = w.corrigidos.slice();
w.relatorio = Rb; w.estadoFinal = D;
k(Rb.pendencias).forEach(function (Sb) { if (w.pendencias.indexOf(Sb) < 0) w.pendencias.push(Sb); });
w.ok = true;
return w;
}
var u = { gerar: t, relatorio: s, achatar: n };
a.EleProjeto = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
