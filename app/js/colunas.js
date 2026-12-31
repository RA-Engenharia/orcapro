/*RA:d69ef3cfd5c154082fd18248e3647333:d98d0b017a68dbb189d3b92953147cb9*/
(function (a) {
"use strict";
function b(j) {
if (a[j]) return a[j];
if (typeof require === "function") {
try { var k = require("./" + j.toLowerCase() + ".js"); if (k) return k; } catch (l) {}
}
return null;
}
function c() { return b("Util"); }
function d() { return b("Orcamento"); }
function e() { return b("Licitacao"); }
function f(j) { var k = c(); return k ? k.num(j) : (Number(j) || 0); }
function g(j) { return Math.round((Number(j) || 0) * 100) / 100; }
var h = [
{ id: "pubdi", rotulo: "Preço unit. c/ BDI", ajuda: "Preço unitário COM BDI, ao lado do custo unitário (sem BDI), com o mesmo arredondamento e a mesma incidência do BDI do orçamento." },
{ id: "cat", rotulo: "Custo MO / MAT / EQ", ajuda: "Custo total da linha separado em mão de obra, material e equipamento, na proporção da composição do item na base dele (SINAPI, IOPES, ORSE, SUDECAP…) ou das parcelas do próprio item; a soma fecha com o Custo Total. Item sem composição na base fica com “—” e o resumo diz por quê." },
{ id: "ref", rotulo: "Preço ref. e diferença (licitação)", ajuda: "Preço de referência do órgão e a diferença para o nosso preço unitário com BDI." }
];
var i = {
GRUPOS: h,
LIMITE_PADRAO: 5,
DICA_DESCLASSIFICA: "Em licitação, preço unitário acima da referência pode desclassificar a proposta",
cfg: function (j) {
var k = d();
if (k && k.garantirConfig) return k.garantirConfig(j).colunas;
return (j && j.config && j.config.colunas) || { pubdi: null, cat: null, ref: null, limiteAcimaPct: 5 };
},
limite: function (j) { var k = Number(this.cfg(j).limiteAcimaPct); return isFinite(k) && k >= 0 ? k : this.LIMITE_PADRAO; },
_licitacao: function (j) { var k = e(); return !!(k && k.ativo && k.ativo(j)); },
visivel: function (j, k) {
var l = this.cfg(j)[k];
if (l === true || l === false) return l;
if (k === "pubdi" || k === "ref") return this._licitacao(j);
return false;
},
definir: function (j, k, l) {
if (["pubdi", "cat", "ref"].indexOf(k) < 0) return false;
var m = this.cfg(j);
m[k] = (l === true || l === false) ? l : null;
return true;
},
definirLimite: function (j, k) {
var l = Number(String(k == null ? "" : k).replace(",", "."));
if (!isFinite(l) || l < 0 || l > 1000) return false;
this.cfg(j).limiteAcimaPct = l;
return true;
},
layout: function (j) {
var k = this.visivel(j, "pubdi"), l = this.visivel(j, "cat"), m = this.visivel(j, "ref");
var n = (k ? 1 : 0) + (m ? 2 : 0), o = l ? 3 : 0;
return { pubdi: k, cat: l, ref: m, nPre: n, nPos: o, total: 9 + n + o,
algumaNova: k || l || m };
},
_catDe: function (j) {
var k = String((j && (j.categoria || j.cat)) || "").toUpperCase();
return (k === "MO" || k === "MAT" || k === "EQ") ? k : "";
},
categoriasItem: function (j, k) {
if (!j) return null;
var l = d(), m = this, n = null;
var o = (l && l.parcelasAtivas) ? l.parcelasAtivas(j) : ["custoMO", "custoMAT", "custoEQ"];
var p = function (z) {
return { mo: o.indexOf("custoMO") >= 0 ? z.mo : 0, mat: o.indexOf("custoMAT") >= 0 ? z.mat : 0, eq: o.indexOf("custoEQ") >= 0 ? z.eq : 0 };
};
var q = f(j.custoMO), r = f(j.custoMAT), s = f(j.custoEQ);
if (q + r + s > 0) { n = p({ mo: q, mat: r, eq: s }); n.fonte = "item"; return n; }
if (Array.isArray(j.insumos) && j.insumos.length) {
var t = 0, u = 0, v = 0, w = 0;
j.insumos.forEach(function (z) {
if (!z || typeof z !== "object") return;
var A = f(z.coeficiente) * f(z.custoUnitario);
w += A;
if (String(z.tipo || "").toUpperCase() === "COMPOSICAO") return;
var B = m._catDe(z);
if (B === "MO") t += A; else if (B === "MAT") u += A; else if (B === "EQ") v += A;
});
var x = f(j.custoUnitario);
if (x > 0 && (t + u + v) > 0 && Math.abs(w - x) <= Math.max(0.02, x * 0.01) && Math.abs((t + u + v) - x) <= Math.max(0.02, x * 0.01)) {
n = p({ mo: t, mat: u, eq: v }); n.fonte = "insumos"; return n;
}
}
if (k) {
var y = this._doAnalitico(j, k);
if (y) {
n = p(y);
if (!(n.mo + n.mat + n.eq > 0)) return null;
n.fonte = y.fonte; n.origem = y.origem; return n;
}
}
return null;
},
fonteDoItem: function (j) {
var k = b("InsumosOrc");
if (k && k.fonteDaLinha) return k.fonteDaLinha({ item: j || {} });
var l = String((j && (j.baseFonte || j.origem)) || "SINAPI").toUpperCase();
return l === "PROPRIO" ? "PROPRIA" : l;
},
proporcoes: function (j, k, l) {
if (!j) return null;
var m = f(j.custoMO), n = f(j.custoMAT), o = f(j.custoEQ);
if (m + n + o > 0) return { mo: m, mat: n, eq: o };
var p = Array.isArray(j.insumos) ? j.insumos : [];
if (!p.length) return null;
var q = this, r = l || {}, s = String(j.codigo || "");
if (s) { if (r[s]) return null; r[s] = 1; }
m = 0; n = 0; o = 0;
p.forEach(function (t) {
if (!t || typeof t !== "object") return;
var u = (t.custoTotal != null && f(t.custoTotal) > 0) ? f(t.custoTotal) : f(t.coeficiente) * f(t.custoUnitario);
if (!(u > 0)) return;
if (String(t.tipo || "").toUpperCase() === "COMPOSICAO" && typeof k === "function") {
var v = null;
try { v = k(t); } catch (z) { v = null; }
var w = v ? q.proporcoes(v, k, r) : null;
var x = w ? w.mo + w.mat + w.eq : 0;
if (x > 0) { m += u * w.mo / x; n += u * w.mat / x; o += u * w.eq / x; return; }
}
var y = q._catDe(t);
if (y === "MO") m += u; else if (y === "EQ") o += u; else if (y === "MAT") n += u;
});
if (s) delete r[s];
return (m + n + o) > 0 ? { mo: m, mat: n, eq: o } : null;
},
catInsumo: function (j) {
var k = String(j == null ? "" : j).toUpperCase().replace(/[ÃÁÂÀ]/g, "A").replace(/Ç/g, "C").replace(/\s+/g, " ").trim();
if (k === "MO" || /^MAO DE OBRA/.test(k) || /^ENCARGO/.test(k)) return "MO";
if (k === "MAT" || /^MATERIA/.test(k)) return "MAT";
if (k === "EQ" || /^EQUIP/.test(k)) return "EQ";
return "";
},
_doAnalitico: function (j, k) {
var l = String(j.codigo == null ? "" : j.codigo).trim();
if (!l) return null;
var m = this.fonteDoItem(j), n = null;
try { n = k.composicao ? k.composicao(j) : null; } catch (t) { n = null; }
if (n) {
var o = this.proporcoes(n, k.abrirSub ? function (t) { return k.abrirSub(t, m); } : null);
if (o) {
var p = (k.origem ? k.origem(m, j) : null) || {};
return { mo: o.mo, mat: o.mat, eq: o.eq, fonte: "analitico",
origem: { base: m, codigo: l, uf: p.uf || "", comp: p.comp || "", regime: p.regime || "", daSintetico: !!n.daSintetico, compOrc: p.compOrc || "" } };
}
}
var q = null;
try { q = k.insumo ? k.insumo(j) : null; } catch (t) { q = null; }
var r = q ? this.catInsumo(q.categoria) : "";
if (r) {
var s = (k.origem ? k.origem(m, j) : null) || {};
return { mo: r === "MO" ? 1 : 0, mat: r === "MAT" ? 1 : 0, eq: r === "EQ" ? 1 : 0, fonte: "insumo",
origem: { base: m, codigo: l, uf: s.uf || "", comp: s.comp || "", insumo: r } };
}
return null;
},
textoOrigem: function (j) {
if (!j || !j.tem) return "";
if (j.fonte === "item") return "Parcelas MO/MAT/EQ do próprio item.";
if (j.fonte === "insumos") return "Insumos gravados no próprio item (somam o custo dele).";
var k = j.origem || {};
var l = [k.uf, k.comp].filter(Boolean).join(" ") + (k.regime ? ", " + k.regime : "");
if (j.fonte === "insumo") {
var m = k.insumo === "MO" ? "mão de obra" : (k.insumo === "EQ" ? "equipamento" : "material");
return "O item é o insumo " + k.base + " " + k.codigo + ": 100% " + m + (l ? " (" + l + ")" : "") + ".";
}
if (j.fonte === "analitico") {
var n = (k.daSintetico ? "Proporção MO/MAT/EQ que o sintético da " + k.base + " traz para a composição " + k.codigo
: "Proporção da composição " + k.base + " " + k.codigo) + (l ? " (" + l + ")" : "") +
", aplicada ao custo do item.";
if (k.compOrc && k.comp && k.compOrc !== k.comp) n += " O orçamento é de " + k.compOrc + ".";
return n;
}
return "";
},
MOTIVOS: {
"sem-codigo": "item sem código",
"propria": "composição própria (do órgão ou sua) ou cotação, sem analítico",
"sem-analitico": "o órgão não publica o analítico em arquivo aberto",
"nao-suporta": "base sem analítico no OrçaPRO",
"nao-carregada": "analítico da base não carregado",
"parcela-ausente": "a composição não tem a parcela que o item fatura (só MO / só MAT+EQ)",
"nao-encontrado": "código não encontrado no analítico da competência",
"sem-discriminacao": "insumo de serviço, sem discriminação MO/MAT/EQ"
},
motivoSem: function (j, k) {
var l = String((j && j.codigo) == null ? "" : j.codigo).trim();
var m = function (u, v) { return { chave: u, texto: v }; };
if (!l) return m("sem-codigo", "Item sem código: não há composição para separar.");
var n = this.fonteDoItem(j);
var o = String((j && j.baseFonte) || "").trim();
if (k && this._doAnalitico(j, k)) return m("parcela-ausente", "A composição " + n + " " + l + " não tem a parcela que este item fatura (" + (j.modoCusto === "mo" ? "só mão de obra" : "só material + equipamento") + ").");
var p = n === "PROPRIA" || /^PROP-/i.test(l) || /^(CPU|CCU|COT)/i.test(l) || /COTA|^CCU|^CPU/i.test(o);
if (p) {
if (/COTA/i.test(o) || /^COT/i.test(l)) return m("propria", "Cotação de mercado (" + (o || l) + "): preço fechado, sem composição.");
return m("propria", "Composição própria" + (o ? " " + o : "") + " sem insumos na base própria — o item traz só o preço.");
}
var q = (k && k.estado) ? k.estado(n, j) : "sem-ctx";
var r = (k && k.origem) ? (k.origem(n, j) || {}) : {};
var s = [r.uf, r.comp].filter(Boolean).join(" ");
switch (q) {
case "carregado":
var t = null;
try { t = k.insumo ? k.insumo(j) : null; } catch (u) { t = null; }
if (t) return m("sem-discriminacao", "Insumo " + n + " " + l + " da categoria “" + String(t.categoria || "?") + "”: não separa em MO/MAT/EQ.");
return m("nao-encontrado", "Código " + l + " não está no analítico " + n + (s ? " " + s : "") + ".");
case "carregando": return m("nao-carregada", "Carregando o analítico " + n + "…");
case "pendente": return m("nao-carregada", "Analítico " + n + " ainda não carregado.");
case "outra-uf": return m("nao-carregada", "O analítico " + n + " carregado é de outro estado; abra o orçamento de novo.");
case "outro-regime-des": return m("nao-carregada", "Item desonerado e o analítico " + n + " carregado é o não desonerado: a proporção de MO seria a do outro regime.");
case "outro-regime-one": return m("nao-carregada", "Item não desonerado e o analítico " + n + " carregado é o desonerado: a proporção de MO seria a do outro regime.");
case "sem-arquivo": return m("nao-carregada", "Não há arquivo do analítico " + n + " para esta UF nesta instalação (orçamento sem UF, ou sem servidor).");
case "falhou": return m("nao-carregada", "Não consegui baixar o analítico " + n + " — confira a internet; o sistema tenta de novo ao redesenhar, em 1 minuto.");
case "sem-publicacao": return m("sem-analitico", "A " + n + " não publica o analítico em arquivo aberto.");
case "sem-ctx": return m("nao-carregada", "Analítico não consultado neste documento.");
}
return m("nao-suporta", "A base " + n + " não tem analítico no OrçaPRO.");
},
categorias: function (j, k, l) {
var m = this;
k = k || d().calcular(j);
var n = { porLinha: {}, porEtapa: [], porSub: {}, total: this._zero(),
cobertura: { n: 0, sep: 0, sem: 0, porBase: {}, porMotivo: {}, carregando: [], semLista: [] } };
var o = n.cobertura, p = {};
(k.linhas || []).forEach(function (r) {
var s = r.item || {};
var t = m.categoriasItem(s, l);
var u = t ? m._linhaNoCusto(t, f(r.custoTotal)) : { tem: false, mo: 0, mat: 0, eq: 0 };
var v = m.fonteDoItem(s);
var w = o.porBase[v] || (o.porBase[v] = { n: 0, sep: 0 });
o.n++; w.n++;
if (u.tem) { o.sep++; w.sep++; }
else {
var x = m.motivoSem(s, l);
u.motivo = x.texto; u.motivoChave = x.chave;
o.sem++;
o.porMotivo[x.chave] = (o.porMotivo[x.chave] || 0) + 1;
if (x.chave === "nao-carregada" && l && l.estado && l.estado(v, s) === "carregando" && !p[v]) { p[v] = 1; o.carregando.push(v); }
o.semLista.push({ itemId: r.itemId, numero: r.numero || "", codigo: String(s.codigo == null ? "" : s.codigo), base: v,
baseFonte: String(s.baseFonte || ""), descricao: String(s.descricao || ""), custoTotal: g(r.custoTotal), motivo: x.texto, chave: x.chave });
}
n.porLinha[r.itemId] = u;
var y = n.porEtapa[r.etapaIdx] || (n.porEtapa[r.etapaIdx] = m._zero());
var z = [y, n.total];
if (r.subEtapaId) z.push(n.porSub[r.subEtapaId] || (n.porSub[r.subEtapaId] = m._zero()));
z.forEach(function (A) {
A.n++;
if (u.tem) { A.mo += u.mo; A.mat += u.mat; A.eq += u.eq; A.comAna++; } else A.sem++;
});
});
var q = function (r) { r.mo = g(r.mo); r.mat = g(r.mat); r.eq = g(r.eq); };
n.porEtapa.forEach(function (r) { if (r) q(r); });
Object.keys(n.porSub).forEach(function (r) { q(n.porSub[r]); });
q(n.total);
return n;
},
textoCobertura: function (j) {
if (!j || !j.n) return "";
var k = j.sep + " de " + j.n + " ite" + (j.n === 1 ? "m" : "ns") + " separado" + (j.sep === 1 ? "" : "s");
if (j.sem) k += " · " + j.sem + " sem separação";
return k;
},
textoMotivos: function (j) {
var k = this;
if (!j || !j.sem) return "";
return Object.keys(j.porMotivo).sort(function (l, m) { return j.porMotivo[m] - j.porMotivo[l]; }).map(function (l) {
return j.porMotivo[l] + " " + (k.MOTIVOS[l] || l);
}).join("; ");
},
_zero: function () { return { mo: 0, mat: 0, eq: 0, n: 0, comAna: 0, sem: 0 }; },
_linhaNoCusto: function (j, k) {
var l = f(j.mo) + f(j.mat) + f(j.eq);
var m = { tem: true, mo: 0, mat: 0, eq: 0, fonte: j.fonte, origem: j.origem || null };
if (!(l > 0) || !(k > 0)) return m;
m.mo = g(k * f(j.mo) / l); m.mat = g(k * f(j.mat) / l); m.eq = g(k * f(j.eq) / l);
var n = g(g(k) - (m.mo + m.mat + m.eq));
if (Math.abs(n) >= 0.005) {
var o = "mo";
["mat", "eq"].forEach(function (p) { if (m[p] > m[o]) o = p; });
m[o] = g(m[o] + n);
}
return m;
},
precoUnitComBdi: function (j, k) {
var l = d().garantirConfig(j);
if (l.bdiIncidencia !== "final") return f(k.precoUnit);
var m = e();
if (m && m._puComBdi) return m._puComBdi(j, k);
var n = j && j.bdi ? f(j.bdi.percentual) : 0;
return g(f(k.custoUnitario) * (1 + n / 100));
},
referencia: function (j, k) {
var l = e();
if (!l || !k || !k.item) return null;
var m = l.refDoItem(j, k.item);
if (!m) return null;
var n = f(m.comBdi) > 0 && !m.soSemBdi, o, p, q;
if (n) { o = f(m.comBdi); p = this.precoUnitComBdi(j, k); q = "comBdi"; }
else if (f(m.semBdi) > 0) { o = f(m.semBdi); p = f(k.custoUnitario); q = "semBdi"; }
else return null;
var r = o > 0 ? (p / o - 1) * 100 : 0;
var s = this.limite(j), t;
if (p < o - 0.005) t = "abaixo";
else if (r <= s + 1e-9) t = "proximo";
else t = "acima";
return { ref: o, tipo: q, nosso: p, difPct: r, faixa: t, texto: this.textoDif(r),
origem: m.origem || m.fonte || "", bdiAssumido: !!m.bdiAssumido, doOrgao: !!m.doOrgao };
},
textoDif: function (j) {
var k = Math.abs(Math.round(j * 10) / 10);
var l = k.toFixed(1).replace(".", ",");
return (j < 0 ? "−" : "+") + l + "%";
},
temReferencia: function (j, k) {
var l = this;
k = k || d().calcular(j);
return (k.linhas || []).some(function (m) { return !!l.referencia(j, m); });
},
mapaReferencias: function (j, k) {
var l = this, m = {};
k = k || d().calcular(j);
(k.linhas || []).forEach(function (n) { var o = l.referencia(j, n); if (o) m[n.itemId] = o; });
return m;
}
};
a.Colunas = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : this);
