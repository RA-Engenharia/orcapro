/*RA:5c94abfacc40860dd78fd854d07139c2:d26acb9df7ee711c414fe994cc93aec3*/
(function (a) {
"use strict";
var b = a.MorRegras || (typeof require === "function" ? require("./regras.js") : null);
var c = a.MorGeometria || (typeof require === "function" ? require("./geometria.js") : null);
var d = a.MorCatalogo || (typeof require === "function" ? require("./catalogo.js") : null);
var e = function (s) { return Math.round((Number(s) || 0) * 100) / 100; };
function f(s, t) { return Object.prototype.hasOwnProperty.call(s, t); }
function g(s) { return s === undefined || s === null || s === ""; }
function h(s) {
if (typeof s === "number") return Math.floor(s) === s ? String(s) : String(e(s)).replace(".", ",");
return String(s);
}
function i(s, t) {
return String(s).replace(/\{([A-Za-z_][A-Za-z0-9_.]*)\}/g, function (u, v) { return f(t, v) ? h(t[v]) : u; });
}
function j(s, t) {
if (s.bool) {
if (t === true || t === "true" || t === "sim" || t === 1 || t === "1") return true;
if (t === false || t === "false" || t === "nao" || t === "não" || t === 0 || t === "0") return false;
return undefined;
}
if (s.num) {
var u = c.num(t, null);
if (u === null) return undefined;
if ((s.min != null && u < s.min) || (s.max != null && u > s.max)) return undefined;
return u;
}
if (s.op) return s.op.indexOf(t) > -1 ? t : undefined;
return undefined;
}
function k(s, t) {
var u = {}, v = [];
d.ordemPerguntas().forEach(function (w) {
var x = d.pergunta(w), y;
if (t && f(t, w) && !g(t[w])) {
y = j(x, t[w]);
if (y === undefined) v.push("A resposta «" + t[w] + "» para «" + x.txt + "» não vale (fora da lista ou da faixa); usei o padrão.");
else { s[w] = y; u[w] = "resposta"; return; }
}
if (x.padraoExpr) {
var z = b.tentar(x.padraoExpr, s);
if (z.ok) y = z.valor; else { v.push("Padrão de «" + x.txt + "» com erro: " + z.erro); return; }
} else if (x.padraoDe) {
y = x.mapa[s[x.padraoDe]];
if (y === undefined) { v.push("Sem padrão de «" + x.txt + "» para «" + s[x.padraoDe] + "»."); return; }
} else y = x.padrao;
s[w] = y; u[w] = "padrao";
});
return { origem: u, avisos: v };
}
function l(s) { return s.codigos && s.codigos.length ? s.codigos[0] : ""; }
function m(s, t, u) {
var v = {}, w = [], x = {}, y = {};
(u || []).forEach(function (z) { y[z[0]] = z[1]; });
if (s === null || s === undefined) return v;
w.push(String(s));
while (w.length) {
(w.shift().match(/[A-Za-z_][A-Za-z0-9_.]*/g) || []).forEach(function (z) {
if (x[z]) return; x[z] = 1;
if (f(t, z) && (typeof t[z] === "number" || typeof t[z] === "boolean" || typeof t[z] === "string")) v[z] = typeof t[z] === "number" ? e(t[z]) : t[z];
if (f(y, z)) w.push(String(y[z]));
});
}
return v;
}
function n(s, t, u) {
u = u || {};
var v = {}, w, x = [], y = [], z = [];
for (w in t.ctx) if (f(t.ctx, w)) v[w] = t.ctx[w];
if (s.geometria === "cobertura") {
var A = c.cobertura(t.g, t.p, v["cob.inclinacao"], v["cob.beiral"]);
for (w in A) if (f(A, w)) v[w] = A[w];
}
s.vars.forEach(function (D) {
var E = b.tentar(D[1], v);
if (E.ok) v[D[0]] = E.valor; else x.push(s.id + "." + D[0] + ": " + E.erro);
});
var B = [];
s.premissas.forEach(function (D) {
if (D.quando) { var E = b.tentar(D.quando, v); if (!E.ok || !E.valor) return; }
B.push(i(D.texto, v));
});
s.itens.forEach(function (D) {
var E = s.id + "." + D.chave, F = true, G;
if (D.quando) {
G = b.tentar(D.quando, v);
if (!G.ok) { x.push(E + ": " + G.erro); z.push(C(D, E, 0, G.erro, B, "erro")); return; }
F = !!G.valor;
}
if (!F) return;
if (D.qtd === null) { z.push(C(D, E, 0, "", B, "qtdpendente")); return; }
var H = b.tentar(D.qtd, v);
if (!H.ok) { x.push(E + ": " + H.erro); z.push(C(D, E, 0, H.erro, B, "erro")); return; }
var I = e(H.valor);
if (!(I > 0)) return;
z.push(C(D, E, I, "", B, "ok"));
});
function C(D, E, F, G, H, I) {
var J = l(D);
return {
etapa: s.etapa,
codigo: J,
fonte: J ? "SINAPI" : "",
descricao: D.desc,
unidade: D.un,
quantidade: F,
formula: D.formula,
parametrico: true,
estado: I,
erro: G,
mor: {
regra: E, formula: D.qtd === null ? "" : D.qtd, premissas: H.slice(), origem: "catalogo",
qtdOrigem: D.sugestao ? "sugerido" : (D.implicito ? "implicito" : "estimado"),
porque: D.porque ? i(D.porque, v) : "",
confianca: (J && I === "ok") ? "alta" : "pendente",
codigos: D.codigos.slice(), intencao: D.intencao,
vars: m(D.qtd, v, s.vars)
}
};
}
z.forEach(function (D) {
if (D.estado === "qtdpendente" && !u.pendentes) return;
y.push(D);
});
return { etapa: s, linhas: y, erros: x, premissas: B, ctx: v };
}
function o(s, t, u) {
var v = c.normalizar(s);
if (!v.ok) return { ok: false, erros: v.erros, premissas: v.premissas };
var w = c.derivar(v.p);
var x = c.contexto(v.p, w.g);
x.modo = u;
var y = k(x, t);
return { ok: true, erros: [], p: v.p, g: w.g, ctx: x, premissas: v.premissas.concat(w.premissas), origem: y.origem, avisos: y.avisos };
}
function p(s, t, u) {
if (a[s]) return a[s];
if (typeof require === "function") { try { return require(u); } catch (v) { return null; } }
return null;
}
function q(s, t, u) {
u = u || {};
var v = p("MorCasador", "MorCasador", "./casador.js"), w = p("MorCompositor", "MorCompositor", "./compositor.js");
var x = { estado: "pendente", codigo: "", fonte: "", confianca: 0, motivo: "", casador: null, compositor: null, composicao: null };
if (!v || !t) { x.motivo = "casador indisponível"; return x; }
var y = u.memoria ? p("MorMemoria", "MorMemoria", "./memoria.js") : null, z = [];
if (y) {
var A = s.descricao;
var B = s.unidade ? y.consultarCasamento(u.memoria, A, s.unidade) : null;
if (B && typeof t.obter === "function") {
var C = t.obter(B.fonte, B.codigo);
var D = C ? v.medidasEUnidade({ descricao: s.descricao, unidade: s.unidade }, C, t) : { ok: false, motivo: "o código não existe mais na base" };
if (C && Number(C.custoUnitario) > 0 && D.ok) {
x.estado = "casado"; x.codigo = B.codigo; x.fonte = B.fonte; x.confianca = 1; x.confiancaTexto = "memória"; x.via = "memoria"; x.memoria = B;
x.motivo = "decidido igual nas vezes anteriores (" + B.usos + " uso(s)" + (B.corrigido ? ", corrigido por você" : "") + "; mesma descrição, medidas e unidade) — confiança: memória";
x.casador = { ok: true, sugestoes: [], via: "memoria" };
return x;
}
}
z = [];
if (s.unidade && typeof t.obter === "function") y.sugerirCasamentos(u.memoria, A, s.unidade).forEach(function (J) {
var K = t.obter(J.fonte, J.codigo);
var L = t.unidadeChave || function (M) { return String(M || "").toLowerCase(); };
if (K && Number(K.custoUnitario) > 0 && L(K.unidade) === L(s.unidade)) z.push({ codigo: String(J.codigo), fonte: J.fonte, descricao: K.descricao, unidade: K.unidade, custoUnitario: K.custoUnitario, confianca: 0.95, memoria: true, aviso: "memória: usado antes para «" + String(J.intencao).slice(0, 50) + "» — confira a medida" });
});
var E = s.unidade ? y.composicaoDaMemoria(u.memoria, A, s.unidade) : null;
if (E) {
var F = E.origem || {};
x.estado = "composto"; x.codigo = E.comp.codigo; x.fonte = "PROPRIA"; x.confianca = 0.9; x.confiancaTexto = "memória"; x.via = "memoria";
x.composicao = { ok: true, comp: E.comp, familia: F.familia || "", referencia: F.referencia || {}, regras: F.regras || [], premissas: [], confianca: "alta", daMemoria: true };
x.motivo = "composição aceita antes (" + E.usos + " uso(s)) — confiança: memória";
return x;
}
}
var G = v.casar({ descricao: s.descricao, unidade: s.unidade, intencao: s.intencao }, t, u.casador);
if (!G.ok && z.length) G.sugestoes = z.concat((G.sugestoes || []).filter(function (J) { return !z.some(function (K) { return String(K.codigo) === String(J.codigo); }); })).slice(0, 3);
x.casador = G;
if (G.ok) {
x.estado = "casado"; x.codigo = G.codigo; x.fonte = G.fonte; x.confianca = G.confianca; x.motivo = G.motivo;
return x;
}
if (w && t.analitico && t.analitico.length) {
t._morComp = t._morComp || {};
var H = String(s.descricao).replace(/\s+/g, " ").toUpperCase() + "|" + String(s.unidade || "").toLowerCase();
var I = t._morComp[H];
if (!I) { I = w.compor(s.descricao, s.unidade, t, u.compositor); t._morComp[H] = I; if (I.ok) { t.codigosExistentes = (t.codigosExistentes || []).concat([I.comp.codigo]); } }
x.compositor = I;
if (I.ok) {
x.estado = "composto"; x.codigo = I.comp.codigo; x.fonte = "PROPRIA"; x.confianca = I.confianca === "alta" ? 0.9 : 0.6; x.composicao = I;
x.motivo = "composição própria " + I.comp.codigo + " (família " + I.familia + ", referência SINAPI " + I.referencia.codigo + ")";
return x;
}
}
x.motivo = "casador: " + G.motivo + (x.compositor ? " · compositor: " + x.compositor.motivo : "");
return x;
}
var r = {
r2: e, interpolar: i,
gerar: function (s) {
var t = c.normalizar(s);
if (!t.ok) return { ok: false, erros: t.erros, linhas: [], premissas: t.premissas };
var u = o(s, c.respostasLegado(t.p), "legado");
var v = [], w = [], x = u.premissas.slice();
d.etapas().forEach(function (y) {
if (y.novo) return;
var z = n(y, u, { pendentes: false });
z.linhas.forEach(function (A) { v.push(A); });
z.erros.forEach(function (A) { w.push(A); });
z.premissas.forEach(function (A) { if (x.indexOf(A) < 0 && /^(Elétrica|Hidráulica):/.test(A)) x.push(A); });
});
return { ok: true, erros: [], p: u.p, g: u.g, linhas: v, premissas: x, pendencias: w };
},
resolverUm: q,
resolverPendentes: function (s, t, u) {
var v = { total: 0, casados: 0, compostos: 0, pendentes: 0, itens: [] };
(s || []).forEach(function (w) {
if (w.codigo || w.estado === "erro") return;
v.total++;
var x = q({ descricao: w.descricao, unidade: w.unidade, intencao: w.mor && w.mor.intencao }, t, u);
w.mor = w.mor || {};
if (x.estado === "casado") {
w.codigo = x.codigo; w.fonte = x.fonte; w.mor.origem = "casador";
w.mor.confianca = (w.estado === "ok" && x.confianca >= 0.9) ? "alta" : (w.estado === "ok" ? "media" : "pendente");
w.mor.casamento = { confianca: x.confianca, motivo: x.motivo, sugestoes: x.casador.sugestoes || [] };
v.casados++;
} else if (x.estado === "composto") {
w.codigo = x.codigo; w.fonte = "PROPRIA"; w.mor.origem = "composta";
w.mor.confianca = w.estado === "ok" ? "media" : "pendente";
w.mor.composicao = { codigo: x.codigo, familia: x.composicao.familia, referencia: x.composicao.referencia, regras: x.composicao.regras, premissas: x.composicao.premissas, confianca: x.composicao.confianca };
w.compPropria = x.composicao.comp;
if (x.composicao.conferir) { w.mor.conferirMotivo = "custo total da família divergiu até " + x.composicao.erroCustoMedido + "% da SINAPI nos ensaios"; w.mor.confianca = "media"; }
v.compostos++;
} else {
w.mor.pendencia = {
casador: x.casador ? x.casador.motivo : "", sugestoes: x.casador ? (x.casador.sugestoes || []) : [],
compositor: x.compositor ? x.compositor.motivo : "", faltou: x.compositor ? (x.compositor.faltou || []) : []
};
v.pendentes++;
}
v.itens.push({ regra: w.mor.regra || "", descricao: w.descricao, estado: x.estado, codigo: x.codigo, confianca: x.confianca, motivo: x.motivo });
});
return v;
},
resolverCatalogo: function (s, t) {
var u = [];
d.etapas().forEach(function (w) {
w.itens.forEach(function (x) {
if (x.codigos && x.codigos.length) return;
u.push({ etapa: w.etapa, codigo: "", fonte: "", descricao: x.desc, unidade: x.un, estado: "ok", mor: { regra: w.id + "." + x.chave, intencao: x.intencao, confianca: "pendente" } });
});
});
var v = r.resolverPendentes(u, s, t);
v.linhas = u;
return v;
},
previaEtapa: function (s, t, u) {
var v = d.etapa(s);
if (!v) return { ok: false, erros: ["Etapa «" + s + "» não existe no catálogo."], perguntas: [], itens: [] };
var w = o(t, u || {}, "manual");
if (!w.ok) return { ok: false, erros: w.erros, perguntas: [], itens: [], precisaObra: true };
var x = n(v, w, { pendentes: true });
var y = v.perguntas.map(function (A) { return A.id; });
v.usa.forEach(function (A) { if (y.indexOf(A) < 0) y.push(A); });
var z = [];
y.forEach(function (A) {
var B = d.pergunta(A); if (!B) return;
if (B.quando) { var C = b.tentar(B.quando, w.ctx); if (C.ok && !C.valor) return; }
z.push({
id: A, txt: B.txt, tipo: B.op ? "op" : (B.num ? "num" : "bool"), op: B.op || null, rotulos: B.rotulos || null,
valor: w.ctx[A], respondida: w.origem[A] === "resposta", min: B.min, max: B.max
});
});
return { ok: true, erros: [], perguntas: z, itens: x.linhas, pendencias: x.erros, premissas: w.premissas.concat(x.premissas), avisos: w.avisos, p: w.p, g: w.g };
}
};
r._interno = { resolver: k, avaliarEtapa: n, preparar: o, coagir: j };
if (typeof module !== "undefined" && module.exports) module.exports = r;
a.Mor = r;
})(typeof window !== "undefined" ? window : globalThis);
