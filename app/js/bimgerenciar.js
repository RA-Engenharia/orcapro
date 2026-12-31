/*RA:04c9fa45c1f9ea3026b6ad3760ab99e9:d0e4581461b273a480e6096d5ebba8d8*/
(function (a) {
"use strict";
function b(l, m) {
if (a[l]) return a[l];
if (typeof require === "function") { try { return require(m); } catch (n) {} }
return null;
}
function c(l) { return Array.isArray(l) ? l : []; }
function d(l) { return l == null ? "" : String(l); }
function e(l) { return typeof l === "number" && isFinite(l); }
function f(l) { return String(l).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
var g = { parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo", cobertura: "Cobertura", forro: "Forro", volume: "Volume", ambiente: "Ambiente", familia: "Família" };
function h(l) {
var m = [];
c(l && l.caixas).forEach(function (n) { if (n && n.id != null) m.push({ id: String(n.id), categoria: n.tipo || "caixa", el: n }); });
c(l && l.coberturas).forEach(function (n) { if (n && n.id != null) m.push({ id: String(n.id), categoria: "cobertura", el: n }); });
c(l && l.forros).forEach(function (n) { if (n && n.id != null) m.push({ id: String(n.id), categoria: "forro", el: n }); });
c(l && l.volumes).forEach(function (n) { if (n && n.id != null) m.push({ id: String(n.id), categoria: "volume", el: n }); });
c(l && l.familias).forEach(function (n) { if (n && n.id != null) m.push({ id: String(n.id), categoria: "familia", el: n }); });
c(l && l.ambientes).forEach(function (n) { if (n && n.id != null) m.push({ id: String(n.id), categoria: "ambiente", el: n }); });
return m;
}
function i(l) { return (g[l.categoria] || "Peça") + " " + l.id; }
var j = /^(marcar\.(marca|comentarios|imagem)|marcar\.params\.[A-Za-zÀ-ÿ0-9_]+|ajustarTipo\.valores\.[A-Za-zÀ-ÿ0-9_:]+|ajustarAmbiente\.(nome|numero|acabPiso|acabBase|acabParede|acabForro|ocupacao|ocupante|departamento|comentarios))$/;
var k = {
NOME_CAT: g,
selecionarPorId: function (l, m, n) {
var o = d(m).split(/[,;\s]+/).map(function (y) { return y.trim(); }).filter(Boolean);
if (!o.length) return { ok: false, motivo: "Digite um ou mais IDs (o id da peça, a Marca ou o IfcGUID), separados por vírgula.", ids: [], naoAchados: [] };
var p = h(l), q = {}, r = {}, s = {};
p.forEach(function (y) { q[y.id] = y; });
var t = b("BimParam", "./bimparam.js");
if (t && t.resolver) {
try {
var u = t.resolver(l, n || {});
u.pecas.forEach(function (y) {
if (y.marca) (r[String(y.marca).toLowerCase()] = r[String(y.marca).toLowerCase()] || []).push(y.hospedeiro || y.id);
var z = t.valor(y, "IFC_GUID"); if (z) s[String(z)] = y.hospedeiro || y.id;
});
} catch (y) {}
}
var v = [], w = [], x = {};
o.forEach(function (y) {
var z = y.replace(/^edit:/i, ""), A = [];
if (q[z]) A = [z];
else if (s[y]) A = [s[y]];
else if (r[z.toLowerCase()]) A = r[z.toLowerCase()].slice();
x[y] = A;
if (!A.length) w.push(y);
A.forEach(function (B) { if (v.indexOf(B) < 0) v.push(B); });
});
return { ok: v.length > 0, ids: v, naoAchados: w, porToken: x,
motivo: v.length ? "" : "Nenhuma peça com " + (o.length > 1 ? "esses IDs" : "esse ID") + ": " + o.join(", ") + "." };
},
localizarSubstituir: function (l, m, n) {
n = n || {};
var o = b("BimParam", "./bimparam.js");
if (!o || !o.resolver) return { ok: false, motivo: "O registro de parâmetros (js/bimparam.js) não carregou.", achados: [], pulados: [] };
var p = d(n.procurar);
if (!p) return { ok: false, motivo: "Digite o texto a procurar.", achados: [], pulados: [] };
var q = n.maiusculas ? "g" : "gi", r = new RegExp(n.inteira ? "(^|[^A-Za-zÀ-ÿ0-9_])(" + f(p) + ")(?=$|[^A-Za-zÀ-ÿ0-9_])" : f(p), q);
var s = n.substituir != null, t = d(n.substituir);
function u(F) { return n.inteira ? F.replace(r, function (G, H) { return H + t; }) : F.replace(r, function () { return t; }); }
var v = o.resolver(l, m || {}), w = [], x = [], y = n.ids ? c(n.ids).map(String) : null;
var z = {}, A = {}, B = {}, C = {};
v.pecas.forEach(function (F) {
if (F.hospedeiro) return;
if (y && y.indexOf(F.id) < 0) return;
F.params.forEach(function (G) {
var H = G.def, I = G.valor;
if (typeof I !== "string" || !I || (H.dado !== "texto")) return;
if (n.params && c(n.params).indexOf(H.id) < 0) return;
r.lastIndex = 0;
if (!r.test(I)) return;
r.lastIndex = 0;
var J = d(H.escrita), K = s ? u(I) : I;
var L = { id: F.id, categoria: F.categoria, param: H.id, nome: H.nome, antes: I, depois: K, lado: H.lado };
if (!j.test(J) || H.leitura) { if (s) x.push({ id: F.id, param: H.id, motivo: H.nome + " é calculado (ou de leitura): não se troca" }); L.leitura = true; w.push(L); return; }
w.push(L);
if (!s || K === I) return;
var M;
if ((M = /^marcar\.(marca|comentarios|imagem)$/.exec(J))) {
if (M[1] === "marca") C[F.id] = { cat: F.categoria, marca: K.trim().slice(0, 24) };
(A[F.id] = A[F.id] || { op: "marcar", id: F.id })[M[1]] = K;
} else if ((M = /^marcar\.params\.(.+)$/.exec(J))) {
var N = A[F.id] = A[F.id] || { op: "marcar", id: F.id };
(N.params = N.params || {})[M[1]] = K;
} else if ((M = /^ajustarTipo\.valores\.(.+)$/.exec(J))) {
var O = F.categoria + "|" + F.tipoId, P = z[O] = z[O] || { cat: F.categoria, tipoId: F.tipoId, valores: {} };
P.valores[M[1]] = K;
} else if ((M = /^ajustarAmbiente\.(.+)$/.exec(J))) {
var Q = B[F.id] = B[F.id] || { op: "ajustarAmbiente", id: F.id, campos: {} };
Q.campos[M[1]] = K;
}
});
});
Object.keys(C).forEach(function (F) {
var G = C[F], H = v.porId[F], I = v.pecas.filter(function (J) {
if (J.id === F || J.categoria !== G.cat || (J.chaveMarca && H && J.chaveMarca === H.chaveMarca)) return false;
var K = C[J.id] ? C[J.id].marca : J.marca;
return K === G.marca;
})[0];
if (G.marca && I) {
x.push({ id: F, param: "ALL_MODEL_MARK", motivo: "a marca \"" + G.marca + "\" ficaria repetida (" + I.id + ")" });
delete A[F].marca;
if (Object.keys(A[F]).length <= 2) delete A[F];
}
});
var D = Object.keys(A).map(function (F) { return A[F]; }).concat(Object.keys(B).map(function (F) { return B[F]; }));
Object.keys(z).forEach(function (F) {
var G = z[F];
var H = b("HidFamBocas", "./hidfambocas.js"), I = null;
if (H && H.validarValoresTipo && m && typeof m.avaliarFam === "function") {
v.pecas.forEach(function (L) { if (!I && L.categoria === G.cat && String(L.tipoId) === String(G.tipoId)) I = c(l.familias).filter(function (M) { return String(M.id) === String(L.id); })[0] || null; });
var J = I ? H.validarValoresTipo(l, m.avaliarFam, I, G.valores) : null;
if (J) { x.push({ id: G.tipoId, param: "tipo", motivo: J }); return; }
}
var K = o.editarTipo(l, G.cat, G.tipoId, G.valores, null, m || {});
if (K.ok) D.push(K.op); else x.push({ id: G.tipoId, param: "tipo", motivo: K.motivo });
});
var E = !D.length ? null : (D.length === 1 ? D[0] : { op: "lote", id: (m && typeof m.novoId === "function" ? String(m.novoId()) : "subst-" + Date.now().toString(36)), origem: "localizar", ops: D });
return { ok: w.length > 0, achados: w, pulados: x, op: E, n: w.filter(function (F) { return !F.leitura; }).length,
motivo: w.length ? "" : "Nenhum parâmetro de texto com \"" + p + "\"." };
},
limparNaoUtilizados: function (l, m) {
var n = b("BimParam", "./bimparam.js"), o = [], p = [];
if (n && n.tipos) {
var q = (l && l.projeto && l.projeto.tipos) || {};
Object.keys(q).forEach(function (s) {
n.tipos(l, s, m || {}).forEach(function (t) {
if (!t.projeto || t.instancias.length) return;
o.push({ tipo: "tipo", categoria: s, id: t.id, nome: t.nome });
p.push({ op: "ajustarTipo", categoria: s, tipoId: String(t.id), apagar: true });
});
});
}
c(l && l.grupos).forEach(function (s) {
if (c(s.membros).length) return;
o.push({ tipo: "grupo", id: s.id, nome: s.nome });
p.push({ op: "grupo", acao: "apagar", id: s.id });
});
var r = !p.length ? null : (p.length === 1 ? p[0] : { op: "lote", id: (m && typeof m.novoId === "function" ? String(m.novoId()) : "limpar-" + p.length), origem: "limpar", ops: p });
return { itens: o, op: r };
},
advertencias: function (l, m) {
m = m || {};
var n = [];
function o(B, C, D) { n.push({ origem: B, texto: C, ids: c(D).map(String) }); }
if (!l) return n;
if (l.invalidas > 0) o("Modelo", l.invalidas + " operação(ões) da lista não valeram (peça que não existe mais, ou módulo que não carregou nesta tela).", []);
if (l.orfas > 0) o("Vãos", l.orfas + " porta(s)/janela(s) sem parede: a parede onde estavam foi apagada.", []);
var p = b("BimEdit", "./bimedit.js"), q = c(l.caixas).filter(function (B) { return B && B.tipo === "parede"; });
if (p && p.eixoDaCaixa) {
var r = q.map(function (B) { return p.eixoDaCaixa(B); });
for (var s = 0; s < q.length; s++) for (var t = s + 1; t < q.length; t++) {
var u = q[s], v = q[t];
var w = r[s].some(function (B) { return r[t].some(function (C) { return Math.abs(B.x - C.x) < 0.03 && Math.abs(B.z - C.z) < 0.03; }); });
if (!w) continue;
var x = c(u.juntas).some(function (B) { return String(B.com) === String(v.id); });
if (x) continue;
if (u.unir === false || v.unir === false) o("Paredes", "Canto sem união entre " + u.id + " e " + v.id + ": \"Unir nos cantos\" está desligado numa delas (o volume conta o canto duas vezes ou deixa vazio).", [u.id, v.id]);
else if (u.juntas || v.juntas) o("Paredes", "Canto sem união entre " + u.id + " e " + v.id + ": as paredes se tocam na ponta mas não se uniram (ângulo muito fechado, alturas que não se cruzam ou ponta curta demais).", [u.id, v.id]);
}
}
c(l.caixas).forEach(function (B) {
if (!B) return;
c(B.avisos).forEach(function (C) { o(g[B.tipo] ? g[B.tipo] + "s" : "Peças", (g[B.tipo] || "Peça") + " " + B.id + ": " + C, [B.id]); });
if (B.avisoNivel) o("Restrições", (g[B.tipo] || "Peça") + " " + B.id + ": " + B.avisoNivel, [B.id]);
if (B.escada && B.escada.calc) c(B.escada.calc.avisos).forEach(function (C) { o("Escadas", "Escada " + B.id + ": " + C, [B.id]); });
});
c(l.coberturas).forEach(function (B) { if (B && B.avisoNivel) o("Restrições", "Cobertura " + B.id + ": " + B.avisoNivel, [B.id]); });
if (p && p.vaosDasParedes && typeof m.avaliarFam === "function") {
var y = p.vaosDasParedes(l, m.avaliarFam);
Object.keys(y).forEach(function (B) { if (c(y[B].conflitos).length) o("Vãos", "Parede " + B + ": " + y[B].conflitos.length + " porta(s)/janela(s) sobreposta(s) a outro vão — o vão que encavala não abre (" + y[B].conflitos.join(", ") + ").", [B].concat(y[B].conflitos)); });
}
c(l.ambientes).forEach(function (B) { if (B && B.calc) c(B.calc.avisos).forEach(function (C) { o("Ambientes", "Ambiente " + (B.nome ? B.nome + " " : "") + B.id + ": " + C, [B.id]); }); });
c(l.ambientesAvisos).forEach(function (B) { o("Ambientes", B, []); });
c(l.forros).forEach(function (B) { if (B) c(B.avisos).forEach(function (C) { o("Forros", "Forro " + B.id + ": " + C, [B.id]); }); });
var z = b("BimParam", "./bimparam.js");
if (z && z.marcasAuto) { try { c(z.marcasAuto(l, m).avisos).forEach(function (B) { o("Marcas", B, []); }); } catch (B) {} }
var A = b("BimFases", "./bimfases.js");
if (A && A.faseado && A.faseado(l)) c(A.classificar(l, null, m).avisos).forEach(function (B) { o("Fases", B, []); });
c(l.gruposAvisos).forEach(function (B) { o("Grupos", B, []); });
return n;
},
chaveVistaInicial: function (l) { return "orcapro:bim:vista-inicial:" + d(l || "sem-obra"); }
};
a.BimGerenciar = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
