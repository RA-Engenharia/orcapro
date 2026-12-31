/*RA:56f6b70c077ac5ba856f288ef2a10680:e4495d627b13d231b2639b4c6e3e4cf1*/
(function (a) {
"use strict";
var b = "referência bibliográfica secundária";
var c = [
[/[A-ZÀ-Ú][A-ZÀ-Ú-]{2,},\s*(?:[A-Z]\.\s*){1,3}[^|<()]*?…,\s*p\.\s*\d+\s*\(TCC p\.\s*\d+\)/g, b],
[/[A-ZÀ-Ú][A-ZÀ-Ú-]{2,},\s*(?:[A-Z]\.\s*){1,3}[^|<]*?\bTCC\b[^|<]*?((?:19|20)\d\d)/g, b + " ($1)"],
[/\bTCC\b,?\s*(?:[A-Z]{2,8},\s*)?(?:[A-ZÀ-Ú][\wÀ-ú]+(?: [A-ZÀ-Ú][\wÀ-ú]+)*,\s*)?((?:19|20)\d\d)/g, b + " ($1)"],
[/(?:Figura|Tabela|Quadro)\s+\d+\s+do\s+TCC\s*=\s*/g, ""],
[/(?:Figura|Tabela|Quadro)\s+\d+\s+do\s+TCC\s*\(/g, "("],
[/\s*\(TCC p\.\s*\d+\)/g, ""],
[/NOVACAP\/DF\.[^|<]*?(?:\(R\d+\)|…)/g, b + " (memorial de projeto de instalações hidrossanitárias de órgão público)"],
[/(?:Tabela|Figura|Quadro)\s+(\d+)\s+do\s+memorial\b/g, "$&"],
[/,?\s*p\.\s*PDF p\.\s*\d+/g, ""],
[/\bPDF p\.\s*\d+/g, ""],
[/(?:[A-ZÀ-Ú]{3,},\s*(?:[A-Z]\.\s*){1,3};?\s*)+(?=apostila|referência bibliográfica secundária)/g, ""],
[/\bapostila\b[^|<.;()]*(?:PUC[^|<.;()]*)?/gi, b],
[/(referência bibliográfica secundária)\.?\s*PUC Goi[áa]s/g, "$1"],
[/(?:(?:na|no|em|da|do) )?c[óo]pia hospedada no blog[^|<.;()]*/gi, b],
[/\bblog\b[^|<.;()]*/gi, b],
[/;?\s*exemplar pr[óo]prio pendente[^|<]*?(?=\s*[|<]|$)/g, ""],
[/\(c[óo]pia n[ãa]o arquivada[^)]*\)/gi, ""],
[/\s*\(via TCC[^)]*\)/g, ""],
[/\s*\((?:parametros|opcoes|config)\.[\w.]+\)/g, ""],
[/\(\s*HidNormas:[^)]*\)/g, "(tabelas de norma do cálculo)"],
[/\bHidNormas\b/g, "acervo de normas"],
[/\bpadrão do motor\b/g, "padrão do cálculo"],
[/Decisão do RT \(gerente do hidro\)/g, "Decisão do responsável técnico"],
[/\bgerente do hidro\b/g, "responsável técnico"],
[/\s*\(valores com o item; exemplarLicenciado: false\)/g, ""],
[/leitura do motor, o texto/g, "leitura adotada no projeto; o texto"],
[/pelo motor da piscina/g, "pelo cálculo da piscina"],
[/informada pelo chamador/g, "informada no projeto"],
[/\bos motores\b/g, "o cálculo"],
[/\(NR-24, NR-18, MEC 2006, RDC 50\)/g, "(cada linha com a sua fonte)"],
[/sólido "c487-coz-inferior:\d+" do móvel \(o cooktop desenhado\)/g, "cooktop desenhado no móvel da cozinha"],
[/c487-parede-E-MURO-E1/g, "no muro esquerdo (E1)"],
[/\bfogao\b/g, "fogão"],
[/Os ábacos \(a\) aresta viva e \(b\) funil de saída da NBR 10844 \(Figura 5 da norma; Figura 4\.5 do UFSM\) são desenhos e não foram digitalizados em tabela\. Só há a tabela de Botelho & Ribeiro Jr\. \(secundária, do livro-texto\)\./g, "Os ábacos da NBR 10844 (aresta viva e funil de saída) não estão digitalizados em tabela; o condutor vertical foi conferido pela tabela de capacidade do livro-texto (fonte secundária)."],
[/(parede )?\bc487-parede-([A-Z][A-Za-z0-9-]*)/g, "parede $2"],
[/\bind\.dilatacao\.pontos_fixos(?:\[cobre\])?/g, "distância máxima entre pontos fixos (cobre)"],
[/\bap\.condutor_vertical\.abacos\b/g, "ábaco do condutor vertical"],
[/;\s*informe opcoes\.[\w.]+[^)|<]*/g, ""],
[/\s*\([a-z][a-z0-9_]+(?:\.[a-z0-9_]+){2,}\)/g, ""],
[/\s*\([a-z][a-z0-9]+\.[a-z0-9]*_[a-z0-9_]*\)/g, ""],
[/\bTCC\b/g, b],
[/(?:dados-fonte|docs|tools|js)\/[\w./-]+/g, ""]
];
var d = { pvc_soldavel: "PVC soldável", pvc_roscavel: "PVC roscável", pvc_serie_r: "PVC série reforçada", pvc_esgoto: "PVC esgoto (série normal)", pvc_esgoto_enterrado: "PVC ocre enterrado (NBR 7362)",
condutor_horizontal: "condutor horizontal", condutor_vertical: "condutor vertical", pia_cozinha: "pia de cozinha", bacia_caixa_acoplada: "bacia com caixa acoplada", caixa_inspecao: "caixa de inspeção",
maquina_lavar_roupa: "máquina de lavar roupa", ducha_higienica: "ducha higiênica", ralo_seco: "ralo seco", ralo_sifonado: "ralo sifonado", caixa_sifonada: "caixa sifonada", agua_fria: "água fria",
registro_gaveta: "registro de gaveta", registro_esfera: "registro de esfera", registro_pressao: "registro de pressão", gas_residencial: "gás residencial" };
function e(gb) {
return gb.replace(/[a-z][a-z0-9]*(?:_[a-z0-9]+)+/g, function (hb, ib, jb) {
var kb = ib > 0 ? jb.charAt(ib - 1) : "", lb = jb.substr(ib + hb.length, 2);
if (/[\w.\/\-\[:#]/.test(kb) || /^(?:\.[A-Za-z0-9]|[\/\-\[\]])/.test(lb)) return hb;
return Object.prototype.hasOwnProperty.call(d, hb) ? d[hb] : hb.replace(/_/g, " ");
});
}
function f() { return a.HidTextoDoc || (typeof require === "function" ? (function () { try { return require("./hidtextodoc.js"); } catch (gb) { return null; } })() : null); }
function g(gb) {
var hb = String(gb == null ? "" : gb);
c.forEach(function (jb) { hb = hb.replace(jb[0], jb[1]); });
hb = e(hb);
var ib = f(); if (ib) hb = ib.texto(hb);
return hb.replace(/\(\s*\)/g, "").replace(/,\s*,/g, ",").replace(/\s+([,.;])/g, "$1").replace(/[ \t]{2,}/g, " ");
}
var h = /(?:\b(?:entrada|opcoes|config|cfg)\.|\b[a-z]+_[a-z0-9_]+|\b[a-z]{3,}[A-Z][a-z]\w*|\.js\b|\binform(?:e|ar)\b)/;
function i(gb) {
return String(gb == null ? "" : gb)
.replace(/\s*\((?:[^()]|\([^()]*\))*\)/g, function (hb) { return h.test(hb) ? "" : hb; })
.replace(/(?:\s*[—–;:,]|\s+-|\s+e|\s+ou)\s*\binform(?:e|ar)\b[\s\S]*$/i, "")
.replace(/,?\s*que N[ÃA]O est[áa] na biblioteca da RA/gi, "")
.replace(/:\s*o (?:valor|crit[ée]rio) num[ée]rico n[ãa]o est[áa] no texto lido/gi, "")
.trim();
}
var j = /(?:\b(?:tools|js|dados-fonte)\/|\.js\b|\bBim[A-Z]\w*\.|\bHid[A-Z]\w*\.|\bClim[A-Z]\w*\.|ordem direta|vale como regra do projeto|\(F\d\)|\bo motor\b|a ferramenta|o TA\b|\bTA punha|\bTraçar automaticamente\b|Corrigir sozinho|DECIS[ÃA]O DO ROG|ESTADO DO MODELO|AUTOCORRE[ÇC][ÃA]O|\bRogério\b|ROG[ÉE]RIO)/;
var k = /^\s*(?:PILARES|preparo estrutural)/i;
function l(gb) {
var hb = String(gb == null ? "" : gb).replace(/^DECIS[ÃA]O DO ROG[ÉE]RIO[^:]*:\s*/i, "");
if (k.test(hb)) return "";
var ib = hb.split(/\s*\|\s*/).map(function (jb) {
var kb = jb.match(/[\s\S]+?(?:[.!?](?=\s+[A-ZÀ-Ú"(]|\s*$)|$)/g) || [];
return g(kb.filter(function (lb) { return !j.test(lb); }).join(" ")).trim();
}).filter(Boolean);
return ib.join(" | ");
}
function m(gb) {
gb = gb || {};
var hb = String(gb.crea == null ? "" : gb.crea).trim(), ib = String(gb.conselho || "").trim();
var jb = /^(CREA|CAU|CRT)(?:[\s\-\/]*(?:n[ºo°.]*))?[\s:\-]*(.*)$/i.exec(hb);
if (jb) { if (!ib) ib = jb[1].toUpperCase(); hb = jb[2].trim(); }
return { conselho: ib || "CREA", num: hb };
}
function n(gb) { var hb = m(gb); return hb.conselho + " nº " + (hb.num || "[Nº]"); }
function o(gb) {
gb = gb || {};
var hb = String(gb.endereco || "").trim(), ib = String(gb.cidade || "").trim();
if (!hb) return ib;
if (ib && hb.toLowerCase().indexOf(ib.toLowerCase()) >= 0) return hb;
return [hb, ib].filter(Boolean).join(" — ");
}
var p = String.fromCharCode(160), q = "−";
var r = { indefinidos: [] };
var s = /\b(undefined|nan|null|infinity)\b/i, t = /\b(undefined|nan|null|infinity)\b/gi;
var u = { azul: "#00406A", marrom: "#6F5F48", verde: "#3F7818", areia: "#A89868", falha: "#a3352b", alerta: "#c27c2c" };
function v(gb) { return typeof gb === "number" && isFinite(gb); }
function w(gb) { return Array.isArray(gb) ? gb : []; }
function x(gb) { return w(gb).filter(function (hb) { return hb && typeof hb === "object" && !Array.isArray(hb); }); }
function y(gb) { return gb && typeof gb === "object" && !Array.isArray(gb) ? gb : {}; }
function z(gb, hb) {
if (!v(gb)) return "—";
hb = hb == null ? 2 : hb;
var ib = Math.abs(gb).toFixed(hb), jb = ib.split("."), kb = jb[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (gb < 0 && Number(ib) !== 0 ? q : "") + kb + (jb.length > 1 ? "," + jb[1] : "");
}
function A(gb, hb) { return z(gb, hb).replace(/(,\d*?)0+$/, "$1").replace(/,$/, ""); }
function B(gb, hb, ib) { return v(gb) ? z(gb, hb) + p + ib : "—"; }
function C(gb) { return String(gb == null ? "" : gb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
var D = /(\d)\.(\d{1,3})(?=\s?(?:m|cm|mm|kPa|m\/s|L\/s|m³\/h|m³|h|%)(?![\wÀ-ú]))|(\d)\.(\d{1,2})(?=\s?L(?![\wÀ-ú\/]))/g;
function E(gb, hb, ib, jb, kb) { return hb != null && hb !== undefined && ib !== undefined ? hb + "," + ib : jb + "," + kb; }
function F(gb, hb) {
var ib = g(gb).replace(D, E);
if (s.test(ib)) { ib = ib.replace(t, "[valor indefinido]"); r.indefinidos.push((hb ? hb + ": " : "") + ib.slice(0, 90)); }
return C(ib);
}
function G(gb, hb) { var ib = gb == null ? "" : String(gb).trim(); return ib ? C(ib) : '<span class="ph">[' + C(hb) + "]</span>"; }
function H(gb) {
function hb(ib) { return (ib < 10 ? "0" : "") + ib; }
if (gb instanceof Date && !isNaN(gb.getTime())) return hb(gb.getDate()) + "/" + hb(gb.getMonth() + 1) + "/" + gb.getFullYear();
if (typeof gb === "string" && gb.trim()) return gb.trim();
return H(new Date());
}
function I(gb) { return '"' + String(gb == null ? "" : gb).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").replace(/</g, "\\3c ") + '"'; }
function J(gb) { return typeof gb === "string" && (/^data:image\/(png|jpe?g|webp|gif|svg\+xml)[;,]/i.test(gb) || /^https?:\/\/\S+$/i.test(gb)); }
function K(gb, hb, ib) { return z(gb, 0) + " " + (gb === 1 ? hb : ib); }
function L(gb) { var hb = []; gb.forEach(function (ib) { if (ib != null && ib !== "" && hb.indexOf(ib) < 0) hb.push(ib); }); return hb; }
var M = [
{ id: "objeto", titulo: "Objeto e escopo desta emissão" },
{ id: "normas", titulo: "Método de cálculo, normas e tabelas, com tipo de fonte" },
{ id: "premissas", titulo: "Premissas e decisões de engenharia" },
{ id: "confirmacoes", titulo: "Confirmações do responsável técnico" },
{ id: "programa", titulo: "Programa de necessidades" },
{ id: "af", titulo: "Água fria" },
{ id: "es", titulo: "Esgoto sanitário e ventilação" },
{ id: "recalque", titulo: "Recalque" },
{ id: "aq", titulo: "Água quente" },
{ id: "ap", titulo: "Águas pluviais e aproveitamento de água de chuva" },
{ id: "incendio", titulo: "Incêndio (hidrantes, extintores e reserva técnica)" },
{ id: "tratamento", titulo: "Tratamento (fossa, ETE ou ETA) e unidades cotadas" },
{ id: "industrial", titulo: "Fluidos industriais (ar comprimido, vapor, óleo, gás)" },
{ id: "gas", titulo: "Gás combustível (GLP) — abrigo e rede embutida" },
{ id: "clima", titulo: "Climatização" },
{ id: "materiais", titulo: "Materiais e peças especificados" },
{ id: "verificacoes", titulo: "Verificações" },
{ id: "decisoes", titulo: "Decisões de projeto" },
{ id: "pendencias", titulo: "Avisos e pendências" },
{ id: "conclusao", titulo: "Conclusão" },
{ id: "referencias", titulo: "Referências" },
{ id: "termo", titulo: "Responsabilidade técnica" }
];
function N(gb) { for (var hb = 0; hb < M.length; hb++) if (M[hb].id === gb) return hb + 1; return "—"; }
function O() { this.nTab = 0; this.avisos = []; this.conf = []; this.naoAbr = []; }
O.prototype.tab = function (gb, hb, ib, jb) {
jb = jb || {};
if (!ib || !ib.length) return jb.vazio ? '<p class="nota">' + jb.vazio + "</p>" : "";
this.nTab++;
var kb = '<table class="t' + (jb.classe ? " " + jb.classe : "") + (ib.length <= 10 ? " curta" : "") + '"><caption><b>Tabela ' + this.nTab + "</b> — " + gb + "</caption>";
if (hb) kb += "<thead><tr>" + hb.map(function (lb) { return typeof lb === "string" ? "<th>" + lb + "</th>" : '<th class="' + lb.c + '">' + lb.t + "</th>"; }).join("") + "</tr></thead>";
kb += "<tbody>" + ib.join("") + "</tbody></table>";
if (jb.nota) kb += '<p class="nota">' + jb.nota + "</p>";
return kb;
};
O.prototype.aviso = function (gb) { if (this.avisos.indexOf(gb) < 0) this.avisos.push(gb); };
O.prototype.conferir = function (gb, hb, ib) { this.conf.push({ id: gb, ok: !!hb, texto: ib }); if (!hb) this.aviso("Conferência falhou — " + ib); };
O.prototype.naoAbrangido = function (gb) { if (this.naoAbr.indexOf(gb) < 0) this.naoAbr.push(gb); };
function P(gb, hb) { return "<td" + (hb ? ' class="' + hb + '"' : "") + ">" + (gb == null ? "" : gb) + "</td>"; }
function Q(gb) { return P(gb, "n"); }
function R(gb, hb) { return "<tr" + (hb ? ' class="' + hb + '"' : "") + ">" + gb.join("") + "</tr>"; }
function S(gb) { return { t: gb, c: "n" }; }
function T(gb) { return "<h3>" + gb + "</h3>"; }
function U(gb, hb) { return '<div class="caixa' + (hb ? " " + hb : "") + '">' + gb + "</div>"; }
function V(gb, hb, ib) { gb.naoAbrangido(ib || hb); return U("<b>Não abrangido nesta emissão.</b> " + hb.charAt(0).toUpperCase() + hb.slice(1), "neutra"); }
function W(gb) {
if (gb === "ok") return '<span class="ok">OK</span>';
if (gb === "reprovado") return '<span class="falha">NÃO ATENDE</span>';
if (gb === "pendente") return '<span class="pend">PENDENTE</span>';
if (gb === "nao_aplicavel") return '<span class="neutro">NÃO SE APLICA</span>';
if (gb === "recomendacao") return '<span class="pend">ACIMA DO RECOMENDADO</span>';
return '<span class="pend">NÃO VERIFICADO</span>';
}
function X(gb) { return gb === "reprovado" ? "linha-falha" : (gb === "pendente" || gb === "recomendacao" || gb === "sem_preco_uf" ? "linha-alerta" : ""); }
function Y(gb, hb) {
if (gb.status === "vinculado" && gb.codigoSinapi) return "<b>" + F(gb.codigoSinapi, hb) + "</b> (" + F((gb.ufSinapi || "") + " " + (gb.competenciaSinapi || ""), hb) + ")";
if (gb.status === "sem_preco_uf" && gb.codigoSinapi) return "<b>" + F(gb.codigoSinapi, hb) + "</b> — <b>sem preço na UF</b> (informar o custo)";
return "pendente: " + F(gb.motivoPendente || "sem composição equivalente na SINAPI", hb);
}
function Z(gb, hb, ib, jb) {
return gb.tab(hb, ["Item", S("Quantidade"), "Un.", "SINAPI", "Observação"],
ib.map(function (kb) { return R([P(F(kb.item, jb)), Q(v(kb.quantidade) ? z(kb.quantidade, 0) : "<b>não verificado</b>"), P(F(kb.unidade, jb)), P(Y(kb, jb)), P(F(kb.obs, jb))], X(kb.status)); }), { classe: "compacta" });
}
function _(gb) { gb = y(gb); return gb.tipo === "primaria" ? "primária" : (gb.tipo === "secundaria" ? "SECUNDÁRIA" : "não informado"); }
function $(gb) {
gb = y(gb);
if (!gb.chave && !gb.norma) return "—";
return F([gb.norma, gb.edicao ? "ed. " + gb.edicao : "", gb.tabela ? "tab. " + gb.tabela : "", gb.pagina ? "p. " + gb.pagina : ""].filter(Boolean).join(", ")) + " <i>(" + _(gb) + ")</i>";
}
function aa(gb, hb) { gb = w(gb); return gb.length ? gb.map(function (ib) { return F(ib, hb); }).join("<br>") : "—"; }
function ba(gb) { var hb = []; w(gb).forEach(function (ib) { if (hb[hb.length - 1] !== ib) hb.push(ib); }); return hb; }
function ca(gb) { return w(gb).length ? "não verificado: falta " + w(gb).map(function (hb) { return "<code>" + C(hb) + "</code>"; }).join(", ") : ""; }
function da(gb, hb) {
var ib = y(hb.obra), jb = y(hb.responsavel), kb = y(hb.documento);
var lb = y(y(gb.sistemas).agua_fria), mb = y(y(gb.sistemas).esgoto);
return {
r: gb, op: hb, ob: ib, rp: jb, d: kb,
obraNome: ib.nome ? String(ib.nome) : "[OBRA]",
num: kb.numero || "", rev: kb.revisao || "R00", data: H(kb.data),
af: lb, es: mb, rc: gb.recalque && typeof gb.recalque === "object" ? gb.recalque : null,
aq: y(gb.sistemas).agua_quente && typeof gb.sistemas.agua_quente === "object" ? gb.sistemas.agua_quente : null,
ap: y(gb.sistemas).pluvial && typeof gb.sistemas.pluvial === "object" ? gb.sistemas.pluvial : null,
inc: y(gb.sistemas).incendio && typeof gb.sistemas.incendio === "object" ? gb.sistemas.incendio : null,
tr: y(gb.sistemas).tratamento && typeof gb.sistemas.tratamento === "object" ? gb.sistemas.tratamento : null,
ind: y(gb.sistemas).industrial && typeof gb.sistemas.industrial === "object" ? gb.sistemas.industrial : null,
gas: y(gb.sistemas).gas && typeof gb.sistemas.gas === "object" ? gb.sistemas.gas : null,
ch: y(gb.sistemas).chuva && typeof gb.sistemas.chuva === "object" ? gb.sistemas.chuva : null,
verifs: x(gb.verificacoes), fixture: gb.fixture === true,
clima: hb.clima && typeof hb.clima === "object" && Array.isArray(hb.clima.ambientes) ? hb.clima : null
};
}
var ea = { "af.aparelhos": "tabela de aparelhos de água fria", "es.aparelhos": "tabela de aparelhos de esgoto", "ind.dilatacao.pontos_fixos": "distância máxima entre pontos fixos (dilatação da tubulação)", "ap.condutor_vertical.abacos": "ábaco do condutor vertical", "entrada.alimentador": "alimentador predial" };
function fa(gb) {
return String(gb == null ? "" : gb).replace(/\[([a-z_]+)=([^\]]*)\]/g, function (hb, ib, jb) { return "(" + ib.replace(/_/g, " ") + ": " + jb.replace(/_/g, " ") + ")"; }).replace(/\b([a-z]{2,}(?:\.[a-z][a-z_0-9]*)+)(\[[^\]]*\])?/g, function (hb, ib, jb) {
var kb = ea[ib] || ib.split(".").pop().replace(/_/g, " ");
return kb + (jb ? " (" + jb.slice(1, -1).replace(/=/g, ": ").replace(/_/g, " ") + ")" : "");
});
}
var ga = "Prevalece o dimensionamento adotado no projeto; o responsável técnico confere este item antes da execução e registra a confirmação.";
var ha = [
[/ducha/i, "Adotados a vazão e o peso da ficha do fabricante da ducha higiênica instalada (valor a registrar pelo responsável técnico na compra); a rede segue dimensionada com esse ponto."],
[/[áa]baco|condutor vertical/i, "Condutores verticais conferidos pela tabela de capacidade disponível (fonte secundária), com folga nas verificações; o ábaco da norma é conferido pelo responsável técnico."],
[/pontos fixos|dilata/i, "Rede embutida em parede e piso, sem trecho aparente: a verificação é tratada como não aplicável; o responsável técnico confirma."],
[/alimentador/i, "Pressão mínima da rede pública e traçado do ramal a obter da concessionária; o projeto prevê a espera da boia na cota indicada e o alimentador é dimensionado com esses dados."],
[/press[ãa]o din[âa]mica|press[ãa]o m[íi]nima/i, "Pressão dinâmica a conferir pelo responsável técnico no ponto mais desfavorável (vazão de projeto, perdas e a carga das caixas indicada nas pranchas) antes da execução."]
];
function ia(gb, hb) {
if (hb) return hb;
for (var ib = 0; ib < ha.length; ib++) if (ha[ib][0].test(gb)) return ha[ib][1];
return ga;
}
var ja = [[/[áa]bacos?/i, "Condutor vertical pelo ábaco da NBR 10844"], [/pontos fixos/i, "Distância máxima entre pontos fixos da tubulação de cobre (dilatação)"],
[/alimentador predial|pressão mínima da rede pública/i, "Alimentador predial: pressão mínima da rede pública e traçado do ramal (concessionária)"]];
function ka(gb) { for (var hb = 0; hb < ja.length; hb++) if (ja[hb][0].test(String(gb))) return ja[hb][1]; return null; }
function la(gb, hb) {
var ib = [], jb = {}, kb = {}, lb = {};
function mb(nb, ob, pb) {
var qb = fa(g(i(nb))).replace(/\s+/g, " ").trim(); if (!qb || jb[qb]) return;
for (var rb = 0; rb < ja.length; rb++) if (ja[rb][0].test(qb)) { if (lb[rb]) return; lb[rb] = 1; qb = ja[rb][1]; break; }
if (jb[qb]) return;
var sb = /^(.*?)\s+—\s+(\S+)$/.exec(qb);
if (sb) {
var tb = kb[sb[1] + "|" + ob];
if (tb) { if (tb.alvos.indexOf(sb[2]) < 0) tb.alvos.push(sb[2]); jb[qb] = 1; return; }
kb[sb[1] + "|" + ob] = { alvos: [sb[2]], idx: ib.length };
jb[qb] = 1; ib.push({ item: qb, base: sb[1], motivo: fa(g(ob || "")).trim(), premissa: g(ia(sb[1], pb)) }); return;
}
jb[qb] = 1; ib.push({ item: qb, motivo: fa(g(ob || "")).trim(), premissa: g(ia(qb, pb)) });
}
x(y(gb).premissas).filter(function (nb) { return nb.origem === "confirmacao_rt"; }).forEach(function (nb) { mb(nb.item, nb.projeto ? "item do projeto a confirmar com o responsável técnico" : "", nb.valor); });
x(y(gb).pendencias).forEach(function (nb) { mb(nb.texto || nb.motivo || nb.chave, "dado ou fonte não disponível", nb.premissa); });
x(y(gb).verificacoes).filter(function (nb) { return nb.status === "pendente" && !nb.aConfirmar; }).forEach(function (nb) { mb(String(nb.nome || nb.id || "") + (nb.alvo ? " — " + nb.alvo : ""), "verificação não concluída por falta de dado", nb.premissa); });
if (hb) {
x(hb.pendencias).forEach(function (nb) { mb("Climatização: " + (nb.texto || nb.motivo || nb.chave), "dado ou fonte não disponível", nb.premissa); });
x(hb.verificacoes).filter(function (nb) { return nb.status === "pendente"; }).forEach(function (nb) { mb("Climatização: " + String(nb.nome || nb.id || "") + (nb.alvo ? " — " + nb.alvo : ""), "verificação não concluída por falta de dado", nb.premissa); });
}
Object.keys(kb).forEach(function (nb) { var ob = kb[nb], pb = ib[ob.idx]; if (ob.alvos.length > 1) pb.item = pb.base + " — " + ob.alvos.join(", "); });
return ib;
}
function ma(gb) {
var hb = gb.clima; if (!hb) return null;
var ib = x(hb.verificacoes).filter(function (kb) { return kb.status === "reprovado"; }).length + x(hb.avisos).filter(function (kb) { return kb.gravidade === "erro"; }).length;
var jb = x(hb.pendencias).length + x(hb.verificacoes).filter(function (kb) { return kb.status === "pendente"; }).length;
return { rep: ib, pen: jb, fixture: hb.fixture === true, ok: hb.ok === true && !ib && !jb };
}
var na = { af: "água fria", es: "esgoto sanitário com ventilação", recalque: "recalque", aq: "água quente", ap: "águas pluviais", incendio: "incêndio", tratamento: "tratamento de esgoto/água", industrial: "fluidos industriais", gas: "gás GLP", clima: "climatização" };
function oa(gb, hb) { if (!gb) return hb; if (!hb) return gb; var ib = { reprovado: 3, pendente: 2, nao_aplicavel: 1, ok: 0 }; return (ib[hb] || 0) > (ib[gb] || 0) ? hb : gb; }
function pa(gb) {
var hb = [];
if (x(gb.af.trechos).length || x(gb.af.pontos).length) hb.push("af");
if (x(gb.es.trechos).length) hb.push("es");
if (gb.rc) hb.push("recalque"); if (gb.aq) hb.push("aq"); if (gb.ap || gb.ch) hb.push("ap"); if (gb.inc) hb.push("incendio"); if (gb.tr) hb.push("tratamento"); if (gb.ind) hb.push("industrial"); if (gb.gas) hb.push("gas"); if (gb.clima) hb.push("clima");
return hb;
}
function qa(gb, hb) { var ib = { recalque: "rc", aq: "aq", ap: "apch", incendio: "inc", tratamento: "tr", industrial: "ind", gas: "gas", clima: "clima" }; return ib[hb] ? (ib[hb] === "apch" ? !(gb.ap || gb.ch) : !gb[ib[hb]]) : false; }
function ra(gb) { return gb.length > 1 ? gb.slice(0, -1).join(", ") + " e " + gb[gb.length - 1] : (gb[0] || ""); }
function sa(gb) {
return gb.fixture ? U("<b>TABELAS DE TESTE — NÃO É NORMA.</b> Este resultado foi calculado com tabelas de teste (fixture) e <b>não pode ser usado como memorial de projeto</b>. Os valores abaixo servem só para conferir o funcionamento do cálculo.", "erro") : "";
}
function ta(gb, hb, ib) {
if (!J(gb)) return ib === "RA Engenharia" ? '<div class="logo-box"><div class="logo-txt">RA Engenharia Especial</div><div class="logo-rot">' + C(hb) + "</div></div>" : "";
return '<div class="logo-box"><img class="logo" src="' + C(gb) + '" alt="' + C(ib) + '"><div class="logo-rot">' + C(hb) + "</div></div>";
}
function ua(gb) {
var hb = gb.r, ib = gb.verifs.filter(function (nb) { return nb.status === "reprovado"; }).length, jb = w(hb.pendencias).length + gb.verifs.filter(function (nb) { return nb.status === "pendente"; }).length;
var kb = w(hb.avisos).filter(function (nb) { return nb.gravidade === "erro"; }).length;
var lb = ma(gb);
if (lb) { ib += lb.rep; jb += lb.pen; if (lb.fixture) return { ok: false, txt: '<span class="falha">NÃO É NORMA</span> — climatização calculada com tabelas de teste' }; }
if (gb.fixture) return { ok: false, txt: '<span class="falha">NÃO É NORMA</span> — calculado com tabelas de teste' };
var mb = la(hb, gb.clima);
if (ib || kb) {
return { ok: false, tipo: "reprovado", n: mb.length, txt: '<span class="falha">Não atende — ver seção ' + N("pendencias") + "</span>: " +
[ib ? K(ib, "verificação reprovada", "verificações reprovadas") : "", mb.length ? K(mb.length, "item a confirmar", "itens a confirmar") : "", kb ? K(kb, "aviso de erro", "avisos de erro") : ""].filter(Boolean).join("; ") + "." };
}
if (mb.length) {
return { ok: false, tipo: "emitido", n: mb.length, txt: '<span class="pend">' + (a.HidStatusEmissao || "Emitido para execução") + ' — com ' + K(mb.length, "item a confirmar", "itens a confirmar") + "</span> (ver quadro na seção " + N("confirmacoes") + ")." };
}
if (hb.ok !== true || (lb && !lb.ok)) {
return { ok: false, tipo: "incompleto", n: 0, txt: '<span class="falha">Não verificado — situação incompleta</span> (ver seção ' + N("pendencias") + ")." };
}
return { ok: true, tipo: "atende", n: 0, txt: '<span class="ok">Atende — todas as verificações desta emissão atendem</span>; partes não abrangidas na seção ' + N("pendencias") + "." };
}
function va(gb) {
var hb = gb.op, ib = y(hb.logos), jb = gb.ob, kb = gb.rp, lb = ua(gb);
var mb = x(hb.revisoes);
if (!mb.length) mb = [{ rev: gb.rev, data: gb.data, descricao: "Emissão inicial" }];
return '<section class="capa" id="sec-capa">' +
'<div class="capa-logos">' + ta(ib.ra, "Projeto e cálculo", "RA Engenharia") + ta(ib.contratante, "Contratante", "Contratante") + (ib.proprietario && ib.proprietario !== ib.contratante ? ta(ib.proprietario, "Proprietário", "Proprietário") : "") + "</div>" +
'<div class="capa-faixa"><span class="f1"></span><span class="f2"></span><span class="f3"></span></div>' +
'<div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>Instalações hidrossanitárias' + (gb.clima ? " e climatização" : "") + " — " + C(gb.obraNome) + "</h1>" +
'<div class="sub">' + C((function (nb) { var ob = ra(nb.map(function (pb) { return na[pb]; })); return ob ? ob.charAt(0).toUpperCase() + ob.slice(1) : "Sistemas prediais"; })(pa(gb))) + "</div></div>" +
(gb.fixture ? '<div class="capa-sit">TABELAS DE TESTE — NÃO É NORMA — NÃO USAR COMO MEMORIAL DE PROJETO</div>' : "") +
(gb.d.situacao ? '<div class="capa-sit2">' + F(gb.d.situacao) + "</div>" : "") +
'<div class="capa-vazio"></div>' +
'<table class="capa-ficha"><tbody>' +
"<tr><td>Documento</td><td><b>" + C(gb.num || "MC-HID") + " " + C(gb.rev) + "</b> — " + C(gb.data) + "</td></tr>" +
"<tr><td>Obra</td><td>" + G(jb.nome, "OBRA") + "</td></tr>" +
"<tr><td>Endereço</td><td>" + G(o(jb), "ENDEREÇO") + "</td></tr>" +
"<tr><td>Proprietário</td><td>" + G(jb.proprietario || jb.cliente, "PROPRIETÁRIO") + "</td></tr>" +
(jb.contratante && jb.contratante !== (jb.proprietario || jb.cliente) ? "<tr><td>Contratante</td><td>" + G(jb.contratante, "CONTRATANTE") + "</td></tr>" : "") +
"<tr><td>Responsável técnico</td><td>" + G(kb.abrev || kb.titulo, "TÍTULO") + " " + G(kb.nome, "NOME") + " — " + C(n(kb)) + " — " + G(kb.empresa, "EMPRESA") + (kb.cnpj ? " (CNPJ " + C(kb.cnpj) + ")" : "") + "</td></tr>" +
"<tr><td>Situação do cálculo</td><td" + (lb.ok ? "" : ' class="sit-falha"') + ">" + lb.txt + "</td></tr>" +
"</tbody></table>" +
'<table class="capa-rev"><caption>Quadro de revisões</caption><thead><tr><th>Rev.</th><th>Data</th><th>Descrição</th><th>Por</th></tr></thead><tbody>' +
mb.map(function (nb) { return "<tr><td>" + C(nb.rev) + "</td><td>" + C(nb.data) + "</td><td>" + F(nb.descricao) + "</td><td>" + C(nb.por || "") + "</td></tr>"; }).join("") + "</tbody></table>" +
"</section>";
}
function wa(gb, hb) {
return '<section class="sumario" id="sumario"><h2 class="sem-num">Sumário</h2><ol class="sum">' +
M.map(function (ib, jb) { return '<li><a href="#sec-' + ib.id + '"><span class="sn">' + (jb + 1) + "</span>" + C(ib.titulo) + "</a></li>"; }).join("") + "</ol>" +
'<p class="nota">Este memorial contém ' + M.length + " seções numeradas e " + hb.nTab + " tabelas. Documento " + C(gb.num || "MC-HID") + " " + C(gb.rev) + " de " + C(gb.data) + ".</p></section>";
}
function xa(gb, hb) {
var ib = gb.r, jb = y(ib.resumo), kb = sa(gb);
kb += "<p>Este memorial apresenta o dimensionamento das instalações prediais da obra <b>" + G(gb.ob.nome, "OBRA") + "</b>: " + C(ra(pa(gb).map(function (nb) { return na[nb]; })) || "água fria e esgoto sanitário") + ". Os valores vêm do cálculo executado sobre o modelo; este documento apresenta, por extenso, o que foi calculado, com que dados e com que fonte, e <b>não recalcula</b>.</p>";
kb += hb.tab("Resumo do cálculo", ["Item", S("Quantidade")], [
R([P("Trechos de água fria"), Q(z(v(jb.trechosAF) ? jb.trechosAF : w(gb.af.trechos).length, 0))]),
R([P("Trechos de esgoto"), Q(z(v(jb.trechosES) ? jb.trechosES : w(gb.es.trechos).length, 0))]),
R([P("Trechos com DN alterado pelo cálculo (a aplicar no modelo)"), Q(z(v(jb.alterados) ? jb.alterados : w(ib.ops).length, 0))]),
R([P("Verificações"), Q(z(gb.verifs.length, 0))]),
R([P("Verificações que não atendem"), Q(z(gb.verifs.filter(function (nb) { return nb.status === "reprovado"; }).length, 0))], gb.verifs.some(function (nb) { return nb.status === "reprovado"; }) ? "linha-falha" : ""),
R([P("Verificações pendentes (não verificado)"), Q(z(gb.verifs.filter(function (nb) { return nb.status === "pendente"; }).length, 0))]),
R([P("Valores de norma pendentes (chaves)"), Q(z(w(ib.pendencias).length, 0))], w(ib.pendencias).length ? "linha-alerta" : "")
], { classe: "ficha", nota: "Situação por sistema — água fria: " + W(gb.af.status) + "; esgoto: " + W(gb.es.status) + "; recalque: " + (gb.rc ? W(gb.rc.status) : "não calculado") + "." });
var lb = pa(gb), mb = ["recalque", "aq", "ap", "incendio", "tratamento", "industrial", "clima"].filter(function (nb) { return lb.indexOf(nb) < 0; });
kb += "<p><b>Sistemas calculados nesta emissão:</b> " + C(ra(lb.map(function (nb) { return na[nb]; }))) + "." + (mb.length ? " Sistemas não presentes no modelo (seções sem cálculo, mantidas para a numeração): " + C(ra(mb.map(function (nb) { return na[nb]; }))) + "." : "") + "</p>";
return kb;
}
function ya(gb) { return gb.filter(function (hb) { return !/^\s*NR-24\b/.test(String(hb && hb.doc || "")); }); }
function za(gb, hb) {
var ib = gb.r, jb = ya(x(ib.normas)), kb = sa(gb);
if (!jb.length) return kb + V(hb, "o resultado não trouxe a lista de tabelas de norma utilizadas; nenhum valor de norma pode ser atribuído a uma fonte neste documento.", "lista de normas e tabelas utilizadas");
var lb = jb.filter(function (nb) { return nb.tipo === "secundaria"; }).length, mb = jb.filter(function (nb) { return nb.tipo === "primaria"; }).length;
kb += "<p>Foram utilizadas " + K(jb.length, "tabela", "tabelas") + " de norma: " + K(mb, "de fonte primária", "de fonte primária") + " (texto da norma consultado) e " + K(lb, "de fonte secundária", "de fonte secundária") + " (transcrição de terceiros, com página).</p>";
if (lb) kb += U("<b>Fonte secundária.</b> " + K(lb, "tabela vem", "tabelas vêm") + " de transcrição de terceiros. Cada valor deve ser conferido no texto da norma antes da assinatura do projeto.", "alerta");
kb += hb.tab("Tabelas de norma utilizadas", ["Título", "Norma / edição", "Documento de origem", "Tabela / página", "Tipo de fonte"],
jb.map(function (nb) {
return R([P(F(nb.titulo, "normas")), P(F(nb.norma, "normas") + (nb.edicao ? ", ed. " + F(nb.edicao, "normas") : "")),
P(F(nb.doc, "normas")), P(F([nb.tabela, nb.pagina ? "p. " + nb.pagina : ""].filter(Boolean).join(", ") || "—", "normas")),
P((nb.tipo === "primaria" ? "primária" : (nb.tipo === "secundaria" ? '<b class="alerta-tx">secundária</b>' : "não informado")) + Aa(gb, nb.norma))], nb.tipo === "secundaria" ? "linha-alerta" : "");
}), { classe: "normas compacta" });
return kb;
}
function Aa(gb, hb) {
var ib = gb.op.links || a.HidDocLinks || null, jb = ib && ib.norma ? ib.norma(hb) : null;
return jb ? '<br><small><a href="' + C(jb.url) + '">catálogo ABNT</a>: vigente ' + C(jb.edicao) + (jb.emVigor === false ? " (fora de vigor)" : "") + "</small>" : "";
}
function Ba(gb, hb) {
var ib = la(gb.r, gb.clima);
if (!ib.length) return sa(gb) + "<p>Nenhum item a confirmar nesta emissão: todas as verificações têm dado e fonte.</p>";
return sa(gb) + "<p>Itens que o cálculo não fecha sozinho (dado do local, da concessionária ou do fabricante, ou fonte fora do acervo). Para cada um está a premissa adotada no projeto; o responsável técnico confirma antes da execução.</p>" +
hb.tab("Itens a confirmar, com a premissa adotada", ["#", "Item a confirmar", "Por quê", "Premissa adotada", "Confirma"],
ib.map(function (jb, kb) { return R([P(String(kb + 1)), P(F(jb.item, "confirmações")), P(F(jb.motivo || "—", "confirmações")), P(F(jb.premissa, "confirmações")), P("Responsável técnico")], "linha-alerta"); }), { classe: "compacta" });
}
function Ca(gb, hb) {
var ib = gb.r, jb = sa(gb), kb = gb.af;
var lb = [];
if (kb.metodoVazao === "pesos") lb.push("<b>Vazão de projeto da água fria:</b> método dos pesos da NBR 5626:1998 (Anexo A), Q = C·√ΣP, adotado como <b>método reconhecido</b>. A NBR 5626:2020 retirou o roteiro e as tabelas de pesos e deixa a escolha do método ao projetista. No ramal de um aparelho só, Q não fica abaixo da vazão daquele aparelho.");
else if (kb.metodoVazao) lb.push("<b>Vazão de projeto da água fria:</b> método <i>" + F(kb.metodoVazao, "premissas") + "</i>, conforme escolhido nas opções do cálculo.");
if (gb.es.trechos && gb.es.trechos.length) lb.push("<b>Esgoto:</b> dimensionamento pelo <b>método tabular</b> da NBR 8160 (unidades Hunter de contribuição × diâmetro). O método hidráulico (anexos B e D) não foi aplicado nesta emissão.");
if (kb.formulaPerda) lb.push("<b>Perda de carga distribuída:</b> " + F(kb.formulaPerda, "premissas") + " (fórmula adotada por material). A fórmula de Fair-Whipple-Hsiao é utilizada com os coeficientes tabelados quando não há rugosidade tabelada para o material.");
lb.push("<b>Perdas localizadas:</b> por comprimento equivalente (ou coeficiente K) da tabela de norma indicada na seção " + N("normas") + ". Luvas e reduções são tratadas como <b>perda desprezada</b> (sem comprimento equivalente nas tabelas utilizadas); registro de pressão considerado como globo aberto e retenção como tipo pesado, as maiores perdas. Tubulação de <b>PPR</b>: método do fabricante, Δh = ΣK·v²/2g com o coeficiente K de cada conexão (sem converter em comprimento equivalente); conexão sem K no manual do fabricante fica <b>pendente</b>.");
lb.push("<b>Pressão mínima por ponto:</b> vale a maior entre a mínima da tabela de norma e a requerida pela peça no catálogo do fabricante, quando existir.");
lb.push("<b>Exceção da NBR 5626:2020</b> à pressão mínima de 5 kPa (trechos verticais de tomada d'água na saída de reservatório elevado): <b>não aplicada</b>; o cálculo avisa o ponto e quanto subir o nível, e a decisão é do responsável técnico.");
jb += "<p>As decisões abaixo foram tomadas pelo projeto e valem para todo o cálculo:</p><ol class=\"regras\">" + lb.map(function (sb) { return "<li>" + sb + "</li>"; }).join("") + "</ol>";
var mb = x(ib.decisoesAutomaticas);
if (mb.length) jb += '<p>As decisões que o sistema tomou ao posicionar os aparelhos e ligar os ambientes (válvula e prumada, alturas dos pontos, caixa sifonada, ventilação, esperas) estão na <a href="#sec-decisoes">seção ' + N("decisoes") + "</a>, com a fonte de cada uma.</p>";
var nb = x(ib.premissas).filter(function (sb) { return sb.origem !== "confirmacao_rt"; }).concat(x(kb.premissas)).concat(gb.es.premissas ? x(gb.es.premissas) : []).concat(gb.rc ? x(gb.rc.premissas) : []);
var ob = {}; nb = nb.filter(function (sb) { var tb = [sb.item, sb.valor, sb.origem].join("|"); if (ob[tb]) return false; ob[tb] = 1; return true; });
jb += hb.tab("Premissas registradas pelo cálculo", ["Item", "Valor", "Origem"],
nb.map(function (sb) { return R([P(F(sb.item, "premissas")), P(F(sb.valor, "premissas")), P(sb.origem === "entrada" ? "dado de entrada" : (sb.origem === "norma" ? "tabela de norma" : (sb.origem === "padrao_motor" ? "padrão do cálculo" : (sb.origem === "criterio_projetista" ? "critério do projetista (não normativo)" : F(sb.origem || "—")))))]); }),
{ classe: "compacta", vazio: "O resultado não registrou premissas." });
var pb = y(ib.opcoes); void pb;
jb += "<p>Temperatura da água: " + B(kb.temperatura_C, 0, "°C") + "; massa específica " + B(y(kb.fluido).rho, 2, "kg/m³") + "; viscosidade cinemática " + (v(y(kb.fluido).nu) ? z(y(kb.fluido).nu * 1e6, 4) + p + "mm²/s" : "—") + (y(kb.fluido).fonte ? " (fonte: " + F(kb.fluido.fonte, "premissas") + ")." : ".") + "</p>";
var qb = gb.op.criterios;
if (qb && typeof qb === "object" && qb.apontamentos) {
var rb = { dura: "PROIBIDO", alerta: "alerta", sugestao: "sugestão" };
jb += "<h3>Qualidade do traçado (critério de projetista)</h3><p>Nota <b>" + C(String(qb.nota)) + "/100</b> (" + C(qb.conceito) + ") — " + qb.contagem.dura + " proibido(s), " + qb.contagem.alerta + " alerta(s), " + qb.contagem.sugestao + " sugestão(ões). Critérios em docs/hidro/CRITERIOS-DE-PROJETISTA.md (fonte de cada regra na tabela).</p>";
if (qb.apontamentos.length) jb += hb.tab("Apontamentos do critério de projetista", ["Gravidade", "Apontamento", "Ação recomendada", "Fonte"], qb.apontamentos.map(function (sb) { return R([P(rb[sb.gravidade] || sb.gravidade), P("<b>" + C(sb.titulo) + ":</b> " + C(sb.texto)), P(C(sb.corrigir && sb.corrigir.texto ? sb.corrigir.texto : "Decisão do RT")), P(C(sb.fonte))]); }), { classe: "compacta", vazio: "Nenhum." });
}
return jb;
}
function Da(gb, hb) {
var ib = gb.r.programa, jb = sa(gb);
if (!ib || typeof ib !== "object") return jb + V(hb, "o cálculo foi executado sem programa de necessidades (uso, população, consumo e reservação).", "programa de necessidades (população, consumo diário e reservação)");
jb += "<p>Uso: <b>" + F(ib.uso, "programa") + "</b>. Situação do programa: " + W(ib.status) + ".</p>";
var kb = y(ib.populacao), lb = y(ib.consumoDiario), mb = y(ib.reservacao);
jb += hb.tab("População, consumo diário e reservação", ["Grandeza", S("Valor"), "Cálculo", "Fonte"], [
R([P("População"), Q(kb.status === "pendente" ? "não verificado" : B(kb.valor, 0, "pessoas")), P(aa(kb.passos, "programa")), P($(kb.fonte))], X(kb.status)),
R([P("Consumo diário"), Q(lb.status === "pendente" ? "não verificado" : B(lb.L, 0, "L/dia")), P(aa(lb.passos, "programa")), P($(lb.fonte))], X(lb.status)),
R([P("Reservação mínima"), Q(mb.status === "pendente" ? "não verificado" : B(mb.minimo_L, 0, "L")), P(aa(mb.passos, "programa")), P($(mb.fonte))], X(mb.status)),
R([P("Reservação máxima"), Q(mb.status === "pendente" ? "não verificado" : B(mb.maximo_L, 0, "L")), P("—"), P("—")]),
R([P("Reserva de incêndio somada"), Q(B(mb.incendio_L, 0, "L")), P(mb.incendioOrigem ? F(mb.incendioOrigem, "programa") : (mb.incendio_L ? "informada na entrada" : "—")), P("—")]),
R([P("<b>Reservação total mínima</b>"), Q(mb.status === "pendente" ? "não verificado" : "<b>" + B(mb.total_min_L, 0, "L") + "</b>"), P("mínima + incêndio"), P("—")], "tot")
], { classe: "compacta" });
var nb = x(ib.aparelhosMinimos);
jb += hb.tab("Aparelhos mínimos × aparelhos do modelo", ["Aparelho", S("Exigido"), S("No modelo"), S("Falta"), "Regra", "Fonte", "Situação"],
nb.map(function (ob) { return R([P(F(ob.aparelho, "programa")), Q(z(ob.exigido, 0)), Q(z(ob.noModelo, 0)), Q(z(ob.falta, 0)), P(F(ob.regra, "programa")), P($(ob.fonte)), P(ob.status === "ok" ? W("ok") : (ob.status === "pendente" ? W("pendente") : '<span class="falha">FALTA</span>'))], ob.falta > 0 ? "linha-falha" : X(ob.status)); }),
{ classe: "compacta", vazio: "O programa não listou aparelhos mínimos para este uso (<b>não verificado</b>: falta a tabela de aparelhos mínimos)." });
w(ib.pendencias).forEach(function (ob) { hb.naoAbrangido("programa: " + (typeof ob === "string" ? ob : (ob && (ob.chave || ob.motivo)) || "pendência")); });
return jb;
}
function Ea(gb, hb) {
var ib = gb.af, jb = sa(gb);
var kb = x(ib.trechos);
if (!kb.length) return jb + V(hb, "o resultado não trouxe trechos de água fria.", "água fria (trechos)");
var lb = y(ib.alimentacao);
jb += "<p>Situação da água fria: " + W(ib.status) + ". Método de vazão: <b>" + F(ib.metodoVazao || "—", "af") + "</b>. Fórmula de perda de carga: <b>" + F(ib.formulaPerda || "—", "af") + "</b>.</p>";
jb += hb.tab("Alimentação", ["Item", S("Valor")], [
R([P("Tipo"), Q(F(lb.tipo || "—", "af"))]),
R([P("Nó de partida"), Q(F(lb.no || "—", "af"))]),
R([P("Cota da saída"), Q(B(lb.cota, 2, "m"))]),
R([P("Cota do nível d'água mínimo"), Q(B(lb.nivelAgua, 2, "m"))]),
R([P("Pressão disponível (rede pública)"), Q(B(lb.pressao_kpa, 1, "kPa"))])
], { classe: "ficha", nota: lb.aviso ? "<b>Aviso:</b> " + F(lb.aviso, "af") : "" });
jb += T(N("af") + ".1 Dimensionamento trecho a trecho");
jb += hb.tab("Água fria — dimensionamento por trecho (montante → jusante)",
["Trecho", "De → para", "Mat.", S("DN modelo"), S("DN calc."), S("Di (mm)"), S("L (m)"), S("Desn. (m)"), S("ΣP"), S("Q (L/s)"), S("v (m/s)"), S("J (m/m)"), S("hf (m)"), S("P mont. (kPa)"), S("P jus. (kPa)"), "Situação"],
kb.map(function (rb) {
var sb = rb.status === "pendente";
return R([P("<b>" + F(rb.aresta || rb.id, "af") + "</b>" + (rb.travado ? " (travado)" : "")), P(F(rb.de, "af") + " → " + F(rb.para, "af")), P(F(rb.material, "af")), Q(z(rb.dnModelo, 0)), Q("<b>" + z(rb.dn, 0) + "</b>"),
Q(z(rb.di_mm, 1)), Q(z(rb.comprimento_m, 2)), Q(z(rb.desnivel_m, 2)), Q(z(rb.somaPesos, 2)), Q(z(rb.vazao_ls, 3)), Q(z(rb.velocidade_ms, 2)), Q(z(rb.J_m_m, 4)), Q(z(rb.perda_m, 3)),
Q(z(rb.pressaoMontante_kpa, 1)), Q(z(rb.pressaoJusante_kpa, 1)), P(W(rb.status) + (sb && w(rb.pendencias).length ? "<br>" + ca(rb.pendencias) : ""))], X(rb.status));
}), { classe: "resumo", nota: "ΣP: soma dos pesos relativos acumulados a jusante. hf = perda distribuída + localizada. A pressão em kPa é dinâmica (com escoamento)." });
jb += T(N("af") + ".2 Memória de cálculo por trecho");
jb += hb.tab("Água fria — passos do cálculo", ["Trecho", "Conexões (perda localizada)", "Passos"],
kb.map(function (rb) {
var sb = x(rb.conexoes).map(function (tb) { return F(tb.tipo, "af") + (v(tb.leq_m) ? " (Leq " + z(tb.leq_m, 2) + " m)" : (v(tb.k) ? " (K " + z(tb.k, 2) + ")" : "")) + ": " + z(tb.perda_m, 4) + " m" + Ga(tb); });
return R([P("<b>" + F(rb.aresta || rb.id, "af") + "</b>"), P(sb.length ? sb.join("<br>") : "nenhuma"), P(aa(rb.passos, "af trecho " + rb.id))], X(rb.status));
}), { classe: "compacta" });
var mb = x(ib.pontos);
jb += T(N("af") + ".3 Pontos de utilização e pressões");
jb += hb.tab("Pontos de utilização — pressão dinâmica × mínima",
["Ponto", "Aparelho", S("Cota (m)"), S("Q (L/s)"), S("Peso"), S("P dinâmica (kPa)"), S("P estática (kPa)"), S("P mínima (kPa)"), S("η"), "Situação"],
mb.map(function (rb) {
return R([P(F(rb.famInst || rb.no, "af")), P(F(rb.aparelho, "af")), Q(z(rb.cota, 2)), Q(z(rb.vazao_ls, 2)), Q(z(rb.peso, 2)), Q(z(rb.pressaoDinamica_kpa, 1)), Q(z(rb.pressaoEstatica_kpa, 1)),
Q(v(rb.pressaoMinima_kpa) ? z(rb.pressaoMinima_kpa, 1) : "não verificado"), Q(z(rb.eta, 2)), P(W(rb.status || (rb.ok === true ? "ok" : (rb.ok === false ? "reprovado" : "pendente"))))], X(rb.status));
}), { classe: "resumo", vazio: "O resultado não trouxe pontos de utilização (<b>não verificado</b>: pressão nos aparelhos).", nota: "η = pressão mínima ÷ pressão dinâmica disponível (≤ 1 atende)." });
var nb = y(ib.pontoCritico);
if (nb.no) {
jb += U("<b>Ponto mais desfavorável:</b> " + F(nb.famInst || nb.no, "af") + " (" + F(nb.aparelho || "—", "af") + "), folga de pressão de " + B(nb.folga_kpa, 2, "kPa") + ". Caminho crítico: " + ba(nb.caminho).map(function (rb) { return F(rb, "af"); }).join(" → ") + ".");
} else if (mb.length) {
jb += V(hb, "o resultado não identificou o ponto mais desfavorável.", "ponto mais desfavorável da água fria");
}
var ob = x(ib.golpe);
if (ob.length) {
jb += T(N("af") + ".3b Golpe de aríete — válvulas e registros de fechamento");
jb += hb.tab("Golpe de aríete (Joukowsky/Michaud)", ["Ponto", S("a (m/s)"), S("L (m)"), S("2L/a (s)"), S("t adotado (s)"), "Regime", S("Δp (kPa)"), S("Pressão total (kPa)"), S("Limite (kPa)"), "Situação"],
ob.map(function (rb) { return R([P(F(rb.ponto, "af")), Q(v(rb.a_ms) ? z(rb.a_ms, 1) : "—"), Q(v(rb.L_m) ? z(rb.L_m, 2) : "—"), Q(v(rb.tCritico_s) ? z(rb.tCritico_s, 4) : "—"), Q(rb.tcInformado ? z(rb.tc_s, 2) : "0 (instantâneo)"), P(rb.regime === "michaud" ? "Michaud" : "Joukowsky"),
Q(v(rb.dp_kpa) ? z(rb.dp_kpa, 1) + (rb.porPremissa ? " (limite superior teórico)" : "") : "não calculado"), Q(v(rb.pTotal_kpa) && !rb.porPremissa ? z(rb.pTotal_kpa, 1) : "—"), Q(z(rb.limite_kpa, 0)), P(rb.porPremissa ? "Atende por premissa (NBR 15857)" : W(rb.status))], X(rb.porPremissa ? "ok" : rb.status)); }),
{ classe: "compacta", nota: "Δp = ρ·a·v (Joukowsky) se t ≤ 2L/a; Δp = 2·ρ·L·v/t (Michaud) se mais lento. Limite: sobrepressão ≤ 200 kPa acima da pressão dinâmica de projeto (NBR 5626:2020, 6.9.6; 6.17.1). Pressão total = estática do ponto + Δp. Na válvula de descarga sem o tempo do fabricante o Δp de Joukowsky é só o limite superior teórico (informativo, não reprova)." });
ob.filter(function (rb) { return rb.premissa; }).forEach(function (rb) { jb += U("<b>Premissa (" + F(rb.ponto, "af") + "):</b> " + F(rb.premissa, "af") + " Com o tempo de fechamento do fabricante o cálculo passa a ser o de Michaud."); });
}
var pb = null; mb.forEach(function (rb) { if (v(rb.pressaoEstatica_kpa) && (pb === null || rb.pressaoEstatica_kpa > pb)) pb = rb.pressaoEstatica_kpa; });
var qb = gb.verifs.filter(function (rb) { return rb.sistema === "agua_fria" && /est[áa]tic/i.test(String(rb.nome)); });
jb += T(N("af") + ".4 Pressão estática e válvula redutora (VRP)");
if (qb.length) {
jb += hb.tab("Verificação da pressão estática", ["Alvo", S("Valor"), S("Limite"), S("η"), "Situação", "Fonte"],
qb.map(function (rb) { return R([P(F(rb.alvo, "af")), Q(rb.status === "pendente" ? "não verificado" : B(rb.valor, 1, rb.unidade || "kPa")), Q(v(rb.limite) ? B(rb.limite, 1, rb.unidade || "kPa") : "—"), Q(z(rb.eta, 2)), P(W(rb.status)), P($(rb.fonte))], X(rb.status)); }), { classe: "compacta" });
if (qb.some(function (rb) { return rb.status === "reprovado"; })) jb += U("Há ponto com pressão estática acima do limite: prever válvula redutora de pressão (VRP) ou reservatório intermediário na(s) coluna(s) indicada(s).", "alerta");
} else {
jb += V(hb, "a verificação da pressão estática máxima não consta no resultado" + (pb !== null ? " (maior pressão estática calculada nos pontos: " + B(pb, 1, "kPa") + ")" : "") + " — não verificado: falta <code>af.pressao.estatica_maxima</code> ou o cálculo da verificação.", "verificação da pressão estática máxima (VRP)");
}
return jb + Fa(gb, hb);
}
function Fa(gb, hb) {
var ib = a.HidPressao || (typeof require === "function" ? (function () { try { return require("./hidpressao.js"); } catch (lb) { return null; } })() : null);
var jb = ib && ib.memorial ? ib.memorial(gb.r) : null; if (!jb || !w(jb.secoes).length) return "";
var kb = T(N("af") + ".5 Pressurização");
jb.secoes.forEach(function (lb) {
kb += "<h4>" + C(lb.titulo) + "</h4>";
w(lb.tabelas).forEach(function (mb) {
kb += hb.tab(C(mb.titulo), w(mb.cab).map(C), w(mb.linhas).map(function (nb) { return R(w(nb).map(function (ob) { return P(F(ob, "pressurização")); }), /não atende|não resolve/.test(w(nb).join(" ")) ? "linha-falha" : ""); }), { classe: "compacta" });
});
w(lb.paragrafos).forEach(function (mb) { kb += "<p>" + F(mb, "pressurização") + "</p>"; });
});
return kb;
}
function Ga(gb) {
var hb = y(gb.peca); if (!hb.id) return "";
var ib = y(gb.fonteFicha), jb = ib.doc ? String(ib.doc).split(" (")[0].split(",")[0] + (ib.pagina ? ", " + String(ib.pagina).replace(/^PDF\s*/i, "") : "") : "";
return " <small class=\"peca\">← " + C(hb.descricao || hb.id) + (jb ? " · " + C(jb) : "") + (gb.semValorTabelado ? " · sem valor tabelado (premissa)" : "") + "</small>";
}
function Ha(gb, hb) {
var ib = a.HidPecas || (typeof require === "function" ? (function () { try { return require("./hidpecas.js"); } catch (qb) { return null; } })() : null);
var jb = y(gb.op.icones), kb = x(gb.op.materiais).filter(function (qb) { return qb.classe === "montagem"; }), lb = x(gb.op.materiais).filter(function (qb) { return qb.classe !== "montagem"; }), mb = ib && ib.agrupar ? ib.agrupar(lb) : lb, nb = ib && ib.doResultado ? ib.doResultado(gb.r) : [], ob = "";
if (!mb.length && nb.length) mb = nb.map(function (qb) { var rb = ib.ficha(qb.ficha); return { ficha: qb.ficha, icone: qb.icone, descricao: qb.descricao, quantidade: null, unidade: rb ? rb.identificacao.unidade : "", fabricante: rb ? w(rb.comercial.fabricante).map(function (sb) { return sb.fabricante + " " + sb.codigo; }) : [], norma: qb.norma, coeficientes: qb.coeficientes, preco: rb ? ib.precoPara(rb) : null }; });
if (!mb.length) return V(hb, "o modelo não trouxe a lista de material e o resultado não usou peça com ficha técnica.", "materiais e peças especificados");
var pb = 0;
ob += "<p>Peças do modelo com a ficha técnica do catálogo: a imagem é a geometria da própria peça; o código SINAPI é o da composição da aplicação (data-base indicada) e o coeficiente é o que o cálculo leu da ficha, com a fonte.</p>";
ob += hb.tab("Materiais e peças especificados", ["Peça", "Descrição", S("Qtd."), "Fabricante (código)", "SINAPI (data-base)", "Norma do produto", "Coeficientes usados no cálculo (fonte)"],
mb.map(function (qb) {
var rb = qb.icone ? jb[qb.icone] : null; if (!rb) pb++;
var sb = rb && J(rb) ? '<img class="peca-ico" src="' + C(rb) + '" alt="' + C(qb.descricao) + '">' : '<span class="peca-ico vazio">sem ícone</span>';
var tb = y(qb.preco), ub = x(qb.precos).filter(function (yb) { return yb.codigo; }), vb = function (yb) { return "<b>" + C(yb.codigo) + "</b>" + (yb.data ? " (" + C(String(yb.data).split("-").reverse().join("/")) + ")" : ""); }, wb = ub.length ? ub.map(vb).join("<br>") : tb.codigo ? vb(tb) : (tb.estimativa ? "sem composição própria (preço estimado pelo mais alto, ref. " + C(tb.codigoReferencia || "") + ")" : (qb.incluso ? C(qb.incluso) : (tb.referenciaMercado ? "sem composição SINAPI (preço de mercado)" : '<span class="pend">sem composição SINAPI</span>')));
var xb = x(qb.coeficientes).map(function (yb) { return C(yb.rotulo) + ": " + (yb.pendente ? '<span class="pend">' + C(yb.texto) + "</span>" : "<b>" + C(yb.texto) + "</b>" + (yb.fonte ? " <small>(" + C(yb.fonte) + ")</small>" : "")); });
return R([P(sb, "ico"), P("<b>" + F(qb.descricao, "materiais") + "</b>" + (qb.produto ? "<br><small>" + F(qb.produto, "materiais") + "</small>" : "") + (qb.origem === "importada" ? "<br><small>família importada mapeada para o tipo nativo</small>" : "")),
Q(v(qb.quantidade) ? z(qb.quantidade, qb.unidade === "m" ? 2 : 0) + p + C(qb.unidade || "") : "—"), P(w(qb.fabricante).length ? w(qb.fabricante).map(C).join("<br>") : "—"), P(wb),
P(qb.norma ? C(qb.norma) : '<span class="pend">não consta no catálogo</span>'), P(xb.length ? xb.join("<br>") : "—")]);
}), { classe: "catalogo", nota: "Coeficiente pendente = a tabela da fonte necessária ainda não está no acervo (nunca valor de memória)." });
if (kb.length) ob += hb.tab("Materiais de montagem e ferramentas", ["Item", S("Qtd."), "Preço"], kb.map(function (qb) { return R([P(C(qb.descricao)), Q(z(qb.quantidade, qb.unidade === "kg" ? 1 : 0) + p + C(qb.unidade)), P(C(qb.incluso))]); }), { classe: "compacta" });
if (nb.length) {
ob += T(N("materiais") + ".1 Peças lidas pelo cálculo");
ob += hb.tab("Coeficiente de cada peça no cálculo, trecho a trecho", ["Peça", "Uso no cálculo", "Trechos / pontos"],
nb.map(function (qb) { var rb = qb.icone ? jb[qb.icone] : null; return R([P((rb && J(rb) ? '<img class="peca-ico mini" src="' + C(rb) + '" alt=""> ' : "") + "<b>" + C(qb.descricao) + "</b>"), P(qb.usos.map(function (sb) { return C(sb); }).join("<br>")), P(qb.trechos.map(function (sb) { return C(sb); }).join(", "))]); }),
{ classe: "compacta", nota: "Água fria e quente: comprimento equivalente (Leq) ou K da ficha da peça real do nó. Esgoto: UHC da ficha da família do aparelho." });
}
hb.semIcone = pb; hb.nMateriais = mb.length;
return ob;
}
function Ia(gb, hb) {
var ib = gb.es, jb = sa(gb), kb = x(ib.trechos);
if (!kb.length) return jb + V(hb, "o resultado não trouxe trechos de esgoto.", "esgoto (trechos)");
jb += "<p>Situação do esgoto: " + W(ib.status) + ". Dimensionamento pelo método tabular da NBR 8160: DN pela soma das unidades Hunter de contribuição (UHC) a jusante, sem diminuição de diâmetro no sentido do escoamento.</p>";
var lb = x(ib.pontos);
jb += hb.tab("Unidades Hunter de contribuição por aparelho", ["Ponto", "Aparelho", S("UHC"), S("DN mín. (mm)"), "Situação"],
lb.map(function (pb) { return R([P(F(pb.famInst || pb.peca || pb.no, "es")), P(F(pb.aparelho, "es")), Q(v(pb.uhc) ? z(pb.uhc, 0) : "não verificado"), Q(v(pb.dnMin) ? z(pb.dnMin, 0) : "—"), P(W(pb.status))], X(pb.status)); }),
{ classe: "compacta", vazio: "O resultado não trouxe os pontos de esgoto (<b>não verificado</b>: UHC por aparelho)." });
var mb = { ramal_descarga: "ramal de descarga", ramal_esgoto: "ramal de esgoto", tubo_queda: "tubo de queda", subcoletor: "subcoletor / coletor" };
jb += T(N("es") + ".1 Ramais, tubos de queda e subcoletores");
jb += hb.tab("Esgoto — dimensionamento por trecho", ["Trecho", "Classe", "Mat.", S("DN modelo"), S("DN calc."), S("UHC"), S("Decl. (%)"), S("Decl. mín. (%)"), "Situação"],
kb.map(function (pb) {
return R([P("<b>" + F(pb.aresta || pb.id, "es") + "</b>" + (pb.travado ? " (travado)" : "")), P(mb[pb.classe] || F(pb.classe, "es")), P(F(pb.material, "es")), Q(z(pb.dnModelo, 0)), Q("<b>" + z(pb.dn, 0) + "</b>"), Q(z(pb.uhc, 0)),
Q(v(pb.declividade_pct) ? z(pb.declividade_pct, 1) : "—"), Q(v(pb.declividadeMin_pct) ? z(pb.declividadeMin_pct, 1) : "—"), P(W(pb.status) + (pb.status === "pendente" && w(pb.pendencias).length ? "<br>" + ca(pb.pendencias) : ""))], X(pb.status));
}), { classe: "resumo", nota: "Declividade em branco: trecho vertical (ramal de descarga, tubo de queda). Subcoletor e coletor: declividade do modelo × mínima da tabela." });
jb += hb.tab("Esgoto — passos do cálculo", ["Trecho", "Passos"], kb.map(function (pb) { return R([P("<b>" + F(pb.aresta || pb.id, "es") + "</b>"), P(aa(pb.passos, "es trecho " + pb.id))], X(pb.status)); }), { classe: "compacta" });
var nb = x(ib.ventilacao);
jb += T(N("es") + ".2 Ventilação");
jb += hb.tab("Ventilação — primária, ramais e colunas", ["Elemento", "Tipo", S("DN modelo"), S("DN exigido"), S("UHC"), S("Compr. (m)"), "Passos", "Situação"],
nb.map(function (pb) { return R([P("<b>" + F(pb.id, "es") + "</b>"), P(F(pb.tipo, "es")), Q(z(pb.dnModelo, 0)), Q(v(pb.dnReq) ? z(pb.dnReq, 0) : "—"), Q(z(pb.uhc, 0)), Q(z(pb.comprimento_m, 2)), P(aa(pb.passos, "es ventilação " + pb.id)), P(W(pb.status))], X(pb.status)); }),
{ classe: "compacta", vazio: "O resultado não trouxe elementos de ventilação (<b>não verificado</b>: ventilação)." });
var ob = x(ib.tubosQueda);
if (ob.length) jb += "<p>Tubos de queda identificados: " + ob.map(function (pb) { return F(typeof pb === "object" ? (pb.id || pb.nome || JSON.stringify(pb)) : pb, "es"); }).join(", ") + ".</p>";
jb += T(N("es") + ".3 Desconectores e caixas");
jb += V(hb, "o resultado não dimensiona caixas de inspeção, fossa/filtro/sumidouro nem a distância do coletor ao ponto de lançamento (a caixa de gordura tem tipo e capacidade pelas decisões do projeto, NBR 8160, 5.1.5.1). Esses itens ficam para emissão posterior ou para cálculo à parte. Os avisos de desconector (distância à ventilação) constam na seção " + N("pendencias") + ".", "caixas de inspeção e destino final do esgoto (a caixa de gordura consta nas decisões do projeto)");
return jb;
}
function Ja(gb, hb) {
var ib = gb.rc, jb = sa(gb);
if (!ib) return jb + V(hb, "o cálculo foi executado sem dados de recalque (níveis, vazão, bombas).", "recalque (AMT, NPSH e escolha da bomba)");
jb += "<p>Situação do recalque: " + W(ib.status) + ".</p>";
jb += hb.tab("Altura manométrica total e NPSH disponível", ["Grandeza", S("Valor")], [
R([P("Vazão de projeto"), Q(B(ib.vazao_m3h, 2, "m³/h"))]),
R([P("Altura geométrica Hg"), Q(B(ib.Hg_m, 2, "m"))]),
R([P("Perda de carga na sucção"), Q(B(ib.perdaSuccao_m, 2, "m"))]),
R([P("Perda de carga no recalque"), Q(B(ib.perdaRecalque_m, 2, "m"))]),
R([P("<b>Altura manométrica total (AMT)</b>"), Q("<b>" + B(ib.AMT_m, 2, "m") + "</b>")], "tot"),
R([P("<b>NPSH disponível</b>"), Q("<b>" + B(ib.NPSHd_m, 2, "m") + "</b>")], "tot")
], { classe: "ficha" });
var kb = y(ib.dimensionamento), lb = y(kb.recalque), mb = y(kb.succao), nb = y(ib.escolha);
if (lb.dn != null) {
jb += hb.tab("Diâmetros do recalque e da sucção", ["Item", S("Valor")], [
R([P("Fórmula"), Q(F(lb.origem === "Forchheimer" || mb.origem !== "informado" ? "Forchheimer: D = c · X^0,25 · √Q (D em m, Q em m³/s, X = horas de funcionamento ÷ 24)" : "DN informado pelo projetista (só conferido)", "recalque"))]),
R([P("Coeficiente c"), Q(v(kb.coeficiente) ? z(kb.coeficiente, 2) : "—")]),
R([P("Horas de funcionamento por dia (origem)"), Q(v(kb.horas) ? z(kb.horas, 1) + " h (" + F(kb.horasOrigem || "—", "recalque") + ")" : "—")]),
R([P("X = horas ÷ 24"), Q(v(kb.X) ? z(kb.X, 4) : "—")]),
R([P("Q de projeto"), Q(v(kb.Q_m3s) ? z(kb.Q_m3s, 6) + p + "m³/s (" + B(ib.vazao_m3h, 2, "m³/h") + ")" : "—")]),
R([P("D calculado"), Q(v(kb.D_calc_m) ? z(kb.D_calc_m * 1000, 2) + p + "mm" : "—")]),
R([P("<b>DN adotado — recalque</b>"), Q("<b>DN " + z(lb.dn, 0) + "</b> (" + F(lb.origem || "—", "recalque") + (v(lb.di_mm) ? "; DI " + z(lb.di_mm, 1) + p + "mm" : "") + ")")], "tot"),
R([P("<b>DN adotado — sucção</b>"), Q("<b>DN " + z(mb.dn, 0) + "</b> (" + F(mb.origem || "—", "recalque") + (v(mb.di_mm) ? "; DI " + z(mb.di_mm, 1) + p + "mm" : "") + ")")], "tot"),
R([P("Velocidade no recalque / na sucção"), Q(B(kb.velocidadeRecalque_ms, 2, "m/s") + " / " + B(kb.velocidadeSuccao_ms, 2, "m/s"))]),
R([P("AMT / NPSH disponível"), Q(B(ib.AMT_m, 2, "m") + " / " + B(ib.NPSHd_m, 2, "m"))]),
R([P("Potência da bomba escolhida"), Q(v(nb.potencia_cv) ? z(nb.potencia_cv, 2) + p + "cv (informada no catálogo)" : "—")])
], { classe: "ficha", nota: kb.coeficiente != null ? "<b>Fonte:</b> " + F(kb.nota || "", "recalque") : "" });
var ob = y(kb.golpeRecalque);
if (v(ob.dp_kpa)) jb += U("<b>Golpe na parada da bomba (informativo, pior caso):</b> celeridade " + B(ob.a_ms, 0, "m/s") + ", 2L/a = " + B(ob.tCritico_s, 3, "s") + ", Joukowsky Δp = " + B(ob.dp_kpa, 1, "kPa") + (v(ob.limite_kpa) ? " (limite de sobrepressão de " + B(ob.limite_kpa, 0, "kPa") + ", NBR 5626:2020, 6.9.6)" : "") + ".");
}
jb += "<h3>Memória de cálculo</h3><ol class=\"regras\">" + w(ib.passos).map(function (sb) { return "<li>" + F(sb, "recalque") + "</li>"; }).join("") + "</ol>";
var pb = w(ib.curvaSistema);
jb += hb.tab("Curva do sistema (altura necessária × vazão)", [S("Q (m³/h)"), S("H (m)")], pb.map(function (sb) { return R([Q(z(sb.q_m3h, 2)), Q(z(sb.h_m, 2))]); }), { classe: "compacta", vazio: "O resultado não trouxe a curva do sistema (<b>não verificado</b>)." });
var qb = y(ib.escolha);
if (qb.id) {
jb += U("<b>Bomba escolhida:</b> " + F(qb.nome || qb.id, "recalque") + ". Ponto de operação: Q = " + B(qb.q_op, 2, "m³/h") + ", H = " + B(qb.h_op, 2, "m") + "; NPSH requerido " + B(qb.npshr, 2, "m") + " × disponível " + B(qb.npshd, 2, "m") + (v(qb.potencia_cv) ? "; potência informada " + B(qb.potencia_cv, 1, "cv") : "") + ". " + (qb.aprovada === true ? W("ok") : (qb.aprovada === false ? W("reprovado") : W("pendente"))));
} else {
jb += V(hb, "nenhuma bomba foi escolhida (sem catálogo informado ou nenhuma atende).", "escolha da bomba de recalque");
}
var rb = x(ib.ranking);
jb += hb.tab("Bombas avaliadas", ["Bomba", S("Q op. (m³/h)"), S("H op. (m)"), S("NPSHr (m)"), S("NPSHd (m)"), "Situação", "Motivos"],
rb.map(function (sb) { return R([P(F(sb.nome || sb.id, "recalque")), Q(z(sb.q_op, 2)), Q(z(sb.h_op, 2)), Q(z(sb.npshr, 2)), Q(z(sb.npshd, 2)), P(sb.aprovada === true ? W("ok") : (sb.aprovada === false ? W("reprovado") : W("pendente"))), P(w(sb.motivos).map(function (tb) { return F(tb, "recalque"); }).join("; ") || "—")], sb.aprovada === false ? "linha-falha" : ""); }),
{ classe: "compacta" });
return jb;
}
function Ka(gb, hb) {
var ib = gb.aq, jb = sa(gb);
if (!ib) return jb + V(hb, "o cálculo foi executado sem água quente (nem rede no modelo, nem dados de consumo/aquecimento).", "água quente");
var kb = N("aq");
jb += "<p>Situação da água quente: " + W(ib.status) + ". Vazões por aparelho: <b>" + F(ib.fonteVazoes === "envoltoria" ? "envoltória (o maior entre o manual Tigre 2025 e a USP 1994/NBR 7198:1993, por aparelho)" : ib.fonteVazoes, "aq") + "</b>.</p>";
var lb = y(ib.temperaturas);
jb += T(kb + ".1 Temperaturas e mistura");
jb += "<ol class=\"regras\">" + w(lb.passos).map(function (Ab) { return "<li>" + F(Ab, "aq") + "</li>"; }).join("") + "</ol>";
var mb = y(ib.consumo);
if (ib.consumo) {
jb += T(kb + ".2 Consumo diário");
var nb = w(mb.passosPopulacao).concat(mb.porUso ? w(mb.porUso.passos) : []).concat(mb.porAquecedor ? w(mb.porAquecedor.passos) : []);
jb += "<ol class=\"regras\">" + nb.map(function (Ab) { return "<li>" + F(Ab, "aq") + "</li>"; }).join("") + "</ol>";
jb += "<p>Volume diário de água quente adotado: " + (v(mb.volumeNecessario_L) ? "<b>" + B(mb.volumeNecessario_L, 1, "L") + "</b> (" + F(mb.metodoAdotado, "aq") + ")" : "<b>não verificado</b>") + ".</p>";
}
var ob = ib.aquecimento;
if (ob) {
jb += T(kb + ".3 Aquecimento (" + F(ob.tipo || "—", "aq") + ")");
jb += "<ol class=\"regras\">" + w(ob.passos).map(function (Ab) { return "<li>" + F(Ab, "aq") + "</li>"; }).join("") + "</ol><p>Situação: " + W(ob.status) + ".</p>";
}
var pb = x(ib.divergencias);
if (pb.length) jb += hb.tab("Água quente — divergência entre as fontes de vazão/peso (adotado o maior)", ["Aparelho", "Grandeza", S("Tigre 2025"), S("USP 1994"), "Adotado"],
pb.map(function (Ab) { return R([P(F(Ab.aparelho, "aq")), P(F(Ab.coluna, "aq")), Q(z(Ab.tigre, 3)), Q(z(Ab.usp1994, 3)), P(F(Ab.adotado, "aq"))]); }), { classe: "compacta" });
var qb = x(ib.trechos);
if (qb.length) {
var rb = y(ib.alimentacao);
jb += T(kb + ".4 Rede de água quente trecho a trecho");
jb += "<p>Alimentação: " + F(rb.tipo || "—", "aq") + (v(rb.carga_m) ? ", carga " + B(rb.carga_m, 3, "m") : "") + (rb.origemNivelMax ? "; estática pelo " + F(rb.origemNivelMax, "aq") : "") + ". Método e limites: os da água fria (NBR 5626:2020, que trata água fria e quente); propriedades da água a " + B(ib.temperatura_C, 0, "°C") + ".</p>";
jb += hb.tab("Água quente — dimensionamento por trecho (aquecedor → pontos)",
["Trecho", "Mat.", S("DN modelo"), S("DN calc."), S("Di (mm)"), S("L (m)"), S("ΣP"), S("Q (L/s)"), S("v (m/s)"), S("hf (m)"), S("P jus. (kPa)"), "Situação"],
qb.map(function (Ab) {
return R([P("<b>" + F(Ab.aresta || Ab.id, "aq") + "</b>" + (Ab.travado ? " (travado)" : "")), P(F(Ab.material, "aq")), Q(z(Ab.dnModelo, 0)), Q("<b>" + z(Ab.dn, 0) + "</b>"), Q(z(Ab.di_mm, 1)), Q(z(Ab.comprimento_m, 2)),
Q(z(Ab.somaPesos, 2)), Q(z(Ab.vazao_ls, 3)), Q(z(Ab.velocidade_ms, 2)), Q(z(Ab.perda_m, 3)), Q(z(Ab.pressaoJusante_kpa, 1)), P(W(Ab.status) + (Ab.status === "pendente" && w(Ab.pendencias).length ? "<br>" + ca(Ab.pendencias) : ""))], X(Ab.status));
}), { classe: "resumo" });
jb += hb.tab("Água quente — passos do cálculo", ["Trecho", "Passos"], qb.map(function (Ab) { return R([P("<b>" + F(Ab.aresta || Ab.id, "aq") + "</b>"), P(aa(Ab.passos, "aq trecho " + Ab.id))], X(Ab.status)); }), { classe: "compacta" });
jb += hb.tab("Água quente — pontos de utilização", ["Ponto", "Aparelho", S("Q (L/s)"), S("Peso"), S("P dinâmica (kPa)"), S("P mínima (kPa)"), "Situação"],
x(ib.pontos).map(function (Ab) { return R([P(F(Ab.famInst || Ab.no, "aq")), P(F(Ab.aparelho, "aq")), Q(z(Ab.vazao_ls, 2)), Q(z(Ab.peso, 2)), Q(z(Ab.pressaoDinamica_kpa, 1)), Q(v(Ab.pressaoMinima_kpa) ? z(Ab.pressaoMinima_kpa, 1) : "não verificado"), P(W(Ab.status))], X(Ab.status)); }), { classe: "compacta" });
}
var sb = x(ib.misturadores);
if (sb.length) jb += hb.tab("Misturadores — pressão da água fria × da quente no mesmo ponto", ["Ponto", S("p AF (kPa)"), S("p AQ (kPa)"), S("|Δp| (kPa)"), S("Limite (kPa)"), "Situação"],
sb.map(function (Ab) { return R([P(F(Ab.famInst, "aq")), Q(z(Ab.pAF_kpa, 1)), Q(z(Ab.pAQ_kpa, 1)), Q(z(Ab.dif_kpa, 1)), Q(v(Ab.limite_kpa) ? z(Ab.limite_kpa, 1) : "sem fonte"), P(W(Ab.status))], X(Ab.status)); }), { classe: "compacta" });
var tb = ib.recirculacao;
if (tb && tb.maior) jb += "<p>Retorno (recirculação): maior comprimento aquecedor → ponto = " + B(tb.maior.comprimento_m, 2, "m") + " (" + F(tb.maior.famInst, "aq") + ")" + (v(tb.maior.volume_L) ? ", com " + B(tb.maior.volume_L, 2, "L") + " de água parada no tubo" : "") + "; limite " + (v(tb.limite_m) ? B(tb.limite_m, 1, "m") + (tb.origemLimite === "entrada" ? " (informado pelo projetista)" : "") : "<b>sem fonte — não verificado</b>") + ".</p>";
var ub = ib.retorno;
if (ub) jb += "<p><b>Rede de retorno e bomba de recirculação</b> (" + W(ub.status) + "):</p><ol class=\"regras\">" + w(ub.passos).map(function (Ab) { return "<li>" + F(Ab, "aq") + "</li>"; }).join("") + "</ol>";
var vb = ib.solar;
if (vb) {
jb += T(kb + ".5 Aquecimento solar (" + F(vb.edicao, "aq") + ")") + "<p>Situação: " + W(vb.status) + ". Valores e requisitos de cópia de consulta NÃO licenciada à RA; conferir no exemplar licenciado e contra a Emenda 1 (06/2021).</p>";
jb += "<ol class=\"regras\">" + w(vb.passos).map(function (Ab) { return "<li>" + F(Ab, "aq") + "</li>"; }).join("") + "</ol>";
var wb = x(vb.documentacao);
if (wb.length) jb += hb.tab("Solar — documentação mínima do projeto (NBR 15569:2020, item 4.1)", ["Item", "Conteúdo", "Situação"], wb.map(function (Ab) { return R([P(F(Ab.letra + ")", "aq")), P(F(Ab.texto, "aq")), P(F(Ab.situacao, "aq"))], /^pendente/.test(Ab.situacao) ? "linha-alerta" : ""); }), { classe: "compacta" });
}
var xb = x(ib.pressaoTubo);
if (xb.length) jb += "<p>Pressão de serviço dos tubos na temperatura da água (catálogo): " + xb.map(function (Ab) { return F(Ab.material + " " + (Ab.classe || ""), "aq") + " " + B(Ab.pressao_kpa, 1, "kPa") + " a " + Ab.temperatura_C + " °C"; }).join("; ") + ".</p>";
var yb = x(ib.dilatacao).filter(function (Ab) { return v(Ab.deltaL_mm); });
if (yb.length) jb += hb.tab("Dilatação térmica por trecho (ΔL = α·L·ΔT)", ["Trecho", "Mat.", S("L (m)"), S("α (mm/m·°C)"), S("ΔT (°C)"), S("ΔL (mm)")],
yb.map(function (Ab) { return R([P(F(Ab.aresta || Ab.trecho, "aq")), P(F(Ab.material, "aq")), Q(z(Ab.comprimento_m, 2)), Q(z(Ab.alfa_mm_m_C, 3)), Q(z(Ab.deltaT_C, 0)), Q(z(Ab.deltaL_mm, 1))]); }), { classe: "compacta" });
var zb = y(ib.isolamento);
if (ib.isolamento) jb += U("<b>Isolamento térmico:</b> " + F(zb.exigencia || "exigência não lida", "aq") + ". " + F(zb.perdaCalor, "aq") + ".", "neutra");
if (qb.length) {
hb.naoAbrangido("água quente: DN mínimo dos sub-ramais (tabela em polegada sem correspondência de DE para PPR/CPVC na base)");
hb.naoAbrangido("água quente: liras e juntas de dilatação (tabela de liras do fabricante com unidade a conferir) e perda de calor (fórmula pendente na fonte)");
}
return jb;
}
function La(gb, hb) {
var ib = gb.ap, jb = sa(gb);
if (!ib && gb.ch) return jb + Ma(gb, hb, N("ap"));
if (!ib) return jb + V(hb, "o cálculo foi executado sem águas pluviais (nem condutores no modelo, nem áreas/calhas).", "águas pluviais");
var kb = N("ap"), lb = y(ib.intensidade);
jb += "<p>Situação das águas pluviais: " + W(ib.status) + ".</p>";
jb += T(kb + ".1 Intensidade pluviométrica");
jb += "<ol class=\"regras\">" + w(lb.passos).map(function (qb) { return "<li>" + F(qb, "ap") + "</li>"; }).join("") + "</ol>";
jb += "<p>I = " + (v(lb.valor_mm_h) ? "<b>" + B(lb.valor_mm_h, 0, "mm/h") + "</b> — " + (lb.origem === "informada" ? "<b>informada pelo projetista</b>: " + F(y(lb.fonte).doc, "ap") : $(lb.fonte)) : "<b>não verificado</b> (sem intensidade com fonte)") + ".</p>";
var mb = x(ib.areas);
jb += hb.tab("Áreas de contribuição e vazões (Q = I·A/60)", ["Área", "Caso", S("A (m²)"), S("Q (L/min)"), "Passos", "Situação"],
mb.map(function (qb) { return R([P(F(qb.id, "ap")), P(F(qb.caso || "informada", "ap")), Q(z(qb.area_m2, 2)), Q(z(qb.vazao_l_min, 1)), P(aa(qb.passos, "ap área " + qb.id)), P(W(qb.status))], X(qb.status)); }),
{ classe: "compacta", vazio: "Nenhuma área de contribuição informada." });
var nb = x(ib.calhas);
if (nb.length) jb += hb.tab("Calhas", ["Calha", "Seção", S("i (%)"), S("Q projeto (L/min)"), S("Capacidade (L/min)"), "Método", "Situação"],
nb.map(function (qb) { return R([P(F(qb.id, "ap")), P(F(qb.secao, "ap") + (v(qb.lamina_mm) ? "<br>lâmina " + B(qb.lamina_mm, 0, "mm") : (qb.secao === "retangular" ? "<br><b>lâmina não verificada</b>" : ""))), Q(z(qb.declividade_pct, 2)), Q(z(qb.vazaoProjeto_l_min, 1)), Q(z(qb.capacidade_l_min, 1)), P(F(qb.metodoCapacidade || "—", "ap") + "<br>" + aa(qb.passos, "ap calha")), P(W(qb.status))], X(qb.status)); }), { classe: "compacta" });
var ob = x(ib.trechos);
if (ob.length) {
jb += T(kb + ".2 Condutores");
jb += hb.tab("Condutores verticais e horizontais", ["Trecho", "Classe", "Mat.", S("DN modelo"), S("DN calc."), S("Q (L/min)"), S("i (%)"), S("i mín. (%)"), "Situação"],
ob.map(function (qb) { return R([P("<b>" + F(qb.aresta || qb.id, "ap") + "</b>" + (qb.travado ? " (travado)" : "")), P(F(qb.classe, "ap")), P(F(qb.material, "ap")), Q(z(qb.dnModelo, 0)), Q("<b>" + z(qb.dn, 0) + "</b>"), Q(z(qb.vazao_l_min, 1)), Q(z(qb.declividade_pct, 2)), Q(z(qb.declividadeMin_pct, 2)),
P(W(qb.status) + (qb.status === "pendente" && w(qb.pendencias).length ? "<br>" + ca(qb.pendencias) : ""))], X(qb.status)); }), { classe: "resumo", nota: "DN nunca diminui no sentido do escoamento. Condutor vertical pela tabela DN × vazão (Botelho & Ribeiro Jr.); horizontal pela tabela DN × n × declividade, na coluna de declividade não acima da do trecho." });
jb += hb.tab("Condutores — passos do cálculo", ["Trecho", "Passos"], ob.map(function (qb) { return R([P("<b>" + F(qb.aresta || qb.id, "ap") + "</b>"), P(aa(qb.passos, "ap trecho " + qb.id))], X(qb.status)); }), { classe: "compacta" });
}
var pb = ib.aproveitamento;
if (pb) {
jb += T(kb + ".3 Aproveitamento de água de chuva (NBR 15527)");
jb += U("<b>Edição:</b> os métodos e coeficientes foram lidos em fontes que citam a NBR 15527:2007; a vigente é a 2019 — conferir antes de assinar.", "alerta");
jb += "<ol class=\"regras\">" + w(pb.passos).map(function (qb) { return "<li>" + F(qb, "ap") + "</li>"; }).join("") + "</ol>";
jb += hb.tab("Reservatório de água de chuva — métodos", ["Método", S("Volume (L)"), "Passos", "Situação"],
x(pb.metodos).map(function (qb) { return R([P(F(qb.metodo, "ap")), Q(z(qb.volume_L, 0)), P(aa(qb.passos, "ap método")), P(W(qb.status))], X(qb.status)); }), { classe: "compacta", vazio: "Métodos não calculados (<b>não verificado</b>)." });
}
if (gb.ch) jb += Ma(gb, hb, kb);
if (nb.length && !nb.some(function (qb) { return qb && qb.bocal; })) hb.naoAbrangido("pluvial: bocal de saída das calhas pelo ábaco da NBR 10844 (lâmina × comprimento) — ábaco não digitalizado");
hb.naoAbrangido("pluvial: calhas de piso e grelhas (tabela do fabricante não transcrita)");
return jb;
}
function Ma(gb, hb, ib) {
var jb = gb.ch, kb = y(jb.captacao), lb = y(jb.descarte), mb = y(jb.demanda), nb = y(jb.reservatorio), ob = y(jb.rede), pb = jb.reuso, qb = "";
qb += T(ib + ".4 Aproveitamento de água de chuva (NBR 15527:2019)");
qb += "<p>Situação do aproveitamento de água de chuva: " + W(jb.status) + ".</p>";
qb += U("<b>Edição e conferência:</b> o texto da NBR 15527:2019 foi consultado em cópia de consulta; os valores devem ser conferidos no exemplar da norma antes da assinatura do projeto. A edição 2019 não traz método de dimensionamento do reservatório nem tabela de coeficiente de escoamento: o volume decorre da simulação do balanço de massa (premissa do responsável técnico, itens 4.4.2 e 4.4.10), com a chuva, o coeficiente de escoamento e a demanda informados no projeto. Os métodos da edição 2007 não foram usados.", "alerta");
if (kb.fatorLitrosPorMm != null) {
qb += "<ol class=\"regras\">" + w(kb.passos).map(function (wb) { return "<li>" + F(wb, "ch") + "</li>"; }).join("") + "</ol>";
qb += hb.tab("Captação (V_disp = P × A × C × η, item 4.1.6)", ["Grandeza", S("Valor"), "Origem"], [
R([P("Área de captação A"), Q(z(kb.area_m2, 2) + " m²"), P("projeto")]),
R([P("Coeficiente de escoamento C"), Q(z(kb.C, 2)), P(kb.fonteCoeficiente ? F(kb.fonteCoeficiente, "ch") : "<b>fonte não informada</b>")]),
R([P("Eficiência do sistema de captação η"), Q(z(kb.eta, 2)), P(kb.etaOrigem === "entrada" ? "<b>informado pelo projetista</b>" + (kb.fonteEta ? ": " + F(kb.fonteEta, "ch") : " (fonte não informada)") + "; deve já incluir o descarte do escoamento inicial" : "item 4.1.6 (na falta de dados); já inclui o descarte do escoamento inicial")])
], { classe: "compacta" });
}
if (lb.porChuva_L != null) qb += "<p>Descarte do escoamento inicial: <b>" + B(lb.mm, 1, "mm") + "</b> × área = <b>" + B(lb.porChuva_L, 0, "L") + "</b> por chuva (item 4.3.5).</p>";
var rb = x(mb.pontos);
if (rb.length) qb += hb.tab("Demanda não potável (entrada do projetista)", ["Uso (item 4.1.7)", "Descrição", S("Qtd"), S("Usos/dia"), S("L por uso"), S("L/dia")],
rb.map(function (wb) { return R([P(F(wb.tipo, "ch")), P(F(wb.descricao, "ch")), Q(z(wb.quantidade, 0)), Q(z(wb.usosDia, 1)), Q(z(wb.volumeUso_L, 1)), Q(z(wb.demanda_L_dia, 1))]); }), { classe: "compacta", nota: "A NBR 15527:2019 não traz demanda por uso: os valores são do projetista." });
if (nb.volumeAdotado_L != null || nb.volumeMinimo_L != null) {
qb += "<ol class=\"regras\">" + w(nb.passosCalculo).map(function (wb) { return "<li>" + F(wb, "ch") + "</li>"; }).join("") + "</ol>";
qb += "<p>Reservatório de água de chuva: volume mínimo para a meta <b>" + B(nb.volumeMinimo_L, 0, "L") + "</b>; adotado <b>" + B(nb.volumeAdotado_L, 0, "L") + "</b>; atendimento da demanda <b>" + (v(nb.atendimento) ? z(nb.atendimento * 100, 1) + p + "%" : "não verificado") + "</b> (meta " + (v(nb.metaAtendimento) ? z(nb.metaAtendimento * 100, 1) + p + "%" : "não informada") + ").</p>";
} else qb += "<p>Reservatório de água de chuva: <b>não verificado</b> (faltam dados de entrada; ver as pendências).</p>";
var sb = x(jb.balanco);
if (sb.length) qb += hb.tab("Balanço da simulação (reservatório vazio no início)", ["Passo", S("Chuva (L)"), S("Demanda (L)"), S("Atendido (L)"), S("Falta (L)"), S("Extravasado (L)"), S("Saldo (L)")],
sb.map(function (wb) { return R([P(z(wb.passo, 0)), Q(z(wb.chuva_L, 0)), Q(z(wb.demanda_L, 0)), Q(z(wb.atendido_L, 0)), Q(z(wb.falta_L, 0)), Q(z(wb.extravasado_L, 0)), Q(z(wb.saldo_L, 0))]); }), { classe: "compacta" });
var tb = jb.bomba;
if (tb && v(tb.AMT_m)) qb += "<p>Bomba de recalque da água não potável: vazão <b>" + B(tb.vazao_m3h, 2, "m³/h") + "</b>, altura manométrica total <b>" + B(tb.AMT_m, 2, "m") + "</b>" + (tb.escolha ? "; escolhida: " + F(tb.escolha.nome || tb.escolha.id, "ch") : "; bomba de catálogo <b>não escolhida</b>") + " (situação " + W(tb.status) + ").</p>";
else qb += "<p>Bomba de recalque da água não potável: <b>não verificado</b> (recalque não informado).</p>";
qb += T(ib + ".5 Rede não potável separada, reservatório e identificação (NBR 15527:2019, itens 4.4 e 4.5)");
qb += hb.tab("Requisitos de projeto", ["Item", "Requisito / adoção", "Item da norma"],
x(ob.requisitos).map(function (wb) { return R([P(F(wb.descricao, "ch")), P("<b>" + F(wb.item === "cor_tubulacao" ? "roxa (opcional, 4.5.5) e/ou identificação gráfica" : wb.valor, "ch") + "</b>" + (wb.unidade ? " " + F(wb.unidade, "ch") : "")), P(F(wb.itemNorma, "ch"))]); }), { classe: "compacta", vazio: "Requisitos não carregados (<b>não verificado</b>)." });
var ub = x(jb.verificacoes).filter(function (wb) { return wb.sistema === "chuva" && wb.alvo !== "reservatório de água de chuva" && !/^chuva-/.test(String(wb.id)); });
if (ub.length) qb += hb.tab("Verificações da rede e do reservatório", ["Verificação", S("Valor"), S("Limite"), "Passos", "Situação"],
ub.map(function (wb) { return R([P(F(wb.nome, "ch")), Q(z(wb.valor, 1)), Q(z(wb.limite, 1)), P(aa(wb.passos, "ch")), P(W(wb.status))], X(wb.status)); }), { classe: "compacta" });
qb += hb.tab("Qualidade e monitoramento (Tabela 1 e itens 4.6.5 a 4.6.8)", ["Parâmetro", "Valor"], x(jb.qualidade).map(function (wb) { return R([P(F(wb.descricao || wb.parametro, "ch")), P("<b>" + F(wb.valor, "ch") + "</b>")]); }), { classe: "compacta" });
qb += hb.tab("Manutenção (Tabela 2, item 4.8.2)", ["Componente", "Frequência"], x(jb.manutencao).map(function (wb) { return R([P(F(wb.componente, "ch")), P(F(wb.frequencia, "ch"))]); }), { classe: "compacta" });
if (pb) {
qb += T(ib + ".6 Reúso de águas cinzas");
qb += U("<b>NBR 16783:2019 não consultada:</b> o exemplar não está disponível. Este item só encaminha o reúso (fontes, tratamento informado pelo projetista e rede não potável separada); qualidade, tratamento mínimo, volumes e identificação <b>não foram verificados</b> — conferir vigência e valores no exemplar da norma.", "alerta");
qb += hb.tab("Fontes de água cinza (entrada do projetista)", ["Fonte", S("Qtd"), S("Usos/dia"), S("L por uso"), S("L/dia")],
x(pb.fontes).map(function (wb) { return R([P(F(wb.tipo, "ch")), Q(z(wb.quantidade, 0)), Q(z(wb.usosDia, 1)), Q(z(wb.volumeUso_L, 1)), Q(z(wb.geracao_L_dia, 1))]); }), { classe: "compacta", vazio: "Nenhuma fonte informada (<b>não verificado</b>)." });
qb += "<p>Tratamento: " + (pb.tratamento ? F(pb.tratamento.descricao, "ch") + " (informado pelo projetista)" : "<b>não informado</b>") + ". " + F(pb.redeNaoPotavel, "ch") + "</p>";
}
var vb = x(jb.itensOrcamento);
if (vb.length) qb += Z(hb, "Itens para o orçamento (SINAPI)", vb, "ch");
hb.naoAbrangido("chuva: qualidade da água monitorada em operação, projeto da calha/condutor (NBR 10844) e dispositivo de descarte de fabricante são do projeto executivo");
if (pb) hb.naoAbrangido("reúso de águas cinzas: NBR 16783:2019 sem exemplar — nenhum critério normativo verificado");
return qb;
}
function Na(gb) { return gb == null ? "" : String(gb); }
function Oa(gb, hb) {
var ib = gb.inc, jb = sa(gb);
if (!ib) return jb + V(hb, "o cálculo foi executado sem a entrada de incêndio (ocupação, área e altura).", "incêndio");
var kb = N("incendio"), lb = y(ib.enquadramento), mb = y(ib.reserva), nb = y(ib.hidrantes), ob = y(ib.extintores), pb = y(ib.chuveiros);
jb += "<p>Situação do incêndio: " + W(ib.status) + ". Ocupação <b>" + F(lb.divisao || "—", "in") + "</b>" + (lb.descricao ? " — " + F(lb.descricao, "in") : "") + ", área " + B(lb.area_m2, 0, "m²") + ", altura " + B(lb.altura_m, 2, "m") + (lb.faixaAltura ? " (faixa " + F(lb.faixaAltura, "in") + ")" : "") + ".</p>";
jb += T(kb + ".1 Enquadramento (IT 01 do CBMMG)");
var qb = y(lb.medidas), rb = { extintores: "Extintores", hidrantes_mangotinhos: "Hidrantes e mangotinhos", chuveiros_automaticos: "Chuveiros automáticos" };
jb += hb.tab("Exigências da IT 01" + (y(lb.tabela).tabela ? " — " + F(lb.tabela.tabela, "in") + (lb.tabela.pagina ? " (PDF p." + F(lb.tabela.pagina, "in") + ")" : "") : ""), ["Medida", "Exigida", "Linha da tabela e passos", "Fonte"],
Object.keys(rb).map(function (yb) { var zb = y(qb[yb]); return R([P(rb[yb]), P(zb.exigido === true ? "<b>sim</b>" : (zb.exigido === false ? "não" : "<b>não verificado</b>")), P(aa(zb.passos, "in " + yb) + (w(zb.notas).length ? "<br>notas: " + w(zb.notas).map(function (Ab) { return F(typeof Ab === "string" ? Ab : JSON.stringify(Ab), "in"); }).join("; ") : "")), P($(zb.fonte))], zb.exigido == null ? "linha-alerta" : ""); }),
{ classe: "compacta", vazio: "Enquadramento não calculado (<b>não verificado</b>)." });
if (w(lb.isencoes).length) jb += "<p>Isenções declaradas pelo RT: " + w(lb.isencoes).map(function (yb) { return F(typeof yb === "string" ? yb : (yb.id || JSON.stringify(yb)), "in"); }).join("; ") + ".</p>";
jb += T(kb + ".2 Hidrantes e mangotinhos (IT 17)");
if (nb.exigido === false) jb += "<p>Não exigidos para esta ocupação e altura.</p>";
else {
jb += "<p>Sistema: <b>" + F(nb.sistema || "—", "in") + "</b>" + (nb.tipo != null ? " (Tipo " + F(nb.tipo, "in") + ")" : "") + "; vazão mínima por saída " + B(nb.vazaoMin_lpm, 0, "L/min") + "; alcance da mangueira " + B(nb.alcance_m, 1, "m") + "; esguichos por ponto " + z(nb.esguichosPorPonto, 0) + ".</p>";
jb += "<ol class=\"regras\">" + w(nb.passosVazao).map(function (yb) { return "<li>" + F(yb, "in") + "</li>"; }).join("") + "</ol>";
jb += hb.tab("Pontos de hidrante/mangotinho (modelo ou propostos)", ["Id", "Pavimento", S("x (m)"), S("z (m)"), "Origem"],
x(nb.pontos).map(function (yb) { return R([P(F(yb.id, "in")), P(F(yb.pavimento, "in")), Q(z(yb.x, 2)), Q(z(yb.z, 2)), P(F(yb.origem, "in"))]); }), { classe: "compacta", vazio: "Nenhum ponto definido (sem pavimentos com geometria): <b>não verificado</b> a cobertura." });
jb += hb.tab("Cobertura por pavimento (alcance da mangueira pelos caminhos da planta)", ["Pavimento", "Situação", S("Área descoberta (m²)")],
x(nb.cobertura).map(function (yb) { return R([P(F(yb.pavimento, "in")), P(W(yb.status)), Q(z(yb.area_descoberta_m2, 1))], X(yb.status)); }), { classe: "compacta" });
var sb = y(nb.calculo);
if (nb.calculo) {
jb += T(kb + ".3 Dois jatos mais desfavoráveis");
jb += "<p>Hidrante A: <b>" + F(sb.A, "in") + "</b> (Q = " + B(sb.QA, 1, "L/min") + "); hidrante B: <b>" + F(sb.B, "in") + "</b> (Q = " + B(sb.QB, 1, "L/min") + "); junção: " + F(sb.juncao, "in") + ".</p>";
jb += "<ol class=\"regras\">" + w(sb.passos).map(function (yb) { return "<li>" + F(yb, "in") + "</li>"; }).join("") + "</ol>";
}
var tb = x(nb.trechos);
if (tb.length) {
jb += T(kb + ".4 Perda de carga na rede (Hazen-Williams)");
jb += hb.tab("Rede de incêndio — trechos", ["Trecho", "Mat.", S("DN modelo"), S("DN calc."), S("Q (L/min)"), S("v (m/s)"), S("J (m/m)"), S("Perda (m)"), S("P jus. (mca)"), "Situação"],
tb.map(function (yb) { return R([P("<b>" + F(yb.id, "in") + "</b>"), P(F(yb.material, "in")), Q(z(yb.dnModelo, 0)), Q("<b>" + z(yb.dn, 0) + "</b>"), Q(z(yb.vazao_lpm, 1)), Q(z(yb.velocidade_ms, 2)), Q(z(yb.J_m_m, 4)), Q(z(yb.perda_m, 3)), Q(z(yb.pressaoJusante_mca, 1)), P(W(yb.status) + (yb.status === "pendente" ? "<br>" + aa(yb.passos, "in trecho " + yb.id) : ""))], X(yb.status)); }), { classe: "resumo" });
}
var ub = nb.bomba;
if (ub) {
jb += T(kb + ".5 Bomba de incêndio");
jb += "<p>Vazão " + B(ub.vazao_lpm, 0, "L/min") + ", AMT " + B(ub.AMT_m, 2, "m") + "; perda na sucção " + B(ub.perdaSuccao_m, 2, "m") + ".</p><ol class=\"regras\">" + w(ub.passos).map(function (yb) { return "<li>" + F(yb, "in") + "</li>"; }).join("") + "</ol>";
if (ub.escolha) jb += "<p>Bomba do catálogo: <b>" + F(ub.escolha.nome || ub.escolha.id, "in") + "</b>" + (ub.escolha.aConferir ? " (<b>a conferir</b> com o fabricante)" : "") + ".</p>";
}
}
jb += T(kb + ".6 Reserva técnica de incêndio");
jb += "<ol class=\"regras\">" + w(mb.passos).map(function (yb) { return "<li>" + F(yb, "in") + "</li>"; }).join("") + "</ol><p>Reserva técnica: " + (v(mb.total_L) ? "<b>" + B(mb.total_L, 0, "L") + "</b> (hidrantes " + B(mb.hidrantes_m3, 2, "m³") + (v(mb.chuveiros_m3) && mb.chuveiros_m3 > 0 ? " + chuveiros " + B(mb.chuveiros_m3, 2, "m³") : "") + "), somada à reservação da água fria" : "<b>não verificado</b>") + ".</p>";
jb += T(kb + ".7 Extintores (IT 16)");
if (ob.exigido === false) jb += "<p>Não exigidos.</p>";
else {
jb += "<p>Risco: " + F(ob.risco || "não verificado (informe a carga de incêndio ou o risco)", "in") + "; classes de fogo " + w(ob.classes).map(function (yb) { return F(yb, "in"); }).join(", ") + (v(ob.distanciaMax_m) ? "; distância máxima a percorrer " + B(ob.distanciaMax_m, 1, "m") : "") + ".</p>";
jb += hb.tab("Extintores por pavimento", ["Pavimento", S("Mínimo"), S("Existentes"), S("Propostos"), S("Total"), "Situação"],
x(ob.porPavimento).map(function (yb) { return R([P(F(yb.pavimento, "in")), Q(z(yb.minimo, 0)), Q(z(yb.existentes, 0)), Q(z(yb.propostos, 0)), Q(z(yb.total, 0)), P(W(yb.status))], X(yb.status)); }), { classe: "compacta", vazio: "Sem pavimentos informados: <b>não verificado</b> o número de extintores." });
}
jb += T(kb + ".8 Chuveiros automáticos (NBR 10897:2020)");
if (pb.exigido === true) {
var vb = x(ib.verificacoes).filter(function (yb) { return /chuveiro|densidade|área de operação|ponto do piso|cálculo hidráulico/i.test(Na(yb.nome)); }), wb = y(pb.demanda);
jb += "<p>Exigidos pela IT 01 do CBMMG. Classe de risco: <b>" + F(pb.risco || "não verificado", "in") + "</b> (sem classe informada, o cálculo sugere pela Tabela A.1 e o RT confirma). Situação: " + W(pb.status === "calculado" ? "ok" : (pb.status || "pendente")) + ".</p>";
jb += hb.tab("Chuveiros — resultado", ["Grandeza", S("Valor"), "Observação"], [
R([P("Densidade de projeto"), Q(v(pb.densidade) ? z(pb.densidade, 1) + p + "mm/min" : "<b>não verificado</b>"), P("Figura 42 — <b>lido em gráfico, ±0,1 L/min/m²</b> (lado seguro: maior densidade lida)")]),
R([P("Área de operação"), Q(B(pb.areaOperacao_m2, 0, "m²")), P("com os ajustes de 8.5.5 (resposta rápida, teto, ação prévia)")]),
R([P("Área por chuveiro (S × L)"), Q(B(pb.areaPorChuveiro_m2, 1, "m²")), P("Tabela 10")]),
R([P("Chuveiros na área / por ramal"), Q(v(pb.nChuveirosArea) ? z(pb.nChuveirosArea, 0) + " / " + z(pb.porRamal, 0) : "<b>não verificado</b>"), P("9.4.4.2")]),
R([P("Fator K e vazão mínima"), Q(v(pb.k) ? z(pb.k, 0) + " / " + B(pb.vazaoMinChuveiro_lpm, 1, "L/min") : "<b>não verificado</b>"), P("Tabela 1; K·√48 kPa")]),
R([P("Cálculo hidráulico (9.4)"), Q(pb.hidraulico ? "calculado" : "<b>não verificado: falta a rede</b>"), P("informe a rede (nós, trechos, chuveiros) e a pressão disponível")]),
R([P("Reserva dos chuveiros"), Q(v(y(ib.reserva).chuveiros_m3) ? B(ib.reserva.chuveiros_m3, 2, "m³") : "<b>não verificado</b>"), P(v(wb.duracao_min) ? "duração " + z(wb.duracao_min, 0) + " min (Tabela 27)" : "—")])
], { classe: "compacta" });
jb += hb.tab("Chuveiros — verificações e passos", ["Verificação", "Situação", "Passos"], vb.map(function (yb) { return R([P(F(yb.nome, "in")), P(W(yb.status)), P(aa(yb.passos, "in " + yb.id))], X(yb.status)); }), { classe: "compacta" });
jb += Pa(wb.passos, "in reserva");
hb.naoAbrangido("incêndio: obstruções fora da Tabela 15 e tetos das Tabelas 16–22 da NBR 10897 (pendentes por tabela não transcrita)");
} else if (pb.exigido === false) jb += "<p>Não exigidos para esta ocupação e altura.</p>";
else jb += "<p><b>Não verificado</b> se são exigidos.</p>";
var xb = x(ib.avisos).filter(function (yb) { return yb.gravidade !== "info"; });
if (xb.length) jb += U("<b>Avisos do incêndio:</b><ul>" + xb.map(function (yb) { return "<li>" + F(yb.texto, "in") + "</li>"; }).join("") + "</ul>", "alerta");
jb += U("<b>Legislação:</b> as ITs 16 e 17 citam os Decretos 44.746/2008 e 44.270/2006, revogados pelo Decreto 47.998/2020 (vigente); a IT 16 cita a NBR 12693:2013, cuja vigente é a de 2021. Conferir decreto posterior antes de emitir o PSCIP.", "neutra");
hb.naoAbrangido("incêndio: projeto técnico (PSCIP) e demais medidas (saídas de emergência, sinalização, alarme, iluminação de emergência) — fora do escopo hidráulico");
return jb;
}
function Pa(gb, hb) { gb = w(gb); return gb.length ? "<ol class=\"regras\">" + gb.map(function (ib) { return "<li>" + F(ib, hb) + "</li>"; }).join("") + "</ol>" : ""; }
function Qa(gb) {
gb = y(gb); var hb = [];
if (v(gb.comprimento_m)) hb.push("C " + B(gb.comprimento_m, 2, "m"));
if (v(gb.largura_m)) hb.push("L " + B(gb.largura_m, 2, "m"));
if (v(gb.diametro_m)) hb.push("Ø " + B(gb.diametro_m, 2, "m"));
if (v(gb.profundidade_m)) hb.push("H " + B(gb.profundidade_m, 2, "m"));
if (v(gb.altura_m)) hb.push("H " + B(gb.altura_m, 2, "m"));
if (v(gb.volume_m3)) hb.push("V " + B(gb.volume_m3, 3, "m³"));
return hb.length ? hb.join(" · ") : "<b>não verificado</b> (sem dimensões calculadas)";
}
function Ra(gb, hb) {
var ib = gb.tr, jb = sa(gb);
if (!ib) return jb + V(hb, "o cálculo foi executado sem a entrada de tratamento (fossa, ETE ou ETA).", "tratamento");
var kb = N("tratamento"), lb = ib.sistema === "ete" ? "ETE (estação de tratamento de esgoto)" : (ib.sistema === "eta" ? "ETA (estação de tratamento de água)" : "fossa séptica + filtro anaeróbio + disposição");
jb += "<p>Sistema: <b>" + F(lb, "tr") + "</b>. Situação: " + W(ib.status) + ".</p>";
if (ib.fonteAviso) jb += U("<b>Fonte dos valores:</b> " + F(ib.fonteAviso, "tr"), "alerta");
jb += T(kb + ".1 Parâmetros, com a edição da norma");
jb += hb.tab("Parâmetros adotados", ["Parâmetro", S("Valor"), "Unidade", "Edição", "Fonte"],
x(ib.parametros).map(function (ob) { return R([P(F(ob.nome, "tr")), Q(typeof ob.valor === "number" ? z(ob.valor, 3) : F(ob.valor, "tr")), P(F(ob.unidade || "—", "tr")), P(F(ob.edicao || "—", "tr")), P($(ob.fonte))]); }),
{ classe: "compacta", vazio: "Nenhum parâmetro registrado (<b>não verificado</b>)." });
jb += T(kb + ".2 Passos do cálculo");
var mb = [["Contribuição", y(ib.contribuicao).passos], ["Tanque séptico", y(y(ib.tanque).calculo).passos], ["Tanque — geometria", y(y(ib.tanque).geometria).passos], ["Filtro anaeróbio", y(ib.filtro).passos], ["Disposição final", y(ib.disposicao).passos],
["Vazões", y(ib.vazoes).passos], ["Reator UASB", y(ib.uasb).passos], ["Floculador", y(ib.floculador).passos], ["Decantador", y(ib.decantador).passos], ["Filtros", y(ib.filtros).passos]];
mb.forEach(function (ob) { if (w(ob[1]).length) jb += "<p><b>" + ob[0] + "</b></p>" + Pa(ob[1], "tr " + ob[0]); });
if (ib.linhasParalelas > 1) jb += U("<b>" + z(ib.linhasParalelas) + " linhas de tanque em paralelo</b> (a parcela fixa do volume vale em cada uma). O limite de vazão por linha é critério do projetista, não normativo.", "alerta");
jb += T(kb + ".3 Unidades dimensionadas e cotadas (planta e corte na prancha de tratamento)");
jb += hb.tab("Unidades do tratamento", ["Unidade", "Tipo", "Forma", "Dimensões (cotas)", "Produto de catálogo", "Situação"],
x(ib.unidades).map(function (ob) {
var pb = y(ob.produto), qb = ob.dims || (ob.id === "tanque" ? y(y(ib.tanque).geometria) : null);
return R([P("<b>" + F(ob.id, "tr") + "</b> " + F(ob.nome, "tr")), P(F(ob.tipo, "tr")), P(F(ob.forma || "—", "tr")), P(qb ? Qa(qb) : (ob.param && v(ob.param.Diametro_produto) ? "Ø " + B(ob.param.Diametro_produto, 2, "m") + " · H " + B(ob.param.Altura_produto, 2, "m") + " (produto)" : "<b>não verificado</b> (sem dimensões calculadas)")),
P(pb.codigo ? F(pb.fabricante, "tr") + " " + F(pb.codigo, "tr") + " — " + B(pb.vazao_L_dia, 0, "L/dia") : "—"), P(W(ob.status || (qb ? "ok" : "pendente")))], X(ob.status || (qb ? "ok" : "pendente")));
}), { classe: "resumo", vazio: "Nenhuma unidade dimensionada (<b>não verificado</b>)." });
jb += hb.tab("Afastamentos mínimos", ["Unidade", S("Distância mínima (m)"), "Alvos", "Edição", S("Medido (m)"), "Situação"],
x(ib.afastamentos).map(function (ob) { return R([P(F(ob.unidade, "tr")), Q(z(ob.distancia_m, 2)), P(F(ob.alvos, "tr")), P(F(ob.edicao || "—", "tr")), Q(v(ob.medido_m) ? z(ob.medido_m, 2) : "não verificado"), P(W(ob.status || "pendente"))], X(ob.status || "pendente")); }),
{ classe: "compacta" });
var nb = x(ib.avisos).filter(function (ob) { return ob.gravidade !== "info"; });
if (nb.length) jb += U("<b>Avisos do tratamento:</b><ul>" + nb.map(function (ob) { return "<li>" + F(ob.texto, "tr") + "</li>"; }).join("") + "</ul>", "alerta");
hb.naoAbrangido("tratamento: ensaio de infiltração, lençol freático e licenciamento ambiental são dados do RT; sem eles a disposição fica 'não verificado'");
return jb;
}
function Sa(gb, hb) {
var ib = gb.ind, jb = sa(gb);
if (!ib) return jb + V(hb, "o cálculo foi executado sem a entrada de fluido industrial.", "fluidos industriais");
var kb = N("industrial"), lb = y(ib.fluido);
jb += "<p>Fluido: <b>" + F(lb.tipo || "—", "ind") + "</b>" + (lb.estado && lb.estado !== "gas" ? " (" + F(lb.estado, "ind") + ")" : "") + ", " + B(lb.temperatura_C, 1, "°C") + ", " + B(lb.pressao_kPa, 0, "kPa") + " manométrica; serviço " + F(ib.servico || "—", "ind") + "; material " + F(ib.material || "—", "ind") + "; método " + F(ib.metodo || "—", "ind") + ". Situação: " + W(ib.status) + ".</p>";
jb += T(kb + ".1 Fluido na origem");
jb += Pa(lb.passos, "ind fluido");
jb += T(kb + ".2 Rede trecho a trecho");
jb += hb.tab("Rede industrial — dimensionamento por trecho", ["Trecho", "Série", S("DN modelo"), S("DN calc."), S("De × e (mm)"), S("Di (mm)"), S("L (m)"), S("v (m/s)"), S("Perda (kPa)"), S("P jus. (kPa)"), "Classe de pressão", "Situação"],
x(ib.trechos).map(function (rb) {
var sb = y(rb.classe);
return R([P("<b>" + F(rb.id, "ind") + "</b>" + (rb.travado ? " (travado)" : "")), P(F(rb.serie || "—", "ind")), Q(F(rb.dnModelo == null ? "—" : rb.dnModelo, "ind")), Q("<b>" + F(rb.dn == null ? "—" : rb.dn, "ind") + "</b>"), Q(z(rb.de_mm, 2) + " × " + z(rb.e_mm, 2)), Q(z(rb.di_mm, 1)), Q(z(rb.comprimento_m, 2)), Q(z(rb.velocidade_ms, 2)), Q(z(rb.perda_kPa, 2)), Q(z(rb.pressaoJusante_kPa, 1)),
P(sb.ok === true ? "atende (" + B(sb.Pmax_kPa, 0, "kPa") + ")" : (sb.ok === false ? "<b>NÃO ATENDE</b>" : "<b>não verificado</b>")), P(W(rb.status) + (rb.status === "pendente" && w(rb.pendencias).length ? "<br>" + ca(rb.pendencias) : ""))], X(rb.status));
}), { classe: "resumo", vazio: "Nenhum trecho calculado (<b>não verificado</b>)." });
jb += hb.tab("Rede industrial — passos do cálculo", ["Trecho", "Passos"], x(ib.trechos).map(function (rb) { return R([P("<b>" + F(rb.id, "ind") + "</b>"), P(aa(rb.passos, "ind trecho " + rb.id))], X(rb.status)); }), { classe: "compacta" });
jb += hb.tab("Consumidores", ["Consumidor", "Nó", S("Vazão (kg/h)"), S("Pressão (kPa)"), S("Perda total (kPa)"), "Caminho"],
x(ib.consumidores).map(function (rb) { return R([P(F(rb.id, "ind")), P(F(rb.no, "ind")), Q(z(rb.vazao_kg_h, 1)), Q(z(rb.pressao_kPa, 1)), Q(z(rb.perdaTotal_kPa, 2)), P(w(rb.caminho).map(function (sb) { return F(sb, "ind"); }).join(" → "))]); }), { classe: "compacta" });
var mb = x(ib.golpe);
if (mb.length) jb += hb.tab("Golpe de aríete (líquidos com válvula)", ["Consumidor", S("a (m/s)"), S("L (m)"), S("Tcrit (s)"), S("Fechamento (s)"), S("Sobrepressão (kPa)"), "Situação"], mb.map(function (rb) { return R([P(F(rb.consumidor, "ind")), Q(z(rb.a_ms, 0)), Q(z(rb.L_m, 1)), Q(z(rb.Tcrit_s, 2)), Q(z(rb.tc_s, 2)), Q(z(rb.sobrepressao_kPa, 0)), P(W(rb.status))], X(rb.status)); }), { classe: "compacta" });
var nb = x(ib.dilatacao);
if (nb.length) jb += hb.tab("Dilatação térmica e liras", ["Trecho", S("ΔT (K)"), S("ΔL (mm)"), "Lira", "Situação"], nb.map(function (rb) { return R([P(F(rb.trecho, "ind")), Q(z(rb.dT_K, 0)), Q(z(rb.dL_mm, 1)), P(rb.lira ? "perna " + B(rb.lira.perna_m, 2, "m") : "—"), P(W(rb.status))], X(rb.status)); }), { classe: "compacta" });
var ob = ib.arComprimido;
if (ob) { jb += T(kb + ".3 Ar comprimido"); jb += "<p>Demanda " + B(ob.demanda_l_s, 2, "L/s") + "; reservatório mínimo " + (ob.reservatorio && v(ob.reservatorio.volume_L) ? "<b>" + B(ob.reservatorio.volume_L, 0, "L") + "</b>" : "<b>não verificado</b>") + ".</p>" + Pa(w(ob.passos).concat(y(ob.reservatorio).passos || []), "ind ar"); }
var pb = ib.gas;
if (pb && pb.norma) {
jb += T(kb + ".4 Gás combustível — " + F("NBR " + pb.norma, "ind"));
jb += "<p>Norma adotada: <b>NBR " + F(pb.norma, "ind") + "</b> — " + F(pb.normaMotivo || "—", "ind") + ". Edição: " + F(pb.normaEdicao || "—", "ind") + ".</p>";
jb += hb.tab("Ensaio de estanqueidade (antes de pôr em uso)", ["Etapa", S("Pressão (kPa)"), S("Tempo (min)"), S("Estabilização (min)"), "Base"], x(pb.estanqueidade).map(function (rb) { return R([P(F(rb.etapa, "ind")), Q(z(rb.pressao_kPa, 1)), Q(z(rb.tempo_min, 0)), Q(z(rb.estabilizacao_min, 0)), P(F(rb.base || "—", "ind"))]); }), { classe: "compacta", vazio: "Ensaio <b>não verificado</b> (tabela indisponível)." });
if (x(pb.procedimento).length) jb += hb.tab("Procedimento do ensaio de estanqueidade (item da norma)", ["Passo", "Procedimento", "Item"], x(pb.procedimento).map(function (rb) { return R([P(F(rb.ordem, "ind")), P(F(rb.texto, "ind")), P(F(rb.item, "ind"))]); }), { classe: "compacta" });
if (x(pb.laudo).length) jb += hb.tab("Laudo do ensaio — checklist (a preencher na obra)", ["N.", "Campo do laudo", "Item", "Preenchido"], x(pb.laudo).map(function (rb) { return R([P(F(rb.ordem, "ind")), P(F(rb.campo, "ind")), P(F(rb.item, "ind")), P("[ ]")]); }), { classe: "compacta" });
if (pb.purga) jb += "<p>Purga: volume hidráulico da rede " + B(pb.purga.volume_total_L, 1, "L") + " (maior trecho " + B(pb.purga.maior_trecho_L, 1, "L") + "; limite " + B(pb.purga.limite_L, 0, "L") + ") — " + (pb.purga.inerte ? "<b>purga com gás inerte</b>" : "purga direta com o gás combustível") + " (item " + F(pb.purga.item, "ind") + ").</p>";
x(pb.ambientes13103).forEach(function (rb) { jb += hb.tab("NBR 13103:2024 — ambiente " + F(rb.id, "ind") + " (" + F(rb.uso || "—", "ind") + ")", ["Item", "Requisito", "Exigido", "Informado", "Situação"], x(rb.itens).map(function (sb) { return R([P(F(sb.item, "ind")), P(F(sb.requisito, "ind")), P(F(sb.exigido == null ? "—" : sb.exigido, "ind")), P(F(sb.informado == null ? "—" : sb.informado, "ind")), P(sb.situacao === "substituida" ? '<span class="neutro">SUBSTITUÍDA PELO RECUO</span>' : W(sb.situacao === "ok" ? "ok" : (sb.situacao === "erro" ? "reprovado" : "pendente")))], X(sb.situacao === "erro" ? "reprovado" : (sb.situacao === "pendencia" ? "pendente" : "ok"))); }), { classe: "compacta" }); });
if (w(pb.ressalvas).length) jb += U("<b>Ressalvas de fonte:</b><ul>" + w(pb.ressalvas).map(function (rb) { return "<li>" + F(rb, "ind") + "</li>"; }).join("") + "</ul>", "alerta");
}
var qb = x(ib.avisos).filter(function (rb) { return rb.gravidade !== "info"; });
if (qb.length) jb += U("<b>Avisos da rede industrial:</b><ul>" + qb.map(function (rb) { return "<li>" + F(rb.texto, "ind") + "</li>"; }).join("") + "</ul>", "alerta");
return jb;
}
function Ta(gb, hb) {
var ib = gb.gas, jb = sa(gb);
if (!ib) return jb + V(hb, "o projeto não tem rede de gás.", "gás combustível");
var kb = N("gas"), lb = y(ib.projetoGas), mb = y(lb.abrigo), nb = y(lb.rede), ob = y(lb.memorial), pb = y(ib.fluido);
jb += "<p>Gás <b>GLP</b> em botijões P13, " + B(pb.pressao_kPa, 2, "kPa") + " manométrica na saída do regulador; tubo de <b>cobre classe " + F(ib.serie || "A", "gas") + "</b> embutido (parede e piso), dimensionado pela <b>ABNT NBR 15526</b> (Anexo B, GLP, perda ≤ 10 % da pressão). Situação: " + W(ib.status) + ".</p>";
jb += T(kb + ".1 Premissas e decisões");
jb += hb.tab("Premissas do gás", ["Item", "Valor adotado", "Origem", "Conferir"], x(lb.premissas).map(function (ub) { return R([P("<b>" + F(ub.item, "gas") + "</b>"), P(F(ub.valor, "gas")), P(F(ub.origem, "gas")), P(F(ub.conferir || "—", "gas"))]); }), { classe: "compacta", vazio: "Sem premissas registradas (<b>não verificado</b>)." });
jb += T(kb + ".2 Consumidor, vazão e local do abrigo");
jb += hb.tab("Consumidor e vazão", ["Aparelho", "Potência (kcal/h)", "Potência (kW)", "Vazão (m³/h a 20 °C, 1 atm)", "PCI do GLP (kcal/m³)"],
x(lb.consumidores).map(function (ub) { return R([P(F(ub.id + " — " + String(ub.aparelho || "").replace(/_/g, " "), "gas")), Q(z(ub.kcal_h, 0)), Q(z(ub.kW, 1)), Q(z(ob.vazao_m3_h, 3)), Q(z(ob.pci, 0))]); }), { classe: "compacta", vazio: "Sem consumidor (<b>não verificado</b>)." });
jb += "<p>O abrigo de 2 botijões P13 (um em uso, um reserva) fica <b>" + F(mb.parede || "—", "gas") + "</b>, no ponto (" + z(mb.x, 2) + " ; " + z(-Ua(mb.z), 2) + ") m do projeto, <b>fora da projeção da edificação</b>, ao ar livre, com área livre à frente para a troca e sem a fachada da rua à vista. Afastamento ao mais próximo (" + F(mb.afastDe || "—", "gas") + "): " + B(mb.afastamento_m, 2, "m") + ". Percurso da rede: " + B(nb.comprimento_m, 2, "m") + " até o cooktop; " + z(nb.cotovelos, 0) + " mudanças de direção (cotovelos 90°).</p>";
jb += T(kb + ".3 Dimensionamento trecho a trecho (NBR 15526)");
jb += hb.tab("Rede de gás — dimensionamento por trecho", ["Trecho", S("DN"), S("Di (mm)"), S("L (m)"), "Fórmula", S("v (m/s)"), S("Perda (kPa)"), S("P jus. (kPa)"), "Situação"],
x(ib.trechos).map(function (ub) { var vb = y(ub.gas); return R([P("<b>" + F(ub.id, "gas") + "</b>"), Q(F(ub.dn == null ? "—" : ub.dn, "gas")), Q(z(ub.di_mm, 1)), Q(z(ub.comprimento_m, 2)), P(F(vb.formula || "—", "gas")), Q(z(ub.velocidade_ms, 2)), Q(z(ub.perda_kPa, 4)), Q(z(ub.pressaoJusante_kPa, 3)), P(W(ub.status) + (ub.status === "pendente" && w(ub.pendencias).length ? "<br>" + ca(ub.pendencias) : ""))], X(ub.status)); }), { classe: "resumo", vazio: "Nenhum trecho calculado (<b>não verificado</b>)." });
jb += hb.tab("Rede de gás — passos do cálculo", ["Trecho", "Passos"], x(ib.trechos).map(function (ub) { return R([P("<b>" + F(ub.id, "gas") + "</b>"), P(aa(ub.passos, "gas trecho " + ub.id))], X(ub.status)); }), { classe: "compacta" });
jb += T(kb + ".4 Verificações do local e do traçado");
jb += hb.tab("Local do abrigo e traçado embutido", ["Verificação", "Situação", "Como foi conferido"], x(lb.verificacoes).map(function (ub) { return R([P(F(ub.nome, "gas")), P(W(ub.status)), P(F(ub.texto, "gas"))], X(ub.status)); }), { classe: "compacta", vazio: "Sem verificações de traçado (<b>não verificado</b>)." });
var qb = y(ob.estanqueidade);
jb += T(kb + ".5 Teste de estanqueidade (antes de pôr em uso)");
jb += "<p>" + (qb.etapa1 ? "<b>1ª etapa:</b> " + F(qb.etapa1.regra, "gas") + " → pressão de ensaio mínima de <b>" + B(qb.etapa1.pressao_kPa, 1, "kPa") + "</b>. " : "<b>1ª etapa:</b> <b>não verificado</b> (tabela de estanqueidade indisponível). ") +
(qb.etapa2 ? "<b>2ª etapa:</b> " + F(qb.etapa2.regra, "gas") + ". " : "") + "Fonte: " + F(qb.fonte || "NBR 15526 8.1", "gas") + ". O ensaio é executado e registrado na obra — este memorial não o substitui.</p>";
var rb = x(lb.itensOrcamento);
if (rb.length) { jb += T(kb + ".6 Itens para o orçamento (SINAPI)"); jb += Z(hb, "Itens do gás para o orçamento (SINAPI)", rb, "gas"); }
var sb = x(lb.pendencias);
if (sb.length) jb += U("<b>Pendências de fonte e de conferência do gás:</b><ul>" + sb.map(function (ub) { return "<li>" + F(ub.texto, "gas") + "</li>"; }).join("") + "</ul>", "alerta");
var tb = x(ib.avisos).filter(function (ub) { return ub.gravidade !== "info"; });
if (tb.length) jb += U("<b>Avisos do cálculo do gás:</b><ul>" + tb.map(function (ub) { return "<li>" + F(ub.texto, "gas") + "</li>"; }).join("") + "</ul>", "alerta");
return jb;
}
function Ua(gb) { return typeof gb === "number" && isFinite(gb) ? gb : 0; }
function Va(gb, hb, ib) {
if (!gb.clima) return V(hb, "o projeto não tem climatização dimensionada (sem resultado do painel Climatização).", "climatização");
var jb = a.ClimMemorial || (typeof require === "function" ? (function () { try { return require("./climmemorial.js"); } catch (lb) { return null; } })() : null);
if (!jb || !jb.corpo) return U("<b>Climatização não apresentada:</b> o módulo do memorial da climatização (js/climmemorial.js) não carregou. O resultado existe e <b>não foi verificado</b> neste documento.", "erro");
var kb = jb.corpo(gb.clima, gb.op, { prefixo: ib, tabela: hb.nTab });
if (!kb.ok) return U("<b>Climatização não apresentada:</b> " + C(kb.motivo || "resultado inválido") + ".", "erro");
hb.nTab = kb.tabelas;
kb.conferencias.forEach(function (lb) { hb.conferir(lb.id, lb.ok, lb.texto); });
kb.avisos.forEach(function (lb) { hb.aviso(lb); });
return "<p>Climatização dimensionada sobre os ambientes do modelo (carga térmica, solução, equipamento, rede frigorígena e dreno). Situação: " + W(kb.situacao === "ok" ? "ok" : (kb.situacao === "reprovado" ? "reprovado" : "pendente")) + ".</p>" + kb.html;
}
function Wa(gb) {
var hb = l(gb); if (!hb) return null;
var ib = /^(.*?)(?:\s*\|\s*Motivo:\s*(.*?))?(?:\s*\|\s*(?:Fonte|Norma)[^:]*:\s*(.*))?$/.exec(hb);
return { decisao: (ib && ib[1]) || hb, motivo: (ib && ib[2]) || "", fonte: (ib && ib[3]) || "" };
}
function Xa(gb, hb) {
var ib = x(gb.r.decisoesAutomaticas), jb = sa(gb);
if (!ib.length) return jb + "<p>Nenhuma decisão registrada nesta emissão: os aparelhos, as caixas e a ventilação estão como foram desenhados no modelo.</p>";
var kb = [], lb = [];
ib.forEach(function (nb) {
x(nb.decisoes).forEach(function (ob) {
var pb = Wa(ob.texto); if (!pb) return;
kb.push([nb.elemento, pb.decisao, pb.motivo || ob.motivo || "", pb.fonte || ob.fonte || ""]);
});
x(nb.pendencias).forEach(function (ob) {
var pb = l(ob.motivo || ob.chave); if (!pb) return;
lb.push(R([P(F(nb.elemento, "decisões")), P(F(fa(pb), "decisões"))], "linha-alerta"));
});
});
jb += "<p>Decisões de projeto que valem para a execução, com o motivo ou a norma quando há. O que ficou sem fonte está na tabela seguinte e <b>não foi adotado como valor</b>.</p>";
var mb = [0, 1, 2, 3].filter(function (nb) { return nb < 2 || kb.some(function (ob) { return ob[nb]; }); });
kb = kb.map(function (nb) { return R(mb.map(function (ob) { return P(F(nb[ob] || "—", "decisões")); })); });
jb += hb.tab("Decisões de projeto", mb.map(function (nb) { return ["Elemento", "Decisão", "Motivo", "Norma / fonte"][nb]; }), kb, { classe: "compacta", vazio: "Nenhuma decisão de projeto registrada." });
if (lb.length) jb += hb.tab("Itens em aberto das decisões de projeto", ["Elemento", "Em aberto"], lb, { classe: "compacta" });
return jb;
}
function Ya(gb, hb) {
var ib = gb.r, jb = ua(gb), kb = sa(gb), lb = ma(gb);
var mb = [], nb = { af: gb.af.status, es: gb.es.status, recalque: gb.rc && gb.rc.status, aq: gb.aq && gb.aq.status, ap: oa(gb.ap && gb.ap.status, gb.ch && gb.ch.status), incendio: gb.inc && gb.inc.status, tratamento: gb.tr && gb.tr.status, industrial: gb.ind && gb.ind.status };
pa(gb).forEach(function (qb) {
var rb = qb === "clima" ? (lb.ok ? "ok" : (lb.rep ? "reprovado" : "pendente")) : nb[qb];
mb.push(R([P('<a href="#sec-' + qb + '">' + C(na[qb].charAt(0).toUpperCase() + na[qb].slice(1)) + "</a>"), P(W(rb || "pendente"))], X(rb || "pendente")));
});
kb += "<p>Situação do cálculo nesta emissão: " + jb.txt + "</p>";
kb += hb.tab("Situação por sistema", ["Sistema", "Situação"], mb, { classe: "ficha" });
var ob = gb.verifs.filter(function (qb) { return qb.status === "reprovado"; }).length + (lb ? lb.rep : 0);
var pb = w(ib.pendencias).length + gb.verifs.filter(function (qb) { return qb.status === "pendente"; }).length + (lb ? lb.pen : 0);
if (jb.tipo === "emitido") kb += "<p>O projeto está <b>" + (a.HidStatusEmissao ? a.HidStatusEmissao.toLowerCase() : "emitido para execução") + "</b>: sem reprovação nos sistemas calculados. " + K(jb.n, "item depende", "itens dependem") + " de confirmação do responsável técnico, cada um com a premissa adotada (<a href=\"#sec-confirmacoes\">seção " + N("confirmacoes") + "</a>). Confirmado ou corrigido o item, a revisão seguinte registra a confirmação.</p>";
else if (jb.ok) kb += "<p>As verificações desta emissão atendem aos critérios indicados na seção " + N("normas") + ". Os itens não abrangidos estão listados na seção " + N("pendencias") + " e não fazem parte desta conclusão.</p>";
else kb += "<p>O projeto <b>não pode ser declarado conforme</b> nesta emissão: " + ([ob ? K(ob, "verificação não atende", "verificações não atendem") : "", pb ? K(pb, "item não verificado", "itens não verificados") : ""].filter(Boolean).join(" e ") || "a situação do cálculo está incompleta") +
' (<a href="#sec-pendencias">seção ' + N("pendencias") + "</a>). Corrigidos esses itens, o cálculo deve ser refeito e o memorial reemitido em nova revisão.</p>";
return kb;
}
function Za(gb, hb) { return '<span data-v="' + C(gb.id) + '">' + (hb + 1) + "</span>"; }
function _a(gb, hb) {
var ib = sa(gb), jb = gb.verifs;
if (!jb.length) return ib + V(hb, "o resultado não trouxe verificações.", "verificações");
var kb = { agua_fria: "água fria", esgoto: "esgoto", recalque: "recalque", programa: "programa", agua_quente: "água quente", pluvial: "pluvial", incendio: "incêndio", tratamento: "tratamento", ete: "ETE", eta: "ETA", industrial: "fluido industrial" };
var lb = jb.filter(function (nb) { return nb.status === "reprovado"; }).length, mb = jb.filter(function (nb) { return nb.status === "pendente"; }).length;
ib += "<p>" + K(jb.length, "verificação", "verificações") + ": " + (jb.length - lb - mb) + (jb.length - lb - mb === 1 ? " atende, " : " atendem, ") + lb + (lb === 1 ? " não atende e " : " não atendem e ") + K(mb, "pendente", "pendentes") + " (<b>não verificado</b>). η = valor ÷ limite, no sentido em que η ≤ 1 atende.</p>";
ib += hb.tab("Verificações com passos", ["Nº", "Sistema", "Alvo", "Verificação", S("Valor"), S("Limite"), S("η"), "Situação", "Passos", "Fonte"],
jb.map(function (nb, ob) {
var pb = nb.status === "pendente";
return R([P(Za(nb, ob)), P(kb[nb.sistema] || F(nb.sistema, "verificações")), P(F(nb.alvo, "verificações")), P(F(nb.nome, "verificações")),
Q(pb || !v(nb.valor) ? "não verificado" : A(nb.valor, 3) + p + F(nb.unidade || "", "verificações")), Q(v(nb.limite) ? A(nb.limite, 3) : "—"), Q(z(nb.eta, 2)),
P(nb.aConfirmar ? '<span class="pend">A CONFIRMAR</span>' : W(nb.status)), P(aa(nb.passos, "verificação " + nb.id)), P($(nb.fonte))], X(nb.status));
}), { classe: "resumo" });
return ib;
}
function $a(gb, hb) {
var ib = gb.r, jb = sa(gb);
var kb = /licenciad|exemplarLicenciado|conv[êe]nio Confea|comprar\/consultar a norma/i;
var lb = x(ib.avisos).filter(function (rb) { return !kb.test(String(rb.texto || "") + " " + String(rb.corrigir && rb.corrigir.texto || "")); }), mb = x(ib.pendencias);
var nb = { erro: 0, aviso: 1, info: 2 };
lb = lb.slice().sort(function (rb, sb) { return (nb[rb.gravidade] == null ? 3 : nb[rb.gravidade]) - (nb[sb.gravidade] == null ? 3 : nb[sb.gravidade]); });
jb += T(N("pendencias") + ".1 Avisos");
jb += lb.length ? hb.tab("Avisos do cálculo", ["Gravidade", "Sistema", "Aviso", "Elementos", "Como corrigir"],
lb.map(function (rb) {
return R([P(rb.gravidade === "erro" ? '<span class="falha">ERRO</span>' : (rb.gravidade === "aviso" ? '<span class="pend">AVISO</span>' : "INFO")), P(F(rb.sistema, "avisos")), P(F(rb.texto, "avisos")),
P(w(rb.elementos).map(function (sb) { return F(sb, "avisos"); }).join(", ") || "—"), P(rb.corrigir && rb.corrigir.texto ? F(rb.corrigir.texto, "avisos") : "—")], rb.gravidade === "erro" ? "linha-falha" : (rb.gravidade === "aviso" ? "linha-alerta" : ""));
}), { classe: "compacta" }) : "<p>O cálculo não emitiu avisos.</p>";
jb += T(N("pendencias") + ".2 Pendências: não verificado");
if (mb.length) {
jb += U("<b>Valores de norma que faltaram.</b> A verificação que depende de cada um deles <b>não foi feita</b> e não pode ser considerada atendida.", "alerta");
jb += hb.tab("Pendências por chave de tabela", ["Chave que falta", "Motivo", "Não verificado em"],
mb.map(function (rb) { return R([P("<code>não verificado: falta " + F(rb.chave, "pendências") + "</code>"), P(F(rb.motivo, "pendências")), P(w(rb.usadoEm).map(function (sb) { return F(sb, "pendências"); }).join("<br>") || "—")], "linha-alerta"); }), { classe: "compacta" });
} else jb += "<p>Nenhuma chave de tabela de norma ficou pendente.</p>";
var ob = gb.verifs.filter(function (rb) { return rb.status === "pendente"; });
if (ob.length) jb += hb.tab("Verificações pendentes", ["Nº", "Alvo", "Verificação", "Fonte"], ob.map(function (rb) { return R([P(Za(rb, gb.verifs.indexOf(rb))), P(F(rb.alvo, "pendências")), P(F(rb.nome, "pendências") + " — <b>não verificado</b>"), P($(rb.fonte))], "linha-alerta"); }), { classe: "compacta" });
var pb = x(ib.pecasSemCalculo);
if (pb.length) {
jb += U("<b>Peças que não entram no cálculo (só desenho).</b> A família do escritório não foi reconhecida nem mapeada para um tipo do motor: o cálculo <b>não a considerou</b> (ponto de utilização, perda ou desconector). O restante das verificações segue valendo.", "alerta");
jb += hb.tab("Peças sem cálculo", ["Peça", "Família", "Motivo", "Como resolver"], pb.map(function (rb) {
hb.naoAbrangido("peça sem cálculo (só desenho): " + rb.nome + " (" + rb.id + ")");
return R([P(F(rb.id, "pendências")), P(F(rb.nome, "pendências")), P(F(rb.motivo, "pendências")), P(rb.equivalente ? "mapear ou trocar por " + F(rb.equivalente.nome, "pendências") : "mapear para um tipo do motor")], "linha-alerta");
}), { classe: "compacta" });
}
var qb = x(gb.af.trechos).concat(x(gb.es.trechos)).concat(gb.aq ? x(gb.aq.trechos) : []).concat(gb.ap ? x(gb.ap.trechos) : []).filter(function (rb) { return rb.status === "pendente"; });
if (qb.length) jb += hb.tab("Trechos com cálculo pendente", ["Trecho", "O que falta"], qb.map(function (rb) { return R([P("<b>" + F(rb.aresta || rb.id, "pendências") + "</b>"), P(ca(rb.pendencias) || "não verificado")], "linha-alerta"); }), { classe: "compacta" });
jb += T(N("pendencias") + ".3 Itens não abrangidos nesta emissão");
jb += "@@NAO_ABRANGIDOS@@";
jb += "@@CONFERENCIAS@@";
if (w(ib.ops).length) jb += "<p>O cálculo propõe alterar o DN de " + K(w(ib.ops).length, "trecho", "trechos") + " no modelo (operação desfazível): " + w(ib.ops).map(function (rb) { return F(rb.id, "ops") + " → DN " + z(rb.dn, 0); }).join("; ") + ".</p>";
return jb;
}
function ab(gb, hb) {
var ib = ya(x(gb.r.normas)), jb = L(ib.map(function (nb) { return [nb.norma, nb.edicao ? "ed. " + nb.edicao : "", nb.doc].filter(Boolean).join(" — "); }));
var kb = sa(gb) + "<p>Documentos de origem dos valores de norma (vindos do resultado do cálculo):</p>";
kb += jb.length ? '<ul class="refs">' + jb.map(function (nb) { return "<li>" + F(nb, "referências") + "</li>"; }).join("") + "</ul>" : "<p>Nenhum documento de origem informado pelo resultado (<b>não verificado</b>: fonte das tabelas).</p>";
var lb = String(gb.af.formulaPerda || ""), mb = { darcy: /darcy/.test(lb), fwh: /fwh/.test(lb), hw: /hw/.test(lb) };
kb += "<p>Métodos físicos utilizados (sem valor de norma embutido):</p><ul class=\"refs\">" +
(mb.darcy ? "<li>Equação de Darcy-Weisbach com fator de atrito de Colebrook-White (perda distribuída).</li>" : "") +
(mb.fwh ? "<li>Equação de Fair-Whipple-Hsiao (tubo liso), com os coeficientes da fonte da tabela (perda distribuída).</li>" : "") +
(mb.hw ? "<li>Equação de Hazen-Williams (perda distribuída).</li>" : "") +
(!mb.darcy && !mb.fwh && !mb.hw ? "<li>Perda distribuída: <b>não verificado</b> (fórmula não informada pelo resultado).</li>" : "") +
"<li>Propriedades da água por temperatura" + (y(gb.af.fluido).fonte ? ": " + F(gb.af.fluido.fonte, "referências") + "." : ".") + "</li></ul>";
return kb;
}
function bb(gb, hb) {
if (hb && hb.cargo) return String(hb.cargo);
var ib = (hb && hb.nome) || gb.ob.contratante || gb.ob.proprietario || "";
return ib && ib === (gb.ob.proprietario || gb.ob.cliente) ? "Proprietário" : "";
}
function cb(gb, hb) {
var ib = gb.rp, jb = y(gb.op.contratanteAssinatura), kb = ua(gb);
var lb = sa(gb) + "<p>O responsável técnico declara que o cálculo acima segue os métodos e as fontes indicadas. Situação do cálculo nesta emissão: " + kb.txt + (kb.tipo === "emitido" ? " Os itens a confirmar (seção " + N("confirmacoes") + ") seguem com a premissa registrada e serão conferidos antes da execução; os itens não abrangidos (seção " + N("pendencias") + ") não estão cobertos por esta declaração." : " Os itens não verificados e não abrangidos (seção " + N("pendencias") + ") não estão cobertos por esta declaração.") + "</p>";
lb += '<div class="assin-grade">' +
'<div class="assin"><div class="assin-linha"></div><div><b>' + G(ib.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b></div><div>" + G(ib.titulo, "TÍTULO") + " — " + C(n(ib)) + "</div><div>" + G(ib.empresa, "EMPRESA") + (ib.cnpj ? " — CNPJ " + C(ib.cnpj) : "") + '</div><div class="assin-tit">Responsável técnico</div></div>' +
'<div class="assin"><div class="assin-linha"></div><div><b>' + G(jb.nome || gb.ob.contratante || gb.ob.proprietario, "NOME DO CONTRATANTE") + "</b></div>" + (bb(gb, jb) ? "<div>" + C(bb(gb, jb)) + "</div>" : "") + (jb.empresa ? "<div>" + C(jb.empresa) + "</div>" : "") + '<div class="assin-tit">Contratante</div></div></div>';
lb += '<p class="local">' + (gb.op.local ? C(gb.op.local) + ", " : "") + C(gb.data) + ".</p>";
return lb;
}
function db(gb) {
var hb = gb.rp, ib = u.azul;
var jb = gb.obraNome + " — Instalações hidrossanitárias" + (gb.clima ? " e climatização" : "") + (gb.fixture ? " — TABELAS DE TESTE" : ""), kb = "Memorial de cálculo " + (gb.num ? gb.num + " " : "") + gb.rev;
var lb = [hb.empresa || "RA Engenharia", hb.nome ? "Resp. técnico: " + (hb.abrev ? hb.abrev + " " : "") + hb.nome + (hb.crea ? " — " + n(hb) : "") : ""].filter(Boolean).join(" · ");
var mb = "font: 7.3pt 'Segoe UI', Helvetica, Arial, sans-serif; color: #5b6774;";
return "@page { size: A4; margin: 20mm 12mm 17mm 16mm;" +
" @top-left { content: " + I(jb) + "; " + mb + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + u.areia + "; }" +
" @top-right { content: " + I(kb) + "; " + mb + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + u.areia + "; }" +
" @bottom-left { content: " + I(lb) + "; " + mb + " vertical-align: top; padding-top: 3mm; }" +
" @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); " + mb + " vertical-align: top; padding-top: 3mm; } }" +
"@page :first { @top-left { content: none; border: none; } @top-right { content: none; border: none; } @bottom-left { content: none; } @bottom-right { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }" +
"body { font: 9.2pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; background: #ffffff; margin: 0; }" +
"@media screen { body { max-width: 190mm; margin: 10mm auto; padding: 0 8mm; } .sec, .sumario { border-top: 1px dashed #c9d2dc; margin-top: 10mm; padding-top: 6mm; } }" +
"h1 { font-size: 20pt; font-weight: 600; margin: 2mm 0; color: " + ib + "; }" +
"h2 { font-size: 13.5pt; font-weight: 600; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid " + ib + "; color: #1d2733; break-after: avoid; }" +
"h2 .num { color: " + ib + "; margin-right: 3mm; } h2 .de { float: right; font-size: 7.2pt; font-weight: 400; color: #8a95a3; margin-top: 2.6mm; }" +
"h3 { font-size: 10.6pt; font-weight: 600; margin: 5mm 0 2mm; color: " + ib + "; break-after: avoid; }" +
"p { margin: 0 0 2.2mm; text-align: justify; } ul, ol { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.8mm; } code { font-size: 8pt; }" +
".sec { break-before: page; } .sec.curta { break-before: auto; margin-top: 6mm; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 7.9pt; line-height: 1.3; font-variant-numeric: tabular-nums; }" +
"table.t caption { caption-side: top; text-align: left; font-size: 8.1pt; padding-bottom: 1.2mm; }" +
"table.t th { background: #e6edf3; color: " + ib + "; font-weight: 600; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1mm 1.3mm; vertical-align: bottom; }" +
"table.t td { border: 0.5pt solid #ccd5de; padding: 0.85mm 1.3mm; vertical-align: top; overflow-wrap: break-word; }" +
"table.t tbody tr:nth-child(even) td { background: #f6f8fa; } table.t tr.tot td { background: #eef3f8; border-top: 0.9pt solid #8a97a6; }" +
"table.t tr.linha-falha td { background: #fbefed; } table.t tr.linha-alerta td { background: #fbf6ea; }" +
"table.t th.n, table.t td.n { text-align: right; white-space: nowrap; }" +
"table.compacta { font-size: 7.3pt; } table.compacta td { padding: 0.6mm 1.1mm; } table.resumo { font-size: 6.6pt; } table.resumo th, table.resumo td { padding: 0.6mm 0.8mm; }" +
"table.ficha td:first-child { width: 42%; color: #3a4654; } table.normas { table-layout: fixed; }" +
"table.catalogo td.ico { width: 19mm; padding: 0.6mm; text-align: center; vertical-align: middle; background: #fff !important; } img.peca-ico { width: 17mm; height: 17mm; object-fit: contain; display: block; margin: 0 auto; } img.peca-ico.mini { width: 7mm; height: 7mm; display: inline-block; vertical-align: middle; margin: 0 1mm 0 0; } span.peca-ico.vazio { display: inline-block; width: 17mm; font-size: 6pt; color: #9aa4af; } table.catalogo td { vertical-align: middle; } small.peca { color: #4a5664; }" +
"table.curta { break-inside: avoid; } thead { display: table-header-group; } tr { break-inside: avoid; } caption { break-after: avoid; }" +
".nota { font-size: 7.6pt; color: #4a5664; } p.nota { margin-top: -2mm; }" +
".ok { color: " + u.verde + "; font-weight: 700; } .falha { color: " + u.falha + "; font-weight: 700; } .pend { color: #9a5b12; font-weight: 700; } .neutro { color: #555; font-weight: 700; } .ph { color: #b3261e; font-weight: 600; } .alerta-tx { color: #9a5b12; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid " + ib + "; background: #f3f6f9; padding: 2.2mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; }" +
".caixa.alerta { border-left-color: " + u.alerta + "; background: #fbf6ea; } .caixa.neutra { border-left-color: " + u.areia + "; background: #f7f4ee; } .caixa.erro { border-left-color: " + u.falha + "; background: #fbf1ef; } .caixa ul { margin: 1.5mm 0 0; }" +
"a { color: " + ib + "; text-decoration: none; } ul.refs li { margin-bottom: 1.6mm; } ol.regras li { margin-bottom: 1.4mm; text-align: justify; }" +
".capa { height: 258mm; display: flex; flex-direction: column; break-after: page; }" +
".capa-logos { display: flex; justify-content: space-between; align-items: flex-end; gap: 6mm; } .logo-box { flex: 1; text-align: center; }" +
".logo-box .logo { max-height: 24mm; max-width: 56mm; } .logo-txt { font-size: 13pt; font-weight: 600; color: " + ib + "; padding: 4mm 0; } .logo-ph { height: 20mm; display: flex; align-items: center; justify-content: center; border: 0.6pt dashed #c9b9a0; font-size: 10pt; }" +
".logo-rot { font-size: 6.8pt; letter-spacing: 0.12em; text-transform: uppercase; color: #8a7a62; margin-top: 1.2mm; }" +
".capa-faixa { display: flex; height: 1.3mm; margin: 5mm 0 7mm; } .capa-faixa span { display: block; height: 100%; } .capa-faixa .f1 { flex: 6; background: " + ib + "; } .capa-faixa .f2 { flex: 2; background: " + u.areia + "; } .capa-faixa .f3 { flex: 1; background: " + u.verde + "; }" +
".capa-tit .sobre { font-size: 8.5pt; letter-spacing: 0.2em; color: " + u.marrom + "; font-weight: 600; } .capa-tit .sub { color: #4a5664; font-size: 9.6pt; }" +
".capa-sit { margin-top: 3mm; border: 1.2pt solid " + u.falha + "; color: " + u.falha + "; font-weight: 700; font-size: 9pt; text-align: center; padding: 2mm; letter-spacing: 0.04em; }" +
".capa-sit2 { margin-top: 3mm; font-size: 8.4pt; text-align: center; color: #4a5664; } .capa-vazio { flex: 1; }" +
".capa-ficha, .capa-rev { width: 100%; border-collapse: collapse; font-size: 8.1pt; margin-top: 1.5mm; } .capa-ficha td { border-bottom: 0.5pt solid #ccd5de; padding: 1.1mm 1.5mm; vertical-align: top; } .capa-ficha td:first-child { width: 26%; color: #5b6774; }" +
".capa-rev caption { text-align: left; font-weight: 600; color: " + ib + "; font-size: 8.2pt; padding: 2mm 0 1mm; } .capa-rev th { background: #e6edf3; border: 0.5pt solid #b8c4d0; padding: 1mm 1.5mm; text-align: left; font-weight: 600; } .capa-rev td { border: 0.5pt solid #ccd5de; padding: 1.1mm 1.5mm; }" +
".capa-ficha td.sit-falha { background: #fbefed; color: #a3352b; }" +
".sumario { break-after: page; } ol.sum { list-style: none; padding: 0; margin: 3mm 0 6mm; font-size: 10.4pt; }" +
"ol.sum li { padding: 1.6mm 0; border-bottom: 0.5pt solid #e1e7ed; } ol.sum .sn { display: inline-block; width: 9mm; color: " + ib + "; font-weight: 600; } ol.sum a { color: #1d2733; }" +
".assin-grade { display: flex; justify-content: space-between; gap: 6mm; margin: 26mm 0 6mm; break-inside: avoid; } .assin { flex: 1; text-align: center; font-size: 8.2pt; }" +
".assin-linha { border-top: 0.7pt solid #1d2733; margin-bottom: 2mm; } .assin div { margin-bottom: 0.6mm; } .assin-tit { margin-top: 1.5mm; font-size: 7pt; letter-spacing: 0.14em; text-transform: uppercase; color: " + u.marrom + "; }" +
"p.local { margin-top: 10mm; text-align: center; }";
}
function eb(gb, hb) {
hb = hb || {};
r.indefinidos = [];
if (!gb || typeof gb !== "object" || !gb.sistemas) return { ok: false, motivo: "Sem resultado de cálculo para gerar o memorial.", html: "", titulo: "", secoes: [], tabelas: 0, avisos: [], conferencias: [], naoAbrangidos: [] };
var ib = f(), jb = ib ? ib.trocador(ib.mapaIds(gb, y(hb).nomesAmbientes)) : function (xb) { return xb; };
if (ib) gb = ib.preparar(gb);
var kb = da(gb, hb), lb = new O();
var mb = { objeto: xa, normas: za, premissas: Ca, confirmacoes: Ba, programa: Da, af: Ea, es: Ia, recalque: Ja, aq: Ka, ap: La, incendio: Oa, tratamento: Ra, industrial: Sa, gas: Ta, clima: Va, materiais: Ha, verificacoes: _a, decisoes: Xa, pendencias: $a, conclusao: Ya, referencias: ab, termo: cb };
var nb = M.map(function (xb, yb) {
var zb = yb + 1, Ab;
try { Ab = mb[xb.id](kb, lb, zb); }
catch (Bb) { lb.aviso("Seção " + zb + " (" + xb.titulo + ") gerada com erro: " + (Bb && Bb.message)); Ab = U("<b>Esta seção não pôde ser gerada:</b> " + C(Bb && Bb.message) + ".", "erro"); }
return '<section class="sec' + (qa(kb, xb.id) ? " curta" : "") + '" id="sec-' + xb.id + '"><h2><span class="num">' + zb + "</span>" + C(xb.titulo) + '<span class="de">seção ' + zb + " de " + M.length + " · " + C(kb.rev) + "</span></h2>" + Ab + "</section>";
}).join("");
var ob = x(kb.af.trechos), pb = x(kb.es.trechos);
lb.conferir("trechos-af", ob.every(function (xb) { return nb.indexOf("<b>" + C(xb.aresta || xb.id) + "</b>") >= 0; }), "todos os " + ob.length + " trechos de água fria do resultado aparecem no memorial");
var qb = kb.aq ? x(kb.aq.trechos) : [], rb = kb.ap ? x(kb.ap.trechos) : [];
if (kb.aq) lb.conferir("trechos-aq", qb.every(function (xb) { return nb.indexOf("<b>" + C(xb.aresta || xb.id) + "</b>") >= 0; }), "todos os " + qb.length + " trechos de água quente do resultado aparecem no memorial");
if (kb.ind) lb.conferir("trechos-industrial", x(kb.ind.trechos).every(function (xb) { return nb.indexOf("<b>" + C(xb.id) + "</b>") >= 0; }), "todos os " + x(kb.ind.trechos).length + " trechos da rede industrial do resultado aparecem no memorial");
if (kb.gas) lb.conferir("trechos-gas", x(kb.gas.trechos).every(function (xb) { return nb.indexOf("<b>" + C(xb.id) + "</b>") >= 0; }), "todos os " + x(kb.gas.trechos).length + " trechos da rede de gás do resultado aparecem no memorial");
if (kb.tr) lb.conferir("unidades-tratamento", x(kb.tr.unidades).every(function (xb) { return nb.indexOf("<b>" + C(xb.id) + "</b>") >= 0; }), "todas as " + x(kb.tr.unidades).length + " unidades do tratamento aparecem no memorial");
if (kb.inc) lb.conferir("trechos-incendio", x(y(kb.inc.hidrantes).trechos).every(function (xb) { return nb.indexOf("<b>" + C(xb.id) + "</b>") >= 0; }), "todos os trechos da rede de incêndio do resultado aparecem no memorial");
if (kb.ap) lb.conferir("trechos-ap", rb.every(function (xb) { return nb.indexOf("<b>" + C(xb.aresta || xb.id) + "</b>") >= 0; }), "todos os " + rb.length + " condutores de pluvial do resultado aparecem no memorial");
lb.conferir("trechos-es", pb.every(function (xb) { return nb.indexOf(C(xb.aresta || xb.id)) >= 0 || nb.indexOf(C(g(xb.aresta || xb.id))) >= 0; }), "todos os " + pb.length + " trechos de esgoto do resultado aparecem no memorial");
lb.conferir("verificacoes", kb.verifs.every(function (xb) { return nb.indexOf(C(xb.id)) >= 0; }), "todas as " + kb.verifs.length + " verificações do resultado aparecem no memorial");
lb.conferir("pendencias", x(gb.pendencias).every(function (xb) { return nb.indexOf(C(xb.chave)) >= 0 || nb.indexOf(C(g(xb.chave))) >= 0; }), "toda pendência de norma do resultado aparece como 'não verificado'");
lb.conferir("fixture", !kb.fixture || nb.indexOf("NÃO É NORMA") >= 0, "resultado calculado com tabelas de teste leva o selo de aviso na capa e nas seções");
lb.conferir("textos", r.indefinidos.length === 0, "textos dos motores sem valor indefinido" + (r.indefinidos.length ? ": " + r.indefinidos.length + " ocorrência(s)" : ""));
r.indefinidos.forEach(function (xb) { lb.aviso("Texto do motor com valor indefinido — " + xb); });
var sb = '<ul class="conf">' + lb.conf.map(function (xb) { return "<li>" + (xb.ok ? '<span class="ok">verdadeira</span>' : '<span class="falha">FALSA</span>') + " — " + C(xb.texto) + "</li>"; }).join("") + "</ul>";
var tb = lb.avisos.slice();
sb += tb.length ? U("<b>Divergências encontradas:</b><ul>" + tb.map(function (xb) { return "<li>" + C(xb) + "</li>"; }).join("") + "</ul>", "erro") : U("Todas as conferências internas passaram.");
nb = nb.replace("@@CONFERENCIAS@@", tb.length ? T(N("pendencias") + ".4 Conferências internas do memorial") + sb : "");
nb = nb.replace("@@NAO_ABRANGIDOS@@", lb.naoAbr.length ? "<ul>" + lb.naoAbr.map(function (xb) { return "<li>" + C(xb) + "</li>"; }).join("") + "</ul>" : "<p>Nenhum.</p>");
var ub = "Memorial de cálculo — Instalações hidrossanitárias" + (kb.clima ? " e climatização" : "") + " — " + kb.obraNome;
function vb(xb) { return xb.replace(/(<style[\s\S]*?<\/style>)|>([^<]+)</g, function (yb, zb, Ab) { return zb ? zb : ">" + g(jb(Ab)) + "<"; }); }
var wb = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — HidMemorial"><title>' + C(ub) + "</title><style>" + db(kb) + "</style></head><body>" +
va(kb) + wa(kb, lb) + nb + "</body></html>";
wb = vb(ib ? ib.plural(wb) : wb);
return {
ok: true, html: wb, titulo: ub,
secoes: [{ id: "capa", numero: null, titulo: "Capa" }].concat(M.map(function (xb, yb) { return { id: xb.id, numero: yb + 1, titulo: xb.titulo }; })),
tabelas: lb.nTab, avisos: tb, conferencias: lb.conf.slice(), naoAbrangidos: lb.naoAbr.slice(), materiais: { linhas: lb.nMateriais || 0, semIcone: lb.semIcone || 0 }
};
}
var fb = { rotuloTema: ka, textoPendencia: i, chaveHumana: fa, itensConfirmar: la, gerar: eb, SECOES: M, CORES: u, limpaFonte: g, decisaoCliente: l, creaTxt: n, enderecoTxt: o };
a.HidMemorial = fb;
if (typeof module !== "undefined" && module.exports) module.exports = fb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
