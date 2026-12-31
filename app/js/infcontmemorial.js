/*RA:a6c3263e35d7545948e898c03f1e0d4c:c7a06ebe61a8cf33d580f0b7db5831cc*/
(function (a) {
"use strict";
function b(n) { return Array.isArray(n) ? n : []; }
function c(n) { return typeof n === "number" && isFinite(n); }
function d(n) { return String(n == null ? "" : n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(n, o) { return n != null && n !== "" && c(Number(n)) ? (Math.round(Number(n) * Math.pow(10, o)) / Math.pow(10, o)).toFixed(o).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
function f(n, o) { var p = n == null ? "" : String(n).trim(); return p ? d(p) : '<span class="ph">[' + d(o) + "]</span>"; }
function g(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) {} } return null; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#fbf7f0;padding:0 4px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
}
function i(n, o, p) {
var q = "<table><thead><tr>"; n.forEach(function (r, s) { q += "<th" + (p && p.indexOf(s) >= 0 ? ' class="n"' : "") + ">" + d(r) + "</th>"; }); q += "</tr></thead><tbody>";
o.forEach(function (r) { q += "<tr" + (r.fora ? ' class="fora"' : "") + ">"; (r.c ? r.c : r).forEach(function (s, t) { q += "<td" + (p && p.indexOf(t) >= 0 ? ' class="n"' : "") + ">" + s + "</td>"; }); q += "</tr>"; });
return q + "</tbody></table>";
}
function j(n, o) { var p = n && n[o]; return p ? d(p.doc) + " — <i>" + d(p.pag) + "</i>" : "[fonte não cadastrada]"; }
var k = [
"NBR 11682 (estabilidade de encostas): a norma NÃO está na biblioteca da RA; o FS mínimo do talude e dos muros é PREMISSA DO PROJETISTA, com a fonte que ele informar, e fica marcado como 'fonte não conferida'.",
"NBR 16920-1 (solo reforçado): a norma não está na biblioteca; muro e talude em solo reforçado ficam como pendência — o programa não calcula.",
"Superfícies de ruptura não circulares, métodos de equilíbrio completo (Morgenstern-Price, Spencer), análise de tensão-deformação e fluxo transiente: só círculos, pelo método escolhido (Fellenius ou Bishop simplificado).",
"Sismo, subpressão na base do muro (avisada quando há N.A.), sobrecarga em linha, tirantes, cortinas atirantadas e estacas: não abrangidos.",
"Dimensionamento estrutural dos muros (armadura da flexão, cisalhamento, juntas) e do gabião (malha, fio, enchimento): este memorial verifica a estabilidade externa (tombamento, deslizamento, tensão na base e ruptura global).",
"Capacidade de carga por Terzaghi/Meyerhof: a verificação da base compara a tensão máxima com a tensão admissível INFORMADA pelo projetista (NBR 6122:2022); não há cálculo de capacidade de carga do solo.",
"Os parâmetros do solo (γ, c', φ') são dados informados: a sondagem fornece a profundidade e o nome da camada, não os parâmetros de resistência. Sem laudo de ensaio, o valor é do projetista."
];
function l(n, o) {
o = o || {}; n = n || {};
var p = g("InfCont", "./infcont.js"), q = g("InfContMuro", "./infcontmuro.js"), r = g("InfContDados", "./infcontdados.js"), s = g("InfContSug", "./infcontsug.js"), t = r ? r.FONTES : {};
var u = n.cont, v = o.obra || {}, w = o.documento || {}, x = o.responsavel || {};
if (!u || !u.op) return { ok: false, motivo: "Sem seção de contenção para documentar." };
var y = u.op, z = y.premissas || {}, A = [], B = [], C, D = n.analise || p.analisar(y), E = u.quantitativos || {}, F = u._g || {};
b(u.pendencias).forEach(function ($) { if (A.indexOf($) < 0) A.push($); });
b(D.pendencias).forEach(function ($) { if (A.indexOf($) < 0) A.push($); });
b(D.avisos).forEach(function ($) { if (A.indexOf("Aviso: " + $) < 0) A.push("Aviso: " + $); });
var G = y.metodo === "fellenius" ? "fellenius" : "bishop", H = G === "bishop" ? "Bishop simplificado" : "Fellenius (ordinário)";
var I = g("InfContEstab", "./infcontestab.js");
if (D.ok && I) {
var J = D[G], K = J.circulo, L = D.M, M = J.nFatias || 36, N = I.fsCirculo ? I.fsCirculo(L, K.xc, K.yc, K.R, G, M) : null, O = I.fsCirculo ? I.fsCirculo(L, K.xc, K.yc, K.R, G, 72) : null;
if (N && c(N.FS)) B.push({ nome: "Recálculo do círculo crítico (centro " + e(K.xc, 2) + " ; " + e(K.yc, 2) + ", R " + e(K.R, 2) + ") com as mesmas " + M + " fatias do resultado: FS idêntico (reprodutibilidade)", ok: Math.abs(N.FS - J.FS) < 1e-9, valor: Math.abs(N.FS - J.FS) });
if (O && c(O.FS)) B.push({ nome: "Mesmo círculo com 72 fatias: FS dentro de 3% do resultado (convergência do fatiamento)", ok: Math.abs(O.FS - J.FS) / J.FS < 0.03, valor: Math.abs(O.FS - J.FS) });
if (D.bishop && D.fellenius && D.bishop.ok && D.fellenius.ok) B.push({ nome: "Bishop simplificado ≥ Fellenius no mesmo problema (Fellenius é o mais conservador; só vale sem pressão neutra negativa)", ok: D.bishop.FS >= D.fellenius.FS - 1e-6, valor: D.bishop.FS - D.fellenius.FS });
}
if (D.bishop && b(D.bishop.avisos).some(function ($) { return $.indexOf("mα < 0,2") >= 0; })) A.push("ATENÇÃO — o Bishop simplificado é MENOS CONFIÁVEL neste caso: círculos íngremes foram descartados por mα < 0,2 (" + D.bishop.avisos.filter(function ($) { return $.indexOf("mα < 0,2") >= 0; })[0].split(" (")[0] + "). Compare com o Fellenius (FS " + (D.fellenius && D.fellenius.ok ? e(D.fellenius.FS, 3) : "—") + ") e, se necessário, use método rigoroso (Morgenstern–Price/Spencer).");
B.forEach(function ($) { if (!$.ok) A.push("Conferência não fecha: " + $.nome); });
C = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da contenção</title><style>" + h() + "</style></head><body>";
C += "<h1>Memorial de cálculo — contenção e estabilidade de talude</h1><div class='nota'>Documento " + f(w.numero, "nº do documento") + " · revisão " + f(w.revisao, "revisão") + " · " + f(w.data, "data") + " · " + f(w.situacao, "situação") + "</div>";
C += i(["Obra", "Local", "Proprietário"], [[f(v.nome, "nome da obra"), f((v.endereco || "") + (v.cidade ? " — " + v.cidade : ""), "endereço"), f(v.proprietario, "proprietário")]]);
C += i(["Responsável técnico", "Título", "Conselho / registro", "Empresa"], [[f(x.nome, "responsável"), f(x.titulo, "título"), f((x.conselho || "") + " " + (x.crea || ""), "registro"), f(x.empresa, "empresa")]]);
C += "<h2>1. Seção analisada</h2>";
C += i(["Item", "Valor"], [["Seção", d(u.nome) + (y.eixoId ? " — eixo " + d(y.eixoId) + (y.estaca != null ? ", estaca " + e(y.estaca, 2) : "") : "")], ["Linha na planta", "(" + e(y.p0[0], 2) + " ; " + e(y.p0[1], 2) + ") → (" + e(y.p1[0], 2) + " ; " + e(y.p1[1], 2) + ") — " + e(F.X, 2) + " m"],
["Perfil analisado", b(y.perfilProj).length >= 4 ? "perfil de PROJETO (" + b(y.perfilProj).length / 2 + " pontos)" : "terreno EXISTENTE (" + b(y.perfilExist).length / 2 + " pontos)"], ["Cota do fundo do modelo", e(y.fundo, 2) + " m (premissa de modelo: o solo abaixo do pé até o fundo entra na busca)"],
["Método de estabilidade", "<b>" + H + "</b> (os dois são calculados; este é o de destaque)"], ["Furo de sondagem de referência", f(y.sondagemFuro, "furo")], ["Comprimento do trecho", y.comprimento ? e(y.comprimento, 1) + " m" : "<span class='ph'>[não informado — quantitativos por metro]</span>"]]);
C += "<h3>Camadas (horizontais, por cota do topo)</h3>" + i(["Camada", "Topo (m)", "γ (kN/m³)", "γsat (kN/m³)", "c' (kPa)", "φ' (°)"], b(y.camadas).map(function ($, aa) { return [d($.nome || ("Camada " + (aa + 1))), aa === 0 ? "—" : e($.topo, 2), e($.gamma, 2), $.gsat == null ? "—" : e($.gsat, 2), e($.c, 2), e($.phi, 1)]; }), [1, 2, 3, 4, 5]);
C += "<div class='nota'>γ, γsat, c' e φ' são dados <b>informados pelo projetista</b> (a sondagem dá nome e profundidade da camada, não os parâmetros de resistência): campo vazio = [pendente].</div>";
C += "<p>Água: " + (y.agua && y.agua.modo === "piezo" ? "linha piezométrica com " + y.agua.pts.length / 2 + " pontos (u = γw·(cota da linha − cota da base da fatia))" : (y.agua && y.agua.modo === "ru" ? "razão de poropressão ru = " + e(y.agua.ru, 3) + " (u = ru·γ·h)" : "sem nível d'água")) + ". Sobrecarga em faixa: " + (b(y.sobrecarga).length ? b(y.sobrecarga).map(function ($) { return e($.q, 1) + " kPa de x = " + e($.x0, 1) + " a " + e($.x1, 1); }).join("; ") : "nenhuma") + ".</p>";
C += "<h2>2. Estabilidade do talude (círculo crítico)</h2>";
C += "<p><b>Método declarado: " + H + ".</b> Fatias verticais, superfície circular; busca do círculo crítico em grade de centros × raios (raios parametrizados pela cota do ponto mais baixo do círculo) com refino por busca em padrão de passos decrescentes, mais uma varredura por ponto de saída, ponto de entrada e abertura do arco.</p>";
C += "<ul><li><b>Fellenius:</b> <span class='eq'>FS = Σ[c'·l + (W·cosα − u·l)·tgφ'] / Σ(W·senα)</span> — " + j(t, "fellenius") + "</li><li><b>Bishop simplificado:</b> <span class='eq'>FS = Σ{[c'·b + (W − u·b)·tgφ']/mα} / Σ(W·senα),  mα = cosα + senα·tgφ'/FS</span> (iterativo em FS) — " + j(t, "bishop") + "</li></ul>";
if (D.ok) {
var P = D[G].circulo, Q = D.status === "atende";
C += i(["Método", "FS (círculo crítico)", "Centro (x ; y)", "Raio (m)", "Círculos avaliados"], ["bishop", "fellenius"].map(function ($) { var aa = D[$]; return aa && aa.ok ? [($ === G ? "<b>" : "") + ($ === "bishop" ? "Bishop simplificado" : "Fellenius") + ($ === G ? "</b>" : ""), e(aa.FS, 3), e(aa.circulo.xc, 2) + " ; " + e(aa.circulo.yc, 2), e(aa.circulo.R, 2), String(aa.avaliados || "—")] : [$, "[sem resultado]", "—", "—", "—"]; }), [1, 3, 4]);
C += "<div class='cx " + (D.status === "atende" ? "ok" : "") + "'><b>FS (" + H + ") = " + e(D.FS, 3) + "</b> · FS mínimo " + (D.fsMin != null ? e(D.fsMin, 2) + " — premissa do projetista, " + (z.fonteFS ? d(z.fonteFS) : "<span class='ph'>[fonte não informada]</span>") + " (NBR 11682 não está na biblioteca: <i>fonte não conferida</i>)" : "<span class='ph'>[pendente: FS mínimo]</span>") + " → " + (D.status === "atende" ? "ATENDE" : (D.status === "abaixo" ? "<span class='ph'>ABAIXO DO MÍNIMO</span>" : "<span class='ph'>[sem critério]</span>")) + "</div>";
var R = D[G].trinca;
C += "<p><b>Trinca de tração no topo:</b> " + (z.trinca === "nao" ? "<span class='ph'>não considerada, por escolha do projetista</span>. Em solo coesivo e corte íngreme o FS sai maior que o real."
: "profundidade em que o empuxo ativo de Rankine deixa de ser tração, <span class='eq'>z = 2c'/(γ·√Ka)</span> em solo homogêneo (camada a camada quando há mais de uma), limitada à metade da altura do círculo e ao nível d'água; " + (z.trinca === "agua" ? "trinca cheia d'água, com o empuxo ½·γw·z² no momento atuante" : "trinca seca") + ". "
+ (R ? "No círculo crítico: <b>" + e(R.z, 2) + " m</b>, em x = " + e(R.x, 2) + " m." + (D.fsSemTrinca != null ? " Sem a trinca o FS seria " + e(D.fsSemTrinca, 3) + "." : "") : "O círculo crítico deste caso não tem trinca."))
+ " Círculos com o centro abaixo da saída, impossíveis de girar, são recusados.</p>";
} else C += "<div class='cx'>Análise sem resultado: " + d(b(D.pendencias).join(" ")) + "</div>";
var S = n.muro;
if (y.muro) {
var T = p.muroEfetivo(y);
if (!S && q) S = q.verificar(T, p.contexto(y));
C += "<h2>3. Empuxo e muro de contenção</h2>";
C += "<p>Muro de <b>" + ({ gravidade: "gravidade", flexao: "flexão (L/T)", gabiao: "gabião" }[y.muro.tipo]) + "</b>: H = " + e(y.muro.H, 2) + " m · B = " + e(y.muro.B, 2) + " m · cota da base " + e(y.muro.cotaBase, 2) + " m. Teoria do empuxo: <b>" + (z.teoria === "coulomb" ? "Coulomb" : "Rankine") + "</b> (ativo" + (y.muro.passivo ? ", com passivo na frente (D = " + e(y.muro.D, 2) + " m)" : ", sem passivo") + ").</p>";
C += "<ul><li><b>Rankine:</b> <span class='eq'>Ka = tan²(45° − φ'/2); σ'h = Ka·σ'v − 2c'·√Ka</span> (sem tração) — " + j(t, "gersc") + "</li><li><b>Coulomb:</b> <span class='eq'>Ka = sen²(α+φ') / [sen²α·sen(α−δ)·(1+√(sen(φ'+δ)·sen(φ'−β)/(sen(α−δ)·sen(α+β))))²]</span>; resultante a δ da normal ao tardoz — " + j(t, "gersc") + "</li><li>Sobrecarga uniforme somada à tensão vertical; γ' abaixo do N.A. e empuxo hidrostático Ew = ½·γw·hw².</li></ul>";
if (S && S.ok) {
var U = S.tombamento, V = S.deslizamento, W = S.base, X = S.empuxo;
C += i(["Resultante do empuxo", "Valor"], [["Eh (horizontal)", e(X.Eh, 2) + " kN/m"], ["Ev (vertical)", e(X.Ev, 2) + " kN/m"], ["Ew (água)", e(X.Ew, 2) + " kN/m"], ["Ponto de aplicação (altura sobre a base)", e(X.yE, 2) + " m"]]);
function lin($, aa, ba, ca, da, ea) { return { fora: da === false, c: [$, "<span class='eq'>" + aa + "</span>", e(ba, 2), ca == null ? "<span class='ph'>[pendente]</span>" : e(ca, 2), da === true ? "atende" : (da === false ? "<span class='ph'>NÃO atende</span>" : "<span class='ph'>[sem critério]</span>")] }; }
C += "<h3>Verificações de estabilidade externa</h3>" + i(["Verificação", "Equação", "FS", "FS mín.", "Resultado"], [lin("Tombamento (em torno do pé)", "FS = ΣM<sub>res</sub> / ΣM<sub>sol</sub>", U.FS, U.min, U.ok), lin("Deslizamento na base", "FS = (ΣV·tgδ<sub>b</sub> + a·B' + Ep) / ΣH", V.FS, V.min, V.ok)], [2, 3]);
C += i(["Tensões na base", "Valor"], [["ΣV (já descontada a subpressão U = " + e(W.U || 0, 1) + " kN/m)", e(S.forcas.V, 2) + " kN/m"], ["Posição da resultante (x do pé)", e(W.x, 2) + " m"], ["Excentricidade e", e(W.e, 2) + " m — " + (W.nucleo ? "dentro do núcleo central (|e| ≤ B/6)" : "<span class='ph'>fora do núcleo central: contato parcial</span>")], ["σ no pé / no calcanhar", e(W.sigPe, 1) + " / " + e(W.sigCalcanhar, 1) + " kPa — máxima " + e(W.sigMax, 1) + " kPa no " + d(W.ladoMax)], ["σ admissível (NBR 6122:2022, dado do projetista)", W.sigAdm != null ? e(W.sigAdm, 1) + " kPa → " + (W.ok ? "atende" : "<span class='ph'>NÃO atende</span>") : "<span class='ph'>[pendente]</span>"]]);
var Y = q.global ? q.global(T, p.contexto(y), { metodo: G }) : null;
if (Y) C += "<p><b>Ruptura global</b> (mesmo motor de fatias do talude, com o muro como bloco rígido; o círculo passa por baixo da base ou atrás do muro): " + (Y.ok ? "FS = <b>" + e(Y.FS, 3) + "</b> · mínimo " + (z.fsGlobal != null ? e(z.fsGlobal, 2) : "<span class='ph'>[pendente]</span>") + (z.fsGlobal != null ? (Y.FS >= z.fsGlobal ? " → atende" : " → <span class='ph'>NÃO atende</span>") : "") + (Y.trinca ? " · trinca de tração de " + e(Y.trinca.z, 2) + " m no topo do aterro" : "") : "<span class='ph'>sem resultado: " + d(b(Y.pendencias).join(" ")) + "</span>") + "</p>";
b(S.avisos).forEach(function ($) { A.push("Aviso: " + $); });
}
b(S && S.pendencias).forEach(function ($) { if (A.indexOf($) < 0) A.push($); });
if (S && !S.ok) b(S.pendencias).forEach(function ($) { if (A.indexOf($) < 0) A.push($); });
} else C += "<h2>3. Empuxo e muro de contenção</h2><p class='nota'>Sem muro definido nesta seção.</p>";
var Z = n.sug; if (!Z && s && D.ok && D.status === "abaixo") { try { Z = s.sugerir(y); } catch ($) { Z = null; } }
if (Z && Z.ok && b(Z.opcoes).length) {
C += "<h2>4. Soluções para FS abaixo do mínimo</h2><div class='nota'>Cada opção foi recalculada pelo mesmo motor. Larguras de banqueta, inclinações, razões B/H e degraus são TENTATIVAS de pré-dimensionamento (editáveis), não valores de norma. Custo só com preço unitário informado; código SINAPI nunca é escolhido aqui.</div>";
C += i(["Opção", "Parâmetro", "FS resultante", "Atende", "Volume (m³/m)", "Custo"], Z.opcoes.map(function ($) { return { fora: !$.atende, c: [d($.titulo), $.atende ? d($.parametros && ($.parametros.inclinacao || ($.parametros.largura != null ? "banqueta " + e($.parametros.largura, 1) + " m" : $.parametros.rotulo)) || "") : "—", $.FS != null ? e($.FS, 3) : "—", $.atende ? "sim" : "<span class='ph'>não</span>", e($.volume, 2), $.custo && $.custo.total != null ? "R$ " + e($.custo.total, 2) : "<span class='ph'>[pendente]</span>"] }; }), [2, 4, 5]);
C += "<p>Ordenação: " + (Z.ordem === "custo" ? "pelo custo" : "pelo volume movimentado (faltam preços unitários)") + (Z.sugerida ? (Z.ordem === "custo" ? " — mais econômica entre as que atendem: <b>" : " — de menor volume movimentado entre as que atendem (NÃO é comparação de custo): <b>") + d(Z.sugerida) + "</b>." : ".") + "</p>";
b(Z.avisos).concat([].concat.apply([], Z.opcoes.map(function ($) { return b($.avisos); }))).forEach(function ($) { if (A.indexOf("Aviso: " + $) < 0) A.push("Aviso: " + $); });
}
C += "<h2>5. Quantitativos</h2>";
var _ = p.linhas(u); C += _.length ? i(["Item", "Un.", "Quantidade", "Código SINAPI"], _.map(function ($) { return [d($.item), $.unidade, e($.quantidade, 2), "<span class='ph'>[pendente]</span>"]; }), [2]) : "<p class='nota'>Sem quantitativos (nem perfil de projeto nem muro).</p>";
C += "<div class='nota'>Códigos SINAPI: <b>todos pendentes</b> — nenhum é escolhido pelo programa; vinculam-se no orçamento. Corte/aterro = área entre o perfil existente e o de projeto × comprimento.</div>";
C += "<h2>6. Verificação dos motores contra exemplos publicados</h2><table><thead><tr><th>Cálculo</th><th>Exemplo publicado</th><th>Situação</th></tr></thead><tbody>" +
"<tr><td>Fellenius / Bishop simplificado</td><td>" + j(t, "acads") + "<br>" + j(t, "yamagami") + "</td><td>conferido no teste automatizado (tools/test-infcontestab.js), com a tolerância declarada nele</td></tr>" +
"<tr><td>Empuxo de Rankine</td><td>" + j(t, "gersc") + "</td><td>conferido no teste (tools/test-infcontempuxo.js)</td></tr>" +
"<tr><td>Empuxo de Coulomb</td><td colspan='1'>sem exemplo numérico publicado lido</td><td>conferido contra o método da cunha de tentativas (independente) e contra Rankine quando δ=0 (" + j(t, "gersc") + ")</td></tr>" +
"<tr><td>Muro de gravidade (tombamento, deslizamento, tensões)</td><td><span class='ph'>exemplo resolvido publicado NÃO achado</span> (" + j(t, "gerscLivro") + ": amostra sem os números dos exemplos)</td><td><span class='ph'>paridade NÃO feita</span>: verificado por conta à mão rotulada como verificação, não como paridade</td></tr></tbody></table>";
if (B.length) C += "<h2>7. Conferências de consistência</h2>" + i(["Conferência", "Resultado"], B.map(function ($) { return { fora: !$.ok, c: [d($.nome), $.ok ? "ok" : "<span class='ph'>não fecha</span>"] }; }));
C += "<h2>8. Pendências e avisos</h2>" + (A.length ? "<ul>" + A.map(function ($) { return "<li class='ph'>" + d($) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>");
C += "<h2>9. O que este memorial NÃO abrange</h2><ul>" + k.map(function ($) { return "<li>" + d($) + "</li>"; }).join("") + "</ul>";
C += "<h2>Fontes</h2><ul>" + ["fellenius", "bishop", "gersc", "gerscLivro", "acads", "yamagami", "nbr11682", "nbr16920", "nbr6122"].map(function ($) { return "<li>" + j(t, $) + (t[$] && t[$].obs ? " — " + d(t[$].obs) : "") + "</li>"; }).join("") + "</ul></body></html>";
return { ok: true, html: C, titulo: "Memorial da contenção — " + u.nome, pendencias: A, naoAbrangidos: k.slice(), conferencias: B };
}
var m = { VERSAO: 1, gerar: l, NAO_ABRANGIDOS: k };
a.InfContMemorial = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
