/*RA:f4ab5c00226b45365aed13d62c940f65:ebc847013e93d9e7dab7a073ee1e7f13*/
(function (a) {
"use strict";
function b(ub) {
if (a[ub]) return a[ub];
if (typeof require === "function") {
try { var vb = require("./" + ub.toLowerCase() + ".js"); if (vb) return vb; } catch (wb) {}
}
return null;
}
function c() { return b("Util"); }
function d() { return b("Orcamento"); }
function e() { return b("Licitacao"); }
function f(ub) { return String(ub == null ? "" : ub).trim(); }
function g(ub) {
var vb = f(ub);
if (typeof vb.normalize === "function") vb = vb.normalize("NFD");
return vb.replace(/[̀-ͯ]/g, "").replace(/[ÓÒÔÕÖ]/g, "O").replace(/[óòôõö]/g, "o");
}
function h(ub) { var vb = c(); return vb ? vb.num(ub) : (Number(ub) || 0); }
function i(ub) {
return String(ub == null ? "" : ub).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function j(ub, vb) {
var wb = Math.pow(10, vb), xb = ub < 0 ? -1 : 1;
return xb * Math.round(Math.abs(ub) * wb + 1e-9) / wb;
}
function k(ub, vb) {
ub = Number(ub) || 0;
var wb = j(ub, vb).toFixed(vb), xb = wb.charAt(0) === "-";
if (xb) wb = wb.slice(1);
var yb = wb.split(".");
yb[0] = yb[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (xb ? "-" : "") + yb.join(",");
}
function l(ub) { return "R$ " + k(ub, 2); }
function m(ub) { return "R$ " + k(ub, 4); }
function n(ub) { return k(ub, 2) + "%"; }
function o(ub) { return k(ub, 8); }
function p(ub) { ub = f(ub); return ub ? ub.charAt(0).toUpperCase() + ub.slice(1) : ub; }
function q(ub) {
var vb = String(ub == null ? "" : ub).toUpperCase();
try { vb = vb.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (wb) {}
return vb.replace(/[^A-Z0-9]/g, "");
}
function r(ub, vb) {
if (ub === vb) return 0;
if (!ub.length) return vb.length;
if (!vb.length) return ub.length;
var wb = [], xb = [], yb, zb;
for (zb = 0; zb <= vb.length; zb++) wb[zb] = zb;
for (yb = 1; yb <= ub.length; yb++) {
xb[0] = yb;
for (zb = 1; zb <= vb.length; zb++) {
xb[zb] = Math.min(wb[zb] + 1, xb[zb - 1] + 1, wb[zb - 1] + (ub.charAt(yb - 1) === vb.charAt(zb - 1) ? 0 : 1));
}
var Ab = wb; wb = xb; xb = Ab;
}
return wb[vb.length];
}
function s(ub, vb) {
var wb = q(ub), xb = q(vb);
if (!wb || !xb) return 0;
if (wb === xb) return 1;
return 1 - r(wb, xb) / Math.max(wb.length, xb.length);
}
var t = 0.8;
var u = { MO: "Mão de Obra", MAT: "Material", EQ: "Equipamento Custo Horário", OUTROS: "Serviços" };
var v = { MO: "Mão de Obra", MAT: "Material", EQ: "Equipamento", OUTROS: "Serviço" };
var w = ["MO", "MAT", "EQ", "OUTROS"];
function x(ub) {
if (ub && String(ub.tipo || "").toUpperCase() === "COMPOSICAO") return "OUTROS";
var vb = String((ub && ub.categoria) || "").toUpperCase();
return (vb === "MO" || vb === "MAT" || vb === "EQ") ? vb : "OUTROS";
}
var y = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function z(ub) {
ub = (ub instanceof Date) ? ub : new Date(ub || Date.now());
if (isNaN(ub.getTime())) ub = new Date();
return (ub.getDate() + " de " + y[ub.getMonth()] + " de " + ub.getFullYear()).toUpperCase();
}
function A(ub) {
ub = (ub instanceof Date) ? ub : new Date(ub || Date.now());
if (isNaN(ub.getTime())) ub = new Date();
var vb = function (wb) { return (wb < 10 ? "0" : "") + wb; };
return vb(ub.getDate()) + "/" + vb(ub.getMonth() + 1) + "/" + ub.getFullYear();
}
function B(ub) {
var vb = f(ub), wb = vb.match(/^(\d{1,3})\s*(mes|meses|mês|dia|dias|semana|semanas|ano|anos)\b(.*)$/i);
if (!wb && /^\d{1,3}$/.test(vb)) wb = [vb, vb, "dias", ""];
if (!wb) return vb;
var xb = parseInt(wb[1], 10), yb = c(), zb = yb && yb.valorExtenso ? yb.valorExtenso(xb).replace(/ (reais|real)$/, "") : "";
if (!zb) return vb;
var Ab = wb[2].toLowerCase(); if (Ab === "mes") Ab = "mês";
return (xb < 10 ? "0" + xb : String(xb)) + " (" + zb + ") " + Ab + wb[3];
}
function C(ub) {
var vb = String(ub == null ? "" : ub).toLowerCase();
try { vb = vb.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (Cb) {}
var wb = /(^|[^\d.,])(\d{1,4})\s*(?:\([^)]*\)\s*)?(dias?|meses|mes|semanas?|anos?)\b/g, xb, yb = [];
while ((xb = wb.exec(vb)) !== null) {
var zb = parseInt(xb[2], 10), Ab = xb[3];
yb.push(/^dia/.test(Ab) ? zb : (/^mes/.test(Ab) ? zb * 30 : (/^semana/.test(Ab) ? zb * 7 : zb * 360)));
wb.lastIndex = xb.index + xb[0].length;
}
if (!yb.length) return /^\s*\d{1,4}\s*$/.test(vb) ? parseInt(vb, 10) : null;
for (var Bb = 1; Bb < yb.length; Bb++) if (yb[Bb] !== yb[0]) return null;
return yb[0];
}
function D(ub) { return g(ub).replace(/[^a-z0-9]+/g, " ").replace(/^ | $/g, ""); }
function E(ub, vb, wb) {
var xb = [["opcoes", f(wb.objeto)], ["edital", f(vb.objeto)], ["obra", f(ub.obra && ub.obra.nome)], ["orcamento", f(ub.nome)]];
var yb = null, zb;
for (zb = 0; zb < xb.length; zb++) if (xb[zb][1]) { yb = xb[zb]; break; }
var Ab = [f(vb.orgao && vb.orgao.nome), f(ub.cliente && typeof ub.cliente === "object" ? ub.cliente.nome : ub.cliente)].filter(Boolean);
if (!yb) return { texto: "", origem: "", invalido: true, motivo: "o orçamento não tem objeto nem nome de obra", comparou: Ab.length > 0 };
var Bb = D(yb[1]), Cb = "";
Ab.forEach(function (Db) { if (!Cb && D(Db) === Bb) Cb = "o texto é o nome do órgão/cliente (\"" + yb[1] + "\")"; });
if (!Cb && /^(municipio|prefeitura( municipal)?|camara( municipal)?|governo) (de|do|da|dos|das) [a-z0-9]+( [a-z0-9]+){0,3}$/.test(Bb)) Cb = "o texto é só o nome do município (\"" + yb[1] + "\")";
return { texto: Cb ? "" : yb[1], origem: yb[0], invalido: !!Cb, motivo: Cb, comparou: Ab.length > 0 };
}
function F(ub) {
var vb = f(ub).replace(/[\s.]+$/, "");
return /^d[aeo]s?\s/i.test(vb) ? "contados " + vb.charAt(0).toLowerCase() + vb.slice(1) : vb;
}
function G(ub) {
var vb = parseInt(ub, 10);
if (!(vb > 0)) return "";
var wb = c(), xb = wb && wb.valorExtenso ? wb.valorExtenso(vb).replace(/ (reais|real)$/, "") : "";
return vb + (xb ? " (" + xb + ")" : "") + " dias";
}
function H(ub, vb) {
var wb = function (zb) { return zb === true || zb === false; }, xb = ub && ub.tabelas, yb = ub && ub.encargos;
if (xb && wb(xb.desonerado)) return xb.desonerado;
if (vb && wb(vb.desonerado)) return vb.desonerado;
return yb && wb(yb.desonerado) ? yb.desonerado : null;
}
function I(ub) {
if (!ub) return null;
var vb = Array.isArray(ub.dados) ? ub.dados : (Array.isArray(ub) ? ub : []);
var wb = {}, xb = {}, yb, zb;
for (yb = 0; yb < vb.length; yb++) {
var Ab = vb[yb];
if (!Ab || Ab.codigo == null) continue;
wb[String(Ab.codigo)] = Ab;
var Bb = Array.isArray(Ab.insumos) ? Ab.insumos : [];
for (zb = 0; zb < Bb.length; zb++) {
var Cb = Bb[zb];
if (Cb && Cb.codigo != null && !xb[String(Cb.codigo)]) xb[String(Cb.codigo)] = Cb;
}
}
return {
tabela: f(ub.tabela), mes: f(ub.mes), uf: f(ub.uf), desonerado: ub.desonerado,
fonte: f(ub.fonte),
obter: function (Db) { return wb[String(Db)] || null; },
insumo: function (Db) { return xb[String(Db)] || null; },
codigosInsumo: function () { return Object.keys(xb); },
total: vb.length
};
}
var J = {
A1: "INSS", A2: "SESI", A3: "SENAI", A4: "INCRA", A5: "SEBRAE", A6: "Salário Educação",
A7: "Seguro Contra Acidentes de Trabalho", A8: "FGTS", A9: "SECONCI",
B1: "Repouso Semanal Remunerado", B2: "Feriados", B3: "Auxílio - Enfermidade", B4: "13º Salário",
B5: "Licença Paternidade", B6: "Faltas Justificadas", B7: "Dias de Chuvas", B8: "Auxílio Acidente de Trabalho",
B9: "Férias Gozadas", B10: "Salário Maternidade",
C1: "Aviso Prévio Indenizado", C2: "Aviso Prévio Trabalhado", C3: "Férias Indenizadas",
C4: "Depósito Rescisão Sem Justa Causa", C5: "Indenização Adicional",
D1: "Reincidência de Grupo A sobre Grupo B",
D2: "Reincidência de Grupo A sobre Aviso Prévio Trabalhado e Reincidência do FGTS sobre Aviso Prévio Indenizado"
};
function K(ub) { return /^E\d+$/.test(f(ub)); }
function L(ub) {
return M.some(function (vb) { return s(ub, J[vb]) >= 0.7; });
}
var M = (function () {
var ub = [], vb = { A: 9, B: 10, C: 5, D: 2 }, wb, xb;
for (wb in vb) for (xb = 1; xb <= vb[wb]; xb++) ub.push(wb + xb);
return ub;
})();
function N(ub) {
ub = f(ub);
var vb = /^(\d{1,2})\/(\d{4})$/.exec(ub);
if (vb) return vb[2] + "-" + (vb[1].length < 2 ? "0" + vb[1] : vb[1]);
return ub;
}
function O(ub) {
var vb = ub && ub.encargos && Array.isArray(ub.encargos.linhas) ? ub.encargos.linhas : [];
if (!vb.length) return { ok: false, motivo: "encargos não informados" };
var wb = [], xb = null, yb = ["A", "B", "C", "D", "E"], zb;
function Ab() { return { linhas: [], totais: [], geral: null, nTot: 0 }; }
xb = Ab();
for (zb = 0; zb < vb.length; zb++) {
var Bb = vb[zb] || {}, Cb = f(Bb.codigo), Db = f(Bb.descricao);
var Eb = h(Bb.horista), Fb = h(Bb.mensalista);
if (!Cb && !Db) {
var Gb = xb.linhas.some(function (zc) { return K(zc.codigo); }) ? 5 : 4;
var Hb = f(Bb.total) || (xb.nTot < Gb ? yb[xb.nTot] : "GERAL");
if (!f(Bb.total) && Gb === 5 && xb.nTot === 4) {
var Ib = 0, Jb = 0, Kb = 0, Lb = 0, Mb = 0;
xb.totais.forEach(function (zc) { Ib += zc.horista; Jb += zc.mensalista; });
xb.linhas.forEach(function (zc) { if (K(zc.codigo)) { Kb += zc.horista; Lb += zc.mensalista; Mb++; } });
var Nb = 0.015 + Math.max(0.02, 0.005 * Mb);
if (Math.abs(Eb - (Ib + Kb)) <= Nb && Math.abs(Fb - (Jb + Lb)) <= Nb) Hb = "GERAL";
}
if (Hb === "GERAL") { xb.geral = { horista: Eb, mensalista: Fb }; wb.push(xb); xb = Ab(); continue; }
xb.totais.push({ grupo: Hb, horista: Eb, mensalista: Fb });
xb.nTot++;
continue;
}
if (K(Cb) && !(xb.linhas.some(function (zc) { return /^D\d+$/.test(zc.codigo); }) && !L(Db))) Cb = "";
xb.linhas.push({ codigo: Cb, descricao: Db, horista: Eb, mensalista: Fb, mNulo: Bb.mensalista == null, mZero: Bb.mensalista != null && Fb === 0, hNulo: Bb.horista == null });
}
if (xb.linhas.length || xb.nTot) wb.push(xb);
if (!wb.length) return { ok: false, motivo: "encargos não informados" };
var Ob = ub && ub.encargos ? ub.encargos : null;
var Pb = Ob && (Ob.desonerado === true || Ob.desonerado === false) ? Ob.desonerado : null;
var Qb = ub && ub.tabelas ? ub.tabelas.desonerado : null;
var Rb = Pb != null ? Pb : Qb;
var Sb = Rb === true || Rb === false;
var Tb = Rb === true;
var Ub = !!(ub && ub.regimeConfirmado) || !!(Ob && f(Ob.fonte) && /oficial|sinapi/i.test(f(Ob.fonte)));
var Vb = !!(Ob && f(Ob.fonte) && Pb != null);
var Wb = [];
if (Pb != null && (Qb === true || Qb === false) && Qb !== Pb) Wb.push("o regime da tabela de encargos (" + (Pb ? "desonerado" : "não desonerado") + ") difere do regime das tabelas do edital (" + (Qb ? "desonerado" : "não desonerado") + "); vale o da tabela de encargos");
function Xb(zc) {
for (var Ac = 0; Ac < zc.linhas.length; Ac++) if (zc.linhas[Ac].codigo === "A1") return zc.linhas[Ac].horista;
return null;
}
function Yb(zc) { return zc != null && (Tb ? (zc >= 0 && zc <= 10) : zc > 0); }
var Zb = null, _b = false;
if (ub && ub.regimeConfirmado && wb.length === 1) { Zb = wb[0]; _b = true; }
else if (Vb && wb.length === 1) { Zb = wb[0]; _b = true; }
else if (Sb && wb.length > 1) {
var $b = wb.filter(function (zc) { return Xb(zc) != null; });
if ($b.length >= 2) {
var ac = $b[0], bc = $b[0];
$b.forEach(function (zc) { if (Xb(zc) > Xb(ac)) ac = zc; if (Xb(zc) < Xb(bc)) bc = zc; });
if (Xb(ac) > Xb(bc)) { Zb = Tb ? bc : ac; _b = true; }
} else if ($b.length === 1 && Yb(Xb($b[0]))) { Zb = $b[0]; _b = true; }
} else if (Sb && wb.length === 1) {
if (Yb(Xb(wb[0]))) { Zb = wb[0]; _b = true; }
}
var cc = Wb.slice();
if (!Zb) { Zb = wb[0]; cc.push("não foi possível confirmar qual tabela de encargos é a do regime do orçamento; usada a primeira lida. Conferir."); }
else if (wb.length > 1) cc.push("o PDF traz " + wb.length + " tabelas de encargos; usada a do regime " + (Tb ? "desonerado" : "não desonerado"));
var dc = {}, ec = "A", fc = [];
Zb.linhas.forEach(function (zc) { if (J[zc.codigo]) dc[zc.codigo] = true; });
Zb.linhas.forEach(function (zc) {
var Ac = (J[zc.codigo] || K(zc.codigo)) ? zc.codigo : "";
if (!Ac) {
var Bc = "", Cc = 0.5;
M.forEach(function (Hc) {
if (dc[Hc] || Hc.charAt(0) < ec) return;
var Ic = s(zc.descricao, J[Hc]);
if (Ic > Cc) { Cc = Ic; Bc = Hc; }
});
if (Bc) { Ac = Bc; dc[Ac] = true; cc.push("código " + Bc + " recuperado pelo texto lido (\"" + zc.descricao + "\")"); }
}
if (Ac) ec = Ac.charAt(0);
var Dc = zc.descricao;
if (Ac && J[Ac] && s(zc.descricao, J[Ac]) >= 0.4) Dc = J[Ac];
var Ec = Ac === "B1" || Ac === "B2" || Ac === "B7", Fc = false, Gc = false;
if (zc.mNulo) { if (Ec) Fc = true; else Gc = true; }
else if (zc.mZero && Ec && Ub) Fc = true;
if (Gc || zc.hNulo) cc.push("valor não lido na linha " + (Ac || "sem código") + " (" + Dc + "): " + (zc.hNulo ? "horista" : "mensalista") + "; a linha sai como PENDÊNCIA");
fc.push({ codigo: Ac, grupo: Ac ? Ac.charAt(0) : "", descricao: Dc, horista: zc.horista, mensalista: zc.mensalista, mensalistaNI: Fc, mensalistaNL: Gc, horistaNL: !!zc.hNulo });
});
var gc = [], hc, ic = "";
var jc = Zb.linhas.some(function (zc) { return K(zc.codigo); }) || Zb.totais.some(function (zc) { return zc.grupo === "E"; });
for (hc = 0; hc < (jc ? 5 : 4); hc++) {
var kc = yb[hc];
var lc = fc.filter(function (zc) { return zc.grupo === kc; });
var mc = null;
Zb.totais.forEach(function (zc) { if (zc.grupo === kc) mc = zc; });
var nc = 0, oc = 0;
lc.forEach(function (zc) { nc += zc.horista; oc += zc.mensalista; });
var pc = nc, qc = oc;
nc = j(nc, 2); oc = j(oc, 2);
var rc = lc.slice();
var sc = Math.max(0.02, 0.005 * lc.length);
if (kc === "E" && mc && (Math.abs(mc.horista - pc) > sc || Math.abs(mc.mensalista - qc) > sc))
ic = "grupo E, soma dos itens " + k(pc, 2) + "% / " + k(qc, 2) + "% difere do total E lido " + k(mc.horista, 2) + "% / " + k(mc.mensalista, 2) + "%";
if (mc && kc !== "E" && (Math.abs(mc.horista - nc) > 0.005 || Math.abs(mc.mensalista - oc) > 0.005)) {
var tc = j(mc.horista - nc, 2), uc = j(mc.mensalista - oc, 2);
if (tc >= -0.005 && uc >= -0.005) {
rc.push({ codigo: "", grupo: kc, descricao: "(linha não lida do PDF do órgão: diferença para o total do grupo)", horista: tc, mensalista: uc, diferenca: true });
cc.push("grupo " + kc + ": " + (tc ? k(tc, 2) + "%" : "") + " / " + k(uc, 2) + "% não lidos como linha; entram como diferença para o total lido");
} else {
cc.push("grupo " + kc + ": a soma das linhas lidas (" + k(nc, 2) + "% / " + k(oc, 2) + "%) passa do total lido (" + k(mc.horista, 2) + "% / " + k(mc.mensalista, 2) + "%)");
}
}
gc.push({ grupo: kc, linhas: rc, horista: mc ? mc.horista : nc, mensalista: mc ? mc.mensalista : oc, lido: !!mc, somaLinhas: { horista: nc, mensalista: oc } });
}
var vc = Zb.geral;
var wc = { horista: 0, mensalista: 0 };
gc.forEach(function (zc) { wc.horista += zc.horista; wc.mensalista += zc.mensalista; });
wc.horista = j(wc.horista, 2); wc.mensalista = j(wc.mensalista, 2);
var xc = jc ? "A+B+C+D+E" : "A+B+C+D";
if (ic) return { ok: false, motivo: ic };
if (jc && vc && (Math.abs(vc.horista - wc.horista) > 0.015 || Math.abs(vc.mensalista - wc.mensalista) > 0.015))
return { ok: false, motivo: "A+B+C+D+E lido " + k(vc.horista, 2) + "% / " + k(vc.mensalista, 2) + "% difere da soma dos grupos " + k(wc.horista, 2) + "% / " + k(wc.mensalista, 2) + "%" };
if (vc && (Math.abs(vc.horista - wc.horista) > 0.015 || Math.abs(vc.mensalista - wc.mensalista) > 0.015)) {
cc.push(xc + " lido (" + k(vc.horista, 2) + "% / " + k(vc.mensalista, 2) + "%) difere da soma dos grupos (" + k(wc.horista, 2) + "% / " + k(wc.mensalista, 2) + "%)");
}
if (!vc) cc.push("total " + xc + " não lido; mostrada a soma dos grupos");
var yc = null;
if (Vb) yc = { fonte: f(Ob.fonte), uf: f(Ob.uf).toUpperCase(), vigencia: N(Ob.vigencia), oficial: Ub, base: f(Ob.base).toUpperCase() };
return { ok: true, grupos: gc, total: vc || wc, avisos: cc, desonerado: Tb, regimeSabido: (Sb || !!(ub && ub.regimeConfirmado)) && _b, tabelaFonte: yc };
}
var P = {
AC: "Administração central", DF: "Despesas financeiras", R: "Riscos", SG: "Garantia/seguros",
L: "Lucro", COFINS: "COFINS", ISS: "ISS", PIS: "PIS", CPRB: "CPRB (desoneração da folha)"
};
var Q = { SG: "S+G" };
function R(ub, vb) {
var wb = ub && ub.bdi;
var xb = wb && Array.isArray(wb.linhas) ? wb.linhas : [];
if (!xb.length) return { ok: false, motivo: "composição do BDI não informada" };
var yb = ["Despesas Indiretas", "Benefício", "Impostos"], zb = [], Ab = { nome: yb[0], itens: [], totalLido: null }, Bb = [];
xb.forEach(function (Mb) {
var Nb = f(Mb.sigla).toUpperCase();
if (Nb === "TOTAL") {
Ab.totalLido = h(Mb.pct); zb.push(Ab);
Ab = { nome: yb[zb.length] || ("Grupo " + (zb.length + 1)), itens: [], totalLido: null };
return;
}
var Ob = P[Nb] || f(Mb.descricao);
Ab.itens.push({ sigla: Q[Nb] || Nb, descricao: Ob, pct: h(Mb.pct) });
});
if (Ab.itens.length) { Ab.nome = Ab.nome + " (sem total lido)"; zb.push(Ab); Bb.push("grupo sem linha de total na leitura"); }
if (zb.length > 3) zb.forEach(function (Mb, Nb) {
if (/sem total lido/.test(Mb.nome)) return;
var Ob = Mb.itens.length > 0 && Mb.itens.every(function (Pb) { return /^(ISS|COFINS|PIS|CPRB)$/.test(String(Pb.sigla).toUpperCase()); });
Mb.nome = Ob ? "Impostos" : (Mb.itens.length === 1 ? Mb.itens[0].descricao : "Grupo " + (Nb + 1));
});
zb.forEach(function (Mb) {
var Nb = 0; Mb.itens.forEach(function (Ob) { Nb += Ob.pct; });
Mb.soma = j(Nb, 2);
if (Mb.totalLido != null && Math.abs(Mb.totalLido - Mb.soma) > 0.015) Bb.push(Mb.nome + ": total lido " + k(Mb.totalLido, 2) + "% difere da soma das linhas " + k(Mb.soma, 2) + "%");
});
var Cb = wb.impresso != null ? h(wb.impresso) : null;
if (Cb != null && vb != null && Math.abs(Cb - vb) > 0.005) {
Bb.push("BDI impresso no PDF do órgão (" + k(Cb, 2) + "%) difere do BDI do orçamento (" + k(vb, 2) + "%)");
}
var Db = xb.filter(function (Mb) { return Mb && Mb.corrigido_de != null; });
Db.forEach(function (Mb) { Bb.push("linha " + f(Mb.sigla) + ": valor lido " + k(h(Mb.corrigido_de), 2) + "% corrigido para " + k(h(Mb.pct), 2) + "% na leitura"); });
var Eb = {}, Fb = false;
zb.forEach(function (Mb) { Mb.itens.forEach(function (Nb) {
var Ob = String(Nb.sigla).toUpperCase();
if (!/^(AC|S|G|R|SG|S\+G|DF|L|ISS|COFINS|PIS|CPRB)$/.test(Ob)) Fb = true;
Eb[Ob] = (Eb[Ob] || 0) + Nb.pct;
}); });
var Gb = null;
if (!Fb) {
var Hb = function (Mb) { return (Eb[Mb] || 0) / 100; };
var Ib = Hb("ISS") + Hb("COFINS") + Hb("PIS") + Hb("CPRB");
if (Ib < 1) Gb = ((1 + Hb("AC") + Hb("S") + Hb("G") + Hb("R") + Hb("SG") + Hb("S+G")) * (1 + Hb("DF")) * (1 + Hb("L")) / (1 - Ib) - 1) * 100;
}
if (Gb == null && wb.conta != null) Gb = h(wb.conta);
var Jb = (Gb != null && vb != null) ? Math.abs(Gb - vb) : 0;
var Kb = false;
if (Gb != null && vb != null) {
if (Cb != null) Kb = Jb > 0.01 && Math.abs(Cb - vb) > 0.01;
else Kb = Jb > 0.05;
if (!Kb && Cb != null && Jb > 0.01) Bb.push("as linhas impressas dão " + k(Gb, 2) + "% pela fórmula, o órgão imprime " + k(Cb, 2) + "% e a proposta usa " + k(vb, 2) + "% (diferença de arredondamento das linhas)");
}
var Lb = Kb ? ("Composição do órgão dá " + k(Gb, 2) + "%" + (Cb != null ? " (impresso " + k(Cb, 2) + "%)" : "") + ", a proposta usa " + k(vb, 2) + "%. Reduza por desconto nos preços, que mantém o BDI, ou ajuste a composição no documento antes de enviar.") : "";
return { ok: true, formula: f(wb.formula), grupos: zb, impresso: Cb, conta: wb.conta != null ? h(wb.conta) : null, avisos: Bb, calculado: Gb, incoerente: Kb, msgIncoerente: Lb };
}
function S(ub, vb, wb, xb) {
if (!ub || ub.formato !== "administracao" || !vb || !vb.length) return null;
var yb = h(ub.prazoMeses), zb = h(ub.fracaoPct) > 0 ? h(ub.fracaoPct) : 100;
if (!(yb > 0) || !(wb > 0)) return null;
var Ab = [], Bb;
for (Bb = 0; Bb < vb.length; Bb++) {
if (!(vb[Bb].coef > 0) || !(vb[Bb].cu > 0)) return null;
var Cb = vb[Bb].coef * 10000 / (yb * zb), Db = ub.coeficientesMensais ? ub.coeficientesMensais[vb[Bb].codigo] : null;
if (Db !== null && Db !== undefined && Db !== "" && Math.abs(h(Db) - Cb) <= 1e-6) Cb = h(Db);
Ab.push({ x: vb[Bb], cm: Cb, pu: vb[Bb].cu });
}
var Eb = function (Yb) { return j(Yb.cm * Yb.pu, 2); };
var Fb = function () { var Yb = 0; Ab.forEach(function (Zb) { Yb += Eb(Zb); }); return j(Yb, 2); };
var Gb = function (Yb) { return j(Yb * yb * zb / 10000, 2) === j(wb, 2); };
var Hb = Fb(), Ib = false;
if (!Gb(Hb)) {
Ib = true;
var Jb = 0; Ab.forEach(function (Yb) { Jb += Yb.x.coef * Yb.pu; });
if (!(Jb > 0)) return null;
var Kb = wb / Jb;
Ab.forEach(function (Yb) { Yb.pu = Math.round(Yb.pu * Kb * 1e4) / 1e4; });
Hb = Fb();
if (!Gb(Hb)) {
var Lb = Ab[0]; Ab.forEach(function (Yb) { if (Eb(Yb) > Eb(Lb)) Lb = Yb; });
var Mb = j(Hb - Eb(Lb), 2), Nb = j(wb * 10000 / (yb * zb), 2), Ob = false, Pb, Qb, Rb;
for (Pb = 0; Pb <= 12 && !Ob; Pb++) {
for (Qb = 1; Qb >= -1 && !Ob; Qb -= 2) {
if (Pb === 0 && Qb === -1) continue;
var Sb = j(Nb + Qb * Pb * 0.01, 2);
if (!Gb(Sb)) continue;
var Tb = j(Sb - Mb, 2);
if (!(Tb > 0)) continue;
var Ub = Math.round(Tb / Lb.cm * 1e4) / 1e4;
for (Rb = -3; Rb <= 3 && !Ob; Rb++) {
var Vb = Math.round((Ub + Rb * 1e-4) * 1e4) / 1e4;
if (Vb > 0 && j(Lb.cm * Vb, 2) === Tb) { Lb.pu = Vb; Ob = true; }
}
}
}
if (!Ob) return null;
Hb = Fb();
if (!Gb(Hb)) return null;
}
Ab.forEach(function (Yb) { Yb.x.cu = Yb.pu; Yb.x.ct = Yb.x.coef * Yb.pu; });
}
if (xb) {
var Wb = 1e-6;
for (Bb = 0; Bb < Ab.length; Bb++) {
var Xb = ub.coeficientesMensais ? ub.coeficientesMensais[Ab[Bb].x.codigo] : null;
if (Xb !== null && Xb !== undefined && Xb !== "" && Math.abs(h(Xb) - Ab[Bb].cm) > Wb) return null;
}
if (ub.totalSimples !== undefined && ub.totalSimples !== null && ub.totalSimples !== "" && Math.abs(h(ub.totalSimples) - Hb) > 0.005) return null;
if (ub.totalPrazo !== undefined && ub.totalPrazo !== null && ub.totalPrazo !== "" && Math.abs(h(ub.totalPrazo) - j(Hb * yb, 2)) > 0.005) return null;
}
return {
prazo: yb, fr: zb, ajustado: Ib, totalSimples: Hb, totalPrazo: j(Hb * yb, 2), valor: j(Hb * yb * zb / 10000, 2),
linhas: Ab.map(function (Yb) { return { codigo: Yb.x.codigo, descricao: Yb.x.descricao, unidade: Yb.x.unidade, pu: Yb.pu, cm: Yb.cm, total: Eb(Yb) }; })
};
}
function T(ub) {
var vb = {};
if (ub && typeof ub === "object") Object.keys(ub).forEach(function (wb) { if (ub[wb] === false) vb[wb] = false; });
return vb;
}
function U(ub) {
ub = ub || {};
var vb = [];
function wb(yb, zb, Ab) {
var Bb = f(ub[yb]) || f(Ab);
if (!Bb) vb.push(zb);
return Bb;
}
var xb = {
nome: wb("nome", "razão social"),
cnpj: wb("cnpj", "CNPJ"),
inscricaoMunicipal: wb("inscricaoMunicipal", "inscrição municipal"),
endereco: wb("endereco", "endereço"),
telefone: wb("telefone", "telefone", ub.contato),
email: wb("email", "e-mail"),
banco: wb("banco", "banco"),
agencia: wb("agencia", "agência"),
conta: wb("conta", "conta corrente"),
socioNome: wb("socioNome", "nome do sócio administrador"),
socioCargo: wb("socioCargo", "cargo do sócio", ""),
cidade: wb("cidade", "cidade da empresa (local da carta)"),
socioRg: wb("socioRg", "identidade e órgão expedidor do sócio administrador"),
socioCpf: wb("socioCpf", "CPF do sócio administrador"),
rtNome: wb("rtNome", "nome do responsável técnico", ub.responsavel),
rtCrea: wb("rtCrea", "CREA do responsável técnico", ub.crea),
timbradoTopo: f(ub.timbradoTopo) || f(ub.logo),
timbradoFundo: f(ub.timbradoFundo),
timbradoPagina: f(ub.timbradoPagina),
timbradoMargens: ub.timbradoMargens || null,
certame: ub._certame === true,
semIdentificacao: ub._semIdentificacao === true,
faltando: vb
};
if (xb.semIdentificacao) {
V.forEach(function (yb) { xb[yb] = ""; });
xb.timbradoTopo = ""; xb.timbradoFundo = ""; xb.timbradoPagina = ""; xb.timbradoMargens = null; xb.faltando = [];
}
return xb;
}
var V = ["nome", "cnpj", "inscricaoMunicipal", "endereco", "telefone", "email", "banco", "agencia", "conta",
"socioNome", "socioCargo", "rtNome", "rtCrea", "cidade", "socioRg", "socioCpf"];
function W(ub) { var vb = e(); return !!(vb && vb.temLicitante && vb.temLicitante(ub)); }
function X(ub, vb) {
if (!W(ub)) return vb || {};
var wb = ub.licitante, xb = { _certame: true }, yb = e();
V.forEach(function (Bb) { xb[Bb] = f(wb[Bb]); });
var zb = yb.timbradoDe ? yb.timbradoDe(wb.cnpj) : { topo: "", fundo: "" };
xb.timbradoTopo = zb.topo; xb.timbradoFundo = zb.fundo;
xb.timbradoPagina = f(zb.pagina); xb.timbradoMargens = zb.pagina ? (zb.margens || null) : null;
if (wb.semIdentificacao === true) {
var Ab = {}; Object.keys(xb).forEach(function (Bb) { Ab[Bb] = xb[Bb]; });
if (V.some(function (Bb) { return f(Ab[Bb]); })) xb._identificada = Ab;
xb._semIdentificacao = true;
V.forEach(function (Bb) { xb[Bb] = ""; });
xb.timbradoTopo = ""; xb.timbradoFundo = ""; xb.timbradoPagina = ""; xb.timbradoMargens = null;
}
return xb;
}
function Y(ub) {
var vb = { _certame: true, _semIdentificacao: true };
vb._chaveEncargos = f(ub && (ub.cnpj || ub._chaveEncargos)).replace(/\D+/g, "");
V.forEach(function (wb) { vb[wb] = ""; });
vb.timbradoTopo = ""; vb.timbradoFundo = ""; vb.timbradoPagina = ""; vb.timbradoMargens = null; vb.logo = "";
return vb;
}
function Z(ub, vb, wb) {
var xb = f(wb && wb.cidade) || f(ub && ub.obra && ub.obra.local) || "";
return xb.replace(/\s*\/\s*/g, "-").toUpperCase();
}
var _ = "Critério: mobilização e serviços preliminares no 1º mês; administração local distribuída por igual em todos os meses; demais serviços em sequência, na ordem da planilha e proporcionais ao custo; desmobilização e limpeza final no último mês.";
function g(ub) {
var vb = String(ub == null ? "" : ub).toLowerCase();
try { vb = vb.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (wb) {}
return vb;
}
function $(ub) {
var vb = g(ub);
if (/desmobiliza|limpeza final|limpeza geral da obra|recebimento (provis|definit)/.test(vb)) return "fim";
if (/administracao|adm\.? local|manutencao do canteiro/.test(vb)) return "cont";
if (/mobiliza|servicos? preliminar|(instala|implanta)cao do canteiro|canteiro de obras?|instalacoes? provis/.test(vb)) return "ini";
return "seq";
}
function aa(ub, vb) {
vb = Math.max(1, parseInt(vb, 10) || 1);
var wb = (ub || []).map(function (Eb) {
return { E: Eb, valor: Number(Eb.comBdi) || 0, cls: $(Eb.nome), p: [] };
}), xb, yb;
function zb(Eb) { Eb.p = []; for (xb = 0; xb < vb; xb++) Eb.p.push(0); }
var Ab = wb.filter(function (Eb) { return Eb.cls === "seq" && Eb.valor > 0; });
var Bb = 0; Ab.forEach(function (Eb) { Bb += Eb.valor; });
var Cb = 0;
wb.forEach(function (Eb) {
zb(Eb);
if (vb === 1 || !(Eb.valor > 0)) { Eb.p[0] = 100; return; }
if (Eb.cls === "fim") { Eb.p[vb - 1] = 100; return; }
if (Eb.cls === "cont") { for (xb = 0; xb < vb; xb++) Eb.p[xb] = 100 / vb; return; }
if (Eb.cls === "ini") { Eb.p[0] = 100; return; }
var Fb = Cb / Bb * vb, Gb = (Cb + Eb.valor) / Bb * vb;
Cb += Eb.valor;
for (xb = 0; xb < vb; xb++) {
var Hb = Math.min(Gb, xb + 1) - Math.max(Fb, xb);
Eb.p[xb] = Hb > 1e-9 ? Hb / (Gb - Fb) * 100 : 0;
}
});
var Db = wb.map(function (Eb) {
var Fb = Eb.p.map(function (Lb) { return j(Lb, 2); }), Gb = 0, Hb = -1, Ib = 0;
for (yb = 0; yb < Fb.length; yb++) { Gb += Fb[yb]; if (Eb.p[yb] > 1e-9) Hb = yb; if (Eb.p[yb] > Eb.p[Ib]) Ib = yb; }
if (Hb < 0) Hb = 0;
var Jb = j(100 - j(Gb, 2), 2);
if (Fb[Hb] + Jb < -1e-9) Hb = Ib;
Fb[Hb] = j(Fb[Hb] + Jb, 2);
var Kb = {};
Fb.forEach(function (Lb, Mb) { if (Lb > 0) Kb[String(Mb + 1)] = { pct: Lb }; });
return { etapa: f(Eb.E.codigo) || String((Eb.E.idx || 0) + 1), descricao: f(Eb.E.nome), meses: Kb };
});
return { meses: vb, etapas: Db, elaborado: true };
}
function ba(ub, vb, wb) {
wb = wb || {};
var xb = d(), yb = e(), zb = c();
if (!ub || !xb || !yb) return { ok: false, erro: "Orçamento ou módulo de licitação indisponível." };
var Ab = yb.cfg(ub);
if (!Ab || !Ab.ativo) return { ok: false, erro: "O orçamento não está em modo licitação." };
if (xb.garantirConfig(ub).bdiIncidencia === "final") return { ok: false, erro: "O pacote da proposta usa o BDI no preço unitário. Em Parâmetros do orçamento, troque a incidência do BDI para \"preço unitário\" e gere de novo." };
var Bb = (Ab.leitura && typeof Ab.leitura === "object") ? Ab.leitura : null;
var Cb = { preencher: [], conferencia: [], dados: [], licitante: [] };
if (Ab.certamepro && typeof yb.prepararPeloEdital === "function") {
try { (yb.prepararPeloEdital(ub, Ab) || []).forEach(function (Re) { Cb.dados.push("Preenchido pelo edital: " + Re.campo + " = " + Re.valor + " (" + Re.de + ")."); }); } catch (Re) {}
}
sb(wb.secoes, fb(Ab)).forEach(function (Re) { Cb.dados.push(Re); });
var Db = j(yb.totalProposta(ub), 2);
var Eb = xb.calcular(ub);
var Fb = (Eb.linhas || []).filter(function (Re) { return !Re.opcional; });
if (!Fb.length) return { ok: false, erro: "O orçamento não tem itens." };
var Gb = ub.bdi ? h(ub.bdi.percentual) : 0;
var Hb = (Ab.prazoExecucaoDias > 0) ? Math.floor(Ab.prazoExecucaoDias) : 0;
var Ib = {}, Jb = {}, Kb = [];
Fb.forEach(function (Re) {
var Se = f(Re.item && Re.item.numeroOrigem);
if (!Se) return;
if (Ib[Se]) Jb[Se] = true;
Ib[Se] = true;
});
Object.keys(Jb).forEach(function (Re) { Cb.dados.push("Número " + Re + " repetido na planilha do órgão (mais de um item). Conferir a numeração."); });
try { var Lb = yb.vagas ? yb.vagas(ub) : []; if (Lb.length) Cb.dados.push(yb.textoVagas(Lb) + ". Abra a vaga na planilha e preencha antes de entregar."); } catch (Re) {}
var Mb = wb.base || null;
var Nb = Bb && Bb.tabelas ? Bb.tabelas : {};
var Ob = f(Nb.seinfra) ? ("SEINFRA " + f(Nb.seinfra)) : (f(Nb.sinapi) ? ("SINAPI " + f(Nb.sinapi)) : "");
var Pb = null;
var Qb = !!f(Nb.seinfra) || (Array.isArray(Ab.basesExigidas) ? Ab.basesExigidas : []).some(function (Re) { return /SEINFRA/i.test(f(Re && Re.fonte)); });
if (Mb) {
if (f(Nb.seinfra) && q(Mb.mes) !== q(Nb.seinfra)) {
Cb.dados.push("A base de referência carregada é a tabela " + Mb.mes + ", e o projeto usa a SEINFRA " + f(Nb.seinfra) + ": descrições e composições auxiliares da base NÃO foram usadas.");
} else if ((Mb.desonerado === false && H(Bb, ub) === true) || (Mb.desonerado === true && H(Bb, ub) === false && !f(Nb.seinfra))) {
Cb.dados.push("A base de referência carregada (" + Mb.mes + ") é " + (Mb.desonerado ? "desonerada" : "onerada") + " e o projeto é " + (Mb.desonerado ? "não desonerado" : "desonerado") + ": descrições e composições auxiliares da base NÃO foram usadas.");
} else Pb = Mb;
} else if (Qb) {
Cb.dados.push("Base de referência (composições auxiliares) não carregada: as composições auxiliares saem sem detalhamento e as descrições ficam como lidas.");
}
var Rb = 0, Sb = "", Tb = 0, Ub = [], Vb = {}, Wb = 0, Xb = 0;
var Yb = lb(ub), Zb = Yb.uf, _b = Yb.origem;
function $b(Re) {
var Se = f(Re), Te = /(\d{4})\D+(\d{1,2})/.exec(Se);
if (Te) return Te[1] + "-" + ("0" + Te[2]).slice(-2);
Te = /(\d{1,2})\D+(\d{4})/.exec(Se); if (Te) return Te[2] + "-" + ("0" + Te[1]).slice(-2);
Te = /^(\d{4})(\d{2})$/.exec(Se); return Te ? Te[1] + "-" + Te[2] : "";
}
var ac = "";
(Array.isArray(Ab.basesExigidas) ? Ab.basesExigidas : []).forEach(function (Re) { if (!ac && /SINAPI/i.test(f(Re && Re.fonte))) ac = $b(Re.competencia); });
if (!ac) ac = $b(ub.competenciaSinapi);
var bc = { n: 0, base: "", orgao: ac };
function cc(Re, Se) {
if (/SEINFRA/i.test(f(Se)) || /SEINFRA/i.test(f(Re.baseFonte)) || /SEINFRA/i.test(f(Re.origem))) {
var Te = Mb;
if (!Te || typeof Te.obter !== "function" || !f(Re.codigo)) return null;
var Ue = Te.obter(f(Re.codigo));
if (!Ue) return null;
var Ve = f(Te.uf || (Te.pacote && Te.pacote.uf)).toUpperCase();
if (Ve && Zb && Ve !== Zb) { Ub.push(f(Re.codigo)); return null; }
var We = c(), Xe = function (uf) { return (We && We.unidadeChave) ? We.unidadeChave(uf) : f(uf).toLowerCase(); };
if (f(Re.unidade) && f(Ue.unidade) && Xe(Ue.unidade) !== Xe(Re.unidade)) return null;
var Ye = h(Ue.custoMO), Ze = h(Ue.custoMAT), _e = h(Ue.custoEQ), $e = Ye + Ze + _e;
if (!(Ye >= 0 && Ze >= 0 && _e >= 0 && $e > 0)) return null;
Vb["SEINFRA" + (f(Te.mes) ? " " + f(Te.mes) : "") + (Ve ? ", UF " + Ve : "")] = true;
Sb = Object.keys(Vb).join(" e ");
var af = !!(f(Nb.seinfra) && f(Te.mes) && q(Te.mes) !== q(Nb.seinfra));
if (af) { bc.base = "SEINFRA " + f(Te.mes); bc.orgao = "SEINFRA " + f(Nb.seinfra); }
return { mo: Ye / $e, mat: Ze / $e, eq: _e / $e, compDif: af };
}
var bf = d(), cf = c();
if (!bf || !(bf.ehSinapi(Re.origem) || bf.ehSinapi(Re.baseFonte) || /^SINAPI/i.test(Se))) return null;
var df = f(Re.codigo);
if (!df) return null;
var ef = function (uf) { return (cf && cf.unidadeChave) ? cf.unidadeChave(uf) : f(uf).toLowerCase(); };
var ff = [b("Sinapi"), b("Analitico")], gf = false;
for (var hf = 0; hf < ff.length; hf++) {
var jf = ff[hf];
if (!jf || !jf.carregado || typeof jf.obter !== "function") continue;
var kf = jf.obter(df);
if (!kf || ef(kf.unidade) !== ef(Re.unidade)) continue;
var lf = h(kf.custoMO), mf = h(kf.custoMAT), nf = h(kf.custoEQ), pf = lf + mf + nf;
if (!(lf >= 0 && mf >= 0 && nf >= 0 && pf > 0)) continue;
var qf = f(jf.uf).toUpperCase();
if (!Zb || !qf || qf !== Zb) { gf = true; continue; }
if (Re.modoCusto === "matEq") { var rf = mf + nf; if (!(rf > 0)) continue; lf = 0; pf = rf; }
Vb["SINAPI" + (f(jf.competencia) ? " " + f(jf.competencia) : "") + ", UF " + qf] = true;
Sb = Object.keys(Vb).join(" e ");
var sf = $b(jf.competencia), tf = !!(sf && ac && sf !== ac);
if (tf) bc.base = sf;
return { mo: lf / pf, mat: mf / pf, eq: nf / pf, compDif: tf };
}
if (gf) Ub.push(df);
return null;
}
var dc = H(Bb, ub);
var ec = 0, fc = [], gc = 0, hc = [], ic = 0, jc = 0, kc = 0, lc = {};
function mc(Re) { gc++; lc[Re] = (lc[Re] || 0) + 1; return null; }
function nc(Re) { return Re === true ? "desonerado" : (Re === false ? "não desonerado" : "não informado"); }
function oc(Re) { return dc !== null && (Re === true || Re === false) && Re === dc; }
function pc(Re) { var Se = f(Re).toUpperCase(); return !!(Se && Zb && Se === Zb); }
var qc = b("Fechamento"), rc = (qc && qc.parcelasMexidas) ? qc.parcelasMexidas(ub) : [], sc = (qc && qc.custosAntes) ? qc.custosAntes(ub) : {};
var tc = !!(ub.fechamento || ub.fechamentoAnterior);
var uc = Ab.descontoLinear || Ab.descontoItens || Ab.readequadaAoLance || null, vc = !!uc && !uc.incidencia && uc.moCoeficiente === true;
function wc(Re, Se) {
var Te = (vc && a.Licitacao && a.Licitacao.escalarInsumosMO) ? a.Licitacao.escalarInsumosMO({ insumos: Re }, Se) : { mo: 0 };
if (Te.mo) jc++; else yc(Re, Se);
}
function xc(Re, Se, Te, Ue, Ve, We) {
var Xe = ["custoMO", "custoMAT", "custoEQ"], Ye = 0, Ze = 0, _e = {}, $e = {}, af = "", bf = 0, cf = 0, df = 1;
var ef = h(sc[Re.id]), ff = Re.orgao || {}, gf = { custoMO: h(ff.mo), custoMAT: h(ff.mat), custoEQ: h(ff.eq) };
Xe.forEach(function (nf) { Ze += h(Re[nf]); });
if (!(Ze > 0)) return "igual";
if (!(gf.custoMO + gf.custoMAT + gf.custoEQ > 0)) gf = Se;
Xe.forEach(function (nf) { Ye += h(gf[nf]); });
if (!(Ye > 0) || Math.abs(Ze - Ve) > 0.02) return "";
Xe.forEach(function (nf) {
_e[nf] = h(gf[nf]) / Ye * Ue;
if (rc.indexOf(nf) < 0) { bf += _e[nf]; cf += h(Re[nf]); }
});
var hf = 0.021 + Math.abs(Ue - We), jf = Math.abs(ef - We) <= 0.005 ? 1 : ef / (Math.abs(Ue - We) <= 0.01 ? We : Ue);
if (bf > 0) df = Math.abs(jf * bf - cf) <= hf ? jf : cf / bf;
if (Math.abs(df - 1) < 1e-9) df = 1;
var kf = Ve - df * Ue;
rc.forEach(function (nf) {
if (!(_e[nf] > 0)) return;
$e[nf] = h(Re[nf]) - df * _e[nf]; kf -= $e[nf]; _e[nf] *= df;
if (!af || Math.abs($e[nf]) > Math.abs($e[af])) af = nf;
});
if (!af) return "igual";
$e[af] += kf;
var lf = Te.map(function (nf) { return [nf.custoUnitario, nf.custoTotal, nf.coeficiente]; }), mf = jc;
if (jf !== 1) wc(Te, jf);
if (Math.abs(df / jf - 1) > 1e-9) yc(Te, df / jf);
if (qc.moverComposicao(Te, $e, _e)) return "ok";
Te.forEach(function (nf, pf) { nf.custoUnitario = lf[pf][0]; nf.coeficiente = lf[pf][2]; if (nf.custoTotal != null) nf.custoTotal = lf[pf][1]; });
jc = mf;
return "";
}
function yc(Re, Se) {
Re.forEach(function (Te) { Te.custoUnitario = Math.round(h(Te.custoUnitario) * Se * 1e4) / 1e4; if (Te.custoTotal != null) Te.custoTotal = Math.round(h(Te.coeficiente) * h(Te.custoUnitario) * 1e4) / 1e4; });
}
function zc(Re, Se, Te, Ue, Ve) {
var We = f(Se.codigo || Re.codigo);
if (!We || We === "—") return null;
if (Re.modoCusto === "mo" || Re.modoCusto === "matEq") return null;
if (/ADMINISTRA[ÇC][ÃA]O\s+(LOCAL|DA\s+OBRA|DE\s+OBRA)/i.test(f(Se.descricao))) return null;
var Xe = null, Ye = "", Ze = "", _e = "", $e = false;
if (Ue) {
if (!Pb) return mc("a base SEINFRA não foi carregada no programa ao gerar a proposta");
if (!f(Nb.seinfra)) {
var af = (Array.isArray(Ab.basesExigidas) ? Ab.basesExigidas : []).filter(function (Df) { return /SEINFRA/i.test(f(Df && Df.fonte)) && f(Df && (Df.mes || Df.competencia || Df.versao)); })[0];
if (af && q(f(af.mes || af.competencia || af.versao)) !== q(Pb.mes)) return mc("a SEINFRA exigida no edital (" + f(af.mes || af.competencia || af.versao) + ") não é a da base carregada (" + f(Pb.mes) + ")");
}
if (!oc(Pb.desonerado)) return mc("regime do projeto " + nc(dc) + " e da base " + nc(Pb.desonerado));
if (!pc(Pb.uf)) return mc("UF do orçamento " + (Zb || "não informada") + " e da base " + (f(Pb.uf) || "não informada"));
var bf = Pb.obter(We);
if (bf && Array.isArray(bf.insumos) && bf.insumos.length) { Xe = bf; Ye = f(Pb.tabela) || "SEINFRA"; Ze = f(Pb.mes); $e = !!f(Nb.seinfra) && q(f(Nb.seinfra)) === q(f(Pb.mes)); }
} else if (typeof wb.composicaoDe === "function") {
try {
var cf = wb.composicaoDe(Re);
if (!cf && typeof wb.motivoBase === "function") { var df = ""; try { df = f(wb.motivoBase(Re)); } catch (Df) { df = ""; } if (df) return mc(df); }
if (cf && Array.isArray(cf.insumos) && cf.insumos.length) {
if (!pc(cf.uf) || !f(cf.mes) || !oc(cf.desonerado) || cf.competenciaConferida === false) _e = "UF, competência ou regime da base " + (f(cf.fonte) || "do item") + " diferente do projeto (ou não informado)";
else if (/SINAPI/i.test(f(cf.fonte)) && ac && $b(cf.mes) !== ac) _e = "competência da SINAPI (" + f(cf.mes) + ") diferente da do órgão";
Xe = cf; Ye = f(cf.fonte) || Te.toUpperCase(); Ze = f(cf.mes); $e = !_e && cf.competenciaConferida === true;
}
} catch (Df) { Xe = null; }
}
if (!Xe) return null;
var ef = c(), ff = f(Se.unidade || Re.unidade), gf = f(Xe.unidade);
if (ff && gf && ef && ef.unidadeChave && ef.unidadeChave(ff) !== ef.unidadeChave(gf)) { hc.push(We + " (" + ff + " x " + gf + ")"); return null; }
var hf = Xe.insumos.map(function (Df) {
var Ef = {}, Ff; for (Ff in Df) if (Object.prototype.hasOwnProperty.call(Df, Ff)) Ef[Ff] = Df[Ff];
if (!f(Ef.fonte)) Ef.fonte = Ye;
delete Ef.custoTotalOrgao;
return Ef;
});
function jf() { var Df = 0; hf.forEach(function (Ef) { Df += h(Ef.coeficiente) * h(Ef.custoUnitario); }); return Df; }
function kf() { var Df = 0; hf.forEach(function (Ef) { Df += Math.floor(h(Ef.coeficiente) * h(Ef.custoUnitario) * 100 + 1e-6) / 100; }); return Math.round(Df * 100) / 100; }
function lf(Df) { return Math.abs(jf() - Df) <= 0.01 || Math.abs(kf() - Df) <= 0.005; }
function mf(Df) { if (!$e) return false; var Ef = Math.round((jf() - Df) * 100) / 100; return Ef >= 0 && Ef < 0.01 * hf.length; }
var nf = h(Se.custoUnitario), pf = jf(), qf = false;
if (!(pf > 0)) return null;
var rf = h(Xe.custoUnitario);
var sf = !/SINAPI/i.test(Ye) && Ve !== null && Ve > 0 && (Math.abs(pf - Ve) <= 0.01 ||
(rf > 0 && Math.abs(rf - Ve) <= 0.005 && Math.abs(pf - Ve) <= Math.min(Math.max(0.02, 0.005 * Ve), 0.50)));
var tf = false;
if (_e && !lf(nf) && !sf) return mc(_e + ", e a composição da base não fecha com o custo do item");
if (!lf(nf)) {
if (sf && Ve !== null && Math.abs(nf - Ve) <= 0.011) tf = true;
else if (Ve !== null && Ve > 0 && (lf(Ve) || mf(Ve) || sf) && Math.abs(nf - Ve) > (tc || uc ? 0.005 : 0.011)) {
var uf = nf / (Math.abs(pf - Ve) <= 0.01 ? Ve : pf);
var vf = h(sc[Re.id]);
if (!(vf > 0) || Math.abs(vf - nf) <= 0.005) wc(hf, uf);
else {
var wf = rc.length ? xc(Re, Xe, hf, pf, nf, Ve) : "igual";
if (wf !== "ok") yc(hf, uf);
if (!wf) kc++;
}
pf = jf(); ic++; qf = true;
}
if ((qf || tf) && !lf(nf)) {
var xf = hf.map(function (Df) { return h(Df.coeficiente) * h(Df.custoUnitario); });
var yf = []; xf.forEach(function (Df, Ef) { if (Df >= 0.01) yf.push(Ef); });
var zf = 0, Af = xf.map(function (Df) { var Ef = Df >= 0.01 ? 0 : Math.round(Df * 100) / 100; zf += Ef; return Ef; });
Rc(yf.map(function (Df) { return xf[Df]; }), Math.round((nf - zf) * 100) / 100).forEach(function (Df, Ef) { Af[yf[Ef]] = Df; });
var Bf = Af.reduce(function (Df, Ef) { return Df + Ef; }, 0);
if (Math.abs(Bf - nf) <= 0.005 && Af.every(function (Df, Ef) { return Df >= 0 && Math.abs(Df - xf[Ef]) <= 0.0101; })) {
hf.forEach(function (Df, Ef) { Df.custoTotalOrgao = Math.round(Af[Ef] * 100) / 100; });
return { rotulo: Ye, mes: Ze, insumos: hf, porTrunc: true };
}
}
if (!lf(nf)) { fc.push(f(Se.numero) + " (" + We + ": base " + l(pf) + " x item " + l(nf) + ")"); return null; }
}
var Cf = Math.abs(jf() - nf) > 0.005 && Math.abs(kf() - nf) <= 0.005;
if (Cf) hf.forEach(function (Df) { Df.custoTotalOrgao = Math.floor(h(Df.coeficiente) * h(Df.custoUnitario) * 100 + 1e-6) / 100; });
return { rotulo: Ye, mes: Ze, insumos: hf, porTrunc: Cf };
}
function Ac(Re, Se, Te, Ue, Ve) {
var We = Ve !== null && Math.abs(h(Se.custoUnitario) - Ve) > 0.011;
var Xe = f(Se.codigo || Re.codigo), Ye = f(Se.unidade || Re.unidade), Ze = h(Se.custoUnitario), _e = "MAT", $e = "";
if (!Xe || !(Ze > 0) || Re.modoCusto === "mo" || Re.modoCusto === "matEq") return null;
if (Ue) {
if (!/^I\d{4}$/i.test(Xe)) return null;
$e = "SEINFRA";
var af = Pb ? Pb.insumo(Xe) : null, bf = String((af && af.categoria) || "").toUpperCase();
if (!af || !/^(MO|MAT|EQ)$/.test(bf) || s(Se.descricao, af.descricao) < t) return null;
var cf = c(), df = function (kf) { return (cf && cf.unidadeChave) ? cf.unidadeChave(kf) : f(kf).toLowerCase(); };
if (df(af.unidade) !== df(Ye) || Math.abs(h(af.custoUnitario) - (Ve !== null ? Ve : Ze)) > 0.0201 || Ze > h(af.custoUnitario) + 0.0201) return null;
_e = bf;
} else if (/^SINAPI/i.test(Te)) {
var ef = b("Sinapi"), ff = c(), gf = (ef && ef.carregado && typeof ef.obter === "function") ? ef.obter(Xe) : null;
var hf = function (kf) { return (ff && ff.unidadeChave) ? ff.unidadeChave(kf) : f(kf).toLowerCase(); };
if (!gf || !/insumo/i.test(String(gf.tipo || gf.tipoItem || "")) || hf(gf.unidade) !== hf(Ye) || s(Se.descricao, gf.descricao) < t) return null;
$e = "SINAPI";
var jf = g(f(gf.categoria)).toUpperCase();
if (/MAO DE OBRA/.test(jf)) _e = "MO"; else if (/EQUIP/.test(jf)) _e = "EQ"; else if (!/MATERIA/.test(jf)) return null;
} else return null;
if (_e === "MO" && (We || Ve === null)) return null;
return [{ codigo: Xe, descricao: f(Se.descricao), unidade: Ye, fonte: $e, coeficiente: 1, custoUnitario: Ze, categoria: _e, tipo: "INSUMO" }];
}
var Bc = 0, Cc = [], Dc = [];
var Ec = {}, Fc = [];
function Gc(Re, Se) {
if (!Pb || !Re || !f(Se) || typeof Pb.codigosInsumo !== "function") return null;
if (Pb.obter(Re) || Pb.insumo(Re)) return null;
var Te = String(Re).replace(/\D/g, "");
if (Te.length < 3 || Te !== String(Re).replace(/\s/g, "")) return null;
var Ue = Pb.codigosInsumo().filter(function (Ve) {
if (!/^[IC]\d{4}$/i.test(Ve) || Ve.slice(-Te.length) !== Te) return false;
var We = Pb.insumo(Ve);
return !!(We && s(Se, We.descricao) >= t);
});
return Ue.length === 1 ? Ue[0] : null;
}
function Hc(Re) {
if (!Re) return null;
if (Pb) {
if (Pb.obter(Re)) return null;
var Se = Pb.insumo(Re);
if (Se && String(Se.tipo || "").toUpperCase() !== "COMPOSICAO") {
var Te = String(Se.categoria || "").toUpperCase();
return { cat: (Te === "MO" || Te === "MAT" || Te === "EQ") ? Te : null };
}
}
return /^I\d{4}$/i.test(Re) ? { cat: null } : null;
}
function Ic(Re) { return g(f(Re)).toUpperCase().replace(/[^A-Z0-9]/g, ""); }
function Jc(Re, Se) {
if (/R\$\s*\d/.test(Re)) return true;
if (/[A-Za-zÀ-ÿ]{16,}/.test(Re)) return true;
var Te = Ic(Re), Ue = Ic(Se);
if (Te.length >= 10 && Ue.indexOf(Te) === 0) return true;
if (Ue.length >= 10 && Te.indexOf(Ue) === 0) return true;
return false;
}
function Kc(Re, Se, Te, Ue) {
var Ve = f(Se);
if (!Pb || !Re) return Ve;
var We = Te ? Pb.insumo(Re) : (Pb.obter(Re) || Pb.insumo(Re));
if (!We || !f(We.descricao)) return Ve;
var Xe = s(Ve, We.descricao);
if (Xe >= t) { if (f(We.descricao) !== Ve) Bc++; return f(We.descricao); }
if (Ve && Jc(Ve, We.descricao)) { Bc++; return f(We.descricao); }
if (Xe < t && !Ve) return f(We.descricao);
var Ye = c(), Ze = Ye && Ye.unidadeChave ? Ye.unidadeChave(f(Ue)) : f(Ue).toLowerCase(), _e = Ye && Ye.unidadeChave ? Ye.unidadeChave(f(We.unidade)) : f(We.unidade).toLowerCase();
if (Te && f(Ue) && Ze === _e) { Bc++; Dc.push(Re + " (\"" + Ve + "\" → \"" + f(We.descricao) + "\")"); return f(We.descricao); }
Cc.push(Re + " (\"" + Ve + "\" x \"" + f(We.descricao) + "\")");
return Ve;
}
var Lc = [], Mc = [], Nc = {};
var Oc = { semBdi: 0, comBdi: 0, cat: { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 } };
Fb.forEach(function (Re) {
var Se = Re.item || {};
var Te = f(Se.numeroOrigem);
if (!Te) {
Te = f(Re.numero);
if (Ib[Te]) { Kb.push(Te); Te = "A." + Te; }
}
var Ue = f(Se.baseFonte || Se.origem || "");
var Ve = /SEINFRA/i.test(Ue);
var We = (Se.orgao && typeof Se.orgao === "object" && Se.orgao.custo != null) ? h(Se.orgao.custo) : (h(Se.precoReferenciaSemBdi) > 0 ? h(Se.precoReferenciaSemBdi) : null);
var Xe = We === null || Math.abs(h(Re.custoUnitario) - We) <= 0.011;
var Ye = !!(Se.composicaoOrgao && Se.composicaoOrgao.propria) || /^PROPRI/i.test(g(Se.baseFonte));
var Ze = Ye || /PROPRI/i.test(g(Ue));
var _e = Array.isArray(Se.insumos) ? Se.insumos : [], $e = null, af = null;
if (!_e.length && !(Se.composicaoOrgao && Se.composicaoOrgao.formato === "administracao")) {
af = Ac(Se, Re, Ue, Ve, We);
if (af) _e = af;
else {
$e = zc(Se, Re, Ue, Ve, We);
if ($e) { _e = $e.insumos; ec++; }
}
}
var bf = _e.map(function (mf) {
var nf = f(mf.codigo), pf = x(mf), qf = String(mf.tipo || "").toUpperCase() !== "COMPOSICAO";
var rf = Gc(nf, mf.descricao);
if (rf) {
Fc.push(nf + " → " + rf);
nf = rf;
var sf = Pb.insumo(rf);
if (sf && String(sf.tipo || "").toUpperCase() !== "COMPOSICAO") {
qf = true;
var tf = String(sf.categoria || "").toUpperCase();
if (tf === "MO" || tf === "MAT" || tf === "EQ") pf = tf;
}
}
if (!qf) {
var uf = Hc(nf);
if (uf) {
qf = true;
var vf = String(mf.categoria || "").toUpperCase();
if (uf.cat) pf = uf.cat; else if (vf === "MO" || vf === "MAT" || vf === "EQ") pf = vf;
Ec[nf] = uf.cat ? "base" : "prefixo";
}
}
var wf = /SEINFRA/i.test(f(mf.fonte)) || Ve || (!f(mf.fonte) && /^[IC]\d{4}$/i.test(nf) && !!Pb && !!(Pb.insumo(nf) || Pb.obter(nf)));
var xf = wf ? Kc(nf, mf.descricao, qf, mf.unidade) : f(mf.descricao);
if (Ye && f(mf.descricao) && !Jc(f(mf.descricao), xf)) xf = f(mf.descricao);
var yf = f(mf.unidade);
if (!yf && Pb) { var zf = qf ? Pb.insumo(nf) : (Pb.obter(nf) || Pb.insumo(nf)); if (zf && s(xf, zf.descricao) >= t) yf = f(zf.unidade); }
var Af = h(mf.coeficiente), Bf = h(mf.custoUnitario);
var Cf = (mf.custoTotalOrgao !== undefined && mf.custoTotalOrgao !== null && mf.custoTotalOrgao !== "" && isFinite(Number(mf.custoTotalOrgao))) ? Number(mf.custoTotalOrgao) : null;
return { codigo: nf, descricao: xf, unidade: yf, fonte: f(mf.fonte), coef: Af, cu: Bf, ct: Af * Bf, ctOrg: Cf, cat: pf, composicao: !qf, razoes: (mf.razoes && isFinite(mf.razoes.mo)) ? mf.razoes : null };
});
var cf = null;
if (Se.composicaoOrgao && Se.composicaoOrgao.formato === "administracao") {
cf = S(Se.composicaoOrgao, bf, h(Re.custoUnitario), !(Ab.descontoLinear || Ab.descontoItens || tc));
if (!cf) Cb.dados.push("Item " + Te + " (" + f(Re.codigo) + "): a composição da administração (formato do edital) não fecha com o custo da planilha, diverge dos totais impressos pelo órgão (sem desconto) ou veio incompleta (" + l(h(Re.custoUnitario)) + ") ou veio incompleta; saiu no formato comum. Conferir.");
else {
cf.pu = Re.precoUnit; cf.pt = Re.precoTotal; cf.qtd = Re.quantidade; cf.unidade = f(Re.unidade);
cf.perc = (Se.composicaoOrgao.percentualAdministracao !== undefined && Se.composicaoOrgao.percentualAdministracao !== null && Se.composicaoOrgao.percentualAdministracao !== "") ? h(Se.composicaoOrgao.percentualAdministracao) : null;
cf.formula = f(Se.composicaoOrgao.formulaPercentual);
}
}
var df = { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 }, ef = 0;
if (bf.length) {
bf.forEach(function (mf) {
var nf = Re.quantidade * mf.ct;
if (mf.composicao && mf.cat === "OUTROS") {
if (mf.razoes) { df.MO += nf * mf.razoes.mo; df.MAT += nf * mf.razoes.mat; df.EQ += nf * mf.razoes.eq; Wb++; return; }
var pf = cc({ origem: mf.fonte || "SINAPI", baseFonte: mf.fonte, codigo: mf.codigo, unidade: mf.unidade }, mf.fonte);
if (pf) { df.MO += nf * pf.mo; df.MAT += nf * pf.mat; df.EQ += nf * pf.eq; Wb++; if (pf.compDif) Xb++; return; }
ef += nf;
}
df[mf.cat] += nf;
});
var ff = df.MO + df.MAT + df.EQ + df.OUTROS;
if (ff > 0) { w.forEach(function (mf) { df[mf] = df[mf] * Re.custoTotal / ff; }); ef = ef * Re.custoTotal / ff; }
} else {
var gf = xb.repartirCusto ? xb.repartirCusto(Se, Re.custoTotal) : null;
if (gf && (h(gf.mo) + h(gf.mat) + h(gf.eq)) > 0) { df.MO += h(gf.mo); df.MAT += h(gf.mat); df.EQ += h(gf.eq); }
else if (Se.modoCusto === "mo") { df.MO += Re.custoTotal; Tb++; }
else if (/ADMINISTRA[ÇC][ÃA]O\s+(LOCAL|DA\s+OBRA|DE\s+OBRA)/i.test(f(Re.descricao)) && (Ze || /^C?X+$/i.test(f(Re.codigo)) || !f(Re.codigo)) && !cc(Se, Ue)) {
df.MO += Re.custoTotal;
Cb.dados.push("Item " + Te + " (" + (Re.codigo || "sem código") + ", administração local) sem composição do órgão: custo contado como mão de obra (equipe da obra). Conferir.");
}
else {
var hf = cc(Se, Ue);
if (hf) { df.MO += Re.custoTotal * hf.mo; df.MAT += Re.custoTotal * hf.mat; df.EQ += Re.custoTotal * hf.eq; Rb++; if (hf.compDif) bc.n++; }
else { df.OUTROS += Re.custoTotal; Cb.dados.push("Item " + Te + " (" + Re.codigo + ") sem composição no pacote: custo no resumo foi para OUTROS."); }
}
}
var jf = {
numero: Te, seq: f(Re.numero), etapaIdx: Re.etapaIdx, codigo: f(Re.codigo),
descricao: Ve ? Kc(Re.codigo, Re.descricao, false) : f(Re.descricao),
descricaoLida: f(Re.descricao),
unidade: f(Re.unidade), fonte: Ye ? "PRÓPRIO" : (Ze ? "PRÓPRIA" : Ue.toUpperCase()),
quantidade: Re.quantidade, cu: Re.custoUnitario, pu: Re.precoUnit, ct: Re.custoTotal, pt: Re.precoTotal,
bdiPct: (Re.bdiPct != null) ? Re.bdiPct : null, dif: !!Re.bdiDiferenciado,
insumos: bf, adm: cf, formatoAdm: !!(Se.composicaoOrgao && Se.composicaoOrgao.formato === "administracao"), cats: df, propria: Ze, propriaOrgao: Ye, doOrgao: !!Se.composicaoOrgao, custoIgualOrgao: Xe, auxOutros: ef, id: Re.itemId, refMax: null,
daBase: $e ? ($e.rotulo + ($e.mes ? " " + $e.mes : "")) : "", daBaseTrunc: !!($e && $e.porTrunc), insumoDireto: !!af
};
try { var kf = yb.refDoItem ? yb.refDoItem(ub, Se) : null; if (kf && kf.comBdi > 0) jf.refMax = kf.comBdi; } catch (mf) {}
Lc.push(jf);
if (!Nc[Re.etapaIdx]) {
Nc[Re.etapaIdx] = { idx: Re.etapaIdx, codigo: f(Re.etapaCodigo), nome: f(Re.etapaNome).replace(/^[^A-Za-z0-9À-ÿ]+/, ""), itens: [], semBdi: 0, comBdi: 0, cat: { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 } };
Mc.push(Nc[Re.etapaIdx]);
}
var lf = Nc[Re.etapaIdx];
lf.itens.push(jf); lf.semBdi += Re.custoTotal; lf.comBdi += Re.precoTotal;
w.forEach(function (mf) { lf.cat[mf] += df[mf]; });
Oc.semBdi += Re.custoTotal; Oc.comBdi += Re.precoTotal;
});
if (Kb.length) Cb.dados.push("Item(ns) acrescentado(s) por você com número igual ao do órgão (" + Kb.slice(0, 8).join(", ") + (Kb.length > 8 ? " e mais" : "") + "): saem com o número A.<nº> para não se confundir com a planilha do órgão.");
if (ec) Cb.dados.push(ec + " item(ns) sem composição no pacote saíram com a composição da base de referência pelo código (a mesma do \"Analítico do item\"); o preço é o da proposta.");
if (ic) Cb.dados.push(ic + " composição(ões) da base reescalada(s) pelo fator do desconto do item (o mesmo dos itens com composição do órgão).");
if (jc) Cb.dados.push(jc + " dessas com a mão de obra pelo coeficiente (custo/hora da tabela mantido), como os itens com composição do órgão.");
if (Fc.length) Cb.dados.push("Código de insumo lido pela metade no PDF do órgão e acertado pela base (mesmo final e mesma descrição): " + Fc.slice(0, 12).join("; ") + (Fc.length > 12 ? "…" : "") + ".");
if (kc) Cb.dados.push(kc + " composição(ões) da base em que não foi possível mexer só na parcela escolhida no \"Fechar em um valor\": nelas todos os insumos levaram o mesmo fator, inclusive a mão de obra. Conferir a hora de mão de obra antes de entregar.");
if (fc.length) Cb.dados.push(fc.length + " item(ns) com composição na base que NÃO fecha com o custo do item (diferença acima de R$ 0,01, mesmo com o fator do desconto): saem sem detalhamento. " + fc.slice(0, 8).join("; ") + (fc.length > 8 ? " e mais " + (fc.length - 8) : "") + ". Conferir.");
if (gc) Cb.dados.push(gc + " item(ns) sem composição no pacote NÃO foram abertos pela base e saem \"Sem detalhamento\". Motivo: " +
Object.keys(lc).map(function (Re) { return Re + " (" + lc[Re] + ")"; }).join("; ") + ". Corrija no orçamento (⚙ Parâmetros: UF e regime) ou envie o certame de novo ao OrçaPRO.");
if (hc.length) Cb.dados.push("Composição da base NÃO usada por unidade diferente da do item: " + hc.slice(0, 6).join("; ") + (hc.length > 6 ? " e mais " + (hc.length - 6) : "") + ".");
if (Rb) Cb.dados.push(Rb + " item(ns) com material, mão de obra e equipamento repartidos pela proporção da base " + Sb + " do mesmo código; o preço é o da proposta.");
if (Xb) Cb.dados.push(Xb + " composição(ões) auxiliar(es) repartida(s) em material, mão de obra e equipamento pela proporção da " + f(bc.base) + "; o projeto usa a " + f(bc.orgao) + ". A proporção pode diferir: conferir.");
if (bc.n) Cb.dados.push(bc.n + " item(ns) sem composição no pacote repartidos pela proporção da SINAPI " + bc.base + "; o órgão usa " + bc.orgao + ". A proporção pode diferir da do órgão: conferir.");
if (Tb) Cb.dados.push(Tb + " item(ns) \"só mão de obra\" sem parcelas: custo inteiro em mão de obra.");
if (Ub.length) {
var Pc = b("Sinapi"), Qc = b("Analitico");
Cb.dados.push(Ub.length + " item(ns) NÃO repartidos pela proporção da base: a UF do orçamento (" + (Zb || "não informada") + ") não é a da base carregada (" +
[Qc && Qc.carregado ? "analítico " + f(Qc.uf) + " " + f(Qc.competencia) : "", Pc && Pc.carregado ? "preços " + f(Pc.uf) + " " + f(Pc.competencia) : ""].filter(Boolean).join("; ") + "). O custo desses itens ficou em OUTROS.");
}
Oc.semBdi = j(Oc.semBdi, 2); Oc.comBdi = j(Oc.comBdi, 2);
function Rc(Re, Se) {
var Te = Re.length, Ue = [], Ve = 0, We;
for (We = 0; We < Te; We++) { Ue.push(Math.round(Math.abs(Re[We]) * 100 + 1e-9) * (Re[We] < 0 ? -1 : 1)); Ve += Ue[We]; }
var Xe = Math.round(Se * 100 + (Se < 0 ? -1e-9 : 1e-9)) - Ve;
if (Xe !== 0 && Math.abs(Xe) <= Te) {
var Ye = Re.map(function (Ze, _e) { return { k: _e, r: Ze * 100 - Ue[_e] }; });
Ye.sort(function (Ze, _e) { return Xe > 0 ? (_e.r - Ze.r) : (Ze.r - _e.r); });
for (We = 0; We < Math.abs(Xe); We++) Ue[Ye[We].k] += Xe > 0 ? 1 : -1;
}
return Ue.map(function (Ze) { return Ze / 100; });
}
var Sc = Rc(Mc.map(function (Re) { return Re.comBdi; }), Oc.comBdi);
var Tc = Rc(Mc.map(function (Re) { return Re.semBdi; }), Oc.semBdi);
Mc.forEach(function (Re, Se) {
var Te = Rc(Re.itens.map(function (Ve) { return Ve.pt; }), Sc[Se]);
var Ue = Rc(Re.itens.map(function (Ve) { return Ve.ct; }), Tc[Se]);
Re.itens.forEach(function (Ve, We) { Ve.pt = Te[We]; Ve.ct = Ue[We]; });
Re.comBdi = Sc[Se]; Re.semBdi = Tc[Se];
});
var Uc = { linhas: [], semComposicao: 0, porProporcao: Rb, fonteProporcao: Sb, compDif: bc, todosOutros: Lc.length > 0, tot: { MAT: 0, MO: 0, EQ: 0, OUTROS: 0, ct: 0, bdi: 0, pt: 0 } };
Lc.forEach(function (Re) {
var Se = j(Re.ct, 2), Te = j(Re.pt, 2), Ue = {}, Ve = "MAT", We = 0;
["MAT", "MO", "EQ", "OUTROS"].forEach(function (Ze) { Ue[Ze] = j(Re.cats[Ze], 2); We += Ue[Ze]; if (Ue[Ze] > Ue[Ve]) Ve = Ze; });
Ue[Ve] = j(Ue[Ve] + (Se - j(We, 2)), 2);
Re.cc = Ue;
var Xe = !Re.insumos.length && Re.cats.OUTROS > 0;
if (Xe) Uc.semComposicao++;
if (!(Ue.OUTROS >= Se - 0.005 && Ue.MAT === 0 && Ue.MO === 0 && Ue.EQ === 0)) Uc.todosOutros = false;
var Ye = { numero: Re.numero, fonte: Re.fonte, etapaIdx: Re.etapaIdx, codigo: Re.codigo, descricao: Re.descricao, MAT: Ue.MAT, MO: Ue.MO, EQ: Ue.EQ, OUTROS: Ue.OUTROS, ct: Se, bdi: j(Te - Se, 2), pt: Te, semComposicao: Xe, doOrgao: !!Re.doOrgao, auxOutros: j(Math.min(Math.max(Re.auxOutros || 0, 0), Ue.OUTROS), 2) };
Uc.linhas.push(Ye);
["MAT", "MO", "EQ", "OUTROS", "ct", "bdi", "pt"].forEach(function (Ze) { Uc.tot[Ze] = j(Uc.tot[Ze] + Ye[Ze], 2); });
});
Oc.cat = { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 };
Mc.forEach(function (Re) {
Re.cat = { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 };
Re.itens.forEach(function (Se) { w.forEach(function (Te) { Re.cat[Te] = j(Re.cat[Te] + Se.cc[Te], 2); }); });
w.forEach(function (Se) { Oc.cat[Se] = j(Oc.cat[Se] + Re.cat[Se], 2); });
});
var Vc = j(Oc.cat.MO + Oc.cat.MAT + Oc.cat.EQ + Oc.cat.OUTROS, 2);
var Wc = j(Oc.semBdi - Vc, 2);
var Xc = Object.keys(Ec);
if (Xc.length) {
var Yc = Xc.filter(function (Re) { return Ec[Re] === "base"; }), Zc = Xc.filter(function (Re) { return Ec[Re] !== "base"; });
var _c = function (Re) { return Re.slice(0, 8).join(", ") + (Re.length > 8 ? " e mais " + (Re.length - 8) : ""); };
if (Yc.length) Cb.dados.push(Yc.length + " insumo(s) que o órgão listou no grupo \"Serviços\" das composições são insumos da base (não composições) e entram pela categoria da base: " + _c(Yc) + ".");
if (Zc.length) Cb.dados.push(Zc.length + " linha(s) do grupo \"Serviços\" com código de insumo da SEINFRA (prefixo I) entram como insumo, não como composição; sem a base carregada, a categoria é a lida. Conferir: " + _c(Zc) + ".");
}
if (Dc.length) Cb.dados.push(Dc.length + " insumo(s) com o nome lido do órgão trocado pelo nome oficial da base pelo código (preço e coeficiente do órgão mantidos): " + Dc.slice(0, 6).join("; ") + (Dc.length > 6 ? " e mais " + (Dc.length - 6) : "") + ".");
if (Cc.length) Cb.dados.push("Descrição lida difere da base e foi mantida como lida: " + Cc.slice(0, 6).join("; ") + (Cc.length > 6 ? " e mais " + (Cc.length - 6) : "") + ".");
var $c = U(vb);
var ad = f(Ab.tipo), bd = f(Ab.processo) || f(Ab.certame);
var cd = f(Ab.numero_edital), dd = ad ? ad.toUpperCase() : "LICITAÇÃO";
var ed;
if (wb.edital) ed = f(wb.edital);
else if (cd) {
var fd = Ab.processo_adm !== undefined ? f(Ab.processo_adm) : (f(Ab.processo) !== cd ? f(Ab.processo) : "");
ed = dd + " Nº " + cd + (fd ? " · Processo nº " + fd : "");
}
else ed = dd + (bd ? " Nº " + bd : "");
var gd = E(ub, Ab, wb);
try { if (xb.migrarValidadeCertame) xb.migrarValidadeCertame(ub); } catch (Re) {}
var hd = (Ab.validadeDiasEdital > 0) ? Math.floor(Ab.validadeDiasEdital) : 0;
var id = parseInt(ub.comercial && ub.comercial.validadeDias, 10);
if (!(id > 0)) id = 0;
var jd = f(wb.validade);
var kd = "", ld = /^(\d{4})-(\d{2})-(\d{2})/.exec(f(Ab.abertura));
if (ld) kd = ld[3] + "/" + ld[2] + "/" + ld[1];
else { ld = /^(\d{2}\/\d{2}\/\d{4})/.exec(f(Ab.abertura)); if (ld) kd = ld[1]; }
var md = {
refCab: cd || ed, abertura: kd,
edital: ed, objeto: gd.texto, cidade: Z(ub, Ab, wb), orgao: f(Ab.orgao && Ab.orgao.nome),
data: z(wb.data), dataCurta: A(wb.data), prazo: "",
validade: hd ? G(hd) : (jd || G(id)),
validadeInicio: F(Ab.validadeInicio),
prazoInicio: f(wb.prazoInicio) || f(Ab.prazoInicio)
};
var nd = (Ab.cartaDoEdital && typeof Ab.cartaDoEdital === "object" && f(Ab.cartaDoEdital.nome)) ? { nome: f(Ab.cartaDoEdital.nome), pagina: Ab.cartaDoEdital.pagina || null } : null;
var od = null;
if (nd) Cb.dados.push("O edital tem modelo próprio de carta (" + nd.nome + "), preenchido no CertamePRO à parte. A proposta completa leva a carta \"Proposta de Preços\" do OrçaPRO.");
var pd = od ? "o orçamento" : "a carta";
var qd = f(wb.prazo) || f(ub.comercial && ub.comercial.prazoExecucao), rd = false, sd = C(qd);
if (Hb) {
md.prazo = B(Hb + " dias");
if (qd && sd !== Hb) {
rd = true;
Cb.dados.push("Prazo de execução: " + pd + " usa " + md.prazo + " (lido do edital), e o prazo do orçamento diz \"" + qd + "\"" + (sd != null ? " (" + sd + " dias)" : " (não consegui converter em dias)") + ". Conferir qual vale.");
}
} else md.prazo = B(qd);
if (!kd) Cb.preencher.push("data de abertura da sessão (cabeçalho de toda página; o pacote do certame não trouxe)");
if (!md.prazo && !od) Cb.preencher.push("prazo de execução (comercial do orçamento)");
if (!md.validade && !od) Cb.preencher.push("validade da proposta (o pacote não trouxe a validade do edital e o orçamento não tem validade em dias)");
if (hd) {
var td = [];
if (id && id !== hd) td.push("o orçamento diz " + id + " dias");
if (jd && C(jd) !== hd) td.push("o texto informado diz \"" + jd + "\"");
if (td.length) Cb.dados.push("Validade da proposta: " + pd + " usa " + md.validade + " (lido do edital), e " + td.join("; ") + ". " + (od ? "Vale o edital" : "A carta segue o edital") + "; conferir.");
}
if (gd.invalido) Cb.preencher.push("objeto da licitação (" + gd.motivo + "; o pacote não trouxe o objeto do edital)");
$c.faltando.forEach(function (Re) { if (od && /^(inscrição municipal|banco|agência|conta corrente)$/i.test(Re)) return; Cb.preencher.push(Re); });
(Array.isArray(Ab.licitantePendencias) ? Ab.licitantePendencias : []).forEach(function (Re) {
if (!Re || typeof Re !== "object") return;
var Se = (f(Re.campo) ? f(Re.campo) + ": " : "") + f(Re.texto);
if (f(Re.link) && /^https?:\/\//i.test(f(Re.link))) Se += " (" + f(Re.link) + ")";
if (Se) Cb.licitante.push(Se);
});
var ud = Ab.licitanteTimbrado;
if ($c.certame && ud && ud.guardou === false) Cb.preencher.push("timbrado: o navegador não conseguiu guardar a imagem (armazenamento cheio). Ela vale só até fechar esta página; importe o pacote de novo antes de gerar o documento.");
if ($c.certame && ud && ud.descartados > 0) Cb.dados.push("Timbrado: para guardar o desta empresa, " + ud.descartados + " timbrado(s) de outra(s) empresa(s) mais antigo(s) foi(ram) removido(s) deste navegador. Importe o pacote da outra empresa de novo se for usá-la.");
if ($c.certame && !$c.semIdentificacao && !$c.timbradoTopo && !$c.timbradoPagina) {
var vd = (ud && ud.topo === true) ? "foi removido deste navegador por falta de espaço; importe o pacote de novo"
: ((ud && ud.recusadas > 0) ? "passou do limite de tamanho e não foi guardado" : "não veio no pacote");
Cb.preencher.push("timbrado (logo) da empresa do certame: " + vd + ". O documento sai sem timbrado.");
}
var wd = zb && zb.valorExtenso ? zb.valorExtenso(Db) : "";
var xd = {};
Fb.forEach(function (Re) {
var Se = Re.item && Re.item.auxiliaresDesconto;
if (!Se || typeof Se !== "object") return;
Object.keys(Se).forEach(function (Te) { if (!xd[Te] && Se[Te] && Array.isArray(Se[Te].insumos) && Se[Te].insumos.length) xd[Te] = Se[Te]; });
});
var yd = [], zd = {};
function Ad(Re, Se, Te, Ue) {
if (typeof wb.composicaoDe !== "function") return null;
var Ve = f(Ue).toUpperCase(), We = f(Re), Xe = d();
var Ye = !!Ve && ((Xe && Xe.ehSinapi ? !!Xe.ehSinapi(Ve) : false) || /^SINAPI(\b|_)/.test(Ve));
if (!Ve) { if (!/^C?\d{5,6}$/i.test(We)) return null; Ye = true; }
if (Ye) We = We.replace(/^C(?=\d{5,6}$)/i, "");
var Ze = Ye ? Ve.match(/(\d{1,2})[-\/.](\d{4})/) : null;
var _e = Ze ? Ze[2] + "-" + ("0" + Ze[1]).slice(-2) : "";
var $e = null;
try { $e = wb.composicaoDe({ codigo: We, baseFonte: Ye ? "SINAPI" : Ve, unidade: f(Te) }); } catch (jf) { $e = null; }
if (!$e || !Array.isArray($e.insumos) || !$e.insumos.length) return null;
if (_e) {
var af = f($e.mes).match(/^(\d{4})-(\d{1,2})|^(\d{1,2})\/(\d{4})/), bf = af ? (af[1] ? af[1] + "-" + ("0" + af[2]).slice(-2) : af[4] + "-" + ("0" + af[3]).slice(-2)) : "";
if (!bf || bf !== _e) return null;
}
var cf = c(), df = function (jf) { return (cf && cf.unidadeChave) ? cf.unidadeChave(jf) : f(jf).toLowerCase(); };
if (f(Te) && f($e.unidade) && df(Te) !== df($e.unidade)) return null;
if (!Ve || We !== f(Re)) {
var ef = q(Se), ff = q($e.descricao);
if (!ef || !ff || !(ff.indexOf(ef) === 0 || s(ef, ff) >= t)) return null;
}
var gf = 0; $e.insumos.forEach(function (jf) { gf += h(jf.coeficiente) * h(jf.custoUnitario); });
var hf = f($e.fonte) || (Ye ? "SINAPI" : Ve);
return { descricao: f($e.descricao) || f(Se), unidade: f($e.unidade) || f(Te), insumos: $e.insumos,
custoUnitario: h($e.custoUnitario) > 0 ? h($e.custoUnitario) : Math.round(gf * 100) / 100,
_fonte: hf, _rotulo: hf + (f($e.mes) ? " " + f($e.mes) : "") + (f($e.uf) ? "/" + f($e.uf).toUpperCase() : "") };
}
function Bd(Re, Se, Te, Ue) {
if (!zd[Re]) {
var Ve = xd[Re] || null;
var We = Ve || (Pb ? Pb.obter(Re) : null);
if (!We) We = Ad(Re, Se, Te, Ue);
zd[Re] = { codigo: Re, descLida: f(Se), unidade: f(Te), reg: We, quantidade: 0, usadoEm: {}, cuUsado: null,
descontada: !!(Ve && Math.abs(h(Ve.custoBase) - h(Ve.custoUnitario)) > 0.00005), custoTabela: Ve ? h(Ve.custoBase) : null };
yd.push(zd[Re]);
}
return zd[Re];
}
function Cd(Re, Se, Te, Ue, Ve) {
(Re || []).forEach(function (We) {
if (!We) return;
var Xe = (We.composicao === true) || String(We.tipo || "").toUpperCase() === "COMPOSICAO";
if (!Xe) return;
var Ye = f(We.codigo);
if (!Ye || Te[Ye]) return;
var Ze = Bd(Ye, We.descricao, We.unidade, f(We.fonte) || f(Ve));
var _e = (We.cu != null) ? h(We.cu) : h(We.custoUnitario);
if (Ze.cuUsado === null && _e > 0) Ze.cuUsado = _e;
var $e = (We.coef != null) ? We.coef : h(We.coeficiente);
Ze.quantidade += Se * $e;
Ze.usadoEm[Ue] = true;
if (Ze.reg) {
Te[Ye] = true;
Cd(Ze.reg.insumos, Se * $e, Te, Ue, Ze.reg._fonte);
delete Te[Ye];
}
});
}
Lc.forEach(function (Re) { Cd(Re.insumos, Re.quantidade, {}, Re.numero); });
yd.forEach(function (Re) {
if (Re.reg) {
Re.descricao = f(Re.reg.descricao);
Re.unidade = f(Re.reg.unidade) || Re.unidade;
Re.insumos = (Re.reg.insumos || []).map(function (Se) {
var Te = h(Se.coeficiente), Ue = h(Se.custoUnitario);
return { codigo: f(Se.codigo), descricao: f(Se.descricao), unidade: f(Se.unidade), fonte: f(Se.fonte) || f(Re.reg._fonte) || (Pb ? f(Pb.tabela) : ""), coef: Te, cu: Ue, ct: Te * Ue, cat: x(Se), composicao: String(Se.tipo || "").toUpperCase() === "COMPOSICAO" };
});
Re.valor = h(Re.reg.custoUnitario);
Re.rotuloBase = f(Re.reg._rotulo);
} else {
Re.descricao = Re.descLida; Re.insumos = null; Re.valor = null;
}
Re.usadoEm = Object.keys(Re.usadoEm);
});
var Dd = {}, Ed = [];
Lc.forEach(function (Re) {
Re.insumos.forEach(function (Se) {
var Te = Se.cat + "|" + Se.codigo;
if (!Dd[Te]) { Dd[Te] = { cat: Se.cat, codigo: Se.codigo, descricao: Se.descricao, unidade: Se.unidade, usos: [], total: 0 }; Ed.push(Dd[Te]); }
var Ue = Dd[Te], Ve = Re.quantidade * Se.coef;
Ue.usos.push({ numero: Re.numero, codigo: Re.codigo, descricao: Re.descricao, unidade: Re.unidade, quantidade: Re.quantidade, coef: Se.coef, total: Ve });
Ue.total += Ve;
});
});
Ed.sort(function (Re, Se) { var Te = q(Re.descricao), Ue = q(Se.descricao); return Te < Ue ? -1 : (Te > Ue ? 1 : 0); });
var Fd = Lc.map(function (Re, Se) { return { I: Re, k: Se }; });
Fd.sort(function (Re, Se) { return (Se.I.pt - Re.I.pt) || (Re.k - Se.k); });
var Gd = 0, Hd = Fd.map(function (Re) {
var Se = Oc.comBdi > 0 ? Re.I.pt / Oc.comBdi * 100 : 0;
Gd += Re.I.pt;
var Te = Oc.comBdi > 0 ? Gd / Oc.comBdi * 100 : 0;
return { numero: Re.I.numero, codigo: Re.I.codigo, descricao: Re.I.descricao, fonte: Re.I.fonte, unidade: Re.I.unidade, quantidade: Re.I.quantidade,
pu: Re.I.pu, pt: Re.I.pt, pct: Se, acum: Te, classe: (Te - Se) < 49.9999 ? "A" : ((Te - Se) < 79.9999 ? "B" : "C") };
});
var Id = null, Jd = Bb && Bb.cronograma, Kd = false, Ld = false;
var Md = !!(Jd && Array.isArray(Jd.etapas) && Jd.etapas.length);
if (!Md && Hb) {
Jd = aa(Mc, Math.max(1, Math.ceil(Hb / 30)));
Kd = true; Md = true;
Cb.dados.push("Cronograma elaborado pelo sistema a partir do prazo de " + Hb + " dias, conferir.");
}
var Nd = function () {
if (Md) {
var Re = 0, Se = [], Te = true;
Jd.etapas.forEach(function (cf) { Object.keys(cf.meses || {}).forEach(function (df) { Re = Math.max(Re, parseInt(df, 10) || 0); }); });
Re = Math.max(Re, parseInt(Jd.meses, 10) || 0);
if (!Kd && Hb && Re * 30 !== Hb) {
Cb.dados.push("Cronograma do órgão: " + Re + " mês(es) (" + (Re * 30) + " dias), e o prazo do edital é de " + Hb + " dias. Conferir.");
}
var Ue = function (cf) { return f(cf).replace(/\s+/g, "").replace(/\.+$/, ""); };
var Ve = {}, We = {}, Xe = {}, Ye = [];
Jd.etapas.forEach(function (cf) { var df = Ue(cf.etapa); if (df) Ve[df] = cf; });
Mc.forEach(function (cf) { var df = Ue(cf.codigo); if (df) We[df] = true; });
var Ze = function (cf) {
if (We[cf]) return false;
return Jd.etapas.some(function (df) { return Ue(df.etapa).indexOf(cf + ".") === 0; });
};
Mc.forEach(function (cf) {
var df = Ue(cf.codigo), ef = null, ff = "";
if (df) {
if (Ve[df]) ef = Ve[df];
else {
var gf = df;
while (gf.indexOf(".") > 0) {
gf = gf.slice(0, gf.lastIndexOf("."));
if (Ve[gf] && !Ze(gf)) { ef = Ve[gf]; ff = gf; break; }
}
}
} else {
Jd.etapas.forEach(function (tf) { if (Number(tf.etapa) === cf.idx + 1) ef = tf; });
}
if (!ef) { Te = false; Cb.dados.push("Cronograma: sem percentuais lidos para a etapa " + cf.codigo + " (" + cf.nome + ")."); return; }
if (ff) { if (!Xe[ff]) { Xe[ff] = []; Ye.push(ff); } Xe[ff].push(df); }
else if (f(ef.descricao) && s(ef.descricao, cf.nome) < 0.5) Cb.dados.push("Cronograma: a linha lida \"" + ef.descricao + "\" não parece ser a etapa " + cf.codigo + " (" + cf.nome + "). Conferir os percentuais.");
var hf = [], jf = 0, kf = -1, lf, mf = 0, nf = h(ef.valor);
for (lf = 1; lf <= Re; lf++) {
var pf = ef.meses && ef.meses[String(lf)];
var qf = pf ? h(pf.pct) : 0;
hf.push({ pct: qf, valor: 0, rs: pf ? h(pf.valor) : 0 }); jf += qf; mf += pf ? h(pf.valor) : 0;
if (qf > 0) kf = lf - 1;
}
if (Math.abs(jf - 100) > 0.1) { Te = false; Cb.dados.push("Cronograma: os percentuais da etapa " + cf.codigo + " somam " + k(jf, 2) + "%, não 100%."); }
var rf = nf > 0 && mf > 0 && Math.abs(mf - nf) <= Math.max(0.05, nf * 0.001);
if (rf) hf.forEach(function (tf) {
if ((tf.pct <= 0 && tf.rs > 0) || Math.abs(tf.rs / nf * 100 - tf.pct) > 0.01) rf = false;
});
var sf = function (tf) {
var uf = 0;
hf.forEach(function (vf, wf) {
if (wf === kf) vf.valor = j(cf.comBdi - uf, 2);
else { vf.valor = j(cf.comBdi * (tf ? vf.rs / nf : vf.pct / 100), 2); uf = j(uf + vf.valor, 2); }
});
};
sf(rf);
if (rf && hf.some(function (tf) { return tf.valor < 0; })) sf(false);
Se.push({ codigo: cf.codigo, nome: cf.nome, valor: cf.comBdi, pct: Oc.comBdi > 0 ? cf.comBdi / Oc.comBdi * 100 : 0, meses: hf });
});
Ye.forEach(function (cf) {
var df = Xe[cf];
Cb.dados.push("Cronograma: " + (df.length > 1 ? "etapas " + df.join(", ") + " usam" : "etapa " + df[0] + " usa") + " os percentuais da " + cf + ".");
});
if (Te && Se.length) {
var _e = [], $e = 0, af;
for (af = 0; af < Re; af++) {
var bf = 0; Se.forEach(function (cf) { bf += cf.meses[af].valor; });
bf = j(bf, 2); $e = j($e + bf, 2);
_e.push({ valor: bf, pct: Oc.comBdi > 0 ? bf / Oc.comBdi * 100 : 0, acumValor: $e, acumPct: Oc.comBdi > 0 ? $e / Oc.comBdi * 100 : 0 });
}
Id = { nMeses: Re, linhas: Se, totais: _e, total: j($e, 2), elaborado: Kd, prazoDias: Hb, criterio: Kd ? _ : "" };
}
} else {
Ld = true;
Cb.dados.push("Cronograma físico-financeiro não informado no pacote e sem o prazo de execução do edital para elaborá-lo: a seção sai como PENDÊNCIA. Falta o prazo de execução.");
}
};
var Od = Cb.dados.length;
Nd();
if (!Id && Md && !Kd && Hb) {
var Pd = Cb.dados.splice(Od).filter(function (Re) { return /^Cronograma/.test(Re); }).length;
Jd = aa(Mc, Math.max(1, Math.ceil(Hb / 30)));
Kd = true;
Cb.dados.push("Cronograma do órgão lido incompleto (" + Pd + " problema(s) na leitura do PDF): cronograma elaborado pelo sistema a partir do prazo de " + Hb + " dias, conferir.");
Nd();
}
var Qd = R(Bb, Gb);
if (!Qd.ok) Cb.dados.push("BDI: " + Qd.motivo + ".");
else {
Qd.avisos.forEach(function (Re) { Cb.dados.push("BDI: " + Re + "."); });
if (Qd.incoerente) Cb.dados.push("BDI: " + Qd.msgIncoerente);
var Rd = Fa(Qd);
if (Rd && Rd.calculado != null && Math.abs(Rd.calculado - Gb) > 0.01) Cb.dados.push("BDI: as parcelas do quadro dão " + k(Rd.calculado, 2) + "% pela fórmula e a proposta usa " + k(Gb, 2) + "%. Conferir.");
}
var Sd = Bb, Td = "", Ud = null;
var Vd = !!(Bb && Bb.encargos && Array.isArray(Bb.encargos.linhas) && Bb.encargos.linhas.length);
var Wd = !!(Bb && Bb.encargos && Bb.encargos.formato === "horista_mensalista");
var Xd = Wd ? [Bb.encargos] : ((Bb && Bb.encargos && Array.isArray(Bb.encargos.por_base)) ? Bb.encargos.por_base : []);
var Yd = Bb && Bb.encargos && Array.isArray(Bb.encargos.por_base) ? f(Bb.encargos.bloqueio) : "";
var Zd = "";
if (!Yd && Xd.some(function (Re) {
if (Re && Re.formato === "horista_mensalista") { Zd = Qa(Re); return !!Zd; }
return !(Re && (Re.formato === "profissoes" ? Sa(Re) : (Array.isArray(Re.linhas) && Re.linhas.length)));
})) Yd = "a tabela de encargos de uma das bases veio incompleta do CertamePRO" + (Zd ? " (SIURB: " + Zd + ")" : "");
if (!Yd && Xd.length) {
var _d = {}; Xd.forEach(function (Re) { _d[Re.desonerado === true ? "d" : (Re.desonerado === false ? "n" : "?")] = true; });
if (Object.keys(_d).length !== 1 || _d["?"]) Yd = "as tabelas de encargos das bases vieram em regimes diferentes (ou sem regime)";
else {
var $d = mb(ub, Nb), ae = !!_d.d;
if (Xd.some(function (Re) { return Re && Re.formato === "horista_mensalista"; }) && $d !== null && $d !== ae) Yd = "as tabelas de encargos das bases vieram no regime " + (ae ? "desonerado" : "não desonerado") + " e o orçamento está no regime " + ($d ? "desonerado" : "não desonerado");
}
}
if (Yd) Xd = [];
if (Xd.length || Yd) Vd = true;
var be = Ab.encargosTotais;
var ce = (Ab.encargosProposta === "sinapi" || Ab.encargosProposta === "empresa") ? Ab.encargosProposta : "orgao";
if (ce === "sinapi") {
var de = nb(ub, Nb);
if (de.tab) {
Sd = { encargos: { linhas: de.tab.linhas }, tabelas: { desonerado: de.regime === true }, regimeConfirmado: true };
Ud = { tipo: "sinapi", uf: f(de.tab.uf), competencia: f(de.tab.competencia), fonte: f(de.tab.fonte), rotulo: f(de.tab.rotulo), regime: f(de.tab.regime) };
Cb.dados.push("Encargos: a empresa escolheu a SINAPI oficial " + Ud.uf + " (" + (de.regime === true ? "desonerado" : "não desonerado") + ", vigência " + N(Ud.competencia) + ") no lugar da tabela do edital.");
} else {
Sd = {};
Td = "A empresa escolheu a SINAPI oficial da UF para os encargos, mas falta " + de.falta.join(" e ") + ". Nenhum valor foi estimado.";
}
} else if (ce === "empresa") {
var ee = pb(wb.encargosEmpresa, ob(Ab, vb));
var fe = mb(ub, Nb), ge = b("EncargosTab");
if (ee && ge && ge.construir) {
var he = ge.construir(ee.valores, { regime: fe === true ? "desonerado" : (fe === false ? "nao_desonerado" : ""), fonte: "Tabela de encargos da empresa" });
Sd = { encargos: { linhas: he.linhas }, tabelas: fe === null ? {} : { desonerado: fe === true }, regimeConfirmado: fe !== null };
Ud = { tipo: "empresa", regime: f(he.regime), atualizado: f(ee.atualizado), competencia: "", uf: "", fonte: he.fonte, rotulo: "" };
Cb.dados.push("Encargos: a empresa escolheu a própria tabela de encargos sociais (cadastrada" + (Ud.atualizado ? " em " + rb(Ud.atualizado) : "") + ") no lugar da tabela do edital.");
} else {
Sd = {};
Td = "A empresa escolheu a tabela própria de encargos sociais, mas a empresa ainda não cadastrou a tabela de encargos. Cadastre em ⚙ Parâmetros > Encargos sociais na proposta. Nenhum valor foi estimado.";
}
}
if (ce === "orgao" && !Vd && be && be.horista > 0) {
var ie = b("EncargosTab"), je = [], ke = null, le = false;
var me = f(be.uf).toUpperCase();
if (me) je.push(me);
else (Array.isArray(Ab.basesExigidas) ? Ab.basesExigidas : []).forEach(function (Re) {
var Se = f(Re && Re.uf).toUpperCase(); if (Se && je.indexOf(Se) < 0) je.push(Se);
});
if (!je.length) { je.push(null); le = true; }
if (ie && ie.achar) je.forEach(function (Re) { if (!ke) ke = ie.achar(Re, f(be.regime), be.horista, be.mensalista); });
if (ke) {
Sd = { encargos: { linhas: ke.linhas }, tabelas: { desonerado: ke.regime === "desonerado" }, regimeConfirmado: true };
Ud = { uf: f(ke.uf), competencia: f(ke.competencia), fonte: f(ke.fonte), rotulo: f(ke.rotulo), regime: f(ke.regime), horista: be.horista, mensalista: be.mensalista, semUf: le };
Cb.dados.push("Encargos: tabela por grupo tirada da base (" + (ke.nomeUf || Ud.uf) + ", " + (Ud.regime === "desonerado" ? "desonerado" : "não desonerado") + ", vigência " + (ie.vigenciaTexto ? ie.vigenciaTexto(Ud.competencia) : Ud.competencia) + "), conferida com os totais publicados pelo órgão" + (le ? "; o órgão não disse a UF e esta é a única tabela da base que fecha com os dois totais" : "") + ". Os totais do órgão não foram alterados.");
var ne = "";
(Array.isArray(Ab.basesExigidas) ? Ab.basesExigidas : []).forEach(function (Re) { if (!ne && /^\d{4}-\d{2}$/.test(f(Re && Re.competencia))) ne = f(Re.competencia); });
if (!ne && /^\d{4}-\d{2}$/.test(f(ub.competenciaSinapi))) ne = f(ub.competenciaSinapi);
if (ne && ne !== Ud.competencia) Cb.dados.push("Encargos: a tabela da base tem vigência " + (ie.vigenciaTexto ? ie.vigenciaTexto(Ud.competencia) : Ud.competencia) + " e a competência do orçamento é " + (ie.vigenciaTexto ? ie.vigenciaTexto(ne) : ne) + ". Os totais conferem com os do órgão; conferir a vigência.");
} else {
var oe = le ? "nenhuma tabela da base, ou mais de uma, fecha com eles sem a UF" : "a base não tem a tabela por grupo que feche com eles" + (me ? " em " + me : "");
Td = "O órgão publicou só os totais (horista " + k(be.horista, 2) + "%, mensalista " + k(be.mensalista, 2) + "%, fonte " + (f(be.fonte) || "não informada") + ") e " + (le ? oe : oe) + ". Nenhum valor foi estimado.";
}
}
if (ce === "orgao" && !Vd && !Ud && !(be && (h(be.horista) > 0 || h(be.mensalista) > 0))) {
var pe = pb(wb.encargosEmpresa, ob(Ab, vb)), qe = b("EncargosTab");
var re = "";
var se = " Para usar outra: ⚙ Parâmetros > Encargos sociais na proposta.";
var te = mb(ub, Nb);
var ue = [], ve = lb(ub).uf;
var we = /(?:^|[^A-Z])([A-Z]{2})\s*$/.exec(g(f(ub && ub.obra && ub.obra.local)).toUpperCase());
if (we && kb.indexOf(we[1]) >= 0 && ve && we[1] !== ve) ue.push("a obra é em " + we[1]);
(Array.isArray(Ab.basesExigidas) ? Ab.basesExigidas : []).forEach(function (Re) {
var Se = f(Re && Re.uf).toUpperCase(); if (Se && ve && Se !== ve && ue.indexOf("o edital exige base de " + Se) < 0) ue.push("o edital exige base de " + Se);
});
if (pe && qe && qe.construir && te !== null) {
var xe = qe.construir(pe.valores, { regime: te === true ? "desonerado" : (te === false ? "nao_desonerado" : ""), fonte: "Tabela de encargos da empresa" });
Sd = { encargos: { linhas: xe.linhas }, tabelas: te === null ? {} : { desonerado: te === true }, regimeConfirmado: te !== null };
Ud = { tipo: "empresa", padrao: true, regime: f(xe.regime), atualizado: f(pe.atualizado), competencia: "", uf: "", fonte: xe.fonte, rotulo: "" };
Td = "";
Cb.dados.push("Encargos: o edital não trouxe a tabela de encargos; saiu a tabela da empresa (cadastrada" + (Ud.atualizado ? " em " + rb(Ud.atualizado) : "") + ")." + re +
(ue.length ? " Atenção: a UF do orçamento (" + ve + ") não confere (" + ue.join("; ") + "); a tabela da empresa não depende dela, mas confira a UF." : "") + se);
} else if (ue.length) {
Td = "O edital não trouxe a tabela de encargos e a UF do orçamento (" + ve + ") não confere: " + ue.join("; ") + ". A SINAPI oficial é por estado: corrija a UF" +
(pe ? "; a tabela da empresa está cadastrada, mas falta informar o regime do orçamento (desonerado ou não) para usá-la" : ", ou cadastre a tabela da empresa") +
" / escolha a tabela em ⚙ Parâmetros > Encargos sociais na proposta. Nenhum valor foi estimado.";
} else {
var ye = nb(ub, Nb);
if (ye.tab) {
Sd = { encargos: { linhas: ye.tab.linhas }, tabelas: { desonerado: ye.regime === true }, regimeConfirmado: true };
Ud = { tipo: "sinapi", padrao: true, uf: f(ye.tab.uf), competencia: f(ye.tab.competencia), fonte: f(ye.tab.fonte), rotulo: f(ye.tab.rotulo), regime: f(ye.tab.regime) };
Td = "";
Cb.dados.push("Encargos: o edital não trouxe a tabela de encargos; saiu a SINAPI oficial " + Ud.uf + " (" + (ye.regime === true ? "desonerado" : "não desonerado") + ", vigência " + N(Ud.competencia) + "), a que o sistema usa." + re +
(f(Nb.seinfra) ? " Atenção: a planilha cita a SEINFRA, que tem tabela de encargos própria; confira se a SINAPI vale para esta proposta." : "") + se);
} else if (!Td) {
Td = "O edital não trouxe a tabela de encargos e, para usar a SINAPI oficial, falta " + ye.falta.join(" e ") + ". Nenhum valor foi estimado.";
}
}
}
if (ce === "orgao" && !Vd && !Ud && !Td && be && !(h(be.horista) > 0) && h(be.mensalista) > 0) {
Td = "O órgão publicou só o total mensalista (" + k(be.mensalista, 2) + "%" + (f(be.fonte) ? ", fonte " + f(be.fonte) : "") +
"), sem o horista e sem a tabela por grupo: não dá para conferir qual tabela ele usou. Escolha em ⚙ Parâmetros > Encargos sociais na proposta (tabela da empresa ou SINAPI oficial da UF). Nenhum valor foi estimado.";
}
var ze;
if (ce === "orgao" && Yd) {
ze = { ok: false, motivo: Yd };
Td = Yd.charAt(0).toUpperCase() + Yd.slice(1) + ". Nenhuma tabela foi posta no lugar. Escolha em ⚙ Parâmetros > Encargos sociais na proposta (tabela da empresa ou SINAPI oficial da UF), ou anexe a tabela de encargos do órgão. Nenhum valor foi estimado.";
} else if (ce === "orgao" && Xd.length) {
var Ae = Xd.map(function (Re) {
var Se = Re.formato === "horista_mensalista"
? { ok: true, regimeSabido: true, desonerado: Re.desonerado === true, siurb: true, listas: [Re.horista, Re.mensalista], total: { horista: Re.horista.geral, mensalista: Re.mensalista.geral }, grupos: [], avisos: [] }
: Re.formato === "profissoes"
? { ok: true, regimeSabido: true, desonerado: Re.desonerado === true, sicro: true, profissoes: Re.profissoes, legenda: Re.legenda || {}, grupos: [], avisos: [] }
: O({ encargos: Re, tabelas: { desonerado: Re.desonerado === true } });
Se.rotuloBase = f(Re.rotulo) || (Re.formato === "profissoes" ? "SICRO " + f(Re.uf) + " " + f(Re.vigencia) + (Re.desonerado === true ? " (com desoneração)" : " (sem desoneração)")
: (Re.formato === "horista_mensalista" ? [(f(Re.base) ? f(Re.base) + (f(Re.uf) ? "-" + f(Re.uf) : "") : f(Re.uf)), f(Re.vigencia)].filter(Boolean).join(" ") + (Re.desonerado === true ? " (desonerada)" : " (onerada)") : f(Re.base)));
Se.fonteBase = f(Re.fonte);
return Se;
});
var Be = Ae.filter(function (Re) { return !Re.ok || !Re.regimeSabido; })[0];
if (Be) {
ze = { ok: false, motivo: "a tabela de encargos da base " + Be.rotuloBase + " não fechou (" + (Be.ok ? "regime não confirmado" : Be.motivo) + ")" };
ze.pendTexto = ze.motivo + ". Nenhum valor foi estimado.";
} else {
var Ce = Ae.filter(function (Re) { return !Re.sicro; })[0] || Ae[0];
ze = {}; Object.keys(Ce).forEach(function (Re) { ze[Re] = Ce[Re]; });
ze.porBase = Ae; ze.avisos = [];
Ae.forEach(function (Re) { Re.avisos.forEach(function (Se) { ze.avisos.push(Re.rotuloBase + ": " + Se); }); });
Ud = { tipo: "por_base", fonte: f(Bb.encargos.fonte) };
Cb.dados.push(Ae.length > 1
? "Encargos: a planilha usa " + Ae.length + " bases; saiu uma tabela oficial por base (" + Ae.map(function (Re) { return Re.rotuloBase; }).join(", ") + "), enviada pelo CertamePRO."
: "Encargos: saiu a tabela oficial " + Ae[0].rotuloBase + ", enviada pelo CertamePRO.");
}
} else ze = O(Sd);
if (ze.ok && ze.total && be && be.horista > 0 && be.mensalista > 0) {
ze.totaisOrgao = { horista: be.horista, mensalista: be.mensalista, fonte: f(be.fonte) };
if ((!Ud || (Ud.tipo === "por_base" && ze.porBase && ze.porBase.length === 1)) && (Math.abs(ze.total.horista - be.horista) > 0.015 || Math.abs(ze.total.mensalista - be.mensalista) > 0.015)) {
ze.totaisOrgao.diverge = true;
Cb.dados.push("Encargos: os totais publicados pelo órgão (horista " + k(be.horista, 2) + "%, mensalista " + k(be.mensalista, 2) + "%) diferem da tabela usada (" + k(ze.total.horista, 2) + "% / " + k(ze.total.mensalista, 2) + "%). Conferir.");
}
}
if (!ze.ok) { if (Td) { ze.pendTexto = Td; Cb.dados.push("Encargos sociais: " + Td); } else { if (ze.motivo !== "encargos não informados") ze.pendTexto = ze.motivo.charAt(0).toUpperCase() + ze.motivo.slice(1) + ". Nenhum valor foi estimado."; Cb.dados.push("Encargos sociais: " + ze.motivo + "."); } }
else {
ze.avisos.forEach(function (Re) { Cb.dados.push("Encargos: " + Re + "."); }); if (Ud) ze.origem = Ud;
if (ce === "orgao" && !ze.porBase) {
var De = 0;
ze.grupos.forEach(function (Re) { Re.linhas.forEach(function (Se) { if (Se.horistaNL) De++; if (Se.mensalistaNL) De++; }); });
if (De) Cb.dados.push("Encargos: a tabela do edital tem " + De + " valor(es) não lido(s). A tabela de encargos da proposta é da empresa: escolha em ⚙ Parâmetros > Encargos sociais na proposta (SINAPI oficial da UF ou tabela da empresa).");
}
}
var Ee = Bb && Bb.conferencia && Array.isArray(Bb.conferencia.pendencias) ? Bb.conferencia.pendencias : [];
Ee.forEach(function (Re) {
if (typeof Re === "string") { Cb.conferencia.push(Re); return; }
if (Re && Re.o_que) {
var Se = f(Re.onde || ""), Te = (Se ? Se.charAt(0).toUpperCase() + Se.slice(1) : "Leitura") + (Re.item ? ", item " + f(Re.item) : "") + (Re.pagina ? " (p. " + f(Re.pagina) + ")" : "");
Cb.conferencia.push(Te + ": " + f(Re.o_que));
return;
}
Cb.conferencia.push((Re && (Re.texto || Re.mensagem || Re.descricao)) ? f(Re.texto || Re.mensagem || Re.descricao) : JSON.stringify(Re));
});
var Fe = yd.filter(function (Re) { return !Re.reg; });
if (Fe.length && Qb) Cb.dados.push(Fe.length + " composição(ões) auxiliar(es) sem detalhamento na base: " + Fe.map(function (Re) { return Re.codigo; }).join(", ") + ".");
var Ge = yd.filter(function (Re) { return Re.rotuloBase && Re.cuUsado > 0 && !Re.descontada && Math.abs(h(Re.valor) - Re.cuUsado) > 0.011; });
if (Ge.length) Cb.conferencia.push(Ge.length + " composição(ões) auxiliar(es) aberta(s) pelo analítico com valor diferente do usado nas composições dos serviços (conferir competência, UF e desconto): " +
Ge.slice(0, 12).map(function (Re) { return Re.codigo + " (" + Re.rotuloBase + ": " + l(Re.valor) + " x usado " + l(Re.cuUsado) + ")"; }).join("; ") + (Ge.length > 12 ? "; e mais " + (Ge.length - 12) : "") + ".");
var He = Ab.descontoLinear;
if (He && He.incidencia) {
var Ie = He.incidencia === "MAT" ? "no material" : (He.incidencia === "MO" ? "na mão de obra" : "no equipamento");
if (He.baseRecusada) Cb.dados.push("Desconto só " + Ie + ": a base carregada era a " + He.baseRecusada + ", diferente da tabela do projeto, e as composições auxiliares NÃO receberam o desconto.");
if (He.auxSemComposicao && He.auxSemComposicao.length) Cb.dados.push("Desconto só " + Ie + ": " + He.auxSemComposicao.length + " composição(ões) auxiliar(es) sem composição conhecida ficaram sem desconto: " + He.auxSemComposicao.join(", ") + ".");
if (He.auxDivergentes && He.auxDivergentes.length) Cb.dados.push("Desconto só " + Ie + ": a composição da base não explica o preço usado no item para " + He.auxDivergentes.join(", ") + " (outra tabela?); essa(s) auxiliar(es) ficaram sem desconto.");
if (He.auxCiclo && He.auxCiclo.length) Cb.dados.push("Desconto só " + Ie + ": a base traz " + He.auxCiclo.join(", ") + " dentro de si mesma; a repetição interna ficou sem desconto. Conferir a composição.");
}
var Je = (Array.isArray(Ab.basesExigidas) ? Ab.basesExigidas : []).map(function (Re) {
var Se = f(Re && Re.fonte); if (!Se) return "";
return Se + (f(Re.uf) ? " " + f(Re.uf) : "") + (f(Re.competencia) ? " " + f(Re.competencia) : "") + (f(Re.regime) ? " (" + f(Re.regime) + ")" : "");
}).filter(Boolean).join(", ");
if (Je) {
var Ke = q(Je), Le = {};
Lc.forEach(function (Re) {
var Se = f(Re.fonte).toUpperCase();
if (!/^(SINAPI|SEINFRA|SICRO|SETOP|ORSE|SBC|CPOS|CDHU|FDE|EMOP|SUDECAP|SCO|AGETOP|GOINFRA|CAERN|SIURB|EMBASA|COMPESA|SEDOP|DEINFRA|DER|DNIT)/.test(Se) || Ke.indexOf(q(Se.split(/[\s\/]/)[0])) >= 0) return;
Le[/SEINFRA/.test(Se) && f(Nb.seinfra) ? "SEINFRA CE " + f(Nb.seinfra) + (Nb.desonerado === true ? " (desonerado)" : (Nb.desonerado === false ? " (onerado)" : "")) : Se] = true;
});
Je = Object.keys(Le).concat([Je]).join(", ");
}
if (!Je) { var Me = {}; Lc.forEach(function (Re) { if (f(Re.fonte)) Me[f(Re.fonte)] = true; }); Je = Object.keys(Me).join(", "); }
var Ne = Ka(ub, Eb, Lc, Cb);
var Oe = {
bdiDif: Ne,
valor: Db, valorExtenso: wd, cab: md, emp: $c, bdiPct: Gb, tabelaRef: Ob,
base: Pb ? { tabela: Pb.tabela, mes: Pb.mes, uf: Pb.uf, desonerado: Pb.desonerado, fonte: Pb.fonte } : null,
etapas: Mc, itens: Lc, tot: Oc, somaCats: Vc, difCats: Wc, custoItens: Uc,
baseExigida: Qb,
consumoNoAnalitico: !!(Bb && Bb.composicoes_orgao && Lc.length && Lc.every(function (Re) { return Re.doOrgao; })),
aux: yd, quant: Ed, curva: Hd, crono: Id, bdi: Qd, enc: ze, prazoDias: Hb, cronoSemPrazo: Ld, valorMaximo: ca(Ab.valorEstimado),
objetoInfo: gd, validadeDias: hd || id || 0, validadeEdital: !!hd,
pend: Cb, descTrocadas: Bc, prazoTexto: qd, prazoDiverge: rd, prazoDiasTexto: sd,
desconto: Ab.descontoLinear || Ab.descontoItens || null, cartaDoEdital: od, secoesOff: T(wb.secoes),
fontesTxt: Je, dataBase: f(Ab.dataBase)
};
var Pe = [];
Lc.forEach(function (Re) {
if (!(Re.pu > 0)) Pe.push("item " + Re.numero + " com preço " + l(Re.pu));
if (Re.insumos.length) {
var Se = 0; Re.insumos.forEach(function (Ue) { Se += Ue.ct; });
var Te = (Re.doOrgao || Re.daBaseTrunc) && Se >= Re.cu && (Se - Re.cu) <= 0.01 * Re.insumos.length + 1e-9;
if (!Te && Math.abs(Se - Re.cu) > Math.max(0.02, Re.cu * 0.01)) Pe.push("item " + Re.numero + " (" + Re.codigo + "): a composição soma " + l(Se) + " e o custo na planilha é " + l(Re.cu));
}
});
if (Pe.length) return { ok: false, erro: "O pacote não pode sair assim: " + Pe.slice(0, 5).join("; ") + (Pe.length > 5 ? " e mais " + (Pe.length - 5) : "") + ". Use o desconto por item ou desfaça a alteração manual do preço.", divergencias: Pe };
var Qe = ea(Oe);
if (Qe.length) return { ok: false, erro: "A proposta teria valores diferentes: " + Qe.join("; ") + ". Corrija o orçamento antes de gerar o pacote.", divergencias: Qe, dados: Oe };
return { ok: true, dados: Oe, pendencias: Cb };
}
function ca(ub) { var vb = h(ub); return vb > 0 ? vb : 0; }
function da(ub, vb) {
var wb = [], xb = ub.tot;
function yb($b, ac, bc) { wb.push({ item: $b, estado: ac, ok: ac === "ok", detalhe: bc }); }
function zb($b, ac) { return $b.slice(0, ac || 10).join("; ") + ($b.length > (ac || 10) ? " e mais " + ($b.length - (ac || 10)) : ""); }
var Ab = [];
ub.itens.forEach(function ($b) {
var ac = [];
if (!f($b.descricao)) ac.push("descrição");
if (!f($b.unidade)) ac.push("unidade");
if (!($b.quantidade > 0)) ac.push("quantidade");
if (!($b.pu > 0)) ac.push("preço unitário");
if (!($b.pt > 0)) ac.push("total");
if (ac.length) Ab.push("item " + $b.numero + " sem " + ac.join(", "));
});
yb("Planilha com descrição, unidade, quantidade, preço unitário e total", Ab.length ? "reprovado" : "ok",
Ab.length ? zb(Ab) : ub.itens.length + " itens completos.");
var Bb = ub.custoItens, Cb = Bb ? Bb.tot : null;
if (ub.secoesOff && ub.secoesOff.custosItem === false) {
yb("Custos de material, mão de obra e equipamento (item 7.20)", "nao_conferido", "A seção \"Custos por item\" está desligada nesta proposta. O item 7.20 do edital pede o custo de material, mão de obra e equipamento por item: confira se o seu edital exige e ligue a seção se for o caso.");
}
if (!Bb) yb("Custos de material, mão de obra e equipamento", "reprovado", "Seção de custos por item ausente.");
else {
var Db = Math.abs(j(Cb.MAT + Cb.MO + Cb.EQ + Cb.OUTROS, 2) - j(xb.semBdi, 2)) < 0.005 && Math.abs(Cb.pt - j(ub.valor, 2)) < 0.005;
var Eb = Bb.linhas.filter(function ($b) { return $b.OUTROS > 0.005; });
var Fb = xb.semBdi > 0 ? Cb.OUTROS / xb.semBdi * 100 : 0;
var Gb = Bb.linhas.filter(function ($b) { return $b.semComposicao; });
var Hb = 0, Ib = 0, Jb = 0, Kb = 0;
Eb.forEach(function ($b) {
if ($b.semComposicao || !$b.doOrgao) return;
var ac = Math.min($b.auxOutros || 0, $b.OUTROS), bc = j($b.OUTROS - ac, 2);
if (ac > 0.005) { Hb += ac; Jb++; }
if (bc > 0.005) { Ib += bc; Kb++; }
});
var Lb = Bb.linhas.length > 0 && Eb.every(function ($b) { return $b.doOrgao; });
var Mb = j(Hb + Ib, 2), Nb = xb.semBdi > 0 ? Mb / xb.semBdi * 100 : 0;
var Ob = Bb.linhas.filter(function ($b) { return !$b.doOrgao && $b.OUTROS > 0.005 && !$b.semComposicao; });
var Pb = (!Db || Bb.todosOutros) ? "reprovado"
: ((Gb.length || (Bb.compDif && Bb.compDif.n)) ? "nao_conferido"
: (!Eb.length ? "ok" : ((Lb && Nb <= 2 + 1e-9) ? "ok" : "nao_conferido")));
yb("Custos de material, mão de obra e equipamento", Pb,
"Seção \"Custos por item\": material " + l(Cb.MAT) + "; mão de obra " + l(Cb.MO) + "; equipamento " + l(Cb.EQ) + "; outros " + l(Cb.OUTROS) +
(Bb.porProporcao ? ". " + Bb.porProporcao + " de " + Bb.linhas.length + " item(ns) sem composição no pacote repartidos pela proporção da base " + Bb.fonteProporcao + " do mesmo código" : "") +
(Bb.compDif && Bb.compDif.n ? ". " + Bb.compDif.n + " deles pela SINAPI " + Bb.compDif.base + ", e o órgão usa " + Bb.compDif.orgao + ": a proporção pode diferir, conferir" : "") +
(Bb.semComposicao ? ". " + Bb.semComposicao + " de " + Bb.linhas.length + " item(ns) sem composição no pacote (custo inteiro em \"outros\")" : "") +
(Bb.todosOutros ? ". Todos os itens caíram em \"outros\": não há custo por categoria" : "") +
(Pb !== "reprovado" && (Jb || Kb) ? ". Nos itens COM composição, o que ficou em \"outros\" (" + l(j(Hb + Ib, 2)) + "): " +
(Kb ? l(j(Ib, 2)) + " de serviço contratado (" + Kb + " item(ns), a composição do órgão traz o serviço como um valor só)" : "") +
(Kb && Jb ? " e " : "") +
(Jb ? l(j(Hb, 2)) + " de composição auxiliar sem repartição (" + Jb + " item(ns); sem o analítico da MESMA UF carregado. Competência diferente é apontada, e o regime (onerado ou não) não é conferido)" : "") +
(Kb || Jb ? "; " + n(Nb) + " do custo direto, e o verde vale até 2%" : "") : "") +
(Ob.length ? ". " + Ob.length + " item(ns) com composição própria (sem composição do órgão) têm custo em \"outros\": nada garante que seja serviço publicado como valor único" : "") +
(!Lb && Bb.linhas.length ? ". Nem todos os itens vêm da composição do órgão" : "") +
(Pb === "nao_conferido" ? ". " + Eb.length + " de " + Bb.linhas.length + " item(ns) ficaram com custo em \"outros\" (" + n(Fb) + " do custo direto): conferir a composição desses itens. Itens em outros (número, código, fonte, valor): " + zb(Eb.map(function ($b) { return $b.numero + ", " + ($b.codigo || "sem código") + ", " + ($b.fonte || "sem fonte") + ", " + l($b.OUTROS); }), 30) : "") +
(!Db ? ". As colunas não fecham com o custo direto e o preço da proposta" : "") + ".");
}
var Qb = j(xb.comBdi - xb.semBdi, 2);
yb("Custos diretos, indiretos e BDI", (xb.semBdi > 0 && xb.comBdi >= xb.semBdi) ? "ok" : "reprovado",
"Direto " + l(xb.semBdi) + "; indiretos (BDI) " + l(Qb) + "; BDI do orçamento " + n(ub.bdiPct) + ".");
yb("Soma dos itens igual ao preço global da proposta", Math.abs(j(xb.comBdi, 2) - j(ub.valor, 2)) < 0.005 ? "ok" : "reprovado",
"Itens " + l(xb.comBdi) + "; proposta " + l(ub.valor) + ".");
var Rb = [], Sb = 0;
ub.itens.forEach(function ($b) { if ($b.refMax > 0) { Sb++; if ($b.pu > $b.refMax + 0.005) Rb.push("item " + $b.numero + " (" + l($b.pu) + " > " + l($b.refMax) + ")"); } });
if (!Sb) yb("Nenhum item acima do preço unitário máximo do órgão", "nao_conferido", "Nenhum item tem preço unitário de referência do órgão: não há com o que comparar.");
else yb("Nenhum item acima do preço unitário máximo do órgão", Rb.length ? "reprovado" : "ok",
Rb.length ? Rb.length + " item(ns) acima: " + zb(Rb, 10) : Sb + " de " + ub.itens.length + " itens conferidos contra o máximo do órgão; nenhum acima (os " + (ub.itens.length - Sb) + " sem referência não entram).");
var Tb = vb && vb.valorEstimado > 0 ? vb.valorEstimado : (ub.valorMaximo || 0);
if (Tb > 0) yb("Total não acima do máximo global", ub.valor <= Tb + 0.005 ? "ok" : "reprovado", "Proposta " + l(ub.valor) + "; máximo " + l(Tb) + ".");
else yb("Total não acima do máximo global", "nao_conferido", "O pacote não informa máximo global: não há com o que comparar.");
if (!(ub.bdi && ub.bdi.ok)) yb("Composição do BDI", "reprovado", "Composição do BDI não informada.");
else if (ub.bdi.incoerente) yb("Composição do BDI", "reprovado", ub.bdi.msgIncoerente);
else if (ub.bdi.calculado == null) yb("Composição do BDI", "nao_conferido", "Composição presente (" + ub.bdi.grupos.length + " grupos), mas não consegui recalcular o BDI a partir das linhas para comparar com " + n(ub.bdiPct) + ".");
else yb("Composição do BDI", "ok", "Composição presente (" + ub.bdi.grupos.length + " grupos); dá " + n(ub.bdi.calculado) + (ub.bdi.impresso != null && Math.abs(ub.bdi.impresso - ub.bdi.calculado) > 0.005 ? " (o órgão imprime " + n(ub.bdi.impresso) + ")" : "") + ", a proposta usa " + n(ub.bdiPct) + ".");
var Ub = ub.enc;
if (!(Ub && Ub.ok)) yb("Composição dos encargos sociais", "reprovado", Ub && Ub.pendTexto ? Ub.pendTexto : "Encargos não informados.");
else if (Ub.porBase && Ub.porBase.length) {
var Vb = 0;
if (Ub.totaisOrgao && Ub.totaisOrgao.diverge) { yb("Composição dos encargos sociais", "reprovado", "Os totais publicados pelo órgão diferem da tabela usada."); }
else { Ub.porBase.forEach(function ($b) { ($b.grupos || []).forEach(function (ac) { ac.linhas.forEach(function (bc) { if (bc.mensalistaNL || bc.horistaNL) Vb++; }); }); });
if (Vb) yb("Composição dos encargos sociais", "nao_conferido", "Tabelas por base presentes; " + Vb + " linha(s) com valor não lido (saem como PENDÊNCIA).");
else yb("Composição dos encargos sociais", "ok", "Uma tabela oficial por base (" + Ub.porBase.map(function ($b) { return $b.rotuloBase; }).join(", ") + "), regime " + (Ub.desonerado ? "desonerado" : "não desonerado") + " confirmado.");
}
}
else {
var Wb = 0; Ub.grupos.forEach(function ($b) { $b.linhas.forEach(function (ac) { if (ac.mensalistaNL || ac.horistaNL) Wb++; }); });
if (Ub.totaisOrgao && Ub.totaisOrgao.diverge) yb("Composição dos encargos sociais", "reprovado", "Os totais publicados pelo órgão diferem da tabela usada.");
else if (!Ub.regimeSabido) yb("Composição dos encargos sociais", "nao_conferido", "Tabela por grupo presente, mas o regime (desonerado ou não) não foi confirmado: conferir qual tabela vale.");
else if (Wb) yb("Composição dos encargos sociais", "nao_conferido", "Tabela por grupo presente; " + Wb + " linha(s) com valor não lido (saem como PENDÊNCIA).");
else yb("Composição dos encargos sociais", "ok", "Tabela por grupo presente, regime " + (Ub.desonerado ? "desonerado" : "não desonerado") + " confirmado.");
}
var Xb = ub.objetoInfo;
if (Xb) {
if (Xb.invalido) yb("Objeto", "reprovado", "O objeto ficou [PREENCHER: objeto]" + (ub.cartaDoEdital ? " no cabeçalho dos documentos" : " na carta") + ": " + Xb.motivo + ". O pacote não trouxe o objeto do edital.");
else if (Xb.origem === "edital" || Xb.origem === "opcoes") yb("Objeto", "ok", "Objeto " + (Xb.origem === "edital" ? "lido do edital" : "informado") + ": " + Xb.texto.slice(0, 160) + (Xb.texto.length > 160 ? "…" : ""));
else yb("Objeto", "nao_conferido", "O pacote não trouxe o objeto do edital; " + (ub.cartaDoEdital ? "o cabeçalho dos documentos usa o nome " : "a carta usa o nome ") + (Xb.origem === "obra" ? "da obra" : "") + " do orçamento (" + Xb.texto.slice(0, 120) + "). " + (Xb.comparou ? "Não é o nome do órgão, mas confira com o edital." : "Sem o nome do órgão para comparar: confira com o edital."));
}
if (ub.validadeEdital) yb("Validade", "ok", (ub.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + ub.cab.validade + ", a validade exigida no edital" + (ub.cab.validadeInicio ? " (" + ub.cab.validadeInicio + ")" : "") + ".");
else yb("Validade", "nao_conferido", "Validade do edital não conferida: o pacote não trouxe a validade exigida no edital; confira. " + (ub.cab && ub.cab.validade ? (ub.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + ub.cab.validade + " (do orçamento)." : (ub.cartaDoEdital ? "A validade não está no orçamento." : "A carta sai com [PREENCHER: validade da proposta].")));
if (!ub.prazoDias) yb("Prazo de execução da carta", "nao_conferido", "O edital não trouxe o prazo em dias; " + (ub.cartaDoEdital ? "vale o texto do orçamento (" : "a carta usa o texto do orçamento (") + (ub.cab && ub.cab.prazo ? ub.cab.prazo : "sem prazo") + ").");
else if (ub.prazoDiverge) yb("Prazo de execução da carta", "reprovado", (ub.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + ub.cab.prazo + " (edital), e o orçamento diz \"" + ub.prazoTexto + "\"" + (ub.prazoDiasTexto != null ? " (" + ub.prazoDiasTexto + " dias)" : " (não convertido em dias)") + ".");
else yb("Prazo de execução da carta", "ok", (ub.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + ub.cab.prazo + ", o prazo lido do edital" + (ub.prazoTexto ? " (o texto do orçamento concorda)" : "") + ".");
var Yb = ub.crono;
if (!Yb) yb("Cronograma compatível com o prazo", "reprovado", ub.cronoSemPrazo ? "Sem cronograma e sem o prazo de execução." : "Cronograma ausente ou incompleto.");
else {
var Zb = ub.prazoDias ? Math.ceil(ub.prazoDias / 30) : 0;
var _b = Math.abs(Yb.total - ub.valor) < 0.005 && (!Zb || Yb.nMeses === Zb);
yb("Cronograma compatível com o prazo", !_b ? "reprovado" : (Zb ? "ok" : "nao_conferido"), Yb.nMeses + " mês(es)" + (ub.prazoDias ? " para o prazo de " + ub.prazoDias + " dias" : " (prazo do edital não informado: não deu para conferir o número de meses)") +
"; total " + l(Yb.total) + (Yb.elaborado ? "; elaborado pelo sistema, conferir." : "."));
}
return wb;
}
function ea(ub) {
var vb = [], wb = ub.valor;
function xb(Cb, Db) { if (Math.abs(j(Db, 2) - wb) > 0.005) vb.push(Cb + " " + l(Db) + " ≠ total da proposta " + l(wb)); }
xb("soma dos itens da planilha", ub.tot.comBdi);
var yb = 0; ub.etapas.forEach(function (Cb) { yb += Cb.comBdi; }); xb("soma das etapas", yb);
var zb = 0; ub.curva.forEach(function (Cb) { zb += Cb.pt; }); xb("curva ABC", zb);
if (ub.crono) xb("cronograma", ub.crono.total);
if (ub.custoItens) {
xb("preço total na seção de custos por item", ub.custoItens.tot.pt);
if (Math.abs(ub.custoItens.tot.ct - j(ub.tot.semBdi, 2)) > 0.005) vb.push("custo direto na seção de custos por item " + l(ub.custoItens.tot.ct) + " ≠ custo direto da planilha " + l(ub.tot.semBdi));
var Ab = j(ub.custoItens.tot.MAT + ub.custoItens.tot.MO + ub.custoItens.tot.EQ + ub.custoItens.tot.OUTROS, 2);
if (Math.abs(Ab - ub.custoItens.tot.ct) > 0.005) vb.push("material + mão de obra + equipamento + outros " + l(Ab) + " ≠ custo direto " + l(ub.custoItens.tot.ct));
var Bb = { MO: "mão de obra", MAT: "material", EQ: "equipamento", OUTROS: "outros" };
w.forEach(function (Cb) {
var Db = 0; ub.etapas.forEach(function (Eb) { Db += Eb.cat[Cb]; });
if (Math.abs(j(Db, 2) - ub.custoItens.tot[Cb]) > 0.005) vb.push("Resumo por etapa (" + Bb[Cb] + ") " + l(Db) + " ≠ custos por item (" + Bb[Cb] + ") " + l(ub.custoItens.tot[Cb]));
if (Math.abs(ub.tot.cat[Cb] - ub.custoItens.tot[Cb]) > 0.005) vb.push("total do Resumo (" + Bb[Cb] + ") " + l(ub.tot.cat[Cb]) + " ≠ custos por item (" + Bb[Cb] + ") " + l(ub.custoItens.tot[Cb]));
});
}
return vb;
}
function fa(ub, vb, wb) {
var xb = ba(ub, vb, wb);
if (!xb.ok) return { ok: false, erro: xb.erro, preencher: [], conferencia: [], dados: [] };
return { ok: true, dados_: xb.dados, preencher: xb.pendencias.preencher, conferencia: xb.pendencias.conferencia, dados: xb.pendencias.dados, licitante: xb.pendencias.licitante || [],
total: xb.pendencias.preencher.length + xb.pendencias.conferencia.length + xb.pendencias.dados.length + (xb.pendencias.licitante || []).length };
}
var ga = [
"@page ld{size:A4;margin:0}",
".ld-raiz{font-family:Arial,Helvetica,sans-serif;color:#111;font-size:8.5pt;line-height:1.28;-webkit-print-color-adjust:exact;print-color-adjust:exact}",
".ld-raiz.rel-doc{width:auto;max-width:none;padding:0;box-shadow:none;background:transparent;margin:0;font-size:8.5pt}",
".ld-raiz *{box-sizing:border-box}",
".ld-fonte{display:none}",
".ld-pg{page:ld;position:relative;width:210mm;height:297mm;overflow:hidden;background:#fff;margin:0 auto 10px;page-break-after:always;break-after:page;box-shadow:0 2px 14px rgba(0,0,0,.35)}",
".ld-pg:last-child{page-break-after:auto;break-after:auto}",
".ld-wm{position:absolute;left:50%;top:50%;width:115mm;height:115mm;margin:-57mm 0 0 -57mm;object-fit:contain;opacity:.15;z-index:0}",
".ld-hd{position:absolute;left:12mm;right:12mm;top:var(--ld-hd-top,8mm);height:var(--ld-hd-h,26mm);display:flex;align-items:center;justify-content:space-between;z-index:2}",
".ld-id{font-size:7.4pt;line-height:1.3;max-width:132mm}.ld-id b{font-weight:700}",
".ld-id-peq .ld-id{font-size:7pt}",
".ld-logo{max-height:23mm;max-width:46mm;object-fit:contain}",
".ld-logo-bg{width:46mm;height:23mm;background-repeat:no-repeat;background-size:contain;background-position:right center}",
".ld-hd.big .ld-logo-bg{width:70mm;height:36mm;background-position:center}",
".ld-wm-bg{background-repeat:no-repeat;background-size:contain;background-position:center}",
".ld-hd.big{top:6mm;height:38mm;justify-content:center}.ld-hd.big .ld-logo{max-height:36mm;max-width:70mm}",
".ld-corpo{position:absolute;left:12mm;right:12mm;top:var(--ld-corpo-top,36mm);bottom:38mm;overflow:hidden;z-index:2}",
".ld-pg[data-t=cartaA] .ld-corpo,.ld-pg[data-t=cartaB] .ld-corpo{bottom:22mm}",
".ld-ass{position:absolute;left:12mm;right:12mm;bottom:15mm;height:22mm;display:flex;gap:14mm;align-items:flex-end;justify-content:center;z-index:2;font-size:7.4pt;text-align:center}",
".ld-ass div{flex:1;border-top:.7pt solid #222;padding-top:1mm}",
".ld-ass b{display:block}",
".ld-pg[data-t=cartaA] .ld-ass,.ld-pg[data-t=cartaB] .ld-ass{display:none}",
".ld-tp .ld-tpbg{position:absolute;left:0;top:0;right:0;bottom:0;background-repeat:no-repeat;background-size:100% 100%;z-index:0}",
".ld-tp .ld-hd{right:auto;width:var(--ld-id-w,186mm);display:block}",
".ld-tp .ld-id{max-width:none;width:100%}",
".ld-tp .ld-corpo{bottom:calc(var(--tp-base,27mm) + 31mm)}",
".ld-tp .ld-pg[data-t=cartaA] .ld-corpo,.ld-tp .ld-pg[data-t=cartaB] .ld-corpo{bottom:calc(var(--tp-base,27mm) + 9mm)}",
".ld-tp .ld-ass{bottom:calc(var(--tp-base,27mm) + 7mm);height:22mm}",
".ld-tp .ld-rod{bottom:calc(var(--tp-base,27mm) + 1.5mm);height:5mm;border-top:0;padding-top:0;justify-content:flex-end}",
".ld-rod{position:absolute;left:12mm;right:12mm;bottom:5mm;height:9mm;display:flex;justify-content:space-between;align-items:flex-end;font-size:6.4pt;line-height:1.3;z-index:2;border-top:.5pt solid #bbb;padding-top:1mm}",
".ld-rod .pag{white-space:nowrap;font-size:7pt}",
".ld-tit{font-size:12.5pt;font-weight:700;text-align:center;margin:2mm 0 3mm;text-transform:uppercase}",
".ld-sub{font-size:8pt;margin:0 0 2.5mm;text-align:justify}",
".ld-p{margin:0 0 2.4mm;text-align:justify;font-size:9pt;line-height:1.32}",
".ld-d{margin:0 0 1.2mm 5mm;text-indent:-5mm;padding-left:5mm;text-align:justify;font-size:9pt;line-height:1.3}",
".ld-dados{font-size:8.6pt;margin:0 0 1.2mm;line-height:1.32}",
".ld-t{width:100%;border-collapse:collapse;font-size:7.3pt;table-layout:fixed}",
".ld-t th{background:#d9d9d9;border:.5pt solid #777;padding:1mm 1mm;font-weight:700;text-align:center}",
".ld-t td{border:.5pt solid #888;padding:.7mm 1.1mm;vertical-align:middle;word-wrap:break-word;overflow-wrap:anywhere}",
".ld-cron td{padding:.35mm .6mm}.ld-cron th{padding:.6mm .4mm}",
".ld-t td.n{text-align:right;white-space:nowrap}.ld-t td.c{text-align:center}",
".ld-t tr.et td{background:#ececec;font-weight:700}",
".ld-t tr.tt td{background:#d9d9d9;font-weight:700}",
".ld-t tr.gr td{background:#f0f0f0;font-weight:700}",
".ld-ext{text-align:center;font-style:italic;margin:3mm 0;font-size:8.5pt}",
".ld-it{margin:0 0 4mm;page-break-inside:avoid}",
".ld-itt{font-weight:700;font-size:8.2pt;margin:0 0 1mm}",
".ld-itv{font-size:7.6pt;margin:0 0 0;text-align:right}.ld-itv b{display:inline-block;min-width:34mm;text-align:right}",
".ld-p0{color:#c00000;font-weight:700}",
".ld-pend{border:1px solid #c00000;color:#c00000;padding:3mm;font-weight:700;font-size:9pt;margin:3mm 0}",
".ld-nota{font-size:7.2pt;color:#444;margin:1.5mm 0}",
".ld-cab-q{font-weight:700;background:#ececec}",
"@media print{.ld-pg{box-shadow:none;margin:0}.ld-raiz.rel-doc{margin:0}}"
].join("\n");
function ha(ub, vb) {
ub = f(ub);
return ub ? i(ub) : '<span class="ld-p0">[PREENCHER: ' + i(vb) + ']</span>';
}
function ia(ub) {
if (!ub.certame) return 'CREA: ' + ha(ub.rtCrea, "CREA do responsável técnico");
var vb = f(ub.rtCrea);
if (!vb) return '<span class="ld-p0">[PREENCHER: registro (CREA/CAU) do responsável técnico]</span>';
return /(^|[^A-Za-z])(CREA|CAU)([^A-Za-z]|$)/i.test(vb) ? i(vb) : 'Registro: ' + i(vb);
}
function ja(ub, vb) {
return ub.replace(/\{(\w+)\}/g, function (wb, xb) { return vb[xb] != null ? vb[xb] : wb; });
}
function ka(ub) { return '<td class="n">' + ub + '</td>'; }
function la(ub) { return '<td class="c">' + ub + '</td>'; }
function ma(ub) { return '<td>' + ub + '</td>'; }
function na(ub) { return '<td style="white-space:nowrap">' + ub + '</td>'; }
function oa(ub) {
var vb = ub.emp, wb = ub.cab, xb = "";
var yb = {
cidade: i(wb.cidade), edital: i(wb.edital), objeto: wb.objeto ? i(wb.objeto) : '<span class="ld-p0">[PREENCHER: objeto]</span>',
contagem: wb.validadeInicio ? i(wb.validadeInicio) : "a contar da data de sua entrega",
valor: '<b>' + i(l(ub.valor)) + ' (' + i(ub.valorExtenso) + ')</b>',
valorExtenso: i(ub.valorExtenso), prazo: wb.prazo ? i(wb.prazo) : '<span class="ld-p0">[PREENCHER: prazo de execução]</span>',
validade: wb.validade ? i(wb.validade) : '<span class="ld-p0">[PREENCHER: validade da proposta]</span>',
inicio: i(wb.prazoInicio)
};
xb += '<div class="ld-tit">Proposta de Preços</div>';
var zb = vb.semIdentificacao === true;
xb += '<p class="ld-p">' + (zb ? i(wb.dataCurta) : ha(vb.cidade, "cidade da empresa") + ', ' + i(wb.dataCurta)) + '.</p>';
xb += '<p class="ld-p" style="margin-bottom:1mm"><b>À<br>Comissão Permanente de Licitação<br>' + (wb.orgao ? i(wb.orgao) + '<br>' : '') + yb.cidade + '<br>REF.: ' + yb.edital + '<br>Objeto: ' + yb.objeto + '</b></p>';
xb += '<p class="ld-p">Prezados Senhores,</p>';
xb += '<p class="ld-p">' + ja('Apresentamos a V. Sas. Nossa proposta para execução dos serviços objeto do Edital do certame em epígrafe, pelo valor global de {valor}, com prazo de execução de {prazo}, contados a partir da emissão da Ordem de Serviço pela CONTRATANTE.', yb) + '</p>';
xb += '<p class="ld-p">Concordamos integralmente e sem qualquer restrição com as condições desta licitação em referência, bem assim com as condições de contratação, estabelecidas na minuta do contrato que nos foi fornecida com o edital, e que nos submetemos às disposições regulamentares e legais sobre esta licitação, especialmente a Lei Federal nº 14.133 de 2021 e suas posteriores alterações.</p>';
xb += '<p class="ld-p">Comprometemo-nos a nos manifestarmos acerca da concordância da prorrogação e revalidação da proposta, caso seja necessário, antes de 10 (dez) dias do vencimento da mesma, por igual e sucessivo período, cientes que a falta de manifestação nos libera, excluindo-nos deste certame licitatório.</p>';
if (!zb) xb += '<p class="ld-p">Caso nos seja adjudicado o objeto da presente licitação, nos comprometemos a assinar o Contrato no prazo determinado no documento de convocação, indicando para esse fim o(a) Sr.(a) ' + ha(vb.socioNome, "nome do sócio administrador") + ', portador(a) da Carteira de Identidade nº ' + ha(vb.socioRg, "identidade e órgão expedidor do sócio") + ' e CPF nº ' + ha(vb.socioCpf, "CPF do sócio") + ', como representante legal desta empresa.</p>';
xb += '<p class="ld-p">' + ja('Informamos que o prazo de validade da nossa proposta é de {validade}, {contagem}.', yb) + '</p>';
xb += '<p class="ld-p">Declaramos que:</p>';
var Ab = [
"Temos conhecimento dos locais e das condições de execução da obra.",
"Nos preços contidos na proposta escrita e naqueles que, porventura, vierem a ser ofertados por meios de lances verbais estão incluídos todos os custos e despesas, tais como: impostos, taxas, fretes e outros.",
"Estamos de pleno acordo com todas as condições estabelecidas no Edital da Licitação e seus anexos.",
"Na execução da obra observaremos, rigorosamente, as especificações das normas técnicas brasileiras, bem assim as recomendações e instruções da fiscalização do órgão promotor desta licitação, assumindo, desde já, a integral e exclusiva responsabilidade pela perfeita realização dos trabalhos.",
"Estão contidas todas as despesas necessárias para a execução dos serviços, tais como:" +
'<ul style="margin:.8mm 0 .8mm 6mm;padding:0"><li>Materiais, equipamentos e mão de obra;</li><li>Carga, transporte, descarga e montagem;</li><li>Salários, encargos sociais, trabalhistas, previdenciários e outros;</li><li>Tributos, taxas e tarifas, emolumentos, licenças, alvarás, multas e/ou quaisquer infrações;</li><li>Seguros em geral, bem como encargos decorrentes de fenômenos da natureza, da infortunística e de responsabilidade civil para quaisquer danos e prejuízos causados a Contratante e/ou a terceiros, gerados direta ou indiretamente pela execução das obras e/ou serviços.</li></ul>',
"Nossas propostas econômicas compreendem a integralidade dos custos para atendimento dos direitos trabalhistas assegurados na Constituição Federal, nas leis trabalhistas, nas normas infralegais, nas convenções coletivas de trabalho e nos termos de ajustamento de conduta vigentes na data de entrega das propostas.",
"Não empregamos menor de 18 (dezoito) anos em trabalho noturno, perigoso ou insalubre, nem menor de 16 (dezesseis) anos, salvo na condição de aprendiz, a partir dos 14 (quatorze) anos.",
"Não possuímos em nossa cadeia produtiva empregados executando trabalho degradante ou forçado.",
"Cumprimos a reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social, prevista no art. 93 da Lei nº 8.213/1991."
];
Ab.forEach(function (Bb, Cb) { xb += '<p class="ld-d">' + String.fromCharCode(97 + Cb) + ")&nbsp;&nbsp;" + Bb + '</p>'; });
if (!zb) {
xb += '<p class="ld-dados" style="margin-top:2.5mm"><b>Razão social:</b> ' + ha(vb.nome, "razão social") + '</p>';
xb += '<p class="ld-dados"><b>CNPJ Nº:</b> ' + ha(vb.cnpj, "CNPJ") + '</p>';
xb += '<p class="ld-dados"><b>Inscrição municipal:</b> ' + ha(vb.inscricaoMunicipal, "inscrição municipal") + '</p>';
xb += '<p class="ld-dados"><b>Endereço:</b> ' + ha(vb.endereco, "endereço") + '</p>';
xb += '<p class="ld-dados"><b>Fone:</b> ' + ha(vb.telefone, "telefone") + ' . <b>E-mail:</b> ' + ha(vb.email, "e-mail") + '</p>';
xb += '<p class="ld-dados"><b>Dados Bancários:</b> Banco ' + ha(vb.banco, "banco") + ', Agência nº ' + ha(vb.agencia, "agência") +
', Conta Corrente nº ' + ha(vb.conta, "conta corrente") + ', em nome de ' + ha(vb.nome, "razão social") + ', CNPJ nº ' + ha(vb.cnpj, "CNPJ") + '</p>';
}
xb += '<p class="ld-p" style="margin-top:2.5mm">' + ja('Finalizando, declaramos que assumimos inteira responsabilidade pela execução dos serviços objeto deste Edital e que serão executados conforme exigência editalícia e contratual' + (wb.prazoInicio ? ', e que serão iniciados dentro do prazo de até {inicio}' + (/[a-z]{3}/i.test(wb.prazoInicio.replace(/\([^)]*\)/g, "")) ? '' : ' dias consecutivos') + ', contados a partir da data de recebimento da Ordem de Serviço' : ', e que serão iniciados no prazo estabelecido no Edital, contado a partir do recebimento da Ordem de Serviço') + '.', yb) + '</p>';
if (!zb) xb += '<div style="display:flex;gap:14mm;margin-top:9mm;text-align:center;font-size:8.4pt">' +
'<div style="flex:1;border-top:.7pt solid #222;padding-top:1mm"><b>' + ha(vb.nome, "razão social") + '</b><br>' + ha(vb.socioNome, "nome do sócio administrador") + '<br>' + ha(vb.socioCargo, "cargo do sócio") + '</div>' +
'<div style="flex:1;border-top:.7pt solid #222;padding-top:1mm"><b>' + ha(vb.rtNome, "nome do responsável técnico") + '</b><br>Responsável Técnico<br>' + ia(vb) + '</div></div>';
return '<section class="ld-sec" data-tipo="carta" data-titulo="Carta proposta">' + xb + '</section>';
}
function pa(ub) {
return '<p class="ld-p" style="margin:3mm 0 0;text-align:right">VALOR BDI TOTAL: <b>' + i(l(ub.tot.comBdi - ub.tot.semBdi)) + '</b></p>' +
'<p class="ld-p" style="margin:0;text-align:right">VALOR ORÇAMENTO: <b>' + i(l(ub.tot.semBdi)) + '</b></p>';
}
function qa(ub) {
var vb = ub.fontesTxt, wb = "";
if (vb) wb += 'Fontes utilizadas para composições e cotação de preços: ' + i(vb) + '. ';
if (ub.dataBase) wb += 'Data-base: ' + i(ub.dataBase) + '. ';
return wb + 'BDI: ' + i(n(ub.bdiPct)) + '.';
}
function ra(ub) {
var vb = '<div class="ld-tit">Resumo do Orçamento</div>';
var wb = '<table class="ld-t ld-split"><colgroup><col style="width:7mm"><col style="width:36mm"><col style="width:21mm"><col style="width:21mm"><col style="width:22mm"><col style="width:16mm"><col style="width:23mm"><col style="width:12mm"></colgroup>' +
'<thead><tr><th rowspan="2">ITEM</th><th rowspan="2">DESCRIÇÃO</th><th colspan="4">CUSTO DIRETO (R$)</th><th rowspan="2">PREÇO TOTAL (R$)</th><th rowspan="2">%</th></tr>' +
'<tr><th>MÃO DE OBRA</th><th>MATERIAL</th><th>EQUIPAMENTO</th><th>OUTROS</th></tr></thead><tbody>';
ub.etapas.forEach(function (Bb) {
wb += '<tr>' + la(i(Bb.codigo)) + ma(i(Bb.nome)) + ka(l(Bb.cat.MO)) + ka(l(Bb.cat.MAT)) + ka(l(Bb.cat.EQ)) + ka(l(Bb.cat.OUTROS)) + ka(l(Bb.comBdi)) +
ka(n(ub.tot.comBdi > 0 ? Bb.comBdi / ub.tot.comBdi * 100 : 0)) + '</tr>';
});
wb += '<tr class="tt"><td></td><td>TOTAL:</td>' + ka(l(ub.tot.cat.MO)) + ka(l(ub.tot.cat.MAT)) + ka(l(ub.tot.cat.EQ)) + ka(l(ub.tot.cat.OUTROS)) + ka(l(ub.tot.comBdi)) + ka("100,00%") + '</tr></tbody></table>';
vb += wb + pa(ub);
vb += '<p class="ld-p" style="margin-top:3mm;text-align:right"><b>VALOR TOTAL: ' + i(l(ub.valor)) + '</b></p>';
vb += '<p class="ld-ext">' + i(p(ub.valorExtenso)) + '</p>';
var xb = ub.custoItens || {}, yb = xb.porProporcao || 0, zb = (xb.compDif && xb.compDif.n) || 0;
var Ab = "Custo direto da planilha repartido por categoria, na proporção de cada composição" +
(yb ? "; nos " + yb + " item(ns) sem composição no pacote, na proporção da composição do mesmo código na " + f(xb.fonteProporcao) + (zb ? " (competência diferente da usada pelo órgão, " + f(xb.compDif.orgao) + ")" : "") : "") +
". O preço total é o da planilha (custo direto + BDI de " + n(ub.bdiPct) + ").";
vb += '<p class="ld-nota">' + i(Ab) + '</p>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Resumo por etapa">' + vb + '</section>';
}
function sa(ub) {
var vb = '<div class="ld-tit">Planilha Orçamentária</div>';
var wb = '<table class="ld-t ld-split"><colgroup><col style="width:13mm"><col style="width:13mm"><col style="width:38mm"><col style="width:14mm"><col style="width:9mm"><col style="width:16mm"><col style="width:17mm"><col style="width:17mm"><col style="width:19mm"><col style="width:20mm"></colgroup>' +
'<thead><tr><th rowspan="2">ITEM</th><th rowspan="2">CÓDIGO</th><th rowspan="2">DESCRIÇÃO</th><th rowspan="2">FONTE</th><th rowspan="2">UNID.</th><th rowspan="2">QTD.</th><th colspan="2">VALOR UNITÁRIO R$</th><th colspan="2">PREÇO TOTAL R$</th></tr>' +
'<tr><th>SEM BDI</th><th>COM BDI</th><th>SEM BDI</th><th>COM BDI</th></tr></thead><tbody>';
ub.etapas.forEach(function (xb) {
wb += '<tr class="et kn"><td>' + i(xb.codigo) + '</td><td colspan="5">' + i(xb.nome) + '</td><td></td><td></td>' + ka(l(xb.semBdi)) + ka(l(xb.comBdi)) + '</tr>';
xb.itens.forEach(function (yb) {
wb += '<tr>' + na(i(yb.numero)) + ma(i(yb.codigo)) + ma(i(yb.descricao)) + la(i(yb.fonte)) + la(i(yb.unidade)) + ka(k(yb.quantidade, 2)) +
ka(l(yb.cu)) + ka(l(yb.pu)) + ka(l(yb.ct)) + ka(l(yb.pt)) + '</tr>';
});
});
wb += '<tr class="tt"><td colspan="8">VALOR TOTAL:</td>' + ka(l(ub.tot.semBdi)) + ka(l(ub.tot.comBdi)) + '</tr></tbody></table>';
vb += wb + pa(ub) + '<p class="ld-ext">' + i(p(ub.valorExtenso)) + '</p>';
vb += '<p class="ld-nota">' + qa(ub) + '</p>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Planilha orçamentária">' + vb + '</section>';
}
function ta(ub) {
var vb = '<div class="ld-tit">Custos por item: material, mão de obra e equipamento</div>';
var wb = '<table class="ld-t ld-split"><colgroup><col style="width:13mm"><col style="width:46mm"><col style="width:17mm"><col style="width:17mm"><col style="width:22mm"><col style="width:16mm"><col style="width:18mm"><col style="width:16mm"><col style="width:19mm"></colgroup>' +
'<thead><tr><th>ITEM</th><th>DESCRIÇÃO</th><th>MATERIAL</th><th>MÃO DE OBRA</th><th>EQUIPAMENTO</th><th>OUTROS</th><th>CUSTO DIRETO</th><th>BDI</th><th>PREÇO TOTAL</th></tr></thead><tbody>';
var xb = {};
ub.custoItens.linhas.forEach(function (Cb) { (xb[Cb.etapaIdx] = xb[Cb.etapaIdx] || []).push(Cb); });
ub.etapas.forEach(function (Cb) {
wb += '<tr class="et kn"><td>' + i(Cb.codigo) + '</td><td colspan="8">' + i(Cb.nome) + '</td></tr>';
(xb[Cb.idx] || []).forEach(function (Db) {
wb += '<tr>' + na(i(Db.numero)) + ma(i(Db.descricao)) + ka(k(Db.MAT, 2)) + ka(k(Db.MO, 2)) + ka(k(Db.EQ, 2)) + ka(k(Db.OUTROS, 2)) + ka(k(Db.ct, 2)) + ka(k(Db.bdi, 2)) + ka(k(Db.pt, 2)) + '</tr>';
});
});
var yb = ub.custoItens.tot;
wb += '<tr class="tt"><td colspan="2">TOTAL (R$):</td>' + ka(k(yb.MAT, 2)) + ka(k(yb.MO, 2)) + ka(k(yb.EQ, 2)) + ka(k(yb.OUTROS, 2)) + ka(k(yb.ct, 2)) + ka(k(yb.bdi, 2)) + ka(k(yb.pt, 2)) + '</tr></tbody></table>';
var zb = ub.custoItens, Ab = zb.porProporcao || 0, Bb = (zb.compDif && zb.compDif.n) || 0;
vb += wb + '<p class="ld-nota">Custo direto de cada item repartido por categoria, na proporção da respectiva composição' +
(Ab ? '; nos ' + Ab + ' item(ns) sem composição no pacote, na proporção da composição do mesmo código na ' + i(zb.fonteProporcao) + (Bb ? ' (' + Bb + ' deles de competência diferente da usada pelo órgão, ' + i(zb.compDif.orgao) + ')' : '') : '') +
'; "Outros" reúne o que não é material, mão de obra nem equipamento (serviços e itens sem composição no pacote). BDI = preço total menos custo direto. As colunas somam o custo direto e o preço total da proposta.</p>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Custos por item">' + vb + '</section>';
}
function ua(ub, vb) {
if (vb.formatoAdm) return false;
if (vb.daBaseTrunc) return !!(vb.insumos && vb.insumos.length) && vb.insumos.every(function (wb) { return wb.ctOrg !== null && wb.ctOrg !== undefined; });
return !ub.desconto && vb.custoIgualOrgao !== false && !!(vb.insumos && vb.insumos.length) && vb.insumos.every(function (wb) { return wb.ctOrg !== null && wb.ctOrg !== undefined; });
}
function va(ub, vb, wb, xb, yb, zb, Ab, Bb, Cb, Db) {
var Eb = '<div class="ld-it"' + (Db ? ' data-cont="' + i(Db) + '"' : '') + '><div class="ld-itt">' + i(ub) + '</div>';
if (!vb || !vb.length) {
Eb += '<div class="ld-nota">Sem detalhamento na base de referência.</div>';
} else {
var Fb = [], Gb = {};
vb.forEach(function (Hb) { if (!Gb[Hb.cat]) { Gb[Hb.cat] = []; Fb.push(Hb.cat); } Gb[Hb.cat].push(Hb); });
Fb.forEach(function (Hb) {
Eb += '<table class="ld-t"><colgroup><col style="width:64mm"><col style="width:20mm"><col style="width:12mm"><col style="width:26mm"><col style="width:30mm"><col style="width:34mm"></colgroup>' +
'<thead><tr><th style="text-align:left">' + i(u[Hb]) + '</th><th>FONTE</th><th>UNID</th><th>COEFICIENTE</th><th>CUSTO UNITÁRIO</th><th>CUSTO TOTAL</th></tr></thead><tbody>';
var Ib = 0;
Gb[Hb].forEach(function (Jb) {
var Kb = Cb ? Jb.ctOrg : Jb.ct;
Ib += Kb;
Eb += '<tr>' + ma(i((Jb.codigo ? Jb.codigo + "  " : "") + Jb.descricao)) + la(i(Jb.fonte)) + la(i(Jb.unidade)) + ka(o(Jb.coef)) + ka(m(Jb.cu)) + ka(m(Kb)) + '</tr>';
});
Eb += '<tr class="gr"><td colspan="5" style="text-align:right">TOTAL ' + i(u[Hb]) + ':</td>' + ka(l(Ib)) + '</tr></tbody></table>';
});
}
if (wb != null) {
Eb += '<div class="ld-itv">VALOR: <b>' + i(l(wb)) + '</b></div>' +
'<div class="ld-itv">VALOR BDI (' + i(n(xb)) + '): <b>' + i(l(yb - wb)) + '</b></div>' +
'<div class="ld-itv">VALOR COM BDI: <b>' + i(l(yb)) + '</b></div>';
}
if (Ab != null) Eb += '<div class="ld-itv">QUANTIDADE (' + i(zb) + '): <b>' + i(k(Ab, 2)) + '</b></div>';
if (Bb) Eb += '<div class="ld-nota">' + i(Bb) + '</div>';
return Eb + '</div>';
}
function wa(ub, vb, wb, xb, yb) {
var zb = vb.adm;
var Ab = '<div class="ld-it"' + (yb ? ' data-cont="' + i(yb) + '"' : '') + '><div class="ld-itt">' + i(ub) + '</div>';
Ab += '<table class="ld-t"><colgroup><col style="width:16mm"><col style="width:68mm"><col style="width:12mm"><col style="width:32mm"><col style="width:28mm"><col style="width:30mm"></colgroup>' +
'<thead><tr><th>COD</th><th style="text-align:left">DESCRIÇÃO</th><th>UNID</th><th>PREÇO UNITÁRIO</th><th>COEFICIENTE (MENSAL)</th><th>TOTAL</th></tr></thead><tbody>';
zb.linhas.forEach(function (Bb) {
Ab += '<tr>' + ma(i(Bb.codigo)) + ma(i(Bb.descricao)) + la(i(Bb.unidade)) + ka(Math.abs(Bb.pu * 100 - Math.round(Bb.pu * 100)) < 1e-7 ? l(Bb.pu) : m(Bb.pu)) + ka(o(Bb.cm)) + ka(l(Bb.total)) + '</tr>';
});
Ab += '<tr class="gr"><td colspan="5" style="text-align:right">TOTAL SIMPLES:</td>' + ka(l(zb.totalSimples)) + '</tr>' +
'<tr class="gr"><td colspan="5" style="text-align:right">TOTAL PARA ' + i(k(zb.prazo, zb.prazo % 1 ? 2 : 0)) + ' ' + (zb.prazo === 1 ? 'MÊS' : 'MESES') + ':</td>' + ka(l(zb.totalPrazo)) + '</tr>' +
'<tr class="gr"><td colspan="5" style="text-align:right">FRAÇÃO DE ' + i(k(zb.fr, zb.fr % 1 ? 2 : 0)) + '%:</td>' + ka(l(zb.valor)) + '</tr></tbody></table>';
Ab += '<div class="ld-itv">VALOR: <b>' + i(l(vb.cu)) + '</b></div>' +
'<div class="ld-itv">BDI (' + i(n(wb)) + '): <b>' + i(l(vb.pu - vb.cu)) + '</b></div>' +
'<div class="ld-itv">VALOR DA ADMINISTRAÇÃO DA OBRA: <b>' + i(l(vb.pu)) + '</b></div>';
if (zb.perc !== null && zb.perc !== undefined) {
Ab += '<div class="ld-itv">PERCENTUAL DA ADMINISTRAÇÃO' + (zb.formula ? ' (' + i(zb.formula) + ')' : '') + ': <b>' + i(n(zb.perc)) + '</b></div>';
}
if (xb) Ab += '<div class="ld-itv">QUANTIDADE (' + i(xb) + '): <b>' + i(k(vb.quantidade, 2)) + '</b></div>';
return Ab + '</div>';
}
function xa(ub) {
var vb = '<div class="ld-tit">Composições de Preços Unitários</div>';
var wb = 0;
ub.itens.forEach(function (xb) {
wb++;
var yb = ua(ub, xb), zb = 0; xb.insumos.forEach(function (Db) { zb += yb ? Db.ctOrg : Db.ct; });
var Ab = yb ? 0.005 : 0.01 * xb.insumos.length + 0.005;
var Bb = (!xb.daBase && !ub.desconto && xb.doOrgao && xb.custoIgualOrgao !== false && Math.abs(zb - xb.cu) >= Ab && l(zb) !== l(xb.cu)) ? (Math.abs(zb - xb.cu) < 0.0251 ? "Diferença de " + l(Math.abs(j(zb, 2) - j(xb.cu, 2))) + " entre a soma das linhas e o valor do item: arredondamento da planilha do órgão, cujo valor foi mantido." : "A soma das linhas (" + l(zb) + ") difere do valor do item (" + l(xb.cu) + ") já na planilha do órgão. Vale o valor da planilha.") : (xb.insumoDireto ? "Item de fornecimento: o próprio insumo da tabela de referência, coeficiente 1." : "");
var Cb = xb.numero + ". " + xb.codigo + " " + xb.descricao + " (" + xb.unidade + ")";
if (xb.adm) { vb += wa(Cb, xb, (xb.bdiPct != null ? xb.bdiPct : ub.bdiPct), xb.unidade, xb.numero + ". " + xb.codigo); return; }
vb += va(Cb, xb.insumos, xb.cu, (xb.bdiPct != null ? xb.bdiPct : ub.bdiPct), xb.pu, xb.unidade, xb.quantidade, Bb, yb, xb.numero + ". " + xb.codigo);
});
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Relatório analítico">' + vb + '</section>';
}
function ya(ub) {
var vb = ub.itens.filter(function (Ab) { return Ab.propria; });
var wb = vb.filter(function (Ab) { return Ab.propriaOrgao; }), xb = vb.filter(function (Ab) { return !Ab.propriaOrgao; });
var yb = '<div class="ld-tit">' + (wb.length && !xb.length ? 'Composições Próprias do Orçamento do Órgão' : 'Composições Próprias') + '</div>';
if (!vb.length) yb += '<p class="ld-sub">Composições elaboradas pela proponente, fora da tabela oficial de referência (preços e origem informados na licitação).</p><p class="ld-p">Nenhuma composição própria nesta proposta.</p>';
function zb(Ab, Bb) {
if (!Ab.length) return;
yb += '<p class="ld-sub">' + Bb + '</p>';
Ab.forEach(function (Cb) {
var Db = Cb.codigo + " " + Cb.descricao + " (" + Cb.unidade + ")";
yb += Cb.adm ? wa(Db, Cb, (Cb.bdiPct != null ? Cb.bdiPct : ub.bdiPct), null, Cb.codigo) : va(Db, Cb.insumos, Cb.cu, (Cb.bdiPct != null ? Cb.bdiPct : ub.bdiPct), Cb.pu, null, null, "", ua(ub, Cb), Cb.codigo);
});
}
zb(wb, 'Composições próprias que integram o orçamento do órgão (planilha analítica do edital), fora das tabelas oficiais de referência. Preços e coeficientes como publicados pelo órgão.');
zb(xb, 'Composições elaboradas pela proponente, fora da tabela oficial de referência (preços e origem informados na licitação).');
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Composições próprias">' + yb + '</section>';
}
function za(ub) {
var vb = ub.base ? (f(ub.base.tabela) + " " + f(ub.base.mes) + (ub.base.uf ? "/" + ub.base.uf : "") + (ub.base.desonerado === true ? " (desonerada)" : (ub.base.desonerado === false ? " (não desonerada)" : ""))) : ub.tabelaRef;
var wb = ub.aux.filter(function (Bb) { return Bb.insumos; });
if (!wb.length && !ub.baseExigida) return '';
var xb = '<div class="ld-tit">Composições Auxiliares</div>';
var yb = ub.desconto, zb = wb.some(function (Bb) { return Bb.descontada; });
var Ab = yb && yb.incidencia === "MO" ? "de mão de obra" : (yb && yb.incidencia === "EQ" ? "de equipamento" : "de material");
xb += '<p class="ld-sub">Composições auxiliares citadas nas composições dos serviços, abertas conforme a tabela de referência ' + i(vb || "do projeto") + '. ' +
(zb
? 'O desconto da proposta foi aplicado também aqui: cada insumo ' + i(Ab) + ' recebe o mesmo fator dos serviços da planilha (' + i(k(yb.fator, 6)) + '), e o custo da auxiliar é o que entra na composição do serviço. As demais parcelas saem como na tabela.'
: (ub.desconto ? 'Valores da tabela, sem o desconto da proposta (o desconto está nos serviços da planilha).' : 'Valores da tabela de referência.')) +
' A quantidade é o consumo total no orçamento.</p>';
if (!ub.aux.length) xb += '<p class="ld-p">Nenhuma composição auxiliar citada.</p>';
ub.aux.forEach(function (Bb) {
var Cb = Bb.codigo + " " + Bb.descricao + (Bb.unidade ? " (" + Bb.unidade + ")" : "");
var Db = Bb.descontada ? "Com o desconto da proposta. Custo na tabela de referência: " + l(Bb.custoTabela) + "." : (Bb.rotuloBase ? "Composição da tabela " + Bb.rotuloBase + "." : "");
if (Bb.insumos) xb += va(Cb, Bb.insumos, Bb.valor, ub.bdiPct, j(Bb.valor * (1 + ub.bdiPct / 100), 2), Bb.unidade, Bb.quantidade, Db, false, Bb.codigo);
else if (ub.baseExigida) xb += '<div class="ld-it"><div class="ld-itt">' + i(Cb) + '</div><div class="ld-nota">Sem detalhamento na base de referência' + (ub.tabelaRef ? " (" + i(ub.tabelaRef) + ")" : "") + '. Usada em: ' + i(Bb.usadoEm.join(", ")) + '.</div></div>';
});
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Composições auxiliares">' + xb + '</section>';
}
function Aa(ub, vb, wb) {
if (vb === undefined) vb = true;
if (wb === undefined) wb = true;
var xb = '<div class="ld-tit">Detalhamento dos Quantitativos</div>';
xb += '<p class="ld-sub">Quantidades dos serviços conforme memória de cálculo do projeto básico do órgão. ' + (ub.consumoNoAnalitico ? 'Os coeficientes de cada insumo estão no relatório analítico.' : 'O consumo de cada insumo é a quantidade do serviço multiplicada pelo coeficiente da composição.') + '</p>';
var yb = '<table class="ld-t ld-split"><colgroup><col style="width:14mm"><col style="width:15mm"><col style="width:82mm"><col style="width:12mm"><col style="width:26mm"><col style="width:26mm"></colgroup>' +
'<thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UNID</th><th>QUANTIDADE DO SERVIÇO</th><th></th></tr></thead><tbody>';
ub.itens.forEach(function (Bb) {
yb += '<tr>' + na(i(Bb.numero)) + ma(i(Bb.codigo)) + ma(i(Bb.descricao)) + la(i(Bb.unidade)) + ka(k(Bb.quantidade, 2)) + ma("") + '</tr>';
});
yb += '</tbody></table>';
xb += yb;
var zb = '<div class="ld-tit" style="font-size:10.5pt;margin-top:5mm">Consumo de insumos por serviço</div>';
var Ab = '<table class="ld-t ld-split"><colgroup><col style="width:14mm"><col style="width:15mm"><col style="width:64mm"><col style="width:12mm"><col style="width:26mm"><col style="width:20mm"><col style="width:26mm"></colgroup>' +
'<thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UNID</th><th>QUANTIDADE DO SERVIÇO</th><th>COEFICIENTE DO INSUMO</th><th>QUANTIDADE TOTAL</th></tr></thead><tbody>';
ub.quant.forEach(function (Bb) {
Ab += '<tr class="gr kn"><td colspan="7">[ ' + i(v[Bb.cat]) + ' ] ' + i(Bb.codigo) + ' — ' + i(Bb.descricao) + (Bb.unidade ? ' (' + i(Bb.unidade) + ')' : '') + '</td></tr>';
Bb.usos.forEach(function (Cb) {
Ab += '<tr>' + na(i(Cb.numero)) + ma(i(Cb.codigo)) + ma(i(Cb.descricao)) + la(i(Cb.unidade)) + ka(k(Cb.quantidade, 2)) + ka(o(Cb.coef)) + ka(o(Cb.total)) + '</tr>';
});
Ab += '<tr class="tt"><td colspan="6" style="text-align:right">TOTAL:</td>' + ka(o(Bb.total)) + '</tr>';
});
Ab += '</tbody></table>';
if (vb && wb) { if (!ub.consumoNoAnalitico) xb += zb + Ab; return '<section class="ld-sec" data-tipo="corpo" data-titulo="Detalhamento dos quantitativos">' + xb + '</section>'; }
if (vb) return '<section class="ld-sec" data-tipo="corpo" data-titulo="Detalhamento dos quantitativos">' + xb + '</section>';
if (!wb || ub.consumoNoAnalitico) return '';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Consumo de insumos">' + '<div class="ld-tit">Consumo de Insumos por Serviço</div>' + Ab + '</section>';
}
function Ba(ub) {
var vb = '<div class="ld-tit">Orçamento - Curva ABC de Serviços</div>';
var wb = '<table class="ld-t ld-split"><colgroup><col style="width:15mm"><col style="width:52mm"><col style="width:15mm"><col style="width:10mm"><col style="width:18mm"><col style="width:17mm"><col style="width:23mm"><col style="width:13mm"><col style="width:14mm"><col style="width:8mm"></colgroup>' +
'<thead><tr><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>FONTE</th><th>UNID.</th><th>QUANTIDADE</th><th>PREÇO UNITÁRIO</th><th>PREÇO TOTAL</th><th>%</th><th>ACUMUL. %</th><th>CL</th></tr></thead><tbody>';
ub.curva.forEach(function (xb) {
wb += '<tr>' + ma(i(xb.codigo)) + ma(i(xb.descricao)) + la(i(xb.fonte)) + la(i(xb.unidade)) + ka(k(xb.quantidade, 2)) + ka(l(xb.pu)) + ka(l(xb.pt)) + ka(n(xb.pct)) + ka(n(xb.acum)) + la(xb.classe) + '</tr>';
});
wb += '<tr class="tt"><td colspan="6" style="text-align:right">Subtotal até 100,00%:</td>' + ka(l(ub.tot.comBdi)) + '<td colspan="3"></td></tr>' +
'<tr class="gr"><td colspan="6" style="text-align:right">Outros:</td>' + ka(l(0)) + '<td colspan="3"></td></tr>' +
'<tr class="tt"><td colspan="6" style="text-align:right">Valor total do Orçamento:</td>' + ka(l(ub.valor)) + '<td colspan="3"></td></tr></tbody></table>';
vb += wb + '<p class="ld-nota">Classe A: até 50% do valor acumulado; B: de 50% a 80%; C: acima de 80%. Valores com BDI e com o desconto da proposta.</p>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Curva ABC">' + vb + '</section>';
}
var Ca = 186;
function Da(ub) {
var vb = '<div class="ld-tit">Cronograma Físico-Financeiro</div>';
if (!ub.crono) {
vb += '<div class="ld-pend">PENDÊNCIA: cronograma físico-financeiro não informado (ou incompleto) no pacote do órgão.' + (ub.cronoSemPrazo ? ' Falta o prazo de execução do edital para elaborá-lo.' : '') + ' Preencher antes de entregar a proposta.</div>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Cronograma">' + vb + '</section>';
}
var wb = ub.crono, xb = 6, yb = [], zb;
for (zb = 0; zb < wb.nMeses; zb += xb) yb.push([zb, Math.min(wb.nMeses, zb + xb)]);
function Ab(Bb) { return '<td class="n" style="font-size:6.4pt">' + k(Bb.pct, 2) + '<br>' + k(Bb.valor, 2) + '</td>'; }
yb.forEach(function (Bb, Cb) {
var Db = Cb === yb.length - 1, Eb = Bb[1] - Bb[0], Fb;
var Gb = 7 + 10 + 19 + (Db ? 28 : 0), Hb = Math.min(24, Math.floor((Ca - Gb - 32) / Eb * 100) / 100), Ib = Math.round((Ca - Gb - Hb * Eb) * 100) / 100;
var Jb = '<table class="ld-t ld-split ld-cron"' + (Cb > 0 && wb.linhas.length > 12 ? ' data-nova="1"' : '') + ' style="font-size:6.8pt"><colgroup><col style="width:7mm"><col style="width:' + Ib + 'mm"><col style="width:10mm"><col style="width:19mm">';
for (Fb = 0; Fb < Eb; Fb++) Jb += '<col style="width:' + Hb + 'mm">';
if (Db) Jb += '<col style="width:9mm"><col style="width:19mm">';
Jb += '</colgroup><thead><tr><th rowspan="2">ITEM</th><th rowspan="2">DESCRIÇÃO</th><th rowspan="2">%</th><th rowspan="2">VALOR (R$)</th>';
for (Fb = Bb[0] + 1; Fb <= Bb[1]; Fb++) Jb += '<th>' + Fb + 'º MÊS</th>';
if (Db) Jb += '<th colspan="2">Total parcela</th>';
Jb += '</tr><tr>';
for (Fb = 0; Fb < Eb; Fb++) Jb += '<th>% / R$</th>';
if (Db) Jb += '<th>%</th><th>R$</th>';
Jb += '</tr></thead><tbody>';
wb.linhas.forEach(function (Kb) {
Jb += '<tr>' + la(i(Kb.codigo)) + '<td style="font-size:6.2pt">' + i(Kb.nome) + '</td>' + ka(n(Kb.pct)) + ka(l(Kb.valor));
Kb.meses.slice(Bb[0], Bb[1]).forEach(function (Lb) { Jb += Ab(Lb); });
if (Db) Jb += ka("100,00") + ka(k(Kb.valor, 2));
Jb += '</tr>';
});
Jb += '<tr class="tt"><td></td><td>TOTAL</td><td></td>' + ka(l(wb.total));
wb.totais.slice(Bb[0], Bb[1]).forEach(function (Kb) { Jb += Ab(Kb); });
if (Db) Jb += ka("100,00") + ka(k(wb.total, 2));
Jb += '</tr><tr class="gr"><td></td><td>Acumulado</td><td></td><td></td>';
wb.totais.slice(Bb[0], Bb[1]).forEach(function (Kb) { Jb += '<td class="n" style="font-size:6.4pt">' + k(Kb.acumPct, 2) + '<br>' + k(Kb.acumValor, 2) + '</td>'; });
if (Db) Jb += '<td></td><td></td>';
Jb += '</tr></tbody></table>';
vb += Jb + (Db || wb.linhas.length > 12 ? "" : '<div style="height:4mm"></div>');
});
vb += '<p class="ld-nota">Em cada mês: percentual da etapa e valor em R$. ' + (wb.elaborado ? 'Cronograma elaborado pela proponente. ' + i(wb.criterio) + ' ' : 'Percentuais mensais conforme o cronograma do órgão; ') + 'Valores calculados sobre o total de cada etapa' + (ub.desconto ? ' já com o desconto da proposta' : '') + '. A diferença de centavos fica no último mês de cada etapa.</p>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Cronograma">' + vb + '</section>';
}
var Ea = [
{ nome: "Despesas Indiretas", siglas: ["AC", "DF", "R"] },
{ nome: "Benefício", siglas: ["S+G", "SG", "S", "G", "L"] },
{ nome: "Impostos", siglas: ["PIS", "COFINS", "ISS", "CPRB"], impostos: true }
];
function Fa(ub) {
if (!ub || !Array.isArray(ub.grupos)) return null;
var vb = {}, wb = [], xb = false;
ub.grupos.forEach(function (Cb) { (Cb.itens || []).forEach(function (Db) {
var Eb = String(Db.sigla || "").toUpperCase().replace(/\s+/g, "");
if (Eb === "SG") Eb = "S+G";
var Fb = Ea.some(function (Gb) { return Gb.siglas.indexOf(Eb) >= 0; });
if (!Fb) { xb = true; return; }
if (!vb[Eb]) { vb[Eb] = { sigla: Eb, descricao: P[Eb === "S+G" ? "SG" : Eb] || f(Db.descricao), pct: 0 }; wb.push(Eb); }
vb[Eb].pct += h(Db.pct);
}); });
if (xb || !wb.length) return null;
var yb = Ea.map(function (Cb) {
var Db = Cb.siglas.filter(function (Fb) { return vb[Fb]; }).map(function (Fb) { return vb[Fb]; });
var Eb = 0; Db.forEach(function (Fb) { Eb += Fb.pct; });
return { nome: Cb.nome, impostos: !!Cb.impostos, itens: Db, total: j(Eb, 4) };
});
var zb = function (Cb) { return (vb[Cb] ? vb[Cb].pct : 0) / 100; };
var Ab = zb("PIS") + zb("COFINS") + zb("ISS") + zb("CPRB");
var Bb = Ab < 1 ? ((1 + zb("AC") + zb("S+G") + zb("S") + zb("G") + zb("R")) * (1 + zb("DF")) * (1 + zb("L")) / (1 - Ab) - 1) * 100 : null;
return { grupos: yb, impostos: j(Ab * 100, 4), calculado: Bb };
}
function Ga(ub) {
var vb = g(f(ub)).replace(/\([^()]*[a-z]{3,}[^()]*\)/g, "").replace(/\)\s*x\s*\(/g, ")(").toUpperCase().replace(/[−–—]/g, "-");
vb = vb.replace(/^\s*BDI\s*=?/, "").replace(/[^A-Z0-9+\-\/]/g, "");
var wb = /^(.+)\/1-I-1$/.exec(vb);
if (!wb) return false;
var xb = wb[1].split("1+").filter(function (yb) { return yb; }).map(function (yb) {
return yb.split("+").map(function (zb) { return zb === "SG" ? "S+G" : zb; }).join("+").split("+").sort().join("+");
}).sort();
return xb.join("|") === ["AC+G+R+S", "DF", "L"].sort().join("|");
}
function Ha(ub, vb, wb) {
var xb = '<table class="ld-t ld-bdi" style="width:130mm;margin:0 auto"><colgroup><col style="width:18mm"><col style="width:84mm"><col style="width:28mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
ub.grupos.forEach(function (zb) {
if (!zb.itens.length) return;
if (zb.impostos) xb += '<tr class="et"><td>I</td><td>Impostos</td>' + ka(n(ub.impostos)) + '</tr>';
else xb += '<tr class="et"><td colspan="3">' + i(zb.nome) + '</td></tr>';
zb.itens.forEach(function (Ab) { xb += '<tr>' + ma(i(Ab.sigla)) + ma(i(Ab.descricao)) + ka(n(Ab.pct)) + '</tr>'; });
if (zb.impostos) xb += '<tr class="gr"><td></td><td>TOTAL DOS IMPOSTOS</td>' + ka(n(ub.impostos)) + '</tr>';
});
xb += '<tr class="tt"><td colspan="2">BDI =</td>' + ka(n(vb)) + '</tr></tbody></table>';
var yb = 'border:0;padding:.6mm 1.5mm;text-align:center;font-size:8.5pt;white-space:nowrap';
if (f(wb) && !Ga(wb)) return xb +'<p class="ld-ext" style="font-style:normal">' + i(wb) + '</p>';
xb += '<table class="ld-fr" style="width:100mm;margin:3mm auto 0;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:14mm"><col style="width:74mm"><col style="width:12mm"></colgroup><tbody>' +
'<tr><td style="' + yb + ';vertical-align:bottom;text-align:right">BDI =</td><td style="' + yb + ';border-bottom:.8pt solid #000">(1 + AC + S + R + G) × (1 + DF) × (1 + L)</td><td style="' + yb + ';vertical-align:bottom;text-align:left">− 1</td></tr>' +
'<tr><td style="' + yb + '"></td><td style="' + yb + '">(1 − I)</td><td style="' + yb + '"></td></tr></tbody></table>';
return xb;
}
var Ia = [["AC", "Administração Central"], ["S", "Seguro"], ["R", "Risco"], ["G", "Garantia"], ["DF", "Despesas Financeiras"], ["L", "Lucro"]];
var Ja = [["PIS", "PIS"], ["COFINS", "COFINS"], ["ISS", "ISS"], ["CPRB", "CPRB"]];
function Ka(ub, vb, wb, xb) {
var yb = h(vb && vb.pctDiferenciado);
var zb = (wb || []).filter(function (Jb) { return Jb.dif; });
if (!(yb > 0) || !zb.length) return null;
var Ab = ub.bdiDiferenciado && ub.bdiDiferenciado.params;
var Bb = null, Cb = null, Db = null, Eb = null;
if (Ab && typeof Ab === "object" && !Array.isArray(Ab)) {
var Fb = function (Jb) { return Ab[Jb] != null && String(Ab[Jb]) !== "" && isFinite(Number(Ab[Jb])); };
Bb = Ia.filter(function (Jb) { return Fb(Jb[0]); }).map(function (Jb) { return { sigla: Jb[0], descricao: Jb[1], pct: h(Ab[Jb[0]]) }; });
Cb = Ja.filter(function (Jb) { return Fb(Jb[0]); }).map(function (Jb) { return { sigla: Jb[0], descricao: Jb[1], pct: h(Ab[Jb[0]]) }; });
if (Cb.length) { Db = 0; Cb.forEach(function (Jb) { Db += Jb.pct; }); Db = j(Db, 4); }
else if (Fb("I")) { Db = h(Ab.I); Cb = [{ sigla: "I", descricao: "Impostos (PIS+COFINS+ISS)", pct: Db }]; }
if (!Bb.length && !Cb.length) { Bb = null; Cb = null; }
else {
var Gb = function (Jb) { var Kb = (Bb || []).filter(function (Lb) { return Lb.sigla === Jb; })[0]; return Kb ? Kb.pct / 100 : 0; };
var Hb = (Db || 0) / 100;
if (Hb < 1) Eb = ((1 + Gb("AC") + Gb("S") + Gb("R") + Gb("G")) * (1 + Gb("DF")) * (1 + Gb("L")) / (1 - Hb) - 1) * 100;
}
}
if (!Bb) xb.dados.push("BDI diferenciado: composição (parcelas) não informada no orçamento; o quadro da proposta mostra só o percentual " + n(yb) + ".");
else if (Eb != null && Math.abs(Eb - yb) > 0.01) xb.dados.push("BDI diferenciado: as parcelas dão " + k(Eb, 2) + "% pela fórmula e a proposta usa " + n(yb) + ". Conferir.");
var Ib = 0; zb.forEach(function (Jb) { Ib += h(Jb.pt); });
return { pct: yb, parcelas: Bb, impostos: Cb, I: Db, calculado: Eb,
itens: zb.map(function (Jb) { return { numero: Jb.numero, codigo: Jb.codigo, descricao: Jb.descricao, pt: Jb.pt }; }), total: j(Ib, 2) };
}
function La(ub) {
if (!ub) return "";
var vb = '<div class="ld-tit" style="margin-top:6mm">Composição do BDI Diferenciado (fornecimento de materiais e equipamentos)</div>';
var wb = '<table class="ld-t ld-bdi" style="width:130mm;margin:0 auto"><colgroup><col style="width:18mm"><col style="width:84mm"><col style="width:28mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
if (ub.parcelas) {
ub.parcelas.forEach(function (yb) { wb += '<tr>' + ma(i(yb.sigla)) + ma(i(yb.descricao)) + ka(n(yb.pct)) + '</tr>'; });
if (ub.impostos && ub.impostos.length) {
if (ub.impostos.length > 1 || ub.impostos[0].sigla !== "I") {
wb += '<tr class="et"><td>I</td><td>Impostos</td>' + ka(n(ub.I)) + '</tr>';
ub.impostos.forEach(function (yb) { wb += '<tr>' + ma(i(yb.sigla)) + ma(i(yb.descricao)) + ka(n(yb.pct)) + '</tr>'; });
} else wb += '<tr>' + ma("I") + ma(i(ub.impostos[0].descricao)) + ka(n(ub.I)) + '</tr>';
}
}
wb += '<tr class="tt"><td colspan="2">BDI DIFERENCIADO =</td>' + ka(n(ub.pct)) + '</tr></tbody></table>';
if (ub.parcelas) wb += '<p class="ld-ext" style="font-style:normal">BDI = [ (1 + AC + S + R + G) × (1 + DF) × (1 + L) / (1 − I) ] − 1</p>';
var xb = '<p class="ld-ext" style="font-style:normal;margin-top:3mm">Itens com BDI diferenciado:</p><table class="ld-t ld-split" style="width:170mm;margin:0 auto"><colgroup><col style="width:18mm"><col style="width:26mm"><col style="width:96mm"><col style="width:30mm"></colgroup><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>PREÇO TOTAL</th></tr></thead><tbody>';
ub.itens.forEach(function (yb) { xb += '<tr>' + ma(i(yb.numero)) + ma(i(yb.codigo)) + ma(i(yb.descricao)) + ka(l(yb.pt)) + '</tr>'; });
xb += '<tr class="tt"><td colspan="3">TOTAL DOS ITENS COM BDI DIFERENCIADO</td>' + ka(l(ub.total)) + '</tr></tbody></table>';
return vb + wb + xb;
}
function Ma(ub) {
var vb = Na(ub);
if (!ub.bdiDif) return vb;
var wb = vb.lastIndexOf('</section>');
return vb.slice(0, wb) + La(ub.bdiDif) + vb.slice(wb);
}
function Na(ub) {
var vb = '<div class="ld-tit">Composição do BDI</div>';
if (!ub.bdi.ok) {
vb += '<div class="ld-pend">PENDÊNCIA: composição do BDI não informada no pacote do órgão. BDI usado na proposta: ' + i(n(ub.bdiPct)) + '.</div>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + vb + '</section>';
}
if (ub.bdi.incoerente) {
vb += '<div class="ld-pend">PENDÊNCIA: ' + i(ub.bdi.msgIncoerente) + ' BDI usado na proposta: ' + i(n(ub.bdiPct)) + '.</div>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + vb + '</section>';
}
var wb = Fa(ub.bdi);
if (wb) return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + vb + Ha(wb, ub.bdiPct, ub.bdi.formula) + '</section>';
var xb = '<table class="ld-t" style="width:120mm;margin:0 auto"><colgroup><col style="width:22mm"><col style="width:74mm"><col style="width:24mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
ub.bdi.grupos.forEach(function (yb) {
xb += '<tr class="et"><td colspan="3">' + i(yb.nome) + '</td></tr>';
yb.itens.forEach(function (zb) { xb += '<tr>' + ma(i(zb.sigla)) + ma(i(zb.descricao)) + ka(n(zb.pct)) + '</tr>'; });
xb += '<tr class="gr"><td></td><td>TOTAL</td>' + ka(n(yb.totalLido != null ? yb.totalLido : yb.soma)) + '</tr>';
});
xb += '<tr class="tt"><td colspan="2">BDI</td>' + ka(n(ub.bdiPct)) + '</tr></tbody></table>';
vb += xb + '<p class="ld-ext" style="font-style:normal">' + (ub.bdi.formula ? i(ub.bdi.formula) : 'BDI = [ (1 + AC + S + R + G) × (1 + DF) × (1 + L) / (1 − I) ] − 1') + '</p>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + vb + '</section>';
}
function Oa(ub) {
var vb = '<div class="ld-tit">Tabela de Encargos Sociais</div>';
if (!ub.enc.ok) {
vb += '<div class="ld-pend">PENDÊNCIA: ' + (ub.enc.pendTexto ? i(ub.enc.pendTexto) : 'encargos não informados no pacote do órgão. Nenhum valor foi estimado.') + '</div>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Encargos sociais">' + vb + '</section>';
}
if (ub.enc.porBase && ub.enc.porBase.length) {
if (ub.enc.porBase.length > 1) vb += '<p class="ld-nota">A planilha usa ' + ub.enc.porBase.length + ' bases de preço e cada uma orça a mão de obra com os seus encargos sociais: segue a tabela oficial de cada base, no regime ' +
(ub.enc.desonerado ? 'desonerado' : 'não desonerado') + '.</p>';
ub.enc.porBase.forEach(function (wb) {
vb += '<p class="ld-ext" style="font-style:normal;margin-top:4mm"><b>Encargos sociais da base ' + i(wb.rotuloBase) + '</b></p>';
if (wb.siurb) { vb += Ra(wb) + '<p class="ld-nota">' + i(wb.fonteBase) + '.</p>'; return; }
if (wb.sicro) { vb += Pa(wb) + '<p class="ld-nota">' + i(wb.fonteBase) + '.</p>'; return; }
vb += Ta(wb) + '<p class="ld-nota">' + i(wb.fonteBase) + '; totais da tabela: horista ' + i(n(wb.total.horista)) + ', mensalista ' + i(n(wb.total.mensalista)) + '.</p>';
});
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Encargos sociais">' + vb + '</section>';
}
vb += Ta(ub.enc);
vb += '<p class="ld-nota">' + Ua(ub.enc) + '</p>';
return '<section class="ld-sec" data-tipo="corpo" data-titulo="Encargos sociais">' + vb + '</section>';
}
function Pa(ub) {
var vb = ub.legenda || {}, wb = { A: [], B: [], C: [], D: [] };
Object.keys(vb).forEach(function (zb) { var Ab = zb.charAt(0); if (wb[Ab]) wb[Ab].push(zb + " " + vb[zb]); });
var xb = ["A", "B", "C", "D"].filter(function (zb) { return wb[zb].length; }).map(function (zb) { return "Grupo " + zb + ": " + wb[zb].join("; "); }).join(". ");
var yb = (xb ? '<p class="ld-nota">' + i(xb) + '.</p>' : '') +
'<table class="ld-t ld-split" style="width:170mm;margin:0 auto"><colgroup><col style="width:14mm"><col style="width:62mm"><col style="width:9mm">' +
'<col style="width:13mm"><col style="width:13mm"><col style="width:13mm"><col style="width:13mm"><col style="width:16mm"><col style="width:17mm"></colgroup>' +
'<thead><tr><th>CÓDIGO</th><th>PROFISSÃO</th><th>UN.</th><th>A %</th><th>B %</th><th>C %</th><th>D %</th><th>TOTAL %</th><th>APLICADO %</th></tr></thead><tbody>';
ub.profissoes.forEach(function (zb) {
yb += '<tr>' + ma(i(f(zb.codigo))) + ma(i(f(zb.descricao))) + ma(i(f(zb.unidade))) + ka(n(zb.A)) + ka(n(zb.B)) + ka(n(zb.C)) + ka(n(zb.D)) +
ka(n(zb.total)) + ka(n(zb.media_movel)) + '</tr>';
});
return yb + '</tbody></table>';
}
function Qa(ub) {
if (!ub || ub.formato !== "horista_mensalista") return "formato desconhecido";
if (ub.desonerado !== true && ub.desonerado !== false) return "regime (desonerado ou não) não informado";
var vb = ["horista", "mensalista"], wb = ["A", "B", "C", "D", "E"], xb, yb, zb;
for (xb = 0; xb < 2; xb++) {
var Ab = ub[vb[xb]], Bb = {}, Cb = {}, Db = {}, Eb = 0;
if (!Ab || !Array.isArray(Ab.linhas) || !Ab.linhas.length) return "a lista " + vb[xb] + " veio sem linhas";
if (!Ab.totais || typeof Ab.geral !== "number" || !isFinite(Ab.geral)) return "a lista " + vb[xb] + " veio sem os totais";
for (yb = 0; yb < Ab.linhas.length; yb++) {
var Fb = Ab.linhas[yb];
if (!(Fb && /^[A-E]\d+$/.test(f(Fb.codigo)) && f(Fb.descricao) && typeof Fb.valor === "number" && isFinite(Fb.valor) && Fb.valor >= 0)) return "linha sem código, descrição ou valor na lista " + vb[xb] + (Fb && f(Fb.codigo) ? " (" + f(Fb.codigo) + ")" : "");
if (Db[f(Fb.codigo)]) return "código " + f(Fb.codigo) + " repetido na lista " + vb[xb];
Db[f(Fb.codigo)] = true;
var Gb = f(Fb.codigo).charAt(0);
Bb[Gb] = (Bb[Gb] || 0) + Fb.valor; Cb[Gb] = (Cb[Gb] || 0) + 1;
}
for (zb = 0; zb < wb.length; zb++) {
var Hb = Ab.totais[wb[zb]];
if (wb[zb] === "E" && Bb.E == null && !Object.prototype.hasOwnProperty.call(Ab.totais, "E")) continue;
if (Bb[wb[zb]] == null) return "a lista " + vb[xb] + " veio sem itens do grupo " + wb[zb];
if (typeof Hb !== "number" || !isFinite(Hb)) return "a lista " + vb[xb] + " veio sem o total do grupo " + wb[zb];
if (Math.abs(Bb[wb[zb]] - Hb) > Math.max(0.02, 0.005 * Cb[wb[zb]])) return "grupo " + wb[zb] + " da lista " + vb[xb] + ", soma dos itens " + k(Bb[wb[zb]], 2) + "% difere do total " + k(Hb, 2) + "%";
Eb += Hb;
}
if (Math.abs(Eb - Ab.geral) > 0.02) return "lista " + vb[xb] + ", soma dos grupos A–E " + k(Eb, 2) + "% difere do total " + k(Ab.geral, 2) + "%";
}
return "";
}
function Ra(ub) {
var vb = "";
ub.listas.forEach(function (wb, xb) {
vb += '<p class="ld-ext" style="font-style:normal;margin-top:2mm"><b>' + i(f(wb.titulo) || (xb ? "Mensalista" : "Horista")) + '</b></p>' +
'<table class="ld-t ld-split" style="width:150mm;margin:0 auto"><colgroup><col style="width:14mm"><col style="width:116mm"><col style="width:20mm"></colgroup>' +
'<thead><tr><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
var yb = ["A", "B", "C", "D", "E"].filter(function (zb) { return zb !== "E" || (wb.totais && wb.totais.E != null); });
yb.forEach(function (zb) {
vb += '<tr class="et kn"><td colspan="3">GRUPO ' + zb + '</td></tr>';
wb.linhas.forEach(function (Ab) { if (f(Ab.codigo).charAt(0) === zb) vb += '<tr>' + ma(i(f(Ab.codigo))) + ma(i(f(Ab.descricao))) + ka(n(Ab.valor)) + '</tr>'; });
vb += '<tr class="gr"><td></td><td>TOTAL GRUPO ' + zb + '</td>' + ka(n(wb.totais[zb])) + '</tr>';
});
vb += '<tr class="gr"><td></td><td>TOTAL (' + yb.join(" + ") + ')</td>' + ka(n(wb.geral)) + '</tr></tbody></table>';
});
return vb;
}
function Sa(ub) {
var vb = Array.isArray(ub.profissoes) ? ub.profissoes : [];
return vb.length > 0 && (ub.desonerado === true || ub.desonerado === false) && vb.every(function (wb) {
return wb && f(wb.codigo) && ["A", "B", "C", "D", "total", "media_movel"].every(function (xb) { return typeof wb[xb] === "number" && isFinite(wb[xb]); });
});
}
function Ta(ub) {
var vb = '<table class="ld-t ld-split" style="width:150mm;margin:0 auto"><colgroup><col style="width:14mm"><col style="width:96mm"><col style="width:20mm"><col style="width:20mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>HORISTA %</th><th>MENSALISTA %</th></tr></thead><tbody>';
ub.grupos.forEach(function (wb) {
vb += '<tr class="et kn"><td colspan="4">GRUPO ' + wb.grupo + '</td></tr>';
wb.linhas.forEach(function (xb) {
var yb = '<span class="ld-p0">PENDÊNCIA</span>';
vb += '<tr' + (xb.diferenca ? ' style="color:#c00000"' : '') + '>' + ma(i(xb.codigo)) + ma(i(xb.descricao)) +
ka(xb.horistaNL ? yb : n(xb.horista)) + ka(xb.mensalistaNI ? 'Não incide' : (xb.mensalistaNL ? yb : n(xb.mensalista))) + '</tr>';
});
vb += '<tr class="gr"><td></td><td>TOTAL GRUPO ' + wb.grupo + '</td>' + ka(n(wb.horista)) + ka(n(wb.mensalista)) + '</tr>';
});
vb += '</tbody></table>';
return vb + '<p class="ld-ext" style="font-style:normal"><b>' + (ub.grupos.length > 4 ? 'A + B + C + D + E' : 'A + B + C + D') + ' = ' + i(n(ub.total.horista)) + ' (horista)  /  ' + i(n(ub.total.mensalista)) + ' (mensalista)</b></p>';
}
function Ua(ub) {
var vb = ub.regimeSabido ? (ub.desonerado ? "desonerado" : "não desonerado") : null;
var wb = ub.origem, xb = ub.tabelaFonte, yb = ub.totaisOrgao, zb;
if (wb && wb.tipo === "sinapi") {
return 'SINAPI oficial ' + i(wb.uf) + ', ' + (wb.regime === "desonerado" ? 'desonerado' : 'não desonerado') + ', vigência ' + i(N(wb.competencia)) +
(wb.padrao ? '' : ' (escolhida pela empresa no lugar da tabela do edital)') + '; totais da tabela: horista ' + i(n(ub.total.horista)) + ', mensalista ' + i(n(ub.total.mensalista)) + '.';
}
if (wb && wb.tipo === "empresa") {
return 'Tabela de encargos sociais da empresa' + (wb.regime ? ', ' + (wb.regime === "desonerado" ? 'desonerado' : 'não desonerado') : ', regime de desoneração não confirmado') +
(wb.padrao ? '' : ' (escolhida pela empresa no lugar da tabela do edital)') + '; totais da tabela: horista ' + i(n(ub.total.horista)) + ', mensalista ' + i(n(ub.total.mensalista)) + '.';
}
if (!wb && xb && xb.base && xb.base !== "SINAPI") {
zb = i(xb.fonte) + ', ' + (vb || 'regime não confirmado');
if (yb && yb.diverge) zb += '; ATENÇÃO: os totais publicados pelo órgão (horista ' + i(n(yb.horista)) + ', mensalista ' + i(n(yb.mensalista)) + ') diferem desta tabela';
else if (yb) zb += '; os totais conferem com os publicados pelo órgão: horista ' + i(n(yb.horista)) + ', mensalista ' + i(n(yb.mensalista));
else zb += '; totais da tabela: horista ' + i(n(ub.total.horista)) + ', mensalista ' + i(n(ub.total.mensalista));
return zb + '.';
}
var Ab = wb ? { uf: wb.uf, vig: wb.competencia, fonte: wb.fonte, regime: wb.regime === "desonerado" ? "desonerado" : "não desonerado" }
: (xb ? { uf: xb.uf, vig: xb.vigencia, fonte: xb.fonte, regime: vb } : null);
if (!Ab) return (vb ? 'Regime ' + vb + ', conforme a tabela do órgão.' : 'Regime de desoneração não confirmado, conforme a tabela do órgão.');
var Bb = /[óo]rg[ãa]o/i.test(f(Ab.fonte)) && !/SINAPI/i.test(f(Ab.fonte));
zb = Bb ? i(Ab.fonte) + ', ' + (Ab.regime || 'regime não confirmado') : 'Tabela SINAPI' + (Ab.uf ? ' – ' + i(Ab.uf) : '') + ', ' + (Ab.regime || 'regime não confirmado') + (Ab.vig ? ', vigência ' + i(N(Ab.vig)) : '') + (Ab.fonte ? ' (' + i(Ab.fonte) + ')' : '');
if (yb && yb.diverge) zb += '; ATENÇÃO: os totais publicados pelo órgão (horista ' + i(n(yb.horista)) + ', mensalista ' + i(n(yb.mensalista)) + ') diferem desta tabela';
else if (yb) zb += '; os totais conferem com os publicados pelo órgão: horista ' + i(n(yb.horista)) + ', mensalista ' + i(n(yb.mensalista));
else zb += '; totais da tabela: horista ' + i(n(ub.total.horista)) + ', mensalista ' + i(n(ub.total.mensalista));
return zb + '.';
}
function Va(ub) {
ub = f(ub);
return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(ub) ? ub : "";
}
function Wa(ub) {
var vb = ub.emp, wb = Va(vb.timbradoTopo), xb = Va(vb.timbradoFundo), yb = "";
if (wb) yb += '.ld-bg-topo{background-image:url("' + wb + '")}';
if (xb) yb += '.ld-bg-fundo{background-image:url("' + xb + '")}';
if (Xa(ub)) yb += '.ld-bg-pagina{background-image:url("' + Va(vb.timbradoPagina) + '")}';
return yb;
}
function Xa(ub) {
var vb = ub && ub.emp, wb = vb && vb.timbradoMargens;
return !!(vb && Va(vb.timbradoPagina) && wb && isFinite(Number(wb.topo_cm)) && isFinite(Number(wb.base_cm)));
}
function Ya(ub) {
var vb = ub.emp, wb = ub.cab;
if (vb.semIdentificacao === true) {
var xb = '<div class="ld-id"><b>REF.:</b> ' + i(wb.refCab) + '<br><b>CIDADE:</b> ' + i(wb.cidade) + '<br><b>Data de Abertura:</b> ' + ha(wb.abertura, "data de abertura da sessão") + '<br><b>OBJETO:</b> ' + ha(wb.objeto, "objeto") + '</div>';
return '<template class="ld-tpl" data-n="hd-big"><div class="ld-hd big"></div></template>' +
'<template class="ld-tpl" data-n="hd-std"><div class="ld-hd">' + xb + '</div></template>' +
'<template class="ld-tpl" data-n="rod"><div class="ld-rod"><div class="pag">Página {{pag}} de {{tot}}</div></div></template>' +
'<template class="ld-tpl" data-n="wm"></template>';
}
var yb = !vb.timbradoTopo ? '<span class="ld-p0">[PREENCHER: timbrado (logo)]</span>'
: (Va(vb.timbradoTopo) ? '<div class="ld-logo ld-logo-bg ld-bg-topo"></div>' : '<img class="ld-logo" src="' + i(vb.timbradoTopo) + '" alt="">');
var zb = !vb.timbradoFundo ? '' : (Va(vb.timbradoFundo) ? '<div class="ld-wm ld-wm-bg ld-bg-fundo"></div>' : '<img class="ld-wm" src="' + i(vb.timbradoFundo) + '" alt="">');
var Ab = '<div class="ld-id"><b>REF.:</b> ' + i(wb.refCab) + '<br><b>CIDADE:</b> ' + i(wb.cidade) + '<br><b>Data de Abertura:</b> ' + ha(wb.abertura, "data de abertura da sessão") + '<br><b>OBJETO:</b> ' + ha(wb.objeto, "objeto") + '</div>';
var Bb = '<div><b>' + ha(vb.nome, "razão social") + '</b>' + ha(vb.socioNome, "nome do sócio administrador") + '<br>' + ha(vb.socioCargo, "cargo do sócio") + '</div>' +
'<div><b>' + ha(vb.rtNome, "nome do responsável técnico") + '</b>Responsável Técnico<br>' + ia(vb) + '</div>';
var Cb = '<div>' + ha(vb.nome, "razão social") + ' CNPJ ' + ha(vb.cnpj, "CNPJ") + '<br>' + ha(vb.endereco, "endereço") + '<br>Fone: ' + ha(vb.telefone, "telefone") + ' / E-mail: ' + ha(vb.email, "e-mail") + '</div><div class="pag">Página {{pag}} de {{tot}}</div>';
if (Xa(ub)) {
return '<template class="ld-tpl" data-n="tpbg"><div class="ld-tpbg ld-bg-pagina"></div></template>' +
'<template class="ld-tpl" data-n="hd-std"><div class="ld-hd">' + Ab + '</div></template>' +
'<template class="ld-tpl" data-n="ass"><div class="ld-ass">' + Bb + '</div></template>' +
'<template class="ld-tpl" data-n="rod"><div class="ld-rod"><div class="pag">Página {{pag}} de {{tot}}</div></div></template>';
}
return '<template class="ld-tpl" data-n="hd-big"><div class="ld-hd big">' + yb + '</div></template>' +
'<template class="ld-tpl" data-n="hd-std"><div class="ld-hd">' + Ab + yb + '</div></template>' +
'<template class="ld-tpl" data-n="ass"><div class="ld-ass">' + Bb + '</div></template>' +
'<template class="ld-tpl" data-n="rod"><div class="ld-rod">' + Cb + '</div></template>' +
'<template class="ld-tpl" data-n="wm">' + zb + '</template>';
}
function Za(ub, vb) {
var wb = function (Fb) { return !(vb && vb[Fb] === false); };
var xb = 0;
var yb = function (Fb) { xb++; return Fb.replace('<div class="ld-tit">', '<div class="ld-tit">' + xb + '. '); };
var zb = (ub.cartaDoEdital || !wb("carta") ? "" : oa(ub));
if (wb("sintetico")) zb += yb(sa(ub));
if (wb("resumoEtapas")) zb += yb(ra(ub));
if (wb("custosItem")) zb += ta(ub);
if (wb("analitico")) zb += yb(xa(ub));
if (wb("composicoesProprias")) zb += ya(ub);
if (wb("auxiliares")) zb += yb(za(ub));
if (wb("cronograma")) zb += yb(Da(ub));
if (wb("bdi")) zb += yb(Ma(ub));
if (wb("encargos")) zb += yb(Oa(ub));
var Ab = (vb && vb.consumoInsumos !== undefined) ? vb.consumoInsumos !== false : wb("quantitativos");
if (wb("quantitativos") || Ab) zb += Aa(ub, wb("quantitativos"), Ab);
zb += (wb("curvaAbc") ? Ba(ub) : "");
var Bb = '';
if (Xa(ub)) {
var Cb = function (Fb) { return String(+(Number(Fb) * 10).toFixed(2)); };
var Db = ub.emp.timbradoMargens, Eb = (Db.livre_ate_cm === null || Db.livre_ate_cm === undefined || Db.livre_ate_cm === "") ? "" : Cb(Db.livre_ate_cm);
Bb = ' data-tp-top="' + Cb(Db.topo_cm) + '" data-tp-base="' + Cb(Db.base_cm) + '" data-tp-livre="' + Eb + '"';
}
return '<div class="ld-raiz rel-doc' + (Bb ? ' ld-tp' : '') + '"' + Bb + '><style>' + ga + Wa(ub) + '</style><div class="ld-fonte">' + zb + '</div>' + Ya(ub) + '<div class="ld-paginas"></div></div>';
}
function _a(ub, vb, wb) {
var xb = ba(ub, vb, wb);
if (!xb.ok) return xb;
return { ok: true, html: Za(xb.dados, wb && wb.secoes), dados: xb.dados, pendencias: xb.pendencias };
}
function $a(ub) {
var vb = ub.ownerDocument;
var wb = ub.querySelector(".ld-fonte"), xb = ub.querySelector(".ld-paginas");
if (!wb || !xb) return 0;
var yb = {};
[].slice.call(ub.querySelectorAll("template.ld-tpl")).forEach(function (Ib) { yb[Ib.getAttribute("data-n")] = Ib.innerHTML; });
var zb = 0;
var Ab = ub.classList.contains("ld-tp");
function Bb() {
var Ib = function (Vb) { return Vb * 25.4 / 96; };
var Jb = Ab ? Number(ub.getAttribute("data-tp-top")) || 36 : 0;
var Kb = Ab ? Number(ub.getAttribute("data-tp-base")) || 27 : 0;
var Lb = Ab ? Number(ub.getAttribute("data-tp-livre")) : 0;
var Mb = Ab && isFinite(Lb) && Lb > 0 && ub.getAttribute("data-tp-livre") !== "";
var Nb = ub.style;
if (Ab) { Nb.setProperty("--tp-top", Jb + "mm"); Nb.setProperty("--tp-base", Kb + "mm"); }
var Ob = Ab ? (Mb ? 9 : Jb + 1) : 8;
Nb.setProperty("--ld-hd-top", Ob + "mm");
if (Ab) Nb.setProperty("--ld-id-w", (Mb ? Math.max(40, Lb - 12 - 4) : 186) + "mm");
var Pb = vb.createElement("div");
Pb.className = "ld-pg"; Pb.setAttribute("data-t", "corpo"); Pb.innerHTML = yb["hd-std"] || "";
xb.appendChild(Pb);
try {
var Qb = Pb.querySelector(".ld-id");
if (!Qb) return;
var Rb = Ib(Qb.getBoundingClientRect().height);
var Sb = Ab ? 24 : 26;
if (Rb > Sb) { ub.classList.add("ld-id-peq"); Rb = Ib(Qb.getBoundingClientRect().height); }
var Tb = Ab ? Rb : Math.max(26, Rb);
Nb.setProperty("--ld-hd-h", Math.ceil(Tb * 10) / 10 + "mm");
var Ub = Ab ? (Mb ? Math.max(Jb + 2, Ob + Tb + 3) : Ob + Tb + 3) : Math.max(36, Ob + Tb + 2);
Nb.setProperty("--ld-corpo-top", Math.ceil(Ub * 10) / 10 + "mm");
} finally { xb.removeChild(Pb); }
}
try { Bb(); } catch (Ib) {}
function Cb(Ib, Jb) {
zb++;
var Kb = vb.createElement("div");
var Lb = Ib === "carta" ? (Jb === 0 ? "cartaA" : "cartaB") : "corpo";
Kb.className = "ld-pg"; Kb.setAttribute("data-t", Lb); Kb.setAttribute("data-sec", String(Gb));
var Mb = yb["hd-std"];
Kb.innerHTML = (Ab ? (yb.tpbg || "") : (yb.wm || "")) + (Mb || "") + '<div class="ld-corpo"></div>' + (yb.ass || "") + (yb.rod || "").replace("{{pag}}", String(zb));
xb.appendChild(Kb);
return { pg: Kb, corpo: Kb.querySelector(".ld-corpo") };
}
function Db(Ib) { return Ib.scrollHeight <= Ib.clientHeight + 1; }
function Eb(Ib) {
var Jb = Ib.cloneNode(false);
var Kb = Ib.querySelector("colgroup"), Lb = Ib.tHead;
if (Kb) Jb.appendChild(Kb.cloneNode(true));
if (Lb) Jb.appendChild(Lb.cloneNode(true));
Jb.appendChild(vb.createElement("tbody"));
return Jb;
}
var Fb = [];
var Gb = 0;
[].slice.call(wb.children).forEach(function (Ib) {
Gb++;
var Jb = Ib.getAttribute("data-tipo"), Kb = 0, Lb = Cb(Jb, Kb++);
var Mb = Lb.corpo;
var Nb = "";
function Ob() { var Tb = Cb(Jb, Kb++); Mb = Tb.corpo; return Tb; }
function Pb(Tb) {
Ob();
if (Nb && !Tb.some(function (Vb) { return Vb.getAttribute && Vb.getAttribute("data-itt") === "1"; })) {
var Ub = vb.createElement("div");
Ub.className = "ld-itt"; Ub.setAttribute("data-kn", "1");
Ub.textContent = Nb + " (continuação)";
Mb.appendChild(Ub);
}
Tb.forEach(function (Vb) { Mb.appendChild(Vb); });
}
function Qb() {
var Tb = [];
while (Mb.lastElementChild && Mb.lastElementChild.getAttribute("data-kn") === "1" && Mb.children.length > 1) {
Tb.unshift(Mb.lastElementChild); Mb.removeChild(Mb.lastElementChild);
}
return Tb;
}
function Rb(Tb) {
var Ub = [].slice.call(Tb.tBodies[0].rows), Vb = Eb(Tb), Wb = Vb.tBodies[0];
Mb.appendChild(Vb);
Ub.forEach(function (_b) {
Wb.appendChild(_b);
if (Db(Mb)) return;
var $b = [_b];
Wb.removeChild(_b);
while (Wb.rows.length && Wb.rows[Wb.rows.length - 1].classList.contains("kn")) {
$b.unshift(Wb.rows[Wb.rows.length - 1]); Wb.removeChild(Wb.rows[Wb.rows.length - 1]);
}
var ac = !Wb.rows.length, bc = [];
if (ac) { Mb.removeChild(Vb); bc = Qb(); }
if (ac && !Mb.children.length && !bc.length) {
Mb.appendChild(Vb); $b.forEach(function (cc) { Wb.appendChild(cc); });
Xb($b[$b.length - 1]);
return;
}
Pb(bc);
Vb = Eb(Tb); Wb = Vb.tBodies[0]; Mb.appendChild(Vb);
$b.forEach(function (cc) { Wb.appendChild(cc); });
if (!Db(Mb)) Xb($b[$b.length - 1]);
});
function Xb(_b) {
var $b = 0;
while (!Db(Mb) && $b++ < 60) {
var ac = null, bc = 0, cc = -1;
[].slice.call(_b.cells).forEach(function (jc, kc) { var lc = String(jc.textContent || "").length; if (lc > bc) { bc = lc; ac = jc; cc = kc; } });
if (!ac) return;
var dc = Yb(ac);
if (dc.length < 2) return;
var ec = 1, fc = dc.length - 1, gc = 0;
while (ec <= fc) {
var hc = (ec + fc) >> 1;
ac.innerHTML = Zb(dc.slice(0, hc));
if (Db(Mb)) { gc = hc; ec = hc + 1; } else fc = hc - 1;
}
if (!gc) { ac.innerHTML = Zb(dc); return; }
ac.innerHTML = Zb(dc.slice(0, gc));
var ic = _b.cloneNode(true);
[].slice.call(ic.cells).forEach(function (jc, kc) { if (kc !== cc) jc.innerHTML = ""; });
ic.cells[cc].innerHTML = Zb(dc.slice(gc));
ic.classList.remove("kn");
Pb([]);
Vb = Eb(Tb); Wb = Vb.tBodies[0]; Mb.appendChild(Vb);
Wb.appendChild(ic);
_b = ic;
}
}
function Yb(_b) {
var $b = [];
(function ac(bc) {
[].slice.call(bc.childNodes).forEach(function (cc) {
if (cc.nodeType === 3) {
String(cc.nodeValue).split(/\s+/).forEach(function (dc) {
if (!dc) return;
for (var ec = 0; ec < dc.length; ec += 40) $b.push({ t: dc.slice(ec, ec + 40), g: ec > 0 });
});
} else if (cc.nodeType === 1) {
if (cc.tagName === "BR") $b.push({ br: true }); else ac(cc);
}
});
})(_b);
return $b;
}
function Zb(_b) {
var $b = "";
_b.forEach(function (ac, bc) {
if (ac.br) { $b += "<br>"; return; }
var cc = String(ac.t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
$b += (bc > 0 && !ac.g && !_b[bc - 1].br ? " " : "") + cc;
});
return $b;
}
if (Tb.parentNode === Ib) Ib.removeChild(Tb);
}
function Sb(Tb) {
if (Tb.classList.contains("ld-tit") || Tb.classList.contains("ld-sub")) Tb.setAttribute("data-kn", "1");
if (Tb.getAttribute("data-nova") === "1" && Mb.children.length) Pb([]);
if (Tb.tagName === "TABLE" && Tb.classList.contains("ld-split")) { Rb(Tb); return; }
Mb.appendChild(Tb);
if (Db(Mb)) return;
if (Mb.children.length > 1) {
Mb.removeChild(Tb);
var Ub = Qb();
Pb(Ub);
Mb.appendChild(Tb);
if (Db(Mb)) return;
}
if (Tb.classList.contains("ld-it") && Tb.children.length > 1) {
Mb.removeChild(Tb);
var Vb = [].slice.call(Tb.children);
Nb = Tb.getAttribute("data-cont") || String((Tb.firstElementChild && Tb.firstElementChild.textContent) || "").split(/\s+/).slice(0, 2).join(" ");
var Wb = Vb.filter(function (Yb) { return Yb.classList && Yb.classList.contains("ld-itv"); });
if (Wb.length > 1) {
var Xb = vb.createElement("div"); Xb.className = "ld-itvs";
Tb.insertBefore(Xb, Wb[0]);
Wb.forEach(function (Yb) { Xb.appendChild(Yb); });
Vb = [].slice.call(Tb.children);
}
Vb.forEach(function (Yb, Zb) {
if (Yb.tagName === "TABLE" && Yb.classList.contains("ld-t")) {
Yb.classList.add("ld-split");
var _b = Yb.tBodies[0] ? Yb.tBodies[0].rows : [];
if (_b.length > 1) _b[_b.length - 2].classList.add("kn");
}
if (Zb === 0) { Yb.setAttribute("data-kn", "1"); Yb.setAttribute("data-itt", "1"); }
Sb(Yb);
});
Nb = "";
return;
}
Fb.push("um bloco (" + String(Tb.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60) + ") é mais alto que a folha");
}
[].slice.call(Ib.children).forEach(Sb);
});
ub.removeChild(wb);
[].slice.call(ub.querySelectorAll("template.ld-tpl")).forEach(function (Ib) { Ib.parentNode.removeChild(Ib); });
[].slice.call(xb.querySelectorAll(".pag")).forEach(function (Ib) { Ib.innerHTML = Ib.innerHTML.replace("{{tot}}", String(zb)); });
var Hb = {};
[].slice.call(xb.querySelectorAll(".ld-pg")).forEach(function (Ib) {
var Jb = Ib.getAttribute("data-t");
if (Jb === "cartaA" || Jb === "cartaB") return;
var Kb = Ib.querySelector(".ld-ass");
if (!Kb) return;
var Lb = Ib.getAttribute("data-sec") || "0";
if (Hb[Lb]) Hb[Lb].parentNode.removeChild(Hb[Lb]);
Hb[Lb] = Kb;
});
[].slice.call(xb.querySelectorAll(".ld-corpo")).forEach(function (Ib, Jb) {
if (Ib.scrollHeight > Ib.clientHeight + 1) Fb.push("a folha " + (Jb + 1) + " tem conteúdo que não cabe (" + (Ib.scrollHeight - Ib.clientHeight) + " px a mais)");
});
if (Fb.length) throw new Error("O documento sairia cortado: " + Fb.slice(0, 3).join("; ") + (Fb.length > 3 ? " e mais " + (Fb.length - 3) : "") + ".");
return zb;
}
function ab(ub, vb) {
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + i(vb || "Proposta") + '</title>' +
'<style>html,body{margin:0;padding:0;background:#fff}@media screen{body{background:#5b6b7b;padding:10px 0}}</style></head><body>' + ub + '</body></html>';
}
var bb = [
{ id: "carta", rotulo: "Carta-proposta", padrao: true },
{ id: "sintetico", rotulo: "Planilha orçamentária", padrao: true },
{ id: "resumoEtapas", rotulo: "Resumo por etapa", padrao: true },
{ id: "custosItem", rotulo: "Custo por item (material, mão de obra e equipamento)", padrao: false, aviso: "O item 7.20 do edital pede o custo de material, mão de obra e equipamento por item." },
{ id: "analitico", rotulo: "Composições de preços unitários", padrao: true },
{ id: "composicoesProprias", rotulo: "Composições próprias", padrao: true },
{ id: "auxiliares", rotulo: "Composições auxiliares", padrao: true },
{ id: "cronograma", rotulo: "Cronograma físico-financeiro", padrao: true },
{ id: "bdi", rotulo: "Composição do BDI", padrao: true },
{ id: "encargos", rotulo: "Encargos sociais", padrao: true },
{ id: "quantitativos", rotulo: "Detalhamento dos quantitativos", padrao: false },
{ id: "consumoInsumos", rotulo: "Consumo de insumos por serviço", padrao: false },
{ id: "curvaAbc", rotulo: "Curva ABC", padrao: false }
];
function cb() { return bb.map(function (ub) { return { id: ub.id, rotulo: ub.rotulo, padrao: ub.padrao, aviso: ub.aviso || "" }; }); }
function db() { var ub = {}; bb.forEach(function (vb) { ub[vb.id] = vb.padrao; }); return ub; }
function eb(ub) {
var vb = ub && ub.licitante;
return vb ? f(vb.cnpj).replace(/\D+/g, "") : "";
}
function fb(ub) {
var vb = {};
if (ub && ub.ativo) vb.custosItem = true;
return vb;
}
function gb(ub, vb, wb) {
var xb = db(), yb = ub && ub.pacoteSecoes;
if (!hb(ub, vb)) { Object.keys(wb || {}).forEach(function (Ab) { if (wb[Ab] && Ab in xb) xb[Ab] = true; }); return xb; }
function zb(Ab) {
if (!Ab || typeof Ab !== "object") return;
Object.keys(xb).forEach(function (Bb) { if (typeof Ab[Bb] === "boolean") xb[Bb] = Ab[Bb]; });
}
if (yb && typeof yb === "object") { zb(yb.conta); if (vb && yb.porLicitante) zb(yb.porLicitante[vb]); }
return xb;
}
function hb(ub, vb) {
var wb = ub && ub.pacoteSecoes;
return !!(wb && typeof wb === "object" && ((wb.conta && typeof wb.conta === "object") || (vb && wb.porLicitante && typeof wb.porLicitante === "object" && wb.porLicitante[vb])));
}
function ib(ub, vb, wb) {
if (!ub || typeof ub !== "object") return ub;
var xb = (ub.pacoteSecoes && typeof ub.pacoteSecoes === "object") ? ub.pacoteSecoes : {}, yb = {};
bb.forEach(function (zb) { yb[zb.id] = wb && typeof wb[zb.id] === "boolean" ? wb[zb.id] : zb.padrao; });
if (vb) { xb.porLicitante = (xb.porLicitante && typeof xb.porLicitante === "object") ? xb.porLicitante : {}; xb.porLicitante[vb] = yb; }
else xb.conta = yb;
ub.pacoteSecoes = xb;
return ub;
}
function jb(ub) {
var vb = {};
bb.forEach(function (wb) { if (ub && ub[wb.id] === false) vb[wb.id] = false; });
return vb;
}
var kb = "AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO".split(" ");
function lb(ub) {
var vb = f(ub && ub.uf).toUpperCase(), wb = vb ? "orcamento" : "";
if (!vb) {
var xb = /(?:^|[^A-Z])([A-Z]{2})\s*$/.exec(g(f(ub && ub.obra && ub.obra.local)).toUpperCase());
if (xb && kb.indexOf(xb[1]) >= 0) { vb = xb[1]; wb = "obra"; }
}
return { uf: vb, origem: wb };
}
function mb(ub, vb) {
if (vb && (vb.desonerado === true || vb.desonerado === false)) return vb.desonerado;
if (ub && (ub.desonerado === true || ub.desonerado === false)) return ub.desonerado;
return null;
}
function nb(ub, vb) {
var wb = b("EncargosTab"), xb = lb(ub).uf, yb = mb(ub, vb), zb = [], Ab = null;
if (!xb) zb.push("a UF do orçamento");
if (yb === null) zb.push("o regime (desonerado ou não desonerado) do orçamento");
if (!zb.length) {
Ab = wb && wb.maisRecente ? wb.maisRecente(xb, yb === true ? "desonerado" : "nao_desonerado") : null;
if (!Ab) zb.push("a tabela SINAPI de " + xb + " (" + (yb === true ? "desonerado" : "não desonerado") + ") na base");
}
return { tab: Ab, uf: xb, regime: yb, falta: zb };
}
function ob(ub, vb) { return eb(ub) || f(vb && (vb.cnpj || vb._chaveEncargos)).replace(/\D+/g, ""); }
function pb(ub, vb) {
var wb = ub && typeof ub === "object" ? ub : null, xb = wb && vb && wb.porLicitante && wb.porLicitante[vb];
if (!xb || typeof xb !== "object" || !xb.valores || typeof xb.valores !== "object") return null;
var yb = {}, zb = 0;
Object.keys(xb.valores).forEach(function (Ab) {
var Bb = xb.valores[Ab];
if (!Bb || typeof Bb !== "object") return;
var Cb = Number(Bb.horista), Db = Number(Bb.mensalista);
if (!isFinite(Cb) || !isFinite(Db) || Cb < 0 || Db < 0 || Cb > 200 || Db > 200) return;
yb[Ab] = { horista: Cb, mensalista: Db }; zb++;
});
return zb ? { valores: yb, atualizado: f(xb.atualizado) } : null;
}
function qb(ub, vb, wb, xb) {
if (!ub || typeof ub !== "object" || !vb) return ub;
var yb = (ub.encargosEmpresa && typeof ub.encargosEmpresa === "object") ? ub.encargosEmpresa : {};
yb.porLicitante = (yb.porLicitante && typeof yb.porLicitante === "object") ? yb.porLicitante : {};
var zb = {};
Object.keys(wb || {}).forEach(function (Ab) { zb[Ab] = { horista: Number(wb[Ab].horista) || 0, mensalista: Number(wb[Ab].mensalista) || 0 }; });
yb.porLicitante[vb] = { valores: zb, atualizado: f(xb) };
ub.encargosEmpresa = yb;
return ub;
}
function rb(ub) { var vb = /^(\d{4})-(\d{2})-(\d{2})/.exec(f(ub)); return vb ? vb[3] + "/" + vb[2] + "/" + vb[1] : f(ub); }
function sb(ub, vb) {
var wb = [];
bb.forEach(function (xb) { if (xb.aviso && ub && ub[xb.id] === false && (!vb || vb[xb.id])) wb.push('Seção "' + xb.rotulo + '" desligada. ' + xb.aviso); });
return wb;
}
var tb = {
montar: ba, html: Za, gerar: _a, pendencias: fa, paginar: $a, documento: ab,
elaborarCronograma: aa, empresaDoCertame: X, anonimizar: Y, temLicitante: W, conferirEdital: da,
baseDe: I, regimeProjeto: H, parseEncargos: O, parseBdi: R, quadroBdi: Fa, formulaBdiPadrao: Ga, conferirValores: ea,
css: ga,
secoesPacote: cb, secoesPadraoPacote: db, chaveLicitante: eb, secoesDoPacote: gb, secoesExigidas: fb, temEscolhaPacote: hb,
gravarSecoesPacote: ib, secoesParaGerar: jb, avisosDeSecoes: sb,
ufDoOrcamento: lb, regimeDoOrcamento: mb, sinapiDaEscolha: nb, chaveEncargos: ob,
encargosEmpresaDe: pb, gravarEncargosEmpresa: qb,
_util: { fmt: k, R: l, norm: q, parecido: s, arr: j, prazoExt: B, diasDoTexto: C, objetoDaCarta: E, dataExtensoUpper: z }
};
a.LicitacaoDocs = tb;
if (typeof module !== "undefined" && module.exports) module.exports = tb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
