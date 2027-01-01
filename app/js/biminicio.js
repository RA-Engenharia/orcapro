/*RA:6b3f9d0d822fa4fa05cec650b9c25d62:b0ba04c9ff889949e33b71380305dcac*/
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
var i = { chega: 950, espera: 850, monta: 3400, brilho: 620, volta: 7000, abre: 700, fase: 4800, repouso: 14000, solta: 500 };
function j(L) { return L < 0 ? 0 : (L > 1 ? 1 : L); }
function k(L) { L = j(L); return L * L * (3 - 2 * L); }
function l(L) {
var M = i, N = M.chega + M.espera, O = N + M.monta, P = O + M.volta, Q = P + M.abre, R = Q + M.fase * b.length, S, T;
var U = { entrada: j(L / M.chega), montagem: j((L - N) / M.monta), brilho: j((L - O + 0.06 * M.monta) / (0.06 * M.monta + M.brilho)), abre: k((L - P) / M.abre), giro: k((L - N) / (M.monta + 300)), fase: -1, acesa: -1, volta: -1, az: 0, falta: 0, anima: true };
if (U.brilho >= 1) U.brilho = 0;
function V(W) { var X = k(W); U.volta = W; U.az = 360 * X; return Math.min(b.length - 1, Math.floor(X * b.length)); }
if (L >= O && L < P) U.acesa = V((L - O) / M.volta);
if (L >= Q && L < R) { S = Math.floor((L - Q) / M.fase); U.fase = U.acesa = S; U.az = 8 * Math.sin(Math.PI * (L - Q) / M.fase); }
if (L >= R) {
T = (L - R) % (M.repouso + M.volta);
if (T < M.repouso) { U.fase = U.acesa = 0; U.anima = false; U.falta = M.repouso - T; } else U.fase = U.acesa = V((T - M.repouso) / M.volta);
}
return U;
}
var m = i.chega + i.espera + i.monta + i.volta + i.abre + i.fase * 5 + 1;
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
function s(L, M, N) {
var O = L.MEDIDAS, P = O.H / 5;
return L.projetar(M, q(O, L.CHAO, 3 * O.A, P * (N + 0.5), L.frente(M, L.FACES.direita.n) > 0.05 ? 0 : O.B / 2));
}
function t(L, M, N) { var O = document.createElement(L); if (M) O.className = M; if (N != null) O.innerHTML = N; return O; }
function u(L, M) {
M = M || {};
var N = a.BimCuboLogo, O = t("canvas", "bi-tela"), P = t("div", "bi-fase"), Q = t("div", "bi-abas"), R = t("button", "bi-denovo", "Ver de novo");
var S = 0, T = 0, U = null, V = 0, W = 0, X = 0, Y = -2, Z = null, _ = -1, $ = 0, aa = false, ba = 0, ca = 0;
L.innerHTML = ""; L.setAttribute("role", "group"); L.setAttribute("aria-label", "As fases do BIM");
O.setAttribute("aria-hidden", "true"); R.type = "button"; R.setAttribute("data-bi", "denovo");
Q.setAttribute("role", "tablist"); Q.setAttribute("aria-label", "Fases do BIM, de 3D a 7D"); P.setAttribute("role", "tabpanel"); P.id = "bi-fase-texto";
b.forEach(function (ra, sa) { var ta = t("button", "bi-aba", "<b>" + ra.sigla + "</b><span>" + ra.nome + "<i>" + (ra.ano ? (sa === 4 ? "a partir de " : "desde ") + ra.ano : "sem data") + "</i></span>"); ta.type = "button"; ta.style.setProperty("--bi-cor", ra.cor); ta.setAttribute("role", "tab"); ta.setAttribute("data-bi-fase", String(sa)); ta.setAttribute("aria-controls", "bi-fase-texto"); Q.appendChild(ta); });
L.appendChild(O); L.appendChild(P); L.appendChild(Q); L.appendChild(R);
function da(ra) {
if (ra === Y) return; Y = ra;
[].forEach.call(Q.children, function (ta, ua) { ta.setAttribute("aria-selected", ua === ra ? "true" : "false"); ta.tabIndex = ua === Math.max(0, ra) ? 0 : -1; });
if (ra < 0) { P.innerHTML = ""; return; }
var sa = b[ra]; P.style.setProperty("--bi-cor", sa.cor);
P.innerHTML = '<div class="bi-f-tit"><b>' + sa.sigla + "</b><span>" + sa.nome + "</span></div><p class=\"bi-f-prazo\">" + sa.prazo + "</p><p>" + sa.oque + '</p><p class="bi-f-aqui"><strong>No NativBIM:</strong> ' + sa.aqui + "</p>";
}
function ea() { return (a.performance && a.performance.now) ? a.performance.now() : Date.now(); }
function fa() { var ra = l(T ? ea() - S : 0); if (U != null) { ra = l(m); ra.fase = ra.acesa = U; var sa = (ea() - ca) / i.solta; ra.az = ba * (1 - k(sa)); ra.anima = sa < 1; ra.falta = 0; } return ra; }
function ga(ra) { return ((ra + 180) % 360 + 360) % 360 - 180; }
function ha() {
var ra = O.clientWidth, sa = O.clientHeight; if (!ra || !sa || !N) return null;
var ta = (O.ownerDocument && O.ownerDocument.defaultView) || window, ua = Math.min(2, ta.devicePixelRatio || 1), va = fa(), wa = ra <= 640;
if (O.width !== Math.round(ra * ua) || O.height !== Math.round(sa * ua)) { O.width = Math.round(ra * ua); O.height = Math.round(sa * ua); }
var xa = O.getContext("2d"); if (!xa) return null;
var ya = wa ? Math.min(ra * 0.27, sa * 0.25) : Math.min(ra * 0.17, (sa - 78) * 0.375), za = ya / p, Aa = wa ? ra / 2 : ra * (0.5 - 0.215 * va.abre), Ba = wa ? sa * 0.27 : (sa - 78) * 0.485;
var Ca = N.vista(o(18 + 17 * va.giro + V + va.az, 24 + W), Aa / za, Ba / za, p);
xa.setTransform(1, 0, 0, 1, 0, 0); xa.clearRect(0, 0, O.width, O.height); xa.setTransform(ua * za, 0, 0, ua * za, 0, 0);
r(xa, N, Ca);
var Da = N.lista(Ca, { montagem: va.montagem, entrada: va.entrada, brilho: va.brilho, acesa: va.acesa >= 0 ? { i: va.acesa, cor: b[va.acesa].cor } : null, nomes: { frontal: "NATIVBIM", direita: "NATIVBIM", posterior: "NATIVBIM", esquerda: "NATIVBIM" } }); N.desenhar(xa, Da, { escala: ua * za });
if (va.fase >= 0) {
var Ea = s(N, Ca, va.fase);
if (!wa && va.volta < 0 && Math.abs(ga(V + va.az)) < 60) { var Fa = P.getBoundingClientRect(), Ga = O.getBoundingClientRect(), Ha = (Fa.left - Ga.left - 12) / za, Ia = (Fa.top - Ga.top + 22) / za; xa.globalAlpha = 0.95; xa.strokeStyle = b[va.fase].cor; xa.lineWidth = 1.1; xa.beginPath(); xa.moveTo(Ea[0], Ea[1]); xa.lineTo(Ha - 14, Ia); xa.lineTo(Ha, Ia); xa.stroke(); xa.fillStyle = "#ffffff"; xa.beginPath(); xa.arc(Ea[0], Ea[1], 2.1, 0, 7); xa.fill(); }
}
xa.globalAlpha = 1; da(va.fase);
if (va.abre !== _) { _ = va.abre; L.style.setProperty("--bi-abre", String(va.abre)); L.classList.toggle("bi-aberto", va.abre >= 1); }
O._bi = { v: Ca, k: za, m: va };
return va;
}
function ia() {
X = 0; var ra = ha(); if (!ra || !L.offsetParent || document.hidden) return;
if (ra.anima) X = requestAnimationFrame(ia); else if (ra.falta && !$) $ = setTimeout(la, ra.falta + 20);
}
function ja() { if ($) clearTimeout($); $ = 0; }
function ka() { ja(); if (U == null && T && ea() - S > m) S = ea() - m; }
function la() { $ = 0; if (!L.offsetParent || document.hidden) return; if (aa || Z || Q.contains(document.activeElement)) ka(); ma(); }
function ma() { if (!X) X = requestAnimationFrame(ia); }
function na(ra) { var sa = fa(); ba = ga(sa.az); ca = ea(); ja(); U = ra; T = 1; da(ra); ma(); }
function oa(ra) { if (ra || !T) { U = null; T = 1; S = ea(); V = W = 0; Y = -2; ja(); } else ka(); ma(); }
function pa() { if (X) cancelAnimationFrame(X); X = 0; ja(); }
Q.addEventListener("click", function (ra) { var sa = ra.target.closest ? ra.target.closest("[data-bi-fase]") : null; if (sa) na(+sa.getAttribute("data-bi-fase")); });
Q.addEventListener("keydown", function (ra) { var sa = ra.key === "ArrowRight" ? 1 : (ra.key === "ArrowLeft" ? -1 : 0), ta; if (!sa) return; ra.preventDefault(); ta = (Math.max(0, Y) + sa + 5) % 5; na(ta); Q.children[ta].focus(); });
R.addEventListener("click", function () { oa(true); });
L.addEventListener("pointerenter", function () { aa = true; }); L.addEventListener("pointerleave", function () { aa = false; });
function qa(ra) { var sa = O._bi, ta = O.getBoundingClientRect(), ua = sa && sa.m.montagem >= 1 ? N.faseEm(sa.v, (ra.clientX - ta.left) / sa.k, (ra.clientY - ta.top) / sa.k) : null; return ua ? N.FASES.indexOf(ua) : -1; }
O.addEventListener("pointerdown", function (ra) { if (ra.button) return; Z = { x: ra.clientX, y: ra.clientY, az: V, el: W, andou: false }; try { O.setPointerCapture(ra.pointerId); } catch (sa) {} });
O.addEventListener("pointermove", function (ra) {
if (!Z) { O.style.cursor = qa(ra) >= 0 ? "pointer" : "grab"; return; }
var sa = ra.clientX - Z.x, ta = ra.clientY - Z.y; if (Math.abs(sa) + Math.abs(ta) > 4) Z.andou = true;
if (Z.andou) { O.style.cursor = "grabbing"; V = Z.az - sa * 0.5; W = Math.max(-18, Math.min(50, Z.el + ta * 0.35)); ma(); }
});
O.addEventListener("pointerup", function (ra) { var sa = Z, ta; Z = null; if (sa && !sa.andou && (ta = qa(ra)) >= 0) na(ta); });
O.addEventListener("pointercancel", function () { Z = null; });
if (a.ResizeObserver) { try { new a.ResizeObserver(function () { if (T) ma(); }).observe(O); } catch (ra) {} }
document.addEventListener("visibilitychange", function () { if (!document.hidden && L.offsetParent && T) { ka(); ma(); } });
return { tocar: oa, parar: pa, irPara: na, estado: fa, pintar: ha };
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
