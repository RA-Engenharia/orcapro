/*RA:38ef04d6ac4851eb47c0ab6d37783ca6:977ff79404b8299fb675bec984f9a0f8*/
(function (a) {
"use strict";
function b(m) { return Array.isArray(m) ? m : []; }
function c(m) { return typeof m === "number" && isFinite(m); }
function d(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(m, n) { return m != null && m !== "" && c(Number(m)) ? (Math.round(Number(m) * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ",") : "[valor indefinido]"; }
function f(m) { return c(m) ? Number(m).toExponential(2).replace(".", ",").replace("e+", " × 10^").replace("e-", " × 10^−") : "[N indefinido]"; }
function g(m, n) { var o = m == null ? "" : String(m).trim(); return o ? d(o) : '<span class="ph">[' + d(n) + "]</span>"; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #5b6770;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #c9d0d6;padding:3px 6px;text-align:left;vertical-align:top}th{background:#eceff2}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}" +
".eq{font-family:Cambria,'Times New Roman',serif;font-size:13px;background:#f4f6f8;padding:1px 6px;border-radius:3px}.ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#c9d0d6;background:#f6f8fa}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
}
function i(m, n, o, p) {
var q = "<table><thead><tr>"; m.forEach(function (r, s) { q += "<th" + (o && o.indexOf(s) >= 0 ? ' class="n"' : "") + ">" + d(r) + "</th>"; }); q += "</tr></thead><tbody>";
n.forEach(function (r, s) { q += "<tr" + (p && p[s] ? ' class="fora"' : "") + ">"; r.forEach(function (t, u) { q += "<td" + (o && o.indexOf(u) >= 0 ? ' class="n"' : "") + ">" + t + "</td>"; }); q += "</tr>"; });
return q + "</tbody></table>";
}
var j = [
"Verificação mecanístico-empírica (fadiga do revestimento, deformação permanente, MeDiNa/IS-247): o método usado é o empírico do DNER (IPR-719); o MeDiNa está na biblioteca mas não foi aplicado.",
"Pavimento rígido (placas de concreto): outro método (DNIT IPR-714), não coberto por este memorial.",
"Dimensionamento do pavimento INTERTRAVADO e do PERMEÁVEL: a NBR 15953, a NBR 16416 e a ABCP ET-27 não estão na biblioteca da RA — só a estrutura-tipo como premissa do projetista (ver pendências).",
"Projeto de misturas asfálticas, ensaios de CBR/expansão/granulometria, estudo de jazidas e de empréstimos: dados do projeto, informados.",
"Estudo de tráfego em campo (contagem, pesagem, origem e destino): o N sai dos VMD, das taxas e dos fatores informados; classe de via urbana sem tabela de N na fonte lida — não há valor padrão.",
"Drenagem do pavimento e rebaixamento do lençol (premissa do gráfico: lençol a 1,50 m ou mais do greide de regularização): verificar em projeto.",
"Dimensionamento de acostamento (o IPR-719 diz não haver dados seguros, p. 148) e de pavimento de calçada e de ciclovia."
];
function k(m, n) {
n = n || {}; m = m || {};
var o = n.obra || {}, p = n.documento || {}, q = n.responsavel || {}, r = [], s = m.metodo === "intertravado" || m.metodo === "permeavel" ? m.metodo : "flexivel";
var t = m.trafego, u = m.flex, v = m.alt, w = m.quadro;
if (s === "flexivel" && (!u || !u.camadas || !u.camadas.length)) return { ok: false, motivo: "Sem dimensionamento flexível calculado: calcule antes de gerar o memorial." };
if (s !== "flexivel" && (!v || !v.ok)) return { ok: false, motivo: "Sem estrutura-tipo válida (informe as espessuras das camadas)." };
var x = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial do dimensionamento do pavimento</title><style>" + h() + "</style></head><body>";
x += "<h1>Memorial de cálculo — dimensionamento do pavimento</h1><div class='nota'>Documento " + g(p.numero, "nº do documento") + " · revisão " + g(p.revisao, "revisão") + " · " + g(p.data, "data") + " · " + g(p.situacao, "situação") + "</div>";
x += i(["Obra", "Local", "Proprietário"], [[g(o.nome, "nome da obra"), g((o.endereco || "") + (o.cidade ? " — " + o.cidade : ""), "endereço"), g(o.proprietario, "proprietário")]]);
x += "<h2>1. Objetivo</h2><p>Definir a estrutura do pavimento <b>" + d(m.nome || "") + "</b> (" + d(s === "flexivel" ? "flexível, método do DNER" : s === "intertravado" ? "intertravado — estrutura-tipo como premissa" : "permeável — estrutura-tipo como premissa") + ") e aplicá-la a: " + d(m.alvo || "—") + ". As camadas entram na seção-tipo da via, no corredor, no sólido 3D e nas quantidades do orçamento.</p>";
if (s === "flexivel") {
x += "<h2>2. Método e fontes</h2><ul>" +
"<li><b>Número N</b>: repetições do eixo-padrão de 8,2 tf (18 000 lb) no período de projeto. <span class='eq'>N = Σ Na (a = 1…p) ; Na = 365 · Σ(VMD<sub>i,a</sub> · FV<sub>i</sub>) · c ; FV<sub>i</sub> = Σ FC<sub>j</sub></span> — DNIT IPR-723, Manual de Estudos de Tráfego (2006), 9.5, p. 245-246 (PDF 249-250). O percentual c da faixa de projeto: Tabela 43, p. 246.</li>" +
"<li><b>Fator de equivalência de carga</b> (USACE), P em tf — IPR-723, Tabela 42, p. 244 (PDF 248): eixo simples <span class='eq'>FC = 2,0782·10<sup>−4</sup>·P<sup>4,0175</sup> (P &lt; 8) ; 1,8320·10<sup>−6</sup>·P<sup>6,2542</sup> (P ≥ 8)</span>; tandem duplo <span class='eq'>1,5920·10<sup>−4</sup>·P<sup>3,472</sup> (P &lt; 11) ; 1,5280·10<sup>−6</sup>·P<sup>5,484</sup> (P ≥ 11)</span>; tandem triplo <span class='eq'>8,0359·10<sup>−5</sup>·P<sup>3,3549</sup> (P &lt; 18) ; 1,3229·10<sup>−7</sup>·P<sup>5,5789</sup> (P ≥ 18)</span>. AASHTO: Tabela 41, p. 244.</li>" +
"<li><b>Crescimento</b>: ano a ano, geométrico por período (IPR-723, Tabela 46, p. 249) ou, pelo IPR-719 p. 143 (PDF 146), progressão aritmética <span class='eq'>Vm = V1·[2 + (P − 1)·t/100]/2 ; Vt = 365·P·Vm</span> ou geométrica <span class='eq'>Vt = 365·V1·[((1 + t/100)<sup>P</sup> − 1)/(t/100)]</span>, com <span class='eq'>N = Vt · FV</span>. Fator climático regional FR = 1,0 (IPR-719, p. 146, PDF 149).</li>" +
"<li><b>Espessura total</b> em função de N e do CBR — DNIT IPR-719, Manual de Pavimentação (2006), Figura 43 e equação, p. 149 (PDF 152): <span class='eq'>H<sub>t</sub> = 77,67 · N<sup>0,0482</sup> · CBR<sup>−0,598</sup></span> (cm; espessura em termos de material com K = 1,00).</li>" +
"<li><b>Coeficientes de equivalência estrutural K</b> — IPR-719, Tabela 31, p. 146 (PDF 149): concreto betuminoso 2,00 · pré-misturado a quente 1,70 · a frio 1,40 · penetração 1,20 · camadas granulares 1,00 · solo-cimento 1,70 / 1,40 / 1,20.</li>" +
"<li><b>Espessura mínima do revestimento betuminoso</b> — IPR-719, Tabela 32, p. 147 (PDF 150): N ≤ 10<sup>6</sup> tratamento superficial; ≤ 5·10<sup>6</sup> 5,0 cm; ≤ 10<sup>7</sup> 7,5 cm; ≤ 5·10<sup>7</sup> 10,0 cm; acima 12,5 cm.</li>" +
"<li><b>Camadas</b> — IPR-719, p. 148 (PDF 151), resolvidas em sequência: <span class='eq'>R·K<sub>R</sub> + B·K<sub>B</sub> ≥ H<sub>20</sub></span> ; <span class='eq'>R·K<sub>R</sub> + B·K<sub>B</sub> + h<sub>20</sub>·K<sub>S</sub> ≥ H<sub>n</sub></span> ; <span class='eq'>R·K<sub>R</sub> + B·K<sub>B</sub> + h<sub>20</sub>·K<sub>S</sub> + h<sub>n</sub>·K<sub>Ref</sub> ≥ H<sub>m</sub></span>. H<sub>m</sub>, H<sub>n</sub> e H<sub>20</sub> são as espessuras totais para o CBR do subleito, do reforço e 20 (a sub-base é sempre tratada com CBR 20, p. 147).</li>" +
"<li><b>Materiais</b> — IPR-719, p. 142 (PDF 145): subleito expansão ≤ 2 % e CBR ≥ 2 %; reforço CBR maior que o do subleito e expansão ≤ 1 %; sub-base CBR ≥ 20 %, IG = 0, expansão ≤ 1 %; base CBR ≥ 80 % (≥ 60 % para N ≤ 5·10<sup>6</sup>), expansão ≤ 0,5 %, LL ≤ 25 % e IP ≤ 6 % (ou EA &gt; 30). <b>Espessuras</b> p. 147 (PDF 150): compactação 10 a 20 cm por camada; construtiva mínima 15 cm.</li></ul>";
x += "<h2>3. Tráfego — número N</h2>";
if (t && t.ok) {
if (t.modo === "direto") x += "<p>N informado diretamente: <b>" + f(t.N) + "</b>. Fonte: " + g(t.fontes && t.fontes[t.fontes.length - 1], "fonte do N") + ".</p>";
else {
x += "<p>Período de projeto: " + e(t.periodo, 0) + " anos · fator de equivalência: " + (t.metodoFC === "aashto" ? "AASHTO" : "USACE") + " · crescimento: " + d(t.crescimento === "anual" ? "ano a ano (IPR-723)" : t.crescimento === "aritmetica" ? "progressão aritmética (IPR-719)" : "progressão geométrica (IPR-719)") + " · FR = " + e(t.FR, 2) + (t.c != null ? " · c = " + e(t.c, 0) + " %" : "") + ".</p>";
x += i(["Classe", "VMD no ano de abertura", "FV", "Origem do FV"], b(t.classes).map(function (A) { return [d(A.nome), e(A.vmd, 0), e(A.fv, 4), d(A.origem)]; }), [1, 2]);
if (b(t.anos).length) { var y = t.anos, z = y.length > 8 ? [y[0], y[1], y[2], y[y.length - 2], y[y.length - 1]] : y; x += "<p class='nota'>Na por ano (primeiros e últimos; o N é o acumulado do último):</p>" + i(["Ano", "Na", "N acumulado"], z.map(function (A) { return [e(A.ano, 0), f(A.Na), f(A.Nacum)]; }), [1, 2]); }
else x += "<p>Vt = " + f(t.Vt) + " · FV médio = " + e(t.FVmedio, 4) + ".</p>";
x += "<p><b>N de projeto = " + f(t.N) + "</b></p>";
if (b(t.anos).length) x += "<p class='nota'>Observação sobre a conferência com o exemplo do IPR-723 (p. 247-250): os Na impressos na Tabela 48 do manual ficam de 6 a 14 % ACIMA do que a fórmula do próprio manual (item 9.5) dá com os mesmos dados. Isto NÃO é arredondamento: este cálculo segue a fórmula, não os números impressos na tabela.</p>";
}
b(t.fontes).forEach(function (A) { x += "<div class='nota'>" + d(A) + "</div>"; });
b(t.pendencias).forEach(function (A) { r.push("Tráfego: " + A); });
} else x += "<div class='cx'>N não calculado: " + d((t && t.motivo) || "dados de tráfego ausentes") + ".</div>";
x += "<h2>4. Dimensionamento</h2>";
x += i(["Grandeza", "Valor", "Fonte"], [
["N de projeto", f(u.N), "item 3"], ["CBR do subleito (m)", e(u.cbrSubleito, 1) + " %", "ensaio informado"],
["H<sub>m</sub> = 77,67·N<sup>0,0482</sup>·CBR<sup>−0,598</sup>", e(u.H.Hm, 2) + " cm", "IPR-719, p. 149"], ["H<sub>20</sub> (CBR 20)", e(u.H.H20, 2) + " cm", "IPR-719, p. 147 e 149"], u.fator12 ? ["H<sub>20</sub> adotado (× 1,2, opção conservadora, N &gt; 10<sup>7</sup>)", e(u.H.H20adotado, 2) + " cm", "DNER 1981 — NÃO CONFERIDO na biblioteca"] : ["Opção conservadora 1,2·H<sub>20</sub>", "desligada", "—"],
u.H.Hn != null ? ["H<sub>n</sub> (CBR do reforço " + e(u.H.CBRn, 1) + " %)", e(u.H.Hn, 2) + " cm", "IPR-719, p. 148-149"] : ["Reforço do subleito", "não usado", "—"],
["Revestimento mínimo (" + d(u.R.faixa) + ")", u.R.tsd ? "tratamento superficial (espessura desprezível)" : e(u.R.minimoCm, 1) + " cm", "IPR-719, Tabela 32, p. 147"],
["Revestimento adotado", u.R.tsd ? "—" : e(u.R.cm, 1) + " cm, K<sub>R</sub> = " + e(u.R.K, 2) + " (" + d(u.R.material) + ")", "Tabela 31, p. 146"]]);
if (u.H.abacoHm != null) x += "<p class='nota'>Conferência com o ábaco (Figura 43, retas lidas do desenho do PDF): H<sub>m</sub> = " + e(u.H.abacoHm, 1) + " cm e H<sub>20</sub> = " + e(u.H.abacoH20, 1) + " cm. A equação impressa no manual fica acima do ábaco (de 2 a 18 % para N ≥ 10<sup>5</sup>): o dimensionamento usa a equação, do lado seguro.</p>";
x += "<h3>Camadas</h3>" + i(["Camada", "Material", "K", "Calculada (cm)", "Adotada (cm)", "Camadas de compactação"], u.detalhe.map(function (A) { return [d(A.nome), d(A.material), e(A.K, 2), e(A.calculadoCm, 2), e(A.cm, 0), A.id === "rev" ? "—" : e(A.compactacao, 0)]; }), [2, 3, 4, 5]);
x += "<h3>Inequações (IPR-719, p. 148)</h3>" + i(["Inequação", "Primeiro membro (cm)", "Segundo membro (cm)", "Situação"], u.inequacoes.map(function (A) { return [A.id + ": <span class='eq'>" + d(A.texto) + "</span>", e(A.esq, 2), e(A.dir, 2), A.ok ? "atendida" : "<span class='ph'>NÃO atendida</span>"]; }), [1, 2], u.inequacoes.map(function (A) { return !A.ok; }));
x += "<p>Espessura total do pavimento: <b>" + e(u.espessuraPavimentoCm, 0) + " cm</b>.</p>";
x += "<h3>Requisitos dos materiais (IPR-719, p. 142)</h3>" + (b(u.verificacoes).length ? i(["Verificação", "Situação"], u.verificacoes.map(function (A) { return [d(A.texto), A.ok ? "atende" : "<span class='ph'>NÃO atende</span>"]; }), null, u.verificacoes.map(function (A) { return !A.ok; })) : "<p>Sem ensaios informados.</p>");
b(u.avisos).forEach(function (A) { r.push("Aviso do cálculo: " + A); });
b(u.pendencias).forEach(function (A) { if (r.indexOf(A) < 0) r.push(A); });
} else {
x += "<h2>2. Método e fontes</h2><div class='cx'><b>Sem dimensionamento por norma.</b> A biblioteca de normas da RA não tem " + d(v.fontes && v.fontes[0] ? v.fontes[0] : "a norma do método") + ". As camadas abaixo são a estrutura-tipo informada como <b>premissa</b> do projetista.</div>";
x += "<h2>3. Estrutura-tipo (premissa)</h2>" + i(["Camada", "Material", "Espessura (cm)"], v.camadas.map(function (A) { return [d(A.nome), d(A.material), e(A.espessura * 100, 1)]; }), [2]);
x += "<p class='nota'>" + d(v.fonteCamadas) + "</p>";
b(v.pendencias).forEach(function (A) { r.push(A); });
}
x += "<h2>" + (s === "flexivel" ? "5" : "4") + ". Quantitativos por camada</h2>";
if (w && b(w.linhas).length) {
x += i(["Camada", "Material", "Espessura (m)", "Área (m²)", "Volume (m³)", "Massa (t)"], w.linhas.map(function (A) { return [d(A.nome), d(A.material), e(A.espessura, 3), e(A.areaM2, 2), e(A.volumeM3, 2), A.betuminosa ? (A.massaT != null ? e(A.massaT, 1) : "<span class='ph'>[informar densidade]</span>") : "—"]; }), [2, 3, 4, 5]);
x += "<p class='nota'>Volume por camada do corredor da via (largura da pista + sarjeta × comprimento, com as esquinas) — o mesmo que alimenta o orçamento. Massa de CBUQ = volume × densidade informada" + (m.densidadeCBUQ ? " (" + e(m.densidadeCBUQ, 3) + " t/m³)" : "") + ". Códigos SINAPI: só por escolha do orçamentista entre os candidatos da base carregada; nenhum código é escrito aqui.</p>";
b(w.pendencias).forEach(function (A) { if (r.indexOf(A) < 0) r.push(A); });
} else x += "<p>Sem quantidades: aplique o pavimento a uma via com corredor calculado (eixo + greide).</p>";
x += "<h2>" + (s === "flexivel" ? "6" : "5") + ". Pendências</h2>" + (r.length ? "<ul>" + r.map(function (A) { return "<li class='ph'>" + d(A) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
x += "<h2>" + (s === "flexivel" ? "7" : "6") + ". O que este memorial não abrange</h2><ul>" + j.map(function (A) { return "<li>" + d(A) + "</li>"; }).join("") + "</ul>";
x += "<h2>" + (s === "flexivel" ? "8" : "7") + ". Responsável técnico</h2>" + i(["Nome", "Título", "Conselho / registro", "Empresa"], [[g(q.nome, "nome"), g(q.titulo, "título"), g((q.conselho || "") + " " + (q.crea || ""), "registro"), g(q.empresa, "empresa")]]);
x += "</body></html>";
return { ok: true, html: x, titulo: "Memorial do dimensionamento do pavimento", pendencias: r, naoAbrangidos: j.slice() };
}
var l = { VERSAO: 1, gerar: k };
a.InfPavMemorial = l; if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
