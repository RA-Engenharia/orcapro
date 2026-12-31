/*RA:fb756035b05742be91244eb021a30a9c:72a28957d1acfd8d58d313e44e82bb4c*/
(function (a) {
"use strict";
var b = [
{ id: "CPOS", re: /^\d{2}\.\d{2}\.\d{3}$/, fonte: "CPOS", aliases: ["CDHU"], certeza: 0.9, rotulo: "CPOS/CDHU-SP (NN.NN.NNN)" },
{ id: "SICRO", re: /^\d{7}$/, fonte: "SICRO", aliases: [], certeza: 0.5, rotulo: "SICRO (7 dígitos)" },
{ id: "SINAPI", re: /^\d{3,6}$/, fonte: "SINAPI", aliases: [], certeza: 0.6, rotulo: "SINAPI (numérico)" },
{ id: "ALFA", re: /^[A-Z]\.\d{2}\.\d{3}\.\d{6}$/i, fonte: null, aliases: [], certeza: 0, rotulo: "tabela estadual (L.NN.NNN.NNNNNN) — informe a base" },
{ id: "OUTRO", re: /./, fonte: null, aliases: [], certeza: 0, rotulo: "formato não reconhecido" }
];
var c = { CDHU: "CPOS", "CPOS/CDHU": "CPOS", "SINAPI DESONERADA": "SINAPI", "SINAPI_DES": "SINAPI", PROPRIO: "PROPRIA", "COMPOSICAO PROPRIA": "PROPRIA", COTACAO: "PROPRIA", MERCADO: "PROPRIA",
"DER-ES": "IOPES", DERES: "IOPES", "DER-ES EDIFICACOES": "IOPES", "DER-ES EDIFICAÇÕES": "IOPES",
DERESEDIFICACOES: "IOPES", DERESEDIFICAES: "IOPES", "IOPES-ES": "IOPES", IOPESES: "IOPES" };
var d = { de: 1, da: 1, do: 1, das: 1, dos: 1, em: 1, e: 1, ou: 1, a: 1, o: 1, as: 1, os: 1, para: 1, com: 1, sem: 1, por: 1, no: 1, na: 1, nos: 1, nas: 1, um: 1, uma: 1, ate: 1, tipo: 1, inclusive: 1, ref: 1, af: 1, "-": 1, fornecimento: 1, instalacao: 1, execucao: 1, ou_equivalente: 1 };
function e(i) {
i = String(i == null ? "" : i).toLowerCase();
try { i = i.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (j) {}
return i.replace(/[^a-z0-9%\/,.]+/g, " ").replace(/\s+/g, " ").trim();
}
function f(i) {
var j = e(String(i == null ? "" : i).replace(/²/g, "2").replace(/³/g, "3")).replace(/\s+/g, "");
var k = { m2: "m2", "m²": "m2", m3: "m3", "m³": "m3", und: "un", unid: "un", unidade: "un", pc: "un", peca: "un", ml: "m", metro: "m", kg: "kg", h: "h", hora: "h", mes: "mes", "un/mes": "mes", cj: "cj", conjunto: "cj", vb: "vb", verba: "vb", l: "l", t: "t", dia: "dia", km: "km", par: "par", cx: "cx" };
return k[j] || j;
}
var g = {
VERSAO: "1.0",
PADROES: b,
LIMIARES: { auto: 0.78, revisar: 0.42, codigoDescricao: 0.22 },
normalizarFonte: function (i) {
var j = String(i == null ? "" : i).trim().toUpperCase().replace(/\s+/g, " ");
if (!j) return "";
if (c[j]) return c[j];
j = j.replace(/[^A-Z0-9_]/g, "");
return c[j] || j;
},
reconhecer: function (i, j) {
var k = String(i == null ? "" : i).trim();
var l = this.normalizarFonte(j);
var m = { codigo: k, fonteDeclarada: l, fonteProvavel: l || null, padrao: null, certeza: l ? 1 : 0, rotulo: "" };
if (!k) return m;
for (var n = 0; n < b.length; n++) {
if (b[n].re.test(k)) {
m.padrao = b[n].id; m.rotulo = b[n].rotulo;
if (!l) { m.fonteProvavel = b[n].fonte; m.certeza = b[n].certeza; }
break;
}
}
return m;
},
variantes: function (i) {
var j = String(i == null ? "" : i).trim().replace(/\s+/g, ""), k = [];
var l = function (m) { if (m && k.indexOf(m) < 0) k.push(m); };
l(j);
if (/^\d+\.0+$/.test(j)) l(j.replace(/\.0+$/, ""));
if (/^0+\d+$/.test(j)) l(j.replace(/^0+/, ""));
if (/^\d{1,5}$/.test(j)) { l(("000000" + j).slice(-6)); l(("00000" + j).slice(-5)); }
return k;
},
tokens: function (i, j) {
var k = (j || e)(i).replace(/[\/,.]+/g, " ");
var l = [], m = {};
k.split(" ").forEach(function (n) {
if (!n || n.length < 2 || d[n]) return;
if (/^af_?\d/.test(n)) return;
if (m[n]) return; m[n] = 1; l.push(n);
});
return l;
},
similaridade: function (i, j, k, l, m) {
var n = (m && m.normalizar) || e, o = (m && m.unidadeChave) || f;
var p = this.tokens(i, n), q = this.tokens(j, n);
if (!p.length || !q.length) return 0;
var r = {}, s = {}; q.forEach(function (A) { r[A] = 1; }); p.forEach(function (A) { s[A] = 1; });
var t = 0, u = 0, v = 0;
p.forEach(function (A) {
var B = !!r[A] || (A.length >= 5 && q.some(function (C) { return C.indexOf(A) === 0 || A.indexOf(C) === 0 && C.length >= 5; }));
if (B) t++;
if (/\d/.test(A)) { u++; if (B) v++; }
});
var w = 0; q.forEach(function (A) { if (s[A]) w++; });
var x = t / p.length, y = w / q.length;
var z = x * 0.6 + y * 0.3;
if (k && l) { if (o(k) === o(l)) z += 0.1; else z *= 0.75; }
if (u && v < u) z *= 0.7;
if (!r[p[0]]) z *= 0.85;
if (!s[q[0]]) z *= 0.85;
return Math.max(0, Math.min(1, Math.round(z * 1000) / 1000));
},
termosDeBusca: function (i, j) {
var k = this.tokens(i, j).slice();
k.sort(function (l, m) { var n = /\d/.test(l) ? 1 : 0, o = /\d/.test(m) ? 1 : 0; if (n !== o) return n - o; return m.length - l.length; });
return k;
},
_indiceDescricao: function (i) {
if (i._idxDesc) return i._idxDesc;
var j = i.normalizar || e, k = {};
if (typeof i.itensDe === "function") {
(i.fontes || []).forEach(function (l) {
var m = i.itensDe(l) || [];
for (var n = 0; n < m.length; n++) {
var o = j(m[n].descricao || "").replace(/\s+/g, " ");
if (!o) continue;
(k[o] = k[o] || []).push({ item: m[n], fonte: l });
}
});
}
i._idxDesc = k;
return k;
},
_linha: function (i, j, k) {
return {
i: k, etapaIdx: j, item: i,
codigoLido: String(i.codigo || ""), fonteLida: this.normalizarFonte(i.fonte),
status: "pendente", via: "nenhum", fonte: "", codigo: "", descricaoBase: "", unidadeBase: "",
custoUnitario: 0, custoMO: 0, custoMAT: 0, custoEQ: 0, confianca: 0, motivo: "",
candidatos: [], escolhido: -1, comp: null, referencia: null, avisos: [], rastreio: []
};
},
_fontesParaVarrer: function (i, j) {
var k = this, l = [], m = function (o) { if (o && l.indexOf(o) < 0) l.push(o); };
var n = this._nomesDeBase(j.fontes);
[i.fonteDeclarada, i.fonteProvavel].forEach(function (o) {
if (!o) return;
n.forEach(function (p) { if (k.normalizarFonte(p) === o) m(p); });
m(o);
});
n.forEach(m);
return l;
},
_nomesDeBase: function (i) {
var j = [];
(i || []).forEach(function (k) { k = String(k == null ? "" : k).trim(); if (k && j.indexOf(k) < 0) j.push(k); });
return j;
},
_mesmaFonte: function (i, j) { return !!i && !!j && this.normalizarFonte(i) === this.normalizarFonte(j); },
aplicarCandidato: function (i, j, k, l) {
var m = i.candidatos[j]; if (!m) return i;
var n = (l && l.unidadeChave) || f;
i.escolhido = j; i.fonte = m.fonte; i.codigo = String(m.item.codigo);
i.descricaoBase = m.item.descricao || ""; i.unidadeBase = m.item.unidade || "";
i.custoUnitario = Number(m.item.custoUnitario) || 0;
i.custoMO = Number(m.item.custoMO) || 0; i.custoMAT = Number(m.item.custoMAT) || 0; i.custoEQ = Number(m.item.custoEQ) || 0;
i.confianca = Math.round(m.score * 100); i.motivo = m.motivo; i.via = k || m.via || i.via;
i.comp = null; i.referencia = null;
i.status = "casado";
i.avisos = i.avisos.filter(function (q) { return q.indexOf("Unidade") !== 0 && q.indexOf("Sem preço") !== 0; });
var o = i.item.unidade, p = m.item.unidade;
if (o && p && n(o) !== n(p)) { i.avisos.push("Unidade da planilha (" + o + ") difere da base (" + p + ") — confira a quantidade."); i.status = "revisar"; }
if (!(i.custoUnitario > 0)) { i.avisos.push("Sem preço na base para este código — informe a cotação."); i.status = "revisar"; }
if (m.item.bdiIncluso > 0) i.avisos.push("Preço da tabela " + m.fonte + " publicado COM BDI de " + m.item.bdiIncluso + "% — usado o custo direto (sem BDI) para o seu BDI não dobrar.");
return i;
},
decidir: function (i, j, k, l) {
var m = this, n = this._linha(i, j, k), o = l.limiares || this.LIMIARES;
var p = l.normalizar || e;
var q = this.reconhecer(n.codigoLido, n.fonteLida);
n.reconhecimento = q;
var r = String(i.descricao || "").trim();
var s = function (Z) { n.rastreio.push(Z); };
if (q.codigo && typeof l.obter === "function") {
var t = this._fontesParaVarrer(q, l), u = this.variantes(q.codigo), v = [];
s("código " + q.codigo + (q.fonteDeclarada ? " (fonte declarada " + q.fonteDeclarada + ")" : (q.fonteProvavel ? " (formato sugere " + q.fonteProvavel + ")" : "")) + " — varrendo " + t.join(" › "));
for (var w = 0; w < t.length; w++) {
for (var x = 0; x < u.length; x++) {
var y = l.obter(t[w], u[x]);
if (y) { v.push({ fonte: t[w], item: y, variante: u[x] }); break; }
}
if (v.length && m._mesmaFonte(q.fonteDeclarada, t[w])) break;
}
if (v.length) {
v.forEach(function (Z) {
var _ = r ? m.similaridade(r, Z.item.descricao, i.unidade, Z.item.unidade, l) : 1;
var $ = m._mesmaFonte(q.fonteDeclarada, Z.fonte), aa = _ >= o.codigoDescricao || !r;
var ba = $ ? (aa ? 1 : 0.5) : (aa ? 0.95 : 0.35);
var ca = $ ? (aa ? "código informado na base declarada (" + Z.fonte + ")" : "código " + q.codigo + " existe na base " + Z.fonte + " mas descreve OUTRO serviço — confira") :
(aa ? "código encontrado na base " + Z.fonte + " (descrição compatível)" : "código existe em " + Z.fonte + " mas descreve outro serviço");
if (Z.variante !== q.codigo) ca += " · lido como " + Z.variante;
n.candidatos.push({ fonte: Z.fonte, item: Z.item, score: ba, sim: _, motivo: ca, via: $ ? "codigo" : "codigo-inferido" });
});
n.candidatos.sort(function (Z, _) { return _.score - Z.score; });
var z = n.candidatos[0];
if (z.score >= 0.9) { this.aplicarCandidato(n, 0, z.via, l); s("casou: " + z.motivo); return n; }
if (z.via === "codigo") { z.score = 0.5; z.motivo = "código " + q.codigo + " existe na base " + z.fonte + " mas descreve OUTRO serviço — confira"; }
s("código achado em " + z.fonte + " mas a descrição não bate (sim " + z.sim + ") — segue pela descrição");
} else s("código não existe em nenhuma das bases escolhidas");
}
if (r) {
var A = this._indiceDescricao(l), B = p(r).replace(/\s+/g, " ");
var C = A[B] || [];
if (C.length) {
var D = C[0];
for (var E = 0; E < C.length; E++) if ((l.fontes || []).indexOf(C[E].fonte) < (l.fontes || []).indexOf(D.fonte)) D = C[E];
n.candidatos.unshift({ fonte: D.fonte, item: D.item, score: 0.98, sim: 1, motivo: "descrição idêntica à da base " + D.fonte + (n.codigoLido ? " (código " + n.codigoLido + " da planilha não confere — corrigido para " + D.item.codigo + ")" : ""), via: "descricao-exata" });
this.aplicarCandidato(n, 0, "descricao-exata", l);
if (n.codigoLido && String(D.item.codigo) !== n.codigoLido) n.avisos.push("Código da planilha (" + n.codigoLido + ") substituído por " + D.item.codigo + " — descrição idêntica na base " + D.fonte + ".");
s("descrição idêntica em " + D.fonte + " → " + D.item.codigo);
return n;
}
}
if (r && typeof l.buscar === "function") {
var F = this.termosDeBusca(r, p), G = {}, H = [];
var I = [], J = F.filter(function (Z) { return /\d/.test(Z); }), K = F.filter(function (Z) { return !/\d/.test(Z); });
if (K.length >= 3) I.push(K.slice(0, 3).join(" "));
if (K.length >= 2) { I.push(K.slice(0, 2).join(" ")); I.push(K[0] + " " + K[K.length - 1]); }
if (K.length >= 3) I.push(K[1] + " " + K[2]);
if (K.length && J.length) I.push(K[0] + " " + J[0]);
if (K.length) I.push(K[0]);
if (!K.length && F.length) I.push(F[0]);
if (l.sinonimos) {
var L = K.map(function (Z) { var _ = l.sinonimos[Z]; return _ ? String(_).split(/\s+/)[0] : Z; });
if (L.join(" ") !== K.join(" ")) { if (L.length >= 2) I.push(L.slice(0, 2).join(" ")); I.push(L[0]); }
}
I.forEach(function (Z) {
if (H.length >= 240) return;
(l.buscar(Z, { fontes: l.fontes, max: Z.indexOf(" ") < 0 ? 200 : 120 }) || []).forEach(function (_) {
var $ = _.fonte + ":" + _.item.codigo; if (G[$]) return; G[$] = 1;
var aa = m.similaridade(r, _.item.descricao, i.unidade, _.item.unidade, l);
H.push({ fonte: _.fonte, item: _.item, score: aa, sim: aa, motivo: "busca por descrição (similaridade " + Math.round(aa * 100) + "%)", via: "descricao" });
});
});
H.sort(function (Z, _) { return _.score - Z.score; });
var M = H.slice(0, 3);
if (l.semPendente && i.unidade) {
var N = l.unidadeChave || f, O = N(i.unidade);
M = H.filter(function (Z) { return N(Z.item.unidade) === O; }).slice(0, 3);
}
n.candidatos = M.concat(n.candidatos.filter(function (Z) { return !G[Z.fonte + ":" + Z.item.codigo]; })).slice(0, 4);
var P = n.candidatos.some(function (Z) { return Z.via === "codigo" && Z.score === 0.5; });
if (M.length && M[0].score >= o.auto && !P) {
this.aplicarCandidato(n, 0, "descricao", l); s("descrição parecida (" + Math.round(M[0].score * 100) + "%) → " + M[0].fonte + " " + M[0].item.codigo);
return n;
}
if (P) {
this.aplicarCandidato(n, 0, n.candidatos[0].via === "codigo" ? "codigo" : "descricao", l);
n.status = "revisar";
n.avisos.push("O código " + q.codigo + " existe na base " + q.fonteDeclarada + " mas descreve outro serviço — escolha entre o código e a descrição.");
s("código divergente da descrição — revisar");
return n;
}
if (M.length && M[0].score >= o.revisar) {
this.aplicarCandidato(n, 0, "descricao", l);
n.status = "revisar";
n.avisos.push("Semelhança média (" + Math.round(M[0].score * 100) + "%) — confira o candidato ou escolha outro.");
s("candidato médio (" + Math.round(M[0].score * 100) + "%) — revisar");
return n;
}
s(M.length ? "melhor candidato fraco (" + Math.round(M[0].score * 100) + "%)" : "busca por descrição sem resultado");
}
if (r && typeof l.elaborar === "function") {
var Q = l.unidadeChave || f;
l._compCache = l._compCache || {}; l.codigosGerados = l.codigosGerados || [];
var R = p(r) + "|" + Q(i.unidade || "");
var S = l._compCache[R];
if (S) {
n.status = "propria"; n.via = "analogia"; n.fonte = "PROPRIA"; n.comp = S.comp; n.referencia = S.referencia;
n.codigo = S.comp.codigo; n.descricaoBase = S.comp.descricao; n.unidadeBase = S.comp.unidade;
n.custoUnitario = S.custoUnitario; n.custoMO = S.custoMO; n.custoMAT = S.custoMAT; n.custoEQ = S.custoEQ;
n.confianca = S.confianca; n.motivo = S.motivo + " (mesma composição do item " + S.i + ")"; n.avisos = S.avisos.slice(); n.compartilhada = true;
s("reusa a composição própria do item " + S.i);
return n;
}
var T = null;
try { T = l.elaborar(r, { unidade: i.unidade || "", codigosExistentes: l.codigosGerados.slice() }); } catch (Z) { T = { ok: false, erro: String(Z && Z.message || Z) }; }
if (T && T.ok && T.comp && (T.comp.insumos || []).length) {
var U = T.referencia || {}, V = U.unidade || "", W = !i.unidade || !V || Q(V) === Q(i.unidade);
var X = Number(U.score) || 0;
var Y = l.semPendente && T.confianca !== "alta";
if (Y) {
n.candidatos.push({ fonte: "SINAPI", item: { codigo: U.codigo, descricao: U.descricao, unidade: V, custoUnitario: (T.rota && T.rota.preco) || 0 }, score: Math.round(X * 40) / 100, sim: X, motivo: "análoga de confiança " + (T.confianca || "baixa") + " — não aplicada no orçamento gerado", via: "descricao" });
s("análoga " + U.codigo + " com confiança " + (T.confianca || "baixa") + " — fica para a IA compor");
} else if (!W) {
n.candidatos.push({ fonte: "SINAPI", item: { codigo: U.codigo, descricao: U.descricao, unidade: V, custoUnitario: (T.rota && T.rota.preco) || 0 }, score: Math.round(X * 50) / 100, sim: X, motivo: "análoga mais próxima, mas a unidade difere (" + V + " × " + i.unidade + ") — coeficientes não se transferem", via: "descricao" });
n.avisos.push("A análoga " + U.codigo + " é por " + V + " e o item é por " + i.unidade + " — não dá para copiar os coeficientes.");
s("análoga " + U.codigo + " com unidade diferente — pendente");
} else if (T.rota && T.rota.tipo === "oficial" && T.rota.preco > 0 && T.rota.codigo) {
n.candidatos.unshift({ fonte: "SINAPI", item: { codigo: T.rota.codigo, descricao: T.rota.descricao || U.descricao, unidade: T.rota.unidade || V, custoUnitario: T.rota.preco, custoMO: 0, custoMAT: 0, custoEQ: 0 }, score: Math.max(0.42, Math.min(0.77, X)), sim: X, motivo: "análoga oficial já precificada na base (semelhança " + Math.round(X * 100) + "%)", via: "analogia-oficial" });
this.aplicarCandidato(n, 0, "analogia-oficial", l);
n.status = "revisar";
n.avisos.push("Sugerida a composição oficial " + T.rota.codigo + " por analogia — confira se é o mesmo serviço; se não for, use 'Elaborar composição'.");
s("análoga oficial precificada " + T.rota.codigo + " → revisar");
return n;
} else {
n.status = "propria"; n.via = "analogia"; n.fonte = "PROPRIA";
n.comp = T.comp; n.referencia = { codigo: U.codigo, descricao: U.descricao, unidade: V, score: X };
n.codigo = T.comp.codigo; n.descricaoBase = T.comp.descricao; n.unidadeBase = T.comp.unidade || i.unidade || "";
n.custoUnitario = (T.custo && T.custo.total) || 0; n.custoMO = (T.custo && T.custo.mo) || 0; n.custoMAT = (T.custo && T.custo.mat) || 0; n.custoEQ = (T.custo && T.custo.eq) || 0;
n.confianca = T.confianca === "alta" ? 75 : (T.confianca === "media" ? 55 : 35);
n.motivo = "composição própria elaborada por analogia com " + U.codigo + " (coeficientes oficiais" + (T.rota && T.rota.tipo === "cotar" ? "; faltam preços de insumo — cotar" : "") + ")";
if (T.aviso) n.avisos.push(T.aviso);
if (T.rota && T.rota.tipo === "cotar") { n.avisos.push("Insumo(s) sem preço nesta UF: " + (T.rota.faltam || []).map(function (Z) { return Z.codigo; }).join(", ") + " — informe a cotação para o custo fechar."); }
l.codigosGerados.push(T.comp.codigo);
l._compCache[R] = { i: k, comp: T.comp, referencia: n.referencia, custoUnitario: n.custoUnitario, custoMO: n.custoMO, custoMAT: n.custoMAT, custoEQ: n.custoEQ, confianca: n.confianca, motivo: n.motivo, avisos: n.avisos.slice() };
s("composição própria por analogia com " + U.codigo + " (" + T.confianca + ")");
return n;
}
} else s("sem análoga na base analítica" + (T && T.erro ? ": " + String(T.erro).slice(0, 80) : ""));
}
n.status = "pendente"; n.via = "nenhum"; n.fonte = "PROPRIA";
n.comp = { codigo: "", descricao: r || "(sem descrição)", unidade: String(i.unidade || "un"), insumos: [], observacao: "Casca criada pelo Orçamentista: nenhuma base escolhida tem este serviço e não houve análoga. Informe os insumos e coeficientes." };
n.motivo = "sem correspondência nas bases escolhidas e sem análoga para elaborar";
n.confianca = 0;
s("pendente");
return n;
},
planejar: function (i, j) {
j = j || {}; j.fontes = this._nomesDeBase(j.fontes);
var k = this, l = [], m = 0;
(i || []).forEach(function (n, o) {
(n.itens || []).forEach(function (p) { l.push(k.decidir(p, o, m++, j)); });
});
return { plano: l, resumo: this.resumo(l), fontes: j.fontes.slice() };
},
planejarAsync: function (i, j, k) {
var l = this;
j = j || {}; j.fontes = this._nomesDeBase(j.fontes);
var m = [];
(i || []).forEach(function (q, r) { (q.itens || []).forEach(function (s) { m.push({ it: s, ei: r }); }); });
var n = [], o = 0, p = 8;
return new Promise(function (q, r) {
var s = function () {
try {
var t = Math.min(m.length, o + p);
for (; o < t; o++) n.push(l.decidir(m[o].it, m[o].ei, o, j));
if (k) { try { k(o, m.length); } catch (u) {} }
if (o < m.length) setTimeout(s, 0);
else q({ plano: n, resumo: l.resumo(n), fontes: j.fontes.slice() });
} catch (u) { r(u); }
};
s();
});
},
resumo: function (i) {
var j = { total: i.length, casado: 0, revisar: 0, propria: 0, pendente: 0, porVia: {}, custoDireto: 0, semPreco: 0 };
i.forEach(function (k) {
j[k.status] = (j[k.status] || 0) + 1;
j.porVia[k.via] = (j.porVia[k.via] || 0) + 1;
var l = Number(k.item && k.item.quantidade) || 0, m = h(k);
if (m > 0) j.custoDireto += l * m; else j.semPreco++;
});
j.custoDireto = Math.round(j.custoDireto * 100) / 100;
return j;
},
itemParaOrcamento: function (i) {
var j = i.item, k = Number(j.custoUnitario) > 0;
if (i.status === "casado" || i.status === "revisar") {
var l = Number(i.custoUnitario) || 0, m = k ? Number(j.custoUnitario) : l;
var n = (l > 0 && m > 0) ? m / l : 1;
return {
codigo: i.codigo, baseFonte: i.fonte === "SINAPI" ? null : i.fonte,
descricao: j.descricao || i.descricaoBase, unidade: j.unidade || i.unidadeBase,
custoUnitario: m, custoMO: (Number(i.custoMO) || 0) * n, custoMAT: (Number(i.custoMAT) || 0) * n, custoEQ: (Number(i.custoEQ) || 0) * n,
orcamentista: { status: i.status, via: i.via, confianca: i.confianca, motivo: i.motivo, codigoLido: i.codigoLido, fonteLida: i.fonteLida }
};
}
if (i.status === "propria" && i.comp) {
return {
codigo: i.comp.codigo, baseFonte: "PROPRIA", descricao: i.comp.descricao || j.descricao, unidade: i.comp.unidade || j.unidade || "un",
custoUnitario: k ? Number(j.custoUnitario) : (Number(i.custoUnitario) || 0), custoMO: Number(i.custoMO) || 0, custoMAT: Number(i.custoMAT) || 0, custoEQ: Number(i.custoEQ) || 0,
orcamentista: { status: "propria", via: i.via, confianca: i.confianca, motivo: i.motivo, referencia: i.referencia && i.referencia.codigo, codigoLido: i.codigoLido, fonteLida: i.fonteLida }
};
}
return {
codigo: (i.comp && i.comp.codigo) || "", baseFonte: (i.comp && i.comp.codigo) ? "PROPRIA" : null, descricao: j.descricao, unidade: j.unidade || "un",
custoUnitario: k ? Number(j.custoUnitario) : 0,
orcamentista: { status: "pendente", via: "nenhum", confianca: 0, motivo: i.motivo, codigoLido: i.codigoLido, fonteLida: i.fonteLida }
};
},
numerosDe: function (i) {
return (String(i || "").match(/\d+(?:[.,]\d+)?/g) || []).map(function (j) { return j.replace(".", ","); });
},
candidatosInsumo: function (i, j) {
if (!j || typeof j.buscar !== "function") return [];
var k = j.normalizar || e, l = this.tokens(i, k), m = this.termosDeBusca(i, k);
var n = m.filter(function (v) { return !/\d/.test(v); }), o = this.numerosDe(i).slice(0, 2);
var p = l[0] || n[0] || "", q = l.filter(function (v, w) { return w > 0 && !/\d/.test(v); })[0] || "";
var r = [n.slice(0, 3).join(" "), n.slice(0, 2).join(" "), p && o.length ? p + " " + o.join(" ") : "", p && q ? p + " " + q : "", p];
var s = (j.fontesInsumo && j.fontesInsumo.length) ? j.fontesInsumo : j.fontes;
var t = {}, u = [];
r.forEach(function (v) {
v = String(v || "").trim(); if (!v || t["q:" + v]) return; t["q:" + v] = 1;
(j.buscar(v, { fontes: s, max: 80 }) || []).forEach(function (w) {
var x = w.fonte + ":" + w.item.codigo; if (t[x]) return; t[x] = 1;
if (w.fonte === "PROPRIA") {
var y = w.item.insumos ? w.item : (typeof j.obter === "function" ? j.obter("PROPRIA", w.item.codigo) : null);
if (y && (y.pendente || (y.insumos || []).some(function (z) { return !(Number(z.custoUnitario) > 0); }))) return;
}
u.push(w);
});
});
return u;
},
pontuarInsumo: function (i, j, k, l) {
var m = (l && l.normalizar) || e;
var n = this.similaridade(i, k.descricao, j, k.unidade, l);
var o = this.numerosDe(i), p = this.numerosDe(k.descricao);
if (o.length) n += o.every(function (t) { return p.indexOf(t) > -1; }) ? 0.10 : -0.10;
var q = this.tokens(i, m), r = this.tokens(k.descricao, m);
if (q[0] && r[0] && (q[0] === r[0] || (q[0].length >= 5 && r[0].indexOf(q[0].slice(0, 5)) === 0))) n += 0.05;
var s = function (t) { return /(^| )(nao|sem)( |$)/.test(" " + m(t) + " "); };
if (s(i) !== s(k.descricao)) n -= 0.10;
return Math.round(n * 1000) / 1000;
},
precoPorEquivalencia: function (i, j, k) {
var l = this, m = (k && k.unidadeChave) || f;
var n = m(i && i.unidade), o = String((i && i.descricao) || "");
if (!o) return null;
var p = [];
(j || []).forEach(function (s) {
var t = s && s.item; if (!t || !(Number(t.custoUnitario) > 0)) return;
if (String(t.codigo) === String(i.codigo) && s.fonte === i.fonte) return;
if (n && m(t.unidade) !== n) return;
var u = l.similaridade(o, t.descricao, i.unidade, t.unidade, k);
if (u >= 0.55) p.push({ c: s, sim: l.pontuarInsumo(o, i.unidade, t, k) });
});
if (!p.length) return null;
p.sort(function (s, t) { return t.sim - s.sim; });
var q = p[0].sim, r = p[0];
p.forEach(function (s) { if (s.sim >= q - 0.05 && Number(s.c.item.custoUnitario) > Number(r.c.item.custoUnitario)) r = s; });
return { custoUnitario: Number(r.c.item.custoUnitario), codigo: String(r.c.item.codigo), fonte: r.c.fonte, descricao: r.c.item.descricao, sim: r.sim, equivalentes: p.length };
},
candidatosParaIA: function (i, j, k, l) {
var m = this;
return m.candidatosInsumo(i, k).filter(function (n) { return n && n.item && Number(n.item.custoUnitario) > 0; })
.map(function (n) { return { r: n, s: m.pontuarInsumo(i, j, n.item, k) }; })
.sort(function (n, o) { return o.s - n.s; }).slice(0, l || 15).map(function (n) { return n.r; });
},
aplicarEquivalenteIA: function (i, j, k, l, m) {
var n = (m && m.unidadeChave) || f, o = j && j.item;
if (!o || !(Number(o.custoUnitario) > 0) || !(k > 0)) return false;
var p = Math.abs(k - 1) < 1e-9 && n(i.unidade || "") === n(o.unidade || "");
var q = Math.round(Number(o.custoUnitario) * k * 10000) / 10000;
if (!(q > 0)) return false;
i.memoria = (i.memoria ? i.memoria + " · " : "") + "era \"" + String(i.descricao).slice(0, 60) + "\" (" + i.codigo + ") — equivalente escolhido pela IA: " +
j.fonte + " " + o.codigo + " (" + String(o.descricao).slice(0, 60) + ", " + (o.unidade || "?") + ")" +
(p ? "" : " × " + String(k).replace(".", ",") + " = " + String(q).replace(".", ",")) + (l ? " — " + l : "") + "; conferir";
if (p) { i.codigo = String(o.codigo); i.fonte = j.fonte; i.descricao = o.descricao; }
else { i.codigo = "EQ-" + o.codigo; i.fonte = "PROPRIA"; }
i.custoUnitario = q;
return true;
},
validarComposicaoIA: function (i, j, k) {
if (!i || !j || !Array.isArray(j.insumos) || !j.insumos.length) return null;
var l = this, m = [], n = 0;
j.insumos.forEach(function (p, q) {
var r = String(p && p.descricao || "").trim(), s = Number(p && p.coeficiente) || 0;
if (!r || !(s > 0) || s > 10000) return;
var t = String(p.categoria || "").toUpperCase(); t = t === "MO" || t === "EQ" ? t : "MAT";
var u = null;
l.candidatosInsumo(r, k).forEach(function (v) {
var w = l.pontuarInsumo(r, p.unidade, v.item, k), x = l.similaridade(r, v.item.descricao, p.unidade, v.item.unidade, k);
if (x >= 0.6 && (!u || w > u.s)) u = { s: w, b: x, r: v };
});
if (u && u.b >= 0.6 && Number(u.r.item.custoUnitario) > 0) {
m.push({ codigo: String(u.r.item.codigo), descricao: u.r.item.descricao, unidade: u.r.item.unidade || p.unidade || "", coeficiente: s, custoUnitario: Number(u.r.item.custoUnitario), categoria: t, tipo: "insumo", fonte: u.r.fonte, memoria: String(p.memoria || "coeficiente proposto pela IA — confira") });
} else {
n++;
m.push({ codigo: "COT-" + (q + 1), descricao: r, unidade: String(p.unidade || ""), coeficiente: s, custoUnitario: 0, categoria: t, tipo: "insumo", fonte: "PROPRIA", memoria: "insumo proposto pela IA sem correspondência nas bases — cotar" });
}
});
if (!m.length) return null;
var o = { total: 0, mo: 0, mat: 0, eq: 0 };
m.forEach(function (p) { var q = Math.round(p.coeficiente * p.custoUnitario * 100) / 100; o.total += q; if (p.categoria === "MO") o.mo += q; else if (p.categoria === "EQ") o.eq += q; else o.mat += q; });
return { insumos: m, custo: o, aCotar: n, unidade: String(j.unidade || i.item.unidade || "un"), aviso: "Estrutura proposta pela IA (confiança baixa): " + m.length + " insumo(s), " + n + " a cotar. Confira coeficiente por coeficiente." };
}
};
function h(i) {
if (Number(i.item && i.item.custoUnitario) > 0) return Number(i.item.custoUnitario);
return Number(i.custoUnitario) || 0;
}
a.Orcamentista = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
