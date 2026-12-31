/*RA:974ce9e5756911fe8c0f8476bc6c533c:dd9de3b5a8ec4b429e211ec7a7e84d53*/
(function (a) {
"use strict";
function b(r) { return Array.isArray(r) ? r : []; }
function c(r) { return typeof r === "number" && isFinite(r); }
function d(r) { return String(r == null ? "" : r).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(r, s) { return r != null && r !== "" && c(Number(r)) ? (Math.round(Number(r) * Math.pow(10, s)) / Math.pow(10, s)).toFixed(s).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
function f(r, s) { var t = r == null ? "" : String(r).trim(); return t ? d(t) : '<span class="ph">[' + d(s) + "]</span>"; }
function g(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#fbf7f0;padding:0 4px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}svg.gr{background:#fff;border:1px solid #d6c7ad;margin:4px 0 10px;max-width:100%}.st-conferida{color:#166534}.st-secundaria{color:#92400e}.st-nao-conferida{color:#b91c1c;font-weight:600}";
}
function i(r, s, t) {
var u = "<table><thead><tr>"; r.forEach(function (v, w) { u += "<th" + (t && t.indexOf(w) >= 0 ? ' class="n"' : "") + ">" + d(v) + "</th>"; }); u += "</tr></thead><tbody>";
s.forEach(function (v) { u += "<tr" + (v.fora ? ' class="fora"' : "") + ">"; (v.c ? v.c : v).forEach(function (w, x) { u += "<td" + (t && t.indexOf(x) >= 0 ? ' class="n"' : "") + ">" + w + "</td>"; }); u += "</tr>"; });
return u + "</tbody></table>";
}
var j = { conferida: "conferida (biblioteca)", secundaria: "fonte secundária (a norma não está na biblioteca)", "nao-conferida": "NÃO CONFERIDA (premissa editável)" };
function k(r) { return "<span class='st-" + d(r.status) + "'>" + d(j[r.status] || r.status) + "</span>"; }
function l(r, s, t) { return [d(r), typeof s.valor === "number" ? e(s.valor, 3).replace(/,?0+$/, "") + (t ? " " + t : "") : d(s.valor), d(s.fonte), d(s.pagina), k(s)]; }
function m(r, s) {
s = s || {}; var t = s.w || 640, u = s.h || 200, v = 52, w = 12, x = 20, y = 30, z = [], A = [];
r.forEach(function (K) { K.pts.forEach(function (L) { z.push(L[0]); A.push(L[1]); }); });
var B = s.xr ? s.xr[0] : Math.min.apply(null, z), C = s.xr ? s.xr[1] : Math.max.apply(null, z), D = Math.min(0, Math.min.apply(null, A)), E = Math.max(0, Math.max.apply(null, A));
if (E - D < 1e-9) { E = D + 1; } var F = (E - D) * 0.08; E += F; if (D < 0) D -= F;
var G = !!s.invertY;
function H(K) { return v + (K - B) / ((C - B) || 1) * (t - v - w); }
function I(K) { var L = (K - D) / ((E - D) || 1); return G ? x + L * (u - x - y) : u - y - L * (u - x - y); }
var J = '<svg class="gr" xmlns="http://www.w3.org/2000/svg" width="' + t + '" height="' + u + '" viewBox="0 0 ' + t + " " + u + '" font-family="Segoe UI,Arial" font-size="10">';
if (s.titulo) J += '<text x="' + v + '" y="12" font-weight="600" fill="#1f2937">' + d(s.titulo) + "</text>";
b(s.faixas).forEach(function (K) { J += '<rect x="' + H(K.x0).toFixed(1) + '" y="' + x + '" width="' + Math.max(1, H(K.x1) - H(K.x0)).toFixed(1) + '" height="' + (u - x - y) + '" fill="' + (K.cor || "#f4ecdd") + '" opacity="0.7"/>'; });
J += '<line x1="' + v + '" y1="' + I(0).toFixed(1) + '" x2="' + (t - w) + '" y2="' + I(0).toFixed(1) + '" stroke="#475569" stroke-width="1"/>';
J += '<line x1="' + v + '" y1="' + x + '" x2="' + v + '" y2="' + (u - y) + '" stroke="#94a3b8"/>';
[D, 0, E - F].forEach(function (K, L) { if (L === 0 && !(D < 0)) return; J += '<text x="' + (v - 4) + '" y="' + (I(K) + 3).toFixed(1) + '" text-anchor="end" fill="#475569">' + (Math.round(K * 100) / 100).toString().replace(".", ",") + "</text>"; });
J += '<text x="' + v + '" y="' + (u - 14) + '" fill="#475569">' + (Math.round(B * 100) / 100).toString().replace(".", ",") + '</text><text x="' + (t - w) + '" y="' + (u - 14) + '" text-anchor="end" fill="#475569">' + (Math.round(C * 100) / 100).toString().replace(".", ",") + "</text>";
if (s.rotX) J += '<text x="' + ((v + t - w) / 2) + '" y="' + (u - 3) + '" text-anchor="middle" fill="#475569">' + d(s.rotX) + "</text>";
if (s.rotY) J += '<text x="10" y="' + ((x + u - y) / 2) + '" transform="rotate(-90 10 ' + ((x + u - y) / 2) + ')" text-anchor="middle" fill="#475569">' + d(s.rotY) + "</text>";
r.forEach(function (K) { J += '<polyline fill="none" stroke="' + (K.cor || "#8a5f1f") + '" stroke-width="1.6"' + (K.tracejado ? ' stroke-dasharray="4 3"' : "") + ' points="' + K.pts.map(function (L) { return H(L[0]).toFixed(1) + "," + I(L[1]).toFixed(1); }).join(" ") + '"/>'; });
b(s.marcas).forEach(function (K) { J += '<line x1="' + H(K.x).toFixed(1) + '" y1="' + (x + 2) + '" x2="' + H(K.x).toFixed(1) + '" y2="' + (u - y) + '" stroke="' + (K.cor || "#b91c1c") + '" stroke-width="1.2" stroke-dasharray="2 2"/>'; if (K.txt) J += '<text x="' + (H(K.x) + 3).toFixed(1) + '" y="' + (x + 10) + '" fill="' + (K.cor || "#b91c1c") + '">' + d(K.txt) + "</text>"; });
return J + "</svg>";
}
var n = null;
function o(r, s, t) {
var u = r.armadura, v = u && u.verificacao, w = "", x = g("InfPonte4D", "./infponte4d.js");
if (!u || !v) return "<h2>11. Parte 2 (verificação, armadura, obra)</h2><p class='ph'>[pendente] verificação e armadura não calculadas para esta ponte.</p>";
w += "<h2>11. Parte 2 — verificação, armadura e obra</h2><div class='cx'><b>" + d(v.rotulo || "Verificação pela NBR 6118; ações da NBR 7187/7188 NÃO verificadas contra a norma.") + "</b> Veredito: " + (v.ok ? "verificações passam" : "<span class='ph'>há verificação reprovada</span>") + (u.ok ? "" : "; <span class='ph'>armadura com pendência (ver abaixo)</span>") + ".</div>";
w += "<h3>11.1 Verificação da longarina (seção T com mesa colaborante)</h3>" + i(["Vão", "bf (cm)", "Md (kN·m)", "As ef. (cm²)", "MRd (kN·m)", "Cisalhamento", "wk (mm) / limite", "Flecha (cm) / limite", "Fadiga Δσ flexão (MPa) / limite", "Fadiga Δσ estribo (MPa) / limite"],
b(v.vaos).map(function (C) { var D = C.flexao || {}, E = C.secao || {}, F = (C.els || {}).wk || {}, G = (C.els || {}).flecha || {}, H = C.fadiga || {}, I = H.flexao || {}, J = H.estribo || {};
return [String(C.n), s(E.bf, 1), s(D.Md, 1), s(D.AsEf, 2), s(D.Mrd, 1), "modelo " + d((C.cisalhamento || {}).modelo) + ((C.cisalhamento || {}).ok ? " — ok" : " — <span class='ph'>reprova</span>"), s(F.wk, 3) + " / " + s(F.limite, 2), s(G.at, 2) + " / " + s(G.limite, 2), s(I.dSigma, 1) + " / " + s(I.limite, 0), s(J.dSigma, 1) + " / " + s(J.limite, 0)]; }), [1, 2, 3, 4, 6, 7, 8, 9]);
w += "<div class='nota'>Largura colaborante NBR 6118 14.6.2.2; flecha com EI de Branson pela seção real e fluência; fadiga com Δσ pelo estádio II (α<sub>e</sub> = 10, γ<sub>f</sub> = 1,0). Edição lida: NBR 6118:2014 (substituída) onde a 2023 está ilegível — <span class='ph'>conferir no exemplar vigente</span>.</div>";
if (v.laje) {
var y = v.laje, z = function (C) { return C && C.Md != null ? [d(C.nome), s(C.Md, 2), s(C.AsEf, 2), s(C.phi, 1) + " c/" + s(C.s, 1), s(C.Mrd, 2), C.ok ? "ok" : "<span class='ph'>reprova</span>"] : null; };
w += "<h3>11.2 Laje do tabuleiro (faixa simplificada)</h3><div class='nota'>" + (y.ok ? "Verificação simplificada passa" : "<span class='ph'>Verificação simplificada reprova</span>") + ". <span class='ph'>Rüsch/NBR 7187 NÃO estão na biblioteca</span>: momento da roda por largura efetiva editável, premissas marcadas NÃO CONFERIDA. Resultado aproximado.</div>";
var A = [y.principal, y.vao, y.apoio, y.balanco].map(z).filter(function (C) { return C; });
if (A.length) w += i(["Faixa de 1 m", "Md (kN·m/m)", "As ef. (cm²/m)", "Barras", "MRd (kN·m/m)", "Situação"], A, [1, 2, 4]);
if (y.apoio) w += "<div class='nota'><b>Momento negativo sobre a longarina:</b> <span class='ph'>premissa NÃO CONFERIDA</span> — é tomado <b>igual ao positivo do vão</b> (mesmo M<sub>d</sub>, M<sub>freq</sub> e M<sub>qp</sub> da faixa: 0,8 × biapoiado para a roda e g·ℓef²/10 para o permanente), sem engastamento elástico na alma da longarina e sem tabela de Rüsch. A armadura negativa sai da mesma verificação da positiva (As, MRd, fissura e fadiga). Quem tiver a NBR 7187 ou o método de Rüsch deve substituir esse valor.</div>";
}
w += "<h3>11.3 Fontes e página (verificação)</h3>" + i(["Item", "Fonte e página"], b(v.fontes).map(function (C) { return [d(C.item), d(C.fonte)]; }));
w += "<h3>Premissas NÃO conferidas</h3><ul>" + b(v.naoConferido).map(function (C) { return "<li class='ph'>" + d(C.chave) + ": " + d(C.item && C.item.valor) + " — " + d(C.item && (C.item.nota || C.item.fonte)) + " [" + d(C.item && C.item.status) + "]</li>"; }).join("") + "</ul>";
w += "<h3>11.4 Tabela de aço (líquido, por posição)</h3>" + i(["Pos.", "Elemento", "Descrição", "Aço", "Ø (mm)", "Qtd", "Compr. unit. (cm)", "Total (m)", "Massa (kg)"], b(u.tabela && u.tabela.linhas).map(function (C) { return [d(C.id), d(C.elemento), d(C.nome), d(C.aco), s(C.phi, 1), s(C.qtd, 0), s(C.comprimentoCm, 0), s(C.totalM, 1), s(C.kg, 1)]; }), [4, 5, 6, 7, 8]);
w += "<div class='nota'>Aço líquido: " + s(u.totalKg, 0) + " kg (longarinas " + s(u.porGrupo && u.porGrupo.longarina, 0) + " · laje " + s(u.porGrupo && u.porGrupo.laje, 0) + " · mesoestrutura " + s(u.porGrupo && u.porGrupo.meso, 0) + "); com perda de corte " + s(u.totalKgComPerda, 0) + " kg. Barra comercial de 12 m é <span class='ph'>premissa NÃO conferida</span>. Encontros, cortinas, travessas, pilares e transversinas: <b>só armadura mínima</b>, não dimensionados. Código SINAPI/SICRO: <b>pendente</b>.</div>";
var B = x ? x.cronograma(r) : null;
w += "<h3>11.5 Obra e canteiro (4D)</h3>" + (B ? "<div class='nota'>" + (B.modo === "datas" ? "Duração total de " + s(B.total, 0) + " dias úteis, só da produtividade informada." : "<span class='ph'>Produtividade NÃO informada: a animação segue por etapas, sem prazo e sem data.</span>") + " " + b(B.atividades).length + " atividades. Guindaste, acesso e pré-moldagem do canteiro são <b>premissas ilustrativas</b>, não projeto de canteiro." + b(B.pendencias).map(function (C) { return " <span class='ph'>" + d(C) + "</span>"; }).join("") + "</div>" : "<p class='ph'>[pendente]</p>");
w += "<h3>11.6 Paridade da parte 2</h3><div class='nota'>Flexão da seção T e cisalhamento conferidos contra exemplos resolvidos de Bastos (UNESP): FLEX 9.2.4 ex. 2 (pp. 58-59) e CORT 5.15 ex. 1 (pp. 42-43), pelo mesmo motor — <b>não são exemplos de ponte</b>. Fadiga, wk, flecha e laje: <span class='ph'>sem exemplo publicado achado</span>; conferidos por conta à mão independente (tools/test-infponte2ver.js). Paridade com exemplo resolvido de ponte em seção T: <span class='ph'>NÃO feita</span>.</div>";
w += "<h3>11.7 O que a parte 2 NÃO abrange</h3><ul>" + b(t.NAO_COBERTO_2).map(function (C) { return "<li>" + d(C) + "</li>"; }).join("") + "</ul>";
return w;
}
function p(r, s) {
s = s || {}; r = r || {};
var t = g("InfPonteDados", "./infpontedados.js"), u = g("InfPonteCarga", "./infpontecarga.js"), v = r.ponte, w = s.obra || {}, x = s.documento || {}, y = s.responsavel || {};
if (!v || !v.op || !v._g) return { ok: false, motivo: "Sem ponte resolvida para documentar." };
var z = v.op, A = v._g, B = A.G, C = A.P, D = C.premissas, E = [], F = v.carga, G, H = v.quantitativos || {}, I = [];
n = t.NAO_COBERTO.slice();
b(v.pendencias).forEach(function (_) { if (E.indexOf(_) < 0) E.push(_); });
b(v.avisos).forEach(function (_) { if (E.indexOf("Aviso: " + _) < 0) E.push("Aviso: " + _); });
b(v.premissasAuto).forEach(function (_) { E.push("Premissa automática (editável): " + _); });
E.push(v.armadura ? "Quantitativos: códigos SINAPI/SICRO PENDENTES (nenhum é escolhido pelo programa); o aço sai líquido da tabela de aço (seção 11), sem código." : "Quantitativos: códigos SINAPI/SICRO PENDENTES (nenhum é escolhido pelo programa); aço das armaduras PENDENTE (parte 2).");
if (v.armadura) { b(v.armadura.pendencias).concat(b(v.armadura.avisos)).forEach(function (_) { if (E.indexOf(_) < 0) E.push(_); }); }
var J = { vigas: "vigas (longarinas de concreto) com laje e transversinas", laje: "laje maciça (pontilhão)", mista: "mista aço-concreto (somente geometria e peso: sem verificação do aço)" }[z.tipo];
G = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da ponte</title><style>" + h() + "</style></head><body>";
G += "<h1>Memorial de cálculo — ponte / pontilhão (OAE) — parte 1</h1><div class='nota'>Documento " + f(x.numero, "nº do documento") + " · revisão " + f(x.revisao, "revisão") + " · " + f(x.data, "data") + " · " + f(x.situacao, "situação") + "</div>";
G += "<div class='cx'><b>" + d(u.AVISO_NORMA) + "</b></div>";
G += i(["Obra", "Local", "Proprietário"], [[f(w.nome, "nome da obra"), f((w.endereco || "") + (w.cidade ? " — " + w.cidade : ""), "endereço"), f(w.proprietario, "proprietário")]]);
G += i(["Responsável técnico", "Título", "Conselho / registro", "Empresa"], [[f(y.nome, "responsável"), f(y.titulo, "título"), f((y.conselho || "") + " " + (y.crea || ""), "registro"), f(y.empresa, "empresa")]]);
G += "<h2>1. Obra e geometria</h2>";
G += i(["Item", "Valor"], [["Ponte", d(v.nome) + (z.eixoId ? " — eixo " + d(z.eixoId) : "")], ["Tipo", d(J)], ["Trecho", d(A.apoios[0].estaca) + " a " + d(A.apoios[A.apoios.length - 1].estaca) + " — " + e(v.resumo.comprimento, 2) + " m em " + v.resumo.nVaos + " vão(s) (eixo a eixo): " + z.vaos.map(function (_) { return e(_, 2); }).join(" + ") + " m"],
["Largura total / pista", e(B.B, 2) + " m / " + e(B.Bp, 2) + " m (" + e(C.secao.nFaixas, 0) + " faixa(s)), declividade transversal " + e(C.secao.decl, 1) + " %"], ["Longarinas", z.tipo === "laje" ? "—" : B.n + " × espaçamento " + e(B.esp, 2) + " m, balanço " + e(B.balanco, 2) + " m, altura " + e(C.viga.h, 2) + " m"], ["Laje", e(B.hL, 2) + " m"],
["Aparelhos de apoio (neoprene)", e(C.apoio.a * 100, 0) + " × " + e(C.apoio.b * 100, 0) + " cm, espessura " + e(C.apoio.t * 1000, 0) + " mm, a " + e(C.apoio.afast, 2) + " m do eixo do apoio"], ["Junta", e(C.junta.abertura * 100, 1) + " cm"],
["Barreira / passeios", (C.secao.barreira === "newjersey" ? "New Jersey" : (C.secao.barreira === "guardacorpo" ? "guarda-rodas" : "nenhuma")) + " · passeios " + e(C.secao.passeioEsq, 2) + " / " + e(C.secao.passeioDir, 2) + " m"]]);
G += "<div class='nota'>As dimensões são <b>pré-dimensionamento ilustrativo do projetista</b> (não de norma): o programa não verifica as seções. Vão teórico de cálculo Lt = vão − 2·afastamento do aparelho.</div>";
G += "<h3>Quadro de vãos</h3>" + i(["Vão", "De → até", "Vão eixo-eixo (m)", "Vão teórico Lt (m)", "Compr. da viga (m)", "Cota inferior mín. (m)"], v.vaos.map(function (_) { return [String(_.n), d(_.estaca0) + " → " + d(_.estaca1), e(_.L, 2), e(_.Lt, 2), e(_.Lv, 2), e(_.yFundoMin, 2)]; }), [2, 3, 4, 5]);
G += "<h3>Quadro de apoios</h3>" + i(["Apoio", "Tipo", "Estaca", "Cota do greide (m)", "Topo da travessa (m)", "Cota da base (m)", "Terreno (m)", "Aparelhos"], v.apoios.map(function (_) { return [String(_.k), _.tipo === "encontro" ? "encontro" : "pilar", d(_.estaca), e(_.yGreide, 3), e(_.capTopo, 3), _.base == null ? "<span class='ph'>[pendente]</span>" : e(_.base, 2), _.terreno == null ? "—" : e(_.terreno, 2), String(_.aparelhos)]; }), [3, 4, 5, 6, 7]);
var K = v.gabarito;
G += "<h2>2. Gabarito sob a ponte</h2>";
if (K.tipo === "nenhum") G += "<p class='nota'>Gabarito sob a ponte não verificado (sem nível d'água de projeto nem greide da via inferior informados).</p>";
else {
G += "<p>Referência: <b>" + (K.tipo === "agua" ? "nível d'água de projeto (cheia)" : "greide da via inferior") + "</b> = " + e(K.cota, 2) + " m; folga mínima exigida " + (K.folgaMin != null ? e(K.folgaMin, 2) + " m — premissa do projetista, fonte: " + f(K.fonte, "fonte da folga") : "<span class='ph'>[pendente]</span>") + ".</p>";
if (K.vaos.length) G += i(["Vão", "Face inferior mais baixa (m)", "Folga (m)"], K.vaos.map(function (_) { return { fora: K.folgaMin != null && _.folga < K.folgaMin, c: [String(_.n), e(_.yFundo, 2), e(_.folga, 2)] }; }), [1, 2]);
G += "<div class='cx " + (K.status === "atende" ? "ok" : "") + "'>Resultado: <b>" + d(K.status) + "</b>. O valor da folga mínima não vem de norma da biblioteca: é do projetista.</div>";
}
G += "<h2>3. Premissas, dados e fontes</h2><div class='nota'>Cada valor traz a fonte, a página e o <b>status</b>. Valor sem fonte conferida é <b>premissa editável</b>; o resultado correspondente sai “não verificado contra a norma”.</div>";
var L = [];
L.push(l("Veículo-tipo (TB-450), carga total", t.VEICULO.total, "kN")); L.push(l("Carga por roda (P)", t.VEICULO.cargaRoda, "kN")); L.push(l("Eixos", t.VEICULO.eixos, "")); L.push(l("Distância entre eixos", t.VEICULO.entreEixos, "m")); L.push(l("Distância entre rodas", t.VEICULO.entreRodas, "m"));
L.push(l("Faixa do veículo (largura)", t.VEICULO.faixaLarg, "m")); L.push(l("Faixa do veículo (comprimento)", t.VEICULO.faixaComp, "m"));
L.push(l("Multidão na pista (p)", t.MULTIDAO.pista, "kN/m²")); L.push(l("Multidão nos passeios", t.MULTIDAO.passeio, "kN/m²"));
L.push(l("CIV (vão < 10 m)", t.COEF.civConstante, "")); L.push(l("CIV (vão ≥ 10 m)", t.COEF.civFormula, "")); L.push(l("CNF", t.COEF.cnfFormula, "")); L.push(l("CIA (concreto/misto)", t.COEF.ciaConcreto, "")); L.push(l("CIA (aço)", t.COEF.ciaAco, "")); L.push(l("Distância em que o CIA se aplica", t.COEF.ciaDist, "m"));
L.push(l("γ concreto armado", t.PESOS.concretoArmado, "kN/m³")); L.push(l("γ pavimento", t.PESOS.pavimento, "kN/m³")); L.push(l("Recapeamento", t.PESOS.recapeamento, "kN/m²"));
L.push(l("γg pré-moldado", t.COMB.gPreMoldado, "")); L.push(l("γg moldado no local", t.COMB.gMoldadoLocal, "")); L.push(l("γg elementos construtivos", t.COMB.gConstrutivos, "")); L.push(l("γq", t.COMB.gammaQ, "")); L.push(l("ψ1 (frequente)", t.COMB.psi1, "")); L.push(l("ψ2 (quase permanente)", t.COMB.psi2, ""));
G += i(["Dado", "Valor", "Fonte", "Página", "Status"], L.map(function (_) { return _; }));
G += "<div class='nota'>Valores em uso nesta ponte: γ concreto " + e(D.gammaC, 1) + " kN/m³ · γ pavimento " + e(D.gammaPav, 1) + " kN/m³ · recapeamento " + e(D.recap, 1) + " kN/m² · " + (D.precast ? "longarinas pré-moldadas" : "longarinas moldadas no local") + (D.agrupar ? " · permanentes AGRUPADAS (γ = 1,35)" : " · permanentes por componente") + " · CIA " + (D.cia !== false ? "aplicado" : "desligado") + " · nº de faixas no CNF = " + F.nFaixas + ". Valores do veículo/multidão personalizados na op: " + (z.carga ? d(JSON.stringify(z.carga)) : "nenhum") + ".</div>";
G += "<div class='nota'><b>Multidão — qual regra:</b> o IPR-709 (DNIT), p. 386, descreve a regra de 1985-2013 (5 kN/m² à frente e atrás do veículo e 3 kN/m² no restante da pista). O programa adota a de <b>2013</b>: " + e(t.MULTIDAO.pista.valor, 1) + " kN/m² em toda a pista, menos a área do veículo (CARVALHO, p. 27). A NBR 7188 vigente não está na biblioteca, então a escolha é premissa editável.</div>";
G += "<div class='nota'><b>Multidão do passeio:</b> " + (((z.carga || {}).majorarPasseio === false) ? "entra <b>SEM</b> majorar (opção escolhida): soma-se ao efeito do veículo e da multidão da pista, que levam CIV·CNF·CIA." : "entra no trem-tipo e é <b>majorada por CIV·CNF·CIA</b> junto com o veículo. É premissa <b>conservadora</b> (a multidão não sofre impacto); a opção &ldquo;Multidão do passeio majorada = não&rdquo; a soma sem majorar.") + "</div>";
G += "<h2>4. Método</h2><ul>" +
"<li><b>Distribuição transversal — Engesser-Courbon</b> (transversinas de rigidez infinita, sem torção, longarinas de mesma inércia): <span class='eq'>η<sub>i</sub>(x₀) = 1/n + (x₀ − x<sub>c</sub>)(x<sub>i</sub> − x<sub>c</sub>) / Σ(x<sub>j</sub> − x<sub>c</sub>)²</span>. Conferido contra o exemplo publicado de FROTA (UnB, 2014), pp. 29-30 e 44 (tools/test-infponteparidade.js).</li>" +
"<li><b>Trem-tipo da longarina:</b> três cargas Q<sub>i</sub> = P·(η(roda esq.) + η(roda dir.)) nos eixos, multidão q₁ sob a faixa de 6 m do veículo (sem a faixa de 3 m do veículo) e q₂ fora dela, só onde η &gt; 0. A posição transversal do veículo é a que maximiza <span class='eq'>J = ΣQ − p·∫η⁺</span>.</li>" +
"<li><b>Longitudinal:</b> viga biapoiada de vão teórico Lt. <span class='eq'>M(x) = Σ Q·LI<sub>M</sub> + q·área(LI<sub>M</sub>)</span> (idem V); a envoltória varre o trem-tipo exatamente (pontos de quebra e vértice do trecho quadrático), sem malha de posições.</li>" +
"<li><b>Coeficientes:</b> Q<sub>k</sub> = Q·CIV·CNF·CIA (o CIA só a menos de " + e(t.COEF.ciaDist.valor, 1) + " m da extremidade).</li>" +
"<li><b>Combinações (NBR 8681:2025, pp. 14-15 e 17):</b> ELU normal <span class='eq'>S<sub>d</sub> = Σγ<sub>g</sub>·G + γ<sub>q</sub>·Q<sub>k</sub></span>; ELS frequente <span class='eq'>G + ψ₁·Q<sub>k</sub></span>; quase permanente <span class='eq'>G + ψ₂·Q<sub>k</sub></span>. Permanente favorável ao cortante: γ = 1,0.</li></ul>";
G += "<h2>5. Ações e esforços por longarina</h2>";
G += "<div class='nota'><b>Critério do peso próprio por longarina:</b> a longarina leva o seu próprio peso (área da seção × γ); a <b>laje</b> por faixa tributária (metade do espaçamento de cada lado; a longarina externa leva o balanço inteiro); as <b>transversinas</b> (volume do vão, já descontada a parte que é mesa das longarinas) repartidas igualmente; o <b>pavimento + recapeamento</b>, as <b>barreiras</b> e os <b>passeios</b> são distribuídos por <b>Courbon</b> (η da linha de influência no ponto de aplicação; o permanente não é posicionável, então η negativo conta). A soma dos g das longarinas fecha com o peso total do tabuleiro.</div>";
G += "<h3>Peso próprio e permanentes (kN/m por longarina, vão 1)</h3>" + i(["Componente", "g (kN/m)", "γg (ELU)"], F.pesoProprio.map(function (_) { return [d(_.nome), _.g.map(function ($) { return e($, 2); }).join(" / "), e(_.gamma, 2)]; }), [1, 2]);
G += "<h3>Trem-tipo de cada longarina (posição transversal crítica)</h3>" + i(["Longarina", "Posição do veículo (m)", "η rodas (esq. / dir.)", "Q = P·Ση (kN/eixo)", "q₁ (kN/m)", "q₂ (kN/m)"], F.tremTipo.map(function (_) { return [String(_.i + 1), e(_.xv, 2), e(_.etaRodas[0], 3) + " / " + e(_.etaRodas[1], 3), e(_.Q, 1), e(_.q1, 2), e(_.q2, 2)]; }), [1, 3, 4, 5]);
G += "<div class='nota'>η em coordenada transversal medida do eixo da ponte (positivo à direita). CNF = " + e(F.cnf.valor, 2) + " (" + d(F.cnf.formula) + ").</div>";
G += "<h3>Esforços máximos (máximo de cada grandeza entre TODAS as longarinas de cada vão)</h3>" + i(["Vão", "Lt (m)", "CIV", "Long.", "Mg (kN·m)", "Mqk (kN·m)", "M<sub>Sd</sub> ELU (kN·m)", "V<sub>Sd</sub> ELU (kN)", "M freq. (kN·m)", "M q.perm. (kN·m)", "R<sub>g</sub> (kN)", "R<sub>qk</sub> (kN)"],
F.vaos.map(function (_) { return [String(_.n), e(_.Lt, 2), e(_.civ, 3), String(_.longarinaCritica), e(_.MgMax, 1), e(_.MqkMax, 1), e(_.MsdMax, 1), e(_.VsdMax, 1), e(_.MfreqMax, 1), e(_.MqpMax, 1), e(_.Rg, 1), e(_.Rqk, 1)]; }), [1, 2, 4, 5, 6, 7, 8, 9, 10, 11]);
G += "<div class='nota'>A coluna &ldquo;Long.&rdquo; é a longarina de maior M<sub>Sd</sub>. As demais grandezas são o <b>máximo entre todas as longarinas</b> e podem vir de outra: " + F.vaos.map(function (_) { var $ = _.longarinaPor || {}; return "vão " + _.n + ": M<sub>Sd</sub> L" + $.MsdMax + ", V<sub>Sd</sub> L" + $.VsdMax + ", R<sub>g</sub> L" + $.Rg + ", R<sub>qk</sub> L" + $.Rqk + ", R<sub>g</sub>+R<sub>qk</sub> L" + $.Rtotal; }).join("; ") + ". R<sub>g</sub> inclui as pontas da viga além do aparelho (" + F.vaos.map(function (_) { return e(_.pontaViga, 3) + " m"; }).join(" / ") + " de cada lado).</div>";
G += "<div class='cx'>Estes são ESFORÇOS SOLICITANTES. A verificação das seções (flexão, cisalhamento, fissuração, deformação) pelas NBR 6118/7187 e a armadura <b>não são feitas nesta parte</b> (parte 2).</div>";
var M = 0, N = -1; F.vaos.forEach(function (_, $) { if (_.MsdMax > N) { N = _.MsdMax; M = $; } });
var O = A.cargaInterna[M], P = O.vao, Q = Math.max(0.5, P.Lt), R = O.melhor, S = O.envs[R];
var T = u.tremTipoTodas({ xs: B.xs, pista: B.pista, passeios: B.passeios }, z.carga || {}), U = T[R];
G += "<h3>Gráficos — vão " + P.n + " (o de maior M<sub>Sd</sub>), longarina " + (R + 1) + "</h3>";
var V = u.graficoTransversal({ xs: B.xs }, U, B.xL, B.xR);
var W = m([{ pts: V.pontos, cor: "#8a5f1f" }], { w: 640, h: 170, xr: [B.xL, B.xR], titulo: "Linha de influência transversal η da longarina " + (R + 1) + " (Engesser-Courbon) — traços vermelhos: rodas do veículo", rotX: "posição transversal (m)", rotY: "η", marcas: [{ x: V.rodas[0], txt: "η = " + e(V.etaRodas[0], 3).replace(/<[^>]+>/g, "") }, { x: V.rodas[1], txt: "η = " + e(V.etaRodas[1], 3).replace(/<[^>]+>/g, "") }].map(function (_, $) { _.cor = "#b91c1c"; return _; }).concat(B.xs.map(function (_, $) { return { x: _, cor: $ === R ? "#166534" : "#94a3b8", txt: $ === R ? "L" + ($ + 1) : "" }; })) });
G += W; I.push("transversal");
var X = Q / 2, Y = u.graficoLI(Q, X, U, "M"), Z = u.graficoLI(Q, Q / 4, U, "V");
G += m([{ pts: Y.pontos, cor: "#8a5f1f" }], { w: 640, h: 170, xr: [0, Q], titulo: "Linha de influência de M no meio do vão (Lt = " + e(Q, 2).replace(/<[^>]+>/g, "") + " m) — eixos do veículo na posição crítica", rotX: "x (m)", rotY: "LI de M (m)", marcas: Y.eixos.map(function (_) { return { x: Math.min(Q, Math.max(0, _)), cor: "#b91c1c" }; }), faixas: [{ x0: Math.max(0, Y.c - U.faixaComp / 2), x1: Math.min(Q, Y.c + U.faixaComp / 2), cor: "#fde8d0" }] }); I.push("liM");
G += m([{ pts: Z.pontos, cor: "#8a5f1f" }], { w: 640, h: 170, xr: [0, Q], titulo: "Linha de influência de V em x = Lt/4 — eixos do veículo na posição crítica", rotX: "x (m)", rotY: "LI de V", marcas: Z.eixos.map(function (_) { return { x: Math.min(Q, Math.max(0, _)), cor: "#b91c1c" }; }), faixas: [{ x0: Math.max(0, Z.c - U.faixaComp / 2), x1: Math.min(Q, Z.c + U.faixaComp / 2), cor: "#fde8d0" }] }); I.push("liV");
G += m([{ pts: S.x.map(function (_, $) { return [_, S.MsdELU[$]]; }), cor: "#8a5f1f" }, { pts: S.x.map(function (_, $) { return [_, S.Mg[$]]; }), cor: "#475569", tracejado: true }, { pts: S.x.map(function (_, $) { return [_, S.MqpELS[$]]; }), cor: "#2563eb", tracejado: true }], { w: 640, h: 190, xr: [0, Q], titulo: "Envoltória de momento (kN·m): ELU (marrom), permanente Mg (cinza), ELS quase permanente (azul)", rotX: "x (m)", rotY: "M (kN·m)" }); I.push("envM");
G += m([{ pts: S.x.map(function (_, $) { return [_, S.VsdELU[$]]; }), cor: "#8a5f1f" }, { pts: S.x.map(function (_, $) { return [_, S.VsdNeg[$]]; }), cor: "#b91c1c" }], { w: 640, h: 190, xr: [0, Q], titulo: "Envoltória de cortante ELU (kN): máximo (marrom) e mínimo (vermelho)", rotX: "x (m)", rotY: "V (kN)" }); I.push("envV");
G += "<h2>6. Aparelhos de apoio (neoprene)</h2>" + i(["Vão", "R<sub>g</sub> (kN) por apoio", "R<sub>qk</sub> (kN)", "R total (kN)", "Área do aparelho (cm²)", "σ média (MPa)"], F.vaos.map(function (_) { return [String(_.n), e(_.Rg, 1), e(_.Rqk, 1), e(_.Rtotal, 1), e(v.aparelho.area * 1e4, 0), e(_.sigmaKPa / 1000, 2)]; }), [1, 2, 3, 4, 5]);
G += "<div class='nota'>Reação máxima entre as longarinas (R<sub>g</sub>, R<sub>qk</sub> e R<sub>g</sub>+R<sub>qk</sub> podem vir de longarinas diferentes; σ = maior R<sub>g</sub>+R<sub>qk</sub> ÷ área). Geometria e quadro apenas: a tensão média é informativa. <span class='ph'>[pendente]</span> verificação do aparelho (tensão limite, distorção, estabilidade, deslizamento) — fonte (NBR 9062 / NBR 7187 / fabricante) não está na biblioteca.</div>";
G += "<h2>7. Quantitativos</h2>" + i(["Item", "Un.", "Quantidade", "Código SINAPI/SICRO"], b(H.pecas).map(function (_) { return [d(_.item) + (_.nota ? " <span class='ph'>(" + d(_.nota) + ")</span>" : ""), d(_.unidade), _.quantidade == null ? "<span class='ph'>[pendente]</span>" : e(_.quantidade, 2), "<span class='ph'>[pendente]</span>"]; }), [2]);
G += "<div class='nota'>Concreto total (soma dos itens em m³): " + e(H.total.concreto, 2) + " m³; fôrma: " + e(H.total.forma, 2) + " m². Volumes = área da seção × comprimento (não a soma dos sólidos 3D). Códigos SINAPI/SICRO: <b>todos pendentes</b>.</div>";
G += "<h2>8. Verificação dos motores contra exemplos publicados</h2><table><thead><tr><th>Cálculo</th><th>Exemplo publicado</th><th>Situação</th></tr></thead><tbody>" +
"<tr><td>Engesser-Courbon (η por longarina)</td><td>FROTA, L. E. C. (UnB, 2014), pp. 29-30 e 44 — coeficientes 0,70 / 0,40 / 0,10 / −0,20 e 56,045 / 35,345 / 14,65 / −6,05 %</td><td>conferido no teste automatizado (tools/test-infponteparidade.js)</td></tr>" +
"<tr><td>Viga biapoiada com trem-tipo (M e V)</td><td>conta à mão (M = Q·ΣLI + q·área) — verificação, não paridade</td><td>conferido no teste (tools/test-infponte.js)</td></tr>" +
"<tr><td>Envoltória com o TB-450 completo</td><td><span class='ph'>exemplo resolvido publicado com a NBR 7188 vigente NÃO achado</span></td><td><span class='ph'>paridade NÃO feita</span> para a envoltória com o veículo e multidão da norma</td></tr></tbody></table>";
G += "<h2>9. Pendências e avisos</h2>" + (E.length ? "<ul>" + E.map(function (_) { return "<li class='ph'>" + d(_) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>");
G += "<h2>10. O que este memorial NÃO abrange</h2><ul>" + n.map(function (_) { return "<li>" + d(_) + "</li>"; }).join("") + "</ul>";
G += o(v, e, t);
G += "<h2>Fontes</h2><ul><li>FROTA, L. E. C. — Estudo comparativo entre o método de Courbon e modelos computacionais para análise de tabuleiros de pontes, UnB, 2014, pp. 29-30 e 44.</li><li>IPR-709 (DNIT) Manual de Inspeção de Pontes Rodoviárias, Apêndice A, pp. 383-388.</li><li>IPR-698 (DNER/DNIT) Manual de Projeto de OAE, 1996, pp. 48-49.</li><li>CARVALHO (2022), UFMG, pp. 26-28.</li><li>NBR 8681:2025, Tabelas 1, 2, 4 e 6 (pp. 14-17) · NBR 6120:2019, Tabela 1.</li><li>NBR 7188 e NBR 7187: <span class='ph'>NÃO estão na biblioteca da RA</span>.</li></ul></body></html>";
return { ok: true, html: G, titulo: "Memorial da ponte — " + v.nome, pendencias: E, naoAbrangidos: n.slice(), graficos: I };
}
var q = { VERSAO: 1, gerar: p, grafico: m };
a.InfPonteMemorial = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
