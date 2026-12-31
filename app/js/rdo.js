/*RA:3d8a5aa5aaaece4375f8b783bd5e548b:edf330b0f65b47b0a9e40cebf7e44fa7*/
(function (a) {
"use strict";
var b = {};
var c = {
0: ["Céu limpo", "bom"],
1: ["Predominantemente limpo", "bom"],
2: ["Parcialmente nublado", "bom"],
3: ["Encoberto", "bom"],
45: ["Nevoeiro", "atencao"],
48: ["Nevoeiro com geada", "atencao"],
51: ["Garoa fraca", "atencao"],
53: ["Garoa moderada", "atencao"],
55: ["Garoa forte", "ruim"],
56: ["Garoa congelante fraca", "ruim"],
57: ["Garoa congelante forte", "ruim"],
61: ["Chuva fraca", "atencao"],
63: ["Chuva moderada", "ruim"],
65: ["Chuva forte", "ruim"],
66: ["Chuva congelante fraca", "ruim"],
67: ["Chuva congelante forte", "ruim"],
71: ["Neve fraca", "ruim"],
73: ["Neve moderada", "ruim"],
75: ["Neve forte", "ruim"],
77: ["Grãos de neve", "ruim"],
80: ["Pancadas de chuva fracas", "atencao"],
81: ["Pancadas de chuva moderadas", "ruim"],
82: ["Pancadas de chuva violentas", "ruim"],
85: ["Pancadas de neve fracas", "ruim"],
86: ["Pancadas de neve fortes", "ruim"],
95: ["Trovoada", "ruim"],
96: ["Trovoada com granizo leve", "ruim"],
99: ["Trovoada com granizo forte", "ruim"]
};
b.descreverWMO = function (j) {
var k = c[Number(j)];
return k ? k[0] : "Condição não informada";
};
b.severidadeWMO = function (j) {
var k = c[Number(j)];
return k ? k[1] : "bom";
};
b.fracaoDiaPerdidoPorChuva = function (j) {
var k = Number(j || 0);
if (!(k > 0)) return 0;
var l = (k / 3 - 5) / 15;
return Math.max(0, Math.min(1, Math.round(l * 100000) / 100000));
};
b.ehDomingo = function (j) {
var k = String(j || "");
if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return false;
var l = new Date(k + "T12:00:00");
return !isNaN(l.getTime()) && l.getDay() === 0;
};
b.diaNaoTrabalhavel = function (j) {
var k = j || {};
if (k.feriado === true) return true;
if (k.diaNaoTrabalhavel === true) return true;
return b.ehDomingo(k.data);
};
b.condicaoPorClima = function (j, k) {
if (!j) return { condicao: "praticavel", motivo: "", fracaoPerdida: 0 };
if (k) {
return { condicao: "praticavel", motivo: "Dia não trabalhável — não entra em pleito.", fracaoPerdida: 0 };
}
var l = Number(j.chuvaMm || 0);
var m = Number(j.chuvaHoras || 0);
var n = b.fracaoDiaPerdidoPorChuva(l);
var o = "Chuva de " + b.numBR(l) + " mm em " + b.numBR(m) + " h" +
" · critério DNIT/SICRO: " + b.numBR(n * 100) + "% do dia";
if (n >= 0.75) return { condicao: "impraticavel", motivo: o, fracaoPerdida: n };
if (n > 0) return { condicao: "parcial", motivo: o, fracaoPerdida: n };
if (b.severidadeWMO(j.codigo) === "ruim") {
return { condicao: "parcial", motivo: b.descreverWMO(j.codigo) + " (sem chuva acumulada relevante)", fracaoPerdida: 0 };
}
return { condicao: "praticavel", motivo: "", fracaoPerdida: 0 };
};
b.pendenciasDoPleito = function (j) {
var k = j || {}, l = [];
var m = (k.clima && !b.diaNaoTrabalhavel(k)) ? b.fracaoDiaPerdidoPorChuva(k.clima.chuvaMm) : 0;
if (m <= 0) return l;
if (!k.clima || !k.clima.fonte) l.push("Buscar o clima do dia de fonte externa (o valor digitado à mão não é prova).");
else if (/^(registro|parcial|previsao)$/.test(String(k.clima.tipo || ""))) l.push("O clima deste dia é PREVISÃO registrada pelo servidor, não reanálise — busque de novo depois que a NASA publicar o dia (2 a 3 dias depois); previsão não é prova.");
if (k.chuvaMediaHistoricaMm == null) l.push("Comparar com a média histórica do local — chuva dentro da média não gera pleito.");
if (!String(k.impactoChuva || "").trim()) l.push("Descrever o IMPACTO do dia: que frentes pararam, quanto efetivo ficou ocioso, quantas horas.");
if (!(k.efetivo && k.efetivo.length)) l.push("Registrar o efetivo presente — é ele que comprova a mão de obra ociosa.");
return l;
};
b.chuvaExtraordinaria = function (j, k) {
var l = Number(j || 0), m = Number(k);
if (!(m > 0)) return null;
return { extraordinaria: l > m, chuvaMm: l, mediaMm: m,
vezes: Math.round((l / m) * 10) / 10 };
};
b.numBR = function (j) {
var k = Number(j || 0);
return (Math.round(k * 10) / 10).toString().replace(".", ",");
};
b.UF_ESTADO = {
AC: "acre", AL: "alagoas", AP: "amapá", AM: "amazonas", BA: "bahia",
CE: "ceará", DF: "distrito federal", ES: "espírito santo", GO: "goiás",
MA: "maranhão", MT: "mato grosso", MS: "mato grosso do sul",
MG: "minas gerais", PA: "pará", PB: "paraíba", PR: "paraná",
PE: "pernambuco", PI: "piauí", RJ: "rio de janeiro",
RN: "rio grande do norte", RS: "rio grande do sul", RO: "rondônia",
RR: "roraima", SC: "santa catarina", SP: "são paulo", SE: "sergipe",
TO: "tocantins"
};
function d(j) {
return String(j || "").toLowerCase()
.replace(/[àáâãä]/g, "a").replace(/[èéêë]/g, "e").replace(/[ìíîï]/g, "i")
.replace(/[òóôõö]/g, "o").replace(/[ùúûü]/g, "u").replace(/ç/g, "c").trim();
}
b._semAcento = d;
b.ufBate = function (j, k) {
var l = b.UF_ESTADO[String(j || "").toUpperCase()];
if (!l || !k) return false;
return d(k) === d(l);
};
b.ehMunicipio = function (j) {
var k = String((j || {}).feature_code || "");
return k.indexOf("PPL") === 0 || k === "ADM2" || k === "ADM3";
};
b.municipioDoEndereco = function (j) {
var k = String(j || "").split(",").map(function (q) { return q.trim(); }).filter(Boolean);
if (!k.length) return { cidade: "", uf: "" };
while (k.length > 1 && /^(brasil|brazil|br)$/i.test(k[k.length - 1])) k.pop();
var l = "";
var m = k[k.length - 1];
if (/^[A-Za-z]{2}$/.test(m)) { l = m.toUpperCase(); k.pop(); }
var n = k.filter(function (q) {
if (/^\d{5}-?\d{3}$/.test(q)) return false;
if (/^n?[ºo°]?\s*\d+$/i.test(q)) return false;
return true;
});
var o = n[n.length - 1] || k[k.length - 1] || "";
var p = o.match(/^(.+?)\s*[\/\-]\s*([A-Za-z]{2})$/);
if (p) { o = p[1].trim(); l = l || p[2].toUpperCase(); }
return { cidade: o, uf: l };
};
b.diasEntre = function (j, k) {
var l = Date.parse(j + "T12:00:00Z"), m = Date.parse(k + "T12:00:00Z");
if (isNaN(l) || isNaN(m)) return 0;
return Math.round((m - l) / 86400000);
};
b.lerClimaServidor = function (j) {
var k = j && j.clima;
if (!k || k.chuvaMm == null || !isFinite(Number(k.chuvaMm))) return null;
var l = k.codigo == null ? null : Number(k.codigo), m = Number(k.chuvaMm) || 0;
function n(o) { return o == null || !isFinite(Number(o)) ? null : Number(o); }
return {
data: k.data || null,
codigo: l,
descricao: l != null ? b.descreverWMO(l) : (m >= 0.2 ? "Chuva" : "Sem chuva"),
tempMax: n(k.tempMax),
tempMin: n(k.tempMin),
chuvaMm: m,
chuvaHoras: n(k.chuvaHoras) || 0,
ventoMax: n(k.ventoMax),
ventoUnidade: k.ventoUnidade || "km/h",
fonte: String(k.fonte || "servidor da RA"),
tipo: k.tipo || null,
aviso: k.aviso || "",
atribuicao: k.atribuicao || "",
horasCobertas: n(k.horasCobertas),
buscadoEm: null
};
};
b.textoClima = function (j) {
if (!j) return "Clima não registrado.";
var k = [j.descricao];
if (j.tempMin != null && j.tempMax != null) {
k.push("mín. " + b.numBR(j.tempMin) + " °C / máx. " + b.numBR(j.tempMax) + " °C");
}
if (Number(j.chuvaMm) > 0) {
k.push("chuva de " + b.numBR(j.chuvaMm) + " mm em " + b.numBR(j.chuvaHoras) + " h");
} else {
k.push("sem chuva registrada");
}
return k.join(" · ") + " (fonte: " + (j.fonte || "—") + ").";
};
function e(j, k) {
var l = {};
var m = k;
if (!m) {
var n = (typeof Orcamento !== "undefined") ? Orcamento : null;
if (n && typeof n.calcular === "function") { try { m = n.calcular(j); } catch (o) { m = null; } }
}
if (m && m.linhas && m.linhas.length) {
m.linhas.forEach(function (o) {
l[o.etapaIdx + "|" + o.itemIdx] = { numero: String(o.numero || ""), subEtapaId: o.subEtapaId || "" };
});
return l;
}
(j.etapas || []).forEach(function (o, p) {
var q = Array.isArray(o.subetapas) ? o.subetapas : [];
var r = {}, s = {}, t = {}, u = {}, v = 0;
q.forEach(function (y) { r[y.id] = true; s[y.id] = 0; });
(o.itens || []).forEach(function (y) {
if (y.subEtapaId && r[y.subEtapaId]) s[y.subEtapaId]++;
else v++;
});
var w = v;
q.forEach(function (y) {
if (s[y.id]) { w++; t[y.id] = (p + 1) + "." + w; }
u[y.id] = 0;
});
var x = 0;
(o.itens || []).forEach(function (y, z) {
var A = (y.subEtapaId && r[y.subEtapaId]) ? y.subEtapaId : "";
var B;
if (!A) { x++; B = (p + 1) + "." + x; }
else { u[A]++; B = t[A] + "." + u[A]; }
l[p + "|" + z] = { numero: B, subEtapaId: A };
});
});
return l;
}
b._numeracaoDoOrcamento = e;
b.atividadesDoOrcamento = function (j, k) {
var l = [];
if (!j || !j.etapas) return l;
var m = e(j, k);
j.etapas.forEach(function (n, o) {
(n.itens || []).forEach(function (p, q) {
var r = m[o + "|" + q] || { numero: (o + 1) + "." + (q + 1), subEtapaId: "" };
l.push({
origem: "orcamento",
refId: p.id || "",
etapa: n.nome || "",
etapaId: n.id || "",
subEtapaId: r.subEtapaId || "",
numero: r.numero,
descricao: p.descricao || "",
unidade: p.unidade || "",
qtdPrevista: Number(p.quantidade || p.qtd || 0),
codigo: p.codigo || ""
});
});
});
return l;
};
b.itemDaFonte = function (j) {
j = j || {};
var k = {
origem: j.origem || "", refId: j.refId || "", etapa: j.etapa || "", numero: j.numero || "",
descricao: j.descricao || "", unidade: j.unidade || "", qtdPrevista: j.qtdPrevista,
codigo: j.codigo || "", qtdExecutada: 0, situacao: "execucao"
};
if (j.etapaId) k.etapaId = String(j.etapaId);
if (j.subEtapaId) k.subEtapaId = String(j.subEtapaId);
if (j.cronoNoId) k.cronoNoId = String(j.cronoNoId);
return k;
};
b.atividadesDoCronograma = function (j, k) {
var l = [];
if (!j || !j.etapas) return l;
j.etapas.forEach(function (m, n) {
var o = true;
if (k && m.dataInicio && m.dataFim) {
o = (String(m.dataInicio) <= k && k <= String(m.dataFim));
}
if (!o) return;
l.push({
origem: "cronograma",
refId: m.id || String(n),
etapa: m.nome || m.titulo || "",
numero: String(n + 1),
descricao: m.nome || m.titulo || "",
unidade: "",
qtdPrevista: 0,
codigo: ""
});
});
return l;
};
b.atividadesDoLastPlanner = function (j, k) {
return (j || []).filter(function (l) {
return (!k || l.semana === k) && l.status !== "feito";
}).map(function (l) {
var m = {
origem: "lastplanner",
refId: l.id || "",
etapa: l.etapaNome || l.frente || "",
numero: "",
descricao: l.titulo || "",
unidade: "",
qtdPrevista: 0,
codigo: ""
};
if (l.etapaId) m.etapaId = String(l.etapaId);
if (l.cronoNoId) m.cronoNoId = String(l.cronoNoId);
return m;
});
};
b.atividadeAvulsa = function (j, k, l, m) {
return {
origem: "avulsa",
refId: "",
etapa: String(m || "").trim(),
numero: "",
descricao: String(j || "").trim(),
unidade: String(k || "").trim(),
qtdPrevista: Number(l || 0),
codigo: ""
};
};
b.ORIGENS = { orcamento: "Orçamento", cronograma: "Cronograma", lastplanner: "Last Planner", avulsa: "Cadastrada no diário" };
b.numeroSeq = function (j) {
var k = String(j == null ? "" : j).trim();
if (!k) return 0;
var l = /(\d+)/.exec(k);
return l ? parseInt(l[1], 10) || 0 : 0;
};
b.proximoNumero = function (j, k, l) {
var m = l || {};
var n = m.prefixo === undefined ? "RDO-" : m.prefixo;
var o = m.casas || 4;
var p = 0;
(j || []).forEach(function (s) {
if (!s) return;
if (String(s.obraId || "") !== String(k || "")) return;
var t = b.numeroSeq(s.numero);
if (t > p) p = t;
});
var q = p + 1;
var r = String(q);
while (r.length < o) r = "0" + r;
return n + r;
};
b.quantosNaObra = function (j, k) {
var l = 0;
(j || []).forEach(function (m) {
if (m && String(m.obraId || "") === String(k || "")) l++;
});
return l;
};
b.calcAvanco = function (j) {
var k = Number((j && j.qtdPrevista) || 0);
var l = Number((j && j.qtdExecutada) || 0);
if (k > 0) {
var m = (l / k) * 100;
return { pct: Math.max(0, Math.min(100, Math.round(m * 10) / 10)), derivada: true };
}
var n = Number((j && j.pctManual) || 0);
return { pct: Math.max(0, Math.min(100, n)), derivada: false };
};
b.ESTADOS = {
rascunho: { rotulo: "Rascunho", cor: "cinza", cliente: false },
em_aprovacao: { rotulo: "Aguardando aprovação", cor: "ambar", cliente: false },
em_revisao: { rotulo: "Revisão solicitada", cor: "vermelho", cliente: false },
aprovado: { rotulo: "Aprovado", cor: "verde", cliente: false },
publicado: { rotulo: "Publicado ao cliente", cor: "azul", cliente: true },
publicado_legado: { rotulo: "Publicado (diário antigo)", cor: "azul", cliente: true },
finalizado_legado: { rotulo: "Finalizado (diário antigo)", cor: "cinza", cliente: false }
};
var f = {
rascunho: { enviar: "em_aprovacao" },
em_aprovacao: { aprovar: "aprovado", revisar: "em_revisao" },
em_revisao: { enviar: "em_aprovacao" },
aprovado: { publicar: "publicado", revisar: "em_revisao" },
publicado: { despublicar: "aprovado" },
publicado_legado: { despublicar: "aprovado", revisar: "em_revisao" },
finalizado_legado: { enviar: "em_aprovacao", despublicar: "aprovado", revisar: "em_revisao" }
};
b.idDoUsuario = function (j) {
j = j || {};
return String(j.usuarioId || j.id || j.email || "");
};
b.autoriaIncerta = function (j) { return !String((j || {}).autorId || "").trim(); };
b.carimbarAutor = function (j, k) {
j = j || {};
if (b.autoriaIncerta(j)) j.autorId = b.idDoUsuario(k);
return j;
};
b.semOutroAprovador = function (j, k) {
var l = j || {};
if (l.papel === "usuario") return false;
var m = b.idDoUsuario(l), n = k || [];
for (var o = 0; o < n.length; o++) {
var p = n[o];
if (p && p.aprovador === true && String(p.id || p.login || "") !== m) return false;
}
return true;
};
b.podeAcao = function (j, k, l, m) {
var n = k || {}, o = l || {}, p = m || {};
var q = b.idDoUsuario(n);
var r = o.estado || "rascunho";
var s = (n.papel !== "usuario");
var t = s || n.aprovador === true;
var u = !!(o.autorId && q && String(o.autorId) === q);
var v = (r === "rascunho" || r === "em_revisao");
if (j === "enviar") return u || s || b.autoriaIncerta(o);
if (j === "aprovar") {
if (!t) return false;
if (!u) return true;
if (p.semOutroAprovador === true) return true;
if (p.exigirOutroAprovador === true) return false;
return s || n.autoAprovar === true;
}
if (j === "revisar") return t;
if (j === "publicar" || j === "despublicar") return s || n.publicaDiario === true;
if (j === "editar") {
if (r === "publicado") return false;
if (u && v) return true;
if (s) return true;
return false;
}
return false;
};
b.transicionar = function (j, k, l, m) {
var n = j || {}, o = m || {};
var p = b.estadoDe(n, o.temPortal);
var q = f[p] || {};
var r = q[k];
if (!r) return { ok: false, erro: "Não dá para " + k + " um diário " + ((b.ESTADOS[p] || {}).rotulo || p).toLowerCase() + "." };
if (!b.podeAcao(k, l, n, o)) {
return { ok: false, erro: k === "aprovar" && n.autorId && b.idDoUsuario(l) && String(n.autorId) === b.idDoUsuario(l)
? "Quem escreveu o diário não pode aprovar o próprio diário."
: "Seu perfil não tem permissão para " + k + " diários." };
}
if (k === "revisar" && !String(o.motivo || "").trim()) {
return { ok: false, erro: "Escreva o que precisa ser revisado — é essa mensagem que chega a quem redigiu." };
}
if (k === "enviar") {
var s = b.validar(n);
if (!s.ok) return { ok: false, erro: s.erros[0] };
}
return { ok: true, estado: r };
};
b.validar = function (j) {
var k = [];
j = j || {};
if (!j.obraId) k.push("Escolha a obra do diário.");
if (!j.data) k.push("Informe a data do diário.");
var l = (j.atividades && j.atividades.length) ||
(j.atividadesItens && j.atividadesItens.length) ||
String(j.atividadesTexto || "").trim();
if (!l) k.push("Um diário sem nenhuma atividade não registra nada — inclua ao menos uma.");
if (j.condicao === "impraticavel" && !String(j.ocorrencias || "").trim() && !(j.clima && Number(j.clima.chuvaMm) > 0)) {
k.push("Dia impraticável precisa de justificativa: descreva a ocorrência ou busque o clima do dia.");
}
return { ok: !k.length, erros: k };
};
b.TIPOS_OCORRENCIA = [
{ id: "pessoal", rotulo: "Pessoal" },
{ id: "equipamento", rotulo: "Equipamento" },
{ id: "instalacoes", rotulo: "Instalações" },
{ id: "cronograma", rotulo: "Cronograma" },
{ id: "qualidade", rotulo: "Qualidade" },
{ id: "fiscalizacao", rotulo: "Atendimento à fiscalização" },
{ id: "administracao", rotulo: "Administração" },
{ id: "meioambiente", rotulo: "Meio ambiente" },
{ id: "seguranca", rotulo: "Segurança do trabalho" }
];
b.IMPEDIMENTOS = [
{ id: "frente", rotulo: "Frente de serviço não liberada" },
{ id: "projeto", rotulo: "Projeto ou licença pendente" },
{ id: "material_cliente", rotulo: "Material de fornecimento do cliente" },
{ id: "terceiro", rotulo: "Falha de terceiro fora da nossa ingerência" },
{ id: "escassez", rotulo: "Escassez de material no mercado" },
{ id: "geologia", rotulo: "Dificuldade geológica ou hídrica" }
];
b.SITUACOES_SERVICO = [
{ id: "execucao", rotulo: "Em execução" },
{ id: "concluido", rotulo: "Concluído" },
{ id: "paralisado", rotulo: "Paralisado" },
{ id: "retrabalho", rotulo: "Retrabalho" },
{ id: "nao_previsto", rotulo: "Serviço não previsto" }
];
b.PERIODOS = [
{ id: "manha", rotulo: "Manhã" },
{ id: "tarde", rotulo: "Tarde" },
{ id: "noite", rotulo: "Noite" }
];
b.CONDICOES = [
{ id: "praticavel", rotulo: "Praticável" },
{ id: "parcial", rotulo: "Parcialmente praticável" },
{ id: "impraticavel", rotulo: "Impraticável" }
];
b.FUNCOES = ["Engenheiro", "Mestre de obras", "Encarregado", "Técnico de segurança",
"Apontador", "Pedreiro", "Servente", "Armador", "Carpinteiro", "Eletricista",
"Encanador", "Pintor", "Azulejista", "Operador de máquina", "Motorista", "Vigia"];
b.MO_DIRETA = { pedreiro: 1, servente: 1, armador: 1, carpinteiro: 1, eletricista: 1,
encanador: 1, pintor: 1, azulejista: 1, "operador de maquina": 1 };
b.ehMaoDeObraDireta = function (j) {
var k = String(j || "").toLowerCase()
.replace(/[áàâã]/g, "a").replace(/[éê]/g, "e").replace(/í/g, "i")
.replace(/[óôõ]/g, "o").replace(/ú/g, "u").replace(/ç/g, "c");
return !!b.MO_DIRETA[k];
};
b.totaisEfetivo = function (j) {
var k = { pessoas: 0, direta: 0, indireta: 0, terceiros: 0, horas: 0, horasExtras: 0, porFuncao: {} };
(j || []).forEach(function (l) {
if (!l) return;
var m = Number(l.qtd || 1);
var n = Number(l.horas || 0);
k.pessoas += m;
k.horas += n * m;
k.horasExtras += Number(l.horasExtras || 0) * m;
if (l.terceiro) k.terceiros += m;
else if (b.ehMaoDeObraDireta(l.funcao)) k.direta += m;
else k.indireta += m;
var o = l.funcao || "(sem função)";
k.porFuncao[o] = (k.porFuncao[o] || 0) + m;
});
return k;
};
b.totaisEquipamentos = function (j) {
var k = { itens: 0, hOperacao: 0, hOciosa: 0, hManutencao: 0, proprios: 0, alugados: 0 };
(j || []).forEach(function (m) {
if (!m) return;
var n = Number(m.qtd || 1);
k.itens += n;
k.hOperacao += Number(m.hOperacao || 0);
k.hOciosa += Number(m.hOciosa || 0);
k.hManutencao += Number(m.hManutencao || 0);
if (m.alugado) k.alugados += n; else k.proprios += n;
});
var l = k.hOperacao + k.hOciosa + k.hManutencao;
k.disponibilidade = l > 0 ? Math.round((k.hOperacao / l) * 1000) / 10 : null;
return k;
};
b.prazo = function (j, k) {
var l = j || {};
if (!l.inicio || !l.termino || !k) return null;
var m = b.diasEntre(l.inicio, l.termino);
var n = b.diasEntre(l.inicio, k);
if (m <= 0) return null;
return {
totalDias: m,
decorridoDias: Math.max(0, n),
aVencerDias: m - n,
pctDecorrido: Math.round((n / m) * 1000) / 10,
estourado: n > m
};
};
b.buracosNaSequencia = function (j, k) {
var l = (j || []).filter(function (r) { return r && (!k || r.obraId === k) && r.data; })
.map(function (r) { return r.data; }).sort();
if (l.length < 2) return [];
var m = [];
var n = Date.parse(l[0] + "T12:00:00Z");
var o = Date.parse(l[l.length - 1] + "T12:00:00Z");
var p = {}; l.forEach(function (r) { p[r] = 1; });
while (n <= o && m.length < 400) {
var q = new Date(n).toISOString().slice(0, 10);
if (!p[q]) m.push(q);
n += 86400000;
}
return m;
};
b.MAX_FOTOS = 20;
b.cabeFoto = function (j) {
var k = (j || []).length;
return { cabe: k < b.MAX_FOTOS, restam: Math.max(0, b.MAX_FOTOS - k) };
};
b.NOTA_MIN = 1;
b.NOTA_MAX = 5;
b.notaValida = function (j) {
var k = Number(j);
return !isNaN(k) && k >= b.NOTA_MIN && k <= b.NOTA_MAX;
};
b.mediaNotas = function (j) {
var k = (j || []).map(function (m) { return (m.avaliacao && m.avaliacao.nota) || null; })
.filter(function (m) { return b.notaValida(m); })
.map(Number);
if (!k.length) return { media: null, qtd: 0 };
var l = k.reduce(function (m, n) { return m + n; }, 0);
return { media: Math.round((l / k.length) * 10) / 10, qtd: k.length };
};
b.rankingObras = function (j, k) {
var l = {};
(j || []).forEach(function (n) {
if (!n.obraId) return;
(l[n.obraId] = l[n.obraId] || []).push(n);
});
var m = {};
(k || []).forEach(function (n) { m[n.id] = n.nome; });
return Object.keys(l).map(function (n) {
var o = b.mediaNotas(l[n]);
return { obraId: n, obra: m[n] || "(obra removida)", media: o.media, avaliacoes: o.qtd, diarios: l[n].length };
}).sort(function (n, o) {
if (n.media == null && o.media == null) return 0;
if (n.media == null) return 1;
if (o.media == null) return -1;
return o.media - n.media;
});
};
b.PORTAL_VERSAO = 2;
b.estadoDe = function (j, k) {
if (!j) return "rascunho";
if (j.estado) return j.estado;
if (!j.status || j.status === "rascunho") return "rascunho";
return k ? "publicado_legado" : "finalizado_legado";
};
b.podeIrAoPortal = function (j) {
var k = b.estadoDe(j, true);
return k === "publicado" || k === "publicado_legado";
};
b.efetivoResumo = function (j) {
var k = b.totaisEfetivo(j);
if (!k.pessoas) return "";
var l = [];
Object.keys(k.porFuncao).forEach(function (m) {
l.push(k.porFuncao[m] + " " + String(m).toLowerCase());
});
return l.join(" · ");
};
function g(j) {
if (!j) return null;
if (j.remoto && j.tenant) return { i: j.remoto, t: j.tenant, leg: j.leg || "" };
if (j.d) return { d: j.d, leg: j.leg || "" };
return null;
}
b.fotoDoPortal = g;
b.paraPortal = function (j, k) {
if (!j) return null;
var l = k || {};
var m = typeof l.rotClima === "function" ? l.rotClima : function (v) { return v || ""; };
var n = typeof l.rotCondicao === "function" ? l.rotCondicao : function (v) { return v || ""; };
var o = l.maxFotos || b.MAX_FOTOS;
var p = j.totaisEfetivo || b.totaisEfetivo(j.efetivo);
var q = j.totaisEquip || b.totaisEquipamentos(j.equipamentosItens);
var r = (j.efetivoDireto != null || j.efetivoIndireto != null)
? (Number(j.efetivoDireto || 0) + Number(j.efetivoIndireto || 0))
: p.pessoas;
if (!r && p.pessoas) r = p.pessoas;
var s = j.clima ? b.condicaoPorClima(j.clima, b.diaNaoTrabalhavel(j)) : null;
var t = (typeof Producao !== "undefined" && Producao.limparParaPortal)
? Producao.limparParaPortal(j.atividadesItens || [])
: (j.atividadesItens || []);
var u = {
v: b.PORTAL_VERSAO,
id: j.id || "",
numero: j.numero || "",
data: j.data || "",
climaManha: m(j.climaManha),
climaTarde: m(j.climaTarde),
condicao: n(j.condicao),
efetivo: r || "",
atividades: j.atividades || "",
ocorrencias: j.ocorrencias || "",
equipamentos: j.equipamentos || "",
responsavel: j.responsavel || "",
autor: j.autor || "",
fotos: (j.fotos || []).slice(0, o).map(g).filter(Boolean),
climaTexto: j.clima ? b.textoClima(j.clima) : "",
climaEvidencia: (s && s.motivo) || "",
climaCondicao: s ? s.condicao : "",
servicos: t.map(function (v) {
var w = b.calcAvanco(v);
var x = null;
if (l.rdos && typeof Avanco !== "undefined") {
x = Avanco.calcular({ rdos: l.rdos, obraId: j.obraId, data: j.data, rdoId: j.id, item: v });
}
return {
chave: (typeof Avanco !== "undefined" && Avanco.chaveServico) ? Avanco.chaveServico(v) : "",
numero: v.numero || "", descricao: v.descricao || "", etapa: v.etapa || "",
unidade: v.unidade || "", qtdPrevista: Number(v.qtdPrevista || 0),
qtdExecutada: Number(v.qtdExecutada || 0), pct: w.pct,
qtdAnterior: x ? x.anterior : null,
qtdAcumulada: x ? x.total : null,
qtdSaldo: x && x.temPrevisto ? x.saldo : null,
pctAcumulado: x && x.temPrevisto ? x.pctTotal : null,
situacao: v.situacao || "", situacaoRotulo: h(b.SITUACOES_SERVICO, v.situacao)
};
}),
efetivoResumo: b.efetivoResumo(j.efetivo),
efetivoTotais: { pessoas: p.pessoas, direta: p.direta, indireta: p.indireta,
terceiros: p.terceiros, horas: p.horas },
equipamentosLista: (j.equipamentosItens || []).map(function (v) {
return { tipo: v.tipo || "", qtd: Number(v.qtd || 1), hOperacao: Number(v.hOperacao || 0),
hOciosa: Number(v.hOciosa || 0), alugado: !!v.alugado };
}),
equipamentosDisponibilidade: q.disponibilidade,
ocorrenciasLista: (j.ocorrenciasItens || []).map(function (v) {
return { tipo: v.tipo || "", tipoRotulo: h(b.TIPOS_OCORRENCIA, v.tipo),
descricao: v.descricao || "", horasParadas: Number(v.horasParadas || 0) };
}),
semRestricoes: !!j.semRestricoes,
paralisacao: (j.paralisacao && j.paralisacao.houve) ? {
houve: true, inicio: j.paralisacao.inicio || "", fim: j.paralisacao.fim || "",
motivo: j.paralisacao.motivo || "", previsaoReinicio: j.paralisacao.previsaoReinicio || ""
} : null,
impedimentos: (j.impedimentos || []).map(function (v) { return h(b.IMPEDIMENTOS, v); }),
visitas: j.visitas || "",
acidenteHouve: !!String(j.acidente || "").trim(),
acidente: l.incluirAcidente ? (j.acidente || "") : "",
publicadoEm: j.publicadoEm || "",
aprovadoPor: j.aprovadoPor || "",
tour360Id: (j.tour360 && String(j.tour360.docTipo || "") === "tour360")
? String(j.tour360.docId || "") : ""
};
delete u.presenca; delete u.etapasDia;
return u;
};
function h(j, k) {
var l = "";
(j || []).forEach(function (m) { if (m.id === k) l = m.rotulo; });
return l || k || "";
}
b.fotosPublicadas = function (j) {
var k = {}, l = {};
(j || []).forEach(function (m) {
(m.fotos || []).forEach(function (n) {
if (n && n.i) { k[n.i] = 1; if (n.t) l[n.t] = 1; }
});
});
return { ids: Object.keys(k), tenants: Object.keys(l) };
};
function i(j, k) { return Object.prototype.hasOwnProperty.call(j, k); }
b.aplicarAvaliacoes = function (j, k) {
var l = [];
if (!j || !k) return l;
var m = {}, n = {};
j.forEach(function (o) {
if (!o) return;
if (o.id) m[o.id] = o;
if (o.numero && !n[o.numero]) n[o.numero] = o;
});
Object.keys(k).forEach(function (o) {
var p = k[o];
if (!p || !b.notaValida(p.nota)) return;
var q = i(m, o) ? m[o] : (i(n, o) ? n[o] : null);
if (!q) return;
var r = q.avaliacao || {};
if (Number(r.nota) === Number(p.nota) && (r.comentario || "") === (p.comentario || "")) return;
q.avaliacao = { nota: Number(p.nota), comentario: p.comentario || "", em: p.em || "" };
l.push(q);
});
return l;
};
b.CAMPOS_HERDADOS = ["obraId", "condicao", "terceiros", "efetivoDireto", "efetivoIndireto", "semRestricoes", "impedimentos", "impedimentosObs"];
b.basearEm = function (j, k) {
var l = j || {}, m = k || {}, n = {};
b.CAMPOS_HERDADOS.forEach(function (o) { if (l[o] !== undefined) n[o] = l[o]; });
n.efetivo = (l.efetivo || []).map(function (o) { return JSON.parse(JSON.stringify(o)); });
n.equipamentosItens = (l.equipamentosItens || []).map(function (o) { return JSON.parse(JSON.stringify(o)); });
n.atividadesItens = (l.atividadesItens || []).map(function (o) {
var p = JSON.parse(JSON.stringify(o));
["quantidade", "qtd", "qtdExecutada", "quantidadeExecutada", "percentual", "pct", "avanco"].forEach(function (q) {
if (p[q] !== undefined) p[q] = 0;
});
if (p.producao) p.producao = [];
if (p.situacao) p.situacao = "em_andamento";
return p;
});
if (m.semServicos) n.atividadesItens = [];
n.atividades = "";
n.estado = "rascunho";
n.status = "rascunho";
n.fotos = [];
n.baseadoEm = l.id || "";
n.baseadoEmNumero = l.numero || "";
delete n.presenca; delete n.etapasDia;
return n;
};
b.ultimoDaObra = function (j, k, l) {
var m = String(k || ""), n = null;
if (!m) return null;
(j || []).forEach(function (o) {
if (!o || String(o.obraId || "") !== m) return;
if (l && o.id === l) return;
if (!n) { n = o; return; }
var p = String(o.data || ""), q = String(n.data || "");
if (p > q || (p === q && String(o.numero || "") > String(n.numero || ""))) n = o;
});
return n;
};
if (typeof window !== "undefined") window.RDO = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : globalThis);
