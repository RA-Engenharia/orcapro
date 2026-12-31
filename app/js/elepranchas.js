/*RA:2f5f2ae0b1112fcf93ffb52570a7d765:44a6f9c578e3a5eda35c6707a5993465*/
(function (a) {
"use strict";
function b(wb, xb) { if (a[wb]) return a[wb]; if (typeof require === "function") { try { return require(xb); } catch (yb) {} } return null; }
function c() { return b("Prancha", "./prancha.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
var e = "QGBT";
function f() { return b("EleTabelas", "./eletabelas.js"); }
function g() { return b("SvgPdf", "./svgpdf.js"); }
function h() { return b("BimDxf", "./bimdxf.js"); }
function i(wb) { return Array.isArray(wb) ? wb : []; }
function j(wb) { return wb == null ? "" : String(wb); }
function k(wb) { return typeof wb === "number" && isFinite(wb); }
function l(wb) { return k(wb) ? String(Math.round(wb * 1000) / 1000) : "NaN"; }
function m(wb) { return j(wb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(wb, xb) { if (!k(wb)) return "-"; var yb = Math.pow(10, xb == null ? 2 : xb); return (Math.round(wb * yb) / yb).toFixed(xb == null ? 2 : xb).replace(".", ","); }
function o(wb) { return k(wb) ? String(wb).replace(".", ",") : "-"; }
function p(wb) { return ("0" + wb).slice(-2); }
function q() { var wb = new Date(); return p(wb.getDate()) + "/" + p(wb.getMonth() + 1) + "/" + wb.getFullYear(); }
var r = "RomanS, ISOCPEUR, Arial, Helvetica, sans-serif";
var s = { hPeq: 2.1, h: 2.5, base: 0.76, titulo: 16, vermelho: "#c00000", tb: { padX: 1.4, padY: 1.1, linhaH: 1.4 },
uni: { linha: 8.5, xEnt: 8, wCx: 40, hCx: 13, wDr: 36, wDisj: 26 },
notaLinha: 1.42, notaEntre: 0.7, blocoEntre: 3.5, letraDxf: 0.7, parEx: 5, parAviso: 3 };
var t = [
{ id: "arq", rotulo: "Paredes (arquitetura)", cor: "#3d4147", mm: 0.15, ref: "REF-ARQ", cam: ["ELE-ARQ", "ELE-ARQ-CONTEXTO"] },
{ id: "mov", rotulo: "Móveis e louças", cor: "#a6a6a6", mm: 0.12, ref: "REF-ARQ-MOV", cam: ["ELE-ARQ-MOVEL", "ELE-ARQ-LOUCA"] },
{ id: "arqp", rotulo: "Paredes - contorno", cor: "#4d4d4d", mm: 0.35, ref: "REF-ARQ-PAR", cam: ["ELE-ARQ-PAR"] },
{ id: "teto", rotulo: "Eletroduto no forro/laje", cor: "#4a4a4a", mm: 0.30, ref: "REF-EL-TETO", cam: ["ELE-ELETRODUTO"] },
{ id: "par", rotulo: "Eletroduto na parede", cor: "#1f2328", mm: 0.35, dash: "1.6 0.9", ref: "REF-EL-DIRETA", cam: ["ELE-ELETRODUTO-PAR"] },
{ id: "piso", rotulo: "Eletroduto no piso", cor: "#1f2328", mm: 0.30, dash: "3 0.8 0.6 0.8", ref: "REF-EL-PISO", cam: ["ELE-ELETRODUTO-PISO"] },
{ id: "tom", rotulo: "Tomadas / força", cor: "#1479b8", mm: 0.25, ref: "REF-TOM", cam: ["ELE-PONTO-TOM"] },
{ id: "int", rotulo: "Interruptores", cor: "#14903e", mm: 0.25, ref: "REF-INT", cam: ["ELE-PONTO-INT"] },
{ id: "luz", rotulo: "Pontos de luz", cor: "#1d9db3", mm: 0.25, ref: "REF-LUM", cam: ["ELE-PONTO-LUZ", "ELE-PONTO2"] },
{ id: "qd", rotulo: "Quadro / caixas", cor: "#222222", mm: 0.30, ref: "REF-QD", cam: ["ELE-PONTO"] },
{ id: "fio", rotulo: "Fiação", cor: "#1a1a1a", mm: 0.20, ref: "REF-FIO", cam: ["ELE-COND"] },
{ id: "cham", rotulo: "Chamada da fiação", cor: "#8c9096", mm: 0.13, ref: "REF-CHAMADA", cam: ["ELE-CHAMADA"] },
{ id: "barra", rotulo: "Barramento (unifilar)", cor: "#1f2328", mm: 0.90, ref: "REF-BARRA", cam: ["ELE-BARRA"] }];
function u(wb) { for (var xb = 0; xb < t.length; xb++) if (t[xb].id === wb) return t[xb]; return null; }
var v = u("tom").cor, w = u("int").cor, x = u("luz").cor, y = u("qd").cor;
function z() {
var wb = d(), xb = wb.estilo();
function yb(zb, Ab, Bb, Cb) { xb.camadas[zb] = { mm: Ab, dash: Cb || null, cor: Bb || "#000" }; }
yb("ELE-BARRA", 0.7); yb("ELE-CIRC", 0.35); yb("ELE-SIMBOLO", 0.25); yb("ELE-TEXTO", 0.18); yb("ELE-TABELA", 0.25); yb("ELE-TITULO", 0.35);
yb("ELE-MOLDURA", 0.5); yb("ELE-QD", 0.35, "#000", "6 2"); yb("ELE-ARQ", 0.25, "#6a6a6a"); yb("ELE-ARQ-PAR", 0.5, "#4d4d4d"); yb("ELE-ELETRODUTO", 0.34); yb("ELE-ELETRODUTO-PISO", 0.25, "#000", "3 1.5"); yb("ELE-PONTO", 0.25); yb("ELE-PE", 0.25, "#1B7F3B", "4 1.5"); yb("ELE-PEND", 0.25, s.vermelho, "3 1.5");
yb("ELE-PONTO", 0.25, "#0000ff"); yb("ELE-PONTO2", 0.25); yb("ELE-AREXT", 0.25, "#00b8c8", "3 1.5"); yb("ELE-QUADRO", 0.5); yb("ELE-COND-F", 0.25, "#c62828"); yb("ELE-COND-N", 0.25, "#1e5fc4"); yb("ELE-COND-T", 0.25, "#1f8a3b"); yb("ELE-COND-R", 0.3);
yb("ELE-TABELA-RESUMO", 0.25); yb("ELE-TABELA-CABOS", 0.13, "#b8bec6"); yb("ELE-TABELA-PECAS", 0.13, "#b8bec6"); yb("ELE-TABELA-ELETRODUTOS", 0.13, "#b8bec6"); yb("ELE-TAB-FIO", 0.13, "#b8bec6"); yb("ELE-TAB-FORTE", 0.35, "#1f2328"); yb("ELE-LEGENDA", 0.25); yb("ELE-ENTRADA", 0.35); yb("ELE-COND", 0.25);
t.forEach(function (zb) { zb.cam.forEach(function (Ab) { yb(Ab, zb.mm, zb.cor, zb.dash || null); }); });
["ELE-COND-F", "ELE-COND-N", "ELE-COND-T", "ELE-COND-R"].forEach(function (zb) { xb.camadas[zb].mm = u("fio").mm; });
xb.camadas["MET-TABELA"] = xb.camadas["ELE-TABELA"]; xb.camadas["MET-TITULO"] = xb.camadas["ELE-TITULO"]; xb.camadas["MET-FINA"] = xb.camadas["ELE-TEXTO"];
return xb;
}
function A(wb, xb, yb, zb, Ab, Bb) { wb.linha(xb, yb, zb, Ab, Bb, ' data-cam="' + Bb + '"'); }
function B(wb, xb, yb, zb, Ab, Bb) { wb.ret(xb, yb, zb, Ab, Bb, ' data-cam="' + Bb + '"'); }
function C(wb, xb, yb, zb, Ab, Bb) { Bb = Bb || {}; Bb.attr = (Bb.attr || "") + ' data-cam="' + (Bb.cor ? "ELE-PEND" : "ELE-TEXTO") + '"'; return wb.texto(xb, yb, zb, Ab, Bb); }
var D = [["CIRC.", 0.045], ["DESCRIÇÃO", 0.17], ["TENSÃO / FASES", 0.06], ["PONTOS", 0.04], ["POTÊNCIA (VA)", 0.055], ["IB (A)", 0.045], ["MÉTODO (TAB. 33)", 0.06],
["CIRC. NO ELETRODUTO / FA", 0.07], ["FT", 0.03], ["SEÇÃO F / PE (mm²)", 0.065], ["IZ CORRIGIDA (A)", 0.055], ["DISJUNTOR (A / POLOS)", 0.065], ["DR 30 mA", 0.045], ["L (m)", 0.04], ["QUEDA (%)", 0.045], ["SITUAÇÃO", 0.11]];
function E(wb, xb, yb, zb, Ab, Bb, Cb, Db) {
var Eb = Bb.map(function (Ib) { return Ib[1] * Ab; }), Fb = [yb]; Eb.forEach(function (Ib) { Fb.push(Fb[Fb.length - 1] + Ib); });
var Gb = s.tb;
function Hb(Ib, Jb, Kb) {
var Lb = Ib.map(function (Nb, Ob) { return xb.quebrar(j(Nb), Db, Eb[Ob] - 2 * Gb.padX); }), Mb = Math.max.apply(null, Lb.map(function (Nb) { return Nb.length; }).concat([1])) * Db * Gb.linhaH + 2 * Gb.padY;
Ib.forEach(function (Nb, Ob) {
B(wb, Fb[Ob], zb, Eb[Ob], Mb, "ELE-TABELA");
Lb[Ob].forEach(function (Pb, Qb) { C(wb, Fb[Ob] + Gb.padX, zb + Gb.padY + Db * s.base + Qb * Db * Gb.linhaH, Pb, Db, { peso: Jb ? 0.16 : undefined, cor: Kb && Kb[Ob] ? s.vermelho : undefined }); });
});
zb += Mb;
}
Hb(Bb.map(function (Ib) { return Ib[0]; }), true);
Cb.forEach(function (Ib) { Hb(Ib.cel, Ib.forte, Ib.pend); });
return zb;
}
function F(wb) {
var xb = f(), yb = wb.demanda, zb = yb.entrada;
var Ab = [
"CARGA INSTALADA (ND-5.1): " + n(yb.cargaInstalada_kW, 2) + " kW (iluminação e tomadas " + n(yb.luzTomadas_kW, 2) + " kW)",
"DEMANDA (CEMIG ND-5.1 8.2.3): a = " + (k(yb.luzTomadas_kW) && k(yb.fdLuzTomadas) && wb.criterios && wb.criterios.fpNaoAquecimento && k(wb.criterios.fpNaoAquecimento.valor) ? n(yb.luzTomadas_kW, 2) + " kW × " + n(yb.fdLuzTomadas, 2) + " (FD, Tabela 10) ÷ " + n(wb.criterios.fpNaoAquecimento.valor, 2) + " (kW para kVA) = " + n(yb.a, 2) : n(yb.a, 2) + " (FD " + n(yb.fdLuzTomadas, 2) + ", Tabela 10)") + " · b1 = " + n(yb.b1, 2) + " · b3 = " + n(yb.b3, 2) + " · b4 = " + n(yb.b4, 2) + " · b5 = " + n(yb.b5, 2) + " · c = " + n(yb.c, 2) + " · d = " + n(yb.d, 2) + "  →  D = " + n(yb.demanda_kVA, 2) + " kVA",
yb.tipo ? "FORNECIMENTO: tipo " + yb.tipo + " (" + yb.motivoTipo + ")" : "FORNECIMENTO: não verificado — " + yb.motivoTipo,
zb ? "PADRÃO DE ENTRADA (" + zb.tabela + "): faixa " + zb.faixa + " · disjuntor IEC " + zb.disjuntor_A + " A · cobre " + zb.condutor_mm2 + " mm² · eletroduto PVC " + zb.eletrodutoPVC_mm + " mm · " + zb.hastes + " haste(s) · aterramento Cu nu " + zb.aterramento_mm2 + " mm² · PE " + zb.pe_mm2 + " mm² (mínimos)" : "PADRÃO DE ENTRADA: não verificado"
];
var Bb = [
"DISJUNTOR GERAL: " + (wb.geral.In ? wb.geral.In + " A, " + wb.geral.polos + "P" : "não verificado") + " (IB de demanda " + n(wb.geral.ib, 1) + " A na fase mais carregada)",
"ALIMENTADOR: " + (wb.alimentador.secao ? (wb.fases.fases.length + " fase(s) + N " + o(wb.alimentador.secao) + " mm² + PE " + o(wb.alimentador.pe) + " mm², " + n(wb.alimentador.comprimento, 1) + " m" + (wb.alimentador.provisorio ? " (PROVISÓRIO)" : "") + ", queda " + n(wb.alimentador.dv, 2) + " %") : "não verificado"),
"DR 30 mA: " + (wb.drs.length ? wb.drs.map(function (Cb) { return Cb.id + " " + (Cb.In || "?") + " A " + Cb.polos + "P (" + Cb.circuitos.join(", ") + ")"; }).join(" · ") : "nenhum circuito exige"),
"DPS: " + (wb.dps.exigido ? wb.dps.quantidade + " × classe " + wb.dps.classe + ", Uc " + wb.dps.uc_V + " V, " + (wb.dps.classe === "I" ? "Iimp " + n(wb.dps.iimp_kA, 1) : "In " + wb.dps.in_kA) + " kA (fases + neutro)" : "não exigido pelo critério adotado"),
"QUADRO: " + (wb.quadroModelo ? wb.quadroModelo.espacos + " espaços (" + (wb.quadroModelo.material === "aco" ? "chapa de aço, barramento " + wb.quadroModelo.corrente : "PVC") + ", de embutir) para " + wb.modulos + " módulos com a reserva de " + wb.reserva + " (" + xb.T59.item + ")" :
wb.quadro && wb.quadro.existente && isFinite(wb.quadro.espacos) && wb.quadro.espacos >= wb.modulos ? "quadro do modelo com " + wb.quadro.espacos + " espaços (comporta " + wb.modulos + " módulos com a reserva de " + wb.reserva + ")" :
isFinite(wb.modulos) && wb.modulos > 0 ? wb.modulos + " módulos com a reserva de " + wb.reserva + " — nenhum quadro da SINAPI comporta " + wb.modulos + " espaços: dividir em dois quadros" : "não verificado")
];
return { esq: Ab, dir: Bb };
}
function G(wb) {
var xb = wb.D, yb = wb.geo.area, zb = d(), Ab = f(), Bb = wb.A, Cb = s.hPeq, Db = yb.y + 2;
Db += zb.tituloVista(xb, yb.x + 4, Db, "QUADRO DE CARGAS - " + wb.qdNome, "TABELA - SEM ESCALA") + 2;
var Eb = [], Fb = { va: 0 }, Gb = {};
Bb.circuitos.forEach(function (Qb) {
var Rb = Qb.dim, Sb = Rb.ok && !Qb.semRota.length, Tb = [];
if (!Rb.ok) Tb.push("NÃO ATENDE: " + Rb.motivos.join("; "));
if (Qb.semRota.length) Tb.push("não verificado: falta eletroduto (" + Qb.semRota.length + " ponto(s), L estimado)");
if (i(Qb.pontos).some(function (Ub) { return Bb.existe[Ub] && Bb.existe[Ub].potPendente; })) Tb.push("não verificado: falta a potência da placa");
if (i(Qb.pontos).some(function (Ub) { return Bb.existe[Ub] && Bb.existe[Ub].potEstimada; })) Tb.push("potência estimada: informar a capacidade");
Eb.push({ cel: [Qb.id, Qb.nome, (Qb.tensao || "") + " V " + (Qb.fases || "?"), Qb.pontos.filter(function (Ub) { return Bb.existe[Ub] && Bb.existe[Ub].kind !== "interruptor"; }).length, n(Rb.va, 0), n(Rb.ib, 2),
Rb.metodo.ref + " (nº " + Rb.metodo.metodo + ", " + Rb.metodo.apl + ")", Rb.nAgrup + " / " + n(Rb.fa, 2) + (Rb.desprezado ? " (6.2.5.5.2)" : ""), n(Rb.ft, 2), o(Rb.secao) + " / " + o(Rb.pe), n(Rb.izc, 1),
(Rb.In || "-") + " / " + Qb.polos + "P", Qb.drId || "-", n(Rb.L, 1) + (Rb.estimado ? " (est.)" : ""), n(Rb.dv, 2), Tb.length ? Tb.join("; ") : "atende"],
pend: [0, 0, !Qb.fases, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, Rb.estimado, !Rb.ok, Tb.length > 0] });
Fb.va += Rb.va;
if (Qb.fases) Qb.fases.split("").forEach(function (Ub) { Gb[Ub] = (Gb[Ub] || 0) + Rb.va / Qb.fases.length; });
});
Eb.push({ cel: ["", "TOTAL INSTALADO", "", "", n(Fb.va, 0), "", "", "", "", "", "", "", "", "", "", Object.keys(Gb).sort().map(function (Qb) { return "fase " + Qb + ": " + n(Gb[Qb], 0) + " VA"; }).join("; ")], forte: true });
Db = E(xb, zb, yb.x + 4, Db, yb.w - 8, D, Eb, Cb) + 6;
var Hb = Bb.demanda, Ib = yb.x + 4, Jb = (yb.w - 8) / 2 - 3, Kb = F(Bb), Lb = Kb.esq, Mb = Kb.dir, Nb = Hb.entrada;
var Ob = Db, Pb = Db;
Lb.forEach(function (Qb, Rb) { zb.quebrar(Qb, s.h, Jb).forEach(function (Sb) { C(xb, Ib, Ob + s.h, Sb, s.h, { cor: (Rb === 2 && !Hb.tipo) || (Rb === 3 && !Nb) ? s.vermelho : undefined }); Ob += s.h * s.notaLinha; }); Ob += s.notaEntre; });
Mb.forEach(function (Qb) { zb.quebrar(Qb, s.h, Jb).forEach(function (Rb) { C(xb, Ib + Jb + 6, Pb + s.h, Rb, s.h, { cor: /não verificado|PROVISÓRIO/.test(Rb) ? s.vermelho : undefined }); Pb += s.h * s.notaLinha; }); Pb += s.notaEntre; });
return { escala: "SEM ESCALA", yFim: Math.max(Ob, Pb) };
}
function H(wb) { return (wb.circuitos.length + wb.drs.length) * s.uni.linha + wb.drs.length * 2 + 52; }
function I(wb, xb) {
var yb = wb.D, zb = wb.geo.area, Ab = d(), Bb = wb.A, Cb = s.uni, Db = s.h, Eb = xb != null ? xb : zb.y + 2;
Eb += Ab.tituloVista(yb, zb.x + 4, Eb, "DIAGRAMA UNIFILAR - " + wb.qdNome, "SEM ESCALA") + 6;
var Fb = zb.x + Cb.xEnt, Gb = Bb.demanda.entrada;
B(yb, Fb, Eb, Cb.wCx, Cb.hCx, "ELE-SIMBOLO");
C(yb, Fb + 2, Eb + 4.5, "MEDIÇÃO CEMIG", Db, { peso: 0.16 });
C(yb, Fb + 2, Eb + 9, Bb.demanda.tipo ? "TIPO " + Bb.demanda.tipo + (Gb ? " - " + Gb.faixa + " - " + Gb.disjuntor_A + " A" : "") : "não verificado", Db, { cor: Bb.demanda.tipo ? undefined : s.vermelho });
var Hb = Eb + Cb.hCx / 2, Ib = Fb + Cb.wCx + 52;
A(yb, Fb + Cb.wCx, Hb, Ib, Hb, "ELE-CIRC");
var Jb = Bb.alimentador, Kb = Jb.secao ? Bb.fases.fases.length + "#" + o(Jb.secao) + " + N" + o(Jb.secao) + " + PE" + o(Jb.pe) + " mm²" : "alimentador não verificado";
C(yb, Fb + Cb.wCx + 3, Hb - 1.6, Kb, Db, { cor: Jb.secao ? undefined : s.vermelho });
C(yb, Fb + Cb.wCx + 3, Hb + 4.2, n(Jb.comprimento, 1) + " m" + (Jb.provisorio ? " (PROVISÓRIO)" : ""), Db, { cor: Jb.provisorio ? s.vermelho : undefined });
var Lb = Bb.circuitos, Mb = Eb - 4, Nb = zb.w - (Ib - zb.x) - 8, Ob = (Lb.length + Bb.drs.length) * Cb.linha + Bb.drs.length * 2 + 30;
B(yb, Ib, Mb, Nb, Ob, "ELE-QD");
C(yb, Ib + 2, Mb + 4.5, wb.qdNome + " - " + (Bb.quadroModelo ? Bb.quadroModelo.espacos + " ESPAÇOS" : "QUADRO") + (wb.qdAmb ? " - " + wb.qdAmb : ""), Db, { peso: 0.16 });
var Pb = Ib + 6;
B(yb, Pb, Hb - 3, 18, 6, "ELE-SIMBOLO"); C(yb, Pb + 9, Hb + 0.8, (Bb.geral.In || "?") + "A " + Bb.geral.polos + "P", Db, { al: "C" });
A(yb, Ib, Hb, Pb, Hb, "ELE-CIRC");
var Qb = Ib + 60;
A(yb, Pb + 18, Hb, Qb, Hb, "ELE-CIRC");
if (Bb.dps.exigido) {
var Rb = Pb + 26; A(yb, Rb, Hb, Rb, Hb + 8, "ELE-CIRC"); B(yb, Rb - 6, Hb + 8, 12, 6, "ELE-SIMBOLO"); C(yb, Rb, Hb + 11.8, "DPS", Db, { al: "C" });
A(yb, Rb, Hb + 14, Rb, Hb + 18, "ELE-PE"); A(yb, Rb - 3, Hb + 18, Rb + 3, Hb + 18, "ELE-PE");
C(yb, Rb - 7, Hb + 12.4, Bb.dps.quantidade + "x CL." + Bb.dps.classe + " 175V " + (Bb.dps.classe === "I" ? n(Bb.dps.iimp_kA, 1) : Bb.dps.in_kA) + "kA", Db, { al: "D" });
}
var Sb = Eb + 6, Tb = Sb + (Lb.length + Bb.drs.length) * Cb.linha + 6;
A(yb, Qb, Math.min(Sb, Hb), Qb, Tb, "ELE-BARRA");
C(yb, Qb + 2, Tb + 4, "BARRAMENTO " + Bb.fases.fases.join("-") + " + N + PE", Db);
var Ub = Sb + Cb.linha, Vb = Qb + 6, Wb = Vb + Cb.wDr + 12, Xb = Wb + Cb.wDisj + 4;
function Yb(Zb, _b) {
var $b = Zb.dim;
A(yb, _b, Ub, Wb, Ub, "ELE-CIRC");
B(yb, Wb, Ub - 3, Cb.wDisj, 6, "ELE-SIMBOLO"); C(yb, Wb + Cb.wDisj / 2, Ub + 0.8, ($b.In || "?") + "A " + Zb.polos + "P", Db, { al: "C" });
A(yb, Wb + Cb.wDisj, Ub, Xb - 2, Ub, "ELE-CIRC");
var ac = Zb.id + "  " + Zb.nome + "  -  " + n($b.va, 0) + " VA  -  " + (Zb.tensao || "") + " V " + (Zb.fases || "?") + "  -  " + o($b.secao) + " mm² + PE " + o($b.pe) + " mm²" + ($b.ok ? "" : "  -  NÃO ATENDE");
var bc = zb.x + zb.w - 6 - Xb, cc = Ab.quebrar(ac, Db, bc);
C(yb, Xb, Ub + 0.8, cc[0], Db, { cor: $b.ok ? undefined : s.vermelho });
Ub += Cb.linha * Math.max(1, cc.length > 1 ? 1.5 : 1);
if (cc.length > 1) C(yb, Xb, Ub - Cb.linha * 0.5 + 0.8, cc.slice(1).join(" "), Db, { cor: $b.ok ? undefined : s.vermelho });
}
Lb.filter(function (Zb) { return !Zb.drId; }).forEach(function (Zb) { Yb(Zb, Qb); });
Bb.drs.forEach(function (Zb) {
var _b = Ub;
A(yb, Qb, _b, Vb, _b, "ELE-CIRC");
B(yb, Vb, _b - 3.5, Cb.wDr, 7, "ELE-SIMBOLO"); C(yb, Vb + Cb.wDr / 2, _b + 0.8, Zb.id + " " + (Zb.In || "?") + "A 30mA", Db, { al: "C", cor: Zb.In ? undefined : s.vermelho });
var $b = Vb + Cb.wDr + 4, ac = [];
Lb.filter(function (bc) { return bc.drId === Zb.id; }).forEach(function (bc) { ac.push(Ub); Yb(bc, $b); });
A(yb, Vb + Cb.wDr, _b, $b, _b, "ELE-CIRC");
if (ac.length > 1) A(yb, $b, ac[0], $b, ac[ac.length - 1], "ELE-CIRC");
Ub += 2;
});
C(yb, Xb, Ub + 2.5, "RESERVA: " + Bb.reserva + " espaço(s) (" + f().T59.item + ")", Db);
return { escala: "SEM ESCALA" };
}
var J = { escalas: [50, 75, 100, 125, 150, 200, 250], escalasU: [50, 75, 100, 125, 150, 200, 250], hPonto: 2.0, rLuz: 2.0, tri: 1.8, legW: 92, folgaTit: 14, rotMin: 14 };
function K(wb, xb, yb, zb, Ab, Bb) {
if (wb && wb.pavTrecho && wb.pavTrecho[xb] != null) return wb.pavTrecho[xb] === zb;
var Cb = (Number(yb.p1.y) + Number(yb.p2.y)) / 2; return !(Cb < Ab - 0.6 || (Bb != null && Cb >= Bb - 0.4));
}
function L(wb) {
var xb = b("EleCircuitos", "./elecircuitos.js"); if (xb && xb.pavimentosComEletrica) return xb.pavimentosComEletrica(wb);
var yb = wb.leitura || {}, zb = {}, Ab = i(yb.pavimentos);
var Bb = {}; i(wb.circuitos).forEach(function (Cb) { i(Cb.pontos).forEach(function (Db) { Bb[Db] = 1; }); });
i(wb.pontos).forEach(function (Cb) { if (Bb[Cb.id]) zb[Cb.pav || 0] = 1; });
return Object.keys(zb).map(Number).sort().map(function (Cb) { return { k: Cb, nome: (Ab[Cb] && Ab[Cb].nome) || ("Pavimento " + (Cb + 1)) }; });
}
function M(wb, xb) {
var yb = wb.D, zb = wb.geo.area, Ab = d(), Bb = wb.A, Cb = Bb.leitura || {}, Db = J.hPonto;
var Eb = Object.keys(Cb.porParede || {}).map(function (lc) { return Cb.porParede[lc]; }).filter(function (lc) { return (lc.pav || 0) === xb.k && i(lc.pts).length >= 3; });
var Fb = i(Cb.ambientes).filter(function (lc) { return (lc.pav || 0) === xb.k; });
var Gb = [];
Eb.forEach(function (lc) { i(lc.pts).forEach(function (mc) { Gb.push(mc); }); });
Fb.forEach(function (lc) { i(lc.pts).forEach(function (mc) { Gb.push(mc); }); });
if (!Gb.length) return { escala: "SEM ESCALA" };
var Hb = Math.min.apply(null, Gb.map(function (lc) { return lc[0]; })), Ib = Math.max.apply(null, Gb.map(function (lc) { return lc[0]; }));
var Jb = Math.min.apply(null, Gb.map(function (lc) { return lc[1]; })), Kb = Math.max.apply(null, Gb.map(function (lc) { return lc[1]; }));
var Lb = zb.w - J.legW - 16, Mb = zb.h - J.folgaTit - 10, Nb = J.escalas[J.escalas.length - 1];
for (var Ob = 0; Ob < J.escalas.length; Ob++) { var Pb = 1000 / J.escalas[Ob]; if ((Ib - Hb) * Pb <= Lb && (Kb - Jb) * Pb <= Mb) { Nb = J.escalas[Ob]; break; } }
var Qb = 1000 / Nb, Rb = zb.y + 2;
Rb += Ab.tituloVista(yb, zb.x + 4, Rb, "PLANTA DE PONTOS E ELETRODUTOS - " + j(xb.nome).toUpperCase(), "ESCALA 1:" + Nb) + 4;
var Sb = zb.x + 8 + (Lb - (Ib - Hb) * Qb) / 2, Tb = Rb + 2;
function Ub(lc, mc) { return [Sb + (lc - Hb) * Qb, Tb + (mc - Jb) * Qb]; }
var Vb = function (lc) { return ' data-cam="' + lc + '"'; };
var Wb = [zb.x + 4, Rb, zb.x + 8 + Lb + 4, zb.y + zb.h - 4];
Eb.forEach(function (lc) { yb.poli(lc.pts.map(function (mc) { return Ub(mc[0], mc[1]); }), "ELE-ARQ", true, Vb("ELE-ARQ")); });
i(Cb.vaos).forEach(function (lc) {
if ((lc.pav || 0) !== xb.k) return;
var mc = (Cb.porParede || {})[lc.parede]; if (!mc) return;
var nc = Number(mc.rotY) || 0, oc = [Math.cos(nc), -Math.sin(nc)], pc = [Math.sin(nc), Math.cos(nc)], qc = [mc.cx + oc[0] * lc.t, mc.cz + oc[1] * lc.t], rc = lc.largura / 2, sc = (mc.espessura || 0.15) / 2 + 0.005;
var tc = [[qc[0] - oc[0] * rc - pc[0] * sc, qc[1] - oc[1] * rc - pc[1] * sc], [qc[0] + oc[0] * rc - pc[0] * sc, qc[1] + oc[1] * rc - pc[1] * sc], [qc[0] + oc[0] * rc + pc[0] * sc, qc[1] + oc[1] * rc + pc[1] * sc], [qc[0] - oc[0] * rc + pc[0] * sc, qc[1] - oc[1] * rc + pc[1] * sc]].map(function (uc) { return Ub(uc[0], uc[1]); });
yb.s.push('<polygon points="' + tc.map(function (uc) { return l(uc[0]) + "," + l(uc[1]); }).join(" ") + '" fill="#fff" stroke="none"/>');
A(yb, tc[0][0], tc[0][1], tc[3][0], tc[3][1], "ELE-ARQ"); A(yb, tc[1][0], tc[1][1], tc[2][0], tc[2][1], "ELE-ARQ");
if (lc.tipo === "janela") A(yb, (tc[0][0] + tc[3][0]) / 2, (tc[0][1] + tc[3][1]) / 2, (tc[1][0] + tc[2][0]) / 2, (tc[1][1] + tc[2][1]) / 2, "ELE-ARQ");
});
var Xb = Bb.grafo || {}, Yb = Xb.trechos || {}, Zb = (i(Cb.pavimentos)[xb.k] || {}).cota || 0, _b = (i(Cb.pavimentos)[xb.k + 1] || {}).cota;
var $b = [], ac = 0;
Object.keys(Yb).forEach(function (lc) {
var mc = Yb[lc]; if (!mc || !mc.p1 || !mc.p2) return;
if (!K(Bb, lc, mc, xb.k, Zb, _b)) return;
var nc = Ub(mc.p1.x, mc.p1.z), oc = Ub(mc.p2.x, mc.p2.z), pc = Math.sqrt(Math.pow(oc[0] - nc[0], 2) + Math.pow(oc[1] - nc[1], 2)); ac++;
if (pc < 0.4) { yb.circ(nc[0], nc[1], 0.7, "ELE-ELETRODUTO", Vb("ELE-ELETRODUTO")); return; }
A(yb, nc[0], nc[1], oc[0], oc[1], mc.aplicacao === "piso" ? "ELE-ELETRODUTO-PISO" : "ELE-ELETRODUTO");
if (pc >= J.rotMin) $b.push({ m: [(nc[0] + oc[0]) / 2, (nc[1] + oc[1]) / 2], s: "Ø" + (mc.dn || "?") + (i(Bb.porTrecho && Bb.porTrecho[lc]).length ? " " + Bb.porTrecho[lc].join(",") : ""), L: pc });
});
var bc = {}; i(Bb.circuitos).forEach(function (lc) { i(lc.pontos).forEach(function (mc) { bc[mc] = lc.id; }); });
var cc = [];
i(Bb.pontos).forEach(function (lc) {
if ((lc.pav || 0) !== xb.k || !lc.caixaP) return;
var mc = Ub(lc.caixaP[0], lc.caixaP[2]), nc = bc[lc.id] || "?", oc;
if (lc.kind === "luz") { yb.circ(mc[0], mc[1], J.rLuz, "ELE-PONTO-LUZ", Vb("ELE-PONTO-LUZ")); A(yb, mc[0] - J.rLuz * 0.7, mc[1] - J.rLuz * 0.7, mc[0] + J.rLuz * 0.7, mc[1] + J.rLuz * 0.7, "ELE-PONTO-LUZ"); A(yb, mc[0] - J.rLuz * 0.7, mc[1] + J.rLuz * 0.7, mc[0] + J.rLuz * 0.7, mc[1] - J.rLuz * 0.7, "ELE-PONTO-LUZ"); oc = nc; }
else if (lc.kind === "interruptor") { yb.ponto(mc[0], mc[1], 0.6, w); var pc = j(lc.tipoId), qc = Number(pc.replace(/\D/g, "")) || 1; oc = (/^p/.test(pc) ? "S3w" : (/^i/.test(pc) ? "S4w" : (/^m/.test(pc) ? "S misto" : "S"))) + (qc > 1 ? " x" + qc : ""); }
else if (lc.kind === "tue" && lc.direta) { B(yb, mc[0] - 1.2, mc[1] - 1.2, 2.4, 2.4, "ELE-PONTO-TOM"); oc = "LD " + nc; }
else if (lc.kind === "tue") { yb.poli([[mc[0], mc[1] - J.tri], [mc[0] + J.tri, mc[1] + J.tri * 0.8], [mc[0] - J.tri, mc[1] + J.tri * 0.8]], "ELE-PONTO-TOM", true, Vb("ELE-PONTO-TOM")); oc = "TUE " + nc; }
else { yb.cheio([[mc[0], mc[1] - J.tri], [mc[0] + J.tri, mc[1] + J.tri * 0.8], [mc[0] - J.tri, mc[1] + J.tri * 0.8]], v, Vb("ELE-PONTO-TOM")); oc = nc; }
cc.push({ q: mc, s: oc });
});
i(Xb.nos).forEach(function (lc) { if (lc.tipo === "caixa" && /^elecp-/.test(j(lc.ref))) { var mc = Ub(lc.p[0], lc.p[2]); B(yb, mc[0] - 1, mc[1] - 1, 2, 2, "ELE-PONTO"); } });
if (Bb.quadro && Bb.quadro.p && (Bb.quadro.y == null || Math.abs(Bb.quadro.y - Zb) < 1.5)) {
var dc = Ub(Bb.quadro.p[0], Bb.quadro.p[2]); B(yb, dc[0] - 3, dc[1] - 1.5, 6, 3, "ELE-PONTO"); yb.cheio([[dc[0] - 3, dc[1] - 1.5], [dc[0] + 3, dc[1] - 1.5], [dc[0] - 3, dc[1] + 1.5]], "#000", Vb("ELE-PONTO"));
cc.push({ q: [dc[0], dc[1] - 3.5], s: "QD1" });
}
function ec(lc, mc) { return [Math.max(Wb[0], lc[0] - mc), Math.max(Wb[1], lc[1] - mc), Math.min(Wb[2], lc[0] + mc), Math.min(Wb[3], lc[1] + mc)]; }
var fc = 0;
function gc(lc, mc, nc, oc, pc) {
var qc = Ab.largTexto(mc, nc);
for (var rc = 0; rc < oc.length; rc++) { var sc = yb.procura([lc[0], lc[1] + 0.08 * nc], qc, 0.94 * nc, ec(lc, oc[rc]), { passo: 0.5, folga: 0.5 }); if (sc) { yb.texto(sc[0], sc[1] - 0.08 * nc, mc, nc, { al: "C", meio: true, attr: Vb("ELE-TEXTO") }); return true; } }
if (pc) { fc++; return false; }
yb.texto(lc[0], lc[1], mc, nc, { al: "C", meio: true, attr: Vb("ELE-TEXTO") }); return true;
}
Fb.forEach(function (lc) { gc(Ub(lc.cx, lc.cz), j(lc.nome).toUpperCase(), 2.5, [8, 16, 30]); });
cc.forEach(function (lc) { gc([lc.q[0] + 3.2, lc.q[1] - 2.2], lc.s, Db, [6, 12, 20]); });
var hc = zb.x + zb.w - J.legW - 2, ic = Rb + 4, jc = 2.2;
C(yb, hc, ic, "LEGENDA", 3, { peso: 0.26 }); ic += 6;
var kc = [["luz", "ponto de luz no teto (caixa octogonal) - circuito"], ["int", "interruptor: S simples, S3w paralelo, S4w intermediário (x módulos)"], ["tug", "tomada de uso geral 2P+T - circuito"], ["tue", "tomada de uso específico (TUE) - circuito"],
["ld", "ligação direta (caixa 4x2, sem tomada) - circuito"], ["cp", "caixa de passagem"], ["qd", "quadro de distribuição QD1"], ["el", "eletroduto embutido no teto (laje/forro) - Ø DN · circuitos"], ["elp", "eletroduto embutido no piso"], ["sb", "subida/descida de eletroduto na parede"]];
kc.forEach(function (lc) {
var mc = hc + 3, nc = ic - 0.9, oc = lc[0];
if (oc === "luz") { yb.circ(mc, nc, 1.6, "ELE-PONTO-LUZ", Vb("ELE-PONTO-LUZ")); A(yb, mc - 1.1, nc - 1.1, mc + 1.1, nc + 1.1, "ELE-PONTO-LUZ"); A(yb, mc - 1.1, nc + 1.1, mc + 1.1, nc - 1.1, "ELE-PONTO-LUZ"); }
else if (oc === "int") yb.ponto(mc, nc, 0.6, w);
else if (oc === "tug") yb.cheio([[mc, nc - 1.5], [mc + 1.5, nc + 1.2], [mc - 1.5, nc + 1.2]], v, Vb("ELE-PONTO-TOM"));
else if (oc === "tue") yb.poli([[mc, nc - 1.5], [mc + 1.5, nc + 1.2], [mc - 1.5, nc + 1.2]], "ELE-PONTO-TOM", true, Vb("ELE-PONTO-TOM"));
else if (oc === "ld") B(yb, mc - 1.2, nc - 1.2, 2.4, 2.4, "ELE-PONTO-TOM");
else if (oc === "cp") B(yb, mc - 1, nc - 1, 2, 2, "ELE-PONTO");
else if (oc === "qd") { B(yb, mc - 3, nc - 1.5, 6, 3, "ELE-PONTO"); yb.cheio([[mc - 3, nc - 1.5], [mc + 3, nc - 1.5], [mc - 3, nc + 1.5]], "#000", Vb("ELE-PONTO")); }
else if (oc === "el") A(yb, mc - 3, nc, mc + 3, nc, "ELE-ELETRODUTO");
else if (oc === "elp") A(yb, mc - 3, nc, mc + 3, nc, "ELE-ELETRODUTO-PISO");
else yb.circ(mc, nc, 0.7, "ELE-ELETRODUTO", Vb("ELE-ELETRODUTO"));
Ab.quebrar(lc[1], jc, J.legW - 10).forEach(function (pc, qc) { C(yb, hc + 8, ic + qc * jc * 1.4, pc, jc); ic += qc ? jc * 1.4 : 0; });
ic += jc * 2.2;
});
Ab.quebrar(ac + " trecho(s) de eletroduto e " + cc.length + " ponto(s) neste pavimento" + (fc ? "; " + fc + " rótulo(s) de eletroduto sem lugar livre: ver o modelo" : ""), jc, J.legW - 4).forEach(function (lc, mc) { C(yb, hc, ic + 2 + mc * jc * 1.4, lc, jc); });
return { escala: "1:" + Nb, eletrodutos: ac, pontos: cc.length };
}
var N = "#0000ff", O = "#e00000", P = "#00a000";
var Q = 0;
function R(wb) { return Math.max(wb, Q); }
var S = { h: 2.4, padX: 1.0, padY: 0.6, linhaH: 1.3, legW: 86, maxColuna: 13, fillA: "#ecdfcf", fillB: "#e3e3e3", fillC: "#fdf8c9", fillF: "#ffd9d9", fillN: "#dbe7ff", fillT: "#c9efd2", fillCab: "#ffffff", fillCabeca: "#eef1f4", fillTotal: "#e4e9ee" };
var T = { "A": ["FASE A", "F", 0, S.fillF], "B": ["FASE B", "F", 1, S.fillF], "C": ["FASE C", "F", 2, S.fillF], "N": ["Neutro", "N", 3, S.fillN], "PE": ["TERRA", "PE", 4, S.fillT], "R": ["Retorno", "R", 5, S.fillCab] };
function U(wb) { return ' data-cam="' + wb + '"'; }
function V(wb, xb, yb, zb, Ab, Bb, Cb, Db, Eb, Fb, Gb) {
Gb = Gb || {};
var Hb = [yb], Ib = 0; Ab.forEach(function (Mb) { Hb.push(Hb[Hb.length - 1] + Mb); Ib += Mb; });
if (Gb.titulo) { var Jb = Gb.hTit || 4.2, Kb = Jb * 2.2; B(wb, yb, zb, Ib, Kb, Eb); C(wb, yb + Ib / 2, zb + Kb / 2, Gb.titulo, Jb, { al: "C", meio: true, peso: 0.32 }); zb += Kb; }
function Lb(Mb, Nb, Ob, Pb, Qb, Rb, Sb) {
if (Qb && Qb !== "cab") {
var Tb = Qb === "peq" ? 1.3 : 2.8, Ub = Tb * 1.5 + 0.8;
B(wb, yb, zb, Ib, Ub, Eb); C(wb, yb + 0.8, zb + Ub / 2, j(Mb[0]), Tb, { meio: true, peso: Qb === "peq" ? undefined : 0.12 }); zb += Ub; return;
}
var Vb = Mb.map(function (Xb, Yb) { return xb.quebrar(j(Xb), Rb, Ab[Yb] - 2 * S.padX); }), Wb = Math.max.apply(null, Vb.map(function (Xb) { return Xb.length; }).concat([1])) * Rb * S.linhaH + 2 * S.padY;
if (Sb) Wb = Math.max(Wb, Sb);
Mb.forEach(function (Xb, Yb) {
var Zb = Ob && Ob[Yb] || (Qb === "cab" ? S.fillCabeca : Nb ? S.fillTotal : null);
if (Zb) wb.fundo(Hb[Yb], zb, Ab[Yb], Wb, Zb);
B(wb, Hb[Yb], zb, Ab[Yb], Wb, Eb);
var _b = Fb && Fb[Yb] || "E", $b = _b === "D" ? Hb[Yb] + Ab[Yb] - S.padX : (_b === "C" ? Hb[Yb] + Ab[Yb] / 2 : Hb[Yb] + S.padX), ac = Vb[Yb].length, bc = zb + Wb / 2 - (ac - 1) * Rb * S.linhaH / 2;
Vb[Yb].forEach(function (cc, dc) { C(wb, $b, bc + dc * Rb * S.linhaH, cc, Rb, { al: _b, meio: true, peso: Nb ? 0.16 : undefined, cor: Pb && Pb[Yb] ? s.vermelho : undefined }); });
});
zb += Wb;
}
if (Bb) Lb(Bb.map(function (Mb) { return typeof Mb === "string" ? Mb : Mb.t; }), true, Bb.map(function (Mb) { return typeof Mb === "string" ? null : Mb.fill; }), null, "cab", Db, 0);
Cb.forEach(function (Mb) { Lb(Mb.cel, Mb.forte, Mb.fill, Mb.pend, Mb.peq ? "peq" : (Mb.rotulo ? "rot" : null), Mb.h || Db, 0); });
return zb;
}
function W(wb, xb, yb, zb, Ab) {
var Bb = d().largTexto(zb, Ab) + Ab * 0.35;
C(wb, xb, yb + Ab * 0.8, zb, Ab, { peso: 0.7 }); A(wb, xb, yb + Ab * 1.0, xb + Bb, yb + Ab * 1.0, "ELE-TITULO");
return yb + Ab * 1.3;
}
function X(wb, xb, yb, zb, Ab, Bb, Cb, Db) { Db = Db || S.h; xb.quebrar(Bb, Db, Ab).forEach(function (Eb) { C(wb, yb, zb + Db, Eb, Db, { cor: Cb }); zb += Db * 1.4; }); return zb; }
function Y(wb, xb) {
var yb = 0, zb = true, Ab = false;
i(xb.pontos).forEach(function (Bb) { var Cb = wb.existe && wb.existe[Bb]; if (!Cb || Cb.kind === "interruptor") return; Ab = true; if (!k(Cb.w)) zb = false; else yb += Cb.w; });
return zb && Ab ? yb : null;
}
function Z(wb) {
var xb = i(wb.fases && wb.fases.fases).length ? wb.fases.fases : ["A"], yb = {}, zb = [], Ab = [], Bb = true;
wb.circuitos.forEach(function (Cb) { if (Y(wb, Cb) == null) Bb = false; });
xb.forEach(function (Cb) { yb[Cb] = 0; });
wb.circuitos.forEach(function (Cb) {
var Db = Cb.dim, Eb = {}, Fb = !!Cb.fases && /^[ABC]+$/.test(j(Cb.fases)) && k(Db.va), Gb = Bb ? Y(wb, Cb) : Db.va;
xb.forEach(function (Hb) { Eb[Hb] = 0; });
if (Fb) Cb.fases.split("").forEach(function (Hb) { if (Eb[Hb] != null) { Eb[Hb] += Gb / Cb.fases.length; yb[Hb] += Gb / Cb.fases.length; } });
else Ab.push(Cb);
zb.push({ ci: Cb, f: Eb, ok: Fb, base: Gb });
});
return { fases: xb, tot: yb, linhas: zb, sem: Ab, emW: Bb, un: Bb ? "W" : "VA" };
}
var _ = { A: S.fillA, B: S.fillB, C: S.fillC };
function $(wb, xb, yb, zb, Ab, Bb, Cb) {
var Db = Z(Bb), Eb = Db.fases.length, Fb = 0.33 * Ab / Eb, Gb = [0.06 * Ab, 0.30 * Ab, 0.10 * Ab, 0.12 * Ab, 0.09 * Ab];
var Hb = ["Circ.", "Descrição", "Disjuntor", "Potência (VA)", "Seção (mm²)"], Ib = ["C", "E", "D", "D", "D"];
Db.fases.forEach(function (Sb) { Gb.push(Fb); Hb.push({ t: "Fase " + Sb, fill: _[Sb] }); Ib.push("D"); });
var Jb = [], Kb = 0, Lb = [null, null, null, null, null], Mb = Db.un;
Db.fases.forEach(function (Sb) { Lb.push(_[Sb]); });
Jb.push({ cel: [e], rotulo: true });
Db.linhas.forEach(function (Sb) {
var Tb = Sb.ci, Ub = Tb.dim, Vb = [Tb.id.replace(/^C/, ""), Tb.nome, n(Ub.In, 2) + " A", n(Ub.va, 0) + " VA", o(Ub.secao)], Wb = [0, 0, !Ub.In, !k(Ub.va), !k(Ub.secao)];
Db.fases.forEach(function (Xb) { if (!Sb.ok) { Vb.push(Xb === Db.fases[0] ? "SEM FASE" : "-"); Wb.push(true); } else { Vb.push(n(Sb.f[Xb], 0) + " " + Mb); Wb.push(false); } });
if (k(Ub.va)) Kb += Ub.va;
Jb.push({ cel: Vb, fill: Lb, pend: Wb });
});
Db.sem.forEach(function (Sb) { Cb.push(Sb.id + " (" + Sb.nome + "): sem fase definida - a carga NÃO entra nos totais por fase (resolva o fornecimento ou a fase do circuito)."); });
var Nb = Bb.geral, Ob = Bb.alimentador, Pb = [Db.fases.join(","), e, Nb.In ? n(Nb.In, 2) + " A" : "?", n(Kb, 0) + " VA", Ob && Ob.secao ? o(Ob.secao) : "-"], Qb = [0, 0, !Nb.In, 0, !(Ob && Ob.secao)];
Db.fases.forEach(function (Sb) { Pb.push(n(Db.tot[Sb], 0) + " " + Mb); Qb.push(false); });
Jb.push({ cel: ["QG"], rotulo: true });
Jb.push({ cel: Pb, fill: Lb, pend: Qb, forte: true });
var Rb = ["Totais:", "", "", n(Kb, 0) + " VA", ""]; Db.fases.forEach(function (Sb) { Rb.push(n(Db.tot[Sb], 0) + " " + Mb); });
Jb.push({ cel: Rb, forte: true, h: 2.6 });
zb = V(wb, xb, yb, zb, Gb, Hb, Jb, S.h, "ELE-TABELA-RESUMO", Ib, { titulo: "Resumo dos Circuitos" });
zb = V(wb, xb, yb, zb + 0.5, [9].concat(Db.fases.map(function () { return 5; })), null, [{ cel: ["Fases:"].concat(Db.fases), fill: [null].concat(Db.fases.map(function (Sb) { return _[Sb]; })), h: 1.8 }], S.h, "ELE-TABELA-RESUMO", ["C"].concat(Db.fases.map(function () { return "C"; })));
if (!Db.emW) zb = X(wb, xb, yb, zb + 0.5, Ab, "Fases em VA: nem todo circuito tem a potência ativa (W) dos pontos no modelo (W = VA x 0,92 nos aparelhos que não são de aquecimento, CEMIG ND-5.1).", s.vermelho);
if (Db.sem.length) zb = X(wb, xb, yb, zb + 0.5, Ab, Db.sem.length + " circuito(s) sem fase: " + Db.sem.map(function (Sb) { return Sb.id; }).join(", ") + " - não somados nos totais por fase (pendência).", s.vermelho);
return zb;
}
function aa(wb) {
var xb = b("EleCircuitos", "./elecircuitos.js"), yb = null;
try { yb = xb && xb.cabos ? xb.cabos(wb) : null; } catch (Db) { yb = null; }
var zb = {}, Ab = 0, Bb = 0;
i(yb).forEach(function (Db) {
var Eb = T[Db.funcao]; if (!Eb || !k(Db.metros) || !k(Db.secao)) return;
var Fb = Eb[2] + "|" + Db.secao, Gb = zb[Fb] || (zb[Fb] = { nome: Eb[0], tipo: Eb[1], ordem: Eb[2], secao: Db.secao, m: 0, fill: Eb[3] });
Gb.m += Db.metros; Ab += Db.estimado || 0;
});
var Cb = Object.keys(zb).map(function (Db) { return zb[Db]; }).sort(function (Db, Eb) { return Db.ordem - Eb.ordem || Db.secao - Eb.secao; });
Cb.forEach(function (Db) { Bb += Db.m; });
return { colunas: Cb, total: Bb, estimado: Ab };
}
var ba = { "F": "Fase", "N": "Neutro", "PE": "Terra (PE)", "R": "Retorno" }, ca = { "F": "#c62828", "N": "#1e63c4", "PE": "#1f8a3b", "R": "#1f2328" };
function da() { return b("EleTabela", "./eletabela.js"); }
function ea(wb, xb, yb, zb, Ab, Bb, Cb) {
var Db = aa(Bb), Eb = Db.colunas, Fb = Db.estimado;
var Gb = "Quantitativo de Cabos Flexíveis em Metros (mm²)";
if (!Eb.length) {
zb = da().desenhar(wb, xb, yb, zb, { titulo: Gb, w: Ab, cam: "ELE-TABELA-CABOS", cols: [{ w: 0.56, t: "Condutor", al: "E" }, { w: 0.2, t: "Seção", un: "(mm²)", al: "V" }, { w: 0.24, t: "Comprimento", un: "(m)", al: "V" }], linhas: [{ c: ["-", "-", "-"], pend: [true, true, true] }] });
Cb.push("Quantitativo de cabos: a fiação do modelo não tem condutores lançados (trechos × circuitos) - rode \"Circuitos e quadro\" com os eletrodutos traçados; nada foi inventado.");
return zb;
}
var Hb = Db.total, Ib = [], Jb = {}, Kb = [], Lb = [], Mb = {}, Nb = {};
Eb.forEach(function (Sb) { if (Sb.tipo === "F") Jb[Sb.ordem] = 1; });
var Ob = Object.keys(Jb).length > 1;
Eb.forEach(function (Sb) {
var Tb = Sb.tipo === "F" && Ob ? "Fase " + "ABC".charAt(Sb.ordem) : ba[Sb.tipo] || Sb.nome, Ub = o(Sb.secao);
if (Kb.indexOf(Ub) < 0) Kb.push(Ub);
if (!Mb[Tb]) { Mb[Tb] = { tipo: Sb.tipo, m: {}, t: 0 }; Lb.push(Tb); }
Mb[Tb].m[Ub] = (Mb[Tb].m[Ub] || 0) + Sb.m; Mb[Tb].t += Sb.m; Nb[Ub] = (Nb[Ub] || 0) + Sb.m;
});
Kb.sort(function (Sb, Tb) { return parseFloat(Sb.replace(",", ".")) - parseFloat(Tb.replace(",", ".")); });
function Pb(Sb) { return Sb ? n(Sb, 1) : "-"; }
Lb.forEach(function (Sb) { var Tb = Mb[Sb]; Ib.push({ c: [Sb].concat(Kb.map(function (Ub) { return Pb(Tb.m[Ub]); }), [n(Tb.t, 1)]), marca: ca[Tb.tipo] }); });
Ib.push({ c: ["Total"].concat(Kb.map(function (Sb) { return Pb(Nb[Sb]); }), [n(Hb, 1)]), total: true });
var Qb = Math.min(0.26, 0.9 / (Kb.length + 2)), Rb = [{ w: Qb, t: "Condutor", al: "E" }].concat(Kb.map(function (Sb) { return { w: (1 - Qb) / (Kb.length + 1), t: Sb, un: "mm²", al: "D" }; }), [{ w: (1 - Qb) / (Kb.length + 1), t: "Total", un: "(m)", al: "D" }]);
zb = da().desenhar(wb, xb, yb, zb, { titulo: Gb, w: Ab, cam: "ELE-TABELA-CABOS", cols: Rb, linhas: Ib });
zb = X(wb, xb, yb, zb + 0.4, Ab, "Total " + n(Hb, 1) + " m (inclui a sobra em cada caixa e no quadro e o alimentador, critério RA)." + (Fb > 0 ? " Inclui " + n(Fb, 1) + " m ESTIMADOS (ponto sem eletroduto até o quadro)." : ""), Fb > 0 ? s.vermelho : "#6b7280", 2.2);
if (Fb > 0) Cb.push("Quantitativo de cabos: " + n(Fb, 1) + " m estimados (ponto sem eletroduto até o quadro) - trace os eletrodutos.");
return zb;
}
function fa(wb) {
var xb = wb && wb.qto; if (xb) return xb;
if (wb && wb.estado) { var yb = b("BimInst", "./biminst.js"); if (yb && yb.qto) { try { return yb.qto(wb.estado, wb.avaliarFam); } catch (zb) { return null; } } }
return null;
}
var ga = ["Caixas de Embutir", "Disjuntores e Proteções", "Interruptores", "Interruptores + Tomadas", "Placas", "Quadros", "Tomadas", "Tomadas para Telefone e Antena de TV", "Luminárias", "Outros"];
function ha(wb) {
var xb = j(wb.peca), yb = xb + " " + j(wb.material) + " " + j(wb.nome);
if (/^caixa/.test(xb)) return 0;
if (/interruptor/.test(xb) && /tomada/.test(j(wb.material) + " " + j(wb.nome))) return 3;
if (/interruptor/.test(xb)) return 2;
if (/placa/.test(xb)) return 4;
if (/quadro/.test(xb)) return 5;
if (/tomada/.test(xb) && /(^| )(tv|rj|telef|antena)/i.test(yb)) return 7;
if (/tomada/.test(xb)) return 6;
if (/luminaria/.test(xb)) return 8;
return 9;
}
function ia(wb, xb, yb, zb, Ab, Bb, Cb, Db) {
var Eb = ga.map(function () { return []; }), Fb = {};
function Gb(Jb, Kb, Lb) { var Mb = Fb[Jb] || (Fb[Jb] = { d: Kb, n: 0 }); Mb.n += Lb; }
Bb.circuitos.forEach(function (Jb) { Gb("c|" + Jb.polos + "|" + Jb.dim.In, "Disjuntor termomagnético " + Jb.polos + "P " + (Jb.dim.In || "?") + " A (circuito)", 1); });
if (Bb.geral && Bb.geral.In) Gb("g|" + Bb.geral.polos + "|" + Bb.geral.In, "Disjuntor geral " + Bb.geral.polos + "P " + Bb.geral.In + " A", 1);
i(Bb.drs).forEach(function (Jb) { Gb("d|" + Jb.polos + "|" + Jb.In, "IDR Interruptor Diferencial Residual " + (Jb.polos === 2 ? "Bipolar" : Jb.polos + "P") + " In=" + (Jb.In || "?") + "A, 30mA", 1); });
if (Bb.dps && Bb.dps.exigido) Gb("p", "DPS - Dispositivo de proteção contra surtos, classe " + Bb.dps.classe + ", Uc " + Bb.dps.uc_V + " V, " + (Bb.dps.classe === "I" ? "Iimp " + n(Bb.dps.iimp_kA, 1) : "In " + Bb.dps.in_kA) + " kA", Bb.dps.quantidade);
Object.keys(Fb).sort().forEach(function (Jb) { Eb[1].push({ d: Fb[Jb].d, n: Fb[Jb].n }); });
if (Cb) {
i(Cb.pecas).filter(function (Jb) { return Jb.sistema === "eletrica"; }).concat(i(Cb.dispositivos)).forEach(function (Jb) {
var Kb = j(Jb.rotulo || (Jb.sinapi && Jb.sinapi.rotulo) || Jb.nome); Eb[ha(Jb)].push({ d: Kb, n: Jb.n != null ? Jb.n : Jb.quantidade });
});
} else Db.push("Lista de materiais (peças): o quantitativo do modelo não foi informado (opcoes.estado/avaliarFam ou opcoes.qto) - só as proteções do projeto estão listadas; nada foi inventado.");
var Hb = [], Ib = 0;
Eb.forEach(function (Jb) { Jb.forEach(function (Kb) { if (k(Kb.n)) Ib += Kb.n; }); });
Eb.forEach(function (Jb, Kb) {
if (!Jb.length) return;
Hb.push({ sub: ga[Kb] });
Jb.forEach(function (Lb) { Hb.push({ c: [Lb.d, k(Lb.n) ? String(Lb.n) : "-"], pend: [false, !k(Lb.n)] }); });
});
if (!Cb) Hb.push({ c: ["quantitativo do modelo não informado", "-"], pend: [true, true] });
Hb.push({ c: ["Total de peças", String(Ib)], total: true });
return da().desenhar(wb, xb, yb, zb, { titulo: "Lista de Materiais - Peças", w: Ab, cam: "ELE-TABELA-PECAS", cols: [{ w: 0.86, t: "Descrição do Material", al: "E" }, { w: 0.14, t: "Quantidade", un: "(peças)", al: "D" }], linhas: Hb });
}
function ja(wb, xb, yb, zb, Ab, Bb, Cb) {
var Db = Da(Bb), Eb = Db.totalLuminarias;
var Fb = Db.luminarias.map(function (Gb) {
return { c: [Gb.tipo, String(Gb.qtd), Gb.w ? n(Gb.w, Gb.w % 1 ? 1 : 0) : "-", Gb.lm ? String(Gb.lm) : "-", Gb.vmin == null ? "-" : (Gb.vmin === Gb.vmax ? String(Gb.vmin) : Gb.vmin + " a " + Gb.vmax), Gb.sinapi || "-"] };
});
if (!Fb.length) Fb.push({ c: ["sem luminárias no modelo", "-", "-", "-", "-", "-"], pend: [true, true, true, true, true, true] });
else Fb.push({ c: ["Total", String(Eb), "", "", "", ""], total: true });
return da().desenhar(wb, xb, yb, zb, { titulo: "Quadro de Luminárias", w: Ab, cam: "ELE-TABELA-PECAS", linhas: Fb, cols: [{ w: 0.36, t: "Tipo de luminária", al: "E" }, { w: 0.08, t: "Qtd.", al: "D" }, { w: 0.13, t: "Potência", un: "(W)", al: "D" }, { w: 0.13, t: "Fluxo", un: "(lm)", al: "D" }, { w: 0.18, t: "Carga de projeto", un: "(VA por ponto)", al: "D" }, { w: 0.12, t: "SINAPI", al: "C" }] });
}
function ka(wb, xb, yb, zb, Ab, Bb) {
var Cb = i(Bb).map(function (Db) { return { c: [j(Db[0]), j(Db[1]), j(Db[2]), j(Db[3]) || "INDICADA"] }; });
if (!Cb.length) Cb.push({ c: ["-", "-", "sem folhas", "-"], pend: [true, true, true, true] });
return da().desenhar(wb, xb, yb, zb, { titulo: "Lista de Folhas", w: Ab, cam: "ELE-TABELA-PECAS", linhas: Cb, cols: [{ w: 0.10, t: "Folha", al: "C" }, { w: 0.19, t: "Número", al: "E" }, { w: 0.55, t: "Título", al: "E" }, { w: 0.16, t: "Escala", al: "C" }] });
}
function la(wb, xb, yb, zb, Ab, Bb, Cb) {
var Db = [];
if (Bb) {
i(Bb.tubos).filter(function (Eb) { return Eb.sistema === "eletrica"; }).sort(function (Eb, Fb) { return (Eb.dn - Fb.dn) || (j(Eb.material) < j(Fb.material) ? -1 : 1); }).forEach(function (Eb) {
var Fb = j(Eb.sinapi && Eb.sinapi.rotulo || Eb.nome || Eb.material).replace(/ \(elétrica \(eletroduto\)\)$/, "");
Db.push({ c: [Fb, "Ø" + (Eb.dn || "?"), n(Eb.metros != null ? Eb.metros : Eb.quantidade, 2)] });
});
}
if (!Db.length && !Bb) { Db.push({ c: ["quantitativo do modelo não informado", "-", "-"], pend: [true, true, true] }); Cb.push("Lista de materiais (eletrodutos): o quantitativo do modelo não foi informado (opcoes.estado/avaliarFam ou opcoes.qto) - nada foi inventado."); }
else if (!Db.length) { Db.push({ c: ["quantitativo do modelo sem eletrodutos", "-", "-"], pend: [true, true, true] }); Cb.push("Lista de materiais (eletrodutos): o quantitativo do modelo não tem eletrodutos - nada foi inventado."); }
return da().desenhar(wb, xb, yb, zb, { titulo: "Lista de Materiais - Eletrodutos", w: Ab, cam: "ELE-TABELA-ELETRODUTOS", linhas: Db, cols: [{ w: 0.66, t: "Descrição do Material", al: "E" }, { w: 0.16, t: "Diâmetro Nominal", un: "(mm)", al: "C" }, { w: 0.18, t: "Comprimento", un: "(m)", al: "D" }] });
}
var ma = { F: "ELE-COND-F", N: "ELE-COND-N", PE: "ELE-COND-T", R: "ELE-COND-R" };
function na(wb, xb, yb, zb, Ab, Bb, Cb) {
var Db = Ab, Eb = -zb, Fb = Cb || 1.1, Gb = ma[Bb] || "ELE-COND-R";
if (Eb > 1e-9 || (Math.abs(Eb) <= 1e-9 && Db > 0)) { Db = -Db; Eb = -Eb; }
var Hb = -Eb, Ib = Db, Jb = Bb === "F" || Bb === "N" ? Fb : 0;
A(wb, xb - Db * Jb, yb - Eb * Jb, xb + Db * Fb, yb + Eb * Fb, Gb);
if (Bb === "N") A(wb, xb + Db * Fb, yb + Eb * Fb, xb + Db * Fb + Hb * Fb * 0.47, yb + Eb * Fb + Ib * Fb * 0.47, Gb);
if (Bb === "PE") A(wb, xb + Db * Fb - Hb * Fb * 0.38, yb + Eb * Fb - Ib * Fb * 0.38, xb + Db * Fb + Hb * Fb * 0.38, yb + Eb * Fb + Ib * Fb * 0.38, Gb);
}
function oa(wb, xb, yb, zb, Ab, Bb) {
var Cb = [], Db = (wb + yb) / 2 + (zb - xb) * 0 , Eb = (xb + zb) / 2, Fb = -(zb - xb), Gb = (yb - wb), Hb = Math.sqrt(Fb * Fb + Gb * Gb) || 1;
var Ib = Db + Fb / Hb * Ab * 2, Jb = Eb + Gb / Hb * Ab * 2;
for (var Kb = 0; Kb <= Bb; Kb++) { var Lb = Kb / Bb; Cb.push([(1 - Lb) * (1 - Lb) * wb + 2 * (1 - Lb) * Lb * Ib + Lb * Lb * yb, (1 - Lb) * (1 - Lb) * xb + 2 * (1 - Lb) * Lb * Jb + Lb * Lb * zb]); }
return Cb;
}
function pa(wb, xb, yb, zb) {
wb.circ(xb - 4.6, yb, 1.1, "ELE-SIMBOLO", U("ELE-SIMBOLO")); wb.circ(xb + 4.6, yb, 1.1, "ELE-SIMBOLO", U("ELE-SIMBOLO"));
wb.poli(oa(xb - 3.6, yb - 0.6, xb + 3.6, yb - 0.6, 3.4, 14), "ELE-SIMBOLO", false, U("ELE-SIMBOLO"));
for (var Ab = 0; Ab < zb; Ab++) { var Bb = xb + (Ab - (zb - 1) / 2) * 1.5; A(wb, Bb, yb - 5.4, Bb + 0.3, yb - 2.4, "ELE-COND-F"); }
}
function qa(wb, xb, yb, zb) { B(wb, xb - 4, yb - zb / 2, 8, zb, "ELE-SIMBOLO"); B(wb, xb - 2, yb - zb / 2 - 1.2, 4, 1.2, "ELE-SIMBOLO"); C(wb, xb, yb, "DR", 2.0, { al: "C", meio: true }); }
function ra(wb, xb, yb) { A(wb, xb, yb, xb, yb + 2, "ELE-PE"); A(wb, xb - 3, yb + 2, xb + 3, yb + 2, "ELE-PE"); A(wb, xb - 2, yb + 3.2, xb + 2, yb + 3.2, "ELE-PE"); A(wb, xb - 1, yb + 4.4, xb + 1, yb + 4.4, "ELE-PE"); }
function sa(wb, xb, yb) {
B(wb, xb - 4, yb, 8, 10, "ELE-SIMBOLO"); C(wb, xb - 3.4, yb + 2.2, "DPS", 1.7);
wb.cheio([[xb + 0.8, yb + 3], [xb - 1.4, yb + 6.6], [xb + 0.1, yb + 6.6], [xb - 0.9, yb + 9.4], [xb + 1.7, yb + 5.4], [xb + 0.2, yb + 5.4]], "#000", U("ELE-SIMBOLO"));
ra(wb, xb, yb + 10);
}
function ta(wb, xb, yb, zb) { B(wb, xb - zb / 2, yb - 4, zb, 8, "ELE-SIMBOLO"); A(wb, xb - zb / 2 + 3.2, yb - 4, xb - zb / 2 + 3.2, yb + 4, "ELE-SIMBOLO"); C(wb, xb + 1.4, yb, "kW.h", 2.4, { al: "C", meio: true }); }
function ua(wb, xb) {
var yb = b("EleCatalogoDados", "./elecatalogodados.js"), zb = "";
try { var Ab = yb && yb.item ? yb.item({ 1: "disj_mini_1p_steck", 2: "disj_mini_2p_steck", 3: "disj_mini_3p_steck" }[wb || 1]) : null; zb = Ab && Ab.eletrico && Ab.eletrico.curva || ""; } catch (Bb) { zb = ""; }
return zb ? zb + (xb || "?") : (xb || "?") + "A";
}
function va(wb, xb, yb, zb, Ab, Bb) {
var Cb = 5.4, Db = 12, Eb = 7, Fb = 17, Gb = 27, Hb = [], Ib = [];
var Jb = Bb.geral && Bb.geral.In ? [{ k: "geral", u: Bb.geral.polos || 1, lab: ua(Bb.geral.polos, Bb.geral.In) }] : [];
var Kb = []; if (Bb.dps && Bb.dps.exigido) for (var Lb = 0; Lb < Bb.dps.quantidade; Lb++) Kb.push({ k: "dps", u: 1, lab: "DPS" });
var Mb = Jb.concat(Kb); if (Mb.length) Hb.push(Mb);
Bb.circuitos.forEach(function (Xb) { if (!Xb.drId) Ib.push({ k: "disj", u: Xb.polos || 1, lab: ua(Xb.polos, Xb.dim.In), id: Xb.id }); });
var Nb = []; Ib.forEach(function (Xb) { Nb.push(Xb); }); if (Nb.length) Hb.push(Nb);
i(Bb.drs).forEach(function (Xb) {
var Yb = [{ k: "dr", u: Xb.polos || 2, lab: "IDR " + (Xb.In || "?") + "A 30mA" }];
Bb.circuitos.forEach(function (Zb) { if (Zb.drId === Xb.id) Yb.push({ k: "disj", u: Zb.polos || 1, lab: ua(Zb.polos, Zb.dim.In), id: Zb.id }); });
Hb.push(Yb);
});
var Ob = [[]], Pb = 0;
Hb.forEach(function (Xb, Yb) {
var Zb = Xb.reduce(function (_b, $b) { return _b + $b.u; }, 0);
if (Yb && Xb[0].k === "dr" && Pb + Zb > Db && Pb > 0) { Ob.push([]); Pb = 0; }
Xb.forEach(function (_b) { if (Pb + _b.u > Db) { Ob.push([]); Pb = 0; } Ob[Ob.length - 1].push(_b); Pb += _b.u; });
});
var Qb = Db * Cb + 2 * Eb, Rb = Ob.length * Gb + 22, Sb = yb + (Ab - Qb) / 2;
wb.fundo(Sb, zb, Qb, Rb, "#e6e6e6"); B(wb, Sb, zb, Qb, Rb, "ELE-QUADRO"); B(wb, Sb + 3.2, zb + 3.2, Qb - 6.4, Rb - 6.4, "ELE-QUADRO"); wb.fundo(Sb + 3.6, zb + 3.6, Qb - 7.2, Rb - 7.2, "#b7b7b7");
for (var Tb = 0; Tb < 8; Tb++) { var Ub = Sb + 6 + Tb * (Qb - 12) / 7.5; wb.poli(oa(Ub - 1.6, zb + 1.6, Ub + 1.6, zb + 1.6, 0.5, 6).concat(oa(Ub + 1.6, zb + 1.6, Ub - 1.6, zb + 1.6, -0.5, 6)), "ELE-QUADRO", true, U("ELE-QUADRO")); }
for (var Vb = 0; Vb < 5; Vb++) { var Wb = zb + 8 + Vb * (Rb - 16) / 4; wb.circ(Sb + 1.6, Wb, 0.9, "ELE-QUADRO", U("ELE-QUADRO")); wb.circ(Sb + Qb - 1.6, Wb, 0.9, "ELE-QUADRO", U("ELE-QUADRO")); }
Ob.forEach(function (Xb, Yb) {
var Zb = zb + 12 + Yb * Gb, _b = Sb + Eb;
A(wb, Sb + Eb - 2, Zb + Fb / 2, Sb + Qb - Eb + 2, Zb + Fb / 2, "ELE-QUADRO");
Xb.forEach(function ($b) {
var ac = $b.u * Cb - 0.4;
wb.fundo(_b, Zb, ac, Fb, $b.k === "dps" ? "#f3d0d0" : "#f4f4f4"); B(wb, _b, Zb, ac, Fb, "ELE-QUADRO");
for (var bc = 0; bc < $b.u; bc++) { wb.circ(_b + (bc + 0.5) * Cb - 0.2, Zb + 1.6, 0.8, "ELE-QUADRO", U("ELE-QUADRO")); wb.circ(_b + (bc + 0.5) * Cb - 0.2, Zb + Fb - 1.6, 0.8, "ELE-QUADRO", U("ELE-QUADRO")); }
if ($b.k === "dr") {
wb.fundo(_b + 0.8, Zb + 4, 2.4, 2.4, O); wb.fundo(_b + 0.8, Zb + 8, 2.4, 3.4, O);
C(wb, _b + 4.2, Zb + 6.2, "IDR", 1.3, { peso: 0.1 }); C(wb, _b + 4.2, Zb + 8.6, $b.lab.split(" ")[1], 1.3); C(wb, _b + 4.2, Zb + 11.0, "30mA", 1.3);
} else {
wb.fundo(_b + ac * 0.22, Zb + 9.5, ac * 0.56, 4.2, O);
C(wb, _b + ac / 2, Zb + 8.2, $b.lab, 1.5, { al: "C", rot: -90, peso: 0.1, meio: true });
}
_b += $b.u * Cb;
});
});
return zb + Rb;
}
function wa(wb, xb, yb, zb, Ab, Bb) {
var Cb = Bb.demanda, Db = Cb.entrada, Eb = Bb.alimentador, Fb = Bb.geral, Gb = 0, Hb = 84;
Bb.circuitos.forEach(function (Nb) { if (k(Nb.dim.va)) Gb += Nb.dim.va; });
B(wb, yb, zb, Ab, Hb, "ELE-QD");
C(wb, yb + 4, zb + 7, "Painel  ENTRADA", 3.2);
C(wb, yb + 4, zb + 14, "Pot. Instalada", 3.0); C(wb, yb + 4 + 44, zb + 14, n(Gb, 0) + " VA", 3.0);
C(wb, yb + 4, zb + 21, "Pot. Demanda", 3.0); C(wb, yb + 4 + 44, zb + 21, k(Cb.demanda_kVA) ? n(Cb.demanda_kVA * 1000, 0) + " VA" : "não verificado", 3.0, { cor: k(Cb.demanda_kVA) ? undefined : s.vermelho });
var Ib = zb + 50, Jb = yb + 8;
A(wb, Jb, zb + 30, Jb, zb + Hb - 6, "ELE-BARRA"); C(wb, Jb - 2, Ib + 14, "Rede da Concessionária", 2.4, { rot: -90, al: "C" });
wb.ponto(Jb, Ib, 1.0);
A(wb, Jb, Ib, Jb + 44, Ib, "ELE-CIRC");
var Kb = (Bb.fases && Bb.fases.fases ? Bb.fases.fases.length : 1);
na(wb, Jb + 6, Ib, 1, 0, "N", 2.2); for (var Lb = 0; Lb < Kb; Lb++) na(wb, Jb + 9 + Lb * 2.6, Ib, 1, 0, "F", 2.2);
C(wb, Jb + 11, Ib + 7, (Eb && Eb.secao ? "#" + o(Eb.secao) : "alimentador não verificado") + "mm²", 2.0, { al: "C", cor: Eb && Eb.secao ? undefined : s.vermelho });
B(wb, Jb + 20, Ib - 12, 66, 28, "ELE-QD"); C(wb, Jb + 53, Ib - 14, "Quadro de ENTRADA", 2.0, { al: "C" });
ta(wb, Jb + 36, Ib, 20);
A(wb, Jb + 46, Ib, Jb + 58, Ib, "ELE-CIRC"); pa(wb, Jb + 66, Ib, Kb); A(wb, Jb + 70.6, Ib, yb + Ab - 1, Ib, "ELE-CIRC");
C(wb, Jb + 66, Ib - 6.2, (Db ? Db.disjuntor_A : "?") + " A", 2.2, { al: "C", cor: Db ? undefined : s.vermelho });
ra(wb, Jb + 53, Ib + 16);
C(wb, yb + Ab - 8, Ib - 3.6, e, 2.2, { al: "C" });
na(wb, yb + Ab - 17, Ib, 1, 0, "N", 2.0); for (var Mb = 0; Mb < Kb; Mb++) na(wb, yb + Ab - 14 + Mb * 2.4, Ib, 1, 0, "F", 2.0); na(wb, yb + Ab - 14 + Kb * 2.4, Ib, 1, 0, "PE", 2.0);
C(wb, yb + Ab - 10, Ib + 6, "# " + (Eb && Eb.secao ? o(Eb.secao) : "?") + "mm²", 1.8, { al: "C" });
if (Eb && Eb.provisorio) C(wb, Jb + 1.2, Ib + 11, n(Eb.comprimento, 1) + " m (PROVISÓRIO)", 1.8, { cor: s.vermelho });
return W(wb, yb, zb + Hb + 2, "Diagrama Unifilar", 4.4);
}
function xa(wb, xb, yb, zb, Ab, Bb) {
var Cb = {}; Bb.circuitos.forEach(function (Gb) { Cb[Gb.polos] = 1; }); if (Bb.geral && Bb.geral.polos) Cb[Bb.geral.polos] = 1;
var Db = [];
[1, 2, 3].forEach(function (Gb) { if (Cb[Gb]) Db.push(["disj", Gb, "Disjuntor Termomagnético " + ({ 1: "Monopolar", 2: "Bipolar", 3: "Tripolar" })[Gb], 12]); });
Db.push(["cond", 0, "Condutores Fase, Neutro e Terra, respectivamente", 9]);
if (Bb.dps && Bb.dps.exigido) Db.push(["dps", 0, "DPS-Dispositivo de proteção contra surtos", 19]);
if (i(Bb.drs).length) Db.push(["dr", 0, "IDR-Interruptor Diferencial Residual (Imax=30mA)", 14]);
Db.push(["med", 0, "Medidor de Energia", 11]);
B(wb, yb, zb, Ab, 8, "ELE-LEGENDA"); C(wb, yb + Ab / 2, zb + 4, "LEGENDA  DIAGRAMAS", 3.0, { al: "C", meio: true, peso: 0.2 });
var Eb = zb + 8, Fb = yb + 11;
Db.forEach(function (Gb) {
B(wb, yb, Eb, Ab, Gb[3], "ELE-LEGENDA"); A(wb, yb + 22, Eb, yb + 22, Eb + Gb[3], "ELE-LEGENDA");
var Hb = Eb + Gb[3] / 2 + (Gb[0] === "disj" ? 1.5 : 0);
if (Gb[0] === "disj") pa(wb, Fb, Hb + 1, Gb[1]);
else if (Gb[0] === "cond") { A(wb, yb + 2, Hb, yb + 20, Hb, "ELE-CIRC"); na(wb, yb + 6, Hb, 1, 0, "F", 1.6); na(wb, yb + 11, Hb, 1, 0, "N", 1.6); na(wb, yb + 16, Hb, 1, 0, "PE", 1.6); }
else if (Gb[0] === "dps") sa(wb, Fb, Eb + 2);
else if (Gb[0] === "dr") qa(wb, Fb, Hb + 1, 7);
else ta(wb, Fb, Hb, 15);
xb.quebrar(Gb[2], 1.9, Ab - 25).forEach(function (Ib, Jb, Kb) { C(wb, yb + 24, Hb + (Jb - (Kb.length - 1) / 2) * 2.6, Ib, 1.9, { meio: true }); });
Eb += Gb[3];
});
return W(wb, yb, Eb + 2, "Legenda Diagrama Unifilar", 4.4);
}
var ya = "abcdefghijklmnopqrstuvwxyz";
function za(wb) { return wb < 26 ? ya.charAt(wb) : ya.charAt(Math.floor(wb / 26) - 1) + ya.charAt(wb % 26); }
function Aa(wb, xb) {
var yb = {}, zb = {}, Ab = {}, Bb = 0, Cb = {}, Db = {}, Eb = 0, Fb = {}, Gb = {};
i(xb && xb.familias).forEach(function (Hb) { if (Hb && Hb.id != null) Cb[String(Hb.id)] = Hb; });
i(wb.pontos).forEach(function (Hb) {
var Ib = Hb.amb;
if (Hb.kind === "luz") { var Jb = Cb[String(Hb.id)] && Cb[String(Hb.id)].inst || {}; if (j(Jb.Ambiente_ligacao)) Ib = j(Jb.Ambiente_ligacao); }
var Kb = yb[Ib] || (yb[Ib] = { ints: [], luz: [] });
if (Hb.kind === "interruptor") {
var Lb = Ja(Hb).nm, Mb = [], Nb = Cb[String(Hb.id)] && Cb[String(Hb.id)].inst || {}, Ob = j(Nb.Comandos).split(",").map(function (Rb) { return Rb.trim(); });
for (var Pb = 0; Pb < Lb; Pb++) {
var Qb = Ob[Pb] || "";
if (Qb && Db[Qb]) Mb.push(Db[Qb]);
else if (!Qb && Lb === 1 && Ja(Hb).tipo === "p" && Fb[Hb.amb]) { Mb.push(Fb[Hb.amb]); delete Fb[Hb.amb]; }
else if (!Qb && Lb === 1 && Ja(Hb).tipo === "i" && Gb[Hb.amb]) Mb.push(Gb[Hb.amb]);
else { Mb.push(za(Bb++)); if (Qb) Db[Qb] = Mb[Pb]; else if (Lb === 1 && Ja(Hb).tipo === "p") { Fb[Hb.amb] = Mb[Pb]; Gb[Hb.amb] = Mb[Pb]; } }
}
Kb.ints.push(Hb); Ab[Hb.id] = Mb; zb[Hb.id] = Mb[0];
Ob.forEach(function (Rb, Sb) { if (Rb && !Db[Rb]) Db[Rb] = Mb[Math.min(Sb, Mb.length - 1)]; });
} else if (Hb.kind === "luz") Kb.luz.push(Hb);
});
Object.keys(yb).forEach(function (Hb) {
var Ib = yb[Hb];
Ib.luz.forEach(function (Jb, Kb) {
var Lb = Cb[String(Jb.id)] && Cb[String(Jb.id)].inst || {}, Mb = j(Lb.Comando).trim();
if (Mb && Db[Mb]) { zb[Jb.id] = Db[Mb]; return; }
if (!Ib.ints.length) return;
Eb++;
var Nb = Ib.ints[Math.min(Kb, Ib.ints.length - 1)]; zb[Jb.id] = zb[(Ib.ints[0].paralelo || /^p/.test(j(Ib.ints[0].tipoId))) ? Ib.ints[0].id : Nb.id];
});
});
return { mapa: zb, modulos: Ab, semVinculo: Eb };
}
function Ba(wb) {
var xb = k(wb.potLamp) && wb.potLamp > 0 ? Math.round(wb.potLamp * 10) / 10 : 0, yb = k(wb.fluxoLm) && wb.fluxoLm > 0 ? Math.round(wb.fluxoLm) : 0;
return xb ? String(xb).replace(".", ",") + " W" + (yb ? " / " + yb + " lm" : "") : (yb ? yb + " lm" : "");
}
function Ca(wb) {
var xb = {}, yb = {};
i(wb && wb.pontos).forEach(function (zb) {
if (zb.kind !== "luz" || !k(zb.va)) return;
var Ab = xb[zb.amb == null ? "~" + zb.id : zb.amb] = xb[zb.amb == null ? "~" + zb.id : zb.amb] || []; Ab.push(zb);
});
Object.keys(xb).forEach(function (zb) {
var Ab = xb[zb], Bb = Math.round(Ab.reduce(function (Fb, Gb) { return Fb + Gb.va; }, 0) + 1e-9), Cb = 0;
var Db = Ab.map(function (Fb, Gb) { var Hb = Math.floor(Fb.va + 1e-9); Cb += Hb; return { id: Fb.id, i: Gb, fl: Hb, fr: Fb.va - Hb }; });
var Eb = Math.max(0, Math.min(Db.length, Bb - Cb));
Db.slice().sort(function (Fb, Gb) { return (Gb.fr - Fb.fr) || (Fb.i - Gb.i); }).forEach(function (Fb, Gb) { Fb.v = Fb.fl + (Gb < Eb ? 1 : 0); });
Db.forEach(function (Fb) { yb[Fb.id] = Fb.v; });
});
return yb;
}
function Da(wb) {
var xb = Ca(wb), yb = {}, zb = {}, Ab = [], Bb = {}, Cb = [], Db = 0;
i(wb && wb.leitura && wb.leitura.ambientes).forEach(function (Eb) { yb[Eb.id] = j(Eb.nome); });
i(wb && wb.pontos).forEach(function (Eb) {
if (Eb.kind !== "luz") return;
var Fb = xb[Eb.id] != null ? xb[Eb.id] : (k(Eb.va) ? Math.round(Eb.va) : null);
if (Fb != null) {
var Gb = Eb.amb == null || !yb[Eb.amb] ? "~fora" : Eb.amb;
if (!zb[Gb]) { zb[Gb] = { id: Gb, nome: Gb === "~fora" ? "Fora dos ambientes lidos" : yb[Eb.amb], vas: [], soma: 0 }; Ab.push(Gb); }
zb[Gb].vas.push(Fb); zb[Gb].soma += Fb;
}
var Hb = j(Eb.lumTipo) || "Luminária (tipo não informado)", Ib = k(Eb.potLamp) ? Eb.potLamp : 0, Jb = k(Eb.fluxoLm) ? Eb.fluxoLm : 0, Kb = j(Eb.lumSinapi), Lb = [Hb, Ib, Jb, Kb].join("|");
var Mb = Bb[Lb] || (Bb[Lb] = { tipo: Hb, w: Ib, lm: Jb, sinapi: Kb, qtd: 0, vmin: null, vmax: null });
if (!Mb.qtd) Cb.push(Lb); Mb.qtd++; Db++;
if (Fb != null) { Mb.vmin = Mb.vmin == null ? Fb : Math.min(Mb.vmin, Fb); Mb.vmax = Mb.vmax == null ? Fb : Math.max(Mb.vmax, Fb); }
});
return { ambientes: Ab.map(function (Eb) { var Fb = zb[Eb]; Fb.texto = Fb.nome + ": " + Fb.vas.join(" + ") + " = " + Fb.soma + " VA"; return Fb; }), luminarias: Cb.map(function (Eb) { return Bb[Eb]; }), totalLuminarias: Db };
}
function Ea(wb, xb) { var yb = wb && wb.criterios; return yb && yb.alturaMedia && yb.alturaBaixa && yb.alturaAlta ? yb : (xb && xb.criteriosObra ? xb.criteriosObra() : (xb && xb.criterios ? xb.criterios() : {})); }
function Fa(wb, xb, yb) {
var zb = { F: 0, N: 0, PE: 0, R: 0 }, Ab = false;
i(wb.porTrecho && wb.porTrecho[yb]).forEach(function (Bb) { var Cb = xb[Bb], Db = Cb && Cb.cond && Cb.cond[yb]; if (Db) { Ab = true; zb.F += Db.F || 0; zb.N += Db.N || 0; zb.PE += Db.PE || 0; zb.R += Db.R || 0; } });
return Ab ? zb : null;
}
var Ga = b("EleSimbolos", "./elesimbolos.js"), Ha = Ga.classeAlt, Ia = Ga.ampDe, Ja = Ga.intTipo;
var Ka = Ga.criar({ L: A, T: C, cm: U, hPl: R, largTexto: function (wb, xb) { return d().largTexto(wb, xb); }, C_TOM: v, C_INT: w, C_LUZ: x, C_QD: y });
var La = Ka.simTomada, Ma = Ka.simPontoForca, Na = Ka.simLuz, Oa = Ka.simFita, Pa = Ka.simInt, Qa = Ka.simQuadro;
function Ra(wb, xb, yb, zb, Ab, Bb, Cb, Db) {
var Eb = Db ? 9.6 : 7.4, Fb = Db ? 2.7 : R(1.9), Gb = zb;
Bb.forEach(function (Hb) {
var Ib = Hb.k, Jb = Hb.h2 ? Hb.h2 * (Db ? 1.2 : 1) : Eb, Kb = yb + 11, Lb = Gb + Eb / 2;
B(wb, yb, Gb, Ab, Jb, "ELE-LEGENDA");
if (Ib === "tug") La(wb, Kb - 2.7, Lb, Hb.classe, Hb.amp, Hb.piso, 0);
else if (Ib === "luz") Na(wb, Kb, Lb, "100", "1", "a", false, 0);
else if (Ib === "fita") Oa(wb, [Kb - 7, Lb], [Kb + 7, Lb]);
else if (Ib === "luzp") { Na(wb, Kb - 1, Lb + 3.4, "100", "1", "a", true, -Math.PI / 2, true); C(wb, Kb + 4.2, Lb - 0.4, "100", 3.0); C(wb, Kb + 4.2, Lb + 3.2, "1 a", 3.0); }
else if (Ib === "int") Pa(wb, Kb - 3, Lb, Hb.letras, Hb.tipo, 0);
else if (Ib === "tue") Ma(wb, Kb - 2.7, Lb, false, 0);
else if (Ib === "ld") { Ma(wb, Kb - 2.7, Lb, true, 0); C(wb, Kb - 4.5, Lb + 3.4, "h=\"x\"m", R(1.5)); }
else if (Ib === "cp") B(wb, Kb - 1.1, Lb - 1.1, 2.2, 2.2, "ELE-PONTO");
else if (Ib === "qd") { B(wb, Kb - 3.5, Lb - 1.15, 7, 2.3, "ELE-PONTO"); wb.cheio([[Kb - 3.5, Lb + 1.15], [Kb + 3.5, Lb - 1.15], [Kb + 3.5, Lb + 1.15]], y, U("ELE-PONTO")); A(wb, Kb - 6.5, Lb, Kb - 3.5, Lb, "ELE-PONTO"); A(wb, Kb + 3.5, Lb, Kb + 6.5, Lb, "ELE-PONTO"); }
else if (Ib === "el") A(wb, Kb - 6, Lb, Kb + 6, Lb, "ELE-ELETRODUTO");
else if (Ib === "elw") A(wb, Kb - 6, Lb, Kb + 6, Lb, "ELE-ELETRODUTO-PAR");
else if (Ib === "elp") A(wb, Kb - 6, Lb, Kb + 6, Lb, "ELE-ELETRODUTO-PISO");
else if (Ib === "sb") wb.circ(Kb, Lb, 0.9, "ELE-ELETRODUTO", U("ELE-ELETRODUTO"));
else if (Ib === "med") { B(wb, Kb - 6, Lb - 2.4, 12, 4.8, "ELE-PONTO"); C(wb, Kb - 5, Lb - 0.4, "MED", R(1.6)); }
else if (Ib === "cond") { A(wb, Kb - 7, Lb, Kb + 7, Lb, "ELE-ELETRODUTO"); na(wb, Kb - 4.5, Lb, 1, 0, "F", 1.6); na(wb, Kb - 1.5, Lb, 1, 0, "N", 1.6); na(wb, Kb + 1.7, Lb, 1, 0, "PE", 1.6); na(wb, Kb + 4.7, Lb, 1, 0, "R", 1.6); }
var Mb = xb.quebrar(Hb.t, Fb, Ab - 26);
Mb.forEach(function (Nb, Ob) { C(wb, yb + 23, Lb + (Ob - (Mb.length - 1) / 2) * Fb * 1.42, Nb, Fb, { meio: true }); });
Gb += Jb;
});
void Cb;
return W(wb, yb, Gb + 2, "Legenda Planta Baixa", 4.6);
}
function Sa(wb) {
var xb = function (zb) { var Ab = wb[zb]; return Ab ? "a " + Math.round(Ab.valor * 100) + "cm do piso acabado" : "a \"x\" cm do piso acabado"; }, yb = [];
[10, 20].forEach(function (zb) {
[["baixa", "Baixa", "alturaBaixa"], ["media", "Média", "alturaMedia"], ["alta", "Alta", "alturaAlta"]].forEach(function (Ab) { yb.push({ k: "tug", classe: Ab[0], amp: zb, t: "Tomada " + Ab[1] + " 2P+T, " + zb + "A, " + xb(Ab[2]) }); });
});
yb.push({ k: "tug", classe: "baixa", amp: 10, piso: true, t: "Tomada de Piso 2P+T, 10A" }); yb.push({ k: "tug", classe: "baixa", amp: 20, piso: true, t: "Tomada de Piso 2P+T, 20A" });
yb.push({ k: "tue", t: "Ponto de Força (tomada de uso específico), a \"x\" cm do piso acabado" }); yb.push({ k: "ld", h2: 10.4, t: "Ponto de Força com saída de fio (ligação direta), a \"x\" cm do piso acabado" });
yb.push({ k: "int", tipo: "s", letras: ["a"], h2: 8, t: "Interruptor simples de uma seção" }); yb.push({ k: "int", tipo: "s", letras: ["a", "b"], h2: 11, t: "Conjunto de 2 Interruptores simples" });
yb.push({ k: "int", tipo: "s", letras: ["a", "b", "c"], h2: 12, t: "Conjunto de 3 Interruptores simples" }); yb.push({ k: "int", tipo: "p", letras: ["a"], h2: 8, t: "Interruptor paralelo (three-way)" });
yb.push({ k: "int", tipo: "i", letras: ["a"], h2: 8, t: "Interruptor intermediário (four-way) - S4w" });
yb.push({ k: "cond", t: "Condutores Fase, Neutro, Terra e Retorno, respectivamente" });
yb.push({ k: "luz", h2: 12, t: "Ponto de luz embutido no teto" }); yb.push({ k: "luzp", h2: 12, t: "Ponto de luz na parede, a \"x\" cm do piso acabado" });
yb.push({ k: "fita", t: "Fita de LED (sanca), no comprimento real; o círculo na ponta é o ponto do driver" });
yb.push({ k: "el", t: "Eletroduto corrugado flexível sobre o forro ou na laje (teto)" }); yb.push({ k: "elw", t: "Eletroduto corrugado flexível embutido na parede" }); yb.push({ k: "elp", t: "Eletroduto embutido no piso" });
yb.push({ k: "cp", t: "Caixa de passagem" }); yb.push({ k: "sb", t: "Subida / descida de eletroduto na parede" });
yb.push({ k: "qd", h2: 9, t: "Quadro de distribuição de luz e força embutido" }); yb.push({ k: "med", t: "Caixa para medidor" });
return yb;
}
function Ta(wb, xb) {
if (!xb) return wb;
var yb = function (Ab) {
if (Ab.k === "tug") return "tug:" + Ab.classe + ":" + Ab.amp + ":" + (Ab.piso ? 1 : 0);
if (Ab.k === "int") return "int:" + (Ab.tipo === "p" ? "p:1" : Ab.tipo === "i" ? "i:1" : "s:" + Ab.letras.length);
return Ab.k;
};
var zb = wb.filter(function (Ab) { return xb[yb(Ab)]; });
return zb.length ? zb : wb;
}
function Ua(wb, xb, yb, zb, Ab, Bb, Cb, Db, Eb) {
var Fb = Q; Q = k(Bb) ? Bb : 2.0;
try { var Gb = b("EleRegras", "./eleregras.js"), Hb = Ea(Ab, Gb); return Ra(wb, d(), xb, yb, zb, Db ? Sa(Hb) : Ta(Sa(Hb), Cb), Ab, Eb); }
finally { Q = Fb; }
}
function Va(wb, xb) {
var yb = wb.leitura || {}, zb = [];
Object.keys(yb.porParede || {}).forEach(function (Cb) { var Db = yb.porParede[Cb]; if ((Db.pav || 0) === xb.k && i(Db.pts).length >= 3) i(Db.pts).forEach(function (Eb) { zb.push(Eb); }); });
i(yb.ambientes).filter(function (Cb) { return (Cb.pav || 0) === xb.k; }).forEach(function (Cb) { i(Cb.pts).forEach(function (Db) { zb.push(Db); }); });
if (!zb.length) return null;
var Ab = zb.map(function (Cb) { return Cb[0]; }), Bb = zb.map(function (Cb) { return Cb[1]; });
return { dx: Math.max.apply(null, Ab) - Math.min.apply(null, Ab), dz: Math.max.apply(null, Bb) - Math.min.apply(null, Bb) };
}
function Wa(wb, xb, yb, zb) {
var Ab = Va(wb, xb); if (!Ab) return null;
for (var Bb = 0; Bb < J.escalasU.length; Bb++) { var Cb = 1000 / J.escalasU[Bb]; if (Ab.dx * Cb <= yb && Ab.dz * Cb <= zb) return J.escalasU[Bb]; }
return null;
}
function Xa(wb, xb, yb) {
var zb = wb.D, Ab = yb, Bb = d(), Cb = wb.A, Db = Cb.leitura || {}, Eb = b("EleRegras", "./eleregras.js"), Fb = Ea(Cb, Eb), Gb = Eb;
var Hb = Ya(Cb, xb); if (!Hb) return { escala: "SEM ESCALA" };
var Ib = Hb.x0, Jb = Hb.x1, Kb = Hb.z0, Lb = Hb.z1;
var Mb = Ab.w - 16, Nb = Ab.h - 24, Ob = J.escalasU[J.escalasU.length - 1];
for (var Pb = 0; Pb < J.escalasU.length; Pb++) { var Qb = 1000 / J.escalasU[Pb]; if ((Jb - Ib) * Qb <= Mb && (Lb - Kb) * Qb <= Nb) { Ob = J.escalasU[Pb]; break; } }
var Rb = 1000 / Ob, Sb = Ab.x + 8 + (Mb - (Jb - Ib) * Rb) / 2, Tb = Ab.y + 4 + Math.max(0, (Nb - (Lb - Kb) * Rb) / 2);
var Ub = ab(zb, Cb, xb, { k: Rb, x0: Ib, z0: Kb, ox: Sb, oy: Tb, areaD: [Ab.x + 2, Ab.y + 2, Ab.x + Ab.w - 2, Ab.y + Ab.h - 18], estado: wb.op && wb.op.estado });
var Vb = Ub.nLig, Wb = Ub.nTronco, Xb = Ub.omitidos, Yb = Ub.legUso, Zb = Ub.diag, _b = Ub.lc || {};
var $b = wb.legendaCompleta ? Sa(Fb) : Ta(Sa(Fb), Yb);
var ac = wb.leg || {}, bc = Ra(new Bb.Desenho(zb.E, []), Bb, 0, 0, ac.w || S.legW, $b, Cb), cc = Math.max(ac.y != null ? ac.y : Ab.y, (ac.baixo != null ? ac.baixo : Ab.y + Ab.h) - bc);
ac.hLeg = bc; ac.yReal = cc; ac.fim = Ra(zb, Bb, ac.x != null ? ac.x : Ab.x, cc, ac.w || S.legW, $b, Cb); wb.legItens = $b;
var dc = wb.tituloPlanta || "Planta Baixa", ec = Ab.y + Ab.h - 12;
ec = W(zb, Ab.x + 2, ec, dc, 5.2); C(zb, Ab.x + 4, ec + 3.4, "1 : " + Ob, 2.8);
Bb.quebrar(Vb + " ligação(ões) de desenho (" + Wb + " tronco(s) a partir do QD) e " + (Cb.pontos.filter(function (fc) { return (fc.pav || 0) === xb.k && fc.caixaP; }).length) + " ponto(s) neste pavimento" + (Xb ? "; " + Xb + " rótulo(s) sem lugar livre (a linha não pode ser coberta): ver as tabelas" : "") + ". Traçado de desenho ponto a ponto (representação): os metros de eletroduto e de cabo das listas vêm do modelo 3D." + (_b.semVinculo ? " Letra de comando: " + _b.semVinculo + " luminária(s) sem vínculo interruptor-luminária no modelo: letra pela ordem do interruptor no ambiente." : " Letra de comando: pelo vínculo interruptor-luminária do modelo."), 1.6, Ab.w - 16 - Bb.largTexto(dc, 5.2)).forEach(function (fc, gc) { C(zb, Ab.x + 8 + Bb.largTexto(dc, 5.2), Ab.y + Ab.h - 8 + gc * 2.2, fc, 1.6); });
void Yb;
return { escala: "1:" + Ob, eletrodutos: Vb, pontos: Ub.nSimb, esc: Ob, diag: Zb };
}
function Ya(wb, xb, yb) {
var zb = wb.leitura || {}, Ab = [];
Object.keys(zb.porParede || {}).forEach(function (Db) { var Eb = zb.porParede[Db]; if ((Eb.pav || 0) === xb.k && i(Eb.pts).length >= 3) i(Eb.pts).forEach(function (Fb) { Ab.push(Fb); }); });
if (yb) i(zb.paredesPlanta).forEach(function (Db) { if ((Db.pav || 0) === xb.k && i(Db.pts).length >= 3) i(Db.pts).forEach(function (Eb) { Ab.push(Eb); }); });
i(zb.ambientes).forEach(function (Db) { if ((Db.pav || 0) === xb.k) i(Db.pts).forEach(function (Eb) { Ab.push(Eb); }); });
if (!Ab.length) return null;
var Bb = Ab.map(function (Db) { return Db[0]; }), Cb = Ab.map(function (Db) { return Db[1]; });
return { x0: Math.min.apply(null, Bb), x1: Math.max.apply(null, Bb), z0: Math.min.apply(null, Cb), z1: Math.max.apply(null, Cb) };
}
function Za(wb, xb) {
var yb = Ya(wb, xb, true); if (!yb) return null;
var zb = { x0: yb.x0, x1: yb.x1, z0: yb.z0, z1: yb.z1 }, Ab = wb.leitura || {}, Bb = {}, Cb = (i(Ab.pavimentos)[xb.k] || {}).cota || 0, Db = (i(Ab.pavimentos)[xb.k + 1] || {}).cota;
function Eb(Gb, Hb) { if (!k(Gb) || !k(Hb)) return; if (Gb < zb.x0) zb.x0 = Gb; if (Gb > zb.x1) zb.x1 = Gb; if (Hb < zb.z0) zb.z0 = Hb; if (Hb > zb.z1) zb.z1 = Hb; }
i(wb.circuitos).forEach(function (Gb) { i(Gb.pontos).forEach(function (Hb) { Bb[Hb] = 1; }); });
i(wb.pontos).forEach(function (Gb) { if ((Gb.pav || 0) === xb.k && Gb.caixaP && Bb[Gb.id]) Eb(Number(Gb.caixaP[0]), Number(Gb.caixaP[2])); });
if (wb.quadro && wb.quadro.p && (wb.quadro.y == null || Math.abs(wb.quadro.y - Cb) < 1.5)) Eb(Number(wb.quadro.p[0]), Number(wb.quadro.p[2]));
var Fb = (wb.grafo && wb.grafo.trechos) || {};
Object.keys(Fb).forEach(function (Gb) { var Hb = Fb[Gb]; if (!Hb || !Hb.p1 || !Hb.p2 || !K(wb, Gb, Hb, xb.k, Cb, Db)) return; Eb(Number(Hb.p1.x), Number(Hb.p1.z)); Eb(Number(Hb.p2.x), Number(Hb.p2.z)); });
return zb;
}
function _a(wb, xb, yb, zb, Ab) {
var Bb = b("ArqDesenho", "./arqdesenho.js"), Cb = xb.porParede || {}, Db = [], Eb = {};
var Fb = i(xb.paredesPlanta && xb.paredesPlanta.length ? xb.paredesPlanta : Object.keys(Cb).map(function (Lb) { return Cb[Lb]; })).filter(function (Lb) { return (Lb.pav || 0) === yb.k && i(Lb.pts).length >= 3; });
var Gb = {}; Fb.forEach(function (Lb) { Gb[Lb.id] = Lb; });
var Hb = i(xb.vaos).filter(function (Lb) { return (Lb.pav || 0) === yb.k; }).map(function (Lb) {
var Mb = Gb[Lb.parede] || Cb[Lb.parede]; if (!Mb || !k(Mb.cx) || !k(Mb.cz)) return null;
var Nb = Number(Mb.rotY) || 0, Ob = [Math.cos(Nb), -Math.sin(Nb)];
return { id: Lb.id, parede: Lb.parede, largura: Lb.largura, x: Mb.cx + Ob[0] * (Number(Lb.t) || 0), z: Mb.cz + Ob[1] * (Number(Lb.t) || 0) };
}).filter(Boolean);
var Ib = Fb.filter(function (Lb) { return !Lb.arco; }), Jb = Fb.filter(function (Lb) { return !!Lb.arco; });
if (Bb && Bb.emendarParedes) { try { Ib = Bb.emendarParedes(Ib); } catch (Lb) { } }
if (Bb && Bb.cortarParedesNosVaos) { try { Ib = Bb.cortarParedesNosVaos(Ib, Hb, Db); } catch (Lb) { Db = []; } }
var Kb = Ib.concat(Jb).map(function (Lb) { return i(Lb.pts).map(function (Mb) { return zb(Mb[0], Mb[1]); }); });
Kb.forEach(function (Lb) { wb.poli(Lb, "ELE-ARQ-PAR", true, U("ELE-ARQ-PAR")); });
Kb.forEach(function (Lb) { wb.cheio(Lb, Ab || "#d9d9d9", U("ELE-ARQ")); });
i(xb.pilaresPlanta).filter(function (Lb) { return (Lb.pav || 0) === yb.k && i(Lb.pts).length >= 3; }).forEach(function (Lb) {
var Mb = Lb.pts.map(function (Nb) { return zb(Nb[0], Nb[1]); }); wb.cheio(Mb, "#8c8c8c", U("ELE-ARQ")); wb.poli(Mb, "ELE-ARQ", true, U("ELE-ARQ"));
});
Db.forEach(function (Lb) { Eb[Lb.id] = 1; });
return Eb;
}
function $a(wb) {
var xb = {}, yb = 0, zb = 0;
i(wb).forEach(function (Ab) { var Bb = Number(Ab) || 0; if (Bb) xb[Bb] = (xb[Bb] || 0) + 1; });
Object.keys(xb).map(Number).sort(function (Ab, Bb) { return Ab - Bb; }).forEach(function (Ab) { if (xb[Ab] > zb || (xb[Ab] === zb && Ab === 2.5)) { zb = xb[Ab]; yb = Ab; } });
return yb || 2.5;
}
function ab(wb, xb, yb, zb) {
zb = zb || {};
var Ab = Q; Q = k(zb.tmin) ? zb.tmin : 0;
if (zb.etapas) {
var Bb = Q;
zb.etapas.com = function (Cb) { var Db = Q; Q = Bb; try { return Cb(); } finally { Q = Db; } };
}
try { return bb(wb, xb, yb, zb); } finally { Q = Ab; }
}
function bb(wb, xb, yb, zb) {
var Ab = d(), Bb = xb.leitura || {}, Cb = b("EleRegras", "./eleregras.js"), Db = Ea(xb, Cb), Eb = Cb;
var Fb = Object.keys(Bb.porParede || {}).map(function (yf) { return Bb.porParede[yf]; }).filter(function (yf) { return (yf.pav || 0) === yb.k && i(yf.pts).length >= 3; });
var Gb = i(Bb.ambientes).filter(function (yf) { return (yf.pav || 0) === yb.k; });
var Hb = zb.k, Ib = zb.x0, Jb = zb.z0, Kb = zb.ox, Lb = zb.oy, Mb = zb.areaD, Nb = typeof zb.marca === "function" ? zb.marca : function () {}, Ob = !!zb.rapido;
var Pb = typeof zb.peca === "function" ? zb.peca : function () {};
function Qb(yf, zf) { return [Kb + (yf - Ib) * Hb, Lb + (zf - Jb) * Hb]; }
Nb("arquitetura");
var Rb = zb.paredesArq ? _a(wb, Bb, yb, Qb, zb.corParede) : null;
if (!Rb) Fb.forEach(function (yf) { var zf = yf.pts.map(function (Af) { return Qb(Af[0], Af[1]); }); wb.cheio(zf, "#a8a8a8", U("ELE-ARQ")); wb.poli(zf, "ELE-ARQ", true, U("ELE-ARQ")); });
Gb.forEach(function (yf) { if (yf.cls && yf.cls.grupo === "externa") wb.poli(i(yf.pts).map(function (zf) { return Qb(zf[0], zf[1]); }), "ELE-AREXT", true, U("ELE-AREXT")); });
i(Bb.vaos).forEach(function (yf) {
if ((yf.pav || 0) !== yb.k) return;
var zf = (Bb.porParede || {})[yf.parede]; if (!zf) return;
var Af = Number(zf.rotY) || 0, Bf = [Math.cos(Af), -Math.sin(Af)], Cf = [Math.sin(Af), Math.cos(Af)], Df = [zf.cx + Bf[0] * yf.t, zf.cz + Bf[1] * yf.t], Ef = yf.largura / 2, Ff = (zf.espessura || 0.15) / 2 + 0.005;
var Gf = [[Df[0] - Bf[0] * Ef - Cf[0] * Ff, Df[1] - Bf[1] * Ef - Cf[1] * Ff], [Df[0] + Bf[0] * Ef - Cf[0] * Ff, Df[1] + Bf[1] * Ef - Cf[1] * Ff], [Df[0] + Bf[0] * Ef + Cf[0] * Ff, Df[1] + Bf[1] * Ef + Cf[1] * Ff], [Df[0] - Bf[0] * Ef + Cf[0] * Ff, Df[1] - Bf[1] * Ef + Cf[1] * Ff]].map(function (Of) { return Qb(Of[0], Of[1]); });
if (!Rb) wb.s.push('<polygon points="' + Gf.map(function (Of) { return l(Of[0]) + "," + l(Of[1]); }).join(" ") + '" fill="#fff" stroke="none"/>');
else if (!Rb[yf.id]) wb.cheio(Gf, "#ffffff", U("ELE-ARQ"));
A(wb, Gf[0][0], Gf[0][1], Gf[3][0], Gf[3][1], "ELE-ARQ"); A(wb, Gf[1][0], Gf[1][1], Gf[2][0], Gf[2][1], "ELE-ARQ");
if (yf.tipo === "janela") A(wb, (Gf[0][0] + Gf[3][0]) / 2, (Gf[0][1] + Gf[3][1]) / 2, (Gf[1][0] + Gf[2][0]) / 2, (Gf[1][1] + Gf[2][1]) / 2, "ELE-ARQ");
else if (yf.tipo !== "vao" && !/correr/i.test(j(yf.famId)) && !yf.correr) {
var Hf = yf.abreFora ? 1 : -1, If = yf.maoDireita ? 1 : -1;
function Qd(Of, Pf) { return Qb(Df[0] + Bf[0] * Of + Cf[0] * Pf, Df[1] + Bf[1] * Of + Cf[1] * Pf); }
var Jf = Qd(If * Ef, 0), Kf = Qd(If * Ef, Hf * yf.largura), Lf = [];
A(wb, Jf[0], Jf[1], Kf[0], Kf[1], "ELE-ARQ");
for (var Mf = 0; Mf <= 14; Mf++) { var Nf = Mf / 14 * Math.PI / 2; Lf.push(Qd(If * (Ef - yf.largura * Math.sin(Nf)), Hf * yf.largura * Math.cos(Nf))); }
wb.poli(Lf, "ELE-ARQ", false, U("ELE-ARQ"));
}
});
var Sb = xb.grafo || {}, Tb = Sb.trechos || {}, Ub = (i(Bb.pavimentos)[yb.k] || {}).cota || 0, Vb = (i(Bb.pavimentos)[yb.k + 1] || {}).cota;
var Wb = Aa(xb, zb.estado), Xb = Wb.mapa, Yb = Ca(xb), Zb = {}, _b = {}, $b = {}, ac = { el: 0, elp: 0, sb: 0, cond: 0, cp: 0, qd: 0 }, bc = 0, cc = 0;
i(xb.circuitos).forEach(function (yf) { _b[yf.id] = yf; i(yf.pontos).forEach(function (zf) { $b[zf] = yf.id; }); });
Object.keys(Tb).forEach(function (yf) {
var zf = Tb[yf]; if (!zf || !zf.p1 || !zf.p2) return;
if (!K(xb, yf, zf, yb.k, Ub, Vb)) return;
if (Math.abs(Number(zf.p1.x) - Number(zf.p2.x)) + Math.abs(Number(zf.p1.z) - Number(zf.p2.z)) < 0.02) ac.sb++; else if (zf.aplicacao === "piso") ac.elp++; else ac.el++;
});
function dc(yf, zf) { return Math.sqrt(Math.pow(zf[0] - yf[0], 2) + Math.pow(zf[1] - yf[1], 2)); }
function ec(yf, zf, Af) { var Bf = Af[0] - zf[0], Cf = Af[1] - zf[1], Df = Bf * Bf + Cf * Cf || 1e-9, Ef = Math.max(0, Math.min(1, ((yf[0] - zf[0]) * Bf + (yf[1] - zf[1]) * Cf) / Df)); return Math.hypot(yf[0] - (zf[0] + Ef * Bf), yf[1] - (zf[1] + Ef * Cf)); }
function fc(yf, zf) {
var Af = false;
for (var Bf = 0, Cf = zf.length - 1; Bf < zf.length; Cf = Bf++) { var Df = zf[Bf][0], Ef = zf[Bf][1], Ff = zf[Cf][0], Gf = zf[Cf][1]; if (((Ef > yf[1]) !== (Gf > yf[1])) && (yf[0] < (Ff - Df) * (yf[1] - Ef) / (Gf - Ef) + Df)) Af = !Af; }
return Af;
}
function gc(yf, zf, Af) {
var Bf = Af * Af * 1.01, Cf = yf[0], Df = yf[1];
for (var Ef = 0, Ff = zf.length; Ef < Ff; Ef++) {
var Gf = zf[Ef], Hf = zf[(Ef + 1) % Ff], If = Hf[0] - Gf[0], Jf = Hf[1] - Gf[1], Kf = If * If + Jf * Jf || 1e-9, Lf = ((Cf - Gf[0]) * If + (Df - Gf[1]) * Jf) / Kf; if (Lf < 0) Lf = 0; else if (Lf > 1) Lf = 1;
var Mf = Cf - (Gf[0] + Lf * If), Nf = Df - (Gf[1] + Lf * Jf); if (Mf * Mf + Nf * Nf < Bf && Math.hypot(Mf, Nf) < Af) return true;
}
return false;
}
function hc(yf, zf) { var Af = 1e9; for (var Bf = 0; Bf < zf.length; Bf++) Af = Math.min(Af, ec(yf, zf[Bf], zf[(Bf + 1) % zf.length])); return Af; }
var ic = [];
Fb.forEach(function (yf) { var zf = yf.pts; for (var Af = 0; Af < zf.length; Af++) { var Bf = zf[Af], Cf = zf[(Af + 1) % zf.length]; if (Math.abs(Bf[0] - Cf[0]) + Math.abs(Bf[1] - Cf[1]) > 0.05) ic.push([Bf, Cf, Number(yf.espessura) || 0.15]); } });
function jc(yf, zf, Af) {
var Bf = null, Cf = null, Df = 1e9;
Gb.forEach(function (Ef) {
var Ff = i(Ef.pts); if (Ff.length < 3) return;
if (fc([yf, zf], Ff) && (!Bf || Ef.id === Af)) Bf = Ef;
var Gf = hc([yf, zf], Ff); if (Gf < Df - 0.03 || (Math.abs(Gf - Df) <= 0.03 && Ef.id === Af)) { Df = Gf; Cf = Ef; }
});
return Bf || (Df < 0.4 ? Cf : null);
}
function kc(yf, zf, Af, Bf) {
var Cf = null, Df = 1e9;
ic.forEach(function (Ef) {
var Ff = Ef[1][0] - Ef[0][0], Gf = Ef[1][1] - Ef[0][1], Hf = Ff * Ff + Gf * Gf, If = Math.sqrt(Hf), Jf = Math.max(0, Math.min(1, ((yf - Ef[0][0]) * Ff + (zf - Ef[0][1]) * Gf) / Hf));
var Kf = Ef[0][0] + Jf * Ff, Lf = Ef[0][1] + Jf * Gf, Mf = Math.sqrt(Math.pow(yf - Kf, 2) + Math.pow(zf - Lf, 2));
if (Mf >= Df) return;
var Nf = -Gf / If, Of = Ff / If, Pf;
if (Af) { if (fc([Kf + Nf * 0.12, Lf + Of * 0.12], Af.pts)) Pf = 1; else if (fc([Kf - Nf * 0.12, Lf - Of * 0.12], Af.pts)) Pf = -1; else return; }
else { Pf = (Nf * (yf - Kf) + Of * (zf - Lf)) >= 0 ? 1 : -1; if (Bf) Pf = -Pf; }
Df = Mf; Cf = { fx: Kf, fz: Lf, nx: Nf * Pf, nz: Of * Pf, ed: Ef, t: Jf * If };
});
return Cf && Df <= 0.25 ? Cf : null;
}
function lc(yf) {
var zf = { F: 0, N: 0, PE: 0, R: 0 }, Af = false;
Object.keys(yf && yf.cond || {}).forEach(function (Bf) { var Cf = yf.cond[Bf]; Af = true; zf.F = Math.max(zf.F, Cf.F || 0); zf.N = Math.max(zf.N, Cf.N || 0); zf.PE = Math.max(zf.PE, Cf.PE || 0); zf.R = Math.max(zf.R, Cf.R || 0); });
return Af ? zf : null;
}
function mc(yf, zf, Af, Bf, Cf, Df) { var Ef = Math.cos(zf), Ff = Math.sin(zf), Gf = (Af + Bf) / 2, Hf = (Cf + Df) / 2; return { t: "o", c: [yf[0] + Gf * Ef - Hf * Ff, yf[1] + Gf * Ff + Hf * Ef], u: [Ef, Ff], v: [-Ff, Ef], hu: (Bf - Af) / 2, hv: (Df - Cf) / 2 }; }
function nc(yf) { return yf.t === "c" ? yf.r : Math.sqrt(yf.hu * yf.hu + yf.hv * yf.hv); }
function oc(yf, zf, Af) {
if (zf.t === "c") return dc(yf, zf.c) < zf.r + Af;
var Bf = yf[0] - zf.c[0], Cf = yf[1] - zf.c[1], Df = zf.hu + zf.hv + Af;
if (Bf > Df || Bf < -Df || Cf > Df || Cf < -Df) return false;
return Math.abs(Bf * zf.u[0] + Cf * zf.u[1]) < zf.hu + Af && Math.abs(Bf * zf.v[0] + Cf * zf.v[1]) < zf.hv + Af;
}
function pc(yf, zf, Af) {
if (yf.t === "c") return yf.r + 0.3;
var Bf = zf[0] - yf.c[0], Cf = zf[1] - yf.c[1], Df = Bf * yf.u[0] + Cf * yf.u[1], Ef = Bf * yf.v[0] + Cf * yf.v[1], Ff = Af[0] * yf.u[0] + Af[1] * yf.u[1], Gf = Af[0] * yf.v[0] + Af[1] * yf.v[1], Hf = 1e9;
if (Math.abs(Ff) > 1e-9) Hf = Math.min(Hf, ((Ff > 0 ? yf.hu : -yf.hu) - Df) / Ff);
if (Math.abs(Gf) > 1e-9) Hf = Math.min(Hf, ((Gf > 0 ? yf.hv : -yf.hv) - Ef) / Gf);
return Math.max(0, Hf) + 0.3;
}
var qc = { F: 2, N: 2, PE: 2 };
var rc = [], sc = [], tc = {}, uc = {}, vc = {}, wc = {}, xc = [], yc = null;
var zc = {}; i(zb.estado && zb.estado.familias).forEach(function (yf) { if (yf && yf.id != null) zc[String(yf.id)] = yf; });
i(xb.pontos).forEach(function (yf) {
if ((yf.pav || 0) !== yb.k || !yf.caixaP || !$b[yf.id]) return;
var zf = $b[yf.id], Af = yf.caixaP[0], Bf = yf.caixaP[2], Cf = Qb(Af, Bf), Df = jc(Af, Bf, yf.amb), Ef = Gb.filter(function (Uf) { return Uf.id === yf.amb; })[0];
var Ff = k(yf.h) ? yf.h : 0.3, Gf = yf.kind === "luz" && !!zc[yf.id] && Ga.ehFita(zc[yf.id].famId), Hf = !Gf && yf.kind === "luz" && !!(Ef && k(Ef.pe) && k(yf.h) && Ff < Ef.pe - 0.3) && !!kc(Af, Bf, Df);
var If = yf.kind === "luz" && !Ef && k(yf.h) && Ff < 2.5 && Fb.some(function (Uf) { return i(Uf.pts).length >= 3 && fc([Af, Bf], Uf.pts); }) && !!kc(Af, Bf, null, true);
if (If) Hf = true;
var Jf = { p: yf, cid: zf, am: Df, ambE: yf.amb || (Df ? Df.id : null), parede: Hf, fora: !!If, nrm: [1, 0], ang: 0, caixa: false, t: 0, edge: -1, real: Cf, piso: false };
(wc[zf] = wc[zf] || { amb: {} }).amb[Jf.ambE] = 1;
if (Gf) {
var Kf = zc[yf.id], Lf = j(Kf.inst && Kf.inst.Sanca), Mf = !Lf ? null : sc.filter(function (Uf) { return Uf.fitas && Uf.sanca === Lf && Uf.cid === zf; })[0];
if (Mf) { Mf.vaFita += Yb[yf.id] != null ? Yb[yf.id] : (k(yf.va) ? yf.va : 0); tc[yf.id] = tc[Mf.p.id]; return; }
Jf.fitas = Lf ? Object.keys(zc).map(function (Uf) { return zc[Uf]; }).filter(function (Uf) { return Ga.ehFita(Uf.famId) && j(Uf.inst && Uf.inst.Sanca) === Lf; }) : [Kf]; Jf.sanca = Lf; Jf.vaFita = Yb[yf.id] != null ? Yb[yf.id] : (k(yf.va) ? yf.va : 0);
}
if (yf.kind === "luz" && !Hf) {
var Nf = sc.filter(function (Uf) { return Uf.p.kind === "luz" && !Uf.parede && Uf.p.caixaP && Math.hypot(Uf.p.caixaP[0] - Af, Uf.p.caixaP[2] - Bf) < 0.03 && Math.abs(Uf.p.caixaP[1] - yf.caixaP[1]) < 0.1; })[0];
if (Nf) { tc[yf.id] = tc[Nf.p.id]; rc.push([Nf.p.id, yf.id]); return; }
for (var Of = 0; Of < 6 && sc.some(function (Uf) { return Uf.p.kind === "luz" && !Uf.parede && Math.hypot(Uf.q[0] - Cf[0], Uf.q[1] - Cf[1]) < 8.6; }); Of++) Cf = [Cf[0] + 12, Cf[1]];
Jf.q = Cf; Jf.o = Cf; Jf.cen = Cf; Jf.forma = { t: "c", c: Cf, r: 4.2 };
}
else {
var Pf = If ? kc(Af, Bf, null, true) : kc(Af, Bf, Df), Qf = yf.kind === "interruptor" ? 3.0 : 2.8;
if (Pf) { Jf.caixa = true; Jf.q = Qb(Pf.fx, Pf.fz); Jf.ang = Math.atan2(Pf.nz, Pf.nx); Jf.nrm = [Pf.nx, Pf.nz]; Jf.t = Pf.t; Jf.edge = ic.indexOf(Pf.ed); }
else Jf.q = [Cf[0] - Qf, Cf[1]];
Jf.o = Jf.caixa ? [Jf.q[0] - Jf.nrm[0] * 1.55, Jf.q[1] - Jf.nrm[1] * 1.55] : Jf.q; Jf.fim = Jf.caixa ? [Jf.q[0] - Jf.nrm[0] * 0.4, Jf.q[1] - Jf.nrm[1] * 0.4] : null;
Jf.cen = [Jf.o[0] + Jf.nrm[0] * Qf, Jf.o[1] + Jf.nrm[1] * Qf];
var Rf = Jf.caixa ? 0.45 : 1.1;
if (yf.kind === "luz") Jf.forma = mc(Jf.o, Jf.ang, Rf, 4.7, -2.8, 2.8);
else if (yf.kind === "interruptor") {
var Sf = Ja(yf).tipo;
var Tf = Sf === "p" ? null : sc.filter(function (Uf) { return Uf.p.kind === "interruptor" && Ja(Uf.p).tipo === Sf && Uf.caixa === Jf.caixa && Uf.edge === Jf.edge && Math.hypot(Uf.p.caixaP[0] - Af, Uf.p.caixaP[2] - Bf) < 0.15; })[0];
if (Tf) { (Tf.junto = Tf.junto || []).push(Jf); tc[yf.id] = tc[Tf.p.id]; return; }
Jf.forma = mc(Jf.o, Jf.ang, Rf, 6.2, -2.6, 2.6);
}
else if (yf.kind === "tue") Jf.forma = mc(Jf.o, Jf.ang, Rf, 5.4, -1.5, 1.5);
else { Jf.piso = /piso/.test(j(yf.famId)) || Ff < 0.1; Jf.forma = mc(Jf.o, Jf.ang, Rf, Jf.piso ? 5.9 : 5.4, Jf.piso ? -2.1 : -1.9, Jf.piso ? 2.1 : 1.9); }
}
sc.push(Jf);
tc[yf.id] = { id: yf.id, c: Jf.cen, f: Jf.forma, R: nc(Jf.forma) + 1.2, circ: yf.kind === "luz" && !Hf, sm: Jf, fim: Jf.fim || null };
});
Gb.forEach(function (yf) {
var zf = i(xb.pontos).filter(function (Cf) { return Cf.kind === "luz" && Cf.amb === yf.id && Cf.caixaP && (Cf.pav || 0) === yb.k; })[0];
if (zf && tc[zf.id]) uc[yf.id] = zf.id;
else { var Af = zf ? Qb(zf.caixaP[0], zf.caixaP[2]) : Qb(yf.cx, yf.cz), Bf = "V:" + yf.id; tc[Bf] = { id: Bf, c: Af, f: { t: "c", c: Af, r: 0 }, R: 0, circ: false }; uc[yf.id] = Bf; }
});
var Ac = xb.quadro && xb.quadro.p && (xb.quadro.y == null || Math.abs(xb.quadro.y - Ub) < 1.5) ? kc(xb.quadro.p[0], xb.quadro.p[2], jc(xb.quadro.p[0], xb.quadro.p[2], xb.quadro.amb)) : null;
var Bc = xb.quadro && xb.quadro.p && (xb.quadro.y == null || Math.abs(xb.quadro.y - Ub) < 1.5) ? (Ac ? Qb(Ac.fx, Ac.fz) : Qb(xb.quadro.p[0], xb.quadro.p[2])) : null;
var Cc = Bc && Ac ? [Bc[0] + Ac.nx * 3.2, Bc[1] + Ac.nz * 3.2] : Bc;
if (Cc) tc.QD = { id: "QD", c: Cc, f: { t: "c", c: Cc, r: 2.4 }, R: 4.8, circ: false, fim: Ac ? [Bc[0] + Ac.nx * 0.3, Bc[1] + Ac.nz * 0.3] : null };
var Dc = {};
function Ec(yf, zf, Af) { var Bf = {}, Cf = {}; Object.keys(zf).forEach(function (Df) { Cf[Df] = zf[Df]; }); Bf[yf] = { c: Cf, papel: Af }; return Bf; }
function Fc(yf, zf) { Object.keys(zf).forEach(function (Af) { var Bf = yf[Af] || (yf[Af] = { c: {}, papel: zf[Af].papel }); if (Bf.papel !== zf[Af].papel) Bf.papel = "misto"; Object.keys(zf[Af].c).forEach(function (Cf) { Bf.c[Cf] = Math.max(Bf.c[Cf] || 0, zf[Af].c[Cf]); }); }); }
function Gc(yf, zf, Af, Bf) {
if (yf === zf || !tc[yf] || !tc[zf]) return;
var Cf = yf < zf ? yf + "|" + zf : zf + "|" + yf, Df = Dc[Cf];
if (!Df) Df = Dc[Cf] = { a: yf, b: zf, circ: {}, dir: Bf };
Fc(Df.circ, Af);
}
function Hc(yf) { var zf = {}; yf.forEach(function (Af) { Fc(zf, Af); }); return zf; }
function Ic(yf) {
var zf = Wb.modulos[yf.p.id] || [], Af = [];
i(xb.pontos).forEach(function (Bf) { if (Bf.kind === "luz" && (Bf.pav || 0) === yb.k && tc[Bf.id] && (tc[Bf.id].sm ? tc[Bf.id].sm.ambE : Bf.amb) === yf.ambE && zf.indexOf(Xb[Bf.id]) >= 0) Af.push(Bf.id); });
return Af;
}
var Jc = [];
function Kc(yf) {
var zf = [-yf.nrm[1], yf.nrm[0]], Af = ic[yf.edge], Bf = Af ? Math.hypot(Af[1][0] - Af[0][0], Af[1][1] - Af[0][1]) : 0, Cf = tc[yf.p.id], Df = 0.6;
function Ef(Of, Pf) { return Of ? [Of[0] + Pf[0], Of[1] + Pf[1]] : Of; }
for (var Ff = 0; Ff < 6; Ff++) {
var Gf = yf.forma, Hf = Jc.filter(function (Of) {
if (Of.edge !== yf.edge || !Of.forma || Of.forma.t !== "o") return false;
var Pf = Of.forma, Qf = [Gf.c[0] - Pf.c[0], Gf.c[1] - Pf.c[1]];
return Math.abs(Qf[0] * zf[0] + Qf[1] * zf[1]) < Gf.hv + Pf.hv + Df - 1e-6 && Math.abs(Qf[0] * yf.nrm[0] + Qf[1] * yf.nrm[1]) < Gf.hu + Pf.hu;
})[0];
if (!Hf) break;
var If = Hf.forma, Jf = (Gf.c[0] - If.c[0]) * zf[0] + (Gf.c[1] - If.c[1]) * zf[1], Kf = (yf.p.caixaP[0] - Hf.p.caixaP[0]) * zf[0] + (yf.p.caixaP[2] - Hf.p.caixaP[2]) * zf[1];
var Lf = Math.abs(Jf) > 1e-6 ? (Jf > 0 ? 1 : -1) : (Kf < 0 ? -1 : 1), Mf = Lf * (Gf.hv + If.hv + Df) - Jf, Nf = [zf[0] * Mf, zf[1] * Mf];
yf.q = Ef(yf.q, Nf); yf.o = Ef(yf.o, Nf); yf.cen = Ef(yf.cen, Nf); yf.fim = Ef(yf.fim, Nf); Gf.c = Ef(Gf.c, Nf);
if (Bf > 0) yf.t += (Nf[0] * (Af[1][0] - Af[0][0]) + Nf[1] * (Af[1][1] - Af[0][1])) / Bf / zb.k;
if (Cf) { Cf.c = yf.cen; Cf.f = Gf; Cf.fim = yf.fim || null; if (Cf.disco) Cf.disco.c = Ef(Cf.disco.c, Nf); }
}
Jc.push(yf);
}
sc.forEach(function (yf) {
var zf = yf.p, Af = uc[yf.ambE]; if (!Af) return;
if (zf.kind === "luz") { if (zf.id !== Af) Gc(Af, zf.id, Ec(yf.cid, { N: 2, PE: 2, R: 1 }, "luz"), "b"); return; }
if (zf.kind === "interruptor") {
var Bf = Ic(yf), Cf = Af, Df = 1e9;
Bf.forEach(function (If) { var Jf = dc(tc[If].c, yf.cen); if (Jf < Df) { Df = Jf; Cf = If; } });
yf.alvo = Cf;
if (Ja(zf).nm === 1 && Ja(zf).tipo !== "p") {
var Ef = tc[Cf], Ff = Ef ? (Ef.c[0] - yf.o[0]) * (-Math.sin(yf.ang)) + (Ef.c[1] - yf.o[1]) * Math.cos(yf.ang) : 0;
yf.latFlip = Ff < 0;
yf.forma = mc(yf.o, yf.ang, yf.caixa ? 0.45 : 1.1, 6.0, yf.latFlip ? -1.0 : -4.2, yf.latFlip ? 4.2 : 1.0); tc[zf.id].f = yf.forma;
var Gf = yf.latFlip ? 1 : -1; tc[zf.id].disco = { c: [yf.o[0] + Math.cos(yf.ang) * 4.2 - Math.sin(yf.ang) * 2.5 * Gf, yf.o[1] + Math.sin(yf.ang) * 4.2 + Math.cos(yf.ang) * 2.5 * Gf], r: 1.5 };
}
if (yf.caixa) Kc(yf);
Gc(Cf, zf.id, Ec(yf.cid, { F: 2, R: Ja(zf).tipo === "p" ? 2 : 1 }, "interruptor"), "b");
i(yf.junto).forEach(function (If) {
var Jf = uc[If.ambE] || Cf, Kf = 1e9;
Ic(If).forEach(function (Lf) { var Mf = dc(tc[Lf].c, yf.cen); if (Mf < Kf) { Kf = Mf; Jf = Lf; } });
if (Jf) Gc(Jf, zf.id, Ec(If.cid, { F: 2, R: 1 }, "interruptor"), "b");
});
return;
}
if (!yf.caixa) { Gc(Af, zf.id, Ec(yf.cid, qc, "tomada"), "b"); return; }
var Hf = yf.ambE + "|" + yf.edge; (vc[Hf] = vc[Hf] || []).push(yf);
});
function Lc(yf) {
var zf = ic[yf.edge], Af = yf.forma; if (!zf || !Af || Af.t !== "o") return;
var Bf = Qb(zf[0][0], zf[0][1]), Cf = Qb(zf[1][0], zf[1][1]), Df = dc(Bf, Cf) || 1e-9, Ef = [(Cf[0] - Bf[0]) / Df, (Cf[1] - Bf[1]) / Df], Ff = (Af.c[0] - Bf[0]) * Ef[0] + (Af.c[1] - Bf[1]) * Ef[1];
var Gf = Jc.filter(function (Lf) { return Lf.edge === yf.edge && Lf.forma && Lf.forma.t === "o"; }).map(function (Lf) { return { s: (Lf.forma.c[0] - Bf[0]) * Ef[0] + (Lf.forma.c[1] - Bf[1]) * Ef[1], m: Lf.forma.hv + Af.hv }; });
function Hf(Lf, Mf) { return Gf.some(function (Nf) { return Math.abs(Lf - Nf.s) < Nf.m + Mf - 1e-6; }); }
if (Hf(Ff, 0)) {
var If = []; Gf.forEach(function (Lf) { [Lf.s + Lf.m + 0.6, Lf.s - Lf.m - 0.6].forEach(function (Mf) { if (Mf > Af.hv && Mf < Df - Af.hv && !Hf(Mf, 0.5)) If.push(Mf); }); });
If.sort(function (Lf, Mf) { return Math.abs(Lf - Ff) - Math.abs(Mf - Ff); });
if (If.length && Math.abs(If[0] - Ff) < 12) {
var Jf = [Ef[0] * (If[0] - Ff), Ef[1] * (If[0] - Ff)], Kf = tc[yf.p.id]; ["q", "o", "cen", "fim"].forEach(function (Lf) { if (yf[Lf]) yf[Lf] = [yf[Lf][0] + Jf[0], yf[Lf][1] + Jf[1]]; });
Af.c = [Af.c[0] + Jf[0], Af.c[1] + Jf[1]]; yf.t += (If[0] - Ff) / zb.k; if (Kf) { Kf.c = yf.cen; Kf.f = Af; Kf.fim = yf.fim || null; }
}
}
Jc.push(yf);
}
sc.forEach(function (yf) { if (yf.caixa && yf.p.kind !== "interruptor") Lc(yf); });
Object.keys(vc).forEach(function (yf) {
var zf = vc[yf].sort(function (Hf, If) { return Hf.t - If.t; }), Af = uc[zf[0].ambE], Bf = 0, Cf = 1e9, Df = zf.map(function (Hf) { return Ec(Hf.cid, qc, "tomada"); }), Ef = zf.length;
zf.forEach(function (Hf, If) { var Jf = dc(tc[Af].c, Hf.cen); if (Jf < Cf) { Cf = Jf; Bf = If; } });
Gc(Af, zf[Bf].p.id, Hc(Df), "b");
for (var Ff = Bf - 1; Ff >= 0; Ff--) Gc(zf[Ff + 1].p.id, zf[Ff].p.id, Hc(Df.slice(0, Ff + 1)), "b");
for (var Gf = Bf + 1; Gf < Ef; Gf++) Gc(zf[Gf - 1].p.id, zf[Gf].p.id, Hc(Df.slice(Gf)), "b");
});
Object.keys(wc).sort().forEach(function (yf) {
var zf = Object.keys(wc[yf].amb).filter(function (Ff) { return uc[Ff]; });
if (!zf.length) return;
var Af = Cc || tc[uc[zf[0]]].c, Bf = [], Cf = zf.slice();
while (Cf.length) { Cf.sort(function (Ff, Gf) { return dc(tc[uc[Ff]].c, Af) - dc(tc[uc[Gf]].c, Af); }); var Df = Cf.shift(); Bf.push(Df); Af = tc[uc[Df]].c; }
if (Cc) Gc("QD", uc[Bf[0]], Ec(yf, qc, "tronco"), "a");
for (var Ef = 1; Ef < Bf.length; Ef++) Gc(uc[Bf[Ef - 1]], uc[Bf[Ef]], Ec(yf, qc, "tronco"), "a");
});
var Mc = [];
function Nc() {
var yf = b("EleTracado", "./eletracado.js"), zf = null; if (!yf || !yf.caminhos || !Object.keys(Tb).length) return null;
try { zf = yf.caminhos({ estado: zb.estado, analise: xb }); } catch (Hf) { return null; } if (!zf || !zf.ok || !zf.caminhos.length) return null;
var Af = {}, Bf = {}, Cf = {};
function Df(Hf) { var If = tc[Hf]; return If ? If.id : null; }
function Ef(Hf) {
if (Hf.tipo === "quadro") return tc.QD ? "QD" : null;
if (Hf.ponto != null) return Df(Hf.ponto);
return null;
}
function Ff(Hf, If, Jf) { if (!tc[Hf]) tc[Hf] = { id: Hf, c: If, f: { t: "c", c: If, r: Jf }, R: Jf + 0.6, circ: false }; return Hf; }
zf.caminhos.forEach(function (Hf) {
var If = Hf.trechos.filter(function (Uf) { return Tb[Uf] && K(xb, Uf, Tb[Uf], yb.k, Ub, Vb); });
if (!If.length) {
[Hf.de, Hf.para].forEach(function (Uf) {
var Vf = Uf.ponto != null ? Df(Uf.ponto) : null, Wf = Vf && tc[Vf].sm; if (!Wf || Cf[Vf]) return; Cf[Vf] = 1;
var Xf = Wf.caixa ? [Wf.q[0] - Wf.nrm[0] * 2.7, Wf.q[1] - Wf.nrm[1] * 2.7] : [Wf.q[0] + nc(Wf.forma) + 1.5, Wf.q[1]], Yf = Uf === Hf.de ? Hf.para : Hf.de;
Mc.push({ id: "SB:" + Mc.length, c: Xf, sobe: Yf.y > Uf.y, junto: true });
});
return;
}
var Jf = If.some(function (Uf) { return Math.max(Number(Tb[Uf].p1.y), Number(Tb[Uf].p2.y)) < Ub - 0.25; });
if (Jf && [Hf.de, Hf.para].every(function (Uf) { return Uf.ponto == null; })) return;
var Kf = If.length === Hf.trechos.length, Lf = Ef(Hf.de), Mf = Ef(Hf.para);
function Nf(Uf, Vf) {
if (Kf && Uf.tipo !== "quadro" && Uf.ponto == null) return Ff("CX:" + (Uf.id || (Uf.x.toFixed(2) + "," + Uf.z.toFixed(2))), Qb(Uf.x, Uf.z), Uf.id ? 1.6 : 0.3);
if (Kf) return null;
var Wf = Tb[Vf ? If[0] : If[If.length - 1]], Xf = [Wf.p1, Wf.p2].sort(function (_f, $f) { return Math.hypot(_f.x - Uf.x, _f.z - Uf.z) + Math.abs(_f.y - Uf.y) - Math.hypot($f.x - Uf.x, $f.z - Uf.z) - Math.abs($f.y - Uf.y); })[0], Yf = Qb(Number(Xf.x), Number(Xf.z));
var Zf = Mc.filter(function (_f) { return !_f.junto && dc(_f.c, Yf) < 2.4; })[0];
if (!Zf) { Zf = { id: "SB:" + Mc.length, c: Yf, sobe: Uf.y > Number(Xf.y) }; Mc.push(Zf); Ff(Zf.id, Yf, 0.9); }
return Zf.id;
}
Lf = Lf || Nf(Hf.de, true); Mf = Mf || Nf(Hf.para, false); if (!Lf || !Mf || Lf === Mf) return;
var Of = {}; Hf.circuitos.forEach(function (Uf) {
var Vf = { F: 0, N: 0, PE: 0, R: 0 }, Wf = false, Xf = (_b[Uf] && _b[Uf].cond) || {};
If.forEach(function (Yf) { if (!Xf[Yf]) return; Wf = true; Object.keys(Vf).forEach(function (Zf) { Vf[Zf] = Math.max(Vf[Zf], Xf[Yf][Zf] || 0); }); });
if (Wf) Of[Uf] = { c: Vf, papel: "real" };
});
var Pf = [Lf].concat(Kf ? Hf.passagem.map(function (Uf) { return Ff("CX:" + Uf.id, Qb(Uf.x, Uf.z), 1.6); }) : [], [Mf]);
for (var Qf = 0; Qf + 1 < Pf.length; Qf++) {
var Rf = Pf[Qf], Sf = Pf[Qf + 1], Tf = Rf < Sf ? Rf + "|" + Sf : Sf + "|" + Rf; if (Rf === Sf) continue; Bf[Tf] = (Bf[Tf] || 0) + 1; Cf[Rf] = Cf[Sf] = 1;
Af[Bf[Tf] > 1 ? Tf + "#" + Bf[Tf] : Tf] = { a: Rf, b: Sf, circ: Of, dir: "a", par: Bf[Tf], onde: Hf.onde === "parede" ? "par" : Hf.onde, dn: Hf.dn, trechos: If };
}
});
Object.keys(Af).forEach(function (Hf) { Af[Hf].pares = Bf[Hf.split("#")[0]]; });
var Gf = sc.filter(function (Hf) { return tc[Hf.p.id] && !Cf[tc[Hf.p.id].id]; });
if (!sc.length || Gf.length > sc.length / 2) { Mc.length = 0; Object.keys(tc).forEach(function (Hf) { if (/^(CX|SB):/.test(Hf)) delete tc[Hf]; }); return null; }
return { edges: Af, falta: Gf.map(function (Hf) { return Hf.p.id; }) };
}
var Oc = Nc(); if (Oc) Dc = Oc.edges;
for (var Pc = 0, Qc = !Oc; Qc && Pc < 10; Pc++) {
Qc = false;
Object.keys(Dc).forEach(function (yf) {
var zf = Dc[yf]; if (!zf) return;
var Af = tc[zf.a], Bf = tc[zf.b], Cf = dc(Af.c, Bf.c), Df = null, Ef = 1e9; if (Cf < 1e-6) return;
var Ff = (Bf.c[0] - Af.c[0]) / Cf, Gf = (Bf.c[1] - Af.c[1]) / Cf;
Object.keys(tc).forEach(function (Hf) {
if (Hf === zf.a || Hf === zf.b) return;
var If = tc[Hf], Jf = (If.c[0] - Af.c[0]) * Ff + (If.c[1] - Af.c[1]) * Gf, Kf = Math.abs(-(If.c[0] - Af.c[0]) * Gf + (If.c[1] - Af.c[1]) * Ff);
if (Jf > 1 && Jf < Cf - 1 && Kf < (If.circ ? If.R : 6.0) && Jf < Ef) { Ef = Jf; Df = Hf; }
});
if (!Df) return;
delete Dc[yf]; Gc(zf.a, Df, zf.circ, zf.dir); Gc(Df, zf.b, zf.circ, zf.dir); Qc = true;
});
Object.keys(tc).forEach(function (yf) {
var zf = Object.keys(Dc).filter(function (Pf) { return Dc[Pf].a === yf || Dc[Pf].b === yf; });
for (var Af = 0; Af < zf.length; Af++) for (var Bf = Af + 1; Bf < zf.length; Bf++) {
var Cf = Dc[zf[Af]], Df = Dc[zf[Bf]], Ef = zf[Bf]; if (!Cf || !Df) continue;
var Ff = Cf.a === yf ? Cf.b : Cf.a, Gf = Df.a === yf ? Df.b : Df.a, Hf = tc[yf].c, If = tc[Ff].c, Jf = tc[Gf].c;
var Kf = dc(Hf, If), Lf = dc(Hf, Jf); if (Kf < 1e-6 || Lf < 1e-6) continue;
if (Kf > Lf) { var Mf = Cf; Cf = Df; Df = Mf; Mf = Ff; Ff = Gf; Gf = Mf; Ef = zf[Af]; Mf = Kf; Kf = Lf; Lf = Mf; }
var Nf = ((If[0] - Hf[0]) * (Jf[0] - Hf[0]) + (If[1] - Hf[1]) * (Jf[1] - Hf[1])) / (Kf * Lf);
if (Nf < Math.cos(24 * Math.PI / 180) || Ff === Gf) continue;
var Of = Df.dir === "a" ? Df.a : Df.b;
delete Dc[Ef]; Gc(Ff, Gf, Df.circ, Of === Gf ? "b" : "a"); Qc = true;
}
});
}
var Rc = Object.keys(tc).filter(function (yf) { return tc[yf].R > 0; }).map(function (yf) { return { id: yf, c: tc[yf].c, R: tc[yf].R }; });
function Sc(yf, zf, Af, Bf, Cf) {
if (Af > 3) return [yf, zf];
for (var Df = 0; Df < Rc.length; Df++) {
var Ef = Rc[Df];
if (Ef.id === Bf || Ef.id === Cf) continue;
if (ec(Ef.c, yf, zf) < Ef.R - 0.35) {
var Ff = zf[0] - yf[0], Gf = zf[1] - yf[1], Hf = Math.hypot(Ff, Gf) || 1, If = Ff / Hf, Jf = Gf / Hf, Kf = -Jf, Lf = If;
var Mf = (Ef.c[0] - yf[0]) * If + (Ef.c[1] - yf[1]) * Jf, Nf = yf[0] + If * Mf, Of = yf[1] + Jf * Mf, Pf = ((Ef.c[0] - Nf) * Kf + (Ef.c[1] - Of) * Lf) > 0 ? -1 : 1;
var Qf = [Nf + Pf * Kf * (Ef.R + 0.8), Of + Pf * Lf * (Ef.R + 0.8)], Rf = Sc(yf, Qf, Af + 1, Bf, Cf), Sf = Sc(Qf, zf, Af + 1, Bf, Cf);
return Rf.concat(Sf.slice(1));
}
}
return [yf, zf];
}
function Tc(yf, zf, Af) {
var Bf = null; try { Bf = _c(Sc(zf, Af, 0, yf.a, yf.b)); } catch (Jf) { return null; }
if (!Bf || Bf.length < 2) return null;
for (var Cf = 0; Cf < 50; Cf++) {
var Df = false;
for (var Ef = 0; Ef + 1 < Bf.length && !Df; Ef++) for (var Ff = Ef + 2; Ff + 1 < Bf.length && !Df; Ff++) {
var Gf = Vc(Bf[Ef], Bf[Ef + 1], Bf[Ff], Bf[Ff + 1]); if (!Gf) continue;
Bf = Bf.slice(0, Ef + 1).concat([Gf], Bf.slice(Ff + 1)); Df = true;
}
if (!Df) break;
}
var Hf = 0; for (var If = 0; If + 1 < Bf.length; If++) Hf += dc(Bf[If], Bf[If + 1]);
return Hf > 4 * dc(zf, Af) ? null : Bf;
}
function Uc(yf, zf, Af) {
var Bf = dc(zf, Af) || 1e-9, Cf = (Af[0] - zf[0]) / Bf, Df = (Af[1] - zf[1]) / Bf, Ef, Ff;
for (Ef = 0; Ef + 1 < yf.length; Ef++) if ((yf[Ef + 1][0] - yf[Ef][0]) * Cf + (yf[Ef + 1][1] - yf[Ef][1]) * Df < -0.05) return false;
for (Ef = 0; Ef + 1 < yf.length; Ef++) for (Ff = Ef + 2; Ff + 1 < yf.length; Ff++) if (Vc(yf[Ef], yf[Ef + 1], yf[Ff], yf[Ff + 1])) return false;
return true;
}
function Vc(yf, zf, Af, Bf) {
var Cf = [zf[0] - yf[0], zf[1] - yf[1]], Df = [Bf[0] - Af[0], Bf[1] - Af[1]], Ef = Cf[0] * Df[1] - Cf[1] * Df[0]; if (Math.abs(Ef) < 1e-12) return null;
var Ff = ((Af[0] - yf[0]) * Df[1] - (Af[1] - yf[1]) * Df[0]) / Ef, Gf = ((Af[0] - yf[0]) * Cf[1] - (Af[1] - yf[1]) * Cf[0]) / Ef;
return Ff > 1e-6 && Ff < 1 - 1e-6 && Gf > 1e-6 && Gf < 1 - 1e-6 ? [yf[0] + Ff * Cf[0], yf[1] + Ff * Cf[1]] : null;
}
function Wc(yf, zf, Af, Bf) { function Cf(Df, Ef, Ff) { return (Ef[0] - Df[0]) * (Ff[1] - Df[1]) - (Ef[1] - Df[1]) * (Ff[0] - Df[0]); } return Cf(yf, zf, Af) * Cf(yf, zf, Bf) < 0 && Cf(Af, Bf, yf) * Cf(Af, Bf, zf) < 0; }
function Xc(yf, zf) {
var Af = Object.keys(dd);
for (var Bf = 0; Bf < Af.length; Bf++) {
var Cf = Dc[Af[Bf]]; if (Cf === yf) continue;
var Df = Cf.a === yf.a || Cf.b === yf.a ? yf.a : (Cf.a === yf.b || Cf.b === yf.b ? yf.b : null); if (!Df) continue;
var Ef = tc[Df].c, Ff = zf.filter(function (Jf) { return dc(Jf, Ef) <= 9; }), Gf = dd[Af[Bf]].s;
for (var Hf = 0; Hf + 1 < Ff.length; Hf++) for (var If = 0; If < Gf.length; If++) if (dc(Gf[If].a, Ef) <= 9 && dc(Gf[If].b, Ef) <= 9 && Wc(Ff[Hf], Ff[Hf + 1], Gf[If].a, Gf[If].b)) return true;
}
return false;
}
function Yc(yf, zf, Af) {
var Bf = dc(zf, Af), Cf = (Af[0] - zf[0]) / Bf, Df = (Af[1] - zf[1]) / Bf, Ef = Math.max(10, Math.min(28, Math.ceil(Bf / 2.2))), Ff = null, Gf = 1e9, Hf = fd(zf, Af, 0.25);
[0.06, -0.06, 0.03, -0.03, 0.09, -0.09, 0.12, -0.12, 0.15, -0.15, 0.18, -0.18, 0.25, -0.25].forEach(function (If) {
var Jf = [(zf[0] + Af[0]) / 2 - Df * 2 * If * Bf, (zf[1] + Af[1]) / 2 + Cf * 2 * If * Bf], Kf = [], Lf = 0;
for (var Mf = 0; Mf <= Ef; Mf++) { var Nf = Mf / Ef; Kf.push([(1 - Nf) * (1 - Nf) * zf[0] + 2 * (1 - Nf) * Nf * Jf[0] + Nf * Nf * Af[0], (1 - Nf) * (1 - Nf) * zf[1] + 2 * (1 - Nf) * Nf * Jf[1] + Nf * Nf * Af[1]]); }
Kf.forEach(function (Pf, Qf) { if (Qf < 2 || Qf > Kf.length - 3) return; Hf.forEach(function (Rf) { var Sf = tc[Rf]; if (Sf.disco && dc(Pf, Sf.disco.c) < Sf.disco.r + 0.8) Lf++; if (Rf !== yf.a && Rf !== yf.b && Sf.R > 0 && oc(Pf, Sf.f, 0.4)) Lf++; }); });
var Of = Lf; if (Xc(yf, Kf)) Lf += 3;
Lf += Math.abs(If) * 4 + Math.min(2.5, ed(yf, Kf) * 0.15);
if (Lf < Gf) { Gf = Lf; Ff = Kf; Ff.livre = Of < 1; }
});
return Ff;
}
function Zc(yf, zf, Af) {
var Bf = dc(zf, Af), Cf = (Af[0] - zf[0]) / Bf, Df = (Af[1] - zf[1]) / Bf, Ef = Math.max(14, Math.min(36, Math.ceil(Bf / 2))), Ff = null, Gf = 1e9, Hf = null, If = 1e9, Jf = [-0.45, -0.3, -0.18, -0.08, 0.08, 0.18, 0.3, 0.45], Kf = fd(zf, Af, 0.45);
Jf.forEach(function (Lf) { Jf.forEach(function (Mf) {
var Nf = [zf[0] + Cf * Bf * 0.33 - Df * Lf * Bf, zf[1] + Df * Bf * 0.33 + Cf * Lf * Bf], Of = [zf[0] + Cf * Bf * 0.67 - Df * Mf * Bf, zf[1] + Df * Bf * 0.67 + Cf * Mf * Bf], Pf = [], Qf = true, Rf;
for (Rf = 0; Rf <= Ef; Rf++) { var Sf = Rf / Ef, Tf = 1 - Sf; Pf.push([Tf * Tf * Tf * zf[0] + 3 * Tf * Tf * Sf * Nf[0] + 3 * Tf * Sf * Sf * Of[0] + Sf * Sf * Sf * Af[0], Tf * Tf * Tf * zf[1] + 3 * Tf * Tf * Sf * Nf[1] + 3 * Tf * Sf * Sf * Of[1] + Sf * Sf * Sf * Af[1]]); }
for (Rf = 2; Rf < Pf.length - 2 && Qf; Rf++) Kf.forEach(function (Vf) { var Wf = tc[Vf]; if (!Qf) return; if (Wf.disco && dc(Pf[Rf], Wf.disco.c) < Wf.disco.r + 0.6) Qf = false; if (Vf !== yf.a && Vf !== yf.b && oc(Pf[Rf], Wf.f, 0.4)) Qf = false; });
if (!Qf) return;
var Uf = (Math.abs(Lf) + Math.abs(Mf)) * 6 + Math.abs(Lf - Mf) * 6 + ed(yf, Pf) * 0.8; if (Uf < Gf) { Gf = Uf; Ff = Pf; }
if (Lf * Mf > 0 && Uf < If && !Xc(yf, Pf)) { If = Uf; Hf = Pf; }
}); });
return Ff && Hf && Xc(yf, Ff) ? Hf : Ff;
}
function _c(yf) {
if (yf.length < 3) return yf;
for (var zf = 0; zf < 2; zf++) {
var Af = [yf[0]];
for (var Bf = 0; Bf + 1 < yf.length; Bf++) { var Cf = yf[Bf], Df = yf[Bf + 1]; Af.push([0.75 * Cf[0] + 0.25 * Df[0], 0.75 * Cf[1] + 0.25 * Df[1]], [0.25 * Cf[0] + 0.75 * Df[0], 0.25 * Cf[1] + 0.75 * Df[1]]); }
Af.push(yf[yf.length - 1]); yf = Af;
}
return yf;
}
var $c = { legs: [], simbolos: [], numeros: [], paredes: [], ambs: {}, k: Hb, semMarca: 0, semIdent: [], setas: 0, nTrechos: 0, ints: [], semChamada: [], marcas: [], chamadas: [], naLinha: [], nos: {}, paredesPoly: Fb.map(function (yf) { return yf.pts.map(function (zf) { return Qb(zf[0], zf[1]); }); }), coincidentes: rc, esquematica: !Oc, semEletroduto: Oc ? Oc.falta : [] }, ad = [], bd = [];
ic.forEach(function (yf) { $c.paredes.push([Qb(yf[0][0], yf[0][1]), Qb(yf[1][0], yf[1][1])]); }); Gb.forEach(function (yf) { $c.ambs[yf.id] = i(yf.pts).map(function (zf) { return Qb(zf[0], zf[1]); }); });
Object.keys(tc).forEach(function (yf) { $c.nos[yf] = tc[yf].c; });
var cd = {};
Object.keys(Dc).forEach(function (yf) { var zf = Dc[yf]; cd[zf.a] = (cd[zf.a] || 0) + 1; cd[zf.b] = (cd[zf.b] || 0) + 1; });
var dd = {};
function ed(yf, zf, Af) {
var Bf = 1e9, Cf = -1e9, Df = 1e9, Ef = -1e9, Ff = 0, Gf, Hf = [], If = Object.keys(dd); if (Af == null) Af = 1e9;
for (Gf = 0; Gf < zf.length; Gf++) { var Jf = zf[Gf]; if (Jf[0] < Bf) Bf = Jf[0]; if (Jf[0] > Cf) Cf = Jf[0]; if (Jf[1] < Df) Df = Jf[1]; if (Jf[1] > Ef) Ef = Jf[1]; }
for (Gf = 0; Gf + 1 < zf.length; Gf++) { var Kf = zf[Gf], Lf = zf[Gf + 1][0] - Kf[0], Mf = zf[Gf + 1][1] - Kf[1], Nf = Math.sqrt(Lf * Lf + Mf * Mf); if (Nf > 1e-6) Hf.push({ a: Kf, b: zf[Gf + 1], ux: Lf / Nf, uy: Mf / Nf, L: Nf, mx: Kf[0] + Lf / 2, my: Kf[1] + Mf / 2 }); }
for (var Of = 0; Of < If.length && Ff < Af; Of++) {
var Pf = dd[If[Of]], Qf = Dc[If[Of]]; if (Qf === yf || Pf.x1 < Bf - 2.4 || Pf.x0 > Cf + 2.4 || Pf.y1 < Df - 2.4 || Pf.y0 > Ef + 2.4) continue;
var Rf = Qf.a === yf.a || Qf.b === yf.a ? yf.a : (Qf.a === yf.b || Qf.b === yf.b ? yf.b : null), Sf = Rf && tc[Rf].c, Tf = Sf && (cd[Rf] || 0) >= 8 ? 10 : 7, Uf = 0;
for (var Vf = 0; Vf < Pf.s.length; Vf++) {
var Wf = Pf.s[Vf]; if (Wf.mx + Wf.L / 2 < Bf - 2.4 || Wf.mx - Wf.L / 2 > Cf + 2.4 || Wf.my + Wf.L / 2 < Df - 2.4 || Wf.my - Wf.L / 2 > Ef + 2.4) continue;
for (Gf = 0; Gf < Hf.length; Gf++) {
var Xf = Hf[Gf], Yf = (Xf.L + Wf.L) / 2 + 2.4, Zf = Wf.mx - Xf.mx, _f = Wf.my - Xf.my; if (Zf > Yf || Zf < -Yf || _f > Yf || _f < -Yf) continue;
var $f = Sf ? Math.sqrt((Xf.mx - Sf[0]) * (Xf.mx - Sf[0]) + (Xf.my - Sf[1]) * (Xf.my - Sf[1])) : 1e9;
if (Sf && $f - Xf.L / 2 <= 9.5 && Wc(Xf.a, Xf.b, Wf.a, Wf.b)) Ff += 6;
if (Math.abs(Xf.ux * Wf.uy - Xf.uy * Wf.ux) > 0.18 || $f < Tf) continue;
var ag = (Wf.a[0] - Xf.a[0]) * Xf.ux + (Wf.a[1] - Xf.a[1]) * Xf.uy, bg = (Wf.b[0] - Xf.a[0]) * Xf.ux + (Wf.b[1] - Xf.a[1]) * Xf.uy, cg = Math.min(Xf.L, Math.max(ag, bg)) - Math.max(0, Math.min(ag, bg)); if (cg <= 0) continue;
var dg = Math.abs((Wf.a[1] - Xf.a[1]) * Xf.ux - (Wf.a[0] - Xf.a[0]) * Xf.uy), eg = Math.abs((Wf.b[1] - Xf.a[1]) * Xf.ux - (Wf.b[0] - Xf.a[0]) * Xf.uy);
if (Math.min(dg, eg) < 1.4 && Math.max(dg, eg) < 2.4) Uf += cg;
}
}
if (Uf > 2) Ff += Uf;
}
return Ff;
}
function fd(yf, zf, Af) {
var Bf = Af * dc(yf, zf) + 9, Cf = Math.min(yf[0], zf[0]) - Bf, Df = Math.max(yf[0], zf[0]) + Bf, Ef = Math.min(yf[1], zf[1]) - Bf, Ff = Math.max(yf[1], zf[1]) + Bf;
return Object.keys(tc).filter(function (Gf) { var Hf = tc[Gf]; if (!(Hf.R > 0)) return false; var If = Hf.f.c || Hf.c; return If[0] > Cf && If[0] < Df && If[1] > Ef && If[1] < Ff; });
}
function gd(yf, zf, Af, Bf, Cf) {
var Df = dc(zf, Af), Ef = (Af[0] - zf[0]) / Df, Ff = (Af[1] - zf[1]) / Df, Gf = -Ff, Hf = Ef, If = cd[yf.a] || 0, Jf = cd[yf.b] || 0, Kf = If > Jf || (If === Jf && yf.a < yf.b), Lf = Kf ? 1 : -1;
if (yf.pares > 1) { Lf = (yf.par % 2 ? 1 : -1) * (yf.a < yf.b ? 1 : -1); Cf = null; }
if (Cf) Lf = (Gf * Cf[0] + Hf * Cf[1]) >= 0 ? 1 : -1;
var Mf = Math.max(10, Math.min(48, Math.ceil(Df / 2))), Nf = yf.pares > 1 ? (yf.par > 2 ? [0.18, 0.15] : [0.09, 0.07, 0.12, 0.05]) : [0.09, 0.07, 0.05, 0.03, 0.02, 0.12, 0.08, 0.06, 0.04, 0.1, 0.11, 0.13], Of = null, Pf = 1e9, Qf = fd(zf, Af, 0.2);
for (var Rf = 0; Rf < Nf.length; Rf++) for (var Sf = 0; Sf < (Cf || yf.pares > 1 ? 1 : 2); Sf++) {
var Tf = Sf ? -Lf : Lf, Uf = [(zf[0] + Af[0]) / 2 + Gf * Tf * 2 * Nf[Rf] * Df, (zf[1] + Af[1]) / 2 + Hf * Tf * 2 * Nf[Rf] * Df], Vf = [], Wf = true;
for (var Xf = 0; Xf <= Mf; Xf++) { var Yf = Xf / Mf; Vf.push([(1 - Yf) * (1 - Yf) * zf[0] + 2 * (1 - Yf) * Yf * Uf[0] + Yf * Yf * Af[0], (1 - Yf) * (1 - Yf) * zf[1] + 2 * (1 - Yf) * Yf * Uf[1] + Yf * Yf * Af[1]]); }
for (var Zf = 0; Zf < Vf.length && Wf; Zf++) Qf.forEach(function ($f) {
var ag = tc[$f]; if (!Wf || !(ag.R > 0)) return;
if ($f === yf.a || $f === yf.b) { if (!ag.fim && Zf > 1 && Zf < Vf.length - 2 && oc(Vf[Zf], ag.f, -0.3)) Wf = false; if (ag.disco && dc(Vf[Zf], ag.disco.c) < ag.disco.r + 0.8) Wf = false; }
else if (oc(Vf[Zf], ag.f, Bf)) Wf = false;
});
if (!Wf) continue;
var _f = ed(yf, Vf, Pf); if (_f === 0) return Vf;
if (_f < Pf) { Pf = _f; Of = Vf; }
}
return Of;
}
function hd(yf, zf) { zf = Math.max(0, Math.min(yf.L, zf)); var Af = 1; while (Af < yf.pts.length - 1 && yf.cum[Af] < zf) Af++; var Bf = (yf.cum[Af] - yf.cum[Af - 1]) || 1e-9, Cf = (zf - yf.cum[Af - 1]) / Bf; return [yf.pts[Af - 1][0] + (yf.pts[Af][0] - yf.pts[Af - 1][0]) * Cf, yf.pts[Af - 1][1] + (yf.pts[Af][1] - yf.pts[Af - 1][1]) * Cf]; }
function id(yf, zf) { var Af = hd(yf, zf - 0.8), Bf = hd(yf, zf + 0.8), Cf = dc(Af, Bf) || 1; return { p: hd(yf, zf), u: [(Bf[0] - Af[0]) / Cf, (Bf[1] - Af[1]) / Cf] }; }
var jd = [];
Object.keys(Tb).forEach(function (yf) {
var zf = Tb[yf]; if (!zf || !zf.p1 || !zf.p2 || !K(xb, yf, zf, yb.k, Ub, Vb)) return;
if (Math.abs(Number(zf.p2.x) - Number(zf.p1.x)) + Math.abs(Number(zf.p2.z) - Number(zf.p1.z)) < 0.05) return;
jd.push({ a: [Number(zf.p1.x), Number(zf.p1.z)], b: [Number(zf.p2.x), Number(zf.p2.z)], y: Number(zf.p1.y), apl: zf.aplicacao === "piso" ? "piso" : (zf.aplicacao === "parede" ? "par" : "teto") });
});
function kd(yf) { return [Ib + (yf[0] - Kb) / Hb, Jb + (yf[1] - Lb) / Hb]; }
function ld(yf, zf, Af) { var Bf = Af[0] - zf[0], Cf = Af[1] - zf[1], Df = Bf * Bf + Cf * Cf || 1e-9, Ef = Math.max(0, Math.min(1, ((yf[0] - zf[0]) * Bf + (yf[1] - zf[1]) * Cf) / Df)); return Math.hypot(yf[0] - (zf[0] + Ef * Bf), yf[1] - (zf[1] + Ef * Cf)); }
function md(yf, zf, Af) {
var Bf = { teto: 0, par: 0, piso: 0 }, Cf = kd(yf), Df = kd(zf), Ef = 0;
if (jd.length) for (var Ff = 0; Ff <= 8; Ff++) {
var Gf = [Cf[0] + (Df[0] - Cf[0]) * Ff / 8, Cf[1] + (Df[1] - Cf[1]) * Ff / 8], Hf = 0.5, If = null;
jd.forEach(function (Jf) { var Kf = ld(Gf, Jf.a, Jf.b); if (Kf < Hf) { Hf = Kf; If = Jf.apl; } });
if (If) { Bf[If]++; Ef++; }
}
if (!Ef) return "teto";
return Bf.piso > Bf.teto ? "piso" : "teto";
}
var nd = jd.filter(function (yf) { return yf.apl === "par"; });
function od(yf, zf, Af) { return Math.hypot(yf.a[0] - zf[0], yf.a[1] - zf[1]) <= Af ? yf.b : (Math.hypot(yf.b[0] - zf[0], yf.b[1] - zf[1]) <= Af ? yf.a : null); }
function pd(yf) {
if (!yf || !yf.caixa || !yf.p.caixaP) return [];
var zf = yf.p.caixaP, Af = [[zf[0], zf[2], 0]], Bf = {}, Cf = [];
while (Af.length) {
var Df = Af.shift();
for (var Ef = 0; Ef < nd.length; Ef++) {
if (Bf[Ef] || Math.abs(nd[Ef].y - zf[1]) > 0.25) continue;
var Ff = od(nd[Ef], Df, Df[2] ? 0.04 : 0.12); if (!Ff) continue;
Bf[Ef] = 1; var Gf = [Ff[0], Ff[1], 1]; Af.push(Gf); Cf.push(Gf);
}
}
return Cf;
}
function qd(yf, zf) { return yf.some(function (Af) { return Math.hypot(Af[0] - zf[0], Af[1] - zf[2]) <= 0.12; }); }
var rd = 2.0;
function sd(yf, zf, Af) {
var Bf = ic[yf.edge] ? Math.min(0.25, ic[yf.edge][2]) : 0.15, Cf = Af ? Math.min(Bf / 2 * Hb, Math.max(0.5, (Bf * Hb - rd) / 2)) : Bf / 2 * Hb;
var Df = (zf[0] - yf.q[0]) * yf.nrm[0] + (zf[1] - yf.q[1]) * yf.nrm[1] + Cf;
return [zf[0] - yf.nrm[0] * Df, zf[1] - yf.nrm[1] * Df];
}
var td = {};
var ud = k(zb.secaoPadrao) ? zb.secaoPadrao : $a(i(xb.circuitos).map(function (yf) { return yf.dim && yf.dim.secao; }));
function vd(yf, zf) {
var Af = yf.sm; if (!Af || !Af.caixa || !yf.fim || td[yf.id] || Af.edge < 0) return null;
var Bf = pd(Af); if (!Bf.length) return null;
if (sc.some(function (Lf) { return Lf !== Af && Lf.caixa && Lf.p.caixaP && qd(Bf, Lf.p.caixaP); })) return null;
var Cf = ic[Af.edge], Df = Cf[1][0] - Cf[0][0], Ef = Cf[1][1] - Cf[0][1], Ff = Math.hypot(Df, Ef) || 1, Gf = null, Hf = 0.15;
Bf.forEach(function (Lf) { var Mf = Math.abs((Lf[0] - Af.p.caixaP[0]) * Df + (Lf[1] - Af.p.caixaP[2]) * Ef) / Ff; if (Mf > Hf) { Hf = Mf; Gf = Lf; } });
if (!Gf) return null;
var If = sd(Af, yf.fim, zf), Jf = Qb(Gf[0], Gf[1]), Kf = (Jf[0] - If[0]) * Df / Ff + (Jf[1] - If[1]) * Ef / Ff;
return [yf.fim, If, [If[0] + Df / Ff * Kf, If[1] + Ef / Ff * Kf]];
}
var wd = { teto: "ELE-ELETRODUTO", par: "ELE-ELETRODUTO-PAR", piso: "ELE-ELETRODUTO-PISO" }, xd = { teto: 0, par: 0, piso: 0 };
var yd = i(zb.moveis).map(function (yf) { var zf = Qb(yf[0], yf[1]), Af = Qb(yf[2], yf[3]); return [zf[0], zf[1], Af[0], Af[1]]; }), zd = false;
function Ad(yf) { for (var zf = 0; zf < yd.length; zf++) { var Af = yd[zf]; if (Math.max(Af[0], Af[2]) < yf[0] || Math.min(Af[0], Af[2]) > yf[2] || Math.max(Af[1], Af[3]) < yf[1] || Math.min(Af[1], Af[3]) > yf[3]) continue; if (Wd([Af[0], Af[1]], [Af[2], Af[3]], yf)) return true; } return false; }
var Bd = wb.sg.length;
var Cd = {};
function Dd(yf) { return typeof zb.dnDe !== "function" ? null : (Oc ? (yf.dn && yf.dn !== zb.dnPadrao ? "Ø" + yf.dn : null) : zb.dnDe(yf.a, yf.b)); }
function Ed(yf, zf) {
var Af = { s: [], x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 };
zf.forEach(function (Bf, Cf) {
Af.x0 = Math.min(Af.x0, Bf[0]); Af.x1 = Math.max(Af.x1, Bf[0]); Af.y0 = Math.min(Af.y0, Bf[1]); Af.y1 = Math.max(Af.y1, Bf[1]); if (!Cf) return;
var Df = zf[Cf - 1], Ef = Bf[0] - Df[0], Ff = Bf[1] - Df[1], Gf = Math.sqrt(Ef * Ef + Ff * Ff); if (Gf > 1e-6) Af.s.push({ a: Df, b: Bf, ux: Ef / Gf, uy: Ff / Gf, L: Gf, mx: Df[0] + Ef / 2, my: Df[1] + Ff / 2 });
});
dd[yf] = Af;
}
function Fd(yf) {
var zf = tc[yf.a], Af = tc[yf.b], Bf = dc(zf.c, Af.c); if (Bf < 1e-6) return null;
var Cf = (Af.c[0] - zf.c[0]) / Bf, Df = (Af.c[1] - zf.c[1]) / Bf, Ef = pc(zf.f, zf.c, [Cf, Df]), Ff = pc(Af.f, Af.c, [-Cf, -Df]);
var Gf = !!(zf.sm && Af.sm && zf.sm.caixa && Af.sm.caixa && zf.sm.edge >= 0 && zf.sm.edge === Af.sm.edge && zf.sm.p.amb === Af.sm.p.amb);
return { p1: zf.fim && !Gf ? zf.fim : [zf.c[0] + Cf * Ef, zf.c[1] + Df * Ef], p2: Af.fim && !Gf ? Af.fim : [Af.c[0] - Cf * Ff, Af.c[1] - Df * Ff], mesmaP: Gf, Lq: Bf };
}
var Gd = Object.keys(Dc).sort();
function Hd(yf, zf) { return !!(yf.sm && zf.sm && yf.sm.caixa && zf.sm.caixa && yf.sm.edge >= 0 && yf.sm.edge === zf.sm.edge && yf.fim && zf.fim); }
function Id(yf, zf) { return qd(pd(yf.sm), zf.sm.p.caixaP) || qd(pd(zf.sm), yf.sm.p.caixaP); }
var Jd = {};
(function () {
var yf = [];
function zf(Af, Bf, Cf, Df) { var Ef = dc(Cf, Df); if (Ef > 0.5) yf.push({ k: Af, a: Cf, u: [(Df[0] - Cf[0]) / Ef, (Df[1] - Cf[1]) / Ef], L: Ef, nrm: Bf.nrm }); }
Gd.forEach(function (Af) {
var Bf = tc[Dc[Af].a], Cf = tc[Dc[Af].b]; if (!Bf || !Cf) return;
if (Hd(Bf, Cf)) { if (Id(Bf, Cf)) zf(Af, Bf.sm, sd(Bf.sm, Bf.fim), sd(Cf.sm, Cf.fim)); return; }
[Bf, Cf].forEach(function (Df) { var Ef = vd(Df); if (Ef) zf(Af, Df.sm, Ef[1], Ef[2]); });
});
yf.forEach(function (Af, Bf) { yf.slice(Bf + 1).forEach(function (Cf) {
if (Af.k === Cf.k || Af.nrm[0] * Cf.nrm[0] + Af.nrm[1] * Cf.nrm[1] > -0.9) return;
var Df = Cf.a[0] - Af.a[0], Ef = Cf.a[1] - Af.a[1], Ff = Df * Af.u[0] + Ef * Af.u[1], Gf = Ff + Cf.L * (Cf.u[0] * Af.u[0] + Cf.u[1] * Af.u[1]);
if (Math.abs(Df * Af.u[1] - Ef * Af.u[0]) < rd && Math.min(Af.L, Math.max(Ff, Gf)) - Math.max(0, Math.min(Ff, Gf)) > 1) Jd[Af.k] = Jd[Cf.k] = true;
}); });
})();
for (var Kd = 0; Kd < 4; Kd++) Gd.forEach(function (yf) {
var zf = Dc[yf], Af = Fd(zf); if (!Af || dc(Af.p1, Af.p2) < 3) return; var Bf = Af.mesmaP ? tc[zf.a].sm.nrm : null;
Ed(yf, gd(zf, Af.p1, Af.p2, 0.7, Bf) || gd(zf, Af.p1, Af.p2, 0.15, Bf) || Zc(zf, Af.p1, Af.p2) || Yc(zf, Af.p1, Af.p2));
});
Nb("eletrodutos");
Gd.forEach(function (yf) {
var zf = Dc[yf], Af = tc[zf.a], Bf = tc[zf.b], Cf = Fd(zf); if (!Cf) return;
var Df = [Af.id, Bf.id].sort().join("|") + "#" + (zf.par || 1); if (Cd[Df]) return; Cd[Df] = 1;
var Ef = Cf.p1, Ff = Cf.p2, Gf = Cf.mesmaP, Hf = Cf.Lq;
var If = false;
if ((dc(Ef, Ff) < 3 || Hf < 8) && Af.fim && Bf.fim && zf.a !== "QD" && zf.b !== "QD") { Ef = Af.fim; Ff = Bf.fim; If = true; if (dc(Ef, Ff) < 1.5) { $c.semIdent.push({ k: yf, motivo: "coincidente", desenhado: false }); return; } }
if (dc(Ef, Ff) < 3) { $c.semIdent.push({ k: yf, motivo: "coincidente", desenhado: false }); return; }
var Jf = Hf < 1.2 * Hb, Kf = "arco", Lf = null;
var Mf = Hf < 9 && (zf.a === "QD" || zf.b === "QD") && /^SB:/.test(zf.a === "QD" ? zf.b : zf.a);
var Nf = If || Mf ? [Ef, Ff] : (gd(zf, Ef, Ff, 0.7, Gf ? Af.sm.nrm : null) || gd(zf, Ef, Ff, 0.15, Gf ? Af.sm.nrm : null) ||
((Lf = Yc(zf, Ef, Ff)).livre ? (Kf = "livre", Lf) : null) ||
((Lf = Zc(zf, Ef, Ff)) ? (Kf = "S", Lf) : null) ||
(!Jf && (Lf = Tc(zf, Ef, Ff)) && Uc(Lf, Ef, Ff) ? (Kf = "rota", Lf) : null) || (Kf = "livre", Yc(zf, Ef, Ff))), Of = [0], Pf = 0; bc++;
if (If || Mf) Kf = "reta";
if (zf.a === "QD" || zf.b === "QD") cc++;
var Qf = 0, Rf = 0, Sf = Hd(Af, Bf), Tf = !!Jd[yf];
if (Sf && (If || Id(Af, Bf))) {
Nf = [Af.fim, sd(Af.sm, Af.fim, Tf), sd(Bf.sm, Bf.fim, Tf), Bf.fim]; Qf = Nf.length; Kf = "parede";
} else if (If) { Qf = Nf.length; }
else if (!Sf) {
var Uf = vd(Af, Tf), Vf = !!Uf; if (!Uf) Uf = vd(Bf, Tf);
if (Uf) { var Wf = Uf[Uf.length - 1], Xf = Uf[1], Yf = Vf ? Ff : Ef, Zf = dc(Xf, Wf) || 1; if (((Yf[0] - Wf[0]) * (Wf[0] - Xf[0]) + (Yf[1] - Wf[1]) * (Wf[1] - Xf[1])) / Zf < -1) Uf = null; }
if (Uf) {
var _f = Uf[Uf.length - 1], $f = Vf ? Ff : Ef, ag = dc(_f, $f) > 3 ? (gd(zf, Vf ? _f : $f, Vf ? $f : _f, 0.7, null) || gd(zf, Vf ? _f : $f, Vf ? $f : _f, 0.15, null)) : null;
if (ag) { td[Vf ? Af.id : Bf.id] = 1; if (Vf) Nf = Uf.concat(ag.slice(1)); else Nf = ag.concat(Uf.slice(0, -1).reverse()); Qf = Uf.length; Rf = Vf ? 0 : ag.length - 1; Kf = "parede+arco"; }
}
}
var bg = Qf === Nf.length ? "par" : (zf.onde || md(Af.c, Bf.c)); zf.local = bg;
if (bg !== "par") xd[bg]++;
if (Qf) xd.par++;
for (var cg = 0; cg + 1 < Nf.length; cg++) { var dg = Qf && cg >= Rf && cg < Rf + Qf - 1; A(wb, Nf[cg][0], Nf[cg][1], Nf[cg + 1][0], Nf[cg + 1][1], wd[dg ? "par" : bg]); bd.push({ k: yf, a: Nf[cg], b: Nf[cg + 1] }); wb.sg[wb.sg.length - 1].dono = yf; Pf += dc(Nf[cg], Nf[cg + 1]); Of.push(Pf); }
Ed(yf, Nf);
$c.legs.push({ pts: Nf.slice(), a: zf.a, b: zf.b, k: yf, par: zf.par || 1, trechos: zf.trechos || null, dn: zf.dn || null, via: Kf, parede: Qf ? [Rf, Rf + Qf - 1] : null });
if (Pf < 12) {
var eg = Dd(zf), fg = Nf[Math.floor(Nf.length / 2)];
$c.semIdent.push({ k: yf, motivo: "curto", desenhado: true, dn: eg || null });
if (eg) xc.push({ sm: { cen: [(Nf[0][0] + Nf[Nf.length - 1][0]) / 2, (Nf[0][1] + Nf[Nf.length - 1][1]) / 2], q: fg, nrm: [1, 0], caixa: false }, l1: eg, l2: "", lum: true, dn: true, k: yf });
return;
}
var gg = Object.keys(zf.circ).sort(function (ig, jg) { return Number(ig.replace(/\D/g, "")) - Number(jg.replace(/\D/g, "")); }).map(function (ig) {
var jg = zf.circ[ig].papel === "real" ? zf.circ[ig].c : lc(_b[ig]), kg = []; if (!jg) return null;
["F", "N", "PE", "R"].forEach(function (ng) { var og = zf.circ[ig].c[ng]; if (!og) return; for (var pg = 0; pg < Math.min(jg[ng] || 0, og); pg++) kg.push(ng); });
kg = kg.slice(0, 6);
var lg = Number(_b[ig] && _b[ig].dim && _b[ig].dim.secao) || 0, mg = lg && Math.abs(lg - ud) > 1e-6 ? " #" + n(lg, lg % 1 ? 1 : 0) : "";
return kg.length ? { cid: ig, lab: ig.replace(/^C/, "") + mg, tipos: kg, papel: zf.circ[ig].papel } : null;
}).filter(Boolean);
var hg = Dd(zf);
if (hg) gg.push({ cid: "~dn", lab: hg, tipos: [], papel: "dn" });
$c.nTrechos++;
ad.push({ k: yf, pts: Nf, cum: Of, L: Pf, sx: zf.dir === "b" ? 1 : -1, cs: gg, a: zf.a, b: zf.b, parede: !!Qf });
});
Nb("simbolos");
sc.forEach(function (yf) {
Pb(yf.p.id, (yf.junto || []).map(function (Yf) { return Yf.p.id; }).concat(rc.filter(function (Yf) { return Yf[0] === yf.p.id; }).map(function (Yf) { return Yf[1]; })));
var zf = yf.p, Af = yf.o, Bf = yf.ang, Cf = yf.cid.replace(/^C/, ""), Df = k(zf.va) ? n(Yb[zf.id] != null ? Yb[zf.id] : zf.va, 0) : "?", Ef = !yf.caixa, Ff = yf.caixa;
if (zf.kind === "luz") {
Zb[yf.parede ? "luzp" : "luz"] = 1;
if (yf.fitas) {
Zb.fita = 1;
yf.fitas.forEach(function (Yf) {
var Zf = Ga.pontasFita(Yf), _f = Qb(Zf[0][0], Zf[0][1]), $f = Qb(Zf[1][0], Zf[1][1]), ag = Math.hypot($f[0] - _f[0], $f[1] - _f[1]) || 1, bg = [($f[0] - _f[0]) / ag, ($f[1] - _f[1]) / ag], cg = [[0, ag]];
sc.forEach(function (dg) {
if (dg.p.kind !== "luz" || dg.parede) return;
var eg = dg.cen[0] - _f[0], fg = dg.cen[1] - _f[1], gg = eg * bg[0] + fg * bg[1], hg = Math.abs(eg * bg[1] - fg * bg[0]), ig = 3.7; if (hg >= ig) return;
var jg = Math.sqrt(ig * ig - hg * hg), kg = []; cg.forEach(function (lg) { if (gg + jg <= lg[0] || gg - jg >= lg[1]) { kg.push(lg); return; } if (gg - jg > lg[0]) kg.push([lg[0], gg - jg]); if (gg + jg < lg[1]) kg.push([gg + jg, lg[1]]); }); cg = kg;
});
Pb(j(Yf.id), []);
cg.forEach(function (dg) { if (dg[1] - dg[0] > 0.8) Oa(wb, [_f[0] + bg[0] * dg[0], _f[1] + bg[1] * dg[0]], [_f[0] + bg[0] * dg[1], _f[1] + bg[1] * dg[1]]); });
});
Pb(zf.id, []);
}
if (yf.parede) { Na(wb, Af[0], Af[1], Df, Cf, Xb[zf.id] || "?", true, Bf, true, Ef, Ff); xc.push({ sm: yf, l1: Df, l2: Cf + " " + (Xb[zf.id] || "?") }); }
else Na(wb, yf.cen[0], yf.cen[1], yf.fitas ? n(yf.vaFita, 0) : Df, Cf, Xb[zf.id] || "?", false, 0);
var Gf = yf.fitas ? "fita LED " + n(yf.fitas.reduce(function (Yf, Zf) { var _f = Ga.pontasFita(Zf); return Yf + Math.hypot(_f[1][0] - _f[0][0], _f[1][1] - _f[0][1]); }, 0), 2) + " m" : Ba(zf); if (Gf) xc.push({ sm: yf, l1: Gf, l2: "", lum: true });
} else if (zf.kind === "interruptor") {
var Hf = Ja(zf), If = tc[yf.alvo || uc[zf.amb]], Jf = If ? (If.c[0] - Af[0]) * (-Math.sin(Bf)) + (If.c[1] - Af[1]) * Math.cos(Bf) : 0;
var Kf = Wb.modulos[zf.id] || ["?"], Lf = Cf;
if (yf.junto) {
Kf = Kf.map(function (Yf) { return Cf + Yf; });
yf.junto.forEach(function (Yf) { (Wb.modulos[Yf.p.id] || ["?"]).forEach(function (Zf) { Kf.push(Yf.cid.replace(/^C/, "") + Zf); }); });
Lf = "";
}
var Mf = Jf < 0, Nf = null, Of = Kf.length;
if (Of === 1 && Hf.tipo !== "p") {
Mf = !!yf.latFlip;
Nf = { lat: true };
} else if (Of === 1) {
var Pf = function (Yf, Zf) { var _f = Yf ? -1 : 1, $f = Hf.tipo === "p" ? 3.5 : 2.3, ag = Af[0] + Math.cos(Bf) * Zf - Math.sin(Bf) * (-$f * _f), bg = Af[1] + Math.sin(Bf) * Zf + Math.cos(Bf) * (-$f * _f), cg = [ag - 2.2, bg - 1.6, ag + 2.2, bg + 1.6]; return !bd.some(function (dg) { return Wd(dg.a, dg.b, cg); }) && !sc.some(function (dg) { return dg !== yf && uf(cg, dg.forma, 0.3); }); };
var Qf = [[Mf, 4.9], [!Mf, 4.9], [Mf, 7.6], [!Mf, 7.6], [Mf, 10.4], [!Mf, 10.4]], Rf = false;
Qf.forEach(function (Yf) { if (!Rf && Pf(Yf[0], Yf[1])) { Rf = true; Mf = Yf[0]; Nf = { x: Yf[1] }; } });
if (!Rf) Nf = { x: 4.9 };
} else if (Of === 2 && Hf.tipo !== "p") {
var Sf = Mf ? -1 : 1, Tf = function (Yf) { return Yf.every(function (Zf) { var _f = Af[0] + Math.cos(Bf) * Zf[0] - Math.sin(Bf) * Zf[1], $f = Af[1] + Math.sin(Bf) * Zf[0] + Math.cos(Bf) * Zf[1], ag = [_f - 1.4, $f - 0.9, _f + 1.4, $f + 0.9]; return !bd.some(function (bg) { return Wd(bg.a, bg.b, ag); }); }); };
var Uf = [[[4.9, -2.1 * Sf], [4.9, 2.4 * Sf]], [[4.9, -2.85 * Sf], [4.9, 3.25 * Sf]], [[4.9, 2.4], [7.2, 2.4]], [[4.9, -2.4], [7.2, -2.4]], [[6.4, -2.1 * Sf], [6.4, 2.4 * Sf]]];
for (var Vf = 0; Vf < Uf.length && !Nf; Vf++) if (Tf(Uf[Vf])) Nf = { pos2: Uf[Vf] };
}
Zb["int:" + (Hf.tipo === "p" ? "p:1" : Hf.tipo === "i" ? "i:1" : "s:" + Math.min(Of, 3))] = 1;
var Wf = Pa(wb, Af[0], Af[1], Kf, Hf.tipo, Bf, Mf, Ef, Lf, Ff, Nf);
if (Wf) $c.ints.push({ id: zf.id, c: Wf.c, r: Wf.r, texto: Wf.texto, tam: Wf.tam });
} else if (zf.kind === "tue" && zf.direta) { Zb.ld = 1; Ma(wb, Af[0], Af[1], true, Bf, Ef, Ff); xc.push({ sm: yf, l1: Cf, l2: Df }); }
else if (zf.kind === "tue") { Zb.tue = 1; Ma(wb, Af[0], Af[1], false, Bf, Ef, Ff); xc.push({ sm: yf, l1: Cf, l2: Df }); }
else { var Xf = Ha(k(zf.h) ? zf.h : 0.3, Db); Zb["tug:" + (yf.piso ? "baixa" : Xf.classe) + ":" + (Ia(zf) === 20 ? 20 : 10) + ":" + (yf.piso ? 1 : 0)] = 1; La(wb, Af[0], Af[1], Xf.classe, Ia(zf), yf.piso, Bf, Ef, Ff); xc.push({ sm: yf, l1: Cf, l2: Df }); }
$c.simbolos.push({ id: zf.id, kind: zf.kind, parede: yf.parede, caixa: yf.caixa, caixaC: yf.caixa ? [yf.q[0] - yf.nrm[0] * 0.55, yf.q[1] - yf.nrm[1] * 0.55] : null, forma: yf.forma, q: yf.q, nrm: yf.nrm, real: yf.real, amb: yf.am ? yf.am.id : zf.amb, fora: !!yf.fora });
});
Pb(null);
$c.alturas = [];
sc.forEach(function (yf) {
var zf = yf.p, Af = k(zf.h) ? zf.h : null, Bf = false;
if (Af == null || Af <= 0) return;
if (zf.kind === "luz") Bf = !!yf.parede; else if (zf.kind === "tue") Bf = true; else if (zf.kind === "tomada" || zf.kind === "tug" || (zf.kind !== "interruptor" && zf.kind !== "luz")) Bf = !yf.piso && (Ha(Af, Db).classe !== "baixa" || (Db.alturaBaixa && k(Db.alturaBaixa.valor) && Math.abs(Af - Db.alturaBaixa.valor) > 0.005));
if (!Bf) return;
var Cf = "h=" + n(Af, 2) + " m"; $c.alturas.push({ id: zf.id, h: Af, texto: Cf });
xc.push({ sm: yf, l1: Cf, l2: "", lum: true, alt: true });
});
if (Bc) { var Ld = Ac ? Math.atan2(Ac.nz, Ac.nx) : 0; Pb(xb.quadro.id); Qa(wb, Bc[0], Bc[1], Ld, 0.15 * Hb, 0.28 * Hb); Pb(null); ac.qd++; Zb.qd = 1; yc = [Bc[0] + (Ac ? Ac.nx : 0) * 8, Bc[1] + (Ac ? Ac.nz : 0) * 8]; $c.simbolos.push({ id: "QD", kind: "qd", caixa: true, forma: tc.QD.f, q: Bc, nrm: Ac ? [Ac.nx, Ac.nz] : [1, 0], real: Bc, amb: xb.quadro.amb }); }
var Md = [];
function Nd(yf) { var zf = 0, Af = -1e18; i(Bb.pavimentos).forEach(function (Bf, Cf) { var Df = Number(Bf && Bf.cota); if (k(Df) && yf >= Df + 0.3 - 1e-6 && Df > Af) { Af = Df; zf = Cf; } }); return zf; }
i(Sb.nos).forEach(function (yf) {
if (!yf || yf.tipo !== "caixa" || !/^elecp-/.test(j(yf.ref)) || !yf.p) return;
var zf = Number(yf.p[1]); if (!k(zf) || Nd(zf) !== yb.k) return;
var Af = Qb(yf.p[0], yf.p[2]); Pb(yf.ref); B(wb, Af[0] - 1.1, Af[1] - 1.1, 2.2, 2.2, "ELE-PONTO"); Pb(null); ac.cp++; Zb.cp = 1;
Md.push({ t: "c", c: Af, r: 1.6 });
});
Mc.forEach(function (yf) {
wb.circ(yf.c[0], yf.c[1], 0.9, "ELE-ELETRODUTO", U("ELE-ELETRODUTO")); ac.sb++; Zb.sb = 1; Md.push({ t: "c", c: yf.c, r: 1.2 });
if (!yf.junto) xc.push({ sm: { cen: yf.c, q: yf.c, nrm: [1, 0], caixa: false }, l1: yf.sobe ? "sobe" : "desce", l2: "", lum: true });
});
function Od(yf, zf) { for (var Af = 0; Af < Md.length; Af++) if (uf(yf, Md[Af], zf)) return true; return false; }
var Pd = [], Rd = 2.4, Sd = [];
var Td = 1.4, Ud = 1.4;
function Vd(yf, zf, Af, Bf) {
var Cf = zf[0] - yf[0], Df = zf[1] - yf[1]; if (!((Cf * (Af[1] - yf[1]) - Df * (Af[0] - yf[0])) * (Cf * (Bf[1] - yf[1]) - Df * (Bf[0] - yf[0])) < 0)) return false;
var Ef = Bf[0] - Af[0], Ff = Bf[1] - Af[1]; return (Ef * (yf[1] - Af[1]) - Ff * (yf[0] - Af[0])) * (Ef * (zf[1] - Af[1]) - Ff * (zf[0] - Af[0])) < 0;
}
function Wd(yf, zf, Af) {
var Bf = 0, Cf = 1, Df = zf[0] - yf[0], Ef = zf[1] - yf[1], Ff = [-Df, Df, -Ef, Ef], Gf = [yf[0] - Af[0], Af[2] - yf[0], yf[1] - Af[1], Af[3] - yf[1]];
for (var Hf = 0; Hf < 4; Hf++) {
if (Math.abs(Ff[Hf]) < 1e-12) { if (Gf[Hf] < 0) return false; continue; }
var If = Gf[Hf] / Ff[Hf]; if (Ff[Hf] < 0) { if (If > Cf) return false; if (If > Bf) Bf = If; } else { if (If < Bf) return false; if (If < Cf) Cf = If; }
}
return Cf - Bf > 1e-9;
}
var Xd = 8, Yd = {}, Zd = 0;
function _d() {
for (; Zd < wb.sg.length; Zd++) {
var yf = wb.sg[Zd], zf = Math.floor(Math.min(yf[0], yf[2]) / Xd), Af = Math.floor(Math.max(yf[0], yf[2]) / Xd), Bf = Math.floor(Math.min(yf[1], yf[3]) / Xd), Cf = Math.floor(Math.max(yf[1], yf[3]) / Xd);
for (var Df = zf; Df <= Af; Df++) for (var Ef = Bf; Ef <= Cf; Ef++) { var Ff = Df + "," + Ef; (Yd[Ff] || (Yd[Ff] = [])).push(Zd); }
}
}
var $d = [], ae = 0;
function be(yf, zf, Af, Bf, Cf) {
var Df = [], Ef = ++ae, Ff = Math.floor(Math.min(yf, Af) / Xd), Gf = Math.floor(Math.max(yf, Af) / Xd), Hf = Math.floor(Math.min(zf, Bf) / Xd), If = Math.floor(Math.max(zf, Bf) / Xd);
for (var Jf = Ff; Jf <= Gf; Jf++) for (var Kf = Hf; Kf <= If; Kf++) { var Lf = Yd[Jf + "," + Kf]; if (!Lf) continue; for (var Mf = 0; Mf < Lf.length; Mf++) if ($d[Lf[Mf]] !== Ef && (Cf || Lf[Mf] >= Bd)) { $d[Lf[Mf]] = Ef; Df.push(wb.sg[Lf[Mf]]); } }
return Df;
}
var ce = {}, de = 0;
function ee() {
var yf = wb.tb || [];
for (; de < yf.length; de++) { var zf = yf[de], Af = Math.floor(zf[0] / Xd), Bf = Math.floor(zf[2] / Xd), Cf = Math.floor(zf[1] / Xd), Df = Math.floor(zf[3] / Xd); for (var Ef = Af; Ef <= Bf; Ef++) for (var Ff = Cf; Ff <= Df; Ff++) { var Gf = Ef + "," + Ff; (ce[Gf] || (ce[Gf] = [])).push(de); } }
}
function fe(yf, zf, Af, Bf) {
ee();
var Cf = Math.floor(yf / Xd), Df = Math.floor(Af / Xd), Ef = Math.floor(zf / Xd), Ff = Math.floor(Bf / Xd), Gf = wb.tb || [];
for (var Hf = Cf; Hf <= Df; Hf++) for (var If = Ef; If <= Ff; If++) { var Jf = ce[Hf + "," + If]; if (!Jf) continue; for (var Kf = 0; Kf < Jf.length; Kf++) { var Lf = Gf[Jf[Kf]]; if (Lf[0] < Af && Lf[2] > yf && Lf[1] < Bf && Lf[3] > zf) return true; } }
return false;
}
function ge(yf, zf, Af) {
var Bf = [yf[0] - zf, yf[1] - zf, yf[2] + zf, yf[3] + zf], Cf;
if (fe(Bf[0], Bf[1], Bf[2], Bf[3])) return false;
var Df = be(Bf[0], Bf[1], Bf[2], Bf[3], Af);
for (Cf = 0; Cf < Df.length; Cf++) if (Wd([Df[Cf][0], Df[Cf][1]], [Df[Cf][2], Df[Cf][3]], Bf)) return false;
return true;
}
var he = Gb.map(function (yf) { return { id: yf.id, pts: i(yf.pts).map(function (zf) { return Qb(zf[0], zf[1]); }) }; }).filter(function (yf) { return yf.pts.length >= 3; });
he.forEach(function (yf) { var zf = yf.pts.map(function (Bf) { return Bf[0]; }), Af = yf.pts.map(function (Bf) { return Bf[1]; }); yf.bb = [Math.min.apply(null, zf), Math.min.apply(null, Af), Math.max.apply(null, zf), Math.max.apply(null, Af)]; });
function ie(yf) { for (var zf = 0; zf < he.length; zf++) { var Af = he[zf].bb; if (yf[0] < Af[0] || yf[0] > Af[2] || yf[1] < Af[1] || yf[1] > Af[3]) continue; if (fc(yf, he[zf].pts) && hc(yf, he[zf].pts) >= 0.8) return he[zf]; } return null; }
function je(yf, zf) {
if (zf.bb && (yf[0] < zf.bb[0] || yf[1] < zf.bb[1] || yf[2] > zf.bb[2] || yf[3] > zf.bb[3])) return false;
var Af = [yf[0], (yf[0] + yf[2]) / 2, yf[2]], Bf = [yf[1], (yf[1] + yf[3]) / 2, yf[3]];
for (var Cf = 0; Cf < 3; Cf++) for (var Df = 0; Df < 3; Df++) { var Ef = [Af[Cf], Bf[Df]]; if (!fc(Ef, zf.pts) || gc(Ef, zf.pts, 0.25)) return false; }
return true;
}
var ke = [], le = {};
function me(yf) {
if (yf._segs) return yf._segs;
var zf = [-yf.du[1] * 0.55, yf.du[0] * 0.55];
return (yf._segs = [[yf.A, yf.Ls], [yf.Ls, yf.T], [[yf.Ab[0] - zf[0], yf.Ab[1] - zf[1]], [yf.Ab[0] + zf[0], yf.Ab[1] + zf[1]]]].concat(yf.linhas.map(function (Af) { return [[Af.x0, Af.y], [Af.x1, Af.y]]; })));
}
function ne(yf, zf, Af) { return yf[0] < zf[2] + Af && yf[2] > zf[0] - Af && yf[1] < zf[3] + Af && yf[3] > zf[1] - Af; }
var oe = {}, pe = null;
function qe(yf) {
if (!pe) { pe = {}; bd.forEach(function (Jf, Kf) { var Lf = Math.floor(Math.min(Jf.a[0], Jf.b[0]) / Xd), Mf = Math.floor(Math.max(Jf.a[0], Jf.b[0]) / Xd), Nf = Math.floor(Math.min(Jf.a[1], Jf.b[1]) / Xd), Of = Math.floor(Math.max(Jf.a[1], Jf.b[1]) / Xd); for (var Pf = Lf; Pf <= Mf; Pf++) for (var Qf = Nf; Qf <= Of; Qf++) (pe[Pf + "," + Qf] || (pe[Pf + "," + Qf] = [])).push(Kf); }); }
var zf = [], Af = {}, Bf = Math.floor((yf[0] - 2.1) / Xd), Cf = Math.floor((yf[0] + 2.1) / Xd), Df = Math.floor((yf[1] - 2.1) / Xd), Ef = Math.floor((yf[1] + 2.1) / Xd);
for (var Ff = Bf; Ff <= Cf; Ff++) for (var Gf = Df; Gf <= Ef; Gf++) { var Hf = pe[Ff + "," + Gf]; if (Hf) for (var If = 0; If < Hf.length; If++) if (!Af[Hf[If]]) { Af[Hf[If]] = 1; zf.push(bd[Hf[If]]); } }
return zf;
}
function re(yf) { return [Math.min(yf.box[0], yf.A[0], yf.Ls[0], yf.T[0]), Math.min(yf.box[1], yf.A[1], yf.Ls[1], yf.T[1]), Math.max(yf.box[2], yf.A[0], yf.Ls[0], yf.T[0]), Math.max(yf.box[3], yf.A[1], yf.Ls[1], yf.T[1])]; }
function se(yf, zf) {
var Af = zf.k + "@" + yf[0].toFixed(3) + "," + yf[1].toFixed(3);
if (oe[Af] === undefined) { var Bf = qe(yf), Cf = true; for (var Df = 0; Df < Bf.length && Cf; Df++) if (Bf[Df].k !== zf.k && ec(yf, Bf[Df].a, Bf[Df].b) < 2.0) Cf = false; oe[Af] = Cf; }
return oe[Af];
}
function te(yf, zf, Af, Bf, Cf, Df) {
var Ef, Ff, Gf = we();
if (!Cf && (!fc(yf, Bf.pts) || !fc([(yf[0] + zf[0]) / 2, (yf[1] + zf[1]) / 2], Bf.pts))) return 2;
var Hf = Math.min(yf[0], Af[0]), If = Math.max(yf[0], Af[0]), Jf = Math.min(yf[1], Af[1]), Kf = Math.max(yf[1], Af[1]);
for (Ef = 0; Ef < Gf.length; Ef++) {
var Lf = Gf[Ef], Mf = Lf.r + 0.6; if (Lf.x + Mf < Hf || Lf.x - Mf > If || Lf.y + Mf < Jf || Lf.y - Mf > Kf) continue;
for (Ff = 0; Ff <= 12; Ff++) if (oc([yf[0] + (Af[0] - yf[0]) * Ff / 12, yf[1] + (Af[1] - yf[1]) * Ff / 12], Lf.f, 0.5)) return 2;
}
var Nf = be(Hf - 0.4, Jf - 0.4, If + 0.4, Kf + 0.4), Of = Af[0] - yf[0], Pf = Af[1] - yf[1], Qf = Of * Of + Pf * Pf || 1e-9;
function Rf(Uf, Vf) { var Wf = Math.max(0, Math.min(1, ((Uf - yf[0]) * Of + (Vf - yf[1]) * Pf) / Qf)), Xf = Uf - (yf[0] + Wf * Of), Yf = Vf - (yf[1] + Wf * Pf); return Xf * Xf + Yf * Yf < 0.13 && Math.hypot(Xf, Yf) < 0.35; }
for (Ef = 0; Ef < Nf.length; Ef++) {
var Sf = Nf[Ef]; if (Vd(yf, Af, [Sf[0], Sf[1]], [Sf[2], Sf[3]])) return 3;
if (ue(Sf) !== Df.k && (Rf(Sf[0], Sf[1]) || Rf(Sf[2], Sf[3]))) return 3;
}
if (fe(Hf - 0.4, Jf - 0.4, If + 0.4, Kf + 0.4)) { var Tf = wb.tb || []; for (Ef = 0; Ef < Tf.length; Ef++) if (Wd(yf, Af, [Tf[Ef][0] - 0.4, Tf[Ef][1] - 0.4, Tf[Ef][2] + 0.4, Tf[Ef][3] + 0.4])) return 3; }
return 1;
}
function ue(yf) { if (yf.dono !== undefined) return yf.dono; if (yf._dn === undefined) { var zf = ze[yf[0].toFixed(3) + "," + yf[1].toFixed(3) + "," + yf[2].toFixed(3) + "," + yf[3].toFixed(3)]; yf._dn = zf === undefined ? null : zf; } return yf._dn; }
var ve = null;
function we() { if (!ve || ve.length !== sc.length) ve = sc.map(function (yf) { var zf = yf.forma; return { f: zf, x: zf.c[0], y: zf.c[1], r: nc(zf), rc: zf.t === "c" ? zf.r : zf.hu + zf.hv }; }); return ve; }
function xe(yf, zf, Af) {
if (yf[0] < Mb[0] || yf[2] > Mb[2] || yf[1] < Mb[1] || yf[3] > Mb[3]) return false;
if (!je(yf, zf)) return false;
if (!ge(yf, 0.25) && !(Af && Ce(yf))) return false;
for (var Bf = 0, Cf = we(); Bf < Cf.length; Bf++) { var Df = Cf[Bf], Ef = Df.rc + 0.6; if (Df.x + Ef < yf[0] || Df.x - Ef > yf[2] || Df.y + Ef < yf[1] || Df.y - Ef > yf[3]) continue; if (uf(yf, Df.f, 0.6)) return false; }
return !Od(yf, 0.6);
}
function ye(yf, zf) {
var Af, Bf, Cf = yf.T, Df = yf.A, Ef = yf.Ls, Ff = yf.box, Gf = yf._env || (yf._env = re(yf));
void zf;
var Hf = me(yf);
for (Af = 0; Af < Sd.length; Af++) {
var If = Sd[Af]; if (If.vivo === false) continue; if (ne(Ff, If.box, 0.5)) return false;
var Jf = [If.box[0] - 0.4, If.box[1] - 0.4, If.box[2] + 0.4, If.box[3] + 0.4]; for (Bf = 0; Bf < Hf.length; Bf++) if (Wd(Hf[Bf][0], Hf[Bf][1], Jf)) return false;
}
for (Af = 0; Af < ke.length; Af++) {
var Kf = ke[Af]; if (Kf.vivo === false) continue;
if (!ne(Gf, Kf._env || (Kf._env = re(Kf)), 1.05)) continue;
if (ne(Ff, Kf.box, 0.5)) return false;
var Lf = me(Kf), Mf = me(yf), Nf = yf.masc ? [Ff[0] - 0.4, Ff[1] - 0.4, Ff[2] + 0.4, Ff[3] + 0.4] : Ff, Of = Kf.masc ? [Kf.box[0] - 0.4, Kf.box[1] - 0.4, Kf.box[2] + 0.4, Kf.box[3] + 0.4] : Kf.box;
for (Bf = 0; Bf < Lf.length; Bf++) { if (Vd(Df, Ef, Lf[Bf][0], Lf[Bf][1]) || Wd(Lf[Bf][0], Lf[Bf][1], Nf)) return false; }
for (Bf = 0; Bf < Mf.length; Bf++) if (Wd(Mf[Bf][0], Mf[Bf][1], Of)) return false;
if (Vd(Df, Ef, Kf.A, Kf.Ls)) return false;
if (ec(Cf, Kf.A, Kf.Ls) < 1.0) return false;
}
return true;
}
var ze = {};
var Ae = {}, Be = {};
function Ce(yf) {
var zf = [yf[0] - 0.25, yf[1] - 0.25, yf[2] + 0.25, yf[3] + 0.25];
if (fe(zf[0], zf[1], zf[2], zf[3]) || cf(yf)) return false;
var Af = be(zf[0], zf[1], zf[2], zf[3]), Bf = 0, Cf = 0;
for (var Df = 0; Df < Af.length; Df++) {
var Ef = De([Af[Df][0], Af[Df][1]], [Af[Df][2], Af[Df][3]], zf); if (Ef <= 0) continue;
Cf += Ef; if (Math.hypot(Af[Df][2] - Af[Df][0], Af[Df][3] - Af[Df][1]) - Ef < 0.05 && Ef < 3) continue;
Bf++;
}
return Bf <= 2 && Cf <= 12;
}
function De(yf, zf, Af) {
var Bf = 0, Cf = 1, Df = zf[0] - yf[0], Ef = zf[1] - yf[1], Ff = [[-Df, yf[0] - Af[0]], [Df, Af[2] - yf[0]], [-Ef, yf[1] - Af[1]], [Ef, Af[3] - yf[1]]];
for (var Gf = 0; Gf < 4; Gf++) { var Hf = Ff[Gf][0], If = Ff[Gf][1]; if (Math.abs(Hf) < 1e-12) { if (If < 0) return 0; continue; } var Jf = If / Hf; if (Hf < 0) { if (Jf > Cf) return 0; if (Jf > Bf) Bf = Jf; } else { if (Jf < Bf) return 0; if (Jf < Cf) Cf = Jf; } }
return Math.max(0, Cf - Bf) * Math.hypot(Df, Ef);
}
function Ee(yf, zf, Af) {
var Bf = yf.k + "|" + (zf ? "f" : "") + (Af ? "e" : ""); if (Be[Bf]) return Be[Bf];
var Cf = [], Df, Ef = zf ? 0.02 : 0.04;
for (Df = 0; Df <= (zf ? 48 : 24); Df++) { Cf.push(0.5 + (Df % 2 ? 1 : -1) * Math.ceil(Df / 2) * Ef); } Cf.unshift(0.5);
var Ff = [Math.PI / 2, -Math.PI / 2, 1.05, -1.05, 2.1, -2.1, 0.7, -0.7, 2.45, -2.45, 1.4, -1.4, 1.75, -1.75], Gf = [8, 10, 6.5, 12, 14.5];
if (zf) { Ff = []; for (var Hf = 20; Hf <= 340; Hf += 10) Ff.push(Hf * Math.PI / 180); Gf = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15]; }
if (Af) Gf = Gf.concat([16, 17, 18, 19, 20, 21, 22]);
var If = Ff.length, Jf = Gf.length, Kf = [], Lf = [], Mf = [], Nf = Math.sin(18 * Math.PI / 180);
Cf.forEach(function (Pf, Qf) {
if (Pf < 0.04 || Pf > 0.96) return;
var Rf = id(yf, yf.L * Pf), Sf = Rf.p, Tf = Rf.u, Uf = ie(Sf); if ((!Uf && !Af) || !se(Sf, yf)) return;
Kf[Qf] = { p: Sf, u: Tf, am: Uf };
for (var Vf = 0; Vf < Jf; Vf++) for (var Wf = 0; Wf < If; Wf++) {
var Xf = Gf[Vf], Yf = Ff[Wf], Zf = Tf[0] * Math.sin(Yf) + Tf[1] * Math.cos(Yf), _f = Sf[0] + (Tf[0] * Math.cos(Yf) - Tf[1] * Math.sin(Yf)) * Xf, $f = Sf[1] + Zf * Xf;
if (Math.abs((Sf[0] - _f) / Xf * Tf[1] - (Sf[1] - $f) / Xf * Tf[0]) < Nf) continue;
Lf.push((Qf * Jf + Vf) * If + Wf); Mf.push(Math.abs(Pf - 0.5) * 12 + Math.abs(Xf - 9) * 0.35 + Math.abs(Math.abs(Yf) - Math.PI / 2) * 1.5 + ($f > Sf[1] ? 0.3 : 0));
}
});
var Of = Lf.map(function (Pf, Qf) { return Qf; }); Of.sort(function (Pf, Qf) { return Mf[Pf] - Mf[Qf] || Pf - Qf; });
return (Be[Bf] = { pts: Kf, angs: Ff, ds: Gf, nA: If, nD: Jf, cod: Of.map(function (Pf) { return Lf[Pf]; }), lin: new Int8Array(Cf.length * Jf * If), bloq: {} });
}
var Fe = 2.6;
function Ge(yf, zf, Af, Bf, Cf, Df, Ef) {
var Ff = yf.k + "|" + zf.map(function (Nf) { return Nf.cid; }).join(",") + "|" + Af + (Bf ? "f" : "") + (Cf ? "e" : "") + (Df ? "m" : "") + (Ef ? "j" : "");
if (Ae[Ff]) return Ae[Ff];
var Gf = zf.map(function (Nf) { var Of = Ef ? Nf.lab.indexOf(" #") : -1, Pf = Of > 0 ? Nf.lab.slice(0, Of) : Nf.lab, Qf = Of > 0 ? Nf.lab.slice(Of + 1) : "", Rf = Math.max(Ab.largTexto(Pf, Rd), Qf ? Ab.largTexto(Qf, Rd) : 0), Sf = Nf.tipos.length * Td + 1.0; return { c: Nf, l1: Pf, l2: Qf, wl: Rf, wm: Sf, w: Math.max(Sf, Rf) + 1.2 }; }), Hf = Math.ceil(Gf.length / Af), If = [], Jf, Kf = 0;
for (Jf = 0; Jf < Gf.length; Jf += Hf) If.push(Gf.slice(Jf, Jf + Hf));
If.forEach(function (Nf) { var Of = 2.4; Nf.forEach(function (Pf) { Of += Pf.w; }); Kf = Math.max(Kf, Of); });
var Lf = Ee(yf, Bf, Cf), Mf = Lf.cod.length * 2;
return (Ae[Ff] = { it: yf, M: Lf, W: Kf, linhasG: If, ext: !!Cf, masc: !!Df, alt: Ef ? Fe : 0, n: Mf, est: new Int8Array(Mf), posto: {} });
}
function He(yf, zf) {
if (yf.est[zf] === 2) return null; if (yf.posto[zf]) return yf.posto[zf];
var Af = yf.M, Bf = Af.cod[zf >> 1], Cf = Bf % Af.nA, Df = (Bf - Cf) / Af.nA, Ef = Df % Af.nD, Ff = Af.pts[(Df - Ef) / Af.nD], Gf = Ff.p, Hf = Ff.u, If = Af.ds[Ef], Jf = Af.angs[Cf], Kf = zf % 2 ? -1 : 1, Lf = yf.W;
var Mf = (Df - Ef) / Af.nD * Af.nA + Cf;
if (Af.lin[Bf] === 2 || (!Af.lin[Bf] && Af.bloq[Mf] <= If)) { yf.est[zf] = 2; return null; }
var Nf = [Hf[0] * Math.cos(Jf) - Hf[1] * Math.sin(Jf), Hf[0] * Math.sin(Jf) + Hf[1] * Math.cos(Jf)], Of = [Gf[0] + Nf[0] * If, Gf[1] + Nf[1] * If], Pf = [Gf[0] - Of[0], Gf[1] - Of[1]], Qf = [Pf[0] / If, Pf[1] / If], Rf = [Gf[0] - Qf[0] * 0.8, Gf[1] - Qf[1] * 0.8];
var Sf = yf.ext ? ie(Of) : Ff.am;
if (!Af.lin[Bf]) {
var Tf = Sf ? te(Of, Gf, Rf, Sf, yf.ext, yf.it) : 2; Af.lin[Bf] = Tf === 1 ? 1 : 2; if (Tf === 3 && !(Af.bloq[Mf] <= If)) Af.bloq[Mf] = If;
if (Tf !== 1) { yf.est[zf] = 2; return null; }
}
var Uf = Math.min(Of[0], Of[0] + Kf * Lf), Vf = Math.max(Of[0], Of[0] + Kf * Lf), Wf = [Uf, Of[1] - 4.1 - yf.alt, Vf, Of[1] + 1.4 + (yf.linhasG.length - 1) * (6.4 + yf.alt)];
if (!yf.est[zf]) {
yf.est[zf] = xe(Wf, Sf, yf.masc) && !Wd([Of[0] + Qf[0] * 0.6, Of[1] + Qf[1] * 0.6], Rf, Wf) ? 1 : 2;
if (yf.est[zf] === 2) return null;
}
var Xf = { T: Gf, u: Hf, A: Of, du: Qf, h: Kf, W: Lf, box: Wf, am: Sf, ext: yf.ext, masc: yf.masc, Ls: Rf, Ab: [Gf[0] - Qf[0] * 2.6, Gf[1] - Qf[1] * 2.6], linhas: [] };
yf.linhasG.forEach(function (Yf, Zf) { var _f = Of[1] + Zf * (6.4 + yf.alt), $f = Of[0] + Kf * 1.2, ag = []; Yf.forEach(function (bg) { ag.push({ cx: $f + Kf * bg.w / 2, g: bg }); $f += Kf * bg.w; }); Xf.linhas.push({ y: _f, x0: Uf, x1: Vf, gs: ag }); });
return Xf;
}
function Ie(yf, zf, Af, Bf, Cf, Df, Ef) {
var Ff = [];
for (var Gf = 1; Gf <= 4 && Ff.length < Df; Gf++) {
if (Gf > 1 && zf.length < Gf + 1) break;
var Hf = Ge(yf, zf, Gf, Af, Bf, Cf, Ef);
for (var If = 0; If < Hf.n && Ff.length < Df; If++) {
var Jf = He(Hf, If); if (!Jf || !ye(Jf, yf)) continue;
Hf.posto[If] = Jf; Jf.it = yf; Jf.vivo = true; Jf.cs = zf; Ff.push(Jf);
}
}
return Ff;
}
function Je(yf, zf, Af, Bf, Cf) { return Ie(yf, zf, Af, Bf, false, Cf); }
function Ke(yf, zf, Af, Bf, Cf, Df) { return Ie(yf, zf, Af, Bf, Cf, 1, Df)[0] || null; }
function Le(yf) {
var zf = yf.it, Af = yf.A, Bf = yf.T, Cf = yf.du, Df = yf.Ab;
if (yf.masc) { wb.fundo(yf.box[0] - 0.25, yf.box[1] - 0.25, yf.box[2] - yf.box[0] + 0.5, yf.box[3] - yf.box[1] + 0.5, "#ffffff"); $c.chamadaMascara = ($c.chamadaMascara || 0) + 1; }
yf.linhas.forEach(function (Ff) { A(wb, Ff.x0, Ff.y, Ff.x1, Ff.y, "ELE-CHAMADA"); });
A(wb, Af[0], Af[1], Bf[0], Bf[1], "ELE-CHAMADA");
var Ef = [];
yf.linhas.forEach(function (Ff) { Ff.gs.forEach(function (Gf) {
var Hf = Gf.g, If = Gf.cx;
Hf.c.tipos.forEach(function (Kf, Lf) { na(wb, If + (Lf - (Hf.c.tipos.length - 1) / 2) * Td, Ff.y, 1, 0, Kf, Ud); });
var Jf = Ff.y - Ud - 1.5 - (Hf.l2 ? Fe : 0);
wb.texto(If, Jf, Hf.l1, Rd, { al: "C", meio: true, attr: U("ELE-TEXTO") });
if (Hf.l2) wb.texto(If, Ff.y - Ud - 1.5, Hf.l2, Rd, { al: "C", meio: true, attr: U("ELE-TEXTO") });
$c.numeros.push({ s: Hf.c.lab, x: If, y: Jf, tipo: "lig", ref: [If, Ff.y], w: Hf.wl });
$c.marcas.push({ k: zf.k, a: zf.a, b: zf.b, p: [If, Ff.y], u: [1, 0], cid: Hf.c.cid, cids: [Hf.c.cid], tipos: Hf.c.tipos.slice(), papel: Hf.c.papel });
Ef.push(Hf.c.cid); ac.cond++;
}); });
$c.chamadas.push({ k: zf.k, a: zf.a, b: zf.b, ext: !!yf.ext, masc: !!yf.masc, amb: yf.am.id, base: [yf.linhas[0].x0, yf.linhas[0].y, yf.linhas[0].x1, yf.linhas[0].y], linhas: yf.linhas.map(function (Ff) { return [Ff.x0, Ff.y, Ff.x1, Ff.y]; }), lider: [Af, Bf], ponta: [Bf, Df], box: yf.box, cids: Ef });
}
function Me(yf, zf) {
return Ne(yf, [[zf[0], zf[1]], [zf[2], zf[1]], [zf[2], zf[3]], [zf[0], zf[3]]]);
}
function Ne(yf, zf) {
var Af = [[zf[1][0] - zf[0][0], zf[1][1] - zf[0][1]], [zf[3][0] - zf[0][0], zf[3][1] - zf[0][1]], [yf[1][0] - yf[0][0], yf[1][1] - yf[0][1]], [yf[3][0] - yf[0][0], yf[3][1] - yf[0][1]]];
for (var Bf = 0; Bf < 4; Bf++) {
var Cf = Af[Bf], Df = 1e18, Ef = -1e18, Ff = 1e18, Gf = -1e18;
for (var Hf = 0; Hf < 4; Hf++) { var If = yf[Hf][0] * Cf[0] + yf[Hf][1] * Cf[1], Jf = zf[Hf][0] * Cf[0] + zf[Hf][1] * Cf[1]; if (If < Df) Df = If; if (If > Ef) Ef = If; if (Jf < Ff) Ff = Jf; if (Jf > Gf) Gf = Jf; }
if (Ef < Ff || Gf < Df) return false;
}
return true;
}
function Oe(yf, zf) { var Af = id(yf, zf), Bf = Af.u; if (Math.abs(Bf[0]) < 0.26 ? Bf[1] > 0 : Bf[0] < 0) Bf = [-Bf[0], -Bf[1]]; return { p: Af.p, u: Bf }; }
var Pe = i(Bb.paredesPlanta && Bb.paredesPlanta.length ? Bb.paredesPlanta : Fb).filter(function (yf) { return (yf.pav || 0) === yb.k && i(yf.pts).length >= 3; }).map(function (yf) { return i(yf.pts).map(function (zf) { return Qb(zf[0], zf[1]); }); });
function Qe(yf, zf, Af, Bf, Cf) {
var Df = zf.w / 2 + (zf.pm < Td ? 0.15 : 0.3); if (Af - Df < 0.8 || Af + Df > yf.L - 0.8) return null;
var Ef = id(yf, Af - zf.w / 2).u, Ff = id(yf, Af + zf.w / 2).u; if (Ef[0] * Ff[0] + Ef[1] * Ff[1] < 0.88) return null;
var Gf = Oe(yf, Af), Hf = Gf.p, If = Gf.u, Jf = [If[1], -If[0]], Kf = zf.sm + 0.5 + 0.76 * zf.ht + 0.3, Lf = zf.lab2 ? Kf : (zf.c.tipos.length ? zf.sm + 0.3 : 0.2);
function Mf(gg, hg) { return [Hf[0] + If[0] * gg + Cf * Jf[0] * hg, Hf[1] + If[1] * gg + Cf * Jf[1] * hg]; }
var Nf = [Mf(-Df, Kf), Mf(Df, Kf), Mf(Df, -Lf), Mf(-Df, -Lf)];
var Of = Nf.map(function (gg) { return gg[0]; }), Pf = Nf.map(function (gg) { return gg[1]; }), Qf = [Math.min.apply(null, Of), Math.min.apply(null, Pf), Math.max.apply(null, Of), Math.max.apply(null, Pf)];
if (Qf[0] < Mb[0] || Qf[2] > Mb[2] || Qf[1] < Mb[1] || Qf[3] > Mb[3]) return null;
var Rf, Sf;
for (Rf = 0; Rf < Bf.length; Rf++) if (Me(Nf, Bf[Rf])) return null;
for (Rf = 0; Rf < $c.naLinha.length; Rf++) if (Ne(Nf, $c.naLinha[Rf].q)) return null;
var Tf = we(), Uf = Tf.filter(function (gg) { var hg = gg.rc + 0.6; return !(gg.x + hg < Qf[0] || gg.x - hg > Qf[2] || gg.y + hg < Qf[1] || gg.y - hg > Qf[3]); });
for (var Vf = -Df; Uf.length && Vf <= Df + 0.2; Vf += 0.4) for (var Wf = -Lf; Wf <= Kf + 0.2; Wf += 0.4) { var Xf = Mf(Math.min(Vf, Df), Math.min(Wf, Kf)); for (Rf = 0; Rf < Uf.length; Rf++) if (oc(Xf, Uf[Rf].f, 0.2)) return null; }
for (Rf = 0; Rf < Sd.length; Rf++) if (Sd[Rf].vivo !== false && Me(Nf, [Sd[Rf].box[0] - 0.4, Sd[Rf].box[1] - 0.4, Sd[Rf].box[2] + 0.4, Sd[Rf].box[3] + 0.4])) return null;
ee();
var Yf = wb.tb || [];
for (var Zf = Math.floor((Qf[0] - 0.4) / Xd); Zf <= Math.floor((Qf[2] + 0.4) / Xd); Zf++) for (var _f = Math.floor((Qf[1] - 0.4) / Xd); _f <= Math.floor((Qf[3] + 0.4) / Xd); _f++) {
var $f = ce[Zf + "," + _f]; if ($f) for (Rf = 0; Rf < $f.length; Rf++) if (Me(Nf, [Yf[$f[Rf]][0] - 0.3, Yf[$f[Rf]][1] - 0.3, Yf[$f[Rf]][2] + 0.3, Yf[$f[Rf]][3] + 0.3])) return null;
}
var ag = yf.parede || Pe.some(function (gg) { return fc(Hf, gg); });
var bg = be(Qf[0] - 0.4, Qf[1] - 0.4, Qf[2] + 0.4, Qf[3] + 0.4, false), cg = function (gg, hg) { return [(gg - Hf[0]) * If[0] + (hg - Hf[1]) * If[1], Cf * ((gg - Hf[0]) * Jf[0] + (hg - Hf[1]) * Jf[1])]; }, dg = [-Df - 0.3, -Lf - 0.3, Df + 0.3, Kf + 0.3];
for (Sf = 0; Sf < bg.length; Sf++) { if (ue(bg[Sf]) === yf.k) continue; if (Wd(cg(bg[Sf][0], bg[Sf][1]), cg(bg[Sf][2], bg[Sf][3]), dg)) return null; }
if (!ag && !zf.solto) {
var eg = be(Qf[0] - 0.4, Qf[1] - 0.4, Qf[2] + 0.4, Qf[3] + 0.4, true), fg = [-Df - 0.2, zf.sm + 0.2, Df + 0.2, Kf];
for (Sf = 0; Sf < eg.length; Sf++) if (bg.indexOf(eg[Sf]) < 0 && Wd(cg(eg[Sf][0], eg[Sf][1]), cg(eg[Sf][2], eg[Sf][3]), fg)) return null;
}
return { s: Af, p: Hf, u: If, n: Jf, g: zf, q: Nf, bb: Qf, lado: Cf };
}
function Re(yf, zf, Af, Bf) {
_d();
function Cf(Xf, Yf) {
var Zf = Xf.lab.indexOf(" #"), _f = Yf && Zf > 0 ? Xf.lab.slice(0, Zf) : Xf.lab, $f = Yf && Zf > 0 ? Xf.lab.slice(Zf + 1) : "";
var ag = Bf === 2, bg = ag ? 0.9 : (Bf || Af ? 1.0 : Td), cg = Bf || Af ? Rd * 0.85 : Rd, dg = ag ? 1.0 : Ud;
var eg = Xf.tipos.length ? (Xf.tipos.length - 1) * bg + 1.2 : 0, fg = Math.max(Ab.largTexto(_f, cg), $f ? Ab.largTexto($f, cg) : 0);
return { c: Xf, l1: _f, lab2: $f, wl: Ab.largTexto(_f, cg), w: Math.max(eg, fg), solto: !!Af, pm: bg, ht: cg, sm: dg };
}
var Df = yf.cs.some(function (Xf) { return Xf.lab.indexOf(" #") > 0; });
var Ef = yf.cs.map(function (Xf) { return Cf(Xf, false); });
var Ff = Bf || Af ? 0.7 : 1.3, Gf = Ef.reduce(function (Xf, Yf) { return Xf + Yf.w; }, 0) + Ff * (Ef.length - 1), Hf = null, If = yf.L / 2, Jf;
for (var Kf = 1; Kf >= -1 && !Hf; Kf -= 2) for (var Lf = 0; Lf <= yf.L / 2 && !Hf; Lf += 1.5) for (var Mf = 0; Mf < (Lf ? 2 : 1) && !Hf; Mf++) {
var Nf = If - Gf / 2 + (Mf ? -Lf : Lf), Of = [], Pf = Nf;
for (Jf = 0; Jf < Ef.length; Jf++) { var Qf = Qe(yf, Ef[Jf], Pf + Ef[Jf].w / 2, [], Kf); if (!Qf || Of.some(function (Xf) { return Ne(Qf.q, Xf.q); })) break; Of.push(Qf); Pf += Ef[Jf].w + Ff; }
if (Jf === Ef.length) Hf = Of;
}
var Rf = [];
if (!Hf && (Ef.length > 1 || Df)) {
var Sf = Ef.map(function (Xf, Yf) {
var Zf = yf.L * (Yf + 0.5) / Ef.length, _f = [], $f = Df && Xf.c.lab.indexOf(" #") > 0 ? [Xf, Cf(Xf.c, true)] : [Xf];
$f.forEach(function (ag, bg) {
for (var cg = 1; cg >= (ag.lab2 ? 1 : -1); cg -= 2) for (var dg = 0; dg <= yf.L && _f.length < 40 * (bg + 1); dg += 0.75) for (var eg = 0; eg < (dg ? 2 : 1); eg++) { var fg = Qe(yf, ag, Zf + (eg ? -dg : dg), [], cg); if (fg) _f.push(fg); }
});
return _f;
});
var Tf = [], Uf = [], Vf = [], Wf = 0;
(function Xf(Yf, Zf) {
if (++Wf > 4000) return;
if (Yf === Ef.length) { if (Zf.length > Vf.length) Vf = Zf.slice(); return; }
if (Zf.length + Ef.length - Yf <= Vf.length) return;
for (var _f = 0; _f < Sf[Yf].length && Vf.length < Ef.length; _f++) {
var $f = Sf[Yf][_f], ag = [$f.bb[0] - 0.4, $f.bb[1] - 0.4, $f.bb[2] + 0.4, $f.bb[3] + 0.4];
if (Uf.some(function (bg) { return Me($f.q, bg); }) || Zf.some(function (bg) { return Ne($f.q, bg.q); })) continue;
Uf.push(ag); Zf.push($f); Xf(Yf + 1, Zf); Zf.pop(); Uf.pop();
}
if (Vf.length < Ef.length) Xf(Yf + 1, Zf);
})(0, []);
if (Vf.length < Ef.length && !zf) return false;
Tf = Vf;
Ef.forEach(function (Xf) { if (!Tf.some(function (Yf) { return Yf.g.c === Xf.c; })) Rf.push(Xf.c); });
if (Tf.length) Hf = Tf;
}
if (!Hf) return false;
Hf.forEach(function (Xf) { Se(yf, Xf); });
if (Rf.length) { yf.cs = Rf; return false; }
return true;
}
function Se(yf, zf) {
var Af = zf.g.c, Bf = zf.p, Cf = zf.u, Df = zf.n, Ef = zf.q;
Md.push({ t: "o", c: [(Ef[0][0] + Ef[2][0]) / 2, (Ef[0][1] + Ef[2][1]) / 2], u: Cf, v: Df, hu: Math.sqrt(Math.pow(Ef[1][0] - Ef[0][0], 2) + Math.pow(Ef[1][1] - Ef[0][1], 2)) / 2 - 0.15, hv: Math.sqrt(Math.pow(Ef[3][0] - Ef[0][0], 2) + Math.pow(Ef[3][1] - Ef[0][1], 2)) / 2 - 0.15 });
var Ff = zf.g.ht, Gf = zf.g.sm;
Af.tipos.forEach(function (Of, Pf) { var Qf = (Pf - (Af.tipos.length - 1) / 2) * zf.g.pm; na(wb, Bf[0] + Cf[0] * Qf, Bf[1] + Cf[1] * Qf, Cf[0], Cf[1], Of, Gf); });
var Hf = zf.lado > 0 ? Gf + 0.5 : -(Gf + 0.5 + 0.76 * Ff), If = Bf[0] + Df[0] * Hf, Jf = Bf[1] + Df[1] * Hf, Kf = Math.atan2(Cf[1], Cf[0]) * 180 / Math.PI;
var Lf = Math.abs(Kf) < 0.5 ? 0 : Math.round(Kf * 10) / 10;
wb.texto(If, Jf, zf.g.l1, Ff, { al: "C", rot: Lf, attr: U("ELE-TEXTO") });
if (zf.g.lab2) { var Mf = -(Gf + 0.5 + 0.76 * Ff); wb.texto(Bf[0] + Df[0] * Mf, Bf[1] + Df[1] * Mf, zf.g.lab2, Ff, { al: "C", rot: Lf, attr: U("ELE-TEXTO") }); }
var Nf = [If + Df[0] * 0.38 * Ff, Jf + Df[1] * 0.38 * Ff];
if (!Af.tipos.length) { $c.numeros.push({ s: Af.lab, x: Nf[0], y: Nf[1], tipo: "dn", ref: Bf, w: zf.g.wl }); $c.naLinha.push({ k: yf.k, s: zf.s, p: Bf, u: Cf, lab: Af.lab, cid: Af.cid, tipos: [], q: zf.q }); return; }
$c.numeros.push({ s: Af.lab, x: Nf[0], y: Nf[1], tipo: "lig", ref: Bf, w: zf.g.wl });
$c.marcas.push({ k: yf.k, a: yf.a, b: yf.b, p: Bf, u: Cf, cid: Af.cid, cids: [Af.cid], tipos: Af.tipos.slice(), papel: Af.papel });
$c.naLinha.push({ k: yf.k, s: zf.s, p: Bf, u: Cf, lab: Af.lab, cid: Af.cid, tipos: Af.tipos.slice(), q: zf.q });
ac.cond++;
}
function Te(yf) {
var zf = yf.cs.filter(function (Df) { return Df.cid === "~dn"; })[0]; if (!zf || !yf.pts || yf.pts.length < 2) return;
var Af = yf.pts[0], Bf = yf.pts[yf.pts.length - 1], Cf = yf.pts[Math.floor(yf.pts.length / 2)];
xc.push({ sm: { cen: [(Af[0] + Bf[0]) / 2, (Af[1] + Bf[1]) / 2], q: Cf, nrm: [1, 0], caixa: false }, l1: zf.lab, l2: "", lum: true, dn: true, k: yf.k });
}
function Ue(yf, zf) {
_d();
bd.forEach(function (If) { ze[If.a[0].toFixed(3) + "," + If.a[1].toFixed(3) + "," + If.b[0].toFixed(3) + "," + If.b[1].toFixed(3)] = If.k; });
var Af = yf.slice().sort(function (If, Jf) { return (Jf.cs.length - If.cs.length) || (If.L - Jf.L); }), Bf = [];
function Cf(If) { if (If.cs.length && Re(If)) If.naLinha = true; }
function Df(If) {
if (If.naLinha) return;
if (!If.cs.length) { $c.semMarca++; $c.semIdent.push({ k: If.k, motivo: "sem-condutor", desenhado: true }); return; }
var Jf = Ke(If, If.cs);
if (Jf) { ke.push(Jf); return; }
Bf.push(If);
}
function Ef(If) {
var Jf = hd(If, If.L / 2), Kf = ke.filter(function (qg) { return qg.vivo && Math.hypot(qg.T[0] - Jf[0], qg.T[1] - Jf[1]) < 55; }).sort(function (qg, rg) { return Math.hypot(qg.T[0] - Jf[0], qg.T[1] - Jf[1]) - Math.hypot(rg.T[0] - Jf[0], rg.T[1] - Jf[1]); }).slice(0, 7), Lf = false, Mf, Nf;
Kf = Kf.slice(0, 5);
var Of = []; for (Mf = 0; Mf < Kf.length; Mf++) Of.push([Kf[Mf]]); for (Mf = 0; Mf < Math.min(Kf.length, 4); Mf++) for (Nf = Mf + 1; Nf < Math.min(Kf.length, 4); Nf++) Of.push([Kf[Mf], Kf[Nf]]);
for (Mf = 0; Mf < Of.length && !Lf; Mf++) {
var Pf = Of[Mf], Qf = [];
Pf.forEach(function (qg) { qg.vivo = false; });
var Rf = Ke(If, If.cs), Sf = !!Rf;
if (Rf) { ke.push(Rf); Qf.push(Rf); }
for (Nf = 0; Nf < Pf.length && Sf; Nf++) { var Tf = Ke(Pf[Nf].it, Pf[Nf].cs); if (Tf) { ke.push(Tf); Qf.push(Tf); } else Sf = false; }
if (Sf) Lf = true; else { Qf.forEach(function (qg) { qg.vivo = false; }); Pf.forEach(function (qg) { qg.vivo = true; }); }
}
if (!Lf && Ob) { If.semChamada = true; $c.semMarca++; $c.semChamada.push(If.k); $c.semIdent.push({ k: If.k, motivo: "sem-lugar", desenhado: true }); Te(If); return; }
if (!Lf) {
var Uf = Sd.filter(function (qg) { return qg.vivo !== false && Math.hypot(qg.cc[0] - Jf[0], qg.cc[1] - Jf[1]) < 70; }).sort(function (qg, rg) { return Math.hypot(qg.cc[0] - Jf[0], qg.cc[1] - Jf[1]) - Math.hypot(rg.cc[0] - Jf[0], rg.cc[1] - Jf[1]); });
for (Mf = 0; Mf < Uf.length && !Lf; Mf++) {
var Vf = Uf[Mf]; Vf.vivo = false;
var Wf = Je(If, If.cs, false, false, 12).concat(Je(If, If.cs, true, false, 12), Je(If, If.cs, true, true, 8));
for (Nf = 0; Nf < Wf.length && !Lf; Nf++) {
ke.push(Wf[Nf]);
var Xf = df(Vf.pref, Vf.wB, Vf.hB, Vf.poly, Vf);
if (!Xf) {
var Yf = Vf.hh0 || Vf.hh, Zf = Yf * 0.85 >= Q;
var _f = Math.max.apply(null, Vf.linhas.map(function (qg) { return Ab.largTexto(qg, Yf * 0.85); })), $f = Vf.linhas.length * Yf * 0.85 * 1.4;
Xf = Zf ? df(Vf.pref, _f, $f, Vf.poly, Vf) : null;
if (Xf) { Vf.hh0 = Yf; Vf.hh = Yf * 0.85; Vf.wB = _f; Vf.hB = $f; }
}
if (Xf) { Vf.cc = Xf; Vf.box = [Xf[0] - Vf.wB / 2, Xf[1] - Vf.hB / 2, Xf[0] + Vf.wB / 2, Xf[1] + Vf.hB / 2]; Vf.vivo = true; Lf = true; } else { Wf[Nf].vivo = false; }
}
if (!Lf) Vf.vivo = true;
}
}
if (!Lf) { var ag = Ke(If, If.cs, true); if (ag) { ke.push(ag); Lf = true; } }
if (!Lf) {
if (Re(If, true, true, 2)) { If.naLinha = true; Lf = true; }
_d(); Ae = {}; Be = {};
}
if (!Lf && If.cs.length > 1) {
var bg = Math.ceil(If.cs.length / 2), cg = Ke(If, If.cs.slice(0, bg));
if (cg) { ke.push(cg); var dg = Ke(If, If.cs.slice(bg)); if (dg) { ke.push(dg); Lf = true; } else cg.vivo = false; }
}
if (!Lf) { var eg = Ke(If, If.cs, true, true); if (eg) { ke.push(eg); Lf = true; } else if (If.cs.length > 1) { var fg = Math.ceil(If.cs.length / 2), gg = Ke(If, If.cs.slice(0, fg), true, true); if (gg) { ke.push(gg); var hg = Ke(If, If.cs.slice(fg), true, true); if (hg) { ke.push(hg); Lf = true; } else gg.vivo = false; } } }
if (!Lf && If.cs.length > 1) {
var ig = [], jg = true;
for (Mf = 0; Mf < If.cs.length && jg; Mf++) { var kg = Ke(If, [If.cs[Mf]], true, true); if (kg) { ke.push(kg); ig.push(kg); } else jg = false; }
if (jg) Lf = true; else ig.forEach(function (qg) { qg.vivo = false; });
}
if (!Lf) { var lg = Ke(If, If.cs, true, true, true); if (lg) { ke.push(lg); Lf = true; } }
if (!Lf && If.cs.length > 1) {
var mg = [], ng = true;
for (Mf = 0; Mf < If.cs.length && ng; Mf++) { var og = Ke(If, [If.cs[Mf]], true, true, true); if (og) { ke.push(og); mg.push(og); } else ng = false; }
if (ng) Lf = true; else mg.forEach(function (qg) { qg.vivo = false; });
}
if (!Lf && If.cs.some(function (qg) { return qg.lab.indexOf(" #") > 0; })) { var pg = Ke(If, If.cs, true, true, false, true) || Ke(If, If.cs, true, true, true, true); if (pg) { ke.push(pg); Lf = true; } }
if (!Lf) { If.semChamada = true; $c.semMarca++; $c.semChamada.push(If.k); $c.semIdent.push({ k: If.k, motivo: "sem-lugar", desenhado: true }); Te(If); }
}
function Ff() {
var If = {};
ke.filter(function (Jf) { if (!Jf.vivo) return false; var Kf = Jf.T[0].toFixed(1) + "," + Jf.T[1].toFixed(1) + ":" + Jf.linhas.map(function (Lf) { return Lf.gs.map(function (Mf) { return Mf.g.c.lab; }).join("+"); }).join("/"); if (If[Kf]) return false; If[Kf] = 1; return true; }).forEach(Le);
zf();
}
function Gf(If) { if (!If.naLinha && If.cs.length && (Re(If, false, false, 1) || Re(If, false, true, 2) || (If.cs.length > 1 && Re(If, true)))) If.naLinha = true; }
var Hf = Af.slice().sort(function (If, Jf) { return ((Jf.a === "QD" || Jf.b === "QD") - (If.a === "QD" || If.b === "QD")) || (If.L - Jf.L); });
hf(Hf, Cf, function () { hf(Hf, Gf, function () { _d(); hf(Af, Df, function () { hf(Bf.slice(), Ef, Ff); }); }); });
}
function Ve(yf, zf) { return [Math.max(Mb[0], yf[0] - zf), Math.max(Mb[1], yf[1] - zf), Math.min(Mb[2], yf[0] + zf), Math.min(Mb[3], yf[1] + zf)]; }
var We = 0;
function Xe(yf, zf, Af, Bf) {
var Cf = null, Df = 1e18, Ef = wb.tb || [];
for (var Ff = yf[1] - Bf; Ff <= yf[1] + Bf; Ff += 0.5) for (var Gf = yf[0] - Bf; Gf <= yf[0] + Bf; Gf += 0.5) {
var Hf = (Gf - yf[0]) * (Gf - yf[0]) + (Ff - yf[1]) * (Ff - yf[1]); if (Hf >= Df) continue;
if (Gf - zf / 2 < Mb[0] || Gf + zf / 2 > Mb[2] || Ff - Af / 2 < Mb[1] || Ff + Af / 2 > Mb[3]) continue;
var If = true; for (var Jf = 0; Jf < Ef.length && If; Jf++) { var Kf = Ef[Jf]; if (Kf[0] < Gf + zf / 2 + 0.4 && Kf[2] > Gf - zf / 2 - 0.4 && Kf[1] < Ff + Af / 2 + 0.4 && Kf[3] > Ff - Af / 2 - 0.4) If = false; }
if (If) { Df = Hf; Cf = [Gf, Ff]; }
}
return Cf;
}
function Ye(yf, zf, Af, Bf, Cf) {
var Df = Math.max.apply(null, zf.map(function (Hf) { return Ab.largTexto(Hf, Af); })), Ef = zf.length * Af * 1.25;
for (var Ff = 0; Ff < Bf.length; Ff++) {
var Gf = wb.procura([yf[0], yf[1]], Df, Ef, Ve(yf, Bf[Ff]), { passo: 0.5, folga: Cf || 0.4 });
if (Gf) { zf.forEach(function (Hf, If) { wb.texto(Gf[0], Gf[1] - Ef / 2 + Af * 0.95 + If * Af * 1.25, Hf, Af, { al: "C", attr: U("ELE-TEXTO") }); }); return true; }
}
We++; return false;
}
function Ze(yf, zf) {
var Af, Bf;
for (Af = 0; Af < Sd.length; Af++) if (Sd[Af] !== zf && Sd[Af].vivo !== false && ne(yf, Sd[Af].box, 0.5)) return false;
for (Af = 0; Af < ke.length; Af++) { var Cf = ke[Af]; if (Cf.vivo === false) continue; if (ne(yf, Cf.box, 0.5)) return false; var Df = me(Cf); for (Bf = 0; Bf < Df.length; Bf++) if (Wd(Df[Bf][0], Df[Bf][1], [yf[0] - 0.4, yf[1] - 0.4, yf[2] + 0.4, yf[3] + 0.4])) return false; }
return true;
}
function _e(yf, zf, Af, Bf, Cf, Df, Ef) {
var Ff = null, Gf = 1e18;
for (var Hf = Bf[1] + Af / 2; Hf <= Bf[3] - Af / 2 + 1e-9; Hf += Df) for (var If = Bf[0] + zf / 2; If <= Bf[2] - zf / 2 + 1e-9; If += Df) {
var Jf = (If - yf[0]) * (If - yf[0]) + (Hf - yf[1]) * (Hf - yf[1]); if (Jf >= Gf) continue;
var Kf = [If - zf / 2, Hf - Af / 2, If + zf / 2, Hf + Af / 2], Lf = true;
for (var Mf = 0; Mf < Sd.length && Lf; Mf++) if (Sd[Mf] !== Cf && Sd[Mf].box && ne(Kf, Sd[Mf].box, 0.5)) Lf = false;
if (Lf && Ef(Kf)) { Gf = Jf; Ff = [If, Hf]; }
}
return Ff;
}
function $e(yf, zf, Af, Bf, Cf, Df) {
var Ef = null, Ff = 1e18, Gf = Bf.length >= 3 ? Bf.map(function (cg) { return cg[0]; }) : [yf[0]], Hf = Bf.length >= 3 ? Bf.map(function (cg) { return cg[1]; }) : [yf[1]], If = Df ? 0 : 25;
var Jf = [Math.max(Mb[0], Math.min.apply(null, Gf) - If), Math.max(Mb[1], Math.min.apply(null, Hf) - If), Math.min(Mb[2], Math.max.apply(null, Gf) + If), Math.min(Mb[3], Math.max.apply(null, Hf) + If)];
for (var Kf = Jf[1] + Af / 2; Kf <= Jf[3] - Af / 2 + 1e-9; Kf += 1.0) for (var Lf = Jf[0] + zf / 2; Lf <= Jf[2] - zf / 2 + 1e-9; Lf += 1.0) {
var Mf = (Lf - yf[0]) * (Lf - yf[0]) + (Kf - yf[1]) * (Kf - yf[1]);
if (Mf >= Ff) continue;
var Nf = [Lf - zf / 2, Kf - Af / 2, Lf + zf / 2, Kf + Af / 2], Of = [Nf[0] - 0.3, Nf[1] - 0.3, Nf[2] + 0.3, Nf[3] + 0.3], Pf = true, Qf = 0, Rf;
if (Df) { for (Rf = 0; Rf < 9 && Pf; Rf++) { var Sf = [Nf[0] + zf * (Rf % 3) / 2, Nf[1] + Af * Math.floor(Rf / 3) / 2]; if (!fc(Sf, Bf) || hc(Sf, Bf) < 0.4) Pf = false; } if (!Pf) continue; }
for (Rf = 0; Rf < Sd.length && Pf; Rf++) if (Sd[Rf] !== Cf && Sd[Rf].box && ne(Nf, Sd[Rf].box, 0.5)) Pf = false;
if (!Pf || fe(Of[0], Of[1], Of[2], Of[3])) continue;
for (Rf = 0; Rf < sc.length && Pf; Rf++) if (uf(Nf, sc[Rf].forma, 0.5)) Pf = false;
if (Pf && Od(Nf, 0.5)) Pf = false;
if (!Pf) continue;
var Tf = ++ae, Uf = Math.floor(Of[0] / Xd), Vf = Math.floor(Of[2] / Xd), Wf = Math.floor(Of[1] / Xd), Xf = Math.floor(Of[3] / Xd);
for (var Yf = Uf; Yf <= Vf && Pf; Yf++) for (var Zf = Wf; Zf <= Xf && Pf; Zf++) {
var _f = Yd[Yf + "," + Zf]; if (!_f) continue;
for (Rf = 0; Rf < _f.length && Pf; Rf++) { var $f = _f[Rf]; if ($d[$f] === Tf) continue; $d[$f] = Tf; var ag = wb.sg[$f]; if (!Wd([ag[0], ag[1]], [ag[2], ag[3]], Of)) continue; if ($f < Bd) Pf = false; else Qf++; }
}
if (!Pf) continue;
var bg = Qf * 1e6 + Mf; if (bg < Ff) { Ff = bg; Ef = [Lf, Kf]; }
}
return Ef;
}
function af(yf, zf) {
var Af = yf.map(function (Tf) { return Tf[0]; }), Bf = yf.map(function (Tf) { return Tf[1]; }), Cf = Math.min.apply(null, Af), Df = Math.max.apply(null, Af), Ef = Math.min.apply(null, Bf), Ff = Math.max.apply(null, Bf);
var Gf = null, Hf = -1, If = (Df - Cf) / 24, Jf = (Ff - Ef) / 24, Kf = Cf, Lf = Ef, Mf = 24, Nf = 24;
for (var Of = 0; Of < 3; Of++) {
for (var Pf = 0; Pf <= Mf; Pf++) for (var Qf = 0; Qf <= Nf; Qf++) {
var Rf = [Kf + Pf * If, Lf + Qf * Jf]; if (!fc(Rf, yf)) continue;
var Sf = hc(Rf, yf) - (zf ? 0.02 * Math.hypot(Rf[0] - zf[0], Rf[1] - zf[1]) : 0); if (Sf > Hf) { Hf = Sf; Gf = Rf; }
}
if (!Gf) break;
Kf = Gf[0] - If; Lf = Gf[1] - Jf; If /= 6; Jf /= 6; Mf = 12; Nf = 12;
}
return Gf || zf || [(Cf + Df) / 2, (Ef + Ff) / 2];
}
function bf(yf) {
var zf = [yf[0] - 0.3, yf[1] - 0.3, yf[2] + 0.3, yf[3] + 0.3], Af, Bf;
if (typeof gf === "number") {
var Cf = ++ae, Df = Math.floor(zf[0] / Xd), Ef = Math.floor(zf[2] / Xd), Ff = Math.floor(zf[1] / Xd), Gf = Math.floor(zf[3] / Xd);
for (var Hf = Df; Hf <= Ef; Hf++) for (var If = Ff; If <= Gf; If++) {
var Jf = Yd[Hf + "," + If]; if (!Jf) continue;
for (Af = 0; Af < Jf.length; Af++) { var Kf = Jf[Af]; if (Kf < gf || $d[Kf] === Cf) continue; $d[Kf] = Cf; var Lf = wb.sg[Kf]; if (Wd([Lf[0], Lf[1]], [Lf[2], Lf[3]], zf)) return true; }
}
}
for (Af = 0; Af < ke.length; Af++) { var Mf = ke[Af]; if (Mf.vivo === false) continue; if (ne(yf, Mf.box, 0.3)) return true; var Nf = me(Mf); for (Bf = 0; Bf < Nf.length; Bf++) if (Wd(Nf[Bf][0], Nf[Bf][1], zf)) return true; }
return false;
}
function cf(yf) {
var zf = [yf[0] - 0.2, yf[1] - 0.2, yf[2] + 0.2, yf[3] + 0.2], Af = ++ae, Bf = Math.floor(zf[0] / Xd), Cf = Math.floor(zf[2] / Xd), Df = Math.floor(zf[1] / Xd), Ef = Math.floor(zf[3] / Xd);
for (var Ff = Bf; Ff <= Cf; Ff++) for (var Gf = Df; Gf <= Ef; Gf++) {
var Hf = Yd[Ff + "," + Gf]; if (!Hf) continue;
for (var If = 0; If < Hf.length; If++) { var Jf = Hf[If]; if (Jf >= Bd || $d[Jf] === Af) continue; $d[Jf] = Af; var Kf = wb.sg[Jf]; if (Wd([Kf[0], Kf[1]], [Kf[2], Kf[3]], zf)) return true; }
}
return false;
}
function df(yf, zf, Af, Bf, Cf) {
var Df = null, Ef = 1e18, Ff, Gf, Hf = Bf.map(function (Qf) { return Qf[0]; }), If = Bf.map(function (Qf) { return Qf[1]; });
var Jf = [Math.min.apply(null, Hf), Math.min.apply(null, If), Math.max.apply(null, Hf), Math.max.apply(null, If)];
for (var Kf = yf[1] - 40; Kf <= yf[1] + 40; Kf += 1.0) for (var Lf = yf[0] - 60; Lf <= yf[0] + 60; Lf += 1.0) {
var Mf = (Lf - yf[0]) * (Lf - yf[0]) + (Kf - yf[1]) * (Kf - yf[1]); if (Mf >= Ef) continue;
if (Lf - zf / 2 < Jf[0] || Lf + zf / 2 > Jf[2] || Kf - Af / 2 < Jf[1] || Kf + Af / 2 > Jf[3]) continue;
var Nf = true, Of = [Lf - zf / 2, Kf - Af / 2, Lf + zf / 2, Kf + Af / 2];
if (!fc([Of[0], Of[1]], Bf) || !fc([Of[2], Of[1]], Bf) || !fc([Of[0], Of[3]], Bf) || !fc([Of[2], Of[3]], Bf)) continue;
if (!ge(Of, 0.3, true) || (zd && Ad(Of))) continue;
for (Ff = 0; Ff < 3 && Nf; Ff++) for (Gf = 0; Gf < 3 && Nf; Gf++) { var Pf = [Lf - zf / 2 + zf * Ff / 2, Kf - Af / 2 + Af * Gf / 2]; if (!fc(Pf, Bf) || hc(Pf, Bf) < 0.4) Nf = false; }
if (Nf && Ze(Of, Cf)) { Ef = Mf; Df = [Lf, Kf]; }
}
return Df;
}
var ef = zb.etapas || null, ff = null, gf;
function hf(yf, zf, Af) { if (ef) ef.laco(yf, zf, Af); else { yf.forEach(function (Bf) { zf(Bf); }); Af(); } }
function jf(yf) { if (ef) ef.fim(yf); else ff = yf; }
_d();
var kf = {}, lf = [];
function mf(yf, zf, Af, Bf, Cf) {
var Df = yf.split(/\s+/); if (Df.length < 2) return null;
var Ef = [zf, R(2.4), R(2.0)].filter(function (Pf, Qf, Rf) { return Rf.indexOf(Pf) === Qf && Pf <= zf; });
for (var Ff = 0; Ff < Ef.length; Ff++) {
var Gf = Ef[Ff], Hf = Math.max.apply(null, Df.map(function (Pf) { return Ab.largTexto(Pf, Gf); })), If = {};
var Jf = [Ab.largTexto(yf, Gf) * 0.62, Hf].map(function (Pf) { return Ab.quebrar(yf, Gf, Math.max(Pf, Hf) + 1e-6); }).filter(function (Pf) { var Qf = Pf.join("|"); if (If[Qf] || Pf.length < 2) return false; If[Qf] = 1; return true; });
for (var Kf = 0; Kf < 2; Kf++) for (var Lf = 0; Lf < Jf.length; Lf++) {
var Mf = Math.max.apply(null, Jf[Lf].map(function (Pf) { return Ab.largTexto(Pf, Gf); })), Nf = Jf[Lf].length * Gf * 1.4;
var Of = Kf ? $e(Af, Mf, Nf, Bf, Cf, true) : df(Af, Mf, Nf, Bf, Cf);
if (Of) return { cc: Of, linhas: Jf[Lf], w: Mf, h: Nf, hh: Gf, mascara: !!Kf };
}
}
return null;
}
function nf(yf) {
var zf = j(yf.nome).toUpperCase() + "|" + (k(yf.area) ? yf.area.toFixed(1) : "") + "|" + (k(yf.cx) ? yf.cx.toFixed(1) : "") + "|" + (k(yf.cz) ? yf.cz.toFixed(1) : ""); if (kf[zf]) return; kf[zf] = 1;
var Af = yf.cls && yf.cls.grupo || "demais", Bf = zb.blocoCurto ? [j(yf.nome), n(yf.area, 2) + " m²"] : [j(yf.nome).toUpperCase(), "Área=" + n(yf.area, 2) + " m²", "Perímetro=" + n(yf.perimetro, 2) + " m",
"Quant. mín. de TUGs=" + (Eb && k(yf.area) && k(yf.perimetro) ? Eb.nTug(Af, yf.area, yf.perimetro, Db) : "-"), "Pot. de iluminação=" + (Eb && k(yf.area) ? n(Eb.vaIluminacao(yf.area, Db), 0) + " VA" : "-")];
var Cf = R(zb.blocoCurto ? 3.0 : 1.45), Df = zb.blocoCurto ? [Cf, R(2.2)] : null, Ef = Math.max.apply(null, Bf.map(function (Qf, Rf) { return Ab.largTexto(Qf, Df ? Df[Rf] : Cf); })), Ff = Df ? (Df[0] + Df[1]) * 1.4 : Bf.length * Cf * 1.4, Gf = Qb(yf.cx, yf.cz), Hf = null, If = [10, 20, 35, 60, 90, 130];
var Jf = i(yf.pts).map(function (Qf) { return Qb(Qf[0], Qf[1]); });
if (Jf.length >= 3) Gf = af(Jf, fc(Gf, Jf) ? Gf : null);
var Kf = { linhas: Bf, hh: Cf, hs: Df, wB: Ef, hB: Ff, pref: Gf, poly: Jf, vivo: true, amb: yf.id };
if (Jf.length >= 3) {
if (yd.length) { zd = true; Hf = df(Gf, Ef, Ff, Jf, Kf); zd = false; }
if (!Hf) Hf = df(Gf, Ef, Ff, Jf, Kf);
if (!Hf) { Hf = $e(Gf, Ef, Ff, Jf, Kf, true); if (Hf) Kf.mascara = true; }
if (!Hf) {
var Lf = [Bf[0]], Mf = Ab.largTexto(Bf[0], Cf), Nf = Cf * 1.4;
Hf = df(Gf, Mf, Nf, Jf, Kf) || null;
if (!Hf) { Hf = $e(Gf, Mf, Nf, Jf, Kf, true); if (Hf) Kf.mascara = true; }
if (!Hf && zb.blocoCurto) {
var Of = mf(Bf[0], Cf, Gf, Jf, Kf);
if (Of) { Hf = Of.cc; Lf = Of.linhas; Mf = Of.w; Nf = Of.h; Kf.hh = Of.hh; Kf.hs = null; Kf.cinza = true; Kf.nomeTodo = Bf[0]; if (Of.mascara) Kf.mascara = true; }
}
if (!Hf) { lf.push({ x: yf, nome: Bf[0], w: Mf, h: Nf, hh: Cf, poly: Jf, pref: Gf }); return; }
Kf.linhas = Lf; Kf.wB = Ef = Mf; Kf.hB = Ff = Nf; Kf.soNome = true;
}
Kf.cc = Hf; Kf.box = [Hf[0] - Ef / 2, Hf[1] - Ff / 2, Hf[0] + Ef / 2, Hf[1] + Ff / 2]; Sd.push(Kf);
return;
}
for (var Pf = 0; Pf < If.length && !Hf; Pf++) Hf = _e(Gf, Ef, Ff, Ve(Gf, If[Pf]), Kf, 0.5, function (Qf) { return ge(Qf, 0.3, true); });
if (!Hf) { Hf = $e(Gf, Ef, Ff, Jf, Kf); if (Hf) Kf.mascara = true; }
Hf = Hf || _e(Gf, Ef, Ff, Ve(Gf, 50), Kf, 0.5, vf) || Gf;
Kf.cc = Hf; Kf.box = [Hf[0] - Ef / 2, Hf[1] - Ff / 2, Hf[0] + Ef / 2, Hf[1] + Ff / 2]; Sd.push(Kf);
}
function pf(yf, zf) {
var Af = dc(yf, zf), Bf = Math.max(2, Math.ceil(Af / 0.6)), Cf, Df, Ef = 0, Ff = we();
for (Cf = 0; Cf < Sd.length; Cf++) if (ne([Math.min(yf[0], zf[0]), Math.min(yf[1], zf[1]), Math.max(yf[0], zf[0]), Math.max(yf[1], zf[1])], Sd[Cf].box, 0.4) && Wd(yf, zf, [Sd[Cf].box[0] - 0.4, Sd[Cf].box[1] - 0.4, Sd[Cf].box[2] + 0.4, Sd[Cf].box[3] + 0.4])) return -1;
for (Cf = 0; Cf <= Bf; Cf++) {
var Gf = yf[0] + (zf[0] - yf[0]) * Cf / Bf, Hf = yf[1] + (zf[1] - yf[1]) * Cf / Bf;
if (fe(Gf - 0.35, Hf - 0.35, Gf + 0.35, Hf + 0.35)) return -1;
for (Df = 0; Df < Ff.length; Df++) if (Math.abs(Ff[Df].x - Gf) < Ff[Df].rc + 0.5 && Math.abs(Ff[Df].y - Hf) < Ff[Df].rc + 0.5 && oc([Gf, Hf], Ff[Df].f, 0.4)) return -1;
}
var If = be(yf[0], yf[1], zf[0], zf[1]);
for (Cf = 0; Cf < If.length; Cf++) if (Vd(yf, zf, [If[Cf][0], If[Cf][1]], [If[Cf][2], If[Cf][3]])) Ef++;
return Ef;
}
function qf(yf) {
var zf = yf.poly, Af = zf.map(function (Vf) { return Vf[0]; }), Bf = zf.map(function (Vf) { return Vf[1]; }), Cf = [], Df = [], Ef = null, Ff = 1e18, Gf, Hf, If, Jf, Kf = we();
for (var Lf = 0; Lf < (zb.blocoCurto ? 2 : 1) && !Cf.length; Lf++) for (Hf = Math.min.apply(null, Bf) + 0.6; Hf < Math.max.apply(null, Bf); Hf += 0.8) for (Gf = Math.min.apply(null, Af) + 0.6; Gf < Math.max.apply(null, Af); Gf += 0.8) {
var Mf = [Gf, Hf]; if (!fc(Mf, zf) || hc(Mf, zf) < (Lf ? 0.5 : 0.9) || (Lf ? fe(Gf - 0.5, Hf - 0.5, Gf + 0.5, Hf + 0.5) : !ge([Gf - 0.5, Hf - 0.5, Gf + 0.5, Hf + 0.5], 0.2, true))) continue;
for (If = 0; If < Kf.length; If++) if (oc(Mf, Kf[If].f, 0.9)) break;
if (If === Kf.length) Cf.push(Mf);
}
if (!Cf.length) return false;
var Nf = Ve(yf.pref, 55);
for (Hf = Nf[1] + yf.h / 2; Hf <= Nf[3] - yf.h / 2; Hf += 1.5) for (Gf = Nf[0] + yf.w / 2; Gf <= Nf[2] - yf.w / 2; Gf += 1.5) Df.push([Gf, Hf, Math.hypot(Gf - yf.pref[0], Hf - yf.pref[1])]);
Df.sort(function (Vf, Wf) { return Vf[2] - Wf[2]; });
var Of = Math.max.apply(null, Cf.map(function (Vf) { return dc(Vf, yf.pref); }));
for (If = 0; If < Df.length; If++) {
var Pf = Df[If][0], Qf = Df[If][1], Rf = [Pf - yf.w / 2, Qf - yf.h / 2, Pf + yf.w / 2, Qf + yf.h / 2];
if (Df[If][2] - Of - yf.w / 2 - 1 > Ff) break;
if (!ge(Rf, 0.6, true) || Od(Rf, 0.6)) continue;
var Sf = true; for (Jf = 0; Jf < Sd.length && Sf; Jf++) if (ne(Rf, Sd[Jf].box, 0.8)) Sf = false;
for (Jf = 0; Jf < Kf.length && Sf; Jf++) if (uf(Rf, Kf[Jf].f, 0.6)) Sf = false;
if (!Sf) continue;
var Tf = he.some(function (Vf) { return fc([Pf, Qf], Vf.pts) || fc([Rf[0], Qf], Vf.pts) || fc([Rf[2], Qf], Vf.pts); }) ? 30 : 0;
[[Rf[0] - 0.7, Qf], [Rf[2] + 0.7, Qf], [Pf, Rf[1] - 0.5], [Pf, Rf[3] + 0.5]].forEach(function (Vf, Wf) {
for (var Xf = 0; Xf < Cf.length; Xf++) {
var Yf = dc(Vf, Cf[Xf]) + Tf + (Wf > 1 ? 1.5 : 0); if (Yf >= Ff) continue;
var Zf = pf(Vf, Cf[Xf]); if (Zf < 0) continue;
Yf += 6 * Zf; if (Yf < Ff) { Ff = Yf; Ef = { c: [Pf, Qf], box: Rf, de: Vf, ate: Cf[Xf] }; }
}
});
}
if (!Ef) return false;
A(wb, Ef.de[0], Ef.de[1], Ef.ate[0], Ef.ate[1], "ELE-TEXTO");
var Uf = []; for (If = 0; If < 8; If++) Uf.push([Ef.ate[0] + 0.45 * Math.cos(If * Math.PI / 4), Ef.ate[1] + 0.45 * Math.sin(If * Math.PI / 4)]);
wb.cheio(Uf, "#000", U("ELE-TEXTO"));
(yf.linhas || [yf.nome]).forEach(function (Vf, Wf) { wb.texto(Ef.c[0], Ef.c[1] - yf.h / 2 + yf.hh * 0.95 + Wf * yf.hh * 1.4, Vf, yf.hh, { al: "C", cor: zb.blocoCurto ? "#1f2328" : (yf.linhas ? "#5c5c5c" : undefined), peso: zb.blocoCurto ? 0.2 : undefined, attr: U("ELE-TEXTO") }); });
_d();
yf.feito = { amb: yf.x.id, c: Ef.c.slice(), box: Ef.box.slice(), mascara: false, soNome: true, nome: yf.nome, guia: [Ef.de.slice(), Ef.ate.slice()] };
return true;
}
function rf() {
gf = wb.sg.length;
if (lf.length) {
Nb("ambientes");
lf.forEach(function (yf) {
if (qf(yf)) return;
if (zb.blocoCurto && /\s/.test(yf.nome)) {
var zf = { hh: yf.hh, w: yf.w, h: yf.h }, Af = [R(2.4), R(2.0)].some(function (Bf) {
var Cf = Math.max.apply(null, yf.nome.split(/\s+/).map(function (Df) { return Ab.largTexto(Df, Bf); }));
return [0.62, 0].some(function (Df) {
yf.linhas = Ab.quebrar(yf.nome, Bf, Math.max(Ab.largTexto(yf.nome, Bf) * Df, Cf) + 1e-6); yf.hh = Bf; yf.h = yf.linhas.length * Bf * 1.4;
yf.w = Math.max.apply(null, yf.linhas.map(function (Ef) { return Ab.largTexto(Ef, Bf); }));
return qf(yf);
});
});
if (Af) return;
yf.linhas = null; yf.hh = zf.hh; yf.w = zf.w; yf.h = zf.h;
}
Sd.push({ linhas: [yf.nome], hh: yf.hh, wB: yf.w, hB: yf.h, pref: yf.pref, poly: yf.poly, vivo: true, amb: yf.x.id, mascara: true, soNome: true, cc: yf.pref, box: [yf.pref[0] - yf.w / 2, yf.pref[1] - yf.h / 2, yf.pref[0] + yf.w / 2, yf.pref[1] + yf.h / 2] });
});
}
Nb("fiacao");
Ue(ad, tf);
}
function sf() {
var yf = Ab.largTexto(e, 2.8), zf = 3.5, Af = null, Bf = 1e18, Cf = Ac ? Math.atan2(Ac.nz, Ac.nx) : 0;
var Df = mc(Bc, Cf, -0.15 * Hb - 2, 2, -0.14 * Hb, 0.14 * Hb);
_d();
for (var Ef = 0; Ef < 3 && !Af; Ef++) for (var Ff = Ef === 1 ? 32 : 16, Gf = -Ff; Gf <= Ff; Gf += 0.7) for (var Hf = -Ff; Hf <= Ff; Hf += 0.7) {
var If = Hf * Hf + Gf * Gf; if (If >= Bf) continue;
var Jf = yc[0] + Hf, Kf = yc[1] + Gf, Lf = [Jf - yf / 2, Kf - zf / 2, Jf + yf / 2, Kf + zf / 2], Mf = true;
if (Lf[0] < Mb[0] || Lf[2] > Mb[2] || Lf[1] < Mb[1] || Lf[3] > Mb[3] || fe(Lf[0] - 0.4, Lf[1] - 0.4, Lf[2] + 0.4, Lf[3] + 0.4) || cf(Lf) || bf(Lf) || Od(Lf, 0.5)) continue;
if (uf(Lf, Df, 0.6) || Pe.some(function (Rf) { return fc([Jf, Kf], Rf); })) continue;
for (var Nf = 0; Nf < sc.length && Mf; Nf++) if (uf(Lf, sc[Nf].forma, 0.5)) Mf = false;
for (var Of = 0; Of < Sd.length && Mf; Of++) if (ne(Lf, Sd[Of].box, 1)) Mf = false;
for (var Pf = 0; Pf < $c.naLinha.length && Mf; Pf++) if (Ne([[Lf[0], Lf[1]], [Lf[2], Lf[1]], [Lf[2], Lf[3]], [Lf[0], Lf[3]]], $c.naLinha[Pf].q)) Mf = false;
if (Ef < 2) for (var Qf = 0; Qf < bd.length && Mf; Qf++) if (Wd(bd[Qf].a, bd[Qf].b, [Lf[0] - 0.5, Lf[1] - 0.5, Lf[2] + 0.5, Lf[3] + 0.5])) Mf = false;
if (Mf) { Bf = If; Af = [Jf, Kf]; }
}
if (Af) wb.texto(Af[0], Af[1] - zf / 2 + 2.8 * 0.95, e, 2.8, { al: "C", attr: U("ELE-TEXTO") }); else Ye(yc, [e], 2.8, [4, 8, 16]);
}
function tf() {
if (yc) { Pb(xb.quadro && xb.quadro.id); sf(); Pb(null); }
Nb("ambientes");
$c.blocos = Sd.map(function (yf) { return { amb: yf.amb, c: yf.cc.slice(), box: yf.box.slice(), mascara: !!yf.mascara, soNome: !!yf.soNome, nome: yf.nomeTodo || yf.linhas[0] }; }).concat(lf.map(function (yf) { return yf.feito; }).filter(Boolean));
Sd.forEach(function (yf) { if (yf.mascara) wb.fundo(yf.box[0] - 0.35, yf.box[1] - 0.35, yf.box[2] - yf.box[0] + 0.7, yf.box[3] - yf.box[1] + 0.7, "#ffffff"); yf.linhas.forEach(function (zf, Af) { var Bf = yf.hs ? yf.hs[Af] : yf.hh, Cf = yf.hs ? yf.cc[1] - yf.hB / 2 + (Af ? yf.hs[0] * 1.4 : 0) + Bf * 0.95 : yf.cc[1] - yf.hB / 2 + yf.hh * 0.95 + Af * yf.hh * 1.4; var Df = zb.blocoCurto && (yf.soNome || !Af); wb.texto(yf.cc[0], Cf, zf, Bf, { al: "C", cor: Df ? "#1f2328" : (yf.hs || yf.cinza ? "#5c5c5c" : undefined), peso: Df ? 0.2 : undefined, attr: U("ELE-TEXTO") }); }); });
xf();
}
function uf(yf, zf, Af) {
var Bf, Cf, Df = (zf.t === "c" ? zf.r : zf.hu + zf.hv) + Af;
if (zf.c[0] + Df < yf[0] || zf.c[0] - Df > yf[2] || zf.c[1] + Df < yf[1] || zf.c[1] - Df > yf[3]) return false;
for (Bf = 0; Bf <= 4; Bf++) for (Cf = 0; Cf <= 4; Cf++) if (oc([yf[0] + (yf[2] - yf[0]) * Bf / 4, yf[1] + (yf[3] - yf[1]) * Cf / 4], zf, Af)) return true;
if (zf.t === "c") return false;
var Ef = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]];
for (Bf = 0; Bf < Ef.length; Bf++) { var Ff = zf.c[0] + zf.u[0] * zf.hu * Ef[Bf][0] + zf.v[0] * zf.hv * Ef[Bf][1], Gf = zf.c[1] + zf.u[1] * zf.hu * Ef[Bf][0] + zf.v[1] * zf.hv * Ef[Bf][1]; if (Ff > yf[0] - Af && Ff < yf[2] + Af && Gf > yf[1] - Af && Gf < yf[3] + Af) return true; }
return false;
}
function vf(yf) { var zf = wb.tb || []; for (var Af = 0; Af < zf.length; Af++) { var Bf = zf[Af]; if (Bf[0] < yf[2] + 0.3 && Bf[2] > yf[0] - 0.3 && Bf[1] < yf[3] + 0.3 && Bf[3] > yf[1] - 0.3) return false; } return true; }
function wf(yf) {
Pb(yf.sm && yf.sm.p ? yf.sm.p.id : null);
var zf = yf.sm, Af = [yf.l1, yf.l2].filter(function (Ef) { return Ef !== "" && Ef != null; }), Bf = null;
function Cf(Ef) {
if (Bf && Bf.d2 <= 121) return;
var Ff = Math.max.apply(null, Af.map(function (Vf) { return Ab.largTexto(Vf, Ef); })), Gf = Af.length * Ef * 1.25, Hf = null, If = Bf ? Bf.d2 : 1e18;
for (var Jf = -16; Jf <= 16; Jf += 0.7) for (var Kf = -16; Kf <= 16; Kf += 0.7) {
var Lf = Kf * Kf + Jf * Jf; if (Lf >= If) continue;
var Mf = zf.cen[0] + Kf, Nf = zf.cen[1] + Jf, Of = [Mf - Ff / 2, Nf - Gf / 2, Mf + Ff / 2, Nf + Gf / 2], Pf = true;
if (Of[0] < Mb[0] || Of[2] > Mb[2] || Of[1] < Mb[1] || Of[3] > Mb[3]) continue;
if (zf.caixa) for (var Qf = 0; Qf < 4 && Pf; Qf++) { var Rf = Qf % 2 ? Of[2] : Of[0], Sf = Qf < 2 ? Of[1] : Of[3]; if ((Rf - zf.q[0]) * zf.nrm[0] + (Sf - zf.q[1]) * zf.nrm[1] < 0.3) Pf = false; }
for (var Tf = 0; Tf < sc.length && Pf; Tf++) if (uf(Of, sc[Tf].forma, 0.5)) Pf = false;
if (Pf && Od(Of, 0.5)) Pf = false;
if (Pf && zb.blocoCurto) for (var Uf = 0; Uf < Sd.length && Pf; Uf++) if (ne(Of, Sd[Uf].box, 1.5)) Pf = false;
if (Pf && zd && Ad(Of)) Pf = false;
if (Pf && ge(Of, 0.2, true)) { If = Lf; Hf = [Mf, Nf]; }
}
if (Hf) Bf = { d2: If, c: Hf, hh: Ef, w: Ff, h2: Gf };
}
var Df = zb.blocoCurto ? [yf.lum ? 2.0 : 2.4] : [2.8, 2.2];
if (zb.blocoCurto && yd.length) { zd = true; Df.forEach(Cf); zd = false; }
if (!Bf) Df.forEach(Cf);
if (!yf.lum) (zb.blocoCurto ? [2.4, 2.0] : [2.2, 2.0]).forEach(function (Ef) {
if (Bf && Bf.d2 <= 121) return;
var Ff = Math.max.apply(null, Af.map(function (Sf) { return Ab.largTexto(Sf, Ef); })), Gf = Af.length * Ef * 1.25, Hf = null, If = 1e18;
for (var Jf = -20; Jf <= 20; Jf += 0.7) for (var Kf = -20; Kf <= 20; Kf += 0.7) {
var Lf = Kf * Kf + Jf * Jf; if (Lf >= If) continue;
var Mf = zf.cen[0] + Kf, Nf = zf.cen[1] + Jf, Of = [Mf - Ff / 2, Nf - Gf / 2, Mf + Ff / 2, Nf + Gf / 2], Pf = true;
if (Of[0] < Mb[0] || Of[2] > Mb[2] || Of[1] < Mb[1] || Of[3] > Mb[3]) continue;
if (fe(Of[0] - 0.3, Of[1] - 0.3, Of[2] + 0.3, Of[3] + 0.3) || cf(Of) || bf(Of)) continue;
for (var Qf = 0; Qf < sc.length && Pf; Qf++) if (uf(Of, sc[Qf].forma, 0.5)) Pf = false;
if (Pf && Od(Of, 0.5)) Pf = false;
if (Pf) { var Rf = {}; bd.forEach(function (Sf) { if (!Rf[Sf.k] && Wd(Sf.a, Sf.b, Of)) Rf[Sf.k] = 1; }); Lf += 45 * Object.keys(Rf).length + (zf.caixa && (Mf - zf.q[0]) * zf.nrm[0] + (Nf - zf.q[1]) * zf.nrm[1] < 0.3 ? 200 : 0); if (Lf < If) { If = Lf; Hf = [Mf, Nf]; } }
}
if (Hf && (!Bf || If < Bf.d2 + 0)) { Bf = { d2: If, c: Hf, hh: Ef, w: Ff, h2: Gf }; wb.fundo(Hf[0] - Ff / 2 - 0.3, Hf[1] - Gf / 2 - 0.3, Ff + 0.6, Gf + 0.6, "#ffffff"); $c.rotMascara = ($c.rotMascara || 0) + 1; }
});
if (!Bf && yf.lum) { if (yf.dn) { $c.dnSemLugar = ($c.dnSemLugar || 0) + 1; } else if (yf.alt) $c.altSemLugar = ($c.altSemLugar || 0) + 1; else $c.lumSemLugar = ($c.lumSemLugar || 0) + 1; return; }
if (!Bf) { We++; return; }
Af.forEach(function (Ef, Ff) { wb.texto(Bf.c[0], Bf.c[1] - Bf.h2 / 2 + Bf.hh * 0.95 + Ff * Bf.hh * 1.25, Ef, Bf.hh, { al: "C", attr: U("ELE-TEXTO") }); });
$c.numeros.push({ s: Af.join(" "), x: Bf.c[0], y: Bf.c[1], tipo: "pt", ref: zf.cen, w: Bf.w });
if (yf.dn) ($c.dnSoltos = $c.dnSoltos || []).push(yf.k);
}
function xf() {
Nb("textos");
_d();
hf(xc, wf, function () {
Pb(null);
if (xd.teto) Zb.el = 1; if (xd.par) Zb.elw = 1; if (xd.piso) Zb.elp = 1;
if (ad.some(function (yf) { return yf.cs && yf.cs.some(function (zf) { return zf.tipos && zf.tipos.length; }); })) Zb.cond = 1;
jf({ nLig: bc, nTronco: cc, omitidos: We, nSimb: sc.length, legUso: Zb, diag: $c, uso: ac, lc: Wb });
});
}
hf(Gb, nf, rf);
return ff;
}
function cb(wb, xb, yb, zb, Ab, Bb) {
var Cb = Bb.circuitos, Db = 0, Eb = Z(Bb), Fb = {}, Gb = 9.6, Hb = 2.0;
Eb.linhas.forEach(function (ac) { Fb[ac.ci.id] = ac.ok ? ac.ci.fases : null; });
Cb.forEach(function (ac) { if (k(ac.dim.va)) Db += ac.dim.va; });
var Ib = Cb.length, Jb = yb + 0.24 * Ab, Kb = yb + 0.37 * Ab, Lb = yb + 0.275 * Ab, Mb = yb + 0.325 * Ab, Nb = yb + 0.52 * Ab, Ob = yb + 0.60 * Ab, Pb = yb + 0.725 * Ab, Qb = yb + Ab - Pb - 1;
var Rb = zb + 26, Sb = Rb + Ib * Gb + 4, Tb = 0.48 * Ab;
B(wb, yb, zb, Tb, Sb - zb + 4, "ELE-QD");
C(wb, yb + 0.12 * Ab * 0.0 + 12, zb + 7, "Painel  QD1" + (Bb.quadro && Bb.quadro.ambNome ? " (" + j(Bb.quadro.ambNome) + ")" : ""), 3.4);
C(wb, yb + 12, zb + 13.5, "Pot. Instalada", 3.2); C(wb, yb + 52, zb + 13.5, n(Db, 0) + " VA", 3.2);
C(wb, yb + 12, zb + 20, "Pot. Demanda", 3.2); C(wb, yb + 52, zb + 20, k(Bb.demanda.demanda_kVA) ? n(Bb.demanda.demanda_kVA * 1000, 0) + " VA" : "não verificado", 3.2, { cor: k(Bb.demanda.demanda_kVA) ? undefined : s.vermelho });
A(wb, Jb, Rb - 3, Jb, Sb, "ELE-BARRA");
var Ub = {}; i(Bb.drs).forEach(function (ac) { Ub[ac.id] = ac; });
var Vb = Cb.filter(function (ac) { return !ac.drId; });
i(Bb.drs).forEach(function (ac) { Cb.filter(function (bc) { return bc.drId === ac.id; }).forEach(function (bc) { Vb.push(bc); }); });
var Wb = Rb + Gb / 2, Xb = {}, Yb = {};
Vb.forEach(function (ac) {
var bc = ac.dim, cc = Fb[ac.id], dc = ac.drId ? Ub[ac.drId] : null;
wb.ponto(Jb, Wb, 1.0);
if (dc) {
if (!Xb[dc.id]) {
Xb[dc.id] = 1; Yb[dc.id] = [Wb];
A(wb, Jb, Wb, Lb - 4.5, Wb, "ELE-CIRC"); qa(wb, Lb, Wb + 0.5, 6); A(wb, Lb + 4.5, Wb, Mb, Wb, "ELE-CIRC"); wb.ponto(Mb, Wb, 1.0);
C(wb, Lb, Wb - 4.4, "In:" + (dc.In || "?") + "A-30mA", 1.8, { al: "C", cor: dc.In ? undefined : s.vermelho });
} else { Yb[dc.id].push(Wb); }
A(wb, Mb, Wb, Kb - 4.6, Wb, "ELE-CIRC");
} else A(wb, Jb, Wb, Kb - 4.6, Wb, "ELE-CIRC");
pa(wb, Kb, Wb, ac.polos || 1); A(wb, Kb + 4.6, Wb, Pb, Wb, "ELE-CIRC");
C(wb, Kb, Wb - 6.4, (ac.polos || "?") + "P/" + (bc.In || "?") + "A", 1.9, { al: "C", cor: bc.In ? undefined : s.vermelho });
na(wb, Nb - 1.6, Wb, 0, 1, "N", 2.0); na(wb, Nb, Wb, 0, 1, "F", 2.0); na(wb, Nb + 1.6, Wb, 0, 1, "F", 2.0); na(wb, Nb + 3.4, Wb, 0, 1, "PE", 2.0);
C(wb, Nb + 1.2, Wb - 3.6, ac.id.replace(/^C/, ""), 1.9, { al: "C" }); C(wb, Nb + 1.2, Wb + 3.6, "# " + o(bc.secao) + "mm²", 1.9, { al: "C", cor: k(bc.secao) ? undefined : s.vermelho });
C(wb, Ob, Wb - 1.0, "POT.: (" + n(bc.va, 0) + " VA)", 1.9, { cor: k(bc.va) ? undefined : s.vermelho });
C(wb, Ob + 1.6, Wb + 3.6, cc ? "FASE " + cc.split("").join("+") : "SEM FASE", 1.9, { cor: cc ? undefined : s.vermelho });
wb.fundo(Pb, Wb - 3.2, Qb, 6.4, "#fff"); B(wb, Pb, Wb - 3.2, Qb, 6.4, "ELE-SIMBOLO");
var ec = xb.quebrar(ac.id.replace(/^C/, "") + "-" + ac.nome, 1.9, Qb - 3);
if (ec.length > 2) ec = [ec[0], ec[1]];
ec.forEach(function (fc, gc) { C(wb, Pb + Qb / 2, Wb + (gc - (ec.length - 1) / 2) * 2.5, fc, 1.9, { al: "C", meio: true, cor: bc.ok ? undefined : s.vermelho }); });
Wb += Gb;
});
Object.keys(Yb).forEach(function (ac) { var bc = Yb[ac]; if (bc.length > 1) A(wb, Mb, bc[0], Mb, bc[bc.length - 1], "ELE-CIRC"); });
var Zb = Rb + Ib * Gb * 0.55, _b = yb + 0.12 * Ab;
A(wb, yb - 4, Zb, Jb, Zb, "ELE-CIRC"); pa(wb, yb + 0.055 * Ab, Zb, Bb.geral.polos || 1); wb.ponto(_b, Zb, 1.0);
C(wb, yb + 0.055 * Ab, Zb - 5.0, "In " + (Bb.geral.In ? Bb.geral.In : "?") + " A", 1.9, { al: "C", cor: Bb.geral.In ? undefined : s.vermelho });
if (Bb.dps && Bb.dps.exigido) {
A(wb, _b, Zb, _b, Zb + 14, "ELE-CIRC"); for (var $b = 0; $b < (Bb.fases.fases.length); $b++) na(wb, _b, Zb + 3 + $b * 2.0, 1, 0, "F", 2.2); na(wb, _b, Zb + 3 + Bb.fases.fases.length * 2.0, 1, 0, "N", 2.2);
sa(wb, _b, Zb + 14);
C(wb, _b - 6, Zb + 20, Bb.dps.uc_V + " V", 1.9, { al: "D" }); C(wb, _b - 6, Zb + 24, (Bb.dps.classe === "I" ? n(Bb.dps.iimp_kA, 1) : Bb.dps.in_kA) + " kA", 1.9, { al: "D" });
}
return Math.max(Sb, Zb + 36) + 6;
}
function db(wb) {
var xb = wb.D, yb = wb.geo, zb = yb.area, Ab = yb.coluna, Bb = d(), Cb = wb.A, Db = wb.op || {}, Eb = [], Fb = wb.pav, Gb = fa(Db);
var Hb = zb.x + 4, Ib = 164, Jb = Hb + Ib + 6, Kb = 170, Lb = Jb + Kb + 6, Mb = zb.x + zb.w - 3 - Lb, Nb = zb.y + 3;
var Ob = ia(xb, Bb, Hb, Nb, Ib, Cb, Gb, Eb);
var Pb = la(xb, Bb, Jb, $(xb, Bb, Jb, Nb, Kb, Cb, Eb) + 8, Kb, Gb, Eb);
var Qb = ea(xb, Bb, Lb, Nb, Mb, Cb, Eb) + 6, Rb = W(xb, Lb, va(xb, Bb, Lb, Qb, 92, Cb) + 3, "Quadro Distribuição", 4.4);
var Sb = xa(xb, Bb, Lb + 100, Qb, Math.min(Mb - 100, 130), Cb), Tb = wa(xb, Bb, Hb, Ob + 8, Ib, Cb);
var Ub = Math.max(Tb, Pb, Rb, Sb);
if (Ub - zb.y > zb.h * 0.56) return { ok: false, motivo: "as tabelas do topo passam de " + Math.round(Ub - zb.y) + " mm" };
var Vb = Hb + S.legW + 6, Wb = { x: Vb, y: Ub + 4, w: zb.x + zb.w - 3 - Vb, h: zb.y + zb.h - 2 - (Ub + 4) }, Xb = null;
if (!wb.semPlanta) {
var Yb = Wa(Cb, Fb, Wb.w - 16, Wb.h - 24);
if (!Yb || Yb > 100) return { ok: false, dividir: true, motivo: "a planta não cabe até 1:100 ao lado das tabelas (" + (Yb ? "1:" + Yb : "nem 1:250") + ")" };
if (Yb > 50 && !wb.aceitaReduzida) return { ok: false, dividir: true, motivo: "a planta só cabe a 1:" + Yb + " ao lado das tabelas: vai sozinha numa folha" };
wb.leg = { x: Hb, y: Ub + 4, w: S.legW, baixo: zb.y + zb.h - 3 }; wb.tituloPlanta = wb.tituloPlanta || "Planta Baixa";
Xb = Xa(wb, Fb, Wb);
if (!wb.leg.fim || wb.leg.yReal < Ub + 2) return { ok: false, motivo: "a legenda da planta não cabe" };
}
var Zb = cb(xb, Bb, Ab.x + 3, Ab.y + 3, Ab.w - 6, Cb), _b = Zb + 2;
var $b = F(Cb), ac = Ab.w - 8;
C(xb, Ab.x + 4, _b + 3, "DEMANDA E PADRÃO DE ENTRADA", 3.0, { peso: 0.2 }); _b += 5.5;
$b.esq.concat($b.dir).forEach(function (bc) { Bb.quebrar(bc, S.h, ac).forEach(function (cc) { C(xb, Ab.x + 4, _b + S.h, cc, S.h, { cor: /não verificado|PROVISÓRIO/.test(cc) ? s.vermelho : undefined }); _b += S.h * 1.4; }); _b += 0.8; });
if (_b > yb.carimbo.y - 40) return { ok: false, motivo: "o unifilar e o resumo não deixam lugar para as notas" };
return { ok: true, escala: Xb ? "1:" + Xb.esc : "SEM ESCALA", colY: _b + 2, pend: Eb, esc: Xb ? Xb.esc : null, diag: Xb ? Xb.diag : null };
}
function eb(wb, xb, yb, zb) {
var Ab = d(), Bb = xb.coluna, Cb = xb.carimbo, Db = Bb.x + 4, Eb = Bb.w - 7, Fb = zb != null ? zb : Bb.y + 5, Gb = Cb.y - 3, Hb = s.hPeq;
A(wb, Bb.x, Bb.y, Bb.x, Cb.y, "ELE-MOLDURA");
var Ib = false;
yb.forEach(function (Jb) {
if (Fb + 6 > Gb) { Ib = true; return; }
C(wb, Db, Fb + 3, Jb.titulo, 3, { peso: 0.26, cor: Jb.cor }); Fb += 5.5;
Jb.itens.forEach(function (Kb, Lb) {
var Mb = (Lb + 1) + "- ", Nb = Ab.largTexto(Mb, Hb);
Ab.quebrar(Kb, Hb, Eb - Nb).forEach(function (Ob, Pb) { if (Fb + Hb > Gb) { Ib = true; return; } if (!Pb) C(wb, Db, Fb + Hb, Mb, Hb, { cor: Jb.cor }); C(wb, Db + Nb, Fb + Hb, Ob, Hb, { cor: Jb.cor }); Fb += Hb * s.notaLinha; });
Fb += s.notaEntre;
});
Fb += s.blocoEntre;
});
return !Ib;
}
function fb(wb, xb) {
var yb = f();
var zb = [
"Divisão: iluminação separada de tomadas (" + yb.n5410("4.2.5.5") + "); aparelho acima de 10 A em circuito independente (9.5.3.1); tomadas de cozinha, copa e área de serviço em circuitos só delas (9.5.3.2).",
"Condutores de cobre, isolação PVC 70 °C, 450/750 V" + (Object.keys(wb.cabo1kv || {}).length ? " (nos trechos marcados com cabo 0,6/1 kV, o cabo é o 0,6/1 kV)" : "") + ". Capacidade pela Tabela 36 (2 condutores carregados — Tabela 46), fatores das Tabelas 40 e 42; coordenação IB ≤ In ≤ Iz (5.3.4.1); seção mínima pela Tabela 47; PE pela Tabela 58.",
"Queda de tensão: até 4 % no circuito terminal e 5 % do ponto de entrega (6.2.7), cobre a 70 °C (" + yb.RESISTENCIA.fonte + ").",
"DR 30 mA onde a 5.1.3.2.2 exige; DPS no quadro (5.4.2.1.1; Uc pela Tabela 49).",
"Cores (6.1.5.3): neutro azul-claro, PE verde; fase vermelho (A, B e C identificadas por anilha) e retorno preto: padrão RA (a 6.1.5.3.4 admite qualquer cor, nunca só amarelo).",
"Demanda e padrão de entrada: " + yb.CEMIG.fonte + ".",
"Eletrodutos: corrugado reforçado na laje, corrugado na parede e no forro; DN pelo número de condutores (" + yb.OCUPACAO.fonte + "); caixa de passagem a cada 15 m menos 3 m por curva (6.2.11.1.6 b)."];
var Ab = i(wb.pendencias).map(function (Cb) { return Cb.texto; }).concat(i(wb.avisos).filter(function (Cb) { return /PROVISÓRIO|ESTIMADO/.test(Cb); })).concat(i(xb));
var Bb = [{ titulo: "NOTAS", itens: zb }];
if (Ab.length) Bb.push({ titulo: "PENDÊNCIAS", itens: Ab, cor: s.vermelho });
return Bb;
}
function gb(wb, xb) {
xb = xb || {};
var yb = [], zb = c(), Ab = d();
if (!zb || !zb.carimboRA || !Ab) return { ok: false, folhas: [], avisos: ["Motores de prancha (prancha.js, acopranchas.js) não carregados."] };
if (!wb || !wb.ok || !i(wb.circuitos).length) return { ok: false, folhas: [], avisos: ["Sem circuitos calculados: rode \"Circuitos e quadro\" antes das pranchas."] };
var Bb = z(), Cb = zb.FORMATOS && zb.FORMATOS[xb.formato] ? xb.formato : "A1", Db = zb.geometria(Cb, "paisagem", "RA");
var Eb = j(xb.codigo).trim() || "ELE", Fb = (j(xb.revisao).trim() || "R00").toUpperCase(), Gb = j(xb.data).trim() || q();
var Hb = (wb.quadro && wb.quadro.id ? "QD1" : "QD1"), Ib = wb.quadro && wb.quadro.ambNome ? j(wb.quadro.ambNome).toUpperCase() : "";
var Jb = [];
function Kb($b, ac, bc) {
var cc = bc || new Ab.Desenho(Bb, []), dc = { D: cc, geo: Db, A: wb, qdNome: Hb, qdAmb: Ib }, ec = {}, fc = Jb.length;
try { ec = ac(dc) || {}; }
catch (gc) { yb.push("Folha " + p(fc + 1) + " (" + $b.titulo + "): " + (gc && gc.message ? gc.message : String(gc))); C(cc, Db.area.x + 10, Db.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", 4.2, { cor: s.vermelho }); }
Jb.push({ def: $b, D: cc, escala: (ec && ec.escala) || "SEM ESCALA", rotulo: p(fc + 1), res: ec });
return ec;
}
var Lb = !xb.semPlanta && wb.leitura ? L(wb) : [], Mb = null, Nb = "", Ob = null, Pb = false;
if (xb.folhaUnica !== false && Lb.length) {
Ob = { D: new Ab.Desenho(Bb, []), geo: Db, A: wb, qdNome: Hb, qdAmb: Ib, op: xb, pav: Lb[0], tituloPlanta: "Planta Baixa" };
try { Mb = db(Ob); } catch ($b) { Mb = { ok: false, motivo: $b && $b.message ? $b.message : String($b) }; }
if (Mb.ok && !eb(new Ab.Desenho(Bb, null), Db, fb(wb, Mb.pend), Mb.colY)) Mb = { ok: false, motivo: "as notas e pendências não cabem na coluna" };
if (!Mb.ok && Mb.dividir && xb.dividir !== false) {
var Qb = { D: new Ab.Desenho(Bb, []), geo: Db, A: wb, qdNome: Hb, qdAmb: Ib, op: xb, pav: Lb[0], semPlanta: true };
var Rb; try { Rb = db(Qb); } catch ($b) { Rb = { ok: false, motivo: $b && $b.message ? $b.message : String($b) }; }
if (Rb.ok && !eb(new Ab.Desenho(Bb, null), Db, fb(wb, Rb.pend), Rb.colY)) Rb = { ok: false, motivo: "as notas e pendências não cabem na coluna" };
if (Rb.ok) { Mb = Rb; Ob = Qb; Pb = true; }
}
if (!Mb.ok) { Nb = Mb.motivo; Mb = null; }
}
var Sb = false;
if (Mb) {
if (Pb) Lb.forEach(function ($b) { Tb($b); });
Kb({ id: "projeto-eletrico", titulo: Pb ? "QUADRO, DIAGRAMAS E TABELAS" : "PROJETO ELÉTRICO", tipo: "unica" }, function () { return Mb; }, Ob.D);
} else {
if (xb.folhaUnica !== false && Lb.length) yb.push("Folha única não coube (" + Nb + "): saiu no modo de várias folhas.");
Kb({ id: "quadro-cargas", titulo: "QUADRO DE CARGAS E DIAGRAMA UNIFILAR", tipo: "quadro" }, function ($b) {
var ac = G($b), bc = (ac.yFim || Db.area.y) + 12;
if (Db.area.y + Db.area.h - bc >= H(wb)) { I($b, bc); Sb = true; }
return ac;
});
if (!Sb) { Jb[0].def.titulo = "QUADRO DE CARGAS"; Kb({ id: "unifilar", titulo: "DIAGRAMA UNIFILAR", tipo: "unifilar" }, function ($b) { return I($b); }); }
}
function Tb($b) {
Kb({ id: "planta-" + $b.k, titulo: "PLANTA DE PONTOS E ELETRODUTOS - " + j($b.nome).toUpperCase(), tipo: "planta" }, function (ac) {
var bc = ac.geo.area, cc = bc.x + 4 + S.legW + 6;
ac.op = xb; ac.tituloPlanta = "Planta Baixa - " + j($b.nome); ac.leg = { x: bc.x + 4, y: bc.y + 4, w: S.legW, baixo: bc.y + bc.h - 3 };
return Xa(ac, $b, { x: cc, y: bc.y + 2, w: bc.x + bc.w - 3 - cc, h: bc.h - 4 });
});
}
Lb.forEach(function ($b, ac) {
if (Pb || (Mb && ac === 0)) return;
Kb({ id: "planta-" + $b.k, titulo: "PLANTA DE PONTOS E ELETRODUTOS - " + j($b.nome).toUpperCase(), tipo: "planta" }, function (bc) {
if (!Mb) return M(bc, $b);
var cc = bc.geo.area, dc = cc.x + 4 + S.legW + 6;
bc.op = xb; bc.tituloPlanta = "Planta Baixa - " + j($b.nome); bc.leg = { x: cc.x + 4, y: cc.y + 4, w: S.legW, baixo: cc.y + cc.h - 3 };
return Xa(bc, $b, { x: dc, y: cc.y + 2, w: cc.x + cc.w - 3 - dc, h: cc.h - 4 });
});
});
var Ub = xb.empresa, Vb = Ub && typeof Ub === "object" ? Ub : null, Wb = Fb.replace(/^R/i, "") || "00";
var Xb = zb.normalizar({ id: "elepranchas", nome: "Projeto elétrico", formato: Cb, orientacao: "paisagem", origem: "ele",
carimbo: { modelo: "RA", empresa: Vb ? "" : j(Ub), responsavel: j(xb.responsavel), registro: j(xb.registro), titulo: j(xb.tituloProfissional),
obra: j(xb.obra), proprietario: j(xb.proprietario), contratante: j(xb.contratante), local: j(xb.local),
codigo: Eb, data: Gb, revisoes: [[Wb, j(xb.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", Gb]] },
folhas: Jb.map(function ($b, ac) { return { id: $b.def.id, n: ac + 1, conteudo: $b.def.titulo, escala: $b.escala, numero: Eb + " " + Fb }; }) });
var Yb = { folhas: [], sobreposicoes: 0 }, Zb = Jb.length;
var _b = Jb.map(function ($b, ac) {
var bc = $b.D, cc = Xb.folhas[ac], dc = Db.papel.w, ec = Db.papel.h, fc = Db.moldura, gc = new Ab.Desenho(Bb, null);
B(gc, fc.x, fc.y, fc.w, fc.h, "ELE-MOLDURA");
if (!eb(gc, Db, fb(wb, $b.res && $b.res.pend), $b.res && $b.res.colY) && ac === 0) yb.push("Notas e pendências não couberam inteiras na coluna: veja o memorial.");
Ab.carimbo(gc, Xb, cc, Db, Vb, xb.logo || null, $b.rotulo + "/" + p(Zb));
var hc = Eb + "-" + $b.rotulo;
var ic = '<svg xmlns="http://www.w3.org/2000/svg" width="' + l(dc) + 'mm" height="' + l(ec) + 'mm" viewBox="0 0 ' + l(dc) + " " + l(ec) + '" font-family="' + r + '" data-folha="' + m($b.def.id) + '" data-numero="' + m(hc) + '">' +
"<title>" + m(hc + " - " + $b.def.titulo + " - " + Fb) + "</title>" + '<rect x="0" y="0" width="' + l(dc) + '" height="' + l(ec) + '" fill="#fff"/>' +
'<g data-corpo="1">' + bc.svg() + '</g><g data-folha-moldura="1">' + gc.svg() + "</g></svg>";
var jc = bc.caixas || [], kc = Ab.sobreposicoes(jc);
Yb.folhas.push({ numero: hc, textos: jc.length, sobreposicoes: kc.length, pares: kc.slice(0, s.parEx) });
Yb.sobreposicoes += kc.length;
if (kc.length) yb.push("Folha " + hc + ": " + kc.length + " par(es) de textos sobrepostos (ex.: " + kc.slice(0, s.parAviso).map(function (lc) { return lc[0] + " x " + lc[1]; }).join("; ") + ").");
return { diagPlanta: $b.res && $b.res.diag, id: $b.def.id, rotulo: $b.rotulo, numero: hc, titulo: $b.def.titulo, formato: Cb, escala: $b.escala, svg: ic, caixasTexto: jc };
});
_b.forEach(function ($b) { if (/NaN|undefined/.test($b.svg)) yb.push("Folha " + $b.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: _b, avisos: yb, verificacao: Yb };
}
function hb(wb) { var xb = {}, yb = /([\w:-]+)="([^"]*)"/g, zb; while ((zb = yb.exec(wb))) xb[zb[1]] = zb[2]; return xb; }
function ib(wb) { return j(wb).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
function jb(wb) { var xb = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(j(wb)); return xb ? [parseInt(xb[1], 16), parseInt(xb[2], 16), parseInt(xb[3], 16)] : null; }
function kb(wb) {
var xb = jb(wb); if (!xb) return 7; var yb = xb[0], zb = xb[1], Ab = xb[2];
if (yb === zb && zb === Ab) return yb < 40 ? 7 : (yb > 215 ? 7 : 8);
if (Math.max(yb, zb, Ab) - Math.min(yb, zb, Ab) < 14) return Math.max(yb, zb, Ab) < 120 ? 7 : 8;
var Bb = Math.max(yb, zb, Ab), Cb = [[255, 0, 0, 1], [255, 255, 0, 2], [0, 255, 0, 3], [0, 255, 255, 4], [0, 0, 255, 5], [255, 0, 255, 6]], Db = 7, Eb = 1e9;
Cb.forEach(function (Fb) { var Gb = Math.pow(yb / Bb * 255 - Fb[0], 2) + Math.pow(zb / Bb * 255 - Fb[1], 2) + Math.pow(Ab / Bb * 255 - Fb[2], 2); if (Gb < Eb) { Eb = Gb; Db = Fb[3]; } });
return Db;
}
function lb(wb) { var xb = 0; for (var yb = 0; yb < wb.length; yb++) { var zb = wb[(yb + 1) % wb.length]; xb += wb[yb][0] * zb[1] - zb[0] * wb[yb][1]; } return xb / 2; }
function mb(wb, xb, yb) {
var zb = false; for (var Ab = 0, Bb = wb.length - 1; Ab < wb.length; Bb = Ab++) if ((wb[Ab][1] > yb) !== (wb[Bb][1] > yb) && xb < (wb[Bb][0] - wb[Ab][0]) * (yb - wb[Ab][1]) / (wb[Bb][1] - wb[Ab][1]) + wb[Ab][0]) zb = !zb;
return zb;
}
function nb(wb, xb) {
wb = wb.slice();
function yb(zb) { var Ab = 0; for (var Bb = 1; Bb < zb.length; Bb++) if (zb[Bb][0] > zb[Ab][0]) Ab = Bb; return Ab; }
xb.map(function (zb) { return { F: zb, k: yb(zb) }; }).sort(function (zb, Ab) { return Ab.F[Ab.k][0] - zb.F[zb.k][0]; }).forEach(function (zb) {
var Ab = zb.F[zb.k], Bb = Infinity, Cb = -1;
for (var Db = 0; Db < wb.length; Db++) {
var Eb = wb[Db], Fb = wb[(Db + 1) % wb.length], Gb;
if ((Eb[1] < Ab[1] && Fb[1] < Ab[1]) || (Eb[1] > Ab[1] && Fb[1] > Ab[1])) continue;
if (Eb[1] === Fb[1]) { var Hb = Math.min(Eb[0], Fb[0]), Ib = Math.max(Eb[0], Fb[0]); Gb = Hb >= Ab[0] ? Hb : (Ib >= Ab[0] ? Ab[0] : -Infinity); }
else Gb = Eb[0] + (Ab[1] - Eb[1]) * (Fb[0] - Eb[0]) / (Fb[1] - Eb[1]);
if (Gb >= Ab[0] - 1e-6 && Gb < Bb) { Bb = Gb; Cb = Db; }
}
if (Cb < 0) return;
var Jb = [Bb, Ab[1]]; wb = wb.slice(0, Cb + 1).concat([Jb], zb.F.slice(zb.k), zb.F.slice(0, zb.k), [Ab, Jb], wb.slice(Cb + 1));
});
return wb;
}
function ob(wb) {
wb = wb.filter(function (yb) { return yb.length > 2; }); if (wb.length < 2) return wb;
var xb = wb.map(function (yb) { var zb = [Infinity, Infinity, -Infinity, -Infinity]; yb.forEach(function (Ab) { zb[0] = Math.min(zb[0], Ab[0]); zb[1] = Math.min(zb[1], Ab[1]); zb[2] = Math.max(zb[2], Ab[0]); zb[3] = Math.max(zb[3], Ab[1]); }); return { P: yb, b: zb, a: Math.abs(lb(yb)), furos: [] }; })
.sort(function (yb, zb) { return zb.a - yb.a; });
xb.forEach(function (yb, zb) {
var Ab = (yb.P[0][0] + yb.P[1][0]) / 2, Bb = (yb.P[0][1] + yb.P[1][1]) / 2, Cb = null, Db = 0;
for (var Eb = 0; Eb < zb; Eb++) { var Fb = xb[Eb]; if (Ab >= Fb.b[0] && Ab <= Fb.b[2] && Bb >= Fb.b[1] && Bb <= Fb.b[3] && mb(Fb.P, Ab, Bb)) { Db++; Cb = Fb; } }
yb.furo = Db % 2 === 1; if (yb.furo && Cb) Cb.furos.push(yb.P);
});
return xb.filter(function (yb) { return !yb.furo; }).map(function (yb) { return yb.furos.length ? nb(yb.P, yb.furos) : yb.P; });
}
function pb(wb) {
var xb = [], yb = null, zb = true;
(j(wb).match(/[A-DF-Za-df-z][^A-DF-Za-df-z]*/g) || []).forEach(function (Ab) {
var Bb = Ab.charAt(0), Cb = (Ab.slice(1).match(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []).map(Number), Db;
if (Bb === "M") { yb = []; xb.push(yb); for (Db = 0; Db + 1 < Cb.length; Db += 2) yb.push([Cb[Db], Cb[Db + 1]]); return; }
if (!yb || !yb.length) { zb = false; return; }
var Eb = yb[yb.length - 1];
if (Bb === "L") for (Db = 0; Db + 1 < Cb.length; Db += 2) yb.push([Cb[Db], Cb[Db + 1]]);
else if (Bb === "H") Cb.forEach(function (Mb) { yb.push([Mb, Eb[1]]); });
else if (Bb === "V") Cb.forEach(function (Mb) { yb.push([Eb[0], Mb]); });
else if (Bb === "C") for (Db = 0; Db + 5 < Cb.length; Db += 6) {
Eb = yb[yb.length - 1];
for (var Fb = 1; Fb <= 6; Fb++) { var Gb = Fb / 6, Hb = 1 - Gb, Ib = Hb * Hb * Hb, Jb = 3 * Hb * Hb * Gb, Kb = 3 * Hb * Gb * Gb, Lb = Gb * Gb * Gb; yb.push([Ib * Eb[0] + Jb * Cb[Db] + Kb * Cb[Db + 2] + Lb * Cb[Db + 4], Ib * Eb[1] + Jb * Cb[Db + 1] + Kb * Cb[Db + 3] + Lb * Cb[Db + 5]]); }
}
else if (Bb === "Z" || Bb === "z") yb.fechado = true;
else zb = false;
});
return zb && xb.length ? xb : null;
}
function qb(wb) {
var xb = {}; [S.fillA, S.fillB, S.fillC, S.fillF].forEach(function (Fb) { xb[Fb.toLowerCase()] = 1; });
var yb = h(); if (!yb || !wb || !wb.ok || !wb.folhas.length) return null;
var zb = yb.novoDoc({ unidade: "mm" }), Ab = z(), Bb = d(), Cb = 0; zb.escala = 1;
function Db(Fb, Gb, Hb) {
var Ib = Gb ? (/MOLDURA/.test(Fb || "") ? "FOLHA-MOLDURA" : "FOLHA-CARIMBO") : (/^ELE-/.test(Fb || "") ? Fb : "ELE-SIMBOLO"), Jb = Ab.camadas[Ib] || {};
zb.especificar(Ib, Jb.mm || +Hb["stroke-width"] || 0.18, (Hb["stroke-dasharray"] || Jb.dash) ? "TRACEJADO" : null, Ib === "ELE-PEND" ? 1 : (Ib === "ELE-PE" ? 3 : (!Gb && Jb.cor ? kb(Jb.cor) : 7)));
return zb.camada(Ib);
}
function Eb(Fb, Gb, Hb) { var Ib = jb(Gb); if (Fb && !Hb && Ib && Math.max(Ib[0], Ib[1], Ib[2]) >= 60 && !(Ib[0] === Ib[1] && Ib[1] === Ib[2])) Fb.cor = Gb; return Fb; }
wb.folhas.forEach(function (Fb) {
var Gb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(Fb.svg) || [], Hb = +Gb[1] || 0, Ib = +Gb[2] || 0, Jb = Fb.svg.indexOf('<g data-folha-moldura="1">');
var Kb = [], Lb = 0, Mb = 0;
function Nb(uc, vc) { return [Cb + (+uc) + Lb, Ib - (+vc) - Mb]; }
function Ob(uc) { return j(uc).trim().split(/\s+/).map(function (vc) { var wc = vc.split(","); return Nb(wc[0], wc[1]); }); }
function Pb(uc, vc, wc) {
var xc = j(uc.fill).toLowerCase(), yc = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(xc); if (yc) xc = "#" + yc[1] + yc[1] + yc[2] + yc[2] + yc[3] + yc[3];
var zc = jb(xc); if (!zc || +uc["fill-opacity"] === 0) return;
var Ac = zb.camada(wc ? "FOLHA-PREENCH" : (zc[0] + zc[1] + zc[2] > 750 ? "ELE-FUNDO" : "ELE-PREENCH"), 0.05, null, 7);
ob(vc).forEach(function (Bc) { zb.hachura(Ac, [Bc], null, true, { cor: xc }); });
}
var Qb = /<(line|polygon|polyline|rect|circle|text|path|g|\/g)\b([^>]*?)(\/?)>([^<]*)/g, Rb;
while ((Rb = Qb.exec(Fb.svg))) {
var Sb = Rb[1], Tb = hb(Rb[2]), Ub = Tb.stroke && Tb.stroke !== "none" ? Tb.stroke : null, Vb = Jb >= 0 && Rb.index >= Jb, Wb = Tb["data-cam"], Xb = Sb !== "text" && Tb.fill && Tb.fill !== "none" && !Tb["data-qr"];
if (Sb === "g") { if (Rb[3] !== "/") { var Yb = /^\s*translate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?/.exec(Tb.transform || ""), Zb = Yb ? [+Yb[1], +Yb[2] || 0] : [0, 0]; Kb.push(Zb); Lb += Zb[0]; Mb += Zb[1]; } continue; }
if (Sb === "/g") { var _b = Kb.pop(); if (_b) { Lb -= _b[0]; Mb -= _b[1]; } continue; }
if (Sb === "path") {
var $b = pb(Tb.d); if (!$b) continue;
var ac = $b.map(function (uc) { return uc.map(function (vc) { return Nb(vc[0], vc[1]); }); });
if (Xb) Pb(Tb, ac, Vb);
if (Ub) $b.forEach(function (uc, vc) { if (uc.length > 1) Eb(zb.poli(Db(Wb, Vb, Tb), ac[vc], !!uc.fechado), Ub, Vb); });
continue;
}
if (Xb && Sb === "polygon") Pb(Tb, [Ob(Tb.points)], Vb);
else if (Xb && Sb === "circle") { var bc = []; for (var cc = 0; cc < 24; cc++) bc.push(Nb(+Tb.cx + Tb.r * Math.cos(cc * Math.PI / 12), +Tb.cy + Tb.r * Math.sin(cc * Math.PI / 12))); Pb(Tb, [bc], Vb); }
else if (Xb && Sb === "rect" && !(+Tb.width >= Hb && +Tb.height >= Ib) && !xb[j(Tb.fill).toLowerCase()]) Pb(Tb, [[Nb(+Tb.x, +Tb.y), Nb(+Tb.x + +Tb.width, +Tb.y), Nb(+Tb.x + +Tb.width, +Tb.y + +Tb.height), Nb(+Tb.x, +Tb.y + +Tb.height)]], Vb);
if (Sb === "line" && Ub) { var dc = Nb(Tb.x1, Tb.y1), ec = Nb(Tb.x2, Tb.y2); Eb(zb.linha(Db(Wb, Vb, Tb), dc[0], dc[1], ec[0], ec[1]), Ub, Vb); }
else if ((Sb === "polygon" || Sb === "polyline") && Ub) Eb(zb.poli(Db(Wb, Vb, Tb), j(Tb.points).trim().split(/\s+/).map(function (uc) { var vc = uc.split(","); return Nb(vc[0], vc[1]); }), Sb === "polygon"), Ub, Vb);
else if (Sb === "rect" && (Ub || xb[String(Tb.fill || "").toLowerCase()])) {
var fc = +Tb.x, gc = +Tb.y, hc = +Tb.width, ic = +Tb.height, jc = [Nb(fc, gc), Nb(fc + hc, gc), Nb(fc + hc, gc + ic), Nb(fc, gc + ic)];
var kc = String(Tb.fill || "").toLowerCase(); if (xb[kc]) zb.hachura(zb.camada("ELE-FASE-COR", 0.13, null, 8), [jc], null, true, { cor: kc });
if (Ub) zb.poli(Db(Wb, Vb, Tb), jc, true);
}
else if (Sb === "polygon" && Tb["data-qr"]) zb.hachura(zb.camada("ELE-QR", 0.13, null, 7), [j(Tb.points).trim().split(/\s+/).map(function (uc) { var vc = uc.split(","); return Nb(vc[0], vc[1]); })], null, true);
else if (Sb === "circle" && Ub) { var lc = Nb(Tb.cx, Tb.cy); Eb(zb.circulo(Db(Wb, Vb, Tb), lc[0], lc[1], +Tb.r), Ub, Vb); }
else if (Sb === "text" && Rb[3] !== "/") {
var mc = ib(Rb[4]); if (!mc.trim()) continue;
var nc = Nb(Tb.x, Tb.y), oc = Tb["text-anchor"], pc = +Tb["font-size"], qc = Tb.fill && Tb.fill !== "none" ? jb(Tb.fill) : null, rc = !!qc && qc[0] - qc[1] > 60;
var sc = zb.camada(Vb ? (rc ? "FOLHA-TEXTO-PEND" : "FOLHA-TEXTO") : (rc ? "ELE-TEXTO-PEND" : "ELE-TEXTO"), 0.18, null, rc ? 1 : 7);
if (oc === "end") nc = [nc[0] - Bb.largTexto(mc, pc), nc[1]];
var tc = /rotate\((-?[\d.]+)/.exec(Tb.transform || ""); zb.texto(sc, nc[0], nc[1], pc * s.letraDxf, mc, tc ? -Number(tc[1]) : 0, oc === "middle");
}
}
Cb += Hb + 40;
});
return yb.escrever(zb);
}
function rb(wb, xb) {
if (!wb || !wb.ok) return null;
if (xb === "svg") return wb.folhas.map(function (zb) { return { nome: zb.numero + " " + zb.titulo + ".svg", svg: zb.svg }; });
if (xb === "pdf") { var yb = g(); return yb ? yb.pdf(wb.folhas.map(function (zb) { return zb.svg; }), { titulo: "Projeto elétrico" }) : null; }
if (xb === "dxf") return qb(wb);
return null;
}
function sb(wb, xb) {
var yb = b("EleMemorial", "./elememorial.js");
if (yb && yb.gerar && wb && wb.ok) { var zb = yb.gerar(wb, xb); if (zb && zb.ok) return zb; }
return tb(wb, xb);
}
function tb(wb, xb) {
xb = xb || {};
var yb = f(), zb = [];
if (!wb || !wb.ok) return { titulo: "Memorial descritivo e de cálculo — instalações elétricas", secoes: [], html: "", texto: "" };
var Ab = wb.demanda, Bb = Ab.entrada, Cb = wb.criterios;
zb.push({ titulo: "1. Normas e ressalva", itens: [
"ABNT NBR 5410 — Instalações elétricas de baixa tensão. " + yb.NORMA.ressalva,
yb.CEMIG.fonte + " — tipo de fornecimento, padrão de entrada e cálculo da demanda (PDF público da CEMIG).",
"SINAPI MG 06/2026 (não desonerado) — orçamento. Fabricantes: " + yb.FONTES.SIL + "; " + yb.FONTES.PLASTUBOS + "; " + yb.FONTES.LAPP + ".",
"NR-10 (projeto sob responsabilidade de profissional legalmente habilitado; circuitos identificados; desligamento com impedimento de reenergização)."] });
zb.push({ titulo: "2. Fornecimento e demanda", itens: [
"Tensão " + Cb.tensaoFN.valor + "/" + Cb.tensaoFF.valor + " V (rede secundária da CEMIG). Esquema de aterramento adotado: TN-S a partir do quadro (critério RA — conferir com o padrão da CEMIG).",
"Potência instalada: " + n(Ab.cargaInstalada_kW, 2) + " kW, dos quais iluminação e tomadas " + n(Ab.luzTomadas_kW, 2) + " kW (carga mínima de iluminação da NBR 5410 9.5.2.1.2 e das tomadas 9.5.2.2.2, ou a dos aparelhos — a maior).",
"Demanda provável (ND-5.1 " + yb.CEMIG.demanda.item + ", " + yb.CEMIG.demanda.formula + "): a = " + n(Ab.a, 2) + " kVA (fator " + n(Ab.fdLuzTomadas, 2) + " da " + yb.CEMIG.tabela10.item + ", kVA = kW/0,92); b1 (chuveiros) = " + n(Ab.b1, 2) + "; b3 (fornos e fogões, " + yb.CEMIG.tabela12.item + ") = " + n(Ab.b3, 2) + "; b4 (lavar/secar) = " + n(Ab.b4, 2) + "; b5 (demais) = " + n(Ab.b5, 2) + "; c (ar-condicionado) = " + n(Ab.c, 2) + "; d (motores) = " + n(Ab.d, 2) + " — fatores da " + yb.CEMIG.tabela13.item + ". D = " + n(Ab.demanda_kVA, 2) + " kVA.",
Ab.tipo ? "Fornecimento tipo " + Ab.tipo + ": " + Ab.motivoTipo + "." : "Fornecimento: " + Ab.motivoTipo + ".",
Bb ? "Padrão de entrada (" + Bb.tabela + ", valores mínimos): faixa " + Bb.faixa + ", disjuntor termomagnético IEC " + Bb.disjuntor_A + " A curva C ou D pós-medidor, " + Bb.fios + " fios, cobre " + Bb.condutor_mm2 + " mm² (cabo), eletroduto PVC " + Bb.eletrodutoPVC_mm + " mm ou aço " + Bb.eletrodutoAco_mm + " mm, " + Bb.hastes + " haste(s), aterramento cobre nu " + Bb.aterramento_mm2 + " mm², condutor de proteção " + Bb.pe_mm2 + " mm². Poste, caixa de medição e afastamentos: capítulo 7 e desenhos 66-67 da ND-5.1 (não transcritos — conferir)." : "Padrão de entrada: não verificado."] });
zb.push({ titulo: "3. Quadro de distribuição", itens: [
(wb.quadro && wb.quadro.regra ? "Posição: " + wb.quadro.regra + "." : "Posição: a do modelo.") + " Local de fácil acesso, identificado (" + yb.n5410("6.5.4.8 e 6.5.4.9") + ").",
"Disjuntor geral " + (wb.geral.In ? wb.geral.In + " A, " + wb.geral.polos + " polos" : "não verificado") + "; " + wb.geral.regra + ".",
"Alimentador: " + (wb.alimentador.secao ? o(wb.alimentador.secao) + " mm² (fases e neutro) + PE " + o(wb.alimentador.pe) + " mm², " + n(wb.alimentador.comprimento, 1) + " m" + (wb.alimentador.provisorio ? " (PROVISÓRIO: o padrão de entrada não está no modelo — " + Cb.alimentadorComprimento.fonte + ")" : "") + ", queda " + n(wb.alimentador.dv, 2) + " % (Tabela 36 B1, " + wb.alimentador.nCarr + " condutores carregados)." : "não verificado."),
"Espaços: " + wb.modulos + " módulos (disjuntores, DR, DPS, geral e reserva de " + wb.reserva + " pela " + yb.T59.item + ")" + (wb.quadroModelo ? " — quadro de " + wb.quadroModelo.espacos + " espaços (SINAPI " + wb.quadroModelo.codigo + ")." : "."),
wb.dps.exigido ? "DPS: " + wb.dps.regra + "." : "DPS: não adotado (" + Cb.dpsAQ2.fonte + ").",
"DR 30 mA por grupo de até " + Cb.drCircuitosMax.valor + " circuitos, ligados ao barramento depois do disjuntor geral: o DR não se protege contra sobrecarga, então a corrente nominal dele cobre a soma dos disjuntores a jusante, limitada à do geral (" + yb.n5410("6.3.6.2.2 a)") + "; critério RA conservador). Não há DR em série: a seletividade entre DR (6.3.6.3) não se aplica — havendo DR geral a montante, ele precisa de IΔn de pelo menos 3 × 30 mA e de não atuar antes do de 30 mA — o tipo S é a forma usual (6.3.6.3.2 e a NOTA).",
"Temperatura de referência dos condutores " + Cb.tempAmbiente.valor + " °C (Tabela 40): no entreforro sob telhado sem ventilação a temperatura pode passar disso — confira e, se passar, ajuste em Critérios dos circuitos (o fator da Tabela 40 cai a 0,87 a 40 °C)."] });
var Db = wb.circuitos.map(function (Ib) {
var Jb = Ib.dim;
return Ib.id + " — " + Ib.nome + ": " + n(Jb.va, 0) + " VA em " + Ib.tensao + " V (" + (Ib.fases || "fase não verificada") + "), IB = " + n(Jb.ib, 2) + " A; método " + Jb.metodo.ref + " (Tabela 33 nº " + Jb.metodo.metodo + ", " + Jb.metodo.apl + "), " + Jb.nAgrup + " circuito(s) no eletroduto mais cheio (FA " + n(Jb.fa, 2) + ", Tabela 42" + (Jb.desprezado ? "; desprezado no agrupamento dos outros pela 6.2.5.5.2" : "") + "), FT " + n(Jb.ft, 2) + " (Tabela 40, " + Cb.tempAmbiente.valor + " °C); " +
"seção " + o(Jb.secao) + " mm² (mínimo " + o(Jb.secMin) + " — Tabela 47), Iz corrigida " + n(Jb.izc, 1) + " A; disjuntor " + Jb.In + " A " + Ib.polos + "P (IB ≤ In ≤ Iz — 5.3.4.1); queda " + n(Jb.dv, 2) + " % em " + n(Jb.L, 1) + " m" + (Jb.estimado ? " (comprimento ESTIMADO)" : "") + " (limite " + n(Jb.limiteQueda, 2) + " % — 6.2.7); PE " + o(Jb.pe) + " mm² (Tabela 58)" +
(Ib.drId ? "; DR " + Ib.drId + " 30 mA (5.1.3.2.2 " + Ib.dr.map(function (Kb) { return Kb + ")"; }).join(", ") + ")" : "") + (Jb.ok ? "." : ". NÃO ATENDE: " + Jb.motivos.join("; ") + ".");
});
zb.push({ titulo: "4. Circuitos (divisão: " + yb.n5410("4.2.5.5, 9.5.3.1 e 9.5.3.2") + "; o motor não usa a exceção da 9.5.3.3)", itens: Db });
zb.push({ titulo: "5. Eletrodutos e caixas", itens: [
"Eletroduto de PVC corrugado: reforçado embutido na laje (a SINAPI 06/2026 só orça esse em laje), comum na parede e no forro (" + yb.T33.parede.desc + " = método B1; forro = " + yb.T33.forro.desc + ").",
"Do quadro sai um ramal por grupo de no máximo " + Cb.circuitosPorEletroduto.valor + " circuito(s) (" + Cb.circuitosPorEletroduto.fonte + "); o aparelho de mais de " + Cb.pesadoIb.valor + " A vai em eletroduto só dele.",
"DN pelo número de condutores da mesma seção (" + yb.OCUPACAO.fonte + ") — taxa de ocupação da " + yb.n5410("6.2.11.1.6 a)") + ": 53 % (1 condutor), 31 % (2), 40 % (3 ou mais). Seções diferentes no mesmo eletroduto contadas como a maior (critério RA).",
"Caixa de passagem a cada trecho contínuo de 15 m menos 3 m por curva de 90°, no máximo 3 curvas entre caixas (6.2.11.1.6 b e 6.2.11.1.7); emendas só dentro de caixa (6.2.11.1.11)."] });
zb.push({ titulo: "6. Condutores, cores e identificação", itens: [
"Cobre flexível, isolação PVC 70 °C, 450/750 V, não propagante de chama (SINAPI 91924–91934)." + (Object.keys(wb.cabo1kv || {}).length ? " Nos trechos de eletroduto marcados, cabo 0,6/1 kV." : ""),
"Padrão RA de cores: fase vermelho (A, B e C identificadas por anilha), neutro azul-claro (6.1.5.3.1), terra verde (6.1.5.3.2 admite verde ou verde-amarelo), retorno preto (a 6.1.5.3.4 admite qualquer cor, nunca só amarelo).",
"Tomadas de 220 V marcadas com a tensão no espelho (" + yb.n5410("6.5.3.2") + "). Quadro com a advertência da 6.5.4.10 e os circuitos identificados (6.5.4.9; NR-10 10.4.3.1)."] });
var Eb = i(wb.pendencias).map(function (Ib) { return Ib.texto; }).concat(i(wb.avisos));
if (Eb.length) zb.push({ titulo: "7. Pendências e avisos", itens: Eb });
var Fb = "Memorial descritivo e de cálculo — instalações elétricas" + (xb.obra ? " — " + xb.obra : "");
var Gb = "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + m(Fb) + "</title><style>body{font:13px/1.5 system-ui,sans-serif;max-width:900px;margin:24px auto;padding:0 16px;color:#16202a}h1{font-size:18px}h2{font-size:15px;margin-top:18px}li{margin:3px 0}.r{background:#fff3cd;padding:8px;border-radius:6px}</style></head><body>" +
"<h1>" + m(Fb) + "</h1><p class=\"r\">" + m(yb.NORMA.ressalva) + "</p>" + zb.map(function (Ib) { return "<h2>" + m(Ib.titulo) + "</h2><ul>" + Ib.itens.map(function (Jb) { return "<li>" + m(Jb) + "</li>"; }).join("") + "</ul>"; }).join("") + "</body></html>";
var Hb = Fb + "\n\n" + zb.map(function (Ib) { return Ib.titulo + "\n" + Ib.itens.map(function (Jb) { return "- " + Jb; }).join("\n"); }).join("\n\n");
return { titulo: Fb, secoes: zb, html: Gb, texto: Hb };
}
var ub = { folhas: ka, luminarias: ja, pecas: ia, eletrodutos: la, resumo: $, cabos: ea, quadro: va, entrada: wa,
tituloSub: W, resumoTextos: F, qtoDe: fa, FUNC: T, KU: S, vermelho: s.vermelho };
var vb = {
_interno: { marcaCond: na }, _secaoMaisUsada: $a, VERSAO: 2, PENAS: t, iluminacaoResumo: Da, vaInteiro: Ca, rotuloLum: Ba, _blocos: ub, _letrasComando: Aa, _plantaRef: ab, _itensLegendaUsados: Ta, _itensLegendaCompleta: Sa, _caixaPlanta: Ya, _caixaLayout: Za, _legendaPlanta: Ua, colunasCabos: aa, K2: s, gerar: gb, exportar: rb, memorial: sb, estilo: z, paraDxf: qb,
CORES_FASE: { A: S.fillA, B: S.fillB, C: S.fillC }, CORES_FASE_ARGB: { A: "FF" + S.fillA.slice(1).toUpperCase(), B: "FF" + S.fillB.slice(1).toUpperCase(), C: "FF" + S.fillC.slice(1).toUpperCase() } };
a.ElePranchas = vb;
if (typeof module !== "undefined" && module.exports) module.exports = vb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
