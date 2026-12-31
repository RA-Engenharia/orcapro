/*RA:d51c100bd468fc19db6fb66069b134b6:111ffb63ff6b8b0507e9d5edcc05d52a*/
(function (a) {
"use strict";
var b = a.Cplpro, c = a.CplproRegras, d = a.CplproFluxo, e = a.CplproDocs, f = a.Importador;
if (typeof require === "function" && typeof module !== "undefined") {
if (!c) c = require("./cplproregras.js");
if (!b) b = require("./cplpro.js");
if (!d) d = require("./cplprofluxo.js");
if (!a.CplproOrgao) { try { a.CplproOrgao = require("./cplproorgao.js"); } catch (ba) {} }
if (!e) { try { e = require("./cplprodocs.js"); } catch (ba) { e = null; } }
if (!f) { try { f = require("./importador.js"); } catch (ba) { f = null; } }
}
function g(ba) { return Object.prototype.toString.call(ba) === "[object Array]" ? ba : []; }
function h(ba) { return ba === null || ba === undefined || (typeof ba === "string" && ba.replace(/\s/g, "") === "") || (Object.prototype.toString.call(ba) === "[object Array]" && ba.length === 0); }
function i(ba) { return ba === undefined ? undefined : JSON.parse(JSON.stringify(ba)); }
function j(ba) { return ba === null || ba === undefined || (typeof ba === "string" && ba.replace(/\s/g, "") === ""); }
function k(ba, ca) { return JSON.stringify(ba === undefined ? null : ba) === JSON.stringify(ca === undefined ? null : ca); }
function l(ba) { return String(ba === null || ba === undefined ? "" : ba).replace(/^\s+|\s+$/g, ""); }
function m(ba) {
return String(ba === null || ba === undefined ? "" : ba).toLowerCase()
.replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i").replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c")
.replace(/\s+/g, " ").replace(/^ | $/g, "");
}
function n(ba, ca) {
var da = Number(ba).toFixed(ca), ea = da.split("."), fa = ea[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return fa + (ea[1] ? "," + ea[1] : "");
}
function o(ba) {
if (typeof ba === "number" && isFinite(ba)) return ba;
if (ba && typeof ba === "object" && ba.result !== undefined) return o(ba.result);
var ca = l(ba).replace(/%$/, "").replace(/\s/g, "");
if (!ca) return null;
if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(ca)) ca = ca.replace(/\./g, "").replace(",", ".");
else ca = ca.replace(",", ".");
var da = Number(ca);
return isFinite(da) ? da : null;
}
function p(ba) {
if (ba === null || ba === undefined) return "";
if (typeof ba === "object") {
if (ba.richText) return ba.richText.map(function (ca) { return ca.text; }).join("");
if (ba.result !== undefined) return p(ba.result);
if (ba.text !== undefined) return String(ba.text);
return "";
}
return String(ba);
}
function q(ba) {
var ca = l(ba);
if (ca.length < 4 || ca.length > 90) return null;
if (ca !== ca.toUpperCase() || !/[A-ZÀ-Ý]{3}/.test(ca) || /[.;:]$/.test(ca)) return null;
return l(ca.replace(/^\d+(?:\.\d+)*[.)]?\s+/, ""));
}
var r = [
["identificacao", "identificacao"], ["objeto", "objeto"], ["justificativa", "justificativa"], ["solucao", "solucao"],
["requisitos", "requisitos"], ["especificac", "especificacoes"], ["medicao", "medicaoRecebimento"], ["recebimento", "medicaoRecebimento"], ["prazo", "prazo"]
];
function s(ba) {
for (var ca = 0; ca < r.length; ca++) if (ba.indexOf(r[ca][0]) >= 0) return r[ca][1];
return null;
}
function t(ba) {
var ca = String(ba === null || ba === undefined ? "" : ba).split(/\r?\n/).map(l).filter(function (la) { return la !== ""; });
var da = {}, ea = null, fa = [];
ca.forEach(function (la) {
var ma = q(la);
if (ma) { var na = s(m(ma)); ea = na && !da[na] ? (da[na] = []) : null; return; }
fa.push(la);
if (ea) ea.push(la);
});
function ga(la) { return da[la] && da[la].length ? da[la].join("\n") : null; }
var ha = fa.join("\n"), ia;
var ja = { objeto: ga("objeto"), justificativa: ga("justificativa"), solucao: ga("solucao"), requisitos: ga("requisitos"),
especificacoes: ga("especificacoes"), prazo: ga("prazo"), identificacao: ga("identificacao"), medicao: null, recebimento: null,
secretaria: null, municipio: null, uf: null, secoesAchadas: Object.keys(da) };
g(da.medicaoRecebimento).forEach(function (la) {
var ma = /^medi[cç][aã]o\s*:\s*(.+)$/i.exec(la), na = /^recebimento\s*:\s*(.+)$/i.exec(la);
if (ma) ja.medicao = ma[1]; else if (na) ja.recebimento = na[1];
});
if (ja.medicao === null && ja.recebimento === null && da.medicaoRecebimento) ja.medicao = da.medicaoRecebimento.join("\n");
ia = /Secretaria requisitante\s*:\s*([^(.\n]+)/i.exec(ha);
if (ia) ja.secretaria = l(ia[1]);
else {
ia = /Secretaria\s+(?:Municipal\s+)?d[aeo]s?\s+[A-Za-zÀ-ú]+(?:\s+(?:e\s+|de\s+)?[A-ZÀ-Ú][A-Za-zÀ-ú]+)*/.exec(ha);
if (ia) ja.secretaria = l(ia[0]);
}
ia = /Munic[íi]pio(?:\s+de|\s*:)\s+([A-ZÀ-Ú][A-Za-zÀ-ú ]+?)\s*\/\s*([A-Z]{2})\b/.exec(ha);
if (ia) { ja.municipio = l(ia[1]); ja.uf = ia[2]; }
ja.nomeObra = null; ja.endereco = null; ja.areaConstruida = null; ja.areaTerreno = null; ja.prazoMeses = null;
ja.recProvisorioDias = null; ja.recDefinitivoDias = null; ja.responsavelTecnico = null;
ia = /^Obra\s*:\s*(.+)$/im.exec(ha);
if (ia) ja.nomeObra = u(ia[1]);
ia = /[Tt]erreno\s+de\s+([\d.]+(?:,\d+)?)\s*m[²2]/.exec(ha);
if (ia) ja.areaTerreno = o(ia[1]);
ia = /[ÁA]rea\s+a\s+construir\s*:\s*([\d.]+(?:,\d+)?)\s*m[²2]/i.exec(ha) || /([\d.]+(?:,\d+)?)\s*m[²2]\s+de\s+[áa]rea\s+constru[íi]da/i.exec(ha);
if (ia) ja.areaConstruida = o(ia[1]);
ia = /\bna\s+((?:Rua|Avenida|Av\.|Travessa|Alameda|Estrada|Rodovia|Pra[çc]a|Via)\s[^()\n]*?)\s*(?:\(|\.\s|\.$|$)/m.exec(ha);
if (ia) ja.endereco = l(ia[1]);
ia = /Prazo\s+de\s+execu[çc][ãa]o\s*:\s*(\d+)/i.exec(ha);
if (ia) ja.prazoMeses = Number(ia[1]);
var ka = (ja.recebimento || ja.medicao || "");
ia = /provis[óo]rio[^.;]*?(\d+)\s*dias/i.exec(ka); if (ia) ja.recProvisorioDias = Number(ia[1]);
ia = /definitivo[^.;]*?(\d+)\s*dias/i.exec(ka); if (ia) ja.recDefinitivoDias = Number(ia[1]);
ia = /Respons[áa]vel\s+t[ée]cnico[^:\n]*:\s*([^.\n(]+)/i.exec(ha);
if (ia) ja.responsavelTecnico = l(ia[1]);
ja.frases = v(ha);
ja.emailImpugnacao = null;
g(ja.frases).forEach(function (la) { var ma = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}/.exec(la); if (!ja.emailImpugnacao && ma && /impugna|esclarecimento/i.test(la)) ja.emailImpugnacao = ma[0]; });
return ja;
}
function u(ba) { return l(String(ba).replace(/\s*[—–-]\s*(?:exemplo|fict[íi]cio)\s*$/i, "").replace(/\s*\((?:fict[íi]cio|exemplo)\)\s*$/i, "")); }
function v(ba) { return String(ba || "").split(/\n+|\.\s+/).map(l).filter(function (ca) { return ca.length > 20; }); }
function w(ba, ca, da) { return g(ba).filter(function (ea) { return ca.test(ea); }).slice(0, da || 2); }
function x(ba) { return /[.!?]$/.test(ba) ? ba : ba + "."; }
function y(ba) {
var ca = g(ba), da, ea, fa;
for (da = 0; da < ca.length && da < 15; da++) {
fa = g(ca[da]).map(p).join(" ");
var ga = /base\s+de\s+pre[çc]os?\s*:?\s*(SINAPI|SICRO|SIURB|SETOP|SUDECAP|ORSE|CPOS|SEINFRA|AGETOP|SCO)\b[^,;.\n]*/i.exec(fa);
if (!ga) continue;
var ha = /\b(?:SINAPI|SICRO|SIURB|SETOP|SUDECAP|ORSE|CPOS|SEINFRA|AGETOP|SCO)[\s\-\/]+([A-Z]{2})\b/.exec(fa.replace(/\bde\b/gi, "").replace(/\s+/g, " "));
var ia = /(\d{2})\s*\/\s*(\d{4})/.exec(fa);
var ja = /n[ãa]o\s+desoner|\bonerad/i.test(fa) ? "onerado" : (/desoner/i.test(fa) ? "desonerado" : "");
return { base: ga[1].toUpperCase(), uf: ha ? ha[1] : null, competencia: ia ? ia[2] + "-" + ia[1] : null, regime: ja, linha: da + 1, texto: l(fa) };
}
return null;
}
function z(ba) {
var ca = String(ba || ""), da = { numero: null, profissional: null, registro: null, contratante: null, placeholder: false };
function ea(ha) { var ia = ha.exec(ca); return ia ? l(ia[1]) : null; }
var fa = ea(/N[º°o]\s*da\s*(?:ART|RRT|TRT)\s*\n?\s*([^\n]+)/i);
if (fa) { if (/[\[\]]|exemplo|sem n[úu]mero/i.test(fa) || fa.replace(/\D/g, "").length < 5) da.placeholder = true; else da.numero = fa; }
da.profissional = ea(/Profissional\s*\n\s*([^\n]+)/i);
var ga = ea(/Registro\s+profissional\s*\n\s*([^\n]+)/i);
da.registro = ga && !/[\[\]]|exemplo|n[ãa]o existe/i.test(ga) ? ga : null;
da.contratante = ea(/Contratante\s*\n\s*([^\n]+)/i);
return da;
}
function A(ba) {
if (!ba || !g(ba.itens).length) return { erro: "A leitura do PDF não achou itens de planilha." };
var ca = g(ba.etapas), da = [], ea = {}, fa = [];
function ga(ia) {
var ja = l(ia.etapa || "");
if (!ja) {
var ka = l(ia.item), la = null;
ca.forEach(function (ma) { var na = l(ma.item); if (na && (ka === na || ka.indexOf(na + ".") === 0) && (!la || na.length > l(la.item).length)) la = ma; });
ja = la ? l(la.titulo) : "Itens da planilha";
}
if (!ea[ja]) { ea[ja] = { nome: ja, itens: [] }; da.push(ea[ja]); }
return ea[ja];
}
g(ba.itens).forEach(function (ia) {
var ja = ga(ia), ka = (ia.precoUnit === null || ia.precoUnit === undefined) ? null : ia.precoUnit;
var la = { numero: ia.item || null, codigo: l(ia.codigo), fonte: ia.fonte || null, descricao: ia.descricao, unidade: ia.unidade, quantidade: ia.quantidade, custoUnitario: ka };
ja.itens.push(la);
fa.push({ numero: la.numero, codigo: la.codigo, descricao: ia.descricao, unidade: ia.unidade, quantidade: ia.quantidade, custoUnitario: ka, etapa: ja.nome,
etapaIdx: da.indexOf(ja), linha: ia.linha || null, pagina: ia.pagina || null });
});
var ha = ba.conferencia || {};
return { etapas: da, itens: fa, confianca: ha.ok === true ? "alta" : "baixa", avisos: [], resumo: null, deOnde: "pdf",
leituraPdf: { nota: typeof ha.nota === "number" ? ha.nota : null, ok: ha.ok === true, motivos: g(ha.motivos).slice(), totalImpresso: ba.totalImpresso === undefined ? null : ba.totalImpresso } };
}
function B(ba) {
if (!f) return { erro: "O importador de planilha não está carregado." };
var ca = f.analisar(ba);
if (!ca || ca.erro || !g(ca.etapas).length) return { erro: "Não reconheci uma planilha de orçamento neste arquivo (sem cabeçalho de itens)." };
var da = g(ba), ea = 0, fa = [];
function ga(ha) {
var ia = m(ha.descricao).substring(0, 40), ja = l(ha.codigo), ka = l(ha.numero);
for (var la = ea; la < da.length; la++) {
var ma = g(da[la]).map(function (qa) { return m(p(qa)); });
var na = ia !== "" && ma.join(" | ").indexOf(ia) >= 0;
var oa = ja !== "" && ma.indexOf(m(ja)) >= 0;
var pa = ka !== "" && ma.indexOf(m(ka)) >= 0;
if (na && (oa || pa || ja === "")) { ea = la + 1; return la + 1; }
}
return null;
}
ca.etapas.forEach(function (ha, ia) {
g(ha.itens).forEach(function (ja) {
fa.push({ numero: ja.numero || null, codigo: l(ja.codigo), descricao: ja.descricao, unidade: ja.unidade, quantidade: ja.quantidade,
custoUnitario: ja.custoUnitario, etapa: ha.nome, etapaIdx: ia, linha: ga(ja) });
});
});
return { etapas: ca.etapas, itens: fa, confianca: ca.confianca, avisos: g(ca.avisos), resumo: ca.resumo };
}
function C(ba) {
var ca = g(ba), da = -1, ea = [], fa, ga;
for (fa = 0; fa < ca.length && fa < 40; fa++) {
var ha = g(ca[fa]), ia = [];
for (ga = 0; ga < ha.length; ga++) if (/^m[eê]s\s*\d+/i.test(l(p(ha[ga])))) ia.push(ga);
if (ia.length >= 2) { da = fa; ea = ia; break; }
}
if (da < 0) return { erro: "Não achei as colunas «Mês 1, Mês 2…» no cronograma." };
var ja = [], ka = [];
for (fa = da + 1; fa < ca.length; fa++) {
var la = g(ca[fa]), ma = l(p(la[0]));
if (!ma) { if (ja.length) break; continue; }
if (/^total/i.test(ma)) continue;
var na = ea.map(function (pa) { var qa = o(la[pa]); return qa === null ? 0 : qa; });
var oa = na.reduce(function (pa, qa) { return pa + qa; }, 0);
if (Math.abs(oa - 100) > 0.001) ka.push("Etapa «" + ma + "»: os percentuais somam " + n(oa, 2) + "%, não 100%.");
ja.push({ nome: ma, pct: na });
}
if (!ja.length) return { erro: "O cronograma não tem nenhuma etapa abaixo do cabeçalho." };
return { meses: ea.length, etapas: ja, avisos: ka };
}
function D(ba) {
var ca = g(ba && ba.arquivos).map(function (na) {
var oa = b.classificarArquivo({ nome: na.nome, ext: na.ext, texto: na.texto });
return { nome: na.nome, sha: na.sha || null, ext: oa.ext, tipo: oa.tipo, origem: na.origem || null, data: na.data || null, texto: na.texto || null, matriz: na.matriz || null, planilhaPdf: na.planilhaPdf || null };
});
var da = { arquivos: ca, memorial: null, planilha: null, cronograma: null, art: null, baseDeclarada: null, oferta: null, avisos: [], lacunas: [] };
function ea(na, oa) { return ca.filter(function (pa) { return pa.tipo === na && !h(pa[oa]); })[0] || null; }
var fa = ea("memorial_descritivo", "texto"), ga = ea("orcamento_planilha", "matriz"), ha = ea("cronograma", "matriz");
if (fa) { da.memorial = t(fa.texto); da.memorial.arquivo = fa.nome; da.memorial.sha = fa.sha; }
else da.lacunas.push("Sem memorial descritivo legível: objeto, justificativa, solução e requisitos ficam para a pessoa.");
var ia = ca.filter(function (na) { return na.tipo === "orcamento_planilha" && na.planilhaPdf; })[0] || null;
if (ga) {
var ja = B(ga.matriz);
if (ja.erro) da.avisos.push("Planilha «" + ga.nome + "»: " + ja.erro);
else { da.planilha = ja; ja.arquivo = ga.nome; ja.sha = ga.sha; da.baseDeclarada = y(ga.matriz); }
} else if (ia) {
var ka = A(ia.planilhaPdf);
if (ka.erro) da.avisos.push("Planilha «" + ia.nome + "»: " + ka.erro);
else {
da.planilha = ka; ka.arquivo = ia.nome; ka.sha = ia.sha;
if (!ka.leituraPdf.ok) da.avisos.push("Planilha «" + ia.nome + "» lida do PDF com conferência reprovada (nota " + ka.leituraPdf.nota + "): confira a leitura no passo 6 — " + (ka.leituraPdf.motivos.join("; ") || "sem motivo informado") + ".");
}
} else if (ca.some(function (na) { return na.tipo === "orcamento_planilha"; })) {
da.avisos.push("Há uma planilha orçamentária, mas só em PDF ou sem texto legível: o sistema não converte PDF em orçamento. Salve a planilha em .xlsx e rode de novo.");
} else {
da.lacunas.push("Sem planilha orçamentária na pasta: o orçamento de referência e os quantitativos ficam para a pessoa.");
if (da.memorial && (da.memorial.areaConstruida || b.sugerirTipoObjeto(da.memorial.objeto || "").length)) {
da.oferta = { escopo: true, texto: da.memorial.objeto || "", memorial: fa.texto || null, area: da.memorial.areaConstruida || null, municipio: da.memorial.municipio || null, uf: da.memorial.uf || null };
}
}
var la = ca.filter(function (na) { return na.tipo === "art_rrt" && !h(na.texto); })[0];
if (la) { da.art = z(la.texto); da.art.arquivo = la.nome; }
if (ha) {
var ma = C(ha.matriz);
if (ma.erro) da.avisos.push("Cronograma «" + ha.nome + "»: " + ma.erro);
else { da.cronograma = ma; ma.arquivo = ha.nome; ma.sha = ha.sha; g(ma.avisos).forEach(function (na) { da.avisos.push(na); }); }
}
return da;
}
function E(ba) {
if (!ba || !ba.planilha) return null;
var ca = g(ba.planilha.etapas).map(function (da) {
return { nome: da.nome, itens: g(da.itens).map(function (ea) { return { codigo: ea.codigo, descricao: ea.descricao, unidade: ea.unidade, quantidade: ea.quantidade, custoUnitario: ea.custoUnitario, numero: ea.numero || null }; }) };
});
return { etapas: ca, itens: ba.planilha.itens, arquivo: ba.planilha.arquivo, sha: ba.planilha.sha, deOnde: ba.planilha.deOnde || "xlsx", leituraPdf: ba.planilha.leituraPdf || null };
}
function F(ba) {
var ca = [];
g(ba && ba.etapas).forEach(function (ga) {
ca.push(ga.nome);
g(ga.itens).forEach(function (ha) { ca.push([ha.codigo, ha.quantidade, ha.custoUnitario, ha.descricao].join("|")); });
});
var da = 5381, ea = ca.join("\n"), fa;
for (fa = 0; fa < ea.length; fa++) da = ((da << 5) + da + ea.charCodeAt(fa)) % 4294967296;
return da.toString(16);
}
var G = ["sigiloso", "modalidade", "criterio_julgamento", "regime_execucao", "garantia_contrato", "visita_tecnica", "consorcio", "subcontratacao", "amostra", "me_epp"];
var H = ["parcelas_relevancia", "exequibilidade", "reajuste", "aditivo_teto", "recurso_prazo"];
var I = { secretaria: "demanda", objeto: "demanda", justificativa: "demanda", tipoObjeto: "demanda", regulamentoId: "parametros",
orcamentoId: "orcamento", cronogramaFisico: "tr" };
function J(ba, ca) {
var da = ca.split("."), ea = ba, fa;
for (fa = 0; fa < da.length; fa++) { if (ea === null || ea === undefined) return undefined; ea = ea[da[fa]]; }
return ea;
}
function K(ba, ca, da) {
var ea = ca.split("."), fa = ba, ga;
for (ga = 0; ga < ea.length - 1; ga++) { if (fa[ea[ga]] === null || fa[ea[ga]] === undefined || typeof fa[ea[ga]] !== "object") fa[ea[ga]] = {}; fa = fa[ea[ga]]; }
fa[ea[ea.length - 1]] = da;
}
function L(ba) {
if (I[ba]) return I[ba];
var ca = ba.split(/[.#]/)[0];
return { tr: "tr", etp: "etp", riscos: "riscos", quantitativos: "quantitativos", orcamentoRef: "orcamento", pesquisa: "orcamento", parametros: "parametros", documentos: "acervo", edital: "minuta" }[ca] || "demanda";
}
function M(ba) { return "R$ " + n(ba, 2); }
function N(ba) { return /^\d{4}-\d{2}$/.test(String(ba || "")) ? String(ba) + "-01" : null; }
function O(ba, ca, da) {
var ea = da || {}, fa = ea.agora || null;
var ga = i(ba);
var ha = ea.permitidos || null;
function ia(Xa) { return !ha || ha[Xa] !== false; }
var ja = ga.preparo && ga.preparo.campos ? ga.preparo : null;
ga.preparo = { versao: 1, campos: i(ja ? ja.campos : {}), arquivos: [], resumo: null, atualizadoEm: ja ? ja.atualizadoEm : null, orcamento: ja ? i(ja.orcamento) : null,
baseCtx: ea.baseCtx ? i(ea.baseCtx) : (ja && ja.baseCtx ? i(ja.baseCtx) : null), obra: ja && ja.obra ? i(ja.obra) : null, oferta: ja && ja.oferta ? i(ja.oferta) : null };
var ka = ga.preparo.campos;
var la = { preenchidos: 0, atualizados: 0, mantidos: [], porPasso: {}, soltos: {}, semPermissao: {}, mudou: false };
function ma(Xa, Ya) { la.porPasso[Xa] = (la.porPasso[Xa] || 0) + 1; if (la.soltos[Xa] === undefined && d && d.soltarConferencia(ga, Xa)) la.soltos[Xa] = true; la.mudou = true; return Ya; }
function na(Xa, Ya, Za, _a) {
if (j(Ya)) return "sem-dado";
var $a = _a || L(Xa);
if (!ia($a)) { la.semPermissao[$a] = true; return "sem-permissao"; }
var ab = J(ga, Xa), bb = ka[Xa];
if (k(ab, Ya)) return "igual";
if (j(ab) || (bb && k(ab, bb.valor))) {
K(ga, Xa, i(Ya));
ka[Xa] = { valor: i(Ya), arquivo: Za.arquivo || null, regra: Za.regra || null, em: fa };
if (bb) { la.atualizados++; return ma($a, "atualizado"); }
la.preenchidos++; return ma($a, "preenchido");
}
la.mantidos.push({ caminho: Xa, passo: $a, motivo: "a pessoa editou" });
return "mantido";
}
var oa = g(ca && ca.arquivos);
if (ia("acervo")) {
var pa = g(ga.documentos).length;
var qa = b.adicionarDocumentos(ga, oa.map(function (Xa) { return { nome: Xa.nome, sha: Xa.sha, ext: Xa.ext, texto: Xa.texto, origem: Xa.origem, data: Xa.data }; }));
ga.documentos = qa.documentos;
if (ga.documentos.length !== pa) { la.preenchidos += ga.documentos.length - pa; ma("acervo", "preenchido"); }
} else la.semPermissao.acervo = true;
ga.preparo.arquivos = oa.map(function (Xa) { return { nome: Xa.nome, sha: Xa.sha, tipo: Xa.tipo }; });
var ra = ca && ca.memorial, sa = ra ? { arquivo: ra.arquivo } : {};
if (ra) {
na("secretaria", ra.secretaria, { arquivo: ra.arquivo, regra: "Secretaria citada no memorial descritivo." });
na("objeto", ra.objeto, { arquivo: ra.arquivo, regra: "Seção «Objeto» do memorial descritivo." });
na("justificativa", ra.justificativa, { arquivo: ra.arquivo, regra: "Seção «Justificativa» do memorial descritivo." });
var ta = b.sugerirTipoObjeto(ra.objeto || "");
if (ta.length && (ta.length === 1 || ta[0].pontos > ta[1].pontos)) {
na("tipoObjeto", ta[0].tipo, { arquivo: ra.arquivo, regra: "Termos do objeto no memorial: " + ta[0].termos.join(", ") + "." });
}
}
if (ea.obraInfo && ea.obraInfo.id) {
na("obraId", ea.obraInfo.id, { arquivo: ea.obraInfo.arquivo || (ra && ra.arquivo) || null, regra: ea.obraInfo.criada ? "Obra criada pelo sistema com o nome e os dados lidos dos documentos da pasta." : "Obra criada antes por esta mesma pasta." });
ga.preparo.obra = { id: ea.obraInfo.id, assinatura: ea.obraInfo.assinatura || null };
} else if (ja && ja.obra) ga.preparo.obra = i(ja.obra);
if (ra && ra.nomeObra) na("nome", ra.nomeObra + (ra.municipio ? " — " + ra.municipio + "/" + ra.uf : ""), { arquivo: ra.arquivo, regra: "Nome da obra («Obra:» do memorial) e município." });
var ua = ra && ra.municipio ? m(ra.municipio) : null;
if (ua) {
var va = (ua === "sao paulo" && ra.uf === "SP") ? "sp-capital-62100" : "federal-14133";
na("regulamentoId", va, { arquivo: ra.arquivo, regra: va === "sp-capital-62100" ? "Município de São Paulo (capital): Decreto Municipal 62.100/2022." : "Município sem decreto próprio cadastrado no sistema: vale o regulamento federal (Lei 14.133)." });
}
var wa = ea.orcInfo || null, xa = ca && ca.planilha ? ca.planilha : null;
if (wa && wa.id) {
na("orcamentoId", wa.id, { arquivo: xa ? xa.arquivo : null, regra: wa.origem === "orçamento pelo escopo" ? "Orçamento pelo escopo (IA): gerado do memorial, com a cobrança por uso confirmada." : "Orçamento criado a partir da planilha orçamentária da pasta, com a base de preços exigida pelo regulamento." });
if (wa.base) na("orcamentoRef.base", wa.base, { arquivo: xa ? xa.arquivo : null, regra: "Base de preços do orçamento criado." }, "orcamento");
if (wa.competencia) na("orcamentoRef.competencia", wa.competencia, { arquivo: xa ? xa.arquivo : null, regra: "Competência da base de preços do orçamento criado." }, "orcamento");
if (wa.casados > 0 && fa) na("pesquisa.dataPesquisa", String(fa).substring(0, 10), { arquivo: xa ? xa.arquivo : null, regra: "Dia em que o sistema consultou a base oficial de preços para precificar o orçamento." }, "orcamento");
var ya = xa && xa.leituraPdf ? xa.leituraPdf : null, za = ja && ja.orcamento && ja.orcamento.leituraPdf ? ja.orcamento.leituraPdf : null;
ga.preparo.orcamento = { id: wa.id, sha: xa ? xa.sha : null, assinatura: wa.assinatura || null, casados: wa.casados, semBase: g(wa.semBase),
origem: wa.origem || (xa ? (xa.deOnde === "pdf" ? "planilha em PDF" : "planilha") : "escopo"),
baseExigida: wa.baseExigida ? i(wa.baseExigida) : null,
leituraPdf: ya ? { nota: ya.nota, ok: ya.ok, motivos: ya.motivos.slice(), conferida: za && za.conferida === true && za.nota === ya.nota ? true : false } : null };
if (ia("quantitativos")) {
var Aa = g(wa.linhas), Ba = xa ? g(xa.itens) : [], Ca = 0;
Aa.forEach(function (Xa, Ya) {
var Za = Ba[Ya] && l(Ba[Ya].codigo) === l(Xa.codigo) ? Ba[Ya] : null;
var _a = "quantitativos#" + Xa.numero, $a = ka[_a];
var ab = { item: Xa.numero, itemRef: Xa.numero, codigo: Xa.codigo || "", descricao: Xa.descricao, un: Xa.unidade, qtd: Xa.quantidade,
origem: Za && Za.linha ? { arquivo: xa.arquivo, pagina: Za.pagina || null, linha: Za.linha } : { arquivo: null, pagina: null } };
var bb = -1; g(ga.quantitativos).forEach(function (db, eb) { if (db.item === Xa.numero) bb = eb; });
if (bb < 0) {
if ($a) { la.mantidos.push({ caminho: _a, passo: "quantitativos", motivo: "a pessoa removeu" }); return; }
ga.quantitativos.push(ab); ka[_a] = { valor: i(ab), arquivo: xa ? xa.arquivo : null, regra: "Quantidade e linha de origem lidas da planilha orçamentária.", em: fa };
la.preenchidos++; Ca++; ma("quantitativos", "preenchido"); return;
}
var cb = ga.quantitativos[bb];
if (k(cb, ab)) return;
if ($a && k(cb, $a.valor)) {
ga.quantitativos[bb] = ab; ka[_a] = { valor: i(ab), arquivo: xa ? xa.arquivo : null, regra: $a.regra, em: fa };
la.atualizados++; ma("quantitativos", "atualizado"); return;
}
la.mantidos.push({ caminho: _a, passo: "quantitativos", motivo: "a pessoa editou" });
});
} else la.semPermissao.quantitativos = true;
}
if (ca && ca.oferta && !(wa && wa.id) && !ga.orcamentoId) ga.preparo.oferta = { escopo: true, texto: ca.oferta.texto, area: ca.oferta.area, memorial: ca.oferta.memorial || null };
else if (ja && ja.oferta && !(wa && wa.id) && !ga.orcamentoId) ga.preparo.oferta = i(ja.oferta);
else ga.preparo.oferta = null;
if (ia("etp")) {
if (ra) {
na("etp.campos.I", ra.justificativa, { arquivo: ra.arquivo, regra: "Necessidade = a justificativa do memorial descritivo." }, "etp");
na("etp.campos.III", ra.requisitos, { arquivo: ra.arquivo, regra: "Seção «Requisitos da contratação» do memorial descritivo." }, "etp");
na("etp.campos.VII", ra.solucao || ra.objeto, { arquivo: ra.arquivo, regra: "Seção «Descrição da solução» do memorial descritivo." }, "etp");
}
if (ra) {
var Da = g(ra.frases);
var Ea = w(Da, /(?:[uú]nico contrato|parcelamento|parcelad)/i, 2);
if (Ea.length) na("etp.campos.VIII", Ea.map(x).join(" "), { arquivo: ra.arquivo, regra: "Frase do memorial que trata de contrato único ou parcelamento (transcrita)." }, "etp");
var Fa = w(Da, /dispon[ií]ve(?:l|is)\s+na\s+regi[ãa]o|linha comercial|mercado local/i, 2);
if (Fa.length) na("etp.campos.V", Fa.map(x).join(" "), { arquivo: ra.arquivo, regra: "Frase do memorial sobre a disponibilidade dos materiais no mercado (transcrita)." }, "etp");
var Ga = w(g(v(ra.justificativa)), /\b(?:reduz|atende|beneficia|elimina|amplia|garante)\b/i, 2);
if (Ga.length) na("etp.campos.IX", Ga.map(x).join(" "), { arquivo: ra.arquivo, regra: "Frase da justificativa do memorial que diz o resultado pretendido (transcrita)." }, "etp");
}
var Ha = g(ga.quantitativos).filter(function (Xa) { return Xa.origem && !h(Xa.origem.arquivo) && (!h(Xa.origem.pagina) || !h(Xa.origem.linha)); }).length;
var Ia = g(ga.quantitativos).length - Ha;
if (Ha) na("etp.campos.IV", "Quantidades estimadas por memória de cálculo: " + Ha + " item(ns) com origem documental (arquivo e linha ou página), listados no quadro de quantitativos." + (Ia ? " Atenção: " + Ia + " item(ns) sem origem ficaram de fora." : ""), { arquivo: xa ? xa.arquivo : null, regra: "Contagem dos quantitativos com origem." }, "etp");
if (wa && typeof wa.total === "number") na("etp.campos.VI", "Valor estimado da contratação: " + M(wa.total) + (wa.base ? ", base " + wa.base : "") + (wa.competencia ? ", competência " + wa.competencia : "") + ". Totais do orçamento de referência do processo.", { arquivo: xa ? xa.arquivo : null, regra: "Total do orçamento criado a partir da planilha." }, "etp");
} else la.semPermissao.etp = true;
if (ia("tr")) {
if (ra) {
na("tr.objeto", ra.objeto, { arquivo: ra.arquivo, regra: "Seção «Objeto» do memorial descritivo." });
na("tr.medicao", ra.medicao, { arquivo: ra.arquivo, regra: "Critério de medição escrito no memorial descritivo." });
na("tr.recebimento", ra.recebimento, { arquivo: ra.arquivo, regra: "Critério de recebimento escrito no memorial descritivo." });
}
if (ra) {
if (ra.endereco) na("tr.local", ra.endereco + (ra.municipio ? ", " + ra.municipio + "/" + ra.uf : ""), { arquivo: ra.arquivo, regra: "Endereço do terreno na seção «Identificação» do memorial descritivo." }, "tr");
if (ra.recProvisorioDias) na("tr.prazoRecProvisorio", String(ra.recProvisorioDias), { arquivo: ra.arquivo, regra: "Prazo do recebimento provisório escrito no critério de recebimento do memorial." }, "tr");
if (ra.emailImpugnacao) na("edital.emailImpugnacao", ra.emailImpugnacao, { arquivo: ra.arquivo, regra: "E-mail citado no memorial junto a impugnações/esclarecimentos (transcrito)." }, "minuta");
if (ra.recDefinitivoDias) na("tr.prazoRecDefinitivo", String(ra.recDefinitivoDias), { arquivo: ra.arquivo, regra: "Prazo do recebimento definitivo escrito no critério de recebimento do memorial." }, "tr");
}
if (ca && ca.cronograma) {
na("cronogramaFisico", { meses: ca.cronograma.meses, etapas: ca.cronograma.etapas, arquivo: ca.cronograma.arquivo }, { arquivo: ca.cronograma.arquivo, regra: "Percentual por etapa e mês lido da planilha de cronograma." });
}
} else la.semPermissao.tr = true;
if (ia("riscos") && ga.tipoObjeto && c.TIPOS_OBJETO[ga.tipoObjeto]) {
var Ja = b.checklistAcervo(ga), Ka = Ja.filter(function (Xa) { return Xa.situacao !== "ok"; });
var La = Ja.some(function (Xa) { return Xa.exigencia === "sondagem"; }) ? Ja.filter(function (Xa) { return Xa.exigencia === "sondagem"; })[0].situacao === "ok" : g(ga.documentos).some(function (Xa) { return Xa.tipo === "sondagem" && !Xa.superadoPor; });
b.riscosSugeridos(ga.tipoObjeto).forEach(function (Xa) {
var Ya = null;
if (Xa.id === "solo_diferente") {
if (La) { if (Xa.prob > 1) { Xa.prob -= 1; Ya = "Sondagem presente no acervo: probabilidade reduzida em 1 ponto em relação à biblioteca."; } }
else { Xa.prob = Math.min(5, Xa.prob + 1); Ya = "Sem sondagem no acervo: probabilidade aumentada em 1 ponto — junte a sondagem (pendência do passo 2)."; }
}
if (Xa.id === "projeto_incompleto" && Ka.length) { Xa.prob = Math.min(5, Xa.prob + 1); Ya = "Faltam " + Ka.length + " documento(s) exigidos no acervo: probabilidade aumentada em 1 ponto."; }
if (Ya) Xa.ajusteSistema = Ya;
delete Xa.sugerido; Xa.sugerido = true;
var Za = "riscos#" + Xa.id, _a = ka[Za], $a = -1;
g(ga.riscos).forEach(function (ab, bb) { if (ab.id === Xa.id) $a = bb; });
if ($a < 0) {
if (_a) { la.mantidos.push({ caminho: Za, passo: "riscos", motivo: "a pessoa removeu" }); return; }
ga.riscos.push(Xa); ka[Za] = { valor: i(Xa), arquivo: null, regra: "Biblioteca de riscos do tipo de objeto, ajustada pelo acervo.", em: fa };
la.preenchidos++; ma("riscos", "preenchido"); return;
}
if (k(ga.riscos[$a], Xa)) return;
if (_a && k(ga.riscos[$a], _a.valor)) { ga.riscos[$a] = Xa; ka[Za] = { valor: i(Xa), arquivo: null, regra: _a.regra, em: fa }; la.atualizados++; ma("riscos", "atualizado"); return; }
la.mantidos.push({ caminho: Za, passo: "riscos", motivo: "a pessoa editou" });
});
} else if (!ia("riscos")) la.semPermissao.riscos = true;
if (ia("parametros")) {
var Ma = wa ? g(wa.linhas).map(function (Xa) { return { item: Xa.numero, descricao: Xa.descricao, total: Xa.precoTotal, qtd: Xa.quantidade, un: Xa.unidade }; }) : [];
var Na = b.parametros.sugerir(ga, { totalEstimado: wa && typeof wa.total === "number" ? wa.total : undefined, linhas: Ma, valorGrandeVulto: ea.valorGrandeVulto, dataBaseOrcamento: wa ? N(wa.competencia) : undefined });
function escParam(Xa, Ya, Za) {
var _a = na("parametros." + Xa + ".valor", Ya, { arquivo: wa && xa ? xa.arquivo : null, regra: Za }, "parametros");
if (_a === "preenchido" || _a === "atualizado") { ga.parametros[Xa].sugerido = i(Ya); ga.parametros[Xa].regra = Za; ga.parametros[Xa].fonte = c.PARAMETROS[Xa].fonte; ga.parametros[Xa].conferido = false; }
}
if (wa && Na.parcelas_relevancia && Na.parcelas_relevancia.sugerido !== null) escParam("parcelas_relevancia", Na.parcelas_relevancia.sugerido, Na.parcelas_relevancia.regra);
escParam("exequibilidade", Na.exequibilidade.sugerido, Na.exequibilidade.regra);
escParam("aditivo_teto", Na.aditivo_teto.sugerido, Na.aditivo_teto.regra);
escParam("recurso_prazo", Na.recurso_prazo.sugerido, Na.recurso_prazo.regra);
var Oa = wa ? N(wa.competencia) : null;
if (Oa) {
var Pa = ga.parametros.reajuste.valor, Qa = Pa && Pa.indice ? Pa.indice : null;
var Ra = b.indiceReajusteSugerido(ga.tipoObjeto);
var Sa = ga.preparo && ga.preparo.campos ? ga.preparo.campos["parametros.reajuste.valor"] : null;
var Ta = !!(Sa && Sa.valor && Qa && Sa.valor.indice === Qa);
var Ua = Qa && !Ta ? Qa : (Ra ? Ra.indice : Qa);
escParam("reajuste", { indice: Ua, dataBase: Oa }, "Data-base = a data do orçamento estimado; " + (Ra && Ua === Ra.indice ? "índice sugerido pelo tipo de objeto. " + Ra.regra : "o índice é escolha do órgão."));
}
var Va = {
sigiloso: { v: false, regra: "O sistema pré-marca «não»: orçamento público é a regra e o sigilo é exceção que o órgão escolhe e justifica." },
modalidade: { v: Na.modalidade.sugerido, regra: Na.modalidade.regra },
criterio_julgamento: { v: Na.criterio_julgamento.sugerido, regra: Na.criterio_julgamento.regra },
regime_execucao: { v: xa ? "empreitada por preço unitário" : null, regra: "Há planilha com quantidade por item e origem na planilha do órgão: o regime por preço unitário paga o que for medido. Sugestão do sistema; a decisão é do órgão." },
garantia_contrato: { v: Na.garantia_contrato.sugerido, regra: Na.garantia_contrato.regra },
visita_tecnica: { v: true, regra: "Sugestão: visita facultativa. Quem optar agenda a vistoria; quem não for assume o risco do que não viu." },
consorcio: { v: false, regra: "Sugestão: sem consórcio, em obra de porte e complexidade comuns. Atenção: vedar o consórcio pede justificativa no processo." },
subcontratacao: { v: true, regra: "Sugestão: subcontratação parcial admitida, com limite e parcelas fixados no edital." },
amostra: { v: false, regra: "Sugestão: sem amostra nem prova de conceito em obra civil comum; o jurídico confirma." },
me_epp: { v: true, regra: "Sugestão: aplicar o tratamento de ME/EPP (LC 123/2006). O jurídico confirma o enquadramento." }
};
G.forEach(function (Xa) {
var Ya = Va[Xa], Za = ga.parametros[Xa];
if (!Ya || Ya.v === null || Ya.v === undefined || !Za) return;
if (h(Za.valor) && !k(Za.sugerido, Ya.v) ) {
Za.sugerido = i(Ya.v); Za.regra = Ya.regra; Za.fonte = c.PARAMETROS[Xa].fonte; Za.conferido = false;
la.mudou = true;
}
});
} else la.semPermissao.parametros = true;
if (ea.padroes) Q(ga, ka, la, fa, ia, ea);
if (ja && (!k(ja.orcamento, ga.preparo.orcamento) || !k(ja.baseCtx, ga.preparo.baseCtx) || !k(ja.obra, ga.preparo.obra) || !k(ja.oferta, ga.preparo.oferta))) la.mudou = true;
if (la.mudou || !ja) ga.preparo.atualizadoEm = fa; else ga.preparo.atualizadoEm = ja.atualizadoEm;
ga.preparo.resumo = T(ga, la, ca);
var Wa = { preenchidos: la.preenchidos, atualizados: la.atualizados, mantidos: la.mantidos.length, passosSoltos: Object.keys(la.soltos) };
if (!la.mudou && ja && k(ja.resumo, ga.preparo.resumo) && k(ja.campos, ga.preparo.campos) && k(ja.arquivos, ga.preparo.arquivos)) {
return { p: i(ba), resumo: ga.preparo.resumo, rodada: Wa, mudou: false };
}
return { p: ga, resumo: ga.preparo.resumo, rodada: Wa, mudou: la.mudou };
}
function P(ba) { var ca = /^(\d{4})/.exec(String(ba || "")); return ca ? Number(ca[1]) : new Date().getFullYear(); }
function Q(ba, ca, da, ea, fa, ga) {
var ha = a.CplproOrgao;
if (!ha) return;
var ia = ha.padroes(ba, { orgao: ga.orgao || null, processos: ga.processos || [], ano: P(ea), semNumero: !!ga.semNumero });
ia.forEach(function (ja) {
var ka = L(ja.caminho);
if (!fa(ka)) { da.semPermissao[ka] = true; return; }
var la = J(ba, ja.caminho), ma = ca[ja.caminho];
if (ja.caminho === "edital.numero" && !j(la)) return;
if (k(la, ja.valor)) { if (!ma) return; if (ma && !k(ma.valor, ja.valor)) { ca[ja.caminho] = { valor: i(ja.valor), arquivo: null, regra: ja.regra, em: ea }; da.mudou = true; } return; }
if (j(la) || (ma && k(la, ma.valor))) {
K(ba, ja.caminho, i(ja.valor));
ca[ja.caminho] = { valor: i(ja.valor), arquivo: null, regra: ja.regra, em: ea };
da.porPasso[ka] = (da.porPasso[ka] || 0) + 1;
if (da.soltos[ka] === undefined && d && d.soltarConferencia(ba, ka)) da.soltos[ka] = true;
da.mudou = true;
if (ma) da.atualizados++; else da.preenchidos++;
} else da.mantidos.push({ caminho: ja.caminho, passo: ka, motivo: "a pessoa editou" });
});
}
function R(ba, ca) {
var da = ca || {}, ea = da.agora || null, fa = i(ba);
var ga = da.permitidos || null;
function ha(ja) { return !ga || ga[ja] !== false; }
if (!fa.preparo || !fa.preparo.campos) fa.preparo = { versao: 1, campos: {}, arquivos: [], resumo: null, atualizadoEm: null, orcamento: null, baseCtx: null, obra: null, oferta: null };
var ia = { preenchidos: 0, atualizados: 0, mantidos: [], porPasso: {}, soltos: {}, semPermissao: {}, mudou: false };
Q(fa, fa.preparo.campos, ia, ea, ha, { orgao: da.orgao, processos: da.processos, semNumero: da.semNumero });
if (!ia.mudou) return { p: i(ba), mudou: false, preenchidos: 0, atualizados: 0, mantidos: ia.mantidos };
fa.preparo.atualizadoEm = ea;
return { p: fa, mudou: true, preenchidos: ia.preenchidos, atualizados: ia.atualizados, mantidos: ia.mantidos };
}
function S(ba) {
var ca = b.progresso(ba), da = [];
var ea = { minuta: true, conformidade: true };
b.PASSOS.forEach(function (ha) {
if (ea[ha.id]) return;
g(ca.passos[ha.id].pendencias).forEach(function (ia) {
da.push({ passo: ha.id, passoNome: ha.nome, campo: ia.campo, msg: ia.msg, item: ia.item === undefined ? null : ia.item,
tipo: ha.id === "parametros" && G.indexOf(ia.campo) >= 0 ? "decisao" : "dado" });
});
});
var fa = G.filter(function (ha) { var ia = ba.parametros[ha] ? ba.parametros[ha].valor : null; if (ha === "sigiloso" && h(ia)) ia = ba.sigiloso; return h(ia); }).map(function (ha) {
var ia = ba.parametros[ha], ja = c.PARAMETROS[ha];
return { id: ha, nome: ja.nome, sugerido: ia ? ia.sugerido : null, regra: ia ? ia.regra : null, fonte: ja.fonte, conferir: ja.conferir === true };
});
var ga = ba.parametros.reajuste && ba.parametros.reajuste.valor;
return { faltam: da, faltamTotal: da.length, decisoes: fa, reajusteSemIndice: !!(ga && h(ga.indice)) };
}
function T(ba, ca, da) {
var ea = S(ba);
var fa = {};
Object.keys(ba.preparo.campos).forEach(function (ja) { fa[L(ja)] = true; });
if (g(ba.preparo.arquivos).length && g(ba.documentos).length) fa.acervo = true;
var ga = b.PASSOS.map(function (ja) { return ja.id; }).filter(function (ja) { return fa[ja]; });
var ha = Object.keys(ba.preparo.campos).filter(function (ja) { return ja.indexOf("#") < 0; }).length;
var ia = Object.keys(ba.preparo.campos).filter(function (ja) { return ja.indexOf("#") >= 0; }).length;
return {
preencheu: ha + ia, campos: ha, itens: ia, passosTocados: ga.length, passos: ga,
mantidos: ca.mantidos, semPermissao: Object.keys(ca.semPermissao),
decisoes: ea.decisoes, reajusteSemIndice: ea.reajusteSemIndice, faltam: ea.faltam, faltamTotal: ea.faltamTotal,
avisos: g(da && da.avisos), lacunas: g(da && da.lacunas),
documentos: g(ba.documentos).filter(function (ja) { return !ja.superadoPor; }).length
};
}
function U(ba, ca) {
var da = ba && ba.preparo && ba.preparo.campos ? ba.preparo.campos[ca] : null;
if (!da) return null;
var ea = ca.indexOf("#") > 0 ? null : J(ba, ca);
if (ca.indexOf("#") > 0) {
var fa = ca.split("#"), ga = fa[0] === "riscos" ? g(ba.riscos) : g(ba.quantitativos), ha = fa[0] === "riscos" ? "id" : "item", ia = null;
ga.forEach(function (ja) { if (String(ja[ha]) === fa[1]) ia = ja; });
ea = ia;
}
return k(ea, da.valor) ? { arquivo: da.arquivo, regra: da.regra, em: da.em } : null;
}
function V(ba) {
var ca = g(ba && ba.arquivos).map(function (ga) { return ga.sha || ga.nome; }).sort(), da = 5381, ea = ca.join("|"), fa;
for (fa = 0; fa < ea.length; fa++) da = ((da << 5) + da + ea.charCodeAt(fa)) % 4294967296;
return "pasta-" + da.toString(16);
}
function W(ba) {
var ca = ba && ba.memorial, da = ba && ba.art, ea = ba && ba.planilha;
if (!ca || !ca.nomeObra) return null;
var fa = {}, ga = {}, ha = ca.municipio ? (ca.municipio + (ca.uf ? "/" + ca.uf : "")) : null;
function ia(la, ma, na) { if (!j(ma)) { ga[la] = ma; fa[la] = { arquivo: ca.arquivo, regra: na }; } }
ia("nome", ca.nomeObra + (ha ? " — " + ha : ""), "Linha «Obra:» do memorial descritivo, mais o município do memorial.");
ia("local", ca.endereco ? (ca.endereco + (ha ? ", " + ha : "")) : null, "Endereço da seção «Identificação» do memorial, mais o município.");
ia("areaConstruida", ca.areaConstruida, "Área construída informada no memorial descritivo.");
ia("areaTerreno", ca.areaTerreno, "Área do terreno informada no memorial descritivo.");
var ja = [];
if (ca.secretaria) ja.push("Secretaria requisitante: " + ca.secretaria + " (memorial).");
var ka = (da && da.contratante) || (ca.municipio ? "Município de " + ca.municipio + (ca.uf ? "/" + ca.uf : "") : null);
if (ka) ja.push("Contratante (órgão): " + u(ka) + (da && da.contratante ? " (ART)." : " (memorial)."));
if (ca.responsavelTecnico) ja.push("Responsável técnico pelo projeto: " + ca.responsavelTecnico + " (memorial).");
else if (da && da.profissional) ja.push("Responsável técnico: " + da.profissional + (da.registro ? ", registro " + da.registro : "") + " (ART).");
if (da && da.numero) ja.push("ART/RRT nº " + da.numero + " (" + da.arquivo + ").");
if (ca.prazoMeses) ja.push("Prazo de execução: " + ca.prazoMeses + " meses (memorial).");
if (ba.baseDeclarada) ja.push("Base de preços da planilha: " + ba.baseDeclarada.base + (ba.baseDeclarada.uf ? "/" + ba.baseDeclarada.uf : "") + (ba.baseDeclarada.competencia ? ", competência " + ba.baseDeclarada.competencia : "") + ".");
if (ja.length) { ga.obs = "Preenchido pelo sistema a partir da pasta de documentos — confira.\n" + ja.join("\n"); fa.obs = { arquivo: ca.arquivo, regra: "Dados do memorial, da ART e da planilha." }; }
return { campos: ga, origem: fa, chave: m(ca.nomeObra) + "|" + m(ca.municipio) + "|" + (ca.uf || "") };
}
function X(ba, ca, da, ea) {
var fa = W(ca), ga = V(ca);
if (!fa) return { acao: "nenhuma", motivo: "Nenhum documento da pasta traz o nome da obra (linha «Obra:» do memorial)." };
var ha = g(da), ia = null, ja = false;
if (ba && ba.obraId) {
ia = ha.filter(function (oa) { return oa.id === ba.obraId; })[0] || null;
if (!ia || !ia.origemPreparo) return { acao: "nenhuma", motivo: "A obra foi escolhida por você: o sistema não alterou o cadastro dela.", obraId: ba.obraId };
} else {
ia = ha.filter(function (oa) { return oa.origemPreparo && (oa.origemPreparo.assinatura === ga || oa.origemPreparo.chave === fa.chave); })[0] || null;
}
var ka = ia ? i(ia) : { status: "planejamento" }, la, ma = [], na = false;
if (!ia) ja = true;
ka.origemPreparo = ka.origemPreparo || { assinatura: ga, chave: fa.chave, em: ea || null, campos: {} };
la = ka.origemPreparo.campos = ka.origemPreparo.campos || {};
Object.keys(fa.campos).forEach(function (oa) {
var pa = fa.campos[oa], qa = ka[oa], ra = la[oa];
if (k(qa, pa)) return;
if (j(qa) || (ra && k(qa, ra.valor))) {
ka[oa] = i(pa); la[oa] = { valor: i(pa), arquivo: fa.origem[oa].arquivo, regra: fa.origem[oa].regra, em: ea || null }; na = true;
} else ma.push(oa);
});
ka.origemPreparo.assinatura = ga; ka.origemPreparo.chave = fa.chave;
if (!ja && !na) return { acao: "nenhuma", motivo: "A obra já estava como os documentos dizem.", obraId: ia.id, obra: ia, mantidos: ma };
return { acao: ja ? "criar" : "atualizar", obra: ka, obraId: ia ? ia.id : null, criada: ja, mantidos: ma, assinatura: ga, arquivo: ca.memorial.arquivo };
}
var Y = "Dado administrativo do órgão: nenhum documento da pasta traz.";
var Z = {
inicioExecucao: "Decisão do órgão: em quantos dias da assinatura do contrato ou da ordem de serviço a obra deve começar.",
garantiaServicoMeses: "Decisão do órgão: meses de garantia complementar do serviço; 0 vale só a garantia legal (Código Civil e CDC).",
prazoLiquidacao: "Decisão do órgão: em quantos dias úteis o setor financeiro liquida a despesa depois do ateste.",
indiceAtraso: "Decisão do órgão: índice de correção monetária por atraso de pagamento (INCC, IPCA ou IGP-M).",
qualificacaoEconomica: "Decisão do órgão: capital ou patrimônio líquido mínimo exigido, até o limite de 10% do valor estimado."
};
var _ = "A lei reserva a decisão ao órgão (o sistema só sugere, com «Por quê?»).";
function $(ba) {
var ca = [], da = ba || {}, ea = da.preparo && da.preparo.campos ? da.preparo.campos : {};
function fa(ka, la, ma, na, oa, pa) {
var qa = !j(na) && !(typeof na === "object" && na !== null && !g(na).length && !Object.keys(na).length);
var ra = ea[pa || ka], sa = !!(qa && ra && k(na, ra.valor));
ca.push({ caminho: ka, rotulo: la, passo: ma, preenchido: qa, por: qa ? (sa ? "sistema" : "pessoa") : null, porque: qa ? null : oa,
origem: sa ? { arquivo: ra.arquivo, regra: ra.regra } : null });
}
var ga = e || a.CplproDocs;
fa("obraId", "Obra", "demanda", da.obraId, "Obra não vinculada.");
fa("secretaria", "Secretaria requisitante", "demanda", da.secretaria, "Não consta nos documentos.");
fa("requisitante", "Requisitante", "demanda", da.requisitante, "Pessoa responsável pelo pedido: nenhum documento da pasta a nomeia.");
fa("objeto", "Objeto", "demanda", da.objeto, "Não consta nos documentos.");
fa("tipoObjeto", "Tipo do objeto", "demanda", da.tipoObjeto, "O texto do objeto não aponta um único tipo.");
fa("justificativa", "Justificativa", "demanda", da.justificativa, "Não consta nos documentos.");
fa("pca", "Previsão no PCA", "demanda", da.pca, "O plano de contratações anual é do órgão: nenhum documento da pasta o traz.");
fa("prazoDesejado", "Prazo desejado", "demanda", da.prazoDesejado, "Data desejada pelo órgão para a contratação: não está nos documentos técnicos.");
fa("recursoFederal", "Recurso federal", "demanda", da.recursoFederal, "Origem do recurso é informação do órgão.");
fa("regulamentoId", "Regulamento da pesquisa de preços", "parametros", da.regulamentoId, "Município não consta nos documentos.");
fa("nome", "Nome do processo", "demanda", da.nome, "Nenhum documento traz o nome da obra.");
c.ETP_ELEMENTOS.forEach(function (ka) {
var la = da.etp && da.etp.campos ? da.etp.campos[ka.id] : null, ma = da.etp && da.etp.justificativas ? da.etp.justificativas[ka.id] : null;
fa("etp.campos." + ka.id, "ETP " + ka.id + " — " + ka.nome, "etp", j(la) ? ma : la,
ka.id === "II" ? "Previsão no PCA é do órgão." : (ka.id === "XIII" ? "Conclusão sobre a adequação da contratação é decisão da autoridade." : "Nenhum documento da pasta trata deste elemento."));
});
fa("tr.objeto", "TR — objeto", "tr", da.tr && da.tr.objeto, "Não consta nos documentos.");
fa("tr.medicao", "TR — medição", "tr", da.tr && da.tr.medicao, "Não consta nos documentos.");
fa("tr.recebimento", "TR — recebimento", "tr", da.tr && da.tr.recebimento, "Não consta nos documentos.");
fa("cronogramaFisico", "Cronograma físico", "tr", da.cronogramaFisico, "Sem planilha de cronograma na pasta.");
fa("orcamentoId", "Orçamento de referência", "orcamento", da.orcamentoId, "Sem planilha na pasta.");
fa("orcamentoRef.base", "Base de preços", "orcamento", da.orcamentoRef && da.orcamentoRef.base, "Nenhum item da planilha casou com base oficial.");
fa("orcamentoRef.competencia", "Competência (data-base)", "orcamento", da.orcamentoRef && da.orcamentoRef.competencia, "Nenhum item casou com base oficial.");
fa("pesquisa.dataPesquisa", "Data da pesquisa de preços", "orcamento", da.pesquisa && da.pesquisa.dataPesquisa, "Sem orçamento precificado.");
c.PARAMETROS_ORDEM.forEach(function (ka) {
var la = da.parametros && da.parametros[ka], ma = la ? la.valor : null;
if (ka === "sigiloso" && j(ma)) ma = da.sigiloso;
fa("parametros." + ka + ".valor", "Parâmetro — " + c.PARAMETROS[ka].nome, "parametros", ma, G.indexOf(ka) >= 0 ? _ : "O orçamento não permite a conta.");
});
var ha = [];
if (ga && ga.CAMPOS) ga.CAMPOS.forEach(function (ka) { if (!ga.campoAplica || ga.campoAplica(ka.id, da)) ha.push(ka); });
ha.forEach(function (ka) {
var la = ka.onde === "tr" ? da.tr : da.edital, ma = la ? la[ka.id] : null;
var na = Z[ka.id] || Y;
if (ka.id === "local") na = "O endereço do terreno não consta nos documentos.";
else if (ka.id === "prazoRecProvisorio" || ka.id === "prazoRecDefinitivo") na = "O critério de recebimento do memorial não diz o prazo em dias.";
fa((ka.onde === "tr" ? "tr." : "edital.") + ka.id, "Passo 9 — " + ka.rotulo, "minuta", ma, na);
});
var ia = ca.filter(function (ka) { return ka.preenchido; }), ja = ia.filter(function (ka) { return ka.por === "sistema"; });
return { total: ca.length, preenchidos: ia.length, doSistema: ja.length, daPessoa: ia.length - ja.length,
brancos: ca.filter(function (ka) { return !ka.preenchido; }).map(function (ka) { return { caminho: ka.caminho, rotulo: ka.rotulo, passo: ka.passo, porque: ka.porque }; }), campos: ca };
}
var aa = {
lerBasePlanilha: y, lerArt: z, lerPlanilhaPdf: A, dadosObra: W, decidirObra: X, assinaturaPasta: V, inventario: $, nomeLimpo: u,
DECISOES: G, CONTAS: H, PORQUE_CAMPO: Z,
lerMemorial: t, lerPlanilha: B, lerCronograma: C,
analisar: D, planoOrcamento: E, assinaturaOrc: F,
aplicar: O, aplicarPadroes: R, seloSistema: U, situacao: S
};
a.CplproPreparo = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
