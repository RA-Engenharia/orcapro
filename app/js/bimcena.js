/*RA:c8693a35804a107a77434e2d4cbd1c7c:d3efa3c8148d77159fe6f2c50f5c3055*/
(function (a) {
"use strict";
var b = 1;
var c = { cameras: 24, objetos: 300, fogos: 12, materiais: 200, nome: 60, desfazer: 60, plantios: 24 };
var d = 400;
function e(sa, ta) { var ua = typeof sa === "string" && sa.trim() === "" ? NaN : Number(sa); return isFinite(ua) ? ua : ta; }
function f(sa, ta, ua, va) { var wa = e(sa, va); return wa < ta ? ta : (wa > ua ? ua : wa); }
function g(sa, ta) { return String(sa == null ? "" : sa).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, ta || 80); }
function h(sa) { return Array.isArray(sa) ? sa : []; }
function i(sa) { return JSON.parse(JSON.stringify(sa)); }
function j(sa) { return sa && typeof sa === "object" && !Array.isArray(sa) ? sa : {}; }
function k(sa) { var ta = String(sa || "").split(":"); if (ta.length < 2) return null; var ua = +ta[0], va = +ta[1]; return isFinite(ua) && isFinite(va) && ua >= 0 && ua < 24 && va >= 0 && va < 60 ? ua * 60 + va : null; }
function l(sa) { var ta = Math.round(e(sa, 0)); ta = ((ta % 1440) + 1440) % 1440; var ua = Math.floor(ta / 60), va = ta % 60; return ("0" + ua).slice(-2) + ":" + ("0" + va).slice(-2); }
function m(sa) { var ta = k(sa); return ta == null ? "" : l(ta); }
function n(sa) {
var ta = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(sa || "")); if (!ta) return "";
var ua = +ta[1], va = +ta[2], wa = +ta[3], xa = new Date(Date.UTC(ua, va - 1, wa));
return xa.getUTCFullYear() === ua && xa.getUTCMonth() === va - 1 && xa.getUTCDate() === wa ? String(sa) : "";
}
var o = {
verao: { nome: "Verão", mmdd: "01-15" }, outono: { nome: "Outono", mmdd: "04-20" },
inverno: { nome: "Inverno", mmdd: "07-15" }, primavera: { nome: "Primavera", mmdd: "10-15" }
};
function p(sa) {
var ta = n(sa); if (!ta) return "";
var ua = +ta.slice(5, 7), va = +ta.slice(8, 10), wa = ua * 100 + va;
if (wa >= 1221 || wa <= 320) return "verao";
if (wa <= 620) return "outono";
if (wa <= 922) return "inverno";
return "primavera";
}
function q(sa, ta) { var ua = o[sa]; return ua ? (ta || new Date().getFullYear()) + "-" + ua.mmdd : ""; }
var r = [[485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112], [156, 73.14, 45036.886], [136, 171.52, 22518.443],
[77, 222.54, 65928.934], [74, 296.72, 3034.906], [70, 243.58, 9037.513], [58, 119.81, 33718.147], [52, 297.17, 150.678], [50, 21.02, 2281.226],
[45, 247.54, 29929.562], [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328], [17, 288.79, 4562.452], [16, 198.04, 62894.029],
[14, 199.76, 31436.921], [12, 95.39, 14577.848], [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074]];
var s = { mar: [2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057], jun: [2451716.56767, 365241.62603, 0.00325, 0.00888, -0.00030],
set: [2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078], dez: [2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032] };
function t(sa, ta) {
var ua = s[ta], va = (sa - 2000) / 1000, wa = ua[0] + ua[1] * va + ua[2] * va * va + ua[3] * va * va * va + ua[4] * va * va * va * va;
var xa = (wa - 2451545.0) / 36525, ya = Math.PI / 180, za = (35999.373 * xa - 2.47) * ya, Aa = 1 + 0.0334 * Math.cos(za) + 0.0007 * Math.cos(2 * za), Ba = 0;
r.forEach(function (Da) { Ba += Da[0] * Math.cos((Da[1] + Da[2] * xa) * ya); });
var Ca = wa + 0.00001 * Ba / Aa;
return Math.round((Ca - 2440587.5) * 86400000 - 69000);
}
function u(sa, ta) {
var ua = e(ta, -3), va = Math.round(e(sa, new Date().getFullYear()));
var wa = [["equinocioMar", "Equinócio de março (outono)", "mar"], ["solsticioJun", "Solstício de junho (inverno)", "jun"], ["equinocioSet", "Equinócio de setembro (primavera)", "set"], ["solsticioDez", "Solstício de dezembro (verão)", "dez"]];
return wa.map(function (xa) {
var ya = t(va, xa[2]), za = new Date(ya + ua * 3600000);
var Aa = za.getUTCFullYear() + "-" + ("0" + (za.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + za.getUTCDate()).slice(-2);
return { id: xa[0], nome: xa[1], data: Aa, hora: l(za.getUTCHours() * 60 + za.getUTCMinutes()), ms: ya };
});
}
function v(sa, ta) {
var ua = Math.max(1, Math.round(e(ta, 10))), va = [], wa = null, xa = null, ya = null, za = null;
for (var Aa = 0; Aa <= 1440; Aa += 1) {
var Ba = l(Math.min(Aa, 1439)), Ca = sa(Ba); if (!Ca) continue;
var Da = Ca.elevacao > 0;
if (wa && !wa.acima && Da && !xa) xa = { hora: Ba, azimute: Ca.azimute };
if (wa && wa.acima && !Da) ya = { hora: wa.hora, azimute: wa.azimute };
if (Da && (!za || Ca.elevacao > za.elevacao)) za = { hora: Ba, elevacao: Ca.elevacao, azimute: Ca.azimute };
if (Da && (Aa % ua === 0 || (wa && !wa.acima))) va.push({ hora: Ba, min: Aa, elevacao: Ca.elevacao, azimute: Ca.azimute, direcao: Ca.direcao });
wa = { acima: Da, hora: Ba, azimute: Ca.azimute };
}
if (!za) return { pontos: [], semSol: true };
return { nascer: xa ? xa.hora : null, por: ya ? ya.hora : null, azNascer: xa ? xa.azimute : null, azPor: ya ? ya.azimute : null,
horaMax: za.hora, elevMax: za.elevacao, azMax: za.azimute, duracaoMin: xa && ya ? k(ya.hora) - k(xa.hora) : null, pontos: va };
}
function w(sa) { var ta = sa || new Date(); return ta.getFullYear() + "-" + ("0" + (ta.getMonth() + 1)).slice(-2) + "-" + ("0" + ta.getDate()).slice(-2); }
function x(sa, ta) {
var ua = (sa && sa.ambiente) || {}, va = (ta || new Date()).getFullYear();
var wa = ua.estacao && ua.estacao !== "auto" && o[ua.estacao] ? q(ua.estacao, va) : (n(ua.data) || w(ta));
return { data: wa, estacao: p(wa), hora: m(ua.hora), nuvens: e(ua.nuvens, 0.15) };
}
function y(sa, ta) {
if (Array.isArray(sa) && sa.length >= 3) {
return "#" + [0, 1, 2].map(function (va) { return ("0" + Math.round(f(sa[va], 0, 1, 0) * 255).toString(16)).slice(-2); }).join("");
}
var ua = /^#?([0-9a-f]{6})$/i.exec(String(sa == null ? "" : sa).trim());
return ua ? "#" + ua[1].toLowerCase() : (ta === undefined ? "" : ta);
}
function z(sa) { var ta = y(sa, ""); return ta ? [1, 3, 5].map(function (ua) { return parseInt(ta.slice(ua, ua + 2), 16) / 255; }) : null; }
function A(sa) { return sa <= 0.04045 ? sa / 12.92 : Math.pow((sa + 0.055) / 1.055, 2.4); }
var B = {
rugosidade: [0, 1], metal: [0, 1], verniz: [0, 1], relevo: [0, 2], escala: [0.25, 4]
};
function C(sa) {
var ta = j(sa), ua = {}, va = y(ta.cor, "");
if (va) ua.cor = va;
Object.keys(B).forEach(function (wa) {
if (ta[wa] === undefined || ta[wa] === null || ta[wa] === "") return;
var xa = e(ta[wa], NaN); if (isNaN(xa)) return;
ua[wa] = f(xa, B[wa][0], B[wa][1], B[wa][0]);
});
return ua;
}
function D(sa) { return /^[a-z0-9][a-z0-9_\-]{0,63}$/i.test(String(sa || "")); }
function E(sa, ta) { return Array.isArray(sa) && sa.length >= 3 && [0, 1, 2].every(function (ua) { return isFinite(+sa[ua]); }) ? [+sa[0], +sa[1], +sa[2]] : ta; }
function F(sa) {
var ta = j(sa), ua = E(ta.pos, null); if (!ua) return null;
var va = { pos: ua, alvo: E(ta.alvo, null), fov: f(ta.fov, 10, 120, 50) };
if (!va.alvo) { var wa = Array.isArray(ta.quat) && ta.quat.length === 4 && ta.quat.every(function (xa) { return isFinite(+xa); }) ? ta.quat.map(Number) : null; if (!wa) return null; va.quat = wa; delete va.alvo; }
if (ta.near != null) va.near = f(ta.near, 0.01, 2, 0.1);
return va;
}
function G(sa, ta, ua) { return [sa[0] + ua * ta[0], sa[1] + ua * ta[1], sa[2] + ua * ta[2]]; }
function H(sa, ta) {
var ua = E(ta, [0, 0, 0]), va = i(sa); va.pos = G(sa.pos, ua, 1); if (sa.alvo) va.alvo = G(sa.alvo, ua, 1); return va;
}
function I(sa, ta) {
var ua = E(ta, [0, 0, 0]), va = i(sa); va.pos = G(sa.pos, ua, -1); if (sa.alvo) va.alvo = G(sa.alvo, ua, -1); return va;
}
var J = 0;
function K(sa) { J++; return sa + "-" + Date.now().toString(36) + J.toString(36) + Math.floor(Math.random() * 1296).toString(36); }
function L(sa) {
var ta = j(sa), ua = F(ta.camera); if (!ua) return null;
var va = { id: g(ta.id, 40) || K("cam"), nome: g(ta.nome, c.nome) || "Câmera", camera: ua };
var wa = m(ta.hora); if (wa) va.hora = wa;
var xa = typeof ta.miniatura === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(ta.miniatura) && ta.miniatura.length <= 24000 ? ta.miniatura : "";
if (xa) va.miniatura = xa;
return va;
}
var M = {
raios: { on: false, forca: 0.5 }, vento: { on: true, forca: 0.5, dir: 53.13 },
agua: { on: false, forca: 0.5 }, fogo: { on: true, forca: 0.8 }
};
function N(sa, ta) {
var ua = ta || M, va = j(sa);
function wa(za) { return j(va[za]); }
function xa(za, Aa) { return za === undefined || za === null ? Aa : (za === "false" || za === "0" ? false : !!za); }
var ya = f(wa("vento").dir, -1e6, 1e6, ua.vento.dir); ya = ((ya % 360) + 360) % 360;
return {
raios: { on: xa(wa("raios").on, ua.raios.on), forca: f(wa("raios").forca, 0, 1, ua.raios.forca) },
vento: { on: xa(wa("vento").on, ua.vento.on), forca: f(wa("vento").forca, 0, 1, ua.vento.forca), dir: ya },
agua: { on: xa(wa("agua").on, ua.agua.on), forca: f(wa("agua").forca, 0, 1, ua.agua.forca) },
fogo: { on: xa(wa("fogo").on, ua.fogo.on), forca: f(wa("fogo").forca, 0, 1, ua.fogo.forca) }
};
}
function O() {
return {
v: b, nome: "",
ambiente: { hora: "", data: "", estacao: "auto", nuvens: 0.15, ceu: "auto", exposicao: 0 },
vista: null, cameras: [], camAtiva: "", materiais: {}, luzes: {}, objetos: [], fogos: [], plantios: [], infra: { curvas: true, passoCurvas: 0, foto: true },
efeitos: N({}, M), qualidade: { modo: "auto" }
};
}
function P(sa, ta) {
var ua = j(sa), va = O(), wa = {};
var xa = ta && ta.normalizarObjeto;
wa.v = b;
wa.nome = g(ua.nome, c.nome);
var ya = j(ua.ambiente);
wa.ambiente = {
hora: m(ya.hora), data: n(ya.data),
estacao: ya.estacao === "auto" || o[ya.estacao] ? ya.estacao : "auto",
nuvens: f(ya.nuvens, 0, 1, va.ambiente.nuvens),
ceu: /^[a-z0-9][a-z0-9_\-]{0,63}$/i.test(String(ya.ceu || "")) ? String(ya.ceu) : "auto",
exposicao: f(ya.exposicao, -2, 2, 0)
};
wa.vista = F(ua.vista);
var za = {};
wa.cameras = h(ua.cameras).map(L).filter(function (Fa) { if (!Fa || za[Fa.id]) return false; za[Fa.id] = 1; return true; }).slice(0, c.cameras);
wa.camAtiva = za[ua.camAtiva] ? String(ua.camAtiva) : "";
wa.materiais = {};
Object.keys(j(ua.materiais)).slice(0, c.materiais).forEach(function (Fa) {
if (!D(Fa)) return;
var Ga = C(ua.materiais[Fa]); if (Object.keys(Ga).length) wa.materiais[Fa] = Ga;
});
wa.luzes = {};
Object.keys(j(ua.luzes)).slice(0, 400).forEach(function (Fa) { if (typeof ua.luzes[Fa] === "boolean") wa.luzes[g(Fa, 80)] = ua.luzes[Fa]; });
var Aa = {};
wa.objetos = h(ua.objetos).map(function (Fa) {
var Ga = xa ? xa(Fa) : (Fa && typeof Fa === "object" && Fa.id && Fa.item && E(Fa.pos, null) ? i(Fa) : null);
if (!Ga || !Ga.id || Aa[Ga.id]) return null; Aa[Ga.id] = 1; return Ga;
}).filter(Boolean).slice(0, c.objetos);
var Ba = {};
wa.fogos = h(ua.fogos).map(function (Fa) {
var Ga = E(j(Fa).pos, null); if (!Ga) return null;
var Ha = g(Fa.id, 40) || K("fogo"); if (Ba[Ha]) return null; Ba[Ha] = 1;
return { id: Ha, pos: Ga, escala: f(Fa.escala, 0.2, 4, 1) };
}).filter(Boolean).slice(0, c.fogos);
var Ca = a.InfCena || (typeof require === "function" ? (function () { try { return require("./infcena.js"); } catch (Fa) { return null; } })() : null);
wa.plantios = Ca && Ca.normalizarPlantios ? Ca.normalizarPlantios(ua.plantios).slice(0, c.plantios) : [];
var Da = j(ua.infra);
wa.infra = { curvas: Da.curvas === undefined ? true : !!Da.curvas && Da.curvas !== "false", passoCurvas: f(Da.passoCurvas, 0, 50, 0), foto: Da.foto === undefined ? true : !!Da.foto && Da.foto !== "false" };
wa.efeitos = N(ua.efeitos, M);
var Ea = j(ua.qualidade).modo;
wa.qualidade = { modo: Ea === "leve" || Ea === "alta" || Ea === "ultra" ? Ea : "auto" };
return wa;
}
function Q(sa) { try { return Math.ceil(JSON.stringify(sa).length / 1024); } catch (ta) { return 0; } }
function R(sa) { var ta = Q(sa); return { ok: ta <= d, kb: ta, teto: d }; }
function S(sa, ta, ua) { var va = Object.assign({}, sa); ta(va); return P(va, ua); }
function T(sa, ta, ua) {
return S(sa, function (va) { va.ambiente = Object.assign({}, va.ambiente, j(ta)); if (ta && ta.estacao && ta.estacao !== "auto" && ta.data === undefined) va.ambiente.data = ""; if (ta && ta.data && ta.estacao === undefined) va.ambiente.estacao = "auto"; }, ua);
}
function U(sa, ta, ua) {
return S(sa, function (va) {
var wa = N(va.efeitos, M);
va.efeitos = N(ta, wa);
}, ua);
}
function V(sa, ta, ua, va) {
if (!D(ta)) return sa;
return S(sa, function (wa) {
var xa = Object.assign({}, wa.materiais); var ya = Object.assign({}, xa[ta] || {}, C(ua));
if (Object.keys(ya).length) xa[ta] = ya; else delete xa[ta];
wa.materiais = xa;
}, va);
}
function W(sa, ta, ua) {
if (!sa.materiais || !sa.materiais[ta]) return sa;
return S(sa, function (va) { var wa = Object.assign({}, va.materiais); delete wa[ta]; va.materiais = wa; }, ua);
}
function X(sa, ta, ua) {
var va = a.InfCena || (typeof require === "function" ? require("./infcena.js") : null), wa = va && va.normalizarPlantio(ta);
if (!wa) return { estado: sa, erro: "O plantio precisa de um polígono com 3 ou mais vértices e id." };
var xa = sa.plantios.some(function (za) { return za.id === wa.id; });
if (!xa && sa.plantios.length >= c.plantios) return { estado: sa, erro: "Limite de " + c.plantios + " áreas de vegetação por cena." };
var ya = S(sa, function (za) { za.plantios = xa ? za.plantios.map(function (Aa) { return Aa.id === wa.id ? wa : Aa; }) : za.plantios.concat([wa]); }, ua);
return { estado: ya, id: wa.id };
}
function Y(sa, ta, ua) { return S(sa, function (va) { va.plantios = va.plantios.filter(function (wa) { return wa.id !== ta; }); }, ua); }
function Z(sa, ta, ua) { return S(sa, function (va) { va.infra = Object.assign({}, va.infra, j(ta)); }, ua); }
function _(sa, ta, ua, va) { return S(sa, function (wa) { var xa = Object.assign({}, wa.luzes); xa[ta] = !!ua; wa.luzes = xa; }, va); }
function $(sa, ta, ua) {
if (sa.cameras.length >= c.cameras) return { estado: sa, erro: "Limite de " + c.cameras + " câmeras por cena: apague alguma para salvar outra." };
var va = L(Object.assign({}, ta, { id: ta && ta.id })); if (!va) return { estado: sa, erro: "A câmera não tem posição válida." };
if (!ta || !ta.nome) va.nome = "Câmera " + (sa.cameras.length + 1);
var wa = S(sa, function (xa) { xa.cameras = xa.cameras.concat([va]); xa.camAtiva = va.id; }, ua);
return { estado: wa, id: va.id };
}
function aa(sa, ta, ua, va) { return S(sa, function (wa) { wa.cameras = wa.cameras.map(function (xa) { return xa.id === ta ? Object.assign({}, xa, { nome: g(ua, c.nome) || xa.nome }) : xa; }); }, va); }
function ba(sa, ta, ua) { return S(sa, function (va) { va.cameras = va.cameras.filter(function (wa) { return wa.id !== ta; }); if (va.camAtiva === ta) va.camAtiva = ""; }, ua); }
function ca(sa, ta, ua, va, wa) {
return S(sa, function (xa) { xa.cameras = xa.cameras.map(function (ya) { return ya.id === ta ? Object.assign({}, ya, va || {}, { camera: ua }) : ya; }); }, wa);
}
function da(sa, ta, ua, va) {
var wa = -1; sa.cameras.forEach(function (ya, za) { if (ya.id === ta) wa = za; });
var xa = wa + ua; if (wa < 0 || xa < 0 || xa >= sa.cameras.length) return sa;
return S(sa, function (ya) { var za = ya.cameras.slice(); var Aa = za[wa]; za[wa] = za[xa]; za[xa] = Aa; ya.cameras = za; }, va);
}
function ea(sa, ta) {
var ua = sa.cameras.length; if (!ua) return null;
var va = -1; sa.cameras.forEach(function (xa, ya) { if (xa.id === sa.camAtiva) va = ya; });
var wa = va < 0 ? (ta > 0 ? 0 : ua - 1) : (((va + ta) % ua) + ua) % ua;
return sa.cameras[wa];
}
function fa(sa, ta) {
ta = ta || {};
this.limite = ta.limite || c.desfazer; this.janelaMs = ta.janelaMs == null ? 700 : ta.janelaMs;
this.agora = ta.agora || function () { return Date.now(); };
this.pilha = [i(sa)]; this.i = 0; this._chave = null; this._t = 0;
}
fa.prototype.atual = function () { return i(this.pilha[this.i]); };
fa.prototype.registrar = function (sa, ta) {
var ua = this.agora();
if (JSON.stringify(sa) === JSON.stringify(this.pilha[this.i])) return false;
this.pilha = this.pilha.slice(0, this.i + 1);
if (ta && ta === this._chave && ua - this._t <= this.janelaMs && this.i > 0) { this.pilha[this.i] = i(sa); }
else { this.pilha.push(i(sa)); this.i++; }
this._chave = ta || null; this._t = ua;
while (this.pilha.length > this.limite) { this.pilha.shift(); this.i--; }
return true;
};
fa.prototype.podeDesfazer = function () { return this.i > 0; };
fa.prototype.podeRefazer = function () { return this.i < this.pilha.length - 1; };
fa.prototype.desfazer = function () { if (!this.podeDesfazer()) return null; this.i--; this._chave = null; return this.atual(); };
fa.prototype.refazer = function () { if (!this.podeRefazer()) return null; this.i++; this._chave = null; return this.atual(); };
fa.prototype.zerar = function (sa) { this.pilha = [i(sa)]; this.i = 0; this._chave = null; };
var ga = { hora: "Hora", data: "Data", estacao: "Estação", nuvens: "Nuvens", ceu: "Céu", exposicao: "Exposição" };
function ha(sa, ta) {
var ua = [], va = sa || O(), wa = ta || O();
Object.keys(ga).forEach(function (Ca) {
var Da = va.ambiente[Ca], Ea = wa.ambiente[Ca];
if (String(Da) !== String(Ea)) ua.push(ga[Ca] + ": " + (Da === "" ? "automático" : Da) + " → " + (Ea === "" ? "automático" : Ea));
});
var xa = {}; Object.keys(va.materiais).concat(Object.keys(wa.materiais)).forEach(function (Ca) { xa[Ca] = 1; });
Object.keys(xa).forEach(function (Ca) { if (JSON.stringify(va.materiais[Ca] || null) !== JSON.stringify(wa.materiais[Ca] || null)) ua.push("Material " + Ca + " alterado"); });
["raios", "vento", "agua", "fogo"].forEach(function (Ca) { if (JSON.stringify(va.efeitos[Ca]) !== JSON.stringify(wa.efeitos[Ca])) ua.push("Efeito " + Ca + " alterado"); });
var ya = va.objetos.length, za = wa.objetos.length; if (ya !== za) ua.push("Objetos: " + ya + " → " + za);
var Aa = {}; Object.keys(va.luzes).concat(Object.keys(wa.luzes)).forEach(function (Ca) { Aa[Ca] = 1; });
var Ba = Object.keys(Aa).filter(function (Ca) { return va.luzes[Ca] !== wa.luzes[Ca]; }).length; if (Ba) ua.push("Luminárias alteradas: " + Ba);
return ua;
}
function ia(sa, ta) { var ua = Math.max(1, e(ta, 1)); return f(e(sa, ua / 2) / ua, 0.02, 0.98, 0.5); }
var ja = ["leve", "alta", "ultra"];
function ka(sa) {
sa = j(sa); var ta = [], ua = 0;
var va = String([sa.vendor, sa.arquitetura, sa.dispositivo, sa.descricao, sa.gpu].filter(Boolean).join(" ")).toLowerCase();
if (sa.fallback || /swiftshader|llvmpipe|software|microsoft basic|warp/.test(va)) {
return { nivel: "leve", escala: 0.5, pontos: 0, motivos: ["sem placa de vídeo de verdade (processamento por software): imagem reduzida e sem efeitos pesados"], software: true };
}
if (sa.mobile) { ta.push("aparelho móvel"); ua -= 2; }
var wa = /rtx|gtx|geforce|quadro|radeon rx|radeon pro|arc a\d|rx \d{4}|nvidia|titan/.test(va) && !/laptop gpu mx|mx\d{3}/.test(va);
var xa = /intel|uhd|iris|radeon graphics|vega|apple|adreno|mali|powervr/.test(va) && !wa;
if (wa) { ua += 3; ta.push("placa de vídeo dedicada"); }
if (xa) ta.push("placa de vídeo integrada");
if (/apple/.test(va) && /m[1-9]/.test(va)) { ua += 2; ta.push("chip de classe M"); }
var ya = e(sa.memoriaGB, 0), za = e(sa.nucleos, 0);
if (ya >= 8) ua += 1; else if (ya && ya < 4) { ua -= 1; ta.push("pouca memória (" + ya + " GB)"); }
if (za >= 8) ua += 1; else if (za && za < 4) { ua -= 1; ta.push("poucos núcleos (" + za + ")"); }
var Aa = e(sa.maxTexturas, 16);
if (Aa >= 24) { ua += 1; ta.push("limites de textura altos"); }
var Ba = e(sa.telaW, 1920) * e(sa.telaH, 1080) * Math.pow(e(sa.dpr, 1), 2);
if (Ba > 3840 * 2160 * 0.9) { ua -= 2; ta.push("tela de muitos pixels"); }
var Ca = ua >= 4 ? "ultra" : (ua >= 2 ? "alta" : "leve");
if (!va) { Ca = "leve"; ta.push("a placa não se identificou: começa leve e sobe se sobrar fôlego"); }
return { nivel: Ca, escala: Ca === "leve" ? 0.75 : 1, pontos: ua, motivos: ta, software: false };
}
function la(sa) { var ta = ja.indexOf(sa); return ta > 0 ? ja[ta - 1] : sa; }
function ma(sa) { var ta = ja.indexOf(sa); return ta >= 0 && ta < ja.length - 1 ? ja[ta + 1] : sa; }
function na(sa) {
sa = sa || {};
this.alvo = sa.alvo || 24; this.folga = sa.folga || 50; this.janela = sa.janela || 3; this.janelaSobe = sa.janelaSobe || 12;
this.escala = sa.escala || 1; this.nivel = sa.nivel || "alta"; this.nivelMax = sa.nivelMax || this.nivel; this.escalaMin = 0.5;
this.lentas = 0; this.folgadas = 0; this.historico = [];
}
na.prototype.amostra = function (sa, ta) {
ta = ta || {};
if (ta.ocupado || !(sa >= 0)) { this.lentas = 0; this.folgadas = 0; return { acao: "espera" }; }
if (sa < this.alvo) {
this.folgadas = 0; this.lentas++;
if (this.lentas < this.janela) return { acao: "observa" };
this.lentas = 0;
if (this.escala > this.escalaMin + 1e-6) {
this.escala = Math.max(this.escalaMin, Math.round((this.escala - 0.15) * 100) / 100);
this.historico.push({ acao: "resolucao", escala: this.escala, qps: sa });
return { acao: "resolucao", escala: this.escala, motivo: "a imagem ficou abaixo de " + this.alvo + " quadros por segundo: resolução reduzida" };
}
var ua = la(this.nivel);
if (ua !== this.nivel) {
this.nivel = ua; this.escala = 0.75; this.nivelMax = ua;
this.historico.push({ acao: "nivel", nivel: ua, qps: sa });
return { acao: "nivel", nivel: ua, escala: this.escala, motivo: "mesmo na resolução mínima a taxa ficou baixa: qualidade " + ua };
}
return { acao: "limite", motivo: "este aparelho está no mínimo de qualidade e ainda abaixo de " + this.alvo + " quadros por segundo" };
}
this.lentas = 0;
if (sa >= this.folga && this.escala < 1 - 1e-6) {
this.folgadas++;
if (this.folgadas >= this.janelaSobe) {
this.folgadas = 0; this.escala = Math.min(1, Math.round((this.escala + 0.15) * 100) / 100);
this.historico.push({ acao: "sobe", escala: this.escala, qps: sa });
return { acao: "resolucao", escala: this.escala, motivo: "sobrou fôlego: resolução aumentada" };
}
} else this.folgadas = 0;
return { acao: "mantem" };
};
var oa = { tela: { nome: "Tamanho da tela", w: 0 }, hd: { nome: "HD (1280 px de largura)", w: 1280, h: 720 }, fhd: { nome: "Full HD (1920 px de largura)", w: 1920, h: 1080 }, uhd: { nome: "4K (3840 px de largura)", w: 3840, h: 2160 } };
function pa(sa, ta, ua) {
var va = oa[sa] || oa.tela, wa = f(ta, 0.25, 4, 16 / 9), xa = f(ua, 512, 8192, 4096);
if (!va.w) return null;
var ya = va.w, za = Math.round(ya / wa);
if (Math.max(ya, za) > xa) { var Aa = xa / Math.max(ya, za); ya = Math.round(ya * Aa); za = Math.round(za * Aa); }
return { w: ya, h: za, cortado: ya < va.w };
}
function qa(sa, ta, ua) {
var va = ua || new Date(), wa = function (Aa) { return ("0" + Aa).slice(-2); };
var xa = g((sa && sa.nome) || "cena", 40) || "cena";
var ya = ta ? "-" + g(ta, 30) : "";
var za = (xa + ya).normalize ? (xa + ya).normalize("NFD").replace(/[̀-ͯ]/g, "") : (xa + ya);
za = za.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "cena";
return "orcapro-cena-" + za + "-" + va.getFullYear() + wa(va.getMonth() + 1) + wa(va.getDate()) + "-" + wa(va.getHours()) + wa(va.getMinutes()) + ".png";
}
var ra = {
VERSAO: b, TETO: c, TETO_JSON_KB: d, ESTACOES: o, RESOLUCOES: oa, NIVEIS: ja, EFEITOS_PADRAO: M,
padrao: O, normalizar: P, tamanhoKB: Q, cabe: R, copia: i,
minutos: k, hm: l, horaValida: m, dataValida: n, estacaoDaData: p, dataDaEstacao: q, hojeISO: w, marcosSolares: u, trajetoriaSol: v, ambienteEfetivo: x,
corHex: y, hexCor: z, paraLinear: A, normalizarMaterial: C, idMaterialValido: D, CAMPOS_MAT: B,
normalizarCamera: F, cameraParaProjeto: H, cameraParaMotor: I,
definirPlantio: X, removerPlantio: Y, definirInfra: Z,
definirAmbiente: T, definirEfeitos: U, definirMaterial: V, restaurarMaterial: W, definirLuz: _,
adicionarCamera: $, renomearCamera: aa, removerCamera: ba, atualizarCamera: ca, moverCamera: da, vizinhaCamera: ea,
Historico: fa, diferencas: ha, posDivisor: ia,
classificarAparelho: ka, nivelAbaixo: la, nivelAcima: ma, Controlador: na,
tamanhoSaida: pa, nomeArquivo: qa, novoId: K
};
a.BimCena = ra;
if (typeof module !== "undefined" && module.exports) module.exports = ra;
})(typeof window !== "undefined" ? window : this);
