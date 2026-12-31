/*RA:efdd470da386190c287b05f48a3fa235:9d1addd5a82b421ceb53e37fa567c812*/
(function (a) {
"use strict";
function b(N) { return Array.isArray(N) ? N : []; }
function c(N) { return N && typeof N === "object" && !Array.isArray(N) ? N : {}; }
function d(N) { return typeof N === "number" && isFinite(N); }
var e = " ";
function f(N) { return String(N == null ? "" : N).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = [];
function h(N, O) {
var P = N == null ? "" : String(N);
if (/\b(undefined|NaN|null|Infinity)\b/.test(P)) { g.push((O || "texto") + ": " + P.slice(0, 80)); P = P.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]"); }
return f(P);
}
function i(N, O) {
if (!d(N)) return "—";
var P = Math.pow(10, O == null ? 0 : O), Q = (Math.round(N * P) / P).toFixed(O == null ? 0 : O);
return Q.replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function j(N, O, P) { return d(N) ? i(N, O) + e + P : "—"; }
function k(N) {
if (N === "ok") return '<span class="ok">OK</span>';
if (N === "reprovado") return '<span class="falha">NÃO ATENDE</span>';
return '<span class="pend">NÃO VERIFICADO</span>';
}
function l(N) {
N = c(N);
if (!N.chave && !N.norma && !N.titulo) return "—";
return h([N.titulo || N.norma, N.edicao ? "ed. " + N.edicao : "", N.pagina ? "p. " + N.pagina : ""].filter(Boolean).join(", "), "fonte") + " <i>(" + (N.tipo === "primaria" ? "primária" : (N.tipo === "secundaria" ? "SECUNDÁRIA" : "não informado")) + ")</i>";
}
function m(N, O) { N = b(N); return N.length ? "<ol class=\"regras\">" + N.map(function (P) { return "<li>" + h(P, O) + "</li>"; }).join("") + "</ol>" : ""; }
function n() { this.nTab = 0; this.conf = []; this.avisos = []; }
n.prototype.tab = function (N, O, P, Q) {
if (!P.length) return Q ? '<p class="nota">' + Q + "</p>" : "";
this.nTab++;
return '<table class="t"><caption><b>Tabela ' + this.nTab + "</b> — " + N + "</caption><thead><tr>" + O.map(function (R) { return "<th>" + R + "</th>"; }).join("") +
"</tr></thead><tbody>" + P.map(function (R) { return "<tr" + (R.cls ? ' class="' + R.cls + '"' : "") + ">" + R.c.map(function (S) { return "<td>" + (S == null ? "" : S) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
};
n.prototype.conferir = function (N, O, P) { this.conf.push({ id: N, ok: !!O, texto: P }); if (!O) this.avisos.push("Conferência falhou — " + P); };
function o(N, O) { return { c: N, cls: O === "reprovado" ? "linha-falha" : (O === "pendente" ? "linha-alerta" : "") }; }
function p(N, O) { return '<div class="caixa' + (O ? " " + O : "") + '">' + N + "</div>"; }
var q = [
{ id: "objeto", titulo: "Objeto e situação do cálculo" },
{ id: "normas", titulo: "Normas e tabelas utilizadas, com tipo de fonte" },
{ id: "premissas", titulo: "Premissas, condições de projeto e decisões" },
{ id: "confirmacoes", titulo: "Confirmações do responsável técnico" },
{ id: "carga", titulo: "Carga térmica por ambiente" },
{ id: "escolha", titulo: "Escolha da solução, justificada" },
{ id: "equipamento", titulo: "Equipamento" },
{ id: "rede", titulo: "Rede frigorígena e dreno" },
{ id: "posicao", titulo: "Posição da condensadora, elétrica e suporte" },
{ id: "centrais", titulo: "Soluções centrais (multi-split, VRF)" },
{ id: "verificacoes", titulo: "Verificações" },
{ id: "pendencias", titulo: "Avisos e pendências" },
{ id: "termo", titulo: "Responsabilidade técnica" }
];
function r(N, O) {
return { r: N, op: O || {}, am: b(N.ambientes), cl: b(N.ambientes).filter(function (P) { return P.climatizar !== false; }) };
}
function s(N) { return N.r.fixture === true ? p("<b>TABELAS DE TESTE — NÃO É NORMA.</b> Este resultado não pode ir a memorial assinado.", "erro") : ""; }
function t(N, O) {
var P = N.r, Q = c(P.resumo), R = c(N.op.obra);
var S = s(N);
S += "<p>Memorial do dimensionamento da climatização" + (R.nome ? " da obra <b>" + h(R.nome, "obra") + "</b>" : "") + ": " + i(Q.ambientes != null ? Q.ambientes : N.am.length) + " ambiente(s), " + i(Q.climatizados != null ? Q.climatizados : N.cl.length) + " climatizado(s), carga requerida total " +
j(Q.carga_BTUh, 0, "BTU/h") + ".</p>";
S += "<p>Situação: " + (P.ok ? k("ok") : k("pendente")) + " — " + (P.ok ? "cálculo completo." : "há pendências ou erros; o que não foi verificado está listado na seção de pendências e NÃO deve ser lido como atendido.") + "</p>";
return S;
}
function u(N) {
return N.some(function (O) { O = c(O); return /\bRE\s*(-\s*)?(n[ºo.]*\s*)?9(\/2003|,)/i.test([O.titulo, O.norma, O.doc].join(" ")) || /Resolução-RE nº 9\b/i.test(String(O.doc || "")); })
? "<p><b>Atenção:</b> a Resolução-RE nº 9/2003 da Anvisa foi revogada pela RDC 886/2024. Os valores dela aparecem neste memorial como critério de projeto, não como exigência em vigor.</p>" : "";
}
function v(N, O) {
var P = b(N.r.normas);
return u(P) + O.tab("Tabelas de norma, catálogo e literatura usados", ["Fonte", "Edição", "Documento", "Tipo"],
P.map(function (Q) { Q = c(Q); return o([h(Q.titulo || Q.norma || Q.chave, "normas"), h(Q.edicao || "—", "normas"), h(Q.doc || "—", "normas"), Q.tipo === "primaria" ? "primária" : (Q.tipo === "secundaria" ? "<b>SECUNDÁRIA</b>" : "não informado")]); }),
"Nenhuma tabela de norma carregada no cálculo (<b>não verificado</b>).");
}
function w(N, O) {
var P = N.r, Q = c(c(P.condicoes).externa), R = c(c(P.condicoes).interna), S = "";
S += O.tab("Condições de projeto", ["Condição", "Valores", "Origem / fonte"], [
o(["Externa — " + h(Q.estacao || "não verificado", "cond"), "TBS " + j(Q.tbs_C, 1, "°C") + " · TBU " + j(Q.tbu_C, 1, "°C") + " · altitude " + j(Q.altitude_m, 0, "m") + (Q.percentil != null ? " · percentil " + h(Q.percentil, "cond") + " %" : ""), l(Q.fonte)], Q.tbs_C == null ? "pendente" : "ok"),
o(["Interna", "TBS " + j(R.tbs_C, 1, "°C") + " · UR " + j(R.ur_pct, 1, "%"), h(R.origem || "—", "cond")], R.tbs_C == null ? "pendente" : "ok")
]);
S += O.tab("Premissas e decisões de engenharia", ["Item", "Valor", "Origem"],
b(P.premissas).filter(function (T) { return c(T).origem !== "confirmacao_rt"; }).map(function (T) { T = c(T); return o([h(T.item, "premissa"), h(T.valor, "premissa"), h(T.origem || "—", "premissa") + (T.fonte ? "; " + h(typeof T.fonte === "string" ? T.fonte : (c(T.fonte).titulo || c(T.fonte).chave), "premissa") : "")]); }),
"Nenhuma premissa registrada no resultado.");
return S;
}
function x(N, O) {
var P = b(N.r.premissas).filter(function (Q) { return c(Q).origem === "confirmacao_rt"; });
if (!P.length) return "<p>O responsável técnico não registrou confirmações (por exemplo, divergência alta entre a carga por componentes e a regra de fabricante).</p>";
return "<p>Itens que o cálculo não confere e que o responsável técnico assume, com a justificativa e o nome de quem responde:</p>" +
O.tab("Confirmações do RT", ["Item", "Justificativa e responsável"], P.map(function (Q) { Q = c(Q); return o([h(Q.item, "confirmações"), h(Q.valor, "confirmações")]); }), "");
}
function y(N, O) {
var P = "";
N.am.forEach(function (Q) {
var R = Q.carga;
P += "<h3>" + h(Q.nome, "carga") + " <small>(" + h(Q.uso || "—", "carga") + ", " + j(Q.area_m2, 1, "m²") + ")</small></h3>";
if (Q.climatizar === false) { P += "<p>Ambiente <b>não climatizado</b> por decisão do projeto.</p>"; return; }
if (!R) { P += "<p><b>Não verificado:</b> sem carga calculada para este ambiente.</p>"; return; }
P += "<p>Base adotada: <b>" + h(R.base || "não verificado", "carga") + "</b> · situação " + k(R.status === "ok" ? "ok" : "pendente") +
" · sensível " + j(R.sensivel_W, 0, "W") + " · latente " + j(R.latente_W, 0, "W") + " · total " + j(R.total_BTUh, 0, "BTU/h") + " (" + j(R.total_TR, 2, "TR") + ") · <b>requerida " + j(R.requerida_BTUh, 0, "BTU/h") + "</b>.</p>";
P += O.tab("Componentes da carga — " + h(Q.nome, "carga"), ["Componente", "Alvo", "Sensível (W)", "Latente (W)", "Passos", "Fonte"],
b(R.componentes).map(function (T) {
var U = T.status === "pendente" ? "<br><b>não verificado: falta</b> " + b(T.pendencias).map(function (V) { return "<code>" + h(V, "carga") + "</code>"; }).join(", ") : "";
return o([h(T.tipo, "carga"), h(T.alvo, "carga"), i(T.sensivel_W, 0), i(T.latente_W, 0), b(T.passos).map(function (V) { return h(V, "carga"); }).join("<br>") + U, l(T.fonte)], T.status);
}), "Sem componentes calculados (<b>não verificado</b>).");
var S = c(R.rapida);
P += O.tab("Estimativa por regra de fabricante — " + h(Q.nome, "carga"), ["Fabricante", "BTU/h", "Passos", "Fonte"],
b(S.regras).map(function (T) { return o([h(T.fabricante, "carga"), i(T.BTUh, 0), b(T.passos).map(function (U) { return h(U, "carga"); }).join("<br>"), l(T.fonte)]); }));
if (S.faixaAshrae) P += "<p>Faixa de referência (ASHRAE, estimativa): " + j(S.faixaAshrae.BTUh_de, 0, "BTU/h") + " a " + j(S.faixaAshrae.BTUh_a, 0, "BTU/h") + (d(S.divergencia_pct) ? "; divergência entre as regras " + j(S.divergencia_pct, 1, "%") : "") + ".</p>";
});
return P || "<p>Sem ambientes no resultado.</p>";
}
function z(N, O) {
var P = "";
N.cl.forEach(function (Q) {
var R = Q.escolha;
P += "<h3>" + h(Q.nome, "escolha") + "</h3>";
P += O.tab("Soluções avaliadas — " + h(Q.nome, "escolha"), ["Solução", "Viável", "Justificativa", "Impedimentos"],
b(Q.solucoes).map(function (S) { return o([h(S.nome || S.tipo, "escolha") + (R && R.tipo === S.tipo ? " <b>(escolhida)</b>" : ""), S.viavel ? "sim" : "não", b(S.justificativa).map(function (T) { return h(T, "escolha"); }).join("<br>"), b(S.impedimentos).map(function (T) { return h(T, "escolha"); }).join("<br>") || "—"], S.viavel ? "ok" : "pendente"); }),
"Nenhuma solução avaliada (<b>não verificado</b>).");
P += R ? "<p>Escolha: <b>" + h(R.tipo, "escolha") + "</b>.</p>" : "<p><b>Não verificado:</b> nenhuma solução escolhida (ver pendências).</p>";
});
return P || "<p>Sem ambientes climatizados.</p>";
}
function A(N, O) {
return O.tab("Equipamento por ambiente (catálogo)", ["Ambiente", "Tipo", "Fabricante", "Evaporadora / condensadora", "Capacidade (BTU/h)", "Carga requerida (BTU/h)", "Situação"],
N.cl.map(function (P) {
var Q = P.escolha, R = Q && Q.equipamento, S = P.carga && P.carga.requerida_BTUh, T = R && d(R.capacidade_BTUh) && d(S) && R.capacidade_BTUh >= S && Q.equipamentoStatus !== "pendente";
return o([h(P.nome, "equip"), Q ? h(Q.tipo, "equip") : "—", R ? h(R.fabricante, "equip") : "<b>não verificado</b>", R ? h(R.evaporadora, "equip") + " / " + h(R.condensadora, "equip") : "—", R ? i(R.capacidade_BTUh, 0) : "—", i(S, 0), k(T ? "ok" : "pendente")], T ? "ok" : "pendente");
}), "Nenhum ambiente climatizado.");
}
function B(N, O) {
var P = "";
N.cl.forEach(function (Q) {
var R = Q.escolha, S = R && R.rede, T = R && R.dreno;
if (!R) return;
P += "<h3>" + h(Q.nome, "rede") + "</h3>";
if (S) P += "<p>Linha frigorígena: líquido " + j(S.liquido_mm, 2, "mm") + " · sucção " + j(S.succao_mm, 2, "mm") + " · comprimento " + j(S.comprimento_m, 2, "m") + " · " + i(S.conexoes, 0) + " conexão(ões) · desnível " + j(S.desnivel_m, 2, "m") +
" · isolamento " + (c(S.isolamento).status === "ok" ? j(c(S.isolamento).espessura_mm, 1, "mm") : "<b>não verificado</b>") + " (origem do diâmetro: " + h(S.origem || "—", "rede") + ").</p>" +
O.tab("Verificações da linha — " + h(Q.nome, "rede"), ["Verificação", "Valor", "Limite", "Situação", "Passos"], b(S.verificacoes).map(function (U) { return o([h(U.nome, "rede"), i(U.valor, 2) + e + h(U.unidade || "", "rede"), d(U.limite) ? i(U.limite, 2) : "—", k(U.status), b(U.passos).map(function (V) { return h(V, "rede"); }).join("<br>")], U.status); }));
else P += "<p><b>Não verificado:</b> linha frigorígena não calculada.</p>";
P += T ? "<p>Dreno de condensado: " + h(typeof T === "string" ? T : (T.destino || T.tipo || JSON.stringify(T)), "dreno") + ".</p>" : "<p>Dreno de condensado: <b>não verificado</b> (destino não definido).</p>";
});
return P || "<p>Sem rede calculada.</p>";
}
function C(N, O) {
return O.tab("Condensadora, alimentação elétrica e suporte", ["Ambiente", "Condensadora (x; y; z) m", "Montagem", "Alimentação", "Disjuntor / cabo", "Suporte"],
N.cl.map(function (P) {
var Q = P.escolha || {}, R = c(Q.condensadora), S = c(Q.eletrica), T = Q.suporte;
var U = d(R.x) ? i(R.x, 2) + "; " + i(R.y, 2) + "; " + i(R.z, 2) : "<b>não verificado</b>";
var V = d(S.disjuntor_A) ? j(S.disjuntor_A, 0, "A") + " / " + h(S.caboAlimentacao || "—", "elet") : "<b>não verificado: falta</b> disjuntor e cabo (catálogo)";
return o([h(P.nome, "pos"), U, h(R.tipo || c(Q.condensadora).montagem || "—", "pos"), h(S.alimentacao || "—", "pos"), V, T ? h(typeof T === "string" ? T : JSON.stringify(T), "pos") : "—"], d(R.x) ? "ok" : "pendente");
}), "Nenhum ambiente climatizado.");
}
function D(N, O) {
return O.tab("Alternativas centrais", ["Tipo", "Ambientes", "Carga (BTU/h)", "Simultaneidade", "Condensadoras", "Fachada evitada", "Justificativa"],
b(N.r.centrais).map(function (P) { return o([h(P.nome || P.tipo, "central"), b(P.ambientes).map(function (Q) { return h(Q, "central"); }).join(", "), i(P.carga_BTUh, 0), h(P.simultaneidade, "central") + (P.simultaneidadeOrigem ? " (" + h(P.simultaneidadeOrigem, "central") + ")" : ""), i(P.condensadoras, 0), i(P.fachadaEvitada, 0), b(P.justificativa).map(function (Q) { return h(Q, "central"); }).join("<br>")], P.recomendada ? "ok" : ""); }),
"Nenhuma alternativa central avaliada.");
}
function E(N, O) {
var P = b(N.r.verificacoes);
return O.tab("Verificações com passos", ["Id", "Alvo", "Verificação", "Valor", "Limite", "Situação", "Passos"],
P.map(function (Q) { return o([h(Q.id, "verif"), h(Q.alvo, "verif"), h(Q.nome, "verif"), Q.status === "pendente" || !d(Q.valor) ? "não verificado" : i(Q.valor, 2) + e + h(Q.unidade || "", "verif"), d(Q.limite) ? i(Q.limite, 2) : "—", k(Q.status), b(Q.passos).map(function (R) { return h(R, "verif"); }).join("<br>")], Q.status); }),
"O resultado não trouxe verificações.");
}
function F(N, O) {
var P = N.r, Q = "";
Q += O.tab("Avisos", ["Gravidade", "Aviso", "Como corrigir"], b(P.avisos).map(function (S) { return o([h(S.gravidade, "aviso"), h(S.texto, "aviso"), h(c(S.corrigir).texto || "—", "aviso")], S.gravidade === "erro" ? "reprovado" : "pendente"); }), "Nenhum aviso.");
var R = b(P.pendencias);
Q += R.length ? O.tab("Não verificado: falta informação (" + R.length + ")", ["Chave", "Motivo", "Usado em"], R.map(function (S) { return o(["<b>não verificado: falta</b> <code>" + h(S.chave, "pend") + "</code>", h(S.motivo, "pend"), b(S.usadoEm).map(function (T) { return h(T, "pend"); }).join("; ") || "—"], "pendente"); })) : "<p>Nenhuma pendência de norma ou de entrada.</p>";
b(P.requisitos).length && (Q += O.tab("Requisitos do modelo ainda não aceitos", ["Item", "Motivo", "Onde"], b(P.requisitos).map(function (S) { return o([h(S.item, "req"), h(S.motivo, "req"), h(S.onde, "req")], "pendente"); })));
return Q;
}
function G(N, O) { var P = N == null ? "" : String(N).trim(); return P ? f(P) : '<span class="ph">[' + f(O) + "]</span>"; }
function H(N) {
var O = c(N.op.responsavel);
return "<p>Responsável técnico: " + G(O.nome, "RESPONSÁVEL TÉCNICO") + " — CREA " + G(O.crea, "CREA") + ".</p><p>Este memorial reproduz o resultado do dimensionamento, com fonte e passos. Antes de emitir, o responsável técnico confere o que consta como <b>não verificado</b>, as fontes secundárias e as estimativas de fabricante.</p>";
}
function I() {
return "body{font:13px/1.45 Arial,Helvetica,sans-serif;max-width:960px;margin:24px auto;padding:0 16px;color:#111}h1{font-size:20px}h2{font-size:16px;border-bottom:2px solid #0b3d5c;padding-bottom:3px;margin-top:26px}h3{font-size:14px}" +
"table.t{border-collapse:collapse;width:100%;margin:8px 0;font-size:12px}table.t th,table.t td{border:1px solid #999;padding:3px 6px;vertical-align:top;text-align:left}table.t th{background:#0b3d5c;color:#fff}caption{text-align:left;margin-bottom:3px}" +
".ok{color:#1b7a3a;font-weight:700}.falha{color:#b00020;font-weight:700}.pend{color:#9a6700;font-weight:700}.ph{color:#c00000}.nota{font-size:12px;opacity:.85}.linha-falha{background:#fde7ea}.linha-alerta{background:#fff6dd}" +
".caixa{border:1px solid #999;border-radius:6px;padding:8px 10px;margin:8px 0}.caixa.erro{border-color:#b00020;background:#fde7ea}.regras{margin:4px 0;padding-left:20px}@page{size:A4;margin:16mm}";
}
function J(N, O) {
O = O || {};
g = [];
if (!N || typeof N !== "object" || !Array.isArray(N.ambientes)) return { ok: false, motivo: "Sem resultado de climatização para gerar o memorial.", html: "", titulo: "", secoes: [], tabelas: 0, avisos: [], conferencias: [] };
var P = r(N, O), Q = new n(), R = c(O.documento);
var S = { objeto: t, normas: v, premissas: w, confirmacoes: x, carga: y, escolha: z, equipamento: A, rede: B, posicao: C, centrais: D, verificacoes: E, pendencias: F, termo: H };
var T = q.map(function (X, Y) {
var Z;
try { Z = S[X.id](P, Q); } catch (_) { Q.avisos.push("Seção " + (Y + 1) + " (" + X.titulo + ") gerada com erro: " + (_ && _.message)); Z = p("<b>Esta seção não pôde ser gerada:</b> " + f(_ && _.message), "erro"); }
return '<section id="sec-' + X.id + '"><h2>' + (Y + 1) + ". " + f(X.titulo) + "</h2>" + Z + "</section>";
}).join("");
Q.conferir("ambientes", P.am.every(function (X) { return T.indexOf(h(X.nome)) >= 0; }), "todos os " + P.am.length + " ambientes do resultado aparecem no memorial");
Q.conferir("verificacoes", b(N.verificacoes).every(function (X) { return T.indexOf(f(X.id)) >= 0; }), "todas as " + b(N.verificacoes).length + " verificações do resultado aparecem no memorial");
Q.conferir("pendencias", b(N.pendencias).every(function (X) { return T.indexOf(f(X.chave)) >= 0; }), "toda pendência do resultado aparece como 'não verificado: falta'");
Q.conferir("fixture", N.fixture !== true || T.indexOf("TABELAS DE TESTE") >= 0, "resultado de fixture leva o selo de tabelas de teste");
Q.conferir("textos", g.length === 0, "textos sem valor indefinido" + (g.length ? ": " + g.length + " ocorrência(s)" : ""));
var U = '<section id="sec-conferencias"><h2>Conferências internas</h2><ul>' + Q.conf.map(function (X) { return "<li>" + (X.ok ? '<span class="ok">verdadeira</span>' : '<span class="falha">FALSA</span>') + " — " + f(X.texto) + "</li>"; }).join("") + "</ul>" +
(Q.avisos.length ? p("<b>Divergências:</b><ul>" + Q.avisos.map(function (X) { return "<li>" + f(X) + "</li>"; }).join("") + "</ul>", "erro") : "<p>Todas as conferências internas passaram.</p>") + "</section>";
var V = "Memorial de cálculo — Climatização" + (c(O.obra).nome ? " — " + c(O.obra).nome : "");
var W = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + f(V) + "</title><style>" + I() + "</style></head><body><h1>" + f(V) + "</h1>" + (c(O.empresa).nome ? "<p class=\"nota\">" + f(O.empresa.nome) + (O.empresa.cnpj ? " — CNPJ " + f(O.empresa.cnpj) : "") + "</p>" : "") + "<p class=\"nota\">Documento " + f(R.numero || "") + " " + f(R.revisao || "R00") + "</p>" + T + U + "</body></html>";
return { ok: true, html: W, titulo: V, secoes: q.map(function (X, Y) { return { id: X.id, numero: Y + 1, titulo: X.titulo }; }), tabelas: Q.nTab, avisos: Q.avisos.slice(), conferencias: Q.conf.slice() };
}
var K = { termo: 1 };
function L(N, O, P) {
O = O || {}; P = P || {};
g = [];
if (!N || typeof N !== "object" || !Array.isArray(N.ambientes)) return { ok: false, motivo: "Sem resultado de climatização.", html: "", tabelas: 0, conferencias: [], avisos: [], pendencias: 0, reprovadas: 0, situacao: "ausente" };
var Q = r(N, O), R = new n(), S = 0, T = P.prefixo ? String(P.prefixo) + "." : "";
R.nTab = typeof P.tabela === "number" && isFinite(P.tabela) ? P.tabela : 0;
var U = { objeto: t, normas: v, premissas: w, confirmacoes: x, carga: y, escolha: z, equipamento: A, rede: B, posicao: C, centrais: D, verificacoes: E, pendencias: F };
var V = q.filter(function (Y) { return !K[Y.id]; }).map(function (Y) {
var Z; S++;
try { Z = U[Y.id](Q, R); } catch (_) { R.avisos.push("Climatização — " + Y.titulo + " gerada com erro: " + (_ && _.message)); Z = p("<b>Esta parte não pôde ser gerada:</b> " + f(_ && _.message), "erro"); }
return '<h3 id="clim-' + Y.id + '">' + f(T + S) + " " + f(Y.titulo) + "</h3>" + Z;
}).join("");
R.conferir("clima-ambientes", Q.am.every(function (Y) { return V.indexOf(h(Y.nome)) >= 0; }), "climatização: todos os " + Q.am.length + " ambientes do resultado aparecem no memorial");
R.conferir("clima-verificacoes", b(N.verificacoes).every(function (Y) { return V.indexOf(f(Y.id)) >= 0; }), "climatização: todas as " + b(N.verificacoes).length + " verificações aparecem no memorial");
R.conferir("clima-pendencias", b(N.pendencias).every(function (Y) { return V.indexOf(f(Y.chave)) >= 0; }), "climatização: toda pendência aparece como 'não verificado: falta'");
R.conferir("clima-textos", g.length === 0, "climatização: textos sem valor indefinido" + (g.length ? ": " + g.length + " ocorrência(s)" : ""));
var W = b(N.verificacoes).filter(function (Y) { return Y.status === "reprovado"; }).length + b(N.avisos).filter(function (Y) { return Y && Y.gravidade === "erro"; }).length;
var X = b(N.pendencias).length + b(N.verificacoes).filter(function (Y) { return Y.status === "pendente"; }).length;
return { ok: true, html: V, tabelas: R.nTab, conferencias: R.conf.slice(), avisos: R.avisos.slice(), pendencias: X, reprovadas: W,
situacao: N.fixture === true ? "fixture" : (W ? "reprovado" : (X || N.ok !== true ? "pendente" : "ok")) };
}
var M = { gerar: J, corpo: L, SECOES: q };
a.ClimMemorial = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
