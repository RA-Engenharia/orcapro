/*RA:a0ace2d8787a158586cfdfe42340e359:449605a3788ed86da4af7092e80afc05*/
(function (a) {
"use strict";
var b = [
{ sigla: "3D", nome: "Modelo", cor: "#ffd528", ano: "2021", prazo: "Nas obras federais, desde 1º de janeiro de 2021", oque: "A obra construída primeiro no computador, peça por peça, com medida e material.", aqui: "Arquitetura, estrutura, hidráulica, elétrica e climatização no mesmo modelo. As pranchas saem dele." },
{ sigla: "4D", nome: "Planejamento", cor: "#a9d04f", ano: "2024", prazo: "Nas obras federais, desde 1º de janeiro de 2024", oque: "Cada peça ganha uma data. Dá para ver a obra subir antes de ela começar.", aqui: "As peças se ligam às tarefas do cronograma, com a obra dia a dia no 3D e a curva S." },
{ sigla: "5D", nome: "Orçamento", cor: "#37c36d", ano: "2024", prazo: "Nas obras federais: quantitativo desde 2021, orçamento desde 2024", oque: "Quantidade e preço saem do próprio modelo, sem medir de novo na régua.", aqui: "O quantitativo do modelo vira orçamento com as composições da SINAPI." },
{ sigla: "6D", nome: "Sustentabilidade", cor: "#29b2b4", ano: "", prazo: "Sem data no decreto. É objetivo da Estratégia BIM BR", oque: "Quanto a construção dura e quanto consome ao longo da vida dela.", aqui: "Plano de manutenção preventiva por serviço, com a vida útil mínima da NBR 15575." },
{ sigla: "7D", nome: "Operação e manutenção", cor: "#5b9dff", ano: "2028", prazo: "Nas obras federais, a partir de 1º de janeiro de 2028", oque: "O modelo acompanha o prédio pronto: o que manter, quando e a que custo.", aqui: "Custo do ciclo de vida em 20 anos, estimado serviço por serviço." }
];
var c = [
{ em: "2021-01-01", ano: "2021", nome: "Projeto", texto: "Construção nova, ampliação e reabilitação de grande relevância.", pede: [
["Modelos de arquitetura, estruturas, hidráulica, elétrica e ar-condicionado", "Todas as disciplinas no mesmo modelo"],
["Detecção de interferências entre as disciplinas", "Conflitos marcados no 3D, com lista para resolver"],
["Extração de quantitativos", "Quantitativo por tipo, ambiente e pavimento"],
["Documentação gráfica extraída do modelo", "Plantas, cortes, isométricos e pranchas com carimbo"]] },
{ em: "2024-01-01", ano: "2024", nome: "Obra", texto: "Entram a reforma e a gestão da obra, além de tudo da 1ª fase.", pede: [
["Orçamentação", "Orçamento com composições da SINAPI, a partir do modelo"],
["Planejamento da execução", "Cronograma ligado às peças e a obra dia a dia no 3D"],
["Controle da execução", "Curva S, medição e avanço da obra"],
["Modelo atualizado como construído", "O mesmo modelo é corrigido com o que a obra executou"]] },
{ em: "2028-01-01", ano: "2028", nome: "Vida útil", texto: "Entram as obras de média relevância, além de tudo das duas primeiras.", pede: [
["Gerenciamento do prédio depois de pronto", "Custo do ciclo de vida em 20 anos"],
["Manutenção depois de pronto", "Plano de manutenção preventiva pela NBR 15575"]] }
];
var d = [
{ nome: "Decreto 10.306/2020", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10306.htm" },
{ nome: "Estratégia BIM BR", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D11888.htm" }
];
var e = [
{ t: "BIM na obra: do modelo federado ao orçamento, ao cronograma e à manutenção", d: "Com uma escola real como exemplo.", img: "blog-bim.webp", url: "https://orcaprogestao.com.br/blog/bim-na-obra-modelo-federado-orcamento-cronograma/" },
{ t: "Como fazer orçamento de obra com a SINAPI, passo a passo", d: "Da escolha da competência à conferência final.", img: "blog-sinapi.webp", url: "https://orcaprogestao.com.br/blog/como-fazer-orcamento-de-obra-com-sinapi/" },
{ t: "Orçamento de obras e licitações: a planilha que passa na comissão", d: "SINAPI, SICRO, BDI e o que a Lei 14.133/2021 exige.", img: "blog-licitacao.webp", url: "https://orcaprogestao.com.br/blog/orcamento-de-obras-e-licitacoes/" },
{ t: "Gestão de obra completa: do contrato à entrega", d: "O custo real acompanhado em cada etapa.", img: "blog-gestao.webp", url: "https://orcaprogestao.com.br/blog/gestao-de-obra-completa/" }
];
var f = [
{ nome: "NativBIM", cor: "#1fbf64", d: "Modelagem, pranchas e quantitativos no mesmo modelo.", vai: "Conhecer a página", url: "https://orcaprogestao.com.br/bim/" },
{ nome: "OrçaPRO", cor: "#3a88ff", d: "Orçamento, cronograma, compras e gestão da obra.", vai: "Abrir o site", url: "https://orcaprogestao.com.br/" },
{ nome: "CertamePRO", cor: "#ffd21a", d: "Licitação de engenharia, do edital ao contrato.", vai: "Abrir no navegador", url: "https://certamepro.com.br/" }
];
var g = { numero: "Menos de 2%", texto: "dos investimentos federais em obras usam BIM", resto: "O universo passa de 126 mil projetos, segundo o Ministério da Gestão e da Inovação. A exigência cresce e quase ninguém está pronto: quem se prepara agora chega na frente.",
frase: "menos de 2% dos investimentos federais em obras usam BIM, segundo o MGI, em um universo de mais de 126 mil projetos", img: "img/inicio/fonte-2porcento.webp", fonte: "Plataforma BIM BR (ABDI), 14 de dezembro de 2026", titulo: "Governo abre 11 intenções de registro de preços para softwares BIM",
url: "https://plataformabimbr.abdi.com.br/noticia/governo-abre-11-intencoes-de-registro-de-precos-para-softwares-bim-e-prazo-termina-em-23-de-dezembro" };
var h = [
{ ic: "similar", t: "156 ícones redesenhados", d: "A fita inteira ganhou volume, contorno preto e uma cor para cada assunto." },
{ ic: "bloco", t: "Alvenaria estrutural num painel só", d: "Aba Alvenaria: blocos de 14 e 19, vergas, cinta, canaleta J no apoio da laje e caderno de montagem." },
{ ic: "tiposParede", t: "Troque o tipo da parede vendo a parede", d: "Selecione a parede e clique no tipo, em Propriedades: aparecem o bloco e as camadas de cada uma." },
{ ic: "redeAgua", t: "Detalhe isométrico livre", d: "Recorte qualquer trecho do hidrossanitário e leve o isométrico para a prancha." }
];
var i = { chega: 950, espera: 850, monta: 3400, brilho: 620, abre: 700, fase: 4800 };
function j(L) { return L < 0 ? 0 : (L > 1 ? 1 : L); }
function k(L) { L = j(L); return L * L * (3 - 2 * L); }
function l(L) {
var M = i, N = M.chega + M.espera, O = N + M.monta, P = O + M.abre, Q;
var R = { entrada: j(L / M.chega), montagem: j((L - N) / M.monta), brilho: j((L - O + 0.06 * M.monta) / (0.06 * M.monta + M.brilho)), abre: k((L - O) / M.abre), giro: k((L - N) / (M.monta + 300)), fase: -1, anima: true };
if (R.brilho >= 1) R.brilho = 0;
if (L >= P) { Q = Math.floor((L - P) / M.fase); R.fase = Q < b.length ? Q : 0; if (Q >= b.length) R.anima = false; }
return R;
}
var m = i.chega + i.espera + i.monta + i.abre + i.fase * 5 + 1;
function n(L) {
var M = c.map(function (R) { var S = R.em.split("-"); return new Date(+S[0], +S[1] - 1, +S[2]).getTime(); }), N = L.getTime(), O, P = -1;
for (O = 0; O < M.length; O++) if (N >= M[O]) P = O;
var Q = P + 1 < M.length ? Math.ceil((M[P + 1] - N) / 86400000) : 0;
return { atual: P, dias: Q, parte: j((N - M[0]) / (M[M.length - 1] - M[0])), frase: Q ? (Q === 1 ? "Falta 1 dia" : "Faltam " + String(Q).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " dias") + " para a " + (P + 2) + "ª fase" : "As três fases estão valendo" };
}
function o(L, M) {
var N = L * Math.PI / 180, O = M * Math.PI / 180, P = Math.cos(N), Q = Math.sin(N), R = Math.cos(O), S = Math.sin(O);
return [P, -Q * S, Q * R, 0, 0, R, S, 0, -Q, -P * S, P * R, 0, 0, 0, 0, 1];
}
var p = 80;
function q(L, M, N, O, P) { return [(N - 1.5 * L.A) * L.K, M + O * L.K, (P - L.B / 2) * L.K]; }
function r(L, M, N) {
var O, P, Q = 7, R, S, T;
L.lineWidth = 0.6; L.strokeStyle = "#5f9bdc";
for (O = -Q; O <= Q; O++) for (P = -Q; P < Q; P++) {
T = 0.30 * (1 - Math.sqrt(O * O + (P + 0.5) * (P + 0.5)) / Q); if (T <= 0.01) continue;
L.globalAlpha = T; L.beginPath();
R = M.projetar(N, [O * 0.5, -1, P * 0.5]); S = M.projetar(N, [O * 0.5, -1, (P + 1) * 0.5]); L.moveTo(R[0], R[1]); L.lineTo(S[0], S[1]);
R = M.projetar(N, [P * 0.5, -1, O * 0.5]); S = M.projetar(N, [(P + 1) * 0.5, -1, O * 0.5]); L.moveTo(R[0], R[1]); L.lineTo(S[0], S[1]); L.stroke();
}
L.globalAlpha = 1;
}
function s(L, M, N, O, P) {
var Q = M.MEDIDAS, R = Q.H / 5, S = 2 * Q.A, T = 3 * Q.A, U = R * O, V = R * (O + 1), W = M.FACES, X = null, Y = [["direita", [[T, U, 0], [T, U, Q.B], [T, V, Q.B], [T, V, 0]]]], Z, _, $;
if (O > 2) { Y.push(["frontal", [[S, U, Q.B], [T, U, Q.B], [T, V, Q.B], [S, V, Q.B]]], ["posterior", [[S, U, 0], [T, U, 0], [T, V, 0], [S, V, 0]]]); }
if (O === 4) Y.push(["superior", [[S, V, 0], [T, V, 0], [T, V, Q.B], [S, V, Q.B]]]);
for (Z = 0; Z < Y.length; Z++) {
if (M.frente(N, W[Y[Z][0]].n) <= 0.05) continue;
L.beginPath(); for (_ = 0; _ < 4; _++) { $ = M.projetar(N, q(Q, M.CHAO, Y[Z][1][_][0], Y[Z][1][_][1], Y[Z][1][_][2])); if (_) L.lineTo($[0], $[1]); else L.moveTo($[0], $[1]); }
L.closePath(); L.globalAlpha = 0.62 * P; L.fillStyle = b[O].cor; L.fill(); L.globalAlpha = P; L.strokeStyle = "#ffffff"; L.lineWidth = 1.3; L.stroke();
if (!Z) X = M.projetar(N, q(Q, M.CHAO, T, (U + V) / 2, 0));
}
L.globalAlpha = 1; return X || M.projetar(N, q(Q, M.CHAO, T, (U + V) / 2, Q.B / 2));
}
function t(L, M, N) { var O = document.createElement(L); if (M) O.className = M; if (N != null) O.innerHTML = N; return O; }
function u(L, M) {
M = M || {};
var N = a.BimCuboLogo, O = t("canvas", "bi-tela"), P = t("div", "bi-fase"), Q = t("div", "bi-abas"), R = t("button", "bi-denovo", "Ver de novo");
var S = 0, T = 0, U = null, V = 0, W = 0, X = 0, Y = -2, Z = null, _ = -1;
L.innerHTML = ""; L.setAttribute("role", "group"); L.setAttribute("aria-label", "As fases do BIM");
O.setAttribute("aria-hidden", "true"); R.type = "button"; R.setAttribute("data-bi", "denovo");
Q.setAttribute("role", "tablist"); Q.setAttribute("aria-label", "Fases do BIM, de 3D a 7D"); P.setAttribute("role", "tabpanel"); P.id = "bi-fase-texto";
b.forEach(function (ja, ka) { var la = t("button", "bi-aba", "<b>" + ja.sigla + "</b><span>" + ja.nome + "<i>" + (ja.ano ? (ka === 4 ? "a partir de " : "desde ") + ja.ano : "sem data") + "</i></span>"); la.type = "button"; la.style.setProperty("--bi-cor", ja.cor); la.setAttribute("role", "tab"); la.setAttribute("data-bi-fase", String(ka)); la.setAttribute("aria-controls", "bi-fase-texto"); Q.appendChild(la); });
L.appendChild(O); L.appendChild(P); L.appendChild(Q); L.appendChild(R);
function $(ja) {
if (ja === Y) return; Y = ja;
[].forEach.call(Q.children, function (la, ma) { la.setAttribute("aria-selected", ma === ja ? "true" : "false"); la.tabIndex = ma === Math.max(0, ja) ? 0 : -1; });
if (ja < 0) { P.innerHTML = ""; return; }
var ka = b[ja]; P.style.setProperty("--bi-cor", ka.cor);
P.innerHTML = '<div class="bi-f-tit"><b>' + ka.sigla + "</b><span>" + ka.nome + "</span></div><p class=\"bi-f-prazo\">" + ka.prazo + "</p><p>" + ka.oque + '</p><p class="bi-f-aqui"><strong>No NativBIM:</strong> ' + ka.aqui + "</p>";
}
function aa() { return (a.performance && a.performance.now) ? a.performance.now() : Date.now(); }
function ba() { var ja = l(T ? aa() - S : 0); if (U != null) { ja = l(m); ja.fase = U; ja.anima = false; } return ja; }
function ca() {
var ja = O.clientWidth, ka = O.clientHeight; if (!ja || !ka || !N) return null;
var la = (O.ownerDocument && O.ownerDocument.defaultView) || window, ma = Math.min(2, la.devicePixelRatio || 1), na = ba(), oa = ja <= 640;
if (O.width !== Math.round(ja * ma) || O.height !== Math.round(ka * ma)) { O.width = Math.round(ja * ma); O.height = Math.round(ka * ma); }
var pa = O.getContext("2d"); if (!pa) return null;
var qa = oa ? Math.min(ja * 0.27, ka * 0.25) : Math.min(ja * 0.17, (ka - 78) * 0.375), ra = qa / p, sa = oa ? ja / 2 : ja * (0.5 - 0.215 * na.abre), ta = oa ? ka * 0.27 : (ka - 78) * 0.485;
var ua = N.vista(o(18 + 17 * na.giro + V, 24 + W), sa / ra, ta / ra, p);
pa.setTransform(1, 0, 0, 1, 0, 0); pa.clearRect(0, 0, O.width, O.height); pa.setTransform(ma * ra, 0, 0, ma * ra, 0, 0);
r(pa, N, ua);
var va = N.lista(ua, { montagem: na.montagem, entrada: na.entrada, brilho: na.brilho, nomes: { frontal: "NATIVBIM", direita: "NATIVBIM", posterior: "NATIVBIM", esquerda: "NATIVBIM" } }); N.desenhar(pa, va, { escala: ma * ra });
if (na.fase >= 0) {
var wa = s(pa, N, ua, na.fase, 1);
N.desenhar(pa, va.filter(function (Ba) { return Ba.t === "texto" && Ba.cubo === na.fase; }), { escala: ma * ra });
if (!oa && Math.abs(V) < 60) { var xa = P.getBoundingClientRect(), ya = O.getBoundingClientRect(), za = (xa.left - ya.left - 12) / ra, Aa = (xa.top - ya.top + 22) / ra; pa.globalAlpha = 0.95; pa.strokeStyle = b[na.fase].cor; pa.lineWidth = 1.1; pa.beginPath(); pa.moveTo(wa[0], wa[1]); pa.lineTo(za - 14, Aa); pa.lineTo(za, Aa); pa.stroke(); pa.fillStyle = "#ffffff"; pa.beginPath(); pa.arc(wa[0], wa[1], 2.1, 0, 7); pa.fill(); }
}
pa.globalAlpha = 1; $(na.fase);
if (na.abre !== _) { _ = na.abre; L.style.setProperty("--bi-abre", String(na.abre)); L.classList.toggle("bi-aberto", na.abre >= 1); }
O._bi = { v: ua, k: ra, m: na };
return na;
}
function da() { X = 0; var ja = ca(); if (ja && ja.anima && L.offsetParent && !document.hidden) X = requestAnimationFrame(da); }
function ea() { if (!X) X = requestAnimationFrame(da); }
function fa(ja) { U = ja; T = 1; $(ja); ea(); }
function ga(ja) { if (ja || !T) { U = null; T = 1; S = aa(); V = W = 0; Y = -2; } ea(); }
function ha() { if (X) cancelAnimationFrame(X); X = 0; }
Q.addEventListener("click", function (ja) { var ka = ja.target.closest ? ja.target.closest("[data-bi-fase]") : null; if (ka) fa(+ka.getAttribute("data-bi-fase")); });
Q.addEventListener("keydown", function (ja) { var ka = ja.key === "ArrowRight" ? 1 : (ja.key === "ArrowLeft" ? -1 : 0), la; if (!ka) return; ja.preventDefault(); la = (Math.max(0, Y) + ka + 5) % 5; fa(la); Q.children[la].focus(); });
R.addEventListener("click", function () { ga(true); });
function ia(ja) { var ka = O._bi, la = O.getBoundingClientRect(), ma = ka && ka.m.montagem >= 1 ? N.faseEm(ka.v, (ja.clientX - la.left) / ka.k, (ja.clientY - la.top) / ka.k) : null; return ma ? N.FASES.indexOf(ma) : -1; }
O.addEventListener("pointerdown", function (ja) { if (ja.button) return; Z = { x: ja.clientX, y: ja.clientY, az: V, el: W, andou: false }; try { O.setPointerCapture(ja.pointerId); } catch (ka) {} });
O.addEventListener("pointermove", function (ja) {
if (!Z) { O.style.cursor = ia(ja) >= 0 ? "pointer" : "grab"; return; }
var ka = ja.clientX - Z.x, la = ja.clientY - Z.y; if (Math.abs(ka) + Math.abs(la) > 4) Z.andou = true;
if (Z.andou) { O.style.cursor = "grabbing"; V = Z.az - ka * 0.5; W = Math.max(-18, Math.min(50, Z.el + la * 0.35)); ea(); }
});
O.addEventListener("pointerup", function (ja) { var ka = Z, la; Z = null; if (ka && !ka.andou && (la = ia(ja)) >= 0) fa(la); });
O.addEventListener("pointercancel", function () { Z = null; });
if (a.ResizeObserver) { try { new a.ResizeObserver(function () { if (T) ea(); }).observe(O); } catch (ja) {} }
document.addEventListener("visibilitychange", function () { if (!document.hidden && L.offsetParent && T) ea(); });
return { tocar: ga, parar: ha, irPara: fa, estado: ba, pintar: ca };
}
function v(L) { return String(L == null ? "" : L).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function w(L, M, N) { return '<a href="' + v(L) + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + v(L) + '"' + (N ? ' class="' + N + '"' : "") + ">" + v(M) + "</a>"; }
function x(L, M) { return a.IconesBim ? a.IconesBim.get(L, M || 48) : ""; }
var y = [["projetos", "Projetos"], ["mundo", "BIM no mundo"], ["brasil", "O que a lei pede"], ["leituras", "Notícias e blog"], ["eventos", "Eventos"], ["casa", "Nossos sistemas"]];
function z() { return y.map(function (L) { return '<button type="button" class="bi-ir" data-bi-ir="' + L[0] + '">' + L[1] + "</button>"; }).join(""); }
function A(L) {
var M = n(L);
return '<p class="bi-pz-t">BIM obrigatório nas obras federais</p><p class="bi-conta">' + M.frase + "</p>" +
'<div class="bi-regua" aria-hidden="true"><i style="width:' + (M.parte * 100).toFixed(1) + '%"></i>' + c.map(function (N, O) { return '<b style="left:' + [0, 42.85, 100][O] + '%"' + (O <= M.atual ? ' class="bi-ja"' : "") + "><u>" + N.ano + "</u></b>"; }).join("") + "</div>" +
'<button type="button" class="bi-pz-bt" data-bi-ir="brasil">Ver o que a lei pede</button>';
}
function B() {
var L = g;
return '<section class="bi-dest"><div class="bi-dest-t"><b>' + L.numero + "</b><h3>" + L.texto + "</h3><p>" + L.resto + '</p><button type="button" class="bi-cta" data-bi-ir="projetos">Começar um projeto em BIM</button></div>' +
'<figure><button type="button" data-bi-print aria-label="Ampliar o recorte da matéria"><img src="' + L.img + '" alt="Recorte da matéria: ' + v(L.frase) + '." width="1018" height="318" loading="lazy"></button><figcaption>Fonte: ' + w(L.url, L.fonte) + "</figcaption></figure></section>";
}
function C(L, M) {
var N = n(L);
return '<div class="bi-sec bi-lei"><div class="bi-lei-cab"><div><h3>O que a lei pede, e desde quando</h3><p>O Decreto 10.306/2020 obriga os órgãos federais em três datas. O prazo da última está acabando: quem projeta, orça ou constrói para o governo precisa chegar em 2028 já trabalhando em BIM, com profissional que comprove experiência ou formação (art. 6º, § 2º).</p></div>' +
'<p class="bi-links">' + d.map(function (O) { return w(O.url, O.nome); }).join("") + "</p></div>" +
'<ol class="bi-marcos">' + c.map(function (O, P) {
return '<li class="' + (P <= N.atual ? "bi-ja" : "bi-vem") + '"><div class="bi-m-ano"><b>' + O.ano + "</b><span>" + (P <= N.atual ? "já vale" : N.frase.replace(/ para a.*$/, "").replace(/^Faltam? /, "em ")) + "</span></div><h4>" + (P + 1) + "ª fase: " + O.nome + "</h4><p>" + O.texto + "</p><dl>" +
O.pede.map(function (Q) { return "<dt>" + Q[0] + "</dt><dd>" + Q[1] + "</dd>"; }).join("") + "</dl></li>";
}).join("") + "</ol>" + '<p class="bi-nota">Vale para a administração pública federal, nos órgãos e nas obras que o decreto lista. Ele não trata da obra particular.</p></div>' +
(M && M.pesquisas && M.pesquisas.length ? '<div class="bi-numeros">' + M.pesquisas.map(function (O) { return '<div class="bi-num"><b>' + v(O.numero) + "</b><p>" + v(O.texto) + "</p>" + w(O.fonte.url, O.fonte.nome) + "</div>"; }).join("") + "</div>" : "");
}
function D(L, M, N, O) {
if (!O.length) return "";
return '<section class="bi-prat" data-bi-prat="' + L + '"><header><div><h3>' + M + "</h3>" + (N ? "<p>" + N + "</p>" : "") + '</div><span class="bi-setas"><button type="button" data-bi-anda="-1" aria-label="Voltar">‹</button><button type="button" data-bi-anda="1" aria-label="Avançar">›</button></span></header><div class="bi-trilho" tabindex="0" role="list" aria-label="' + M + '">' + O.join("") + "</div></section>";
}
function E(L, M) {
var N = a.BimRadar;
return D("noticias", "Notícias do BIM no Brasil", "De órgãos públicos e entidades do setor. Atualiza sozinho quando há internet.", (L.noticias || []).slice(0, 14).map(function (O) {
return '<a role="listitem" class="bi-card bi-c-not" href="' + v(O.url) + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + v(O.url) + '"><span class="bi-c-f">' + v(O.f) + "</span><b>" + v(O.t) + "</b>" + (O.resumo ? "<p>" + v(O.resumo) + "</p>" : "") + "<i>" + v(N && O.data ? N.porExtenso(O.data) : "") + "</i></a>";
})) +
D("blog", "Do nosso blog", "", e.map(function (O) { return '<a role="listitem" class="bi-card bi-c-blog" href="' + O.url + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + O.url + '"><img src="img/inicio/' + O.img + '" alt="" width="560" height="315" loading="lazy"><b>' + O.t + "</b><p>" + O.d + "</p></a>"; })) +
D("tendencias", "Para onde o BIM vai", "", (M.tendencias || []).map(function (O) { return '<div role="listitem" class="bi-card bi-c-tend"><b>' + v(O.nome) + "</b><p>" + v(O.texto) + "</p>" + (O.fonte && O.fonte.url ? w(O.fonte.url, O.fonte.nome) : "") + "</div>"; }));
}
var F = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
function G(L, M) {
var N = a.BimRadar, O = N ? N.proximos(L.eventos, M) : [];
return '<div class="bi-sec bi-ev"><h3>Próximos eventos de BIM</h3>' + (O.length ? '<ul class="bi-ev-l">' + O.slice(0, 10).map(function (P) {
var Q = P.inicio.split("-"); return '<li><span class="bi-ev-d"><b>' + +Q[2] + "</b>" + F[+Q[1] - 1] + (Q[0] !== String(M.getFullYear()) ? "<i>" + Q[0] + "</i>" : "") + "</span><div><b>" + v(P.nome) + "</b><p>" + v([N.periodo(P.inicio, P.fim), P.local, P.organizador].filter(function (R) { return R; }).join(" · ")) + "</p>" + w(P.url, "Página do evento") + "</div></li>"; }).join("") + "</ul>"
: '<p class="bi-nota">Nenhum evento com data publicada nas fontes que acompanhamos. Quando uma delas marcar, ele aparece aqui.</p>') + "</div>";
}
function H() {
return '<div class="bi-meta"><div class="bi-meta-t"><h3>Nossa meta</h3><p>Fazer do NativBIM o sistema de modelagem BIM mais completo do Brasil, pronto para todas as diretrizes que passam a ser obrigatórias.</p><span>Feito no Brasil, com norma, base de preço e prancha daqui.</span></div><div class="bi-casa">' +
f.map(function (L) { return '<a class="bi-casa-c" style="--bi-cor:' + L.cor + '" href="' + L.url + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + L.url + '"><b>' + L.nome + "</b><p>" + L.d + "</p><i>" + L.vai + "</i></a>"; }).join("") + "</div></div>";
}
function I() { return '<section class="bi-sec bi-novo-s"><h3>Novo no NativBIM</h3><ul class="bi-novo">' + h.map(function (L) { return '<li><i>' + x(L.ic, 40) + "</i><div><b>" + L.t + "</b><span>" + L.d + "</span></div></li>"; }).join("") + "</ul></section>"; }
function J(L, M) {
var N = a.BimMundoDados || {}, O = a.BimRadar, P = { noticias: [], eventos: [] }, Q = new Date();
function R(U) { P = U; M.leituras.innerHTML = E(P, N); M.eventos.innerHTML = G(P, Q); }
R(O ? O.carregar({ noticias: N.noticias || [], eventos: N.eventos || [] }, R) : P);
M.brasil.innerHTML = C(Q, N); M.casa.innerHTML = H(); M.novo.innerHTML = I(); M.destaque.innerHTML = B(); M.prazo.innerHTML = A(Q); M.nav.innerHTML = z();
var S = null;
if (a.BimMundo && a.BimMundoGeo && N.paises) { try { S = a.BimMundo.globo(M.mundo, N, a.BimMundoGeo); } catch (U) { S = null; } }
if (!S) M.mundo.style.display = "none";
function T(U) {
var V = null, W = null;
P.noticias.forEach(function (X) { if (X.url === U && X.corpo && X.corpo.length) V = X; });
(N.leis || []).forEach(function (X) { if (X.url === U) W = X; });
if (V) return { titulo: V.t, fonte: V.f + (V.data && O ? ", " + O.porExtenso(V.data) : ""), url: U, corpo: V.corpo, licenca: V.licenca || "Texto de " + V.f + "." };
if (W) return { titulo: W.titulo, fonte: W.fonte, url: U, corpo: W.corpo, licenca: W.licenca };
return O && O.embute(U) ? { titulo: "Página de " + O.hostDe(U), fonte: O.hostDe(U), url: U } : null;
}
L.addEventListener("click", function (U) {
var V = function (Z) { var _ = U.target.closest ? U.target.closest(Z) : null; return _ && L.contains(_) ? _ : null; }, W, X, Y;
if ((W = V("[data-bi-ir]"))) { X = L.querySelector('[data-bi-parte="' + W.getAttribute("data-bi-ir") + '"]'); if (X) L.scrollTo({ top: L.scrollTop + X.getBoundingClientRect().top - L.getBoundingClientRect().top - 62, behavior: "smooth" }); return; }
if ((W = V("[data-bi-anda]"))) { X = W.closest(".bi-prat").querySelector(".bi-trilho"); X.scrollBy({ left: +W.getAttribute("data-bi-anda") * X.clientWidth * 0.85, behavior: "smooth" }); return; }
if (V("[data-bi-print]") && O) { O.ler(L, { titulo: g.titulo, fonte: g.fonte, url: g.url, html: '<p><img src="' + g.img + '" alt="' + v(g.frase) + '"></p><p>O trecho marcado: “' + v(g.frase) + '”.</p>', licenca: "Recorte da página da Plataforma BIM BR, com o destaque em amarelo feito por nós." }); return; }
if ((W = V("[data-bi-abre]")) && O && !U.ctrlKey && !U.metaKey && !U.shiftKey && (Y = T(W.getAttribute("data-bi-abre")))) { U.preventDefault(); O.ler(L, Y); }
});
return { globo: S, radar: R, conteudo: T };
}
var K = { FASES: b, MARCOS: c, LEIS: d, NOVO: h, TEMPO: i, PRONTO: m, momento: l, andamento: n, matriz: o, palco: u, DESTAQUE: g, htmlDestaque: B, BLOG: e, CASA: f, PARTES: y, htmlNav: z, htmlPrazo: A, htmlBrasil: C, htmlLeituras: E, htmlEventos: G, htmlCasa: H, htmlNovo: I, ligar: J };
a.BimInicio = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
