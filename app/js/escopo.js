/*RA:85f41b419992908d02f7dff44b0ec774:349b9f0d5cde2b51ffa8458f81606868*/
(function (a) {
"use strict";
var b = {
"de": 1, "da": 1, "do": 1, "das": 1, "dos": 1, "e": 1, "a": 1, "o": 1, "as": 1, "os": 1,
"com": 1, "em": 1, "para": 1, "por": 1, "no": 1, "na": 1, "um": 1, "uma": 1, "ao": 1,
"tipo": 1, "ref": 1, "incl": 1, "incluso": 1, "qtd": 1, "total": 1, "x": 1
};
var c = {
"m2": "m²", "m²": "m²", "m3": "m³", "m³": "m³", "m": "m", "ml": "m",
"kg": "kg", "un": "un", "und": "un", "unid": "un", "pc": "un", "vb": "vb",
"cj": "cj", "l": "l", "t": "t", "h": "h", "dia": "dia"
};
var d = {
"tijolo": "bloco", "parede": "alvenaria", "muro": "alvenaria", "reboco": "emboco",
"massa": "emboco", "emboco": "emboco", "chapisco": "chapisco",
"salpico": "chapisco alvenaria",
"ceramica": "ceramico", "azulejo": "ceramico", "porcelanato": "porcelanato",
"pastilha": "pastilha", "textura": "textura", "grafiato": "textura",
"drywall": "acartonado", "divisoria": "divisoria",
"piso": "piso", "contrapiso": "contrapiso", "cimentado": "cimentado",
"granilite": "granilite", "vinilico": "vinilico", "laminado": "laminado",
"rodape": "rodape", "soleira": "soleira", "peitoril": "peitoril",
"intertravado": "intertravado", "bloquete": "intertravado",
"fundacao": "concreto", "sapata": "sapata", "baldrame": "baldrame",
"radier": "concreto", "broca": "estaca", "estaca": "estaca",
"viga": "concreto", "pilar": "concreto", "laje": "laje", "concretagem": "concreto",
"ferro": "armacao", "aco": "armacao", "vergalhao": "armacao", "armadura": "armacao",
"estribo": "armacao", "arranque": "armacao", "forma": "forma",
"escoramento": "escoramento", "graute": "graute", "grauteamento": "graute",
"telhado": "telha", "cobertura": "telha", "madeiramento": "trama",
"cumeeira": "cumeeira", "calha": "calha", "rufo": "rufo",
"forro": "forro", "gesso": "gesso",
"tinta": "tinta", "pintura": "tinta", "latex": "latex", "acrilica": "acrilica",
"selador": "selador", "verniz": "verniz", "esmalte": "esmalte",
"eletrica": "cabo", "fiacao": "cabo", "tomada": "tomada", "interruptor": "interruptor",
"disjuntor": "disjuntor", "eletroduto": "eletroduto", "conduite": "eletroduto",
"luminaria": "luminaria", "lampada": "lampada", "aterramento": "aterramento",
"haste": "haste", "quadro": "quadro",
"hidraulica": "tubo", "encanamento": "tubo", "tubulacao": "tubo", "pvc": "pvc",
"esgoto": "esgoto", "agua": "agua", "joelho": "joelho", "conexao": "conexoes",
"registro": "registro", "torneira": "torneira", "chuveiro": "chuveiro",
"ducha": "chuveiro", "ralo": "ralo", "sifao": "sifao",
"vaso": "bacia", "privada": "bacia", "bacia": "bacia", "mictorio": "mictorio",
"pia": "lavatorio", "louca": "sanitario", "tanque": "tanque",
"reservatorio": "reservatorio", "hidrometro": "hidrometro", "cavalete": "cavalete",
"janela": "janela", "porta": "porta", "portao": "portao", "vidro": "vidro",
"basculante": "basculante", "veneziana": "veneziana", "fechadura": "fechadura",
"dobradica": "dobradica", "corrimao": "corrimao", "grade": "grade",
"impermeabilizacao": "impermeabilizacao", "manta": "manta", "asfaltica": "manta",
"limpeza": "limpeza", "terraplanagem": "escavacao", "escavacao": "escavacao",
"vala": "vala", "aterro": "aterro", "reaterro": "reaterro",
"compactacao": "compactacao", "lastro": "lastro", "brita": "brita", "areia": "areia",
"sarjeta": "sarjeta", "calcada": "passeio", "passeio": "passeio",
"drenagem": "dreno", "dreno": "dreno", "alambrado": "alambrado", "cerca": "cerca",
"demolicao": "demolicao", "remocao": "remocao", "retirada": "remocao",
"entulho": "entulho", "cacamba": "entulho", "andaime": "andaime",
"tapume": "tapume", "barracao": "container", "container": "container", "placa": "placa",
"locacao": "locacao", "gabarito": "gabarito"
};
var e = {
SINONIMOS: d,
PACOTES: {
alvenaria: {
gatilhos: ["alvenaria", "parede", "bloco ceramico", "bloco de concreto", "tijolo"],
auxiliares: [
{ termo: "marcação de alvenaria", porque: "primeira fiada e locação — sempre precede a elevação" },
{ termo: "verga e contraverga em concreto", porque: "obrigatório sobre vãos de porta e janela" },
{ termo: "encunhamento de alvenaria", porque: "fecha a última fiada na viga; some do orçamento e vira aditivo" },
{ termo: "tela de amarração alvenaria estrutura", porque: "ligação da parede ao pilar" }
]
},
revestimentoParede: {
gatilhos: ["reboco", "emboco", "chapisco", "revestimento de parede", "massa unica"],
auxiliares: [
{ termo: "chapisco em parede", porque: "camada de aderência: sem ela o reboco descola" },
{ termo: "taliscamento e mestras", porque: "define prumo e espessura antes do reboco" }
]
},
piso: {
gatilhos: ["piso", "contrapiso", "porcelanato", "ceramica", "concreto usinado"],
auxiliares: [
{ termo: "regularização de base para piso", porque: "nivelamento sob o revestimento" },
{ termo: "junta de dilatação", porque: "pano grande sem junta trinca" },
{ termo: "rejuntamento", porque: "acabamento que fecha o serviço" }
]
},
pintura: {
gatilhos: ["pintura", "tinta acrilica", "latex", "esmalte"],
auxiliares: [
{ termo: "massa corrida em parede", porque: "regulariza antes da tinta" },
{ termo: "fundo selador acrilico", porque: "sela o substrato e reduz o consumo de tinta" },
{ termo: "lixamento de parede", porque: "preparo entre demãos" }
]
},
cobertura: {
gatilhos: ["telhado", "cobertura", "telha", "estrutura de madeira"],
auxiliares: [
{ termo: "estrutura de madeira para telhado", porque: "sustenta a telha" },
{ termo: "calha e rufo", porque: "sem eles a água entra na alvenaria" }
]
},
demolicao: {
gatilhos: ["demolicao", "remocao", "retirada"],
auxiliares: [
{ termo: "carga e transporte de entulho", porque: "o material demolido tem de sair da obra" },
{ termo: "caçamba para entulho", porque: "destinação do resíduo" }
]
}
},
NIVEIS: {
enxuto: { rotulo: "Enxuto", ajuda: "Só o que foi escrito — nada de auxiliares.", auxiliares: 0 },
padrao: { rotulo: "Padrão", ajuda: "O serviço mais os auxiliares que a boa técnica exige.", auxiliares: 2 },
completo: { rotulo: "Completo", ajuda: "Tudo: auxiliares, preparo e serviços de apoio.", auxiliares: 99 }
},
auxiliaresPara: function (f, g) {
var h = this.NIVEIS[g] || this.NIVEIS.padrao;
if (!h.auxiliares) return [];
var i = Util.normalizar(String(f || ""));
var j = [], k = {};
var l = this;
Object.keys(this.PACOTES).forEach(function (m) {
var n = l.PACOTES[m];
var o = n.gatilhos.some(function (p) { return i.indexOf(Util.normalizar(p)) >= 0; });
if (!o) return;
n.auxiliares.slice(0, h.auxiliares).forEach(function (p) {
var q = Util.normalizar(p.termo);
if (k[q]) return;
if (i.indexOf(q) >= 0) return;
k[q] = 1;
j.push({ termo: p.termo, porque: p.porque, pacote: m });
});
});
return j;
},
daMatriz: function (f, g) {
g = g || {};
var h = Array.isArray(f) ? f : [];
if (!h.length) return { ok: false, erro: "Planilha vazia." };
var i = function (C) {
if (C == null) return "";
if (typeof C === "object") return String(C.text || C.result || C.richText && C.richText.map(function (D) { return D.text; }).join("") || "");
return String(C);
};
var j = function (C) {
var D = (C && typeof C === "object") ? (C.result != null ? C.result : C.value) : C;
if (typeof D === "number") return isFinite(D) ? D : 0;
return Util.num(i(C));
};
var k = -1, l = -1, m = -1, n = -1;
for (var o = 0; o < Math.min(h.length, 25); o++) {
var p = h[o] || [];
for (var q = 0; q < p.length; q++) {
var r = Util.normalizar(i(p[q]));
if (k < 0 && /descri|servi|discrimina|especifica/.test(r)) { k = q; n = o; }
if (l < 0 && /^(qtd|quant)/.test(r)) { l = q; n = o; }
if (m < 0 && /^(un|und|unid)/.test(r)) { m = q; n = o; }
}
if (k >= 0 && l >= 0) break;
}
if (k < 0) {
var s = {}, t = -1, u = 0;
h.slice(0, 60).forEach(function (C) {
(C || []).forEach(function (D, E) {
var F = i(D); if (F.length > 12 && !/^\d/.test(F)) s[E] = (s[E] || 0) + 1;
});
});
Object.keys(s).forEach(function (C) { if (s[C] > u) { u = s[C]; t = +C; } });
k = t;
}
if (k < 0) return { ok: false, erro: "Não achei uma coluna de descrição nesta planilha." };
var v = [], w = 0;
for (var x = (n >= 0 ? n + 1 : 0); x < h.length; x++) {
var y = h[x] || [];
var z = i(y[k]).trim();
if (z.length < 4) { w++; continue; }
if (/^(total|subtotal|etapa|item)\b/i.test(z)) { w++; continue; }
var A = l >= 0 ? j(y[l]) : 0;
var B = m >= 0 ? i(y[m]).trim() : "";
v.push({ descricao: z, quantidade: A, unidade: B,
texto: z + (A > 0 ? " " + String(A).replace(".", ",") + (B ? " " + B : "") : "") });
}
if (!v.length) return { ok: false, erro: "Nenhuma linha de serviço reconhecida nesta planilha." };
return { ok: true, linhas: v, texto: v.map(function (C) { return C.texto; }).join("\n"),
colunas: { descricao: k, quantidade: l, unidade: m }, ignoradas: w };
},
deTextos: function (f, g) {
g = g || {};
var h = Array.isArray(f) ? f : String(f || "").split(/\r?\n/);
var i = [], j = {};
var k = /([0-9]{1,3}(?:\.[0-9]{3})*(?:,[0-9]+)?|[0-9]+(?:[.,][0-9]+)?)\s*m\s*(?:²|2\b)/i;
h.forEach(function (m) {
var n = String(m == null ? "" : m).replace(/\s+/g, " ").trim();
if (n.length < 3 || n.length > 160) return;
var o = n.match(k);
if (!o) return;
var p = Util.num(o[1]);
if (!(p > 0) || p > 100000) return;
var q = n.slice(0, o.index).replace(/[=:\-–—.]+\s*$/, "").replace(/\b(a|área|area)\s*$/i, "").trim();
if (q.length < 3) return;
var r = Util.normalizar(q) + "|" + p.toFixed(2);
if (j[r]) return;
j[r] = 1;
i.push({ ambiente: q, area: Math.round(p * 100) / 100, origem: n });
});
if (!i.length) return { ok: false, erro: "Não achei ambientes com área escrita (ex.: \"SALA 12,50 m²\")." };
var l = i.reduce(function (m, n) { return m + n.area; }, 0);
return {
ok: true, ambientes: i,
total: Math.round(l * 100) / 100,
texto: i.map(function (m) {
return m.ambiente + " " + String(m.area).replace(".", ",") + " m2";
}).join("\n")
};
},
daPlantaDXF: function (f, g) {
if (!f || !f.textos) return { ok: false, erro: "DXF sem textos legíveis." };
var h = this.deTextos(f.textos.map(function (i) { return i.txt; }), g);
if (h.ok) {
h.layers = Object.keys(f.layers || {}).slice(0, 40);
h.unidade = f.unidade || null;
}
return h;
},
analisar: function (f, g) {
var h = String(f || "").split(/\r?\n/);
var i = [];
for (var j = 0; j < h.length; j++) {
var k = h[j].trim();
if (!k) continue;
i.push(this.analisarLinha(k, g));
}
return i;
},
analisarLinha: function (f, g) {
var h = Util.normalizar(f);
h = h.replace(/(\d)([a-z])/g, "$1 $2");
var i = h.split(" ").filter(Boolean);
var j = 1, k = false;
var l = f.match(/(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)/);
if (l) { j = Util.num(l[1]) || 1; k = true; }
var m = null, n = -1;
for (var o = 0; o < i.length; o++) {
if (c[i[o]]) { m = c[i[o]]; n = o; break; }
}
if (n > 0 && /^\d/.test(i[n - 1])) {
var p = Util.num(i[n - 1]);
if (p > 0) { j = p; k = true; }
}
var q = [];
for (var r = 0; r < i.length; r++) {
var s = i[r];
if (/^\d/.test(s)) continue;
if (c[s]) continue;
if (b[s]) continue;
if (s.length < 3) continue;
var t = String(d[s] || s).split(/\s+/);
for (var u = 0; u < t.length; u++) {
if (t[u]) q.push(t[u]);
}
}
var v = (f.match(/\b(\d{5,7})\b/) || [])[1];
if (v && new RegExp("\\b(?:NBR|NM|ISO|ABNT|DIN|ASTM|NR|EB|MB)\\s*[:.\\-]?\\s*" + v + "\\b", "i").test(f)) {
v = null;
}
var w = v ? this._obter(v) : null;
if (w) {
var x = w.item;
return this._linha(f, j, m || x.unidade, q,
[{ item: x, fonte: w.fonte, confianca: 100, motivo: "código informado" }], "ok");
}
var y = [];
if (q.length) {
var z = this._buscar(q.join(" "), 8, g);
y = z.map(function (B) {
return { item: B.item, fonte: B.fonte || "SINAPI", confianca: e._confianca(q, m, B.item), motivo: "busca por termos" };
}).sort(function (B, C) { return C.confianca - B.confianca; }).slice(0, 3);
}
var A = y.length ? "ok" : "pendente";
return this._linha(f, j, m, q, y, A, k);
},
_confianca: function (f, g, h) {
var i = Util.normalizar(h.descricao);
var j = 0;
for (var k = 0; k < f.length; k++) {
if (i.indexOf(f[k]) > -1) j++;
}
var l = f.length ? j / f.length : 0;
var m = function (p) { return (typeof Util !== "undefined" && Util.unidadeChave) ? Util.unidadeChave(p) : String(p || "").toLowerCase(); };
var n = (g && m(h.unidade) === m(g)) ? 0.2 : 0;
var o = Math.min(1, l * 0.8 + n);
return Math.round(o * 100);
},
sugerirBusca: function (f, g, h, i) {
h = h || 3; i = i == null ? 40 : i;
var j = String(f || "").trim();
var k = { termos: [], specs: [], sugestoes: [] };
if (j.length < 2 || typeof g !== "function") return k;
var l = Util.normalizar(j).replace(/(\d)([a-z])/g, "$1 $2");
var m = [], n = /(\d+(?:[.,]\d+)?)\s+(cm|mm|mpa|pol)(?=\s|$)/g, o;
while ((o = n.exec(l)) !== null) m.push(o[1].replace(",", ".") + o[2]);
var p = l.replace(n, " ");
var q = [];
p.split(" ").forEach(function (x) {
if (!x || /^\d/.test(x) || c[x] || b[x] || x.length < 3 || /^(nbr|abnt|norma|iso)$/.test(x)) return;
String(d[x] || x).split(/\s+/).forEach(function (y) { if (y && q.indexOf(y) < 0) q.push(y); });
});
var r = (j.match(/\b(\d{5,7})\b/) || [])[1];
if (r && new RegExp("\\b(?:NBR|NM|ISO|ABNT|DIN|ASTM|NR|EB|MB)\\s*[:.\\-]?\\s*" + r + "\\b", "i").test(j)) r = null;
var s = r ? this._obter(r) : null;
if (s) return { termos: q, specs: m, sugestoes: [{ item: s.item, fonte: s.fonte, tipo: (s.item && s.item.tipoItem === "insumo") ? "insumo" : "composicao", confianca: 100, nivel: this.nivel(100), motivo: "código informado" }] };
var t = q.concat(m);
if (!t.length) return k;
var u = {}, v = [];
[j, t.join(" "), q.join(" ")].forEach(function (x) {
if (!x) return;
var y = [];
try { y = g(x) || []; } catch (z) { y = []; }
y.forEach(function (z) {
if (!z || !z.item) return;
var A = String(z.fonte) + "|" + String(z.item.codigo);
if (u[A]) return; u[A] = 1; v.push(z);
});
});
var w = v.map(function (x, y) {
var z = Util.normalizar(x.item.descricao || "").replace(/(\d)\s+(cm|mm|mpa|pol)\b/g, "$1$2");
var A = [], B = [];
t.forEach(function (D) { (z.indexOf(D) > -1 ? A : B).push(D); });
var C = Math.round(A.length / t.length * 90 + (x.tipo === "insumo" ? 0 : 10));
return { item: x.item, fonte: x.fonte, tipo: x.tipo, label: x.label, cor: x.cor, confianca: Math.min(100, C), nivel: e.nivel(C), _i: y,
motivo: (A.length ? "casa: " + A.join(", ") : "") + (B.length ? (A.length ? "; " : "") + "falta: " + B.join(", ") : "") };
}).filter(function (x) { return x.confianca >= i; });
w.sort(function (x, y) { return (y.confianca - x.confianca) || (x._i - y._i); });
return { termos: q, specs: m, sugestoes: w.slice(0, h).map(function (x) { delete x._i; return x; }) };
},
nivel: function (f) {
if (f >= 70) return { rotulo: "Alta", cor: "verde" };
if (f >= 40) return { rotulo: "Média", cor: "amarelo" };
return { rotulo: "Baixa", cor: "vermelho" };
},
descricaoLimpa: function (f) {
var g = String(f || "")
.replace(/^\s*\[[^\]]*\]\s*/, "")
.replace(/(^|\s)(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)\s*(m2|m²|m3|m³|ml|m|kg|un|und|unid|p[cç]|vb|cj|l|t|h|dias?)(?=\s|$|[.,;:])/i, " ")
.replace(/\s+/g, " ").trim();
return g.length >= 3 ? g : String(f || "").trim();
},
dividirEmBlocos: function (f, g) {
g = g || 6000;
var h = String(f || "").split(/\r?\n/), i = [], j = "";
function k() { if (j.replace(/\s+/g, "")) i.push(j.trim()); j = ""; }
for (var l = 0; l < h.length; l++) {
var m = h[l];
while (m.length > g) {
var n = m.lastIndexOf(". ", g); if (n < g * 0.5) n = g;
k(); i.push(m.slice(0, n + 1).trim()); m = m.slice(n + 1);
}
if ((j + "\n" + m).length > g) k();
j += (j ? "\n" : "") + m;
}
k();
return i;
},
_linha: function (f, g, h, i, j, k, l) {
return {
textoOriginal: f,
descricao: this.descricaoLimpa(f),
quantidade: g,
qtdInferida: !l,
unidade: h,
termos: i,
candidatos: j,
escolhido: j.length ? 0 : -1,
status: k
};
},
_buscar: function (f, g, h) {
var i = (h && h.excluirFontes && h.excluirFontes.length) ? h.excluirFontes : null;
if (typeof Bases !== "undefined" && Bases.buscar) {
if (!i) return Bases.buscar(f, g || 8);
return Bases.buscar(f, { max: g || 8, excluirFontes: i });
}
if (typeof Sinapi !== "undefined" && Sinapi.buscar) {
for (var j = 0; i && j < i.length; j++) {
if (String(i[j]).toUpperCase() === "SINAPI") return [];
}
return Sinapi.buscar(f, { max: g || 8 }).map(function (k) { return { item: k, fonte: "SINAPI" }; });
}
return [];
},
_obter: function (f) {
if (typeof Sinapi !== "undefined" && Sinapi.obter) {
var g = Sinapi.obter(f);
if (g) return { item: g, fonte: "SINAPI" };
}
if (typeof Bases !== "undefined" && Bases.obter) {
var h = Bases.obter(f);
if (h) {
var i = h.baseFonte || "OUTRA";
if (i === "OUTRA" && Bases.lista) {
var j = Bases.lista() || [];
for (var k = 0; k < j.length; k++) {
var l = j[k] && j[k].fonte;
if (l && l !== "SINAPI" && Bases.obter(l, f)) { i = l; break; }
}
}
return { item: h, fonte: i };
}
}
return null;
},
analisarItensIA: function (f, g) {
var h = this, i = [];
(f || []).forEach(function (j) {
if (!j || !Util.naoVazio(j.descricao)) return;
var k = h.analisarLinha(String(j.descricao), g);
var l = Util.num(j.quantidade); if (l > 0) { k.quantidade = l; k.qtdInferida = false; }
if (Util.naoVazio(j.unidade)) k.unidade = j.unidade;
k.etapaSugerida = j.etapa || "";
k.descricao = String(j.descricao);
if (Util.naoVazio(j.observacao)) k.observacao = String(j.observacao);
k.textoOriginal = (j.etapa ? "[" + j.etapa + "] " : "") + j.descricao;
i.push(k);
});
return i;
}
};
a.Escopo = e;
})(window);
