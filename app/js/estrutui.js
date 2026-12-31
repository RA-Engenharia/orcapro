/*RA:7465da4b44f9f4dd278e789f70866838:51b499c58fc7631911a3d9000483e8e7*/
(function (a) {
"use strict";
function b(I) { return I == null ? "" : String(I); }
function c(I) { return Array.isArray(I) ? I : []; }
function d(I) {
return b(I).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function e(I, J) {
if (I == null || I === "" || !isFinite(+I)) return "—";
var K = +I, L = J == null ? 2 : J;
var M = Math.abs(K).toFixed(L), N = M.split("."), O = N[0], P = N[1] || "";
O = O.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (K < 0 ? "-" : "") + O + (L ? "," + P : "");
}
function f(I) { return "ø" + (I % 1 ? e(I, 1) : e(I, 0)); }
function g(I, J) { return (typeof a.Icones !== "undefined" && a.Icones.get) ? a.Icones.get(I, J || 14) : ""; }
function h(I) { return b(I).toUpperCase().replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
function i(I, J, K) {
K = K || {};
var L = (K.aba === "etapa" || K.aba === "montagem") ? K.aba : "disc", M = K.marcados || {};
var N = L === "etapa" ? c(J) : (L === "montagem" ? c(K.montagens) : c(I));
var O = {}; c(I).forEach(function (W) { O[W.id] = W.n; });
var P = c(K.atalhos).filter(function (W) { return O[W.id] > 0; });
var Q = '<div class="edisc">';
var R = c(K.vistas);
if (R.length) {
Q += '<div class="edisc-vistas" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px">' +
'<span class="muted" style="font-size:12px;width:100%">Vistas prontas</span>' +
R.map(function (W) {
return '<button type="button" class="btn sm' + (K.vistaAtiva === W.id ? " primary" : "") + '" data-edisc="vista" data-v="' + d(W.id) + '">' + d(W.rotulo) + "</button>";
}).join("") +
'<button type="button" class="btn sm' + (K.vistaAtiva === "tudo" ? " primary" : "") + '" data-edisc="tudo">Tudo</button></div>';
}
if (P.length) {
Q += '<div class="edisc-atalhos">' + P.map(function (W) {
return '<button type="button" class="btn sm" data-edisc="so" data-v="' + d(W.id) + '">' + d(W.rotulo) + "</button>";
}).join("") + "</div>";
}
Q += '<div class="edisc-abas" role="tablist">' +
'<button type="button" class="btn sm' + (L === "disc" ? " primary" : "") + '" data-edisc="aba" data-v="disc" role="tab" aria-selected="' + (L === "disc") + '">Disciplina</button>' +
'<button type="button" class="btn sm' + (L === "etapa" ? " primary" : "") + '" data-edisc="aba" data-v="etapa" role="tab" aria-selected="' + (L === "etapa") + '">Etapa construtiva</button>' +
'<button type="button" class="btn sm' + (L === "montagem" ? " primary" : "") + '" data-edisc="aba" data-v="montagem" role="tab" aria-selected="' + (L === "montagem") + '">Montagem</button></div>';
if (!N.length) {
Q += '<p class="muted edisc-vazio">Carregue um modelo .IFC no visualizador para filtrar por ' + (L === "etapa" ? "etapa construtiva" : (L === "montagem" ? "etapa de montagem" : "disciplina")) + ".</p></div>";
return Q;
}
if (L === "montagem") {
var S = K.seq || {}, T = N.filter(function (W) { return W.ordem < 2e9; }).length;
if (!T) {
Q += '<p class="muted edisc-vazio">As peças deste modelo não têm o carimbo <b>OrcaPRO_Montagem</b> — sem ele não dá para montar a sequência. Use a aba Etapa construtiva.</p>';
} else {
var U = S.k == null ? -1 : S.k;
Q += '<div class="edisc-seq" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:6px 0;padding:6px 8px;border:1px solid var(--borda,#d6dde3);border-radius:6px">' +
'<button type="button" class="btn sm" data-edisc="seq" data-v="ant"' + (U <= 0 ? " disabled" : "") + ' title="Etapa anterior">◀</button>' +
'<span class="edisc-seq-rot" style="flex:1;min-width:150px;font-size:12px">' + (U < 0 ? "Sequência de montagem: <b>" + T + " etapas</b>" : "Passo <b>" + (U + 1) + " de " + T + "</b> — " + d(S.nome || "")) + "</span>" +
'<button type="button" class="btn sm" data-edisc="seq" data-v="prox"' + (U >= T - 1 ? " disabled" : "") + ' title="Próxima etapa">▶</button>' +
'<button type="button" class="btn sm' + (S.tocando ? " primary" : "") + '" data-edisc="seq" data-v="' + (S.tocando ? "parar" : "tocar") + '">' + (S.tocando ? "■ Parar" : "▶▶ Reproduzir") + "</button></div>";
}
}
Q += '<div class="edisc-lista">';
N.forEach(function (W) {
var X = "";
if (L === "disc") {
X = W.regra && !W.carimbo ? "por regra" : (W.regra ? W.carimbo + " carimbada(s), " + W.regra + " por regra" : "carimbada");
}
Q += '<div class="edisc-lin">' +
'<label class="edisc-ck"><input type="checkbox" data-edisc-ck="' + d(W.id) + '"' + (M[W.id] ? " checked" : "") + ">" +
(L === "disc" ? '<span class="edisc-cor" style="background:' + d(W.cor) + '"></span>' : "") +
'<span class="edisc-nome">' + d(W.nome) + "</span></label>" +
'<span class="muted edisc-n">' + e(W.n, 0) + " peça" + (W.n === 1 ? "" : "s") + (X ? " · " + d(X) : "") + "</span>" +
'<button type="button" class="btn sm" data-edisc="so" data-v="' + d(W.id) + '" title="Mostra só este grupo">Só</button></div>';
});
Q += "</div>";
var V = N.filter(function (W) { return M[W.id]; }).length;
Q += '<div class="edisc-acoes">' +
'<button type="button" class="btn sm primary" data-edisc="isolar"' + (V ? "" : " disabled") + '>' + g("alvo") + "Mostrar só as marcadas</button>" +
'<button type="button" class="btn sm" data-edisc="raiox"' + (V ? "" : " disabled") + ' title="As marcadas ficam sólidas; o resto, translúcido — a armação aparece dentro da sapata">' + g("camadas") + "Raio-X no resto</button>" +
(L === "disc" ? '<button type="button" class="btn sm" data-edisc="pintar" title="Pinta cada disciplina com a cor da lista">' + g("paleta") + "Pintar por disciplina</button>" : "") +
'<button type="button" class="btn sm" data-edisc="tudo">' + g("voltar") + "Mostrar tudo</button></div>";
if (L === "disc") {
Q += '<p class="muted edisc-nota">"Carimbada" = a peça traz o parâmetro <b>OrcaPRO_Disciplina</b> (plugin Revit ou modelo da obra). "Por regra" = sem carimbo, o grupo foi deduzido do tipo e do nome da peça — confira antes de tirar quantidade daqui.</p>';
} else if (L === "montagem") {
Q += '<p class="muted edisc-nota">A etapa de montagem é o carimbo <b>OrcaPRO_Montagem</b> (M01, M02…): a ordem em que as peças sobem na obra. No passo a passo, o que já foi montado fica no modelo e a etapa do passo aparece em laranja.</p>';
} else {
Q += '<p class="muted edisc-nota">A etapa é o carimbo <b>OrcaPRO_Etapa</b> — a mesma do cronograma 4D. Peça sem etapa aparece em "Sem etapa".</p>';
}
return Q + "</div>";
}
function j(I, J) {
var K = {}, L = [], M = null;
if (!J) return { exatos: K, prefixos: L, rx: M };
if (!J.folha) {
c(J.elementos).forEach(function (N) {
if (J.grupo === "vigas" && J.pavimento) K[h(J.pavimento + "/" + N)] = 1;
else K[h(N)] = 1;
});
return { exatos: K, prefixos: L, rx: M };
}
if (J.grupo === "sapatas") M = "^[SP]\\d+[A-Z]?$";
else if (J.grupo === "locacao") M = "^([SP]\\d+[A-Z]?|E\\d+[A-Z]?(/\\d+)?(-\\d+)?)$";
else if (J.grupo === "pilares") M = "^P\\d+[A-Z]?$";
else if (J.grupo === "lajes") M = "/L\\d+[A-Z]?$";
else if (J.grupo === "vigas" && J.pavimento) L.push(h(J.pavimento + "/V"));
else if (J.pavimento) L.push(h(J.pavimento + "/"));
return { exatos: K, prefixos: L, rx: M };
}
function k(I, J) {
var K = h(J);
if (!K || !I) return false;
if (I.exatos && I.exatos[K]) return true;
for (var L = 0; L < c(I.prefixos).length; L++) if (K.indexOf(I.prefixos[L]) === 0) return true;
if (I.rx && new RegExp(I.rx, "i").test(K)) return true;
return false;
}
var l = /(?:^|[^A-Z0-9-])([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+_R\d{2,3})(?![0-9])/;
function m(I) {
return b(I).toUpperCase().replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "").replace(/\s+(R\d{2,3}(?:\.V\d+)?)$/, "_$1");
}
function n(I) {
var J = [];
b(I).split(";").forEach(function (K) {
var L = /^\s*(.*\S)\s+folha\s+0*(\d+)\s*$/i.exec(K);
if (L) J.push({ doc: m(L[1]), pagina: parseInt(L[2], 10) });
});
return J;
}
function o(I, J, K) {
var L = m(I);
if (!L || !(J > 0)) return false;
return n(K).some(function (M) { return M.doc === L && M.pagina === J; });
}
function p(I) {
var J = l.exec(b(I).toUpperCase());
return J ? J[1] : "";
}
function q(I, J, K) {
return m(K) || m(I && I.documento) || m(I && I.codigo) ||
p(J || (I && I.origem && I.origem.arquivo)) || "";
}
function r(I) {
var J = {}, K = [];
c(I).forEach(function (L) {
n(L && L.folhas).forEach(function (M) {
if (!J[M.doc]) { J[M.doc] = { doc: M.doc, pags: {}, pecas: 0 }; K.push(J[M.doc]); }
J[M.doc].pags[M.pagina] = 1; J[M.doc].pecas++;
});
});
K.forEach(function (L) {
var M = Object.keys(L.pags).map(Number);
L.nFolhas = M.length; L.maior = M.length ? Math.max.apply(null, M) : 0; delete L.pags;
});
K.sort(function (L, M) { return L.doc < M.doc ? -1 : 1; });
return K;
}
function s(I) {
if (I.folha) return { ordem: 9, nome: "Pranchas inteiras" };
if (I.grupo === "sapatas") return { ordem: 1, nome: "Sapatas" };
if (I.grupo === "pilares") return { ordem: 2, nome: "Pilares" };
if (I.grupo === "vigas") return { ordem: 3, nome: "Vigas" + (I.pavimento ? " — " + I.pavimento.charAt(0) + I.pavimento.slice(1).toLowerCase() : "") };
if (I.grupo === "lajes") return { ordem: 4, nome: "Lajes" };
return { ordem: 8, nome: "Outros detalhes" };
}
function t(I) {
var J = {}, K = [];
c(I && I.vistas).forEach(function (L) {
var M = s(L), N = M.ordem + "|" + M.nome;
if (!J[N]) { J[N] = { ordem: M.ordem, nome: M.nome, vistas: [] }; K.push(J[N]); }
J[N].vistas.push(L);
});
K.sort(function (L, M) { return (L.ordem - M.ordem) || (L.nome < M.nome ? -1 : 1); });
K.forEach(function (L) {
L.vistas.sort(function (M, N) {
var O = parseInt((b(M.elementos[0]).match(/\d+/) || ["0"])[0], 10), P = parseInt((b(N.elementos[0]).match(/\d+/) || ["0"])[0], 10);
return (O - P) || (M.pagina - N.pagina);
});
});
return K;
}
function u(I) {
return '<div class="est-vazio"><p>Carregue o <b>PDF do projeto estrutural</b> (fundação, pilares, vigas, lajes). O OrçaPRO lê as pranchas e monta, para cada sapata, pilar e viga, a <b>vista de detalhamento como está no projeto</b>, a armação, o cobrimento e a <b>lista de material</b> — para executar no canteiro sem prancha.</p>' +
(I ? "" : '<p class="est-aviso">Escolha a obra no alto da tela: o projeto fica guardado nela.</p>') +
'<p class="muted">Funciona com o PDF vetorial que o programa de cálculo exporta (Eberick, TQS, CAD/TQS e semelhantes). PDF escaneado (foto da prancha) não tem texto para ler.</p></div>';
}
function v(I, J, K, L) {
L = L || {};
var M = '<div class="est-cab">';
if (c(I).length > 1) {
M += '<select data-est="sel" class="sel sm" title="Projeto estrutural desta obra">' + c(I).map(function (P) {
return '<option value="' + d(P.id) + '"' + (P.id === J ? " selected" : "") + ">" + d(P.nome || P.arquivo || P.id) + "</option>";
}).join("") + "</select>";
}
M += '<button type="button" class="btn sm primary" data-est="carregar">' + g("importar") + (K ? "Carregar outro PDF" : "Carregar PDF do projeto") + "</button>";
if (K) M += '<button type="button" class="btn sm danger" data-est="remover" title="Tira este projeto da obra (o PDF guardado neste computador sai junto)">' + g("lixeira") + "</button>";
M += "</div>";
if (K) {
var N = L.conferencia || { ok: 0, falhas: 0, total: 0 };
var O = N.total ? (N.falhas ? N.falhas + " de " + N.total + " conferências NÃO batem" : "as " + N.total + " conferências batem") : "sem conferência";
M += '<div class="est-resumo"><b>' + d(L.nome || K.codigo || "Projeto estrutural") + "</b>" +
'<span class="muted">' + c(K.folhas).length + " prancha(s)" + (K.data ? " · " + d(K.data) : "") + " · " + c(K.pilares).length + " pilar(es) · " + c(K.vigas).length + " viga(s) · " + c(K.lajes).length + " laje(s)</span>" +
'<span class="est-selo ' + (N.falhas ? "ruim" : "bom") + '">' + g(N.falhas ? "alerta" : "check", 13) + d(O) + "</span>" +
(L.semPdf ? '<p class="est-aviso">' + g("alerta", 13) + 'O PDF deste projeto não está neste computador — os números aparecem, os desenhos não. <button type="button" class="btn sm" data-est="reanexar">Anexar o arquivo ' + d(L.arquivo || "") + "</button></p>" : "") +
"</div>";
}
return M;
}
function w(I) {
var J = [["vistas", "Vistas do projeto"], ["material", "Lista de material"], ["espec", "Especificações"], ["conf", "Conferência"]];
return '<div class="est-abas" role="tablist">' + J.map(function (K) {
return '<button type="button" class="btn sm' + (I === K[0] ? " primary" : "") + '" data-est="aba" data-v="' + K[0] + '" role="tab" aria-selected="' + (I === K[0]) + '">' + K[1] + "</button>";
}).join("") + "</div>";
}
function x(I) {
var J = 0; c(I.armacao).forEach(function (K) { if (K.definitiva) J += K.quant; }); return J;
}
function y(I, J) {
J = J || {};
var K = t(I);
if (!K.length) return '<p class="muted">Nenhuma vista foi reconhecida nas pranchas.</p>';
return K.map(function (L) {
return '<section class="est-sec"><h4>' + d(L.nome) + ' <span class="muted">(' + L.vistas.length + ")</span></h4><div class=\"est-grade\">" +
L.vistas.map(function (M) {
var N = x(M), O = J[M.id];
var P = [];
if (!M.folha && M.multiplicidade > 1) P.push(M.multiplicidade + " peças iguais");
if (N) P.push(N + " barra" + (N === 1 ? "" : "s") + (M.multiplicidade > 1 ? " cada" : ""));
if (c(M.apoios).length > 1) P.push(M.apoios.join(" → "));
if (O != null) P.push(O ? O + " no 3D" : "fora do modelo");
return '<button type="button" class="est-card" data-est="vista" data-v="' + d(M.id) + '" title="Abrir a vista ' + d(M.titulo) + '">' +
'<canvas class="est-thumb" data-est-thumb="' + d(M.id) + '" width="1" height="1"></canvas>' +
'<b class="est-card-tit">' + d(M.titulo) + "</b>" +
'<span class="muted est-card-sub">' + d(P.join(" · ")) + (M.folha ? " · folha " + d(M.folhaRot || "") : "") + "</span></button>";
}).join("") + "</div></section>";
}).join("");
}
function z(I, J) {
if (!c(I).length) return '<p class="muted">Esta vista não tem chamada de armação legível (planta ou corte).</p>';
var K = 0, L = 0;
var M = '<table class="est-tab"><thead><tr><th>Pos.</th><th>Aço</th><th>Bitola</th><th class="n">Quant.</th><th class="n">Espaç. (cm)</th><th class="n">C (cm)</th><th class="n">Total (m)</th><th class="n">Peso (kg)</th></tr></thead><tbody>';
c(I).forEach(function (N) {
if (N.m != null) K += N.m; if (N.kg != null) L += N.kg;
M += "<tr><td><b>N" + d(N.n) + "</b></td><td>" + d(N.aco || "—") + "</td><td>" + d(f(N.diam)) + '</td><td class="n">' + e(N.quant, 0) + '</td><td class="n">' + (N.espac != null ? e(N.espac, N.espac % 1 ? 1 : 0) : "—") +
'</td><td class="n">' + (N.comp === "VAR" ? "variável" : e(N.comp, 0)) + '</td><td class="n">' + (N.m != null ? e(N.m, 2) : "—") + '</td><td class="n">' + (N.kg != null ? e(N.kg, 2) : "—") + "</td></tr>";
});
M += '</tbody><tfoot><tr><td colspan="6">Total de uma peça (peso nominal, sem perda)</td><td class="n">' + e(K, 2) + '</td><td class="n">' + e(L, 2) + "</td></tr>";
if (J > 1) M += '<tr><td colspan="6">× ' + J + " peças iguais nesta vista</td><td class=\"n\">" + e(K * J, 2) + '</td><td class="n">' + e(L * J, 2) + "</td></tr>";
return M + "</tfoot></table>";
}
function A(I, J, K) {
K = K || {};
var L = (I && I.especificacoes) || {};
var M = '<div class="est-det" data-modal-largo>';
M += '<div class="est-crop-wrap"><canvas id="est-crop" class="est-crop" width="1" height="1"></canvas>' +
(K.semPdf ? '<p class="est-aviso">O PDF não está neste computador: anexe o arquivo para ver o desenho.</p>' : '<p class="muted est-crop-legenda">Recorte da folha ' + d(K.folha || "") + ' do projeto — como o calculista desenhou. Role/zoom com o navegador; "Folha inteira" abre a prancha toda.</p>') +
"</div>";
M += '<div class="est-det-info">';
var N = K.tipoPeca ? K.tipoPeca : "";
var O = K.cobrimento;
var P = [];
if (!J.folha && J.multiplicidade > 1) P.push(J.multiplicidade + " peças: " + J.elementos.join(", "));
if (c(J.apoios).length > 1) P.push("apoios " + J.apoios.join(" → "));
if (J.pavimento) P.push("pavimento " + J.pavimento);
if (O != null) P.push("cobrimento " + e(O, 1) + " cm" + (N ? " (" + N + ")" : ""));
if (L.fckMPa) P.push("concreto fck ≥ " + L.fckMPa + " MPa" + (L.relacaoAc ? ", a/c ≤ " + e(L.relacaoAc, 2) : "") + (L.agregadoMaxMm ? ", agregado ≤ " + L.agregadoMaxMm + " mm" : ""));
if (P.length) M += '<div class="est-chips">' + P.map(function (Q) { return '<span class="est-chip">' + d(Q) + "</span>"; }).join("") + "</div>";
if (K.dimensoes) M += '<p class="est-dim">' + d(K.dimensoes) + "</p>";
M += "<h4>Armação" + (J.multiplicidade > 1 ? " de cada peça" : "") + "</h4>" + z(K.linhas, J.folha ? 1 : J.multiplicidade);
if (K.conferencia) M += '<p class="' + (K.conferencia.ok ? "muted" : "est-aviso") + '">' + d(K.conferencia.texto) + "</p>";
M += "</div></div>";
return M;
}
function B(I) {
if (!I) return "";
var J = '<div class="est-lista">';
J += "<h4>Aço (do resumo do projeto, já com +10 % de perda)</h4>";
J += '<table class="est-tab"><thead><tr><th>Aço</th><th>Bitola</th><th class="n">Comprimento (m)</th><th class="n">Peso +10 % (kg)</th><th class="n">Barras de 12 m</th></tr></thead><tbody>' +
c(I.aco).map(function (K) { return "<tr><td>" + d(K.aco) + "</td><td>" + d(f(K.diam)) + '</td><td class="n">' + e(K.m, 1) + '</td><td class="n">' + e(K.kg, 1) + '</td><td class="n">' + e(K.barras12m, 0) + "</td></tr>"; }).join("") +
'</tbody><tfoot><tr><td colspan="3">Total de aço</td><td class="n">' + e(I.totais.acoKg, 1) + "</td><td></td></tr></tfoot></table>";
J += "<h4>Concreto" + (I.fckMPa ? " (fck ≥ " + I.fckMPa + " MPa)" : "") + " e fôrma</h4>";
J += '<table class="est-tab"><thead><tr><th>Peças</th><th class="n">Aço (kg)</th><th class="n">Concreto (m³)</th><th class="n">Fôrma (m²)</th></tr></thead><tbody>' +
c(I.porGrupo).map(function (K) { return "<tr><td>" + d(K.grupo) + (K.resumoLido ? "" : ' <span class="est-aviso">resumo não lido</span>') + '</td><td class="n">' + e(K.acoKg, 1) + '</td><td class="n">' + e(K.concretoM3, 2) + '</td><td class="n">' + e(K.formaM2, 2) + "</td></tr>"; }).join("") +
'</tbody><tfoot><tr><td>Total</td><td class="n">' + e(I.totais.acoKg, 1) + '</td><td class="n">' + e(I.totais.concretoM3, 2) + '</td><td class="n">' + e(I.totais.formaM2, 2) + "</td></tr></tfoot></table>";
if (I.totais.taxaKgM3) J += '<p class="muted">Taxa de armadura do projeto: ' + e(I.totais.taxaKgM3, 1) + " kg de aço por m³ de concreto.</p>";
if (c(I.cobrimentos).length) {
J += "<h4>Cobrimentos (espaçadores)</h4><table class=\"est-tab\"><tbody>" + c(I.cobrimentos).map(function (K) {
return "<tr><td>" + d(K.elemento) + '</td><td class="n">' + e(K.cm, 1) + " cm</td></tr>";
}).join("") + "</tbody></table>";
J += '<p class="muted">A quantidade de espaçadores não está no projeto: o OrçaPRO não a estima aqui.</p>';
}
return J + "</div>";
}
function C(I) {
I = I || {};
var J = [
["Concreto", I.fckMPa ? "fck ≥ " + I.fckMPa + " MPa" : null],
["Relação água/cimento", I.relacaoAc ? "≤ " + e(I.relacaoAc, 2) : null],
["Consumo mínimo de cimento", I.consumoMinKgM3 ? I.consumoMinKgM3 + " kg/m³" : null],
["Classe de agressividade", I.classeAgressividade],
["Agregado máximo", I.agregadoMaxMm ? I.agregadoMaxMm + " mm" : null],
["Tensão admissível do terreno", I.tensaoAdmKgfCm2 ? "≥ " + e(I.tensaoAdmKgfCm2, 2) + " kgf/cm²" : null],
["Cota de assentamento das sapatas", I.cotaAssentamentoM ? e(I.cotaAssentamentoM, 2) + " m" : null],
["Carga permanente", I.cargaPermanenteKgfM2 ? I.cargaPermanenteKgfM2 + " kgf/m²" : null],
["Carga acidental", I.cargaAcidentalKgfM2 ? I.cargaAcidentalKgfM2 + " kgf/m²" : null],
["Módulo de elasticidade secante", I.moduloSecanteKgfCm2 ? e(I.moduloSecanteKgfCm2, 0) + " kgf/cm²" : null]
];
var K = '<table class="est-tab"><tbody>' + J.map(function (L) {
return "<tr><td>" + d(L[0]) + "</td><td>" + (L[1] ? d(L[1]) : '<span class="muted">não encontrado no PDF</span>') + "</td></tr>";
}).join("") + "</tbody></table>";
if (c(I.cobrimentos).length) K += "<h4>Cobrimentos</h4>" + '<table class="est-tab"><tbody>' + c(I.cobrimentos).map(function (L) {
return "<tr><td>" + d(L.elemento) + '</td><td class="n">' + e(L.cm, 1) + " cm</td></tr>";
}).join("") + "</tbody></table>";
return K;
}
function D(I, J) {
var K = J || { ok: 0, falhas: 0, total: 0 };
var L = '<p class="' + (K.falhas ? "est-aviso" : "muted") + '">' + (K.total ? (K.falhas ? K.falhas + " de " + K.total + " conferências NÃO batem — confira a leitura antes de usar os números." : "As " + K.total + " conferências batem: relação × resumo × detalhes, pesos e (nas sapatas) volume e fôrma.") : "Nada foi conferido.") + "</p>";
var M = c(I).filter(function (P) { return !P.ok; }), N = c(I).filter(function (P) { return P.ok; });
function O(P) {
return '<tr class="' + (P.ok ? "" : "ruim") + '"><td>' + (P.ok ? g("check", 13) : g("alerta", 13)) + "</td><td>" + d(P.grupo) + "</td><td>" + d(P.item) + '</td><td class="n">' + d(P.esperado) + '</td><td class="n">' + d(P.lido) + "</td><td>" + d(P.nota) + "</td></tr>";
}
return L + '<table class="est-tab est-conf"><thead><tr><th></th><th>Tabela</th><th>O que foi conferido</th><th class="n">Conta</th><th class="n">No PDF</th><th>Nota</th></tr></thead><tbody>' +
M.map(O).join("") + N.map(O).join("") + "</tbody></table>";
}
var E = ".estp{font-family:Arial,Helvetica,sans-serif;color:#111;background:#fff}.estp h1{font-size:20px;margin:0 0 4px}.estp h2{font-size:16px;margin:14px 0 6px}" +
".estp .sub{color:#444;margin:0 0 10px}.estp .crop{width:100%;border:1px solid #999;margin:6px 0 10px}.estp table{border-collapse:collapse;width:100%;margin:4px 0 10px}" +
".estp th,.estp td{border:1px solid #999;padding:4px 6px;font-size:13px;text-align:left;color:#111;background:#fff}.estp td.n,.estp th.n{text-align:right}.estp tfoot td{font-weight:bold}" +
".estp .chips span{display:inline-block;border:1px solid #666;border-radius:10px;padding:2px 8px;margin:0 6px 6px 0;font-size:13px}" +
".estp .pag{page-break-after:always}.estp .pag:last-child{page-break-after:auto}.estp .aviso{color:#9a3412}";
function F(I, J, K) {
return '<div class="estp"><style>' + E + "</style>" +
c(K).map(function (L) {
return '<div class="pag"><h1>' + d(L.titulo) + '</h1><p class="sub">' + d(J || "") + (L.sub ? " · " + d(L.sub) : "") + "</p>" +
(L.img ? '<img class="crop" src="' + d(L.img) + '" alt="' + d(L.titulo) + '">' : (L.semImg ? '<p class="aviso">' + d(L.semImg) + "</p>" : "")) +
(L.chips && L.chips.length ? '<div class="chips">' + L.chips.map(function (M) { return "<span>" + d(M) + "</span>"; }).join("") + "</div>" : "") +
(L.html || "") + "</div>";
}).join("") + "</div>";
}
function G(I) {
var J = ["Tipo;Descrição;Unidade;Quantidade"];
c(I && I.aco).forEach(function (K) { J.push("Aço;" + K.aco + " " + f(K.diam) + " mm (+10 %);kg;" + e(K.kg, 2).replace(/\./g, "")); });
c(I && I.aco).forEach(function (K) { J.push("Aço;" + K.aco + " " + f(K.diam) + " mm — barras de 12 m;un;" + K.barras12m); });
c(I && I.porGrupo).forEach(function (K) {
if (K.concretoM3 != null) J.push("Concreto;" + K.grupo + (I.fckMPa ? " (fck " + I.fckMPa + " MPa)" : "") + ";m³;" + e(K.concretoM3, 2).replace(/\./g, ""));
if (K.formaM2 != null) J.push("Fôrma;" + K.grupo + ";m²;" + e(K.formaM2, 2).replace(/\./g, ""));
});
return J.join("\r\n");
}
var H = {
fmt: e, bitola: f, esc: d,
htmlDisc: i,
alvoDetalhe: j, casaDetalhe: k, secoesDeVistas: t,
normDoc: m, lerFolhas: n, casaFolha: o, docDoArquivo: p,
documentoDoProjeto: q, docsDosCarimbos: r,
htmlEstVazio: u, htmlEstCab: v, htmlEstAbas: w, htmlVistas: y,
htmlArmacao: z, htmlVistaDetalhe: A,
htmlLista: B, htmlEspecificacoes: C, htmlConferencia: D,
htmlImpressao: F, csvLista: G
};
a.EstrutUI = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
