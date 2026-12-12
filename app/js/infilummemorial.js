/* =====================================================================
 * infilummemorial.js — MEMORIAL DA ILUMINAÇÃO VIÁRIA (INF-11, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo formato do memorial do bueiro (js/infbueiromemorial.js).
 * Posicionamento dos postes, luminária (arquivo IES/LDT), método ponto a ponto, resultados, requisitos INFORMADOS, rede (circuitos e queda de tensão), quantitativos, pendências e o que NÃO está abrangido.
 * Dado que falta aparece como [pendente] em vermelho: nunca um número de memória. A NBR 5101 NÃO está na biblioteca da RA: o memorial diz "NÃO VERIFICADO contra a norma".
 *   InfIlumMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos }
 *   dados: { ilum: resultado de InfIlum.resolver } ; opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#fbf7f0;padding:0 4px}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var NAO_ABRANGIDOS = [
    "Verificação contra a ABNT NBR 5101: a norma não está na biblioteca da RA. A classe da via, os níveis mínimos de iluminância e de uniformidade são PREMISSAS INFORMADAS pelo projetista, com a fonte que ele digitou, e o resultado é \"não verificado contra a norma\".",
    "Luminância da pista (cd/m²), ofuscamento (TI) e razão de entorno: o programa calcula só a iluminância horizontal (E) e as uniformidades U0 = Emin/Emed e Emin/Emax.",
    "Efeito de obstáculos (árvores, edificações, topografia) sobre a luz: a grade é calculada sobre plano horizontal, sem sombras. Acessos e árvores entram só como pontos a evitar no posicionamento dos postes.",
    "Dimensionamento mecânico do poste (vento, fundação), proteção (disjuntor, DR, aterramento) e a reatância do circuito: a queda de tensão considera só a resistência do condutor.",
    "Dados da concessionária (tensão, limite de postes por circuito, queda máxima, tipo de rede) e o ponto de entrega: informados pelo projetista; o programa não os preenche.",
    "Códigos SINAPI: nenhum é escolhido automaticamente; cada linha vai ao orçamento como PENDENTE."
  ];
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var r = d.ilum, ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, pend = [], h;
    if (!r || !r.ok || !r.op || !r.postes) return { ok: false, motivo: "Sem iluminação resolvida para documentar." };
    var o = r.op, fot = o.fot || null, F = r.fotometria || {}, R = r.rede || {}, P = r.postes.postes, q = R.quantitativos || null;
    arr(r.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(r.avisos).forEach(function (x) { if (pend.indexOf("Aviso: " + x) < 0) pend.push("Aviso: " + x); });
    h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da iluminação viária</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — iluminação viária</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<div class='cx'><b>Norma:</b> este cálculo está <b>NÃO VERIFICADO contra a norma</b> (ABNT NBR 5101 não consta da biblioteca da RA). Os valores de referência abaixo são os informados pelo projetista, com a fonte que ele indicou.</div>";
    h += "<h2>1. Objetivo e dados de entrada</h2><p>Posicionar os postes de iluminação do eixo <b>" + esc(o.eixoId) + "</b> (" + esc(r.nome) + ") e calcular a iluminância horizontal ponto a ponto sobre a pista e as calçadas.</p>";
    h += tab(["Grandeza", "Valor", "Origem"], [
      ["Disposição", esc(o.disposicao) + (o.disposicao !== "bilateral" ? " (lado " + esc(o.lado) + ")" : ""), "escolha do projetista"],
      ["Espaçamento (m)", f(o.espacamento, 2), "informado"], ["Recuo da borda da pista ao poste (m)", f(o.recuo, 2), "informado"], ["Altura de montagem H (m)", f(o.altura, 2), "informado"], ["Projeção do braço (m)", f(o.braco, 2), "informado"], ["Inclinação da luminária (graus)", f(o.inclinacao || 0, 1), "informado (0 = nadir sob a luminária)"],
      ["Pista: esquerda / direita (m)", f(r.postes.semiPista.E, 2) + " / " + f(r.postes.semiPista.D, 2), "seção do eixo (INF-3) ou valor informado"], ["Calçadas: esquerda / direita (m)", f(o.larguraCalcE || 0, 2) + " / " + f(o.larguraCalcD || 0, 2), "informado"],
      ["Fator de manutenção", fin(o.fm) ? f(o.fm, 2) : "<span class='ph'>[pendente]</span>", "informado pelo projetista"]], [1]);
    h += "<h2>2. Postes</h2><p>" + P.length + " postes, a partir do início do trecho, no espaçamento informado. Cada poste é deslocado em passos de 0,25 m (até o máximo informado, padrão S/4) quando cai sobre um ponto a evitar (acesso de lote, árvore); sem folga, é mantido no lugar e o conflito vai para as pendências.</p>";
    h += tab(["Nº", "Estaca (m)", "Lado", "Deslocamento (m)", "Situação"], P.slice(0, 60).map(function (p) { return [String(p.n), f(p.s, 2), esc(p.lado), f(p.desloc, 2), p.conflita ? "<span class='ph'>conflita com ponto a evitar</span>" : "ok"]; }), [1, 3]);
    if (P.length > 60) h += "<p class='nota'>(" + (P.length - 60) + " postes a mais omitidos nesta tabela; ver a prancha.)</p>";
    h += "<h2>3. Luminária</h2>";
    if (fot) h += tab(["Grandeza", "Valor"], [["Arquivo fotométrico", esc(fot.nome) + " (" + esc(fot.formato) + ")"], ["Simetria", esc(fot.simetria)], ["Fluxo do arquivo (lm)", f(fot.lm, 0)], ["Fluxo usado (lm)", fin(o.lmReal) ? f(o.lmReal, 0) : f(fot.lm, 0)], ["Potência de entrada (W)", f(fot.pot, 0)], ["Pontos da matriz (γ × C)", fot.angV.length + " × " + fot.angH.length]], [1]) + "<p class='nota'>A curva é a do arquivo carregado pelo projetista (IES LM-63 ou LDT); entre os pontos da matriz a intensidade é interpolada linearmente. Nenhuma luminária genérica é usada.</p>";
    else h += "<p class='ph'>[pendente] arquivo fotométrico (IES/LDT) da luminária: sem ele não há cálculo.</p>";
    h += "<h2>4. Método de cálculo</h2><p>Iluminância horizontal em cada ponto da grade, somando todas as luminárias: <span class='eq'>E = Σ I(γ, C) · cos³γ / H²</span> (γ = ângulo a partir do nadir; com inclinação θ da luminária, usa-se E = I · (H/d)/d², d = distância ao foco, que coincide com a forma anterior em θ = 0). Os valores mantidos são <span class='eq'>E<sub>mantido</sub> = E<sub>inicial</sub> · F<sub>m</sub></span>. Convenção: C0 no sentido das estacas crescentes para o poste esquerdo, C90 para a rua, e o poste direito é a mesma luminária girada 180°.</p>";
    h += "<p class='nota'>A janela de cálculo é um período completo do espaçamento no meio da fila (evita o efeito de ponta). Grade de " + f(o.passoGrade || 1, 2) + " m sobre cada região.</p>";
    h += "<h2>5. Resultados</h2>";
    if (F.ok) {
      h += tab(["Região", "Pontos", "E<sub>med</sub> (lx)", "E<sub>min</sub> (lx)", "E<sub>max</sub> (lx)", "U<sub>0</sub> = Emin/Emed", "Emin/Emax"], F.grade.map(function (g) { var e = g.mantido || g.ini; return [esc(g.rotulo) + (g.mantido ? " (mantido)" : " (inicial)"), String(g.ini ? g.ini.n : 0), f(e && e.Emed, 2), f(e && e.Emin, 2), f(e && e.Emax, 2), f(e && e.U0, 3), f(e && e.Uh, 3)]; }), [1, 2, 3, 4, 5, 6]);
      [F.verificacao.pista, F.verificacao.calcE, F.verificacao.calcD].forEach(function (v) { if (v) h += "<div class='cx " + (v.status === "atende-informado" ? "ok" : "") + "'>" + arr(v.linhas).map(esc).join("<br>") + "</div>"; });
      h += "<p class='nota'>Requisitos usados (informados): " + (o.requisito && (o.requisito.EmedMin != null || o.requisito.U0Min != null) ? "pista — E<sub>med</sub> ≥ " + f(o.requisito.EmedMin, 1) + " lx, U<sub>0</sub> ≥ " + f(o.requisito.U0Min, 2) + ", classe " + ph(o.requisito.classe, "classe") + ", fonte: " + ph(o.requisito.fonte, "fonte") : "<span class='ph'>[pendente]</span> nenhum requisito informado") + ".</p>";
    } else h += "<p class='ph'>[pendente] " + esc(arr(F.pendencias)[0] || "cálculo fotométrico não executado") + "</p>";
    h += "<h2>6. Rede elétrica</h2>";
    if (R.ok) {
      h += "<p>Circuitos de até " + ph(o.rede && o.rede.maxPostes, "máx. de postes") + " postes, alimentados no 1º poste (premissa). Queda de tensão: <span class='eq'>ΔU = k · ρ · L · I · cosφ / S</span> por trecho, com k = 2 (monofásico) ou √3 (trifásico) e I a corrente que passa pelo trecho (postes a jusante). Reatância desprezada.</p>";
      h += tab(["Circuito", "Postes", "L (m)", "I (A)", "ΔU (%)", "Situação"], arr(R.circuitos).map(function (k) { return [String(k.n), k.postes.length + " (" + k.postes.slice(0, 12).join(", ") + (k.postes.length > 12 ? "..." : "") + ")", f(k.comprimento, 1), f(k.corrente, 2), f(k.dUpct, 2), k.status === "atende-informado" ? "atende o limite informado" : (k.status === "nao-atende-informado" ? "<b>não atende</b> o limite informado" : (k.status === "sem-limite" ? "sem limite informado" : "<span class='ph'>[pendente]</span>"))]; }), [2, 3, 4]);
    } else h += "<p class='ph'>[pendente] rede não calculada: " + esc(arr(R.pendencias)[0] || "faltam postes") + "</p>";
    if (q) h += "<h2>7. Quantitativos</h2>" + tab(["Item", "Quantidade"], [["Postes (un)", String(q.postes)], ["Braços (un)", String(q.bracos)], ["Luminárias (un)", String(q.luminarias)], ["Relés fotoelétricos (un, 1 por circuito)", String(q.reles)], ["Cabo (m, " + q.condutores + " condutores)", f(q.cabo_m, 2)], ["Eletroduto (m, " + esc(q.tipo) + ")", f(q.eletroduto_m, 2)]], [1]) + "<p class='nota'>Códigos SINAPI nunca são escolhidos automaticamente: cada linha vai ao orçamento como PENDENTE, com os candidatos da base carregada.</p>";
    h += "<h2>8. Paridade</h2><div class='cx ok'>Conferência independente (tools/test-infilumcalc.js): luminária de 1000 cd a 10 m de altura dá 10 lx sob ela; a 10 m e a 20 m de distância horizontal, 3,5355 lx e 0,8944 lx (cálculo à mão, E = I·cos³γ/H²); soma de 2 luminárias, 7,0711 lx. Nenhum exemplo de livro com página foi encontrado: o caso é de cálculo manual independente.</div>";
    h += "<h2>9. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
    h += "<h2>10. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>11. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "nome"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial da iluminação viária", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice() };
  }
  var M = { VERSAO: 1, gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS };
  global.InfIlumMemorial = M; if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
