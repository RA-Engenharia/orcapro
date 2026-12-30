/* =====================================================================
 * arqcortes.js — CORTES E FACHADAS DAS PRANCHAS DE ARQUITETURA (motor PURO, ES5, sem DOM).
 *
 *   ArqCortes.escolherCortes(dados, depois)   → [{ letra: "A", eixo: "x", coord, u0, u1 }…]   a linha de cada corte (AA na horizontal, BB na vertical)
 *   ArqCortes.cortes(c)                       ARQ-07: os cortes AA e BB (níveis, pé-direito, cotas verticais, platibanda, telhado)
 *   ArqCortes.fachadas(c)                     ARQ-08: frontal, posterior e as duas laterais, com o muro
 *   ArqCortes.escolherEscala(...)             a maior escala (≤ 1:50, depois 1:75, 1:100…) em que o conjunto cabe na área
 *
 * CORTE: a linha do corte (horizontal em planta = AA, olhando para cima da planta; vertical = BB, olhando para a direita)
 *   corta as paredes, as lajes de piso, o telhado (pelas águas calculadas) e o forro; o que é a construir sai em vermelho
 *   com hachura e o existente em cinza, como na planta de demolir/construir (convenção de reforma). Os vãos que a linha
 *   atravessa abrem a parede entre o peitoril e a verga. Linhas VISTAS além do plano de corte ficam FORA desta versão.
 * FACHADA: vista de frente da edificação pelos quatro lados (frente = o lado da divisa mais ao sul, ou `idx.ladoFrente`),
 *   paredes, vãos, telhado e muros em ordem de profundidade; cotas de altura e níveis.
 * c = o mesmo contexto de js/arqplantas.js.
 * Teste: tools/ (pranchas de arquitetura)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function G() { return dep("ArqGeo", "./arqgeo.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function hip(x, y) { return Math.sqrt(x * x + y * y); }
  var VIVO = { existente: 1, novo: 1 };

  /* ------------------------------------------------------------ onde passam os cortes */
  function escolherCortes(dados, depois, forcar) {
    var g = G(), cx = dados.caixa, A = (depois || dados).ambientes || [], V = dados.vaos || [], cand;
    function pontua(eixo, coord) {
      var s = 0;
      A.forEach(function (a) { var b = a.bbox; if (!b) return; if (eixo === "x" ? (coord > b[1] + 0.2 && coord < b[3] - 0.2) : (coord > b[0] + 0.2 && coord < b[2] - 0.2)) s += 1; });
      V.forEach(function (v) { if (!VIVO[v.status]) return; if (Math.abs((eixo === "x" ? v.z : v.x) - coord) < v.largura / 2 - 0.05) s += 0.5; });
      /* o número da cota total e o texto do rótulo moram no centro: a linha foge deles */
      A.forEach(function (a) { var b = a.bbox; if (!b) return; var cc = eixo === "x" ? a.cz : a.cx; if (Math.abs(cc - coord) < 0.7) s -= 0.6; });
      if (Math.abs(coord - (eixo === "x" ? (cx[1] + cx[3]) / 2 : (cx[0] + cx[2]) / 2)) < 0.8) s -= 0.7;
      /* a linha passa por cima de mobiliário e louça? evita */
      (dados.moveis || []).forEach(function (m) { var b = g.bbox(m.pts); if (b && (eixo === "x" ? (coord > b[1] && coord < b[3]) : (coord > b[0] && coord < b[2]))) s -= 0.4; });
      return s;
    }
    function candidatos(eixo, lo, hi) {
      var passo = 0.05, c0 = lo + 0.3, c1 = hi - 0.3, cm = (lo + hi) / 2, L = [];
      for (var v = c0; v <= c1 + 1e-9; v += passo) L.push({ v: Math.round(v * 100) / 100, s: pontua(eixo, v) - Math.abs(v - cm) * 0.08 });
      if (!L.length) L.push({ v: cm, s: 0 });
      L.sort(function (a, b) { return b.s - a.s; });
      return L.slice(0, 80).map(function (q) { return q.v; });
    }
    var cA = candidatos("x", cx[1], cx[3]), cB = candidatos("z", cx[0], cx[2]);
    /* o projetista escolhe a linha do corte (opcoes.cortes = { A: z do corte AA, B: x do corte BB }): o exemplo passa os cortes pela escada e pela caixa d'água */
    /* a linha pedida primeiro; se a planta não deixa (texto no caminho), a mais próxima, até 25 cm para cada lado */
    function vizinhos(v) { var L = [Math.round(v * 100) / 100]; for (var k = 1; k <= 5; k++) L.push(Math.round((v + 0.05 * k) * 100) / 100, Math.round((v - 0.05 * k) * 100) / 100); return L; }
    if (forcar && forcar.A != null && isFinite(+forcar.A)) cA = vizinhos(+forcar.A).concat(cA);
    if (forcar && forcar.B != null && isFinite(+forcar.B)) cB = vizinhos(+forcar.B).concat(cB);
    /* R01: o corte vai de divisa a divisa (o manual mostra o lote inteiro, o muro, o recuo e a rua), não só da edificação */
    var Lb = dados.terreno && dados.terreno.divisa ? g.bbox(dados.terreno.divisa.pts) : null;
    return [
      { letra: "A", eixo: "x", coord: cA[0], cands: cA, u0: Lb ? Math.min(cx[0], Lb[0]) : cx[0], u1: Lb ? Math.max(cx[2], Lb[2]) : cx[2], pu0: cx[0], pu1: cx[2] },
      { letra: "B", eixo: "z", coord: cB[0], cands: cB, u0: Lb ? Math.min(cx[1], Lb[1]) : cx[1], u1: Lb ? Math.max(cx[3], Lb[3]) : cx[3], pu0: cx[1], pu1: cx[3] }
    ];
  }

  /* ------------------------------------------------------------ CORTE: o que a linha atravessa */
  function interv(ct, poly) {
    var g = G(), a, b, uA = ct.u0 - 1, uB = ct.u1 + 1;
    if (ct.eixo === "x") { a = [uA, ct.coord]; b = [uB, ct.coord]; } else { a = [ct.coord, uA]; b = [ct.coord, uB]; }
    return g.recortarSeg(a, b, poly).map(function (t) { return [uA + t[0] * (uB - uA), uA + t[1] * (uB - uA)]; }).filter(function (v) { return v[1] - v[0] > 0.004; });
  }
  function caixaVao(v, w) {
    var th = num(v.rotY, w.rotY), cs = Math.cos(th), sn = Math.sin(th), h = v.largura / 2, e2 = w.espessura / 2;
    function Q(a, b) { return [v.x + cs * a + sn * b, v.z - sn * a + cs * b]; }
    return [Q(-h, -e2), Q(h, -e2), Q(h, e2), Q(-h, e2)];
  }
  function modeloCorte(c, ct) {
    var d = c.dados, out = { paredes: [], lajes: [], telhado: [], forros: [], ambientes: [], niveis: {}, yMax: 0, yMin: 0 };
    var parPorId = {}; d.paredes.forEach(function (w) { parPorId[w.id] = w; });
    d.paredes.filter(function (w) { return VIVO[w.status]; }).forEach(function (w) {
      interv(ct, w.pts).forEach(function (iv) {
        var p = { u0: iv[0], u1: iv[1], yb: w.base, yt: w.topo, status: w.status, id: w.id, muro: w.muro, aberturas: [] };
        d.vaos.filter(function (v) { return VIVO[v.status] && v.parede === w.id; }).forEach(function (v) {
          interv(ct, caixaVao(v, w)).forEach(function (jv) {
            var u0 = Math.max(jv[0], iv[0]), u1 = Math.min(jv[1], iv[1]); if (u1 - u0 < 0.02) return;
            p.aberturas.push({ u0: u0, u1: u1, y0: w.base + v.peitoril, y1: w.base + v.peitoril + v.altura, tipo: v.tipo, cod: v.cod, nome: v.nome });
          });
        });
        out.paredes.push(p); out.yMax = Math.max(out.yMax, w.topo); out.yMin = Math.min(out.yMin, w.base);
      });
    });
    d.lajes.filter(function (l) { return VIVO[l.status]; }).forEach(function (l) {
      interv(ct, l.pts).forEach(function (iv) { out.lajes.push({ u0: iv[0], u1: iv[1], y0: l.topo - l.espessura, y1: l.topo, status: l.status, piso: l.piso }); out.yMin = Math.min(out.yMin, l.topo - l.espessura); });
    });
    arr(d.telhados).filter(function (t) { return VIVO[t.status]; }).forEach(function (t) {
      var esp = num(t.orig && t.orig.espessura, 0.08);
      arr(t.aguas).forEach(function (ag) {
        var pl = ag.plano || {};
        arr(ag.pecas).forEach(function (pc) {
          var poli = arr(pc.pts).map(function (q) { return [q.x, q.z]; }); if (poli.length < 3) return;
          interv(ct, poli).forEach(function (iv) {
            function Y(u) { var x = ct.eixo === "x" ? u : ct.coord, z = ct.eixo === "x" ? ct.coord : u; return num(pl.a, 0) + num(pl.bx, 0) * x + num(pl.bz, 0) * z; }
            var ya = Y(iv[0]), yb = Y(iv[1]), cosT = 1 / Math.sqrt(1 + Math.pow(num(pl.s, 0), 2));
            out.telhado.push({ u0: iv[0], u1: iv[1], ya: ya, yb: yb, esp: esp / cosT, status: t.status, pct: num(ag.inclinacao, num(t.inclinacao, 0)), material: t.material, tipo: t.tipo });
            out.yMax = Math.max(out.yMax, ya, yb); out.yMin = Math.min(out.yMin, Math.min(ya, yb) - esp);
          });
        });
      });
    });
    arr((c.depois || d).forros).filter(function (f) { return VIVO[f.status]; }).forEach(function (f) { interv(ct, f.pts).forEach(function (iv) { out.forros.push({ u0: iv[0], u1: iv[1], y: f.cota, tipo: f.tipo }); }); });
    /* FUNDAÇÃO (bloco, estaca, baldrame), vigas e pilares de concreto, madeira do telhado e da base da caixa, calha embutida, peças de aço (escada, gaiola,
       patamar, alçapão, abrigo), a caixa d'água e o deck: o que o plano de corte atravessa, cada um no seu material (25/10/2026, projeto exemplo) */
    out.pecas = [];
    var tolMov = 0.02;
    function alarga(y0, y1) { out.yMin = Math.min(out.yMin, y0); out.yMax = Math.max(out.yMax, y1); }
    function cortar(pts, y0, y1, cls, status, extra) { interv(ct, pts).forEach(function (iv) { var pc = { u0: iv[0], u1: iv[1], y0: y0, y1: y1, cls: cls, status: status || "novo" }; if (extra) Object.keys(extra).forEach(function (kx) { pc[kx] = extra[kx]; }); out.pecas.push(pc); alarga(y0, y1); }); }
    function quadEm(x, z, h) { return [[x - h, z - h], [x + h, z - h], [x + h, z + h], [x - h, z + h]]; }
    arr(d.fundacoes).forEach(function (f) {
      cortar(f.pts, f.base, f.topo, "conc", f.status);
      arr(f.estacas).forEach(function (e) { if (f.ponta != null && f.dEstaca > 0) cortar(quadEm(e.x, e.z, f.dEstaca / 2), f.ponta, f.base, "conc", f.status); });
    });
    arr(d.vigas).forEach(function (v) { if (VIVO[v.status]) cortar(v.pts, v.base, v.topo, v.madeira ? "madeira" : "conc", v.status, { viga: true, id: v.id }); });
    arr(d.pilares).forEach(function (p) { if (VIVO[p.status]) cortar(p.pts, p.base, p.topo, "conc", p.status, { pilar: true, id: p.id }); });
    arr(d.calhas).forEach(function (k) { cortar(k.pts, k.base, k.topo, "aco", k.status, { calhaEmb: true, id: k.id }); });
    /* PLATIBANDA (js/bimcobertura.js): alvenaria da base ao topo; o rufo de capa vai no topo dela. Chamada e nível da folha executiva leem `plat` e `rufoCapa`. */
    arr(d.cobertura && d.cobertura.platibandas).forEach(function (p) { if (VIVO[p.status]) arr(p.segs).forEach(function (sg) { cortar(sg.quad, p.base, p.topo, "alv", p.status, { plat: p.id, rufoCapa: p.rufoCapa || null, material: p.material }); }); });
    arr(d.moveis).forEach(function (m) {
      if (!VIVO[m.status] || !(m.h1 > m.h0)) return;
      if (m.famId === "hid-caixa-dagua") {
        var exCx = { caixaDagua: true, id: m.id, capacidadeL: isFinite(+(m.valores && m.valores.Volume_L)) && +m.valores.Volume_L > 0 ? +m.valores.Volume_L : null };
        /* ⚠ DIMENSÕES REAIS DA FAMÍLIA (modelo real, 21/12/2026): o plano do corte raspava o canto do contorno girado da caixa e ela saía como um retângulo fino. Passando o plano pelo contorno, a caixa é
           desenhada com a LARGURA da família (diâmetro ou largura do catálogo) centrada no eixo dela, e a ALTURA (h0 a h1) na cota do modelo; sem a medida na família, vale o recorte do contorno. */
        var vCx = m.valores || {}, wCx = +vCx.Diametro > 0 ? +vCx.Diametro : (+vCx.Largura > 0 ? +vCx.Largura : 0), ucCx = ct.eixo === "x" ? +m.x : +m.z;
        if (wCx > 0 && isFinite(ucCx) && interv(ct, m.pts).length) {
          var pcCx = { u0: ucCx - wCx / 2, u1: ucCx + wCx / 2, y0: m.h0, y1: m.h1, cls: "agua", status: m.status || "novo" }; Object.keys(exCx).forEach(function (kx) { pcCx[kx] = exCx[kx]; });
          out.pecas.push(pcCx); alarga(m.h0, m.h1);
        } else cortar(m.pts, m.h0, m.h1, "agua", m.status, exCx);
      }
      else if (m.famId === "ra-pais-deck") cortar(m.pts, m.h0, m.h1, "madeira", m.status);
    });
    /* MÓVEIS (caderno executivo): o que o plano de corte ATRAVESSA sai em linha cheia (poché claro); o que está além do plano, do lado para onde o corte olha, sai em linha FINA — nada tracejado
       no meio do ambiente. Móvel sem altura (família sem caixa) não entra: nada é inventado. */
    out.moveis = [];
    if (c.tituloEmbaixo) arr(d.moveis).forEach(function (m) {   /* ⚠ só no caderno executivo (c.tituloEmbaixo): a série ARQ-07 antiga segue byte a byte igual ao master (test-arq-executiva) */
      if (!VIVO[m.status] || !(m.h1 > m.h0) || arr(m.pts).length < 3 || m.famId === "hid-caixa-dagua" || m.famId === "ra-pais-deck" || !/^(mobiliario|cozinha|banho|planejado|loucas|generico)$/.test(txt(m.categoria))) return;
      var ivs = interv(ct, m.pts);
      if (ivs.length) { ivs.forEach(function (iv) { out.moveis.push({ u0: iv[0], u1: iv[1], y0: m.h0, y1: m.h1, cortado: true, nome: m.nome, id: m.id }); }); alarga(m.h0, m.h1); return; }
      var bb = G().bbox(m.pts), u0, u1, prof;
      if (ct.eixo === "x") { if (bb[3] > ct.coord - tolMov) return; prof = ct.coord - bb[3]; u0 = bb[0]; u1 = bb[2]; }
      else { if (bb[0] < ct.coord + tolMov) return; prof = bb[0] - ct.coord; u0 = bb[1]; u1 = bb[3]; }
      u0 = Math.max(u0, ct.u0 - 0.9); u1 = Math.min(u1, ct.u1 + 0.9);
      if (u1 - u0 < 0.05) return;
      out.moveis.push({ u0: u0, u1: u1, y0: m.h0, y1: m.h1, cortado: false, prof: prof, nome: m.nome, id: m.id });
    });
    out.moveis.sort(function (a, b) { return (b.prof || 0) - (a.prof || 0); });
    arr(d.metais).forEach(function (m) {
      if (!VIVO[m.status]) return;
      if (m.chapa) { cortar(m.pts, m.base, m.topo, "aco", m.status); return; }
      var ez = ct.eixo === "x", a = m.a, b = m.b, hb = m.sb / 2, ha = m.sa / 2;
      function nn(p) { return ez ? p[2] - ct.coord : p[0] - ct.coord; }
      function uu(p) { return ez ? p[0] : p[2]; }
      var na = nn(a), nb = nn(b), ua = uu(a), ub = uu(b), dy = b[1] - a[1], du = ub - ua;
      if (Math.abs(na) <= hb + 1e-6 && Math.abs(nb) <= hb + 1e-6) {
        /* a barra está NO plano do corte (a viga do pórtico, o montante): corta no comprimento todo */
        var steep = Math.abs(dy) > Math.abs(du), P;
        if (steep) P = [[Math.min(ua, ub) - hb, Math.min(a[1], b[1])], [Math.max(ua, ub) + hb, Math.min(a[1], b[1])], [Math.max(ua, ub) + hb, Math.max(a[1], b[1])], [Math.min(ua, ub) - hb, Math.max(a[1], b[1])]];
        else P = [[ua, a[1] - ha], [ub, b[1] - ha], [ub, b[1] + ha], [ua, a[1] + ha]];
        out.pecas.push({ poli: P, cls: "aco", status: m.status }); alarga(Math.min(a[1], b[1]) - ha, Math.max(a[1], b[1]) + ha);
      } else if (na * nb < 0 || Math.abs(na) <= hb || Math.abs(nb) <= hb) {
        /* a barra atravessa o plano (o degrau, o arco da gaiola, a terça): o corte dela é a seção do perfil */
        var t = Math.abs(na - nb) < 1e-9 ? 0 : na / (na - nb); t = Math.max(0, Math.min(1, t));
        var cu = ua + (ub - ua) * t, cy = a[1] + dy * t, hh = Math.max(hb, 0.006);
        out.pecas.push({ u0: cu - hh, u1: cu + hh, y0: cy - hh, y1: cy + hh, cls: "aco", status: m.status }); alarga(cy - hh, cy + hh);
      }
    });
    arr((c.depois || d).ambientes).forEach(function (a) {
      interv(ct, a.pts).forEach(function (iv) { out.ambientes.push({ u0: iv[0], u1: iv[1], nome: a.nome, base: a.base, pe: a.pe, area: a.area, id: a.id }); });
    });
    /* R01 — O LOTE NO CORTE (manual p.11: alinhamento do lote, meio-fio, passeio público, eixo da rua). O lote é o intervalo da linha dentro da divisa;
       a frente é o lado da linha que dá para a rua (normal de fora da divisa da frente × direção da linha). Passeio e meia-rua são CONVENÇÃO do
       desenho (opcoes.passeio = 2,00 m e opcoes.ruaMeia = 3,50 m): o modelo não tem a rua, e o desenho avisa "esquemático" ao lado. */
    var DV = (c.idx && c.idx.terreno && c.idx.terreno.contorno) || (d.terreno && d.terreno.divisa && d.terreno.divisa.pts) || null;
    /* BORDAS DO BEIRAL (calha, rufo, testeira): o ponto onde o segmento (a, b em x, y, z) fura o plano do corte — só o que o plano atravessa tem lugar no corte */
    out.cob = { calhas: [], rufos: [] };
    arr(d.cobertura && d.cobertura.bordas).forEach(function (b) {
      if (!VIVO[b.status]) return;
      arr(b.segs).forEach(function (sg) {
        var pa = ct.eixo === "x" ? sg.a[2] : sg.a[0], pb = ct.eixo === "x" ? sg.b[2] : sg.b[0];
        if (Math.abs(pa - pb) < 1e-6) return;
        var tq = (ct.coord - pa) / (pb - pa); if (tq < -1e-6 || tq > 1 + 1e-6) return;
        var uq = ct.eixo === "x" ? sg.a[0] + tq * (sg.b[0] - sg.a[0]) : sg.a[2] + tq * (sg.b[2] - sg.a[2]), yq = sg.a[1] + tq * (sg.b[1] - sg.a[1]);
        if (uq < ct.u0 - 1.2 || uq > ct.u1 + 1.2) return;
        var it = { u: uq, y: yq, id: b.id, tipo: b.tipoBorda, largura: b.largura, altura: b.altura };
        if (b.tipoBorda === "calha") out.cob.calhas.push(it); else if (b.tipoBorda === "rufo" || b.tipoBorda === "testeira") out.cob.rufos.push(it);
        if (ct.exec) alarga(yq - 0.1, yq + 0.1);   /* só a folha executiva alarga o desenho pela calha/rufo: o corte comum fica como era */
      });
    });
    /* CALÇADA DE PROTEÇÃO: a subregião do terreno que o modelo chama de calçada ou passeio (nome ou material); a linha do corte a atravessa em intervalos */
    out.calcada = [];
    arr(d.terreno && d.terreno.subregioes).forEach(function (sr) {
      if (!/cal[cç]ada|passeio/i.test(txt(sr.nome) + " " + txt(sr.material))) return;
      interv(ct, sr.pts).forEach(function (iv) { out.calcada.push({ u0: iv[0], u1: iv[1], id: sr.id, nome: sr.nome, material: sr.material }); });
    });
    out.lote = null; out.frente = 0; out.rua = null;
    if (DV && DV.length >= 3 && !ct.semRua) {
      var ivL = interv(ct, DV), gg = G();
      if (ivL.length) {
        out.lote = [Math.min.apply(null, ivL.map(function (v) { return v[0]; })), Math.max.apply(null, ivL.map(function (v) { return v[1]; }))];
        var fi = c.idx ? c.idx.ladoFrente : null;
        if (fi != null && fi >= 0 && fi < DV.length) {
          var pa = DV[fi], pb = DV[(fi + 1) % DV.length], ex = pb[0] - pa[0], ez = pb[1] - pa[1], L = hip(ex, ez) || 1, nx = ez / L, nz = -ex / L, cen = gg.centroide(DV);
          if (((pa[0] + pb[0]) / 2 - cen[0]) * nx + ((pa[1] + pb[1]) / 2 - cen[1]) * nz < 0) { nx = -nx; nz = -nz; }
          var dot = ct.eixo === "x" ? nx : nz;
          out.frente = dot > 0.5 ? 1 : (dot < -0.5 ? -1 : 0);
          if (out.frente) out.rua = { passeio: num(c.op && c.op.passeio, 2.0), meia: num(c.op && c.op.ruaMeia, 3.5) };
        }
      }
    }
    /* R01 — O QUE É VISTO (manual p.11: cortado = poché; visto = linha fina): as paredes que a linha NÃO atravessa e que ficam do lado para onde o corte olha
       (AA olha para cima da planta, −z; BB olha para a direita, +x), projetadas na linha, do mais longe para o mais perto, com as aberturas em linha fina */
    out.vista = [];
    var tolV = 0.02;
    d.paredes.filter(function (w) { return VIVO[w.status]; }).forEach(function (w) {
      if (interv(ct, w.pts).length) return;
      var bb = G().bbox(w.pts), prof = null, u0, u1;
      if (ct.eixo === "x") { if (bb[3] > ct.coord - tolV) return; prof = ct.coord - bb[3]; u0 = bb[0]; u1 = bb[2]; }
      else { if (bb[0] < ct.coord + tolV) return; prof = bb[0] - ct.coord; u0 = bb[1]; u1 = bb[3]; }
      u0 = Math.max(u0, ct.u0 - 0.9); u1 = Math.min(u1, ct.u1 + 0.9);
      if (u1 - u0 < 0.03) return;
      var item = { u0: u0, u1: u1, yb: w.base, yt: w.topo, prof: prof, muro: w.muro, status: w.status, aberturas: [] };
      d.vaos.filter(function (v) { return VIVO[v.status] && v.parede === w.id; }).forEach(function (v) {
        var Pq = caixaVao(v, w).map(function (q) { return ct.eixo === "x" ? q[0] : q[1]; }), a0 = Math.min.apply(null, Pq), a1 = Math.max.apply(null, Pq);
        if (a1 - a0 > 0.1) item.aberturas.push({ u0: Math.max(a0, u0), u1: Math.min(a1, u1), y0: w.base + v.peitoril, y1: w.base + v.peitoril + v.altura, tipo: v.tipo, cod: v.cod, nome: v.nome });
      });
      out.vista.push(item); out.yMax = Math.max(out.yMax, w.topo);
    });
    out.vista.sort(function (a, b) { return b.prof - a.prof; });
    /* F1 — O TALUDE: o perfil do terreno vem do TOPOSSÓLIDO do modelo (js/bimterreno.js: triangulação dos pontos cotados), amostrado ao longo da linha do corte.
       Fora da triangulação o terreno continua na cota da borda (nada é extrapolado em inclinação) e o aviso diz. Sem topossólido, ou com o terreno todo na mesma cota,
       o corte fica como sempre foi (terreno plano na cota 0,00); sem topossólido a falta vira pendência. */
    out.perfil = null;
    var BTm = BT(), toposM = arr(d.terreno && d.terreno.topos);
    if (!toposM.length) {
      var msgT = "ARQ-07: o modelo não traz topossólido (terreno cotado): o terreno dos cortes sai PLANO na cota 0,00; para mostrar o talude, modele o terreno com os pontos cotados.";
      if (c.avisos && c.avisos.indexOf(msgT) < 0) c.avisos.push(msgT);
    } else if (BTm && BTm.superficie && BTm.cota) {
      var uLp = ct.u0 - 0.9, uRp = ct.u1 + 0.9;
      if (out.rua && out.frente > 0) uRp = (out.lote ? out.lote[1] : ct.u1) + out.rua.passeio + out.rua.meia + 0.4;
      if (out.rua && out.frente < 0) uLp = (out.lote ? out.lote[0] : ct.u0) - out.rua.passeio - out.rua.meia - 0.4;
      var Sp = BTm.superficie(toposM[0].pontos);
      if (Sp && Sp.ok) {
        var passo = Math.max(0.1, (uRp - uLp) / 300), pf = [], fora = false, ys = [];
        for (var uq = uLp; uq <= uRp + 1e-9; uq += passo) {
          var xq = ct.eixo === "x" ? uq : ct.coord, zq = ct.eixo === "x" ? ct.coord : uq, yq = BTm.cota(Sp, xq, zq);
          pf.push([uq, yq]); if (yq != null) ys.push(yq);
        }
        if (ys.length >= 2) {
          var iA = 0, iB = pf.length - 1;
          while (iA < pf.length && pf[iA][1] == null) iA++;
          while (iB >= 0 && pf[iB][1] == null) iB--;
          pf.forEach(function (q, i) { if (q[1] == null) { fora = true; q[1] = i < iA ? pf[iA][1] : (i > iB ? pf[iB][1] : null); } });
          pf = pf.filter(function (q) { return q[1] != null; });
          var yMn = Math.min.apply(null, ys), yMx = Math.max.apply(null, ys);
          if (yMx - yMn > 0.02) {
            out.perfil = pf; out.perfilForaTopo = fora; out.yMin = Math.min(out.yMin, yMn); out.yMax = Math.max(out.yMax, yMx);
            c.usouPerfil = true;
            if (fora) { var msgF = "ARQ-07: o topossólido não cobre toda a linha do corte; fora dele o terreno segue na cota da borda (o modelo não tem dado ali)."; if (c.avisos && c.avisos.indexOf(msgF) < 0) c.avisos.push(msgF); }
          }
        }
      }
    }
    /* CAIXA D'ÁGUA: é peça REAL do modelo (família hid-caixa-dagua), não sobra. Desenhada no lugar com o próprio contorno, ganha chamada "CAIXA D'ÁGUA" + capacidade; se nada do modelo a sustenta
       (laje, parede, viga, pilar, peça de aço ou madeira com o topo na base dela, sob o intervalo dela) o aviso vai ao check-list: ela não deve "flutuar" sem que ninguém saiba. */
    out.pecas.forEach(function (pc) {
      if (!pc.caixaDagua) return;
      var sob = out.paredes.some(function (w) { return Math.abs(w.yt - pc.y0) <= 0.08 && w.u1 > pc.u0 && w.u0 < pc.u1; }) || out.lajes.some(function (l) { return Math.abs(l.y1 - pc.y0) <= 0.08 && l.u1 > pc.u0 && l.u0 < pc.u1; }) ||
        out.pecas.some(function (q) { return q !== pc && !q.poli && isFinite(q.y1) && Math.abs(q.y1 - pc.y0) <= 0.08 && q.u1 > pc.u0 && q.u0 < pc.u1; }) || pc.y0 <= 0.05;
      pc.semApoio = !sob;
      if (!sob && c.avisos && c.tituloEmbaixo) { var msgC = "Corte " + ct.letra + ct.letra + ": a caixa d'água (id " + txt(pc.id) + ", base a " + Math.round(pc.y0 * 100) + " cm) não tem apoio no modelo (laje, parede, viga ou base sob ela): modele o apoio; no desenho ela fica onde o modelo a pôs."; if (c.avisos.indexOf(msgC) < 0) c.avisos.push(msgC); }
    });
    out.prof = Math.max(1.0, -out.yMin + 0.6); out.yMin = -out.prof;   /* a faixa de solo entra na altura do desenho */
    return out;
  }

  /* a abertura `a` da parede vista de índice i está ESCONDIDA por uma parede mais perto (a lista vem do mais longe para o mais perto) cujo retângulo cobre o centro dela — mesmo que
     ali haja o vão da parede da frente (o vão é desenhado cheio e cobre o que está atrás): a folha executiva não desenha nem etiqueta o que não se enxerga (a janela do térreo atrás
     da porta da divisória aparecia como "J01" dentro da porta, com a maçaneta dela) */
  function escondida(vista, i, a) {
    var uc = (a.u0 + a.u1) / 2, yc = (a.y0 + a.y1) / 2;
    for (var j = i + 1; j < vista.length; j++) {
      var w = vista[j];
      if (w.muro || uc < w.u0 || uc > w.u1 || yc < w.yb || yc > w.yt) continue;
      return true;
    }
    return false;
  }
  /* ------------------------------------------------------------ A VISTA REAL DO MODELO NO CORTE E NA FACHADA (js/arqvista.js, 29/12/2026)
     Com o modelo aberto, o corte e a fachada são o desenho do próprio modelo (caixilho, escada, móvel, fundação, terreno); este arquivo continua dono das cotas, dos níveis e dos nomes.
     Coordenadas: a vista devolve x = distância do ponto a da linha e y = −cota. A linha do corte começa FOLGA metros antes de u0. */
  var FOLGA_V = 1.5;
  function AV() { return dep("ArqVista", "./arqvista.js"); }
  function vistaDoCorte(c, ct, den) {
    if (!c || !c.vista || !AV()) return null;
    var a = ct.u0 - FOLGA_V, b = ct.u1 + FOLGA_V, v = null;
    try { v = c.vista.corte(ct.eixo === "x" ? { ax: a, az: ct.coord, bx: b, bz: ct.coord, den: den } : { ax: ct.coord, az: a, bx: ct.coord, bz: b, den: den }); } catch (e) { v = null; }
    return v ? AV().recortar(v, [FOLGA_V - 0.9, -1e4, ct.u1 - ct.u0 + FOLGA_V + 0.9, 1e4]) : null;
  }
  /* a altura que o desenho ocupa: a sapata e a viga baldrame de verdade ficam abaixo do piso, e a cota de baixo tem de descer junto */
  function alturaReal(v) {
    var y0 = Infinity, y1 = -Infinity;
    if (v) v.caminhos.forEach(function (q) { if (q.cam === "ARQ-MOVEL") return; q.partes.forEach(function (p) { p.p.forEach(function (z) { y0 = Math.min(y0, z[1]); y1 = Math.max(y1, z[1]); }); }); });
    return y1 > y0 ? { yMin: -y1, yMax: -y0 } : null;
  }
  function linhaFachada(c, vv, mf) {
    var r = [vv.v[1], -vv.v[0]], v = vv.v, dep = -Infinity, rec = Infinity;
    arr(c.dados.paredes).concat(arr(c.dados.pilares), arr(c.dados.lajes), arr(c.dados.telhados)).forEach(function (w) { arr(w.pBeiral || w.pts).forEach(function (q) { var p = q[0] * v[0] + q[1] * v[1]; dep = Math.max(dep, p); rec = Math.min(rec, p); }); });
    if (!isFinite(dep)) return null;
    var u0 = mf.uMin - FOLGA_V, u1 = mf.uMax + FOLGA_V, k = dep + 4;
    return { ax: u0 * r[0] + k * v[0], az: u0 * r[1] + k * v[1], bx: u1 * r[0] + k * v[0], bz: u1 * r[1] + k * v[1], prof: dep - rec + 12, elevacao: true };
  }
  function vistaDaFachada(c, vv, mf, den) {
    if (!c || !c.vista || !AV()) return null;
    var q = linhaFachada(c, vv, mf), v = null; if (!q) return null; q.den = den;
    try { v = c.vista.corte(q); } catch (e) { v = null; }
    /* abaixo do piso só interessa quando há talude: no terreno plano a linha de terra fecha o desenho */
    return v ? AV().recortar(v, [FOLGA_V - 0.9, -1e4, mf.uMax - mf.uMin + FOLGA_V + 0.9, mf.perfil ? -mf.yMin : 0.0005]) : null;
  }
  /* os pavimentos do modelo como linhas de nível do corte e da fachada: nome e cota (o que a prancha antiga chamava só de "topo da parede") */
  function niveisDosPavimentos(c, topo) {
    if (!c.vista) return [];
    var d = DS();
    return arr(c.dados.pavimentos).filter(function (p) { return Math.abs(num(p.cota, 0)) > 0.02 && num(p.cota, 0) < topo - 0.02; }).map(function (p) { return { y: p.cota, t: d.nivelTxt(p.cota) + " " + txt(p.nome).toLowerCase() }; });
  }
  function nomeTerreo(c) { var p = c.vista ? arr(c.dados.pavimentos).filter(function (q) { return Math.abs(num(q.cota, 0)) <= 0.02; })[0] : null; return p ? " " + txt(p.nome).toLowerCase() : ""; }

  /* ------------------------------------------------------------ desenho de UM corte numa janela (x, y) do papel */
  function desenharCorte(c, ct, mc, X, Yb, k, ex) {
    var D = c.D, d = DS(), g = G(), C = d.conv();
    function U(u) { return X + (u - ct.u0) * k; }
    function Y(y) { return Yb - (y - mc.yMin) * k; }
    function R(u0, y0, u1, y1) { return [[U(u0), Y(y1)], [U(u1), Y(y1)], [U(u1), Y(y0)], [U(u0), Y(y0)]]; }
    /* R01 — o corte do MANUAL: tudo o que é cortado em cinza escuro 138 com contorno preto (a convenção vermelho/cinza de reforma fica para a planta de
       demolir/construir; quem quiser no corte passa opcoes.estiloCorte = "reforma") */
    var reforma = c.op && c.op.estiloCorte === "reforma";
    var cam = reforma ? { novo: "ARQ-PAREDE-NOVO", existente: "ARQ-PAREDE-EXISTENTE" } : { novo: "ARQ-PAREDE", existente: "ARQ-PAREDE" };
    var fill = reforma ? { novo: C.novo.fill, existente: C.existente.fill } : { novo: d.K.pocheEscuro, existente: d.K.pocheEscuro };
    var rv = ex ? null : vistaDoCorte(c, ct, Math.round(1000 / k)), prof = mc.prof || 1.0;
    if (rv && rv.caminhos.length) AV().desenhar(D, rv, function (x, y) { return [U(x + ct.u0 - FOLGA_V), Y(-y)]; }, k, { fundo: true });
    else rv = null;
    (rv ? function (fn) { d.calado(D, fn); } : function (fn) { fn(); })(function () {
    /* TERRENO: a linha do terreno e uma FAIXA DE SOLO com hachura diagonal abaixo dela (até 1,0 m abaixo da fundação mais funda, no mínimo 1,0 m),
       do fim do corte até o eixo da rua quando a linha dá para a frente */
    var mgS = ex && ex.margem != null ? ex.margem : 0.9, uL = ct.u0 - mgS, uR = ct.u1 + mgS;   /* ex.margem: a faixa de solo além do corte (a folha executiva usa pouco: as chamadas ficam coladas) */
    if (mc.rua && mc.frente > 0) uR = (mc.lote ? mc.lote[1] : ct.u1) + mc.rua.passeio + mc.rua.meia + 0.4;
    if (mc.rua && mc.frente < 0) uL = (mc.lote ? mc.lote[0] : ct.u0) - mc.rua.passeio - mc.rua.meia - 0.4;
    var solo = [[U(uL), Y(0)], [U(uR), Y(0)], [U(uR), Y(-prof)], [U(uL), Y(-prof)]];
    if (!(ex && ex.semSolo)) {   /* o detalhe ampliado (recorte do corte) não tem terreno nem baldrame: só o que está na janela */
    if (mc.perfil && mc.perfil.length >= 2) {   /* F1: o talude do topossólido: o topo do solo é o PERFIL (mesmas pontas uL e uR) */
      solo = mc.perfil.map(function (q) { return [U(q[0]), Y(q[1])]; }).concat([[U(mc.perfil[mc.perfil.length - 1][0]), Y(-prof)], [U(mc.perfil[0][0]), Y(-prof)]]);
    }
    d.fundoPol(D, solo, "#fff");
    g.hachuraLinhas(solo, 1.6, 45).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA"); });
    D._cam = "ARQ-TERRENO"; D.traco(solo, true); D._cam = null;
    if (!(mc.perfil && mc.perfil.length >= 2)) D.linha(U(uL), Y(0), U(uR), Y(0), "ARQ-TERRENO");
    }
    /* O QUE É VISTO (linha fina, do mais longe para o mais perto), antes do que é cortado */
    arr(mc.vista).forEach(function (v, iv) {
      var Pv = R(v.u0, v.yb, v.u1, v.yt);
      d.fundoPol(D, Pv, ex && ex.vistaFill ? ex.vistaFill : "#fff"); D._cam = "ARQ-FINA"; D.traco(Pv, true); D._cam = null; D.add('<polygon points="' + d.pts(Pv) + '" fill="none"' + d.atr(D, "ARQ-FINA", 1) + "/>");
      v.aberturas.forEach(function (a) {
        if (ex && ex.vistaSolida && escondida(mc.vista, iv, a)) return;
        if (ex && ex.log) ex.log.push({ onde: "vista", tipo: a.tipo, cod: a.cod, nome: a.nome, u0: a.u0, u1: a.u1, y0: a.y0, y1: a.y1 });
        var Pa = R(a.u0, a.y0, a.u1, a.y1);
        d.fundoPol(D, Pa, ex && ex.vistaFill ? (a.tipo === "janela" ? "#dbe9f4" : "#e3d3b8") : "#fff"); var camA = ex && ex.vistaSolida ? "ARQ-FINA" : "ARQ-OCULTA"; D._cam = camA; D.traco(Pa, true); D._cam = null; D.add('<polygon points="' + d.pts(Pa) + '" fill="none"' + d.atr(D, camA, 1) + "/>");   /* a abertura vista em linha fina tracejada (manual: "aberturas com linhas tracejadas"); na folha executiva (ex.vistaSolida) a porta/janela da parede do FUNDO sai em elevação: contorno cheio fino e a folha (o tracejado fica só para o que está oculto) */
        if (ex && ex.vistaSolida) {
          var ins = Math.max(0.5, Math.min(1.4, (Pa[1][0] - Pa[0][0]) / 7)), Pf = [[Pa[0][0] + ins, Pa[0][1] + ins], [Pa[1][0] - ins, Pa[1][1] + ins], [Pa[2][0] - ins, Pa[2][1] - ins], [Pa[3][0] + ins, Pa[3][1] - ins]];
          if (Pf[1][0] - Pf[0][0] > 0.5 && Pf[3][1] - Pf[0][1] > 0.5) { D._cam = "ARQ-FINA"; D.traco(Pf, true); D._cam = null; D.add('<polygon points="' + d.pts(Pf) + '" fill="none"' + d.atr(D, "ARQ-FINA", 1) + "/>"); }
          if (a.tipo === "porta") { var yp = (Pa[0][1] + Pa[3][1]) / 2; D.linha(Pf[1][0] - 2.4, yp - 1.6, Pf[1][0] - 2.4, yp + 1.6, "ARQ-FINA"); }   /* a maçaneta */
        }
        if (a.tipo === "janela") {
          if (ex && ex.vistaSolida && /correr/i.test(txt(a.nome))) { var xm = (Pa[0][0] + Pa[1][0]) / 2; D.linha(xm, Pa[0][1], xm, Pa[3][1], "ARQ-FINA"); }   /* a janela de correr de 2 folhas: a divisão das folhas */
          else { var ym = (Y(a.y0) + Y(a.y1)) / 2; D.linha(Pa[0][0], ym, Pa[1][0], ym, "ARQ-FINA"); }
        }
      });
    });
    /* MÓVEIS além do plano de corte (linha fina, sem tracejado), do mais longe para o mais perto */
    arr(mc.moveis).forEach(function (m) { if (m.cortado) return; var Pm = R(m.u0, m.y0, m.u1, m.y1); d.fundoPol(D, Pm, "#fff"); D.poli(Pm, "ARQ-FINA", true); });
    /* lajes, depois paredes (poché) */
    function poche(P, st, cor) {
      d.fundoPol(D, P, cor || fill[st] || "#bdbdbd");
      D._cam = cam[st]; D.traco(P, true); D._cam = null;
      D.add('<polygon points="' + d.pts(P) + '" fill="none"' + d.atr(D, cam[st] || "ARQ-PAREDE", 1) + "/>");
      if (reforma && st === "novo") g.hachuraLinhas(P, 1.6, 45).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA-NOVO"); });
    }
    /* FOLHA EXECUTIVA (js/arqexecutiva.js): `ex` = { conc, parede } — laje, viga e pilar de concreto cortados em cheio na cor da convenção (vermelho do padrão) e a alvenaria em cinza claro */
    mc.lajes.forEach(function (l) { poche(R(l.u0, l.y0, l.u1, l.y1), l.status, ex && ex.conc); });
    mc.paredes.forEach(function (p) {
      poche(R(p.u0, p.yb, p.u1, p.yt), p.status, ex && ex.parede);
      p.aberturas.forEach(function (a) {
        if (ex && ex.log) ex.log.push({ onde: "corte", tipo: a.tipo, cod: a.cod, nome: a.nome, u0: a.u0, u1: a.u1, y0: a.y0, y1: a.y1 });
        var P = R(a.u0, a.y0, a.u1, a.y1);
        d.fundoPol(D, P, "#fff");
        D.linha(P[0][0], P[0][1], P[1][0], P[1][1], "ARQ-VAO"); D.linha(P[3][0], P[3][1], P[2][0], P[2][1], "ARQ-VAO");
        if (a.tipo === "janela") { var ym = (Y(a.y0) + Y(a.y1)) / 2; D.linha(P[0][0], ym, P[1][0], ym, "ARQ-ARCO"); }
      });
    });
    /* R02 — BALDRAME (convenção): o modelo não traz fundação nem viga; sob cada parede cortada desenha-se a viga baldrame em linha tracejada, com a nota
       "conforme projeto estrutural" (terreno plano). Só quando o modelo não tem peça de concreto abaixo do piso. */
    if (!(ex && ex.semSolo) && !(c.op && c.op.baldrame === false) && !arr(mc.pecas).some(function (p) { return p.y1 <= 0.05; })) {
      var hb = 0.40, nbal = 0;
      mc.paredes.forEach(function (p) {
        if (p.muro) return; var Pb = R(p.u0 - 0.04, -hb, p.u1 + 0.04, 0);
        d.fundoPol(D, Pb, "#fff"); D._cam = "ARQ-OCULTA"; D.traco(Pb, true); D._cam = null; D.add('<polygon points="' + d.pts(Pb) + '" fill="none"' + d.atr(D, "ARQ-OCULTA", 1) + "/>");
        D.linha(Pb[0][0], Pb[0][1], Pb[2][0], Pb[2][1], "ARQ-OCULTA"); D.linha(Pb[1][0], Pb[1][1], Pb[3][0], Pb[3][1], "ARQ-OCULTA"); nbal++;
      });
      if (nbal && !c.semNotas) {   /* semNotas: a folha da prefeitura (js/legalmun.js) não leva nota de obra */
        var tb2 = "VIGA BALDRAME (CONVENÇÃO), SOB AS PAREDES: CONFORME PROJETO ESTRUTURAL — TERRENO PLANO", wb2 = d.largTexto(tb2, 1.9), xb2 = U(ct.u0), yb2 = Y(-hb) + 3.2;
        d.mascara(D, [xb2 - 0.4, yb2 - 1.9, xb2 + wb2 + 0.4, yb2 + 0.6]); D.texto(xb2, yb2, tb2, 1.9, { al: "E" });
      }
    }
    /* MÓVEIS cortados pelo plano: linha cheia (a mesma do vão) e fundo claro */
    arr(mc.moveis).forEach(function (m) { if (!m.cortado) return; var Pm = R(m.u0, m.y0, m.u1, m.y1); d.fundoPol(D, Pm, "#eeeeee"); D.poli(Pm, "ARQ-VAO", true); });
    /* fundação, concreto, madeira, aço, caixa d'água: cada material com o seu preenchimento (concreto novo com a hachura da convenção) */
    var FILL = { madeira: "#e4cfae", aco: "#9fb0c0", agua: "#cfe3f3" };
    arr(mc.pecas).forEach(function (p) {
      var P = p.poli ? p.poli.map(function (q) { return [U(q[0]), Y(q[1])]; }) : R(p.u0, p.y0, p.u1, p.y1);
      if (p.cls === "conc") { poche(P, p.status === "existente" ? "existente" : "novo", ex && ex.conc); return; }
      if (p.cls === "alv") { poche(P, p.status === "existente" ? "existente" : "novo", ex && ex.parede); return; }
      d.fundoPol(D, P, FILL[p.cls] || "#bdbdbd");
      D._cam = "ARQ-VAO"; D.traco(P, true); D._cam = null;
      D.add('<polygon points="' + d.pts(P) + '" fill="none"' + d.atr(D, "ARQ-VAO", 1) + "/>");
      /* a caixa d'água ganha o nome e a capacidade, com chamada de ponto (peça real do modelo) */
      if (p.caixaDagua && ex && ex.chamadaAgua) {
        var cxA = (P[0][0] + P[1][0]) / 2, cyA = Math.min(P[0][1], P[2][1]), tA = "CAIXA D'ÁGUA" + (p.capacidadeL ? " " + Math.round(p.capacidadeL) + " L" : "");
        D.add('<circle cx="' + d.n(P[1][0] - 0.6) + '" cy="' + d.n((P[0][1] + P[2][1]) / 2) + '" r="0.6" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
        D.linha(P[1][0] - 0.6, (P[0][1] + P[2][1]) / 2, P[1][0] + 8, (P[0][1] + P[2][1]) / 2, "ARQ-LIDER"); D.texto(P[1][0] + 9, (P[0][1] + P[2][1]) / 2 + 0.7, tA, 1.9, { al: "E" }); void cxA; void cyA;
      }
    });
    /* telhado: a face de cima grossa e a de baixo fina */
    mc.telhado.forEach(function (t) {
      var P = [[U(t.u0), Y(t.ya)], [U(t.u1), Y(t.yb)], [U(t.u1), Y(t.yb - t.esp)], [U(t.u0), Y(t.ya - t.esp)]];
      d.fundoPol(D, P, "#d8c2a6");
      D.linha(P[0][0], P[0][1], P[1][0], P[1][1], "ARQ-TELHADO"); D.linha(P[3][0], P[3][1], P[2][0], P[2][1], "ARQ-FINA");
      D.linha(P[0][0], P[0][1], P[3][0], P[3][1], "ARQ-FINA"); D.linha(P[1][0], P[1][1], P[2][0], P[2][1], "ARQ-FINA");
    });
    /* forro */
    mc.forros.forEach(function (f) { D.linha(U(f.u0), Y(f.y), U(f.u1), Y(f.y), "ARQ-FORRO-DET"); D.linha(U(f.u0), Y(f.y) - 0.5, U(f.u1), Y(f.y) - 0.5, "ARQ-FORRO-DET"); });
    });
    /* R01 — a rua e o lote (manual p.11): ALINHAMENTO DO LOTE, MEIO-FIO, PASSEIO PÚBLICO e EIXO DA RUA em linhas traço-ponto verticais com o nome ao lado, e o meio-fio em corte */
    if (mc.rua && mc.lote) {
      var sg = mc.frente, uAl = sg > 0 ? mc.lote[1] : mc.lote[0], uMf = uAl + sg * mc.rua.passeio, uEx = uMf + sg * mc.rua.meia, alto = Math.min(mc.yMax + 0.3, 4.2);
      [[uAl, "ALINHAMENTO LOTE"], [uMf, "MEIO-FIO"], [uAl + sg * mc.rua.passeio / 2, "PASSEIO PÚBLICO"], [uEx, "EIXO RUA"]].forEach(function (q) {
        D.linha(U(q[0]), Y(0), U(q[0]), Y(alto), "ARQ-EIXO");
        D.texto(U(q[0]) + (sg > 0 ? 4.8 : -4.8), Y(0) - 2, q[1], 2.2, { al: "E", rot: -90, meio: true });
      });
      var mf = R(Math.min(uMf, uMf + sg * 0.15), -0.15, Math.max(uMf, uMf + sg * 0.15), 0);
      d.fundoPol(D, mf, fill.novo); D._cam = "ARQ-PAREDE"; D.traco(mf, true); D._cam = null; D.add('<polygon points="' + d.pts(mf) + '" fill="none"' + d.atr(D, "ARQ-PAREDE", 1) + "/>");
      if (!c.semNotas) D.texto(U(uEx) + 2.2, Y(-prof) - 1.4, "RUA E PASSEIO ESQUEMÁTICOS (passeio " + d.br(mc.rua.passeio, 2) + " m · meia rua " + d.br(mc.rua.meia, 2) + " m): conferir no local", 1.8, { al: sg > 0 ? "D" : "E" });
    }
    return { U: U, Y: Y };
  }
  function cotasCorte(c, ct, mc, F, k) {
    var D = c.D, d = DS(), ys = [0], X0 = F.U(ct.u0) - 16;
    mc.forros.forEach(function (f) { ys.push(f.y); });
    mc.paredes.forEach(function (p) { if (!p.muro) ys.push(p.yt); });
    mc.telhado.forEach(function (t) { ys.push(Math.max(t.ya, t.yb)); });
    var vs = ys.sort(function (a, b) { return a - b; }).filter(function (y, i, A) { return i === 0 || y - A[i - 1] > 0.02; });
    /* R01: o nível que ficaria a menos de 5,5 mm do anterior (número não cabe entre as marcas) sai da cadeia; a altura total continua */
    (function () { var keep = [vs[0]]; for (var i = 1; i < vs.length; i++) { if ((vs[i] - keep[keep.length - 1]) * k >= 5.5 || i === vs.length - 1) keep.push(vs[i]); } vs = keep; })();
    if (vs.length >= 2) {
      var P = vs.map(function (y) { return [X0, F.Y(y)]; }), vals = []; for (var i = 0; i + 1 < vs.length; i++) vals.push(d.cotaTxt(vs[i + 1] - vs[i]));
      D.cadeia(P, 0, vals, { offs: [4.5], desde: P.map(function () { return false; }), semExt: true });
      /* a altura total */
      D.cota(X0 - d.S.entreCadeias(D.escCota), F.Y(vs[0]), X0 - d.S.entreCadeias(D.escCota), F.Y(vs[vs.length - 1]), 0, d.cotaTxt(vs[vs.length - 1] - vs[0]), { desde: [false, false], semExt: true });
    }
    /* cadeia horizontal em baixo: as faces das paredes e das aberturas ao longo da linha do corte */
    var us = [ct.u0]; mc.paredes.forEach(function (p) { us.push(p.u0, p.u1); }); us.push(ct.u1);
    us = us.sort(function (a, b) { return a - b; }).filter(function (u, i, A) { return i === 0 || u - A[i - 1] > 0.02; });
    if (us.length >= 2) {
      var yL = F.Y(mc.yMin) + 11, Q = us.map(function (u) { return [F.U(u), yL]; }), vv = []; for (var j = 0; j + 1 < us.length; j++) vv.push(d.cotaTxt(us[j + 1] - us[j]));
      D.cadeia(Q, 0, vv, { offs: [-4.5], desde: Q.map(function () { return false; }), semExt: true });
    }
  }
  /* os símbolos de nível numa coluna à direita; o que fica a menos de 5,6 mm de outro vai para a coluna ao lado (nada se perde nem se sobrepõe) */
  function colocarNiveis(D, xr, lista, F) {
    var cols = [[]], d = DS();
    lista.sort(function (a, b) { return b.y - a.y; });
    lista.forEach(function (n) {
      var yy = F.Y(n.y), k = 0;
      while (k < 4) { cols[k] = cols[k] || []; if (!cols[k].some(function (v) { return Math.abs(v - yy) < 5.6; })) break; k++; }
      cols[k] = cols[k] || []; cols[k].push(yy); D.nivel(xr + k * 52, yy, n.t, 1);
    });
    void d;
  }
  /* ⚠ os rótulos de nível ficam EMPILHADOS numa coluna só, do mais alto ao mais baixo, com 5,6 mm no mínimo entre eles; o que ficaria em cima do vizinho desce, ligado ao nível verdadeiro por um traço
     curto (a linha tracejada do nível já passa na cota certa). Antes o nível a menos de 5,6 mm ia para uma SEGUNDA coluna 52 mm adiante, o texto (mais comprido que isso) encavalava no do vizinho:
     "+2,93 ponto mais alto do telhado" por cima de "+2,80 topo da parede" (caderno da 1.2.592). */
  function colocarNiveisEmpilha(D, xr, lista, F) {
    var GAP = 5.6, prev = null;
    lista.sort(function (a, b) { return b.y - a.y; });
    lista.forEach(function (n) {
      var yy = F.Y(n.y), p = prev == null ? yy : Math.max(yy, prev + GAP);
      if (p - yy > 0.3) D.linha(xr - 5, yy, xr - 1, p, "ARQ-FINA");
      D.nivel(xr, p, n.t, 1); prev = p;
    });
  }
  /* telhado de UMA água não tem cumeeira: o ponto mais alto é a borda alta da água (o revisor, 25/10/2026: "cumeeira" num telhado inclinado para um lado só) */
  function cumeeiraReal(c) { return arr((c.dados || {}).telhados).some(function (t) { return num(t.cumeeira, 0) > 0.05; }); }
  function niveisCorte(c, ct, mc, F) {
    var D = c.D, d = DS(), uMax = mc.rua && mc.frente > 0 && mc.lote ? mc.lote[1] + mc.rua.passeio + mc.rua.meia + 0.4 : ct.u1 + 0.9, xr = F.U(uMax) + 16, lista = [{ y: 0, t: "±0,00" + nomeTerreo(c) }];
    var topo = Math.max.apply(null, [0].concat(mc.paredes.filter(function (p) { return !p.muro; }).map(function (p) { return p.yt; })));
    var cum = Math.max.apply(null, [-9].concat(mc.telhado.map(function (t) { return Math.max(t.ya, t.yb); })));
    var fv = {}; mc.forros.forEach(function (f) { if (!fv[f.y]) { fv[f.y] = 1; lista.push({ y: f.y, t: d.nivelTxt(f.y) + " forro" }); } });
    niveisDosPavimentos(c, topo).forEach(function (q) { lista.push(q); });
    if (topo > 0.1) lista.push({ y: topo, t: d.nivelTxt(topo) + " topo da parede" });
    if (cum > -9) lista.push({ y: cum, t: d.nivelTxt(cum) + (cumeeiraReal(c) ? " cumeeira" : " ponto mais alto do telhado") });
    /* R01 — linhas de nível tracejadas de lado a lado (manual p.11: COBERTURA / 2º PAV. / TÉRREO / MEIO-FIO) com o nome do nível à esquerda */
    var uMin = mc.rua && mc.frente < 0 && mc.lote ? mc.lote[0] - mc.rua.passeio - mc.rua.meia - 0.4 : ct.u0 - 0.9, xl = F.U(uMin);
    var xA = mc.rua && mc.lote ? F.U(mc.frente > 0 ? mc.lote[1] : mc.lote[0]) : null, xFim = xA != null && mc.frente > 0 ? xA - 1 : F.U(uMax), xIni = xA != null && mc.frente < 0 ? xA + 1 : xl;
    lista.forEach(function (n) { if (n.y > 0.05) d.linhaVazada(D, xIni, F.Y(n.y), xFim, F.Y(n.y), "ARQ-EIXO"); });
    (c.tituloEmbaixo || c.vista ? colocarNiveisEmpilha : colocarNiveis)(D, xr, lista, F);
    var Vn = c.tituloEmbaixo ? null : visualCorte();   /* o modelo com o nível dos dois lados: à esquerda, depois das cotas de altura */
    if (Vn && Vn.nivel.ver && Vn.nivel.lados === 2) { var xe = F.U(ct.u0) - 16 - d.S.entreCadeias(D.escCota) - 7, ant = null; lista.forEach(function (n) { var y = F.Y(n.y); if (ant != null && y - ant < 5.6) return; ant = y; D.nivel(xe, y, n.t, -1); }); }
  }
  /* R01 — cotas verticais DENTRO do corte (manual p.11: pé-direito de cada ambiente; peitoril, altura e verga de cada abertura cortada) */
  function cotasInternasCorte(c, ct, mc, F, k) {
    var D = c.D, d = DS(), sem = 0;
    var ES = global.ArqEstilo || dep("ArqEstilo", "./arqestilo.js");
    /* o número da cota vertical (à esquerda da linha, lido de baixo para cima) cabe livre em x, em algum ponto ao longo da linha? — o mesmo teste da cadeia (D.cadeia) */
    function livreV(uu, a, s) {
      if (!ES || !ES.caixaTexto || !D.livreQ) return true;
      var X = F.U(uu), y0 = F.Y(a.base), y1 = F.Y(a.base + a.pe), h = ES.alturaCota(D.escCota), xt = X - ES.COTA.texto_ao_lado_vertical_mm, ym = (y0 + y1) / 2, w = ES.largTexto(s, h), lim = Math.abs(y0 - y1) / 2 - w / 2;
      for (var dd = 0; dd <= Math.max(0, lim); dd += 0.5) { if (D.livreQ(ES.caixaTexto(xt, ym + dd, s, h, { al: "C", rot: -90 }), 0.2) || D.livreQ(ES.caixaTexto(xt, ym - dd, s, h, { al: "C", rot: -90 }), 0.2)) return true; }
      return false;
    }
    mc.ambientes.forEach(function (a) {
      var uu = a.u1 - 0.18;
      if ((a.u1 - a.u0) * k < 14 || !(a.pe > 0.5)) return;
      /* o número caía em cima da linha oculta de uma abertura vista no fundo (casa de referência, 04/12/2026): a cota anda para dentro do ambiente até achar lugar;
         sem lugar, fica onde sempre ficou (a conferência da folha acusa) */
      var sPe = d.cotaTxt(a.pe);
      if (!livreV(uu, a, sPe)) [a.u0 + 0.3, a.u1 - 0.4, a.u0 + 0.5, a.u1 - 0.6, a.u0 + 0.7, a.u1 - 0.8].some(function (u2) { if (u2 > a.u0 + 0.15 && u2 < a.u1 - 0.15 && livreV(u2, a, sPe)) { uu = u2; return true; } return false; });
      D.cota(F.U(uu), F.Y(a.base), F.U(uu), F.Y(a.base + a.pe), 0, sPe, { desde: [false, false], semExt: true });
    });
    mc.paredes.forEach(function (p) {
      if (p.muro) return;
      p.aberturas.forEach(function (a) {
        var uu = a.u0 + 0.06, ys = [p.yb, a.y0, a.y1, p.yt].filter(function (y, i, A) { return i === 0 || y - A[i - 1] > 0.05; });
        var curto = false; for (var q = 0; q + 1 < ys.length; q++) if ((ys[q + 1] - ys[q]) * k < 6.5) curto = true;   /* número que não cabe no trecho não entra (nada se sobrepõe) */
        if (ys.length < 3 || curto || (a.u1 - a.u0) * k < 6) { sem++; return; }
        var P = ys.map(function (y) { return [F.U(uu), F.Y(y)]; }), vals = []; for (var i = 0; i + 1 < ys.length; i++) vals.push(d.cotaTxt(ys[i + 1] - ys[i]));
        D.cadeia(P, 0, vals, { offs: [0.1], desde: P.map(function () { return false; }), semExt: true });
      });
    });
    return sem;
  }
  function rotulosCorte(c, ct, mc, F, k) {
    var D = c.D, d = DS(), sem = [];
    if (c.semNomes) return sem;
    var Vc = c.tituloEmbaixo ? null : visualCorte();
    mc.ambientes.forEach(function (a) {
      var yb = a.base + 0.15, yt = a.base + Math.max(a.pe, 2.2), P0 = [F.U(a.u0) + 1.2, F.Y(yt)], P1 = [F.U(a.u1) - 1.2, F.Y(yb)];
      if (P1[0] - P0[0] < 6) return;
      var cen = [(P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2];
      var jogos = [[{ t: txt(a.nome).toUpperCase(), h: d.K.hLetra.rotulo }, { t: Vc && Vc.ambiente.noCorte ? "PISO " + d.nivelTxt(a.base) : "PD = " + d.br(a.pe, 2) + " m" }], [{ t: txt(a.nome).toUpperCase(), h: 2.4 }]];
      var ar = [P0[0], P0[1], P1[0], P1[1]], ok = d.rotuloBloco(D, cen, null, ar, { jogos: jogos });
      if (!ok && c.vista) ok = d.soTextos(D, function () { return d.rotuloBloco(D, cen, null, ar, { jogos: jogos, fundo: true, fatores: [1, 0.9, 0.8, 0.7, 0.62] }); });   /* a porta de correr do fundo ocupa a sala inteira: o nome entra por cima do vidro */
      if (!ok) sem.push(a.nome);
      else if (Vc && Vc.ambiente.modelo === "caixa" && D.tb.length) {   /* a plaquinha do nível do piso, moldura fina em volta da segunda linha */
        var tb = D.tb[D.tb.length - 1]; if (/^PISO/.test(D._ultimoTexto || "")) D.add('<rect x="' + d.n(tb[0] - 0.8) + '" y="' + d.n(tb[1] - 0.5) + '" width="' + d.n(tb[2] - tb[0] + 1.6) + '" height="' + d.n(tb[3] - tb[1] + 0.8) + '" fill="none" stroke="' + Vc.ambiente.cor + '" stroke-width="0.13" data-cam="ARQ-SIMBOLO" data-vs="1"/>');
      }
    });
    return sem;
  }

  /* a maior escala em que o conjunto de caixas (mm por m) cabe: tenta de 1:50 para menos */
  function escolherEscala(larguras, alturas, area, escalas, extra) {
    extra = extra || {};
    for (var i = 0; i < escalas.length; i++) {
      var k = 1000 / escalas[i], lado = 0, empilhado = 0, maxH = 0, maxW = 0;
      for (var j = 0; j < larguras.length; j++) { lado += larguras[j] * k + (extra.fx || 0); empilhado += alturas[j] * k + (extra.fy || 0); maxH = Math.max(maxH, alturas[j] * k + (extra.fy || 0)); maxW = Math.max(maxW, larguras[j] * k + (extra.fx || 0)); }
      if (lado <= area.w && maxH <= area.h) return { escala: escalas[i], k: k, modo: "lado" };
      if (empilhado <= area.h && maxW <= area.w) return { escala: escalas[i], k: k, modo: "pilha" };
    }
    var u = escalas[escalas.length - 1]; return { escala: u, k: 1000 / u, modo: "pilha", estourou: true };
  }

  function tituloEmbaixoCorte(c, x, y, nome, esc) {
    if (typeof c.tituloAbaixo === "function") { c.tituloAbaixo(x, y, nome, esc); return; }   /* o projeto legal (js/legalmun.js) escreve o título como na prancha modelo da prefeitura */
    var AIm = dep("ArqInteriores", "./arqinteriores.js");
    if (AIm && AIm._int && AIm._int.tituloAbaixo) AIm._int.tituloAbaixo(c.D, x, y, nome, esc ? "1:" + esc : null);
  }
  function visualCorte() { var E = global.ArqEstilo || dep("ArqEstilo", "./arqestilo.js"); return (E && E.visualCorte) || null; }
  /* o plano do OUTRO corte visto dentro deste: linha em pé com a marca do modelo em cima e o pé embaixo. O corte olha para a esquerda de quem anda na linha dele (o AA para o fundo do lote, o BB para +x) */
  function corteCruzado(c, ct, mc, F, o, V) {
    if (o === ct || o.eixo === ct.eixo || !(o.coord > ct.u0 - 0.5 && o.coord < ct.u1 + 0.5)) return;
    var D = c.D, d = DS(), S = V.secao, x = F.U(o.coord), y0 = F.Y(mc.yMax) - 5, y1 = F.Y(mc.yMin) + 3, olha = ct.eixo === "x" ? 1 : -1;
    d.linhaVazada(D, x, y0, x, y1, "ARQ-CORTE");
    [[y0, -1, "ini"], [y1, 1, "fim"]].forEach(function (q) { D.pecas(d.S._motorVisual().secao(V, { letra: o.letra }, q[2]), function (a, b) { return [x + olha * b, q[0] + q[1] * a]; }, "ARQ-SIMBOLO"); });
    (D.mascaras = D.mascaras || []).push([x - S.r, y0 - S.r * 2, x + S.r, y0]);
  }
  function cortes(c) {
    var D = c.D, d = DS(), A = c.A, cts = c.cortes, mcs = cts.map(function (ct) { return modeloCorte(c, ct); });
    /* com a vista real: a rua e o passeio esquemáticos saem (não estão no modelo) e a altura passa a ser a do desenho, com a fundação */
    if (c.vista) mcs.forEach(function (m, i) { var h = alturaReal(vistaDoCorte(c, cts[i], 75)); if (!h) return; m.rua = null; m.yMin = Math.min(m.yMin, h.yMin); m.yMax = Math.max(m.yMax, h.yMax); });
    var ws = cts.map(function (ct, i) { var m = mcs[i]; return ct.u1 - ct.u0 + 1.8 + (m.rua ? m.rua.passeio + m.rua.meia + 0.6 : 0); }), hs = mcs.map(function (m) { return (m.yMax - m.yMin) + 0.1; });
    /* MODELO DE VISTA PRONTO: a marca do outro corte em pé dentro deste e o nível dos dois lados pedem papel em cima e à esquerda */
    var ESv = c.tituloEmbaixo ? null : visualCorte(), cz = ESv && ESv.secao.noCorte ? 15 : 0, mE = ESv && ESv.nivel.ver && ESv.nivel.lados === 2 ? 36 : 0;
    var TOPO = (c.tituloEmbaixo ? 4 : 14) + cz, ex = { fx: 24 + 36 + 40 + mE, fy: TOPO + 6 + 20 + (c.tituloEmbaixo ? 14 : 0) };
    var el = escolherEscala(ws, hs, { x: A.x, y: A.y, w: A.w - 4, h: A.h - 4 }, (c.escCorte ? [c.escCorte] : (c.bloco ? [50, 75, 100, 125, 150, 200] : [25, 50, 75, 100, 125, 150, 200])), ex), k = el.k, sem = [], x = A.x + 4, y = A.y + 2;
    /* SÉRIE (sem c.bloco), 15/11/2026: cada corte na SUA maior escala (1:25 a 1:200) — o corte BB atravessa o lote e a rua (28 m) e puxava o AA para 1:75; agora cada um usa a maior
       escala em que cabe na largura e, empilhados, na altura da folha (o título de cada corte diz a escala dele). O arranjo (c.bloco) segue com UMA escala para os blocos. */
    var escs = null;
    if (!c.bloco) {
      var LISTA = [25, 50, 75, 100, 125, 150, 200], iMax = ws.map(function (w) { for (var q = 0; q < LISTA.length; q++) if (w * 1000 / LISTA[q] + ex.fx <= A.w - 4) return q; return LISTA.length - 1; });
      for (var L = 0; L < LISTA.length && !escs; L++) {
        var idx = iMax.map(function (m0) { return Math.max(m0, L); }), tot = 0; idx.forEach(function (q, j) { tot += hs[j] * 1000 / LISTA[q] + ex.fy; });
        if (tot <= A.h - 4) escs = idx.map(function (q) { return LISTA[q]; });
      }
      if (!escs) escs = iMax.map(function () { return LISTA[LISTA.length - 1]; });
    }
    mcs.forEach(function (mc, i) {
      var k = escs ? 1000 / escs[i] : el.k, escI = escs ? escs[i] : el.escala, ct = cts[i], wm = ws[i] * k + ex.fx, hm = hs[i] * k + ex.fy;
      /* c.bloco (js/arqdiagrama.js): cada corte é um BLOCO que o motor de diagramação põe onde couber */
      (c.bloco || function (nome, fn) { return fn(); })("corte-" + ct.letra + ct.letra, function () {
        d.escalaCota(D, escI); if (!c.tituloEmbaixo) d.titulo(D, x, y, "CORTE " + ct.letra + ct.letra, "ESC 1:" + escI, i + 1);
        var X = x + 24 + mE + (0.9 + (mc.rua && mc.frente < 0 ? mc.rua.passeio + mc.rua.meia + 0.6 : 0)) * k, Yb = y + TOPO + 6 + (mc.yMax - mc.yMin) * k;   /* Yb = o papel da cota mc.yMin */
        var Fi = desenharCorte(c, ct, mc, X, Yb, k, c.tituloEmbaixo ? { vistaSolida: true, vistaFill: "#fff", chamadaAgua: true } : undefined);   /* abertura ao fundo em LINHA CHEIA com preenchimento (e-book), não tracejada */
        if (c.tituloEmbaixo) tituloEmbaixoCorte(c, x + 24, Yb + 15, "CORTE " + ct.letra + ct.letra, escI);
        cotasCorte(c, ct, mc, Fi, k); cotasInternasCorte(c, ct, mc, Fi, k); niveisCorte(c, ct, mc, Fi);
        if (cz) cts.forEach(function (o) { corteCruzado(c, ct, mc, Fi, o, ESv); });
        sem = sem.concat(rotulosCorte(c, ct, mc, Fi, k));
      }, "CORTE " + ct.letra + ct.letra);
      if (!escs && el.modo === "lado") x += wm; else y += hm;
    });
    if (!escs && el.estourou) c.avisos.push("ARQ-07: os cortes não cabem em 1:" + el.escala + " nesta folha: aumente o formato.");
    if (sem.length) c.avisos.push("ARQ-07: sem lugar livre para o rótulo de " + sem.join(", ") + ".");
    return { escala: escs ? escs.filter(function (e, q) { return escs.indexOf(e) === q; }).map(function (e) { return "1:" + e; }).join(" / ") : "1:" + el.escala, modelos: mcs };
  }

  /* ================================================================ FACHADAS */
  function vetoresVista(idx) {
    var f = [0, 1];   /* de quem olha: frente = sul da planta */
    if (idx && idx.ladoFrente != null && idx.recuos && idx.recuos[idx.ladoFrente]) {
      var r = idx.recuos[idx.ladoFrente], ex = r.para[0] - r.de[0], ez = r.para[1] - r.de[1], L = hip(ex, ez) || 1, nx = ez / L, nz = -ex / L, cen = idx.terreno && idx.terreno.contorno ? G().centroide(idx.terreno.contorno) : [0, 0];
      var mx = (r.de[0] + r.para[0]) / 2, mz = (r.de[1] + r.para[1]) / 2;
      if ((mx + nx - cen[0]) * nx + (mz + nz - cen[1]) * nz < 0) { nx = -nx; nz = -nz; }
      f = [Math.abs(nx) > 0.9 ? Math.round(nx) : (Math.abs(nz) > 0.9 ? 0 : nx), Math.abs(nz) > 0.9 ? Math.round(nz) : (Math.abs(nx) > 0.9 ? 0 : nz)];
    }
    var rt = [f[1], -f[0]];   /* (vz, -vx): a direita de quem olha de frente para a edificação */
    return [
      { nome: "FACHADA FRONTAL", v: f }, { nome: "FACHADA LATERAL DIREITA", v: rt }, { nome: "FACHADA POSTERIOR", v: [-f[0], -f[1]] }, { nome: "FACHADA LATERAL ESQUERDA", v: [-rt[0], -rt[1]] }
    ];
  }
  function modeloFachada(c, vv) {
    var d = c.dados, g = G(), v = vv.v, r = [v[1], -v[0]], items = [], uMin = Infinity, uMax = -Infinity, yMax = 0, yMin = 0;
    function proj(p) { return p[0] * r[0] + p[1] * r[1]; }
    function prof(p) { return p[0] * v[0] + p[1] * v[1]; }
    var pars = d.paredes.filter(function (w) { return VIVO[w.status]; });
    pars.forEach(function (w) {
      var us = w.pts.map(proj), u0 = Math.min.apply(null, us), u1 = Math.max.apply(null, us), cen = g.centroide(w.pts);
      items.push({ tipo: w.muro ? "muro" : "parede", u0: u0, u1: u1, yb: w.base, yt: w.topo, prof: prof(cen), status: w.status, id: w.id, w: w });
      uMin = Math.min(uMin, u0); uMax = Math.max(uMax, u1); yMax = Math.max(yMax, w.topo); yMin = Math.min(yMin, w.base);
    });
    arr(d.telhados).filter(function (t) { return VIVO[t.status]; }).forEach(function (t) {
      arr(t.aguas).forEach(function (ag) {
        arr(ag.pecas).forEach(function (pc) {
          var P3 = arr(pc.pts); if (P3.length < 3) return;
          var us = P3.map(function (q) { return proj([q.x, q.z]); }), cx = 0, cz = 0; P3.forEach(function (q) { cx += q.x / P3.length; cz += q.z / P3.length; });
          items.push({ tipo: "agua", poli: P3.map(function (q) { return [proj([q.x, q.z]), q.y]; }), prof: prof([cx, cz]), status: t.status });
          us.forEach(function (u) { uMin = Math.min(uMin, u); uMax = Math.max(uMax, u); }); P3.forEach(function (q) { yMax = Math.max(yMax, q.y); yMin = Math.min(yMin, q.y); });
        });
      });
    });
    /* o que fica FORA da casa (25/10/2026, projeto exemplo): o abrigo e a escada de marinheiro de aço, o deck, os tubos aparentes — na MESMA ordem de
       profundidade das paredes e do telhado (antes o telhado era desenhado por último e aparecia por cima da platibanda) */
    function ext(u0, u1, y0, y1) { uMin = Math.min(uMin, u0); uMax = Math.max(uMax, u1); yMax = Math.max(yMax, y1); yMin = Math.min(yMin, y0); }
    arr(d.metais).filter(function (m) { return VIVO[m.status]; }).forEach(function (m) {
      if (m.chapa) {
        var us = m.pts.map(proj), cc = g.centroide(m.pts); items.push({ tipo: "bloco", cls: "aco", u0: Math.min.apply(null, us), u1: Math.max.apply(null, us), yb: m.base, yt: m.topo, prof: prof(cc), status: m.status });
        ext(Math.min.apply(null, us), Math.max.apply(null, us), m.base, m.topo); return;
      }
      var pa = [m.a[0], m.a[2]], pb = [m.b[0], m.b[2]], ua = proj(pa), ub = proj(pb);
      items.push({ tipo: "barra", cls: "aco", ua: ua, ya: m.a[1], ub: ub, yb: m.b[1], sa: m.sa, sb: m.sb, prof: (prof(pa) + prof(pb)) / 2, status: m.status });
      ext(Math.min(ua, ub) - m.sb / 2, Math.max(ua, ub) + m.sb / 2, Math.min(m.a[1], m.b[1]) - m.sa / 2, Math.max(m.a[1], m.b[1]) + m.sa / 2);
    });
    arr(d.moveis).filter(function (m) { return VIVO[m.status] && m.h1 > m.h0 && m.famId === "ra-pais-deck"; }).forEach(function (m) {
      var us = m.pts.map(proj); items.push({ tipo: "bloco", cls: "madeira", u0: Math.min.apply(null, us), u1: Math.max.apply(null, us), yb: m.h0, yt: m.h1, prof: prof(g.centroide(m.pts)), status: m.status });
      ext(Math.min.apply(null, us), Math.max.apply(null, us), m.h0, m.h1);
    });
    arr(d.tubosAparentes).forEach(function (t) {
      var pa = [t.a[0], t.a[2]], pb = [t.b[0], t.b[2]], ua = proj(pa), ub = proj(pb);
      items.push({ tipo: "tubo", ua: ua, ya: t.a[1], ub: ub, yb: t.b[1], dn: t.dn / 1000, prof: (prof(pa) + prof(pb)) / 2 + 0.02, status: "novo" });
      ext(Math.min(ua, ub) - t.dn / 2000, Math.max(ua, ub) + t.dn / 2000, Math.min(t.a[1], t.b[1]), Math.max(t.a[1], t.b[1]));
    });
    /* F1 — O TALUDE NAS FACHADAS: o terreno vem do TOPOSSÓLIDO do modelo (o mesmo dos cortes), amostrado ao longo da fachada na linha da face mais próxima de quem olha
       (a face da parede que aparece). Fora da triangulação o terreno segue na cota da borda e o aviso diz; sem topossólido ou com o terreno todo na mesma cota, a fachada
       fica com a linha plana de sempre (sem topossólido, a falta vira aviso: nada é inventado). */
    var perfil = null, BTm = BT(), toposM = arr(d.terreno && d.terreno.topos);
    if (!toposM.length) {
      var msgT = "ARQ-08: o modelo não traz topossólido (terreno cotado): o terreno das fachadas sai PLANO na cota 0,00; para mostrar o talude, modele o terreno com os pontos cotados.";
      if (c.avisos && c.avisos.indexOf(msgT) < 0) c.avisos.push(msgT);
    } else if (BTm && BTm.superficie && BTm.cota && isFinite(uMin) && pars.length) {
      var dep = -Infinity; pars.forEach(function (w) { w.pts.forEach(function (q) { dep = Math.max(dep, prof(q)); }); });
      var Sp = BTm.superficie(toposM[0].pontos);
      if (Sp && Sp.ok) {
        var uL = uMin - 0.9, uR = uMax + 0.9, passo = Math.max(0.1, (uR - uL) / 300), pf = [], ys = [], fora = false;
        for (var uq = uL; uq <= uR + 1e-9; uq += passo) {
          var xq = uq * r[0] + dep * v[0], zq = uq * r[1] + dep * v[1], yq = BTm.cota(Sp, xq, zq);
          pf.push([uq, yq]); if (yq != null) ys.push(yq);
        }
        if (ys.length >= 2) {
          var iA = 0, iB = pf.length - 1;
          while (iA < pf.length && pf[iA][1] == null) iA++;
          while (iB >= 0 && pf[iB][1] == null) iB--;
          pf.forEach(function (q, i) { if (q[1] == null) { fora = true; q[1] = i < iA ? pf[iA][1] : (i > iB ? pf[iB][1] : null); } });
          pf = pf.filter(function (q) { return q[1] != null; });
          var yMn = Math.min.apply(null, ys), yMx = Math.max.apply(null, ys);
          if (yMx - yMn > 0.02) {
            perfil = pf; yMax = Math.max(yMax, yMx); yMin = Math.min(yMin, yMn - 0.25);   /* a faixa de solo abaixo do perfil entra na altura do desenho */
            c.usouPerfil = true;
            if (fora) { var msgF = "ARQ-08: o topossólido não cobre toda a largura da fachada; fora dele o terreno segue na cota da borda (o modelo não tem dado ali)."; if (c.avisos && c.avisos.indexOf(msgF) < 0) c.avisos.push(msgF); }
          }
        }
      }
    }
    var ordem = items.slice().sort(function (a, b) { return a.prof - b.prof; });
    var vaos = d.vaos.filter(function (q) { return VIVO[q.status]; });
    return { items: ordem, vaos: vaos, uMin: uMin, uMax: uMax, yMax: yMax, yMin: yMin, r: r, v: v, proj: proj, prof: prof, perfil: perfil };
  }
  function desenharFachada(c, vv, mf, X, Yb, k) {
    var D = c.D, d = DS(), g = G();
    function U(u) { return X + (u - mf.uMin) * k; }
    function Y(y) { return Yb - (y - mf.yMin) * k; }
    var rv = vistaDaFachada(c, vv, mf, Math.round(1000 / k));
    if (rv && rv.caminhos.length) {
      AV().desenhar(D, rv, function (x, y) { return [U(x + mf.uMin - FOLGA_V), Y(-y)]; }, k, { fachada: true });
      if (!mf.perfil) D.linha(U(mf.uMin - 0.9), Y(0), U(mf.uMax + 0.9), Y(0), "ARQ-TERRENO");
      return { U: U, Y: Y };
    }
    if (mf.perfil && mf.perfil.length >= 2) {   /* F1: o talude do topossólido: faixa de solo hachurada sob o perfil (a mesma linguagem dos cortes) */
      var yb0 = Math.min.apply(null, mf.perfil.map(function (q) { return q[1]; })) - 0.25, ult = mf.perfil[mf.perfil.length - 1], solo = mf.perfil.map(function (q) { return [U(q[0]), Y(q[1])]; }).concat([[U(ult[0]), Y(yb0)], [U(mf.perfil[0][0]), Y(yb0)]]);
      d.fundoPol(D, solo, "#fff");
      g.hachuraLinhas(solo, 1.6, 45).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA"); });
      D._cam = "ARQ-TERRENO"; D.traco(solo, true); D._cam = null;
    } else {
      D.linha(U(mf.uMin - 0.9), Y(0), U(mf.uMax + 0.9), Y(0), "ARQ-TERRENO");
      for (var xx = U(mf.uMin - 0.9); xx < U(mf.uMax + 0.9); xx += 2.2) D.linha(xx, Y(0), xx - 1.6, Y(0) + 1.6, "ARQ-HACHURA");
    }
    var nPar = 0, chamadas = {};
    /* R02 — HACHURA POR COR e LINHAS DE CHAMADA (manual p.14: "hachura por cor"): c.op.coresFachada = { novo, existente, muro } = { nome, cor } — cada classe de parede ganha a
       cor e a hachura da paleta e uma chamada (linha marsala tracejada, ponto na extremidade) com o nome da tinta */
    function claro(hex) { var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || ""); if (!m) return "#f2f2f2"; return "#" + [1, 2, 3].map(function (i) { return Math.round(255 - (255 - parseInt(m[i], 16)) * 0.45).toString(16).padStart(2, "0"); }).join(""); }
    function corClasse(it) {
      var cf = c.op && c.op.coresFachada; if (!cf) return null;
      var k = it.tipo === "muro" ? "muro" : (it.status === "novo" ? "novo" : "existente"), e = cf[k]; if (!e || !e.cor) return null;
      return { nome: e.nome || k, claro: claro(e.cor), traco: e.cor, k: k };
    }
    function desenhaParede(it) {
      var P = [[U(it.u0), Y(it.yt)], [U(it.u1), Y(it.yt)], [U(it.u1), Y(it.yb)], [U(it.u0), Y(it.yb)]];
      var cor = corClasse(it);
      if (cor) { d.fundoPol(D, P, cor.claro); g.hachuraLinhas(P, 2.2, 45).forEach(function (s0) { D.add('<line x1="' + d.n(s0[0]) + '" y1="' + d.n(s0[1]) + '" x2="' + d.n(s0[2]) + '" y2="' + d.n(s0[3]) + '" stroke="' + cor.traco + '" stroke-width="0.12" data-cam="ARQ-HACHURA"/>'); }); chamadas[cor.k] = chamadas[cor.k] || { cor: cor, itens: [] }; chamadas[cor.k].itens.push({ P: P, a: Math.abs(g.areaPol(P)) }); }
      else d.fundoPol(D, P, (c.op && c.op.estiloCorte === "reforma") ? (it.tipo === "muro" ? "#ececec" : (it.status === "novo" ? "#fbefef" : "#f1f1f1")) : (it.tipo === "muro" ? "#f3f3f3" : "#ffffff"));   /* R01: fachada do manual = fundo branco, só linhas (a convenção de reforma é opcional) */
      D._cam = it.tipo === "muro" ? "ARQ-MURO" : "ARQ-PAREDE-" + (it.status === "novo" ? "NOVO" : "EXISTENTE"); D.traco(P, true); D._cam = null;
      D.add('<polygon points="' + d.pts(P) + '" fill="none"' + d.atr(D, it.tipo === "muro" ? "ARQ-MURO" : "ARQ-VAO", 1) + "/>");
      nPar++;
      /* vãos desta parede: só nas paredes de frente (a espessura de fora não tem janela) */
      if ((it.tipo === "parede" || (c.vaosNoMuro && it.tipo === "muro")) && (it.u1 - it.u0) > 0.35) {
        mf.vaos.filter(function (q) { return q.parede === it.id; }).forEach(function (q) {
          var h = q.largura / 2, u = mf.proj([q.x, q.z]), y0 = it.yb + q.peitoril, y1 = y0 + q.altura, Q = [[U(u - h), Y(y1)], [U(u + h), Y(y1)], [U(u + h), Y(y0)], [U(u - h), Y(y0)]];
          if (!c.tituloEmbaixo) {   /* série ARQ-08 antiga: aberturas tracejadas do manual (byte a byte igual ao master) */
            /* R02 (manual p.12): as ABERTURAS das fachadas em linha TRACEJADA sobre fundo branco (antes: vidro azul e porta bege em traço cheio) */
            d.fundoPol(D, Q, "#fff");
            D._cam = "ARQ-OCULTA"; D.traco(Q, true); D._cam = null; D.add('<polygon points="' + d.pts(Q) + '" fill="none"' + d.atr(D, "ARQ-OCULTA", 1) + "/>");
            if (q.tipo === "janela") { D.linha(U(u), Y(y1), U(u), Y(y0), "ARQ-OCULTA"); D.linha(U(u - h), (Y(y0) + Y(y1)) / 2, U(u + h), (Y(y0) + Y(y1)) / 2, "ARQ-OCULTA"); }
            return;
          }
          /* e-book de referência: a abertura da fachada é CHEIA (contorno + caixilho) — o tracejado ficou só para o que está oculto. Janela: vidro claro, batente e travessa; porta: folha com requadro. */
          d.fundoPol(D, Q, q.tipo === "janela" ? "#dbe9f4" : "#e3d3b8");
          D._cam = "ARQ-VAO"; D.traco(Q, true); D._cam = null; D.add('<polygon points="' + d.pts(Q) + '" fill="none"' + d.atr(D, "ARQ-VAO", 1) + "/>");
          var ins = Math.min(0.04 * k, (U(u + h) - U(u - h)) / 4), Qi = [[Q[0][0] + ins, Q[0][1] + ins], [Q[1][0] - ins, Q[1][1] + ins], [Q[2][0] - ins, Q[2][1] - ins], [Q[3][0] + ins, Q[3][1] - ins]];
          D.add('<polygon points="' + d.pts(Qi) + '" fill="none"' + d.atr(D, "ARQ-FINA", 1) + "/>");
          if (q.tipo === "janela") { D.linha(U(u), Y(y1), U(u), Y(y0), "ARQ-FINA"); D.linha(U(u - h), (Y(y0) + Y(y1)) / 2, U(u + h), (Y(y0) + Y(y1)) / 2, "ARQ-FINA"); }
        });
      }
    }
    function desenhaAgua(it) {
      var P = it.poli.map(function (q) { return [U(q[0]), Y(q[1])]; });
      if (g.areaPol(P) < 0.2) { D.linha(P[0][0], P[0][1], P[P.length - 1][0], P[P.length - 1][1], "ARQ-TELHADO"); return; }
      d.fundoPol(D, P, "#d8c2a6"); D._cam = "ARQ-TELHADO"; D.traco(P, true); D._cam = null; D.add('<polygon points="' + d.pts(P) + '" fill="none"' + d.atr(D, "ARQ-TELHADO", 1) + "/>");
      /* o caimento: linhas de telha a cada 4 mm de papel */
      g.hachuraLinhas(P, 4, 0).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA"); });
    }
    var FILL = { madeira: "#e4cfae", aco: "#9fb0c0" };
    function poligono(P, fill) { d.fundoPol(D, P, fill); D._cam = "ARQ-VAO"; D.traco(P, true); D._cam = null; D.add('<polygon points="' + d.pts(P) + '" fill="none"' + d.atr(D, "ARQ-VAO", 1) + "/>"); }
    /* a barra em elevação: o paralelogramo da barra, com a espessura do perfil (na vertical se a barra é deitada, na horizontal se é em pé), no mínimo 0,35 mm no papel */
    function espessura(m) { return Math.max(m, 0.35 / k); }
    function desenhaBarra(it, fill, a, b) {
      var du = it.ub - it.ua, dy = it.yb - it.ya, steep = Math.abs(dy) > Math.abs(du), P;
      if (steep) { var h = espessura(b) / 2; P = [[U(it.ua - h), Y(it.ya)], [U(it.ua + h), Y(it.ya)], [U(it.ub + h), Y(it.yb)], [U(it.ub - h), Y(it.yb)]]; }
      else { var v = espessura(a) / 2; P = [[U(it.ua), Y(it.ya + v)], [U(it.ub), Y(it.yb + v)], [U(it.ub), Y(it.yb - v)], [U(it.ua), Y(it.ya - v)]]; }
      poligono(P, fill);
    }
    mf.items.forEach(function (it) {
      if (it.tipo === "agua") desenhaAgua(it);
      else if (it.tipo === "barra") desenhaBarra(it, FILL.aco, it.sa, it.sb);
      else if (it.tipo === "tubo") desenhaBarra(it, "#6f8fb5", it.dn, it.dn);
      else if (it.tipo === "bloco") poligono([[U(it.u0), Y(it.yt)], [U(it.u1), Y(it.yt)], [U(it.u1), Y(it.yb)], [U(it.u0), Y(it.yb)]], FILL[it.cls] || "#ccc");
      else desenhaParede(it);
    });
    /* as chamadas: uma por cor, do maior pano visível até a margem direita (rótulos empilhados sem se tocar) */
    var ORD = ["muro", "novo", "existente"], nomes = ORD.filter(function (k) { return chamadas[k]; }), xm = U(mf.uMax) + 2, topP = 0;
    mf.items.forEach(function (it0) { if (it0.tipo === "parede") topP = Math.max(topP, it0.yt); });
    var yTop = Y(topP > 0.05 ? topP : mf.yMax) + 4.5;   /* 15/11/2026 (caderno): as chamadas começam ABAIXO do nível do topo da parede (antes o rótulo C1 caía em cima do "+2,80 topo da parede") */
    nomes.forEach(function (nm, i) {
      var ch = chamadas[nm], maior = ch.itens.sort(function (a, b) { return b.a - a.a; })[0], cen = g.centroide(maior.P), yy = yTop + i * 4.4;
      D.add('<line x1="' + d.n(cen[0]) + '" y1="' + d.n(cen[1]) + '" x2="' + d.n(xm + 6) + '" y2="' + d.n(yy) + '" stroke="#9B2626" stroke-width="0.18" stroke-dasharray="1.6 0.8" data-cam="ARQ-LIDER"/>');
      D.add('<circle cx="' + d.n(cen[0]) + '" cy="' + d.n(cen[1]) + '" r="0.7" fill="#9B2626" stroke="none" data-cam="ARQ-LIDER"/>');
      D.add('<rect x="' + d.n(xm + 6.4) + '" y="' + d.n(yy - 2.2) + '" width="3.6" height="3.6" fill="' + ch.cor.traco + '" stroke="#000" stroke-width="0.12"/>');
      D.texto(xm + 11, yy + 0.6, "C" + (ORD.indexOf(nm) + 1) + " — " + ch.cor.nome.toUpperCase(), 2.2, { al: "E" });
    });
    void nPar;
    return { U: U, Y: Y };
  }
  function cotasFachada(c, vv, mf, F, k) {
    var D = c.D, d = DS(), X0 = F.U(mf.uMin) - 14, ys = [0], topoPar = 0, cum = 0;
    mf.items.forEach(function (it) { if (it.tipo === "parede") topoPar = Math.max(topoPar, it.yt); if (it.tipo === "agua") it.poli.forEach(function (q) { cum = Math.max(cum, q[1]); }); });
    if (topoPar > 0.05) ys.push(topoPar); if (cum > topoPar + 0.05) ys.push(cum);
    var vs = ys.sort(function (a, b) { return a - b; });
    if (vs.length >= 2) {
      var P = vs.map(function (y) { return [X0, F.Y(y)]; }), vals = []; for (var i = 0; i + 1 < vs.length; i++) vals.push(d.cotaTxt(vs[i + 1] - vs[i]));
      D.cadeia(P, 0, vals, { offs: [4.5], desde: P.map(function () { return false; }), semExt: true });
    }
    var xr = F.U(mf.uMax) + 14, niv = [{ y: 0, t: "±0,00" + nomeTerreo(c) }]; niveisDosPavimentos(c, topoPar).forEach(function (q) { niv.push(q); }); if (topoPar > 0.05) niv.push({ y: topoPar, t: d.nivelTxt(topoPar) }); if (cum > topoPar + 0.05) niv.push({ y: cum, t: d.nivelTxt(cum) + (cumeeiraReal(c) ? " cumeeira" : " ponto mais alto do telhado") });
    (c.tituloEmbaixo || c.vista ? colocarNiveisEmpilha : colocarNiveis)(D, xr, niv, F);
    /* cota geral embaixo */
    var yL = F.Y(0) + 9; D.cota(F.U(mf.uMin), yL, F.U(mf.uMax), yL, 0, d.cotaTxt(mf.uMax - mf.uMin), { desde: [false, false], semExt: true });
  }
  function fachadas(c) {
    var D = c.D, d = DS(), A = c.A, vvs = vetoresVista(c.idx).filter(function (vv, iv) { return !c.soFachadas || c.soFachadas.indexOf(iv) >= 0; }), mfs = vvs.map(function (vv) { return modeloFachada(c, vv); });
    var ws = mfs.map(function (m) { return m.uMax - m.uMin + 1.8; }), hs = mfs.map(function (m) { return m.yMax - m.yMin + 0.3; });
    var cel = { w: A.w / 2 - 4, h: A.h / 2 - 2 }, TOPOF = c.tituloEmbaixo ? 4 : 14, ex = { fx: 14 + 30, fy: TOPOF + 18 + (c.tituloEmbaixo ? 12 : 0) };
    var esc = c.escFachada ? [c.escFachada] : c.bloco ? [50, 75, 100, 125, 150, 200] : [25, 50, 75, 100, 125, 150, 200], k = 0.005, ch = null;   /* série (sem c.bloco): a maior escala que cabe, até 1:25 */
    /* no padrão gráfico as fachadas têm a folha delas: vale a maior escala em que TODAS cabem nela. A grade de 2 x 2 obrigava a lateral comprida a caber em meia folha, e as quatro saíam em 1:125 com
       metade do papel em branco */
    var DGm = c.vista && c.bloco ? global.ArqDiagrama || (typeof require === "function" ? require("./arqdiagrama.js") : null) : null;
    /* 84 mm = a cota da altura à esquerda e, à direita, o triângulo e o texto do nível ("+3,20 1º pavimento") */
    function cabemNaFolha(kk) { var r = DGm.empacotar(mfs.map(function (m, q) { return { id: "f" + q, w: (m.uMax - m.uMin) * kk + 84, h: hs[q] * kk + ex.fy, ordem: q }; }), { w: A.w, h: A.h }); return r.folhas.length === 1 && !r.naoCabe.length; }
    for (var i = 0; i < esc.length && !ch; i++) {
      var kk = 1000 / esc[i], ok = true;
      if (DGm) ok = cabemNaFolha(kk);
      else for (var j = 0; j < mfs.length; j++) if (ws[j] * kk + ex.fx > cel.w || hs[j] * kk + ex.fy > cel.h) ok = false;
      if (ok) { ch = esc[i]; k = kk; }
    }
    if (!ch) { ch = 200; k = 5; c.avisos.push("ARQ-08: as fachadas não cabem em 1:200 nesta folha: aumente o formato."); }
    mfs.forEach(function (mf, i) {
      var col = i % 2, lin = Math.floor(i / 2), cx0 = A.x + 4 + col * (A.w / 2), cy0 = A.y + 2 + lin * (A.h / 2);
      (c.bloco || function (nome, fn) { return fn(); })("fachada-" + (i + 1), function () {
        d.escalaCota(D, ch); if (!c.tituloEmbaixo) d.titulo(D, cx0, cy0, vvs[i].nome, "ESC 1:" + ch, i + 1);
        var X = cx0 + 14 + 0.9 * k, Yb = cy0 + TOPOF + (mf.yMax - mf.yMin) * k + 4;
        var F = desenharFachada(c, vvs[i], mf, X, Yb, k);
        cotasFachada(c, vvs[i], mf, F, k);
        if (c.tituloEmbaixo) tituloEmbaixoCorte(c, cx0 + 14, Yb + 12, vvs[i].nome, ch);
      }, vvs[i].nome);
    });
    return { escala: "1:" + ch };
  }

  var ArqCortes = { escolherCortes: escolherCortes, cortes: cortes, fachadas: fachadas, escolherEscala: escolherEscala, modeloCorte: modeloCorte, modeloFachada: modeloFachada, vetoresVista: vetoresVista,
    desenharCorte: desenharCorte, colocarNiveis: colocarNiveis, cumeeiraReal: cumeeiraReal, escondida: escondida };
  global.ArqCortes = ArqCortes;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCortes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
