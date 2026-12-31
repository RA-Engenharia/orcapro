/*RA:3c70eac931d12002eac6a95305458adf:cec86d93c3a38c729405ab6b03c45d9d*/
(function (a) {
"use strict";
function b(Ta, Ua) { if (a[Ta]) return a[Ta]; if (typeof require === "function") { try { return require(Ua); } catch (Va) {} } return null; }
function c() { return b("Andaime", "./andaime.js"); }
function d() { return b("AndaimeCalc", "./andaimecalc.js"); }
function e() { return b("AndaimeDocs", "./andaimedocs.js"); }
function f(Ta, Ua) { if (Ta == null || Ta === "") return Ua; var Va = Number(String(Ta).replace(",", ".")); return isFinite(Va) ? Va : Ua; }
function g(Ta) { return Array.isArray(Ta) ? Ta : []; }
function h(Ta) { return Ta == null ? Ta : JSON.parse(JSON.stringify(Ta)); }
function i(Ta) { return Math.round(Ta * 1e3) / 1e3; }
function j(Ta, Ua) { Ua = Ua == null ? 2 : Ua; if (Ta == null || !isFinite(Ta)) return "—"; return (Math.round(Ta * Math.pow(10, Ua)) / Math.pow(10, Ua)).toFixed(Ua).replace(".", ","); }
function k(Ta, Ua) { return Math.sqrt(Ta * Ta + Ua * Ua); }
var l = { polilinha: ["esquerda", "direita"], contorno: ["fora", "dentro"] };
var m = { esquerda: "à esquerda do traçado", direita: "à direita do traçado", fora: "por fora do contorno", dentro: "por dentro do contorno" };
var n = 0.5, o = 60;
var p = 0.30;
var q = 0.05;
var r = 6;
function s(Ta) {
Ta = Ta || {}; var Ua = Ta.modo === "contorno" ? "contorno" : "polilinha";
var Va = Ta.lado && l[Ua].indexOf(Ta.lado) >= 0 ? Ta.lado : l[Ua][0];
var Wa = f(Ta.altura, 4), Xa = Ta.sistema === "multidirecional";
return { sistema: Xa ? "multidirecional" : "tuboroll", linha: Xa ? (Ta.linha === "estribo" ? "estribo" : "roseta") : null, modo: Ua, pts: [], lado: Va, altura: Wa, inteligente: Ta.inteligente !== false, par: h(Ta.par || {}), hVis: 0, y0: f(Ta.y0, 0), fechada: false, vento: h(Ta.vento || {}) };
}
function t(Ta) { return Ta.modo === "contorno" ? 3 : 2; }
function u(Ta, Ua) {
if (!Ta || !Ua) return false;
var Va = Ta.pts[Ta.pts.length - 1];
if (Va && k(Ua[0] - Va[0], Ua[2] - Va[2]) < q) return false;
if (!Ta.pts.length) Ta.y0 = f(Ua[1], Ta.y0);
Ta.pts.push([f(Ua[0], 0), f(Ua[1], Ta.y0), f(Ua[2], 0)]); Ta.hVis = 0; return true;
}
function v(Ta) { if (!Ta || !Ta.pts.length) return false; Ta.pts.pop(); Ta.hVis = 0; return true; }
function w(Ta) { var Ua = l[Ta.modo], Va = Ua.indexOf(Ta.lado); Ta.lado = Ua[(Va + 1) % Ua.length]; return Ta.lado; }
function x(Ta, Ua) {
var Va = f(Ua, NaN);
if (!isFinite(Va)) return "Altura inválida: digite um número em metros (ex.: 4 ou 4,5).";
if (!(Va >= n && Va <= o)) return "Altura do piso de trabalho de " + j(n, 1) + " a " + o + " m.";
Ta.altura = Va; Ta.hVis = 0; return null;
}
function y(Ta, Ua) {
if (!Ta) return false;
if (Ua === "multi-roseta" || Ua === "multi-estribo") { Ta.sistema = "multidirecional"; Ta.linha = Ua === "multi-estribo" ? "estribo" : "roseta"; }
else { Ta.sistema = "tuboroll"; Ta.linha = null; }
Ta.hVis = 0; return true;
}
function z(Ta) { return Ta && String(Ta.sistema) === "multidirecional" ? (String(Ta.linha) === "estribo" ? "multi-estribo" : "multi-roseta") : "tuboroll"; }
var A = { "tuboroll": "Tubo-roll", "multi-roseta": "Multidirecional (roseta)", "multi-estribo": "Multidirecional (estribo)" };
function B(Ta) { return !!Ta && Ta.pts.length >= t(Ta); }
function C(Ta) { if (!Ta) return false; Ta.pts.length = 0; Ta.hVis = 0; return true; }
function D(Ta, Ua) {
var Va = Ta.pts.slice();
if (Ua) { var Wa = Va[Va.length - 1]; if (!Wa || k(Ua[0] - Wa[0], Ua[2] - Wa[2]) >= q) Va.push([Ua[0], Ua[1] == null ? Ta.y0 : Ua[1], Ua[2]]); }
return Va;
}
function E(Ta) { var Ua = Ta[0]; return Ta.map(function (Va) { return i(Va[0] - Ua[0]) + " " + i(Va[2] - Ua[2]); }).join("; "); }
function F(Ta, Ua) {
var Va = h(Ta.par || {}), Wa = Ua[0];
Va.x0 = i(Wa[0]); Va.y0 = i(f(Wa[1], Ta.y0)); Va.z0 = i(Wa[2]); Va.giro = 0; Va.altura = Ta.altura; Va.lado = Ta.lado;
if (Ta.sistema === "multidirecional") { Va.sistema = "multidirecional"; Va.linha = Ta.linha === "estribo" ? "estribo" : "roseta"; }
if (Ta.modo === "contorno") { Va.contorno = E(Ua); Va.caminho = ""; Va.fechado = true; }
else { Va.caminho = E(Ua); Va.contorno = ""; Va.fechado = false; }
return Va;
}
var G = { k: null, v: null };
function H(Ta, Ua) {
var Va = c(); var Wa = D(Ta, Ua), Xa = t(Ta);
if (!Va) return { ok: false, motivo: "O módulo do andaime (js/andaime.js) não carregou.", texto: { t: "Andaime indisponível", s: "js/andaime.js não carregou", cls: "falta" } };
if (!Ta.pts.length) return { ok: false, esperando: true, texto: { t: Ta.modo === "contorno" ? "Clique o 1º canto do contorno em volta do equipamento" : "Clique o começo da face a trabalhar", s: "Altura " + j(Ta.altura, 2) + " m · andaime " + m[Ta.lado] + " (Tab troca o lado)", cls: "" }, falta: { trecho: p, altura: Ta.altura } };
if (Wa.length < Xa) {
var Ya = Ta.pts[Ta.pts.length - 1], Za = Math.max(0, p - (Ua && Ya ? k(Ua[0] - Ya[0], Ua[2] - Ya[2]) : 0));
return { ok: false, esperando: true, texto: { t: "Mexa o mouse e clique o próximo ponto", s: Ta.modo === "contorno" ? "O contorno precisa de 3 cantos ou mais" : "Faltam pontos para formar a face", cls: "falta" }, falta: { trecho: i(Za), altura: Ta.altura } };
}
var _a = F(Ta, Wa), $a = JSON.stringify(_a);
var ab = Wa[Wa.length - 1], bb = Wa[Wa.length - 2], cb = k(ab[0] - bb[0], ab[2] - bb[2]);
var db = { trecho: i(Math.max(0, p - cb)), altura: 0 };
var eb = Va.validar(_a);
if (eb) {
db.altura = Ta.altura;
return { ok: false, motivo: eb, par: _a, texto: { t: db.trecho > 0 ? "Faltam " + j(db.trecho, 2) + " m neste trecho (mínimo " + j(p, 2) + " m)" : "O andaime não monta assim", s: eb, cls: "falta" }, falta: db };
}
var fb;
if (G.k === $a) fb = G.v; else { fb = Va.montar(_a); G.k = $a; G.v = fb; }
if (!fb || !fb.ok) { db.altura = Ta.altura; return { ok: false, motivo: (fb && fb.erro) || "não montou", par: _a, texto: { t: "O andaime não monta assim", s: (fb && fb.erro) || "", cls: "falta" }, falta: db }; }
var gb = I(fb), hb = Math.min(Ta.hVis, gb), ib = hb < gb - 1e-6;
var jb = fb.medidas, kb = fb.par || _a, lb = Math.min(hb, Ta.altura);
db.altura = i(Math.max(0, Ta.altura - lb));
var mb, nb = (Ta.sistema === "multidirecional" ? A[z(Ta)] + " · " : "") + jb.nVaos + (jb.nVaos === 1 ? " vão" : " vãos") + " de até " + j(kb.vaoMax, 2) + " m × " + jb.nLevantes + (jb.nLevantes === 1 ? " levante" : " levantes") + " de até " + j(kb.levanteMax, 2) + " m · " + j(jb.comprimento, 2) + " m de comprimento · andaime " + m[Ta.lado] + (Ta.inteligente ? " · ao fechar, o Montar inteligente ajusta o que não passar" : "");
if (ib && hb < Ta.altura - 1e-6) mb = "Subindo: " + j(lb, 2) + " de " + j(Ta.altura, 2) + " m — faltam " + j(db.altura, 2) + " m";
else if (ib) mb = "Subindo o guarda-corpo e a tela (piso a " + j(Ta.altura, 2) + " m já montado)";
else mb = "Pronto até " + j(Ta.altura, 2) + " m: " + jb.nVaos + (jb.nVaos === 1 ? " vão" : " vãos") + " × " + jb.nLevantes + (jb.nLevantes === 1 ? " levante" : " levantes");
if (db.trecho > 0) mb = "Faltam " + j(db.trecho, 2) + " m neste trecho (mínimo " + j(p, 2) + " m)";
return { ok: true, par: _a, modelo: fb, medidas: jb, hTopo: gb, hVis: hb, subindo: ib, falta: db, texto: { t: mb, s: nb, cls: db.trecho > 0 ? "falta" : (ib ? "" : "ok") }, segs: L(fb, [_a.x0, _a.y0, _a.z0], hb) };
}
function I(Ta) { var Ua = 0; g(Ta.barras).forEach(function (Va) { Ua = Math.max(Ua, Va.a[1], Va.b[1]); }); return Ua; }
function J(Ta, Ua) {
var Va = 0; g(Ta.niveis).forEach(function (Wa) { var Xa = Wa.yPiso != null ? Wa.yPiso : Wa.y; if (Wa.piso || Wa.yPiso != null) { if (Xa <= Ua + 1e-6) Va = Math.max(Va, Xa); } });
if (Ua >= I(Ta) - 1e-6) Va = Math.max(Va, f(Ta.medidas && Ta.medidas.alturaPiso, Va));
return Va;
}
function K(Ta, Ua, Va) { Ta.hVis = Math.min(Va, Ta.hVis + Sa.VEL_SUBIDA * Math.max(0, Ua)); return Ta.hVis < Va - 1e-6; }
function L(Ta, Ua, Va) {
var Wa = { tubos: [], guarda: [], piso: [], ancor: [] }, Xa = f(Ta.yOffCalco, 0);
function Ya(_a) { return [_a[0] + Ua[0], _a[1] + Xa + Ua[1], _a[2] + Ua[2]]; }
function Za(_a, $a, ab) {
var bb = $a[1], cb = ab[1];
if (Math.min(bb, cb) > Va + 1e-6) return;
if (Math.max(bb, cb) > Va + 1e-6) { var db = (Va - bb) / (cb - bb); if (cb > bb) ab = [$a[0] + (ab[0] - $a[0]) * db, Va, $a[2] + (ab[2] - $a[2]) * db]; else $a = [ab[0] + ($a[0] - ab[0]) * (1 - db), Va, ab[2] + ($a[2] - ab[2]) * (1 - db)]; }
var eb = Ya($a), fb = Ya(ab); Wa[_a].push(eb[0], eb[1], eb[2], fb[0], fb[1], fb[2]);
}
g(Ta.barras).forEach(function (_a) {
var $a = _a.papel === "guarda" || _a.papel === "intermediaria" || _a.papel === "posteGuarda" ? "guarda" : (_a.papel === "ancoragem" ? "ancor" : "tubos");
Za($a, _a.a, _a.b);
});
g(Ta.pranchas).concat(g(Ta.rodapes)).forEach(function (_a) {
var $a = _a.b[0] - _a.a[0], ab = _a.b[2] - _a.a[2], bb = k($a, ab) || 1, cb = [$a / bb, ab / bb], db = (_a.larg || _a.esp || 0.2) / 2;
var eb = _a.yTopo; if (_a.alt != null) eb = _a.yTopo;
var fb = [-cb[1] * db, cb[0] * db], gb = [_a.a[0] + fb[0], eb, _a.a[2] + fb[1]], hb = [_a.b[0] + fb[0], eb, _a.b[2] + fb[1]], ib = [_a.b[0] - fb[0], eb, _a.b[2] - fb[1]], jb = [_a.a[0] - fb[0], eb, _a.a[2] - fb[1]];
var kb = _a.cod === "rodapeMadeira" ? "guarda" : "piso";
if (_a.cod === "rodapeMadeira") { Za("guarda", [_a.a[0], _a.yTopo, _a.a[2]], [_a.b[0], _a.yTopo, _a.b[2]]); Za("guarda", [_a.a[0], _a.yTopo - (_a.alt || 0.2), _a.a[2]], [_a.b[0], _a.yTopo - (_a.alt || 0.2), _a.b[2]]); return; }
Za(kb, gb, hb); Za(kb, hb, ib); Za(kb, ib, jb); Za(kb, jb, gb);
});
return Wa;
}
function M(Ta) { var Ua = (Ta && Ta.calc && typeof Ta.calc === "object") ? Ta.calc : {}, Va = {}; Object.keys(Ua).sort().forEach(function (Wa) { if (Ua[Wa] != null && Ua[Wa] !== "") Va[Wa] = Ua[Wa]; }); return Va; }
function N(Ta) { var Ua = h(Ta); delete Ua.calc; return Ua; }
function O(Ta, Ua) {
Ua = Ua || {}; var Va = c(), Wa = d();
if (!Va || !Wa) return { ok: false, erro: "Os módulos do andaime (js/andaime.js, js/andaimecalc.js) não carregaram." };
var Xa = M(Ta), Ya = N(Ta);
var Za = Va.validar(Ya); if (Za) return { ok: false, erro: Za };
var _a;
if (Ua.inteligente !== false && Va.montarInteligente) {
_a = Va.montarInteligente(Ya, { calc: Xa });
if (_a.erro) return { ok: false, erro: _a.erro };
var $a = h(_a.par); var ab = M(Ta); if (Object.keys(ab).length) $a.calc = ab;
return { ok: true, inteligente: true, par: $a, parOriginal: h(Ta), modelo: _a.modelo, calc: _a.calc, passou: !!_a.passou, mudancas: R(_a.mudancas), faltam: g(_a.faltam), falhas: g(_a.falhas), atencao: g(_a.atencao), pendencias: g(_a.pendencias), pendenciasTexto: g(_a.pendenciasTexto), maiorUso: _a.maiorUso };
}
var bb = Va.montar(Ya); if (!bb.ok) return { ok: false, erro: bb.erro || "não montou" };
var cb = Wa.calcular(bb, Xa);
var db = cb.verificacoes.filter(function (eb) { return eb.estado === "falha"; });
return { ok: true, inteligente: false, par: h(Ta), parOriginal: h(Ta), modelo: bb, calc: cb, passou: db.length === 0, mudancas: [], faltam: db.map(function (eb) { return eb.titulo + " (uso " + j(Math.min(eb.uso == null ? 99 : eb.uso, 99), 2) + ")"; }),
falhas: db.map(function (eb) { return { id: eb.id, titulo: eb.titulo, uso: eb.uso, corrigir: eb.corrigir }; }), atencao: cb.verificacoes.filter(function (eb) { return eb.estado === "atencao"; }).map(function (eb) { return { id: eb.id, titulo: eb.titulo, uso: eb.uso }; }),
pendencias: cb.verificacoes.filter(function (eb) { return eb.estado === "nao_verificado"; }).map(function (eb) { return { id: eb.id, titulo: eb.titulo, motivo: (eb.ressalvas && eb.ressalvas[0]) || eb.texto || "" }; }), pendenciasTexto: g(cb.pendencias) };
}
function P(Ta) { return O(Ta, { inteligente: false }); }
function Q(Ta) { return typeof Ta === "number" ? j(Ta, 2) : (Ta === true ? "sim" : (Ta === false ? "não" : (Ta == null || Ta === "" ? "(vazio)" : String(Ta)))); }
function R(Ta) {
return g(Ta).map(function (Ua, Va) {
return { id: "m" + Va, campo: Ua.campo, de: Ua.de, para: Ua.para, motivo: Ua.motivo || "", passos: Ua.passos || 1, desfeita: false, texto: Ua.campo + ": " + Q(Ua.de) + " → " + Q(Ua.para) };
});
}
function S(Ta, Ua) {
var Va = h(Ta); if (!Ua || !Ua.campo) return Va;
if (Ua.de === undefined) delete Va[Ua.campo]; else Va[Ua.campo] = h(Ua.de);
return Va;
}
var T = [
{ campo: "V0", rotulo: "V0 — velocidade básica do vento (m/s)", tipo: "num", min: 20, max: 60, onde: "calc", dica: "Das isopletas da NBR 6123:2023 pelo local da obra. Sem V0 o vento não entra e o montante fica NÃO VERIFICADO." },
{ campo: "categoria", rotulo: "Categoria de rugosidade do terreno", tipo: "sel", ops: ["I", "II", "III", "IV", "V"], onde: "calc", dica: "NBR 6123:2023 5.3.1. Sem informar, vale a pior (I) com a pendência visível." },
{ campo: "telaSombreamento", rotulo: "Tela: fração fechada (0,30 a 1,00)", tipo: "num", min: 0.05, max: 1, onde: "calc", dica: "1,00 = lona. Sem informar vale 0,75 (pior caso). Vento sobre a tela é o que mais pesa na ancoragem." },
{ campo: "faceAte", rotulo: "Face onde ancorar vai até a cota (m)", tipo: "num", min: 0, max: 200, onde: "par", dica: "Até que altura existe estrutura/fachada para ancorar. Vazio = hipótese «face até o topo», que o RT confirma." },
{ campo: "sigmaSolo", rotulo: "Tensão admissível do apoio (kPa)", tipo: "num", min: 1, max: 5000, onde: "calc", confirma: "sigmaSoloConfirmado", dica: "Do laudo/ensaio do solo ou da laje. Sem fonte no sistema: o RT informa e confirma." },
{ campo: "capAncoragem", rotulo: "Capacidade da ancoragem (kN)", tipo: "num", min: 0.5, max: 200, onde: "calc", dica: "Do chumbador/ensaio. O padrão (6,25 kN) é referência estrangeira, não norma." },
{ campo: "ventoParaleloRT", rotulo: "Vento paralelo à fachada conferido pelo RT", tipo: "marca", onde: "calc", justificativa: "ventoParaleloJustificativa", dica: "O sistema não calcula o atrito do vento na tela e nas cabeceiras sobre as diagonais e giratórias. Marque só depois de conferir, e escreva a justificativa (mínimo 15 caracteres): ela vai para o memorial." }
];
var U = "Justificativa do RT (mínimo 15 caracteres): ela vai para o memorial.";
var V = T.filter(function (Ta) { return Ta.campo !== "capAncoragem"; }).concat([
{ campo: "capAncoragem", rotulo: "Capacidade da ancoragem (kN)", tipo: "num", min: 0.5, max: 200, onde: "calc", dica: "Do chumbador/ensaio. O padrão (6,25 kN) é referência estrangeira, não norma." },
{ campo: "capNoKgf", rotulo: "Carga admissível da ligação travessa–roseta, vertical (kgf)", tipo: "num", min: 1, max: 100000, onde: "calc", dica: "Da tabela do fabricante do locador (sem fonte pública). Sem ela a ligação (cunha) fica NÃO VERIFICADA." },
{ campo: "capLigAxialKgf", rotulo: "Capacidade axial da ligação travessa–roseta (kgf)", tipo: "num", min: 1, max: 100000, onde: "calc", dica: "Da tabela do fabricante do locador. Libera a travessa longitudinal e o elo transversal; sem o número a ligação nunca fica «ok»." },
{ campo: "capDiagKgf", rotulo: "Carga axial admissível da diagonal e da ligação (kgf)", tipo: "num", min: 1, max: 100000, onde: "calc", dica: "Da tabela do fabricante do locador. Sem ela a diagonal fica NÃO VERIFICADA (o tubo é verificado)." },
{ campo: "capBaseMultiKgf", rotulo: "Carga admissível da base regulável do multidirecional (kgf)", tipo: "num", min: 1, max: 100000, onde: "calc", dica: "Da tabela do fabricante do locador: a tabela do tubo-roll NÃO vale para outro sistema. Sem ela a base fica NÃO VERIFICADA." },
{ campo: "cunhaContinua", rotulo: "Cunha contínua (a fiada de travessas é viga contínua)", tipo: "marca", onde: "calc", justificativa: "cunhaContinuaJustificativa", rotuloMarca: "Cunha contínua conferida pelo RT", dica: "Padrão = rótula (cada estação vale pelas próprias ancoragens). Marque só com a tabela da ligação do fabricante. " + U },
{ campo: "espigaoRigido", rotulo: "Espigão (emenda do poste) contínuo", tipo: "marca", onde: "calc", justificativa: "espigaoJustificativa", rotuloMarca: "Espigão contínuo conferido pelo RT", dica: "Padrão = rótula (sem fonte da rigidez da emenda). " + U },
{ campo: "espigaoTracaoRT", rotulo: "Capacidade do espigão/pino trava à tração", tipo: "marca", onde: "calc", justificativa: "espigaoTracaoJustificativa", rotuloMarca: "Capacidade à tração conferida pelo RT", dica: "Sem fonte pública: o RT confere a do fabricante do locador. " + U },
{ campo: "paraleloInternoRT", rotulo: "Poste interno travado no plano da fachada", tipo: "marca", onde: "calc", justificativa: "paraleloInternoJustificativa", rotuloMarca: "Travamento da linha interna conferido pelo RT", dica: "O diafragma do piso ou a diagonal interna que trava a linha interna no plano da fachada. " + U }
]);
function W(Ta) {
var Ua = {}; Object.keys(Ta).forEach(function (Wa) { Ua[Wa] = Ta[Wa]; });
Ua.rotulo = Ta.rotulo || Ta.titulo || Ta.label || Ta.campo;
if (Ua.tipo === "numero") Ua.tipo = "num";
if (Ua.tipo === "marca" && !Ua.rotuloMarca) { var Va = V.filter(function (Wa) { return Wa.campo === Ta.campo; })[0]; if (Va && Va.rotuloMarca) Ua.rotuloMarca = Va.rotuloMarca; }
Ua.dica = Ta.dica || Ta.fonte || Ta.texto || "";
if (!Ua.onde) Ua.onde = "calc";
if (Ua.tipo === "marca" && !Ua.justificativa) Ua.justificativa = Ta.campoJustificativa || (String(Ta.campo).replace(/RT$/, "") + "Justificativa");
if (Ua.tipo === "confirma") { Ua.tipo = Ua.ops ? "sel" : "num"; if (!Ua.confirma) Ua.confirma = Ta.campo + "Confirmado"; }
if (Ua.tipo === "num") { if (Ua.min == null) Ua.min = 0; if (Ua.max == null) Ua.max = 1e9; }
return Ua;
}
function X(Ta) { return !!Ta && String(Ta.sistema) === "multidirecional"; }
function Y(Ta, Ua) {
if (!X(Ta)) return T;
var Va = Ua && Array.isArray(Ua.pendenciasRT) ? Ua.pendenciasRT : null;
if (!Va) { var Wa = b("AndaimeMultiCalc", "./andaimemulticalc.js"); try { if (Wa && typeof Wa.pendenciasRT === "function") Va = Wa.pendenciasRT(Ta); } catch (Xa) { Va = null; } }
Va = g(Va).filter(function (Xa) { return Xa && typeof Xa === "object" && Xa.campo; });
return (Va.length ? Va : V).map(W);
}
function Z(Ta) { return String(Ta == null ? "" : Ta).replace(/\s/g, "").length >= 15; }
function _(Ta, Ua) {
if (Ua.onde === "par") return Ta ? Ta[Ua.campo] : null;
var Va = M(Ta); if (Ua.tipo === "marca") return Va[Ua.campo] === true ? true : null;
return Va[Ua.campo] != null ? Va[Ua.campo] : null;
}
function $(Ta, Ua) {
return Y(Ta, Ua).map(function (Va) {
var Wa = _(Ta, Va), Xa = Wa != null && Wa !== "";
var Ya = Va.confirma ? (M(Ta)[Va.confirma] === true) : true;
if (Va.tipo === "marca") { var Za = M(Ta)[Va.justificativa] || ""; return { campo: Va.campo, rotulo: Va.rotulo, tipo: Va.tipo, ops: null, dica: Va.dica, onde: Va.onde, valor: Xa ? true : null, informado: Xa && Z(Za), confirma: null, confirmado: true, justificativa: Za, campoJustificativa: Va.justificativa, rotuloMarca: Va.rotuloMarca || (Va.campo === "ventoParaleloRT" ? "Vento paralelo à fachada conferido pelo RT" : "Conferido pelo RT") }; }
return { campo: Va.campo, rotulo: Va.rotulo, tipo: Va.tipo, ops: Va.ops || null, min: Va.min, max: Va.max, dica: Va.dica, onde: Va.onde, valor: Xa ? Wa : null, informado: Xa && Ya, confirma: Va.confirma || null, confirmado: Ya };
});
}
function aa(Ta, Ua, Va, Wa, Xa, Ya) {
var Za = g(Ya).map(W).concat(X(Ta) ? V : [], T).filter(function (cb) { return cb.campo === Ua; })[0];
if (!Za) return { ok: false, erro: "Campo desconhecido: " + Ua };
var _a = h(Ta), $a = Va, ab = M(_a);
if (Za.tipo === "marca") {
if ($a === true || $a === "true") {
if (!Z(Xa)) return { ok: false, erro: "Informe a justificativa do RT para " + (Za.campo === "ventoParaleloRT" ? "o vento paralelo" : "«" + Za.rotulo + "»") + " (mínimo 15 caracteres)." };
ab[Ua] = true; ab[Za.justificativa] = String(Xa).trim();
} else { delete ab[Ua]; delete ab[Za.justificativa]; }
} else if ($a === "" || $a == null) {
if (Za.onde === "par") delete _a[Ua]; else { delete ab[Ua]; if (Za.confirma) delete ab[Za.confirma]; }
} else {
if (Za.tipo === "num") {
$a = f($a, NaN);
if (!isFinite($a)) return { ok: false, erro: Za.rotulo + ": digite um número." };
if ($a < Za.min || $a > Za.max) return { ok: false, erro: Za.rotulo + ": valor entre " + j(Za.min, 2) + " e " + j(Za.max, 2) + "." };
} else if (Za.ops.indexOf(String($a)) < 0) return { ok: false, erro: Za.rotulo + ": escolha " + Za.ops.join(", ") + "." };
if (Za.onde === "par") _a[Ua] = $a; else { ab[Ua] = $a; if (Za.confirma) ab[Za.confirma] = Wa === true; }
}
if (Za.onde === "calc") { if (Object.keys(ab).length) { var bb = {}; Object.keys(ab).sort().forEach(function (cb) { bb[cb] = ab[cb]; }); _a.calc = bb; } else delete _a.calc; }
return { ok: true, par: _a };
}
var ba = ["x0", "y0", "z0", "giro", "caminho", "contorno", "fechado", "comprimento", "lado", "altura", "faceAte", "tela", "calc"];
function ca(Ta, Ua) {
var Va = h(Ta || {}), Wa = {}, Xa = Ua === "multi-roseta" || Ua === "multi-estribo";
ba.forEach(function (Ya) { if (Va[Ya] !== undefined && Va[Ya] !== null && Va[Ya] !== "") Wa[Ya] = h(Va[Ya]); });
if (Xa) { Wa.sistema = "multidirecional"; Wa.linha = Ua === "multi-estribo" ? "estribo" : "roseta"; }
else { Wa.sistema = "tuboroll"; }
return Wa;
}
var da = [
{ id: "larguraModulo", rotulo: "Largura do módulo (m) — uma travessa da linha", tipo: "sel", dica: "A largura sai da travessa transversal da linha; o piso de 0,32 m cobre o módulo (M02 §8.3)." },
{ id: "vaoMax", rotulo: "Vão longitudinal máximo (m)", tipo: "num", dica: "Até 2,50 m no padrão; a carga do piso cai de 600 para 450 kgf/m² em 2,50 m e 300 kgf/m² em 3,00 m (M02 Tabela 01)." },
{ id: "levanteMax", rotulo: "Levante máximo (m) — múltiplo de 0,50", tipo: "num", passo: 0.5, dica: "Distância entre níveis; o manual limita o andar a 2,00 m (Anexo A item 16). A roseta anda de 0,50 em 0,50 m." },
{ id: "pisos", rotulo: "Pisos de trabalho", tipo: "sel", ops: [["todos", "Todos os níveis"], ["topo", "Só o piso de cima"]], dica: "O manual manda instalar as plataformas em todos os níveis (M02 §8.3)." },
{ id: "acesso", rotulo: "Acesso", tipo: "sel", ops: [["alcapao", "Alçapão com escada incorporada"], ["escada", "Escada externa"], ["nenhum", "Nenhum (só piso até 1,0 m)"]], dica: "Alçapão intercalado de um nível para o outro (M02 §8.3.1); NR-18 18.12.14: escada quando o piso passa de 1,00 m." },
{ id: "tela", rotulo: "Tela na face externa (NR-18 18.12.15)", tipo: "check", dica: "Da 1ª plataforma até 2,00 m acima da última." },
{ id: "ancoragem", rotulo: "Ancoragem", tipo: "sel", ops: [["tubo", "Automática (gancho ou tubo pelo afastamento)"], ["nenhuma", "Nenhuma (só anel fechado ou torre que passa no 4×)"]], dica: "Pontos conforme o projeto; sem ancoragem o andaime só passa se a relação altura ÷ base ≤ 4 (NR-18 18.12.3)." },
{ id: "diagCada", rotulo: "Torre de diagonais a cada N vãos", tipo: "num", int: true, dica: "No mínimo um conjunto de diagonais em torre a cada 5 módulos (M02 §8.5)." },
{ id: "base", rotulo: "Base", tipo: "sel", ops: [["regulavel", "Regulável (rosca até 0,25 m)"], ["articulada", "Articulada (piso inclinado)"]], dica: "Rosca máxima de 0,25 m (M02 Anexo A item 15); piso inclinado exige base articulada travada (M02 §8.1.1)." },
{ id: "calco", rotulo: "Calço de madeira sob a base", tipo: "check", dica: "Distribui a carga no solo e evita o deslizamento (M02 §8.1.1)." },
{ id: "afastamento", rotulo: "Travessa a (m) da fachada", tipo: "num", dica: "O manual manda 15 cm (M02 §8.1); o vão entre a fachada e o piso tem de ficar < 0,20 m (Anexo A item 8)." }
];
function ea(Ta) {
var Ua = b("AndaimeMulti", "./andaimemulti.js"), Va = Ua && Ua.linhaDe ? Ua.linhaDe(Ta || "roseta") : null;
return Va ? g(Va.pecas.travessa).map(function (Wa) { return Wa.medidas.vao; }) : [];
}
function fa(Ta, Ua, Va) {
var Wa = c(), Xa = Wa && Wa.PADRAO ? Wa.PADRAO : {};
if (typeof Va === "number" && Xa[Ua] != null && f(Xa[Ua], NaN) === Va) return Va + 1e-6;
return Va;
}
function ga(Ta, Ua) {
var Va = c(), Wa = h(Ta || {}); Ua = Ua || {};
if (!X(Wa)) return { ok: false, erro: "Este andaime não é multidirecional." };
var Xa, Ya, Za;
for (Xa = 0; Xa < da.length; Xa++) {
Ya = da[Xa]; Za = Ua[Ya.id]; if (Za === undefined) continue;
if (Ya.tipo === "check") { Wa[Ya.id] = Za === true || Za === "true" || Za === "on"; continue; }
if (Za === "" || Za == null) continue;
if (Ya.tipo === "num") {
var _a = f(Za, NaN); if (!isFinite(_a)) return { ok: false, erro: Ya.rotulo + ": digite um número." };
if (Ya.id === "levanteMax" && Math.abs(_a / 0.5 - Math.round(_a / 0.5)) > 1e-6) return { ok: false, erro: "Levante máximo de " + j(_a, 2) + " m: use múltiplo de 0,50 m (a roseta anda de 0,50 em 0,50 m)." };
if (Ya.int) _a = Math.round(_a);
Wa[Ya.id] = fa(Wa, Ya.id, _a);
} else if (Ya.id === "larguraModulo") { Wa.larguraModulo = f(Za, NaN); }
else if (Ya.id === "pisos") { Wa.pisos = Za === "topo" ? j(f(Wa.altura, 6), 2) : "todos"; }
else Wa[Ya.id] = Za;
}
var $a = Va && Va.validar ? Va.validar(Wa) : null; if ($a) return { ok: false, erro: $a };
return { ok: true, par: Wa };
}
function ha(Ta) {
var Ua = b("AcoIsopletas", "./acoisopletas.js"); if (!Ta || Ta.lat == null || Ta.lon == null || !Ua || !Ua.v0) return null;
var Va = null; try { Va = Ua.v0(Ta.lat, Ta.lon); } catch (Wa) { Va = null; }
if (!Va || !(Va.v0Adotado > 0) || Va.foraDoMapa) return null;
return { v0: Va.v0Adotado, fonte: "mapa de isopletas da NBR 6123:2023 (Figura 1) em " + j(f(Ta.lat, 0), 4) + "; " + j(f(Ta.lon, 0), 4) + " — " + (Ta.fonte || "local da obra") };
}
function ia(Ta, Ua, Va) {
var Wa = h(Ta), Xa = [["categoria", Ua && Ua.categoria], ["telaSombreamento", Ua && Ua.telaSombreamento], ["faceAte", Ua && Ua.faceAte]], Ya = null;
var Za = Ua && Ua.V0 != null && Ua.V0 !== "" ? Ua.V0 : null;
if (Za == null) { var _a = ha(Va); if (_a) { Za = _a.v0; Ya = _a.fonte; } } else Ya = "informado pelo responsável técnico";
var $a = aa(Wa, "V0", Za == null ? "" : Za); if (!$a.ok) return $a; Wa = $a.par;
for (var ab = 0; ab < Xa.length; ab++) { if (Xa[ab][1] == null || Xa[ab][1] === "") continue; $a = aa(Wa, Xa[ab][0], Xa[ab][1]); if (!$a.ok) return $a; Wa = $a.par; }
return { ok: true, par: Wa, fonteV0: Ya };
}
function ja(Ta, Ua, Va) {
Va = Va || {}; var Wa = g(Ua).length;
var Xa = P(Ta); if (!Xa.ok) return { ok: false, erro: Xa.erro };
if (Xa.passou) return { ok: true, par: Xa.par, res: Xa, novas: [], passou: true, faltam: [], aviso: "" };
if (Va.inteligente === false) return { ok: true, par: Xa.par, res: Xa, novas: [], passou: false, faltam: Xa.faltam, aviso: "Com o dado informado o andaime NÃO passa: " + Xa.faltam.join("; ") + ". Montar inteligente desligado — use «Refazer com Montar inteligente»." };
var Ya = O(Ta, { inteligente: true }); if (!Ya.ok) return { ok: false, erro: Ya.erro };
var Za = Ya.mudancas.map(function ($a, ab) { var bb = h($a); bb.id = "m" + (Wa + ab); bb.motivo = "Com o vento informado — " + bb.motivo; return bb; });
var _a = Za.length ? "Com o vento informado, o andaime foi ajustado: " + Za.map(function ($a) { return $a.texto; }).join("; ") + "." : "";
if (!Ya.passou) _a += (_a ? " " : "") + "Mesmo assim NÃO passa: falta " + Ya.faltam.join("; ") + ".";
return { ok: true, par: Ya.par, res: Ya, novas: Za, passou: Ya.passou, faltam: Ya.faltam, aviso: _a };
}
var ka = { ok: "#1f9d55", atencao: "#e0a800", falha: "#d62d20", nao_verificado: "#8a94a3" };
var la = { ok: "passa", atencao: "atenção", falha: "NÃO passa", nao_verificado: "não verificado" };
function ma(Ta) {
return g(Ta && Ta.verificacoes).map(function (Ua) {
return { id: Ua.id, titulo: Ua.titulo, tipo: Ua.tipo, estado: Ua.estado, rotulo: la[Ua.estado] || Ua.estado, uso: Ua.uso == null ? null : Ua.uso, usoTxt: Ua.uso == null ? "—" : j(Math.min(Ua.uso, 99), 2), pecas: g(Ua.pecas), texto: Ua.texto || "", fonte: Ua.fonte || "", confirmarRT: g(Ua.confirmarRT), temCorrigir: g(Ua.corrigir).length > 0 };
});
}
function na(Ta) {
var Ua = [];
g(Ta && Ta.verificacoes).forEach(function (Va) {
if (Va.estado !== "falha" && Va.estado !== "atencao") return;
var Wa = [];
g(Va.corrigir).forEach(function (Xa, Ya) { if (Xa && Xa.par && Object.keys(Xa.par).length) Wa.push({ id: "c" + Ya, texto: Xa.texto || "Aplicar a correção proposta", muda: Object.keys(Xa.par), pecas: g(Va.pecas).slice(0, 12) }); });
Ua.push({ tipo: "andaime-" + Va.id, vid: Va.id, gravidade: Va.estado === "falha" ? "erro" : "aviso", titulo: Va.titulo + " — " + (la[Va.estado] || Va.estado) + " (uso " + j(Math.min(Va.uso == null ? 99 : Va.uso, 99), 2) + ")",
texto: Va.texto || "", pecas: g(Va.pecas).slice(0, 40), solucoes: Wa });
});
return Ua;
}
function oa(Ta, Ua, Va, Wa) {
var Xa = g(Ua && Ua.verificacoes).filter(function ($a) { return $a.id === Va; })[0]; if (!Xa) return null;
var Ya = f(String(Wa).replace(/^c/, ""), -1), Za = g(Xa.corrigir)[Ya]; if (!Za || !Za.par) return null;
var _a = h(Ta); Object.keys(Za.par).forEach(function ($a) { _a[$a] = h(Za.par[$a]); });
return _a;
}
function pa(Ta) {
var Ua = {}, Va = { ok: 0, atencao: 0, falha: 0, nao_verificado: 0 };
Object.keys(Ta || {}).forEach(function (Wa) { var Xa = Ta[Wa], Ya = Xa && Xa.estado ? Xa.estado : "nao_verificado"; if (!ka[Ya]) Ya = "nao_verificado"; Ua[Wa] = { estado: Ya, cor: ka[Ya], uso: Xa ? Xa.uso : null, verificacao: Xa ? Xa.verificacao : null }; Va[Ya]++; });
return { porId: Ua, contagem: Va, total: Object.keys(Ua).length };
}
function qa(Ta, Ua, Va) {
var Wa = [], Xa = f(Ta.yOffCalco, 0), Ya = (Va && Va.porId) || {};
function Za(_a) { return [_a[0] + Ua[0], _a[1] + Xa + Ua[1], _a[2] + Ua[2]]; }
g(Ta.barras).forEach(function (_a) { if (Ya[_a.id]) Wa.push({ k: "cil", id: _a.id, a: Za(_a.a), b: Za(_a.b), r: 0.0275, estado: Ya[_a.id].estado, cor: Ya[_a.id].cor }); });
g(Ta.pranchas).concat(g(Ta.rodapes)).forEach(function (_a) {
if (!Ya[_a.id]) return;
var $a = _a.b[0] - _a.a[0], ab = _a.b[2] - _a.a[2], bb = k($a, ab);
var cb = _a.alt != null, db = _a.esp || 0.04, eb = cb ? db : (_a.larg || 0.3), fb = cb ? _a.alt : db, gb = cb ? _a.yTopo - _a.alt / 2 : _a.yTopo - db / 2;
Wa.push({ k: "caixa", id: _a.id, c: Za([(_a.a[0] + _a.b[0]) / 2, gb, (_a.a[2] + _a.b[2]) / 2]), L: bb, larg: eb + 0.01, h: fb + 0.01, giro: Math.atan2(-ab, $a), estado: Ya[_a.id].estado, cor: Ya[_a.id].cor });
});
g(Ta.conexoes).forEach(function (_a) { if (Ya[_a.id] && _a.pos) Wa.push({ k: "esf", id: _a.id, c: Za(_a.pos), r: 0.05, estado: Ya[_a.id].estado, cor: Ya[_a.id].cor }); });
g(Ta.bases).forEach(function (_a) { if (Ya[_a.id] && _a.pos) Wa.push({ k: "esf", id: _a.id, c: Za([_a.pos[0], _a.y0 + _a.h / 2, _a.pos[2]]), r: 0.07, estado: Ya[_a.id].estado, cor: Ya[_a.id].cor }); });
g(Ta.calcos).forEach(function (_a) { if (Ya[_a.id] && _a.pos) Wa.push({ k: "caixa", id: _a.id, c: Za(_a.pos), L: _a.L, larg: _a.larg, h: _a.esp, giro: Math.atan2(-_a.u[1], _a.u[0]), estado: Ya[_a.id].estado, cor: Ya[_a.id].cor }); });
return Wa;
}
function ra(Ta, Ua, Va) {
var Wa = {}; g(Va).forEach(function (bb) { Wa[bb] = 1; });
var Xa = [Infinity, Infinity, Infinity], Ya = [-Infinity, -Infinity, -Infinity], Za = 0, _a = f(Ta.yOffCalco, 0);
function $a(bb) { var cb = [bb[0] + Ua[0], bb[1] + _a + Ua[1], bb[2] + Ua[2]]; for (var db = 0; db < 3; db++) { Xa[db] = Math.min(Xa[db], cb[db]); Ya[db] = Math.max(Ya[db], cb[db]); } }
g(Ta.barras).forEach(function (bb) { if (Wa[bb.id]) { $a(bb.a); $a(bb.b); Za++; } });
g(Ta.pranchas).concat(g(Ta.rodapes)).forEach(function (bb) { if (Wa[bb.id]) { $a(bb.a); $a(bb.b); Za++; } });
g(Ta.conexoes).concat(g(Ta.bases)).concat(g(Ta.calcos)).forEach(function (bb) { if (Wa[bb.id] && bb.pos) { $a(bb.pos); Za++; } });
if (!Za) return null;
var ab = [(Xa[0] + Ya[0]) / 2, (Xa[1] + Ya[1]) / 2, (Xa[2] + Ya[2]) / 2];
return { centro: ab, raio: Math.max(1.5, k(k(Ya[0] - Xa[0], Ya[1] - Xa[1]), Ya[2] - Xa[2]) / 2), n: Za };
}
function sa(Ta, Ua, Va) {
var Wa = e(), Xa = Wa && Wa.Aprovacao; if (!Xa) return null;
var Ya = Ta && Ta.aprovacao ? Xa.ler(Ta.aprovacao) : null, Za = Xa.nova();
Za.historico.push({ quando: Ua || Xa.relogio(), quem: Va || "sistema (cópia do componente)", acao: "copia", de: Ya ? Ya.estado : null, para: "rascunho", obs: "andaime copiado: a aprovação e o cartão do original NÃO valem para a cópia" + (Ya && Ya.estado && Ya.estado !== "rascunho" ? " (o original estava " + Ya.estado.replace("_", " ") + ")" : "") });
return Za;
}
function ta(Ta, Ua, Va) {
var Wa = h(Ta || {}); Wa.aprovacao = sa(Ta, Ua, Va); Wa.copiaDe = Ta && Ta.id ? Ta.id : null;
return Wa;
}
function ua(Ta) {
return g(Ta).filter(function (Ua) {
if (!Ua || !Ua.prontaInfo || Ua.prontaInfo.tipo !== "andaime") return false;
var Va = Ua.prontaInfo.ref; return !!(Va && Va.id != null && String(Va.id) !== String(Ua.id));
});
}
function va(Ta, Ua) {
var Va = [];
ua(Ta).forEach(function (Wa) {
var Xa = ta(Wa.prontaInfo, Ua), Ya = Wa.prontaInfo.ref, Za = h(Xa.par || {});
Za.x0 = i(f(Za.x0, 0) + f(Wa.cx, 0) - f(Ya.cx, 0)); Za.y0 = i(f(Za.y0, 0) + f(Wa.cy, 0) - f(Ya.cy, 0)); Za.z0 = i(f(Za.z0, 0) + f(Wa.cz, 0) - f(Ya.cz, 0));
Xa.par = Za; Xa.ref = { id: Wa.id, cx: Wa.cx, cy: Wa.cy, cz: Wa.cz };
var _a = h(Wa); _a.prontaInfo = Xa;
Va.push({ op: "apagar", id: Wa.id }, { op: "criar", id: Wa.id, caixa: _a });
});
return Va;
}
function wa(Ta, Ua, Va, Wa, Xa) {
var Ya = e(); if (!Ya) return ""; var Za = Object.assign({}, Ua); Za.par = Va;
return Ya.cartaoHtml(Ta, Za, Wa, Xa);
}
function xa(Ta) {
var Ua = h(Ta || {}); ["obra", "local", "andaime", "revisao", "data", "responsavel", "empresa", "registro", "art", "tituloProfissional", "proprietario"].forEach(function (Va) { if (Ua[Va] == null) Ua[Va] = ""; });
if (Ua.reserva == null || Ua.reserva === "") Ua.reserva = 0; return Ua;
}
function ya(Ta, Ua, Va) {
var Wa = xa(Ta), Xa = (Ua && Ua.projeto) || {}, Ya = Va || {};
function Za($a) { return String(Wa[$a] == null ? "" : Wa[$a]).trim() === ""; }
function _a($a, ab) { if (Za($a) && ab != null && String(ab).trim() !== "") Wa[$a] = String(ab).trim(); }
_a("registro", Xa.registro); _a("art", Xa.art);
_a("empresa", Ya.nome); _a("responsavel", Ya.responsavel); _a("tituloProfissional", Ya.titulo); _a("registro", Ya.crea);
return Wa;
}
function za(Ta, Ua, Va) {
var Wa = e(); if (!Wa) return { ok: false, itens: [] };
var Xa = Wa.Aprovacao, Ya = Xa.ler(Va), Za = Wa.checklist(Ta, Ua, {});
if (!Za.ok) return Za;
var _a = Za.itens.map(function (ab) {
var bb = h(ab), cb = Ya.respostas && Ya.respostas.antes ? Ya.respostas.antes[ab.id] : null;
bb.resposta = cb ? cb.resposta : null; bb.obsResp = cb ? cb.obs : ""; return bb;
});
var $a = Xa.pendencias(Ya, Za.itens);
return { ok: true, itens: _a, grupos: Za.grupos, naoConformes: $a.nc.length, semResposta: $a.semResposta.length };
}
function Aa() { return b("AndaimeAjuda", "./andaimeajuda.js"); }
var Ba = { ks: [], vs: [] };
function Ca(Ta) {
var Ua = c(), Va = d(); if (!Ua || !Va) return { ok: false, erro: "Os módulos do andaime não carregaram." };
var Wa = JSON.stringify(Ta), Xa = Ba.ks.indexOf(Wa); if (Xa >= 0) return Ba.vs[Xa];
var Ya = N(Ta), Za = Ua.validar(Ya), _a;
if (Za) _a = { ok: false, erro: Za };
else { var $a = null; try { $a = Ua.montar(Ya); } catch (ab) { $a = null; } _a = (!$a || !$a.ok) ? { ok: false, erro: ($a && $a.erro) || "não montou" } : { ok: true, modelo: $a, calc: Va.calcular($a, M(Ta), { semCorrigir: true }) }; }
Ba.ks.push(Wa); Ba.vs.push(_a); if (Ba.ks.length > 30) { Ba.ks.shift(); Ba.vs.shift(); }
return _a;
}
var Da = { ks: [], vs: [] };
function Ea(Ta) {
var Ua = JSON.stringify(Ta), Va = Da.ks.indexOf(Ua); if (Va >= 0) return Da.vs[Va];
var Wa = O(Ta, { inteligente: true });
Da.ks.push(Ua); Da.vs.push(Wa); if (Da.ks.length > 8) { Da.ks.shift(); Da.vs.shift(); }
return Wa;
}
function Fa(Ta, Ua) { return g(Ta && Ta.verificacoes).filter(function (Va) { return Va.id === Ua; })[0] || null; }
function Ga(Ta) { return Ta && Ta.uso != null ? Ta.uso : null; }
function Ha(Ta) { var Ua = (Ta && Ta.medidas) || {}; return { vaos: Ua.nVaos, prumadas: Ua.nPostes != null ? Ua.nPostes : Ua.nMontantes, tubos: Ua.nTubos, ancoragens: Ua.nAncoragens, pesoKg: Ua.pesoTotal, multi: !!(Ta && Ta.sistema === "multidirecional") }; }
function Ia(Ta, Ua) {
var Va = [], Wa = [["vaos", "vão", "vãos"], ["prumadas", Ua && Ua.multi ? "poste" : "montante", Ua && Ua.multi ? "postes" : "montantes"], ["tubos", "tubo", "tubos"], ["ancoragens", "ancoragem", "ancoragens"]];
Wa.forEach(function (Ya) { var Za = f(Ua && Ua[Ya[0]], 0) - f(Ta && Ta[Ya[0]], 0); if (Za) Va.push((Za > 0 ? "+" : "−") + Math.abs(Za) + " " + (Math.abs(Za) === 1 ? Ya[1] : Ya[2])); });
var Xa = Math.round(f(Ua && Ua.pesoKg, 0) - f(Ta && Ta.pesoKg, 0)); if (Xa) Va.push((Xa > 0 ? "+" : "−") + Math.abs(Xa) + " kg");
return Va.length ? Va.join(", ") : "as quantidades de peças não mudam";
}
function Ja(Ta) { return g(Ta && Ta.verificacoes).filter(function (Ua) { return Ua.estado === "falha"; }); }
function Ka(Ta, Ua, Va) {
var Wa = Fa(Ua, Va), Xa = Ja(Ta).map(function (Za) { return Za.id; }), Ya = Ja(Ua);
return { uso: Ga(Wa), estado: Wa ? Wa.estado : null, falhasDepois: Ya.length, passaTudo: Ya.length === 0, novasFalhas: Ya.filter(function (Za) { return Xa.indexOf(Za.id) < 0; }).map(function (Za) { return Za.titulo; }) };
}
function La(Ta, Ua, Va) {
var Wa = [];
Object.keys(Ua || {}).forEach(function (Xa) {
var Ya = Va && Va[Xa] !== undefined ? Va[Xa] : (Ta ? Ta[Xa] : undefined);
if (JSON.stringify(Ya) !== JSON.stringify(Ua[Xa])) Wa.push({ campo: Xa, de: Ya, para: Ua[Xa] });
});
return Wa.map(function (Xa) { Xa.txt = Aa().descreverMudanca(Xa); return Xa; });
}
function Ma(Ta, Ua, Va, Wa, Xa) {
var Ya = h(Ta); Object.keys(Wa.par).forEach(function ($a) { Ya[$a] = h(Wa.par[$a]); });
var Za = Ca(Ya); if (!Za.ok) return null;
var _a = La(Ta, Wa.par, Ua.modelo && Ua.modelo.par); if (!_a.length) return null;
return { id: "c" + Xa, origem: "calculo", conjunto: false, texto: _a.map(function ($a) { return $a.txt; }).join("; "), campos: _a, delta: Ia(Ha(Ua.modelo), Ha(Za.modelo)), par: Ya,
previsto: Ka(Ua.calc, Za.calc, Va.id), usoMotor: Wa.usoRefeito == null ? null : Wa.usoRefeito, textoMotor: Wa.texto || "" };
}
function Na(Ta, Ua) {
var Va = z(Ta), Wa = Ca(Ta), Xa = $(Ta, Ua), Ya = Aa(), Za = [], _a = { falha: 0, atencao: 0, nao_verificado: 0 };
g(Ua && Ua.verificacoes).forEach(function ($a) {
if ($a.estado === "ok" || !_a.hasOwnProperty($a.estado)) return;
_a[$a.estado]++;
var ab = { vid: $a.id, titulo: $a.titulo, estado: $a.estado, uso: Ga($a), usoTxt: Ya.usoTxt(Ga($a)), oQueE: Ya.explicacao($a.id), pecas: g($a.pecas).slice(0, 80), opcoes: [], decisaoRT: [], dados: [], semCampo: "", recomendada: null, confirmarRT: g($a.confirmarRT) };
if ($a.estado === "falha" || $a.estado === "atencao") {
g($a.corrigir).forEach(function (fb, gb) {
if (fb && fb.par && Object.keys(fb.par).length) { if (Wa.ok) { var hb = Ma(Ta, Wa, $a, fb, gb); if (hb) ab.opcoes.push(hb); } }
else if (fb && fb.texto) ab.decisaoRT.push(fb.texto);
});
var bb = ab.opcoes.some(function (fb) { return fb.previsto.estado === "ok"; });
if (!bb && Wa.ok && ($a.estado === "falha" || ($a.uso != null && $a.uso > 0.9))) {
var cb = Ea(Ta), db = cb && cb.ok ? Fa(cb.calc, $a.id) : null;
if (db && cb.mudancas.length && (db.estado === "ok" || (db.estado === "atencao" && Ga(db) != null && Ga(db) < Ga($a)))) {
var eb = cb.mudancas.map(function (fb) { return { campo: fb.campo, de: fb.de, para: fb.para, txt: Ya.descreverMudanca(fb), motivo: fb.motivo }; });
ab.opcoes.push({ id: "mi", origem: "inteligente", conjunto: true, texto: eb.map(function (fb) { return fb.txt; }).join("; "), campos: eb, delta: Ia(Ha(Wa.modelo), Ha(cb.modelo)), par: cb.par, mudancas: cb.mudancas,
previsto: Ka(Wa.calc, cb.calc, $a.id), usoMotor: null, textoMotor: "" });
}
}
ab.recomendada = (ab.opcoes.filter(function (fb) { return fb.previsto.estado === "ok" && !fb.previsto.novasFalhas.length; })[0] || ab.opcoes.filter(function (fb) { return fb.previsto.estado === "ok"; })[0] || ab.opcoes[0] || { id: null }).id;
ab.opcoes.sort(function (fb, gb) { return (fb.id === ab.recomendada ? 0 : 1) - (gb.id === ab.recomendada ? 0 : 1); });
} else {
ab.dados = Ya.dadosDe($a.id, Va).map(function (fb) { return Xa.filter(function (gb) { return gb.campo === fb; })[0]; }).filter(function (fb) { return fb && !fb.informado; });
ab.semCampo = Ya.semCampoDe($a.id);
}
ab.causa = Ya.causa($a, ab.dados.map(function (fb) { return fb.rotulo; }).concat(ab.semCampo ? [ab.semCampo] : []));
Za.push(ab);
});
return { ok: true, sistema: Va, itens: Za, cont: _a, n: _a.falha + _a.atencao + _a.nao_verificado, nCorrigivel: _a.falha + _a.atencao };
}
function Oa(Ta, Ua) {
var Va = z(Ta), Wa = $(Ta, Ua), Xa = Aa(), Ya = [];
g(Ua && Ua.verificacoes).forEach(function (Za) {
if (Za.estado === "ok") return;
var _a = Za.estado === "nao_verificado" ? Xa.dadosDe(Za.id, Va).map(function (ab) { return Wa.filter(function (bb) { return bb.campo === ab; })[0]; }).filter(function (ab) { return ab && !ab.informado; }) : [];
var $a = g(Za.corrigir).filter(function (ab) { return ab && !ab.par && ab.texto; }).map(function (ab) { return ab.texto; });
Ya.push({ vid: Za.id, titulo: Za.titulo, estado: Za.estado, causa: Xa.causa(Za, _a.map(function (ab) { return ab.rotulo; })), dados: _a.map(function (ab) { return ab.campo; }), decisaoRT: $a });
});
return Ya;
}
function Pa(Ta) {
var Ua = Aa(), Va = Ca(Ta), Wa = Ea(Ta); if (!Wa.ok) return { ok: false, erro: Wa.erro };
var Xa = g(Wa.mudancas).map(function (Ya) { return { id: Ya.id, campo: Ya.campo, de: Ya.de, para: Ya.para, motivo: Ya.motivo, txt: Ua.descreverMudanca(Ya) }; });
return { ok: true, par: Wa.par, mudancas: Xa, passou: !!Wa.passou, semMudancas: !Xa.length, delta: Va.ok ? Ia(Ha(Va.modelo), Ha(Wa.modelo)) : "", falhasAntes: Va.ok ? Ja(Va.calc).length : null, falhasDepois: Ja(Wa.calc).length, restante: Oa(Wa.par, Wa.calc), resultado: Wa };
}
function Qa(Ta, Ua, Va, Wa, Xa, Ya, Za) {
var _a = aa(Ta, Wa, Xa, Ya, Za, Y(Ta, Ua)); if (!_a.ok) return _a;
var $a = Ca(_a.par); if (!$a.ok) return { ok: false, erro: $a.erro };
var ab = Fa(Ua, Va), bb = Fa($a.calc, Va); if (!ab || !bb) return { ok: false, erro: "Verificação desconhecida: " + Va };
return { ok: true, par: _a.par, ava: $a, antes: { estado: ab.estado, uso: Ga(ab) }, depois: { estado: bb.estado, uso: Ga(bb) }, mudou: ab.estado !== bb.estado, titulo: ab.titulo };
}
function Ra(Ta) {
return g(Ta && Ta.verificacoes).map(function (Ua) {
return { vid: Ua.id, titulo: Ua.titulo, solicitante: String(Ua.solicitante || "—"), resistente: String(Ua.resistente || "—"), uso: Ga(Ua), usoTxt: Ua.uso == null ? "—" : j(Math.min(Ua.uso, 99), 2), estado: Ua.estado, rotulo: la[Ua.estado] || Ua.estado,
formula: Ua.formula || "", texto: Ua.texto || "", fonte: Ua.fonte || "", confirmarRT: g(Ua.confirmarRT) };
});
}
var Sa = {
LADOS: l, ROT_LADO: m, ALTURA_MIN: n, ALTURA_MAX: o, TRECHO_MIN: p, PENDENCIAS_RT: T, COR_ESTADO: ka, ROT_ESTADO: la, VEL_SUBIDA: r,
novo: s, clicar: u, voltar: v, alternarLado: w, setAltura: x, podeFechar: B, cancelar: C, nMin: t,
pontosComCursor: D, parDe: F, previa: H, avancar: K, segmentos: L, alturaTotal: I,
resultado: O, recalcular: P, calcDe: M, mudancasLista: R, desfazerMudanca: S,
pendenciasRT: $, defsRT: Y, PENDENCIAS_RT_MULTI: V, aplicarPendencia: aa,
setSistema: y, sistemaDe: z, ROT_SISTEMA: A, trocarSistema: ca, PARAMETROS_MULTI: da, largurasDaLinha: ea, aplicarParametrosMulti: ga, v0DoLocal: ha, aplicarLocalVento: ia, reagirAoDado: ja, verificacoes: ma, problemas: na, aplicarCorrecao: oa,
pintura: pa, primitivas: qa, caixaDe: ra,
cartaoHtmlDe: wa, aprovacaoDaCopia: sa, duplicarInfo: ta, copiasDe: ua, opsDeCopias: va, cabPadrao: xa, cabPreenchido: ya, checklistComRespostas: za,
avaliar: Ca, diagnostico: Na, restanteDe: Oa, corrigirTudoPrevia: Pa, efeitoDoDado: Qa, memorial: Ra, deltaTxt: Ia, medidasDe: Ha
};
a.AndaimeTela = Sa;
if (typeof module !== "undefined" && module.exports) module.exports = Sa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
