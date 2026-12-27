/* alvfogo.js — PAREDE RESISTENTE AO FOGO (27/12/2026, pedido do Rogério: "e opção de parede resistente ao fogo").
 * Motor puro. Duas perguntas: quanto tempo a parede precisa aguentar (TRRF, tabela dos Bombeiros) e quanto ela aguenta (tabela de ENSAIO). O programa não simula
 * incêndio: só reconhece a parede que foi ensaiada, com o mesmo bloco e revestimento igual ou mais grosso.
 *   AlvFogo.exigido({ estado, divisao, altura, area, subsolo, digitado }, papel) → { trrf, isento, consultar, falta, texto }
 *   AlvFogo.resiste({ nucleo, dentro, fora, carga, estrutural }) → { trf, ensaio, motivo, semCarga }
 *   AlvFogo.avaliar(E, r, caixas, f) → { ok, linhas, exigencias, avisos }      AlvFogo.html(R, T) → a parte do memorial
 * ⚠ FONTES (lidas nos documentos oficiais em 27/12/2026; valor nenhum é de memória):
 *   MG: IT 06 do CBMMG, 1ª edição. A Tabela A é a da EMENDA 7/2022 — a do texto de 2020, que ainda circula, está vencida. Anexo B para parede sem carga.
 *   GO: NT 08/2026 do CBMGO, Tabela A, anexos B e C.
 *   Parede estrutural: Fichas de Avaliação de Desempenho (FAD) do PBQP-H, ensaio do IPT COM CARGA (NBR 5628). O número de cada relatório está em ENSAIOS.
 * ⚠ PAREDE ESTRUTURAL SÓ VALE COM ENSAIO COM CARGA: a tabela dos Bombeiros é de parede de vedação; usar o tempo dela numa parede que segura o prédio é contra a segurança. */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v == null || v === "" || !isFinite(n) ? d : n; }
  function br(v, c) { return Number(v).toFixed(c == null ? 1 : c).replace(".", ","); }
  var CT = null, ALT = [6, 12, 23, 30, 80, 120, 150, 250];
  /* divisão, uso, subsolo > 10 m, subsolo até 10 m, e a altura da edificação em cada faixa de ALT. null = consultar o Corpo de Bombeiros */
  var MG = [["A", "Residencial (A-1 a A-3)", 90, 60, [30, 30, 60, 90, 120, 120, 150, 180]], ["B", "Hotel e hospedagem (B-1 e B-2)", 90, 60, [30, 60, 60, 90, 120, 150, 180, 180]], ["C", "Comércio (C-1 a C-3)", 90, 60, [60, 60, 60, 90, 120, 150, 150, 180]], ["D", "Escritório e serviços (D-1 a D-4)", 90, 60, [30, 60, 60, 90, 120, 150, 150, 180]], ["E", "Escola e academia (E-1 a E-6)", 90, 60, [30, 30, 60, 90, 120, 120, 150, 150]],
    ["F1", "Reunião de público (F-1, F-2, F-5, F-6, F-8, F-10, F-11)", 90, 60, [60, 60, 60, 90, 120, 150, 180, CT]], ["F3", "Centro esportivo e terminal (F-3 e F-4)", 90, 60, [60, 60, 60, 60, 90, 90, 120, CT]], ["F9", "Recreação pública (F-9)", 90, 60, [30, 60, 60, 90, 120, CT, CT, CT]], ["G", "Garagem fechada e oficina (G-1 a G-5)", 90, 60, [30, 60, 60, 90, 120, 120, 150, 180]], ["GA", "Garagem aberta nos lados (G-1 e G-2)", 90, 60, [30, 30, 30, 30, 60, 120, 120, 150]], ["H", "Saúde e institucional (H-1 a H-6)", 90, 60, [30, 60, 60, 90, 120, 150, 180, 180]],
    ["I1", "Indústria I-1", 90, 60, [30, 30, 30, 60, 120, CT, CT, CT]], ["I2", "Indústria I-2", 120, 90, [30, 30, 60, 90, 120, CT, CT, CT]], ["I3", "Indústria I-3", 120, 90, [60, 60, 90, 120, 120, CT, CT, CT]], ["J1", "Depósito J-1", 60, 30, [30, 30, 30, 30, 60, CT, CT, CT]], ["J2", "Depósito J-2", 90, 60, [30, 30, 60, 60, 90, CT, CT, CT]], ["J3", "Depósito J-3", 90, 60, [30, 60, 60, 120, 120, CT, CT, CT]], ["J4", "Depósito J-4", 120, 90, [60, 60, 90, 120, 120, CT, CT, CT]]];
  var GO = [["A", "Residencial (A-1 a A-3)", 90, 60, [30, 30, 60, 90, 120, 120, 150, 180]], ["B", "Hotel e hospedagem (B-1 e B-2)", 90, 60, [30, 60, 60, 90, 120, 150, 180, 180]], ["C", "Comércio (C-1 a C-3)", 90, 60, [60, 60, 60, 90, 120, 150, 150, 180]], ["D", "Escritório e serviços (D-1 a D-4)", 90, 60, [30, 60, 60, 90, 120, 120, 150, 180]], ["E", "Escola e academia (E-1 a E-6)", 90, 60, [30, 30, 60, 90, 120, 120, 150, 180]],
    ["F1", "Reunião de público (F-1, F-2, F-5, F-6, F-8, F-10, F-11)", 90, 60, [60, 60, 60, 90, 120, 150, 180, CT]], ["F9", "Recreação pública (F-9)", 90, 60, [30, 60, 60, 90, 120, CT, CT, CT]], ["G", "Garagem e serviço automotivo (G-1 a G-6)", 120, 120, [120, 120, 120, 120, 120, 120, 150, 180]], ["H", "Saúde e institucional (H-1 a H-6)", 90, 60, [30, 60, 60, 90, 120, 150, 180, 180]],
    ["I1", "Indústria I-1", 90, 60, [30, 30, 30, 60, 120, CT, CT, CT]], ["I2", "Indústria I-2", 120, 90, [30, 30, 60, 90, 120, CT, CT, CT]], ["I3", "Indústria I-3", 120, 90, [60, 60, 90, 120, 120, CT, CT, CT]], ["J2", "Depósito J-2", 90, 60, [30, 30, 30, 30, 60, CT, CT, CT]], ["J3", "Depósito J-3", 90, 60, [30, 60, 60, 120, 120, CT, CT, CT]], ["J4", "Depósito J-4", 120, 90, [60, 60, 90, 120, 120, CT, CT, CT]]];
  /* isento: edificação até 12 m de altura (classes P1 e P2) com área total até o limite (MG, item A.2.3.1: 930 m², inclusive; GO, item A.2.3.1: menos de 750 m²) */
  var ESTADOS = { MG: { nome: "Minas Gerais", linhas: MG, isenta: 930, inclui: true, compart: 0, fonte: "CBMMG, Instrução Técnica 06, 1ª edição, Tabela A com a redação da Emenda 7/2022" }, GO: { nome: "Goiás", linhas: GO, isenta: 750, inclui: false, compart: 60, fonte: "CBMGO, Norma Técnica 08/2026, Tabela A" } };
  /* papel da parede no incêndio: tempo mínimo, seja qual for a altura (MG 5.7.1, 5.7.3 e 5.7.4; GO 5.7.1, 5.7.3 e 5.7.4). A isenção pela área não vale para nenhum deles */
  var PAPEIS = [["comum", "Só estrutura", 0], ["unidades", "Entre unidades, ou entre unidade e corredor comum", 60], ["compart", "Compartimentação", 0], ["escada", "Escada ou elevador de segurança", 120], ["risco", "Isolamento de risco", 120]];
  function papel(id) { return PAPEIS.filter(function (p) { return p[0] === id; })[0] || PAPEIS[0]; }

  function exigido(c, pp) {
    c = c || {}; var P = papel(pp), t = ESTADOS[c.estado], o = { trrf: null, isento: false, consultar: false, falta: "", texto: "", fonte: t ? t.fonte : "tempo digitado pelo projetista" };
    if (!t) { var d = num(c.digitado, null); if (!(d >= 15 && d <= 360)) { o.falta = "Digite o tempo exigido pelo Corpo de Bombeiros do seu estado, de 15 a 360 minutos."; return o; } o.trrf = Math.max(d, P[2]); o.texto = "Tempo digitado: " + d + " min." + (o.trrf > d ? " " + P[1] + ": mínimo de " + P[2] + " min." : ""); return o; }
    var L = t.linhas.filter(function (l) { return l[0] === c.divisao; })[0]; if (!L) { o.falta = "Escolha o uso da edificação."; return o; }
    var h = num(c.altura, null); if (h == null || h < 0) { o.falta = "Informe a altura da edificação."; return o; } if (h > 250) { o.consultar = true; o.texto = "Altura acima de 250 m: consultar o Corpo de Bombeiros."; return o; }
    var i = 0; while (h > ALT[i] + 1e-9) i++; var v = L[4][i], area = num(c.area, null), sub = c.subsolo === "fundo" ? L[2] : c.subsolo === "raso" ? L[3] : 0; o.classe = "P" + (i + 1);
    if (v == null) { o.consultar = true; o.texto = L[1] + ", altura de " + br(h) + " m: a tabela manda consultar o Corpo de Bombeiros."; return o; }
    /* pavimento da garagem: em Goiás, 120 min (5.16.2); em Minas, uso misto leva o tempo do uso mais exigente (5.15) */
    var gar = 0, LG; if (c.pavGaragem) { if (c.estado === "GO") gar = 120; else { LG = t.linhas.filter(function (l) { return l[0] === "G"; })[0]; gar = Math.max(LG[4][i], c.subsolo === "fundo" ? LG[2] : c.subsolo === "raso" ? LG[3] : 0); } }
    var base = Math.max(v, sub, gar); if (P[0] === "compart") base = Math.max(base, t.compart);
    if (P[0] === "comum" && !sub && i <= 1 && !(c.estado === "GO" && (c.garagem || c.divisao === "G")) && area != null && area > 0 && (t.inclui ? area <= t.isenta : area < t.isenta)) { o.isento = true; o.trrf = 0; o.texto = "Isenta: altura até 12 m e área total de " + br(area, 0) + " m² (" + (t.inclui ? "até " : "menos de ") + t.isenta + " m²)."; return o; }
    o.trrf = Math.max(base, P[0] === "unidades" && !/^[ABEH]$/.test(c.divisao) ? 0 : P[2]); o.tabela = v; o.texto = L[1] + ", altura de " + br(h) + " m (classe P" + (i + 1) + "): " + v + " min" + (sub > v ? "; em subsolo, " + sub + " min" : "") + (gar > Math.max(v, sub) ? "; no pavimento da garagem, " + gar + " min" : "") + "." + (o.trrf > Math.max(v, sub, gar) ? " " + P[1] + ": mínimo de " + o.trrf + " min." : ""); return o;
  }

  /* ⚠ O ENSAIO SÓ VALE COM O QUE FOI ENSAIADO (revisão de 27/12/2026): bloco da mesma classe ou mais forte (fbk), argamassa na face toda, carga até a do ensaio; a de 11,5 só em casa térrea.
   * A FAD 62 (cerâmico 14, 150 min) ficou de fora de propósito: o bloco ensaiado tem paredes MACIÇAS, e o do catálogo é vazado. */
  /* ---------------------------------------------------------------- O QUE FOI ENSAIADO
   * a, b = o revestimento de cada face: arg = argamassa (emboço, reboco ou massa única, sem contar o chapisco), ges = gesso liso, em mm. carga em kN/m (10 t/m = 98,1).
   * Gesso e argamassa não se trocam: com 1,5 cm de argamassa nas duas faces deu 90 min e com 0,5 cm de gesso deu 120 — "mais grosso" só vale no mesmo material.
   * "mais": núcleos mais largos do mesmo material, que valem no mínimo o mesmo (o aumento da espessura aumenta a resistência). */
  var T10 = 98.1, ENSAIOS = [
    { id: "FAD34", nucleo: "bloco_concreto_est_14", mais: ["bloco_concreto_14", "bloco_concreto_est_19", "bloco_concreto_19"], a: { ges: 5 }, b: { ges: 5 }, trf: 120, carga: T10, fbk: 4, bloco: "bloco de concreto 14 × 19 × 39, classe B", rev: "gesso de 0,5 cm nas duas faces", fonte: "PBQP-H, FAD 34; relatório IPT 1 107 993-203" },
    { id: "FAD39", nucleo: "bloco_concreto_est_14", mais: ["bloco_concreto_14", "bloco_concreto_est_19", "bloco_concreto_19"], a: { arg: 15 }, b: { arg: 15 }, trf: 90, carga: T10, fbk: 4, bloco: "bloco de concreto 14 × 19 × 39, classe B", rev: "argamassa de 1,5 cm nas duas faces", fonte: "PBQP-H, FAD 39; relatório IPT 1 076 555-203" },
    { id: "FAD33", nucleo: "bloco_concreto_est_14", mais: ["bloco_concreto_14", "bloco_concreto_est_19", "bloco_concreto_19"], a: { arg: 25 }, b: { ges: 5 }, trf: 90, carga: T10, fbk: 4, bloco: "bloco de concreto 14 × 19 × 39, classe B", rev: "argamassa de 2,5 cm por fora e gesso de 0,5 cm por dentro", fonte: "PBQP-H, FAD 33 (valor estendido pela ficha: o ensaio, relatório IPT 1 097 722-203, foi com argamassa no lado do fogo e a outra face sem revestimento)" },
    { id: "FAD50", nucleo: "cer_est_14", a: { ges: 10 }, b: { ges: 10 }, trf: 120, carga: T10, fbk: 12, bloco: "bloco cerâmico 14 × 19 × 29, EST 120", rev: "gesso de 1 cm nas duas faces", fonte: "PBQP-H, FAD 48 e FAD 50; relatório IPT 1 092 548-203" },
    { id: "FAD50A", nucleo: "cer_est_14", a: { arg: 25 }, b: { arg: 25 }, trf: 120, carga: T10, fbk: 12, bloco: "bloco cerâmico 14 × 19 × 29, EST 120", rev: "argamassa de 2,5 cm nas duas faces", fonte: "PBQP-H, FAD 50 (valor estendido pela ficha a partir do relatório IPT 1 092 548-203)" },
    { id: "FAD48", nucleo: "alv_ce_19_29", a: { arg: 25 }, b: { arg: 25 }, trf: 120, carga: T10, fbk: 6, bloco: "bloco cerâmico 19 × 19 × 29, EST 60", rev: "argamassa de 2,5 cm nas duas faces", fonte: "PBQP-H, FAD 48 (valor estendido pela ficha a partir do relatório IPT 1 092 548-203)" },
    { id: "FAD45", nucleo: "alv_ce_115_39", a: { arg: 25 }, b: { ges: 10 }, trf: 60, carga: 9.81, fbk: 4, terrea: true, bloco: "bloco cerâmico 11,5 × 19 × 39, EST 40, em casa térrea", rev: "argamassa de 2,5 cm por fora e gesso de 1 cm por dentro", fonte: "PBQP-H, FAD 45; relatório IPT 1 094 710-203" },
    /* sem carga: só para parede de vedação */
    { id: "B14", nucleo: "bloco_concreto_14", mais: ["bloco_concreto_est_14", "bloco_concreto_14_29"], trf: 90, bloco: "bloco de concreto de 14 cm", rev: "sem revestimento", fonte: "CBMMG IT 06 e CBMGO NT 08/2026, anexo B" },
    { id: "B14R", nucleo: "bloco_concreto_14", mais: ["bloco_concreto_est_14", "bloco_concreto_14_29"], a: { arg: 15 }, b: { arg: 15 }, trf: 120, bloco: "bloco de concreto de 14 cm", rev: "argamassa de 1,5 cm nas duas faces", fonte: "CBMMG IT 06 e CBMGO NT 08/2026, anexo B" },
    { id: "B19", nucleo: "bloco_concreto_19", mais: ["bloco_concreto_est_19"], trf: 90, bloco: "bloco de concreto de 19 cm", rev: "sem revestimento", fonte: "CBMMG IT 06 e CBMGO NT 08/2026, anexo B" },
    { id: "B19R", nucleo: "bloco_concreto_19", mais: ["bloco_concreto_est_19"], a: { arg: 15 }, b: { arg: 15 }, trf: 180, bloco: "bloco de concreto de 19 cm", rev: "argamassa de 1,5 cm nas duas faces", fonte: "CBMMG IT 06 e CBMGO NT 08/2026, anexo B" },
    { id: "TM10", nucleo: "tijolo_macico_10", trf: 90, bloco: "tijolo maciço, meia vez", rev: "sem revestimento", fonte: "CBMMG IT 06 e CBMGO NT 08/2026, anexo B" },
    { id: "TM10R", nucleo: "tijolo_macico_10", a: { arg: 25 }, b: { arg: 25 }, trf: 240, bloco: "tijolo maciço, meia vez", rev: "argamassa de 2,5 cm nas duas faces", fonte: "CBMMG IT 06 e CBMGO NT 08/2026, anexo B" },
    { id: "TM20", nucleo: "tijolo_macico_20", trf: 360, bloco: "tijolo maciço, uma vez", rev: "sem revestimento", fonte: "CBMMG IT 06 e CBMGO NT 08/2026, anexo B" },
    { id: "DW1", nucleo: "dw_48", mais: ["dw_70", "dw_90"], a: { st125: 1 }, b: { st125: 1 }, trf: 30, bloco: "drywall com montante de 48 mm a cada 60 cm", rev: "uma chapa ST de 12,5 mm em cada face", fonte: "CBMGO NT 08/2026, anexo C" },
    { id: "DW2", nucleo: "dw_48", mais: ["dw_70", "dw_90"], a: { st125: 2 }, b: { st125: 2 }, trf: 60, bloco: "drywall com montante de 48 mm a cada 60 cm", rev: "duas chapas ST de 12,5 mm em cada face", fonte: "CBMGO NT 08/2026, anexo C" },
    { id: "DW3", nucleo: "dw_48", mais: ["dw_70", "dw_90"], a: { rf125: 2 }, b: { rf125: 2 }, trf: 90, bloco: "drywall com montante de 48 mm a cada 60 cm", rev: "duas chapas RF de 12,5 mm em cada face", fonte: "CBMGO NT 08/2026, anexo C" },
    { id: "DW4", nucleo: "dw_48", mais: ["dw_70", "dw_90"], a: { rf15: 2 }, b: { rf15: 2 }, trf: 120, bloco: "drywall com montante de 48 mm a cada 60 cm", rev: "duas chapas RF de 15 mm em cada face", fonte: "CBMGO NT 08/2026, anexo C" }];
  var CONTA = { emboco: "arg", reboco: "arg", massa_unica: "arg", gesso_liso: "ges" }, CHAPA = { chapa_st_125: "st125", chapa_rf_125: "rf125", chapa_rf_15: "rf15" };
  function face(l) { var o = { arg: 0, ges: 0, st125: 0, rf125: 0, rf15: 0 }; arr(l).forEach(function (c) { if (CONTA[c.id]) o[CONTA[c.id]] += num(c.mm, 0); else if (CHAPA[c.id]) o[CHAPA[c.id]]++; }); return o; }
  function cobre(tem, pede) { var k; for (k in pede || {}) if (num(tem[k], 0) < pede[k] - 0.01) return false; return true; }
  /* os ensaios que valem para esta parede, do maior tempo para o menor */
  function valem(w, comCarga) {
    var a = face(w.dentro), b = face(w.fora); return ENSAIOS.filter(function (e) { return !!e.carga === !!comCarga && (e.nucleo === w.nucleo || arr(e.mais).indexOf(w.nucleo) >= 0) && ((cobre(a, e.a) && cobre(b, e.b)) || (cobre(b, e.a) && cobre(a, e.b))); }).sort(function (x, y) { return y.trf - x.trf; });
  }
  function materialDe(n) { return /^bloco_concreto|^alv_bc/.test(String(n)) ? "concreto" : "ceramico"; }
  /* pavimentos com garagem: um, vários ou "fora" (fora do modelo) */
  function garagens(v) { return (Array.isArray(v) ? v : v == null || v === "" ? [] : String(v).split(",")).map(String).filter(function (x) { return x !== ""; }); }
  function resiste(w) {
    var o = { trf: 0, ensaio: null, motivo: "", semCarga: 0 }, l, q; if (!w || !w.nucleo) { o.motivo = "A parede não tem tipo: escolha um tipo de parede de bloco."; return o; }
    l = valem(w, false); if (!w.estrutural) { if (!l.length) { o.motivo = "Não há ensaio desta parede nas tabelas do programa. Peça o relatório do fabricante."; return o; } o.trf = l[0].trf; o.ensaio = l[0]; return o; }
    o.semCarga = l.length ? l[0].trf : 0; l = valem(w, true); if (!l.length) { o.motivo = "Não há ensaio com carga para este bloco com este revestimento." + (o.semCarga ? " A tabela dos Bombeiros dá " + o.semCarga + " min, mas só para parede de vedação." : ""); return o; }
    /* ⚠ o fbk é o do cálculo e o bloco é o do desenho: de materiais diferentes, o fbk de concreto "aprovava" bloco cerâmico */
    if (w.material && w.material !== materialDe(w.nucleo)) { o.motivo = "O cálculo está em bloco " + (w.material === "ceramico" ? "cerâmico" : "de concreto") + " e a parede desenhada é de bloco " + (w.material === "ceramico" ? "de concreto" : "cerâmico") + ": acerte o campo Bloco em Material ou o tipo da parede."; return o; }
    if (w.parcial) { o.motivo = "Os ensaios são com argamassa na face toda do bloco, e o cálculo usa argamassa só nas laterais."; return o; }
    q = l.filter(function (e) { return !e.terrea || w.terrea; }); if (!q.length) { o.motivo = "O ensaio deste bloco só vale para casa térrea."; return o; } l = q; if (w.fbk == null) { o.motivo = "Falta o fbk do bloco neste pavimento."; return o; }
    q = l.filter(function (e) { return w.fbk >= e.fbk - 1e-9; }); if (!q.length) { var menor = Math.min.apply(null, l.map(function (e) { return e.fbk; })); o.fbkMin = menor; o.motivo = "O ensaio foi com bloco de fbk " + menor + " MPa e o cálculo usa " + br(w.fbk, 0) + " MPa: informe fbk " + menor + " ou mais em Material e calcule de novo."; return o; }
    l = q.filter(function (e) { return num(w.carga, 0) <= e.carga + 0.05; }); if (!l.length) { o.ensaio = q[0]; o.motivo = "A parede leva " + br(w.carga) + " kN/m e o ensaio foi com " + br(q[0].carga) + " kN/m."; return o; }
    o.trf = l[0].trf; o.ensaio = l[0]; return o;
  }

  /* ---------------------------------------------------------------- a parede do modelo */
  function daCaixa(c) {
    var o = { nucleo: "", dentro: [], fora: [] }; arr(c && c.tipoParede && c.tipoParede.camadas).forEach(function (k) { if (k.face === "nucleo") o.nucleo = o.nucleo || String(k.id); else if (k.face === "dentro" || k.face === "fora") o[k.face].push({ id: String(k.id), mm: num(k.e, 0) * 1000 }); });
    o.tipo = c && c.tipoParede ? String(c.tipoParede.rotulo || "") : ""; return o;
  }
  /* altura da edificação: do piso mais baixo ao piso do último pavimento */
  function alturaDe(E) { var h = 0, P = arr(E && E.pavimentos); P.slice(0, -1).forEach(function (p) { h += num(p.altura, 0) + num(p.espLaje, 0); }); return Math.round(h * 100) / 100; }
  function avaliar(E, r, caixas, f) {
    f = f || {}; var R = { ok: false, linhas: [], exigencias: {}, avisos: [], cfg: {} }, C = {}, PR = f.papel || {}, carga = {}, est = {}; arr(caixas).forEach(function (c) { if (c && c.tipo === "parede") C[c.id] = c; });
    R.cfg = { estado: f.estado || "MG", divisao: f.divisao == null ? "A" : f.divisao, garagem: garagens(f.garagem).join(","), altura: num(f.altura, null) == null ? alturaDe(E) : num(f.altura, 0), area: num(f.area, null), digitado: f.digitado }; R.alturaLida = num(f.altura, null) == null;
    /* ⚠ a carga é a da verificação de compressão (Gc + Qc: a maior entre o grupo e a própria parede). A média do grupo dava 97 kN/m numa parede de 108, e ela "atendia" com ensaio de 98 */
    arr(r && r.trechos).forEach(function (k) { carga[k.parede] = Math.max(num(carga[k.parede], 0), num(k.L, 0) > 0 ? Math.max((num(k.Gc, 0) + num(k.Qc, 0)) / k.L, num(k.g, 0) + num(k.q, 0)) : num(k.g, 0) + num(k.q, 0)); });
    var nSub = f.subsolo ? Math.max(1, Math.round(num(f.nSub, 1))) : 0, parcial = !!(E && E.opcoes && E.opcoes.argamassa === "parcial"), GAR = garagens(f.garagem), terrea = arr(E && E.pavimentos).length === 1 && !nSub && !GAR.length && !(R.cfg.altura > 0.01);
    function ex(p, sub, gar) { var k = p + (sub ? "+" + sub : "") + (gar ? "+garagem" : ""); if (!R.exigencias[k]) { var c = {}, q; for (q in R.cfg) c[q] = R.cfg[q]; c.subsolo = sub; c.pavGaragem = gar; R.exigencias[k] = exigido(c, p); R.exigencias[k].papel = papel(p)[1]; } return R.exigencias[k]; }
    function linha(id, nome, pav, w) {
      var p = PR[id] || "comum", x = ex(p, pav < nSub ? f.subsolo : "", GAR.indexOf(String(pav)) >= 0), o = resiste(w), l = { id: String(id), nome: nome, pav: pav, papel: papel(p)[0], tipo: w.tipo, nucleo: w.nucleo, estrutural: w.estrutural, carga: w.carga, fbk: w.fbk, trf: o.trf, ensaio: o.ensaio, exigido: x.trrf, motivo: o.motivo, situacao: "" };
      if (x.falta || x.consultar) { l.situacao = "semtempo"; l.motivo = x.falta || x.texto; } else if (x.isento) { l.situacao = "isenta"; l.motivo = ""; } else if (o.trf >= x.trrf) { l.situacao = "atende"; l.motivo = ""; } else if (o.trf > 0) { l.situacao = "naoatende"; l.motivo = "Aguenta " + o.trf + " min e precisa de " + x.trrf + " min."; } else l.situacao = "semensaio"; return l;
    }
    ex("comum", ""); arr(E && E.paredes).forEach(function (p) { var w = daCaixa(C[p.id]), v = arr(r && r.pavimentos)[p.pav]; est[p.id] = 1; w.estrutural = true; w.carga = num(carga[p.id], 0); w.fbk = v && v.bloco ? num(v.bloco.fbk, null) : null; w.parcial = parcial; w.terrea = terrea; w.material = E.material === "ceramico" ? "ceramico" : "concreto"; var li = linha(p.id, p.nome, p.pav, w); li.externa = !!p.externa; li.alta = num(p.altura, 0) > 3; li.parcial = parcial; li.terrea = terrea; li.material = w.material; R.linhas.push(li); });
    /* parede de vedação só entra quando tem papel no incêndio: sozinha, ela não segura o prédio nem separa fogo */
    var n = 0, PV = arr(E && E.pavimentos); Object.keys(C).forEach(function (id) { if (est[id] || !PR[id] || PR[id] === "comum") return; var c = C[id], y = num(c.cy, 0) - num(c.altura, 0) / 2, pv = 0; PV.forEach(function (q, i) { if (Math.abs(y - num(q.y0, 1e9)) < Math.abs(y - num((PV[pv] || {}).y0, 1e9))) pv = i; }); var w = daCaixa(c); w.estrutural = false; w.carga = null; R.linhas.push(linha(id, "V" + (++n), pv, w)); });
    var geral = R.exigencias.comum; R.falta = geral.falta || ""; R.isento = geral.isento; R.trrf = geral.trrf; R.fonte = geral.fonte; R.conta = { atende: 0, isenta: 0, naoatende: 0, semensaio: 0, semtempo: 0 }; R.linhas.forEach(function (l) { R.conta[l.situacao]++; });
    R.ok = !R.falta && R.linhas.length > 0 && !R.conta.naoatende && !R.conta.semensaio && !R.conta.semtempo;
    if (ESTADOS[R.cfg.estado] && R.cfg.area == null && R.cfg.altura <= 12) R.avisos.push("Informe a área total: edificação de até 12 m de altura e até " + ESTADOS[R.cfg.estado].isenta + " m² pode ser isenta.");
    if (geral.isento) R.avisos.push("A isenção pede saídas de emergência, rotas de fuga e ventilação conforme o regulamento. Ela não vale para escada de segurança, compartimentação, isolamento de risco nem parede entre apartamentos.");
    if (R.linhas.some(function (l) { return l.situacao === "atende"; })) R.avisos.push("Os ensaios são com fogo de um lado só. Parede com fogo dos dois lados ao mesmo tempo, e trecho estreito entre dois vãos, o responsável técnico avalia à parte.");
    if (R.linhas.some(function (l) { return /^bloco_concreto(_est)?_19$/.test(l.nucleo) && l.estrutural && l.trf; })) R.avisos.push("Bloco de concreto de 19 cm: vale o tempo do ensaio com carga do bloco de 14 cm, que é menos espesso.");
    if (R.linhas.some(function (l) { return l.situacao === "atende" && l.alta; })) R.avisos.push("Há parede com mais de 3 m de altura: confira no relatório do ensaio a altura da parede ensaiada.");
    if (R.linhas.some(function (l) { return l.papel === "risco" || l.papel === "compart" || l.papel === "escada"; })) R.avisos.push("A parede que segura uma parede de escada, de compartimentação ou de isolamento de risco precisa do mesmo tempo dela: marque também as de baixo.");
    if (R.alturaLida) R.avisos.push("Altura lida do modelo: do piso mais baixo ao piso do último pavimento de alvenaria. Se houver pilotis, garagem ou subsolo fora do modelo, digite a altura real.");
    if (R.cfg.estado === "MG" && R.cfg.garagem !== "") R.avisos.push("Garagem no prédio: cada pavimento com garagem usa o tempo do uso mais exigente (IT 06, item 5.15).");
    if (R.cfg.estado === "GO" && R.cfg.garagem !== "") R.avisos.push("Garagem no prédio: em Goiás não há isenção, e cada pavimento com garagem pede 120 min (NT 08/2026, itens 5.12.2 e 5.16.2).");
    R.avisos.push("As lajes, vergas e pilares de concreto têm verificação própria (NBR 15200), fora desta conta."); return R;
  }

  /* os tipos do catálogo (js/alvtipos.js) que resolvem cada parede que falta */
  /* bloco_concreto_14 e _19 são o mesmo bloco de 39 cm com o nome genérico do catálogo antigo: a troca já põe o estrutural */
  var TIPOS = { bloco_concreto_est_14: [["alv-bloco_concreto_est_14-fogo120", 120], ["alv-bloco_concreto_est_14-fogo90", 90]], bloco_concreto_est_19: [["alv-bloco_concreto_est_19-fogo120", 120], ["alv-bloco_concreto_est_19-fogo90", 90]], cer_est_14: [["alv-cer_est_14-fogo120", 120], ["alv-cer_est_14-fogo120arg", 120]], alv_ce_19_29: [["alv-alv_ce_19_29-fogo120", 120]] };
  TIPOS.bloco_concreto_14 = TIPOS.bloco_concreto_est_14; TIPOS.bloco_concreto_19 = TIPOS.bloco_concreto_est_19;
  function solucoes(l, AT) {
    return arr(TIPOS[l && l.nucleo]).filter(function (t) { return l.exigido > 0 && t[1] >= l.exigido; }).map(function (t) { var q = AT && AT.tipo(t[0]); if (!q || q.ok === false || (l.externa && q.interna)) return null; /* gesso não vai em fachada */ var w = { nucleo: q.nucleo && q.nucleo.id ? q.nucleo.id : l.nucleo, estrutural: l.estrutural, carga: l.carga, fbk: l.fbk, parcial: l.parcial, terrea: l.terrea, material: l.material, dentro: arr(q.dentro).map(function (c) { return { id: c.id, mm: c.mm != null ? c.mm : c.espessura }; }), fora: arr(q.fora).map(function (c) { return { id: c.id, mm: c.mm != null ? c.mm : c.espessura }; }) }, o = resiste(w), pede = 0; if (o.fbkMin) { w.fbk = pede = o.fbkMin; o = resiste(w); } return o.trf >= l.exigido ? { id: t[0], rotulo: q.rotulo, trf: o.trf, fbk: pede } : null; }).filter(Boolean);
  }
  var SIT = { atende: "atende", isenta: "isenta", naoatende: "não atende", semensaio: "sem ensaio", semtempo: "falta o tempo exigido" };

  /* ---------------------------------------------------------------- memorial */
  function html(R, T) {
    var h = [], usados = {}, pv = R.nomesPav || [], esc = T.esc; h.push("<h2>Resistência ao fogo</h2>"); if (R.falta) { h.push("<p>" + esc(R.falta) + "</p>"); return h.join(""); }
    h.push("<p>" + esc(R.exigencias.comum.texto) + " Tempo exigido (TRRF) das paredes estruturais: <b>" + (R.isento ? "isentas" : R.exigencias.comum.consultar ? "consultar o Corpo de Bombeiros" : R.trrf + " min") + "</b>. Fonte: " + esc(R.fonte) + ".</p>");
    Object.keys(R.exigencias).forEach(function (k) { if (k === "comum") return; var x = R.exigencias[k]; h.push("<p>" + esc(x.papel) + (/\+(raso|fundo)/.test(k) ? ", no subsolo" : "") + (/garagem/.test(k) ? ", na garagem" : "") + ": " + esc(x.texto || x.falta) + "</p>"); });
    h.push(T.tab(["Parede", "Pavimento", "Função", "Carga (kN/m)", "Exigido (min)", "Aguenta (min)", "Resultado"], R.linhas.map(function (l) { if (l.ensaio) usados[l.ensaio.id] = l.ensaio; return [esc(l.nome), esc(pv[l.pav] || ""), esc(papel(l.papel)[1]), l.estrutural ? br(l.carga) : "-", l.situacao === "isenta" ? "isenta" : l.exigido == null ? "-" : String(l.exigido), l.trf ? String(l.trf) : "-", esc(SIT[l.situacao] + (l.motivo ? ". " + l.motivo : ""))]; })));
    var U = Object.keys(usados); if (U.length) h.push("<p>Tempo de cada parede: o do ensaio com o mesmo bloco e revestimento igual ou mais espesso.</p>" + T.tab(["Parede ensaiada", "Revestimento", "Carga do ensaio (kN/m)", "Tempo (min)", "Fonte"], U.map(function (k) { var e = usados[k]; return [esc(e.bloco), esc(e.rev), e.carga ? br(e.carga) : "sem carga", String(e.trf), esc(e.fonte)]; })));
    h.push("<ul>" + R.avisos.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>"); return h.join("");
  }

  var AlvFogo = { ESTADOS: ESTADOS, PAPEIS: PAPEIS, ENSAIOS: ENSAIOS, TIPOS: TIPOS, SITUACAO: SIT, exigido: exigido, resiste: resiste, daCaixa: daCaixa, alturaDe: alturaDe, avaliar: avaliar, solucoes: solucoes, html: html };
  global.AlvFogo = AlvFogo; if (typeof module !== "undefined" && module.exports) module.exports = AlvFogo;
})(typeof window !== "undefined" ? window : globalThis);
