/*RA:4b02946cc4e37743f448b0157a8df6af:5f9a356c8214ed2990a4d4513a81b5cf*/
(function (a) {
"use strict";
var b = "cob-descida", c = 1, d = 0.6;
var e = false, f = null;
function g(t) { return Array.isArray(t) ? t : []; }
function h() { return a.BIM || null; }
function i() { return a.BimDescida || null; }
function j() { try { var t = h(); return t && t.editarEstado ? t.editarEstado().estado : null; } catch (u) { return null; } }
function k(t) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(t); } catch (u) {} }
function l(t, u) { if (t) t(u); k(u); }
function m() {
var t = null, u = null, v = null;
try { var w = a.Gestao, x = a.Store, y = a.Auth; if (w && w._bimSel && x && y) { t = x.obter(y.empresaId(), "obras", w._bimSel) || null; if (t && t.clienteId) u = x.obter(y.empresaId(), "clientes", t.clienteId) || null; } } catch (C) {}
try { var z = h(); v = z && z.familiaAvaliar ? function (C, D, E) { return z.familiaAvaliar(C, D, E); } : null; } catch (C) {}
var A = { obra: t, cliente: u, avaliarFam: v }, B = a.BimCoberturaUI && a.BimCoberturaUI._cidadeCalc;
if (B && B.cidade && String(B.obra) === String(t ? t.id : null)) A.cidade = B.cidade;
return A;
}
function n() {
if (f) return "Agora clique ONDE o tubo deve descer (perto de uma parede ele encaixa no eixo dela). Esc cancela.";
return "Posicionar descida: clique na descida da calha que você quer mudar — ou na calha, longe das descidas, para uma nova.";
}
function o(t, u) {
var v = a.BimCobertura, w = a.BimCoberturaUI; if (!v || !w || !w.cartoes) return;
function x() {
var z = null; try { z = v.diagnosticarCobertura(j(), { ops: h().editarOps(), obra: u.obra, cliente: u.cliente, cidade: u.cidade }); } catch (A) { z = null; }
return g(z && z.problemas).filter(function (A) { return (A.tipo === "calha-capacidade" && g(A.pecas).map(String).indexOf(t) >= 0) || A.tipo === "descida-no-ambiente" || A.tipo === "descida-bocal-longe"; });
}
try { var y = x(); if (y.length) w.cartoes("Posicionar descida — conferência", y, x); } catch (z) {}
}
function p() { var t = a.Carregar; return !!a.HidNormas || !t || !t.grupo || !t.temGrupo || !t.temGrupo("hidro"); }
function q(t) {
if (p()) { t(); return; }
k("Carregando as tabelas da NBR 10844…");
a.Carregar.grupo("hidro").then(t, function () { k("Não consegui carregar as tabelas da NBR 10844 (sem internet?). Tente de novo."); });
}
function r(t, u, v) {
if (!t || !t.ok) { l(u, (t && t.motivo) || "Não consegui mover a descida."); return false; }
if (t.rua && !a.confirm("A rede pluvial até a rua já foi lançada.\n\nMudar a descida refaz essa rede (o que foi ajustado à mão nela se perde). Continuar? Um Ctrl+Z desfaz.")) { l(u, "Nada mudou."); return false; }
var w = !!h().editarLote({ op: "lote", id: "descida-" + new Date().getTime(), origem: "descida", ops: JSON.parse(JSON.stringify(t.ops)) });
l(u, w ? t.texto + "." + (t.avisos.length ? " " + t.avisos.join(" ") : "") + " Clique outra descida, ou Esc." : "Não consegui aplicar a mudança.");
if (w && t.condutor) o(String(t.condutor.calha), v);
return w;
}
var s = {
SUB: b, dica: n,
pendente: function () { return f; },
cancelar: function () { if (!e) f = null; },
iniciar: function (t, u) {
var v = h(); if (!v || !v.editarArmar || !i()) { k("O editor 3D não está aberto."); return false; }
if (t && t.ligado === false) { f = null; v.editarArmar(null); return true; }
var w = j(), x = a.BimCobertura;
if (!w || !x || !x.listarCalhas(w).length) { k("Não há calha no modelo: lance a calha (Calha embutida e descidas, ou Rufos, calhas e descidas) antes."); return false; }
var y = u != null ? { id: u } : null;
f = y;
var z; e = true;
try { z = v.editarArmar(b) !== false; } finally { e = false; }
if (z && !p()) q(function () { k(n()); }); else k(n());
return z;
},
clique: function (t, u, v, w, x) {
if (t !== b) { return false; }
var y = i(), z = j(), A = v && v.point ? { x: v.point.x, z: v.point.z } : (w ? { x: w.x, z: w.z } : null);
if (!y || !z || !A) { l(x, "Clique um ponto do modelo."); return true; }
if (!f) {
var B = v && v.object && v.object.userData, C = B && B.mid === "edit" ? y.donaDe(z, B.expressID) : null;
if (!C) C = y.maisPerto(z, A, c);
if (C) f = { id: C.id };
else { var D = y.calhaPerto(z, A, d); if (D) f = { calha: String(D.id) }; else { l(x, "Não há descida nem calha aqui. " + n()); return true; } }
l(x, (f.id != null ? "Descida " + f.id + ". " : "Nova descida na calha " + f.calha + ". ") + n());
return true;
}
if (!p()) { l(x, "Carregando as tabelas da NBR 10844: clique de novo em um instante."); q(function () { l(x, n()); }); return true; }
var E = f, F = m(), G = h().editarOps(), H; f = null;
try { H = E.id != null ? y.reposicionar(G, E.id, A, F) : y.nova(G, E.calha, A, F); } catch (I) { H = { ok: false, motivo: "O cálculo falhou: " + I.message }; }
if (!r(H, x, F)) f = E;
return true;
},
previaPlanta: function (t) {
var u = j(), v = a.BimCobertura, w = []; if (!u || !v) return w;
v.listarCalhas(u).forEach(function (B) { g(B.segs).forEach(function (C) { w.push({ pts: [C.a, C.b], cls: "pm-telhado-queda" }); }); });
function x(B, C) { var D = [], E; for (E = 0; E < 16; E++) D.push({ x: B.x + C * Math.cos(E * Math.PI / 8), z: B.z + C * Math.sin(E * Math.PI / 8) }); return D; }
g(u.condutores).forEach(function (B) {
if (!B || !B.ok) return;
var C = f && String(f.id) === String(B.id);
w.push({ pts: x(B, C ? 0.16 : 0.10), cls: C ? "pm-telhado" : "pm-telhado-seta", fechar: true });
if (B.desvioCalc) w.push({ pts: [B.desvioCalc.bocal, { x: B.x, z: B.z }], cls: "pm-telhado-seta" });
});
if (f && t && i()) {
var y = g(u.condutores).filter(function (B) { return String(B.id) === String(f.id); })[0], z = i().calhaDe(u, y ? y.calha : f.calha), A = z ? i().destino(u, z, t) : null;
if (A && A.na && A.na.q) { w.push({ pts: [A.na.q, { x: A.x, z: A.z }], cls: "pm-elastico" }); w.push({ pts: x(A, 0.12), cls: "pm-telhado", fechar: true }); }
}
return w;
},
secoes: function (t) {
var u = j(), v = i(), w = u && v ? v.donaDe(u, t && t.uid) : null; if (!w) return [];
var x = function (A, B, C) { return { id: A, rotulo: B, leitura: true, valor: C }; }, y = function (A) { return (Math.round(A * 100) / 100).toFixed(2).replace(".", ","); };
var z = [x("desc:onde", "Posição", w.desvio || w.direto ? "escolhida por você" : (w.manual ? "fixa" : "automática (o programa calcula)")), x("desc:calha", "Calha", String(w.calha)),
x("desc:s", "Bocal a", y(w.distanciaDoInicio) + " m do início (calha com " + y(w.comprimentoCalha) + " m)"), x("desc:dv", "Desvio", w.desvioCalc ? y(w.desvioCalc.comprimento) + " m" : "nenhum")];
z.push({ id: "desc:mover", rotulo: "Mudar de lugar", tipo: "botao", rotuloBotao: "Posicionar descida", fn: function () { s.iniciar(null, w.id); } });
if (w.manual || w.desvio || w.direto) z.push({ id: "desc:auto", rotulo: "Arranjo", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { q(function () { var A = m(), B; try { B = v.automatico(h().editarOps(), w.id, A); } catch (C) { B = null; } r(B, null, A); }); } });
return [{ nome: "Descida da calha (tubo de queda)", params: z }];
}
};
a.BimDescidaUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
