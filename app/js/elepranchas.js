/*RA:8a9b8a935aac90ee232c4d8244bec18c:fb79e4fede9408fae7278411f1978862*/
(function (a) {
"use strict";
function b(rb, sb) { if (a[rb]) return a[rb]; if (typeof require === "function") { try { return require(sb); } catch (tb) {} } return null; }
function c() { return b("Prancha", "./prancha.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
var e = "QGBT";
function f() { return b("EleTabelas", "./eletabelas.js"); }
function g() { return b("SvgPdf", "./svgpdf.js"); }
function h() { return b("BimDxf", "./bimdxf.js"); }
function i(rb) { return Array.isArray(rb) ? rb : []; }
function j(rb) { return rb == null ? "" : String(rb); }
function k(rb) { return typeof rb === "number" && isFinite(rb); }
function l(rb) { return k(rb) ? String(Math.round(rb * 1000) / 1000) : "NaN"; }
function m(rb) { return j(rb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(rb, sb) { if (!k(rb)) return "-"; var tb = Math.pow(10, sb == null ? 2 : sb); return (Math.round(rb * tb) / tb).toFixed(sb == null ? 2 : sb).replace(".", ","); }
function o(rb) { return k(rb) ? String(rb).replace(".", ",") : "-"; }
function p(rb) { return ("0" + rb).slice(-2); }
function q() { var rb = new Date(); return p(rb.getDate()) + "/" + p(rb.getMonth() + 1) + "/" + rb.getFullYear(); }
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
function u(rb) { for (var sb = 0; sb < t.length; sb++) if (t[sb].id === rb) return t[sb]; return null; }
var v = u("tom").cor, w = u("int").cor, x = u("luz").cor, y = u("qd").cor;
function z() {
var rb = d(), sb = rb.estilo();
function tb(ub, vb, wb, xb) { sb.camadas[ub] = { mm: vb, dash: xb || null, cor: wb || "#000" }; }
tb("ELE-BARRA", 0.7); tb("ELE-CIRC", 0.35); tb("ELE-SIMBOLO", 0.25); tb("ELE-TEXTO", 0.18); tb("ELE-TABELA", 0.25); tb("ELE-TITULO", 0.35);
tb("ELE-MOLDURA", 0.5); tb("ELE-QD", 0.35, "#000", "6 2"); tb("ELE-ARQ", 0.25, "#6a6a6a"); tb("ELE-ARQ-PAR", 0.5, "#4d4d4d"); tb("ELE-ELETRODUTO", 0.34); tb("ELE-ELETRODUTO-PISO", 0.25, "#000", "3 1.5"); tb("ELE-PONTO", 0.25); tb("ELE-PE", 0.25, "#1B7F3B", "4 1.5"); tb("ELE-PEND", 0.25, s.vermelho, "3 1.5");
tb("ELE-PONTO", 0.25, "#0000ff"); tb("ELE-PONTO2", 0.25); tb("ELE-AREXT", 0.25, "#00b8c8", "3 1.5"); tb("ELE-QUADRO", 0.5); tb("ELE-COND-F", 0.25, "#c62828"); tb("ELE-COND-N", 0.25, "#1e5fc4"); tb("ELE-COND-T", 0.25, "#1f8a3b"); tb("ELE-COND-R", 0.3);
tb("ELE-TABELA-RESUMO", 0.25); tb("ELE-TABELA-CABOS", 0.13, "#b8bec6"); tb("ELE-TABELA-PECAS", 0.13, "#b8bec6"); tb("ELE-TABELA-ELETRODUTOS", 0.13, "#b8bec6"); tb("ELE-TAB-FIO", 0.13, "#b8bec6"); tb("ELE-TAB-FORTE", 0.35, "#1f2328"); tb("ELE-LEGENDA", 0.25); tb("ELE-ENTRADA", 0.35); tb("ELE-COND", 0.25);
t.forEach(function (ub) { ub.cam.forEach(function (vb) { tb(vb, ub.mm, ub.cor, ub.dash || null); }); });
["ELE-COND-F", "ELE-COND-N", "ELE-COND-T", "ELE-COND-R"].forEach(function (ub) { sb.camadas[ub].mm = u("fio").mm; });
sb.camadas["MET-TABELA"] = sb.camadas["ELE-TABELA"]; sb.camadas["MET-TITULO"] = sb.camadas["ELE-TITULO"]; sb.camadas["MET-FINA"] = sb.camadas["ELE-TEXTO"];
return sb;
}
function A(rb, sb, tb, ub, vb, wb) { rb.linha(sb, tb, ub, vb, wb, ' data-cam="' + wb + '"'); }
function B(rb, sb, tb, ub, vb, wb) { rb.ret(sb, tb, ub, vb, wb, ' data-cam="' + wb + '"'); }
function C(rb, sb, tb, ub, vb, wb) { wb = wb || {}; wb.attr = (wb.attr || "") + ' data-cam="' + (wb.cor ? "ELE-PEND" : "ELE-TEXTO") + '"'; return rb.texto(sb, tb, ub, vb, wb); }
var D = [["CIRC.", 0.045], ["DESCRIÇÃO", 0.17], ["TENSÃO / FASES", 0.06], ["PONTOS", 0.04], ["POTÊNCIA (VA)", 0.055], ["IB (A)", 0.045], ["MÉTODO (TAB. 33)", 0.06],
["CIRC. NO ELETRODUTO / FA", 0.07], ["FT", 0.03], ["SEÇÃO F / PE (mm²)", 0.065], ["IZ CORRIGIDA (A)", 0.055], ["DISJUNTOR (A / POLOS)", 0.065], ["DR 30 mA", 0.045], ["L (m)", 0.04], ["QUEDA (%)", 0.045], ["SITUAÇÃO", 0.11]];
function E(rb, sb, tb, ub, vb, wb, xb, yb) {
var zb = wb.map(function (Db) { return Db[1] * vb; }), Ab = [tb]; zb.forEach(function (Db) { Ab.push(Ab[Ab.length - 1] + Db); });
var Bb = s.tb;
function Cb(Db, Eb, Fb) {
var Gb = Db.map(function (Ib, Jb) { return sb.quebrar(j(Ib), yb, zb[Jb] - 2 * Bb.padX); }), Hb = Math.max.apply(null, Gb.map(function (Ib) { return Ib.length; }).concat([1])) * yb * Bb.linhaH + 2 * Bb.padY;
Db.forEach(function (Ib, Jb) {
B(rb, Ab[Jb], ub, zb[Jb], Hb, "ELE-TABELA");
Gb[Jb].forEach(function (Kb, Lb) { C(rb, Ab[Jb] + Bb.padX, ub + Bb.padY + yb * s.base + Lb * yb * Bb.linhaH, Kb, yb, { peso: Eb ? 0.16 : undefined, cor: Fb && Fb[Jb] ? s.vermelho : undefined }); });
});
ub += Hb;
}
Cb(wb.map(function (Db) { return Db[0]; }), true);
xb.forEach(function (Db) { Cb(Db.cel, Db.forte, Db.pend); });
return ub;
}
function F(rb) {
var sb = f(), tb = rb.demanda, ub = tb.entrada;
var vb = [
"CARGA INSTALADA (ND-5.1): " + n(tb.cargaInstalada_kW, 2) + " kW (iluminação e tomadas " + n(tb.luzTomadas_kW, 2) + " kW)",
"DEMANDA (CEMIG ND-5.1 8.2.3): a = " + (k(tb.luzTomadas_kW) && k(tb.fdLuzTomadas) && rb.criterios && rb.criterios.fpNaoAquecimento && k(rb.criterios.fpNaoAquecimento.valor) ? n(tb.luzTomadas_kW, 2) + " kW × " + n(tb.fdLuzTomadas, 2) + " (FD, Tabela 10) ÷ " + n(rb.criterios.fpNaoAquecimento.valor, 2) + " (kW para kVA) = " + n(tb.a, 2) : n(tb.a, 2) + " (FD " + n(tb.fdLuzTomadas, 2) + ", Tabela 10)") + " · b1 = " + n(tb.b1, 2) + " · b3 = " + n(tb.b3, 2) + " · b4 = " + n(tb.b4, 2) + " · b5 = " + n(tb.b5, 2) + " · c = " + n(tb.c, 2) + " · d = " + n(tb.d, 2) + "  →  D = " + n(tb.demanda_kVA, 2) + " kVA",
tb.tipo ? "FORNECIMENTO: tipo " + tb.tipo + " (" + tb.motivoTipo + ")" : "FORNECIMENTO: não verificado — " + tb.motivoTipo,
ub ? "PADRÃO DE ENTRADA (" + ub.tabela + "): faixa " + ub.faixa + " · disjuntor IEC " + ub.disjuntor_A + " A · cobre " + ub.condutor_mm2 + " mm² · eletroduto PVC " + ub.eletrodutoPVC_mm + " mm · " + ub.hastes + " haste(s) · aterramento Cu nu " + ub.aterramento_mm2 + " mm² · PE " + ub.pe_mm2 + " mm² (mínimos)" : "PADRÃO DE ENTRADA: não verificado"
];
var wb = [
"DISJUNTOR GERAL: " + (rb.geral.In ? rb.geral.In + " A, " + rb.geral.polos + "P" : "não verificado") + " (IB de demanda " + n(rb.geral.ib, 1) + " A na fase mais carregada)",
"ALIMENTADOR: " + (rb.alimentador.secao ? (rb.fases.fases.length + " fase(s) + N " + o(rb.alimentador.secao) + " mm² + PE " + o(rb.alimentador.pe) + " mm², " + n(rb.alimentador.comprimento, 1) + " m" + (rb.alimentador.provisorio ? " (PROVISÓRIO)" : "") + ", queda " + n(rb.alimentador.dv, 2) + " %") : "não verificado"),
"DR 30 mA: " + (rb.drs.length ? rb.drs.map(function (xb) { return xb.id + " " + (xb.In || "?") + " A " + xb.polos + "P (" + xb.circuitos.join(", ") + ")"; }).join(" · ") : "nenhum circuito exige"),
"DPS: " + (rb.dps.exigido ? rb.dps.quantidade + " × classe " + rb.dps.classe + ", Uc " + rb.dps.uc_V + " V, " + (rb.dps.classe === "I" ? "Iimp " + n(rb.dps.iimp_kA, 1) : "In " + rb.dps.in_kA) + " kA (fases + neutro)" : "não exigido pelo critério adotado"),
"QUADRO: " + (rb.quadroModelo ? rb.quadroModelo.espacos + " espaços (" + (rb.quadroModelo.material === "aco" ? "chapa de aço, barramento " + rb.quadroModelo.corrente : "PVC") + ", de embutir) para " + rb.modulos + " módulos com a reserva de " + rb.reserva + " (" + sb.T59.item + ")" :
rb.quadro && rb.quadro.existente && isFinite(rb.quadro.espacos) && rb.quadro.espacos >= rb.modulos ? "quadro do modelo com " + rb.quadro.espacos + " espaços (comporta " + rb.modulos + " módulos com a reserva de " + rb.reserva + ")" :
isFinite(rb.modulos) && rb.modulos > 0 ? rb.modulos + " módulos com a reserva de " + rb.reserva + " — nenhum quadro da SINAPI comporta " + rb.modulos + " espaços: dividir em dois quadros" : "não verificado")
];
return { esq: vb, dir: wb };
}
function G(rb) {
var sb = rb.D, tb = rb.geo.area, ub = d(), vb = f(), wb = rb.A, xb = s.hPeq, yb = tb.y + 2;
yb += ub.tituloVista(sb, tb.x + 4, yb, "QUADRO DE CARGAS - " + rb.qdNome, "TABELA - SEM ESCALA") + 2;
var zb = [], Ab = { va: 0 }, Bb = {};
wb.circuitos.forEach(function (Lb) {
var Mb = Lb.dim, Nb = Mb.ok && !Lb.semRota.length, Ob = [];
if (!Mb.ok) Ob.push("NÃO ATENDE: " + Mb.motivos.join("; "));
if (Lb.semRota.length) Ob.push("não verificado: falta eletroduto (" + Lb.semRota.length + " ponto(s), L estimado)");
if (i(Lb.pontos).some(function (Pb) { return wb.existe[Pb] && wb.existe[Pb].potPendente; })) Ob.push("não verificado: falta a potência da placa");
if (i(Lb.pontos).some(function (Pb) { return wb.existe[Pb] && wb.existe[Pb].potEstimada; })) Ob.push("potência estimada: informar a capacidade");
zb.push({ cel: [Lb.id, Lb.nome, (Lb.tensao || "") + " V " + (Lb.fases || "?"), Lb.pontos.filter(function (Pb) { return wb.existe[Pb] && wb.existe[Pb].kind !== "interruptor"; }).length, n(Mb.va, 0), n(Mb.ib, 2),
Mb.metodo.ref + " (nº " + Mb.metodo.metodo + ", " + Mb.metodo.apl + ")", Mb.nAgrup + " / " + n(Mb.fa, 2) + (Mb.desprezado ? " (6.2.5.5.2)" : ""), n(Mb.ft, 2), o(Mb.secao) + " / " + o(Mb.pe), n(Mb.izc, 1),
(Mb.In || "-") + " / " + Lb.polos + "P", Lb.drId || "-", n(Mb.L, 1) + (Mb.estimado ? " (est.)" : ""), n(Mb.dv, 2), Ob.length ? Ob.join("; ") : "atende"],
pend: [0, 0, !Lb.fases, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, Mb.estimado, !Mb.ok, Ob.length > 0] });
Ab.va += Mb.va;
if (Lb.fases) Lb.fases.split("").forEach(function (Pb) { Bb[Pb] = (Bb[Pb] || 0) + Mb.va / Lb.fases.length; });
});
zb.push({ cel: ["", "TOTAL INSTALADO", "", "", n(Ab.va, 0), "", "", "", "", "", "", "", "", "", "", Object.keys(Bb).sort().map(function (Lb) { return "fase " + Lb + ": " + n(Bb[Lb], 0) + " VA"; }).join("; ")], forte: true });
yb = E(sb, ub, tb.x + 4, yb, tb.w - 8, D, zb, xb) + 6;
var Cb = wb.demanda, Db = tb.x + 4, Eb = (tb.w - 8) / 2 - 3, Fb = F(wb), Gb = Fb.esq, Hb = Fb.dir, Ib = Cb.entrada;
var Jb = yb, Kb = yb;
Gb.forEach(function (Lb, Mb) { ub.quebrar(Lb, s.h, Eb).forEach(function (Nb) { C(sb, Db, Jb + s.h, Nb, s.h, { cor: (Mb === 2 && !Cb.tipo) || (Mb === 3 && !Ib) ? s.vermelho : undefined }); Jb += s.h * s.notaLinha; }); Jb += s.notaEntre; });
Hb.forEach(function (Lb) { ub.quebrar(Lb, s.h, Eb).forEach(function (Mb) { C(sb, Db + Eb + 6, Kb + s.h, Mb, s.h, { cor: /não verificado|PROVISÓRIO/.test(Mb) ? s.vermelho : undefined }); Kb += s.h * s.notaLinha; }); Kb += s.notaEntre; });
return { escala: "SEM ESCALA", yFim: Math.max(Jb, Kb) };
}
function H(rb) { return (rb.circuitos.length + rb.drs.length) * s.uni.linha + rb.drs.length * 2 + 52; }
function I(rb, sb) {
var tb = rb.D, ub = rb.geo.area, vb = d(), wb = rb.A, xb = s.uni, yb = s.h, zb = sb != null ? sb : ub.y + 2;
zb += vb.tituloVista(tb, ub.x + 4, zb, "DIAGRAMA UNIFILAR - " + rb.qdNome, "SEM ESCALA") + 6;
var Ab = ub.x + xb.xEnt, Bb = wb.demanda.entrada;
B(tb, Ab, zb, xb.wCx, xb.hCx, "ELE-SIMBOLO");
C(tb, Ab + 2, zb + 4.5, "MEDIÇÃO CEMIG", yb, { peso: 0.16 });
C(tb, Ab + 2, zb + 9, wb.demanda.tipo ? "TIPO " + wb.demanda.tipo + (Bb ? " - " + Bb.faixa + " - " + Bb.disjuntor_A + " A" : "") : "não verificado", yb, { cor: wb.demanda.tipo ? undefined : s.vermelho });
var Cb = zb + xb.hCx / 2, Db = Ab + xb.wCx + 52;
A(tb, Ab + xb.wCx, Cb, Db, Cb, "ELE-CIRC");
var Eb = wb.alimentador, Fb = Eb.secao ? wb.fases.fases.length + "#" + o(Eb.secao) + " + N" + o(Eb.secao) + " + PE" + o(Eb.pe) + " mm²" : "alimentador não verificado";
C(tb, Ab + xb.wCx + 3, Cb - 1.6, Fb, yb, { cor: Eb.secao ? undefined : s.vermelho });
C(tb, Ab + xb.wCx + 3, Cb + 4.2, n(Eb.comprimento, 1) + " m" + (Eb.provisorio ? " (PROVISÓRIO)" : ""), yb, { cor: Eb.provisorio ? s.vermelho : undefined });
var Gb = wb.circuitos, Hb = zb - 4, Ib = ub.w - (Db - ub.x) - 8, Jb = (Gb.length + wb.drs.length) * xb.linha + wb.drs.length * 2 + 30;
B(tb, Db, Hb, Ib, Jb, "ELE-QD");
C(tb, Db + 2, Hb + 4.5, rb.qdNome + " - " + (wb.quadroModelo ? wb.quadroModelo.espacos + " ESPAÇOS" : "QUADRO") + (rb.qdAmb ? " - " + rb.qdAmb : ""), yb, { peso: 0.16 });
var Kb = Db + 6;
B(tb, Kb, Cb - 3, 18, 6, "ELE-SIMBOLO"); C(tb, Kb + 9, Cb + 0.8, (wb.geral.In || "?") + "A " + wb.geral.polos + "P", yb, { al: "C" });
A(tb, Db, Cb, Kb, Cb, "ELE-CIRC");
var Lb = Db + 60;
A(tb, Kb + 18, Cb, Lb, Cb, "ELE-CIRC");
if (wb.dps.exigido) {
var Mb = Kb + 26; A(tb, Mb, Cb, Mb, Cb + 8, "ELE-CIRC"); B(tb, Mb - 6, Cb + 8, 12, 6, "ELE-SIMBOLO"); C(tb, Mb, Cb + 11.8, "DPS", yb, { al: "C" });
A(tb, Mb, Cb + 14, Mb, Cb + 18, "ELE-PE"); A(tb, Mb - 3, Cb + 18, Mb + 3, Cb + 18, "ELE-PE");
C(tb, Mb - 7, Cb + 12.4, wb.dps.quantidade + "x CL." + wb.dps.classe + " 175V " + (wb.dps.classe === "I" ? n(wb.dps.iimp_kA, 1) : wb.dps.in_kA) + "kA", yb, { al: "D" });
}
var Nb = zb + 6, Ob = Nb + (Gb.length + wb.drs.length) * xb.linha + 6;
A(tb, Lb, Math.min(Nb, Cb), Lb, Ob, "ELE-BARRA");
C(tb, Lb + 2, Ob + 4, "BARRAMENTO " + wb.fases.fases.join("-") + " + N + PE", yb);
var Pb = Nb + xb.linha, Qb = Lb + 6, Rb = Qb + xb.wDr + 12, Sb = Rb + xb.wDisj + 4;
function Tb(Ub, Vb) {
var Wb = Ub.dim;
A(tb, Vb, Pb, Rb, Pb, "ELE-CIRC");
B(tb, Rb, Pb - 3, xb.wDisj, 6, "ELE-SIMBOLO"); C(tb, Rb + xb.wDisj / 2, Pb + 0.8, (Wb.In || "?") + "A " + Ub.polos + "P", yb, { al: "C" });
A(tb, Rb + xb.wDisj, Pb, Sb - 2, Pb, "ELE-CIRC");
var Xb = Ub.id + "  " + Ub.nome + "  -  " + n(Wb.va, 0) + " VA  -  " + (Ub.tensao || "") + " V " + (Ub.fases || "?") + "  -  " + o(Wb.secao) + " mm² + PE " + o(Wb.pe) + " mm²" + (Wb.ok ? "" : "  -  NÃO ATENDE");
var Yb = ub.x + ub.w - 6 - Sb, Zb = vb.quebrar(Xb, yb, Yb);
C(tb, Sb, Pb + 0.8, Zb[0], yb, { cor: Wb.ok ? undefined : s.vermelho });
Pb += xb.linha * Math.max(1, Zb.length > 1 ? 1.5 : 1);
if (Zb.length > 1) C(tb, Sb, Pb - xb.linha * 0.5 + 0.8, Zb.slice(1).join(" "), yb, { cor: Wb.ok ? undefined : s.vermelho });
}
Gb.filter(function (Ub) { return !Ub.drId; }).forEach(function (Ub) { Tb(Ub, Lb); });
wb.drs.forEach(function (Ub) {
var Vb = Pb;
A(tb, Lb, Vb, Qb, Vb, "ELE-CIRC");
B(tb, Qb, Vb - 3.5, xb.wDr, 7, "ELE-SIMBOLO"); C(tb, Qb + xb.wDr / 2, Vb + 0.8, Ub.id + " " + (Ub.In || "?") + "A 30mA", yb, { al: "C", cor: Ub.In ? undefined : s.vermelho });
var Wb = Qb + xb.wDr + 4, Xb = [];
Gb.filter(function (Yb) { return Yb.drId === Ub.id; }).forEach(function (Yb) { Xb.push(Pb); Tb(Yb, Wb); });
A(tb, Qb + xb.wDr, Vb, Wb, Vb, "ELE-CIRC");
if (Xb.length > 1) A(tb, Wb, Xb[0], Wb, Xb[Xb.length - 1], "ELE-CIRC");
Pb += 2;
});
C(tb, Sb, Pb + 2.5, "RESERVA: " + wb.reserva + " espaço(s) (" + f().T59.item + ")", yb);
return { escala: "SEM ESCALA" };
}
var J = { escalas: [50, 75, 100, 125, 150, 200, 250], escalasU: [50, 75, 100, 125, 150, 200, 250], hPonto: 2.0, rLuz: 2.0, tri: 1.8, legW: 92, folgaTit: 14, rotMin: 14 };
function K(rb, sb, tb, ub, vb, wb) {
if (rb && rb.pavTrecho && rb.pavTrecho[sb] != null) return rb.pavTrecho[sb] === ub;
var xb = (Number(tb.p1.y) + Number(tb.p2.y)) / 2; return !(xb < vb - 0.6 || (wb != null && xb >= wb - 0.4));
}
function L(rb) {
var sb = b("EleCircuitos", "./elecircuitos.js"); if (sb && sb.pavimentosComEletrica) return sb.pavimentosComEletrica(rb);
var tb = rb.leitura || {}, ub = {}, vb = i(tb.pavimentos);
var wb = {}; i(rb.circuitos).forEach(function (xb) { i(xb.pontos).forEach(function (yb) { wb[yb] = 1; }); });
i(rb.pontos).forEach(function (xb) { if (wb[xb.id]) ub[xb.pav || 0] = 1; });
return Object.keys(ub).map(Number).sort().map(function (xb) { return { k: xb, nome: (vb[xb] && vb[xb].nome) || ("Pavimento " + (xb + 1)) }; });
}
function M(rb, sb) {
var tb = rb.D, ub = rb.geo.area, vb = d(), wb = rb.A, xb = wb.leitura || {}, yb = J.hPonto;
var zb = Object.keys(xb.porParede || {}).map(function (gc) { return xb.porParede[gc]; }).filter(function (gc) { return (gc.pav || 0) === sb.k && i(gc.pts).length >= 3; });
var Ab = i(xb.ambientes).filter(function (gc) { return (gc.pav || 0) === sb.k; });
var Bb = [];
zb.forEach(function (gc) { i(gc.pts).forEach(function (hc) { Bb.push(hc); }); });
Ab.forEach(function (gc) { i(gc.pts).forEach(function (hc) { Bb.push(hc); }); });
if (!Bb.length) return { escala: "SEM ESCALA" };
var Cb = Math.min.apply(null, Bb.map(function (gc) { return gc[0]; })), Db = Math.max.apply(null, Bb.map(function (gc) { return gc[0]; }));
var Eb = Math.min.apply(null, Bb.map(function (gc) { return gc[1]; })), Fb = Math.max.apply(null, Bb.map(function (gc) { return gc[1]; }));
var Gb = ub.w - J.legW - 16, Hb = ub.h - J.folgaTit - 10, Ib = J.escalas[J.escalas.length - 1];
for (var Jb = 0; Jb < J.escalas.length; Jb++) { var Kb = 1000 / J.escalas[Jb]; if ((Db - Cb) * Kb <= Gb && (Fb - Eb) * Kb <= Hb) { Ib = J.escalas[Jb]; break; } }
var Lb = 1000 / Ib, Mb = ub.y + 2;
Mb += vb.tituloVista(tb, ub.x + 4, Mb, "PLANTA DE PONTOS E ELETRODUTOS - " + j(sb.nome).toUpperCase(), "ESCALA 1:" + Ib) + 4;
var Nb = ub.x + 8 + (Gb - (Db - Cb) * Lb) / 2, Ob = Mb + 2;
function Pb(gc, hc) { return [Nb + (gc - Cb) * Lb, Ob + (hc - Eb) * Lb]; }
var Qb = function (gc) { return ' data-cam="' + gc + '"'; };
var Rb = [ub.x + 4, Mb, ub.x + 8 + Gb + 4, ub.y + ub.h - 4];
zb.forEach(function (gc) { tb.poli(gc.pts.map(function (hc) { return Pb(hc[0], hc[1]); }), "ELE-ARQ", true, Qb("ELE-ARQ")); });
i(xb.vaos).forEach(function (gc) {
if ((gc.pav || 0) !== sb.k) return;
var hc = (xb.porParede || {})[gc.parede]; if (!hc) return;
var ic = Number(hc.rotY) || 0, jc = [Math.cos(ic), -Math.sin(ic)], kc = [Math.sin(ic), Math.cos(ic)], lc = [hc.cx + jc[0] * gc.t, hc.cz + jc[1] * gc.t], mc = gc.largura / 2, nc = (hc.espessura || 0.15) / 2 + 0.005;
var oc = [[lc[0] - jc[0] * mc - kc[0] * nc, lc[1] - jc[1] * mc - kc[1] * nc], [lc[0] + jc[0] * mc - kc[0] * nc, lc[1] + jc[1] * mc - kc[1] * nc], [lc[0] + jc[0] * mc + kc[0] * nc, lc[1] + jc[1] * mc + kc[1] * nc], [lc[0] - jc[0] * mc + kc[0] * nc, lc[1] - jc[1] * mc + kc[1] * nc]].map(function (pc) { return Pb(pc[0], pc[1]); });
tb.s.push('<polygon points="' + oc.map(function (pc) { return l(pc[0]) + "," + l(pc[1]); }).join(" ") + '" fill="#fff" stroke="none"/>');
A(tb, oc[0][0], oc[0][1], oc[3][0], oc[3][1], "ELE-ARQ"); A(tb, oc[1][0], oc[1][1], oc[2][0], oc[2][1], "ELE-ARQ");
if (gc.tipo === "janela") A(tb, (oc[0][0] + oc[3][0]) / 2, (oc[0][1] + oc[3][1]) / 2, (oc[1][0] + oc[2][0]) / 2, (oc[1][1] + oc[2][1]) / 2, "ELE-ARQ");
});
var Sb = wb.grafo || {}, Tb = Sb.trechos || {}, Ub = (i(xb.pavimentos)[sb.k] || {}).cota || 0, Vb = (i(xb.pavimentos)[sb.k + 1] || {}).cota;
var Wb = [], Xb = 0;
Object.keys(Tb).forEach(function (gc) {
var hc = Tb[gc]; if (!hc || !hc.p1 || !hc.p2) return;
if (!K(wb, gc, hc, sb.k, Ub, Vb)) return;
var ic = Pb(hc.p1.x, hc.p1.z), jc = Pb(hc.p2.x, hc.p2.z), kc = Math.sqrt(Math.pow(jc[0] - ic[0], 2) + Math.pow(jc[1] - ic[1], 2)); Xb++;
if (kc < 0.4) { tb.circ(ic[0], ic[1], 0.7, "ELE-ELETRODUTO", Qb("ELE-ELETRODUTO")); return; }
A(tb, ic[0], ic[1], jc[0], jc[1], hc.aplicacao === "piso" ? "ELE-ELETRODUTO-PISO" : "ELE-ELETRODUTO");
if (kc >= J.rotMin) Wb.push({ m: [(ic[0] + jc[0]) / 2, (ic[1] + jc[1]) / 2], s: "Ø" + (hc.dn || "?") + (i(wb.porTrecho && wb.porTrecho[gc]).length ? " " + wb.porTrecho[gc].join(",") : ""), L: kc });
});
var Yb = {}; i(wb.circuitos).forEach(function (gc) { i(gc.pontos).forEach(function (hc) { Yb[hc] = gc.id; }); });
var Zb = [];
i(wb.pontos).forEach(function (gc) {
if ((gc.pav || 0) !== sb.k || !gc.caixaP) return;
var hc = Pb(gc.caixaP[0], gc.caixaP[2]), ic = Yb[gc.id] || "?", jc;
if (gc.kind === "luz") { tb.circ(hc[0], hc[1], J.rLuz, "ELE-PONTO-LUZ", Qb("ELE-PONTO-LUZ")); A(tb, hc[0] - J.rLuz * 0.7, hc[1] - J.rLuz * 0.7, hc[0] + J.rLuz * 0.7, hc[1] + J.rLuz * 0.7, "ELE-PONTO-LUZ"); A(tb, hc[0] - J.rLuz * 0.7, hc[1] + J.rLuz * 0.7, hc[0] + J.rLuz * 0.7, hc[1] - J.rLuz * 0.7, "ELE-PONTO-LUZ"); jc = ic; }
else if (gc.kind === "interruptor") { tb.ponto(hc[0], hc[1], 0.6, w); var kc = j(gc.tipoId), lc = Number(kc.replace(/\D/g, "")) || 1; jc = (/^p/.test(kc) ? "S3w" : (/^i/.test(kc) ? "S4w" : (/^m/.test(kc) ? "S misto" : "S"))) + (lc > 1 ? " x" + lc : ""); }
else if (gc.kind === "tue" && gc.direta) { B(tb, hc[0] - 1.2, hc[1] - 1.2, 2.4, 2.4, "ELE-PONTO-TOM"); jc = "LD " + ic; }
else if (gc.kind === "tue") { tb.poli([[hc[0], hc[1] - J.tri], [hc[0] + J.tri, hc[1] + J.tri * 0.8], [hc[0] - J.tri, hc[1] + J.tri * 0.8]], "ELE-PONTO-TOM", true, Qb("ELE-PONTO-TOM")); jc = "TUE " + ic; }
else { tb.cheio([[hc[0], hc[1] - J.tri], [hc[0] + J.tri, hc[1] + J.tri * 0.8], [hc[0] - J.tri, hc[1] + J.tri * 0.8]], v, Qb("ELE-PONTO-TOM")); jc = ic; }
Zb.push({ q: hc, s: jc });
});
i(Sb.nos).forEach(function (gc) { if (gc.tipo === "caixa" && /^elecp-/.test(j(gc.ref))) { var hc = Pb(gc.p[0], gc.p[2]); B(tb, hc[0] - 1, hc[1] - 1, 2, 2, "ELE-PONTO"); } });
if (wb.quadro && wb.quadro.p && (wb.quadro.y == null || Math.abs(wb.quadro.y - Ub) < 1.5)) {
var _b = Pb(wb.quadro.p[0], wb.quadro.p[2]); B(tb, _b[0] - 3, _b[1] - 1.5, 6, 3, "ELE-PONTO"); tb.cheio([[_b[0] - 3, _b[1] - 1.5], [_b[0] + 3, _b[1] - 1.5], [_b[0] - 3, _b[1] + 1.5]], "#000", Qb("ELE-PONTO"));
Zb.push({ q: [_b[0], _b[1] - 3.5], s: "QD1" });
}
function $b(gc, hc) { return [Math.max(Rb[0], gc[0] - hc), Math.max(Rb[1], gc[1] - hc), Math.min(Rb[2], gc[0] + hc), Math.min(Rb[3], gc[1] + hc)]; }
var ac = 0;
function bc(gc, hc, ic, jc, kc) {
var lc = vb.largTexto(hc, ic);
for (var mc = 0; mc < jc.length; mc++) { var nc = tb.procura([gc[0], gc[1] + 0.08 * ic], lc, 0.94 * ic, $b(gc, jc[mc]), { passo: 0.5, folga: 0.5 }); if (nc) { tb.texto(nc[0], nc[1] - 0.08 * ic, hc, ic, { al: "C", meio: true, attr: Qb("ELE-TEXTO") }); return true; } }
if (kc) { ac++; return false; }
tb.texto(gc[0], gc[1], hc, ic, { al: "C", meio: true, attr: Qb("ELE-TEXTO") }); return true;
}
Ab.forEach(function (gc) { bc(Pb(gc.cx, gc.cz), j(gc.nome).toUpperCase(), 2.5, [8, 16, 30]); });
Zb.forEach(function (gc) { bc([gc.q[0] + 3.2, gc.q[1] - 2.2], gc.s, yb, [6, 12, 20]); });
var cc = ub.x + ub.w - J.legW - 2, dc = Mb + 4, ec = 2.2;
C(tb, cc, dc, "LEGENDA", 3, { peso: 0.26 }); dc += 6;
var fc = [["luz", "ponto de luz no teto (caixa octogonal) - circuito"], ["int", "interruptor: S simples, S3w paralelo, S4w intermediário (x módulos)"], ["tug", "tomada de uso geral 2P+T - circuito"], ["tue", "tomada de uso específico (TUE) - circuito"],
["ld", "ligação direta (caixa 4x2, sem tomada) - circuito"], ["cp", "caixa de passagem"], ["qd", "quadro de distribuição QD1"], ["el", "eletroduto embutido no teto (laje/forro) - Ø DN · circuitos"], ["elp", "eletroduto embutido no piso"], ["sb", "subida/descida de eletroduto na parede"]];
fc.forEach(function (gc) {
var hc = cc + 3, ic = dc - 0.9, jc = gc[0];
if (jc === "luz") { tb.circ(hc, ic, 1.6, "ELE-PONTO-LUZ", Qb("ELE-PONTO-LUZ")); A(tb, hc - 1.1, ic - 1.1, hc + 1.1, ic + 1.1, "ELE-PONTO-LUZ"); A(tb, hc - 1.1, ic + 1.1, hc + 1.1, ic - 1.1, "ELE-PONTO-LUZ"); }
else if (jc === "int") tb.ponto(hc, ic, 0.6, w);
else if (jc === "tug") tb.cheio([[hc, ic - 1.5], [hc + 1.5, ic + 1.2], [hc - 1.5, ic + 1.2]], v, Qb("ELE-PONTO-TOM"));
else if (jc === "tue") tb.poli([[hc, ic - 1.5], [hc + 1.5, ic + 1.2], [hc - 1.5, ic + 1.2]], "ELE-PONTO-TOM", true, Qb("ELE-PONTO-TOM"));
else if (jc === "ld") B(tb, hc - 1.2, ic - 1.2, 2.4, 2.4, "ELE-PONTO-TOM");
else if (jc === "cp") B(tb, hc - 1, ic - 1, 2, 2, "ELE-PONTO");
else if (jc === "qd") { B(tb, hc - 3, ic - 1.5, 6, 3, "ELE-PONTO"); tb.cheio([[hc - 3, ic - 1.5], [hc + 3, ic - 1.5], [hc - 3, ic + 1.5]], "#000", Qb("ELE-PONTO")); }
else if (jc === "el") A(tb, hc - 3, ic, hc + 3, ic, "ELE-ELETRODUTO");
else if (jc === "elp") A(tb, hc - 3, ic, hc + 3, ic, "ELE-ELETRODUTO-PISO");
else tb.circ(hc, ic, 0.7, "ELE-ELETRODUTO", Qb("ELE-ELETRODUTO"));
vb.quebrar(gc[1], ec, J.legW - 10).forEach(function (kc, lc) { C(tb, cc + 8, dc + lc * ec * 1.4, kc, ec); dc += lc ? ec * 1.4 : 0; });
dc += ec * 2.2;
});
vb.quebrar(Xb + " trecho(s) de eletroduto e " + Zb.length + " ponto(s) neste pavimento" + (ac ? "; " + ac + " rótulo(s) de eletroduto sem lugar livre: ver o modelo" : ""), ec, J.legW - 4).forEach(function (gc, hc) { C(tb, cc, dc + 2 + hc * ec * 1.4, gc, ec); });
return { escala: "1:" + Ib, eletrodutos: Xb, pontos: Zb.length };
}
var N = "#0000ff", O = "#e00000", P = "#00a000";
var Q = 0;
function R(rb) { return Math.max(rb, Q); }
var S = { h: 2.4, padX: 1.0, padY: 0.6, linhaH: 1.3, legW: 86, maxColuna: 13, fillA: "#ecdfcf", fillB: "#e3e3e3", fillC: "#fdf8c9", fillF: "#ffd9d9", fillN: "#dbe7ff", fillT: "#c9efd2", fillCab: "#ffffff", fillCabeca: "#eef1f4", fillTotal: "#e4e9ee" };
var T = { "A": ["FASE A", "F", 0, S.fillF], "B": ["FASE B", "F", 1, S.fillF], "C": ["FASE C", "F", 2, S.fillF], "N": ["Neutro", "N", 3, S.fillN], "PE": ["TERRA", "PE", 4, S.fillT], "R": ["Retorno", "R", 5, S.fillCab] };
function U(rb) { return ' data-cam="' + rb + '"'; }
function V(rb, sb, tb, ub, vb, wb, xb, yb, zb, Ab, Bb) {
Bb = Bb || {};
var Cb = [tb], Db = 0; vb.forEach(function (Hb) { Cb.push(Cb[Cb.length - 1] + Hb); Db += Hb; });
if (Bb.titulo) { var Eb = Bb.hTit || 4.2, Fb = Eb * 2.2; B(rb, tb, ub, Db, Fb, zb); C(rb, tb + Db / 2, ub + Fb / 2, Bb.titulo, Eb, { al: "C", meio: true, peso: 0.32 }); ub += Fb; }
function Gb(Hb, Ib, Jb, Kb, Lb, Mb, Nb) {
if (Lb && Lb !== "cab") {
var Ob = Lb === "peq" ? 1.3 : 2.8, Pb = Ob * 1.5 + 0.8;
B(rb, tb, ub, Db, Pb, zb); C(rb, tb + 0.8, ub + Pb / 2, j(Hb[0]), Ob, { meio: true, peso: Lb === "peq" ? undefined : 0.12 }); ub += Pb; return;
}
var Qb = Hb.map(function (Sb, Tb) { return sb.quebrar(j(Sb), Mb, vb[Tb] - 2 * S.padX); }), Rb = Math.max.apply(null, Qb.map(function (Sb) { return Sb.length; }).concat([1])) * Mb * S.linhaH + 2 * S.padY;
if (Nb) Rb = Math.max(Rb, Nb);
Hb.forEach(function (Sb, Tb) {
var Ub = Jb && Jb[Tb] || (Lb === "cab" ? S.fillCabeca : Ib ? S.fillTotal : null);
if (Ub) rb.fundo(Cb[Tb], ub, vb[Tb], Rb, Ub);
B(rb, Cb[Tb], ub, vb[Tb], Rb, zb);
var Vb = Ab && Ab[Tb] || "E", Wb = Vb === "D" ? Cb[Tb] + vb[Tb] - S.padX : (Vb === "C" ? Cb[Tb] + vb[Tb] / 2 : Cb[Tb] + S.padX), Xb = Qb[Tb].length, Yb = ub + Rb / 2 - (Xb - 1) * Mb * S.linhaH / 2;
Qb[Tb].forEach(function (Zb, _b) { C(rb, Wb, Yb + _b * Mb * S.linhaH, Zb, Mb, { al: Vb, meio: true, peso: Ib ? 0.16 : undefined, cor: Kb && Kb[Tb] ? s.vermelho : undefined }); });
});
ub += Rb;
}
if (wb) Gb(wb.map(function (Hb) { return typeof Hb === "string" ? Hb : Hb.t; }), true, wb.map(function (Hb) { return typeof Hb === "string" ? null : Hb.fill; }), null, "cab", yb, 0);
xb.forEach(function (Hb) { Gb(Hb.cel, Hb.forte, Hb.fill, Hb.pend, Hb.peq ? "peq" : (Hb.rotulo ? "rot" : null), Hb.h || yb, 0); });
return ub;
}
function W(rb, sb, tb, ub, vb) {
var wb = d().largTexto(ub, vb) + vb * 0.35;
C(rb, sb, tb + vb * 0.8, ub, vb, { peso: 0.7 }); A(rb, sb, tb + vb * 1.0, sb + wb, tb + vb * 1.0, "ELE-TITULO");
return tb + vb * 1.3;
}
function X(rb, sb, tb, ub, vb, wb, xb, yb) { yb = yb || S.h; sb.quebrar(wb, yb, vb).forEach(function (zb) { C(rb, tb, ub + yb, zb, yb, { cor: xb }); ub += yb * 1.4; }); return ub; }
function Y(rb, sb) {
var tb = 0, ub = true, vb = false;
i(sb.pontos).forEach(function (wb) { var xb = rb.existe && rb.existe[wb]; if (!xb || xb.kind === "interruptor") return; vb = true; if (!k(xb.w)) ub = false; else tb += xb.w; });
return ub && vb ? tb : null;
}
function Z(rb) {
var sb = i(rb.fases && rb.fases.fases).length ? rb.fases.fases : ["A"], tb = {}, ub = [], vb = [], wb = true;
rb.circuitos.forEach(function (xb) { if (Y(rb, xb) == null) wb = false; });
sb.forEach(function (xb) { tb[xb] = 0; });
rb.circuitos.forEach(function (xb) {
var yb = xb.dim, zb = {}, Ab = !!xb.fases && /^[ABC]+$/.test(j(xb.fases)) && k(yb.va), Bb = wb ? Y(rb, xb) : yb.va;
sb.forEach(function (Cb) { zb[Cb] = 0; });
if (Ab) xb.fases.split("").forEach(function (Cb) { if (zb[Cb] != null) { zb[Cb] += Bb / xb.fases.length; tb[Cb] += Bb / xb.fases.length; } });
else vb.push(xb);
ub.push({ ci: xb, f: zb, ok: Ab, base: Bb });
});
return { fases: sb, tot: tb, linhas: ub, sem: vb, emW: wb, un: wb ? "W" : "VA" };
}
var _ = { A: S.fillA, B: S.fillB, C: S.fillC };
function $(rb, sb, tb, ub, vb, wb, xb) {
var yb = Z(wb), zb = yb.fases.length, Ab = 0.33 * vb / zb, Bb = [0.06 * vb, 0.30 * vb, 0.10 * vb, 0.12 * vb, 0.09 * vb];
var Cb = ["Circ.", "Descrição", "Disjuntor", "Potência (VA)", "Seção (mm²)"], Db = ["C", "E", "D", "D", "D"];
yb.fases.forEach(function (Nb) { Bb.push(Ab); Cb.push({ t: "Fase " + Nb, fill: _[Nb] }); Db.push("D"); });
var Eb = [], Fb = 0, Gb = [null, null, null, null, null], Hb = yb.un;
yb.fases.forEach(function (Nb) { Gb.push(_[Nb]); });
Eb.push({ cel: [e], rotulo: true });
yb.linhas.forEach(function (Nb) {
var Ob = Nb.ci, Pb = Ob.dim, Qb = [Ob.id.replace(/^C/, ""), Ob.nome, n(Pb.In, 2) + " A", n(Pb.va, 0) + " VA", o(Pb.secao)], Rb = [0, 0, !Pb.In, !k(Pb.va), !k(Pb.secao)];
yb.fases.forEach(function (Sb) { if (!Nb.ok) { Qb.push(Sb === yb.fases[0] ? "SEM FASE" : "-"); Rb.push(true); } else { Qb.push(n(Nb.f[Sb], 0) + " " + Hb); Rb.push(false); } });
if (k(Pb.va)) Fb += Pb.va;
Eb.push({ cel: Qb, fill: Gb, pend: Rb });
});
yb.sem.forEach(function (Nb) { xb.push(Nb.id + " (" + Nb.nome + "): sem fase definida - a carga NÃO entra nos totais por fase (resolva o fornecimento ou a fase do circuito)."); });
var Ib = wb.geral, Jb = wb.alimentador, Kb = [yb.fases.join(","), e, Ib.In ? n(Ib.In, 2) + " A" : "?", n(Fb, 0) + " VA", Jb && Jb.secao ? o(Jb.secao) : "-"], Lb = [0, 0, !Ib.In, 0, !(Jb && Jb.secao)];
yb.fases.forEach(function (Nb) { Kb.push(n(yb.tot[Nb], 0) + " " + Hb); Lb.push(false); });
Eb.push({ cel: ["QG"], rotulo: true });
Eb.push({ cel: Kb, fill: Gb, pend: Lb, forte: true });
var Mb = ["Totais:", "", "", n(Fb, 0) + " VA", ""]; yb.fases.forEach(function (Nb) { Mb.push(n(yb.tot[Nb], 0) + " " + Hb); });
Eb.push({ cel: Mb, forte: true, h: 2.6 });
ub = V(rb, sb, tb, ub, Bb, Cb, Eb, S.h, "ELE-TABELA-RESUMO", Db, { titulo: "Resumo dos Circuitos" });
ub = V(rb, sb, tb, ub + 0.5, [9].concat(yb.fases.map(function () { return 5; })), null, [{ cel: ["Fases:"].concat(yb.fases), fill: [null].concat(yb.fases.map(function (Nb) { return _[Nb]; })), h: 1.8 }], S.h, "ELE-TABELA-RESUMO", ["C"].concat(yb.fases.map(function () { return "C"; })));
if (!yb.emW) ub = X(rb, sb, tb, ub + 0.5, vb, "Fases em VA: nem todo circuito tem a potência ativa (W) dos pontos no modelo (W = VA x 0,92 nos aparelhos que não são de aquecimento, CEMIG ND-5.1).", s.vermelho);
if (yb.sem.length) ub = X(rb, sb, tb, ub + 0.5, vb, yb.sem.length + " circuito(s) sem fase: " + yb.sem.map(function (Nb) { return Nb.id; }).join(", ") + " - não somados nos totais por fase (pendência).", s.vermelho);
return ub;
}
function aa(rb) {
var sb = b("EleCircuitos", "./elecircuitos.js"), tb = null;
try { tb = sb && sb.cabos ? sb.cabos(rb) : null; } catch (yb) { tb = null; }
var ub = {}, vb = 0, wb = 0;
i(tb).forEach(function (yb) {
var zb = T[yb.funcao]; if (!zb || !k(yb.metros) || !k(yb.secao)) return;
var Ab = zb[2] + "|" + yb.secao, Bb = ub[Ab] || (ub[Ab] = { nome: zb[0], tipo: zb[1], ordem: zb[2], secao: yb.secao, m: 0, fill: zb[3] });
Bb.m += yb.metros; vb += yb.estimado || 0;
});
var xb = Object.keys(ub).map(function (yb) { return ub[yb]; }).sort(function (yb, zb) { return yb.ordem - zb.ordem || yb.secao - zb.secao; });
xb.forEach(function (yb) { wb += yb.m; });
return { colunas: xb, total: wb, estimado: vb };
}
var ba = { "F": "Fase", "N": "Neutro", "PE": "Terra (PE)", "R": "Retorno" }, ca = { "F": "#c62828", "N": "#1e63c4", "PE": "#1f8a3b", "R": "#1f2328" };
function da() { return b("EleTabela", "./eletabela.js"); }
function ea(rb, sb, tb, ub, vb, wb, xb) {
var yb = aa(wb), zb = yb.colunas, Ab = yb.estimado;
var Bb = "Quantitativo de Cabos Flexíveis em Metros (mm²)";
if (!zb.length) {
ub = da().desenhar(rb, sb, tb, ub, { titulo: Bb, w: vb, cam: "ELE-TABELA-CABOS", cols: [{ w: 0.56, t: "Condutor", al: "E" }, { w: 0.2, t: "Seção", un: "(mm²)", al: "V" }, { w: 0.24, t: "Comprimento", un: "(m)", al: "V" }], linhas: [{ c: ["-", "-", "-"], pend: [true, true, true] }] });
xb.push("Quantitativo de cabos: a fiação do modelo não tem condutores lançados (trechos × circuitos) - rode \"Circuitos e quadro\" com os eletrodutos traçados; nada foi inventado.");
return ub;
}
var Cb = yb.total, Db = [], Eb = {}, Fb = [], Gb = [], Hb = {}, Ib = {};
zb.forEach(function (Nb) { if (Nb.tipo === "F") Eb[Nb.ordem] = 1; });
var Jb = Object.keys(Eb).length > 1;
zb.forEach(function (Nb) {
var Ob = Nb.tipo === "F" && Jb ? "Fase " + "ABC".charAt(Nb.ordem) : ba[Nb.tipo] || Nb.nome, Pb = o(Nb.secao);
if (Fb.indexOf(Pb) < 0) Fb.push(Pb);
if (!Hb[Ob]) { Hb[Ob] = { tipo: Nb.tipo, m: {}, t: 0 }; Gb.push(Ob); }
Hb[Ob].m[Pb] = (Hb[Ob].m[Pb] || 0) + Nb.m; Hb[Ob].t += Nb.m; Ib[Pb] = (Ib[Pb] || 0) + Nb.m;
});
Fb.sort(function (Nb, Ob) { return parseFloat(Nb.replace(",", ".")) - parseFloat(Ob.replace(",", ".")); });
function Kb(Nb) { return Nb ? n(Nb, 1) : "-"; }
Gb.forEach(function (Nb) { var Ob = Hb[Nb]; Db.push({ c: [Nb].concat(Fb.map(function (Pb) { return Kb(Ob.m[Pb]); }), [n(Ob.t, 1)]), marca: ca[Ob.tipo] }); });
Db.push({ c: ["Total"].concat(Fb.map(function (Nb) { return Kb(Ib[Nb]); }), [n(Cb, 1)]), total: true });
var Lb = Math.min(0.26, 0.9 / (Fb.length + 2)), Mb = [{ w: Lb, t: "Condutor", al: "E" }].concat(Fb.map(function (Nb) { return { w: (1 - Lb) / (Fb.length + 1), t: Nb, un: "mm²", al: "D" }; }), [{ w: (1 - Lb) / (Fb.length + 1), t: "Total", un: "(m)", al: "D" }]);
ub = da().desenhar(rb, sb, tb, ub, { titulo: Bb, w: vb, cam: "ELE-TABELA-CABOS", cols: Mb, linhas: Db });
ub = X(rb, sb, tb, ub + 0.4, vb, "Total " + n(Cb, 1) + " m (inclui a sobra em cada caixa e no quadro e o alimentador, critério RA)." + (Ab > 0 ? " Inclui " + n(Ab, 1) + " m ESTIMADOS (ponto sem eletroduto até o quadro)." : ""), Ab > 0 ? s.vermelho : "#6b7280", 2.2);
if (Ab > 0) xb.push("Quantitativo de cabos: " + n(Ab, 1) + " m estimados (ponto sem eletroduto até o quadro) - trace os eletrodutos.");
return ub;
}
function fa(rb) {
var sb = rb && rb.qto; if (sb) return sb;
if (rb && rb.estado) { var tb = b("BimInst", "./biminst.js"); if (tb && tb.qto) { try { return tb.qto(rb.estado, rb.avaliarFam); } catch (ub) { return null; } } }
return null;
}
var ga = ["Caixas de Embutir", "Disjuntores e Proteções", "Interruptores", "Interruptores + Tomadas", "Placas", "Quadros", "Tomadas", "Tomadas para Telefone e Antena de TV", "Luminárias", "Outros"];
function ha(rb) {
var sb = j(rb.peca), tb = sb + " " + j(rb.material) + " " + j(rb.nome);
if (/^caixa/.test(sb)) return 0;
if (/interruptor/.test(sb) && /tomada/.test(j(rb.material) + " " + j(rb.nome))) return 3;
if (/interruptor/.test(sb)) return 2;
if (/placa/.test(sb)) return 4;
if (/quadro/.test(sb)) return 5;
if (/tomada/.test(sb) && /(^| )(tv|rj|telef|antena)/i.test(tb)) return 7;
if (/tomada/.test(sb)) return 6;
if (/luminaria/.test(sb)) return 8;
return 9;
}
function ia(rb, sb, tb, ub, vb, wb, xb, yb) {
var zb = ga.map(function () { return []; }), Ab = {};
function Bb(Eb, Fb, Gb) { var Hb = Ab[Eb] || (Ab[Eb] = { d: Fb, n: 0 }); Hb.n += Gb; }
wb.circuitos.forEach(function (Eb) { Bb("c|" + Eb.polos + "|" + Eb.dim.In, "Disjuntor termomagnético " + Eb.polos + "P " + (Eb.dim.In || "?") + " A (circuito)", 1); });
if (wb.geral && wb.geral.In) Bb("g|" + wb.geral.polos + "|" + wb.geral.In, "Disjuntor geral " + wb.geral.polos + "P " + wb.geral.In + " A", 1);
i(wb.drs).forEach(function (Eb) { Bb("d|" + Eb.polos + "|" + Eb.In, "IDR Interruptor Diferencial Residual " + (Eb.polos === 2 ? "Bipolar" : Eb.polos + "P") + " In=" + (Eb.In || "?") + "A, 30mA", 1); });
if (wb.dps && wb.dps.exigido) Bb("p", "DPS - Dispositivo de proteção contra surtos, classe " + wb.dps.classe + ", Uc " + wb.dps.uc_V + " V, " + (wb.dps.classe === "I" ? "Iimp " + n(wb.dps.iimp_kA, 1) : "In " + wb.dps.in_kA) + " kA", wb.dps.quantidade);
Object.keys(Ab).sort().forEach(function (Eb) { zb[1].push({ d: Ab[Eb].d, n: Ab[Eb].n }); });
if (xb) {
i(xb.pecas).filter(function (Eb) { return Eb.sistema === "eletrica"; }).concat(i(xb.dispositivos)).forEach(function (Eb) {
var Fb = j(Eb.rotulo || (Eb.sinapi && Eb.sinapi.rotulo) || Eb.nome); zb[ha(Eb)].push({ d: Fb, n: Eb.n != null ? Eb.n : Eb.quantidade });
});
} else yb.push("Lista de materiais (peças): o quantitativo do modelo não foi informado (opcoes.estado/avaliarFam ou opcoes.qto) - só as proteções do projeto estão listadas; nada foi inventado.");
var Cb = [], Db = 0;
zb.forEach(function (Eb) { Eb.forEach(function (Fb) { if (k(Fb.n)) Db += Fb.n; }); });
zb.forEach(function (Eb, Fb) {
if (!Eb.length) return;
Cb.push({ sub: ga[Fb] });
Eb.forEach(function (Gb) { Cb.push({ c: [Gb.d, k(Gb.n) ? String(Gb.n) : "-"], pend: [false, !k(Gb.n)] }); });
});
if (!xb) Cb.push({ c: ["quantitativo do modelo não informado", "-"], pend: [true, true] });
Cb.push({ c: ["Total de peças", String(Db)], total: true });
return da().desenhar(rb, sb, tb, ub, { titulo: "Lista de Materiais - Peças", w: vb, cam: "ELE-TABELA-PECAS", cols: [{ w: 0.86, t: "Descrição do Material", al: "E" }, { w: 0.14, t: "Quantidade", un: "(peças)", al: "D" }], linhas: Cb });
}
function ja(rb, sb, tb, ub, vb, wb, xb) {
var yb = Da(wb), zb = yb.totalLuminarias;
var Ab = yb.luminarias.map(function (Bb) {
return { c: [Bb.tipo, String(Bb.qtd), Bb.w ? n(Bb.w, Bb.w % 1 ? 1 : 0) : "-", Bb.lm ? String(Bb.lm) : "-", Bb.vmin == null ? "-" : (Bb.vmin === Bb.vmax ? String(Bb.vmin) : Bb.vmin + " a " + Bb.vmax), Bb.sinapi || "-"] };
});
if (!Ab.length) Ab.push({ c: ["sem luminárias no modelo", "-", "-", "-", "-", "-"], pend: [true, true, true, true, true, true] });
else Ab.push({ c: ["Total", String(zb), "", "", "", ""], total: true });
return da().desenhar(rb, sb, tb, ub, { titulo: "Quadro de Luminárias", w: vb, cam: "ELE-TABELA-PECAS", linhas: Ab, cols: [{ w: 0.36, t: "Tipo de luminária", al: "E" }, { w: 0.08, t: "Qtd.", al: "D" }, { w: 0.13, t: "Potência", un: "(W)", al: "D" }, { w: 0.13, t: "Fluxo", un: "(lm)", al: "D" }, { w: 0.18, t: "Carga de projeto", un: "(VA por ponto)", al: "D" }, { w: 0.12, t: "SINAPI", al: "C" }] });
}
function ka(rb, sb, tb, ub, vb, wb) {
var xb = i(wb).map(function (yb) { return { c: [j(yb[0]), j(yb[1]), j(yb[2]), j(yb[3]) || "INDICADA"] }; });
if (!xb.length) xb.push({ c: ["-", "-", "sem folhas", "-"], pend: [true, true, true, true] });
return da().desenhar(rb, sb, tb, ub, { titulo: "Lista de Folhas", w: vb, cam: "ELE-TABELA-PECAS", linhas: xb, cols: [{ w: 0.10, t: "Folha", al: "C" }, { w: 0.19, t: "Número", al: "E" }, { w: 0.55, t: "Título", al: "E" }, { w: 0.16, t: "Escala", al: "C" }] });
}
function la(rb, sb, tb, ub, vb, wb, xb) {
var yb = [];
if (wb) {
i(wb.tubos).filter(function (zb) { return zb.sistema === "eletrica"; }).sort(function (zb, Ab) { return (zb.dn - Ab.dn) || (j(zb.material) < j(Ab.material) ? -1 : 1); }).forEach(function (zb) {
var Ab = j(zb.sinapi && zb.sinapi.rotulo || zb.nome || zb.material).replace(/ \(elétrica \(eletroduto\)\)$/, "");
yb.push({ c: [Ab, "Ø" + (zb.dn || "?"), n(zb.metros != null ? zb.metros : zb.quantidade, 2)] });
});
}
if (!yb.length && !wb) { yb.push({ c: ["quantitativo do modelo não informado", "-", "-"], pend: [true, true, true] }); xb.push("Lista de materiais (eletrodutos): o quantitativo do modelo não foi informado (opcoes.estado/avaliarFam ou opcoes.qto) - nada foi inventado."); }
else if (!yb.length) { yb.push({ c: ["quantitativo do modelo sem eletrodutos", "-", "-"], pend: [true, true, true] }); xb.push("Lista de materiais (eletrodutos): o quantitativo do modelo não tem eletrodutos - nada foi inventado."); }
return da().desenhar(rb, sb, tb, ub, { titulo: "Lista de Materiais - Eletrodutos", w: vb, cam: "ELE-TABELA-ELETRODUTOS", linhas: yb, cols: [{ w: 0.66, t: "Descrição do Material", al: "E" }, { w: 0.16, t: "Diâmetro Nominal", un: "(mm)", al: "C" }, { w: 0.18, t: "Comprimento", un: "(m)", al: "D" }] });
}
var ma = { F: "ELE-COND-F", N: "ELE-COND-N", PE: "ELE-COND-T", R: "ELE-COND-R" };
function na(rb, sb, tb, ub, vb, wb, xb) {
var yb = vb, zb = -ub, Ab = xb || 1.1, Bb = ma[wb] || "ELE-COND-R";
if (zb > 1e-9 || (Math.abs(zb) <= 1e-9 && yb > 0)) { yb = -yb; zb = -zb; }
var Cb = -zb, Db = yb, Eb = wb === "F" || wb === "N" ? Ab : 0;
A(rb, sb - yb * Eb, tb - zb * Eb, sb + yb * Ab, tb + zb * Ab, Bb);
if (wb === "N") A(rb, sb + yb * Ab, tb + zb * Ab, sb + yb * Ab + Cb * Ab * 0.47, tb + zb * Ab + Db * Ab * 0.47, Bb);
if (wb === "PE") A(rb, sb + yb * Ab - Cb * Ab * 0.38, tb + zb * Ab - Db * Ab * 0.38, sb + yb * Ab + Cb * Ab * 0.38, tb + zb * Ab + Db * Ab * 0.38, Bb);
}
function oa(rb, sb, tb, ub, vb, wb) {
var xb = [], yb = (rb + tb) / 2 + (ub - sb) * 0 , zb = (sb + ub) / 2, Ab = -(ub - sb), Bb = (tb - rb), Cb = Math.sqrt(Ab * Ab + Bb * Bb) || 1;
var Db = yb + Ab / Cb * vb * 2, Eb = zb + Bb / Cb * vb * 2;
for (var Fb = 0; Fb <= wb; Fb++) { var Gb = Fb / wb; xb.push([(1 - Gb) * (1 - Gb) * rb + 2 * (1 - Gb) * Gb * Db + Gb * Gb * tb, (1 - Gb) * (1 - Gb) * sb + 2 * (1 - Gb) * Gb * Eb + Gb * Gb * ub]); }
return xb;
}
function pa(rb, sb, tb, ub) {
rb.circ(sb - 4.6, tb, 1.1, "ELE-SIMBOLO", U("ELE-SIMBOLO")); rb.circ(sb + 4.6, tb, 1.1, "ELE-SIMBOLO", U("ELE-SIMBOLO"));
rb.poli(oa(sb - 3.6, tb - 0.6, sb + 3.6, tb - 0.6, 3.4, 14), "ELE-SIMBOLO", false, U("ELE-SIMBOLO"));
for (var vb = 0; vb < ub; vb++) { var wb = sb + (vb - (ub - 1) / 2) * 1.5; A(rb, wb, tb - 5.4, wb + 0.3, tb - 2.4, "ELE-COND-F"); }
}
function qa(rb, sb, tb, ub) { B(rb, sb - 4, tb - ub / 2, 8, ub, "ELE-SIMBOLO"); B(rb, sb - 2, tb - ub / 2 - 1.2, 4, 1.2, "ELE-SIMBOLO"); C(rb, sb, tb, "DR", 2.0, { al: "C", meio: true }); }
function ra(rb, sb, tb) { A(rb, sb, tb, sb, tb + 2, "ELE-PE"); A(rb, sb - 3, tb + 2, sb + 3, tb + 2, "ELE-PE"); A(rb, sb - 2, tb + 3.2, sb + 2, tb + 3.2, "ELE-PE"); A(rb, sb - 1, tb + 4.4, sb + 1, tb + 4.4, "ELE-PE"); }
function sa(rb, sb, tb) {
B(rb, sb - 4, tb, 8, 10, "ELE-SIMBOLO"); C(rb, sb - 3.4, tb + 2.2, "DPS", 1.7);
rb.cheio([[sb + 0.8, tb + 3], [sb - 1.4, tb + 6.6], [sb + 0.1, tb + 6.6], [sb - 0.9, tb + 9.4], [sb + 1.7, tb + 5.4], [sb + 0.2, tb + 5.4]], "#000", U("ELE-SIMBOLO"));
ra(rb, sb, tb + 10);
}
function ta(rb, sb, tb, ub) { B(rb, sb - ub / 2, tb - 4, ub, 8, "ELE-SIMBOLO"); A(rb, sb - ub / 2 + 3.2, tb - 4, sb - ub / 2 + 3.2, tb + 4, "ELE-SIMBOLO"); C(rb, sb + 1.4, tb, "kW.h", 2.4, { al: "C", meio: true }); }
function ua(rb, sb) {
var tb = b("EleCatalogoDados", "./elecatalogodados.js"), ub = "";
try { var vb = tb && tb.item ? tb.item({ 1: "disj_mini_1p_steck", 2: "disj_mini_2p_steck", 3: "disj_mini_3p_steck" }[rb || 1]) : null; ub = vb && vb.eletrico && vb.eletrico.curva || ""; } catch (wb) { ub = ""; }
return ub ? ub + (sb || "?") : (sb || "?") + "A";
}
function va(rb, sb, tb, ub, vb, wb) {
var xb = 5.4, yb = 12, zb = 7, Ab = 17, Bb = 27, Cb = [], Db = [];
var Eb = wb.geral && wb.geral.In ? [{ k: "geral", u: wb.geral.polos || 1, lab: ua(wb.geral.polos, wb.geral.In) }] : [];
var Fb = []; if (wb.dps && wb.dps.exigido) for (var Gb = 0; Gb < wb.dps.quantidade; Gb++) Fb.push({ k: "dps", u: 1, lab: "DPS" });
var Hb = Eb.concat(Fb); if (Hb.length) Cb.push(Hb);
wb.circuitos.forEach(function (Sb) { if (!Sb.drId) Db.push({ k: "disj", u: Sb.polos || 1, lab: ua(Sb.polos, Sb.dim.In), id: Sb.id }); });
var Ib = []; Db.forEach(function (Sb) { Ib.push(Sb); }); if (Ib.length) Cb.push(Ib);
i(wb.drs).forEach(function (Sb) {
var Tb = [{ k: "dr", u: Sb.polos || 2, lab: "IDR " + (Sb.In || "?") + "A 30mA" }];
wb.circuitos.forEach(function (Ub) { if (Ub.drId === Sb.id) Tb.push({ k: "disj", u: Ub.polos || 1, lab: ua(Ub.polos, Ub.dim.In), id: Ub.id }); });
Cb.push(Tb);
});
var Jb = [[]], Kb = 0;
Cb.forEach(function (Sb, Tb) {
var Ub = Sb.reduce(function (Vb, Wb) { return Vb + Wb.u; }, 0);
if (Tb && Sb[0].k === "dr" && Kb + Ub > yb && Kb > 0) { Jb.push([]); Kb = 0; }
Sb.forEach(function (Vb) { if (Kb + Vb.u > yb) { Jb.push([]); Kb = 0; } Jb[Jb.length - 1].push(Vb); Kb += Vb.u; });
});
var Lb = yb * xb + 2 * zb, Mb = Jb.length * Bb + 22, Nb = tb + (vb - Lb) / 2;
rb.fundo(Nb, ub, Lb, Mb, "#e6e6e6"); B(rb, Nb, ub, Lb, Mb, "ELE-QUADRO"); B(rb, Nb + 3.2, ub + 3.2, Lb - 6.4, Mb - 6.4, "ELE-QUADRO"); rb.fundo(Nb + 3.6, ub + 3.6, Lb - 7.2, Mb - 7.2, "#b7b7b7");
for (var Ob = 0; Ob < 8; Ob++) { var Pb = Nb + 6 + Ob * (Lb - 12) / 7.5; rb.poli(oa(Pb - 1.6, ub + 1.6, Pb + 1.6, ub + 1.6, 0.5, 6).concat(oa(Pb + 1.6, ub + 1.6, Pb - 1.6, ub + 1.6, -0.5, 6)), "ELE-QUADRO", true, U("ELE-QUADRO")); }
for (var Qb = 0; Qb < 5; Qb++) { var Rb = ub + 8 + Qb * (Mb - 16) / 4; rb.circ(Nb + 1.6, Rb, 0.9, "ELE-QUADRO", U("ELE-QUADRO")); rb.circ(Nb + Lb - 1.6, Rb, 0.9, "ELE-QUADRO", U("ELE-QUADRO")); }
Jb.forEach(function (Sb, Tb) {
var Ub = ub + 12 + Tb * Bb, Vb = Nb + zb;
A(rb, Nb + zb - 2, Ub + Ab / 2, Nb + Lb - zb + 2, Ub + Ab / 2, "ELE-QUADRO");
Sb.forEach(function (Wb) {
var Xb = Wb.u * xb - 0.4;
rb.fundo(Vb, Ub, Xb, Ab, Wb.k === "dps" ? "#f3d0d0" : "#f4f4f4"); B(rb, Vb, Ub, Xb, Ab, "ELE-QUADRO");
for (var Yb = 0; Yb < Wb.u; Yb++) { rb.circ(Vb + (Yb + 0.5) * xb - 0.2, Ub + 1.6, 0.8, "ELE-QUADRO", U("ELE-QUADRO")); rb.circ(Vb + (Yb + 0.5) * xb - 0.2, Ub + Ab - 1.6, 0.8, "ELE-QUADRO", U("ELE-QUADRO")); }
if (Wb.k === "dr") {
rb.fundo(Vb + 0.8, Ub + 4, 2.4, 2.4, O); rb.fundo(Vb + 0.8, Ub + 8, 2.4, 3.4, O);
C(rb, Vb + 4.2, Ub + 6.2, "IDR", 1.3, { peso: 0.1 }); C(rb, Vb + 4.2, Ub + 8.6, Wb.lab.split(" ")[1], 1.3); C(rb, Vb + 4.2, Ub + 11.0, "30mA", 1.3);
} else {
rb.fundo(Vb + Xb * 0.22, Ub + 9.5, Xb * 0.56, 4.2, O);
C(rb, Vb + Xb / 2, Ub + 8.2, Wb.lab, 1.5, { al: "C", rot: -90, peso: 0.1, meio: true });
}
Vb += Wb.u * xb;
});
});
return ub + Mb;
}
function wa(rb, sb, tb, ub, vb, wb) {
var xb = wb.demanda, yb = xb.entrada, zb = wb.alimentador, Ab = wb.geral, Bb = 0, Cb = 84;
wb.circuitos.forEach(function (Ib) { if (k(Ib.dim.va)) Bb += Ib.dim.va; });
B(rb, tb, ub, vb, Cb, "ELE-QD");
C(rb, tb + 4, ub + 7, "Painel  ENTRADA", 3.2);
C(rb, tb + 4, ub + 14, "Pot. Instalada", 3.0); C(rb, tb + 4 + 44, ub + 14, n(Bb, 0) + " VA", 3.0);
C(rb, tb + 4, ub + 21, "Pot. Demanda", 3.0); C(rb, tb + 4 + 44, ub + 21, k(xb.demanda_kVA) ? n(xb.demanda_kVA * 1000, 0) + " VA" : "não verificado", 3.0, { cor: k(xb.demanda_kVA) ? undefined : s.vermelho });
var Db = ub + 50, Eb = tb + 8;
A(rb, Eb, ub + 30, Eb, ub + Cb - 6, "ELE-BARRA"); C(rb, Eb - 2, Db + 14, "Rede da Concessionária", 2.4, { rot: -90, al: "C" });
rb.ponto(Eb, Db, 1.0);
A(rb, Eb, Db, Eb + 44, Db, "ELE-CIRC");
var Fb = (wb.fases && wb.fases.fases ? wb.fases.fases.length : 1);
na(rb, Eb + 6, Db, 1, 0, "N", 2.2); for (var Gb = 0; Gb < Fb; Gb++) na(rb, Eb + 9 + Gb * 2.6, Db, 1, 0, "F", 2.2);
C(rb, Eb + 11, Db + 7, (zb && zb.secao ? "#" + o(zb.secao) : "alimentador não verificado") + "mm²", 2.0, { al: "C", cor: zb && zb.secao ? undefined : s.vermelho });
B(rb, Eb + 20, Db - 12, 66, 28, "ELE-QD"); C(rb, Eb + 53, Db - 14, "Quadro de ENTRADA", 2.0, { al: "C" });
ta(rb, Eb + 36, Db, 20);
A(rb, Eb + 46, Db, Eb + 58, Db, "ELE-CIRC"); pa(rb, Eb + 66, Db, Fb); A(rb, Eb + 70.6, Db, tb + vb - 1, Db, "ELE-CIRC");
C(rb, Eb + 66, Db - 6.2, (yb ? yb.disjuntor_A : "?") + " A", 2.2, { al: "C", cor: yb ? undefined : s.vermelho });
ra(rb, Eb + 53, Db + 16);
C(rb, tb + vb - 8, Db - 3.6, e, 2.2, { al: "C" });
na(rb, tb + vb - 17, Db, 1, 0, "N", 2.0); for (var Hb = 0; Hb < Fb; Hb++) na(rb, tb + vb - 14 + Hb * 2.4, Db, 1, 0, "F", 2.0); na(rb, tb + vb - 14 + Fb * 2.4, Db, 1, 0, "PE", 2.0);
C(rb, tb + vb - 10, Db + 6, "# " + (zb && zb.secao ? o(zb.secao) : "?") + "mm²", 1.8, { al: "C" });
if (zb && zb.provisorio) C(rb, Eb + 1.2, Db + 11, n(zb.comprimento, 1) + " m (PROVISÓRIO)", 1.8, { cor: s.vermelho });
return W(rb, tb, ub + Cb + 2, "Diagrama Unifilar", 4.4);
}
function xa(rb, sb, tb, ub, vb, wb) {
var xb = {}; wb.circuitos.forEach(function (Bb) { xb[Bb.polos] = 1; }); if (wb.geral && wb.geral.polos) xb[wb.geral.polos] = 1;
var yb = [];
[1, 2, 3].forEach(function (Bb) { if (xb[Bb]) yb.push(["disj", Bb, "Disjuntor Termomagnético " + ({ 1: "Monopolar", 2: "Bipolar", 3: "Tripolar" })[Bb], 12]); });
yb.push(["cond", 0, "Condutores Fase, Neutro e Terra, respectivamente", 9]);
if (wb.dps && wb.dps.exigido) yb.push(["dps", 0, "DPS-Dispositivo de proteção contra surtos", 19]);
if (i(wb.drs).length) yb.push(["dr", 0, "IDR-Interruptor Diferencial Residual (Imax=30mA)", 14]);
yb.push(["med", 0, "Medidor de Energia", 11]);
B(rb, tb, ub, vb, 8, "ELE-LEGENDA"); C(rb, tb + vb / 2, ub + 4, "LEGENDA  DIAGRAMAS", 3.0, { al: "C", meio: true, peso: 0.2 });
var zb = ub + 8, Ab = tb + 11;
yb.forEach(function (Bb) {
B(rb, tb, zb, vb, Bb[3], "ELE-LEGENDA"); A(rb, tb + 22, zb, tb + 22, zb + Bb[3], "ELE-LEGENDA");
var Cb = zb + Bb[3] / 2 + (Bb[0] === "disj" ? 1.5 : 0);
if (Bb[0] === "disj") pa(rb, Ab, Cb + 1, Bb[1]);
else if (Bb[0] === "cond") { A(rb, tb + 2, Cb, tb + 20, Cb, "ELE-CIRC"); na(rb, tb + 6, Cb, 1, 0, "F", 1.6); na(rb, tb + 11, Cb, 1, 0, "N", 1.6); na(rb, tb + 16, Cb, 1, 0, "PE", 1.6); }
else if (Bb[0] === "dps") sa(rb, Ab, zb + 2);
else if (Bb[0] === "dr") qa(rb, Ab, Cb + 1, 7);
else ta(rb, Ab, Cb, 15);
sb.quebrar(Bb[2], 1.9, vb - 25).forEach(function (Db, Eb, Fb) { C(rb, tb + 24, Cb + (Eb - (Fb.length - 1) / 2) * 2.6, Db, 1.9, { meio: true }); });
zb += Bb[3];
});
return W(rb, tb, zb + 2, "Legenda Diagrama Unifilar", 4.4);
}
var ya = "abcdefghijklmnopqrstuvwxyz";
function za(rb) { return rb < 26 ? ya.charAt(rb) : ya.charAt(Math.floor(rb / 26) - 1) + ya.charAt(rb % 26); }
function Aa(rb, sb) {
var tb = {}, ub = {}, vb = {}, wb = 0, xb = {}, yb = {}, zb = 0, Ab = {}, Bb = {};
i(sb && sb.familias).forEach(function (Cb) { if (Cb && Cb.id != null) xb[String(Cb.id)] = Cb; });
i(rb.pontos).forEach(function (Cb) {
var Db = Cb.amb;
if (Cb.kind === "luz") { var Eb = xb[String(Cb.id)] && xb[String(Cb.id)].inst || {}; if (j(Eb.Ambiente_ligacao)) Db = j(Eb.Ambiente_ligacao); }
var Fb = tb[Db] || (tb[Db] = { ints: [], luz: [] });
if (Cb.kind === "interruptor") {
var Gb = Ja(Cb).nm, Hb = [], Ib = xb[String(Cb.id)] && xb[String(Cb.id)].inst || {}, Jb = j(Ib.Comandos).split(",").map(function (Mb) { return Mb.trim(); });
for (var Kb = 0; Kb < Gb; Kb++) {
var Lb = Jb[Kb] || "";
if (Lb && yb[Lb]) Hb.push(yb[Lb]);
else if (!Lb && Gb === 1 && Ja(Cb).tipo === "p" && Ab[Cb.amb]) { Hb.push(Ab[Cb.amb]); delete Ab[Cb.amb]; }
else if (!Lb && Gb === 1 && Ja(Cb).tipo === "i" && Bb[Cb.amb]) Hb.push(Bb[Cb.amb]);
else { Hb.push(za(wb++)); if (Lb) yb[Lb] = Hb[Kb]; else if (Gb === 1 && Ja(Cb).tipo === "p") { Ab[Cb.amb] = Hb[Kb]; Bb[Cb.amb] = Hb[Kb]; } }
}
Fb.ints.push(Cb); vb[Cb.id] = Hb; ub[Cb.id] = Hb[0];
Jb.forEach(function (Mb, Nb) { if (Mb && !yb[Mb]) yb[Mb] = Hb[Math.min(Nb, Hb.length - 1)]; });
} else if (Cb.kind === "luz") Fb.luz.push(Cb);
});
Object.keys(tb).forEach(function (Cb) {
var Db = tb[Cb];
Db.luz.forEach(function (Eb, Fb) {
var Gb = xb[String(Eb.id)] && xb[String(Eb.id)].inst || {}, Hb = j(Gb.Comando).trim();
if (Hb && yb[Hb]) { ub[Eb.id] = yb[Hb]; return; }
if (!Db.ints.length) return;
zb++;
var Ib = Db.ints[Math.min(Fb, Db.ints.length - 1)]; ub[Eb.id] = ub[(Db.ints[0].paralelo || /^p/.test(j(Db.ints[0].tipoId))) ? Db.ints[0].id : Ib.id];
});
});
return { mapa: ub, modulos: vb, semVinculo: zb };
}
function Ba(rb) {
var sb = k(rb.potLamp) && rb.potLamp > 0 ? Math.round(rb.potLamp * 10) / 10 : 0, tb = k(rb.fluxoLm) && rb.fluxoLm > 0 ? Math.round(rb.fluxoLm) : 0;
return sb ? String(sb).replace(".", ",") + " W" + (tb ? " / " + tb + " lm" : "") : (tb ? tb + " lm" : "");
}
function Ca(rb) {
var sb = {}, tb = {};
i(rb && rb.pontos).forEach(function (ub) {
if (ub.kind !== "luz" || !k(ub.va)) return;
var vb = sb[ub.amb == null ? "~" + ub.id : ub.amb] = sb[ub.amb == null ? "~" + ub.id : ub.amb] || []; vb.push(ub);
});
Object.keys(sb).forEach(function (ub) {
var vb = sb[ub], wb = Math.round(vb.reduce(function (Ab, Bb) { return Ab + Bb.va; }, 0) + 1e-9), xb = 0;
var yb = vb.map(function (Ab, Bb) { var Cb = Math.floor(Ab.va + 1e-9); xb += Cb; return { id: Ab.id, i: Bb, fl: Cb, fr: Ab.va - Cb }; });
var zb = Math.max(0, Math.min(yb.length, wb - xb));
yb.slice().sort(function (Ab, Bb) { return (Bb.fr - Ab.fr) || (Ab.i - Bb.i); }).forEach(function (Ab, Bb) { Ab.v = Ab.fl + (Bb < zb ? 1 : 0); });
yb.forEach(function (Ab) { tb[Ab.id] = Ab.v; });
});
return tb;
}
function Da(rb) {
var sb = Ca(rb), tb = {}, ub = {}, vb = [], wb = {}, xb = [], yb = 0;
i(rb && rb.leitura && rb.leitura.ambientes).forEach(function (zb) { tb[zb.id] = j(zb.nome); });
i(rb && rb.pontos).forEach(function (zb) {
if (zb.kind !== "luz") return;
var Ab = sb[zb.id] != null ? sb[zb.id] : (k(zb.va) ? Math.round(zb.va) : null);
if (Ab != null) {
var Bb = zb.amb == null || !tb[zb.amb] ? "~fora" : zb.amb;
if (!ub[Bb]) { ub[Bb] = { id: Bb, nome: Bb === "~fora" ? "Fora dos ambientes lidos" : tb[zb.amb], vas: [], soma: 0 }; vb.push(Bb); }
ub[Bb].vas.push(Ab); ub[Bb].soma += Ab;
}
var Cb = j(zb.lumTipo) || "Luminária (tipo não informado)", Db = k(zb.potLamp) ? zb.potLamp : 0, Eb = k(zb.fluxoLm) ? zb.fluxoLm : 0, Fb = j(zb.lumSinapi), Gb = [Cb, Db, Eb, Fb].join("|");
var Hb = wb[Gb] || (wb[Gb] = { tipo: Cb, w: Db, lm: Eb, sinapi: Fb, qtd: 0, vmin: null, vmax: null });
if (!Hb.qtd) xb.push(Gb); Hb.qtd++; yb++;
if (Ab != null) { Hb.vmin = Hb.vmin == null ? Ab : Math.min(Hb.vmin, Ab); Hb.vmax = Hb.vmax == null ? Ab : Math.max(Hb.vmax, Ab); }
});
return { ambientes: vb.map(function (zb) { var Ab = ub[zb]; Ab.texto = Ab.nome + ": " + Ab.vas.join(" + ") + " = " + Ab.soma + " VA"; return Ab; }), luminarias: xb.map(function (zb) { return wb[zb]; }), totalLuminarias: yb };
}
function Ea(rb, sb) { var tb = rb && rb.criterios; return tb && tb.alturaMedia && tb.alturaBaixa && tb.alturaAlta ? tb : (sb && sb.criteriosObra ? sb.criteriosObra() : (sb && sb.criterios ? sb.criterios() : {})); }
function Fa(rb, sb, tb) {
var ub = { F: 0, N: 0, PE: 0, R: 0 }, vb = false;
i(rb.porTrecho && rb.porTrecho[tb]).forEach(function (wb) { var xb = sb[wb], yb = xb && xb.cond && xb.cond[tb]; if (yb) { vb = true; ub.F += yb.F || 0; ub.N += yb.N || 0; ub.PE += yb.PE || 0; ub.R += yb.R || 0; } });
return vb ? ub : null;
}
var Ga = b("EleSimbolos", "./elesimbolos.js"), Ha = Ga.classeAlt, Ia = Ga.ampDe, Ja = Ga.intTipo;
var Ka = Ga.criar({ L: A, T: C, cm: U, hPl: R, largTexto: function (rb, sb) { return d().largTexto(rb, sb); }, C_TOM: v, C_INT: w, C_LUZ: x, C_QD: y });
var La = Ka.simTomada, Ma = Ka.simPontoForca, Na = Ka.simLuz, Oa = Ka.simFita, Pa = Ka.simInt, Qa = Ka.simQuadro;
function Ra(rb, sb, tb, ub, vb, wb, xb, yb) {
var zb = yb ? 9.6 : 7.4, Ab = yb ? 2.7 : R(1.9), Bb = ub;
wb.forEach(function (Cb) {
var Db = Cb.k, Eb = Cb.h2 ? Cb.h2 * (yb ? 1.2 : 1) : zb, Fb = tb + 11, Gb = Bb + zb / 2;
B(rb, tb, Bb, vb, Eb, "ELE-LEGENDA");
if (Db === "tug") La(rb, Fb - 2.7, Gb, Cb.classe, Cb.amp, Cb.piso, 0);
else if (Db === "luz") Na(rb, Fb, Gb, "100", "1", "a", false, 0);
else if (Db === "fita") Oa(rb, [Fb - 7, Gb], [Fb + 7, Gb]);
else if (Db === "luzp") { Na(rb, Fb - 1, Gb + 3.4, "100", "1", "a", true, -Math.PI / 2, true); C(rb, Fb + 4.2, Gb - 0.4, "100", 3.0); C(rb, Fb + 4.2, Gb + 3.2, "1 a", 3.0); }
else if (Db === "int") Pa(rb, Fb - 3, Gb, Cb.letras, Cb.tipo, 0);
else if (Db === "tue") Ma(rb, Fb - 2.7, Gb, false, 0);
else if (Db === "ld") { Ma(rb, Fb - 2.7, Gb, true, 0); C(rb, Fb - 4.5, Gb + 3.4, "h=\"x\"m", R(1.5)); }
else if (Db === "cp") B(rb, Fb - 1.1, Gb - 1.1, 2.2, 2.2, "ELE-PONTO");
else if (Db === "qd") { B(rb, Fb - 3.5, Gb - 1.15, 7, 2.3, "ELE-PONTO"); rb.cheio([[Fb - 3.5, Gb + 1.15], [Fb + 3.5, Gb - 1.15], [Fb + 3.5, Gb + 1.15]], y, U("ELE-PONTO")); A(rb, Fb - 6.5, Gb, Fb - 3.5, Gb, "ELE-PONTO"); A(rb, Fb + 3.5, Gb, Fb + 6.5, Gb, "ELE-PONTO"); }
else if (Db === "el") A(rb, Fb - 6, Gb, Fb + 6, Gb, "ELE-ELETRODUTO");
else if (Db === "elw") A(rb, Fb - 6, Gb, Fb + 6, Gb, "ELE-ELETRODUTO-PAR");
else if (Db === "elp") A(rb, Fb - 6, Gb, Fb + 6, Gb, "ELE-ELETRODUTO-PISO");
else if (Db === "sb") rb.circ(Fb, Gb, 0.9, "ELE-ELETRODUTO", U("ELE-ELETRODUTO"));
else if (Db === "med") { B(rb, Fb - 6, Gb - 2.4, 12, 4.8, "ELE-PONTO"); C(rb, Fb - 5, Gb - 0.4, "MED", R(1.6)); }
else if (Db === "cond") { A(rb, Fb - 7, Gb, Fb + 7, Gb, "ELE-ELETRODUTO"); na(rb, Fb - 4.5, Gb, 1, 0, "F", 1.6); na(rb, Fb - 1.5, Gb, 1, 0, "N", 1.6); na(rb, Fb + 1.7, Gb, 1, 0, "PE", 1.6); na(rb, Fb + 4.7, Gb, 1, 0, "R", 1.6); }
var Hb = sb.quebrar(Cb.t, Ab, vb - 26);
Hb.forEach(function (Ib, Jb) { C(rb, tb + 23, Gb + (Jb - (Hb.length - 1) / 2) * Ab * 1.42, Ib, Ab, { meio: true }); });
Bb += Eb;
});
void xb;
return W(rb, tb, Bb + 2, "Legenda Planta Baixa", 4.6);
}
function Sa(rb) {
var sb = function (ub) { var vb = rb[ub]; return vb ? "a " + Math.round(vb.valor * 100) + "cm do piso acabado" : "a \"x\" cm do piso acabado"; }, tb = [];
[10, 20].forEach(function (ub) {
[["baixa", "Baixa", "alturaBaixa"], ["media", "Média", "alturaMedia"], ["alta", "Alta", "alturaAlta"]].forEach(function (vb) { tb.push({ k: "tug", classe: vb[0], amp: ub, t: "Tomada " + vb[1] + " 2P+T, " + ub + "A, " + sb(vb[2]) }); });
});
tb.push({ k: "tug", classe: "baixa", amp: 10, piso: true, t: "Tomada de Piso 2P+T, 10A" }); tb.push({ k: "tug", classe: "baixa", amp: 20, piso: true, t: "Tomada de Piso 2P+T, 20A" });
tb.push({ k: "tue", t: "Ponto de Força (tomada de uso específico), a \"x\" cm do piso acabado" }); tb.push({ k: "ld", h2: 10.4, t: "Ponto de Força com saída de fio (ligação direta), a \"x\" cm do piso acabado" });
tb.push({ k: "int", tipo: "s", letras: ["a"], h2: 8, t: "Interruptor simples de uma seção" }); tb.push({ k: "int", tipo: "s", letras: ["a", "b"], h2: 11, t: "Conjunto de 2 Interruptores simples" });
tb.push({ k: "int", tipo: "s", letras: ["a", "b", "c"], h2: 12, t: "Conjunto de 3 Interruptores simples" }); tb.push({ k: "int", tipo: "p", letras: ["a"], h2: 8, t: "Interruptor paralelo (three-way)" });
tb.push({ k: "int", tipo: "i", letras: ["a"], h2: 8, t: "Interruptor intermediário (four-way) - S4w" });
tb.push({ k: "cond", t: "Condutores Fase, Neutro, Terra e Retorno, respectivamente" });
tb.push({ k: "luz", h2: 12, t: "Ponto de luz embutido no teto" }); tb.push({ k: "luzp", h2: 12, t: "Ponto de luz na parede, a \"x\" cm do piso acabado" });
tb.push({ k: "fita", t: "Fita de LED (sanca), no comprimento real; o círculo na ponta é o ponto do driver" });
tb.push({ k: "el", t: "Eletroduto corrugado flexível sobre o forro ou na laje (teto)" }); tb.push({ k: "elw", t: "Eletroduto corrugado flexível embutido na parede" }); tb.push({ k: "elp", t: "Eletroduto embutido no piso" });
tb.push({ k: "cp", t: "Caixa de passagem" }); tb.push({ k: "sb", t: "Subida / descida de eletroduto na parede" });
tb.push({ k: "qd", h2: 9, t: "Quadro de distribuição de luz e força embutido" }); tb.push({ k: "med", t: "Caixa para medidor" });
return tb;
}
function Ta(rb, sb) {
if (!sb) return rb;
var tb = function (vb) {
if (vb.k === "tug") return "tug:" + vb.classe + ":" + vb.amp + ":" + (vb.piso ? 1 : 0);
if (vb.k === "int") return "int:" + (vb.tipo === "p" ? "p:1" : vb.tipo === "i" ? "i:1" : "s:" + vb.letras.length);
return vb.k;
};
var ub = rb.filter(function (vb) { return sb[tb(vb)]; });
return ub.length ? ub : rb;
}
function Ua(rb, sb, tb, ub, vb, wb, xb, yb, zb) {
var Ab = Q; Q = k(wb) ? wb : 2.0;
try { var Bb = b("EleRegras", "./eleregras.js"), Cb = Ea(vb, Bb); return Ra(rb, d(), sb, tb, ub, yb ? Sa(Cb) : Ta(Sa(Cb), xb), vb, zb); }
finally { Q = Ab; }
}
function Va(rb, sb) {
var tb = rb.leitura || {}, ub = [];
Object.keys(tb.porParede || {}).forEach(function (xb) { var yb = tb.porParede[xb]; if ((yb.pav || 0) === sb.k && i(yb.pts).length >= 3) i(yb.pts).forEach(function (zb) { ub.push(zb); }); });
i(tb.ambientes).filter(function (xb) { return (xb.pav || 0) === sb.k; }).forEach(function (xb) { i(xb.pts).forEach(function (yb) { ub.push(yb); }); });
if (!ub.length) return null;
var vb = ub.map(function (xb) { return xb[0]; }), wb = ub.map(function (xb) { return xb[1]; });
return { dx: Math.max.apply(null, vb) - Math.min.apply(null, vb), dz: Math.max.apply(null, wb) - Math.min.apply(null, wb) };
}
function Wa(rb, sb, tb, ub) {
var vb = Va(rb, sb); if (!vb) return null;
for (var wb = 0; wb < J.escalasU.length; wb++) { var xb = 1000 / J.escalasU[wb]; if (vb.dx * xb <= tb && vb.dz * xb <= ub) return J.escalasU[wb]; }
return null;
}
function Xa(rb, sb, tb) {
var ub = rb.D, vb = tb, wb = d(), xb = rb.A, yb = xb.leitura || {}, zb = b("EleRegras", "./eleregras.js"), Ab = Ea(xb, zb), Bb = zb;
var Cb = Ya(xb, sb); if (!Cb) return { escala: "SEM ESCALA" };
var Db = Cb.x0, Eb = Cb.x1, Fb = Cb.z0, Gb = Cb.z1;
var Hb = vb.w - 16, Ib = vb.h - 24, Jb = J.escalasU[J.escalasU.length - 1];
for (var Kb = 0; Kb < J.escalasU.length; Kb++) { var Lb = 1000 / J.escalasU[Kb]; if ((Eb - Db) * Lb <= Hb && (Gb - Fb) * Lb <= Ib) { Jb = J.escalasU[Kb]; break; } }
var Mb = 1000 / Jb, Nb = vb.x + 8 + (Hb - (Eb - Db) * Mb) / 2, Ob = vb.y + 4 + Math.max(0, (Ib - (Gb - Fb) * Mb) / 2);
var Pb = ab(ub, xb, sb, { k: Mb, x0: Db, z0: Fb, ox: Nb, oy: Ob, areaD: [vb.x + 2, vb.y + 2, vb.x + vb.w - 2, vb.y + vb.h - 18], estado: rb.op && rb.op.estado });
var Qb = Pb.nLig, Rb = Pb.nTronco, Sb = Pb.omitidos, Tb = Pb.legUso, Ub = Pb.diag, Vb = Pb.lc || {};
var Wb = rb.legendaCompleta ? Sa(Ab) : Ta(Sa(Ab), Tb);
var Xb = rb.leg || {}, Yb = Ra(new wb.Desenho(ub.E, []), wb, 0, 0, Xb.w || S.legW, Wb, xb), Zb = Math.max(Xb.y != null ? Xb.y : vb.y, (Xb.baixo != null ? Xb.baixo : vb.y + vb.h) - Yb);
Xb.hLeg = Yb; Xb.yReal = Zb; Xb.fim = Ra(ub, wb, Xb.x != null ? Xb.x : vb.x, Zb, Xb.w || S.legW, Wb, xb); rb.legItens = Wb;
var _b = rb.tituloPlanta || "Planta Baixa", $b = vb.y + vb.h - 12;
$b = W(ub, vb.x + 2, $b, _b, 5.2); C(ub, vb.x + 4, $b + 3.4, "1 : " + Jb, 2.8);
wb.quebrar(Qb + " ligação(ões) de desenho (" + Rb + " tronco(s) a partir do QD) e " + (xb.pontos.filter(function (ac) { return (ac.pav || 0) === sb.k && ac.caixaP; }).length) + " ponto(s) neste pavimento" + (Sb ? "; " + Sb + " rótulo(s) sem lugar livre (a linha não pode ser coberta): ver as tabelas" : "") + ". Traçado de desenho ponto a ponto (representação): os metros de eletroduto e de cabo das listas vêm do modelo 3D." + (Vb.semVinculo ? " Letra de comando: " + Vb.semVinculo + " luminária(s) sem vínculo interruptor-luminária no modelo: letra pela ordem do interruptor no ambiente." : " Letra de comando: pelo vínculo interruptor-luminária do modelo."), 1.6, vb.w - 16 - wb.largTexto(_b, 5.2)).forEach(function (ac, bc) { C(ub, vb.x + 8 + wb.largTexto(_b, 5.2), vb.y + vb.h - 8 + bc * 2.2, ac, 1.6); });
void Tb;
return { escala: "1:" + Jb, eletrodutos: Qb, pontos: Pb.nSimb, esc: Jb, diag: Ub };
}
function Ya(rb, sb, tb) {
var ub = rb.leitura || {}, vb = [];
Object.keys(ub.porParede || {}).forEach(function (yb) { var zb = ub.porParede[yb]; if ((zb.pav || 0) === sb.k && i(zb.pts).length >= 3) i(zb.pts).forEach(function (Ab) { vb.push(Ab); }); });
if (tb) i(ub.paredesPlanta).forEach(function (yb) { if ((yb.pav || 0) === sb.k && i(yb.pts).length >= 3) i(yb.pts).forEach(function (zb) { vb.push(zb); }); });
i(ub.ambientes).forEach(function (yb) { if ((yb.pav || 0) === sb.k) i(yb.pts).forEach(function (zb) { vb.push(zb); }); });
if (!vb.length) return null;
var wb = vb.map(function (yb) { return yb[0]; }), xb = vb.map(function (yb) { return yb[1]; });
return { x0: Math.min.apply(null, wb), x1: Math.max.apply(null, wb), z0: Math.min.apply(null, xb), z1: Math.max.apply(null, xb) };
}
function Za(rb, sb) {
var tb = Ya(rb, sb, true); if (!tb) return null;
var ub = { x0: tb.x0, x1: tb.x1, z0: tb.z0, z1: tb.z1 }, vb = rb.leitura || {}, wb = {}, xb = (i(vb.pavimentos)[sb.k] || {}).cota || 0, yb = (i(vb.pavimentos)[sb.k + 1] || {}).cota;
function zb(Bb, Cb) { if (!k(Bb) || !k(Cb)) return; if (Bb < ub.x0) ub.x0 = Bb; if (Bb > ub.x1) ub.x1 = Bb; if (Cb < ub.z0) ub.z0 = Cb; if (Cb > ub.z1) ub.z1 = Cb; }
i(rb.circuitos).forEach(function (Bb) { i(Bb.pontos).forEach(function (Cb) { wb[Cb] = 1; }); });
i(rb.pontos).forEach(function (Bb) { if ((Bb.pav || 0) === sb.k && Bb.caixaP && wb[Bb.id]) zb(Number(Bb.caixaP[0]), Number(Bb.caixaP[2])); });
if (rb.quadro && rb.quadro.p && (rb.quadro.y == null || Math.abs(rb.quadro.y - xb) < 1.5)) zb(Number(rb.quadro.p[0]), Number(rb.quadro.p[2]));
var Ab = (rb.grafo && rb.grafo.trechos) || {};
Object.keys(Ab).forEach(function (Bb) { var Cb = Ab[Bb]; if (!Cb || !Cb.p1 || !Cb.p2 || !K(rb, Bb, Cb, sb.k, xb, yb)) return; zb(Number(Cb.p1.x), Number(Cb.p1.z)); zb(Number(Cb.p2.x), Number(Cb.p2.z)); });
return ub;
}
function _a(rb, sb, tb, ub, vb) {
var wb = b("ArqDesenho", "./arqdesenho.js"), xb = sb.porParede || {}, yb = [], zb = {};
var Ab = i(sb.paredesPlanta && sb.paredesPlanta.length ? sb.paredesPlanta : Object.keys(xb).map(function (Gb) { return xb[Gb]; })).filter(function (Gb) { return (Gb.pav || 0) === tb.k && i(Gb.pts).length >= 3; });
var Bb = {}; Ab.forEach(function (Gb) { Bb[Gb.id] = Gb; });
var Cb = i(sb.vaos).filter(function (Gb) { return (Gb.pav || 0) === tb.k; }).map(function (Gb) {
var Hb = Bb[Gb.parede] || xb[Gb.parede]; if (!Hb || !k(Hb.cx) || !k(Hb.cz)) return null;
var Ib = Number(Hb.rotY) || 0, Jb = [Math.cos(Ib), -Math.sin(Ib)];
return { id: Gb.id, parede: Gb.parede, largura: Gb.largura, x: Hb.cx + Jb[0] * (Number(Gb.t) || 0), z: Hb.cz + Jb[1] * (Number(Gb.t) || 0) };
}).filter(Boolean);
var Db = Ab.filter(function (Gb) { return !Gb.arco; }), Eb = Ab.filter(function (Gb) { return !!Gb.arco; });
if (wb && wb.emendarParedes) { try { Db = wb.emendarParedes(Db); } catch (Gb) { } }
if (wb && wb.cortarParedesNosVaos) { try { Db = wb.cortarParedesNosVaos(Db, Cb, yb); } catch (Gb) { yb = []; } }
var Fb = Db.concat(Eb).map(function (Gb) { return i(Gb.pts).map(function (Hb) { return ub(Hb[0], Hb[1]); }); });
Fb.forEach(function (Gb) { rb.poli(Gb, "ELE-ARQ-PAR", true, U("ELE-ARQ-PAR")); });
Fb.forEach(function (Gb) { rb.cheio(Gb, vb || "#d9d9d9", U("ELE-ARQ")); });
i(sb.pilaresPlanta).filter(function (Gb) { return (Gb.pav || 0) === tb.k && i(Gb.pts).length >= 3; }).forEach(function (Gb) {
var Hb = Gb.pts.map(function (Ib) { return ub(Ib[0], Ib[1]); }); rb.cheio(Hb, "#8c8c8c", U("ELE-ARQ")); rb.poli(Hb, "ELE-ARQ", true, U("ELE-ARQ"));
});
yb.forEach(function (Gb) { zb[Gb.id] = 1; });
return zb;
}
function $a(rb) {
var sb = {}, tb = 0, ub = 0;
i(rb).forEach(function (vb) { var wb = Number(vb) || 0; if (wb) sb[wb] = (sb[wb] || 0) + 1; });
Object.keys(sb).map(Number).sort(function (vb, wb) { return vb - wb; }).forEach(function (vb) { if (sb[vb] > ub || (sb[vb] === ub && vb === 2.5)) { ub = sb[vb]; tb = vb; } });
return tb || 2.5;
}
function ab(rb, sb, tb, ub) {
ub = ub || {};
var vb = Q; Q = k(ub.tmin) ? ub.tmin : 0;
if (ub.etapas) {
var wb = Q;
ub.etapas.com = function (xb) { var yb = Q; Q = wb; try { return xb(); } finally { Q = yb; } };
}
try { return bb(rb, sb, tb, ub); } finally { Q = vb; }
}
function bb(rb, sb, tb, ub) {
var vb = d(), wb = sb.leitura || {}, xb = b("EleRegras", "./eleregras.js"), yb = Ea(sb, xb), zb = xb;
var Ab = Object.keys(wb.porParede || {}).map(function (tf) { return wb.porParede[tf]; }).filter(function (tf) { return (tf.pav || 0) === tb.k && i(tf.pts).length >= 3; });
var Bb = i(wb.ambientes).filter(function (tf) { return (tf.pav || 0) === tb.k; });
var Cb = ub.k, Db = ub.x0, Eb = ub.z0, Fb = ub.ox, Gb = ub.oy, Hb = ub.areaD, Ib = typeof ub.marca === "function" ? ub.marca : function () {}, Jb = !!ub.rapido;
var Kb = typeof ub.peca === "function" ? ub.peca : function () {};
function Lb(tf, uf) { return [Fb + (tf - Db) * Cb, Gb + (uf - Eb) * Cb]; }
Ib("arquitetura");
var Mb = ub.paredesArq ? _a(rb, wb, tb, Lb, ub.corParede) : null;
if (!Mb) Ab.forEach(function (tf) { var uf = tf.pts.map(function (vf) { return Lb(vf[0], vf[1]); }); rb.cheio(uf, "#a8a8a8", U("ELE-ARQ")); rb.poli(uf, "ELE-ARQ", true, U("ELE-ARQ")); });
Bb.forEach(function (tf) { if (tf.cls && tf.cls.grupo === "externa") rb.poli(i(tf.pts).map(function (uf) { return Lb(uf[0], uf[1]); }), "ELE-AREXT", true, U("ELE-AREXT")); });
i(wb.vaos).forEach(function (tf) {
if ((tf.pav || 0) !== tb.k) return;
var uf = (wb.porParede || {})[tf.parede]; if (!uf) return;
var vf = Number(uf.rotY) || 0, wf = [Math.cos(vf), -Math.sin(vf)], xf = [Math.sin(vf), Math.cos(vf)], yf = [uf.cx + wf[0] * tf.t, uf.cz + wf[1] * tf.t], zf = tf.largura / 2, Af = (uf.espessura || 0.15) / 2 + 0.005;
var Bf = [[yf[0] - wf[0] * zf - xf[0] * Af, yf[1] - wf[1] * zf - xf[1] * Af], [yf[0] + wf[0] * zf - xf[0] * Af, yf[1] + wf[1] * zf - xf[1] * Af], [yf[0] + wf[0] * zf + xf[0] * Af, yf[1] + wf[1] * zf + xf[1] * Af], [yf[0] - wf[0] * zf + xf[0] * Af, yf[1] - wf[1] * zf + xf[1] * Af]].map(function (Jf) { return Lb(Jf[0], Jf[1]); });
if (!Mb) rb.s.push('<polygon points="' + Bf.map(function (Jf) { return l(Jf[0]) + "," + l(Jf[1]); }).join(" ") + '" fill="#fff" stroke="none"/>');
else if (!Mb[tf.id]) rb.cheio(Bf, "#ffffff", U("ELE-ARQ"));
A(rb, Bf[0][0], Bf[0][1], Bf[3][0], Bf[3][1], "ELE-ARQ"); A(rb, Bf[1][0], Bf[1][1], Bf[2][0], Bf[2][1], "ELE-ARQ");
if (tf.tipo === "janela") A(rb, (Bf[0][0] + Bf[3][0]) / 2, (Bf[0][1] + Bf[3][1]) / 2, (Bf[1][0] + Bf[2][0]) / 2, (Bf[1][1] + Bf[2][1]) / 2, "ELE-ARQ");
else if (tf.tipo !== "vao" && !/correr/i.test(j(tf.famId)) && !tf.correr) {
var Cf = tf.abreFora ? 1 : -1, Df = tf.maoDireita ? 1 : -1;
function Qd(Jf, Kf) { return Lb(yf[0] + wf[0] * Jf + xf[0] * Kf, yf[1] + wf[1] * Jf + xf[1] * Kf); }
var Ef = Qd(Df * zf, 0), Ff = Qd(Df * zf, Cf * tf.largura), Gf = [];
A(rb, Ef[0], Ef[1], Ff[0], Ff[1], "ELE-ARQ");
for (var Hf = 0; Hf <= 14; Hf++) { var If = Hf / 14 * Math.PI / 2; Gf.push(Qd(Df * (zf - tf.largura * Math.sin(If)), Cf * tf.largura * Math.cos(If))); }
rb.poli(Gf, "ELE-ARQ", false, U("ELE-ARQ"));
}
});
var Nb = sb.grafo || {}, Ob = Nb.trechos || {}, Pb = (i(wb.pavimentos)[tb.k] || {}).cota || 0, Qb = (i(wb.pavimentos)[tb.k + 1] || {}).cota;
var Rb = Aa(sb, ub.estado), Sb = Rb.mapa, Tb = Ca(sb), Ub = {}, Vb = {}, Wb = {}, Xb = { el: 0, elp: 0, sb: 0, cond: 0, cp: 0, qd: 0 }, Yb = 0, Zb = 0;
i(sb.circuitos).forEach(function (tf) { Vb[tf.id] = tf; i(tf.pontos).forEach(function (uf) { Wb[uf] = tf.id; }); });
Object.keys(Ob).forEach(function (tf) {
var uf = Ob[tf]; if (!uf || !uf.p1 || !uf.p2) return;
if (!K(sb, tf, uf, tb.k, Pb, Qb)) return;
if (Math.abs(Number(uf.p1.x) - Number(uf.p2.x)) + Math.abs(Number(uf.p1.z) - Number(uf.p2.z)) < 0.02) Xb.sb++; else if (uf.aplicacao === "piso") Xb.elp++; else Xb.el++;
});
function _b(tf, uf) { return Math.sqrt(Math.pow(uf[0] - tf[0], 2) + Math.pow(uf[1] - tf[1], 2)); }
function $b(tf, uf, vf) { var wf = vf[0] - uf[0], xf = vf[1] - uf[1], yf = wf * wf + xf * xf || 1e-9, zf = Math.max(0, Math.min(1, ((tf[0] - uf[0]) * wf + (tf[1] - uf[1]) * xf) / yf)); return Math.hypot(tf[0] - (uf[0] + zf * wf), tf[1] - (uf[1] + zf * xf)); }
function ac(tf, uf) {
var vf = false;
for (var wf = 0, xf = uf.length - 1; wf < uf.length; xf = wf++) { var yf = uf[wf][0], zf = uf[wf][1], Af = uf[xf][0], Bf = uf[xf][1]; if (((zf > tf[1]) !== (Bf > tf[1])) && (tf[0] < (Af - yf) * (tf[1] - zf) / (Bf - zf) + yf)) vf = !vf; }
return vf;
}
function bc(tf, uf, vf) {
var wf = vf * vf * 1.01, xf = tf[0], yf = tf[1];
for (var zf = 0, Af = uf.length; zf < Af; zf++) {
var Bf = uf[zf], Cf = uf[(zf + 1) % Af], Df = Cf[0] - Bf[0], Ef = Cf[1] - Bf[1], Ff = Df * Df + Ef * Ef || 1e-9, Gf = ((xf - Bf[0]) * Df + (yf - Bf[1]) * Ef) / Ff; if (Gf < 0) Gf = 0; else if (Gf > 1) Gf = 1;
var Hf = xf - (Bf[0] + Gf * Df), If = yf - (Bf[1] + Gf * Ef); if (Hf * Hf + If * If < wf && Math.hypot(Hf, If) < vf) return true;
}
return false;
}
function cc(tf, uf) { var vf = 1e9; for (var wf = 0; wf < uf.length; wf++) vf = Math.min(vf, $b(tf, uf[wf], uf[(wf + 1) % uf.length])); return vf; }
var dc = [];
Ab.forEach(function (tf) { var uf = tf.pts; for (var vf = 0; vf < uf.length; vf++) { var wf = uf[vf], xf = uf[(vf + 1) % uf.length]; if (Math.abs(wf[0] - xf[0]) + Math.abs(wf[1] - xf[1]) > 0.05) dc.push([wf, xf, Number(tf.espessura) || 0.15]); } });
function ec(tf, uf, vf) {
var wf = null, xf = null, yf = 1e9;
Bb.forEach(function (zf) {
var Af = i(zf.pts); if (Af.length < 3) return;
if (ac([tf, uf], Af) && (!wf || zf.id === vf)) wf = zf;
var Bf = cc([tf, uf], Af); if (Bf < yf - 0.03 || (Math.abs(Bf - yf) <= 0.03 && zf.id === vf)) { yf = Bf; xf = zf; }
});
return wf || (yf < 0.4 ? xf : null);
}
function fc(tf, uf, vf, wf) {
var xf = null, yf = 1e9;
dc.forEach(function (zf) {
var Af = zf[1][0] - zf[0][0], Bf = zf[1][1] - zf[0][1], Cf = Af * Af + Bf * Bf, Df = Math.sqrt(Cf), Ef = Math.max(0, Math.min(1, ((tf - zf[0][0]) * Af + (uf - zf[0][1]) * Bf) / Cf));
var Ff = zf[0][0] + Ef * Af, Gf = zf[0][1] + Ef * Bf, Hf = Math.sqrt(Math.pow(tf - Ff, 2) + Math.pow(uf - Gf, 2));
if (Hf >= yf) return;
var If = -Bf / Df, Jf = Af / Df, Kf;
if (vf) { if (ac([Ff + If * 0.12, Gf + Jf * 0.12], vf.pts)) Kf = 1; else if (ac([Ff - If * 0.12, Gf - Jf * 0.12], vf.pts)) Kf = -1; else return; }
else { Kf = (If * (tf - Ff) + Jf * (uf - Gf)) >= 0 ? 1 : -1; if (wf) Kf = -Kf; }
yf = Hf; xf = { fx: Ff, fz: Gf, nx: If * Kf, nz: Jf * Kf, ed: zf, t: Ef * Df };
});
return xf && yf <= 0.25 ? xf : null;
}
function gc(tf) {
var uf = { F: 0, N: 0, PE: 0, R: 0 }, vf = false;
Object.keys(tf && tf.cond || {}).forEach(function (wf) { var xf = tf.cond[wf]; vf = true; uf.F = Math.max(uf.F, xf.F || 0); uf.N = Math.max(uf.N, xf.N || 0); uf.PE = Math.max(uf.PE, xf.PE || 0); uf.R = Math.max(uf.R, xf.R || 0); });
return vf ? uf : null;
}
function hc(tf, uf, vf, wf, xf, yf) { var zf = Math.cos(uf), Af = Math.sin(uf), Bf = (vf + wf) / 2, Cf = (xf + yf) / 2; return { t: "o", c: [tf[0] + Bf * zf - Cf * Af, tf[1] + Bf * Af + Cf * zf], u: [zf, Af], v: [-Af, zf], hu: (wf - vf) / 2, hv: (yf - xf) / 2 }; }
function ic(tf) { return tf.t === "c" ? tf.r : Math.sqrt(tf.hu * tf.hu + tf.hv * tf.hv); }
function jc(tf, uf, vf) {
if (uf.t === "c") return _b(tf, uf.c) < uf.r + vf;
var wf = tf[0] - uf.c[0], xf = tf[1] - uf.c[1], yf = uf.hu + uf.hv + vf;
if (wf > yf || wf < -yf || xf > yf || xf < -yf) return false;
return Math.abs(wf * uf.u[0] + xf * uf.u[1]) < uf.hu + vf && Math.abs(wf * uf.v[0] + xf * uf.v[1]) < uf.hv + vf;
}
function kc(tf, uf, vf) {
if (tf.t === "c") return tf.r + 0.3;
var wf = uf[0] - tf.c[0], xf = uf[1] - tf.c[1], yf = wf * tf.u[0] + xf * tf.u[1], zf = wf * tf.v[0] + xf * tf.v[1], Af = vf[0] * tf.u[0] + vf[1] * tf.u[1], Bf = vf[0] * tf.v[0] + vf[1] * tf.v[1], Cf = 1e9;
if (Math.abs(Af) > 1e-9) Cf = Math.min(Cf, ((Af > 0 ? tf.hu : -tf.hu) - yf) / Af);
if (Math.abs(Bf) > 1e-9) Cf = Math.min(Cf, ((Bf > 0 ? tf.hv : -tf.hv) - zf) / Bf);
return Math.max(0, Cf) + 0.3;
}
var lc = { F: 2, N: 2, PE: 2 };
var mc = [], nc = [], oc = {}, pc = {}, qc = {}, rc = {}, sc = [], tc = null;
var uc = {}; i(ub.estado && ub.estado.familias).forEach(function (tf) { if (tf && tf.id != null) uc[String(tf.id)] = tf; });
i(sb.pontos).forEach(function (tf) {
if ((tf.pav || 0) !== tb.k || !tf.caixaP || !Wb[tf.id]) return;
var uf = Wb[tf.id], vf = tf.caixaP[0], wf = tf.caixaP[2], xf = Lb(vf, wf), yf = ec(vf, wf, tf.amb), zf = Bb.filter(function (Pf) { return Pf.id === tf.amb; })[0];
var Af = k(tf.h) ? tf.h : 0.3, Bf = tf.kind === "luz" && !!uc[tf.id] && Ga.ehFita(uc[tf.id].famId), Cf = !Bf && tf.kind === "luz" && !!(zf && k(zf.pe) && k(tf.h) && Af < zf.pe - 0.3) && !!fc(vf, wf, yf);
var Df = tf.kind === "luz" && !zf && k(tf.h) && Af < 2.5 && Ab.some(function (Pf) { return i(Pf.pts).length >= 3 && ac([vf, wf], Pf.pts); }) && !!fc(vf, wf, null, true);
if (Df) Cf = true;
var Ef = { p: tf, cid: uf, am: yf, ambE: tf.amb || (yf ? yf.id : null), parede: Cf, fora: !!Df, nrm: [1, 0], ang: 0, caixa: false, t: 0, edge: -1, real: xf, piso: false };
(rc[uf] = rc[uf] || { amb: {} }).amb[Ef.ambE] = 1;
if (Bf) {
var Ff = uc[tf.id], Gf = j(Ff.inst && Ff.inst.Sanca), Hf = !Gf ? null : nc.filter(function (Pf) { return Pf.fitas && Pf.sanca === Gf && Pf.cid === uf; })[0];
if (Hf) { Hf.vaFita += Tb[tf.id] != null ? Tb[tf.id] : (k(tf.va) ? tf.va : 0); oc[tf.id] = oc[Hf.p.id]; return; }
Ef.fitas = Gf ? Object.keys(uc).map(function (Pf) { return uc[Pf]; }).filter(function (Pf) { return Ga.ehFita(Pf.famId) && j(Pf.inst && Pf.inst.Sanca) === Gf; }) : [Ff]; Ef.sanca = Gf; Ef.vaFita = Tb[tf.id] != null ? Tb[tf.id] : (k(tf.va) ? tf.va : 0);
}
if (tf.kind === "luz" && !Cf) {
var If = nc.filter(function (Pf) { return Pf.p.kind === "luz" && !Pf.parede && Pf.p.caixaP && Math.hypot(Pf.p.caixaP[0] - vf, Pf.p.caixaP[2] - wf) < 0.03 && Math.abs(Pf.p.caixaP[1] - tf.caixaP[1]) < 0.1; })[0];
if (If) { oc[tf.id] = oc[If.p.id]; mc.push([If.p.id, tf.id]); return; }
for (var Jf = 0; Jf < 6 && nc.some(function (Pf) { return Pf.p.kind === "luz" && !Pf.parede && Math.hypot(Pf.q[0] - xf[0], Pf.q[1] - xf[1]) < 8.6; }); Jf++) xf = [xf[0] + 12, xf[1]];
Ef.q = xf; Ef.o = xf; Ef.cen = xf; Ef.forma = { t: "c", c: xf, r: 4.2 };
}
else {
var Kf = Df ? fc(vf, wf, null, true) : fc(vf, wf, yf), Lf = tf.kind === "interruptor" ? 3.0 : 2.8;
if (Kf) { Ef.caixa = true; Ef.q = Lb(Kf.fx, Kf.fz); Ef.ang = Math.atan2(Kf.nz, Kf.nx); Ef.nrm = [Kf.nx, Kf.nz]; Ef.t = Kf.t; Ef.edge = dc.indexOf(Kf.ed); }
else Ef.q = [xf[0] - Lf, xf[1]];
Ef.o = Ef.caixa ? [Ef.q[0] - Ef.nrm[0] * 1.55, Ef.q[1] - Ef.nrm[1] * 1.55] : Ef.q; Ef.fim = Ef.caixa ? [Ef.q[0] - Ef.nrm[0] * 0.4, Ef.q[1] - Ef.nrm[1] * 0.4] : null;
Ef.cen = [Ef.o[0] + Ef.nrm[0] * Lf, Ef.o[1] + Ef.nrm[1] * Lf];
var Mf = Ef.caixa ? 0.45 : 1.1;
if (tf.kind === "luz") Ef.forma = hc(Ef.o, Ef.ang, Mf, 4.7, -2.8, 2.8);
else if (tf.kind === "interruptor") {
var Nf = Ja(tf).tipo;
var Of = Nf === "p" ? null : nc.filter(function (Pf) { return Pf.p.kind === "interruptor" && Ja(Pf.p).tipo === Nf && Pf.caixa === Ef.caixa && Pf.edge === Ef.edge && Math.hypot(Pf.p.caixaP[0] - vf, Pf.p.caixaP[2] - wf) < 0.15; })[0];
if (Of) { (Of.junto = Of.junto || []).push(Ef); oc[tf.id] = oc[Of.p.id]; return; }
Ef.forma = hc(Ef.o, Ef.ang, Mf, 6.2, -2.6, 2.6);
}
else if (tf.kind === "tue") Ef.forma = hc(Ef.o, Ef.ang, Mf, 5.4, -1.5, 1.5);
else { Ef.piso = /piso/.test(j(tf.famId)) || Af < 0.1; Ef.forma = hc(Ef.o, Ef.ang, Mf, Ef.piso ? 5.9 : 5.4, Ef.piso ? -2.1 : -1.9, Ef.piso ? 2.1 : 1.9); }
}
nc.push(Ef);
oc[tf.id] = { id: tf.id, c: Ef.cen, f: Ef.forma, R: ic(Ef.forma) + 1.2, circ: tf.kind === "luz" && !Cf, sm: Ef, fim: Ef.fim || null };
});
Bb.forEach(function (tf) {
var uf = i(sb.pontos).filter(function (xf) { return xf.kind === "luz" && xf.amb === tf.id && xf.caixaP && (xf.pav || 0) === tb.k; })[0];
if (uf && oc[uf.id]) pc[tf.id] = uf.id;
else { var vf = uf ? Lb(uf.caixaP[0], uf.caixaP[2]) : Lb(tf.cx, tf.cz), wf = "V:" + tf.id; oc[wf] = { id: wf, c: vf, f: { t: "c", c: vf, r: 0 }, R: 0, circ: false }; pc[tf.id] = wf; }
});
var vc = sb.quadro && sb.quadro.p && (sb.quadro.y == null || Math.abs(sb.quadro.y - Pb) < 1.5) ? fc(sb.quadro.p[0], sb.quadro.p[2], ec(sb.quadro.p[0], sb.quadro.p[2], sb.quadro.amb)) : null;
var wc = sb.quadro && sb.quadro.p && (sb.quadro.y == null || Math.abs(sb.quadro.y - Pb) < 1.5) ? (vc ? Lb(vc.fx, vc.fz) : Lb(sb.quadro.p[0], sb.quadro.p[2])) : null;
var xc = wc && vc ? [wc[0] + vc.nx * 3.2, wc[1] + vc.nz * 3.2] : wc;
if (xc) oc.QD = { id: "QD", c: xc, f: { t: "c", c: xc, r: 2.4 }, R: 4.8, circ: false, fim: vc ? [wc[0] + vc.nx * 0.3, wc[1] + vc.nz * 0.3] : null };
var yc = {};
function zc(tf, uf, vf) { var wf = {}, xf = {}; Object.keys(uf).forEach(function (yf) { xf[yf] = uf[yf]; }); wf[tf] = { c: xf, papel: vf }; return wf; }
function Ac(tf, uf) { Object.keys(uf).forEach(function (vf) { var wf = tf[vf] || (tf[vf] = { c: {}, papel: uf[vf].papel }); if (wf.papel !== uf[vf].papel) wf.papel = "misto"; Object.keys(uf[vf].c).forEach(function (xf) { wf.c[xf] = Math.max(wf.c[xf] || 0, uf[vf].c[xf]); }); }); }
function Bc(tf, uf, vf, wf) {
if (tf === uf || !oc[tf] || !oc[uf]) return;
var xf = tf < uf ? tf + "|" + uf : uf + "|" + tf, yf = yc[xf];
if (!yf) yf = yc[xf] = { a: tf, b: uf, circ: {}, dir: wf };
Ac(yf.circ, vf);
}
function Cc(tf) { var uf = {}; tf.forEach(function (vf) { Ac(uf, vf); }); return uf; }
function Dc(tf) {
var uf = Rb.modulos[tf.p.id] || [], vf = [];
i(sb.pontos).forEach(function (wf) { if (wf.kind === "luz" && (wf.pav || 0) === tb.k && oc[wf.id] && (oc[wf.id].sm ? oc[wf.id].sm.ambE : wf.amb) === tf.ambE && uf.indexOf(Sb[wf.id]) >= 0) vf.push(wf.id); });
return vf;
}
var Ec = [];
function Fc(tf) {
var uf = [-tf.nrm[1], tf.nrm[0]], vf = dc[tf.edge], wf = vf ? Math.hypot(vf[1][0] - vf[0][0], vf[1][1] - vf[0][1]) : 0, xf = oc[tf.p.id], yf = 0.6;
function zf(Jf, Kf) { return Jf ? [Jf[0] + Kf[0], Jf[1] + Kf[1]] : Jf; }
for (var Af = 0; Af < 6; Af++) {
var Bf = tf.forma, Cf = Ec.filter(function (Jf) {
if (Jf.edge !== tf.edge || !Jf.forma || Jf.forma.t !== "o") return false;
var Kf = Jf.forma, Lf = [Bf.c[0] - Kf.c[0], Bf.c[1] - Kf.c[1]];
return Math.abs(Lf[0] * uf[0] + Lf[1] * uf[1]) < Bf.hv + Kf.hv + yf - 1e-6 && Math.abs(Lf[0] * tf.nrm[0] + Lf[1] * tf.nrm[1]) < Bf.hu + Kf.hu;
})[0];
if (!Cf) break;
var Df = Cf.forma, Ef = (Bf.c[0] - Df.c[0]) * uf[0] + (Bf.c[1] - Df.c[1]) * uf[1], Ff = (tf.p.caixaP[0] - Cf.p.caixaP[0]) * uf[0] + (tf.p.caixaP[2] - Cf.p.caixaP[2]) * uf[1];
var Gf = Math.abs(Ef) > 1e-6 ? (Ef > 0 ? 1 : -1) : (Ff < 0 ? -1 : 1), Hf = Gf * (Bf.hv + Df.hv + yf) - Ef, If = [uf[0] * Hf, uf[1] * Hf];
tf.q = zf(tf.q, If); tf.o = zf(tf.o, If); tf.cen = zf(tf.cen, If); tf.fim = zf(tf.fim, If); Bf.c = zf(Bf.c, If);
if (wf > 0) tf.t += (If[0] * (vf[1][0] - vf[0][0]) + If[1] * (vf[1][1] - vf[0][1])) / wf / ub.k;
if (xf) { xf.c = tf.cen; xf.f = Bf; xf.fim = tf.fim || null; if (xf.disco) xf.disco.c = zf(xf.disco.c, If); }
}
Ec.push(tf);
}
nc.forEach(function (tf) {
var uf = tf.p, vf = pc[tf.ambE]; if (!vf) return;
if (uf.kind === "luz") { if (uf.id !== vf) Bc(vf, uf.id, zc(tf.cid, { N: 2, PE: 2, R: 1 }, "luz"), "b"); return; }
if (uf.kind === "interruptor") {
var wf = Dc(tf), xf = vf, yf = 1e9;
wf.forEach(function (Df) { var Ef = _b(oc[Df].c, tf.cen); if (Ef < yf) { yf = Ef; xf = Df; } });
tf.alvo = xf;
if (Ja(uf).nm === 1 && Ja(uf).tipo !== "p") {
var zf = oc[xf], Af = zf ? (zf.c[0] - tf.o[0]) * (-Math.sin(tf.ang)) + (zf.c[1] - tf.o[1]) * Math.cos(tf.ang) : 0;
tf.latFlip = Af < 0;
tf.forma = hc(tf.o, tf.ang, tf.caixa ? 0.45 : 1.1, 6.0, tf.latFlip ? -1.0 : -4.2, tf.latFlip ? 4.2 : 1.0); oc[uf.id].f = tf.forma;
var Bf = tf.latFlip ? 1 : -1; oc[uf.id].disco = { c: [tf.o[0] + Math.cos(tf.ang) * 4.2 - Math.sin(tf.ang) * 2.5 * Bf, tf.o[1] + Math.sin(tf.ang) * 4.2 + Math.cos(tf.ang) * 2.5 * Bf], r: 1.5 };
}
if (tf.caixa) Fc(tf);
Bc(xf, uf.id, zc(tf.cid, { F: 2, R: Ja(uf).tipo === "p" ? 2 : 1 }, "interruptor"), "b");
i(tf.junto).forEach(function (Df) {
var Ef = pc[Df.ambE] || xf, Ff = 1e9;
Dc(Df).forEach(function (Gf) { var Hf = _b(oc[Gf].c, tf.cen); if (Hf < Ff) { Ff = Hf; Ef = Gf; } });
if (Ef) Bc(Ef, uf.id, zc(Df.cid, { F: 2, R: 1 }, "interruptor"), "b");
});
return;
}
if (!tf.caixa) { Bc(vf, uf.id, zc(tf.cid, lc, "tomada"), "b"); return; }
var Cf = tf.ambE + "|" + tf.edge; (qc[Cf] = qc[Cf] || []).push(tf);
});
function Gc(tf) {
var uf = dc[tf.edge], vf = tf.forma; if (!uf || !vf || vf.t !== "o") return;
var wf = Lb(uf[0][0], uf[0][1]), xf = Lb(uf[1][0], uf[1][1]), yf = _b(wf, xf) || 1e-9, zf = [(xf[0] - wf[0]) / yf, (xf[1] - wf[1]) / yf], Af = (vf.c[0] - wf[0]) * zf[0] + (vf.c[1] - wf[1]) * zf[1];
var Bf = Ec.filter(function (Gf) { return Gf.edge === tf.edge && Gf.forma && Gf.forma.t === "o"; }).map(function (Gf) { return { s: (Gf.forma.c[0] - wf[0]) * zf[0] + (Gf.forma.c[1] - wf[1]) * zf[1], m: Gf.forma.hv + vf.hv }; });
function Cf(Gf, Hf) { return Bf.some(function (If) { return Math.abs(Gf - If.s) < If.m + Hf - 1e-6; }); }
if (Cf(Af, 0)) {
var Df = []; Bf.forEach(function (Gf) { [Gf.s + Gf.m + 0.6, Gf.s - Gf.m - 0.6].forEach(function (Hf) { if (Hf > vf.hv && Hf < yf - vf.hv && !Cf(Hf, 0.5)) Df.push(Hf); }); });
Df.sort(function (Gf, Hf) { return Math.abs(Gf - Af) - Math.abs(Hf - Af); });
if (Df.length && Math.abs(Df[0] - Af) < 12) {
var Ef = [zf[0] * (Df[0] - Af), zf[1] * (Df[0] - Af)], Ff = oc[tf.p.id]; ["q", "o", "cen", "fim"].forEach(function (Gf) { if (tf[Gf]) tf[Gf] = [tf[Gf][0] + Ef[0], tf[Gf][1] + Ef[1]]; });
vf.c = [vf.c[0] + Ef[0], vf.c[1] + Ef[1]]; tf.t += (Df[0] - Af) / ub.k; if (Ff) { Ff.c = tf.cen; Ff.f = vf; Ff.fim = tf.fim || null; }
}
}
Ec.push(tf);
}
nc.forEach(function (tf) { if (tf.caixa && tf.p.kind !== "interruptor") Gc(tf); });
Object.keys(qc).forEach(function (tf) {
var uf = qc[tf].sort(function (Cf, Df) { return Cf.t - Df.t; }), vf = pc[uf[0].ambE], wf = 0, xf = 1e9, yf = uf.map(function (Cf) { return zc(Cf.cid, lc, "tomada"); }), zf = uf.length;
uf.forEach(function (Cf, Df) { var Ef = _b(oc[vf].c, Cf.cen); if (Ef < xf) { xf = Ef; wf = Df; } });
Bc(vf, uf[wf].p.id, Cc(yf), "b");
for (var Af = wf - 1; Af >= 0; Af--) Bc(uf[Af + 1].p.id, uf[Af].p.id, Cc(yf.slice(0, Af + 1)), "b");
for (var Bf = wf + 1; Bf < zf; Bf++) Bc(uf[Bf - 1].p.id, uf[Bf].p.id, Cc(yf.slice(Bf)), "b");
});
Object.keys(rc).sort().forEach(function (tf) {
var uf = Object.keys(rc[tf].amb).filter(function (Af) { return pc[Af]; });
if (!uf.length) return;
var vf = xc || oc[pc[uf[0]]].c, wf = [], xf = uf.slice();
while (xf.length) { xf.sort(function (Af, Bf) { return _b(oc[pc[Af]].c, vf) - _b(oc[pc[Bf]].c, vf); }); var yf = xf.shift(); wf.push(yf); vf = oc[pc[yf]].c; }
if (xc) Bc("QD", pc[wf[0]], zc(tf, lc, "tronco"), "a");
for (var zf = 1; zf < wf.length; zf++) Bc(pc[wf[zf - 1]], pc[wf[zf]], zc(tf, lc, "tronco"), "a");
});
var Hc = [];
function Ic() {
var tf = b("EleTracado", "./eletracado.js"), uf = null; if (!tf || !tf.caminhos || !Object.keys(Ob).length) return null;
try { uf = tf.caminhos({ estado: ub.estado, analise: sb }); } catch (Cf) { return null; } if (!uf || !uf.ok || !uf.caminhos.length) return null;
var vf = {}, wf = {}, xf = {};
function yf(Cf) { var Df = oc[Cf]; return Df ? Df.id : null; }
function zf(Cf) {
if (Cf.tipo === "quadro") return oc.QD ? "QD" : null;
if (Cf.ponto != null) return yf(Cf.ponto);
return null;
}
function Af(Cf, Df, Ef) { if (!oc[Cf]) oc[Cf] = { id: Cf, c: Df, f: { t: "c", c: Df, r: Ef }, R: Ef + 0.6, circ: false }; return Cf; }
uf.caminhos.forEach(function (Cf) {
var Df = Cf.trechos.filter(function (Pf) { return Ob[Pf] && K(sb, Pf, Ob[Pf], tb.k, Pb, Qb); });
if (!Df.length) {
[Cf.de, Cf.para].forEach(function (Pf) {
var Qf = Pf.ponto != null ? yf(Pf.ponto) : null, Rf = Qf && oc[Qf].sm; if (!Rf || xf[Qf]) return; xf[Qf] = 1;
var Sf = Rf.caixa ? [Rf.q[0] - Rf.nrm[0] * 2.7, Rf.q[1] - Rf.nrm[1] * 2.7] : [Rf.q[0] + ic(Rf.forma) + 1.5, Rf.q[1]], Tf = Pf === Cf.de ? Cf.para : Cf.de;
Hc.push({ id: "SB:" + Hc.length, c: Sf, sobe: Tf.y > Pf.y, junto: true });
});
return;
}
var Ef = Df.some(function (Pf) { return Math.max(Number(Ob[Pf].p1.y), Number(Ob[Pf].p2.y)) < Pb - 0.25; });
if (Ef && [Cf.de, Cf.para].every(function (Pf) { return Pf.ponto == null; })) return;
var Ff = Df.length === Cf.trechos.length, Gf = zf(Cf.de), Hf = zf(Cf.para);
function If(Pf, Qf) {
if (Ff && Pf.tipo !== "quadro" && Pf.ponto == null) return Af("CX:" + (Pf.id || (Pf.x.toFixed(2) + "," + Pf.z.toFixed(2))), Lb(Pf.x, Pf.z), Pf.id ? 1.6 : 0.3);
if (Ff) return null;
var Rf = Ob[Qf ? Df[0] : Df[Df.length - 1]], Sf = [Rf.p1, Rf.p2].sort(function (Vf, Wf) { return Math.hypot(Vf.x - Pf.x, Vf.z - Pf.z) + Math.abs(Vf.y - Pf.y) - Math.hypot(Wf.x - Pf.x, Wf.z - Pf.z) - Math.abs(Wf.y - Pf.y); })[0], Tf = Lb(Number(Sf.x), Number(Sf.z));
var Uf = Hc.filter(function (Vf) { return !Vf.junto && _b(Vf.c, Tf) < 2.4; })[0];
if (!Uf) { Uf = { id: "SB:" + Hc.length, c: Tf, sobe: Pf.y > Number(Sf.y) }; Hc.push(Uf); Af(Uf.id, Tf, 0.9); }
return Uf.id;
}
Gf = Gf || If(Cf.de, true); Hf = Hf || If(Cf.para, false); if (!Gf || !Hf || Gf === Hf) return;
var Jf = {}; Cf.circuitos.forEach(function (Pf) {
var Qf = { F: 0, N: 0, PE: 0, R: 0 }, Rf = false, Sf = (Vb[Pf] && Vb[Pf].cond) || {};
Df.forEach(function (Tf) { if (!Sf[Tf]) return; Rf = true; Object.keys(Qf).forEach(function (Uf) { Qf[Uf] = Math.max(Qf[Uf], Sf[Tf][Uf] || 0); }); });
if (Rf) Jf[Pf] = { c: Qf, papel: "real" };
});
var Kf = [Gf].concat(Ff ? Cf.passagem.map(function (Pf) { return Af("CX:" + Pf.id, Lb(Pf.x, Pf.z), 1.6); }) : [], [Hf]);
for (var Lf = 0; Lf + 1 < Kf.length; Lf++) {
var Mf = Kf[Lf], Nf = Kf[Lf + 1], Of = Mf < Nf ? Mf + "|" + Nf : Nf + "|" + Mf; if (Mf === Nf) continue; wf[Of] = (wf[Of] || 0) + 1; xf[Mf] = xf[Nf] = 1;
vf[wf[Of] > 1 ? Of + "#" + wf[Of] : Of] = { a: Mf, b: Nf, circ: Jf, dir: "a", par: wf[Of], onde: Cf.onde === "parede" ? "par" : Cf.onde, dn: Cf.dn, trechos: Df };
}
});
Object.keys(vf).forEach(function (Cf) { vf[Cf].pares = wf[Cf.split("#")[0]]; });
var Bf = nc.filter(function (Cf) { return oc[Cf.p.id] && !xf[oc[Cf.p.id].id]; });
if (!nc.length || Bf.length > nc.length / 2) { Hc.length = 0; Object.keys(oc).forEach(function (Cf) { if (/^(CX|SB):/.test(Cf)) delete oc[Cf]; }); return null; }
return { edges: vf, falta: Bf.map(function (Cf) { return Cf.p.id; }) };
}
var Jc = Ic(); if (Jc) yc = Jc.edges;
for (var Kc = 0, Lc = !Jc; Lc && Kc < 10; Kc++) {
Lc = false;
Object.keys(yc).forEach(function (tf) {
var uf = yc[tf]; if (!uf) return;
var vf = oc[uf.a], wf = oc[uf.b], xf = _b(vf.c, wf.c), yf = null, zf = 1e9; if (xf < 1e-6) return;
var Af = (wf.c[0] - vf.c[0]) / xf, Bf = (wf.c[1] - vf.c[1]) / xf;
Object.keys(oc).forEach(function (Cf) {
if (Cf === uf.a || Cf === uf.b) return;
var Df = oc[Cf], Ef = (Df.c[0] - vf.c[0]) * Af + (Df.c[1] - vf.c[1]) * Bf, Ff = Math.abs(-(Df.c[0] - vf.c[0]) * Bf + (Df.c[1] - vf.c[1]) * Af);
if (Ef > 1 && Ef < xf - 1 && Ff < (Df.circ ? Df.R : 6.0) && Ef < zf) { zf = Ef; yf = Cf; }
});
if (!yf) return;
delete yc[tf]; Bc(uf.a, yf, uf.circ, uf.dir); Bc(yf, uf.b, uf.circ, uf.dir); Lc = true;
});
Object.keys(oc).forEach(function (tf) {
var uf = Object.keys(yc).filter(function (Kf) { return yc[Kf].a === tf || yc[Kf].b === tf; });
for (var vf = 0; vf < uf.length; vf++) for (var wf = vf + 1; wf < uf.length; wf++) {
var xf = yc[uf[vf]], yf = yc[uf[wf]], zf = uf[wf]; if (!xf || !yf) continue;
var Af = xf.a === tf ? xf.b : xf.a, Bf = yf.a === tf ? yf.b : yf.a, Cf = oc[tf].c, Df = oc[Af].c, Ef = oc[Bf].c;
var Ff = _b(Cf, Df), Gf = _b(Cf, Ef); if (Ff < 1e-6 || Gf < 1e-6) continue;
if (Ff > Gf) { var Hf = xf; xf = yf; yf = Hf; Hf = Af; Af = Bf; Bf = Hf; zf = uf[vf]; Hf = Ff; Ff = Gf; Gf = Hf; }
var If = ((Df[0] - Cf[0]) * (Ef[0] - Cf[0]) + (Df[1] - Cf[1]) * (Ef[1] - Cf[1])) / (Ff * Gf);
if (If < Math.cos(24 * Math.PI / 180) || Af === Bf) continue;
var Jf = yf.dir === "a" ? yf.a : yf.b;
delete yc[zf]; Bc(Af, Bf, yf.circ, Jf === Bf ? "b" : "a"); Lc = true;
}
});
}
var Mc = Object.keys(oc).filter(function (tf) { return oc[tf].R > 0; }).map(function (tf) { return { id: tf, c: oc[tf].c, R: oc[tf].R }; });
function Nc(tf, uf, vf, wf, xf) {
if (vf > 3) return [tf, uf];
for (var yf = 0; yf < Mc.length; yf++) {
var zf = Mc[yf];
if (zf.id === wf || zf.id === xf) continue;
if ($b(zf.c, tf, uf) < zf.R - 0.35) {
var Af = uf[0] - tf[0], Bf = uf[1] - tf[1], Cf = Math.hypot(Af, Bf) || 1, Df = Af / Cf, Ef = Bf / Cf, Ff = -Ef, Gf = Df;
var Hf = (zf.c[0] - tf[0]) * Df + (zf.c[1] - tf[1]) * Ef, If = tf[0] + Df * Hf, Jf = tf[1] + Ef * Hf, Kf = ((zf.c[0] - If) * Ff + (zf.c[1] - Jf) * Gf) > 0 ? -1 : 1;
var Lf = [If + Kf * Ff * (zf.R + 0.8), Jf + Kf * Gf * (zf.R + 0.8)], Mf = Nc(tf, Lf, vf + 1, wf, xf), Nf = Nc(Lf, uf, vf + 1, wf, xf);
return Mf.concat(Nf.slice(1));
}
}
return [tf, uf];
}
function Oc(tf, uf, vf) {
var wf = null; try { wf = Vc(Nc(uf, vf, 0, tf.a, tf.b)); } catch (Ef) { return null; }
if (!wf || wf.length < 2) return null;
for (var xf = 0; xf < 50; xf++) {
var yf = false;
for (var zf = 0; zf + 1 < wf.length && !yf; zf++) for (var Af = zf + 2; Af + 1 < wf.length && !yf; Af++) {
var Bf = Qc(wf[zf], wf[zf + 1], wf[Af], wf[Af + 1]); if (!Bf) continue;
wf = wf.slice(0, zf + 1).concat([Bf], wf.slice(Af + 1)); yf = true;
}
if (!yf) break;
}
var Cf = 0; for (var Df = 0; Df + 1 < wf.length; Df++) Cf += _b(wf[Df], wf[Df + 1]);
return Cf > 4 * _b(uf, vf) ? null : wf;
}
function Pc(tf, uf, vf) {
var wf = _b(uf, vf) || 1e-9, xf = (vf[0] - uf[0]) / wf, yf = (vf[1] - uf[1]) / wf, zf, Af;
for (zf = 0; zf + 1 < tf.length; zf++) if ((tf[zf + 1][0] - tf[zf][0]) * xf + (tf[zf + 1][1] - tf[zf][1]) * yf < -0.05) return false;
for (zf = 0; zf + 1 < tf.length; zf++) for (Af = zf + 2; Af + 1 < tf.length; Af++) if (Qc(tf[zf], tf[zf + 1], tf[Af], tf[Af + 1])) return false;
return true;
}
function Qc(tf, uf, vf, wf) {
var xf = [uf[0] - tf[0], uf[1] - tf[1]], yf = [wf[0] - vf[0], wf[1] - vf[1]], zf = xf[0] * yf[1] - xf[1] * yf[0]; if (Math.abs(zf) < 1e-12) return null;
var Af = ((vf[0] - tf[0]) * yf[1] - (vf[1] - tf[1]) * yf[0]) / zf, Bf = ((vf[0] - tf[0]) * xf[1] - (vf[1] - tf[1]) * xf[0]) / zf;
return Af > 1e-6 && Af < 1 - 1e-6 && Bf > 1e-6 && Bf < 1 - 1e-6 ? [tf[0] + Af * xf[0], tf[1] + Af * xf[1]] : null;
}
function Rc(tf, uf, vf, wf) { function xf(yf, zf, Af) { return (zf[0] - yf[0]) * (Af[1] - yf[1]) - (zf[1] - yf[1]) * (Af[0] - yf[0]); } return xf(tf, uf, vf) * xf(tf, uf, wf) < 0 && xf(vf, wf, tf) * xf(vf, wf, uf) < 0; }
function Sc(tf, uf) {
var vf = Object.keys(_c);
for (var wf = 0; wf < vf.length; wf++) {
var xf = yc[vf[wf]]; if (xf === tf) continue;
var yf = xf.a === tf.a || xf.b === tf.a ? tf.a : (xf.a === tf.b || xf.b === tf.b ? tf.b : null); if (!yf) continue;
var zf = oc[yf].c, Af = uf.filter(function (Ef) { return _b(Ef, zf) <= 9; }), Bf = _c[vf[wf]].s;
for (var Cf = 0; Cf + 1 < Af.length; Cf++) for (var Df = 0; Df < Bf.length; Df++) if (_b(Bf[Df].a, zf) <= 9 && _b(Bf[Df].b, zf) <= 9 && Rc(Af[Cf], Af[Cf + 1], Bf[Df].a, Bf[Df].b)) return true;
}
return false;
}
function Tc(tf, uf, vf) {
var wf = _b(uf, vf), xf = (vf[0] - uf[0]) / wf, yf = (vf[1] - uf[1]) / wf, zf = Math.max(10, Math.min(28, Math.ceil(wf / 2.2))), Af = null, Bf = 1e9, Cf = ad(uf, vf, 0.25);
[0.06, -0.06, 0.03, -0.03, 0.09, -0.09, 0.12, -0.12, 0.15, -0.15, 0.18, -0.18, 0.25, -0.25].forEach(function (Df) {
var Ef = [(uf[0] + vf[0]) / 2 - yf * 2 * Df * wf, (uf[1] + vf[1]) / 2 + xf * 2 * Df * wf], Ff = [], Gf = 0;
for (var Hf = 0; Hf <= zf; Hf++) { var If = Hf / zf; Ff.push([(1 - If) * (1 - If) * uf[0] + 2 * (1 - If) * If * Ef[0] + If * If * vf[0], (1 - If) * (1 - If) * uf[1] + 2 * (1 - If) * If * Ef[1] + If * If * vf[1]]); }
Ff.forEach(function (Kf, Lf) { if (Lf < 2 || Lf > Ff.length - 3) return; Cf.forEach(function (Mf) { var Nf = oc[Mf]; if (Nf.disco && _b(Kf, Nf.disco.c) < Nf.disco.r + 0.8) Gf++; if (Mf !== tf.a && Mf !== tf.b && Nf.R > 0 && jc(Kf, Nf.f, 0.4)) Gf++; }); });
var Jf = Gf; if (Sc(tf, Ff)) Gf += 3;
Gf += Math.abs(Df) * 4 + Math.min(2.5, $c(tf, Ff) * 0.15);
if (Gf < Bf) { Bf = Gf; Af = Ff; Af.livre = Jf < 1; }
});
return Af;
}
function Uc(tf, uf, vf) {
var wf = _b(uf, vf), xf = (vf[0] - uf[0]) / wf, yf = (vf[1] - uf[1]) / wf, zf = Math.max(14, Math.min(36, Math.ceil(wf / 2))), Af = null, Bf = 1e9, Cf = null, Df = 1e9, Ef = [-0.45, -0.3, -0.18, -0.08, 0.08, 0.18, 0.3, 0.45], Ff = ad(uf, vf, 0.45);
Ef.forEach(function (Gf) { Ef.forEach(function (Hf) {
var If = [uf[0] + xf * wf * 0.33 - yf * Gf * wf, uf[1] + yf * wf * 0.33 + xf * Gf * wf], Jf = [uf[0] + xf * wf * 0.67 - yf * Hf * wf, uf[1] + yf * wf * 0.67 + xf * Hf * wf], Kf = [], Lf = true, Mf;
for (Mf = 0; Mf <= zf; Mf++) { var Nf = Mf / zf, Of = 1 - Nf; Kf.push([Of * Of * Of * uf[0] + 3 * Of * Of * Nf * If[0] + 3 * Of * Nf * Nf * Jf[0] + Nf * Nf * Nf * vf[0], Of * Of * Of * uf[1] + 3 * Of * Of * Nf * If[1] + 3 * Of * Nf * Nf * Jf[1] + Nf * Nf * Nf * vf[1]]); }
for (Mf = 2; Mf < Kf.length - 2 && Lf; Mf++) Ff.forEach(function (Qf) { var Rf = oc[Qf]; if (!Lf) return; if (Rf.disco && _b(Kf[Mf], Rf.disco.c) < Rf.disco.r + 0.6) Lf = false; if (Qf !== tf.a && Qf !== tf.b && jc(Kf[Mf], Rf.f, 0.4)) Lf = false; });
if (!Lf) return;
var Pf = (Math.abs(Gf) + Math.abs(Hf)) * 6 + Math.abs(Gf - Hf) * 6 + $c(tf, Kf) * 0.8; if (Pf < Bf) { Bf = Pf; Af = Kf; }
if (Gf * Hf > 0 && Pf < Df && !Sc(tf, Kf)) { Df = Pf; Cf = Kf; }
}); });
return Af && Cf && Sc(tf, Af) ? Cf : Af;
}
function Vc(tf) {
if (tf.length < 3) return tf;
for (var uf = 0; uf < 2; uf++) {
var vf = [tf[0]];
for (var wf = 0; wf + 1 < tf.length; wf++) { var xf = tf[wf], yf = tf[wf + 1]; vf.push([0.75 * xf[0] + 0.25 * yf[0], 0.75 * xf[1] + 0.25 * yf[1]], [0.25 * xf[0] + 0.75 * yf[0], 0.25 * xf[1] + 0.75 * yf[1]]); }
vf.push(tf[tf.length - 1]); tf = vf;
}
return tf;
}
var Wc = { legs: [], simbolos: [], numeros: [], paredes: [], ambs: {}, k: Cb, semMarca: 0, semIdent: [], setas: 0, nTrechos: 0, ints: [], semChamada: [], marcas: [], chamadas: [], naLinha: [], nos: {}, paredesPoly: Ab.map(function (tf) { return tf.pts.map(function (uf) { return Lb(uf[0], uf[1]); }); }), coincidentes: mc, esquematica: !Jc, semEletroduto: Jc ? Jc.falta : [] }, Xc = [], Yc = [];
dc.forEach(function (tf) { Wc.paredes.push([Lb(tf[0][0], tf[0][1]), Lb(tf[1][0], tf[1][1])]); }); Bb.forEach(function (tf) { Wc.ambs[tf.id] = i(tf.pts).map(function (uf) { return Lb(uf[0], uf[1]); }); });
Object.keys(oc).forEach(function (tf) { Wc.nos[tf] = oc[tf].c; });
var Zc = {};
Object.keys(yc).forEach(function (tf) { var uf = yc[tf]; Zc[uf.a] = (Zc[uf.a] || 0) + 1; Zc[uf.b] = (Zc[uf.b] || 0) + 1; });
var _c = {};
function $c(tf, uf, vf) {
var wf = 1e9, xf = -1e9, yf = 1e9, zf = -1e9, Af = 0, Bf, Cf = [], Df = Object.keys(_c); if (vf == null) vf = 1e9;
for (Bf = 0; Bf < uf.length; Bf++) { var Ef = uf[Bf]; if (Ef[0] < wf) wf = Ef[0]; if (Ef[0] > xf) xf = Ef[0]; if (Ef[1] < yf) yf = Ef[1]; if (Ef[1] > zf) zf = Ef[1]; }
for (Bf = 0; Bf + 1 < uf.length; Bf++) { var Ff = uf[Bf], Gf = uf[Bf + 1][0] - Ff[0], Hf = uf[Bf + 1][1] - Ff[1], If = Math.sqrt(Gf * Gf + Hf * Hf); if (If > 1e-6) Cf.push({ a: Ff, b: uf[Bf + 1], ux: Gf / If, uy: Hf / If, L: If, mx: Ff[0] + Gf / 2, my: Ff[1] + Hf / 2 }); }
for (var Jf = 0; Jf < Df.length && Af < vf; Jf++) {
var Kf = _c[Df[Jf]], Lf = yc[Df[Jf]]; if (Lf === tf || Kf.x1 < wf - 2.4 || Kf.x0 > xf + 2.4 || Kf.y1 < yf - 2.4 || Kf.y0 > zf + 2.4) continue;
var Mf = Lf.a === tf.a || Lf.b === tf.a ? tf.a : (Lf.a === tf.b || Lf.b === tf.b ? tf.b : null), Nf = Mf && oc[Mf].c, Of = Nf && (Zc[Mf] || 0) >= 8 ? 10 : 7, Pf = 0;
for (var Qf = 0; Qf < Kf.s.length; Qf++) {
var Rf = Kf.s[Qf]; if (Rf.mx + Rf.L / 2 < wf - 2.4 || Rf.mx - Rf.L / 2 > xf + 2.4 || Rf.my + Rf.L / 2 < yf - 2.4 || Rf.my - Rf.L / 2 > zf + 2.4) continue;
for (Bf = 0; Bf < Cf.length; Bf++) {
var Sf = Cf[Bf], Tf = (Sf.L + Rf.L) / 2 + 2.4, Uf = Rf.mx - Sf.mx, Vf = Rf.my - Sf.my; if (Uf > Tf || Uf < -Tf || Vf > Tf || Vf < -Tf) continue;
var Wf = Nf ? Math.sqrt((Sf.mx - Nf[0]) * (Sf.mx - Nf[0]) + (Sf.my - Nf[1]) * (Sf.my - Nf[1])) : 1e9;
if (Nf && Wf - Sf.L / 2 <= 9.5 && Rc(Sf.a, Sf.b, Rf.a, Rf.b)) Af += 6;
if (Math.abs(Sf.ux * Rf.uy - Sf.uy * Rf.ux) > 0.18 || Wf < Of) continue;
var Xf = (Rf.a[0] - Sf.a[0]) * Sf.ux + (Rf.a[1] - Sf.a[1]) * Sf.uy, Yf = (Rf.b[0] - Sf.a[0]) * Sf.ux + (Rf.b[1] - Sf.a[1]) * Sf.uy, Zf = Math.min(Sf.L, Math.max(Xf, Yf)) - Math.max(0, Math.min(Xf, Yf)); if (Zf <= 0) continue;
var _f = Math.abs((Rf.a[1] - Sf.a[1]) * Sf.ux - (Rf.a[0] - Sf.a[0]) * Sf.uy), $f = Math.abs((Rf.b[1] - Sf.a[1]) * Sf.ux - (Rf.b[0] - Sf.a[0]) * Sf.uy);
if (Math.min(_f, $f) < 1.4 && Math.max(_f, $f) < 2.4) Pf += Zf;
}
}
if (Pf > 2) Af += Pf;
}
return Af;
}
function ad(tf, uf, vf) {
var wf = vf * _b(tf, uf) + 9, xf = Math.min(tf[0], uf[0]) - wf, yf = Math.max(tf[0], uf[0]) + wf, zf = Math.min(tf[1], uf[1]) - wf, Af = Math.max(tf[1], uf[1]) + wf;
return Object.keys(oc).filter(function (Bf) { var Cf = oc[Bf]; if (!(Cf.R > 0)) return false; var Df = Cf.f.c || Cf.c; return Df[0] > xf && Df[0] < yf && Df[1] > zf && Df[1] < Af; });
}
function bd(tf, uf, vf, wf, xf) {
var yf = _b(uf, vf), zf = (vf[0] - uf[0]) / yf, Af = (vf[1] - uf[1]) / yf, Bf = -Af, Cf = zf, Df = Zc[tf.a] || 0, Ef = Zc[tf.b] || 0, Ff = Df > Ef || (Df === Ef && tf.a < tf.b), Gf = Ff ? 1 : -1;
if (tf.pares > 1) { Gf = (tf.par % 2 ? 1 : -1) * (tf.a < tf.b ? 1 : -1); xf = null; }
if (xf) Gf = (Bf * xf[0] + Cf * xf[1]) >= 0 ? 1 : -1;
var Hf = Math.max(10, Math.min(48, Math.ceil(yf / 2))), If = tf.pares > 1 ? (tf.par > 2 ? [0.18, 0.15] : [0.09, 0.07, 0.12, 0.05]) : [0.09, 0.07, 0.05, 0.03, 0.02, 0.12, 0.08, 0.06, 0.04, 0.1, 0.11, 0.13], Jf = null, Kf = 1e9, Lf = ad(uf, vf, 0.2);
for (var Mf = 0; Mf < If.length; Mf++) for (var Nf = 0; Nf < (xf || tf.pares > 1 ? 1 : 2); Nf++) {
var Of = Nf ? -Gf : Gf, Pf = [(uf[0] + vf[0]) / 2 + Bf * Of * 2 * If[Mf] * yf, (uf[1] + vf[1]) / 2 + Cf * Of * 2 * If[Mf] * yf], Qf = [], Rf = true;
for (var Sf = 0; Sf <= Hf; Sf++) { var Tf = Sf / Hf; Qf.push([(1 - Tf) * (1 - Tf) * uf[0] + 2 * (1 - Tf) * Tf * Pf[0] + Tf * Tf * vf[0], (1 - Tf) * (1 - Tf) * uf[1] + 2 * (1 - Tf) * Tf * Pf[1] + Tf * Tf * vf[1]]); }
for (var Uf = 0; Uf < Qf.length && Rf; Uf++) Lf.forEach(function (Wf) {
var Xf = oc[Wf]; if (!Rf || !(Xf.R > 0)) return;
if (Wf === tf.a || Wf === tf.b) { if (!Xf.fim && Uf > 1 && Uf < Qf.length - 2 && jc(Qf[Uf], Xf.f, -0.3)) Rf = false; if (Xf.disco && _b(Qf[Uf], Xf.disco.c) < Xf.disco.r + 0.8) Rf = false; }
else if (jc(Qf[Uf], Xf.f, wf)) Rf = false;
});
if (!Rf) continue;
var Vf = $c(tf, Qf, Kf); if (Vf === 0) return Qf;
if (Vf < Kf) { Kf = Vf; Jf = Qf; }
}
return Jf;
}
function cd(tf, uf) { uf = Math.max(0, Math.min(tf.L, uf)); var vf = 1; while (vf < tf.pts.length - 1 && tf.cum[vf] < uf) vf++; var wf = (tf.cum[vf] - tf.cum[vf - 1]) || 1e-9, xf = (uf - tf.cum[vf - 1]) / wf; return [tf.pts[vf - 1][0] + (tf.pts[vf][0] - tf.pts[vf - 1][0]) * xf, tf.pts[vf - 1][1] + (tf.pts[vf][1] - tf.pts[vf - 1][1]) * xf]; }
function dd(tf, uf) { var vf = cd(tf, uf - 0.8), wf = cd(tf, uf + 0.8), xf = _b(vf, wf) || 1; return { p: cd(tf, uf), u: [(wf[0] - vf[0]) / xf, (wf[1] - vf[1]) / xf] }; }
var ed = [];
Object.keys(Ob).forEach(function (tf) {
var uf = Ob[tf]; if (!uf || !uf.p1 || !uf.p2 || !K(sb, tf, uf, tb.k, Pb, Qb)) return;
if (Math.abs(Number(uf.p2.x) - Number(uf.p1.x)) + Math.abs(Number(uf.p2.z) - Number(uf.p1.z)) < 0.05) return;
ed.push({ a: [Number(uf.p1.x), Number(uf.p1.z)], b: [Number(uf.p2.x), Number(uf.p2.z)], y: Number(uf.p1.y), apl: uf.aplicacao === "piso" ? "piso" : (uf.aplicacao === "parede" ? "par" : "teto") });
});
function fd(tf) { return [Db + (tf[0] - Fb) / Cb, Eb + (tf[1] - Gb) / Cb]; }
function gd(tf, uf, vf) { var wf = vf[0] - uf[0], xf = vf[1] - uf[1], yf = wf * wf + xf * xf || 1e-9, zf = Math.max(0, Math.min(1, ((tf[0] - uf[0]) * wf + (tf[1] - uf[1]) * xf) / yf)); return Math.hypot(tf[0] - (uf[0] + zf * wf), tf[1] - (uf[1] + zf * xf)); }
function hd(tf, uf, vf) {
var wf = { teto: 0, par: 0, piso: 0 }, xf = fd(tf), yf = fd(uf), zf = 0;
if (ed.length) for (var Af = 0; Af <= 8; Af++) {
var Bf = [xf[0] + (yf[0] - xf[0]) * Af / 8, xf[1] + (yf[1] - xf[1]) * Af / 8], Cf = 0.5, Df = null;
ed.forEach(function (Ef) { var Ff = gd(Bf, Ef.a, Ef.b); if (Ff < Cf) { Cf = Ff; Df = Ef.apl; } });
if (Df) { wf[Df]++; zf++; }
}
if (!zf) return "teto";
return wf.piso > wf.teto ? "piso" : "teto";
}
var id = ed.filter(function (tf) { return tf.apl === "par"; });
function jd(tf, uf, vf) { return Math.hypot(tf.a[0] - uf[0], tf.a[1] - uf[1]) <= vf ? tf.b : (Math.hypot(tf.b[0] - uf[0], tf.b[1] - uf[1]) <= vf ? tf.a : null); }
function kd(tf) {
if (!tf || !tf.caixa || !tf.p.caixaP) return [];
var uf = tf.p.caixaP, vf = [[uf[0], uf[2], 0]], wf = {}, xf = [];
while (vf.length) {
var yf = vf.shift();
for (var zf = 0; zf < id.length; zf++) {
if (wf[zf] || Math.abs(id[zf].y - uf[1]) > 0.25) continue;
var Af = jd(id[zf], yf, yf[2] ? 0.04 : 0.12); if (!Af) continue;
wf[zf] = 1; var Bf = [Af[0], Af[1], 1]; vf.push(Bf); xf.push(Bf);
}
}
return xf;
}
function ld(tf, uf) { return tf.some(function (vf) { return Math.hypot(vf[0] - uf[0], vf[1] - uf[2]) <= 0.12; }); }
var md = 2.0;
function nd(tf, uf, vf) {
var wf = dc[tf.edge] ? Math.min(0.25, dc[tf.edge][2]) : 0.15, xf = vf ? Math.min(wf / 2 * Cb, Math.max(0.5, (wf * Cb - md) / 2)) : wf / 2 * Cb;
var yf = (uf[0] - tf.q[0]) * tf.nrm[0] + (uf[1] - tf.q[1]) * tf.nrm[1] + xf;
return [uf[0] - tf.nrm[0] * yf, uf[1] - tf.nrm[1] * yf];
}
var od = {};
var pd = k(ub.secaoPadrao) ? ub.secaoPadrao : $a(i(sb.circuitos).map(function (tf) { return tf.dim && tf.dim.secao; }));
function qd(tf, uf) {
var vf = tf.sm; if (!vf || !vf.caixa || !tf.fim || od[tf.id] || vf.edge < 0) return null;
var wf = kd(vf); if (!wf.length) return null;
if (nc.some(function (Gf) { return Gf !== vf && Gf.caixa && Gf.p.caixaP && ld(wf, Gf.p.caixaP); })) return null;
var xf = dc[vf.edge], yf = xf[1][0] - xf[0][0], zf = xf[1][1] - xf[0][1], Af = Math.hypot(yf, zf) || 1, Bf = null, Cf = 0.15;
wf.forEach(function (Gf) { var Hf = Math.abs((Gf[0] - vf.p.caixaP[0]) * yf + (Gf[1] - vf.p.caixaP[2]) * zf) / Af; if (Hf > Cf) { Cf = Hf; Bf = Gf; } });
if (!Bf) return null;
var Df = nd(vf, tf.fim, uf), Ef = Lb(Bf[0], Bf[1]), Ff = (Ef[0] - Df[0]) * yf / Af + (Ef[1] - Df[1]) * zf / Af;
return [tf.fim, Df, [Df[0] + yf / Af * Ff, Df[1] + zf / Af * Ff]];
}
var rd = { teto: "ELE-ELETRODUTO", par: "ELE-ELETRODUTO-PAR", piso: "ELE-ELETRODUTO-PISO" }, sd = { teto: 0, par: 0, piso: 0 };
var td = i(ub.moveis).map(function (tf) { var uf = Lb(tf[0], tf[1]), vf = Lb(tf[2], tf[3]); return [uf[0], uf[1], vf[0], vf[1]]; }), ud = false;
function vd(tf) { for (var uf = 0; uf < td.length; uf++) { var vf = td[uf]; if (Math.max(vf[0], vf[2]) < tf[0] || Math.min(vf[0], vf[2]) > tf[2] || Math.max(vf[1], vf[3]) < tf[1] || Math.min(vf[1], vf[3]) > tf[3]) continue; if (Rd([vf[0], vf[1]], [vf[2], vf[3]], tf)) return true; } return false; }
var wd = rb.sg.length;
var xd = {};
function yd(tf) { return typeof ub.dnDe !== "function" ? null : (Jc ? (tf.dn && tf.dn !== ub.dnPadrao ? "Ø" + tf.dn : null) : ub.dnDe(tf.a, tf.b)); }
function zd(tf, uf) {
var vf = { s: [], x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 };
uf.forEach(function (wf, xf) {
vf.x0 = Math.min(vf.x0, wf[0]); vf.x1 = Math.max(vf.x1, wf[0]); vf.y0 = Math.min(vf.y0, wf[1]); vf.y1 = Math.max(vf.y1, wf[1]); if (!xf) return;
var yf = uf[xf - 1], zf = wf[0] - yf[0], Af = wf[1] - yf[1], Bf = Math.sqrt(zf * zf + Af * Af); if (Bf > 1e-6) vf.s.push({ a: yf, b: wf, ux: zf / Bf, uy: Af / Bf, L: Bf, mx: yf[0] + zf / 2, my: yf[1] + Af / 2 });
});
_c[tf] = vf;
}
function Ad(tf) {
var uf = oc[tf.a], vf = oc[tf.b], wf = _b(uf.c, vf.c); if (wf < 1e-6) return null;
var xf = (vf.c[0] - uf.c[0]) / wf, yf = (vf.c[1] - uf.c[1]) / wf, zf = kc(uf.f, uf.c, [xf, yf]), Af = kc(vf.f, vf.c, [-xf, -yf]);
var Bf = !!(uf.sm && vf.sm && uf.sm.caixa && vf.sm.caixa && uf.sm.edge >= 0 && uf.sm.edge === vf.sm.edge && uf.sm.p.amb === vf.sm.p.amb);
return { p1: uf.fim && !Bf ? uf.fim : [uf.c[0] + xf * zf, uf.c[1] + yf * zf], p2: vf.fim && !Bf ? vf.fim : [vf.c[0] - xf * Af, vf.c[1] - yf * Af], mesmaP: Bf, Lq: wf };
}
var Bd = Object.keys(yc).sort();
function Cd(tf, uf) { return !!(tf.sm && uf.sm && tf.sm.caixa && uf.sm.caixa && tf.sm.edge >= 0 && tf.sm.edge === uf.sm.edge && tf.fim && uf.fim); }
function Dd(tf, uf) { return ld(kd(tf.sm), uf.sm.p.caixaP) || ld(kd(uf.sm), tf.sm.p.caixaP); }
var Ed = {};
(function () {
var tf = [];
function uf(vf, wf, xf, yf) { var zf = _b(xf, yf); if (zf > 0.5) tf.push({ k: vf, a: xf, u: [(yf[0] - xf[0]) / zf, (yf[1] - xf[1]) / zf], L: zf, nrm: wf.nrm }); }
Bd.forEach(function (vf) {
var wf = oc[yc[vf].a], xf = oc[yc[vf].b]; if (!wf || !xf) return;
if (Cd(wf, xf)) { if (Dd(wf, xf)) uf(vf, wf.sm, nd(wf.sm, wf.fim), nd(xf.sm, xf.fim)); return; }
[wf, xf].forEach(function (yf) { var zf = qd(yf); if (zf) uf(vf, yf.sm, zf[1], zf[2]); });
});
tf.forEach(function (vf, wf) { tf.slice(wf + 1).forEach(function (xf) {
if (vf.k === xf.k || vf.nrm[0] * xf.nrm[0] + vf.nrm[1] * xf.nrm[1] > -0.9) return;
var yf = xf.a[0] - vf.a[0], zf = xf.a[1] - vf.a[1], Af = yf * vf.u[0] + zf * vf.u[1], Bf = Af + xf.L * (xf.u[0] * vf.u[0] + xf.u[1] * vf.u[1]);
if (Math.abs(yf * vf.u[1] - zf * vf.u[0]) < md && Math.min(vf.L, Math.max(Af, Bf)) - Math.max(0, Math.min(Af, Bf)) > 1) Ed[vf.k] = Ed[xf.k] = true;
}); });
})();
for (var Fd = 0; Fd < 4; Fd++) Bd.forEach(function (tf) {
var uf = yc[tf], vf = Ad(uf); if (!vf || _b(vf.p1, vf.p2) < 3) return; var wf = vf.mesmaP ? oc[uf.a].sm.nrm : null;
zd(tf, bd(uf, vf.p1, vf.p2, 0.7, wf) || bd(uf, vf.p1, vf.p2, 0.15, wf) || Uc(uf, vf.p1, vf.p2) || Tc(uf, vf.p1, vf.p2));
});
Ib("eletrodutos");
Bd.forEach(function (tf) {
var uf = yc[tf], vf = oc[uf.a], wf = oc[uf.b], xf = Ad(uf); if (!xf) return;
var yf = [vf.id, wf.id].sort().join("|") + "#" + (uf.par || 1); if (xd[yf]) return; xd[yf] = 1;
var zf = xf.p1, Af = xf.p2, Bf = xf.mesmaP, Cf = xf.Lq;
var Df = false;
if ((_b(zf, Af) < 3 || Cf < 8) && vf.fim && wf.fim && uf.a !== "QD" && uf.b !== "QD") { zf = vf.fim; Af = wf.fim; Df = true; if (_b(zf, Af) < 1.5) { Wc.semIdent.push({ k: tf, motivo: "coincidente", desenhado: false }); return; } }
if (_b(zf, Af) < 3) { Wc.semIdent.push({ k: tf, motivo: "coincidente", desenhado: false }); return; }
var Ef = Cf < 1.2 * Cb, Ff = "arco", Gf = null;
var Hf = Cf < 9 && (uf.a === "QD" || uf.b === "QD") && /^SB:/.test(uf.a === "QD" ? uf.b : uf.a);
var If = Df || Hf ? [zf, Af] : (bd(uf, zf, Af, 0.7, Bf ? vf.sm.nrm : null) || bd(uf, zf, Af, 0.15, Bf ? vf.sm.nrm : null) ||
((Gf = Tc(uf, zf, Af)).livre ? (Ff = "livre", Gf) : null) ||
((Gf = Uc(uf, zf, Af)) ? (Ff = "S", Gf) : null) ||
(!Ef && (Gf = Oc(uf, zf, Af)) && Pc(Gf, zf, Af) ? (Ff = "rota", Gf) : null) || (Ff = "livre", Tc(uf, zf, Af))), Jf = [0], Kf = 0; Yb++;
if (Df || Hf) Ff = "reta";
if (uf.a === "QD" || uf.b === "QD") Zb++;
var Lf = 0, Mf = 0, Nf = Cd(vf, wf), Of = !!Ed[tf];
if (Nf && (Df || Dd(vf, wf))) {
If = [vf.fim, nd(vf.sm, vf.fim, Of), nd(wf.sm, wf.fim, Of), wf.fim]; Lf = If.length; Ff = "parede";
} else if (Df) { Lf = If.length; }
else if (!Nf) {
var Pf = qd(vf, Of), Qf = !!Pf; if (!Pf) Pf = qd(wf, Of);
if (Pf) { var Rf = Pf[Pf.length - 1], Sf = Pf[1], Tf = Qf ? Af : zf, Uf = _b(Sf, Rf) || 1; if (((Tf[0] - Rf[0]) * (Rf[0] - Sf[0]) + (Tf[1] - Rf[1]) * (Rf[1] - Sf[1])) / Uf < -1) Pf = null; }
if (Pf) {
var Vf = Pf[Pf.length - 1], Wf = Qf ? Af : zf, Xf = _b(Vf, Wf) > 3 ? (bd(uf, Qf ? Vf : Wf, Qf ? Wf : Vf, 0.7, null) || bd(uf, Qf ? Vf : Wf, Qf ? Wf : Vf, 0.15, null)) : null;
if (Xf) { od[Qf ? vf.id : wf.id] = 1; if (Qf) If = Pf.concat(Xf.slice(1)); else If = Xf.concat(Pf.slice(0, -1).reverse()); Lf = Pf.length; Mf = Qf ? 0 : Xf.length - 1; Ff = "parede+arco"; }
}
}
var Yf = Lf === If.length ? "par" : (uf.onde || hd(vf.c, wf.c)); uf.local = Yf;
if (Yf !== "par") sd[Yf]++;
if (Lf) sd.par++;
for (var Zf = 0; Zf + 1 < If.length; Zf++) { var _f = Lf && Zf >= Mf && Zf < Mf + Lf - 1; A(rb, If[Zf][0], If[Zf][1], If[Zf + 1][0], If[Zf + 1][1], rd[_f ? "par" : Yf]); Yc.push({ k: tf, a: If[Zf], b: If[Zf + 1] }); rb.sg[rb.sg.length - 1].dono = tf; Kf += _b(If[Zf], If[Zf + 1]); Jf.push(Kf); }
zd(tf, If);
Wc.legs.push({ pts: If.slice(), a: uf.a, b: uf.b, k: tf, par: uf.par || 1, trechos: uf.trechos || null, dn: uf.dn || null, via: Ff, parede: Lf ? [Mf, Mf + Lf - 1] : null });
if (Kf < 12) {
var $f = yd(uf), ag = If[Math.floor(If.length / 2)];
Wc.semIdent.push({ k: tf, motivo: "curto", desenhado: true, dn: $f || null });
if ($f) sc.push({ sm: { cen: [(If[0][0] + If[If.length - 1][0]) / 2, (If[0][1] + If[If.length - 1][1]) / 2], q: ag, nrm: [1, 0], caixa: false }, l1: $f, l2: "", lum: true, dn: true, k: tf });
return;
}
var bg = Object.keys(uf.circ).sort(function (dg, eg) { return Number(dg.replace(/\D/g, "")) - Number(eg.replace(/\D/g, "")); }).map(function (dg) {
var eg = uf.circ[dg].papel === "real" ? uf.circ[dg].c : gc(Vb[dg]), fg = []; if (!eg) return null;
["F", "N", "PE", "R"].forEach(function (ig) { var jg = uf.circ[dg].c[ig]; if (!jg) return; for (var kg = 0; kg < Math.min(eg[ig] || 0, jg); kg++) fg.push(ig); });
fg = fg.slice(0, 6);
var gg = Number(Vb[dg] && Vb[dg].dim && Vb[dg].dim.secao) || 0, hg = gg && Math.abs(gg - pd) > 1e-6 ? " #" + n(gg, gg % 1 ? 1 : 0) : "";
return fg.length ? { cid: dg, lab: dg.replace(/^C/, "") + hg, tipos: fg, papel: uf.circ[dg].papel } : null;
}).filter(Boolean);
var cg = yd(uf);
if (cg) bg.push({ cid: "~dn", lab: cg, tipos: [], papel: "dn" });
Wc.nTrechos++;
Xc.push({ k: tf, pts: If, cum: Jf, L: Kf, sx: uf.dir === "b" ? 1 : -1, cs: bg, a: uf.a, b: uf.b, parede: !!Lf });
});
Ib("simbolos");
nc.forEach(function (tf) {
Kb(tf.p.id, (tf.junto || []).map(function (Tf) { return Tf.p.id; }).concat(mc.filter(function (Tf) { return Tf[0] === tf.p.id; }).map(function (Tf) { return Tf[1]; })));
var uf = tf.p, vf = tf.o, wf = tf.ang, xf = tf.cid.replace(/^C/, ""), yf = k(uf.va) ? n(Tb[uf.id] != null ? Tb[uf.id] : uf.va, 0) : "?", zf = !tf.caixa, Af = tf.caixa;
if (uf.kind === "luz") {
Ub[tf.parede ? "luzp" : "luz"] = 1;
if (tf.fitas) {
Ub.fita = 1;
tf.fitas.forEach(function (Tf) {
var Uf = Ga.pontasFita(Tf), Vf = Lb(Uf[0][0], Uf[0][1]), Wf = Lb(Uf[1][0], Uf[1][1]), Xf = Math.hypot(Wf[0] - Vf[0], Wf[1] - Vf[1]) || 1, Yf = [(Wf[0] - Vf[0]) / Xf, (Wf[1] - Vf[1]) / Xf], Zf = [[0, Xf]];
nc.forEach(function (_f) {
if (_f.p.kind !== "luz" || _f.parede) return;
var $f = _f.cen[0] - Vf[0], ag = _f.cen[1] - Vf[1], bg = $f * Yf[0] + ag * Yf[1], cg = Math.abs($f * Yf[1] - ag * Yf[0]), dg = 3.7; if (cg >= dg) return;
var eg = Math.sqrt(dg * dg - cg * cg), fg = []; Zf.forEach(function (gg) { if (bg + eg <= gg[0] || bg - eg >= gg[1]) { fg.push(gg); return; } if (bg - eg > gg[0]) fg.push([gg[0], bg - eg]); if (bg + eg < gg[1]) fg.push([bg + eg, gg[1]]); }); Zf = fg;
});
Kb(j(Tf.id), []);
Zf.forEach(function (_f) { if (_f[1] - _f[0] > 0.8) Oa(rb, [Vf[0] + Yf[0] * _f[0], Vf[1] + Yf[1] * _f[0]], [Vf[0] + Yf[0] * _f[1], Vf[1] + Yf[1] * _f[1]]); });
});
Kb(uf.id, []);
}
if (tf.parede) { Na(rb, vf[0], vf[1], yf, xf, Sb[uf.id] || "?", true, wf, true, zf, Af); sc.push({ sm: tf, l1: yf, l2: xf + " " + (Sb[uf.id] || "?") }); }
else Na(rb, tf.cen[0], tf.cen[1], tf.fitas ? n(tf.vaFita, 0) : yf, xf, Sb[uf.id] || "?", false, 0);
var Bf = tf.fitas ? "fita LED " + n(tf.fitas.reduce(function (Tf, Uf) { var Vf = Ga.pontasFita(Uf); return Tf + Math.hypot(Vf[1][0] - Vf[0][0], Vf[1][1] - Vf[0][1]); }, 0), 2) + " m" : Ba(uf); if (Bf) sc.push({ sm: tf, l1: Bf, l2: "", lum: true });
} else if (uf.kind === "interruptor") {
var Cf = Ja(uf), Df = oc[tf.alvo || pc[uf.amb]], Ef = Df ? (Df.c[0] - vf[0]) * (-Math.sin(wf)) + (Df.c[1] - vf[1]) * Math.cos(wf) : 0;
var Ff = Rb.modulos[uf.id] || ["?"], Gf = xf;
if (tf.junto) {
Ff = Ff.map(function (Tf) { return xf + Tf; });
tf.junto.forEach(function (Tf) { (Rb.modulos[Tf.p.id] || ["?"]).forEach(function (Uf) { Ff.push(Tf.cid.replace(/^C/, "") + Uf); }); });
Gf = "";
}
var Hf = Ef < 0, If = null, Jf = Ff.length;
if (Jf === 1 && Cf.tipo !== "p") {
Hf = !!tf.latFlip;
If = { lat: true };
} else if (Jf === 1) {
var Kf = function (Tf, Uf) { var Vf = Tf ? -1 : 1, Wf = Cf.tipo === "p" ? 3.5 : 2.3, Xf = vf[0] + Math.cos(wf) * Uf - Math.sin(wf) * (-Wf * Vf), Yf = vf[1] + Math.sin(wf) * Uf + Math.cos(wf) * (-Wf * Vf), Zf = [Xf - 2.2, Yf - 1.6, Xf + 2.2, Yf + 1.6]; return !Yc.some(function (_f) { return Rd(_f.a, _f.b, Zf); }) && !nc.some(function (_f) { return _f !== tf && pf(Zf, _f.forma, 0.3); }); };
var Lf = [[Hf, 4.9], [!Hf, 4.9], [Hf, 7.6], [!Hf, 7.6], [Hf, 10.4], [!Hf, 10.4]], Mf = false;
Lf.forEach(function (Tf) { if (!Mf && Kf(Tf[0], Tf[1])) { Mf = true; Hf = Tf[0]; If = { x: Tf[1] }; } });
if (!Mf) If = { x: 4.9 };
} else if (Jf === 2 && Cf.tipo !== "p") {
var Nf = Hf ? -1 : 1, Of = function (Tf) { return Tf.every(function (Uf) { var Vf = vf[0] + Math.cos(wf) * Uf[0] - Math.sin(wf) * Uf[1], Wf = vf[1] + Math.sin(wf) * Uf[0] + Math.cos(wf) * Uf[1], Xf = [Vf - 1.4, Wf - 0.9, Vf + 1.4, Wf + 0.9]; return !Yc.some(function (Yf) { return Rd(Yf.a, Yf.b, Xf); }); }); };
var Pf = [[[4.9, -2.1 * Nf], [4.9, 2.4 * Nf]], [[4.9, -2.85 * Nf], [4.9, 3.25 * Nf]], [[4.9, 2.4], [7.2, 2.4]], [[4.9, -2.4], [7.2, -2.4]], [[6.4, -2.1 * Nf], [6.4, 2.4 * Nf]]];
for (var Qf = 0; Qf < Pf.length && !If; Qf++) if (Of(Pf[Qf])) If = { pos2: Pf[Qf] };
}
Ub["int:" + (Cf.tipo === "p" ? "p:1" : Cf.tipo === "i" ? "i:1" : "s:" + Math.min(Jf, 3))] = 1;
var Rf = Pa(rb, vf[0], vf[1], Ff, Cf.tipo, wf, Hf, zf, Gf, Af, If);
if (Rf) Wc.ints.push({ id: uf.id, c: Rf.c, r: Rf.r, texto: Rf.texto, tam: Rf.tam });
} else if (uf.kind === "tue" && uf.direta) { Ub.ld = 1; Ma(rb, vf[0], vf[1], true, wf, zf, Af); sc.push({ sm: tf, l1: xf, l2: yf }); }
else if (uf.kind === "tue") { Ub.tue = 1; Ma(rb, vf[0], vf[1], false, wf, zf, Af); sc.push({ sm: tf, l1: xf, l2: yf }); }
else { var Sf = Ha(k(uf.h) ? uf.h : 0.3, yb); Ub["tug:" + (tf.piso ? "baixa" : Sf.classe) + ":" + (Ia(uf) === 20 ? 20 : 10) + ":" + (tf.piso ? 1 : 0)] = 1; La(rb, vf[0], vf[1], Sf.classe, Ia(uf), tf.piso, wf, zf, Af); sc.push({ sm: tf, l1: xf, l2: yf }); }
Wc.simbolos.push({ id: uf.id, kind: uf.kind, parede: tf.parede, caixa: tf.caixa, caixaC: tf.caixa ? [tf.q[0] - tf.nrm[0] * 0.55, tf.q[1] - tf.nrm[1] * 0.55] : null, forma: tf.forma, q: tf.q, nrm: tf.nrm, real: tf.real, amb: tf.am ? tf.am.id : uf.amb, fora: !!tf.fora });
});
Kb(null);
Wc.alturas = [];
nc.forEach(function (tf) {
var uf = tf.p, vf = k(uf.h) ? uf.h : null, wf = false;
if (vf == null || vf <= 0) return;
if (uf.kind === "luz") wf = !!tf.parede; else if (uf.kind === "tue") wf = true; else if (uf.kind === "tomada" || uf.kind === "tug" || (uf.kind !== "interruptor" && uf.kind !== "luz")) wf = !tf.piso && (Ha(vf, yb).classe !== "baixa" || (yb.alturaBaixa && k(yb.alturaBaixa.valor) && Math.abs(vf - yb.alturaBaixa.valor) > 0.005));
if (!wf) return;
var xf = "h=" + n(vf, 2) + " m"; Wc.alturas.push({ id: uf.id, h: vf, texto: xf });
sc.push({ sm: tf, l1: xf, l2: "", lum: true, alt: true });
});
if (wc) { var Gd = vc ? Math.atan2(vc.nz, vc.nx) : 0; Kb(sb.quadro.id); Qa(rb, wc[0], wc[1], Gd, 0.15 * Cb, 0.28 * Cb); Kb(null); Xb.qd++; Ub.qd = 1; tc = [wc[0] + (vc ? vc.nx : 0) * 8, wc[1] + (vc ? vc.nz : 0) * 8]; Wc.simbolos.push({ id: "QD", kind: "qd", caixa: true, forma: oc.QD.f, q: wc, nrm: vc ? [vc.nx, vc.nz] : [1, 0], real: wc, amb: sb.quadro.amb }); }
var Hd = [];
function Id(tf) { var uf = 0, vf = -1e18; i(wb.pavimentos).forEach(function (wf, xf) { var yf = Number(wf && wf.cota); if (k(yf) && tf >= yf + 0.3 - 1e-6 && yf > vf) { vf = yf; uf = xf; } }); return uf; }
i(Nb.nos).forEach(function (tf) {
if (!tf || tf.tipo !== "caixa" || !/^elecp-/.test(j(tf.ref)) || !tf.p) return;
var uf = Number(tf.p[1]); if (!k(uf) || Id(uf) !== tb.k) return;
var vf = Lb(tf.p[0], tf.p[2]); Kb(tf.ref); B(rb, vf[0] - 1.1, vf[1] - 1.1, 2.2, 2.2, "ELE-PONTO"); Kb(null); Xb.cp++; Ub.cp = 1;
Hd.push({ t: "c", c: vf, r: 1.6 });
});
Hc.forEach(function (tf) {
rb.circ(tf.c[0], tf.c[1], 0.9, "ELE-ELETRODUTO", U("ELE-ELETRODUTO")); Xb.sb++; Ub.sb = 1; Hd.push({ t: "c", c: tf.c, r: 1.2 });
if (!tf.junto) sc.push({ sm: { cen: tf.c, q: tf.c, nrm: [1, 0], caixa: false }, l1: tf.sobe ? "sobe" : "desce", l2: "", lum: true });
});
function Jd(tf, uf) { for (var vf = 0; vf < Hd.length; vf++) if (pf(tf, Hd[vf], uf)) return true; return false; }
var Kd = [], Ld = 2.4, Md = [];
var Nd = 1.4, Od = 1.4;
function Pd(tf, uf, vf, wf) {
var xf = uf[0] - tf[0], yf = uf[1] - tf[1]; if (!((xf * (vf[1] - tf[1]) - yf * (vf[0] - tf[0])) * (xf * (wf[1] - tf[1]) - yf * (wf[0] - tf[0])) < 0)) return false;
var zf = wf[0] - vf[0], Af = wf[1] - vf[1]; return (zf * (tf[1] - vf[1]) - Af * (tf[0] - vf[0])) * (zf * (uf[1] - vf[1]) - Af * (uf[0] - vf[0])) < 0;
}
function Rd(tf, uf, vf) {
var wf = 0, xf = 1, yf = uf[0] - tf[0], zf = uf[1] - tf[1], Af = [-yf, yf, -zf, zf], Bf = [tf[0] - vf[0], vf[2] - tf[0], tf[1] - vf[1], vf[3] - tf[1]];
for (var Cf = 0; Cf < 4; Cf++) {
if (Math.abs(Af[Cf]) < 1e-12) { if (Bf[Cf] < 0) return false; continue; }
var Df = Bf[Cf] / Af[Cf]; if (Af[Cf] < 0) { if (Df > xf) return false; if (Df > wf) wf = Df; } else { if (Df < wf) return false; if (Df < xf) xf = Df; }
}
return xf - wf > 1e-9;
}
var Sd = 8, Td = {}, Ud = 0;
function Vd() {
for (; Ud < rb.sg.length; Ud++) {
var tf = rb.sg[Ud], uf = Math.floor(Math.min(tf[0], tf[2]) / Sd), vf = Math.floor(Math.max(tf[0], tf[2]) / Sd), wf = Math.floor(Math.min(tf[1], tf[3]) / Sd), xf = Math.floor(Math.max(tf[1], tf[3]) / Sd);
for (var yf = uf; yf <= vf; yf++) for (var zf = wf; zf <= xf; zf++) { var Af = yf + "," + zf; (Td[Af] || (Td[Af] = [])).push(Ud); }
}
}
var Wd = [], Xd = 0;
function Yd(tf, uf, vf, wf, xf) {
var yf = [], zf = ++Xd, Af = Math.floor(Math.min(tf, vf) / Sd), Bf = Math.floor(Math.max(tf, vf) / Sd), Cf = Math.floor(Math.min(uf, wf) / Sd), Df = Math.floor(Math.max(uf, wf) / Sd);
for (var Ef = Af; Ef <= Bf; Ef++) for (var Ff = Cf; Ff <= Df; Ff++) { var Gf = Td[Ef + "," + Ff]; if (!Gf) continue; for (var Hf = 0; Hf < Gf.length; Hf++) if (Wd[Gf[Hf]] !== zf && (xf || Gf[Hf] >= wd)) { Wd[Gf[Hf]] = zf; yf.push(rb.sg[Gf[Hf]]); } }
return yf;
}
var Zd = {}, _d = 0;
function $d() {
var tf = rb.tb || [];
for (; _d < tf.length; _d++) { var uf = tf[_d], vf = Math.floor(uf[0] / Sd), wf = Math.floor(uf[2] / Sd), xf = Math.floor(uf[1] / Sd), yf = Math.floor(uf[3] / Sd); for (var zf = vf; zf <= wf; zf++) for (var Af = xf; Af <= yf; Af++) { var Bf = zf + "," + Af; (Zd[Bf] || (Zd[Bf] = [])).push(_d); } }
}
function ae(tf, uf, vf, wf) {
$d();
var xf = Math.floor(tf / Sd), yf = Math.floor(vf / Sd), zf = Math.floor(uf / Sd), Af = Math.floor(wf / Sd), Bf = rb.tb || [];
for (var Cf = xf; Cf <= yf; Cf++) for (var Df = zf; Df <= Af; Df++) { var Ef = Zd[Cf + "," + Df]; if (!Ef) continue; for (var Ff = 0; Ff < Ef.length; Ff++) { var Gf = Bf[Ef[Ff]]; if (Gf[0] < vf && Gf[2] > tf && Gf[1] < wf && Gf[3] > uf) return true; } }
return false;
}
function be(tf, uf, vf) {
var wf = [tf[0] - uf, tf[1] - uf, tf[2] + uf, tf[3] + uf], xf;
if (ae(wf[0], wf[1], wf[2], wf[3])) return false;
var yf = Yd(wf[0], wf[1], wf[2], wf[3], vf);
for (xf = 0; xf < yf.length; xf++) if (Rd([yf[xf][0], yf[xf][1]], [yf[xf][2], yf[xf][3]], wf)) return false;
return true;
}
var ce = Bb.map(function (tf) { return { id: tf.id, pts: i(tf.pts).map(function (uf) { return Lb(uf[0], uf[1]); }) }; }).filter(function (tf) { return tf.pts.length >= 3; });
ce.forEach(function (tf) { var uf = tf.pts.map(function (wf) { return wf[0]; }), vf = tf.pts.map(function (wf) { return wf[1]; }); tf.bb = [Math.min.apply(null, uf), Math.min.apply(null, vf), Math.max.apply(null, uf), Math.max.apply(null, vf)]; });
function de(tf) { for (var uf = 0; uf < ce.length; uf++) { var vf = ce[uf].bb; if (tf[0] < vf[0] || tf[0] > vf[2] || tf[1] < vf[1] || tf[1] > vf[3]) continue; if (ac(tf, ce[uf].pts) && cc(tf, ce[uf].pts) >= 0.8) return ce[uf]; } return null; }
function ee(tf, uf) {
if (uf.bb && (tf[0] < uf.bb[0] || tf[1] < uf.bb[1] || tf[2] > uf.bb[2] || tf[3] > uf.bb[3])) return false;
var vf = [tf[0], (tf[0] + tf[2]) / 2, tf[2]], wf = [tf[1], (tf[1] + tf[3]) / 2, tf[3]];
for (var xf = 0; xf < 3; xf++) for (var yf = 0; yf < 3; yf++) { var zf = [vf[xf], wf[yf]]; if (!ac(zf, uf.pts) || bc(zf, uf.pts, 0.25)) return false; }
return true;
}
var fe = [], ge = {};
function he(tf) {
if (tf._segs) return tf._segs;
var uf = [-tf.du[1] * 0.55, tf.du[0] * 0.55];
return (tf._segs = [[tf.A, tf.Ls], [tf.Ls, tf.T], [[tf.Ab[0] - uf[0], tf.Ab[1] - uf[1]], [tf.Ab[0] + uf[0], tf.Ab[1] + uf[1]]]].concat(tf.linhas.map(function (vf) { return [[vf.x0, vf.y], [vf.x1, vf.y]]; })));
}
function ie(tf, uf, vf) { return tf[0] < uf[2] + vf && tf[2] > uf[0] - vf && tf[1] < uf[3] + vf && tf[3] > uf[1] - vf; }
var je = {}, ke = null;
function le(tf) {
if (!ke) { ke = {}; Yc.forEach(function (Ef, Ff) { var Gf = Math.floor(Math.min(Ef.a[0], Ef.b[0]) / Sd), Hf = Math.floor(Math.max(Ef.a[0], Ef.b[0]) / Sd), If = Math.floor(Math.min(Ef.a[1], Ef.b[1]) / Sd), Jf = Math.floor(Math.max(Ef.a[1], Ef.b[1]) / Sd); for (var Kf = Gf; Kf <= Hf; Kf++) for (var Lf = If; Lf <= Jf; Lf++) (ke[Kf + "," + Lf] || (ke[Kf + "," + Lf] = [])).push(Ff); }); }
var uf = [], vf = {}, wf = Math.floor((tf[0] - 2.1) / Sd), xf = Math.floor((tf[0] + 2.1) / Sd), yf = Math.floor((tf[1] - 2.1) / Sd), zf = Math.floor((tf[1] + 2.1) / Sd);
for (var Af = wf; Af <= xf; Af++) for (var Bf = yf; Bf <= zf; Bf++) { var Cf = ke[Af + "," + Bf]; if (Cf) for (var Df = 0; Df < Cf.length; Df++) if (!vf[Cf[Df]]) { vf[Cf[Df]] = 1; uf.push(Yc[Cf[Df]]); } }
return uf;
}
function me(tf) { return [Math.min(tf.box[0], tf.A[0], tf.Ls[0], tf.T[0]), Math.min(tf.box[1], tf.A[1], tf.Ls[1], tf.T[1]), Math.max(tf.box[2], tf.A[0], tf.Ls[0], tf.T[0]), Math.max(tf.box[3], tf.A[1], tf.Ls[1], tf.T[1])]; }
function ne(tf, uf) {
var vf = uf.k + "@" + tf[0].toFixed(3) + "," + tf[1].toFixed(3);
if (je[vf] === undefined) { var wf = le(tf), xf = true; for (var yf = 0; yf < wf.length && xf; yf++) if (wf[yf].k !== uf.k && $b(tf, wf[yf].a, wf[yf].b) < 2.0) xf = false; je[vf] = xf; }
return je[vf];
}
function oe(tf, uf, vf, wf, xf, yf) {
var zf, Af, Bf = re();
if (!xf && (!ac(tf, wf.pts) || !ac([(tf[0] + uf[0]) / 2, (tf[1] + uf[1]) / 2], wf.pts))) return 2;
var Cf = Math.min(tf[0], vf[0]), Df = Math.max(tf[0], vf[0]), Ef = Math.min(tf[1], vf[1]), Ff = Math.max(tf[1], vf[1]);
for (zf = 0; zf < Bf.length; zf++) {
var Gf = Bf[zf], Hf = Gf.r + 0.6; if (Gf.x + Hf < Cf || Gf.x - Hf > Df || Gf.y + Hf < Ef || Gf.y - Hf > Ff) continue;
for (Af = 0; Af <= 12; Af++) if (jc([tf[0] + (vf[0] - tf[0]) * Af / 12, tf[1] + (vf[1] - tf[1]) * Af / 12], Gf.f, 0.5)) return 2;
}
var If = Yd(Cf - 0.4, Ef - 0.4, Df + 0.4, Ff + 0.4), Jf = vf[0] - tf[0], Kf = vf[1] - tf[1], Lf = Jf * Jf + Kf * Kf || 1e-9;
function Mf(Pf, Qf) { var Rf = Math.max(0, Math.min(1, ((Pf - tf[0]) * Jf + (Qf - tf[1]) * Kf) / Lf)), Sf = Pf - (tf[0] + Rf * Jf), Tf = Qf - (tf[1] + Rf * Kf); return Sf * Sf + Tf * Tf < 0.13 && Math.hypot(Sf, Tf) < 0.35; }
for (zf = 0; zf < If.length; zf++) {
var Nf = If[zf]; if (Pd(tf, vf, [Nf[0], Nf[1]], [Nf[2], Nf[3]])) return 3;
if (pe(Nf) !== yf.k && (Mf(Nf[0], Nf[1]) || Mf(Nf[2], Nf[3]))) return 3;
}
if (ae(Cf - 0.4, Ef - 0.4, Df + 0.4, Ff + 0.4)) { var Of = rb.tb || []; for (zf = 0; zf < Of.length; zf++) if (Rd(tf, vf, [Of[zf][0] - 0.4, Of[zf][1] - 0.4, Of[zf][2] + 0.4, Of[zf][3] + 0.4])) return 3; }
return 1;
}
function pe(tf) { if (tf.dono !== undefined) return tf.dono; if (tf._dn === undefined) { var uf = ue[tf[0].toFixed(3) + "," + tf[1].toFixed(3) + "," + tf[2].toFixed(3) + "," + tf[3].toFixed(3)]; tf._dn = uf === undefined ? null : uf; } return tf._dn; }
var qe = null;
function re() { if (!qe || qe.length !== nc.length) qe = nc.map(function (tf) { var uf = tf.forma; return { f: uf, x: uf.c[0], y: uf.c[1], r: ic(uf), rc: uf.t === "c" ? uf.r : uf.hu + uf.hv }; }); return qe; }
function se(tf, uf, vf) {
if (tf[0] < Hb[0] || tf[2] > Hb[2] || tf[1] < Hb[1] || tf[3] > Hb[3]) return false;
if (!ee(tf, uf)) return false;
if (!be(tf, 0.25) && !(vf && xe(tf))) return false;
for (var wf = 0, xf = re(); wf < xf.length; wf++) { var yf = xf[wf], zf = yf.rc + 0.6; if (yf.x + zf < tf[0] || yf.x - zf > tf[2] || yf.y + zf < tf[1] || yf.y - zf > tf[3]) continue; if (pf(tf, yf.f, 0.6)) return false; }
return !Jd(tf, 0.6);
}
function te(tf, uf) {
var vf, wf, xf = tf.T, yf = tf.A, zf = tf.Ls, Af = tf.box, Bf = tf._env || (tf._env = me(tf));
void uf;
var Cf = he(tf);
for (vf = 0; vf < Md.length; vf++) {
var Df = Md[vf]; if (Df.vivo === false) continue; if (ie(Af, Df.box, 0.5)) return false;
var Ef = [Df.box[0] - 0.4, Df.box[1] - 0.4, Df.box[2] + 0.4, Df.box[3] + 0.4]; for (wf = 0; wf < Cf.length; wf++) if (Rd(Cf[wf][0], Cf[wf][1], Ef)) return false;
}
for (vf = 0; vf < fe.length; vf++) {
var Ff = fe[vf]; if (Ff.vivo === false) continue;
if (!ie(Bf, Ff._env || (Ff._env = me(Ff)), 1.05)) continue;
if (ie(Af, Ff.box, 0.5)) return false;
var Gf = he(Ff), Hf = he(tf), If = tf.masc ? [Af[0] - 0.4, Af[1] - 0.4, Af[2] + 0.4, Af[3] + 0.4] : Af, Jf = Ff.masc ? [Ff.box[0] - 0.4, Ff.box[1] - 0.4, Ff.box[2] + 0.4, Ff.box[3] + 0.4] : Ff.box;
for (wf = 0; wf < Gf.length; wf++) { if (Pd(yf, zf, Gf[wf][0], Gf[wf][1]) || Rd(Gf[wf][0], Gf[wf][1], If)) return false; }
for (wf = 0; wf < Hf.length; wf++) if (Rd(Hf[wf][0], Hf[wf][1], Jf)) return false;
if (Pd(yf, zf, Ff.A, Ff.Ls)) return false;
if ($b(xf, Ff.A, Ff.Ls) < 1.0) return false;
}
return true;
}
var ue = {};
var ve = {}, we = {};
function xe(tf) {
var uf = [tf[0] - 0.25, tf[1] - 0.25, tf[2] + 0.25, tf[3] + 0.25];
if (ae(uf[0], uf[1], uf[2], uf[3]) || Ze(tf)) return false;
var vf = Yd(uf[0], uf[1], uf[2], uf[3]), wf = 0, xf = 0;
for (var yf = 0; yf < vf.length; yf++) {
var zf = ye([vf[yf][0], vf[yf][1]], [vf[yf][2], vf[yf][3]], uf); if (zf <= 0) continue;
xf += zf; if (Math.hypot(vf[yf][2] - vf[yf][0], vf[yf][3] - vf[yf][1]) - zf < 0.05 && zf < 3) continue;
wf++;
}
return wf <= 2 && xf <= 12;
}
function ye(tf, uf, vf) {
var wf = 0, xf = 1, yf = uf[0] - tf[0], zf = uf[1] - tf[1], Af = [[-yf, tf[0] - vf[0]], [yf, vf[2] - tf[0]], [-zf, tf[1] - vf[1]], [zf, vf[3] - tf[1]]];
for (var Bf = 0; Bf < 4; Bf++) { var Cf = Af[Bf][0], Df = Af[Bf][1]; if (Math.abs(Cf) < 1e-12) { if (Df < 0) return 0; continue; } var Ef = Df / Cf; if (Cf < 0) { if (Ef > xf) return 0; if (Ef > wf) wf = Ef; } else { if (Ef < wf) return 0; if (Ef < xf) xf = Ef; } }
return Math.max(0, xf - wf) * Math.hypot(yf, zf);
}
function ze(tf, uf, vf) {
var wf = tf.k + "|" + (uf ? "f" : "") + (vf ? "e" : ""); if (we[wf]) return we[wf];
var xf = [], yf, zf = uf ? 0.02 : 0.04;
for (yf = 0; yf <= (uf ? 48 : 24); yf++) { xf.push(0.5 + (yf % 2 ? 1 : -1) * Math.ceil(yf / 2) * zf); } xf.unshift(0.5);
var Af = [Math.PI / 2, -Math.PI / 2, 1.05, -1.05, 2.1, -2.1, 0.7, -0.7, 2.45, -2.45, 1.4, -1.4, 1.75, -1.75], Bf = [8, 10, 6.5, 12, 14.5];
if (uf) { Af = []; for (var Cf = 20; Cf <= 340; Cf += 10) Af.push(Cf * Math.PI / 180); Bf = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15]; }
if (vf) Bf = Bf.concat([16, 17, 18, 19, 20, 21, 22]);
var Df = Af.length, Ef = Bf.length, Ff = [], Gf = [], Hf = [], If = Math.sin(18 * Math.PI / 180);
xf.forEach(function (Kf, Lf) {
if (Kf < 0.04 || Kf > 0.96) return;
var Mf = dd(tf, tf.L * Kf), Nf = Mf.p, Of = Mf.u, Pf = de(Nf); if ((!Pf && !vf) || !ne(Nf, tf)) return;
Ff[Lf] = { p: Nf, u: Of, am: Pf };
for (var Qf = 0; Qf < Ef; Qf++) for (var Rf = 0; Rf < Df; Rf++) {
var Sf = Bf[Qf], Tf = Af[Rf], Uf = Of[0] * Math.sin(Tf) + Of[1] * Math.cos(Tf), Vf = Nf[0] + (Of[0] * Math.cos(Tf) - Of[1] * Math.sin(Tf)) * Sf, Wf = Nf[1] + Uf * Sf;
if (Math.abs((Nf[0] - Vf) / Sf * Of[1] - (Nf[1] - Wf) / Sf * Of[0]) < If) continue;
Gf.push((Lf * Ef + Qf) * Df + Rf); Hf.push(Math.abs(Kf - 0.5) * 12 + Math.abs(Sf - 9) * 0.35 + Math.abs(Math.abs(Tf) - Math.PI / 2) * 1.5 + (Wf > Nf[1] ? 0.3 : 0));
}
});
var Jf = Gf.map(function (Kf, Lf) { return Lf; }); Jf.sort(function (Kf, Lf) { return Hf[Kf] - Hf[Lf] || Kf - Lf; });
return (we[wf] = { pts: Ff, angs: Af, ds: Bf, nA: Df, nD: Ef, cod: Jf.map(function (Kf) { return Gf[Kf]; }), lin: new Int8Array(xf.length * Ef * Df), bloq: {} });
}
var Ae = 2.6;
function Be(tf, uf, vf, wf, xf, yf, zf) {
var Af = tf.k + "|" + uf.map(function (If) { return If.cid; }).join(",") + "|" + vf + (wf ? "f" : "") + (xf ? "e" : "") + (yf ? "m" : "") + (zf ? "j" : "");
if (ve[Af]) return ve[Af];
var Bf = uf.map(function (If) { var Jf = zf ? If.lab.indexOf(" #") : -1, Kf = Jf > 0 ? If.lab.slice(0, Jf) : If.lab, Lf = Jf > 0 ? If.lab.slice(Jf + 1) : "", Mf = Math.max(vb.largTexto(Kf, Ld), Lf ? vb.largTexto(Lf, Ld) : 0), Nf = If.tipos.length * Nd + 1.0; return { c: If, l1: Kf, l2: Lf, wl: Mf, wm: Nf, w: Math.max(Nf, Mf) + 1.2 }; }), Cf = Math.ceil(Bf.length / vf), Df = [], Ef, Ff = 0;
for (Ef = 0; Ef < Bf.length; Ef += Cf) Df.push(Bf.slice(Ef, Ef + Cf));
Df.forEach(function (If) { var Jf = 2.4; If.forEach(function (Kf) { Jf += Kf.w; }); Ff = Math.max(Ff, Jf); });
var Gf = ze(tf, wf, xf), Hf = Gf.cod.length * 2;
return (ve[Af] = { it: tf, M: Gf, W: Ff, linhasG: Df, ext: !!xf, masc: !!yf, alt: zf ? Ae : 0, n: Hf, est: new Int8Array(Hf), posto: {} });
}
function Ce(tf, uf) {
if (tf.est[uf] === 2) return null; if (tf.posto[uf]) return tf.posto[uf];
var vf = tf.M, wf = vf.cod[uf >> 1], xf = wf % vf.nA, yf = (wf - xf) / vf.nA, zf = yf % vf.nD, Af = vf.pts[(yf - zf) / vf.nD], Bf = Af.p, Cf = Af.u, Df = vf.ds[zf], Ef = vf.angs[xf], Ff = uf % 2 ? -1 : 1, Gf = tf.W;
var Hf = (yf - zf) / vf.nD * vf.nA + xf;
if (vf.lin[wf] === 2 || (!vf.lin[wf] && vf.bloq[Hf] <= Df)) { tf.est[uf] = 2; return null; }
var If = [Cf[0] * Math.cos(Ef) - Cf[1] * Math.sin(Ef), Cf[0] * Math.sin(Ef) + Cf[1] * Math.cos(Ef)], Jf = [Bf[0] + If[0] * Df, Bf[1] + If[1] * Df], Kf = [Bf[0] - Jf[0], Bf[1] - Jf[1]], Lf = [Kf[0] / Df, Kf[1] / Df], Mf = [Bf[0] - Lf[0] * 0.8, Bf[1] - Lf[1] * 0.8];
var Nf = tf.ext ? de(Jf) : Af.am;
if (!vf.lin[wf]) {
var Of = Nf ? oe(Jf, Bf, Mf, Nf, tf.ext, tf.it) : 2; vf.lin[wf] = Of === 1 ? 1 : 2; if (Of === 3 && !(vf.bloq[Hf] <= Df)) vf.bloq[Hf] = Df;
if (Of !== 1) { tf.est[uf] = 2; return null; }
}
var Pf = Math.min(Jf[0], Jf[0] + Ff * Gf), Qf = Math.max(Jf[0], Jf[0] + Ff * Gf), Rf = [Pf, Jf[1] - 4.1 - tf.alt, Qf, Jf[1] + 1.4 + (tf.linhasG.length - 1) * (6.4 + tf.alt)];
if (!tf.est[uf]) {
tf.est[uf] = se(Rf, Nf, tf.masc) && !Rd([Jf[0] + Lf[0] * 0.6, Jf[1] + Lf[1] * 0.6], Mf, Rf) ? 1 : 2;
if (tf.est[uf] === 2) return null;
}
var Sf = { T: Bf, u: Cf, A: Jf, du: Lf, h: Ff, W: Gf, box: Rf, am: Nf, ext: tf.ext, masc: tf.masc, Ls: Mf, Ab: [Bf[0] - Lf[0] * 2.6, Bf[1] - Lf[1] * 2.6], linhas: [] };
tf.linhasG.forEach(function (Tf, Uf) { var Vf = Jf[1] + Uf * (6.4 + tf.alt), Wf = Jf[0] + Ff * 1.2, Xf = []; Tf.forEach(function (Yf) { Xf.push({ cx: Wf + Ff * Yf.w / 2, g: Yf }); Wf += Ff * Yf.w; }); Sf.linhas.push({ y: Vf, x0: Pf, x1: Qf, gs: Xf }); });
return Sf;
}
function De(tf, uf, vf, wf, xf, yf, zf) {
var Af = [];
for (var Bf = 1; Bf <= 4 && Af.length < yf; Bf++) {
if (Bf > 1 && uf.length < Bf + 1) break;
var Cf = Be(tf, uf, Bf, vf, wf, xf, zf);
for (var Df = 0; Df < Cf.n && Af.length < yf; Df++) {
var Ef = Ce(Cf, Df); if (!Ef || !te(Ef, tf)) continue;
Cf.posto[Df] = Ef; Ef.it = tf; Ef.vivo = true; Ef.cs = uf; Af.push(Ef);
}
}
return Af;
}
function Ee(tf, uf, vf, wf, xf) { return De(tf, uf, vf, wf, false, xf); }
function Fe(tf, uf, vf, wf, xf, yf) { return De(tf, uf, vf, wf, xf, 1, yf)[0] || null; }
function Ge(tf) {
var uf = tf.it, vf = tf.A, wf = tf.T, xf = tf.du, yf = tf.Ab;
if (tf.masc) { rb.fundo(tf.box[0] - 0.25, tf.box[1] - 0.25, tf.box[2] - tf.box[0] + 0.5, tf.box[3] - tf.box[1] + 0.5, "#ffffff"); Wc.chamadaMascara = (Wc.chamadaMascara || 0) + 1; }
tf.linhas.forEach(function (Af) { A(rb, Af.x0, Af.y, Af.x1, Af.y, "ELE-CHAMADA"); });
A(rb, vf[0], vf[1], wf[0], wf[1], "ELE-CHAMADA");
var zf = [];
tf.linhas.forEach(function (Af) { Af.gs.forEach(function (Bf) {
var Cf = Bf.g, Df = Bf.cx;
Cf.c.tipos.forEach(function (Ff, Gf) { na(rb, Df + (Gf - (Cf.c.tipos.length - 1) / 2) * Nd, Af.y, 1, 0, Ff, Od); });
var Ef = Af.y - Od - 1.5 - (Cf.l2 ? Ae : 0);
rb.texto(Df, Ef, Cf.l1, Ld, { al: "C", meio: true, attr: U("ELE-TEXTO") });
if (Cf.l2) rb.texto(Df, Af.y - Od - 1.5, Cf.l2, Ld, { al: "C", meio: true, attr: U("ELE-TEXTO") });
Wc.numeros.push({ s: Cf.c.lab, x: Df, y: Ef, tipo: "lig", ref: [Df, Af.y], w: Cf.wl });
Wc.marcas.push({ k: uf.k, a: uf.a, b: uf.b, p: [Df, Af.y], u: [1, 0], cid: Cf.c.cid, cids: [Cf.c.cid], tipos: Cf.c.tipos.slice(), papel: Cf.c.papel });
zf.push(Cf.c.cid); Xb.cond++;
}); });
Wc.chamadas.push({ k: uf.k, a: uf.a, b: uf.b, ext: !!tf.ext, masc: !!tf.masc, amb: tf.am.id, base: [tf.linhas[0].x0, tf.linhas[0].y, tf.linhas[0].x1, tf.linhas[0].y], linhas: tf.linhas.map(function (Af) { return [Af.x0, Af.y, Af.x1, Af.y]; }), lider: [vf, wf], ponta: [wf, yf], box: tf.box, cids: zf });
}
function He(tf, uf) {
return Ie(tf, [[uf[0], uf[1]], [uf[2], uf[1]], [uf[2], uf[3]], [uf[0], uf[3]]]);
}
function Ie(tf, uf) {
var vf = [[uf[1][0] - uf[0][0], uf[1][1] - uf[0][1]], [uf[3][0] - uf[0][0], uf[3][1] - uf[0][1]], [tf[1][0] - tf[0][0], tf[1][1] - tf[0][1]], [tf[3][0] - tf[0][0], tf[3][1] - tf[0][1]]];
for (var wf = 0; wf < 4; wf++) {
var xf = vf[wf], yf = 1e18, zf = -1e18, Af = 1e18, Bf = -1e18;
for (var Cf = 0; Cf < 4; Cf++) { var Df = tf[Cf][0] * xf[0] + tf[Cf][1] * xf[1], Ef = uf[Cf][0] * xf[0] + uf[Cf][1] * xf[1]; if (Df < yf) yf = Df; if (Df > zf) zf = Df; if (Ef < Af) Af = Ef; if (Ef > Bf) Bf = Ef; }
if (zf < Af || Bf < yf) return false;
}
return true;
}
function Je(tf, uf) { var vf = dd(tf, uf), wf = vf.u; if (Math.abs(wf[0]) < 0.26 ? wf[1] > 0 : wf[0] < 0) wf = [-wf[0], -wf[1]]; return { p: vf.p, u: wf }; }
var Ke = i(wb.paredesPlanta && wb.paredesPlanta.length ? wb.paredesPlanta : Ab).filter(function (tf) { return (tf.pav || 0) === tb.k && i(tf.pts).length >= 3; }).map(function (tf) { return i(tf.pts).map(function (uf) { return Lb(uf[0], uf[1]); }); });
function Le(tf, uf, vf, wf, xf) {
var yf = uf.w / 2 + (uf.pm < Nd ? 0.15 : 0.3); if (vf - yf < 0.8 || vf + yf > tf.L - 0.8) return null;
var zf = dd(tf, vf - uf.w / 2).u, Af = dd(tf, vf + uf.w / 2).u; if (zf[0] * Af[0] + zf[1] * Af[1] < 0.88) return null;
var Bf = Je(tf, vf), Cf = Bf.p, Df = Bf.u, Ef = [Df[1], -Df[0]], Ff = uf.sm + 0.5 + 0.76 * uf.ht + 0.3, Gf = uf.lab2 ? Ff : (uf.c.tipos.length ? uf.sm + 0.3 : 0.2);
function Hf(bg, cg) { return [Cf[0] + Df[0] * bg + xf * Ef[0] * cg, Cf[1] + Df[1] * bg + xf * Ef[1] * cg]; }
var If = [Hf(-yf, Ff), Hf(yf, Ff), Hf(yf, -Gf), Hf(-yf, -Gf)];
var Jf = If.map(function (bg) { return bg[0]; }), Kf = If.map(function (bg) { return bg[1]; }), Lf = [Math.min.apply(null, Jf), Math.min.apply(null, Kf), Math.max.apply(null, Jf), Math.max.apply(null, Kf)];
if (Lf[0] < Hb[0] || Lf[2] > Hb[2] || Lf[1] < Hb[1] || Lf[3] > Hb[3]) return null;
var Mf, Nf;
for (Mf = 0; Mf < wf.length; Mf++) if (He(If, wf[Mf])) return null;
for (Mf = 0; Mf < Wc.naLinha.length; Mf++) if (Ie(If, Wc.naLinha[Mf].q)) return null;
var Of = re(), Pf = Of.filter(function (bg) { var cg = bg.rc + 0.6; return !(bg.x + cg < Lf[0] || bg.x - cg > Lf[2] || bg.y + cg < Lf[1] || bg.y - cg > Lf[3]); });
for (var Qf = -yf; Pf.length && Qf <= yf + 0.2; Qf += 0.4) for (var Rf = -Gf; Rf <= Ff + 0.2; Rf += 0.4) { var Sf = Hf(Math.min(Qf, yf), Math.min(Rf, Ff)); for (Mf = 0; Mf < Pf.length; Mf++) if (jc(Sf, Pf[Mf].f, 0.2)) return null; }
for (Mf = 0; Mf < Md.length; Mf++) if (Md[Mf].vivo !== false && He(If, [Md[Mf].box[0] - 0.4, Md[Mf].box[1] - 0.4, Md[Mf].box[2] + 0.4, Md[Mf].box[3] + 0.4])) return null;
$d();
var Tf = rb.tb || [];
for (var Uf = Math.floor((Lf[0] - 0.4) / Sd); Uf <= Math.floor((Lf[2] + 0.4) / Sd); Uf++) for (var Vf = Math.floor((Lf[1] - 0.4) / Sd); Vf <= Math.floor((Lf[3] + 0.4) / Sd); Vf++) {
var Wf = Zd[Uf + "," + Vf]; if (Wf) for (Mf = 0; Mf < Wf.length; Mf++) if (He(If, [Tf[Wf[Mf]][0] - 0.3, Tf[Wf[Mf]][1] - 0.3, Tf[Wf[Mf]][2] + 0.3, Tf[Wf[Mf]][3] + 0.3])) return null;
}
var Xf = tf.parede || Ke.some(function (bg) { return ac(Cf, bg); });
var Yf = Yd(Lf[0] - 0.4, Lf[1] - 0.4, Lf[2] + 0.4, Lf[3] + 0.4, false), Zf = function (bg, cg) { return [(bg - Cf[0]) * Df[0] + (cg - Cf[1]) * Df[1], xf * ((bg - Cf[0]) * Ef[0] + (cg - Cf[1]) * Ef[1])]; }, _f = [-yf - 0.3, -Gf - 0.3, yf + 0.3, Ff + 0.3];
for (Nf = 0; Nf < Yf.length; Nf++) { if (pe(Yf[Nf]) === tf.k) continue; if (Rd(Zf(Yf[Nf][0], Yf[Nf][1]), Zf(Yf[Nf][2], Yf[Nf][3]), _f)) return null; }
if (!Xf && !uf.solto) {
var $f = Yd(Lf[0] - 0.4, Lf[1] - 0.4, Lf[2] + 0.4, Lf[3] + 0.4, true), ag = [-yf - 0.2, uf.sm + 0.2, yf + 0.2, Ff];
for (Nf = 0; Nf < $f.length; Nf++) if (Yf.indexOf($f[Nf]) < 0 && Rd(Zf($f[Nf][0], $f[Nf][1]), Zf($f[Nf][2], $f[Nf][3]), ag)) return null;
}
return { s: vf, p: Cf, u: Df, n: Ef, g: uf, q: If, bb: Lf, lado: xf };
}
function Me(tf, uf, vf, wf) {
Vd();
function xf(Sf, Tf) {
var Uf = Sf.lab.indexOf(" #"), Vf = Tf && Uf > 0 ? Sf.lab.slice(0, Uf) : Sf.lab, Wf = Tf && Uf > 0 ? Sf.lab.slice(Uf + 1) : "";
var Xf = wf === 2, Yf = Xf ? 0.9 : (wf || vf ? 1.0 : Nd), Zf = wf || vf ? Ld * 0.85 : Ld, _f = Xf ? 1.0 : Od;
var $f = Sf.tipos.length ? (Sf.tipos.length - 1) * Yf + 1.2 : 0, ag = Math.max(vb.largTexto(Vf, Zf), Wf ? vb.largTexto(Wf, Zf) : 0);
return { c: Sf, l1: Vf, lab2: Wf, wl: vb.largTexto(Vf, Zf), w: Math.max($f, ag), solto: !!vf, pm: Yf, ht: Zf, sm: _f };
}
var yf = tf.cs.some(function (Sf) { return Sf.lab.indexOf(" #") > 0; });
var zf = tf.cs.map(function (Sf) { return xf(Sf, false); });
var Af = wf || vf ? 0.7 : 1.3, Bf = zf.reduce(function (Sf, Tf) { return Sf + Tf.w; }, 0) + Af * (zf.length - 1), Cf = null, Df = tf.L / 2, Ef;
for (var Ff = 1; Ff >= -1 && !Cf; Ff -= 2) for (var Gf = 0; Gf <= tf.L / 2 && !Cf; Gf += 1.5) for (var Hf = 0; Hf < (Gf ? 2 : 1) && !Cf; Hf++) {
var If = Df - Bf / 2 + (Hf ? -Gf : Gf), Jf = [], Kf = If;
for (Ef = 0; Ef < zf.length; Ef++) { var Lf = Le(tf, zf[Ef], Kf + zf[Ef].w / 2, [], Ff); if (!Lf || Jf.some(function (Sf) { return Ie(Lf.q, Sf.q); })) break; Jf.push(Lf); Kf += zf[Ef].w + Af; }
if (Ef === zf.length) Cf = Jf;
}
var Mf = [];
if (!Cf && (zf.length > 1 || yf)) {
var Nf = zf.map(function (Sf, Tf) {
var Uf = tf.L * (Tf + 0.5) / zf.length, Vf = [], Wf = yf && Sf.c.lab.indexOf(" #") > 0 ? [Sf, xf(Sf.c, true)] : [Sf];
Wf.forEach(function (Xf, Yf) {
for (var Zf = 1; Zf >= (Xf.lab2 ? 1 : -1); Zf -= 2) for (var _f = 0; _f <= tf.L && Vf.length < 40 * (Yf + 1); _f += 0.75) for (var $f = 0; $f < (_f ? 2 : 1); $f++) { var ag = Le(tf, Xf, Uf + ($f ? -_f : _f), [], Zf); if (ag) Vf.push(ag); }
});
return Vf;
});
var Of = [], Pf = [], Qf = [], Rf = 0;
(function Sf(Tf, Uf) {
if (++Rf > 4000) return;
if (Tf === zf.length) { if (Uf.length > Qf.length) Qf = Uf.slice(); return; }
if (Uf.length + zf.length - Tf <= Qf.length) return;
for (var Vf = 0; Vf < Nf[Tf].length && Qf.length < zf.length; Vf++) {
var Wf = Nf[Tf][Vf], Xf = [Wf.bb[0] - 0.4, Wf.bb[1] - 0.4, Wf.bb[2] + 0.4, Wf.bb[3] + 0.4];
if (Pf.some(function (Yf) { return He(Wf.q, Yf); }) || Uf.some(function (Yf) { return Ie(Wf.q, Yf.q); })) continue;
Pf.push(Xf); Uf.push(Wf); Sf(Tf + 1, Uf); Uf.pop(); Pf.pop();
}
if (Qf.length < zf.length) Sf(Tf + 1, Uf);
})(0, []);
if (Qf.length < zf.length && !uf) return false;
Of = Qf;
zf.forEach(function (Sf) { if (!Of.some(function (Tf) { return Tf.g.c === Sf.c; })) Mf.push(Sf.c); });
if (Of.length) Cf = Of;
}
if (!Cf) return false;
Cf.forEach(function (Sf) { Ne(tf, Sf); });
if (Mf.length) { tf.cs = Mf; return false; }
return true;
}
function Ne(tf, uf) {
var vf = uf.g.c, wf = uf.p, xf = uf.u, yf = uf.n, zf = uf.q;
Hd.push({ t: "o", c: [(zf[0][0] + zf[2][0]) / 2, (zf[0][1] + zf[2][1]) / 2], u: xf, v: yf, hu: Math.sqrt(Math.pow(zf[1][0] - zf[0][0], 2) + Math.pow(zf[1][1] - zf[0][1], 2)) / 2 - 0.15, hv: Math.sqrt(Math.pow(zf[3][0] - zf[0][0], 2) + Math.pow(zf[3][1] - zf[0][1], 2)) / 2 - 0.15 });
var Af = uf.g.ht, Bf = uf.g.sm;
vf.tipos.forEach(function (Jf, Kf) { var Lf = (Kf - (vf.tipos.length - 1) / 2) * uf.g.pm; na(rb, wf[0] + xf[0] * Lf, wf[1] + xf[1] * Lf, xf[0], xf[1], Jf, Bf); });
var Cf = uf.lado > 0 ? Bf + 0.5 : -(Bf + 0.5 + 0.76 * Af), Df = wf[0] + yf[0] * Cf, Ef = wf[1] + yf[1] * Cf, Ff = Math.atan2(xf[1], xf[0]) * 180 / Math.PI;
var Gf = Math.abs(Ff) < 0.5 ? 0 : Math.round(Ff * 10) / 10;
rb.texto(Df, Ef, uf.g.l1, Af, { al: "C", rot: Gf, attr: U("ELE-TEXTO") });
if (uf.g.lab2) { var Hf = -(Bf + 0.5 + 0.76 * Af); rb.texto(wf[0] + yf[0] * Hf, wf[1] + yf[1] * Hf, uf.g.lab2, Af, { al: "C", rot: Gf, attr: U("ELE-TEXTO") }); }
var If = [Df + yf[0] * 0.38 * Af, Ef + yf[1] * 0.38 * Af];
if (!vf.tipos.length) { Wc.numeros.push({ s: vf.lab, x: If[0], y: If[1], tipo: "dn", ref: wf, w: uf.g.wl }); Wc.naLinha.push({ k: tf.k, s: uf.s, p: wf, u: xf, lab: vf.lab, cid: vf.cid, tipos: [], q: uf.q }); return; }
Wc.numeros.push({ s: vf.lab, x: If[0], y: If[1], tipo: "lig", ref: wf, w: uf.g.wl });
Wc.marcas.push({ k: tf.k, a: tf.a, b: tf.b, p: wf, u: xf, cid: vf.cid, cids: [vf.cid], tipos: vf.tipos.slice(), papel: vf.papel });
Wc.naLinha.push({ k: tf.k, s: uf.s, p: wf, u: xf, lab: vf.lab, cid: vf.cid, tipos: vf.tipos.slice(), q: uf.q });
Xb.cond++;
}
function Oe(tf) {
var uf = tf.cs.filter(function (yf) { return yf.cid === "~dn"; })[0]; if (!uf || !tf.pts || tf.pts.length < 2) return;
var vf = tf.pts[0], wf = tf.pts[tf.pts.length - 1], xf = tf.pts[Math.floor(tf.pts.length / 2)];
sc.push({ sm: { cen: [(vf[0] + wf[0]) / 2, (vf[1] + wf[1]) / 2], q: xf, nrm: [1, 0], caixa: false }, l1: uf.lab, l2: "", lum: true, dn: true, k: tf.k });
}
function Pe(tf, uf) {
Vd();
Yc.forEach(function (Df) { ue[Df.a[0].toFixed(3) + "," + Df.a[1].toFixed(3) + "," + Df.b[0].toFixed(3) + "," + Df.b[1].toFixed(3)] = Df.k; });
var vf = tf.slice().sort(function (Df, Ef) { return (Ef.cs.length - Df.cs.length) || (Df.L - Ef.L); }), wf = [];
function xf(Df) { if (Df.cs.length && Me(Df)) Df.naLinha = true; }
function yf(Df) {
if (Df.naLinha) return;
if (!Df.cs.length) { Wc.semMarca++; Wc.semIdent.push({ k: Df.k, motivo: "sem-condutor", desenhado: true }); return; }
var Ef = Fe(Df, Df.cs);
if (Ef) { fe.push(Ef); return; }
wf.push(Df);
}
function zf(Df) {
var Ef = cd(Df, Df.L / 2), Ff = fe.filter(function (lg) { return lg.vivo && Math.hypot(lg.T[0] - Ef[0], lg.T[1] - Ef[1]) < 55; }).sort(function (lg, mg) { return Math.hypot(lg.T[0] - Ef[0], lg.T[1] - Ef[1]) - Math.hypot(mg.T[0] - Ef[0], mg.T[1] - Ef[1]); }).slice(0, 7), Gf = false, Hf, If;
Ff = Ff.slice(0, 5);
var Jf = []; for (Hf = 0; Hf < Ff.length; Hf++) Jf.push([Ff[Hf]]); for (Hf = 0; Hf < Math.min(Ff.length, 4); Hf++) for (If = Hf + 1; If < Math.min(Ff.length, 4); If++) Jf.push([Ff[Hf], Ff[If]]);
for (Hf = 0; Hf < Jf.length && !Gf; Hf++) {
var Kf = Jf[Hf], Lf = [];
Kf.forEach(function (lg) { lg.vivo = false; });
var Mf = Fe(Df, Df.cs), Nf = !!Mf;
if (Mf) { fe.push(Mf); Lf.push(Mf); }
for (If = 0; If < Kf.length && Nf; If++) { var Of = Fe(Kf[If].it, Kf[If].cs); if (Of) { fe.push(Of); Lf.push(Of); } else Nf = false; }
if (Nf) Gf = true; else { Lf.forEach(function (lg) { lg.vivo = false; }); Kf.forEach(function (lg) { lg.vivo = true; }); }
}
if (!Gf && Jb) { Df.semChamada = true; Wc.semMarca++; Wc.semChamada.push(Df.k); Wc.semIdent.push({ k: Df.k, motivo: "sem-lugar", desenhado: true }); Oe(Df); return; }
if (!Gf) {
var Pf = Md.filter(function (lg) { return lg.vivo !== false && Math.hypot(lg.cc[0] - Ef[0], lg.cc[1] - Ef[1]) < 70; }).sort(function (lg, mg) { return Math.hypot(lg.cc[0] - Ef[0], lg.cc[1] - Ef[1]) - Math.hypot(mg.cc[0] - Ef[0], mg.cc[1] - Ef[1]); });
for (Hf = 0; Hf < Pf.length && !Gf; Hf++) {
var Qf = Pf[Hf]; Qf.vivo = false;
var Rf = Ee(Df, Df.cs, false, false, 12).concat(Ee(Df, Df.cs, true, false, 12), Ee(Df, Df.cs, true, true, 8));
for (If = 0; If < Rf.length && !Gf; If++) {
fe.push(Rf[If]);
var Sf = _e(Qf.pref, Qf.wB, Qf.hB, Qf.poly, Qf);
if (!Sf) {
var Tf = Qf.hh0 || Qf.hh, Uf = Tf * 0.85 >= Q;
var Vf = Math.max.apply(null, Qf.linhas.map(function (lg) { return vb.largTexto(lg, Tf * 0.85); })), Wf = Qf.linhas.length * Tf * 0.85 * 1.4;
Sf = Uf ? _e(Qf.pref, Vf, Wf, Qf.poly, Qf) : null;
if (Sf) { Qf.hh0 = Tf; Qf.hh = Tf * 0.85; Qf.wB = Vf; Qf.hB = Wf; }
}
if (Sf) { Qf.cc = Sf; Qf.box = [Sf[0] - Qf.wB / 2, Sf[1] - Qf.hB / 2, Sf[0] + Qf.wB / 2, Sf[1] + Qf.hB / 2]; Qf.vivo = true; Gf = true; } else { Rf[If].vivo = false; }
}
if (!Gf) Qf.vivo = true;
}
}
if (!Gf) { var Xf = Fe(Df, Df.cs, true); if (Xf) { fe.push(Xf); Gf = true; } }
if (!Gf) {
if (Me(Df, true, true, 2)) { Df.naLinha = true; Gf = true; }
Vd(); ve = {}; we = {};
}
if (!Gf && Df.cs.length > 1) {
var Yf = Math.ceil(Df.cs.length / 2), Zf = Fe(Df, Df.cs.slice(0, Yf));
if (Zf) { fe.push(Zf); var _f = Fe(Df, Df.cs.slice(Yf)); if (_f) { fe.push(_f); Gf = true; } else Zf.vivo = false; }
}
if (!Gf) { var $f = Fe(Df, Df.cs, true, true); if ($f) { fe.push($f); Gf = true; } else if (Df.cs.length > 1) { var ag = Math.ceil(Df.cs.length / 2), bg = Fe(Df, Df.cs.slice(0, ag), true, true); if (bg) { fe.push(bg); var cg = Fe(Df, Df.cs.slice(ag), true, true); if (cg) { fe.push(cg); Gf = true; } else bg.vivo = false; } } }
if (!Gf && Df.cs.length > 1) {
var dg = [], eg = true;
for (Hf = 0; Hf < Df.cs.length && eg; Hf++) { var fg = Fe(Df, [Df.cs[Hf]], true, true); if (fg) { fe.push(fg); dg.push(fg); } else eg = false; }
if (eg) Gf = true; else dg.forEach(function (lg) { lg.vivo = false; });
}
if (!Gf) { var gg = Fe(Df, Df.cs, true, true, true); if (gg) { fe.push(gg); Gf = true; } }
if (!Gf && Df.cs.length > 1) {
var hg = [], ig = true;
for (Hf = 0; Hf < Df.cs.length && ig; Hf++) { var jg = Fe(Df, [Df.cs[Hf]], true, true, true); if (jg) { fe.push(jg); hg.push(jg); } else ig = false; }
if (ig) Gf = true; else hg.forEach(function (lg) { lg.vivo = false; });
}
if (!Gf && Df.cs.some(function (lg) { return lg.lab.indexOf(" #") > 0; })) { var kg = Fe(Df, Df.cs, true, true, false, true) || Fe(Df, Df.cs, true, true, true, true); if (kg) { fe.push(kg); Gf = true; } }
if (!Gf) { Df.semChamada = true; Wc.semMarca++; Wc.semChamada.push(Df.k); Wc.semIdent.push({ k: Df.k, motivo: "sem-lugar", desenhado: true }); Oe(Df); }
}
function Af() {
var Df = {};
fe.filter(function (Ef) { if (!Ef.vivo) return false; var Ff = Ef.T[0].toFixed(1) + "," + Ef.T[1].toFixed(1) + ":" + Ef.linhas.map(function (Gf) { return Gf.gs.map(function (Hf) { return Hf.g.c.lab; }).join("+"); }).join("/"); if (Df[Ff]) return false; Df[Ff] = 1; return true; }).forEach(Ge);
uf();
}
function Bf(Df) { if (!Df.naLinha && Df.cs.length && (Me(Df, false, false, 1) || Me(Df, false, true, 2) || (Df.cs.length > 1 && Me(Df, true)))) Df.naLinha = true; }
var Cf = vf.slice().sort(function (Df, Ef) { return ((Ef.a === "QD" || Ef.b === "QD") - (Df.a === "QD" || Df.b === "QD")) || (Df.L - Ef.L); });
cf(Cf, xf, function () { cf(Cf, Bf, function () { Vd(); cf(vf, yf, function () { cf(wf.slice(), zf, Af); }); }); });
}
function Qe(tf, uf) { return [Math.max(Hb[0], tf[0] - uf), Math.max(Hb[1], tf[1] - uf), Math.min(Hb[2], tf[0] + uf), Math.min(Hb[3], tf[1] + uf)]; }
var Re = 0;
function Se(tf, uf, vf, wf) {
var xf = null, yf = 1e18, zf = rb.tb || [];
for (var Af = tf[1] - wf; Af <= tf[1] + wf; Af += 0.5) for (var Bf = tf[0] - wf; Bf <= tf[0] + wf; Bf += 0.5) {
var Cf = (Bf - tf[0]) * (Bf - tf[0]) + (Af - tf[1]) * (Af - tf[1]); if (Cf >= yf) continue;
if (Bf - uf / 2 < Hb[0] || Bf + uf / 2 > Hb[2] || Af - vf / 2 < Hb[1] || Af + vf / 2 > Hb[3]) continue;
var Df = true; for (var Ef = 0; Ef < zf.length && Df; Ef++) { var Ff = zf[Ef]; if (Ff[0] < Bf + uf / 2 + 0.4 && Ff[2] > Bf - uf / 2 - 0.4 && Ff[1] < Af + vf / 2 + 0.4 && Ff[3] > Af - vf / 2 - 0.4) Df = false; }
if (Df) { yf = Cf; xf = [Bf, Af]; }
}
return xf;
}
function Te(tf, uf, vf, wf, xf) {
var yf = Math.max.apply(null, uf.map(function (Cf) { return vb.largTexto(Cf, vf); })), zf = uf.length * vf * 1.25;
for (var Af = 0; Af < wf.length; Af++) {
var Bf = rb.procura([tf[0], tf[1]], yf, zf, Qe(tf, wf[Af]), { passo: 0.5, folga: xf || 0.4 });
if (Bf) { uf.forEach(function (Cf, Df) { rb.texto(Bf[0], Bf[1] - zf / 2 + vf * 0.95 + Df * vf * 1.25, Cf, vf, { al: "C", attr: U("ELE-TEXTO") }); }); return true; }
}
Re++; return false;
}
function Ue(tf, uf) {
var vf, wf;
for (vf = 0; vf < Md.length; vf++) if (Md[vf] !== uf && Md[vf].vivo !== false && ie(tf, Md[vf].box, 0.5)) return false;
for (vf = 0; vf < fe.length; vf++) { var xf = fe[vf]; if (xf.vivo === false) continue; if (ie(tf, xf.box, 0.5)) return false; var yf = he(xf); for (wf = 0; wf < yf.length; wf++) if (Rd(yf[wf][0], yf[wf][1], [tf[0] - 0.4, tf[1] - 0.4, tf[2] + 0.4, tf[3] + 0.4])) return false; }
return true;
}
function Ve(tf, uf, vf, wf, xf, yf, zf) {
var Af = null, Bf = 1e18;
for (var Cf = wf[1] + vf / 2; Cf <= wf[3] - vf / 2 + 1e-9; Cf += yf) for (var Df = wf[0] + uf / 2; Df <= wf[2] - uf / 2 + 1e-9; Df += yf) {
var Ef = (Df - tf[0]) * (Df - tf[0]) + (Cf - tf[1]) * (Cf - tf[1]); if (Ef >= Bf) continue;
var Ff = [Df - uf / 2, Cf - vf / 2, Df + uf / 2, Cf + vf / 2], Gf = true;
for (var Hf = 0; Hf < Md.length && Gf; Hf++) if (Md[Hf] !== xf && Md[Hf].box && ie(Ff, Md[Hf].box, 0.5)) Gf = false;
if (Gf && zf(Ff)) { Bf = Ef; Af = [Df, Cf]; }
}
return Af;
}
function We(tf, uf, vf, wf, xf, yf) {
var zf = null, Af = 1e18, Bf = wf.length >= 3 ? wf.map(function (Zf) { return Zf[0]; }) : [tf[0]], Cf = wf.length >= 3 ? wf.map(function (Zf) { return Zf[1]; }) : [tf[1]], Df = yf ? 0 : 25;
var Ef = [Math.max(Hb[0], Math.min.apply(null, Bf) - Df), Math.max(Hb[1], Math.min.apply(null, Cf) - Df), Math.min(Hb[2], Math.max.apply(null, Bf) + Df), Math.min(Hb[3], Math.max.apply(null, Cf) + Df)];
for (var Ff = Ef[1] + vf / 2; Ff <= Ef[3] - vf / 2 + 1e-9; Ff += 1.0) for (var Gf = Ef[0] + uf / 2; Gf <= Ef[2] - uf / 2 + 1e-9; Gf += 1.0) {
var Hf = (Gf - tf[0]) * (Gf - tf[0]) + (Ff - tf[1]) * (Ff - tf[1]);
if (Hf >= Af) continue;
var If = [Gf - uf / 2, Ff - vf / 2, Gf + uf / 2, Ff + vf / 2], Jf = [If[0] - 0.3, If[1] - 0.3, If[2] + 0.3, If[3] + 0.3], Kf = true, Lf = 0, Mf;
if (yf) { for (Mf = 0; Mf < 9 && Kf; Mf++) { var Nf = [If[0] + uf * (Mf % 3) / 2, If[1] + vf * Math.floor(Mf / 3) / 2]; if (!ac(Nf, wf) || cc(Nf, wf) < 0.4) Kf = false; } if (!Kf) continue; }
for (Mf = 0; Mf < Md.length && Kf; Mf++) if (Md[Mf] !== xf && Md[Mf].box && ie(If, Md[Mf].box, 0.5)) Kf = false;
if (!Kf || ae(Jf[0], Jf[1], Jf[2], Jf[3])) continue;
for (Mf = 0; Mf < nc.length && Kf; Mf++) if (pf(If, nc[Mf].forma, 0.5)) Kf = false;
if (Kf && Jd(If, 0.5)) Kf = false;
if (!Kf) continue;
var Of = ++Xd, Pf = Math.floor(Jf[0] / Sd), Qf = Math.floor(Jf[2] / Sd), Rf = Math.floor(Jf[1] / Sd), Sf = Math.floor(Jf[3] / Sd);
for (var Tf = Pf; Tf <= Qf && Kf; Tf++) for (var Uf = Rf; Uf <= Sf && Kf; Uf++) {
var Vf = Td[Tf + "," + Uf]; if (!Vf) continue;
for (Mf = 0; Mf < Vf.length && Kf; Mf++) { var Wf = Vf[Mf]; if (Wd[Wf] === Of) continue; Wd[Wf] = Of; var Xf = rb.sg[Wf]; if (!Rd([Xf[0], Xf[1]], [Xf[2], Xf[3]], Jf)) continue; if (Wf < wd) Kf = false; else Lf++; }
}
if (!Kf) continue;
var Yf = Lf * 1e6 + Hf; if (Yf < Af) { Af = Yf; zf = [Gf, Ff]; }
}
return zf;
}
function Xe(tf, uf) {
var vf = tf.map(function (Of) { return Of[0]; }), wf = tf.map(function (Of) { return Of[1]; }), xf = Math.min.apply(null, vf), yf = Math.max.apply(null, vf), zf = Math.min.apply(null, wf), Af = Math.max.apply(null, wf);
var Bf = null, Cf = -1, Df = (yf - xf) / 24, Ef = (Af - zf) / 24, Ff = xf, Gf = zf, Hf = 24, If = 24;
for (var Jf = 0; Jf < 3; Jf++) {
for (var Kf = 0; Kf <= Hf; Kf++) for (var Lf = 0; Lf <= If; Lf++) {
var Mf = [Ff + Kf * Df, Gf + Lf * Ef]; if (!ac(Mf, tf)) continue;
var Nf = cc(Mf, tf) - (uf ? 0.02 * Math.hypot(Mf[0] - uf[0], Mf[1] - uf[1]) : 0); if (Nf > Cf) { Cf = Nf; Bf = Mf; }
}
if (!Bf) break;
Ff = Bf[0] - Df; Gf = Bf[1] - Ef; Df /= 6; Ef /= 6; Hf = 12; If = 12;
}
return Bf || uf || [(xf + yf) / 2, (zf + Af) / 2];
}
function Ye(tf) {
var uf = [tf[0] - 0.3, tf[1] - 0.3, tf[2] + 0.3, tf[3] + 0.3], vf, wf;
if (typeof bf === "number") {
var xf = ++Xd, yf = Math.floor(uf[0] / Sd), zf = Math.floor(uf[2] / Sd), Af = Math.floor(uf[1] / Sd), Bf = Math.floor(uf[3] / Sd);
for (var Cf = yf; Cf <= zf; Cf++) for (var Df = Af; Df <= Bf; Df++) {
var Ef = Td[Cf + "," + Df]; if (!Ef) continue;
for (vf = 0; vf < Ef.length; vf++) { var Ff = Ef[vf]; if (Ff < bf || Wd[Ff] === xf) continue; Wd[Ff] = xf; var Gf = rb.sg[Ff]; if (Rd([Gf[0], Gf[1]], [Gf[2], Gf[3]], uf)) return true; }
}
}
for (vf = 0; vf < fe.length; vf++) { var Hf = fe[vf]; if (Hf.vivo === false) continue; if (ie(tf, Hf.box, 0.3)) return true; var If = he(Hf); for (wf = 0; wf < If.length; wf++) if (Rd(If[wf][0], If[wf][1], uf)) return true; }
return false;
}
function Ze(tf) {
var uf = [tf[0] - 0.2, tf[1] - 0.2, tf[2] + 0.2, tf[3] + 0.2], vf = ++Xd, wf = Math.floor(uf[0] / Sd), xf = Math.floor(uf[2] / Sd), yf = Math.floor(uf[1] / Sd), zf = Math.floor(uf[3] / Sd);
for (var Af = wf; Af <= xf; Af++) for (var Bf = yf; Bf <= zf; Bf++) {
var Cf = Td[Af + "," + Bf]; if (!Cf) continue;
for (var Df = 0; Df < Cf.length; Df++) { var Ef = Cf[Df]; if (Ef >= wd || Wd[Ef] === vf) continue; Wd[Ef] = vf; var Ff = rb.sg[Ef]; if (Rd([Ff[0], Ff[1]], [Ff[2], Ff[3]], uf)) return true; }
}
return false;
}
function _e(tf, uf, vf, wf, xf) {
var yf = null, zf = 1e18, Af, Bf, Cf = wf.map(function (Lf) { return Lf[0]; }), Df = wf.map(function (Lf) { return Lf[1]; });
var Ef = [Math.min.apply(null, Cf), Math.min.apply(null, Df), Math.max.apply(null, Cf), Math.max.apply(null, Df)];
for (var Ff = tf[1] - 40; Ff <= tf[1] + 40; Ff += 1.0) for (var Gf = tf[0] - 60; Gf <= tf[0] + 60; Gf += 1.0) {
var Hf = (Gf - tf[0]) * (Gf - tf[0]) + (Ff - tf[1]) * (Ff - tf[1]); if (Hf >= zf) continue;
if (Gf - uf / 2 < Ef[0] || Gf + uf / 2 > Ef[2] || Ff - vf / 2 < Ef[1] || Ff + vf / 2 > Ef[3]) continue;
var If = true, Jf = [Gf - uf / 2, Ff - vf / 2, Gf + uf / 2, Ff + vf / 2];
if (!ac([Jf[0], Jf[1]], wf) || !ac([Jf[2], Jf[1]], wf) || !ac([Jf[0], Jf[3]], wf) || !ac([Jf[2], Jf[3]], wf)) continue;
if (!be(Jf, 0.3, true) || (ud && vd(Jf))) continue;
for (Af = 0; Af < 3 && If; Af++) for (Bf = 0; Bf < 3 && If; Bf++) { var Kf = [Gf - uf / 2 + uf * Af / 2, Ff - vf / 2 + vf * Bf / 2]; if (!ac(Kf, wf) || cc(Kf, wf) < 0.4) If = false; }
if (If && Ue(Jf, xf)) { zf = Hf; yf = [Gf, Ff]; }
}
return yf;
}
var $e = ub.etapas || null, af = null, bf;
function cf(tf, uf, vf) { if ($e) $e.laco(tf, uf, vf); else { tf.forEach(function (wf) { uf(wf); }); vf(); } }
function df(tf) { if ($e) $e.fim(tf); else af = tf; }
Vd();
var ef = {}, ff = [];
function gf(tf, uf, vf, wf, xf) {
var yf = tf.split(/\s+/); if (yf.length < 2) return null;
var zf = [uf, R(2.4), R(2.0)].filter(function (Kf, Lf, Mf) { return Mf.indexOf(Kf) === Lf && Kf <= uf; });
for (var Af = 0; Af < zf.length; Af++) {
var Bf = zf[Af], Cf = Math.max.apply(null, yf.map(function (Kf) { return vb.largTexto(Kf, Bf); })), Df = {};
var Ef = [vb.largTexto(tf, Bf) * 0.62, Cf].map(function (Kf) { return vb.quebrar(tf, Bf, Math.max(Kf, Cf) + 1e-6); }).filter(function (Kf) { var Lf = Kf.join("|"); if (Df[Lf] || Kf.length < 2) return false; Df[Lf] = 1; return true; });
for (var Ff = 0; Ff < 2; Ff++) for (var Gf = 0; Gf < Ef.length; Gf++) {
var Hf = Math.max.apply(null, Ef[Gf].map(function (Kf) { return vb.largTexto(Kf, Bf); })), If = Ef[Gf].length * Bf * 1.4;
var Jf = Ff ? We(vf, Hf, If, wf, xf, true) : _e(vf, Hf, If, wf, xf);
if (Jf) return { cc: Jf, linhas: Ef[Gf], w: Hf, h: If, hh: Bf, mascara: !!Ff };
}
}
return null;
}
function hf(tf) {
var uf = j(tf.nome).toUpperCase() + "|" + (k(tf.area) ? tf.area.toFixed(1) : "") + "|" + (k(tf.cx) ? tf.cx.toFixed(1) : "") + "|" + (k(tf.cz) ? tf.cz.toFixed(1) : ""); if (ef[uf]) return; ef[uf] = 1;
var vf = tf.cls && tf.cls.grupo || "demais", wf = ub.blocoCurto ? [j(tf.nome), n(tf.area, 2) + " m²"] : [j(tf.nome).toUpperCase(), "Área=" + n(tf.area, 2) + " m²", "Perímetro=" + n(tf.perimetro, 2) + " m",
"Quant. mín. de TUGs=" + (zb && k(tf.area) && k(tf.perimetro) ? zb.nTug(vf, tf.area, tf.perimetro, yb) : "-"), "Pot. de iluminação=" + (zb && k(tf.area) ? n(zb.vaIluminacao(tf.area, yb), 0) + " VA" : "-")];
var xf = R(ub.blocoCurto ? 3.0 : 1.45), yf = ub.blocoCurto ? [xf, R(2.2)] : null, zf = Math.max.apply(null, wf.map(function (Lf, Mf) { return vb.largTexto(Lf, yf ? yf[Mf] : xf); })), Af = yf ? (yf[0] + yf[1]) * 1.4 : wf.length * xf * 1.4, Bf = Lb(tf.cx, tf.cz), Cf = null, Df = [10, 20, 35, 60, 90, 130];
var Ef = i(tf.pts).map(function (Lf) { return Lb(Lf[0], Lf[1]); });
if (Ef.length >= 3) Bf = Xe(Ef, ac(Bf, Ef) ? Bf : null);
var Ff = { linhas: wf, hh: xf, hs: yf, wB: zf, hB: Af, pref: Bf, poly: Ef, vivo: true, amb: tf.id };
if (Ef.length >= 3) {
if (td.length) { ud = true; Cf = _e(Bf, zf, Af, Ef, Ff); ud = false; }
if (!Cf) Cf = _e(Bf, zf, Af, Ef, Ff);
if (!Cf) { Cf = We(Bf, zf, Af, Ef, Ff, true); if (Cf) Ff.mascara = true; }
if (!Cf) {
var Gf = [wf[0]], Hf = vb.largTexto(wf[0], xf), If = xf * 1.4;
Cf = _e(Bf, Hf, If, Ef, Ff) || null;
if (!Cf) { Cf = We(Bf, Hf, If, Ef, Ff, true); if (Cf) Ff.mascara = true; }
if (!Cf && ub.blocoCurto) {
var Jf = gf(wf[0], xf, Bf, Ef, Ff);
if (Jf) { Cf = Jf.cc; Gf = Jf.linhas; Hf = Jf.w; If = Jf.h; Ff.hh = Jf.hh; Ff.hs = null; Ff.cinza = true; Ff.nomeTodo = wf[0]; if (Jf.mascara) Ff.mascara = true; }
}
if (!Cf) { ff.push({ x: tf, nome: wf[0], w: Hf, h: If, hh: xf, poly: Ef, pref: Bf }); return; }
Ff.linhas = Gf; Ff.wB = zf = Hf; Ff.hB = Af = If; Ff.soNome = true;
}
Ff.cc = Cf; Ff.box = [Cf[0] - zf / 2, Cf[1] - Af / 2, Cf[0] + zf / 2, Cf[1] + Af / 2]; Md.push(Ff);
return;
}
for (var Kf = 0; Kf < Df.length && !Cf; Kf++) Cf = Ve(Bf, zf, Af, Qe(Bf, Df[Kf]), Ff, 0.5, function (Lf) { return be(Lf, 0.3, true); });
if (!Cf) { Cf = We(Bf, zf, Af, Ef, Ff); if (Cf) Ff.mascara = true; }
Cf = Cf || Ve(Bf, zf, Af, Qe(Bf, 50), Ff, 0.5, qf) || Bf;
Ff.cc = Cf; Ff.box = [Cf[0] - zf / 2, Cf[1] - Af / 2, Cf[0] + zf / 2, Cf[1] + Af / 2]; Md.push(Ff);
}
function jf(tf, uf) {
var vf = _b(tf, uf), wf = Math.max(2, Math.ceil(vf / 0.6)), xf, yf, zf = 0, Af = re();
for (xf = 0; xf < Md.length; xf++) if (ie([Math.min(tf[0], uf[0]), Math.min(tf[1], uf[1]), Math.max(tf[0], uf[0]), Math.max(tf[1], uf[1])], Md[xf].box, 0.4) && Rd(tf, uf, [Md[xf].box[0] - 0.4, Md[xf].box[1] - 0.4, Md[xf].box[2] + 0.4, Md[xf].box[3] + 0.4])) return -1;
for (xf = 0; xf <= wf; xf++) {
var Bf = tf[0] + (uf[0] - tf[0]) * xf / wf, Cf = tf[1] + (uf[1] - tf[1]) * xf / wf;
if (ae(Bf - 0.35, Cf - 0.35, Bf + 0.35, Cf + 0.35)) return -1;
for (yf = 0; yf < Af.length; yf++) if (Math.abs(Af[yf].x - Bf) < Af[yf].rc + 0.5 && Math.abs(Af[yf].y - Cf) < Af[yf].rc + 0.5 && jc([Bf, Cf], Af[yf].f, 0.4)) return -1;
}
var Df = Yd(tf[0], tf[1], uf[0], uf[1]);
for (xf = 0; xf < Df.length; xf++) if (Pd(tf, uf, [Df[xf][0], Df[xf][1]], [Df[xf][2], Df[xf][3]])) zf++;
return zf;
}
function kf(tf) {
var uf = tf.poly, vf = uf.map(function (Qf) { return Qf[0]; }), wf = uf.map(function (Qf) { return Qf[1]; }), xf = [], yf = [], zf = null, Af = 1e18, Bf, Cf, Df, Ef, Ff = re();
for (var Gf = 0; Gf < (ub.blocoCurto ? 2 : 1) && !xf.length; Gf++) for (Cf = Math.min.apply(null, wf) + 0.6; Cf < Math.max.apply(null, wf); Cf += 0.8) for (Bf = Math.min.apply(null, vf) + 0.6; Bf < Math.max.apply(null, vf); Bf += 0.8) {
var Hf = [Bf, Cf]; if (!ac(Hf, uf) || cc(Hf, uf) < (Gf ? 0.5 : 0.9) || (Gf ? ae(Bf - 0.5, Cf - 0.5, Bf + 0.5, Cf + 0.5) : !be([Bf - 0.5, Cf - 0.5, Bf + 0.5, Cf + 0.5], 0.2, true))) continue;
for (Df = 0; Df < Ff.length; Df++) if (jc(Hf, Ff[Df].f, 0.9)) break;
if (Df === Ff.length) xf.push(Hf);
}
if (!xf.length) return false;
var If = Qe(tf.pref, 55);
for (Cf = If[1] + tf.h / 2; Cf <= If[3] - tf.h / 2; Cf += 1.5) for (Bf = If[0] + tf.w / 2; Bf <= If[2] - tf.w / 2; Bf += 1.5) yf.push([Bf, Cf, Math.hypot(Bf - tf.pref[0], Cf - tf.pref[1])]);
yf.sort(function (Qf, Rf) { return Qf[2] - Rf[2]; });
var Jf = Math.max.apply(null, xf.map(function (Qf) { return _b(Qf, tf.pref); }));
for (Df = 0; Df < yf.length; Df++) {
var Kf = yf[Df][0], Lf = yf[Df][1], Mf = [Kf - tf.w / 2, Lf - tf.h / 2, Kf + tf.w / 2, Lf + tf.h / 2];
if (yf[Df][2] - Jf - tf.w / 2 - 1 > Af) break;
if (!be(Mf, 0.6, true) || Jd(Mf, 0.6)) continue;
var Nf = true; for (Ef = 0; Ef < Md.length && Nf; Ef++) if (ie(Mf, Md[Ef].box, 0.8)) Nf = false;
for (Ef = 0; Ef < Ff.length && Nf; Ef++) if (pf(Mf, Ff[Ef].f, 0.6)) Nf = false;
if (!Nf) continue;
var Of = ce.some(function (Qf) { return ac([Kf, Lf], Qf.pts) || ac([Mf[0], Lf], Qf.pts) || ac([Mf[2], Lf], Qf.pts); }) ? 30 : 0;
[[Mf[0] - 0.7, Lf], [Mf[2] + 0.7, Lf], [Kf, Mf[1] - 0.5], [Kf, Mf[3] + 0.5]].forEach(function (Qf, Rf) {
for (var Sf = 0; Sf < xf.length; Sf++) {
var Tf = _b(Qf, xf[Sf]) + Of + (Rf > 1 ? 1.5 : 0); if (Tf >= Af) continue;
var Uf = jf(Qf, xf[Sf]); if (Uf < 0) continue;
Tf += 6 * Uf; if (Tf < Af) { Af = Tf; zf = { c: [Kf, Lf], box: Mf, de: Qf, ate: xf[Sf] }; }
}
});
}
if (!zf) return false;
A(rb, zf.de[0], zf.de[1], zf.ate[0], zf.ate[1], "ELE-TEXTO");
var Pf = []; for (Df = 0; Df < 8; Df++) Pf.push([zf.ate[0] + 0.45 * Math.cos(Df * Math.PI / 4), zf.ate[1] + 0.45 * Math.sin(Df * Math.PI / 4)]);
rb.cheio(Pf, "#000", U("ELE-TEXTO"));
(tf.linhas || [tf.nome]).forEach(function (Qf, Rf) { rb.texto(zf.c[0], zf.c[1] - tf.h / 2 + tf.hh * 0.95 + Rf * tf.hh * 1.4, Qf, tf.hh, { al: "C", cor: ub.blocoCurto ? "#1f2328" : (tf.linhas ? "#5c5c5c" : undefined), peso: ub.blocoCurto ? 0.2 : undefined, attr: U("ELE-TEXTO") }); });
Vd();
tf.feito = { amb: tf.x.id, c: zf.c.slice(), box: zf.box.slice(), mascara: false, soNome: true, nome: tf.nome, guia: [zf.de.slice(), zf.ate.slice()] };
return true;
}
function lf() {
bf = rb.sg.length;
if (ff.length) {
Ib("ambientes");
ff.forEach(function (tf) {
if (kf(tf)) return;
if (ub.blocoCurto && /\s/.test(tf.nome)) {
var uf = { hh: tf.hh, w: tf.w, h: tf.h }, vf = [R(2.4), R(2.0)].some(function (wf) {
var xf = Math.max.apply(null, tf.nome.split(/\s+/).map(function (yf) { return vb.largTexto(yf, wf); }));
return [0.62, 0].some(function (yf) {
tf.linhas = vb.quebrar(tf.nome, wf, Math.max(vb.largTexto(tf.nome, wf) * yf, xf) + 1e-6); tf.hh = wf; tf.h = tf.linhas.length * wf * 1.4;
tf.w = Math.max.apply(null, tf.linhas.map(function (zf) { return vb.largTexto(zf, wf); }));
return kf(tf);
});
});
if (vf) return;
tf.linhas = null; tf.hh = uf.hh; tf.w = uf.w; tf.h = uf.h;
}
Md.push({ linhas: [tf.nome], hh: tf.hh, wB: tf.w, hB: tf.h, pref: tf.pref, poly: tf.poly, vivo: true, amb: tf.x.id, mascara: true, soNome: true, cc: tf.pref, box: [tf.pref[0] - tf.w / 2, tf.pref[1] - tf.h / 2, tf.pref[0] + tf.w / 2, tf.pref[1] + tf.h / 2] });
});
}
Ib("fiacao");
Pe(Xc, nf);
}
function mf() {
var tf = vb.largTexto(e, 2.8), uf = 3.5, vf = null, wf = 1e18, xf = vc ? Math.atan2(vc.nz, vc.nx) : 0;
var yf = hc(wc, xf, -0.15 * Cb - 2, 2, -0.14 * Cb, 0.14 * Cb);
Vd();
for (var zf = 0; zf < 3 && !vf; zf++) for (var Af = zf === 1 ? 32 : 16, Bf = -Af; Bf <= Af; Bf += 0.7) for (var Cf = -Af; Cf <= Af; Cf += 0.7) {
var Df = Cf * Cf + Bf * Bf; if (Df >= wf) continue;
var Ef = tc[0] + Cf, Ff = tc[1] + Bf, Gf = [Ef - tf / 2, Ff - uf / 2, Ef + tf / 2, Ff + uf / 2], Hf = true;
if (Gf[0] < Hb[0] || Gf[2] > Hb[2] || Gf[1] < Hb[1] || Gf[3] > Hb[3] || ae(Gf[0] - 0.4, Gf[1] - 0.4, Gf[2] + 0.4, Gf[3] + 0.4) || Ze(Gf) || Ye(Gf) || Jd(Gf, 0.5)) continue;
if (pf(Gf, yf, 0.6) || Ke.some(function (Mf) { return ac([Ef, Ff], Mf); })) continue;
for (var If = 0; If < nc.length && Hf; If++) if (pf(Gf, nc[If].forma, 0.5)) Hf = false;
for (var Jf = 0; Jf < Md.length && Hf; Jf++) if (ie(Gf, Md[Jf].box, 1)) Hf = false;
for (var Kf = 0; Kf < Wc.naLinha.length && Hf; Kf++) if (Ie([[Gf[0], Gf[1]], [Gf[2], Gf[1]], [Gf[2], Gf[3]], [Gf[0], Gf[3]]], Wc.naLinha[Kf].q)) Hf = false;
if (zf < 2) for (var Lf = 0; Lf < Yc.length && Hf; Lf++) if (Rd(Yc[Lf].a, Yc[Lf].b, [Gf[0] - 0.5, Gf[1] - 0.5, Gf[2] + 0.5, Gf[3] + 0.5])) Hf = false;
if (Hf) { wf = Df; vf = [Ef, Ff]; }
}
if (vf) rb.texto(vf[0], vf[1] - uf / 2 + 2.8 * 0.95, e, 2.8, { al: "C", attr: U("ELE-TEXTO") }); else Te(tc, [e], 2.8, [4, 8, 16]);
}
function nf() {
if (tc) { Kb(sb.quadro && sb.quadro.id); mf(); Kb(null); }
Ib("ambientes");
Wc.blocos = Md.map(function (tf) { return { amb: tf.amb, c: tf.cc.slice(), box: tf.box.slice(), mascara: !!tf.mascara, soNome: !!tf.soNome, nome: tf.nomeTodo || tf.linhas[0] }; }).concat(ff.map(function (tf) { return tf.feito; }).filter(Boolean));
Md.forEach(function (tf) { if (tf.mascara) rb.fundo(tf.box[0] - 0.35, tf.box[1] - 0.35, tf.box[2] - tf.box[0] + 0.7, tf.box[3] - tf.box[1] + 0.7, "#ffffff"); tf.linhas.forEach(function (uf, vf) { var wf = tf.hs ? tf.hs[vf] : tf.hh, xf = tf.hs ? tf.cc[1] - tf.hB / 2 + (vf ? tf.hs[0] * 1.4 : 0) + wf * 0.95 : tf.cc[1] - tf.hB / 2 + tf.hh * 0.95 + vf * tf.hh * 1.4; var yf = ub.blocoCurto && (tf.soNome || !vf); rb.texto(tf.cc[0], xf, uf, wf, { al: "C", cor: yf ? "#1f2328" : (tf.hs || tf.cinza ? "#5c5c5c" : undefined), peso: yf ? 0.2 : undefined, attr: U("ELE-TEXTO") }); }); });
sf();
}
function pf(tf, uf, vf) {
var wf, xf, yf = (uf.t === "c" ? uf.r : uf.hu + uf.hv) + vf;
if (uf.c[0] + yf < tf[0] || uf.c[0] - yf > tf[2] || uf.c[1] + yf < tf[1] || uf.c[1] - yf > tf[3]) return false;
for (wf = 0; wf <= 4; wf++) for (xf = 0; xf <= 4; xf++) if (jc([tf[0] + (tf[2] - tf[0]) * wf / 4, tf[1] + (tf[3] - tf[1]) * xf / 4], uf, vf)) return true;
if (uf.t === "c") return false;
var zf = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]];
for (wf = 0; wf < zf.length; wf++) { var Af = uf.c[0] + uf.u[0] * uf.hu * zf[wf][0] + uf.v[0] * uf.hv * zf[wf][1], Bf = uf.c[1] + uf.u[1] * uf.hu * zf[wf][0] + uf.v[1] * uf.hv * zf[wf][1]; if (Af > tf[0] - vf && Af < tf[2] + vf && Bf > tf[1] - vf && Bf < tf[3] + vf) return true; }
return false;
}
function qf(tf) { var uf = rb.tb || []; for (var vf = 0; vf < uf.length; vf++) { var wf = uf[vf]; if (wf[0] < tf[2] + 0.3 && wf[2] > tf[0] - 0.3 && wf[1] < tf[3] + 0.3 && wf[3] > tf[1] - 0.3) return false; } return true; }
function rf(tf) {
Kb(tf.sm && tf.sm.p ? tf.sm.p.id : null);
var uf = tf.sm, vf = [tf.l1, tf.l2].filter(function (zf) { return zf !== "" && zf != null; }), wf = null;
function xf(zf) {
if (wf && wf.d2 <= 121) return;
var Af = Math.max.apply(null, vf.map(function (Qf) { return vb.largTexto(Qf, zf); })), Bf = vf.length * zf * 1.25, Cf = null, Df = wf ? wf.d2 : 1e18;
for (var Ef = -16; Ef <= 16; Ef += 0.7) for (var Ff = -16; Ff <= 16; Ff += 0.7) {
var Gf = Ff * Ff + Ef * Ef; if (Gf >= Df) continue;
var Hf = uf.cen[0] + Ff, If = uf.cen[1] + Ef, Jf = [Hf - Af / 2, If - Bf / 2, Hf + Af / 2, If + Bf / 2], Kf = true;
if (Jf[0] < Hb[0] || Jf[2] > Hb[2] || Jf[1] < Hb[1] || Jf[3] > Hb[3]) continue;
if (uf.caixa) for (var Lf = 0; Lf < 4 && Kf; Lf++) { var Mf = Lf % 2 ? Jf[2] : Jf[0], Nf = Lf < 2 ? Jf[1] : Jf[3]; if ((Mf - uf.q[0]) * uf.nrm[0] + (Nf - uf.q[1]) * uf.nrm[1] < 0.3) Kf = false; }
for (var Of = 0; Of < nc.length && Kf; Of++) if (pf(Jf, nc[Of].forma, 0.5)) Kf = false;
if (Kf && Jd(Jf, 0.5)) Kf = false;
if (Kf && ub.blocoCurto) for (var Pf = 0; Pf < Md.length && Kf; Pf++) if (ie(Jf, Md[Pf].box, 1.5)) Kf = false;
if (Kf && ud && vd(Jf)) Kf = false;
if (Kf && be(Jf, 0.2, true)) { Df = Gf; Cf = [Hf, If]; }
}
if (Cf) wf = { d2: Df, c: Cf, hh: zf, w: Af, h2: Bf };
}
var yf = ub.blocoCurto ? [tf.lum ? 2.0 : 2.4] : [2.8, 2.2];
if (ub.blocoCurto && td.length) { ud = true; yf.forEach(xf); ud = false; }
if (!wf) yf.forEach(xf);
if (!tf.lum) (ub.blocoCurto ? [2.4, 2.0] : [2.2, 2.0]).forEach(function (zf) {
if (wf && wf.d2 <= 121) return;
var Af = Math.max.apply(null, vf.map(function (Nf) { return vb.largTexto(Nf, zf); })), Bf = vf.length * zf * 1.25, Cf = null, Df = 1e18;
for (var Ef = -20; Ef <= 20; Ef += 0.7) for (var Ff = -20; Ff <= 20; Ff += 0.7) {
var Gf = Ff * Ff + Ef * Ef; if (Gf >= Df) continue;
var Hf = uf.cen[0] + Ff, If = uf.cen[1] + Ef, Jf = [Hf - Af / 2, If - Bf / 2, Hf + Af / 2, If + Bf / 2], Kf = true;
if (Jf[0] < Hb[0] || Jf[2] > Hb[2] || Jf[1] < Hb[1] || Jf[3] > Hb[3]) continue;
if (ae(Jf[0] - 0.3, Jf[1] - 0.3, Jf[2] + 0.3, Jf[3] + 0.3) || Ze(Jf) || Ye(Jf)) continue;
for (var Lf = 0; Lf < nc.length && Kf; Lf++) if (pf(Jf, nc[Lf].forma, 0.5)) Kf = false;
if (Kf && Jd(Jf, 0.5)) Kf = false;
if (Kf) { var Mf = {}; Yc.forEach(function (Nf) { if (!Mf[Nf.k] && Rd(Nf.a, Nf.b, Jf)) Mf[Nf.k] = 1; }); Gf += 45 * Object.keys(Mf).length + (uf.caixa && (Hf - uf.q[0]) * uf.nrm[0] + (If - uf.q[1]) * uf.nrm[1] < 0.3 ? 200 : 0); if (Gf < Df) { Df = Gf; Cf = [Hf, If]; } }
}
if (Cf && (!wf || Df < wf.d2 + 0)) { wf = { d2: Df, c: Cf, hh: zf, w: Af, h2: Bf }; rb.fundo(Cf[0] - Af / 2 - 0.3, Cf[1] - Bf / 2 - 0.3, Af + 0.6, Bf + 0.6, "#ffffff"); Wc.rotMascara = (Wc.rotMascara || 0) + 1; }
});
if (!wf && tf.lum) { if (tf.dn) { Wc.dnSemLugar = (Wc.dnSemLugar || 0) + 1; } else if (tf.alt) Wc.altSemLugar = (Wc.altSemLugar || 0) + 1; else Wc.lumSemLugar = (Wc.lumSemLugar || 0) + 1; return; }
if (!wf) { Re++; return; }
vf.forEach(function (zf, Af) { rb.texto(wf.c[0], wf.c[1] - wf.h2 / 2 + wf.hh * 0.95 + Af * wf.hh * 1.25, zf, wf.hh, { al: "C", attr: U("ELE-TEXTO") }); });
Wc.numeros.push({ s: vf.join(" "), x: wf.c[0], y: wf.c[1], tipo: "pt", ref: uf.cen, w: wf.w });
if (tf.dn) (Wc.dnSoltos = Wc.dnSoltos || []).push(tf.k);
}
function sf() {
Ib("textos");
Vd();
cf(sc, rf, function () {
Kb(null);
if (sd.teto) Ub.el = 1; if (sd.par) Ub.elw = 1; if (sd.piso) Ub.elp = 1;
if (Xc.some(function (tf) { return tf.cs && tf.cs.some(function (uf) { return uf.tipos && uf.tipos.length; }); })) Ub.cond = 1;
df({ nLig: Yb, nTronco: Zb, omitidos: Re, nSimb: nc.length, legUso: Ub, diag: Wc, uso: Xb, lc: Rb });
});
}
cf(Bb, hf, lf);
return af;
}
function cb(rb, sb, tb, ub, vb, wb) {
var xb = wb.circuitos, yb = 0, zb = Z(wb), Ab = {}, Bb = 9.6, Cb = 2.0;
zb.linhas.forEach(function (Xb) { Ab[Xb.ci.id] = Xb.ok ? Xb.ci.fases : null; });
xb.forEach(function (Xb) { if (k(Xb.dim.va)) yb += Xb.dim.va; });
var Db = xb.length, Eb = tb + 0.24 * vb, Fb = tb + 0.37 * vb, Gb = tb + 0.275 * vb, Hb = tb + 0.325 * vb, Ib = tb + 0.52 * vb, Jb = tb + 0.60 * vb, Kb = tb + 0.725 * vb, Lb = tb + vb - Kb - 1;
var Mb = ub + 26, Nb = Mb + Db * Bb + 4, Ob = 0.48 * vb;
B(rb, tb, ub, Ob, Nb - ub + 4, "ELE-QD");
C(rb, tb + 0.12 * vb * 0.0 + 12, ub + 7, "Painel  QD1" + (wb.quadro && wb.quadro.ambNome ? " (" + j(wb.quadro.ambNome) + ")" : ""), 3.4);
C(rb, tb + 12, ub + 13.5, "Pot. Instalada", 3.2); C(rb, tb + 52, ub + 13.5, n(yb, 0) + " VA", 3.2);
C(rb, tb + 12, ub + 20, "Pot. Demanda", 3.2); C(rb, tb + 52, ub + 20, k(wb.demanda.demanda_kVA) ? n(wb.demanda.demanda_kVA * 1000, 0) + " VA" : "não verificado", 3.2, { cor: k(wb.demanda.demanda_kVA) ? undefined : s.vermelho });
A(rb, Eb, Mb - 3, Eb, Nb, "ELE-BARRA");
var Pb = {}; i(wb.drs).forEach(function (Xb) { Pb[Xb.id] = Xb; });
var Qb = xb.filter(function (Xb) { return !Xb.drId; });
i(wb.drs).forEach(function (Xb) { xb.filter(function (Yb) { return Yb.drId === Xb.id; }).forEach(function (Yb) { Qb.push(Yb); }); });
var Rb = Mb + Bb / 2, Sb = {}, Tb = {};
Qb.forEach(function (Xb) {
var Yb = Xb.dim, Zb = Ab[Xb.id], _b = Xb.drId ? Pb[Xb.drId] : null;
rb.ponto(Eb, Rb, 1.0);
if (_b) {
if (!Sb[_b.id]) {
Sb[_b.id] = 1; Tb[_b.id] = [Rb];
A(rb, Eb, Rb, Gb - 4.5, Rb, "ELE-CIRC"); qa(rb, Gb, Rb + 0.5, 6); A(rb, Gb + 4.5, Rb, Hb, Rb, "ELE-CIRC"); rb.ponto(Hb, Rb, 1.0);
C(rb, Gb, Rb - 4.4, "In:" + (_b.In || "?") + "A-30mA", 1.8, { al: "C", cor: _b.In ? undefined : s.vermelho });
} else { Tb[_b.id].push(Rb); }
A(rb, Hb, Rb, Fb - 4.6, Rb, "ELE-CIRC");
} else A(rb, Eb, Rb, Fb - 4.6, Rb, "ELE-CIRC");
pa(rb, Fb, Rb, Xb.polos || 1); A(rb, Fb + 4.6, Rb, Kb, Rb, "ELE-CIRC");
C(rb, Fb, Rb - 6.4, (Xb.polos || "?") + "P/" + (Yb.In || "?") + "A", 1.9, { al: "C", cor: Yb.In ? undefined : s.vermelho });
na(rb, Ib - 1.6, Rb, 0, 1, "N", 2.0); na(rb, Ib, Rb, 0, 1, "F", 2.0); na(rb, Ib + 1.6, Rb, 0, 1, "F", 2.0); na(rb, Ib + 3.4, Rb, 0, 1, "PE", 2.0);
C(rb, Ib + 1.2, Rb - 3.6, Xb.id.replace(/^C/, ""), 1.9, { al: "C" }); C(rb, Ib + 1.2, Rb + 3.6, "# " + o(Yb.secao) + "mm²", 1.9, { al: "C", cor: k(Yb.secao) ? undefined : s.vermelho });
C(rb, Jb, Rb - 1.0, "POT.: (" + n(Yb.va, 0) + " VA)", 1.9, { cor: k(Yb.va) ? undefined : s.vermelho });
C(rb, Jb + 1.6, Rb + 3.6, Zb ? "FASE " + Zb.split("").join("+") : "SEM FASE", 1.9, { cor: Zb ? undefined : s.vermelho });
rb.fundo(Kb, Rb - 3.2, Lb, 6.4, "#fff"); B(rb, Kb, Rb - 3.2, Lb, 6.4, "ELE-SIMBOLO");
var $b = sb.quebrar(Xb.id.replace(/^C/, "") + "-" + Xb.nome, 1.9, Lb - 3);
if ($b.length > 2) $b = [$b[0], $b[1]];
$b.forEach(function (ac, bc) { C(rb, Kb + Lb / 2, Rb + (bc - ($b.length - 1) / 2) * 2.5, ac, 1.9, { al: "C", meio: true, cor: Yb.ok ? undefined : s.vermelho }); });
Rb += Bb;
});
Object.keys(Tb).forEach(function (Xb) { var Yb = Tb[Xb]; if (Yb.length > 1) A(rb, Hb, Yb[0], Hb, Yb[Yb.length - 1], "ELE-CIRC"); });
var Ub = Mb + Db * Bb * 0.55, Vb = tb + 0.12 * vb;
A(rb, tb - 4, Ub, Eb, Ub, "ELE-CIRC"); pa(rb, tb + 0.055 * vb, Ub, wb.geral.polos || 1); rb.ponto(Vb, Ub, 1.0);
C(rb, tb + 0.055 * vb, Ub - 5.0, "In " + (wb.geral.In ? wb.geral.In : "?") + " A", 1.9, { al: "C", cor: wb.geral.In ? undefined : s.vermelho });
if (wb.dps && wb.dps.exigido) {
A(rb, Vb, Ub, Vb, Ub + 14, "ELE-CIRC"); for (var Wb = 0; Wb < (wb.fases.fases.length); Wb++) na(rb, Vb, Ub + 3 + Wb * 2.0, 1, 0, "F", 2.2); na(rb, Vb, Ub + 3 + wb.fases.fases.length * 2.0, 1, 0, "N", 2.2);
sa(rb, Vb, Ub + 14);
C(rb, Vb - 6, Ub + 20, wb.dps.uc_V + " V", 1.9, { al: "D" }); C(rb, Vb - 6, Ub + 24, (wb.dps.classe === "I" ? n(wb.dps.iimp_kA, 1) : wb.dps.in_kA) + " kA", 1.9, { al: "D" });
}
return Math.max(Nb, Ub + 36) + 6;
}
function db(rb) {
var sb = rb.D, tb = rb.geo, ub = tb.area, vb = tb.coluna, wb = d(), xb = rb.A, yb = rb.op || {}, zb = [], Ab = rb.pav, Bb = fa(yb);
var Cb = ub.x + 4, Db = 164, Eb = Cb + Db + 6, Fb = 170, Gb = Eb + Fb + 6, Hb = ub.x + ub.w - 3 - Gb, Ib = ub.y + 3;
var Jb = ia(sb, wb, Cb, Ib, Db, xb, Bb, zb);
var Kb = la(sb, wb, Eb, $(sb, wb, Eb, Ib, Fb, xb, zb) + 8, Fb, Bb, zb);
var Lb = ea(sb, wb, Gb, Ib, Hb, xb, zb) + 6, Mb = W(sb, Gb, va(sb, wb, Gb, Lb, 92, xb) + 3, "Quadro Distribuição", 4.4);
var Nb = xa(sb, wb, Gb + 100, Lb, Math.min(Hb - 100, 130), xb), Ob = wa(sb, wb, Cb, Jb + 8, Db, xb);
var Pb = Math.max(Ob, Kb, Mb, Nb);
if (Pb - ub.y > ub.h * 0.56) return { ok: false, motivo: "as tabelas do topo passam de " + Math.round(Pb - ub.y) + " mm" };
var Qb = Cb + S.legW + 6, Rb = { x: Qb, y: Pb + 4, w: ub.x + ub.w - 3 - Qb, h: ub.y + ub.h - 2 - (Pb + 4) }, Sb = null;
if (!rb.semPlanta) {
var Tb = Wa(xb, Ab, Rb.w - 16, Rb.h - 24);
if (!Tb || Tb > 100) return { ok: false, dividir: true, motivo: "a planta não cabe até 1:100 ao lado das tabelas (" + (Tb ? "1:" + Tb : "nem 1:250") + ")" };
if (Tb > 50 && !rb.aceitaReduzida) return { ok: false, dividir: true, motivo: "a planta só cabe a 1:" + Tb + " ao lado das tabelas: vai sozinha numa folha" };
rb.leg = { x: Cb, y: Pb + 4, w: S.legW, baixo: ub.y + ub.h - 3 }; rb.tituloPlanta = rb.tituloPlanta || "Planta Baixa";
Sb = Xa(rb, Ab, Rb);
if (!rb.leg.fim || rb.leg.yReal < Pb + 2) return { ok: false, motivo: "a legenda da planta não cabe" };
}
var Ub = cb(sb, wb, vb.x + 3, vb.y + 3, vb.w - 6, xb), Vb = Ub + 2;
var Wb = F(xb), Xb = vb.w - 8;
C(sb, vb.x + 4, Vb + 3, "DEMANDA E PADRÃO DE ENTRADA", 3.0, { peso: 0.2 }); Vb += 5.5;
Wb.esq.concat(Wb.dir).forEach(function (Yb) { wb.quebrar(Yb, S.h, Xb).forEach(function (Zb) { C(sb, vb.x + 4, Vb + S.h, Zb, S.h, { cor: /não verificado|PROVISÓRIO/.test(Zb) ? s.vermelho : undefined }); Vb += S.h * 1.4; }); Vb += 0.8; });
if (Vb > tb.carimbo.y - 40) return { ok: false, motivo: "o unifilar e o resumo não deixam lugar para as notas" };
return { ok: true, escala: Sb ? "1:" + Sb.esc : "SEM ESCALA", colY: Vb + 2, pend: zb, esc: Sb ? Sb.esc : null, diag: Sb ? Sb.diag : null };
}
function eb(rb, sb, tb, ub) {
var vb = d(), wb = sb.coluna, xb = sb.carimbo, yb = wb.x + 4, zb = wb.w - 7, Ab = ub != null ? ub : wb.y + 5, Bb = xb.y - 3, Cb = s.hPeq;
A(rb, wb.x, wb.y, wb.x, xb.y, "ELE-MOLDURA");
var Db = false;
tb.forEach(function (Eb) {
if (Ab + 6 > Bb) { Db = true; return; }
C(rb, yb, Ab + 3, Eb.titulo, 3, { peso: 0.26, cor: Eb.cor }); Ab += 5.5;
Eb.itens.forEach(function (Fb, Gb) {
var Hb = (Gb + 1) + "- ", Ib = vb.largTexto(Hb, Cb);
vb.quebrar(Fb, Cb, zb - Ib).forEach(function (Jb, Kb) { if (Ab + Cb > Bb) { Db = true; return; } if (!Kb) C(rb, yb, Ab + Cb, Hb, Cb, { cor: Eb.cor }); C(rb, yb + Ib, Ab + Cb, Jb, Cb, { cor: Eb.cor }); Ab += Cb * s.notaLinha; });
Ab += s.notaEntre;
});
Ab += s.blocoEntre;
});
return !Db;
}
function fb(rb, sb) {
var tb = f();
var ub = [
"Divisão: iluminação separada de tomadas (" + tb.n5410("4.2.5.5") + "); aparelho acima de 10 A em circuito independente (9.5.3.1); tomadas de cozinha, copa e área de serviço em circuitos só delas (9.5.3.2).",
"Condutores de cobre, isolação PVC 70 °C, 450/750 V" + (Object.keys(rb.cabo1kv || {}).length ? " (nos trechos marcados com cabo 0,6/1 kV, o cabo é o 0,6/1 kV)" : "") + ". Capacidade pela Tabela 36 (2 condutores carregados — Tabela 46), fatores das Tabelas 40 e 42; coordenação IB ≤ In ≤ Iz (5.3.4.1); seção mínima pela Tabela 47; PE pela Tabela 58.",
"Queda de tensão: até 4 % no circuito terminal e 5 % do ponto de entrega (6.2.7), cobre a 70 °C (" + tb.RESISTENCIA.fonte + ").",
"DR 30 mA onde a 5.1.3.2.2 exige; DPS no quadro (5.4.2.1.1; Uc pela Tabela 49).",
"Cores (6.1.5.3): neutro azul-claro, PE verde; fase vermelho (A, B e C identificadas por anilha) e retorno preto: padrão RA (a 6.1.5.3.4 admite qualquer cor, nunca só amarelo).",
"Demanda e padrão de entrada: " + tb.CEMIG.fonte + ".",
"Eletrodutos: corrugado reforçado na laje, corrugado na parede e no forro; DN pelo número de condutores (" + tb.OCUPACAO.fonte + "); caixa de passagem a cada 15 m menos 3 m por curva (6.2.11.1.6 b)."];
var vb = i(rb.pendencias).map(function (xb) { return xb.texto; }).concat(i(rb.avisos).filter(function (xb) { return /PROVISÓRIO|ESTIMADO/.test(xb); })).concat(i(sb));
var wb = [{ titulo: "NOTAS", itens: ub }];
if (vb.length) wb.push({ titulo: "PENDÊNCIAS", itens: vb, cor: s.vermelho });
return wb;
}
function gb(rb, sb) {
sb = sb || {};
var tb = [], ub = c(), vb = d();
if (!ub || !ub.carimboRA || !vb) return { ok: false, folhas: [], avisos: ["Motores de prancha (prancha.js, acopranchas.js) não carregados."] };
if (!rb || !rb.ok || !i(rb.circuitos).length) return { ok: false, folhas: [], avisos: ["Sem circuitos calculados: rode \"Circuitos e quadro\" antes das pranchas."] };
var wb = z(), xb = ub.FORMATOS && ub.FORMATOS[sb.formato] ? sb.formato : "A1", yb = ub.geometria(xb, "paisagem", "RA");
var zb = j(sb.codigo).trim() || "ELE", Ab = (j(sb.revisao).trim() || "R00").toUpperCase(), Bb = j(sb.data).trim() || q();
var Cb = (rb.quadro && rb.quadro.id ? "QD1" : "QD1"), Db = rb.quadro && rb.quadro.ambNome ? j(rb.quadro.ambNome).toUpperCase() : "";
var Eb = [];
function Fb(Wb, Xb, Yb) {
var Zb = Yb || new vb.Desenho(wb, []), _b = { D: Zb, geo: yb, A: rb, qdNome: Cb, qdAmb: Db }, $b = {}, ac = Eb.length;
try { $b = Xb(_b) || {}; }
catch (bc) { tb.push("Folha " + p(ac + 1) + " (" + Wb.titulo + "): " + (bc && bc.message ? bc.message : String(bc))); C(Zb, yb.area.x + 10, yb.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", 4.2, { cor: s.vermelho }); }
Eb.push({ def: Wb, D: Zb, escala: ($b && $b.escala) || "SEM ESCALA", rotulo: p(ac + 1), res: $b });
return $b;
}
var Gb = !sb.semPlanta && rb.leitura ? L(rb) : [], Hb = null, Ib = "", Jb = null, Kb = false;
if (sb.folhaUnica !== false && Gb.length) {
Jb = { D: new vb.Desenho(wb, []), geo: yb, A: rb, qdNome: Cb, qdAmb: Db, op: sb, pav: Gb[0], tituloPlanta: "Planta Baixa" };
try { Hb = db(Jb); } catch (Wb) { Hb = { ok: false, motivo: Wb && Wb.message ? Wb.message : String(Wb) }; }
if (Hb.ok && !eb(new vb.Desenho(wb, null), yb, fb(rb, Hb.pend), Hb.colY)) Hb = { ok: false, motivo: "as notas e pendências não cabem na coluna" };
if (!Hb.ok && Hb.dividir && sb.dividir !== false) {
var Lb = { D: new vb.Desenho(wb, []), geo: yb, A: rb, qdNome: Cb, qdAmb: Db, op: sb, pav: Gb[0], semPlanta: true };
var Mb; try { Mb = db(Lb); } catch (Wb) { Mb = { ok: false, motivo: Wb && Wb.message ? Wb.message : String(Wb) }; }
if (Mb.ok && !eb(new vb.Desenho(wb, null), yb, fb(rb, Mb.pend), Mb.colY)) Mb = { ok: false, motivo: "as notas e pendências não cabem na coluna" };
if (Mb.ok) { Hb = Mb; Jb = Lb; Kb = true; }
}
if (!Hb.ok) { Ib = Hb.motivo; Hb = null; }
}
var Nb = false;
if (Hb) {
if (Kb) Gb.forEach(function (Wb) { Ob(Wb); });
Fb({ id: "projeto-eletrico", titulo: Kb ? "QUADRO, DIAGRAMAS E TABELAS" : "PROJETO ELÉTRICO", tipo: "unica" }, function () { return Hb; }, Jb.D);
} else {
if (sb.folhaUnica !== false && Gb.length) tb.push("Folha única não coube (" + Ib + "): saiu no modo de várias folhas.");
Fb({ id: "quadro-cargas", titulo: "QUADRO DE CARGAS E DIAGRAMA UNIFILAR", tipo: "quadro" }, function (Wb) {
var Xb = G(Wb), Yb = (Xb.yFim || yb.area.y) + 12;
if (yb.area.y + yb.area.h - Yb >= H(rb)) { I(Wb, Yb); Nb = true; }
return Xb;
});
if (!Nb) { Eb[0].def.titulo = "QUADRO DE CARGAS"; Fb({ id: "unifilar", titulo: "DIAGRAMA UNIFILAR", tipo: "unifilar" }, function (Wb) { return I(Wb); }); }
}
function Ob(Wb) {
Fb({ id: "planta-" + Wb.k, titulo: "PLANTA DE PONTOS E ELETRODUTOS - " + j(Wb.nome).toUpperCase(), tipo: "planta" }, function (Xb) {
var Yb = Xb.geo.area, Zb = Yb.x + 4 + S.legW + 6;
Xb.op = sb; Xb.tituloPlanta = "Planta Baixa - " + j(Wb.nome); Xb.leg = { x: Yb.x + 4, y: Yb.y + 4, w: S.legW, baixo: Yb.y + Yb.h - 3 };
return Xa(Xb, Wb, { x: Zb, y: Yb.y + 2, w: Yb.x + Yb.w - 3 - Zb, h: Yb.h - 4 });
});
}
Gb.forEach(function (Wb, Xb) {
if (Kb || (Hb && Xb === 0)) return;
Fb({ id: "planta-" + Wb.k, titulo: "PLANTA DE PONTOS E ELETRODUTOS - " + j(Wb.nome).toUpperCase(), tipo: "planta" }, function (Yb) {
if (!Hb) return M(Yb, Wb);
var Zb = Yb.geo.area, _b = Zb.x + 4 + S.legW + 6;
Yb.op = sb; Yb.tituloPlanta = "Planta Baixa - " + j(Wb.nome); Yb.leg = { x: Zb.x + 4, y: Zb.y + 4, w: S.legW, baixo: Zb.y + Zb.h - 3 };
return Xa(Yb, Wb, { x: _b, y: Zb.y + 2, w: Zb.x + Zb.w - 3 - _b, h: Zb.h - 4 });
});
});
var Pb = sb.empresa, Qb = Pb && typeof Pb === "object" ? Pb : null, Rb = Ab.replace(/^R/i, "") || "00";
var Sb = ub.normalizar({ id: "elepranchas", nome: "Projeto elétrico", formato: xb, orientacao: "paisagem", origem: "ele",
carimbo: { modelo: "RA", empresa: Qb ? "" : j(Pb), responsavel: j(sb.responsavel), registro: j(sb.registro), titulo: j(sb.tituloProfissional),
obra: j(sb.obra), proprietario: j(sb.proprietario), contratante: j(sb.contratante), local: j(sb.local),
codigo: zb, data: Bb, revisoes: [[Rb, j(sb.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", Bb]] },
folhas: Eb.map(function (Wb, Xb) { return { id: Wb.def.id, n: Xb + 1, conteudo: Wb.def.titulo, escala: Wb.escala, numero: zb + " " + Ab }; }) });
var Tb = { folhas: [], sobreposicoes: 0 }, Ub = Eb.length;
var Vb = Eb.map(function (Wb, Xb) {
var Yb = Wb.D, Zb = Sb.folhas[Xb], _b = yb.papel.w, $b = yb.papel.h, ac = yb.moldura, bc = new vb.Desenho(wb, null);
B(bc, ac.x, ac.y, ac.w, ac.h, "ELE-MOLDURA");
if (!eb(bc, yb, fb(rb, Wb.res && Wb.res.pend), Wb.res && Wb.res.colY) && Xb === 0) tb.push("Notas e pendências não couberam inteiras na coluna: veja o memorial.");
vb.carimbo(bc, Sb, Zb, yb, Qb, sb.logo || null, Wb.rotulo + "/" + p(Ub));
var cc = zb + "-" + Wb.rotulo;
var dc = '<svg xmlns="http://www.w3.org/2000/svg" width="' + l(_b) + 'mm" height="' + l($b) + 'mm" viewBox="0 0 ' + l(_b) + " " + l($b) + '" font-family="' + r + '" data-folha="' + m(Wb.def.id) + '" data-numero="' + m(cc) + '">' +
"<title>" + m(cc + " - " + Wb.def.titulo + " - " + Ab) + "</title>" + '<rect x="0" y="0" width="' + l(_b) + '" height="' + l($b) + '" fill="#fff"/>' +
'<g data-corpo="1">' + Yb.svg() + '</g><g data-folha-moldura="1">' + bc.svg() + "</g></svg>";
var ec = Yb.caixas || [], fc = vb.sobreposicoes(ec);
Tb.folhas.push({ numero: cc, textos: ec.length, sobreposicoes: fc.length, pares: fc.slice(0, s.parEx) });
Tb.sobreposicoes += fc.length;
if (fc.length) tb.push("Folha " + cc + ": " + fc.length + " par(es) de textos sobrepostos (ex.: " + fc.slice(0, s.parAviso).map(function (gc) { return gc[0] + " x " + gc[1]; }).join("; ") + ").");
return { diagPlanta: Wb.res && Wb.res.diag, id: Wb.def.id, rotulo: Wb.rotulo, numero: cc, titulo: Wb.def.titulo, formato: xb, escala: Wb.escala, svg: dc, caixasTexto: ec };
});
Vb.forEach(function (Wb) { if (/NaN|undefined/.test(Wb.svg)) tb.push("Folha " + Wb.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: Vb, avisos: tb, verificacao: Tb };
}
function hb(rb) { var sb = {}, tb = /([\w:-]+)="([^"]*)"/g, ub; while ((ub = tb.exec(rb))) sb[ub[1]] = ub[2]; return sb; }
function ib(rb) { return j(rb).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
function jb(rb) { var sb = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(j(rb)); return sb ? [parseInt(sb[1], 16), parseInt(sb[2], 16), parseInt(sb[3], 16)] : null; }
function kb(rb) {
var sb = jb(rb); if (!sb) return 7; var tb = sb[0], ub = sb[1], vb = sb[2];
if (tb === ub && ub === vb) return tb < 40 ? 7 : (tb > 215 ? 7 : 8);
if (Math.max(tb, ub, vb) - Math.min(tb, ub, vb) < 14) return Math.max(tb, ub, vb) < 120 ? 7 : 8;
var wb = Math.max(tb, ub, vb), xb = [[255, 0, 0, 1], [255, 255, 0, 2], [0, 255, 0, 3], [0, 255, 255, 4], [0, 0, 255, 5], [255, 0, 255, 6]], yb = 7, zb = 1e9;
xb.forEach(function (Ab) { var Bb = Math.pow(tb / wb * 255 - Ab[0], 2) + Math.pow(ub / wb * 255 - Ab[1], 2) + Math.pow(vb / wb * 255 - Ab[2], 2); if (Bb < zb) { zb = Bb; yb = Ab[3]; } });
return yb;
}
function lb(rb) {
var sb = {}; [S.fillA, S.fillB, S.fillC, S.fillF].forEach(function (Ab) { sb[Ab.toLowerCase()] = 1; });
var tb = h(); if (!tb || !rb || !rb.ok || !rb.folhas.length) return null;
var ub = tb.novoDoc({ unidade: "mm" }), vb = z(), wb = d(), xb = 0; ub.escala = 1;
function yb(Ab, Bb, Cb) {
var Db = Bb ? (/MOLDURA/.test(Ab || "") ? "FOLHA-MOLDURA" : "FOLHA-CARIMBO") : (/^ELE-/.test(Ab || "") ? Ab : "ELE-SIMBOLO"), Eb = vb.camadas[Db] || {};
ub.especificar(Db, Eb.mm || +Cb["stroke-width"] || 0.18, (Cb["stroke-dasharray"] || Eb.dash) ? "TRACEJADO" : null, Db === "ELE-PEND" ? 1 : (Db === "ELE-PE" ? 3 : (!Bb && Eb.cor ? kb(Eb.cor) : 7)));
return ub.camada(Db);
}
function zb(Ab, Bb, Cb) { var Db = jb(Bb); if (Ab && !Cb && Db && Math.max(Db[0], Db[1], Db[2]) >= 60 && !(Db[0] === Db[1] && Db[1] === Db[2])) Ab.cor = Bb; return Ab; }
rb.folhas.forEach(function (Ab) {
var Bb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(Ab.svg) || [], Cb = +Bb[1] || 0, Db = +Bb[2] || 0, Eb = Ab.svg.indexOf('<g data-folha-moldura="1">');
function Fb(cc, dc) { return [xb + (+cc), Db - (+dc)]; }
var Gb = /<(line|polygon|polyline|rect|circle|text)\b([^>]*?)(\/?)>([^<]*)/g, Hb;
while ((Hb = Gb.exec(Ab.svg))) {
var Ib = Hb[1], Jb = hb(Hb[2]), Kb = Jb.stroke && Jb.stroke !== "none" ? Jb.stroke : null, Lb = Eb >= 0 && Hb.index > Eb, Mb = Jb["data-cam"];
if (Ib === "line" && Kb) { var Nb = Fb(Jb.x1, Jb.y1), Ob = Fb(Jb.x2, Jb.y2); zb(ub.linha(yb(Mb, Lb, Jb), Nb[0], Nb[1], Ob[0], Ob[1]), Kb, Lb); }
else if ((Ib === "polygon" || Ib === "polyline") && Kb) zb(ub.poli(yb(Mb, Lb, Jb), j(Jb.points).trim().split(/\s+/).map(function (cc) { var dc = cc.split(","); return Fb(dc[0], dc[1]); }), Ib === "polygon"), Kb, Lb);
else if (Ib === "rect" && (Kb || sb[String(Jb.fill || "").toLowerCase()])) {
var Pb = +Jb.x, Qb = +Jb.y, Rb = +Jb.width, Sb = +Jb.height, Tb = [Fb(Pb, Qb), Fb(Pb + Rb, Qb), Fb(Pb + Rb, Qb + Sb), Fb(Pb, Qb + Sb)];
var Ub = String(Jb.fill || "").toLowerCase(); if (sb[Ub]) ub.hachura(ub.camada("ELE-FASE-COR", 0.13, null, 8), [Tb], null, true, { cor: Ub });
if (Kb) ub.poli(yb(Mb, Lb, Jb), Tb, true);
}
else if (Ib === "polygon" && Jb["data-qr"]) ub.hachura(ub.camada("ELE-QR", 0.13, null, 7), [j(Jb.points).trim().split(/\s+/).map(function (cc) { var dc = cc.split(","); return Fb(dc[0], dc[1]); })], null, true);
else if (Ib === "circle" && Kb) { var Vb = Fb(Jb.cx, Jb.cy); zb(ub.circulo(yb(Mb, Lb, Jb), Vb[0], Vb[1], +Jb.r), Kb, Lb); }
else if (Ib === "text" && Hb[3] !== "/") {
var Wb = ib(Hb[4]); if (!Wb.trim()) continue;
var Xb = Fb(Jb.x, Jb.y), Yb = Jb["text-anchor"], Zb = +Jb["font-size"], _b = Jb.fill && Jb.fill !== "none" ? jb(Jb.fill) : null, $b = !!_b && _b[0] - _b[1] > 60;
var ac = ub.camada(Lb ? ($b ? "FOLHA-TEXTO-PEND" : "FOLHA-TEXTO") : ($b ? "ELE-TEXTO-PEND" : "ELE-TEXTO"), 0.18, null, $b ? 1 : 7);
if (Yb === "end") Xb = [Xb[0] - wb.largTexto(Wb, Zb), Xb[1]];
var bc = /rotate\((-?[\d.]+)/.exec(Jb.transform || ""); ub.texto(ac, Xb[0], Xb[1], Zb * s.letraDxf, Wb, bc ? -Number(bc[1]) : 0, Yb === "middle");
}
}
xb += Cb + 40;
});
return tb.escrever(ub);
}
function mb(rb, sb) {
if (!rb || !rb.ok) return null;
if (sb === "svg") return rb.folhas.map(function (ub) { return { nome: ub.numero + " " + ub.titulo + ".svg", svg: ub.svg }; });
if (sb === "pdf") { var tb = g(); return tb ? tb.pdf(rb.folhas.map(function (ub) { return ub.svg; }), { titulo: "Projeto elétrico" }) : null; }
if (sb === "dxf") return lb(rb);
return null;
}
function nb(rb, sb) {
var tb = b("EleMemorial", "./elememorial.js");
if (tb && tb.gerar && rb && rb.ok) { var ub = tb.gerar(rb, sb); if (ub && ub.ok) return ub; }
return ob(rb, sb);
}
function ob(rb, sb) {
sb = sb || {};
var tb = f(), ub = [];
if (!rb || !rb.ok) return { titulo: "Memorial descritivo e de cálculo — instalações elétricas", secoes: [], html: "", texto: "" };
var vb = rb.demanda, wb = vb.entrada, xb = rb.criterios;
ub.push({ titulo: "1. Normas e ressalva", itens: [
"ABNT NBR 5410 — Instalações elétricas de baixa tensão. " + tb.NORMA.ressalva,
tb.CEMIG.fonte + " — tipo de fornecimento, padrão de entrada e cálculo da demanda (PDF público da CEMIG).",
"SINAPI MG 06/2026 (não desonerado) — orçamento. Fabricantes: " + tb.FONTES.SIL + "; " + tb.FONTES.PLASTUBOS + "; " + tb.FONTES.LAPP + ".",
"NR-10 (projeto sob responsabilidade de profissional legalmente habilitado; circuitos identificados; desligamento com impedimento de reenergização)."] });
ub.push({ titulo: "2. Fornecimento e demanda", itens: [
"Tensão " + xb.tensaoFN.valor + "/" + xb.tensaoFF.valor + " V (rede secundária da CEMIG). Esquema de aterramento adotado: TN-S a partir do quadro (critério RA — conferir com o padrão da CEMIG).",
"Potência instalada: " + n(vb.cargaInstalada_kW, 2) + " kW, dos quais iluminação e tomadas " + n(vb.luzTomadas_kW, 2) + " kW (carga mínima de iluminação da NBR 5410 9.5.2.1.2 e das tomadas 9.5.2.2.2, ou a dos aparelhos — a maior).",
"Demanda provável (ND-5.1 " + tb.CEMIG.demanda.item + ", " + tb.CEMIG.demanda.formula + "): a = " + n(vb.a, 2) + " kVA (fator " + n(vb.fdLuzTomadas, 2) + " da " + tb.CEMIG.tabela10.item + ", kVA = kW/0,92); b1 (chuveiros) = " + n(vb.b1, 2) + "; b3 (fornos e fogões, " + tb.CEMIG.tabela12.item + ") = " + n(vb.b3, 2) + "; b4 (lavar/secar) = " + n(vb.b4, 2) + "; b5 (demais) = " + n(vb.b5, 2) + "; c (ar-condicionado) = " + n(vb.c, 2) + "; d (motores) = " + n(vb.d, 2) + " — fatores da " + tb.CEMIG.tabela13.item + ". D = " + n(vb.demanda_kVA, 2) + " kVA.",
vb.tipo ? "Fornecimento tipo " + vb.tipo + ": " + vb.motivoTipo + "." : "Fornecimento: " + vb.motivoTipo + ".",
wb ? "Padrão de entrada (" + wb.tabela + ", valores mínimos): faixa " + wb.faixa + ", disjuntor termomagnético IEC " + wb.disjuntor_A + " A curva C ou D pós-medidor, " + wb.fios + " fios, cobre " + wb.condutor_mm2 + " mm² (cabo), eletroduto PVC " + wb.eletrodutoPVC_mm + " mm ou aço " + wb.eletrodutoAco_mm + " mm, " + wb.hastes + " haste(s), aterramento cobre nu " + wb.aterramento_mm2 + " mm², condutor de proteção " + wb.pe_mm2 + " mm². Poste, caixa de medição e afastamentos: capítulo 7 e desenhos 66-67 da ND-5.1 (não transcritos — conferir)." : "Padrão de entrada: não verificado."] });
ub.push({ titulo: "3. Quadro de distribuição", itens: [
(rb.quadro && rb.quadro.regra ? "Posição: " + rb.quadro.regra + "." : "Posição: a do modelo.") + " Local de fácil acesso, identificado (" + tb.n5410("6.5.4.8 e 6.5.4.9") + ").",
"Disjuntor geral " + (rb.geral.In ? rb.geral.In + " A, " + rb.geral.polos + " polos" : "não verificado") + "; " + rb.geral.regra + ".",
"Alimentador: " + (rb.alimentador.secao ? o(rb.alimentador.secao) + " mm² (fases e neutro) + PE " + o(rb.alimentador.pe) + " mm², " + n(rb.alimentador.comprimento, 1) + " m" + (rb.alimentador.provisorio ? " (PROVISÓRIO: o padrão de entrada não está no modelo — " + xb.alimentadorComprimento.fonte + ")" : "") + ", queda " + n(rb.alimentador.dv, 2) + " % (Tabela 36 B1, " + rb.alimentador.nCarr + " condutores carregados)." : "não verificado."),
"Espaços: " + rb.modulos + " módulos (disjuntores, DR, DPS, geral e reserva de " + rb.reserva + " pela " + tb.T59.item + ")" + (rb.quadroModelo ? " — quadro de " + rb.quadroModelo.espacos + " espaços (SINAPI " + rb.quadroModelo.codigo + ")." : "."),
rb.dps.exigido ? "DPS: " + rb.dps.regra + "." : "DPS: não adotado (" + xb.dpsAQ2.fonte + ").",
"DR 30 mA por grupo de até " + xb.drCircuitosMax.valor + " circuitos, ligados ao barramento depois do disjuntor geral: o DR não se protege contra sobrecarga, então a corrente nominal dele cobre a soma dos disjuntores a jusante, limitada à do geral (" + tb.n5410("6.3.6.2.2 a)") + "; critério RA conservador). Não há DR em série: a seletividade entre DR (6.3.6.3) não se aplica — havendo DR geral a montante, ele precisa de IΔn de pelo menos 3 × 30 mA e de não atuar antes do de 30 mA — o tipo S é a forma usual (6.3.6.3.2 e a NOTA).",
"Temperatura de referência dos condutores " + xb.tempAmbiente.valor + " °C (Tabela 40): no entreforro sob telhado sem ventilação a temperatura pode passar disso — confira e, se passar, ajuste em Critérios dos circuitos (o fator da Tabela 40 cai a 0,87 a 40 °C)."] });
var yb = rb.circuitos.map(function (Db) {
var Eb = Db.dim;
return Db.id + " — " + Db.nome + ": " + n(Eb.va, 0) + " VA em " + Db.tensao + " V (" + (Db.fases || "fase não verificada") + "), IB = " + n(Eb.ib, 2) + " A; método " + Eb.metodo.ref + " (Tabela 33 nº " + Eb.metodo.metodo + ", " + Eb.metodo.apl + "), " + Eb.nAgrup + " circuito(s) no eletroduto mais cheio (FA " + n(Eb.fa, 2) + ", Tabela 42" + (Eb.desprezado ? "; desprezado no agrupamento dos outros pela 6.2.5.5.2" : "") + "), FT " + n(Eb.ft, 2) + " (Tabela 40, " + xb.tempAmbiente.valor + " °C); " +
"seção " + o(Eb.secao) + " mm² (mínimo " + o(Eb.secMin) + " — Tabela 47), Iz corrigida " + n(Eb.izc, 1) + " A; disjuntor " + Eb.In + " A " + Db.polos + "P (IB ≤ In ≤ Iz — 5.3.4.1); queda " + n(Eb.dv, 2) + " % em " + n(Eb.L, 1) + " m" + (Eb.estimado ? " (comprimento ESTIMADO)" : "") + " (limite " + n(Eb.limiteQueda, 2) + " % — 6.2.7); PE " + o(Eb.pe) + " mm² (Tabela 58)" +
(Db.drId ? "; DR " + Db.drId + " 30 mA (5.1.3.2.2 " + Db.dr.map(function (Fb) { return Fb + ")"; }).join(", ") + ")" : "") + (Eb.ok ? "." : ". NÃO ATENDE: " + Eb.motivos.join("; ") + ".");
});
ub.push({ titulo: "4. Circuitos (divisão: " + tb.n5410("4.2.5.5, 9.5.3.1 e 9.5.3.2") + "; o motor não usa a exceção da 9.5.3.3)", itens: yb });
ub.push({ titulo: "5. Eletrodutos e caixas", itens: [
"Eletroduto de PVC corrugado: reforçado embutido na laje (a SINAPI 06/2026 só orça esse em laje), comum na parede e no forro (" + tb.T33.parede.desc + " = método B1; forro = " + tb.T33.forro.desc + ").",
"Do quadro sai um ramal por grupo de no máximo " + xb.circuitosPorEletroduto.valor + " circuito(s) (" + xb.circuitosPorEletroduto.fonte + "); o aparelho de mais de " + xb.pesadoIb.valor + " A vai em eletroduto só dele.",
"DN pelo número de condutores da mesma seção (" + tb.OCUPACAO.fonte + ") — taxa de ocupação da " + tb.n5410("6.2.11.1.6 a)") + ": 53 % (1 condutor), 31 % (2), 40 % (3 ou mais). Seções diferentes no mesmo eletroduto contadas como a maior (critério RA).",
"Caixa de passagem a cada trecho contínuo de 15 m menos 3 m por curva de 90°, no máximo 3 curvas entre caixas (6.2.11.1.6 b e 6.2.11.1.7); emendas só dentro de caixa (6.2.11.1.11)."] });
ub.push({ titulo: "6. Condutores, cores e identificação", itens: [
"Cobre flexível, isolação PVC 70 °C, 450/750 V, não propagante de chama (SINAPI 91924–91934)." + (Object.keys(rb.cabo1kv || {}).length ? " Nos trechos de eletroduto marcados, cabo 0,6/1 kV." : ""),
"Padrão RA de cores: fase vermelho (A, B e C identificadas por anilha), neutro azul-claro (6.1.5.3.1), terra verde (6.1.5.3.2 admite verde ou verde-amarelo), retorno preto (a 6.1.5.3.4 admite qualquer cor, nunca só amarelo).",
"Tomadas de 220 V marcadas com a tensão no espelho (" + tb.n5410("6.5.3.2") + "). Quadro com a advertência da 6.5.4.10 e os circuitos identificados (6.5.4.9; NR-10 10.4.3.1)."] });
var zb = i(rb.pendencias).map(function (Db) { return Db.texto; }).concat(i(rb.avisos));
if (zb.length) ub.push({ titulo: "7. Pendências e avisos", itens: zb });
var Ab = "Memorial descritivo e de cálculo — instalações elétricas" + (sb.obra ? " — " + sb.obra : "");
var Bb = "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + m(Ab) + "</title><style>body{font:13px/1.5 system-ui,sans-serif;max-width:900px;margin:24px auto;padding:0 16px;color:#16202a}h1{font-size:18px}h2{font-size:15px;margin-top:18px}li{margin:3px 0}.r{background:#fff3cd;padding:8px;border-radius:6px}</style></head><body>" +
"<h1>" + m(Ab) + "</h1><p class=\"r\">" + m(tb.NORMA.ressalva) + "</p>" + ub.map(function (Db) { return "<h2>" + m(Db.titulo) + "</h2><ul>" + Db.itens.map(function (Eb) { return "<li>" + m(Eb) + "</li>"; }).join("") + "</ul>"; }).join("") + "</body></html>";
var Cb = Ab + "\n\n" + ub.map(function (Db) { return Db.titulo + "\n" + Db.itens.map(function (Eb) { return "- " + Eb; }).join("\n"); }).join("\n\n");
return { titulo: Ab, secoes: ub, html: Bb, texto: Cb };
}
var pb = { folhas: ka, luminarias: ja, pecas: ia, eletrodutos: la, resumo: $, cabos: ea, quadro: va, entrada: wa,
tituloSub: W, resumoTextos: F, qtoDe: fa, FUNC: T, KU: S, vermelho: s.vermelho };
var qb = {
_interno: { marcaCond: na }, _secaoMaisUsada: $a, VERSAO: 2, PENAS: t, iluminacaoResumo: Da, vaInteiro: Ca, rotuloLum: Ba, _blocos: pb, _letrasComando: Aa, _plantaRef: ab, _itensLegendaUsados: Ta, _itensLegendaCompleta: Sa, _caixaPlanta: Ya, _caixaLayout: Za, _legendaPlanta: Ua, colunasCabos: aa, K2: s, gerar: gb, exportar: mb, memorial: nb, estilo: z, paraDxf: lb,
CORES_FASE: { A: S.fillA, B: S.fillB, C: S.fillC }, CORES_FASE_ARGB: { A: "FF" + S.fillA.slice(1).toUpperCase(), B: "FF" + S.fillB.slice(1).toUpperCase(), C: "FF" + S.fillC.slice(1).toUpperCase() } };
a.ElePranchas = qb;
if (typeof module !== "undefined" && module.exports) module.exports = qb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
