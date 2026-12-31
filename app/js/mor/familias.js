/*RA:d124350aa70b40f723fb7d508f3893a1:8ad268f2883567ceb100a0a8b4877f01*/
(function (a) {
"use strict";
var b = a.MorConversoes || (typeof require === "function" ? require("./conversoes.js") : null);
var c = function (Q) { return b.semAcento(Q).replace(/²/g, "2").replace(/³/g, "3"); };
var d = function (Q) { return b.numBR(Q); };
var e = function (Q) { return Math.round(Q * 1e6) / 1e6; };
var f = function (Q) { return Math.round(Q * 1e4) / 1e4; };
function g(Q) { return String(e(Q)).replace(".", ","); }
function h(Q) { return Q.replace(/\s*AF_\S*\s*$/, "").replace(/\.\s*$/, "").replace(/\s+/g, " ").trim(); }
function i(Q) { return String(Q.categoria || "").toUpperCase() === "MO" || String(Q.tipoInsumo || "") === "mao_obra"; }
function j(Q) { return String(Q.categoria || "").toUpperCase() === "EQ"; }
function k(Q) { return !i(Q) && !j(Q); }
function l(Q, R) { return String(Q.codigo) === String(R.codigo); }
var m = 1;
var n = "(\\d+(?:,\\d+)?)";
var o = new RegExp(n + "X" + n + "X" + n + " CM");
function p(Q) {
var R = new RegExp(n + " ?X ?" + n + " ?X ?" + n + " ?CM").exec(Q);
return R ? [d(R[1]), d(R[2]), d(R[3])] : null;
}
function q(Q, R) { return 1 / (((Q + m) / 100) * ((R + m) / 100)); }
function r(Q, R, S) { return (Q / 100) * (1 - (R * S) / ((R + m) * (S + m))); }
var s = {
id: "alvenaria-bloco", nome: "Alvenaria de vedação em bloco", unidades: ["m2"],
reconhece: function (Q) {
var R = c(Q);
if (!/^ALVENARIA DE VEDACAO DE BLOCOS/.test(R)) return null;
var S = o.exec(R); if (!S) return null;
var T = new RegExp("ESPESSURA " + n + " CM").exec(R), U = d(S[1]);
return { L: U, A: d(S[2]), C: d(S[3]), esp: T ? d(T[1]) : U };
},
chave: function (Q) {
return h(c(Q)).replace(o, "#").replace(new RegExp("ESPESSURA " + n + " CM"), "ESPESSURA #");
},
distancia: function (Q, R) {
return (Q.esp !== R.esp ? 1000 : 0) + Math.abs(Math.log((Q.C * Q.A) / (R.C * R.A))) * 10 + Math.abs(Q.L - R.L) / 100;
},
variante: function (Q, R, S) {
S = S || {};
var T = Q[0], U = T.params, V = { insumos: [], regras: [], premissas: [], faltou: [] };
var W = S.moPorBloco !== false && U.esp === R.esp;
var X = q(U.C, U.A), Y = q(R.C, R.A);
var Z = r(U.esp, U.C, U.A), _ = r(R.esp, R.C, R.A);
if (U.esp !== R.esp) V.premissas.push("Referência " + T.codigo + " tem espessura " + g(U.esp) + " cm e o serviço pede " + g(R.esp) + " cm: a argamassa de assentamento muda de espessura e o erro medido na SINAPI é maior (ver test-mor-compositor.js). Confira.");
var $ = null;
T.comp.insumos.forEach(function (aa) {
var ba = c(aa.descricao), ca = { ref: aa, coef: Number(aa.coeficiente), regra: "mantido da referência" };
if (aa.unidade && b.chaveUn(aa.unidade) === "un" && /^(BLOCO|TIJOLO)/.test(ba)) {
var da = p(ba), ea = [U.L, U.A, U.C];
if (!da) { V.faltou.push("não achei as dimensões do bloco na descrição do insumo " + aa.codigo); V.insumos.push(ca); return; }
var fa = [], ga = [false, false, false], ha, ia;
for (ha = 0; ha < 3; ha++) { fa[ha] = -1; for (ia = 0; ia < 3; ia++) if (!ga[ia] && Math.abs(ea[ia] - da[ha]) < 1e-9) { fa[ha] = ia; ga[ia] = true; break; } }
if (fa.some(function (ma) { return ma < 0; })) { V.faltou.push("as dimensões do bloco da referência (" + da.join(" x ") + ") não correspondem às do serviço — não sei mapear"); V.insumos.push(ca); return; }
var ja = [R.L, R.A, R.C], ka = [ja[fa[0]], ja[fa[1]], ja[fa[2]]];
ca.coef = f(Number(aa.coeficiente) * Y / X);
ca.regra = "bloco/m² = 1 ÷ ((C+j)×(A+j)) com j = " + m + " cm: " + g(f(X)) + " → " + g(f(Y)) + " pç/m² da face " + g(R.C) + "×" + g(R.A) + "; a perda da referência é mantida (coef × " + g(f(Y / X)) + ")";
var la = ka.map(g).join(" X ");
ca.troca = {
rotulo: "bloco " + la + " cm",
descBusca: String(aa.descricao).replace(new RegExp(n + " ?X ?" + n + " ?X ?" + n + " ?CM", "i"), la + " CM"),
dims: ka,
aceita: function (ma) {
var na = c(ma.descricao), oa = p(na);
return !!oa && oa[0] === ka[0] && oa[1] === ka[1] && oa[2] === ka[2] && /^(BLOCO|TIJOLO)/.test(na) && b.chaveUn(ma.unidade) === "un";
}
};
} else if (/^ARGAMASSA/.test(ba)) {
ca.coef = f(Number(aa.coeficiente) * _ / Z);
ca.regra = "argamassa de junta ∝ volume geométrico esp × (1 − C·A/((C+j)(A+j))): coef × " + g(f(_ / Z)) + "; a perda da referência é mantida";
} else if (i(aa) && W) {
ca.coef = f(Number(aa.coeficiente) * Y / X);
ca.regra = "MO ∝ nº de blocos/m² (padrão ligado, só na mesma espessura; opts.moPorBloco=false mantém a da referência): coef × " + g(f(Y / X));
} else if (i(aa) || j(aa)) {
ca.regra = "MO/EQ mantido da referência (sem escalar): a SINAPI não publica fator de produtividade por bloco";
} else {
ca.regra = "mantido da referência (consumo por m² de parede independe do bloco: tela, pino…)";
}
V.insumos.push(ca);
});
V.regras.push("Família alvenaria de bloco: referência " + T.codigo + " (" + U.L + "x" + U.A + "x" + U.C + ", esp " + g(U.esp) + " cm) → " + R.L + "x" + R.A + "x" + R.C + ", esp " + g(R.esp) + " cm.");
V.premissas.push(W ? "MO escalada pelo nº de blocos/m² (padrão decidido pelo engenheiro; só na mesma espessura da referência " + T.codigo + ")." : "MO e equipamento mantidos da referência " + T.codigo + " (sem escalar por bloco; na SINAPI a MO acompanha o nº de blocos/m² dentro da mesma espessura — decisão do engenheiro).");
return V;
}
};
var t = new RegExp("DIMENSOES(?: DE)? " + n + "X" + n + " CM");
var u = /FORMATO (MENOR OU IGUAL A|MAIOR QUE|MAIOR A) (\d+)(?: ATE (\d+))? CM2/;
function v(Q) {
var R = u.exec(c(Q)); if (!R) return null;
var S = Number(R[2]);
if (R[1] === "MENOR OU IGUAL A") return { min: 0, max: S, texto: R[0] };
return { min: S, max: R[3] ? Number(R[3]) : Infinity, texto: R[0] };
}
function w(Q, R) { return Q > R.min && Q <= R.max || (R.min === 0 && Q <= R.max); }
function x(Q) { return c(Q).replace(u, "FORMATO #").replace(/,\s*$/, "").replace(/\s+/g, " "); }
var y = {
id: "revestimento-ceramico", nome: "Revestimento cerâmico (placas esmaltada/porcelanato)", unidades: ["m2"],
reconhece: function (Q) {
var R = c(Q);
if (!/^REVESTIMENTO CERAMICO PARA (PAREDES|PISO) .*PLACAS TIPO (ESMALTADA|PORCELANATO) /.test(R)) return null;
var S = t.exec(R); if (!S) return null;
var T = d(S[1]), U = d(S[2]);
return { a: T, b: U, area: T * U };
},
chave: function (Q) { return h(c(Q)).replace(t, "DIMENSOES #"); },
distancia: function (Q, R) { return Math.abs(Math.log(Q.area / R.area)) + (z(Q.area) !== z(R.area) ? 0.5 : 0); },
variante: function (Q, R) {
var S = Q[0], T = S.params, U = { insumos: [], regras: [], premissas: [], faltou: [] };
var V = function (W) { return (W.a + W.b) / (W.a * W.b); };
S.comp.insumos.forEach(function (W) {
var X = c(W.descricao), Y = { ref: W, coef: Number(W.coeficiente), regra: "mantido da referência" };
var Z = b.chaveUn(W.unidade);
if (/^REJUNTE/.test(X)) {
Y.coef = f(Number(W.coeficiente) * V(R) / V(T));
Y.regra = "rejunte ∝ (a+b)/(a·b) da peça (largura e espessura de junta e densidade se cancelam): coef × " + g(f(V(R) / V(T)));
} else if (Z === "m2" && /^(PISO EM|REVESTIMENTO|PORCELANATO)/.test(X)) {
var _ = v(W.descricao);
Y.regra = "peça por m² = 1 + perda, perda mantida da referência (coef " + g(Number(W.coeficiente)) + ")";
if (_ && !w(R.area, _)) {
var $ = /^PISO/.test(X) ? "PISO" : "REVESTIMENTO", aa = /PORCELANATO/.test(X) ? "PORCELANATO" : "CERAMICA ESMALTADA";
Y.troca = {
rotulo: "peça cerâmica de formato " + g(R.area) + " cm²",
descBusca: String(W.descricao).replace(/FORMATO (MENOR OU IGUAL A|MAIOR QUE|MAIOR A) \d+(?: ATE \d+)? CM2/i, "FORMATO " + (R.area > _.max ? "MAIOR QUE " + g(_.max) : "MENOR OU IGUAL A " + g(_.max)) + " CM2"),
aceita: function (ba) {
var ca = v(ba.descricao);
var da = c(ba.descricao);
return !!ca && w(R.area, ca) && da.indexOf($) === 0 && da.indexOf(aa) > -1 && b.chaveUn(ba.unidade) === "m2";
}
};
}
} else if (Z === "un" && /CERAMIC|PORCELANATO|PISO|REVESTIMENTO/.test(X)) {
Y.coef = f(Number(W.coeficiente) * T.area / R.area);
Y.regra = "peça (un) por m² = (1+perda) ÷ área da peça: coef × " + g(f(T.area / R.area)) + " (perda da referência mantida)";
} else if (/^ARGAMASSA COLANTE/.test(X)) {
Y.regra = "argamassa colante mantida da referência (a SINAPI a muda por classe de formato; erro medido em test-mor-compositor.js)";
} else if (i(W) || j(W)) {
Y.regra = "MO/EQ mantido da referência (sem escalar): a SINAPI cresce com o formato mas não publica o fator";
}
U.insumos.push(Y);
});
U.regras.push("Família revestimento cerâmico: referência " + S.codigo + " (" + g(T.a) + "x" + g(T.b) + " cm) → " + g(R.a) + "x" + g(R.b) + " cm.");
U.premissas.push("MO mantida da referência " + S.codigo + " (SINAPI usa mais horas para formato maior; o erro medido está no teste).");
return U;
}
};
function z(Q) { return Q <= 2025 ? 0 : 1; }
var A = new RegExp("ESPESSURA " + n + " ?CM");
var B = {
id: "contrapiso-espessura", nome: "Contrapiso / argamassa por espessura", unidades: ["m2"],
reconhece: function (Q) {
var R = c(Q);
if (!/^CONTRAPISO/.test(R)) return null;
var S = A.exec(R); if (!S) return null;
return { esp: d(S[1]) };
},
chave: function (Q) { return h(c(Q)).replace(A, "ESPESSURA #"); },
distancia: function (Q, R) { return Math.abs(Q.esp - R.esp); },
variante: function (Q, R) {
var S = Q[0], T = S.params, U = { insumos: [], regras: [], premissas: [], faltou: [] };
var V = null, W;
for (W = 1; W < Q.length; W++) if (Q[W].params.esp !== T.esp) { V = Q[W]; break; }
S.comp.insumos.forEach(function (X) {
var Y = c(X.descricao), Z = { ref: X, coef: Number(X.coeficiente), regra: "mantido da referência" };
if (k(X) && /^ARGAMASSA/.test(Y)) {
var _ = V ? V.comp.insumos.filter(function (ea) { return l(ea, X); })[0] : null;
if (_) {
var $ = Number(X.coeficiente), aa = Number(_.coeficiente), ba = T.esp, ca = V.params.esp;
var da = $ + (aa - $) * (R.esp - ba) / (ca - ba);
if (da > 0) {
Z.coef = f(da);
Z.regra = "argamassa por espessura: reta entre as composições SINAPI " + S.codigo + " (" + g(ba) + " cm → " + g($) + ") e " + V.codigo + " (" + g(ca) + " cm → " + g(aa) + ") em " + g(R.esp) + " cm";
U.insumos.push(Z); return;
}
}
Z.coef = f(Number(X.coeficiente) * R.esp / T.esp);
Z.regra = "argamassa ∝ espessura (volume = área × e): coef × " + g(f(R.esp / T.esp)) + " (" + g(T.esp) + " → " + g(R.esp) + " cm); a SINAPI tem perda decrescente com a espessura (erro medido no teste)";
} else if (i(X) || j(X)) {
Z.regra = "MO/EQ mantido da referência (sem escalar)";
} else {
Z.regra = "mantido da referência (consumo fixo por m²: aditivo, cimento de ponte…)";
}
U.insumos.push(Z);
});
U.regras.push("Família contrapiso por espessura: referência " + S.codigo + " (" + g(T.esp) + " cm)" + (V ? " e " + V.codigo + " (" + g(V.params.esp) + " cm)" : "") + " → " + g(R.esp) + " cm.");
U.premissas.push("MO mantida da referência " + S.codigo + " (sem escalar por espessura).");
return U;
}
};
var C = /\b(UMA|DUAS|TRES|QUATRO|CINCO|\d+) DEMAOS?\b/;
var D = { UMA: 1, DUAS: 2, TRES: 3, QUATRO: 4, CINCO: 5 };
var E = {
id: "pintura-demaos", nome: "Pintura / massa / selador por demãos", unidades: ["m2"],
reconhece: function (Q) {
var R = c(Q), S = C.exec(R); if (!S) return null;
if (/^IMPERMEABILIZACAO/.test(R)) return null;
var T = D[S[1]] || Number(S[1]);
return T > 0 ? { n: T } : null;
},
chave: function (Q) { return h(c(Q)).replace(C, "# DEMAO"); },
distancia: function (Q, R) { return Math.abs(Q.n - R.n); },
variante: function (Q, R, S) {
S = S || {};
var T = Q[0], U = T.params, V = { insumos: [], regras: [], premissas: [], faltou: [] };
var W = S.moPorDemao !== "manter";
var X = R.n / U.n;
T.comp.insumos.forEach(function (Y) {
var Z = { ref: Y, coef: Number(Y.coeficiente), regra: "mantido da referência" };
if (k(Y) && /^(FITA|SELADOR|FUNDO)/.test(c(Y.descricao))) {
Z.regra = "mantido da referência (selador/fita crepe não escalam com as demãos da tinta: SINAPI 102491 × 102492)";
} else if (k(Y)) {
Z.coef = f(Number(Y.coeficiente) * X);
Z.regra = "material ∝ nº de demãos: coef × " + R.n + "/" + U.n;
} else if (i(Y) && W) {
Z.coef = f(Number(Y.coeficiente) * X);
Z.regra = "MO ∝ nº de demãos (opção moPorDemao=proporcional): coef × " + R.n + "/" + U.n;
} else {
Z.regra = "MO/EQ mantido da referência (sem escalar por demão)";
}
V.insumos.push(Z);
});
V.regras.push("Família pintura por demãos: referência " + T.codigo + " (" + U.n + " demão/demãos) → " + R.n + ".");
V.premissas.push(W ? "MO proporcional ao nº de demãos (padrão decidido pelo engenheiro; a SINAPI mostra de 1,47× a 2× por dobro de demãos)." : "MO mantida da referência " + T.codigo + " (sem escalar por demão; a SINAPI mostra de 1,47× a 2× por dobro de demãos — decisão do engenheiro).");
return V;
}
};
var F = /FCK ?=? ?(\d+) ?MPA/;
var G = /CLASSE DE RESISTENCIA C(\d+)/;
var H = /SLUMP ?= ?(\d+) ?\+\/- ?\d+ ?MM/;
function I(Q) { return Q.replace(G, "CLASSE DE RESISTENCIA C#").replace(H, "SLUMP #"); }
function J(Q) { var R = H.exec(Q); return R ? Number(R[1]) : null; }
var K = {
id: "concreto-fck", nome: "Concreto por fck (troca do insumo concreto)", unidades: null,
reconhece: function (Q) {
var R = F.exec(c(Q)); if (!R) return null;
return { fck: Number(R[1]) };
},
chave: function (Q) { return h(c(Q)).replace(F, "FCK #"); },
distancia: function (Q, R) { return Math.abs(Q.fck - R.fck); },
variante: function (Q, R) {
var S = Q[0], T = S.params, U = { insumos: [], regras: [], premissas: [], faltou: [] }, V = 0;
S.comp.insumos.forEach(function (W) {
var X = c(W.descricao), Y = { ref: W, coef: Number(W.coeficiente), regra: "mantido da referência (mesmo consumo, mesma MO)" };
var Z = G.exec(X);
if (/^CONCRETO/.test(X) && Z && Number(Z[1]) === T.fck) {
var _ = I(X), $ = b.chaveUn(W.unidade);
Y.regra = "insumo concreto trocado de C" + T.fck + " para C" + R.fck + " (classe escrita na descrição da base); coeficiente igual ao da referência";
Y.troca = {
rotulo: "concreto C" + R.fck,
nota: function (aa) {
var ba = J(X), ca = J(c(aa.descricao));
return (ba !== null && ca !== null && ba !== ca) ? "ATENÇÃO: o concreto C" + R.fck + " da base tem slump " + ca + " mm (a referência usa " + ba + " mm) — não existe C" + R.fck + " com o mesmo slump; confira." : "";
},
descBusca: String(W.descricao).replace(/CLASSE DE RESISTENCIA C\d+/i, "CLASSE DE RESISTENCIA C" + R.fck),
aceita: function (aa) {
var ba = c(aa.descricao), ca = G.exec(ba);
return !!ca && Number(ca[1]) === R.fck && I(ba) === _ && b.chaveUn(aa.unidade) === $;
}
};
V++;
}
U.insumos.push(Y);
});
if (!V) U.faltou.push("a referência " + S.codigo + " não tem insumo «CONCRETO … CLASSE DE RESISTENCIA Cnn» para trocar (concreto produzido na obra tem outro traço)");
U.regras.push("Família concreto por fck: referência " + S.codigo + " (fck " + T.fck + ") → fck " + R.fck + ".");
U.premissas.push("MO e equipamento iguais aos da referência " + S.codigo + " (na SINAPI não mudam entre classes de concreto usinado).");
return U;
}
};
var L = [s, y, B, E, K];
var M = 15;
var N = {
"alvenaria-bloco": { mesma: 7.1, outra: 15.7, nota: "mão de obra proporcional aos blocos só na mesma espessura; argamassa de junta erra mais em outra espessura" },
"revestimento-ceramico": { todos: 27, medido: 26.9, nota: "MO mantida da referência (a SINAPI usa mais horas em formato maior) e argamassa colante por classe de formato" },
"contrapiso-espessura": { todos: 16.4, nota: "argamassa por espessura (reta entre irmãs) e MO mantida" },
"pintura-demaos": { todos: 32.2, nota: "MO proporcional às demãos (a SINAPI cresce de 1,47× a 2× por dobro de demãos)" },
"concreto-fck": { todos: 19.4, nota: "coeficientes e insumo idênticos à SINAPI; a diferença vem do slump/preço do concreto escolhido" }
};
function O(Q, R, S) {
var T = N[Q]; if (!T) return { erro: 0, nota: "" };
if (Q === "alvenaria-bloco") return { erro: (R && S && R.esp === S.esp) ? T.mesma : T.outra, nota: T.nota };
return { erro: T.todos, nota: T.nota };
}
var P = {
lista: function () { return L.slice(); },
porId: function (Q) { return L.filter(function (R) { return R.id === Q; })[0] || null; },
detectar: function (Q, R) {
var S = R ? b.chaveUn(R) : null, T;
for (T = 0; T < L.length; T++) {
var U = L[T];
if (U.unidades && S && U.unidades.indexOf(S) < 0) continue;
var V = U.reconhece(Q);
if (V) return { familia: U, params: V };
}
return null;
},
nomes: function () { return L.map(function (Q) { return Q.nome; }); },
ERRO_CUSTO: N, LIMITE_CONFERIR: M, erroCusto: O,
_interno: { faixaDe: v, areaNaFaixa: w, semFaixa: x, semClasse: I, blocosPorM2: q, volJunta: r, dimsDoTexto: p, J_CM: m }
};
if (typeof module !== "undefined" && module.exports) module.exports = P;
a.MorFamilias = P;
})(typeof window !== "undefined" ? window : globalThis);
