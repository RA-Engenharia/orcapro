/*RA:5d265a08f1d7d931276ef668fba92417:573dee387930e44ef5325c415bdd841d*/
(function (a) {
"use strict";
var b = {};
function c(e) {
if (typeof e === "number") return isFinite(e) ? e : 0;
var f = String(e == null ? "" : e).replace(/[^0-9,.\-]/g, "");
if (!f) return 0;
if (f.indexOf(",") > -1) {
f = f.replace(/\./g, "").replace(",", ".");
} else if (f.indexOf(".") > -1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(f)) f = f.replace(/\./g, "");
}
var g = parseFloat(f);
return isFinite(g) ? g : 0;
}
b.num = c;
b.CONTRATOS_PRODUCAO = ["terceiro", "empreiteiro", "pj", "autonomo"];
b.CONTRATOS_POR_DIA = ["clt", "diarista"];
b.elegivel = function (e) {
var f = e || {};
if (f.pagaProducao === true) return true;
return b.CONTRATOS_PRODUCAO.indexOf(String(f.tipoContrato || "")) > -1;
};
b.elegiveis = function (e) {
return (e || []).filter(function (f) {
return f && f.status !== "inativo" && b.elegivel(f);
});
};
b.recebeTambemPorDia = function (e) {
var f = e || {};
return f.pagaProducao === true &&
b.CONTRATOS_POR_DIA.indexOf(String(f.tipoContrato || "")) > -1;
};
b.motivoInelegivel = function (e) {
var f = e || {};
if (b.elegivel(f)) return "";
if (f.tipoContrato === "clt") return "É CLT (tem salário). Para pagar por produção também, marque \"paga por produção\" no cadastro dele.";
if (f.tipoContrato === "diarista") return "É diarista (recebe por dia na Folha Semanal). Marcar produção aqui pagaria duas vezes pelo mesmo dia — se for mesmo por produção, marque no cadastro.";
return "O tipo de contrato dele não é de pagamento por produção. Marque \"paga por produção\" no cadastro se for o caso.";
};
b.idDoItem = function (e, f) {
var g = e || {};
if (g.pid) return String(g.pid);
return "i" + (f == null ? 0 : f);
};
b.novoPid = function (e) {
var f = 1, g = e || {};
while (g["p" + f]) f++;
return "p" + f;
};
b.carimbarPids = function (e) {
var f = {};
(e || []).forEach(function (g) { if (g && g.pid) f[g.pid] = 1; });
(e || []).forEach(function (g) {
if (!g) return;
if (!g.pid) { g.pid = b.novoPid(f); f[g.pid] = 1; }
});
return e;
};
b.validarItem = function (e) {
var f = e || {};
var g = f.producao || [];
var h = [], i = [];
var j = 0, k = {};
g.forEach(function (m, n) {
var o = c(m && m.qtd);
if (!m || !m.colaboradorId) { h.push("Linha " + (n + 1) + ": escolha a pessoa."); return; }
if (k[m.colaboradorId]) {
h.push("A mesma pessoa aparece duas vezes (" + (m.nome || m.colaboradorId) + ") — some as quantidades numa linha só.");
}
k[m.colaboradorId] = 1;
if (o < 0) h.push("Quantidade negativa em " + (m.nome || "uma das linhas") + ".");
j += o;
});
var l = c(f.qtdExecutada);
if (g.length && l > 0) {
if (j - l > 0.01) {
h.push("A produção lançada (" + j + ") passa do executado no dia (" + l + "). "
+ "Ou o executado está menor do que foi feito, ou alguma quantidade individual está errada.");
} else if (l - j > 0.01) {
i.push("Sobra " + Math.round((l - j) * 100) / 100 + " " + (f.unidade || "")
+ " sem dono: foi feito pela equipe mas não está lançado para ninguém. Isso é normal se parte do serviço não é paga por produção.");
}
}
if (g.length && l <= 0) {
h.push("Este serviço tem produção lançada para pessoas mas está SEM quantidade executada no dia. "
+ "Sem esse número não existe teto — a produção viraria pagamento sem nada com o que comparar. Preencha o \"feito hoje\".");
}
return { ok: !h.length, erros: h, avisos: i, soma: j, executado: l };
};
b.limparParaPortal = function (e) {
return (e || []).map(function (f) {
var g = {}, h;
for (h in f) { if (Object.prototype.hasOwnProperty.call(f, h) && h !== "producao") g[h] = f[h]; }
return g;
});
};
b.chave = function (e, f, g, h) {
return String(e) + "|" + b.idDoItem(f, g) + "|" + String(h);
};
b.STATUS_NAO_PAGA = { rejeitada: 1, cancelada: 1 };
b.jaMedido = function (e) {
var f = {};
(e || []).forEach(function (g) {
if (!g || g.cancelada) return;
if (b.STATUS_NAO_PAGA[String(g.status || "")]) return;
(g.linhas || []).forEach(function (h) {
if (!h) return;
(h.origens || []).forEach(function (i) {
if (!i) return;
if (typeof i === "string") { f[i] = Infinity; return; }
if (i.o) f[i.o] = (f[i.o] === Infinity ? Infinity : (f[i.o] || 0) + c(i.q));
});
if (h.origem) f[h.origem] = Infinity;
});
});
return f;
};
b.ESTADOS_QUE_PAGAM = ["aprovado", "publicado", "publicado_legado", "finalizado_legado"];
b.podePagar = function (e) {
var f = e || {};
var g = String(f.estado || "");
if (g) return b.ESTADOS_QUE_PAGAM.indexOf(g) > -1;
var h = String(f.status || "");
return h === "finalizado" || h === "publicado";
};
b.acumular = function (e, f) {
var g = f || {};
var h = g.jaMedido || {};
var i = {}, j = [], k = [], l = [];
(e || []).forEach(function (m) {
if (!m) return;
if (g.obraId && m.obraId !== g.obraId) return;
var n = String(m.data || "");
if (g.de && n && n < g.de) return;
if (g.ate && n && n > g.ate) return;
var o = b.podePagar(m);
(m.atividadesItens || []).forEach(function (p, q) {
(p && p.producao ? p.producao : []).forEach(function (r) {
if (!r || !r.colaboradorId) return;
var s = c(r.qtd);
if (s <= 0) return;
var t = b.chave(m.id, p, q, r.colaboradorId);
var u = {
colaboradorId: r.colaboradorId, nome: r.nome || "",
servico: p.descricao || "", codigo: p.numero || "", unidade: p.unidade || "",
etapa: p.etapa || "", obraId: m.obraId || "", data: n, qtd: s, origem: t,
refId: p.refId || "", origemItem: p.origem || "", codigoBase: p.codigo || ""
};
var v = h[t];
if (v === Infinity) { l.push(u); return; }
if (v > 0) {
var w = Math.round((s - v) * 100) / 100;
if (w <= 0.01) { l.push(u); return; }
u.qtd = w;
u.jaPagoAntes = v;
s = w;
}
if (!o) { k.push(u); return; }
var x = r.colaboradorId + "|" + (m.obraId || "") + "|" + (p.numero || p.descricao || "") + "|" + (p.unidade || "");
if (!i[x]) {
i[x] = {
colaboradorId: r.colaboradorId, nome: r.nome || "",
servico: p.descricao || "", codigo: p.numero || "", unidade: p.unidade || "",
etapa: p.etapa || "", obraId: m.obraId || "",
refId: p.refId || "", origemItem: p.origem || "", codigoBase: p.codigo || "",
qtd: 0, dias: 0, origens: [], primeiraData: n, ultimaData: n
};
j.push(i[x]);
}
var y = i[x];
y.qtd = Math.round((y.qtd + s) * 100) / 100;
y.dias += 1;
y.origens.push({ o: t, q: s });
if (n && (!y.primeiraData || n < y.primeiraData)) y.primeiraData = n;
if (n && (!y.ultimaData || n > y.ultimaData)) y.ultimaData = n;
});
});
});
j.sort(function (m, n) {
return (m.nome || "").localeCompare(n.nome || "") || (m.servico || "").localeCompare(n.servico || "");
});
return { linhas: j, pendentes: k, jaPagos: l };
};
function d(e) { return String(e == null ? "" : e).trim().toLowerCase(); }
b.identidadeServico = function (e) {
var f = e || {};
if (f.codigoBase) return "b:" + String(f.codigoBase);
if (f.refId) return "r:" + String(f.obraId || "") + ":" + String(f.refId);
return "d:" + String(f.obraId || "") + ":" + String(f.servico || f.codigo || "");
};
b.chavePreco = function (e) {
var f = e || {};
return String(f.colaboradorId) + "|" + String(f.obraId || "") + "|" +
b.identidadeServico(f) + "|" + d(f.unidade);
};
b.precoDe = function (e, f) {
var g = e || {};
var h = b.chavePreco(f);
if (g[h] != null && g[h] !== "") return c(g[h]);
var i = "*|" + String((f || {}).obraId || "") + "|" +
b.identidadeServico(f) + "|" + d((f || {}).unidade);
if (g[i] != null && g[i] !== "") return c(g[i]);
return null;
};
b.migrarPrecos = function (e, f) {
var g = {}, h = [], i = {}, j;
var k = {};
(f || []).forEach(function (m) {
var n = String(m.colaboradorId) + "|" + String(m.codigo || m.servico || "");
if (!k[n]) k[n] = [];
var o = b.chavePreco(m);
if (k[n].indexOf(o) === -1) k[n].push(o);
});
for (j in (e || {})) {
if (!Object.prototype.hasOwnProperty.call(e, j)) continue;
if (j.split("|").length >= 4) { g[j] = e[j]; continue; }
var l = k[j] || [];
if (l.length === 1) { g[l[0]] = e[j]; i[j] = 1; }
else h.push({ chave: j, valor: e[j], destinos: l.length });
}
return { precos: g, ambiguos: h };
};
b.medir = function (e, f) {
var g = [], h = 0, i = 0;
(e || []).forEach(function (j) {
var k = b.precoDe(f, j);
var l = {
colaboradorId: j.colaboradorId, nome: j.nome, servico: j.servico, codigo: j.codigo,
unidade: j.unidade, qtd: j.qtd, dias: j.dias, obraId: j.obraId,
refId: j.refId || "", codigoBase: j.codigoBase || "",
origens: (j.origens || []).slice(),
precoUnit: k, valor: null, pendente: false
};
if (k == null) { l.pendente = true; i++; }
else {
l.valor = Math.round(j.qtd * k * 100) / 100;
h = Math.round((h + l.valor) * 100) / 100;
}
g.push(l);
});
return { linhas: g, total: h, semPreco: i };
};
b.porPessoa = function (e) {
var f = {}, g = [];
(e || []).forEach(function (h) {
var i = h.colaboradorId + "|" + (h.obraId || "");
if (!f[i]) {
f[i] = { colaboradorId: h.colaboradorId, nome: h.nome, obraId: h.obraId || "", itens: [], total: 0, pendentes: 0 };
g.push(f[i]);
}
var j = f[i];
j.itens.push(h);
if (h.pendente) j.pendentes++;
else j.total = Math.round((j.total + (h.valor || 0)) * 100) / 100;
});
return g;
};
b.REGIME_ROTULO = { desonerado: "encargos desonerados", nao_desonerado: "encargos não desonerados" };
b.itemDoOrcamento = function (e, f) {
if (!e || !f || !f.etapas) return null;
var g = null, h = null;
var i = String(e.refId || "");
var j = String(e.codigoBase || "");
f.etapas.forEach(function (k) {
(k.itens || []).forEach(function (l) {
if (!l) return;
if (i && l.id === i) g = l;
if (!h && j && String(l.codigo || "") === j) h = l;
});
});
return g || h || null;
};
b.regimeDoOrcamento = function (e) {
var f = e || {};
if (typeof f.desonerado === "boolean") return f.desonerado ? "desonerado" : "nao_desonerado";
return (f.config && f.config.encargos && f.config.encargos.tipo) || "desonerado";
};
b.precoDoOrcamento = function (e, f, g, h) {
var i = typeof g === "function" ? g : function (t) {
return String(t == null ? "" : t).trim().toLowerCase();
};
if (!f) return { ok: false, motivo: "Esta obra não está vinculada a nenhum orçamento. Vincule em Obras › editar." };
var j = b.itemDoOrcamento(e, f);
if (!j) return { ok: false, motivo: "Não achei este serviço no orçamento da obra (nem pelo item, nem pelo código)." };
var k = i(e && e.unidade), l = i(j.unidade);
if (k && l && k !== l) {
return { ok: false, item: j,
motivo: "O diário mediu em \"" + (e.unidade || "") + "\" e o item do orçamento está em \"" +
(j.unidade || "") + "\". Não converto unidade sozinho — confira qual das duas está certa." };
}
var m = c(j.custoUnitario);
var n = 0, o = "orçamento";
var p = c(j.custoMO) + c(j.custoMAT) + c(j.custoEQ);
var q = c(j.custoMO) > 0 && m > 0 && Math.abs(p - m) <= Math.max(0.02, m * 0.02);
if (q) { n = c(j.custoMO); o = "separação do próprio orçamento"; }
else if (typeof h === "function") {
var r = h(j);
if (r && c(r.valor) > 0) { n = c(r.valor); o = r.fonte || "composição da base"; }
}
if (!(n > 0) && c(j.custoMO) > 0 && (!(m > 0) || c(j.custoMO) <= m)) {
n = c(j.custoMO); o = "separação do próprio orçamento";
}
if (!(n > 0)) {
if (!(m > 0)) return { ok: false, item: j, motivo: "Este item está sem custo no orçamento." };
if (c(j.custoMO) > m) {
return { ok: false, item: j,
motivo: "A mão de obra guardada neste item (R$ " + c(j.custoMO) + ") é maior que o custo unitário atual (R$ " + m +
") — o custo foi editado à mão e a separação de mão de obra ficou a da base. Confira o item antes de usar este número." };
}
return { ok: false, item: j,
motivo: "Não consigo separar a mão de obra deste item. O orçamento guarda só o custo total (R$ " + m +
") e a composição da base não está carregada para abrir a parte de mão de obra. Informe o preço à mão." };
}
var s = b.regimeDoOrcamento(f);
return {
ok: true, item: j, valor: Math.round(n * 100) / 100,
unidade: j.unidade || e.unidade || "",
regime: s, regimeRotulo: b.REGIME_ROTULO[s] || s,
fonte: j.baseFonte || j.origem || "orçamento", fonteMO: o,
codigo: j.codigo || "", descricao: j.descricao || "",
explicacao: "Mão de obra deste serviço no seu orçamento (" + (j.baseFonte || j.origem || "base") + ", " + o +
", " + (b.REGIME_ROTULO[s] || s) + "). " +
"É o que ele custaria pela sua folha; quem trabalha por produção cobra os encargos e o lucro dele por fora."
};
};
b.sugerirPrecos = function (e, f, g, h) {
var i = [], j = [];
(e || []).forEach(function (k) {
var l = b.precoDoOrcamento(k, (f || {})[k.obraId || ""], g, h);
if (l.ok) i.push({ linha: k, preco: l });
else j.push({ linha: k, motivo: l.motivo });
});
return { ok: i, falhas: j };
};
a.Producao = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
