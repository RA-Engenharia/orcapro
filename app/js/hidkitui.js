/*RA:c00ceaf59fc7e1a7ee25465a237ad275:9da949ee6452dbe91e8846bd8e76309a*/
(function (a) {
"use strict";
function b(w) { return a[w] || null; }
function c() { return a.BIM || null; }
function d(w) { return Array.isArray(w) ? w : []; }
function e(w) { return String(w == null ? "" : w).replace(/[&<>"]/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]; }); }
function f(w) { try { if (a.BimShell && BimShell.status) BimShell.status(w); } catch (x) {} }
function g(w, x) { try { if (a.UI && a.UI.toast) a.UI.toast(w, x || "info"); } catch (y) {} }
function h(w, x) { var y = w.x - x.x, z = w.z - x.z; return Math.sqrt(y * y + z * z); }
function i(w) { var x = Number(w); return isFinite(x) ? x : 0; }
function j(w) { return w && w.nOps != null ? w.nOps : d(w && w.ops).length; }
var k = "orcapro:hidkit:auto", l = "orcapro:hidkit:baldrame";
function m(w, x) { try { var y = localStorage.getItem(w); return y == null ? x : y; } catch (z) { return x; } }
function n(w, x) { try { localStorage.setItem(w, x); } catch (y) {} }
var o = { inicio: 0.02, preparo: 0.15, fim: 0.85 };
var p = { tigre: 1, alvenaria: 1, premoldado: 1, pvc300: 1 };
var q = {
VERSAO: 1, MAX_AVISOS: 8,
_vistos: null, _len: null, _ignorar: {}, _agendado: false, _ocupado: false, ultimo: null, perguntar: null,
modoBaldrame: m(l, "por_baixo") === "atravessar" ? "atravessar" : "por_baixo",
baldrameParam: (function () { try { return JSON.parse(m(l + ":param", "null")); } catch (w) { return null; } })(),
pisoAcabado: (function () { var w = parseFloat(m(l + ":pisoAcabado", "")); return isFinite(w) ? w : null; })(),
alturaVent: (function () { var w = parseFloat(m(l + ":alturaVent", "")); return isFinite(w) && w > 0 ? w : null; })(),
tipoCaixa: (function () { var w = m(l + ":tipoCaixa", "tigre"); return p[w] ? w : "tigre"; })(),
tampaCaixa: m(l + ":tampaCaixa", "concreto") === "ferro" ? "ferro" : "concreto",
parametros: function () { var w = { baldrameModo: q.modoBaldrame, tipoCaixa: q.tipoCaixa, tampa: q.tampaCaixa }; if (q.baldrameParam) w.baldrame = q.baldrameParam; if (q.pisoAcabado != null) w.pisoAcabado = q.pisoAcabado; if (q.alturaVent != null) w.alturaSaidaVentilacao = q.alturaVent; if (q.redeAutomatica === false) w.redeAutomatica = false; if (q.ladoSaida) w.ladoSaida = q.ladoSaida; var x = q.preparo || {}; ["saidaPonto", "tqPontos", "raloBanheiro", "caixaBanheiro"].forEach(function (y) { if (x[y] != null) w[y] = x[y]; }); return w; },
definirCaixa: function (w, x) {
if (w === "tipo" && p[x]) { q.tipoCaixa = x; n(l + ":tipoCaixa", x); }
else if (w === "tampa" && (x === "concreto" || x === "ferro")) { q.tampaCaixa = x; n(l + ":tampaCaixa", x); }
else return null;
var y = q._ctx(); if (!y) { q._redesenhar(); return null; }
if (!d(y.estado.hidRedes).length) { q._redesenhar(); return { ok: true, semRede: true }; }
return q.refazerRede();
},
_redes: function (w, x, y, z) {
var A = b("HidRede"), B = b("BimEdit"); if (!A || !B || !d(x.hidRedes).length) return { ops: [], resultados: [] };
var C = [], D = [], E = w.concat([{ op: "lote", id: "previa", ops: z.slice() }]), F = x;
d(x.hidRedes).forEach(function (G) {
var H = A.gerar({ estado: F, avaliarFam: y, ops: E, rede: G.id, parametros: q.parametros() });
D.push(H);
var I = H.ops.filter(function (J) { return J.op !== "apagar" && J.op !== "desanotar"; })[0];
if (I) I.redeInfo = { id: G.id, baldrame: G.baldrame || "por_baixo", decisoes: H.decisoes, pendencias: H.pendencias.map(function (J) { return { chave: J.chave, motivo: J.motivo }; }), caixas: H.caixas.length, interferencias: H.interferencias.length };
if (H.ops.length) { H.ops.forEach(function (J) { C.push(J); }); E = w.concat([{ op: "lote", id: "previa", ops: z.concat(C) }]); F = B.aplicar(E); }
});
return { ops: C, resultados: D };
},
_msPergunta: 0,
_confirmarManual: function (w, x, y) {
var z = w._respostas;
if (z && Object.prototype.hasOwnProperty.call(z.por, x)) return z.por[x];
if (w.perguntarManual === false) return !(z && z.perguntou);
var A = q._agora(), B = q._confirmar(y); q._msPergunta += q._agora() - A;
if (z) z.por[x] = B;
return B;
},
_confirmar: function (w) { if (typeof q.perguntar === "function") return !!q.perguntar(w); try { return a.confirm ? a.confirm(w) : false; } catch (x) { return false; } },
_ctx: function (w) {
var x = c(); if (!x || !x.editarOps) return null;
var y = w || null;
if (!y) { if (!x.editarEstado) return null; var z = x.editarEstado(); if (!z || !z.estado) return null; y = z.estado; }
var A = x.editarOps(), B = A.length, C = null; try { C = x.refIfcContexto ? x.refIfcContexto(A, y) : null; } catch (D) { C = null; }
if (C) { A = C.ops; y = C.estado; }
return { b: x, estado: y, ops: A, nOps: B, avaliarFam: function (D, E, F) { return x.familiaAvaliar(D, E, F); } };
},
_sel: function (w) {
var x = a.HidLoucaPresa, y = w && w.b.selecao ? d(w.b.selecao().uids).slice() : [];
d(x && x.presas ? x.presas() : []).forEach(function (z) { if (y.indexOf(z) < 0) y.push(z); });
return y;
},
_vizinhos: function (w) {
var x = b("HidKit");
return function (y) {
var z = d(w.familias).filter(function (A) { return String(A.id) === String(y); })[0]; if (!z || !x) return [];
return x._int && x._int.vizinhosDe ? x._int.vizinhosDe(w, z) : [];
};
},
_cxSig: null,
_cxPose: {}, _cxPoseVista: null,
_caixasMovidas: function () {
var w = q._cxPoseVista, x = q._cxPose; q._cxPoseVista = JSON.parse(JSON.stringify(x));
return w ? Object.keys(x).filter(function (y) { return w[y] != null && w[y] !== x[y]; }) : [];
},
_barManual: function (w, x) {
var y = b("HidKit"), z = b("HidBarrilete"), A = y.achatar(w), B = {}, C = -1;
z.anteriores(A, x).forEach(function (D) { B[D] = 1; });
A.forEach(function (D, E) { if (D && D.id != null && D.bar != null && B[String(D.id)]) C = E; });
return A.some(function (D, E) { return E > C && D && D.bar == null && ((D.id != null && B[String(D.id)]) || (D.trecho != null && B[String(D.trecho)])); });
},
_opsRefazerBar: function (w, x, y) {
var z = b("HidKit"), A = b("HidBarrilete"), B = b("BimEdit"); if (!z || !A || !B) return null;
var C = d(w.ops).concat(x.length ? [{ op: "lote", id: "previa", ops: x.slice() }] : []);
var D = A.anteriores(z.achatar(C), y); if (!D.length) return null;
var E = D.map(function (G) { return { op: "apagar", id: G }; });
C = d(w.ops).concat([{ op: "lote", id: "previa", ops: x.concat(E) }]);
var F = A.montar({ estado: B.aplicar(C), avaliarFam: w.avaliarFam, ops: C, parametros: q.parametros(), caixa: y, pressao: true, oferta: false, programa: q._programa() });
return E.concat(F.ops);
},
refazerBarAoMover: function (w, x) {
var y = q._ctx(); if (!y || w == null) return null; w = String(w);
var z = b("HidKit"), A = b("HidBarrilete"); if (!z || !A || !A.anteriores(z.achatar(y.ops), w).length) return null;
if (q._barManual(y.ops, w) && !q._confirmar(q._txtBarManual(w))) return null;
var B = q._opsRefazerBar(y, [x], w); if (!B) return null;
q._barJaRefeito = w;
return [x].concat(B);
},
_barJaRefeito: null,
_txtBarManual: function (w) { return "A caixa d'água " + w + " mudou de lugar e o barrilete dela foi editado à mão.\n\nRefazer o barrilete no lugar novo (a edição manual é substituída)?\n\nCancelar deixa os tubos onde estão, soltos da caixa."; },
_sigCaixas: function (w) {
var x = {}; d(w && w.estado && w.estado.familias).forEach(function (y) {
if (!q.RESERVATORIO.test(String(y.famId)) || /cisterna/.test(String(y.famId))) return;
var z = {}, A = {}, B = null, C = y.inst || {};
Object.keys(C).filter(function (D) { return !/^(Ad_|Ang_|Y_)/.test(D); }).sort().forEach(function (D) { z[D] = C[D]; });
try { B = w.avaliarFam ? w.avaliarFam(y.famId, y.tipoId, z) : null; } catch (D) { B = null; }
if (B && B.valores) Object.keys(B.valores).sort().forEach(function (D) { var E = B.valores[D]; if (typeof E === "number" || typeof E === "string") A[D] = E; });
x[String(y.id)] = String(y.famId) + "|" + String(y.tipoId) + "|" + JSON.stringify(z) + "|" + JSON.stringify(A);
q._cxPose[String(y.id)] = [y.x, y.y, y.z, y.rotY].map(function (D) { return Math.round((Number(D) || 0) * 10000); }).join("|");
});
return x;
},
_caixasTrocadas: function (w) { var x = q._cxSig || {}; return Object.keys(w).filter(function (y) { return x[y] != null && x[y] !== w[y]; }); },
_refazerCaixas: function (w, x, y) {
if (q._plano || q._ocupado || !q._sincAuto()) return false;
var z = b("HidKit"), A = b("HidBarrilete"), B = b("BimEdit"); if (!z || !A || !B) return false;
var C = [], D = 0;
x.forEach(function (G) {
if (y && A.anteriores(z.achatar(w.ops), G).length && q._barManual(w.ops, G) && !q._confirmar(q._txtBarManual(G))) return;
var H = q._opsRefazerBar(w, C, G); if (!H) return;
C = C.concat(H); D++;
});
if (!D || !C.length) return false;
var E = q._gravar(w, C, "hidcaixa-tipo");
if (E) { var F = q._ctx(); if (F) { q._lote = { len: q._len, encadear: true }; q._cxSig = q._sigCaixas(F); } q._redesenhar(); }
f(!E ? "O editor recusou o refazer do barrilete da caixa." : y ? "Caixa d'água mudou de lugar: o barrilete foi refeito na posição nova (saída, registros, extravasor, limpeza e colunas). Ctrl+Z desfaz." : "Caixa d'água trocada: o barrilete foi refeito nas cotas do tipo novo (extravasor, limpeza, boia, saída e colunas). Ctrl+Z desfaz.");
return E;
},
aoReconstruir: function (w) {
q._st = w || null;
q._conferirCoresVelhas();
if (q._agendado || q._ocupado) return;
q._agendado = true;
setTimeout(function () { q._agendado = false; var x = q._st; q._st = null; try { q.processar(x); } catch (A) { try { console.warn("HidKitUI", A); } catch (B) {} }
try { var y = a.BimAlinharInst; if (y && y.conferir && !q._ocupado) { var z = q._ctx(); if (z) y.conferir(z.estado); } } catch (A) {} }, 0);
},
_avisarFora: function (w) {
var x = q.caixasFora(w); if (!x.length) return false;
f("Caixa d'água " + x[0].caixa + ": " + q._textoFora(x[0]) + ". Para acertar: botão direito na caixa > Religar os tubos desta caixa (mostra a prévia antes).");
return true;
},
processar: function (w) {
var x = b("HidKit"), y = q._ctx(w); if (!x || !y) return null;
var z = d(y.estado.familias), A = j(y), B = z.map(function (K) { return String(K.id); });
q._ligarNivel();
var C = q._sigCaixas(y);
var D = q._caixasMovidas(), E = q._barJaRefeito; q._barJaRefeito = null;
if (q._vistos == null) { q._vistos = B; q._len = A; q._nivelBase(y.estado); q._cxSig = C; q._avisarFora(y); return null; }
if (A < q._len) {
if (q._lote && q._lote.encadear && q._len === q._lote.len && A === q._lote.len - 1 && y.b.desfazer) {
q._lote = null; q._ocupado = true;
try { y.b.desfazer(); } finally { q._ocupado = false; }
var F = q._ctx(); if (F) { y = F; z = d(y.estado.familias); A = j(y); B = z.map(function (K) { return String(K.id); }); }
}
q._lote = null;
x.reconciliar({ estado: y.estado, avaliarFam: y.avaliarFam, ops: y.ops }).forEach(function (K) { var L = z.filter(function (M) { return String(M.id) === K.famInst; })[0]; q._ignorar[K.famInst] = L ? x.assinatura(L) : "apagado"; });
q._len = A; q._vistos = B; q._cxSig = C; return null;
}
if (A > q._len + 1) { q._len = A; q._vistos = B; q._cxSig = C; q._avisarFora(y); return null; }
q._len = A;
var G = q._caixasTrocadas(C); q._cxSig = C;
if (G.length && q._refazerCaixas(y, G)) return null;
D = D.filter(function (K) { return G.indexOf(K) < 0 && K !== E; });
if (D.length && q._refazerCaixas(y, D, true)) return null;
var H = B.filter(function (K) { return q._vistos.indexOf(K) < 0; });
q._vistos = B;
q._sincAuto();
var I = H.filter(function (K) { return q._ehLigavel(y, K); }); if (I.length) q._ultimoAp = I[I.length - 1];
if (!q.ligado) { if (H.length) q._avisoManual(y, H); q._conferirDesatualizado(); return null; }
var J = x.reconciliar({ estado: y.estado, avaliarFam: y.avaliarFam, ops: y.ops, novos: H, vizinhos: q._vizinhos(y.estado) }).filter(function (K) {
if (K.acao === "gerar") return true;
var L = z.filter(function (N) { return String(N.id) === K.famInst; })[0], M = L ? x.assinatura(L) : "apagado";
if (q._ignorar[K.famInst] === M) return false;
if (K.manual && !q._confirmar("O kit hidráulico de " + K.famInst + " foi editado à mão e " + K.motivo.replace(/^o aparelho \S+ /, "o aparelho ") + ".\n\nRefazer o kit (a edição manual é substituída)?")) { q._ignorar[K.famInst] = M; return false; }
delete q._ignorar[K.famInst];
return true;
});
if (!J.length) return q._nivelMudou(y);
return q._aplicarAcoes(y, J, true);
},
_ligarNivel: function () {
var w = b("HidNivel"), x = c(); if (!w) return;
if (!w._fonteIfc && x && x.pisoIfcEm) w.fonteIfc(function (y, z, A) { return x.pisoIfcEm(y, z, A); });
w.parametros = q.parametros();
},
_nivelVisto: {},
_nivelBase: function (w) { d(w && w.nivelAjustes).forEach(function (x) { q._nivelVisto[x.id] = x.para; }); },
_nivelMudou: function (w) {
var x = b("HidKit"), y = b("HidAmbiente"), z = b("BimEdit"); if (!x || !y || !z) return null;
var A = d(w.estado.nivelAjustes).filter(function (O) { return O.gerado && q._nivelVisto[O.id] !== O.para; });
if (!A.length) return null;
A.forEach(function (O) { q._nivelVisto[O.id] = O.para; });
var B = x.achatar(w.ops), C = {}; B.forEach(function (O) { if (O && O.id != null) C[String(O.id)] = O; });
var D = [], E = false;
A.forEach(function (O) {
var P = C[String(O.id)] || {};
if (P.rede != null) { E = true; return; }
if (P.kit != null) { D.push(String(P.kit)); return; }
if (P.amb != null) { var Q = B.filter(function (R) { return R.amb === P.amb && R.ambInfo; }).pop(); if (Q && d(Q.ambInfo.aparelhos).length) D.push(String(Q.ambInfo.aparelhos[0])); }
});
var F = [], G = w.ops, H = w.estado, I = {}, J = [];
D.forEach(function (O) {
var P = y.membros(H, w.avaliarFam, G, O, null); if (!P || I[P.id]) return; I[P.id] = 1;
if (!B.some(function (R) { return R.amb === P.id; })) return;
var Q = y.ligar({ estado: H, avaliarFam: w.avaliarFam, ops: G, famInst: O, parametros: q.parametros() });
if (Q.ops.length) { q._marcar(Q); Q.ops.forEach(function (R) { F.push(R); }); G = w.ops.concat([{ op: "lote", id: "previa", ops: F }]); H = z.aplicar(G); }
J.push(Q);
});
if (J.length || E) { var K = q._redes(w.ops, H, w.avaliarFam, F); K.ops.forEach(function (O) { F.push(O); }); }
if (!F.length) return null;
q._caixas90(w, F);
var L = q._conferirReligar(w, F, J);
if (L) { q.ultimo = { ok: false, recusado: true, erro: L.texto, pendencias: [{ chave: "inv.religar", texto: L.texto }], invariantes: L.falhas, quando: new Date().getTime() }; f(L.texto); q._redesenhar(); return false; }
if (!q._confirmarDn(w, F, "O piso mudou de nível e refazer as ligações")) { f("Nível automático: ligações NÃO refeitas (os diâmetros desenhados ficam como estão)."); return false; }
q._ocupado = true; var M = false;
try { M = w.b.editarLote({ op: "lote", id: "hidnivel-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(F)) }); } finally { q._ocupado = false; }
var N = q._ctx(); if (M && N) { q._len = j(N); q._vistos = d(N.estado.familias).map(function (O) { return String(O.id); }); q._lote = { len: q._len, encadear: true }; q._nivelBase(N.estado); }
f(M ? "Nível automático: o piso mudou sob " + A.map(function (O) { return O.id; }).join(", ") + " — ligações refeitas na cota nova." : "O editor recusou o religar do nível.");
q._redesenhar();
return M;
},
_aplicarAcoes: function (w, x, y) {
var z = b("HidKit"), A = b("HidAmbiente"), B = b("BimEdit"), C = [], D = { kits: [], removidos: [], ambientes: [] };
x.forEach(function (O) { O.ops.forEach(function (P) { C.push(P); }); (O.acao === "remover" ? D.removidos : D.kits).push({ famInst: O.famInst, acao: O.acao, kit: O.kit || null }); });
var E = w.ops.concat([{ op: "lote", id: "previa", ops: C }]), F = B ? B.aplicar(E) : null, G = {};
if (A && F) x.forEach(function (O) {
var P = O.famInst;
if (O.acao === "remover") {
var Q = z.achatar(w.ops).filter(function (V) { return V.amb != null && V.ambInfo && d(V.ambInfo.aparelhos).indexOf(O.famInst) >= 0; }).pop();
var R = Q ? d(Q.ambInfo.aparelhos).filter(function (V) { return V !== O.famInst && d(F.familias).some(function (W) { return String(W.id) === V; }); }) : [];
if (!R.length) return;
P = R[0];
}
var S = A.membros(F, w.avaliarFam, E, P, null); if (!S || G[S.id]) return;
var T = z.achatar(w.ops).some(function (V) { return V.amb === S.id; });
if (S.fams.length < 2 && !T) return;
if (q._ambManual(w.ops, S.id) && !q._confirmar("As ligações do ambiente " + S.id + " foram editadas à mão.\n\nRefazer as ligações (a edição manual é substituída)?")) return;
var U = A.ligar({ estado: F, avaliarFam: w.avaliarFam, ops: E, famInst: P, parametros: q.parametros() });
G[S.id] = 1;
if (U.ops.length) { q._marcar(U); U.ops.forEach(function (V) { C.push(V); }); E = w.ops.concat([{ op: "lote", id: "previa", ops: C }]); F = B.aplicar(E); }
D.ambientes.push(U);
});
if (F && D.ambientes.length) { var H = q._redes(w.ops, F, w.avaliarFam, C); H.ops.forEach(function (O) { C.push(O); }); D.redes = H.resultados; }
if (!C.length) return null;
if (D.ambientes.length) q._caixas90(w, C);
var I = D.ambientes.length ? q._conferirReligar(w, C, D.ambientes) : null;
if (I) { q.ultimo = { ok: false, recusado: true, erro: I.texto, resumo: D, pendencias: [{ chave: "inv.religar", texto: I.texto }], invariantes: I.falhas, quando: new Date().getTime() }; f(I.texto); q._redesenhar(); return q.ultimo; }
q._ocupado = true;
var J = false;
try { J = w.b.editarLote({ op: "lote", id: "hidkit-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(C)) }); } finally { q._ocupado = false; }
if (J) { var K = q._ctx(); if (K) { q._len = j(K); q._vistos = d(K.estado.familias).map(function (O) { return String(O.id); }); q._lote = { len: q._len, encadear: !!y }; } }
var L = J ? q._marcarFaltas(D.ambientes) : 0;
q.ultimo = { ok: J, incompleto: L > 0, resumo: D, quando: new Date().getTime() };
var M = D.kits.length, N = D.ambientes[0];
f(J ? (M ? "Kit hidráulico: " + D.kits.map(function (O) { return O.famInst + " (" + ((O.kit && b("HidKit").kits()[O.kit.tipo]) || {}).nome + ")"; }).join(", ") + "." : "") + (D.removidos.length ? " Kit removido: " + D.removidos.map(function (O) { return O.famInst; }).join(", ") + "." : "") +
(N ? " Ambiente ligado: " + (N.caixaSifonada ? "caixa sifonada, " : "") + (N.ventilacao ? "ventilação DN " + N.ventilacao.dn + ", " : "") + (N.rota ? N.rota.nome.toLowerCase() : "sem traçado") + (N.pendencias.length ? " — " + N.pendencias.length + " pendência(s)" : "") + "." : "") + (L ? q._txtFaltas(L) : "") + " Ctrl+Z desfaz." : "O editor recusou o kit hidráulico.");
q._redesenhar();
return q.ultimo;
},
_conferirReligar: function (w, x, y) {
var z = b("HidAmbiente"); if (!z || !z.conferirLote || !w) return null;
var A = {}; d(y).forEach(function (C) { if (!C) return; if (C._seed != null) A[String(C._seed)] = 1; d(C.ambiente && C.ambiente.aparelhos).forEach(function (D) { A[String(D && D.id != null ? D.id : D)] = 1; }); });
var B = z.conferirLote({ estado: w.estado, ops: w.ops, novas: x, avaliarFam: w.avaliarFam, aparelhos: Object.keys(A), ambientes: d(y).filter(function (C) { return C && C.ambiente; }) });
q._faltamLote = d(B && B.ok && B.faltam);
return B && !B.ok ? B : null;
},
_marcarFaltas: function (w) {
var x = d(q._faltamLote), y = (Array.isArray(w) ? w : [w]).filter(Boolean); q._faltamLote = []; if (!y.length || !x.length) return 0;
function z(A) {
var B = d(A.elementos).map(String);
return y.filter(function (C) { var D = {}; d(C.ambiente && C.ambiente.aparelhos).forEach(function (E) { D[String(E && E.id != null ? E.id : E)] = 1; }); d(C.ops).forEach(function (E) { if (E && E.id != null) D[String(E.id)] = 1; }); return B.some(function (E) { return D[E]; }); })[0] || y[0];
}
y.forEach(function (A) {
var B = x.filter(function (C) { return z(C) === A; }); if (!B.length) return;
A.pendencias = B.map(function (C) { return { chave: C.chave, motivo: "A corrigir: " + C.texto + ". Como: " + q._comoCorrigir(C.chave), elementos: d(C.elementos) }; }).concat(d(A.pendencias));
A.incompleto = B.length;
});
return x.length;
},
_txtFaltas: function (w) { return " INCOMPLETO: " + (w === 1 ? "falta 1 item" : "faltam " + w + " itens") + " (veja o cartão do ambiente; \"Traçar este ambiente\" completa)."; },
_marcar: function (w) {
var x = w.ops.filter(function (y) { return y.op !== "apagar"; })[0]; if (!x) return;
x.ambInfo = { id: w.ambiente.id, aparelhos: w.ambiente.aparelhos, terreo: w.ambiente.terreo, decisoes: w.decisoes, pendencias: w.pendencias.map(function (y) { return { chave: y.chave, motivo: y.motivo }; }),
caixaSifonada: w.caixaSifonada, ventilacao: w.ventilacao ? { dn: w.ventilacao.dn, topo: w.ventilacao.topo, desconectores: w.ventilacao.desconectores, ramais: w.ventilacao.ramais } : null, rota: w.rota ? { nome: w.rota.nome, comprimento: w.rota.comprimento } : null };
},
_ambManual: function (w, x) {
var y = b("HidKit"), z = y.achatar(w), A = {}, B = -1;
z.forEach(function (E, F) { if (E.amb === x && E.op !== "apagar" && E.id != null) { A[E.id] = 1; B = F; } });
var C = b("HidManter"), D = C ? C.editados({ ops: w, inteligente: q._loteInteligente }).livres : {};
return z.some(function (E, F) { if (E.barToco || E.mist != null || E.mistDe != null) return false; if (C && (C.soTrava(E) || D[String(E.id)] || D[String(E.trecho)])) return false; return F > B && E.kit == null && E.amb == null && ((E.id != null && A[E.id]) || (E.trecho != null && A[E.trecho])) && ["instAlterar", "mover", "apagar", "acessorio", "trecho"].indexOf(E.op) >= 0; });
},
_trocasDn: function (w, x) {
var y = b("BimEdit"); if (!x.length) return []; if (!y) return null;
var z = d(w.estado && w.estado.instalacoes && w.estado.instalacoes.trechos), A = {}, B;
try { B = y.aplicar(w.ops.concat([{ op: "lote", id: "previa", ops: JSON.parse(JSON.stringify(x)) }])); d(B.instalacoes.trechos).forEach(function (C) { A[String(C.id)] = C; }); } catch (C) { return null; }
return z.filter(function (C) { var D = A[String(C.id)]; return D && Number(D.dn) !== Number(C.dn); }).map(function (C) { return { id: String(C.id), de: C.dn, para: A[String(C.id)].dn }; });
},
_confirmarDn: function (w, x, y) {
var z = q._trocasDn(w, x);
if (z === null) { var A = y + ": não consegui comparar os diâmetros com o desenho — nada foi gravado."; f(A); try { if (a.UI && UI.toast) UI.toast(A, "aviso"); } catch (B) {} return false; }
if (!z.length) return true;
return q._confirmar(y + " vai trocar o DN de " + z.length + " trecho(s) já desenhado(s):\n\n" + z.slice(0, 15).map(function (B) { return B.id + ": DN " + B.de + " para DN " + B.para; }).join("\n") + (z.length > 15 ? "\n… (+" + (z.length - 15) + ")" : "") + "\n\nContinuar? (Ctrl+Z desfaz)");
},
_redesenhar: function () { try { var w = b("HidCalcUI"); if (w && w.redesenhar) w.redesenhar(); } catch (x) {} },
_apDaVez: function (w) {
var x = b("HidKit"), y = null; if (!x || !w) return null;
if (w.b.selecao) { var z = q._sel(w).map(function (B) { return String(B).replace(/^edit:/, ""); }); y = z.filter(function (B) { return d(w.estado.familias).some(function (C) { return String(C.id) === B && x.tipoDaFamilia(C.famId, C.tipoId); }); })[0]; }
if (!y) { var A = d(w.estado.familias).filter(function (B) { return x.tipoDaFamilia(B.famId, B.tipoId); }); y = A.length ? String(A[A.length - 1].id) : null; }
return y || null;
},
ligarAgora: function (w) {
var x = b("HidAmbiente"), y = b("HidKit"), z = q._ctx(); if (!x || !y || !z) return null;
var A = w || q._apDaVez(z);
if (!A) { q.ultimo = { ok: false, erro: "Nenhum aparelho sanitário no modelo: coloque a bacia, o lavatório e o chuveiro." }; q._redesenhar(); return q.ultimo; }
var B = x.membros(z.estado, z.avaliarFam, z.ops, A, null);
if (B && q._ambManual(z.ops, B.id) && !q._confirmar("As ligações do ambiente " + B.id + " foram editadas à mão.\n\nRefazer as ligações (a edição manual é substituída)?")) return null;
var C = x.ligar({ estado: z.estado, avaliarFam: z.avaliarFam, ops: z.ops, famInst: A, parametros: q.parametros() });
if (!C.ops.length) { q.ultimo = { ok: false, resumo: { kits: [], removidos: [], ambientes: [C] } }; q._redesenhar(); return q.ultimo; }
q._marcar(C);
var D = C.ops.slice(), E = b("BimEdit"), F = E ? q._redes(z.ops, E.aplicar(z.ops.concat([{ op: "lote", id: "previa", ops: D }])), z.avaliarFam, D) : { ops: [], resultados: [] };
F.ops.forEach(function (K) { D.push(K); });
q._caixas90(z, D);
var G = q._conferirReligar(z, D, [C]);
if (G) { q.ultimo = { ok: false, recusado: true, erro: G.texto, resumo: { kits: [], removidos: [], ambientes: [C] }, pendencias: [{ chave: "inv.religar", texto: G.texto }], invariantes: G.falhas, quando: new Date().getTime() }; f(G.texto); q._redesenhar(); return q.ultimo; }
q._ocupado = true; var H = false;
try { H = z.b.editarLote({ op: "lote", id: "hidamb-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(D)) }); } finally { q._ocupado = false; }
var I = q._ctx(); if (I) { q._len = j(I); q._vistos = d(I.estado.familias).map(function (K) { return String(K.id); }); q._lote = { len: q._len, encadear: false }; }
var J = H ? q._marcarFaltas(C) : 0;
q.ultimo = { ok: H, incompleto: J > 0, resumo: { kits: [], removidos: [], ambientes: [C], redes: F.resultados }, quando: new Date().getTime() };
f(H ? "Ambiente ligado (" + C.ambiente.aparelhos.length + " aparelhos)" + (C.pendencias.length ? " — " + C.pendencias.length + " pendência(s)" : "") + "." + (J ? q._txtFaltas(J) : "") + " Ctrl+Z desfaz." : "O editor recusou a ligação do ambiente.");
q._redesenhar();
return q.ultimo;
},
gerarKits: function () {
var w = b("HidKit"), x = q._ctx(); if (!w || !x) return null;
var y = w.kitsDoModelo(x.ops), z = d(x.estado.familias).filter(function (B) { return w.tipoDaFamilia(B.famId, B.tipoId) && !(y[B.id] && y[B.id].vivos.length); }).map(function (B) { return String(B.id); });
var A = w.reconciliar({ estado: x.estado, avaliarFam: x.avaliarFam, ops: x.ops, novos: z, vizinhos: q._vizinhos(x.estado) }).filter(function (B) { return B.acao === "gerar"; });
if (!A.length) { q.ultimo = { ok: true, resumo: { kits: [], removidos: [], ambientes: [] }, nada: true }; q._redesenhar(); return q.ultimo; }
return q._aplicarAcoes(x, A);
},
_gravar: function (w, x, y) {
if (!x.length) return false;
q._ocupado = true; var z = false;
try { z = w.b.editarLote({ op: "lote", id: y + "-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(x)) }); } finally { q._ocupado = false; }
var A = q._ctx(); if (A) { q._len = j(A); q._vistos = d(A.estado.familias).map(function (B) { return String(B.id); }); q._lote = { len: q._len, encadear: false }; }
return z;
},
_religarTudo: function (w, x) {
var y = b("HidAmbiente"), z = b("HidKit"), A = b("BimEdit"), B = x.slice(), C = [], D = {}, E = [];
var F = z.achatar(w.ops.concat(B));
F.forEach(function (K) { if (K.ambInfo && !D[K.ambInfo.id]) { D[K.ambInfo.id] = 1; C.push(K.ambInfo); } });
var G = w.ops.concat([{ op: "lote", id: "previa", ops: B }]), H = A.aplicar(G);
C.forEach(function (K) {
var L = d(K.aparelhos).filter(function (N) { return d(H.familias).some(function (O) { return String(O.id) === N; }); })[0]; if (!L) return;
var M = y.ligar({ estado: H, avaliarFam: w.avaliarFam, ops: G, famInst: L, parametros: q.parametros() });
if (M.ops.length) { q._marcar(M); M.ops.forEach(function (N) { B.push(N); }); G = w.ops.concat([{ op: "lote", id: "previa", ops: B }]); H = A.aplicar(G); }
E.push(M);
});
var I = q._redes(w.ops, H, w.avaliarFam, B); I.ops.forEach(function (K) { B.push(K); });
q._caixas90(w, B);
var J = E.length ? q._conferirReligar(w, B, E) : null;
if (J) { f(J.texto); return { ops: [], ambientes: E, redes: I.resultados, recusa: J }; }
return { ops: B, ambientes: E, redes: I.resultados };
},
criarRede: function (w, x) {
var y = q._ctx(); if (!y || !d(w).length) return null;
x = x || {};
var z = x.id || ("rede" + (d(y.estado.hidRedes).length + 1)), A = { op: "hidRede", id: z, pontos: w.map(function (F) { return { x: Math.round(F.x * 10000) / 10000, z: Math.round(F.z * 10000) / 10000 }; }), baldrame: q.modoBaldrame };
var B = d(x.antes).concat([A]), C = q._religarTudo(y, B);
var D = q._gravar(y, C.ops, "hidrede");
q.ultimo = { ok: D, resumo: { kits: [], removidos: [], ambientes: C.ambientes, redes: C.redes }, quando: new Date().getTime(), recusado: !!C.recusa, erro: C.recusa ? C.recusa.texto : undefined, pendencias: C.recusa ? [{ chave: "inv.religar", texto: C.recusa.texto }] : undefined };
if (C.recusa) { q._redesenhar(); return q.ultimo; }
var E = C.redes.filter(function (F) { return F.ok; })[0];
f(D ? "Linha da rede: " + (E ? E.caixas.length + " caixa(s) de inspeção, " + E.ramais.length + " ramal(is), coletor DN " + ((E.coletor[0] || {}).dn || "-") + (E.interferencias.length ? ", " + E.interferencias.length + " furo(s) em viga" : "") : "sem esperas") + ". Ctrl+Z desfaz." : "O editor recusou a linha da rede.");
q._redesenhar();
return q.ultimo;
},
usarSelecaoComoLinha: function () {
var w = q._ctx(); if (!w || !w.b.selecao) return null;
var x = d(w.b.selecao().uids).map(function (J) { return String(J).replace(/^edit:/, ""); });
var y = (a.BimInst || {}).TOL || 0.02, z = {};
b("HidKit").achatar(w.ops).forEach(function (J) { if (J && J.id != null && (J.kit != null || J.amb != null || J.rede != null)) z[J.id] = 1; });
var A = d(w.estado.instalacoes && w.estado.instalacoes.trechos).filter(function (J) { return J.sistema === "esgoto" && !z[J.id]; });
var B = A.filter(function (J) { return x.indexOf(String(J.id)) >= 0; }), C = B.length > 0;
while (C) {
C = false;
A.forEach(function (J) { if (B.indexOf(J) < 0 && B.some(function (K) { return h(J.p1, K.p1) <= y || h(J.p1, K.p2) <= y || h(J.p2, K.p1) <= y || h(J.p2, K.p2) <= y; })) { B.push(J); C = true; } });
}
if (!B.length) { q.ultimo = { ok: false, erro: "Selecione o traço de esgoto que marca o eixo da rede (desenhe com a ferramenta Tubo, no sentido da saída)." }; q._redesenhar(); return q.ultimo; }
var D = (a.BimInst || {}).TOL || 0.02, E = {}, F = B.filter(function (J) { return !B.some(function (K) { return K !== J && h(K.p2, J.p1) <= D; }); })[0] || B[0], G = [{ x: F.p1.x, z: F.p1.z }], H = F;
while (H && !E[H.id]) { E[H.id] = 1; G.push({ x: H.p2.x, z: H.p2.z }); var I = H.p2; H = B.filter(function (J) { return !E[J.id] && h(J.p1, I) <= D; })[0]; }
return q.criarRede(G, { antes: B.map(function (J) { return { op: "apagar", id: J.id }; }) });
},
replicarUnidade: function (w) {
w = w || {};
var x = q._ctx(), y = b("HidKit"), z = b("HidPredio"), A = b("BimEdit"); if (!x || !y || !z || !A) return null;
var B = x.estado, C = x.b.selecao ? d(x.b.selecao().uids).map(function (W) { return String(W).replace(/^edit:/, ""); }) : [];
var D = d(B.caixas).filter(function (W) { return W && W.tipo === "parede" && C.indexOf(String(W.id)) >= 0; })[0], E = w.eixo || null;
if (!E && D) { var F = Math.cos(D.rotY || 0), G = Math.sin(D.rotY || 0), H = (D.comprimento || 0) / 2; E = { p1: { x: D.cx - H * F, z: D.cz + H * G }, p2: { x: D.cx + H * F, z: D.cz - H * G } }; }
var I = {}; y.achatar(x.ops).forEach(function (W) { if (W && W.op === "familia" && (W.kit != null || W.predio != null)) I[String(W.id)] = 1; });
var J = d(B.familias).filter(function (W) { return !I[String(W.id)] && y.tipoDaFamilia(W.famId, W.tipoId); });
var K = J.map(function (W) { var X = y._int.pisoDe(B, x.avaliarFam, W, null); return X.ok ? X.y : null; });
var L = null; K.forEach(function (W) { if (W != null && (L == null || W < L)) L = W; });
var M = J.filter(function (W, X) { return K[X] != null && Math.abs(K[X] - L) <= z.GEO_PREDIO.tolNivel; });
if (E && M.length) {
var N = function (W) { return (E.p2.x - E.p1.x) * (W.z - E.p1.z) - (E.p2.z - E.p1.z) * (W.x - E.p1.x) > 0 ? 1 : -1; };
var O = 0; M.forEach(function (W) { O += N(W); }); var P = O >= 0 ? 1 : -1;
M = M.filter(function (W) { return N(W) === P; });
}
if (!M.length) { q.ultimo = { ok: false, erro: "Coloque os aparelhos da unidade (o apartamento) no pavimento mais baixo antes de replicar." }; q._redesenhar(); return q.ultimo; }
f("Replicando a unidade (" + M.length + " aparelho(s))" + (E ? " com espelho" : "") + "…");
var Q = z.replicar({ estado: B, avaliarFam: x.avaliarFam, ops: x.ops, unidade: M.map(function (W) { return String(W.id); }), eixo: E, parametros: q.parametros(), id: w.id || "predio1" });
if (!Q.ok) { q.ultimo = { ok: false, erro: "Replicar unidade: " + (Q.pendencias.map(function (W) { return W.motivo; }).join(" · ") || "nada a replicar"), resumo: { kits: [], removidos: [], ambientes: [], predio: Q } }; q._redesenhar(); return q.ultimo; }
var R = Q.ops.filter(function (W) { return W.op !== "apagar" && W.op !== "desanotar"; })[0];
if (R) R.predioInfo = { id: Q.id, decisoes: Q.decisoes, pendencias: Q.pendencias.map(function (W) { return { chave: W.chave, motivo: W.motivo }; }), unidades: Q.unidades.length, prumadas: Q.prumadas.length };
var S = Q.ops.slice(), T = A.aplicar(x.ops.concat([{ op: "lote", id: "previa", ops: S }]));
var U = q._redes(x.ops, T, x.avaliarFam, S); U.ops.forEach(function (W) { S.push(W); });
q._caixas90(x, S);
q._igualarDn(x, S);
try { if (q._unirAlinhados(x, S)) q._igualarDn(x, S); } catch (W) { f("Replicar unidade: não consegui unir os tubos alinhados (" + (W && W.message ? W.message : W) + "); confira as luvas."); }
var V = q._gravar(x, S, "hidpredio");
q.ultimo = { ok: V, resumo: { kits: [], removidos: [], ambientes: [], redes: U.resultados, predio: Q }, quando: new Date().getTime() };
f(V ? "Unidade replicada: " + (Q.unidades.length - 1) + " unidade(s) nova(s), " + Q.prumadas.length + " shaft(s) com tubo de queda, coluna de ventilação e coluna de água fria. Ctrl+Z desfaz." : "O editor recusou a replicação.");
q._redesenhar();
return q.ultimo;
},
refazerRede: function () { var w = q._ctx(); if (!w) return null; var x = q._religarTudo(w, []), y = q._gravar(w, x.ops, "hidrede"); q.ultimo = { ok: y, resumo: { kits: [], removidos: [], ambientes: x.ambientes, redes: x.redes }, recusado: !!x.recusa, erro: x.recusa ? x.recusa.texto : undefined, pendencias: x.recusa ? [{ chave: "inv.religar", texto: x.recusa.texto }] : undefined }; q._redesenhar(); return q.ultimo; },
definirBaldrame: function (w) {
if (w !== "por_baixo" && w !== "atravessar") return null;
var x = q.modoBaldrame; q.modoBaldrame = w; n(l, w);
var y = q._ctx(); if (!y) return null;
var z = d(y.estado.hidRedes).map(function (C) { var D = { op: "hidRede", id: C.id, pontos: C.pontos, baldrame: w }; if (C.cotaTerreno != null) D.cotaTerreno = C.cotaTerreno; return D; });
var A = q._religarTudo(y, z), B = q._gravar(y, A.ops, "hidbald");
q.ultimo = { ok: B, resumo: { kits: [], removidos: [], ambientes: A.ambientes, redes: A.redes }, recusado: !!A.recusa, erro: A.recusa ? A.recusa.texto : undefined, pendencias: A.recusa ? [{ chave: "inv.religar", texto: A.recusa.texto }] : undefined };
if (A.recusa) { q.modoBaldrame = x; n(l, x); q._redesenhar(); return q.ultimo; }
f("Viga baldrame: " + (w === "por_baixo" ? "o tubo passa por baixo (padrão)" : "o tubo atravessa com tubo-camisa; furos marcados para o estrutural") + ".");
q._redesenhar();
return q.ultimo;
},
campo: function (w, x) {
if (w === "kit:piso:acabado") { var y = parseFloat(String(x).replace(",", ".")); q.pisoAcabado = isFinite(y) ? y : null; n(l + ":pisoAcabado", q.pisoAcabado == null ? "" : String(q.pisoAcabado)); var z = b("HidNivel"); if (z) z.parametros = q.parametros(); return true; }
if (w === "kit:rede:rua") { q.ladoSaida = /^(z0|x1|z1|x0)$/.test(String(x)) ? String(x) : null; n(q.chaveLado(), q.ladoSaida || ""); return true; }
if (w === "kit:vent:altura") { var A = parseFloat(String(x).replace(",", ".")); q.alturaVent = isFinite(A) && A > 0 ? A : null; n(l + ":alturaVent", q.alturaVent == null ? "" : String(q.alturaVent)); return true; }
var B = /^kit:bald:(altura|largura|topo)$/.exec(w); if (!B) return false;
var C = q.baldrameParam || {}, D = parseFloat(String(x).replace(",", "."));
if (isFinite(D)) C[B[1]] = D; else delete C[B[1]];
q.baldrameParam = Object.keys(C).length ? C : null; n(l + ":param", JSON.stringify(q.baldrameParam));
return true;
},
chaveSufixo: function () {
var w = "", x = "", y = "";
try { if (a.Auth && Auth.empresaId) w = String(Auth.empresaId() || ""); } catch (C) {}
try { var z = a.Auth && Auth._usuario; if (z) x = String(z.id || z.uid || z.email || z.login || ""); } catch (C) {}
try { var A = a.Gestao, B = a.BIM; y = String((A && A._bimSel) || (B && B.obraAtual && B.obraAtual()) || "geral"); } catch (C) { y = "geral"; }
return w + ":" + x + ":" + y;
},
chaveAuto: function () { return k + ":" + q.chaveSufixo(); },
chaveLado: function () { return l + ":ladoSaida:" + q.chaveSufixo(); },
_chaveVista: null,
alternar: function (w) { q.ligado = !!w; var x = q.chaveAuto(); q._chaveVista = x; n(x, w ? "1" : "0"); q._redesenhar(); f(w ? "Lançar a instalação automaticamente: LIGADO neste projeto — ao colocar a peça, o kit e a ligação nascem junto." : "Lançar a instalação automaticamente: DESLIGADO neste projeto — a peça entra sozinha; use “Ligar esta peça” ou o Traçar automaticamente."); },
_ehLigavel: function (w, x) {
var y = b("HidKit"), z = d(w && w.estado && w.estado.familias).filter(function (B) { return String(B.id) === String(x); })[0]; if (!z) return null;
if (q.RESERVATORIO.test(String(z.famId))) return "caixa";
if (y && y.tipoDaFamilia(z.famId, z.tipoId)) return "aparelho";
var A = b("HidAQTraco"); try { if (A && A.aquecedores && A.aquecedores(w.estado, w.avaliarFam).some(function (B) { return String(B.f && B.f.id) === String(x); })) return "aquecedor"; } catch (B) {}
return null;
},
_avisoManual: function (w, x) {
var y = d(x).filter(function (z) { return q._ehLigavel(w, z); });
if (y.length) f((y.length === 1 ? "Peça " + y[0] + " posta" : y.length + " peças postas") + " sem instalação (Lançar automaticamente desligado neste projeto). Para ligar: Propriedades › Ligar esta peça, botão direito › Ligar esta peça, ou Traçar automaticamente.");
return y;
},
ligarPeca: function (w) {
var x = q._ctx(); if (!x || w == null) return null;
w = String(w).replace(/^edit:/, "");
var y = q._ehLigavel(x, w);
if (!y) { f("Ligar esta peça: " + w + " não é aparelho, equipamento nem caixa d'água do hidrossanitário."); return null; }
if (y === "caixa") return q.montarBarrilete({ caixa: w });
return q.tracarAuto({ uids: ["edit:" + w] });
},
ligaveisDaSelecao: function (w) {
w = w || q._ctx(); if (!w || !w.b || !w.b.selecao) return [];
return q._sel(w).map(function (x) { return String(x).replace(/^edit:/, ""); }).filter(function (x) { return q._ehLigavel(w, x); });
},
ligarSelecionados: function () {
var w = q._ctx(); if (!w) { f("Abra o BIM para ligar as peças."); return null; }
var x = q.ligaveisDaSelecao(w);
if (!x.length) { f("Ligar selecionados: selecione antes as peças (aparelhos ou equipamentos); Ctrl+clique soma."); return null; }
var y = x.filter(function (z) { return q._ehLigavel(w, z) !== "caixa"; });
if (!y.length) return q.montarBarrilete({ caixa: x[0] });
return q.tracarAuto({ uids: y.map(function (z) { return "edit:" + z; }), comBarra: true, curto: true });
},
apagarCaminho: function () {
var w = q._ctx(), x = b("HidEditar"), y = b("HidKit"), z = b("BimInst"); if (!w || !x || !x.apagarCaminho) { f("Abra o BIM para apagar o caminho."); return null; }
var A = w.b.selecao ? d(w.b.selecao().uids) : [];
if (A.length !== 2) { f("Apagar caminho: selecione exatamente duas peças (Ctrl+clique soma)."); return null; }
var B = function (E) {
var F = d(w.estado.familias).filter(function (I) { return String(I.id) === E; })[0], G = F && y ? y.tipoDaFamilia(F.famId, F.tipoId) : null;
if (F) return "O aparelho (" + String((G && (y.kits()[G] || {}).nome) || "peça").toLowerCase() + ")";
var H = d(w.estado.instalacoes && w.estado.instalacoes.pecas).filter(function (I) { return String(I.id) === E; })[0];
return H ? String(((z && z.PECAS[H.peca]) || {}).nome || "a peça") : "Uma peça";
};
var C = x.apagarCaminho(w.estado, A[0], A[1], { avaliarFam: w.avaliarFam, nome: B });
if (!C.ok) { f(C.motivo); try { if (a.UI && a.UI.toast) a.UI.toast(C.motivo, "aviso"); } catch (E) {} return C; }
var D = { ok: true, simples: true, ops: C.ops, resumo: { tubos: 0, metros: 0, conexoes: 0, kits: 0, ambientes: 0, pontasNovas: [], dns: {} }, textos: C.textos, avisos: C.avisos, pendencias: [], criterios: null, opcoes: 1, indice: 0,
escopo: { tipo: "caminho" }, ambientes: [], redes: [], kits: [], piscinas: [], opsNaProposta: j(w), titulo: "Apagar caminho", prefixo: "hidcaminho" };
q._plano = D; q._planoUids = [];
q._previa(C.saem, { porCima: true, cor: 0xd93025, emissivo: 0x8a1c14 });
q._cardMostrar(D);
f("Apagar caminho: o trecho em vermelho sai. Enter apaga, Esc cancela.");
return D;
},
apagarTracado: function (w) {
w = w || {}; var x = q._ctx(), y = b("HidLimpar"), z = b("HidKit"); if (!x || !y || !z) { f("Abra o BIM para apagar o traçado."); return null; }
var A = (w.uids != null ? d(w.uids) : q._sel(x)).map(function (O) { return String(O).replace(/^edit:/, ""); }), B = x.estado.instalacoes || {}, C = {}, D = { estado: x.estado, ops: x.ops, avaliarFam: x.avaliarFam, manterAMao: !!w.manterAMao }, E = "do projeto inteiro";
if (A.length) {
A.forEach(function (O) { C[O] = 1; });
var F = d(x.estado.ambientes).filter(function (O) { return O && C[String(O.id)]; }).map(function (O) { return String(O.id); });
var G = [B.trechos, B.acessorios, B.pecas].some(function (O) { return d(O).some(function (P) { return P && C[String(P.id)]; }); });
if (!F.length && !G) d(x.estado.familias).forEach(function (O) { if (!C[String(O.id)] || !z.tipoDaFamilia(O.famId, O.tipoId)) return; var P = z._int.ambienteDe(x.estado, O); if (P && F.indexOf(String(P.id)) < 0) F.push(String(P.id)); });
if (F.length && !G) { D.ambientes = F; E = F.length === 1 ? "do ambiente escolhido" : "dos " + F.length + " ambientes escolhidos"; }
else { D.uids = A; E = "da seleção"; }
}
var H = y.limpar(D);
if (H.vazio) {
var I = A.length ? "A seleção não tem tubo do hidrossanitário. Limpe a seleção (Esc) para apagar o traçado do projeto inteiro." : "Não há traçado do hidrossanitário para apagar.";
if (w.manterAMao) I = "Todos os tubos daqui foram desenhados à mão: nada a apagar."; f(I); g(I, "aviso"); return { ok: false, motivo: I };
}
var J = H.resumo, K = [], L = function (O, P, Q) { if (O) K.push(O === 1 ? "1 " + P : O + " " + Q); };
if (J.tubos) K.push((J.tubos === 1 ? "1 tubo" : J.tubos + " tubos") + " (" + String(J.metros).replace(".", ",") + " m), com as conexões");
L(J.acessorios, "registro ou válvula do tubo", "registros e válvulas do tubo"); L(J.pecas, "peça que o sistema gerou (caixa, ralo ou terminal)", "peças que o sistema gerou (caixas, ralos e terminais)"); L(J.linhas, "linha da rede externa proposta", "linhas da rede externa propostas");
var M = { ok: true, simples: true, limpar: true, ops: H.ops, resumo: { tubos: J.tubos, metros: J.metros, conexoes: 0, kits: 0, ambientes: 0, pontasNovas: [], dns: {} }, textos: K, onde: E, aMao: w.manterAMao ? [] : J.aMao, manterAMao: !!w.manterAMao,
avisos: [], pendencias: [], criterios: null, opcoes: 1, indice: 0, escopo: { tipo: "limpar" }, ambientes: [], redes: [], kits: [], piscinas: [], opsNaProposta: j(x), titulo: "Apagar traçado", prefixo: "hidlimpar" };
q._plano = M; q._planoUids = A.map(function (O) { return "edit:" + O; });
var N = {}; H.ops.forEach(function (O) { N[String(O.id)] = 1; });
q._previa(d(B.trechos).filter(function (O) { return O && N[String(O.id)]; }).map(function (O) { var P = {}; Object.keys(O).forEach(function (Q) { P[Q] = O[Q]; }); P.op = "trecho"; return P; }), { porCima: true, cor: 0xd93025, emissivo: 0x8a1c14 });
q._cardMostrar(M); q._cardAbrir(); f("Apagar o traçado " + E + ": o que está em vermelho sai. Enter apaga, Esc cancela.");
return M;
},
apagarEReligar: function () {
var w = q._ctx(), x = b("HidEditar"); if (!w || !x || !x.religar) { f("Abra o BIM para religar."); return null; }
var y = w.b.selecao ? d(w.b.selecao().uids) : [];
if (y.length !== 1) { f("Apagar e religar: selecione o trecho do meio (ou um joelho dele)."); return null; }
var z = w.b.familiaAvaliar ? function (C, D, E) { return w.b.familiaAvaliar(C, D, E); } : null;
var A = x.religar(w.estado, y[0], { avaliarFam: z });
if (!A.ok) { f(A.motivo); g(A.motivo, "aviso"); return A; }
try { if (w.b.selecionar) w.b.selecionar([], "trocar"); } catch (C) {}
var B = false; q._ocupado = true;
try { B = w.b.editarLote({ op: "lote", id: "hidrelig-" + String(new Date().getTime()), origem: "hidkit", pedido: "Apagar e religar", ops: JSON.parse(JSON.stringify(A.ops)) }); } finally { q._ocupado = false; }
f(B ? A.mensagem + " Ctrl+Z desfaz." : "O editor recusou o religamento.");
return B ? A : { ok: false, motivo: "recusado" };
},
_planoCorrigir: function (w, x, y) {
var z = d(x.ops), A = q._resumo(w, z);
A.kits = 0; A.ambientes = 0; A.reaproveitadas = []; A.caixasNovas = []; A.piscinas = 0;
var B = d(x.textos).length ? d(x.textos) : [x.texto].filter(Boolean);
var C = B.map(function (D) { return { texto: "Muda: " + D, elementos: d(x.mudados) }; });
if (d(x.apagados).length) C.unshift({ texto: "Sai do modelo (Ctrl+Z volta): " + x.apagados.join(", "), elementos: d(x.apagados) });
d(x.restam).forEach(function (D) { C.push({ texto: "Fica para ajustar à mão: " + D.titulo + " — " + D.texto, elementos: d(D.ids) }); });
return { ok: true, ops: z, resumo: A, avisos: C, pendencias: [], criterios: null, opcoes: 1, indice: 0, escopo: { tipo: "corrigir" }, ambientes: [], redes: [], kits: [], piscinas: [],
opsNaProposta: j(w), titulo: y || "Corrigir", prefixo: "hidcorrigir", textos: B, apagados: d(x.apagados) };
},
corrigirAchado: function (w) {
var x = b("HidCorrigir"), y = q._ctx(); if (!x || !y || !w) return null;
var z = x.propor({ estado: y.estado, avaliarFam: y.avaliarFam, ops: y.ops }, w);
if (!z.ok) {
if (z.tela === "ligarPeca" && z.famInst) return q.ligarPeca(z.famInst);
if (z.tela === "tracar" && d(z.aparelhos).length) return q.tracarAuto({ uids: z.aparelhos.map(function (B) { return "edit:" + B; }), todos: true });
q.ultimo = { ok: false, erro: "Corrigir: " + (z.motivo || "sem correção automática") }; f(q.ultimo.erro); q._redesenhar();
return z;
}
var A = q._planoCorrigir(y, z, "Corrigir — " + (w.titulo || "achado"));
q._plano = A; q._planoUids = []; q._previa(A.ops); q._cardMostrar(A);
f("Prévia da correção: " + z.texto + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
return A;
},
_cxFora: { k: null, v: [] },
caixasFora: function (w) {
var x = b("HidCaixaReligar"); w = w || q._ctx(); if (!x || !w) return [];
var y = d(w.ops)[d(w.ops).length - 1], z = q.chaveSufixo() + "|" + j(w) + "|" + (y ? y.op + ":" + y.id : ""); if (q._cxFora.k === z) return q._cxFora.v;
var A = []; try { A = x.analisar({ estado: w.estado, avaliarFam: w.avaliarFam }); } catch (B) { A = []; }
q._cxFora = { k: z, v: A }; return A;
},
_textoFora: function (w) {
var x = w.saidas[0], y = w.furos.length;
return x ? "a ponta do tubo de " + (x.porta === "entrada" ? "entrada" : "saída") + " está a " + String(Math.round(x.dist * 1000) / 10).replace(".", ",") + " cm do ponto da caixa" : (y > 1 ? "os furos do extravasor e da limpeza não estão" : "o furo " + (w.furos[0].porta === "limpeza" ? "da limpeza" : "do extravasor") + " não está") + " onde o tubo chega";
},
religarCaixa: function (w) {
var x = b("HidCorrigir"), y = q._ctx(); if (!x || !x.religarCaixa || !y) return null;
if (w == null) { var z = q.caixasFora(y); if (!z.length) { f("Religar a caixa d'água: os tubos já chegam nos pontos da caixa."); return null; } w = z[0].caixa; }
var A = x.religarCaixa({ estado: y.estado, avaliarFam: y.avaliarFam, ops: y.ops }, String(w));
if (!A.ok) { q.ultimo = { ok: false, erro: "Religar a caixa d'água: " + (A.motivo || "não deu") }; f(q.ultimo.erro); q._redesenhar(); return A; }
var B = q._planoCorrigir(y, A, "Religar a caixa d'água " + w);
q._plano = B; q._planoUids = []; q._previa(B.ops); q._cardMostrar(B);
f("Prévia: os tubos voltam para os pontos da caixa " + w + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
return B;
},
corrigirAmbiente: function (w) {
var x = b("HidCorrigir"), y = q._ctx(); if (!x || !y || w == null) return null;
var z = x.ambiente({ estado: y.estado, avaliarFam: y.avaliarFam, ops: y.ops }, String(w).replace(/^edit:/, ""));
if (!z.ok) { q.ultimo = { ok: false, erro: "Corrigir tudo neste ambiente: " + z.motivo }; f(q.ultimo.erro); q._redesenhar(); return z; }
var A = d(y.estado.ambientes).filter(function (C) { return String(C.id) === String(w); })[0];
var B = q._planoCorrigir(y, z, "Corrigir tudo — " + ((A && A.nome) || w));
q._plano = B; q._planoUids = []; q._previa(B.ops); q._cardMostrar(B);
f("Prévia: " + z.corrigidos + " correção(ões) no ambiente" + (z.restam.length ? ", " + z.restam.length + " para ajustar à mão" : "") + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
return B;
},
secaoPaleta: function (w) {
if (d(w).length !== 1) return null;
var x = q._ctx(); if (!x) return null;
var y = String(w[0]).replace(/^edit:/, ""), z = q._ehLigavel(x, y); if (!z) return q._secaoTrava(x, y);
q._sincAuto();
var A = d(x.estado.familias).filter(function (G) { return String(G.id) === y; })[0], B = b("HidEmbutido"), C = !!(B && A && B.aparente(A));
var D = [
{ id: "hid:ligar-peca", rotulo: z === "caixa" ? "Barrilete da caixa" : "Instalação da peça", tipo: "botao", rotuloBotao: "Ligar esta peça", fn: function () { q.ligarPeca(y); } },
{ id: "hid:auto", rotulo: "Lançar automaticamente", leitura: true, valor: q.ligado ? "ligado neste projeto" : "desligado neste projeto (Instalações › Projeto inteligente)" }];
if (z === "aparelho" && q._temEsgoto(x, y)) {
var E = q._saidaAtual(x, y), F = E === "joelho" ? "curva" : "joelho";
D.push({ id: "hid:saida-es", rotulo: "Saída do esgoto", tipo: "botao", rotuloBotao: q._rotuloSaida(E) + " — trocar para " + q._rotuloSaida(F), fn: function () { q.escolherSaida(y, F); } });
}
if (z === "caixa" && A) q._paramsCaixa(x, A).forEach(function (G) { D.push(G); });
if (B && z !== "caixa") {
D.push({ id: "hid:aparente", rotulo: "Instalação aparente", tipo: "botao", rotuloBotao: C ? "Aparente — voltar a embutir" : "Embutida — marcar aparente", fn: function () { q.marcarAparente([y], !C); } });
D.push({ id: "hid:aparente-amb", rotulo: "Neste ambiente", tipo: "botao", rotuloBotao: C ? "Embutir o ambiente inteiro" : "Ambiente inteiro aparente", fn: function () { q.marcarAparente(q._doAmbiente(x, y), !C); } });
}
return { nome: "Instalação hidrossanitária", params: D };
},
travaDoTubo: function (w, x) {
var y = b("HidManter"), z = b("HidKit"); x = x || q._ctx(); if (!y || !z || !x || w == null) return null; w = String(w).replace(/^edit:/, "");
var A = x.estado.instalacoes || {}, B = d(A.trechos).concat(d(A.pecas)).filter(function (F) { return F && String(F.id) === w; })[0]; if (!B || !q._NOME_SIS[B.sistema]) return null;
var C = null; z.achatar(x.ops).forEach(function (F) { if (F && F.op !== "apagar" && (String(F.id) === w || String(F.novoId) === w) && ["amb", "kit", "rede", "bar", "aq", "predio", "lig"].some(function (G) { return F[G] != null; })) C = F; });
if (!C) return { estado: "amao", texto: "Desenhado à mão: o Traçar não mexe" };
var D = y.editados({ ops: x.ops, inteligente: q._loteInteligente }), E = null; ["amb", "rede", "bar", "aq"].forEach(function (F) { E = E || D[F][w]; });
if (E) return { estado: E, texto: E === "travado" ? "Travado por você: o Traçar não mexe" : "Ajustado à mão: o Traçar não mexe" };
return ["amb", "rede", "bar", "aq"].some(function (F) { return C[F] != null; }) ? { estado: "livre", texto: "Livre: o Traçar refaz este tubo" } : null;
},
travarTraco: function (w, x) {
var y = q._ctx(); if (!y) return false;
var z = d(w).map(function (B) { return String(B).replace(/^edit:/, ""); }).filter(function (B) { var C = q.travaDoTubo(B, y); return C && C.estado !== "amao" && (C.estado === "livre") === !!x; });
if (!z.length) { f(x ? "Nada a travar na seleção." : "Nada a soltar na seleção."); return false; }
var A = false; try { A = y.b.editarLote({ op: "lote", id: "trava-" + String(new Date().getTime()), ops: z.map(function (B) { return { op: "instAlterar", id: B, travaTraco: x ? "1" : "0" }; }) }); } catch (B) { A = false; }
f(!A ? "O editor recusou a mudança da trava." : (x ? z.length + " peça(s) travada(s): o Traçar mantém e completa o resto." : z.length + " peça(s) solta(s): o próximo Traçar pode refazer.") + " Ctrl+Z desfaz.");
try { if (a.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (B) {}
return !!A;
},
_secaoTrava: function (w, x) {
var y = q.travaDoTubo(x, w); if (!y) return null;
var z = [{ id: "hid:trava-estado", rotulo: "Ao traçar de novo", leitura: true, valor: y.texto }];
if (y.estado !== "amao") z.push({ id: "hid:trava", rotulo: "Trava do traçado", tipo: "botao", rotuloBotao: y.estado === "livre" ? "Travar este tubo" : "Soltar para o Traçar refazer", title: y.estado === "livre" ? "O Traçar mantém este tubo e o sistema dele no ambiente, e completa só o resto" : "O próximo Traçar pode refazer este tubo", fn: function () { q.travarTraco([x], y.estado === "livre"); } });
return { nome: "Traçado automático", params: z };
},
_paramsCaixa: function (w, x) {
var y = b("HidFamilias"), z = y && y.porId ? y.porId(x.famId) : null, A = b("HidBarrilete"), B = A && A._int && A._int.CHAVE_COTA_MAX ? A._int.CHAVE_COTA_MAX : "Cota_max_fundo";
var C = d(z && z.tipos).filter(function (J) { return !J.legado; }), D = [], E = String(x.id);
function F(J, K) {
J.op = "instancia"; J.id = E; var L = false;
try { L = w.b.editarLote({ op: "lote", id: "hidcaixa-" + String(new Date().getTime()), ops: [J] }); } catch (M) { L = false; }
if (L) f(K);
try { if (a.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (M) {}
return L;
}
if (C.length) D.push({ id: "hid:cx-volume", rotulo: "Volume da caixa", tipo: "lista", valor: x.tipoId,
opcoes: C.map(function (J) { var K = J.valores || {}; return { id: J.id, rotulo: (K.Volume_L != null ? K.Volume_L + " L" : J.nome) + (K.Fabricante ? " — " + K.Fabricante + " " + (K.Codigo || "") : "") }; }),
aoMudar: function (J) { F({ tipoId: String(J) }, "Caixa " + E + ": volume trocado — monte o barrilete de novo para refazer a saída."); } });
var G = Number(x.inst && x.inst.y != null ? x.inst.y : x.y) || 0;
D.push({ id: "hid:cx-cota", rotulo: "Cota do fundo", unidade: "m", tipo: "numero", passo: 0.05, valor: Math.round(G * 100) / 100,
aoMudar: function (J) { if (isFinite(J)) F({ y: Math.round(J * 10000) / 10000 }, "Caixa " + E + ": fundo na cota " + String(J).replace(".", ",") + " m — monte o barrilete de novo para recalcular a pressão."); } });
var H = Number(x.inst && x.inst[B]) || 0;
D.push({ id: "hid:cx-cotamax", rotulo: "Cota máxima possível do fundo", unidade: "m", tipo: "numero", passo: 0.05, valor: H > 0 ? H : "", title: "Até onde a caixa pode subir (laje/estrutura). Vazio = sem limite. Acima disso a sugestão é o pressurizador.",
aoMudar: function (J) { var K = {}; K[B] = isFinite(J) && J > 0 ? J : 0; F({ inst: K }, "Caixa " + E + ": cota máxima do fundo " + (K[B] ? String(K[B]).replace(".", ",") + " m" : "sem limite") + "."); } });
D.push({ id: "hid:cx-pressao", rotulo: "Pressão nos pontos", tipo: "botao", rotuloBotao: q._pressaoAtual ? "Recalcular cores" : "Pressão em cores", fn: function () { q.conferirPressao(E); } });
if (q._pressaoAtual) D.push({ id: "hid:cx-pressao-limpar", rotulo: "Cores de pressão", tipo: "botao", rotuloBotao: "Limpar cores", fn: function () { q.mostrarPressao(null); } });
var I = q.caixasFora(w).filter(function (J) { return J.caixa === E; })[0];
if (I) D.unshift({ id: "hid:cx-religar", rotulo: "Tubos fora do ponto", tipo: "botao", rotuloBotao: "Religar (ver a prévia)", title: "Nesta caixa " + q._textoFora(I) + ". Os tubos voltam para o ponto; nenhum diâmetro muda.", fn: function () { q.religarCaixa(E); } });
D.push({ id: "hid:cx-conectar", rotulo: "Aparelhos soltos", tipo: "botao", rotuloBotao: "Conectar", fn: function () { q.conectarSoltos(); } });
return D;
},
_saidaAtual: function (w, x) {
var y = b("HidRota"), z = d(w && w.estado && w.estado.familias).filter(function (A) { return String(A.id) === String(x); })[0];
return y && y.saidaEsgoto ? y.saidaEsgoto(z) : "curva";
},
_rotuloSaida: function (w) { var x = b("HidRota"), y = x && x.opcoesSaida ? x.opcoesSaida("esgoto").filter(function (z) { return z.id === w; })[0] : null; return y ? y.rotulo : String(w); },
_temEsgoto: function (w, x) {
var y = b("HidKit"), z = d(w && w.estado && w.estado.familias).filter(function (A) { return String(A.id) === String(x); })[0];
if (!y || !z || !y._int || !y._int.conectores) return false;
try { return y._int.conectores(w.avaliarFam, z).some(function (A) { return A.sistema === "esgoto"; }); } catch (A) { return false; }
},
saidaDoNo: function (w, x, y) {
var z = y || q._ctx(), A = b("BimInst"), B = b("HidRota"); if (!z || !A || !B || !A.rede) return null;
var C = x || null; if (!C) { try { C = A.rede(z.estado, z.avaliarFam); } catch (J) { C = null; } }
var D = C && C.conexoes ? C.conexoes.filter(function (J) { return String(J.id) === String(w); })[0] : null;
if (!D || !B.opcoesSaida(D.sistema).length) return null;
var E = {}; d(C.trechos).forEach(function (J) { E[J.id] = J; });
var F = d(D.ramos).map(function (J) { return E[J]; }).filter(Boolean);
var G = F.filter(function (J) { return J.vertical; })[0];
if (F.length !== 2 || !G || F.every(function (J) { return J.vertical; }) || !/^(curva|joelho)90/.test(D.tipo)) return null;
var H = d(C.ligacoes).filter(function (J) { return J.trecho === G.id && J.tipo === "aparelho" && J.famInst != null; })[0];
var I = H ? String(H.famInst) : null;
if (I && !q._temEsgoto(z, I)) I = null;
return { cx: D, sistema: D.sistema, aparelho: I, atual: I ? q._saidaAtual(z, I) : (/^joelho/.test(D.tipo) ? "joelho" : "curva"), opcoes: B.opcoesSaida(D.sistema) };
},
saidaDoTubo: function (w, x, y) {
var z = y || q._ctx(), A = b("BimInst"); if (!z || !A || !A.rede) return null;
var B = x || null; if (!B) { try { B = (A.redeTela || A.rede)(z.estado, z.avaliarFam); } catch (G) { B = null; } }
var C = B ? d(B.trechos).filter(function (G) { return String(G.id) === String(w); })[0] : null;
if (!C || !C.vertical) return null;
var D = d(B.conexoes).filter(function (G) { return d(G.ramos).indexOf(C.id) >= 0 && /^(curva|joelho)90/.test(G.tipo); });
for (var E = 0; E < D.length; E++) { var F = q.saidaDoNo(D[E].id, B, z); if (F) return F; }
return null;
},
escolherSaida: function (w, x) {
var y = q._ctx(), z = b("HidRota"); if (!y || !z || w == null) return false;
w = String(w).replace(/^edit:/, "");
if (!q._ehLigavel(y, w) || !q._temEsgoto(y, w)) { f("Saída do esgoto: " + w + " não é aparelho com ponto de esgoto."); return false; }
var A = z.saidaEsgoto(x), B = {}; B[z.CHAVE_SAIDA_ES] = A;
var C = false;
try { C = y.b.editarLote({ op: "lote", id: "hidsaidaes-" + String(new Date().getTime()), ops: [{ op: "instancia", id: w, inst: B }] }); } catch (E) { C = false; }
if (!C) { f("Saída do esgoto: o editor recusou a escolha."); return false; }
try { if (a.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (E) {}
var D = q.ligarPeca(w);
if (D && D.ok) f("Saída do esgoto de " + w + ": " + q._rotuloSaida(A) + " — prévia do ambiente refeita. Enter aplica, Esc cancela.");
return true;
},
escolherSaidaNo: function (w, x) {
var y = q.saidaDoNo(w); if (!y) return false;
if (y.aparelho) return q.escolherSaida(y.aparelho, x);
var z = q._ctx(), A = b("HidComponentes"), B = b("HidRota"); if (!z || !A || !A.opsForcar) return false;
var C = B.saidaEsgoto(x) === "joelho" ? "joelho90" : "curva90", D = A.opsForcar(z.estado, y.cx, C);
if (!D || !D.ok) { f((D && D.motivo) || "Saída do esgoto: a peça não serve a este nó."); return false; }
try { z.b.instOp(D.op); } catch (E) { return false; }
f("Nó " + w + ": " + q._rotuloSaida(x) + " gravado.");
return true;
},
transpDoTubo: function (w) {
var x = q._ctx(), y = b("HidTransp"), z = b("BimInstColocar"); if (!x || !y || !z || !z.inserir) return null;
var A = d(x.estado && x.estado.instalacoes && x.estado.instalacoes.trechos), B = A.filter(function (D) { return String(D.id) === String(w); })[0];
if (!B || (B.sistema !== "agua_fria" && B.sistema !== "agua_quente") || !y.regra(B.dn, B.material)) return null;
var C = [];
A.forEach(function (D) {
if (D.id === B.id || (D.sistema !== "agua_fria" && D.sistema !== "agua_quente")) return;
var E = y.cruzamento3(B, D); if (!E || !E.toca) return;
var F = z.inserir(x.estado, x.avaliarFam, x.ops, { trecho: B.id }, { famId: "cx:curva_transposicao", outro: D.id });
C.push({ outro: D.id, sistema: D.sistema, dn: D.dn, x: E.P.x, z: E.P.z, ok: !!(F && F.ok), motivo: F && !F.ok ? F.motivo : null });
});
return C.length ? { trecho: B.id, candidatos: C } : null;
},
inserirTransposicao: function (w, x) {
var y = q._ctx(), z = b("BimInstColocar"); if (!y || !z || !z.inserir) return false;
var A = z.inserir(y.estado, y.avaliarFam, y.ops, { trecho: w }, { famId: "cx:curva_transposicao", outro: x });
if (!A || !A.ok) { f((A && A.motivo) || "Curva de transposição: não coube."); return false; }
var B = false; try { B = y.b.instOp(A.op); } catch (C) { B = false; }
if (B === false) { f("Curva de transposição: o editor recusou a inserção."); return false; }
f("Curva de transposição no tubo " + w + ", por cima do tubo " + x + ".");
return true;
},
_doAmbiente: function (w, x) {
var y = b("HidAmbiente"), z = null; try { z = y && y.membros ? y.membros(w.estado, w.avaliarFam, w.ops, x, null) : null; } catch (B) { z = null; }
var A = z ? d(z.fams).map(function (B) { return String(B.id); }) : []; if (A.indexOf(String(x)) < 0) A.push(String(x));
return A;
},
marcarAparente: function (w, x) {
var y = q._ctx(), z = b("HidEmbutido"); if (!y || !z || !d(w).length) return false;
var A = d(w).map(function (C) { var D = {}; D[z.CHAVE_APARENTE] = !!x; return { op: "instancia", id: String(C), inst: D }; }), B = false;
try { B = y.b.editarLote({ op: "lote", id: "hidaparente-" + String(new Date().getTime()), ops: A }); } catch (C) { B = false; }
if (B) f((x ? "Instalação APARENTE" : "Instalação EMBUTIDA") + " em " + w.join(", ") + " — rode o Traçar automaticamente para refazer os tubos" + (x ? " na face da parede (o auditor não acusa)." : " dentro da parede."));
try { if (a.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (C) {}
return B;
},
_aparelhosDe: function (w) {
var x = b("HidKit"), y = {};
x.achatar(w.ops).forEach(function (z) { if (z && z.op === "familia" && (z.kit != null || z.predio != null)) y[String(z.id)] = 1; });
return d(w.estado.familias).filter(function (z) { return !y[String(z.id)] && x.tipoDaFamilia(z.famId, z.tipoId); });
},
_nomeAp: function (w) { var x = b("HidKit"), y = w ? x.tipoDaFamilia(w.famId, w.tipoId) : null, z = y ? (x.kits()[y] || {}) : {}; return (z.nome ? String(z.nome).toLowerCase() : "aparelho") + " " + (w ? w.id : ""); },
escopo: function (w, x) {
var y = b("HidKit"), z = w.estado, A = q._aparelhosDe(w), B = d(x).map(function (F) { return String(F).replace(/^edit:/, ""); });
var C = { tipo: "todos", aparelhos: [], ambientes: [], erro: null };
if (!A.length) { C.erro = "Nenhum aparelho sanitário no modelo: coloque a bacia, o lavatório e o chuveiro (Instalações › Aparelho) e clique de novo."; return C; }
if (!B.length) { C.aparelhos = A.map(function (F) { return String(F.id); }); return C; }
var D = d(z.ambientes).filter(function (F) { return F && B.indexOf(String(F.id)) >= 0; });
var E = A.filter(function (F) { return B.indexOf(String(F.id)) >= 0; });
d(z.instalacoes && z.instalacoes.pecas).forEach(function (F) {
if (B.indexOf(String(F.id)) < 0 || F.sistema !== "esgoto") return;
var G = y._int.ambienteDe(z, F);
if (G) { if (D.indexOf(G) < 0) D.push(G); }
else A.forEach(function (H) { if (E.indexOf(H) < 0 && h(H, F) <= y.GEO_KIT.raioAmbiente) E.push(H); });
});
if (D.length) {
C.tipo = "ambiente"; C.ambientes = D.map(function (F) { return String(F.id); });
A.forEach(function (F) { var G = y._int.ambienteDe(z, F); if (G && D.indexOf(G) >= 0 && E.indexOf(F) < 0) E.push(F); });
if (!E.length) { C.erro = "O ambiente selecionado não tem aparelho sanitário: coloque a bacia, o lavatório e o chuveiro dentro dele."; return C; }
} else if (E.length) C.tipo = "aparelhos";
else { C.erro = "A seleção não tem aparelho sanitário nem ambiente: clique no ambiente (ou nos aparelhos) e use Traçar automaticamente — ou limpe a seleção (Esc) para traçar todos."; return C; }
C.aparelhos = E.map(function (F) { return String(F.id); });
return C;
},
_anteriores: function (w, x, y) {
y = y || {};
var z = b("HidKit"), A = b("HidAmbiente"), B = { ops: [], avisos: [], ids: {}, mantidos: {}, mantidosAp: {}, aparelhosVelhos: {}, comodos: 0, migradas: 0, porComodo: {}, daRede: [], manter: {}, conta: {}, naRede: {}, esperas: {}, restaura: {}, ventMantida: {}, travas: [], inteiro: {}, vizinhos: {}, apsVizinhos: [], foraDaRede: [], pontasRede: {}, alvosDe: {} };
if (!z || !A || !A._int || !A._int.limpeza) return B;
var C = [], D = {};
d(x).forEach(function (U) { var V = A.membros(w.estado, w.avaliarFam, w.ops, U, null); if (!V || D[V.id]) return; D[V.id] = 1; C.push(V); });
var E = {};
z.achatar(w.ops).forEach(function (U) { if (U && U.ambInfo && U.ambInfo.id != null) E[String(U.ambInfo.id)] = d(U.ambInfo.aparelhos).map(String); });
C.forEach(function (U) {
var V = d(U.fams).map(function (X) { return String(X.id); }), W = {};
W[U.id] = 1; V.forEach(function (X) { W["amb" + X] = 1; });
Object.keys(E).forEach(function (X) { if (E[X].some(function (Y) { return V.indexOf(Y) >= 0; })) W[X] = 1; });
U._ids = V; U._alvos = Object.keys(W).sort(function (X, Y) { return Y.length - X.length; });
});
var F = []; C.forEach(function (U) { U._alvos.forEach(function (V) { if (F.indexOf(V) < 0) F.push(V); }); });
F.sort(function (U, V) { return V.length - U.length; });
var G = d(w.ops).map(function (U) {
if (!q._loteInteligente(U)) return U;
var V = false, W = d(U.ops).map(function (Y) {
if (!Y || Y.id == null || Y.amb != null || Y.kit != null || Y.rede != null || Y.bar != null || Y.aq != null || Y.predio != null || Y.op === "apagar" || Y.op === "desanotar") return Y;
var Z = F.filter(function ($) { return String(Y.id).indexOf($ + "-") === 0; })[0]; if (!Z) return Y;
var _ = JSON.parse(JSON.stringify(Y)); _.amb = Z; _.ambParte = "migrada"; V = true; B.migradas++; return _;
});
if (!V) return U;
var X = {}; Object.keys(U).forEach(function (Y) { X[Y] = U[Y]; }); X.ops = W; return X;
});
var H = {}, I = {};
z.achatar(G).forEach(function (U, V) { if (U && (U.op === "apagar" || U.op === "desanotar") && U.id != null) I[U.id] = V; });
z.achatar(G).forEach(function (U, V) { if (U && U.amb != null && U.op !== "apagar" && U.op !== "desanotar" && U.ambParte !== "reaproveitada" && U.ambParte !== "limpar" && !(I[U.id] > V)) H[String(U.amb)] = 1; });
var J = b("HidManter"); if (!J && typeof require === "function") { try { J = require("./hidmanter.js"); } catch (U) { J = null; } }
var K = !!(y.refazerEditados || (y._respostas && y._respostas.refazer)); if (q.manterAjustes === false || K) J = null;
var L = J ? J.editados({ ops: G, inteligente: q._loteInteligente }) : { amb: {}, rede: {}, bar: {}, aq: {} };
["rede", "bar", "aq"].forEach(function (U) { var V = Object.keys(L[U]); if (V.length) B.inteiro[U] = V; });
var M = 0;
C.forEach(function (U) {
var V = U._alvos.filter(function (Y) { return H[Y]; }); if (!V.length) { M++; return; }
var W = J ? J.manter({ ops: G, estado: w.estado, avaliarFam: w.avaliarFam, alvos: V, aparelhos: U._ids, editados: L }) : null;
if (W && W.algum) {
["conta", "naRede", "esperas"].forEach(function (Y) { Object.keys(W[Y]).forEach(function (Z) { B[Y][Z] = W[Y][Z]; }); }); Object.keys(W.ids).forEach(function (Y) { B.manter[Y] = 1; });
if (W.ventilacao.length) B.ventMantida[U.id] = W.ventilacao;
B.travas.push({ amb: U.id, aparelhos: U._ids, sistemas: W.sistemas });
} else if (!K && V.some(function (Y) { return q._ambManual(G, Y); }) &&
!q._confirmarManual(y, "amb:" + U.id, "As ligações do ambiente " + U.id + " foram editadas à mão.\n\nRefazer as ligações (a edição manual é substituída)?")) {
B.mantidos[U.id] = 1; U._ids.forEach(function (Y) { B.mantidosAp[Y] = 1; });
B.avisos.push({ texto: "Ambiente " + U.id + ": mantive as ligações editadas à mão (o traçado deste cômodo não foi refeito).", elementos: U._ids.slice(0, 1) });
return;
}
B.comodos++;
var X = B.porComodo[U.id] = [];
V.forEach(function (Y) {
d(E[Y]).forEach(function (Z) { if (U._ids.indexOf(Z) < 0) B.aparelhosVelhos[Z] = 1; });
A._int.limpeza(G.concat([{ op: "lote", id: "previa", ops: B.ops.slice() }]), U._ids, Y).forEach(function (Z) { if (B.ids[String(Z.id)] || B.manter[String(Z.id)]) return; B.ids[String(Z.id)] = 1; B.ops.push(Z); X.push(String(Z.id)); });
});
});
if ((B.comodos || M) && !B.inteiro.rede) {
var N = {}; d(w.estado.hidRedes).forEach(function (U) { N[String(U.id)] = 1; });
var O = {}, P = { acessorio: 0, trecho: 1, peca: 2, anotar: 4 };
z.achatar(w.ops).forEach(function (U, V) { if (U && U.rede != null && N[String(U.rede)] && U.id != null && P[U.op] != null && U.redeParte !== "limpar" && !(I[U.id] > V)) O[String(U.id)] = U.op; });
var Q = {}, R = {}; C.forEach(function (U) { U._alvos.forEach(function (V) { Q[V] = 1; }); });
z.achatar(G).forEach(function (U) { if (U && U.op === "trecho" && U.id != null) R[String(U.id)] = U; });
var S = {};
Object.keys(O).forEach(function (U) {
var V = R[U]; if (O[U] !== "trecho" || !V || V.redeParte !== "espera" || !V.esperaOriginal) return;
var W = V.amb != null ? V.amb : V.esperaOriginal.amb; if (W == null) return; S[String(W)] = 1; if (B.manter[U]) return; if (Q[String(W)]) { (B.pontasRede[String(W)] = B.pontasRede[String(W)] || []).push(JSON.parse(JSON.stringify(V.esperaOriginal))); return; }
var X = JSON.parse(JSON.stringify(V.esperaOriginal)); B.vizinhos[String(W)] = 1; B.restaura[U] = X; B.ops.push(X); B.ids[U] = 1;
});
C.forEach(function (U) { B.alvosDe[U.id] = U._alvos; });
Object.keys(B.vizinhos).forEach(function (U) { d(E[U]).forEach(function (V) { if (B.apsVizinhos.indexOf(V) < 0) B.apsVizinhos.push(V); }); });
C.forEach(function (U) { if (!U._alvos.some(function (V) { return S[V]; })) B.foraDaRede = B.foraDaRede.concat(U._ids); });
Object.keys(O).sort(function (U, V) { return P[O[U]] - P[O[V]]; }).forEach(function (U) {
if (B.ids[U]) return;
if (B.manter[U]) { if (B.esperas[U]) { var V = JSON.parse(JSON.stringify(B.esperas[U])); B.ops.push(V); B.restaura[U] = V; } return; } B.ids[U] = 1; B.ops.push({ op: O[U] === "anotar" ? "desanotar" : "apagar", id: U, rede: "pre-limpar" }); B.daRede.push(U); });
}
var T = b("HidAQTraco"); if (!T && typeof require === "function") { try { T = require("./hidaqtraco.js"); } catch (U) { T = null; } }
if (T && T.anteriores && !B.inteiro.aq) d(T.anteriores(z.achatar(w.ops))).forEach(function (U) { if (B.ids[String(U)]) return; B.ids[String(U)] = 1; B.ops.push({ op: "apagar", id: U }); });
return B;
},
_NOME_SIS: { agua_fria: "a água fria", esgoto: "o esgoto", ventilacao: "a ventilação", agua_quente: "a água quente" },
_acaoRefazer: function () { return { tipo: "refazer", texto: "Refaz também o que você ajustou à mão. Aparece na prévia antes; nada é gravado sem o Aplicar." }; },
_avisoTrava: function (w, x, y) {
var z = w.sistemas.filter(function (C) { return C.fica > 0; }).map(function (C) { return q._NOME_SIS[C.sistema] || C.sistema; }); if (!z.length) return;
var A = [].concat.apply([], w.sistemas.map(function (C) { return C.mexidos; })), B = [].concat.apply([], w.sistemas.map(function (C) { return C.soltos; }));
x.push({ texto: "Ambiente " + w.amb + ": mantive " + z.join(" e ") + ", que você ajustou ou travou" + (A.length ? " (" + A.slice(0, 4).join(", ") + (A.length > 4 ? " e mais " + (A.length - 4) : "") + ")" : "") + ". O resto foi traçado.", elementos: A,
acao: q._acaoRefazer() });
if (B.length) y.push({ chave: "manual.solto", texto: "O tubo que você ajustou à mão (" + B.join(", ") + ") ficou, mas não chega ao destino. Ligue a ponta dele, ou use Refazer no cartão.", elementos: B });
},
_loteInteligente: function (w) { return !!w && w.op === "lote" && (/^hid/.test(String(w.origem || "")) || (!w.origem && /^partir-/.test(String(w.id || "")))); },
_afastarRalo: function (w, x, y, z, A, B, C, D, E, F, G) {
var H = b("HidKit"), I = d(C.instalacoes && C.instalacoes.pecas), J = {}, K = {};
d(w.ops).concat([{ op: "lote", origem: "hidkit", ops: x }]).forEach(function (N) { var O = q._loteInteligente(N); H.achatar([N]).forEach(function (P) { if (!P || P.id == null) return; var Q = String(P.id);
if (P.op === "peca") { K[Q] = P; if (O && (P.kit != null || P.amb != null) && /^ralo_/.test(String(P.peca))) J[Q] = 1; else delete J[Q]; } else if (/^(mover|instAlterar)$/.test(P.op) && !O) delete J[Q]; }); });
function L(N) { return d(N).reduce(function (O, P) { return O + (P.mm > 0 ? P.mm : 100); }, 0); }
function M(N) {
var O = {}; d(N.apagar).forEach(function (Y) { O[Y] = 1; });
var P = y.filter(function (Y) { return !(Y.op === "trecho" && O[String(Y.id)]); }).map(function (Y) { return JSON.parse(JSON.stringify(Y)); }), Q = {}; P.forEach(function (Y) { if (Y.op === "trecho") Q[String(Y.id)] = Y; });
N.muda.forEach(function (Y) { if (Q[Y.id]) Q[Y.id][Y.k] = Y.p; });
var R = N.peca ? I.map(function (Y) { if (String(Y.id) !== N.peca) return Y; var Z = JSON.parse(JSON.stringify(Y)); Z.x = N.x; Z.z = N.z; return Z; }) : I;
var S = D.folgar(P, { fixos: A, pontos: B, pecas: R, familias: d(C.familias), avaliarFam: w.avaliarFam, BimInst: E, HidGeo: a.HidGeo });
if (L(S.pendentes) >= L(z.pendentes) || d(S.novos).length || d(S.apagar).length || d(S.ajustes).length || (N.peca && !K[N.peca])) return false;
var T = {}; y.forEach(function (Y) { if (Y.op === "trecho") T[String(Y.id)] = Y; });
N.muda.forEach(function (Y) { if (T[Y.id]) T[Y.id][Y.k] = Y.p; });
if (d(N.apagar).length) {
for (var U = y.length - 1; U >= 0; U--) if (y[U].op === "trecho" && O[String(y[U].id)]) y.splice(U, 1);
(function Y(Z) { for (var _ = Z.length - 1; _ >= 0; _--) { var $ = Z[_]; if (!$) continue; if ($.op === "lote") Y($.ops); else if ($.op === "trecho" && O[String($.id)]) Z.splice(_, 1); } })(x);
}
if (N.peca) { var V = JSON.parse(JSON.stringify(K[N.peca])); V.x = N.x; V.z = N.z; x.push(V); K[N.peca] = V; I = R; }
z.pendentes = S.pendentes;
var W = {}; S.pendentes.forEach(function (Y) { W[Y.trecho] = 1; });
for (var X = G.length - 1; X >= 0; X--) if (G[X].chave === "amb.encaixe" && d(G[X].elementos).some(function (Y) { return String(Y) === N.trecho; }) && !W[N.trecho]) G.splice(X, 1);
return true;
}
D.afastarPeca(y, z.pendentes, I, J).forEach(function (N) {
if (M(N)) F.push({ texto: "Afastei o ralo " + String(Math.round(N.d * 1000) / 10).replace(".", ",") + " cm do tubo de esgoto principal para as conexões caberem.", elementos: [N.peca, N.trecho], acao: null, corrigido: true });
});
if (D.tirarPerna) D.tirarPerna(y, z.pendentes, A).forEach(function (N) {
if (M(N)) F.push({ texto: "Troquei dois desvios seguidos do esgoto por um só, onde as conexões não cabiam.", elementos: [N.muda[1].id], acao: null, corrigido: true });
});
},
_religar: function (w, x, y) {
var z = b("HidReligar"), A = b("HidKit"), B = b("BimEdit"); if (!z && typeof require === "function") { try { z = require("./hidreligar.js"); } catch (K) { z = null; } }
if (!z || !A || !B) return null;
var C = {}, D = {}, E = d(w.estado && w.estado.instalacoes && w.estado.instalacoes.trechos), F = {}; E.forEach(function (K) { F[String(K.id)] = 1; });
A.achatar(x).forEach(function (K) { if (!K || K.id == null) return; var L = String(K.id); if (K.op === "apagar") { delete C[L]; if (F[L]) D[L] = 1; } else if (K.op === "trecho") { C[L] = 1; if (F[L]) D[L] = 1; }
if (K.op !== "apagar" && K.novoId != null) C[String(K.novoId)] = 1; });
if (!Object.keys(D).length || !Object.keys(C).length) return null;
var G = B.aplicar(w.ops.concat([{ op: "lote", id: "previa-religar", ops: x }])), H = G.instalacoes || {}, I = [];
try { I = d(a.BimInst.rede(G, w.avaliarFam).conectores).map(function (K) { return { x: K.x, y: K.y, z: K.z }; }); } catch (K) { I = []; }
var J = z.propor({ antes: E, depois: d(H.trechos), novos: C, saiu: D, pecas: d(H.pecas), fixos: I });
J.ops.forEach(function (K) { x.push(K); });
z.textos(J).forEach(function (K) { y.push({ texto: K.texto, elementos: K.elementos, acao: null, corrigido: true }); });
return J;
},
_HC90: function () { var w = b("HidCaixa90"); if (!w && typeof require === "function") { try { w = require("./hidcaixa90.js"); } catch (x) { w = null; } } return w; },
_caixas90: function (w, x, y) {
var z = q._HC90(), A = b("BimEdit"), B = a.BimInst; if (!z || !A || !B || !d(x).length) return null;
function C(E) { var F = {}; d(B.verificar(E, w.avaliarFam).itens).forEach(function (G) { F[G.tipo] = (F[G.tipo] || 0) + 1; }); return F; }
var D;
try {
D = z.automatico({ opsModelo: w.ops, ops: x, avaliarFam: w.avaliarFam, parametros: q.parametros(), conferir: function (E, F) {
var G = C(E), H = C(F), I = Object.keys(H).filter(function (J) { return H[J] > (G[J] || 0); })[0];
return I ? "a rede ficaria com uma pendência nova (" + I + ")" : null;
} });
} catch (E) { if (y) y.push({ texto: "Não consegui conferir os cantos de 90° da rede enterrada (" + (E && E.message ? E.message : E) + "): confira no Verificar.", elementos: [], acao: null }); return null; }
if (y) {
D.feitos.forEach(function (E) { y.push({ texto: "Canto de 90° enterrado: " + E.texto + " (" + z.FONTE + ").", elementos: E.caixas.map(function (F) { return F.id; }).concat(E.canto.ids.filter(function (F) { return E.canto.meio.indexOf(F) < 0; })), acao: null, corrigido: true }); });
D.recusas.forEach(function (E) { y.push({ texto: "Canto de 90° enterrado sem caixa de inspeção: " + E.motivo + ". Mude o caminho do ramal ou ponha a caixa à mão (" + z.FONTE + ").", elementos: E.canto.ids, acao: null }); });
}
return D;
},
_conflitosManuais: function (w, x, y) {
var z = b("HidKit"), A = b("BimEdit"), B = {}, C = {}, D = [];
var E = (b("BimInstPartir") || {}).MARCAS || ["amb", "kit", "rede", "bar", "aq", "predio", "lig"];
d(w.ops).forEach(function (M) { if (!q._loteInteligente(M)) return; var N = /^hid/.test(String(M.origem || "")); z.achatar([M]).forEach(function (O) { if (O && O.id != null && !O.religado && (N || E.some(function (P) { return O[P] != null; }))) { B[String(O.id)] = 1; if (O.novoId != null) B[String(O.novoId)] = 1; } }); });
d(y.ids).forEach(function (M) { C[String(M)] = 1; }); z.achatar(x).forEach(function (M) { if (M && M.religado) delete C[String(M.id)]; });
var F = d((A.aplicar(w.ops.concat([{ op: "lote", id: "previa", ops: x }])).instalacoes || {}).trechos);
var G = F.filter(function (M) { return !B[String(M.id)] && !C[String(M.id)]; }), H = F.filter(function (M) { return C[String(M.id)]; });
if (!G.length || !H.length) return D;
function I(M, N) { return Math.sqrt(Math.pow(M.x - N.x, 2) + Math.pow(M.y - N.y, 2) + Math.pow(M.z - N.z, 2)); }
function J(M, N, O) { var P = O.x - N.x, Q = O.y - N.y, R = O.z - N.z, S = P * P + Q * Q + R * R, T = S ? ((M.x - N.x) * P + (M.y - N.y) * Q + (M.z - N.z) * R) / S : 0; T = Math.max(0, Math.min(1, T)); return I(M, { x: N.x + P * T, y: N.y + Q * T, z: N.z + R * T }); }
function K(M, N) { var O = Infinity, P = 16, Q, R; for (Q = 0; Q <= P; Q++) { R = Q / P; O = Math.min(O, J({ x: M.p1.x + (M.p2.x - M.p1.x) * R, y: M.p1.y + (M.p2.y - M.p1.y) * R, z: M.p1.z + (M.p2.z - M.p1.z) * R }, N.p1, N.p2), J({ x: N.p1.x + (N.p2.x - N.p1.x) * R, y: N.p1.y + (N.p2.y - N.p1.y) * R, z: N.p1.z + (N.p2.z - N.p1.z) * R }, M.p1, M.p2)); } return O; }
function L(M) { return i(M.dn) / 2000; }
G.forEach(function (M) {
var N = H.filter(function (O) {
var P = [M.p1, M.p2].some(function (Q) { return [O.p1, O.p2].some(function (R) { return I(Q, R) <= 0.03; }) || (O.sistema === M.sistema && J(Q, O.p1, O.p2) <= 0.03); });
return !P && K(M, O) < L(M) + L(O) - 0.002;
});
if (!N.length) return;
D.push({ texto: "Tubo desenhado à mão " + M.id + " (" + (M.sistema || "") + "): o traçado novo passa por ele (" + N.slice(0, 3).map(function (O) { return O.id; }).join(", ") + "). Manter o seu: aplique como está (os dois ficam). Corrigir = substituir: apaga o tubo à mão e refaz a prévia.", elementos: [String(M.id)].concat(N.slice(0, 3).map(function (O) { return String(O.id); })),
acao: { tipo: "ops", ops: [{ op: "apagar", id: String(M.id) }], texto: "Substituir: apagar o tubo à mão " + M.id + " e traçar de novo" }, manual: String(M.id) });
});
return D;
},
_jaLigado: function (w, x, y) {
var z = b("HidJaLigado"), A = b("HidKit"); if (!z && typeof require === "function") { try { z = require("./hidjaligado.js"); } catch (F) { z = null; } }
if (!z || !A) return null;
var B = {};
A.achatar(d(w.ops)).forEach(function (F) {
if (!F || F.id == null || F.ambParte === "reaproveitada" || F.op === "apagar") return;
if (F.kit != null || F.amb != null || F.rede != null || F.bar != null || F.predio != null) { B[String(F.id)] = 1; if (F.novoId != null) B[String(F.novoId)] = 1; }
});
if (y) [y.manter, y.conta].forEach(function (F) { Object.keys(F || {}).forEach(function (G) { delete B[G]; }); });
var C = z.analisar({ estado: x, avaliarFam: w.avaliarFam, gerados: B }); C.corrigir = z.corrigir;
var D = {}; A.achatar(d(w.ops)).forEach(function (F) { if (F && F.bar != null && F.op !== "apagar") [F.id, F.novoId].forEach(function (G) { if (G != null) D[String(G)] = 1; }); });
var E = z.agua ? z.agua({ estado: x, avaliarFam: w.avaliarFam, gerados: B, barrilete: D }) : { aparelhos: {}, tubos: {} }; C.agua = E.aparelhos; C.aguaTubos = E.tubos;
if (y && Object.keys(y.manter || {}).length) C.quase = d(C.quase).filter(function (F) { return !d(F.cadeia).some(function (G) { return y.conta[String(G.t.id)]; }); });
return C;
},
_unirAlinhados: function (w, x) {
var y = b("HidEncaixe"), z = b("BimEdit"), A = a.BimInst; if (!y && typeof require === "function") { try { y = require("./hidencaixe.js"); } catch (B) { y = null; } }
if (!y || !y.fundirAlinhados || !z || !A) return 0;
return y.fundirAlinhados(x, A.rede(z.aplicar(w.ops.concat([{ op: "lote", id: "previa-unir", ops: x }])), w.avaliarFam).conexoes).length;
},
_igualarDn: function (w, x) {
var y = b("HidDnCoerente"); if (!y || !w) return null;
try { return q._semAlim(y.passada(x, function (z) { return q._entradaCalculo(w, z); }, { existentes: ["trechos", "acessorios", "pecas"].reduce(function (z, A) { return z.concat(d(w.estado && w.estado.instalacoes && w.estado.instalacoes[A]).map(function (B) { return B.id; })); }, []),
dnExistente: d(w.estado && w.estado.instalacoes && w.estado.instalacoes.trechos).reduce(function (z, A) { z[String(A.id)] = A.dn; return z; }, {}) })); }
catch (z) { return { ok: false, motivo: "Não consegui igualar o DN do desenho ao calculado (" + (z && z.message ? z.message : z) + ").", alterados: [] }; }
},
_semAlim: function (w) {
var x = b("HidCalcUI");
if (w && w.ok && w.afMotivo && x && x.semAlimentacaoUltima && x.semAlimentacaoUltima()) w.afMotivo = "sem caixa d'água nem rede pública informada";
return w;
},
_entradaCalculo: function (w, x) {
var y = b("BimEdit"), z = b("HidKit"), A = d(w.ops).concat([{ op: "lote", id: "previa-dn", ops: x }]), B = y.aplicar(A), C = b("HidCalcUI"), D = null;
if (C && C.entradaDoEstado) { try { D = C.entradaDoEstado(B, A); } catch (F) { D = null; } }
if (D) return D;
D = { modelo: { estado: z.paraCalculo(B, A), estadoBruto: B, avaliarFam: w.avaliarFam }, opcoes: { travados: z.travados(A) }, cobertura: { cota: 3.2, usoLaje: false } };
var E = z.aparelhosForcados(A); if (Object.keys(E).length) D.aparelhos = E;
return D;
},
_HMi: function () { var w = b("HidMistura"); if (!w && typeof require === "function") { try { w = require("./hidmistura.js"); } catch (x) { w = null; } } return w; },
_pzPostos: function (w) {
var x = w && w.estado || {}, y = x.instalacoes || {}, z = {}, A = [];
[x.familias, y.acessorios, y.trechos, y.pecas].forEach(function (B) { d(B).forEach(function (C) { var D = String(C && C.id); if (/^pz\d+-/.test(D) && !z[D]) { z[D] = 1; A.push(D); } }); });
return A;
},
planejar: function (w) {
var x = w && w._respostas, y = q._ctx(), z = b("BimEdit"), A = x && x.caixa === "subir" ? x.caixaOp : null, B = w, C, D = y && z ? q._pzPostos(y) : [], E = [];
if (D.length) E = D.map(function (J) { return { op: "apagar", id: J }; });
if (A) E.push(A);
if (E.length && y && z) {
B = {}; for (C in w) if (Object.prototype.hasOwnProperty.call(w, C)) B[C] = w[C];
if (D.length && !A) B._umaSaida = true;
var F = y.ops.concat([{ op: "lote", id: "previa-caixa", origem: "hidkit", ops: E }]);
B._ctxBase = { b: y.b, estado: z.aplicar(F), ops: F, nOps: y.nOps, avaliarFam: y.avaliarFam };
} else { A = null; E = []; if (x && x.umaSaida) { B = {}; for (C in w) if (Object.prototype.hasOwnProperty.call(w, C)) B[C] = w[C]; B._umaSaida = true; } }
function G(J) {
if (!J || !J.ok) return J;
if (D.length && !q.K0(J.ops).some(function (K) { return K.op === "apagar" && /^bar-/.test(String(K.id)); })) { if (!A) return q._planejarM(w); E = [A]; D = []; }
if (E.length) J.ops = JSON.parse(JSON.stringify(E)).concat(J.ops);
if (A) { J.avisos.unshift({ texto: "Subi a caixa d'água " + A.id + " " + q._m2(x.caixaSubiu) + " m, como você confirmou: o fundo dela fica a " + q._m2(A.y) + " m.", elementos: [String(A.id)], acao: null, corrigido: true }); }
J.pergunta = q._perguntaCaixa(J, B && B._ctxBase || y);
if (J.pergunta && (x && x.caixa === "nao" || D.length && !A)) q._semSubir(J, y);
if (D.length && !(J.semSubir && /^(pressurizador|conjunto)$/.test(J.semSubir.modo))) J.avisos.unshift({ texto: J.pergunta ? "O pressurizador que estava no projeto não coube na rede nova e saiu desta prévia." : "Tirei o pressurizador: a rede nova atende a pressão sem ele.", elementos: [], acao: null, corrigido: !J.pergunta });
return J;
}
var H = q._planejarM(B);
if (H && H.passos) { var I = H.concluir; H.concluir = function () { return G(I()); }; return H; }
return G(H);
},
_m2: function (w) { return i(w).toFixed(2).replace(".", ","); },
_nomePonto: function (w, x) {
var y = b("HidKit"), z = null; try { z = x.pos && y ? y._int.ambienteDe(w.estado, x.pos) : null; } catch (A) { z = null; }
return String(x.aparelho || "ponto").replace(/_/g, " ") + (z && z.nome ? " (" + z.nome + ")" : "");
},
_perguntaCaixa: function (w, x) {
var y = d(w && w.pendencias).filter(function (K) { return K.chave === "bar.pressao_baixa"; })[0]; if (!y || !x) return null;
var z = d(y.acao && y.acao.ops).filter(function (K) { return K && K.op === "instancia" && K.y != null; })[0], A = String(d(y.elementos)[0]);
var B = d(x.estado.familias).filter(function (K) { return String(K.id) === A; })[0], C = null;
if (!B) { d(w.ops).forEach(function (K) { if (K && K.op === "familia" && String(K.id) === A) C = K; }); B = C; }
var D = d(w.pressaoMedida && w.pressaoMedida.pontos).filter(function (K) { return K.faixa === "baixa"; }).map(function (K) { return { id: K.famInst, nome: q._nomePonto(x, K), p: K.pdin, min: K.pmin }; });
if (!B) return null;
var E = i(B.inst && B.inst.y != null ? B.inst.y : B.y), F = z ? i(z.y) : null, G = b("HidBarrilete"), H = G && G._int && G._int.CHAVE_COTA_MAX, I = H && B.inst ? i(B.inst[H]) : 0;
var J = null; if (F != null) { if (C) { J = JSON.parse(JSON.stringify(C)); J.y = F; } else J = { op: "instancia", id: A, y: F }; }
return { caixa: A, subir: F != null ? F - E : null, y: F, op: J, fracos: D, teto: I > 0 && F != null && F > I + 0.001 ? I : null, motivo: null };
},
_semSubir: function (w, x) {
var y = b("HidSemSubir"), z = w.pergunta, A = b("BimEdit"), B = null, C = {}, D = {}; if (!y || !z || !A) return false;
d(w.pressaoMedida && w.pressaoMedida.pontos).forEach(function (L) { if (L.pmin != null) C[String(L.famInst)] = { kpa: L.pmin, fonte: L.fontePmin }; D[String(L.famInst)] = q._nomePonto(x, L); });
try { B = y.resolver({ ops: w.ops, minimos: C, nomes: D, entrada: function (L) { return q._entradaCalculo(x, L); } }); } catch (L) { B = { ok: false, motivo: "o cálculo falhou (" + (L && L.message ? L.message : L) + ")" }; }
if (!B.ok) { z.motivo = B.motivo; return false; }
var E = {}, F = 0; d(x.estado.instalacoes && x.estado.instalacoes.trechos).forEach(function (L) { E[String(L.id)] = 1; });
var G = {}; q.K0(w.ops).forEach(function (L) { if (L.op === "apagar") G[String(L.id)] = 1; }); B.mudancas.forEach(function (L) { if (E[L.id] && !G[L.id]) F++; });
w.ops = B.ops; w.semSubir = { modo: B.modo, mudancas: B.mudancas, custo: B.custo, elementos: B.elementos };
w.pendencias = w.pendencias.filter(function (L) { return L.chave !== "bar.pressao_baixa"; }); w.pergunta = null;
w.avisos.unshift({ texto: B.texto + (F ? " " + F + (F === 1 ? " desses tubos já estava" : " desses tubos já estavam") + " no desenho." : "") + (B.custo ? " Custo: " + String(B.custo).split(" em SINAPI")[0] + (/sem preço/.test(B.custo) ? ", fora a base de concreto e o ponto de força" : "") + "." : ""), elementos: d(B.elementos), acao: null, corrigido: true, topo: true });
try { var H = q._resumo(x, w.ops); ["tubos", "metros", "conexoes", "dns", "ids", "trechos"].forEach(function (L) { if (H[L] != null && w.resumo[L] != null) w.resumo[L] = H[L]; }); } catch (L) {}
try { var I = b("HidPressaoCores"), J = A.aplicar(x.ops.concat([{ op: "lote", id: "previa-pressao", ops: w.ops }])); if (I && w.pressaoMedida) { var K = I.mapa(B.resultado.sistemas.agua_fria, J, x.avaliarFam); w.pressaoMedida.pontos = K.pontos; w.pressaoMedida.cores = K.cores; w.pressaoMedida.contagem = K.contagem; w.pressaoMedida.sugestoes = []; } } catch (L) {}
return true;
},
K0: function (w) { var x = b("HidKit"); return x && x.achatar ? x.achatar(w) : d(w); },
responderCaixa: function (w) {
var x = q._plano, y = q._ctx(), z = x && x.pergunta; if (!x || !x.ok || !z || !y || q._tracando) return false;
var A = (x.replano && x.replano.respostas) || { por: {}, perguntou: true };
if (w === "subir") {
if (!z.op) return false;
A.caixa = "subir"; A.caixaSubiu = i(A.caixaSubiu) * (A.caixaOp && String(A.caixaOp.id) === String(z.op.id) ? 1 : 0) + i(z.subir); A.caixaOp = z.op;
q._previa(null); q.tracarAuto({ uids: q._planoUids || [], todos: true, criarFaltantes: true, doZero: !!x.doZero, titulo: x.titulo, comBarra: true, _respostas: A }); return true;
}
A.caixa = "nao"; if (x.replano) x.replano.respostas = A;
f("Procurando uma solução sem subir a caixa d'água…");
var B = q._semSubir(x, y);
if (!B && !A.umaSaida && q.K0(x.ops).some(function (C) { return C.op === "instancia" && C.inst && Number(C.inst.Ad_saida2) > 0; })) {
A.umaSaida = true; q._previa(null); q.tracarAuto({ uids: q._planoUids || [], todos: true, criarFaltantes: true, doZero: !!x.doZero, titulo: x.titulo, comBarra: true, _respostas: A }); return true;
}
q._previa(x.ops); q._cardMostrar(x);
f(B ? x.avisos[0].texto + " Enter aplica." : "Não achei solução sem subir a caixa: " + z.motivo); return B;
},
_planejarM: function (w) {
var x = (w && w._ctxBase) || q._ctx(), y = q._HMi(), z = b("BimEdit"), A = null, B = {}, C;
if (x && y && z) { try { A = y.desfeito(x.ops, x.estado, null); } catch (H) { A = null; } }
if (!A || !A.pontos.length) return q._planejarZ(w);
for (C in (w || {})) if (Object.prototype.hasOwnProperty.call(w, C)) B[C] = w[C];
var D = x.ops.concat([{ op: "lote", id: "previa-misturador", origem: "hidkit", ops: A.ops }]);
B._ctxZero = { b: x.b, estado: z.aplicar(D), ops: D, nOps: x.nOps, avaliarFam: x.avaliarFam }; B._mistFora = A;
function E(H) {
if (!H || !H.ok) return H;
if (H.soAcerto) return q._planejarZ(w);
H.ops = A.ops.concat(H.ops); if (H.fora) H.fora = q._mudaFora(x, H.ops, d(H.escopo && H.escopo.aparelhos)); return H;
}
var F = q._planejarZ(B);
if (F && F.passos) { var G = F.concluir; F.concluir = function () { return E(G()); }; return F; }
return E(F);
},
_misturar: function (w, x, y, z, A, B) {
var C = q._HMi(), D = b("BimEdit"), E = b("HidKit"), F = [], G = {}, H, I, J; if (!C || !D) return F;
function K() { var N = w.ops.concat([{ op: "lote", id: "previa-mist", origem: "hidkit", ops: x.concat(F) }]); return { estado: D.aplicar(N), avaliarFam: w.avaliarFam, ops: N }; }
H = d(y.aparelhos).map(String).concat(z ? z.pontos : []);
I = C.montarTodos(K(), { escopo: H, preferidos: z && z.preferidos }); F = F.concat(I.ops);
if (I.montados.length) A.push({ texto: "Misturador: " + I.montados.length + " ponto(s) com água fria e água quente (" + I.montados.map(function (N) { return N.famInst; }).join(", ") + "): água quente à esquerda, fria à direita e um tubo só de água misturada até o ponto" + (I.curvas ? ", com " + I.curvas + " curva(s) de transposição" : "") + ".", elementos: I.montados.map(function (N) { return N.id; }) });
d(I.avisos).forEach(function (N) { A.push({ texto: N.texto, elementos: d(N.elementos) }); });
d(I.recusas).forEach(function (N) { B.push({ chave: "ta.misturador", texto: "Misturador de " + N.famInst + " não montado: " + N.motivo, elementos: [N.famInst] }); });
if (z) { var L = {}, M = K().estado; I.montados.forEach(function (N) { L[N.famInst] = 1; }); d(I.recusas).forEach(function (N) { L[N.famInst] = 1; });
z.pontos.forEach(function (N) { if (L[N] || !d(M.familias).some(function (O) { return String(O.id) === N; })) return; B.push({ chave: "ta.misturador", texto: "O misturador de " + N + " saiu: a água fria ou a quente não chega mais nele. Trace o cômodo dele de novo.", elementos: [N] }); }); }
E.achatar(x.concat(F)).forEach(function (N) { if (N && N.op === "trecho" && N.id != null && (N.sistema === "agua_fria" || N.sistema === "agua_quente")) G[String(N.id)] = 1; });
J = C.cruzarTodos(K(), { escopo: Object.keys(G) }); F = F.concat(J.ops);
d(J.textos).forEach(function (N) { A.push({ texto: "Transposição: " + N + ".", elementos: [] }); });
d(J.recusas).forEach(function (N) { B.push({ chave: "ta.transposicao", texto: "Os tubos " + N.a + " e " + N.b + " se topam e não coube a transposição: " + N.motivo, elementos: [N.a, N.b] }); });
return F;
},
_planejarZ: function (w) {
if (!w || !w.doZero) return q._planejar0(w);
var x = w._ctxZero || w._ctxBase || q._ctx(), y = b("HidLimpar"), z = b("BimEdit"), A = b("HidKit"), B = {}, C; if (!x || !y || !z || !A) return q._planejar0(w);
for (C in w) if (Object.prototype.hasOwnProperty.call(w, C)) B[C] = w[C]; B.refazerEditados = true;
var D = w.uids != null ? w.uids : q._sel(x), E = q.escopo(x, D), F = null;
if (!E.erro && E.tipo !== "todos") {
F = {}; E.ambientes.forEach(function (N) { F[N] = 1; });
var G = false; E.aparelhos.forEach(function (N) { var O = d(x.estado.familias).filter(function (Q) { return String(Q.id) === N; })[0], P = O && A._int.ambienteDe(x.estado, O); if (P) F[String(P.id)] = 1; else G = true; });
F = Object.keys(F);
if (G || !F.length) {
var H = q._planejar0(B); if (H && H.ok) H.avisos.unshift({ texto: "Refazer do zero vale por ambiente: este aparelho está fora de um. Saiu só o traçado do próprio cômodo; desenhe o ambiente ou trace o projeto todo.", elementos: [] });
return H;
}
B.uids = F.map(function (N) { return "edit:" + N; });
}
var I = y.limpar({ estado: x.estado, ops: x.ops, avaliarFam: x.avaliarFam, ambientes: F || [] });
if (!I.vazio) {
var J = x.ops.concat([{ op: "lote", id: "previa-zero", origem: "hidkit", ops: I.ops }]);
B._ctxZero = { b: x.b, estado: z.aplicar(J), ops: J, nOps: x.nOps, avaliarFam: x.avaliarFam };
}
function K(N) { if (N && N.ok) { N.ops = I.ops.concat(N.ops); N.zero = I.resumo; } return N; }
var L = q._planejar0(B);
if (L && L.passos) { var M = L.concluir; L.concluir = function () { return K(M()); }; return L; }
return K(L);
},
CHAVE_ZERO: "orcapro_hid_tracar_do_zero", ID_ZERO: "tracar-zero",
tracarDoZero: function () { try { return !!a.localStorage && a.localStorage.getItem(q.CHAVE_ZERO) === "1"; } catch (w) { return false; } },
ligarDoZero: function (w) {
w = !!w; try { a.localStorage.setItem(q.CHAVE_ZERO, w ? "1" : "0"); } catch (x) {}
try { if (a.BimRibbon && a.BimRibbon.setAtivo) a.BimRibbon.setAtivo(q.ID_ZERO, w); } catch (x) {}
f(w ? "Refazer do zero ligado: o próximo Traçar tira os tubos que existem e calcula tudo de novo. Louças e metais ficam." : "Refazer do zero desligado: o Traçar aproveita o que já existe.");
return w;
},
_planejar0: function (w) {
w = w || {};
var x = b("HidKit"), y = b("HidAmbiente"), z = b("BimEdit"), A = b("BimInst"), B = w._ctxZero || w._ctxBase || q._ctx();
if (!x || !y || !z || !A || !B) return { ok: false, erro: "Os motores do projeto inteligente não carregaram (HidKit, HidAmbiente, BimEdit)." };
var C = w.uids != null ? w.uids : q._sel(B);
var D = q.escopo(B, C), E = q._piscinas(B, C);
if (D.erro && !E.length) return { ok: false, erro: D.erro, escopo: D };
if (D.erro) D = { tipo: "piscina", aparelhos: [], ambientes: [], erro: null };
var F = B.estado, G = {}; d(F.familias).forEach(function (Pa) { G[String(Pa.id)] = Pa; });
var H = q.parametros(); if (w.opcaoRota != null) H.opcaoRota = w.opcaoRota;
if (w._tentativa) { var I = {}; Object.keys(H).forEach(function (Pa) { I[Pa] = H[Pa]; }); Object.keys(w._tentativa).forEach(function (Pa) { I[Pa] = w._tentativa[Pa]; }); H = I; }
var J = w.rapido != null ? !!w.rapido : q._temDestinosUsuario(B);
if (J) { H.rapido = true; H.maxEstados = 60000; }
var K = [], L = [], M = [];
var N = b("HidBarrilete"); if (!N && typeof require === "function") { try { N = require("./hidbarrilete.js"); } catch (Pa) { N = null; } }
var O = q._anteriores(B, D.aparelhos, w);
["manter", "conta", "naRede", "esperas", "restaura", "ventMantida", "inteiro", "porComodo", "vizinhos"].forEach(function (Pa) { O[Pa] = O[Pa] || {}; }); O.travas = d(O.travas); O.apsVizinhos = d(O.apsVizinhos); O.foraDaRede = d(O.foraDaRede);
if (N && !O.inteiro.bar) N.anteriores(x.achatar(B.ops)).forEach(function (Pa) { M.push({ op: "apagar", id: Pa }); });
var P = d(F.instalacoes && F.instalacoes.trechos).filter(function (Pa) { return Pa && (Pa.ventPrimario || /^vprim-/.test(String(Pa.id))); });
P = P.filter(function (Pa) { return !O.manter[String(Pa.id)]; });
P.forEach(function (Pa) { M.push({ op: "apagar", id: Pa.id }); d(F.instalacoes.pecas).forEach(function (Qa) { if (String(Qa.id) === String(Pa.id) + "-terminal") M.push({ op: "apagar", id: Qa.id }); }); });
if (d(F.ambientes).some(function (Pa) { return Pa && Pa.calc && d(Pa.calc.contorno).length >= 3; }))
D.aparelhos.forEach(function (Pa) { var Qa = G[Pa]; if (Qa && !x._int.ambienteDe(F, Qa)) K.push({ texto: "O " + q._nomeAp(Qa) + " está fora de um ambiente: liguei com os aparelhos vizinhos à vista. Desenhe o ambiente (Arquitetura › Ambiente) para garantir o cômodo.", elementos: [Pa] }); });
var Q = y.duplicados ? y.duplicados(q._aparelhosDe(B)) : [], R = {};
Q.forEach(function (Pa) { R[Pa.id] = Pa; });
if (Q.length) D.aparelhos = D.aparelhos.filter(function (Pa) { return !R[Pa]; });
Q.forEach(function (Pa) { K.push({ texto: "Aparelho duplicado: o " + q._nomeAp(G[Pa.id]) + " está em cima do " + Pa.de + " (posto duas vezes). Ficou fora do traçado.", elementos: [Pa.id, Pa.de], acao: { tipo: "remover", id: Pa.id, texto: "Remover a duplicada (" + Pa.id + ")" } }); });
O.ops.forEach(function (Pa) { M.push(Pa); });
O.avisos.forEach(function (Pa) { K.push(Pa); });
if (Object.keys(O.manter).length) H.manter = O.manter;
if (Object.keys(O.ventMantida).length) H.ventMantida = O.ventMantida;
O.travas.forEach(function (Pa) { q._avisoTrava(Pa, K, L); });
Object.keys(O.inteiro).forEach(function (Pa) {
K.push({ texto: "Mantive " + { rede: "a rede externa de esgoto", bar: "o barrilete", aq: "a água quente" }[Pa] + ", que você ajustou à mão (" + O.inteiro[Pa].slice(0, 4).join(", ") + (O.inteiro[Pa].length > 4 ? " e mais " + (O.inteiro[Pa].length - 4) : "") + ").", elementos: O.inteiro[Pa].slice(), acao: q._acaoRefazer() });
});
var S = q._jaLigado(B, F, O), T = {}, U = {}, V = [];
if (S) {
var W = [];
var X = {}, Y = function (Pa) {
if (D.tipo === "todos" || D.aparelhos.indexOf(String(Pa)) >= 0) return true;
var Qa = G[Pa] || d(F.instalacoes && F.instalacoes.pecas).filter(function (Sa) { return String(Sa.id) === String(Pa); })[0], Ra = Qa && x._int.ambienteDe(F, Qa);
return Ra ? !!X[String(Ra.id)] : !G[Pa] || /ralo|sifonad/.test(String(G[Pa].famId));
};
D.aparelhos.forEach(function (Pa) { var Qa = G[Pa] && x._int.ambienteDe(F, G[Pa]); if (Qa) X[String(Qa.id)] = 1; });
S.quase.forEach(function (Pa) {
if (!Y(Pa.aparelho)) return;
var Qa = S.corrigir(Pa);
if (Qa.length) { Qa.forEach(function (Ra) { V.push(Ra); }); W.push(Pa); return; }
L.push({ chave: "ligado.cota", texto: "O ramal de esgoto de " + Pa.aparelho + " (" + Pa.cadeia.map(function (Ra) { return Ra.t.id; }).join(", ") + ") " + (Pa.ligado ? "tem trecho subindo no sentido da água" : "não encosta na boca da caixa " + Pa.caixa) + " e não consegui acertar a cota sozinho: outro ramal entra nele ou a boca está mais alta. Ajuste a cota da ponta e trace de novo.", elementos: Pa.cadeia.map(function (Ra) { return String(Ra.t.id); }) });
});
if (W.length) {
var Z = {}; Object.keys(B).forEach(function (Pa) { Z[Pa] = B[Pa]; });
Z.ops = B.ops.concat([{ op: "lote", id: "acerto-cota", ops: V }]); Z.estado = z.aplicar(Z.ops);
B = Z; F = B.estado; S = q._jaLigado(B, F, O);
K.push({ texto: "Acertei a cota do esgoto que você desenhou: " + W.map(function (Pa) { return Pa.aparelho + (Pa.ligado ? " (havia trecho subindo no sentido da água)" : " (a ponta parava a " + Math.round(Math.abs(Pa.falta) * 100) + " cm da boca da caixa " + Pa.caixa + ")"); }).join("; ") + ". O caminho em planta é o seu.", elementos: [].concat.apply([], W.map(function (Pa) { return Pa.cadeia.map(function (Qa) { return String(Qa.t.id); }); })) });
}
D.aparelhos.forEach(function (Pa) { if (S.aparelhos[Pa]) T[Pa] = 1; });
Object.keys(S.sobe || {}).forEach(function (Pa) { var Qa = S.sobe[Pa].filter(function (Ra) { return S.aparelhos[Ra]; }); if (!(Qa.length ? Qa : S.sobe[Pa]).some(Y)) return; L.push({ chave: "ligado.cota", texto: "O tubo de esgoto " + Pa + ", que você desenhou, sobe no sentido da água. Ele recebe mais de um aparelho, por isso não mexi na cota: baixe a ponta de saída e trace de novo.", elementos: [Pa] }); });
var _ = {}; x.achatar(B.ops).forEach(function (Pa) { if (Pa && Pa.op === "familia" && Pa.kit != null && Pa.kitParte === "torneira") _[String(Pa.kit)] = String(Pa.id); });
D.aparelhos.forEach(function (Pa) { if (S.agua && (S.agua[Pa] || S.agua[_[Pa]])) U[Pa] = 1; });
H.esgotoLigado = S;
H.ralosLigados = S.pecas;
if (Object.keys(S.agua || {}).length) H.aguaLigada = S.agua;
var $ = d(F.instalacoes && F.instalacoes.acessorios).some(function (Pa) { return O.manter[String(Pa.id)]; }), aa = {}, ba = {}, ca = {}, da = {};
x.achatar(B.ops).forEach(function (Pa) { if (!Pa || Pa.id == null || Pa.op === "apagar") return; if (Pa.amb != null) da[String(Pa.id)] = String(Pa.amb); if (Pa.op === "acessorio" && Pa.novoId != null) da[String(Pa.novoId)] = da[String(Pa.trecho)] || (Pa.amb != null ? String(Pa.amb) : null); });
var ea = d(F.instalacoes && F.instalacoes.trechos).filter(function (Pa) { return O.manter[String(Pa.id)] && da[String(Pa.id)] && (S.aguaTubos || {})[String(Pa.id)]; });
var fa = function (Pa) { return [Pa.x, Pa.y, Pa.z].map(function (Qa) { return Math.round(Qa * 200); }).join("|"); };
ea.forEach(function (Pa) { ba[fa(Pa.p1)] = (ba[fa(Pa.p1)] || 0) + 1; ba[fa(Pa.p2)] = (ba[fa(Pa.p2)] || 0) + 1; var Qa = Math.abs(Pa.p1.x - Pa.p2.x) + Math.abs(Pa.p1.z - Pa.p2.z); var Ra = da[String(Pa.id)]; if (Math.abs(Pa.p1.y - Pa.p2.y) < 0.005 && (!ca[Ra] || Qa > ca[Ra].L)) ca[Ra] = { L: Qa, y: Pa.p1.y }; });
ea.forEach(function (Pa) { [Pa.p1, Pa.p2].forEach(function (Qa) { var Ra = da[String(Pa.id)], Sa = ca[Ra]; if (Sa && Math.abs(Qa.y - Sa.y) < 0.005 && ba[fa(Qa)] < 3) aa[fa(Qa)] = { id: String(Pa.id), amb: Ra, x: Qa.x, y: Qa.y, z: Qa.z, dn: Pa.dn, registro: $ }; }); });
if (Object.keys(aa).length) H.aguaNos = Object.keys(aa).map(function (Pa) { return aa[Pa]; });
var ga = {}; O.travas.forEach(function (Pa) { Pa.sistemas.forEach(function (Qa) { ga[Pa.amb + "|" + Qa.sistema] = 1; }); });
[["esgoto", "Esgoto", T], ["agua_fria", "Água fria", U]].forEach(function (Pa) {
var Qa = Object.keys(Pa[2]).filter(function (Ra) { return !O.travas.some(function (Sa) { return ga[Sa.amb + "|" + Pa[0]] && Sa.aparelhos.indexOf(Ra) >= 0; }); });
if (Qa.length) K.push({ texto: Pa[1] + " que você já desenhou e ligou: " + Qa.join(", ") + ". Mantive como está e tracei só o que faltava.", elementos: Qa });
});
}
var ha = x.kitsDoModelo(B.ops), ia = D.aparelhos.filter(function (Pa) { return !(ha[Pa] && ha[Pa].vivos.length); });
var ja = x.reconciliar({ estado: F, avaliarFam: B.avaliarFam, ops: B.ops, novos: ia, vizinhos: q._vizinhos(F), parametros: H }).filter(function (Pa) {
if (Pa.acao === "gerar") return ia.indexOf(Pa.famInst) >= 0;
if (Pa.acao === "atualizar" && D.aparelhos.indexOf(Pa.famInst) < 0) return false;
if (Pa.acao === "remover" && !(D.tipo === "todos" || O.aparelhosVelhos[Pa.famInst])) return false;
if (Pa.manual && !q._confirmarManual(w, "kit:" + Pa.famInst, "O kit hidráulico de " + Pa.famInst + " foi editado à mão e " + String(Pa.motivo).replace(/^o aparelho \S+ /, "o aparelho ") + ".\n\nRefazer o kit (a edição manual é substituída)?")) { K.push({ texto: "Kit de " + Pa.famInst + ": mantive a edição à mão (o aparelho mudou e o kit ficou como estava).", elementos: [Pa.famInst] }); return false; }
return true;
});
var ka = [], la = [];
ja.forEach(function (Pa) {
var Qa = {};
Pa.ops.forEach(function (Ra) { if (Ra.op === "apagar" && O.ids[String(Ra.id)]) return; if (T[Pa.famInst] && Ra.op !== "apagar" && Ra.sistema === "esgoto") return;
if (U[Pa.famInst] && Ra.op !== "apagar" && (Ra.sistema === "agua_fria" || (Ra.trecho != null && Qa[String(Ra.trecho)]))) { if (Ra.id != null) Qa[String(Ra.id)] = 1; if (Ra.novoId != null) Qa[String(Ra.novoId)] = 1; return; }
M.push(Ra); });
if (Pa.acao !== "remover") ka.push({ famInst: Pa.famInst, acao: Pa.acao, kit: Pa.kit || null });
if (Pa.kit && Pa.kit.raloExistente) la.push({ id: Pa.kit.raloExistente, papel: "ralo do box de " + Pa.famInst });
d(Pa.kit && Pa.kit.pendencias).forEach(function (Ra) { L.push({ texto: Ra.motivo || Ra.texto, elementos: [Pa.famInst] }); });
});
(x.desatualizados ? x.desatualizados(B.ops) : []).forEach(function (Pa) { K.push({ texto: Pa.texto, elementos: [Pa.famInst] }); });
ia.forEach(function (Pa) { if (!ja.some(function (Qa) { return Qa.famInst === Pa; })) K.push({ texto: "O " + q._nomeAp(G[Pa]) + " ficou sem kit (sem ponto de ligação reconhecido na família).", elementos: [Pa] }); });
var ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]), na = z.aplicar(ma), oa = {}, pa = [], qa = 1, ra = 0;
var sa = b("HidImplantacao"), ta = null;
var ua = D.aparelhos.filter(function (Pa) {
if (T[Pa]) return !!O.naRede[Pa]; if (!S || !Object.keys(S.pecas).length) return true;
var Qa = G[Pa]; if (!Qa) return true;
if (d(x._int.conectores(B.avaliarFam, Qa)).some(function (Sa) { return Sa.sistema === "esgoto"; })) return true;
var Ra = ja.filter(function (Sa) { return Sa.famInst === Pa && Sa.kit; })[0]; return !(Ra && Ra.kit.raloExistente && S.pecas[String(Ra.kit.raloExistente)]);
});
var va = Object.keys(O.vizinhos).length > 0;
if (va && ua.some(function (Pa) { return O.foraDaRede.indexOf(Pa) >= 0; })) { va = false; O.apsVizinhos.forEach(function (Pa) { if (G[Pa] && ua.indexOf(Pa) < 0) ua.push(Pa); }); }
var wa = {}, xa = d(na.hidRedes).filter(function (Pa) { return /^rede-auto/.test(String(Pa.id)) && (Pa.autoSig == null || (sa && sa.assinaturaLinha && Pa.autoSig === sa.assinaturaLinha(Pa.pontos))); });
var ya = xa.length === d(na.hidRedes).length;
if (va) { }
else if (!ua.length && xa.length && ya && !O.inteiro.rede && !(w && w.manterLinhaAuto)) {
xa.forEach(function (Pa) { M.push({ op: "apagar", id: Pa.id }); }); ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma);
} else if (xa.length && ya && D.aparelhos.length && !O.inteiro.rede && !(w && w.manterLinhaAuto)) {
var za = M.length;
xa.forEach(function (Pa) { var Qa = { op: "apagar", id: Pa.id }; M.push(Qa); wa[String(Pa.id)] = Qa; });
ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma);
var Aa = b("HidImplantacao"), Ba = Aa && Aa.redeProposta ? Aa.redeProposta(na, ua.map(function (Pa) { return G[Pa]; }).filter(Boolean), { raio: ((A.PECAS || {}).caixa_inspecao || {}).r || 0, parametros: H, baldrame: q.modoBaldrame, avaliarFam: B.avaliarFam }) : null;
if (Ba && Ba.op) ta = Ba;
if (!(Ba && Ba.op)) { M.length = za; ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma); }
}
var Ca = b("HidImplantacao"), Da = ta ? ta : Ca && Ca.redeProposta && ua.length && !va ? Ca.redeProposta(na, ua.map(function (Pa) { return G[Pa]; }).filter(Boolean), { raio: ((A.PECAS || {}).caixa_inspecao || {}).r || 0, parametros: H, baldrame: q.modoBaldrame, avaliarFam: B.avaliarFam }) : null;
if (Da && Da.op) {
if (wa[String(Da.op.id)]) { var Ea = M.indexOf(wa[String(Da.op.id)]); if (Ea >= 0) M.splice(Ea, 1); }
M.push(Da.op); ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma);
K.push({ texto: (Da.op.lateral ? "Rede proposta pela passagem lateral: " + Da.motivo + ". Cada ambiente liga numa caixa de inspeção sobre a linha e a rede segue caixa a caixa até a saída na rua."
: "Rede externa proposta: " + Da.motivo + ". As caixas de inspeção ficam na área externa e a rede liga caixa a caixa até a saída."), elementos: [Da.op.id] });
d(Da.linha && Da.linha.pendencias).forEach(function (Pa) { L.push({ texto: Pa.motivo, elementos: [Da.op.id] }); });
} else if (Da && Da.linha && Da.linha.semRecuo) d(Da.linha.pendencias).forEach(function (Pa) { L.push({ chave: Pa.chave, texto: Pa.motivo, elementos: [], acao: "rede" }); });
function Fa(Pa) {
var Qa = b("HidConflito"); if (!Qa && typeof require === "function") { try { Qa = require("./hidconflito.js"); } catch (Ta) { Qa = null; } }
if (!Qa || !Qa.entreTubos || !Pa || !Pa.ok || !d(Pa.ops).length) return [];
var Ra = {}; (function Ta(Ua) { d(Ua).forEach(function (Va) { if (!Va) return; if (Va.op === "lote") Ta(Va.ops); else if (Va.op === "trecho") Ra[String(Va.id)] = 1; }); })(Pa.ops);
var Sa = null; try { Sa = Qa.entreTubos(z.aplicar(ma.concat([{ op: "lote", id: "previa-desvio", ops: Pa.ops }])), { novos: Ra, avaliarFam: B.avaliarFam }); } catch (Ta) { Sa = null; }
return d(Sa).filter(function (Ta) { return !(Ra[String(Ta.a.id)] && Ra[String(Ta.b.id)]); }).map(function (Ta) { return String(Ra[String(Ta.a.id)] ? Ta.b.id : Ta.a.id); });
}
function Ga(Pa, Qa) {
var Ra = Fa(Pa); if (!Ra.length) return Pa;
var Sa = function (Za) { return d(Za.ops).filter(function (_a) { return _a && _a.op === "trecho"; }).length; }, Ta = d(Pa.pendencias).length, Ua = Pa, Va = Ra.length, Wa = Ra.length * 10 + Sa(Pa);
var Xa = {}; d(na.instalacoes && na.instalacoes.trechos).forEach(function (Za) { if (Za.sistema === "esgoto") Xa[String(Za.id)] = 1; });
var Ya = [{ desviarTubos: d(H.desviarTubos).concat(Ra) }];
if (Ra.some(function (Za) { return Xa[Za]; })) Ya = [0.1, 0.15, 0.2].map(function (Za) { return { cobrimento: i(H.cobrimento || 0.02) + Za }; }).concat(Ya);
Ya.forEach(function (Za) {
if (!Va) return;
var _a = {}; Object.keys(H).forEach(function (cb) { _a[cb] = H[cb]; }); Object.keys(Za).forEach(function (cb) { _a[cb] = Za[cb]; });
var $a = null; try { $a = y.ligar({ estado: na, avaliarFam: B.avaliarFam, ops: ma, famInst: Qa, parametros: _a }); } catch (cb) { $a = null; }
if (!$a || !$a.ok || d($a.pendencias).length > Ta) return;
var ab = Fa($a).length, bb = ab * 10 + Sa($a); if (ab >= Ra.length || bb >= Wa) return;
Ua = $a; Va = ab; Wa = bb;
});
return Ua;
}
function Ha(Pa) {
var Qa = b("HidRota"); if (!Qa && typeof require === "function") { try { Qa = require("./hidrota.js"); } catch (Ua) { Qa = null; } }
var Ra = [], Sa = {}; if (!Qa || !Qa._int || !Pa || !Pa.ok) return [];
(function Ua(Va) { d(Va).forEach(function (Wa) { if (!Wa) return; if (Wa.op === "lote") Ua(Wa.ops); else if (Wa.op === "trecho" && Wa.p1 && Wa.p2 && /^agua/.test(String(Wa.sistema))) Ra.push(Wa); }); })(Pa.ops);
var Ta = {}; Ra.forEach(function (Ua) { Ta[String(Ua.id)] = 1; });
d(na.instalacoes && na.instalacoes.trechos).forEach(function (Ua) {
if (!Ua || !Ua.p1 || !Ua.p2 || Ua.sistema !== "esgoto" || Ta[String(Ua.id)] || String(Ua.id).indexOf(String(Pa.ambiente && Pa.ambiente.id) + "-") === 0) return;
if (Ra.some(function (Va) { return Qa._int.segSeg3(Va.p1, Va.p2, Ua.p1, Ua.p2) - i(Va.dn) / 2000 - i(Ua.dn) / 2000 < 0.03 - 1e-6; })) Sa[String(Ua.id)] = 1;
});
return Object.keys(Sa);
}
function Ia(Pa, Qa) {
var Ra = Ha(Pa); if (!Ra.length) return Pa;
var Sa = function (Va) { return d(Va.ops).filter(function (Wa) { return Wa && Wa.op === "trecho"; }).length; }, Ta = {}; Object.keys(H).forEach(function (Va) { Ta[Va] = H[Va]; }); Ta.desviarTubos = d(H.desviarTubos).concat(Ra);
var Ua = null; try { Ua = y.ligar({ estado: na, avaliarFam: B.avaliarFam, ops: ma, famInst: Qa, parametros: Ta }); } catch (Va) { Ua = null; }
if (!Ua || !Ua.ok || d(Ua.pendencias).length > d(Pa.pendencias).length || Sa(Ua) > Sa(Pa) + 4) return Pa;
return Ha(Ua).length < Ra.length && Fa(Ua).length <= Fa(Pa).length ? Ua : Pa;
}
function Ja(Pa) {
var Qa = y.membros(na, B.avaliarFam, ma, Pa, null); if (!Qa || oa[Qa.id]) return; oa[Qa.id] = 1;
if (O.mantidos[Qa.id] || d(Qa.fams).some(function (Sa) { return O.mantidosAp[String(Sa.id)]; })) return;
var Ra = y.ligar({ estado: na, avaliarFam: B.avaliarFam, ops: ma, famInst: Pa, parametros: H });
Ra = Ia(Ga(Ra, Pa), Pa);
Ra._seed = Pa;
pa.push(Ra);
if (Ra.rota) { qa = Math.max(qa, Ra.rota.opcoes || 1); ra = Math.max(ra, Ra.rota.indice || 0); }
if (Ra.caixaSifonada && Ra.caixaSifonada.existente) la.push({ id: Ra.caixaSifonada.id, papel: "caixa sifonada do ambiente " + Ra.ambiente.id });
Ra._pend = Ra.pendencias.map(function (Sa) { var Ta = { chave: Sa.chave, texto: q._textoPend(Sa), elementos: d(Sa.elementos) }; L.push(Ta); return Ta; });
if (!Ra.ok && Ra.ops.length) { K.push({ texto: "Ambiente " + (Ra.ambiente ? Ra.ambiente.id : Pa) + ": o traçado não fechou — o cômodo ficou como estava (as esperas dos aparelhos continuam); veja a pendência.", elementos: d(Ra.ambiente && Ra.ambiente.aparelhos).slice(0, 1) }); return; }
if (Ra.ops.length) { q._marcar(Ra); Ra.ops.forEach(function (Sa) { M.push(Sa); }); ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma); }
}
var Ka = [];
function La() {
if (!N) return;
function Pa(kb) { var lb = {}; d(kb).forEach(function (mb) { if (!mb) return; if (mb.id != null) lb[String(mb.id)] = 1; if (mb.novoId != null) lb[String(mb.novoId)] = 1; }); return lb; }
function Qa(kb, lb) { var mb = false; (function nb(ob) { if (mb || ob == null) return; if (typeof ob === "string") { if (lb[ob]) mb = true; return; } if (typeof ob === "object") Object.keys(ob).forEach(function (pb) { if (pb !== "id") nb(ob[pb]); }); })(kb); return mb; }
function Ra(kb) { var lb = B.ops.concat([{ op: "lote", id: "previa", ops: kb.slice() }]); try { return N.montar({ estado: z.aplicar(lb), avaliarFam: B.avaliarFam, ops: lb, parametros: H, pressao: false, oferta: false, programa: q._programa(), umaSaida: !!w._umaSaida }); } catch (mb) { return null; } }
var Sa = Ra(M), Ta = d(Sa && Sa.reservas); if (!Ta.length) return;
var Ua = [];
pa.forEach(function (kb) {
if (!kb || !kb.ok || kb._seed == null || !d(kb.ops).length) return;
var lb = Pa(kb.ops), mb = Ta.filter(function (nb) { return d(nb.ramais).some(function (ob) { return lb[String(ob)]; }); });
if (mb.length) Ua.push({ R: kb, rv: mb });
});
if (!Ua.length) return;
var Va = M.slice(), Wa = [];
for (var Xa = 0; Xa < Ua.length; Xa++) {
var Ya = Ua[Xa].R, Za = Pa(Ya.ops);
var _a = Pa(Va.filter(function (kb) { return Ya.ops.indexOf(kb) < 0; })), $a = {};
Object.keys(Za).forEach(function (kb) { if (!_a[kb]) $a[kb] = 1; });
if (Va.some(function (kb) { return Ya.ops.indexOf(kb) < 0 && Qa(kb, $a); })) return;
var ab = Va.indexOf(Ya.ops[0]), bb = Va.filter(function (kb) { return Ya.ops.indexOf(kb) < 0; });
var cb = {}; Object.keys(H).forEach(function (kb) { cb[kb] = H[kb]; }); cb.reservasBarrilete = Ta;
var db = B.ops.concat([{ op: "lote", id: "previa", ops: bb }]), eb = null;
try { eb = y.ligar({ estado: z.aplicar(db), avaliarFam: B.avaliarFam, ops: db, famInst: Ya._seed, parametros: cb }); } catch (kb) { return; }
if (!eb || !eb.ok || !eb.ops.length || d(eb.pendencias).length > d(Ya.pendencias).length) return;
eb._seed = Ya._seed; q._marcar(eb);
Va = bb; Array.prototype.splice.apply(Va, [ab < 0 ? Va.length : Math.min(ab, Va.length), 0].concat(eb.ops));
Wa.push(eb);
}
var fb = Ra(Va); if (!fb) return;
function gb(kb, lb) {
var mb = {}; d(lb.ops).forEach(function (nb) { if (nb && nb.id != null) mb[String(nb.id)] = nb; if (nb && nb.novoId != null) mb[String(nb.novoId)] = nb; });
return d(kb).filter(function (nb) { return mb[String(nb)]; }).map(function (nb) { var ob = mb[String(nb)]; return (ob.valvula || ob.kitParte === "valvula" || /-afb$/.test(String(nb))) ? "valvula" : "consumo"; });
}
function hb(kb, lb) { return kb.some(function (mb) { return lb.filter(function (nb) { return nb === mb; }).length < kb.filter(function (nb) { return nb === mb; }).length; }); }
var ib = {}; Ua.forEach(function (kb) { Object.keys(Pa(kb.R.ops)).forEach(function (lb) { ib[lb] = 1; }); });
var jb = d(Sa.esperasLigadas).some(function (kb) { return !ib[String(kb)] && d(fb.esperasLigadas).indexOf(kb) < 0; })
|| Ua.some(function (kb, lb) { return hb(gb(Sa.esperasLigadas, kb.R), gb(fb.esperasLigadas, Wa[lb])); });
if (!(fb.ligadas > Sa.ligadas) || jb) return;
M.length = 0; Va.forEach(function (kb) { M.push(kb); });
ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma);
Ua.forEach(function (kb, lb) {
pa[pa.indexOf(kb.R)] = Wa[lb];
L = L.filter(function (nb) { return d(kb.R._pend).indexOf(nb) < 0; });
Wa[lb]._pend = Wa[lb].pendencias.map(function (nb) { var ob = { chave: nb.chave, texto: q._textoPend(nb), elementos: d(nb.elementos) }; L.push(ob); return ob; });
var mb = kb.rv.filter(function (nb) { return d(fb.esperasLigadas).indexOf(nb.espera) >= 0 && d(Sa.esperasLigadas).indexOf(nb.espera) < 0; });
if (mb.length) Ka.push({ amb: Wa[lb].ambiente ? Wa[lb].ambiente.id : kb.R._seed, ganhas: mb });
});
}
function Ma(Pa) {
var Qa = D.aparelhos.slice(Pa), Ra = {}, Sa = [], Ta = {}, Ua = {};
Qa.forEach(function (Xa) {
var Ya = y.membros(na, B.avaliarFam, ma, Xa, null); if (!Ya) { Ra[Xa] = 1; return; } if (oa[Ya.id]) return; oa[Ya.id] = 1;
var Za = d(O.porComodo[Ya.id]); d(Ya.fams).forEach(function (_a) { Ra[String(_a.id)] = 1; });
Za.forEach(function (_a) { Ta[_a] = 1; }); delete O.porComodo[Ya.id];
d((O.alvosDe || {})[Ya.id]).forEach(function (_a) { d((O.pontasRede || {})[_a]).forEach(function ($a) { Ua[String($a.id)] = $a; }); });
Sa.push({ id: Ya.id, nome: Ya.bim && Ya.bim.nome ? Ya.bim.nome : d(Ya.fams).map(function (_a) { return q._nomeAp(G[String(_a.id)] || _a); }).filter(function (_a, $a, ab) { return ab.indexOf(_a) === $a; }).slice(0, 3).join(", "), tinha: Za.length > 0, aparelhos: d(Ya.fams).map(function (_a) { return String(_a.id); }) });
});
for (var Va = M.length - 1; Va >= 0; Va--) { var Wa = M[Va]; if (!Wa) continue; if ((Wa.op === "apagar" || Wa.op === "desanotar") && Ta[String(Wa.id)]) { M.splice(Va, 1); continue; } if (Wa.kit != null && Ra[String(Wa.kit)]) M.splice(Va, 1); }
Object.keys(Ua).forEach(function (Xa) { M.push(Ua[Xa]); O.restaura[Xa] = Ua[Xa]; });
ka = ka.filter(function (Xa) { return !Ra[String(Xa.famInst)]; }); D.aparelhos = D.aparelhos.filter(function (Xa) { return !Ra[String(Xa)]; });
Na = Sa; ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma);
}
var Na = null;
function Oa() {
var Pa = null;
var Qa = null;
var Ra = {};
Object.keys(O.porComodo).forEach(function (wc) { if (!pa.some(function (xc) { return xc.ambiente && xc.ambiente.id === wc && xc.ops.length; })) { if (!O.porComodo[wc].length) return; O.porComodo[wc].forEach(function (xc) { Ra[xc] = 1; }); K.push({ texto: "Ambiente " + wc + ": o traçado novo não fechou — mantive o traçado anterior dele (veja as pendências).", elementos: [] }); } });
if (!(d(na.hidRedes).length && pa.some(function (wc) { return wc.ops.length; }))) { O.daRede.forEach(function (wc) { Ra[wc] = 1; }); Object.keys(O.restaura).forEach(function (wc) { var xc = M.indexOf(O.restaura[wc]); if (xc >= 0) M.splice(xc, 1); }); }
if (Object.keys(Ra).length) {
for (var Sa = M.length - 1; Sa >= 0; Sa--) if (M[Sa] && (M[Sa].op === "apagar" || M[Sa].op === "desanotar") && Ra[String(M[Sa].id)] && O.ids[String(M[Sa].id)]) M.splice(Sa, 1);
ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma);
}
La();
var Ta = pa.some(function (wc) { return wc.caixaInspecaoUsuario; }) ? d(na.hidRedes).filter(function (wc) { return /^rede-auto/.test(String(wc.id)); }) : [];
if (Ta.length) {
Ta.forEach(function (wc) { M.push({ op: "apagar", id: wc.id }); });
var Ua = {}, Va = {}; pa.forEach(function (wc) { if (wc.caixaInspecaoUsuario) Va[String(wc.caixaInspecaoUsuario)] = 1; });
var Wa = d(na.instalacoes && na.instalacoes.pecas).filter(function (wc) { return Va[String(wc.id)]; }), Xa = i(((A.PECAS || {}).caixa_inspecao || {}).captura) || 0.3;
d(na.instalacoes && na.instalacoes.trechos).forEach(function (wc) {
if (wc.sistema !== "esgoto" || !/^rede-auto.*-r\d+[a-z]?$/.test(String(wc.id))) return;
if (Wa.some(function (xc) { return Math.hypot(wc.p2.x - xc.x, wc.p2.z - xc.z) <= Xa; })) { M.push({ op: "apagar", id: wc.id }); Ua[String(wc.id)] = 1; }
});
d(na.instalacoes && na.instalacoes.trechos).forEach(function (wc) { var xc = String(wc.id); if (wc.sistema === "esgoto" && !Ua[xc] && /v$/.test(xc) && Ua[xc.slice(0, -1)]) M.push({ op: "apagar", id: xc }); });
ma = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]); na = z.aplicar(ma);
K.push({ texto: "O esgoto foi para a caixa de inspeção que você pôs: tirei a linha da rede proposta antes (" + Ta.map(function (wc) { return wc.id; }).join(", ") + ").", elementos: Ta.map(function (wc) { return wc.id; }) });
}
var Ya = [], Za = pa.some(function (wc) { return wc.decisoes.some(function (xc) { return xc.id === "amb.espera_esgoto"; }); });
if (O.inteiro.rede) {
var _a = ua.filter(function (wc) { return !T[wc] && d(x._int.conectores(B.avaliarFam, G[wc])).some(function (xc) { return xc.sistema === "esgoto"; }); });
if (_a.length) L.push({ chave: "manual.rede", texto: "A rede externa que você ajustou à mão ficou como está. Confira se o esgoto de " + _a.join(", ") + " chega nela; se não chega, ligue a ponta ou use Refazer no cartão.", elementos: _a });
}
if (!O.inteiro.rede && d(na.hidRedes).length && ua.length && pa.some(function (wc) { return wc.ops.length; })) { var $a = q._redes(B.ops, na, B.avaliarFam, M); $a.ops.forEach(function (wc) { M.push(wc); }); Ya = $a.resultados; }
else if (Za) K.push({ texto: "Sem linha da rede: o esgoto ficou em ESPERA fora da obra. Desenhe a linha da rede para levar até a caixa de inspeção (Tubo de esgoto no sentido da saída → \"Usar o traço selecionado como linha da rede\").", elementos: [], acao: "rede" });
if (M.length) {
var ab = {}, bb = {};
x.achatar(B.ops.concat(M)).forEach(function (wc) { if (!wc || wc.id == null) return; ab[wc.id] = wc; if (wc.op === "acessorio" && wc.trecho != null) bb[wc.trecho] = 1; });
Object.keys(ab).forEach(function (wc) {
var xc = ab[wc];
if (xc.op !== "trecho" || xc.sistema !== "agua_fria" || xc.kit == null || D.aparelhos.indexOf(String(xc.kit)) < 0 || xc.continua !== "p2" || bb[wc]) return;
if (xc.kitParte !== "chuveiro" && xc.kitParte !== "espera") return;
var yc = JSON.parse(JSON.stringify(xc)), zc = yc.p1; yc.p1 = yc.p2; yc.p2 = zc; yc.continua = "p1"; M.push(yc);
});
}
var cb = b("HidAQTraco"); if (!cb && typeof require === "function") { try { cb = require("./hidaqtraco.js"); } catch (wc) { cb = null; } }
if (cb && !O.inteiro.aq) {
try {
var db = cb.anteriores(x.achatar(B.ops));
db.forEach(function (wc) { if (!O.ids[String(wc)]) M.push({ op: "apagar", id: wc }); });
var eb = z.aplicar(B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]));
var fb = d(D.aparelhos).map(String), gb = {};
if (db.length) { d(A.rede(F, B.avaliarFam).conectoresLivres).forEach(function (wc) { gb[String(wc.famInst) + ":" + String(wc.id).split(":").pop()] = 1; });
d(A.conectoresDoEstado(F, B.avaliarFam)).forEach(function (wc) { var xc = String(wc.famInst); if (wc.sistema === "agua_quente" && !gb[xc + ":" + String(wc.id).split(":").pop()] && fb.indexOf(xc) < 0) fb.push(xc); }); }
var hb = cb.tracar({ estado: eb, avaliarFam: B.avaliarFam, ops: B.ops.concat(M), escopo: fb, parametros: H });
var ib = []; hb.ops.forEach(function (wc) { if (wc.aq != null && ib.indexOf(String(wc.aq)) < 0) ib.push(String(wc.aq)); });
if (hb.ops.length && d(hb.decisoes).length) hb.ops[0].aqInfo = { id: "aq:" + ib.join(","), aquecedores: ib, decisoes: hb.decisoes, pendencias: hb.pendencias.map(function (wc) { return { chave: wc.chave, motivo: wc.texto }; }) };
hb.ops.forEach(function (wc) { M.push(wc); });
hb.pendencias.forEach(function (wc) { L.push(wc); });
hb.avisos.forEach(function (wc) { K.push(wc); });
if (hb.ligados) K.push({ texto: "Água quente: " + hb.ligados + " ponto(s) ligado(s) ao aquecedor (alimentação de água fria com registro, distribuição no entreforro, descida embutida com registro em cada ponto).", elementos: [] });
} catch (wc) { L.push({ chave: "ta.agua_quente", texto: "Água quente: o traçado falhou (" + (wc && wc.message ? wc.message : wc) + "); trace à mão", elementos: [] }); }
}
if (N && O.inteiro.bar) {
var jb = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]), kb = N._int && N._int.esperas ? N._int.esperas(z.aplicar(jb), B.avaliarFam, jb).map(function (wc) { return String(wc.trecho); }) : [];
if (kb.length) L.push({ chave: "manual.barrilete", texto: "A água fria de " + kb.join(", ") + " não chega no barrilete que você ajustou à mão. Ligue a ponta nele, ou use Refazer no cartão.", elementos: kb });
} else if (N) {
try {
var lb = B.ops.concat([{ op: "lote", id: "previa", ops: M.slice() }]);
var mb = N.montar({ estado: z.aplicar(lb), avaliarFam: B.avaliarFam, ops: lb, parametros: H, pressao: true, oferta: true, programa: q._programa(), umaSaida: !!w._umaSaida,
umAmbiente: function () { return D.tipo !== "todos" && d(D.aparelhos).some(function (wc) { return q._ambTracado(B, wc); }); } });
if (mb.oferta && mb.oferta.acao && mb.oferta.op && !mb.oferta.soPropor && !mb.ligadas) {
var nb = JSON.parse(JSON.stringify(mb.oferta.op)), ob = B.ops.concat([{ op: "lote", id: "previa", ops: M.concat([nb]) }]);
var pb = N.montar({ estado: z.aplicar(ob), avaliarFam: B.avaliarFam, ops: ob, parametros: H, pressao: true, oferta: false, programa: q._programa(), umaSaida: !!w._umaSaida });
if (pb.ligadas) {
M.push(nb);
var qb = mb.oferta.aviso && mb.oferta.aviso.texto ? String(mb.oferta.aviso.texto).replace(/^Sem caixa d'água no modelo: proponho/, "Sem caixa d'água no modelo: pus").replace(/ O Corrigir põe a caixa; o Traçar monta o barrilete\.$/, "") : "Caixa d'água posta.";
Pa = { id: nb.id, texto: mb.oferta.curto, raio: mb.oferta.raio };
mb = pb; mb.avisos = [{ texto: qb, elementos: [nb.id] }].concat(pb.avisos);
}
}
Ka.forEach(function (wc) {
var xc = wc.ganhas.filter(function (Ac) { return d(mb.esperasLigadas).indexOf(Ac.espera) >= 0; }), yc = wc.ganhas.filter(function (Ac) { return xc.indexOf(Ac) < 0; });
function zc(Ac) { return Ac.map(function (Bc) { return Bc.espera + " (" + Bc.Q.x.toFixed(2).replace(".", ",") + "; " + Bc.Q.z.toFixed(2).replace(".", ",") + ")"; }).join(", "); }
if (xc.length) K.push({ texto: "Ambiente " + wc.amb + ": o ramal de água fria foi retraçado desviando da coluna da espera " + zc(xc) + ", que sobe pela parede nesse ponto e ficou ligada ao barrilete — confira o novo caminho do ramal.", elementos: d(xc[0].ramais).slice(0, 1) });
if (yc.length) K.push({ texto: "Ambiente " + wc.amb + ": o ramal de água fria foi retraçado para liberar a coluna da espera " + zc(yc) + ", mas o barrilete final não a ligou (veja a pendência dela) — confira o novo caminho do ramal ou trace o cômodo de novo.", elementos: d(yc[0].ramais).slice(0, 1) });
});
Qa = q._juntarCores(mb);
mb.ops.forEach(function (wc) { M.push(wc); });
mb.pendencias.forEach(function (wc) { L.push(wc); });
mb.avisos.forEach(function (wc) { K.push(wc); });
if (mb.respiros.length) {
var rb = {}; L = L.filter(function (wc) { var xc = wc.chave === "ta.boiler_respiro" && d(wc.elementos).some(function (yc) { return mb.respiros.indexOf(String(yc)) >= 0; }); if (xc) rb[wc.texto] = 1; return !xc; });
M.forEach(function (wc) { if (wc.aqInfo) wc.aqInfo.pendencias = d(wc.aqInfo.pendencias).filter(function (xc) { return !rb[xc.motivo]; }); });
}
if (mb.ligadas) K.push({ texto: "Barrilete: " + mb.ligadas + " espera(s) de água fria ligada(s) à caixa d'água " + mb.caixas.filter(function (wc) { return wc.ligadas; }).map(function (wc) { return wc.id; }).join(", ") + " (saída com registro, ventilação, colunas com registro, extravasor, limpeza e boia). " + d(mb.decisoes).map(function (wc) { return wc.texto; }).join(" "), elementos: mb.caixas.map(function (wc) { return wc.id; }) });
} catch (wc) { L.push({ chave: "ta.barrilete", texto: "Barrilete: o traçado falhou (" + (wc && wc.message ? wc.message : wc) + "); ligue à mão", elementos: [] }); }
}
var sb = q._lancarPiscinas(B, E, M, K, L);
(function () { var wc = {}; for (var xc = 0; xc < M.length; xc++) { var yc = M[xc]; if (!yc || yc.id == null) continue; var zc = String(yc.id);
if (yc.op === "apagar" || yc.op === "desanotar") { if (wc[zc]) { M.splice(xc, 1); xc--; } else wc[zc] = 1; }
else if (["trecho", "peca", "familia", "acessorio", "anotar", "criar"].indexOf(yc.op) >= 0) delete wc[zc]; } })();
if (!M.length && V.length) return { ok: true, soAcerto: true, incompleto: L.some(function (wc) { return wc.chave === "ligado.cota"; }), aCorrigir: L.filter(function (wc) { return wc.chave === "ligado.cota"; }).length, invariantes: [], ops: V, resumo: { tubos: V.filter(function (wc) { return wc.op === "trecho"; }).length, conexoes: 0, ambientes: pa.length, reaproveitadas: [], caixasNovas: [], trechos: V.filter(function (wc) { return wc.op === "trecho"; }).length, metros: 0, dns: {}, soltas: [], pontasNovas: [] }, faltam: [], avisos: K, pendencias: L, criterios: null, opcoes: 1, indice: 0, escopo: D, ambientes: pa, redes: [] };
if (!M.length) return { ok: false, tentar: !!(pa.length && L.length), erro: pa.length && L.length ? "Não consegui traçar: " + L.map(function (wc) { return wc.texto; }).slice(0, 3).join(" · ") : "Nada a traçar: os aparelhos selecionados já estão ligados.", escopo: D, pendencias: L, avisos: K };
var tb = b("HidEncaixe"); if (!tb && typeof require === "function") { try { tb = require("./hidencaixe.js"); } catch (wc) { tb = null; } }
var ub = function (wc, xc) { var yc = "Ajuste de encaixe não rodou (" + wc + ": " + String(xc && xc.message || xc) + "): o traçado ficou sem esse ajuste — confira o encaixe no 3D"; if (!L.some(function (zc) { return zc.texto === yc; })) L.push({ chave: "amb.encaixe", texto: yc, elementos: [] }); };
if (tb && tb.radial) {
try {
var vb = [], wb = {}; (function wc(xc) { d(xc).forEach(function (yc) { if (!yc) return; if (yc.op === "lote") wc(yc.ops); else { vb.push(yc); if (yc.op === "trecho") wb[String(yc.id)] = 1; } }); })(M);
var xb = z.aplicar(B.ops.concat([{ op: "lote", id: "previa-encaixe", ops: M }])), yb = xb.instalacoes || {};
var zb = d(yb.trechos).filter(function (wc) { return !wb[String(wc.id)]; }).map(function (wc) { return { op: "trecho", id: wc.id, sistema: wc.sistema, p1: wc.p1, p2: wc.p2 }; });
var Ab = d(A.rede(xb, B.avaliarFam).conectores).map(function (wc) { return { x: wc.x, y: wc.y, z: wc.z }; });
var Bb = tb.radial(vb, d(yb.pecas), { fixos: zb, pontos: Ab }); if (Bb.ajustes.length) q._encaixe = Bb.ajustes;
if (d(Bb.apagar).length) { var Cb = {}; Bb.apagar.forEach(function (wc) { Cb[wc] = 1; }); (function wc(xc) { for (var yc = xc.length - 1; yc >= 0; yc--) { var zc = xc[yc]; if (!zc) continue; if (zc.op === "lote") wc(zc.ops); else if (zc.op === "trecho" && Cb[String(zc.id)]) xc.splice(yc, 1); } })(M); }
} catch (wc) { ub("boca radial", wc); }
}
if (tb && tb.fundirAlinhados) {
try { var Db = A.rede(z.aplicar(B.ops.concat([{ op: "lote", id: "previa-fundir", ops: M }])), B.avaliarFam), Eb = tb.fundirAlinhados(M, Db.conexoes); if (Eb.length) q._fundidos = Eb; } catch (wc) { ub("tubos alinhados", wc); }
}
if (tb && tb.folgar && !(typeof process !== "undefined" && process.env && process.env.HID_SEM_ENCAIXE === "1")) {
try {
var Fb = [], Gb = {}, Hb = [], Ib = {}; (function wc(xc) { d(xc).forEach(function (yc) { if (!yc) return; if (yc.op === "lote") wc(yc.ops); else { if (yc.op === "apagar" && yc.id != null) Ib[String(yc.id)] = Hb.length; Hb.push(yc); } }); })(M);
Hb.forEach(function (wc, xc) { if (wc.op === "trecho" && Ib[String(wc.id)] > xc) return; Fb.push(wc); if (wc.op === "trecho") Gb[String(wc.id)] = 1; });
var Jb = z.aplicar(B.ops.concat([{ op: "lote", id: "previa-folga", ops: M }])), Kb = Jb.instalacoes || {};
var Lb = d(Kb.trechos).filter(function (wc) { return !Gb[String(wc.id)]; }).map(function (wc) { var xc = {}; Object.keys(wc).forEach(function (yc) { xc[yc] = wc[yc]; }); xc.op = "trecho"; return xc; });
var Mb = d(A.rede(Jb, B.avaliarFam).conectores).map(function (wc) { return { x: wc.x, y: wc.y, z: wc.z }; });
var Nb = tb.folgar(Fb, { fixos: Lb, pontos: Mb, pecas: d(Kb.pecas), familias: d(Jb.familias), avaliarFam: B.avaliarFam, BimInst: A, HidGeo: a.HidGeo });
d(Nb.novos).forEach(function (wc) { M.push(wc); });
if (Nb.apagar.length) { var Ob = {}; Nb.apagar.forEach(function (wc) { Ob[wc] = 1; }); (function wc(xc) { for (var yc = xc.length - 1; yc >= 0; yc--) { var zc = xc[yc]; if (!zc) continue; if (zc.op === "lote") wc(zc.ops); else if (zc.op === "trecho" && Ob[String(zc.id)]) xc.splice(yc, 1); } })(M); }
if (d(Nb.pendentes).length && tb.afastarPeca) try { q._afastarRalo(B, M, Fb, Nb, Lb, Mb, Jb, tb, A, K, L); } catch (wc) { ub("afastar o ralo", wc); }
d(Nb.pendentes).forEach(function (wc) {
var xc = wc.texto ? wc.texto : "Encaixe: o trecho " + wc.trecho + " (" + wc.sistema + ", DN " + wc.dn + ") não comporta as duas conexões — faltam " + wc.mm + " mm. Afaste o tubo de queda (ou a peça) dessa distância e trace de novo";
if (!L.some(function (yc) { return yc.texto === xc; })) L.push({ chave: "amb.encaixe", texto: xc, elementos: [wc.trecho].concat(wc.outro ? [wc.outro] : []) });
});
if (Nb.ajustes.length) {
q._folgas = Nb.ajustes;
try { var Pb = A.rede(z.aplicar(B.ops.concat([{ op: "lote", id: "previa-fundir2", ops: M }])), B.avaliarFam); tb.fundirAlinhados(M, Pb.conexoes); } catch (wc) { ub("tubos alinhados", wc); }
}
} catch (wc) { q._folgaErro = String(wc && wc.stack || wc); ub("folga das peças", wc); }
}
(function () {
var wc = {}; (function zc(Ac) { d(Ac).forEach(function (Bc) { if (!Bc) return; if (Bc.op === "lote") zc(Bc.ops); else if (Bc.op === "trecho") wc[String(Bc.id)] = 1; }); })(M);
for (var xc = L.length - 1; xc >= 0; xc--) { var yc = L[xc]; if (yc && yc.chave === "amb.encaixe" && !/não rodou/.test(String(yc.texto)) && d(yc.elementos).length && !d(yc.elementos).every(function (zc) { return wc[String(zc)]; })) L.splice(xc, 1); }
})();
try { q._misturar(B, M, D, w._mistFora, K, L).forEach(function (wc) { M.push(wc); }); }
catch (wc) { L.push({ chave: "ta.misturador", texto: "Misturador: a montagem falhou (" + (wc && wc.message ? wc.message : wc) + "); use o Corrigir no Verificar", elementos: [] }); }
try { q._religar(B, M, K); } catch (wc) { K.push({ texto: "Não consegui religar à rede nova os tubos que você desenhou (" + (wc && wc.message ? wc.message : wc) + ").", elementos: [], acao: null }); }
q._caixas90(B, M, K);
var Qb = q._resumo(B, M);
if (!Qb.tubos) {
var Rb = L.map(function (wc) { return wc.texto; }).concat(pa.reduce(function (wc, xc) { return wc.concat(d(xc.descartadas).map(function (yc) { return yc.nome + ": " + yc.motivo; })); }, []));
return { ok: false, tentar: true, erro: "Nenhum tubo foi traçado: " + (Rb.slice(0, 3).join(" · ") || "nenhuma estratégia de traçado fechou") + ". Confira o que está no caminho (louça, peça, parede) e trace de novo.", escopo: D, pendencias: L, avisos: K };
}
Qb.kits = ka.length; Qb.ambientes = pa.filter(function (wc) { return wc.ops.length; }).length; Qb.reaproveitadas = la;
Qb.substituidas = M.filter(function (wc) { return (wc.op === "apagar" || wc.op === "desanotar") && O.ids[String(wc.id)]; }).length; Qb.migradas = O.migradas;
try { q._conflitosManuais(B, M, Qb).forEach(function (wc) { K.push(wc); }); } catch (wc) {}
Qb.caixasNovas = pa.filter(function (wc) { return wc.caixaSifonada && !wc.caixaSifonada.existente; }).map(function (wc) { return wc.caixaSifonada.id; });
Qb.caixaPosta = Pa;
var Sb = {}; d(F.instalacoes && F.instalacoes.pecas).forEach(function (wc) { if (/^(caixa_sifonada|ralo_sifonado)/.test(String(wc.peca))) Sb[String(wc.id)] = 1; });
var Tb = pa.filter(function (wc) { return wc.caixaSifonada && !wc.caixaSifonada.existente && !Sb[String(wc.caixaSifonada.id)]; }).map(function (wc) { var xc = d(F.ambientes).filter(function (yc) { return String(yc.id) === String(wc.ambiente && wc.ambiente.id); })[0]; return { ambienteId: wc.ambiente && wc.ambiente.id, ambiente: (xc && xc.nome) || String(wc.ambiente && wc.ambiente.id), caixa: wc.caixaSifonada.id }; });
Qb.pontasNovas.forEach(function (wc) { K.push({ texto: "Ponta solta: " + wc, elementos: [] }); });
var Ub = a.HidCriterios, Vb = null;
if (Ub && Ub.lancarPassantes) {
try {
var Wb = Ub.lancarPassantes(M, z.aplicar(B.ops), B.avaliarFam); Qb.passantes = Wb.n;
if (Wb.n) K.push({ texto: "Passantes: " + Wb.n + " travessia(s) de laje com o furo previsto (tubo-camisa fixado na fôrma antes da concretagem; vai ao orçamento do modelo) — confira a posição com o projeto estrutural (ABNT NBR 6118, aberturas em lajes).", elementos: Wb.trechos.slice(0, 40) });
} catch (wc) { L.push({ chave: "ta.passantes", texto: "Passantes: não consegui conferir as travessias de laje (" + (wc && wc.message ? wc.message : wc) + ") — confira à mão", elementos: [] }); }
}
var Xb = q._igualarDn(B, M);
if (Xb && Xb.ok && Xb.alterados.length) { try { if (q._unirAlinhados(B, M)) { var Yb = q._igualarDn(B, M); if (Yb) { if (Yb.ok) Yb.alterados = Xb.alterados.concat(Yb.alterados.filter(function (wc) { return !Xb.alterados.some(function (xc) { return String(xc.id) === String(wc.id); }); })); Xb = Yb; } } } catch (wc) { ub("tubos alinhados", wc); } }
try { var Zb = q._HMi(), _b = Zb && Xb && Xb.ok ? Zb.acertarTipo(M, z.aplicar(B.ops.concat([{ op: "lote", id: "previa-bitola", origem: "hidkit", ops: M }])), B.avaliarFam) : []; if (_b.length) { var $b = q._igualarDn(B, M); if ($b) { if ($b.ok) $b.alterados = Xb.alterados.concat($b.alterados.filter(function (wc) { return !Xb.alterados.some(function (xc) { return String(xc.id) === String(wc.id); }); })); Xb = $b; } } }
catch (wc) { L.push({ chave: "ta.misturador", texto: "Misturador: não consegui acertar a bitola ao diâmetro calculado (" + (wc && wc.message ? wc.message : wc) + "); confira o modelo dele", elementos: [] }); }
try { var ac = b("HidCalcUI"), bc = ac && ac.avisoAlimentacao ? ac.avisoAlimentacao() : null; if (bc) K.push({ texto: bc, elementos: [] }); } catch (wc) {}
if (Xb && Xb.ok) { Qb.dnAjustados = Xb.alterados.length; if (Xb.alterados.length) { try { Qb.dns = q._resumo(B, M).dns; } catch (wc) {} } }
else if (Xb) L.push({ chave: "ta.dn_coerente", texto: Xb.motivo + " Rode o Dimensionar e use Aplicar diâmetros antes de emitir o memorial.", elementos: [] });
if (Xb && Xb.ok && Xb.afMotivo) L.push({ chave: "ta.dn_agua_fria", texto: "Diâmetros de água fria não dimensionados: " + Xb.afMotivo + " — os tubos de água fria ficam com o DN do desenho até o cálculo rodar (informe a alimentação e use Dimensionar › Aplicar diâmetros).", elementos: [] });
if (Ub) { try { Vb = Ub.auditar(Ub.doEstado(z.aplicar(B.ops.concat([{ op: "lote", id: "previa", ops: M }])), B.avaliarFam, { escopo: Qb.ids })); } catch (wc) { Vb = null; } }
pa.forEach(function (wc) { d(wc.avisos).forEach(function (xc) { if (/SINAPI|adaptadores|orce à parte|DUPLICADO/i.test(xc.texto) && !(xc.acao && xc.acao.tipo === "ops")) return; var yc = { texto: "Ambiente " + wc.ambiente.id + ": " + xc.texto, elementos: d(xc.elementos) }; if (xc.acao && xc.acao.tipo === "ops" && d(xc.acao.ops).length) yc.acao = xc.acao; K.push(yc); }); });
Qb.piscinas = sb.length;
var cc = b("HidFamilias"), dc = !!cc && d(F.familias).some(function (wc) { var xc = cc.porId(wc.famId); return !!xc && xc.categoria === "equipamento" && d(xc.sistemas).indexOf("agua_quente") >= 0; });
if (dc) {
try {
var ec = {}; D.aparelhos.forEach(function (wc) { ec[String(wc)] = 1; });
var fc = d(A.rede(z.aplicar(B.ops.concat([{ op: "lote", id: "previa-aq", ops: M }])), B.avaliarFam).conectoresLivres).filter(function (wc) { return wc.sistema === "agua_quente" && ec[String(wc.famInst)]; });
var gc = []; fc.forEach(function (wc) { if (gc.indexOf(String(wc.famInst)) < 0) gc.push(String(wc.famInst)); });
if (fc.length && !L.some(function (wc) { return wc.chave === "ta.agua_quente"; })) L.push({ chave: "ta.agua_quente", texto: "Água quente: " + fc.length + " ponto(s) de água quente ficaram sem tubo até o aquecedor (" + fc.map(function (wc) { return wc.famInst + ":" + wc.id; }).join(", ") + "); trace à mão", elementos: gc });
} catch (wc) { L.push({ chave: "ta.agua_quente", texto: "Água quente: não consegui conferir os pontos de água quente (" + (wc && wc.message ? wc.message : wc) + "); confira à mão", elementos: [] }); }
}
try {
var hc = b("HidBanheira");
if (hc) { var ic = hc.conferir({ estado: F, avaliarFam: B.avaliarFam }); d(ic.avisos).forEach(function (wc) { K.push({ texto: wc.texto, elementos: d(wc.elementos), acao: null }); }); d(ic.pendencias).forEach(function (wc) { if (!L.some(function (xc) { return xc.chave === wc.chave && String(xc.texto) === String(wc.texto); })) L.push({ chave: wc.chave, texto: wc.texto, elementos: d(wc.elementos) }); }); }
} catch (wc) { L.push({ chave: "ta.hidromassagem", texto: "Hidromassagem: não consegui conferir a banheira (" + (wc && wc.message ? wc.message : wc) + ") — confira à mão", elementos: [] }); }
try { var jc = b("HidAmbiente"); if (jc && jc.garantirAcliveVent) { var kc = []; jc.garantirAcliveVent(x.achatar(M), null, { estado: B.estado, pendencias: kc }); kc.forEach(function (wc) { L.push(wc); }); } } catch (wc) { }
try {
var lc = b("HidVentPrimario"); if (!lc && typeof require === "function") { try { lc = require("./hidventprimario.js"); } catch (wc) { lc = null; } }
var mc = b("HidTracoInv") || (typeof require === "function" ? (function () { try { return require("./hidtracoinv.js"); } catch (wc) { return null; } })() : null);
var nc = mc && mc.terreoComBacia ? mc.terreoComBacia(z.aplicar(B.ops), P.length || Object.keys(O.vizinhos).length ? q._aparelhosDe(B) : D.aparelhos) : false;
var oc = q.parametros() || {};
if (lc && nc && oc.ventiladorPrimario !== false) {
var pc = lc.propor({ estado: z.aplicar(B.ops.concat([{ op: "lote", id: "previa-vp", ops: M }])), avaliarFam: B.avaliarFam, parametros: oc, anteriores: P, esperas: (function () { var wc = {}; x.achatar(B.ops.concat(M)).forEach(function (xc) { if (xc && xc.op === "trecho" && xc.id != null) { if (xc.esperaOriginal) wc[String(xc.id)] = xc.esperaOriginal; else delete wc[String(xc.id)]; } }); return wc; })() });
if (pc.ok && pc.jaExiste) { pc.ops.forEach(function (wc) { M.push(wc); }); if (pc.texto) K.push({ texto: pc.texto, elementos: pc.trecho ? [pc.trecho] : [], acao: null }); }
else if (pc.ok && pc.ops.length) {
var qc = {}; x.achatar(B.ops.concat(M)).forEach(function (wc) { if (wc && wc.op === "trecho" && wc.id != null) qc[String(wc.id)] = wc; });
pc.ops.forEach(function (wc) { var xc = wc.op === "trecho" ? wc.tomada : null, yc = xc != null ? qc[String(xc)] : null; if (wc.op === "peca" && pc.trecho) { var zc = pc.ops.filter(function (Ac) { return Ac.op === "trecho" && Ac.id === pc.trecho; })[0]; yc = zc && zc.tomada != null ? qc[String(zc.tomada)] : null; }
if (yc && yc.amb != null && wc.op !== "apagar") { wc.amb = yc.amb; wc.ambParte = "ventilacao_primaria"; } });
pc.ops.forEach(function (wc) { M.push(wc); }); K.push({ texto: pc.texto, elementos: [pc.trecho], acao: null }); if (pc.pendencia) L.push({ chave: "vent.primario.terminal", texto: pc.pendencia, elementos: [pc.trecho] }); }
else if (!pc.ok && pc.pendencia) { pc.ops.forEach(function (wc) { M.push(wc); }); L.push({ chave: "vent.primario", texto: pc.pendencia, elementos: [] }); }
}
} catch (wc) { L.push({ chave: "vent.primario", texto: "ventilador primário: não consegui propor (" + (wc && wc.message ? wc.message : wc) + ")", elementos: [] }); }
var rc = b("HidTracoInv"); if (!rc && typeof require === "function") { try { rc = require("./hidtracoinv.js"); } catch (wc) { rc = null; } }
if (!rc) return { ok: false, erro: "Traçado recusado: o validador do traçado (hidtracoinv.js) não carregou — sem ele o sistema não garante caixa sifonada, ventilação e água fria ligada.", escopo: D, pendencias: L, avisos: K };
var sc = rc.validar({ estado: z.aplicar(B.ops.concat([{ op: "lote", id: "previa-inv", ops: M }])), avaliarFam: B.avaliarFam, ambientes: pa, aparelhos: D.aparelhos, novos: (function () { var wc = {}; (function xc(yc) { d(yc).forEach(function (zc) { if (!zc) return; if (zc.op === "lote") xc(zc.ops); else if (zc.op === "trecho" && zc.id != null) { wc[String(zc.id)] = 1; wc[String(zc.id) + "b"] = 1; } }); })(M); return wc; })() });
if (!sc.ok && typeof process !== "undefined" && process.env && process.env.HID_INV_LOG) console.error("INV-RECUSA: " + sc.falhas.map(function (wc) { return wc.texto; }).join(" | "));
var tc = {}; K.forEach(function (wc) { if (wc.manual) tc[String(wc.manual)] = wc; });
if (!sc.ok) sc.falhas.slice().reverse().forEach(function (wc) {
var xc = { chave: wc.chave, texto: "A corrigir: " + wc.texto, elementos: d(wc.elementos) };
var yc = wc.chave === "inv.choque" ? xc.elementos.map(function (zc) { return tc[String(zc)]; }).filter(Boolean)[0] : null;
if (yc) { xc.acao = yc.acao; xc.texto += ". O tubo " + yc.manual + " foi desenhado à mão e fica como está até você escolher Corrigir (ele sai e o traçado é refeito)"; K = K.filter(function (zc) { return zc !== yc; }); }
L.unshift(xc);
});
var uc = sc.falhas.length;
L.forEach(function (wc) { if (/^(rota\.parcial|bar\.coluna|ligado\.cota|amb\.(rota|agua|caixa_sifonada|ventilacao|laje)$|amb\.rota\.|amb\.ventilacao\.(?!terminal$|transbordamento$))/.test(String(wc.chave || "")) && !/^A corrigir/.test(wc.texto)) { wc.texto = "A corrigir: " + wc.texto; uc++; } });
d(Qb.soltas).forEach(function (wc) { uc++; L.push({ chave: "inv.ponta_solta", texto: "A corrigir: ponta solta no tubo " + wc.trecho + " (" + String(wc.sistema || "").replace(/_/g, " ") + ").", elementos: [String(wc.trecho)] }); });
L.forEach(function (wc) { if (/^A corrigir/.test(String(wc.texto)) && !wc.acao) wc.acao = { tipo: "guia", texto: q._comoCorrigir(wc.chave) }; });
var vc = i(Vb && Vb.contagem && Vb.contagem.dura); uc += vc;
return { ok: true, incompleto: uc > 0, aCorrigir: uc, proibidos: vc, invariantes: sc.falhas, ops: V.concat(M), resumo: Qb, faltam: Tb, avisos: K, pendencias: L, criterios: Vb, opcoes: qa, rapido: !!H.rapido, indice: Math.min(ra, qa - 1), escopo: D, ambientes: pa, redes: Ya, kits: ka, piscinas: sb, opsNaProposta: j(B), caimento: q._caimentoDoPlano(pa), fora: D.tipo === "todos" || Na ? null : q._mudaFora(B, V.concat(M), D.aparelhos), parado: Na, pressaoMedida: Qa };
}
if (w._passos) return { passos: true, n: D.aparelhos.length, passo: function (Pa) { Ja(D.aparelhos[Pa]); }, prontos: function () { return pa.filter(function (Pa) { return Pa.ok && Pa.ops.length; }).length; }, parar: Ma, concluir: Oa };
D.aparelhos.forEach(Ja);
return Oa();
},
_mudaFora: function (w, x, y) {
var z = b("HidKit"), A = b("HidAmbiente"), B = b("BimEdit"); if (!z || !A || !B) return null;
var C = {}, D = {}, E = {}, F = {};
d(y).forEach(function (Q) { if (D[String(Q)]) return; var R = A.membros(w.estado, w.avaliarFam, w.ops, Q, null); if (!R) return; C[R.id] = 1; d(R.fams).forEach(function (S) { D[String(S.id)] = 1; C["amb" + S.id] = 1; }); });
var G = z.achatar(w.ops.concat(x)), H = {};
G.forEach(function (Q) {
if (!Q || Q.op === "apagar" || Q.op === "desanotar") return;
if (Q.ambInfo && Q.ambInfo.id != null) { if (d(Q.ambInfo.aparelhos).some(function (R) { return D[String(R)]; })) C[String(Q.ambInfo.id)] = 1; }
[Q.id, Q.novoId].forEach(function (R) { if (R != null && (Q.op === "trecho" || Q.op === "peca" || Q.op === "acessorio")) H[String(R)] = Q; });
});
d(w.estado.ambientes).forEach(function (Q) { if (Q) F["amb" + Q.id] = Q.nome || Q.id; });
function I(Q, R) {
var S = H[Q] || {}; if (S.trecho != null && S.amb == null && H[String(S.trecho)]) S = H[String(S.trecho)];
if (R.ventPrimario || /^vprim-/.test(Q)) return ["vprim", "o ventilador primário"];
if (S.rede != null) return ["rede", "a rede externa"]; if (S.bar != null) return ["bar", "o barrilete"]; if (S.aq != null) return ["aq", "a água quente"];
if (S.amb != null) return C[String(S.amb)] ? null : ["amb:" + S.amb, "o ambiente " + (F[String(S.amb)] || String(S.amb).replace(/^amb/, "de "))];
if (S.kit != null || S.mist != null) { var T = String(S.kit != null ? S.kit : S.mist); return D[T] ? null : ["kit:" + T, "o aparelho " + T]; }
return ["mao", "o que foi desenhado à mão"];
}
function J(Q) { return Math.round(i(Q) * 1000) / 1000; }
function K(Q) {
var R = {}, S = Q.instalacoes || {};
d(S.trechos).forEach(function (T) { R[String(T.id)] = { x: T, s: [T.sistema, T.material, T.dn, J(T.p1.x), J(T.p1.y), J(T.p1.z), J(T.p2.x), J(T.p2.y), J(T.p2.z)].join("|") }; });
d(S.pecas).forEach(function (T) { R[String(T.id)] = { x: T, s: [T.peca, T.dn, J(T.x), J(T.y), J(T.z), J(T.prof)].join("|") }; });
return R;
}
var L = K(w.estado), M = K(B.aplicar(w.ops.concat([{ op: "lote", id: "previa-fora", ops: x }]))), N = {}, O = {};
function P(Q, R) { var S = I(Q, R); if (!S) return; var T = N[S[0]] = N[S[0]] || { id: S[0], nome: S[1], n: 0, elementos: [] }; T.n++; T.elementos.push(Q); }
Object.keys(M).forEach(function (Q) { if (!L[Q] || L[Q].s !== M[Q].s) P(Q, M[Q].x); });
Object.keys(L).forEach(function (Q) { if (!M[Q]) P(Q, L[Q].x); });
Object.keys(L).forEach(function (Q) { var R = H[Q]; if (R && R.amb != null && !C[String(R.amb)]) O[String(R.amb)] = 1; });
return { outros: Object.keys(O).length, itens: Object.keys(N).sort().map(function (Q) { return N[Q]; }) };
},
_foraTexto: function (w) {
if (!w) return null; var x = w.itens.filter(function (C) { return /^(amb|kit|mao)/.test(C.id); }), y = w.itens.filter(function (C) { return x.indexOf(C) < 0; });
function z(C) { var D = C.map(function (E) { return E.nome + " (" + E.n + (E.n === 1 ? " peça)" : " peças)"); }); return D.length > 1 ? D.slice(0, -1).join(", ") + " e " + D[D.length - 1] : D[0]; }
var A = w.outros, B = A && !x.length ? (A === 1 ? " O outro ambiente fica como está." : " Os outros " + A + " ambientes ficam como estão.") : "";
if (!w.itens.length) return { ok: true, texto: "Só este ambiente muda." + B };
if (!x.length) return { ok: true, texto: "Junto com este ambiente muda " + z(y) + "." + B };
return { ok: false, texto: "Atenção: muda também " + z(x.concat(y)) + "." };
},
_caimentoDoPlano: function (w) {
var x = b("HidCaimento"); if (!x) return [];
return x.ordenar(d(w).map(function (y) {
var z = y && y.caimento; if (!z || z.estado === "sem_esgoto") return null;
var A = !y.ok || d(y.pendencias).some(function (C) { return /^(rota\.parcial\.esgoto|amb\.rota|amb\.laje)/.test(String(C.chave || "")); });
if (z.estado === "cabe" || z.estado === "sem_destino" || A) return z;
var B = {}; Object.keys(z).forEach(function (C) { B[C] = z[C]; });
if (y.rota && y.rota.estrategia === "forro") { B.estado = "sob_laje"; B.texto = B.nome + ": não coube em cima da laje (faltam " + String(Math.round(Math.max(0, -i(z.sobra)) * 1000) / 10).replace(".", ",") + " cm) e o traçado passou por baixo dela, no forro do andar de baixo."; B.mudar = d(z.mudar).filter(function (C) { return C.id !== "sob_laje"; }); }
else { B.estado = "cabe"; B.mudar = []; B.texto = B.nome + ": o traçado fechou com o caimento mínimo."; }
return B;
}));
},
caimentos: function (w) {
var x = q._ctx(), y = b("HidAmbiente"), z = b("HidCaimento"); if (!x || !y || !y.caimento || !z) return { ok: false, erro: "Abra o BIM para conferir o caimento.", itens: [] };
var A = q.escopo(x, w); if (A.erro) return { ok: false, erro: A.erro, itens: [] };
var B = {}, C = [], D = q.parametros();
A.aparelhos.forEach(function (E) {
var F = y.membros(x.estado, x.avaliarFam, x.ops, E, null); if (!F || B[F.id]) return; B[F.id] = 1;
var G = null; try { G = y.caimento({ estado: x.estado, avaliarFam: x.avaliarFam, ops: x.ops, famInst: E, parametros: D }); } catch (H) { G = { estado: "sem_destino", nome: "Ambiente " + F.id, texto: "Ambiente " + F.id + ": não consegui fazer a conta (" + (H && H.message ? H.message : H) + ").", mudar: [], elementos: [] }; }
if (G && G.estado !== "sem_esgoto") C.push(G);
});
return { ok: true, itens: z.ordenar(C), escopo: A };
},
conferirCaimento: function (w) {
var x = q.caimentos(w); if (!x.ok) { f(x.erro); return x; }
if (!x.itens.length) { f("Conferir o caimento: nenhum aparelho com esgoto neste ambiente."); return x; }
q._previa(null);
q._plano = { ok: true, soCaimento: true, titulo: "Caimento do esgoto", caimento: x.itens, ops: [], avisos: [], pendencias: [] }; q._planoUids = d(w);
q._cardMostrar(q._plano); q._cardAbrir(); f("Caimento do esgoto: " + b("HidCaimento").resumo(x.itens).texto + ".");
return x;
},
caimentoMostrar: function (w, x) {
var y = d(q._plano && q._plano.caimento)[w], z = a.BIM; if (!y) return false; var A = x != null ? d(y.mudar)[x] : null;
var B = d(A && A.elementos.length ? A.elementos : y.elementos).filter(Boolean).map(function (C) { return "edit:" + C; });
try { if (z && z.selecionar) z.selecionar(B); } catch (C) {} try { if (z && z.enquadrarUids) z.enquadrarUids(B); } catch (C) {}
f(A ? A.texto : y.texto); return true;
},
_caimentoHtml: function (w, x) {
var y = b("HidCaimento"); w = d(w); if (!y || !w.length) return "";
var z = y.resumo(w), A = { nao: "Não cabe", sob_laje: "Por baixo da laje", justo: "Apertado", cabe: "Cabe", sem_destino: "Sem destino" }, B = x ? w : w.filter(function (F) { return F.estado === "nao" || F.estado === "justo" || F.estado === "sob_laje"; });
function C(F) { return String(Math.round(F * 1000) / 10).replace(".", ","); }
function D(F) {
var G = F.conta; if (!G || G.disponivel == null) return ""; var H = Math.max(0, G.disponivel), I = Math.max(H, G.precisa) || 1;
return '<span class="hidtr-cbar" role="img" aria-label="precisa de ' + C(G.precisa) + " cm, há " + C(H) + ' cm"><i style="width:' + Math.round(100 * G.precisa / I) + '%"></i><u style="left:' + Math.round(100 * H / I) + '%"></u></span><span class="hidtr-cnum"><span>precisa <b>' + C(G.precisa) + " cm</b></span><span>há <b>" + C(H) + " cm</b></span></span>";
}
var E = B.map(function (F) {
var G = w.indexOf(F);
return '<li class="hidtr-cai-' + F.estado + '" data-hid-tr-cai="' + e(F.amb || "") + '"><div class="hidtr-ccab"><b>' + e(F.nome) + '</b><span class="hidtr-chip">' + A[F.estado] + "</span></div>" + D(F) + '<p class="hidtr-tx">' + e(String(F.texto).replace(F.nome + ": ", "").replace(/^cabe\. /, "").replace(/^./, function (H) { return H.toUpperCase(); })) + (F.elementos && F.elementos.length ? ' <button type="button" class="btn sm ghost" data-hid-tr="cai-ver" data-n="' + G + '">Mostrar</button>' : "") + "</p>" +
(d(F.mudar).length ? '<p class="hidtr-cmu">' + (F.estado === "sob_laje" ? "Para ficar em cima da laje" : "O que mudar") + "</p><ul>" + F.mudar.map(function (H, I) { return '<li data-hid-tr-mudar="' + H.id + '">' + e(H.texto) + (H.elementos.length ? ' <button type="button" class="btn sm ghost" data-hid-tr="cai-ver" data-n="' + G + '" data-j="' + I + '">Mostrar</button>' : "") + "</li>"; }).join("") + "</ul>" : "") + "</li>";
}).join("");
if (x) return '<ul class="hidtr-cai" data-hid-tr-caimento="' + z.pior + '">' + E + "</ul>";
if (!B.length) return z.contagem.cabe ? '<p class="hidtr-ok" data-hid-tr-caimento="cabe">O caimento do esgoto cabe em ' + (z.contagem.cabe === 1 ? "1 ambiente" : z.contagem.cabe + " ambientes") + ".</p>" : "";
return '<details open data-hid-tr-caimento="' + z.pior + '"><summary>Caimento do esgoto: ' + e(z.texto) + '</summary><ul class="hidtr-cai">' + E + "</ul></details>";
},
INFORMA: /^(bar\.alimentacao|bar\.base_caixa|amb\.ventilacao\.terminal|vent\.primario\.terminal)$/,
_comoCorrigir: function (w) {
w = String(w || "");
if (/^inv\.af_|^bar\.coluna|agua_fria/.test(w)) return "ligue a água deste ponto ao ramal mais perto (Tubo de água fria), por fora do vão da janela e da viga, e trace de novo.";
if (/ponta_solta/.test(w)) return "arraste a ponta selecionada até o tubo ou a boca da peça mais perto, ou apague o tubo se ele sobrou, e trace de novo.";
if (/ligado\.cota|declividade/.test(w)) return "ajuste a cota das pontas do tubo selecionado para a água descer até a caixa e trace de novo.";
if (/^amb\.laje/.test(w)) return "aumente o rebaixo da laje, aproxime o tubo de queda ou libere o forro do andar de baixo, e trace de novo.";
if (/ventila/.test(w)) return "ponha a coluna de ventilação numa parede sem viga, num shaft ou na fachada e trace de novo.";
if (/choque/.test(w)) return "um tubo está dentro do outro no ponto marcado: arraste um deles para o lado (ou para outra altura) e trace de novo.";
if (/esgoto_divide|esgoto_ciclo/.test(w)) return "apague o ramal de esgoto que sobra: cada aparelho tem um só caminho até a caixa.";
return "mova a peça ou o tubo que está no caminho (veja os itens selecionados) e trace de novo.";
},
TENTATIVAS: [
{ id: "rota", nome: "outra rota", par: { rapido: false } , opcoes: { rapido: false }, custo: 3 },
{ id: "caixa", nome: "caixa sifonada em outro lugar", par: { moverCaixaSifonada: true } },
{ id: "parede", nome: "subida da água por outra parede", par: { trocarParedeAgua: true } }
],
_tentativasDe: function (w, x) {
var y = {}; d(w && w.pendencias).forEach(function (A) { if (/^(inv\.choque|bar\.coluna)$/.test(String(A.chave))) d(A.elementos).forEach(function (B) { y[String(B)] = 1; }); });
y = Object.keys(y); var z = y.some(function (A) { return !(x && x[A]); });
return (z ? [{ id: "tubos", nome: "desviar do tubo atravessado", par: { desviarTubos: y } }] : []).concat(x ? [] : q.TENTATIVAS);
},
_filaTentativas: function (w) {
var x = { par: {}, desviados: {}, lista: q._tentativasDe(w), voltas: 0 };
function y(z, A) { var B = {}; [z, A].forEach(function (C) { Object.keys(C || {}).forEach(function (D) { B[D] = D === "desviarTubos" ? d(B[D]).concat(d(C[D]).filter(function (E) { return d(B[D]).indexOf(E) < 0; })) : C[D]; }); }); return B; }
x.proxima = function (z) {
if (x.voltas < 3) { var A = q._tentativasDe(z, x.desviados); if (A.length && x.lista[0] && x.lista[0].id !== "tubos") x.lista.unshift(A[0]); else if (A.length && !x.lista.length) x.lista.push(A[0]); }
var B = x.lista.shift(); if (!B) return null; if (B.id === "tubos") { x.voltas++; d(B.par.desviarTubos).forEach(function (C) { x.desviados[C] = 1; }); }
return { id: B.id, nome: B.nome, opcoes: B.opcoes, custo: B.custo, par: y(x.par, B.par) };
};
x.venceu = function (z) { x.par = z.par; };
x.volta = function (z) { x.lista.unshift(z); };
x.restam = function () { return x.lista.map(function (z) { return z.nome; }); };
return x;
},
_notaPlano: function (w) {
if (!w || !w.ok) return Infinity;
return (i(w.aCorrigir) - i(w.proibidos)) * 100 + i(w.proibidos) * 10;
},
_precisaTentar: function (w, x) { return !!w && (w.ok || w.tentar) && q.autoTentar !== false && !(x && (x.opcaoRota != null || x._tentativa)) && q._notaPlano(w) > 0 && q._temJeito(w); },
_temJeito: function (w) { var x = d(w.pendencias).filter(function (y) { return /^A corrigir/.test(String(y.texto)); }); return !w.ok || i(w.proibidos) > 0 || !x.length || x.some(function (y) { return !/não achei o piso/.test(y.texto); }); },
_opcoesTentativa: function (w, x) { var y = {}; Object.keys(w || {}).forEach(function (z) { y[z] = w[z]; }); Object.keys(x.opcoes || {}).forEach(function (z) { y[z] = x.opcoes[z]; }); y._tentativa = x.par; y.perguntarManual = false; return y; },
_comRespostas: function (w) { var x = {}; Object.keys(w || {}).forEach(function (y) { x[y] = w[y]; }); if (!x._respostas) x._respostas = { por: {}, perguntou: x.perguntarManual !== false }; if (x.refazerEditados) x._respostas.refazer = true; return x; },
_replano: function (w, x, y) { if (w) w.replano = { respostas: x._respostas, par: y ? y.par : null }; return w; },
TENTATIVAS_MS: 20000,
_agora: function () { return Date.now(); },
_tetoTent: function (w) { return Math.max(q.TENTATIVAS_MS, w * 1.5); },
_cabe: function (w, x, y) { return x * (w.custo || 1) <= y; },
_fechaTentativas: function (w, x, y, z, A) {
var B = "";
if (A) {
var C = Math.round(A.teto / 1000) + " s", D = function (G) { return G.map(function (H) { return "\"" + H + "\""; }).join(" e "); };
if (A.largadas.length) B += " Parei " + D(A.largadas) + " no meio: passou de " + C + " e prenderia a tela.";
if (A.puladas.length) B += " Não sobrou tempo para " + D(A.puladas) + " (limite de " + C + ").";
if (A.pessoa) B += " Parei a seu pedido antes de " + D(A.pessoa) + ".";
if (A.erros.length) B += " Não consegui calcular " + D(A.erros) + ".";
}
var E = i(w.aCorrigir), F = i(x.aCorrigir);
if (!w.ok) {
x.tentativas = { feitas: y, serviu: z || null, texto: z ? "O 1º traçado não fechou; corrigi sozinho com a opção \"" + z + "\"." + (F ? " O que sobrou está na lista, com Corrigir." : "") : "" };
if (B) x.tentativas.texto += B;
if (!z) x.erro = String(x.erro || "") + (B ? (A.rodadas.length ? " Tentei também " + A.rodadas.join("; ") + ": não fechou." : "") + B : " Tentei também outra rota, a caixa sifonada em outro lugar e outra parede: nenhuma fechou.");
return x;
}
if (!y.length) { x.tentativas = { feitas: [], serviu: null, texto: (B ? (A.rodadas.length ? "Tentei " + A.rodadas.join("; ") + " e o traçado não mudou." : "Nenhuma tentativa terminou.") + B : "Não achei outra rota, outro lugar para a caixa nem outra parede que mudasse o traçado.") + " O que falta está na lista, com Corrigir." }; return x; }
x.tentativas = { feitas: y, serviu: z || null, texto: "Tentei corrigir sozinho (" + y.join("; ") + "): " + (z ? "ficou a opção \"" + z + "\", de " + E + " para " + F + " ponto(s)." : "nenhuma ficou melhor.") + B + (F ? " O que sobrou está na lista, com Corrigir." : "") };
return x;
},
_mudou: function (w, x) { return !!x && x.ok && JSON.stringify(x.ops) !== JSON.stringify(w.ops); },
_some: function (w) {
var x = {}; (function y(z) { d(z).forEach(function (A) { if (!A) return; if (A.op === "lote") { y(A.ops); return; } if (A.id == null) return; if (A.op === "apagar") x[String(A.id)] = 1; else if (["trecho", "peca", "familia", "acessorio", "criar"].indexOf(A.op) >= 0) delete x[String(A.id)]; }); })(w && w.ops);
return x;
},
_serve: function (w, x, y) {
if (!(q._notaPlano(x) < q._notaPlano(y))) return false;
if (!w.ok) return true;
var z = q._some(w), A = q._some(x); return !Object.keys(A).some(function (B) { return !z[B]; });
},
planejarTentando: function (w) {
w = q._comRespostas(w);
var x = q._agora(), y = q._msPergunta, z = q.planejar(w); if (!q._precisaTentar(z, w)) return q._replano(z, w, null);
var A = z, B = [], C = null, D = q._agora(), E = D - x - (q._msPergunta - y), F = { teto: q._tetoTent(E), rodadas: [], largadas: [], puladas: [], erros: [] };
var G = q._filaTentativas(z), H = null;
function I(J) {
if (!q._cabe(J, E, D + F.teto - q._agora())) { F.puladas.push(J.nome); return; }
var K = null; try { K = q.planejar(q._opcoesTentativa(w, J)); F.rodadas.push(J.nome); } catch (L) { K = null; F.erros.push(J.nome); }
if (q._mudou(z, K)) B.push(J.nome); if (q._serve(z, K, A)) { A = K; C = J; G.venceu(J); }
}
while (q._notaPlano(A) && (H = G.proxima(A))) I(H);
return q._replano(q._fechaTentativas(z, A, B, C && C.nome, q._notaPlano(A) ? F : null), w, C);
},
planejarPassosTentando: function (w, x, y) {
var z = a.HidRota && a.HidRota.memoria ? a.HidRota : null; if (z) z.memoria(true);
function A() { if (z) z.memoria(false); z = null; }
try { return q._passosTentando(w, x, y).then(function (B) { A(); return B; }, function (B) { A(); throw B; }); } catch (B) { A(); throw B; }
},
_passosTentando: function (w, x, y) {
w = q._comRespostas(w);
var z = q._agora(), A = q._msPergunta;
var B = w._ctl || {};
return q.planejarPassos(w, x, y).then(function (C) {
if (B.pedido || !q._precisaTentar(C, w)) return q._replano(C, w, null);
B.pode = "melhor"; if (typeof B.aoPoder === "function") B.aoPoder(B.pode);
var D = q._filaTentativas(C), E = C, F = [], G = null, H = 0, I = q._agora() - z - (q._msPergunta - A), J = { teto: q._tetoTent(I), rodadas: [], largadas: [], puladas: [], erros: [] }, K = q._agora() + J.teto;
return (function L() {
var M = !q._notaPlano(E), N = M ? null : D.proxima(E);
if (B.pedido === "cancelar") return Promise.reject(q._erroCancelado());
if (B.pedido === "melhor" && !M && N) { J.pessoa = [N.nome].concat(D.restam()); return q._replano(q._fechaTentativas(C, E, F, G && G.nome, J), w, G); }
if (!N || M) return q._replano(q._fechaTentativas(C, E, F, G && G.nome, M ? null : J), w, G);
if (!q._cabe(N, I, K - q._agora())) { J.puladas.push(N.nome); return L(); }
H++;
var O = null, P = new Promise(function (S) { O = S; }), Q = y || function (S) { setTimeout(S, 0); };
var R = function (S) { if (B.pedido) { H--; D.volta(N); O(null); return; } if (q._agora() >= K) { J.largadas.push(N.nome); O(null); return; } Q(S); };
return Promise.race([P, q.planejarPassos(q._opcoesTentativa(w, N), function (S, T) { if (typeof x === "function") x(S, "Corrigindo sozinho, tentativa " + H + " de " + (H + D.restam().length) + " (" + N.nome + "): " + T); }, R).then(function (S) { J.rodadas.push(N.nome); return S; }, function () { J.erros.push(N.nome); return null; })]).then(function (S) {
if (q._mudou(C, S)) F.push(N.nome); if (q._serve(C, S, E)) { E = S; G = N; D.venceu(N); }
return L();
});
})();
});
},
_erroCancelado: function () { var w = new Error("Traçado cancelado"); w.cancelado = true; return w; },
planejarPassos: function (w, x, y) {
var z = function (C, D) { if (typeof x === "function") { try { x(C, D); } catch (E) { } } };
var A = (w && w._ctl) || {}; function B(C) { if (A.pedido !== "cancelar") return false; C(q._erroCancelado()); return true; }
y = y || function (C) { setTimeout(C, 0); };
return new Promise(function (C, D) {
z(o.inicio, "Lendo o modelo: ambientes, aparelhos e kits");
y(function () {
if (B(D)) return;
var E = {}, F = null; for (var G in (w || {})) if (Object.prototype.hasOwnProperty.call(w, G)) E[G] = w[G]; E._passos = true;
try { F = q.planejar(E); } catch (I) { D(I); return; }
if (!F || !F.passos) { C(F); return; }
var H = 0;
(function I() {
if (B(D)) return;
if (A.pedido === "melhor" && H < F.n && F.prontos && F.prontos()) { try { F.parar(H); } catch (J) { D(J); return; } H = F.n; }
if (F.prontos && F.prontos() && !A.pode) { A.pode = "parcial"; if (typeof A.aoPoder === "function") A.aoPoder(A.pode); }
if (H >= F.n) { z(o.fim, "Rede externa, barrilete e conferência do traçado"); y(function () { if (B(D)) return; try { C(F.concluir()); } catch (J) { D(J); } }); return; }
z(o.preparo + (o.fim - o.preparo) * H / F.n, "Traçando os ambientes: aparelho " + (H + 1) + " de " + F.n);
y(function () { try { F.passo(H); } catch (J) { D(J); return; } H++; I(); });
})();
});
});
},
_piscinas: function (w, x) {
var y = b("HidPiscina"), z = b("HidPiscinaRede"), A = w.estado, B = []; if (!y || !z) return B;
var C = d(x).map(function (I) { return String(I).replace(/^edit:/, ""); }), D = !C.length;
var E = b("HidPiscinaUI"), F = E && E.params ? JSON.parse(JSON.stringify(E.params)) : null;
d(A.hidPiscinas).forEach(function (I) {
if (D || C.indexOf(String(I.id)) >= 0 || C.indexOf(String(I.id) + "-cm") >= 0 || (I.ref && C.indexOf(String(I.ref.id)) >= 0)) B.push({ id: String(I.id), op: F ? { op: "hidPiscina", id: I.id, params: F } : null, nova: false });
});
var G = null; try { G = y.reconhecer(A, { elementosIfc: E && E._elementosIfc ? E._elementosIfc() : [] }); } catch (I) { G = null; }
var H = d(A.hidPiscinas).length;
d(G && G.candidatos).forEach(function (I) {
if (!I || !I.ref || !(D || C.indexOf(String(I.ref.id)) >= 0)) return;
if (I.origem !== "volume" || I.confianca !== "alta") return;
if (d(A.hidPiscinas).some(function (K) { return K.ref && String(K.ref.id) === String(I.ref.id); })) return;
var J = "pisc" + (++H);
B.push({ id: J, op: { op: "hidPiscina", id: J, nome: I.nome || "Piscina", ref: I.ref, params: F || {} }, nova: true });
});
return B;
},
_lancarPiscinas: function (w, x, y, z, A) {
var B = b("HidPiscinaRede"), C = b("BimEdit"), D = []; if (!B || !C) return D;
x.forEach(function (E) {
var F = E.op ? [E.op] : [], G = w.ops.concat([{ op: "lote", id: "previa", ops: y.concat(F) }]), H = null;
try { H = B.gerar({ estado: C.aplicar(G), avaliarFam: w.avaliarFam, ops: G, piscina: E.id }); } catch (J) { H = { ok: false, pendencias: [{ motivo: "erro no lançamento: " + (J && J.message ? J.message : J) }] }; }
if (!H || !H.ok) { A.push({ texto: "Piscina " + E.id + ": " + ((d(H && H.pendencias)[0] || {}).motivo || "não foi possível lançar"), elementos: [E.id] }); return; }
F.forEach(function (J) { y.push(J); });
H.ops.forEach(function (J) { y.push(J); });
var I = H.ops.filter(function (J) { return J.op === "familia" && /-cm$/.test(J.id); })[0];
if (I) I.piscInfo = { id: E.id, cm: { x: I.x, z: I.z }, status: H.dim && H.dim.status, avisos: H.avisos.length, pendencias: H.pendencias.length };
d(H.avisos).forEach(function (J) { z.push({ texto: "Piscina " + E.id + ": " + J.texto, elementos: [E.id + "-cm"] }); });
d(H.pendencias).forEach(function (J) { A.push({ texto: "Piscina " + E.id + ": " + (J.motivo || J.texto), elementos: [E.id] }); });
D.push({ id: E.id, nova: E.nova, rede: H, cm: I ? { x: I.x, z: I.z } : null });
});
return D;
},
_textoPend: function (w) {
var x = String(w.motivo || w.texto || "");
if (w.chave === "amb.agua") return "Não há parede para embutir a água atrás dos pontos: desenhe a parede (ou ponha a coluna de água fria) e trace de novo.";
if (w.chave === "amb.piso") return "Não achei o piso do aparelho: " + x;
if (w.chave === "amb.tubo_queda") return "Ambiente fora do térreo sem tubo de queda perto: ponha o tubo de queda no shaft (ou use Replicar unidade).";
return x;
},
_resumo: function (w, x) {
var y = b("BimEdit"), z = b("BimInst"), A = y.aplicar(w.ops.concat([{ op: "lote", id: "previa", ops: x }])), B = {};
x.forEach(function (L) { if (L && L.id != null && L.op !== "apagar" && L.op !== "desanotar") { B[String(L.id)] = 1; if (L.novoId != null) B[String(L.novoId)] = 1; } });
var C = d(A.instalacoes && A.instalacoes.trechos).filter(function (L) { return B[String(L.id)]; }), D = {}, E = 0;
C.forEach(function (L) { E += i(L.comprimento); var M = D[L.sistema] || (D[L.sistema] = []); if (M.indexOf(L.dn) < 0) M.push(L.dn); });
Object.keys(D).forEach(function (L) { D[L].sort(function (M, N) { return M - N; }); });
var F = 0, G = [];
try { F = d(z.rede(A, w.avaliarFam).conexoes).filter(function (L) { return d(L.ramos).some(function (M) { return B[String(M && M.id != null ? M.id : M)]; }); }).length; } catch (L) {}
try {
var H = {}; z.verificar(w.estado, w.avaliarFam).itens.forEach(function (L) { if (L.tipo === "ponta") H[L.texto] = (H[L.texto] || 0) + 1; });
z.verificar(A, w.avaliarFam).itens.forEach(function (L) { if (L.tipo !== "ponta") return; if (H[L.texto]) { H[L.texto]--; return; } G.push(L.texto); });
} catch (L) {}
var I = [];
try {
if (z.conectividade) {
var J = {}; z.conectividade(w.estado, w.avaliarFam).soltas.forEach(function (L) { J[L.trecho + "|" + (L.ponta || "") + "|" + L.x + "|" + L.z] = 1; });
z.conectividade(A, w.avaliarFam).soltas.forEach(function (L) { if (!J[L.trecho + "|" + (L.ponta || "") + "|" + L.x + "|" + L.z]) I.push(L); });
}
} catch (L) { I = []; }
var K = d(A.instalacoes && A.instalacoes.pecas).filter(function (L) { return B[String(L.id)]; }).map(function (L) { return L.peca; });
return { tubos: C.length, metros: Math.round(E * 100) / 100, conexoes: F, dns: D, pecas: K, pontasNovas: G, soltas: I, ids: Object.keys(B) };
},
_programa: function () { var w = b("HidCalcUI"); try { return w && w.programa ? w.programa() : null; } catch (x) { return null; } },
ID_BAR: "montar-barrilete", ID_CTX_BAR: "ctx-montar-barrilete",
_caixaSel: function (w, x) {
var y = b("HidBarrilete"); if (!y || !w) return null;
var z = d(x).map(function (B) { return String(B).replace(/^edit:/, ""); }), A = y.caixas(w.estado, w.avaliarFam).filter(function (B) { return z.indexOf(B.id) >= 0; });
return A.length ? A[0].id : null;
},
planejarBarrilete: function (w) {
w = w || {};
var x = b("HidKit"), y = b("BimEdit"), z = b("HidBarrilete"), A = q._ctx();
if (!z && typeof require === "function") { try { z = require("./hidbarrilete.js"); } catch (L) { z = null; } }
if (!x || !y || !z || !A) return { ok: false, erro: "O motor do barrilete não carregou (js/hidbarrilete.js)." };
var B = w.uids != null ? w.uids : q._sel(A);
var C = w.caixa != null ? String(w.caixa) : q._caixaSel(A, B);
var D = z.anteriores(x.achatar(A.ops), C).map(function (L) { return { op: "apagar", id: L }; });
var E = A.ops.concat([{ op: "lote", id: "previa", ops: D.slice() }]);
var F = z.montar({ estado: y.aplicar(E), avaliarFam: A.avaliarFam, ops: E, parametros: q.parametros(), caixa: C, pressao: true, oferta: true, programa: q._programa() });
F.ops.forEach(function (L) { D.push(L); });
var G = { tipo: "barrilete", aparelhos: [], ambientes: [], erro: null };
var H = F.pendencias.concat(F.avisos).filter(function (L) { return L && L.acao && L.acao.tipo === "ops"; });
if (!F.ops.length && !H.length) return { ok: false, erro: (F.pendencias.concat(F.avisos)[0] || {}).texto || "Nada a montar: nenhuma caixa d'água e nenhuma espera de água fria no modelo.", escopo: G, pendencias: F.pendencias, avisos: F.avisos };
var I = q._igualarDn(A, D);
var J = q._resumo(A, D);
if (I && I.ok) J.dnAjustados = I.alterados.length;
if (I && I.ok && I.afMotivo) F.pendencias.push({ chave: "ta.dn_agua_fria", texto: "Diâmetros de água fria não dimensionados: " + I.afMotivo, elementos: [] });
J.kits = 0; J.ambientes = 0; J.reaproveitadas = []; J.caixasNovas = []; J.piscinas = 0;
var K = F.avisos.slice(); if (F.ligadas) K.unshift({ texto: d(F.decisoes).map(function (L) { return L.texto; }).join(" "), elementos: F.caixas.map(function (L) { return L.id; }) });
return { ok: true, ops: D, resumo: J, avisos: K, pendencias: F.pendencias.slice(), criterios: null, opcoes: 1, indice: 0, escopo: G, ambientes: [], redes: [], kits: [], piscinas: [], barrilete: F, pressaoCores: q._juntarCores(F), opsNaProposta: j(A) };
},
RESERVATORIO: /^(ra-caixa-dagua|hid-caixa-dagua|hid-reservatorio-tanque)$/,
aoColocarFamilia: function (w) {
if (!w || !q.RESERVATORIO.test(String(w.famId)) || q._plano) return null;
var x = q._ctx(); if (!x) return null;
if (!q._sincAuto()) { f("Caixa d'água posta sem instalação (Lançar automaticamente desligado neste projeto): selecione e use Ligar esta peça, ou o Traçar automaticamente."); return "manual"; }
var y = q.planejarBarrilete({ caixa: String(w.id) });
if (y && y.ok) { q._plano = y; q._planoUids = []; q._previa(y.ops); q._cardMostrar(y); f("Caixa d'água posta: a prévia do barrilete (" + y.resumo.tubos + " tubo(s)). Enter aplica, Esc cancela."); return "barrilete"; }
if (q._aparelhosDe(x).length) { var z = q.tracarAuto({ todos: true }); return z && z.ok ? "tracar" : "nada"; }
f("Caixa d'água posta. Ponha os aparelhos (ou trace os ambientes) e ela liga sozinha no Traçar automaticamente.");
return "nada";
},
ligarCaixaPendente: function () {
if (q._plano || !q._sincAuto()) return null;
var w = q._ctx(), x = b("HidBarrilete"); if (!w || !x || !x.caixas || !x.esperas) return null;
try { if (!x.caixas(w.estado, w.avaliarFam).length || !x.esperas(w.estado, w.avaliarFam, w.ops).length) return null; } catch (z) { return null; }
var y = q.planejarBarrilete({});
if (!y || !y.ok || !d(y.ops).some(function (z) { return z && z.op === "trecho"; })) return null;
q._plano = y; q._planoUids = []; q._previa(y.ops); q._cardMostrar(y);
f("Há coluna de água fria sem ligação à caixa d'água: a prévia do barrilete (" + y.resumo.tubos + " tubo(s)). Enter aplica, Esc cancela.");
return y;
},
montarBarrilete: function (w) {
var x = q._ctx(); if (!x) { f("Abra o BIM para montar o barrilete."); return null; }
f("Montar barrilete: calculando…");
var y = q.planejarBarrilete(w || {});
q._plano = y; q._planoUids = [];
if (!y.ok) { q.ultimo = { ok: false, erro: y.erro }; q._previa(null); q._cardMostrar(y); q._redesenhar(); f(y.erro); return y; }
q._previa(y.ops); q._cardMostrar(y); if (y.pressaoCores) { q._pressaoPrevia = true; q.mostrarPressao(y.pressaoCores); }
f("Prévia do barrilete: " + y.resumo.tubos + " tubo(s), " + y.resumo.conexoes + " conexão(ões). Enter aplica, Esc cancela.");
return y;
},
tracarAuto: function (w) {
w = w || {};
var x = q._ctx(); if (!x) { f("Abra o BIM para traçar."); return null; }
var y = w.uids != null ? w.uids : q._sel(x);
if (!d(y).length && !w.todos) {
var z = q._aparelhosDe(x).length;
if (z && !q._confirmar("Nada selecionado.\n\nTraçar TODOS os ambientes com aparelhos (" + z + " aparelho(s))?\n\n(Para um cômodo só: clique no ambiente ou nos aparelhos e use Traçar automaticamente de novo.)")) { f("Traçar automaticamente: cancelado."); return null; }
}
if (w.doZero == null) w.doZero = !!w.comBarra && !w.curto && q.tracarDoZero();
f("Traçar automaticamente: calculando o traçado…");
if (w.comBarra && a.document && a.document.body && typeof q.perguntarFaltam !== "function") {
if (!q._tracando && !w.preparado && !w.curto && !w._respostas && !w.titulo && !w.criarFaltantes && a.HidPreparar && a.HidPreparar.perguntar(w, y)) { f("Marque os pontos de saída no cartão, ou trace com o que o sistema escolher."); return { ok: true, aguardando: "preparar" }; }
if (q._tracando) { f("Traçar automaticamente: já está calculando — aguarde a barra terminar."); return { ok: false, emCurso: true }; }
q._tracando = true;
var A = { pedido: null, pode: null }, B = q._barraTA(A);
(a.HidTracoFora ? a.HidTracoFora.planejar : q.planejarPassosTentando)({ uids: y, opcaoRota: w.opcaoRota, refazerEditados: w.refazerEditados, doZero: w.doZero, _respostas: w._respostas, _ctl: A }, B.avisa).then(function (C) { q._tracando = false; B.fim(); q._depoisPlanejar(C, C && C.parado ? C.escopo.aparelhos.map(function (D) { return "edit:" + D; }) : y, w); },
function (C) { q._tracando = false; if (C && C.cancelado) { B.some(); f("Traçado cancelado. Nada foi gravado."); return; } var D = "Traçar automaticamente não terminou: " + (C && C.message ? C.message : String(C)); B.erro(D); f(D); });
return { ok: true, emCurso: true };
}
return q._depoisPlanejar(q.planejarTentando({ uids: y, opcaoRota: w.opcaoRota, refazerEditados: w.refazerEditados, doZero: w.doZero, _respostas: w._respostas }), y, w);
},
_barraTA: function (w, x) {
w = w || {}; x = x || {}; var y = a.document, z = y.createElement("div"), A = y.createElement("div"), B = null;
z.setAttribute("data-hid", "ta-barra"); z.setAttribute("role", "status");
z.style.cssText = "position:fixed;top:72px;left:50%;transform:translateX(-50%);z-index:9500;width:min(460px,92vw);background:var(--surface,#fff);border:1px solid var(--border,#d0d5dc);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.22);padding:10px 14px";
y.body.appendChild(z); z.appendChild(A);
var C = y.createElement("div"); C.style.cssText = "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"; z.appendChild(C);
C.innerHTML = '<button type="button" class="btn sm" data-hid-barra="melhor" disabled>Usar o que já ficou pronto</button><button type="button" class="btn sm" data-hid-barra="cancelar">Cancelar (Esc)</button>';
var D = C.children[0], E = C.children[1], F = { nada: "Disponível quando o primeiro ambiente fechar.", parcial: "Para aqui e mostra a prévia dos ambientes já traçados. Os outros ficam como estavam.", melhor: "O traçado está inteiro. O sistema ainda tenta melhorar: pare quando quiser e fique com o melhor até aqui." };
if (x.so === "cancelar") D.style.display = "none";
function G(J, K, L) { if (w.pedido) return; w.pedido = J; D.disabled = E.disabled = true; K.textContent = L; }
D.title = F.nada; D.onclick = function () { G("melhor", D, "Parando…"); }; E.onclick = function () { G("cancelar", E, "Cancelando…"); };
w.aoPoder = function (J) { if (w.pedido) return; D.disabled = false; D.title = F[J]; D.textContent = J === "melhor" ? "Usar o melhor até aqui" : "Usar o que já ficou pronto"; };
function H(J) { if (J.key === "Escape" && z.parentNode) { J.preventDefault(); J.stopPropagation(); G("cancelar", E, "Cancelando…"); } }
y.addEventListener("keydown", H, true);
try { if (a.UI && a.UI.progresso) B = a.UI.progresso(A, { titulo: x.titulo || "Traçando o projeto", etapas: x.etapas || [{ id: "ta", peso: 7, rotulo: "Traçado" }, { id: "mel", peso: 3, rotulo: "Procurando um traçado melhor" }] }); } catch (J) { B = null; }
function I(J) { y.removeEventListener("keydown", H, true); C.style.display = "none"; setTimeout(function () { if (z.parentNode) z.parentNode.removeChild(z); }, J || 0); }
return {
some: function () { if (B) B.fim(); I(0); },
avisa: function (J, K) { if (x.etapas) { if (B) B.etapa(x.etapas[J >= 0.98 ? 1 : 0].id, J >= 0.98 ? 0.5 : J, K); else A.textContent = K; return; }
var L = /tentativa (\d+) de (\d+)/.exec(K); if (B) B.etapa(L ? "mel" : "ta", L ? (Number(L[1]) - 1 + J) / Number(L[2]) : J, K); else A.textContent = K + " · " + Math.round(J * 100) + "%"; },
fim: function () { if (B) B.fim(); I(600); },
erro: function (J) { if (B) B.erro(J); else A.textContent = J; I(6000); }
};
},
_depoisPlanejar: function (w, x, y) {
y = y || {};
if (y.curto && w) { w.curto = true; w.titulo = "Ligar selecionados"; }
if (y.titulo && w) w.titulo = y.titulo;
if (w) w.doZero = !!y.doZero;
q._plano = w; q._planoUids = x;
if (!w.ok) { q.ultimo = { ok: false, erro: w.erro }; q._previa(null); q._cardMostrar(w); q._cardAbrir(); q._redesenhar(); f(w.erro); return w; }
var z = d(w.faltam);
if (z.length && !y.criarFaltantes) {
var A = "Faltam pontos: " + z.map(function (B) { return B.ambiente + " sem caixa sifonada"; }).join("; ") + ".";
if (!(a.document && a.document.body) || typeof q.perguntarFaltam === "function") {
if (!q._perguntarFaltam(A)) return q._faltamPosicionar(w);
} else {
w.aguardando = "faltam"; q._plano = w; q._cardMostrar(w);
f(A + " Escolha no cartão: Posicionar eu mesmo ou Deixar o sistema criar.");
return w;
}
}
return q._mostrarPrevia(w);
},
_mostrarPrevia: function (w) {
q._previa(w.ops);
q._cardMostrar(w); q._cardAbrir();
f("Prévia do traçado: " + w.resumo.tubos + " tubo(s), " + w.resumo.conexoes + " conexão(ões)" + (w.opcoes > 1 ? " — Tab alterna a opção (" + (w.indice + 1) + " de " + w.opcoes + ")" : (w.rapido ? " — Tab calcula as alternativas" : "")) + ". Enter aplica, Esc cancela.");
return w;
},
_faltamPosicionar: function (w) {
var x = d(w.faltam), y = "Faltam pontos: " + x.map(function (B) { return B.ambiente + " sem caixa sifonada"; }).join("; ") + ".";
q._plano = null; q._previa(null); q._cardFechar();
var z = x.map(function (B) { return "edit:" + B.ambienteId; });
try { var A = a.BIM; if (A && A.selecionar) A.selecionar(z); if (A && A.enquadrarUids) A.enquadrarUids(z); } catch (B) {}
q.ultimo = { ok: false, erro: y }; f("Faltam pontos: posicione a caixa sifonada em " + x.map(function (B) { return B.ambiente; }).join(", ") + " e trace de novo.");
q._redesenhar(); w.cancelado = "posicionar"; w.aguardando = null; return w;
},
resolverFaltam: function (w) {
var x = q._plano; if (!x || x.aguardando !== "faltam") return null;
if (w === "criar") { x.aguardando = null; x.criar = true; return q._mostrarPrevia(x); }
return q._faltamPosicionar(x);
},
_sigTracado: null, _avisouDesat: false, _ultimoAp: null,
_sigModelo: function (w) {
w = w || q._ctx(); if (!w) return "";
var x = { f: d(w.estado.familias).map(function (B) { return [B.id, B.famId, B.tipoId, B.x, B.y, B.z, B.rotY, B.inst]; }),
a: d(w.estado.ambientes).map(function (B) { return [B.id, B.calc && B.calc.area, B.calc && B.calc.contorno]; }) };
var y; try { y = JSON.stringify(x); } catch (B) { return String(j(w)); }
var z = 5381, A; for (A = 0; A < y.length; A++) z = ((z << 5) + z + y.charCodeAt(A)) | 0;
return String(z) + ":" + y.length;
},
desatualizado: function () { if (q._sigTracado == null || q._plano) return false; var w = q._ctx(); return !!w && q._sigModelo(w) !== q._sigTracado; },
_conferirDesatualizado: function () {
var w = q.desatualizado();
if (w && !q._avisouDesat) { q._avisouDesat = true; f("Traçado desatualizado: o modelo mudou depois do traçado. Use Traçar de novo (painel Instalações ou TA)."); q._redesenhar(); }
if (!w) q._avisouDesat = false;
return w;
},
_perguntarFaltam: function (w) {
if (typeof q.perguntarFaltam === "function") return !!q.perguntarFaltam(w);
if (typeof q.perguntar === "function") return !!q.perguntar(w);
try { if (a.confirm) return !!a.confirm(w); } catch (x) {}
return true;
},
tracarProjeto: function (w) { w = w || {}; w.uids = []; w.todos = true; return q.tracarAuto(w); },
tracarAmbiente: function (w) {
w = w || {};
var x = q._ctx(); if (!x) { f("Abra o BIM para traçar."); return null; }
var y = w.uids != null ? w.uids : q._sel(x);
if (!d(y).length && q._ultimoAp != null) y = ["edit:" + q._ultimoAp];
if (!d(y).length) { f("Traçar deste ambiente: clique no ambiente (ou num aparelho dele) e use de novo; ou escolha o projeto todo."); return null; }
w.uids = y; w.todos = true;
return q.tracarAuto(w);
},
_ambTracado: function (w, x) {
var y = b("HidKit"), z = b("HidAmbiente"); if (!y || !z || !w) return false;
var A = z.membros(w.estado, w.avaliarFam, w.ops, String(x).replace(/^edit:/, ""), null); if (!A) return false;
var B = {}, C = {}; B[A.id] = 1; d(A.fams).forEach(function (D) { B["amb" + D.id] = 1; });
d(w.estado.instalacoes && w.estado.instalacoes.trechos).forEach(function (D) { C[String(D.id)] = 1; });
return y.achatar(w.ops).some(function (D) { return !!D && D.op === "trecho" && D.amb != null && B[String(D.amb)] && C[String(D.id)] && D.ambParte !== "limpar"; });
},
refazerAmbiente: function (w, x) {
var y = q._ctx(), z = b("HidAmbiente"); if (!y || !z) { f("Abra o BIM para traçar."); return null; }
var A = q.escopo(y, w), B = {}; if (A.erro || !d(w).length) { f(A.erro || "Refazer só este ambiente: clique num aparelho dele e use de novo."); return null; }
A.aparelhos.forEach(function (D) { var E = z.membros(y.estado, y.avaliarFam, y.ops, D, null); d(E && E.fams).forEach(function (F) { B[String(F.id)] = 1; }); });
var C = { uids: Object.keys(B).map(function (D) { return "edit:" + D; }), titulo: "Refazer só este ambiente", comBarra: true }; Object.keys(x || {}).forEach(function (D) { C[D] = x[D]; });
return q.tracarAuto(C);
},
_temDestinosUsuario: function (w) {
var x = /^(caixa_sifonada|ralo_seco|ralo_sifonado|caixa_inspecao|caixa_gordura)$/, y = /^hid-caixa-(gordura|inspecao)/;
function z(A) { return d(A).some(function (B) { if (!B) return false; if (B.op === "lote") return !B.origem && z(B.ops); return !B.kit && !B.amb && !B.ambParte && !B.origem && ((B.op === "peca" && x.test(String(B.peca))) || (B.op === "familia" && y.test(String(B.famId)))); }); }
return z(w.ops);
},
_opcoesTab: function (w, x, y) {
var z = w.replano || {}, A = { uids: q._planoUids, opcaoRota: x, perguntarManual: false }; Object.keys(y || {}).forEach(function (B) { A[B] = y[B]; });
if (w.doZero) A.doZero = true;
if (z.respostas) A._respostas = z.respostas; if (z.par) A._tentativa = z.par; return A;
},
_replanejarTab: function (w, x, y) {
var z = w.base || w, A = q.planejar(q._opcoesTab(w, x, y)); if (A && A.ok) { A.indice = x; A.replano = w.replano; A.base = z; A.doZero = w.doZero; }
return A;
},
_mostrarOpcao: function (w) { if (q._plano && q._plano.curto) { w.curto = true; w.titulo = q._plano.titulo; } if (q._plano && q._plano.titulo) w.titulo = q._plano.titulo; q._plano = w; q._previa(w.ops); q._cardMostrar(w); return true; },
_podeComparar: function (w) { return !!(b("HidOpcoes") && w && w.ok && !w.soCaimento && !w.simples && !w.parado && typeof w.alternar !== "function" && (w.opcoes > 1 || w.rapido) && !w.comparacao); },
compararOpcoes: function () {
var w = q._plano, x = b("HidOpcoes"); if (!q._podeComparar(w) || q._tracando) return null;
var y = !!(a.document && a.document.body), z = { pedido: null }, A = y ? q._barraTA(z, { titulo: "Comparando as opções", so: "cancelar", etapas: [{ id: "ta", peso: 9, rotulo: "Opções" }, { id: "mel", peso: 1, rotulo: "Preços" }] }) : null;
q._tracando = true; q._ctlComparar = z; var B = {}; B[w.indice] = w; if (w.base && w.base.indice !== w.indice) B[w.base.indice] = w.base;
function C() { var F = w.rapido && w.opcoes < 2 ? 2 : w.opcoes; for (var G = 0; G < F; G++) if (!B[G]) return G; return -1; }
function D(F) { q._tracando = false; q._ctlComparar = null; if (A) { if (F && !F.cancelado) A.erro("Comparar opções não terminou: " + (F.message || F)); else if (F) A.some(); else A.fim(); } if (F) f(F.cancelado ? "Comparação cancelada. A prévia continua a mesma." : "Comparar opções não terminou: " + (F.message || F)); }
function E() {
var F = C(); if (F < 0) return Promise.resolve();
var G = Math.max(2, w.opcoes), H = q._opcoesTab(w, F, w.rapido ? { rapido: false } : null); H._ctl = z;
return q.planejarPassos(H, function (I, J) { if (A) A.avisa((F + I) / G, "Opção " + (F + 1) + " de " + G + ". " + J); }).then(function (I) {
if (!I || !I.ok) { if (F === 1 && w.rapido) { w.opcoes = 1; w.rapido = false; return null; } B[F] = { falhou: true, erro: I && I.erro }; return E(); }
if (w.rapido) { w.rapido = false; w.opcoes = I.opcoes; }
if (I.opcoes < 2) { w.opcoes = 1; return null; } I.replano = w.replano; I.base = w.base || w; I.indice = F; I.doZero = w.doZero; B[F] = I; return E();
});
}
return E().then(function () { if (A) A.avisa(0.98, "Medindo o custo no orçamento"); return q._basePreco(); }).then(function (F) {
D(null); if (q._plano !== w) return null;
var G = Object.keys(B).map(Number).sort(function (H, I) { return H - I; }).map(function (H) { return B[H]; }).filter(function (H) { return H && H.ok; });
if (G.length < 2) { f("Só há um caminho possível para este traçado: não há o que comparar."); q._cardMostrar(w); return null; }
return q._compararPlanos(w, G, F);
})["catch"](function (F) { D(F || new Error("motivo desconhecido")); return null; });
},
_compararPlanos: function (w, x, y) {
var z = b("HidOpcoes"), A = b("BimEdit"), B = q._ctx(), C = a.OrcModeloUI; if (!B) return null;
var D = x.map(function (I) { return z.medir({ plano: I, indice: I.indice, estado: A.aplicar(B.ops.concat([{ op: "lote", id: "previa", ops: I.ops }])), avaliarFam: B.avaliarFam, custo: y ? { base: y, opcoes: C && C.opcoes ? C.opcoes() : {} } : null }); });
var E = { planos: x, medidas: D, r: z.comparar(D), minis: z.mini(D), base: y ? (C && C.rotuloBase ? C.rotuloBase() : "base de preços carregada") : null };
var F = a.document && a.document.getElementById && a.document.getElementById("hid-tracar"); if (F && F.style) F.style.width = "min(" + (x.length > 2 ? 560 : 470) + "px,calc(100vw - 32px))";
x.forEach(function (I) { I.comparacao = E; I.opcoes = Math.max(I.opcoes, x.length); if (w.titulo) I.titulo = w.titulo; });
q._cardMostrar(w); q._cardAbrir();
if (F && F.style && F.getBoundingClientRect && a.innerWidth) { var G = F.getBoundingClientRect(), H = G.right + 16 - a.innerWidth; if (H > 0) F.style.left = Math.max(8, G.left - H) + "px"; }
f("Opções lado a lado. Clique numa coluna para ver a opção no 3D; a indicada é a " + (D[E.r.indicada].indice + 1) + ": " + E.r.motivo + "."); return E;
},
ESPERA_BASE_MS: 30000,
_basePreco: function () {
var w = a.OrcModeloUI; if (!w || !w.base) return Promise.resolve(null);
return new Promise(function (x) {
var y = null; try { y = w.base(); } catch (C) { y = null; } if (y || !w.carregarBase) { x(y); return; }
var z = Date.now(), A = false; function B(C) { if (A) return; A = true; x(C); }
try { w.carregarBase(function () { var C = null; try { C = w.base(); } catch (D) { C = null; } B(C); }); } catch (C) { B(null); return; }
(function C() { if (A) return; if (!w._carregando || Date.now() - z > q.ESPERA_BASE_MS) { var D = null; try { D = w.base(); } catch (E) { D = null; } B(D); return; } setTimeout(C, 250); })();
});
},
verOpcao: function (w) { var x = q._plano && q._plano.comparacao; if (!x || !x.planos[w]) return false; if (x.planos[w] === q._plano) return true; f("Traçar automaticamente: opção " + (x.planos[w].indice + 1) + " no 3D."); return q._mostrarOpcao(x.planos[w]); },
_comparacaoHtml: function (w) {
var x = w.comparacao, y = b("HidOpcoes"); if (!x || !y) return ""; var z = x.medidas, A = x.r.melhor, B = b("HidHidraulica");
function C(F, G) { return Number(F).toFixed(G).replace(".", ","); }
function D(F, G, H) { return '<div class="hidtr-cmp-r" role="row"><span role="rowheader">' + F + "</span>" + z.map(function (I, J) { var K = H(I), L = d(A[G]).indexOf(J) >= 0; return '<span role="cell" class="' + (L ? "melhor " : "") + (x.planos[J] === w ? "atual" : "") + '" data-hid-tr-cmp="' + G + J + '"' + (K.dica ? ' title="' + e(K.dica) + '"' : "") + ">" + (K.ruim ? '<b class="ruim">' + e(K.t) + "</b>" : "<b>" + e(K.t) + "</b>") + (K.s ? "<small>" + e(K.s) + "</small>" : "") + "</span>"; }).join("") + "</div>"; }
var E = '<section class="hidtr-cmp" data-hid-tr-comparacao="' + z.length + '" style="--n:' + z.length + '" role="table" aria-label="Opções lado a lado"><div class="hidtr-cmp-r hidtr-cmp-cab" role="row"><span role="columnheader">Opções lado a lado</span>' + z.map(function (F, G) {
var H = x.planos[G] === w; return '<button type="button" role="columnheader" data-hid-tr="cmp-ver" data-n="' + G + '" class="' + (H ? "atual" : "") + '" aria-pressed="' + H + '" title="Ver esta opção no 3D">' + x.minis[G] + "<b>" + (F.indice + 1) + ". " + e(F.nome) + "</b><small>" + (H ? "No 3D agora" : "Ver no 3D") + "</small></button>"; }).join("") + "</div>";
E += D("Corrigir no traçado", "corrigir", function (F) { return { t: F.corrigir ? String(F.corrigir) : "nada", ruim: F.corrigir > 0 }; });
E += D("Choques", "choques", function (F) { return F.choques ? { t: F.choques.length ? String(F.choques.length) : "nenhum", ruim: F.choques.length > 0, dica: F.choques.map(function (G) { return G.texto; }).join("; ") } : { t: "não medido" }; });
E += D("Pior pressão", "pressao", function (F) { if (!F.pressao) return { t: "não medida", dica: "Sem caixa d'água ligada ao traçado não há pressão a calcular." }; var G = B && B.kpaParaM ? B.kpaParaM(F.pressao.pdin) : null; return { t: C(F.pressao.pdin, 1) + " kPa", s: "mínima " + C(F.pressao.pmin, 0) + " kPa", ruim: !F.pressao.ok, dica: (F.pressao.aparelho ? F.pressao.aparelho + ". " : "") + (G != null ? C(G, 2) + " mca" : "") }; });
E += D("Custo", "custo", function (F) { return F.custo ? { t: y.reais(F.custo.total), s: F.custo.semPreco.length ? F.custo.semPreco.length + " sem preço" : "", dica: F.custo.itens + " itens" + (F.custo.semPreco.length ? ". Sem preço na base: " + F.custo.semPreco.join("; ") : "") } : { t: "sem base" }; });
E += D("Conexões", "conexoes", function (F) { return { t: String(F.conexoes) }; }) + D("Tubo", "metros", function (F) { return { t: C(F.metros, 1) + " m" }; });
return E + '</section><p class="hidtr-cmp-ind" data-hid-tr-indicada="' + x.r.indicada + '">Indicada: <b>opção ' + (z[x.r.indicada].indice + 1) + "</b>. " + e(x.r.motivo.charAt(0).toUpperCase() + x.r.motivo.slice(1)) + '.</p><p class="muted">' + (x.base ? "Custo direto, sem BDI, só do que a opção põe. " + e(x.base) + "." : "Sem custo: a base de preços não carregou. Abra Tabelas de Preço, escolha o estado e compare de novo.") + " Na figura, o que muda entre as opções aparece forte.</p>";
},
alternarOpcao: function () {
if (q._plano && q._plano.soCaimento) return false;
var w = q._plano; if (!w || !w.ok) return false;
if (typeof w.alternar === "function") return w.alternar();
if (q._tracando) return false;
if (w.comparacao) { var x = w.comparacao.planos; return q.verOpcao((x.indexOf(w) + 1) % x.length); }
if (w.rapido && w.opcoes < 2) {
f("Traçar automaticamente: calculando as alternativas…");
var y = q._replanejarTab(w, 1, { rapido: false });
if (!y.ok || y.opcoes < 2) { f("Não há outra opção de traçado para este ambiente."); return false; }
w.rapido = false; w.opcoes = y.opcoes;
return q._mostrarOpcao(y);
}
if (w.opcoes < 2) return false;
var z = (w.indice + 1) % w.opcoes;
f("Traçar automaticamente: opção " + (z + 1) + " de " + w.opcoes + "…");
if (w.base && w.base.indice === z) return q._mostrarOpcao(w.base);
var A = q._replanejarTab(w, z);
if (!A.ok) { f(A.erro); return false; }
return q._mostrarOpcao(A);
},
aplicarTracado: function () {
var w = q._plano, x = q._ctx(); if (!w || !w.ok || !x || w.aguardando) return null;
if (w.soCaimento) { var y = d(q._planoUids); q.cancelarTracado(); return q.tracarAuto({ uids: y, todos: !y.length, comBarra: true }); }
if (q._ctlComparar) q._ctlComparar.pedido = "cancelar";
if (w.pressaoCores) { q._pressaoPrevia = false; q._pressaoOps = null; }
var z = w.criterios && w.criterios.contagem ? w.criterios.contagem.dura : 0;
if (z && !q._confirmar("A prévia tem " + z + " PROIBIDO(s) de projetista:\n\n" + w.criterios.apontamentos.filter(function (G) { return G.gravidade === "dura"; }).slice(0, 4).map(function (G) { return "• " + G.titulo + ": " + G.texto; }).join("\n") +
"\n\nCorrija o modelo (mova o aparelho, a janela/porta ou use outra opção com Tab) e trace de novo.\n\nAplicar mesmo assim? (decisão do RT)")) { f("Traçado NÃO aplicado: há " + z + " proibido(s) de projetista na prévia."); return null; }
if (j(x) !== w.opsNaProposta) { q.cancelarTracado(); f("O modelo mudou depois da prévia: clique Traçar automaticamente de novo."); return null; }
if (w.escopo && w.escopo.tipo === "corrigir" && !q._confirmarDn(x, w.ops, w.titulo || "Corrigir")) { f("Correção NÃO aplicada: os diâmetros desenhados ficam como estão."); return null; }
q._previa(null); q._cardFechar();
var A = q._gravar(x, w.ops, w.prefixo || "hidtracar");
q._plano = null;
q.ultimo = { ok: A, resumo: { kits: w.kits, removidos: [], ambientes: w.ambientes, redes: w.redes }, quando: new Date().getTime(), tracado: w.resumo, criterios: w.criterios || null };
if (A && d(w.piscinas).length) { try { var B = b("HidPiscinaUI"); if (B && B.aposTracar) B.aposTracar(w.piscinas); } catch (G) {} }
try { var C = a.BimInstUI, D = q._ctx(); if (A && C && C.criterios && D) { C._crit = C.criterios(D.estado, D.avaliarFam); if (C.achadosCorr) C._achados = C.achadosCorr({ estado: D.estado }); } } catch (G) {}
try { var E = a.BimInstUI; if (A && E && E.aposTracarIfc) E.aposTracarIfc(); } catch (G) {}
if (w.limpar) { if (A) { q._sigTracado = null; q._avisouDesat = false; } f(A ? "Traçado apagado: " + w.textos.join("; ") + ". Louças e metais ficaram. Ctrl+Z volta tudo." : "O editor recusou apagar o traçado."); q._redesenhar(); return q.ultimo; }
if (w.escopo && w.escopo.tipo === "caminho") { f(A ? "Caminho apagado: " + w.textos.join("; ") + ". Ctrl+Z volta tudo." : "O editor recusou apagar o caminho."); q._redesenhar(); return q.ultimo; }
if (w.escopo && w.escopo.tipo === "corrigir") { f(A ? "Correção aplicada: " + d(w.textos).join("; ") + ". Ctrl+Z desfaz tudo." : "O editor recusou a correção."); try { var F = a.BimInstUI; if (A && F && F.verificarSistemas) F.verificarSistemas(); } catch (G) {} q._redesenhar(); return q.ultimo; }
f(A ? "Traçado aplicado: " + w.resumo.tubos + " tubo(s) (" + String(w.resumo.metros).replace(".", ",") + " m), " + w.resumo.conexoes + " conexão(ões), " + w.resumo.kits + " kit(s), " + w.resumo.ambientes + " ambiente(s)" + (w.resumo.pontasNovas.length ? " — " + w.resumo.pontasNovas.length + " ponta(s) solta(s)" : ", nenhuma ponta solta") + (d(w.resumo.caixasNovas).length ? ". Criei a caixa sifonada " + w.resumo.caixasNovas.join(", ") : "") + ". Ctrl+Z desfaz tudo." : "O editor recusou o traçado.");
if (A) { q._sigTracado = q._sigModelo(); q._avisouDesat = false; }
q._redesenhar();
if (A && !w.barrilete && !(w.escopo && w.escopo.tipo === "corrigir")) { try { q.ligarCaixaPendente(); } catch (G) {} }
return q.ultimo;
},
trocarDoZero: function (w) {
var x = q._plano; if (!x || q._tracando) return false; var y = q._planoUids, z = x.titulo; q._previa(null);
q.tracarAuto({ uids: y, todos: true, doZero: !!w, comBarra: true, titulo: z }); return true;
},
_temTubos: function () { var w = q._ctx(), x = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1 }; return !!w && d(w.estado.instalacoes && w.estado.instalacoes.trechos).some(function (y) { return y && x[y.sistema]; }); },
refazerAjustados: function () {
var w = q._plano; if (!w || !w.ok) return false; var x = q._planoUids;
q._previa(null); q.tracarAuto({ uids: x, todos: true, refazerEditados: true, doZero: !!w.doZero, comBarra: true });
return true;
},
removerDuplicado: function (w) {
var x = b("HidKit"), y = b("BimEdit"), z = q._ctx(); if (!z || !w || !x || !y) return false;
var A = [{ op: "apagar", id: String(w) }], B = y.aplicar(z.ops.concat(A));
x.reconciliar({ estado: B, avaliarFam: z.avaliarFam, ops: z.ops }).forEach(function (E) { if (E.acao === "remover" && E.famInst === String(w)) E.ops.forEach(function (F) { A.push(F); }); });
q._previa(null);
var C = q._gravar(z, A, "hiddup");
f(C ? "Aparelho duplicado " + w + " removido (Ctrl+Z desfaz). Refazendo a prévia…" : "O editor recusou remover " + w + ".");
if (C) { var D = d(q._planoUids).filter(function (E) { return String(E).replace(/^edit:/, "") !== String(w); }); q.tracarAuto({ uids: D, todos: true }); }
return C;
},
critMostrar: function (w) {
var x = q._plano, y = x && x.criterios && x.criterios.apontamentos[w], z = a.BIM; if (!y) return false;
var A = (y.obstaculo ? [y.obstaculo] : []).concat(y.ids).map(function (B) { return "edit:" + B; });
try { if (z && z.selecionar) z.selecionar(A); } catch (B) {}
try { if (z && z.enquadrarUids) z.enquadrarUids(A); } catch (B) {}
f(y.titulo + ": " + y.texto);
return true;
},
soltaMostrar: function (w) {
var x = q._plano, y = x && x.resumo && d(x.resumo.soltas)[w], z = a.BIM, A = a.ProblemaCard; if (!y) return false;
var B = false;
try { if (A && A.mostrarNo3D) { A.mostrarNo3D([y.trecho]); B = true; } } catch (D) {}
if (!B) { var C = ["edit:" + y.trecho]; try { if (z && z.selecionar) z.selecionar(C); } catch (D) {} try { if (z && z.enquadrarUids) z.enquadrarUids(C); } catch (D) {} }
f("Ponta solta: " + y.trecho + (y.continua ? " (marcada como espera, mas não é espera permitida)" : ""));
return true;
},
avisoMostrar: function (w) {
var x = d(q._avisosCard)[w], y = a.BIM; if (!x) return false;
var z = d(x.o.elementos).map(function (A) { return "edit:" + A; });
try { if (y && y.selecionar) y.selecionar(z); } catch (A) {}
try { if (y && y.enquadrarUids) y.enquadrarUids(z); } catch (A) {}
f(x.o.texto);
return true;
},
avisoCorrigir: function (w) {
var x = d(q._avisosCard)[w], y = q._plano, z = q._ctx(); if (!x || !x.o.acao || !y || !y.ok || !z) return false;
var A = x.o.acao;
if (A.tipo === "dn") {
var B = 0; d(A.mudancas).forEach(function (D) { y.ops.forEach(function (E) { if (E && E.op === "trecho" && String(E.id) === String(D.id) && Number(E.dn) < Number(D.para)) { E.dn = D.para; B++; } }); });
y.pendencias = y.pendencias.filter(function (D) { return D !== x.o; }); y.avisos = y.avisos.filter(function (D) { return D !== x.o; });
q._previa(y.ops); q._cardMostrar(y);
f(B ? "Corrigido na prévia: " + A.texto + ". Enter aplica." : "Nada a mudar: os trechos já têm o DN.");
return B > 0;
}
if (A.tipo === "guia") { q.avisoMostrar(w); f("Corrigir: " + A.texto); try { if (a.UI && a.UI.toast) a.UI.toast(A.texto, "info"); } catch (D) {} return true; }
if (A.tipo !== "ops" || !d(A.ops).length) return false;
q._previa(null);
var C = q._gravar(z, A.ops, "hidgas");
f(C ? "Corrigido: " + A.texto + " (Ctrl+Z desfaz). Refazendo a prévia…" : "O editor recusou a correção (" + A.texto + ").");
if (C) q.tracarAuto({ uids: q._planoUids || [], todos: true });
return C;
},
cancelarTracado: function () { if (q._ctlComparar) q._ctlComparar.pedido = "cancelar"; q._previa(null); q._cardFechar(); q._plano = null; if (q._pressaoPrevia) { q._pressaoPrevia = false; q.mostrarPressao(null); } return true; },
_juntarCores: function (w) {
var x = d(w && w.pressao).filter(function (z) { return z && z.cores; }); if (!x.length) return null;
var y = { pontos: [], cores: {}, contagem: { verde: 0, amarelo: 0, vermelho: 0, pendente: 0 }, sugestoes: [], caixas: [] };
x.forEach(function (z) {
y.caixas.push(z.caixa);
d(z.cores.pontos).forEach(function (A) { y.pontos.push(A); });
Object.keys(z.cores.cores || {}).forEach(function (A) { y.cores[A] = z.cores.cores[A]; });
["verde", "amarelo", "vermelho", "pendente"].forEach(function (A) { y.contagem[A] += Number(z.cores.contagem && z.cores.contagem[A]) || 0; });
d(z.sugestoes).forEach(function (A) { y.sugestoes.push(A); });
});
return y;
},
_conferirCoresVelhas: function () {
if (!q._pressaoAtual || q._pressaoPrevia) return false;
if (a.HidVistaCalcUI && a.HidVistaCalcUI.ligada) return false;
var w = c(), x = null; try { x = w && w.editarOps ? w.editarOps().length : null; } catch (y) { x = null; }
if (x == null) return false;
if (q._pressaoOps == null) { q._pressaoOps = x; return false; }
if (x === q._pressaoOps) return false;
q._pressaoAtual = null; q._pressaoOps = null;
setTimeout(function () { q.mostrarPressao(null); f("Cores de pressão limpas: o modelo mudou — use \"Pressão em cores\" de novo."); }, 0);
return true;
},
mostrarPressao: function (w) {
var x = a.BimInstUI, y = a.HidPressaoCores ? a.HidPressaoCores.HEX : {};
q._pressaoAtual = w || null;
try { var z = c(); q._pressaoOps = w && z && z.editarOps ? z.editarOps().length : null; } catch (B) { q._pressaoOps = null; }
if (!x) return w;
x._corVerif = w ? w.cores : null;
x._marcasPressao = w ? w.pontos.filter(function (B) { return B.cor && B.pos; }).map(function (B) { return { id: B.famInst, x: B.pos.x, y: B.pos.y, z: B.pos.z, cor: y[B.cor] || B.cor, texto: B.motivo }; }) : null;
try { var A = c(); if (A && A.editarReconstruir) A.editarReconstruir(); } catch (B) {}
return w;
},
conferirPressao: function (w) {
var x = b("HidKit"), y = b("BimEdit"), z = b("HidBarrilete"), A = q._ctx(); if (!x || !y || !z || !A) return null;
var B = z.anteriores(x.achatar(A.ops), w).map(function (F) { return { op: "apagar", id: F }; }), C = A.ops.concat([{ op: "lote", id: "previa", ops: B }]);
var D = z.montar({ estado: y.aplicar(C), avaliarFam: A.avaliarFam, ops: C, parametros: q.parametros(), caixa: w, pressao: true, oferta: false, programa: q._programa() });
var E = q._juntarCores(D); q.mostrarPressao(E);
if (!E) { f("Pressão em cores: sem pontos calculados (a caixa precisa de barrilete e aparelhos ligados)."); return null; }
f("Pressão: " + E.contagem.verde + " ponto(s) verde(s), " + E.contagem.amarelo + " amarelo(s), " + E.contagem.vermelho + " vermelho(s)." + (E.sugestoes.length ? " " + E.sugestoes[0].texto : ""));
return E;
},
_pressaoHtml: function (w) {
var x = a.HidPressaoCores ? a.HidPressaoCores.HEX : {}, y = { vermelho: 0, amarelo: 1, pendente: 2, verde: 3 };
function z(C) { return '<span aria-hidden="true" style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + (x[C] || "#999") + ';margin-right:4px;vertical-align:middle"></span>'; }
var A = '<p data-hid-tr-pressao="' + w.contagem.verde + "/" + w.contagem.amarelo + "/" + w.contagem.vermelho + '"><b>Pressão nos pontos:</b> ' + ["verde", "amarelo", "vermelho"].concat(w.contagem.pendente ? ["pendente"] : []).map(function (C) { return z(C) + w.contagem[C] + " " + C; }).join(" · ") + "</p>";
var B = w.pontos.filter(function (C) { return C.cor; }).sort(function (C, D) { return y[C.cor] - y[D.cor]; });
if (B.length) A += '<details data-hid-tr-pontos' + (w.contagem.vermelho ? " open" : "") + '><summary>Cada ponto</summary><ul style="list-style:none;padding-left:0">' + B.slice(0, q.MAX_AVISOS * 3).map(function (C) { return '<li data-cor="' + C.cor + '" title="' + e("mínima: " + (C.fontePmin || "") + (C.fontePmax ? "; máxima: " + C.fontePmax : "")) + '">' + z(C.cor) + e(C.famInst + ": " + C.motivo) + "</li>"; }).join("") + "</ul></details>";
w.sugestoes.forEach(function (C) { A += '<p data-hid-tr-sug="' + C.tipo + '" class="' + (C.tipo === "pressurizador" && !C.modelo ? "hid-pend" : "") + '">' + e(C.texto) + "</p>"; });
A += '<p><button type="button" class="btn sm" data-hid-tr="conectar" title="Liga os aparelhos que ainda estão sem tubo (o Traçar automaticamente só neles)">Conectar aparelhos soltos</button></p>';
return A;
},
soltos: function (w) {
w = w || q._ctx(); var x = b("BimInst"); if (!w || !x) return [];
var y = null; try { y = x.rede(w.estado, w.avaliarFam); } catch (A) { y = null; }
var z = {}; d(y && y.conectoresLivres).forEach(function (A) { if (A && A.sistema === "agua_fria") z[String(A.famInst)] = 1; });
return q._aparelhosDe(w).map(function (A) { return String(A && A.id != null ? A.id : A).replace(/^edit:/, ""); }).filter(function (A) { return z[A]; });
},
conectarSoltos: function () {
var w = q._ctx(); if (!w) return null;
var x = q.soltos(w);
if (!x.length) { f("Conectar: todos os aparelhos já estão ligados."); return { ok: true, ids: [] }; }
if (q._plano) { q._previa(null); q._cardFechar(); q._plano = null; }
f("Conectar: ligando " + x.length + " aparelho(s) solto(s).");
return q.tracarAuto({ uids: x.map(function (y) { return "edit:" + y; }), todos: true });
},
_previa: function (w, x) { var y = c(); try { if (y && y.editarPreviaInst) y.editarPreviaInst(w && w.length ? w : null, x || { sistemas: true }); } catch (z) {} q._previaPlanta(w); },
_previaPlanta: function (w) {
var x = a.document, y = a.Bim2D, z = a.BimInstCon, A = b("BimInst"); if (!x || !y || !z || !z.noDesenho) return;
[].slice.call(x.querySelectorAll("g[data-hidtr-previa]")).forEach(function (D) { if (D.parentNode) D.parentNode.removeChild(D); });
if (!w || !w.length) return;
var B = (q._plano && q._plano.resumo && q._plano.resumo.caixaPosta) || {};
var C = []; try { C = y.plantasAbertas() || []; } catch (D) { C = []; }
C.forEach(function (D) {
var E = x.querySelector('.bim-tela[data-vista="' + D + '"] .d2-vista-tela svg'), F = null; try { F = y.def(D); } catch (N) {}
if (!E || !F) return;
var G = "http://www.w3.org/2000/svg", H = x.createElementNS(G, "g"), I = 0;
H.setAttribute("data-hidtr-previa", "1"); H.setAttribute("style", "pointer-events:none"); H.setAttribute("opacity", "0.75");
function J(N) { try { return z.noDesenho(F, N); } catch (O) { return null; } }
var K = b("HidCores"), L = function (N) { if (q._plano && q._plano.limpar) return "#d93025"; return (K && N && K.doSistema(N)) || "#38bdf8"; };
function M(N, O) { var P = x.createElementNS(G, N); Object.keys(O).forEach(function (Q) { P.setAttribute(Q, O[Q]); }); H.appendChild(P); I++; }
w.forEach(function (N) {
if (!N) return;
if (N.op === "trecho" && N.p1 && N.p2) {
var O = J(N.p1), P = J(N.p2), Q = Math.max(i(N.dn) / 1000, 0.025);
if (!O || !P) return;
if (Math.abs(O.x - P.x) + Math.abs(O.y - P.y) < Q / 2) M("circle", { cx: O.x, cy: O.y, r: Q / 2 + 0.01, fill: L(N.sistema), stroke: "#0b5d80", "stroke-width": 0.01 });
else M("line", { x1: O.x, y1: O.y, x2: P.x, y2: P.y, stroke: L(N.sistema), "stroke-width": Q, "stroke-linecap": "round" });
} else if ((N.op === "peca" || N.op === "familia") && isFinite(i(N.x))) {
var R = J({ x: N.x, y: i(N.y), z: N.z }), S = N.op === "peca" ? i(((A && A.PECAS[N.peca]) || {}).r) || 0.05 : (B.id === N.id && i(B.raio)) || 0.08;
if (R) M("circle", { cx: R.x, cy: R.y, r: S, fill: "rgba(56,189,248,.35)", stroke: "#0b5d80", "stroke-width": 0.015 });
}
});
if (I) E.appendChild(H);
});
},
_perguntaHtml: function (w) {
var x = w.fracos.slice(0, q.MAX_AVISOS).map(function (z) { return z.nome + ": " + i(z.p).toFixed(1).replace(".", ",") + " kPa, precisa de " + i(z.min).toFixed(1).replace(".", ","); });
var y = '<div class="hidtr-perg" data-hid-tr-pergunta="' + e(w.caixa) + '"><p><b>' + (w.op ? "Posso subir a caixa d'água " + q._m2(w.subir) + " m?" : "A caixa d'água está baixa.") + "</b></p><p>" + (x.length ? "Falta pressão: " + e(x.join("; ")) : "Falta pressão na rede") + (x.length ? " kPa." : ".") + (w.op ? " Com o fundo da caixa a " + q._m2(w.y) + " m a pressão atende." : "") + (w.teto != null ? " Isso passa do limite de " + q._m2(w.teto) + " m que você pôs para ela." : "") + "</p>";
if (w.motivo) y += '<p class="hidtr-erro" data-hid-tr-semsubir>Não achei solução sem subir a caixa: ' + e(w.motivo) + ".</p>";
return y + '<div class="hidtr-perg-bt">' + (w.op ? '<button type="button" class="btn sm' + (w.teto != null ? "" : " primary") + '" data-hid-tr="caixa-subir">Subir a caixa ' + q._m2(w.subir) + " m</button>" : "") + (w.motivo ? "" : '<button type="button" class="btn sm' + (w.op && w.teto == null ? "" : " primary") + '" data-hid-tr="caixa-nao" title="Aumenta o tubo onde a pressão se perde; não bastando, põe um pressurizador do catálogo">Não, resolver sem subir</button>') + "</div></div>";
},
_cardHtml: function (w) {
var x = { esgoto: "Esgoto", agua_fria: "Água fria", agua_quente: "Água quente", ventilacao: "Ventilação", pluvial: "Pluvial" };
var y = '<div class="hidtr-cab"><b>' + e(w.titulo || "Traçar automaticamente") + '</b><button type="button" data-hid-tr="cancelar" title="Cancelar (Esc)" aria-label="Fechar">×</button></div>';
if (w.aguardando === "faltam") {
y = '<div class="hidtr-cab"><b>Faltam pontos</b><button type="button" data-hid-tr="cancelar" title="Cancelar" aria-label="Fechar">×</button></div>';
y += '<p data-hid-tr-faltam>Estes ambientes não têm caixa sifonada no modelo:</p><ul data-hid-tr-faltam-lista>' + d(w.faltam).map(function (O) { return "<li>" + e(O.ambiente) + " — sem caixa sifonada</li>"; }).join("") + "</ul>";
y += '<p class="muted">Posicione a caixa à mão (ela vira o destino fixo do ambiente) ou deixe o sistema criar uma — e o cartão final diz "Criei".</p>';
return y + '<div class="hidtr-bt"><button type="button" class="btn sm" data-hid-tr="faltam-posicionar">Posicionar eu mesmo</button><button type="button" class="btn sm primary" data-hid-tr="faltam-criar">Deixar o sistema criar</button></div>';
}
if (!w.ok) return y + '<p class="hidtr-erro" data-hid-tr-erro>' + e(w.erro) + '</p><div class="hidtr-bt"><button type="button" class="btn sm" data-hid-tr="cancelar">Fechar</button></div>';
if (w.soCaimento) return y + q._caimentoHtml(w.caimento, true) + '<p class="muted">A conta usa a linha reta e o caminho pelos cantos, com o caimento mínimo de norma. Nada foi gravado.</p><div class="hidtr-bt"><button type="button" class="btn sm primary" data-hid-tr="aplicar">Traçar (Enter)</button><button type="button" class="btn sm" data-hid-tr="cancelar">Fechar (Esc)</button></div>';
if (w.simples) {
y += '<p data-hid-tr-resumo>' + (w.limpar ? "Sai o que está em vermelho, " + e(w.onde) + ":" : "O que está em vermelho sai (o tubo que passa por um tê é só encurtado):") + '</p><ul>' + d(w.textos).map(function (O) { return "<li><b>" + e(O) + "</b></li>"; }).join("") + "</ul>";
if (d(w.avisos).length) y += '<ul data-hid-tr-avisos>' + w.avisos.map(function (O) { return '<li class="hid-pend">' + e(O) + "</li>"; }).join("") + "</ul>";
if (w.limpar) y += '<p class="hidtr-ok" data-hid-tr-fica>Ficam as louças, os metais, a caixa d\'água e as caixas e ralos que você pôs.</p>' + (d(w.aMao).length ? '<p data-hid-tr-amao="' + w.aMao.length + '">' + (w.aMao.length === 1 ? "1 destes tubos foi desenhado" : w.aMao.length + " destes tubos foram desenhados") + ' à mão. <button type="button" class="btn sm" data-hid-tr="limpar-manter">Manter o que desenhei</button></p>' : w.manterAMao ? '<p class="muted">Os tubos desenhados à mão ficam.</p>' : "");
return y + '<div class="hidtr-bt"><button type="button" class="btn sm primary" data-hid-tr="aplicar">Apagar (Enter)</button><button type="button" class="btn sm" data-hid-tr="cancelar">Cancelar (Esc)</button></div>';
}
var z = w.resumo;
y += '<p data-hid-tr-resumo class="hidtr-nums">' + [[z.tubos, "tubo(s)"], [String(z.metros).replace(".", ","), "m de tubo"], [z.conexoes, "conexão(ões)"], [z.ambientes, "ambiente(s)"]].map(function (O) { return "<span><b>" + O[0] + "</b> " + O[1] + "</span>"; }).join(" ") + "</p>";
if (w.zero) y += '<p class="hidtr-parado" data-hid-tr-zero="' + w.zero.tubos + '"><b>Refeito do zero.</b> Ao aplicar, ' + (w.zero.tubos === 1 ? "sai 1 tubo que existe" : "saem os " + w.zero.tubos + " tubos que existem") + " hoje" + (w.zero.aMao.length ? " (" + w.zero.aMao.length + " " + (w.zero.aMao.length === 1 ? "desenhado" : "desenhados") + " à mão)" : "") + ". Louças e metais ficam.</p>";
if (!w.curto && !w.barrilete && !(w.escopo && w.escopo.tipo === "corrigir") && (w.doZero || q._temTubos())) y += '<label class="hidtr-zero"><input type="checkbox" data-hid-tr-dozero' + (w.doZero ? " checked" : "") + "> Desconsiderar o que já existe (refazer do zero)</label>";
if (z.caixaPosta) y += '<p class="hidtr-ok" data-hid-tr-caixa="' + e(z.caixaPosta.id) + '">' + e(z.caixaPosta.texto) + "</p>";
if (w.comparacao) y += q._comparacaoHtml(w);
else if (q._podeComparar(w)) y += '<p class="hidtr-cmp-bt"><button type="button" class="btn sm" data-hid-tr="comparar" title="Calcula os outros caminhos possíveis e põe lado a lado: tubo, conexões, choques, custo do orçamento e pressão no pior ponto">Comparar opções</button><span class="muted">' + (w.opcoes > 1 ? w.opcoes + " caminhos possíveis" : "Outros caminhos, lado a lado") + "</span></p>";
if (w.pergunta) y += q._perguntaHtml(w.pergunta);
var A = y.length;
if (w.incompleto) y += '<p class="hidtr-erro" data-hid-tr-incompleto="' + (w.aCorrigir || d(w.invariantes).length) + '">Traçado INCOMPLETO: ' + (w.aCorrigir || d(w.invariantes).length) + ' ponto(s) a corrigir, listados abaixo. Você pode aplicar o que ficou pronto e corrigir depois.</p>';
if (w.parado) y += '<p class="hidtr-parado" data-hid-tr-parado="' + w.parado.length + '"><b>Parei a seu pedido.</b> ' + (w.parado.length === 1 ? "Ficou" : "Ficaram") + " sem traçar: " + w.parado.map(function (O) { return e(O.nome) + (O.tinha ? " (o traçado anterior continua)" : ""); }).join("; ") + '. Depois de aplicar, clique num aparelho de cada um com o botão direito e use Traçar automaticamente.</p>';
if (w.tentativas) y += '<p class="' + (w.tentativas.serviu ? "hidtr-ok" : "muted") + '" data-hid-tr-tentativas="' + w.tentativas.feitas.length + '">' + e(w.tentativas.texto) + "</p>";
var B = b("HidCores");
y += '<ul class="hidtr-dn">' + Object.keys(z.dns).map(function (O) { return '<li><i style="background:' + ((B && B.doSistema(O)) || "#999") + '" aria-hidden="true"></i>' + e(x[O] || O) + " <span>DN " + z.dns[O].join(", ") + "</span></li>"; }).join("") + "</ul>";
if (w.pressaoCores) y += q._pressaoHtml(w.pressaoCores);
if (z.reaproveitadas.length) y += '<p class="hidtr-ok" data-hid-tr-reaproveita>Aproveitado do que você já pôs: ' + z.reaproveitadas.map(function (O) { return e(O.id) + " (" + e(O.papel) + ")"; }).join("; ") + ".</p>";
if (z.caixasNovas.length) y += '<p class="muted">Caixa sifonada nova: ' + e(z.caixasNovas.join(", ")) + ".</p>";
if (z.substituidas) y += '<p class="muted" data-hid-tr-refeito="' + z.substituidas + '">Refazer: ' + z.substituidas + " peça(s) do traçado anterior saem neste lote e dão lugar ao novo (um Ctrl+Z volta tudo).</p>";
var C = q._foraTexto(w.fora); if (C) y += '<p class="' + (C.ok ? "hidtr-fora" : "hidtr-erro") + '" data-hid-tr-fora="' + w.fora.itens.length + '">' + e(C.texto) + "</p>";
var D = Math.max(z.pontasNovas.length, d(z.soltas).length);
y += '<p class="' + (D ? "hidtr-erro" : "hidtr-ok") + '" data-hid-tr-pontas="' + D + '">' + (D ? D + " ponta(s) solta(s) — o traçado NÃO está pronto:" : (w.incompleto ? "Nenhuma ponta solta no que foi traçado." : "Pronto: nenhuma ponta solta.")) + "</p>";
if (d(z.soltas).length) y += '<ul class="hidtr-soltas" data-hid-tr-soltas>' + z.soltas.slice(0, q.MAX_AVISOS * 2).map(function (O, P) { return '<li class="hid-pend">' + e(O.trecho + " (" + (x[O.sistema] || O.sistema || "") + ") em " + [O.x, O.y, O.z].map(function (Q) { return String(Math.round(i(Q) * 100) / 100).replace(".", ","); }).join("; ") + (O.continua ? " — marcada como espera, mas não é espera permitida" : "")) + ' <button type="button" class="btn sm ghost" data-hid-tr="solta-ver" data-n="' + P + '">Mostrar no 3D</button></li>'; }).join("") + "</ul>";
y += q._caimentoHtml(w.caimento);
if (w.criterios) {
var E = w.criterios, F = { dura: "PROIBIDO", alerta: "Alerta", sugestao: "Sugestão" };
y += '<p data-hid-tr-crit="' + E.nota + '" class="' + (E.contagem.dura ? "hidtr-erro" : (E.apontamentos.length ? "" : "hidtr-ok")) + '">Qualidade do traçado: <b>' + E.nota + "/100</b> (" + e(E.conceito) + ")" + (E.apontamentos.length ? " — " + E.apontamentos.length + " apontamento(s) de projetista:" : " — nada que um projetista estranharia.") + "</p>";
if (E.apontamentos.length) y += '<ul class="hidtr-crit">' + E.apontamentos.slice(0, q.MAX_AVISOS * 2).map(function (O, P) {
return '<li class="' + (O.gravidade === "dura" ? "hid-pend" : "") + '" title="' + e(O.porque + " Fonte: " + O.fonte) + '"><b>' + F[O.gravidade] + " · " + e(O.titulo) + ":</b> " + e(O.texto) + ' <button type="button" class="btn sm ghost" data-hid-tr="crit-ver" data-n="' + P + '">Mostrar</button></li>';
}).join("") + "</ul>";
}
q._avisosCard = w.pendencias.filter(function (O) { return !(w.pergunta && O.chave === "bar.pressao_baixa"); }).map(function (O) { return { o: O, k: "pend" }; }).concat(w.avisos.map(function (O) { return { o: O, k: "aviso" }; }));
var G = q._avisosCard.map(function (O, P) { return { t: O.o.texto, k: O.k, acao: O.o.acao || null, i: P, els: d(O.o.elementos), feito: !!O.o.corrigido, topo: !!O.o.topo, info: q.INFORMA.test(String(O.o.chave || "")) }; });
function H(O) { return (O.acao && O.acao.tipo === "refazer" ? ' <button type="button" class="btn sm ghost" data-hid-tr="refazer" title="' + e(O.acao.texto) + '">Refazer também</button>' : "") + (O.acao && (O.acao.tipo === "ops" || O.acao.tipo === "dn" || O.acao.tipo === "guia") ? ' <button type="button" class="btn sm" data-hid-tr="av-corrigir" data-n="' + O.i + '" title="' + e(O.acao.texto || "") + '">Corrigir</button>' : "") + (O.els.length ? ' <button type="button" class="btn sm ghost" data-hid-tr="av-ver" data-n="' + O.i + '">Mostrar no 3D</button>' : ""); }
G.filter(function (O) { return O.acao && O.acao.tipo === "remover"; }).forEach(function (O) { y += '<p class="hidtr-erro" data-hid-tr-dup="' + e(O.acao.id) + '">' + e(O.t) + ' <button type="button" class="btn sm" data-hid-tr="remover" data-id="' + e(O.acao.id) + '">Corrigir: ' + e(O.acao.texto) + "</button></p>"; });
G = G.filter(function (O) { return !(O.acao && O.acao.tipo === "remover"); });
G.sort(function (O, P) { return (/^A corrigir/.test(P.t) ? 1 : 0) - (/^A corrigir/.test(O.t) ? 1 : 0) || (P.acao ? 1 : 0) - (O.acao ? 1 : 0) || O.i - P.i; });
function I(O, P, Q, R) {
if (!O.length) return "";
var S = O.slice(0, q.MAX_AVISOS * 2);
return "<details" + (Q ? " open" : "") + " " + R + "><summary>" + P + " (" + O.length + ")</summary><ul>" + S.map(function (T) { return '<li class="' + (T.k === "pend" ? "hid-pend" : "") + '" data-hid-tr-aviso="' + T.i + '"><span class="hidtr-tx">' + e(T.t) + "</span>" + H(T) + "</li>"; }).join("") + "</ul>" + (O.length > S.length ? '<p class="muted">E mais ' + (O.length - S.length) + ". Todos aparecem no painel Instalações depois de aplicar.</p>" : "") + "</details>";
}
var J = G.filter(function (O) { return O.topo; }).map(function (O) { return '<div class="hidtr-perg" data-hid-tr-resposta><p>' + e(O.t) + "</p>" + H(O) + "</div>"; }).join("");
if (J) { y = y.slice(0, A) + J + y.slice(A); G = G.filter(function (O) { return !O.topo; }); }
var K = G.filter(function (O) { return O.feito; }), L = G.filter(function (O) { return !O.feito && O.info; }); G = G.filter(function (O) { return !O.feito && !O.info; });
var M = function (O) { return O.k === "pend" || !!O.acao && /^(ops|dn|guia|refazer)$/.test(O.acao.tipo); };
y += I(K, "Corrigi sozinho", true, "data-hid-tr-corrigi") + I(G.filter(M), "Precisa de você", true, "data-hid-tr-avisos") + I(L, "Para conferir na obra", false, "data-hid-tr-conferir") + I(G.filter(function (O) { return !M(O); }), "Como foi feito", G.length <= q.MAX_AVISOS / 2, "data-hid-tr-feito");
if (w.opcoes > 1 && !w.comparacao) y += '<p class="muted" data-hid-tr-opcao>Opção ' + (w.indice + 1) + " de " + w.opcoes + ' — <button type="button" class="btn sm ghost" data-hid-tr="opcao">Tab: outra opção</button></p>';
var N = w.criterios && w.criterios.contagem ? w.criterios.contagem.dura : 0;
y += '<div class="hidtr-bt"><button type="button" class="btn sm primary" data-hid-tr="aplicar"' + (N ? ' data-hid-tr-dura="' + N + '" title="Há proibido(s) de projetista: aplicar pede confirmação (decisão do RT)">Aplicar com proibido (RT)' : ">Aplicar (Enter)") + '</button><button type="button" class="btn sm" data-hid-tr="cancelar">Cancelar (Esc)</button></div>';
return y;
},
_encurtar: function (w) {
var x = w.ownerDocument, y = x.createElement("details"), z = x.createElement("summary"), A = w.querySelector(".hidtr-bt"), B = w.querySelectorAll("[data-hid-tr-aviso]").length;
if (!A) return;
y.setAttribute("data-hid-tr-detalhes", "1"); z.textContent = "Avisos e detalhes" + (B ? " (" + B + " aviso(s))" : ""); y.appendChild(z);
[].slice.call(w.children).forEach(function (C) {
if (C === A || C.matches(".hidtr-cab,.hidtr-cmp,.hidtr-cmp-ind,.hidtr-cmp-bt,[data-hid-tr-resumo],[data-hid-tr-caixa],[data-hid-tr-incompleto],[data-hid-tr-dup],.hidtr-erro,[data-hid-tr-soltas]")) return;
if (C.tagName === "DETAILS") C.removeAttribute("open");
y.appendChild(C);
});
if (y.children.length > 1) w.insertBefore(y, A);
},
_cardMostrar: function (w) {
var x = a.document; if (!x || !x.body) return;
var y = x.getElementById("hid-tracar");
if (!y) {
y = x.createElement("div"); y.id = "hid-tracar"; y.setAttribute("role", "dialog"); y.setAttribute("aria-label", "Traçar automaticamente — prévia");
y.style.cssText = "position:fixed;right:16px;top:120px;z-index:100000;width:min(360px,calc(100vw - 32px));max-height:70vh;overflow:auto;background:var(--surface,#fff);color:var(--texto,#1a1a1a);border:1px solid var(--border,#c3d0df);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.22);padding:0 12px;font-size:12.5px;line-height:1.45";
y.addEventListener("click", function (B) {
var C = B.target && B.target.closest ? B.target.closest(".hidtr-tx") : null; if (C) { C.classList.toggle("aberto"); return; }
var D = B.target && B.target.closest ? B.target.closest("[data-hid-tr]") : null; if (!D) return;
var E = D.getAttribute("data-hid-tr");
if (E === "faltam-criar") q.resolverFaltam("criar"); else if (E === "faltam-posicionar") q.resolverFaltam("posicionar"); else if (E === "aplicar") q.aplicarTracado(); else if (E === "opcao") q.alternarOpcao(); else if (E === "comparar") q.compararOpcoes(); else if (E === "cmp-ver") q.verOpcao(Number(D.getAttribute("data-n"))); else if (E === "remover") q.removerDuplicado(D.getAttribute("data-id"));
else if (E === "crit-ver") q.critMostrar(Number(D.getAttribute("data-n")));
else if (E === "solta-ver") q.soltaMostrar(Number(D.getAttribute("data-n")));
else if (E === "refazer") q.refazerAjustados();
else if (E === "caixa-subir") q.responderCaixa("subir"); else if (E === "caixa-nao") q.responderCaixa("nao");
else if (E === "limpar-manter") q.apagarTracado({ uids: q._planoUids, manterAMao: true });
else if (E === "cai-ver") q.caimentoMostrar(Number(D.getAttribute("data-n")), D.getAttribute("data-j") != null ? Number(D.getAttribute("data-j")) : null);
else if (E === "conectar") q.conectarSoltos();
else if (E === "av-ver") q.avisoMostrar(Number(D.getAttribute("data-n"))); else if (E === "av-corrigir") q.avisoCorrigir(Number(D.getAttribute("data-n"))); else q.cancelarTracado();
});
y.addEventListener("change", function (B) { if (B.target && B.target.hasAttribute && B.target.hasAttribute("data-hid-tr-dozero")) q.trocarDoZero(B.target.checked); });
x.body.appendChild(y);
if (!x.getElementById("hid-tracar-css")) {
var z = x.createElement("style"); z.id = "hid-tracar-css";
z.textContent = "#hid-tracar .hidtr-cab{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}#hid-tracar .hidtr-cab button{background:transparent;border:0;font-size:18px;line-height:1;cursor:pointer;color:inherit;min-width:28px;min-height:28px}" +
"#hid-tracar p{margin:4px 0}#hid-tracar ul{margin:2px 0 4px;padding-left:18px}#hid-tracar .hidtr-ok{color:var(--ok,#1f7a3a)}#hid-tracar .hidtr-parado{padding:8px 10px;border-radius:8px;background:var(--surface-2,rgba(127,127,127,.1))}#hid-tracar .hidtr-erro{color:var(--erro,#b42318);font-weight:600}" +
"#hid-tracar .hidtr-bt{display:flex;gap:8px;justify-content:flex-end;margin-top:8px}#hid-tracar .hid-pend{color:var(--erro,#b42318)}" +
"#hid-tracar>.jn-barra{margin:0 -12px 8px;z-index:3;background-color:var(--surface,#fff);background-image:linear-gradient(var(--surface-2,#f1f5f9),var(--surface-2,#f1f5f9))}#hid-tracar.jn-adotada>.hidtr-cab{display:none}#hid-tracar:not(.jn-adotada){padding-top:8px}" +
"#hid-tracar>.hidtr-bt{position:sticky;bottom:0;z-index:2;margin:10px -12px 0;padding:8px 12px;background:var(--surface,#fff);border-top:1px solid var(--border,#d9e2ec)}" +
"#hid-tracar .hidtr-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:2px 0 8px}#hid-tracar .hidtr-nums span{background:var(--surface-2,#f1f5f9);border-radius:8px;padding:6px 4px;text-align:center;font-size:11px;line-height:1.25}#hid-tracar .hidtr-nums b{display:block;font-size:16px;font-variant-numeric:tabular-nums}" +
"#hid-tracar .hidtr-perg{margin:8px 0;padding:10px 12px;border-radius:8px;border:1px solid var(--accent,#0e6fb8);background:var(--surface-2,#f1f5f9)}#hid-tracar .hidtr-perg-bt{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}" +
"#hid-tracar .hidtr-zero{display:flex;gap:6px;align-items:center;margin:6px 0;cursor:pointer}#hid-tracar .hidtr-dn{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:4px 12px}#hid-tracar .hidtr-dn i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}#hid-tracar .hidtr-dn span{opacity:.75}" +
"#hid-tracar details{border-top:1px solid var(--border,#d9e2ec);margin-top:6px;padding-top:4px}#hid-tracar summary{cursor:pointer;font-weight:600;min-height:28px;display:flex;align-items:center}#hid-tracar details li{margin:0 0 8px}#hid-tracar details .btn{margin-top:2px}" +
"#hid-tracar [data-hid-tr-feito] .hidtr-tx{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer}#hid-tracar [data-hid-tr-feito] .hidtr-tx.aberto{display:block}" +
"#hid-tracar .hidtr-cai{list-style:none;padding:0;margin:4px 0}#hid-tracar .hidtr-cai>li{--c:var(--ok,#1f7a3a);border:1px solid var(--border,#d9e2ec);border-left:4px solid var(--c);border-radius:8px;padding:8px 10px;margin:0 0 8px}#hid-tracar .hidtr-cai>.hidtr-cai-nao{--c:var(--erro,#b42318)}#hid-tracar .hidtr-cai>.hidtr-cai-justo,#hid-tracar .hidtr-cai>.hidtr-cai-sob_laje{--c:#b45309}#hid-tracar .hidtr-cai>.hidtr-cai-sem_destino{--c:var(--muted,#64748b)}" +
"#hid-tracar .hidtr-ccab{display:flex;justify-content:space-between;align-items:center;gap:8px}#hid-tracar .hidtr-chip{color:var(--c);border:1px solid var(--c);border-radius:999px;padding:0 8px;font-size:11px;font-weight:600;white-space:nowrap}#hid-tracar .hidtr-cbar{position:relative;display:block;height:8px;border-radius:4px;background:var(--surface-2,#e8eef5);margin:8px 0 2px}#hid-tracar .hidtr-cbar i{display:block;height:100%;border-radius:4px;background:var(--c)}#hid-tracar .hidtr-cbar u{position:absolute;top:-3px;width:2px;height:14px;margin-left:-2px;background:var(--text,#1a1a1a)}" +
"#hid-tracar .hidtr-cmp{margin:8px 0 6px;border:1px solid var(--border,#d9e2ec);border-radius:10px;overflow:hidden}#hid-tracar .hidtr-cmp-r{display:grid;grid-template-columns:84px repeat(var(--n),minmax(0,1fr));align-items:stretch;border-top:1px solid var(--border,#e5ebf2)}#hid-tracar .hidtr-cmp-cab{border-top:0}#hid-tracar .hidtr-cmp-r>span{padding:6px 8px;display:flex;flex-direction:column;justify-content:center;font-variant-numeric:tabular-nums;min-width:0}#hid-tracar .hidtr-cmp-r>span:first-child{color:var(--muted,#64748b);font-size:11.5px}#hid-tracar .hidtr-cmp b{font-weight:600;overflow-wrap:anywhere}#hid-tracar .hidtr-cmp small{font-size:11px;opacity:.75}" +
"#hid-tracar .hidtr-cmp .melhor b{color:var(--ok,#1f7a3a)}#hid-tracar .hidtr-cmp .ruim{color:var(--erro,#b42318)}#hid-tracar .hidtr-cmp span.atual{background:var(--surface-2,#f1f5f9)}#hid-tracar .hidtr-cmp button{display:flex;flex-direction:column;gap:2px;text-align:left;font:inherit;font-size:12px;line-height:1.3;color:inherit;background:transparent;border:0;border-top:3px solid transparent;padding:6px 8px;cursor:pointer;min-width:0}#hid-tracar .hidtr-cmp button svg{width:100%;height:auto;display:block}#hid-tracar .hidtr-cmp button.atual{background:var(--surface-2,#f1f5f9);border-top-color:var(--accent,#0e6fb8)}#hid-tracar .hidtr-cmp button:hover{background:var(--surface-2,#f1f5f9)}#hid-tracar .hidtr-cmp button:focus-visible{outline:2px solid var(--accent,#0e6fb8);outline-offset:-2px}#hid-tracar .hidtr-cmp-bt{display:flex;align-items:center;gap:10px}" +
"#hid-tracar .hidtr-cnum{display:flex;justify-content:space-between;font-size:11px;font-variant-numeric:tabular-nums}#hid-tracar .hidtr-cmu{font-weight:600;margin-top:6px}#hid-tracar .hidtr-cai ul{margin-bottom:0}";
x.head.appendChild(z);
}
}
y.innerHTML = q._cardHtml(w);
if (w.curto && w.ok) q._encurtar(y);
y.style.display = "block";
try { if (a.JanelasFlut && JanelasFlut.adotar) JanelasFlut.adotar(y, { tipo: "hid-tracar", palco: true, titulo: w.titulo || "Traçar automaticamente", aoFechar: function () { q.cancelarTracado(); }, localizar: '[data-hid-tr="crit-ver"],[data-hid-tr="solta-ver"],[data-hid-tr="av-ver"],[data-hid-tr="cai-ver"]' }); } catch (B) {}
if (y.classList && y.classList.contains("jn-adotada")) { var A = y.querySelector(".hidtr-cab [data-hid-tr]"); if (A) A.parentNode.removeChild(A); }
if (q._cardDe !== w) { y.scrollTop = 0; q._cardDe = w; }
q._teclasTracado(true);
if (!q._tPrevPlanta && a.setInterval) q._tPrevPlanta = a.setInterval(function () {
var B = a.document, C = a.Bim2D; if (!q._plano || !q._plano.ok || !B || !C) return;
var D = false; try { (C.plantasAbertas() || []).forEach(function (E) { var F = B.querySelector('.bim-tela[data-vista="' + E + '"] .d2-vista-tela svg'); if (F && !F.querySelector("g[data-hidtr-previa]")) D = true; }); } catch (E) {}
if (D) q._previaPlanta(q._plano.ops);
}, q.REPINTAR_MS);
},
REPINTAR_MS: 600,
_cardAbrir: function () { try { if (a.JanelasFlut && JanelasFlut.abertas().some(function (w) { return w.tipo === "hid-tracar" && w.estado === "min"; })) JanelasFlut.restaurar("hid-tracar"); } catch (w) {} },
_cardFechar: function () { var w = a.document, x = w && w.getElementById("hid-tracar"); if (x) x.style.display = "none"; q._teclasTracado(false); if (q._tPrevPlanta) { a.clearInterval(q._tPrevPlanta); q._tPrevPlanta = null; } },
_teclasTracado: function (w) {
var x = a.document; if (!x || !a.addEventListener) return;
if (!q._kTr) q._kTr = function (y) {
var z = x.getElementById("hid-tracar"); if (!z || z.style.display === "none") return;
var A = y.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(A.tagName || "")) return;
var B = y.key;
if (B !== "Tab" && B !== "Enter" && B !== "Escape") return;
y.preventDefault(); y.stopPropagation(); if (y.stopImmediatePropagation) y.stopImmediatePropagation();
if (q._plano && q._plano.aguardando === "faltam") { if (B === "Escape") q.resolverFaltam("posicionar"); return; }
if (B === "Tab") q.alternarOpcao(); else if (B === "Enter") { if (q._plano && q._plano.ok) q.aplicarTracado(); else q.cancelarTracado(); } else q.cancelarTracado();
};
if (w && !q._kTrOn) { a.addEventListener("keydown", q._kTr, true); q._kTrOn = true; }
if (!w && q._kTrOn) { a.removeEventListener("keydown", q._kTr, true); q._kTrOn = false; }
},
ID_AMB: "tracar-ambiente", ID_PROJ: "tracar-projeto", ID_CMD: "tracar-auto", ID_CTX: "ctx-tracar-auto", ATALHO: "TA",
registrar: function (w, x) {
x = x || a.BimRibbon; if (!x || !w) return false;
var y = { id: q.ID_CMD, rotulo: "Traçar\nautomaticamente", icone: "link", grande: true, dica: "Gera os tubos sozinho: o kit de cada aparelho que ainda não tem, a caixa sifonada (aproveita a que você pôs), a ventilação, o ramal DN 100 e a água pela parede; com a linha da rede, liga nela. Selecione o ambiente ou os aparelhos (nada selecionado = todos). Mostra a prévia antes de aplicar; Tab alterna a opção; um Ctrl+Z desfaz (atalho TA)." };
var z = { id: q.ID_BAR, rotulo: "Montar\nbarrilete", icone: "link", dica: "Com a caixa d'água no modelo: a saída com registro e a ventilação, o barrilete no ático descendo até cada espera de água fria, a coluna com registro, o extravasor, a limpeza e a boia; confere a pressão (NBR 5626). Selecione a caixa (nada = todas). O Traçar automaticamente já faz isto junto." };
var A = { id: q.ID_AMB, rotulo: "Traçar\nneste ambiente", icone: "link", dica: "Traça as instalações só do ambiente selecionado (ou do último aparelho posto). Colocar peça não traça sozinho: o traçado roda quando você pede." };
var B = { id: q.ID_PROJ, rotulo: "Traçar\no projeto todo", icone: "link", dica: "Traça de uma vez todos os aparelhos do projeto (kits, caixa sifonada, ventilação, rede, barrilete). Os pontos-chave que você já posicionou são o destino fixo." };
var C = { id: q.ID_ZERO, rotulo: "Refazer\ndo zero", icone: "ciclo", tipo: "alterna", persistente: true, dica: "Ligado: o Traçar desconsidera os tubos que já existem, do sistema e os desenhados à mão, e calcula tudo de novo. Louças, metais, caixa d'água e as caixas que você pôs ficam. Desligado: o Traçar aproveita o que existe. A prévia mostra quantos tubos saem antes de aplicar." };
try { x.acrescentar("instalacoes", "Instalações", "Projeto inteligente", [y, A, B, C, z]); if (x.setAtivo) x.setAtivo(q.ID_ZERO, q.tracarDoZero()); } catch (L) {}
w[q.ID_ZERO] = function (L) { q.ligarDoZero(L && L.ligado != null ? L.ligado : !q.tracarDoZero()); return true; };
try { x.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-apagar-tracado", rotulo: "Apagar\ntraçado", icone: "lixeira", dica: "Tira os tubos, conexões e registros de água, esgoto e ventilação e deixa as louças e os metais. Vale para o que está selecionado (tubos ou ambientes); sem seleção, para o projeto inteiro. Um cartão conta o que sai antes de apagar e um Ctrl+Z volta tudo." }]); } catch (L) {}
try { if (a.HidLoucaPresa) a.HidLoucaPresa.registrar(w, x, a.Gestao); } catch (L) {}
w["hid-apagar-tracado"] = function () { q.apagarTracado(); return true; };
try { if (a.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-apagar-tracado", q.ID_ZERO], "hidraulica"); } catch (L) {}
w[q.ID_AMB] = function () { q.tracarAmbiente({ comBarra: true }); return true; };
w[q.ID_PROJ] = function () { q.tracarProjeto({ comBarra: true }); return true; };
w[q.ID_CMD] = function () { q.tracarAuto({ comBarra: true }); return true; };
w[q.ID_BAR] = function () { q.montarBarrilete(); return true; };
try { x.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-ligar-selecao", rotulo: "Ligar selecionados", icone: "link", dica: "Selecione as peças (Ctrl+clique soma) e clique: os tubos de todas saem das bocas e entram na mesma rede, com uma só prévia. Enter aplica, Esc cancela e um Ctrl+Z desfaz." }]); } catch (L) {}
w["hid-ligar-selecao"] = function () { q.ligarSelecionados(); return true; };
try { x.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-apagar-caminho", rotulo: "Apagar caminho", icone: "lixeira", dica: "Selecione duas peças (Ctrl+clique soma): os tubos entre elas ficam destacados e um cartão diz o que sai antes de apagar. Um Ctrl+Z volta tudo." }]); } catch (L) {}
w["hid-apagar-caminho"] = function () { q.apagarCaminho(); return true; };
try { x.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-religar", rotulo: "Apagar e religar", icone: "link", dica: "Selecione o trecho do meio de um chanfro ou desvio (ou um joelho dele): ele sai e os dois tubos de fora se encontram. No esgoto, só com o caimento mínimo e peça de até 45° no plano. Um Ctrl+Z volta tudo." }]); } catch (L) {}
w["hid-religar"] = function () { q.apagarEReligar(); return true; };
try { if (a.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-religar"], "hidraulica"); } catch (L) {}
try { if (a.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-apagar-caminho"], "hidraulica"); } catch (L) {}
try { if (a.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-ligar-selecao"], "hidraulica"); } catch (L) {}
if (!q._ouveCaixa && a.addEventListener) { q._ouveCaixa = true; a.addEventListener("bim:familia-colocada", function (L) { q.aoColocarFamilia(L && L.detail); }); }
try { var D = a.BimDisciplinas; if (D && D.declarar) D.declarar([q.ID_CMD, q.ID_AMB, q.ID_PROJ, q.ID_CTX, q.ID_BAR, q.ID_CTX_BAR], "hidraulica"); } catch (L) {}
try { var E = a.BimFita; if (E && E.ATALHOS_FX && !E.ATALHOS_FX[q.ATALHO]) E.ATALHOS_FX[q.ATALHO] = q.ID_CMD; } catch (L) {}
try { if (a.BimAlinharInst && a.BimAlinharInst.atalhoAL) a.BimAlinharInst.atalhoAL(); } catch (L) {}
try { var F = a.BimPrecisao; if (F) { F.ATALHOS_CMD = F.ATALHOS_CMD || {}; if (!F.ATALHOS_CMD[q.ATALHO] && !(F.ATALHOS && F.ATALHOS[q.ATALHO])) F.ATALHOS_CMD[q.ATALHO] = q.ID_CMD; } } catch (L) {}
try { var G = a.BimCmd; if (G && G._acoes) { G._acoes[q.ID_CTX] = function () { q.tracarAuto({ comBarra: true }); return true; }; G._acoes[q.ID_CTX_BAR] = function () { q.montarBarrilete(); return true; }; } } catch (L) {}
try {
var H = a.BimFita;
if (H && H.aplicarContexto && !H._hidTracarEmbrulho) {
var I = H.aplicarContexto, J = { id: q.ID_CTX, rotulo: y.rotulo, icone: y.icone, grande: true, alias: q.ID_CMD, dica: y.dica };
var K = { id: q.ID_CTX_BAR, rotulo: z.rotulo, icone: z.icone, grande: true, alias: q.ID_BAR, dica: z.dica };
H._hidTracarEmbrulho = true;
H.aplicarContexto = function (L) {
var M = I.apply(this, arguments);
try {
var N = L ? q._ctxExtra(this._selecao ? this._selecao() : []) : null, O = a.BimRibbon, P = N && O && O.aba ? O.aba("modificar") : null;
if (P) { P.paineis.push({ nome: N.nome, comandos: [N.ids[0] === q.ID_BAR ? K : J] }); if (L.k === "geral") P.rotulo = "Modificar | " + N.rot; }
} catch (Q) {}
return M;
};
}
} catch (L) {}
return true;
},
religarDepois: function (w, x) {
if (!q._sincAuto()) return null;
var y = b("HidKit"), z = b("HidAmbiente"), A = b("BimEdit"), B = q._ctx(); if (!y || !z || !A || !B || w == null) return null;
w = String(w);
var C = y.achatar(B.ops), D = {}, E = B.estado;
var F = d(E.familias).filter(function (V) { return String(V.id) === w; })[0] || null;
var G = d(E.instalacoes && E.instalacoes.pecas).filter(function (V) { return String(V.id) === w; })[0] || null;
if (!F && !G) return null;
var H = {}; C.forEach(function (V) { if (V.amb != null && V.id != null) H[String(V.id)] = V.amb; });
C.forEach(function (V) { if (V.ambInfo && F && d(V.ambInfo.aparelhos).indexOf(w) >= 0) D[V.ambInfo.id] = V.ambInfo; });
if (G) {
var I = ((b("BimInst") || {}).PECAS || {})[G.peca] || {}, J = i(I.captura) + i(I.r);
d(E.instalacoes.trechos).forEach(function (V) { var W = H[String(V.id)]; if (W && (h(V.p1, G) <= J || h(V.p2, G) <= J)) { var X = C.filter(function (Y) { return Y.ambInfo && Y.ambInfo.id === W; }).pop(); if (X) D[W] = X.ambInfo; } });
}
var K = F && y.kitsDoModelo(B.ops)[w] && y.kitsDoModelo(B.ops)[w].vivos.length;
if (!Object.keys(D).length && !K) return null;
var L = d(x(E)); if (!L.length) return null;
if (G && H[w]) {
var M = A.aplicar(B.ops.concat([{ op: "lote", id: "previa", ops: L }])), N = d(M.instalacoes.pecas).filter(function (V) { return String(V.id) === w; })[0];
if (N) { var O = { op: "peca", id: w, peca: N.peca, sistema: N.sistema, dn: N.dn, x: N.x, y: N.y, z: N.z, amb: H[w], ambParte: "reaproveitada" }; L = L.concat([{ op: "apagar", id: w, amb: H[w], ambParte: "reaproveitada" }, O]); }
}
var P = B.ops.concat([{ op: "lote", id: "previa", ops: L.slice() }]), Q = A.aplicar(P);
if (K) y.reconciliar({ estado: Q, avaliarFam: B.avaliarFam, ops: P, vizinhos: q._vizinhos(Q), parametros: q.parametros() }).forEach(function (V) {
if (V.famInst !== w || V.acao !== "atualizar") return;
V.ops.forEach(function (W) { L.push(W); }); P = B.ops.concat([{ op: "lote", id: "previa", ops: L.slice() }]); Q = A.aplicar(P);
});
var R = false, S = [];
Object.keys(D).forEach(function (V) {
var W = d(D[V].aparelhos).filter(function (Y) { return d(Q.familias).some(function (Z) { return String(Z.id) === Y; }); })[0]; if (!W || R) return;
var X = z.ligar({ estado: Q, avaliarFam: B.avaliarFam, ops: P, famInst: W, parametros: q.parametros() });
if (!X.ok || !X.rota) { R = true; return; }
S.push(X);
if (X.ops.length) { q._marcar(X); X.ops.forEach(function (Y) { L.push(Y); }); P = B.ops.concat([{ op: "lote", id: "previa", ops: L.slice() }]); Q = A.aplicar(P); }
});
if (R) return null;
if (d(Q.hidRedes).length) { var T = q._redes(B.ops, Q, B.avaliarFam, L); T.ops.forEach(function (V) { L.push(V); }); }
if (S.length) q._caixas90(B, L);
var U = S.length ? q._conferirReligar(B, L, S) : null;
if (U) { q.ultimo = { ok: true, pendencias: [{ chave: "inv.religar", texto: U.texto.replace(/^Religar recusado/, "Religar com pendência").replace(/ O modelo ficou como estava — corrija e religue\.$/, " Refaça o traçado do cômodo.") }], invariantes: U.falhas, quando: new Date().getTime() }; f(q.ultimo.pendencias[0].texto); }
return L;
},
_registrarTarde: function () {
try {
var w = a.BimRibbon, x = a.BimCmd; if (!w || !x || !w.aba || !w.aba("instalacoes") || w.comando(q.ID_CMD)) return false;
var y = {}; q.registrar(y, w); x.registrar(y);
var z = a.BimShell; if (z && z.pintarFita && z._raiz) z.pintarFita();
return true;
} catch (A) { return false; }
},
_ctxExtra: function (w) {
var x = q._ctx(); if (!x || !d(w).length) return null;
if (q._caixaSel(x, w)) return { nome: "Projeto inteligente", ids: [q.ID_BAR], rot: "Reservatório" };
var y = q.escopo(x, w); if (y.erro) return null;
return { nome: "Projeto inteligente", ids: [q.ID_CMD], rot: y.tipo === "ambiente" ? "Ambientes" : "Aparelhos" };
},
itensMenu: function (w) {
w = w || {};
var x = q._ctx(); if (!x) return [];
var y = w.uid ? q._caixaSel(x, [String(w.uid)]) : null;
var z = w.uid ? String(w.uid).replace(/^edit:/, "") : null, A = b("BimInst"), B = null;
if (z && A && A.rede) { try { B = A.rede(x.estado, x.avaliarFam); } catch (Z) { B = null; } }
var C = z && B ? (q.saidaDoNo(z, B, x) || q.saidaDoTubo(z, B, x)) : null;
var D = z ? q.transpDoTubo(z) : null;
var E = [];
if (D) D.candidatos.forEach(function (Z) { E.push({ id: "hid-transp-" + Z.outro, rotulo: "Curva de transposição sobre " + Z.outro + (Z.ok ? "" : " (não cabe)"), fn: function () { q.inserirTransposicao(D.trecho, Z.outro); } }); });
if (C) C.opcoes.forEach(function (Z) { E.push({ id: "hid-saida-" + Z.id, rotulo: Z.rotulo + (Z.id === C.atual ? " (atual)" : ""), fn: function () { q.escolherSaidaNo(C.cx.id, Z.id); } }); });
var F = a.BimInstUI;
if (z && F && F.pontoInterligar && F.pontoInterligar(x.estado, x.avaliarFam, z)) E.push({ id: "hid-interligar", rotulo: "Interligar a…", fn: function () { F.interligarDe(z); } });
if (z && F && F.ligarNaCaixa) { var G = F.pontoInterligar(x.estado, x.avaliarFam, z); if (G && G.tipo === "aparelho" && G.sistema === "esgoto") E.push({ id: "hid-ligar-caixa", rotulo: "Ligar na caixa sifonada", fn: function () { F.ligarNaCaixa(z); } }); }
var H = z ? q.travaDoTubo(z, x) : null;
if (H && H.estado !== "amao") E.push({ id: "hid-trava", rotulo: H.estado === "livre" ? "Travar o traçado deste tubo" : "Soltar a trava deste tubo", fn: function () { var Z = []; try { Z = x.b.selecao ? d(x.b.selecao().uids) : []; } catch (_) { Z = []; } q.travarTraco(Z.map(function (_) { return String(_).replace(/^edit:/, ""); }).indexOf(z) >= 0 ? Z : [z], H.estado === "livre"); } });
if (y && q.caixasFora(x).some(function (Z) { return Z.caixa === y; })) E.unshift({ id: "hid-religar-caixa", rotulo: "Religar os tubos desta caixa", fn: function () { q.religarCaixa(y); } });
if (y) return E.concat([{ id: "hid-ligar-peca", rotulo: "Ligar esta peça (barrilete)", fn: function () { q.ligarPeca(y); } }, { id: "hid-montar-barrilete", rotulo: "Montar barrilete", fn: function () { q.montarBarrilete({ caixa: y }); } }]);
var I = 0; try { I = q._aparelhosDe(x).length; } catch (Z) { I = 0; }
if (!I) return E;
var J = b("HidKit"), K = w.uid ? String(w.uid) : null, L = null;
if (K) { var M = q.escopo(x, [K]); if (!M.erro) L = [K]; }
var N = w.ponto ? { x: w.ponto[0], z: w.ponto[1] } : null;
if (!L && !N && w.ev && x.b.precisao) { try { var O = x.b.precisao(), P = O && O.planoPonto ? O.planoPonto(w.ev.clientX, w.ev.clientY) : null; if (P) N = { x: P.x, z: P.z }; } catch (Z) {} }
if (!L && !N && w.ev && x.b.pontoPlanoY) {
try {
var Q = z ? d(x.estado.instalacoes && x.estado.instalacoes.trechos).filter(function (Z) { return String(Z.id) === z; })[0] : null;
var R = x.b.pontoPlanoY(w.ev.clientX, w.ev.clientY, Q ? (Number(Q.p1.y) + Number(Q.p2.y)) / 2 : 0);
if (R) N = { x: R.x, z: R.z };
} catch (Z) {}
}
if (!L && N) { var S = J._int.ambienteDe(x.estado, N); if (S && !q.escopo(x, ["edit:" + S.id]).erro) L = ["edit:" + S.id]; }
if (!L) return E;
var T = [{ id: "hid-tracar-auto", rotulo: "Traçar automaticamente (TA)", fn: function () { q.tracarAuto({ uids: L, comBarra: true }); } }, { id: "hid-caimento", rotulo: "Conferir o caimento do esgoto", fn: function () { q.conferirCaimento(L); } }];
var U = d(q.escopo(x, L).aparelhos)[0]; if (U && q._ambTracado(x, U)) T.splice(1, 0, { id: "hid-refazer-amb", rotulo: "Refazer só este ambiente", fn: function () { q.refazerAmbiente(L); } });
var V = K ? K.replace(/^edit:/, "") : null;
if (V && q._ehLigavel(x, V) && q._temEsgoto(x, V)) {
var W = q._saidaAtual(x, V), X = b("HidRota");
(X && X.opcoesSaida ? X.opcoesSaida("esgoto") : []).forEach(function (Z) { T.push({ id: "hid-saida-" + Z.id, rotulo: "Saída do esgoto: " + Z.rotulo + (Z.id === W ? " (atual)" : ""), fn: function () { q.escolherSaida(V, Z.id); } }); });
}
if (V && q._ehLigavel(x, V)) T.unshift({ id: "hid-ligar-peca", rotulo: "Ligar esta peça", fn: function () { q.ligarPeca(V); } });
var Y = L.length === 1 ? String(L[0]).replace(/^edit:/, "") : null;
if (Y && b("HidCorrigir") && d(x.estado.ambientes).some(function (Z) { return String(Z.id) === Y; })) T.push({ id: "hid-corrigir-ambiente", rotulo: "Corrigir tudo neste ambiente", fn: function () { q.corrigirAmbiente(Y); } });
return E.concat(T);
},
htmlTopo: function () {
var w = false; try { w = q.desatualizado(); } catch (y) {}
var x = []; try { x = q.caixasFora(); } catch (y) { x = []; }
return '<div data-hid="kit-tracar-topo" style="margin:8px 0;padding:8px 10px;border:1px solid rgba(56,189,248,.55);border-radius:10px;background:rgba(56,189,248,.08)">' +
'<b style="font-size:12.5px">Traçar instalações</b>' +
'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button class="btn" data-hid="kit-tracar-amb" style="flex:1;min-height:34px" title="Traça só o ambiente selecionado (ou o do último aparelho posto)">Deste ambiente</button>' +
'<button class="btn primary" data-hid="kit-tracar-proj" style="flex:1;min-height:34px;font-weight:600" title="Atalho TA — traça todos os aparelhos de uma vez">Do projeto todo</button>' +
'<button class="btn" data-hid="kit-caimento" style="flex:1 1 100%;min-height:34px" title="A conta do esgoto antes de traçar: a altura que o caimento precisa, a que existe e o que mudar. Vale para o ambiente selecionado; sem seleção, para todos. Não grava nada.">Conferir o caimento do esgoto</button></div>' +
(w ? '<p data-hid="kit-desatualizado" style="font-size:11.5px;margin:6px 0 0;color:#d97706">Traçado desatualizado — o modelo mudou depois do traçado. <button class="btn sm" data-hid="kit-tracar-proj">Traçar de novo</button></p>' : '') +
x.slice(0, 3).map(function (y) { return '<p data-hid="kit-caixa-fora" style="font-size:11.5px;margin:6px 0 0;color:#d97706">Caixa d\'água ' + e(y.caixa) + ": " + e(q._textoFora(y)) + '. <button class="btn sm" data-hid="kit-cx-religar" data-id="' + e(y.caixa) + '" title="Mostra a prévia antes; nenhum diâmetro muda; um Ctrl+Z desfaz">Religar os tubos</button></p>'; }).join("") +
'<p class="muted" style="font-size:11.5px;margin:6px 0 0">Posicione primeiro os aparelhos e os pontos-chave do esgoto (caixa sifonada, ralo, caixa de inspeção, de gordura, tubo de queda): o que já está no modelo é o destino fixo. O traçado só roda quando você clica aqui; você vê a prévia antes; Tab alterna a opção; um Ctrl+Z desfaz.</p></div>';
},
html: function () {
try { q._sincAuto(); } catch (D) {}
var w = q.ultimo, x = '<div data-hid="kit" style="margin-top:12px;border-top:1px solid rgba(127,127,127,.25);padding-top:8px"><b>Projeto inteligente</b>';
x += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px">Posicione o aparelho e o kit nasce junto (válvula com a prumada até a laje, registro, pontos e esperas pelas alturas da Tigre e do catálogo da louça). Com o 2º aparelho do cômodo, o ambiente se liga sozinho: caixa sifonada, ventilação pela NBR 8160 e ramal DN 100.</p>';
x += '<label style="display:flex;align-items:center;gap:6px;font-size:12px"><input type="checkbox" data-hid="kit-auto"' + (q.ligado ? " checked" : "") + "> Lançar a instalação automaticamente <span class=\"muted\">(o kit, a ligação do ambiente e o barrilete da caixa nascem ao colocar a peça — lembrado neste projeto; desligado, use “Ligar esta peça” ou o Traçar automaticamente)</span></label>";
x += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><button class="btn sm" data-hid="kit-ligar" title="Liga o cômodo do aparelho selecionado (ou do último colocado)">Ligar ambiente</button>' +
'<button class="btn sm ghost" data-hid="kit-gerar" title="Gera o kit dos aparelhos que já estavam no modelo">Gerar kits dos aparelhos</button></div>';
var y = q.baldrameParam || {}, z = function (D) { return D == null ? "" : String(D).replace(".", ","); };
x += '<div data-hid="kit-rede" style="margin:8px 0 4px;font-size:12px"><b>Linha da rede</b> <span class="muted">— desenhe o eixo do coletor com o Tubo de esgoto (no sentido da saída), selecione e use como linha: cada ambiente se liga a ela e o coletor segue com inclinação até as caixas de inspeção (mudança de direção, junção, distância máxima e saída — NBR 8160).</span>' +
'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><button class="btn sm" data-hid="kit-rede-sel">Usar o traço selecionado como linha da rede</button><button class="btn sm ghost" data-hid="kit-rede-refazer">Refazer a rede</button><button class="btn sm ghost" data-hid="kit-preparar">Marcar saída, tubo de queda e ralo</button></div>' +
'<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px"><label>Lado da rua / saída do esgoto: <select class="inp" data-hid-campo="kit:rede:rua">' +
[["", "Automático (portão no muro ou porta externa)"], ["z1", "Embaixo na planta (y menor)"], ["z0", "Em cima na planta (y maior)"], ["x0", "À esquerda (x menor)"], ["x1", "À direita (x maior)"]].map(function (D) { return '<option value="' + D[0] + '"' + ((q.ladoSaida || "") === D[0] ? " selected" : "") + ">" + e(D[1]) + "</option>"; }).join("") +
'</select></label> <span class="muted">— sem recuo em volta da casa, a rede vai pela passagem lateral até este lado</span></div>' +
'<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">Viga baldrame: <button class="btn sm' + (q.modoBaldrame === "por_baixo" ? "" : " ghost") + '" data-hid="kit-bald-por_baixo" aria-pressed="' + (q.modoBaldrame === "por_baixo") + '">Passar por baixo (padrão)</button>' +
'<button class="btn sm' + (q.modoBaldrame === "atravessar" ? "" : " ghost") + '" data-hid="kit-bald-atravessar" aria-pressed="' + (q.modoBaldrame === "atravessar") + '">Atravessar com tubo-camisa</button></div>' +
'<div data-hid="kit-caixa" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px">Caixa de inspeção: ' +
[["tigre", "Tigre DN 100 (padrão)"], ["alvenaria", "Alvenaria 0,60 m"], ["premoldado", "Pré-moldada 0,60 m"], ["pvc300", "Dispositivo PVC Ø 300"]].map(function (D) { return '<button class="btn sm' + (q.tipoCaixa === D[0] ? "" : " ghost") + '" data-hid="kit-cx-tipo-' + D[0] + '" aria-pressed="' + (q.tipoCaixa === D[0]) + '"' + (D[0] === "pvc300" ? ' title="A NBR 8160 não aceita o dispositivo de PVC na rede enterrada (pede caixa de 0,60 m ou PV): a pendência fica, com o Corrigir"' : D[0] === "tigre" ? ' title="Caixa de inspeção Tigre onde chega um tubo só; onde a rede liga dois ou mais tubos, ou passa de 1,00 m de fundo, a NBR 8160 pede caixa de 0,60 m: sai de alvenaria e o motivo aparece"' : "") + ">" + e(D[1]) + "</button>"; }).join("") +
(q.tipoCaixa === "pvc300" ? "" : ' · tampa: ' + [["concreto", "Concreto"], ["ferro", "Ferro fundido"]].map(function (D) { return '<button class="btn sm' + (q.tampaCaixa === D[0] ? "" : " ghost") + '" data-hid="kit-cx-tampa-' + D[0] + '" aria-pressed="' + (q.tampaCaixa === D[0]) + '">' + e(D[1]) + "</button>"; }).join("")) + "</div>" +
'<div class="muted" style="margin-top:2px">Caixa de gordura: Tigre DN 100, 18 litros (atende 1 cozinha). ' + (q.tipoCaixa === "tigre" ? "Na inspeção, onde a NBR 8160 não aceita a da Tigre sai a de alvenaria (com a tampa ao lado)." : "") + "</div>" +
'<div class="muted" style="margin-top:4px">Sem viga no modelo estrutural, a viga sob as paredes do térreo (m): altura <input data-hid-campo="kit:bald:altura" size="4" value="' + e(z(y.altura)) + '"> largura <input data-hid-campo="kit:bald:largura" size="4" value="' + e(z(y.largura)) + '"> topo em relação ao piso <input data-hid-campo="kit:bald:topo" size="4" value="' + e(z(y.topo)) + '"></div></div>';
x += '<div data-hid="kit-nivel" style="margin:8px 0 4px;font-size:12px"><b>Nível automático</b> <span class="muted">— a tampa/grelha de caixas e ralos fica no piso acabado do ponto: piso/contrapiso modelado, laje do IFC importado, terreno ou calçada; sem nada disso, o nível + o piso acabado padrão:</span> <input data-hid-campo="kit:piso:acabado" size="4" value="' + e(q.pisoAcabado == null ? "" : String(q.pisoAcabado).replace(".", ",")) + '"> m</div>';
var A = (b("HidAmbiente") && b("HidAmbiente").GEO_AMB.alturaSaidaVentilacao) || "";
x += '<div data-hid="kit-vent" style="margin:8px 0 4px;font-size:12px"><b>Ventilação</b> <span class="muted">— DN pela NBR 8160 (Tabela 8 e Tabela 2), tomada no ramal da caixa sifonada, subida embutida no eixo da parede e terminal na altura de saída acima do piso (o prolongamento acima da cobertura fica para o RT):</span> <input data-hid-campo="kit:vent:altura" size="4" placeholder="' + e(String(A).replace(".", ",")) + '" value="' + e(q.alturaVent == null ? "" : String(q.alturaVent).replace(".", ",")) + '"> m</div>';
x += '<div data-hid="kit-predio-bloco" style="margin:8px 0 4px;font-size:12px"><b>Pavimento-tipo</b> <span class="muted">— copia a unidade do pavimento mais baixo para os pavimentos que têm as paredes acima; com a parede DIVISÓRIA selecionada, espelha a unidade vizinha. Tubo de queda, coluna de ventilação e coluna de água fria alinhados no shaft; cada unidade se liga sozinha; no térreo o tubo de queda desce até a rede.</span>' +
'<div style="margin:6px 0"><button class="btn sm" data-hid="kit-predio">Replicar unidade (pavimento-tipo)</button></div></div>';
if (w) {
if (w.erro) x += '<p class="muted" style="font-size:12px" data-hid="kit-msg">' + e(w.erro) + "</p>";
else if (w.nada) x += '<p class="muted" style="font-size:12px" data-hid="kit-msg">Todos os aparelhos já têm kit.</p>';
else {
var B = d(w.resumo && w.resumo.ambientes)[0];
x += '<div data-hid="kit-resultado" style="font-size:12px">';
d(w.resumo && w.resumo.kits).forEach(function (D) { var E = D.kit; if (!E) return; x += "<details><summary>Kit de " + e(D.famInst) + " — " + e(((b("HidKit").kits()[E.tipo]) || {}).nome || E.tipo) + (E.pendencias.length ? ' <span class="hid-pend">' + E.pendencias.length + " pendência(s)</span>" : "") + "</summary><ul>" + E.decisoes.map(function (F) { return "<li>" + e(F.texto) + "</li>"; }).join("") + E.pendencias.map(function (F) { return '<li class="hid-pend">pendente: ' + e(F.motivo) + "</li>"; }).join("") + "</ul></details>"; });
var C = w.resumo && w.resumo.predio;
if (C && C.ok) {
x += '<details open data-hid="kit-predio-res"><summary>Prédio - ' + C.unidades.length + " unidade(s), " + C.prumadas.length + " shaft(s)" + (C.pendencias.length ? ' <span class="hid-pend">' + C.pendencias.length + " pendência(s)</span>" : "") + "</summary><ul>" +
C.decisoes.map(function (D) { return "<li>" + e(D.texto) + "</li>"; }).join("") + C.pendencias.slice(0, q.MAX_AVISOS).map(function (D) { return '<li class="hid-pend">pendente: ' + e(D.motivo) + "</li>"; }).join("") + "</ul></details>";
}
d(w.resumo && w.resumo.redes).forEach(function (D) {
x += '<details open data-hid="kit-rede-res"><summary>Rede - ' + D.caixas.length + " caixa(s) de inspeção, " + D.ramais.length + " ramal(is)" + (D.interferencias.length ? ', <span class="hid-pend">' + D.interferencias.length + " furo(s) em viga</span>" : "") + (D.pendencias.length ? ' <span class="hid-pend">' + D.pendencias.length + " pendência(s)</span>" : "") + "</summary><ul>" +
D.decisoes.map(function (E) { return "<li>" + e(E.texto) + "</li>"; }).join("") + D.pendencias.map(function (E) { return '<li class="hid-pend">pendente: ' + e(E.motivo) + "</li>"; }).join("") + D.avisos.slice(0, q.MAX_AVISOS).map(function (E) { return '<li class="muted">aviso: ' + e(E.texto) + "</li>"; }).join("") + "</ul></details>";
});
if (B) {
x += '<details open data-hid="kit-ambiente"><summary>Ambiente ' + e(B.ambiente ? B.ambiente.id : "") + (B.rota ? " — " + e(B.rota.nome) : "") + (B.pendencias.length ? ' <span class="hid-pend">' + B.pendencias.length + " pendência(s)</span>" : "") + "</summary>" +
(B.incompleto ? '<p class="hidtr-erro" data-hid="kit-incompleto">Ambiente INCOMPLETO: ' + B.incompleto + ' item(ns) a corrigir. <button type="button" class="btn sm" data-hid="kit-tracar-amb">Corrigir com o Traçar</button></p>' : "") + "<ul>" +
B.decisoes.map(function (D) { return "<li>" + e(D.texto) + "</li>"; }).join("") + B.pendencias.map(function (D) { return '<li class="hid-pend">pendente: ' + e(D.motivo) + "</li>"; }).join("") +
B.avisos.slice(0, q.MAX_AVISOS).map(function (D) { return '<li class="muted">aviso: ' + e(D.texto) + "</li>"; }).join("") + "</ul></details>";
}
x += "</div>";
}
}
return x + "</div>";
},
clique: function (w, x) {
if (w === "kit-rede-sel") { q.usarSelecaoComoLinha(); return true; }
if (w === "kit-predio") { q.replicarUnidade(); return true; }
if (w === "kit-rede-refazer") { q.refazerRede(); return true; }
if (w === "kit-preparar") { if (a.HidPreparar) a.HidPreparar.abrir(null, null); return true; }
if (w === "kit-bald-por_baixo" || w === "kit-bald-atravessar") { q.definirBaldrame(w.slice(9)); return true; }
var y = /^kit-cx-(tipo|tampa)-(\w+)$/.exec(w); if (y) { q.definirCaixa(y[1], y[2]); return true; }
if (w === "kit-tracar") { q.tracarAuto({ comBarra: true }); return true; }
if (w === "kit-tracar-proj") { q.tracarProjeto({ comBarra: true }); return true; }
if (w === "kit-tracar-amb") { q.tracarAmbiente({ comBarra: true }); return true; }
if (w === "kit-caimento") { var z = q._ctx(), A = []; try { A = z ? q._sel(z) : []; } catch (D) { A = []; } if (A.length && q.escopo(z, A).erro) A = []; q.conferirCaimento(A); return true; }
if (w === "kit-cx-religar") { q.religarCaixa(x && x.getAttribute ? x.getAttribute("data-id") : null); return true; }
if (w === "kit-ligar") {
var B = q._ctx(), C = q._apDaVez(B); if (C && q._ambTracado(B, C)) q.refazerAmbiente([C]); else q.ligarAgora(null); return true; }
if (w === "kit-gerar") { q.gerarKits(); return true; }
if (w === "kit-auto") { q.alternar(!!(x && x.checked)); return true; }
return false;
},
decisoes: function (w, x, y) {
var z = b("HidKit"); if (!z) return [];
var A = z.decisoesDoModelo(w, x, y).map(function (G) { return { elemento: "Kit de " + G.famInst + " — " + G.nome, decisoes: G.decisoes, pendencias: G.pendencias }; });
var B = {};
var C = z.achatar(y), D = {}; C.forEach(function (G, H) { if (G.op === "apagar" && G.id != null) D[G.id] = H; });
var E = {}, F = {};
C.forEach(function (G, H) { if (G.barInfo && !(D[G.id] > H)) d(G.barInfo.predios).forEach(function (I) { E[I] = 1; }); });
C.slice().reverse().forEach(function (G, H) { var I = C.length - 1 - H; if (G.barInfo && !F[G.barInfo.id] && !(D[G.id] > I)) { F[G.barInfo.id] = 1; A.push({ elemento: "Barrilete da caixa d'água " + G.barInfo.caixa + " (" + G.barInfo.colunas + " coluna(s))", decisoes: d(G.barInfo.decisoes), pendencias: d(G.barInfo.pendencias) }); } });
C.slice().reverse().forEach(function (G, H) { var I = C.length - 1 - H; if (G.ambInfo && !B[G.ambInfo.id] && !(D[G.id] > I)) { B[G.ambInfo.id] = 1; A.push({ elemento: "Ambiente " + G.ambInfo.id + " (" + d(G.ambInfo.aparelhos).join(", ") + ")", decisoes: d(G.ambInfo.decisoes), pendencias: d(G.ambInfo.pendencias) }); }
if (G.predioInfo && !B["predio:" + G.predioInfo.id] && !(D[G.id] > I)) { B["predio:" + G.predioInfo.id] = 1; A.push({ elemento: "Prédio " + G.predioInfo.id + " (pavimento-tipo: " + G.predioInfo.unidades + " unidade(s), " + G.predioInfo.prumadas + " shaft(s))", decisoes: d(G.predioInfo.decisoes), pendencias: d(G.predioInfo.pendencias).filter(function (J) { return !(J.chave === "predio.barrilete" && E[G.predioInfo.id]); }) }); }
if (G.aqInfo && !B[G.aqInfo.id] && !(D[G.id] > I)) { B[G.aqInfo.id] = 1; A.push({ elemento: "Água quente (" + d(G.aqInfo.aquecedores).join(", ") + ")", decisoes: d(G.aqInfo.decisoes), pendencias: d(G.aqInfo.pendencias) }); }
if (G.redeInfo && !B["rede:" + G.redeInfo.id] && !(D[G.id] > I) && d(w && w.hidRedes).some(function (J) { return J.id === G.redeInfo.id; })) { B["rede:" + G.redeInfo.id] = 1; A.push({ elemento: "Rede " + G.redeInfo.id + " (linha do coletor, " + G.redeInfo.caixas + " caixa(s) de inspeção)", decisoes: d(G.redeInfo.decisoes), pendencias: d(G.redeInfo.pendencias) }); } });
return A;
}
};
var r = false;
try { Object.defineProperty(q, "ligado", { enumerable: true, configurable: true, get: function () { return r; }, set: function (w) { r = !!w; try { q._chaveVista = q.chaveAuto(); } catch (x) {} } }); } catch (w) { q.ligado = r; }
q._sincAuto = function () { var w = q.chaveAuto(); if (w === q._chaveVista) return r; q._chaveVista = w; r = m(w, "0") === "1"; return r; };
var s = null, t = null, u = /^(z0|x1|z1|x0)$/;
function v() {
var w = q.chaveLado(); if (w === t) return s;
t = w; var x = m(w, null);
if (x == null && m(l + ":ladoSaida:migrado", "") !== "1") {
n(l + ":ladoSaida:migrado", "1");
var y = m(l + ":ladoSaida", ""); if (u.test(y)) { x = y; n(w, x); }
}
s = x && u.test(x) ? x : null; return s;
}
try { Object.defineProperty(q, "ladoSaida", { enumerable: true, configurable: true, get: v, set: function (w) { try { v(); } catch (x) {} s = w && u.test(String(w)) ? String(w) : null; try { t = q.chaveLado(); } catch (x) {} } }); } catch (w) { q.ladoSaida = null; }
a.HidKitUI = q;
if (a.document && a.setTimeout) a.setTimeout(function () { q._registrarTarde(); }, 0);
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
