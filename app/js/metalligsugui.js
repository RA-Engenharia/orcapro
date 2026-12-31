/*RA:207e7c4b37db08c4fdb98596052ac2cc:ea431b7bf187ac961970338213740d6f*/
(function (a) {
"use strict";
function b() { return a.AcoLigSugere || null; }
function c() { return a.AcoLigTipos || null; }
function d() { return a.AcoLigCalc2 || null; }
function e() { return a.BimMetalLig || null; }
function f() { return a.BimMetalUI || null; }
function g() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (ka) { return false; } }
function h(ka, la) { if (ka == null || ka === "") return la; var ma = Number(String(ka).replace(",", ".")); return isFinite(ma) ? ma : la; }
function i(ka) { return String(ka == null ? "" : ka).replace(/[&<>"]/g, function (la) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[la]; }); }
function j(ka, la) { la = la == null ? 0 : la; return (Math.round(h(ka, 0) * Math.pow(10, la)) / Math.pow(10, la)).toFixed(la).replace(".", ","); }
function k(ka) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(ka); } catch (la) {} }
function l(ka, la, ma) { try { if (a.UI && a.UI.toast) a.UI.toast(ka, la || "info", ma || 6000); } catch (na) {} }
function m(ka) { return ka == null ? ka : JSON.parse(JSON.stringify(ka)); }
function n(ka) { return Array.isArray(ka) ? ka : []; }
var o = { flexivel: "flexível", rigida: "rígida", semirrigida: "semirrígida", reforco: "reforço" };
var p = { "viga-pilar": "viga → pilar", "viga-viga": "viga → viga", "emenda-viga": "emenda de viga", cumeeira: "cumeeira", "emenda-pilar": "emenda de pilar", base: "base de pilar", contraventamento: "contraventamento", "no-trelica": "nó de treliça", tubular: "nó tubular", terca: "terça → viga", "viga-sobre-pilar": "viga contínua sobre o pilar", consolo: "consolo" };
var q = [
{ id: "met-lig-inteligente", rotulo: "Ligação\ninteligente", icone: "raio", grande: true, dica: "Clique no PILAR e, com Ctrl, na VIGA (ou viga e viga, um pilar sozinho para a base, a diagonal e o apoio) e chame: o sistema entende o encontro (mesa ou alma, topo, nó rígido ou rotulado no cálculo) e traz até 3 ligações dimensionadas pela NBR 8800, com o reforço que precisar. Aplicar cria as chapas, parafusos e soldas." },
{ id: "met-lig-catalogo", rotulo: "Catálogo de\nligações", icone: "livro", grande: true, dica: "Todas as tipologias de ligação por aplicação — cantoneiras, chapas, talas, chapa de extremidade, assento, mísula, emendas, bases, gussets, nós tubulares, consolo — com o desenho, a família, as verificações e as limitações." },
{ id: "met-lig-lote", rotulo: "Ligar todos\nos nós", icone: "grade", grande: true, dica: "Para as peças selecionadas (ou o modelo todo): em cada encontro viga × pilar, viga × viga e base, aplica a melhor ligação que passa e tem desenho automático. Um lote só — Ctrl+Z desfaz." },
{ id: "met-lig-config", rotulo: "Configuração\ndas ligações", icone: "grade", grande: false, dica: "Configuração das ligações da obra (NBR 8800): meio padrão, classe e diâmetros de parafuso, atrito, eletrodo, folga, passo e borda, enrijecedor com ou sem recorte e a tipologia preferida por situação. A Ligação inteligente, o Ligar todos e as ligações automáticas obedecem." },
{ id: "met-lig-biblio", rotulo: "Biblioteca de\nligações", icone: "livro", grande: false, dica: "As ligações que você guardou nesta obra (tipologia e arranjo). Selecione os nós e aplique com 1 clique: o cálculo é refeito em cada nó com os esforços dele — o \"passa\" de onde ela foi salva nunca vem junto." },
{ id: "met-lig-tipos", rotulo: "Dimensionar\ntodas (Tipos)", icone: "grade", grande: false, dica: "Dimensiona todas as ligações dos encontros com os esforços de TODAS as combinações do cálculo, diz a combinação que governa e agrupa os nós iguais em Tipos (o Tipo leva o pior nó). Não muda o modelo: é o quadro-resumo." },
{ id: "met-lig-memorial", rotulo: "Memorial das\nligações", icone: "relatorio", grande: false, dica: "Cada ligação aplicada pela ligação inteligente, verificação por verificação (item da NBR 8800, fórmula, valores e razão), com os reforços e o que não foi verificado." }
];
function r() {
if (typeof document === "undefined" || document.getElementById("lsg-css")) return;
var ka = document.createElement("style"); ka.id = "lsg-css";
ka.textContent = ".lsg{display:flex;flex-direction:column;gap:10px;font-size:13px;color:var(--texto)}" +
".lsg-topo{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center}.lsg-topo b{font-weight:600}.lsg-topo select{min-height:30px}" +
".lsg-av{margin:0;padding:8px 10px 8px 26px;border:1px solid var(--linha);border-radius:8px;background:var(--surface);font-size:12px;color:var(--texto-fraco)}" +
".lsg-av li.inc{color:var(--vermelho);font-weight:600}" +
".lsg-ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}" +
".lsg-op{border:1px solid var(--linha);border-radius:10px;background:var(--card-bg,var(--surface));padding:10px;display:flex;flex-direction:column;gap:6px;min-width:0}" +
".lsg-op.ok{border-color:var(--verde)}.lsg-op.nok{border-color:var(--vermelho)}" +
".lsg-op h3{font-size:14px;margin:0;display:flex;gap:6px;align-items:baseline}.lsg-op h3 .n{color:var(--texto-fraco);font-weight:500}" +
".lsg-chips{display:flex;flex-wrap:wrap;gap:4px}.lsg-chip{font-size:11px;border:1px solid var(--linha);border-radius:999px;padding:1px 8px;color:var(--texto-fraco)}" +
".lsg-chip.ok{color:var(--verde);border-color:var(--verde)}.lsg-chip.nok{color:var(--vermelho);border-color:var(--vermelho)}" +
".lsg-svg svg{width:100%;height:auto;display:block;background:#fff;border-radius:6px;border:1px solid var(--linha)}" +
".lsg-op p{margin:0;font-size:12px}.lsg-op ul{margin:0;padding-left:16px;font-size:11.5px}.lsg-op .pro li{color:var(--verde)}.lsg-op .con li{color:var(--texto-fraco)}" +
".lsg-op details{font-size:11.5px}.lsg-op details table{width:100%;border-collapse:collapse;font-size:11px}.lsg-op details td{border-top:1px solid var(--linha);padding:2px 4px;vertical-align:top}" +
".lsg-op .acoes{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}.lsg-op .sem3d{font-size:11px;color:var(--texto-fraco)}" +
".lsg-cat{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;max-height:64vh;overflow:auto}" +
".lsg-cat .lsg-op h3{font-size:13px}.lsg-nota{font-size:11px;color:var(--texto-fraco);margin:0}" +
".lsg-tab{width:100%;border-collapse:collapse;font-size:12px;margin-top:6px}.lsg-tab th{text-align:left;font-weight:600;color:var(--texto-fraco);border-bottom:1px solid var(--linha);padding:3px 6px}" +
".lsg-tab td{border-top:1px solid var(--linha);padding:3px 6px;vertical-align:top}.lsg-tab tr.ok td.sit{color:var(--verde)}.lsg-tab tr.nok td.sit{color:var(--vermelho)}.lsg-tab tr.nd td.sit{color:var(--texto-fraco)}" +
".lsg-rodape{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;border-top:1px solid var(--linha);padding-top:10px}.lsg-tab button{min-height:26px}.lsg-fora li{margin-bottom:2px}.lsg-det:empty{display:none}" +
"@media (max-width:760px){.lsg-ops{grid-template-columns:1fr}.lsg-tab td:nth-child(3),.lsg-tab th:nth-child(3),.lsg-tab td:nth-child(5),.lsg-tab th:nth-child(5){display:none}}";
document.head.appendChild(ka);
}
var s = { preferir: "", execucao: "", ultimo: null, ctx: null, sg: null };
function t() { try { var ka = a.BIM && BIM.editarEstado ? BIM.editarEstado().estado : null; return (ka && ka.fundacoes) || []; } catch (la) { return []; } }
var u = "orcapro:metal:ligpadrao:v1";
function v() { try { var ka = JSON.parse(a.localStorage.getItem(u) || "{}"); return ka && typeof ka === "object" ? ka : {}; } catch (la) { return {}; } }
function w(ka) { try { a.localStorage.setItem(u, JSON.stringify(ka)); return true; } catch (la) { return false; } }
var x = "orcapro:metal:ligmateriais:v1", y = ["parafuso", "chumbador", "aco"];
function z() { try { var ka = JSON.parse(a.localStorage.getItem(x) || "{}"); return ka && typeof ka === "object" && !Array.isArray(ka) ? ka : {}; } catch (la) { return {}; } }
function A(ka) { try { a.localStorage.setItem(x, JSON.stringify(ka)); return true; } catch (la) { return false; } }
function B() { var ka = z(), la = null; y.forEach(function (ma) { if (ka[ma] && ka[ma].id) { la = la || {}; la[ma] = ka[ma]; } }); return la; }
function C() { var ka = B(); if (!ka) return ""; var la = { parafuso: "parafuso", chumbador: "chumbador", aco: "chapa" }; return y.filter(function (ma) { return ka[ma]; }).map(function (ma) { return la[ma] + " " + ka[ma].id; }).join(" · "); }
var D = "orcapro:metal:ligconfig:v1";
function E() { return a.AcoLigConfig || null; }
function F() { return a.AcoLigObra || null; }
function G() { try { var ka = JSON.parse(a.localStorage.getItem(D) || "null"); return ka && typeof ka === "object" && !Array.isArray(ka) ? ka : null; } catch (la) { return null; } }
function H() { try { var ka = a.BIM && BIM.editarEstado ? BIM.editarEstado().estado : null; return ka || null; } catch (la) { return null; } }
function I() {
var ka = H(), la = G(), ma = F(), na = f(); if (!ka || !la || !ma || !na) return false;
var oa = ma.migracao(ka, la); if (!oa) return false;
if (!K(oa, "metal-lig-config")) return false;
try { a.localStorage.setItem(D + ":migrada", JSON.stringify({ config: la, em: new Date().toISOString() })); a.localStorage.removeItem(D); } catch (pa) {}
k("Configuração das ligações: a deste navegador passou para a obra (vale em todos os aparelhos).");
return true;
}
function J() {
var ka = H();
if (ka && ka.ligConfig !== undefined) return ka.ligConfig || null;
if (ka && I()) { var la = H(); if (la && la.ligConfig !== undefined) return la.ligConfig || null; }
return G();
}
function K(ka, la) { var ma = f(); return !!(ma && ka && ma.enviar({ op: "lote", id: ma.novoId(), origem: la || "metal-lig-obra", ops: [ka] })); }
function L(ka) { var la = F(), ma = f(); if (!la || !ma) return false; var na = la.opConfig(ka); if (!na || na.erro) return false; return K(na, "metal-lig-config"); }
function M(ka) { var la = J(), ma = E(); if (!la || !ma) return ka; return ma.opSugerir(la, ka); }
var N = { 1: "baixo", 2: "médio", 3: "alto" };
function O(ka) {
if (!ka) return { ok: false, motivo: "opção inexistente" };
var la = ka.resultado || {}, ma = ka.bloqueio || n(la.bloqueante)[0] || "";
if (ma) return { ok: false, motivo: "não verificado: " + ma };
if (!ka.aplicar) return ka.passa ? { ok: false, semDesenho: true, motivo: "desenho no 3D ainda não automático para esta tipologia" } : { ok: false, motivo: ka.bloqueioProlongar || "NÃO PASSA (governa: " + (la.governante || "—") + ")" };
if (ka.bloqueioProlongar) return ka.aplicar.prolongar && la.ok ? { ok: false, prolongar: true, motivo: ka.bloqueioProlongar } : { ok: false, motivo: ka.bloqueioProlongar };
if (!ka.passa) return { ok: false, motivo: "NÃO PASSA (governa: " + (la.governante || "—") + ")" };
return { ok: true };
}
function P(ka) { var la = {}; Object.keys(ka || {}).forEach(function (ma) { la[ma] = ka[ma]; }); return la; }
function Q(ka) { var la = ka && ka.ligInfo; return !!(la && la.origem === "lancar-viga" && ka.metal && ka.metal.lig); }
function R(ka, la) {
var ma = []; la = n(la).map(String);
n(ka).forEach(function (na) { if (!Q(na)) return; var oa = n(na.ligInfo.pecas).map(String); if (la.length >= 2 && la.every(function (pa) { return oa.indexOf(pa) >= 0; }) && ma.indexOf(na.metal.lig) < 0) ma.push(String(na.metal.lig)); });
return ma;
}
function S(ka) { var la = n(s.sg && s.sg.todasOpcoes), ma = la.indexOf(ka); return ma >= 0 ? ma : n(s.sg && s.sg.opcoes).indexOf(ka); }
function T(ka) { var la = n(s.sg && s.sg.todasOpcoes); return la[ka] || (s.sg && n(s.sg.opcoes)[ka]) || null; }
function U(ka) {
var la = ka.resultado || {}, ma = O(ka), na = ka.avisos.some(function (pa) { return /INCOER/.test(pa); });
if (la.naoDimensionada) return { cl: "nd", t: "não dimensionada — " + String(la.governante || "").replace(/^não dimensionada: /, "") };
var oa = isFinite(h(la.razao, NaN)) ? j(h(la.razao, 0) * 100) + " %" : "—";
if (ma.ok) return { cl: "ok", t: "passa · " + oa + (na ? " · incoerente com o cálculo" : "") };
if (ma.semDesenho) return { cl: "ok", t: "passa · " + oa + " (desenho no 3D não automático)" };
if (ka.passa === false && !(ka.bloqueio || ka.bloqueioProlongar || n(la.bloqueante).length)) return { cl: "nok", t: "não passa · " + oa + " — governa: " + (la.governante || "—") };
return { cl: "nok", t: "bloqueada — " + ma.motivo };
}
function V() { var ka = f(); if (!ka) return []; return ka.caixas(ka.selecao()); }
function W() { var ka = f(), la = ka && ka.estado ? ka.estado() : null; return (la && la.caixas) || []; }
function X() { try { var ka = a.MetalCalcLivreUI; return ka && ka.resultado ? ka.resultado() : null; } catch (la) { return null; } }
function Y() { if (a.ProblemaCard) return a.ProblemaCard; try { return typeof require === "function" ? require("./problemacard.js") : null; } catch (ka) { return null; } }
var Z = {
"BLOQUEADA": "O cálculo desta ligação parou numa verificação que o sistema não faz com este arranjo",
"NÃO PASSA": "A ligação não aguenta os esforços deste nó",
"A CONFIRMAR": "A ligação foi dimensionada, mas com dados que ainda não são os finais",
"SEM ESFORÇOS": "Não há esforços do cálculo para dimensionar esta ligação",
"ERRO": "O cálculo desta ligação falhou",
"SEM LIGAÇÃO": "O sistema não conseguiu ligar este encontro sozinho"
};
function _(ka, la) {
var ma = String(ka || ""), na = [];
if (/fck/i.test(ma)) na.push({ id: "informar-fck", texto: "Informar o fck da fundação" });
if (/ESTIMAD|SEM CÁLCULO|sem esforços|sem cálculo|DESATUALIZ/i.test(ma)) na.push({ id: "calcular", texto: "Calcular a estrutura desenhada" });
if (n(la).length) na.push({ id: "lig-inteligente", texto: "Abrir a Ligação inteligente neste nó" });
return na;
}
function $(ka) {
var la = Y();
return n(ka).map(function (ma) {
var na = n(ma.pecas).length ? n(ma.pecas).map(String) : (la ? la.pecasDoNo(ma.no) : []), oa = ma.titulo || ("Nó " + (na.join(" × ") || ma.no || "?"));
var pa = ma.situacao || "SEM LIGAÇÃO";
return { tipo: "ligacao", gravidade: pa === "A CONFIRMAR" ? "aviso" : "erro", titulo: oa + " — " + (Z[pa] || pa), texto: ma.motivo ? "Motivo: " + ma.motivo : "", pecas: na, solucoes: _((ma.motivo || "") + " " + pa, na) };
});
}
function aa(ka) {
if (ka.id === "lig-inteligente") return true;
if (ka.id === "informar-fck" || ka.id === "calcular") return !!(a.MetalCalcLivreUI && MetalCalcLivreUI.abrir);
return false;
}
function ba(ka) { var la = Y(); return la && ka.length ? la.lista(ka, { acoes: aa, attrs: 'data-lsg="problemas"' }) : ""; }
function ca(ka, la) {
var ma = Y(); if (!ma || !a.document) return;
var na = document.querySelector(ka); if (!na) return;
ma.ligar(na, {
corrigir: function (oa, pa) {
var qa = la[+pa]; if (!qa) return;
if (a.UI && UI.fecharModal) UI.fecharModal();
if (oa === "lig-inteligente") { var ra = ma.mostrarNo3D(qa.pecas); if (!ra.selecionou) { l("Não deu para selecionar as peças " + qa.pecas.join(" × ") + " no 3D.", "aviso", 7000); return; } ja.abrir(); return; }
if (oa === "calcular") { MetalCalcLivreUI.abrir(3); l("Calcule a estrutura desenhada: as ligações saem com os esforços do cálculo.", "info", 7000); return; }
if (oa === "informar-fck") { if (MetalCalcLivreUI.irParaFck) MetalCalcLivreUI.irParaFck(); else MetalCalcLivreUI.abrir(1); return; }
},
mostrar: function (oa) {
if (a.UI && UI.fecharModal) UI.fecharModal();
var pa = ma.mostrarNo3D(oa);
l(pa.selecionou ? oa.length + " peça(s) do nó selecionada(s)" + (pa.enquadrou ? " e enquadrada(s)" : "") + "." : "O 3D não está disponível aqui.", pa.selecionou ? "ok" : "aviso", 6000);
}
});
}
function da(ka, la) {
var ma = ka.resultado || {}, na = ka.bloqueio || ka.bloqueioProlongar || n(ma.bloqueante)[0] || "", oa = O(ka), pa = c(), qa = pa ? pa.svg(ka.tipologia) : "", ra = ka.avisos.some(function (ta) { return /INCOER/.test(ta); });
var sa = '<div class="lsg-op ' + (ka.passa ? "ok" : "nok") + '" data-lsg-op="' + la + '" data-lsg-tip="' + i(ka.tipologia) + '">' +
'<h3><span class="n">' + (la + 1) + "º</span> " + i(ka.nome) + "</h3>" +
'<div class="lsg-chips">' + (ma.naoDimensionada ? '<span class="lsg-chip nok" data-lsg="passa">não dimensionada</span>' : '<span class="lsg-chip ' + (ka.passa ? "ok" : "nok") + '" data-lsg="passa">' + (ka.passa ? "passa" : "não passa") + " · " + j(h(ma.razao, 0) * 100) + " %</span>") +
'<span class="lsg-chip">' + i(o[ka.familia] || ka.familia) + '</span><span class="lsg-chip">confiança ' + i(ka.confianca) + '</span>' +
'<span class="lsg-chip" data-lsg="custo">custo ' + i(N[ka.custo.custo] || "—") + " · fabricação " + i(N[ka.custo.fabricacao] || "—") + " · montagem " + i(N[ka.custo.montagem] || "—") + "</span>" +
(ka.peso != null ? '<span class="lsg-chip" data-lsg="peso">≈ ' + i(String(ka.peso).replace(".", ",")) + " kg de aço</span>" : "") + '<span class="lsg-chip" title="' + i(ka.regra.texto) + '">regra ' + i(ka.regra.id) + "</span>" +
(ra ? '<span class="lsg-chip nok">incoerente com o cálculo</span>' : "") + "</div>" +
(qa ? '<div class="lsg-svg">' + qa + "</div>" : "") +
"<p>" + i(ka.justificativa) + "</p>" +
(function () { var ta = pa && pa.obter(ka.tipologia), ua = ta && ta.faces && s.ctx ? ta.faces[s.ctx.face] : null; return ua ? '<p data-lsg="face-txt"><b>' + (s.ctx.face === "alma" ? "Na alma" : "Na mesa") + ":</b> " + i(String(ua).replace(/^Na (MESA|ALMA): /, "")) + "</p>" : ""; })() +
'<p><b>Dimensionado:</b> ' + i(ma.resumo || ma.motivo || "—") + "</p>" +
(ma.notaCorte ? '<p data-lsg="corte"><b>Corte:</b> ' + i(ma.notaCorte) + "</p>" : "") +
(ka.reforcos.length ? '<p data-lsg="reforco"><b>Reforço:</b> ' + i(ka.reforcos.join("; ")) + "</p>" : "") +
(ka.pros.length ? '<ul class="pro">' + ka.pros.map(function (ta) { return "<li>" + i(ta) + "</li>"; }).join("") + "</ul>" : "") +
(ka.contras.length ? '<ul class="con">' + ka.contras.map(function (ta) { return "<li>" + i(ta) + "</li>"; }).join("") + "</ul>" : "") +
(ka.avisos.length ? '<ul class="con" data-lsg="avisos-op">' + ka.avisos.map(function (ta) { return '<li' + (/INCOER/.test(ta) ? ' style="color:var(--vermelho)"' : "") + ">" + i(ta) + "</li>"; }).join("") + "</ul>" : "") +
"<details><summary>Verificações (" + n(ma.verificacoes).length + ")</summary><table>" + n(ma.verificacoes).map(function (ta) { return "<tr><td>" + i(ta.nome) + '<br><span class="lsg-nota">' + i(ta.item) + '</span></td><td style="text-align:right;white-space:nowrap;color:' + (ta.razao <= 1 + 1e-9 ? "var(--verde)" : "var(--vermelho)") + '">' + j(ta.razao * 100) + " %</td></tr>"; }).join("") + "</table></details>" +
'<div class="acoes">' + (oa.prolongar ? '<button class="btn primary sm" data-lsg-prolongar="' + la + '" title="' + i(na) + '">Prolongar o pilar ' + ka.aplicar.prolongar.mm + ' mm e aplicar</button>' : !oa.ok && !oa.semDesenho ? '<span class="sem3d" data-lsg="bloqueio">Não aplicável: ' + i(oa.motivo) + '.</span>' : ka.aplicar ? '<button class="btn primary sm" data-lsg-aplicar="' + la + '">Aplicar no modelo</button>' : '<span class="sem3d" data-lsg="sem3d">Desenho no 3D ainda não automático para esta tipologia — o dimensionamento vale e vai no memorial.</span>') +
'<button class="btn ghost sm" data-lsg-memorial="' + la + '">Memorial</button>' +
(F() && ka.resultado && ka.resultado.dimensoes ? '<button class="btn ghost sm" data-lsg-biblio="' + la + '" title="Guarda esta ligação (tipologia e arranjo) na biblioteca da obra para reaplicar em outros nós — o cálculo é refeito em cada nó">Salvar na biblioteca</button>' : "") +
(ka.regra.id === "R-TAB" ? '<span class="sem3d">padrão guardado</span>' : '<button class="btn ghost sm" data-lsg-padrao="' + la + '" title="Nas próximas vezes, esta combinação de seções traz esta ligação primeiro (guardado neste navegador)">Usar como padrão</button>') + "</div></div>";
return sa;
}
function ea(ka, la) {
var ma = {}, na = []; n(ka.pecas).forEach(function (wa) { var xa = (wa.papel || "peça") + "|" + ((wa.perfil && wa.perfil.nome) || ""); if (!ma[xa]) { ma[xa] = 0; na.push(xa); } ma[xa]++; });
var oa = na.map(function (wa) { var xa = wa.split("|"); return (ma[wa] > 1 ? ma[wa] + " × " : "") + i(xa[0]) + (xa[1] ? " " + i(xa[1]) : ""); }).join(" · ");
var pa = ka.no || {}, qa = p[ka.relacao] || ka.relacao;
var ra = '<div class="lsg" data-lsg="painel" data-modal-largo data-lsg-relacao="' + i(ka.relacao) + '" data-lsg-face="' + i(ka.face) + '">' +
'<div class="lsg-topo"><span><b>Encontro:</b> ' + i(qa) + (ka.relacao === "viga-pilar" ? (ka.face === "tubo" ? " — no <b data-lsg=\"face\">pilar tubular</b>" : " — na <b data-lsg=\"face\">" + i(ka.face) + "</b> do pilar") + (ka.topoPilar ? " (topo do pilar)" : "") + (ka.face === "alma" && ka.cabeEntreMesas === false ? " — a viga NÃO cabe entre as mesas" : "") : "") + "</span>" +
"<span><b>Nó:</b> " + i(pa.rigido === true ? "rígido" : pa.rigido === false ? "rotulado" : "padrão (rotulado)") + " — " + i(pa.texto || "") + "</span>" +
'<label>Preferência <select data-lsg="preferir"><option value=""' + (!s.preferir ? " selected" : "") + '>pelo cálculo</option><option value="rigida"' + (s.preferir === "rigida" ? " selected" : "") + '>rígida</option><option value="flexivel"' + (s.preferir === "flexivel" ? " selected" : "") + ">flexível</option></select></label>" +
'<label>Na obra <select data-lsg="execucao"><option value=""' + (!s.execucao ? " selected" : "") + '>solda ou parafuso</option><option value="parafusada"' + (s.execucao === "parafusada" ? " selected" : "") + ">tudo parafusado</option></select></label></div>" +
(ka.fundacao ? '<p class="lsg-nota" data-lsg="fundacao">Fundação sob o pilar: ' + i(ka.fundacao.rotulo) + " " + i(ka.fundacao.id) + (ka.fundacao.dimensoes ? " " + j(ka.fundacao.dimensoes.B, 2) + " × " + j(ka.fundacao.dimensoes.L, 2) + " × " + j(ka.fundacao.dimensoes.h, 2) + " m" : "") + " · fck " + j(ka.fundacao.fck, 0) + " MPa" + (ka.fundacao.fckInformado ? "" : " (adotado — informe nas Propriedades da fundação)") + " — a ancoragem é verificada nela.</p>" : "") +
(C() ? '<p class="lsg-nota" data-lsg="materiais">Materiais escolhidos no Catálogo BR: ' + i(C()) + '</p>' : '') +
'<p class="lsg-nota">Peças: ' + oa + ". Esforços: " + i(ka.origemEsforcos || "—") + "</p>";
var sa = n(la.avisos);
if (sa.length) ra += '<ul class="lsg-av" data-lsg="avisos">' + sa.map(function (wa) { return "<li" + (/INCOER/.test(wa) ? ' class="inc"' : "") + ">" + i(wa) + "</li>"; }).join("") + "</ul>";
var ta = la.escopo;
if (ta) ra += '<details class="lsg-av" data-lsg="escopo"><summary><b>Escopo:</b> o que o sistema verificou e o que NÃO verificou (efeito alavanca e placa de base da NBR 8800:2024 pendentes do texto)</summary><p>' + i(ta.verificado) + "</p><ul>" + ta.naoVerificado.map(function (wa) { return "<li>" + i(wa) + "</li>"; }).join("") + "</ul></details>";
ra += '<div class="lsg-ops">' + la.opcoes.map(function (wa) { return da(wa, S(wa)); }).join("") + "</div>";
var ua = n(la.todasOpcoes);
if (ua.length) {
ra += '<details class="lsg-av" data-lsg="todas"' + (ua.length > la.opcoes.length ? " open" : "") + '><summary><b>Todas as tipologias que servem neste encontro (' + ua.length + ")</b> — ranqueadas; as que não passam dizem por quê</summary>" +
(la.criterio ? '<p class="lsg-nota" data-lsg="criterio">' + i(la.criterio) + "</p>" : "") +
'<table class="lsg-tab"><tr><th>#</th><th>Tipologia</th><th>Família</th><th>Situação</th><th>Regra</th><th></th></tr>' +
ua.map(function (wa, xa) { var ya = U(wa); return '<tr class="' + ya.cl + '" data-lsg-lin="' + xa + '" data-lsg-tip="' + i(wa.tipologia) + '"><td>' + (xa + 1) + "</td><td>" + i(wa.nome) + "</td><td>" + i(o[wa.familia] || wa.familia) + '</td><td class="sit">' + i(ya.t) + '</td><td title="' + i(wa.regra.texto) + '">' + i(wa.regra.id) + '</td><td><button class="btn ghost sm" data-lsg-ver="' + xa + '">Ver</button></td></tr>'; }).join("") + "</table></details>";
ra += '<div class="lsg-det" data-lsg="detalhe"></div>';
}
var va = n(la.fora);
if (va.length) ra += '<details class="lsg-av" data-lsg="fora"><summary><b>Fora da lista (' + va.length + ")</b> — não servem nesta geometria ou neste nó; o motivo de cada uma</summary><ul class=\"lsg-fora\">" + va.map(function (wa) { return '<li data-lsg-fora="' + i(wa.tipologia) + '"><b>' + i(wa.nome) + "</b>: " + i(wa.motivo) + "</li>"; }).join("") + "</ul></details>";
ra += '<p class="lsg-nota">' + i(c() ? c().EDICAO.aviso : "") + " Regras usadas: " + la.regras.map(function (wa) { return i(wa.id); }).join(", ") + ' — passe o mouse na regra para ler. <a href="#" data-lsg="ver-catalogo">Ver todas as tipologias deste encontro</a>.</p></div>';
return ra;
}
function fa(ka) {
if (!ka) return;
ka.addEventListener("click", function (na) {
var oa = na.target.closest ? na.target.closest("[data-lsg-aplicar],[data-lsg-prolongar],[data-lsg-memorial],[data-lsg-padrao],[data-lsg-biblio],[data-lsg-ver],[data-lsg='ver-catalogo']") : null; if (!oa) return;
na.preventDefault();
if (oa.getAttribute("data-lsg-ver") != null) { var pa = +oa.getAttribute("data-lsg-ver"), qa = T(pa), ra = ka.querySelector("[data-lsg='detalhe']"); if (qa && ra) { ra.innerHTML = da(qa, pa).replace('class="lsg-op ', 'data-lsg-det="' + pa + '" class="lsg-op '); try { ra.scrollIntoView({ block: "nearest" }); } catch (sa) {} } return; }
if (oa.getAttribute("data-lsg-aplicar") != null) ja.aplicar(+oa.getAttribute("data-lsg-aplicar"));
else if (oa.getAttribute("data-lsg-prolongar") != null) ja.aplicar(+oa.getAttribute("data-lsg-prolongar"), { prolongar: true });
else if (oa.getAttribute("data-lsg-memorial") != null) ja.memorialOpcao(+oa.getAttribute("data-lsg-memorial"));
else if (oa.getAttribute("data-lsg-padrao") != null) ja.usarComoPadrao(+oa.getAttribute("data-lsg-padrao"));
else if (oa.getAttribute("data-lsg-biblio") != null) ja.salvarNaBiblioteca(+oa.getAttribute("data-lsg-biblio"));
else ja.catalogo(ga(s.ctx));
});
var la = ka.querySelector("[data-lsg='preferir']");
if (la) la.addEventListener("change", function () { s.preferir = la.value; ja.abrir({ manter: true }); });
var ma = ka.querySelector("[data-lsg='execucao']");
if (ma) ma.addEventListener("change", function () { s.execucao = ma.value; ja.abrir({ manter: true }); });
}
function ga(ka) {
if (!ka) return "";
var la = { "viga-pilar": ka.face === "tubo" ? "viga-pilar-tubo" : ka.face === "alma" ? "viga-alma-pilar" : "viga-mesa-pilar", "viga-sobre-pilar": "viga-sobre-pilar", "viga-viga": "viga-viga", "emenda-viga": "emenda-viga", cumeeira: "emenda-viga", "emenda-pilar": "emenda-pilar", base: "base", contraventamento: "contraventamento", "no-trelica": "no-trelica", tubular: "tubular", terca: "terca" };
return la[ka.relacao] || "";
}
function ha(ka, la) {
var ma = a.BimMetal; if (!ka || !la || !ma) return null;
var na = ma.membro(ka), oa = ma.membro(la); if (!na || !oa) return null;
var pa = ma.vet, qa = [oa.P0, pa.add(oa.P0, pa.mul(oa.X, oa.L))];
function ra(ta) { var ua = pa.sub(ta, na.P0), va = pa.dot(ua, na.X); return pa.len(pa.sub(ua, pa.mul(na.X, va))); }
var sa = ra(qa[1]) < ra(qa[0]) ? qa[1] : qa[0];
return { mp: na, mv: oa, xc: pa.dot(pa.sub(sa, na.P0), na.X) };
}
function ia(ka, la, ma, na, oa) {
oa = oa || {};
var pa = e(), qa = ka.aplicar; if (!pa || !qa) return { ok: false, motivo: "Esta tipologia não tem desenho automático." };
var ra = [];
if (oa.prolongar) {
if (!qa.prolongar) return { ok: false, motivo: "Esta opção não pede pilar prolongado." };
var sa = ma[String(qa.prolongar.alvo)], ta = sa && pa.prolongar ? pa.prolongar(sa, qa.prolongar.mm / 1000) : null;
if (!ta || !ta._apos) return { ok: false, motivo: "Este pilar não é de aço do modelador (prolongue pelas Propriedades: " + qa.prolongar.mm + " mm)." };
ma = P(ma); ma[String(qa.prolongar.alvo)] = ta._apos; ra.push(ta);
}
var ua = qa.ordem.map(function (Ea) { return ma[String(Ea)]; }).filter(Boolean);
if (ua.length !== qa.ordem.length) return { ok: false, motivo: "As peças da ligação não estão mais no modelo." };
var va = na(), wa = m(qa.par) || {}, xa, ya; wa.lig = va;
if (qa.macro) {
xa = pa.aplicar(qa.macro, ua, wa);
if (!xa.ok && ua.length === 2) { var za = pa.aplicar(qa.macro, [ua[1], ua[0]], wa); if (za.ok) xa = za; }
if (!xa.ok) return { ok: false, motivo: xa.motivo || "a macro recusou" };
ya = pa.ops(xa, na);
} else { xa = { ok: true, resumo: ka.nome, avisos: [] }; ya = { op: "lote", id: String(na()), origem: "metal-lig", ops: [] }; }
ya.ops = ra.concat(ya.ops);
var Aa = [];
n(qa.enrijecedores).forEach(function (Ea) {
var Fa = ma[String(Ea.alvo)], Ga = ha(Fa, ma[String(la.A)]); if (!Ga) return;
var Ha = Ga.mp, Ia = Ga.mv, Ja = Ga.xc, Ka = Ia.s.alt / 2 - h(Ia.perfil.tf, 0.01) / 2;
[Ja + Ka, Ja - Ka].forEach(function (La) {
var Ma = Ea.t || 0.0125; if (La < -0.05 || La > Ha.L + 0.05) return;
La = Math.max(Ma / 2 + 0.002, Math.min(Ha.L - Ma / 2 - 0.002, La));
var Na = pa.enrijecedor(Fa, { x: La, t: Ma, lig: va, aco: Ea.aco || undefined });
if (Na.ok) { var Oa = pa.ops(Na, na); if (Oa) Aa = Aa.concat(Oa.ops.filter(function (Pa) { return Pa.op === "criar"; })); }
});
});
n(qa.reforcos).forEach(function (Ea) {
var Fa = ma[String(Ea.alvo)], Ga = ha(Fa, ma[String(la.A)]); if (!Ga || !pa.reforcoAlma) return;
var Ha = pa.reforcoAlma(Fa, { x: Ga.xc, t: Ea.t || 0.008, altura: Ga.mv.s.alt + 0.2, lig: va, aco: Ea.aco || undefined });
if (Ha.ok) { var Ia = pa.ops(Ha, na); if (Ia) Aa = Aa.concat(Ia.ops.filter(function (Ja) { return Ja.op === "criar"; })); }
});
if (!ya.ops.length && !Aa.length) return { ok: false, motivo: "Nada a desenhar para esta opção." };
ya.ops = ya.ops.concat(Aa);
var Ba = ya.ops.filter(function (Ea) { return Ea.op === "criar" && Ea.caixa && Ea.caixa.metal && Ea.caixa.metal.lig === va; })[0];
if (oa.prolongar) xa.resumo = "Pilar prolongado " + qa.prolongar.mm + " mm; " + (xa.resumo || "");
var Ca = b(), Da = ka.entrada || (Ca ? Ca.entradaCalc(la, {}) : null);
if (Ba) Ba.caixa.ligInfo = { v: 1, tipologia: ka.tipologia, nome: ka.nome, familia: ka.familia, regra: ka.regra.id, pecas: n(la.ordem).slice(), entrada: Da, notaCorte: (ka.resultado && ka.resultado.notaCorte) || null,
resumo: (ka.resultado || {}).resumo || "", razao: h((ka.resultado || {}).razao, 0), ok: !!ka.passa, estimativa: !!la.estimativa, em: new Date().toISOString() };
if (Ba && ka.fundacao) Ba.caixa.ligInfo.fundacao = m(ka.fundacao);
return { ok: true, lote: ya, r: xa, lig: va, n: ya.ops.length, aviso: qa.aviso };
}
var ja = {
COMANDOS: q,
ids: function () { return q.map(function (ka) { return ka.id; }); },
registrar: function (ka) {
if (!g() || !b() || !c() || !d()) return false;
var la = this, ma = { "met-lig-biblio": function () { la.biblioteca(); }, "met-lig-config": function () { la.configurar(); }, "met-lig-tipos": function () { la.tipos(); }, "met-lig-inteligente": function () { la.abrir(); }, "met-lig-catalogo": function () { la.catalogo(); }, "met-lig-lote": function () { la.lote(); }, "met-lig-memorial": function () { la.memorial(); } };
Object.keys(ma).forEach(function (oa) { ka[oa] = function () { try { ma[oa](); } catch (pa) { l("Ligação inteligente: " + (pa && pa.message ? pa.message : pa), "erro", 8000); } return true; }; });
try {
var na = a.DicaRica;
if (na && na.item && na.registrar) {
na.item("lig-inteligente", { titulo: "Ligação inteligente", oQueE: "O sistema entende o encontro das peças selecionadas e sugere a ligação que fica melhor, dimensionada.", ondeUsa: "Viga × pilar (mesa ou alma), viga × viga, emendas, bases, contraventamento, treliça, terça.", dica: "Clique no pilar e, com Ctrl, na viga; depois chame o comando.", svg: c().svg("chapa-ext-estendida-enrij") });
na.item("lig-catalogo", { titulo: "Catálogo de ligações", oQueE: c().TIPOS.length + " tipologias de ligação com desenho, família, verificações e limitações.", ondeUsa: "Escolher e conhecer a ligação antes de detalhar.", dica: "Filtre pela aplicação.", svg: c().svg("cant-dupla-paraf") });
na.registrar("met-lig-inteligente", "lig-inteligente"); na.registrar("met-lig-catalogo", "lig-catalogo");
}
} catch (oa) {}
return true;
},
abrir: function (ka) {
ka = ka || {};
var la = b(); if (!la || !a.UI) return null;
r();
var ma = ka.manter && s.cxs ? s.cxs : V();
if (!ma.length) { var na = "Ligação inteligente: selecione as peças que se encontram — clique no PILAR e, com Ctrl, na VIGA (ou um pilar sozinho para a base)."; k(na); l(na, "aviso", 8000); return null; }
if (!ka.manter && ma.length > 4 && this.nos) {
var oa = this.nos(ma, W()).filter(function (va) { return !va.pular; }), pa = this;
if (oa.length > 1) {
UI.modal("Ligação inteligente — um nó por vez", '<div class="lsg" data-lsg="multi"><p>A seleção tem <b>' + ma.length + " peças</b> em <b>" + oa.length + " encontros</b>. A Ligação inteligente mostra e ajusta <b>um</b> encontro: selecione só as peças de um nó (o pilar e a viga, a diagonal e o banzo…).</p><p>Para dimensionar todos de uma vez, use <b>Dimensionar todos os nós</b> (com os esforços do último cálculo).</p></div>",
[{ texto: "Dimensionar todos os nós", classe: "primary", onClick: function () { UI.fecharModal(); pa.tipos(); } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return { ok: false, multi: true, nos: oa.length };
}
}
var qa = X();
if (!ka.sugestoes && qa && qa.ok && qa.ligDim && a.MetalLigDim) {
var ra = a.MetalLigDim.memoriaHtml(qa.ligDim, { ids: ma.map(function (va) { return String(va.id); }), abrir: true }), sa = this;
if (ra) {
s.cxs = ma;
UI.modal("Ligação inteligente — memória de cálculo das ligações", '<div class="lsg" data-lsg="lig-dim"><p class="ml-nota">' + i(qa.ligDim.resumo) + "</p>" + ra + "</div>",
[{ texto: "Ver as sugestões de ligação", onClick: function () { UI.fecharModal(); sa.abrir({ manter: true, sugestoes: true }); } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return { ok: true, memoria: true };
}
}
if (ka.estimativa) s.aceitouEstimativa = true;
if ((!qa || !qa.ok) && !ka.estimativa && !ka.manter && !s.aceitouEstimativa) {
UI.modal("Ligação inteligente — calcule primeiro", '<div class="lsg" data-lsg="sem-calculo"><p>As ligações são dimensionadas com os <b>esforços do cálculo</b> da estrutura. Ainda não há um cálculo que fechou para este modelo — calcule primeiro (o resultado fica guardado e a Ligação inteligente usa os esforços dele).</p></div>',
[{ texto: "Calcular a estrutura", classe: "primary", onClick: function () { UI.fecharModal(); try { a.MetalCalcLivreUI.abrir(3); a.MetalCalcLivreUI.calcular(); } catch (va) {} } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return { ok: false, semCalculo: true };
}
var ta = la.analisar(ma, { resultado: qa, fundacoes: t() });
if (!ta.ok) { k("Ligação inteligente: " + ta.motivo); l(ta.motivo, "aviso", 8000); return null; }
var ua = la.sugerir(ta, M({ preferir: s.preferir || null, execucao: s.execucao || null, tabela: v(), materiais: B() }));
s.cxs = ma; s.ctx = ta; s.sg = ua;
if (!ua.ok || !ua.opcoes.length) { l("Ligação inteligente: nenhuma tipologia para este encontro (" + (p[ta.relacao] || ta.relacao) + ").", "aviso", 8000); return ua; }
UI.modal("Ligação inteligente — " + (p[ta.relacao] || ta.relacao), ea(ta, ua), [{ texto: "Catálogo", onClick: function () { ja.catalogo(ga(ta)); } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
fa(document.querySelector("[data-lsg='painel']"));
k("Ligação inteligente: " + ua.opcoes.length + " opção(ões) para " + (p[ta.relacao] || ta.relacao) + "; a 1ª " + (ua.opcoes[0].passa ? "passa" : "NÃO passa") + ".");
return ua;
},
sugestao: function () { return s.sg; },
usarComoPadrao: function (ka) {
var la = T(ka); if (!la || !s.sg.chave) return false;
var ma = v(); ma[s.sg.chave] = la.tipologia;
if (!w(ma)) { l("Não deu para guardar o padrão neste navegador.", "aviso", 6000); return false; }
l(la.nome + ": padrão para " + s.sg.chave.split("|").join(" · ") + ".", "ok", 6000);
this.abrir({ manter: true });
return true;
},
tabela: function () { return v(); },
materiais: function (ka) {
if (ka === null) A({});
else if (ka && typeof ka === "object") {
var la = z();
y.forEach(function (ma) {
if (!(ma in ka)) return;
var na = ka[ma];
if (na === null) { delete la[ma]; return; }
if (!na || !na.id) return;
var oa = { id: String(na.id).slice(0, 80) };
if (ma === "parafuso") { if (!(Number(na.fub) > 0)) return; oa.fub = Number(na.fub); }
else { if (!(Number(na.fy) > 0 && Number(na.fu) > 0)) return; oa.fy = Number(na.fy); oa.fu = Number(na.fu); }
la[ma] = oa;
});
A(la);
}
return B() || {};
},
execucao: function (ka) { if (ka !== undefined) s.execucao = ka === "parafusada" ? "parafusada" : ""; return s.execucao || null; },
configuracao: function (ka) {
var la = E(); if (!la) return null;
var ma = { erros: ["a configuração mora na obra: abra o modelo da obra (o editor do BIM) para gravar"], avisos: [], ok: false };
if (ka === null) { if (!L(null)) return { config: la.normalizar(J()), salva: false, validacao: ma }; }
else if (ka && typeof ka === "object") { var na = la.validar(ka); if (!na.ok) return { config: na.config, salva: false, validacao: na }; if (!L(na.config)) return { config: na.config, salva: false, validacao: ma }; }
var oa = J(); return { config: la.normalizar(oa), salva: !!oa, validacao: la.validar(oa || {}) };
},
configuracaoSalva: function () { return J(); },
migrarConfiguracao: I,
bibliotecaItens: function () { var ka = H(); return n(ka && ka.ligBiblioteca); },
salvarNaBiblioteca: function (ka, la) {
var ma = F(), na = f(), oa = T(ka); if (!ma || !na || !oa) return null;
var pa = la || (oa.nome + " — " + [s.ctx && s.ctx.relacao, (s.ctx && s.ctx.pecas || []).map(function (sa) { return sa.perfil && sa.perfil.nome; }).filter(Boolean).join(" × ")].filter(Boolean).join(" · "));
var qa = ma.itemDe(oa, pa); if (!qa.ok) { l("Biblioteca: " + qa.erro, "aviso", 7000); return qa; }
var ra = ma.opSalvar(qa.item); if (ra.erro || !K(ra, "metal-lig-biblio")) { l("Biblioteca: o editor recusou.", "erro"); return { ok: false }; }
l("\"" + qa.item.nome + "\" guardada na biblioteca da obra (o cálculo é refeito em cada nó onde for aplicada).", "ok", 7000);
return qa;
},
apagarDaBiblioteca: function (ka) { var la = F(), ma = f(); if (!la || !ma) return false; return K(la.opApagar(ka), "metal-lig-biblio"); },
aplicarDaBiblioteca: function (ka) {
var la = F(), ma = b(), na = f(); if (!la || !ma || !na) return null;
var oa = this.bibliotecaItens().filter(function (xa) { return xa.id === ka; })[0]; if (!oa) { l("Item não está na biblioteca da obra.", "aviso"); return null; }
var pa = V(); if (!pa.length) { l("Biblioteca: selecione as peças dos nós onde aplicar.", "aviso", 7000); return null; }
var qa = this.nos(pa, W()), ra = X(), sa = [], ta = { feitas: [], puladas: [] }, ua = {};
W().forEach(function (xa) { ua[String(xa.id)] = xa; });
qa.forEach(function (xa) {
var ya = xa.map(function (Da) { return Da.id; }).join(" × ");
if (xa.pular) { ta.puladas.push({ no: ya, motivo: xa.pular }); return; }
var za = ma.analisar(xa, { resultado: ra, fundacoes: t() }); if (!za.ok) { ta.puladas.push({ no: ya, motivo: za.motivo }); return; }
var Aa = la.reaplicar(oa, za, M({ materiais: B() }));
if (!Aa.ok) { ta.puladas.push({ no: ya, motivo: Aa.motivo }); return; }
var Ba = O(Aa.opcao);
if (!Aa.passa || !Ba.ok) { ta.puladas.push({ no: ya, motivo: !Aa.passa ? "NÃO PASSA com os esforços deste nó (" + (Aa.opcao.resultado && Aa.opcao.resultado.governante || "") + ")" : Ba.motivo }); return; }
var Ca = ia(Aa.opcao, za, ua, na.novoId.bind(na)); if (!Ca.ok) { ta.puladas.push({ no: ya, motivo: Ca.motivo }); return; }
sa = sa.concat(Ca.lote.ops); ta.feitas.push({ no: ya, resumo: Ca.r.resumo, avisos: Aa.opcao.avisos.slice(0, 2) });
});
if (sa.length && !na.enviar({ op: "lote", id: na.novoId(), origem: "metal-lig-biblio", ops: sa })) { l("O editor recusou o lote.", "erro"); return null; }
var va = "\"" + oa.nome + "\": " + ta.feitas.length + " nó(s) com a ligação recalculada" + (ta.puladas.length ? "; " + ta.puladas.length + " sem aplicar" : "") + ". Ctrl+Z desfaz.";
k(va); l(va, ta.feitas.length ? "ok" : "aviso", 8000);
if (ta.puladas.length && a.UI) { var wa = $(ta.puladas); UI.modal("Biblioteca — " + oa.nome, '<div class="lsg" data-lsg="biblio-res"><p>' + i(va) + "</p>" + (ba(wa) || "<ul>" + ta.puladas.map(function (xa) { return "<li>" + i(xa.no) + ": " + i(xa.motivo) + "</li>"; }).join("") + "</ul>") + "</div>", [{ texto: "Ok", classe: "primary", onClick: function () { UI.fecharModal(); } }]); ca('[data-lsg="biblio-res"]', wa); }
s.ultimoBiblio = ta; return ta;
},
biblioteca: function () {
var ka = this, la = this.bibliotecaItens(); if (!a.UI) return la;
r();
var ma = '<div class="lsg" data-lsg="biblioteca"><p class="lsg-nota">Guardadas nesta obra (sincroniza com a obra). Selecione os nós no modelo e aplique: em cada nó o cálculo é refeito com os esforços dele.</p>' +
(la.length ? "<ul>" + la.map(function (oa) { return '<li data-lsg-bib="' + i(oa.id) + '"><b>' + i(oa.nome) + "</b> — " + i((c() && c().obter(oa.tipologia) || {}).nome || oa.tipologia) + " · " + i(Object.keys(oa.arranjo || {}).map(function (pa) { return pa + " " + oa.arranjo[pa]; }).join(", ")) +
' <button class="btn primary sm" data-lsg-bib-ap="' + i(oa.id) + '">Aplicar nos nós selecionados</button> <button class="btn ghost sm" data-lsg-bib-del="' + i(oa.id) + '">Apagar</button></li>'; }).join("") + "</ul>" : "<p>Nada guardado ainda: na Ligação inteligente, use \"Salvar na biblioteca\" no cartão da ligação.</p>") + "</div>";
UI.modal("Biblioteca de ligações da obra", ma, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var na = document.querySelector("[data-lsg='biblioteca']");
if (na) na.addEventListener("click", function (oa) {
var pa = oa.target.closest ? oa.target.closest("[data-lsg-bib-ap],[data-lsg-bib-del]") : null; if (!pa) return;
if (pa.getAttribute("data-lsg-bib-ap")) { UI.fecharModal(); ka.aplicarDaBiblioteca(pa.getAttribute("data-lsg-bib-ap")); }
else { ka.apagarDaBiblioteca(pa.getAttribute("data-lsg-bib-del")); UI.fecharModal(); ka.biblioteca(); }
});
return la;
},
configurar: function () {
var ka = E(), la = c(), ma = a.AcoMateriais; if (!ka || !la || !a.UI) return false;
r();
var na = ka.normalizar(J()), oa = ma ? ma.diametros("parafuso") : [];
function pa(Ba, Ca, Da) { return '<option value="' + i(Ba) + '"' + (Da ? " selected" : "") + ">" + i(Ca) + "</option>"; }
var qa = (ma ? ma.PARAFUSOS : []).map(function (Ba) { return Ba.id.split(" (")[0]; }).filter(function (Ba, Ca, Da) { return Da.indexOf(Ba) === Ca; });
var ra = '<div class="lsg" data-lsg="config"><p class="lsg-nota">Vale para todas as ligações da obra (NBR 8800). Os padrões são os da norma; valor abaixo do mínimo é recusado.</p>' +
'<label>Meio padrão <select data-cfg="meio">' + Object.keys(ka.MEIOS).map(function (Ba) { return pa(Ba, ka.MEIOS[Ba], na.meio === Ba); }).join("") + "</select></label>" +
'<label>Classe do parafuso <select data-cfg="classe">' + qa.map(function (Ba) { return pa(Ba, Ba, na.parafuso.classe === Ba); }).join("") + "</select></label>" +
"<fieldset><legend>Diâmetros disponíveis</legend>" + oa.map(function (Ba) { return '<label><input type="checkbox" data-cfg-d="' + i(Ba.id) + '"' + (na.parafuso.diametros.indexOf(Ba.id) >= 0 ? " checked" : "") + "> " + i(Ba.id) + "</label>"; }).join(" ") + "</fieldset>" +
'<label><input type="checkbox" data-cfg="atrito"' + (na.atrito ? " checked" : "") + "> Parafuso por atrito (o deslizamento não é verificado pelo sistema: a ligação fica bloqueada até a verificação manual)</label>" +
'<label>Superfície <select data-cfg="classeAtrito">' + Object.keys(ka.ATRITO).map(function (Ba) { return pa(Ba, ka.ATRITO[Ba].texto, na.classeAtrito === Ba); }).join("") + "</select></label>" +
'<label>Eletrodo <select data-cfg="eletrodo">' + (ma ? ma.ELETRODOS : []).map(function (Ba) { return pa(Ba.id, Ba.id + " (fw = " + Ba.fw + " MPa)", na.eletrodo === Ba.id); }).join("") + "</select></label>" +
'<label>Passo entre furos (× db; mínimo 2,7 — 6.3.9) <input type="number" step="0.1" min="2.7" data-cfg="espacamentoFator" value="' + na.espacamentoFator + '"></label>' +
'<label>Acréscimo sobre a borda mínima da Tabela 14 (mm) <input type="number" step="1" min="0" data-cfg="bordaAcrescimo" value="' + na.bordaAcrescimo + '"></label>' +
'<label>Folga de montagem viga → apoio (mm) <input type="number" step="0.1" min="10" max="30" data-cfg="folgaMontagem" value="' + na.folgaMontagem + '"></label>' +
'<label><input type="checkbox" data-cfg="enrijRecorte"' + (na.enrijRecorte ? " checked" : "") + "> Enrijecedor com recorte nos cantos (guardado; o desenho e o cálculo do enrijecedor ainda não mudam com ele)</label>" +
"<fieldset><legend>Tipologia preferida por situação</legend>" + Object.keys(ka.SITUACOES).map(function (Ba) { return "<label>" + i(ka.SITUACOES[Ba]) + ' <select data-cfg-t="' + Ba + '">' + pa("", "a regra do encontro", !na.tipologia[Ba]) + la.porAplicacao(Ba).filter(function (Ca) { return Ca.calc && Ca.familia !== "reforco"; }).map(function (Ca) { return pa(Ca.id, Ca.nome, na.tipologia[Ba] === Ca.id); }).join("") + "</select></label>"; }).join("") + "</fieldset>" +
'<p class="lsg-nota" data-lsg="cfg-erros"></p>' +
'<div class="lsg-rodape" data-lsg="cfg-acoes"><button type="button" class="btn primary" data-cfg-acao="salvar">Salvar</button><button type="button" class="btn ghost" data-cfg-acao="padrao">Voltar ao padrão</button><button type="button" class="btn ghost" data-cfg-acao="fechar">Fechar</button></div></div>';
function sa(Ba) {
function Ca(Ea) { return Ba.querySelector(Ea); }
var Da = { meio: Ca("[data-cfg=meio]").value, parafuso: { classe: Ca("[data-cfg=classe]").value, diametros: [] }, atrito: Ca("[data-cfg=atrito]").checked, classeAtrito: Ca("[data-cfg=classeAtrito]").value, eletrodo: Ca("[data-cfg=eletrodo]").value,
espacamentoFator: Ca("[data-cfg=espacamentoFator]").value, bordaAcrescimo: Ca("[data-cfg=bordaAcrescimo]").value, folgaMontagem: Ca("[data-cfg=folgaMontagem]").value, enrijRecorte: Ca("[data-cfg=enrijRecorte]").checked, tipologia: {} };
Array.prototype.forEach.call(Ba.querySelectorAll("[data-cfg-d]"), function (Ea) { if (Ea.checked) Da.parafuso.diametros.push(Ea.getAttribute("data-cfg-d")); });
Array.prototype.forEach.call(Ba.querySelectorAll("[data-cfg-t]"), function (Ea) { if (Ea.value) Da.tipologia[Ea.getAttribute("data-cfg-t")] = Ea.value; });
return Da;
}
var ta = this, ua = "Configuração das ligações da obra", va = document.createElement("div"), wa = null, xa = null;
va.className = "lsg-config"; va.innerHTML = ra;
function ya() {
wa = UI.modal(ua, "", []);
var Ba = wa.querySelector(".modal"), Ca = wa.querySelector("header"), Da = Ca && Ca.querySelector("[data-fechar]"), Ea = wa.querySelector("#modal-footer"), Fa = wa.querySelector(".body");
if (Ba) Ba.classList.add("largo");
if (Ea) Ea.style.display = "none";
if (Ca && a.JanelaDestacavel) {
var Ga = document.createElement("button"); Ga.type = "button"; Ga.className = "btn ghost sm"; Ga.setAttribute("data-cfg-acao", "janela"); Ga.setAttribute("aria-label", "Abrir em outra janela");
Ga.title = "Abrir em outra janela — para o outro monitor; o 3D fica livre"; Ga.textContent = "Abrir em outra janela";
Ca.insertBefore(Ga, Da || null); Ga.addEventListener("click", za);
}
if (Fa) Fa.appendChild(va);
return wa;
}
function za() {
var Ba = a.JanelaDestacavel; if (!Ba || xa) return;
var Ca = Ba.destacar(va, { titulo: ua + " — OrçaPRO", nome: "orcapro-ligconfig", chaveArmazem: "orcapro:ligconfig:janela",
css: ".jd-conteudo{background:var(--surface);color:var(--texto);padding:16px 18px}.lsg-config .lsg{max-width:980px}",
aoVoltar: function () {
xa = null;
if (wa && wa.isConnected) wa.style.display = "";
else ya();
} });
if (!Ca || !Ca.ok) return;
xa = Ca; if (wa) wa.style.display = "none";
}
function Aa() { if (xa) { var Ba = xa; xa = null; Ba.descartar(); } UI.fecharModal(); }
va.addEventListener("click", function (Ba) {
var Ca = Ba.target && Ba.target.closest ? Ba.target.closest("[data-cfg-acao]") : null; if (!Ca || !va.contains(Ca)) return;
var Da = Ca.getAttribute("data-cfg-acao");
if (Da === "salvar") {
var Ea = ta.configuracao(sa(va)), Fa = va.querySelector("[data-lsg='cfg-erros']");
if (!Ea.salva) { Fa.textContent = "Não salvo: " + Ea.validacao.erros.join(" "); return; }
Aa(); l("Configuração das ligações salva." + (Ea.validacao.avisos.length ? " " + Ea.validacao.avisos.join(" ") : ""), "ok", 8000);
} else if (Da === "padrao") { ta.configuracao(null); Aa(); l("Configuração das ligações: de volta ao padrão.", "info", 5000); }
else if (Da === "fechar") Aa();
});
ya();
return true;
},
tipos: function () {
var ka = b(), la = a.AcoLigLote; if (!ka || !la) return null;
var ma = V(), na = ma.length ? ma : W().filter(function (ta) { return ta.tipo === "metal" && ta.metal && ta.metal.kind === "perfil" && !ta.metal.lig; });
var oa = this.nos(na, W()), pa = X(), qa = [];
oa.forEach(function (ta) {
var ua = ta.map(function (wa) { return wa.id; }).join(" × ");
if (ta.pular) { qa.push({ no: ua, semOpcao: ta.pular }); return; }
var va = ka.analisar(ta, { resultado: pa, fundacoes: t() });
if (!va.ok) { qa.push({ no: ua, semOpcao: va.motivo }); return; }
qa.push(la.itemDaSugestao(n(va.ordem).join(" × ") || ua, ka.sugerir(va, M({ execucao: s.execucao || null, materiais: B() }))));
});
var ra = la.dimensionarTodas(qa); s.tipos = ra;
var sa = $(n(ra.tipos).filter(function (ta) { return ta && ta.situacao && !/^PASSA/.test(ta.situacao); }).map(function (ta) {
var ua = []; n(ta.nos).forEach(function (va) { (Y() ? Y().pecasDoNo(va) : []).forEach(function (wa) { if (ua.indexOf(wa) < 0) ua.push(wa); }); });
return { titulo: ta.id + " (" + n(ta.nos).length + " nó(s): " + n(ta.nos).slice(0, 3).join("; ") + (n(ta.nos).length > 3 ? "…" : "") + ")", situacao: ta.situacao, motivo: (ta.calculo && ta.calculo.motivo) || ta.motivo || "", pecas: ua };
}).concat(n(ra.semLigacao).map(function (ta) { return { no: ta.no, situacao: "SEM LIGAÇÃO", motivo: ta.motivo }; })));
s.tiposProblemas = sa;
if (a.UI) {
r();
UI.modal("Ligações — Tipos e combinação que governa", '<div class="lsg" data-lsg="tipos" data-modal-largo><p>' + qa.length + " encontro(s), " + ra.tipos.length + " Tipo(s)" + (pa && pa.ok ? "" : " — SEM CÁLCULO DA ESTRUTURA: esforços estimados, tudo A CONFIRMAR") + ".</p>" + la.quadroHtml(ra.quadro) +
'<p class="lsg-nota">Cada Tipo é dimensionado com as combinações de todos os seus nós (o arranjo cobre o pior nó). "PASSA (ENVOLTÓRIA)": a tipologia refaz o arranjo por combinação, e a combinação que governa não é determinada.</p>' + (sa.length ? "<h4>O que falta resolver (" + sa.length + ")</h4>" + ba(sa) : "") + "</div>", [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
ca('[data-lsg="tipos"]', sa);
}
return ra;
},
_probsLig: $, _acoesLig: aa, _cartoesLig: ba, tiposProblemas: function () { return s.tiposProblemas || []; },
podeAplicar: O, _cartao: function (ka, la) { return da(ka, la || 0); }, provisoriasEntre: R,
aplicarOpcao: ia,
limparTabela: function () { return w({}); },
contexto: function () { return s.ctx; },
aplicar: function (ka, la) {
la = la || {};
var ma = s.sg, na = s.ctx, oa = ma && T(ka), pa = f(); if (!oa || !pa) return null;
if (!oa.aplicar) { l("Esta tipologia ainda não tem desenho automático no 3D.", "aviso", 7000); return null; }
var qa = O(oa);
if (!(qa.ok || (la.prolongar && qa.prolongar))) { l("Não aplicável: " + qa.motivo + ".", "aviso", 8000); return null; }
var ra = {}; W().forEach(function (va) { ra[String(va.id)] = va; });
var sa = ia(oa, na, ra, pa.novoId.bind(pa), { prolongar: !!la.prolongar });
if (!sa.ok) { l("Aplicar: " + sa.motivo, "aviso", 8000); return sa; }
var ta = R(W(), na.ordem);
ta.forEach(function (va) { sa.lote.ops.push({ op: "metalApagarLig", lig: va }); });
if (!pa.enviar(sa.lote)) { l("O editor recusou a ligação.", "erro"); return { ok: false, motivo: "editor recusou" }; }
s.ultimo = { lig: sa.lig, tipologia: oa.tipologia, n: sa.n, substituiu: ta };
try { UI.fecharModal(); } catch (va) {}
var ua = n(sa.r.avisos);
k(oa.nome + " aplicada: " + sa.r.resumo + "." + (sa.aviso ? " " + sa.aviso : "") + (ua.length ? " " + ua.length + " aviso(s) de furação." : "") + " Ctrl+Z desfaz.");
l(oa.nome + " aplicada (" + (oa.passa ? "passa" : "NÃO passa") + ", " + j(h(oa.resultado.razao, 0) * 100) + " %).", oa.passa ? "ok" : "aviso", 7000);
return sa;
},
ultimo: function () { return s.ultimo; },
catalogo: function (ka) {
var la = c(); if (!la || !a.UI) return false;
r();
var ma = '<option value="">Todas as aplicações</option>' + Object.keys(la.APLICACOES).map(function (ua) { return '<option value="' + ua + '"' + (ua === ka ? " selected" : "") + ">" + i(la.APLICACOES[ua]) + "</option>"; }).join("");
function na(ua) {
return (ua ? la.porAplicacao(ua) : la.TIPOS).map(function (va) {
return '<div class="lsg-op" data-lsg-cat="' + i(va.id) + '"><h3>' + i(va.nome) + '</h3><div class="lsg-chips"><span class="lsg-chip">' + i(o[va.familia]) + '</span><span class="lsg-chip">' + i(va.meio === "mista" ? "soldada + parafusada" : va.meio) + '</span><span class="lsg-chip' + (!va.calc ? ' nok' : '') + '">' + (!va.calc ? "não dimensionada" : va.geometria ? "desenho no 3D" : "só cálculo") + "</span></div>" +
'<div class="lsg-svg">' + (la.svg(va.id) || "") + "</div><p>" + i(va.dica) + "</p>" +
"<details><summary>Verificações e limitações</summary><ul>" + la.verificacoesDe(va.id).map(function (wa) { return "<li>" + i(wa.texto) + " — " + i(wa.norma) + ", " + i(wa.item) + "</li>"; }).join("") + "</ul><ul class=\"con\">" + va.limitacoes.map(function (wa) { return "<li>" + i(wa) + "</li>"; }).join("") + "</ul>" +
(va.faces ? '<ul data-lsg="cat-faces">' + ["mesa", "alma"].map(function (wa) { return "<li>" + i(va.faces[wa] || (wa === "mesa" ? "Na MESA: não vale." : "Na ALMA: não vale.")) + "</li>"; }).join("") + "</ul>" : "") + "</details></div>";
}).join("");
}
var oa = '<div class="lsg" data-lsg="catalogo" data-modal-largo><div class="lsg-topo"><label>Aplicação <select data-lsg="cat-ap">' + ma + '</select></label><span class="lsg-nota" data-lsg="cat-n"></span></div><div class="lsg-cat" data-lsg="cat-lista">' + na(ka) + '</div><p class="lsg-nota">' + i(la.EDICAO.aviso) + " Os desenhos são esquemas didáticos, sem escala.</p></div>";
UI.modal("Catálogo de ligações (" + la.TIPOS.length + " tipologias)", oa, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var pa = document.querySelector("[data-lsg='catalogo']"), qa = pa && pa.querySelector("[data-lsg='cat-ap']"), ra = pa && pa.querySelector("[data-lsg='cat-n']"), sa = pa && pa.querySelector("[data-lsg='cat-lista']");
function ta() { if (ra && sa) ra.textContent = sa.querySelectorAll("[data-lsg-cat]").length + " tipologia(s)"; }
if (qa) qa.addEventListener("change", function () { sa.innerHTML = na(qa.value); ta(); });
ta();
return true;
},
ligacoesDoModelo: function (ka) {
var la = d(); if (!la) return [];
var ma = [];
n(ka || W()).forEach(function (na) {
var oa = na && na.ligInfo; if (!oa || !oa.tipologia) return;
var pa = m(oa.entrada) || {};
var qa = oa.aDimensionar ? "A DIMENSIONAR — " + oa.aDimensionar : null;
var ra = oa.aConfirmar ? String(oa.aConfirmar) : null;
if (ra) {
var sa = oa.entrada ? la.verificar(oa.tipologia, m(oa.entrada) || {}) : null;
sa = sa ? m(sa) : { naoDimensionada: true, razao: 0, governante: "a confirmar no cálculo", resumo: oa.resumo || "", verificacoes: [] };
sa.ok = false; sa.aConfirmar = ra; sa.governante = "A CONFIRMAR NO CÁLCULO (pré-dimensionada pelo peso próprio)";
ma.push({ id: String((na.metal && na.metal.lig) || na.id), titulo: (oa.nome || oa.tipologia) + " — peças " + n(oa.pecas).join(" × ") + " — A CONFIRMAR NO CÁLCULO", resultado: sa, info: oa, aConfirmar: ra });
return;
}
if (qa && !oa.entrada) { ma.push({ id: String((na.metal && na.metal.lig) || na.id), titulo: (oa.nome || oa.tipologia) + " — peças " + n(oa.pecas).join(" × ") + " — A DIMENSIONAR", resultado: { ok: false, naoDimensionada: true, razao: 0, governante: "a dimensionar", resumo: oa.aDimensionar, verificacoes: [] }, info: oa, aDimensionar: qa }); return; }
var ta = la.verificar(oa.tipologia, pa), ua = a.AcoLigFundacao;
if (qa && ta) { ta = m(ta); ta.ok = false; ta.aDimensionar = qa; }
if (oa.fundacao && ua && ta && ta.dimensoes && ta.dimensoes.chumbadores) ta = ua.verificar(ta, oa.fundacao, { suporte: pa.concreto && pa.concreto.suporte, esforcos: n(pa.esforcos).map(function (wa) { return { comb: wa.comb, N: h(wa.N, 0), Vx: h(wa.Vx, h(wa.V, 0)), Vz: h(wa.Vz, 0), M: h(wa.M, 0) }; }) });
var va = na.desatualizado && na.desatualizado.motivo ? "DESATUALIZADA — " + na.desatualizado.motivo + (na.desatualizado.em ? " em " + String(na.desatualizado.em).slice(0, 10) : "") + ": recalcule a estrutura e refaça a ligação" : null;
ma.push({ id: String((na.metal && na.metal.lig) || na.id), titulo: (oa.nome || oa.tipologia) + " — peças " + n(oa.pecas).join(" × ") + (va ? " — DESATUALIZADA" : "") + (qa ? " — A DIMENSIONAR" : ""), resultado: ta, info: oa, desatualizada: va, aDimensionar: qa });
});
return ma;
},
ligacoesComCalculo: function (ka, la) {
var ma = b(), na = d(); if (!ma || !na) return [];
var oa = n(la || W()), pa = {}; oa.forEach(function (sa) { pa[String(sa.id)] = sa; });
var qa = this.ligacoesDoModelo(oa), ra = [];
qa.forEach(function (sa) {
var ta = sa.info, ua = n(ta.pecas).map(function (Da) { return pa[String(Da)]; }).filter(Boolean), va = null;
if (ua.length === n(ta.pecas).length && ka && ka.ok) {
var wa = ma.analisar(ua, { resultado: ka, fundacoes: t() });
if (wa.ok && !wa.estimativa) {
var xa = ma.sugerir(wa, { materiais: B() }), ya = n(xa.todasOpcoes).filter(function (Da) { return Da.tipologia === ta.tipologia; })[0];
if (ya) va = { resultado: ya.resultado, passa: ya.passa, origem: wa.origemEsforcos, no: wa.no, entrada: ya.entrada };
}
}
var za = va ? va.resultado : sa.resultado, Aa = !!va && String(za.resumo || "") === String(ta.resumo || "");
if (sa.aConfirmar) { za = m(za) || {}; za.ok = false; za.aConfirmar = sa.aConfirmar; Aa = false; }
var Ba = !va && sa.desatualizada ? sa.desatualizada : null;
var Ca = m(va ? va.entrada : ta.entrada) || null;
if (Ca && (sa.aConfirmar || sa.aDimensionar || Ba || !va)) Ca.aConfirmar = sa.aConfirmar || sa.aDimensionar || Ba || ("esforços guardados na ligação" + (ta.em ? " (" + ta.em + ")" : "") + ", não os deste cálculo");
ra.push({ id: sa.id, titulo: sa.titulo, resultado: za, info: ta, entrada: Ca, confere: Aa && !Ba, comCalculo: !!va, aConfirmar: sa.aConfirmar || null, origem: va ? va.origem : "esforços guardados na ligação (" + (ta.em || "") + ")",
desatualizada: Ba, diferenca: Ba || (va && !Aa ? "desenhada: " + (ta.resumo || "—") + " · com os esforços deste cálculo: " + (za.resumo || "—") : null) });
});
return ra;
},
memorialHtml: function (ka, la) {
var ma = b(), na = ma ? ma.secaoMemorial(ka) : null;
return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + i(la || "Memorial das ligações") + "</title><style>body{font:11pt/1.45 system-ui,sans-serif;color:#1d2733;max-width:190mm;margin:12mm auto;padding:0 8mm}h1{font-size:16pt}h3{font-size:12pt;margin-top:8mm;border-bottom:1px solid #ccd5de}h4{font-size:10pt;margin:4mm 0 1mm}.eq{font-family:ui-monospace,monospace;color:#2d6a9c}.nota{color:#5b6774;font-size:9pt}li{margin-bottom:.6mm}</style></head><body><h1>" + i(la || "Memorial das ligações") + "</h1>" +
(n(ka).some(function (oa) { return oa && oa.desatualizada; }) ? '<div style="border:2px solid #b45309;background:#fff7ed;padding:3mm 4mm;margin:4mm 0"><b>DESATUALIZADO — recalcular.</b> ' + n(ka).filter(function (oa) { return oa && oa.desatualizada; }).map(function (oa) { return i(oa.titulo.replace(/ — DESATUALIZADA$/, "") + ": " + oa.desatualizada); }).join("<br>") + "</div>" : "") +
(n(ka).some(function (oa) { return oa && oa.aConfirmar; }) ? '<div style="border:2px solid #b45309;background:#fff7ed;padding:3mm 4mm;margin:4mm 0"><b>A CONFIRMAR NO CÁLCULO — ' + n(ka).filter(function (oa) { return oa && oa.aConfirmar; }).length + " ligação(ões) pré-dimensionada(s) só pelo peso próprio da viga.</b> Não estão aprovadas: calcule a estrutura (Cálculo › Estrutura desenhada) para confirmar ou ajustar com os esforços da análise.</div>" : "") +
(function () { var oa = a.MetalLigAuto, pa = oa && oa.balancosCriticos ? oa.balancosCriticos(W()) : []; return pa.length ? '<div style="border:2px solid #b91c1c;background:#fef2f2;padding:3mm 4mm;margin:4mm 0;color:#7f1d1d">' + pa.map(function (qa) { return "<b>" + i(qa.texto) + "</b>"; }).join("<br>") + "</div>" : ""; })() +
(na ? na.html : "<p>Nenhuma ligação aplicada pela ligação inteligente neste modelo.</p>" + (ma && ma.escopoHtml ? ma.escopoHtml() : "")) + "</body></html>";
},
abrirHtml: function (ka, la) {
if (a.UnidadesMemorial) ka = UnidadesMemorial.preparar(ka);
var ma = null; try { ma = a.open("", "_blank"); } catch (oa) { ma = null; }
if (ma && ma.document) { ma.document.open(); ma.document.write(ka); ma.document.close(); l("Memorial aberto em outra aba (Ctrl+P para PDF).", "ok", 6000); return true; }
var na = f(); if (na && na.baixar) { na.baixar((na.arqBase ? na.arqBase() : "obra") + "-" + la + ".html", ka, "text/html"); l("Memorial baixado (.html).", "ok", 6000); return true; }
return false;
},
memorialOpcao: function (ka) {
var la = T(ka); if (!la) return null;
var ma = this.memorialHtml([{ id: la.tipologia, titulo: la.nome, resultado: la.resultado }], "Memorial — " + la.nome);
this._ultimoMemorial = { n: 1, bytes: ma.length };
this.abrirHtml(ma, "memorial-ligacao");
return ma;
},
memorial: function () {
var ka = this.ligacoesDoModelo();
if (!ka.length) { l("Memorial das ligações: nenhuma ligação aplicada pela Ligação inteligente neste modelo.", "aviso", 7000); return null; }
var la = this.memorialHtml(ka, "Memorial das ligações");
this._ultimoMemorial = { n: ka.length, bytes: la.length };
this.abrirHtml(la, "memorial-ligacoes");
return la;
},
nos: function (ka, la) {
var ma = a.BimMetal, na = b(); if (!ma || !na) return [];
var oa = [];
n(ka).forEach(function (xa) { var ya = ma.membro(xa); if (ya && !(xa.metal && xa.metal.lig)) oa.push({ c: xa, mb: ya, vert: Math.abs(ya.X[1]) >= Math.cos(15 * Math.PI / 180) }); });
var pa = ma.vet, qa = [], ra = {}, sa = {};
var ta = {}; n(la || ka).forEach(function (xa) { if (Q(xa)) ta[String(xa.metal.lig)] = 1; });
n(la || ka).forEach(function (xa) { if (xa && xa.metal && xa.metal.lig && ta[String(xa.metal.lig)]) return; if (xa && xa.metal && xa.metal.lig && xa.metal.soldadaEm) (sa[String(xa.metal.lig)] = sa[String(xa.metal.lig)] || {})[String(xa.metal.soldadaEm)] = 1; n(xa && xa.metalFuros).forEach(function (ya) { if (ya.lig && !ta[String(ya.lig)]) (sa[String(ya.lig)] = sa[String(ya.lig)] || {})[String(xa.id)] = 1; });
if (xa && xa.metal && xa.metal.lig && xa.ligInfo) n(xa.ligInfo.pecas).forEach(function (ya) { (sa[String(xa.metal.lig)] = sa[String(xa.metal.lig)] || {})[String(ya)] = 1; }); });
function ua(xa, ya) { return Object.keys(sa).some(function (za) { return sa[za][xa] && sa[za][ya]; }); }
function va(xa) {
var ya = xa.mb.P0, za = pa.add(xa.mb.P0, pa.mul(xa.mb.X, xa.mb.L)), Aa = a.MetalCriar, Ba = null;
try { Ba = xa.c.metal && xa.c.metal.cria && xa.c.metal.cria.recuo && Aa ? Aa.linhaAtual(xa.c) : null; } catch (Da) { Ba = null; }
if (!Ba || !Ba.a || !Ba.b) return [ya, za];
var Ca = pa.len(pa.sub(Ba.a, ya)) <= pa.len(pa.sub(Ba.b, ya));
return Ca ? [Ba.a, Ba.b] : [Ba.b, Ba.a];
}
oa.forEach(function (xa) {
if (xa.vert) return;
va(xa).forEach(function (ya) {
var za = null, Aa = Infinity, Ba = null, Ca = Infinity, Da = false;
oa.forEach(function (Fa) {
if (Fa === xa || Da) return;
var Ga = pa.sub(ya, Fa.mb.P0), Ha = pa.dot(Ga, Fa.mb.X), Ia = pa.len(pa.sub(Ga, pa.mul(Fa.mb.X, Ha)));
if (Ha < -0.65 || Ha > Fa.mb.L + 0.65 || Ia > Math.max(Fa.mb.s.alt, Fa.mb.s.larg) / 2 + xa.mb.s.alt / 2 + 0.65) return;
if (ua(String(xa.c.id), String(Fa.c.id))) Da = true;
});
if (Da) return;
oa.forEach(function (Fa) {
if (Fa === xa) return;
var Ga = pa.sub(ya, Fa.mb.P0), Ha = pa.dot(Ga, Fa.mb.X), Ia = pa.len(pa.sub(Ga, pa.mul(Fa.mb.X, Ha)));
if (Ha < -0.05 || Ha > Fa.mb.L + 0.05 || Math.abs(pa.dot(xa.mb.X, Fa.mb.X)) > 0.996) return;
if (Ia < Math.max(Fa.mb.s.alt, Fa.mb.s.larg) / 2 + xa.mb.s.alt / 2 + 0.05) {
if (Ia < Aa) { Aa = Ia; za = Fa; }
if (Fa.vert && Ia <= Math.max(Fa.mb.s.alt, Fa.mb.s.larg) / 2 + 0.01 && Ia < Ca) { Ca = Ia; Ba = Fa; }
}
});
if (Ba) za = Ba;
if (!za) return;
var Ea = xa.c.id + "|" + za.c.id + "|" + (pa.dot(pa.sub(ya, xa.mb.P0), xa.mb.X) < xa.mb.L / 2 ? "i" : "f");
if (ra[Ea] || ua(String(xa.c.id), String(za.c.id))) return; ra[Ea] = 1;
qa.push([xa.c, za.c]);
});
});
oa.forEach(function (xa) {
if (!xa.vert) return;
[xa.mb.P0, pa.add(xa.mb.P0, pa.mul(xa.mb.X, xa.mb.L))].forEach(function (ya) {
oa.forEach(function (za) {
if (za === xa) return;
var Aa = pa.sub(ya, za.mb.P0), Ba = pa.dot(Aa, za.mb.X), Ca = pa.len(pa.sub(Aa, pa.mul(za.mb.X, Ba))), Da = Math.max(za.mb.s.alt, za.mb.s.larg) / 2 + xa.mb.s.alt / 2 + 0.05;
if (Ca > Da) return;
var Ea = Ba > 0.05 && Ba < za.mb.L - 0.05, Fa = za.vert && Math.abs(pa.dot(xa.mb.X, za.mb.X)) > 0.996 && (Ba < 0.05 || Ba > za.mb.L - 0.05);
if (!(Ea && !za.vert) && !Fa) return;
var Ga = [xa.c.id, za.c.id].sort().join("|") + "|pilar";
if (ra[Ga] || ua(String(xa.c.id), String(za.c.id))) return; ra[Ga] = 1;
var Ha = [xa.c, za.c]; if (Ea) Ha.pular = "pilar (" + xa.c.id + ") com a ponta numa viga CONTÍNUA (" + za.c.id + "): a ligação é a CHAPA DE CABEÇA (viga contínua sobre o pilar): selecione o pilar e a viga e use a Ligação inteligente — o lote não a aplica sozinho; o memorial lista o encontro sem ligação";
qa.push(Ha);
});
});
});
var wa = Infinity; oa.forEach(function (xa) { wa = Math.min(wa, xa.mb.P0[1], xa.mb.P0[1] + xa.mb.X[1] * xa.mb.L); });
oa.forEach(function (xa) { if (xa.vert && Math.min(xa.mb.P0[1], xa.mb.P0[1] + xa.mb.X[1] * xa.mb.L) < wa + 0.05 && !Object.keys(sa).some(function (ya) { return sa[ya][String(xa.c.id)] && Object.keys(sa[ya]).length === 1; })) qa.push([xa.c]); });
return qa;
},
lote: function () {
var ka = b(), la = f(); if (!ka || !la) return null;
var ma = V(), na = ma.length ? ma : W().filter(function (Aa) { return Aa.tipo === "metal" && Aa.metal && Aa.metal.kind === "perfil" && !Aa.metal.lig; });
var oa = this.nos(na, W());
if (!oa.length) { l("Ligar todos os nós: nenhum encontro sem ligação nas peças " + (ma.length ? "selecionadas" : "do modelo") + ".", "aviso", 7000); return null; }
var pa = a.BimEdit, qa = W().map(function (Aa) { return { op: "criar", id: String(Aa.id), caixa: m(Aa) }; });
var ra = { feitas: [], puladas: [], ajustes: [] }, sa = [], ta = X();
function ua() {
var Aa = W();
if (sa.length && pa && pa.aplicar) { try { var Ba = pa.aplicar(qa.concat([{ op: "lote", id: "lsg-tmp", origem: "metal-lig", ops: sa }])); if (Ba && Ba.caixas) Aa = Ba.caixas; } catch (Da) {} }
var Ca = {}; Aa.forEach(function (Da) { Ca[String(Da.id)] = Da; }); return Ca;
}
oa.forEach(function (Aa) {
if (Aa.pular) { ra.puladas.push({ pecas: Aa.map(function (Ka) { return Ka.id; }), motivo: Aa.pular }); return; }
var Ba = ua(), Ca = Aa.map(function (Ka) { return Ba[String(Ka.id)] || Ka; });
var Da = ka.analisar(Ca, { resultado: ta, fundacoes: t() }); if (!Da.ok) { ra.puladas.push({ pecas: Ca.map(function (Ka) { return Ka.id; }), motivo: Da.motivo }); return; }
var Ea = ka.sugerir(Da, M({ execucao: s.execucao || null, materiais: B() })), Fa = ka.escolherLote ? ka.escolherLote(Ea) : { opcao: Ea.opcoes.filter(function (Ka) { return Ka.passa && Ka.aplicar && !Ka.avisos.some(function (La) { return /INCOER/.test(La); }); })[0] || null }, Ga = Fa.opcao;
if (!Ga) { ra.puladas.push({ pecas: Da.ordem, motivo: Fa.motivo || "nenhuma opção que passa com desenho automático" }); return; }
var Ha = ia(Ga, Da, Ba, la.novoId.bind(la));
if (!Ha.ok) { ra.puladas.push({ pecas: Da.ordem, motivo: Ha.motivo }); return; }
var Ia = R(Object.keys(Ba).map(function (Ka) { return Ba[Ka]; }), Da.ordem);
sa = sa.concat(Ha.lote.ops, Ia.map(function (Ka) { return { op: "metalApagarLig", lig: Ka }; })); ra.feitas.push({ pecas: Da.ordem, tipologia: Ga.tipologia, resumo: Ha.r.resumo, pendente: Fa.pendente || null, substituiu: Ia.length ? Ia : undefined });
var Ja = (Ha.r && Ha.r.ajusteCota) || (Ga.resultado && Ga.resultado.ajusteCota);
if (Ja && !ra.ajustes.some(function (Ka) { return Ka.fundacao === Ja.fundacao; })) ra.ajustes.push(Ja);
});
if (sa.length && !la.enviar({ op: "lote", id: la.novoId(), origem: "metal-lig", ops: sa })) { l("O editor recusou o lote.", "erro"); return null; }
var va = ra.feitas.length + " ligação(ões) aplicada(s)" + (ra.puladas.length ? "; " + ra.puladas.length + " encontro(s) sem solução automática" : "") + ". Ctrl+Z desfaz.";
k("Ligar todos os nós: " + va); l(va, ra.feitas.length ? "ok" : "aviso", 8000);
if (ra.ajustes.length && a.UI) {
var wa = this;
var xa = $(ra.puladas);
UI.modal("Ligar todos os nós — ajuste de cota", '<div class="lsg" data-lsg="ajuste-cota"><p>' + i(va) + "</p>" + (ra.puladas.length ? ba(xa) || "<ul>" + ra.puladas.map(function (Aa) { return "<li>" + i(n(Aa.pecas).join(" × ")) + ": " + i(Aa.motivo) + "</li>"; }).join("") + "</ul>" : "") +
"<p><b>" + ra.ajustes.length + " fundação(ões) com o topo fora do graute do detalhe</b> (25 mm sob a placa; abaixo de 20 mm o graute não cabe e acima de 25 mm o chumbador perde ancoragem). O sistema propõe o topo em −(placa + 25 mm) abaixo do pé do pilar:</p><ul>" +
ra.ajustes.map(function (Aa) { return "<li>" + i(Aa.texto) + "</li>"; }).join("") + '</ul><p class="lsg-nota">É ajuste de cota (o desenho da fundação), não da ligação. Um lote só — Ctrl+Z desfaz.</p></div>',
[{ texto: "Ajustar o topo das fundações (" + ra.ajustes.length + ")", classe: "primary", onClick: function () { UI.fecharModal(); wa.ajustarTopos(ra.ajustes); } }, { texto: "Agora não", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
ca('[data-lsg="ajuste-cota"]', xa);
} else if (ra.puladas.length && a.UI) {
var ya = $(ra.puladas), za = ba(ya);
UI.modal("Ligar todos os nós", '<div class="lsg" data-lsg="lote"><p>' + i(va) + "</p>" + (za || "<ul>" + ra.puladas.map(function (Aa) { return "<li>" + i(n(Aa.pecas).join(" × ")) + ": " + i(Aa.motivo) + "</li>"; }).join("") + "</ul>") + "<p class=\"lsg-nota\">" + (za ? "\"Corrigir: Abrir a Ligação inteligente neste nó\" seleciona as peças do nó e abre as opções dele." : "Os que ficaram: selecione as peças e use a Ligação inteligente.") + "</p></div>", [{ texto: "Ok", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
ca('[data-lsg="lote"]', ya);
}
this._ultimoLote = ra;
return ra;
},
ajustarTopos: function (ka) {
var la = f(), ma = n(ka).filter(function (oa) { return oa && oa.fundacao != null && isFinite(oa.deslocTopoNovo); });
if (!la || !ma.length) return false;
var na = la.enviar({ op: "lote", id: la.novoId(), origem: "metal-lig-cota", ops: ma.map(function (oa) { return { op: "fundacao", id: String(oa.fundacao), deslocTopo: oa.deslocTopoNovo }; }) });
l(na ? ma.length + " fundação(ões) com o topo ajustado (graute de 25 mm sob a placa). Ctrl+Z desfaz." : "O editor recusou o ajuste do topo das fundações.", na ? "ok" : "erro", 7000);
if (na) { this._ultimosAjustes = ma; if (this._ultimoLote) this._ultimoLote.ajustes = []; }
return na;
},
ajustesCota: function () { return (this._ultimoLote && this._ultimoLote.ajustes) || []; }
};
a.MetalLigSugUI = ja;
if (typeof module !== "undefined" && module.exports) module.exports = ja;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
