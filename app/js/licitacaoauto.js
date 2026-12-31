/*RA:06883c84c3b4bb2864a0fc3cf561125f:8d21ade6384e8161bf40489c14ec2371*/
(function (a) {
"use strict";
function b(o) {
if (a[o]) return a[o];
if (typeof require === "function") {
try { var p = require("./" + o.toLowerCase() + ".js"); if (p) return p; } catch (q) {}
}
return null;
}
function c(o) { return String(o == null ? "" : o).trim(); }
function d(o) { var p = b("Util"); return p ? p.num(o) : (Number(o) || 0); }
function e(o) { return Math.round((Number(o) || 0) * 10000) / 10000; }
function f() { var o = b("Util"); return (o && o.agoraISO) ? o.agoraISO() : new Date().toISOString(); }
function g() {
var o = b("CONFIG") || a.CONFIG;
return (o && o.versao) ? String(o.versao) : "";
}
var h = { pubdi: true, cat: true, ref: true };
var i = { origem: "edital", ordem: "do edital", praca: "exata", competencia: "exata", regime: "exato" };
function j(o, p, q, r, s, t) {
return { id: o, rotulo: p, obra: q, tipoTcu: r, regime: s, bases: i, arredondamento: null, colunas: t };
}
var k = {
obra_global: j("obra_global", "Obra — empreitada por preço global", true, "edificacoes", "empreitada_global", h),
obra_unitario: j("obra_unitario", "Obra — empreitada por preço unitário", true, "edificacoes", "empreitada_unitario", h),
servico_engenharia: j("servico_engenharia", "Serviço de engenharia", true, "edificacoes", null, h),
servico_comum: j("servico_comum", "Serviço comum", false, "edificacoes", null, h),
compra: j("compra", "Compra de material ou equipamento", false, "fornecimento", null, { pubdi: true, cat: false, ref: true })
};
var l = ["obra_global", "obra_unitario", "servico_engenharia", "servico_comum", "compra"];
var m = { truncar2: "truncar2", arredondar2: "arred2" };
var n = {
PRESETS: k,
ORDEM_PRESETS: l,
presetValido: function (o) { return !!(o && Object.prototype.hasOwnProperty.call(k, c(o))); },
escolherPreset: function (o) {
o = (o && typeof o === "object") ? o : {};
var p = c(o.preset);
if (this.presetValido(p)) return { id: p, deduzido: false, motivo: "preset informado pelo pacote" };
var q = p ? ("preset “" + p + "” não existe; ") : "";
var r = o.obra_engenharia === true ? true : (o.obra_engenharia === false ? false : null);
var s = c(o.regime_execucao);
if (r === true) {
if (s === "empreitada_unitario") return { id: "obra_unitario", deduzido: true, motivo: q + "deduzido: obra de engenharia, empreitada por preço unitário" };
if (s === "empreitada_global" || s === "integral") return { id: "obra_global", deduzido: true, motivo: q + "deduzido: obra de engenharia, regime " + (s === "integral" ? "de contratação integral" : "de empreitada por preço global") };
return { id: "servico_engenharia", deduzido: true, motivo: q + "deduzido: obra ou serviço de engenharia" + (s === "tarefa" ? " por tarefa" : " sem regime de execução informado") };
}
if (r === false) return { id: "servico_comum", deduzido: true, motivo: q + "deduzido: não é obra nem serviço de engenharia (o pacote não permite distinguir serviço comum de compra)" };
return { id: "servico_comum", deduzido: true, motivo: q + "deduzido: o pacote não informa se é obra de engenharia; tratado como serviço comum (limites de 75% e 85% desligados)" };
},
aplicarPreset: function (o, p, q, r) {
var s = b("Licitacao"), t = b("Orcamento");
var u = this.presetValido(p) ? k[c(p)] : null;
if (!o || !s || !u) return null;
q = (q && typeof q === "object") ? q : {};
r = r || {};
var v = s.cfg(o);
if (!v) return null;
if (t && t.garantirConfig) t.garantirConfig(o);
var w = [];
v.preset = u.id;
v.presetDeduzido = r.deduzido === true;
v.presetMotivo = c(r.motivo);
if (v.obraInformada === true && v.obra !== u.obra) {
w.push("O pacote marca " + (v.obra ? "obra ou serviço de engenharia" : "que NÃO é obra nem serviço de engenharia") + ", e o preset “" + u.rotulo + "” pede o contrário. Vale a marcação do pacote; confira os limites de 75% e 85%.");
} else if (v.obraInformada !== true) {
v.obra = u.obra;
}
var x = m[c(q.arredondamento)] || m[c(v.arredondamentoPacote)] || null;
if (x) { o.config.arredondamento = x; v.arredondamentoPacote = c(q.arredondamento) || c(v.arredondamentoPacote); }
var y = o.config.colunas;
if (y && typeof y === "object") {
Object.keys(u.colunas).forEach(function (z) { if (u.colunas[z] === true && y[z] === null) y[z] = true; });
}
v.autoAvisos = w;
return { preset: u, avisos: w };
},
conferirBdi: function (o, p) {
var q = b("Bdi") || a.Bdi, r = k[c(p)] || k.servico_comum;
if (!o || !o.bdi || !q) return { percentual: null, aviso: null, avisoDivergencia: null, tipoTcu: r.tipoTcu };
var s = d(o.bdi.percentual), t = null;
if (o.bdi.params && typeof o.bdi.params === "object") {
var u = q.calcular(o.bdi.params);
if (Math.abs(u - s) > 0.011) t = "Os parâmetros do BDI dão " + u + "% e o percentual gravado no orçamento é " + s + "%. O automático usou o gravado; confira na aba BDI.";
}
return { percentual: s, aviso: q.avisoFaixa ? q.avisoFaixa(s, r.tipoTcu) : null, avisoDivergencia: t, tipoTcu: r.tipoTcu };
},
_fonteDeclarada: function (o) {
var p = c(o.baseFonte), q = c(o.origem).toUpperCase();
if (p) return p;
if (!q || q === "PROPRIA" || q === "PROPRIO" || q === "OUTRA" || q === "OUTRO") return "";
return c(o.origem);
},
_fonteEhPropria: function (o) {
var p = c(o.baseFonte);
if (typeof p.normalize === "function") p = p.normalize("NFD");
var q = b("Licitacao"), r = c(o.origem).toUpperCase(), s = p.replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z0-9_]/g, "");
return r === "PROPRIA" || r === "PROPRIO" || /^PROPRI[OA]$/.test(s) || !!(q && q.FONTES_PROPRIAS && (q.FONTES_PROPRIAS[s] || q.FONTES_PROPRIAS[r]));
},
situacaoAuto: function (o, p) {
var q = b("Licitacao");
if (!o || !q || !q.basesExigidas(o).length) return [];
p = p || {};
return q.situacaoBases(o, p).map(function (r) {
var s = r.exigida, t = r.estado === "instalada", u = t ? "" : (q.fmtBase(s) + " não instalada"), v = "";
if (t && s.catId === "SINAPI_DES") {
var w = (p.instaladas || []).filter(function (y) { return y && c(y.fonte).toUpperCase() === "SINAPI_DES"; })[0];
if (!w || w.desonerado !== true) { t = false; u = "a base SINAPI desonerada instalada (" + q.fmtBase(r.emUso || s) + ") não declara que é desonerada"; }
} else if (t && s.catId === "SINAPI") {
var x = c((p.sinapi || {}).regime).toLowerCase();
if (x === "desonerado") { t = false; u = "a carga da SINAPI declara ser desonerada e o edital pede onerada"; }
else if (x !== "onerado") v = "regime assumido: base do app, não desonerada (a carga da SINAPI não declara o regime)";
} else if (t && s.regime && (!r.emUso || r.emUso.regime !== s.regime)) {
t = false;
u = "a base instalada (" + q.fmtBase(r.emUso || s) + ") não declara se é " + (s.regime === "desonerado" ? "desonerada" : "onerada");
}
return { exigida: s, emUso: r.emUso, ok: t, motivo: u, aviso: v, texto: r.texto };
});
},
_origemDoItem: function (o, p) {
if (p.orgao && typeof p.orgao === "object" && p.orgao.custo != null) return p.orgao;
var q = o && o.refs, r = null;
if (q) {
if (c(p.numeroOrigem) && q.n && q.n[c(p.numeroOrigem)]) r = q.n[c(p.numeroOrigem)];
else if (c(p.codigo) && q.c && q.c[c(p.codigo)]) r = q.c[c(p.codigo)];
}
if (r && d(r.preco) > 0) {
var s = d(p.custoUnitario), t = d(r.preco);
if (Math.abs(s - t) <= 0.01 * t) return { custo: s, mo: null, mat: null, eq: null, codigo: c(p.codigo), origem: p.origem, baseFonte: p.baseFonte, deRef: true };
return { antigo: true };
}
return null;
},
_estadoItem: function (o, p) {
var q = (p.autoOrc && typeof p.autoOrc === "object") ? p.autoOrc : null, r = this._origemDoItem(o, p), s = false;
if (r && r.antigo) { r = null; s = true; }
if (!r && q && q.custoOrgao != null) { r = { custo: d(q.custoOrgao), mo: null, mat: null, eq: null }; s = false; }
var t = false;
if (q && q.custoAplicado != null) t = Math.abs(d(p.custoUnitario) - d(q.custoAplicado)) > 0.005;
else if (r) t = Math.abs(d(p.custoUnitario) - d(r.custo)) > 0.005;
return { ao: q, org: r, editado: t, semOrigem: !r, antigo: s };
},
contarEditados: function (o) {
var p = b("Licitacao"), q = p ? p.cfg(o) : null, r = this, s = 0;
(o && o.etapas || []).forEach(function (t) {
((t && t.itens) || []).forEach(function (u) { if (u && u.travadoOrgao === true && r._estadoItem(q, u).editado) s++; });
});
return s;
},
orcar: function (o, p, q) {
var r = b("Licitacao"), s = b("Orcamentista") || a.Orcamentista;
if (!o || !r || !s) throw new Error("licitacaoauto: faltam Licitacao ou Orcamentista.");
p = p || {}; q = q || {};
var t = this, u = r.cfg(o);
var v = r.basesExigidas(o);
var w = this.situacaoAuto(o, p);
var x = [], y = {};
w.forEach(function (V) {
if (V.ok && x.indexOf(V.exigida.catId) < 0) { x.push(V.exigida.catId); y[V.exigida.catId] = V.exigida; }
});
var z = w.filter(function (V) { return !V.ok; });
var A = { itens: 0, pela_base: 0, por_descricao: 0, preco_do_orgao_mantido: 0, baixa_confianca: [], editados_pelo_usuario: 0, sem_preco_do_orgao: 0,
avisos: w.filter(function (V) { return !!V.aviso; }).map(function (V) { return r.fmtBase(V.exigida) + ": " + V.aviso; }),
bases: w.map(function (V) { return { base: r.fmtBase(V.exigida), estado: V.ok ? "instalada" : "ausente", texto: V.ok ? V.texto : V.motivo }; }) };
var B = function (V) { return x.indexOf(V) >= 0; };
var C = {};
Object.keys(p).forEach(function (V) { C[V] = p[V]; });
C.fontes = x.slice();
C.elaborar = null;
C.semPendente = true;
C._idxDesc = null; C._compCache = null;
if (typeof p.obter === "function") C.obter = function (V, W) { return B(V) ? p.obter(V, W) : null; };
if (typeof p.itensDe === "function") C.itensDe = function (V) { return B(V) ? p.itensDe(V) : []; };
if (typeof p.buscar === "function") C.buscar = function (V, W) {
W = W || {};
return (p.buscar(V, { fontes: x.slice(), max: W.max, tipo: W.tipo }) || []).filter(function (X) { return X && B(X.fonte); });
};
var D = C.limiares || s.LIMIARES;
var E = function (V) {
var W = [], X = s.variantes(V);
x.forEach(function (Y) {
for (var Z = 0; Z < X.length; Z++) { var _ = C.obter ? C.obter(Y, X[Z]) : null; if (_) { W.push({ fonte: Y, item: _ }); break; } }
});
return W;
};
var F = function (V) { return s.normalizarFonte(V); };
var G = [], H = [];
(o.etapas || []).forEach(function (V, W) {
var X = { nome: V.nome, codigo: V.codigo, itens: [] };
((V && V.itens) || []).forEach(function (Y, Z) {
if (!Y || Y.travadoOrgao !== true) return;
var _ = c(Y.codigo) && c(Y.codigo) !== "—" ? c(Y.codigo) : "";
var $ = t._estadoItem(u, Y), aa = $.ao, ba = $.org;
var ca = !!(aa && aa.codigoAplicado !== undefined && aa.codigoAplicado !== null && _ === aa.codigoAplicado);
if (ca) _ = "";
var da = c(Y.numeroOrigem) || (c(V.codigo) ? c(V.codigo).replace(/\.0$/, "") + "." + (Z + 1) : String(Z + 1));
if (!Y.orgao && !aa && ba && !$.semOrigem) {
Y.orgao = { custo: d(ba.custo), mo: Y.custoMO != null ? d(Y.custoMO) : null, mat: Y.custoMAT != null ? d(Y.custoMAT) : null,
eq: Y.custoEQ != null ? d(Y.custoEQ) : null, codigo: c(Y.codigo), origem: Y.origem };
if (Object.prototype.hasOwnProperty.call(Y, "baseFonte")) Y.orgao.baseFonte = Y.baseFonte;
}
var ea, fa = (Y.orgao && typeof Y.orgao === "object") ? Y.orgao : null;
if (aa && aa.codigoOrgao !== undefined) ea = { codigo: aa.codigoOrgao, origem: aa.origemOrgao, temBaseFonte: aa.temBaseFonteOrgao === true, baseFonte: aa.baseFonteOrgao };
else if (fa) ea = { codigo: c(fa.codigo), origem: fa.origem, temBaseFonte: Object.prototype.hasOwnProperty.call(fa, "baseFonte"), baseFonte: fa.baseFonte };
else ea = { codigo: Y.codigo, origem: Y.origem, temBaseFonte: Object.prototype.hasOwnProperty.call(Y, "baseFonte"), baseFonte: Y.baseFonte };
var ga = ba ? d(ba.custo) : null;
var ha = ca ? "" : t._fonteDeclarada(Y);
H.push({ it: Y, etapa: V, numero: da, cod: _, decl: ha, editado: $.editado, semOrigem: $.semOrigem, antigo: $.antigo, ao: aa, org: ba, orig: ea, custoOrg: ga });
X.itens.push({ _ref: Y, _n: H.length - 1, codigo: _, fonte: ha, descricao: Y.descricao, unidade: Y.unidade,
quantidade: Y.quantidade, custoUnitario: 0, custoPlanilha: ga || 0 });
});
if (X.itens.length) G.push(X);
});
var I = [];
if (G.length) {
if (x.length) I = s.planejar(G, C).plano;
else {
G.forEach(function (V) { V.itens.forEach(function (W) { I.push({ item: W, status: "pendente", via: "nenhum", confianca: 0, motivo: "", sem: true }); }); });
}
}
var J = function (V) {
var W = /^SINAPI/i.test(c(V)) ? "SINAPI" : "";
var X = z.filter(function (Y) { return !W || /^SINAPI/.test(Y.exigida.catId); });
if (!X.length) X = z;
return X.length ? X[0].motivo : "";
};
var K = function (V) {
var W = V.it, X = V.ao;
if (X && X.codigoAplicado !== undefined && X.codigoAplicado !== null && W.codigo === X.codigoAplicado) {
W.codigo = V.orig.codigo; W.origem = V.orig.origem;
if (V.orig.temBaseFonte) W.baseFonte = V.orig.baseFonte; else delete W.baseFonte;
}
};
var L = function (V) {
if (V.ao && V.ao.parcelasOrgao) return V.ao.parcelasOrgao;
if (V.org && !V.org.deRef && (V.org.mo != null || V.org.mat != null || V.org.eq != null)) return { mo: d(V.org.mo), mat: d(V.org.mat), eq: d(V.org.eq) };
if (V.it.orgao && (V.it.orgao.mo != null || V.it.orgao.mat != null || V.it.orgao.eq != null)) return { mo: d(V.it.orgao.mo), mat: d(V.it.orgao.mat), eq: d(V.it.orgao.eq) };
return { mo: d(V.it.custoMO), mat: d(V.it.custoMAT), eq: d(V.it.custoEQ) };
};
var M = function (V, W) { Object.keys(W).forEach(function (X) { V[X] = W[X]; }); return V; };
var N = function (V, W, X, Y) {
var Z = V.it, _ = V.ao || {};
if (V.editado) {
A.editados_pelo_usuario++;
var $ = "preço alterado por você depois do que o órgão mandou; o automático não o refaz";
Z.autoOrc = M(M({}, _), { via: "editado", motivo: "editado", baixa: true, confianca: 0 });
if (Z.autoOrc.custoOrgao === undefined) Z.autoOrc.custoOrgao = V.custoOrg;
if (Z.autoOrc.custoAplicado === undefined) Z.autoOrc.custoAplicado = null;
A.baixa_confianca.push({ numero: V.numero, codigo: V.cod, descricao: c(Z.descricao), motivo: $, confianca: 0 });
return;
}
if (V.semOrigem) {
var aa = V.antigo ? "orçamento antigo: não dá para saber se o preço foi alterado; o automático não mexeu no preço"
: "o preço original do órgão não está registrado neste orçamento; o automático não mexeu no preço";
Z.autoOrc = { via: "orgao", motivo: V.antigo ? "antigo" : "sem-origem", baixa: true };
A.baixa_confianca.push({ numero: V.numero, codigo: V.cod, descricao: c(Z.descricao), motivo: aa, confianca: 0 });
return;
}
var ba = L(V);
K(V);
if (Z.composicaoOrgaoGuardada) {
if (Z.composicaoOrgaoGuardada.insumos) Z.insumos = Z.composicaoOrgaoGuardada.insumos;
if (Z.composicaoOrgaoGuardada.composicaoOrgao) Z.composicaoOrgao = Z.composicaoOrgaoGuardada.composicaoOrgao;
delete Z.composicaoOrgaoGuardada;
}
Z.custoUnitario = V.custoOrg; Z.custoMO = ba.mo; Z.custoMAT = ba.mat; Z.custoEQ = ba.eq;
var ca = Z.semPrecoReferencia === true && d(V.custoOrg) <= 0.01 + 1e-9;
if (ca) { W = "o órgão não deu preço (R$ 0,01 simbólico)"; Y = "simbolico"; A.sem_preco_do_orgao++; }
Z.autoOrc = { via: "orgao", motivo: Y || "orgao", custoAplicado: V.custoOrg, baixa: true };
if (X) Z.autoOrc.confianca = X;
if (!Z.orgao) Z.autoOrc.custoOrgao = V.custoOrg;
A.preco_do_orgao_mantido++;
A.baixa_confianca.push({ numero: V.numero, codigo: V.cod, descricao: c(Z.descricao), motivo: W, confianca: X || 0 });
};
var O = [];
I.forEach(function (V) {
var W = H[V.item._n];
var X = W.it, Y = W.decl;
var Z = Math.round(((Number(V.confianca) || 0) / 100) * 100) / 100;
if (W.editado || W.semOrigem) { N(W, "", 0); return; }
if (t._fonteEhPropria(X)) {
N(W, "composição própria do órgão: não há base para refazer o preço; mantido o preço do órgão", 0, "propria"); return;
}
if (V.sem) {
N(W, (v.length ? (J(Y) || "nenhuma base exigida é aceita") : "o pacote não traz base de preço exigida (competência desconhecida)") + "; mantido o preço do órgão", 0, "sem-base"); return;
}
var _ = false, $ = false, aa = "";
if (V.status === "casado" && B(V.fonte) && Z >= D.auto && d(V.custoUnitario) > 0) {
if (W.cod) {
if (Y) {
if (V.via === "codigo" && F(V.fonte) === F(Y)) _ = true;
else aa = "o código " + W.cod + " do órgão (" + Y + ") não existe na base " + Y + " exigida" + (V.via === "codigo-inferido" ? "; existe em " + V.fonte + ", mas é outra base e o preço não passa de uma base para outra" : "; a descrição lembra " + V.codigo + " (" + Math.round(Z * 100) + "%), mas o código do órgão não é trocado sem você");
} else if (V.via === "codigo-inferido") {
var ba = E(W.cod);
var ca = s.similaridade(c(X.descricao), c(V.descricaoBase), X.unidade, V.unidadeBase, C);
if (ba.length === 1 && ca >= D.auto) _ = true;
else aa = ba.length > 1 ? "o código " + W.cod + " existe em mais de uma base exigida (" + ba.map(function (da) { return da.fonte; }).join(", ") + "), e o item não diz de qual é" : "o código " + W.cod + " existe em " + V.fonte + ", mas a descrição não confere (" + Math.round(ca * 100) + "%)";
} else aa = "o código " + W.cod + " do órgão não existe nas bases exigidas; a descrição lembra " + V.codigo + " (" + Math.round(Z * 100) + "%), mas o código do órgão não é trocado sem você";
} else if (V.via === "descricao" || V.via === "descricao-exata") { _ = true; $ = true; }
}
if (_) { O.push({ Lx: V, r: W, conf: Z, porDesc: $ }); return; }
U(V, W, Z, aa);
});
var P = 8, Q = 0.005;
var R = {};
O.forEach(function (V) {
if (V.porDesc || !V.r.cod || !(d(V.r.custoOrg) > 0.01)) return;
var W = V.Lx.fonte, X = R[W] || (R[W] = { n: 0, iguais: 0, desvios: [] });
var Y = d(V.r.custoOrg), Z = d(V.Lx.custoUnitario);
X.n++;
if (Math.abs(Z - Y) <= Math.max(0.01, Q * Y)) X.iguais++;
X.desvios.push((Z - Y) / Y);
});
var S = {};
Object.keys(R).forEach(function (V) {
var W = R[V];
if (W.n < P || W.iguais * 2 >= W.n) return;
var X = W.desvios.slice().sort(function ($, aa) { return $ - aa; }), Y = X[Math.floor(X.length / 2)];
var Z = y[V] || {}, _ = r.fmtBase(Z) || V;
S[V] = "o órgão não usou a " + _ + " como publicada: só " + W.iguais + " de " + W.n + " itens com o mesmo código têm o preço da tabela (a tabela fica "
+ (Y >= 0 ? "+" : "") + String(Math.round(Y * 1000) / 10).replace(".", ",") + "% em relação ao órgão, na mediana; ele pode ter usado outros encargos ou insumos)";
A.avisos.push(_ + ": " + S[V] + "; mantidos os preços do órgão nos itens dessa base.");
A.bases_nao_conferem = A.bases_nao_conferem || [];
A.bases_nao_conferem.push({ base: _, itens: W.n, iguais: W.iguais, desvio_mediano_pct: Math.round(Y * 1000) / 10 });
});
O.forEach(function (V) {
var W = V.Lx, X = V.r, Y = V.conf, Z = V.porDesc, _ = X.it;
var $ = _.semPrecoReferencia === true || !(d(X.custoOrg) > 0.01);
if (S[W.fonte] && !$) { N(X, S[W.fonte] + "; mantido o preço do órgão", Y, "base-difere"); return; }
if (!$ && Math.round(d(W.custoUnitario) * 100) > Math.round(d(X.custoOrg) * 100)) {
N(X, "a " + (r.fmtBase(y[W.fonte]) || W.fonte) + " dá custo "+ d(W.custoUnitario).toFixed(2).replace(".", ",") + ", acima do custo do órgão (" + d(X.custoOrg).toFixed(2).replace(".", ",")
+ "): custo unitário acima do orçado pelo órgão pode desclassificar; mantido o preço do órgão", Y, "acima-orgao");
return;
}
T(W, X, Y, Z);
});
A.itens = H.length;
return A;
function T(V, W, X, Y) {
var Z = W.it;
var _ = y[V.fonte] || {};
var $ = d(V.custoUnitario);
var aa = null;
if (!W.cod) {
Z.codigo = c(V.codigo);
Z.baseFonte = V.fonte === "SINAPI" ? null : V.fonte;
var ba = b("Orcamento");
if (ba && ba._origemDe) Z.origem = ba._origemDe(Z.codigo, Z.baseFonte);
aa = Z.codigo;
}
Z.custoUnitario = $; Z.custoMO = d(V.custoMO); Z.custoMAT = d(V.custoMAT); Z.custoEQ = d(V.custoEQ);
if ((Z.insumos || Z.composicaoOrgao) && W.custoOrg !== null && W.custoOrg !== undefined && Math.abs($ - d(W.custoOrg)) > 0.005) {
if (!Z.composicaoOrgaoGuardada) Z.composicaoOrgaoGuardada = { insumos: Z.insumos, composicaoOrgao: Z.composicaoOrgao };
delete Z.insumos; delete Z.composicaoOrgao;
}
Z.autoOrc = { via: V.via, confianca: X, motivo: Y ? "por-descricao" : "codigo", fonte: V.fonte, competencia: c(_.competencia),
custoOrgao: W.custoOrg, custoBase: $, custoAplicado: $, codigoAplicado: aa, baixa: Y };
if (Y) {
var ca = "casado por descrição (" + Math.round(X * 100) + "%) com " + V.fonte + " " + c(V.codigo) + " — conferir";
A.por_descricao++;
A.baixa_confianca.push({ numero: W.numero, codigo: c(V.codigo), descricao: c(Z.descricao), motivo: ca, confianca: X });
} else A.pela_base++;
}
function U(V, W, X, Y) {
var Z = W.decl;
var _;
if (Y) _ = Y;
else if (V.status === "casado" && !B(V.fonte)) _ = "casou na base " + V.fonte + ", que não é uma das bases exigidas aceitas";
else if (V.status === "casado") _ = "confiança " + Math.round(X * 100) + "% abaixo do mínimo automático";
else if (V.status === "revisar") _ = "casamento incerto (" + Math.round(X * 100) + "%): " + c(V.motivo) + ((V.avisos && V.avisos.length) ? " — " + V.avisos.join(" ") : "");
else _ = c(V.motivo) || "sem correspondência nas bases exigidas";
var $ = J(Z);
if ($) _ += "; " + $;
N(W, _ + "; mantido o preço do órgão", V.status === "pendente" ? 0 : X, Y ? "rejeitado" : (V.status === "casado" ? "baixa-confianca" : (V.status === "revisar" ? "incerto" : "sem-correspondencia")));
}
},
marcar: function (o, p, q, r) {
var s = b("Licitacao"), t = s ? s.cfg(o) : null;
if (!t || !p) return null;
r = r || {};
var u = (p.baixa_confianca || []).map(function (v) {
return { numero: c(v.numero), codigo: c(v.codigo), descricao: c(v.descricao), motivo: c(v.motivo), confianca: Number(v.confianca) || 0 };
});
t.automatico = {
orcamento_automatico: true,
conferido_pelo_usuario: false,
preset: c(q) || c(t.preset),
preset_deduzido: r.deduzido != null ? r.deduzido === true : t.presetDeduzido === true,
em: f(),
versao_orcapro: g(),
resumo: { itens: p.itens | 0, pela_base: p.pela_base | 0, por_descricao: p.por_descricao | 0, preco_do_orgao_mantido: p.preco_do_orgao_mantido | 0 },
baixa_confianca: u
};
if ((p.sem_preco_do_orgao | 0) > 0) t.automatico.sem_preco_do_orgao = p.sem_preco_do_orgao | 0;
return t.automatico;
},
marcarConferido: function (o) {
var p = b("Licitacao"), q = p ? p.cfg(o) : null;
if (!q || !q.automatico) return false;
q.automatico.conferido_pelo_usuario = true;
q.automatico.conferido_em = f();
return true;
},
motivoDoItem: function (o, p) {
var q = this.automatico(o), r = c(p && p.numeroOrigem), s = null;
if (q && r) (q.baixa_confianca || []).forEach(function (t) { if (!s && c(t.numero) === r) s = t.motivo; });
return s || c(p && p.autoOrc && p.autoOrc.motivo);
},
blocoDe: function (o) {
var p = b("Licitacao"), q = p ? p.cfg(o) : null, r = {};
if (!q) return r;
if (c(q.presetPacote)) r.preset = c(q.presetPacote);
if (q.obraInformada === true) r.obra_engenharia = q.obra === true;
if (c(q.regimeExecucao)) r.regime_execucao = c(q.regimeExecucao);
if (c(q.arredondamentoPacote)) r.arredondamento = c(q.arredondamentoPacote);
return r;
},
automatico: function (o) {
var p = b("Licitacao"), q = p ? p.cfg(o) : null;
return (q && q.automatico && q.automatico.orcamento_automatico === true) ? q.automatico : null;
},
naoConferido: function (o) { var p = this.automatico(o); return !!(p && p.conferido_pelo_usuario !== true); },
idsBaixaConfianca: function (o) {
var p = [];
(o && o.etapas || []).forEach(function (q) {
((q && q.itens) || []).forEach(function (r) { if (r && r.autoOrc && r.autoOrc.baixa === true && r.id != null) p.push(r.id); });
});
return p;
},
pedeAutomatico: function (o) {
var p = b("Licitacao"), q = p ? p.cfg(o) : null;
return !!(q && q.orcamentoAutomatico === true);
}
};
a.LicitacaoAuto = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
