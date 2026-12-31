/*RA:cf6a69528e143e43e788db7e2cfc8be4:276d6b02d1e518d9a040861de539eeb5*/
(function (a) {
"use strict";
function b() { var Ib = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (Jb) { return null; } })() : null); return Ib && Ib.ed8800 ? Ib.ed8800() : "2008"; }
function c(Ib, Jb) { if (a[Ib]) return a[Ib]; if (typeof require === "function") { try { return require(Jb); } catch (Kb) {} } return null; }
var d = String.fromCharCode(160), e = "−";
var f = { invalidos: 0, indefinidos: [] };
var g = /\b(undefined|nan|null|infinity)\b/i, h = /\b(undefined|nan|null|infinity)\b/gi;
function i(Ib) { return typeof Ib === "number" && isFinite(Ib); }
function j(Ib, Jb) { if (Ib == null || Ib === "") return Jb; var Kb = Number(Ib); return isFinite(Kb) ? Kb : Jb; }
function k(Ib) { return Array.isArray(Ib) ? Ib : []; }
function l(Ib) { return k(Ib).filter(function (Jb) { return Jb && typeof Jb === "object" && !Array.isArray(Jb); }); }
function m(Ib) { return Ib && typeof Ib === "object" && !Array.isArray(Ib) ? Ib : {}; }
function n(Ib, Jb) {
if (!i(Ib)) return "—";
Jb = Jb == null ? 2 : Jb;
var Kb = Math.abs(Ib).toFixed(Jb), Lb = Kb.split("."), Mb = Lb[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Ib < 0 && Number(Kb) !== 0 ? e : "") + Mb + (Lb.length > 1 ? "," + Lb[1] : "");
}
function o(Ib, Jb, Kb) { return n(Ib, Jb) + d + Kb; }
function p(Ib) { return String(Ib == null ? "" : Ib).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
var q = /(^|[^A-Za-z_\u00C0-\u024F])([tbh])([fw])(s|i|1|2)?(?![A-Za-z0-9_\u00C0-\u024F])/g;
function r(Ib) { return String(Ib == null ? "" : Ib).replace(q, function (Jb, Kb, Lb, Mb, Nb) { return Kb + Lb + "<sub>" + Mb + (Nb || "") + "</sub>"; }); }
function s(Ib) {
return String(Ib)
.replace(/,?\s*\d+(?:\.\d+)+\s*\(([^;()]*);\s*numera[çc][ãa]o n[ãa]o conferida[^)]*\)/gi, ", $1")
.replace(/\s*\(\s*(?:a\s+)?conferir[^)]*\)/gi, "")
.replace(/\s*\(\s*texto oficial pendente\s*\)/gi, "")
.replace(/\s*[;:,]\s*conferir[^);]*(?=\))/gi, "")
.replace(/\s*[—-]\s*conferir\b[^.;)]*/gi, "")
.replace(/\blimite de partida\b/gi, "limite adotado")
.replace(/\s{2,}/g, " ");
}
function t(Ib) {
return String(Ib == null ? "" : Ib)
.replace(/\s*\(\s*(?:\.txt|PDF p\.)[^()]*(?:\([^)]*\)[^()]*)*\)/g, "")
.replace(/\s*\(\s*linhas?\s+[\d–-]+[^)]*\)/g, "")
.replace(/\s*[—-]\s*PDF p\.\s*\d+(?:\s*\(imagem\))?/g, "")
.replace(/\s*[—-]\s*linhas?\s+[\d–-]+(?:\s*e\s*[\d–-]+)?/g, "")
.replace(/\s*[,;]\s*(?:notas\s+(?:nas\s+)?)?linhas?\s+[\d–-]+(?:\s*e\s*[\d–-]+)?/g, "")
.replace(/\s{2,}/g, " ").trim();
}
function u(Ib, Jb) { return v(t(Ib), Jb); }
function v(Ib, Jb) {
var Kb = s(Ib == null ? "" : Ib);
if (g.test(Kb)) { Kb = Kb.replace(h, "[valor indefinido]"); f.indefinidos.push((Jb ? Jb + ": " : "") + Kb.slice(0, 90)); }
return p(Kb);
}
function w(Ib, Jb) { var Kb = Ib == null ? "" : String(Ib).trim(); return Kb ? p(Kb) : '<span class="ph">[' + p(Jb) + "]</span>"; }
function x(Ib) { if (!i(Ib)) { f.invalidos++; return "0"; } return String(Math.round(Ib * 10) / 10); }
function y(Ib) {
function Jb(Kb) { return (Kb < 10 ? "0" : "") + Kb; }
if (Ib instanceof Date && !isNaN(Ib.getTime())) return Jb(Ib.getDate()) + "/" + Jb(Ib.getMonth() + 1) + "/" + Ib.getFullYear();
if (typeof Ib === "string" && Ib.trim()) return Ib.trim();
return y(new Date());
}
function z(Ib) { var Jb = []; Ib.forEach(function (Kb) { if (Kb != null && Kb !== "" && Jb.indexOf(Kb) < 0) Jb.push(Kb); }); return Jb; }
function A(Ib) { return '"' + String(Ib == null ? "" : Ib).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").replace(/</g, "\\3c ") + '"'; }
function B(Ib) { return typeof Ib === "string" && (/^data:image\/(png|jpe?g|webp|gif|svg\+xml)[;,]/i.test(Ib) || /^https?:\/\/\S+$/i.test(Ib)); }
function C(Ib) { return typeof Ib === "string" && /^https?:\/\/[^\s"<>]+$/i.test(Ib.trim()); }
function D(Ib, Jb) { return C(Ib) ? '<a href="' + p(Ib.trim()) + '">' + (Jb || p(Ib.trim())) + "</a>" : (Jb || ""); }
function E(Ib) { var Jb = /(https?:\/\/[^\s),;]+)/.exec(String(Ib || "")); return Jb ? Jb[1] : null; }
function F(Ib, Jb) {
var Kb = String(Ib || ""), Lb = E(Kb), Mb = Kb;
if (Lb) {
var Nb = Kb.indexOf(Lb), Ob = Kb.lastIndexOf("(", Nb);
Mb = Ob >= 0 && Kb.slice(Ob + 1, Nb).trim() === "" ? Kb.slice(0, Ob) : Kb.replace(Lb, "");
}
Mb = Mb.replace(/[\s,;(—-]+$/, "").trim();
return v(Mb || "catálogo", "fonte") + (Lb ? " — " + D(Lb, "link") : "") + (Jb != null && Jb !== "" ? ", p. " + v(Jb) : "");
}
function G(Ib, Jb, Kb) { return Ib + " " + (Ib === 1 ? Jb : Kb); }
function H(Ib) { Ib = String(Ib == null ? "" : Ib); return Ib.charAt(0).toUpperCase() + Ib.slice(1); }
function I(Ib) { Ib = String(Ib == null ? "" : Ib); return /^[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]/.test(Ib) ? Ib.charAt(0).toLowerCase() + Ib.slice(1) : Ib; }
var J = { pilar: "Pilares", viga: "Vigas de cobertura", tapamento: "Colunas de tapamento", contravento: "Contraventamento" };
var K = { pilar: "pilar", viga: "viga de cobertura", tapamento: "coluna de tapamento" };
var L = { telhaPeso: 0.05, permanenteExtra: 0.10, tercaMassa: 6, travessaMassa: 5, fechamentoPeso: 0.06 };
var M = "12/10/2026";
var N = [
{ id: "NBR 8800", titulo: "Projeto de estruturas de aço e de estruturas mistas de aço e concreto de edificações", vigente: "2024 (versão corrigida 2025)",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/5222/nbr8800-projeto-de-estruturas-de-aco-e-de-estruturas-mistas-de-aco-e-concreto-de-edificios" },
{ id: "NBR 8681", titulo: "Ações e segurança nas estruturas", vigente: "2025",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/5835/abnt-nbr8681-acoes-e-seguranca-nas-estruturas" },
{ id: "NBR 6120", titulo: "Ações para o cálculo de estruturas de edificações", vigente: "2019 (versão corrigida 2019)",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/5215/abnt-nbr6120-acoes-para-o-calculo-de-estruturas-de-edificacoes" },
{ id: "NBR 6123", titulo: "Forças devidas ao vento em edificações", vigente: "2023 (versão corrigida 2025)",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/5616/nbr6123-forcas-devidas-ao-vento-em-edificacoes" },
{ id: "NBR 14762", titulo: "Dimensionamento de estruturas de aço constituídas por perfis formados a frio", vigente: "2010",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/21648/abnt-nbr14762-dimensionamento-de-estruturas-de-aco-constituidas-por-perfis-formados-a-frio" },
{ id: "NBR 6122", titulo: "Projeto e execução de fundações", vigente: "2022",
url: "https://normas.com.br/visualizar/abnt-nbr-nm/5248/abnt-nbr6122-projeto-e-execucao-de-fundacoes" }
];
var O = [
{ id: "objeto", titulo: "Objeto e descrição da estrutura" },
{ id: "normas", titulo: "Normas e documentos de referência" },
{ id: "materiais", titulo: "Materiais" },
{ id: "acoes", titulo: "Ações" },
{ id: "combinacoes", titulo: "Combinações de ações" },
{ id: "modelo", titulo: "Modelo de cálculo e análise estrutural" },
{ id: "validacao", titulo: "Método de cálculo e validação do programa" },
{ id: "esforcos", titulo: "Esforços e deslocamentos" },
{ id: "dimensionamento", titulo: "Dimensionamento das barras" },
{ id: "servico", titulo: "Estados-limites de serviço" },
{ id: "contraventamento", titulo: "Contraventamento" },
{ id: "reacoes", titulo: "Reações na fundação" },
{ id: "pesos", titulo: "Lista de materiais e peso" },
{ id: "avisos", titulo: "Premissas, responsabilidades e observações" },
{ id: "referencias", titulo: "Referências e links" },
{ id: "termo", titulo: "Termo de responsabilidade" }
];
function P(Ib) { for (var Jb = 0; Jb < O.length; Jb++) if (O[Jb].id === Ib) return Jb + 1; return "—"; }
function Q(Ib) { return "seção " + P(Ib); }
var R = {
pynite: { casos: 4, primeira: { desloc: 3.4e-13, reacao: 1.6e-13, N: 2.5e-13, Mz: 0.0039 }, segunda: { desloc: 0.0028, reacao: 0.0012, N: 0.0010, Mz: 0.0072 } },
secao: { perfisW: 283, A: 0.82, Ix: 1.71, Iy: 1.76, Zx: 1.02, Zy: 1.36, Cw: 2.21, J: 5.61, tubos: 388, tubosMax: 1.64,
frio: { secoes: 7, A: 0.01, I: 0.06, Cw: 0.14, J: 0.42, centro: 0.01 } },
exemplos: { exemplos: 51, rodaram: 47, verificacoes: 413, conferem: 413 },
fsm: { curvas: 9, desvio: 5.0e-5, publicados: 7, local: 1.17, distorcional: [-3.1, -0.6] },
vento: { tabela2: 330, tabela4: 54, anexoD: 4 }
};
var S = { "G-metalica": 1.25, "G-premoldada": 1.30, "G-industrializado": 1.30, "G-insitu": 1.40, "G-geral": 1.50, "W": 1.40, "Q": 1.50, "Q-cobertura": 1.50, "Q-temperatura": 1.20, "Q-truncada": 1.20 };
function T() { this.nFig = 0; this.nTab = 0; this.avisos = []; }
T.prototype.fig = function (Ib, Jb, Kb) {
if (!Ib) return "";
this.nFig++;
return '<figure class="fig' + (Kb ? " " + Kb : "") + '" id="fig' + this.nFig + '">' + Ib +
"<figcaption><b>Figura " + this.nFig + "</b> — " + Jb + "</figcaption></figure>";
};
T.prototype.tab = function (Ib, Jb, Kb, Lb) {
Lb = Lb || {};
if (!Kb || !Kb.length) return Lb.vazio ? '<p class="nota">' + Lb.vazio + "</p>" : "";
this.nTab++;
var Mb = '<table class="t' + (Lb.classe ? " " + Lb.classe : "") + '"' + (Lb.attrs || "") + "><caption><b>Tabela " + this.nTab + "</b> — " + Ib + "</caption>";
if (Jb) Mb += "<thead>" + (typeof Jb === "string" ? Jb : "<tr>" + Jb.map(function (Nb) { return typeof Nb === "string" ? "<th>" + Nb + "</th>" : "<th" + (Nb.c ? ' class="' + Nb.c + '"' : "") + (Nb.a || "") + ">" + Nb.t + "</th>"; }).join("") + "</tr>") + "</thead>";
Mb += "<tbody>" + Kb.join("") + "</tbody></table>";
if (Lb.nota) Mb += '<p class="nota">' + Lb.nota + "</p>";
return Mb;
};
T.prototype.aviso = function (Ib) { if (this.avisos.indexOf(Ib) < 0) this.avisos.push(Ib); };
function U(Ib, Jb, Kb) { return "<td" + (Jb ? ' class="' + Jb + '"' : "") + (Kb || "") + ">" + (Ib == null ? "" : Ib) + "</td>"; }
function V(Ib, Jb) { var Kb = String(Ib == null ? "" : Ib).replace(/<[^>]*>/g, ""); return U(Ib, Kb.length > 26 ? "r" : "n", Jb); }
function W(Ib, Jb) { return "<tr" + (Jb ? ' class="' + Jb + '"' : "") + ">" + Ib.join("") + "</tr>"; }
function X(Ib) { return { t: Ib, c: "n" }; }
function Y(Ib, Jb) { return "<h3>" + Ib + " " + Jb + "</h3>"; }
function Z(Ib) { return "<h4>" + Ib + "</h4>"; }
function _(Ib, Jb) { return '<div class="caixa' + (Jb ? " alerta" : "") + '">' + Ib + "</div>"; }
function $(Ib) { return Ib ? '<span class="ok">atende</span>' : '<span class="falha">não atende</span>'; }
function aa(Ib, Jb) {
var Kb = m(Ib.modelo), Lb = m(Kb.modelo);
var Mb = { r: Ib, op: Jb, G: Kb, L: m(Kb.layout), M: Lb, par: m(Kb.par), parE: m(Ib.parametros) };
Mb.nos = {}; l(Lb.nos).forEach(function (Ob) { Mb.nos[Ob.id] = Ob; });
Mb.barras = {}; l(Lb.barras).forEach(function (Ob) { Mb.barras[Ob.id] = Ob; });
Mb.membros = l(Kb.membros);
Mb.mem = {}; Mb.segMem = {};
Mb.membros.forEach(function (Ob) { Mb.mem[Ob.id] = Ob; k(Ob.segs).forEach(function (Pb) { Mb.segMem[Pb] = Ob; }); });
Mb.res = m(Ib.membros);
Mb.combs = l(Ib.combinacoes);
Mb.comb = {}; Mb.combs.forEach(function (Ob) { Mb.comb[Ob.id] = Ob; });
Mb.elu = Mb.combs.filter(function (Ob) { return Ob.tipo === "ELU"; });
Mb.els = Mb.combs.filter(function (Ob) { return Ob.tipo !== "ELU"; });
Mb.casos = l(Ib.casos).length ? l(Ib.casos) : l(Lb.casos);
Mb.caso = {}; Mb.casos.forEach(function (Ob) { Mb.caso[Ob.id] = Ob; });
Mb.an = m(m(Ib.analise).combinacoes);
Mb.vento = ba(Ib, Jb);
Mb.iso = Object.prototype.hasOwnProperty.call(Jb, "isopletas") ? Jb.isopletas : c("AcoIsopletas", "./acoisopletas.js");
Mb.Mat = c("AcoMateriais", "./acomateriais.js");
Mb.Car = c("AcoCargas", "./acocargas.js");
Mb.Ana = c("AcoAnalise", "./acoanalise.js");
Mb.eixos = da(Mb);
var Nb = m(Jb.obra);
Mb.obraNome = String(Nb.nome || "").trim() || ("Galpão " + n(j(Mb.L.vao, NaN), 2) + " × " + n(j(Mb.L.Lt, NaN), 2) + " m");
Mb.rev = String(Jb.revisao || "R00").trim() || "R00";
Mb.data = y(Jb.data);
return Mb;
}
function ba(Ib, Jb) {
var Kb = Ib.vento && typeof Ib.vento === "object" ? Ib.vento : (Jb.vento && typeof Jb.vento === "object" ? Jb.vento : null);
if (!Kb) return null;
if (!i(Kb.v0) && !k(Kb.memoria).length && !k(Kb.casos).length) return null;
return Kb;
}
function ca(Ib) { var Jb = ""; Ib = Ib + 1; while (Ib > 0) { var Kb = (Ib - 1) % 26; Jb = String.fromCharCode(65 + Kb) + Jb; Ib = Math.floor((Ib - 1) / 26); } return Jb; }
function da(Ib) {
var Jb = [], Kb = [];
function Lb(Nb, Ob) { if (!i(Ob)) return; for (var Pb = 0; Pb < Nb.length; Pb++) if (Math.abs(Nb[Pb] - Ob) < 1e-3) return; Nb.push(Ob); }
l(Ib.M.apoios).forEach(function (Nb) { var Ob = Ib.nos[Nb.no]; if (Ob) { Lb(Jb, Ob.x); Lb(Kb, Ob.z); } });
k(Ib.L.zs).forEach(function (Nb) { Lb(Kb, j(Nb, NaN)); });
if (!Jb.length && i(j(Ib.L.vao, NaN))) { Jb = [0, j(Ib.L.vao, 0)]; }
Jb.sort(function (Nb, Ob) { return Nb - Ob; }); Kb.sort(function (Nb, Ob) { return Nb - Ob; });
function Mb(Nb, Ob) { for (var Pb = 0; Pb < Nb.length; Pb++) if (Math.abs(Nb[Pb] - Ob) < 1e-3) return Pb; return -1; }
return {
xs: Jb, zs: Kb,
letra: function (Nb) { var Ob = Mb(Jb, Nb); return Ob < 0 ? "—" : ca(Ob); },
numero: function (Nb) { var Ob = Mb(Kb, Nb); return Ob < 0 ? "—" : String(Ob + 1); },
rotulo: function (Nb) { var Ob = Ib.nos[Nb]; if (!Ob) return String(Nb); var Pb = Mb(Jb, Ob.x), Qb = Mb(Kb, Ob.z); return (Pb < 0 || Qb < 0) ? String(Nb) : ca(Pb) + (Qb + 1); }
};
}
function ea(Ib, Jb) {
var Kb = Ib.eixos, Lb = Kb.xs.length ? ca(Kb.xs.length - 1) : "—", Mb = Kb.zs.length ? String(Kb.zs.length) : "—";
return { esquerda: "lateral esquerda (eixo A)", direita: "lateral direita (eixo " + Lb + ")", frente: "oitão da frente (eixo 1)", fundo: "oitão do fundo (eixo " + Mb + ")", cobertura: "cobertura" }[Jb] || Jb;
}
function fa(Ib, Jb) {
var Kb = { 0: "frente", 90: "esquerda", 180: "fundo", 270: "direita" }[j(Jb, -1)];
return n(j(Jb, NaN), 0) + "°" + (Kb ? " (incide " + (Kb === "frente" || Kb === "fundo" ? "no " : "na ") + ea(Ib, Kb) + ")" : "");
}
function ga(Ib, Jb) { for (var Kb = 0; Kb < Ib.membros.length; Kb++) if (k(Ib.membros[Kb].nos)[0] === Jb) return Ib.membros[Kb]; return null; }
function ha(Ib, Jb) {
if (!Jb) return "—";
if (Jb.papel === "viga") return "pórtico " + (j(Jb.k, 0) + 1) + ", água " + (/R$/.test(Jb.id) ? "direita" : "esquerda");
return Ib.eixos.rotulo(k(Jb.nos)[0]);
}
function ia(Ib, Jb) { var Kb = Ib.nos[Jb.i], Lb = Ib.nos[Jb.j]; if (!Kb || !Lb) return NaN; return Math.sqrt(Math.pow(Lb.x - Kb.x, 2) + Math.pow(Lb.y - Kb.y, 2) + Math.pow(Lb.z - Kb.z, 2)); }
function ja(Ib, Jb) { var Kb = k(Ib.L.zs).map(Number), Lb = Kb.length; if (!Lb) return 0; var Mb = Jb > 0 ? (Kb[Jb - 1] + Kb[Jb]) / 2 : 0, Nb = Jb < Lb - 1 ? (Kb[Jb] + Kb[Jb + 1]) / 2 : j(Ib.L.Lt, Kb[Lb - 1]); return Nb - Mb; }
function ka(Ib, Jb) {
var Kb = [0, 0, 0], Lb = true, Mb = Ib.Ana && i(Ib.Ana.GAMMA_ACO) ? Ib.Ana.GAMMA_ACO : 78.5, Nb = 0;
k(Jb && Jb.cargas).forEach(function (Ob) {
if (!Ob || typeof Ob !== "object") { Lb = false; return; }
if (Ob.tipo === "no") { var Pb = k(Ob.F); for (var Qb = 0; Qb < 3; Qb++) Kb[Qb] += j(Pb[Qb], 0); }
else if (Ob.tipo === "barra") {
var Rb = Ib.barras[Ob.barra]; if (!Rb || Ob.sistema === "local") { Lb = false; return; }
var Sb = ia(Ib, Rb); if (!i(Sb)) { Lb = false; return; }
var Tb = Math.max(0, Math.min(1, j(Ob.a, 0))), Ub = Math.max(0, Math.min(1, j(Ob.b, 1))), Vb = k(Ob.q), Wb = k(Ob.q2).length ? k(Ob.q2) : Vb, Xb = 1;
if (Ob.projetada) { var Yb = Ib.nos[Rb.i], Zb = Ib.nos[Rb.j]; Xb = Math.sqrt(Math.pow(Zb.x - Yb.x, 2) + Math.pow(Zb.z - Yb.z, 2)) / Sb; }
for (var _b = 0; _b < 3; _b++) Kb[_b] += (j(Vb[_b], 0) + j(Wb[_b], 0)) / 2 * Sb * (Ub - Tb) * Xb;
} else if (Ob.tipo === "pesoProprio") {
(Ob.barras ? k(Ob.barras) : Object.keys(Ib.barras)).forEach(function ($b) {
var ac = Ib.barras[$b]; if (!ac) { Lb = false; return; }
var bc = j(m(ac.secao).A, NaN), cc = ia(Ib, ac); if (!i(bc) || !i(cc)) { Lb = false; return; }
var dc = j(ac.pesoEsp, Mb) * bc * cc * j(Ob.fator, 1); Kb[1] -= dc; Nb += dc;
});
} else Lb = false;
});
return { F: Kb, completo: Lb && k(Jb && Jb.cargas).length > 0, pesoProprio: Nb };
}
function la(Ib, Jb) {
var Kb = [0, 0, 0, 0, 0, 0], Lb = 0;
Object.keys(m(Ib.r.reacoes)).forEach(function (Mb) { var Nb = m(m(Ib.r.reacoes[Mb]).porCaso)[Jb]; if (Array.isArray(Nb)) { Lb++; for (var Ob = 0; Ob < 6; Ob++) Kb[Ob] += j(Nb[Ob], 0); } });
return { R: Kb, n: Lb };
}
var ma = ["Fx", "Fy", "Fz", "Mx", "My", "Mz"];
function na(Ib, Jb) {
var Kb = {}, Lb = false;
ma.forEach(function (Nb) { Kb[Nb] = { min: Infinity, max: -Infinity, cmin: null, cmax: null }; });
Ib.elu.forEach(function (Nb) {
var Ob = Ib.an[Nb.id]; if (!Ob || typeof Ob !== "object" || !Ob.reacoes) return;
var Pb = Ob.reacoes[Jb]; if (!Array.isArray(Pb)) return;
Lb = true;
ma.forEach(function (Qb, Rb) { var Sb = j(Pb[Rb], NaN); if (!i(Sb)) return; var Tb = Kb[Qb]; if (Sb < Tb.min) { Tb.min = Sb; Tb.cmin = Nb.id; } if (Sb > Tb.max) { Tb.max = Sb; Tb.cmax = Nb.id; } });
});
if (Lb) return Kb;
var Mb = m(m(Ib.r.reacoes[Jb]).envELU);
ma.forEach(function (Nb) { var Ob = k(Mb[Nb]); if (Ob.length === 2) { Kb[Nb].min = j(Ob[0], Infinity); Kb[Nb].max = j(Ob[1], -Infinity); } });
return Kb;
}
function oa(Ib, Jb, Kb) { var Lb = Ib.an[Jb]; if (!Lb || typeof Lb !== "object" || !Lb.barras) return []; var Mb = Lb.barras[Kb]; return Mb && !Mb.inativa ? l(Mb.estacoes) : []; }
function pa(Ib, Jb) {
var Kb = Ib.nos[Jb.i], Lb = Ib.nos[Jb.j]; if (!Kb || !Lb) return null;
var Mb = [Lb.x - Kb.x, Lb.y - Kb.y, Lb.z - Kb.z], Nb = Math.sqrt(Mb[0] * Mb[0] + Mb[1] * Mb[1] + Mb[2] * Mb[2]); if (!(Nb > 0)) return null;
Mb = [Mb[0] / Nb, Mb[1] / Nb, Mb[2] / Nb];
var Ob = k(Jb.vy).length === 3 ? Jb.vy.map(Number) : [0, 1, 0], Pb = Ob[0] * Mb[0] + Ob[1] * Mb[1] + Ob[2] * Mb[2];
var Qb = [Ob[0] - Pb * Mb[0], Ob[1] - Pb * Mb[1], Ob[2] - Pb * Mb[2]], Rb = Math.sqrt(Qb[0] * Qb[0] + Qb[1] * Qb[1] + Qb[2] * Qb[2]);
if (!(Rb > 1e-9)) return null;
return { ni: Kb, nj: Lb, L: Nb, ex: Mb, ey: [Qb[0] / Rb, Qb[1] / Rb, Qb[2] / Rb] };
}
function qa(Ib, Jb) { var Kb = Ib.comb[Jb]; return Kb ? p(Jb) + " (" + v(Kb.descricao || Kb.nome, "combinação " + Jb) + ")" : p(Jb || "—"); }
function ra(Ib, Jb) {
var Kb = null;
Ib.membros.forEach(function (Lb) { if (Lb.grupo !== Jb) return; var Mb = Ib.res[Lb.id]; if (!Mb || !i(Mb.razao)) return; if (!Kb || Mb.razao > Ib.res[Kb].razao) Kb = Lb.id; });
return Kb;
}
function sa(Ib, Jb, Kb) {
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + x(Ib) + " " + x(Jb) + '" width="' + x(Ib) + '" height="' + x(Jb) +
'" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="9" fill="#1d2733" role="img"><title>' + p(Kb) + "</title>";
}
var ta = ' stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke"';
function ua(Ib, Jb, Kb, Lb, Mb) { return '<line x1="' + x(Ib) + '" y1="' + x(Jb) + '" x2="' + x(Kb) + '" y2="' + x(Lb) + '"' + (Mb ? " " + Mb : "") + "/>"; }
function va(Ib, Jb, Kb, Lb) { return '<text x="' + x(Ib) + '" y="' + x(Jb) + '"' + (Lb ? " " + Lb : "") + ">" + p(Kb) + "</text>"; }
function wa(Ib) { return Ib.map(function (Jb) { return x(Jb[0]) + "," + x(Jb[1]); }).join(" "); }
function xa(Ib, Jb) { return '<polyline points="' + wa(Ib) + '"' + (Jb ? " " + Jb : "") + "/>"; }
function ya(Ib, Jb) { return '<polygon points="' + wa(Ib) + '"' + (Jb ? " " + Jb : "") + "/>"; }
function za(Ib, Jb, Kb) { return '<circle cx="' + x(Ib) + '" cy="' + x(Jb) + '" r="8.5" fill="#ffffff" stroke="#1d2733" stroke-width="0.8"/>' + va(Ib, Jb + 3.2, Kb, 'text-anchor="middle" font-size="8.5" font-weight="600"'); }
function Aa(Ib, Jb, Kb, Lb, Mb) {
var Nb = ua(Ib, Kb, Jb, Kb, 'stroke="#5b6774" stroke-width="0.6"');
if (Mb != null) { Nb += ua(Ib, Mb, Ib, Kb + 3, 'stroke="#9aa6b2" stroke-width="0.4"') + ua(Jb, Mb, Jb, Kb + 3, 'stroke="#9aa6b2" stroke-width="0.4"'); }
Nb += ua(Ib - 2.5, Kb + 2.5, Ib + 2.5, Kb - 2.5, 'stroke="#1d2733" stroke-width="0.8"') + ua(Jb - 2.5, Kb + 2.5, Jb + 2.5, Kb - 2.5, 'stroke="#1d2733" stroke-width="0.8"');
return Nb + va((Ib + Jb) / 2, Kb - 3, Lb, 'text-anchor="middle" font-size="8"');
}
function Ba(Ib, Jb, Kb, Lb, Mb) {
var Nb = ua(Ib, Jb, Ib, Kb, 'stroke="#5b6774" stroke-width="0.6"');
if (Mb != null) { Nb += ua(Mb, Jb, Ib + 3, Jb, 'stroke="#9aa6b2" stroke-width="0.4"') + ua(Mb, Kb, Ib + 3, Kb, 'stroke="#9aa6b2" stroke-width="0.4"'); }
Nb += ua(Ib - 2.5, Jb + 2.5, Ib + 2.5, Jb - 2.5, 'stroke="#1d2733" stroke-width="0.8"') + ua(Ib - 2.5, Kb + 2.5, Ib + 2.5, Kb - 2.5, 'stroke="#1d2733" stroke-width="0.8"');
var Ob = (Jb + Kb) / 2;
return Nb + '<text x="' + x(Ib - 3) + '" y="' + x(Ob) + '" text-anchor="middle" font-size="8" transform="rotate(-90 ' + x(Ib - 3) + " " + x(Ob) + ')">' + p(Lb) + "</text>";
}
function Ca(Ib, Jb, Kb) {
var Lb = 5, Mb = 4.2, Nb;
if (Kb) Nb = "M" + x(Ib - Lb) + " " + x(Jb - Mb) + "V" + x(Jb + Mb) + "M" + x(Ib + Lb) + " " + x(Jb - Mb) + "V" + x(Jb + Mb) + "M" + x(Ib - Lb) + " " + x(Jb) + "H" + x(Ib + Lb);
else Nb = "M" + x(Ib - Mb) + " " + x(Jb - Lb) + "H" + x(Ib + Mb) + "M" + x(Ib - Mb) + " " + x(Jb + Lb) + "H" + x(Ib + Mb) + "M" + x(Ib) + " " + x(Jb - Lb) + "V" + x(Jb + Lb);
return '<path d="' + Nb + '" fill="none" stroke="#1d2733" stroke-width="1.8"/>';
}
function Da(Ib, Jb) {
Jb = Jb || {};
var Kb = Ib.L, Lb = j(Kb.vao, NaN), Mb = j(Kb.Lt, NaN); if (!(Lb > 0 && Mb > 0)) return "";
var Nb = Ib.eixos, Ob = 640, Pb = 52, Qb = 70, Rb = 50, Sb = Jb.rotulos ? 40 : 62;
var Tb = Math.min((Ob - Pb - Qb) / Mb, 230 / Lb), Ub = Rb + Lb * Tb + Sb;
function Vb(bc) { return Pb + bc * Tb; } function Wb(bc) { return Rb + bc * Tb; }
var Xb = [sa(Ob, Ub, Jb.titulo || "Planta de locação dos pilares e eixos")];
Xb.push('<rect x="' + x(Vb(0)) + '" y="' + x(Wb(0)) + '" width="' + x(Mb * Tb) + '" height="' + x(Lb * Tb) + '" fill="#f6f8fa" stroke="#9aa6b2" stroke-width="0.6"/>');
if (j(Kb.aguas, 2) === 2) {
var Yb = Nb.zs.length > 1 ? (Nb.zs[Math.floor((Nb.zs.length - 1) / 2)] + Nb.zs[Math.floor((Nb.zs.length - 1) / 2) + 1]) / 2 : Mb / 2;
Xb.push(ua(Vb(0), Wb(Lb / 2), Vb(Mb), Wb(Lb / 2), 'stroke="#9aa6b2" stroke-width="0.5" stroke-dasharray="10 3 2 3"') + va(Vb(Yb), Wb(Lb / 2) - 3, "cumeeira", 'text-anchor="middle" font-size="7.5" fill="#5b6774"' + ta));
}
Nb.zs.forEach(function (bc, cc) { Xb.push(ua(Vb(bc), Wb(0) - 22, Vb(bc), Wb(Lb) + (Jb.rotulos ? 14 : 8), 'stroke="#8a97a6" stroke-width="0.5" stroke-dasharray="7 3 1.5 3"')); Xb.push(za(Vb(bc), Wb(0) - 31, String(cc + 1))); });
Nb.xs.forEach(function (bc, cc) { Xb.push(ua(Vb(0) - 22, Wb(bc), Vb(Mb) + 8, Wb(bc), 'stroke="#8a97a6" stroke-width="0.5" stroke-dasharray="7 3 1.5 3"')); Xb.push(za(Vb(0) - 31, Wb(bc), ca(cc))); });
l(Ib.M.apoios).forEach(function (bc) {
var cc = Ib.nos[bc.no]; if (!cc) return;
var dc = ga(Ib, bc.no);
Xb.push(Ca(Vb(cc.z), Wb(cc.x), dc && dc.papel === "tapamento"));
if (Jb.rotulos) Xb.push(va(Vb(cc.z) + 6, Wb(cc.x) + (cc.x > Lb / 2 ? 13 : -7), Nb.rotulo(bc.no), 'font-size="7.5" font-weight="600" fill="#2d6a9c"' + ta));
});
if (!Jb.rotulos) {
var Zb = Wb(Lb) + 24;
for (var _b = 0; _b + 1 < Nb.zs.length; _b++) Xb.push(Aa(Vb(Nb.zs[_b]), Vb(Nb.zs[_b + 1]), Zb, n(Nb.zs[_b + 1] - Nb.zs[_b], 2)));
Xb.push(Aa(Vb(0), Vb(Mb), Zb + 20, n(Mb, 2) + " m"));
var $b = Vb(Mb) + 26;
for (var ac = 0; ac + 1 < Nb.xs.length; ac++) Xb.push(Ba($b, Wb(Nb.xs[ac]), Wb(Nb.xs[ac + 1]), n(Nb.xs[ac + 1] - Nb.xs[ac], 2)));
Xb.push(Ba($b + 24, Wb(0), Wb(Lb), n(Lb, 2) + " m"));
}
Xb.push("</svg>");
return Xb.join("");
}
function Ea(Ib) {
var Jb = Ib.L, Kb = j(Jb.vao, NaN), Lb = j(Jb.Lt, NaN), Mb = j(Jb.H, NaN); if (!(Kb > 0 && Lb > 0)) return "";
var Nb = Ib.eixos, Ob = 640, Pb = 52, Qb = 24, Rb = 46, Sb = 34, Tb = Math.min((Ob - Pb - Qb) / Lb, 230 / Kb), Ub = Rb + Kb * Tb + Sb;
function Vb(Zb) { return Pb + Zb * Tb; } function Wb(Zb) { return Rb + Zb * Tb; }
var Xb = [sa(Ob, Ub, "Planta da cobertura: terças e contraventamento")];
Xb.push('<rect x="' + x(Vb(0)) + '" y="' + x(Wb(0)) + '" width="' + x(Lb * Tb) + '" height="' + x(Kb * Tb) + '" fill="#ffffff" stroke="#1d2733" stroke-width="0.8"/>');
l(Ib.G.linhasTerca).forEach(function (Zb) { var _b = j(Zb.x, NaN); if (i(_b)) Xb.push(ua(Vb(0), Wb(_b), Vb(Lb), Wb(_b), 'stroke="#9aa6b2" stroke-width="0.6"')); });
Nb.zs.forEach(function (Zb, _b) { Xb.push(ua(Vb(Zb), Wb(0), Vb(Zb), Wb(Kb), 'stroke="#1d2733" stroke-width="1.6"')); Xb.push(za(Vb(Zb), Wb(0) - 26, String(_b + 1))); });
Nb.xs.forEach(function (Zb, _b) { if (Math.abs(Zb) < 1e-6 || Math.abs(Zb - Kb) < 1e-6) Xb.push(za(Vb(0) - 26, Wb(Zb), ca(_b))); });
l(Ib.M.barras).forEach(function (Zb) {
if (Zb.papel !== "contravento") return;
var _b = Ib.nos[Zb.i], $b = Ib.nos[Zb.j]; if (!_b || !$b || !i(Mb)) return;
if (_b.y < Mb - 1e-3 || $b.y < Mb - 1e-3) return;
Xb.push(ua(Vb(_b.z), Wb(_b.x), Vb($b.z), Wb($b.x), 'stroke="#2d6a9c" stroke-width="1.1"'));
});
if (j(Jb.aguas, 2) === 2) Xb.push(ua(Vb(0), Wb(Kb / 2), Vb(Lb), Wb(Kb / 2), 'stroke="#5b6774" stroke-width="0.6" stroke-dasharray="10 3 2 3"'));
var Yb = Wb(Kb) + 18;
Xb.push(ua(Vb(0), Yb, Vb(0) + 22, Yb, 'stroke="#1d2733" stroke-width="1.6"') + va(Vb(0) + 26, Yb + 3, "viga do pórtico", 'font-size="8"'));
Xb.push(ua(Vb(0) + 110, Yb, Vb(0) + 132, Yb, 'stroke="#9aa6b2" stroke-width="0.6"') + va(Vb(0) + 136, Yb + 3, "linha de terça", 'font-size="8"'));
Xb.push(ua(Vb(0) + 210, Yb, Vb(0) + 232, Yb, 'stroke="#2d6a9c" stroke-width="1.1"') + va(Vb(0) + 236, Yb + 3, "contraventamento (barra redonda, só tração)", 'font-size="8"'));
Xb.push("</svg>");
return Xb.join("");
}
function Fa(Ib) {
var Jb = Ib.L, Kb = j(Jb.Lt, NaN), Lb = j(Jb.H, NaN); if (!(Kb > 0 && Lb > 0)) return "";
var Mb = Ib.eixos, Nb = 640, Ob = 40, Pb = 40, Qb = 18, Rb = 46, Sb = Math.min((Nb - Ob - Pb) / Kb, 150 / Lb), Tb = Qb + Lb * Sb + Rb;
function Ub(Xb) { return Ob + Xb * Sb; } function Vb(Xb) { return Qb + (Lb - Xb) * Sb; }
var Wb = [sa(Nb, Tb, "Elevação da lateral esquerda (eixo A): travessas e contraventamento")];
k(Jb.travE).forEach(function (Xb) { Wb.push(ua(Ub(0), Vb(Xb), Ub(Kb), Vb(Xb), 'stroke="#9aa6b2" stroke-width="0.7"')); });
Wb.push(ua(Ub(0), Vb(Lb), Ub(Kb), Vb(Lb), 'stroke="#1d2733" stroke-width="1.2"'));
Wb.push(ua(Ub(0) - 10, Vb(0), Ub(Kb) + 10, Vb(0), 'stroke="#5b6774" stroke-width="0.6"'));
l(Ib.M.barras).forEach(function (Xb) {
if (Xb.papel !== "contravento") return;
var Yb = Ib.nos[Xb.i], Zb = Ib.nos[Xb.j]; if (!Yb || !Zb) return;
if (Math.abs(Yb.x) > 1e-3 || Math.abs(Zb.x) > 1e-3) return;
Wb.push(ua(Ub(Yb.z), Vb(Yb.y), Ub(Zb.z), Vb(Zb.y), 'stroke="#2d6a9c" stroke-width="1.1"'));
});
Mb.zs.forEach(function (Xb, Yb) {
Wb.push(ua(Ub(Xb), Vb(0), Ub(Xb), Vb(Lb), 'stroke="#1d2733" stroke-width="2"'));
Wb.push(ya([[Ub(Xb), Vb(0)], [Ub(Xb) - 4, Vb(0) + 6], [Ub(Xb) + 4, Vb(0) + 6]], 'fill="none" stroke="#1d2733" stroke-width="0.8"'));
Wb.push(za(Ub(Xb), Vb(0) + 20, String(Yb + 1)));
});
Wb.push(Ba(Ub(0) - 18, Vb(0), Vb(Lb), n(Lb, 2) + " m"));
Wb.push("</svg>");
return Wb.join("");
}
function Ga(Ib, Jb, Kb, Lb, Mb) {
var Nb = Ib.membros.filter(function (Yb) { return Yb.k === Jb && (Yb.papel === "pilar" || Yb.papel === "viga"); });
function Ob(Yb) { return Yb.papel === "pilar" ? (Yb.lado ? 3 : 0) : (/R$/.test(Yb.id) ? 2 : 1); }
Nb.sort(function (Yb, Zb) { return Ob(Yb) - Ob(Zb); });
var Pb = [], Qb = [];
Nb.forEach(function (Yb) { k(Yb.nos).forEach(function (Zb) { var _b = Ib.nos[Zb]; if (_b) { Pb.push(_b.x); Qb.push(_b.y); } }); });
if (!Pb.length) return null;
var Rb = Math.min.apply(null, Pb), Sb = Math.max.apply(null, Pb), Tb = Math.min.apply(null, Qb), Ub = Math.max.apply(null, Qb);
var Vb = Mb == null ? 50 : Mb, Wb = Math.min((Kb - 2 * Vb) / Math.max(1e-6, Sb - Rb), Lb / Math.max(1e-6, Ub - Tb));
var Xb = (Kb - (Sb - Rb) * Wb) / 2 - Rb * Wb;
return { mems: Nb, x0: Rb, x1: Sb, y0: Tb, y1: Ub, s: Wb, P: function (Yb, Zb, _b) { return [Xb + Yb * Wb, _b + (Ub - Zb) * Wb]; } };
}
function Ha(Ib, Jb, Kb, Lb) {
var Mb = "";
Jb.mems.forEach(function (Nb) { var Ob = k(Nb.nos).map(function (Pb) { return Ib.nos[Pb]; }).filter(Boolean).map(function (Pb) { return Jb.P(Pb.x, Pb.y, Kb); }); if (Ob.length > 1) Mb += xa(Ob, 'fill="none" ' + Lb); });
return Mb;
}
function Ia(Ib, Jb, Kb, Lb) {
var Mb = "";
Jb.mems.forEach(function (Nb) {
if (Nb.papel !== "pilar") return; var Ob = Ib.nos[k(Nb.nos)[0]]; if (!Ob) return; var Pb = Jb.P(Ob.x, Ob.y, Kb);
if (Lb) Mb += '<rect x="' + x(Pb[0] - 7) + '" y="' + x(Pb[1]) + '" width="14" height="4" fill="#9aa6b2"/>';
else Mb += ya([[Pb[0], Pb[1]], [Pb[0] - 5.5, Pb[1] + 8], [Pb[0] + 5.5, Pb[1] + 8]], 'fill="#ffffff" stroke="#1d2733" stroke-width="0.9"');
});
return Mb;
}
function Ja(Ib, Jb) {
var Kb = 640, Lb = Ga(Ib, Jb, Kb, 230, 70); if (!Lb) return "";
var Mb = Ib.L, Nb = 24, Ob = [sa(Kb, 24 + (Lb.y1 - Lb.y0) * Lb.s + 86, "Elevação do pórtico do eixo " + (Jb + 1))];
var Pb = m(Ib.par.geometria).base === "engastada";
Ob.push(ua(Lb.P(Lb.x0, 0, Nb)[0] - 30, Lb.P(0, 0, Nb)[1] + 9, Lb.P(Lb.x1, 0, Nb)[0] + 30, Lb.P(0, 0, Nb)[1] + 9, 'stroke="#9aa6b2" stroke-width="0.6"'));
Ob.push(Ha(Ib, Lb, Nb, 'stroke="#1d2733" stroke-width="3" stroke-linejoin="round"'));
Ob.push(Ia(Ib, Lb, Nb, Pb));
Lb.mems.forEach(function (Ub) {
var Vb = m(Ub.travamentos), Wb = Ib.nos[k(Ub.nos)[0]], Xb = Ib.nos[k(Ub.nos)[k(Ub.nos).length - 1]]; if (!Wb || !Xb) return;
var Yb = j(Ub.L, 0), Zb = (Xb.x - Wb.x) / Yb, _b = (Xb.y - Wb.y) / Yb;
if (Ub.papel === "viga") {
k(Vb.mais).forEach(function (ac) { var bc = Lb.P(Wb.x + Zb * ac, Wb.y + _b * ac, Nb); Ob.push('<rect x="' + x(bc[0] - 2.5) + '" y="' + x(bc[1] - 7) + '" width="5" height="5" fill="#5b6774"/>'); });
k(Ub.maosFrancesas).forEach(function (ac) { var bc = Lb.P(Wb.x + Zb * ac, Wb.y + _b * ac, Nb); Ob.push(ua(bc[0] - 5, bc[1] + 9, bc[0] + 2, bc[1] + 2, 'stroke="#2d6a9c" stroke-width="1.3"')); });
} else {
var $b = Ub.lado ? 1 : -1;
k(Vb.menos).forEach(function (ac) { var bc = Lb.P(Wb.x, Wb.y + ac, Nb); Ob.push('<rect x="' + x(bc[0] + $b * 4 - 2.5) + '" y="' + x(bc[1] - 2.5) + '" width="5" height="5" fill="#5b6774"/>'); });
k(Ub.maosFrancesas).forEach(function (ac) { var bc = Lb.P(Wb.x, Wb.y + ac, Nb); Ob.push(ua(bc[0] - $b * 2, bc[1], bc[0] - $b * 9, bc[1] - 6, 'stroke="#2d6a9c" stroke-width="1.3"')); });
}
});
Lb.mems.forEach(function (Ub) {
var Vb = Ib.nos[k(Ub.nos)[0]], Wb = Ib.nos[k(Ub.nos)[k(Ub.nos).length - 1]]; if (!Vb || !Wb) return;
var Xb = Lb.P(Vb.x, Vb.y, Nb), Yb = Lb.P(Wb.x, Wb.y, Nb), Zb = (Xb[0] + Yb[0]) / 2, _b = (Xb[1] + Yb[1]) / 2, $b = m(Ub.secao).nome || "";
if (Ub.papel === "pilar") Ob.push('<text x="' + x(Zb + (Ub.lado ? -9 : 9)) + '" y="' + x(_b) + '" font-size="8" text-anchor="middle" transform="rotate(-90 ' + x(Zb + (Ub.lado ? -9 : 9)) + " " + x(_b) + ')">' + p($b) + "</text>");
else { var ac = Math.atan2(Yb[1] - Xb[1], Yb[0] - Xb[0]) * 180 / Math.PI; if (ac > 90) ac -= 180; if (ac < -90) ac += 180; Ob.push('<text x="' + x(Zb) + '" y="' + x(_b + 21) + '" font-size="8" text-anchor="middle" transform="rotate(' + x(ac) + " " + x(Zb) + " " + x(_b + 21) + ')">' + p($b) + "</text>"); }
});
var Qb = Lb.P(Lb.x0, 0, Nb)[1], Rb = j(Mb.H, NaN);
Ob.push(Aa(Lb.P(Lb.x0, 0, Nb)[0], Lb.P(Lb.x1, 0, Nb)[0], Qb + 30, "vão " + n(Lb.x1 - Lb.x0, 2) + " m", Qb + 12));
if (i(Rb)) Ob.push(Ba(Lb.P(Lb.x0, 0, Nb)[0] - 34, Qb, Lb.P(Lb.x0, Rb, Nb)[1], "pé-direito " + n(Rb, 2) + " m", Lb.P(Lb.x0, 0, Nb)[0] - 6));
Ob.push(Ba(Lb.P(Lb.x1, 0, Nb)[0] + 38, Qb, Lb.P(Lb.x1, Lb.y1, Nb)[1], "cumeeira " + n(Lb.y1, 2) + " m", Lb.P(Lb.x1, 0, Nb)[0] + 6));
var Sb = Lb.P(Lb.x0 + (Lb.x1 - Lb.x0) * 0.22, (i(Rb) ? Rb : Lb.y1) + j(Mb.i, 0) * (Lb.x1 - Lb.x0) * 0.22, Nb);
Ob.push(va(Sb[0], Sb[1] - 12, "i = " + n(j(Mb.i, NaN) * 100, 1) + " %", 'text-anchor="middle" font-size="8.5" font-style="italic"'));
Ob.push(za(Lb.P(Lb.x0, 0, Nb)[0], Qb + 52, Ib.eixos.letra(Lb.x0)) + za(Lb.P(Lb.x1, 0, Nb)[0], Qb + 52, Ib.eixos.letra(Lb.x1)));
var Tb = Qb + 52;
Ob.push('<rect x="' + x(Kb / 2 - 150) + '" y="' + x(Tb - 4) + '" width="5" height="5" fill="#5b6774"/>' + va(Kb / 2 - 142, Tb + 1, "terça / travessa", 'font-size="8"'));
Ob.push(ua(Kb / 2 - 40, Tb + 3, Kb / 2 - 33, Tb - 4, 'stroke="#2d6a9c" stroke-width="1.3"') + va(Kb / 2 - 28, Tb + 1, "mão-francesa", 'font-size="8"'));
Ob.push((Pb ? '<rect x="' + x(Kb / 2 + 54) + '" y="' + x(Tb - 2) + '" width="12" height="4" fill="#9aa6b2"/>' : ya([[Kb / 2 + 60, Tb - 4], [Kb / 2 + 55.5, Tb + 3], [Kb / 2 + 64.5, Tb + 3]], 'fill="#ffffff" stroke="#1d2733" stroke-width="0.9"')) + va(Kb / 2 + 70, Tb + 1, Pb ? "base engastada" : "base rotulada", 'font-size="8"'));
Ob.push("</svg>");
return Ob.join("");
}
function Ka() { this.caixas = []; }
Ka.prototype.livre = function (Ib, Jb, Kb) {
for (var Lb = 0; Lb < this.caixas.length; Lb++) { var Mb = this.caixas[Lb]; if (Math.abs(Mb[0] - Ib) < (Mb[2] + Kb) / 2 + 3 && Math.abs(Mb[1] - Jb) < 10) return false; }
this.caixas.push([Ib, Jb, Kb]); return true;
};
function La(Ib, Jb, Kb) {
var Lb = 0, Mb = [];
Jb.forEach(function (Nb) {
if (!i(Nb.ymin) || !i(Nb.ymax)) { Nb.ymin = 0; Nb.ymax = 10; }
if (Nb.titulo) Mb.push(va(10, Lb + 13, Nb.titulo, 'font-size="9" font-weight="600"'));
var Ob = Lb + (Nb.titulo ? 28 : 8) - Nb.ymin;
Mb.push('<g transform="translate(0 ' + x(Ob) + ')">' + Nb.o.join("") + "</g>");
Lb = Ob + Nb.ymax + 14;
});
return sa(Ib, Lb, Kb) + Mb.join("") + "</svg>";
}
function Ma(Ib, Jb, Kb) {
var Lb = 640, Mb = Ga(Ib, Jb, Lb, 140, 74); if (!Mb) return "";
var Nb = [["N", "Esforço normal N (kN) — tração positiva", 1, "#2d6a9c", "#a3352b"], ["Vy", "Esforço cortante V (kN)", 1, "#5b6774", "#5b6774"], ["Mz", "Momento fletor M (kN·m) — desenhado do lado tracionado", -1, "#2d6a9c", "#2d6a9c"]];
var Ob = [], Pb = false;
Nb.forEach(function (Qb) {
var Rb = Qb[0], Sb = Qb[2], Tb = 0, Ub = [], Vb = [], Wb = { o: Vb, ymin: Infinity, ymax: -Infinity, titulo: Qb[1] };
function Xb(ac) { if (ac[1] < Wb.ymin) Wb.ymin = ac[1]; if (ac[1] > Wb.ymax) Wb.ymax = ac[1]; return ac; }
Mb.mems.forEach(function (ac) {
k(ac.nos).forEach(function (bc) { var cc = Ib.nos[bc]; if (cc) Xb(Mb.P(cc.x, cc.y, 0)); });
k(ac.segs).forEach(function (bc) {
var cc = Ib.barras[bc], dc = cc && pa(Ib, cc), ec = oa(Ib, Kb, bc);
if (!dc || !ec.length) return;
Ub.push({ m: ac, ax: dc, est: ec });
ec.forEach(function (fc) { var gc = j(fc[Rb], 0); if (Math.abs(gc) > Tb) Tb = Math.abs(gc); });
});
});
Ob.push(Wb);
Vb.push(Ha(Ib, Mb, 0, 'stroke="#9aa6b2" stroke-width="1.4"'));
if (!Ub.length) { Vb.push(va(Lb / 2, 40, "sem estações de esforço nesta combinação", 'text-anchor="middle" fill="#a3352b"')); Xb([0, 50]); return; }
Pb = true;
var Yb = Tb > 1e-9 ? 0.12 * (Mb.x1 - Mb.x0) / Tb : 0;
function Zb(ac, bc, cc) { return Xb(Mb.P(ac.ni.x + ac.ex[0] * bc + ac.ey[0] * Sb * cc * Yb, ac.ni.y + ac.ex[1] * bc + ac.ey[1] * Sb * cc * Yb, 0)); }
Ub.forEach(function (ac) {
var bc = [], cc = [], dc = 0;
ac.est.forEach(function (fc) { var gc = j(fc.x, 0), hc = j(fc[Rb], 0); dc += hc; bc.push(Zb(ac.ax, gc, 0)); cc.push(Zb(ac.ax, gc, hc)); });
var ec = dc >= 0 ? Qb[3] : Qb[4];
Vb.push(ya(bc.concat(cc.slice().reverse()), 'fill="' + ec + '" fill-opacity="0.16" stroke="none"'));
Vb.push(xa(cc, 'fill="none" stroke="' + ec + '" stroke-width="1"'));
});
Vb.push(Ha(Ib, Mb, 0, 'stroke="#1d2733" stroke-width="1.6"'));
var _b = new Ka(), $b = [];
Mb.mems.forEach(function (ac) {
var bc = [];
Ub.filter(function (dc) { return dc.m === ac; }).forEach(function (dc) { dc.est.forEach(function (ec) { bc.push({ ax: dc.ax, x: j(ec.x, 0), v: j(ec[Rb], 0) }); }); });
if (!bc.length) return;
var cc = bc[0];
bc.forEach(function (dc) { if (Math.abs(dc.v) > Math.abs(cc.v)) cc = dc; });
$b.push(bc[0], bc[bc.length - 1]);
if (Math.abs(cc.v) > 1.05 * Math.max(Math.abs(bc[0].v), Math.abs(bc[bc.length - 1].v)) + 1e-9) $b.push(cc);
});
$b.sort(function (ac, bc) { return Math.abs(bc.v) - Math.abs(ac.v); }).forEach(function (ac) {
if (Math.abs(ac.v) < 0.01 * Tb) return;
var bc = Zb(ac.ax, ac.x, ac.v), cc = ac.v * Sb >= 0 ? 1 : -1, dc = bc[0] + ac.ax.ey[0] * cc * 10, ec = bc[1] - ac.ax.ey[1] * cc * 10 + 3, fc = n(ac.v, 1);
if (!_b.livre(dc, ec, fc.length * 4.4)) return;
Vb.push(va(dc, ec, fc, 'text-anchor="middle" font-size="7.5"' + ta)); Xb([dc, ec - 8]); Xb([dc, ec + 3]);
});
});
return Pb ? La(Lb, Ob, "Diagramas de esforços do pórtico do eixo " + (Jb + 1) + " — " + Kb) : "";
}
function Na(Ib, Jb, Kb) {
var Lb = 640, Mb = Ga(Ib, Jb, Lb, 200, 90); if (!Mb) return "";
var Nb = Ib.an[Kb]; if (!Nb || typeof Nb !== "object") return "";
var Ob = [], Pb = 0;
Mb.mems.forEach(function ($b) { k($b.segs).forEach(function (ac) { var bc = Ib.barras[ac], cc = bc && pa(Ib, bc), dc = oa(Ib, Kb, ac); if (cc && dc.length) { Ob.push({ ax: cc, est: dc }); dc.forEach(function (ec) { var fc = k(ec.u); var gc = Math.sqrt(Math.pow(j(fc[0], 0), 2) + Math.pow(j(fc[1], 0), 2)); if (gc > Pb) Pb = gc; }); } }); });
if (!Ob.length || !(Pb > 0)) return "";
var Qb = 0.07 * (Mb.x1 - Mb.x0) / Pb, Rb = [], Sb = { o: Rb, ymin: Infinity, ymax: -Infinity, titulo: "" };
function Tb($b) { if ($b[1] < Sb.ymin) Sb.ymin = $b[1]; if ($b[1] > Sb.ymax) Sb.ymax = $b[1]; return $b; }
Mb.mems.forEach(function ($b) { k($b.nos).forEach(function (ac) { var bc = Ib.nos[ac]; if (bc) Tb(Mb.P(bc.x, bc.y, 0)); }); });
Rb.push(Ha(Ib, Mb, 0, 'stroke="#c9d2dc" stroke-width="1.6" stroke-dasharray="4 2"'));
Ob.forEach(function ($b) {
var ac = $b.est.map(function (bc) { var cc = k(bc.u), dc = j(bc.x, 0); return Tb(Mb.P($b.ax.ni.x + $b.ax.ex[0] * dc + j(cc[0], 0) * Qb, $b.ax.ni.y + $b.ax.ex[1] * dc + j(cc[1], 0) * Qb, 0)); });
Rb.push(xa(ac, 'fill="none" stroke="#2d6a9c" stroke-width="2"'));
});
Rb.push(Ia(Ib, Mb, 0, m(Ib.par.geometria).base === "engastada")); Tb([0, (Mb.y1 - Mb.y0) * Mb.s + 10]);
var Ub = m(Nb.desloc);
Mb.mems.forEach(function ($b) {
if ($b.papel !== "pilar") return;
var ac = k($b.nos)[k($b.nos).length - 1], bc = Ib.nos[ac], cc = k(Ub[ac]); if (!bc || !cc.length) return;
var dc = Mb.P(bc.x + j(cc[0], 0) * Qb, bc.y + j(cc[1], 0) * Qb, 0), ec = dc[0] + ($b.lado ? -10 : 10), fc = dc[1] + 16;
Rb.push(va(ec, fc, "ux = " + n(j(cc[0], NaN) * 1000, 1) + " mm", 'font-size="8" text-anchor="' + ($b.lado ? "end" : "start") + '"' + ta)); Tb([ec, fc + 3]);
});
var Vb = null; Mb.mems.forEach(function ($b) { if ($b.papel !== "viga") return; k($b.nos).forEach(function (ac) { var bc = Ib.nos[ac]; if (bc && (!Vb || bc.y > Vb.y)) Vb = bc; }); });
if (Vb && k(Ub[Vb.id]).length) {
var Wb = k(Ub[Vb.id]), Xb = Mb.P(Vb.x + j(Wb[0], 0) * Qb, Vb.y + j(Wb[1], 0) * Qb, 0), Yb = j(Wb[1], 0) > 0, Zb = Yb ? Xb[1] - 9 : Xb[1] + 16;
Rb.push(va(Xb[0], Zb, "uy = " + n(j(Wb[1], NaN) * 1000, 1) + " mm", 'font-size="8" text-anchor="middle"' + ta)); Tb([Xb[0], Zb - 9]); Tb([Xb[0], Zb + 3]);
}
var _b = Sb.ymax + 14; Rb.push(va(10, _b, "Deslocamentos ampliados " + n(Qb, 0) + " vezes; tracejado: posição indeformada.", 'font-size="8" fill="#5b6774"')); Tb([10, _b + 3]);
return La(Lb, [Sb], "Deformada do pórtico do eixo " + (Jb + 1) + " — " + Kb);
}
function Oa(Ib, Jb) { var Kb = Ib.segMem[Jb.id]; if (Kb) return Kb.papel; if (Jb.papel === "contravento") return "contravento"; return Jb.semPeso ? "escora" : "outra"; }
var Pa = { pilar: ["#1d2733", 1.7], viga: ["#1d2733", 1.7], tapamento: ["#3f5568", 1.2], escora: ["#b3bdc7", 0.55], contravento: ["#2d6a9c", 0.8], outra: ["#5b6774", 0.8] };
function Qa(Ib) { return !i(Ib) ? "#b3bdc7" : Ib > 1 ? "#b3261e" : Ib > 0.8 ? "#1f4f78" : Ib > 0.5 ? "#4f86b8" : "#a9c6e0"; }
function Ra(Ib, Jb) {
Jb = Jb || {};
var Kb = Jb.largura || 640, Lb = Jb.alturaMax || 340, Mb = 14;
var Nb = 36 * Math.PI / 180, Ob = 24 * Math.PI / 180, Pb = Math.cos(Nb), Qb = Math.sin(Nb), Rb = Math.cos(Ob), Sb = Math.sin(Ob);
function Tb(mc, nc, oc) { var pc = oc * Qb + mc * Pb; return [oc * Pb - mc * Qb, -nc * Rb - pc * Sb]; }
var Ub = l(Ib.M.barras).filter(function (mc) { return Ib.nos[mc.i] && Ib.nos[mc.j]; }); if (!Ub.length) return "";
var Vb = Jb.desloc ? m(Jb.desloc) : null, Wb = 0;
if (Vb) { var Xb = j(Ib.L.vao, 1), Yb = j(Ib.L.Lt, 1), Zb = 0; Object.keys(Vb).forEach(function (mc) { var nc = k(Vb[mc]); var oc = Math.sqrt(Math.pow(j(nc[0], 0), 2) + Math.pow(j(nc[1], 0), 2) + Math.pow(j(nc[2], 0), 2)); if (oc > Zb) Zb = oc; }); Wb = Zb > 0 ? 0.06 * Math.max(Xb, Yb) / Zb : 0; }
function _b(mc, nc) { var oc = Ib.nos[mc], pc = nc && Vb ? k(Vb[mc]) : []; return Tb(oc.x + j(pc[0], 0) * Wb, oc.y + j(pc[1], 0) * Wb, oc.z + j(pc[2], 0) * Wb); }
var $b = Infinity, ac = -Infinity, bc = Infinity, cc = -Infinity;
Ub.forEach(function (mc) { [_b(mc.i, false), _b(mc.j, false)].concat(Vb ? [_b(mc.i, true), _b(mc.j, true)] : []).forEach(function (nc) { $b = Math.min($b, nc[0]); ac = Math.max(ac, nc[0]); bc = Math.min(bc, nc[1]); cc = Math.max(cc, nc[1]); }); });
var dc = Jb.legenda ? 26 : 6, ec = Math.min((Kb - 2 * Mb) / Math.max(1e-6, ac - $b), (Lb - 2 * Mb - dc) / Math.max(1e-6, cc - bc));
var fc = (cc - bc) * ec + 2 * Mb + dc, gc = (Kb - (ac - $b) * ec) / 2;
function hc(mc) { return [gc + (mc[0] - $b) * ec, dc + Mb + (mc[1] - bc) * ec]; }
var ic = { escora: 0, outra: 1, contravento: 2, tapamento: 3, viga: 4, pilar: 5 };
Ub.sort(function (mc, nc) { return (ic[Oa(Ib, mc)] || 0) - (ic[Oa(Ib, nc)] || 0); });
var jc = [sa(Kb, fc, Jb.titulo || "Perspectiva do modelo")];
Ub.forEach(function (mc) {
var nc = Oa(Ib, mc), oc = Pa[nc] || Pa.outra, pc = oc[0], qc = oc[1];
if (Jb.modo === "aproveitamento") { var rc = Ib.segMem[mc.id]; pc = rc ? Qa(j(m(Ib.res[rc.id]).razao, NaN)) : "#c9d2dc"; qc = rc ? (rc.papel === "tapamento" ? 1.6 : 2) : 0.5; }
if (Jb.modo === "flambagem") { pc = "#c9d2dc"; qc = Math.min(qc, 0.8); }
var sc = hc(_b(mc.i, false)), tc = hc(_b(mc.j, false));
jc.push(ua(sc[0], sc[1], tc[0], tc[1], 'stroke="' + pc + '" stroke-width="' + qc + '" stroke-linecap="round"'));
});
if (Jb.modo === "flambagem" && Vb) Ub.forEach(function (mc) { var nc = hc(_b(mc.i, true)), oc = hc(_b(mc.j, true)), pc = Oa(Ib, mc), qc = pc === "escora" || pc === "contravento"; jc.push(ua(nc[0], nc[1], oc[0], oc[1], 'stroke="' + (qc ? "#9dbad6" : "#2d6a9c") + '" stroke-width="' + (qc ? 0.5 : 1.5) + '" stroke-linecap="round"')); });
if (Jb.apoios) l(Ib.M.apoios).forEach(function (mc) { if (!Ib.nos[mc.no]) return; var nc = hc(_b(mc.no, false)); jc.push(ya([[nc[0], nc[1]], [nc[0] - 3.5, nc[1] + 6], [nc[0] + 3.5, nc[1] + 6]], 'fill="#ffffff" stroke="#1d2733" stroke-width="0.7"')); });
if (Jb.legenda) {
var kc = Jb.modo === "aproveitamento" ? [["#a9c6e0", "≤ 0,50"], ["#4f86b8", "0,50 a 0,80"], ["#1f4f78", "0,80 a 1,00"], ["#b3261e", "> 1,00 (não atende)"], ["#c9d2dc", "não verificadas aqui"]]
: [["#1d2733", "pilares e vigas"], ["#3f5568", "colunas de tapamento"], ["#b3bdc7", "terças e travessas (escoras)"], ["#2d6a9c", "contraventamento"]];
var lc = Mb;
kc.forEach(function (mc) { jc.push('<rect x="' + x(lc) + '" y="8" width="14" height="5" fill="' + mc[0] + '"/>' + va(lc + 18, 13, mc[1], 'font-size="8"')); lc += 26 + mc[1].length * 4.6; });
}
jc.push("</svg>");
return jc.join("");
}
function Sa(Ib) { if (!i(Ib)) return "#ffffff"; if (Ib < 0) { var Jb = Math.min(1, -Ib / 1.5); return "rgb(" + Math.round(236 - 80 * Jb) + "," + Math.round(242 - 55 * Jb) + "," + Math.round(248 - 30 * Jb) + ")"; } var Kb = Math.min(1, Ib / 1.0); return "rgb(" + Math.round(250 - 20 * Kb) + "," + Math.round(238 - 70 * Kb) + "," + Math.round(226 - 110 * Kb) + ")"; }
function Ta(Ib, Jb, Kb) {
var Lb = m(Jb.geometria), Mb = j(Lb.a, NaN), Nb = j(Lb.b, NaN); if (!(Mb > 0 && Nb > 0)) return "";
var Ob = k(m(m(Jb.zonas).cobertura)[Kb]), Pb = m(m(m(Jb.zonas).paredes)[Kb]);
var Qb = 640, Rb = 96, Sb = 96, Tb = 74, Ub = 74, Vb = Math.min((Qb - Rb - Sb) / Mb, 210 / Nb), Wb = Tb + Nb * Vb + Ub, Xb = 22;
function Yb(dc) { return Rb + dc * Vb; } function Zb(dc) { return Tb + dc * Vb; }
var _b = [sa(Qb, Wb, "Zonas de pressão externa — vento " + Kb + "°")];
l(Ob).forEach(function (dc) {
var ec = j(dc.x0, 0), fc = j(dc.x1, 0), gc = j(dc.z0, 0), hc = j(dc.z1, 0);
_b.push('<rect x="' + x(Yb(gc)) + '" y="' + x(Zb(ec)) + '" width="' + x((hc - gc) * Vb) + '" height="' + x((fc - ec) * Vb) + '" fill="' + Sa(j(dc.cpe, NaN)) + '" stroke="#5b6774" stroke-width="0.5"/>');
_b.push(va(Yb((gc + hc) / 2), Zb((ec + fc) / 2) - 1, String(dc.zona || ""), 'text-anchor="middle" font-size="8.5" font-weight="600"'));
_b.push(va(Yb((gc + hc) / 2), Zb((ec + fc) / 2) + 10, n(j(dc.cpe, NaN), 2), 'text-anchor="middle" font-size="8"'));
});
_b.push('<rect x="' + x(Yb(0)) + '" y="' + x(Zb(0)) + '" width="' + x(Mb * Vb) + '" height="' + x(Nb * Vb) + '" fill="none" stroke="#1d2733" stroke-width="1"/>');
function $b(dc) {
l(Pb[dc]).forEach(function (ec) {
var fc = j(ec.s0, 0), gc = j(ec.s1, 0), hc, ic;
if (dc === "esquerda") hc = [Yb(fc), Zb(0) - Xb - 3, (gc - fc) * Vb, Xb];
else if (dc === "direita") hc = [Yb(fc), Zb(Nb) + 3, (gc - fc) * Vb, Xb];
else if (dc === "frente") hc = [Yb(0) - Xb - 3, Zb(fc), Xb, (gc - fc) * Vb];
else hc = [Yb(Mb) + 3, Zb(fc), Xb, (gc - fc) * Vb];
_b.push('<rect x="' + x(hc[0]) + '" y="' + x(hc[1]) + '" width="' + x(hc[2]) + '" height="' + x(hc[3]) + '" fill="' + Sa(j(ec.cpe, NaN)) + '" stroke="#5b6774" stroke-width="0.5"/>');
ic = String(ec.zona || "") + " " + n(j(ec.cpe, NaN), 1);
var jc = hc[0] + hc[2] / 2, kc = hc[1] + hc[3] / 2;
if (dc === "frente" || dc === "fundo") _b.push('<text x="' + x(jc) + '" y="' + x(kc) + '" text-anchor="middle" font-size="7.5" transform="rotate(-90 ' + x(jc) + " " + x(kc) + ')" dy="3">' + p(ic) + "</text>");
else _b.push(va(jc, kc + 3, ic, 'text-anchor="middle" font-size="7.5"'));
});
}
["esquerda", "direita", "frente", "fundo"].forEach($b);
_b.push(va(Yb(Mb / 2), Zb(0) - Xb - 9, ea(Ib, "esquerda"), 'text-anchor="middle" font-size="8" fill="#5b6774"'));
_b.push(va(Yb(Mb / 2), Zb(Nb) + Xb + 15, ea(Ib, "direita"), 'text-anchor="middle" font-size="8" fill="#5b6774"'));
_b.push('<text x="' + x(Yb(0) - Xb - 9) + '" y="' + x(Zb(Nb / 2)) + '" text-anchor="middle" font-size="8" fill="#5b6774" transform="rotate(-90 ' + x(Yb(0) - Xb - 9) + " " + x(Zb(Nb / 2)) + ')">' + p(ea(Ib, "frente")) + "</text>");
_b.push('<text x="' + x(Yb(Mb) + Xb + 13) + '" y="' + x(Zb(Nb / 2)) + '" text-anchor="middle" font-size="8" fill="#5b6774" transform="rotate(90 ' + x(Yb(Mb) + Xb + 13) + " " + x(Zb(Nb / 2)) + ')">' + p(ea(Ib, "fundo")) + "</text>");
var ac = [], bc = j(Kb, 0);
for (var cc = 1; cc <= 3; cc++) {
if (bc === 0) ac.push([Yb(0) - Xb - 52, Zb(Nb * cc / 4), Yb(0) - Xb - 22, Zb(Nb * cc / 4)]);
else if (bc === 180) ac.push([Yb(Mb) + Xb + 52, Zb(Nb * cc / 4), Yb(Mb) + Xb + 22, Zb(Nb * cc / 4)]);
else if (bc === 90) ac.push([Yb(Mb * cc / 4), Zb(0) - Xb - 46, Yb(Mb * cc / 4), Zb(0) - Xb - 18]);
else ac.push([Yb(Mb * cc / 4), Zb(Nb) + Xb + 46, Yb(Mb * cc / 4), Zb(Nb) + Xb + 22]);
}
ac.forEach(function (dc) {
var ec = Math.atan2(dc[3] - dc[1], dc[2] - dc[0]), fc = [dc[2] - 7 * Math.cos(ec - 0.45), dc[3] - 7 * Math.sin(ec - 0.45)], gc = [dc[2] - 7 * Math.cos(ec + 0.45), dc[3] - 7 * Math.sin(ec + 0.45)];
_b.push(ua(dc[0], dc[1], dc[2], dc[3], 'stroke="#2d6a9c" stroke-width="1.4"') + ya([[dc[2], dc[3]], fc, gc], 'fill="#2d6a9c"'));
});
_b.push(va(8, 14, "Vento " + bc + "°", 'font-size="10" font-weight="600" fill="#2d6a9c"'));
_b.push(va(8, 27, "cpe por zona (− sucção, + sobrepressão)", 'font-size="8" fill="#5b6774"'));
_b.push("</svg>");
return _b.join("");
}
function Ua(Ib, Jb, Kb) {
var Lb = Ib.L, Mb = m(Ib.par.geometria), Nb = j(Lb.vao, NaN), Ob = j(Lb.Lt, NaN), Pb = j(Lb.H, NaN), Qb = j(Lb.i, NaN), Rb = j(Lb.aguas, 2);
var Sb = k(Lb.zs).length, Tb = j(Lb.esp, NaN), Ub = Rb === 2 ? Pb + Qb * Nb / 2 : Pb + Qb * Nb, Vb = Mb.base === "engastada";
var Wb = !Mb.tipoPortico || Mb.tipoPortico === "alma-cheia" ? "pórticos de alma cheia" : "pórticos (" + v(Mb.tipoPortico) + ")";
var Xb = "<p>Este memorial apresenta as ações, a análise estrutural e o dimensionamento da estrutura metálica principal de um galpão em " + Wb +
", com " + Sb + " pórticos espaçados de " + o(Tb, 2, "m") + ", vão de " + o(Nb, 2, "m") + ", comprimento de " + o(Ob, 2, "m") +
" e pé-direito de " + o(Pb, 2, "m") + " até o beiral, cobertura em " + (Rb === 2 ? "duas águas" : "uma água") + " com inclinação de " + o(Qb * 100, 1, "%") +
" e bases " + (Vb ? "engastadas" : "rotuladas") + ". " + Wa(Ib) + "</p>";
var Yb = {}; l(Ib.r.decisoes).forEach(function (kc) { if (!Yb[kc.tema]) Yb[kc.tema] = kc; });
function Zb(kc) { return Yb[kc] ? v(H(Yb[kc].decisao), "decisão " + kc) : "—"; }
var _b = [
["Vão (eixo a eixo dos pilares)", o(Nb, 2, "m")], ["Comprimento", o(Ob, 2, "m")], ["Pé-direito (até o beiral)", o(Pb, 2, "m")],
["Altura da cumeeira", o(Ub, 2, "m")], ["Inclinação da cobertura", o(Qb * 100, 1, "%") + " (" + o(Math.atan(Qb) * 180 / Math.PI, 2, "°") + ")"],
["Águas", Rb === 2 ? "duas" : "uma"], ["Pórticos", Zb("Pórticos")], ["Área em planta", o(Nb * Ob, 2, "m²")],
["Bases dos pilares", Vb ? "engastadas" : "rotuladas"], ["Terças", Zb("Terças")], ["Travessas laterais", Zb("Travessas de fechamento")],
["Colunas de tapamento", Zb("Colunas de tapamento")], ["Contraventamento", Zb("Contraventamento")], ["Mãos-francesas", Zb("Mãos-francesas")]
].map(function (kc) { return W([U(kc[0]), U(kc[1])]); });
Xb += Jb.tab("Características gerais", ["Item", "Valor"], _b, { classe: "ficha" });
var $b = m(Ib.G.grupos), ac = [];
["pilar", "viga", "tapamento"].forEach(function (kc) {
var lc = m($b[kc]); if (!lc.perfil) return;
var mc = Ib.membros.filter(function (pc) { return pc.grupo === kc; }), nc = 0; mc.forEach(function (pc) { nc += j(pc.L, 0); });
var oc = mc.length ? m(mc[0].secao) : {};
ac.push(W([U(J[kc]), U(v(lc.perfil)), U(v(m(lc.aco).id) + " (fy = " + o(j(m(lc.aco).fy, NaN), 0, "MPa") + ")"), V(n(j(oc.massa, NaN), 1)), V(String(mc.length)), V(n(nc, 2))]));
});
var bc = m(m(Ib.G.secoes).contravento), cc = m($b.contravento);
if (bc.nome) { var dc = k(cc.barras).length, ec = 0; k(cc.barras).forEach(function (kc) { var lc = Ib.barras[kc]; if (lc) ec += j(ia(Ib, lc), 0); }); ac.push(W([U(J.contravento), U(v(bc.nome)), U(v(m(cc.aco).id) + " (fy = " + o(j(m(cc.aco).fy, NaN), 0, "MPa") + ")"), V(n(j(bc.massa, NaN), 2)), V(String(dc)), V(n(ec, 2))])); }
Xb += Jb.tab("Perfis adotados na estrutura principal", ["Grupo", "Perfil", "Aço", X("Massa (kg/m)"), X("Peças"), X("Comprimento total (m)")], ac);
var fc = m(Ib.par.fechamentos), gc = m(Ib.par.cobertura), hc = [];
["esquerda", "direita", "frente", "fundo"].forEach(function (kc) {
var lc = m(fc[kc]), mc = lc.tipo || "—", nc = { aberto: "aberta (sem fechamento)", telha: "telha", alvenaria: "alvenaria", premoldado: "painel pré-moldado" }[mc] || v(mc);
if (mc === "misto") nc = "alvenaria até " + o(j(lc.alturaAlvenaria, 3), 2, "m") + " e telha acima";
hc.push(W([U(ea(Ib, kc)), U(nc)]));
});
hc.push(W([U("Cobertura"), U(v(gc.telhaNome || "telha") + (i(j(gc.telhaVaoMax, NaN)) ? "; vão máximo entre apoios na carga do projeto: " + o(j(gc.telhaVaoMax, NaN), 2, "m") : ""))]));
Xb += Jb.tab("Fechamentos e cobertura", ["Face", "Fechamento"], hc);
Xb += Xa(Ib, Jb, Kb);
var ic = m(Ib.op.imagens);
if (B(ic.perspectiva)) Xb += Jb.fig('<img src="' + p(ic.perspectiva) + '" alt="Perspectiva da estrutura">', "Perspectiva da estrutura (imagem do modelo 3D do sistema).");
Xb += Jb.fig(Ra(Ib, { titulo: "Perspectiva do modelo da estrutura", legenda: true }), "Perspectiva do modelo de cálculo: pórticos, colunas de tapamento, terças e travessas (escoras) e contraventamento.");
Xb += Jb.fig(Da(Ib), "Planta de locação dos pilares e das colunas de tapamento, com os eixos de projeto (cotas em metros, eixo a eixo).");
var jc = Math.floor(k(Lb.zs).length / 2);
Xb += Jb.fig(Ja(Ib, jc), "Elevação do pórtico típico (eixo " + (jc + 1) + "), com terças, travessas e mãos-francesas definidas pelo cálculo (cotas em metros).");
return Xb;
}
function Va(Ib) {
var Jb = m(Ib && Ib.tercas); if (!l(Jb.verificacoes).length) return false;
return /concentrad|1 kN/i.test(JSON.stringify(l(Jb.verificacoes).map(function (Kb) { return [Kb.nome, Kb.item]; })) + JSON.stringify(l(Jb.combinacoes)));
}
function Wa(Ib) {
var Jb = Ib.r, Kb = ["os pilares", "as vigas de cobertura", "as colunas de tapamento dos oitões", "o contraventamento"], Lb = [];
if (Jb.tercas) Kb.push("as terças"); else Lb.push("terças");
if (Jb.travessas) Kb.push("as travessas de fechamento"); else Lb.push("travessas");
if (Jb.ligacoes && l(Jb.ligacoes.lista).length) Kb.push("as ligações (" + l(Jb.ligacoes.lista).map(function (Nb) { return I(String(Nb.nome || "")).replace(/\s*\(.*\)$/, ""); }).join(", ") + ")"); else Lb.push("ligações e placas de base");
Lb.push("mãos-francesas");
function Mb(Nb) { return Nb.length > 1 ? Nb.slice(0, -1).join(", ") + " e " + Nb[Nb.length - 1] : Nb.join(""); }
return "Este memorial dimensiona " + Mb(Kb) + ", com a análise, as verificações e os passos de cálculo de cada um. " + H(Mb(Lb)) + " não fazem parte deste cálculo (" + P("avisos") + ".4).";
}
function Xa(Ib, Jb, Kb) {
var Lb = m(Ib.op.fechamentos), Mb = "";
[["telha", "Telha da cobertura"], ["paredes", "Fechamento das paredes"]].forEach(function (Nb) {
var Ob = m(Lb[Nb[0]]); if (!Ob.modelo && !Ob.fabricante) return;
var Pb = [];
function Qb(_b, $b) { if ($b != null && $b !== "") Pb.push(W([U(_b), U($b)])); }
Qb("Fabricante", v(Ob.fabricante)); Qb("Modelo", v(Ob.modelo));
if (i(j(Ob.espessura_mm, NaN))) Qb("Espessura", o(j(Ob.espessura_mm, NaN), 2, "mm"));
if (Ob.revestimento) Qb("Revestimento", v(Ob.revestimento));
if (i(j(Ob.peso_kN_m2, NaN))) Qb("Peso próprio", o(j(Ob.peso_kN_m2, NaN), 4, "kN/m²") + (Ob.peso_obs ? ' <span class="nota">(' + v(Ob.peso_obs) + ")</span>" : ""));
else if (Ob.peso_obs) Qb("Peso próprio", '<span class="nota">' + v(Ob.peso_obs) + "</span>");
if (i(j(Ob.largura_util_m, NaN))) Qb("Largura útil", o(j(Ob.largura_util_m, NaN), 3, "m"));
if (i(j(Ob.altura_onda_mm, NaN))) Qb("Altura da onda", o(j(Ob.altura_onda_mm, NaN), 0, "mm"));
if (i(j(Ob.inclinacao_min_pct, NaN))) {
var Rb = j(Ob.inclinacao_min_pct, NaN), Sb = j(Ib.L.i, NaN) * 100, Tb = !(Sb < Rb - 1e-9);
Qb("Inclinação mínima do fabricante", o(Rb, 1, "%") + (Nb[0] === "telha" && i(Sb) ? " — adotada " + o(Sb, 1, "%") + ": " + $(Tb) : ""));
if (Nb[0] === "telha" && !Tb) Jb.aviso("Inclinação da cobertura (" + n(Sb, 1) + " %) abaixo da mínima recomendada pelo fabricante da telha (" + n(Rb, 1) + " %).");
}
var Ub = Ya(Ib, Ob.fonte); if (Ub || Ob.pagina != null) Qb("Fonte", (Ub || "catálogo do fabricante") + (Ob.pagina != null ? ", p. " + v(Ob.pagina) : ""));
Mb += Jb.tab(Nb[1] + " — dados do catálogo do fabricante", ["Item", "Valor"], Pb, { classe: "ficha" });
var Vb = m(Ob.tabela_tecnica);
if (k(Vb.vaos_m).length && l(Vb.linhas).length) {
var Wb = Nb[0] === "telha" ? j(m(Ib.par.cobertura).telhaVaoMax, NaN) : NaN;
var Xb = "<tr><th>Condição</th>" + Vb.vaos_m.map(function (_b) { return '<th class="n' + (i(Wb) && Math.abs(j(_b, NaN) - Wb) < 1e-6 ? " sel" : "") + '">' + n(j(_b, NaN), 2) + "</th>"; }).join("") + "</tr>";
var Yb = l(Vb.linhas).map(function (_b) { return W([U(v(_b.condicao))].concat(k(_b.valores).map(function ($b, ac) { return U($b == null ? "—" : n(j($b, NaN), 0), "n" + (i(Wb) && Math.abs(j(Vb.vaos_m[ac], NaN) - Wb) < 1e-6 ? " sel" : "")); }))); });
Mb += Jb.tab(v(Vb.tipo || "Tabela técnica do fabricante") + " — vãos entre apoios (m)" + (i(Wb) ? "; coluna destacada: vão adotado entre terças" : ""), Xb, Yb, { nota: k(Ob.tabela_tecnica_notas).map(function (_b) { return v(_b); }).join("<br>") });
} else if (k(Vb.colunas).length && k(Vb.linhas).length) {
Mb += Jb.tab("Tabela técnica do fabricante", Vb.colunas.map(function (_b) { return v(_b); }), k(Vb.linhas).map(function (_b) { return W(k(_b).map(function ($b) { return typeof $b === "number" ? V(n($b, $b % 1 === 0 ? 0 : 2)) : U($b == null ? "—" : v($b)); })); }), { nota: k(Ob.tabela_tecnica_notas).map(function (_b) { return v(_b); }).join("<br>") });
}
var Zb = l(Ob.imagens).filter(function (_b) { return B(_b.src || _b.dataUrl || _b.url); });
if (Zb.length) Mb += Jb.fig('<div class="par">' + Zb.map(function (_b) { return '<img src="' + p(_b.src || _b.dataUrl || _b.url) + '" alt="' + p(_b.o_que_mostra || Ob.modelo || "") + '">'; }).join("") + "</div>",
v(Ob.fabricante) + " — " + v(Ob.modelo) + ": " + Zb.map(function (_b) { return v(_b.o_que_mostra || "imagem do catálogo"); }).join("; ") + " (catálogo do fabricante" + (Zb[0].pagina != null ? ", p. " + v(Zb[0].pagina) : "") + ").");
});
return Mb;
}
function Ya(Ib, Jb) {
if (!Jb) return "";
var Kb = l(Ib.op.fontes).filter(function (Lb) { return Lb.id === Jb; })[0];
return Kb ? v(Kb.titulo) + (C(Kb.url) ? " — " + D(Kb.url, "link") : "") : v(Jb);
}
function Za(Ib) {
var Jb = {}, Kb = {};
function Lb(Nb, Ob) {
var Pb = /NBR 8800:(\d{4}),?\s*([^—|]*)/.exec(String(Nb || "")); if (!Pb) return;
var Qb = Ob || s(Pb[2]).split(";")[0].trim().replace(/[;,.]$/, ""); if (!Qb) return;
var Rb = /^(\d+(?:\.\d+)*|Anexo [A-Z]|Tabelas? [A-Z]?\.?\d*(?:\.\d+)?(?: e \d+)?)/.exec(Qb); if (!Rb) return;
var Sb = Pb[1] + "|" + Rb[1]; if (Kb[Sb]) return; Kb[Sb] = true;
(Jb[Pb[1]] = Jb[Pb[1]] || []).push(Qb);
}
Object.keys(Ib.res).forEach(function (Nb) { l(m(Ib.res[Nb]).verificacoes).forEach(function (Ob) { Lb(Ob.item); }); });
l(m(m(Ib.r.contravento).verificacao).verificacoes).forEach(function (Nb) { Lb(Nb.item); });
l(Ib.r.servico).forEach(function (Nb) { Lb(Nb.ref); });
l(Ib.r.decisoes).forEach(function (Nb) { Lb(Nb.motivo); });
var Mb = m(Ib.r.ligacoes); Object.keys(Mb).forEach(function (Nb) { l(m(Mb[Nb]).verificacoes).forEach(function (Ob) { Lb(Ob.item); }); });
[Ib.r.tercas, m(Ib.r.travessas).lateral, m(Ib.r.travessas).oitao].forEach(function (Nb) { l(m(Nb).verificacoes).forEach(function (Ob) { Lb(Ob.item); }); });
if (Ib.Car && Ib.Car.EDICAO) Lb(Ib.Car.EDICAO, "Tabelas 1 e 2 (γf e ψ)");
if (Ib.Mat && Ib.Mat.GAMA) Lb(Ib.Mat.GAMA.fonte, "Tabela 3 (γa1, γa2)");
if (Ib.Mat && Ib.Mat.CONST) Lb(Ib.Mat.CONST.fonte, "4.5.2.9 (E, G, ν, β)");
return Jb;
}
function _a(Ib, Jb) {
var Kb = Za(Ib), Lb = Ib.vento, Mb = !!(Ib.r.tercas || Ib.r.travessas), Nb = Kb["2024"] || [], Ob = Kb["2008"] || [];
var Pb = (Nb.length ? "Revisão de 2024 nos itens que ela alterou e que este cálculo usa: " + Nb.map(function (_b) { return v(_b); }).join("; ") + ". " : "") +
(Ob.length ? "Demais verificações pelas expressões da edição de 2008: " + Ob.map(function (_b) { return v(_b); }).join("; ") + "." : "") +
" A edição de cada expressão está no passo correspondente da " + Q("dimensionamento") + "; o que difere da revisão de 2024 está declarado nas premissas (" + Q("avisos") + ").";
var Qb = {
"NBR 8800": Pb,
"NBR 8681": "Combinações últimas normais e de serviço (raras e quase permanentes), com γf e ψ das Tabelas 1 e 2 da NBR 8800 para estruturas de aço — comparados com a revisão de 2024 na " + Q("combinacoes") + ".",
"NBR 6120": "Peso específico do aço (Tabela 1); sobrecarga de cobertura (" + v(m(Ib.r.sobrecarga).referencia || "6.4") + "); instalações e forros como ações permanentes (6.4).",
"NBR 6123": Lb ? "V0 pelo mapa de isopletas da Figura 1 (o mesmo nas edições de 1988 e 2023); S1, S2, S3, coeficientes de pressão externa e interna e casos de vento. " + v(Lb.edicoes || ("Tabelas da " + (Lb.norma || "NBR 6123") + ".")) + " Itens e tabelas citados em cada passo da memória do vento (" + P("acoes") + ".3)."
: "Pressões de vento informadas diretamente ao modelo (" + P("acoes") + ".3).",
"NBR 14762": Mb ? "Terças e travessas: método da resistência direta (Anexo C), com as forças e os momentos críticos local, distorcional e global por faixas finitas (" + Q("dimensionamento") + ")." : "Sem aplicação: o cálculo não traz terças nem travessas.",
"NBR 6122": "Projeto das fundações, por terceiros, com as reações da " + Q("reacoes") + "."
};
var Rb = c("AcoNormas", "./aconormas.js"), Sb = Rb && typeof Rb.lista === "function" ? Rb.lista() : null, Tb;
function Ub(_b, $b, ac, bc, cc) { return W([U(p(_b)), U(p($b) + (ac ? '<br><span class="nota">' + p(ac) + "</span>" : "")), U(p(bc)), U(Qb[cc] || "—")]); }
if (Sb && Sb.length) {
Tb = Sb.map(function (_b) { var $b = String(_b.norma || "").replace(/^ABNT\s+/, "").trim(); return Ub(_b.norma, _b.titulo, _b.tema, _b.vigente, $b); });
if (!Sb.some(function (_b) { return /6122/.test(_b.norma); })) { var Vb = N.filter(function (_b) { return _b.id === "NBR 6122"; })[0]; Tb.push(Ub("ABNT NBR 6122", Vb.titulo, "", Vb.vigente, "NBR 6122")); }
} else Tb = N.map(function (_b) { return Ub("ABNT " + _b.id, _b.titulo, "", _b.vigente, _b.id); });
var Wb = /NBR 6118(?::\d{4})?(?:,\s*(\d+(?:\.\d+)+))?/.exec(JSON.stringify(Ib.r.ligacoes || {}));
if (Wb) Tb.push(W([U("ABNT NBR 6118"), U("Projeto de estruturas de concreto"), U("2026"), U("Ancoragem dos chumbadores por aderência" + (Wb[1] ? " (" + p(Wb[1]) + ")" : "") + ", com o comprimento de ancoragem de barras de aço da norma.")]));
var Xb = "<p>Normas aplicadas no cálculo: para cada uma, a edição em vigor e o que dela foi usado. Quando uma expressão ou um coeficiente vem de edição diferente da vigente, a edição está indicada no item e no passo de cálculo correspondente.</p>";
Xb += Jb.tab("Normas aplicadas", ["Norma", "Título", "Edição vigente", "Aplicação neste cálculo"], Tb, { nota: "Edições vigentes segundo o catálogo da ABNT em " + M + "." });
if (Rb && l(Rb.PRODUTO).length) Xb += Jb.tab("Normas de produto (catálogos dos fabricantes)", ["Norma", "Assunto", "Uso neste projeto"], l(Rb.PRODUTO).map(function (_b) { return W([U(p(_b.norma)), U(p(_b.titulo)), U(p(_b.uso))]); }), { classe: "compacta" });
var Yb = [];
var Zb = z(Ib.membros.map(function (_b) { return m(_b.aco).id; }).concat([m(m(m(Ib.G.grupos).contravento).aco).id, m(Ib.r.tercas).aco, m(m(Ib.r.travessas).lateral).aco]));
if (Zb.length) Yb.push("Especificação dos aços: " + Zb.map(function (_b) { return v(_b); }).join(", ") + " (propriedades na " + Q("materiais") + ").");
Yb.push("Catálogos dos fabricantes de perfis e de fechamentos e manuais de instalação: " + Q("referencias") + ".");
if (Lb) Yb.push("Mapa de isopletas da velocidade básica do vento: " + v((Ib.iso && Ib.iso.FONTE && Ib.iso.FONTE.citacao) || "NBR 6123, Figura 1") + ".");
Xb += "<p>Outros documentos de referência:</p><ul>" + Yb.map(function (_b) { return "<li>" + _b + "</li>"; }).join("") + "</ul>";
return Xb;
}
function $a(Ib, Jb, Kb) {
var Lb = Y(Kb + ".1", "Aços estruturais"), Mb = m(Ib.G.grupos), Nb = {}, Ob = [];
["pilar", "viga", "tapamento", "contravento"].forEach(function (mc) {
var nc = m(m(Mb[mc]).aco); if (!nc.id || !m(Mb[mc]).perfil) return;
if (!Nb[nc.id]) { Nb[nc.id] = { a: nc, usos: [] }; Ob.push(nc.id); }
Nb[nc.id].usos.push(J[mc].toLowerCase());
});
[Ib.r.tercas, m(Ib.r.travessas).lateral, m(Ib.r.travessas).oitao].forEach(function (mc, nc) {
if (!mc || !mc.aco) return; var oc = String(mc.aco), pc = m(mc.secao), qc = Ib.Mat && Ib.Mat.aco ? m(Ib.Mat.aco(oc)) : {};
if (!Nb[oc]) { Nb[oc] = { a: { id: oc, fy: j(pc.fy, qc.fy), fu: j(pc.fu, qc.fu), fonte: qc.fonte, pagina: qc.pagina }, usos: [] }; Ob.push(oc); }
var rc = nc ? "travessas" : "terças"; if (Nb[oc].usos.indexOf(rc) < 0) Nb[oc].usos.push(rc);
});
Lb += Jb.tab("Aços das barras (valores mínimos especificados)", ["Uso", "Aço", X("fy (MPa)"), X("fu (MPa)"), "Fonte"],
Ob.map(function (mc) { var nc = Nb[mc]; return W([U(nc.usos.join(", ")), U(v(nc.a.id)), V(n(j(nc.a.fy, NaN), 0)), V(n(j(nc.a.fu, NaN), 0)), U(nc.a.fonte ? F(nc.a.fonte, nc.a.pagina) : "—")]); }));
var Pb = l(Ib.M.barras).filter(function (mc) { return i(j(mc.E, NaN)); })[0], Qb = Ib.Mat && Ib.Mat.CONST ? Ib.Mat.CONST : null;
var Rb = [];
if (Pb) { Rb.push(W([U("Módulo de elasticidade E"), V(o(j(Pb.E, NaN) / 1000, 0, "MPa"))])); Rb.push(W([U("Módulo de elasticidade transversal G"), V(o(j(Pb.G, NaN) / 1000, 0, "MPa"))])); }
if (Qb) { Rb.push(W([U("Coeficiente de Poisson ν"), V(n(Qb.nu, 2))])); Rb.push(W([U("Coeficiente de dilatação térmica β"), V(n(Qb.beta * 1e5, 1) + " × 10⁻⁵ /°C")])); Rb.push(W([U("Massa específica ρ"), V(o(Qb.rho, 0, "kg/m³"))])); }
var Sb = Ib.Ana && i(Ib.Ana.GAMMA_ACO) ? Ib.Ana.GAMMA_ACO : (Qb ? Qb.gamma : NaN);
if (i(Sb)) Rb.push(W([U("Peso específico (para as cargas)"), V(o(Sb, 1, "kN/m³"))]));
Lb += Y(Kb + ".2", "Propriedades do aço") + Jb.tab("Constantes do aço", ["Propriedade", X("Valor")], Rb,
{ classe: "ficha", nota: "E e G: valores usados na análise. Fonte: " + (Qb ? v(Qb.fonte) : "NBR 8800, 4.5.2.9; NBR 6120:2019, Tabela 1") + "." });
var Tb = Ib.Mat && Ib.Mat.GAMA;
if (Tb) Lb += Y(Kb + ".3", "Coeficientes de ponderação das resistências") + Jb.tab("Coeficientes de ponderação das resistências (combinações normais)", ["Coeficiente", X("Valor"), "Aplicação"],
[W([U("γa1"), V(n(Tb.a1, 2)), U("escoamento, flambagem e instabilidade")]), W([U("γa2"), V(n(Tb.a2, 2)), U("ruptura")])], { nota: "Fonte: " + v(Tb.fonte) + "." });
Lb += Y(Kb + (Tb ? ".4" : ".3"), "Ligações: parafusos, eletrodos, chumbadores e concreto da base");
var Ub = m(Ib.op.materiais), Vb = Ib.Mat, Wb = m(Ib.r.ligacoes);
if (l(Wb.lista).length) {
var Xb = [];
l(Wb.lista).forEach(function (mc) {
var nc = m(m(Wb[mc.id]).dimensoes), oc = m(nc.chumbadores);
if (nc.aco) Xb.push(W([U(v(mc.nome)), U("chapa"), U(v(nc.aco))]));
if (nc.parafuso) Xb.push(W([U(v(mc.nome)), U("parafusos"), U((nc.n != null ? p(nc.n) + " × " : "") + v(nc.parafuso) + (nc.classe ? " " + v(nc.classe) : ""))]));
if (oc.id) Xb.push(W([U(v(mc.nome)), U("chumbadores"), U(p(oc.n) + " × " + v(oc.id) + (oc.material ? " " + v(oc.material) : ""))]));
if (nc.solda != null || nc.soldaMesa) Xb.push(W([U(v(mc.nome)), U("solda"), U(nc.soldaMesa ? "mesas: " + v(nc.soldaMesa) + (nc.soldaAlma != null ? "; alma: filete " + n(j(nc.soldaAlma, NaN), 0) + " mm" : "") : "filete " + n(j(nc.solda, NaN), 0) + " mm")]));
});
var Yb = m(Ib.par.fundacao).fck != null ? m(Ib.par.fundacao) : m(Ib.parE.fundacao);
Xb.push(W([U("Placas de base"), U("concreto do bloco"), U(i(j(Yb.fck, NaN)) && j(Yb.fck, 0) > 0 ? "fck = " + o(j(Yb.fck, NaN), 0, "MPa") + " (informado)" : "fck da fundação NÃO informado: 25 MPa só de REFERÊNCIA — a ancoragem do chumbador não é verificada e as placas de base ficam A CONFIRMAR até o fck do projeto de fundação")]));
Lb += "<p>Materiais adotados pelo cálculo das ligações (arranjos e passos na " + Q("dimensionamento") + "):</p>";
Lb += Jb.tab("Materiais das ligações", ["Ligação", "Item", "Especificação"], Xb, { classe: "compacta" });
if (Vb) {
var Zb = [];
l(Vb.PARAFUSOS).forEach(function (mc) { Zb.push(W([U("Parafuso"), U(v(mc.id)), U((mc.fyb == null ? "fub = " : "fyb = " + o(mc.fyb, 0, "MPa") + "; fub = ") + o(mc.fub, 0, "MPa")), U(v(Vb.FONTE_PARAF))])); });
l(Vb.ELETRODOS).forEach(function (mc) { Zb.push(W([U("Eletrodo"), U(v(mc.id)), U("fw = " + o(mc.fw, 0, "MPa")), U("AWS A5.1/A5.5")])); });
l(Vb.CHUMBADORES).forEach(function (mc) { Zb.push(W([U("Chumbador"), U(v(mc.id)), U("fy = " + o(mc.fy, 0, "MPa") + "; fu = " + o(mc.fu, 0, "MPa")), U(v(Vb.FONTE_CHUMB))])); });
Lb += Jb.tab("Propriedades dos materiais de ligação (biblioteca do sistema)", ["Item", "Classe", "Resistência", "Fonte"], Zb, { classe: "compacta" });
}
} else if (Ub.parafuso || Ub.eletrodo || Ub.chumbador || Ub.concreto) {
var _b = [];
if (Ub.parafuso) { var $b = Vb && Vb.parafuso ? Vb.parafuso(Ub.parafuso) : null; _b.push(W([U("Parafusos"), U(v(Ub.parafuso)), U($b ? "fyb = " + ($b.fyb == null ? "—" : o($b.fyb, 0, "MPa")) + "; fub = " + o($b.fub, 0, "MPa") : "—"), U(Vb ? v(Vb.FONTE_PARAF) : "—")])); }
if (Ub.eletrodo) { var ac = Vb && Vb.eletrodo ? Vb.eletrodo(Ub.eletrodo) : null; _b.push(W([U("Eletrodos"), U(v(Ub.eletrodo)), U(ac ? "fw = " + o(ac.fw, 0, "MPa") : "—"), U("AWS A5.1/A5.5")])); }
if (Ub.chumbador) { var bc = Vb && Vb.chumbador ? Vb.chumbador(Ub.chumbador) : null; _b.push(W([U("Chumbadores"), U(v(Ub.chumbador)), U(bc ? "fy = " + o(bc.fy, 0, "MPa") + "; fu = " + o(bc.fu, 0, "MPa") : "—"), U(Vb ? v(Vb.FONTE_CHUMB) : "—")])); }
if (Ub.concreto) { var cc = j(String(Ub.concreto).replace(/\D/g, ""), NaN); _b.push(W([U("Concreto da base"), U(v(Ub.concreto)), U(i(cc) ? "fck = " + o(cc, 0, "MPa") : "—"), U("NBR 6118")])); }
Lb += Jb.tab("Materiais especificados para as ligações", ["Item", "Especificação", "Resistência", "Fonte"], _b, { nota: "O dimensionamento das ligações não faz parte deste cálculo (" + P("avisos") + ".4)." });
} else {
Lb += "<p>O dimensionamento das ligações (parafusos, soldas, chapas, placas de base e chumbadores) não faz parte deste cálculo (" + P("avisos") + ".4). Propriedades dos materiais de ligação da biblioteca de materiais:</p>";
if (Vb) {
var dc = [];
l(Vb.PARAFUSOS).forEach(function (mc) { dc.push(W([U("Parafuso"), U(v(mc.id)), U((mc.fyb == null ? "fub = " : "fyb = " + o(mc.fyb, 0, "MPa") + "; fub = ") + o(mc.fub, 0, "MPa")), U(v(Vb.FONTE_PARAF))])); });
l(Vb.ELETRODOS).forEach(function (mc) { dc.push(W([U("Eletrodo"), U(v(mc.id)), U("fw = " + o(mc.fw, 0, "MPa")), U("AWS A5.1/A5.5")])); });
l(Vb.CHUMBADORES).forEach(function (mc) { dc.push(W([U("Chumbador"), U(v(mc.id)), U("fy = " + o(mc.fy, 0, "MPa") + "; fu = " + o(mc.fu, 0, "MPa")), U(v(Vb.FONTE_CHUMB))])); });
Lb += Jb.tab("Materiais de ligação — propriedades de referência",["Item", "Classe", "Resistência", "Fonte"], dc);
}
}
var ec = {}, fc = [];
Ib.membros.forEach(function (mc) { var nc = m(mc.secao); if (nc.nome && !ec[nc.nome]) { ec[nc.nome] = nc; fc.push(nc.nome); } });
var gc = m(m(Ib.G.secoes).contravento); if (gc.nome && !ec[gc.nome]) { ec[gc.nome] = gc; fc.push(gc.nome); }
var hc = [], ic = [], jc = [];
fc.forEach(function (mc) {
var nc = ec[mc], oc = m(nc.mm);
if (oc.forma === "circ") { hc.push(W([U(v(mc)), V(n(j(oc.d, NaN), 1)), V("—"), V("—"), V("—"), V(n(j(oc.A, NaN) / 100, 2)), V(n(j(nc.massa, NaN), 2))])); return; }
hc.push(W([U(v(mc)), V(n(j(oc.d, NaN), 0)), V(n(j(oc.bf, NaN), 0)), V(n(j(oc.tw, NaN), 1)), V(n(j(oc.tf, NaN), 1)), V(n(j(oc.A, NaN) / 100, 2)), V(n(j(nc.massa, NaN), 1))]));
ic.push(W([U(v(mc)), V(n(j(oc.Ix, NaN) / 1e4, 0)), V(n(j(oc.Wx, NaN) / 1e3, 1)), V(n(j(oc.Zx, NaN) / 1e3, 1)), V(n(j(oc.rx, NaN) / 10, 2)), V(n(j(oc.Iy, NaN) / 1e4, 1)), V(n(j(oc.Wy, NaN) / 1e3, 1)), V(n(j(oc.ry, NaN) / 10, 2)), V(n(j(oc.J, NaN) / 1e4, 2)), V(n(j(oc.Cw, NaN) / 1e6, 0))]));
var pc = m(nc.cat); if (pc.fonte) jc.push(v(mc) + ": " + F(pc.fonte));
});
var kc = {}; fc.forEach(function (mc) { var nc = m(m(ec[mc].mm).origem); Object.keys(nc).forEach(function (oc) { (kc[nc[oc]] = kc[nc[oc]] || []).indexOf(oc) < 0 && kc[nc[oc]].push(oc); }); });
var lc = Object.keys(kc).length ? "Origem das propriedades: " + Object.keys(kc).map(function (mc) { return v(mc) + " — " + kc[mc].filter(function (nc) { return /^(A|Ix|Iy|Wx|Wy|Zx|Zy|rx|ry|J|Cw|massa)$/.test(nc); }).join(", "); }).filter(function (mc) { return !/— $/.test(mc); }).join("; ") + "." : "";
Lb += Y(Kb + (Tb ? ".5" : ".4"), "Perfis");
Lb += Jb.tab("Perfis — dimensões e área", ["Perfil", X("d (mm)"), X("b<sub>f</sub> (mm)"), X("t<sub>w</sub> (mm)"), X("t<sub>f</sub> (mm)"), X("A (cm²)"), X("Massa (kg/m)")], hc);
Lb += Jb.tab("Perfis — propriedades geométricas", ["Perfil", X("Ix (cm⁴)"), X("Wx (cm³)"), X("Zx (cm³)"), X("rx (cm)"), X("Iy (cm⁴)"), X("Wy (cm³)"), X("ry (cm)"), X("J (cm⁴)"), X("Cw (cm⁶)")], ic,
{ nota: (lc ? lc + "<br>" : "") + (jc.length ? "Catálogos: " + z(jc).join("; ") + "." : "") });
return Lb;
}
function ab(Ib, Jb, Kb) {
var Lb = "", Mb = m(Ib.parE.cargas), Nb = m(Ib.par.cargas), Ob = L, Pb = Ib.L;
function Qb(uc) { var vc = Mb[uc] != null ? Mb[uc] : Nb[uc]; return { v: j(vc, Ob[uc]), padrao: vc == null || vc === "" }; }
var Rb = Qb("telhaPeso"), Sb = Qb("permanenteExtra"), Tb = Qb("tercaMassa"), Ub = Qb("travessaMassa"), Vb = Qb("fechamentoPeso");
var Wb = j(Ib.par.acrescimoLigacoes, 0.05), Xb = j(Ib.par.espTravessaMax, 2), Yb = j(Pb.vao, NaN), Zb = j(Pb.Lt, NaN), _b = j(Pb.co, Math.cos(Math.atan(j(Pb.i, 0)))), $b = Yb * Zb;
var ac = l(Ib.G.linhasTerca).length, bc = Vb.v + Ub.v * 9.81 / 1000 / Xb, cc = 0, dc = [];
Ib.membros.forEach(function (uc) {
if (uc.papel !== "pilar") return; var vc = uc.lado ? "direita" : "esquerda", wc = m(m(Ib.par.fechamentos)[vc]); if (!(wc.tipo === "telha" || wc.tipo === "misto")) return;
if (dc.indexOf(vc) < 0) dc.push(vc);
cc += bc * ja(Ib, j(uc.k, 0)) * Math.max(0, j(uc.L, 0) - (wc.tipo === "misto" ? j(wc.alturaAlvenaria, 3) : 0));
});
var ec = 0; Ib.casos.forEach(function (uc) { if (uc.tipo === "G") ec += ka(Ib, uc).pesoProprio; });
var fc = Rb.v / _b * $b, gc = Sb.v * $b, hc = Tb.v * 9.81 / 1000 * Zb * ac;
var ic = m(m(Ib.op.fechamentos).telha), jc = ic.modelo ? v(ic.fabricante) + " " + v(ic.modelo) + (i(j(ic.peso_kN_m2, NaN)) ? " — catálogo: " + o(j(ic.peso_kN_m2, NaN), 4, "kN/m²") : "") : (Rb.padrao ? "valor adotado no cálculo" : "informado no projeto");
if (ic.modelo && i(j(ic.peso_kN_m2, NaN)) && Math.abs(j(ic.peso_kN_m2, NaN) - Rb.v) > 0.005) Jb.aviso("Peso da telha usado no cálculo (" + n(Rb.v, 3) + " kN/m²) difere do catálogo do fabricante (" + n(j(ic.peso_kN_m2, NaN), 4) + " kN/m²).");
function kc(uc) { return uc.padrao ? " (adotado)" : ""; }
var lc = Ib.caso.G ? "G" : "—", mc = Ib.caso.G2 ? "G2" : lc;
var nc = [
W([U("Peso próprio dos perfis (pórticos, colunas de tapamento e contraventamento)"), U("γ = " + o(Ib.Ana && i(Ib.Ana.GAMMA_ACO) ? Ib.Ana.GAMMA_ACO : 78.5, 1, "kN/m³") + " × área da seção × " + n(1 + Wb, 2)), U("NBR 6120:2019, Tabela 1; acréscimo de " + n(Wb * 100, 0) + " % para chapas, parafusos e enrijecedores (premissa)"), U(lc), V(ec > 0 ? n(ec, 2) : "—")]),
W([U("Terças (peso aplicado nos nós das linhas de terça)"), U(o(Tb.v, 2, "kg/m") + kc(Tb) + "; " + G(ac, "linha", "linhas")),
U(Ib.r.tercas && Ib.r.tercas.ok !== false && Ib.r.tercas.perfil ? "massa linear da terça dimensionada: " + v(Ib.r.tercas.perfil) + " (" + Q("dimensionamento") + ")" : "valor adotado (premissa de carga, " + P("avisos") + ".2)"), U(lc), V(n(hc, 2))]),
W([U("Telha da cobertura"), U(o(Rb.v, 3, "kN/m²") + " na superfície (÷ cos θ em projeção)" + kc(Rb)), U(jc), U(mc), V(n(fc, 2))]),
W([U("Instalações, forro e isolamento"), U(o(Sb.v, 3, "kN/m²") + " em projeção" + kc(Sb)), U("NBR 6120:2019, 6.4: instalações, forro, isolamento e painéis são ações permanentes"), U(mc), V(n(gc, 2))])
];
if (dc.length) nc.push(W([U("Fechamento lateral em telha e travessas (" + dc.map(function (uc) { return ea(Ib, uc); }).join(" e ") + ")"), U(o(Vb.v, 3, "kN/m²") + kc(Vb) + " + travessas " + o(Ub.v, 2, "kg/m") + kc(Ub) + " a cada " + o(Xb, 2, "m")), U("valor adotado (premissa de carga), aplicado aos pilares"), U(mc), V(n(cc, 2))]));
var oc = m(Ib.r.travessas).lateral;
if (dc.length && oc && oc.ok !== false && i(j(oc.massa, NaN)) && Math.abs(j(oc.massa, 0) - Ub.v) > 0.05) Jb.aviso("Massa da travessa nas cargas permanentes (" + n(Ub.v, 2) + " kg/m) difere da travessa dimensionada (" + v(oc.perfil) + ", " + n(j(oc.massa, NaN), 2) + " kg/m).");
var pc = ec + hc + fc + gc + cc, qc = 0, rc = true;
Ib.casos.forEach(function (uc) { if (uc.tipo !== "G") return; var vc = ka(Ib, uc); if (!vc.completo) rc = false; qc += -vc.F[1]; });
nc.push(W([U("<b>Total das ações permanentes</b>"), U(""), U(rc ? "aplicado ao modelo (Σ dos casos permanentes): " + o(qc, 2, "kN") : "lista de cargas do resultado incompleta: conferência não feita"), U(""), V("<b>" + n(pc, 2) + "</b>")], "tot"));
if (rc && Math.abs(pc - qc) > Math.max(0.5, 0.01 * Math.abs(qc))) Jb.aviso("Ações permanentes declaradas na " + Q("acoes") + " (" + n(pc, 2) + " kN) diferem das aplicadas ao modelo (" + n(qc, 2) + " kN): os valores da tabela não são os aplicados ao modelo.");
Lb += Y(Kb + ".1", "Ações permanentes");
Lb += Jb.tab("Ações permanentes — valores, origem e resultante no modelo", ["Componente", "Valor", "Origem", "Caso", X("Resultante (kN)")], nc,
{ nota: "Resultante vertical de cada componente sobre toda a estrutura (área em planta " + o($b, 2, "m²") + "). Coeficientes de ponderação por caso na " + Q("combinacoes") + "." });
var sc = m(Ib.r.sobrecarga);
Lb += Y(Kb + ".2", "Sobrecarga de cobertura");
Lb += "<p>" + v(sc.texto || "Sobrecarga de cobertura conforme a NBR 6120:2019, 6.4.") + " Referência: " + v(sc.referencia || "ABNT NBR 6120:2019, 6.4") + ".</p>";
if (sc.concentradaTexto) Lb += "<p>" + v(sc.concentradaTexto) + (Va(Ib.r) ? " Verificação feita no dimensionamento das terças (" + Q("dimensionamento") + ")." : " Essa verificação pertence ao dimensionamento das terças e não consta deste cálculo (" + P("avisos") + ".4).") + "</p>";
k(sc.avisos).forEach(function (uc) { Jb.aviso("Sobrecarga: " + String(uc)); });
Lb += Y(Kb + ".3", "Vento");
Lb += Ib.vento ? cb(Ib, Jb, Kb + ".3") : bb(Ib, Jb);
var tc = Ib.casos.map(function (uc) {
var vc = ka(Ib, uc);
return W([U(p(uc.id)), U(v(uc.nome || uc.id)), U(p(uc.tipo || "—")), U(v(uc.categoria || (uc.tipo === "W" ? "vento" : "—"))), V(vc.completo ? n(vc.F[0], 2) : "—"), V(vc.completo ? n(vc.F[1], 2) : "—"), V(vc.completo ? n(vc.F[2], 2) : "—")]);
});
Lb += Y(Kb + ".4", "Resumo dos casos de carga");
Lb += Jb.tab("Casos de carga aplicados ao modelo e resultante das cargas (eixos globais)", ["Caso", "Descrição", "Tipo", "Categoria", X("ΣFx (kN)"), X("ΣFy (kN)"), X("ΣFz (kN)")], tc,
{ nota: "ΣFy negativo: carga para baixo. Valores característicos (sem coeficientes de ponderação). A comparação com as reações está na " + Q("reacoes") + "." });
return Lb;
}
function bb(Ib, Jb) {
var Kb = Ib.casos.filter(function (Mb) { return Mb.tipo === "W"; }), Lb = "";
if (!Kb.length) {
Jb.aviso("Nenhum caso de vento foi aplicado ao modelo: a estrutura não foi verificada para o vento.");
return _("<b>Nenhum caso de vento foi aplicado ao modelo.</b> A estrutura não foi verificada para a ação do vento (NBR 6123); o cálculo tem de ser refeito com o vento antes do uso.", true);
}
Lb += "<p>Os casos de vento deste cálculo foram informados diretamente ao modelo, como pressões por face, sem o cálculo da NBR 6123 pelo sistema (velocidade básica, fatores S1, S2 e S3 e coeficientes de pressão). A determinação dessas pressões (NBR 6123) não faz parte deste memorial (" + P("avisos") + ".4).</p>";
Lb += Jb.tab("Casos de vento aplicados ao modelo (informados)", ["Caso", "Descrição", "Direção", X("ΣFx (kN)"), X("ΣFy (kN)"), X("ΣFz (kN)")],
Kb.map(function (Mb) { var Nb = ka(Ib, Mb); return W([U(p(Mb.id)), U(v(Mb.nome || Mb.id)), U(i(j(Mb.direcao, NaN)) ? fa(Ib, Mb.direcao) : "—"), V(Nb.completo ? n(Nb.F[0], 2) : "—"), V(Nb.completo ? n(Nb.F[1], 2) : "—"), V(Nb.completo ? n(Nb.F[2], 2) : "—")]); }),
{ nota: "Resultante das cargas de vento aplicadas a toda a estrutura; ΣFy positivo indica sucção resultante na cobertura." });
return Lb;
}
function cb(Ib, Jb, Kb) {
var Lb = Ib.vento, Mb = "", Nb = m(Lb.v0Info), Ob = m(Nb.mapa), Pb = j(Nb.lat, j(m(Ib.op.obra).lat, NaN)), Qb = j(Nb.lon, j(m(Ib.op.obra).lon, NaN));
if (Lb.ok === false) Mb += _("<b>O cálculo do vento terminou com erro:</b> " + k(Lb.erros).map(function (mc) { return v(mc); }).join("; "), true);
Mb += "<p>Ação do vento calculada pela NBR 6123, a partir da localização da obra e das dimensões do galpão: velocidade básica, fatores S1, S2 e S3, pressão dinâmica, coeficientes de pressão externa e interna e casos de carga. Os coeficientes são os das tabelas da norma, citadas em cada passo. " + v(Lb.edicoes || ("Tabelas da " + (Lb.edicao || Lb.norma || "NBR 6123") + ".")) + "</p>";
Mb += Z(Kb + ".1 Velocidade básica V0");
var Rb = Nb.origem === "isopletas" ? v(Ob.texto || "", "texto do V0") : "V0 informado: " + o(j(Lb.v0, NaN), 1, "m/s") + (Nb.descricao ? " (" + v(Nb.descricao) + ")" : "") + "." + (i(j(Ob.v0Adotado, NaN)) ? " O mapa de isopletas indica " + o(j(Ob.v0Adotado, NaN), 0, "m/s") + " para o local." : "");
Mb += "<p>" + Rb + "</p>";
var Sb = Ib.iso && Ib.iso.FONTE ? Ib.iso.FONTE : null;
if (Sb) Mb += '<p class="nota">' + v(Sb.definicaoV0) + " " + v(Sb.estudoEspecifico) + "</p>";
var Tb = [];
if (Nb.descricao) Tb.push(W([U("Local"), U(v(Nb.descricao))]));
if (i(Pb) && i(Qb)) Tb.push(W([U("Coordenadas da obra"), U(n(Pb, 4) + "°; " + n(Qb, 4) + "°")]));
if (k(Ob.entre).length) Tb.push(W([U("Isopletas vizinhas"), U(k(Ob.entre).filter(i).map(function (mc) { return o(mc, 0, "m/s"); }).join(" e ") + (k(Ob.distanciasKm).filter(i).length ? " — distâncias: " + k(Ob.distanciasKm).filter(i).map(function (mc) { return o(mc, 0, "km"); }).join(" e ") : ""))]));
if (Ob.metodo) Tb.push(W([U("Método"), U(v(Ob.metodo))]));
if (i(j(Ob.v0Interpolado, NaN))) Tb.push(W([U("V0 no ponto (interpolado)"), U(o(j(Ob.v0Interpolado, NaN), 2, "m/s") + (k(Ob.v0Faixa).filter(i).length === 2 ? " (faixa pela precisão do mapa: " + n(Ob.v0Faixa[0], 2) + " a " + n(Ob.v0Faixa[1], 2) + " m/s)" : ""))]));
Tb.push(W([U("<b>V0 adotado</b>"), U("<b>" + o(j(Lb.v0, NaN), 0, "m/s") + "</b>" + (Nb.origem === "isopletas" ? " (valor interpolado arredondado para cima)" : " (informado)"))]));
if (Ob.fonte) Tb.push(W([U("Fonte"), U(v(Ob.fonte))]));
Mb += Jb.tab("Velocidade básica do vento V0", ["Item", "Valor"], Tb, { classe: "ficha" });
if (Ib.iso && typeof Ib.iso.svgMapa === "function" && i(Pb) && i(Qb)) {
var Ub = "", Vb = "", Wb = k(Ob.distanciasKm).filter(i), Xb = Math.max(150, Math.min(700, (Wb.length ? Math.max.apply(null, Wb) : 300) * 1.25));
try { Ub = Ib.iso.svgMapa(Pb, Qb, { largura: 318, rotulo: "Obra" }); Vb = Ib.iso.svgMapa(Pb, Qb, { largura: 318, rotulo: "Obra", zoomKm: Xb }); } catch (mc) { Jb.aviso("Mapa de isopletas não gerado: " + (mc && mc.message)); }
if (Ub) Mb += Jb.fig('<div class="par">' + Ub + Vb + "</div>", "Mapa de isopletas da velocidade básica V0 (m/s) com a obra marcada; à direita, ampliação da região da obra com as distâncias às isopletas vizinhas. Fonte: " + v((Sb && Sb.citacao) || "NBR 6123, Figura 1") + ".");
} else Mb += '<p class="nota">Mapa de isopletas não incluído: módulo do mapa indisponível ou coordenadas da obra não informadas.</p>';
Mb += Z(Kb + ".2 Fatores S1, S2 e S3, velocidade característica e pressão dinâmica");
var Yb = m(Lb.porDirecao), Zb = Object.keys(Yb).sort(function (mc, nc) { return Number(mc) - Number(nc); }).map(function (mc) {
var nc = m(Yb[mc]), oc = m(nc.s2Info);
return W([U(fa(Ib, Number(mc))), U(p(nc.classe || "—")), V(n(j(nc.dimFrontal, NaN), 2)), V(n(j(nc.z, NaN), 2)), V(n(j(oc.b, NaN), 2)), V(n(j(oc.p, NaN), 3)), V(n(j(oc.Fr, NaN), 2)), V(n(j(nc.s1, NaN), 3)), V(n(j(nc.s2, NaN), 4)), V(n(j(Lb.s3, NaN), 2)), V(n(j(nc.vk, NaN), 2)), V(n(j(nc.q, NaN), 4))]);
});
Mb += Jb.tab("Fatores e pressão dinâmica por direção (categoria " + p(m(Lb.s2).categoria || "—") + ", grupo " + p(m(Lb.s3Info).grupo || "—") + " de S3 da edição de " + p(m(Lb.s3Info).edicao || "1988") + ")", ["Direção", "Classe", X("Dim. frontal (m)"), X("z (m)"), X("b"), X("p"), X("Fr"), X("S1"), X("S2"), X("S3"), X("Vk (m/s)"), X("q (kN/m²)")], Zb,
{ nota: "Vk = V0·S1·S2·S3; q = 0,613·Vk² (N/m²). Para vedações e estrutura secundária: q = " + o(j(Lb.qLocal, NaN), 4, "kN/m²") + " (estrutura secundária) e " + o(j(Lb.qVedacao, NaN), 4, "kN/m²") + " (vedações)." });
Mb += Z(Kb + ".3 Memória de cálculo do vento");
Mb += Jb.tab("Memória de cálculo do vento, passo a passo", ["Nº", "Passo", "Expressão", "Valores", X("Resultado"), "Referência"],
l(Lb.memoria).map(function (mc) { return W([V(String(mc.n || "")), U(v(mc.passo)), U(u(mc.formula)), U(u(mc.valores, "vento: " + mc.passo)), U(u(mc.resultadoTexto || mc.resultado), "r"), U(u(mc.referencia) + (mc.interpolado ? " (interpolado)" : ""))]); }), { classe: "memv compacta" });
Mb += Z(Kb + ".4 Coeficientes de pressão externa");
var _b = k(m(Lb.simetria).direcoes).length ? k(Lb.simetria.direcoes) : Object.keys(m(m(Lb.cpe).paredes)).map(Number);
function $b(mc) { return Object.keys(m(mc)).map(function (nc) { return p(nc) + ": " + n(j(mc[nc], NaN), 2); }).join("; "); }
Mb += Jb.tab("Coeficientes de pressão externa cpe por zona", ["Vento", "Paredes", "Cobertura"], _b.map(function (mc) { return W([U(fa(Ib, mc)), U($b(m(m(Lb.cpe).paredes)[mc])), U($b(m(m(Lb.cpe).cobertura)[mc]))]); }),
{ nota: u(m(Lb.cpe).fonte || "") + (m(m(Lb.cpe).locais).paredes != null ? ". cpe médio das zonas de borda (só vedações, fixações e estrutura secundária — NBR 6123, 6.1.2): paredes " + n(j(Lb.cpe.locais.paredes, NaN), 2) + "; cobertura " + $b(m(Lb.cpe.locais.cobertura)) : "") + "." });
_b.forEach(function (mc) { Mb += Jb.fig(Ta(Ib, Lb, mc), "Zonas de pressão externa e coeficientes cpe — vento " + fa(Ib, mc) + ". Planta: cobertura ao centro; paredes rebatidas nas bordas."); });
Mb += Z(Kb + ".5 Pressão interna");
var ac = {}, bc = l(Lb.cpi).filter(function (mc) { var nc = mc.direcao + "|" + mc.valor; if (ac[nc]) return false; ac[nc] = true; return true; }).map(function (mc) { return W([U(fa(Ib, mc.direcao)), V(n(j(mc.valor, NaN), 2)), U(v(mc.cenarioNome || mc.cenario)), U(u(mc.motivo)), U(u(mc.referencia))]); });
Mb += Jb.tab("Coeficientes de pressão interna cpi e o motivo da escolha", ["Vento", X("cpi"), "Situação", "Motivo", "Referência"], bc);
Mb += Z(Kb + ".6 Casos de vento");
Mb += "<p>Em cada caso, a pressão em cada zona é p = q·(cpe − cpi): positiva empurra a face para dentro (parede) ou para baixo (cobertura); negativa é sucção.</p>";
var cc = {}; l(Ib.r.ventoCasos).forEach(function (mc) { if (mc.origem) cc[mc.origem] = mc.id; });
l(Lb.casos).forEach(function (mc) {
var nc = [];
["esquerda", "direita", "frente", "fundo"].forEach(function (oc) { l(m(m(mc.pressao).paredes)[oc]).forEach(function (pc) { nc.push(W([U(ea(Ib, oc)), U(p(pc.zona)), U(n(j(pc.s0, NaN), 2) + " a " + n(j(pc.s1, NaN), 2)), V(n(j(pc.cpe, NaN), 2)), V(n(j(pc.coef, NaN), 3)), V(n(j(pc.p, NaN), 4))])); }); });
l(m(mc.pressao).cobertura).forEach(function (oc) { nc.push(W([U("cobertura" + (oc.agua ? ", água " + p(oc.agua) : "")), U(p(oc.zona)), U("x " + n(j(oc.x0, NaN), 2) + "–" + n(j(oc.x1, NaN), 2) + "; z " + n(j(oc.z0, NaN), 2) + "–" + n(j(oc.z1, NaN), 2)), V(n(j(oc.cpe, NaN), 3)), V(n(j(oc.coef, NaN), 3)), V(n(j(oc.p, NaN), 4))])); });
Mb += Jb.tab("Caso " + p(mc.id) + (cc[mc.id] ? " (no modelo: " + p(cc[mc.id]) + ")" : "") + " — " + v(mc.nome) + "; q = " + o(j(mc.q, NaN), 4, "kN/m²") + " (classe " + p(mc.classe || "—") + ")", ["Face", "Zona", "Trecho (m)", X("cpe"), X("cpe − cpi"), X("p (kN/m²)")], nc,
{ nota: k(mc.cpiMotivo).map(function (oc) { return u(oc); }).join(" ") + (mc.atrito ? " Força de atrito (6.4): " + o(j(mc.atrito.total, NaN), 2, "kN") + " (" + u(mc.atrito.referencia) + ")." : "") });
});
var dc = m(Lb.excentricidade); if (dc.nota) Mb += '<p class="nota">' + u(dc.nota) + (i(j(dc.ea, NaN)) ? ": ea = " + o(dc.ea, 2, "m") + ", eb = " + o(j(dc.eb, NaN), 2, "m") : "") + ". " + u(dc.referencia || "") + "</p>";
k(Lb.avisos).forEach(function (mc) { Jb.aviso("Vento: " + String(mc)); });
var ec = Ib.casos.filter(function (mc) { return mc.tipo === "W"; }).map(function (mc) { return mc.id; }), fc = l(Lb.casos).map(function (mc) { return mc.id; });
var gc = l(Ib.r.ventoCasos), hc, ic;
if (gc.length) {
var jc = gc.map(function (mc) { return mc.origem; }), kc = gc.map(function (mc) { return mc.id; });
hc = fc.filter(function (mc) { return jc.indexOf(mc) < 0 || ec.indexOf(cc[mc]) < 0; }); ic = ec.filter(function (mc) { return kc.indexOf(mc) < 0; });
} else { hc = fc.filter(function (mc) { return ec.indexOf(mc) < 0; }); ic = ec.filter(function (mc) { return fc.indexOf(mc) < 0; }); }
if (hc.length || ic.length) {
var lc = "Os casos de vento aplicados ao modelo (" + (ec.length ? ec.join(", ") : "nenhum") + ") não correspondem aos calculados nesta seção (" + (fc.length ? fc.join(", ") : "nenhum") + "): os resultados do modelo não correspondem ao vento desta seção.";
Jb.aviso(lc); Mb += _("<b>Divergência:</b> " + p(lc), true);
}
return Mb;
}
function db(Ib, Jb, Kb) {
var Lb = "<p>Combinações últimas normais: F<sub>d</sub> = Σ γ<sub>g</sub>·F<sub>G,k</sub> + γ<sub>q1</sub>·F<sub>Q1,k</sub> + Σ γ<sub>qj</sub>·ψ<sub>0j</sub>·F<sub>Qj,k</sub>. " +
"Combinações de serviço raras: F<sub>ser</sub> = Σ F<sub>G,k</sub> + F<sub>Q1,k</sub> + Σ ψ<sub>1j</sub>·F<sub>Qj,k</sub>; quase permanentes: F<sub>ser</sub> = Σ F<sub>G,k</sub> + Σ ψ<sub>2j</sub>·F<sub>Qj,k</sub>. " +
"Expressões da NBR 8800 (4.7.7.2.1 e 4.7.7.3 na numeração de 2008), iguais na revisão de 2024. A ação permanente favorável entra com γ = 1,00 (combinações de vento com sucção).</p>";
var Mb = Ib.Car;
if (Mb && Mb.GAMA_F && Mb.PSI) {
var Nb = {}, Ob = [];
Ib.casos.forEach(function (Sb) {
var Tb = Sb.tipo === "W" ? "W" : (Sb.categoria || (Sb.tipo === "G" ? "G-metalica" : "Q-cobertura")); if (Nb[Tb]) { Nb[Tb].ids.push(Sb.id); return; }
var Ub = Sb.tipo === "W" ? Mb.GAMA_F.W : Sb.tipo === "G" ? (Mb.GAMA_F[Tb] || Mb.GAMA_F["G-metalica"]) : (Mb.GAMA_F[Tb] || Mb.GAMA_F.Q);
var Vb = Sb.tipo === "G" ? null : (Mb.PSI[Tb] || Mb.PSI["Q-cobertura"]);
Nb[Tb] = { ids: [Sb.id], gf: Ub, ps: Vb, cat: Tb, tipo: Sb.tipo };
});
var Pb = [];
Object.keys(Nb).forEach(function (Sb) {
var Tb = Nb[Sb], Ub = m(Tb.gf), Vb = m(Tb.ps), Wb = v(Ub.nome || Sb) + (Tb.ps && Tb.tipo !== "W" && Vb.nome ? "; ψ: " + v(Vb.nome) : "");
var Xb = S[Sb] != null ? S[Sb] : (Tb.tipo === "W" ? S.W : Tb.tipo === "G" ? null : S.Q), Yb = j(Ub.desf, NaN);
if (i(Xb) && i(Yb) && Yb > Xb + 1e-9) Pb.push(v(Ub.nome || Sb) + " (" + n(Yb, 2) + "; na revisão de 2024, " + n(Xb, 2) + ")");
Ob.push(W([U(Tb.ids.map(p).join(", ")), U(Wb), V(n(Yb, 2)), V(i(Xb) ? n(Xb, 2) : "—"), V(i(j(Ub.fav, NaN)) ? n(Ub.fav, 2) : "—"), V(Tb.ps ? n(j(Vb.psi0, NaN), 1) : "—"), V(Tb.ps ? n(j(Vb.psi1, NaN), 1) : "—"), V(Tb.ps ? n(j(Vb.psi2, NaN), 1) : "—")]));
});
Lb += Jb.tab("Coeficientes de ponderação γf e fatores de combinação ψ", ["Casos", "Ação", X("γf usado"), X("γf (2024)"), X("γf fav."), X("ψ0"), X("ψ1"), X("ψ2")], Ob,
{ nota: "γf usado: Tabela 1 da NBR 8800, valores da edição de 2008; coluna 2024: Tabela 1 da revisão de 2024. " +
(Pb.length ? "O cálculo usa valor maior que o da revisão de 2024 em: " + Pb.join("; ") + " — a favor da segurança; nas demais ações, valores iguais. " : "Valores iguais nas duas edições. ") +
"ψ: Tabela 2, iguais nas edições de 2008 e 2024." });
Ib.elu.forEach(function (Sb) {
Object.keys(m(Sb.fatores)).forEach(function (Tb) {
var Ub = Ib.caso[Tb]; if (!Ub) return;
var Vb = Nb[Ub.tipo === "W" ? "W" : (Ub.categoria || (Ub.tipo === "G" ? "G-metalica" : "Q-cobertura"))]; if (!Vb) return;
var Wb = j(Sb.fatores[Tb], NaN), Xb = m(Vb.gf), Yb = m(Vb.ps), Zb = Ub.tipo === "G" ? [Xb.desf, Xb.fav] : [Xb.desf, j(Xb.desf, NaN) * j(Yb.psi0, NaN)];
if (!Zb.some(function (_b) { return i(_b) && Math.abs(_b - Wb) < 1e-6; })) Jb.aviso("Combinação " + Sb.id + ": o fator " + n(Wb, 2) + " do caso " + Tb + " não corresponde aos coeficientes da tabela de γf e ψ da " + Q("combinacoes") + ".");
});
});
}
function Qb(Sb) { var Tb = m(Sb.nocional); if (!i(j(Tb.fracao, NaN))) return ""; var Ub = k(Tb.dir).map(Number), Vb = Math.abs(Ub[0] || 0) > 0.5 ? (Ub[0] > 0 ? "+X" : "−X") : Math.abs(Ub[2] || 0) > 0.5 ? (Ub[2] > 0 ? "+Z" : "−Z") : "X/Z"; return "; nocional " + n(Tb.fracao * 100, 1) + " % em " + Vb; }
var Rb = Ib.combs.map(function (Sb) {
var Tb = m(Ib.an[Sb.id]), Ub = i(j(Tb.iteracoes, NaN)) ? " (" + G(Tb.iteracoes, "iteração", "iterações") + (Tb.convergiu === false ? ", NÃO convergiu" : "") + ")" : "";
if (Tb.convergiu === false) Jb.aviso("Combinação " + Sb.id + ": a análise de 2ª ordem não convergiu.");
return W([U(p(Sb.id)), U(p(Sb.tipo)), U(v(Sb.descricao)), U(v(Sb.nome)), U(Sb.tipo === "ELU" ? (Sb.segundaOrdem ? "2ª ordem" : "1ª ordem") + Ub + Qb(Sb) : "1ª ordem")]);
});
Lb += Jb.tab("Combinações de ações analisadas", ["Id", "Tipo", "Combinação", "Ação principal", "Análise"], Rb,
{ nota: "ELU: combinação última normal; ELS-rara e ELS-qp: combinações de serviço rara e quase permanente. Força nocional: força horizontal equivalente às imperfeições geométricas iniciais, em fração das cargas gravitacionais de cálculo." });
return Lb;
}
function eb(Ib, Jb, Kb) {
var Lb = Ib.M, Mb = m(Ib.r.analise), Nb = l(Lb.barras), Ob = { pilar: 0, viga: 0, tapamento: 0, escora: 0, contravento: 0, outra: 0 }, Pb = 0, Qb = 0, Rb = 0;
Nb.forEach(function (cc) { Ob[Oa(Ib, cc)] = (Ob[Oa(Ib, cc)] || 0) + 1; var dc = m(cc.libera); if (dc.i && dc.j) Pb++; else if (dc.j || dc.i) Qb++; if (cc.tracao) Rb++; });
var Sb = l(Lb.apoios), Tb = Sb[0] || {}, Ub = [];
if (Tb.ux && Tb.uy && Tb.uz) Ub.push("translações nas três direções"); if (Tb.ry) Ub.push("rotação em torno do eixo vertical"); if (Tb.rz) Ub.push("rotação no plano do pórtico"); if (Tb.rx) Ub.push("rotação fora do plano do pórtico");
var Vb = Y(Kb + ".1", "Modelo estrutural");
Vb += "<p>A estrutura foi analisada como pórtico espacial, com barras de seis graus de liberdade por nó (método dos deslocamentos): todos os pórticos, as colunas de tapamento, as terças e travessas como escoras e o contraventamento num único modelo. As terças e travessas entram no modelo como escoras birrotuladas, que transmitem as forças longitudinais e travam os pórticos; " +
(Ib.r.tercas || Ib.r.travessas ? "o dimensionamento delas é feito à parte, como vigas biapoiadas entre pórticos (" + Q("dimensionamento") + ")." : "o dimensionamento delas não faz parte deste cálculo (" + P("avisos") + ".4).") + "</p>";
var Wb = [
W([U("Nós"), V(String(l(Lb.nos).length || j(Mb.nNos, 0)))]), W([U("Barras"), V(String(Nb.length))]),
W([U("— pilares e vigas (segmentos)"), V(String(Ob.pilar + Ob.viga))]), W([U("— colunas de tapamento (segmentos)"), V(String(Ob.tapamento))]),
W([U("— escoras (terças e travessas)"), V(String(Ob.escora))]), W([U("— contraventamento"), V(String(Ob.contravento))]),
W([U("Elementos finitos de barra"), V(i(j(Mb.nElem, NaN)) ? String(Mb.nElem) : "—")]), W([U("Graus de liberdade"), V(i(j(Mb.nGL, NaN)) ? String(Mb.nGL) : "—")]),
W([U("Apoios (restringem " + (Ub.length ? Ub.join(", ") : "—") + ")"), V(String(Sb.length))]),
W([U("Barras rotuladas nas duas extremidades"), V(String(Pb))]), W([U("Barras rotuladas em uma extremidade"), V(String(Qb))]),
W([U("Barras só de tração (saem do modelo quando comprimidas)"), V(String(Rb))])
];
Vb += Jb.tab("Dados do modelo de cálculo", ["Item", X("Quantidade")], Wb);
Vb += Jb.fig(Ra(Ib, { titulo: "Modelo de cálculo", legenda: true, apoios: true }), "Modelo de cálculo: barras por tipo e apoios.");
Vb += Y(Kb + ".2", "Eixos e convenções");
Vb += "<p>Eixos globais: X ao longo do vão (do eixo A para o eixo " + p(Ib.eixos.xs.length ? ca(Ib.eixos.xs.length - 1) : "—") + "), Y vertical para cima e Z ao longo do comprimento (do eixo 1 para o eixo " + Ib.eixos.zs.length + "). Eixos locais das barras: x do nó inicial para o final e y na direção da altura da seção. Esforço normal N positivo de tração; momento Mz positivo comprime a face +y (mesa interna do pilar, mesa superior da viga). Nas tabelas de dimensionamento, Mx é o momento em torno do eixo de maior inércia (Mz da análise) e My em torno do de menor inércia.</p>";
Vb += Y(Kb + ".3", "Análise de 2ª ordem e imperfeições");
var Xb = m(Ib.r.deslocabilidade), Yb = l(Ib.r.decisoes).filter(function (cc) { return cc.tema === "Análise estrutural"; })[0];
var Zb = Ib.elu.length, _b = Ib.elu.filter(function (cc) { return cc.segundaOrdem; }).length;
Vb += "<p>As " + Zb + " combinações últimas foram analisadas " + (_b === Zb ? "em 2ª ordem" : "(" + _b + " em 2ª ordem)") + " — efeitos P-Δ e P-δ, com a matriz de rigidez geométrica iterada com o esforço normal até a convergência — com forças nocionais que representam as imperfeições geométricas iniciais. As combinações de serviço e os casos isolados foram analisados em 1ª ordem.</p>";
if (i(j(Xb.razao, NaN))) Vb += "<p>Deslocabilidade: a maior razão entre o deslocamento horizontal de 2ª ordem e o de 1ª ordem no topo dos pilares foi Δ2/Δ1 = " + n(Xb.razao, 3) + ", estrutura de <b>" + p(Xb.classe || "—") + "</b> deslocabilidade" + (Yb ? " (" + v(Yb.motivo) + ")" : "") + ".</p>";
if (Xb.classe === "grande") Vb += _("<b>Grande deslocabilidade.</b> Com Δ2/Δ1 acima do limite da norma, a NBR 8800 exige análise rigorosa; recomenda-se aumentar a rigidez lateral (perfis maiores, bases engastadas ou mísulas) e refazer o cálculo.", true);
Vb += Y(Kb + ".4", "Flambagem global");
var $b = l(Ib.r.flambagem);
if ($b.length) {
Vb += Jb.tab("Fator de carga crítica de flambagem global λcr (análise de autovalor)", ["Combinação", "Descrição", X("λcr (1º modo)"), X("2º modo")], $b.map(function (cc) { var dc = l(cc.modos); return W([U(p(cc.combinacao)), U(v(cc.nome)), V(n(j(cc.lambda, NaN), 3)), V(dc[1] ? n(j(dc[1].lambda, NaN), 3) : "—")]); }),
{ nota: "λcr é o fator pelo qual a combinação de cálculo teria de ser multiplicada para a estrutura flambar globalmente. Valor negativo: a instabilidade só ocorreria com as cargas em sentido oposto ao da combinação (caso de sucção do vento), sem significado para o carregamento real." });
var ac = l(Ib.r.decisoes).filter(function (cc) { return cc.tema === "Flambagem global"; })[0];
if (ac) Vb += "<p>" + v(H(ac.decisao)) + ". " + v(H(ac.motivo)) + ".</p>";
} else Vb += "<p>A análise de flambagem global não consta do resultado.</p>";
Vb += Y(Kb + ".5", "Decisões do sistema");
Vb += "<p>As decisões abaixo foram tomadas pelo sistema a partir da geometria, dos fechamentos, das telhas e dos resultados da análise; o motivo de cada uma fica registrado.</p>";
Vb += Jb.tab("Decisões do sistema e o motivo de cada uma", ["Tema", "Decisão", "Motivo"], l(Ib.r.decisoes).map(function (cc) { return W([U(v(cc.tema)), U(v(H(cc.decisao), "decisão")), U(v(H(cc.motivo), "decisão"))]); }), { classe: "decisoes" });
var bc = m(Ib.r.otimizacao);
if (l(bc.historico).length) {
Vb += Y(Kb + ".6", "Escolha dos perfis (otimização)");
Vb += Jb.tab("Rodadas de cálculo da escolha dos perfis", ["Rodada", "Perfis alterados", X("Barras/limites que falham"), X("Peso (kg)")], l(bc.historico).map(function (cc) {
var dc = m(cc.perfis), ec = Object.keys(dc).map(function (fc) { return p(fc) + ": " + v(fc === "contraventoDiametro" ? "Ø " + n(j(dc[fc], NaN), 1) + " mm" : dc[fc]); }).join("; ");
return W([V(String(cc.iteracao)), U(ec || "perfis iniciais"), V(i(j(cc.falhas, NaN)) ? String(cc.falhas) : "—"), V(n(j(cc.peso, NaN), 1))]);
}), { nota: k(bc.log).length ? k(bc.log).map(function (cc) { return v(cc); }).join("<br>") : "Sem alteração de perfis." });
}
return Vb;
}
var fb = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
function gb(Ib, Jb) { return i(Ib) ? n(Ib * 100, Jb == null ? 2 : Jb) + d + "%" : "—"; }
function hb(Ib, Jb) { return i(Ib) ? n(Ib, Jb == null ? 2 : Jb) + d + "%" : "—"; }
function ib(Ib) { if (!(Ib > 0)) return "—"; var Jb = String(Math.ceil(Math.log(Ib) / Math.LN10)); return "10" + Jb.split("").map(function (Kb) { return fb[Kb] || Kb; }).join(""); }
function jb(Ib, Jb, Kb) {
var Lb = Ib.r, Mb = R, Nb = m(Lb.analise), Ob = m(Lb.deslocabilidade), Pb = !!(Lb.tercas || Lb.travessas), Qb = !!(Lb.ligacoes && l(Lb.ligacoes.lista).length);
var Rb = NaN; Ib.elu.forEach(function (bc) { var cc = j(m(bc.nocional).fracao, NaN); if (i(cc) && !i(Rb)) Rb = cc; });
var Sb = Ob.classe && Ob.classe !== "pequena", Tb = Y(Kb + ".1", "Método de cálculo");
Tb += "<p>A estrutura foi calculada pelo OrçaPRO" + (Ib.op.versao ? " " + v(Ib.op.versao) : "") + ", módulo de estruturas de aço, nas etapas abaixo. Cada etapa usa o resultado da anterior, e todas estão documentadas neste memorial — dados, expressões, valores intermediários e resultados.</p>";
var Ub = [
["Ações", "Peso próprio pela área das seções; cargas permanentes e sobrecarga de cobertura; " + (Ib.vento
? "vento calculado a partir da localização da obra: V0 pelo mapa de isopletas digitalizado, interpolado no ponto da obra entre as isopletas vizinhas; fatores S1, S2 e S3; coeficientes de pressão externa por zona e de pressão interna pelas aberturas; um caso de carga para cada direção e cada pressão interna"
: "pressões de vento por face, aplicadas ao modelo"), "NBR 6120; NBR 6123", Q("acoes")],
["Combinações", "Todas as combinações últimas normais e de serviço (raras e quase permanentes) entre os casos de carga, com ação permanente favorável quando ela alivia", "NBR 8681; NBR 8800", Q("combinacoes")],
["Análise estrutural", "Pórtico espacial pelo método dos deslocamentos: barras de Euler-Bernoulli com 12 graus de liberdade, rótulas por condensação estática; terças e travessas como escoras; contraventamento em barras só de tração (a diagonal comprimida sai do modelo, com iteração até o conjunto de barras ativas estabilizar)", "NBR 8800", Q("modelo")],
["2ª ordem e imperfeições", "Análise não linear geométrica (P-Δ e P-δ): matriz de rigidez geométrica consistente iterada com o esforço normal até a convergência, barras subdivididas para o efeito local; forças nocionais de " + (i(Rb) ? n(Rb * 100, 1) + d + "%" : "—") + " das cargas gravitacionais de cálculo (imperfeição geométrica); rigidez reduzida a 80 % quando a deslocabilidade não é pequena (imperfeição de material); deslocabilidade pela razão Δ2/Δ1, com os limites " + (b() === "2008" ? "1,1 e 1,4 (4.9.4)" : "1,13 e 1,55 (4.10)") + " da edição " + b(), "NBR 8800:" + b(), Q("modelo")],
["Flambagem global", "Problema de autovalor com a rigidez geométrica em cada combinação última: fator de carga crítica λcr e forma dos modos", "—", Q("modelo")],
["Barras laminadas e soldadas", "Todas as barras, em todas as combinações últimas e em estações ao longo do comprimento, com os esforços de 2ª ordem: tração; compressão (flambagem por flexão, torção e flexo-torção, flambagem local " + (b() === "2008" ? "pelo fator Q do Anexo F" : "por área efetiva") + "); flexão (FLT com os trechos destravados de cada mesa e Cb, FLM, FLA); cortante; força axial com momentos. Comprimento de flambagem igual ao destravado (K = 1, análise de 2ª ordem com imperfeições)", "NBR 8800", Q("dimensionamento")]
];
if (Pb) Ub.push(["Terças e travessas (formados a frio)", "Vigas biapoiadas entre pórticos, em flexão oblíqua, com a mesa livre comprimida nas combinações de sucção; método da resistência direta, com as forças e os momentos críticos local, distorcional e global calculados pelo método das faixas finitas na própria seção", "NBR 14762:2010", Q("dimensionamento")]);
if (Qb) Ub.push(["Ligações", "Placas de base e chumbadores, ligação viga-pilar e emenda da cumeeira por chapa de extremidade, clipes de terça e ligações do contraventamento: parafusos, soldas, chapas, chumbadores e concreto sob a placa, com os esforços de todas as combinações últimas; escolhido o menor arranjo que atende", "NBR 8800; NBR 14762; AISC Design Guide 1 (placa de base)", Q("dimensionamento")]);
Ub.push(["Estados-limites de serviço", "Deslocamentos nas combinações de serviço raras, em 1ª ordem, comparados aos limites", "NBR 8800" + (Pb ? "; NBR 14762" : ""), Q("servico")]);
if (l(m(Lb.otimizacao).historico).length) Ub.push(["Escolha dos perfis", "Para cada grupo, o perfil mais leve da mesma família que atende a todas as verificações; a análise é refeita a cada troca (rigidez e peso mudam) até fechar", "—", Q("modelo")]);
Tb += Jb.tab("Etapas do cálculo e método de cada uma", ["Etapa", "Método", "Norma", "Neste memorial"], Ub.map(function (bc) { return W([U("<b>" + bc[0] + "</b>"), U(bc[1]), U(bc[2]), U(bc[3])]); }), { classe: "compacta metodo" });
Tb += "<p>Neste projeto: " + G(Ib.elu.length, "combinação última analisada", "combinações últimas analisadas") + " em 2ª ordem" + (i(j(Nb.nGL, NaN)) ? ", num modelo de " + n(Nb.nGL, 0) + " graus de liberdade" : "") +
(Ob.classe ? "; deslocabilidade " + p(Ob.classe) + (i(j(Ob.razao, NaN)) ? " (Δ2/Δ1 = " + n(Ob.razao, 3) + ")" : "") + (Sb ? ", com a rigidez reduzida a 80 %" : ", sem redução de rigidez") : "") +
(i(j(Lb.tempoMs, NaN)) ? "; tempo de processamento de " + o(Lb.tempoMs / 1000, 1, "s") : "") + ".</p>";
Tb += '<h3 class="nova-pag">' + Kb + ".2 Validação do programa</h3>";
Tb += "<p>Cada parte do programa é conferida contra uma referência independente — programa de análise estrutural de terceiros, bases de dados de perfis, exemplos resolvidos publicados e os exemplos da própria norma. As conferências são automáticas e repetidas a cada versão do programa; os resultados são estes:</p>";
var Vb = Mb.pynite, Wb = Mb.secao, Xb = Mb.fsm, Yb = Mb.exemplos, Zb = Mb.vento, _b = Ib.iso && Ib.iso.MEDIDAS ? Ib.iso : null, $b = [];
$b.push(W([U("<b>Análise de 1ª ordem</b>"), U("PyNite — programa de análise matricial de pórticos espaciais, de código aberto: o mesmo galpão (pórticos de alma cheia, terças rotuladas, contraventamento em X só de tração na cobertura e nas paredes), com bases rotuladas e engastadas, sob peso próprio, permanente e vento nas duas direções"),
U("Deslocamentos de todos os nós, reações e esforços normais: diferença relativa menor que " + ib(Math.max(Vb.primeira.desloc, Vb.primeira.reacao, Vb.primeira.N)) + " (resultados iguais); momento fletor máximo de cada barra: até " + gb(Vb.primeira.Mz) + " do maior momento")]));
$b.push(W([U("<b>Análise de 2ª ordem</b>"), U("PyNite, análise P-Δ, nos mesmos modelos (bases rotuladas e engastadas)"),
U("Deslocamentos até " + gb(Vb.segunda.desloc) + "; reações até " + gb(Vb.segunda.reacao) + "; esforços normais até " + gb(Vb.segunda.N) + "; momentos até " + gb(Vb.segunda.Mz) + " (relativo ao maior valor de cada combinação)")]));
$b.push(W([U("<b>Propriedades de perfis I laminados</b>"), U("Base de perfis do AISC (Shapes Database v15): " + Wb.perfisW + " perfis W"),
U("Área até " + hb(Wb.A) + "; Ix até " + hb(Wb.Ix) + "; Iy até " + hb(Wb.Iy) + "; Zx até " + hb(Wb.Zx) + "; Zy até " + hb(Wb.Zy) + "; Cw até " + hb(Wb.Cw) + "; J até " + hb(Wb.J))]));
$b.push(W([U("<b>Propriedades de tubos</b>"), U("Base do AISC: " + Wb.tubos + " tubos retangulares e quadrados e tubos circulares"), U("Área, inércias e constante de torção até " + hb(Wb.tubosMax))]));
$b.push(W([U("<b>Propriedades de perfis formados a frio</b>"), U("sectionproperties — programa de elementos finitos para seções, de código aberto: " + Wb.frio.secoes + " perfis Ue, Z e U com os cantos arredondados"),
U("Área até " + hb(Wb.frio.A) + "; inércias até " + hb(Wb.frio.I) + "; Cw até " + hb(Wb.frio.Cw) + "; J até " + hb(Wb.frio.J) + "; centro de torção a até " + o(Wb.frio.centro, 2, "mm"))]));
$b.push(W([U("<b>Flambagem elástica de perfis formados a frio (faixas finitas)</b>"), U("pycufsm (versão em Python do CUFSM 5): " + Xb.curvas + " curvas de assinatura (Ue, Z, U e cartola, em compressão e flexão), mesma malha; valores publicados por Pierin, Silva e La Rovere (2013) para " + Xb.publicados + " perfis"),
U("Curvas: diferença até " + gb(Xb.desvio, 3) + "; esforços críticos locais até " + hb(Xb.local) + " dos publicados; distorcionais de " + hb(Xb.distorcional[0], 1) + " a " + hb(Xb.distorcional[1], 1) + " (sempre abaixo dos publicados: a favor da segurança)")]));
$b.push(W([U("<b>Dimensionamento (NBR 8800 e NBR 14762)</b>"), U(Yb.exemplos + " exemplos resolvidos publicados, com os passos de cálculo: manual Galpões para usos gerais (Instituto Aço Brasil/CBCA), guia de ligações da Gerdau, exercícios resolvidos de cursos de estruturas de aço e de perfis formados a frio (IME, UFAL, UFERSA) e trabalhos acadêmicos (UFMG, UFSJ, UTFPR, UFU, UFES)"),
U(Yb.rodaram + " exemplos com verificações comparáveis às do programa (os outros " + (Yb.exemplos - Yb.rodaram) + " tratam de verificação que o programa não faz — ligação por atrito —, usam outro método ou outra seção, ou não trazem os passos); " +
Yb.conferem + " de " + Yb.verificacoes + " comparações dentro da tolerância (em geral 1 %)" + (Yb.verificacoes > Yb.conferem ? "; as " + (Yb.verificacoes - Yb.conferem) + " restantes ficam a favor da segurança" : "") + ". Onde a fonte contraria a norma (por exemplo, momento plástico acima do teto 1,50·W·fy de 5.4.2.2), a comparação é feita com o valor da norma e o erro da fonte fica registrado no relatório de validação")]));
$b.push(W([U("<b>Vento (NBR 6123)</b>"), U("Texto da norma: tabelas transcritas no programa lidas de volta, célula a célula; tabelas que estão como imagem na norma, por segunda transcrição independente; os " + Zb.anexoD + " exemplos resolvidos do Anexo D da norma"),
U("Tabela 2 (" + Zb.tabela2 + " células), Tabela 4 (" + Zb.tabela4 + " células), Tabelas 1, 3, 5, 6, 17 e 18 iguais às da norma; os " + Zb.anexoD + " exemplos do Anexo D reproduzidos (coeficiente de pressão interna)")]));
if (_b) { var ac = _b.MEDIDAS; $b.push(W([U("<b>Mapa de isopletas (V0)</b>"), U("Figura 1 da NBR 6123 digitalizada da imagem da norma e georreferenciada por " + ac.cruzamentos + " cruzamentos de meridianos e paralelos desenhados no próprio mapa"),
U("Eixo das isopletas digitalizadas a " + o(ac.desvioP50Km, 1, "km") + " do traço da norma na mediana (" + o(ac.desvioP95Km, 1, "km") + " no percentil 95; " + o(ac.desvioMaxKm, 1, "km") + " no máximo). Precisão adotada: ±" + n(_b.PRECISAO_KM, 0) + " km na posição das isopletas — o V0 adotado é o limite superior dessa faixa, arredondado para cima")])); }
Tb += Jb.tab("Validação do programa: referência independente e resultado de cada parte", ["Parte do programa", "Referência independente", "Resultado"], $b, { classe: "compacta validacao", attrs: ' data-validacao="1"',
nota: "Desvio relativo = |programa − referência| ÷ referência (na análise, ÷ maior valor da combinação). Conferências do repositório do programa: comparação com o PyNite, propriedades de seções, faixas finitas, exemplos resolvidos e vento." });
Tb += "<p>Além da validação do programa, este cálculo traz as próprias conferências, impressas no memorial: equilíbrio de cada caso de carga (soma das cargas aplicadas × soma das reações, " + Q("reacoes") + "), ações permanentes declaradas × aplicadas ao modelo, pesos, correspondência dos casos de vento e coerência dos textos (" + Q("avisos") + ").</p>";
return Tb;
}
function kb(Ib) {
var Jb = null;
Ib.membros.forEach(function (Kb) { if (Kb.papel !== "pilar" && Kb.papel !== "viga") return; var Lb = Ib.res[Kb.id]; if (!Lb || !i(Lb.razao)) return; if (!Jb || Lb.razao > Ib.res[Jb.id].razao) Jb = Kb; });
return Jb;
}
function lb(Ib, Jb, Kb) {
var Lb = kb(Ib), Mb = "";
if (!Lb) return "<p>Sem resultados de barras para apresentar os esforços.</p>";
var Nb = j(Lb.k, 0), Ob = Ib.membros.filter(function (Vb) { return Vb.k === Nb && (Vb.papel === "pilar" || Vb.papel === "viga"); });
Mb += Y(Kb + ".1", "Pórtico típico");
Mb += "<p>Os esforços são apresentados para o pórtico do eixo " + (Nb + 1) + " (z = " + o(j(k(Ib.L.zs)[Nb], NaN), 2, "m") + "), que contém a barra de maior aproveitamento entre pilares e vigas (" + p(Lb.id) + ", " + n(Ib.res[Lb.id].razao, 3) + "). Barras do pórtico: " + Ob.map(function (Vb) { return p(Vb.id) + " (" + v(m(Vb.secao).nome) + ")"; }).join(", ") + ".</p>";
var Pb = [];
Ob.slice().sort(function (Vb, Wb) { return j(m(Ib.res[Wb.id]).razao, 0) - j(m(Ib.res[Vb.id]).razao, 0); }).forEach(function (Vb) { var Wb = m(m(Ib.res[Vb.id]).pior).comb; if (Wb && Ib.comb[Wb] && Pb.indexOf(Wb) < 0) Pb.push(Wb); });
Pb = Pb.slice(0, 3);
Mb += Y(Kb + ".2", "Diagramas de esforços solicitantes de cálculo");
Mb += "<p>Combinações que governam o dimensionamento das barras do pórtico: " + (Pb.length ? Pb.map(function (Vb) { return qa(Ib, Vb); }).join("; ") : "—") + ". Esforços de cálculo de 2ª ordem; valores nas extremidades de cada barra e no ponto de máximo.</p>";
Pb.forEach(function (Vb) { Mb += Jb.fig(Ma(Ib, Nb, Vb), "Diagramas de esforço normal, cortante e momento fletor no plano do pórtico do eixo " + (Nb + 1) + " — combinação " + qa(Ib, Vb) + "."); });
var Qb = Ob.map(function (Vb) {
var Wb = { nmin: [Infinity, ""], nmax: [-Infinity, ""], v: [0, ""], mmin: [Infinity, ""], mmax: [-Infinity, ""] }, Xb = false;
Ib.elu.forEach(function (Zb) { k(Vb.segs).forEach(function (_b) { oa(Ib, Zb.id, _b).forEach(function ($b) {
Xb = true; var ac = j($b.N, 0), bc = Math.abs(j($b.Vy, 0)), cc = j($b.Mz, 0);
if (ac < Wb.nmin[0]) Wb.nmin = [ac, Zb.id]; if (ac > Wb.nmax[0]) Wb.nmax = [ac, Zb.id]; if (bc > Wb.v[0]) Wb.v = [bc, Zb.id]; if (cc < Wb.mmin[0]) Wb.mmin = [cc, Zb.id]; if (cc > Wb.mmax[0]) Wb.mmax = [cc, Zb.id];
}); }); });
function Yb(Zb) { return Xb && i(Zb[0]) ? n(Zb[0], 2) + ' <span class="nota">' + p(Zb[1]) + "</span>" : "—"; }
return W([U(p(Vb.id)), U(K[Vb.papel] || p(Vb.papel)), V(Yb(Wb.nmin)), V(Yb(Wb.nmax)), V(Yb(Wb.v)), V(Yb(Wb.mmin)), V(Yb(Wb.mmax))]);
});
Mb += Jb.tab("Esforços extremos de cálculo nas barras do pórtico do eixo " + (Nb + 1) + " (todas as combinações últimas)", ["Barra", "Tipo", X("N mín (kN)"), X("N máx (kN)"), X("|V| máx (kN)"), X("M mín (kN·m)"), X("M máx (kN·m)")], Qb,
{ nota: "Ao lado de cada valor, a combinação em que ocorre. N negativo: compressão. M = momento no plano do pórtico (eixo de maior inércia)." });
Mb += Y(Kb + ".3", "Deslocamentos");
var Rb = l(Ib.r.servico).filter(function (Vb) { var Wb = Ib.mem[Vb.membro]; return Wb && Wb.k === Nb; }).sort(function (Vb, Wb) { return j(Wb.razao, 0) - j(Vb.razao, 0); });
var Sb = Rb.length && Rb[0].comb ? Rb[0].comb : (Ib.els.filter(function (Vb) { return Vb.tipo === "ELS-rara"; })[0] || {}).id;
if (Sb) Mb += Jb.fig(Na(Ib, Nb, Sb), "Deformada do pórtico do eixo " + (Nb + 1) + " na combinação de serviço " + qa(Ib, Sb) + ", que governa o deslocamento do pórtico. Valores em milímetros.");
var Tb = m(Ib.op.imagens);
if (B(Tb.deformada)) Mb += Jb.fig('<img src="' + p(Tb.deformada) + '" alt="Deformada">', "Deformada da estrutura no modelo 3D do sistema (imagem da tela).");
Mb += "<p>Os deslocamentos-limite estão verificados na " + Q("servico") + ".</p>";
var Ub = l(Ib.r.flambagem).filter(function (Vb) { return j(Vb.lambda, -1) > 0 && l(Vb.modos).length; }).sort(function (Vb, Wb) { return Vb.lambda - Wb.lambda; })[0];
if (Ub) {
Mb += Y(Kb + ".4", "Modo de flambagem global");
Mb += Jb.fig(Ra(Ib, { titulo: "Modo de flambagem global", modo: "flambagem", desloc: l(Ub.modos)[0].desloc }), "Primeiro modo de flambagem global na combinação " + qa(Ib, Ub.combinacao) + ": λcr = " + n(j(Ub.lambda, NaN), 3) + ". Cinza: estrutura indeformada; azul: forma do modo (amplitude ilustrativa).");
if (B(Tb.flambagem)) Mb += Jb.fig('<img src="' + p(Tb.flambagem) + '" alt="Modo de flambagem">', "Modo de flambagem global no modelo 3D do sistema (imagem da tela).");
}
Mb += Y(Kb + (Ub ? ".5" : ".4"), "Aproveitamento das barras");
Mb += Jb.fig(Ra(Ib, { titulo: "Aproveitamento das barras", modo: "aproveitamento", legenda: true }), "Aproveitamento das barras no estado-limite último (razão entre o esforço solicitante e o resistente na verificação que governa). Detalhes na " + Q("dimensionamento") + ".");
return Mb;
}
function mb(Ib) {
var Jb = m(Ib.travamentos), Kb = function (Lb) { return k(Lb).length ? k(Lb).map(function (Mb) { return n(j(Mb, NaN), 2); }).join("; ") + " m" : "só nas extremidades"; };
if (Ib.papel === "viga") return "mesa superior travada pelas terças em: " + Kb(Jb.mais) + "; mesa inferior travada em: " + Kb(Jb.menos);
if (Ib.papel === "pilar") return "mesa externa travada pelas travessas em: " + Kb(Jb.menos) + "; mesa interna travada em: " + Kb(Jb.mais);
return "mesa externa travada pelas travessas do oitão em: " + Kb(Jb.menos) + "; mesa interna travada em: " + Kb(Jb.mais);
}
function nb(Ib, Jb) {
if (typeof Ib !== "number") return v(Ib, Jb);
if (!i(Ib)) return v(String(Ib), Jb);
var Kb = Math.abs(Ib), Lb = Ib % 1 === 0 ? 0 : Kb >= 1000 ? 0 : Kb >= 100 ? 1 : Kb >= 10 ? 2 : Kb >= 1 ? 3 : 4;
return n(Ib, Lb);
}
function ob(Ib, Jb, Kb, Lb) {
var Mb = l(Kb.passos).map(function (Sb) { return W([U(r(v(Sb.rotulo, Lb))), U(Sb.formula ? '<span class="eq">' + r(v(Sb.formula, Lb)) + "</span>" : ""), U(r(nb(Sb.valor, Lb)), "r"), U(Sb.extra ? r(v(Sb.extra, Lb)) : "")]); });
var Nb = j(Kb.razao, NaN) <= 1 + 1e-9, Ob = pb(Kb.unidade), Pb = Ob ? d + p(Kb.unidade) : "";
var Qb = Nb ? " ≤ " : " > ";
var Rb = Ob ? "S<sub>d</sub> = " + n(j(Kb.solicitante, NaN), 2) + Pb + Qb + "R<sub>d</sub> = " + n(j(Kb.resistencia, NaN), 2) + Pb + " → S<sub>d</sub>/R<sub>d</sub> = " + n(j(Kb.razao, NaN), 3)
: "valor da expressão = " + n(j(Kb.solicitante, NaN), 3) + Qb + n(j(Kb.resistencia, NaN), 2);
Mb.push(W([U("<b>Verificação</b>"), U(Rb), V("<b>" + n(j(Kb.razao, NaN), 3) + "</b>"), U($(Nb))], "tot"));
return Jb.tab(r(v(Kb.nome, Lb)) + " — " + r(v(Kb.item, Lb)), ["Passo", "Expressão", X("Resultado"), "Observação"], Mb, { classe: "verif" });
}
function pb(Ib) { return Ib != null && String(Ib).trim() !== "" && String(Ib).trim() !== "—"; }
function qb(Ib, Jb, Kb, Lb) {
if (!Kb) return "";
if (Kb.ok === false && !l(Kb.verificacoes).length) return _("<b>" + p(Lb) + ": nenhum perfil passa.</b> " + v(Kb.motivo) + (Kb.sugestao ? ". " + v(Kb.sugestao) : "") + ".", true);
var Mb = m(Kb.secao), Nb = "", Ob = Kb.tipo === "terca", Pb = [];
Pb.push(W([U("Perfil"), U(v(Kb.perfil) + (Mb.tipo ? " (" + v(Mb.tipo) + ", formado a frio)" : ""))]));
if (i(j(Mb.bw, NaN))) Pb.push(W([U("Seção"), U("b<sub>w</sub> = " + o(j(Mb.bw, NaN), 0, "mm") + "; b<sub>f</sub> = " + o(j(Mb.bf, NaN), 0, "mm") + "; D = " + o(j(Mb.D, NaN), 0, "mm") + "; t = " + o(j(Mb.t, NaN), 2, "mm"))]));
Pb.push(W([U("Aço"), U(v(Kb.aco) + (i(j(Mb.fy, NaN)) ? ": fy = " + o(Mb.fy, 0, "MPa") + "; fu = " + o(j(Mb.fu, NaN), 0, "MPa") : ""))]));
if (i(j(Kb.massa, NaN))) Pb.push(W([U("Massa"), U(o(Kb.massa, 2, "kg/m"))]));
Pb.push(W([U("Vão (biapoiada entre " + (Ob ? "pórticos" : "pilares") + ")"), U(o(j(Kb.vao, NaN), 3, "m"))]));
if (i(j(Kb.faixa, NaN))) Pb.push(W([U("Faixa de influência"), U(o(Kb.faixa, 3, "m"))]));
if (Kb.linhas != null) Pb.push(W([U(Ob ? "Linhas de correntes por vão" : "Linhas de tirantes por vão"), U(p(Kb.linhas) + (i(j(Kb.entreLinhas, NaN)) ? " (trechos de " + o(Kb.entreLinhas, 3, "m") + ")" : ""))]));
if (Kb.nLinhas != null) Pb.push(W([U("Linhas no galpão e comprimento total"), U(p(Kb.nLinhas) + " linhas; " + o(j(Kb.comprimentoTotal, NaN), 2, "m"))]));
if (Kb.combinacaoGovernante) Pb.push(W([U("Combinação que governa"), U(v(Kb.combinacaoGovernante))]));
var Qb = m(Kb.esforcos); if (i(j(Qb.Mx, NaN))) Pb.push(W([U("Esforços de cálculo no meio do vão"), U("Mx = " + o(Qb.Mx, 2, "kN·m") + "; My = " + o(j(Qb.My, NaN), 2, "kN·m") + "; Vy = " + o(j(Qb.Vy, NaN), 2, "kN"))]));
Nb += Jb.tab("Dados — " + p(Lb.toLowerCase()), ["Item", "Valor"], Pb, { classe: "ficha" });
var Rb = m(Kb.cargas), Sb = [["Permanente — terça/travessa (G)", "Gn", "Gt"], ["Permanente — telha e instalações (G2)", "G2n", "G2t"], ["Sobrecarga (Q)", "Qn", "Qt"]], Tb = [];
Sb.forEach(function (Ub) { if (Rb[Ub[1]] != null || Rb[Ub[2]] != null) Tb.push(W([U(Ub[0]), V(n(j(Rb[Ub[1]], NaN), 3)), V(n(j(Rb[Ub[2]], NaN), 3))])); });
if (Rb.Wp != null) Tb.push(W([U("Vento — pressão"), V(n(j(Rb.Wp, NaN), 3)), V("—")]));
if (Rb.Ws != null) Tb.push(W([U("Vento — sucção"), V(n(j(Rb.Ws, NaN), 3)), V("—")]));
Nb += Jb.tab("Cargas características (kN/m)", ["Ação", X("Perpendicular ao fechamento"), X("No plano do fechamento")], Tb);
Nb += Jb.tab("Combinações últimas (kN/m)", ["Combinação", X("q perpendicular"), X("q no plano"), "Mesa livre comprimida"], l(Kb.combinacoes).map(function (Ub) { return W([U(v(Ub.nome)), V(n(j(Ub.qPerp, NaN), 3)), V(n(j(Ub.qPlano, NaN), 3)), U(Ub.succao ? "sim (sucção)" : "não")]); }));
Nb += "<p>Resultado: aproveitamento " + n(j(Kb.razao, NaN), 3) + (Kb.governante ? ", governado por " + v(I(Kb.governante)) : "") + " — " + $(Kb.ok !== false && j(Kb.razao, 0) <= 1 + 1e-9) + ".</p>";
l(Kb.verificacoes).forEach(function (Ub) { Nb += ob(Ib, Jb, Ub, Lb); });
k(Kb.avisos).forEach(function (Ub) { Nb += '<p class="nota">' + v(Ub) + "</p>"; });
if (l(Kb.alternativas).length > 1) Nb += '<p class="nota">Perfis avaliados que também passam: ' + l(Kb.alternativas).slice(1).map(function (Ub) { return v(Ub.perfil) + " (" + n(j(Ub.massa, NaN), 2) + " kg/m)"; }).join("; ") + ".</p>";
if (Kb.ok === false && Kb.sugestao) Nb += _("<b>Não atende.</b> " + v(Kb.sugestao), true);
return Nb;
}
function rb(Ib, Jb, Kb) {
var Lb = m(Ib.r.ligacoes), Mb = l(Lb.lista); if (!Mb.length) return "";
var Nb = "<p>As ligações foram dimensionadas com os esforços de todas as combinações últimas, escolhendo o menor arranjo que passa (espessura de chapa, diâmetro de parafusos e chumbadores, perna de solda). O arranjo de cada uma é o que vai para o detalhamento.</p>";
Nb += Jb.tab("Resumo das ligações", ["Ligação", "Arranjo", X("Aproveit."), "Verificação que governa", "Situação"], Mb.map(function (Ob) {
return W([U("<b>" + v(Ob.nome) + "</b>"), U(v(Ob.resumo)), V(n(j(Ob.razao, NaN), 3)), U(v(Ob.governante)), U($(Ob.ok !== false))], Ob.ok === false ? "linha-falha" : "");
}), { classe: "compacta" });
Mb.forEach(function (Ob) {
var Pb = m(Lb[Ob.id]);
Nb += Z(v(Ob.nome));
Nb += "<p>" + v(H(Ob.resumo || Pb.resumo)) + ". Aproveitamento " + n(j(Pb.razao, NaN), 3) + (Pb.governante ? ", governado por " + v(I(Pb.governante)) : "") + " — " + $(Pb.ok !== false) + ".</p>";
if (Ob.decisao || Pb.decisao) Nb += '<p class="nota">Decisão do sistema: ' + v(Ob.decisao || Pb.decisao) + "</p>";
l(Pb.verificacoes).forEach(function (Qb) { Nb += ob(Ib, Jb, Qb, "ligação " + Ob.id); });
k(Pb.notas).forEach(function (Qb) { Nb += '<p class="nota">' + v(Qb) + "</p>"; });
if (Pb.ok === false || Ob.ok === false) Nb += _("<b>Ligação não atende.</b> " + v(Ob.sugestao || Pb.sugestao || "Revisar o arranjo."), true);
});
k(Lb.avisos).forEach(function (Ob) { Nb += '<p class="nota">' + v(Ob) + "</p>"; });
return Nb;
}
function sb(Ib, Jb, Kb, Lb) {
var Mb = Ib.mem[Kb], Nb = Ib.res[Kb]; if (!Mb || !Nb) return "";
var Ob = m(Mb.secao), Pb = m(Mb.aco), Qb = m(Mb.flambagem), Rb = Z(Lb);
var Sb = [
W([U("Barra"), U(p(Kb) + " — " + (K[Mb.papel] || p(Mb.papel)) + ", " + ha(Ib, Mb))]), W([U("Perfil"), U(v(Ob.nome))]),
W([U("Aço"), U(v(Pb.id) + ": fy = " + o(j(Pb.fy, NaN), 0, "MPa") + "; fu = " + o(j(Pb.fu, NaN), 0, "MPa"))]),
W([U("Comprimento"), U(o(j(Mb.L, NaN), 3, "m"))]),
W([U("Comprimentos de flambagem"), U("Lx = " + o(j(Qb.Lx, NaN), 3, "m") + "; Ly = " + o(j(Qb.Ly, NaN), 3, "m") + "; Lz = " + o(j(Qb.Lz, NaN), 3, "m") + " (K = 1, análise de 2ª ordem com imperfeições)")]),
W([U("Travamentos laterais"), U(mb(Mb))])
];
if (k(Mb.maosFrancesas).length) Sb.push(W([U("Mãos-francesas"), U(k(Mb.maosFrancesas).map(function (Ub) { return n(j(Ub, NaN), 2); }).join("; ") + " m (definidas pelo cálculo)")]));
Rb += Jb.tab("Dados da barra " + p(Kb), ["Item", "Valor"], Sb, { classe: "ficha" });
var Tb = m(Nb.pior);
if (Tb.comb) Rb += Jb.tab("Esforços solicitantes de cálculo na seção que governa", [X("Combinação"), X("x (m)"), X("N (kN)"), X("Mx (kN·m)"), X("My (kN·m)"), X("Vy (kN)"), X("Vx (kN)")],
[W([V(p(Tb.comb)), V(n(j(Tb.x, NaN), 2)), V(n(j(Tb.N, NaN), 2)), V(n(j(Tb.Mz, NaN), 2)), V(n(j(Tb.My, NaN), 2)), V(n(j(Tb.Vy, NaN), 2)), V(n(j(Tb.Vz, NaN), 2))])],
{ nota: "x medido a partir do nó inicial da barra; N negativo: compressão; Mx = momento em torno do eixo de maior inércia (Mz da análise); Vy na direção da alma. Combinação " + qa(Ib, Tb.comb) + "." });
Rb += "<p>Resultado: aproveitamento " + n(j(Nb.razao, NaN), 3) + (Nb.governante ? ", governado por " + v(I(Nb.governante)) : "") + " — " + $(Nb.ok) + ".</p>";
if (!Nb.ok && Nb.sugestao) Rb += _("<b>Barra não atende.</b> " + v(Nb.sugestao), true);
l(Nb.verificacoes).forEach(function (Ub) { Rb += ob(Ib, Jb, Ub, "barra " + Kb); });
k(Nb.avisos).forEach(function (Ub) { Rb += '<p class="nota">' + v(Ub) + "</p>"; });
return Rb;
}
function tb(Ib, Jb, Kb) {
var Lb = "<p>Cada barra da estrutura principal foi verificada em todas as combinações últimas e em todas as estações ao longo do comprimento, com os esforços de 2ª ordem. Para cada grupo, a barra de maior aproveitamento é apresentada com todos os passos; a tabela-resumo traz todas as barras." +
(Ib.r.tercas || Ib.r.travessas ? " Terças e travessas (perfis formados a frio) são verificadas como vigas biapoiadas pela NBR 14762." : "") + (Ib.r.ligacoes ? " As ligações vêm em seguida." : "") + " Edição da norma indicada em cada verificação.</p>";
var Mb = 0;
["pilar", "viga", "tapamento"].forEach(function (Qb) {
var Rb = ra(Ib, Qb); if (!Rb) return;
Mb++;
var Sb = m(m(Ib.r.grupos)[Qb]);
Lb += Y(Kb + "." + Mb, J[Qb] + " — " + v(m(Ib.mem[Rb].secao).nome));
if (Sb.governaELS && Sb.membro && Sb.membro !== Rb) Lb += '<p class="nota">O grupo é governado pelo deslocamento-limite de serviço (barra ' + p(Sb.membro) + ", razão " + n(j(Sb.razao, NaN), 3) + "; " + Q("servico") + "). Abaixo, a barra de maior aproveitamento no estado-limite último.</p>";
Lb += sb(Ib, Jb, Rb, "Barra que governa no ELU: " + p(Rb));
});
[["Terças", Ib.r.tercas], ["Travessas laterais", m(Ib.r.travessas).lateral], ["Travessas dos oitões", m(Ib.r.travessas).oitao]].forEach(function (Qb) {
if (!Qb[1] || typeof Qb[1] !== "object") return;
Mb++;
Lb += Y(Kb + "." + Mb, Qb[0] + (Qb[1].perfil ? " — " + v(Qb[1].perfil) : ""));
Lb += qb(Ib, Jb, Qb[1], Qb[0]);
});
if (Ib.r.ligacoes && l(Ib.r.ligacoes.lista).length) { Mb++; Lb += Y(Kb + "." + Mb, "Ligações") + rb(Ib, Jb, Kb + "." + Mb); }
var Nb = {}; l(Ib.r.servico).forEach(function (Qb) { if (!Nb[Qb.membro] || j(Qb.razao, 0) > j(Nb[Qb.membro].razao, 0)) Nb[Qb.membro] = Qb; });
var Ob = Ib.membros.map(function (Qb) { return Qb.id; }).filter(function (Qb) { return Ib.res[Qb]; });
Object.keys(Ib.res).forEach(function (Qb) { if (Ob.indexOf(Qb) < 0) Ob.push(Qb); });
var Pb = Ob.map(function (Qb) {
var Rb = Ib.mem[Qb], Sb = m(Ib.res[Qb]), Tb = Nb[Qb], Ub = !Tb || j(Tb.razao, 0) <= 1;
function Vb(Wb) { var Xb = n(j(Wb, NaN), 3); return j(Wb, 0) > 1 + 1e-9 ? '<span class="falha">' + Xb + "</span>" : Xb; }
return W([U(p(Qb)), U(Rb ? K[Rb.papel] || p(Rb.papel) : "—"), U(ha(Ib, Rb)), U(v(Rb ? m(Rb.secao).nome : "")), V(Rb ? n(j(Rb.L, NaN), 2) : "—"), V(Vb(Sb.razao)), U(v(Sb.governante || "—")), V(Tb ? Vb(Tb.razao) : "—"), U($(Sb.ok && Ub))], Sb.ok && Ub ? "" : "linha-falha");
});
Mb++;
Lb += Y(Kb + "." + Mb, "Resumo de todas as barras");
Lb += Jb.tab("Resumo do dimensionamento de todas as barras", ["Barra", "Tipo", "Posição", "Perfil", X("L (m)"), X("Aproveit. ELU"), "Verificação que governa", X("ELS"), "Situação"], Pb,
{ classe: "compacta", attrs: ' data-resumo="barras"', nota: "Aproveitamento ELU: maior razão entre esforço solicitante e resistente. ELS: razão entre o deslocamento e o limite (" + Q("servico") + "). O contraventamento está na " + Q("contraventamento") + "." });
return Lb;
}
function ub(Ib, Jb, Kb) {
var Lb = l(Ib.r.servico);
if (!Lb.length) return "<p>O resultado não traz verificações de deslocamento.</p>";
var Mb = "<p>Deslocamentos nas combinações de serviço raras, em análise de 1ª ordem, comparados aos limites da norma. Para os pilares, o deslocamento horizontal do topo em relação à base; para as vigas de cobertura, a flecha.</p>";
var Nb = Lb.map(function (Qb) {
var Rb = Ib.mem[Qb.membro], Sb = j(Qb.razao, 0) <= 1 + 1e-9;
return W([U(p(Qb.membro)), U(Qb.tipo === "pilarTopo" ? "horizontal no topo" : Qb.tipo === "viga" ? "flecha" : p(Qb.tipo)), U(ha(Ib, Rb)), V(n(j(Qb.valor, NaN) * 1000, 1)), V(n(j(Qb.limite, NaN) * 1000, 1)), U(v(String(Qb.texto || "").split(":").pop())), V(n(j(Qb.razao, NaN), 3)), U(p(Qb.comb || "—")), U($(Sb))], Sb ? "" : "linha-falha");
});
var Ob = z(Lb.map(function (Qb) { return Qb.ref; }));
Mb += Jb.tab("Verificação dos deslocamentos-limite", ["Barra", "Deslocamento", "Posição", X("Valor (mm)"), X("Limite (mm)"), "Critério", X("Razão"), "Combinação", "Situação"], Nb,
{ classe: "compacta", nota: "Referência: " + Ob.map(function (Qb) { return v(Qb); }).join("; ") + ". Critérios: " + z(Lb.map(function (Qb) { return Qb.texto; })).map(function (Qb) { return v(Qb); }).join("; ") + "." });
var Pb = Lb.filter(function (Qb) { return j(Qb.razao, 0) > 1; });
if (Pb.length) Mb += _("<b>" + G(Pb.length, "verificação de deslocamento não atende", "verificações de deslocamento não atendem") + ".</b> Maior razão: " + n(Math.max.apply(null, Pb.map(function (Qb) { return j(Qb.razao, 0); })), 2) + ". É preciso aumentar a rigidez do pórtico (perfis de maior inércia nas vigas e nos pilares, mísulas ou bases engastadas) e refazer o cálculo.", true);
return Mb;
}
function vb(Ib, Jb, Kb) {
var Lb = Y(Kb + ".1", "Arranjo"), Mb = l(Ib.r.decisoes).filter(function (Qb) { return /Contravent|Travessas dos oitões/.test(Qb.tema); });
Lb += Mb.length ? "<ul>" + Mb.map(function (Qb) { return "<li><b>" + v(Qb.tema) + ":</b> " + v(Qb.decisao) + ". " + v(H(Qb.motivo)) + ".</li>"; }).join("") + "</ul>" : "<p>Arranjo do contraventamento não registrado nas decisões.</p>";
var Nb = k(Ib.L.vaosCV);
if (Nb.length) Lb += "<p>Vãos contraventados: " + Nb.map(function (Qb) { return "entre os eixos " + (j(Qb, 0) + 1) + " e " + (j(Qb, 0) + 2); }).join("; ") + ". Número de barras de contraventamento: " + (Ib.G.nContraventos != null ? p(Ib.G.nContraventos) : l(Ib.M.barras).filter(function (Qb) { return Qb.papel === "contravento"; }).length) + ".</p>";
Lb += Jb.fig(Ea(Ib), "Planta da cobertura com as linhas de terça e o contraventamento em X.");
Lb += Jb.fig(Fa(Ib), "Elevação da lateral esquerda (eixo A) com as travessas e o contraventamento das paredes.");
var Ob = m(Ib.r.contravento);
Lb += Y(Kb + ".2", "Verificação da barra mais solicitada");
if (Ob.verificacao) {
Lb += "<p>Barra " + p(Ob.barra || "—") + " (" + v(Ob.perfil) + "): maior força de tração entre as combinações últimas N<sub>t,Sd</sub> = " + o(j(Ob.N, NaN), 2, "kN") + ". As barras do X trabalham só à tração: em cada combinação, a diagonal comprimida sai do modelo e a outra leva a força.</p>";
Lb += "<p>Resultado: aproveitamento " + n(j(Ob.verificacao.razao, NaN), 3) + " — " + $(Ob.verificacao.ok) + ".</p>";
l(Ob.verificacao.verificacoes).forEach(function (Qb) { Lb += ob(Ib, Jb, Qb, "contraventamento"); });
if (Ob.trocar) Lb += _("Diâmetro indicado pelo cálculo para o contraventamento: Ø " + o(j(Ob.trocar, NaN), 1, "mm") + ".", !Ob.verificacao.ok);
} else Lb += "<p>O resultado não traz a verificação do contraventamento.</p>";
var Pb = m(m(Ib.r.ligacoes).contravento);
if (Pb.resumo) Lb += "<p><b>Ligação das barras:</b> " + v(Pb.resumo) + " — aproveitamento " + n(j(Pb.razao, NaN), 3) + ", " + $(Pb.ok !== false) + " (passos na " + Q("dimensionamento") + ").</p>";
return Lb;
}
function wb(Ib, Jb, Kb) {
var Lb = Object.keys(m(Ib.r.reacoes)), Mb = "";
if (!Lb.length) return "<p>O resultado não traz reações de apoio.</p>";
var Nb = Ib.eixos, Ob = Nb.xs.length ? ca(Nb.xs.length - 1) : "—", Pb = m(Ib.par.geometria).base === "engastada";
Lb.sort(function (Yb, Zb) { var _b = Ib.nos[Yb], $b = Ib.nos[Zb]; if (!_b || !$b) return Yb < Zb ? -1 : 1; return (_b.z - $b.z) || (_b.x - $b.x); });
Mb += Y(Kb + ".1", "Convenções") + _("<b>Para o projeto das fundações.</b> As reações são as forças que os apoios aplicam na estrutura, nos eixos globais: X ao longo do vão (do eixo A para o eixo " + p(Ob) + "), Y vertical para cima e Z ao longo do comprimento (do eixo 1 para o eixo " + Nb.zs.length + "). " +
"<b>Fy positivo é compressão na fundação; Fy negativo é tração (arrancamento).</b> As forças que a estrutura aplica na fundação são as reações com o sinal trocado. " +
"Os valores por caso (" + Kb + ".3) são característicos, sem coeficientes de ponderação, para combinar conforme a NBR 8681 e a NBR 6122; a envoltória de " + Kb + ".4 já está ponderada (combinações últimas da " + Q("combinacoes") + "). " +
(Pb ? "Bases engastadas: há momento de engaste no plano do pórtico." : "Bases rotuladas: os momentos de flexão na base são nulos (articulação)." + (Ib.r.ligacoes && m(Ib.r.ligacoes).base ? " Placas de base e chumbadores dimensionados na " + Q("dimensionamento") + "." : "")) + " Unidades: kN e kN·m.");
Mb += Y(Kb + ".2", "Locação das bases");
Mb += Jb.fig(Da(Ib, { rotulos: true, titulo: "Locação das bases" }), "Identificação das bases (eixo de letra + eixo de número) usada nas tabelas de reações.");
var Qb = m(Ib.r.ligacoes), Rb = [["base", "Pilares"], ["baseTapamento", "Colunas de tapamento"]].filter(function (Yb) { return Qb[Yb[0]] && typeof Qb[Yb[0]] === "object"; });
if (Rb.length) {
Mb += Z("Placas de base e chumbadores");
Mb += Jb.tab("Placas de base (arranjo calculado; passos na " + Q("dimensionamento") + ")", ["Bases", "Tipo", "Placa B × L × t (mm)", "Chumbadores", "Solda", X("Aproveit."), "Situação"], Rb.map(function (Yb) {
var Zb = m(Qb[Yb[0]]), _b = m(Zb.dimensoes), $b = m(_b.chumbadores);
return W([U(Yb[1]), U(p(Zb.tipo || "—")), U(n(j(_b.B, NaN), 0) + " × " + n(j(_b.L, NaN), 0) + " × " + n(j(_b.t, NaN), 1)),
U($b.n != null ? p($b.n) + " × " + v($b.id) + " (" + v($b.material || "—") + "), ancoragem " + o(j($b.ancoragem, NaN), 0, "mm") + ", a " + o(j($b.borda, NaN), 0, "mm") + " das bordas" : "—"),
U(i(j(_b.solda, NaN)) ? "filete " + o(_b.solda, 0, "mm") : "—"), V(n(j(Zb.razao, NaN), 3)), U($(Zb.ok !== false))]);
}), { classe: "compacta", nota: z(Rb.reduce(function (Yb, Zb) { return Yb.concat(k(m(Qb[Zb[0]]).notas)); }, [])).map(function (Yb) { return v(Yb); }).join(" ") });
}
var Sb = 0.01, Tb = { Mx: false, My: false, Mz: false };
Lb.forEach(function (Yb) { var Zb = m(m(Ib.r.reacoes[Yb]).porCaso); Object.keys(Zb).forEach(function (_b) { var $b = k(Zb[_b]); if (Math.abs(j($b[3], 0)) > Sb) Tb.Mx = true; if (Math.abs(j($b[4], 0)) > Sb) Tb.My = true; if (Math.abs(j($b[5], 0)) > Sb) Tb.Mz = true; }); });
var Ub = [["Fx", 0], ["Fy", 1], ["Fz", 2]].concat(Tb.Mx ? [["Mx", 3]] : []).concat(Tb.My ? [["My", 4]] : []).concat(Tb.Mz ? [["Mz", 5]] : []);
var Vb = ["Mx", "My", "Mz"].filter(function (Yb) { return !Tb[Yb]; });
Mb += Y(Kb + ".3", "Reações características por caso");
Ib.casos.forEach(function (Yb) {
var Zb = [0, 0, 0, 0, 0, 0], _b = [];
Lb.forEach(function ($b) {
var ac = k(m(m(Ib.r.reacoes[$b]).porCaso)[Yb.id]); if (!ac.length) return;
for (var bc = 0; bc < 6; bc++) Zb[bc] += j(ac[bc], 0);
var cc = ga(Ib, $b);
_b.push(W([U("<b>" + p(Nb.rotulo($b)) + "</b>"), U(p($b) + (cc ? " — " + (K[cc.papel] || p(cc.papel)) : ""))].concat(Ub.map(function (dc) { return V(n(j(ac[dc[1]], NaN), 2)); }))));
});
if (!_b.length) return;
_b.push(W([U("<b>Σ</b>"), U("soma das reações")].concat(Ub.map(function ($b) { return V("<b>" + n(Zb[$b[1]], 2) + "</b>", ' data-soma="' + $b[0] + '"'); })), "tot"));
Mb += Jb.tab("Reações no caso " + p(Yb.id) + " — " + v(Yb.nome || Yb.id) + " (característicos)", ["Base", "Nó"].concat(Ub.map(function ($b) { return X($b[0] + ($b[1] < 3 ? " (kN)" : " (kN·m)")); })), _b,
{ attrs: ' data-caso="' + p(Yb.id) + '"', classe: "reac", nota: Vb.length ? "Componentes " + Vb.join(", ") + " não mostradas: nulas ou menores que " + n(Sb, 2) + " kN·m em todas as bases." : "" });
});
Mb += Y(Kb + ".4", "Envoltória das reações de cálculo (ELU)");
var Wb = Lb.map(function (Yb) {
var Zb = na(Ib, Yb);
function _b($b, ac) { var bc = ac ? $b.max : $b.min, cc = ac ? $b.cmax : $b.cmin; return i(bc) ? n(bc, 2) + (cc ? ' <span class="nota">' + p(cc) + "</span>" : "") : "—"; }
return W([U("<b>" + p(Nb.rotulo(Yb)) + "</b>"), V(_b(Zb.Fy, false)), V(_b(Zb.Fy, true)), V(_b(Zb.Fx, false)), V(_b(Zb.Fx, true)), V(_b(Zb.Fz, false)), V(_b(Zb.Fz, true))].concat(Pb ? [V(_b(Zb.Mz, false)), V(_b(Zb.Mz, true))] : []));
});
Mb += Jb.tab("Reações de cálculo — mínimos e máximos entre as combinações últimas", ["Base", X("Fy mín (kN)"), X("Fy máx (kN)"), X("Fx mín (kN)"), X("Fx máx (kN)"), X("Fz mín (kN)"), X("Fz máx (kN)")].concat(Pb ? [X("Mz mín (kN·m)"), X("Mz máx (kN·m)")] : []), Wb,
{ nota: "Ao lado de cada valor, a combinação em que ocorre. Fy mínimo negativo indica arrancamento na combinação indicada." });
Mb += Y(Kb + ".5", "Conferência do equilíbrio global");
var Xb = Ib.casos.map(function (Yb) {
var Zb = ka(Ib, Yb), _b = la(Ib, Yb.id);
if (!Zb.completo || !_b.n) return W([U(p(Yb.id)), V("—"), V("—"), V("—"), V("—"), V("—"), V("—"), U("não conferido (lista de cargas incompleta)")]);
var $b = Math.sqrt(Math.pow(Zb.F[0] + _b.R[0], 2) + Math.pow(Zb.F[1] + _b.R[1], 2) + Math.pow(Zb.F[2] + _b.R[2], 2)), ac = Math.max(1, Math.sqrt(Zb.F[0] * Zb.F[0] + Zb.F[1] * Zb.F[1] + Zb.F[2] * Zb.F[2])), bc = $b <= Math.max(0.01, 1e-3 * ac);
if (!bc) Jb.aviso("Equilíbrio do caso " + Yb.id + ": resíduo de " + n($b, 3) + " kN entre as cargas aplicadas e as reações.");
return W([U(p(Yb.id)), V(n(Zb.F[0], 2)), V(n(Zb.F[1], 2)), V(n(Zb.F[2], 2)), V(n(_b.R[0], 2)), V(n(_b.R[1], 2)), V(n(_b.R[2], 2)), U((bc ? '<span class="ok">' : '<span class="falha">') + "resíduo " + n($b, 3) + " kN</span>")]);
});
Mb += Jb.tab("Equilíbrio: soma das cargas aplicadas e soma das reações por caso", ["Caso", X("ΣFx carga"), X("ΣFy carga"), X("ΣFz carga"), X("ΣRx"), X("ΣRy"), X("ΣRz"), "Resíduo"], Xb,
{ nota: "Em cada caso (análise de 1ª ordem), a soma das reações deve anular a soma das cargas aplicadas. Valores em kN." });
return Mb;
}
function xb(Ib, Jb, Kb) {
var Lb = {}, Mb = [], Nb = 0, Ob = m(Ib.G.grupos);
Ib.membros.forEach(function (cc) {
var dc = cc.grupo + "|" + m(cc.secao).nome, ec = m(cc.secao);
if (!Lb[dc]) { Lb[dc] = { g: cc.grupo, nome: ec.nome, massa: j(ec.massa, NaN), n: 0, L: 0 }; Mb.push(dc); }
Lb[dc].n++; Lb[dc].L += j(cc.L, 0);
});
var Pb = m(m(Ib.G.secoes).contravento), Qb = k(m(Ob.contravento).barras);
if (Pb.nome && Qb.length) { var Rb = 0; Qb.forEach(function (cc) { var dc = Ib.barras[cc]; if (dc) Rb += j(ia(Ib, dc), 0); }); Lb["contravento"] = { g: "contravento", nome: Pb.nome, massa: j(Pb.massa, NaN), n: Qb.length, L: Rb }; Mb.push("contravento"); }
var Sb = Mb.map(function (cc) { var dc = Lb[cc], ec = dc.L * dc.massa; if (i(ec)) Nb += ec; return W([U(J[dc.g] || p(dc.g)), U(v(dc.nome)), V(String(dc.n)), V(n(dc.L, 2)), V(n(dc.massa, 2)), V(n(ec, 1))]); });
var Tb = j(Ib.r.peso, NaN), Ub = j(Ib.L.vao, NaN) * j(Ib.L.Lt, NaN);
Sb.push(W([U("<b>Total da estrutura principal</b>"), U(""), V(""), V(""), V(""), V("<b>" + n(i(Tb) ? Tb : Nb, 1) + "</b>")], "tot"));
if (i(Tb) && Math.abs(Tb - Nb) > Math.max(0.5, 0.002 * Tb)) Jb.aviso("Peso total do resultado (" + n(Tb, 1) + " kg) difere da soma da lista de materiais (" + n(Nb, 1) + " kg).");
var Vb = [["Terças", Ib.r.tercas], ["Travessas laterais", m(Ib.r.travessas).lateral], ["Travessas dos oitões", m(Ib.r.travessas).oitao]].filter(function (cc) { return cc[1] && cc[1].ok !== false && i(j(cc[1].pesoTotal, NaN)); });
var Wb = 0, Xb = Vb.map(function (cc) { var dc = cc[1]; Wb += j(dc.pesoTotal, 0); return W([U(cc[0]), U(v(dc.perfil)), V(dc.nLinhas != null ? p(dc.nLinhas) + " linhas" : "—"), V(n(j(dc.comprimentoTotal, NaN), 2)), V(n(j(dc.massa, NaN), 2)), V(n(j(dc.pesoTotal, NaN), 1))]); });
var Yb = j(Ib.r.pesoSecundarias, Vb.length ? Wb : NaN), Zb = j(Ib.r.pesoTotal, i(Tb) && i(Yb) ? Tb + Yb : NaN);
if (Vb.length) {
Xb.push(W([U("<b>Total da estrutura secundária</b>"), U(""), V(""), V(""), V(""), V("<b>" + n(Yb, 1) + "</b>")], "tot"));
if (Math.abs(Yb - Wb) > Math.max(0.5, 0.002 * Yb)) Jb.aviso("Peso das terças e travessas do resultado (" + n(Yb, 1) + " kg) difere da soma da lista (" + n(Wb, 1) + " kg).");
}
var _b = ["mãos-francesas", "chapas de ligação", "placas de base", "parafusos", "chumbadores", "soldas"]; if (!Vb.length) _b = ["terças", "travessas"].concat(_b);
var $b = Y(Kb + ".1", "Resumo por perfil");
$b += Jb.tab("Lista de materiais da estrutura principal", ["Grupo", "Perfil", X("Peças"), X("Comprimento (m)"), X("Massa (kg/m)"), X("Peso (kg)")], Sb,
{ nota: "Taxa da estrutura principal: " + o(j(Ib.r.taxa, i(Tb) ? Tb / Ub : NaN), 2, "kg/m²") + " sobre a área em planta de " + o(Ub, 2, "m²") + "." });
if (Vb.length) {
$b += Jb.tab("Lista de materiais da estrutura secundária (perfis formados a frio)", ["Item", "Perfil", X("Linhas"), X("Comprimento (m)"), X("Massa (kg/m)"), X("Peso (kg)")], Xb,
{ nota: "Comprimento total das linhas de terça e de travessa ao longo do galpão." });
$b += Jb.tab("Peso total de aço", ["Parcela", X("Peso (kg)"), X("Taxa (kg/m²)")], [
W([U("Estrutura principal (pórticos, colunas de tapamento, contraventamento)"), V(n(Tb, 1)), V(n(Tb / Ub, 2))]),
W([U("Estrutura secundária (terças e travessas)"), V(n(Yb, 1)), V(n(Yb / Ub, 2))]),
W([U("<b>Total</b>"), V("<b>" + n(Zb, 1) + "</b>"), V("<b>" + n(Zb / Ub, 2) + "</b>")], "tot")
]);
}
$b += '<p class="nota">Não incluídos: ' + _b.join(", ") + " (premissa de carga das ligações no peso próprio: " + o(j(Ib.par.acrescimoLigacoes, 0.05) * 100, 0, "%") + " do peso dos perfis principais).</p>";
var ac = m(Ib.r.pesoGrupos);
if (Object.keys(ac).length) $b += Jb.tab("Peso por grupo (resultado do cálculo)", ["Grupo", X("Peso (kg)"), X("Participação")], Object.keys(ac).map(function (cc) { return W([U(J[cc] || p(cc)), V(n(j(ac[cc], NaN), 1)), V(i(Tb) && Tb > 0 ? n(j(ac[cc], 0) / Tb * 100, 1) + d + "%" : "—")]); }));
$b += Y(Kb + ".2", "Lista de peças");
var bc = Ib.membros.map(function (cc) { var dc = m(cc.secao), ec = j(cc.L, NaN) * j(dc.massa, NaN); return W([U(p(cc.id)), U(K[cc.papel] || p(cc.papel)), U(ha(Ib, cc)), U(v(dc.nome)), V(n(j(cc.L, NaN), 3)), V(n(ec, 1))]); });
$b += Jb.tab("Peças da estrutura principal (comprimento eixo a eixo)", ["Peça", "Tipo", "Posição", "Perfil", X("Comprimento (m)"), X("Peso (kg)")], bc,
{ nota: "Comprimentos teóricos entre os nós do modelo; os comprimentos de fabricação dependem do detalhamento das ligações." });
return $b;
}
function yb(Ib) { return Ib.membros.some(function (Jb) { return k(Jb.maosFrancesas).length > 0; }); }
function zb(Ib, Jb, Kb) {
var Lb = Y(Kb + ".1", "Situação do cálculo"), Mb = Ib.r, Nb = m(Mb.ligacoes), Ob = Ib.vento, Pb = !!(Mb.tercas || Mb.travessas);
var Qb = Object.keys(Ib.res).filter(function (cc) { return Ib.res[cc] && Ib.res[cc].ok === false; });
var Rb = l(Mb.servico).filter(function (cc) { return j(cc.razao, 0) > 1 + 1e-9; });
var Sb = m(m(Mb.contravento).verificacao), Tb = Sb.ok === false;
var Ub = ["barras", "deslocamentos"]; if (Pb) Ub.push("terças e travessas"); if (Mb.ligacoes) Ub.push("ligações");
if (Mb.aprovado) Lb += _("<b>Todas as verificações do cálculo atendem</b> (" + Ub.slice(0, -1).join(", ") + " e " + Ub[Ub.length - 1] + "). Premissas adotadas em " + Kb + ".2; responsabilidades de terceiros em " + Kb + ".3; itens fora deste cálculo em " + Kb + ".4.");
else {
var Vb = [];
Qb.forEach(function (cc) { var dc = Ib.res[cc], ec = Ib.mem[cc]; Vb.push("<li><b>" + p(cc) + "</b> (" + v(ec ? m(ec.secao).nome : "") + "): aproveitamento " + n(j(dc.razao, NaN), 2) + " na verificação de " + v(I(dc.governante)) + "." + (dc.sugestao ? " " + v(dc.sugestao) + "." : "") + "</li>"); });
Rb.forEach(function (cc) { Vb.push("<li><b>" + p(cc.membro) + "</b>: " + (cc.tipo === "pilarTopo" ? "deslocamento horizontal do topo" : "flecha") + " de " + o(j(cc.valor, NaN) * 1000, 1, "mm") + " para o limite de " + o(j(cc.limite, NaN) * 1000, 1, "mm") + " (razão " + n(j(cc.razao, NaN), 2) + ", " + p(cc.comb || "—") + ").</li>"); });
if (Tb) Vb.push("<li><b>Contraventamento</b> (" + v(m(Mb.contravento).perfil) + "): aproveitamento " + n(j(Sb.razao, NaN), 2) + "." + (m(Mb.contravento).trocar ? " Usar Ø " + n(j(Mb.contravento.trocar, NaN), 1) + " mm." : "") + "</li>");
[["Terças", Mb.tercas], ["Travessas laterais", m(Mb.travessas).lateral], ["Travessas dos oitões", m(Mb.travessas).oitao]].forEach(function (cc) {
var dc = cc[1]; if (!dc || typeof dc !== "object" || (dc.ok !== false && !(j(dc.razao, 0) > 1 + 1e-9))) return;
Vb.push("<li><b>" + cc[0] + "</b>" + (dc.perfil ? " (" + v(dc.perfil) + ")" : "") + ": " + (dc.motivo ? v(dc.motivo) : "aproveitamento " + n(j(dc.razao, NaN), 2) + " na verificação de " + v(I(dc.governante))) + "." + (dc.sugestao ? " " + v(dc.sugestao) + "." : "") + "</li>");
});
l(Nb.lista).forEach(function (cc) { if (cc.ok === false) Vb.push("<li><b>" + v(cc.nome) + "</b>: aproveitamento " + n(j(cc.razao, NaN), 2) + " na verificação de " + v(I(cc.governante)) + "." + (cc.sugestao ? " " + v(cc.sugestao) + "." : "") + "</li>"); });
Lb += _("<b>A estrutura NÃO atende: " + G(j(Mb.falhas, Qb.length + Rb.length + (Tb ? 1 : 0)), "verificação falha", "verificações falham") + ".</b> Este memorial não pode ser usado para fabricação enquanto os itens abaixo não forem revistos e o cálculo refeito.<ul>" + Vb.join("") + "</ul>", true);
}
var Wb = [], Xb = j(Ib.par.acrescimoLigacoes, 0.05), Yb = NaN, Zb = m(Mb.deslocabilidade);
Ib.elu.forEach(function (cc) { var dc = j(m(cc.nocional).fracao, NaN); if (i(dc) && !i(Yb)) Yb = dc; });
Wb.push("Ações permanentes com os valores da " + P("acoes") + ".1 (telha, instalações e forro, terças, travessas e fechamentos) e acréscimo de " + n(Xb * 100, 0) + d + "% no peso próprio dos perfis principais, para chapas de ligação, parafusos e enrijecedores.");
var _b = m(Mb.sobrecarga); Wb.push("Sobrecarga de cobertura conforme " + v(_b.referencia || "ABNT NBR 6120:2019, 6.4") + " (" + P("acoes") + ".2).");
if (Ob) Wb.push("Vento: V0 = " + o(j(Ob.v0, NaN), 0, "m/s") + (m(Ob.v0Info).origem === "isopletas" ? " pelo mapa de isopletas, com o limite superior da faixa de precisão do mapa" : " (informado)") +
"; categoria de rugosidade " + p(m(Ob.s2).categoria || "—") + "; grupo " + p(m(Ob.s3Info).grupo || "—") + " do fator S3 (NBR 6123:" + p(m(Ob.s3Info).edicao || "1988") + "); pressão interna pelas aberturas e permeabilidade declaradas das faces (" + P("acoes") + ".3). Mudança de aberturas (portões, janelas) em relação ao declarado muda o vento e exige novo cálculo.");
Wb.push("Análise de 2ª ordem com imperfeições geométricas (forças nocionais de " + (i(Yb) ? n(Yb * 100, 1) : "—") + d + "% das cargas gravitacionais de cálculo)" + (Zb.classe && Zb.classe !== "pequena" ? " e de material (rigidez reduzida a 80 %)" : "") +
"; comprimento de flambagem igual ao comprimento destravado (K = 1). Travamento lateral das mesas pelas terças, travessas e mãos-francesas nas posições indicadas na " + Q("dimensionamento") + ".");
Wb.push("Contraventamento em X de barras redondas, que trabalham só à tração: em cada combinação, a diagonal comprimida sai do modelo.");
if (Pb) Wb.push("Terças e travessas biapoiadas entre pórticos (sem continuidade nem transpasse), ligadas por clipes; no modelo global, escoras birrotuladas. Nas combinações de gravidade, a mesa ligada à telha fica travada por ela; nas de sucção, a mesa livre comprimida é verificada à flambagem lateral com torção e à distorcional.");
Wb.push("Deslocamentos-limite da estrutura principal pela Tabela C.1 da NBR 8800 (numeração da edição de 2008); valores e combinações na " + Q("servico") + ".");
if (Pb) Wb.push("Deslocamentos-limite de terças e travessas pela Tabela A.1 da NBR 14762:2010, vigente (L/180 na combinação rara; L/120 só com o vento, valor característico) — os mesmos da Tabela C.1 da NBR 8800:2008. A revisão de 2024 da NBR 8800 passou as terças a L/250 com outra combinação de serviço; este cálculo adota os limites da NBR 14762.");
Wb.push("Flambagem lateral com torção: o fator Cb multiplica só o momento crítico elástico, limitado a 3,0; na faixa inelástica, sem Cb. O resultado é igual ou a favor da segurança em relação às edições de 2008 e de 2024 da NBR 8800.");
Wb.push("Coeficientes de ponderação das ações γf da Tabela 1 da NBR 8800 na edição de 2008, iguais ou maiores que os da revisão de 2024 (" + Q("combinacoes") + ").");
if (Nb.base || Nb.baseTapamento) Wb.push("Placas de base: resistência do concreto sob a placa pela NBR 8800:" + b() + " (" + (b() === "2024" ? "0,85·fck/γc·√(A2/A1) ≤ 1,7·fck/γc" : "6.6.1: fck·√(A2/A1)/(γc·γn) ≤ fck, γn = 1,4") + ") e flexão da placa pelo método do AISC Design Guide 1 (bloco retangular de compressão); o fck do bloco é o indicado na " + Q("materiais") + ".");
if (Nb.joelho || Nb.cumeeira) Wb.push("Chapas de extremidade do joelho e da cumeeira: modelo de T-stub sem efeito alavanca (comportamento de chapa espessa); parafusos ao cisalhamento com os coeficientes " + (b() === "2024" ? "0,45 e 0,56" : "0,40 e 0,50") + " (rosca no plano de corte e fora dele) da NBR 8800:" + b() + ", 6.3.3.2.");
Lb += Y(Kb + ".2", "Premissas adotadas") + "<ul>" + Wb.map(function (cc) { return "<li>" + cc + "</li>"; }).join("") + "</ul>";
var $b = [];
$b.push("<b>Fundações:</b> projeto próprio, com as reações características e de cálculo da " + Q("reacoes") + (Mb.ligacoes ? ", inclusive o arrancamento do cone de concreto dos chumbadores, o bloco, a armadura de fretagem e o fck do bloco (no mínimo o adotado na " + Q("materiais") + ")." : "."));
$b.push("<b>Arquitetura e fechamentos:</b> projeto de arquitetura; fixação das telhas e dos fechamentos (parafusos, costuras, acessórios e vedação) conforme os manuais dos fabricantes (" + Q("referencias") + ").");
$b.push("<b>Fabricação:</b> desenhos de fabricação (furação, gabaritos, soldas de oficina, contraflechas) a partir dos perfis e arranjos deste memorial; preparação de superfície e pintura de proteção contra a corrosão.");
$b.push("<b>Montagem:</b> plano de montagem e de içamento, contraventamentos provisórios e estabilidade da estrutura durante a montagem, até a instalação de todos os contraventamentos definitivos.");
Lb += Y(Kb + ".3", "Responsabilidade de terceiros") + "<ul>" + $b.map(function (cc) { return "<li>" + cc + "</li>"; }).join("") + "</ul>";
var ac = [];
if (!Mb.tercas) ac.push("<b>Terças:</b> o dimensionamento (perfis formados a frio, NBR 14762), inclusive a carga concentrada de 1 kN da NBR 6120 e a sucção do vento, não faz parte deste cálculo.");
else if (!Va(Mb)) ac.push("<b>Carga concentrada de 1 kN na terça</b> (NBR 6120:2019, 6.4): não incluída nas verificações das terças.");
if (!Mb.travessas) ac.push("<b>Travessas de fechamento:</b> o dimensionamento (perfis formados a frio, NBR 14762) não faz parte deste cálculo.");
if (!Mb.ligacoes) ac.push("<b>Ligações:</b> placas de base e chumbadores, ligação viga-pilar, emenda da cumeeira, clipes de terça, ligações do contraventamento e soldas não fazem parte deste cálculo.");
if (yb(Ib) && !(Mb.ligacoes && (Mb.ligacoes.maoFrancesaViga || Mb.ligacoes.maoFrancesaPilar))) ac.push("<b>Mãos-francesas:</b> as posições são definidas pelo cálculo, como travamento lateral da mesa inferior das vigas e da mesa interna dos pilares (" + Q("dimensionamento") + "); o perfil e as ligações das mãos-francesas não são dimensionados neste memorial e devem ser dimensionados como contenção lateral, pela NBR 8800.");
if (!Ob) ac.push("<b>Pressões de vento:</b> informadas diretamente ao modelo; a determinação delas pela NBR 6123 não faz parte deste memorial.");
Lb += Y(Kb + ".4", "Itens não abrangidos por este cálculo") + (ac.length ? "<ul>" + ac.map(function (cc) { return "<li>" + cc + "</li>"; }).join("") + "</ul>" : "<p>Nenhum: todos os elementos da estrutura estão dimensionados neste memorial.</p>");
var bc = [];
k(Mb.avisos).forEach(function (cc) { bc.push(v(cc, "aviso do cálculo")); });
Object.keys(Ib.res).forEach(function (cc) { k(m(Ib.res[cc]).avisos).forEach(function (dc) { bc.push(p(cc) + ": " + v(dc, "aviso da barra")); }); });
l(Mb.problemas).forEach(function (cc) { bc.push(v(cc.texto)); });
Jb.avisos.forEach(function (cc) { if (/^(Vento|Sobrecarga):/.test(cc)) bc.push(v(cc)); });
Lb += Y(Kb + ".5", "Observações do cálculo");
Lb += bc.length ? "<ul>" + z(bc).map(function (cc) { return "<li>" + cc + "</li>"; }).join("") + "</ul>" : "<p>Sem observações.</p>";
Lb += Y(Kb + ".6", "Conferências de consistência deste memorial");
Lb += "<p>Conferências automáticas feitas na geração do memorial: equilíbrio de cada caso de carga, ações permanentes declaradas × aplicadas ao modelo, pesos, correspondência dos casos de vento e coerência dos textos.</p>@@CONFERENCIAS@@";
return Lb;
}
function Ab(Ib, Jb, Kb) {
var Lb = Y(Kb + ".1", "Normas técnicas");
Lb += "<ul class=\"refs\">" + N.map(function (Xb) { return "<li>ABNT " + p(Xb.id) + ":" + p(Xb.vigente.split(" ")[0]) + " — " + p(Xb.titulo) + ". " + D(Xb.url, "Catálogo ABNT") + '<span class="url"> ' + p(Xb.url) + "</span></li>"; }).join("") + "</ul>";
Lb += Y(Kb + ".2", "Catálogos de perfis e aços");
var Mb = [], Nb = {};
function Ob(Xb, Yb) { if (!Xb) return; var Zb = String(Xb) + "|" + (Yb == null ? "" : Yb); if (Nb[Zb]) return; Nb[Zb] = true; Mb.push({ f: String(Xb), pg: Yb }); }
Ib.membros.forEach(function (Xb) { Ob(m(m(Xb.secao).cat).fonte); var Yb = m(Xb.aco); Ob(Yb.fonte, Yb.pagina); });
var Pb = m(m(m(Ib.G.grupos).contravento).aco); Ob(Pb.fonte, Pb.pagina);
var Qb = c("PerfisAco", "./perfisaco.js");
[Ib.r.tercas, m(Ib.r.travessas).lateral, m(Ib.r.travessas).oitao].forEach(function (Xb) {
if (!Xb || !Xb.perfil) return;
if (Qb && typeof Qb.obter === "function") { var Yb = Qb.obter(Xb.perfil); if (Yb && Yb.fonte) Ob(Yb.fonte); }
if (Xb.aco && Ib.Mat && Ib.Mat.aco) { var Zb = Ib.Mat.aco(Xb.aco); if (Zb && Zb.fonte) Ob(Zb.fonte, Zb.pagina); }
});
Lb += Mb.length ? "<ul class=\"refs\">" + Mb.map(function (Xb) { var Yb = E(Xb.f); return "<li>" + F(Xb.f, Xb.pg) + (Yb ? '<span class="url"> ' + p(Yb) + "</span>" : "") + "</li>"; }).join("") + "</ul>" : "<p>—</p>";
Lb += Y(Kb + ".3", "Fechamentos: catálogos, manuais de instalação e vídeos dos fabricantes");
var Rb = m(Ib.op.fechamentos), Sb = [];
["telha", "paredes"].forEach(function (Xb) {
var Yb = m(Rb[Xb]); if (!Yb.modelo && !Yb.fabricante) return;
var Zb = v(Yb.fabricante) + " — " + v(Yb.modelo), _b = l(Ib.op.fontes).filter(function ($b) { return $b.id === Yb.fonte; })[0];
if (_b && C(_b.url)) Sb.push("<li>" + Zb + ": catálogo técnico — " + v(_b.titulo) + (_b.edicao ? " (" + v(_b.edicao) + ")" : "") + ". " + D(_b.url, "Abrir") + '<span class="url"> ' + p(_b.url) + "</span></li>");
l(Yb.instalacao).forEach(function ($b) {
if (!C($b.url)) return;
var ac = { manual: "manual de instalação", video: "vídeo", catalogo: "catálogo" }[$b.tipo] || v($b.tipo || "referência");
Sb.push("<li>" + Zb + ": " + ac + " — " + v($b.titulo || $b.url) + ". " + D($b.url, "Abrir") + '<span class="url"> ' + p($b.url) + "</span></li>");
});
});
Lb += Sb.length ? "<ul class=\"refs\">" + Sb.join("") + "</ul>" : "<p>Produtos de fechamento não informados ao memorial.</p>";
Lb += Y(Kb + ".4", "Vento");
var Tb = Ib.iso && Ib.iso.FONTE ? Ib.iso.FONTE : null, Ub = [];
if (Tb) { Ub.push("<li>" + v(Tb.norma) + ", " + v(Tb.figura) + " — " + v(Tb.edicao) + ". " + v(Tb.nota) + "</li>"); Ub.push("<li>Contorno do Brasil e divisas estaduais do mapa: " + v(Tb.contorno) + ".</li>"); Ub.push('<li class="nota">' + v(Tb.erro) + "</li>"); }
if (Ib.vento) l(Ib.vento.tabelasUsadas).forEach(function (Xb) { Ub.push("<li>" + u(Xb.norma || Ib.vento.norma || "NBR 6123") + ", " + u(Xb.tabela) + (Xb.fonte ? " — " + u(Xb.fonte) : "") + ".</li>"); });
Lb += Ub.length ? "<ul class=\"refs\">" + Ub.join("") + "</ul>" : "<p>Vento informado manualmente (sem referências do sistema).</p>";
var Vb = [], Wb = JSON.stringify(Ib.r.ligacoes || {}) + JSON.stringify(Ib.r.membros || {});
if (/AISC Design Guide 1/.test(Wb)) Vb.push("AISC — Steel Design Guide 1: Base Plate and Anchor Rod Design, 2ª ed. (placas de base).");
if (/AWS A5/.test(Wb) || (Ib.r.ligacoes && Ib.Mat && l(Ib.Mat.ELETRODOS).length)) Vb.push("AWS A5.1/A5.5 — classificação dos eletrodos (resistência do metal da solda).");
if (/ASTM F1554/.test(Wb)) Vb.push("ASTM F1554 — chumbadores (anchor rods), graus 36, 55 e 105.");
if (/ASTM A325|F3125/.test(Wb)) Vb.push("ASTM A325 / F3125 — parafusos estruturais de alta resistência.");
if (Vb.length) Lb += Y(Kb + ".5", "Outras referências técnicas") + "<ul class=\"refs\">" + Vb.map(function (Xb) { return "<li>" + p(Xb) + "</li>"; }).join("") + "</ul>";
Lb += Y(Kb + (Vb.length ? ".6" : ".5"), "Ferramenta de cálculo");
Lb += "<p>OrçaPRO" + (Ib.op.versao ? " " + v(Ib.op.versao) : "") + " — módulo de cálculo de estruturas de aço: análise de pórtico espacial de 1ª e 2ª ordem, flambagem global por autovalor e dimensionamento de barras pela NBR 8800" +
(Ib.r.tercas || Ib.r.travessas ? ", de perfis formados a frio pela NBR 14762 (faixas finitas e método da resistência direta)" : "") + (Ib.r.ligacoes ? " e das ligações" : "") +
", com os passos de cada verificação neste memorial." + (i(j(Ib.r.tempoMs, NaN)) ? " Tempo de processamento do cálculo: " + o(Ib.r.tempoMs / 1000, 1, "s") + "." : "") + "</p>";
return Lb;
}
function Bb(Ib, Jb) {
var Kb = m(Ib.op.responsavel), Lb = m(Ib.op.obra);
var Mb = "<p>Este memorial apresenta o cálculo da estrutura metálica descrita na " + Q("objeto") + ": ações, combinações, análise estrutural de 2ª ordem com imperfeições, dimensionamento de cada elemento e verificações de serviço, com as expressões, os valores e o resultado de cada verificação. O cálculo foi processado pelo OrçaPRO; o método e a validação numérica do programa estão na " + Q("validacao") + ".</p>" +
"<p>O cálculo e as verificações deste memorial dimensionam a estrutura. As premissas adotadas, as responsabilidades de terceiros e os itens não abrangidos estão na " + Q("avisos") + ".</p>" +
(Ib.r.aprovado ? "" : "<p><b>Há verificações que não atendem (" + P("avisos") + ".1): enquanto não forem resolvidas e o cálculo refeito, este memorial não pode ser usado para fabricação.</b></p>") +
"<p>O responsável técnico identificado abaixo assume a responsabilidade técnica pelo projeto da estrutura descrita neste memorial e emite a Anotação de Responsabilidade Técnica (ART) correspondente.</p>";
Mb += '<div class="assin"><div class="linha"></div><div>' + w(Kb.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</div><div>" + w(Kb.titulo, "TÍTULO PROFISSIONAL") + " — CREA " + w(Kb.crea, "Nº DO CREA") + "</div><div>ART nº " + w(Ib.op.art, "Nº DA ART") + "</div><div>" + w(Lb.cidade, "CIDADE") + ", " + p(Ib.data) + "</div></div>";
return Mb;
}
function Cb(Ib) {
var Jb = Ib.op, Kb = m(Jb.empresa), Lb = m(Jb.responsavel), Mb = m(Jb.obra), Nb = Ib.L, Ob = m(Jb.imagens), Pb = Ib.r;
var Qb = B(Kb.logoDataUrl) ? '<img class="logo" src="' + p(Kb.logoDataUrl) + '" alt="Logotipo">' : '<div class="logo-ph">' + w("", "LOGOTIPO") + "</div>";
var Rb = B(Ob.perspectiva) ? '<img src="' + p(Ob.perspectiva) + '" alt="Perspectiva da estrutura">' : Ra(Ib, { titulo: "Perspectiva da estrutura", alturaMax: 300 });
var Sb = Pb.aprovado ? '<span class="ok">estrutura dimensionada — todas as verificações do cálculo atendem</span> (método e validação do programa na ' + Q("validacao") + "; premissas e escopo na " + Q("avisos") + ")"
: '<span class="falha">' + G(j(Pb.falhas, 0), "verificação não atende", "verificações não atendem") + " — ver " + Q("avisos") + "</span>";
var Tb = Jb.revisaoDescricao ? v(Jb.revisaoDescricao) : (Ib.rev === "R00" ? "Emissão inicial" : "Revisão do cálculo");
return '<section class="capa" id="sec-capa">' +
'<div class="capa-topo">' + Qb + '<div class="emp"><b>' + w(Kb.nome, "EMPRESA") + "</b><br>" + (Kb.cnpj ? "CNPJ " + p(Kb.cnpj) + "<br>" : "") + (Kb.endereco ? p(Kb.endereco) : "") + "</div></div>" +
'<div class="capa-faixa"></div>' +
'<div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>Memorial de cálculo — Estrutura metálica</h1>' +
'<div class="obra">' + p(Ib.obraNome) + "</div>" + (Mb.endereco || Mb.cidade ? '<div class="end">' + [Mb.endereco, Mb.cidade].filter(Boolean).map(p).join(" — ") + "</div>" : "") + "</div>" +
'<div class="capa-arte">' + Rb + "</div>" +
'<table class="capa-ficha"><tbody>' +
"<tr><td>Cliente</td><td>" + w(Mb.cliente, "CLIENTE") + "</td></tr>" +
"<tr><td>Estrutura</td><td>Galpão em pórticos de aço, " + o(j(Nb.vao, NaN), 2, "m") + " × " + o(j(Nb.Lt, NaN), 2, "m") + ", pé-direito " + o(j(Nb.H, NaN), 2, "m") + "; " +
(i(j(Pb.pesoTotal, NaN)) ? "peso de aço " + o(Pb.pesoTotal, 0, "kg") + " (estrutura principal " + o(j(Pb.peso, NaN), 0, "kg") + " + terças e travessas " + o(j(Pb.pesoSecundarias, NaN), 0, "kg") + "; " + o(Pb.pesoTotal / (j(Nb.vao, NaN) * j(Nb.Lt, NaN)), 2, "kg/m²") + ")"
: "peso da estrutura principal " + o(j(Pb.peso, NaN), 0, "kg") + " (" + o(j(Pb.taxa, NaN), 2, "kg/m²") + ")") + "</td></tr>" +
"<tr><td>Situação do cálculo</td><td>" + Sb + "</td></tr>" +
"<tr><td>Responsável técnico</td><td>" + w(Lb.nome, "NOME DO RESPONSÁVEL TÉCNICO") + " — " + w(Lb.titulo, "TÍTULO PROFISSIONAL") + " — CREA " + w(Lb.crea, "Nº DO CREA") + "</td></tr>" +
"<tr><td>ART</td><td>" + w(Jb.art, "Nº DA ART") + "</td></tr>" +
"</tbody></table>" +
'<table class="capa-rev"><thead><tr><th>Revisão</th><th>Data</th><th>Descrição</th><th>Assinatura do responsável técnico</th></tr></thead><tbody><tr><td>' + p(Ib.rev) + "</td><td>" + p(Ib.data) + "</td><td>" + Tb + '</td><td class="ass"></td></tr></tbody></table>' +
"</section>";
}
function Db(Ib) { return O.map(function (Jb) { return Jb.id === "dimensionamento" && l(m(Ib.r.ligacoes).lista).length ? "Dimensionamento das barras e das ligações" : Jb.titulo; }); }
function Eb(Ib, Jb) {
var Kb = Db(Ib);
return '<section class="sumario" id="sumario"><h2 class="sem-num">Sumário</h2><ol class="sum">' +
O.map(function (Lb, Mb) { return '<li><a href="#sec-' + Lb.id + '"><span class="sn">' + (Mb + 1) + "</span>" + p(Kb[Mb]) + "</a></li>"; }).join("") + "</ol>" +
'<p class="nota">Este memorial contém ' + O.length + " seções numeradas, " + Jb.nFig + " figuras e " + Jb.nTab + " tabelas. Obra: " + p(Ib.obraNome) + "; revisão " + p(Ib.rev) + " de " + p(Ib.data) + ".</p></section>";
}
function Fb(Ib) {
var Jb = m(Ib.op.empresa), Kb = m(Ib.op.responsavel);
var Lb = Ib.obraNome, Mb = "Memorial de cálculo — Estrutura metálica — " + Ib.rev, Nb = [Jb.nome, Kb.nome ? "Resp. técnico: " + Kb.nome + (Kb.crea ? " — CREA " + Kb.crea : "") : ""].filter(Boolean).join(" · ") || "OrçaPRO";
var Ob = "font: 7.5pt 'Segoe UI', Helvetica, Arial, sans-serif; color: #5b6774;";
return "@page { size: A4; margin: 20mm 15mm 18mm 20mm;" +
" @top-left { content: " + A(Lb) + "; " + Ob + " vertical-align: bottom; padding-bottom: 3mm; }" +
" @top-right { content: " + A(Mb) + "; " + Ob + " vertical-align: bottom; padding-bottom: 3mm; }" +
" @bottom-left { content: " + A(Nb) + "; " + Ob + " vertical-align: top; padding-top: 3mm; }" +
" @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); " + Ob + " vertical-align: top; padding-top: 3mm; } }" +
"@page :first { @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }" +
"body { font: 9.4pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; background: #ffffff; margin: 0; }" +
"@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm; } .sec, .sumario { border-top: 1px dashed #c9d2dc; margin-top: 10mm; padding-top: 6mm; } }" +
"h1 { font-size: 21pt; font-weight: 600; margin: 2mm 0 3mm; letter-spacing: -0.01em; }" +
"h2 { font-size: 14pt; font-weight: 600; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid #2d6a9c; break-after: avoid; }" +
"h2 .num { color: #2d6a9c; margin-right: 3mm; } h2 .de { float: right; font-size: 7.4pt; font-weight: 400; color: #8a95a3; margin-top: 2.6mm; letter-spacing: 0.02em; }" +
"h3 { font-size: 11pt; font-weight: 600; margin: 5mm 0 2mm; break-after: avoid; }" +
"h4 { font-size: 9.6pt; font-weight: 600; color: #2d6a9c; margin: 4mm 0 1.6mm; break-after: avoid; }" +
"p { margin: 0 0 2.2mm; text-align: justify; } ul { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.8mm; }" +
"sub { font-size: 70%; }" +
".sec { break-before: page; } h3.nova-pag { break-before: page; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 8pt; line-height: 1.32; font-variant-numeric: tabular-nums; }" +
"table.t caption { caption-side: top; text-align: left; font-size: 8.2pt; padding-bottom: 1.2mm; color: #1d2733; }" +
"table.t th { background: #e8eef4; font-weight: 600; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1.1mm 1.4mm; vertical-align: bottom; }" +
"table.t td { border: 0.5pt solid #ccd5de; padding: 0.9mm 1.4mm; vertical-align: top; }" +
"table.t tbody tr:nth-child(even) td { background: #f6f8fa; } table.t tr.tot td { background: #eef3f8; border-top: 0.9pt solid #8a97a6; }" +
"table.t tr.linha-falha td { background: #fbefed; }" +
"table.t th.n, table.t td.n { text-align: right; white-space: nowrap; } table.t td.r { text-align: right; } table.t th.sel, table.t td.sel { background: #dfeaf5; font-weight: 600; }" +
"table.t td { overflow-wrap: break-word; } table.memv { table-layout: fixed; } table.memv th:nth-child(1) { width: 4%; } table.memv th:nth-child(2) { width: 14%; } table.memv th:nth-child(3) { width: 22%; } table.memv th:nth-child(4) { width: 30%; } table.memv th:nth-child(5) { width: 12%; } table.memv th:nth-child(6) { width: 18%; }" +
"table.ficha td:first-child { width: 34%; color: #3a4654; }" +
"table.verif { table-layout: fixed; } table.verif th:nth-child(1) { width: 27%; } table.verif th:nth-child(2) { width: 40%; } table.verif th:nth-child(3) { width: 14%; } table.verif th:nth-child(4) { width: 19%; }" +
"table.compacta { font-size: 7.5pt; } table.decisoes td:first-child { width: 16%; font-weight: 600; } .ok, .falha { white-space: nowrap; } .capa .ok, .capa .falha { white-space: normal; }" +
"thead { display: table-header-group; } tr { break-inside: avoid; } caption { break-after: avoid; }" +
".eq { font-family: 'Cambria Math', Cambria, 'Times New Roman', serif; font-size: 8.6pt; }" +
".fig { margin: 2mm 0 5mm; text-align: center; break-inside: avoid; } .fig svg, .fig img { max-width: 100%; height: auto; }" +
".fig img { max-height: 120mm; border: 0.5pt solid #ccd5de; }" +
"figcaption { font-size: 8pt; color: #3a4654; margin-top: 1.5mm; text-align: center; }" +
".par { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 3mm; align-items: start; justify-items: center; } .par svg, .par img { width: 100%; max-width: 100%; height: auto; } .par img { max-height: 62mm; object-fit: contain; }" +
".nota { font-size: 7.8pt; color: #4a5664; } p.nota { margin-top: -2mm; }" +
".ok { color: #2e6b3f; font-weight: 600; } .falha { color: #a3352b; font-weight: 600; } .ph { color: #b3261e; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid #2d6a9c; background: #f3f6f9; padding: 2.4mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; }" +
".caixa.alerta { border-left-color: #a3352b; background: #fbf1ef; } .caixa ul { margin: 1.5mm 0 0; }" +
"a { color: #2d6a9c; text-decoration: none; } .url { display: block; font-size: 6.8pt; color: #6b7785; word-break: break-all; } ul.refs li { margin-bottom: 1.6mm; }" +
".capa { height: 255mm; display: flex; flex-direction: column; break-after: page; }" +
".capa-topo { display: flex; justify-content: space-between; align-items: center; gap: 6mm; font-size: 8.4pt; color: #3a4654; } .capa-topo .emp { text-align: right; }" +
".capa-topo .logo { max-height: 18mm; max-width: 60mm; } .logo-ph { font-size: 8pt; }" +
".capa-faixa { height: 1.2mm; background: #2d6a9c; margin: 5mm 0 10mm; }" +
".capa-tit .sobre { font-size: 8.5pt; letter-spacing: 0.18em; color: #2d6a9c; font-weight: 600; } .capa-tit .obra { font-size: 13pt; } .capa-tit .end { color: #5b6774; font-size: 9pt; }" +
".capa-arte { flex: 1; display: flex; align-items: center; justify-content: center; margin: 4mm 0; min-height: 0; } .capa-arte svg, .capa-arte img { max-width: 100%; max-height: 92mm; height: auto; }" +
".capa-ficha, .capa-rev { width: 100%; border-collapse: collapse; font-size: 8.4pt; margin-top: 2mm; } .capa-ficha td { border-bottom: 0.5pt solid #ccd5de; padding: 1.3mm 1.5mm; vertical-align: top; } .capa-ficha td:first-child { width: 32%; color: #5b6774; }" +
".capa-rev th { background: #e8eef4; border: 0.5pt solid #b8c4d0; padding: 1.1mm 1.5mm; text-align: left; font-weight: 600; } .capa-rev td { border: 0.5pt solid #ccd5de; padding: 1.3mm 1.5mm; } .capa-rev td.ass { width: 40%; height: 10mm; }" +
".sumario { break-after: page; } h2.sem-num { border-bottom-color: #2d6a9c; } ol.sum { list-style: none; padding: 0; margin: 3mm 0 6mm; font-size: 10.5pt; }" +
"ol.sum li { padding: 1.6mm 0; border-bottom: 0.5pt solid #e1e7ed; } ol.sum .sn { display: inline-block; width: 9mm; color: #2d6a9c; font-weight: 600; } ol.sum a { color: #1d2733; }" +
".assin { margin: 22mm auto 0; width: 95mm; text-align: center; font-size: 9pt; break-inside: avoid; } .assin .linha { border-top: 0.6pt solid #1d2733; margin-bottom: 2mm; } .assin div { margin-bottom: 1mm; }";
}
function Gb(Ib, Jb) {
Jb = Jb || {};
f.invalidos = 0; f.indefinidos = [];
if (!Ib || typeof Ib !== "object") return { ok: false, motivo: "Sem resultado de cálculo para gerar o memorial.", html: "", titulo: "", secoes: [], figuras: 0, tabelas: 0, avisos: [] };
if (!Ib.ok) return { ok: false, motivo: "O cálculo não terminou: " + String(Ib.motivo || (l(Ib.problemas)[0] || {}).texto || "resultado inválido") + ". Resolva o problema antes de gerar o memorial.", html: "", titulo: "", secoes: [], figuras: 0, tabelas: 0, avisos: [] };
var Kb = aa(Ib, Jb), Lb = new T(), Mb = Db(Kb);
var Nb = { objeto: Ua, normas: _a, materiais: $a, acoes: ab, combinacoes: db, modelo: eb, validacao: jb,
esforcos: lb, dimensionamento: tb, servico: ub, contraventamento: vb, reacoes: wb, pesos: xb,
avisos: zb, referencias: Ab, termo: Bb };
var Ob = O.map(function (Sb, Tb) {
var Ub = Tb + 1, Vb;
try { Vb = Nb[Sb.id](Kb, Lb, Ub); }
catch (Wb) { Lb.aviso("Seção " + Ub + " (" + Mb[Tb] + ") gerada com erro: " + (Wb && Wb.message)); Vb = _("<b>Esta seção não pôde ser gerada:</b> " + p(Wb && Wb.message) + ".", true); }
return '<section class="sec" id="sec-' + Sb.id + '"><h2><span class="num">' + Ub + "</span>" + p(Mb[Tb]) + '<span class="de">seção ' + Ub + " de " + O.length + " · " + p(Kb.rev) + "</span></h2>" + Vb + "</section>";
}).join("");
if (f.invalidos) Lb.aviso(G(f.invalidos, "coordenada inválida", "coordenadas inválidas") + " nas figuras (desenhadas na origem): o modelo do resultado tem nó sem coordenada.");
f.indefinidos.forEach(function (Sb) { Lb.aviso("Texto do motor com valor indefinido — " + Sb); });
var Pb = Lb.avisos.filter(function (Sb) { return !/^(Vento|Sobrecarga):/.test(Sb); });
Ob = Ob.replace("@@CONFERENCIAS@@", Pb.length ? _("<b>Divergências encontradas nas conferências de consistência:</b><ul>" + Pb.map(function (Sb) { return "<li>" + p(Sb) + "</li>"; }).join("") + "</ul>", true)
: _("Todas as conferências de consistência passaram: equilíbrio de cada caso, ações permanentes declaradas e aplicadas, pesos, correspondência dos casos de vento e textos do cálculo."));
var Qb = "Memorial de cálculo — Estrutura metálica — " + Kb.obraNome;
var Rb = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — AcoMemorial"><title>' + p(Qb) + "</title><style>" + Fb(Kb) + "</style></head><body>" +
Cb(Kb) + Eb(Kb, Lb) + Ob + "</body></html>";
return {
ok: true, html: Rb, titulo: Qb,
secoes: [{ id: "capa", numero: null, titulo: "Capa" }].concat(O.map(function (Sb, Tb) { return { id: Sb.id, numero: Tb + 1, titulo: Mb[Tb] }; })),
figuras: Lb.nFig, tabelas: Lb.nTab, avisos: Pb.slice()
};
}
var Hb = { gerar: Gb, SECOES: O, NORMAS: N, PADRAO_CARGAS: L, VALIDACAO: R, _interno: { semAfazer: s, semLinhas: t } };
a.AcoMemorial = Hb;
if (typeof module !== "undefined" && module.exports) module.exports = Hb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
