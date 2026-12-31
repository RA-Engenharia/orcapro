/*RA:377412ac8dae54541b5e686d7395b805:5ea665afb24e08a1cf4df29ae6513367*/
(function (a) {
"use strict";
function b(w, x) {
var y = a.Arred || (typeof require === "function" ? (function () { try { return require("./arredondamento.js"); } catch (B) { return null; } })() : null);
if (y && y.valor) return y.valor(w, x === "nenhum" ? "nenhum" : (x === "arred2" ? "arred2" : "truncar2"));
var z = Number(w) || 0;
if (x === "nenhum") return z;
var A = Number((z * 100).toPrecision(15));
return (x === "arred2" ? Math.round(A) : Math.floor(A + 1e-9)) / 100;
}
var c = [
"un", "m", "m²", "m³", "kg", "h", "vb", "cj", "pç", "par", "jg", "pt",
"cm", "cm²", "cm³", "mm", "dm²", "dm³", "km", "ha", "are",
"g", "t", "L", "ml", "kWh",
"min", "dia", "mês", "ano",
"chp", "chi",
"cx", "fd", "br", "bd", "pct", "sc", "saco", "rl", "rolo", "gl", "lata",
"dz", "kit", "cento", "mil", "%", "u",
"ciclo", "quadra", "imóvel", "tb", "pa",
"t·km", "m³·km", "m²·km", "m·km", "kg·km", "L·km", "un·km",
"un·mês", "m²·mês", "m³·mês", "m·mês", "h·mês",
"un·dia", "m·dia", "m²·dia", "m³·dia", "pt·dia",
"m/mês", "m²/mês", "m³/mês", "un/dia", "m/dia", "m²/dia", "m³/dia", "h/dia",
"pt/dia", "pç/dia"
];
function d(w) {
var x = a.Util || (typeof require === "function" ? (function () { try { return require("./util.js"); } catch (B) { return null; } })() : null);
if (x && x.unidadeChave) return x.unidadeChave(w);
var y = /[\/]/.test(String(w == null ? "" : w));
var z = n(w).replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
var A;
do { A = z; z = z.replace(/([a-z0-9])x([a-z0-9])/g, "$1$2"); } while (z !== A);
if (z === "und" || z === "unid" || z === "uni" || z === "unidade") return "un";
if (z === "ms" || z === "mes") return "mes";
if (z === "hora" || z === "hr") return "h";
return y ? z + "/" : z;
}
var e = null;
function f() {
if (e) return e;
e = {};
for (var w = 0; w < c.length; w++) {
var x = c[w];
e[d(x)] = 1;
e["cru:" + n(x).replace(/\s+/g, "")] = 1;
}
return e;
}
var g = [
"ASSENTAMENTO DE TUBOS E PEÇAS", "ALVENARIA E VEDAÇÃO", "CONCRETO E ARMADURA",
"COBERTURA E TELHADO", "DEMOLIÇÃO E RETIRADA", "ESQUADRIAS E VIDROS",
"FUNDAÇÕES", "IMPERMEABILIZAÇÃO", "INSTALAÇÕES ELÉTRICAS",
"INSTALAÇÕES HIDROSSANITÁRIAS", "MOVIMENTO DE TERRA", "PAVIMENTAÇÃO",
"PINTURA E ACABAMENTO", "REVESTIMENTO", "SERVIÇOS PRELIMINARES",
"SERVIÇOS COMPLEMENTARES", "TRANSPORTE E CARGA", "OUTROS"
];
var h = [
[/(custos horarios|depreciacao|livro sinapi|juros, impostos)/, "OUTROS"],
[/(deteccao de incendio|alarme de incendio)/, "INSTALAÇÕES ELÉTRICAS"],
[/(^|[^a-z])(gas|incendio|hidrante|sprinkler|combate a incendio)([^a-z]|$)/, "INSTALAÇÕES HIDROSSANITÁRIAS"],
[/(agua fria|agua quente|esgoto|aguas pluviais|hidraulic|hidrossanitar|sanitari|loucas e metais|louca|valvula|registro|reservacao|recalque|[^a-z]pex[^a-z]|[^a-z]ppr[^a-z]|[^a-z]cpvc[^a-z]|caixa d.?agua|caixas de agua|ralo|sifao|fossa|sumidouro|hidrometro|sistemas de medicao|ponto de consumo|pontos de consumo)/, "INSTALAÇÕES HIDROSSANITÁRIAS"],
[/(instalacoes em cobre)/, "INSTALAÇÕES HIDROSSANITÁRIAS"],
[/(eletric|eletroduto|eletrocalha|disjuntor|contator|barramento|tomada|interruptor|cabo|quadro|poste|luminar|iluminac|lampada|spda|para.?raio|telefon|logic|cftv|antena|interfone|energia solar|fotovoltaic|transformador|subestacao|gerador)/, "INSTALAÇÕES ELÉTRICAS"],
[/(assentamento de tubo|rede de agua|redes de agua|rede de esgoto|redes de esgoto|[^a-z]pead[^a-z]|poco de visita|pocos de visita|boca de lobo|bocas de lobo|bueiro|drenagem|dreno|galeria|perfuracao horizontal|[^a-z]hdd[^a-z]|tunnel liner|caixas enterradas|caixa enterrada|dissipador)/, "ASSENTAMENTO DE TUBOS E PEÇAS"],
[/(escoramento.{0,12}vala|preparo de fundo de vala|escoramento de vala)/, "MOVIMENTO DE TERRA"],
[/(sinalizacao .{0,12}viaria|sinalizacao horizontal|sinalizacao vertical|faixa de pedestre|placa de transito|tachao|tacha refletiva)/, "PAVIMENTAÇÃO"],
[/(fundac|estaca|sapata|tubul|bloco de coroamento|broca|baldrame|radier|tirante|solo grampeado|grampo para solo)/, "FUNDAÇÕES"],
[/((^|[^a-z])(forma|formas)([^a-z]|$)|escoramento|cimbrament|concreto|armadura|armacao|aco para|laje|viga|pilar|estrutura de concreto|escada|pre.?moldad|premoldad)/, "CONCRETO E ARMADURA"],
[/(alvenaria|vedacao|bloco ceramic|bloco de concreto|divisoria|drywall|gesso acartonado|parede|muro|cobogo)/, "ALVENARIA E VEDAÇÃO"],
[/(cobertura|telhado|telha|trama|calha|rufo|cumeeira|domus|policarbonato)/, "COBERTURA E TELHADO"],
[/(esquadria|porta|janela|vidro|portao|gradil|corrimao|guarda.?corpo|veneziana|persiana|alcapao|brise)/, "ESQUADRIAS E VIDROS"],
[/(impermeabiliz|manta asfaltica|manta liquida)/, "IMPERMEABILIZAÇÃO"],
[/(revestiment|azulejo|ceramic|porcelanato|forro|gesso|massa unica|massa fina|monocapa|chapisco|emboco|reboco|argamassa|rodape|soleira|peitori|chapim|chapins|granito|marmore|pastilha|textura)/, "REVESTIMENTO"],
[/(pintura|tinta|verniz|esmalte|grafiato|selador|fundo preparador|caiacao)/, "PINTURA E ACABAMENTO"],
[/(paviment|calcada|meio.?fio|guia e sarjeta|sarjeta|asfalt|imprimac|[^a-z]cbuq[^a-z]|base e sub.?base|sub.?base|paralelepipedo|usinage|tratamento.{0,2} superficia|dispositivo.{0,4} auxiliar|viario|acessibilidade|podotatil)/, "PAVIMENTAÇÃO"],
[/(escavac|aterro|terraplen|movimento de terra|reaterro|compactac|desmonte|corte de solo|regularizacao de terreno|supressao vegetal|dragagem|esgotamento de vala|rebaixamento|lencol freatico)/, "MOVIMENTO DE TERRA"],
[/(piso|contrapiso|lastro)/, "PAVIMENTAÇÃO"],
[/(demoli|retirada|remocao|desmontagem)/, "DEMOLIÇÃO E RETIRADA"],
[/(transporte|carga e descarga|mobilizac|desmobilizac|movimentacao de material)/, "TRANSPORTE E CARGA"],
[/(canteiro|tapume|barracao|placa de obra|locacao de obra|ligacao provisoria|servicos preliminares|protecao coletiva|[^a-z]epi[^a-z]|[^a-z]epc[^a-z]|sinalizacao|seguranca|grua|cremalheira)/, "SERVIÇOS PRELIMINARES"],
[/(limpeza|paisagism|grama|jardim|mobiliario|bancada|rasgo|fixac|solda|estrutura metalica|serralheria|cerca|alambrado|protetor|peneiramento|ensacamento|parquinho|ginastica|quadra|playground|plataforma|elevador|elevatori)/, "SERVIÇOS COMPLEMENTARES"]
];
function i(w, x, y) {
var z = (x && x.sinonimos)
|| (a.Escopo && a.Escopo.SINONIMOS)
|| (typeof require === "function"
? (function () { try { return require("./escopo.js") && a.Escopo && a.Escopo.SINONIMOS; } catch (D) { return null; } })()
: null);
if (!z) return { texto: w, trocas: [] };
var A = String(w).split(/(\s+)/);
var B = [];
var C = A.map(function (D) {
if (/^\s*$/.test(D)) return D;
var E = n(D).replace(/[^a-z0-9]/g, "");
if (E && Object.prototype.hasOwnProperty.call(z, E) && z[E] !== E) {
if (y && !y(D)) return D;
B.push([D, z[E]]);
return z[E];
}
return D;
});
return { texto: B.length ? C.join("") : w, trocas: B };
}
var j = null, k = null;
function l(w, x) {
var y = n(w).replace(/[^a-z0-9]/g, "");
if (!y) return false;
if (k !== x) {
k = x;
j = {};
for (var z = 0; z < (x || []).length; z++) {
var A = n(x[z].descricao).split(/[^a-z0-9]+/);
for (var B = 0; B < A.length; B++) {
if (A[B]) j[A[B]] = 1;
}
}
}
return j[y] === 1;
}
function m(w) {
var x = String(w == null ? "" : w).toUpperCase();
if (g.indexOf(x) >= 0) return x;
var y = n(w);
if (!y) return "OUTROS";
for (var z = 0; z < h.length; z++) {
if (h[z][0].test(y)) return h[z][1];
}
return "OUTROS";
}
function n(w) {
w = String(w == null ? "" : w).toLowerCase();
try { w = w.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (x) {}
return w;
}
var o = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1, em: 1, com: 1, para: 1, a: 1, o: 1, na: 1, no: 1, por: 1, ou: 1, um: 1, uma: 1, af: 1 };
function p(w) {
return n(w).replace(/[^a-z0-9,.\s]/g, " ").split(/[\s,;\/]+/).filter(function (x) {
return x.length >= 3 && !o[x] && !/^\d+$/.test(x);
});
}
function q(w) {
var x = n(w).replace(/\s+/g, "");
if (x === "mo" || /mao|m\.o|encargo/.test(x)) return "MO";
if (x === "eq" || /equip/.test(x)) return "EQ";
return "MAT";
}
var r = {
limpeza: ["limpeza", "lavagem", "higienizacao", "varricao", "desinfeccao"],
remocao: ["demolicao", "demolicoes", "remocao", "retirada", "desmontagem", "extracao"],
manutencao: ["manutencao", "recuperacao", "reparo", "recomposicao", "reforma", "restauracao", "substituicao"],
transporte: ["transporte", "carga", "descarga", "movimentacao"],
locacao: ["locacao", "aluguel"],
ensaio: ["ensaio", "sondagem", "analise"]
};
var s = {
execucao: "executar o servico", limpeza: "limpeza", remocao: "demolicao/remocao",
manutencao: "manutencao/reparo", transporte: "transporte/carga",
locacao: "locacao", ensaio: "ensaio/sondagem"
};
function t(w) {
var x = n(w).replace(/[^a-z0-9\s]/g, " ").trim().split(/\s+/);
var y = x.length ? x[0] : "";
if (y) {
for (var z in r) {
if (r[z].indexOf(y) >= 0) return z;
}
}
return "execucao";
}
function u(w) {
var x = n(w).replace(/[^a-z0-9\s]/g, " ").trim().split(/\s+/)
.filter(function (z) { return z.length >= 3 && !o[z]; });
if (!x.length) return "";
for (var y in r) {
if (r[y].indexOf(x[0]) >= 0) return x.length > 1 ? x[1] : "";
}
return x[0];
}
var v = {
UNIDADES: c,
GRUPOS: g,
catDe: q,
grupoDoCriador: m,
gerarCodigo: function (w) {
var x = 0;
(w || []).forEach(function (z) {
var A = String(z || "").match(/^PROP-(\d{1,6})$/i);
if (A) { var B = parseInt(A[1], 10); if (B > x) x = B; }
});
var y = String(x + 1);
while (y.length < 4) y = "0" + y;
return "PROP-" + y;
},
SIGLAS: {
"ALVENARIA E VEDAÇÃO": "ALV", "ASSENTAMENTO DE TUBOS E PEÇAS": "TUB",
"CONCRETO E ARMADURA": "CON", "COBERTURA E TELHADO": "COB",
"DEMOLIÇÃO E RETIRADA": "DEM", "ESQUADRIAS E VIDROS": "ESQ",
"FUNDAÇÕES": "FUN", "IMPERMEABILIZAÇÃO": "IMP",
"INSTALAÇÕES ELÉTRICAS": "ELE", "INSTALAÇÕES HIDROSSANITÁRIAS": "HID",
"MOVIMENTO DE TERRA": "TER", "PAVIMENTAÇÃO": "PAV",
"PINTURA E ACABAMENTO": "PIN", "REVESTIMENTO": "REV",
"SERVIÇOS PRELIMINARES": "PRE", "SERVIÇOS COMPLEMENTARES": "COM",
"TRANSPORTE E CARGA": "TRA", "OUTROS": "GER"
},
gerarCodigoLegivel: function (w, x) {
var y = this.SIGLAS[String(w || "").toUpperCase()] || "GER";
var z = 0, A = new RegExp("^PROP-" + y + "-(\\d{1,4})$", "i");
(x || []).forEach(function (C) {
var D = String(C || "").match(A);
if (D) { var E = parseInt(D[1], 10); if (E > z) z = E; }
});
var B = String(z + 1);
while (B.length < 3) B = "0" + B;
return "PROP-" + y + "-" + B;
},
unidadeValida: function (w) {
var x = f(), y = d(w);
if (y && x[y] === 1) return true;
var z = n(w).replace(/\s+/g, "");
return !!z && x["cru:" + z] === 1;
},
unidadesSugeridas: function () { return c.slice(); },
custo: function (w, x) {
var y = 0, z = 0, A = 0, B = 0;
(w || []).forEach(function (C) {
var D = b((Number(C.coeficiente) || 0) * (Number(C.custoUnitario) || 0), x);
B += D;
var E = q(C.categoria);
if (E === "MO") y += D;
else if (E === "EQ") A += D;
else z += D;
});
return { total: b(B, x), mo: b(y, x), mat: b(z, x), eq: b(A, x) };
},
validar: function (w, x) {
x = x || {};
var y = [], z = [];
var A = String(w.codigo || "").trim();
if (!A) y.push("Código é obrigatório.");
else if ((x.codigosExistentes || []).some(function (G) { return n(G) === n(A); })) y.push("Código \"" + A + "\" já existe na base própria — os códigos nunca se repetem.");
else if (x.existeOficial) {
var B = x.existeOficial(A);
if (B) y.push("Código \"" + A + "\" já existe na base " + B + " — use um código próprio (ex.: PROP-0001) para não confundir com a composição oficial.");
}
if (String(w.descricao || "").trim().length < 10) y.push("Descrição muito curta — descreva o serviço com pelo menos 10 caracteres.");
if (!w.unidade) y.push("Unidade é obrigatória.");
else if (!this.unidadeValida(w.unidade)) z.push("Unidade \"" + w.unidade + "\" está fora do catálogo — confira se é isso mesmo (o catálogo tem un, m, m², m³, kg, h, cx, vb, cj, pç…).");
if (!w.grupo) y.push("Escolha o tipo/grupo do serviço.");
if (!w.metodo || ["truncar2", "arred2", "nenhum"].indexOf(w.metodo) < 0) y.push("Método de cálculo inválido.");
var C = w.insumos || [];
if (!C.length) y.push("A composição precisa de pelo menos 1 insumo.");
var D = false, E = {};
C.forEach(function (G, H) {
var I = "Insumo " + (H + 1) + " (" + (G.codigo || "sem código") + ")";
if (!G.codigo) { y.push(I + ": sem código."); return; }
var J = String(G.codigo) + "|" + String(G.unidade || "").toLowerCase().replace(/\s+/g, "");
if (E[J]) y.push(I + ": código repetido na composição.");
E[J] = 1;
var K = x.resolve ? x.resolve(G.codigo, G.fonte) : null;
if (x.resolve && !K) y.push(I + ": código não existe nas bases ativas — só entram insumos reais.");
var L = Number(G.coeficiente);
if (!(L > 0)) y.push(I + ": coeficiente deve ser maior que zero.");
if (!(Number(G.custoUnitario) > 0)) y.push(I + ": sem preço — informe a cotação antes de gravar (composição não nasce zerada).");
if (q(G.categoria) === "MO") D = true;
if (x.referencia && x.referencia.insumos) {
var M = null;
for (var N = 0; N < x.referencia.insumos.length; N++) {
if (String(x.referencia.insumos[N].codigo) === String(G.codigo)) { M = x.referencia.insumos[N]; break; }
}
if (M && Number(M.coeficiente) > 0 && L > 0) {
var O = L / Number(M.coeficiente);
if (O > 10 || O < 0.1) z.push(I + ": coeficiente " + L + " está " + (O > 10 ? "muito ACIMA" : "muito ABAIXO") + " da referência " + x.referencia.codigo + " (" + M.coeficiente + ") — confira a unidade/quantidade.");
}
}
});
if (w.maoDeObra && !D) z.push("Marcada como \"com mão de obra\", mas nenhum insumo é de mão de obra.");
if (!w.maoDeObra && D) z.push("Tem insumo de mão de obra, mas a marcação \"Mão de Obra\" está desligada.");
var F = this.custo(C, w.metodo || "truncar2");
if (!(F.total > 0)) y.push("O custo total ficou zerado — confira coeficientes e preços.");
return { ok: y.length === 0, erros: y, avisos: z, custo: F };
},
LIMIAR: { alta: 0.60, media: 0.35, minimo: 0.20 },
elaborar: function (w, x) {
x = x || {};
var y = String(w || "").trim();
if (y.length < 4) return { ok: false, erro: "Descreva o serviço com pelo menos 4 letras." };
var z = x.analitico || [];
if (!z.length) {
return { ok: false, erro: "A base analítica não está carregada — é dela que saem os insumos e os coeficientes reais." };
}
var A = i(y, x, function (W) {
return !l(W, z);
});
var B = this.analogasComDetalhe(y, z, 5);
var C = false;
if (A.trocas.length) {
var D = this.analogasComDetalhe(A.texto, z, 5);
var E = B.itens.length ? B.itens[0].score : -1;
var F = D.itens.length ? D.itens[0].score : -1;
if (F > E) { B = D; C = true; }
}
var G = B.itens;
var H = x.minimo != null ? x.minimo : this.LIMIAR.minimo;
if (!G.length || G[0].score < H) {
var I = B.descartados
? " Descartei " + B.descartados + " candidato(s) porque são de outra intenção (" +
B.exemplos.map(function (W) { return (s[W.intencao] || W.intencao); })
.filter(function (W, X, Y) { return Y.indexOf(W) === X; }).join(", ") +
") — você pediu " + (s[B.intencao] || B.intencao) + "."
: "";
return {
ok: false,
erro: "Não achei composição oficial parecida o bastante com \"" + y + "\". " +
"Monte manualmente ou descreva com os termos do serviço (material, espessura, aplicação)." + I,
intencao: B.intencao,
descartadosPorIntencao: B.descartados,
alternativas: G.slice(0, 3)
};
}
var J = G[0];
if (x.forcarReferencia) {
var K = G.filter(function (W) { return String(W.codigo) === String(x.forcarReferencia); })[0];
if (K) J = K;
}
var L = this.daReferencia(J._comp, { resolve: x.resolve });
var M = x.grupo || L.grupo || "";
M = m(M);
var N = x.unidade || L.unidade || J.unidade || "";
var O = J.score >= this.LIMIAR.alta ? "alta" : (J.score >= this.LIMIAR.media ? "media" : "baixa");
var P = u(y), Q = u(J.descricao);
var R = !P || !Q || P === Q ||
p(y).indexOf(Q) >= 0;
if (O === "alta" && !R) O = "media";
var S = {
codigo: this.gerarCodigoLegivel(M, x.codigosExistentes || []),
codigoSec: "",
descricao: y,
grupo: M,
unidade: String(N).toLowerCase(),
modeloRef: "SINAPI",
metodo: "truncar2",
maoDeObra: !!L.maoDeObra,
observacao: L.observacao || "",
insumos: L.insumos || []
};
var T = this.custo(S.insumos, S.metodo);
var U = [];
if (C && O === "alta") O = "media";
if (C) {
U.push("Procurei por " +
A.trocas.map(function (W) { return "\u201c" + W[1] + "\u201d"; }).join(" e ") +
" no lugar de " +
A.trocas.map(function (W) { return "\u201c" + W[0] + "\u201d"; }).join(" e ") +
" porque a busca com a sua palavra não achou nada melhor. " +
"Confira se é o mesmo serviço.");
}
if (O !== "alta") {
U.push("Semelhança " + (O === "media" ? "média" : "baixa") +
" com a referência " + J.codigo +
" — confira coeficiente por coeficiente antes de gravar.");
}
if (!R && P && Q) {
U.push("Você descreveu \"" + P + "\" e a referência é \"" + Q +
"\" — confira se é o mesmo serviço antes de gravar.");
}
if (B.descartados) {
U.push("Você pediu " + (s[B.intencao] || B.intencao) +
": deixei de fora " + B.descartados + " composição(ões) de outra intenção" +
(B.exemplos.length ? " (ex.: " + B.exemplos[0].codigo + " " +
String(B.exemplos[0].descricao).slice(0, 46) + "…)" : "") + ".");
}
var V = this.rotaDe(J, S, x);
if (V.tipo === "oficial") {
U.unshift("A composição oficial " + V.codigo + " já tem preço na base (" +
V.preco.toFixed(2).replace(".", ",") + "/" + (V.unidade || "un") +
") — usá-la vale mais que copiar: ela se atualiza sozinha a cada competência.");
} else if (V.tipo === "calculada") {
U.unshift("A base do estado não publica o preço fechado de " + V.codigo +
"; o custo abaixo é a soma dos insumos oficiais dela. " +
"Confira antes de usar em peça que vai a julgamento.");
} else if (V.tipo === "cotar") {
U.unshift("A base tem esta composição (" + V.codigo + ") com os coeficientes oficiais; " +
"o que falta é preço de " + V.faltam.length + " insumo(s) neste estado" +
(V.faltam.length ? " (ex.: " + String(V.faltam[0].descricao).slice(0, 44) + "…)" : "") +
". Cotar sai mais barato que remontar: a produtividade medida você mantém.");
}
return {
ok: true, comp: S, custo: T, rota: V,
referencia: { codigo: J.codigo, descricao: J.descricao, unidade: J.unidade, score: J.score },
confianca: O,
intencao: B.intencao,
descartadosPorIntencao: B.descartados,
alternativas: G.slice(1, 4),
aviso: U.join(" ")
};
},
FORMAS_COEF: {
porPeca: { rotulo: "Peças por m² (bloco, piso, telha)", campos: [
{ id: "largura", rotulo: "Largura da peça (m)" },
{ id: "altura", rotulo: "Altura da peça (m)" },
{ id: "perda", rotulo: "Perda (%)", padrao: 0 }
] },
consumo: { rotulo: "Consumo por unidade", campos: [
{ id: "consumo", rotulo: "Consumo por unidade de serviço" },
{ id: "perda", rotulo: "Perda (%)", padrao: 0 }
] },
produtividade: { rotulo: "Produtividade (mão de obra)", campos: [
{ id: "unidadesHora", rotulo: "Unidades por hora da equipe" },
{ id: "equipe", rotulo: "Pessoas na equipe", padrao: 1 }
] },
espessura: { rotulo: "Volume por espessura", campos: [
{ id: "espessura", rotulo: "Espessura (m)" },
{ id: "perda", rotulo: "Perda (%)", padrao: 0 }
] }
},
calcularCoeficiente: function (w, x) {
var y = this.FORMAS_COEF[w];
if (!y) return { ok: false, erro: "Forma de cálculo desconhecida." };
x = x || {};
var z = function (L, M) { var N = Number(String(x[L] == null ? "" : x[L]).replace(",", ".")); return (N > 0) ? N : (M != null ? M : 0); };
var A = function (L, M) { return b(L, "nenhum").toFixed(M == null ? 4 : M).replace(".", ","); };
var B = z("perda", 0), C = 0, D = "";
if (w === "porPeca") {
var E = z("largura"), F = z("altura");
if (!(E > 0 && F > 0)) return { ok: false, erro: "Informe largura e altura da peça." };
var G = 1 / (E * F);
C = G * (1 + B / 100);
D = "1 ÷ (" + A(E, 3) + " m × " + A(F, 3) + " m) = " + A(G, 2) + " peças/m²" +
(B > 0 ? "\ncom " + A(B, 1) + "% de perda = " + A(C, 4) : "");
} else if (w === "consumo") {
var H = z("consumo");
if (!(H > 0)) return { ok: false, erro: "Informe o consumo." };
C = H * (1 + B / 100);
D = "Consumo " + A(H, 4) + " por unidade" + (B > 0 ? "\ncom " + A(B, 1) + "% de perda = " + A(C, 4) : "");
} else if (w === "produtividade") {
var I = z("unidadesHora"), J = z("equipe", 1);
if (!(I > 0)) return { ok: false, erro: "Informe quantas unidades a equipe faz por hora." };
C = J / I;
D = J === 1
? "1 h ÷ " + A(I, 2) + " un/h = " + A(C, 4) + " h por unidade"
: A(J, 0) + " pessoa(s) ÷ " + A(I, 2) + " un/h = " + A(C, 4) + " h por unidade";
} else {
var K = z("espessura");
if (!(K > 0)) return { ok: false, erro: "Informe a espessura." };
C = K * (1 + B / 100);
D = "Espessura " + A(K, 3) + " m × 1 m² = " + A(K, 4) + " m³/m²" +
(B > 0 ? "\ncom " + A(B, 1) + "% de perda = " + A(C, 4) : "");
}
if (!(C > 0)) return { ok: false, erro: "A conta deu zero — confira os valores." };
return { ok: true, coeficiente: Math.round(C * 10000) / 10000, texto: D };
},
aplicarReforcoIA: function (w, x) {
var y = { comp: w && w.comp, usouIA: false, mudou: [] };
if (!w || !w.ok || !x) return y;
var z = x || {};
var A = String(z.referencia || "").trim();
if (A && w.referencia && A !== w.referencia.codigo) {
var B = (w.alternativas || []).filter(function (D) { return String(D.codigo) === A; });
if (B.length) { y.trocarPara = B[0]; y.usouIA = true; y.mudou.push("referencia"); }
}
var C = String(z.descricao || "").trim().replace(/\s+/g, " ");
if (C.length >= 10 && C.length <= 180 && !/^\d/.test(C)) {
y.comp = y.comp || {};
y.descricaoSugerida = C; y.usouIA = true; y.mudou.push("descricao");
}
return y;
},
intencaoDe: function (w) { return t(w); },
ROTULO_INTENCAO: s,
analogas: function (w, x, y, z) {
return this.analogasComDetalhe(w, x, y, z).itens;
},
analogasComDetalhe: function (w, x, y, z) {
z = z || {};
var A = t(w);
var B = p(w);
var C = { itens: [], intencao: A, descartados: 0, exemplos: [] };
if (!B.length || !x || !x.length) return C;
var D = {};
B.forEach(function (P) { D[P] = 1; });
var E = [], F = [];
for (var G = 0; G < x.length; G++) {
var H = x[G];
if (!H || !H.insumos || !H.insumos.length) continue;
var I = p(H.descricao);
if (!I.length) continue;
var J = 0, K = {};
for (var L = 0; L < I.length; L++) {
var M = I[L];
if (D[M] && !K[M]) { J++; K[M] = 1; }
}
if (!J) continue;
var N = t(H.descricao);
if (!z.semFiltro && N !== A) {
F.push({ codigo: H.codigo, descricao: H.descricao, intencao: N,
custoUnitario: H.custoUnitario,
score: J / Math.max(B.length, 3) + (J / Math.max(I.length, 3)) * 0.5 });
continue;
}
var O = J / Math.max(B.length, 3) + (J / Math.max(I.length, 3)) * 0.5;
E.push({ codigo: H.codigo, descricao: H.descricao, unidade: H.unidade, grupo: H.grupo || "", custoUnitario: H.custoUnitario, nInsumos: H.insumos.length, score: Math.round(O * 100) / 100, intencao: N, _comp: H });
}
E.sort(function (P, Q) { return Q.score - P.score; });
F.sort(function (P, Q) { return Q.score - P.score; });
return {
itens: E.slice(0, y || 5),
intencao: A,
descartados: F.length,
exemplos: F.slice(0, 3).map(function (P) {
return { codigo: P.codigo, descricao: P.descricao, intencao: P.intencao,
custoUnitario: P.custoUnitario };
})
};
},
rotaDe: function (w, x, y) {
y = y || {};
var z = String((w && w.codigo) || "");
var A = (w && w.unidade) || (x && x.unidade) || "";
if (z && typeof y.precoOficial === "function") {
var B = Number(y.precoOficial(z)) || 0;
if (B > 0) {
return { tipo: "oficial", codigo: z, descricao: (w && w.descricao) || "",
unidade: A, preco: B, faltam: [] };
}
}
var C = ((x && x.insumos) || []).filter(function (D) {
return !(Number(D.custoUnitario) > 0);
}).map(function (D) {
return { codigo: String(D.codigo), descricao: D.descricao || "",
unidade: D.unidade || "", coeficiente: Number(D.coeficiente) || 0 };
});
if (C.length) {
return { tipo: "cotar", codigo: z, descricao: (w && w.descricao) || "",
unidade: A, preco: 0, faltam: C };
}
if (z && ((x && x.insumos) || []).length
&& typeof y.precoOficial === "function") {
return { tipo: "calculada", codigo: z, descricao: (w && w.descricao) || "",
unidade: A, preco: 0, faltam: [] };
}
return { tipo: "propria", codigo: z, descricao: (w && w.descricao) || "",
unidade: A, preco: 0, faltam: [] };
},
rotaDoCodigo: function (w, x) {
x = x || {};
var y = String(w || "").trim();
if (!y) return { tipo: "propria", codigo: "", descricao: "", unidade: "", preco: 0, faltam: [] };
var z = null, A = x.analitico || [];
for (var B = 0; B < A.length; B++) {
if (String(A[B].codigo) === y) { z = A[B]; break; }
}
if (!z) {
if (typeof x.precoOficial === "function" && Number(x.precoOficial(y)) > 0) {
return { tipo: "oficial", codigo: y, descricao: "", unidade: "",
preco: Number(x.precoOficial(y)), faltam: [] };
}
return { tipo: "propria", codigo: y, descricao: "", unidade: "", preco: 0, faltam: [] };
}
return this.rotaDe(z, this.daReferencia(z, x), x);
},
daReferencia: function (w, x) {
x = x || {};
var y = String(x.fonte || "SINAPI").toUpperCase();
var z = y === "SINAPI" || y === "SINAPI_DES";
var A = 0;
var B = (w.insumos || []).filter(function (E) {
if (z) return true;
var F = !(Number(E.custoUnitario) > 0) && !(Number(E.custoTotal) > 0);
if (F) A++;
return !F;
});
var C = B.map(function (E) {
var F = (x.resolve && z) ? x.resolve(E.codigo, y) : null;
return {
codigo: E.codigo,
descricao: E.descricao,
unidade: E.unidade,
coeficiente: Number(E.coeficiente) || 0,
memoria: E.memoria || "",
custoUnitario: (F && Number(F.custoUnitario) > 0) ? Number(F.custoUnitario) : (Number(E.custoUnitario) || 0),
categoria: E.categoria || E.tipoInsumo || "",
tipo: E.tipo || "insumo",
fonte: y
};
});
var D = C.some(function (E) { return q(E.categoria) === "MO"; });
return {
unidade: w.unidade || "",
grupo: w.grupo || "",
maoDeObra: D,
insumos: C,
observacao: "Estrutura baseada na composição " + (y !== "SINAPI" ? y + " " : "") + w.codigo + " — " + String(w.descricao || "").slice(0, 90) + " (coeficientes oficiais; revise quantidades para o seu caso)." +
(A ? " " + A + " linha(s) sem custo na publicação do órgão não foram copiadas." : ""),
referenciaCodigo: w.codigo
};
}
};
if (typeof module !== "undefined" && module.exports) module.exports = v;
a.ComposicaoPropria = v;
})(typeof window !== "undefined" ? window : globalThis);
