/*RA:8a1f16c9bb349e24d7309adaaeaaa51a:54e9e944cd29df4d3fb1758c00e1c820*/
var Produto = (function () {
"use strict";
var a = "orcapro:produto";
var b = "https://wa.me/5534992869383";
var c = {
orcapro: {
id: "orcapro", nome: "OrçaPRO",
perfilForcado: null, moduloInicial: null
},
cplpro: {
id: "cplpro",
nome: "CPLPRO",
slogan: "Do projeto ao edital — Lei 14.133",
titulo: "CPLPRO — Do projeto ao edital",
assinatura: "um produto RA Engenharia",
corPrimaria: "#0b2447",
corSecundaria: "#1d4f8c",
icone: "img/cplpro.svg",
icone192: "img/cplpro-192.png",
icone512: "img/cplpro-512.png",
manifest: "manifest-cplpro.webmanifest",
perfilForcado: "orgao_publico",
moduloInicial: "cplpro",
loginTitulo: "Entrar no CPLPRO — acesso do órgão",
loginChamada: "Do projeto ao edital.",
loginDestaque: "Lei 14.133.",
loginLinhas: [
"O processo em 10 passos, da demanda à publicação — Lei 14.133",
"Orçamento de referência com SINAPI, SICRO e bases estaduais",
"Minuta, parecer jurídico e acompanhamento do contrato"
],
loginContaNova: "conta do órgão",
loginRodape: "seus processos ficam neste aparelho e sincronizam com a nuvem do órgão",
semAcessoTitulo: "Seu acesso ao CPLPRO ainda não foi liberado",
semAcessoTexto: "Esta conta ainda não tem a liberação do CPLPRO. A liberação vem com a chave do órgão: se você já a recebeu, use “Ativar chave”; se não, fale com a RA Engenharia.",
contatoUrl: b,
contatoRotulo: "Falar com a RA Engenharia (WhatsApp)",
semTesteGratis: true,
chaveTitulo: "Entrar no CPLPRO — acesso do órgão",
chaveTexto: "Cole a <b>chave de acesso do órgão</b> que a RA Engenharia entregou. Os dados do órgão (processos, orçamentos e documentos) vêm da nuvem para este aparelho.",
semChaveTexto: "Ainda não tem a chave? O acesso ao CPLPRO é liberado pela RA Engenharia — fale com a gente.",
avisoOrcapro: "O CPLPRO agora tem endereço próprio: app.cplpro.com.br",
avisoUrl: "https://app.cplpro.com.br/"
}
};
function d(y) {
y = String(y || "").toLowerCase().replace(/\.$/, "");
return y === "cplpro.com.br" || /\.cplpro\.com\.br$/.test(y);
}
function e(y) {
y = y || {};
var z = String(y.search || "");
var A = /[?&]produto=([a-z0-9_-]+)/i.exec(z);
var B = A ? A[1].toLowerCase() : "";
var C = y.sessao || null;
function D() { try { return C ? C.get(a) : null; } catch (F) { return null; } }
function E(F) { try { if (C) { if (F) C.set(a, F); else C.del(a); } } catch (G) {} }
if (d(y.hostname)) return "cplpro";
if (B === "orcapro") { E(null); return "orcapro"; }
if (B === "cplpro") { E("cplpro"); return "cplpro"; }
return D() === "cplpro" ? "cplpro" : "orcapro";
}
function f() {
var y = { hostname: "", search: "", sessao: null };
try { y.hostname = location.hostname; y.search = location.search; } catch (z) {}
try {
if (typeof sessionStorage !== "undefined") {
y.sessao = {
get: function (z) { return sessionStorage.getItem(z); },
set: function (z, A) { sessionStorage.setItem(z, A); },
del: function (z) { sessionStorage.removeItem(z); }
};
}
} catch (z) {}
return y;
}
var g = null;
function h() {
if (g === null) g = e(f());
return g;
}
function i(y) { return c[y || h()] || c.orcapro; }
function j() { return h() === "cplpro"; }
function k() { return !!i().semTesteGratis; }
function l() { return i().perfilForcado || null; }
function m() { return i().moduloInicial || ""; }
function n(y) { g = e(y); return g; }
function o(y) {
y = y || {};
if (!j()) return true;
if (y.demo) return true;
if (y.perfilGravado === "orgao_publico") return true;
return (y.extras || []).indexOf("cplpro") > -1;
}
function p(y) {
if (j() || y !== "orgao_publico") return null;
var z = c.cplpro;
return { texto: z.avisoOrcapro, url: z.avisoUrl };
}
function q(y) { return String(y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function r(y) {
var z = i();
if (z.id === "orcapro" || !y || !y.marca) return false;
y.marca.nome = z.nome;
y.marca.nomeProduto = z.nome;
y.marca.slogan = z.slogan;
y.marca.corPrimaria = z.corPrimaria;
y.marca.corSecundaria = z.corSecundaria;
y.marca.logoTexto = '<span class="marca-top">' + q(z.nome) + '</span>';
y.marca.assinatura = z.assinatura;
return true;
}
function s(y) {
var z = i();
if (z.id === "orcapro" || !y) return false;
function A(G, H) {
var I = null;
try { I = y.querySelector(H); } catch (J) {}
if (!I && y.createElement && y.head) { I = y.createElement("link"); I.setAttribute("rel", G); y.head.appendChild(I); }
return I;
}
try { y.title = z.titulo; } catch (G) {}
var B = A("icon", 'link[rel="icon"]');
if (B) { B.setAttribute("href", z.icone); B.setAttribute("type", "image/svg+xml"); }
var C = A("manifest", 'link[rel="manifest"]');
if (C) C.setAttribute("href", z.manifest);
var D = A("apple-touch-icon", 'link[rel="apple-touch-icon"]');
if (D) D.setAttribute("href", z.icone192);
try {
var E = y.querySelector('meta[name="theme-color"]');
if (E) E.setAttribute("content", z.corPrimaria);
var F = y.querySelector('meta[name="apple-mobile-web-app-title"]');
if (F) F.setAttribute("content", z.nome);
} catch (G) {}
return true;
}
function t(y) {
var z = i();
return '<img class="produto-selo" src="' + z.icone + '" width="' + y + '" height="' + y + '" alt="' + q(z.nome) + '" style="flex:none">';
}
function u() {
var y = i();
if (y.id === "orcapro") return null;
return { nome: y.nome, titulo: y.loginTitulo, chamada: y.loginChamada, destaque: y.loginDestaque, linhas: y.loginLinhas.slice(), assinatura: y.assinatura, contaNova: y.loginContaNova, rodape: y.loginRodape };
}
function v() {
var y = i();
return '<div class="card" id="produto-sem-acesso" role="alert" style="max-width:560px;margin:48px auto;padding:28px 26px;text-align:center">' +
t(64) +
'<h2 style="margin:14px 0 8px">' + q(y.semAcessoTitulo) + '</h2>' +
'<p style="margin:0 0 18px;line-height:1.5">' + q(y.semAcessoTexto) + '</p>' +
'<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
'<button class="btn primary" data-acao="licenca">Ativar chave</button>' +
'<a class="btn" href="' + q(y.contatoUrl) + '" target="_blank" rel="noopener">' + q(y.contatoRotulo) + '</a>' +
'<button class="btn" data-acao="logout">Sair</button>' +
'</div>' +
'<p class="muted" style="margin:16px 0 0;font-size:12px">' + q(y.nome) + ' · ' + q(y.assinatura) + '</p>' +
'</div>';
}
function w() {
if (h() === "orcapro") return false;
try { if (typeof CONFIG !== "undefined") r(CONFIG); } catch (y) {}
try { if (typeof document !== "undefined") s(document); } catch (y) {}
return true;
}
var x = {
TABELA: c, detectar: e, atual: h, cfg: i, ehCplpro: j,
perfilForcado: l, semTesteGratis: k, moduloInicial: m, temAcesso: o,
avisoDominioNovo: p, aplicarMarca: r, aplicarDocumento: s,
seloHtml: t, login: u, telaSemAcesso: v, iniciar: w, _redetectar: n
};
w();
return x;
})();
if (typeof module !== "undefined" && module.exports) module.exports = Produto;
