/* =====================================================================
 * bimvaga.js — VAGA DE ESTACIONAMENTO COMUM. Motor puro.
 *
 * Por que existe (pedido 263): só havia a vaga acessível (js/familiasacs.js);
 * para lançar um estacionamento a pessoa desenhava linha por linha e numerava
 * no texto.
 *
 * A vaga é uma família com três faixas pintadas e o NÚMERO pintado no piso em
 * traços (como na obra): o mesmo desenho sai na planta, no 3D e na prancha, sem
 * texto solto para desencontrar. Medidas e número são da peça (Propriedades).
 *
 * ⚠ As medidas iniciais são só um ponto de partida editável: este módulo não
 * confere norma nem lei de estacionamento (o mínimo muda de cidade a cidade).
 *
 * Teste: node tools/test-bimvaga.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var FAM = "ra-vaga", TINTA = "sinalização branca", ALT = 0.003;
  var PADRAO = { largura: 2.5, comprimento: 5, angulo: 0 };
  /* os sete traços de cada algarismo: a topo, b alto direito, c baixo direito, d base, e baixo esquerdo, f alto esquerdo, g meio */
  var TRACOS = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcfgd" };

  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function inteiro(v) { return Math.max(0, Math.min(9999, Math.round(num(v, 0)))); }

  /* os traços do número como retângulos no piso: { x, z (centro), dx, dz }. Lido de quem entra (a entrada fica em +z):
     o alto do algarismo aponta para o fundo (−z). Cabe na vaga: encolhe quando ela é estreita */
  function tracosDoNumero(numero, largura, comprimento) {
    var t = String(inteiro(numero)); if (t === "0") return [];
    var n = t.length, w = 0.3, h = 0.55, e = 0.07, vao = 0.1;
    var k = Math.min(1, (largura * 0.8) / (n * w + (n - 1) * vao), (comprimento * 0.3) / h);
    w *= k; h *= k; e *= k; vao *= k;
    var z0 = comprimento / 2 - 0.35 - h / 2, x0 = -(n * w + (n - 1) * vao) / 2 + w / 2, L = [], i, j;
    for (i = 0; i < n; i++) {
      var x = x0 + i * (w + vao), s = TRACOS[t.charAt(i)];
      for (j = 0; j < s.length; j++) {
        var c = s.charAt(j);
        if (c === "a") L.push({ x: x, z: z0 - h / 2 + e / 2, dx: w, dz: e });
        else if (c === "d") L.push({ x: x, z: z0 + h / 2 - e / 2, dx: w, dz: e });
        else if (c === "g") L.push({ x: x, z: z0, dx: w, dz: e });
        else L.push({ x: x + (c === "b" || c === "c" ? 1 : -1) * (w / 2 - e / 2), z: z0 + (c === "b" || c === "f" ? -1 : 1) * h / 4, dx: e, dz: h / 2 });
      }
    }
    return L.map(function (q) { return { x: r4(q.x), z: r4(q.z), dx: r4(q.dx), dz: r4(q.dz) }; });
  }

  function gerar(c, v) {
    var L = Math.max(1, num(v.Largura, PADRAO.largura)), C = Math.max(1, num(v.Comprimento, PADRAO.comprimento)), t = Math.max(0.02, num(v.Linha, 0.1));
    [-1, 1].forEach(function (k) { c.caixa(TINTA, k * (L / 2 - t / 2), 0, 0, t, ALT, C); });
    c.caixa(TINTA, 0, 0, -C / 2 + t / 2, L - 2 * t, ALT, t);
    tracosDoNumero(v.Numero, L - 2 * t, C).forEach(function (q) { c.caixa(TINTA, q.x, 0, q.z, q.dx, ALT, q.dz); });
  }

  var feita = null;
  function familia() {
    if (feita) return feita;
    var Mob = global.FamiliasMob; if (!Mob && typeof require === "function") { try { Mob = require("./familiasmob.js"); } catch (e) {} }
    if (!Mob || !Mob.def) return null;
    function P(nome, tipo, valor, desc) { return { nome: nome, tipoDado: tipo, valor: valor, grupo: "Dimensões", escopo: "instancia", descricao: desc }; }
    var f = Mob.def({ id: FAM, nome: "Vaga de estacionamento", categoria: "equipamento", semOrigem: true, centro: true,
      descricao: "Pintura da vaga com o número no piso. Origem no piso, no centro da vaga; a entrada fica na frente.",
      parametros: [P("Largura", "comprimento", PADRAO.largura, "Largura da vaga (medida inicial editável)"), P("Comprimento", "comprimento", PADRAO.comprimento, "Comprimento da vaga (medida inicial editável)"),
        P("Linha", "comprimento", 0.1, "Largura da faixa pintada"), P("Numero", "numero", 1, "Número da vaga (0 = sem número)")],
      tipos: [{ id: "comum", nome: "Vaga comum", valores: {} }], gerar: gerar });
    f.descricao = "Pintura da vaga com o número no piso. Origem no piso, no centro da vaga; a entrada fica na frente.";
    f.disciplina = "arquitetura"; f.oculta = true; f.medidasNaPeca = true; delete f.previa;
    f.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Pintura de vaga de estacionamento (orçar à parte)" };
    feita = f;
    return f;
  }

  /* o próximo da sequência: um acima do maior número já pintado no projeto */
  function proximoNumero(estado) {
    var m = 0;
    ((estado && estado.familias) || []).forEach(function (f) { if (f.famId === FAM) m = Math.max(m, inteiro(f.inst && f.inst.Numero)); });
    return Math.min(9999, m + 1);
  }
  /* barra = { largura, comprimento, angulo (graus, anti-horário na planta) } */
  function op(id, p, y, barra, numero) {
    return { op: "familia", id: id, famId: FAM, tipoId: "comum", x: r4(p.x), y: r4(num(y, 0)), z: r4(p.z), rotY: rad(barra),
      inst: { Largura: r4(num(barra && barra.largura, PADRAO.largura)), Comprimento: r4(num(barra && barra.comprimento, PADRAO.comprimento)), Numero: inteiro(numero) } };
  }
  function rad(barra) { return r4(num(barra && barra.angulo, 0) * Math.PI / 180); }
  /* os quatro cantos no mundo (mesma convenção de giro das famílias: x = lx·cos + lz·sen, z = −lx·sen + lz·cos) */
  function cantos(p, barra) {
    var a = rad(barra), c = Math.cos(a), s = Math.sin(a), L = num(barra && barra.largura, PADRAO.largura) / 2, C = num(barra && barra.comprimento, PADRAO.comprimento) / 2;
    return [[-L, -C], [L, -C], [L, C], [-L, C]].map(function (q) { return { x: r4(p.x + q[0] * c + q[1] * s), z: r4(p.z - q[0] * s + q[1] * c) }; });
  }
  function contorno3d(p, y, barra) {
    var q = cantos(p, barra).map(function (k) { return [k.x, num(y, 0) + 0.01, k.z]; }), segs = [], i;
    for (i = 0; i < 4; i++) segs.push(q[i], q[(i + 1) % 4]);
    return segs;
  }

  var BimVaga = { FAM: FAM, PADRAO: PADRAO, familia: familia, gerar: gerar, tracosDoNumero: tracosDoNumero, proximoNumero: proximoNumero, op: op, cantos: cantos, contorno3d: contorno3d };
  if (global.FamiliasRA && global.FamiliasRA.registrar && familia()) global.FamiliasRA.registrar([familia()]);
  global.BimVaga = BimVaga;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVaga;
})(typeof window !== "undefined" ? window : globalThis);
