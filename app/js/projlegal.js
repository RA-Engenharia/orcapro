/*RA:71ef17923a171c2a3947b1df423020fa:d3e43a2964d38ac1d9ae546b154c3d33*/
(function (a) {
"use strict";
function b(t) { return Array.isArray(t) ? t : []; }
function c(t) { return t == null ? "" : String(t); }
function d(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) {} } return null; }
var e = [{ id: "prefeitura", nome: "Prefeitura", jogo: "legal" }, { id: "bombeiro", nome: "Bombeiro", jogo: "bombeiro" }, { id: "acessibilidade", nome: "Acessibilidade", jogo: "acessibilidade" }, { id: "folhas", nome: "Folhas", jogo: "executivo" }];
var f = { erro: 0, falta: 1, aviso: 2, conferir: 3 };
function g(t) {
var u = t.gravidade === "erro" ? "erro" : t.peso === "info" || t.peso === "pendente" ? "conferir" : "aviso";
return { nivel: u, titulo: c(t.titulo || t.texto), porque: t.titulo ? c(t.texto) : "", fonte: c(t.fonte), grau: c(t.nivelRotulo), ids: b(t.pecas).map(String), solucoes: b(t.solucoes) };
}
function h(t, u) {
if (/nenhuma peça no modelo|ponha uma/i.test(t)) return u !== "bombeiro" ? "" : /alarme|detec/i.test(t) ? "inc-alarme" : /hidrante|chuveiro|brigada|escada/i.test(t) ? "" : "inc-lancar";
if (/desenhe a divisa/i.test(t)) return "p11-divisa";
if (/comando Banheiro acessível/i.test(t)) return "acs-banheiro";
if (/ocupação|atividade/i.test(t) && u === "bombeiro") return "dados";
return /preench|escolh|informe|em branco/i.test(t) ? u : "";
}
function i(t, u) { return { nivel: f[t.nivel] != null ? t.nivel : "conferir", titulo: c(t.texto), porque: "", fonte: c(t.fonte), grau: "", ids: b(t.ids).map(String), solucoes: [], tela: h(c(t.texto), u) }; }
function j(t, u, v, w) {
var x = d(t, u); if (!x || !x.auditar) { w.push({ nivel: "falta", titulo: "A conferência do modelo não carregou.", porque: "Recarregue a página e confira de novo.", fonte: "", ids: [], solucoes: [] }); return null; }
try { var y = x.auditar({ estado: v.modelo.estado, ops: v.modelo.ops, avaliarFam: v.modelo.avaliarFam, dados: v.dados || {}, municipio: v.municipio, uso: v.uso }); b(y && y.problemas).forEach(function (z) { w.push(g(z)); }); return y; }
catch (z) { w.push({ nivel: "falta", titulo: "A conferência do modelo parou no meio.", porque: c(z && z.message), fonte: "", ids: [], solucoes: [] }); return null; }
}
function k(t, u, v, w) {
var x = null; try { x = t.gerar ? t.gerar(u) : null; } catch (y) { x = { ok: false, avisos: [c(y && y.message)] }; }
if (!x || !x.ok || !b(x.folhas).length) { w.push({ nivel: "falta", titulo: b(x && x.avisos).join(" ") || "As folhas ainda não saem deste modelo.", porque: "", fonte: "", ids: [], solucoes: [], tela: u }); return x; }
b(x[v] && x[v].conferencia).forEach(function (y) { w.push(i(y, u)); }); return x;
}
var l = [[/^Extintores: exigida e não há/i, /sem extintor/i], [/^Iluminação de Emergência: exigida e não há/i, /sem iluminação de emergência/i]];
function m(t) { var u = {}; return t.filter(function (v) {
if (l.some(function (x) { return x[0].test(v.titulo) && t.some(function (y) { return y !== v && x[1].test(y.titulo) && y.solucoes.length; }); })) return false; var w = v.titulo.replace(/\s+/g, " ").toLowerCase() + "|" + v.ids.slice().sort().join(","); if (u[w]) return false; u[w] = 1; return true; }); }
function n(t, u, v, w) {
u = m(u); u.forEach(function (y, z) { y._i = z; }); u.sort(function (y, z) { return f[y.nivel] - f[z.nivel] || y._i - z._i; });
var x = { erro: 0, falta: 0, aviso: 0, conferir: 0 }; u.forEach(function (y) { x[y.nivel]++; delete y._i; });
return { id: t, estado: x.erro ? "erro" : x.falta ? "faltando" : "pronto", contagem: x, resumo: v, problemas: u, folhas: b(w && w.folhas).length };
}
function o(t, u, v) { return t + " " + (t === 1 ? u : v); }
function p(t) { var u = t.contagem, v = []; if (u.erro) v.push(o(u.erro, "erro", "erros")); if (u.falta) v.push(o(u.falta, "coisa faltando", "coisas faltando")); if (u.aviso) v.push(o(u.aviso, "melhoria sugerida", "melhorias sugeridas")); if (u.conferir) v.push(o(u.conferir, "item para o responsável técnico conferir", "itens para o responsável técnico conferir")); return v.join(", ") || "Nada a corrigir"; }
function q(t, u) {
var v = [], w = null, x; if (!u || !u.modelo || !u.modelo.estado) return { id: t, estado: "faltando", contagem: { erro: 0, falta: 1, aviso: 0, conferir: 0 }, resumo: "Abra o modelo da obra", problemas: [{ nivel: "falta", titulo: "Abra o modelo da obra no 3D.", porque: "", fonte: "", ids: [], solucoes: [] }], folhas: 0 };
if (t === "prefeitura") {
j("EsqAuditor", "./esqauditor.js", u, v);
if (!u.prefeitura) v.push({ nivel: "falta", titulo: "Escolha a prefeitura.", porque: "O selo, as escalas e a lista de documentos mudam de cidade para cidade.", fonte: "", ids: [], solucoes: [], tela: "legal" });
else { w = k(u, "legal", "legal", v); var y = d("ExaustAuto", "./exaustauto.js"); if (y) { try { y.documentos({ estado: u.modelo.estado, avaliarFam: u.modelo.avaliarFam, municipio: u.municipio, uso: u.uso }).forEach(function (E) { v.push({ nivel: "conferir", titulo: E.texto, porque: "", fonte: "", ids: [], solucoes: [] }); }); } catch (E) {} } }
} else if (t === "bombeiro") {
var z = d("IncEstados", "./incestados.js"), A = z ? z.de(u.uf || "MG") : null, B = c(u.dados && u.dados.divisao).toUpperCase();
if (!A || !A.pronto) { x = n(t, [{ nivel: "falta", titulo: "O Corpo de Bombeiros de " + (A ? A.nome : u.uf) + " está em preparação.", porque: A ? "Falta: " + A.falta.join("; ") + "." : "", fonte: "", ids: [], solucoes: [], tela: "bombeiro" }], ""); x.resumo = "Em preparação"; return x; }
if (!B) v.push({ nivel: "falta", titulo: "Escolha a ocupação da edificação.", porque: "Loja, escola, prédio ou galpão: é ela que diz quais medidas o Bombeiro exige.", fonte: "CBMMG IT 01", ids: [], solucoes: [], tela: "dados" });
else if (B === "A-1") { x = n(t, [], ""); x.estado = "fora"; x.resumo = "Casa de uma família só não precisa de projeto no Bombeiro (IT 01 A.4.1)"; return x; }
else { j("IncAuditor", "./incauditor.js", u, v); w = k(u, "bombeiro", "bombeiro", v); }
} else if (t === "acessibilidade") { j("AcsAuditor", "./acsauditor.js", u, v); w = k(u, "acessibilidade", "acessibilidade", v); }
else {
var C = d("FolhaNorma", "./folhanorma.js"), D = b(u.folhas);
if (u.geradas) v.push({ nivel: "conferir", titulo: u.geradas === 1 ? "1 folha gerada pelo programa: olhe no PDF." : u.geradas + " folhas geradas pelo programa: olhe no PDF.", porque: "Esta conferência mede margem, dobra e carimbo das folhas montadas à mão.", fonte: "", ids: [], solucoes: [] });
if (!D.length && !u.geradas) v.push({ nivel: "falta", titulo: "Nenhuma folha montada nesta obra.", porque: "Use Gerar tudo para montar as pranchas de arquitetura.", fonte: "", ids: [], solucoes: [], tela: "executivo" });
else if (C) D.forEach(function (E) {
if (!E.geo || !E.geo.norma) { v.push({ nivel: "aviso", titulo: "Folha " + E.nome + ": está no padrão antigo.", porque: "Continua como sempre foi. Para mudar margem, dobra e carimbo, abra a folha e use Atualizar para a norma nova.", fonte: "", ids: [], solucoes: [], folha: E.id }); return; }
C.conferir(E.geo).itens.forEach(function (F) { if (!F.ok) v.push({ nivel: "erro", titulo: "Folha " + E.nome + ": " + F.texto, porque: "", fonte: "", ids: [], solucoes: [], folha: E.id }); });
});
w = { folhas: D };
}
x = n(t, v, "", w); x.resumo = p(x); return x;
}
function r(t, u) {
var v = (t && t.dados) || {}, w = t && t.modelo && t.modelo.estado, x = b(w && w.familias), y = u || {}, z = y.contagem || {};
function A(C) { return x.some(function (D) { return C.test(c(D.famId)); }); }
var B = [{ id: "dados", nome: "Ocupação e dados", dica: "O que funciona no prédio e a atividade", feito: !!c(v.divisao), cmd: "inc-dados" }, { id: "lancar", nome: "Extintores, placas e luzes", dica: "O programa coloca no modelo", feito: A(/^inc-(extintor|placa|luminaria)/), cmd: "inc-lancar" },
{ id: "alarme", nome: "Alarme", dica: "Só quando a tabela exigir", feito: A(/^inc-(acionador|central)/), cmd: "inc-alarme" }, { id: "conferir", nome: "Conferir", dica: "Corrigir o que estiver em vermelho", feito: !!u && !!c(v.divisao) && y.estado !== "fora" && !z.erro, cmd: "conferir" }, { id: "folhas", nome: "Gerar as folhas", dica: "PDF e DXF; DWG no programa instalado", feito: !!(t && t.temFolhaBombeiro), cmd: "gerar" }];
return B;
}
var s = { CARTOES: e, conferir: q, passos: r };
a.ProjLegal = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
