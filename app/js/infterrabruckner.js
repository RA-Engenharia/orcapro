/* =====================================================================
 * infterrabruckner.js — TERRAPLENAGEM, ETAPA 2 (NativBIM Infra): DIAGRAMA
 * DE BRÜCKNER, MOMENTO DE TRANSPORTE e DMT. Motor PURO (ES5, Node-testável).
 *
 * DOIS MÉTODOS (o memorial declara o que foi usado):
 *
 * (a) OBRA LINEAR / ESTAÇÕES — linear(estacoes, opts)
 *   Entrada: as estações das seções (js/infterraplenagem.js · secoes()), com o
 *   volume de corte e de aterro do trecho que TERMINA em cada estação
 *   (volCorteMedias / volAterroMedias: médias das áreas — não o volume exato).
 *   · ORDENADA acumulada y_i = y_(i-1) + corte_i − Fh·aterro_i (corte positivo;
 *     o aterro entra em m³ de corte equivalente, por Fh = corte por m³ de aterro
 *     compactado). Entre estações a ordenada é LINEAR (aproximação declarada).
 *   · LINHA DE COMPENSAÇÃO horizontal y = c. Padrão: a linha que passa pela
 *     ordenada do início — "zera nas pontas" quando a obra fecha (y_fim = y_0);
 *     quando não fecha, a sobra do fim é BOTA-FORA (corte a mais) ou EMPRÉSTIMO
 *     (aterro a mais) e o memorial diz isso. `opts.linha` fixa outra ordenada.
 *   · TRECHO DE COMPENSAÇÃO: entre dois cruzamentos consecutivos da curva com a
 *     linha. Volume transportado = a maior distância vertical da curva à linha
 *     no trecho; MOMENTO = a área entre a curva e a linha (m³·m, sai também em
 *     m³·km); DMT do trecho = momento / volume. Global: Σ momento / Σ volume.
 *   · Quando a curva sai da linha e não volta (cabeça/cauda), uma segunda linha
 *     pela ordenada da ponta recolhe o que ainda compensa por dentro (até 4 níveis);
 *     o que sobra líquido vai a bota-fora / empréstimo.
 *   NÃO implementado: linha de "menor momento" automática (não confundir com a
 *   linha que zera nas pontas); fica como pendência do memorial.
 *
 * (b) ÁREA (plataformas, loteamento) — area(pecas, fh, opts)
 *   Método dos CENTROS DE MASSA. As peças de volume da superfície final (corte e
 *   aterro, cada uma com o centroide do VOLUME, exato) são agrupadas em ZONAS de
 *   mesmo sinal (células vizinhas da planta, 8 vizinhos — a divisão em zonas é
 *   uma aproximação de agrupamento; o volume e o centroide de cada zona são
 *   exatos). O volume de corte vai para os aterros pelo problema de transporte
 *   resolvido de forma GULOSA: o par (zona de corte, zona de aterro) de menor
 *   distância entre centroides recebe o máximo possível, e assim por diante.
 *   Isso é uma APROXIMAÇÃO (não é a solução ótima do problema de transporte);
 *   o momento obtido é um limite superior do mínimo. DMT = Σ(v·d) / Σ v.
 *   A distância é a RETA entre os centroides (não o trajeto de obra).
 *
 * FAIXA DE DMT (para o orçamento): os limites vêm das descrições da base SINAPI
 *   vigente — "DMT ATÉ 200M" (escavação horizontal, m³), "DMT ATÉ 30 KM" e
 *   "ADICIONAL PARA DMT EXCEDENTE A 30 KM" (transporte, M3XKM). Nenhum código é
 *   escolhido aqui: a chave estável sai para o mapa propor candidatos.
 *
 * Teste: node tools/test-infterrabruckner.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fmt(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  var TOL = 1e-9;

  /* ------------------------------------------------------------------ FAIXAS */
  var FAIXAS = {
    ate_200m: { id: "ate_200m", rotulo: "DMT até 200 m (escavação horizontal com carga e transporte, por m³)", unidade: "m3", ate: 200 },
    m3xkm_ate_30km: { id: "m3xkm_ate_30km", rotulo: "DMT de 200 m até 30 km (transporte por m³·km)", unidade: "m3xkm", ate: 30000 },
    m3xkm_acima_30km: { id: "m3xkm_acima_30km", rotulo: "DMT acima de 30 km (transporte até 30 km + adicional excedente, por m³·km)", unidade: "m3xkm", ate: Infinity }
  };
  function faixaDe(dmt_m) {
    var d = Number(dmt_m);
    if (!fin(d) || d < 0) return null;
    return d <= FAIXAS.ate_200m.ate ? FAIXAS.ate_200m : (d <= FAIXAS.m3xkm_ate_30km.ate ? FAIXAS.m3xkm_ate_30km : FAIXAS.m3xkm_acima_30km);
  }

  /* ---------------------------------------------------------------- LINEAR */
  /* Percorre a polilinha [{s, y}] contra o nível: devolve os trechos entre cruzamentos consecutivos (e as ordenadas inseridas). */
  function trechosDe(pts, nivel, prof, saida) {
    if (pts.length < 2) return;
    var P = [], k;
    for (k = 0; k < pts.length; k++) {
      P.push({ s: pts[k].s, f: pts[k].y - nivel });
      if (k + 1 < pts.length) {
        var f0 = pts[k].y - nivel, f1 = pts[k + 1].y - nivel;
        if (Math.abs(f0) > TOL && Math.abs(f1) > TOL && f0 * f1 < 0) {
          var t = f0 / (f0 - f1);
          P.push({ s: pts[k].s + t * (pts[k + 1].s - pts[k].s), f: 0, ins: true });
        }
      }
    }
    var zeros = [];
    P.forEach(function (q, i) { if (Math.abs(q.f) <= TOL) { q.f = 0; zeros.push(i); } });
    if (!zeros.length) {
      var ult = pts[pts.length - 1].y;
      if (prof < 4 && Math.abs(ult - nivel) > TOL) trechosDe(pts, ult, prof + 1, saida);
      return;
    }
    var a;
    for (a = 0; a + 1 < zeros.length; a++) {
      var i0 = zeros[a], i1 = zeros[a + 1], area = 0, pico = 0, sinal = 0;
      for (k = i0; k < i1; k++) {
        var L = P[k + 1].s - P[k].s, fa = Math.abs(P[k].f), fb = Math.abs(P[k + 1].f);
        area += (fa + fb) / 2 * L;
        if (fa > pico) pico = fa; if (fb > pico) pico = fb;
        if (!sinal) { if (P[k].f !== 0) sinal = P[k].f > 0 ? 1 : -1; else if (P[k + 1].f !== 0) sinal = P[k + 1].f > 0 ? 1 : -1; }
      }
      if (pico > TOL) saida.push({ s0: P[i0].s, s1: P[i1].s, nivel: nivel, volume: pico, momento: area, dmt: area / pico, sentido: sinal > 0 ? "avante" : "ré" });
    }
    /* cabeça e cauda: o que ainda compensa por dentro, com a linha pela ordenada da ponta */
    var zi = zeros[0], zf = zeros[zeros.length - 1];
    if (prof < 4) {
      if (zi > 0) { var cab = P.slice(0, zi + 1).map(function (q, i) { return { s: q.s, y: i === zi ? nivel : (q.f + nivel) }; }); if (Math.abs(cab[0].y - nivel) > TOL) trechosDe(cab, cab[0].y, prof + 1, saida); }
      if (zf < P.length - 1) { var cau = P.slice(zf).map(function (q) { return { s: q.s, y: q.f + nivel }; }); if (Math.abs(cau[cau.length - 1].y - nivel) > TOL) trechosDe(cau, cau[cau.length - 1].y, prof + 1, saida); }
    }
  }

  /* estacoes: [{ s, volC, volA }] (volC/volA = volume do intervalo que TERMINA nesta estação; a 1ª é 0) */
  function linear(estacoes, opts) {
    opts = opts || {};
    var E = arr(estacoes).filter(function (e) { return e && fin(Number(e.s)); }).map(function (e) { return { s: Number(e.s), volC: num(e.volC, 0), volA: num(e.volA, 0), estaca: e.estaca }; });
    if (E.length < 2) return { ok: false, motivo: "Menos de duas estações: não há diagrama." };
    var fh = Number(opts.fh) > 0 ? Number(opts.fh) : 1, pts = [], y = 0, i;
    for (i = 0; i < E.length; i++) { if (i > 0) y += E[i].volC - fh * E[i].volA; pts.push({ s: E[i].s, y: y, estaca: E[i].estaca }); }
    var y0 = pts[0].y, yF = pts[pts.length - 1].y, manual = fin(Number(opts.linha)) && opts.linha !== null && opts.linha !== "";
    var vtot = 0; E.forEach(function (e) { vtot += e.volC + fh * e.volA; });
    var fecha = Math.abs(yF - y0) <= Math.max(1e-6, 1e-6 * vtot);
    var c = manual ? Number(opts.linha) : y0;
    var modo = manual ? "manual" : (fecha ? "pontas" : "inicio");
    var tr = [];
    trechosDe(pts, c, 0, tr);
    tr.sort(function (a, b) { return a.s0 - b.s0 || a.s1 - b.s1; });
    var volume = 0, momento = 0; tr.forEach(function (t) { volume += t.volume; momento += t.momento; });
    var cab = c - y0, cau = yF - c, bota = 0, emp = 0;
    [cab, cau].forEach(function (r) { if (r > 1e-9) bota += r; else if (r < -1e-9) emp += -r; });
    if (!manual && fecha) { bota = 0; emp = 0; }
    return {
      ok: true, metodo: "linear", fh: fh, modo: modo, linha: c, ordenadas: pts, trechos: tr,
      volume: volume, momento: momento, momentoKm: momento / 1000, dmt: volume > 0 ? momento / volume : null,
      botaFora: bota, emprestimo: emp, fecha: fecha, saldo: yF - y0,
      texto: "Diagrama de Brückner pelas estações: ordenada = Σ (corte − " + fmt(fh, 2) + " · aterro), com os volumes pelas médias das áreas; a ordenada é linear entre estações. Linha de compensação horizontal em " + fmt(c, 3) + " m³ (" +
        (modo === "pontas" ? "passa pelas duas pontas: a obra fecha" : (modo === "inicio" ? "passa pela ordenada do início; a obra não fecha, a sobra do fim é bota-fora ou empréstimo" : "informada")) + "). Volume transportado de cada trecho = a maior distância da curva à linha; momento = área entre a curva e a linha; DMT = momento / volume."
    };
  }

  /* ------------------------------------------------------------------ ÁREA */
  /* pecas: [{ s: 1 corte | -1 aterro, v, x, z }] → zonas { corte: [..], aterro: [..] } (cada zona: { sinal, volume, x, z, n }) */
  function zonas(pecas, opts) {
    opts = opts || {};
    var P = arr(pecas).filter(function (p) { return p && p.v > 0 && fin(p.x) && fin(p.z); });
    var out = { corte: [], aterro: [], celula: 0 };
    if (!P.length) return out;
    var x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    P.forEach(function (p) { if (p.x < x0) x0 = p.x; if (p.z < z0) z0 = p.z; if (p.x > x1) x1 = p.x; if (p.z > z1) z1 = p.z; });
    var ext = Math.max(x1 - x0, z1 - z0, 1e-6), cel = num(opts.celula, 0) > 0 ? Number(opts.celula) : 2 * ext / Math.sqrt(P.length);
    out.celula = cel;
    var cels = {}, lista = [];
    P.forEach(function (p) {
      var ci = Math.floor((p.x - x0) / cel), cj = Math.floor((p.z - z0) / cel), key = (p.s > 0 ? "c" : "a") + ci + "|" + cj, c = cels[key];
      if (!c) { c = cels[key] = { s: p.s > 0 ? 1 : -1, i: ci, j: cj, v: 0, vx: 0, vz: 0, n: 0, pai: null }; lista.push(c); c.pai = c; }
      c.v += p.v; c.vx += p.v * p.x; c.vz += p.v * p.z; c.n++;
    });
    function raiz(c) { while (c.pai !== c) { c.pai = c.pai.pai; c = c.pai; } return c; }
    lista.forEach(function (c) {
      for (var di = -1; di <= 1; di++) for (var dj = -1; dj <= 1; dj++) {
        if (!di && !dj) continue;
        var v = cels[(c.s > 0 ? "c" : "a") + (c.i + di) + "|" + (c.j + dj)]; if (!v) continue;
        var ra = raiz(c), rb = raiz(v); if (ra !== rb) rb.pai = ra;
      }
    });
    var Z = {};
    lista.forEach(function (c) { var r = raiz(c), k = (r.s > 0 ? "c" : "a") + r.i + "|" + r.j; var z = Z[k] = Z[k] || { sinal: r.s, volume: 0, vx: 0, vz: 0, n: 0 }; z.volume += c.v; z.vx += c.vx; z.vz += c.vz; z.n += c.n; });
    Object.keys(Z).forEach(function (k) {
      var z = Z[k], o = { sinal: z.sinal, volume: z.volume, x: z.vx / z.volume, z: z.vz / z.volume, n: z.n };
      (z.sinal > 0 ? out.corte : out.aterro).push(o);
    });
    out.corte.sort(function (a, b) { return b.volume - a.volume; }); out.aterro.sort(function (a, b) { return b.volume - a.volume; });
    out.corte.forEach(function (z, i) { z.id = "C" + (i + 1); }); out.aterro.forEach(function (z, i) { z.id = "A" + (i + 1); });
    return out;
  }

  /* o problema de transporte, guloso pelo par mais próximo. zC/zA: [{id, volume, x, z}]. O aterro precisa de Fh × volume em m³ de corte. */
  function transporte(zC, zA, fh) {
    fh = Number(fh) > 0 ? Number(fh) : 1;
    var S = arr(zC).map(function (z) { return { z: z, rest: z.volume }; }), D = arr(zA).map(function (z) { return { z: z, rest: z.volume * fh }; }), pares = [];
    S.forEach(function (s, i) { D.forEach(function (d, j) { pares.push({ i: i, j: j, d: Math.sqrt(Math.pow(s.z.x - d.z.x, 2) + Math.pow(s.z.z - d.z.z, 2)) }); }); });
    pares.sort(function (a, b) { return a.d - b.d || a.i - b.i || a.j - b.j; });
    var mov = [], vol = 0, mom = 0;
    pares.forEach(function (p) {
      var s = S[p.i], d = D[p.j], t = Math.min(s.rest, d.rest);
      if (!(t > 1e-9)) return;
      s.rest -= t; d.rest -= t; vol += t; mom += t * p.d;
      mov.push({ de: s.z.id, para: d.z.id, volume: t, distancia: p.d, momento: t * p.d });
    });
    var bota = 0, emp = 0; S.forEach(function (s) { if (s.rest > 1e-9) bota += s.rest; }); D.forEach(function (d) { if (d.rest > 1e-9) emp += d.rest / fh; });
    return { movimentos: mov, volume: vol, momento: mom, momentoKm: mom / 1000, dmt: vol > 0 ? mom / vol : null, botaFora: bota, emprestimo: emp };
  }

  function area(pecas, fh, opts) {
    opts = opts || {};
    var Z = zonas(pecas, opts);
    if (!Z.corte.length && !Z.aterro.length) return { ok: false, motivo: "Sem volume de corte nem de aterro." };
    var T = transporte(Z.corte, Z.aterro, fh);
    T.ok = true; T.metodo = "area"; T.fh = Number(fh) > 0 ? Number(fh) : 1; T.zonas = Z; T.celula = Z.celula;
    T.texto = "Método dos centros de massa: " + Z.corte.length + " zona(s) de corte e " + Z.aterro.length + " de aterro da superfície final (agrupamento por células de " + fmt(Z.celula, 2) + " m = 2 × o espaçamento médio das peças, 8 vizinhos); o volume e o centroide do volume de cada zona são exatos. O corte vai aos aterros (Fh = " + fmt(T.fh, 2) + ") pelo par de menor distância entre centroides — solução GULOSA, aproximação do problema de transporte (o momento é um limite superior do mínimo). A distância é a reta entre centroides, não o trajeto de obra. DMT = Σ(volume · distância) / Σ volume.";
    return T;
  }

  /* o resumo que o orçamento e o memorial leem (chave estável do transporte). dmtBota/dmtEmprestimo (m): informados pelo usuário; faltou → PENDENTE. */
  function resumo(T, opts) {
    opts = opts || {};
    if (!T || !T.ok) return null;
    var dmt = T.dmt, fx = dmt != null ? faixaDe(dmt) : null, o = {
      metodo: T.metodo, fh: T.fh, volume: T.volume, momento: T.momento, momentoKm: T.momentoKm, dmt_m: dmt, faixa: fx ? fx.id : null, faixaRotulo: fx ? fx.rotulo : null,
      botaFora: T.botaFora, emprestimo: T.emprestimo, pendencias: []
    };
    o.chave = dmt != null ? { escav_carga_transp: true, dmt_m: Math.round(dmt * 1000) / 1000, faixa: fx.id } : null;
    o.unidade = fx ? fx.unidade : null;
    o.quantidade = fx ? (fx.unidade === "m3" ? T.volume : T.momentoKm) : null;
    if (T.botaFora > 1e-6) { var dB = num(opts.dmtBotaFora, null); o.botaForaDmt_m = dB; if (dB == null) o.pendencias.push("Bota-fora de " + fmt(T.botaFora, 3) + " m³: a DMT até o bota-fora não foi informada — o transporte dessa parcela fica PENDENTE."); }
    if (T.emprestimo > 1e-6) { var dE = num(opts.dmtEmprestimo, null); o.emprestimoDmt_m = dE; if (dE == null) o.pendencias.push("Empréstimo de " + fmt(T.emprestimo, 3) + " m³ (aterro): a DMT até a jazida não foi informada — o transporte dessa parcela fica PENDENTE."); }
    return o;
  }

  /* as estações das seções (InfTerraplenagem.secoes) para o linear() */
  function estacoesDeSecoes(sc) {
    return arr(sc && sc.secoes).map(function (s) { return { s: s.s, volC: s.volCorteMedias || 0, volA: s.volAterroMedias || 0, estaca: s.estaca }; });
  }

  var InfTerraBruckner = { FAIXAS: FAIXAS, faixaDe: faixaDe, linear: linear, zonas: zonas, transporte: transporte, area: area, resumo: resumo, estacoesDeSecoes: estacoesDeSecoes };
  global.InfTerraBruckner = InfTerraBruckner;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTerraBruckner;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
