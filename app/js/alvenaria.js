/*RA:67731a3d4a0db108ca5e8508fccfea33:237b47cf42232cbacb5348f3eada46a8*/
(function (a) {
"use strict";
function b(g) {
if (typeof g === "number") return isFinite(g) ? g : 0;
if (g == null) return 0;
var h = String(g).trim();
if (!h) return 0;
h = h.replace(/[^0-9.,\-]/g, "");
if (!h) return 0;
var i = h.indexOf(",") > -1, j = h.indexOf(".") > -1;
if (i && j) {
if (h.lastIndexOf(",") > h.lastIndexOf(".")) h = h.replace(/\./g, "").replace(",", ".");
else h = h.replace(/,/g, "");
} else if (i) {
h = (h.match(/,/g) || []).length > 1 ? h.replace(/,/g, "") : h.replace(",", ".");
} else if (j && (h.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(h)) h = h.replace(/\./g, "");
else { var k = h.lastIndexOf("."); h = h.slice(0, k).replace(/\./g, "") + "." + h.slice(k + 1); }
} else if (j && /^-?\d{1,3}(\.\d{3})+$/.test(h) && !/^-?0\./.test(h)) {
h = h.replace(/\./g, "");
}
var l = parseFloat(h);
return isFinite(l) ? l : 0;
}
function c(g) { return Math.round(b(g) * 1000) / 1000; }
function d(g) { return Math.round(b(g) * 10000) / 10000; }
function e() { return (typeof Blocos !== "undefined" && Blocos) || (a && a.Blocos) || null; }
var f = {
_deps: { Blocos: null },
B: function () { return this._deps.Blocos || e(); },
NORMAS: {
estrutural: "ABNT NBR 16868-1/2/3:2020 (substitui as canceladas NBR 15961 e NBR 15812)",
bloco: "ABNT NBR 6136",
modular: "ABNT NBR 15873",
vedacaoCeramica: "ABNT NBR 8545"
},
malha: function (g) {
var h = this.B(); if (!h) return null;
var i = h.familia(g); if (!i) return null;
var j = h.peca(g, "inteiro");
return {
familia: g,
horizontal: i.modulo,
vertical: c(j.a + h.JUNTA_PADRAO),
espessuraModular: c(j.l + h.JUNTA_PADRAO),
larguraBloco: j.l
};
},
conferirCota: function (g, h, i) {
i = i || {};
var j = this.malha(h);
if (!j) return { ok: false, motivo: "Família desconhecida." };
var k = b(g);
if (!(k > 0)) return { ok: false, motivo: "Medida precisa ser maior que zero." };
var l = i.tolerancia != null ? b(i.tolerancia) : 0.002;
var m = k / j.horizontal;
var n = Math.round(m);
var o = d(n * j.horizontal);
var p = d(k - o);
if (Math.abs(p) <= l) {
return { ok: true, modular: true, medida: d(k), modulos: n, malha: j.horizontal, ajuste: 0 };
}
var q = d(Math.floor(m) * j.horizontal), r = d(Math.ceil(m) * j.horizontal);
return {
ok: true, modular: false, medida: d(k), malha: j.horizontal,
maisProximo: o, ajuste: d(-p), ajusteMm: Math.round(-p * 1000),
abaixo: q, acima: r,
aviso: "A medida não é múltipla de " + Math.round(j.horizontal * 100) + " cm. " +
"O mais próximo é " + o.toFixed(2) + " m (" + (p > 0 ? "reduzir " : "aumentar ") + Math.abs(Math.round(p * 1000)) + " mm)."
};
},
conferirPeDireito: function (g, h) {
var i = this.malha(h);
if (!i) return { ok: false, motivo: "Família desconhecida." };
var j = b(g);
var k = j / i.vertical, l = Math.round(k);
var m = d(l * i.vertical);
var n = Math.abs(j - m) <= 0.002;
return {
ok: true, modular: n, altura: d(j), fiadas: l, malha: i.vertical,
maisProximo: m,
aviso: n ? "" : "Pé-direito de " + j.toFixed(2) + " m não fecha em fiadas inteiras. Use " + m.toFixed(2) + " m (" + l + " fiadas de 20 cm)."
};
},
validarAmarracao: function (g, h, i, j) {
j = j || {};
var k = this.B();
var l = k ? k.peca(i, "inteiro") : null;
if (!l) return { ok: false, motivo: "Família desconhecida." };
var m = Math.max(0.09, l.c / 4);
var n = this._juntasVerticais(g, j.junta);
var o = this._juntasVerticais(h, j.junta);
var p = [];
n.forEach(function (q) {
o.forEach(function (r) {
var s = Math.abs(q - r);
if (s < m - 1e-6) p.push({ x: c(q), xVizinha: c(r), defasagem: c(s) });
});
});
return {
ok: p.length === 0,
minimoExigido: c(m),
criterio: "defasagem >= max(9 cm; 1/4 do bloco = " + Math.round(l.c / 4 * 100) + " cm)",
juntasFiadaA: n.length, juntasFiadaB: o.length,
problemas: p,
aviso: p.length
? p.length + " junta(s) a prumo. Corrija a paginação, ou especifique tela de amarração a cada 2 fiadas, ou trate a parede como não estrutural."
: ""
};
},
_juntasVerticais: function (g, h) {
var i = this.B();
var j = h != null ? b(h) : (i ? i.JUNTA_PADRAO : 0.01);
var k = [], l = 0;
var m = (g && g.pecas) ? g.pecas : [];
m.forEach(function (n, o) {
for (var p = 0; p < n.qtd; p++) {
l = d(l + n.comprimento);
if (!(o === m.length - 1 && p === n.qtd - 1)) { k.push(l); l = d(l + j); }
}
});
return k;
},
verga: function (g, h, i) {
i = i || {};
var j = i.tipo || "estrutural";
var k = b(g);
if (!(k > 0)) return { ok: false, motivo: "Vão precisa ser maior que zero." };
var l = this.malha(h);
var m = j === "vedacao" ? 0.20 : (k <= 1.00 ? 0.15 : 0.30);
var n = c(k + 2 * m);
var o = l ? c(Math.ceil(n / l.horizontal - 1e-6) * l.horizontal) : n;
var p = {
ok: true, elemento: "verga", vao: c(k), tipo: j,
apoioCada: m, comprimento: n, comprimentoModular: o,
fonte: j === "vedacao" ? "NBR 8545 (20 cm de cada lado)" : "ABCP — 15 cm até 1,00 m; 30 cm acima",
nota: "Comprimento arredondado para " + o.toFixed(2) + " m, para fechar em canaleta inteira."
};
if (k > 2.40) {
p.viga = true;
p.aviso = "Vão de " + k.toFixed(2) + " m passa de 2,40 m: não é mais verga, tem de ser calculado como VIGA.";
}
return p;
},
contraverga: function (g, h, i) {
i = i || {};
var j = i.tipo || "estrutural";
var k = b(g);
if (!(k > 0)) return { ok: false, motivo: "Vão precisa ser maior que zero." };
var l = this.malha(h);
var m = j === "vedacao" ? 0.20 : 0.30;
var n = c(k + 2 * m);
var o = l ? c(Math.ceil(n / l.horizontal - 1e-6) * l.horizontal) : n;
return {
ok: true, elemento: "contraverga", vao: c(k), tipo: j,
apoioCada: m, comprimento: n, comprimentoModular: o,
fonte: j === "vedacao" ? "NBR 8545 (20 cm)" : "ABCP (30 cm de cada lado)",
nota: "Só sob janela. Porta não leva contraverga."
};
},
conferirApoioVerga: function (g, h, i, j) {
j = j || {};
var k = this.verga(h, i, j);
if (!k.ok) return k;
var l = b(g);
if (l >= k.apoioCada - 1e-6) return { ok: true, suficiente: true, apoioNecessario: k.apoioCada, apoioDisponivel: c(l) };
return {
ok: true, suficiente: false, apoioNecessario: k.apoioCada, apoioDisponivel: c(l),
acao: "grautear-encontro",
aviso: "Sobram só " + Math.round(l * 100) + " cm de apoio (precisa de " + Math.round(k.apoioCada * 100) + " cm). " +
"Lance ponto de graute no encontro das paredes e marque na elevação."
};
},
cintas: function (g, h, i, j) {
j = j || {};
var k = !!j.externa;
var l = !!j.curadoVapor;
var m = b(g), n = b(h);
var o = [];
o.push({
tipo: "respaldo", posicao: "última fiada", altura: c(n),
comprimento: c(m), obrigatoria: j.lajeConcretadaNoLocal !== false,
nota: j.lajeMacicaIcada
? "Laje pré-moldada içada: pode ir na penúltima fiada — e aí fica proibida qualquer concretagem no local."
: "Laje concretada no local exige cinta na última fiada."
});
var p = k ? (l ? 7.0 : 6.0) : (l ? 12.0 : 10.0);
if (m > p) {
o.push({
tipo: "intermediaria", posicao: "meia altura", altura: c(n / 2),
comprimento: c(m), armadura: "1 φ10",
motivo: "Parede " + (k ? "externa" : "interna") + " de " + m.toFixed(2) + " m passa do limite de " + p.toFixed(1) + " m."
});
}
return { ok: true, cintas: o, limiteAplicado: p, curadoVapor: l };
},
juntaControle: function (g, h, i) {
i = i || {};
var j = !!i.externa;
var k = b(g);
var l = j ? 6.0 : 10.0;
if (i.armaduraHorizontal) l = j ? 9.0 : 15.0;
var m = 1;
if (i.comAbertura && !i.curadoVapor) m = 0.70;
else if (i.comAbertura) m = 0.85;
else if (!i.curadoVapor) m = 0.80;
var n = c(l * m);
var o = k > n ? Math.floor(k / n) : 0;
var p = [];
for (var q = 1; q <= o; q++) p.push(c(q * (k / (o + 1))));
return {
ok: true, comprimento: c(k), limite: n, base: l, fator: m,
necessarias: o, posicoes: p, espessuraJunta: 0.010,
nota: o ? "Interromper 50% da armadura horizontal na junta. Manter 10 mm, sem quebrar a modulação." : "Comprimento dentro do limite: não precisa de junta de controle."
};
},
juntaDilatacao: function (g) {
var h = b(g);
return {
ok: true, dimensao: c(h), limite: 24.0,
necessaria: h > 24.0,
aviso: h > 24.0 ? "A edificação passa de 24 m em planta: prever junta de dilatação." : ""
};
},
armaduraConstrutiva: function (g) {
g = g || {};
var h = b(g.pavimentos) || 1;
var i = [];
(g.cantosExternos || []).forEach(function (j, k) { i.push({ tipo: "canto externo", ref: j, barras: 1, bitola: 10 }); });
(g.reentrancias || []).forEach(function (j) { i.push({ tipo: "reentrância", ref: j, barras: 1, bitola: 10 }); });
if (h > 5) {
(g.encontrosPrincipais || []).forEach(function (j) { i.push({ tipo: "encontro de paredes principais", ref: j, barras: 1, bitola: 10 }); });
(g.paredesLongas || []).forEach(function (j) { i.push({ tipo: "parede > 3,5 m", ref: j, barras: 1, bitola: 10 }); });
(g.paredesIsoladas || []).forEach(function (j) { i.push({ tipo: "parede isolada sem travamento", ref: j, barras: 1, bitola: 10 }); });
}
return {
ok: true, pavimentos: h, pontos: i, total: i.length,
regra: "1 φ10 grauteado por ponto. Uma barra por furo — se o cálculo pedir mais, verificar As,máx (8% da área grauteada).",
fonte: "ABCP / NBR 16868-1:2020, 12.3"
};
},
AREA_FURO: { "29": 0.0075, "39-14": 0.0115, "39-19": 0.0190 },
grauteVertical: function (g, h, i, j) {
j = j || {};
var k = j.areaFuro != null ? b(j.areaFuro) : this.AREA_FURO[i];
if (!(k > 0)) return { ok: false, motivo: "Informe a área do furo do bloco do seu fornecedor." };
var l = Math.max(0, Math.round(b(g)));
var m = b(h);
return {
ok: true, furos: l, altura: c(m), areaFuro: k,
volume: d(l * k * m),
derivado: j.areaFuro == null,
fonte: j.areaFuro == null ? "Área do furo derivada da Figura 6.3 do livro da ABCP — sobrescreva com a ficha do seu fornecedor." : "Área informada pelo usuário.",
nota: "Prever bloco com janela de limpeza na 1ª fiada dos furos grauteados; limpeza a cada ~6 fiadas."
};
},
grauteHorizontal: function (g, h) {
var i = b(g);
var j = b(h) >= 14 ? 0.021 : 0.011;
return {
ok: true, metros: c(i), coeficiente: j, volume: d(i * j),
fonte: "SINAPI — 0,021 m³/m para canaleta de 14/15 cm; 0,011 m³/m para 9/10 cm."
};
},
EMENDA: { 15: 53, 20: 43.7, 25: 37.7 },
MASSA_LINEAR: { 5.0: 0.154, 6.3: 0.245, 8.0: 0.395, 10.0: 0.617, 12.5: 0.963, 16.0: 1.578, 20.0: 2.466 },
aco: function (g, h, i) {
i = i || {};
var j = b(i.fckGraute) || 20;
var k = b(h);
var l = this.MASSA_LINEAR[k];
if (!l) return { ok: false, motivo: "Bitola " + k + " mm não está na tabela. Informe a massa linear." };
var m = b(g);
var n = Math.max(0, Math.round(b(i.emendas) || 0));
var o = this.EMENDA[j] || this.EMENDA[20];
var p = c(n * o * k / 1000);
var q = c((b(i.apoios) || 0) * 12 * k / 1000);
var r = c(m + p + q);
return {
ok: true, bitola: k, massaLinear: l,
comprimentoBarras: c(m), comprimentoEmendas: p, comprimentoAncoragem: q,
comprimentoTotal: r, peso: c(r * l),
fckGraute: j, fatorEmenda: o,
nota: "Emenda de " + o + "φ para graute C" + j + "; ancoragem sobre apoio de 12φ."
};
},
tipoDeAmarracao: function (g, h) {
var i = String((g && g.funcao) || "").toLowerCase();
var j = String((h && h.funcao) || "").toLowerCase();
if (i === "estrutural" && j === "estrutural") {
return { tipo: "direta", tela: false, interacao: true, nota: "Amarração direta: considerar interação (flange) no cálculo." };
}
if (i !== j) {
return {
tipo: "indireta", tela: true, interacao: false,
especificacao: "Tela de aço a cada 2 fiadas",
nota: "Vedação não amarra direto na estrutural. Com tela, o cálculo NÃO considera interação entre as duas."
};
}
return { tipo: "direta", tela: false, interacao: false, nota: "Duas paredes de vedação: amarração direta, sem efeito estrutural." };
},
encunhamento: function (g) {
g = g || {};
return {
ok: true, aplicavel: String(g.funcao || "vedacao").toLowerCase() === "vedacao",
folga: 0.02,
prazoDias: 7,
tecnicas: ["Argamassa expansiva", "Tijolo maciço inclinado a 45°", "Espuma de poliuretano (só onde não há exigência de desempenho estrutural)"],
nota: "Deixar 2 cm no topo e encunhar depois de pelo menos 7 dias, para a estrutura acomodar. Alvenaria estrutural NÃO leva encunhamento."
};
},
recomendarFamilia: function (g, h) {
var i = b(g);
if (Math.abs(i - 0.14) < 0.02) {
return {
ok: true, recomendada: "29", rotulo: "Família 29 (módulo 15 cm)",
motivo: "Parede de 14 cm fecha melhor na malha de 15 cm: os encontros em L saem com o próprio bloco inteiro.",
alternativa: "39-14",
avisoAlternativa: "A família 39 com 14 cm também serve, mas exige os blocos especiais 34 (canto) e 54 (T) e rende menos."
};
}
if (Math.abs(i - 0.19) < 0.02) {
return {
ok: true, recomendada: "39-19", rotulo: "Família 39 · largura 19",
motivo: "Com 19 cm de largura o módulo da largura (20 cm) é o mesmo do comprimento — nenhum bloco especial de amarração."
};
}
return {
ok: false,
motivo: "Espessura de " + (i * 100).toFixed(0) + " cm não corresponde a bloco de concreto estrutural comum (14 ou 19 cm).",
opcoes: [{ id: "29", t: 0.14 }, { id: "39-14", t: 0.14 }, { id: "39-19", t: 0.19 }]
};
},
alertasDeBase: function (g, h) {
var i = [];
var j = {};
(h || []).forEach(function (k) { j[k.id || k] = true; });
if (j["39-amarr-t"]) {
i.push({ nivel: "atencao", peca: "14x19x54", texto: "O bloco de amarração 14x19x54 não existe como insumo no SINAPI. Vai precisar de composição própria ou cotação." });
}
if (g === "39-19") {
i.push({ nivel: "atencao", peca: "largura 19", texto: "O SINAPI só tem composição de alvenaria estrutural de concreto para 14x19x29 e 14x19x39. Para largura 19 não há composição pronta." });
}
if (j["39-amarr-l"]) {
i.push({ nivel: "info", peca: "14x19x34", texto: "No SINAPI o 14x19x34 aparece com a descrição \"MEIO BLOCO\" (insumos 38594/38591/44901). Case por CÓDIGO, nunca pelo texto — senão vira o meio-bloco 14x19x19." });
}
return i;
}
};
a.Alvenaria = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
