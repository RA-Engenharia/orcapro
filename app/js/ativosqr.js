/*RA:c73f9c4be36b374f5368c84d1d983a0a:34be99f93fbed1de502aaa19270b0a30*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined" || !a.Gestao._atv) return;
var b = a.Gestao;
var c = 45;
var d = 86400000;
function e() { return b._atv; }
function f() { return a.Ativos; }
function g() { return a.RvNuvem; }
function h() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function i(I) { return Util.esc(I == null ? "" : String(I)); }
function j(I) { return document.getElementById(I); }
function k(I, J, K) { return I + " " + (I === 1 ? J : K); }
function l(I) { return new Date(I).toLocaleDateString("pt-BR"); }
function m() { UI.fecharModal(); }
function n(I) { try { return Store.obter(h(), "obras", I) || null; } catch (J) { return null; } }
function o(I) {
var J = typeof Auth === "undefined" || (Auth.podeEditarGestao && Auth.podeEditarGestao()) || (Auth.ehAdmin && Auth.ehAdmin());
if (!J) return "Só o administrador da conta ou quem tem a gestão da obra publica etiqueta.";
var K = e().podeGravar([I]); return K.ok ? "" : (K.msg || "licença");
}
function p(I) { var J = o(I); if (J && J !== "licença") UI.toast(J, "erro"); return !!J; }
function q(I) {
if (g() && g().fichaParaTela) return I();
function J() { if (g() && g().fichaParaTela) I(); else UI.toast("Não consegui carregar as regras da etiqueta. Recarregue o OrçaPRO.", "erro"); }
if (a.Carregar && Carregar.grupo) Carregar.grupo("bim").then(J, J); else J();
}
function r(I) { return e().fichas().filter(function (J) { return J.obraId === I; }); }
function s(I) {
var J = {}; if (b._bimSel !== I) return J;
try { ((a.BIM && BIM.elementos) || []).forEach(function (K) { if (K.chave && K.aabb && K.aabb.min) J[K.chave] = K.aabb; }); } catch (K) {}
return J;
}
function t(I, J, K, L, M) {
var N = f().paraLink(I, J, K, { serie: L }); N.situacao = I.situacao || "ativo"; N.chaves = (I.chaves || []).slice();
if (!L) delete N.serie;
var O = null, P = null, Q = N.chaves.length > 0;
N.chaves.forEach(function (R) {
var S = M[R]; if (!S) { Q = false; return; }
O = O ? O.map(function (T, U) { return Math.min(T, S.min[U]); }) : [S.min[0], S.min[1], S.min[2]];
P = P ? P.map(function (T, U) { return Math.max(T, S.max[U]); }) : [S.max[0], S.max[1], S.max[2]];
});
if (Q && O) { N.min = O; N.max = P; }
return N;
}
function u(I, J, K, L) {
var M = n(I), N = f().hojeLocal(), O = s(I), P = {};
J.forEach(function (Q) { P[Q.id] = 1; }); (K || []).forEach(function (Q) { P[Q] = 1; });
return g().juntarCaixas(r(I).filter(function (Q) { return P[Q.id]; }).map(function (Q) { return t(Q, M, N, L, O); }), J);
}
function v(I, J, K) { return b._rvPlacaPost("/rv/placa-ativos", { slug: I, serie: !!K, fichas: J }); }
function w() { return "orcapro:tela:ativosqr:v1:" + h(); }
function x() { try { return JSON.parse(localStorage.getItem(w()) || "null"); } catch (I) { return null; } }
function y() {
return b._rvPlacaPost("/rv/placas").then(function (I) {
var J = (I.placas || []).filter(function (K) { return K.modo === "operacao"; }).map(function (K) { return { obraId: K.obraId, nome: K.nome, expira: K.expira, fichas: K.fichas }; });
try { if (J.length) localStorage.setItem(w(), JSON.stringify({ em: Date.now(), placas: J })); else localStorage.removeItem(w()); } catch (K) {}
return I;
});
}
var z = false;
b._atvQrAvisos = function () {
if (!b._atvLigado()) return [];
var I = x(), J = Date.now(); if (!I || !Array.isArray(I.placas) || !I.placas.length) return [];
if (J - I.em > 20 * 3600000 && !z) { z = true; y().then(function () { z = false; }, function () { z = false; }); }
if (J - I.em > 2 * d) return [];
return I.placas.filter(function (K) { return K.fichas > 0 && K.expira - J < c * d && (typeof Auth === "undefined" || !Auth.podeObra || Auth.podeObra(K.obraId)); })
.map(function (K) { return { id: K.obraId, obraNome: K.nome, dias: Math.max(0, Math.floor((K.expira - J) / d)) }; });
};
function A(I, J, K) { UI.modal(I, J, [{ texto: "Fechar", classe: "ghost", onClick: m }].concat(K || [])); }
function B(I) { m(); b._bimSel = I; App.irPara("bim"); }
var C = "Abrir o BIM da obra";
function D(I) {
var J = n(I); if (!J || p(I)) return;
if (!r(I).filter(f().ehAtiva).length) { UI.toast("Esta obra não tem equipamento em uso para etiquetar.", "erro"); return; }
if (typeof Licenca === "undefined" || !Licenca.chave || !Licenca.chave()) { UI.toast("A etiqueta com QR é da versão ativada. No teste grátis nada sai do computador.", "erro"); return; }
UI.toast("Buscando a placa desta obra…", "info");
q(function () {
b._rvPlacaPost("/rv/ping").then(function (K) {
if (!(K.versao >= g().PLACA_VERSAO_ETIQUETA)) return A("Etiquetas com QR", "<p>O servidor ainda não aceita etiqueta de equipamento. Nada foi publicado nem impresso.</p>");
return y().then(function (L) {
var M = (L.placas || []).filter(function (O) { return String(O.obraId || "") === String(I); })[0] || null, N = L.operacao || {};
if (!M) return A("Etiquetas com QR", "<p>A etiqueta usa a placa da obra: o mesmo endereço e a mesma senha. <b>" + i(J.nome) + "</b> ainda não tem placa.</p><p>Abra o modelo no BIM e use Compartilhar, Placa da obra. Depois volte aqui.</p>",
[{ texto: C, classe: "primary", onClick: function () { B(I); } }]);
if (!M.noAr) return A("Etiquetas com QR", "<p>A placa de <b>" + i(J.nome) + "</b> está fora do ar" + (M.temModelo ? "" : " e sem modelo") + ". Etiqueta impressa agora não abriria.</p><p>Na Placa da obra, dentro do BIM, publique de novo ou atualize o modelo.</p>",
[{ texto: C, classe: "primary", onClick: function () { B(I); } }]);
if (M.modo !== "operacao") return E(J, M, N);
return b._rvPlacaPost("/rv/pa/" + M.slug).then(function (O) { G(J, M, O); });
});
}).catch(function (K) { UI.toast("Não consegui falar com o servidor: " + K.message + ". Nada foi publicado.", "erro"); });
});
}
function E(I, J, K) {
var L = K.dias || 60;
if (!K.liberada) return A("Etiquetas com QR", "<p>A etiqueta de equipamento ainda não está liberada para a sua conta. Fale com a RA Engenharia para liberar.</p>");
UI.modal("Passar a placa para operação", "<p>A etiqueta fica colada por anos, e a placa de obra vence. Em operação, o endereço de <b>" + i(I.nome) + "</b> se renova sozinho enquanto a sua licença do OrçaPRO estiver ativa.</p>" +
"<p><b>Se a licença terminar, as etiquetas param de abrir em até " + L + " dias.</b> Diga isso a quem vai receber a obra.</p><p>O QR da placa, a senha e o modelo continuam os mesmos.</p>", [
{ texto: "Agora não", classe: "ghost", onClick: m },
{ texto: "Passar para operação", classe: "primary", onClick: function () {
if (p(I.id)) return;
b._rvPlacaPost("/rv/placa", { slug: J.slug, modo: "operacao" }).then(function () { m(); D(I.id); })
.catch(function (M) { UI.toast("Não consegui passar para operação: " + M.message, "erro"); });
} }]);
}
function F(I) { I = String(I == null ? "" : I).toLowerCase(); return I.normalize ? I.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : I; }
function G(I, J, K) {
var L = f().hojeLocal(), M = {}, N = s(I.id), O = K.fichas || [], P = {};
O.forEach(function (da) { M[da.id] = 1; if (da.min) P[da.id] = 1; });
var Q = r(I.id).filter(f().ehAtiva).sort(function (da, ea) { return String([da.pavimento, da.nome]).localeCompare(String([ea.pavimento, ea.nome]), "pt-BR", { numeric: true }); });
var R = Q.filter(function (da) { return !M[da.id]; });
var S = { marcadas: {}, copias: {}, serie: !!K.serie, busca: "", pav: "", ver: (R[0] || Q[0]).id, indo: false };
R.forEach(function (da) { S.marcadas[da.id] = 1; });
var T = g().mudancasFichas(O, u(I.id, O, [], !!K.serie));
var U = {}; Q.forEach(function (da) { if (da.pavimento) U[da.pavimento] = 1; }); U = Object.keys(U).sort();
UI.modal("Etiquetas com QR", '<div data-modal-largo class="aqr"><div class="aqr-l">' +
(T.total ? '<div class="aqr-mud" role="status"><span>' + k(T.total, "ficha mudou", "fichas mudaram") + " desde a última publicação, em " + l(K.em) + '.</span><button type="button" class="btn sm" data-aqr="republicar">Publicar de novo</button></div>'
: O.length ? '<p class="muted">' + k(O.length, "ficha publicada", "fichas publicadas") + " em " + l(K.em) + ". Nada mudou desde então.</p>" : "") +
'<div class="aqr-f"><div class="field"><label for="aqr-busca">Buscar</label><input id="aqr-busca" type="search" placeholder="Nome, local ou código" autocomplete="off"></div>' +
(U.length > 1 ? '<div class="field"><label for="aqr-pav">Pavimento</label><select id="aqr-pav"><option value="">Todos</option>' + U.map(function (da) { return "<option>" + i(da) + "</option>"; }).join("") + "</select></div>" : "") +
'<div class="aqr-t"><button type="button" class="btn sm ghost" data-aqr="todas">Marcar as da lista</button><button type="button" class="btn sm ghost" data-aqr="nenhuma">Desmarcar</button></div></div>' +
'<ul class="aqr-lista" id="aqr-lista"></ul></div><div class="aqr-d"><b>No celular de quem ler</b><div class="aqr-cel" id="aqr-cel"></div>' +
'<label class="aqr-serie"><input type="checkbox" id="aqr-serie"' + (S.serie ? " checked" : "") + "> Mostrar o número de série nesta obra</label>" +
'<p class="muted">Nota fiscal, valor, fornecedor e observação não saem do escritório.</p></div></div>', [
{ texto: "Fechar", classe: "ghost", onClick: m },
{ texto: "Publicar e imprimir", classe: "primary", onClick: function () { ca(true); } }]);
var V = j("modal-bg"), W = j("modal-footer").querySelector(".btn.primary");
function X() { var da = F(S.busca).trim(); return Q.filter(function (ea) { return (!S.pav || ea.pavimento === S.pav) && (!da || F([ea.nome, ea.pavimento, ea.ambiente, ea.marca, ea.modelo, g().codigoCurto(ea.id)].join(" ")).indexOf(da) >= 0); }); }
function Y(da) { return S.copias[da.id] || 1; }
function Z() { return Q.filter(function (da) { return S.marcadas[da.id]; }); }
function _(da) {
var ea = [], fa = f().garantia(da, I, L); if (!fa.ate) ea.push("garantia não informada");
if (!(da.chaves || []).length) ea.push("sem peça no modelo: abre a ficha, sem o lugar");
else if (!P[da.id] && !da.chaves.every(function (ga) { return N[ga]; }) && da.chaves.some(function (ga) { return /::ORC_/.test(ga); })) ea.push("abra o modelo no BIM antes, para o celular achar o lugar");
return ea;
}
function $() {
var da = X();
j("aqr-lista").innerHTML = da.length ? da.map(function (ea) {
var fa = _(ea), ga = i(ea.id);
return '<li data-id="' + ga + '"' + (S.ver === ea.id ? ' class="on"' : "") + '><label><input type="checkbox" data-aqr-m="' + ga + '"' + (S.marcadas[ea.id] ? " checked" : "") + '><span><b>' + i(ea.nome) + "</b> <small>" + g().codigoCurto(ea.id) + (M[ea.id] ? " · já publicada" : "") + "</small>" +
'<span class="muted">' + i([ea.pavimento, ea.ambiente].filter(Boolean).join(", ") || "Local não informado") + "</span>" + (fa.length ? '<span class="atv-av">' + i(fa.join("; ")) + "</span>" : "") + "</span></label>" +
(ea.qtd > 1 ? '<span class="aqr-cop"><label for="aqr-c-' + ga + '">Cópias</label><input id="aqr-c-' + ga + '" type="number" min="1" max="' + Math.min(200, ea.qtd) + '" step="1" inputmode="numeric" data-aqr-c="' + ga + '" value="' + Y(ea) + '"><small>de ' + ea.qtd + "</small></span>" : "") +
'<button type="button" class="btn sm ghost" data-aqr-v="' + ga + '" aria-label="Ver como ' + i(ea.nome) + ' aparece no celular">Ver</button></li>';
}).join("") : '<li class="muted">Nenhum equipamento com esta busca.</li>';
aa();
}
function aa() {
var da = 0; Z().forEach(function (ea) { da += Y(ea); });
W.disabled = !da || S.indo; W.textContent = S.indo ? "Publicando…" : da ? "Publicar e imprimir " + k(da, "etiqueta", "etiquetas") : "Marque o que vai imprimir";
}
function ba() {
var da = Q.filter(function (fa) { return fa.id === S.ver; })[0], ea = g().fichaParaTela(t(da, I, L, S.serie, {}), L);
j("aqr-cel").innerHTML = "<h3>" + i(ea.titulo) + "</h3>" + (ea.local ? "<p>" + i(ea.local) + "</p>" : "") + "<dl>" + ea.linhas.map(function (fa) { return "<dt>" + i(fa[0]) + "</dt><dd>" + i(fa[1]) + "</dd>"; }).join("") + "</dl><small>Informações registradas pela construtora. Não substitui o manual do fabricante.</small>";
}
function ca(da) {
if (S.indo || p(I.id)) return;
var ea = da ? Z() : [], fa = u(I.id, O, ea.map(function (ha) { return ha.id; }), S.serie);
if (fa.length > g().MAX_FICHAS) { UI.toast("São " + fa.length + " fichas; o limite por obra é " + g().MAX_FICHAS + ".", "erro"); return; }
var ga = null; if (da) { try { ga = window.open("", "_blank"); } catch (ha) { ga = null; } if (ga) ga.document.write("<p style=\"font:16px Arial\">Publicando as fichas. As etiquetas aparecem aqui quando o servidor confirmar.</p>"); }
S.indo = true; aa();
v(J.slug, fa, S.serie).then(function (ha) {
if (!(ha && ha.ok && ha.total === fa.length)) throw new Error("o servidor não confirmou as fichas");
y().catch(function () {});
if (!da) { m(); UI.toast(k(ha.total, "ficha publicada", "fichas publicadas") + ". As etiquetas coladas continuam as mesmas.", "ok"); return; }
var ia = []; ea.forEach(function (ka) { for (var la = 0; la < Y(ka); la++) ia.push({ id: ka.id, nome: ka.nome, local: [ka.pavimento, ka.ambiente].filter(Boolean).join(", "), url: g().enderecoEtiqueta(J.url, ka.id) }); });
var ja = g().folhaEtiquetas(ia, { obraNome: I.nome, svg: function (ka) { return QR.svg(ka, { tamanhoPx: 300, correcao: "M" }); } });
m();
if (ga) { ga.document.open(); ga.document.write(ja); ga.document.close(); UI.toast(k(ha.total, "ficha publicada", "fichas publicadas") + ". Confira as etiquetas na aba nova e imprima.", "ok"); }
else A("Fichas publicadas", "<p>O navegador bloqueou a aba das etiquetas. Permita janelas do OrçaPRO, ou baixe a folha e abra o arquivo para imprimir.</p>", [{ texto: "Baixar a folha", classe: "primary", onClick: function () { H(ja, I.nome); } }]);
}).catch(function (ha) {
if (ga) try { ga.close(); } catch (ia) {}
S.indo = false; if (j("aqr-lista")) aa();
UI.toast("Não publiquei: " + ha.message + ". Nada foi impresso.", "erro");
});
}
V.addEventListener("input", function (da) {
if (da.target.id === "aqr-busca") { S.busca = da.target.value; $(); }
var ea = da.target.getAttribute("data-aqr-c"); if (ea) { var fa = parseInt(da.target.value, 10); S.copias[ea] = fa >= 1 ? Math.min(fa, +da.target.max) : 1; aa(); }
});
V.addEventListener("change", function (da) {
var ea = da.target.getAttribute("data-aqr-m"), fa = da.target.getAttribute("data-aqr-c");
if (ea) { if (da.target.checked) S.marcadas[ea] = 1; else delete S.marcadas[ea]; aa(); }
else if (fa) da.target.value = S.copias[fa] || 1;
else if (da.target.id === "aqr-pav") { S.pav = da.target.value; $(); }
else if (da.target.id === "aqr-serie") { S.serie = da.target.checked; ba(); }
});
V.addEventListener("click", function (da) {
var ea = da.target.closest ? da.target.closest("[data-aqr],[data-aqr-v]") : null; if (!ea) return;
var fa = ea.getAttribute("data-aqr"), ga = ea.getAttribute("data-aqr-v");
if (ga) { S.ver = ga; ba(); Array.prototype.forEach.call(document.querySelectorAll("#aqr-lista li"), function (ha) { ha.classList.toggle("on", ha.getAttribute("data-id") === ga); }); }
else if (fa === "todas") { X().forEach(function (ha) { S.marcadas[ha.id] = 1; }); $(); }
else if (fa === "nenhuma") { S.marcadas = {}; $(); }
else if (fa === "republicar") ca(false);
});
$(); ba();
}
function H(I, J) {
var K = document.createElement("a"); K.href = URL.createObjectURL(new Blob([I], { type: "text/html;charset=utf-8" }));
K.download = "etiquetas-" + String(J || "obra").replace(/[^\w\-]+/g, "-").slice(0, 40) + ".html"; document.body.appendChild(K); K.click(); K.remove();
}
b._atvQrAposModelo = function (I) {
if (!b._atvLigado() || !I || I.modo !== "operacao" || !I.fichas) return Promise.resolve(false);
return b._rvPlacaPost("/rv/pa/" + I.slug).then(function (J) {
return v(I.slug, u(I.obraId, J.fichas || [], [], !!J.serie), !!J.serie);
}).then(function (J) { UI.toast(k(J.total, "ficha de equipamento atualizada", "fichas de equipamento atualizadas") + " junto com o modelo.", "ok"); return true; })
.catch(function (J) { UI.toast("O modelo subiu, mas as fichas dos equipamentos não: " + J.message + ". Use Etiquetas com QR, Publicar de novo.", "erro"); return false; });
};
b._atvQrBotao = function (I) { return o(I.id) ? "" : '<button type="button" class="btn" data-gacao="atv-etiquetas">Etiquetas com QR</button>'; };
b.registrarAcoes("obras", { "atv-etiquetas": function () { var I = b._atvTela; if (I && I.obraId) D(I.obraId); } });
b._atvQr = { abrir: D, montar: u };
})(typeof window !== "undefined" ? window : this);
