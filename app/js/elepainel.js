/*RA:597aa3ba217040bdefe6836949a4b2a8:226e859cbac4553e56e9e3eca350dde9*/
(function (a) {
"use strict";
function b(ta, ua) { if (a[ta]) return a[ta]; if (typeof require === "function") { try { return require(ua); } catch (va) {} } return null; }
function c(ta) { return Object.prototype.toString.call(ta) === "[object Array]" ? ta : []; }
function d(ta) { return ta == null ? "" : String(ta); }
function e(ta, ua) { var va = Number(ta); return ta != null && ta !== "" && isFinite(va) ? va : ua; }
function f(ta) { return String(Math.round(ta * 1000) / 1000); }
function g(ta) { return ta == null || ta === "" ? "-" : String(ta).replace(".", ","); }
function h(ta) { return d(ta).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
function i(ta, ua) { var va = d(ta).replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, " ").replace(/\s+/g, " ").replace(/^ | $/g, ""); return va.length > (ua || 80) ? va.slice(0, ua || 80) : va; }
var j = "https://orcaprogestao.com.br/painel/";
var k = 17.7;
var l = [
"1. Quando um disjuntor ou fusível atua, desligando algum circuito ou a instalação inteira, a causa pode ser uma sobrecarga ou um curto-circuito. Desligamentos frequentes são sinal de sobrecarga. Por isso, NUNCA troque seus disjuntores ou fusíveis por outros de maior corrente (maior amperagem) simplesmente. Como regra, a troca de um disjuntor ou fusível por outro de maior corrente requer, antes, a troca dos fios e cabos elétricos, por outros de maior seção (bitola).",
"2. Da mesma forma, NUNCA desative ou remova a chave automática de proteção contra choques elétricos (dispositivo DR), mesmo em caso de desligamentos sem causa aparente. Se os desligamentos forem frequentes e, principalmente, se as tentativas de religar a chave não tiverem êxito, isso significa, muito provavelmente, que a instalação elétrica apresenta anomalias internas, que só podem ser identificadas e corrigidas por profissionais qualificados. A DESATIVAÇÃO OU REMOÇÃO DA CHAVE SIGNIFICA A ELIMINAÇÃO DE MEDIDA PROTETORA CONTRA CHOQUES ELÉTRICOS E RISCO DE VIDA PARA OS USUÁRIOS DA INSTALAÇÃO."
];
var m = "NBR 5410, item 6.5.4.10";
function n(ta, ua) {
var va = ta && ta.quadro, wa = va && va.f, xa = null;
if (wa && wa.famId === "ele-quadro" && typeof ua === "function") { try { xa = (ua(wa.famId, wa.tipoId, wa.inst) || {}).valores || null; } catch (za) { xa = null; } }
if (xa && e(xa.Disjuntores, 0) > 0) return { capacidade: Math.round(e(xa.Disjuntores, 0)), fileiras: Math.round(e(xa.Fileiras, 0)), capFileira: Math.round(e(xa.Modulos_fileira, 0)) };
var ya = e(va && va.espacos, 0) || e(ta && ta.quadroModelo && ta.quadroModelo.espacos, 0);
return ya > 0 ? { capacidade: ya } : {};
}
function o(ta, ua) {
var va = d(ta).replace(/\s*\([^)]*(ponto dedicado|decisão RA)[^)]*\)/gi, ""), wa = [ua.join(", ")].concat(ua);
va = va.replace(/ \(\d+\)$/, "");
for (var xa = 0; xa < wa.length; xa++) { var ya = " — " + wa[xa]; if (wa[xa] && va.length > ya.length && va.slice(-ya.length) === ya) return va.slice(0, -ya.length); }
return va;
}
function p(ta, ua) {
ua = ua || {};
var va = b("ElePranchaRef", "./eleprancharef.js"), wa = b("EleFamilias", "./elefamilias.js");
if (!ta || !ta.ok || !c(ta.circuitos).length) return { ok: false, motivo: ta && ta.motivo ? ta.motivo : "Sem circuitos: rode \"Circuitos e quadro\" antes." };
if (!va || !wa || !wa.montarQuadro) return { ok: false, motivo: "Módulos da elétrica não carregados." };
var xa = va.deAnalise(ta, { estado: ua.estado }), ya = xa && xa.quadros && xa.quadros[0];
if (!ya) return { ok: false, motivo: "Sem quadro na análise." };
var za = wa.montarQuadro(ta.projeto, n(ta, ua.avaliarFam)), Aa = c(za.avisos).slice();
var Ba = {}, Ca = null; c(za.itens).forEach(function (La) { if (La.tipo === "disj") Ba[La.circuito] = La; else if (La.tipo === "geral") Ca = La; });
var Da = {}; c(ta.pontos).forEach(function (La) { Da[La.id] = La; });
var Ea = {}, Fa = c(ta.circuitos).map(function (La, Ma) {
var Na = ya.circuitos[Ma] || {}, Oa = [], Pa = Ba[La.id];
c(La.pontos).forEach(function (Sa) { var Ta = Da[Sa], Ua = Ta && i(Ta.ambNome, 40); if (Ua && Oa.indexOf(Ua) < 0) Oa.push(Ua); });
var Qa = i(o(d(Na.desc), Oa), 60);
Ea[La.id] = Ma;
var Ra = { id: i(Na.id != null && Na.id !== "" ? Na.id : d(La.id).replace(/^C/, ""), 8), nome: Qa, ambs: Oa, disj: Na.disj != null ? Na.disj : null, polos: Na.polos || 1, secao: Na.secao != null ? Na.secao : null, fases: i(Na.fases, 4), tensao: Na.tensao != null ? Na.tensao : null, curva: i(Na.curva, 2) };
Ra.mod = Pa ? Pa.modulos : Ra.polos; Ra.mm = Pa && Pa.dim && Pa.dim.W ? Math.round(Pa.dim.W * 10000) / 10 : null;
return Ra;
});
var Ga = c(ta.drs).map(function (La, Ma) {
var Na = ya.drs[Ma] || {};
return { id: i(La.id, 8), In: Na.In != null ? Na.In : null, polos: e(La.polos, 2) >= 4 ? 4 : 2, mA: Na.mA || 30, c: c(La.circuitos).map(function (Oa) { return Ea[Oa]; }).filter(function (Oa) { return Oa != null; }) };
});
var Ha = ya.geral && e(ya.geral.In, 0) > 0 ? { In: ya.geral.In, polos: ya.geral.polos || 1, mod: Ca ? Ca.modulos : ya.geral.polos || 1, mm: Ca && Ca.dim && Ca.dim.W ? Math.round(Ca.dim.W * 10000) / 10 : null } : null;
var Ia = ya.dps && e(ya.dps.qtd, 0) > 0 ? { n: Math.round(ya.dps.qtd), kA: ya.dps.in != null ? ya.dps.in : null, iimp: ya.dps.iimp != null ? ya.dps.iimp : null, classe: i(ya.dps.classe || "II", 3) } : null;
var Ja = ta.projetoGravado;
if (Ja && q(Ja) !== q(ta.projeto)) Aa.push("O quadro do modelo está diferente do cálculo de agora: rode \"Circuitos e quadro\" para o desenho do quadro acompanhar.");
var Ka = { q: i(ya.nome, 20) || "QD", rev: i(ua.rev, 8) || "R00", data: i(ua.data, 10) || r(), capFil: za.capFileira, filas: za.fileiras, geral: Ha, dps: Ia, drs: Ga, circ: Fa };
return { ok: true, dados: Ka, avisos: Aa };
}
function q(ta) { return c(ta && ta.circuitos).map(function (ua) { return [ua.id, ua.disjuntor, ua.secao, ua.polos, ua.dr || ""].join(":"); }).join("|") + "#" + (ta && ta.geral ? ta.geral.In : ""); }
function r() { var ta = new Date(), ua = function (va) { return ("0" + va).slice(-2); }; return ua(ta.getDate()) + "/" + ua(ta.getMonth() + 1) + "/" + ta.getFullYear(); }
function s(ta) {
var ua = [], va = {};
if (ta.geral) ua.push({ tipo: "geral", mod: ta.geral.mod || ta.geral.polos || 1, mm: ta.geral.mm });
if (ta.dps) for (var wa = 0; wa < ta.dps.n; wa++) ua.push({ tipo: "dps", mod: 1 });
function xa(Ia, Ja) { var Ka = ta.circ[Ia]; if (!Ka || va[Ia]) return; va[Ia] = 1; ua.push({ tipo: "disj", i: Ia, dr: Ja, mod: Ka.mod || Ka.polos || 1, mm: Ka.mm }); }
c(ta.drs).forEach(function (Ia, Ja) { ua.push({ tipo: "dr", j: Ja, mod: Ia.polos }); c(Ia.c).forEach(function (Ka) { xa(Ka, Ja); }); });
ta.circ.forEach(function (Ia, Ja) { xa(Ja, null); });
var ya = Math.max(1, ta.capFil || 12), za = Math.max(1, ta.filas || 1), Aa = ya * za, Ba = 0, Ca = [], Da = 0, Ea = [];
function Fa(Ia) { return { tipo: "reserva", mod: 1, fileira: Math.floor(Ia / ya), coluna: Ia % ya }; }
function Ga(Ia) { Ia.fileira = Math.floor(Ba / ya); Ia.coluna = Ba % ya; Ca.push(Ia); Ba += Ia.mod; }
ua.forEach(function (Ia) {
var Ja = Ba % ya;
if (Ja + Ia.mod > ya && Ja > 0) { var Ka = ya - Ja; for (var La = 0; La < Ka && Ba < Aa; La++) { Ca.push(Fa(Ba)); Ba++; } }
if (Ba + Ia.mod > Aa) Ea.push(Ia); else Ga(Ia);
});
while (Ba < Aa) { Ca.push(Fa(Ba)); Ba++; }
Ea.forEach(function (Ia) { var Ja = Ba % ya; if (Ja > 0 && Ja + Ia.mod > ya) Ba += ya - Ja; Ia.fora = true; Da += Ia.mod; Ga(Ia); });
Ca.forEach(function (Ia) { if (!Ia.mm) Ia.mm = Math.round(Ia.mod * k * 10) / 10; });
var Ha = za; Ca.forEach(function (Ia) { if (Ia.fileira + 1 > Ha) Ha = Ia.fileira + 1; });
return { itens: Ca, capFil: ya, filas: Ha, filasQuadro: za, fora: Da, reserva: Ca.filter(function (Ia) { return Ia.tipo === "reserva"; }).length, modulos: Aa };
}
var t = "DR1,25,2,30,;DR2,40,4,30,;DR3,63,II,20,175\u001e\u001fA\u001fB\u001fC\u001fAB\u001f2.5\u001f1.5\u001f4\u001f6\u001f10\u001f16\u001f20\u001f25\u001f32\u001f40\u001f50\u001f63\u001f127\u001f220\u001fReserva Aquecedor Bomba Portão eletrônico Interfone Cerca elétrica Hidromassagem Banheira Piscina Jardim Quintal Depósito Sótão Porão Despensa Lavabo Closet Hall Copa Gourmet Churrasqueira Lavanderia Escritório Corredor Circulação Varanda Sacada Garagem Área externa\u001dÁrea de Serviço\u001dSala de Estar\u001dSala de Jantar\u001dSala de TV\u001dDormitório 1\u001dDormitório 2\u001dQuarto 1\u001dQuarto 2\u001dSuíte\u001dBanho Banheiro Social\u001dCozinha\u001dForno elétrico\u001dCooktop\u001dMicro-ondas\u001dLava-louças\u001dMáquina de lavar\u001dSecadora\u001dTorneira elétrica\u001dAr-condicionado\u001dAr condicionado Chuveiro elétrico — Iluminação — Tomadas — ";
function u(ta) { var ua = unescape(encodeURIComponent(ta)), va = [], wa; for (wa = 0; wa < ua.length; wa++) va.push(ua.charCodeAt(wa)); return va; }
function v(ta) { var ua = "", va; for (va = 0; va < ta.length; va++) ua += String.fromCharCode(ta[va]); return decodeURIComponent(escape(ua)); }
var w = null;
function x(ta) {
if (!w) { w = []; for (var ua = 0; ua < 256; ua++) { var va = ua; for (var wa = 0; wa < 8; wa++) va = va & 1 ? 0xedb88320 ^ (va >>> 1) : va >>> 1; w[ua] = va >>> 0; } }
var xa = 0xffffffff; for (var ya = 0; ya < ta.length; ya++) xa = w[(xa ^ ta[ya]) & 255] ^ (xa >>> 8);
return (xa ^ 0xffffffff) >>> 0;
}
function y(ta) {
var ua = u(t), va = ua.concat(ta), wa = [], xa = ua.length, ya = -1, za = 8, Aa = {};
function Ba(La) { return va[La] * 65536 + va[La + 1] * 256 + va[La + 2]; }
function Ca(La) { if (La + 2 < va.length) { var Ma = Ba(La); (Aa[Ma] = Aa[Ma] || []).push(La); } }
for (var Da = 0; Da < ua.length; Da++) Ca(Da);
while (xa < va.length) {
if (za === 8) { ya = wa.length; wa.push(0); za = 0; }
var Ea = 0, Fa = 0, Ga = xa + 2 < va.length ? Aa[Ba(xa)] : null;
if (Ga) for (var Ha = Ga.length - 1; Ha >= 0 && xa - Ga[Ha] <= 4095; Ha--) {
var Ia = Ga[Ha], Ja = 0; while (Ja < 18 && xa + Ja < va.length && va[Ia + Ja] === va[xa + Ja]) Ja++;
if (Ja > Ea) { Ea = Ja; Fa = xa - Ia; if (Ja === 18) break; }
}
if (Ea >= 3) { wa[ya] |= 1 << za; wa.push(Fa >> 4, ((Fa & 15) << 4) | (Ea - 3)); for (var Ka = 0; Ka < Ea; Ka++) Ca(xa + Ka); xa += Ea; }
else { wa.push(va[xa]); Ca(xa); xa++; }
za++;
}
return wa;
}
function z(ta, ua) {
var va = u(t), wa = va.slice(), xa = va.length + ua, ya = 0;
while (wa.length < xa) {
if (ya >= ta.length) return null;
var za = ta[ya++];
for (var Aa = 0; Aa < 8 && wa.length < xa; Aa++) {
if (za & (1 << Aa)) {
if (ya + 1 >= ta.length) return null;
var Ba = (ta[ya] << 4) | (ta[ya + 1] >> 4), Ca = (ta[ya + 1] & 15) + 3, Da = wa.length - Ba; ya += 2;
if (Ba < 1 || Da < 0 || wa.length + Ca > xa) return null;
for (var Ea = 0; Ea < Ca; Ea++) wa.push(wa[Da + Ea]);
} else { if (ya >= ta.length) return null; wa.push(ta[ya++]); }
}
}
return ya === ta.length ? wa.slice(va.length) : null;
}
var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function B(ta) { var ua = "", va = 0, wa = 0, xa; for (xa = 0; xa < ta.length; xa++) { va = ((va << 8) | ta[xa]) & 0xfffff; wa += 8; while (wa >= 5) { ua += A.charAt((va >>> (wa - 5)) & 31); wa -= 5; } } if (wa) ua += A.charAt((va << (5 - wa)) & 31); return ua; }
function C(ta) { var ua = [], va = 0, wa = 0, xa; for (xa = 0; xa < ta.length; xa++) { var ya = A.indexOf(ta.charAt(xa)); if (ya < 0) return null; va = ((va << 5) | ya) & 0xfffff; wa += 5; if (wa >= 8) { ua.push((va >>> (wa - 8)) & 255); wa -= 8; } } return ua; }
var D = "\u001f", E = "\u001e", F = "\u001d";
function G(ta) { return ta == null ? "" : f(Number(ta)); }
function H(ta) {
var ua = [], va = {}, wa = {}, xa = "", ya = "", za = 0, Aa = 0;
ta.circ.forEach(function (Ea) { if (!Ea) return; if (Ea.tensao != null) va[Ea.tensao] = (va[Ea.tensao] || 0) + 1; if (Ea.curva) wa[Ea.curva] = (wa[Ea.curva] || 0) + 1; c(Ea.ambs).forEach(function (Fa) { var Ga = i(Fa, 40); if (ua.indexOf(Ga) < 0) ua.push(Ga); }); });
Object.keys(va).forEach(function (Ea) { if (va[Ea] > za) { za = va[Ea]; xa = Ea; } });
Object.keys(wa).forEach(function (Ea) { if (wa[Ea] > Aa) { Aa = wa[Ea]; ya = Ea; } });
var Ba = ta.geral, Ca = ta.dps;
var Da = [[i(ta.q, 20), i(ta.rev, 8), i(ta.data, 10), G(ta.capFil), G(ta.filas), xa, ya, ta.parte ? ta.parte.k + "/" + ta.parte.n : ""].join(D),
Ba ? [G(Ba.In), G(Ba.polos), Ba.mod && Ba.mod !== Ba.polos ? G(Ba.mod) : "", G(Ba.mm)].join(",") : "",
Ca ? [G(Ca.n), G(Ca.kA), G(Ca.iimp), i(Ca.classe, 3).replace(/,/g, "")].join(",") : "",
c(ta.drs).map(function (Ea) { return [i(Ea.id, 8).replace(/[,;]/g, ""), G(Ea.In), G(Ea.polos), G(Ea.mA), c(Ea.c).join(".")].join(","); }).join(";"),
ua.join(F)];
ta.circ.forEach(function (Ea, Fa) {
if (!Ea) { Da.push(""); return; }
if (Ea.oculto) { Da.push("-" + (Ea.mod || 1)); return; }
var Ga = i(Ea.nome, 60); if (Ga === "Iluminação") Ga = "\u0001"; else if (Ga === "Tomadas") Ga = "\u0002";
var Ha = [Ea.id === String(Fa + 1) ? "" : i(Ea.id, 8), Ga, c(Ea.ambs).map(function (Ia) { return ua.indexOf(i(Ia, 40)); }).join("."), G(Ea.disj), Ea.polos > 1 ? G(Ea.polos) : "", G(Ea.secao), i(Ea.fases, 4),
G(Ea.tensao) === xa ? "" : G(Ea.tensao) || "-", i(Ea.curva, 2) === ya ? "" : i(Ea.curva, 2) || "-", Ea.mod && Ea.mod !== (Ea.polos || 1) ? G(Ea.mod) : "", G(Ea.mm)];
while (Ha.length > 4 && Ha[Ha.length - 1] === "") Ha.pop();
Da.push(Ha.join(D));
});
return Da.join(E);
}
function I(ta) {
var ua = u(H(ta)), va = x(ua);
return "1" + B([ua.length >> 8, ua.length & 255].concat(y(ua), [(va >>> 24) & 255, (va >>> 16) & 255, (va >>> 8) & 255, va & 255]));
}
var J = "O endereço está incompleto ou foi alterado. Aponte a câmera de novo para o QR inteiro.";
function K(ta) {
var ua = d(ta).replace(/\s+/g, "").toUpperCase();
function va(Da) { return { ok: false, motivo: Da }; }
if (!ua) return va("Este endereço não traz nenhum quadro. Aponte a câmera para o QR da prancha.");
if (ua.charAt(0) !== "1") return va(/^[2-9]/.test(ua) ? "Este QR foi feito por uma versão mais nova do programa. Atualize a página e tente de novo." : J);
var wa = C(ua.slice(1)); if (!wa || wa.length < 8) return va(J);
var xa = wa[0] * 256 + wa[1], ya = wa.length - 4, za = z(wa.slice(2, ya), xa);
if (!za) return va(J);
var Aa = x(za), Ba = ((wa[ya] << 24) | (wa[ya + 1] << 16) | (wa[ya + 2] << 8) | wa[ya + 3]) >>> 0;
if (Aa !== Ba) return va(J);
try { var Ca = M(v(za)); return Ca ? { ok: true, dados: Ca } : va(J); } catch (Da) { return va(J); }
}
function L(ta) { if (ta === "" || ta == null) return null; if (!/^\d{1,6}(\.\d{1,3})?$/.test(ta)) throw new Error("numero"); return Number(ta); }
function M(ta) {
var ua = ta.split(E); if (ua.length < 6) return null;
var va = ua[0].split(D); if (va.length < 8) return null;
var wa = L(va[3]), xa = L(va[4]); if (!(wa >= 1 && wa <= 72 && xa >= 1 && xa <= 16)) return null;
var ya = { q: va[0], rev: va[1], data: va[2], capFil: wa, filas: xa, geral: null, dps: null, drs: [], circ: [] }, za;
if (va[7]) { za = /^(\d{1,2})\/(\d{1,2})$/.exec(va[7]); if (!za) return null; ya.parte = { k: +za[1], n: +za[2] }; }
if (ua[1]) { za = ua[1].split(","); ya.geral = { In: L(za[0]), polos: Math.min(4, L(za[1]) || 1), mod: L(za[2]) || Math.min(4, L(za[1]) || 1), mm: L(za[3]) }; }
if (ua[2]) { za = ua[2].split(","); ya.dps = { n: Math.min(8, L(za[0]) || 0), kA: L(za[1]), iimp: L(za[2]), classe: za[3] || "II" }; }
var Aa = ua[4] ? ua[4].split(F) : [];
var Ba = ua.slice(5); if (Ba.length > 200) return null;
ya.circ = Ba.map(function (Ca, Da) {
if (Ca === "") return null;
if (Ca.charAt(0) === "-" && Ca.indexOf(D) < 0) return { oculto: true, id: String(Da + 1), mod: Math.min(12, L(Ca.slice(1)) || 1), ambs: [] };
var Ea = Ca.split(D), Fa = Math.min(4, L(Ea[4]) || 1);
return { id: Ea[0] || String(Da + 1), nome: Ea[1] === "\u0001" ? "Iluminação" : (Ea[1] === "\u0002" ? "Tomadas" : d(Ea[1])),
ambs: Ea[2] ? Ea[2].split(".").map(function (Ga) { return d(Aa[L(Ga)]); }) : [], disj: L(Ea[3]), polos: Fa, secao: L(Ea[5]), fases: d(Ea[6]),
tensao: Ea[7] === "-" ? null : L(Ea[7] || va[5]), curva: Ea[8] === "-" ? "" : (Ea[8] || va[6]), mod: Math.min(12, L(Ea[9]) || Fa), mm: L(Ea[10]) };
});
if (ua[3]) ya.drs = ua[3].split(";").map(function (Ca) { var Da = Ca.split(","); return { id: Da[0], In: L(Da[1]), polos: L(Da[2]) >= 4 ? 4 : 2, mA: L(Da[3]) || 30, c: Da[4] ? Da[4].split(".").map(function (Ea) { return L(Ea); }) : [] }; });
return ya;
}
function N(ta) {
var ua = { vista: "diagrama", codigo: "" };
d(ta).replace(/^#/, "").split("&").forEach(function (va) { var wa = va.indexOf("="), xa = va.slice(0, wa), ya = va.slice(wa + 1); if (wa < 0) return; try { ya = decodeURIComponent(ya); } catch (za) {} if (xa === "d") ua.codigo = ya; else if (xa === "v" && ya === "e") ua.vista = "etiquetas"; });
return ua;
}
function O(ta, ua) { return (ua || j) + (ta === "etiquetas" ? "#v=e&d=" : "#d="); }
function P(ta) { if (ta && ta.qrcode) return ta.qrcode; if (a.qrcode) return a.qrcode; if (typeof require === "function") { try { return require("./vendor/qrcode.min.js"); } catch (ua) {} } return null; }
function Q(ta, ua, va, wa) {
var xa = P(wa); if (!xa) return null;
try { var ya = xa(0, va || "M"); ya.addData(ta, "Byte"); ya.addData(ua, "Alphanumeric"); ya.make(); return { n: ya.getModuleCount(), escuro: function (za, Aa) { return ya.isDark(za, Aa); }, url: ta + ua, nivel: va || "M" }; } catch (za) { return null; }
}
function R(ta, ua) {
var va = JSON.parse(JSON.stringify(ta));
function wa(xa) { return xa && xa.length > ua ? xa.slice(0, ua - 1).replace(/[ ,]+$/, "") + "." : xa; }
va.circ.forEach(function (xa) { if (!xa || xa.oculto) return; xa.nome = wa(xa.nome); xa.ambs = c(xa.ambs).map(wa); if (xa.ambs.length > 3) xa.ambs = xa.ambs.slice(0, 2).concat(["+" + (xa.ambs.length - 2)]); });
return va;
}
function S(ta, ua, va) {
var wa = JSON.parse(JSON.stringify(ta)), xa = wa.circ.length, ya = Math.ceil(xa / va);
wa.circ = wa.circ.map(function (za, Aa) { return za && (Aa < (ua - 1) * ya || Aa >= ua * ya) ? { oculto: true, id: za.id, mod: za.mod || za.polos || 1, ambs: [] } : za; });
wa.parte = { k: ua, n: va };
return wa;
}
function T(ta, ua) {
ua = ua || {};
var va = ua.maxModulos || 105, wa = [], xa = [null, 24, 16, 11];
function ya(Ga) {
var Ha = I(Ga), Ia = Q(O("diagrama", ua.base), Ha, "M", ua), Ja = Q(O("etiquetas", ua.base), Ha, "M", ua);
return Ia && Ja && Ja.n <= va && Ia.n <= va ? { codigo: Ha, dados: Ga, diagrama: Ia, etiquetas: Ja, n: Math.max(Ia.n, Ja.n) } : null;
}
if (!P(ua)) return { ok: false, partes: [], avisos: ["O gerador de QR não carregou."] };
for (var za = 0; za < xa.length; za++) {
var Aa = ya(xa[za] ? R(ta, xa[za]) : ta);
if (Aa) { if (xa[za]) wa.push("QR: nomes e ambientes encurtados para " + xa[za] + " letras para o código caber."); return { ok: true, partes: [Aa], encurtado: xa[za] || 0, avisos: wa }; }
}
for (var Ba = 2; Ba <= 6; Ba++) {
var Ca = [], Da = true;
for (var Ea = 1; Ea <= Ba && Da; Ea++) { var Fa = ya(S(R(ta, 24), Ea, Ba)); if (Fa) Ca.push(Fa); else Da = false; }
if (Da) { wa.push("QR: o quadro não cabe num código só; saiu em " + Ba + " partes."); if (Ba > 2) wa.push("A prancha mostra só os QR das partes 1 e 2: para o quadro inteiro, imprima direto em \"Gerar documentos elétricos\"."); return { ok: true, partes: Ca, encurtado: 24, avisos: wa }; }
}
return { ok: false, partes: [], avisos: ["O quadro é grande demais para o QR: use a impressão direta do programa."] };
}
var U = { fino: [0.15, "#5b6672"], medio: [0.3, "#1b2531"], forte: [0.6, "#0f2740"], corte: [0.2, "#444", "1.4 1"], barra: [1.1, "#0f2740"], terra: [0.3, "#2e8b3e"], claro: [0.15, "#c9d1da"], dr: [0.3, "#b3261e"] };
var V = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,
667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,
556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
function W(ta) {
var ua = 0, va, wa; ta = d(ta); if (ta.normalize) ta = ta.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
for (va = 0; va < ta.length; va++) { wa = ta.charCodeAt(va); ua += wa >= 32 && wa <= 126 ? V[wa - 32] : (wa === 8212 ? 1000 : 600); }
return ua;
}
function X(ta, ua, va) { return W(ta) / 1000 * ua / 0.72 * (va ? 1.07 : 1); }
function Y(ta, ua, va, wa) {
var xa = [], ya = "";
d(ta).split(/\s+/).forEach(function (za) { if (!za) return; var Aa = ya ? ya + " " + za : za; if (ya && X(Aa, ua, wa) > va) { xa.push(ya); ya = za; } else ya = Aa; });
if (ya) xa.push(ya);
return xa;
}
function Z(ta, ua, va) { this.w = ta; this.h = ua; this.em = !!va; this.s = []; }
Z.prototype.pena = function (ta) { var ua = U[ta] || U.medio; return ' stroke="' + ua[1] + '" stroke-width="' + ua[0] + '"' + (ua[2] ? ' stroke-dasharray="' + ua[2] + '"' : ""); };
Z.prototype.linha = function (ta, ua, va, wa, xa) { this.s.push('<line x1="' + f(ta) + '" y1="' + f(ua) + '" x2="' + f(va) + '" y2="' + f(wa) + '"' + this.pena(xa) + "/>"); };
Z.prototype.ret = function (ta, ua, va, wa, xa, ya) { this.s.push('<rect x="' + f(ta) + '" y="' + f(ua) + '" width="' + f(va) + '" height="' + f(wa) + '" fill="none"' + this.pena(xa) + (ya || "") + "/>"); };
Z.prototype.fundo = function (ta, ua, va, wa, xa) { this.s.push('<rect x="' + f(ta) + '" y="' + f(ua) + '" width="' + f(va) + '" height="' + f(wa) + '" fill="' + (xa || "#fff") + '"/>'); };
Z.prototype.cheio = function (ta, ua) { this.s.push('<polygon points="' + ta.map(function (va) { return f(va[0]) + "," + f(va[1]); }).join(" ") + '" fill="' + (ua || "#000") + '"/>'); };
Z.prototype.arco = function (ta, ua, va, wa) { this.s.push('<path d="M' + f(ta) + " " + f(ua) + " Q" + f(ta + va / 2) + " " + f(ua - va * 0.62) + " " + f(ta + va) + " " + f(ua) + '" fill="none"' + this.pena(wa) + "/>"); };
Z.prototype.texto = function (ta, ua, va, wa, xa) {
xa = xa || {}; var ya = d(va); if (!ya) return;
var za = xa.al === "C" ? "middle" : (xa.al === "D" ? "end" : "start"), Aa = this.em ? wa : wa / 0.72, Ba = xa.max && W(ya) / 1000 * Aa * (xa.peso ? 1.07 : 1) > xa.max;
this.s.push('<text x="' + f(ta) + '" y="' + f(ua) + '" font-size="' + f(Aa) + '" text-anchor="' + za + '"' + (xa.peso ? ' font-weight="700"' : "") + ' fill="' + (xa.cor || "#111820") + '"' +
(xa.rot ? ' transform="rotate(' + f(xa.rot) + " " + f(ta) + " " + f(ua) + ')"' : "") + (Ba ? ' textLength="' + f(xa.max) + '" lengthAdjust="spacingAndGlyphs"' : "") + ">" + h(ya) + "</text>");
};
Z.prototype.fim = function (ta, ua) {
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + this.w + 'mm" height="' + this.h + 'mm" viewBox="0 0 ' + this.w + " " + this.h + '" font-family="Arial, Helvetica, sans-serif"' + (ua || "") + "><title>" + h(ta) + '</title><rect width="' + this.w + '" height="' + this.h + '" fill="#fff"/>' + this.s.join("") + "</svg>";
};
function _(ta) { return ta.nome || "Circuito"; }
function $(ta) { return c(ta.ambs).join(", "); }
function aa(ta) { return ta == null ? "?" : g(ta) + " A"; }
function ba(ta) { return ta === 4 ? "tetrapolar" : (ta === 3 ? "tripolar" : (ta === 2 ? "bipolar" : "monopolar")); }
function ca(ta) { return ta.parte ? "parte " + ta.parte.k + " de " + ta.parte.n : ""; }
function da(ta, ua) {
var va = [];
if (ta.geral) va.push("Disjuntor geral " + aa(ta.geral.In) + ", " + ba(ta.geral.polos));
va.push(ta.circ.filter(function (wa) { return wa; }).length + " circuitos");
if (c(ta.drs).length) va.push("DR 30 mA: " + ta.drs.length);
if (ta.dps) va.push("DPS classe " + ta.dps.classe + " (" + ta.dps.n + " un.)");
va.push(ua.modulos + " módulos (" + ua.filasQuadro + " x " + ua.capFil + "), " + ua.reserva + " de reserva");
return va;
}
function ea(ta, ua) {
ua = ua || {};
var va = ua.formato === "A5", wa = va ? 148 : 210, xa = va ? 210 : 297, ya = va ? 8 : 12, za = wa - 2 * ya;
var Aa = va ? [22, 9, 49, 14, 8, 13, 8, 9] : [34, 13, 65, 18, 11, 18, 11, 16];
var Ba = ["Unifilar", "Circ.", "O que atende / ambientes", "Disjuntor", "Curva", "Seção", "Fase", "DR"];
var Ca = va ? 2.0 : 2.5, Da = s(ta);
var Ea = Da.itens.filter(function (Wa) { return Wa.tipo === "disj" && ta.circ[Wa.i] && !ta.circ[Wa.i].oculto; });
var Fa = va ? 1.9 : 2.3, Ga = [];
l.forEach(function (Wa) { Ga.push(Y(Wa, Fa, za - 8)); });
var Ha = 9 + (Ga[0].length + Ga[1].length) * Fa * 1.5 + 4;
var Ia = ya + (va ? 30 : 38), Ja = 6, Ka = va ? 10 : 12, La = 8;
var Ma = xa - ya - La - Ha - 3 - Ia - Ja - Ka, Na = ya + (va ? 14 : 18), Oa = xa - ya - La - Na - Ja;
var Pa = va ? 6.4 : 7.4, Qa = va ? 9 : 11.5, Ra = Math.max(Pa, Math.min(Qa, Ma / Math.max(1, Ea.length)));
var Sa = Math.max(1, Math.floor(Ma / Ra + 1e-6)), Ta = Math.max(1, Math.floor(Oa / Ra + 1e-6));
var Ua = [Ea.slice(0, Sa)]; for (var Va = Sa; Va < Ea.length; Va += Ta) Ua.push(Ea.slice(Va, Va + Ta));
return Ua.map(function (Wa, Xa) {
var Ya = new Z(wa, xa), Za = ya, _a;
Ya.fundo(Za, ya, za, 1.6, "#0f2740");
Ya.texto(Za, ya + (va ? 6.5 : 8), "QUADRO DE DISTRIBUIÇÃO", va ? 2.3 : 3, { cor: "#5b6672" });
Ya.texto(Za, ya + (va ? 13 : 17), ta.q, va ? 5 : 7, { peso: 1, max: za * 0.5 });
Ya.texto(Za + za, ya + (va ? 6.5 : 8), "Revisão " + ta.rev, va ? 2.6 : 3.2, { al: "D", peso: 1 });
Ya.texto(Za + za, ya + (va ? 11 : 13.5), "Data " + ta.data, va ? 2.3 : 2.8, { al: "D" });
Ya.texto(Za + za, ya + (va ? 15 : 18.5), "folha " + (Xa + 1) + " de " + Ua.length + (ta.parte ? " · QR " + ca(ta) : ""), va ? 2 : 2.3, { al: "D", cor: "#5b6672" });
if (Xa === 0) {
var $a = da(ta, Da), ab = ya + (va ? 20 : 25);
Y($a.join("  ·  "), va ? 2.1 : 2.7, za).forEach(function (ob, pb) { Ya.texto(Za, ab + pb * (va ? 3.3 : 4.3), ob, va ? 2.1 : 2.7); });
_a = Ia;
} else _a = Na;
Ya.fundo(Za, _a, za, Ja, "#0f2740");
var bb = Za; Ba.forEach(function (ob, pb) { Ya.texto(bb + (pb === 2 ? 1.5 : Aa[pb] / 2), _a + 4, ob, Ca * 0.88, { al: pb === 2 ? "E" : "C", peso: 1, cor: "#ffffff", max: Aa[pb] - 1 }); bb += Aa[pb]; });
_a += Ja;
var cb = Za + (va ? 3 : 4.5), db = Za + Aa[0] * 0.5, eb = Za + Aa[0] * 0.66, fb = va ? 3.4 : 5;
var gb = _a;
if (Xa === 0) {
var hb = _a + Ka * 0.62;
Ya.linha(Za, hb, Za + 2, hb, "medio"); fa(Ya, Za + 2, hb, fb); Ya.linha(Za + 2 + fb, hb, Za + 2 + fb + 3, hb, "medio");
Ya.linha(cb, hb, cb, _a + Ka, "barra");
Ya.linha(Za + 2 + fb + 3, hb, Za + Aa[0] - 2, hb, "medio");
Ya.texto(Za + Aa[0] + 1.5, hb + 0.8, "ENTRADA" + (ta.geral ? "  ·  disjuntor geral " + aa(ta.geral.In) + " (" + ba(ta.geral.polos) + ")" : "  ·  sem disjuntor geral informado"), Ca, { peso: 1, max: za - Aa[0] - (ta.dps ? 50 : 3) });
if (ta.dps) {
var ib = Za + Aa[0] * 0.62;
Ya.linha(ib, hb, ib, hb + 1.2, "medio"); Ya.ret(ib - 2.2, hb + 1.2, 4.4, Ka * 0.28, "medio"); Ya.linha(ib, hb + 1.2 + Ka * 0.28, ib, _a + Ka - 0.6, "terra"); Ya.linha(ib - 1.6, _a + Ka - 0.6, ib + 1.6, _a + Ka - 0.6, "terra");
Ya.texto(Za + za - 1.5, hb + 0.8, "DPS classe " + ta.dps.classe + (ta.dps.kA != null ? " " + g(ta.dps.kA) + " kA" : (ta.dps.iimp != null ? " Iimp " + g(ta.dps.iimp) + " kA" : "")) + " (" + ta.dps.n + " un.)", Ca * 0.9, { al: "D" });
}
_a += Ka; Ya.linha(Za, _a, Za + za, _a, "claro"); gb = _a;
}
var jb = gb, kb = {};
Wa.forEach(function (ob, pb) {
var qb = ta.circ[ob.i], rb = _a + pb * Ra, sb = rb + Ra * 0.55;
if (pb % 2) Ya.fundo(Za + Aa[0], rb, za - Aa[0], Ra, "#f1f4f8");
Ya.linha(Za, rb + Ra, Za + za, rb + Ra, "claro");
var tb = Za + Aa[0];
Ya.texto(tb + Aa[1] / 2, sb + Ca * 0.45, qb.id, Ca * 1.35, { al: "C", peso: 1, max: Aa[1] - 1 }); tb += Aa[1];
var ub = $(qb);
Ya.texto(tb + 1.5, ub ? sb - Ca * 0.3 : sb + Ca * 0.45, _(qb), Ca * 1.08, { peso: 1, max: Aa[2] - 3 });
if (ub) Ya.texto(tb + 1.5, sb + Ca * 1.15, ub, Ca * 0.88, { cor: "#47525e", max: Aa[2] - 3 });
tb += Aa[2];
Ya.texto(tb + Aa[3] / 2, qb.tensao != null ? sb - Ca * 0.3 : sb + Ca * 0.45, aa(qb.disj), Ca * 1.2, { al: "C", peso: 1 });
if (qb.tensao != null) Ya.texto(tb + Aa[3] / 2, sb + Ca * 1.15, g(qb.tensao) + " V" + (qb.polos > 1 ? " · " + qb.polos + "P" : ""), Ca * 0.85, { al: "C", cor: "#47525e", max: Aa[3] - 1 });
tb += Aa[3];
Ya.texto(tb + Aa[4] / 2, sb + Ca * 0.45, qb.curva || "-", Ca, { al: "C" }); tb += Aa[4];
Ya.texto(tb + Aa[5] / 2, sb + Ca * 0.45, qb.secao != null ? g(qb.secao) + " mm²" : "-", Ca, { al: "C", max: Aa[5] - 1 }); tb += Aa[5];
Ya.texto(tb + Aa[6] / 2, sb + Ca * 0.45, qb.fases ? qb.fases.split("").join("+") : "-", Ca, { al: "C", max: Aa[6] - 0.6 }); tb += Aa[6];
Ya.texto(tb + Aa[7] / 2, sb + Ca * 0.45, ob.dr != null ? ta.drs[ob.dr].id : "-", Ca * 0.95, { al: "C", cor: ob.dr != null ? "#b3261e" : "#47525e", max: Aa[7] - 0.6 });
if (ob.dr != null) (kb[ob.dr] = kb[ob.dr] || []).push(sb);
var vb = ob.dr != null ? db : cb;
Ya.linha(vb, sb, eb, sb, "medio"); fa(Ya, eb, sb, fb); Ya.linha(eb + fb, sb, Za + Aa[0] - 1, sb, "medio");
jb = ob.dr != null ? Math.max(jb, kb[ob.dr][0]) : sb;
});
Object.keys(kb).forEach(function (ob) {
var pb = kb[ob], qb = ta.drs[ob], rb = pb[0], sb = va ? 3.6 : 5;
Ya.linha(cb, rb, db, rb, "medio");
var tb = (cb + db) / 2 - sb / 2; Ya.fundo(tb, rb - Ra * 0.26, sb, Ra * 0.52, "#ffffff"); Ya.ret(tb, rb - Ra * 0.26, sb, Ra * 0.52, "dr");
Ya.texto(tb + sb / 2, rb + Ca * 0.33, "DR", Ca * 0.72, { al: "C", cor: "#b3261e", peso: 1 });
Ya.texto(tb + sb / 2, rb - Ra * 0.26 - 0.5, aa(qb.In), Ca * 0.72, { al: "C", cor: "#b3261e" });
Ya.linha(db, pb[0], db, pb[pb.length - 1], "forte");
});
if (Wa.length) Ya.linha(cb, gb, cb, jb, "barra");
var lb = _a + Wa.length * Ra;
Ya.ret(Za, Xa === 0 ? Ia : Na, za, lb - (Xa === 0 ? Ia : Na), "medio");
if (Xa === 0) {
var mb = xa - ya - La - Ha;
Ya.fundo(Za, mb, za, Ha, "#fff6d6"); Ya.ret(Za, mb, za, Ha, "forte"); Ya.fundo(Za, mb, za, 6.4, "#f4b400");
Ya.texto(Za + za / 2, mb + 4.6, "ADVERTÊNCIA", va ? 2.8 : 3.4, { al: "C", peso: 1 });
var nb = mb + 6.4 + Fa * 1.7;
Ga.forEach(function (ob) { ob.forEach(function (pb) { Ya.texto(Za + 4, nb, pb, Fa, { max: za - 8 }); nb += Fa * 1.5; }); nb += 1.6; });
}
Ya.texto(Za, xa - ya - 2, m + " (advertência) e 6.1.5.4 (identificação dos circuitos). Manter esta folha no quadro.", va ? 1.8 : 2.1, { cor: "#5b6672", max: za });
return Ya.fim("Diagrama do painel " + ta.q + " " + ta.rev, ' data-painel="folha"');
});
}
function fa(ta, ua, va, wa) {
if (ta.arco) { ta.arco(ua, va, wa, "medio"); return; }
ta.linha(ua, va, ua + wa * 0.5, va - wa * 0.34, "medio"); ta.linha(ua + wa * 0.5, va - wa * 0.34, ua + wa, va, "medio");
}
var ga = 24;
function ha(ta, ua) {
if (ua.tipo === "geral") return { n: "GERAL", a: "Desliga o quadro", b: "", r: ta.geral ? aa(ta.geral.In) : "" };
if (ua.tipo === "dps") return { n: "DPS", a: "Proteção contra surtos", b: "", r: "" };
if (ua.tipo === "dr") { var va = ta.drs[ua.j], wa = c(va.c).map(function (ya) { return ta.circ[ya] ? ta.circ[ya].id : ""; }); return { n: va.id, a: wa.length > 1 ? "Protege os circuitos " + wa.join(" ") : "Protege o circuito " + wa.join(""), b: "", r: aa(va.In) + " 30 mA" }; }
if (ua.tipo === "disj") { var xa = ta.circ[ua.i]; return { n: xa.id, a: _(xa), b: $(xa), ambs: c(xa.ambs), r: aa(xa.disj) }; }
return { n: "", a: "RESERVA", b: "", r: "" };
}
function ia(ta, ua, va, wa, xa, ya, za) {
var Aa = ha(ya, za), Ba = wa - 1.4, Ca = ua + wa / 2;
ta.fundo(ua, va, wa, xa, za.tipo === "reserva" ? "#f4f4f4" : "#ffffff");
if (za.tipo !== "reserva") ta.fundo(ua, va, wa, 6.6, za.tipo === "dr" ? "#f6dcda" : (za.tipo === "disj" ? "#e7edf5" : "#ffe9a8"));
if (Aa.n) ta.texto(Ca, va + 5.1, Aa.n, 3.9, { al: "C", peso: 1, max: Ba });
var Da = Y(Aa.a, 1.9, Ba, true).slice(0, 3), Ea = va + (Aa.n ? 9.6 : xa / 2);
Da.forEach(function (Ja) { ta.texto(Ca, Ea, Ja, 1.9, { al: "C", peso: 1, max: Ba }); Ea += 2.55; });
if (Aa.b) {
var Fa = Math.max(0, Math.floor((va + xa - 4.6 - Ea) / 2.15) + 1), Ga = Y(Aa.b, 1.6, Ba), Ha = c(Aa.ambs).length;
for (var Ia = Ha - 1; Ia >= 1 && Ga.length > Fa; Ia--) Ga = Y(Aa.ambs.slice(0, Ia).join(", ") + " e mais " + (Ha - Ia), 1.6, Ba);
Ga.slice(0, Fa).forEach(function (Ja) { ta.texto(Ca, Ea + 0.2, Ja, 1.6, { al: "C", cor: "#47525e", max: Ba }); Ea += 2.15; });
}
if (Aa.r) ta.texto(Ca, va + xa - 1.3, Aa.r, 2.1, { al: "C", max: Ba });
}
function ja(ta, ua) {
ua = ua || {};
var va = 297, wa = 210, xa = 10, ya = va - 2 * xa, za = s(ta), Aa = [], Ba = null, Ca = 0;
function Da() {
Ba = new Z(va, wa); Aa.push(Ba);
Ba.texto(xa, xa + 4, "ETIQUETAS DOS DISJUNTORES - " + ta.q + " - revisão " + ta.rev + " - " + ta.data + (ta.parte ? " - " + ca(ta) : ""), 3.6, { peso: 1, max: ya * 0.62 });
Ba.texto(xa + ya, xa + 4, "IMPRIMIR EM 100 %, SEM AJUSTAR À PÁGINA", 3.4, { al: "D", peso: 1, cor: "#b3261e" });
var La = xa + 12; Ba.linha(xa, La, xa + 100, La, "medio");
for (var Ma = 0; Ma <= 100; Ma += 5) Ba.linha(xa + Ma, La, xa + Ma, La - (Ma % 10 ? 1.4 : 2.8), "medio");
Ba.texto(xa, La + 3.4, "0", 2.1, { al: "C" }); Ba.texto(xa + 50, La + 3.4, "50", 2.1, { al: "C" }); Ba.texto(xa + 100, La + 3.4, "100 mm", 2.1, { al: "C" });
Ba.texto(xa + 112, La, "Confira com uma régua: este traço tem de medir 100 mm. Recorte na linha tracejada.", 2.4, { max: ya - 112 });
Ca = xa + 21;
}
function Ea(La) { if (Ca + La > wa - xa) Da(); }
Da();
var Fa = [], Ga; for (Ga = 0; Ga < za.filas; Ga++) Fa.push([]);
za.itens.forEach(function (La) { Fa[La.fileira].push(La); });
function Ha(La) { return !(La.tipo === "disj" && ta.circ[La.i] && ta.circ[La.i].oculto); }
function Ia(La) { return La.tipo === "reserva" ? k : La.mm; }
Ea(6 + ga + 4); Ba.texto(xa, Ca + 3, "1. Tira por fileira (mesma ordem do quadro, da esquerda para a direita)", 2.8, { peso: 1 }); Ca += 6;
Fa.forEach(function (La, Ma) {
if (!La.length) return;
var Na = [[]], Oa = 0;
La.forEach(function (Pa) { if (Oa + Ia(Pa) > ya + 0.01 && Na[Na.length - 1].length) { Na.push([]); Oa = 0; } Na[Na.length - 1].push(Pa); Oa += Ia(Pa); });
Na.forEach(function (Pa, Qa) {
Ea(4 + ga + 4);
var Ra = Ma >= za.filasQuadro;
Ba.texto(xa, Ca + 2.6, "Fileira " + (Ma + 1) + (Na.length > 1 ? " (pedaço " + (Qa + 1) + ")" : "") + (Ra ? " - NÃO CABE no quadro do modelo" : ""), 2.2, { cor: Ra ? "#b3261e" : "#47525e" });
Ca += 4;
var Sa = xa;
Pa.forEach(function (Ta) {
if (Ha(Ta)) ia(Ba, Sa, Ca, Ia(Ta), ga, ta, Ta);
Ba.ret(Sa, Ca, Ia(Ta), ga, "corte", ' data-etq="tira" data-tipo="' + Ta.tipo + '"' + (Ta.tipo === "disj" ? ' data-circ="' + h(ta.circ[Ta.i].id) + '"' : "") + ' data-fileira="' + (Ma + 1) + '"');
Sa += Ia(Ta);
});
Ca += ga + 3;
});
});
var Ja = za.itens.filter(function (La) { return La.tipo !== "reserva" && Ha(La); });
Ea(8 + ga); Ca += 3; Ba.texto(xa, Ca + 3, "2. Etiquetas avulsas (mesma largura de cada disjuntor)", 2.8, { peso: 1 }); Ca += 6;
var Ka = xa;
Ja.forEach(function (La) {
if (Ka + Ia(La) > xa + ya + 0.01) { Ka = xa; Ca += ga + 3; }
if (Ca + ga > wa - xa) { Da(); Ka = xa; }
ia(Ba, Ka, Ca, Ia(La), ga, ta, La);
Ba.ret(Ka, Ca, Ia(La), ga, "corte", ' data-etq="avulsa" data-tipo="' + La.tipo + '"' + (La.tipo === "disj" ? ' data-circ="' + h(ta.circ[La.i].id) + '"' : ""));
Ka += Ia(La) + 2.5;
});
return Aa.map(function (La, Ma) { La.texto(xa + ya, wa - xa + 4, "folha " + (Ma + 1) + " de " + Aa.length, 2, { al: "D", cor: "#5b6672" }); return La.fim("Etiquetas dos disjuntores " + ta.q + " " + ta.rev, ' data-painel="etiquetas"'); });
}
function ka(ta) {
var ua = ta === "etiquetas" ? "A4 landscape" : (ta === "A5" ? "A5 portrait" : "A4 portrait");
return "@page{size:" + ua + ";margin:0}@media print{html,body{margin:0;padding:0;background:#fff}.nao-imprime{display:none!important}.folha{margin:0!important;box-shadow:none!important;page-break-after:always;break-after:page}.folha:last-child{page-break-after:auto;break-after:auto}}";
}
function la(ta, ua) {
ua = ua || {};
return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + h(ua.titulo || "Painel do quadro") + "</title><style>" + ka(ua.formato) +
"body{margin:0;background:#dfe4ea;font-family:Arial,sans-serif}.folha{margin:10px auto;width:max-content;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.2)}.folha svg{display:block}.barra{position:sticky;top:0;background:#0f2740;color:#fff;padding:10px 14px;display:flex;gap:12px;align-items:center}.barra button{font-size:15px;font-weight:700;padding:8px 18px;border:0;border-radius:6px;cursor:pointer}</style></head><body>" +
"<div class=\"barra nao-imprime\"><button onclick=\"window.print()\">Imprimir</button><span>" + h(ua.dica || "Imprima em 100 % (tamanho real), sem ajustar à página.") + "</span></div>" +
ta.map(function (va) { return "<div class=\"folha\">" + va + "</div>"; }).join("") + "</body></html>";
}
var ma = 120, na = 90;
function oa(ta) { return _(ta).replace(/^Iluminação\b/, "Luz").replace(/^Tomadas\b/, "Tomadas").replace(/^Ar-condicionado\b/, "Ar cond.").replace(/^Máquina de lavar roupas\b/, "Lava-roupas").replace(/ elétric[oa]\b/, ""); }
function pa(ta, ua, va, wa, xa, ya) {
ya = ya || {};
var za = ya.cam || { fino: "fino", medio: "medio", forte: "forte", texto: "medio" };
var Aa = xa && xa.partes && xa.partes[0] || null, Ba = xa && xa.partes || [];
function Ca(fb, gb, hb, ib, jb) { jb = jb || {}; jb.attr = ' data-cam="' + za.texto + '"'; ta.texto(fb, gb, hb, ib, jb); }
function Da(fb, gb, hb, ib, jb) { ta.linha(fb, gb, hb, ib, za[jb || "medio"], ' data-cam="' + za[jb || "medio"] + '"'); }
function Ea(fb, gb, hb, ib, jb) { ta.ret(fb, gb, hb, ib, za[jb || "medio"], ' data-cam="' + za[jb || "medio"] + '"'); }
var Fa = ya.larg || X;
function Ga(fb, gb, hb) { fb = d(fb); if (Fa(fb, gb) <= hb) return fb; while (fb.length && Fa(fb + ".", gb) > hb) fb = fb.slice(0, -1); return fb ? fb.replace(/[ ,]+$/, "") + "." : ""; }
var Ha = s(wa);
Ca(ua, va + 3.2, Ga("PAINEL DO QUADRO " + wa.q + " - PORTA ABERTA", 2.8, ma - 26), 2.8, { peso: 0.2 });
Ca(ua + ma, va + 3.2, wa.rev + " - " + wa.data, 2, { al: "D" });
var Ia = Aa ? Aa.n : 0, Ja = Aa ? Math.max(0.5, Math.min(0.55, 54 / (Ia + 8))) : 0, Ka = Aa ? (Ia + 8) * Ja : 0;
var La = va + na - Ka - 4.6, Ma = (Aa ? La - va - 6.6 : na - 7) , Na = va + 5.4;
var Oa = 46, Pa = ua, Qa = Math.max(18, Ma);
Ea(Pa, Na, Oa, Qa, "forte"); ta.fundo(Pa + 1.4, Na + 1.4, Oa - 2.8, Qa - 2.8, "#ffffff"); Ea(Pa + 1.4, Na + 1.4, Oa - 2.8, Qa - 2.8, "fino");
var Ra = Ha.itens.filter(function (fb) { return fb.tipo === "disj" && wa.circ[fb.i] && !wa.circ[fb.i].oculto; });
var Sa = 2.4, Ta = Math.max(1, Math.floor((Qa - 6.8) / Sa)), Ua = Math.max(1, Math.ceil(Ra.length / Ta)), Va = (Oa - 5) / Ua;
Ca(Pa + Oa / 2, Na + 4.4, Ga("DIAGRAMA " + wa.q + (wa.geral ? " - GERAL " + aa(wa.geral.In) : ""), 2, Oa - 4), 2, { al: "C", peso: 0.2 });
if (Ua > 4) Ca(Pa + Oa / 2, Na + Qa / 2 + 1, Ga(Ra.length + " circuitos: ver o QR", 2.2, Oa - 4), 2.2, { al: "C" });
else Ra.forEach(function (fb, gb) {
var hb = wa.circ[fb.i], ib = Math.floor(gb / Ta), jb = Pa + 2.6 + ib * Va, kb = Na + 7.4 + (gb % Ta) * Sa, lb = Ua < 4;
if (lb) { Da(jb, kb - 2.1, jb, kb + 0.4, "forte"); Da(jb, kb - 0.8, jb + 1.6, kb - 0.8, "fino"); }
Ca(jb + (lb ? 2.2 : 0), kb, Ga(hb.id + " " + aa(hb.disj).replace(" ", "") + (Ua === 1 ? " " + (Fa(_(hb), 2) > Va - 14 ? oa(hb) : _(hb)) + ($(hb) ? " - " + $(hb) : "") : (Ua === 2 ? " " + oa(hb) : "")), 2, Va - (lb ? 2.6 : 0.4)), 2);
});
Da(ua + Oa + 0.8, Na + Qa * 0.18, ua + Oa + 0.8, Na + Qa * 0.32, "forte"); Da(ua + Oa + 0.8, Na + Qa * 0.68, ua + Oa + 0.8, Na + Qa * 0.82, "forte");
var Wa = ua + Oa + 2, Xa = ma - Oa - 2, Ya = Qa, Za = Ha.filas, _a = Math.min(5.6, (Xa - 4) / Ha.capFil), $a = Math.min(13, (Ya - 2.4) / Za);
Ea(Wa, Na, Xa, Ya, "forte"); Ea(Wa + 1, Na + 1, Xa - 2, Ya - 2, "fino");
var ab = Wa + (Xa - _a * Ha.capFil) / 2, bb = Na + 1.2 + Math.max(0, (Ya - 2.4 - $a * Za) / 2);
Ha.itens.forEach(function (fb, gb) {
var hb = $a < 6.2, ib = ab + fb.coluna * _a, jb = bb + fb.fileira * $a, kb = fb.mod * _a, lb = hb ? $a - 0.6 : $a - 3.4;
if (fb.tipo === "reserva") { Ea(ib + 0.15, jb + 0.3, kb - 0.3, lb, "fino"); return; }
ta.fundo(ib + 0.15, jb + 0.3, kb - 0.3, lb, fb.tipo === "dr" ? "#f3d0d0" : "#eeeeee"); Ea(ib + 0.15, jb + 0.3, kb - 0.3, lb, "medio");
if (!hb) ta.fundo(ib + kb * 0.28, jb + 0.3 + lb * 0.38, kb * 0.44, lb * 0.28, "#1b2531");
if (hb) {
var mb = fb.tipo === "disj" ? wa.circ[fb.i].id : (fb.tipo === "dr" ? "DR" : (fb.tipo === "geral" ? "G" : ""));
if (mb && lb >= 2.2 && Fa(mb, 2) <= kb - 0.2) Ca(ib + kb / 2, jb + 0.3 + lb / 2 + 0.75, mb, 2, { al: "C" });
return;
}
if (fb.tipo === "dps") {
var nb = Ha.itens[gb - 1]; if (nb && nb.tipo === "dps" && nb.fileira === fb.fileira) return;
var ob = 1; while (Ha.itens[gb + ob] && Ha.itens[gb + ob].tipo === "dps" && Ha.itens[gb + ob].fileira === fb.fileira) ob++;
Ca(ib + ob * kb / 2, jb + lb + 2.6, "DPS", 2, { al: "C" }); return;
}
var pb = fb.tipo === "disj" ? wa.circ[fb.i].id : (fb.tipo === "dr" ? (Fa(wa.drs[fb.j].id, 2) <= kb - 0.1 ? wa.drs[fb.j].id : "DR") : "G");
if (Fa(pb, 2) <= kb - 0.1) Ca(ib + kb / 2, jb + lb + 2.6, pb, 2, { al: "C" });
else Ca(ib + kb / 2 + 0.75, jb + lb + 2.9, Ga(pb, 2, Math.max(3, $a - lb)), 2, { al: "C" });
});
if (!Aa) { Ca(ua + ma / 2, va + na - 2, "QR não gerado: " + (xa && xa.avisos && xa.avisos[0] || ""), 2, { al: "C" }); return { w: ma, h: na }; }
var cb = Ba.length === 1 ? [[Aa.diagrama, "DIAGRAMA DO PAINEL"], [Aa.etiquetas, "ETIQUETAS DOS DISJUNTORES"]] : Ba.slice(0, 2).map(function (fb, gb) { return [fb.diagrama, "PAINEL - PARTE " + (gb + 1) + " DE " + Ba.length]; });
cb.forEach(function (fb, gb) {
var hb = gb === 0 ? ua + 2 : ua + ma - Ka - 2;
qa(ta, hb, La, Ja, fb[0]);
Ca(hb + Ka / 2, La + Ka + 2.6, fb[1], 2.1, { al: "C", peso: 0.2 });
});
var db = ma - 2 * Ka - 8;
if (db >= 16) { var eb = La + Ka / 2 - 5; ["Aponte a", "câmera do", "celular para", "o QR e toque", "em Imprimir."].forEach(function (fb, gb) { Ca(ua + ma / 2, eb + gb * 3, Ga(fb, 2, db), 2, { al: "C" }); }); }
return { w: ma, h: na, modulo: Ja, qr: Ka };
}
function qa(ta, ua, va, wa, xa) {
var ya = (xa.n + 8) * wa; ta.fundo(ua, va, ya, ya, "#ffffff");
for (var za = 0; za < xa.n; za++) {
var Aa = 0;
while (Aa < xa.n) {
if (!xa.escuro(za, Aa)) { Aa++; continue; }
var Ba = Aa; while (Ba + 1 < xa.n && xa.escuro(za, Ba + 1)) Ba++;
var Ca = ua + (4 + Aa) * wa, Da = va + (4 + za) * wa, Ea = (Ba - Aa + 1) * wa;
ta.cheio([[Ca, Da], [Ca + Ea, Da], [Ca + Ea, Da + wa], [Ca, Da + wa]], "#000000", ' data-qr="1"');
Aa = Ba + 1;
}
}
}
function ra(ta, ua, va) {
if (!ta || !ta._A) return null;
var wa; try { wa = p(ta._A, { estado: ta._estado, avaliarFam: ua && ua.avaliarFam, rev: ua && ua.revisao, data: ua && ua.data }); } catch (za) { wa = { ok: false, motivo: za && za.message ? za.message : String(za) }; }
if (!wa.ok) { if (va) va.push("Painel do quadro: " + wa.motivo); return null; }
var xa = T(wa.dados, {}), ya = b("AcoPranchas", "./acopranchas.js");
if (va) c(xa.avisos).forEach(function (za) { va.push(za); });
return { nome: "Painel do quadro (diagrama e etiquetas por QR)", w: ma, des: function (za, Aa, Ba) { pa(za, Aa, Ba, wa.dados, xa, { larg: ya && ya.largTexto, cam: { fino: "REF-DET-F", medio: "REF-DET", forte: "REF-DET", texto: "ELE-TEXTO" } }); return na; } };
}
var sa = { VERSAO: 1, BASE: j, PASSO: k, ADVERTENCIA: l, FONTE_ADVERTENCIA: m, deAnalise: p, capacidade: n, layout: s,
codificar: I, decodificar: K, lerHash: N, prefixo: O, matriz: Q, prepararQR: T, svgFolha: ea, svgEtiquetas: ja,
htmlImpressao: la, cssImpressao: ka, blocoPainel: pa, blocoDaPrancha: ra, Svg: Z, esc: h, _montarTexto: H, _crc32: x, _para32: B, _de32: C, _comprimir: y, _utf8: u };
a.ElePainel = sa;
if (typeof module !== "undefined" && module.exports) module.exports = sa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
