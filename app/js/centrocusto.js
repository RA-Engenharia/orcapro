/*RA:5d499cd7e6fddc834398eb8d3b17c799:4180912f39f692e84ad84da776f88c32*/
(function (a) {
"use strict";
function b(pa) { return Array.isArray(pa) ? pa : []; }
function c(pa) { return String(pa == null ? "" : pa).trim(); }
function d(pa) { return (pa && typeof pa === "object" && !Array.isArray(pa)) ? pa : null; }
function e(pa, qa) {
if (typeof pa === "number") return isFinite(pa) ? pa : 0;
if (pa == null || pa === "") return 0;
var ra = (qa && typeof qa.num === "function") ? qa.num
: ((typeof Util !== "undefined" && Util && typeof Util.num === "function") ? Util.num : null);
if (ra) { var sa = ra(pa); return (typeof sa === "number" && isFinite(sa)) ? sa : 0; }
var ta = String(pa).trim();
if (/^-?\d+(\.\d+)?$/.test(ta)) { var ua = parseFloat(ta); return isFinite(ua) ? ua : 0; }
return 0;
}
function f(pa, qa) {
if (pa == null || pa === "" || typeof pa === "number") return false;
if (qa && typeof qa.num === "function") return false;
if (typeof Util !== "undefined" && Util && typeof Util.num === "function") return false;
return !/^-?\d+(\.\d+)?$/.test(String(pa).trim());
}
function g(pa, qa) { return Math.round(e(pa, qa) * 100); }
function h(pa) {
var qa = Math.abs(e(pa)), ra = qa.toFixed(2).split(".");
return "R$ " + (e(pa) < 0 ? "-" : "") + ra[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + ra[1];
}
function i(pa) {
var qa = pa / 1024;
return (qa >= 100 ? Math.round(qa) : Math.round(qa * 10) / 10).toString().replace(".", ",") + " KB";
}
function j(pa) { return unescape(encodeURIComponent(String(pa == null ? "" : pa))).length; }
function k(pa) { return j(typeof pa === "string" ? pa : JSON.stringify(pa === undefined ? null : pa)); }
function l(pa) {
var qa = 0x811c9dc5, ra, sa = unescape(encodeURIComponent(String(pa)));
for (ra = 0; ra < sa.length; ra++) {
qa ^= sa.charCodeAt(ra);
qa = (qa + ((qa << 1) + (qa << 4) + (qa << 7) + (qa << 8) + (qa << 24))) >>> 0;
}
return ("0000000" + (qa >>> 0).toString(16)).slice(-8);
}
function m(pa) {
var qa = 5381, ra, sa = unescape(encodeURIComponent(String(pa)));
for (ra = 0; ra < sa.length; ra++) qa = (((qa << 5) + qa) + sa.charCodeAt(ra)) >>> 0;
return ("0000000" + (qa >>> 0).toString(16)).slice(-8);
}
function n(pa, qa) {
var ra = d(qa) || {};
return c(pa) + "|" + c(ra.r) + "|" + (c(ra.s) || c(ra.e)) + (ra.g ? "|g" : "");
}
function o(pa, qa) {
var ra = n(pa, qa);
return "cc" + l(ra) + m(ra);
}
var p = 750 * 1024;
var q = 1000;
var r = 650 * 1024;
var s = 2000;
var t = 650 * 1024;
var u = {
centrocusto: { bytes: p, n: 0, rot: "a lista de centros de custo da empresa",
portas: ["Gerar por etapa", "Arquivar os centros das obras concluídas", "Excluir centros sem uso"] },
cc_regras: { bytes: r, n: q, rot: "as regras de centro de custo da empresa",
portas: ["Encerrar as regras que não decidem nada há 6 meses"] },
cc_aprop: { bytes: t, n: s, rot: "as decisões de centro de custo da empresa",
portas: ["Transformar decisões repetidas em regras", "Limpar decisões de documentos excluídos"] }
};
function v(pa, qa, ra) {
var sa = u[pa];
if (!sa) return { cabe: true, msg: "", avisos: [{ tipo: "teto-desconhecido", msg: "Entidade sem teto declarado: " + c(pa) }] };
var ta = b(qa);
var ua = k(ta);
var va = {};
ta.forEach(function (Da) { if (Da && c(Da.id)) va[c(Da.id)] = Da; });
var wa = 0, xa = 0;
if (typeof ra === "number") wa = ra;
else b(ra).forEach(function (Da) {
var Ea = va[c(Da && Da.id)];
if (Ea) wa += k(Da) - k(Ea);
else { wa += k(Da) + 1; xa++; }
});
if (wa < 0) wa = 0;
var ya = ua + wa;
var za = ta.length;
var Aa = za + xa;
var Ba = ya > sa.bytes || (sa.n > 0 && Aa > sa.n);
var Ca = "";
if (Ba) {
Ca = "Não gravei: " + sa.rot + " passaria de " + i(sa.bytes) +
" (hoje " + i(ua) + " + " + i(wa) + " destes " + xa + " registros).";
if (pa === "centrocusto") Ca += " Desativar um centro não libera espaço.";
if (sa.n > 0 && Aa > sa.n) Ca += " (limite de " + sa.n + " registros; ficariam " + Aa + ")";
}
return {
cabe: !Ba, entidade: pa, teto: sa.bytes, tetoN: sa.n,
bytesAntes: ua, bytesNovos: wa, bytesDepois: ya,
n: za, nNovos: xa, nDepois: Aa,
msg: Ca, portas: Ba ? sa.portas.slice(0) : []
};
}
function w(pa, qa) {
var ra = Math.round(e(pa));
var sa = b(qa).map(function (Ea) { return Math.max(0, e(Ea)); });
var ta = 0, ua;
for (ua = 0; ua < sa.length; ua++) ta += sa[ua];
if (!sa.length) return { ok: false, partes: [], motivo: "sem-partes" };
if (!(ta > 0)) return { ok: false, partes: [], motivo: "pesos-zerados" };
var va = [], wa = ra, xa = ra < 0 ? -1 : 1, ya = Math.abs(ra);
for (ua = 0; ua < sa.length; ua++) va.push(Math.floor(ya * sa[ua] / ta));
var za = 0;
for (ua = 0; ua < va.length; ua++) za += va[ua];
var Aa = ya - za;
var Ba = [];
for (ua = 0; ua < sa.length; ua++) Ba.push(ua);
Ba.sort(function (Ea, Fa) { return sa[Fa] - sa[Ea] || Ea - Fa; });
for (ua = 0; ua < Aa; ua++) va[Ba[ua % Ba.length]] += 1;
var Ca = [], Da = 0;
for (ua = 0; ua < va.length; ua++) { Ca.push(xa * va[ua]); Da += xa * va[ua]; }
wa = ra - Da;
return { ok: wa === 0, partes: Ca, soma: Da, motivo: wa === 0 ? "" : "nao-fecha" };
}
function x(pa) { return pa && e(pa.fmt) === 2; }
function y(pa, qa) {
var ra = c(qa);
return b(pa).filter(function (sa) { return sa && c(sa.obraId) === ra; });
}
function z(pa, qa) {
var ra = y(qa, pa);
var sa = [], ta = [], ua;
for (ua = 0; ua < ra.length; ua++) (x(ra[ua]) ? sa : ta).push(ra[ua]);
var va = "";
for (ua = 0; ua < sa.length; ua++) {
var wa = c(sa[ua].criadoEm);
if (wa && (!va || wa < va)) va = wa;
}
var xa;
if (sa.length) xa = "novo";
else if (!ta.length) xa = "sem-centros";
else if (!c(pa)) xa = "sem-centros";
else if (ta.length === 1) xa = "legado-cabecalho";
else xa = "legado-rateio";
return { modo: xa, legados: ta.length, novos: sa.length, adocaoEm: va };
}
function A(pa) {
var qa = d(pa);
if (!qa) return null;
if (c(qa.t) !== "orc") return null;
if (!c(qa.e)) return null;
return qa;
}
function B(pa) {
var qa = {}, ra;
for (ra in pa) if (Object.prototype.hasOwnProperty.call(pa, ra)) qa[ra] = pa[ra];
var sa = d(pa && pa.origem);
if (sa) { var ta = {}, ua; for (ua in sa) if (Object.prototype.hasOwnProperty.call(sa, ua)) ta[ua] = sa[ua]; qa.origem = ta; }
return qa;
}
function C(pa, qa) {
var ra = [];
if (!d(pa)) return { _leitura: 1, _avisos: [{ tipo: "cc-registro-invalido", msg: "Registro de centro de custo ilegível." }] };
var sa = B(pa);
sa._leitura = 1;
var ta = A(pa.origem);
if (pa.origem != null && !ta) {
ra.push({ tipo: "cc-origem-invalida", msg: "O centro " + (c(pa.codigo) || c(pa.id)) + " tem uma origem ilegível — lido como centro próprio." });
delete sa.origem;
}
sa._gerado = !!ta;
sa._arquivado = e(pa.arq) === 1;
sa._ativo = !(pa.ativo === false || pa.ativo === 0 || pa.ativo === "0");
var ua = !!c(pa.obraId);
var va = c(pa.apura);
if (va && va !== "lanc" && va !== "obra") { ra.push({ tipo: "cc-apura-desconhecido", msg: "Forma de apurar desconhecida (" + va + ") — lida como ausente." }); va = ""; }
if (va && !x(pa)) {
ra.push({ tipo: "cc-apura-sem-fmt", msg: "O centro " + (c(pa.codigo) || c(pa.id)) + " tem forma de apurar sem a marca de versão — ignorada." });
va = "";
}
if (va) sa.apura = va;
else if (!ua) sa.apura = "lanc";
else if (qa === "legado-cabecalho") sa.apura = "obra";
else if (qa === "legado-rateio") sa.apura = "rateio";
else sa.apura = "lanc";
sa._avisos = ra;
return sa;
}
function D(pa, qa) {
var ra = c(qa);
if (!ra || !pa || typeof pa !== "object") return false;
if (c(pa.cc) === ra) return true;
var sa, ta = b(pa.pt);
for (sa = 0; sa < ta.length; sa++) if (ta[sa] && c(ta[sa].c) === ra) return true;
var ua = d(pa.rs);
if (ua) {
if (c(ua.c) === ra) return true;
var va = b(ua.pt);
for (sa = 0; sa < va.length; sa++) if (va[sa] && c(va[sa].c) === ra) return true;
}
return false;
}
function E(pa, qa, ra) {
var sa = y(qa, pa);
if (!sa.length) return null;
var ta = null;
for (var ua = 0; ua < sa.length; ua++) {
if (C(sa[ua], ra).apura !== "obra") return null;
if (ta) return null;
ta = sa[ua];
}
return ta;
}
function F(pa) {
var qa = {};
b(pa && pa.subetapas).forEach(function (ra) { if (ra && c(ra.id)) qa[c(ra.id)] = ra; });
return qa;
}
function G(pa) {
var qa = {};
b(pa && pa.etapas).forEach(function (ra) {
if (!ra || !c(ra.id)) return;
var sa = F(ra);
b(ra.itens).forEach(function (ta) {
if (!ta || !c(ta.id)) return;
var ua = c(ta.subEtapaId);
qa[c(ta.id)] = { etapaId: c(ra.id), subEtapaId: (ua && sa[ua]) ? ua : "" };
});
});
return qa;
}
var H = { orc: null, assin: "", mapa: null };
function I(pa) {
var qa = 0;
b(pa && pa.etapas).forEach(function (ra) { qa += b(ra && ra.itens).length + b(ra && ra.subetapas).length; });
return b(pa && pa.etapas).length + ":" + qa + ":" + c(pa && pa.atualizadoEm);
}
function J(pa) {
var qa = I(pa);
if (H.orc === pa && H.assin === qa && H.mapa) return H.mapa;
var ra = G(pa);
H = { orc: pa, assin: qa, mapa: ra };
return ra;
}
function K(pa) {
var qa = {}, ra = {}, sa = {}, ta = {}, ua = {};
b(pa && pa.etapas).forEach(function (va, wa) {
if (!va || !c(va.id)) return;
var xa = c(va.id);
qa[xa] = String(wa + 1);
ua[xa] = wa;
var ya = F(va), za = 0, Aa = {};
b(va.subetapas).forEach(function (Ca) { if (Ca && c(Ca.id)) Aa[c(Ca.id)] = 0; });
b(va.itens).forEach(function (Ca) {
var Da = c(Ca && Ca.subEtapaId);
if (Da && ya[Da]) Aa[Da]++; else za++;
});
sa[xa] = za;
var Ba = za;
b(va.subetapas).forEach(function (Ca) {
if (!Ca || !c(Ca.id)) return;
var Da = c(Ca.id);
ta[Da] = xa;
if (Aa[Da]) { Ba++; ra[Da] = String(wa + 1) + "." + Ba; } else ra[Da] = "";
});
});
return { etapa: qa, sub: ra, soltos: sa, raizDe: ta, idx: ua };
}
function L(pa, qa) {
var ra = K(pa);
var sa = b(qa && qa.linhasOrc);
if (!sa.length) return ra;
sa.forEach(function (ta) {
if (!ta) return;
var ua = c(ta.etapaId), va = c(ta.subEtapaId);
if (va && c(ta.subNumero)) ra.sub[va] = c(ta.subNumero);
if (ua && ra.etapa[ua] === undefined) ra.etapa[ua] = "";
});
return ra;
}
function M(pa, qa) {
var ra = {};
b(pa && pa.etapas).forEach(function (sa) {
if (!sa || !c(sa.id)) return;
var ta = F(sa), ua = 0;
b(sa.itens).forEach(function (va) {
var wa = c(va && va.subEtapaId);
if (wa && ta[wa]) return;
ua += e(va && va.quantidade, qa) * e(va && va.custoUnitario, qa);
});
ra[c(sa.id)] = ua;
});
return ra;
}
function N(pa, qa) {
if (qa && qa.linhas) {
if (qa.linhas.porId) return qa.linhas;
return { porId: qa.linhas, linhas: [] };
}
if (typeof CustoEtapa !== "undefined" && CustoEtapa && CustoEtapa._montarLinhas && pa) {
return CustoEtapa._montarLinhas(pa);
}
return null;
}
function O(pa) {
var qa = {};
if (!pa) return qa;
if (Array.isArray(pa)) { pa.forEach(function (sa) { if (c(sa)) qa[c(sa)] = true; }); return qa; }
if (typeof pa === "object") { var ra; for (ra in pa) if (Object.prototype.hasOwnProperty.call(pa, ra) && pa[ra]) qa[c(ra)] = true; }
return qa;
}
function P(pa, qa) {
var ra = A(pa && pa.origem);
if (!ra) return false;
var sa = c(ra.o) || c(ra.r);
if (!sa) return false;
return !!qa[sa];
}
function Q(pa, qa, ra, sa) {
var ta = O(ra);
var ua = {}, va = {}, wa = {}, xa = {}, ya = {},
za = {}, Aa = {}, Ba = {}, Ca = [];
var Da = y(pa, qa).filter(function (Ja) { return A(Ja.origem) && P(Ja, ta); });
Da.forEach(function (Ja) {
var Ka = Ja.origem;
if (c(Ka.s)) wa[c(Ka.e)] = true;
});
function Ea(Ja) { return !(Ja.ativo === false || Ja.ativo === 0 || Ja.ativo === "0"); }
function Fa(Ja, Ka, La, Ma) {
if (!Ba[La]) Ba[La] = [];
Ba[La].push(Ma);
var Na = Ba[La].filter(Ea);
if (Na.length > 1) {
za[La] = Na.map(function (Oa) { return c(Oa.id); });
Ja[Ka] = null;
return;
}
Ja[Ka] = Na.length ? Na[0] : (Ja[Ka] || Ma);
}
Da.forEach(function (Ja) {
var Ka = Ja.origem, La = c(Ka.e), Ma = c(Ka.s);
if (Ma) { Fa(ua, Ma, "n:" + Ma, Ja); return; }
if (Ka.g) { Fa(va, La, "g:" + La, Ja); return; }
if (wa[La]) { Fa(xa, La, "i:" + La, Ja); return; }
Fa(ua, La, "n:" + La, Ja);
});
var Ga;
for (Ga in xa) {
if (!Object.prototype.hasOwnProperty.call(xa, Ga)) continue;
var Ha = xa[Ga];
if (!Ha) continue;
if (va[Ga]) { Aa[c(Ha.id)] = true; }
else { ya[Ga] = Ha; va[Ga] = Ha; }
}
var Ia = sa ? K(sa).raizDe : {};
if (!sa) Ca.push({ tipo: "indice-sem-orcamento", msg: "O orçamento não veio: uma subetapa sem centro próprio não sobe para a etapa." });
return {
porNo: ua, geral: va, detalhada: wa, inteira: xa,
inteiraEmDetalhada: ya, substituido: Aa,
duplicados: za, raizDe: Ia, avisos: Ca
};
}
function R(pa, qa) {
var ra = c(qa);
if (!pa || !ra) return { cc: null, motivo: "etapa-sem-centro" };
var sa = !!pa.detalhada[ra];
if (!sa) {
if (pa.duplicados["n:" + ra]) return { cc: null, motivo: "no-dois-centros", ids: pa.duplicados["n:" + ra] };
if (pa.porNo[ra]) return { cc: pa.porNo[ra], motivo: "" };
}
var ta = c(pa.raizDe && pa.raizDe[ra]);
if (ta && ta !== ra && !pa.detalhada[ta]) {
if (pa.duplicados["n:" + ta]) return { cc: null, motivo: "no-dois-centros", ids: pa.duplicados["n:" + ta] };
if (pa.porNo[ta]) return { cc: pa.porNo[ta], motivo: "" };
}
if (sa) {
if (pa.duplicados["g:" + ra]) return { cc: null, motivo: "no-dois-centros", ids: pa.duplicados["g:" + ra] };
if (pa.geral[ra]) return { cc: pa.geral[ra], motivo: "" };
}
return { cc: null, motivo: "etapa-sem-centro" };
}
function S(pa, qa) {
qa = qa || {};
var ra = e(pa && pa.valorOrcado, qa);
var sa = [];
if (f(pa && pa.valorOrcado, qa)) sa.push({ tipo: "cc-orcado-ilegivel", msg: "O valor orçado do centro " + c(pa && pa.codigo) + " não pôde ser lido com segurança — lido como zero." });
if (!qa.orc || e(pa && pa.arq) === 1) return { valor: ra, fonte: "foto", avisos: sa };
var ta = A(pa && pa.origem);
if (!ta) return { valor: ra, fonte: "digitado", avisos: sa };
var ua = O(qa.familia);
if (!P(pa, ua)) return { valor: ra, fonte: "origem-fora-da-obra", avisos: sa };
if (qa.indice && qa.indice.substituido && qa.indice.substituido[c(pa.id)]) {
return { valor: 0, fonte: "substituido", avisos: sa };
}
var va = N(qa.orc, qa);
if (!va) { sa.push({ tipo: "cc-sem-regua-previsto", msg: "O motor do Previsto × Realizado não carregou — o orçado saiu da foto." }); return { valor: ra, fonte: "foto", avisos: sa }; }
var wa = c(ta.e), xa = c(ta.s);
var ya = !!(qa.indice && qa.indice.detalhada && qa.indice.detalhada[wa]);
var za = !!ta.g || (!xa && ya);
if (za) {
if (!va.porId[wa]) return { valor: 0, fonte: "sem-correspondente", avisos: sa };
var Aa = qa.soltos || M(qa.orc, qa);
return { valor: e(Aa[wa], qa), fonte: "vivo", avisos: sa };
}
var Ba = va.porId[xa || wa];
if (!Ba) return { valor: 0, fonte: "sem-correspondente", avisos: sa };
return { valor: e(Ba.previsto, qa), fonte: "vivo", avisos: sa };
}
function T(pa, qa) {
qa = qa || {};
var ra = (typeof qa.repartir === "function") ? qa.repartir
: ((typeof Orcamento !== "undefined" && Orcamento && typeof Orcamento.repartirCusto === "function") ? function (Ca, Da) { return Orcamento.repartirCusto(Ca, Da); } : null);
var sa = { mo: 0, mat: 0, eq: 0, total: 0, fonte: "indisponivel", avisos: [{ tipo: "natureza-sem-regua", msg: "A divisão entre mão de obra, material e equipamento não foi calculada (o motor do orçamento não carregou)." }] };
if (!ra || !qa.orc) return sa;
var ta = A(pa && pa.origem);
if (!ta) return { mo: 0, mat: 0, eq: 0, total: 0, fonte: "sem-origem", avisos: [] };
var ua = c(ta.e), va = c(ta.s);
var wa = !!(qa.indice && qa.indice.detalhada && qa.indice.detalhada[ua]);
var xa = !!ta.g || (!va && wa);
var ya = null;
b(qa.orc.etapas).forEach(function (Ca) { if (Ca && c(Ca.id) === ua) ya = Ca; });
if (!ya) return { mo: 0, mat: 0, eq: 0, total: 0, fonte: "sem-correspondente", avisos: [] };
var za = F(ya), Aa = { mo: 0, mat: 0, eq: 0, total: 0 }, Ba = 0;
b(ya.itens).forEach(function (Ca) {
var Da = c(Ca && Ca.subEtapaId);
var Ea = (Da && za[Da]) ? Da : "";
if (xa) { if (Ea) return; }
else if (va) { if (Ea !== va) return; }
var Fa = e(Ca && Ca.quantidade, qa) * e(Ca && Ca.custoUnitario, qa);
Aa.total += Fa;
var Ga = ra(Ca, Fa);
if (!Ga) { Ba += Fa; return; }
Aa.mo += e(Ga.mo, qa); Aa.mat += e(Ga.mat, qa); Aa.eq += e(Ga.eq, qa);
});
Aa.fonte = "vivo";
Aa.semParcela = Ba;
Aa.avisos = Ba > 0.005
? [{ tipo: "natureza-item-sem-parcela", msg: h(Ba) + " estão em itens sem mão de obra, material e equipamento discriminados." }]
: [];
return Aa;
}
var U = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1, em: 1, com: 1, para: 1, "a": 1, "o": 1, "no": 1, "na": 1 };
function V(pa) {
var qa = c(pa);
if (!qa) return "";
var ra = qa.toLowerCase().split(/(\s+)/);
var sa = "", ta = true;
ra.forEach(function (ua) {
if (/^\s+$/.test(ua) || !ua) { sa += ua; return; }
if (!ta && U[ua]) { sa += ua; return; }
sa += ua.charAt(0).toUpperCase() + ua.slice(1);
ta = false;
});
return sa;
}
function W(pa) { return !!(pa && pa.opcional); }
function X(pa, qa) {
if (!qa) return false;
if (Array.isArray(qa)) return qa.indexOf(c(pa)) >= 0;
if (typeof qa === "object") {
if (qa.etapas) return X(pa, qa.etapas);
return !!qa[c(pa)];
}
return false;
}
function Y(pa, qa) {
var ra = {};
b(qa).forEach(function (wa) { if (wa && c(wa.id)) ra[c(wa.id)] = wa; });
var sa = pa, ta = 0, ua = {};
while (sa && c(sa.revisaoDe) && ta < 5000) {
if (ua[c(sa.id)]) break;
ua[c(sa.id)] = true;
var va = ra[c(sa.revisaoDe)];
if (!va) return c(sa.revisaoDe);
sa = va; ta++;
}
return c(sa && sa.id) || c(pa && pa.id);
}
function Z(pa, qa, ra, sa) {
sa = sa || {};
var ta = c(qa && qa.id);
var ua = [];
var va = [], wa = [];
if (!pa || !b(pa.etapas).length) {
return { linhas: [], conversao: [], totais: { linhas: 0, marcadas: 0, orcadoTotal: 0, orcadoMarcado: 0, vendaTotal: 0, opcionaisDesmarcados: 0 },
bytesNovos: 0, bytesLista: k(b(ra)), nadaAGerar: true,
avisos: [{ tipo: "previa-sem-orcamento", msg: "Este orçamento não tem etapas — não há centro para gerar." }] };
}
var xa = z(ta, ra);
var ya = O(sa.familia);
var za = c(sa.raiz) || Y(pa, sa.orcamentos) || c(pa.id);
if (!ya[c(pa.id)]) ya[c(pa.id)] = true;
var Aa = L(pa, sa);
var Ba = N(pa, sa);
if (!Ba) ua.push({ tipo: "previa-sem-regua-previsto", msg: "O motor do Previsto × Realizado não carregou — o orçado das linhas não pôde ser calculado." });
var Ca = M(pa, sa);
var Da = Q(ra, ta, ya, pa);
var Ea = {};
b(sa.linhasOrc).forEach(function (Xa) {
if (!Xa) return;
var Ya = c(Xa.etapaId), Za = c(Xa.subEtapaId);
Ea[Ya] = (Ea[Ya] || 0) + e(Xa.precoTotal, sa);
if (Za) Ea[Ya + "|" + Za] = (Ea[Ya + "|" + Za] || 0) + e(Xa.precoTotal, sa);
else Ea[Ya + "|g"] = (Ea[Ya + "|g"] || 0) + e(Xa.precoTotal, sa);
});
var Fa = b(sa.linhasOrc).length > 0;
if (!Fa) ua.push({ tipo: "previa-sem-venda", msg: "A coluna de venda não foi calculada (o orçamento com BDI não veio) — o orçado abaixo é custo direto." });
var Ga = {};
b(ra).forEach(function (Xa) { if (Xa && c(Xa.id)) Ga[c(Xa.id)] = Xa; });
var Ha = sa.lancsRaiz || {};
var Ia = c(sa.modo) || "etapa";
var Ja = sa.detalhar || {};
var Ka = c(sa.prefixo);
var La = sa.nomes || {}, Ma = sa.codigos || {}, Na = sa.marcadas || {};
function Oa(Xa, Ya, Za) {
var _a = Za ? Da.geral[Xa] : (Ya ? Da.porNo[Ya] : (Da.detalhada[Xa] ? Da.inteira[Xa] : Da.porNo[Xa]));
if (Za && _a && !(_a.origem && _a.origem.g)) return null;
return _a || null;
}
function Pa(Xa, Ya, Za, _a, $a) {
var ab = c(_a.id);
var bb = ab + (Ya ? "|" + Ya : (Za ? "|g" : ""));
var cb = { t: "orc", o: c(pa.id), r: za, e: ab, s: Ya || "", g: Za ? 1 : 0,
n: Ya ? c(Aa.sub[Ya]) : c(Aa.etapa[ab]), nm: c(Ya ? $a : _a.nome) };
var db = o(ta, cb);
var eb = 0;
if (Ba) {
if (Za) eb = e(Ca[ab], sa);
else if (Ya) eb = Ba.porId[Ya] ? e(Ba.porId[Ya].previsto, sa) : 0;
else eb = Ba.porId[ab] ? e(Ba.porId[ab].previsto, sa) : 0;
}
var fb = T({ origem: cb, id: db }, { orc: pa, indice: Da, repartir: sa.repartir, num: sa.num });
var gb = c(Ma[bb]) || (Ka + (Ya ? c(Aa.sub[Ya]) : c(Aa.etapa[ab])));
var hb = c(La[bb]) || V(Ya ? $a : _a.nome);
var ib = Oa(ab, Ya, Za);
var jb = "novo", kb = "", lb, mb = "";
if (ib) {
var nb = !(ib.ativo === false || ib.ativo === 0 || ib.ativo === "0");
jb = nb ? "existe" : "existe-desativado";
kb = c(ib.id);
} else if (Ga[db]) {
var ob = Ga[db];
var pb = A(ob.origem);
kb = c(ob.id);
if (!pb) { jb = "id-ocupado"; mb = "restaurar"; }
else if (o(c(ob.obraId), pb) === c(ob.id)) { jb = "id-colisao"; }
else if (c(pb.r) === c(cb.r) && c(pb.e) === c(cb.e) &&
c(pb.s) === c(cb.s) && !!pb.g === !!cb.g) { jb = "id-ocupado"; mb = "trazer"; }
else { jb = "id-colisao"; }
} else if (!Za && !Ya && W(_a) && !X(ab, sa.base)) {
jb = "opcional-fora-da-base";
} else if (Ya && W(_a) && !X(ab, sa.base)) {
jb = "opcional-fora-da-base";
}
if (Za && !(e(Ca[ab], sa) > 0.005) && !Ha[ab]) jb = "geral-sem-item";
lb = (jb === "novo");
if (Na[bb] !== undefined) lb = !!Na[bb];
if (jb === "geral-sem-item" || jb === "id-colisao") lb = false;
va.push({
chave: bb, no: Ya || ab, etapaId: ab, subEtapaId: Ya || "", geral: !!Za,
codigo: gb, nome: hb, nomeOrcamento: c(Ya ? $a : _a.nome),
orcado: eb, venda: Fa ? e(Ea[bb], sa) : null,
natureza: { mo: fb.mo, mat: fb.mat, eq: fb.eq, fonte: fb.fonte },
situacao: jb, marcada: lb, idGerado: db, ccId: kb, porta: mb,
opcional: W(_a), origem: cb
});
}
b(pa.etapas).forEach(function (Xa) {
if (!Xa || !c(Xa.id)) return;
var Ya = c(Xa.id);
var Za = b(Xa.subetapas).filter(function (bb) { return bb && c(bb.id); });
var _a = (Ia === "subetapa") ? Za.length > 0
: (Ia === "escolher") ? (!!Ja[Ya] && Za.length > 0) : false;
if (!_a) { Pa(Ya, "", false, Xa, ""); return; }
Za.forEach(function (bb) { Pa(Ya, c(bb.id), false, Xa, c(bb.nome)); });
Pa(Ya, "", true, Xa, Xa.nome);
var $a = Da.inteira[Ya] || Da.inteiraEmDetalhada[Ya];
if (!$a) {
var ab = Da.porNo[Ya];
if (ab && ab.origem && !c(ab.origem.s) && !ab.origem.g) $a = ab;
}
if ($a) {
va.push({
chave: Ya + "|inteira", no: Ya, etapaId: Ya, subEtapaId: "", geral: false,
codigo: c($a.codigo), nome: c($a.nome), nomeOrcamento: c(Xa.nome),
orcado: e($a.valorOrcado, sa), venda: null,
natureza: { mo: 0, mat: 0, eq: 0, fonte: "sem-origem" },
situacao: "existe-etapa-inteira",
marcada: Na[Ya + "|inteira"] !== undefined ? !!Na[Ya + "|inteira"] : false,
idGerado: c($a.id), ccId: c($a.id), opcional: W(Xa), origem: $a.origem
});
}
});
if (xa.modo !== "novo" && xa.legados > 0) {
var Qa = y(ra, ta).filter(function (Xa) { return !x(Xa); });
var Ra = Qa.length === 1 ? "obra" : "lanc";
var Sa = sa.realizado || null;
if (!Sa) ua.push({ tipo: "conversao-sem-numeros", msg: "Os valores de Realizado de antes e de depois da conversão não foram calculados — a tela precisa passá-los." });
Qa.forEach(function (Xa) {
var Ya = (sa.conversao && sa.conversao[c(Xa.id)]) || Ra;
var Za = Sa && Sa[c(Xa.id)] ? Sa[c(Xa.id)] : null;
wa.push({
ccId: c(Xa.id), codigo: c(Xa.codigo), nome: c(Xa.nome),
apuraAntes: C(Xa, xa.modo).apura, apuraDepois: Ya,
realizadoAntes: Za ? e(Za.antes, sa) : null,
realizadoDepois: Za ? e(Za.depois, sa) : null
});
});
}
var Ta = { linhas: va.length, marcadas: 0, orcadoTotal: 0, orcadoMarcado: 0, vendaTotal: 0, opcionaisDesmarcados: 0 };
var Ua = [];
va.forEach(function (Xa) { Xa.orcado = Math.round(Xa.orcado * 100) / 100; if (Xa.venda != null) Xa.venda = Math.round(Xa.venda * 100) / 100; });
va.forEach(function (Xa) {
if (Xa.situacao !== "existe-etapa-inteira") Ta.orcadoTotal += Xa.orcado;
if (Xa.venda != null) Ta.vendaTotal += Xa.venda;
if (Xa.opcional && !Xa.marcada && Xa.situacao === "opcional-fora-da-base") Ta.opcionaisDesmarcados++;
if (Xa.marcada && (Xa.situacao === "novo" || Xa.situacao === "opcional-fora-da-base")) {
Ta.marcadas++; Ta.orcadoMarcado += Xa.orcado;
Ua.push(_(Xa, ta, c(sa.agora) || "0000-00-00T00:00:00.000Z",
c(sa.por) || "0000000000000000000000000000000000000000"));
}
});
Ta.orcadoTotal = Math.round(Ta.orcadoTotal * 100) / 100;
Ta.orcadoMarcado = Math.round(Ta.orcadoMarcado * 100) / 100;
Ta.vendaTotal = Math.round(Ta.vendaTotal * 100) / 100;
var Va = false;
va.forEach(function (Xa) {
if (Xa.marcada && Xa.situacao !== "existe" && Xa.situacao !== "geral-sem-item" && Xa.situacao !== "id-colisao") Va = true;
});
if (xa.modo === "legado-rateio") {
ua.push({ tipo: "obra-em-rateio", msg: "Esta obra ainda divide o Realizado pelo orçado dos centros antigos (estimativa). Gerar os centros novos converte os antigos junto — os números de antes e de depois estão no bloco acima." });
}
if (sa.orcamentoNaoAprovado) {
ua.push({ tipo: "orcamento-nao-aprovado", msg: "Este orçamento ainda não foi aprovado — o orçado dos centros acompanha as mudanças dele." });
}
Da.avisos.forEach(function (Xa) { ua.push(Xa); });
var Wa;
for (Wa in Da.duplicados) {
if (!Object.prototype.hasOwnProperty.call(Da.duplicados, Wa)) continue;
ua.push({ tipo: "no-dois-centros", msg: "Dois centros ativos apontam para o mesmo item do orçamento — nenhum dos dois recebe lançamento até você escolher qual vale." });
}
return {
linhas: va, conversao: wa, totais: Ta, modo: xa,
indice: Da, raiz: za, obraId: ta, orcId: c(pa.id),
bytesNovos: Ua.length ? k(Ua) - 2 : 0,
bytesLista: k(b(ra)),
nadaAGerar: !Va,
avisos: ua
};
}
function _(pa, qa, ra, sa) {
var ta = pa.origem || {};
var ua = {
id: pa.idGerado,
codigo: c(pa.codigo), nome: c(pa.nome), tipo: "direto",
obraId: c(qa), valorOrcado: Math.round(e(pa.orcado) * 100) / 100, obs: "",
fmt: 2, apura: "lanc",
origem: { t: "orc", o: c(ta.o), r: c(ta.r), e: c(ta.e), s: c(ta.s), g: ta.g ? 1 : 0,
n: c(ta.n), nm: c(ta.nm), em: c(ra), por: c(sa) },
criadoEm: c(ra), atualizadoEm: c(ra)
};
return ua;
}
function $(pa) {
if (!pa || typeof pa !== "object" || Array.isArray(pa)) return null;
if (pa.porFato && typeof pa.porFato === "object" && !Array.isArray(pa.porFato)) return pa.porFato;
if (pa.centros !== undefined || pa.obras !== undefined || pa.fila !== undefined) return null;
return pa;
}
function aa(pa) {
if (!pa) return "";
if (pa.cc !== undefined && pa.cc !== null && c(pa.cc)) return c(pa.cc);
var qa = b(pa.partes);
if (qa.length) {
var ra = qa.map(function (sa) { return c(sa && sa.cc); }).filter(function (sa) { return !!sa; });
ra.sort();
return "rateio:" + ra.join("+");
}
return "";
}
function ba(pa, qa) {
var ra = $(pa), sa = $(qa);
if (!ra || !sa) {
return { ok: false, fatos: [], porPar: [],
avisos: [{ tipo: "movimentos-sem-porfato", msg: "Não consegui conferir o que muda de centro: o mapa de fatos por centro não veio. A tela não pode afirmar que nada muda." }] };
}
var ta = {}, ua;
for (ua in ra) if (Object.prototype.hasOwnProperty.call(ra, ua)) ta[ua] = true;
for (ua in sa) if (Object.prototype.hasOwnProperty.call(sa, ua)) ta[ua] = true;
var va = [], wa = {};
var xa = Object.keys(ta).sort();
xa.forEach(function (za) {
var Aa = ra[za], Ba = sa[za];
var Ca = aa(Aa), Da = aa(Ba);
if (Ca === Da) return;
var Ea = Ba || Aa || {};
var Fa = Math.round(e(Ea.valor));
var Ga = !!Ea.pago;
va.push({ fato: za, valor: Fa, pago: Ga, dataPgto: c(Ea.dataPgto),
rotulo: c(Ea.rotulo), obraId: c(Ea.obraId), de: Ca, para: Da });
var Ha = Ca + ">" + Da;
if (!wa[Ha]) wa[Ha] = { de: Ca, para: Da, n: 0, valor: 0, pagos: 0 };
wa[Ha].n++; wa[Ha].valor += Fa; if (Ga) wa[Ha].pagos++;
});
var ya = [];
Object.keys(wa).sort().forEach(function (za) { ya.push(wa[za]); });
ya.sort(function (za, Aa) { return Aa.valor - za.valor || (za.de < Aa.de ? -1 : 1); });
return { ok: true, fatos: va, porPar: ya, avisos: [] };
}
function ca(pa) {
var qa = false;
b(pa).forEach(function (ra) { if (ra && ra._leitura) qa = true; });
return qa;
}
function da(pa, qa, ra, sa, ta) {
qa = qa || {};
var ua = [], va = [], wa = [], xa = [], ya = [];
if (!pa || !b(pa.linhas).length) {
return { gravar: [], reativar: [], desativar: [], converter: [],
recusa: { motivo: "previa-vazia", msg: "Não há nada para gerar." }, resumo: null, avisos: [] };
}
if (ca(ta)) {
return { gravar: [], reativar: [], desativar: [], converter: [],
recusa: { motivo: "lista-normalizada", msg: "A lista de centros veio normalizada para leitura. Gravar a partir dela mudaria a forma de apurar dos centros antigos sem ninguém pedir." },
resumo: null, avisos: [] };
}
var za = c(qa.obraId) || c(pa.obraId);
var Aa = {};
b(ta).forEach(function (Ka) { if (Ka && c(Ka.id)) Aa[c(Ka.id)] = Ka; });
var Ba = qa.marcadas || {}, Ca = qa.nomes || {}, Da = qa.codigos || {};
var Ea = qa.idOcupado || {};
var Fa = null;
var Ga = 0;
b(pa.linhas).forEach(function (Ka) {
if (Fa) return;
var La = Ba[Ka.chave] !== undefined ? !!Ba[Ka.chave] : !!Ka.marcada;
if (!La) return;
var Ma = Ka;
if (Ca[Ka.chave] !== undefined || Da[Ka.chave] !== undefined) {
Ma = B(Ka);
if (Ca[Ka.chave] !== undefined) Ma.nome = c(Ca[Ka.chave]);
if (Da[Ka.chave] !== undefined) Ma.codigo = c(Da[Ka.chave]);
}
var Na = c(qa.obraId) || c(Ka.obraId) || za;
if (Ka.situacao === "novo" || Ka.situacao === "opcional-fora-da-base") {
if (Aa[Ka.idGerado]) {
Fa = { motivo: "id-ocupado", chave: Ka.chave, id: Ka.idGerado,
msg: "Já existe um registro com o id deste centro (" + Ka.idGerado + "). Não vou sobrescrever: use [Trazer este centro de volta para a obra] ou [Restaurar a origem deste centro]." };
return;
}
ua.push(_(Ma, Na, ra, sa));
Ga += e(Ma.orcado);
return;
}
if (Ka.situacao === "existe-desativado") {
var Oa = Aa[Ka.ccId];
if (!Oa) { ya.push({ tipo: "reativar-sumiu", msg: "O centro a reativar não está mais na lista." }); return; }
var Pa = B(Oa);
Pa.ativo = true; delete Pa.desativadoEm; delete Pa.desativadoPor;
Pa.atualizadoEm = c(ra);
va.push(Pa);
return;
}
if (Ka.situacao === "existe-etapa-inteira") {
var Qa = Aa[Ka.ccId];
if (!Qa) { ya.push({ tipo: "desativar-sumiu", msg: "O centro de etapa inteira não está mais na lista." }); return; }
var Ra = B(Qa);
Ra.ativo = false; Ra.desativadoEm = c(ra); Ra.desativadoPor = c(sa);
Ra.atualizadoEm = c(ra);
wa.push(Ra);
return;
}
if (Ka.situacao === "id-ocupado") {
var Sa = c(Ea[Ka.chave]);
var Ta = Aa[Ka.ccId];
if (!Ta) { ya.push({ tipo: "ocupado-sumiu", msg: "O registro que ocupava o id não está mais na lista." }); return; }
if (Sa !== "trazer" && Sa !== "restaurar") {
var Ua = c(Ka.porta) === "restaurar"
? "[Restaurar a origem deste centro]"
: "[Trazer este centro de volta para a obra]";
Fa = { motivo: "id-ocupado-sem-porta", chave: Ka.chave, id: Ka.idGerado, porta: c(Ka.porta),
msg: "O id deste centro já está em uso por outro registro" +
(c(Ta.obraId) && c(Ta.obraId) !== c(Na) ? " (ele está hoje em outra obra)" : "") +
". Use " + Ua + " — nada é sobrescrito sem isso." };
return;
}
var Va = B(Ta);
Va.obraId = c(qa.obraId) || Na;
Va.origem = { t: "orc", o: c(Ka.origem.o), r: c(Ka.origem.r), e: c(Ka.origem.e), s: c(Ka.origem.s),
g: Ka.origem.g ? 1 : 0, n: c(Ka.origem.n), nm: c(Ka.origem.nm),
em: c(Ta.origem && Ta.origem.em) || c(ra), por: c(Ta.origem && Ta.origem.por) || c(sa) };
Va.fmt = 2;
if (Va.apura !== "lanc" && Va.apura !== "obra") Va.apura = "lanc";
Va.atualizadoEm = c(ra);
ua.push(Va);
return;
}
if (Ka.situacao === "id-colisao") {
Fa = { motivo: "id-colisao", chave: Ka.chave, id: Ka.idGerado,
msg: "Dois itens diferentes do orçamento chegaram ao mesmo id de centro (" + Ka.idGerado + "). Isso não deveria acontecer — avise o suporte antes de gerar." };
return;
}
});
var Ha = [];
if (!Fa) {
var Ia = ea(b(ta), qa.conversao, ra, sa, za);
if (Ia.recusa) Fa = Ia.recusa;
else {
Ia.gravar.forEach(function (Ka) {
Ha.push({ id: c(Ka.id), mudanca: c(Ka._mudanca) });
var La = B(Ka); delete La._mudanca;
xa.push(La);
});
}
}
if (Fa) return { gravar: [], reativar: [], desativar: [], converter: [], recusa: Fa, resumo: null, avisos: ya };
var Ja = 0;
ua.forEach(function (Ka) { Ja += Aa[c(Ka.id)] ? (k(Ka) - k(Aa[c(Ka.id)])) : (k(Ka) + 1); });
va.concat(wa, xa).forEach(function (Ka) {
var La = Aa[c(Ka.id)];
Ja += La ? (k(Ka) - k(La)) : (k(Ka) + 1);
});
return {
gravar: ua, reativar: va, desativar: wa, converter: xa,
recusa: null, avisos: ya, mudancas: Ha,
resumo: { novos: ua.length, reativados: va.length, desativados: wa.length,
convertidos: xa.length, orcadoMarcado: Math.round(Ga * 100) / 100 },
bytesNovos: Ja
};
}
function ea(pa, qa, ra, sa, ta) {
var ua = [], va = qa || {};
if (ca(pa)) {
return { gravar: [], recusa: { motivo: "lista-normalizada", msg: "A lista de centros veio normalizada para leitura — gravar a partir dela adotaria os centros novos sem ninguém pedir." } };
}
var wa = {};
b(pa).forEach(function (Ca) { if (Ca && c(Ca.id)) wa[c(Ca.id)] = Ca; });
var xa = null, ya;
for (ya in va) {
if (!Object.prototype.hasOwnProperty.call(va, ya)) continue;
var za = wa[c(ya)];
var Aa = c(va[ya]);
if (!za) { xa = { motivo: "conversao-sumiu", id: c(ya), msg: "Um dos centros antigos escolhidos não está mais na lista. Recarregue antes de converter." }; break; }
if (Aa !== "lanc" && Aa !== "obra") { xa = { motivo: "conversao-invalida", id: c(ya), msg: "Forma de apurar inválida para o centro " + (c(za.codigo) || c(za.id)) + "." }; break; }
if (ta !== undefined && c(ta) !== "" && c(za.obraId) !== c(ta)) {
xa = { motivo: "conversao-outra-obra", id: c(ya), msg: "O centro " + (c(za.codigo) || c(za.id)) + " é de outra obra." }; break;
}
var Ba = B(za);
Ba.fmt = 2; Ba.apura = Aa; Ba.atualizadoEm = c(ra);
Ba._mudanca = x(za) ? "apura" : "adocao";
if (Ba._mudanca === "adocao") Ba.cnv = 1;
ua.push(Ba);
}
if (xa) return { gravar: [], recusa: xa };
return { gravar: ua, recusa: null };
}
function fa(pa, qa, ra, sa, ta) {
var ua = ea(pa, qa, ra, sa, ta);
var va = b(ua.gravar).map(function (wa) { var xa = B(wa); delete xa._mudanca; return xa; });
return { gravar: va, mudancas: b(ua.gravar).map(function (wa) { return { id: c(wa.id), mudanca: c(wa._mudanca) }; }), recusa: ua.recusa };
}
function ga(pa, qa) {
var ra = y(qa, pa);
var sa = [], ta;
for (ta = 0; ta < ra.length; ta++) if (x(ra[ta])) sa.push(ra[ta]);
if (!sa.length) return [];
for (ta = 0; ta < sa.length; ta++) if (e(sa[ta].cnv) !== 1) return [];
return sa;
}
function ha(pa, qa, ra, sa, ta) {
void sa;
if (ca(pa)) {
return { gravar: [], recusa: { motivo: "lista-normalizada", msg: "A lista de centros veio normalizada para leitura — gravar a partir dela mudaria a régua da obra sem ninguém pedir." } };
}
var ua = {}, va = ga(ta, pa);
va.forEach(function (ya) { ua[c(ya.id)] = ya; });
if (!va.length) {
return { gravar: [], recusa: { motivo: "volta-indisponivel", msg: "Esta obra tem centro de custo que não veio de conversão — a volta para a estimativa antiga não vale aqui." } };
}
var wa = [], xa = null;
b(qa).forEach(function (ya) {
if (xa) return;
var za = ua[c(ya)];
if (!za) { xa = { motivo: "volta-sumiu", id: c(ya), msg: "Um dos centros escolhidos não é mais um centro convertido. Recarregue antes de voltar." }; return; }
var Aa = B(za);
delete Aa.fmt; delete Aa.apura; delete Aa.cnv;
Aa.atualizadoEm = c(ra);
wa.push(Aa);
});
if (xa) return { gravar: [], recusa: xa };
if (wa.length !== va.length) {
return { gravar: [], recusa: { motivo: "volta-parcial", msg: "A volta para a estimativa antiga vale para os " + va.length + " centros da obra de uma vez: com um só convertido, a obra continua na régua nova e os números não voltam." } };
}
return { gravar: wa, recusa: null };
}
function ia(pa, qa, ra, sa) {
sa = sa || {};
var ta = O(ra);
if (pa && c(pa.id)) ta[c(pa.id)] = true;
var ua = [];
var va = [], wa = [], xa = [], ya = [];
if (!pa || !b(pa.etapas).length) {
return { novas: [], semCorrespondente: [], nomes: [], orcado: [],
avisos: [{ tipo: "diff-sem-orcamento", msg: "O orçamento novo não tem etapas — não há o que comparar." }] };
}
var za = b(qa).filter(function (Ka) { return A(Ka && Ka.origem) && P(Ka, ta); });
var Aa = c(za.length ? za[0].obraId : sa.obraId);
var Ba = L(pa, sa);
var Ca = N(pa, sa);
if (!Ca) ua.push({ tipo: "diff-sem-regua-previsto", msg: "O motor do Previsto × Realizado não carregou — o orçado novo não foi calculado." });
var Da = M(pa, sa);
var Ea = Q(qa, Aa, ta, pa);
var Fa = {}, Ga = {}, Ha = {};
b(pa.etapas).forEach(function (Ka) {
if (!Ka || !c(Ka.id)) return;
Fa[c(Ka.id)] = true; Ga[c(Ka.id)] = c(Ka.nome); Ha[c(Ka.id)] = c(Ka.id);
b(Ka.subetapas).forEach(function (La) {
if (!La || !c(La.id)) return;
Fa[c(La.id)] = true; Ga[c(La.id)] = c(La.nome); Ha[c(La.id)] = c(Ka.id);
});
});
var Ia = {};
za.forEach(function (Ka) {
var La = Ka.origem, Ma = c(La.s) || c(La.e);
if (La.g) Ma = c(La.e) + "|g";
Ia[Ma] = true;
});
b(pa.etapas).forEach(function (Ka) {
if (!Ka || !c(Ka.id)) return;
var La = c(Ka.id);
var Ma = b(Ka.subetapas).filter(function (Oa) { return Oa && c(Oa.id); });
if (Ea.detalhada[La]) {
Ma.forEach(function (Oa) {
var Pa = c(Oa.id);
if (Ia[Pa]) return;
va.push({ etapaId: La, subEtapaId: Pa, no: Pa, codigo: c(Ba.sub[Pa]),
nome: V(Oa.nome), orcado: Ca && Ca.porId[Pa] ? e(Ca.porId[Pa].previsto, sa) : 0, marcada: true });
});
return;
}
if (Ia[La]) return;
var Na = W(Ka) && !X(La, sa.base);
va.push({ etapaId: La, subEtapaId: "", no: La, codigo: c(Ba.etapa[La]),
nome: V(Ka.nome), orcado: Ca && Ca.porId[La] ? e(Ca.porId[La].previsto, sa) : 0,
opcional: W(Ka), marcada: !Na });
});
var Ja = sa.temLancamento || null;
if (!Ja) ua.push({ tipo: "diff-sem-lancamentos", msg: "Não sei quais centros têm lançamento — nenhum vem marcado para desativar." });
za.forEach(function (Ka) {
var La = Ka.origem, Ma = c(La.e), Na = c(La.s);
var Oa = Na || Ma;
var Pa = La.g ? !!Fa[Ma] : !!Fa[Oa];
if (!Pa) {
var Qa = Ja ? !!Ja[c(Ka.id)] : null;
wa.push({ ccId: c(Ka.id), codigo: c(Ka.codigo), nome: c(Ka.nome),
temLancamento: Qa, marcada: Qa === false });
return;
}
var Ra = La.g ? Ga[Ma] : Ga[Oa];
var Sa = La.g ? c(Ba.etapa[Ma]) : (Na ? c(Ba.sub[Na]) : c(Ba.etapa[Ma]));
var Ta = c(Ka.nome) === V(c(La.nm)) || c(Ka.nome) === c(La.nm);
if (c(Ra) && c(La.nm) !== c(Ra)) {
xa.push({ ccId: c(Ka.id), de: c(Ka.nome), para: V(Ra),
codigoDe: c(Ka.codigo), codigoPara: Sa, marcada: Ta });
} else if (Sa && c(Ka.codigo) && c(Ka.codigo) !== Sa && Ta) {
xa.push({ ccId: c(Ka.id), de: c(Ka.nome), para: c(Ka.nome),
codigoDe: c(Ka.codigo), codigoPara: Sa, marcada: true });
}
var Ua = S(Ka, { orc: pa, familia: ta, linhas: Ca, indice: Ea, soltos: Da, num: sa.num });
var Va = e(Ka.valorOrcado, sa);
if (Math.abs(Ua.valor - Va) > 0.005) {
ya.push({ ccId: c(Ka.id), codigo: c(Ka.codigo), nome: c(Ka.nome), de: Va, para: Ua.valor, fonte: Ua.fonte });
}
});
return { novas: va, semCorrespondente: wa, nomes: xa, orcado: ya,
indice: Ea, avisos: ua };
}
function ja(pa, qa, ra, sa, ta, ua, va, wa) {
qa = qa || {}; wa = wa || {};
if (ca(va)) return { gravar: [], recusa: { motivo: "lista-normalizada", msg: "A lista de centros veio normalizada para leitura." } };
var xa = {};
b(va).forEach(function (Da) { if (Da && c(Da.id)) xa[c(Da.id)] = Da; });
var ya = [], za = c(wa.raiz) || Y(ra, wa.orcamentos) || c(ra && ra.id);
var Aa = L(ra, wa), Ba = N(ra, wa), Ca = M(ra, wa);
b(pa && pa.novas).forEach(function (Da) {
var Ea = (qa.novas && qa.novas[Da.no] !== undefined) ? !!qa.novas[Da.no] : !!Da.marcada;
if (!Ea) return;
var Fa = c(Da.nome);
var Ga = { t: "orc", o: c(ra.id), r: za, e: c(Da.etapaId), s: c(Da.subEtapaId), g: 0,
n: c(Da.codigo), nm: Fa };
var Ha = o(sa, Ga);
if (xa[Ha]) return;
ya.push(_({ idGerado: Ha, codigo: c(Da.codigo), nome: Fa, orcado: Da.orcado, origem: Ga }, sa, ta, ua));
});
b(pa && pa.semCorrespondente).forEach(function (Da) {
var Ea = (qa.desativar && qa.desativar[Da.ccId] !== undefined) ? !!qa.desativar[Da.ccId] : !!Da.marcada;
if (!Ea) return;
var Fa = xa[Da.ccId]; if (!Fa) return;
var Ga = B(Fa);
Ga.ativo = false; Ga.desativadoEm = c(ta); Ga.desativadoPor = c(ua); Ga.atualizadoEm = c(ta);
ya.push(Ga);
});
b(pa && pa.nomes).forEach(function (Da) {
var Ea = (qa.nomes && qa.nomes[Da.ccId] !== undefined) ? !!qa.nomes[Da.ccId] : !!Da.marcada;
if (!Ea) return;
var Fa = xa[Da.ccId]; if (!Fa) return;
var Ga = B(Fa);
Ga.nome = c(Da.para) || Ga.nome;
if (c(Da.codigoPara)) Ga.codigo = c(Da.codigoPara);
Ga.atualizadoEm = c(ta);
ya.push(Ga);
});
b(pa && pa.orcado).forEach(function (Da) {
var Ea = xa[Da.ccId]; if (!Ea) return;
var Fa = null, Ga;
for (Ga = 0; Ga < ya.length; Ga++) if (c(ya[Ga].id) === c(Da.ccId)) Fa = ya[Ga];
var Ha = Fa || B(Ea);
Ha.valorOrcado = Math.round(e(Da.para) * 100) / 100;
Ha.atualizadoPeloOrc = { o: c(ra.id), em: c(ta) };
Ha.atualizadoEm = c(ta);
if (!Fa) ya.push(Ha);
});
void Aa; void Ba; void Ca;
return { gravar: ya, recusa: null };
}
function ka(pa, qa, ra) {
ra = ra || {};
if (!d(pa)) return { ok: false, recusa: "Documento inválido." };
var sa = !!ra.copia;
if (!qa) {
delete pa.ccId; delete pa.etapaId;
return { ok: true, mudou: true, aviso: "" };
}
var ta = !(qa.ativo === false || qa.ativo === 0 || qa.ativo === "0");
var ua = c(pa.ccId) === c(qa.id);
var va = c(qa.obraId) && c(ra.obraId) && c(qa.obraId) !== c(ra.obraId);
if (!ta && !ua) {
if (sa) {
delete pa.ccId; delete pa.etapaId;
return { ok: true, mudou: true, aviso: "O centro " + (c(qa.codigo) || c(qa.nome)) + " está desativado — o documento novo nasceu sem centro." };
}
return { ok: false, recusa: "O centro " + (c(qa.codigo) || c(qa.nome)) + " está desativado. Reative-o ou escolha outro." };
}
if (va) {
if (sa) {
delete pa.ccId; delete pa.etapaId;
return { ok: true, mudou: true, aviso: "O centro " + (c(qa.codigo) || c(qa.nome)) + " é de outra obra — o documento novo nasceu sem centro." };
}
return { ok: false, recusa: "O centro " + (c(qa.codigo) || c(qa.nome)) + " é de outra obra." };
}
if (!sa && ra.despesaDoPedido) {
var wa = ra.despesaDoPedido;
return { ok: false, recusa: "Este pedido já tem despesa no Financeiro (" + h(wa.valor) +
(c(wa.dataPgto) ? ", paga em " + c(wa.dataPgto) : "") + "). Use [Mudar centro] — ele pede a confirmação e não reescreve o pedido." };
}
pa.ccId = c(qa.id);
var xa = A(qa.origem);
if (xa) pa.etapaId = c(xa.s) || c(xa.e);
else delete pa.etapaId;
return { ok: true, mudou: true, aviso: "" };
}
function la(pa, qa, ra, sa, ta, ua, va) {
va = va || {};
var wa = c(pa), xa = c(qa && qa.id);
var ya = O(ra);
var za = b(sa).filter(function (Ba) { return Ba && c(Ba.id) && (!Object.keys(ya).length || ya[c(Ba.id)]); });
var Aa = null;
za.forEach(function (Ba) {
if (Aa) return;
var Ca = c(va.raiz) || Y(Ba, sa);
var Da = K(Ba);
var Ea = N(Ba, va), Fa = M(Ba, va);
b(Ba.etapas).forEach(function (Ga) {
if (Aa || !Ga || !c(Ga.id)) return;
var Ha = c(Ga.id);
var Ia = [];
Ia.push({ s: "", g: 0, nm: c(Ga.nome), n: c(Da.etapa[Ha]), orcado: Ea && Ea.porId[Ha] ? e(Ea.porId[Ha].previsto, va) : 0 });
Ia.push({ s: "", g: 1, nm: c(Ga.nome), n: c(Da.etapa[Ha]), orcado: e(Fa[Ha], va) });
b(Ga.subetapas).forEach(function (Ja) {
if (!Ja || !c(Ja.id)) return;
Ia.push({ s: c(Ja.id), g: 0, nm: c(Ja.nome), n: c(Da.sub[c(Ja.id)]),
orcado: Ea && Ea.porId[c(Ja.id)] ? e(Ea.porId[c(Ja.id)].previsto, va) : 0 });
});
Ia.forEach(function (Ja) {
if (Aa) return;
var Ka = { t: "orc", o: c(Ba.id), r: Ca, e: Ha, s: Ja.s, g: Ja.g, n: Ja.n, nm: Ja.nm };
if (o(xa, Ka) !== wa) return;
Aa = _({ idGerado: wa, codigo: Ja.n, nome: V(Ja.nm), orcado: Ja.orcado, origem: Ka }, xa, ta, ua);
});
});
});
if (Aa) return { cc: Aa, refeito: true, msg: "O centro foi refeito a partir do orçamento, com o nome e a numeração de lá.", avisos: [] };
return {
cc: { id: wa, codigo: "?", nome: "centro apagado (id " + wa.slice(0, 6) + "…)", tipo: "direto",
obraId: xa, valorOrcado: 0, obs: "", fmt: 2, apura: "lanc",
criadoEm: c(ta), atualizadoEm: c(ta) },
refeito: false,
msg: "Não achei este centro em nenhum orçamento da obra. Ele volta como centro próprio, com o mesmo id, e você pode dar o nome — o nome original foi apagado junto com o centro.",
avisos: [{ tipo: "recriar-sem-origem", msg: "Centro recriado sem origem no orçamento." }]
};
}
function ma(pa, qa, ra) {
qa = qa || {};
var sa = [], ta = [], ua = 0, va = 0;
if (ca(pa)) return { gravar: [], recusa: { motivo: "lista-normalizada", msg: "A lista de centros veio normalizada para leitura." }, avisos: [] };
b(pa).forEach(function (wa) {
if (!wa || !A(wa.origem)) return;
if (e(wa.arq) === 1) return;
ua += k(wa) + 1;
var xa = null;
if (qa.orc) {
var ya = S(wa, qa);
if (ya.fonte === "vivo" || ya.fonte === "substituido") xa = ya.valor;
}
if (xa === null) ta.push({ tipo: "arquivar-sem-orcado-vivo", msg: "O orçamento não está neste aparelho — o centro " + (c(wa.codigo) || c(wa.id)) + " foi arquivado com o valor orçado que já estava gravado." });
var za = B(wa);
za.arq = 1;
za.valorOrcado = xa === null ? Math.round(e(wa.valorOrcado, qa) * 100) / 100 : Math.round(xa * 100) / 100;
delete za.obs; delete za.desativadoPor; delete za.atualizadoPeloOrc;
if (za.origem) { delete za.origem.o; delete za.origem.n; delete za.origem.nm; delete za.origem.em; delete za.origem.por; }
za.fmt = 2;
if (za.apura !== "lanc" && za.apura !== "obra") za.apura = "lanc";
za.atualizadoEm = c(ra);
va += k(za) + 1;
sa.push(za);
});
if (sa.length && va > ua) {
ta.push({ tipo: "arquivar-nao-libera", msg: "Estes centros já estão enxutos: arquivar não libera espaço (gastaria " + (va - ua) + " bytes). Para liberar, a porta é [Excluir centros sem uso]." });
}
return { gravar: sa, recusa: null, bytesAntes: ua, bytesDepois: va,
liberado: ua - va, avisos: ta };
}
function na(pa, qa, ra, sa) {
sa = sa || {};
var ta = O(sa.familia);
var ua = [], va = [], wa = {};
var xa = c(qa), ya = c(ra);
var za = { v: "", t: "— sem centro de custo —", fonte: "" };
if (sa.efetivo && c(sa.efetivo.texto)) za = { v: "", t: c(sa.efetivo.texto), fonte: c(sa.efetivo.fonte) };
ua.push(za);
var Aa = {};
b(pa).forEach(function (Ea) { if (Ea && c(Ea.id)) Aa[c(Ea.id)] = Ea; });
b(pa).forEach(function (Ea) {
if (!Ea || !c(Ea.id)) return;
var Fa = c(Ea.obraId) === xa;
var Ga = !c(Ea.obraId);
if (!Fa && !(Ga && sa.podeEmpresa !== false)) return;
var Ha = !(Ea.ativo === false || Ea.ativo === 0 || Ea.ativo === "0");
if (!Ha && c(Ea.id) !== ya) return;
if (e(Ea.arq) === 1 && c(Ea.id) !== ya) return;
var Ia = (c(Ea.codigo) ? c(Ea.codigo) + " " : "") + c(Ea.nome);
if (!Ha) Ia += " (desativado)";
if (Ga && xa) Ia += " (centro da empresa)";
wa[c(Ea.id)] = true;
ua.push({ v: c(Ea.id), t: Ia, sel: c(Ea.id) === ya });
});
if (ya && !wa[ya]) {
var Ba = Aa[ya];
if (!Ba) {
ua.push({ v: ya, t: "(centro apagado — id " + ya.slice(0, 6) + "…, não foi apagado do documento)", sel: true, preserva: true });
va.push({ tipo: "destino-sumiu", msg: "O centro gravado neste documento não existe mais na lista." });
} else {
ua.push({ v: ya, t: (c(Ba.codigo) || c(Ba.nome)) + " (de outra obra)", sel: true, preserva: true });
va.push({ tipo: "destino-outra-obra", msg: "O centro gravado neste documento é de outra obra." });
}
}
var Ca = d(sa.decisao);
if (Ca && b(Ca.pt).length) {
ua = [{ v: "__partes__", t: "Dividido em " + b(Ca.pt).length + " centros", sel: true, ro: true }];
} else if (Ca && c(Ca.cc)) {
var Da = false;
ua.forEach(function (Ea) { Ea.sel = c(Ea.v) === c(Ca.cc); if (Ea.sel) Da = true; });
if (Da) {
ua.forEach(function (Ea) {
if (!Ea.sel) return;
if (c(Ca.por) || c(Ca.em)) Ea.t += " (decidido por " + (c(Ca.por) || "alguém") + (c(Ca.em) ? " em " + c(Ca.em) : "") + ")";
});
}
}
if (sa.incluirFila && Ca) ua.push({ v: "__fila__", t: "— decidir depois (fila) —" });
void ta;
return { opts: ua, avisos: va };
}
var oa = {
idGerado: o,
chaveGerado: n,
modoDaObra: z,
normalizar: C,
apontaPara: D,
abracaAObra: E,
noDoItem: J,
indicePorNo: Q,
centroDoNo: R,
orcadoDe: S,
natureza: T,
previa: Z,
movimentos: ba,
aplicarPrevia: da,
converter: fa,
podeDesconverter: ga,
desconverter: ha,
diffRevisao: ia,
aplicarDiff: ja,
doDocumento: ka,
recriar: la,
arquivar: ma,
optsDados: na,
TETO_CC_BYTES: p,
TETO_REGRAS: q,
TETO_REGRAS_BYTES: r,
TETO_APROP: s,
TETO_APROP_BYTES: t,
cabe: v,
bytes: k,
dividirCentavos: w,
origemValida: A,
tituloBR: V,
raizDaCadeia: Y,
_fnv1a32hex: l,
_djb2hex: m,
_soltosDaEtapa: M,
_numeracao: K
};
a.CentroCusto = oa;
if (typeof module !== "undefined" && module.exports) module.exports = oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
