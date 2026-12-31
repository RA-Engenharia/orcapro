/*RA:7b59cf362b45df96209455a156ac3232:aca3b8900f7f036985f6126df486b27a*/
(function (a) {
"use strict";
var b = a.document;
function c() { return a.MadCalcWorker || null; }
function d(Pa) { return Array.isArray(Pa) ? Pa : []; }
function e(Pa, Qa) { if (Pa == null || Pa === "") return Qa; var Ra = Number(String(Pa).replace(/\s/g, "").replace(",", ".")); return isFinite(Ra) ? Ra : Qa; }
function f(Pa) { return String(Pa == null ? "" : Pa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(Pa, Qa) {
if (Pa == null || !isFinite(Pa)) return "—";
Qa = Qa == null ? 2 : Qa;
var Ra = Math.abs(Pa).toFixed(Qa).split("."), Sa = Ra[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Pa < 0 && Number(Ra.join(".")) !== 0 ? "−" : "") + Sa + (Qa ? "," + Ra[1] : "");
}
function h(Pa) { return Pa == null || !isFinite(Pa) ? "—" : g(Pa * 100, 0) + " %"; }
function i(Pa, Qa, Ra) { try { if (a.UI && UI.toast) UI.toast(Pa, Qa || "ok", Ra || 6000); } catch (Sa) {} }
function j(Pa) { try { if (a.BimShell && BimShell.status) BimShell.status(Pa); } catch (Qa) {} }
function k(Pa, Qa) { try { if (a.Icones && Icones.get) return Icones.get(Pa, Qa || 16) || ""; } catch (Ra) {} return ""; }
function l() { return a.Gestao; }
function m() { var Pa = l(); return String((Pa && Pa._bimSel) || "geral"); }
function n() { var Pa = l(), Qa = null; try { if (Pa && Pa._bimSel && a.Store && a.Auth) Qa = Store.obter(Auth.empresaId(), "obras", Pa._bimSel); } catch (Ra) {} return Qa; }
function o() { try { return (a.CONFIG && CONFIG.versao) || ""; } catch (Pa) { return ""; } }
function p() { var Pa = new Date(); function Qa(Ra) { return (Ra < 10 ? "0" : "") + Ra; } return Qa(Pa.getDate()) + "/" + Qa(Pa.getMonth() + 1) + "/" + Pa.getFullYear(); }
function q(Pa) { var Qa = String(Pa || "obra"); return a.OpFormato && OpFormato.nomeSeguro ? OpFormato.nomeSeguro(Qa) : Qa.replace(/[^\w.-]+/g, "-"); }
function r() { return "orcapro:madeira:calc:" + m(); }
function s() { try { var Pa = a.localStorage.getItem(r()); return Pa ? JSON.parse(Pa) : null; } catch (Qa) { return null; } }
function t() { try { a.localStorage.setItem(r(), JSON.stringify({ premissas: A.prem, documento: A.docu, em: Date.now() })); return true; } catch (Pa) { return false; } }
function u(Pa, Qa, Ra) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var Sa = TesteModulo.marcarArquivo(Pa, Qa, Ra, "modela:marcenaria"); if (!Sa) return false; Pa = Sa.nome; Qa = Sa.dados; }
A.baixados.push(Pa);
if (a.BimMetalUI && BimMetalUI.baixar) return BimMetalUI.baixar(Pa, Qa, Ra, "modela:marcenaria");
try { var Ta = new Blob([Qa], { type: Ra || "application/octet-stream" }), Ua = URL.createObjectURL(Ta), Va = b.createElement("a"); Va.href = Ua; Va.download = Pa; b.body.appendChild(Va); Va.click(); Va.remove(); setTimeout(function () { URL.revokeObjectURL(Ua); }, 60000); return true; } catch (Wa) { return false; }
}
function v(Pa) { var Qa = a.LicencaFuncao; return Qa && Qa.guarda ? Qa.guarda("marcenaria", Pa) : true; }
function w(Pa, Qa, Ra) {
Ra = Ra || {};
return '<button type="button" class="btn' + (Ra.pri ? " primary" : "") + (Ra.sm ? " sm" : "") + '" data-mdc-acao="' + Pa + '"' + (Ra.v != null ? ' data-mdc-v="' + f(Ra.v) + '"' : "") + (Ra.dis ? " disabled" : "") + (Ra.dica ? ' title="' + f(Ra.dica) + '"' : "") + ">" + (Ra.ico ? k(Ra.ico, 15) + " " : "") + f(Qa) + "</button>";
}
function x() { return a.Modulo || null; }
function y(Pa) { var Qa = x(); if (Qa) return Qa.secao(Pa); return '<section class="mod-sec"><div class="mod-sec-cab"><div><h2>' + f(Pa.titulo) + '</h2></div>' + (Pa.acoesHtml ? '<div class="mod-sec-acoes">' + Pa.acoesHtml + "</div>" : "") + '</div><div class="mod-sec-corpo">' + (Pa.corpoHtml || "") + "</div></section>"; }
function z(Pa, Qa) { var Ra = x(); return Ra ? Ra.pilula(Pa, Qa) : '<span class="mod-pil mod-pil-' + Qa + '">' + f(Pa) + "</span>"; }
var A = {
aba: "dados", pacote: null, msgs: [], prem: null, docu: null, resumo: null, calc: null, modoCalc: null, worker: null, obra: null,
pranchas: null, saidas: {}, baixados: [], erro: null, carregando: false
};
var B = { motores: "Carregando os motores do cálculo", especies: "Espécies por função", piso: "Piso seco — barrotes, vigas e Painel Wall", modelo: "Modelo analítico (barras e paredes em casca)",
analise: "Análise global — montagem e solução", esforcos: "Esforços por barra", estabilidade: "Estabilidade global (α_cr)", verificacao: "Verificação por membro — NBR 7190-1:2022",
compra: "Lista de compra", paredes: "Paredes de contraventamento e ligações" };
function C() {
if (A.obra === m()) return;
A.obra = m(); A.resumo = null; A.pranchas = null; A.saidas = {};
if (A.worker && !(A.calc && A.calc.rodando)) { try { A.worker.terminate(); } catch (Ra) {} A.worker = null; }
var Pa = s(), Qa = c();
A.prem = Pa && Pa.premissas ? Pa.premissas : (Qa ? Qa.premissasPadrao() : null);
A.docu = Pa && Pa.documento ? Pa.documento : null;
}
function D() {
if (A.docu) return A.docu;
var Pa = n() || {}, Qa = A.pacote;
A.docu = { obra: (Qa && Qa.obra && Qa.obra.nome) || Pa.nome || "", local: (Qa && Qa.obra && Qa.obra.local) || Pa.local || "", proprietario: Pa.clienteNome || "", contratante: "", codigo: "EST-MAD", revisao: "R00" };
return A.docu;
}
function E() {
if (!b || b.getElementById("mdc-estilo")) return;
var Pa = b.createElement("style"); Pa.id = "mdc-estilo";
Pa.textContent = [
".mdc-veu{position:fixed;inset:0;z-index:49;background:var(--bg);color:var(--texto);display:flex;flex-direction:column}",
".mdc-jan{position:relative;flex:1;overflow:auto;padding:18px 24px 40px;outline:none}",
".mdc-in{max-width:1320px;margin:0 auto;display:flex;flex-direction:column;gap:16px}",
".mdc-fechar{position:absolute;top:14px;right:16px;z-index:2}",
".mdc-in .mod-cab{padding-right:48px}",
".mdc-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px 16px}",
".mdc-campo{display:flex;flex-direction:column;gap:4px;font-size:var(--t-peq);color:var(--texto-fraco)}",
".mdc-campo input,.mdc-campo select{font-size:var(--t-base);color:var(--texto)}",
".mdc-arqs{list-style:none;margin:0;padding:0}",
".mdc-arqs li{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--linha)}",
".mdc-arqs li:last-child{border-bottom:0} .mdc-arqs .mdc-q{flex:1;min-width:0}",
".mdc-arqs small,.mdc-fraco{color:var(--texto-fraco)}",
".mdc-msgs{margin:8px 0 0;padding-left:18px;color:var(--texto-fraco);font-size:var(--t-peq)}",
".mdc-eta{display:flex;align-items:center;gap:8px;justify-content:flex-end}",
".mdc-eta i{display:block;width:72px;height:6px;border-radius:var(--raio-sm);background:var(--surface-2);overflow:hidden;position:relative}",
".mdc-eta i b{position:absolute;left:0;top:0;bottom:0;background:var(--verde)} .mdc-eta i b.al{background:var(--amarelo)} .mdc-eta i b.er{background:var(--vermelho)}",
".mdc-prog{max-width:640px;margin:24px auto;text-align:center}",
".mdc-barra{height:8px;border-radius:var(--raio-sm);background:var(--surface-2);overflow:hidden;margin:14px 0}",
".mdc-barra i{display:block;height:100%;background:var(--aco);transition:width .4s var(--ease)}",
".mdc-etapas{list-style:none;margin:12px auto 0;padding:0;text-align:left;max-width:460px}",
".mdc-etapas li{padding:5px 0 5px 22px;position:relative;color:var(--texto-fraco)}",
".mdc-etapas li::before{content:'';position:absolute;left:4px;top:11px;width:8px;height:8px;border-radius:50%;background:var(--linha-forte)}",
".mdc-etapas li.feito{color:var(--texto)} .mdc-etapas li.feito::before{background:var(--verde)}",
".mdc-etapas li.agora{color:var(--aco);font-weight:var(--p-forte)} .mdc-etapas li.agora::before{background:var(--aco)}",
".mdc-lista{margin:0;padding-left:18px} .mdc-lista li{margin:4px 0}",
".mdc-docs{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}",
".mdc-doc{border:1px solid var(--linha);border-radius:var(--raio);padding:14px;display:flex;flex-direction:column;gap:8px;background:var(--surface)}",
".mdc-doc b{font-weight:var(--p-forte)} .mdc-doc p{margin:0;color:var(--texto-fraco);font-size:var(--t-peq)} .mdc-doc .btn{align-self:flex-start}",
".mdc-folhas{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}",
".mdc-folha{border:1px solid var(--linha);border-radius:var(--raio);overflow:hidden;background:var(--surface)}",
".mdc-folha .mdc-fig{background:white;aspect-ratio:841/594;cursor:zoom-in}",
".mdc-folha .mdc-fig svg{width:100%;height:100%;display:block}",
".mdc-folha .mdc-fc{padding:10px 12px;display:flex;gap:8px;align-items:center;justify-content:space-between}",
".mdc-tab-rola{overflow-x:auto}",
"table.tbl.mdc-t th,table.tbl.mdc-t td{padding:8px 10px}",
".mdc-det summary{cursor:pointer;color:var(--aco)}",
"@media (max-width:640px){.mdc-jan{padding:12px 12px 32px}.mdc-folhas,.mdc-docs{grid-template-columns:1fr}}"
].join("\n");
(b.head || b.documentElement).appendChild(Pa);
}
function F() { return b ? b.getElementById("mdc-veu") : null; }
function G() {
E(); C();
var Pa = F(); if (Pa) return Pa;
Pa = b.createElement("div"); Pa.id = "mdc-veu"; Pa.className = "mdc-veu";
Pa.innerHTML = '<div class="mdc-jan" role="dialog" aria-modal="true" aria-labelledby="mdc-tit" tabindex="-1"></div>';
b.body.appendChild(Pa);
Ia(Pa);
setTimeout(function () { var Qa = Pa.querySelector(".mdc-jan"); if (Qa && F() === Pa && !Pa.contains(b.activeElement)) try { Qa.focus({ preventScroll: true }); } catch (Ra) {} }, 0);
if (!G.escDoc) {
G.escDoc = true;
b.addEventListener("keydown", function (Qa) {
var Ra = F();
if (!Ra || Qa.key !== "Escape" || Ra.contains(Qa.target) || b.querySelector(".modal-bg, .mod-mais-menu:not([hidden])")) return;
H();
});
}
return Pa;
}
function H() {
var Pa = F(); if (!Pa) return;
if (A.calc && A.calc.rodando && !a.confirm("O cálculo está rodando. Fechar e cancelar?")) return;
if (A.calc && A.calc.rodando) ca(true);
t(); Pa.remove();
}
function I() {
var Pa = x(), Qa = A.pacote, Ra = (A.docu && A.docu.obra) || (Qa && Qa.obra && Qa.obra.nome) || ((n() || {}).nome) || "";
var Sa = (Ra ? Ra + " · " : "") + "NBR 7190-1:2022 · NBR 6120 · NBR 6123 · NBR 8681";
var Ta = [w("exemplo", "Carregar exemplo", { ico: "camadas", dica: "Abre o pacote de exemplo: um quiosque de madeira real anonimizado (907 peças, piso seco, wood frame e duas coberturas)" }),
w("arquivos", "Carregar arquivos", { ico: "pasta", dica: "O pacote da obra (.json ou .json.gz), os arquivos soltos da obra ou um .zip com eles" })];
if (Pa) Ta.push(Pa.SEP);
Ta.push(w("baixar-pacote", "Baixar pacote da obra", { ico: "baixar", dis: !Qa, dica: "Junta os arquivos carregados num pacote só (.json.gz) para abrir de novo depois" }));
Ta.push(w("restaurar", "Restaurar premissas padrão", { ico: "livro" }));
var Ua = A.calc && A.calc.rodando;
var Va = '<button type="button" class="btn primary" data-mdc-acao="calcular"' + (Ua || !J() ? " disabled" : "") + ' title="Calcula em paralelo (a tela continua livre) — leva cerca de meio minuto">' + k("raio", 15) + " Calcular</button>";
var Wa = Pa ? Pa.cab({ iconeHtml: k("estrutura", 22), titulo: "Estrutura de madeira", sub: Sa, acoes: Ta, primariaHtml: Va }).replace("<h1>", '<h1 id="mdc-tit">')
: '<header class="mod-cab"><h1 id="mdc-tit">Estrutura de madeira</h1>' + Ta.join("") + Va + "</header>";
return Wa;
}
function J() { var Pa = c(); return !!(A.pacote && Pa && Pa.conferir(A.pacote).ok); }
function K() {
var Pa = x(), Qa = A.resumo; if (!Pa) return "";
if (A.erro) return Pa.aviso({ tom: "erro", titulo: "O cálculo não terminou", texto: A.erro });
if (A.calc && A.calc.modo === "pagina" && A.calc.rodando) return Pa.aviso({ tom: "alerta", titulo: "Calculando na própria página", texto: "O navegador não abriu o processo paralelo (" + (A.calc.motivo || "") + "): a tela fica parada até terminar." });
if (!Qa) return "";
if (Qa.impedimentos.length) return Pa.aviso({ tom: "erro", titulo: "Não emitir: " + Qa.impedimentos.length + " impedimento(s)", texto: Qa.impedimentos[0] + (Qa.impedimentos.length > 1 ? " (e mais " + (Qa.impedimentos.length - 1) + " — ver Resultado)" : ""), acaoHtml: w("aba", "Ver impedimentos", { v: "resultado", sm: 1 }) });
if (Qa.reprovacoes.length) return Pa.aviso({ tom: "erro", titulo: Qa.reprovacoes.length + " função(ões) reprovada(s)", texto: Qa.reprovacoes.map(function (Ra) { return Ra.funcao + " (η " + g(Ra.etaMax, 2) + ")"; }).join("; ") });
if (Qa.pendencias.length) return Pa.aviso({ tom: "alerta", titulo: Qa.pendencias.length + " pendência(s) para o RT", texto: Qa.pendencias[0] });
return "";
}
function L() {
var Pa = x(), Qa = A.resumo; if (!Pa || !Qa) return "";
var Ra = Qa.funcoes.slice().sort(function (Ta, Ua) { return Ua.etaMax - Ta.etaMax; })[0], Sa = 0;
Qa.porEspecie.forEach(function (Ta) { Sa += Ta.volume_m3 || 0; });
return Pa.kpis([
{ rotulo: "Situação", valor: Qa.ok ? "Atende" : "Não atende", sub: Qa.ok ? "sem reprovação nem impedimento" : (Qa.reprovacoes.length ? Qa.reprovacoes.length + " reprovação(ões)" : Qa.impedimentos.length + " impedimento(s)"), tom: Qa.ok ? "pos" : "neg", id: "mdc-k-situacao" },
{ rotulo: "Aproveitamento", valor: Ra ? g(Ra.etaMax, 2) : "—", sub: Ra ? "η máximo · " + Ra.funcao : "", tom: Ra && Ra.etaMax > 1 ? "neg" : (Ra && Ra.etaMax > 0.9 ? "alerta" : ""), id: "mdc-k-eta" },
{ rotulo: "Estabilidade global", valor: Qa.alphaCr == null ? "—" : g(Qa.alphaCr, 1), sub: Qa.alphaCr == null ? "α_cr não calculado" : "α_cr · " + (Qa.alphaCr >= 10 ? "indeslocável (≥ 10)" : "deslocável — 2ª ordem"), tom: "info", id: "mdc-k-alpha" },
{ rotulo: "Membros", valor: String(Qa.verificados), sub: Qa.funcoes.length + " funções verificadas", id: "mdc-k-membros" },
{ rotulo: "Madeira", valor: g(Sa, 2) + " m³", sub: Qa.porEspecie.map(function (Ta) { return Ta.nome + " " + g(Ta.volume_m3, 2); }).join(" · "), id: "mdc-k-volume" }
]);
}
function M() {
var Pa = x(), Qa = [{ id: "dados", rotulo: "Dados da obra" }, { id: "premissas", rotulo: "Premissas" }, { id: "resultado", rotulo: "Resultado" }, { id: "documentos", rotulo: "Documentos" }];
var Ra = Qa.map(function (Sa) { return { rotulo: Sa.rotulo, ativa: A.aba === Sa.id, attrs: 'data-mdc-acao="aba" data-mdc-v="' + Sa.id + '"' }; });
return Pa ? Pa.abas(Ra) : "";
}
function N() {
var Pa = G(), Qa = Pa.querySelector(".mdc-jan"), Ra = Qa.scrollTop;
var Sa = "";
if (A.calc && A.calc.rodando) Sa = fa();
else if (A.aba === "dados") Sa = O();
else if (A.aba === "premissas") Sa = X();
else if (A.aba === "resultado") Sa = ia();
else if (A.aba === "documentos") Sa = ka();
Qa.innerHTML = '<button type="button" class="btn sm icone mdc-fechar" data-mdc-acao="fechar" aria-label="Fechar" title="Fechar (Esc) — as premissas ficam salvas na obra">' + (k("fechar", 16) || "×") + "</button>" +
'<div class="mdc-in">' + I() + K() + L() + M() + '<div data-mdc="corpo" data-mdc-aba="' + A.aba + '">' + Sa + "</div></div>";
Qa.setAttribute("data-mdc-aba", A.aba);
if (A.manterRolagem) Qa.scrollTop = Ra;
A.manterRolagem = false;
if (!Pa.contains(b.activeElement)) { try { Qa.focus({ preventScroll: true }); } catch (Ta) { try { Qa.focus(); } catch (Ua) {} } }
}
function O() {
var Pa = c(); if (!Pa) return '<p>O módulo do cálculo da madeira não carregou (js/madcalcworker.js).</p>';
var Qa = A.pacote, Ra = x();
var Sa = '<input type="file" data-mdc="arquivo" multiple accept=".json,.gz,.zip,application/json,application/gzip,application/zip" hidden>';
if (!Qa) {
return Sa + (Ra ? Ra.vazio({ icone: "estrutura", titulo: "Nenhuma obra carregada", texto: "Carregue o pacote da obra de madeira (.json ou .json.gz) — ou os arquivos da obra: fonte de peças, sobreposição, cargas, vento, ligações, cena, piso e paredes. Para ver o caminho inteiro, abra o exemplo pronto.",
acaoHtml: '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' + w("exemplo", "Carregar exemplo: Quiosque", { pri: 1, ico: "camadas" }) + w("arquivos", "Carregar arquivos", { ico: "pasta" }) + "</div>" }) : "") +
(A.carregando ? '<p class="mdc-fraco" data-mdc="carregando">Lendo os arquivos…</p>' : "");
}
var Ta = Pa.conferir(Qa);
var Ua = Pa.ARQUIVOS.map(function (Wa) {
var Xa = !!Qa.arquivos[Wa.id];
return '<li data-mdc-arq="' + Wa.id + '"' + (Xa ? ' data-mdc-tem="1"' : "") + '><span class="mdc-q"><b>' + f(Wa.rotulo) + "</b><br><small>" + f(Wa.arquivo) + (Wa.obrigatorio ? " · obrigatório" : " · opcional") + "</small></span>" +
(Xa ? z("Carregado", "ok") : z(Wa.obrigatorio ? "Falta" : "Sem este arquivo", Wa.obrigatorio ? "erro" : "neutro")) + "</li>";
}).join("");
var Va = Sa;
Va += y({ titulo: "Pacote da obra", sub: (Qa.obra && Qa.obra.nome ? Qa.obra.nome + " · " : "") + Ta.pecas + " peças na fonte" + (Qa.exemplo ? " · exemplo" : ""),
acoesHtml: w("arquivos", "Acrescentar arquivos", { sm: 1, ico: "pasta" }) + w("limpar", "Limpar", { sm: 1 }),
corpoHtml: (Qa.exemplo ? '<p class="mdc-fraco" style="margin:0 0 8px">' + f(Qa.exemplo.texto) + "</p>" : "") + '<ul class="mdc-arqs" data-mdc="arquivos">' + Ua + "</ul>" +
(A.msgs.length ? '<ul class="mdc-msgs">' + A.msgs.slice(-6).map(function (Wa) { return "<li>" + f(Wa) + "</li>"; }).join("") + "</ul>" : "") });
if (Ta.avisos.length) Va += y({ titulo: "O que fica de fora com o que foi carregado", corpoHtml: '<ul class="mdc-lista">' + Ta.avisos.map(function (Wa) { return "<li>" + f(Wa) + "</li>"; }).join("") + "</ul>" });
if (Ta.ok) Va += '<div style="display:flex;justify-content:flex-end;gap:8px">' + w("aba", "Conferir as premissas", { v: "premissas" }) + w("calcular", "Calcular", { pri: 1, ico: "raio" }) + "</div>";
else Va += '<p class="mdc-fraco">Falta: ' + f(Ta.falta.map(function (Wa) { return Wa.rotulo; }).join("; ")) + ".</p>";
return Va;
}
function P(Pa) {
if (Pa.arrayBuffer) return Pa.arrayBuffer().then(function (Qa) { return new Uint8Array(Qa); });
return new Promise(function (Qa, Ra) { var Sa = new FileReader(); Sa.onload = function () { Qa(new Uint8Array(Sa.result)); }; Sa.onerror = function () { Ra(Sa.error); }; Sa.readAsArrayBuffer(Pa); });
}
function Q(Pa, Qa) {
if (typeof a.DecompressionStream === "undefined") return Promise.reject(new Error("este navegador não descomprime arquivos (" + Qa + "); use o .json sem compressão"));
return new Response(new Blob([Pa]).stream().pipeThrough(new a.DecompressionStream(Qa))).arrayBuffer().then(function (Ra) { return new Uint8Array(Ra); });
}
function R(Pa) { return typeof a.TextDecoder !== "undefined" ? new a.TextDecoder("utf-8").decode(Pa) : String.fromCharCode.apply(null, Pa); }
function S(Pa, Qa) {
if (Qa[0] === 0x1f && Qa[1] === 0x8b) return Q(Qa, "gzip").then(function (Ra) { return S(Pa.replace(/\.gz$/i, ""), Ra); });
if (Qa[0] === 0x50 && Qa[1] === 0x4b) {
if (!a.BimBcf || !BimBcf.zipLer) return Promise.reject(new Error("o leitor de .zip não carregou"));
return BimBcf.zipLer(Qa, { inflar: function (Ra) { return Q(Ra, "deflate-raw"); } }).then(function (Ra) {
var Sa = Object.keys(Ra).filter(function (Ta) { return /\.json(\.gz)?$/i.test(Ta) && !/(^|\/)__MACOSX\//.test(Ta); });
return Promise.all(Sa.map(function (Ta) { return S(Ta.split("/").pop(), Ra[Ta]); })).then(function (Ta) { return [].concat.apply([], Ta); });
});
}
try { return Promise.resolve([{ nome: Pa, json: JSON.parse(R(Qa).replace(/^﻿/, "")) }]); }
catch (Ra) { return Promise.reject(new Error("“" + Pa + "” não é JSON válido (" + Ra.message + ")")); }
}
function T(Pa) {
var Qa = c(); if (!A.pacote) A.pacote = Qa.novoPacote({ nome: ((n() || {}).nome) || "" });
var Ra = 0;
Pa.forEach(function (Sa) {
var Ta = Qa.juntar(A.pacote, Sa.nome, Sa.json);
if (Ta.ok) { Ra++; A.msgs.push(Sa.nome + " → " + Ta.rotulo); } else A.msgs.push(Ta.motivo);
});
A.resumo = null; A.pranchas = null; A.saidas = {}; A.erro = null;
if (A.docu && !A.docu.obra && A.pacote.obra && A.pacote.obra.nome) A.docu.obra = A.pacote.obra.nome;
return Ra;
}
function U(Pa) {
var Qa = Array.prototype.slice.call(Pa || []);
if (!Qa.length) return Promise.resolve(0);
A.carregando = true; N();
return Promise.all(Qa.map(function (Ra) { return P(Ra).then(function (Sa) { return S(Ra.name, Sa); }).catch(function (Sa) { A.msgs.push(Sa.message); return []; }); }))
.then(function (Ra) {
var Sa = T([].concat.apply([], Ra)); A.carregando = false; A.aba = "dados"; N();
i(Sa ? Sa + " arquivo(s) no pacote da obra." : "Nenhum arquivo reconhecido — veja a lista na tela.", Sa ? "ok" : "aviso");
return Sa;
});
}
function V() {
var Pa = c(); if (!Pa) { i("O módulo do cálculo da madeira não carregou.", "erro"); return Promise.resolve(false); }
G(); A.carregando = true; A.aba = "dados"; N();
var Qa = "data/madeira-exemplo.json.gz" + (o() ? "?v=" + encodeURIComponent(o()) : "");
return fetch(Qa).then(function (Ra) { if (!Ra.ok) throw new Error("HTTP " + Ra.status); return Ra.arrayBuffer(); })
.then(function (Ra) { return S("madeira-exemplo.json.gz", new Uint8Array(Ra)); })
.then(function (Ra) {
A.pacote = null; A.msgs = []; A.docu = null;
T(Ra); D(); A.carregando = false; N();
var Sa = Pa.conferir(A.pacote);
j("Exemplo carregado: " + Sa.pecas + " peças, " + Sa.tem.length + " arquivos da obra.");
return Sa.ok;
}, function (Ra) { A.carregando = false; N(); i("Não consegui abrir o exemplo (data/madeira-exemplo.json.gz): " + Ra.message, "erro", 9000); return false; });
}
function W() {
var Pa = A.pacote; if (!Pa) { i("Carregue os arquivos da obra primeiro.", "aviso"); return; }
var Qa = JSON.stringify(Pa), Ra = q((A.docu && A.docu.obra) || Pa.nome || "obra") + "-madeira-obra.json";
if (typeof a.CompressionStream === "undefined") { u(Ra, Qa, "application/json"); return; }
new Response(new Blob([Qa]).stream().pipeThrough(new a.CompressionStream("gzip"))).arrayBuffer().then(function (Sa) {
u(Ra + ".gz", new Uint8Array(Sa), "application/gzip"); i("Pacote da obra baixado (" + g(Sa.byteLength / 1048576, 1) + " MB).", "ok");
}, function () { u(Ra, Qa, "application/json"); });
}
function X() {
var Pa = c(); if (!Pa) return "";
var Qa = A.prem || (A.prem = Pa.premissasPadrao()), Ra = Pa.opcoes();
function Sa(Ya, Za) { return '<select data-mdc-campo="' + Ya + '">' + Ra.especies.map(function (_a) { return '<option value="' + f(_a.id) + '"' + (_a.id === Za ? " selected" : "") + ">" + f(_a.nome.split(" (")[0]) + "</option>"; }).join("") + "</select>"; }
var Ta = "";
Ta += y({ titulo: "Espécie por função", sub: "Quem escolhe a madeira é o cliente; o cálculo recusa a que não passa. Trocar a função troca o modelo, a compra, as pranchas e o memorial juntos.",
corpoHtml: '<div class="mdc-tab-rola"><table class="tbl mdc-t" data-mdc="funcoes"><thead><tr><th>Função</th><th>Espécie</th><th>No cálculo</th></tr></thead><tbody>' + Ra.funcoes.map(function (Ya) {
return "<tr><td>" + f(Ya.rotulo) + "</td><td>" + Sa("esp." + Ya.id, Qa.especiePorFuncao[Ya.id]) + "</td><td>" + (Ya.modelo ? z("Verificada", "info") : z("Só compra e desenho", "neutro")) + "</td></tr>";
}).join("") + "</tbody></table></div>" });
var Ua = {}; Object.keys(Qa.especiePorFuncao).forEach(function (Ya) { Ua[Qa.especiePorFuncao[Ya]] = 1; }); Object.keys(Qa.classes || {}).forEach(function (Ya) { Ua[Ya] = 1; });
Ta += y({ titulo: "Classe de resistência (NBR 7190-1:2022)", sub: "Premissa conservadora do RT.",
corpoHtml: '<div class="mdc-grade">' + Object.keys(Ua).map(function (Ya) {
var Za = Ra.especies.filter(function ($a) { return $a.id === Ya; })[0]; if (!Za) return "";
var _a = (Qa.classes || {})[Ya] || Za.classe2022;
return '<label class="mdc-campo"><span>' + f(Za.nome.split(" (")[0]) + '</span><select data-mdc-campo="cls.' + f(Ya) + '">' + Ra.classes.map(function ($a) { return '<option value="' + f($a.id) + '"' + ($a.id === _a ? " selected" : "") + ">" + f($a.nome) + "</option>"; }).join("") + "</select></label>";
}).join("") + "</div>" });
var Va = Qa.perfil || {};
Ta += y({ titulo: "Umidade e deslocamentos", corpoHtml: '<div class="mdc-grade">' +
'<label class="mdc-campo"><span>Classe de umidade</span><select data-mdc-campo="perfil.umidade">' + [1, 2, 3, 4].map(function (Ya) { return '<option value="' + Ya + '"' + (e(Va.umidade, 3) === Ya ? " selected" : "") + ">Classe " + Ya + (Ya === 3 ? " (ambiente externo coberto, litoral)" : "") + "</option>"; }).join("") + "</select></label>" +
'<label class="mdc-campo"><span>Flecha no vão: L /</span><input data-mdc-campo="perfil.limVao" inputmode="decimal" value="' + f(Va.limVao == null ? 350 : Va.limVao) + '"></label>' +
'<label class="mdc-campo"><span>Flecha no balanço: L /</span><input data-mdc-campo="perfil.limBalanco" inputmode="decimal" value="' + f(Va.limBalanco == null ? 175 : Va.limBalanco) + '"></label>' +
'<label class="mdc-campo"><span>ψ2 da sobrecarga (quase permanente)</span><input data-mdc-campo="perfil.psi2" inputmode="decimal" value="' + f(String(Va.psi2 == null ? 0.4 : Va.psi2).replace(".", ",")) + '"></label>' +
"</div>" });
var Wa = Qa.decisoesRT || {}, Xa = Object.keys(Wa);
Ta += y({ titulo: "Decisões do RT (troca de seção)", sub: "Valem no cálculo e na compra. Desligar mostra o resultado sem a decisão.",
corpoHtml: Xa.length ? '<div class="mdc-tab-rola"><table class="tbl mdc-t" data-mdc="decisoes"><thead><tr><th>Usar</th><th>Grupo</th><th class="num">b (cm)</th><th class="num">h (cm)</th><th>Espécie</th><th>Motivo</th></tr></thead><tbody>' + Xa.map(function (Ya) {
var Za = Wa[Ya];
return '<tr><td><input type="checkbox" data-mdc-campo="dec.' + f(Ya) + '.ativo"' + (Za.ativo !== false ? " checked" : "") + ' aria-label="Usar a decisão ' + f(Ya) + '"></td><td>' + f(Ya) + '</td><td class="num"><input style="width:64px" inputmode="decimal" data-mdc-campo="dec.' + f(Ya) + '.b_cm" value="' + f(Za.b_cm) + '"></td><td class="num"><input style="width:64px" inputmode="decimal" data-mdc-campo="dec.' + f(Ya) + '.h_cm" value="' + f(Za.h_cm) + '"></td><td>' + Sa("dec." + Ya + ".especie", Za.especie) + '</td><td class="mdc-fraco" style="max-width:520px">' + f(Za.motivo) + "</td></tr>";
}).join("") + "</tbody></table></div>" : '<p class="mdc-fraco">Nenhuma decisão registrada.</p>' });
Ta += '<div style="display:flex;justify-content:flex-end;gap:8px">' + w("restaurar", "Restaurar padrão") + w("calcular", "Calcular", { pri: 1, ico: "raio", dis: !J() }) + "</div>";
return Ta;
}
function Y(Pa, Qa, Ra) {
var Sa = A.prem || (A.prem = c().premissasPadrao()), Ta = Pa.split(".");
if (Ta[0] === "esp") Sa.especiePorFuncao[Ta[1]] = Qa;
else if (Ta[0] === "cls") { Sa.classes = Sa.classes || {}; Sa.classes[Ta[1]] = Qa; }
else if (Ta[0] === "perfil") { Sa.perfil = Sa.perfil || {}; Sa.perfil[Ta[1]] = e(Qa, null); }
else if (Ta[0] === "dec") { var Ua = Sa.decisoesRT[Ta[1]]; if (!Ua) return; Ua[Ta[2]] = Ta[2] === "ativo" ? !!(Ra && Ra.checked) : (Ta[2] === "especie" ? Qa : e(Qa, Ua[Ta[2]])); }
else if (Ta[0] === "docu") { D()[Ta[1]] = Qa; }
t();
if (A.resumo && Ta[0] !== "docu") { A.desatualizado = true; }
}
function Z() {
if (!v("calcular a estrutura")) return false;
var Pa = c(); if (!Pa) { i("O módulo do cálculo da madeira não carregou.", "erro"); return false; }
G();
if (!J()) { A.aba = "dados"; N(); i("Faltam arquivos no pacote da obra — veja a lista.", "aviso", 6000); return false; }
if (A.calc && A.calc.rodando) return false;
if (A.worker) { try { A.worker.terminate(); } catch (Ua) {} A.worker = null; }
t();
var Qa = JSON.parse(JSON.stringify(A.prem || Pa.premissasPadrao())), Ra = "m" + Date.now();
A.calc = { rodando: true, id: Ra, t0: Date.now(), etapa: "motores", feitas: {}, n: 0, modo: null };
A.erro = null; A.resumo = null; A.pranchas = null; A.saidas = {}; A.desatualizado = false; N();
var Sa = setInterval(function () { if (!A.calc || A.calc.id !== Ra) { clearInterval(Sa); return; } var Ua = b.querySelector("[data-mdc='progresso']"); if (Ua) Ua.innerHTML = ga(); }, 500);
var Ta = null;
try { Ta = new a.Worker("js/madcalcworker.js" + (o() ? "?v=" + encodeURIComponent(o()) : "")); } catch (Ua) { Ta = null; }
if (!Ta) { aa(Qa, "o navegador não abriu o processo paralelo"); return true; }
A.worker = Ta; A.calc.modo = "worker"; A.modoCalc = "worker";
Ta.onmessage = function (Ua) {
var Va = Ua.data || {};
if (Va.tipo === "saida" || (Va.tipo === "erro" && Va.qual)) { qa(Va); return; }
if (!A.calc || Va.id !== A.calc.id) return;
if (Va.tipo === "progresso") ba(Va);
else if (Va.tipo === "motores") { A.calc.feitas.motores = true; if (A.calc.etapa === "motores") A.calc.etapa = null; }
else if (Va.tipo === "fim") { var Wa = null; try { Wa = JSON.parse(Va.texto); } catch (Xa) { da("resumo ilegível: " + Xa.message); return; } ea(Wa, Va.ms); }
else if (Va.tipo === "erro") { if (/Não carregou/.test(Va.mensagem || "")) { try { Ta.terminate(); } catch (Xa) {} A.worker = null; aa(Qa, Va.mensagem); } else da(Va.mensagem); }
};
Ta.onerror = function (Ua) { if (!A.calc || A.calc.id !== Ra) return; if (Ua && Ua.preventDefault) Ua.preventDefault(); try { Ta.terminate(); } catch (Va) {} A.worker = null; aa(Qa, "o processo paralelo falhou (" + ((Ua && Ua.message) || "erro") + ")"); };
Ta.postMessage({ tipo: "calcular", id: Ra, pacote: A.pacote, premissas: Qa });
return true;
}
var _ = null;
function $() {
if (_) return _;
var Pa = c(), Qa = Pa.MOTORES.concat(Pa.SAIDAS.filter(function (Ra) { return /^mad/.test(Ra) || !a[Pa.GLOBAL_DE[Ra]]; }));
_ = new Promise(function (Ra, Sa) {
var Ta = 0;
(function Ua() {
if (Ta >= Qa.length) { Ra(true); return; }
var Va = Qa[Ta++], Wa = b.createElement("script");
Wa.src = "js/" + Va + (o() ? "?v=" + encodeURIComponent(o()) : ""); Wa.async = false;
Wa.onload = Ua; Wa.onerror = function () { _ = null; Sa(new Error("não carregou js/" + Va)); };
(b.head || b.documentElement).appendChild(Wa);
})();
});
return _;
}
function aa(Pa, Qa) {
var Ra = A.calc; if (!Ra) return;
Ra.modo = "pagina"; Ra.motivo = Qa; A.modoCalc = "pagina"; N();
$().then(function () {
setTimeout(function () {
if (A.calc !== Ra) return;
var Sa = Date.now(), Ta;
try { Ta = c().resumir(c().rodar(A.pacote, Pa, function (Ua) { Ra.etapa = Ua.etapa; })); } catch (Ua) { da(Ua && Ua.message ? Ua.message : String(Ua)); return; }
ea(JSON.parse(JSON.stringify(Ta)), Date.now() - Sa);
}, 60);
}, function (Sa) { da(Sa.message); });
}
function ba(Pa) {
var Qa = A.calc; if (!Qa) return;
var Ra = c().ETAPAS, Sa = Ra.indexOf(Pa.etapa);
Ra.forEach(function (Ua, Va) { if (Va < Sa) Qa.feitas[Ua] = true; });
Qa.etapa = Pa.etapa; if (Pa.n) Qa.n = Pa.n; if (Pa.barras) Qa.barras = Pa.barras;
var Ta = b && b.querySelector("[data-mdc='progresso']"); if (Ta) Ta.innerHTML = ga();
}
function ca(Pa) {
if (A.worker) { try { A.worker.terminate(); } catch (Qa) {} A.worker = null; }
A.calc = null; if (!Pa) { N(); i("Cálculo cancelado.", "aviso", 3000); }
}
function da(Pa) {
A.calc = null; A.erro = Pa || "erro desconhecido"; A.aba = "dados";
if (A.worker) { try { A.worker.terminate(); } catch (Qa) {} A.worker = null; }
if (F()) N(); i("Cálculo da madeira: " + A.erro, "erro", 9000);
}
function ea(Pa, Qa) {
var Ra = A.calc; A.calc = null;
Pa.tempoTela = Qa || (Ra ? Date.now() - Ra.t0 : 0); Pa.modoCalculo = Ra ? Ra.modo : null;
A.resumo = Pa; A.aba = "resultado";
if (F()) N();
var Sa = Pa.funcoes.slice().sort(function (Ta, Ua) { return Ua.etaMax - Ta.etaMax; })[0];
j("Estrutura de madeira: " + (Pa.ok ? "atende" : "não atende") + " — " + Pa.funcoes.length + " funções, pior η " + (Sa ? g(Sa.etaMax, 2) + " (" + Sa.funcao + ")" : "—") + (Pa.alphaCr != null ? ", α_cr " + g(Pa.alphaCr, 1) : "") + (Pa.impedimentos.length ? "; " + Pa.impedimentos.length + " impedimento(s)" : "") + ".");
}
function fa() {
var Pa = A.calc || {};
return '<div class="mdc-prog" data-mdc="calculando"><h2 style="margin:0 0 6px">Calculando a estrutura de madeira</h2><p class="mdc-fraco">' +
(Pa.modo === "pagina" ? "Rodando na própria página — a tela fica parada até terminar." : "O cálculo roda em paralelo; esta janela continua respondendo.") +
'</p><div data-mdc="progresso">' + ga() + '</div><p style="margin-top:16px">' + w("cancelar", "Cancelar o cálculo") + "</p></div>";
}
function ga() {
var Pa = A.calc || {}, Qa = c() ? c().ETAPAS : [], Ra = Math.round((Date.now() - (Pa.t0 || Date.now())) / 1000), Sa = Math.max(0, Qa.indexOf(Pa.etapa));
var Ta = '<div class="mdc-fraco">' + Ra + " s" + (Pa.etapa === "verificacao" && Pa.n ? " · " + Pa.n + " verificações" : "") + (Pa.barras ? " · " + Pa.barras + " barras" : "") + "</div>";
Ta += '<div class="mdc-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(100 * Sa / Math.max(1, Qa.length)) + '"><i style="width:' + Math.max(4, Math.round(100 * (Sa + 0.5) / Math.max(1, Qa.length))) + '%"></i></div><ul class="mdc-etapas">';
Qa.forEach(function (Ua) {
if (Ua === "motores" && Pa.modo === "pagina") return;
var Va = Pa.etapa === Ua ? "agora" : (Pa.feitas && Pa.feitas[Ua] ? "feito" : "");
Ta += '<li class="' + Va + '">' + f(B[Ua] || Ua) + "</li>";
});
return Ta + "</ul>";
}
function ha(Pa) {
var Qa = Math.min(100, Math.max(2, Math.round((Pa || 0) * 100))), Ra = Pa > 1 ? "er" : (Pa > 0.9 ? "al" : "");
return '<span class="mdc-eta"><span>' + g(Pa, 2) + '</span><i aria-hidden="true"><b class="' + Ra + '" style="width:' + Qa + '%"></b></i></span>';
}
function ia() {
var Pa = A.resumo, Qa = x();
if (!Pa) return Qa ? Qa.vazio({ icone: "grafico", titulo: "Ainda não há cálculo", texto: J() ? "Os dados da obra estão completos: calcule para ver o resultado." : "Carregue o pacote da obra (ou o exemplo) e calcule.", acaoHtml: J() ? w("calcular", "Calcular", { pri: 1, ico: "raio" }) : w("exemplo", "Carregar exemplo: Quiosque", { pri: 1 }) }) : "";
var Ra = "";
if (A.desatualizado) Ra += Qa.aviso({ tom: "alerta", titulo: "Premissas alteradas depois do cálculo", texto: "O resultado abaixo é o do cálculo anterior.", acaoHtml: w("calcular", "Calcular de novo", { sm: 1, pri: 1 }) });
Ra += y({ titulo: "Resumo por função", sub: Pa.verificados + " membros verificados (pior estação × combinação) · " + Pa.combinacoes + " combinações (NBR 8681) · cálculo em " + g((Pa.msTotal || Pa.tempoTela || 0) / 1000, 0) + " s",
corpoHtml: '<div class="mdc-tab-rola"><table class="tbl mdc-t" data-mdc="funcoes-res"><thead><tr><th>Função</th><th>Espécie · seção</th><th class="num">Membros</th><th class="num">Aproveitamento</th><th>Governa</th><th>Combinação</th><th>Situação</th></tr></thead><tbody>' +
Pa.funcoes.map(function (Ta) {
return '<tr data-mdc-funcao="' + f(Ta.grupo) + '"><td>' + f(Ta.funcao) + '</td><td>' + f(Ta.especie + " " + (Ta.secao || "")) + (Ta.classe ? '<br><small class="mdc-fraco">' + f(Ta.classe) + "</small>" : "") + '</td><td class="num">' + Ta.n + '</td><td class="num">' + ha(Ta.etaMax) + "</td><td>" + f(Ta.governa || "") + "</td><td>" + f(Ta.combinacao || "") + "</td><td>" + (Ta.ok ? z("Atende", "ok") : z(Ta.reprovados + " reprovado(s)", "erro")) + "</td></tr>";
}).join("") + "</tbody></table></div>" +
'<p class="mdc-fraco" data-mdc="alpha" style="margin:10px 0 0">Estabilidade global: α_cr = <b>' + (Pa.alphaCr == null ? "não calculado" : g(Pa.alphaCr, 1)) + "</b>" + (Pa.combinacaoCritica ? " (combinação crítica " + f(Pa.combinacaoCritica) + ")" : "") + (Pa.alphaCr != null ? (Pa.alphaCr >= 10 ? " — estrutura indeslocável; β de projeto dos pilares = máx(1,0; β do autovalor)." : " — estrutura deslocável: efeitos de 2ª ordem relevantes.") : "") + "</p>" });
Ra += y({ titulo: "Reprovações", id: "mdc-reprovacoes", corpoHtml: Pa.reprovacoes.length ? Pa.reprovacoes.map(function (Ta) {
return '<div data-mdc-reprovacao="' + f(Ta.grupo) + '" style="margin-bottom:12px"><b>' + f(Ta.funcao) + "</b> — " + Ta.membros + " membro(s), η até " + g(Ta.etaMax, 2) + "<p>" + f(Ta.mecanismo) + '</p><p class="mdc-fraco" style="margin:4px 0">Alternativas (decisão do RT):</p><ol class="mdc-lista">' + Ta.alternativas.map(function (Ua) { return "<li>" + f(Ua) + "</li>"; }).join("") + "</ol></div>";
}).join("") : '<p data-mdc="sem-reprovacao" style="margin:0">' + z("Nenhuma reprovação", "ok") + " — todos os membros verificados com η ≤ 1,0.</p>" });
var Sa = Pa.impedimentos.map(function (Ta) { return '<li data-mdc-imped="1">' + z("Impede o uso", "erro") + " " + f(Ta) + "</li>"; })
.concat(Pa.pendencias.map(function (Ta) { return "<li>" + z("Pendência", "alerta") + " " + f(Ta) + "</li>"; }));
Ra += y({ titulo: "Impedimentos e pendências", sub: Pa.impedimentos.length + " impedimento(s) · " + Pa.pendencias.length + " pendência(s)", corpoHtml: Sa.length ? '<ul class="mdc-lista" style="list-style:none;padding:0">' + Sa.join("") + "</ul>" : '<p style="margin:0">Nenhum.</p>' });
Ra += y({ titulo: "Reações para a fundação", sub: Pa.reacoes.length + " pilaretes · características por hipótese, kN",
corpoHtml: '<div class="mdc-tab-rola"><table class="tbl mdc-t" data-mdc="reacoes"><thead><tr><th>Pilarete</th><th class="num">x (m)</th><th class="num">y (m)</th><th class="num">N G</th><th class="num">N Q</th><th class="num">N V1</th><th class="num">N V2</th><th class="num">N V3</th><th class="num">N V4</th><th class="num">H máx. vento</th></tr></thead><tbody>' +
Pa.reacoes.map(function (Ta) {
var Ua = 0; ["V1", "V2", "V3", "V4"].forEach(function (Va) { if (Ta[Va]) Ua = Math.max(Ua, Math.sqrt(Math.pow(Ta[Va].Vx || 0, 2) + Math.pow(Ta[Va].Vy || 0, 2))); });
return "<tr><td>" + f(Ta.pilarete) + '</td><td class="num">' + g(Ta.x, 2) + '</td><td class="num">' + g(Ta.y, 2) + '</td><td class="num">' + g(Ta.G, 2) + '</td><td class="num">' + g(Ta.Q, 2) + "</td>" +
["V1", "V2", "V3", "V4"].map(function (Va) { return '<td class="num">' + g(Ta[Va] ? Ta[Va].N : null, 2) + "</td>"; }).join("") + '<td class="num">' + g(Ua, 2) + "</td></tr>";
}).join("") + "</tbody></table></div>" + (Pa.reacoesConvencao ? '<p class="mdc-fraco" style="margin:8px 0 0">' + f(Pa.reacoesConvencao) + "</p>" : "") });
Ra += ja(Pa);
if (Pa.ligacoes.length) Ra += y({ titulo: "Ligações", sub: Pa.ligacoes.length + " tipos",
corpoHtml: '<div class="mdc-tab-rola"><table class="tbl mdc-t"><thead><tr><th>Código</th><th>Tipo</th><th>Descrição</th><th class="num">Qtd.</th><th class="num">η</th><th>Situação</th></tr></thead><tbody>' +
Pa.ligacoes.map(function (Ta) { return "<tr><td>" + f(Ta.codigo + (Ta.sub ? " " + Ta.sub : "")) + "</td><td>" + f(Ta.tipo || "") + "</td><td>" + f(Ta.descricao || "") + '</td><td class="num">' + f(Ta.quantidade == null ? "—" : Ta.quantidade) + '</td><td class="num">' + (Ta.eta == null ? "—" : g(Ta.eta, 2)) + "</td><td>" + (Ta.eta == null ? z("Sem verificação", "alerta") : (Ta.ok ? z("Atende", "ok") : z("Não atende", "erro"))) + "</td></tr>"; }).join("") + "</tbody></table></div>" });
Ra += y({ titulo: "Premissas e o que não foi calculado", corpoHtml:
'<details class="mdc-det"><summary>' + Pa.premissas.length + " premissas do cálculo</summary>" + '<div class="mdc-tab-rola"><table class="tbl mdc-t"><thead><tr><th>Item</th><th>Valor</th><th>Fonte</th><th>Confiança</th></tr></thead><tbody>' + Pa.premissas.map(function (Ta) { return "<tr><td>" + f(Ta.item) + "</td><td>" + f(Ta.valor) + "</td><td>" + f(Ta.fonte) + "</td><td>" + f(Ta.confianca || "") + "</td></tr>"; }).join("") + "</tbody></table></div></details>" +
(Pa.naoAbrangido.length ? '<p style="margin:12px 0 4px"><b>Não abrangido nesta versão</b> (nunca aparece como "OK"):</p><ul class="mdc-lista">' + Pa.naoAbrangido.map(function (Ta) { return "<li>" + f(Ta) + "</li>"; }).join("") + "</ul>" : "") +
(Pa.avisos.length ? '<p style="margin:12px 0 4px"><b>Avisos</b></p><ul class="mdc-lista">' + Pa.avisos.map(function (Ta) { return "<li>" + f(Ta) + "</li>"; }).join("") + "</ul>" : "") +
(Pa.nivel && Pa.nivel.mensagem ? '<p style="margin:12px 0 0"><b>Nível do piso:</b> ' + f(Pa.nivel.mensagem) + "</p>" : "") });
return Ra;
}
function ja(Pa) {
var Qa = Pa.compra; if (!Qa) return y({ titulo: "Lista de compra", corpoHtml: '<p style="margin:0">Sem catálogo de madeira serrada para montar a compra.</p>' });
return y({ titulo: "Lista de compra", sub: Qa.grupos.length + " itens por espécie e seção" + (Qa.catalogoFonte ? " · " + Qa.catalogoFonte : ""), acoesHtml: w("compra", "Baixar .xlsx", { sm: 1, ico: "planilha" }),
corpoHtml: (d(Qa.cotacao).length ? '<p class="mdc-fraco" style="margin:0 0 8px" data-mdc="cotacao">Cotação em madeireira (serrada sob medida, por m³): ' + d(Qa.cotacao).map(function (Ra) { return "<b>" + f(String(Ra.nomeEspecie).replace(/\s*\(.*$/, "")) + "</b> " + g(Ra.volume_m3, 2) + " m³ em " + Ra.secoes.length + " seções (maior peça " + g(Ra.maiorPeca_m, 2) + " m)"; }).join(" · ") + ".</p>" : "") +
'<div class="mdc-tab-rola"><table class="tbl mdc-t" data-mdc="compra"><thead><tr><th>Espécie</th><th>Seção</th><th class="num">Peças</th><th class="num">Útil (m)</th><th class="num">Volume (m³)</th><th>Fornecedor</th><th>Barras</th><th class="num">Aprov.</th><th>Pendência</th></tr></thead><tbody>' +
Qa.grupos.map(function (Ra) {
var Sa = Ra.porComprimento ? Object.keys(Ra.porComprimento).map(function (Ta) { return Ra.porComprimento[Ta] + " × " + g(Number(Ta), 1) + " m"; }).join(" + ") : (Ra.sobMedida ? "sob medida" : "—");
return "<tr><td>" + f(Ra.especieNome) + "</td><td>" + f(Ra.secao) + '</td><td class="num">' + Ra.n + '</td><td class="num">' + g(Ra.util_m, 1) + '</td><td class="num">' + g(Ra.volume_m3, 3) + "</td><td>" + f(Ra.fornecedor || "—") + (Ra.bruta ? ' <small class="mdc-fraco">(medida bruta)</small>' : "") + (Ra.origem ? ' <small class="mdc-fraco">(' + f(Ra.origem) + ")</small>" : "") + "</td><td>" + f(Sa) + '</td><td class="num">' + h(Ra.aproveitamento) + "</td><td>" + (Ra.pendencia ? z("Pendência", "alerta") + ' <small>' + f(Ra.pendencia) + "</small>" : "") + "</td></tr>";
}).join("") + "</tbody></table></div>" });
}
function ka() {
var Pa = A.resumo, Qa = x(), Ra = D(), Sa = A.saidas;
if (!Pa) return Qa ? Qa.vazio({ icone: "relatorio", titulo: "Os documentos saem do cálculo", texto: "Calcule primeiro: memorial, pranchas, manual de montagem, pacote do CYPE 3D e lista de compra saem do resultado.", acaoHtml: J() ? w("calcular", "Calcular", { pri: 1, ico: "raio" }) : "" }) : "";
function Ta(Wa, Xa) { return '<label class="mdc-campo"><span>' + f(Xa) + '</span><input data-mdc-campo="docu.' + Wa + '" value="' + f(Ra[Wa] || "") + '"></label>'; }
var Ua = y({ titulo: "Dados do documento", sub: "Responsável técnico, empresa e logo vêm de Configurações › Empresa.", corpoHtml: '<div class="mdc-grade">' + Ta("obra", "Obra") + Ta("local", "Local") + Ta("proprietario", "Proprietário") + Ta("contratante", "Contratante") + Ta("codigo", "Código do projeto") + Ta("revisao", "Revisão") + "</div>" });
function Va(Wa, Xa, Ya, Za, _a) { return '<div class="mdc-doc" data-mdc-doc="' + Wa + '"><b>' + f(Xa) + "</b><p>" + f(Ya) + "</p>" + (Za ? '<p data-mdc-feito="' + Wa + '">' + z(Za, "ok") + "</p>" : "") + w(Wa, _a, { pri: Wa === "memorial", ico: Wa === "compra" ? "planilha" : (Wa === "cype" ? "exportar" : "relatorio") }) + "</div>"; }
Ua += y({ titulo: "Documentos do projeto", sub: Pa.ok ? "" : "O cálculo tem impedimento: os documentos saem marcados como “não atende” até a pendência ser resolvida.",
corpoHtml: '<div class="mdc-docs">' +
Va("memorial", "Memorial de cálculo", "Ações, combinações, modelo, verificações passo a passo, ligações, reações para a fundação e normas — abre para imprimir ou salvar em PDF.", Sa.memorial ? Sa.memorial.secoes + " seções" : "", "Abrir memorial") +
Va("pranchas", "Pranchas do projeto executivo", "Locação, piso seco em camadas, coberturas, pilares, paredes, ligações e lista de materiais — folhas A1 no padrão da casa.", Sa.pranchas ? Sa.pranchas + " folhas" : "", "Gerar pranchas") +
Va("manual", "Manual de montagem", "Uma etapa por página, a mesma câmera em todas, peças e fixações de cada etapa — para a equipe de obra.", Sa.manual ? Sa.manual.paginas + " páginas" : "", "Abrir manual") +
Va("cype", "Pacote para o CYPE 3D", "Geometria por etiqueta (texto latin-1), séries e materiais, liberações, cargas por hipótese e o roteiro na ordem certa (.zip).", Sa.cype ? Sa.cype.length + " arquivos" : "", "Baixar .zip") +
Va("compra", "Lista de compra", "Madeira por espécie e seção, barras comerciais, aproveitamento e pendências de fornecedor (.xlsx).", Sa.compra ? "baixada" : "", "Baixar .xlsx") +
"</div>" });
if (A.pranchas) Ua += la();
return Ua;
}
function la() {
var Pa = A.pranchas;
return y({ titulo: "Pranchas", sub: Pa.folhas.length + " folhas " + ((Pa.folhas[0] || {}).formato || "A1") + (Pa.avisos.length ? " · " + Pa.avisos.length + " aviso(s)" : ""), id: "mdc-pranchas",
acoesHtml: w("pranchas-zip", "Baixar todas (.zip)", { sm: 1 }) + w("pranchas-dxf", "DXF (.zip)", { sm: 1, dica: "Uma folha por DXF, no Padrão RA, com o carimbo RA: abre no AutoCAD e salva em DWG" }) + w("pranchas-imprimir", "Imprimir / PDF", { sm: 1, pri: 1 }),
corpoHtml: (Pa.avisos.length ? '<ul class="mdc-lista mdc-fraco">' + Pa.avisos.slice(0, 8).map(function (Qa) { return "<li>" + f(Qa) + "</li>"; }).join("") + "</ul>" : "") +
'<div class="mdc-folhas">' + Pa.folhas.map(function (Qa, Ra) {
return '<div class="mdc-folha" data-mdc="folha"><div class="mdc-fig" data-mdc-acao="folha-abrir" data-mdc-v="' + Ra + '" title="Abrir a folha grande">' + Qa.svg + '</div><div class="mdc-fc"><span><b>' + f(Qa.numero || "") + "</b> " + f(Qa.titulo || "") + '<br><small class="mdc-fraco">Escala ' + f(Qa.escala || "indicada") + "</small></span>" + w("folha-svg", "SVG", { sm: 1, v: Ra, ico: "baixar" }) + w("folha-dxf", "DXF", { sm: 1, v: Ra, ico: "baixar" }) + "</div></div>";
}).join("") + "</div>" });
}
function ma() { var Pa = {}, Qa = null; try { if (a.Empresa && Empresa.dados) Pa = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) Qa = Empresa.logo(); } catch (Ra) {} return { d: Pa, logo: Qa }; }
function na(Pa) {
var Qa = ma(), Ra = D(), Sa = Qa.d, Ta = Ra.codigo || "EST-MAD", Ua = Ra.revisao || "R00", Va = p();
var Wa = { nome: Sa.responsavel || "", titulo: Sa.titulo || "", abrev: Sa.titulo || "", conselho: "CREA", crea: Sa.crea || "", empresa: Sa.nome || "", cnpj: Sa.cnpj || "", endereco: [Sa.endereco, Sa.cidade].filter(Boolean).join(" — "), contato: [Sa.telefone, Sa.email].filter(Boolean).join(" · ") };
var Xa = { nome: Ra.obra || "", endereco: Ra.local || "", cidade: "", proprietario: Ra.proprietario || "", contratante: Ra.contratante || "" };
var Ya = "Gerado pelo OrçaPRO em " + Va + " — conferir antes de emitir";
if (Pa === "memorial") return { obra: Xa, documento: { numero: Ta + "-MEM", revisao: Ua, data: Va, situacao: Ya }, revisoes: [{ rev: Ua, data: Va, descricao: "Emissão inicial gerada pelo OrçaPRO", por: Sa.nome || "" }],
responsavel: Wa, local: Sa.cidade || "", logos: Qa.logo ? { ra: Qa.logo } : {}, versao: o() };
if (Pa === "pranchas") return { empresa: Sa.nome || "", responsavel: Sa.responsavel || "", registro: Sa.crea ? "CREA nº " + Sa.crea : "", tituloProfissional: Sa.titulo || "", obra: (Ra.obra || "") + " - estrutura de madeira",
proprietario: Ra.proprietario || "", contratante: Ra.contratante || "", local: Ra.local || "", codigo: Ta, revisao: Ua, data: Va, descricaoRevisao: "EMISSÃO INICIAL", formato: "A1", logo: Qa.logo || null };
if (Pa === "manual") return { obra: Xa, documento: { numero: Ta + "-LIV", revisao: Ua, data: Va, situacao: Ya }, responsavel: Wa, logos: Qa.logo ? { ra: Qa.logo } : {} };
if (Pa === "cype") return { obra: { nome: Ra.obra || "" } };
return {};
}
var oa = {};
function pa(Pa) {
var Qa = na(Pa);
if (A.modoCalc === "worker" && A.worker) {
return new Promise(function (Ra, Sa) {
var Ta = "s" + Date.now() + Pa; oa[Ta] = { ok: Ra, erro: Sa };
A.worker.postMessage({ tipo: "gerar", id: Ta, qual: Pa, opcoes: Qa });
});
}
if (A.modoCalc === "pagina" && c().ultimo()) { try { return Promise.resolve(c().gerar(Pa, Qa)); } catch (Ra) { return Promise.reject(Ra); } }
return Promise.reject(new Error("o resultado do cálculo não está mais disponível nesta sessão — calcule de novo"));
}
function qa(Pa) {
var Qa = oa[Pa.id]; if (!Qa) return; delete oa[Pa.id];
if (Pa.tipo === "erro") { Qa.erro(new Error(Pa.mensagem)); return; }
try { Qa.ok(JSON.parse(Pa.texto)); } catch (Ra) { Qa.erro(Ra); }
}
function ra(Pa) {
var Qa = null; try { Qa = a.open("", "_blank"); } catch (Ra) { Qa = null; }
if (Qa && Qa.document) { try { Qa.document.write('<!doctype html><meta charset="utf-8"><title>' + f(Pa) + '</title><p style="font:15px system-ui;padding:40px">Montando o documento…</p>'); } catch (Ra) {} }
return Qa;
}
function sa(Pa, Qa, Ra) {
if (a.TesteModulo && TesteModulo.marcarHtml) { var Sa = TesteModulo.marcarHtml(Qa, "modela:marcenaria"); if (Sa == null) { try { if (Pa) Pa.close(); } catch (Ta) {} return "recusado"; } Qa = Sa; }
if (Pa && !Pa.closed && Pa.document) { Pa.document.open(); Pa.document.write(Qa); Pa.document.close(); return "aba"; }
u(Ra, Qa, "text/html"); return "baixado";
}
function ta() {
if (A.resumo) return false;
try { Oa.abrir(); } catch (Pa) {}
i("Calcule primeiro: o memorial, as pranchas, o manual, o pacote do CYPE e a lista de compra saem do resultado do cálculo.", "aviso");
return true;
}
function ua() { return q((A.docu && A.docu.obra) || "obra"); }
function va() {
if (!v("gerar o memorial")) return Promise.resolve(false);
if (ta()) return Promise.resolve(false);
var Pa = ra("Memorial de cálculo"); j("Montando o memorial de cálculo da madeira…");
return pa("memorial").then(function (Qa) {
if (!Qa || !Qa.html) throw new Error("o memorial não gerou conteúdo");
A.saidas.memorial = { secoes: Qa.secoes, bytes: Qa.html.length, avisos: Qa.avisos.length };
var Ra = sa(Pa, Qa.html, ua() + "-memorial-madeira.html");
i(Ra === "aba" ? "Memorial aberto em outra aba: imprima ou salve em PDF (Ctrl+P)." : "Memorial baixado (.html): abra e imprima em PDF.", "ok", 8000);
if (F() && A.aba === "documentos") { A.manterRolagem = true; N(); }
return true;
}).catch(function (Qa) { if (Pa) try { Pa.close(); } catch (Ra) {} i("Memorial: " + Qa.message, "erro", 9000); return false; });
}
function wa() {
if (!v("gerar o manual de montagem")) return Promise.resolve(false);
if (ta()) return Promise.resolve(false);
var Pa = ra("Manual de montagem"); j("Montando o manual de montagem…");
return pa("manual").then(function (Qa) {
if (!Qa || !Qa.html) throw new Error("o manual não gerou conteúdo");
A.saidas.manual = { paginas: Qa.paginas, etapas: Qa.etapas, bytes: Qa.html.length };
var Ra = sa(Pa, Qa.html, ua() + "-manual-montagem.html");
i(Ra === "aba" ? "Manual aberto em outra aba (A3 paisagem): imprima ou salve em PDF." : "Manual baixado (.html).", "ok", 8000);
if (F() && A.aba === "documentos") { A.manterRolagem = true; N(); }
return true;
}).catch(function (Qa) { if (Pa) try { Pa.close(); } catch (Ra) {} i("Manual: " + Qa.message, "erro", 9000); return false; });
}
function xa() {
if (!v("gerar as pranchas")) return Promise.resolve(false);
if (ta()) return Promise.resolve(false);
j("Desenhando as pranchas…");
return pa("pranchas").then(function (Pa) {
if (!Pa || !Pa.ok || !Pa.folhas.length) throw new Error((Pa && Pa.avisos[0]) || "nada gerado");
A.pranchas = Pa; A.saidas.pranchas = Pa.folhas.length; A.aba = "documentos";
if (F()) { N(); var Qa = b.getElementById("mdc-pranchas"); if (Qa && Qa.scrollIntoView) Qa.scrollIntoView({ block: "start" }); }
i(Pa.folhas.length + " pranchas prontas: abra, baixe o SVG ou imprima em PDF.", "ok", 7000);
return true;
}).catch(function (Pa) { i("Pranchas: " + Pa.message, "erro", 9000); return false; });
}
function ya(Pa) { return '<!doctype html><meta charset="utf-8"><title>' + f((Pa.numero || "") + " " + (Pa.titulo || "")) + '</title><style>html,body{margin:0;background:white}svg{width:100vw;height:auto;display:block}</style>' + Pa.svg; }
function za(Pa) {
var Qa = A.pranchas && A.pranchas.folhas[Pa]; if (!Qa) return;
if (!v("abrir a prancha")) return;
var Ra = ra(Qa.titulo || "Prancha"); sa(Ra, ya(Qa), ua() + "-" + q(Qa.numero || "folha" + (Pa + 1)) + ".html");
}
function Aa() {
var Pa = A.pranchas; if (!Pa) return;
if (!v("imprimir as pranchas")) return;
var Qa = (Pa.folhas[0] || {}).formato || "A1";
var Ra = '<!doctype html><meta charset="utf-8"><title>Pranchas</title><style>@page{size:' + Qa + ' landscape;margin:0}html,body{margin:0;background:white}.pg{page-break-after:always;break-after:page}.pg:last-child{page-break-after:auto}svg{width:100%;height:auto;display:block}</style>' +
Pa.folhas.map(function (Ta) { return '<div class="pg">' + Ta.svg + "</div>"; }).join("") + "<script>setTimeout(function(){try{window.print()}catch(e){}},400)<\/script>";
var Sa = ra("Pranchas"); sa(Sa, Ra, ua() + "-pranchas-madeira.html");
}
function Ba() {
var Pa = A.pranchas; if (!Pa) return;
if (!a.BimBcf || !BimBcf.zipEscrever) { i("O gerador de .zip não carregou.", "erro"); return; }
if (!v("baixar as pranchas")) return;
var Qa = {}; Pa.folhas.forEach(function (Ra, Sa) { Qa[q((Ra.numero || "folha-" + (Sa + 1)) + " " + (Ra.titulo || "")).slice(0, 80) + ".svg"] = Ra.svg; });
u(ua() + "-pranchas-madeira.zip", BimBcf.zipEscrever(Qa), "application/zip");
}
function Ca(Pa) {
var Qa = A.pranchas, Ra = a.PranchasDxf, Sa = Qa && Qa.folhas[Pa];
if (!Sa) return;
if (!Ra) { i("O DXF das pranchas não carregou (js/pranchasdxf.js).", "erro"); return; }
if (!v("baixar o DXF da prancha")) return;
var Ta = null; try { Ta = Ra.dxfDaFolha(Sa); } catch (Ua) { i("DXF: " + Ua.message, "erro", 9000); return; }
if (u(ua() + "-" + Ra.nomeArquivo(Sa, Pa), Ta, "application/dxf") !== false) i("DXF da folha " + (Sa.numero || (Pa + 1)) + " baixado (R2000, mm de papel 1:1, layers do Padrão RA). O AutoCAD abre direto e salva em DWG.", "ok", 8000);
}
function Da() {
var Pa = A.pranchas, Qa = a.PranchasDxf;
if (!Pa) return;
if (!Qa || !a.BimBcf || !BimBcf.zipEscrever) { i("O DXF das pranchas (ou o gerador de .zip) não carregou.", "erro"); return; }
if (!v("baixar o DXF das pranchas")) return;
var Ra = null; try { Ra = Qa.arquivos(Pa); } catch (Sa) { i("DXF: " + Sa.message, "erro", 9000); return; }
if (!Ra || !Ra.nomes.length) { i("DXF: " + ((Ra && Ra.avisos[0]) || "nada gerado") + ".", "erro", 9000); return; }
if (u(ua() + "-pranchas-madeira-dxf.zip", BimBcf.zipEscrever(Ra.arquivos), "application/zip") !== false)
i(Ra.nomes.length + " DXF (R2000, mm de papel 1:1, layers do Padrão RA com a pena de cada uma, textos e cotas como entidades, carimbo RA)." + (Ra.avisos.length ? " " + Ra.avisos.length + " aviso(s): " + Ra.avisos[0] : "") + " O AutoCAD abre direto e salva em DWG.", "ok", 9000);
}
function Ea(Pa) { var Qa = new Uint8Array(Pa.length); for (var Ra = 0; Ra < Pa.length; Ra++) Qa[Ra] = Pa.charCodeAt(Ra) & 255; return Qa; }
function Fa() {
if (!v("exportar para o CYPE 3D")) return Promise.resolve(false);
if (ta()) return Promise.resolve(false);
if (!a.BimBcf || !BimBcf.zipEscrever) { i("O gerador de .zip não carregou.", "erro"); return Promise.resolve(false); }
return pa("cype").then(function (Pa) {
var Qa = {}, Ra = Object.keys(Pa.arquivos || {});
if (!Ra.length) throw new Error("o exportador não devolveu arquivos");
Ra.forEach(function (Sa) { var Ta = Pa.arquivos[Sa]; Qa[Sa] = Ta.latin1 ? Ea(Ta.texto) : Ta.texto; });
u(ua() + "-cype3d-madeira.zip", BimBcf.zipEscrever(Qa), "application/zip");
A.saidas.cype = Ra;
i("Pacote para o CYPE 3D baixado: " + Ra.length + " arquivos — siga o ROTEIRO_CYPE.md dentro do .zip.", "ok", 9000);
if (F() && A.aba === "documentos") { A.manterRolagem = true; N(); }
return true;
}).catch(function (Pa) { i("CYPE 3D: " + Pa.message, "erro", 9000); return false; });
}
function Ga(Pa) {
if (a.ExcelJS) { Pa(a.ExcelJS); return; }
if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(function () { Pa(a.ExcelJS); });
else i("O gerador de Excel não carregou.", "erro");
}
function Ha() {
if (!v("baixar a lista de compra")) return Promise.resolve(false);
var Pa = A.resumo; if (ta()) return Promise.resolve(false);
if (!Pa.compra) { i("Este cálculo não tem lista de compra (sem catálogo de madeira serrada).", "aviso"); return Promise.resolve(false); }
return new Promise(function (Qa) {
Ga(function (Ra) {
if (!Ra) { Qa(false); return; }
var Sa = new Ra.Workbook(), Ta = D();
Sa.creator = "OrçaPRO"; Sa.created = new Date();
var Ua = Sa.addWorksheet("Compra", { views: [{ state: "frozen", ySplit: 4 }] });
Ua.getCell("A1").value = "Lista de compra — estrutura de madeira" + (Ta.obra ? " — " + Ta.obra : ""); Ua.getCell("A1").font = { bold: true, size: 14 };
Ua.getCell("A2").value = "Gerada pelo OrçaPRO em " + p() + (Pa.compra.catalogoFonte ? " · catálogo: " + Pa.compra.catalogoFonte : "") + " · conferir medidas brutas com o fornecedor";
var Va = ["Espécie", "Seção", "Peças", "Comprimento útil (m)", "Volume (m³)", "Fornecedor", "Produto", "Barras a comprar", "Comprado (m)", "Aproveitamento", "Pendência"];
Ua.getRow(4).values = Va; Ua.getRow(4).font = { bold: true };
Ua.getRow(4).eachCell(function (Za) { Za.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE8EEF5" } }; Za.border = { bottom: { style: "thin" } }; });
Pa.compra.grupos.forEach(function (Za) {
var _a = Za.porComprimento ? Object.keys(Za.porComprimento).map(function (ab) { return Za.porComprimento[ab] + " × " + String(ab).replace(".", ",") + " m"; }).join(" + ") : "";
var $a = Ua.addRow([Za.especieNome, Za.secao, Za.n, Za.util_m, Za.volume_m3, Za.fornecedor || "", Za.produto || "", _a, Za.comprado_m == null ? null : Za.comprado_m, Za.aproveitamento == null ? null : Za.aproveitamento, Za.pendencia || ""]);
$a.getCell(4).numFmt = "#,##0.0"; $a.getCell(5).numFmt = "#,##0.000"; $a.getCell(9).numFmt = "#,##0.0"; $a.getCell(10).numFmt = "0%";
});
var Wa = Ua.addRow(["Total", "", Pa.compra.grupos.reduce(function (Za, _a) { return Za + _a.n; }, 0), Pa.compra.grupos.reduce(function (Za, _a) { return Za + (_a.util_m || 0); }, 0), Pa.compra.grupos.reduce(function (Za, _a) { return Za + (_a.volume_m3 || 0); }, 0)]);
Wa.font = { bold: true }; Wa.getCell(4).numFmt = "#,##0.0"; Wa.getCell(5).numFmt = "#,##0.000";
[16, 12, 8, 14, 12, 14, 34, 26, 13, 13, 60].forEach(function (Za, _a) { Ua.getColumn(_a + 1).width = Za; });
var Xa = Sa.addWorksheet("Por espécie");
Xa.addRow(["Espécie", "Peças", "Volume (m³)"]).font = { bold: true };
Pa.porEspecie.forEach(function (Za) { var _a = Xa.addRow([Za.nome, Za.n, Za.volume_m3]); _a.getCell(3).numFmt = "#,##0.000"; });
[24, 10, 14].forEach(function (Za, _a) { Xa.getColumn(_a + 1).width = Za; });
if (Pa.compra.pendencias.length) { var Ya = Sa.addWorksheet("Pendências"); Ya.addRow(["Pendência de compra"]).font = { bold: true }; Pa.compra.pendencias.forEach(function (Za) { Ya.addRow([Za]); }); Ya.getColumn(1).width = 120; }
Sa.xlsx.writeBuffer().then(function (Za) {
u(ua() + "-compra-madeira.xlsx", Za, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
A.saidas.compra = true; i("Lista de compra baixada (.xlsx): " + Pa.compra.grupos.length + " itens.", "ok", 7000);
if (F() && A.aba === "documentos") { A.manterRolagem = true; N(); }
Qa(true);
}, function (Za) { i("Lista de compra: " + Za.message, "erro", 9000); Qa(false); });
});
});
}
function Ia(Pa) {
Pa.addEventListener("click", function (Qa) {
var Ra = Qa.target && Qa.target.closest ? Qa.target.closest("[data-mdc-acao]") : null;
if (!Ra || !Pa.contains(Ra) || Ra.disabled) return;
var Sa = Ra.getAttribute("data-mdc-acao"), Ta = Ra.getAttribute("data-mdc-v");
if (Sa === "fechar") H();
else if (Sa === "aba") { A.aba = Ta; N(); }
else if (Sa === "exemplo") V();
else if (Sa === "arquivos") { var Ua = Pa.querySelector("[data-mdc='arquivo']"); if (!Ua) { A.aba = "dados"; N(); Ua = Pa.querySelector("[data-mdc='arquivo']"); } if (Ua) { Ua.value = ""; Ua.click(); } }
else if (Sa === "limpar") { A.pacote = null; A.msgs = []; A.resumo = null; A.pranchas = null; A.saidas = {}; N(); }
else if (Sa === "baixar-pacote") W();
else if (Sa === "restaurar") { A.prem = c().premissasPadrao(); t(); if (A.resumo) A.desatualizado = true; A.aba = "premissas"; N(); i("Premissas de volta ao padrão (especificação do cliente e decisões do RT).", "ok"); }
else if (Sa === "calcular") Z();
else if (Sa === "cancelar") ca();
else if (Sa === "memorial") va();
else if (Sa === "pranchas") xa();
else if (Sa === "manual") wa();
else if (Sa === "cype") Fa();
else if (Sa === "compra") Ha();
else if (Sa === "pranchas-zip") Ba();
else if (Sa === "pranchas-dxf") Da();
else if (Sa === "folha-dxf") Ca(+Ta);
else if (Sa === "pranchas-imprimir") Aa();
else if (Sa === "folha-abrir") za(+Ta);
else if (Sa === "folha-svg") { var Va = A.pranchas && A.pranchas.folhas[+Ta]; if (Va && v("baixar a prancha")) u(ua() + "-" + q(Va.numero || "folha") + ".svg", Va.svg, "image/svg+xml"); }
});
Pa.addEventListener("change", function (Qa) {
var Ra = Qa.target; if (!Ra) return;
if (Ra.getAttribute("data-mdc") === "arquivo") { U(Ra.files); return; }
var Sa = Ra.getAttribute("data-mdc-campo"); if (!Sa) return;
Y(Sa, Ra.value, Ra);
if (/^(esp|cls|dec)\./.test(Sa) && Ra.tagName !== "INPUT") { A.manterRolagem = true; N(); }
});
Pa.addEventListener("keydown", function (Qa) {
if (Qa.key === "Escape" && !b.querySelector(".modal-bg, .mod-mais-menu:not([hidden])")) { Qa.stopPropagation(); H(); }
});
Pa.addEventListener("dragover", function (Qa) { Qa.preventDefault(); });
Pa.addEventListener("drop", function (Qa) { Qa.preventDefault(); if (Qa.dataTransfer && Qa.dataTransfer.files && Qa.dataTransfer.files.length) U(Qa.dataTransfer.files); });
}
function Ja() { var Pa = a.BimPrevia; if (!Pa || !Pa.modelador || !Pa.modelador()) return false; if (Pa.disciplina) { try { return Pa.disciplina("marcenaria") !== false; } catch (Qa) { return true; } } return true; }
var Ka = [
{ id: "mad-calc-abrir", rotulo: "Estrutura de\nmadeira", icone: "estrutura", grande: true, dica: "Cálculo da estrutura de madeira pela NBR 7190-1:2022: carregue o pacote da obra (ou o exemplo), confira as premissas e calcule — piso seco, pilares, coberturas, paredes, ligações, reações e compra." },
{ id: "mad-calc-exemplo", rotulo: "Abrir\nexemplo", icone: "camadas", grande: true, dica: "Abre o exemplo pronto: um quiosque de madeira real anonimizado (907 peças, piso seco, wood frame e duas coberturas). Só este botão carrega o exemplo." },
{ id: "mad-calc-calcular", rotulo: "Calcular", icone: "raio", grande: true, dica: "Calcula a madeira do modelo aberto: o telhado selecionado ou, sem seleção, todos os telhados do modelo. Sem telhado, avisa — não carrega o exemplo." },
{ id: "mad-calc-resultados", rotulo: "Resultados", icone: "grafico", grande: true, dica: "Resumo por função (η, o que governa, a combinação), reprovações e impedimentos, α_cr, reações para a fundação e compra." },
{ id: "mad-calc-memorial", rotulo: "Memorial", icone: "relatorio", dica: "Memorial de cálculo da madeira (abre para imprimir ou salvar em PDF)." },
{ id: "mad-calc-pranchas", rotulo: "Pranchas", icone: "prancha", dica: "Pranchas A1 do projeto executivo no padrão da casa." },
{ id: "mad-calc-manual", rotulo: "Manual de\nmontagem", icone: "livro", dica: "Manual de montagem: uma etapa por página, para a equipe de obra." },
{ id: "mad-calc-cype", rotulo: "Para o CYPE 3D", icone: "exportar", dica: "Pacote para o CYPE 3D: geometria, séries, liberações, cargas e o roteiro (.zip)." },
{ id: "mad-calc-compra", rotulo: "Lista de\ncompra", icone: "planilha", dica: "Madeira por espécie e seção com as barras comerciais (.xlsx)." }
];
function La() { var Pa = a.MadCoberturaUI; if (Pa && Pa.calcularModelo) return Pa.calcularModelo({ origem: "marcenaria" }); i("Nenhum telhado ou estrutura de madeira no modelo aberto. Desenhe o telhado (Cobertura › Cobertura) ou use 'Abrir exemplo'.", "aviso", 8000); return { ok: false, motivo: "sem-modelo" }; }
function Ma(Pa) {
var Qa = a.BimRibbon;
if (!Ja() || !Qa || !Pa || !c()) return false;
Qa.acrescentar("marcenaria", "Carpintaria & Marcenaria", "Cálculo estrutural", Ka);
var Ra = Ka.map(function (Ta) { return Ta.id; });
if (a.BimDisciplinas && typeof a.BimDisciplinas.declarar === "function") { try { a.BimDisciplinas.declarar(Ra, "marcenaria"); } catch (Ta) {} }
Ra.forEach(function (Ta) { if (Qa._EXCLUSIVOS && Qa._EXCLUSIVOS.indexOf(Ta) < 0) Qa._EXCLUSIVOS.push(Ta); });
var Sa = {
"mad-calc-abrir": function () { Oa.abrir(); }, "mad-calc-exemplo": function () { Oa.exemplo(); }, "mad-calc-calcular": function () { La(); },
"mad-calc-resultados": function () { Oa.resultados(); }, "mad-calc-memorial": function () { Oa.memorial(); }, "mad-calc-pranchas": function () { Oa.pranchas(); },
"mad-calc-manual": function () { Oa.manual(); }, "mad-calc-cype": function () { Oa.cype(); }, "mad-calc-compra": function () { Oa.compra(); }
};
Object.keys(Sa).forEach(function (Ta) { Pa[Ta] = function () { try { Sa[Ta](); } catch (Ua) { i("Estrutura de madeira: " + (Ua && Ua.message ? Ua.message : Ua), "erro", 8000); } return true; }; });
setTimeout(function () { try { var Ta = a.BimShell; if (Ta && Ta._raiz && typeof Ta._sincAbas === "function") Ta._sincAbas(); } catch (Ua) {} }, 0);
return true;
}
function Na(Pa) { G(); if (Pa) A.aba = Pa; N(); return true; }
var Oa = {
COMANDOS: Ka, registrar: Ma,
abrir: function () { return Na(null); },
exemplo: function () { G(); return V(); },
calcular: function () { if (!v("calcular a estrutura")) return false; G(); return Z(); },
calcularModelo: La,
licenca: function (Pa) { return v(Pa || "usar a função"); },
resultados: function () { return Na(A.resumo ? "resultado" : (A.pacote ? "dados" : "dados")); },
premissas: function () { return Na("premissas"); },
documentos: function () { return Na("documentos"); },
memorial: function () { if (!v("gerar o memorial")) return Promise.resolve(false); G(); if (!A.resumo) { Na("documentos"); } return va(); },
pranchas: function () { if (!v("gerar as pranchas")) return Promise.resolve(false); G(); if (!A.resumo) { Na("documentos"); } return xa(); },
manual: function () { if (!v("gerar o manual de montagem")) return Promise.resolve(false); G(); if (!A.resumo) { Na("documentos"); } return wa(); },
cype: function () { if (!v("exportar para o CYPE 3D")) return Promise.resolve(false); G(); if (!A.resumo) { Na("documentos"); } return Fa(); },
compra: function () { if (!v("baixar a lista de compra")) return Promise.resolve(false); G(); if (!A.resumo) { Na("documentos"); } return Ha(); },
fechar: H,
lerArquivos: U,
estado: function () {
var Pa = c(), Qa = A.pacote && Pa ? Pa.conferir(A.pacote) : null;
return { aberta: !!F(), aba: A.aba, pacote: Qa ? { ok: Qa.ok, pecas: Qa.pecas, arquivos: Qa.tem.length, falta: Qa.falta.map(function (Ra) { return Ra.id; }) } : null,
calculando: !!(A.calc && A.calc.rodando), etapa: A.calc ? A.calc.etapa : null, modoCalculo: A.modoCalc, erro: A.erro,
resumo: A.resumo ? { ok: A.resumo.ok, funcoes: A.resumo.funcoes.length, reprovacoes: A.resumo.reprovacoes.length, alphaCr: A.resumo.alphaCr, impedimentos: A.resumo.impedimentos.length, pendencias: (A.resumo.pendencias || []).length, reacoes: A.resumo.reacoes.length } : null,
saidas: JSON.parse(JSON.stringify(A.saidas)), baixados: A.baixados.slice() };
},
resumo: function () { return A.resumo; },
premissasAtuais: function () { return A.prem; }
};
a.MadCalcUI = Oa;
if (typeof module !== "undefined" && module.exports) module.exports = Oa;
})(typeof window !== "undefined" ? window : this);
