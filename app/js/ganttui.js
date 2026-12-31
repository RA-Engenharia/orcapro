/*RA:8eb024a651f4d4335d009fb8848f7738:bf217019e8c64ba87f00cedd661ed172*/
(function (a) {
"use strict";
function b(I, J) { return !!I && typeof I === "object" && Object.prototype.hasOwnProperty.call(I, J); }
function c(I, J) {
var K = (typeof a !== "undefined" && a) ? a : null, L = K ? K[I] : null;
if (!L && typeof require !== "undefined") { try { L = require(J); } catch (M) { L = null; } }
return L || null;
}
function d(I) { return Object.prototype.toString.call(I) === "[object Array]"; }
function e(I) { return d(I) ? I : []; }
function f(I, J) { var K = Number(I); return isFinite(K) ? K : J; }
function g(I, J, K) { return I < J ? J : (I > K ? K : I); }
function h(I) { return !!I && typeof I.getTime === "function" && !isNaN(I.getTime()); }
function i(I) { return ("0" + I).slice(-2); }
function j(I) { return I.getFullYear() + "-" + i(I.getMonth() + 1) + "-" + i(I.getDate()); }
function k(I) { var J = String(I == null ? "" : I).split("-"); return J.length === 3 ? J[2] + "/" + J[1] + "/" + J[0] : String(I || ""); }
function l(I) { return Math.floor(Date.UTC(I.getFullYear(), I.getMonth(), I.getDate()) / 86400000); }
function m(I) {
if (!I) return "";
var J = I.numero != null ? I.numero : (I.codigo != null ? I.codigo : "");
return String((J === "" ? "" : J + " ") + (I.nome || "")).trim();
}
function n(I) { return I === 1 ? "1 dia útil" : I + " dias úteis"; }
function o(I) { return !!I && (I.tipo === "subetapa" || I.tipo === "soltos"); }
function p(I) { return !!I && typeof I === "object" && !d(I); }
function q(I) { return !!I && I.tipo === "extra"; }
function r(I, J, K) {
var L = I ? I[J] : null;
if (L && typeof L === "object" && !d(L) && b(L, K)) delete L[K];
}
var s = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var t = [
{ id: "dia", px: 28, nome: "Dia", unidade: "dia" },
{ id: "semana", px: 12, nome: "Semana", unidade: "semana" },
{ id: "mes", px: 5, nome: "Mês", unidade: "mes" },
{ id: "trimestre", px: 2.2, nome: "Trimestre", unidade: "trimestre" }
];
var u = 3;
var v = 0.2, w = 400;
var x = 2, y = 2;
var z = 34;
var A = 3650;
var B = ["mover", "inicio", "fim", "ligar"];
var C = "Orçamento aprovado: esta é a data que foi ao cliente. Crie uma revisão (ou, com a obra ligada, inicie o plano de execução dela).";
var D = "As subetapas só se editam com “Detalhar o prazo pelas subetapas” ligado (aba Cronograma). No modo padrão elas são desenhadas dentro da duração da etapa.";
var E = "Não consegui conferir se a duração desta etapa é o vão das subetapas (modo executivo) — por segurança ela não se edita aqui. Recarregue a página (Ctrl+F5).";
function F(I) {
for (var J = 0; J < t.length; J++) if (t[J].id === I) return t[J];
return null;
}
function G(I) {
for (var J = 0; J < t.length; J++) if (t[J].id === I) return J;
return -1;
}
var H = {
NIVEIS: t,
TIPOS: B,
PX_AUTO_MIN: u,
GAP_ROTULO: z,
FOLGA_DIAS: x,
FOLGA_LINHAS: y,
DIA_MAX: A,
nivel: function (I) { return F(String(I == null ? "" : I)); },
pxDeNivel: function (I, J, K) {
var L = F(String(I == null ? "" : I));
if (L) return L.px;
var M = Math.max(1, f(J, 1)), N = Math.max(1, f(K, 900));
return g(Math.max(u, N / M), v, w);
},
estado: function (I) {
I = I || {};
var J = F(String(I.nivel == null ? "" : I.nivel)) ? String(I.nivel) : "auto";
var K = {
nivel: J,
dias: Math.max(1, Math.round(f(I.dias, 1))),
linhas: Math.max(0, Math.round(f(I.linhas, 0))),
rowH: Math.max(1, f(I.rowH, 24)),
largura: Math.max(1, f(I.largura, 900)),
altura: Math.max(1, f(I.altura, 400)),
labelW: Math.max(0, f(I.labelW, 300)),
dpw: g(Math.round(f(I.dpw, 5)), 1, 7),
cal: I.cal || null,
idPorLinha: e(I.idPorLinha),
arrasto: I.arrasto || null
};
var L = Math.round(f(I.diasAjuste, 0));
K.diasAjuste = (J === "auto" && L >= 1) ? L : null;
K.pxDia = this.pxDeNivel(K.nivel, K.diasAjuste || K.dias, K.largura);
K.escalaMantida = K.diasAjuste != null && Math.abs(K.pxDia - this.pxDeNivel(K.nivel, K.dias, K.largura)) > 1e-9;
var M = this.limites(K);
K.scrollLeft = g(f(I.scrollLeft, 0), 0, M.maxScrollLeft);
K.scrollTop = g(f(I.scrollTop, 0), 0, M.maxScrollTop);
K.larguraConteudo = K.dias * K.pxDia;
K.alturaConteudo = K.linhas * K.rowH;
return K;
},
limites: function (I) {
var J = f(I && I.pxDia, 1);
if (!(J > 0)) J = 1;
return {
maxScrollLeft: Math.max(0, f(I && I.dias, 1) * J - f(I && I.largura, 1)),
maxScrollTop: Math.max(0, f(I && I.linhas, 0) * f(I && I.rowH, 1) - f(I && I.altura, 1))
};
},
xDoDia: function (I, J) { return f(J, 0) * f(I && I.pxDia, 1); },
diaEmX: function (I, J) { var K = f(I && I.pxDia, 1); return K > 0 ? f(J, 0) / K : 0; },
xConteudo: function (I, J) { return f(J, 0) + f(I && I.scrollLeft, 0); },
yConteudo: function (I, J) { return f(J, 0) + f(I && I.scrollTop, 0); },
linhaEmY: function (I, J) {
var K = f(I && I.rowH, 24), L = f(I && I.linhas, 0);
if (!(K > 0) || !(L > 0)) return -1;
var M = Math.floor(f(J, 0) / K);
return (M < 0 || M >= L) ? -1 : M;
},
zoom: function (I, J, K) {
var L = this.estado(I);
var M = g(f(K, L.largura / 2), 0, L.largura);
var N = L.pxDia > 0 ? (L.scrollLeft + M) / L.pxDia : 0;
var O = this._nivelAlvo(L, J);
var P = this.pxDeNivel(O.id, L.dias, L.largura);
var Q = N * P - M;
var R = this.limites({ dias: L.dias, pxDia: P, largura: L.largura, linhas: L.linhas, rowH: L.rowH, altura: L.altura });
Q = g(f(Q, 0), 0, R.maxScrollLeft);
return { nivel: O.id, pxDia: P, scrollLeft: Q, dia: N,
mudou: O.id !== L.nivel || P !== L.pxDia, motivo: O.motivo || "" };
},
_nivelAlvo: function (I, J) {
var K = J, L, M;
if (typeof K === "string") {
var N = K.toLowerCase();
if (N === "auto") return { id: "auto" };
if (F(N)) return { id: N };
if (N === "mais" || N === "+" || N === "in") K = 1;
else if (N === "menos" || N === "-" || N === "out") K = -1;
else return { id: I.nivel, motivo: "nível de zoom desconhecido: " + J };
}
K = f(K, 0);
if (!K) return { id: I.nivel };
var O = G(I.nivel);
if (O < 0) {
if (K > 0) {
for (L = t.length - 1; L >= 0; L--) if (t[L].px > I.pxDia + 1e-9) { M = L; break; }
if (M == null) return { id: I.nivel, motivo: "Já está no maior zoom — a obra inteira cabe na largura da tela." };
return { id: t[M].id };
}
for (L = 0; L < t.length; L++) if (t[L].px < I.pxDia - 1e-9) { M = L; break; }
if (M == null) return { id: I.nivel, motivo: "Já está no menor zoom — não há como afastar mais." };
return { id: t[M].id };
}
var P = O - (K > 0 ? 1 : -1);
if (P < 0) return { id: t[0].id, motivo: "Já está no maior zoom (dia: " + t[0].px + " px por dia útil)." };
if (P > t.length - 1) return { id: t[t.length - 1].id, motivo: "Já está no menor zoom (trimestre) — a obra inteira cabe na tela." };
return { id: t[P].id };
},
rolar: function (I, J, K) {
var L = this.estado(I), M = this.limites(L);
var N = g(L.scrollLeft + f(J, 0), 0, M.maxScrollLeft);
var O = g(L.scrollTop + f(K, 0), 0, M.maxScrollTop);
return { scrollLeft: N, scrollTop: O, mudou: N !== L.scrollLeft || O !== L.scrollTop };
},
centralizarDia: function (I, J) {
var K = this.estado(I), L = this.limites(K);
return { scrollLeft: g(f(J, 0) * K.pxDia - K.largura / 2, 0, L.maxScrollLeft) };
},
janela: function (I) {
var J = this.estado(I);
var K = J.pxDia > 0 ? J.pxDia : 1;
var L = Math.floor(J.scrollLeft / K) - x;
var M = Math.ceil((J.scrollLeft + J.largura) / K) + x;
var N = Math.floor(J.scrollTop / J.rowH) - y;
var O = Math.ceil((J.scrollTop + J.altura) / J.rowH) + y;
return {
primeiroDia: g(L, 0, J.dias),
ultimoDia: g(M, 0, J.dias),
primeiraLinha: J.linhas ? g(N, 0, J.linhas - 1) : 0,
ultimaLinha: J.linhas ? g(O, 0, J.linhas - 1) : -1,
linhas: J.linhas, dias: J.dias, pxDia: K, rowH: J.rowH
};
},
unidadeDe: function (I, J) {
var K = F(String(I == null ? "" : I));
if (K) return K.unidade;
var L = f(J, u);
return L >= 18 ? "dia" : (L >= 7 ? "semana" : (L >= 3 ? "mes" : "trimestre"));
},
regua: function (I, J, K) {
var L = this.estado(I), M = this;
J = J || L.cal;
var N = K ? String(K) : this.unidadeDe(L.nivel, L.pxDia);
var O = N === "dia" ? 1 : (N === "semana" ? L.dpw : (N === "mes" ? L.dpw * 4.345 : L.dpw * 13.04));
var P = L.pxDia * O;
var Q = { unidade: N, passo: Math.max(1, Math.ceil(z / (P > 0 ? P : z))), pxUnidade: P, marcas: [] };
if (!J || typeof J.dia !== "function") return Q;
var R = this.janela(L), S, T, U = null, V = -1e9, W = 0;
var X = L.pxDia > 0 ? L.pxDia : 1;
if (R.primeiroDia > 0) {
var Y = J.dia(R.primeiroDia - 1);
if (h(Y)) U = this._indiceUnidade(Y, N, R.primeiroDia - 1);
}
for (S = R.primeiroDia; S <= R.ultimoDia && W++ < 4000; S++) {
var Z = J.dia(S);
if (!h(Z)) break;
var _ = this._indiceUnidade(Z, N, S);
var $ = S === 0;
if (!$ && U !== null && _ === U) continue;
U = _;
if (!$ && _ % Q.passo !== 0) continue;
var aa = S * L.pxDia;
var ba = { dia: S, x: aa, data: Z, forte: M._forteDe(Z, N), semana: Math.floor(S / L.dpw) + 1,
rotulo: M._rotuloDe(Z, N) };
if (aa - V < z) ba.rotulo = ""; else V = aa;
Q.marcas.push(ba);
}
var ca = g(Math.floor(L.scrollLeft / X), 0, L.dias);
var da = J.dia(ca);
if (h(da)) {
var ea = false;
for (T = 0; T < Q.marcas.length; T++) {
if (!Q.marcas[T].rotulo) continue;
if (Q.marcas[T].x >= L.scrollLeft - 1 && Q.marcas[T].x < L.scrollLeft + z) { ea = true; break; }
}
if (!ea) Q.fixa = { dia: ca, x: L.scrollLeft, data: da, rotulo: this._rotuloDe(da, N),
forte: this._forteDe(da, N), semana: Math.floor(ca / L.dpw) + 1 };
}
return Q;
},
_indiceUnidade: function (I, J, K) {
if (J === "dia") return f(K, l(I));
if (J === "semana") return Math.floor((l(I) + 3) / 7);
if (J === "trimestre") return I.getFullYear() * 4 + Math.floor(I.getMonth() / 3);
return I.getFullYear() * 12 + I.getMonth();
},
_rotuloDe: function (I, J) {
if (J === "dia") return i(I.getDate());
if (J === "semana") return i(I.getDate()) + "/" + i(I.getMonth() + 1);
if (J === "trimestre") return "T" + (Math.floor(I.getMonth() / 3) + 1) + "/" + String(I.getFullYear()).slice(2);
return s[I.getMonth()] + "/" + String(I.getFullYear()).slice(2);
},
_forteDe: function (I, J) {
if (J === "dia") return I.getDay() === 1 || I.getDate() === 1;
if (J === "semana") return I.getDate() <= 7;
return I.getMonth() === 0;
},
alvoDoNo: function (I) { return (I && (I.tipo === "subetapa" || I.tipo === "soltos")) ? "folha" : (q(I) ? "extra" : "etapa"); },
ctxDoNo: function (I, J, K) {
var L = String(K || (I && I.exec && I.exec.detalhe) || "etapa");
var M = !!(I && I.exec && I.exec.rede === true);
var N = { exec: M, detalhe: L, resumo: false, vao: false, escala: J ? J.escala : null, travado: false };
if (q(J)) { N.extra = true; return N; }
var O = e(I && I.atividades), P = J && J.id;
for (var Q = 0; Q < O.length; Q++) {
if (O[Q].id !== P) continue;
if (N.escala == null) N.escala = O[Q].escala;
if (O[Q].papel === "resumo") { N.resumo = L !== "etapa"; N.vao = M && !O[Q].marco; }
break;
}
return N;
},
arrastavel: function (I, J) {
J = J || {};
var K = { mover: false, inicio: false, fim: false, ligar: false, motivo: "" };
if (!I || I.id == null) { K.motivo = "linha sem barra para arrastar."; return K; }
if (J.travado) {
K.motivo = "Orçamento aprovado: esta é a data que foi ao cliente e ela não muda aqui. Crie uma revisão — ou, se a obra existe, replaneje pelo plano de execução dela.";
return K;
}
if (I.tipo === "servico") {
K.motivo = "O serviço não se arrasta: a barra dele é a fatia da subetapa em que ele está. Mude a duração da subetapa, ou a quantidade do serviço na planilha.";
return K;
}
if (I.inicio == null) { K.motivo = "Este item não tem quantidade — sem barra para arrastar."; return K; }
var L = this.alvoDoNo(I) === "folha";
if (L && !J.exec) {
K.motivo = "No modo padrão a subetapa é desenhada DENTRO da duração da etapa — arrastá-la não mudaria o prazo. Ligue “Detalhar o prazo pelas subetapas” (aba Parâmetros) para a subetapa mandar na data.";
return K;
}
if (L && J.escala && J.escala !== "exata") {
K.motivo = J.escala === "sem-vao"
? "As subetapas desta etapa são todas marco: não há vão para arrastar dentro dele."
: "O desenho desta subetapa está comprimido dentro da duração da etapa — um dia na tela não é um dia da rede. Ajuste a duração da etapa antes de arrastar.";
return K;
}
K.ligar = true;
var M = I.avanco;
if (M && (M.estado === "concluida" || M.estado === "andamento")) {
K.motivo = M.estado === "concluida"
? "Esta tarefa está CONCLUÍDA (terminou em " + (M.fimReal ? k(M.fimReal) : "data lançada") +
"): a data dela é fato, não plano. Para corrigir, use o modo Avançar e mude o início ou o fim real."
: "Esta tarefa JÁ COMEÇOU (em " + (M.iniReal ? k(M.iniReal) : "data lançada") +
"): a data dela vem do que foi lançado. Para corrigir, use o modo Avançar e mude o início ou o fim real.";
return K;
}
if (J.resumo) {
K.motivo = "A etapa com subetapas é o resumo delas: ela começa com a primeira e termina com a última. Arraste as subetapas — ou desligue “Detalhar o prazo pelas subetapas” para a etapa voltar a ter duração própria.";
return K;
}
if (L && !e(I.preds).length) {
K.fim = !I.marco;
K.motivo = "Esta subetapa não depende de nenhuma outra — ela começa junto com a etapa. Escreva o “Depende de” dela (ou arraste uma ligação a partir de outra subetapa) para poder movê-la.";
return K;
}
K.mover = true;
if (I.marco) { K.motivo = "Marco não tem duração (é um evento, não um serviço) — arraste-o para mudar a data."; return K; }
if (J.vao) { K.motivo = "No modo executivo a duração desta etapa é o vão das subetapas — arraste a borda de uma subetapa, ou desligue “Detalhar o prazo pelas subetapas”."; return K; }
K.inicio = true; K.fim = true;
return K;
},
iniciarArrasto: function (I, J, K, L) {
L = L || {};
var M = String(J == null ? "" : J).toLowerCase();
if (B.indexOf(M) < 0) return { valido: false, motivo: "tipo de arrasto desconhecido: " + J, tipo: M };
var N = this.arrastavel(I, L);
if (!N[M]) return { valido: false, motivo: N.motivo || "esta barra não se arrasta.", tipo: M, id: I && I.id };
var O = this.alvoDoNo(I) === "folha";
var P = Math.round(f(I.inicio, 0)), Q = Math.round(f(I.fim, P));
var R = 0, S = "obra";
if (O) {
R = P - Math.round(f(I.inicioRede, 0));
S = "etapa";
} else if (I.restricao && I.restricao.inicioRede != null) {
R = Math.round(f(I.restricao.inicioRede, 0));
S = R > 0 ? "rede" : "obra";
} else {
R = P;
S = R > 0 ? "rede" : "obra";
}
return { valido: true, tipo: M, id: I.id, alvo: O ? "folha" : "etapa",
x0: f(K, 0), inicio0: P, fim0: Q, duracao0: Math.max(0, Q - P),
marco: !!I.marco, piso: Math.max(0, R), pisoPor: S, etapaId: I.etapaId != null ? I.etapaId : I.id };
},
moverArrasto: function (I, J, K, L) {
var M = this.estado(I);
var N = L || M.arrasto;
if (!N || !N.valido) return { valido: false, motivo: (N && N.motivo) || "nenhum arrasto em andamento.", deltaDias: 0, mudou: false };
var O = M.pxDia > 0 ? M.pxDia : 0;
var P = O > 0 ? Math.round((f(J, N.x0) - N.x0) / O) : 0;
if (!isFinite(P)) P = 0;
var Q = { valido: true, motivo: "", tipo: N.tipo, id: N.id, alvo: N.alvo, deltaDias: P,
novoInicio: N.inicio0, novaDuracao: N.duracao0, novoFim: N.fim0, dataInicio: null, dataFim: null, mudou: false };
if (N.tipo === "ligar") {
Q.deltaDias = 0;
Q.linhaAlvo = this.linhaEmY(M, f(K, -1));
Q.alvoId = (Q.linhaAlvo >= 0 && M.idPorLinha.length > Q.linhaAlvo) ? M.idPorLinha[Q.linhaAlvo] : null;
if (Q.alvoId == null) { Q.valido = false; Q.motivo = "Solte a ligação em cima de outra barra."; }
else if (Q.alvoId === N.id) { Q.valido = false; Q.motivo = "Uma barra não depende de si mesma."; }
return Q;
}
var R = N.inicio0, S = N.fim0;
if (N.tipo === "mover") { R = N.inicio0 + P; S = R + N.duracao0; }
else if (N.tipo === "inicio") { R = N.inicio0 + P; S = N.fim0; }
else { S = N.fim0 + P; R = N.inicio0; }
if (R < N.piso) {
R = N.piso;
if (N.tipo === "mover") S = R + N.duracao0;
Q.valido = false;
Q.motivo = this._motivoPiso(N, M);
}
if (R > A) { R = A; if (N.tipo === "mover") S = R + N.duracao0; Q.valido = false; Q.motivo = "Mais de 10 anos depois do início da obra — o cronograma não vai até aí."; }
if (S > A + 1) { S = A + 1; Q.valido = false; Q.motivo = "Mais de 10 anos depois do início da obra — o cronograma não vai até aí."; }
if (!N.marco && S - R < 1) {
if (N.tipo === "inicio") R = S - 1; else S = R + 1;
Q.valido = false;
Q.motivo = "Uma etapa dura no mínimo 1 dia útil. Para marcar uma entrega sem duração, use o marco (duração 0 na tabela).";
}
if (N.marco) S = R;
Q.novoInicio = R; Q.novoFim = S; Q.novaDuracao = Math.max(0, S - R);
Q.mudou = R !== N.inicio0 || Q.novaDuracao !== N.duracao0;
if (M.cal && typeof M.cal.dia === "function") {
var T = M.cal.dia(R), U = M.cal.dia(S);
Q.dataInicio = h(T) ? j(T) : null;
Q.dataFim = h(U) ? j(U) : null;
}
return Q;
},
_motivoPiso: function (I, J) {
var K = (J.cal && typeof J.cal.dia === "function") ? J.cal.dia(I.piso) : null;
var L = h(K) ? " (" + i(K.getDate()) + "/" + i(K.getMonth() + 1) + "/" + K.getFullYear() + ")" : "";
if (I.pisoPor === "etapa") return "A subetapa não pode começar antes da etapa" + L + ". Arraste a etapa inteira, ou mude o “Depende de” dela.";
if (I.pisoPor === "rede") return "Esta etapa não pode começar antes" + (L ? " de " + L.replace(/[()\s]/g, "") : "") +
": é o dia em que termina o que ela depende. Mude o “Depende de”, a duração da etapa anterior, ou o paralelismo (aba Parâmetros).";
return "Nada começa antes do início da obra" + L + ". Para puxar a obra para trás, mude o Início na aba Parâmetros.";
},
opsDoArrasto: function (I, J, K) {
var L = this, M = [];
if (!I || !J || !K) return M;
var N = this.alvoDoNo(J);
if (K.tipo === "ligar") return this._opsLigar(I, J, K, N);
if (K.mudou === false) return M;
if ((K.tipo === "fim" || K.tipo === "inicio") && K.novaDuracao !== J.duracao && K.novaDuracao >= 1) {
M.push({ alvo: N, id: J.id, campo: "duracao", de: J.duracao, para: K.novaDuracao });
}
if ((K.tipo === "mover" || K.tipo === "inicio") && K.novoInicio !== J.inicio) {
if (N === "etapa") {
var O = (J.restricao && J.restricao.inicioRede != null) ? Math.round(f(J.restricao.inicioRede, 0)) : Math.round(f(J.inicio, 0));
var P = J.restricao ? { tipo: J.restricao.tipo, data: J.restricao.data } : null;
if (K.novoInicio > O) {
if (K.dataInicio) M.push({ alvo: "etapa", id: J.id, campo: "restricaoData", de: P, para: { tipo: "nia", data: K.dataInicio } });
} else if (P) {
M.push({ alvo: "etapa", id: J.id, campo: "restricaoData", de: P, para: null });
}
} else {
this._lagsDaFolha(I, J, K).forEach(function (Q) { M.push(Q); });
}
}
return M;
},
_lagsDaFolha: function (I, J, K) {
var L = this, M = e(J.preds), N = [];
if (!M.length) return N;
var O = Math.round(f(J.inicio, 0)) - Math.round(f(J.inicioRede, 0));
var P = Math.round(f(K.novoInicio, 0)) - O;
var Q = {}, R = {}, S = false, T = false;
M.forEach(function (U) {
var V = L.acharNo(I, U);
if (!V) { T = true; return; }
var W = !!(J.predTipo && J.predTipo[U] === "II");
var X = Math.round(f(W ? V.inicioRede : V.fimRede, 0));
R[U] = P - X;
if (J.predLag && J.predLag[U] != null) { Q[U] = J.predLag[U]; S = true; }
});
if (T || !Object.keys(R).length) return N;
if (!J.predsExplicito) N.push({ alvo: "folha", id: J.id, campo: "predecessoras", de: null, para: M.slice() });
N.push({ alvo: "folha", id: J.id, campo: "lags", de: S ? Q : null, para: R });
return N;
},
_opsLigar: function (I, J, K, L) {
var M = [], N = this.acharNo(I, K && K.alvoId);
if (!N) return M;
if (N.tipo === "servico" || this.alvoDoNo(N) !== L) return M;
if (L === "folha" && String(N.etapaId) !== String(J.etapaId)) return M;
var O = e(N.preds);
if (O.indexOf(J.id) > -1) return M;
if (this._dependeDe(I, J, N.id)) return M;
var P = O.slice();
P.push(J.id);
return [{ alvo: L, id: N.id, campo: "predecessoras", de: N.predsExplicito ? O.slice() : null, para: P }];
},
_dependeDe: function (I, J, K) {
var L = this, M = {}, N = 0;
function O(S) {
var T = e(S && S.preds).slice();
e(S && S.porExtras).forEach(function (U) { if (U && U.id != null) T.push(U.id); });
return T;
}
var P = O(J);
while (P.length && N++ < 5000) {
var Q = P.shift();
if (Q == null || b(M, Q)) continue;
M[Q] = true;
if (Q === K) return true;
var R = L.acharNo(I, Q);
if (R) O(R).forEach(function (S) { if (!b(M, S)) P.push(S); });
}
return false;
},
acharNo: function (I, J) {
if (!I || J == null) return null;
var K = e(I.atividades), L;
for (L = 0; L < K.length; L++) if (K[L] && K[L].id === J) return K[L];
var M = e(I.etapas);
for (L = 0; L < M.length; L++) if (M[L] && M[L].id === J) return M[L];
var N = e(I.extras);
for (L = 0; L < N.length; L++) if (N[L] && N[L].id === J) {
var O = {}, P;
for (P in N[L]) if (b(N[L], P)) O[P] = N[L][P];
O.tipo = "extra";
return O;
}
return null;
},
aplicarOps: function (I, J, K) {
K = K || {};
var L = { mudou: false, aplicadas: 0, erros: [], avisos: [], teto: null };
if (!I || typeof I !== "object" || d(I)) { L.erros.push("cronograma ausente"); return L; }
function M(Wa, Xa) { if (!Wa[Xa] || typeof Wa[Xa] !== "object" || d(Wa[Xa])) Wa[Xa] = {}; return Wa[Xa]; }
var N = c("Cronograma", "./cronograma.js"), O = c("CronoRede", "./cronorede.js");
var P = JSON.stringify(I);
var Q = (N && typeof N.prepararEdicao === "function") ? N.prepararEdicao(I, { orc: K.orc, folhaDe: K.folhaDe }) : null;
var R = Q ? Q.validas : null;
var S = JSON.stringify(I);
function T(Wa, Xa) {
var Ya = I.rede && typeof I.rede === "object" && !d(I.rede) ? I.rede : null, Za = Ya && Ya[Wa];
if (!Za || typeof Za !== "object" || d(Za) || !b(Za, Xa)) return false;
delete Za[Xa];
if (R && R[Wa]) delete R[Wa][Xa];
if (!Object.keys(Za).length) delete Ya[Wa];
if (!Object.keys(Ya).filter(function (_a) { return _a !== "v"; }).length) delete I.rede;
return true;
}
function U(Wa, Xa, Ya, Za) {
var _a = M(I, "rede");
_a.v = 1;
M(_a, Wa)[Xa] = Ya;
if (R) { if (Wa === "datas") R.datas[Xa] = Za; else R[Wa][Xa] = true; }
}
var V = ["TI", "II", "TT", "IT"], W = ["nia", "tae", "dia", "dta", "nta", "nid", "mtp"];
var X = e(J);
var Y = c("CronoExtras", "./cronoextras.js");
var Z = {}, _ = !(K.orc && d(K.orc.etapas)) && !d(K.etapaIds);
e(K.orc && K.orc.etapas).forEach(function (Wa) { if (Wa && Wa.id != null) Z[Wa.id] = true; });
e(K.etapaIds).forEach(function (Wa) { if (Wa != null) Z[Wa] = true; });
var $ = {};
e(K.orc && K.orc.etapas).forEach(function (Wa) { e(Wa && Wa.subetapas).forEach(function (Xa) { if (Xa && Xa.id != null) $[Xa.id] = true; }); });
if (K.folhaDe && typeof K.folhaDe === "object") Object.keys(K.folhaDe).forEach(function (Wa) { $[Wa] = true; });
function aa() {
if (!b(I, "extras")) I.extras = [];
return d(I.extras) ? I.extras : null;
}
function ba(Wa, Xa) { for (var Ya = 0; Ya < Wa.length; Ya++) if (Wa[Ya] && Wa[Ya].id === Xa) return Ya; return -1; }
function ca(Wa, Xa, Ya) {
var Za = Y ? Y.lerElo(Wa) : null;
if (!Za || Za.erro) return { erro: "ligação inválida" };
if (Za.i === Xa) return { erro: "ligação para a própria tarefa" };
var _a = d(I.extras) ? I.extras : [];
var $a = ba(_a, Za.i) >= 0, ab = b(Z, Za.i) || (_ && !$a && Za.i.indexOf("x_") !== 0);
if (b($, Za.i) && !b(Z, Za.i)) return { erro: "tarefa sem preço se liga a etapa, não a subetapa (" + Za.i + ")" };
if (Ya && !ab) return { erro: $a ? "a tarefa sem preço só segura ETAPA" : "etapa que não existe (" + Za.i + ")" };
if (!ab && !$a) return { erro: "tarefa ou etapa que não existe (" + Za.i + ")" };
return { el: Za };
}
function da(Wa) {
if (b(Wa, "nia") && !Wa.nia) delete Wa.nia;
if (b(Wa, "nota") && !Wa.nota) delete Wa.nota;
if (b(Wa, "proposta") && Wa.proposta !== true) delete Wa.proposta;
if (b(Wa, "proposta") && Wa.resp !== "cliente") delete Wa.proposta;
["preds", "sucs"].forEach(function (Xa) {
if (!b(Wa, Xa)) return;
if (!d(Wa[Xa]) || !Wa[Xa].length) { delete Wa[Xa]; return; }
Wa[Xa] = Wa[Xa].map(function (Ya) { return Y.eloDisco(Y.lerElo(Ya)); });
});
return Wa;
}
var ea = "ligar tarefa sem preço a uma etapa exige o início fixo da obra";
function fa(Wa) {
if (K.inicioFixo !== false || !Wa) return null;
L.portaInicio = true;
return ea;
}
function ga(Wa) {
if (!Y || !Y.pronto) return "o módulo das tarefas sem preço não carregou";
var Xa = aa();
if (!Xa) return "a lista de tarefas sem preço deste cronograma está ilegível — nada foi gravado";
var Ya = ba(Xa, Wa.id), Za = Ya >= 0 ? Xa[Ya] : null;
if (Wa.campo === "criar") {
if (Ya >= 0) return "já existe uma tarefa com o id " + Wa.id;
var _a = Xa.filter(function (vb) { return p(vb); }).length;
if (_a >= Y.TETO) return "este cronograma já tem " + Y.TETO + " tarefas sem preço — o limite existe porque todos os orçamentos da empresa sincronizam num documento de 1 MB. Agrupe tarefas (ex.: “Aprovações do cliente”) ou exclua as que já passaram";
var $a = {}, ab, bb = Wa.para || {};
for (ab in bb) if (b(bb, ab)) $a[ab] = bb[ab];
$a.id = Wa.id;
if ($a.resp === "cliente" && !b(bb, "proposta")) $a.proposta = true;
var cb = {};
if (K.orc) e(K.orc.etapas).forEach(function (vb) { e(vb && vb.itens).forEach(function (wb) { if (wb && wb.id) cb[wb.id] = true; }); e(vb && vb.subetapas).forEach(function (wb) { if (wb && wb.id) cb[wb.id] = true; }); });
var db = Y.validarItem($a, { etapas: Z, outrosIds: cb });
if (!db.ok) return "tarefa sem preço inválida (" + db.motivo + ")";
var eb, fb;
for (fb = 0; fb < e($a.preds).length; fb++) { eb = ca($a.preds[fb], $a.id, false); if (eb.erro) return eb.erro; }
for (fb = 0; fb < e($a.sucs).length; fb++) { eb = ca($a.sucs[fb], $a.id, true); if (eb.erro) return eb.erro; }
var gb = fa(e($a.sucs).length > 0);
if (gb) return gb;
var hb = Y.itemDisco(db.item);
for (ab in $a) if (b($a, ab) && !b(hb, ab) && ["nome", "dur", "resp", "proposta", "apos", "preds", "sucs", "nia", "nota", "id"].indexOf(ab) < 0) hb[ab] = $a[ab];
var ib = Wa.indice != null && isFinite(Wa.indice) ? Math.max(0, Math.min(Xa.length, Math.round(Wa.indice))) : Xa.length;
Xa.splice(ib, 0, hb);
return null;
}
if (!Za || !p(Za)) return "esta tarefa sem preço não existe mais";
var jb = JSON.parse(JSON.stringify(Za)), kb = null;
if (Wa.campo === "excluir") {
Xa.splice(Ya, 1);
Xa.forEach(function (vb) { if (p(vb) && d(vb.preds)) { vb.preds = vb.preds.filter(function (wb) { return !(wb && wb.i === Wa.id); }); da(vb); } });
return null;
} else if (Wa.campo === "nome") {
var lb = String(Wa.para == null ? "" : Wa.para).replace(/\s+/g, " ").trim().slice(0, 80);
if (!lb) return "a tarefa precisa de nome";
jb.nome = lb;
} else if (Wa.campo === "duracao") {
if (!(typeof Wa.para === "number" && isFinite(Wa.para) && Math.floor(Wa.para) === Wa.para && Wa.para >= 0 && Wa.para <= 999)) return "duração inválida (inteiro de 0 a 999; 0 = marco)";
jb.dur = Wa.para;
} else if (Wa.campo === "resp") {
if (Y.RESP.indexOf(Wa.para) < 0) return "responsável inválido";
jb.resp = Wa.para;
} else if (Wa.campo === "proposta") {
jb.proposta = Wa.para === true;
} else if (Wa.campo === "nia") {
if (Wa.para != null && !/^\d{4}-\d{2}-\d{2}$/.test(String(Wa.para))) return "data inválida";
if (Wa.para == null) delete jb.nia; else jb.nia = String(Wa.para);
} else if (Wa.campo === "nota") {
jb.nota = String(Wa.para == null ? "" : Wa.para).slice(0, 120);
} else if (Wa.campo === "predecessoras" || Wa.campo === "sucessoras") {
var mb = Wa.campo === "sucessoras", nb = [], ob = {};
if (!d(Wa.para)) return "a lista de ligações é obrigatória";
for (var pb = 0; pb < Wa.para.length; pb++) {
var qb = ca(Wa.para[pb], Wa.id, mb);
if (qb.erro) return qb.erro;
if (b(ob, qb.el.i)) return "a mesma ligação duas vezes";
ob[qb.el.i] = true;
nb.push(qb.el);
}
if (mb) {
var rb = {};
e(Za.sucs).forEach(function (vb) { if (vb && vb.i != null) rb[vb.i] = true; });
var sb = fa(nb.some(function (vb) { return !b(rb, vb.i); }));
if (sb) return sb;
}
jb[mb ? "sucs" : "preds"] = nb;
} else if (Wa.campo === "mover") {
var tb = Wa.para || {};
if (tb.apos != null && !b(Z, tb.apos)) return "etapa que não existe (" + tb.apos + ")";
if (tb.apos == null) delete jb.apos; else jb.apos = tb.apos;
Xa.splice(Ya, 1);
var ub = tb.indice != null && isFinite(tb.indice) ? Math.max(0, Math.min(Xa.length, Math.round(tb.indice))) : Xa.length;
Xa.splice(ub, 0, da(jb));
return kb;
} else return "campo desconhecido: " + Wa.campo;
Xa[Ya] = da(jb);
return kb;
}
function ha(Wa) {
if (!Y || !Y.pronto) return "o módulo das tarefas sem preço não carregou";
var Xa = Wa.para == null ? [] : Wa.para;
if (!d(Xa)) return "a lista de tarefas é obrigatória";
var Ya = b(I, "extras") ? I.extras : [];
if (!d(Ya)) return "a lista de tarefas sem preço deste cronograma está ilegível — nada foi gravado";
var Za = {}, _a = {};
for (var $a = 0; $a < Xa.length; $a++) {
var ab = Y.lerElo(Xa[$a]);
if (ab.erro) return "ligação inválida";
if (ba(Ya, ab.i) < 0) return "tarefa sem preço que não existe (" + ab.i + ")";
if (b(_a, ab.i)) return "a mesma tarefa duas vezes";
_a[ab.i] = true;
Za[ab.i] = ab;
}
var bb = false;
Ya.forEach(function (db) {
if (!p(db) || !b(Za, db.id)) return;
if (!e(db.sucs).some(function (eb) { return eb && eb.i === Wa.id; })) bb = true;
});
var cb = fa(bb);
if (cb) return cb;
Ya.forEach(function (db) {
if (!p(db)) return;
var eb = d(db.sucs) ? db.sucs : [], fb = eb.filter(function (gb) { return !(gb && gb.i === Wa.id); });
if (b(Za, db.id)) fb.push({ i: Wa.id, t: Za[db.id].t, l: Za[db.id].l });
if (fb.length || b(db, "sucs")) { db.sucs = fb; da(db); }
});
if (!Ya.length && !b(I, "extras")) return null;
return null;
}
function ia() { return M(I, "cal"); }
function ja() { return !!(I.exec && typeof I.exec === "object" && !d(I.exec) && I.exec.rede === true); }
function ka(Wa) {
var Xa = I.cal && typeof I.cal === "object" && !d(I.cal) ? I.cal : null;
if (!Xa || Wa == null) return null;
var Ya = (Xa.de && typeof Xa.de === "object" && !d(Xa.de)) ? Xa.de : {};
if (b(Ya, Wa)) return Ya[Wa];
var Za = K.folhaDe && K.folhaDe[Wa];
if (Za && b(Ya, Za)) return Ya[Za];
return (typeof Xa.padrao === "string" && Xa.padrao) ? Xa.padrao : null;
}
function la(Wa) {
var Xa = I.cal && typeof I.cal === "object" && !d(I.cal) ? I.cal : null;
if (!Xa || !K.folhaDe) return null;
var Ya = (Xa.de && typeof Xa.de === "object" && !d(Xa.de)) ? Xa.de : {}, Za = null;
Object.keys(Ya).forEach(function (_a) { if (!Za && K.folhaDe[_a] === Wa) Za = Ya[_a]; });
return Za;
}
function ma() {
var Wa = I.cal && typeof I.cal === "object" && !d(I.cal) ? I.cal : null;
if (!Wa) return [];
return d(Wa.lista) ? Wa.lista : [];
}
function na(Wa, Xa) { for (var Ya = 0; Ya < Wa.length; Ya++) if (Wa[Ya] && Wa[Ya].id === Xa) return Ya; return -1; }
function oa(Wa) {
var Xa = I.rede && typeof I.rede === "object" && !d(I.rede) ? I.rede : null;
if (!Xa) return null;
var Ya = null, Za = null;
["etapas", "folhas"].forEach(function ($a) {
var ab = Xa[$a];
if (!ab || typeof ab !== "object" || d(ab) || !b(ab, Wa)) return;
Ya = ab[Wa];
e(Ya && Ya.e).forEach(function (bb) { if (!Za && bb && (bb.t === "TT" || bb.t === "IT")) Za = bb.t; });
});
var _a = Xa.datas;
if (!Za && _a && typeof _a === "object" && !d(_a) && b(_a, Wa) && (_a[Wa].t === "dta" || _a[Wa].t === "nta")) Za = _a[Wa].t;
return Za;
}
function pa(Wa) {
var Xa = c("CronoCal", "./cronocal.js");
if (!Xa || !Xa.pronto) return "o módulo dos calendários não carregou";
var Ya = ma();
if (Wa.campo === "lista") {
if (Wa.para === null) {
var Za = na(Ya, Wa.id);
if (Za < 0) return "calendário que não existe";
var _a = ia(), $a = [];
Object.keys((_a.de && typeof _a.de === "object" && !d(_a.de)) ? _a.de : {}).forEach(function (wb) { if (_a.de[wb] === Wa.id) $a.push(wb); });
if ($a.length) return "este calendário está em " + $a.length + " linha(s) — tire-o delas antes de excluir";
if (_a.padrao === Wa.id) return "este calendário é o padrão das linhas sem atribuição — troque o padrão antes de excluir";
Ya.splice(Za, 1);
if (!Ya.length) delete _a.lista; else _a.lista = Ya;
if (!Object.keys(_a).filter(function (wb) { return wb !== "v"; }).length) delete I.cal;
return null;
}
var ab = { id: Wa.id }, bb, cb = Wa.para || {};
for (bb in cb) if (b(cb, bb) && bb !== "id") ab[bb] = cb[bb];
var db = Xa.validar(ab);
if (!db.ok) return db.erros[0].msg;
var eb = ia(); eb.v = 1;
var fb = d(eb.lista) ? eb.lista : (eb.lista = []);
var gb = na(fb, Wa.id);
if (gb < 0) fb.push(Xa.itemDisco(db.valor)); else fb[gb] = Xa.itemDisco(db.valor);
return null;
}
if (Wa.campo === "padrao") {
var hb = ia();
if (Wa.para == null) { delete hb.padrao; }
else { if (na(Ya, Wa.para) < 0) return "calendário que não existe (" + Wa.para + ")"; hb.v = 1; hb.padrao = String(Wa.para); }
if (!Object.keys(hb).filter(function (wb) { return wb !== "v"; }).length) delete I.cal;
return null;
}
if (Wa.campo !== "de") return "operação de calendário desconhecida (" + Wa.campo + ")";
var ib = Wa.id, jb = ia(), kb, lb, mb;
if (Wa.para != null && na(Ya, Wa.para) < 0) return "calendário que não existe (" + Wa.para + ")";
kb = (jb.de && typeof jb.de === "object" && !d(jb.de)) ? jb.de : null;
var nb = kb && b(kb, ib) ? kb[ib] : null;
if (Wa.para != null && Wa.para !== nb) {
if (K.inicioFixo === false) { L.portaInicio = true; return "atribuir calendário a uma linha exige o início fixo da obra"; }
var ob = oa(ib);
if (ob) return "esta linha tem “" + (ob === "TT" ? "termina junto" : ob === "IT" ? "termina quando o outro começa" : "terminar em data") +
"”, que não vale em calendário próprio: o vão em dias úteis da obra muda com o dia da semana em que a frente começa. Solte a ligação (ou a data) antes de atribuir o calendário";
if (qa(ib)) return "esta etapa tem ligação com subetapa de outra etapa, que não vale em calendário próprio — solte a ligação antes de atribuir o calendário";
if (sa(ib)) return "esta etapa tem subetapa com “termina junto” ou “terminar em data” — em calendário próprio essa conta não é exata; solte a ligação da subetapa antes";
if (ja() && b(Z, ib) && ra(ib))
return "esta etapa é detalhada pelas subetapas e o cronograma executivo está ligado — em calendário próprio a conta dela deixa de bater com a de um aparelho na versão anterior do app, que mostraria outro prazo sem aviso. " +
"Ponha o calendário numa frente que não seja detalhada pelas subetapas (ou tire o detalhamento desta), ou desligue o cronograma executivo antes";
}
if (Wa.para == null) {
if (!kb || !b(kb, ib)) return null;
delete kb[ib];
if (!Object.keys(kb).length) delete jb.de;
lb = (jb.dur && typeof jb.dur === "object" && !d(jb.dur)) ? jb.dur : null;
mb = (jb.agente && typeof jb.agente === "object" && !d(jb.agente)) ? jb.agente : null;
if (lb && b(lb, ib)) { delete lb[ib]; if (!Object.keys(lb).length) delete jb.dur; }
if (mb && b(mb, ib)) { delete mb[ib]; if (!Object.keys(mb).length) delete jb.agente; }
if (!Object.keys(jb).filter(function (wb) { return wb !== "v"; }).length) delete I.cal;
return null;
}
jb.v = 1;
M(jb, "de")[ib] = String(Wa.para);
var pb = b($, ib) && !b(Z, ib);
var qb = pb ? (I.sub && I.sub.duracoes) : I.duracoes;
var rb = pb ? (I.sub && I.sub.agente) : I.duracoesAgente;
if (qb && typeof qb === "object" && b(qb, ib) && f(qb[ib], 0) > 0) {
var sb = (rb && typeof rb === "object" && b(rb, ib)) ? rb[ib] : null;
var tb = I.mat && typeof I.mat === "object" && !d(I.mat) ? I.mat : null;
var ub = tb && (pb ? tb.folhas : tb.etapas);
var vb = !!(ub && typeof ub === "object" && b(ub, ib)) || sb === "subetapas";
if (!vb) {
M(jb, "dur")[ib] = Math.round(f(qb[ib], 0) * 100) / 100;
M(jb, "agente")[ib] = sb || "usuario";
delete qb[ib];
if (rb && typeof rb === "object" && b(rb, ib)) delete rb[ib];
}
}
return null;
}
function qa(Wa) {
var Xa = I.rede && typeof I.rede === "object" && !d(I.rede) ? I.rede : null;
if (!Xa || !K.folhaDe) return false;
var Ya = false;
["etapas", "folhas"].forEach(function (Za) {
var _a = Xa[Za];
if (!_a || typeof _a !== "object" || d(_a)) return;
Object.keys(_a).forEach(function ($a) {
e(_a[$a] && _a[$a].e).forEach(function (ab) {
if (!ab || typeof ab.i !== "string") return;
var bb = K.folhaDe[ab.i], cb = Za === "folhas" ? K.folhaDe[$a] : $a;
if (bb && cb && bb !== cb && (bb === Wa || cb === Wa)) Ya = true;
});
});
});
return Ya;
}
function ra(Wa) {
var Xa = false;
e(K.orc && K.orc.etapas).forEach(function (Ya) {
if (!Ya || Ya.id !== Wa) return;
if (e(Ya.subetapas).length) Xa = true;
});
if (!Xa && K.folhaDe && typeof K.folhaDe === "object")
Object.keys(K.folhaDe).forEach(function (Ya) { if (K.folhaDe[Ya] === Wa) Xa = true; });
return Xa;
}
function sa(Wa) {
var Xa = I.rede && typeof I.rede === "object" && !d(I.rede) ? I.rede : null;
if (!Xa || !K.folhaDe) return false;
var Ya = false, Za = Xa.folhas, _a = Xa.datas;
if (Za && typeof Za === "object" && !d(Za)) Object.keys(Za).forEach(function ($a) {
if (K.folhaDe[$a] !== Wa) return;
e(Za[$a] && Za[$a].e).forEach(function (ab) { if (ab && (ab.t === "TT" || ab.t === "IT")) Ya = true; });
});
if (_a && typeof _a === "object" && !d(_a)) Object.keys(_a).forEach(function ($a) {
if (K.folhaDe[$a] !== Wa) return;
if (_a[$a] && (_a[$a].t === "dta" || _a[$a].t === "nta")) Ya = true;
});
return Ya;
}
for (var ta = 0; ta < X.length; ta++) {
var ua = X[ta];
if (!ua || ua.id == null) { L.erros.push("operação sem id"); continue; }
if (ua.alvo === "calendario") {
var va = pa(ua);
if (va) { L.erros.push(va + " (" + ua.id + ")"); continue; }
L.aplicadas++;
continue;
}
if (ua.alvo === "extra") {
var wa = ga(ua);
if (wa) { L.erros.push(wa + " (" + ua.id + ")"); continue; }
L.aplicadas++;
continue;
}
if (ua.alvo === "etapa" && ua.campo === "porExtras") {
var xa = ha(ua);
if (xa) { L.erros.push(xa + " (" + ua.id + ")"); continue; }
L.aplicadas++;
continue;
}
var ya = ua.alvo === "folha";
var za = ya ? I.sub : I;
var Aa = ya ? function () { return M(I, "sub"); } : function () { return I; };
if (ua.campo === "duracao") {
if (ua.para === null) {
r(za, "duracoes", ua.id);
r(za, "marcos", ua.id);
} else if (ua.para === 0) {
M(Aa(), "marcos")[ua.id] = true;
r(za, "duracoes", ua.id);
} else {
var Ba = Math.round(f(ua.para, 0));
if (!(Ba >= 1)) { L.erros.push("duração inválida em " + ua.id); continue; }
M(Aa(), "duracoes")[ua.id] = Ba;
r(za, "marcos", ua.id);
}
r(za, ya ? "agente" : "duracoesAgente", ua.id);
r(za, "iaMotivos", ua.id);
} else if (ua.campo === "predecessoras") {
if (ua.para === null) {
r(za, "predecessoras", ua.id);
r(za, "lags", ua.id);
r(za, "tipos", ua.id);
} else if (d(ua.para)) {
var Ca = d(I.extras) ? I.extras : [], Da = null;
ua.para.forEach(function (Wa) { if (!Da && (ba(Ca, Wa) >= 0 || (typeof Wa === "string" && Wa.indexOf("x_") === 0 && !b(Z, Wa)))) Da = Wa; });
if (Da) { L.erros.push("a tarefa sem preço " + Da + " não entra na lista de dependências da etapa — ligue-a pela própria tarefa (" + ua.id + ")"); continue; }
M(Aa(), "predecessoras")[ua.id] = ua.para.slice();
} else { L.erros.push("predecessoras precisa ser lista em " + ua.id); continue; }
if (!ua.daRede && T(ya ? "folhas" : "etapas", ua.id)) L.avisos.push({ tipo: "rede-apagada", id: ua.id });
} else if (ua.campo === "lags") {
if (ua.para == null || typeof ua.para !== "object" || !Object.keys(ua.para).length) r(za, "lags", ua.id);
else {
var Ea = {}, Fa = Object.keys(ua.para), Ga;
for (Ga = 0; Ga < Fa.length; Ga++) Ea[Fa[Ga]] = Math.round(f(ua.para[Fa[Ga]], 0));
M(Aa(), "lags")[ua.id] = Ea;
}
if (!ua.daRede && T(ya ? "folhas" : "etapas", ua.id)) L.avisos.push({ tipo: "rede-apagada", id: ua.id });
} else if (ua.campo === "tipos") {
if (!ya) { L.erros.push("começa junto (II) só existe entre subetapas (" + ua.id + ")"); continue; }
if (ua.para == null || typeof ua.para !== "object" || !Object.keys(ua.para).length) r(za, "tipos", ua.id);
else {
var Ha = {}, Ia = Object.keys(ua.para), Ja, Ka = false;
for (Ja = 0; Ja < Ia.length; Ja++) { if (ua.para[Ia[Ja]] === "II") Ha[Ia[Ja]] = "II"; else Ka = true; }
if (Ka) { L.erros.push("tipo de elo inválido em " + ua.id + " (só existe II)"); continue; }
M(Aa(), "tipos")[ua.id] = Ha;
}
if (!ua.daRede && T("folhas", ua.id)) L.avisos.push({ tipo: "rede-apagada", id: ua.id });
} else if (ua.campo === "rede") {
var La = ya ? "folhas" : "etapas";
if (ua.para == null) { T(La, ua.id); L.aplicadas++; continue; }
var Ma = ua.para && d(ua.para.elos) ? ua.para.elos : null, Na = null, Oa = {};
if (!Ma) Na = "rede sem a lista de ligações";
else Ma.forEach(function (Wa) {
if (Na) return;
if (!Wa || typeof Wa.i !== "string" || !Wa.i) Na = "ligação sem o id";
else if (V.indexOf(String(Wa.t || "TI")) < 0) Na = "tipo de ligação inválido (" + Wa.t + ")";
else if (Wa.l != null && !(typeof Wa.l === "number" && isFinite(Wa.l) && Math.floor(Wa.l) === Wa.l && Math.abs(Wa.l) <= 999)) Na = "espera inválida";
else if (Wa.i === ua.id) Na = "ligação para a própria tarefa";
else if (b(Oa, Wa.i)) Na = "a mesma ligação duas vezes";
else Oa[Wa.i] = true;
});
if (Na || !O) { L.erros.push((Na || "o módulo da rede não carregou") + " em " + ua.id); continue; }
var Pa = null;
Ma.forEach(function (Wa) {
if (Pa) return;
var Xa = String(Wa.t || "TI");
if ((Xa === "TT" || Xa === "IT") && (ka(ua.id) || (!ya && la(ua.id)))) {
Pa = "“" + (Xa === "TT" ? "termina junto" : "termina quando o outro começa") + "” não vale em linha de calendário próprio: o vão em dias úteis da obra muda com o dia da semana em que a frente começa. Use “depois de”, ou tire o calendário da linha";
return;
}
var Ya = K.folhaDe && K.folhaDe[Wa.i], Za = ya ? (K.folhaDe && K.folhaDe[ua.id]) : ua.id;
if (Ya && Za && Ya !== Za && (ka(Ya) || ka(Za) || la(Ya) || la(Za)))
Pa = "ligação com subetapa de outra etapa não vale quando uma das duas etapas tem calendário próprio — a etapa anda em bloco, e o bloco em outro calendário não tem conta exata";
});
if (Pa) { L.erros.push(Pa + " (" + ua.id + ")"); continue; }
U(La, ua.id, { e: Ma.map(function (Wa) { return O.eloDisco({ i: Wa.i, t: Wa.t || "TI", l: Wa.l == null ? null : Wa.l }); }) });
} else if (ua.campo === "restricaoData") {
var Qa = ua.para ? String(ua.para.tipo || "") : null;
var Ra = ya ? (ua.etapaId != null ? String(ua.etapaId) : null) : ua.id;
if (ua.para == null) {
if (!ya) r(I, "restricoes", ua.id);
T("datas", ua.id);
L.aplicadas++;
continue;
}
if (W.indexOf(Qa) < 0) { L.erros.push("tipo de restrição inválido em " + ua.id); continue; }
if (Qa !== "mtp" && !/^\d{4}-\d{2}-\d{2}$/.test(String(ua.para.data || ""))) { L.erros.push("data de restrição inválida em " + ua.id); continue; }
if (Qa === "mtp" && K.inicioFixo === false) { L.portaInicio = true; L.erros.push("“o mais tarde possível” exige o início fixo da obra (" + ua.id + ")"); continue; }
if ((Qa === "dta" || Qa === "nta") && !ya && la(ua.id) && !ka(ua.id)) {
L.erros.push("esta etapa tem subetapa em calendário próprio: “" + (Qa === "dta" ? "deve terminar em" : "não terminar antes de") +
"” não tem conta exata aí. Ponha a data na própria subetapa, ou tire o calendário dela (" + ua.id + ")");
continue;
}
if (ya) {
if (Ra == null) { L.erros.push("restrição de subetapa sem a etapa dela (" + ua.id + ")"); continue; }
var Sa = { t: Qa };
if (Qa !== "mtp") Sa.d = String(ua.para.data);
U("datas", ua.id, Sa, Ra);
} else if (Qa === "nia" || Qa === "tae") {
M(I, "restricoes")[ua.id] = { tipo: Qa, data: String(ua.para.data) };
if (Qa === "tae") U("datas", ua.id, { t: "tae" }, ua.id);
else T("datas", ua.id);
} else {
r(I, "restricoes", ua.id);
var Ta = { t: Qa };
if (Qa !== "mtp") Ta.d = String(ua.para.data);
U("datas", ua.id, Ta, ua.id);
}
} else { L.erros.push("campo desconhecido: " + ua.campo); continue; }
L.aplicadas++;
}
if (d(I.extras) && !I.extras.length && S.indexOf('"extras"') < 0) delete I.extras;
if (N && typeof N._reassinar === "function" && R) N._reassinar(I, R);
L.mudou = JSON.stringify(I) !== S;
if (L.mudou && typeof K.medirTeto === "function") {
var Ha = null;
try { Ha = K.medirTeto(I); } catch (Wa) { Ha = null; }
if (Ha) {
var Ua = JSON.parse(P), Va;
for (Va in I) if (b(I, Va)) delete I[Va];
for (Va in Ua) if (b(Ua, Va)) I[Va] = Ua[Va];
L.teto = Ha; L.mudou = false; L.aplicadas = 0;
L.erros.push("o cronograma ficaria com " + Math.round(Ha.bytes / 102.4) / 10 + " KB (limite " + Math.round(Ha.teto / 102.4) / 10 + " KB) — nada foi gravado");
}
}
return L;
},
lerDataBR: function (I) {
var J = String(I == null ? "" : I).trim();
if (!J) return null;
var K = /^(\d{4})-(\d{2})-(\d{2})$/.exec(J);
var L = /^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/.exec(J);
var M, N, O;
if (K) { M = +K[1]; N = +K[2]; O = +K[3]; }
else if (L) { O = +L[1]; N = +L[2]; M = +L[3]; if (L[3].length === 2) M += M < 70 ? 2000 : 1900; }
else return null;
var P = new Date(M, N - 1, O);
if (P.getFullYear() !== M || P.getMonth() !== N - 1 || P.getDate() !== O) return null;
return M + "-" + ("0" + N).slice(-2) + "-" + ("0" + O).slice(-2);
},
opsDoAvanco: function (I, J, K, L) {
L = L || {};
var M = I && I.id, N = String(K == null ? "" : K).trim();
if (!M) return { ok: false, msg: "tarefa sem identificação." };
var O = [], P = null;
function Q(U) {
if (!U) return null;
var V = H.lerDataBR ? H.lerDataBR(U) : null;
if (V) return V;
return /^\d{4}-\d{2}-\d{2}$/.test(U) ? U : undefined;
}
if (J === "pct") {
if (N === "") return { ok: true, ops: [{ alvo: "avanco", id: M, campo: "p", para: null }] };
var R = Number(N.replace(/%/g, "").replace(",", "."));
if (!isFinite(R) || R < 0 || R > 100) return { ok: false, msg: "o % concluído vai de 0 a 100." };
R = Math.round(R * 10) / 10;
O.push({ alvo: "avanco", id: M, campo: "p", para: R });
if (R === 100) P = "100% exige o fim real: informe a data em que a tarefa terminou.";
} else if (J === "ir" || J === "fr") {
var S = Q(N);
if (S === undefined) return { ok: false, msg: "data inválida (use dd/mm/aaaa)." };
O.push({ alvo: "avanco", id: M, campo: J === "ir" ? "i" : "f", para: S });
if (J === "fr" && S) {
O.push({ alvo: "avanco", id: M, campo: "p", para: 100 });
P = "fim real em " + N + " — a tarefa fica como concluída (100%).";
}
if (J === "fr" && !S) P = "sem fim real, a tarefa volta a “em andamento”.";
} else if (J === "rest") {
if (N === "") O.push({ alvo: "avanco", id: M, campo: "r", para: null });
else {
var T = Number(N.replace(",", "."));
if (!isFinite(T) || T < 0 || T > 9999) return { ok: false, msg: "dias que faltam: um número de 0 a 9999." };
O.push({ alvo: "avanco", id: M, campo: "r", para: T });
P = "com os dias que faltam informados, o % passa a ser só indicativo: quem manda na data é este número.";
}
} else return { ok: false, msg: "campo de avanço desconhecido (" + J + ")." };
void L;
return { ok: true, ops: O, msg: P };
},
aplicarAvanco: function (I, J) {
var K = { mudou: false, aplicadas: 0, erros: [], rec: null };
if (!I || typeof I !== "object" || d(I)) { K.erros.push("registro de avanço ausente"); return K; }
if (!d(I.nos)) { K.erros.push("a lista de tarefas do avanço está ilegível — nada foi gravado"); return K; }
var L = {}, M;
for (M in I) if (b(I, M)) L[M] = I[M];
L.nos = I.nos.map(function (Q) {
if (!Q || typeof Q !== "object" || d(Q)) return Q;
var R = {}, S;
for (S in Q) if (b(Q, S)) R[S] = Q[S];
return R;
});
var N = JSON.stringify(L.nos);
var O = { p: 1, i: 1, f: 1, r: 1 };
function P(Q) { for (var R = 0; R < L.nos.length; R++) if (L.nos[R] && L.nos[R].id === Q) return R; return -1; }
e(J).forEach(function (Q) {
if (!Q || Q.alvo !== "avanco" || Q.id == null) { K.erros.push("operação de avanço sem id"); return; }
var R = P(Q.id);
if (Q.campo === "excluir") {
if (R < 0) { K.erros.push("não há avanço lançado em " + Q.id); return; }
L.nos.splice(R, 1); K.aplicadas++; return;
}
if (!b(O, Q.campo)) { K.erros.push("campo de avanço desconhecido: " + Q.campo); return; }
var S;
if (R < 0) {
if (Q.para == null) { K.aplicadas++; return; }
S = { id: Q.id }; L.nos.push(S);
} else S = L.nos[R];
var T = b(S, Q.campo) ? S[Q.campo] : undefined;
if (Q.para == null) delete S[Q.campo]; else S[Q.campo] = Q.para;
var U = JSON.stringify(T === undefined ? null : T) !== JSON.stringify(Q.para == null ? null : Q.para);
if (U && S.o === "medicao") { delete S.o; delete S.b; }
if (U) S.em = Q.em || S.em;
K.aplicadas++;
});
K.mudou = JSON.stringify(L.nos) !== N;
K.rec = L;
return K;
},
resumoAvanco: function (I, J) {
var K = {}, L = [];
e(I).forEach(function (M) { if (M && M.id != null) K[M.id] = true; });
Object.keys(K).forEach(function (M) {
var N = e(I).filter(function (O) { return O.id === M; }).map(function (O) { return O.campo; });
L.push(((J && J[M]) || M) + ": " + N.join(", "));
});
return L;
},
resumoOps: function (I, J, K, L) {
L = L || {};
var M = this, N = [], O = {};
var P = L.Cronograma || ((typeof Cronograma !== "undefined") ? Cronograma : null);
function Q(W) {
if (J && J.id === W) return m(J);
var X = K ? M.acharNo(K, W) : null;
if (!X && L.rDepois) X = M.acharNo(L.rDepois, W);
return X ? m(X) : "";
}
e(I).forEach(function (W) {
if (!W) return;
var X = "", Y = W.alvo !== "extra" && (W.campo === "predecessoras" || W.campo === "lags" || W.campo === "tipos" || W.campo === "rede" || W.campo === "porExtras");
if (W.alvo === "extra") X = M._txtExtra(W);
else if (W.alvo === "calendario" && W.campo === "de") X = M._txtCalendario(W, L);
else if (W.campo === "duracao") X = M._txtDuracao(W, L.rDepois);
else if (W.campo === "restricaoData") X = M._txtRestricao(W);
if (!X && !Y) return;
var Z = String(W.id);
if (!b(O, Z)) { O[Z] = { nome: Q(W.id), t: [] }; N.push(O[Z]); }
var _ = O[Z];
if (!Y) { _.t.push(X); return; }
if (!_.pred) { _.pred = { alvo: W.alvo }; _.t.push(_.pred); }
_.pred[W.campo] = W;
});
if (!N.length) return "";
var R = [];
for (var S = 0; S < N.length; S++) {
var T = [];
for (var U = 0; U < N[S].t.length; U++) {
var V = N[S].t[U];
T.push(typeof V === "string" ? V : M._txtPreds(V, J, K, P));
}
R.push((N[S].nome ? N[S].nome + " — " : "") + T.join(" · "));
}
return R.join(" · ") + ".";
},
_txtExtra: function (I) {
var J = I.para;
switch (I.campo) {
case "criar": return "tarefa sem preço criada" + (J && J.dur === 0 ? " (marco)" : (J && J.dur ? " (" + n(J.dur) + ")" : ""));
case "excluir": return "tarefa sem preço excluída";
case "nome": return "nome: " + String(J == null ? "" : J);
case "duracao": return J === 0 ? "marco (duração 0)" : "duração: " + (I.de != null ? I.de + " → " : "") + n(J);
case "resp": return "responsável: " + ({ cliente: "contratante", construtora: "construtora", terceiro: "terceiro" }[J] || J);
case "proposta": return J ? "aparece na proposta" : "não aparece na proposta";
case "nia": return J ? "não começa antes de " + k(J) : "sem data mínima";
case "nota": return "nota atualizada";
case "predecessoras": return "Depende de: " + (I.paraTxt ? I.paraTxt : (e(J).length ? e(J).length + " item(ns)" : "vazio, começa no início da obra")) + (I.de != null && I.de !== I.paraTxt ? " (era " + (I.de === "" ? "vazio" : I.de) + ")" : "");
case "sucessoras": return "segura " + e(J).length + " etapa(s)";
case "mover": return "movida na lista";
default: return "";
}
},
NOMES_RESTRICAO: { nia: "não iniciar antes de", tae: "não terminar depois de", dia: "deve iniciar em", dta: "deve terminar em",
nta: "não terminar antes de", nid: "não iniciar depois de", mtp: "o mais tarde possível" },
_txtCalendario: function (I, J) {
var K = e(J && J.cal), L = "", M = "";
K.forEach(function (P) {
if (!P) return;
if (I.para != null && String(P.id) === String(I.para)) L = String(P.nome || P.id);
if (I.de != null && String(P.id) === String(I.de)) M = String(P.nome || P.id);
});
var N = I.para == null ? "a régua da obra" : (L || String(I.para));
var O = I.de == null ? "a régua da obra" : (M || String(I.de));
return "calendário: " + N + " (era " + O + ")";
},
_txtRestricao: function (I) {
if (!I.para) return "data fixada removida — volta para onde a rede põe";
var J = I.para.tipo, K = this.NOMES_RESTRICAO[J] || J;
if (J === "nia") return "início fixado em " + k(I.para.data) + " (não iniciar antes de)";
if (J === "mtp") return "restrição: o mais tarde possível (usa só a folga livre; nenhuma outra tarefa muda)";
return "restrição: " + K + " " + k(I.para.data) + (/^(dta|nta|tae)$/.test(J) ? " (último dia de trabalho)" : "");
},
_txtDuracao: function (I, J) {
var K = (I.de == null || !isFinite(Number(I.de))) ? null : Math.round(Number(I.de));
if (I.para === 0) return "marco (duração 0" + (K ? "; era " + n(K) : "") + ")";
if (I.para === null) {
var L = J ? this.acharNo(J, I.id) : null;
var M = L ? Number(o(L) && L.duracaoRede != null ? L.duracaoRede : L.duracao) : NaN;
if (L && L.marco) M = 0;
return "duração: volta à estimativa" + (isFinite(M)
? " (" + n(Math.round(M)) + (K != null ? "; era " + K : "") + ")"
: (K != null ? " (era " + n(K) + ")" : ""));
}
var N = f(I.para, 0);
return "duração: " + (K != null ? K + " → " : "") + n(N);
},
_numsPred: function (I, J) {
var K = {}, L = e(I && I.etapas);
if (J) e(I && I.atividades).forEach(function (M) { if (M && M.numero != null) K[M.id] = M.numero; });
else if (L.length) L.forEach(function (M, N) { if (M) K[M.id] = N + 1; });
else e(I && I.atividades).forEach(function (M) { if (M && M.tipo === "etapa") K[M.id] = M.numero; });
return K;
},
_vazioPred: function (I, J, K) {
if (!J || !I) return "a anterior";
var L = K ? e(I.atividades).filter(function (O) { return o(O) && O.etapaId === J.etapaId; }) : e(I.etapas);
var M = -1;
for (var N = 0; N < L.length; N++) if (L[N] && L[N].id === J.id) { M = N; break; }
if (M === 0) return K ? "o início da etapa" : "o início da obra";
return "a anterior";
},
_txtPreds: function (I, J, K, L) {
var M = I.predecessoras, N = I.lags, O = I.tipos, P = I.rede, Q = I.porExtras, R = I.alvo === "folha";
if (Q && typeof Q.paraTxt === "string") return "Depende de: " + (Q.paraTxt === "" ? "vazio, " + this._vazioPred(K, (J && J.id === Q.id) ? J : (K ? this.acharNo(K, Q.id) : null), R) : Q.paraTxt) +
(Q.de != null && Q.de !== Q.paraTxt ? " (era " + (Q.de === "" ? "vazio" : Q.de) + ")" : "");
if (Q && !M && !P) return "tarefas sem preço que a seguram: " + e(Q.para).length;
if (P && P.para) return "Depende de: " + P.paraTxt + (P.de != null && P.de !== P.paraTxt ? " (era " + (P.de === "" ? "vazio: " + this._vazioPred(K, (J && J.id === P.id) ? J : (K ? this.acharNo(K, P.id) : null), R) : P.de) + ")" : "");
if (!M && !N && !O) return "";
var S = (M || N || O).id;
var T = (J && J.id === S) ? J : (K ? this.acharNo(K, S) : null);
var U = K ? this._numsPred(K, R) : null;
var V = !!(L && U && typeof L.predsTexto === "function" && typeof L.predsTextoSub === "function");
function W($) { return R ? L.predsTextoSub($, U) : L.predsTexto($, U); }
function X($, aa) { return $ ? (($.para && typeof $.para === "object" && !d($.para)) ? $.para : {}) : (aa || {}); }
var Y = null, Z = null;
if (M && typeof M.paraTxt === "string") Y = M.paraTxt;
else if (M && M.para === null) Y = "";
else if (V && (M || T)) Y = W({ preds: M ? e(M.para) : e(T && T.preds), predLag: X(N, T && T.predLag), predTipo: X(O, T && T.predTipo), predsExplicito: true });
if (M && typeof M.de === "string") Z = M.de;
else if (V && T) Z = T.predsExplicito ? W(T) : "";
if (Y === null) return M ? "passou a depender de " + (e(M.para).length ? e(M.para).length + " item(ns)" : "nada") : "deslocamento em relação à " + (R ? "subetapa" : "etapa") + " anterior";
var _ = this._vazioPred(K, T, R);
return "Depende de: " + (Y === "" ? "vazio, " + _ : Y) + (Z === null || Z === Y ? "" : " (era " + (Z === "" ? "vazio: " + _ : Z) + ")");
},
CAMPOS_CEL: { dur: 1, pred: 1, nome: 1, cal: 1, pct: 1, ir: 1, fr: 1, rest: 1 },
CAMPOS_AV: { pct: 1, ir: 1, fr: 1, rest: 1 },
celulaEditavel: function (I, J, K) {
K = K || {};
if (!b(this.CAMPOS_CEL, J)) return { ok: false, motivo: "Campo desconhecido: " + J + "." };
if (!I || I.id == null) return { ok: false, motivo: "Esta linha não existe mais neste cronograma." };
if (K.travado) return { ok: false, porta: "revisao", motivo: C };
if (b(this.CAMPOS_AV, J)) {
if (!K.plano) return { ok: false, porta: "plano",
motivo: "O avanço é lançado no plano de execução da obra, não no orçamento — ligue a obra a este orçamento e inicie o plano." };
if (I.tipo === "servico") return { ok: false, porta: "subetapa",
motivo: "O avanço é lançado na tarefa (etapa, subetapa ou tarefa sem preço), não no serviço — lance na linha de cima." };
if (I.tipo === "etapa" && K.exec && I.papel === "resumo")
return { ok: false, porta: "folha",
motivo: "No modo executivo quem manda na data é a subetapa: lance o avanço nas subetapas da etapa " + (I.numero || "") + ", ou desligue “Detalhar o prazo pelas subetapas”." };
return { ok: true };
}
if (J === "nome") {
if (!q(I)) return { ok: false, porta: "planilha",
motivo: "O nome da etapa e o da subetapa se editam na planilha do orçamento — aqui só o da tarefa sem preço." };
return { ok: true };
}
if (J === "cal") {
if (I.tipo === "servico") return { ok: false, porta: "subetapa",
motivo: "O calendário é da frente (etapa, subetapa ou tarefa sem preço), não do serviço — escolha na linha de cima." };
return { ok: true };
}
if (q(I)) return { ok: true };
var L = I.tipo === "servico";
if (L) {
var M = this._paiDoServico(I, K.nos);
var N = !M ? "subetapa dele" : (M.tipo === "etapa" ? "etapa " + M.numero : (M.tipo === "soltos" ? "linha " + M.numero + " (" + (M.nome || "serviços gerais da etapa") + ")" : "subetapa " + M.numero));
var O = !M || M.tipo !== "etapa" ? "da subetapa" : "da etapa";
var P = J === "dur" ? "A duração do serviço sai " : "O “Depende de” do serviço é o ";
if (M) {
var Q = this.celulaEditavel(M, J, K);
if (!Q.ok) {
var R = null;
e(K.nos).forEach(function (X) { if (X && X.tipo === "etapa" && X.id === I.etapaId) R = X; });
var S = (Q.porta === "detalhar" && R) ? this.celulaEditavel(R, J, K) : null;
if (S && S.ok)
return { ok: false, porta: "etapa", portaId: R.id,
motivo: P + "da " + N + ", que no modo padrão é desenhada dentro da etapa " + R.numero + ": edite " +
(J === "dur" ? "a duração" : "o “Depende de”") + " da etapa " + R.numero + " ou ligue “Detalhar o prazo pelas subetapas”." };
return { ok: false, porta: Q.porta, portaId: Q.portaId,
motivo: P + "da " + N + ", que agora também não se edita: " + Q.motivo };
}
}
return { ok: false, porta: "subetapa", portaId: M ? M.id : null,
motivo: P + O + "." + " Edite a " + N + "." };
}
var T = o(I), U = !!(K.cron && K.cron.exec && K.cron.exec.rede === true);
if (T && !U) return { ok: false, porta: "detalhar", motivo: D };
if (!T && J === "dur" && U) {
var V = null;
var W = null;
e(K.nos).forEach(function (X) { if (X && X.tipo === "etapa" && X.id === I.id) W = X; });
if (!W || typeof W.fonte !== "string" || !W.fonte) V = E;
else if (typeof K.motivoEtapaTravada !== "function") V = E;
else { try { V = K.motivoEtapaTravada(K.cron, e(K.nos), I.id); } catch (X) { V = E; } }
if (V) return { ok: false, porta: "subetapas", motivo: String(V).replace(/\s*Nada foi gravado\.?\s*$/, "") };
}
return { ok: true };
},
_paiDoServico: function (I, J) {
var K = e(J), L = null, M = null, N = null;
for (var O = 0; O < K.length; O++) {
var P = K[O];
if (!P) continue;
if (I.subEtapaId && P.id === I.subEtapaId && o(P)) L = P;
else if (P.tipo === "soltos" && P.etapaId === I.etapaId) M = P;
else if (P.tipo === "etapa" && P.id === I.etapaId) N = P;
}
return L || M || N;
},
lerDuracao: function (I) {
var J = String(I == null ? "" : I).trim();
if (!J) return null;
if (J.indexOf(",") > -1) {
if (J.split(",").length > 2) return null;
J = J.replace(/\./g, "").replace(",", ".");
} else if (/^\d{1,3}(\.\d{3})+$/.test(J)) J = J.replace(/\./g, "");
if (!/^\d+(\.\d+)?$/.test(J)) return null;
var K = parseFloat(J);
if (!isFinite(K) || K !== Math.floor(K) || K < 0 || K > 999) return null;
return K;
},
normalizarPreds: function (I) {
return String(I == null ? "" : I).trim()
.replace(/[\u2212\u2013]/g, "-")
.replace(/\s*([+\-])\s*(?=\d)/g, "$1")
.replace(/([+\-]\d+)\s*d(?=$|[\s,;])/gi, "$1")
.replace(/(\d|g)\s+(ii|tt|it|ti)(?=$|[\s,;+\-])/gi, "$1$2");
},
opsDaDigitacao: function (I, J, K, L, M) {
M = M || {};
var N = this;
var O = M.Cronograma || ((typeof Cronograma !== "undefined") ? Cronograma : null);
var P = M.CronoExecUI || ((typeof CronoExecUI !== "undefined") ? CronoExecUI : null);
function Q(va, wa) { var xa = { ok: false, ops: [], msg: va }, ya; for (ya in (wa || {})) if (b(wa, ya)) xa[ya] = wa[ya]; return xa; }
if (!O || typeof O.parsePreds !== "function" || typeof O.parsePredsSub !== "function")
return Q("O motor do cronograma não carregou nesta tela — nada foi gravado. Recarregue a página (Ctrl+F5).");
if (K === "cal") return this.opsDoCalendario(I, J, L, M);
if (b(this.CAMPOS_AV, K)) {
var R = this.celulaEditavel(J, K, { travado: M.travado, plano: M.plano, exec: M.exec });
if (!R.ok) return Q(R.motivo + " Nada foi gravado.", R.porta ? { porta: R.porta } : null);
var S = this.opsDoAvanco(J, K, L, M);
if (!S.ok) return Q(S.msg ? (S.msg.charAt(0).toUpperCase() + S.msg.slice(1) + " Nada foi gravado.") : "Não consegui ler este valor — nada foi gravado.");
if (K === "pct" && S.ops.length && S.ops[0].para != null) {
var T = (typeof M.avancoAtual === "function") ? M.avancoAtual(J.id) : undefined;
if (!T || typeof T !== "object")
return Q("Não consegui conferir o que já está lançado de avanço nesta tarefa — nada foi gravado. Recarregue a página (Ctrl+F5).");
var U = T.no || {};
if (!U.i) {
var V = J.dataInicio;
var W = (V && typeof V.getFullYear === "function")
? V.getFullYear() + "-" + ("0" + (V.getMonth() + 1)).slice(-2) + "-" + ("0" + V.getDate()).slice(-2) : null;
if (!W)
return Q("Sem início real o % não é avanço: o motor o descarta e a célula continua em 0,0%. " +
"Informe o Início real desta tarefa na coluna ao lado e digite o % de novo — nada foi gravado.");
if (T.corte && W > T.corte)
return Q("Esta tarefa está planejada para começar em " + k(W) + ", DEPOIS da data de corte (" +
k(T.corte) + ") — e sem início real o % não é avanço: o motor o descarta e a célula continua em 0,0%. " +
"Se ela já começou, informe o Início real na coluna ao lado e digite o % de novo. Nada foi gravado.");
S.ops.push({ alvo: "avanco", id: J.id, campo: "i", para: W });
S.msg = (S.msg ? S.msg + " " : "") + "Marquei o início real em " + k(W) +
" (a data planejada); se começou em outro dia, corrija na coluna Início real.";
}
if (U.f && Number(S.ops[0].para) < 100) {
S.ops.push({ alvo: "avanco", id: J.id, campo: "f", para: null });
S.msg = (S.msg ? S.msg + " " : "") + "Tirei o fim real de " + k(U.f) +
": com menos de 100% a tarefa volta a “em andamento”. Se ela terminou, informe 100%.";
}
}
return { ok: true, ops: S.ops, msg: S.msg || "" };
}
if (q(J)) return this._digitarExtra(I, J, K, L, M, O);
var X = this.celulaEditavel(J, K, { travado: M.travado, cron: M.cron, nos: e(I && I.atividades),
motivoEtapaTravada: (P && typeof P.motivoEtapaTravada === "function") ? function (va, wa, xa) { return P.motivoEtapaTravada(va, wa, xa); } : null });
if (!X.ok) return Q(X.motivo + " Nada foi gravado.", M.travado ? { travadoAprovacao: true, porta: X.porta } : (X.porta ? { porta: X.porta } : null));
var Y = o(J), Z = Y ? "folha" : "etapa", _ = J.id, $ = m(J);
var aa = String(L == null ? "" : L).trim(), ba;
var ca = Y ? (M.cron && M.cron.sub) : M.cron;
function da(va) { var wa = ca && ca[va]; return (wa && typeof wa === "object" && !d(wa) && b(wa, _)) ? JSON.parse(JSON.stringify(wa[_])) : null; }
if (K === "dur") {
var ea = J.marco ? 0 : (Y && J.duracaoRede != null ? J.duracaoRede : (J.duracao != null ? J.duracao : null));
if (aa === "") ba = [{ alvo: Z, id: _, campo: "duracao", de: ea, para: null }];
else {
var fa = this.lerDuracao(aa);
if (fa === null) return Q("“" + aa + "” não é duração válida para " + $ + " — use dias úteis inteiros de 1 a 999 (0 = marco; vazio = volta à estimativa). Nada foi gravado.");
ba = [{ alvo: Z, id: _, campo: "duracao", de: ea, para: fa }];
}
} else if (M.cron && typeof M.cron === "object" && !d(M.cron) && typeof O._parseRede === "function") {
var ga = this._digitarRede(I, J, aa, M, O);
if (!ga.ok) return Q(ga.msg, ga.porta ? { porta: ga.porta } : null);
if (!ga.ops.length) return { ok: true, ops: ga.ops, msg: "" };
return { ok: true, ops: ga.ops, msg: String(N.resumoOps(ga.ops, J, I, { Cronograma: O }) || "").replace(/\.\s*$/, "") + ga.bloco + "." };
} else {
var ha = this.normalizarPreds(aa), ia, ja = {}, ka = "", la;
if (Y) {
var ma = [];
e(I && I.atividades).forEach(function (va) {
if (!va) return;
if (o(va) && va.etapaId === J.etapaId) ma.push({ id: va.id, numero: va.numero });
if (va.numero != null) ja[va.id] = va.numero;
});
ia = O.parsePredsSub(ha, ma, _);
if (ia.invalidos.length) return Q("“" + ia.invalidos.join(", ") + "” não é subetapa válida em “Depende de” da subetapa " + $ +
" — use o nº de outra subetapa da MESMA etapa (" + ma.filter(function (va) { return va.id !== _; }).map(function (va) { return va.numero; }).join(", ") +
"); 0 = início da etapa; espera 2.1+3, avanço 2.1-1, começa junto 2.1II. Nada foi gravado.");
la = function (va) { return O.predsTextoSub(va, ja); };
} else {
var na = (d(M.ordemEtapas) && M.ordemEtapas.length) ? M.ordemEtapas : e(I && I.etapas).map(function (va) { return va && va.id; });
na.forEach(function (va, wa) { ja[va] = wa + 1; });
ia = O.parsePreds(ha, na, _);
if (ia.invalidos.length) {
var oa = ia.invalidos.join(", ");
var pa = ia.invalidos.some(function (va) { return /ii/i.test(va); });
var qa = ia.invalidos.some(function (va) { return /^\d+\.(\d+|g)/i.test(va); });
return Q(pa
? "“" + oa + "” não vale no “Depende de” da etapa " + $ + ": “começa junto” (II) só existe entre subetapas da MESMA etapa. Na etapa, use o nº da linha — 1, espera 1+7, avanço 1-3. Nada foi gravado."
: "“" + oa + "” não é etapa válida em “Depende de” da etapa " + $ + " — use o nº da linha (1 a " + na.length + "), sem apontar para a própria etapa; 0 = começa no início da obra; espera 1+7, avanço 1-3." +
(qa ? " (Nº com ponto é de subetapa: o elo entre subetapas se escreve na linha da subetapa.)" : "") + " Nada foi gravado.");
}
la = function (va) { return O.predsTexto(va, ja); };
}
ka = J.predsExplicito ? la(J) : "";
if (ia.preds === null) ba = [{ alvo: Z, id: _, campo: "predecessoras", de: ka, para: null, paraTxt: "" }];
else {
var ra = Object.keys(ia.lags).length ? ia.lags : null;
var sa = (Y && ia.tipos && Object.keys(ia.tipos).length) ? ia.tipos : null;
ba = [{ alvo: Z, id: _, campo: "predecessoras", de: ka, para: ia.preds.slice(),
paraTxt: la({ preds: ia.preds, predLag: ia.lags, predTipo: ia.tipos || {}, predsExplicito: true }) },
{ alvo: Z, id: _, campo: "lags", de: da("lags"), para: ra }];
if (Y) ba.push({ alvo: Z, id: _, campo: "tipos", de: da("tipos"), para: sa });
}
}
if (M.cron && typeof M.cron === "object" && !d(M.cron)) {
var ta = JSON.parse(JSON.stringify(M.cron)), ua = this.aplicarOps(ta, ba);
if (ua.erros.length) return Q("Não consegui montar esta alteração (" + ua.erros.join("; ") + ") — nada foi gravado.");
if (!ua.mudou) return { ok: true, ops: [], msg: "" };
}
return { ok: true, ops: ba, msg: N.resumoOps(ba, J, I, { Cronograma: O }) };
},
_digitarRede: function (I, J, K, L, M) {
var N = this, O = o(J), P = J.id, Q = m(J), R = L.cron;
var S = this.normalizarPreds(K);
var T = (d(L.ordemEtapas) && L.ordemEtapas.length) ? L.ordemEtapas : e(I && I.etapas).map(function (Ja) { return Ja && Ja.id; });
var U = [], V = {}, W = {}, X = {};
e(I && I.atividades).forEach(function (Ja) {
if (!Ja) return;
if (o(Ja)) { U.push({ id: Ja.id, numero: Ja.numero, etapaId: Ja.etapaId }); X[Ja.id] = Ja.etapaId; }
if (Ja.numero != null) V[Ja.id] = Ja.numero;
});
T.forEach(function (Ja, Ka) { W[Ja] = Ka + 1; if (!O) V[Ja] = Ka + 1; });
var Y = U.filter(function (Ja) { return Ja.etapaId === J.etapaId; });
var Z = e(I && I.extras).map(function (Ja) { return Ja.id; });
e(I && I.extras).forEach(function (Ja) { V[Ja.id] = Ja.numero; });
var _ = { folhas: U, etapaId: J.etapaId, etapas: T, extras: Z };
var $ = O ? M.parsePredsSub(S, Y, P, _) : M.parsePreds(S, T, P, _);
function aa(Ja) { return b(W, Ja) ? W[Ja] : "?"; }
if ($.invalidos.length) {
var ba = $.motivos[0] || {}, ca = $.invalidos.join(", ");
var da = Y.filter(function (Ja) { return Ja.id !== P; }).map(function (Ja) { return Ja.numero; }).join(", ");
var ea;
if (ba.motivo === "repetido") ea = "A mesma tarefa aparece duas vezes em “" + S + "” — entre duas tarefas só existe uma ligação.";
else if (ba.motivo === "linha") ea = "“" + ba.token + "” é o nº da linha da planilha; aqui use o nº da " + (O ? "subetapa (" + da + ")" : "etapa (1 a " + T.length + ")") + ".";
else if (ba.motivo === "tipo") ea = "“" + ba.token + "” não é tipo de ligação: use TI (termina → começa, o padrão), II (começam juntas), TT (terminam juntas) ou IT (começa → termina). Ex.: 11TT+2.";
else if (ba.motivo === "etapa-sem-e") {
var fa = String(ba.token).replace(/\D.*$/, "");
ea = "“" + ba.token + "” não é subetapa válida em “Depende de” da subetapa " + Q + " — você quis dizer " + J.numero.split(".")[0] + "." + fa +
"? Use o nº de outra subetapa (" + da + "); " + ba.dica + ".";
} else if (ba.motivo === "propria-etapa") ea = "A subetapa " + Q + " não pode depender da etapa dela: use uma subetapa irmã (" + da + ").";
else if (ba.motivo === "folha-da-propria") ea = "A etapa " + Q + " não pode depender de “" + ba.token + "”, que está dentro dela.";
else if (ba.motivo === "extra-folha") ea = "“" + ba.token + "”: tarefa sem preço se liga a etapa, não a subetapa.";
else if (O) ea = "“" + ca + "” não é subetapa válida em “Depende de” da subetapa " + Q + " — use o nº de outra subetapa (" + da +
"), de outra etapa (5.1) ou a etapa inteira (E5); 0 = início da etapa; espera 2.1+3, avanço 2.1-1, tipo 2.1II, 2.1TT, 2.1IT.";
else ea = "“" + ca + "” não é etapa válida em “Depende de” da etapa " + Q + " — use o nº da linha (1 a " + T.length +
"), sem apontar para a própria etapa, ou o nº de uma subetapa de outra etapa (5.2); 0 = começa no início da obra; espera 1+7, avanço 1-3; tipo 1II, 1TT, 1IT.";
return { ok: false, msg: ea + " Nada foi gravado." };
}
for (var ga = 0; ga < e($.extras).length; ga++) {
var ha = N.acharNo(I, $.extras[ga].i);
if (ha && N._dependeDe(I, ha, P)) return { ok: false, msg: "“" + V[$.extras[ga].i] + "” fecharia um círculo: a tarefa " + V[$.extras[ga].i] + " já depende da etapa " + aa(P) + ". Nada foi gravado." };
}
for (var ia = 0; ia < $.elos.length; ia++) {
var ja = $.elos[ia], ka = b(X, ja.i) ? X[ja.i] : ja.i;
var la = O ? J.etapaId : P, ma = null;
if (O && ka === J.etapaId) {
var na = N.acharNo(I, ja.i);
if (na && N._dependeDe(I, na, P)) ma = "a subetapa " + (na.numero || "") + " já depende da " + J.numero;
} else if (ka !== la) {
var oa = N.acharNo(I, ka);
if (oa && N._dependeDe(I, oa, la)) ma = "a etapa " + aa(ka) + " já depende da etapa " + aa(la);
}
if (ma) return { ok: false, msg: "“" + M._textoRede([ja], V, { etapasNum: O ? W : null }) + "” fecharia um círculo: " + ma + ". Nada foi gravado." };
}
var pa = c("CronoRede", "./cronorede.js"), qa = O ? "folhas" : "etapas", ra = null;
var sa = pa ? pa.normalizar(R.rede) : null;
if (sa && b(sa[qa], P)) ra = pa.efetiva(R, sa, qa, P);
var ta = function (Ja) { return O ? M.predsTextoSub(Ja, V) : M.predsTexto(Ja, V); };
var ua = function (Ja) { return M._textoRede(Ja, V, { etapasNum: O ? W : null }); };
var va = (ra && ra.fonte === "rede") ? (ra.c ? "" : ua(ra.elos)) : (J.predsExplicito ? ta(J) : "");
var wa = e(J.porExtras).map(function (Ja) { return { i: Ja.id, t: Ja.tipo || "TI", l: Ja.lag || 0 }; });
if (!O && wa.length) va = M.predsTexto(J, V, (ra && ra.fonte === "rede" && !ra.c) ? { elos: ra.elos, extras: wa } : { extras: wa });
var xa = !!(sa && b(sa[qa], P));
var ya;
if ($.preds === null) {
ya = [{ alvo: O ? "folha" : "etapa", id: P, campo: "predecessoras", de: va, para: null, paraTxt: "", daRede: true }];
if (xa) ya.push({ alvo: O ? "folha" : "etapa", id: P, campo: "rede", de: va, para: null });
if (!O && (e($.extras).length || wa.length)) {
var za = M.predsTexto({ preds: [], predsExplicito: false }, V, { extras: e($.extras) });
ya[0].paraTxt = za;
ya.push({ alvo: "etapa", id: P, campo: "porExtras", de: va, para: e($.extras).map(function (Ja) { return { i: Ja.i, t: Ja.t, l: Ja.l }; }), paraTxt: za });
}
} else {
var Aa = $.elos.every(function (Ja) {
var Ka = O ? (X[Ja.i] === J.etapaId) : b(W, Ja.i);
return Ka && (Ja.t === "TI" || (O && Ja.t === "II"));
});
var Ba = ua($.elos);
if (Aa) {
var Ca = O ? (R && R.sub) : R;
var Da = function (Ja) { var Ka = Ca && Ca[Ja]; return (Ka && typeof Ka === "object" && !d(Ka) && b(Ka, P)) ? JSON.parse(JSON.stringify(Ka[P])) : null; };
ya = [{ alvo: O ? "folha" : "etapa", id: P, campo: "predecessoras", de: va, para: $.preds.slice(), paraTxt: Ba, daRede: true },
{ alvo: O ? "folha" : "etapa", id: P, campo: "lags", de: Da("lags"), para: Object.keys($.lags).length ? $.lags : null, daRede: true }];
if (O) ya.push({ alvo: "folha", id: P, campo: "tipos", de: Da("tipos"), para: Object.keys($.tipos).length ? $.tipos : null, daRede: true });
if (xa) ya.push({ alvo: O ? "folha" : "etapa", id: P, campo: "rede", de: va, para: null });
} else {
ya = [{ alvo: O ? "folha" : "etapa", id: P, etapaId: J.etapaId, campo: "rede", de: va, para: { elos: $.elos }, paraTxt: Ba }];
}
if (!O && (e($.extras).length || wa.length)) {
var Ea = M.predsTexto({ preds: $.preds, predLag: $.lags, predsExplicito: $.preds !== null }, V, { elos: $.elos, extras: e($.extras) });
ya.forEach(function (Ja) { if (Ja.paraTxt != null) Ja.paraTxt = Ea; });
ya.push({ alvo: "etapa", id: P, campo: "porExtras", de: va, para: e($.extras).map(function (Ja) { return { i: Ja.i, t: Ja.t, l: Ja.l }; }), paraTxt: Ea });
}
}
var Fa = JSON.parse(JSON.stringify(R)), Ga = this.aplicarOps(Fa, ya, { folhaDe: X, etapaIds: T, inicioFixo: L.inicioFixo });
if (Ga.portaInicio) return { ok: false, porta: "inicio", msg: "Para a tarefa sem preço segurar a etapa " + Q + ", fixe o início da obra: sem ele, a data que ela segura mudaria a cada dia nos aparelhos de versão anterior. Nada foi gravado." };
if (Ga.erros.length) return { ok: false, msg: "Não consegui montar esta alteração (" + Ga.erros.join("; ") + ") — nada foi gravado." };
if (!Ga.mudou) return { ok: true, ops: [], bloco: "" };
var Ha = $.elos.filter(function (Ja) { return O ? X[Ja.i] !== J.etapaId : !b(W, Ja.i); });
var Ia = "";
if (Ha.length && O) Ia = " · A etapa " + aa(J.etapaId) + " anda inteira para a " + J.numero + " cumprir a ligação com outra etapa: a ordem das subetapas dentro dela não muda.";
return { ok: true, ops: ya, msg: "", bloco: Ia };
},
opsDoCalendario: function (I, J, K, L) {
L = L || {};
var M = J && J.id, N = m(J);
function O(Y, Z) { var _ = { ok: false, ops: [], msg: Y }, $; for ($ in (Z || {})) if (b(Z, $)) _[$] = Z[$]; return _; }
if (M == null) return O("Esta linha não existe mais neste cronograma.");
var P = this.celulaEditavel(J, "cal", { travado: L.travado });
if (!P.ok) return O(P.motivo + " Nada foi gravado.", P.porta ? { porta: P.porta } : null);
var Q = String(K == null ? "" : K).trim();
var R = (L.cron && p(L.cron.cal) && p(L.cron.cal.de) && b(L.cron.cal.de, M)) ? String(L.cron.cal.de[M]) : null;
var S = Q ? Q : null;
if (String(R == null ? "" : R) === String(S == null ? "" : S)) return { ok: true, ops: [], msg: "" };
var T = [{ alvo: "calendario", id: M, campo: "de", de: R, para: S }];
if (L.cron && p(L.cron)) {
var U = JSON.parse(JSON.stringify(L.cron)), V = this.aplicarOps(U, T, { orc: L.orc, inicioFixo: L.inicioFixo });
if (V.portaInicio) return O("Para " + N + " trabalhar num calendário próprio, fixe o início da obra: sem ele, a data em que a frente começa mudaria a cada dia nos aparelhos de versão anterior. Nada foi gravado.", { porta: "inicio" });
if (V.erros.length) return O(V.erros[0].charAt(0).toUpperCase() + V.erros[0].slice(1) + ". Nada foi gravado.");
var W = V.mudou === true;
if (!W) return { ok: true, ops: [], msg: "" };
}
var X = "";
if (S && L.cron && p(L.cron.cal)) e(L.cron.cal.lista).forEach(function (Y) { if (Y && Y.id === S) X = String(Y.nome || S); });
return { ok: true, ops: T, msg: N + " — calendário: " + (S ? (X || S) : "régua da obra") + (R ? "" : "") + "." };
},
opsDoExtraMover: function (I, J, K, L) {
var M = Number(J) < 0 ? -1 : 1;
var N = e(L), O = e(K).filter(function (ba) { return ba != null; });
var P = null, Q;
for (Q = 0; Q < N.length; Q++) if (N[Q] && N[Q].id === I) P = N[Q];
if (!P) return { ok: false, ops: [], msg: "Esta tarefa sem preço não existe mais neste cronograma — nada foi movido." };
if (!O.length) return { ok: false, ops: [], msg: "Este cronograma não tem etapas para pendurar a tarefa — nada foi movido." };
var R = {};
O.forEach(function (ba) { R[ba] = true; });
function S(ba) {
var ca = (ba && ba.apos != null) ? String(ba.apos) : "";
var da = (ca && b(R, ca)) ? O.indexOf(ca) : -1;
return da >= 0 ? da : O.length;
}
var T = S(P);
var U = [];
for (Q = 0; Q < N.length; Q++) if (N[Q] && S(N[Q]) === T) U.push(N[Q].id);
var V = U.indexOf(I);
var W = T, X;
if (M > 0) {
if (V < U.length - 1) X = V + 1;
else if (T < O.length - 1) { W = T + 1; X = 0; }
else return { ok: true, ops: [], msg: "" };
} else {
if (V > 0) X = V - 1;
else if (T > 0) { W = T - 1; X = -1; }
else return { ok: true, ops: [], msg: "" };
}
var Y = O[W];
var Z = [], _ = 0;
for (Q = 0; Q < N.length; Q++) {
if (N[Q] && N[Q].id === I) { _ = Z.length; continue; }
Z.push(N[Q]);
}
var $ = [];
for (Q = 0; Q < Z.length; Q++) if (Z[Q] && S(Z[Q]) === W) $.push(Q);
var aa;
if (!$.length) aa = Math.min(_, Z.length);
else if (X < 0 || X >= $.length) aa = $[$.length - 1] + 1;
else aa = $[X];
return { ok: true, ops: [{ alvo: "extra", id: I, campo: "mover",
de: { apos: (P.apos != null ? String(P.apos) : null), indice: _ },
para: { apos: Y, indice: aa } }], msg: "" };
},
_digitarExtra: function (I, J, K, L, M, N) {
var O = this, P = J.id, Q = m(J), R = String(L == null ? "" : L).trim(), S;
function T(fa, ga) { var ha = { ok: false, ops: [], msg: fa }, ia; for (ia in (ga || {})) if (b(ga, ia)) ha[ia] = ga[ia]; return ha; }
if (M.travado) return T(C + " Nada foi gravado.", { travadoAprovacao: true, porta: "revisao" });
var U = (d(M.ordemEtapas) && M.ordemEtapas.length) ? M.ordemEtapas : e(I && I.etapas).map(function (fa) { return fa && fa.id; });
if (K === "nome") {
var V = R.replace(/\s+/g, " ").slice(0, 80);
if (!V) return T("A tarefa " + (J.numero || "") + " precisa de nome — nada foi gravado.");
S = [{ alvo: "extra", id: P, campo: "nome", de: J.nome, para: V }];
} else if (K === "dur") {
var W = R === "" ? null : this.lerDuracao(R);
if (W === null) return T("“" + R + "” não é duração válida para " + Q + " — a tarefa sem preço não tem estimativa: use dias úteis inteiros de 1 a 999 (0 = marco). Nada foi gravado.");
S = [{ alvo: "extra", id: P, campo: "duracao", de: J.marco ? 0 : J.duracao, para: W }];
} else if (K === "pred") {
var X = {};
U.forEach(function (fa, ga) { X[fa] = ga + 1; });
e(I && I.extras).forEach(function (fa) { X[fa.id] = fa.numero; });
var Y = [];
e(I && I.atividades).forEach(function (fa) { if (fa && o(fa)) Y.push({ id: fa.id, numero: fa.numero, etapaId: fa.etapaId }); });
var Z = N.parsePredsExtra(this.normalizarPreds(R), P, { folhas: Y, etapas: U, extras: e(I && I.extras).map(function (fa) { return fa.id; }) });
if (Z.invalidos.length) {
var _ = Z.motivos[0] || {};
return T(_.motivo === "extra-folha" ? "“" + _.token + "”: tarefa sem preço se liga a etapa, não a subetapa. Nada foi gravado."
: (_.motivo === "repetido" ? "A mesma tarefa aparece duas vezes em “" + R + "” — entre duas tarefas só existe uma ligação. Nada foi gravado."
: "“" + Z.invalidos.join(", ") + "” não vale no “Depende de” da tarefa " + Q + " — use o nº da etapa (1 a " + U.length + ") ou de outra tarefa sem preço (T1…); vazio ou 0 = começa no início da obra; espera 3+5, tipo 3II, 3TT. Nada foi gravado."));
}
for (var $ = 0; $ < Z.extras.length; $++) {
var aa = O.acharNo(I, Z.extras[$].i);
if (aa && O._dependeDe(I, aa, P)) return T("“" + X[Z.extras[$].i] + "” fecharia um círculo: " + X[Z.extras[$].i] + " já depende da tarefa " + (J.numero || "") + ". Nada foi gravado.");
}
var ba = N._textoRede(e(J.preds).map(function (fa) { return { i: fa, t: (J.predTipo && J.predTipo[fa]) || "TI", l: (J.predLag && J.predLag[fa]) || 0, x: true }; }), X, { vazioExplicito: false });
var ca = Z.extras.map(function (fa) { return { i: fa.i, t: fa.t, l: fa.l }; });
S = [{ alvo: "extra", id: P, campo: "predecessoras", de: ba, para: ca,
paraTxt: N._textoRede(ca.map(function (fa) { return { i: fa.i, t: fa.t, l: fa.l, x: true }; }), X, { vazioExplicito: false }) }];
} else return T("Campo desconhecido: " + K + ".");
if (M.cron && typeof M.cron === "object" && !d(M.cron)) {
var da = JSON.parse(JSON.stringify(M.cron)), ea = this.aplicarOps(da, S, { etapaIds: U, inicioFixo: M.inicioFixo });
if (ea.portaInicio) return T("Para a tarefa " + (J.numero || "") + " segurar uma etapa, fixe o início da obra: sem ele, a data que ela segura mudaria a cada dia nos aparelhos de versão anterior. Nada foi gravado.", { porta: "inicio" });
if (ea.erros.length) return T("Não consegui montar esta alteração (" + ea.erros.join("; ") + ") — nada foi gravado.");
if (!ea.mudou) { return { ok: true, ops: [], msg: "" }; }
}
return { ok: true, ops: S, msg: O.resumoOps(S, J, I, { Cronograma: N }) };
},
eloAperta: function (I, J, K, L) {
if (!I || !J || K == null) return false;
var M = (I.predDesloc && I.predDesloc[K] != null) ? I.predDesloc[K]
: -Math.floor(((L && L.paralelismo) || 0) * f(J.duracao, 0));
return I.inicio === Math.max(0, f(J.fim, 0) + M);
},
_ROT_RESTR: { nia: "não iniciar antes de", dia: "deve iniciar em", dta: "deve terminar em", nta: "não terminar antes de" },
dataFixadaDomina: function (I, J, K) {
if (!I || J == null) return null;
var L = null, M = e(I.etapas);
for (var N = 0; N < M.length; N++) if (M[N] && M[N].id === J) { L = M[N]; break; }
if (!L) L = this.acharNo(I, J);
var O = L && L.restricao;
if (!O || !b(this._ROT_RESTR, O.tipo)) return null;
var P = O.ativa === true;
if (O.ativa == null) P = O.indice != null && O.inicioRede != null && Math.round(f(L.inicio, -1)) === Math.round(f(O.indice, -2)) && f(O.indice, 0) > f(O.inicioRede, 0);
if (!P) return null;
var Q = K && p(K.restricoes) && p(K.restricoes[J]) ? K.restricoes[J] : null;
var R = !!Q && Q.origem === "mat";
return { tipo: String(O.tipo), data: String(O.data), dataBR: k(O.data), inicioRede: O.inicioRede,
rotulo: this._ROT_RESTR[O.tipo], daMaquina: R, motivo: R ? this.motivoDoPiso(I, J) : "" };
},
motivoDoPiso: function (I, J) {
var K = null, L, M = e(I && I.etapas);
for (L = 0; L < M.length; L++) if (M[L] && M[L].id === J) { K = M[L]; break; }
var N = this.acharNo(I, J);
var O = K || N;
if (!O) return "";
var P = e(O.porExtras);
if (P.length) {
var Q = P.map(function (T) { return String((T && T.numero) || "T"); });
return Q.length === 1 ? "a tarefa sem preço " + Q[0] + " segura esta etapa" : "as tarefas sem preço " + Q.join(", ") + " seguram esta etapa";
}
var R = (N && N.avanco) || (K && K.avanco);
if (R && f(R.empurradoDias, 0) > 0) return "o avanço lançado empurrou " + R.empurradoDias + " dia(s) útil(eis)";
if (R && (R.estado === "andamento" || R.estado === "concluida")) return "o avanço lançado fixou o início real";
var S = O.restricao;
if (S && S.tipo === "mtp") return "“o mais tarde possível”";
if (O.calendarioId) return "a frente tem calendário próprio";
return "";
}
};
a.GanttUI = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
