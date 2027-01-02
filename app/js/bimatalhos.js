/*RA:56d007a4a6e88026531667b4669a4594:41b999091fc7dece1488b6fdcfd4557c*/
(function (a) {
"use strict";
function b(w, x) {
if (a && a[w]) return a[w];
if (typeof require === "function") { try { return require(x); } catch (y) {} }
return null;
}
function c(w) { return String(w == null ? "" : w).replace(/[&<>"']/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[x]; }); }
function d(w, x, y) { try { if (a.UI && a.UI.toast) a.UI.toast(w, x || "info", y || 6000); } catch (z) {} }
var e = {
enquadrar: "Enquadra a seleção (sem seleção, enquadra tudo)",
ocultar: "Oculta a seleção",
isolar: "Isola a seleção",
caixaCorte: "Caixa de corte",
trena: "Medir (trena)",
passeioAuto: "Passeio automático pelas vistas salvas (de novo para parar)",
vistaTopo: "Vista de topo",
vistaFrente: "Vista de frente",
vistaLateral: "Vista lateral direita",
vistaTras: "Vista de trás",
vistaEsquerda: "Vista lateral esquerda",
vistaIso: "Vista isométrica",
selecionar: "Seleciona o que está na mira do centro",
voltar: "Limpa a seleção / volta",
abaAnterior: "Ponto de vista anterior",
abaProxima: "Próximo ponto de vista",
alternarModo: "Alterna modelo ⇄ passeio"
};
var f = { parede: "Parede", "corresp-tipo": "Corresponder tipo", elevar: "Elevar a seleção (subir/descer, levar a um nível, alinhar ao topo do pilar)",
"ctx-sel-trecho": "Selecionar o trecho do tubo (até a próxima ramificação, caixa, aparelho ou registro)", "ctx-sel-sistema": "Selecionar o sistema inteiro do tubo (AF-1, ES-2…)",
"ctx-ajustar-caixa": "Ajustar a caixa ao tubo (a caixa desce pelo prolongador até a boca ficar na cota do tubo)",
"ctx-ed-dividir": "Dividir o tubo selecionado em dois, sem luva", "ctx-ed-unir": "Unir dois tubos em linha num só",
"ctx-ed-estender": "Estender a ponta solta do 1º tubo até o eixo do 2º (tê ou junção)", "ctx-ed-desvio": "Desvio de 45° no tubo deitado (lateral, por cima ou por baixo)",
"ctx-ed-alinhar": "Alinhar a cota dos tubos de água à do último selecionado", "ctx-ed-unirconexao": "Unir o tubo à conexão (caixa, ralo, conexão ou aparelho): o elemento fica estático e o tubo vem até o ponto de ligação mantendo a inclinação", "ctx-ed-inspecao": "Ponto de inspeção (tê de inspeção) no tubo de esgoto" };
var g = { 0: "A", 1: "B", 2: "X", 3: "Y", 4: "LB", 5: "RB", 8: "BACK", 9: "START", 10: "L3 (aperta o direcional esquerdo)", 11: "R3 (aperta o direcional direito)",
12: "Cruz ↑", 13: "Cruz ↓", 14: "Cruz ←", 15: "Cruz →" };
function h(w) { return e[w] || w; }
function i(w) {
var x = a.BimRibbon; if (!x || !x.comando) return "";
try { var y = x.comando(w); return y && y.rotulo ? String(y.rotulo).replace(/\/\s*\n\s*/g, "/").replace(/\s*\n\s*/g, " ") : ""; } catch (z) { return ""; }
}
function j(w) { return String(w).length === 1 ? String(w).toUpperCase() : String(w); }
function k(w) {
if (w && w.hidro != null) return !!w.hidro;
try { return !!(a.BimPrevia && a.BimPrevia.hidro && a.BimPrevia.hidro()); } catch (x) { return false; }
}
function l(w) {
var x = b("BimMouse", "./bimmouse.js"), y = b("BimControle", "./bimcontrole.js"), z = b("BimPrecisao", "./bimprecisao.js");
var A = [];
var B = [];
if (x && x.TECLAS) Object.keys(x.TECLAS).sort(function (J, K) { var L = /^\d$/.test(J), M = /^\d$/.test(K); return L !== M ? (L ? 1 : -1) : (J < K ? -1 : J > K ? 1 : 0); })
.forEach(function (J) { B.push([j(J), h(x.TECLAS[J])]); });
B.push(["G", "Grade do chão (liga/desliga)"]);
B.push(["O", "Abrir portas (liga/desliga o modo: o clique numa porta, portão, gaveta ou pele de vidro abre e fecha; Alt+clique faz o mesmo sem ligar; no passeio e na apresentação vale sozinho)"]);
B.push(["Alt+clique numa peça", "Conta-gotas: arma a ferramenta da peça com o tipo e as opções dela (parede, piso, pilar, viga, porta, janela, componente). Na folha que abre, o Alt+clique continua abrindo a porta"]);
B.push(["Ctrl+Alt+clique numa peça", "Conta-gotas: passa para a peça clicada o tipo captado (um Ctrl+Z volta)"]);
B.push(["Ctrl+Z / Ctrl+Y", "Desfazer / refazer (Ctrl+Shift+Z também refaz)"]);
B.push(["Enter", "Repete o último comando"]);
B.push(["Esc", "Cancela a ferramenta ou limpa a seleção (no modo foco, sai do foco primeiro)"]);
B.push(["Delete", "Apaga o que está selecionado, de qualquer tipo (um Ctrl+Z desfaz tudo; a peça do IFC importado fica oculta e marcada como removida, o arquivo não muda)"]);
B.push(["← → ↑ ↓", "Move o que está selecionado (qualquer peça): ~5 px da tela por toque, então mais zoom = passo menor; Ctrl = ajuste fino (~1 px, mínimo 1 mm); Shift = 10 vezes. No 3D anda pelo eixo mais próximo da câmera; PageUp / PageDown sobem e descem. Porta e janela andam só na parede. Toques seguidos viram um Ctrl+Z"]);
var C = k(w) ? b("HidTrava", "./hidtrava.js") : null;
if (C && C.linhasAtalhos) C.linhasAtalhos().forEach(function (J) { B.push(J); });
B.push(["Alt+1 … Alt+4", "Reforma (modelo com fases): Antes · Obra · Depois · Comparar (a régua antes × depois)"]);
B.push(["?", "Abre esta tela de atalhos"]);
A.push({ id: "teclado", titulo: "Teclado no BIM", cab: ["Tecla", "O que faz"], linhas: B,
nota: "As teclas de uma letra não funcionam com o cursor dentro de um campo de texto nem com um diálogo aberto." });
var D = {};
if (z && z.FITA) Object.keys(z.FITA).forEach(function (J) { (z.FITA[J] || []).forEach(function (K) { if (K && K.sub && !D[K.sub]) D[K.sub] = String(K.rotulo || "").replace(/\s*\n\s*/g, " "); }); });
var E = [];
if (z && z.ATALHOS) Object.keys(z.ATALHOS).forEach(function (J) { var K = z.ATALHOS[J]; E.push([J, D[K] || f[K] || i(K) || K]); });
if (z && z.ATALHOS_CMD) Object.keys(z.ATALHOS_CMD).forEach(function (J) { var K = z.ATALHOS_CMD[J]; E.push([J, f[K] || D[K] || i(K) || K]); });
if (E.length) A.push({ id: "duas-letras", titulo: "Atalhos de duas letras", cab: ["Teclas", "Comando"], linhas: E,
nota: "Digite as duas letras em seguida (até 1,2 s entre elas). Valem no modo de edição; EL vale também fora dele." });
var F = k(w) ? b("BimInstTipos", "./biminsttipos.js") : null;
if (F && F.secaoAtalhos) A.push(F.secaoAtalhos());
A.push({ id: "mouse", titulo: "Mouse no BIM", cab: ["Ação", "O que faz"], linhas: [
["Shift + botão do meio", "Gira em volta do ponto sob o cursor"],
["Botão do meio / direito", "Desloca a vista"],
["Roda", "Aproxima/afasta na direção do cursor, sem travar perto da peça"],
["Botões laterais do mouse", h("abaAnterior") + " / " + h("abaProxima").toLowerCase()],
["Duplo clique no vazio", "Enquadra tudo"],
["Clique esquerdo", "Seleciona"],
["Ctrl + clique", "Soma a peça à seleção (ou tira, se já estava)"],
["Arrastar a peça (3D)", "Anda SEMPRE num eixo só: nos primeiros ~8 px o sistema escolhe o que mais se alinha com o mouse (lado X vermelho, frente/trás Z azul, sobe/desce Y verde) e trava até soltar. Uma linha colorida e a distância mostram o eixo. Shift (apertar) troca de eixo. O snap vale; porta e janela só correm na parede. Tubo com registro: pergunta se o registro vai junto."],
["Ctrl + arrastar a peça", "Copia: a cópia acompanha o mouse e a original fica (snap e distância digitada valem como no Mover; Esc cancela; um Ctrl+Z desfaz). Vale para parede, laje, pilar, viga, família, porta e janela; tubo e peça do telhado não se copiam arrastando (decisão: a peça do telhado vem da cobertura e o tubo solto quebraria as ligações)"]
] });
var G = b("BimMouseNav", "./bimmousenav.js");
var x = b("BimMostrar", "./bimmostrar.js");
if (G && G.GESTOS && x) {
B.push(["N", "Navegar só com o mouse (liga/desliga o modo de apresentação)"]);
A.push({ id: "so-mouse", titulo: "Navegar só com o mouse (tecla N)", cab: ["Botão", "Mão", "O que faz"], linhas: G.GESTOS.map(function (J) { return [J.botao, J.mao, J.faz + ". " + J.det]; }),
nota: "Com o modo ligado, segure uma tecla: " + x.COMANDOS.map(function (J) { return J.tecla + " = " + J.faz.toLowerCase(); }).join("; ") + ". Um toque rápido deixa ligado até o próximo toque. O mouse comum não sente quando gira no próprio lugar: o giro é desenhar um círculo na mesa com o botão apertado." });
}
var H = [["Direcional esquerdo", "Desloca a vista · no passeio: anda"], ["Direcional direito", "Gira o modelo · no passeio: olha em volta"],
["LT / RT", "Zoom (de leve devagar, com força rápido) · no passeio: desce / sobe"]];
if (y && y.MAPA) Object.keys(y.MAPA).map(Number).sort(function (J, K) { return J - K; }).forEach(function (J) { H.push([g[J] || "botão " + J, h(y.MAPA[J])]); });
A.push({ id: "controle", titulo: "Controle de Xbox 360 com fio", cab: ["Botão", "O que faz"], linhas: H,
nota: "Ligue no USB, abra o BIM e aperte qualquer botão (o navegador só vê o controle depois do primeiro botão). A velocidade fica no canto de baixo: “Controle · velocidade − 1× +” (0,25× a 4×)." });
A.push({ id: "botoes", titulo: "Botões novos nas telas", cab: ["Onde", "Botão", "O que faz"], linhas: [
["Calcular a estrutura desenhada", "Abrir em outra janela", "Leva o cálculo para o 2º monitor; os botões de lá agem no 3D principal; lembra o lugar"],
["Configuração das ligações", "Abrir em outra janela", "A configuração da obra no 2º monitor; Salvar, Voltar ao padrão e Fechar valem nas duas janelas"],
["Erro de mecanismo", "Resolver", "Testa as soluções e propõe a do lugar do problema; aplica só com clique, com Desfazer"],
["Avisos de problema", "Corrigir: … · Mostrar no 3D", "Corrige o problema (ou leva ao campo certo) e mostra a peça no 3D"],
["Ligações", "Ligar todos os nós", "Liga de uma vez as peças selecionadas; o que fica de fora diz o motivo"],
["Metálica", "Lançar vigas entre pilares", "Vigas de pilar a pilar em X, Y ou nos dois, na face certa, com emendas a cada 12 m"],
["Metálica", "Catálogo BR · Catálogo industrial", "Perfis, parafusos, chumbadores, chapas, telhas, aços e pintura, com a fonte"],
["Criar peça (pilar, viga…)", "Campo Perfil", "Digite série ou fabricante (W200, Ue 150, tubo, Gerdau); ao lado da lista, o desenho cotado da seção sob o mouse ou as setas"],
["Barra da vista (modelo com fases)", "Antes · Obra · Depois · Comparar · Apresentar", "O ambiente como era e como fica (a Obra põe o que sai em vermelho e o que entra em verde; Comparar é a régua antes × depois, arrastável); Apresentar abre a animação da reforma para o cliente, com exportação de vídeo"],
["Exibir › Navegar", "Atalhos", "Esta tela (também pela tecla ?)"]
] });
var I = k(w) ? b("BimFita", "./bimfita.js") : null;
if (I && I.EM_DESENVOLVIMENTO && I.EM_DESENVOLVIMENTO.length) A.push({ id: "em-desenvolvimento", titulo: "Em desenvolvimento", cab: ["Ainda sem botão", "Hoje, faça assim"],
linhas: I.EM_DESENVOLVIMENTO.map(function (J) { return [J.nome, J.hoje]; }),
nota: "Estes ainda não estão na fita: entram quando estiverem prontos. Nenhum botão da fita fica sem função." });
return A;
}
var m = ".bat{font-size:13px;line-height:1.4;color:var(--texto,#1d2733)}.bat h3{margin:14px 0 6px;font-size:14px}.bat h3:first-child{margin-top:0}" +
".bat table{width:100%;border-collapse:collapse;margin:0 0 4px}.bat th{text-align:left;font-weight:600;color:var(--texto-fraco,#5b6573);border-bottom:1px solid var(--linha,#d9dee5);padding:3px 8px}" +
".bat td{border-top:1px solid var(--linha,#e5e9ee);padding:4px 8px;vertical-align:top}.bat td:first-child{white-space:nowrap;width:1%}" +
".bat kbd{display:inline-block;min-width:1.4em;padding:0 5px;border:1px solid var(--linha,#c8ced6);border-bottom-width:2px;border-radius:4px;background:var(--surface-2,#f4f6f8);font:600 12px/1.6 ui-monospace,Consolas,monospace;text-align:center}" +
".bat .bat-nota{font-size:12px;color:var(--texto-fraco,#5b6573);margin:2px 0 0}.bat-grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:4px 22px}";
function n(w) { return String(w).split(/(\s*\/\s*|\s*·\s*|\s+\+\s+|\+)/).map(function (x) { return /^\s*[\/·+]\s*$|^\s*\+\s*$/.test(x) ? c(x) : (x ? "<kbd>" + c(x) + "</kbd>" : ""); }).join(""); }
function o(w) {
var x = w.id === "teclado" || w.id === "duas-letras" || w.id === "inst";
return '<section data-bat="' + c(w.id) + '"><h3>' + c(w.titulo) + "</h3><table><thead><tr>" + w.cab.map(function (y) { return "<th>" + c(y) + "</th>"; }).join("") + "</tr></thead><tbody>" +
w.linhas.map(function (y) { return "<tr>" + y.map(function (z, A) { return "<td>" + (A === 0 && x ? n(z) : c(z)) + "</td>"; }).join("") + "</tr>"; }).join("") +
"</tbody></table>" + (w.nota ? '<p class="bat-nota">' + c(w.nota) + "</p>" : "") + "</section>";
}
function p(w) {
w = w || {};
var x = l(), y = x.filter(function (E) { return E.id === "botoes"; }), z = x.filter(function (E) { return E.id !== "botoes"; });
var A = '<div class="bat" data-bat="raiz"><div class="bat-grade">' + z.map(o).join("") + "</div>" + y.map(o).join("") + "</div>";
if (!w.imprimir) return "<style>" + m + "</style>" + A;
var B = a.CONFIG && a.CONFIG.versao ? String(a.CONFIG.versao) : "", C = new Date(), D = ("0" + C.getDate()).slice(-2) + "/" + ("0" + (C.getMonth() + 1)).slice(-2) + "/" + C.getFullYear();
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>NativBIM — Atalhos e comandos</title><style>' + m +
"body{margin:18mm 14mm;font-family:Segoe UI,Arial,sans-serif;color:#1d2733}h1{font-size:18px;margin:0 0 2px}.sub{font-size:12px;color:#5b6573;margin:0 0 12px}" +
"@page{size:A4;margin:0}@media print{body{margin:12mm 10mm}section{break-inside:avoid}}</style></head><body><h1>NativBIM — Atalhos e comandos</h1>" +
'<p class="sub">RA Engenharia · gerado em ' + c(D) + (B ? " · versão " + c(B) : "") + "</p>" + A + "</body></html>";
}
function q() {
var w = null; try { w = a.open("", "_blank"); } catch (x) {}
if (!w || !w.document) { d("O navegador bloqueou a janela do PDF. Libere pop-ups para o OrçaPRO e tente de novo.", "aviso", 8000); return false; }
w.document.open(); w.document.write(p({ imprimir: true })); w.document.close();
try { w.focus(); setTimeout(function () { try { w.print(); } catch (x) {} }, 300); } catch (x) {}
d("Atalhos abertos em outra aba: escolha “Salvar como PDF” na impressão.", "ok", 7000);
return true;
}
function r() {
if (!a.UI || !a.UI.modal) return false;
var w = a.UI.modal("Atalhos do BIM", p(), [
{ texto: "Baixar PDF", classe: "primary", onClick: function () { q(); } }].concat(k() && a.BimInstTipos && a.BimInstTipos.abrirAtalhos ? [
{ texto: "Editar atalhos de instalações", classe: "ghost", onClick: function () { a.BimInstTipos.abrirAtalhos(); } }] : []).concat([
{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }]));
try { var x = w && w.querySelector ? w.querySelector(".modal") : null; if (x) x.classList.add("largo"); } catch (y) {}
return true;
}
function s(w) { return !!w && (/^(INPUT|TEXTAREA|SELECT)$/.test(w.tagName || "") || !!w.isContentEditable); }
function t(w, x) {
w = w || (typeof window !== "undefined" ? window : null); x = x || (typeof document !== "undefined" ? document : null);
if (!w || !x) return function () {};
if (w.__bimAtalhosDispor) { try { w.__bimAtalhosDispor(); } catch (B) {} }
function y() { var B = x.querySelector(".bim-revit"); return !!(B && B.isConnected && B.getClientRects().length); }
function z(B) {
if (B.key !== "?" || B.ctrlKey || B.altKey || B.metaKey || B.repeat) return;
if (s(B.target) || s(x.activeElement) || x.getElementById("modal-bg") || !y()) return;
B.preventDefault(); B.stopPropagation(); r();
}
w.addEventListener("keydown", z, true);
var A = function () { w.removeEventListener("keydown", z, true); if (w.__bimAtalhosDispor === A) w.__bimAtalhosDispor = null; };
w.__bimAtalhosDispor = A;
return A;
}
function u() {
var w = b("BimMouse", "./bimmouse.js"), x = b("BimControle", "./bimcontrole.js"), y = b("BimPrecisao", "./bimprecisao.js"), z = [], A = {};
if (w && w.TECLAS) Object.keys(w.TECLAS).forEach(function (B) { if (!e[w.TECLAS[B]]) z.push("tecla " + B + " → " + w.TECLAS[B]); });
if (x && x.MAPA) Object.keys(x.MAPA).forEach(function (B) { if (!e[x.MAPA[B]]) z.push("botão " + B + " → " + x.MAPA[B]); if (!g[B]) z.push("botão " + B + " sem nome"); });
if (y && y.FITA) Object.keys(y.FITA).forEach(function (B) { (y.FITA[B] || []).forEach(function (C) { if (C && C.sub) A[C.sub] = 1; }); });
if (y && y.ATALHOS) Object.keys(y.ATALHOS).forEach(function (B) { var C = y.ATALHOS[B]; if (!A[C] && !f[C] && !i(C)) z.push(B + " → " + C); });
if (y && y.ATALHOS_CMD) Object.keys(y.ATALHOS_CMD).forEach(function (B) { var C = y.ATALHOS_CMD[B]; if (!f[C] && !A[C] && !i(C)) z.push(B + " → " + C); });
return z;
}
var v = {
ROTULO: e, ROTULO_CMD: f, BOTAO: g,
secoes: l, semRotulo: u, html: p, abrir: r, baixarPdf: q, instalar: t,
registrar: function (w) { w["atalhos"] = function () { r(); return true; }; return true; }
};
a.BimAtalhos = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
if (typeof window !== "undefined" && typeof document !== "undefined") { try { t(window, document); } catch (w) {} }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
