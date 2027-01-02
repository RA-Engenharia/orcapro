/*RA:34aa5dffec845abc2fd45ecbabd149c5:7eb03cfb5e186484e390e9493ef9d1f0*/
(function (a) {
"use strict";
var b = "orcapro:bim:orcvivo:v1", c = "orc-vivo", d = "Orçamento em tempo real";
var e = 120, f = 8, g = 36, h = 180, i = 7000, j = 60;
var k = { "Infraestrutura": "#8d7a5f", "Fundação": "#a5793f", "Estrutura": "#6b7686", "Arquitetura": "#c2693d", "Hidrossanitário": "#1f7fd6", "Gás": "#d9a400", "Incêndio": "#d0342c", "Elétrica": "#e08a00",
"Climatização": "#1aa3a3", "Industrial": "#51607a", "Piscina": "#27a8d8", "Mobiliário": "#8b6fae", "Demolição": "#7a4a4a", "Outros": "#8a929c" };
var l = { caixa: null, no: null, arv: null, base: null, dif: null, difEm: 0, sig: "", velho: true, fazendo: false, aberto: {}, todos: {}, sel: "", bdi: false, t: null, rel: null, job: 0, mouse: false, roda: 0, jan: null, ligado: false, ms: 0, maior: 0, contas: 0 };
function m(da) { return String(da == null ? "" : da).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(da) { var ea = a.Util; return ea && ea.fmtMoeda ? ea.fmtMoeda(da) : "R$ " + Number(da || 0).toFixed(2).replace(".", ","); }
function o(da, ea) { var fa = a.Util; return fa && fa.fmtNum ? fa.fmtNum(da, ea) : Number(da || 0).toFixed(ea).replace(".", ","); }
function p(da) { var ea = Math.abs(da) >= 100 ? 1 : Math.abs(da - Math.round(da)) < 1e-6 ? 0 : 2; return o(da, ea); }
function q(da) { var ea = String(da || "").toLowerCase(); return ea === "m2" ? "m²" : ea === "m3" ? "m³" : ea; }
function r(da) { return (da > 0 ? "+ " : da < 0 ? "− " : "") + n(Math.abs(da)); }
function s(da, ea) { return a.Icones && a.Icones.solo ? a.Icones.solo(da, ea || 16) : ""; }
function t() { return a.performance && performance.now ? performance.now() : new Date().getTime(); }
function u(da) { try { if (a.BimShell) BimShell.status(da); } catch (ea) {} }
function v() { return a.OrcModeloUI; }
function w() { return a.BimShell && BimShell.painelCusto ? BimShell : null; }
function x(da) { return l.bdi ? da.preco : da.custo; }
function y() { try { var da = JSON.parse(localStorage.getItem(b) || "{}") || {}; l.bdi = da.bdi === true; } catch (ea) {} }
function z() { try { localStorage.setItem(b, JSON.stringify({ bdi: l.bdi })); } catch (da) {} }
function A() { return !!(l.jan && l.jan.destacada && l.jan.destacada()); }
function B() { var da = w(); return !!l.no && (A() || !!(da && da.custoAberto())); }
function C() {
var da = null, ea = a.Gestao, fa = v(); try { da = a.BimProjetosUI && BimProjetosUI.atual ? BimProjetosUI.atual() : null; } catch (ga) {}
return [da ? da.id : "", (ea && ea._bimSel) || "", fa ? fa.rotuloBase() : ""].join("|");
}
function D() {
l.velho = true; l.job++; l.fazendo = false;
if (!B()) return;
clearTimeout(l.t); l.t = setTimeout(G, e);
}
function E() { return l.mouse || t() - l.roda < h; }
function F(da) {
if (typeof a.requestIdleCallback === "function") a.requestIdleCallback(da, { timeout: 250 }); else setTimeout(da, 16);
}
function G() {
var da = v(); if (!B() || !da) return;
if (!da.baseCarregada()) { O(); return; }
var ea = ++l.job, fa = null, ga, ha = 0, ia = 0, ja = 0, ka = f, la, ma, na, oa;
ga = [
function () { fa = da.calcularPassos(); return !!fa; },
function () { la = fa.saida; da._pedirMercado(la); ma = OrcModelo.paraOrcamento(la, { porDisciplina: true, opcoes: da.opcoes() }); return true; },
function () { na = da.montarOrc(ma, null); return true; },
function () { oa = OrcVivo.arvore(ma, na, Orcamento.calcular(na.orc)); return true; }
];
l.fazendo = true; J();
function pa() {
if (ea !== l.job || !B()) return;
if (E()) { setTimeout(pa, 60); return; }
var qa = t(), ra;
if (ja) ka = Math.max(f, Math.min(g, (qa - ja) / 3));
try {
do {
if (fa && !fa.fim) fa.fim = !fa.passo();
else if (!ga.shift()()) { H("Abra um projeto ou comece a modelar para ver o custo aqui."); return; }
} while (ga.length && t() - qa < ka);
} catch (sa) { try { console.warn("[orçamento em tempo real]", sa); } catch (ta) {} H("Não consegui calcular este modelo agora. O valor anterior saiu da tela para não enganar; mexa no modelo ou toque em Recalcular."); return; }
ja = t(); ra = ja - qa; ha += ra; if (ra > ia) ia = ra;
if (ga.length) { F(pa); return; }
l.ms = Math.round(ha); l.maior = Math.round(ia); l.contas++; l.fazendo = false; l.velho = false;
I(oa);
}
F(pa);
}
function H(da) { l.fazendo = false; l.arv = null; l.dif = null; l.erro = da; O(); }
function I(da) {
var ea = C(), fa = l.arv && l.sig === ea ? OrcVivo.diferenca(l.arv, da) : null;
if (fa) { l.dif = fa; l.difEm = new Date().getTime(); clearTimeout(l.tDif); l.tDif = setTimeout(function () { var ga = l.no && l.no.querySelector(".ocv-dif"); if (ga) ga.classList.add("ocv-velha"); }, i); }
else if (l.sig !== ea) { l.dif = null; l.aberto = {}; l.sel = ""; }
l.sig = ea; l.arv = da; l.erro = "";
O(fa);
}
function J() { var da = l.no && l.no.querySelector(".ocv-topo"); if (da) da.setAttribute("data-fazendo", l.fazendo ? "1" : "0"); }
function K(da) { return da ? '<span class="ocv-sem" title="' + da + (da === 1 ? " item" : " itens") + ' sem preço: não entra no valor">' + da + " sem preço</span>" : ""; }
function L(da) {
var ea = l.aberto["i:" + da.chave], fa, ga = da.semPreco ? '<b class="ocv-sem">sem preço</b>' : "<b>" + n(x(da)) + "</b>";
fa = '<li class="ocv-item" data-sel="' + (l.sel === da.chave ? 1 : 0) + '"><button type="button" class="ocv-l" data-ocv="item" data-k="' + m(da.chave) + '" aria-expanded="' + (ea ? "true" : "false") + '" title="Acender no 3D">' +
'<span class="ocv-nm">' + m(OrcVivo.legivel(da.descricao)) + "</span><span class=\"ocv-v\">" + ga + '<small>' + (da.quantidade ? p(da.quantidade) + " " + m(q(da.unidade)) : "") + (da.semPreco ? "" : " × " + n(l.bdi ? da.precoUnit : da.custoUnit)) + "</small></span></button>";
if (ea) {
fa += '<div class="ocv-det"><dl>';
if (da.semPreco) fa += "<dt>Por que falta</dt><dd>" + m(da.semPreco) + "</dd>";
fa += "<dt>Código</dt><dd>" + (da.codigo ? m(da.codigo) + (da.fonte ? " <small>" + m(da.fonte) + "</small>" : "") : "sem código") + "</dd>";
fa += "<dt>Quantidade</dt><dd>" + o(da.quantidade, 3) + " " + m(q(da.unidade)) + "</dd>";
if (!da.semPreco) {
fa += "<dt>Unitário</dt><dd>" + n(da.custoUnit) + " <small>com BDI " + n(da.precoUnit) + "</small></dd>";
fa += "<dt>Mão de obra</dt><dd>" + n(da.mo) + "</dd><dt>Material</dt><dd>" + n(da.mat) + "</dd>" + (da.eq > 0 ? "<dt>Equipamento</dt><dd>" + n(da.eq) + "</dd>" : "");
fa += '<dt class="ocv-por">por ' + m(q(da.unidade)) + ', custo direto</dt>';
}
if (da.provisorio) fa += "<dt>Atenção</dt><dd>" + m(da.provisorio) + "</dd>";
else if (da.estimativa) fa += "<dt>Atenção</dt><dd>" + m(da.estimativa) + "</dd>";
fa += "</dl>" + (da.elementos.length ? '<button type="button" class="ocv-ver" data-ocv="ver" data-k="' + m(da.chave) + '">' + s("olho", 14) + " Aproximar " + (da.elementos.length === 1 ? "da peça" : "das " + da.elementos.length + " peças") + "</button>" : "") + "</div>";
}
return fa + "</li>";
}
function M(da) {
var ea = "e:" + da.id, fa = l.aberto[ea], ga = l.todos[ea], ha = ga ? da.itens : da.itens.slice(0, j), ia;
ia = '<li class="ocv-etapa"><button type="button" class="ocv-l" data-ocv="abrir" data-k="' + m(ea) + '" aria-expanded="' + (fa ? "true" : "false") + '"><span class="ocv-nm">' + m(da.curto) + "</span>" + K(da.semPreco) + '<span class="ocv-v"><b>' + n(x(da)) + "</b></span></button>";
if (fa) ia += '<ul class="ocv-itens">' + ha.map(L).join("") + (ha.length < da.itens.length ? '<li><button type="button" class="ocv-mais" data-ocv="todos" data-k="' + m(ea) + '">Mostrar os outros ' + (da.itens.length - ha.length) + " itens</button></li>" : "") + "</ul>";
return ia + "</li>";
}
function N(da, ea, fa) {
var ga = "d:" + da.id, ha = l.aberto[ga], ia = ea > 0 ? x(da) / ea * 100 : 0, ja = fa && fa.grupos[da.nome], ka = ja ? (l.bdi ? ja.preco : ja.custo) : 0;
var la = '<li class="ocv-disc" style="--ocv-c:' + (k[da.nome] || k.Outros) + '"><button type="button" class="ocv-l" data-ocv="abrir" data-k="' + m(ga) + '" aria-expanded="' + (ha ? "true" : "false") + '">' +
'<span class="ocv-nm">' + m(da.nome) + "</span>" + K(da.semPreco) + '<span class="ocv-v"><b' + (ka ? ' class="ocv-pisca' + (ka < 0 ? " ocv-desce" : "") + '"' : "") + ">" + n(x(da)) + "</b></span>" +
'<span class="ocv-barra" aria-hidden="true"><i style="width:' + ia.toFixed(1) + '%"></i></span></button>';
if (ha) la += '<ul class="ocv-etapas">' + (da.etapas.length === 1 ? '<li class="ocv-etapa ocv-unica"><ul class="ocv-itens">' + da.etapas[0].itens.slice(0, l.todos["e:" + da.etapas[0].id] ? 1e9 : j).map(L).join("") +
(!l.todos["e:" + da.etapas[0].id] && da.etapas[0].itens.length > j ? '<li><button type="button" class="ocv-mais" data-ocv="todos" data-k="' + m("e:" + da.etapas[0].id) + '">Mostrar os outros ' + (da.etapas[0].itens.length - j) + " itens</button></li>" : "") + "</ul></li>" : da.etapas.map(M).join("")) + "</ul>";
return la + "</li>";
}
function O(da) {
if (!l.no) return;
var ea = l.arv, fa = v(), ga = l.no.querySelector(".ocv-rol"), ha = ga ? ga.scrollTop : 0, ia = l.no.ownerDocument, ja = ia.activeElement, ka = ja && l.no.contains(ja) ? [ja.getAttribute("data-ocv"), ja.getAttribute("data-k")] : null, la;
if (fa && !fa.baseCarregada()) {
la = '<div class="ocv-vazio"><p>' + (fa._carregando ? "Carregando a base de preços SINAPI…" : "O custo precisa da base de preços SINAPI, e ela ainda não foi carregada.") + "</p>" + (fa._carregando ? "" : '<button type="button" class="ocv-bt" data-ocv="base">Carregar a base</button>') + "</div>";
} else if (!ea) {
la = '<div class="ocv-vazio"><p>' + m(l.erro || "Calculando o custo do modelo…") + "</p>" + (l.erro ? '<button type="button" class="ocv-bt" data-ocv="refazer">Recalcular</button>' : "") + "</div>";
} else {
var ma = l.dif ? (l.bdi ? l.dif.preco : l.dif.custo) : 0, na = l.dif ? l.dif.semPreco : 0;
la = '<div class="ocv-topo" data-fazendo="' + (l.fazendo ? 1 : 0) + '">' +
'<div class="ocv-linha1"><div class="ocv-modo" role="group" aria-label="Qual valor mostrar"><button type="button" data-ocv="direto" aria-pressed="' + !l.bdi + '">Custo direto</button><button type="button" data-ocv="bdi" aria-pressed="' + l.bdi + '">Com BDI ' + o(ea.bdiPct, 2) + "%</button></div>" +
'<button type="button" class="ocv-jan" data-ocv="janela" title="' + (A() ? "Voltar para a tela principal" : "Abrir em outra janela (segundo monitor)") + '" aria-label="' + (A() ? "Voltar para a tela principal" : "Abrir em outra janela") + '">' + s(A() ? "janela" : "janelaNova", 16) + "</button></div>" +
'<output class="ocv-total" data-ocv-total="' + x(ea) + '">' + n(x(ea)) + "</output>" +
'<p class="ocv-dif' + (l.dif && new Date().getTime() - l.difEm > i ? " ocv-velha" : "") + (da ? " ocv-nova" : "") + '" aria-live="polite">' + (l.dif ? '<b class="' + (ma < 0 ? "ocv-menos" : ma > 0 ? "ocv-maisv" : "") + '">' + (ma ? r(ma) : na > 0 ? "sem preço" : na < 0 ? "pendência resolvida" : "mesmo valor") + "</b> " + m(OrcVivo.resumo(l.dif, 52)) + (ma && na > 0 ? ' <span class="ocv-sem">' + na + (na === 1 ? " ficou" : " ficaram") + " sem preço</span>" : "") : "Coloque, mude ou apague uma peça: o valor acompanha.") + "</p></div>";
la += '<div class="ocv-rol">' + (ea.disciplinas.length ? '<ul class="ocv-lista">' + ea.disciplinas.map(function (qa) { return N(qa, x(ea), da); }).join("") + "</ul>" : '<div class="ocv-vazio"><p>O modelo ainda não tem peça para orçar. A primeira que você colocar aparece aqui.</p></div>') + "</div>";
la += '<div class="ocv-pe">' + (ea.semPreco ? '<p class="ocv-falta"><b>' + ea.semPreco + (ea.semPreco === 1 ? " item sem preço" : " itens sem preço") + "</b>, fora do total. Estão marcados em cada disciplina.</p>" : "") +
"<p>" + m(fa ? fa.rotuloBase() : "") + (ea.foraEscopo ? " · " + ea.foraEscopo + " fora do escopo da obra" : "") + "</p>" + (ea.opcional ? '<p data-ocv-opcional="' + ea.opcional + '">Mobiliário e eletrodomésticos, fora do total: <b>' + n(ea.opcional) + "</b> de custo direto. Para somar, marque o grupo no painel do orçamento.</p>" : "") + '<button type="button" class="ocv-lk" data-ocv="orcamento">Gerar o orçamento deste modelo</button></div>';
}
l.no.innerHTML = la;
ga = l.no.querySelector(".ocv-rol"); if (ga) ga.scrollTop = ha;
if (ka) { var oa = l.no.querySelectorAll("[data-ocv]"), pa; for (pa = 0; pa < oa.length; pa++) if (oa[pa].getAttribute("data-ocv") === ka[0] && oa[pa].getAttribute("data-k") === ka[1]) { try { oa[pa].focus({ preventScroll: true }); } catch (qa) {} break; } }
if (A()) V();
}
function P(da) { var ea = null; ((l.arv && l.arv.disciplinas) || []).forEach(function (fa) { fa.etapas.forEach(function (ga) { ga.itens.forEach(function (ha) { if (ha.chave === da) ea = ha; }); }); }); return ea; }
function Q(da) { return da.elementos.map(function (ea) { return "edit:" + ea; }); }
function R(da) {
if (!a.BIM || !BIM.selecionar) return;
BIM.selecionar(da ? Q(da) : [], "trocar");
if (da) u(da.elementos.length ? da.elementos.length + (da.elementos.length === 1 ? " peça acesa no 3D: " : " peças acesas no 3D: ") + OrcVivo.legivel(da.descricao).slice(0, 80) : "Este item não vem de uma peça só: é calculado do conjunto do modelo.");
}
function S(da) {
var ea = da.target && da.target.closest ? da.target.closest("[data-ocv]") : null, fa, ga, ha; if (!ea || !l.no.contains(ea)) return;
fa = ea.getAttribute("data-ocv"); ga = ea.getAttribute("data-k");
if (fa === "abrir") { l.aberto[ga] = !l.aberto[ga]; O(); }
else if (fa === "todos") { l.todos[ga] = true; O(); }
else if (fa === "item") { ha = P(ga); var ia = !l.aberto["i:" + ga]; if (l.sel && l.sel !== ga) delete l.aberto["i:" + l.sel]; l.aberto["i:" + ga] = ia; l.sel = ia ? ga : ""; O(); R(ia ? ha : null); }
else if (fa === "ver") { ha = P(ga); if (ha) { R(ha); try { BIM.enquadrarUids(Q(ha)); } catch (ja) {} } }
else if (fa === "direto" || fa === "bdi") { l.bdi = fa === "bdi"; z(); O(); }
else if (fa === "base") { T(); }
else if (fa === "refazer") { l.erro = ""; O(); G(); }
else if (fa === "janela") { if (A()) l.jan.voltar(); else X(); }
else if (fa === "orcamento") { try { BimShell.executar("orc-modelo"); } catch (ja) {} }
}
function T() { var da = v(); if (!da) return; da.carregarBase(function () { G(); }); O(); }
var U = ["--rv-painel-bg", "--rv-painel-tx", "--rv-painel-cab", "--rv-linha", "--rv-linha-forte", "--rv-hover", "--rv-ativo", "--rv-ativo-borda", "--rv-tx-fraco", "--rv-foco", "--rv-tela", "--rv-tela-2"];
function V() { try { var da = document.querySelector(".bim-revit"), ea = da && getComputedStyle(da); if (ea) U.forEach(function (fa) { l.no.style.setProperty(fa, ea.getPropertyValue(fa)); }); if (da) l.no.setAttribute("data-rv-tema", da.getAttribute("data-rv-tema") || ""); } catch (fa) {} }
function W() {
var da = "", ea = document.styleSheets, fa, ga; for (fa = 0; fa < ea.length; fa++) { if (!/bim-orcvivo\.css/.test(ea[fa].href || "")) continue; try { for (ga = 0; ga < ea[fa].cssRules.length; ga++) da += ea[fa].cssRules[ga].cssText + "\n"; } catch (ha) {} }
return da + ".ocv{height:100%;font-size:14px}.ocv-topo,.ocv-rol,.ocv-pe,.ocv-vazio{padding-left:max(4px,calc(50% - 400px));padding-right:max(4px,calc(50% - 400px))}.ocv-topo>*,.ocv-pe>*{margin-left:12px!important;margin-right:12px!important}" +
".ocv-disc>.ocv-l .ocv-nm{font-size:15px}.ocv-item .ocv-nm,.ocv-det dl{font-size:13px}.ocv-total{font-size:34px}.ocv-sem,.ocv-v small,.ocv-pe{font-size:12px}.ocv-det dl{max-width:420px}.ocv-dif{min-height:0}";
}
function X() {
if (!a.JanelaDestacavel || !l.no) return;
var da = w(), ea = JanelaDestacavel.destacar(l.no, { titulo: d, nome: "orcapro-orcvivo", css: W(), aoVoltar: function () { l.jan = null; U.forEach(function (fa) { l.no.style.removeProperty(fa); }); l.no.removeAttribute("data-rv-tema"); if (da && da._raiz) da.painelCusto(true); O(); } });
if (!ea || ea.ok === false) return;
l.jan = ea; if (da) da.painelCusto(false); O();
}
function Y() {
if (l.ligado) return; l.ligado = true;
document.addEventListener("pointerdown", function () { l.mouse = true; }, true);
["pointerup", "pointercancel"].forEach(function (da) { document.addEventListener(da, function () { l.mouse = false; }, true); });
document.addEventListener("pointermove", function (da) { if (l.mouse && !da.buttons) l.mouse = false; }, true);
document.addEventListener("wheel", function () { l.roda = t(); }, { capture: true, passive: true });
}
function Z() {
clearInterval(l.rel);
l.rel = setInterval(function () { if (!B()) { clearInterval(l.rel); return; } if (!l.fazendo && l.arv && l.sig !== C()) D(); }, 1500);
}
function _(da) {
Y(); y();
if (!l.no) { l.no = document.createElement("div"); l.no.className = "ocv"; l.no.addEventListener("click", S); }
if (A()) { l.jan.focar(); return; }
l.caixa = da; if (l.no.parentNode !== da) da.appendChild(l.no);
O(); Z();
setTimeout(function () { var ea = v(); if (!B() || !ea) return; if (!ea.baseCarregada()) T(); else if (l.velho || !l.arv || l.sig !== C()) G(); }, 30);
}
function $() { var da = w(); if (A()) { l.jan.focar(); return true; } return da ? da.painelCusto(true) : false; }
function aa() { var da = w(); l.job++; l.fazendo = false; l.velho = true; clearTimeout(l.t); return da ? da.painelCusto(false) : false; }
function ba(da) {
if (!da || !a.OrcVivo || !a.OrcModeloUI) return false;
da[c] = function () { if (A()) { l.jan.focar(); return true; } var ea = w(); return ea ? (ea.painelCusto(), true) : false; };
return true;
}
var ca = {
TITULO: d, registrar: ba, montar: _, abrir: $, fechar: aa, aberto: B, aoMudarModelo: D, outraJanela: X,
estado: function () { return { arvore: l.arv, diferenca: l.dif, velho: l.velho, fazendo: l.fazendo, destacado: A(), bdi: l.bdi, sel: l.sel, ms: l.ms, maiorFatia: l.maior, contas: l.contas, erro: l.erro || "" }; },
_no: function () { return l.no; }
};
a.OrcVivoUI = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
