/*RA:c1794096c6718520860107ac22bc7ae2:948e0cee588bfc822caffb1fc4b9d32b*/
(function (a) {
"use strict";
var b = a.document;
function c(Sc) {
var Tc = Sc.indexOf(",") > -1, Uc = (Sc.match(/\./g) || []).length, Vc;
if (Tc && Uc) return Sc.lastIndexOf(",") > Sc.lastIndexOf(".") ? Sc.replace(/\./g, "").replace(",", ".") : Sc.replace(/,/g, "");
if (Tc) return (Sc.match(/,/g) || []).length > 1 ? Sc.replace(/,/g, "") : Sc.replace(",", ".");
if (Uc > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(Sc)) return Sc.replace(/\./g, "");
Vc = Sc.lastIndexOf("."); return Sc.slice(0, Vc).replace(/\./g, "") + "." + Sc.slice(Vc + 1);
}
if (Uc === 1 && /^-?\d{1,3}\.\d{3}$/.test(Sc) && !/^-?0\./.test(Sc)) return Sc.replace(/\./g, "");
return Sc;
}
function d(Sc, Tc) { if (typeof Sc === "number") return isFinite(Sc) ? Sc : Tc; if (Sc == null || Sc === "") return Tc; var Uc = Number(c(String(Sc).replace(/\s/g, ""))); return isFinite(Uc) ? Uc : Tc; }
function e(Sc) { return String(Sc == null ? "" : Sc).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(Sc) { return Array.isArray(Sc) ? Sc : []; }
function g(Sc, Tc, Uc) { return Math.min(Uc, Math.max(Tc, Sc)); }
function h(Sc) { return JSON.parse(JSON.stringify(Sc)); }
function i(Sc, Tc) {
if (Sc == null || !isFinite(Sc)) return "—";
Tc = Tc == null ? 2 : Tc;
var Uc = Math.abs(Sc).toFixed(Tc).split("."), Vc = Uc[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Sc < 0 && Number(Uc.join(".")) !== 0 ? "−" : "") + Vc + (Tc ? "," + Uc[1] : "");
}
function j(Sc) { if (Sc == null || Sc === "" || !isFinite(Sc)) return ""; return String(Math.round(Sc * 1000) / 1000).replace(".", ","); }
function k(Sc) { return i(Sc * 100, 0) + " %"; }
function l(Sc, Tc) {
if (Tc == null || typeof Tc !== "object" || Array.isArray(Tc)) return Tc === undefined ? Sc : Tc;
var Uc = {}; Object.keys(Sc || {}).forEach(function (Vc) { Uc[Vc] = Sc[Vc]; });
Object.keys(Tc).forEach(function (Vc) { Uc[Vc] = (Sc && Sc[Vc] && typeof Sc[Vc] === "object" && !Array.isArray(Sc[Vc])) ? l(Sc[Vc], Tc[Vc]) : Tc[Vc]; });
return Uc;
}
function m(Sc, Tc) { var Uc = Tc.split("."); for (var Vc = 0; Vc < Uc.length; Vc++) { if (Sc == null) return undefined; Sc = Sc[Uc[Vc]]; } return Sc; }
function n(Sc, Tc, Uc) { var Vc = Tc.split("."), Wc = Sc; for (var Xc = 0; Xc < Vc.length - 1; Xc++) { if (Wc[Vc[Xc]] == null || typeof Wc[Vc[Xc]] !== "object") Wc[Vc[Xc]] = /^\d+$/.test(Vc[Xc + 1]) ? [] : {}; Wc = Wc[Vc[Xc]]; } Wc[Vc[Vc.length - 1]] = Uc; }
function o(Sc, Tc, Uc) { try { if (a.UI && UI.toast) UI.toast(Sc, Tc || "ok", Uc || 6000); } catch (Vc) {} }
function p(Sc) { try { if (a.BimShell && BimShell.status) BimShell.status(Sc); } catch (Tc) {} }
function q() { return a.Gestao; }
function r() { var Sc = q(); return String((Sc && Sc._bimSel) || "geral"); }
function s() { var Sc = q(), Tc = null; try { if (Sc && Sc._bimSel && a.Store && a.Auth) Tc = Store.obter(Auth.empresaId(), "obras", Sc._bimSel); } catch (Uc) {} return Tc; }
function t(Sc, Tc) { try { if (a.Icones && Icones.get) return Icones.get(Sc, Tc || 16) || ""; } catch (Uc) {} return ""; }
function u() { return a.AcoFechamentos; }
function v() { return a.AcoVento; }
function w() { return a.AcoIsopletas; }
function x() { return a.PerfisAco; }
function y() { return a.AcoMateriais; }
var z = [
{ n: 1, id: "local", titulo: "Local e vento", sub: "Endereço → V0, topografia, terreno, uso" },
{ n: 2, id: "geometria", titulo: "Geometria", sub: "Vão, comprimento, pé-direito, telhado" },
{ n: 3, id: "fechamentos", titulo: "Fechamentos", sub: "As quatro faces e os portões" },
{ n: 4, id: "cobertura", titulo: "Cobertura", sub: "Telha, cores, instalações" },
{ n: 5, id: "perfis", titulo: "Perfis e aços", sub: "Automático ou escolhidos" },
{ n: 6, id: "revisao", titulo: "Revisão e cálculo", sub: "Conferir e calcular" }
];
var A = [
{ id: "frente", nome: "Frente", desc: "oitão da frente" }, { id: "fundo", nome: "Fundo", desc: "oitão do fundo" },
{ id: "esquerda", nome: "Lateral esquerda", desc: "parede ao longo do comprimento" }, { id: "direita", nome: "Lateral direita", desc: "parede ao longo do comprimento" }
];
var B = [
{ id: "aberto", nome: "Aberta", desc: "Sem parede: só os pilares", dica: null },
{ id: "telha", nome: "Telha metálica", desc: "Telha nas travessas, de cima a baixo", dica: "telha-trapezoidal" },
{ id: "alvenaria", nome: "Alvenaria", desc: "Bloco em toda a altura", dica: "fechamento-alvenaria" },
{ id: "misto", nome: "Misto", desc: "Alvenaria até h + telha acima", dica: "fechamento-misto" },
{ id: "premoldado", nome: "Pré-moldado", desc: "Painel de concreto", dica: "pre-moldado" }
];
var C = [
{ id: "vedacao-ceramico", nome: "Bloco cerâmico de vedação" },
{ id: "vedacao-concreto", nome: "Bloco de concreto de vedação" },
{ id: "estrutural-concreto", nome: "Bloco de concreto estrutural" }
];
var D = [
{ id: "plano", nome: "Plano", desc: "Terreno plano ou pouco acidentado — S1 = 1,0" },
{ id: "talude", nome: "Talude", desc: "No alto de um talude — S1 pela inclinação e altura" },
{ id: "morro", nome: "Morro", desc: "No alto de um morro — S1 pela inclinação e altura" },
{ id: "vale", nome: "Vale", desc: "Vale profundo, protegido — S1 = 0,9" }
];
var E = [
{ id: "I", nome: "Categoria I", desc: "Mar calmo, lagos, rios, pântanos sem vegetação" },
{ id: "II", nome: "Categoria II", desc: "Campo aberto em nível, poucos obstáculos isolados (até 1 m)" },
{ id: "III", nome: "Categoria III", desc: "Plano ou ondulado com sebes, muros e casas esparsas (3 m)" },
{ id: "IV", nome: "Categoria IV", desc: "Muitos obstáculos próximos: bairro, zona industrial ou mata (10 m)" },
{ id: "V", nome: "Categoria V", desc: "Centro de grande cidade, prédios altos e próximos (25 m ou mais)" }
];
var F = [
{ g: 20233, s3: 1.00, curto: "Moradia, comércio, indústria", desc: "residências, hotéis, comércio e indústrias" }
];
var G = [
{ id: "GERDAU", nome: "Laminado W — Gerdau", desc: "Perfil I de abas paralelas: o mais usado em galpões, pronto no estoque.", viga: "GERDAU", pilar: "GERDAU", filtro: /^W /, dica: "secao-w" },
{ id: "AM-W", nome: "Laminado — ArcelorMittal", desc: "Perfis I e H laminados da ArcelorMittal Brasil.", viga: "AM-W", pilar: "AM-W", dica: "secao-w" },
{ id: "VS", nome: "Soldado VS e CVS", desc: "Chapas soldadas (NBR 5884): altura livre para vãos grandes.", viga: "VS", pilar: "CVS", dica: "secao-soldado" }
];
var H = [
{ id: "auto", nome: "Automático", desc: "O sistema decide (X de barra redonda nos vãos extremos)", dica: "contraventamento-cobertura" },
{ id: "X-barra", nome: "X de barra redonda", desc: "Só tração, o mais leve", dica: "contraventamento-parede" },
{ id: "X-cantoneira", nome: "X de cantoneira", desc: "Mais rígido, mais pesado", dica: "contraventamento-parede" },
{ id: "portico", nome: "Pórtico de travamento", desc: "Libera o vão para portão", dica: "portico-alma-cheia" },
{ id: "nenhum", nome: "Nenhum", desc: "O sistema avisa e propõe a solução", dica: null }
];
var I = [
{ id: "auto", nome: "Automático", desc: "Só onde a mesa de baixo fica comprimida" },
{ id: "sempre", nome: "Em todas", desc: "Em toda terça/travessa da região" },
{ id: "nunca", nome: "Nunca", desc: "A barra trabalha destravada" }
];
var J = { pilar: "Pilares dos pórticos", viga: "Vigas de cobertura", tapamento: "Colunas de tapamento", contravento: "Contraventamento" };
function K(Sc, Tc) { return { tipo: Sc, bloco: "vedacao-concreto", paredeId: "", alturaAlvenaria: 3, premoldadoId: "", telhaId: "", portoes: Tc || [] }; }
var L = {
v: 1, modelo: "fechado-15x30",
local: { texto: "", lat: null, lon: null, fonte: "", endereco: "", v0Manual: null, usarV0: false },
vento: { s1: { tipo: "plano", theta: 10, d: 20 }, categoria: "III", grupoS3: 20233 },
geometria: { vao: 15, comprimento: 30, espacamento: 6, peDireito: 6, inclinacaoPct: 10, aguas: 2, base: "engastada" },
fechamentos: { frente: K("telha", [{ largura: 4, altura: 4.5, dominante: true }]), fundo: K("telha"), esquerda: K("telha"), direita: K("telha") },
cobertura: { telhaId: "isoeste-standard-tp40-0,50", extra: 0.10, empocamento: false, filtro: "" },
perfis: { modo: "auto", familia: "GERDAU", pilar: "", viga: "", tapamento: "", partida: {} },
acos: { perfil: "ASTM A572 Gr.50", frio: "NBR 6650 CF-26", barra: "ASTM A36" },
fundacao: { fck: "", A2_A1: 1 },
contraventamento: "auto", maoFrancesa: "auto"
};
function M(Sc, Tc, Uc, Vc, Wc, Xc, Yc) { return { id: Sc, nome: Tc, desc: Uc, tags: Vc, geometria: Wc, fechamentos: Xc, extra: Yc || {} }; }
var N = [
M("aberto-12x24", "Cobertura aberta 12 × 24 m", "Pátio coberto, estacionamento ou área de carga: a cobertura sobre pórticos, sem paredes.", ["aberto", "duas águas"],
{ vao: 12, comprimento: 24, espacamento: 6, peDireito: 5, inclinacaoPct: 10, aguas: 2, base: "rotulada" },
{ frente: K("aberto"), fundo: K("aberto"), esquerda: K("aberto"), direita: K("aberto") }),
M("fechado-15x30", "Galpão fechado 15 × 30 m", "O galpão mais comum: telha trapezoidal na cobertura e nas quatro faces, portão de 4 × 4,5 m na frente e bases engastadas.", ["telha", "portão"],
{ vao: 15, comprimento: 30, espacamento: 6, peDireito: 6, inclinacaoPct: 10, aguas: 2, base: "engastada" },
{ frente: K("telha", [{ largura: 4, altura: 4.5, dominante: true }]), fundo: K("telha"), esquerda: K("telha"), direita: K("telha") }),
M("misto-20x40", "Galpão 20 × 40 m — alvenaria + telha", "Comércio e indústria leve: bloco de concreto até 3 m e telha acima, portão de 5 × 5 m na frente, bases engastadas.", ["misto", "bloco"],
{ vao: 20, comprimento: 40, espacamento: 6, peDireito: 7, inclinacaoPct: 10, aguas: 2, base: "engastada" },
{ frente: K("misto", [{ largura: 5, altura: 5, dominante: true }]), fundo: K("misto"), esquerda: K("misto"), direita: K("misto") }),
M("logistico-30x60", "Centro logístico 30 × 60 m", "Pé-direito de 10 m para porta-paletes, pórticos a cada 6 m, base engastada, 3 docas na lateral e portão de 6 × 6 m.", ["logística", "docas"],
{ vao: 30, comprimento: 60, espacamento: 6, peDireito: 10, inclinacaoPct: 8, aguas: 2, base: "engastada" },
{ frente: K("telha", [{ largura: 6, altura: 6, dominante: true }]), fundo: K("telha"),
esquerda: K("telha", [9, 27, 45].map(function (Sc) { return { largura: 3, altura: 3.5, posicao: Sc, dominante: true }; })), direita: K("telha") },
{ contraventamento: "X-cantoneira",
cvMotivo: "com barra redonda o cálculo chega a Ø 25 mm e a chapa de apoio da porca não passa nem com 50 mm; em cantoneira o contraventamento fecha" }),
M("uma-agua-10x20", "Cobertura de uma água 10 × 20 m", "Telheiro ou garagem de máquinas: uma água com 10 % de caimento, aberta nos quatro lados, bases engastadas.", ["uma água", "aberto"],
{ vao: 10, comprimento: 20, espacamento: 5, peDireito: 4, inclinacaoPct: 10, aguas: 1, base: "engastada" },
{ frente: K("aberto"), fundo: K("aberto"), esquerda: K("aberto"), direita: K("aberto") }),
M("oficina-18x36", "Oficina 18 × 36 m em bloco", "Paredes de bloco de concreto estrutural em toda a altura; o aço leva a cobertura. Portão de 5 × 4,5 m.", ["alvenaria", "oficina"],
{ vao: 18, comprimento: 36, espacamento: 6, peDireito: 6, inclinacaoPct: 10, aguas: 2, base: "engastada" },
{ frente: (function () { var Sc = K("alvenaria", [{ largura: 5, altura: 4.5, dominante: true }]); Sc.bloco = "estrutural-concreto"; return Sc; })(),
fundo: (function () { var Sc = K("alvenaria"); Sc.bloco = "estrutural-concreto"; return Sc; })(),
esquerda: (function () { var Sc = K("alvenaria"); Sc.bloco = "estrutural-concreto"; return Sc; })(),
direita: (function () { var Sc = K("alvenaria"); Sc.bloco = "estrutural-concreto"; return Sc; })() })
];
function O() { return "orcapro:metal:calc:" + r(); }
function P() {
var Sc = null;
try { Sc = JSON.parse(a.localStorage.getItem(O()) || "null"); } catch (Tc) { Sc = null; }
return Sc && Sc.estado ? Sc : null;
}
var Q = null;
function R(Sc) {
clearTimeout(Q);
function Tc() {
try {
var Uc = Ia.r, Vc = Uc && Uc.ok ? { aprovado: !!Uc.aprovado, peso: Uc.peso, taxa: Uc.taxa, falhas: Uc.falhas, perfis: T(Uc), data: new Date().toISOString() } : (Ia.salvo && Ia.salvo.ultimo) || null;
var Wc = { v: 1, estado: Ia.est, atualizado: new Date().toISOString(), ultimo: Vc };
a.localStorage.setItem(O(), JSON.stringify(Wc));
Ia.salvo = Wc; Ia.salvoEm = Date.now();
var Xc = b && b.querySelector("[data-mc='salvo']"); if (Xc) Xc.innerHTML = t("check", 13) + " Salvo na obra";
} catch (Zc) { var Yc = b && b.querySelector("[data-mc='salvo']"); if (Yc) Yc.textContent = "Não gravou no navegador (" + (Zc && Zc.name || "erro") + ")"; }
}
if (Sc) Tc(); else Q = setTimeout(Tc, 350);
}
function S() {
var Sc = h(L), Tc = s();
if (Tc && Tc.local) Sc.local.texto = String(Tc.local).slice(0, 160);
return Sc;
}
function T(Sc) { var Tc = (Sc && Sc.grupos) || {}, Uc = {}; Object.keys(Tc).forEach(function (Vc) { Uc[Vc] = Tc[Vc].perfil; }); return Uc; }
function U(Sc) {
var Tc = x(), Uc = G.filter(function (Zc) { return Zc.id === Sc.perfis.familia; })[0] || G[0];
if (!Tc) return {};
var Vc = Math.max(310, d(Sc.geometria.vao, 15) * 1000 / 50);
function Wc(Zc, _c, $c) {
var ad = Tc.listar(Zc).map(function (cd) { return Tc.obter(cd); }).filter(function (cd) { return cd && cd.massa > 0 && (!$c || $c.test(cd.nome)) && (cd.forma === "I"); });
var bd = ad.filter(function (cd) { return cd.d >= _c; });
if (!bd.length) { ad.sort(function (cd, dd) { return dd.d - cd.d || cd.massa - dd.massa; }); return ad[0] ? ad[0].nome : null; }
bd.sort(function (cd, dd) { return cd.massa - dd.massa; });
return bd[0].nome;
}
var Xc = { viga: Wc(Uc.viga, Vc, Uc.filtro), pilar: Wc(Uc.pilar, Vc, Uc.filtro), tapamento: Wc("GERDAU", 200, /^W /) };
var Yc = Sc.perfis.partida || {};
Object.keys(Yc).forEach(function (Zc) { if (Yc[Zc]) Xc[Zc] = Yc[Zc]; });
return Xc;
}
function V(Sc) {
if (Sc.perfis.modo === "manual") return { pilar: Sc.perfis.pilar || U(Sc).pilar, viga: Sc.perfis.viga || U(Sc).viga, tapamento: Sc.perfis.tapamento || U(Sc).tapamento };
return U(Sc);
}
function W(Sc) {
var Tc = u(); if (!Tc) return null;
if (Sc.tipo === "premoldado") return Tc.obter(Sc.premoldadoId || Tc.PADRAO_PAREDE.premoldado);
if (Sc.tipo === "alvenaria" || Sc.tipo === "misto") return Tc.obter(Sc.paredeId || Tc.PADRAO_PAREDE[Sc.bloco] || Tc.PADRAO_PAREDE["vedacao-concreto"]);
return null;
}
function X(Sc, Tc) { var Uc = u(); return Uc ? Uc.obter(Tc.telhaId || Sc.cobertura.telhaId) : null; }
function Y(Sc) { return A.every(function (Tc) { return (Sc.fechamentos[Tc.id] || {}).tipo === "aberto"; }); }
var Z = { k: null, r: null };
function _(Sc) {
var Tc = Sc.local, Uc = Sc.vento, Vc = isFinite(d(Tc.lat, NaN)) && isFinite(d(Tc.lon, NaN));
var Wc = { categoria: Uc.categoria || "III", grupoS3: d(Uc.grupoS3, 2), s1: Uc.s1.tipo === "talude" || Uc.s1.tipo === "morro" ? { tipo: Uc.s1.tipo, theta: d(Uc.s1.theta, 10), d: d(Uc.s1.d, 20) } : { tipo: Uc.s1.tipo || "plano" }, endereco: Tc.endereco || Tc.texto || "" };
if (Vc) { Wc.lat = d(Tc.lat); Wc.lon = d(Tc.lon); }
if (Tc.usarV0 && d(Tc.v0Manual, 0) > 0) Wc.v0 = d(Tc.v0Manual);
return (Vc || Wc.v0) ? Wc : null;
}
function $(Sc) {
var Tc = a.AcoCalcWorker, Uc = _(Sc);
if (!Uc || !Tc || !v()) return null;
var Vc = { geometria: Sc.geometria, fechamentos: ba(Sc), vento: Uc };
var Wc = JSON.stringify(Vc);
if (Z.k === Wc) return Z.r;
var Xc = null; try { Xc = Tc.calcularVento(Vc); } catch (Yc) { Xc = { ok: false, erros: [Yc.message] }; }
Z = { k: Wc, r: Xc };
return Xc;
}
var aa = { "vedacao-ceramico": "bloco-ceramico", "vedacao-concreto": "bloco-concreto", "estrutural-concreto": "bloco-concreto" };
function ba(Sc) {
var Tc = {}, Uc = Sc.geometria;
A.forEach(function (Vc) {
var Wc = Sc.fechamentos[Vc.id] || K("telha"), Xc = Vc.id === "frente" || Vc.id === "fundo", Yc = Xc ? d(Uc.vao, 15) : d(Uc.comprimento, 30);
var Zc = { tipo: Wc.tipo };
if (Wc.tipo === "misto") Zc.alturaAlvenaria = d(Wc.alturaAlvenaria, 3);
if (Wc.tipo === "alvenaria" || Wc.tipo === "misto") {
var _c = W(Wc); Zc.bloco = aa[Wc.bloco] || "bloco-concreto"; Zc.blocoEstrutural = Wc.bloco === "estrutural-concreto";
if (_c) { Zc.parede = u().nome(_c); Zc.paredePeso = _c.peso; }
}
if (Wc.tipo === "premoldado") { var $c = W(Wc); if ($c) { Zc.parede = u().nome($c); Zc.paredePeso = $c.peso; } }
if (Wc.tipo !== "aberto") Zc.aberturas = f(Wc.portoes).map(function (ad) {
var bd = d(ad.largura, 0), cd = d(ad.altura, 0); if (!(bd > 0 && cd > 0)) return null;
var dd = ad.posicao == null || ad.posicao === "" ? Yc / 2 : d(ad.posicao, Yc / 2);
return { largura: bd, altura: cd, s0: Math.max(0, dd - bd / 2), s1: Math.min(Yc, dd + bd / 2), dominante: !!ad.dominante };
}).filter(Boolean);
Tc[Vc.id] = Zc;
});
return Tc;
}
function ca(Sc) {
var Tc = a.AcoCargas; if (!Tc || !Tc.sobrecargaCobertura) return { q: 0.25, texto: "NBR 6120:2019, 6.4" };
try { var Uc = Tc.sobrecargaCobertura(d(Sc.geometria.inclinacaoPct, 10), { empocamentoVerificado: !!Sc.cobertura.empocamento }); return Uc && Uc.ok !== false ? Uc : { q: 0.5, texto: Uc && Uc.motivo || "" }; } catch (Vc) { return { q: 0.25, texto: "" }; }
}
function da(Sc) {
if (!Sc || !Sc.ok) return null;
var Tc = f(Sc.zonas && Sc.zonas.locais && Sc.zonas.locais.cobertura), Uc = null;
Tc.forEach(function (Wc) { var Xc = d(Wc.pVedacao, NaN); if (isFinite(Xc) && (!Uc || Math.abs(Xc) > Math.abs(Uc.p))) Uc = { p: Xc, zona: Wc.zona }; });
if (!Uc) { var Vc = Sc.zonas && Sc.zonas.locais && Sc.zonas.locais.vedacao; if (Vc && isFinite(d(Vc.p, NaN))) Uc = { p: -Math.abs(d(Vc.p)), zona: "vedação (±2,0)" }; }
return Uc;
}
function ea(Sc) { var Tc = { oitao: "na faixa do oitão", beiral1: "na faixa do beiral, junto ao oitão", beiral2: "na faixa do beiral", cumeeira: "na faixa da cumeeira" }; return Tc[Sc] || (Sc ? "na zona " + Sc : ""); }
function fa(Sc) {
var Tc = u(), Uc = Tc ? Tc.obter(Sc.cobertura.telhaId) : null, Vc = ca(Sc), Wc = $(Sc), Xc = da(Wc);
var Yc = Math.max(d(Vc.q, 0.25), Xc ? Math.abs(Xc.p) : 0), Zc = Xc && Math.abs(Xc.p) > d(Vc.q, 0.25) ? "vento" : "sobrecarga";
var _c = Uc && Tc ? Tc.vaoMax(Uc.id, Yc, { uso: "cobertura" }) : null, $c = Uc && Tc ? Tc.peso(Uc.id) : null;
var ad = 2.5, bd = _c && _c.vao ? Math.min(_c.vao, ad) : null;
var cd = d(Sc.geometria.inclinacaoPct, 10), dd = !Uc || Uc.inclMin == null || cd + 1e-9 >= Uc.inclMin;
return { telha: Uc, sobrecarga: Vc, succao: Xc, carga: Yc, governa: Zc, vm: _c, vaoTercas: bd || ad, limite: ad, peso: $c, inclOk: dd, semVento: !Wc || !Wc.ok, vento: Wc };
}
function ga(Sc) {
var Tc = Sc.geometria, Uc = fa(Sc), Vc = Uc.telha, Wc = u();
var Xc = 0;
A.forEach(function (_c) { var $c = Sc.fechamentos[_c.id]; if ($c && ($c.tipo === "telha" || $c.tipo === "misto")) { var ad = X(Sc, $c), bd = ad && Wc ? Wc.peso(ad.id) : null; Xc = Math.max(Xc, bd && bd.valor ? bd.valor : 0.06); } });
var Yc = {
geometria: { vao: d(Tc.vao), comprimento: d(Tc.comprimento), espacamento: d(Tc.espacamento), peDireito: d(Tc.peDireito), inclinacaoPct: d(Tc.inclinacaoPct), aguas: d(Tc.aguas, 2) === 1 ? 1 : 2, base: Tc.base === "engastada" ? "engastada" : "rotulada", tipoPortico: "alma-cheia",
ladoAlto: d(Tc.aguas, 2) === 1 ? "direita" : undefined },
perfis: V(Sc),
acos: { perfil: Sc.acos.perfil, frio: Sc.acos.frio, barra: Sc.acos.barra },
cobertura: { telhaVaoMax: Uc.vm && Uc.vm.vao ? Uc.vm.vao : null, telhaNome: Vc ? Wc.nome(Vc) : "telha", permanenteExtra: d(Sc.cobertura.extra, 0.1), empocamentoVerificado: !!Sc.cobertura.empocamento },
fechamentos: ba(Sc),
contraventamento: Sc.contraventamento || "auto", maoFrancesa: Sc.maoFrancesa || "auto",
cargas: { telhaPeso: Uc.peso && Uc.peso.valor != null ? Uc.peso.valor : 0.06, permanenteExtra: d(Sc.cobertura.extra, 0.1) },
fundacao: { fck: d(Sc.fundacao && Sc.fundacao.fck, null), A2_A1: d(Sc.fundacao && Sc.fundacao.A2_A1, 1) }
};
if (Xc) Yc.cargas.fechamentoPeso = Xc;
var Zc = _(Sc); if (Zc) Yc.vento = Zc;
return Yc;
}
function ha(Sc) {
var Tc = Sc.geometria, Uc = [], Vc = [];
function Wc(Yc, Zc, _c, $c, ad) { Yc = d(Yc, NaN); if (!(Yc >= Zc && Yc <= _c)) Uc.push({ passo: 2, texto: $c + " entre " + i(Zc, Zc % 1 ? 1 : 0) + " e " + i(_c, 0) + " " + ad + "." }); }
if (!_(Sc)) Uc.push({ passo: 1, texto: "Falta o local da obra: o vento (V0) depende dele." });
Wc(Tc.vao, 4, 60, "Vão", "m"); Wc(Tc.comprimento, 3, 300, "Comprimento", "m"); Wc(Tc.espacamento, 2, 15, "Espaçamento dos pórticos", "m");
Wc(Tc.peDireito, 2.5, 25, "Pé-direito", "m"); Wc(Tc.inclinacaoPct, 1, 60, "Inclinação do telhado", "%");
A.forEach(function (Yc) {
var Zc = Sc.fechamentos[Yc.id];
if (Zc && Zc.tipo === "misto" && !(d(Zc.alturaAlvenaria, 0) > 0 && d(Zc.alturaAlvenaria, 0) < d(Tc.peDireito, 6))) Uc.push({ passo: 3, texto: Yc.nome + ": a alvenaria do misto precisa ficar entre 0 e o pé-direito." });
});
var Xc = fa(Sc);
if (!Xc.telha) Uc.push({ passo: 4, texto: "Escolha a telha da cobertura." });
else {
if (!Xc.inclOk) Vc.push({ passo: 4, texto: "A " + u().nome(Xc.telha) + " pede inclinação mínima de " + i(Xc.telha.inclMin, 1) + " % (o telhado tem " + i(d(Tc.inclinacaoPct), 1) + " %)." });
if (Xc.vm && !Xc.vm.vao) Vc.push({ passo: 4, texto: "Telha: " + Xc.vm.motivo + ". O sistema limita as terças a " + i(Xc.limite, 2) + " m." });
if (Xc.semVento) Vc.push({ passo: 1, texto: "Vão da telha escolhido só pela sobrecarga: a sucção do vento entra quando o local estiver definido." });
}
if (Sc.perfis.modo === "manual" && (!Sc.perfis.pilar || !Sc.perfis.viga)) Vc.push({ passo: 5, texto: "Sem pilar ou viga escolhidos: o sistema usa os de partida da família." });
return { falta: Uc, atencao: Vc, ok: !Uc.length };
}
var ia = 0;
var ja = { tinta: "#1d2733", aco: "#c5d0dc", acoL: "#4f6275", dst: "#e9a23b", dstL: "#a86a10", aux: "#8a94a3", cota: "#3f5163", chao: "#d6d1c7", telha: "#a9bccf", telhaL: "#6f86a0", alv: "#dcb592", alvL: "#a97c57", pre: "#c7cbd0", preL: "#8d949c", ceu: "#eef4fa" };
function ka(Sc, Tc, Uc, Vc) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Sc + " " + Tc + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + e(Uc || "") + '" font-family="Segoe UI, Arial, sans-serif"' + (Vc || "") + ">"; }
function la(Sc) { return Math.round(Sc * 10) / 10; }
function ma(Sc, Tc, Uc, Vc, Wc, Xc, Yc, Zc) { return '<line x1="' + la(Sc) + '" y1="' + la(Tc) + '" x2="' + la(Uc) + '" y2="' + la(Vc) + '" stroke="' + (Wc || ja.tinta) + '" stroke-width="' + (Xc || 1.4) + '"' + (Yc ? ' stroke-dasharray="' + Yc + '"' : "") + (Zc || "") + "/>"; }
function na(Sc, Tc, Uc, Vc) {
Vc = Vc || {};
return '<text x="' + la(Sc) + '" y="' + la(Tc) + '" font-size="' + (Vc.t || 11) + '" fill="' + (Vc.c || ja.tinta) + '" text-anchor="' + (Vc.a || "middle") + '"' + (Vc.p ? ' font-weight="' + Vc.p + '"' : "") +
(Vc.halo !== false ? ' stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"' : "") + (Vc.rot ? ' transform="rotate(' + Vc.rot + " " + la(Sc) + " " + la(Tc) + ')"' : "") + ">" + e(Uc) + "</text>";
}
function oa(Sc, Tc, Uc, Vc, Wc) { return '<polygon points="' + Sc.map(function (Xc) { return la(Xc[0]) + "," + la(Xc[1]); }).join(" ") + '" fill="' + Tc + '" stroke="' + (Uc || "none") + '" stroke-width="' + (Vc || 1) + '" stroke-linejoin="round"' + (Wc || "") + "/>"; }
function pa(Sc, Tc, Uc, Vc, Wc) { Wc = Wc || ja.cota; return ma(Sc, Uc, Tc, Uc, Wc, 1) + ma(Sc, Uc - 5, Sc, Uc + 5, Wc, 1) + ma(Tc, Uc - 5, Tc, Uc + 5, Wc, 1) + ma(Sc - 3, Uc + 3, Sc + 3, Uc - 3, Wc, 1.4) + ma(Tc - 3, Uc + 3, Tc + 3, Uc - 3, Wc, 1.4) + na((Sc + Tc) / 2, Uc - 6, Vc, { c: Wc, t: 13, p: 600 }); }
function qa(Sc, Tc, Uc, Vc, Wc, Xc) { Wc = Wc || ja.cota; var Yc = Xc === "d" ? 8 : -8; return ma(Sc, Tc, Sc, Uc, Wc, 1) + ma(Sc - 5, Tc, Sc + 5, Tc, Wc, 1) + ma(Sc - 5, Uc, Sc + 5, Uc, Wc, 1) + ma(Sc - 3, Tc + 3, Sc + 3, Tc - 3, Wc, 1.4) + ma(Sc - 3, Uc + 3, Sc + 3, Uc - 3, Wc, 1.4) + na(Sc + Yc, (Tc + Uc) / 2 + 4, Vc, { c: Wc, t: 13, p: 600, a: Xc === "d" ? "start" : "end" }); }
function ra(Sc) {
return "<defs>" +
'<pattern id="' + Sc + 'te" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="' + ja.telha + '"/><line x1="0" y1="0" x2="0" y2="7" stroke="' + ja.telhaL + '" stroke-width="1.2"/></pattern>' +
'<pattern id="' + Sc + 'al" width="12" height="8" patternUnits="userSpaceOnUse"><rect width="12" height="8" fill="' + ja.alv + '"/><path d="M0 4H12M6 0V4M0 4V8M12 4V8" stroke="' + ja.alvL + '" stroke-width=".8" fill="none"/></pattern>' +
'<pattern id="' + Sc + 'pm" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="' + ja.pre + '"/><path d="M0 0V22M0 0H22" stroke="' + ja.preL + '" stroke-width="1" fill="none"/><circle cx="7" cy="9" r=".8" fill="' + ja.preL + '"/><circle cx="15" cy="15" r=".7" fill="' + ja.preL + '"/></pattern>' +
'<pattern id="' + Sc + 'ch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="' + ja.chao + '"/><line x1="0" y1="0" x2="0" y2="8" stroke="#a89f8f" stroke-width="1"/></pattern>' +
"</defs>";
}
function sa(Sc, Tc) { return Tc === "telha" ? "url(#" + Sc + "te)" : (Tc === "alvenaria" ? "url(#" + Sc + "al)" : (Tc === "premoldado" ? "url(#" + Sc + "pm)" : "none")); }
function ta(Sc, Tc) {
var Uc = Sc.geometria, Vc = g(d(Uc.vao, 15), 1, 200), Wc = g(d(Uc.peDireito, 6), 0.5, 80), Xc = g(d(Uc.inclinacaoPct, 10), 0, 100) / 100, Yc = d(Uc.aguas, 2) === 1;
var Zc = Yc ? Wc + Xc * Vc : Wc + Xc * Vc / 2, _c = 540, $c = 300, ad = 86, bd = 30, cd = 238;
var dd = Math.min((_c - 2 * ad) / Vc, (cd - bd) / Zc), ed = (_c - Vc * dd) / 2;
function fd(sd) { return ed + sd * dd; } function gd(sd) { return cd - sd * dd; }
var hd = "po" + (++ia), id = [ka(_c, $c, "Pórtico típico: vão " + i(Vc, 2) + " m, pé-direito " + i(Wc, 2) + " m"), ra(hd)];
var jd = function (sd) { return Tc === sd ? ja.dst : ja.cota; };
id.push('<rect x="' + la(fd(0) - 46) + '" y="' + cd + '" width="' + la(Vc * dd + 92) + '" height="12" fill="url(#' + hd + 'ch)"/>' + ma(fd(0) - 46, cd, fd(Vc) + 46, cd, ja.tinta, 1.6));
var kd = Yc ? Zc : Wc, ld = 9;
var md = Yc ? [[fd(0) - 6, gd(Wc) - 9], [fd(Vc) + 6, gd(Zc) - 9]] : [[fd(0) - 6, gd(Wc) - 9], [fd(Vc / 2), gd(Zc) - 9], [fd(Vc) + 6, gd(Wc) - 9]];
id.push('<polyline points="' + md.map(function (sd) { return la(sd[0]) + "," + la(sd[1]); }).join(" ") + '" fill="none" stroke="' + ja.telhaL + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 3"/>');
id.push('<rect x="' + la(fd(0) - ld / 2) + '" y="' + la(gd(Wc)) + '" width="' + ld + '" height="' + la(Wc * dd) + '" fill="' + ja.aco + '" stroke="' + ja.acoL + '" stroke-width="1.4"/>');
id.push('<rect x="' + la(fd(Vc) - ld / 2) + '" y="' + la(gd(kd)) + '" width="' + ld + '" height="' + la(kd * dd) + '" fill="' + ja.aco + '" stroke="' + ja.acoL + '" stroke-width="1.4"/>');
var nd = Yc ? [[fd(0), gd(Wc)], [fd(Vc), gd(Zc)]] : [[fd(0), gd(Wc)], [fd(Vc / 2), gd(Zc)], [fd(Vc), gd(Wc)]];
id.push('<polyline points="' + nd.map(function (sd) { return la(sd[0]) + "," + la(sd[1]); }).join(" ") + '" fill="none" stroke="' + ja.acoL + '" stroke-width="9" stroke-linejoin="round"/>');
id.push('<polyline points="' + nd.map(function (sd) { return la(sd[0]) + "," + la(sd[1]); }).join(" ") + '" fill="none" stroke="' + ja.aco + '" stroke-width="6" stroke-linejoin="round"/>');
[fd(0), fd(Vc)].forEach(function (sd) {
if (Uc.base === "engastada") id.push('<rect x="' + la(sd - 14) + '" y="' + (cd - 4) + '" width="28" height="8" fill="' + ja.dst + '" stroke="' + ja.dstL + '" stroke-width="1"/>' + ma(sd - 14, cd + 4, sd + 14, cd + 4, ja.dstL, 1.6));
else id.push(oa([[sd, cd - 2], [sd - 9, cd + 10], [sd + 9, cd + 10]], ja.dst, ja.dstL, 1.1) + '<circle cx="' + la(sd) + '" cy="' + (cd - 2) + '" r="2.6" fill="#fff" stroke="' + ja.dstL + '" stroke-width="1"/>');
});
id.push(pa(fd(0), fd(Vc), cd + 34, "vão " + i(Vc, 2) + " m", jd("geometria.vao")));
id.push(qa(fd(0) - 30, gd(Wc), gd(0), i(Wc, 2) + " m", jd("geometria.peDireito")));
id.push(ma(Yc ? fd(Vc) : fd(Vc / 2), gd(Zc), fd(Vc) + 30, gd(Zc), ja.aux, 1, "4 3"));
id.push(qa(fd(Vc) + 30, gd(Zc), gd(0), i(Zc, 2) + " m", Tc === "geometria.inclinacaoPct" ? ja.dst : ja.cota, "d"));
id.push(na(fd(Vc) + 38, gd(Zc) - 6, Yc ? "beiral alto" : "cumeeira", { a: "start", t: 11, c: "#5d6b7a" }));
var od = Yc ? fd(Vc * 0.32) : fd(Vc * 0.22), pd = Yc ? gd(Wc + Xc * Vc * 0.32) : gd(Wc + Xc * Vc * 0.22), qd = 34;
var rd = Tc === "geometria.inclinacaoPct" ? ja.dst : ja.cota;
id.push('<path d="M' + la(od) + " " + la(pd - 16) + " h" + qd + " v" + la(-qd * Xc) + '" fill="none" stroke="' + rd + '" stroke-width="1"/>' + na(od + qd / 2, pd - 22, i(d(Uc.inclinacaoPct), 1) + " %", { c: rd, t: 13, p: 700 }));
id.push(na(14, 20, "PÓRTICO TÍPICO", { a: "start", t: 12, c: "#5d6b7a", p: 700 }));
id.push(na(_c - 14, 20, (Uc.base === "engastada" ? "base engastada" : "base rotulada") + " · " + (Yc ? "uma água" : "duas águas"), { a: "end", t: 12, c: Uc.base === "engastada" || Tc === "geometria.base" ? ja.dstL : "#5d6b7a", p: 600 }));
id.push("</svg>");
return id.join("");
}
function ua(Sc, Tc) {
var Uc = Sc.geometria, Vc = g(d(Uc.vao, 15), 1, 200), Wc = g(d(Uc.comprimento, 30), 1, 600), Xc = g(d(Uc.espacamento, 6), 0.5, 50);
var Yc = Math.max(1, Math.round(Wc / Xc)), Zc = Wc / Yc, _c = 540, $c = 196, ad = 70, bd = 46, cd = 44;
var dd = Math.min((_c - 2 * ad) / Wc, ($c - bd - cd) / Vc), ed = Wc * dd, fd = Vc * dd, gd = (_c - ed) / 2, hd = bd + ($c - bd - cd - fd) / 2;
var id = [ka(_c, $c, "Planta: " + (Yc + 1) + " pórticos a cada " + i(Zc, 2) + " m")];
id.push('<rect x="' + la(gd) + '" y="' + la(hd) + '" width="' + la(ed) + '" height="' + la(fd) + '" fill="#f3f6f9" stroke="' + ja.tinta + '" stroke-width="1.2"/>');
if (d(Uc.aguas, 2) !== 1) id.push(ma(gd, hd + fd / 2, gd + ed, hd + fd / 2, ja.aux, 1, "10 3 2 3"));
var jd = Yc <= 16 ? 1 : (Yc <= 32 ? 2 : 4);
for (var kd = 0; kd <= Yc; kd++) {
var ld = gd + kd * Zc * dd;
id.push(ma(ld, hd - 3, ld, hd + fd + 3, Tc === "geometria.espacamento" ? ja.dst : ja.acoL, 3));
if (kd % jd === 0 || kd === Yc) id.push('<circle cx="' + la(ld) + '" cy="' + la(hd - 13) + '" r="7.5" fill="#fff" stroke="#8a94a3" stroke-width="1"/>' + na(ld, hd - 9, String(kd + 1), { t: 10, c: "#3f5163", p: 700, halo: false }));
}
id.push(pa(gd, gd + ed, hd + fd + 26, "comprimento " + i(Wc, 2) + " m", Tc === "geometria.comprimento" ? ja.dst : ja.cota));
id.push(na(gd - 10, hd + fd / 2 + 4, i(Vc, 1) + " m", { a: "end", t: 13, c: Tc === "geometria.vao" ? ja.dst : ja.cota, p: 600 }));
id.push(na(14, 16, "PLANTA · " + (Yc + 1) + " PÓRTICOS A CADA " + i(Zc, 2) + " M", { a: "start", t: 12, c: "#5d6b7a", p: 700 }));
id.push("</svg>");
return id.join("");
}
function va(Sc, Tc) {
var Uc = Sc.geometria, Vc = g(d(Uc.vao, 15), 1, 200), Wc = g(d(Uc.comprimento, 30), 1, 600), Xc = 500, Yc = 330, Zc = 70, _c = 62;
var $c = Math.min((Xc - 2 * Zc) / Wc, (Yc - 2 * _c) / Vc), ad = Wc * $c, bd = Vc * $c, cd = (Xc - ad) / 2, dd = (Yc - bd) / 2, ed = 15;
var fd = "pf" + (++ia), gd = [ka(Xc, Yc, "Planta das faces do galpão — clique numa face"), ra(fd)];
gd.push('<rect x="' + la(cd) + '" y="' + la(dd) + '" width="' + la(ad) + '" height="' + la(bd) + '" fill="#f6f8fb" stroke="#c9d3de" stroke-width="1"/>');
var hd = Math.max(1, Math.round(Wc / g(d(Uc.espacamento, 6), 0.5, 50)));
for (var id = 1; id < hd; id++) gd.push(ma(cd + id * ad / hd, dd, cd + id * ad / hd, dd + bd, "#c9d3de", 1, "4 4"));
if (d(Uc.aguas, 2) !== 1) gd.push(ma(cd, dd + bd / 2, cd + ad, dd + bd / 2, ja.aux, 1, "10 3 2 3") + na(cd + ad / 2, dd + bd / 2 - 6, "cumeeira", { t: 10, c: "#7a8696" }));
else gd.push(na(cd + ad / 2, dd + bd / 2, "caimento ↓ (uma água)", { t: 10.5, c: "#7a8696" }));
var jd = {
esquerda: { x: cd, y: dd - ed, w: ad, h: ed, lx: cd + ad / 2, ly: dd - ed - 9, rot: 0, comp: Wc, eixo: "x", inv: false },
direita: { x: cd, y: dd + bd, w: ad, h: ed, lx: cd + ad / 2, ly: dd + bd + ed + 18, rot: 0, comp: Wc, eixo: "x", inv: false },
frente: { x: cd - ed, y: dd, w: ed, h: bd, lx: cd - ed - 12, ly: dd + bd / 2, rot: -90, comp: Vc, eixo: "y", inv: false },
fundo: { x: cd + ad, y: dd, w: ed, h: bd, lx: cd + ad + ed + 14, ly: dd + bd / 2, rot: 90, comp: Vc, eixo: "y", inv: false }
};
A.forEach(function (kd) {
var ld = jd[kd.id], md = Sc.fechamentos[kd.id] || K("telha"), nd = Tc === kd.id;
gd.push('<g data-mc-acao="face" data-mc-v="' + kd.id + '" style="cursor:pointer" tabindex="0" role="button" aria-pressed="' + nd + '" aria-label="' + e(kd.nome + ": " + wa(md.tipo)) + '">');
gd.push('<rect x="' + la(ld.x - 4) + '" y="' + la(ld.y - 4) + '" width="' + la(ld.w + 8) + '" height="' + la(ld.h + 8) + '" fill="' + (nd ? "rgba(233,162,59,.22)" : "transparent") + '" stroke="' + (nd ? ja.dst : "none") + '" stroke-width="2" rx="5"/>');
if (md.tipo === "misto") {
if (ld.eixo === "x") gd.push('<rect x="' + la(ld.x) + '" y="' + la(ld.y) + '" width="' + la(ld.w) + '" height="' + la(ld.h / 2) + '" fill="url(#' + fd + 'te)"/><rect x="' + la(ld.x) + '" y="' + la(ld.y + ld.h / 2) + '" width="' + la(ld.w) + '" height="' + la(ld.h / 2) + '" fill="url(#' + fd + 'al)"/>');
else gd.push('<rect x="' + la(ld.x) + '" y="' + la(ld.y) + '" width="' + la(ld.w / 2) + '" height="' + la(ld.h) + '" fill="url(#' + fd + 'te)"/><rect x="' + la(ld.x + ld.w / 2) + '" y="' + la(ld.y) + '" width="' + la(ld.w / 2) + '" height="' + la(ld.h) + '" fill="url(#' + fd + 'al)"/>');
gd.push('<rect x="' + la(ld.x) + '" y="' + la(ld.y) + '" width="' + la(ld.w) + '" height="' + la(ld.h) + '" fill="none" stroke="' + ja.tinta + '" stroke-width="1.1"/>');
} else if (md.tipo === "aberto") gd.push('<rect x="' + la(ld.x) + '" y="' + la(ld.y) + '" width="' + la(ld.w) + '" height="' + la(ld.h) + '" fill="#fff" stroke="' + ja.aux + '" stroke-width="1.2" stroke-dasharray="5 4"/>');
else gd.push('<rect x="' + la(ld.x) + '" y="' + la(ld.y) + '" width="' + la(ld.w) + '" height="' + la(ld.h) + '" fill="' + sa(fd, md.tipo) + '" stroke="' + ja.tinta + '" stroke-width="1.1"/>');
if (md.tipo !== "aberto") f(md.portoes).forEach(function (od) {
var pd = d(od.largura, 0); if (!(pd > 0)) return;
var qd = od.posicao == null || od.posicao === "" ? ld.comp / 2 : d(od.posicao, ld.comp / 2), rd = g(qd - pd / 2, 0, ld.comp), sd = g(qd + pd / 2, 0, ld.comp);
if (ld.eixo === "x") gd.push('<rect x="' + la(ld.x + rd * $c) + '" y="' + la(ld.y - 1) + '" width="' + la((sd - rd) * $c) + '" height="' + la(ld.h + 2) + '" fill="#fff" stroke="' + (od.dominante ? ja.dstL : ja.tinta) + '" stroke-width="1.2"/>');
else gd.push('<rect x="' + la(ld.x - 1) + '" y="' + la(ld.y + rd * $c) + '" width="' + la(ld.w + 2) + '" height="' + la((sd - rd) * $c) + '" fill="#fff" stroke="' + (od.dominante ? ja.dstL : ja.tinta) + '" stroke-width="1.2"/>');
});
gd.push(na(ld.lx, ld.ly + (ld.rot ? 0 : 0), kd.nome.toUpperCase() + " · " + wa(md.tipo).toLowerCase(), { t: 11, p: 700, c: nd ? ja.dstL : "#3f5163", rot: ld.rot || 0 }));
gd.push("</g>");
});
gd.push(pa(cd, cd + ad, Yc - 8, i(Wc, 1) + " m", "#7a8696"));
gd.push("</svg>");
return gd.join("");
}
function wa(Sc) { var Tc = B.filter(function (Uc) { return Uc.id === Sc; })[0]; return Tc ? Tc.nome : Sc; }
function xa(Sc, Tc) {
var Uc = Sc.geometria, Vc = Sc.fechamentos[Tc] || K("telha"), Wc = g(d(Uc.vao, 15), 1, 200), Xc = g(d(Uc.comprimento, 30), 1, 600);
var Yc = g(d(Uc.peDireito, 6), 0.5, 80), Zc = g(d(Uc.inclinacaoPct, 10), 0, 100) / 100, _c = d(Uc.aguas, 2) === 1, $c = Tc === "frente" || Tc === "fundo";
var ad = $c ? Wc : Xc, bd = $c ? (_c ? Yc + Zc * Wc : Yc + Zc * Wc / 2) : (_c && Tc === "direita" ? Yc + Zc * Wc : Yc);
var cd = 500, dd = 220, ed = 34, fd = 28, gd = Math.min((cd - 2 * ed) / ad, (dd - fd - 40) / bd), hd = (cd - ad * gd) / 2, id = dd - 34;
function jd(sd) { return hd + sd * gd; } function kd(sd) { return id - sd * gd; }
var ld = "fe" + (++ia), md = [ka(cd, dd, "Elevação: " + Tc), ra(ld)];
var nd = $c ? (_c ? [[0, 0], [ad, 0], [ad, Yc + Zc * Wc], [0, Yc]] : [[0, 0], [ad, 0], [ad, Yc], [ad / 2, Yc + Zc * Wc / 2], [0, Yc]]) : [[0, 0], [ad, 0], [ad, bd], [0, bd]];
var od = nd.map(function (sd) { return [jd(sd[0]), kd(sd[1])]; });
if (Vc.tipo === "aberto") md.push(oa(od, "#fff", ja.aux, 1.2, ' stroke-dasharray="6 4"'));
else if (Vc.tipo === "misto") {
var pd = g(d(Vc.alturaAlvenaria, 3), 0, Yc);
md.push(oa(od, "url(#" + ld + "te)", ja.tinta, 1.2));
md.push('<rect x="' + la(jd(0)) + '" y="' + la(kd(pd)) + '" width="' + la(ad * gd) + '" height="' + la(pd * gd) + '" fill="url(#' + ld + 'al)" stroke="' + ja.tinta + '" stroke-width="1.2"/>');
md.push(qa(jd(ad) + 16, kd(pd), kd(0), "h = " + i(pd, 2) + " m", ja.dstL, "d"));
} else md.push(oa(od, sa(ld, Vc.tipo), ja.tinta, 1.2));
var qd = Math.max(1, Math.round(Xc / g(d(Uc.espacamento, 6), 0.5, 50)));
var rd = $c ? [0, ad] : (function () { var sd = []; for (var td = 0; td <= qd; td++) sd.push(td * Xc / qd); return sd; })();
rd.forEach(function (sd) { md.push(ma(jd(sd), kd(0), jd(sd), kd($c ? (sd > 0 && _c ? Yc + Zc * Wc : Yc) : bd), ja.acoL, Vc.tipo === "aberto" ? 3.2 : 1.6, Vc.tipo === "aberto" ? null : "3 3")); });
if (Vc.tipo !== "aberto") f(Vc.portoes).forEach(function (sd, td) {
var ud = d(sd.largura, 0), vd = d(sd.altura, 0); if (!(ud > 0 && vd > 0)) return;
var wd = sd.posicao == null || sd.posicao === "" ? ad / 2 : d(sd.posicao, ad / 2), xd = g(wd - ud / 2, 0, ad), yd = g(wd + ud / 2, 0, ad);
md.push('<rect x="' + la(jd(xd)) + '" y="' + la(kd(Math.min(vd, bd))) + '" width="' + la((yd - xd) * gd) + '" height="' + la(Math.min(vd, bd) * gd) + '" fill="#fff" stroke="' + (sd.dominante ? ja.dstL : ja.tinta) + '" stroke-width="1.4"/>');
md.push(na(jd((xd + yd) / 2), kd(Math.min(vd, bd) / 2) + 4, i(ud, 1) + " × " + i(vd, 1), { t: 10.5, p: 700, c: sd.dominante ? ja.dstL : ja.cota }));
});
md.push(ma(jd(0) - 20, id, jd(ad) + 20, id, ja.tinta, 1.6));
md.push(pa(jd(0), jd(ad), id + 22, i(ad, 2) + " m"));
md.push(na(12, 16, "ELEVAÇÃO — " + (A.filter(function (sd) { return sd.id === Tc; })[0] || {}).nome.toUpperCase(), { a: "start", t: 10.5, c: "#5d6b7a", p: 700 }));
md.push("</svg>");
return md.join("");
}
function ya(Sc, Tc, Uc, Vc) {
var Wc = Sc.geometria, Xc = g(d(Wc.vao, 15), 1, 200), Yc = g(d(Wc.comprimento, 30), 1, 600), Zc = g(d(Wc.peDireito, 6), 0.5, 80);
var _c = g(d(Wc.inclinacaoPct, 10), 0, 100) / 100, $c = d(Wc.aguas, 2) === 1, ad = $c ? Zc + _c * Xc : Zc + _c * Xc / 2;
var bd = [-0.78, 0.62, -1.0], cd = Math.sqrt(bd[0] * bd[0] + bd[1] * bd[1] + bd[2] * bd[2]); bd = bd.map(function (Nd) { return Nd / cd; });
var dd = [-bd[0], -bd[1], -bd[2]], ed = [-dd[2], 0, dd[0]], fd = Math.sqrt(ed[0] * ed[0] + ed[2] * ed[2]); ed = [ed[0] / fd, 0, ed[2] / fd];
var gd = [ed[1] * dd[2] - ed[2] * dd[1], ed[2] * dd[0] - ed[0] * dd[2], ed[0] * dd[1] - ed[1] * dd[0]];
function hd(Nd, Od, Pd) { var Qd = [Nd - Xc / 2, Od, Pd - Yc / 2]; return [Qd[0] * ed[0] + Qd[2] * ed[2], -(Qd[0] * gd[0] + Qd[1] * gd[1] + Qd[2] * gd[2]), Qd[0] * dd[0] + Qd[1] * dd[1] + Qd[2] * dd[2]]; }
function id(Nd) { return $c ? Zc + _c * Nd : Zc + _c * Math.min(Nd, Xc - Nd); }
var jd = [];
function kd(Nd, Od, Pd, Qd, Rd) {
var Sd = Nd.map(function (Ud) { return hd(Ud[0], Ud[1], Ud[2]); }), Td = 0; Sd.forEach(function (Ud) { Td += Ud[2]; });
jd.push({ t: "p", p: Sd, d: Td / Sd.length, f: Od, s: Pd || "rgba(29,39,51,.55)", deco: (Qd || []).map(function (Ud) { return [hd(Ud[0][0], Ud[0][1], Ud[0][2]), hd(Ud[1][0], Ud[1][1], Ud[1][2])]; }), dc: Rd });
}
function ld(Nd, Od) { var Pd = hd(Nd[0], Nd[1], Nd[2]), Qd = hd(Od[0], Od[1], Od[2]); jd.push({ t: "l", a: Pd, b: Qd, d: (Pd[2] + Qd[2]) / 2 }); }
function md(Nd, Od) { var Pd = Math.max(2, Math.round(Nd / Od)), Qd = []; for (var Rd = 1; Rd < Pd; Rd++) Qd.push(Nd * Rd / Pd); return Qd; }
var nd = { telha: ["#b9cadb", "#9db2c7"], alvenaria: ["#dfbb97", "#c9a07b"], premoldado: ["#cfd3d8", "#b6bbc1"] };
var od = "rgba(64,86,110,.35)", pd = "rgba(122,80,46,.33)", qd = "rgba(90,98,108,.45)";
function rd(Nd, Od, Pd, Qd, Rd, Sd, Td, Ud) {
var Vd = nd[Nd] || nd.telha, Wd = Vd[Od], Xd = [], Yd = od;
if (Nd === "telha") md(Td, 0.9).forEach(function (be) { var ce = Ud ? Math.max(Rd, Math.min(Sd, Ud(be))) : Sd; if (ce > Rd + 0.05) Xd.push(Qd === "x" ? [[be, Rd, Pd.Z], [be, ce, Pd.Z]] : [[Pd.X, Rd, be], [Pd.X, ce, be]]); });
else if (Nd === "alvenaria") {
Yd = pd;
for (var Zd = Rd + 0.4; Zd < Sd - 0.05; Zd += 0.4) {
if (Qd !== "x") { Xd.push([[Pd.X, Zd, 0], [Pd.X, Zd, Td]]); continue; }
var _d = 0, $d = Td;
if (Zd > Zc) { var ae = (Zd - Zc) / (_c || 1e-9); if ($c) _d = ae; else { _d = ae; $d = Td - ae; } }
if ($d - _d > 0.05) Xd.push([[_d, Zd, Pd.Z], [$d, Zd, Pd.Z]]);
}
}
else if (Nd === "premoldado") { Yd = qd; md(Td, 2.5).forEach(function (be) { var ce = Ud ? Math.max(Rd, Math.min(Sd, Ud(be))) : Sd; Xd.push(Qd === "x" ? [[be, Rd, Pd.Z], [be, ce, Pd.Z]] : [[Pd.X, Rd, be], [Pd.X, ce, be]]); }); }
kd(Pd.poly, Wd, null, Xd, Yd);
}
A.forEach(function (Nd) {
var Od = Sc.fechamentos[Nd.id] || K("telha"), Pd = Od.tipo; if (Pd === "aberto") return;
var Qd = Pd === "misto" ? g(d(Od.alturaAlvenaria, 3), 0, Zc) : 0, Rd = Nd.id === "frente" || Nd.id === "fundo" ? 0 : 1;
if (Nd.id === "frente" || Nd.id === "fundo") {
var Sd = Nd.id === "frente" ? 0 : Yc, Td = $c ? [[Xc, Zc + _c * Xc, Sd], [0, Zc, Sd]] : [[Xc, Zc, Sd], [Xc / 2, ad, Sd], [0, Zc, Sd]];
var Ud = function (Xd) { return id(Xd); };
if (Pd === "misto") { rd("alvenaria", 0, { Z: Sd, poly: [[0, 0, Sd], [Xc, 0, Sd], [Xc, Qd, Sd], [0, Qd, Sd]] }, "x", 0, Qd, Xc); rd("telha", 0, { Z: Sd, poly: [[0, Qd, Sd], [Xc, Qd, Sd]].concat(Td) }, "x", Qd, ad, Xc, Ud); }
else rd(Pd, 0, { Z: Sd, poly: [[0, 0, Sd], [Xc, 0, Sd]].concat(Td) }, "x", 0, ad, Xc, Ud);
} else {
var Vd = Nd.id === "esquerda" ? 0 : Xc, Wd = id(Vd);
if (Pd === "misto") { rd("alvenaria", 1, { X: Vd, poly: [[Vd, 0, 0], [Vd, 0, Yc], [Vd, Qd, Yc], [Vd, Qd, 0]] }, "z", 0, Qd, Yc); rd("telha", 1, { X: Vd, poly: [[Vd, Qd, 0], [Vd, Qd, Yc], [Vd, Wd, Yc], [Vd, Wd, 0]] }, "z", Qd, Wd, Yc); }
else rd(Pd, Rd, { X: Vd, poly: [[Vd, 0, 0], [Vd, 0, Yc], [Vd, Wd, Yc], [Vd, Wd, 0]] }, "z", 0, Wd, Yc);
}
});
var sd = md(Yc, 0.8);
if ($c) kd([[0, Zc, 0], [Xc, ad, 0], [Xc, ad, Yc], [0, Zc, Yc]], "#7f97b0", "rgba(29,39,51,.6)", sd.map(function (Nd) { return [[0, Zc, Nd], [Xc, ad, Nd]]; }), "rgba(255,255,255,.22)");
else {
kd([[0, Zc, 0], [Xc / 2, ad, 0], [Xc / 2, ad, Yc], [0, Zc, Yc]], "#8ba2b9", "rgba(29,39,51,.6)", sd.map(function (Nd) { return [[0, Zc, Nd], [Xc / 2, ad, Nd]]; }), "rgba(255,255,255,.24)");
kd([[Xc / 2, ad, 0], [Xc, Zc, 0], [Xc, Zc, Yc], [Xc / 2, ad, Yc]], "#6f879f", "rgba(29,39,51,.6)", sd.map(function (Nd) { return [[Xc / 2, ad, Nd], [Xc, Zc, Nd]]; }), "rgba(255,255,255,.16)");
}
var td = Math.max(1, Math.round(Yc / g(d(Wc.espacamento, 6), 0.5, 50)));
var ud = {}; A.forEach(function (Nd) { ud[Nd.id] = (Sc.fechamentos[Nd.id] || {}).tipo === "aberto"; });
for (var vd = 0; vd <= td; vd++) {
var wd = vd * Yc / td;
if (ud.esquerda || (vd === 0 && ud.frente) || (vd === td && ud.fundo)) ld([0, 0, wd], [0, id(0), wd]);
if (ud.direita || (vd === 0 && ud.frente) || (vd === td && ud.fundo)) ld([Xc, 0, wd], [Xc, id(Xc), wd]);
}
jd.sort(function (Nd, Od) { return Od.d - Nd.d; });
var xd = [], yd = [];
jd.forEach(function (Nd) { if (Nd.t === "p") Nd.p.forEach(function (Od) { xd.push(Od[0]); yd.push(Od[1]); }); else { xd.push(Nd.a[0], Nd.b[0]); yd.push(Nd.a[1], Nd.b[1]); } });
var zd = hd(0, 0, 0), Ad = hd(Xc, 0, 0), Bd = hd(Xc, 0, Yc), Cd = hd(0, 0, Yc);
[zd, Ad, Bd, Cd].forEach(function (Nd) { xd.push(Nd[0]); yd.push(Nd[1]); });
var Dd = Math.min.apply(null, xd), Ed = Math.max.apply(null, xd), Fd = Math.min.apply(null, yd), Gd = Math.max.apply(null, yd), Hd = 14;
var Id = Math.min((Tc - 2 * Hd) / (Ed - Dd || 1), (Uc - 2 * Hd) / (Gd - Fd || 1)), Jd = (Tc - (Ed - Dd) * Id) / 2 - Dd * Id, Kd = (Uc - (Gd - Fd) * Id) / 2 - Fd * Id;
function Ld(Nd) { return la(Jd + Nd[0] * Id) + "," + la(Kd + Nd[1] * Id); }
var Md = [ka(Tc, Uc, Vc || "Galpão em perspectiva")];
Md.push('<polygon points="' + [zd, Ad, Bd, Cd].map(function (Nd) { return la(Jd + Nd[0] * Id + 7) + "," + la(Kd + Nd[1] * Id + 6); }).join(" ") + '" fill="rgba(15,39,64,.10)"/>');
Md.push('<polygon points="' + [zd, Ad, Bd, Cd].map(Ld).join(" ") + '" fill="#e8ecf0" stroke="#c9d1da" stroke-width="1"/>');
jd.forEach(function (Nd) {
if (Nd.t === "p") {
Md.push('<polygon points="' + Nd.p.map(Ld).join(" ") + '" fill="' + Nd.f + '" stroke="' + Nd.s + '" stroke-width=".9" stroke-linejoin="round"/>');
if (Nd.deco.length) Md.push('<path d="' + Nd.deco.map(function (Od) { return "M" + Ld(Od[0]).replace(",", " ") + "L" + Ld(Od[1]).replace(",", " "); }).join("") + '" stroke="' + Nd.dc + '" stroke-width=".8" fill="none"/>');
} else Md.push('<line x1="' + la(Jd + Nd.a[0] * Id) + '" y1="' + la(Kd + Nd.a[1] * Id) + '" x2="' + la(Jd + Nd.b[0] * Id) + '" y2="' + la(Kd + Nd.b[1] * Id) + '" stroke="#4f6275" stroke-width="2.2" stroke-linecap="round"/>');
});
Md.push("</svg>");
return Md.join("");
}
function za(Sc) { var Tc = ""; [0, 12, 24].forEach(function (Uc, Vc) { Tc += '<path d="M8 ' + (Sc + Uc) + " h" + (26 - Vc * 3) + '" stroke="#0d6ebd" stroke-width="1.6" fill="none" marker-end="url(#mcSeta)"/>'; }); return Tc; }
var Aa = '<defs><marker id="mcSeta" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6z" fill="#0d6ebd"/></marker></defs>';
function Ba(Sc, Tc, Uc, Vc, Wc) { return '<rect x="' + Sc + '" y="' + (Tc - Vc) + '" width="' + Uc + '" height="' + Vc + '" fill="' + (Wc || "#c5d0dc") + '" stroke="#4f6275" stroke-width="1"/><path d="M' + (Sc - 2) + " " + (Tc - Vc) + " L" + (Sc + Uc / 2) + " " + (Tc - Vc - Uc * 0.35) + " L" + (Sc + Uc + 2) + " " + (Tc - Vc) + '" fill="#e9a23b" stroke="#a86a10" stroke-width="1"/>'; }
function Ca(Sc) {
var Tc = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 76" role="img" aria-label="' + Sc + '">' + Aa + '<rect width="140" height="76" fill="#f1f6fb"/>';
if (Sc === "plano") Tc += '<path d="M0 60 H140 V76 H0Z" fill="#cfe0c3"/>' + Ba(78, 60, 26, 14) + za(18);
else if (Sc === "talude") Tc += '<path d="M0 66 L48 66 L82 36 L140 36 V76 H0Z" fill="#cfe0c3" stroke="#7f9a6a"/>' + Ba(96, 36, 22, 12) + za(10);
else if (Sc === "morro") Tc += '<path d="M0 68 C30 66 46 30 76 30 C104 30 118 66 140 68 V76 H0Z" fill="#cfe0c3" stroke="#7f9a6a"/>' + Ba(66, 31, 20, 11) + za(6);
else Tc += '<path d="M0 22 C30 24 42 62 70 62 C98 62 110 24 140 22 V76 H0Z" fill="#cfe0c3" stroke="#7f9a6a"/>' + Ba(60, 62, 20, 11) + '<path d="M8 12 h40" stroke="#0d6ebd" stroke-width="1.6" marker-end="url(#mcSeta)"/><path d="M60 8 h44" stroke="#0d6ebd" stroke-width="1.6" marker-end="url(#mcSeta)"/>';
return Tc + "</svg>";
}
function Da(Sc) {
var Tc = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 70" role="img" aria-label="Categoria ' + Sc + '"><rect width="140" height="70" fill="#f1f6fb"/>', Uc = 56;
if (Sc === "I") { Tc += '<rect y="50" width="140" height="20" fill="#bcd7ee"/>'; for (var Vc = 0; Vc < 6; Vc++) Tc += '<path d="M' + (6 + Vc * 23) + " " + (58 + (Vc % 2) * 5) + ' q5 -4 10 0 t10 0" fill="none" stroke="#5b8fbf" stroke-width="1.2"/>'; }
else {
Tc += '<rect y="' + Uc + '" width="140" height="' + (70 - Uc) + '" fill="#d8e5cc"/>';
if (Sc === "II") { [20, 70, 112].forEach(function (Xc) { Tc += '<circle cx="' + Xc + '" cy="' + (Uc - 3) + '" r="3.2" fill="#7fa36a"/>'; }); }
if (Sc === "III") { Tc += Ba(14, Uc, 16, 9) + Ba(62, Uc, 18, 10) + Ba(108, Uc, 14, 8) + '<rect x="38" y="' + (Uc - 5) + '" width="16" height="5" fill="#9cba84"/>' + '<rect x="88" y="' + (Uc - 4) + '" width="12" height="4" fill="#9cba84"/>'; }
if (Sc === "IV") { for (var Wc = 0; Wc < 9; Wc++) Tc += Wc % 3 === 2 ? '<circle cx="' + (8 + Wc * 15) + '" cy="' + (Uc - 9) + '" r="7" fill="#7fa36a"/>' : Ba(2 + Wc * 15, Uc, 12, 10 + (Wc % 2) * 6, "#cdd6df"); }
if (Sc === "V") { [[4, 34], [20, 46], [36, 28], [52, 50], [70, 40], [88, 52], [104, 30], [120, 44]].forEach(function (Xc) { Tc += '<rect x="' + Xc[0] + '" y="' + (Uc - Xc[1]) + '" width="14" height="' + Xc[1] + '" fill="#b9c6d3" stroke="#4f6275" stroke-width="1"/>'; for (var Yc = Uc - Xc[1] + 5; Yc < Uc - 4; Yc += 7) Tc += '<rect x="' + (Xc[0] + 3) + '" y="' + Yc + '" width="8" height="2.4" fill="#eef3f8"/>'; }); }
}
return Tc + "</svg>";
}
function Ea(Sc) {
var Tc = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 44" role="img" aria-label="Grupo ' + Sc + '"><rect width="64" height="44" rx="6" fill="#f1f6fb"/>';
if (Sc === 1) Tc += '<rect x="14" y="12" width="36" height="26" fill="#fff" stroke="#4f6275"/><rect x="29" y="16" width="6" height="16" fill="#d61f26"/><rect x="24" y="21" width="16" height="6" fill="#d61f26"/>';
if (Sc === 2) Tc += Ba(8, 38, 18, 13) + '<rect x="32" y="20" width="26" height="18" fill="#c5d0dc" stroke="#4f6275"/><rect x="50" y="10" width="5" height="10" fill="#4f6275"/>';
if (Sc === 3) Tc += '<path d="M8 38 V22 L24 14 L40 22 V38Z" fill="#c5d0dc" stroke="#4f6275"/><rect x="44" y="14" width="12" height="24" rx="5" fill="#dfe6ee" stroke="#4f6275"/>';
if (Sc === 4) Tc += '<path d="M10 34 l6 -18 l8 0 l6 18 l8 -18 l8 0 l6 18" fill="none" stroke="#4f6275" stroke-width="2"/>';
if (Sc === 6) [[16, 20], [32, 17], [48, 20]].forEach(function (Uc) { Tc += '<circle cx="' + Uc[0] + '" cy="' + Uc[1] + '" r="4.5" fill="#4f6275"/><path d="M' + (Uc[0] - 7) + " 38 v-6 a7 6 0 0 1 14 0 v6Z" + '" fill="#c5d0dc" stroke="#4f6275"/>'; });
if (Sc === 5) Tc += '<path d="M14 38 V12 H46" fill="none" stroke="#e9a23b" stroke-width="2.4"/><path d="M46 12 V22" stroke="#4f6275" stroke-width="1.2"/><rect x="22" y="26" width="14" height="12" fill="#c5d0dc" stroke="#4f6275" stroke-dasharray="3 2"/>';
return Tc + "</svg>";
}
function Fa(Sc) {
var Tc = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 54" role="img" aria-label="Perfil da telha"><rect width="180" height="54" fill="#f6f9fc"/>', Uc = "";
if (Sc === "trapezoidal" || Sc === "generica") { Uc = "M6 38"; for (var Vc = 6; Vc < 170; Vc += 33) Uc += " h9 l6 -16 h12 l6 16"; Tc += '<path d="' + Uc + '" fill="none" stroke="#4f6275" stroke-width="2.4" stroke-linejoin="round"/>'; }
else if (Sc === "ondulada" || Sc === "fibrocimento") { Uc = "M6 32"; for (var Wc = 6; Wc < 170; Wc += 24) Uc += " q6 -14 12 0 t12 0"; Tc += '<path d="' + Uc + '" fill="none" stroke="' + (Sc === "fibrocimento" ? "#8d949c" : "#4f6275") + '" stroke-width="' + (Sc === "fibrocimento" ? 5 : 2.4) + '" stroke-linecap="round"/>'; }
else if (Sc === "sanduiche") { Uc = "M6 24"; for (var Xc = 6; Xc < 170; Xc += 33) Uc += " h9 l6 -12 h12 l6 12"; Tc += '<path d="M6 24 H174 V44 H6Z" fill="#f7e7c4"/><path d="' + Uc + '" fill="none" stroke="#4f6275" stroke-width="2.2"/><path d="M6 44 H174" stroke="#4f6275" stroke-width="2.2"/><text x="90" y="39" font-size="9" text-anchor="middle" fill="#a86a10">núcleo isolante</text>'; }
else if (Sc === "zipada") { Tc += '<path d="M6 38 H40 v-18 h4 v18 H84 v-18 h4 v18 H128 v-18 h4 v18 H174" fill="none" stroke="#4f6275" stroke-width="2.4" stroke-linejoin="round"/>'; }
return Tc + "</svg>";
}
function Ga() {
return '<svg class="mc-anim" viewBox="0 0 260 130" role="img" aria-label="Calculando"><path d="M20 112 H240" stroke="#c9d3de" stroke-width="2"/>' +
'<path class="mc-tr" d="M50 112 V60 L130 30 L210 60 V112" fill="none" stroke="#0d6ebd" stroke-width="5" stroke-linejoin="round"/>' +
'<path class="mc-tr2" d="M50 112 V64 L130 36 L210 64 V112" fill="none" stroke="#e9a23b" stroke-width="2" stroke-dasharray="4 5" stroke-linejoin="round"/>' +
'<circle cx="130" cy="30" r="5" fill="#e9a23b"/></svg>';
}
function Ha() {
if (!b || b.getElementById("mc-css")) return;
var Sc = b.createElement("style"); Sc.id = "mc-css";
Sc.textContent = [
".mc-veu{position:fixed;inset:0;z-index:49;background:rgba(9,20,33,.5);display:flex;align-items:center;justify-content:center;padding:18px;animation:mcIn .16s ease}",
"@keyframes mcIn{from{opacity:0}to{opacity:1}}",
".mc-jan{--mc-bg:#f3f6fa;--mc-sup:#fff;--mc-sup2:#eef3f8;--mc-linha:#d8e1ea;--mc-linha2:#bfccd9;--mc-tx:#13202e;--mc-tx2:#55677a;--mc-navy:#0f2740;--mc-aco:#0d6ebd;--mc-ambar:#e9a23b;--mc-ambar2:#a86a10;--mc-ok:#15803d;--mc-aviso:#aa6200;--mc-erro:#c81e25;",
"width:min(1240px,100%);height:min(840px,100%);display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:var(--mc-bg);border-radius:16px;overflow:hidden;color:var(--mc-tx);",
"font-family:var(--fonte,'Segoe UI',system-ui,sans-serif);font-size:13.5px;line-height:1.45;box-shadow:0 30px 90px rgba(4,12,24,.5),0 0 0 1px rgba(255,255,255,.05);animation:mcPop .2s cubic-bezier(.16,1,.3,1)}",
"@keyframes mcPop{from{transform:translateY(8px) scale(.99);opacity:.6}to{transform:none;opacity:1}}",
"[data-tema='dark'] .mc-jan{--mc-bg:#0e1824;--mc-sup:#142130;--mc-sup2:#1b2b3c;--mc-linha:#28394b;--mc-linha2:#3a4f65;--mc-tx:#e3ecf5;--mc-tx2:#9db0c4}",
".mc-jan *{box-sizing:border-box} .mc-jan:focus{outline:none}",
".mc-cab{display:flex;align-items:center;gap:14px;padding:13px 18px 13px 20px;background:linear-gradient(120deg,#0f2740 0%,#173a5e 62%,#1d4a74 100%);color:#fff;position:relative}",
".mc-cab::after{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,#e9a23b,#f3c26f 40%,transparent 75%)}",
".mc-logo{width:38px;height:38px;border-radius:10px;background:rgba(255,255,255,.1);display:grid;place-items:center;flex:none}",
".mc-cab h2{margin:0;font-size:17px;font-weight:700;letter-spacing:-.2px;color:#fff}",
".mc-cab p{margin:1px 0 0;font-size:12px;color:#a9c3dc}",
".mc-cab .mc-esp{flex:1}",
".mc-cb{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 12px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e6eff8;font:600 12.5px inherit;cursor:pointer}",
".mc-cb:hover{background:rgba(255,255,255,.14)} .mc-cb svg{stroke:currentColor} .mc-cb.x{width:34px;padding:0;justify-content:center}",
".mc-corpo{display:grid;grid-template-columns:244px minmax(0,1fr);min-height:0}",
".mc-corpo.cheio{grid-template-columns:minmax(0,1fr)}",
".mc-trilho{background:var(--mc-sup);border-right:1px solid var(--mc-linha);padding:14px 10px;overflow:auto;display:flex;flex-direction:column;gap:2px}",
".mc-trilho .mc-tt{font-size:10.5px;font-weight:700;letter-spacing:.7px;text-transform:uppercase;color:var(--mc-tx2);padding:4px 10px 8px}",
".mc-passo{display:grid;grid-template-columns:30px 1fr;gap:10px;align-items:start;width:100%;text-align:left;background:none;border:0;border-radius:10px;padding:9px 10px;cursor:pointer;color:inherit;font:inherit;position:relative}",
".mc-passo:hover{background:var(--mc-sup2)}",
".mc-passo .mc-n{width:28px;height:28px;border-radius:50%;border:2px solid var(--mc-linha2);display:grid;place-items:center;font-weight:700;font-size:12.5px;color:var(--mc-tx2);background:var(--mc-sup)}",
".mc-passo.feito .mc-n{border-color:var(--mc-ok);color:var(--mc-ok);background:#e9f6ee}",
".mc-passo.ativo{background:#e7f0f9} [data-tema='dark'] .mc-passo.ativo{background:#1d3248}",
".mc-passo.ativo .mc-n{border-color:var(--mc-navy);background:var(--mc-navy);color:#fff}",
".mc-passo.ativo::before{content:'';position:absolute;left:-10px;top:10px;bottom:10px;width:3px;border-radius:0 3px 3px 0;background:var(--mc-ambar)}",
".mc-passo b{display:block;font-size:13.5px;font-weight:650;color:var(--mc-tx)} .mc-passo small{display:block;font-size:11.5px;color:var(--mc-tx2);margin-top:1px;line-height:1.35}",
".mc-passo.falta small{color:var(--mc-aviso)}",
".mc-trilho .mc-rodape{margin-top:auto;padding:12px 10px 4px;font-size:11.5px;color:var(--mc-tx2);border-top:1px dashed var(--mc-linha)}",
".mc-palco{overflow:auto;padding:22px 26px 34px;min-height:0;scroll-behavior:smooth}",
".mc-ph{display:flex;align-items:flex-end;gap:16px;margin:0 0 16px}",
".mc-ph h3{margin:0;font-size:21px;font-weight:700;letter-spacing:-.3px} .mc-ph p{margin:3px 0 0;color:var(--mc-tx2);font-size:13px;max-width:760px}",
".mc-ph .mc-cont{margin-left:auto;font-size:11.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--mc-tx2);white-space:nowrap}",
".mc-duas{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);gap:18px;align-items:start}",
".mc-vivo{position:sticky;top:0}",
".mc-card{background:var(--mc-sup);border:1px solid var(--mc-linha);border-radius:13px;padding:15px 17px;margin:0 0 14px;box-shadow:0 1px 2px rgba(16,32,48,.04)}",
".mc-card>h4{margin:0 0 3px;font-size:14.5px;font-weight:700;display:flex;align-items:center;gap:8px}",
".mc-card>h4 .mc-tag{margin-left:auto}",
".mc-exp{margin:0 0 12px;font-size:12.5px;color:var(--mc-tx2)}",
".mc-campos{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px 14px}",
".mc-campo{display:flex;flex-direction:column;gap:4px;min-width:0}",
".mc-campo>label{font-size:12px;font-weight:650;color:var(--mc-tx2);display:flex;align-items:center;gap:6px}",
".mc-in{display:flex;align-items:stretch;border:1px solid var(--mc-linha2);border-radius:9px;background:var(--mc-sup);overflow:hidden;transition:border-color .12s,box-shadow .12s}",
".mc-in:focus-within{border-color:var(--mc-aco);box-shadow:0 0 0 3px rgba(13,110,189,.16)}",
".mc-in input,.mc-in select{border:0;outline:0;padding:8px 10px;font:inherit;font-size:14.5px;font-variant-numeric:tabular-nums;width:100%;min-width:0;background:transparent;color:var(--mc-tx)}",
".mc-in select{font-size:13.5px;cursor:pointer}",
".mc-un{padding:0 10px;display:grid;place-items:center;background:var(--mc-sup2);color:var(--mc-tx2);font-size:12px;border-left:1px solid var(--mc-linha);white-space:nowrap}",
".mc-campo small{font-size:11.5px;color:var(--mc-tx2)} .mc-campo em.mc-erro{font-style:normal;font-size:11.5px;color:var(--mc-erro);min-height:0}",
".mc-campo.invalido .mc-in{border-color:var(--mc-erro);box-shadow:0 0 0 3px rgba(200,30,37,.12)}",
".mc-i{width:17px;height:17px;border-radius:50%;border:1px solid var(--mc-linha2);background:var(--mc-sup);color:var(--mc-aco);font:700 10.5px/15px Georgia,serif;display:inline-grid;place-items:center;cursor:help;padding:0;flex:none}",
".mc-i:hover,.mc-i:focus-visible{background:var(--mc-aco);color:#fff;border-color:var(--mc-aco)}",
".mc-seg{display:inline-flex;background:var(--mc-sup2);border-radius:10px;padding:3px;gap:3px;flex-wrap:wrap}",
".mc-seg button{border:0;background:transparent;padding:7px 13px;border-radius:8px;font:600 13px inherit;color:var(--mc-tx2);cursor:pointer}",
".mc-seg button[aria-pressed='true']{background:var(--mc-sup);color:var(--mc-navy);box-shadow:0 1px 3px rgba(0,0,0,.14)} [data-tema='dark'] .mc-seg button[aria-pressed='true']{color:#fff}",
".mc-ops{display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:10px}",
".mc-ops.larg{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}",
".mc-op{border:1.5px solid var(--mc-linha);border-radius:12px;background:var(--mc-sup);padding:7px 7px 9px;cursor:pointer;text-align:left;display:flex;flex-direction:column;gap:5px;font:inherit;color:inherit;transition:border-color .12s,box-shadow .12s,transform .12s}",
".mc-op:hover{border-color:var(--mc-linha2);transform:translateY(-1px)}",
".mc-op[aria-pressed='true']{border-color:var(--mc-aco);box-shadow:0 0 0 3px rgba(13,110,189,.15);background:#f6faff} [data-tema='dark'] .mc-op[aria-pressed='true']{background:#18324a}",
".mc-op svg{width:100%;height:auto;display:block;border-radius:8px}",
".mc-op b{font-size:12.8px;padding:0 3px} .mc-op span{font-size:11.3px;color:var(--mc-tx2);line-height:1.35;padding:0 3px}",
".mc-op .mc-val{font-variant-numeric:tabular-nums;font-weight:700;color:var(--mc-aco)}",
".mc-ops.q4{grid-template-columns:repeat(4,minmax(0,1fr))} .mc-ops.q3{grid-template-columns:repeat(3,minmax(0,1fr))}",
".mc-ops.q3 .mc-op svg{max-height:96px;object-fit:contain}",
".mc-lista{display:flex;flex-direction:column;gap:8px}",
".mc-li{display:grid;grid-template-columns:88px 1fr auto;gap:12px;align-items:center;border:1.5px solid var(--mc-linha);border-radius:12px;padding:7px 12px 7px 7px;background:var(--mc-sup);cursor:pointer;text-align:left;font:inherit;color:inherit;width:100%;transition:border-color .12s,box-shadow .12s}",
".mc-li.mc-li-larga{grid-template-columns:118px 1fr 20px}",
".mc-li svg{width:100%;height:auto;display:block;border-radius:8px}",
".mc-li:hover{border-color:var(--mc-linha2)} .mc-li[aria-pressed='true']{border-color:var(--mc-aco);box-shadow:0 0 0 3px rgba(13,110,189,.15);background:#f6faff} [data-tema='dark'] .mc-li[aria-pressed='true']{background:#18324a}",
".mc-li b{display:block;font-size:13px;color:var(--mc-tx)} .mc-li span{font-size:11.8px;color:var(--mc-tx2)}",
".mc-li .mc-val{font-weight:800;color:var(--mc-aco);font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums}",
".mc-marca{width:18px;height:18px;border-radius:50%;border:2px solid var(--mc-linha2);display:inline-block;box-sizing:border-box}",
".mc-li[aria-pressed='true'] .mc-marca{border:5px solid var(--mc-aco)}",
".mc-campos.um{grid-template-columns:1fr}",
".mc-papel{background:#fff;border:1px solid var(--mc-linha);border-radius:13px;padding:10px 12px 8px;margin-bottom:12px;background-image:linear-gradient(#f1f4f8 1px,transparent 1px),linear-gradient(90deg,#f1f4f8 1px,transparent 1px);background-size:18px 18px;color:#1d2733}",
".mc-papel svg{display:block;width:100%;height:auto}",
".mc-papel .mc-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:11.5px;color:#4b5b6b;padding:6px 2px 2px}",
".mc-papel .mc-leg i{display:inline-block;width:14px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px;border:1px solid rgba(0,0,0,.25)}",
".mc-num{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px}",
".mc-numero{flex:1 1 110px;background:var(--mc-sup2);border-radius:10px;padding:9px 11px}",
".mc-numero small{display:block;font-size:11px;font-weight:700;letter-spacing:.3px;color:var(--mc-tx2)}",
".mc-numero b{font-size:17px;font-variant-numeric:tabular-nums}",
".mc-v0{display:flex;align-items:center;gap:14px}",
".mc-v0 .mc-gr{font-size:40px;font-weight:800;letter-spacing:-1px;color:var(--mc-navy);line-height:1} [data-tema='dark'] .mc-v0 .mc-gr{color:#fff}",
".mc-v0 .mc-gr small{font-size:15px;font-weight:700;margin-left:3px;color:var(--mc-tx2)}",
".mc-cadeia{font-size:12.5px;color:var(--mc-tx2);background:var(--mc-sup2);border-radius:9px;padding:9px 11px;margin-top:10px;font-variant-numeric:tabular-nums}",
".mc-cadeia b{color:var(--mc-tx)}",
".mc-busca{display:flex;gap:8px}",
".mc-busca .mc-in{flex:1}",
".mc-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:99px;font-size:11.5px;font-weight:650;background:var(--mc-sup2);color:var(--mc-tx2);white-space:nowrap}",
".mc-chip.ok{background:#e6f5ec;color:#126b33} .mc-chip.aviso{background:#fdf1dc;color:#8a5200} .mc-chip.erro{background:#fde6e6;color:#a3181e} .mc-chip.info{background:#e5f0fa;color:#0b5a99}",
"[data-tema='dark'] .mc-chip.ok{background:#173b27;color:#8fe0b0} [data-tema='dark'] .mc-chip.aviso{background:#3d2e12;color:#f5cf86} [data-tema='dark'] .mc-chip.erro{background:#43191c;color:#ffaaaa} [data-tema='dark'] .mc-chip.info{background:#16324d;color:#9fd0ff}",
".mc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}",
".mc-chips button{border:1px solid var(--mc-linha);background:var(--mc-sup);border-radius:99px;padding:5px 11px;font:600 12px inherit;color:var(--mc-tx2);cursor:pointer}",
".mc-chips button[aria-pressed='true']{background:var(--mc-navy);border-color:var(--mc-navy);color:#fff}",
".mc-res{display:flex;flex-direction:column;gap:6px;margin-top:10px}",
".mc-res button{text-align:left;border:1px solid var(--mc-linha);background:var(--mc-sup);border-radius:9px;padding:8px 10px;font:inherit;font-size:12.5px;cursor:pointer;color:inherit}",
".mc-res button:hover{border-color:var(--mc-aco)}",
".mc-bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--mc-linha2);background:var(--mc-sup);color:var(--mc-tx);padding:9px 15px;border-radius:10px;font:650 13.5px inherit;cursor:pointer;white-space:nowrap}",
".mc-bt:hover{background:var(--mc-sup2)} .mc-bt svg{stroke:currentColor}",
".mc-bt.pri{background:var(--mc-aco);border-color:var(--mc-aco);color:#fff} .mc-bt.pri:hover{background:#0b5fa3}",
".mc-bt.cta{background:linear-gradient(135deg,#0d6ebd,#0a58a0);border:0;color:#fff;padding:12px 24px;font-size:15px;border-radius:12px;box-shadow:0 6px 18px rgba(13,110,189,.35)}",
".mc-bt.ghost{background:transparent;border-color:transparent;color:var(--mc-aco)} .mc-bt.ghost:hover{background:var(--mc-sup2)}",
".mc-bt[disabled]{opacity:.45;cursor:not-allowed;box-shadow:none}",
".mc-bt:focus-visible,.mc-op:focus-visible,.mc-passo:focus-visible,.mc-li:focus-visible,.mc-cb:focus-visible{outline:3px solid rgba(13,110,189,.5);outline-offset:2px}",
".mc-rod{display:flex;align-items:center;gap:10px;padding:11px 18px;border-top:1px solid var(--mc-linha);background:var(--mc-sup)}",
".mc-rod .mc-msg{flex:1;font-size:12.5px;color:var(--mc-tx2);min-width:0}",
".mc-rod .mc-msg.erro{color:var(--mc-erro)}",
".mc-faces{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}",
".mc-faces .mc-op{padding:9px 8px;align-items:center;text-align:center}",
".mc-mini{width:46px;height:32px;border-radius:6px;border:1px solid rgba(0,0,0,.18)}",
".mc-portao{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:8px;align-items:start;background:var(--mc-sup2);border-radius:10px;padding:9px;margin-top:8px}",
".mc-portao label.mc-ck{grid-column:1/-1;display:flex;align-items:center;gap:7px;font-size:12px;color:var(--mc-tx)}",
".mc-cores{display:flex;flex-wrap:wrap;gap:6px}",
".mc-cor{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--mc-linha);border-radius:99px;padding:3px 9px 3px 4px;font-size:11.5px;background:var(--mc-sup)}",
".mc-cor i{width:16px;height:16px;border-radius:50%;border:1px solid rgba(0,0,0,.2);display:inline-block}",
".mc-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}",
".mc-links a{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:650;color:var(--mc-aco);text-decoration:none;border:1px solid var(--mc-linha);border-radius:9px;padding:6px 10px;background:var(--mc-sup)}",
".mc-links a:hover{border-color:var(--mc-aco)}",
".mc-grande{font-size:30px;font-weight:800;letter-spacing:-.6px;font-variant-numeric:tabular-nums;color:var(--mc-navy)} [data-tema='dark'] .mc-grande{color:#fff}",
".mc-grande small{font-size:14px;font-weight:700;color:var(--mc-tx2);margin-left:4px}",
".mc-rev{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px;margin-top:14px}",
".mc-topo-rev{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:14px;align-items:stretch}",
".mc-topo-rev>.mc-papel{margin:0;display:flex;align-items:center}",
".mc-cta{display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 0 2px}",
".mc-rev .mc-card{margin:0} .mc-rev dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:8px 0 0;font-size:12.8px} .mc-rev dt{color:var(--mc-tx2)} .mc-rev dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}",
".mc-ed{margin-left:auto;font-size:12px;font-weight:650;color:var(--mc-aco);background:none;border:0;cursor:pointer;padding:2px 6px;border-radius:6px} .mc-ed:hover{background:var(--mc-sup2)}",
".mc-decide{columns:2;column-gap:22px;margin:6px 0 0;padding:0;list-style:none;font-size:12.6px}",
".mc-decide li{break-inside:avoid;padding:5px 0 5px 22px;position:relative;color:var(--mc-tx)}",
".mc-decide li::before{content:'';position:absolute;left:3px;top:10px;width:9px;height:9px;border-radius:50%;background:var(--mc-ambar);box-shadow:0 0 0 3px #fdf1dc}",
".mc-avisos{margin:0;padding:0;list-style:none}",
".mc-avisos li{display:flex;gap:9px;align-items:flex-start;padding:7px 10px;border-radius:9px;background:#fdf6e9;color:#6f4500;font-size:12.6px;margin-bottom:6px} [data-tema='dark'] .mc-avisos li{background:#3a2c12;color:#f5d9a6}",
".mc-avisos li.erro{background:#fdeceb;color:#8f1c1f}",
".mc-prog{max-width:660px;margin:4px auto 0;text-align:center}",
".mc-prog h3{font-size:21px;margin:2px 0 4px} .mc-prog p{color:var(--mc-tx2);margin:0}",
".mc-anim{width:220px;max-width:70%;height:auto}",
".mc-anim .mc-tr{stroke-dasharray:420;stroke-dashoffset:420;animation:mcDesenha 2.2s ease-in-out infinite}",
".mc-anim .mc-tr2{animation:mcPisca 1.1s ease-in-out infinite alternate}",
"@keyframes mcDesenha{0%{stroke-dashoffset:420}55%{stroke-dashoffset:0}100%{stroke-dashoffset:-420}}",
"@keyframes mcPisca{from{opacity:.25}to{opacity:1}}",
".mc-barra{height:9px;border-radius:99px;background:var(--mc-sup2);overflow:hidden;position:relative}",
".mc-barra>i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#2fb36a,#15803d);transition:width .4s ease}",
".mc-barra.aviso>i{background:linear-gradient(90deg,#f0b55a,#c98418)} .mc-barra.erro>i{background:linear-gradient(90deg,#ef5350,#c81e25)}",
".mc-barra.corre>i{width:38%;animation:mcCorre 1.3s ease-in-out infinite;background:linear-gradient(90deg,transparent,#0d6ebd,transparent)}",
"@keyframes mcCorre{from{left:-40%}to{left:100%}}",
".mc-etapas{list-style:none;margin:14px auto 0;padding:0;max-width:560px;text-align:left}",
".mc-etapas li{display:flex;gap:11px;align-items:center;padding:6px 12px;border-radius:10px;color:var(--mc-tx2);font-size:13px}",
".mc-etapas li i{width:20px;height:20px;border-radius:50%;border:2px solid var(--mc-linha2);flex:none;display:grid;place-items:center}",
".mc-etapas li.feito{color:var(--mc-tx)} .mc-etapas li.feito i{border-color:var(--mc-ok);background:var(--mc-ok)}",
".mc-etapas li.feito i::after{content:'';width:6px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) translate(-1px,-1px)}",
".mc-etapas li.agora{background:#e7f0f9;color:var(--mc-tx);font-weight:650} [data-tema='dark'] .mc-etapas li.agora{background:#1d3248}",
".mc-etapas li.agora i{border-color:var(--mc-aco);border-top-color:transparent;animation:mcGira .8s linear infinite}",
"@keyframes mcGira{to{transform:rotate(360deg)}}",
".mc-heroi{display:flex;align-items:center;gap:18px;padding:18px 22px;border-radius:15px;background:linear-gradient(120deg,#0f2740,#1a4672);color:#fff;margin-bottom:14px;position:relative;overflow:hidden}",
".mc-heroi::after{content:'';position:absolute;right:-60px;top:-80px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(233,162,59,.22),transparent 70%)}",
".mc-heroi h3{margin:0;font-size:20px;letter-spacing:-.3px} .mc-heroi p{margin:3px 0 0;color:#b9cfe4;font-size:12.8px}",
".mc-selo{flex:none;display:inline-flex;align-items:center;gap:8px;font-weight:800;letter-spacing:.9px;font-size:13px;padding:9px 15px;border-radius:99px;background:#1e9b55;color:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.08)}",
".mc-selo.erro{background:#d23a3a} .mc-selo.aviso{background:#c98418}",
".mc-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:14px}",
".mc-kpi{background:var(--mc-sup);border:1px solid var(--mc-linha);border-radius:13px;padding:12px 14px;position:relative}",
".mc-kpi small{display:block;font-size:10.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--mc-tx2)}",
".mc-kpi b{display:block;font-size:23px;font-weight:800;letter-spacing:-.4px;font-variant-numeric:tabular-nums;margin-top:3px}",
".mc-kpi span{font-size:11.8px;color:var(--mc-tx2)}",
".mc-tab{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}",
".mc-tab th{text-align:left;font-size:10.5px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;color:var(--mc-tx2);padding:8px 10px;border-bottom:1px solid var(--mc-linha)}",
".mc-tab td{padding:10px;border-bottom:1px solid var(--mc-linha);vertical-align:middle}",
".mc-tab tr:last-child td{border-bottom:0} .mc-tab td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap} .mc-tab th.n{text-align:right}",
".mc-tab .mc-perfil{font-weight:700}",
".mc-ap{display:grid;grid-template-columns:1fr 54px;gap:10px;align-items:center;min-width:170px}",
".mc-ap b{font-variant-numeric:tabular-nums;text-align:right;font-size:13px}",
".mc-dec{display:grid;grid-template-columns:34px 1fr;gap:12px;padding:11px 2px;border-bottom:1px dashed var(--mc-linha)}",
".mc-dec:last-child{border-bottom:0}",
".mc-dec .mc-di{width:32px;height:32px;border-radius:9px;background:#fdf1dc;color:#a86a10;display:grid;place-items:center;font-weight:800;font-size:13px}",
".mc-dec b{font-size:12px;letter-spacing:.4px;text-transform:uppercase;color:var(--mc-tx2)} .mc-dec p{margin:1px 0 0;font-size:13.2px}",
".mc-dec .mc-pq{display:block;margin-top:3px;font-size:12.3px;color:var(--mc-tx2)} .mc-dec .mc-pq::before{content:'Por quê: ';font-weight:700;color:var(--mc-ambar2)}",
".mc-prob{border:1px solid #f0c7c7;background:#fff7f7;border-radius:13px;padding:14px 16px;margin-bottom:12px} [data-tema='dark'] .mc-prob{background:#2e1719;border-color:#5b2a2d}",
".mc-prob h5{margin:0 0 4px;font-size:14px;color:#a3181e;display:flex;gap:8px;align-items:center} [data-tema='dark'] .mc-prob h5{color:#ff9d9d}",
".mc-prob p{margin:0;font-size:13px}",
".mc-sols{display:flex;flex-wrap:wrap;gap:8px;margin-top:11px}",
".mc-acoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;width:100%}",
".mc-modelos{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}",
".mc-mod{border:1px solid var(--mc-linha);border-radius:14px;background:var(--mc-sup);overflow:hidden;display:flex;flex-direction:column;cursor:pointer;text-align:left;padding:0;font:inherit;color:inherit;transition:transform .14s,box-shadow .14s,border-color .14s}",
".mc-mod:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(15,39,64,.14);border-color:var(--mc-linha2)}",
".mc-mod .mc-fig{background:linear-gradient(180deg,#eaf1f8,#f8fbfd);padding:8px 10px 2px;border-bottom:1px solid var(--mc-linha)}",
".mc-mod .mc-fig svg{display:block;width:100%;height:auto}",
".mc-mod .mc-mc{padding:11px 14px 14px;display:flex;flex-direction:column;gap:6px;flex:1}",
".mc-mod b{font-size:14.5px} .mc-mod p{margin:0;font-size:12.3px;color:var(--mc-tx2);flex:1}",
".mc-mod .mc-ds{display:flex;flex-wrap:wrap;gap:6px}",
".mc-mod .mc-usar{margin-top:4px;font-weight:700;font-size:12.5px;color:var(--mc-aco)}",
".mc-mod.atual{border-color:var(--mc-ambar);box-shadow:0 0 0 3px rgba(233,162,59,.2)}",
".mc-normas{display:grid;gap:12px}",
".mc-norma{display:grid;grid-template-columns:180px 1fr 200px;gap:16px;align-items:start;background:var(--mc-sup);border:1px solid var(--mc-linha);border-radius:13px;padding:14px 16px}",
".mc-norma .mc-cod{font-size:16px;font-weight:800;letter-spacing:-.2px;color:var(--mc-navy)} [data-tema='dark'] .mc-norma .mc-cod{color:#fff}",
".mc-norma .mc-cod small{display:block;font-size:11.5px;font-weight:600;color:var(--mc-tx2);letter-spacing:0;margin-top:3px}",
".mc-norma h5{margin:0 0 3px;font-size:13.5px} .mc-norma p{margin:0;font-size:12.3px;color:var(--mc-tx2)}",
".mc-norma dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:8px 0 0;font-size:12.3px} .mc-norma dt{color:var(--mc-tx2)} .mc-norma dd{margin:0;font-weight:600}",
".mc-norma .mc-sit{display:flex;flex-direction:column;gap:6px;align-items:flex-start}",
".mc-pend{display:flex;gap:12px;align-items:flex-start;background:#fff8ea;border:1px solid #f1d9a8;border-radius:13px;padding:13px 15px;color:#6b4200;font-size:13px;margin-bottom:12px} [data-tema='dark'] .mc-pend{background:#33260f;border-color:#5a4520;color:#f3d9a5}",
".mc-vazio{text-align:center;padding:50px 20px;color:var(--mc-tx2)}",
".mc-ph .mc-bt{margin-left:auto;flex:none}",
".mc-guia{max-width:980px}",
".mc-guia .acg{font-size:13.4px;line-height:1.55;color:var(--mc-tx)} .mc-guia .acg>h3:first-of-type{display:none}",
".mc-guia .acg>p{color:var(--mc-tx2);margin:0 0 4px} .mc-guia .acg h3{font-size:15px;margin:22px 0 8px;color:var(--mc-tx)}",
".mc-guia .acg .guia{list-style:none;counter-reset:mcp;padding:0;margin:12px 0 0}",
".mc-guia .acg .guia>li{counter-increment:mcp;position:relative;margin:0 0 10px;padding:11px 14px 11px 54px;border:1px solid var(--mc-linha);border-radius:11px;background:var(--mc-sup2)}",
".mc-guia .acg .guia>li::before{content:counter(mcp);position:absolute;left:14px;top:10px;width:28px;height:28px;border-radius:50%;background:var(--mc-aco);color:#fff;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center}",
".mc-guia .acg .tit{font-size:14.2px;margin:3px 0 6px} .mc-guia .acg .onde{color:var(--mc-tx2);opacity:1}",
".mc-guia .acg .conf{margin-top:6px;padding:6px 10px;border-left:3px solid var(--mc-ok);background:rgba(21,128,61,.07);border-radius:0 7px 7px 0}",
".mc-guia .acg .acf{color:var(--mc-aviso)} .mc-guia .acg code{background:var(--mc-sup);border:1px solid var(--mc-linha);border-radius:5px;padding:0 4px}",
".mc-guia .acg table{background:var(--mc-sup);font-size:12.4px} .mc-guia .acg th{background:var(--mc-sup2);color:var(--mc-tx2);font-weight:600} .mc-guia .acg th,.mc-guia .acg td{border-color:var(--mc-linha);padding:5px 7px}",
".mc-guia .acg .probs{padding-left:20px} .mc-guia .acg .probs li{margin:6px 0}",
"[data-tema='dark'] .mc-guia .acg .conf{background:rgba(34,197,94,.1)} [data-tema='dark'] .mc-guia .acg .acf{color:#f3c26f}",
".mc-toast-acao{margin-left:10px;padding:3px 10px;border-radius:7px;border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.16);color:#fff;font:inherit;font-weight:700;cursor:pointer;pointer-events:auto;white-space:nowrap}",
".mc-toast-acao:hover{background:rgba(255,255,255,.28)} .mc-toast-acao:focus-visible{outline:2px solid #fff;outline-offset:2px}",
".mc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}",
"@media (max-width:980px){.mc-topo-rev{grid-template-columns:1fr}.mc-ops.q4{grid-template-columns:repeat(2,minmax(0,1fr))}.mc-corpo{grid-template-columns:1fr}.mc-trilho{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--mc-linha);padding:8px}.mc-trilho .mc-tt,.mc-trilho .mc-rodape{display:none}.mc-passo{min-width:170px}.mc-duas,.mc-rev{grid-template-columns:1fr}.mc-vivo{position:static}.mc-norma{grid-template-columns:1fr}.mc-faces{grid-template-columns:repeat(3,minmax(0,1fr))}.mc-decide{columns:1}}",
"@media (max-width:640px){.mc-veu{padding:0}.mc-jan{border-radius:0;height:100%}.mc-palco{padding:16px}.mc-cab p{display:none}}",
"@media (prefers-reduced-motion:reduce){.mc-veu,.mc-jan,.mc-anim .mc-tr,.mc-anim .mc-tr2,.mc-barra.corre>i,.mc-etapas li.agora i{animation:none}}"
].join("\n");
(b.head || b.documentElement).appendChild(Sc);
}
var Ia = {
est: null, passo: 1, modo: "assistente", face: "frente", r: null, rTempo: 0, salvo: null, salvoEm: 0, busca: null, buscando: false,
calc: null, modo_calc: null, foco: null, msgErro: "", raiz: null
};
function Ja() { return b ? b.getElementById("mc-veu") : null; }
function Ka() {
Ha();
if (!Ia.est) {
var Sc = P();
Ia.salvo = Sc;
Ia.est = Sc ? l(h(L), Sc.estado) : S();
}
var Tc = Ja();
if (Tc) return Tc;
Tc = b.createElement("div");
Tc.id = "mc-veu"; Tc.className = "mc-veu";
Tc.innerHTML = '<div class="mc-jan" role="dialog" aria-modal="true" aria-labelledby="mc-tit" tabindex="-1"></div>';
b.body.appendChild(Tc);
Kc(Tc); Nc();
return Tc;
}
function La() {
var Sc = Ja(); if (!Sc) return;
if (Ia.calc && Ia.calc.rodando) { if (!a.confirm("O cálculo está rodando. Fechar e cancelar?")) return; Cb(); }
R(true);
Gc();
if (a.DicaRica) DicaRica.esconder();
Sc.remove();
}
function Ma() { if (Ia.obra !== r()) { Ia.obra = r(); Ia.est = null; Ia.r = null; Ia.busca = null; } }
function Na(Sc, Tc) {
var Uc = s();
return '<header class="mc-cab"><div class="mc-logo">' +
'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f3c26f" stroke-width="2" stroke-linejoin="round"><path d="M3 20V9l9-5 9 5v11"/><path d="M3 9h18" stroke="#9fc2e4"/><path d="M8 20v-6h8v6" stroke="#9fc2e4"/></svg></div>' +
'<div><h2 id="mc-tit">Cálculo do galpão de aço</h2><p>' + e((Uc && Uc.nome ? Uc.nome + " · " : "") + (Sc || "NBR 8800 · NBR 6123 · NBR 6120 · NBR 8681 · NBR 14762")) + "</p></div>" +
'<span class="mc-esp"></span>' + (Tc ? "" :
(a.MetalCalcLivreUI ? '<button class="mc-cb" data-mc-acao="livre" title="Calcular a estrutura desenhada no modelo (mezanino, passarela, pórtico avulso, cobertura simples)">' + t("estrutura", 15) + " Estrutura desenhada</button>" : "") +
'<button class="mc-cb" data-mc-acao="modelos" title="Galpões prontos para ajustar">' + t("camadas", 15) + " Modelos prontos</button>" +
'<button class="mc-cb" data-mc-acao="normas" title="As normas e edições que o cálculo usa">' + t("livro", 15) + " Normas</button>" +
(Ia.r ? '<button class="mc-cb" data-mc-acao="resultados" title="O último cálculo desta obra">' + t("grafico", 15) + " Resultado</button>" : "")) +
'<button class="mc-cb x" data-mc-acao="fechar" aria-label="Fechar" title="Fechar (Esc) — os dados ficam salvos na obra">' + (t("fechar", 16) || "✕") + "</button></header>";
}
function Oa() {
var Sc = ha(Ia.est), Tc = {};
Sc.falta.forEach(function (Uc) { Tc[Uc.passo] = true; });
return '<nav class="mc-trilho" aria-label="Passos"><div class="mc-tt">Passos do assistente</div>' + z.map(function (Uc) {
var Vc = Uc.n === Ia.passo ? " ativo" : (Uc.n < Ia.passo && !Tc[Uc.n] ? " feito" : "") + (Tc[Uc.n] && Uc.n !== Ia.passo ? " falta" : "");
return '<button class="mc-passo' + Vc + '" data-mc-acao="passo" data-mc-v="' + Uc.n + '"' + (Uc.n === Ia.passo ? ' aria-current="step"' : "") + '><span class="mc-n">' + (Vc.indexOf("feito") >= 0 ? "✓" : Uc.n) + '</span><span><b>' + e(Uc.titulo) + '</b><small data-mc-vivo="rt' + Uc.n + '">' + e(Pa(Uc.n)) + "</small></span></button>";
}).join("") + '<div class="mc-rodape"><span data-mc="salvo">' + (Ia.salvoEm ? t("check", 13) + " Salvo na obra" : "Os dados ficam salvos na obra") + "</span></div></nav>";
}
function Pa(Sc) {
var Tc = Ia.est, Uc = Tc.geometria;
if (Sc === 1) {
var Vc = $(Tc);
if (!_(Tc)) return "Falta o local da obra";
return (Tc.local.endereco ? Tc.local.endereco.split(",")[0] + " · " : "") + "V0 " + (Vc && Vc.ok ? i(Vc.v0, 0) : "—") + " m/s · cat. " + Tc.vento.categoria + " · S3 " + i(Qa(Tc.vento.grupoS3), 2);
}
if (Sc === 2) return i(d(Uc.vao), 1) + " × " + i(d(Uc.comprimento), 1) + " m · pé-direito " + i(d(Uc.peDireito), 1) + " m · " + i(d(Uc.inclinacaoPct), 0) + " %";
if (Sc === 3) { var Wc = {}; A.forEach(function ($c) { var ad = (Tc.fechamentos[$c.id] || {}).tipo; Wc[ad] = (Wc[ad] || 0) + 1; }); var Xc = Object.keys(Wc); if (Xc.length === 1) return (Xc[0] === "aberto" ? "Aberto" : wa(Xc[0])) + " nas 4 faces"; return Xc.map(function ($c) { return wa($c) + ": " + Wc[$c]; }).join(" · "); }
if (Sc === 4) { var Yc = fa(Tc); return Yc.telha ? (Yc.telha.modelo || "").replace(/^Telha /, "").slice(0, 34) + " · terças ≤ " + i(Yc.vaoTercas, 2) + " m" : "Escolha a telha"; }
if (Sc === 5) { var Zc = G.filter(function ($c) { return $c.id === Tc.perfis.familia; })[0]; return (Tc.perfis.modo === "manual" ? "Escolhidos" : "Automático") + " · " + (Zc ? Zc.nome.split(" — ")[0] : "") + " · " + Tc.acos.perfil; }
var _c = ha(Tc); return _c.ok ? (_c.atencao.length ? _c.atencao.length + " ponto(s) de atenção" : "Pronto para calcular") : "Falta: " + _c.falta.length + " item(ns)";
}
function Qa(Sc) { var Tc = v(), Uc = Tc && Tc.fatorS3 ? Tc.fatorS3(Sc) : null; return Uc ? Uc.valor : 1; }
function Ra() {
var Sc = Ka(), Tc = Sc.querySelector(".mc-jan");
var Uc = b.activeElement && Sc.contains(b.activeElement) ? Sa(b.activeElement) : null;
var Vc = (Sc.querySelector(".mc-palco") || {}).scrollTop || 0;
var Wc = "";
if (Ia.modo !== "vista") Gc();
if (Ia.modo === "assistente") Wc = Na() + '<div class="mc-corpo">' + Oa() + '<main class="mc-palco" data-mc-passo="' + Ia.passo + '">' + $a() + "</main></div>" + Ua();
else if (Ia.modo === "modelos") Wc = Na("Modelos prontos — escolha e ajuste") + '<div class="mc-corpo cheio"><main class="mc-palco" data-mc-modo="modelos">' + sb() + "</main></div>" + Ta('<button class="mc-bt" data-mc-acao="voltar-assistente">Voltar ao assistente</button>');
else if (Ia.modo === "calculando") Wc = Na("Calculando", true) + '<div class="mc-corpo cheio"><main class="mc-palco" data-mc-modo="calculando">' + Fb() + "</main></div>" + Ta('<button class="mc-bt" data-mc-acao="cancelar">Cancelar o cálculo</button>');
else if (Ia.modo === "resultado") Wc = Na("Resultado do cálculo") + '<div class="mc-corpo cheio"><main class="mc-palco" data-mc-modo="resultado">' + Ob(Ia.r) + "</main></div>" + dc();
else if (Ia.modo === "normas") Wc = Na("Normas configuradas") + '<div class="mc-corpo cheio"><main class="mc-palco" data-mc-modo="normas">' + ec() + "</main></div>" + Ta('<button class="mc-bt" data-mc-acao="voltar-assistente">Voltar ao assistente</button>' + (Ia.r ? '<button class="mc-bt" data-mc-acao="resultados">Ver o resultado</button>' : ""));
else if (Ia.modo === "cypeguia") Wc = Na("Como usar no CYPE 3D") + '<div class="mc-corpo cheio"><main class="mc-palco" data-mc-modo="cypeguia">' + zc() + "</main></div>" +
Ta('<button class="mc-bt" data-mc-acao="cype-guia-voltar">' + (Ia.cypeVolta === "fechar" ? "Fechar" : (Ac() === "resultado" ? "Voltar ao resultado" : "Voltar")) + "</button>");
else if (Ia.modo === "pranchas") Wc = Na("Pranchas do projeto executivo") + '<div class="mc-corpo cheio"><main class="mc-palco" data-mc-modo="pranchas">' + sc() + "</main></div>" + Ta('<button class="mc-bt" data-mc-acao="resultados">Voltar ao resultado</button><button class="mc-bt" data-mc-acao="pranchas-zip">Baixar todas (.zip)</button><button class="mc-bt" data-mc-acao="pranchas-dxf" title="Uma folha por DXF, no Padrão RA, com o carimbo RA: abre no AutoCAD e salva em DWG">DXF (.zip)</button><button class="mc-bt pri" data-mc-acao="pranchas-imprimir">Imprimir / salvar em PDF</button>');
else if (Ia.modo === "folha") Wc = Na("Pranchas do projeto executivo") + '<div class="mc-corpo cheio"><main class="mc-palco" data-mc-modo="folha">' + tc() + "</main></div>" + Ta('<button class="mc-bt" data-mc-acao="pranchas-voltar">Todas as folhas</button><button class="mc-bt" data-mc-acao="folha-nav" data-mc-v="-1">← Anterior</button><button class="mc-bt pri" data-mc-acao="folha-nav" data-mc-v="1">Próxima →</button>');
else if (Ia.modo === "vista") Wc = Na("Resultado em 3D") + '<div class="mc-corpo cheio"><main class="mc-palco" style="padding:0" data-mc-modo="vista"><div data-mc="vista3d" style="position:relative;width:100%;height:100%;min-height:420px"></div></main></div>' + Ta('<button class="mc-bt" data-mc-acao="resultados">Voltar ao resultado</button>');
Tc.innerHTML = Wc;
Tc.setAttribute("data-mc-modo", Ia.modo);
var Xc = Sc.querySelector(".mc-palco"); if (Xc && Ia.manterRolagem) Xc.scrollTop = Vc;
Ia.manterRolagem = false;
if (Uc) { var Yc = Sc.querySelector(Uc); if (Yc && Yc.focus) try { Yc.focus({ preventScroll: true }); } catch (Zc) { Yc.focus(); } }
if (!Sc.contains(b.activeElement)) { try { Tc.focus({ preventScroll: true }); } catch (Zc) { try { Tc.focus(); } catch (_c) {} } }
}
function Sa(Sc) {
if (Sc.getAttribute("data-mc-campo")) return '[data-mc-campo="' + Sc.getAttribute("data-mc-campo") + '"]';
if (Sc.getAttribute("data-mc-acao")) return '[data-mc-acao="' + Sc.getAttribute("data-mc-acao") + '"]' + (Sc.getAttribute("data-mc-v") != null ? '[data-mc-v="' + Sc.getAttribute("data-mc-v") + '"]' : "");
return null;
}
function Ta(Sc) { return '<footer class="mc-rod"><span class="mc-msg"></span>' + Sc + "</footer>"; }
function Ua() {
var Sc = ha(Ia.est), Tc = Ia.passo === z.length, Uc = "";
if (Tc) Uc = Sc.ok ? (Sc.atencao.length ? Sc.atencao.length + " ponto(s) de atenção — o cálculo segue com eles registrados." : "Tudo pronto: o sistema decide o resto e mostra o porquê de cada decisão.") : Sc.falta[0].texto;
else { var Vc = Sc.falta.filter(function (Wc) { return Wc.passo === Ia.passo; })[0]; Uc = Vc ? Vc.texto : "As decisões de norma (flambagem, travamentos, terças) ficam com o sistema."; }
return '<footer class="mc-rod"><span class="mc-msg' + (Tc && !Sc.ok ? " erro" : "") + '" data-mc="msg">' + e(Uc) + "</span>" +
(Ia.passo > 1 ? '<button class="mc-bt" data-mc-acao="voltar">' + (t("voltar", 15)) + " Voltar</button>" : "") +
(Tc ? '<button class="mc-bt cta" data-mc-acao="calcular"' + (Sc.ok ? "" : " disabled") + ">" + (t("raio", 16)) + " Calcular o galpão</button>"
: '<button class="mc-bt pri" data-mc-acao="proximo">Próximo ' + (t("avancar", 15)) + "</button>") + "</footer>";
}
var Va = 0;
var Wa = { "kN": "forca", "kN·m": "momento", "kN/m": "linear", "kN/m²": "superficie" };
function Xa(Sc, Tc, Uc, Vc) {
Vc = Vc || {};
var Wc = m(Ia.est, Sc), Xc = "mc-c" + (++Va);
return '<div class="mc-campo" data-mc-box="' + Sc + '"><label for="' + Xc + '">' + e(Tc) + (Vc.dica ? ' <button type="button" class="mc-i" data-dica="' + Vc.dica + '" data-dica-lado="direita" aria-label="Exemplo ilustrado: ' + e(Tc) + '">i</button>' : "") + "</label>" +
'<div class="mc-in"><input id="' + Xc + '" data-mc-campo="' + Sc + '" data-mc-tipo="' + (Vc.texto ? "txt" : "num") + '"' + (Wa[Uc] ? ' data-grandeza="' + Wa[Uc] + '"' : "") + (Vc.texto ? "" : ' inputmode="decimal"') + ' value="' + e(Vc.texto ? (Wc || "") : j(d(Wc, NaN))) + '"' +
(Vc.min != null ? ' data-mc-min="' + Vc.min + '"' : "") + (Vc.max != null ? ' data-mc-max="' + Vc.max + '"' : "") + (Vc.ph ? ' placeholder="' + e(Vc.ph) + '"' : "") + ' autocomplete="off">' + (Uc ? '<span class="mc-un">' + Uc + "</span>" : "") + "</div>" +
(Vc.exp ? "<small>" + Vc.exp + "</small>" : "") + '<em class="mc-erro" data-mc-erro="' + Sc + '"></em></div>';
}
function Ya(Sc, Tc, Uc, Vc) {
Vc = Vc || {};
var Wc = m(Ia.est, Sc), Xc = "mc-c" + (++Va);
return '<div class="mc-campo"><label for="' + Xc + '">' + e(Tc) + (Vc.dica ? ' <button type="button" class="mc-i" data-dica="' + Vc.dica + '" data-dica-lado="direita" aria-label="Exemplo ilustrado">i</button>' : "") + "</label>" +
'<div class="mc-in"><select id="' + Xc + '" data-mc-campo="' + Sc + '" data-mc-tipo="txt">' + Uc.map(function (Yc) { return '<option value="' + e(Yc[0]) + '"' + (String(Yc[0]) === String(Wc) ? " selected" : "") + ">" + e(Yc[1]) + "</option>"; }).join("") + "</select></div>" +
(Vc.exp ? "<small>" + Vc.exp + "</small>" : "") + "</div>";
}
function Za(Sc, Tc, Uc) { return '<div class="mc-seg" role="group">' + Uc.map(function (Vc) { return '<button type="button" data-mc-acao="' + Sc + '" data-mc-v="' + Vc[0] + '" aria-pressed="' + (String(Tc) === String(Vc[0])) + '"' + (Vc[2] ? ' data-dica="' + Vc[2] + '"' : "") + ">" + e(Vc[1]) + "</button>"; }).join("") + "</div>"; }
function _a(Sc, Tc, Uc) { return '<div class="mc-ph"><div><h3>' + e(Tc) + "</h3><p>" + Uc + '</p></div><span class="mc-cont">Passo ' + Sc + " de " + z.length + "</span></div>"; }
function $a() {
Va = 0;
if (Ia.passo === 1) return ab();
if (Ia.passo === 2) return eb();
if (Ia.passo === 3) return hb();
if (Ia.passo === 4) return lb();
if (Ia.passo === 5) return qb();
return rb();
}
function ab() {
var Sc = Ia.est, Tc = Sc.local, Uc = Sc.vento, Vc = isFinite(d(Tc.lat, NaN)) && isFinite(d(Tc.lon, NaN));
var Wc = _a(1, "Local e vento", "Diga onde é a obra: o sistema acha a velocidade básica do vento (V0) no mapa de isopletas da NBR 6123 e mostra o porquê. Depois, três escolhas com desenho.");
Wc += '<div class="mc-duas"><div>';
Wc += '<section class="mc-card"><h4>' + (t("alvo", 16)) + " Onde é a obra</h4>" +
'<p class="mc-exp">Endereço com cidade e estado, o link do Google Maps ou as coordenadas (ex.: −18,92, −48,28).</p>' +
'<div class="mc-busca"><div class="mc-in"><input data-mc-campo="local.texto" data-mc-tipo="txt" value="' + e(Tc.texto || "") + '" placeholder="Rua, número, cidade/UF · link do mapa · coordenadas" aria-label="Endereço da obra" autocomplete="off"></div>' +
'<button class="mc-bt pri" data-mc-acao="localizar"' + (Ia.buscando ? " disabled" : "") + ">" + (t("buscar", 15)) + (Ia.buscando ? " Procurando…" : " Localizar") + "</button></div>";
if (Ia.busca && Ia.busca.erro) Wc += '<p class="mc-exp" style="color:var(--mc-erro);margin:10px 0 0">' + e(Ia.busca.erro) + "</p>";
if (Ia.busca && f(Ia.busca.lista).length) Wc += '<div class="mc-res">' + Ia.busca.lista.map(function (Yc, Zc) { return '<button data-mc-acao="usar-endereco" data-mc-v="' + Zc + '">' + e(Yc.nome) + "</button>"; }).join("") + (Ia.busca.atrib ? '<small class="mc-exp" style="margin:0">' + e(Ia.busca.atrib) + "</small>" : "") + "</div>";
Wc += '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px">' + (Vc ? '<span class="mc-chip ok">' + t("check", 12) + " Obra em " + i(d(Tc.lat), 4) + "°; " + i(d(Tc.lon), 4) + "°" + (Tc.fonte ? " · " + e(Tc.fonte) : "") + "</span>" : '<span class="mc-chip aviso">Ainda sem local</span>') +
(Tc.endereco ? '<span class="mc-chip">' + e(Tc.endereco.slice(0, 70)) + "</span>" : "") + "</div>";
Wc += '<details style="margin-top:10px"' + (Vc ? "" : " open") + '><summary style="cursor:pointer;font-size:12.5px;color:var(--mc-tx2)">Coordenadas e V0 informado</summary><div class="mc-campos" style="margin-top:10px">' +
Xa("local.lat", "Latitude", "°", { min: -35, max: 6, exp: "Sul é negativo" }) + Xa("local.lon", "Longitude", "°", { min: -75, max: -32, exp: "Oeste é negativo" }) +
Xa("local.v0Manual", "V0 de estudo específico", "m/s", { min: 25, max: 60, exp: '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-mc-campo="local.usarV0" data-mc-tipo="bool"' + (Tc.usarV0 ? " checked" : "") + "> usar este V0 (NBR 6123, 5.1.2)</label>" }) + "</div></details></section>";
Wc += '<section class="mc-card"><h4>Topografia do terreno <span class="mc-chip">fator S1</span></h4><p class="mc-exp">O vento acelera no alto de morros e taludes e perde força no fundo de vales.</p><div class="mc-ops q4">' +
D.map(function (Yc) { return '<button class="mc-op" data-mc-acao="s1" data-mc-v="' + Yc.id + '" aria-pressed="' + (Uc.s1.tipo === Yc.id) + '">' + Ca(Yc.id) + "<b>" + Yc.nome + "</b><span>" + Yc.desc + "</span></button>"; }).join("") + "</div>";
if (Uc.s1.tipo === "talude" || Uc.s1.tipo === "morro") Wc += '<div class="mc-campos" style="margin-top:12px">' + Xa("vento.s1.theta", "Inclinação média da encosta", "°", { min: 0, max: 60, exp: "Ângulo θ do talude/morro" }) + Xa("vento.s1.d", "Desnível base–topo", "m", { min: 1, max: 500, exp: "Diferença d entre o pé e o topo" }) + "</div>";
Wc += "</section>";
Wc += '<section class="mc-card"><h4>Rugosidade em volta <span class="mc-chip">fator S2</span></h4><p class="mc-exp">O que há em volta da obra, na direção de onde vem o vento: quanto mais obstáculos, mais o vento perde força perto do chão.</p><div class="mc-lista">' +
E.map(function (Yc) { return '<button class="mc-li mc-li-larga" data-mc-acao="cat" data-mc-v="' + Yc.id + '" aria-pressed="' + (Uc.categoria === Yc.id) + '">' + Da(Yc.id) + "<span><b>" + Yc.nome + "</b><span>" + Yc.desc + '</span></span><span class="mc-marca" aria-hidden="true"></span></button>'; }).join("") + "</div></section>";
var Xc = bb();
Wc += '<section class="mc-card"><h4>Uso da edificação <span class="mc-chip">fator S3</span></h4><p class="mc-exp">A segurança exigida depende do que acontece se o galpão cair numa tempestade.</p><div class="mc-lista">' +
Xc.map(function (Yc) { return '<button class="mc-li" data-mc-acao="s3" data-mc-v="' + Yc.g + '" aria-pressed="' + (Number(Uc.grupoS3) === Yc.g) + '" title="' + e(Yc.norma) + '">' + Ea(Yc.fig) + "<span><b>" + (Yc.velho ? "Edição de 1988, grupo " : "Grupo ") + Yc.n + " — " + e(Yc.curto) + "</b><span>" + e(Yc.desc) + '</span></span><span class="mc-val">S3 = ' + i(Yc.s3, 2) + "</span></button>"; }).join("") + "</div></section>";
Wc += '</div><aside class="mc-vivo" data-mc-vivo="vento">' + db() + "</aside></div>";
return Wc;
}
function bb() {
var Sc = v(), Tc = Sc && Sc.TABELAS && Sc.TABELAS.TAB3_23, Uc = { 1: 1, 2: 6, 3: 2, 4: 3, 5: 5 }, Vc = Ia.est && Ia.est.vento.grupoS3;
if (!Tc) return F.map(function (Yc) { return { g: Yc.g, n: 3, fig: 2, s3: Yc.s3, curto: Yc.curto, desc: Yc.desc, norma: Yc.desc }; });
var Wc = [1, 2, 3, 4, 5].map(function (Yc) { return { g: 20230 + Yc, n: Yc, fig: Uc[Yc], s3: Tc[Yc].s3, curto: Tc[Yc].curto, desc: Tc[Yc].desc, norma: "NBR 6123:2023, Tabela 4" }; });
var Xc = Sc.fatorS3(Vc); if (Xc && Xc.edicao === "1988") Wc.push({ g: Xc.codigo, n: Xc.grupo, fig: Xc.grupo, velho: true, s3: Xc.valor, curto: "rever", desc: Sc.avisoS3(Vc), norma: "NBR 6123:1988, Tabela 3" });
return Wc;
}
var cb = { k: null, svg: "" };
function db() {
var Sc = Ia.est, Tc = Sc.local, Uc = isFinite(d(Tc.lat, NaN)) && isFinite(d(Tc.lon, NaN)), Vc = $(Sc), Wc = w(), Xc = "", Yc = "";
if (Uc && Wc && Wc.v0) {
var Zc = Wc.v0(d(Tc.lat), d(Tc.lon));
var _c = i(d(Tc.lat), 4) + "|" + i(d(Tc.lon), 4) + "|" + (Tc.endereco || "");
if (cb.k !== _c) { try { cb = { k: _c, svg: Wc.svgMapa(d(Tc.lat), d(Tc.lon), { largura: 520, rotulo: (Tc.endereco || "Obra").split(",")[0].slice(0, 28) }) }; } catch (ad) { cb = { k: _c, svg: "" }; } }
Xc += '<div class="mc-card"><div class="mc-v0"><div class="mc-gr" data-mc="v0">' + (Vc && Vc.ok ? i(Vc.v0, 0) : i(Zc.v0Adotado, 0)) + "<small>m/s</small></div><div><b>Velocidade básica do vento V0</b><br><span class=\"mc-exp\" style=\"margin:0\">" +
(Tc.usarV0 && d(Tc.v0Manual, 0) > 0 ? "informada pelo estudo específico (o mapa dá " + i(Zc.v0Adotado, 0) + " m/s)" : "mapa de isopletas da NBR 6123, com a obra marcada") + "</span></div></div>" +
'<p class="mc-exp" style="margin:10px 0 0" data-mc="v0-texto">' + e(Zc.texto || "") + "</p></div>";
Yc = '<div class="mc-papel" data-mc="mapa">' + cb.svg + "</div>";
} else {
Xc += '<div class="mc-card mc-vazio" style="padding:34px 20px"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9fb2c6" stroke-width="1.4"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>' +
'<p style="margin:8px 0 0"><b>Informe o local da obra</b></p><p class="mc-exp" style="margin:4px auto 0;max-width:320px">O mapa de isopletas aparece aqui, com a obra marcada, as duas isopletas vizinhas e o V0 adotado.</p></div>';
}
if (Vc && Vc.ok) {
var $c = Vc.s2 || {};
Xc += '<div class="mc-card"><h4>Pressão do vento nesta obra <button type="button" class="mc-i" data-dica="coef-pressao" aria-label="Coeficientes de pressão">i</button></h4><div class="mc-num">' +
'<div class="mc-numero"><small>S1</small><b>' + i(Vc.s1 && Vc.s1.valor, 2) + "</b></div>" +
'<div class="mc-numero"><small>S2 · ' + e(($c.categoria || "") + " " + ($c.classe || "")) + "</small><b>" + i($c.valor, 2) + "</b></div>" +
'<div class="mc-numero"><small>S3</small><b>' + i(Vc.s3, 2) + "</b></div>" +
'<div class="mc-numero"><small>q (kN/m²)</small><b>' + i(Vc.q, 3) + "</b></div></div>" +
'<div class="mc-cadeia">V<sub>k</sub> = V0·S1·S2·S3 = ' + i(Vc.v0, 0) + " × " + i(Vc.s1 && Vc.s1.valor, 2) + " × " + i($c.valor, 3) + " × " + i(Vc.s3, 2) + " = <b>" + i(Vc.vk, 1) + " m/s</b> → q = 0,613·V<sub>k</sub>² = <b>" + i(Vc.q, 3) + " kN/m²</b> · " + f(Vc.casos).length + " casos de vento · altura de referência " + i(Vc.geometria && Vc.geometria.zRef, 2) + " m</div></div>";
} else if (Vc && !Vc.ok) Xc += '<ul class="mc-avisos"><li class="erro">' + e(f(Vc.erros).join("; ") || "O vento não foi calculado.") + "</li></ul>";
return Xc + Yc;
}
function eb() {
var Sc = Ia.est, Tc = Sc.geometria;
var Uc = _a(2, "Geometria", "As medidas principais. O desenho acompanha cada número; o espaçamento real dos pórticos é o que divide o comprimento em partes iguais.");
Uc += '<div class="mc-duas"><div><section class="mc-card"><h4>Medidas do galpão <button type="button" class="mc-i" data-dica="portico-alma-cheia" aria-label="Pórtico de alma cheia">i</button></h4><p class="mc-exp">Eixo a eixo dos pilares; pé-direito até o beiral (topo do pilar).</p><div class="mc-campos">' +
Xa("geometria.vao", "Vão", "m", { min: 4, max: 60, exp: "Largura entre eixos dos pilares" }) +
Xa("geometria.comprimento", "Comprimento", "m", { min: 3, max: 300, exp: "Entre os oitões" }) +
Xa("geometria.espacamento", "Espaçamento dos pórticos", "m", { min: 2, max: 15, exp: "Alvo — o sistema ajusta ao comprimento" }) +
Xa("geometria.peDireito", "Pé-direito", "m", { min: 2.5, max: 25, exp: "Da base ao beiral" }) +
Xa("geometria.inclinacaoPct", "Inclinação do telhado", "%", { min: 1, max: 60, exp: '<span data-mc-vivo="graus">' + fb() + "</span>" }) + "</div></section>" +
'<section class="mc-card"><h4>Telhado</h4><p class="mc-exp">Duas águas com cumeeira no meio, ou uma água caindo de um lado para o outro.</p>' + Za("aguas", Tc.aguas, [[2, "Duas águas"], [1, "Uma água"]]) + "</section>" +
'<section class="mc-card"><h4>Base dos pilares</h4><p class="mc-exp">Rotulada é mais simples e barata na fundação; engastada deixa o galpão mais rígido (pilares mais leves, fundação com momento).</p>' +
Za("base", Tc.base, [["rotulada", "Rotulada", "placa-base-rotulada"], ["engastada", "Engastada", "placa-base-engastada"]]) + "</section></div>" +
'<aside class="mc-vivo"><div class="mc-papel" data-mc-vivo="portico">' + ta(Sc, Ia.foco) + '</div><div class="mc-papel" data-mc-vivo="planta">' + ua(Sc, Ia.foco) + '</div><div data-mc-vivo="geo-num">' + gb() + "</div></aside></div>";
return Uc;
}
function fb() { var Sc = d(Ia.est.geometria.inclinacaoPct, 10); return "≈ " + i(Math.atan(Sc / 100) * 180 / Math.PI, 1) + "°"; }
function gb() {
var Sc = Ia.est.geometria, Tc = d(Sc.vao, 0), Uc = d(Sc.comprimento, 0), Vc = d(Sc.espacamento, 6), Wc = d(Sc.peDireito, 0), Xc = d(Sc.inclinacaoPct, 0) / 100;
var Yc = Math.max(1, Math.round(Uc / (Vc || 1))), Zc = d(Sc.aguas, 2) === 1 ? Wc + Xc * Tc : Wc + Xc * Tc / 2;
return '<div class="mc-num"><div class="mc-numero"><small>Área coberta</small><b>' + i(Tc * Uc, 0) + ' m²</b></div><div class="mc-numero"><small>Pórticos</small><b>' + (Yc + 1) + ' <span style="font-size:13px;font-weight:600">a cada</span> ' + i(Uc / Yc, 2) + ' m</b></div><div class="mc-numero"><small>' + (d(Sc.aguas, 2) === 1 ? "Beiral alto" : "Cumeeira") + "</small><b>" + i(Zc, 2) + " m</b></div></div>";
}
function hb() {
var Sc = Ia.est, Tc = Ia.face, Uc = Sc.fechamentos[Tc] || K("telha"), Vc = (A.filter(function (cd) { return cd.id === Tc; })[0] || {}).nome;
var Wc = _a(3, "Fechamentos", "Clique numa face na planta e diga se ela é aberta ou fechada, e com o quê. Portões que podem ficar abertos num temporal mudam a pressão interna — o sistema calcula.");
Wc += '<div class="mc-duas"><div><div class="mc-papel" data-mc-vivo="planta-faces">' + va(Sc, Tc) + jb() + "</div>" +
'<section class="mc-card"><h4>Aplicar a todas as faces</h4><p class="mc-exp">Um clique para começar; depois ajuste cada face.</p><div style="display:flex;flex-wrap:wrap;gap:8px">' +
B.map(function (cd) { return '<button class="mc-bt" data-mc-acao="todas" data-mc-v="' + cd.id + '">' + e(cd.nome) + "</button>"; }).join("") + "</div></section></div>";
Wc += '<aside class="mc-vivo"><section class="mc-card"><h4>' + e(Vc) + ' <span class="mc-chip info">' + e((A.filter(function (cd) { return cd.id === Tc; })[0] || {}).desc) + "</span></h4>" +
'<div class="mc-faces" style="margin-top:10px">' + B.map(function (cd) {
return '<button class="mc-op" data-mc-acao="face-tipo" data-mc-v="' + cd.id + '" aria-pressed="' + (Uc.tipo === cd.id) + '"' + (cd.dica ? ' data-dica="' + cd.dica + '"' : "") + ">" + ib(cd.id) + "<b>" + e(cd.nome) + "</b></button>";
}).join("") + '</div><p class="mc-exp" style="margin:10px 0 0">' + e((B.filter(function (cd) { return cd.id === Uc.tipo; })[0] || {}).desc || "") + "</p>";
if (Uc.tipo === "alvenaria" || Uc.tipo === "misto") {
var Xc = u(), Yc = Uc.bloco || "vedacao-concreto", Zc = Xc ? Xc.paredes(Yc) : [];
Wc += '<div class="mc-campos" style="margin-top:12px">' + Ya("fechamentos." + Tc + ".bloco", "Bloco", C.map(function (cd) { return [cd.id, cd.nome]; }), { dica: Uc.tipo === "misto" ? "fechamento-misto" : "fechamento-alvenaria" }) +
Ya("fechamentos." + Tc + ".paredeId", "Espessura (peso NBR 6120)", [["", "Padrão (14 cm)"]].concat(Zc.map(function (cd) { return [cd.id, i(cd.espessura / 10, cd.espessura % 10 ? 1 : 0) + " cm · " + i(cd.peso, 2) + " kN/m²"]; }))) +
(Uc.tipo === "misto" ? Xa("fechamentos." + Tc + ".alturaAlvenaria", "Altura da alvenaria", "m", { min: 0.3, max: 20, exp: "Telha acima desta altura" }) : "") + "</div>";
}
if (Uc.tipo === "premoldado") {
var _c = u(), $c = _c ? _c.paredes("premoldado") : [];
Wc += '<div class="mc-campos" style="margin-top:12px">' + Ya("fechamentos." + Tc + ".premoldadoId", "Painel", [["", "Padrão (concreto armado 10 cm)"]].concat($c.map(function (cd) { return [cd.id, _c.nome(cd) + " · " + i(cd.peso, 2) + " kN/m²"]; })), { dica: "pre-moldado" }) + "</div>";
}
if (Uc.tipo === "telha" || Uc.tipo === "misto") {
var ad = u(), bd = ad ? ad.telhas().filter(function (cd) { return cd.grupo !== "generica"; }) : [];
Wc += '<div class="mc-campos" style="margin-top:12px">' + Ya("fechamentos." + Tc + ".telhaId", "Telha da parede", [["", "A mesma da cobertura"]].concat(bd.map(function (cd) { return [cd.id, ad.nome(cd)]; })), { dica: "travessa-fechamento", exp: "Presa nas travessas de fechamento (o sistema espaça)" }) + "</div>";
}
if (Uc.tipo !== "aberto") {
Wc += '<div style="display:flex;align-items:center;gap:8px;margin-top:14px"><b style="font-size:13px">Portões e aberturas</b> <button type="button" class="mc-i" data-dica="abertura-dominante" aria-label="Abertura dominante">i</button><span style="flex:1"></span><button class="mc-bt" data-mc-acao="portao-mais">+ Portão</button></div>';
if (!f(Uc.portoes).length) Wc += '<p class="mc-exp" style="margin:6px 0 0">Nenhum portão nesta face.</p>';
f(Uc.portoes).forEach(function (cd, dd) {
var ed = "fechamentos." + Tc + ".portoes." + dd;
Wc += '<div class="mc-portao">' + Xa(ed + ".largura", "Largura", "m", { min: 0.5, max: 60 }) + Xa(ed + ".altura", "Altura", "m", { min: 0.5, max: 25 }) + Xa(ed + ".posicao", "Centro do portão", "m", { min: 0, max: 300, ph: "no meio", exp: Tc === "frente" || Tc === "fundo" ? "Medido da lateral esquerda" : "Medido do oitão da frente" }) +
'<button class="mc-bt ghost" data-mc-acao="portao-menos" data-mc-v="' + dd + '" aria-label="Remover portão" title="Remover">✕</button>' +
'<label class="mc-ck"><input type="checkbox" data-mc-campo="' + ed + '.dominante" data-mc-tipo="bool"' + (cd.dominante ? " checked" : "") + "> Pode ficar aberto num temporal (abertura dominante)</label></div>";
});
}
Wc += '<div class="mc-papel" style="margin-top:14px" data-mc-vivo="face-elev">' + xa(Sc, Tc) + "</div></section></aside></div>";
return Wc;
}
function ib(Sc) {
var Tc = Sc === "aberto" ? "#fff" : (Sc === "telha" ? "repeating-linear-gradient(90deg,#a9bccf 0 5px,#6f86a0 5px 6.5px)" : (Sc === "alvenaria" ? "repeating-linear-gradient(0deg,#dcb592 0 6px,#a97c57 6px 7px)" : (Sc === "premoldado" ? "#c7cbd0" : "linear-gradient(180deg,#a9bccf 0 50%,#dcb592 50% 100%)")));
return '<span class="mc-mini" style="background:' + Tc + (Sc === "aberto" ? ";border-style:dashed" : "") + '"></span>';
}
function jb() {
return '<div class="mc-leg"><span><i style="background:repeating-linear-gradient(90deg,#a9bccf 0 4px,#6f86a0 4px 5px)"></i>telha</span><span><i style="background:#dcb592"></i>alvenaria</span><span><i style="background:linear-gradient(90deg,#a9bccf 50%,#dcb592 50%)"></i>misto</span><span><i style="background:#c7cbd0"></i>pré-moldado</span><span><i style="background:#fff;border-style:dashed"></i>aberta</span><span><i style="background:#fff;border-color:#a86a10"></i>portão que pode ficar aberto</span></div>';
}
var kb = ["trapezoidal", "ondulada", "sanduiche", "zipada", "fibrocimento", "generica"];
function lb() {
var Sc = Ia.est, Tc = u(), Uc = fa(Sc), Vc = Sc.cobertura.filtro || "";
var Wc = _a(4, "Cobertura", "A telha decide o espaçamento das terças: o sistema lê a tabela do fabricante NA CARGA DESTA OBRA — a maior entre a sobrecarga da NBR 6120 e a sucção do vento na borda do telhado.");
if (!Tc) return Wc + '<div class="mc-vazio">A lista de telhas (js/acofechamentos.js) não carregou.</div>';
var Xc = Tc.telhas().filter(function (Yc) { return !Vc || Yc.grupo === Vc; });
Xc.sort(function (Yc, Zc) { if (Yc.id === Tc.PADRAO_TELHA) return -1; if (Zc.id === Tc.PADRAO_TELHA) return 1; var _c = kb.indexOf(Yc.grupo) - kb.indexOf(Zc.grupo); if (_c) return _c; return String(Yc.fabricante).localeCompare(String(Zc.fabricante)) || (Yc.espessura || 0) - (Zc.espessura || 0); });
Wc += '<div class="mc-duas"><div><section class="mc-card"><h4>Telha da cobertura <span class="mc-chip">' + Tc.TELHAS.length + " de 5 fabricantes e NBR 6120</span></h4>" +
'<div class="mc-chips" role="group">' + [["", "Todas"]].concat(kb.map(function (Yc) { return [Yc, Tc.TIPOS_TELHA[Yc]]; })).map(function (Yc) { return '<button data-mc-acao="telha-filtro" data-mc-v="' + Yc[0] + '" aria-pressed="' + (Vc === Yc[0]) + '">' + e(Yc[1]) + "</button>"; }).join("") + "</div>" +
'<div class="mc-lista" style="max-height:560px;overflow:auto;padding:2px">' + Xc.map(function (Yc) {
var Zc = Tc.vaoMax(Yc.id, Uc.carga, { uso: "cobertura" }), _c = Tc.peso(Yc.id), $c = Yc.id === Sc.cobertura.telhaId, ad = Yc.inclMin == null || d(Sc.geometria.inclinacaoPct, 10) + 1e-9 >= Yc.inclMin;
return '<button class="mc-li" data-mc-acao="telha" data-mc-v="' + e(Yc.id) + '" aria-pressed="' + $c + '"' + (Yc.grupo === "trapezoidal" ? ' data-dica="telha-trapezoidal"' : (Yc.grupo === "sanduiche" ? ' data-dica="telha-sanduiche"' : "")) + ' data-dica-lado="direita">' + Fa(Yc.grupo) +
"<span><b>" + e(Tc.nome(Yc)) + (Yc.id === Tc.PADRAO_TELHA ? ' <span class="mc-chip info" style="margin-left:4px">padrão · a mais comum</span>' : "") + "</b><span>" + e(Tc.TIPOS_TELHA[Yc.grupo] || "") + " · " + (_c && _c.valor != null ? i(_c.valor, 3) + " kN/m²" + (_c.origem !== "fabricante" ? " (" + (_c.origem === "nbr6120" ? "NBR 6120" : "equivalente") + ")" : "") : "peso a informar") + (Yc.inclMin != null ? " · incl. mín. " + i(Yc.inclMin, 1) + " %" : "") + "</span></span>" +
'<span style="text-align:right">' + (Zc && Zc.vao ? '<b style="font-size:15px">' + i(Zc.vao, 2) + ' m</b><span style="display:block">vão nesta carga</span>' : (Zc && /passa da maior/.test(Zc.motivo || "") ? '<span class="mc-chip erro" title="' + e(Zc.motivo) + '">carga acima da tabela</span>' : '<span class="mc-chip aviso">sem tabela de vão</span>')) + (!ad ? '<span class="mc-chip aviso" style="display:inline-flex;margin-top:4px">inclinação</span>' : "") + "</span></button>";
}).join("") + "</div></section></div>";
Wc += '<aside class="mc-vivo" data-mc-vivo="telha">' + mb() + "</aside></div>";
return Wc;
}
function mb() {
var Sc = Ia.est, Tc = u(), Uc = fa(Sc), Vc = Uc.telha, Wc = "";
if (!Vc) return '<div class="mc-card mc-vazio">Escolha uma telha na lista.</div>';
Wc += '<section class="mc-card"><h4>' + e(Tc.nome(Vc)) + "</h4>" + '<div class="mc-papel" style="margin:8px 0 10px">' + Fa(Vc.grupo) + "</div>";
Wc += '<div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap"><span class="mc-grande" data-mc="vao-telha">' + i(Uc.vaoTercas, 2) + "<small>m</small></span><span class=\"mc-exp\" style=\"margin:0\">entre terças (o menor entre o vão da telha" + (Uc.vm && Uc.vm.vao ? " — " + i(Uc.vm.vao, 2) + " m —" : "") + " e o limite de " + i(Uc.limite, 2) + " m)</span></div>";
Wc += '<div class="mc-cadeia">Carga na telha (serviço) = maior entre a sobrecarga <b>' + i(d(Uc.sobrecarga.q), 2) + " kN/m²</b> (NBR 6120:2019, 6.4) e a sucção local do vento " +
(Uc.succao ? "<b>" + i(Math.abs(Uc.succao.p), 2) + " kN/m²</b> (" + e(ea(Uc.succao.zona)) + ", S3 = " + i(Uc.vento && Uc.vento.s3Vedacao, 2) + " das vedações)" : "<b>—</b> (falta o local)") + " → <b>" + i(Uc.carga, 2) + " kN/m²</b> · governa: " + (Uc.governa === "vento" ? "o vento" : "a sobrecarga") + "</div>";
if (Uc.vm && Uc.vm.vao) Wc += '<p class="mc-exp" style="margin:8px 0 0">Tabela do fabricante: ' + e(Uc.vm.condicao) + " — " + e(Uc.vm.fonte || "") + "</p>";
else if (Uc.vm) Wc += '<ul class="mc-avisos" style="margin-top:8px"><li>' + e(Uc.vm.motivo) + "</li></ul>";
if (!Uc.inclOk) Wc += '<ul class="mc-avisos" style="margin-top:8px"><li>A telha pede inclinação mínima de ' + i(Vc.inclMin, 1) + " % e o telhado tem " + i(d(Sc.geometria.inclinacaoPct), 1) + " %." + (Vc.inclObs ? " " + e(Vc.inclObs) : "") + "</li></ul>";
var Xc = Uc.peso;
Wc += '<dl style="display:grid;grid-template-columns:auto 1fr;gap:5px 12px;margin:12px 0 0;font-size:12.8px"><dt style="color:var(--mc-tx2)">Peso</dt><dd style="margin:0">' + (Xc && Xc.valor != null ? "<b>" + i(Xc.valor, 3) + " kN/m²</b>" + (Vc.pesoKg ? " (" + i(Vc.pesoKg, 2) + " kg/m²)" : "") + " — " + e(Xc.texto) : "a informar") + "</dd>" +
(Vc.larguraUtil ? '<dt style="color:var(--mc-tx2)">Largura útil</dt><dd style="margin:0">' + i(Vc.larguraUtil, 3) + " m" + (Vc.alturaOnda ? " · onda " + i(Vc.alturaOnda, 0) + " mm" : "") + "</dd>" : "") +
(Vc.isolante ? '<dt style="color:var(--mc-tx2)">Isolante</dt><dd style="margin:0">' + i(Vc.isolante, 0) + " mm" + (Vc.U ? " · U = " + i(Vc.U, 2) + " W/m²K" : "") + "</dd>" : "") +
(Vc.acabamento ? '<dt style="color:var(--mc-tx2)">Acabamento</dt><dd style="margin:0">' + e(Vc.acabamento) + "</dd>" : "") + "</dl>";
var Yc = (Vc.cores && Vc.cores.grupos) || [];
if (Yc.length) Wc += '<div style="margin-top:12px"><b style="font-size:12.5px">Cores do catálogo</b><div class="mc-cores" style="margin-top:6px">' + Yc.map(function (_c) { return _c.itens.map(function ($c) { return '<span class="mc-cor" title="' + e(_c.grupo) + '"><i style="background:' + pb($c) + '"></i>' + e(($c.nome || "") + ($c.codigo ? " " + $c.codigo : "")) + "</span>"; }).join(""); }).join("") + "</div>" + (Vc.cores.obs ? '<p class="mc-exp" style="margin:6px 0 0">' + e(Vc.cores.obs) + " Cor na tela aproximada.</p>" : '<p class="mc-exp" style="margin:6px 0 0">Cor na tela aproximada; vale a do catálogo.</p>') + "</div>";
var Zc = f(Vc.links);
if (Zc.length) Wc += '<div class="mc-links">' + Zc.map(function (_c) { return '<a href="' + e(_c.url) + '" target="_blank" rel="noopener">' + (_c.tipo === "video" ? "▶ Vídeo oficial" : "Manual de instalação") + "</a>"; }).join("") + "</div>";
Wc += "</section>";
Wc += '<section class="mc-card"><h4>Instalações e forro <button type="button" class="mc-i" data-dica="terca" aria-label="Terça">i</button></h4><p class="mc-exp">Luminárias, eletrocalhas, sprinklers, forro e painéis solares pendurados na estrutura: são cargas PERMANENTES (NBR 6120:2019, 6.4).</p><div class="mc-campos">' +
Xa("cobertura.extra", "Permanente extra", "kN/m²", { min: 0, max: 3, exp: "Em projeção horizontal · partida 0,10" }) + "</div>" +
(d(Sc.geometria.inclinacaoPct, 10) < 5 ? '<label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:12.8px"><input type="checkbox" data-mc-campo="cobertura.empocamento" data-mc-tipo="bool"' + (Sc.cobertura.empocamento ? " checked" : "") + "> Empoçamento verificado (NBR 6120, Anexo D) — sobrecarga de 0,25 kN/m²</label>" : "") +
'<p class="mc-exp" style="margin:10px 0 0">' + e(Uc.sobrecarga.texto || "") + "</p></section>";
return Wc;
}
var nb = { "RAL 9003": "#ecece7", "RAL 7035": "#cbd0cc", "RAL 1015": "#e6d2b5", "RAL 5010": "#13447c", "RAL 9006": "#a1a1a0", "RAL 3000": "#a72920", "RAL 9002": "#e7ebda", "RAL 9010": "#f1ece1" };
var ob = { amarelo: "#e8b923", azul: "#2f6db3", verde: "#3f8f4a", vermelho: "#b8352e", branco: "#f4f4f2", bege: "#d9c7a3", marrom: "#7a5136", cinza: "#9aa0a6", galvalume: "#c3c7c9" };
function pb(Sc) { var Tc = String(Sc.codigo || "").trim(); if (nb[Tc]) return nb[Tc]; var Uc = String(Sc.nome || "").toLowerCase(); for (var Vc in ob) if (Uc.indexOf(Vc) >= 0) return ob[Vc]; return "linear-gradient(135deg,#ddd,#bbb)"; }
function qb() {
var Sc = Ia.est, Tc = U(Sc), Uc = y();
var Vc = _a(5, "Perfis e aços", "No automático, o sistema parte de um perfil da família e troca pelo MAIS LEVE que passa em todas as verificações — e diz o porquê. Se preferir, escolha você e o sistema só verifica.");
Vc += '<div class="mc-duas"><div><section class="mc-card"><h4>Quem escolhe os perfis</h4><div class="mc-ops larg" style="margin-top:8px">' +
'<button class="mc-op" data-mc-acao="perfis-modo" data-mc-v="auto" aria-pressed="' + (Sc.perfis.modo !== "manual") + '"><b>Automático</b><span>O sistema escolhe o mais leve que passa (recomendado).</span></button>' +
'<button class="mc-op" data-mc-acao="perfis-modo" data-mc-v="manual" aria-pressed="' + (Sc.perfis.modo === "manual") + '"><b>Eu escolho</b><span>O sistema só verifica e mostra o que não passa, com a troca sugerida.</span></button></div></section>';
Vc += '<section class="mc-card"><h4>Família de perfis</h4><p class="mc-exp">O otimizador anda dentro da família, do mais leve para o mais pesado.</p><div class="mc-ops q3">' +
G.map(function (Zc) { var _c = a.MetalDicas && MetalDicas.obter(Zc.dica); return '<button class="mc-op" data-mc-acao="familia" data-mc-v="' + Zc.id + '" aria-pressed="' + (Sc.perfis.familia === Zc.id) + '" data-dica="' + Zc.dica + '">' + (_c ? '<span style="display:block;background:#f6f9fc;border-radius:8px">' + _c.svg + "</span>" : "") + "<b>" + e(Zc.nome) + "</b><span>" + e(Zc.desc) + "</span></button>"; }).join("") + "</div>" +
'<p class="mc-exp" style="margin:10px 0 0">Partida: pilar <b>' + e(Tc.pilar || "—") + "</b> · viga <b>" + e(Tc.viga || "—") + "</b> · tapamento <b>" + e(Tc.tapamento || "—") + "</b></p></section>";
if (Sc.perfis.modo === "manual") {
var Wc = x(), Xc = G.filter(function (Zc) { return Zc.id === Sc.perfis.familia; })[0] || G[0];
function lista(Zc) { return Wc ? Wc.listar(Zc).filter(function (_c) { return !Xc.filtro || Xc.filtro.test(_c) || Zc !== "GERDAU"; }) : []; }
Vc += '<section class="mc-card"><h4>Perfis escolhidos</h4><div class="mc-campos">' +
Ya("perfis.pilar", "Pilar", [["", "Partida: " + (Tc.pilar || "—")]].concat(lista(Xc.pilar).map(function (Zc) { return [Zc, Zc]; })), { dica: "pilar" }) +
Ya("perfis.viga", "Viga de cobertura", [["", "Partida: " + (Tc.viga || "—")]].concat(lista(Xc.viga).map(function (Zc) { return [Zc, Zc]; })), { dica: "viga-cobertura" }) +
Ya("perfis.tapamento", "Coluna de tapamento", [["", "Partida: " + (Tc.tapamento || "—")]].concat(lista("GERDAU").filter(function (Zc) { return /^W /.test(Zc); }).map(function (Zc) { return [Zc, Zc]; })), { dica: "coluna-tapamento" }) + "</div></section>";
}
Vc += '</div><aside class="mc-vivo"><section class="mc-card"><h4>Aços</h4><p class="mc-exp">Limites de escoamento e ruptura dos catálogos dos fabricantes (mínimos especificados).</p><div class="mc-campos um">';
function Yc(Zc) { return Uc ? Uc.ACOS.filter(function (_c) { return Zc.indexOf(_c.tipo) >= 0; }).map(function (_c) { return [_c.id, _c.id + " — fy " + _c.fy + " / fu " + _c.fu + " MPa"]; }) : []; }
Vc += Ya("acos.perfil", "Perfis laminados e soldados", Yc(["perfil", "chapa"])) + Ya("acos.frio", "Formados a frio (terças)", Yc(["frio"])) + Ya("acos.barra", "Barras e tirantes", Yc(["chapa", "perfil"]));
Vc += '</div></section><section class="mc-card"><h4>Estabilidade</h4><p class="mc-exp">O sistema reconhece os travamentos e os comprimentos de flambagem sozinho. Aqui só a preferência — se faltar estabilidade, ele propõe a solução.</p>' +
'<b style="font-size:12.5px">Contraventamento</b><div class="mc-ops" style="margin:6px 0 12px">' + H.map(function (Zc) { return '<button class="mc-op" data-mc-acao="contravento" data-mc-v="' + Zc.id + '" aria-pressed="' + (Sc.contraventamento === Zc.id) + '"' + (Zc.dica ? ' data-dica="' + Zc.dica + '"' : "") + "><b>" + e(Zc.nome) + "</b><span>" + e(Zc.desc) + "</span></button>"; }).join("") + "</div>" +
'<b style="font-size:12.5px">Mãos-francesas</b> <button type="button" class="mc-i" data-dica="mao-francesa" aria-label="Mão-francesa">i</button><div style="margin-top:6px">' + Za("maofrancesa", Sc.maoFrancesa, I.map(function (Zc) { return [Zc.id, Zc.nome]; })) + "</div></section>" +
'<section class="mc-card"><h4>Fundação <button type="button" class="mc-i" data-dica="' + (Sc.geometria.base === "engastada" ? "placa-base-engastada" : "placa-base-rotulada") + '" aria-label="Placa de base">i</button></h4><p class="mc-exp">O concreto do bloco onde a placa de base apoia: entra na pressão sob a placa e na ancoragem dos chumbadores (as ligações saem calculadas).</p><div class="mc-campos">' +
Ya("fundacao.fck", "Concreto do bloco (fck)", [["", "— informe —"], [20, "C20 — 20 MPa"], [25, "C25 — 25 MPa"], [30, "C30 — 30 MPa"], [35, "C35 — 35 MPa"], [40, "C40 — 40 MPa"]]) +
(d(Sc.fundacao && Sc.fundacao.fck, 0) > 0 ? "" : '<p class="mc-exp" data-mc="fck-chamada" style="color:#b45309;font-weight:600;margin:6px 0">Informe o fck para liberar a placa de base — sem ele a placa fica A CONFIRMAR (não sai aprovada).</p>') +
Xa("fundacao.A2_A1", "Relação de áreas A2/A1", "", { min: 1, max: 4, exp: "Bloco ÷ placa; 1 é o mais conservador" }) + "</div></section></aside></div>";
return Vc;
}
function rb() {
var Sc = Ia.est, Tc = Sc.geometria, Uc = ha(Sc), Vc = fa(Sc), Wc = $(Sc), Xc = u(), Yc = V(Sc);
var Zc = _a(6, "Revisão e cálculo", "Confira o que vai para o cálculo. O que é de norma o sistema decide sozinho — e mostra cada decisão com o motivo no resultado.");
if (Uc.falta.length) Zc += '<ul class="mc-avisos">' + Uc.falta.map(function (ad) { return '<li class="erro">' + e(ad.texto) + ' <button class="mc-ed" data-mc-acao="passo" data-mc-v="' + ad.passo + '">Resolver</button></li>'; }).join("") + "</ul>";
if (Uc.atencao.length) Zc += '<ul class="mc-avisos">' + Uc.atencao.map(function (ad) { return "<li>" + e(ad.texto) + ' <button class="mc-ed" data-mc-acao="passo" data-mc-v="' + ad.passo + '">Ver</button></li>'; }).join("") + "</ul>";
Zc += '<div class="mc-topo-rev"><div class="mc-papel">' + ya(Sc, 640, 300, "O galpão que vai ser calculado") + "</div>" +
'<div><section class="mc-card"><h4>O sistema decide sozinho</h4><ul class="mc-decide"><li>Terças pelo vão da telha</li><li>Travessas de fechamento</li><li>Colunas de tapamento dos oitões</li><li>Contraventamento e caminho do vento</li><li>Mãos-francesas onde a mesa comprime</li><li>Flambagem e travamentos</li><li>2ª ordem e deslocabilidade</li><li>Combinações (NBR 8681/8800)</li><li>O perfil mais leve que passa</li><li>Reações para a fundação</li></ul></section>' +
'<div class="mc-cta"><button class="mc-bt cta" data-mc-acao="calcular"' + (Uc.ok ? "" : " disabled") + ">" + t("raio", 17) + ' Calcular o galpão</button><span class="mc-exp" style="margin:0">Roda em paralelo: a tela continua livre.</span></div></div></div>';
Zc += '<div class="mc-rev">';
function _c(ad, bd, cd) { return '<section class="mc-card"><h4>' + e(bd) + '<button class="mc-ed" data-mc-acao="passo" data-mc-v="' + ad + '">Editar</button></h4><dl>' + cd.map(function (dd) { return "<dt>" + e(dd[0]) + "</dt><dd>" + dd[1] + "</dd>"; }).join("") + "</dl></section>"; }
var $c = Math.max(1, Math.round(d(Tc.comprimento) / d(Tc.espacamento, 6)));
Zc += _c(1, "Local e vento", [["Local", e(Sc.local.endereco ? Sc.local.endereco.split(",").slice(0, 2).join(",") : (isFinite(d(Sc.local.lat, NaN)) ? i(d(Sc.local.lat), 4) + "°; " + i(d(Sc.local.lon), 4) + "°" : "—"))], ["V0", Wc && Wc.ok ? i(Wc.v0, 0) + " m/s" : "—"], ["Topografia", e((D.filter(function (ad) { return ad.id === Sc.vento.s1.tipo; })[0] || {}).nome || "")], ["Rugosidade", "Categoria " + e(Sc.vento.categoria)], ["Uso (S3)", "Grupo " + Sc.vento.grupoS3 + " · " + i(Qa(Sc.vento.grupoS3), 2)], ["q", Wc && Wc.ok ? i(Wc.q, 3) + " kN/m²" : "—"]]);
Zc += _c(2, "Geometria", [["Vão × comprimento", i(d(Tc.vao), 2) + " × " + i(d(Tc.comprimento), 2) + " m"], ["Pórticos", ($c + 1) + " a cada " + i(d(Tc.comprimento) / $c, 2) + " m"], ["Pé-direito", i(d(Tc.peDireito), 2) + " m"], ["Telhado", (d(Tc.aguas, 2) === 1 ? "uma água" : "duas águas") + ", " + i(d(Tc.inclinacaoPct), 1) + " %"], ["Base", Tc.base === "engastada" ? "engastada" : "rotulada"]]);
Zc += _c(3, "Fechamentos", A.map(function (ad) { var bd = Sc.fechamentos[ad.id] || {}; return [ad.nome, e(wa(bd.tipo)) + (bd.tipo === "misto" ? " até " + i(d(bd.alturaAlvenaria), 2) + " m" : "") + (bd.tipo !== "aberto" && f(bd.portoes).length ? " · " + f(bd.portoes).length + (f(bd.portoes).length > 1 ? " portões" : " portão") : "")]; }));
Zc += _c(4, "Cobertura", [["Telha", e(Vc.telha ? (Vc.telha.modelo || "") + (Vc.telha.espessura != null && Vc.telha.espessura < 2 ? " " + i(Vc.telha.espessura, 2) + " mm" : "") : "—")], ["Fabricante", e(Vc.telha ? Vc.telha.fabricante || "—" : "—")], ["Carga na telha", i(Vc.carga, 2) + " kN/m² (" + (Vc.governa === "vento" ? "vento" : "sobrecarga") + ")"], ["Terças", "a cada até " + i(Vc.vaoTercas, 2) + " m"], ["Permanente extra", i(d(Sc.cobertura.extra), 2) + " kN/m²"]]);
Zc += _c(5, "Perfis e aços", [["Modo", Sc.perfis.modo === "manual" ? "escolhidos (verificar)" : "automático"], ["Pilar", e(Yc.pilar || "—")], ["Viga", e(Yc.viga || "—")], ["Aço dos perfis", e(Sc.acos.perfil)], ["Contraventamento", e((H.filter(function (ad) { return ad.id === Sc.contraventamento; })[0] || {}).nome || "")]]);
return Zc + "</div>";
}
function sb() {
var Sc = Ia.est;
var Tc = '<div class="mc-ph"><div><h3>Modelos prontos</h3><p>Escolha o mais parecido com a obra e ajuste no assistente. O local e o vento que você já informou continuam.</p></div></div><div class="mc-modelos">';
N.forEach(function (Uc) {
var Vc = h(Sc); Vc.geometria = h(Uc.geometria); Vc.fechamentos = h(Uc.fechamentos);
Tc += '<button class="mc-mod' + (Sc.modelo === Uc.id ? " atual" : "") + '" data-mc-acao="usar-modelo" data-mc-v="' + Uc.id + '"><div class="mc-fig">' + ya(Vc, 300, 170, Uc.nome) + '</div><div class="mc-mc"><b>' + e(Uc.nome) + "</b><p>" + e(Uc.desc) + '</p><div class="mc-ds">' +
'<span class="mc-chip">' + i(Uc.geometria.vao, 0) + " × " + i(Uc.geometria.comprimento, 0) + " m</span>" + '<span class="mc-chip">pé-direito ' + i(Uc.geometria.peDireito, 1) + " m</span>" + Uc.tags.map(function (Wc) { return '<span class="mc-chip info">' + e(Wc) + "</span>"; }).join("") +
'</div><span class="mc-usar">' + (Sc.modelo === Uc.id ? "Em uso — ajustar" : "Usar este modelo") + " →</span></div></button>";
});
return Tc + "</div>";
}
function tb(Sc) {
var Tc = N.filter(function (Vc) { return Vc.id === Sc; })[0]; if (!Tc) return false;
var Uc = Ia.est;
Uc.modelo = Tc.id; Uc.geometria = h(Tc.geometria); Uc.fechamentos = h(Tc.fechamentos);
Uc.vento.grupoS3 = Tc.extra.grupoS3 || L.vento.grupoS3;
Uc.contraventamento = Tc.extra.contraventamento || "auto"; Uc.maoFrancesa = "auto";
Uc.cvModelo = Tc.extra.contraventamento ? { id: Tc.extra.contraventamento, modelo: Tc.nome, motivo: Tc.extra.cvMotivo || "" } : null;
Uc.perfis.partida = {};
R(true);
Ia.modo = "assistente"; Ia.passo = _(Uc) ? 2 : 1; Ia.face = "frente";
Ra();
o("Modelo \"" + Tc.nome + "\" carregado — ajuste o que for diferente na obra.", "ok", 5000);
return true;
}
function ub(Sc) {
var Tc = a.IcarGeo;
if (Tc && Tc.lerCoordenada) { try { var Uc = Tc.lerCoordenada(Sc); if (Uc) return Uc; } catch (Yc) {} }
var Vc = /^\s*(-?\d+(?:[.,]\d+)?)\s*[;,\s]\s*(-?\d+(?:[.,]\d+)?)\s*$/.exec(String(Sc || "").replace(/[−–]/g, "-"));
if (Vc) { var Wc = d(Vc[1]), Xc = d(Vc[2]); if (Math.abs(Wc) <= 90 && Math.abs(Xc) <= 180) return { lat: Wc, lon: Xc, fonte: "coordenadas" }; }
return null;
}
function vb(Sc, Tc, Uc, Vc) {
var Wc = Ia.est.local;
Wc.lat = Math.round(Sc * 1e6) / 1e6; Wc.lon = Math.round(Tc * 1e6) / 1e6; Wc.fonte = Uc || ""; Wc.endereco = Vc || "";
Ia.busca = null; R(); Ia.manterRolagem = true; Ra();
}
function wb() {
var Sc = String(Ia.est.local.texto || "").replace(/[−–]/g, "-").trim(), Tc = ub(Sc);
if (Tc) { vb(Tc.lat, Tc.lon, Tc.fonte || "coordenadas", ""); o("Obra localizada pelas " + (Tc.fonte || "coordenadas") + ".", "ok", 4000); return; }
if (Sc.length < 4) { Ia.busca = { erro: "Escreva o endereço (rua, número, cidade/UF), cole o link do mapa ou as coordenadas." }; Ra(); return; }
var Uc = q();
if (!Uc || !Uc._icarGeoPost) { Ia.busca = { erro: "A busca de endereço não está disponível nesta tela: digite as coordenadas." }; Ra(); return; }
Ia.buscando = true; Ia.busca = null; Ia.manterRolagem = true; Ra();
Uc._icarGeoPost("/ia/geo/busca", { q: Sc }).then(function (Vc) {
Ia.buscando = false;
if (!Vc || Vc.s !== 200 || !Vc.j || !Vc.j.ok) { Ia.busca = { erro: (Uc._icarGeoErro ? Uc._icarGeoErro(Vc, "Endereço") : "A busca não respondeu.") + " Digite as coordenadas ou cole o link do mapa." }; }
else {
var Wc = f(Vc.j.resultados).slice(0, 5);
if (!Wc.length) Ia.busca = { erro: "Não achei esse endereço. Tente com cidade e estado, ou cole o link do Google Maps." };
else if (Wc.length === 1) { vb(+Wc[0].lat, +Wc[0].lon, "endereço (OpenStreetMap)", Wc[0].nome); return; }
else Ia.busca = { lista: Wc, atrib: Vc.j.atribuicao || "" };
}
Ia.manterRolagem = true; if (Ja()) Ra();
}, function () { Ia.buscando = false; Ia.busca = { erro: "Sem conexão com a busca de endereço: digite as coordenadas." }; if (Ja()) Ra(); });
}
var xb = [
{ id: "motores", nome: "Carregando os motores do cálculo (catálogo de perfis, vento, análise, NBR 8800)" },
{ id: "vento", nome: "Vento da obra (NBR 6123): pressões por face e casos" },
{ id: "secundarias", nome: "Terças e travessas (NBR 14762): o perfil Ue mais leve e as correntes" },
{ id: "modelo", nome: "Modelo e cargas do pórtico: travamentos e comprimentos de flambagem", rodada: true },
{ id: "analise", nome: "Análise de 2ª ordem de todas as combinações", rodada: true },
{ id: "analise80", nome: "Deslocabilidade: rigidez reduzida a 80 %", rodada: true },
{ id: "verificacao", nome: "Mãos-francesas e verificações da NBR 8800, barra a barra", rodada: true },
{ id: "flambagem", nome: "Flambagem global (fator de carga crítica)", rodada: true },
{ id: "ligacoes", nome: "Ligações: placas de base, joelho, cumeeira, clip e contraventamento" }
];
function yb() { try { return (a.CONFIG && CONFIG.versao) || ""; } catch (Sc) { return ""; } }
function zb(Sc) {
if (!hc("calcular a estrutura")) return false;
var Tc = Ia.est, Uc = ha(Tc);
if (!Uc.ok) { Ia.modo = "assistente"; Ia.passo = Uc.falta[0].passo; Ra(); o(Uc.falta[0].texto, "aviso", 6000); return false; }
R(true);
var Vc = ga(Tc);
Sc = Sc || {};
var Wc = {};
if (Tc.perfis.modo === "manual") Wc.semOtimizar = true;
if (Sc.aplicarSugestao) Wc.aplicarSugestao = true;
Ia.calc = { rodando: true, t0: Date.now(), etapa: "motores", rodada: 0, feitas: {}, comb: 0, n: 0, par: Vc, op: Wc, modo: null, decisoesTela: Hb(Tc) };
Ia.modo = "calculando"; Ra();
var Xc = setInterval(function () { if (!Ia.calc || Ia.modo !== "calculando") { clearInterval(Xc); return; } var _c = b && b.querySelector("[data-mc='progresso']"); if (_c) _c.innerHTML = Gb(); }, 500);
var Yc = "c" + Date.now();
Ia.calc.id = Yc;
var Zc = null;
try { Zc = new a.Worker("js/acocalcworker.js" + (yb() ? "?v=" + encodeURIComponent(yb()) : "")); } catch (_c) { Zc = null; }
if (!Zc) { Ab(Vc, Wc, "o navegador não abriu o processo paralelo"); return true; }
Ia.calc.worker = Zc; Ia.calc.modo = "worker"; Ia.modo_calc = "worker";
Zc.onmessage = function (_c) {
var $c = _c.data || {}; if (!Ia.calc || $c.id !== Ia.calc.id) return;
if ($c.tipo === "progresso") Bb($c);
else if ($c.tipo === "motores") { Ia.calc.motores = $c; Ia.calc.feitas.motores = true; if (Ia.calc.etapa === "motores") Ia.calc.etapa = null; }
else if ($c.tipo === "fim") { var ad = null; try { ad = $c.texto ? JSON.parse($c.texto) : $c.r; } catch (bd) { ad = { ok: false, motivo: "resultado ilegível: " + bd.message }; } Eb(ad, $c.ms); }
else if ($c.tipo === "erro") { try { Zc.terminate(); } catch (bd) {} if (/Não carregou/.test($c.mensagem || "")) Ab(Vc, Wc, $c.mensagem); else Db($c.mensagem, $c.pilha); }
};
Zc.onerror = function (_c) { if (!Ia.calc || Ia.calc.id !== Yc) return; try { Zc.terminate(); } catch ($c) {} if (_c && _c.preventDefault) _c.preventDefault(); Ab(Vc, Wc, "o processo paralelo falhou (" + ((_c && _c.message) || "erro") + ")"); };
Zc.postMessage({ tipo: "calcular", id: Yc, par: Vc, op: Wc });
return true;
}
function Ab(Sc, Tc, Uc) {
var Vc = a.AcoCalcWorker, Wc = Ia.calc;
if (!Wc) return;
Wc.modo = "pagina"; Ia.modo_calc = "pagina"; Wc.worker = null; Wc.motivo = Uc;
if (!Vc) { Db("O cálculo não carregou nesta tela (js/acocalcworker.js)."); return; }
Ra();
setTimeout(function () {
if (!Ia.calc || Ia.calc !== Wc) return;
var Xc = Date.now(), Yc;
try { Yc = Vc.limpo(Vc.rodar(Sc, Tc, function (Zc) { Wc.etapa = Zc.etapa; })); } catch (Zc) { Db(Zc && Zc.message ? Zc.message : String(Zc), Zc && Zc.stack); return; }
Eb(Yc, Date.now() - Xc);
}, 60);
}
function Bb(Sc) {
var Tc = Ia.calc; if (!Tc) return;
if (Sc.rodada && Sc.rodada !== Tc.rodada) { Tc.rodada = Sc.rodada; xb.forEach(function (Vc) { if (Vc.rodada) delete Tc.feitas[Vc.id]; else if (Vc.id !== "ligacoes") Tc.feitas[Vc.id] = true; }); }
if (Tc.etapa && Tc.etapa !== Sc.etapa) Tc.feitas[Tc.etapa] = true;
if (Sc.etapa === "ligacoes") xb.forEach(function (Vc) { if (Vc.id !== "ligacoes") Tc.feitas[Vc.id] = true; });
Tc.etapa = Sc.etapa; if (Sc.combinacoes) Tc.comb = Sc.combinacoes; if (Sc.n) Tc.n = Sc.n;
var Uc = b && b.querySelector("[data-mc='progresso']");
if (Uc) Uc.innerHTML = Gb();
}
function Cb() {
var Sc = Ia.calc; if (!Sc) return;
if (Sc.worker) { try { Sc.worker.terminate(); } catch (Tc) {} }
Ia.calc = null; Ia.modo = "assistente"; Ia.passo = z.length; Ra();
o("Cálculo cancelado.", "aviso", 3000);
}
function Db(Sc, Tc) {
var Uc = Ia.calc; Ia.calc = null;
Ia.r = { ok: false, motivo: "Erro no cálculo: " + (Sc || "desconhecido"), pilha: Tc || "", erroInterno: true, decisoesTela: Uc && Uc.decisoesTela };
Ia.modo = "resultado"; Ra();
}
function Eb(Sc, Tc) {
var Uc = Ia.calc; Ia.calc = null;
if (Uc && Uc.worker) { try { Uc.worker.terminate(); } catch (Vc) {} }
Sc = Sc || { ok: false, motivo: "O motor não devolveu resultado." };
Sc.decisoesTela = Uc ? Uc.decisoesTela : [];
Sc.tempoTela = Tc || (Uc ? Date.now() - Uc.t0 : 0); Sc.modoCalculo = Uc ? Uc.modo : null;
if (Ia.alt && Ia.alt.worker) { try { Ia.alt.worker.terminate(); } catch (Vc) {} }
Ia.r = Sc; Ia.rTempo = Date.now(); Ia.rPar = Uc ? Uc.par : null; Ia.alt = null; Ia.rAss = ac();
R(true);
Ia.modo = "resultado"; Ra();
p(Sc.ok ? ("Cálculo do galpão: " + (Sc.aprovado ? "APROVADO" : "REPROVADO (" + Sc.falhas + " falha(s))") + " — " + i(d(Sc.pesoTotal, d(Sc.peso, 0)), 0) + " kg de aço" +
(d(Sc.pesoTotal, 0) > d(Sc.peso, 0) + 0.5 ? " (pórticos " + i(Sc.peso, 0) + " kg, " + i(Sc.taxa, 1) + " kg/m²)." : ", " + i(Sc.taxa, 1) + " kg/m².")) : ("Cálculo do galpão: " + (Sc.motivo || "não calculou")));
}
function Fb() {
var Sc = Ia.calc || {};
return '<div class="mc-prog">' + Ga() + "<h3>Calculando o galpão</h3><p>" + (Sc.modo === "pagina" ? "Rodando na própria página (" + e(Sc.motivo || "") + ") — a tela fica parada até terminar." : "O motor trabalha em paralelo; esta janela continua respondendo.") + '</p><div data-mc="progresso">' + Gb() + "</div></div>";
}
function Gb() {
var Sc = Ia.calc || {}, Tc = Math.round((Date.now() - (Sc.t0 || Date.now())) / 1000);
var Uc = '<div style="display:flex;justify-content:center;gap:10px;margin:16px 0 8px;flex-wrap:wrap"><span class="mc-chip info">' + (Sc.rodada ? "Rodada " + Sc.rodada + " do pórtico — otimizando os perfis" : (Sc.etapa === "vento" ? "Vento" : (Sc.etapa === "secundarias" ? "Terças e travessas" : "Preparando"))) + '</span><span class="mc-chip">' + Tc + " s</span>" + (Sc.comb ? '<span class="mc-chip">' + Sc.comb + " combinações</span>" : "") + "</div>";
Uc += '<div class="mc-barra corre" style="max-width:460px;margin:0 auto"><i></i></div><ul class="mc-etapas">';
xb.forEach(function (Vc) {
if (Vc.id === "vento" && !(Sc.par && Sc.par.vento)) return;
if (Vc.id === "motores" && Sc.modo === "pagina") return;
var Wc = Sc.etapa === Vc.id ? "agora" : (Sc.feitas && Sc.feitas[Vc.id] ? "feito" : "");
Uc += '<li class="' + Wc + '"><i></i>' + e(Vc.nome) + (Vc.id === "verificacao" && Sc.etapa === Vc.id && Sc.n ? " · " + Sc.n + " verificações" : "") + "</li>";
});
return Uc + "</ul>";
}
function Hb(Sc) {
var Tc = [], Uc = fa(Sc), Vc = u(), Wc = Uc.vento;
if (Wc && Wc.ok) Tc.push({ tema: "Vento", decisao: "V0 = " + i(Wc.v0, 0) + " m/s; S1 = " + i(Wc.s1 && Wc.s1.valor, 2) + "; S2 = " + i(Wc.s2 && Wc.s2.valor, 3) + " (categoria " + Sc.vento.categoria + ", classe " + (Wc.s2 && Wc.s2.classe) + "); S3 = " + i(Wc.s3, 2) + " → q = " + i(Wc.q, 3) + " kN/m²; " + f(Wc.casos).length + " casos de vento", motivo: (Wc.v0Info && Wc.v0Info.mapa && Wc.v0Info.mapa.texto) || "NBR 6123" });
if (Uc.telha) Tc.push({ tema: "Telha e terças", decisao: "terças a cada até " + i(Uc.vaoTercas, 2) + " m (" + Vc.nome(Uc.telha) + ")", motivo: "carga de serviço na telha " + i(Uc.carga, 2) + " kN/m² (" + (Uc.governa === "vento" ? "sucção local do vento " + ea(Uc.succao && Uc.succao.zona) : "sobrecarga NBR 6120") + "); " + (Uc.vm && Uc.vm.vao ? Uc.vm.texto : "sem tabela de vão: limite de " + i(Uc.limite, 2) + " m") });
var Xc = V(Sc);
if (Sc.contraventamento && Sc.contraventamento !== "auto") {
var Yc = (H.filter(function ($c) { return $c.id === Sc.contraventamento; })[0] || {}).nome || Sc.contraventamento, Zc = Ia.solucao && Ia.solucao.id === Sc.contraventamento;
var _c = !Zc && Sc.cvModelo && Sc.cvModelo.id === Sc.contraventamento;
Tc.push({ tema: "Estabilidade", decisao: "contraventamento: " + Yc + (Zc ? " — solução proposta pelo sistema, escolhida pelo usuário" : (_c ? " — do modelo pronto “" + Sc.cvModelo.modelo + "”" : " — preferência do usuário")),
motivo: Zc ? "o cálculo anterior parou: " + Ia.solucao.problema : (_c ? Sc.cvModelo.motivo : "escolhido no assistente (passo Perfis e aços); no automático o sistema decide") });
}
if (Sc.perfis.modo !== "manual") Tc.push({ tema: "Perfis de partida", decisao: "pilar " + Xc.pilar + ", viga " + Xc.viga + " (família " + ((G.filter(function ($c) { return $c.id === Sc.perfis.familia; })[0] || {}).nome || "") + ")", motivo: "o mais leve da família com altura ≥ vão/50 (mínimo 310 mm) — partida que a 2ª ordem aceita; o otimizador sobe ou desce até o mais leve que passa" });
return Tc;
}
function Ib(Sc) {
var Tc = { ok: Sc.ok, aprovado: Sc.aprovado, peso: Sc.peso, pesoTotal: Sc.pesoTotal, taxa: Sc.taxa, grupos: {}, ligacoes: null, reacoes: {} };
["pilar", "viga"].forEach(function (Uc) { if (Sc.grupos && Sc.grupos[Uc]) Tc.grupos[Uc] = { perfil: Sc.grupos[Uc].perfil }; });
if (Sc.ligacoes && Sc.ligacoes.base) Tc.ligacoes = { base: { resumo: Sc.ligacoes.base.resumo } };
Object.keys(Sc.reacoes || {}).forEach(function (Uc) { Tc.reacoes[Uc] = { envELU: Sc.reacoes[Uc].envELU }; });
return Tc;
}
function Jb(Sc) { return (Sc && Sc.parametros && Sc.parametros.geometria && Sc.parametros.geometria.base) || (Ia.rPar && Ia.rPar.geometria && Ia.rPar.geometria.base) || "rotulada"; }
function Kb() {
var Sc = Ia.r; if (!Sc || !Sc.ok || (Ia.alt && Ia.alt.estado === "rodando")) return;
if (!hc("comparar a base dos pilares")) return;
var Tc = JSON.parse(JSON.stringify(Ia.rPar || ga(Ia.est))), Uc = Ib(Sc);
Tc.geometria.base = Jb(Sc);
var Vc = Ia.alt = { estado: "rodando", base: Tc.geometria.base === "engastada" ? "rotulada" : "engastada", t0: Date.now(), id: "a" + Date.now(), etapa: "", rodada: 0 };
Lb();
var Wc = setInterval(function () { if (Ia.alt !== Vc || Vc.estado !== "rodando") { clearInterval(Wc); return; } Lb(); }, 700);
function Xc(Zc) {
clearInterval(Wc); if (Ia.alt !== Vc) return;
if (Vc.worker) { try { Vc.worker.terminate(); } catch (_c) {} Vc.worker = null; }
if (!Zc || !Zc.ok) { Vc.estado = "erro"; Vc.motivo = (Zc && (Zc.motivo || (f(Zc.problemas)[0] || {}).texto)) || "a alternativa não fechou"; }
else { Vc.estado = "pronto"; Vc.res = Zc; }
Vc.ms = Date.now() - Vc.t0; Lb();
}
var Yc = null; try { Yc = new a.Worker("js/acocalcworker.js" + (yb() ? "?v=" + encodeURIComponent(yb()) : "")); } catch (Zc) { Yc = null; }
if (!Yc) { setTimeout(function () { var Zc = a.AcoCalcWorker, _c = null; try { _c = Zc ? Zc.limpo(Zc.rodarAlternativa(Tc, {}, Uc)) : null; } catch ($c) { _c = { ok: false, motivo: $c.message }; } Xc(_c); }, 60); return; }
Vc.worker = Yc;
Yc.onmessage = function (Zc) {
var _c = Zc.data || {}; if (_c.id !== Vc.id) return;
if (_c.tipo === "progresso") { Vc.etapa = _c.etapa; if (_c.rodada) Vc.rodada = _c.rodada; }
else if (_c.tipo === "fim") { var $c = null; try { $c = JSON.parse(_c.texto); } catch (ad) { $c = { ok: false, motivo: ad.message }; } Xc($c); }
else if (_c.tipo === "erro") Xc({ ok: false, motivo: _c.mensagem });
};
Yc.onerror = function (Zc) { if (Zc && Zc.preventDefault) Zc.preventDefault(); Xc({ ok: false, motivo: "o processo paralelo falhou" }); };
Yc.postMessage({ tipo: "alternativaBase", id: Vc.id, par: Tc, op: {}, atual: Uc });
}
function Lb() { var Sc = b && b.querySelector("[data-mc='alternativa']"); if (Sc && Ia.modo === "resultado") Sc.outerHTML = Mb(Ia.r); }
function Mb(Sc) {
if (!Sc || !Sc.ok) return "";
var Tc = Jb(Sc), Uc = Tc === "engastada" ? "rotulada" : "engastada", Vc = Ia.alt;
var Wc = '<section class="mc-card" data-mc="alternativa"><h4>Base ' + Tc + " ou " + Uc + '? <button type="button" class="mc-i" data-dica="placa-base-' + Uc + '" aria-label="Placa de base ' + Uc + '">i</button></h4>';
if (!Vc) return Wc + '<p class="mc-exp">O sistema calcula o mesmo galpão com a base ' + Uc + " e mostra a diferença de aço e o que muda na fundação. Leva o tempo de mais um cálculo; este resultado continua na tela.</p>" +
'<button class="mc-bt" data-mc-acao="comparar-base">' + t("balanca", 15) + " Comparar com base " + Uc + "</button></section>";
if (Vc.estado === "rodando") {
var Xc = Math.round((Date.now() - Vc.t0) / 1000), Yc = (xb.filter(function (bd) { return bd.id === Vc.etapa; })[0] || {}).nome || "preparando";
return Wc + '<p class="mc-exp" style="margin:0 0 8px">Calculando com base ' + Vc.base + " — " + Xc + " s" + (Vc.rodada ? " · rodada " + Vc.rodada : "") + " · " + e(Yc) + '</p><div class="mc-barra corre" style="max-width:420px"><i></i></div>' +
'<div class="mc-sols"><button class="mc-bt ghost" data-mc-acao="cancelar-alternativa">Cancelar a comparação</button></div></section>';
}
if (Vc.estado === "erro") return Wc + '<ul class="mc-avisos"><li class="erro">Com base ' + e(Vc.base) + ": " + e(Vc.motivo) + '</li></ul><button class="mc-bt" data-mc-acao="comparar-base">Tentar de novo</button></section>';
var Zc = Vc.res, _c = Zc.atual || {}, $c = Zc.alternativa || {};
function ad(bd, cd, dd) { return "<tr><td>" + e(bd) + '</td><td class="n">' + cd + '</td><td class="n" style="font-weight:700">' + dd + "</td></tr>"; }
Wc += '<p style="margin:0 0 10px;font-size:13.2px" data-mc="alternativa-texto">' + e(Zc.texto || "") + "</p>" +
'<table class="mc-tab"><thead><tr><th></th><th class="n">Agora · base ' + e(Tc) + '</th><th class="n">Com base ' + e(Vc.base) + "</th></tr></thead><tbody>" +
ad("Aço total", i(_c.pesoTotal, 0) + " kg", i($c.pesoTotal, 0) + " kg") +
ad("Taxa da estrutura principal", i(_c.taxa, 1) + " kg/m²", i($c.taxa, 1) + " kg/m²") +
ad("Pilar", e(_c.perfis && _c.perfis.pilar || "—"), e($c.perfis && $c.perfis.pilar || "—")) +
ad("Viga", e(_c.perfis && _c.perfis.viga || "—"), e($c.perfis && $c.perfis.viga || "—")) +
ad("Momento máximo na fundação", i(_c.momentoBaseMax, 1) + " kN·m", i($c.momentoBaseMax, 1) + " kN·m") +
ad("Situação", _c.aprovado ? "aprovado" : "reprovado", $c.aprovado ? "aprovado" : "reprovado") + "</tbody></table>" +
($c.baseLig ? '<p class="mc-exp" style="margin:8px 0 0"><b>Placa de base com base ' + e(Vc.base) + ":</b> " + e($c.baseLig) + "</p>" : "") +
'<div class="mc-sols"><button class="mc-bt pri" data-mc-acao="usar-alternativa">Usar a base ' + e(Vc.base) + '</button><button class="mc-bt" data-mc-acao="manter-atual">Manter a ' + e(Tc) + "</button></div>";
return Wc + "</section>";
}
function Nb() {
var Sc = Ia.alt; if (!Sc || Sc.estado !== "pronto" || !Sc.res || !Sc.res.resultado) return;
var Tc = Sc.res.resultado, Uc = Ia.est;
Uc.geometria.base = Sc.base; Uc.perfis.partida = {};
var Vc = Hb(Uc); Vc.push({ tema: "Base dos pilares", decisao: Sc.base + " — escolhida na comparação feita pelo sistema", motivo: Sc.res.texto || "as duas condições de base calculadas" });
Tc.decisoesTela = Vc; Tc.tempoTela = Sc.ms; Tc.modoCalculo = Ia.r && Ia.r.modoCalculo;
Ia.rPar = JSON.parse(JSON.stringify(Ia.rPar || ga(Uc))); Ia.rPar.geometria.base = Sc.base;
Ia.r = Tc; Ia.alt = null; Ia.rAss = ac(); R(true); Ra();
o("Resultado trocado pelo da base " + Sc.base + ".", "ok", 5000);
}
function Ob(Sc) {
if (!Sc) return '<div class="mc-vazio"><p><b>Nenhum cálculo nesta sessão.</b></p><p>Monte o galpão no assistente e clique em Calcular.</p><button class="mc-bt pri" data-mc-acao="voltar-assistente">Abrir o assistente</button></div>';
var Tc = (Sc.parametros && Sc.parametros.geometria) || Ia.est.geometria, Uc = "";
if (!Sc.ok) {
var Vc = f(Sc.problemas), Wc = Vc.filter(function (hd) { return f(hd.solucoes).length; }).length;
Uc += '<div class="mc-heroi" data-mc="resultado"><span class="mc-selo aviso" data-mc="status">NÃO CALCULOU</span><div><h3>' + e(Wc ? "Falta uma decisão para calcular" : (Vc.length ? "Um dado impede o cálculo" : "O cálculo parou")) + "</h3><p>" +
e(Wc ? "O sistema encontrou o problema e propõe " + f(Vc[0].solucoes).length + " soluções: escolha uma — ou calcule com a sugestão do sistema, que fica registrada nas decisões." : (Vc.length ? "Veja abaixo o que corrigir; o resto do galpão está pronto." : (Sc.motivo || ""))) + "</p></div></div>";
Vc.forEach(function (hd) {
var id = f(hd.solucoes), jd = hd.tipo === "estabilidade-longitudinal", kd = "";
if (id.length && jd) kd = id.map(function (ld) { return '<button class="mc-bt pri" data-mc-acao="solucao" data-mc-v="' + e(ld.id) + '">Calcular com: ' + e(ld.texto) + "</button>"; }).join("") + '<button class="mc-bt" data-mc-acao="sugestao" title="Calcula com a primeira solução e registra nas decisões que foi pedido">Calcular com a sugestão do sistema</button>';
else if (id.length) kd = '<ul class="mc-exp" style="margin:0 0 4px;width:100%">' + id.map(function (ld) { return "<li>" + e(ld.texto) + "</li>"; }).join("") + '</ul><button class="mc-bt pri" data-mc-acao="sugestao">Calcular com a sugestão do sistema</button>';
else if (hd.tipo === "vento") kd = '<button class="mc-bt pri" data-mc-acao="passo-assistente" data-mc-v="2">Revisar a geometria</button><button class="mc-bt" data-mc-acao="passo-assistente" data-mc-v="1">Revisar o local e o vento</button>';
else kd = '<button class="mc-bt pri" data-mc-acao="voltar-assistente">Revisar os dados</button>';
Uc += '<div class="mc-prob" data-mc="problema"><h5>' + t("alerta", 16) + " " + e(Tb(hd.tipo)) + "</h5><p>" + e(hd.texto) + '</p><div class="mc-sols">' + kd + "</div></div>";
});
if (!Vc.length) Uc += '<div class="mc-prob"><h5>' + t("alerta", 16) + " O motor não fechou o cálculo</h5><p>" + e(Sc.motivo || "") + '</p><div class="mc-sols"><button class="mc-bt pri" data-mc-acao="voltar-assistente">Revisar os dados</button>' + (Ia.est.contraventamento !== "auto" ? '<button class="mc-bt" data-mc-acao="solucao" data-mc-v="auto">Tentar com o contraventamento automático</button>' : "") + "</div>" + (Sc.pilha ? '<details style="margin-top:8px"><summary class="mc-exp">Detalhe técnico</summary><pre style="white-space:pre-wrap;font-size:11px">' + e(Sc.pilha) + "</pre></details>" : "") + "</div>";
if (f(Sc.decisoes).length || f(Sc.decisoesTela).length) Uc += Yb(Sc);
return Uc;
}
var Xc = Sc.grupos || {}, Yc = Qb(Sc), Zc = 0;
Object.keys(Xc).forEach(function (hd) { Zc = Math.max(Zc, d(Xc[hd].razao, 0)); });
Yc.forEach(function (hd) { Zc = Math.max(Zc, d(hd.x.razao, 0)); });
f(Sc.ligacoes && Sc.ligacoes.lista).forEach(function (hd) { Zc = Math.max(Zc, d(hd.razao, 0)); });
var _c = null; f(Sc.flambagem).forEach(function (hd) { if (hd.lambda > 0 && (_c == null || hd.lambda < _c)) _c = hd.lambda; });
var $c = Sc.modelo && Sc.modelo.layout ? Sc.modelo.layout.nV + 1 : null, ad = Sc.vento && Sc.vento.ok, bd = d(Tc.vao) * d(Tc.comprimento);
var cd = d(Sc.pesoTotal, d(Sc.peso, 0)), dd = f(Sc.avisos).filter(function (hd) { return /SEM vento|VENTO NÃO CONSIDERADO/i.test(hd); })[0];
Uc += '<div class="mc-heroi" data-mc="resultado"><span class="mc-selo' + (Sc.aprovado ? "" : " erro") + '" data-mc="status">' + (Sc.aprovado ? t("check", 15) + " APROVADO" : t("alerta", 15) + " REPROVADO") + "</span><div><h3>Galpão " + i(d(Tc.vao), 2) + " × " + i(d(Tc.comprimento), 2) + " m" + ($c ? " · " + $c + " pórticos" : "") + "</h3><p>" +
(Sc.aprovado ? Rb(Sc, Yc) : Sc.falhas + " verificação(ões) não passa(m) — veja os problemas e as trocas sugeridas abaixo.") + " · " + i((Sc.tempoTela || Sc.tempoMs || 0) / 1000, 1) + " s" + (Sc.modoCalculo === "worker" ? " em paralelo" : "") + (Sc.otimizacao ? " · " + Sc.otimizacao.iteracoes + " rodada" + (Sc.otimizacao.iteracoes > 1 ? "s" : "") : "") + "</p></div></div>";
if (dd) Uc += '<ul class="mc-avisos"><li class="erro">' + e(dd) + "</li></ul>";
Uc += '<div class="mc-kpis">' +
Sb("Aço total", i(cd, 0) + " kg", Sc.pesoTotal != null ? "pórticos " + i(Sc.peso, 0) + " kg + terças e travessas " + i(Sc.pesoSecundarias, 0) + " kg" : "pórticos, tapamentos e contraventamento", "peso") +
Sb("Taxa de aço", i(cd / (bd || 1), 1) + " kg/m²", "sobre " + i(bd, 0) + " m² cobertos" + (Sc.pesoTotal != null ? " · pórticos " + i(Sc.taxa, 1) + " kg/m²" : ""), "taxa") +
Sb("Maior aproveitamento", i(Zc * 100, 0) + " %", Zc <= 1 ? "barras, secundárias e ligações até 100 %" : "acima de 100 % não passa", "aprov") +
Sb("Flambagem global <span style='text-transform:none'>λ<sub>cr</sub></span>", _c != null ? i(_c, 2) : "—", _c == null ? "não calculado" : (_c >= 10 ? "≥ 10: 2ª ordem global pequena" : (_c >= 3 ? "entre 3 e 10: 2ª ordem considerada" : "< 3: estrutura flexível demais")), "lcr") +
Sb("Deslocabilidade", Sc.deslocabilidade ? e(Sc.deslocabilidade.classe) : "—", Sc.deslocabilidade ? "Δ2/Δ1 = " + i(Sc.deslocabilidade.razao, 2) + " (NBR 8800)" : "", "desl") +
(ad ? Sb("Vento", i(Sc.vento.v0, 0) + " m/s", "q = " + i(Sc.vento.q, 3) + " kN/m² · " + f(Sc.ventoCasos).length + " casos", "vento") : "") + "</div>";
Uc += '<section class="mc-card"><h4>Perfis finais e aproveitamento</h4><p class="mc-exp">Aproveitamento = solicitação ÷ resistência de cálculo na pior combinação e no pior ponto da barra (ou deslocamento ÷ limite, quando o serviço governa).</p><table class="mc-tab"><thead><tr><th>Grupo</th><th>Perfil</th><th>Aproveitamento</th><th>O que governa</th><th class="n">Aço</th></tr></thead><tbody>';
function ed(hd, id, jd, kd, ld, md, nd) {
var od = kd > 1 ? "erro" : (kd > 0.9 ? "aviso" : "");
return '<tr data-mc="grupo" data-mc-grupo="' + hd + '"><td><b>' + e(id) + "</b>" + (nd ? '<br><span class="mc-exp" style="margin:0">' + e(nd) + "</span>" : "") + '</td><td class="mc-perfil">' + e(jd) + "</td>" +
'<td><div class="mc-ap"><div class="mc-barra ' + od + '"><i style="width:' + Math.min(100, kd * 100).toFixed(1) + '%"></i></div><b style="color:' + (kd > 1 ? "var(--mc-erro)" : "inherit") + '">' + i(kd * 100, 0) + " %</b></div></td>" +
"<td>" + e(ld) + '</td><td class="n">' + (md != null ? i(md, 0) + " kg" : "—") + "</td></tr>";
}
["pilar", "viga", "tapamento", "contravento"].forEach(function (hd) {
var id = Xc[hd]; if (!id || !id.perfil) return;
Uc += ed(hd, J[hd] || hd, id.perfil, d(id.razao, 0), Ub(Sc, hd, id), Sc.pesoGrupos && Sc.pesoGrupos[hd] != null ? Sc.pesoGrupos[hd] : null);
});
Yc.forEach(function (hd) { Uc += ed(hd.k, hd.nome, hd.x.perfil || "—", d(hd.x.razao, 0), hd.x.governante || "—", hd.x.pesoTotal, hd.extra); });
Uc += "</tbody></table>";
if (Sc.otimizacao && f(Sc.otimizacao.log).length) Uc += '<details style="margin-top:10px"><summary class="mc-exp" style="cursor:pointer;margin:0">Como o otimizador chegou nesses perfis (' + Sc.otimizacao.log.length + " passo" + (Sc.otimizacao.log.length > 1 ? "s" : "") + ')</summary><ul class="mc-exp" style="margin:6px 0 0">' + Sc.otimizacao.log.map(function (hd) { return "<li>" + e(hd) + "</li>"; }).join("") + "</ul></details>";
Uc += "</section>";
Uc += Mb(Sc);
var fd = f(Sc.ligacoes && Sc.ligacoes.lista);
if (fd.length) {
Uc += '<section class="mc-card" data-mc="ligacoes"><h4>Ligações <span class="mc-chip ' + (Sc.ligacoes.aprovado ? "ok" : "erro") + '">' + (Sc.ligacoes.aprovado ? "todas passam" : Sc.ligacoes.falhas + " não passa(m)") + '</span></h4><p class="mc-exp">Dimensionadas com os esforços de todas as combinações últimas (NBR 8800: parafusos, soldas, chapas, placa de base e chumbadores; ' + (d(Sc.parametros && Sc.parametros.fundacao && Sc.parametros.fundacao.fck, null) != null ? "concreto C" + i(d(Sc.parametros.fundacao.fck, 0), 0) : "fck da fundação NÃO informado: placas de base A CONFIRMAR") + ").</p><table class=\"mc-tab\"><thead><tr><th>Ligação</th><th>O que sai no detalhe</th><th>Aproveitamento</th><th>O que governa</th></tr></thead><tbody>" +
fd.map(function (hd) { var id = d(hd.razao, 0), jd = id > 1 ? "erro" : (id > 0.9 ? "aviso" : ""), kd = Pb[hd.id];
return '<tr data-mc="ligacao"' + (kd ? ' data-dica="' + kd + '" data-dica-lado="esquerda"' : "") + "><td><b>" + e(hd.nome) + "</b></td><td style=\"max-width:380px\">" + e(hd.resumo || "") + (hd.sugestao ? '<br><span style="color:var(--mc-erro)">' + e(hd.sugestao) + "</span>" : "") + (hd.decisao ? '<br><span class="mc-exp" style="margin:0">' + e(hd.decisao) + "</span>" : "") +
'</td><td><div class="mc-ap"><div class="mc-barra ' + jd + '"><i style="width:' + Math.min(100, id * 100).toFixed(1) + '%"></i></div><b>' + i(id * 100, 0) + " %</b></div></td><td>" + e(hd.governante || "—") + "</td></tr>"; }).join("") + "</tbody></table></section>";
}
var gd = Vb(Sc);
if (gd.length) {
Uc += '<section class="mc-card"><h4>' + t("alerta", 16) + " Problemas e soluções</h4>";
gd.forEach(function (hd) {
var id = a.MetalCalcVista && hd.modo3d ? '<button class="mc-bt" data-mc-acao="mostrar3d" data-mc-modo="' + e(hd.modo3d) + '"' + (hd.foco ? ' data-mc-foco="' + e(hd.foco) + '"' : "") + ' title="Abre o resultado em 3D' + (hd.foco ? " com a barra " + e(hd.foco) + " em destaque" : "") + '">Mostrar no 3D</button>' : "";
Uc += '<div class="mc-prob" data-mc="problema"><h5>' + e(hd.titulo) + "</h5><p>" + e(hd.texto) + "</p>" + (hd.botoes.length || id ? '<div class="mc-sols">' + id + hd.botoes.join("") + "</div>" : "") + "</div>";
});
Uc += "</section>";
}
Uc += '<div class="mc-duas" style="align-items:start"><div>' + Yb(Sc) + "</div><div>" + Zb(Sc) + _b(Sc) + $b(Sc) + "</div></div>";
return Uc;
}
var Pb = { base: "placa-base-rotulada", baseTapamento: "placa-base-rotulada", joelho: "joelho", cumeeira: "cumeeira", clip: "clip-terca", contravento: "contraventamento-cobertura" };
function Qb(Sc) {
var Tc = [], Uc = Sc.tercas, Vc = Sc.travessas || {};
if (Uc && Uc.perfil) Tc.push({ k: "terca", nome: "Terças", x: Uc, extra: (Uc.linhas ? Uc.linhas + " linha(s) de correntes por vão" : "sem correntes") + (Uc.vao ? " · vão " + i(Uc.vao, 2) + " m" : "") });
if (Vc.lateral && Vc.lateral.perfil) Tc.push({ k: "travessaLateral", nome: "Travessas laterais", x: Vc.lateral, extra: (Vc.lateral.linhas ? Vc.lateral.linhas + " linha(s) de tirantes por vão" : "sem tirantes") });
if (Vc.oitao && Vc.oitao.perfil) Tc.push({ k: "travessaOitao", nome: "Travessas dos oitões", x: Vc.oitao, extra: (Vc.oitao.linhas ? Vc.oitao.linhas + " linha(s) de tirantes por vão" : "sem tirantes") });
return Tc;
}
function Rb(Sc, Tc) {
var Uc = ["barras dos pórticos"], Vc = function (Xc) { return Tc.some(function (Yc) { return Yc.k.indexOf(Xc) === 0; }); };
if (Vc("terca")) Uc.push("terças"); if (Vc("travessa")) Uc.push("travessas");
if (f(Sc.ligacoes && Sc.ligacoes.lista).length) Uc.push("ligações");
Uc.push("deslocamentos");
var Wc = Uc.slice(0, -1).join(", ") + " e " + Uc[Uc.length - 1];
return Wc.charAt(0).toUpperCase() + Wc.slice(1) + " passam nas verificações (NBR 8800" + (Tc.length ? " e NBR 14762" : "") + ").";
}
function Sb(Sc, Tc, Uc, Vc) { return '<div class="mc-kpi" data-mc-kpi="' + Vc + '"><small>' + Sc + "</small><b>" + Tc + "</b><span>" + Uc + "</span></div>"; }
function Tb(Sc) { return Sc === "estabilidade-longitudinal" ? "Estabilidade na direção do comprimento" : (Sc === "analise" ? "A análise não fechou" : (Sc === "vento" ? "Vento (NBR 6123)" : "Problema")); }
function Ub(Sc, Tc, Uc) {
if (Uc.governaELS) { var Vc = f(Sc.servico).filter(function (_c) { return _c.membro === Uc.membro; }).sort(function (_c, $c) { return $c.razao - _c.razao; })[0]; return Vc ? "deslocamento: " + Vc.texto : "deslocamento (serviço)"; }
if (Tc === "contravento") { var Wc = Sc.contravento && Sc.contravento.verificacao; return Wc && Wc.governante ? Wc.governante : "tração na barra"; }
var Xc = Sc.membros && Sc.membros[Uc.membro]; if (!Xc) return "—";
var Yc = Xc.governante; if (Yc && typeof Yc === "object") Yc = Yc.nome || Yc.item;
if (!Yc) { var Zc = f(Xc.verificacoes).slice().sort(function (_c, $c) { return d($c.razao, 0) - d(_c.razao, 0); })[0]; Yc = Zc ? Zc.nome + (Zc.item ? " (" + Zc.item + ")" : "") : "—"; }
return String(Yc);
}
function Vb(Sc) {
var Tc = [], Uc = {}, Vc = (Sc.parametros && Sc.parametros.geometria && Sc.parametros.geometria.base) || "rotulada";
Object.keys(Sc.membros || {}).forEach(function (Yc) {
var Zc = Sc.membros[Yc]; if (!Zc || Zc.ok) return;
var _c = f(Sc.modelo && Sc.modelo.membros).filter(function (ad) { return ad.id === Yc; })[0], $c = _c ? _c.grupo : "?";
if (!Uc[$c] || Zc.razao > Uc[$c].razao) Uc[$c] = { id: Yc, razao: Zc.razao, sugestao: Zc.sugestao, perfil: _c && _c.secao ? _c.secao.nome : "", gov: Zc.governante };
});
Object.keys(Uc).forEach(function (Yc) {
var Zc = Uc[Yc], _c = [], $c = /Trocar (.+?) por (.+?) \(/.exec(Zc.sugestao || "");
if ($c) _c.push('<button class="mc-bt pri" data-mc-acao="troca" data-mc-v="' + e(Yc + "|" + $c[2]) + '">Calcular com ' + e($c[2]) + "</button>");
_c.push('<button class="mc-bt" data-mc-acao="continuar">Mais rodadas de otimização</button>');
Tc.push({ titulo: (J[Yc] || Yc) + " — " + Zc.perfil + " com aproveitamento de " + i(Zc.razao * 100, 0) + " %", texto: (Zc.sugestao || "A barra não passa.") + (typeof Zc.gov === "string" ? " Governa: " + Zc.gov + "." : ""), botoes: _c, foco: Zc.id, modo3d: "aproveitamento" });
});
Qb(Sc).forEach(function (Yc) { if (Yc.x.ok === false) Tc.push({ titulo: Yc.nome + " — " + (Yc.x.perfil || "sem perfil") + " não passa", texto: (Yc.x.governante ? "Governa: " + Yc.x.governante + ". " : "") + (f(Yc.x.alternativas).length ? "O catálogo tem alternativas: perfil mais alto ou mais espesso, ou mais linhas de correntes/tirantes." : "Nenhum Ue do catálogo resolve: aproxime os pórticos ou use perfil laminado."), botoes: ['<button class="mc-bt" data-mc-acao="passo-assistente" data-mc-v="2">Revisar o espaçamento dos pórticos</button>'], modo3d: "aproveitamento" }); });
f(Sc.ligacoes && Sc.ligacoes.lista).forEach(function (Yc) { if (!Yc.ok) Tc.push({ titulo: Yc.nome + " — aproveitamento de " + i(d(Yc.razao, 0) * 100, 0) + " %", texto: (Yc.sugestao || "A ligação não passa.") + (Yc.governante ? " Governa: " + Yc.governante + "." : ""), botoes: [], modo3d: "aproveitamento" }); });
var Wc = f(Sc.servico).filter(function (Yc) { return Yc.razao > 1; }).sort(function (Yc, Zc) { return Zc.razao - Yc.razao; })[0];
if (Wc) {
var Xc = [];
if (Vc !== "engastada") Xc.push('<button class="mc-bt pri" data-mc-acao="engastar">Calcular com a base engastada</button>');
Xc.push('<button class="mc-bt" data-mc-acao="continuar">Mais rodadas de otimização</button>');
Tc.push({ titulo: "Deslocamento acima do limite (" + (Wc.tipo === "viga" ? "flecha da viga" : "topo do pilar") + ")", texto: i(Wc.valor * 1000, 1) + " mm para o limite de " + i(Wc.limite * 1000, 1) + " mm (" + Wc.texto + ", " + Wc.ref + "). Mais rigidez resolve: base engastada ou perfis maiores.", botoes: Xc, modo3d: "deformada" });
}
if (Sc.deslocabilidade && Sc.deslocabilidade.classe === "grande") Tc.push({ titulo: "Estrutura de grande deslocabilidade", texto: "Δ2/Δ1 = " + i(Sc.deslocabilidade.razao, 2) + ": a NBR 8800 pede análise rigorosa. Aumente a rigidez — base engastada ou perfis maiores.", botoes: Vc !== "engastada" ? ['<button class="mc-bt pri" data-mc-acao="engastar">Calcular com a base engastada</button>'] : [], modo3d: "flambagem" });
return Tc;
}
var Wb = { "Pórticos": "P", "Terças": "T", "Telha e terças": "T", "Travessas de fechamento": "Tr", "Travessas dos oitões": "Tr", "Colunas de tapamento": "C", "Contraventamento": "X", "Contraventamento das paredes": "X", "Análise estrutural": "2ª", "Mãos-francesas": "MF", "Flambagem global": "λ", "Vento": "V", "Perfis de partida": "W", "Estabilidade": "!", "Travessas laterais": "Tr" };
var Xb = { "Terças": "terca", "Telha e terças": "terca", "Travessas de fechamento": "travessa-fechamento", "Travessas dos oitões": "travessa-fechamento", "Colunas de tapamento": "coluna-tapamento", "Contraventamento": "contraventamento-cobertura", "Contraventamento das paredes": "contraventamento-parede", "Mãos-francesas": "mao-francesa", "Flambagem global": "deformada", "Pórticos": "portico-alma-cheia", "Vento": "vento-90", "Perfis de partida": "secao-w", "Estabilidade": "contraventamento-cobertura", "Travessas laterais": "travessa-fechamento" };
function Yb(Sc) {
var Tc = f(Sc.decisoesTela).concat(f(Sc.decisoes));
if (!Tc.length) return "";
return '<section class="mc-card" data-mc="decisoes"><h4>Decisões do sistema <span class="mc-chip">' + Tc.length + '</span></h4><p class="mc-exp">O que o sistema decidiu sozinho e por quê — o mesmo texto vai para o memorial.</p>' +
Tc.map(function (Uc) { var Vc = Xb[Uc.tema]; return '<div class="mc-dec"' + (Vc ? ' data-dica="' + Vc + '" data-dica-lado="direita"' : "") + '><span class="mc-di">' + e(Wb[Uc.tema] || (Uc.tema || "?").charAt(0)) + "</span><div><b>" + e(Uc.tema) + "</b><p>" + e(Uc.decisao) + '</p><span class="mc-pq">' + e(Uc.motivo) + "</span></div></div>"; }).join("") + "</section>";
}
function Zb(Sc) {
var Tc = f(Sc.servico); if (!Tc.length) return "";
var Uc = {}; Tc.forEach(function (Wc) { if (!Uc[Wc.tipo] || Wc.razao > Uc[Wc.tipo].razao) Uc[Wc.tipo] = Wc; });
var Vc = { pilarTopo: "Topo dos pilares (horizontal)", viga: "Flecha das vigas de cobertura", tapamento: "Colunas de tapamento" };
return '<section class="mc-card"><h4>Deslocamentos (serviço) <button type="button" class="mc-i" data-dica="deformada" aria-label="Deformada">i</button></h4><table class="mc-tab"><thead><tr><th>Onde</th><th class="n">Valor</th><th class="n">Limite</th><th>Uso</th></tr></thead><tbody>' +
Object.keys(Uc).map(function (Wc) { var Xc = Uc[Wc], Yc = Xc.razao > 1 ? "erro" : (Xc.razao > 0.9 ? "aviso" : ""); return "<tr><td><b>" + e(Vc[Wc] || Wc) + '</b><br><span class="mc-exp" style="margin:0">' + e(Xc.texto) + '</span></td><td class="n">' + i(Xc.valor * 1000, 1) + ' mm</td><td class="n">' + i(Xc.limite * 1000, 1) + ' mm</td><td><div class="mc-ap" style="min-width:120px"><div class="mc-barra ' + Yc + '"><i style="width:' + Math.min(100, Xc.razao * 100).toFixed(1) + '%"></i></div><b>' + i(Xc.razao * 100, 0) + " %</b></div></td></tr>"; }).join("") + "</tbody></table></section>";
}
function _b(Sc) {
var Tc = Sc.reacoes || {}, Uc = Object.keys(Tc); if (!Uc.length) return "";
var Vc = Sc.modelo && Sc.modelo.layout, Wc = Vc ? Vc.nV : null, Xc = { ext: [], int: [], tap: [] };
Uc.forEach(function (Zc) { var _c = /^B(\d+)[LR]$/.exec(Zc); if (_c) { var $c = +_c[1]; ($c === 0 || $c === Wc ? Xc.ext : Xc.int).push(Zc); } else Xc.tap.push(Zc); });
function Yc(Zc, _c) {
if (!_c.length) return "";
var $c = 0, ad = 0, bd = 0, cd = 0;
_c.forEach(function (dd) { var ed = Tc[dd].envELU || {}; $c = Math.max($c, d((ed.Fy || [])[1], 0)); ad = Math.max(ad, -d((ed.Fy || [])[0], 0)); bd = Math.max(bd, Math.abs(d((ed.Fx || [])[0], 0)), Math.abs(d((ed.Fx || [])[1], 0)), Math.abs(d((ed.Fz || [])[0], 0)), Math.abs(d((ed.Fz || [])[1], 0))); cd = Math.max(cd, Math.abs(d((ed.Mx || [])[0], 0)), Math.abs(d((ed.Mx || [])[1], 0)), Math.abs(d((ed.Mz || [])[0], 0)), Math.abs(d((ed.Mz || [])[1], 0))); });
return "<tr><td><b>" + Zc + '</b><br><span class="mc-exp" style="margin:0">' + _c.length + ' apoio(s)</span></td><td class="n">' + i($c, 1) + '</td><td class="n">' + (ad > 0.05 ? i(ad, 1) : "—") + '</td><td class="n">' + i(bd, 1) + '</td><td class="n">' + (cd > 0.05 ? i(cd, 1) : "—") + "</td></tr>";
}
return '<section class="mc-card"><h4>Cargas na fundação <span class="mc-chip">para o projeto de fundação</span></h4><p class="mc-exp">Envoltória das combinações últimas (valores de cálculo). Por caso, característicos, no memorial.</p><table class="mc-tab"><thead><tr><th>Apoios</th><th class="n">Compressão kN</th><th class="n">Arrancamento kN</th><th class="n">Horizontal kN</th><th class="n">Momento kN·m</th></tr></thead><tbody>' +
Yc("Pilares dos pórticos extremos", Xc.ext) + Yc("Pilares dos pórticos internos", Xc.int) + Yc("Colunas de tapamento", Xc.tap) + "</tbody></table></section>";
}
function $b(Sc) {
var Tc = f(Sc.avisos).filter(function (Yc) { return !/VENTO NÃO CONSIDERADO/.test(Yc); }), Uc = {}, Vc = [];
Tc.forEach(function (Yc) {
var Zc = /^([A-Z]{1,3}\d+[A-Z]?(?:_\d+)*) \(([^)]+)\): (.*)$/.exec(String(Yc)), _c = Zc ? Zc[2] + "|" + Zc[3] : Yc;
if (!Uc[_c]) { Uc[_c] = { perfil: Zc ? Zc[2] : null, texto: Zc ? Zc[3] : Yc, ids: [] }; Vc.push(_c); }
if (Zc) Uc[_c].ids.push(Zc[1]);
});
var Wc = Vc.map(function (Yc) { var Zc = Uc[Yc]; return Zc.ids.length ? Zc.texto.replace(/\.$/, "") + " — " + Zc.perfil + ", " + (Zc.ids.length > 1 ? Zc.ids.length + " barras (" + Zc.ids.slice(0, 6).join(", ") + (Zc.ids.length > 6 ? "…" : "") + ")" : "barra " + Zc.ids[0]) + "." : Zc.texto; });
if (!Wc.length) return "";
var Xc = Wc.length > 8;
return '<section class="mc-card"><h4>Avisos <span class="mc-chip aviso">' + Wc.length + '</span></h4><ul class="mc-avisos">' + Wc.slice(0, 8).map(function (Yc) { return "<li>" + e(Yc) + "</li>"; }).join("") + "</ul>" + (Xc ? '<details><summary class="mc-exp" style="cursor:pointer">Mais ' + (Wc.length - 8) + ' avisos</summary><ul class="mc-avisos">' + Wc.slice(8).map(function (Yc) { return "<li>" + e(Yc) + "</li>"; }).join("") + "</ul></details>" : "") + "</section>";
}
function ac() { try { var Sc = a.NativCalc; return Sc && Ia.est ? Sc.assinatura(ga(Ia.est)) : null; } catch (Tc) { return null; } }
function bc() {
if (!a.MetalNativUI || !Ia.r) return null;
var Sc = Ia.r;
return a.MetalNativUI.abrir("galpao", { resultado: function () { return Sc; }, velho: function () { var Tc = ac(); return Ia.r !== Sc || (!!Ia.rAss && Tc !== Ia.rAss); },
podeMemorial: function () { return hc("gerar o memorial"); }, completo: function () { qc(); } });
}
function cc(Sc) { var Tc = Sc && Sc.parametros && Sc.parametros.geometria; return !!((Tc && d(Tc.aguas, 2) === 1) || (Sc && Sc.modelo && Sc.modelo.layout && Sc.modelo.layout.aguas === 1)); }
function dc() {
var Sc = Ia.r, Tc = Sc && Sc.ok, Uc = cc(Sc);
function Vc(Wc, Xc, Yc, Zc, _c) { return '<button class="mc-bt' + (Wc === "gerar3d" ? " pri" : "") + '" data-mc-acao="' + Wc + '"' + (Zc ? "" : " disabled") + ' title="' + e(_c) + '">' + t(Yc, 15) + " " + Xc + "</button>"; }
return '<footer class="mc-rod"><div class="mc-acoes">' +
'<button class="mc-bt ghost" data-mc-acao="voltar-assistente" style="margin-right:auto">' + t("editar", 15) + " Editar os dados</button>" +
Vc("vista3d", "Ver em 3D", "olho", Tc && !!a.MetalCalcVista, a.MetalCalcVista ? "Deformada, esforços e flambagem no 3D" : "A vista 3D dos resultados está em preparação (js/metalcalcvista.js)") +
Vc("memorial", "Memorial", "relatorio", Tc && !!(a.AcoMemorial && AcoMemorial.gerar), a.AcoMemorial ? "Memorial de cálculo para imprimir ou salvar em PDF" : "O memorial está em preparação (js/acomemorial.js)") +
Vc("nativ", "Verificações NativBIM", "grafico", Tc && !!a.MetalNativUI, "Cada verificação do cálculo, o 3D por aproveitamento e o memorial no padrão NativBIM") +
Vc("pranchas", "Pranchas", "prancha", Tc && !!(a.AcoPranchas && AcoPranchas.gerar), a.AcoPranchas ? "Pranchas no padrão da casa, na tela e em Navegador › Folhas" : "As pranchas estão em preparação (js/acopranchas.js)") +
"" +
"" +
(function () {
var Wc = Tc && !!a.BimMetalUI && !!(a.BimMetalGalpao && BimMetalGalpao.parDoCalculo), Xc = Ic();
if (Xc) return Vc("gerar3d", "Atualizar o galpão no modelo", "estrutura", Wc, "Refaz no mesmo lugar as " + Xc.n + " peças do galpão que este cálculo desenhou, com os perfis e ligações novos — não cria outro. As peças desenhadas à parte ficam. Ctrl+Z desfaz.");
return Vc("gerar3d", "Gerar o modelo 3D", "estrutura", Wc, "Desenha o galpão no BIM igual ao cálculo: perfis, terças, travessas, contraventamento e ligações dimensionadas");
})() + "</div></footer>";
}
function ec() {
var Sc = a.AcoNormas;
if (!Sc) return '<div class="mc-vazio">A tabela de normas (js/aconormas.js) não carregou.</div>';
var Tc = Sc.lista(), Uc = Sc.doMotor(), Vc = Sc.resumo();
var Wc = '<div class="mc-ph"><div><h3>Normas configuradas</h3><p>As normas brasileiras que o cálculo usa, a edição em vigor e a que o motor aplica hoje. ' + e(Vc.texto) + "</p></div></div>";
Wc += '<div class="mc-pend">' + t("alerta", 18) + "<div><b>Pendência</b><br>" + e(Sc.PENDENCIA) + "</div></div>";
Wc += '<div class="mc-normas" data-mc="normas">' + Tc.map(function (Xc) {
var Yc = Xc.sit.tom === "ok" ? "ok" : (Xc.sit.tom === "aviso" ? "aviso" : (Xc.sit.tom === "info" ? "info" : ""));
return '<article class="mc-norma" data-mc-norma="' + Xc.id + '"><div class="mc-cod">' + e(Xc.norma) + "<small>em vigor: " + e(Xc.vigente) + "</small></div>" +
"<div><h5>" + e(Xc.titulo) + "</h5><p>" + e(Xc.tema) + "</p><dl><dt>No motor</dt><dd>" + e(Xc.usada) + "</dd><dt>Texto na biblioteca</dt><dd>" + e(Xc.texto) + "</dd><dt>Arquivos</dt><dd>" + e(f(Xc.motor).join(", ")) + "</dd></dl></div>" +
'<div class="mc-sit"><span class="mc-chip ' + Yc + '">' + e(Xc.sit.curto) + '</span><span class="mc-exp" style="margin:0">' + e(Xc.sit.rotulo) + "</span></div></article>";
}).join("") + "</div>";
if (Uc.length) Wc += '<section class="mc-card" style="margin-top:14px"><h4>O que cada motor carregado declara</h4><table class="mc-tab"><tbody>' + Uc.map(function (Xc) { return "<tr><td><b>" + e(Xc.motor) + '</b><br><span class="mc-exp" style="margin:0">' + e(Xc.arquivo) + "</span></td><td>" + e(Xc.texto) + "</td></tr>"; }).join("") + "</tbody></table></section>";
Wc += '<div class="mc-duas" style="margin-top:14px"><section class="mc-card"><h4>Normas de produto (catálogos)</h4><table class="mc-tab"><tbody>' + Sc.PRODUTO.map(function (Xc) { return "<tr><td><b>" + e(Xc.norma) + "</b></td><td>" + e(Xc.titulo) + '<br><span class="mc-exp" style="margin:0">' + e(Xc.uso) + "</span></td></tr>"; }).join("") + "</tbody></table></section>" +
'<section class="mc-card"><h4>Próxima etapa: trabalho em altura</h4><table class="mc-tab"><tbody>' + Sc.PROXIMAS.map(function (Xc) { return "<tr><td><b>" + e(Xc.norma) + "</b></td><td>" + e(Xc.titulo) + '<br><span class="mc-exp" style="margin:0">' + e(Xc.uso) + "</span></td></tr>"; }).join("") + "</tbody></table></section></div>";
return Wc;
}
function fc() {
var Sc = s(), Tc = String((Sc && Sc.nome) || "obra");
try { Tc = Tc.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (Uc) {}
return Tc.replace(/[^\w.-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "obra";
}
function gc(Sc, Tc, Uc) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var Vc = TesteModulo.marcarArquivo(Sc, Tc, Uc, "modela:metalica"); if (!Vc) return false; Sc = Vc.nome; Tc = Vc.dados; }
if (a.BimMetalUI && BimMetalUI.baixar) return BimMetalUI.baixar(Sc, Tc, Uc);
try { var Wc = new Blob([Tc], { type: Uc || "application/octet-stream" }), Xc = URL.createObjectURL(Wc), Yc = b.createElement("a"); Yc.href = Xc; Yc.download = Sc; b.body.appendChild(Yc); Yc.click(); Yc.remove(); setTimeout(function () { URL.revokeObjectURL(Xc); }, 5000); return true; } catch (Zc) { return false; }
}
function hc(Sc) { var Tc = a.LicencaFuncao; return Tc && Tc.guarda ? Tc.guarda("metalica", Sc) : true; }
function ic() { var Sc = new Date(); function Tc(Uc) { return (Uc < 10 ? "0" : "") + Uc; } return Tc(Sc.getDate()) + "/" + Tc(Sc.getMonth() + 1) + "/" + Sc.getFullYear(); }
function jc() { var Sc = {}, Tc = null; try { if (a.Empresa && Empresa.dados) Sc = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) Tc = Empresa.logo(); } catch (Uc) {} return { d: Sc, logo: Tc }; }
function kc(Sc) {
if (!Sc) return null;
return { fabricante: Sc.fabricante, modelo: Sc.modelo, espessura_mm: Sc.espessura, revestimento: Sc.revestimento || Sc.acabamento, peso_kN_m2: Sc.peso,
peso_obs: Sc.peso == null && Sc.pesoAdotado ? Sc.pesoAdotado.texto : Sc.pesoObs, largura_util_m: Sc.larguraUtil, altura_onda_mm: Sc.alturaOnda,
inclinacao_min_pct: Sc.inclMin, fonte: Sc.fonte, pagina: Sc.pagina, tabela_tecnica: Sc.tt, tabela_tecnica_notas: Sc.ttNotas, instalacao: Sc.links };
}
function lc(Sc) {
var Tc = u(), Uc = null;
["esquerda", "direita", "frente", "fundo"].some(function (Vc) { var Wc = Sc.fechamentos[Vc]; if (!Wc || Wc.tipo === "aberto") return false; Uc = Wc.tipo === "telha" ? X(Sc, Wc) : W(Wc); return !!Uc; });
return Uc || (Tc ? null : null);
}
function mc() { var Sc = u(), Tc = []; if (Sc && Sc.FONTES) Object.keys(Sc.FONTES).forEach(function (Uc) { var Vc = Sc.FONTES[Uc]; Tc.push({ id: Uc, titulo: Vc.titulo, url: Vc.url, edicao: Vc.edicao }); }); return Tc; }
function nc(Sc) {
var Tc = jc(), Uc = s() || {}, Vc = Ia.est.local, Wc = fa(Ia.est);
return {
empresa: { nome: Tc.d.nome || "", cnpj: Tc.d.cnpj || "", endereco: [Tc.d.endereco, Tc.d.cidade].filter(Boolean).join(" — "), logoDataUrl: Tc.logo || "" },
responsavel: { nome: Tc.d.responsavel || "", titulo: Tc.d.titulo || "", crea: Tc.d.crea || "" },
obra: { nome: Uc.nome || "", endereco: Vc.endereco || Uc.local || Vc.texto || "", cidade: "", cliente: Uc.clienteNome || "", lat: d(Vc.lat, null), lon: d(Vc.lon, null) },
revisao: "R00", data: new Date(), versao: yb(), imagens: Sc || {},
fechamentos: { telha: kc(Wc.telha), paredes: kc(lc(Ia.est)) },
fontes: mc()
};
}
function oc() {
var Sc = jc(), Tc = s() || {}, Uc = Ia.est.local;
return { empresa: Sc.d && Sc.d.nome ? Sc.d : "", responsavel: Sc.d.responsavel || "", registro: Sc.d.crea || "", tituloProfissional: Sc.d.titulo || "",
obra: Tc.nome || "", proprietario: Tc.clienteNome || "", contratante: Tc.clienteNome || "", local: Uc.endereco || Tc.local || "",
codigo: "EST-MET", revisao: "R00", data: ic(), formato: "A1", logo: Sc.logo || null };
}
function pc(Sc) {
var Tc = a.MetalCalcVista;
if (!Tc || !Tc.abrir || !b) return Promise.resolve({});
return new Promise(function (Uc) {
var Vc = b.createElement("div"), Wc = null, Xc = {};
Vc.style.cssText = "position:fixed;left:-12000px;top:0;width:1400px;height:900px;pointer-events:none";
b.body.appendChild(Vc);
function Yc() { try { if (Wc && Wc.destruir) Wc.destruir(); } catch (Zc) {} Vc.remove(); Uc(Xc); }
try { Wc = Tc.abrir(Vc, Sc, { modo: "aproveitamento", tema: "claro", animar: false, barra: false }); } catch (Zc) { Yc(); return; }
setTimeout(function () {
try { Xc.perspectiva = Wc.foto(1400, 900); } catch (Zc) {}
try { Wc.modo("deformada"); Xc.deformada = Wc.foto(1400, 900); } catch (Zc) {}
try { Wc.modo("flambagem"); if (Wc.animar) Wc.animar(false); Xc.flambagem = Wc.foto(1400, 900); } catch (Zc) {}
Object.keys(Xc).forEach(function (Zc) { if (!/^data:image\/png/.test(String(Xc[Zc] || ""))) delete Xc[Zc]; });
Yc();
}, 450);
});
}
function qc() {
if (!hc("gerar o memorial")) return;
var Sc = Ia.r, Tc = a.AcoMemorial; if (!Sc || !Sc.ok || !Tc || !Tc.gerar) { o("O memorial sai de um cálculo que fechou.", "aviso"); return; }
var Uc = null; try { Uc = a.open("", "_blank"); } catch (Vc) { Uc = null; }
if (Uc && Uc.document) { try { Uc.document.write('<!doctype html><meta charset="utf-8"><title>Memorial</title><p style="font:15px system-ui;padding:40px;color:#334">Montando o memorial de cálculo…</p>'); } catch (Vc) {} }
p("Montando o memorial de cálculo (fotos do 3D, figuras e verificações)…");
pc(Sc).then(function (Vc) { return Tc.gerar(Sc, nc(Vc)); }).then(function (Vc) {
var Wc = typeof Vc === "string" ? Vc : (Vc && Vc.html) || "";
if (Wc && a.UnidadesMemorial) Wc = UnidadesMemorial.preparar(Wc);
if (!Wc) { if (Uc) try { Uc.close(); } catch (Yc) {} o("Memorial: " + ((Vc && Vc.motivo) || "não gerou conteúdo") + ".", "erro", 9000); return; }
if (a.TesteModulo && TesteModulo.marcarHtml) { var Xc = TesteModulo.marcarHtml(Wc, "modela:metalica"); if (Xc == null) { if (Uc) try { Uc.close(); } catch (Yc) {} return; } Wc = Xc; }
Ia.ultimoMemorial = { titulo: Vc.titulo, secoes: f(Vc.secoes).length, avisos: f(Vc.avisos).length, bytes: Wc.length };
if (Uc && Uc.document) { Uc.document.open(); Uc.document.write(Wc); Uc.document.close(); o("Memorial aberto em outra aba: imprima ou salve em PDF (Ctrl+P)." + (f(Vc.avisos).length ? " " + Vc.avisos.length + " conferência(s) acusada(s) na seção 13." : ""), "ok", 8000); }
else { gc(fc() + "-memorial-metalica.html", Wc, "text/html"); o("Memorial baixado (.html): abra e imprima em PDF.", "ok", 7000); }
}, function (Vc) { if (Uc) try { Uc.close(); } catch (Wc) {} o("Memorial: " + (Vc && Vc.message ? Vc.message : Vc), "erro", 9000); });
}
function rc() {
if (!hc("gerar as pranchas")) return;
var Sc = Ia.r, Tc = a.AcoPranchas; if (!Sc || !Sc.ok || !Tc || !Tc.gerar) { o("As pranchas saem de um cálculo que fechou.", "aviso"); return; }
var Uc = null;
try { Uc = Tc.gerar(Sc, oc()); } catch (Vc) { o("Pranchas: " + Vc.message, "erro", 9000); return; }
if (!Uc || !Uc.ok || !f(Uc.folhas).length) { o("Pranchas: " + ((Uc && f(Uc.avisos)[0]) || "nada gerado") + ".", "erro", 9000); return; }
Ia.pranchas = Uc; Ia.modo = "pranchas"; Ra();
try { if (a.MetalFolhasBim) a.MetalFolhasBim.enviar(Uc, {}); } catch (Vc) { }
}
function sc() {
var Sc = Ia.pranchas || { folhas: [], avisos: [] };
var Tc = '<div class="mc-ph"><div><h3>Pranchas do projeto executivo</h3><p>' + Sc.folhas.length + " folhas " + e((Sc.folhas[0] || {}).formato || "A1") + " no padrão da casa (carimbo RA). Imprima em PDF ou baixe os desenhos.</p></div></div>";
if (f(Sc.avisos).length) Tc += '<ul class="mc-avisos">' + Sc.avisos.map(function (Uc) { return "<li>" + e(Uc) + "</li>"; }).join("") + "</ul>";
Tc += '<div class="mc-modelos" data-mc="pranchas">' + Sc.folhas.map(function (Uc, Vc) {
return '<div class="mc-mod" style="cursor:default"><div class="mc-fig" style="background:#fff;cursor:zoom-in" data-mc-acao="prancha-ver" data-mc-v="' + Vc + '" title="Ver a folha grande">' + Uc.svg + '</div><div class="mc-mc"><b>' + e((Uc.numero ? Uc.numero + " — " : "") + Uc.titulo) + '</b><p>Escala ' + e(Uc.escala || "indicada") + '</p><div class="mc-ds"><button class="mc-bt" data-mc-acao="prancha-svg" data-mc-v="' + Vc + '">Baixar SVG</button><button class="mc-bt" data-mc-acao="prancha-dxf" data-mc-v="' + Vc + '">Baixar DXF</button></div></div></div>';
}).join("") + "</div>";
return Tc;
}
function tc() {
var Sc = Ia.pranchas || { folhas: [] }, Tc = Ia.folha || 0, Uc = Sc.folhas[Tc];
if (!Uc) return '<div class="mc-vazio">Sem folha.</div>';
return '<div class="mc-ph"><div><h3>' + e((Uc.numero ? Uc.numero + " — " : "") + Uc.titulo) + "</h3><p>Folha " + (Tc + 1) + " de " + Sc.folhas.length + " · " + e(Uc.formato || "A1") + " · escala " + e(Uc.escala || "indicada") + '</p></div><span class="mc-cont"><button class="mc-bt" data-mc-acao="prancha-svg" data-mc-v="' + Tc + '">Baixar SVG</button><button class="mc-bt" data-mc-acao="prancha-dxf" data-mc-v="' + Tc + '">Baixar DXF</button></span></div>' +
'<div class="mc-papel" style="padding:0;background:#fff" data-mc="folha">' + Uc.svg + "</div>";
}
function uc() {
var Sc = Ia.pranchas; if (!Sc) return;
if (!hc("imprimir as pranchas")) return;
var Tc = Sc.folhas[0] || {}, Uc = { A0: [1189, 841], A1: [841, 594], A2: [594, 420], A3: [420, 297], A4: [297, 210] }[Tc.formato || "A1"] || [841, 594];
var Vc = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pranchas — estrutura metálica — ' + e((s() || {}).nome || "") + "</title><style>@page{size:" + Uc[0] + "mm " + Uc[1] + "mm;margin:0}html,body{margin:0;background:#888}.f{width:" + Uc[0] + "mm;height:" + Uc[1] + "mm;background:#fff;page-break-after:always;overflow:hidden;margin:0 auto 8mm}.f svg{width:100%;height:100%;display:block}@media print{body{background:#fff}.f{margin:0}}</style></head><body>" +
Sc.folhas.map(function (Xc) { return '<div class="f">' + Xc.svg + "</div>"; }).join("") + "</body></html>";
if (a.TesteModulo && TesteModulo.marcarHtml) { Vc = TesteModulo.marcarHtml(Vc, "modela:metalica"); if (Vc == null) return; }
var Wc = null; try { Wc = a.open("", "_blank"); } catch (Xc) { Wc = null; }
if (Wc && Wc.document) { Wc.document.open(); Wc.document.write(Vc); Wc.document.close(); o("Pranchas abertas em outra aba: imprima em PDF no tamanho " + (Tc.formato || "A1") + ".", "ok", 7000); }
else gc(fc() + "-pranchas-metalica.html", Vc, "text/html");
}
function vc() {
var Sc = Ia.pranchas; if (!Sc || !a.BimBcf || !BimBcf.zipEscrever) { o("O gerador de .zip não carregou.", "erro"); return; }
if (!hc("baixar as pranchas")) return;
var Tc = {}; Sc.folhas.forEach(function (Uc, Vc) { Tc[(Uc.numero || ("folha-" + (Vc + 1))).replace(/[^\w.-]+/g, "-") + "-" + String(Uc.titulo || "").replace(/[^\w.-]+/g, "-").slice(0, 40) + ".svg"] = Uc.svg; });
gc(fc() + "-pranchas-metalica.zip", BimBcf.zipEscrever(Tc), "application/zip");
}
function wc(Sc) {
var Tc = Ia.pranchas, Uc = a.PranchasDxf, Vc = Tc && Tc.folhas[Sc];
if (!Vc) return;
if (!Uc) { o("O DXF das pranchas não carregou (js/pranchasdxf.js).", "erro"); return; }
if (!hc("baixar o DXF da prancha")) return;
var Wc = null; try { Wc = Uc.dxfDaFolha(Vc); } catch (Xc) { o("DXF: " + Xc.message, "erro", 9000); return; }
if (gc(fc() + "-" + Uc.nomeArquivo(Vc, Sc), Wc, "application/dxf") !== false) o("DXF da folha " + (Vc.numero || (Sc + 1)) + " baixado (R2000, mm de papel 1:1, layers do Padrão RA). O AutoCAD abre direto e salva em DWG.", "ok", 8000);
}
function xc() {
var Sc = Ia.pranchas, Tc = a.PranchasDxf;
if (!Sc) return;
if (!Tc || !a.BimBcf || !BimBcf.zipEscrever) { o("O DXF das pranchas (ou o gerador de .zip) não carregou.", "erro"); return; }
if (!hc("baixar o DXF das pranchas")) return;
var Uc = null; try { Uc = Tc.arquivos(Sc); } catch (Vc) { o("DXF: " + Vc.message, "erro", 9000); return; }
if (!Uc || !Uc.nomes.length) { o("DXF: " + ((Uc && Uc.avisos[0]) || "nada gerado") + ".", "erro", 9000); return; }
if (gc(fc() + "-pranchas-metalica-dxf.zip", BimBcf.zipEscrever(Uc.arquivos), "application/zip") !== false)
o(Uc.nomes.length + " DXF (R2000, mm de papel 1:1, layers do Padrão RA com a pena de cada uma, textos e cotas como entidades, carimbo RA)." + (Uc.avisos.length ? " " + Uc.avisos.length + " aviso(s): " + Uc.avisos[0] : "") + " O AutoCAD abre direto e salva em DWG.", "ok", 9000);
}
function yc() {
var Sc = (fc() + "-cype3d").replace(/[^A-Za-z0-9_-]+/g, "_");
return { base: Sc, arquivoIfc: Sc + ".ifc", obra: (s() || {}).nome || "" };
}
function zc() {
var Sc = a.AcoCype, Tc = Ia.r && Ia.r.ok ? Ia.r : null, Uc = yc(), Vc = "";
if (!Sc || !Sc.comoUsarHTML) return '<div class="mc-vazio">O guia do CYPE (js/acocype.js) não carregou.</div>';
try { Vc = String(Sc.comoUsarHTML(Tc, Uc) || ""); } catch (Wc) { return '<div class="mc-vazio">O guia do CYPE não abriu: ' + e(Wc && Wc.message || Wc) + "</div>"; }
Vc = Vc.replace('<ol class="guia">', '<ol class="guia" role="list">');
return '<div class="mc-ph"><div><h3>Como usar no CYPE 3D</h3><p>' + (Tc ?
"Do pacote <b>" + e(Uc.base) + ".zip</b> até comparar o resultado, com os números deste cálculo. O roteiro (.html) que vai no .zip traz o mesmo passo a passo e todas as tabelas (seções, flambagem, cargas e combinações) para consultar ao lado do CYPE." :
"O passo a passo geral. Depois de calcular, o guia mostra os números da obra.") + "</p></div>" +
(Tc && Sc.arquivos ? '<button class="mc-bt" data-mc-acao="cype">' + t("exportar", 15) + " Baixar o pacote (.zip)</button>" : "") + "</div>" +
'<section class="mc-card mc-guia" data-mc="cype-guia">' + Vc + "</section>";
}
function Ac() {
var Sc = Ia.cypeVolta;
if (Sc === "vista") return "resultado";
if (Sc === "folha") return "pranchas";
if (Sc === "resultado" || Sc === "pranchas") return Ia.r ? Sc : "assistente";
if (Sc === "assistente" || Sc === "normas" || Sc === "modelos") return Sc;
return Ia.r ? "resultado" : "assistente";
}
function Bc(Sc) {
if (Sc) Ia.cypeVolta = Sc;
else if (Ia.modo !== "cypeguia") Ia.cypeVolta = Ia.modo === "calculando" ? "assistente" : Ia.modo;
Ia.modo = "cypeguia"; Ra();
var Tc = b && b.querySelector(".mc-palco"); if (Tc) Tc.scrollTop = 0;
return true;
}
function Cc() {
if (Ia.cypeVolta === "fechar") { Ia.cypeVolta = null; La(); return; }
Ia.modo = Ac(); Ia.cypeVolta = null; Ra();
}
function Dc(Sc, Tc, Uc, Vc, Wc) {
o(Sc, Tc, Uc);
try {
var Xc = b ? b.querySelectorAll("#toasts .toast") : [], Yc = Xc.length ? Xc[Xc.length - 1] : null;
if (!Yc || Yc.textContent.indexOf(Sc.slice(0, 24)) !== 0) return null;
var Zc = b.createElement("button");
Zc.type = "button"; Zc.className = "mc-toast-acao"; Zc.textContent = Vc; Zc.setAttribute("data-mc-toast", "acao");
Zc.addEventListener("click", function (_c) { _c.stopPropagation(); try { Yc.remove(); } catch ($c) {} Wc(); });
Yc.appendChild(Zc);
return Zc;
} catch (_c) { return null; }
}
function Ec() {
if (!hc("exportar para o CYPE 3D")) return;
var Sc = Ia.r, Tc = a.AcoCype; if (!Sc || !Sc.ok || !Tc) { o("A exportação para o CYPE sai de um cálculo que fechou.", "aviso"); return; }
var Uc = yc(), Vc = null;
try { Vc = Tc.arquivos ? Tc.arquivos(Sc, Uc) : null; } catch (Yc) { o("CYPE: " + Yc.message, "erro", 9000); return; }
if (!Vc || !Vc.length) { o("O exportador do CYPE não devolveu arquivos.", "erro"); return; }
if (a.BimBcf && BimBcf.zipEscrever) {
var Wc = {}; Vc.forEach(function (Yc) { Wc[Yc.nome] = Yc.conteudo; });
gc(Uc.base + ".zip", BimBcf.zipEscrever(Wc), "application/zip");
} else Vc.forEach(function (Yc) { gc(Yc.nome, Yc.conteudo, Yc.tipo); });
Ia.ultimoCype = Vc.map(function (Yc) { return Yc.nome; });
var Xc = "Pacote para o CYPE 3D baixado: IFC com o modelo analítico, texto da geometria por etiqueta e o roteiro (.html) com seções, cargas e combinações.";
if (Ia.modo === "cypeguia" && Ja()) o(Xc, "ok", 8000);
else Dc(Xc, "ok", 15000, "Ver como usar", function () { Rc.comoUsarCype(); });
}
var Fc = null;
function Gc() { if (Fc && Fc.destruir) { try { Fc.destruir(); } catch (Sc) {} } Fc = null; }
function Hc(Sc) {
var Tc = Ia.r, Uc = a.MetalCalcVista; if (!Tc || !Tc.ok || !Uc || !Uc.abrir) { o("A vista 3D dos resultados não carregou.", "aviso"); return; }
Gc();
Ia.modo = "vista"; Ra();
var Vc = b.querySelector("[data-mc='vista3d']");
try { Fc = Uc.abrir(Vc, Tc, { modo: Sc && Sc.modo ? Sc.modo : "aproveitamento", tema: "auto" }); } catch (Wc) { o("Vista 3D: " + Wc.message, "erro", 8000); Ia.modo = "resultado"; Ra(); return; }
if (Sc && Sc.id && Fc && Fc.selecionar) { try { Fc.selecionar(Sc.id, { enquadrar: true }); } catch (Wc) {} }
}
function Ic() {
var Sc = a.BimMetalUI; if (!Sc || !Sc.galpoes) return null;
var Tc = Sc.galpoes(), Uc = Ia.est && Ia.est.galpaoId;
if (Uc) { var Vc = Tc.filter(function (Wc) { return Wc.id === String(Uc); })[0]; if (Vc) return Vc; }
return !Uc && Tc.length === 1 ? Tc[0] : null;
}
function Jc() {
if (!hc("gerar o modelo 3D")) return null;
var Sc = Ia.r, Tc = a.BimMetalUI, Uc = a.BimMetalGalpao;
if (!Sc || !Sc.ok || !Tc || !Tc.gerarGalpao || !Uc || !Uc.parDoCalculo) { o("O modelador da metálica não carregou.", "erro"); return null; }
if (cc(Sc) && !(Uc.PADRAO && Uc.PADRAO.aguas != null)) { o("O modelador desta versão desenha só galpão de duas águas — o modelo sairia diferente do cálculo. Use “Ver em 3D” para ver a estrutura calculada.", "aviso", 9000); return null; }
var Vc = Ic(), Wc = Tc.pontoPadrao ? Tc.pontoPadrao() : [0, 0, 0];
var Xc = Vc && Vc.info && Vc.info.par ? { x0: d(Vc.info.par.x0, 0), z0: d(Vc.info.par.z0, 0), base: d(Vc.info.par.base, 0) }
: { x0: d(Wc[0], 0), z0: d(Wc[2], 0), base: d(Wc[1], 0) };
try {
var Yc = Ia.est || {}, Zc = {};
A.forEach(function (ed) { var fd = (Yc.fechamentos || {})[ed.id] || {}, gd = W(fd); Zc[ed.id] = { telhaId: fd.telhaId || "", paredeId: gd ? gd.id : "", bloco: fd.bloco || "" }; });
Xc.vedacao = { telhaCobertura: (Yc.cobertura && Yc.cobertura.telhaId) || "", faces: Zc, calha: !!(Yc.cobertura && Yc.cobertura.calha) };
} catch (ed) { Xc.vedacao = null; }
var _c = Uc.parDoCalculo(Sc, Xc);
if (!_c) { o("O modelador não reconheceu o resultado do cálculo.", "erro"); return null; }
var $c = Tc.gerarGalpao(_c, { doCalculo: true, substituir: Vc ? Vc.id : null, calc: Ia.est });
if ($c && $c.ok) {
Ia.est.galpaoId = $c.galpaoId; R(true);
La();
var ad = f($c.avisos).concat(f($c.avisosLigacoes));
var bd = ad.filter(function (ed) { return /NBR 8800/.test(ed); }).length;
var cd = ad.filter(function (ed) { return !/NBR 8800/.test(ed) && /a detalhar|não cabe|falhou|não está no catálogo|sem furo|vire a cantoneira/i.test(ed); }).length;
var dd = $c.atualizou ? "Galpão atualizado no modelo com o novo cálculo (no mesmo lugar; as peças que você desenhou à parte ficaram)."
: "Galpão desenhado com o resultado do cálculo: perfis, terças, travessas, contraventamento e ligações dimensionadas.";
if (bd) dd += " Atenção: " + bd + " furo(s) do detalhe das ligações fora da distância mínima da NBR 8800 — Ligações › Conferir furos mostra cada um.";
if (cd) dd += " " + cd + " ponto(s) do modelo ficaram a detalhar.";
o(dd + " Ctrl+Z desfaz.", bd ? "aviso" : "ok", bd ? 14000 : 9000);
try { if (ad.length && a.console && console.info) console.info("[Cálculo do galpão] notas do modelador (" + ad.length + "):\n· " + ad.join("\n· ")); } catch (ed) {}
}
return $c;
}
function Kc(Sc) {
Sc.addEventListener("click", function (Tc) {
var Uc = Tc.target.closest ? Tc.target.closest("[data-mc-acao]") : null;
if (!Uc || !Sc.contains(Uc) || Uc.disabled) return;
Qc(Uc.getAttribute("data-mc-acao"), Uc.getAttribute("data-mc-v"), Uc, Tc);
});
Sc.addEventListener("keydown", function (Tc) {
Tc.stopPropagation();
if (Tc.key === "Escape") { if (a.DicaRica && DicaRica.atual()) { DicaRica.esconder(); return; } Tc.preventDefault(); Lc(); return; }
var Uc = Tc.target.closest ? Tc.target.closest("[data-mc-acao]") : null;
if (Uc && Uc.tagName === "g" && (Tc.key === "Enter" || Tc.key === " ")) { Tc.preventDefault(); Qc(Uc.getAttribute("data-mc-acao"), Uc.getAttribute("data-mc-v"), Uc, Tc); return; }
if (Tc.key === "Enter" && Tc.target.getAttribute && Tc.target.getAttribute("data-mc-campo") === "local.texto") { Tc.preventDefault(); Oc(Tc.target); wb(); }
});
Sc.addEventListener("keyup", function (Tc) { Tc.stopPropagation(); });
Sc.addEventListener("mousedown", function (Tc) { if (Tc.target === Sc) Tc.preventDefault(); });
Sc.addEventListener("input", function (Tc) { var Uc = Tc.target; if (Uc.getAttribute && Uc.getAttribute("data-mc-campo") && Uc.type !== "checkbox" && Uc.tagName !== "SELECT") Oc(Uc); });
Sc.addEventListener("change", function (Tc) { var Uc = Tc.target; if (Uc.getAttribute && Uc.getAttribute("data-mc-campo") && (Uc.type === "checkbox" || Uc.tagName === "SELECT")) { Oc(Uc); Ia.manterRolagem = true; Ra(); } });
Sc.addEventListener("focusin", function (Tc) { var Uc = Tc.target.getAttribute && Tc.target.getAttribute("data-mc-campo"); if (Uc && /^geometria\./.test(Uc)) { Ia.foco = Uc; Pc(); } });
Sc.addEventListener("focusout", function (Tc) { var Uc = Tc.target.getAttribute && Tc.target.getAttribute("data-mc-campo"); if (Uc && Ia.foco === Uc) { Ia.foco = null; setTimeout(Pc, 0); } });
}
function Lc() {
if (Ia.modo === "cypeguia") { Cc(); return; }
if (Ia.modo === "folha") { Ia.modo = "pranchas"; Ra(); return; }
if (Ia.modo === "vista" || Ia.modo === "normas" || Ia.modo === "modelos" || Ia.modo === "pranchas") { Ia.modo = Ia.r && (Ia.modo === "vista" || Ia.modo === "pranchas") ? "resultado" : "assistente"; Ra(); return; }
La();
}
var Mc = false;
function Nc() {
if (Mc || !b) return; Mc = true;
b.addEventListener("keydown", function (Sc) {
var Tc = Ja(); if (!Tc || Sc.key !== "Escape" || Tc.contains(Sc.target) || Sc.defaultPrevented) return;
Sc.preventDefault(); Lc();
});
}
function Oc(Sc) {
var Tc = Sc.getAttribute("data-mc-campo"), Uc = Sc.getAttribute("data-mc-tipo"), Vc = Sc.closest ? Sc.closest(".mc-campo") : null, Wc = Ja() && Ja().querySelector('[data-mc-erro="' + Tc + '"]');
var Xc;
if (Uc === "bool") Xc = !!Sc.checked;
else if (Uc === "num") {
var Yc = String((a.UnidadesUI ? UnidadesUI.texto(Sc) : Sc.value) || "").trim();
if (Yc === "" && /posicao|v0Manual/.test(Tc)) Xc = null;
else {
Xc = d(Yc, NaN);
var Zc = Sc.getAttribute("data-mc-min"), _c = Sc.getAttribute("data-mc-max");
var $c = !isFinite(Xc) || (Zc != null && Xc < +Zc) || (_c != null && Xc > +_c);
if (Vc) Vc.classList.toggle("invalido", $c);
if (Wc) Wc.textContent = $c ? (!isFinite(Xc) ? "Número inválido" : "Entre " + i(+Zc, +Zc % 1 ? 1 : 0) + " e " + i(+_c, +_c % 1 ? 1 : 0)) : "";
if (!isFinite(Xc)) return;
}
} else Xc = Sc.value;
if (Tc === "fechamentos." + Ia.face + ".bloco") n(Ia.est, "fechamentos." + Ia.face + ".paredeId", "");
n(Ia.est, Tc, Xc);
if (/^local\.(lat|lon)$/.test(Tc)) { Ia.est.local.fonte = "coordenadas digitadas"; Ia.est.local.endereco = ""; }
if (/^geometria\.vao$/.test(Tc) || /^perfis\.familia$/.test(Tc)) Ia.est.perfis.partida = {};
R(); Pc();
}
function Pc() {
var Sc = Ja(); if (!Sc || Ia.modo !== "assistente") return;
var Tc = Ia.est;
function Uc(ad, bd) { var cd = Sc.querySelector(ad); if (cd) cd.innerHTML = bd; }
z.forEach(function (ad) { Uc('[data-mc-vivo="rt' + ad.n + '"]', e(Pa(ad.n))); });
if (Ia.passo === 2) { Uc('[data-mc-vivo="portico"]', ta(Tc, Ia.foco)); Uc('[data-mc-vivo="planta"]', ua(Tc, Ia.foco)); Uc('[data-mc-vivo="geo-num"]', gb()); Uc('[data-mc-vivo="graus"]', fb()); }
if (Ia.passo === 1) { var Vc = Tc.local; if (/^local\.(lat|lon|v0Manual|usarV0)$/.test(Ia.ultimoCampo || "") || isFinite(d(Vc.lat, NaN))) Uc('[data-mc-vivo="vento"]', db()); }
if (Ia.passo === 3) { Uc('[data-mc-vivo="planta-faces"]', va(Tc, Ia.face) + jb()); Uc('[data-mc-vivo="face-elev"]', xa(Tc, Ia.face)); }
if (Ia.passo === 4) { var Wc = b.activeElement, Xc = Wc && Wc.getAttribute && Wc.getAttribute("data-mc-campo"); if (Xc !== "cobertura.extra") Uc('[data-mc-vivo="telha"]', mb()); }
var Yc = Sc.querySelector("[data-mc='msg']"); if (Yc) { var Zc = ha(Tc), _c = Ia.passo === z.length; var $c = _c ? Zc.falta[0] : Zc.falta.filter(function (ad) { return ad.passo === Ia.passo; })[0]; if ($c) { Yc.textContent = $c.texto; } }
}
function Qc(Sc, Tc, Uc, Vc) {
var Wc = Ia.est;
switch (Sc) {
case "fechar": La(); return;
case "nativ": bc(); return;
case "livre": La(); if (a.MetalCalcLivreUI) a.MetalCalcLivreUI.abrir(); return;
case "passo": case "passo-assistente": Ia.passo = g(+Tc || 1, 1, z.length); Ia.modo = "assistente"; Ra(); return;
case "proximo": Ia.passo = Math.min(z.length, Ia.passo + 1); Ra(); return;
case "voltar": Ia.passo = Math.max(1, Ia.passo - 1); Ra(); return;
case "modelos": if (a.MetalPorticosUI && a.MetalPorticosUI.entrada && a.BimPrevia && a.BimPrevia.modelador && a.BimPrevia.modelador()) { La(); a.MetalPorticosUI.entrada({ modelos: true }); return; } Ia.modo = "modelos"; Ra(); return;
case "normas": Ia.modo = "normas"; Ra(); return;
case "cype-guia": Bc(); return;
case "cype-guia-voltar": Cc(); return;
case "resultados": Ia.modo = "resultado"; Ra(); return;
case "voltar-assistente": Ia.modo = "assistente"; Ra(); return;
case "usar-modelo": tb(Tc); return;
case "localizar": wb(); return;
case "usar-endereco": var Xc = Ia.busca && Ia.busca.lista && Ia.busca.lista[+Tc]; if (Xc) vb(+Xc.lat, +Xc.lon, "endereço (OpenStreetMap)", Xc.nome); return;
case "s1": Wc.vento.s1.tipo = Tc; break;
case "cat": Wc.vento.categoria = Tc; break;
case "s3": Wc.vento.grupoS3 = +Tc; break;
case "aguas": Wc.geometria.aguas = +Tc; break;
case "base": Wc.geometria.base = Tc; break;
case "face": Ia.face = Tc; break;
case "face-tipo": Wc.fechamentos[Ia.face].tipo = Tc; break;
case "todas": A.forEach(function (bd) { Wc.fechamentos[bd.id].tipo = Tc; }); break;
case "portao-mais": Wc.fechamentos[Ia.face].portoes = f(Wc.fechamentos[Ia.face].portoes).concat([{ largura: 4, altura: 4, dominante: true }]); break;
case "portao-menos": Wc.fechamentos[Ia.face].portoes.splice(+Tc, 1); break;
case "telha": Wc.cobertura.telhaId = Tc; break;
case "telha-filtro": Wc.cobertura.filtro = Tc || ""; break;
case "perfis-modo": Wc.perfis.modo = Tc; break;
case "familia": Wc.perfis.familia = Tc; Wc.perfis.partida = {}; Wc.perfis.pilar = ""; Wc.perfis.viga = ""; break;
case "contravento": Wc.contraventamento = Tc; break;
case "maofrancesa": Wc.maoFrancesa = Tc; break;
case "calcular": zb(); return;
case "cancelar": Cb(); return;
case "solucao": var Yc = Ia.r && f(Ia.r.problemas)[0]; Ia.solucao = { id: Tc, problema: Yc ? Yc.texto : "", texto: Uc ? String(Uc.textContent || "").replace(/^Calcular com:\s*/, "") : Tc }; Wc.contraventamento = Tc; R(true); zb(); return;
case "sugestao": zb({ aplicarSugestao: true }); return;
case "troca": var Zc = String(Tc || "").split("|"); if (Zc.length === 2) { Wc.perfis.partida = Wc.perfis.partida || {}; Wc.perfis.partida[Zc[0]] = Zc[1]; if (Wc.perfis.modo === "manual") Wc.perfis[Zc[0]] = Zc[1]; R(true); zb(); } return;
case "continuar": var _c = (Ia.r && Ia.r.grupos) || {}; Wc.perfis.partida = {}; ["pilar", "viga", "tapamento"].forEach(function (bd) { if (_c[bd] && _c[bd].perfil) Wc.perfis.partida[bd] = _c[bd].perfil; }); R(true); zb(); return;
case "engastar": Wc.geometria.base = "engastada"; R(true); zb(); return;
case "vista3d": Hc(); return;
case "mostrar3d": Hc({ id: Uc ? Uc.getAttribute("data-mc-foco") : "", modo: Uc ? Uc.getAttribute("data-mc-modo") : "" }); return;
case "memorial": qc(); return;
case "pranchas": rc(); return;
case "cype": Ec(); return;
case "gerar3d": Jc(); return;
case "comparar-base": Kb(); return;
case "cancelar-alternativa": if (Ia.alt && Ia.alt.worker) { try { Ia.alt.worker.terminate(); } catch (bd) {} } Ia.alt = null; Lb(); return;
case "usar-alternativa": Nb(); return;
case "manter-atual": Ia.alt = null; Lb(); return;
case "pranchas-imprimir": uc(); return;
case "prancha-ver": Ia.folha = +Tc || 0; Ia.modo = "folha"; Ra(); return;
case "pranchas-voltar": Ia.modo = "pranchas"; Ra(); return;
case "folha-nav": var $c = Ia.pranchas ? Ia.pranchas.folhas.length : 1; Ia.folha = ((Ia.folha || 0) + (+Tc || 0) + $c) % $c; Ra(); return;
case "pranchas-zip": vc(); return;
case "pranchas-dxf": xc(); return;
case "prancha-dxf": wc(+Tc); return;
case "prancha-svg": var ad = Ia.pranchas && Ia.pranchas.folhas[+Tc]; if (ad && hc("baixar a prancha")) gc(fc() + "-" + String((ad.numero || "folha") + "-" + (ad.titulo || "")).replace(/[^\w.-]+/g, "-").slice(0, 60) + ".svg", ad.svg, "image/svg+xml"); return;
default: return;
}
R(); Ia.manterRolagem = true; Ra();
}
var Rc = {
MODELOS: N, PADRAO: L, PASSOS: z,
abrir: function (Sc) { Ma(); Ka(); Ia.modo = "assistente"; if (Sc) Ia.passo = g(+Sc, 1, z.length); Ra(); return true; },
preparar: function (Sc) {
Ma(); Sc = Sc || {};
var Tc = Rc.estado(), Uc = Sc.geometria || {};
["vao", "comprimento", "espacamento", "peDireito", "inclinacaoPct"].forEach(function (Vc) { if (Uc[Vc] != null && isFinite(+Uc[Vc])) Tc.geometria[Vc] = +Uc[Vc]; });
if (Uc.aguas != null) Tc.geometria.aguas = +Uc.aguas === 1 ? 1 : 2;
if (Uc.base) Tc.geometria.base = Uc.base === "engastada" ? "engastada" : "rotulada";
if (Sc.fechamento) A.forEach(function (Vc) { var Wc = Tc.fechamentos[Vc.id] || K("telha"); Wc.tipo = Sc.fechamento === "aberto" ? "aberto" : "telha"; if (Sc.fechamento === "aberto") Wc.portoes = []; Tc.fechamentos[Vc.id] = Wc; });
if (Sc.contraventamento) Tc.contraventamento = Sc.contraventamento === "nenhum" ? "nenhum" : (Sc.contraventamento === "X-cantoneira" ? "X-cantoneira" : "auto");
if (Sc.galpaoId) Tc.galpaoId = String(Sc.galpaoId);
if (Sc.modelo !== undefined) Tc.modelo = Sc.modelo;
Ia.r = null; R(true);
return Tc;
},
modelos: function () { Ma(); Ka(); Ia.modo = "modelos"; Ra(); return true; },
normas: function () { Ma(); Ka(); Ia.modo = "normas"; Ra(); return true; },
resultados: function () { Ma(); Ka(); Ia.modo = Ia.r ? "resultado" : "assistente"; if (!Ia.r) { Ia.passo = z.length; o("Ainda não há cálculo nesta sessão: confira os dados e calcule.", "aviso", 5000); } Ra(); return !!Ia.r; },
calcular: function () { if (!hc("calcular a estrutura")) return false; Ma(); Ka(); return zb(); },
licenca: function (Sc) { return hc(Sc || "usar a função"); },
memorial: function () { Ma(); if (!Ia.r) { o("Calcule primeiro: o memorial sai do resultado.", "aviso"); return false; } qc(); return true; },
pranchas: function () { Ma(); if (!Ia.r) { o("Calcule primeiro: as pranchas saem do resultado.", "aviso"); return false; } rc(); return true; },
cype: function () { Ma(); if (!Ia.r) { o("Calcule primeiro: o arquivo do CYPE sai do resultado.", "aviso"); return false; } Ec(); return true; },
comoUsarCype: function () { Ma(); var Sc = !!Ja(); Ka(); return Bc(Sc ? null : "fechar"); },
gerarModelo3D: function () { return Jc(); },
galpaoLigado: function () { return Ic(); },
fechar: La,
usarModelo: function (Sc) { Ma(); Ka(); return tb(Sc); },
usarTelha: function (Sc) {
Ma(); var Tc = u(); if (!Tc || !Tc.obter(Sc)) return false;
var Uc = Rc.estado(); Uc.cobertura.telhaId = String(Sc); R(true);
if (Ja()) { Ia.manterRolagem = true; Ra(); }
return true;
},
estado: function () { Ma(); if (!Ia.est) { var Sc = P(); Ia.est = Sc ? l(h(L), Sc.estado) : S(); } return Ia.est; },
resultado: function () { return Ia.r; },
verificacoesNativ: function () { Ma(); return !!bc(); },
ultimas: function () { return { memorial: Ia.ultimoMemorial || null, cype: Ia.ultimoCype || null, pranchas: Ia.pranchas ? Ia.pranchas.folhas.length : 0 }; },
modoCalculo: function () { return Ia.modo_calc; },
calculando: function () { return !!(Ia.calc && Ia.calc.rodando); },
tela: function () { return Ja() ? Ia.modo : null; },
parametros: function (Sc) { return ga(Sc || Rc.estado()); },
telhaInfo: function (Sc) { return fa(Sc || Rc.estado()); },
validar: function (Sc) { return ha(Sc || Rc.estado()); },
chave: O,
svg: { portico: ta, planta: ua, faces: va, face: xa, galpao: ya }
};
if (a.DicaRica && DicaRica.registrar) {
DicaRica.registrar("met-calc-assistente", "portico-alma-cheia"); DicaRica.registrar("met-calc-calcular", "deformada");
}
a.MetalCalcUI = Rc;
if (typeof module !== "undefined" && module.exports) module.exports = Rc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
