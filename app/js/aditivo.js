/*RA:d21f4c1338e79834abf6864f3ac3e068:9697ace3dbdc71033f8eb895ecf52d6c*/
(function (a) {
"use strict";
function b(u) {
if (typeof u === "number") return isFinite(u) ? u : 0;
if (u == null) return 0;
var v = String(u).trim();
if (!v) return 0;
v = v.replace(/[^0-9.,\-]/g, "");
if (!v) return 0;
var w = v.indexOf(",") > -1, x = v.indexOf(".") > -1;
if (w && x) {
if (v.lastIndexOf(",") > v.lastIndexOf(".")) v = v.replace(/\./g, "").replace(",", ".");
else v = v.replace(/,/g, "");
} else if (w) {
v = (v.match(/,/g) || []).length > 1 ? v.replace(/,/g, "") : v.replace(",", ".");
} else if (x && (v.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(v)) v = v.replace(/\./g, "");
else { var y = v.lastIndexOf("."); v = v.slice(0, y).replace(/\./g, "") + "." + v.slice(y + 1); }
} else if (x && /^-?\d{1,3}(\.\d{3})+$/.test(v) && !/^-?0\./.test(v)) {
v = v.replace(/\./g, "");
}
var z = parseFloat(v);
return isFinite(z) ? z : 0;
}
function c(u) { return Array.isArray(u) ? u : []; }
function d(u) { return String(u == null ? "" : u).trim(); }
var e = 0.005;
function f(u) { var v = b(u); return Math.max(e, Math.abs(v) * 1e-6); }
function g(u) {
var v = d(u && u.status).toLowerCase();
return v === "aprovado" || v === "aprovada";
}
function h(u) {
var v = d(u && u.status).toLowerCase();
return v === "rejeitado" || v === "rejeitada" || v === "cancelado" || v === "cancelada";
}
function i(u, v) {
var w = b(u && u.valor);
var x = d(u && u.id);
var y = 0, z = 0, A = 0, B = 0;
var C = 0, D = 0;
c(v).forEach(function (E) {
if (!E || d(E.contratoId) !== x) return;
if (h(E)) return;
var F = b(E.valor), G = b(E.prazoDias);
if (g(E)) { y += F; C += G; A++; }
else { z += F; D += G; B++; }
});
return {
original: w,
aditivoAprovado: y,
aditivoPendente: z,
valor: w + y,
nAprovados: A,
nPendentes: B,
prazoDiasAprovado: C,
prazoDiasPendente: D,
pctAditivo: w > 0 ? (y / w * 100) : 0
};
}
function j(u) {
u = u || {};
var v = b(u.contratoVigente);
var w = b(u.acumuladoAnterior);
var x = b(u.valorBoletim);
var y = w + x;
if (!(v > 0)) {
return { cabe: true, semTeto: true, teto: 0, acumulado: y, excedente: 0,
pctAcum: 0, faltaAditivo: 0,
porque: "esta obra não tem valor de contrato nem orçamento vinculado — não há teto para conferir" };
}
var z = y - v;
var A = z <= f(v);
var B = v > 0 ? (y / v * 100) : 0;
return {
cabe: A,
semTeto: false,
teto: v,
acumulado: y,
anterior: w,
esteBoletim: x,
excedente: A ? 0 : z,
faltaAditivo: A ? 0 : z,
pctAcum: B,
porque: A
? ""
: "este boletim leva o acumulado a " + String(Math.round(B * 10) / 10).replace(".", ",") +
"% do contratado. Faltam " + k(z) + " de aditivo aprovado para ele caber."
};
}
function k(u) {
var v = Math.abs(b(u));
var w = v.toFixed(2).split(".");
return "R$ " + (b(u) < 0 ? "-" : "") +
w[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + w[1];
}
function l(u, v) {
var w = b(u), x = b(v);
var y = w - x;
return {
saldo: y,
excedeu: y < -f(w),
excedente: y < -f(w) ? -y : 0,
rotulo: y < -f(w) ? "EXCEDIDO" : "Saldo a faturar"
};
}
function m(u, v) {
var w = d(u && u.id);
var x = 0;
c(v).forEach(function (y) {
if (!y || d(y.contratoId) !== w) return;
var z = d(y.numero);
var A = /^\D*(\d+)/.exec(z) || /(\d+)\D*$/.exec(z);
var B = A ? parseInt(A[1], 10) : 0;
if (B > x) x = B;
});
return String(x + 1).replace(/^(\d)$/, "0$1") + "º TA";
}
function n(u) {
var v = d(u && u.status).toLowerCase();
return v === "rejeitada" || v === "rejeitado" || v === "cancelada" || v === "cancelado";
}
function o(u) {
var v = d(u && u.status).toLowerCase();
return v === "aprovada" || v === "aprovado" || v === "paga" || v === "pago";
}
function p(u, v) {
if (!v) return false;
if (d(u.obraId) !== d(v.obraId)) return false;
if (d(u.contratoId) !== d(v.contratoId)) return false;
if (o(u) && !o(v)) return false;
if (n(v) && !n(u)) return false;
return true;
}
function q(u) {
var v = d(u && u.obraId), w = d(u && u.contratoId);
var x = c(u && u.contratosDaObra);
var y = x.length > 1 && !!w;
var z = [], A = 0;
c(u && u.medicoes).forEach(function (B) {
if (!B || d(B.obraId) !== v) return;
if (n(B)) return;
if (y && d(B.contratoId) !== w) {
if (!d(B.contratoId)) A++;
return;
}
z.push(B);
});
return { porContrato: y, medicoes: z, ambiguas: A };
}
function r(u) {
var v = q(u), w = d(u && u.boletimId), x = 0, y = 0, z = 0, A = 0;
v.medicoes.forEach(function (B) {
if (w && d(B.id) === w) return;
x += b(B.valor); y++;
if (!o(B)) { z += b(B.valor); A++; }
});
return { valor: x, n: y, pendente: z, nPendentes: A,
porContrato: v.porContrato, ambiguas: v.ambiguas };
}
function s(u) {
u = u || {};
var v = u.boletim || {}, w = u.original || null;
var x = r({
medicoes: u.medicoes, contratosDaObra: u.contratosDaObra,
obraId: v.obraId, contratoId: v.contratoId, boletimId: v.id
});
var y = 0, z = "";
var A = u.contrato;
var B = p(v, w);
if (A && d(A.obraId) && d(A.obraId) !== d(v.obraId)) A = null;
var C = c(u.contratosDaObra).filter(function (K) { return K && b(K.valor) > 0; });
if (!A && C.length === 1) A = C[0];
if (C.length > 1 && !d(v.contratoId)) {
var D = {
pode: false, semTeto: false, teto: 0, fonte: "ambiguo",
anterior: x.valor, acumulado: x.valor + b(v.valor),
porContrato: x.porContrato, ambiguas: x.ambiguas, excedente: 0, faltaAditivo: 0, pctAcum: 0,
porque: "esta obra tem " + C.length + " contratos vivos e este boletim não aponta nenhum.",
comoResolver: "Escolha o contrato no campo Contrato — sem ele não há teto para conferir."
};
if (B && b(v.valor) <= b(w.valor)) { D.pode = true; D.naoPiorou = true; }
return D;
}
if (A) {
var E = i(A, u.aditivos);
if (E.valor > 0) { y = E.valor; z = "contrato"; }
else if (!(b(u.tetoOrcamento) > 0)) {
var F = {
pode: false, semTeto: false, teto: 0, fonte: "contrato_zerado",
anterior: x.valor, acumulado: x.valor + b(v.valor),
porContrato: x.porContrato, ambiguas: x.ambiguas, excedente: 0, faltaAditivo: 0, pctAcum: 0,
porque: "o valor vigente deste contrato está em " + k(E.valor) +
" — as supressões aprovadas zeraram ou inverteram o contrato.",
comoResolver: "Confira os termos aditivos de supressão: um deles provavelmente foi lançado com o valor do contrato em vez do valor a suprimir."
};
if (B && b(v.valor) <= b(w.valor)) { F.pode = true; F.naoPiorou = true; }
return F;
}
}
if (!z && b(u.tetoOrcamento) > 0) { y = b(u.tetoOrcamento); z = "orcamento"; }
var G = j({ contratoVigente: y, acumuladoAnterior: x.valor, valorBoletim: b(v.valor) });
var H = {
teto: y, fonte: z, semTeto: !!G.semTeto,
anterior: x.valor, acumulado: x.valor + b(v.valor),
porContrato: x.porContrato, ambiguas: x.ambiguas, excedente: G.excedente || 0,
faltaAditivo: G.faltaAditivo || 0, pctAcum: G.pctAcum || 0
};
if (G.cabe) { H.pode = true; H.porque = ""; H.comoResolver = ""; return H; }
if (B) {
var I = j({ contratoVigente: y, acumuladoAnterior: x.valor, valorBoletim: b(w.valor) });
if ((G.excedente || 0) <= (I.excedente || 0) + e) {
H.pode = true; H.naoPiorou = true; H.porque = ""; H.comoResolver = "";
return H;
}
}
H.pode = false;
H.porque = G.porque;
H.anteriorPendente = x.pendente;
if (x.pendente > 0) {
var J = Math.max(0, (G.excedente || 0) - x.pendente);
H.porque += " Desse acumulado, " + k(x.pendente) + " está em " +
x.nPendentes + " boletim(ns) ainda não aprovado(s) — rejeitando-os, " +
(J > 0 ? "faltariam " + k(J) + " de aditivo." : "este boletim passa a caber sem aditivo.");
}
H.comoResolver = z === "contrato"
? "Registre o termo aditivo em Contratos → Aditivos."
: "O teto veio do orçamento vinculado: para medir mais, o orçamento precisa crescer — ou cadastre o contrato e o termo aditivo.";
return H;
}
var t = {
vigente: i,
cabe: j,
saldo: l,
proximoNumero: m,
ehAprovado: g,
sequencia: q,
outros: r,
podeMedir: s,
FOLGA: e
};
a.Aditivo = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
