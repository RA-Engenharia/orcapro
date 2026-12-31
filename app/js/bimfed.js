/*RA:810bd24219b810a8d7fbca24253822a9:943e71641ebaa51d73f3260c934b7809*/
(function (a) {
"use strict";
var b = "bim_modelos";
function c(V) { return String(V == null ? "" : V).trim(); }
function d(V) { var W = +V; return isFinite(W) ? W : 0; }
function e(V, W) { return V === undefined || V === null ? !!W : !!V; }
function f(V) {
if (a.BimId && a.BimId.normalizarNome) return a.BimId.normalizarNome(V);
var W = c(V);
var X = Math.max(W.lastIndexOf("/"), W.lastIndexOf("\\"));
if (X >= 0) W = W.slice(X + 1);
W = W.replace(/\.ifc$/i, "");
if (W.normalize) W = W.normalize("NFD").replace(/[̀-ͯ]/g, "");
return W.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function g(V, W) {
if (a.BimId && a.BimId.modeloId) return a.BimId.modeloId(V, W);
var X = f(W);
if (!X) return "";
return (c(V) || "sem_obra") + "/" + X;
}
function h(V, W, X, Y) {
var Z = g(V, W);
if (!Z) return "";
var _ = Y || {};
if (!_[Z]) return Z;
var $ = c(X);
if (!$) return Z;
return Z + "~" + $.slice(0, 8);
}
function i(V) {
V = V || {};
var W = c(V.obraId);
var X = c(V.nome);
var Y = c(V.modeloId) || g(W, X);
if (!Y || !X) return null;
var Z = V.anterior || null;
var _ = {
id: Y,
modeloId: Y,
obraId: W,
arquivoId: c(V.arquivoId),
arquivoIdAnterior: Z ? c(Z.arquivoId) : c(V.arquivoIdAnterior),
nome: X,
disciplina: c(V.disciplina),
alpha: (V.alpha === undefined || V.alpha === null) ? (Z ? d(Z.alpha) || 1 : 1) : d(V.alpha),
visivel: e(V.visivel, Z ? Z.visivel !== false : true),
offset: (Array.isArray(V.offset) && V.offset.length === 3) ? V.offset.map(d) : [0, 0, 0],
rotZ: d(V.rotZ),
escala: d(V.escala) || 1,
unidade: c(V.unidade),
versao: Z ? (d(Z.versao) || 1) + (c(V.arquivoId) && c(V.arquivoId) !== c(Z.arquivoId) ? 1 : 0) : 1,
importadoEm: (Z && c(Z.importadoEm)) || c(V.em),
atualizadoEmArquivo: c(V.em)
};
var $ = V.nuvem || (Z && Z.nuvem) || null;
if ($ && c($.arquivoId) && c($.arquivoId) === _.arquivoId) {
_.nuvem = { arquivoId: c($.arquivoId), bytes: d($.bytes), em: c($.em) };
}
return _;
}
function j(V, W) {
var X = {};
k(V, W).forEach(function (Y) { X[c(Y.modeloId)] = c(Y.arquivoId) || 1; });
return X;
}
function k(V, W) {
var X = c(W);
return (V || []).filter(function (Y) { return Y && c(Y.obraId) === X; });
}
function l(V, W) {
W = W || {};
var X = c(W.obraId);
var Y = c(W.arquivoId);
var Z = k(V, X);
if (Y) {
var _ = Z.filter(function (ca) { return c(ca.arquivoId) === Y; });
if (_.length > 1) return { como: "ambiguo", reg: null, candidatos: _, motivo: "este arquivo já está na obra em mais de um modelo" };
if (_.length === 1) return { como: "conteudo", reg: _[0], candidatos: [] };
}
var $ = g(X, W.nome);
if ($) {
var aa = Z.filter(function (ca) { return c(ca.modeloId) === $; });
if (aa.length > 1) return { como: "ambiguo", reg: null, candidatos: aa, motivo: "há mais de um modelo com este nome na obra" };
if (aa.length === 1) {
var ba = W.abertos ? c(W.abertos[$]) : "";
if (!(ba && Y && ba !== Y)) {
return { como: "nome", reg: aa[0], candidatos: [] };
}
}
}
return { como: "novo", reg: null, candidatos: [] };
}
function m(V, W) {
var X = l(V, W);
if (X.como === "ambiguo") {
return { ok: false, como: X.como, motivo: X.motivo, candidatos: X.candidatos, reg: null };
}
var Y = X.reg;
var Z = i({
obraId: W.obraId,
modeloId: Y ? c(Y.modeloId) : h(W.obraId, W.nome, W.arquivoId, j(V, W.obraId)),
nome: c(W.nome),
arquivoId: c(W.arquivoId),
disciplina: Y ? c(Y.disciplina) : c(W.disciplina),
alpha: Y ? Y.alpha : W.alpha,
visivel: Y ? Y.visivel : W.visivel,
offset: Y ? Y.offset : W.offset,
rotZ: Y ? Y.rotZ : W.rotZ,
escala: Y ? Y.escala : W.escala,
unidade: Y ? Y.unidade : W.unidade,
anterior: Y,
em: c(W.em)
});
if (!Z) return { ok: false, como: "invalido", motivo: "arquivo sem nome utilizável", candidatos: [], reg: null };
var _ = !!(Y && f(Y.nome) !== f(W.nome));
var $ = !!(Y && c(Y.arquivoId) && c(Y.arquivoId) !== c(W.arquivoId));
return {
ok: true, como: X.como, reg: Z, candidatos: [],
renomeou: _, versaoNova: $,
arquivoIdSalvo: Y ? c(Y.arquivoId) : ""
};
}
var n = 0.001;
function o(V) {
if (!V || !V.min || !V.max) return null;
return [
(d(V.min[0]) + d(V.max[0])) / 2,
(d(V.min[1]) + d(V.max[1])) / 2,
(d(V.min[2]) + d(V.max[2])) / 2
];
}
function p(V) {
if (!V || !V.min || !V.max) return null;
return [
Math.abs(d(V.max[0]) - d(V.min[0])),
Math.abs(d(V.max[1]) - d(V.min[1])),
Math.abs(d(V.max[2]) - d(V.min[2]))
];
}
function q(V, W) {
if (!V || !W) return 0;
var X = V[0] - W[0], Y = V[1] - W[1], Z = V[2] - W[2];
return Math.sqrt(X * X + Y * Y + Z * Z);
}
function r(V, W) {
if (!V || !W) return 0;
return Math.max(Math.abs(V[0] - W[0]), Math.abs(V[1] - W[1]), Math.abs(V[2] - W[2]));
}
function s(V) {
var W = [];
(V || []).forEach(function (X) {
if (!X) return;
var Y = c(X.chave);
if (!Y) return;
W.push({
chave: Y,
nome: c(X.nome) || c(X.tipo),
tipo: c(X.tipo),
centro: o(X.aabb),
tamanho: p(X.aabb)
});
});
return W;
}
function t(V, W, X) {
var Y = X || {};
var Z = Y.tolerancia === undefined ? n : d(Y.tolerancia);
var _ = {}, $ = 0, aa = 0, ba = 0;
(V || []).forEach(function (ja) {
if (!ja) return;
var ka = c(ja.chave);
if (!ka) { aa++; return; }
_[ka] = ja; $++;
});
var ca = [], da = [], ea = [], fa = 0, ga = {};
(W || []).forEach(function (ja) {
if (!ja) return;
var ka = c(ja.chave);
if (!ka) { ba++; return; }
ga[ka] = 1;
var la = _[ka];
if (!la) { ca.push({ chave: ka, nome: c(ja.nome) || c(ja.tipo), tipo: c(ja.tipo) }); return; }
var ma = la.centro || o(la.aabb), na = ja.centro || o(ja.aabb);
var oa = la.tamanho || p(la.aabb), pa = ja.tamanho || p(ja.aabb);
var qa = (ma && na) ? q(ma, na) : 0;
var ra = (oa && pa) ? r(oa, pa) : 0;
var sa = false;
if (qa > Z) { da.push({ chave: ka, nome: c(ja.nome) || c(ja.tipo), tipo: c(ja.tipo), distancia: Math.round(qa * 1000) / 1000 }); sa = true; }
if (ra > Z) { ea.push({ chave: ka, nome: c(ja.nome) || c(ja.tipo), tipo: c(ja.tipo), delta: Math.round(ra * 1000) / 1000 }); sa = true; }
if (!sa) fa++;
});
var ha = [];
Object.keys(_).forEach(function (ja) {
if (!ga[ja]) ha.push({ chave: ja, nome: c(_[ja].nome) || c(_[ja].tipo), tipo: c(_[ja].tipo) });
});
da.sort(function (ja, ka) { return ka.distancia - ja.distancia; });
ea.sort(function (ja, ka) { return ka.delta - ja.delta; });
var ia = ca.length + ha.length + da.length + ea.length;
return {
entraram: ca,
sairam: ha,
moveram: da,
redimensionaram: ea,
iguais: fa,
totalAntes: $,
totalDepois: $ - ha.length + ca.length,
mudou: ia,
tolerancia: Z,
semChave: { antes: aa, depois: ba },
confiavel: aa === 0 && ba === 0
};
}
var u = 0.9;
function v(V) {
var W = {}, X = 0;
(V || []).forEach(function (Y) {
var Z = c(Y && Y.chave !== undefined ? Y.chave : Y).trim();
if (Z && !W[Z]) { W[Z] = 1; X++; }
});
return { set: W, n: X };
}
function w(V, W) {
var X = [];
(V || []).forEach(function (Y) {
var Z = c(Y).trim();
if (Z && W[Z] && X.indexOf(Z) < 0) X.push(Z);
});
return X;
}
function x(V, W) {
var X = W || {};
var Y = {
total: 0, itens: [], orfaos: 0, atencao: 0,
porTipo: { conjunto: 0, tarefa: 0, vista: 0, conflito: 0, ativo: 0 },
ignorados: { conjuntosPorBusca: 0, vistasSoOcultavam: 0 },
reidentificacao: false, confiavel: !V || V.confiavel !== false, nSairam: 0
};
if (!V || !V.sairam || !V.sairam.length) return Y;
var Z = v(V.sairam);
var _ = Z.set;
var $ = !!(d(V.totalAntes) > 0 && Z.n >= d(V.totalAntes) * u
&& (V.entraram || []).length >= Z.n * u);
var aa = [], ba = { conjuntosPorBusca: 0, vistasSoOcultavam: 0 };
var ca = {};
(X.conjuntos || []).forEach(function (ea) {
if (!ea) return;
if (c(ea.tipo) !== "estatico") { ba.conjuntosPorBusca++; return; }
var fa = (ea.chaves || []).length;
var ga = w(ea.chaves, _);
if (!ga.length) return;
var ha = fa > 0 && ga.length >= fa;
if (ha) ca[c(ea.id)] = c(ea.nome);
aa.push({
tipo: "conjunto", id: c(ea.id), nome: c(ea.nome),
perdidas: ga, de: fa, orfao: ha, atencao: false,
nota: ha
? "Nenhuma das peças deste conjunto existe nesta versão."
: "Continua valendo com " + (fa - ga.length) + " de " + fa + " peça(s)."
});
});
(X.tarefas || []).forEach(function (ea) {
if (!ea || !ea.alvo) return;
var fa = c(ea.alvo.tipo);
if (fa === "elementos") {
var ga = (ea.alvo.chaves || []).length;
var ha = w(ea.alvo.chaves, _);
if (!ha.length) return;
var ia = ga > 0 && ha.length >= ga;
aa.push({
tipo: "tarefa", id: c(ea.id), nome: c(ea.nome),
perdidas: ha, de: ga, orfao: ia, atencao: false,
nota: ia
? "A tarefa ficou sem nenhuma peça: não pinta nada no 4D e não entra no avanço por peça."
: "Ainda aponta para " + (ga - ha.length) + " de " + ga + " peça(s)."
});
return;
}
if (fa === "conjunto" && ca[c(ea.alvo.ref)]) {
aa.push({
tipo: "tarefa", id: c(ea.id), nome: c(ea.nome),
perdidas: [], de: 0, orfao: true, atencao: false,
nota: "Aponta para o conjunto \u201C" + ca[c(ea.alvo.ref)] + "\u201D, que ficou sem peças."
});
}
});
(X.vistas || []).forEach(function (ea) {
if (!ea) return;
var fa = ea.visibilidade || {};
var ga = w(fa.isolados, _);
var ha = w((ea.aparencias || []).map(function (na) { return na && na.chave; }), _);
var ia = w(fa.ocultos, _);
if (!ga.length && !ha.length) {
if (ia.length) ba.vistasSoOcultavam++;
return;
}
var ja = (fa.isolados || []).length;
var ka = ja > 0 && ga.length >= ja;
var la = (ea.comentarios || []).filter(function (na) { return c(na && na.status) !== "resolvido"; }).length;
var ma = ga.slice();
ha.forEach(function (na) { if (ma.indexOf(na) < 0) ma.push(na); });
aa.push({
tipo: "vista", id: c(ea.id), nome: c(ea.nome),
perdidas: ma, de: ja || ma.length, orfao: ka,
atencao: la > 0,
comentariosAbertos: la,
nota: (ka ? "A vista isolava só peças que não existem nesta versão: ela abre vazia. "
: "A vista perde " + ma.length + " peça(s) do que mostrava. ")
+ (la ? (la + " comentário(s) em aberto apontam para esta vista.") : "")
});
});
(X.conflitos || []).forEach(function (ea) {
if (!ea) return;
var fa = w([ea.chaveA, ea.chaveB], _);
if (!fa.length) return;
var ga = c(ea.status) === "resolvido" || c(ea.status) === "aprovado";
aa.push({
tipo: "conflito", id: c(ea.id), nome: c(ea.nome) || c(ea.par) || "Conflito",
perdidas: fa, de: 2, orfao: fa.length >= 2,
atencao: !ga,
nota: "Uma das peças deste conflito não existe com a mesma identidade nesta versão. "
+ "Isso NÃO quer dizer que o conflito acabou — rode o teste de novo nesta versão para saber."
});
});
(X.ativos || []).forEach(function (ea) {
if (!ea) return;
var fa = (ea.chaves || []).length, ga = w(ea.chaves, _);
if (!ga.length) return;
aa.push({
tipo: "ativo", id: c(ea.id), nome: c(ea.nome) || "Equipamento", perdidas: ga, de: fa, orfao: ga.length >= fa, atencao: true,
nota: (ga.length === 1 ? "A peça não existe" : ga.length + " peças não existem") + " com a mesma identidade nesta versão. "
+ "Isso NÃO quer dizer que saiu da obra. Confira e ligue de novo em Quantitativos, Equipamentos e garantias."
});
});
aa.sort(function (ea, fa) {
if (ea.orfao !== fa.orfao) return ea.orfao ? -1 : 1;
if (ea.atencao !== fa.atencao) return ea.atencao ? -1 : 1;
if (fa.perdidas.length !== ea.perdidas.length) return fa.perdidas.length - ea.perdidas.length;
return c(ea.nome) < c(fa.nome) ? -1 : 1;
});
var da = { conjunto: 0, tarefa: 0, vista: 0, conflito: 0, ativo: 0 };
aa.forEach(function (ea) { da[ea.tipo] = (da[ea.tipo] || 0) + 1; });
return {
total: aa.length,
itens: aa,
orfaos: aa.filter(function (ea) { return ea.orfao; }).length,
atencao: aa.filter(function (ea) { return ea.atencao; }).length,
porTipo: da,
ignorados: ba,
reidentificacao: $,
confiavel: V.confiavel !== false,
nSairam: Z.n
};
}
function y(V) {
if (!V) return "";
if (V.reidentificacao) {
return "Este arquivo saiu do exportador com identidades novas: praticamente todas as "
+ V.nSairam + " peças foram trocadas por outras tantas. Não é demolição — é reexportação. "
+ "Conjuntos, tarefas e vistas montados na versão anterior não vão reencontrar as peças; "
+ "peça ao projetista para exportar mantendo o GlobalId.";
}
if (!V.total) {
return V.nSairam
? "Nenhum conjunto, tarefa, vista ou conflito desta obra apontava para as peças que saíram."
: "Nenhuma peça saiu nesta versão.";
}
var W = [];
if (V.porTipo.conjunto) W.push(V.porTipo.conjunto + " conjunto(s)");
if (V.porTipo.tarefa) W.push(V.porTipo.tarefa + " tarefa(s) do 4D");
if (V.porTipo.vista) W.push(V.porTipo.vista + " ponto(s) de vista");
if (V.porTipo.conflito) W.push(V.porTipo.conflito + " conflito(s)");
if (V.porTipo.ativo) W.push(V.porTipo.ativo + " equipamento(s)");
return W.join(" · ") + " apontam para peça que não existe mais com a mesma identidade"
+ (V.orfaos ? " — " + V.orfaos + " ficou(aram) sem nenhuma peça" : "")
+ ". Nada foi apagado: confira antes de mexer, porque o projetista pode ter só reexportado.";
}
function z(V) {
if (!V) return "";
if (!V.confiavel) {
return "Não dá para comparar com segurança: " + (V.semChave.antes + V.semChave.depois) +
" peça(s) sem identidade estável no IFC. O que aparecer aqui é parcial.";
}
if (!V.mudou) return "Nada mudou entre as duas versões — as " + V.iguais + " peças estão onde estavam.";
var W = [];
if (V.entraram.length) W.push(V.entraram.length + " nova(s)");
if (V.sairam.length) W.push(V.sairam.length + " removida(s)");
if (V.moveram.length) W.push(V.moveram.length + " moveu(ram)");
if (V.redimensionaram.length) W.push(V.redimensionaram.length + " mudou(aram) de tamanho");
return W.join(" · ") + " — de " + V.totalAntes + " peça(s).";
}
function A(V, W, X) {
var Y = {};
var Z = W || [];
for (var _ = 0; _ < Z.length; _++) Y[c(Z[_])] = 1;
var $ = [], aa = [], ba = [];
var ca = k(V, X);
for (var da = 0; da < ca.length; da++) {
var ea = ca[da];
var fa = c(ea.arquivoId);
if (!fa) { ba.push({ modeloId: ea.modeloId, nome: ea.nome }); continue; }
if (Y[fa]) $.push(ea);
else aa.push({ modeloId: ea.modeloId, nome: ea.nome, arquivoId: fa, disciplina: ea.disciplina });
}
$.sort(function (ga, ha) { return c(ga.modeloId) < c(ha.modeloId) ? -1 : 1; });
aa.sort(function (ga, ha) { return c(ga.nome) < c(ha.nome) ? -1 : 1; });
return { abrir: $, faltando: aa, semArquivo: ba, total: ca.length };
}
function B(V) {
if (!V) return null;
return {
modeloId: c(V.modeloId), nome: c(V.nome), arquivoId: c(V.arquivoId),
disciplina: c(V.disciplina), alpha: d(V.alpha) || 1, visivel: V.visivel !== false
};
}
function C(V, W) {
var X = k(V, W);
var Y = {}, Z = {}, _ = {};
for (var $ = 0; $ < X.length; $++) {
var aa = X[$];
if (c(aa.arquivoId)) Y[c(aa.arquivoId)] = c(aa.modeloId);
Z[f(aa.nome)] = c(aa.modeloId);
_[c(aa.modeloId)] = c(aa.arquivoId);
}
return { obraId: c(W), porArquivo: Y, porNome: Z, conteudoDaVaga: _ };
}
function D(V, W, X, Y) {
var Z = V || {};
var _ = c(X);
if (_ && Z.porArquivo && Z.porArquivo[_]) return Z.porArquivo[_];
var $ = f(W);
var aa = $ && Z.porNome ? Z.porNome[$] : "";
if (aa) {
var ba = Y ? c(Y[aa]) : "";
if (!(ba && _ && ba !== _)) return aa;
}
return h(Z.obraId, W, X, Z.conteudoDaVaga || {});
}
var E = "bimifc:";
var F = 500 * 1024 * 1024;
var G = 8;
function H(V) {
try { if (a.Util && a.Util.sha256hex) return a.Util.sha256hex(String(V)); } catch (W) {}
return "";
}
function I(V, W, X) {
var Y = c(V) || "default", Z = c(W), _ = c(X);
if (!Z || !_) return "";
var $ = E + Y + ":" + Z + ":" + _;
if ($.length <= 200) return $;
var aa = H(_);
if (!aa) return "";
return E + Y + ":" + Z + ":h" + aa.slice(0, 32);
}
function J(V) {
return !!(V && V.nuvem && c(V.nuvem.arquivoId) && c(V.nuvem.arquivoId) === c(V.arquivoId));
}
function K(V, W) {
if (!V) return null;
W = W || {};
var X = {};
for (var Y in V) if (Object.prototype.hasOwnProperty.call(V, Y)) X[Y] = V[Y];
X.nuvem = { arquivoId: c(W.arquivoId || V.arquivoId), bytes: d(W.bytes), em: c(W.em) };
return X;
}
function L(V, W) {
W = W || {};
var X = {};
(W.emCache || []).forEach(function (ba) { X[c(ba)] = 1; });
var Y = (W.vagas === undefined || W.vagas === null) ? G : Math.max(0, d(W.vagas));
var Z = [], _ = [], $ = [];
var aa = (V || []).filter(Boolean).slice().sort(function (ba, ca) { return c(ba.nome) < c(ca.nome) ? -1 : 1; });
aa.forEach(function (ba) {
var ca = c(ba.arquivoId), da = c(ba.nome) || c(ba.modeloId);
if (!ca) { $.push({ reg: ba, nome: da, motivo: "a obra tem o nome, mas nunca recebeu o arquivo — arraste-o no visualizador" }); return; }
var ea = "";
if (X[ca]) ea = "aparelho";
else if (W.nuvemAtiva && (J(ba) || !W.soGuardados)) ea = "nuvem";
if (!ea) {
var fa;
if (!W.nuvemAtiva) fa = J(ba)
? "está guardado na nuvem da obra, mas este aparelho não alcança a nuvem agora (licença ativa e internet) — tente de novo ou arraste o arquivo"
: "não está neste aparelho nem guardado na nuvem da obra — arraste o arquivo uma vez e use ☁ Guardar na obra";
else fa = "não foi guardado na nuvem da obra — arraste o arquivo uma vez e use ☁ Guardar na obra";
$.push({ reg: ba, nome: da, motivo: fa });
return;
}
if (Y <= 0) { $.push({ reg: ba, nome: da, motivo: "o visualizador abre até " + G + " modelos ao mesmo tempo — feche um para abrir este" }); return; }
Y--;
(ea === "aparelho" ? Z : _).push(ba);
});
return { aparelho: Z, nuvem: _, faltam: $ };
}
function M(V, W) {
var X = c(V && V.arquivoId), Y = c(W);
if (!X) return { ok: false, motivo: "a obra não diz qual versão espera" };
if (!Y) return { ok: false, motivo: "não consegui conferir o arquivo baixado" };
if (X !== Y) return { ok: false, motivo: "a cópia guardada na nuvem é de outra versão do arquivo — arraste a versão atual e use ☁ Guardar na obra" };
return { ok: true, motivo: "" };
}
function N(V, W, X, Y) {
var Z = d(Y) || F;
var _ = k(V, W), $ = {};
_.forEach(function (da) { if (c(da.arquivoId)) $[c(da.arquivoId)] = da; });
var aa = [], ba = [], ca = {};
(X || []).forEach(function (da) {
var ea = c(da && da.arquivoId), fa = ea ? $[ea] : null;
if (!fa || ca[ea] || J(fa)) return;
ca[ea] = 1;
var ga = d(da.bytes);
if (!(ga > 0)) return;
if (ga > Z) ba.push({ reg: fa, nome: c(fa.nome), bytes: ga });
else aa.push({ reg: fa, nome: c(fa.nome), bytes: ga, aberto: da });
});
return { guardar: aa, grandes: ba };
}
var O = 50 * 1024 * 1024;
function P(V, W) {
var X = d(W) || O, Y = [], Z = [];
(V || []).filter(Boolean).forEach(function (_) {
var $ = d(_.nuvem && _.nuvem.bytes);
if ($ > 0 && $ <= X) Y.push(_);
else Z.push({ reg: _, nome: c(_.nome) || c(_.modeloId), bytes: $ > 0 ? $ : 0 });
});
return { pequenos: Y, grandes: Z };
}
function Q(V) {
var W = d(V) / 1048576;
if (!(W > 0)) return "tamanho não informado";
return (W >= 10 ? String(Math.round(W)) : String(Math.round(W * 10) / 10).replace(".", ",")) + " MB";
}
function R(V) {
var W = V || [], X = 0, Y = true;
W.forEach(function (Z) { if (d(Z.bytes) > 0) X += d(Z.bytes); else Y = false; });
return "Esta obra tem " + W.length + (W.length > 1 ? " modelos guardados" : " modelo guardado") + " na nuvem acima de "
+ Math.round(O / 1048576) + " MB:\n\n"
+ W.map(function (Z) { return "• " + Z.nome + " (" + Q(Z.bytes) + ")"; }).join("\n")
+ "\n\nBaixar agora" + (Y && W.length > 1 ? " (" + Q(X) + " no total)" : "") + "? Em rede de celular isso gasta o pacote de dados."
+ "\n\nOK = baixar · Cancelar = só os menores; os grandes ficam no botão “Abrir todos os modelos da obra”.";
}
function S(V) {
var W = c(V);
if (!W || /failed to fetch|networkerror|network request failed|load failed|err_internet_disconnected|err_network/i.test(W)) return "sem internet agora";
return W;
}
function T(V) {
V = V || {};
var W = [], X = d(V.aparelho), Y = d(V.nuvem), Z = V.faltam || [];
if (X) W.push(X + (X > 1 ? " modelos abertos do que este aparelho guardava" : " modelo aberto do que este aparelho guardava"));
if (Y) W.push(Y + (Y > 1 ? " modelos baixados da nuvem da obra" : " modelo baixado da nuvem da obra"));
var _ = W.join(" e ");
if (Z.length) _ += (_ ? ". " : "") + "Faltam " + Z.length + ": " + Z.map(function ($) { return $.nome + " (" + $.motivo + ")"; }).join("; ");
return _ ? _ + "." : "Todos os modelos desta obra já estão abertos.";
}
var U = {
ENTIDADE: b,
refNuvem: I,
naNuvem: J,
marcarNuvem: K,
planoTrazer: L,
conferirBaixado: M,
paraGuardar: N,
fraseTrazer: T,
separarGrandes: P,
perguntaGrandes: R,
motivoRede: S,
BYTES_PERGUNTAR_AUTO: O,
BYTES_MAX_NUVEM: F,
MODELOS_MAX: G,
normalizarNome: f,
modeloIdDerivado: g,
registro: i,
daObra: k,
cunhar: h,
casar: l,
aoAbrir: m,
reconciliar: A,
paraViewer: B,
mapaParaViewer: C,
resolver: D,
fotografar: s,
comparar: t,
fraseComparacao: z,
impacto: x,
fraseImpacto: y,
REIDENT_FRACAO: u,
TOLERANCIA_M: n
};
a.BimFed = U;
if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
