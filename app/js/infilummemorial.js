/*RA:f81d4b1cb84be0d4c5c9e85684540f05:dd8e5544d4c9b8fd88598c819708d950*/
(function (a) {
"use strict";
function b(l) { return Array.isArray(l) ? l : []; }
function c(l) { return typeof l === "number" && isFinite(l); }
function d(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(l, m) { return l != null && l !== "" && c(Number(l)) ? (Math.round(Number(l) * Math.pow(10, m)) / Math.pow(10, m)).toFixed(m).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
function f(l, m) { var n = l == null ? "" : String(l).trim(); return n ? d(n) : '<span class="ph">[' + d(m) + "]</span>"; }
function g() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#fbf7f0;padding:0 4px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}";
}
function h(l, m, n) {
var o = "<table><thead><tr>"; l.forEach(function (p, q) { o += "<th" + (n && n.indexOf(q) >= 0 ? ' class="n"' : "") + ">" + d(p) + "</th>"; }); o += "</tr></thead><tbody>";
m.forEach(function (p) { o += "<tr>"; p.forEach(function (q, r) { o += "<td" + (n && n.indexOf(r) >= 0 ? ' class="n"' : "") + ">" + q + "</td>"; }); o += "</tr>"; });
return o + "</tbody></table>";
}
var i = [
"Verificação contra a ABNT NBR 5101: a norma não está na biblioteca da RA. A classe da via, os níveis mínimos de iluminância e de uniformidade são PREMISSAS INFORMADAS pelo projetista, com a fonte que ele digitou, e o resultado é \"não verificado contra a norma\".",
"Luminância da pista (cd/m²), ofuscamento (TI) e razão de entorno: o programa calcula só a iluminância horizontal (E) e as uniformidades U0 = Emin/Emed e Emin/Emax.",
"Efeito de obstáculos (árvores, edificações, topografia) sobre a luz: a grade é calculada sobre plano horizontal, sem sombras. Acessos e árvores entram só como pontos a evitar no posicionamento dos postes.",
"Dimensionamento mecânico do poste (vento, fundação), proteção (disjuntor, DR, aterramento) e a reatância do circuito: a queda de tensão considera só a resistência do condutor.",
"Dados da concessionária (tensão, limite de postes por circuito, queda máxima, tipo de rede) e o ponto de entrega: informados pelo projetista; o programa não os preenche.",
"Códigos SINAPI: nenhum é escolhido automaticamente; cada linha vai ao orçamento como PENDENTE."
];
function j(l, m) {
m = m || {}; l = l || {};
var n = l.ilum, o = m.obra || {}, p = m.documento || {}, q = m.responsavel || {}, r = [], s;
if (!n || !n.ok || !n.op || !n.postes) return { ok: false, motivo: "Sem iluminação resolvida para documentar." };
var t = n.op, u = t.fot || null, v = n.fotometria || {}, w = n.rede || {}, x = n.postes.postes, y = w.quantitativos || null;
b(n.pendencias).forEach(function (z) { if (r.indexOf(z) < 0) r.push(z); });
b(n.avisos).forEach(function (z) { if (r.indexOf("Aviso: " + z) < 0) r.push("Aviso: " + z); });
s = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da iluminação viária</title><style>" + g() + "</style></head><body>";
s += "<h1>Memorial de cálculo — iluminação viária</h1><div class='nota'>Documento " + f(p.numero, "nº do documento") + " · revisão " + f(p.revisao, "revisão") + " · " + f(p.data, "data") + " · " + f(p.situacao, "situação") + "</div>";
s += h(["Obra", "Local", "Proprietário"], [[f(o.nome, "nome da obra"), f((o.endereco || "") + (o.cidade ? " — " + o.cidade : ""), "endereço"), f(o.proprietario, "proprietário")]]);
s += "<div class='cx'><b>Norma:</b> este cálculo está <b>NÃO VERIFICADO contra a norma</b> (ABNT NBR 5101 não consta da biblioteca da RA). Os valores de referência abaixo são os informados pelo projetista, com a fonte que ele indicou.</div>";
s += "<h2>1. Objetivo e dados de entrada</h2><p>Posicionar os postes de iluminação do eixo <b>" + d(t.eixoId) + "</b> (" + d(n.nome) + ") e calcular a iluminância horizontal ponto a ponto sobre a pista e as calçadas.</p>";
s += h(["Grandeza", "Valor", "Origem"], [
["Disposição", d(t.disposicao) + (t.disposicao !== "bilateral" ? " (lado " + d(t.lado) + ")" : ""), "escolha do projetista"],
["Espaçamento (m)", e(t.espacamento, 2), "informado"], ["Recuo da borda da pista ao poste (m)", e(t.recuo, 2), "informado"], ["Altura de montagem H (m)", e(t.altura, 2), "informado"], ["Projeção do braço (m)", e(t.braco, 2), "informado"], ["Inclinação da luminária (graus)", e(t.inclinacao || 0, 1), "informado (0 = nadir sob a luminária)"],
["Pista: esquerda / direita (m)", e(n.postes.semiPista.E, 2) + " / " + e(n.postes.semiPista.D, 2), "seção do eixo (INF-3) ou valor informado"], ["Calçadas: esquerda / direita (m)", e(t.larguraCalcE || 0, 2) + " / " + e(t.larguraCalcD || 0, 2), "informado"],
["Fator de manutenção", c(t.fm) ? e(t.fm, 2) : "<span class='ph'>[pendente]</span>", "informado pelo projetista"]], [1]);
s += "<h2>2. Postes</h2><p>" + x.length + " postes, a partir do início do trecho, no espaçamento informado. Cada poste é deslocado em passos de 0,25 m (até o máximo informado, padrão S/4) quando cai sobre um ponto a evitar (acesso de lote, árvore); sem folga, é mantido no lugar e o conflito vai para as pendências.</p>";
s += h(["Nº", "Estaca (m)", "Lado", "Deslocamento (m)", "Situação"], x.slice(0, 60).map(function (z) { return [String(z.n), e(z.s, 2), d(z.lado), e(z.desloc, 2), z.conflita ? "<span class='ph'>conflita com ponto a evitar</span>" : "ok"]; }), [1, 3]);
if (x.length > 60) s += "<p class='nota'>(" + (x.length - 60) + " postes a mais omitidos nesta tabela; ver a prancha.)</p>";
s += "<h2>3. Luminária</h2>";
if (u) s += h(["Grandeza", "Valor"], [["Arquivo fotométrico", d(u.nome) + " (" + d(u.formato) + ")"], ["Simetria", d(u.simetria)], ["Fluxo do arquivo (lm)", e(u.lm, 0)], ["Fluxo usado (lm)", c(t.lmReal) ? e(t.lmReal, 0) : e(u.lm, 0)], ["Potência de entrada (W)", e(u.pot, 0)], ["Pontos da matriz (γ × C)", u.angV.length + " × " + u.angH.length]], [1]) + "<p class='nota'>A curva é a do arquivo carregado pelo projetista (IES LM-63 ou LDT); entre os pontos da matriz a intensidade é interpolada linearmente. Nenhuma luminária genérica é usada.</p>";
else s += "<p class='ph'>[pendente] arquivo fotométrico (IES/LDT) da luminária: sem ele não há cálculo.</p>";
s += "<h2>4. Método de cálculo</h2><p>Iluminância horizontal em cada ponto da grade, somando todas as luminárias: <span class='eq'>E = Σ I(γ, C) · cos³γ / H²</span> (γ = ângulo a partir do nadir; com inclinação θ da luminária, usa-se E = I · (H/d)/d², d = distância ao foco, que coincide com a forma anterior em θ = 0). Os valores mantidos são <span class='eq'>E<sub>mantido</sub> = E<sub>inicial</sub> · F<sub>m</sub></span>. Convenção: C0 no sentido das estacas crescentes para o poste esquerdo, C90 para a rua, e o poste direito é a mesma luminária girada 180°.</p>";
s += "<p class='nota'>A janela de cálculo é um período completo do espaçamento no meio da fila (evita o efeito de ponta). Grade de " + e(t.passoGrade || 1, 2) + " m sobre cada região.</p>";
s += "<h2>5. Resultados</h2>";
if (v.ok) {
s += h(["Região", "Pontos", "E<sub>med</sub> (lx)", "E<sub>min</sub> (lx)", "E<sub>max</sub> (lx)", "U<sub>0</sub> = Emin/Emed", "Emin/Emax"], v.grade.map(function (z) { var A = z.mantido || z.ini; return [d(z.rotulo) + (z.mantido ? " (mantido)" : " (inicial)"), String(z.ini ? z.ini.n : 0), e(A && A.Emed, 2), e(A && A.Emin, 2), e(A && A.Emax, 2), e(A && A.U0, 3), e(A && A.Uh, 3)]; }), [1, 2, 3, 4, 5, 6]);
[v.verificacao.pista, v.verificacao.calcE, v.verificacao.calcD].forEach(function (z) { if (z) s += "<div class='cx " + (z.status === "atende-informado" ? "ok" : "") + "'>" + b(z.linhas).map(d).join("<br>") + "</div>"; });
s += "<p class='nota'>Requisitos usados (informados): " + (t.requisito && (t.requisito.EmedMin != null || t.requisito.U0Min != null) ? "pista — E<sub>med</sub> ≥ " + e(t.requisito.EmedMin, 1) + " lx, U<sub>0</sub> ≥ " + e(t.requisito.U0Min, 2) + ", classe " + f(t.requisito.classe, "classe") + ", fonte: " + f(t.requisito.fonte, "fonte") : "<span class='ph'>[pendente]</span> nenhum requisito informado") + ".</p>";
} else s += "<p class='ph'>[pendente] " + d(b(v.pendencias)[0] || "cálculo fotométrico não executado") + "</p>";
s += "<h2>6. Rede elétrica</h2>";
if (w.ok) {
s += "<p>Circuitos de até " + f(t.rede && t.rede.maxPostes, "máx. de postes") + " postes, alimentados no 1º poste (premissa). Queda de tensão: <span class='eq'>ΔU = k · ρ · L · I · cosφ / S</span> por trecho, com k = 2 (monofásico) ou √3 (trifásico) e I a corrente que passa pelo trecho (postes a jusante). Reatância desprezada.</p>";
s += h(["Circuito", "Postes", "L (m)", "I (A)", "ΔU (%)", "Situação"], b(w.circuitos).map(function (z) { return [String(z.n), z.postes.length + " (" + z.postes.slice(0, 12).join(", ") + (z.postes.length > 12 ? "..." : "") + ")", e(z.comprimento, 1), e(z.corrente, 2), e(z.dUpct, 2), z.status === "atende-informado" ? "atende o limite informado" : (z.status === "nao-atende-informado" ? "<b>não atende</b> o limite informado" : (z.status === "sem-limite" ? "sem limite informado" : "<span class='ph'>[pendente]</span>"))]; }), [2, 3, 4]);
} else s += "<p class='ph'>[pendente] rede não calculada: " + d(b(w.pendencias)[0] || "faltam postes") + "</p>";
if (y) s += "<h2>7. Quantitativos</h2>" + h(["Item", "Quantidade"], [["Postes (un)", String(y.postes)], ["Braços (un)", String(y.bracos)], ["Luminárias (un)", String(y.luminarias)], ["Relés fotoelétricos (un, 1 por circuito)", String(y.reles)], ["Cabo (m, " + y.condutores + " condutores)", e(y.cabo_m, 2)], ["Eletroduto (m, " + d(y.tipo) + ")", e(y.eletroduto_m, 2)]], [1]) + "<p class='nota'>Códigos SINAPI nunca são escolhidos automaticamente: cada linha vai ao orçamento como PENDENTE, com os candidatos da base carregada.</p>";
s += "<h2>8. Paridade</h2><div class='cx ok'>Conferência independente (tools/test-infilumcalc.js): luminária de 1000 cd a 10 m de altura dá 10 lx sob ela; a 10 m e a 20 m de distância horizontal, 3,5355 lx e 0,8944 lx (cálculo à mão, E = I·cos³γ/H²); soma de 2 luminárias, 7,0711 lx. Nenhum exemplo de livro com página foi encontrado: o caso é de cálculo manual independente.</div>";
s += "<h2>9. Pendências</h2>" + (r.length ? "<ul>" + r.map(function (z) { return "<li class='ph'>" + d(z) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
s += "<h2>10. O que este memorial não abrange</h2><ul>" + i.map(function (z) { return "<li>" + d(z) + "</li>"; }).join("") + "</ul>";
s += "<h2>11. Responsável técnico</h2>" + h(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(q.nome, "nome"), f(q.titulo, "título"), f((q.conselho || "") + " " + (q.crea || ""), "registro"), f(q.empresa, "empresa")]]);
s += "</body></html>";
return { ok: true, html: s, titulo: "Memorial da iluminação viária", pendencias: r, naoAbrangidos: i.slice() };
}
var k = { VERSAO: 1, gerar: j, NAO_ABRANGIDOS: i };
a.InfIlumMemorial = k; if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
