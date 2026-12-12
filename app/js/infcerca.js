/* =====================================================================
 * infcerca.js — CERCA RURAL PARAMÉTRICA (mourão de eucalipto + arame farpado) (NativBIM Infra, 05/12/2026). Motor PURO (ES5, Node-testável), sem tela.
 * A tela (ferramenta, 3D com instancing, símbolo na planta, janela de parâmetros) é do js/infcercaui.js.
 *
 * A PEÇA: uma polilinha (aberta, ou fechada sobre a divisa) com mourões, esticadores e fiadas de arame que ACOMPANHAM O TERRENO.
 *   · mourões comuns a cada `espacamento` (padrão 3,00 m): em cada trecho entre vértices os mourões se repartem em partes IGUAIS de, no máximo, o espaçamento
 *     (30 m a 3,00 m = 11 mourões, os dois das pontas esticadores);
 *   · mourão esticador (mais grosso) em cada vértice e nos extremos; opcional a cada N m em reta longa (desligado por padrão); escora opcional, 1 por esticador;
 *   · cada mourão: comprimento total (padrão 2,00 m), enterrado (0,50 m) → altura livre = 1,50 m; diâmetro (0,12 m comum, 0,18 m esticador);
 *   · fiadas de arame farpado (padrão 5) em ALTURAS IGUAIS entre a de baixo (0,20 m do chão) e a de cima (0,05 m do topo): 0,20 · 0,5125 · 0,825 · 1,1375 · 1,45 m;
 *   · a base de cada mourão está na COTA DO TERRENO naquele ponto (superfície do projeto, INF-1/BimTerreno); o arame liga os mourões seguindo o desnível.
 *     Sem superfície no projeto (ou o ponto fora dela), usa o nível do plano e AVISA — nunca finge que mediu o terreno.
 * ⚠ OS VALORES PADRÃO SÃO "PADRÃO DO PROJETISTA (RA)": o dono os definiu; todos são editáveis; nenhum é citado de norma. As premissas de perda de arame (5 %) e de
 *   grampos por mourão e fiada (2) também são premissas editáveis, dadas como padrão da RA, não como regra de fabricante.
 * AS OPS (prefixo inf + id; a última op de cada id vale; "…Apagar" remove — o mesmo contrato do js/infviaops.js):
 *   infCerca        { id, nome?, pontos:[{x,z}], fechada?, divisaId?, espacamento?, comprimento?, enterrado?, diametro?, fiadas?, fiadaBaixo?, fiadaTopo?,
 *                     esticDiametro?, esticComprimento?, esticCadaM?, escora?, escoraDiametro?, escoraComprimento?, perdaArame?, grampos?, topoId? }
 *   infCercaApagar  { id, alvo }
 * ⚠ Este arquivo se registra no replay do BimEdit (BimEdit.estender) e depois põe o js/infops.js de novo no fim da fila: o infops aceita QUALQUER op inf* sem olhar
 *   dentro, então uma op de cerca malformada passaria por ele; aqui ela é descartada no sanear, e a bem formada é preservada intacta (um app mais antigo, sem este
 *   arquivo, ainda a preserva pelo infops — a op não se perde).
 * Teste: node tools/test-infcerca.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function r3(v) { return Math.round(v * 1e3) / 1e3; }
  function r2(v) { return Math.round(v * 100) / 100; }
  var LIMITE = 256 * 1024;
  var OPS = ["infCerca", "infCercaApagar"];
  function ehCerca(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }

  /* ---------- os valores padrão e as faixas ---------- */
  var PADRAO = {
    espacamento: 3.0,        // m entre mourões comuns (padrão do projetista RA)
    comprimento: 2.0,        // m — comprimento total do mourão
    enterrado: 0.5,          // m enterrados (altura livre = comprimento − enterrado = 1,50 m)
    diametro: 0.12,          // m — premissa editável (eucalipto roliço)
    fiadas: 5,               // fiadas de arame farpado
    fiadaBaixo: 0.20,        // m do chão à fiada de baixo
    fiadaTopo: 0.05,         // m da fiada de cima ao topo do mourão
    esticDiametro: 0.18,     // m — mourão esticador (mais grosso)
    esticComprimento: null,  // m — null = o mesmo do comum
    esticCadaM: 0,           // 0 = só nas pontas e nos vértices; N m = também a cada N m em reta longa
    escora: false,           // escora em cada esticador
    escoraDiametro: 0.10, escoraComprimento: 1.6,
    perdaArame: 0.05,        // 5 % de perda sobre o arame (premissa editável)
    grampos: 2               // grampos por mourão e fiada (premissa editável)
  };
  var FAIXA = {
    espacamento: [0.5, 10], comprimento: [1, 4], enterrado: [0.2, 1.5], diametro: [0.04, 0.4], fiadas: [1, 12], fiadaBaixo: [0.02, 1], fiadaTopo: [0, 0.5],
    esticDiametro: [0.06, 0.6], esticComprimento: [1, 4.5], esticCadaM: [0, 500], escoraDiametro: [0.04, 0.3], escoraComprimento: [0.5, 4], perdaArame: [0, 0.5], grampos: [0, 6]
  };
  var ROTULO = {
    espacamento: "Espaçamento dos mourões (m)", comprimento: "Comprimento do mourão (m)", enterrado: "Enterrado (m)", diametro: "Diâmetro do mourão (m)", fiadas: "Fiadas de arame",
    fiadaBaixo: "Fiada de baixo, do chão (m)", fiadaTopo: "Fiada de cima, do topo (m)", esticDiametro: "Diâmetro do esticador (m)", esticComprimento: "Comprimento do esticador (m; vazio = o do comum)",
    esticCadaM: "Esticador a cada N m em reta longa (0 = desligado)", escora: "Escora em cada esticador", escoraDiametro: "Diâmetro da escora (m)", escoraComprimento: "Comprimento da escora (m)",
    perdaArame: "Perda de arame (fração)", grampos: "Grampos por mourão e fiada"
  };
  var NOME_PADRAO = "padrão do projetista (RA)";
  function campoOk(k, v) {
    if (k === "fiadas" || k === "grampos") return fin(v) && Math.floor(v) === v && v >= FAIXA[k][0] && v <= FAIXA[k][1];
    if (k === "escora") return typeof v === "boolean";
    if (k === "esticComprimento") return v === null || (fin(v) && v >= FAIXA[k][0] && v <= FAIXA[k][1]);
    return FAIXA[k] ? fin(v) && v >= FAIXA[k][0] && v <= FAIXA[k][1] : false;
  }
  /* coerência entre campos: devolve o motivo (texto) ou null */
  function incoerencia(p) {
    var comp = fin(p.comprimento) ? p.comprimento : PADRAO.comprimento, ent = fin(p.enterrado) ? p.enterrado : PADRAO.enterrado, livre = comp - ent;
    if (!(livre >= 0.3)) return "o mourão precisa sair do chão pelo menos 0,30 m (comprimento " + comp + " − enterrado " + ent + ")";
    var bx = fin(p.fiadaBaixo) ? p.fiadaBaixo : PADRAO.fiadaBaixo, tp = fin(p.fiadaTopo) ? p.fiadaTopo : PADRAO.fiadaTopo, n = fin(p.fiadas) ? p.fiadas : PADRAO.fiadas;
    if (n >= 2 && !(livre - tp > bx + 1e-9)) return "a fiada de baixo (" + bx + " m) tem de ficar abaixo da de cima (altura livre " + r3(livre) + " − " + tp + " m do topo)";
    if (n === 1 && !(livre - tp >= 0.02)) return "a fiada única não cabe na altura livre";
    var ec = p.esticComprimento == null ? comp : p.esticComprimento;
    if (!(ec - ent >= 0.3)) return "o esticador precisa sair do chão pelo menos 0,30 m";
    return null;
  }

  /* ---------- o motor das alturas e da distribuição ---------- */
  /* alturas das fiadas (m acima do chão), IGUAIS entre a de baixo e a de cima. n = 1: uma só, a `topo` do topo. */
  function alturasFiadas(livre, n, baixo, topo) {
    n = Math.max(1, Math.round(n));
    if (n === 1) return [r4(livre - topo)];
    var top = livre - topo, passo = (top - baixo) / (n - 1), out = [];
    for (var i = 0; i < n; i++) out.push(r4(baixo + passo * i));
    return out;
  }
  function dist2(a, b) { var dx = b.x - a.x, dz = b.z - a.z; return Math.sqrt(dx * dx + dz * dz); }
  /* a polilinha sem pontos repetidos (< 1 mm) */
  function limpar(P, fechada) {
    var out = [];
    arr(P).forEach(function (q) { var p = { x: num(q && q.x, NaN), z: num(q && q.z, NaN) }; if (!fin(p.x) || !fin(p.z)) return; if (out.length && dist2(out[out.length - 1], p) < 1e-3) return; out.push(p); });
    if (fechada && out.length > 1 && dist2(out[0], out[out.length - 1]) < 1e-3) out.pop();
    return out;
  }
  /* distribui os mourões: cada trecho entre vértices em n partes iguais (n = ⌈comprimento/espaçamento⌉, no mínimo 1). Devolve { postes:[{x,z,tipo,s}], trechos:[{de,para,len}], compPlanta } */
  function distribuir(pontos, fechada, esp, cadaM) {
    var P = limpar(pontos, fechada), postes = [], trechos = [], total = 0, i;
    if (P.length < 2) return { postes: [], trechos: [], compPlanta: 0, pontos: P };
    var nT = fechada ? P.length : P.length - 1;
    for (i = 0; i < nT; i++) {
      var a = P[i], b = P[(i + 1) % P.length], L = dist2(a, b), n = Math.max(1, Math.ceil(L / esp - 1e-9)), k;
      /* os mourões do trecho: o vértice de partida (esticador) e os n−1 do meio; o vértice final entra com o trecho seguinte (ou como a ponta) */
      for (k = 0; k < n; k++) {
        var f = k / n, tipo = k === 0 ? "esticador" : "comum";
        if (k > 0 && cadaM > 0) { var sIn = L * f, antes = L * (k - 1) / n; if (Math.floor(sIn / cadaM + 1e-9) > Math.floor(antes / cadaM + 1e-9)) tipo = "esticador"; }
        postes.push({ x: r4(a.x + (b.x - a.x) * f), z: r4(a.z + (b.z - a.z) * f), tipo: tipo, s: r4(total + L * f), trecho: i });
      }
      trechos.push({ de: i, para: (i + 1) % P.length, len: r4(L), n: n, passo: r4(L / n) });
      total += L;
    }
    if (!fechada) { var u = P[P.length - 1]; postes.push({ x: r4(u.x), z: r4(u.z), tipo: "esticador", s: r4(total), trecho: nT - 1 }); }
    return { postes: postes, trechos: trechos, compPlanta: r4(total), pontos: P };
  }

  /* ---------- parâmetros efetivos de uma op ---------- */
  function parametros(op) {
    var p = {}, k;
    for (k in PADRAO) p[k] = PADRAO[k];
    for (k in PADRAO) { if (op && op[k] !== undefined && op[k] !== null) p[k] = op[k]; }
    if (op && op.esticComprimento === null) p.esticComprimento = null;
    if (p.esticComprimento == null) p.esticComprimento = p.comprimento;
    return p;
  }

  /* ---------- o resultado de uma cerca ----------
     ctx = { cota: function (x, z) → y | null (a superfície do terreno), fonteSup: "texto", base: nível do plano (m), temSuperficie: bool }.
     Devolve o elemento (números e textos — JSON barato) com a geometria pesada em `_g` (não enumerável: fora do JSON, como o `_sup` do terreno). */
  function resolver(op, ctx) {
    ctx = ctx || {};
    var p = parametros(op), fechada = op.fechada === true, avisos = [], base = fin(ctx.base) ? ctx.base : 0;
    var D = distribuir(op.pontos, fechada, p.espacamento, p.esticCadaM);
    var el = { tipo: "cerca", id: String(op.id), nome: txt(op.nome) || "Cerca", fechada: fechada, ok: D.postes.length >= 2, divisaId: op.divisaId != null ? String(op.divisaId) : null, pontos: D.pontos.slice(), params: p, padrao: NOME_PADRAO, avisos: avisos };
    var inc = incoerencia(p); if (inc) { el.ok = false; avisos.push("Parâmetros incoerentes: " + inc + "."); }
    if (!el.ok) { if (!inc) avisos.push("A cerca precisa de 2 pontos diferentes ou mais."); return semNumeros(el); }
    var livre = r4(p.comprimento - p.enterrado), alturas = alturasFiadas(livre, p.fiadas, p.fiadaBaixo, p.fiadaTopo);
    el.alturaLivre = livre; el.alturas = alturas;
    /* a cota da base de cada mourão: a do terreno ali; fora da superfície, a do nível do plano (e o aviso diz quantos) */
    var fora = 0, comCota = 0;
    D.postes.forEach(function (q) {
      var y = ctx.cota ? ctx.cota(q.x, q.z) : null;
      if (y == null || !fin(y)) { q.y0 = r4(base); q.semTerreno = true; fora++; } else { q.y0 = r4(y); comCota++; }
    });
    if (!ctx.cota || !ctx.temSuperficie) avisos.push("Sem superfície de terreno no projeto: a cerca ficou no nível do plano (cota " + String(r2(base)).replace(".", ",") + " m). Crie o terreno (Terreno pelo mapa ou Topossólido) para a cerca acompanhar o desnível.");
    else if (fora) avisos.push(fora + " de " + D.postes.length + " mourões ficaram fora da superfície do terreno: usei o nível do plano (cota " + String(r2(base)).replace(".", ",") + " m) neles.");
    el.fonteTerreno = ctx.temSuperficie ? txt(ctx.fonteSup) : "nível do plano";
    el.mouroesForaDoTerreno = fora;
    /* o arame: por fiada, de cada mourão ao seguinte, na altura da fiada acima da BASE DE CADA UM (segue o desnível) */
    var N = D.postes.length, nLig = fechada ? N : N - 1, arame = [], compReal = 0, i, f;
    for (i = 0; i < nLig; i++) {
      var A = D.postes[i], B = D.postes[(i + 1) % N], dh = dist2(A, B), dy = B.y0 - A.y0; compReal += Math.sqrt(dh * dh + dy * dy);
    }
    for (f = 0; f < alturas.length; f++) {
      var seg = [];
      for (i = 0; i < nLig; i++) { var a2 = D.postes[i], b2 = D.postes[(i + 1) % N]; seg.push(r4(a2.x), r4(a2.y0 + alturas[f]), r4(a2.z), r4(b2.x), r4(b2.y0 + alturas[f]), r4(b2.z)); }
      arame.push({ altura: alturas[f], seg: seg });
    }
    /* as quantidades */
    var nEst = 0, nCom = 0; D.postes.forEach(function (q) { if (q.tipo === "esticador") nEst++; else nCom++; });
    var vCom = Math.PI / 4 * p.diametro * p.diametro * p.comprimento * nCom, vEst = Math.PI / 4 * p.esticDiametro * p.esticDiametro * p.esticComprimento * nEst;
    var nEsc = p.escora ? nEst : 0, vEsc = Math.PI / 4 * p.escoraDiametro * p.escoraDiametro * p.escoraComprimento * nEsc;
    var arameBase = p.fiadas * compReal, arameTotal = arameBase * (1 + p.perdaArame);
    el.nMouroesComuns = nCom; el.nEsticadores = nEst; el.nMouroes = nCom + nEst; el.nEscoras = nEsc;
    el.comprimentoPlanta = r2(D.compPlanta); el.comprimentoReal = r2(compReal);
    el.arameBase = r2(arameBase); el.arame = r2(arameTotal); el.fiadas = p.fiadas;
    el.grampos = Math.round(p.grampos * p.fiadas * (nCom + nEst));
    el.volumeMadeira = r4(vCom + vEst + vEsc); el.volumeComuns = r4(vCom); el.volumeEsticadores = r4(vEst); el.volumeEscoras = r4(vEsc);
    el.trechos = D.trechos;
    el.cotaMin = r2(Math.min.apply(null, D.postes.map(function (q) { return q.y0; }))); el.cotaMax = r2(Math.max.apply(null, D.postes.map(function (q) { return q.y0; })));
    el.rotuloPlanta = "CERCA – arame farpado " + p.fiadas + " fio" + (p.fiadas === 1 ? "" : "s");
    Object.defineProperty(el, "_g", { value: { postes: D.postes, arame: arame, alturas: alturas }, enumerable: false, configurable: true, writable: true });
    return el;
  }
  function semNumeros(el) {
    el.nMouroesComuns = 0; el.nEsticadores = 0; el.nMouroes = 0; el.nEscoras = 0; el.comprimentoPlanta = 0; el.comprimentoReal = 0; el.arame = 0; el.arameBase = 0; el.grampos = 0; el.volumeMadeira = 0; el.fiadas = el.params ? el.params.fiadas : 0; el.alturas = []; el.trechos = [];
    Object.defineProperty(el, "_g", { value: { postes: [], arame: [], alturas: [] }, enumerable: false, configurable: true, writable: true });
    return el;
  }

  /* ---------- a geometria para o 3D (pura: o three.js só monta os buffers com isto) ----------
     malhaArame: UMA malha para todas as fiadas — cada trecho de arame são 2 faixas cruzadas (uma vertical, uma deitada) = 4 triângulos; a farpa vem da TEXTURA
     (u = metros ÷ passo da farpa), nunca de geometria: 1 km de cerca (335 mourões, 1.670 trechos de arame × 4) = 6.680 triângulos, não centenas de milhares. */
  var FARPA_M = 0.125;   // m entre as farpas na textura (arame farpado comum)
  function malhaArame(el, opc) {
    opc = opc || {}; var w = opc.largura > 0 ? opc.largura : 0.03, pos = [], uv = [], idx = [], nSeg = 0, n = 0;
    if (!el || !el._g) return { pos: pos, uv: uv, idx: idx, nTri: 0, nSeg: 0 };
    el._g.arame.forEach(function (f) {
      var s = f.seg;
      for (var i = 0; i + 5 < s.length; i += 6) {
        var ax = s[i], ay = s[i + 1], az = s[i + 2], bx = s[i + 3], by = s[i + 4], bz = s[i + 5], dx = bx - ax, dz = bz - az, dh = Math.sqrt(dx * dx + dz * dz), L = Math.sqrt(dh * dh + (by - ay) * (by - ay));
        if (!(L > 1e-6)) continue;
        var nx = dh > 1e-9 ? -dz / dh : 0, nz = dh > 1e-9 ? dx / dh : 1, u1 = L / FARPA_M, h = w / 2;
        /* faixa deitada (horizontal): a normal do plano é o "para cima"; vertical: o lado */
        pos.push(ax + nx * h, ay, az + nz * h, bx + nx * h, by, bz + nz * h, bx - nx * h, by, bz - nz * h, ax - nx * h, ay, az - nz * h);
        uv.push(0, 0, u1, 0, u1, 1, 0, 1); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
        pos.push(ax, ay + h, az, bx, by + h, bz, bx, by - h, bz, ax, ay - h, az);
        uv.push(0, 0, u1, 0, u1, 1, 0, 1); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
        nSeg++;
      }
    });
    return { pos: pos, uv: uv, idx: idx, nTri: idx.length / 3, nSeg: nSeg };
  }
  /* as instâncias: mourões comuns e esticadores (centro, altura, diâmetro) e as escoras (do mourão, a 1,20 m do chão, até o chão a 1,20 m, na direção do trecho maior vizinho) */
  function instancias(el) {
    var out = { comuns: [], esticadores: [], escoras: [] };
    if (!el || !el._g || !el.params) return out;
    var p = el.params, P = el._g.postes, N = P.length;
    P.forEach(function (q, i) {
      var est = q.tipo === "esticador", comp = est ? p.esticComprimento : p.comprimento, d = est ? p.esticDiametro : p.diametro;
      var it = { x: q.x, z: q.z, y0: q.y0, yc: r4(q.y0 - p.enterrado + comp / 2), h: comp, d: d, i: i };
      (est ? out.esticadores : out.comuns).push(it);
      if (est && p.escora) {
        var A = P[(i - 1 + N) % N], B = P[(i + 1) % N], uA = el.fechada || i > 0 ? A : null, uB = el.fechada || i < N - 1 ? B : null, alvo = null, dA = uA ? dist2(q, uA) : -1, dB = uB ? dist2(q, uB) : -1;
        alvo = dB >= dA ? uB : uA; if (!alvo) return;
        var dl = dist2(q, alvo) || 1, ux = (alvo.x - q.x) / dl, uz = (alvo.z - q.z) / dl, run = 1.2, topo = Math.min(1.2, comp - p.enterrado - 0.1);
        var bx = q.x + ux * run, bz = q.z + uz * run, by = q.y0, tx = q.x, ty = q.y0 + topo, tz = q.z, vx = bx - tx, vy = by - ty, vz = bz - tz, Lv = Math.sqrt(vx * vx + vy * vy + vz * vz);
        out.escoras.push({ x: r4((tx + bx) / 2), y: r4((ty + by) / 2), z: r4((tz + bz) / 2), dx: r4(vx / Lv), dy: r4(vy / Lv), dz: r4(vz / Lv), comp: r4(Lv), d: p.escoraDiametro });
      }
    });
    return out;
  }

  /* as medidas para o quantitativo/orçamento do modelo (as de BimTerreno.medidas) */
  function medidas(el) {
    if (!el || el.tipo !== "cerca") return {};
    return { un: 1, comprimento: el.comprimentoReal || 0, comprimentoPlanta: el.comprimentoPlanta || 0, arame: el.arame || 0, volume: el.volumeMadeira || 0, mouroes: el.nMouroes || 0, esticadores: el.nEsticadores || 0, grampos: el.grampos || 0 };
  }
  /* a soma de várias cercas (o resumo da janela e do quantitativo) */
  function somar(lista) {
    var s = { n: 0, mouroes: 0, comuns: 0, esticadores: 0, escoras: 0, comprimentoPlanta: 0, comprimentoReal: 0, arame: 0, grampos: 0, volumeMadeira: 0 };
    arr(lista).forEach(function (e) { if (!e || !e.ok) return; s.n++; s.mouroes += e.nMouroes; s.comuns += e.nMouroesComuns; s.esticadores += e.nEsticadores; s.escoras += e.nEscoras; s.comprimentoPlanta += e.comprimentoPlanta; s.comprimentoReal += e.comprimentoReal; s.arame += e.arame; s.grampos += e.grampos; s.volumeMadeira += e.volumeMadeira; });
    ["comprimentoPlanta", "comprimentoReal", "arame"].forEach(function (k) { s[k] = r2(s[k]); }); s.volumeMadeira = r4(s.volumeMadeira);
    return s;
  }

  /* ---------- construtores e validação das ops ---------- */
  function clampar(k, v) { var f = FAIXA[k]; return Math.min(f[1], Math.max(f[0], v)); }
  /* def → a op normalizada (null se faltar o que é obrigatório). Só grava o que difere do padrão? Não: grava o que foi dado (a op é a verdade do projetista). */
  function opCerca(def) {
    def = def || {}; if (def.id == null) return null;
    var P = arr(def.pontos).map(function (q) { return { x: r4(num(q && q.x, NaN)), z: r4(num(q && q.z, NaN)) }; }).filter(function (q) { return fin(q.x) && fin(q.z); });
    if (P.length < 2 || P.length > 2000) return null;
    var o = { op: "infCerca", id: String(def.id), pontos: P };
    if (txt(def.nome)) o.nome = txt(def.nome).slice(0, 80);
    if (def.fechada === true) o.fechada = true;
    if (def.divisaId != null && def.divisaId !== "") o.divisaId = String(def.divisaId).slice(0, 120);
    if (def.topoId != null && def.topoId !== "") o.topoId = String(def.topoId).slice(0, 120);
    Object.keys(FAIXA).forEach(function (k) {
      if (def[k] === undefined || def[k] === null || def[k] === "") { if (k === "esticComprimento" && def[k] === null) o[k] = null; return; }
      var v = num(def[k], NaN); if (!fin(v)) return;
      o[k] = k === "fiadas" || k === "grampos" ? Math.round(clampar(k, v)) : r4(clampar(k, v));
    });
    if (def.escora === true || def.escora === false) o.escora = def.escora;
    return o;
  }
  function opApagar(id) { return { op: "infCercaApagar", id: "ap" + String(id) + "-" + Date.now().toString(36), alvo: String(id) }; }
  function valida(o) {
    if (!ehCerca(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || o.id == null) return false;
    if (o.op === "infCercaApagar") return o.alvo != null;
    if (!Array.isArray(o.pontos) || o.pontos.length < 2 || o.pontos.length > 2000) return false;
    for (var i = 0; i < o.pontos.length; i++) { var q = o.pontos[i]; if (!q || typeof q !== "object" || Array.isArray(q) || !fin(q.x) || !fin(q.z) || Math.abs(q.x) > 1e6 || Math.abs(q.z) > 1e6) return false; }
    if (o.fechada != null && typeof o.fechada !== "boolean") return false;
    var k;
    for (k in FAIXA) { if (o[k] !== undefined && o[k] !== null && !campoOk(k, o[k])) return false; }
    if (o.escora != null && typeof o.escora !== "boolean") return false;
    if (o.nome != null && (typeof o.nome !== "string" || o.nome.length > 80)) return false;
    if (o.divisaId != null && (typeof o.divisaId !== "string" || o.divisaId.length > 120)) return false;
    return !incoerencia(parametros(o));
  }
  /* a última op de cada id vale; "Apagar" remove; na ordem de criação */
  function ultimas(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infCerca" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infCercaApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (k) { return k !== String(o.alvo); }); }
    });
    var v = {}; return ordem.filter(function (k) { if (v[k] || !M[k]) return false; v[k] = 1; return true; }).map(function (k) { return M[k]; });
  }
  /* uma op nova = a anterior com os campos mudados (a edição pela janela e pelas Propriedades) */
  function ajustar(opAtual, campos) {
    var d = {}, k; for (k in opAtual) d[k] = opAtual[k];
    for (k in campos) d[k] = campos[k];
    if (campos && campos.espacamento !== undefined && d.espacamento === "") delete d.espacamento;
    return opCerca(d);
  }
  /* o que sobrou da op quando se volta ao padrão de um campo */
  function aoPadrao(op, campo) { var d = {}, k; for (k in op) d[k] = op[k]; delete d[campo]; return opCerca(d); }

  /* ---------- o terreno ---------- */
  /* a superfície que a cerca segue: o topossólido pedido (op.topoId), senão o de papel "final"/"projeto", senão o 1º com superfície calculada. */
  function superficieDaCerca(estado, op) {
    var T = BT(), tr = estado && estado.terreno; if (!T || !tr || !arr(tr.topos).length) return null;
    var cand = arr(tr.topos), escolhido = null, i;
    function boa(t) { var S = T.superficieDe(estado, t.id); return S && S.ok ? S : null; }
    if (op && op.topoId != null) { for (i = 0; i < cand.length; i++) if (String(cand[i].id) === String(op.topoId)) { var S0 = boa(cand[i]); if (S0) return { S: S0, topo: cand[i] }; } }
    ["final", "projeto"].forEach(function (papel) { if (escolhido) return; for (var j = 0; j < cand.length; j++) if (cand[j].papel === papel) { var S1 = boa(cand[j]); if (S1) { escolhido = { S: S1, topo: cand[j] }; return; } } });
    if (escolhido) return escolhido;
    for (i = 0; i < cand.length; i++) { var S2 = boa(cand[i]); if (S2) return { S: S2, topo: cand[i] }; }
    return null;
  }
  function nivelBase(niveis) {
    var L = arr(niveis), m = null; L.forEach(function (n) { var e = fin(Number(n && n.elevacao)) ? Number(n.elevacao) : (fin(Number(n && n.y)) ? Number(n.y) : null); if (e != null && (m == null || e < m)) m = e; });
    return m == null ? 0 : m;
  }
  /* o contexto de terreno para o resolver, a partir do estado do replay */
  function contextoDe(estado, op, niveis) {
    var T = BT(), sf = superficieDaCerca(estado, op), base = nivelBase(niveis);
    if (sf) return { cota: function (x, z) { return T.cota(sf.S, x, z); }, temSuperficie: true, fonteSup: "superfície " + txt(sf.topo.nome || sf.topo.id) + (sf.topo.papel ? " (" + sf.topo.papel + ")" : ""), base: base };
    return { cota: null, temSuperficie: false, fonteSup: "", base: base };
  }
  function resolverTodas(ops, estado, niveis) {
    return ultimas(ops).map(function (op) { var r; try { r = resolver(op, contextoDe(estado, op, niveis)); } catch (e) { r = { tipo: "cerca", id: String(op.id), nome: txt(op.nome) || "Cerca", ok: false, avisos: ["Falha ao calcular a cerca: " + (e && e.message ? e.message : e)] }; semNumeros(r); } Object.defineProperty(r, "op", { value: op, enumerable: false, configurable: true, writable: true }); return r; });
  }

  /* ---------- orçamento (INF-4, mesma política das vias: js/infviaorc.js) ----------
     ⚠ NUNCA se escolhe código SINAPI sozinho. Cada cerca ok vira UMA linha PENDENTE (chave estável "cerca:<id>", unidade m, quantidade = comprimento em planta,
     que é como o SINAPI mede "M" de cerca) com os CANDIDATOS filtrados da base carregada — cerca de mourões de madeira. As composições SINAPI de cerca são
     fechadas (mourão, espaçamento, altura livre e nº de fios fixos): nenhuma bate com os parâmetros do projetista RA (Ø0,12 m, 3,0 m de mourão, 1,50 m livre,
     espaçamento 3,0 m), então o aviso diz o que difere e quem escolhe é o orçamentista. Base sem candidato → "sem composição SINAPI". */
  var RE_CERCA_ORC = /^CERCA COM MOUR[ÕO]ES (DE )?MADEIRA/;
  function candidatosOrc(base) {
    return arr(base).filter(function (c) { return c && String(c.unidade || "").toUpperCase() === "M" && RE_CERCA_ORC.test(String(c.descricao || "").toUpperCase()); })
      .map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: String(c.unidade || ""), grupo: String(c.grupo || "") }; })
      .sort(function (a, b) { return Number(a.codigo) - Number(b.codigo); });
  }
  function linhasOrc(cercas, base) {
    var cands = candidatosOrc(base), out = [];
    arr(cercas).forEach(function (e) {
      if (!e || !e.ok || !(e.comprimentoPlanta > 0)) return;
      var p = e.params || {}, av = [
        "projeto: mourão Ø" + fmtBR(p.diametro, 2) + " m, " + fmtBR(p.espacamento, 2) + " m entre mourões, " + fmtBR(e.alturaLivre, 2) + " m livres, " + (e.fiadas || 0) + " fiada(s) de arame; as composições SINAPI de cerca têm mourão, espaçamento, altura e nº de fios próprios (ex.: Ø11 cm, 2,5 m, 1,7 m livres, 5 fios) — confira a diferença antes de escolher",
        "escolha a composição entre os candidatos da base SINAPI carregada — sem composição, pendente"];
      if (!cands.length) av.push("pendente: sem composição SINAPI na base carregada");
      out.push({ codigo: "", medida: "cerca", chave: "cerca:" + e.id, atributos: { cerca: e.id }, descricao: "Cerca: " + (e.nome || "Cerca") + " (comprimento em planta)", unidade: "",
        unidadeQto: "m", quantidade: Math.round(e.comprimentoPlanta * 10000) / 10000, avisos: av, status: "pendente", candidatos: cands.slice() });
    });
    return out;
  }
  function fmtBR(v, c) { v = Number(v); return isFinite(v) ? v.toFixed(c).replace(".", ",") : "?"; }

  /* ---------- o replay ---------- */
  var Ext = {
    nome: "infCerca",
    valida: valida,
    aplicar: function (o, ctx) {
      if (!ehCerca(o) || o.id == null || valida(o) !== true) return false;
      if (ctx) (ctx.__cercaOps = ctx.__cercaOps || []).push(o);
      return true;
    },
    /* depois do terreno (registrado antes): o `saida.terreno` já existe, com as superfícies */
    fim: function (ctx, saida, niveis) {
      if (!ctx || !saida || !ctx.__cercaOps || !ctx.__cercaOps.length) return;
      var NIV = Array.isArray(niveis) ? niveis : (ctx.niveisP11 || null);
      try { saida.cercas = resolverTodas(ctx.__cercaOps, saida, NIV); } catch (e) { saida.cercas = []; }
    }
  };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (!BE || !BE.estender) return false;
    BE.estender(Ext);
    var IO = global.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (e) { return null; } })() : null);
    if (IO && IO.registrar) IO.registrar();   /* o infops aceita qualquer op inf*: tem de vir DEPOIS deste */
    return true;
  }
  registrar();

  /* ---------- SELEÇÃO POR CLIQUE (06/12/2026): qual cerca está mais perto de um ponto? ---------- */
  /* a polilinha da cerca na PLANTA (x, z do projeto): os mourões em ordem, mais o fecho quando é anel */
  function polilinhaDe(el) {
    var P = el && el.ok && el._g ? arr(el._g.postes) : [], pts = P.map(function (q) { return { x: q.x, z: q.z }; });
    if (pts.length > 2 && el.fechada) pts.push({ x: pts[0].x, z: pts[0].z });
    return pts;
  }
  function distSeg(px, pz, a, b) {
    var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, u = L2 > 0 ? Math.max(0, Math.min(1, ((px - a.x) * dx + (pz - a.z) * dz) / L2)) : 0, ex = a.x + u * dx - px, ez = a.z + u * dz - pz;
    return Math.sqrt(ex * ex + ez * ez);
  }
  /* a cerca (elementos resolvidos, `estado.cercas`) cuja linha passa a no máximo `tol` m do ponto; a mais perto vence. null = nenhuma. */
  function maisPerto(cercas, x, z, tol) {
    var melhor = null, lim = fin(tol) && tol > 0 ? tol : 0.5;
    if (!fin(x) || !fin(z)) return null;
    arr(cercas).forEach(function (el) {
      var L = polilinhaDe(el), i, d;
      if (L.length === 1) { d = Math.sqrt((L[0].x - x) * (L[0].x - x) + (L[0].z - z) * (L[0].z - z)); if (d <= lim && (!melhor || d < melhor.d)) melhor = { id: String(el.id), d: d }; return; }
      for (i = 0; i + 1 < L.length; i++) { d = distSeg(x, z, L[i], L[i + 1]); if (d <= lim && (!melhor || d < melhor.d)) melhor = { id: String(el.id), d: d }; }
    });
    return melhor;
  }

  /* o mesmo no 3D, em PIXELS: `proj(x, y, z)` leva um ponto do projeto à tela ({ x, y, atras }); a cerca é a linha do arame do MEIO (cota da base + metade da altura livre), de mourão a mourão.
     ⚠ Não há raycast: as malhas da cerca são "sem raio" de propósito (mourão fino e arame de textura travavam o clique no terreno atrás); quem manda é a distância na tela. */
  function maisPertoTela(cercas, proj, cx, cy, tolPx) {
    var melhor = null, lim = fin(tolPx) && tolPx > 0 ? tolPx : 9;
    if (typeof proj !== "function" || !fin(cx) || !fin(cy)) return null;
    arr(cercas).forEach(function (el) {
      var P = el && el.ok && el._g ? arr(el._g.postes) : [], n = P.length, m = el && el.fechada ? n : n - 1, h = fin(el && el.alturaLivre) ? el.alturaLivre / 2 : 0.7, i, a, b, A, B, d, dx, dy, L2, u, ex, ey;
      for (i = 0; i < m; i++) {
        a = P[i]; b = P[(i + 1) % n]; A = proj(a.x, (fin(a.y0) ? a.y0 : 0) + h, a.z); B = proj(b.x, (fin(b.y0) ? b.y0 : 0) + h, b.z);
        if (!A || !B || A.atras || B.atras) continue;
        dx = B.x - A.x; dy = B.y - A.y; L2 = dx * dx + dy * dy; u = L2 > 0 ? Math.max(0, Math.min(1, ((cx - A.x) * dx + (cy - A.y) * dy) / L2)) : 0;
        ex = A.x + u * dx - cx; ey = A.y + u * dy - cy; d = Math.sqrt(ex * ex + ey * ey);
        if (d <= lim && (!melhor || d < melhor.d)) melhor = { id: String(el.id), d: d };
      }
    });
    return melhor;
  }

  var InfCerca = { VERSAO: 1, OPS: OPS, PADRAO: PADRAO, FAIXA: FAIXA, ROTULO: ROTULO, NOME_PADRAO: NOME_PADRAO, ehCerca: ehCerca, alturasFiadas: alturasFiadas, distribuir: distribuir, parametros: parametros, incoerencia: incoerencia,
    resolver: resolver, resolverTodas: resolverTodas, malhaArame: malhaArame, instancias: instancias, FARPA_M: FARPA_M, medidas: medidas, somar: somar, opCerca: opCerca, opApagar: opApagar, valida: valida, ultimas: ultimas, ajustar: ajustar, aoPadrao: aoPadrao,
    linhasOrc: linhasOrc, candidatosOrc: candidatosOrc, polilinhaDe: polilinhaDe, maisPerto: maisPerto, maisPertoTela: maisPertoTela, superficieDaCerca: superficieDaCerca, contextoDe: contextoDe, nivelBase: nivelBase, limpar: limpar, registrar: registrar, LIMITE: LIMITE };
  global.InfCerca = InfCerca;
  if (typeof module !== "undefined" && module.exports) module.exports = InfCerca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
