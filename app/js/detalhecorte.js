/* =========================================================================
 * detalhecorte.js — DETALHE por retângulo na planta (motor puro, sem tela)
 *
 * planejar(o): do retângulo desenhado na planta sai a definição da vista em
 * corte (linha, profundidade, recorte, escala), as CHAMADAS (texto e linha) e
 * a cota H. elementos(o): depois de o corte ser extraído, o que o desenho do
 * detalhe leva POR CIMA do modelo (quebras das bordas cortadas, ponta de tubo
 * em S, piso acabado, camadas da parede).
 *
 * Por que motor puro: a mesma conta vale para a tela, a folha e o teste; e o
 * texto das chamadas NÃO pode depender do desenho já ter sido extraído.
 * Coordenadas de vista: x ao longo de A→B (0 = A), y = -altura (para baixo).
 * ===================================================================== */
(function (global) {
  "use strict";

  var ESCALAS = [5, 10, 20, 25];
  var CAIXA_PAPEL = { w: 0.180, h: 0.150 };   /* m de papel: o desenho do detalhe */
  var H_TEXTO = 2.5;                            /* mm de papel */
  var E = 1e-6;

  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function txt(v) { return v == null ? "" : String(v); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function dep(g, mod) {
    if (global[g]) return global[g];
    if (typeof require === "function") { try { return require(mod); } catch (e) { return null; } }
    return null;
  }

  /* a largura de uma linha no corpo h, pelas letras da fonte (js/svgpdf.js; Arial e Helvetica têm as mesmas). Com 0,56 h por letra o nome todo em maiúscula
     passava da caixa e a folha cortava a última letra ("DESCARG") */
  function larguraLinha(l, h) { var P = dep("SvgPdf", "./svgpdf.js"); return P && P.largura ? P.largura(l, h) : txt(l).length * h * 0.66; }

  /* diâmetro externo aproximado só para o traçado das pontas/posições (o DN do modelo) */
  function raioDe(dn) { var d = parseFloat(txt(dn).split(/[x×]/)[0]); return (d > 0 ? d : 50) / 2000; }

  /* recorte de Liang-Barsky no retângulo do plano XZ: a parte do segmento (p1→p2) dentro de ret */
  function dentroRet(p1, p2, ret) {
    var t0 = 0, t1 = 1, dx = p2.x - p1.x, dz = p2.z - p1.z;
    var P = [-dx, dx, -dz, dz], Q = [p1.x - ret.x0, ret.x1 - p1.x, p1.z - ret.z0, ret.z1 - p1.z];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return null; continue; }
      var t = Q[i] / P[i];
      if (P[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; }
      else { if (t < t0) return null; if (t < t1) t1 = t; }
    }
    function em(t) { return { x: p1.x + dx * t, y: p1.y + (p2.y - p1.y) * t, z: p1.z + dz * t }; }
    return { a: em(t0), b: em(t1), t0: t0, t1: t1 };
  }
  function pontoNoRet(p, r) { return p.x >= r.x0 - E && p.x <= r.x1 + E && p.z >= r.z0 - E && p.z <= r.z1 + E; }
  function normRet(r) { return { x0: Math.min(r.x0, r.x1), x1: Math.max(r.x0, r.x1), z0: Math.min(r.z0, r.z1), z1: Math.max(r.z0, r.z1) }; }

  function posPeca(p) { var c = p.centro || p; return { x: num(c.x, 0), y: num(c.y, 0), z: num(c.z, 0) }; }

  var DetalheCorte = {
    ESCALAS: ESCALAS,

    /* as peças da rede dentro do retângulo (em planta): trechos cortados, conexões, peças e acessórios */
    pecasNoRet: function (R, ret) {
      ret = normRet(ret);
      var out = { trechos: [], pecas: [] };
      arr(R && R.trechos).forEach(function (t) {
        if (!t || !t.p1 || !t.p2) return;
        var c = dentroRet(t.p1, t.p2, ret); if (!c) return;
        var lx = Math.abs(c.b.x - c.a.x), lz = Math.abs(c.b.z - c.a.z), ly = Math.abs(c.b.y - c.a.y);
        if (lx + lz + ly < 0.005) return;
        out.trechos.push({ t: t, a: c.a, b: c.b, lx: lx, lz: lz, ly: ly, vertical: !!t.vertical || (ly > 3 * (lx + lz)) });
      });
      ["conexoes", "pecas", "acessorios"].forEach(function (g) {
        arr(R && R[g]).forEach(function (p) {
          if (!p || p.id == null) return;
          if (p.peca === "terminal_ventilacao") return;   /* fica na cobertura: não é peça do detalhe e puxaria o topo até o teto */
          var q = posPeca(p); if (!pontoNoRet(q, ret)) return;
          out.pecas.push({ o: p, grupo: g, p: q });
        });
      });
      return out;
    },

    /* a direção do corte: "x" (linha ao longo de x) ou "z". Segue o LADO MAIOR do retângulo (quem desenha comprido quer ver
       comprido: um retângulo raso dava o corte transversal e a parede virava uma linha); só troca quando nesse sentido não há
       nenhum tubo deitado e no outro há */
    eixoDe: function (dentro, ret) {
      var x = 0, z = 0;
      dentro.trechos.forEach(function (s) { x += s.lx; z += s.lz; });
      var lado = (ret.x1 - ret.x0) >= (ret.z1 - ret.z0) ? "x" : "z", outro = lado === "x" ? "z" : "x", tem = { x: x > 0.05, z: z > 0.05 };
      return !tem[lado] && tem[outro] ? outro : lado;
    },

    /* a coordenada do plano (perpendicular à linha): ralo/caixa sifonada; senão o trecho vertical principal; senão o centro dos tubos */
    planoDe: function (dentro, ret, eixo) {
      var k = eixo === "x" ? "z" : "x";
      var ralo = dentro.pecas.filter(function (q) { return /^(ralo|caixa_sifonada|caixa_seca)/.test(txt(q.o.peca)); });
      if (ralo.length) {
        ralo.sort(function (a, b) { return (/sifonada/.test(b.o.peca) ? 1 : 0) - (/sifonada/.test(a.o.peca) ? 1 : 0) || raioDe(b.o.dn) - raioDe(a.o.dn); });
        return ralo[0].p[k];
      }
      var vert = dentro.trechos.filter(function (s) { return s.vertical; });
      if (vert.length) {
        vert.sort(function (a, b) { return num(b.t.dn, 0) - num(a.t.dn, 0) || b.ly - a.ly; });
        return vert[0].a[k];
      }
      var s = 0, w = 0;
      dentro.trechos.forEach(function (q) { var L = q.lx + q.lz + q.ly; s += (q.a[k] + q.b[k]) / 2 * L; w += L; });
      if (w > 0) return s / w;
      return (ret[k + "0"] + ret[k + "1"]) / 2;
    },

    /* o lado para onde se olha: "cima" (-z), "baixo" (+z), "esq" (-x), "dir" (+x). Automático: onde tem mais peça; empate → para cima (-z) ou para a esquerda */
    olharDe: function (pedido, dentro, eixo, plano) {
      var k = eixo === "x" ? "z" : "x", neg = eixo === "x" ? "cima" : "esq", pos = eixo === "x" ? "baixo" : "dir";
      if (pedido === neg || pedido === pos) return pedido;
      var n = 0, p = 0;
      dentro.trechos.forEach(function (s) { var m = (s.a[k] + s.b[k]) / 2, L = s.lx + s.lz + s.ly; if (m < plano - 0.02) n += L; else if (m > plano + 0.02) p += L; });
      dentro.pecas.forEach(function (q) { if (q.p[k] < plano - 0.02) n += 0.1; else if (q.p[k] > plano + 0.02) p += 0.1; });
      return p > n + 1e-9 ? pos : neg;
    },

    /* A e B da linha para o olhar pedido (a linha é sempre A→B e o corte usa inv:false) */
    linhaDe: function (olhar, ret, plano) {
      var eixo = (olhar === "cima" || olhar === "baixo") ? "x" : "z";
      if (eixo === "x") return olhar === "cima" ? { ax: ret.x0, az: plano, bx: ret.x1, bz: plano } : { ax: ret.x1, az: plano, bx: ret.x0, bz: plano };
      return olhar === "dir" ? { ax: plano, az: ret.z0, bx: plano, bz: ret.z1 } : { ax: plano, az: ret.z1, bx: plano, bz: ret.z0 };
    },

    escalaDe: function (pedida, w, h) {
      var p = parseInt(txt(pedida).replace(/^1:/, ""), 10);
      if (p > 0) return p;
      for (var i = 0; i < ESCALAS.length; i++) if (w / ESCALAS[i] <= CAIXA_PAPEL.w + 1e-9 && h / ESCALAS[i] <= CAIXA_PAPEL.h + 1e-9) return ESCALAS[i];
      return ESCALAS[ESCALAS.length - 1];
    },

    /* coordenada de vista de um ponto do mundo */
    vistaDe: function (linha) {
      var dx = linha.bx - linha.ax, dz = linha.bz - linha.az, L = Math.sqrt(dx * dx + dz * dz) || 1, ux = dx / L, uz = dz / L;
      var nx = uz, nz = -ux;   /* o mesmo dir do js/bim.js (inv:false) */
      return {
        L: L, ux: ux, uz: uz, nx: nx, nz: nz,
        x: function (p) { return (p.x - linha.ax) * ux + (p.z - linha.az) * uz; },
        y: function (p) { return -p.y; },
        prof: function (p) { return (p.x - linha.ax) * nx + (p.z - linha.az) * nz; }
      };
    },

    /* a laje/piso sob o retângulo: topo e tipo (para "LAJE" × "CONTRAPISO") */
    lajeSob: function (estado, ret, nivel) {
      var cx = (ret.x0 + ret.x1) / 2, cz = (ret.z0 + ret.z1) / 2, achou = null;
      arr(estado && estado.caixas).forEach(function (c) {
        if (!c || c.tipo !== "laje" || (c.ifc && c.ifc !== "IFCSLAB")) return;
        var hx = num(c.comprimento, 0) / 2, hz = num(c.espessura, 0) / 2, topo = num(c.cy, 0) + num(c.altura, 0) / 2;
        if (cx < c.cx - hx - E || cx > c.cx + hx + E || cz < c.cz - hz - E || cz > c.cz + hz + E) return;
        /* só a laje DESTE piso: a de cima (o teto do banheiro) também cobre o retângulo e virava o "piso" do detalhe */
        if (isFinite(nivel) && (topo > nivel + 0.35 || topo < nivel - 0.8)) return;
        if (!achou || topo > achou.topo) {
          var nome = txt((c.tipoPiso && c.tipoPiso.nome) || (c.tipoLaje && c.tipoLaje.nome) || c.nome);
          achou = { topo: topo, id: c.id, contrapiso: /contrapiso/i.test(nome) || c.papel === "contrapiso" };
        }
      });
      return achou;
    },

    /* paredes que o plano corta (a linha atravessa a espessura): [{c, x0, x1, camadas:[{x0,x1,face}]}] em x de vista */
    paredesCortadas: function (estado, linha) {
      var V = this.vistaDe(linha), PC = dep("ParedeCamadas", "./paredecamadas.js"), out = [];
      arr(estado && estado.caixas).forEach(function (c) {
        if (!c || c.tipo !== "parede" || c.arco) return;
        var co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0)), Nx = si, Nz = co, dn = V.ux * Nx + V.uz * Nz;
        if (Math.abs(dn) < 0.7) return;   /* parede ao longo do corte: aparece de frente, sem camadas */
        var L = PC ? PC.layout(c) : null, T = L && L.T > 0 ? L.T : num(c.espessura, 0); if (!(T > 0)) return;
        var sgn = L ? L.sgn : 1;
        function xDe(w) { return (w - ((linha.ax - c.cx) * Nx + (linha.az - c.cz) * Nz)) / dn; }
        var xa = xDe(-T / 2), xb = xDe(T / 2), x0 = Math.min(xa, xb), x1 = Math.max(xa, xb);
        if (x1 < -0.001 || x0 > V.L + 0.001) return;
        var m = (x0 + x1) / 2, px = linha.ax + V.ux * m - c.cx, pz = linha.az + V.uz * m - c.cz, u = px * co - pz * si;
        if (Math.abs(u) > num(c.comprimento, 0) / 2 + T) return;
        var cam = [];
        arr(L && L.camadas).forEach(function (k) {
          var a = xDe(k.w0 * sgn), b = xDe(k.w1 * sgn);
          cam.push({ x0: Math.min(a, b), x1: Math.max(a, b), face: k.face, rotulo: k.rotulo });
        });
        out.push({ id: c.id, x0: x0, x1: x1, y0: num(c.cy, 0) - num(c.altura, 0) / 2, y1: num(c.cy, 0) + num(c.altura, 0) / 2, camadas: cam });
      });
      return out;
    },

    /* só a LINHA do corte para este retângulo (a prévia ao vivo usa a mesma conta do planejar) */
    linhaDoRet: function (R, ret, pedidoOlhar) {
      ret = normRet(ret);
      var dentro = this.pecasNoRet(R, ret);
      var pedido = { "cima": "cima", "baixo": "baixo", "esq": "esq", "dir": "dir" }[pedidoOlhar] || "auto";
      var eixo = pedido === "cima" || pedido === "baixo" ? "x" : (pedido === "esq" || pedido === "dir" ? "z" : this.eixoDe(dentro, ret));
      var plano = this.planoDe(dentro, ret, eixo), k = eixo === "x" ? "z" : "x";
      plano = clamp(plano, ret[k + "0"] + 0.01, ret[k + "1"] - 0.01);
      var olhar = this.olharDe(pedido, dentro, eixo, plano), praNeg = olhar === "cima" || olhar === "esq";
      return { dentro: dentro, eixo: eixo, plano: plano, olhar: olhar, linha: this.linhaDe(olhar, ret, plano),
        prof: praNeg ? plano - ret[k + "0"] : ret[k + "1"] - plano, frente: praNeg ? ret[k + "1"] - plano : plano - ret[k + "0"] };
    },

    /* a FAIXA DE ALTURA do detalhe (o mesmo critério no corte e no isométrico livre, js/detalheiso.js): o = { piso, teto, loucas } */
    faixaDe: function (o, ret, dentro) {
      var piso = o.piso, teto = o.teto, fundo = null;
      dentro.trechos.forEach(function (s) { var y = Math.min(s.a.y, s.b.y) - raioDe(s.t.dn); if (fundo === null || y < fundo) fundo = y; });
      dentro.pecas.forEach(function (q) {
        var y = q.p.y - raioDe(q.o.dn);
        if (q.o.corpo && isFinite(+q.o.corpo.base)) y = Math.min(y, +q.o.corpo.base);
        if (fundo === null || y < fundo) fundo = y;
      });
      var base = (dentro.trechos.length || dentro.pecas.length) ? fundo - 0.10 : piso - 0.30;
      var topo = piso + 0.45, alta = null;
      /* a PEÇA mais alta (ponto de utilização, registro); conexão de barrilete no teto não estica o detalhe até lá */
      dentro.pecas.forEach(function (q) { if (q.grupo === "conexoes") return; var y = q.p.y + raioDe(q.o.dn); if (y <= teto && (alta === null || y > alta)) alta = y; });
      if (alta !== null && alta + 0.15 > topo) topo = alta + 0.15;
      /* a LOUÇA que o retângulo pega cabe inteira (até 1,10 m do piso; o chuveiro, lá em cima, não conta): vaso cortado ao
         meio não se entende. A parede acompanha e quebra no topo novo */
      this.loucasNoRet(o.loucas, ret).forEach(function (l) {
        if (l.y0 < piso + 1.10 && l.y1 > piso) topo = Math.max(topo, Math.min(l.y1 + 0.05, piso + 1.10));
      });
      topo = Math.min(topo, teto);
      if (base > piso - 0.15) base = piso - 0.15;
      return { fundo: fundo, base: base, topo: topo };
    },

    /* ------------------------------------------------------------ PLANEJAR
     * o = { estado, R (rede), ret:{x0,z0,x1,z1}, piso, teto, olhar, escala,
     *       loucas:[{id,x0,x1,y0,y1,z0,z1}] (caixa no mundo das louças),
     *       fichaDe(uid) → {titulo, sistema} , acabamento(p) → ambiente|null } */
    planejar: function (o) {
      o = o || {};
      if (!o.ret) return { ok: false, motivo: "Desenhe o retângulo na planta." };
      var ret = normRet(o.ret);
      if (ret.x1 - ret.x0 < 0.1 || ret.z1 - ret.z0 < 0.1) return { ok: false, motivo: "Região pequena demais: marque dois cantos mais afastados." };
      var L0 = this.linhaDoRet(o.R, ret, o.olhar), dentro = L0.dentro, eixo = L0.eixo, olhar = L0.olhar, linha = L0.linha, prof = L0.prof, frente = L0.frente;
      linha.inv = false; linha.prof = r4(Math.max(0.05, prof));
      var laje = this.lajeSob(o.estado, ret, Number(o.piso));
      var piso = laje ? laje.topo : num(o.piso, 0), teto = num(o.teto, piso + 3);
      var V = this.vistaDe(linha);

      var F = this.faixaDe({ piso: piso, teto: teto, loucas: o.loucas }, ret, dentro), fundo = F.fundo, base = F.base, topo = F.topo;
      var recorte = { x0: 0, y0: r4(-topo), x1: r4(V.L), y1: r4(-base) };
      var escala = this.escalaDe(o.escala, recorte.x1 - recorte.x0, recorte.y1 - recorte.y0);

      var alvos = this.alvos({ estado: o.estado, linha: linha, recorte: recorte, escala: escala, dentro: dentro, piso: piso, laje: laje, fichaDe: o.fichaDe, acabamento: o.acabamento, ret: ret, frente: frente, prof: prof, loucas: o.loucas });
      var col = this.colunas(alvos.chamadas, recorte, escala);

      var cotaH = null;
      if (fundo !== null && dentro.trechos.length + dentro.pecas.length) {
        var yb = null;
        dentro.trechos.forEach(function (s) { var y = Math.min(s.a.y, s.b.y) - raioDe(s.t.dn); if (yb === null || y < yb) yb = y; });
        if (yb === null) yb = fundo;
        if (piso - yb > 0.02) {
          var mm = escala / 1000, xc = recorte.x1 + col.larguraDir + 8 * mm;
          cotaH = { x: r4(xc), yTopo: r4(-piso), yBase: r4(-yb), valor: r4(piso - yb) };
        }
      }
      return { ok: true, motivo: "", linha: linha, frente: r4(Math.max(0, frente)), eixo: eixo, olhar: olhar, recorte: recorte, escala: escala,
        piso: r4(piso), base: r4(base), topo: r4(topo), cotaH: cotaH, chamadas: col.chamadas, pecas: alvos.pecas };
    },

    /* ------------------------------------------------------------ ISOMÉTRICO
     * O mesmo retângulo visto de um canto (projeção isométrica): só as DUAS paredes do fundo aparecem. `p` = o plano do
     * corte (planejar), de onde vêm o piso e a faixa de altura. Coordenadas de vista: u = R·p, v = −U·p (o papel do BIM.fotoIso). */
    camaraIso: function (estado, ret, olhar) {
      var cx = (ret.x0 + ret.x1) / 2, cz = (ret.z0 + ret.z1) / 2, peso = { xn: 0, xp: 0, zn: 0, zp: 0 };
      arr(estado && estado.caixas).forEach(function (c) {
        if (!c || c.tipo !== "parede" || c.arco) return;
        var emX = Math.abs(Math.cos(num(c.rotY, 0))) > 0.7, L = num(c.comprimento, 0) / 2, T = num(c.espessura, 0) / 2;
        var ox = Math.min(c.cx + (emX ? L : T), ret.x1) - Math.max(c.cx - (emX ? L : T), ret.x0);
        var oz = Math.min(c.cz + (emX ? T : L), ret.z1) - Math.max(c.cz - (emX ? T : L), ret.z0);
        if (emX && ox > 0.05 && c.cz > ret.z0 - 0.15 && c.cz < ret.z1 + 0.15) peso[c.cz < cz ? "zn" : "zp"] += ox;
        if (!emX && oz > 0.05 && c.cx > ret.x0 - 0.15 && c.cx < ret.x1 + 0.15) peso[c.cx < cx ? "xn" : "xp"] += oz;
      });
      /* o sinal é o lado de QUEM OLHA; o fundo é o contrário. O "Olhar" da barra manda no eixo dele */
      var sx = peso.xp > peso.xn ? -1 : 1, sz = peso.zp > peso.zn ? -1 : 1;
      if (olhar === "cima") sz = 1; else if (olhar === "baixo") sz = -1;
      if (olhar === "esq") sx = 1; else if (olhar === "dir") sx = -1;
      var r3 = Math.sqrt(3), V = [sx / r3, 1 / r3, sz / r3], R = [V[2], 0, -V[0]], l = Math.sqrt(R[0] * R[0] + R[2] * R[2]);
      R = [R[0] / l, 0, R[2] / l];
      var U = [V[1] * R[2] - V[2] * R[1], V[2] * R[0] - V[0] * R[2], V[0] * R[1] - V[1] * R[0]];
      return { sx: sx, sz: sz, V: V, R: R, U: U,
        x: function (p) { return p.x * R[0] + p.y * R[1] + p.z * R[2]; },
        y: function (p) { return -(p.x * U[0] + p.y * U[1] + p.z * U[2]); },
        prof: function (p) { return -(p.x * V[0] + p.y * V[1] + p.z * V[2]); } };
    },

    /* as paredes do fundo: no lado contrário ao de quem olha e encostadas ou dentro do retângulo */
    paredesDoFundo: function (estado, ret, cam) {
      var cx = (ret.x0 + ret.x1) / 2, cz = (ret.z0 + ret.z1) / 2;
      return arr(estado && estado.caixas).filter(function (c) {
        if (!c || c.tipo !== "parede" || c.arco) return false;
        var emX = Math.abs(Math.cos(num(c.rotY, 0))) > 0.7, L = num(c.comprimento, 0) / 2, T = num(c.espessura, 0) / 2;
        var ox = Math.min(c.cx + (emX ? L : T), ret.x1) - Math.max(c.cx - (emX ? L : T), ret.x0);
        var oz = Math.min(c.cz + (emX ? T : L), ret.z1) - Math.max(c.cz - (emX ? T : L), ret.z0);
        if (emX) return ox > 0.05 && c.cz > ret.z0 - 0.15 && c.cz < ret.z1 + 0.15 && (c.cz - cz) * cam.sz < 0;
        return oz > 0.05 && c.cx > ret.x0 - 0.15 && c.cx < ret.x1 + 0.15 && (c.cx - cx) * cam.sx < 0;
      });
    },

    planejarIso: function (o) {
      var p = this.planejar(o); if (!p.ok) return p;
      var ret = normRet(o.ret), cam = this.camaraIso(o.estado, ret, o.olhar), paredes = this.paredesDoFundo(o.estado, ret, cam), piso = p.piso;
      var laje = this.lajeSob(o.estado, ret, Number(o.piso));
      /* a caixa do que aparece: o retângulo, folgado 12 cm SÓ no fundo (a parede encostada na borda entra com a espessura) */
      var min = [ret.x0 - (cam.sx > 0 ? 0.12 : 0), p.base, ret.z0 - (cam.sz > 0 ? 0.12 : 0)], max = [ret.x1 + (cam.sx < 0 ? 0.12 : 0), p.topo, ret.z1 + (cam.sz < 0 ? 0.12 : 0)];
      /* o quadro abraça o que aparece (piso, paredes do fundo, tubos, peças e louças), não a caixa inteira: pelos 8 cantos
         dela sobrava papel em branco em cima e de um lado, e a coluna de texto ficava longe do desenho */
      var caixa = { x0: min[0], x1: max[0], z0: min[2], z1: max[2] }, dentro = this.naAltura(this.pecasNoRet(o.R, caixa), p.base, p.topo);
      var us = [], vs = [];
      function cabe(x, y, z, folga) { var q = { x: x, y: clamp(y, min[1], max[1]), z: z }, u = cam.x(q), v = cam.y(q); us.push(u - folga, u + folga); vs.push(v - folga, v + folga); }
      function caixaCabe(x0, x1, y0, y1, z0, z1) { [x0, x1].forEach(function (x) { [y0, y1].forEach(function (y) { [z0, z1].forEach(function (z) { cabe(clamp(x, min[0], max[0]), y, clamp(z, min[2], max[2]), 0); }); }); }); }
      caixaCabe(min[0], max[0], min[1], piso, min[2], max[2]);
      paredes.forEach(function (w) {
        var emX = Math.abs(Math.cos(num(w.rotY, 0))) > 0.7, T = num(w.espessura, 0) / 2, L = num(w.comprimento, 0) / 2;
        caixaCabe(w.cx - (emX ? L : T), w.cx + (emX ? L : T), piso, p.topo, w.cz - (emX ? T : L), w.cz + (emX ? T : L));
      });
      dentro.trechos.forEach(function (t) { cabe(t.a.x, t.a.y, t.a.z, 0.08); cabe(t.b.x, t.b.y, t.b.z, 0.08); });
      dentro.pecas.forEach(function (q) { cabe(q.p.x, q.p.y, q.p.z, 0.1); });
      this.loucasNoRet(o.loucas, caixa).forEach(function (l) { caixaCabe(l.x0, l.x1, l.y0, l.y1, l.z0, l.z1); });
      var rc = { x0: r4(Math.min.apply(null, us) - 0.02), y0: r4(Math.min.apply(null, vs) - 0.02), x1: r4(Math.max.apply(null, us) + 0.02), y1: r4(Math.max.apply(null, vs) + 0.02) };
      var escala = this.escalaDe(o.escala, rc.x1 - rc.x0, rc.y1 - rc.y0);
      var frenteX = cam.sx > 0 ? ret.x1 : ret.x0, frenteZ = cam.sz > 0 ? ret.z1 : ret.z0, meio = { x: (ret.x0 + ret.x1) / 2, z: (ret.z0 + ret.z1) / 2 };
      var amb = o.acabamento ? o.acabamento(meio) : null;
      function pt(x, y, z) { var q = { x: x, y: y, z: z }; return [cam.x(q), cam.y(q)]; }
      var iso = { arquitetura: function (por) {
        if (paredes.length) {
          var c = paredes[0], emX = Math.abs(Math.cos(num(c.rotY, 0))) > 0.7, T = num(c.espessura, 0) / 2, L = num(c.comprimento, 0) / 2;
          var a = emX ? Math.max(c.cx - L, ret.x0) : Math.max(c.cz - L, ret.z0), b = emX ? Math.min(c.cx + L, ret.x1) : Math.min(c.cz + L, ret.z1);
          var pts = [];
          [0.85, 0.65, 0.45].forEach(function (h) {
            [0.3, 0.6, 0.45, 0.15, 0.85, 0.06, 0.94].forEach(function (f) { var s = a + (b - a) * f, y = piso + (p.topo - piso) * h; pts.push(emX ? pt(s, y, c.cz + cam.sz * T) : pt(c.cx + cam.sx * T, y, s)); });
          });
          por("edit:" + c.id, "PAREDE", pts);
        }
        var fx = [0.25, 0.4, 0.6, 0.75, 0.12, 0.88];
        if (amb && txt(amb.acabPiso)) por("piso", "PISO ACABADO", fx.map(function (f) { return pt(ret.x0 + (ret.x1 - ret.x0) * f, piso, frenteZ - cam.sz * (ret.z1 - ret.z0) * 0.12); }));
        if (laje) por("edit:" + laje.id, laje.contrapiso ? "CONTRAPISO" : "LAJE", fx.map(function (f) { return pt(ret.x0 + (ret.x1 - ret.x0) * f, piso - 0.06, frenteZ); }));
      } };
      var alvos = this.alvos({ estado: o.estado, linha: p.linha, V: cam, iso: iso, recorte: rc, escala: escala, dentro: dentro, piso: piso, laje: laje, fichaDe: o.fichaDe, ret: caixa, topo: p.topo, base: p.base, loucas: o.loucas });
      var col = this.colunas(alvos.chamadas, rc, escala);
      p.recorte = rc; p.escala = escala; p.chamadas = col.chamadas; p.pecas = alvos.pecas; p.cotaH = null;
      p.iso = { sx: cam.sx, sz: cam.sz, V: cam.V, R: cam.R, U: cam.U, min: min.map(r4), max: max.map(r4), paredes: paredes.map(function (c) { return c.id; }) };
      return p;
    },

    /* o que sobra entre a base e o topo do detalhe: o isométrico corta em 3D (o quadro do papel não corta nada) */
    naAltura: function (dentro, base, topo) {
      var out = { trechos: [], pecas: dentro.pecas.filter(function (q) { return q.p.y >= base - E && q.p.y <= topo + E; }) };
      dentro.trechos.forEach(function (s) {
        var ya = s.a.y, yb = s.b.y, lo = Math.min(ya, yb), hi = Math.max(ya, yb);
        if (hi < base || lo > topo) return;
        function corta(p, q) { var y = clamp(p.y, base, topo); if (y === p.y) return p; var f = (y - p.y) / (q.y - p.y); return { x: p.x + (q.x - p.x) * f, y: y, z: p.z + (q.z - p.z) * f }; }
        var a = corta(s.a, s.b), b = corta(s.b, s.a);
        out.trechos.push({ t: s.t, a: a, b: b, lx: Math.abs(b.x - a.x), lz: Math.abs(b.z - a.z), ly: Math.abs(b.y - a.y), vertical: s.vertical });
      });
      return out;
    },

    /* dois retângulos são "o mesmo"? (quanto se sobrepõem ÷ a união) */
    mesmoRet: function (a, b) {
      if (!a || !b) return false;
      var A = normRet(a), B = normRet(b), i = Math.max(0, Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0)) * Math.max(0, Math.min(A.z1, B.z1) - Math.max(A.z0, B.z0));
      var u = (A.x1 - A.x0) * (A.z1 - A.z0) + (B.x1 - B.x0) * (B.z1 - B.z0) - i;
      return u > 0 && i / u > 0.7;
    },

    /* as louças cujo lugar cai no retângulo (5 cm de sobra: a que só encosta não conta) */
    loucasNoRet: function (loucas, ret) {
      return arr(loucas).filter(function (l) { return l && Math.min(l.x1, ret.x1) - Math.max(l.x0, ret.x0) > 0.05 && Math.min(l.z1, ret.z1) - Math.max(l.z0, ret.z0) > 0.05; });
    },

    /* o material como a prancha escreve; sem o dado no modelo, nada (nunca inventar série) */
    materialDe: function (m) {
      if (!m) return "";
      var curto = { pvc_esgoto: "PVC N", pvc_serie_r: "PVC R", pvc_soldavel: "PVC SOLDÁVEL", pvc_descarga: "PVC DE DESCARGA", pvc_esgoto_enterrado: "PVC ENTERRADO", ppr: "PPR", cpvc: "CPVC", cobre: "COBRE" }[m];
      if (curto) return curto;
      var BI = dep("BimInst", "./biminst.js"), M = BI && BI.MATERIAIS ? BI.MATERIAIS[m] : null;
      return M ? txt(M.nome).replace(/\s*\(.*$/, "").toUpperCase() : "";
    },

    /* o nome de mercado da peça: TUBO PVC N Ø100MM · JOELHO 90° PVC N Ø100MM · CAIXA SIFONADA 100 × 100 × 50MM.
       `papel` = "tubo" | "conexao" | "peca" | …; `titulo` = o da ficha; `nomeTubo` = TUBO, PROLONGAMENTO ou SAÍDA */
    nomeChamada: function (o2, papel, titulo, nomeTubo) {
      var dn = txt(o2.dn).replace(/x/g, " × ") + (o2.dn2 ? " × " + o2.dn2 : ""), base = txt(titulo), tam = "";
      if (o2.dn && o2.dn !== "-" && base.slice(-dn.length) === dn) {
        base = base.slice(0, base.length - dn.length).replace(/\s*DN\s*$/, "").replace(/\s+$/, "");
        tam = (papel === "peca" && /×/.test(dn) ? "" : "Ø") + dn + "MM";
      }
      if (papel === "tubo") base = nomeTubo || "TUBO";
      var mat = papel === "tubo" || papel === "conexao" ? this.materialDe(o2.material) : "";
      return [base.toUpperCase(), mat, tam].filter(function (p) { return !!p; }).join(" ");
    },

    /* TUBO, PROLONGAMENTO (o em pé que sobe até ralo, caixa ou vaso) ou SAÍDA (o que continua para fora do desenho) */
    nomeDoTubo: function (s, o, V) {
      var t = s.t, a = t.p1, b = t.p2, alto = a.y >= b.y ? a : b, rc = o.recorte;
      if (s.vertical) {
        var sobe = o.dentro.pecas.some(function (q) {
          if (!/^(ralo|caixa_sifonada|caixa_seca)/.test(txt(q.o.peca))) return false;
          return Math.abs(q.p.x - alto.x) < 0.2 && Math.abs(q.p.z - alto.z) < 0.2 && q.p.y >= alto.y - 0.1 && q.p.y - alto.y < 0.45;
        }) || arr(o.loucas).some(function (l) {
          return alto.x > l.x0 - 0.1 && alto.x < l.x1 + 0.1 && alto.z > l.z0 - 0.1 && alto.z < l.z1 + 0.1 && alto.y > o.piso - 0.25 && alto.y < o.piso + 0.1 && l.y0 < o.piso + 0.3;
        });
        if (sobe) return "PROLONGAMENTO";
      }
      var fora = [a, b].some(function (p) {
        if (o.ret && o.iso) return p.y > o.topo + 0.01 || p.y < o.base - 0.01 || !pontoNoRet(p, { x0: o.ret.x0 - 0.01, x1: o.ret.x1 + 0.01, z0: o.ret.z0 - 0.01, z1: o.ret.z1 + 0.01 });   /* isométrico: o quadro não corta; quem corta é a caixa */
        var x = V.x(p), y = V.y(p); return x < rc.x0 - 0.01 || x > rc.x1 + 0.01 || y < rc.y0 - 0.01 || y > rc.y1 + 0.01;
      });
      return fora && !o.semSaida ? "SAÍDA" : "TUBO";   /* o isométrico paramétrico diz TUBO: "saída" não é nome de catálogo e repetia a chamada do mesmo tubo */
    },

    /* ------------------------------------------------------------ QUEM APARECE NO DESENHO
     * Cada peça vira a sua silhueta na vista (tubo = cápsula, conexão e peça = disco, louça = retângulo) com a face mais
     * perto do olho (prof menor = mais perto). Ponto coberto por outra silhueta mais perto não serve de chamada. */
    silhuetas: function (dentro, loucas, V) {
      var out = [];
      dentro.trechos.forEach(function (s) {
        var r = raioDe(s.t.dn);
        out.push({ id: s.t.id, tubo: true, r: r, ax: V.x(s.a), ay: V.y(s.a), ap: V.prof(s.a), bx: V.x(s.b), by: V.y(s.b), bp: V.prof(s.b) });
      });
      dentro.pecas.forEach(function (q) {
        var p = { x: q.p.x, y: q.p.y, z: q.p.z }; if (q.o.corpo && isFinite(+q.o.corpo.base)) p.y = (q.p.y + +q.o.corpo.base) / 2;
        var r = raioDe(q.o.dn) * 1.3;
        out.push({ id: q.o.id, r: r, x: V.x(p), y: V.y(p), prof: V.prof(p) });
        /* caixa sifonada e ralo: o CORPO inteiro (da grelha à base) esconde o que passa atrás. Só com o disco do meio, a luva e o joelho atrás do pé da
           caixa ganhavam chamada apontando para a caixa */
        var c = q.o.corpo, rc = c && +c.diam > 0 ? +c.diam / 2000 : 0;
        if (rc && isFinite(+c.base) && q.p.y - +c.base > 0.02) {
          var a = { x: q.p.x, y: q.p.y, z: q.p.z }, b = { x: q.p.x, y: +c.base, z: q.p.z }, xm = V.x(a), y0 = Math.min(V.y(a), V.y(b)), y1 = Math.max(V.y(a), V.y(b));
          out.push({ id: q.o.id, corpo: true, x0: xm - rc, x1: xm + rc, y0: y0, y1: y1, frente: Math.min(V.prof(a), V.prof(b)) - rc });
        }
      });
      arr(loucas).forEach(function (l) {
        if (l.vazado) return;   /* a pia de cozinha sai transparente no isométrico: o que passa atrás continua visível e com chamada */
        var xs = [], ys = [], ps = [];
        [l.y0, l.y1].forEach(function (y) {
          [[l.x0, l.z0], [l.x0, l.z1], [l.x1, l.z0], [l.x1, l.z1]].forEach(function (c) { var p = { x: c[0], y: y, z: c[1] }; xs.push(V.x(p)); ys.push(V.y(p)); ps.push(V.prof(p)); });
        });
        out.push({ id: l.id, louca: true, x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys), frente: Math.min.apply(null, ps) });
      });
      return out;
    },

    /* o ponto (x,y) com a face à profundidade `frente` está escondido por outra silhueta? `id` = a própria peça */
    coberto: function (sils, x, y, frente, id, semLouca) {
      for (var i = 0; i < sils.length; i++) {
        var s = sils[i]; if (s.id === id) continue;
        if (s.corpo) { if (x > s.x0 && x < s.x1 && y > s.y0 && y < s.y1 && s.frente < frente - 0.004) return true; continue; }
        if (s.louca) { if (!semLouca && x > s.x0 && x < s.x1 && y > s.y0 && y < s.y1 && s.frente < frente - 0.004) return true; continue; }
        if (s.tubo) {
          var dx = s.bx - s.ax, dy = s.by - s.ay, L2 = dx * dx + dy * dy, t = L2 > 1e-8 ? clamp(((x - s.ax) * dx + (y - s.ay) * dy) / L2, 0, 1) : 0;
          var ex = s.ax + dx * t - x, ey = s.ay + dy * t - y;
          var pr = L2 > 1e-8 ? s.ap + (s.bp - s.ap) * t : Math.min(s.ap, s.bp);   /* tubo de topo: vale a boca da frente */
          if (ex * ex + ey * ey < s.r * s.r && pr - s.r < frente - 0.004) return true;
          continue;
        }
        if ((x - s.x) * (x - s.x) + (y - s.y) * (y - s.y) < s.r * s.r && s.prof - s.r < frente - 0.004) return true;
      }
      return false;
    },

    /* entre os pontos candidatos (em ordem de preferência), o 1º visível a 3 mm de papel das outras bolinhas; sem lugar com
       folga, o visível mais afastado; nenhum visível = null (peça escondida não ganha chamada) */
    escolherPonto: function (amostras, sils, id, ja, rc, k) {
      var melhor = null, md = -1, m = 0.001;
      for (var i = 0; i < amostras.length; i++) {
        var a = amostras[i];
        if (a.x < rc.x0 + m || a.x > rc.x1 - m || a.y < rc.y0 + m || a.y > rc.y1 - m) continue;
        if (this.coberto(sils, a.x, a.y, a.frente, id, a.baixo)) continue;
        var d = Infinity;
        for (var j = 0; j < ja.length; j++) d = Math.min(d, Math.sqrt((a.x - ja[j][0]) * (a.x - ja[j][0]) + (a.y - ja[j][1]) * (a.y - ja[j][1])));
        if (d >= 3 * k) return [r4(a.x), r4(a.y)];
        if (d > md) { md = d; melhor = [r4(a.x), r4(a.y)]; }
      }
      return melhor;
    },

    /* o que ganha chamada: uma por nome (tipo + material + Ø + sistema), com o ponto visível onde a linha toca */
    alvos: function (o) {
      var self = this, V = o.V || this.vistaDe(o.linha), rc = o.recorte, out = [], pecas = [], por = {}, ordem = [], ja = [], k = (o.escala || 10) / 1000;
      var sils = this.silhuetas(o.dentro, o.loucas, V), sistemas = {}, variosSis = false;
      /* "mais de um sistema" é o que APARECE: a água escondida atrás do vaso não faz o detalhe de esgoto repetir "ESGOTO" */
      function conta(sis, id, amostras) { if (self.escolherPonto(amostras, sils, id, [], rc, k)) sistemas[sis] = 1; }
      function naFaixa(p) { if (o.iso) return true; var d = V.prof(p); return d >= -o.frente - E && d <= o.linha.prof + E; }
      function visivel(p) { var x = V.x(p), y = V.y(p); return x >= rc.x0 + E && x <= rc.x1 - E && y >= rc.y0 - E && y <= rc.y1 + E && naFaixa(p); }
      function nomeDe(uid, o2, papel, nomeTubo) {
        var f = o.fichaDe ? o.fichaDe(uid) : null;
        if (!f || !f.titulo) return null;
        return { nome: self.nomeChamada(o2, papel, f.titulo, nomeTubo), sis: f.sistema && f.sistema.nome ? f.sistema.nome.toUpperCase() : "" };
      }
      var cands = [];
      function juntar(t, sis, uid, id, amostras, peso) {
        conta(sis, id, amostras);
        cands.push({ t: t, uid: uid, id: id, amostras: amostras, peso: peso });
      }
      /* conexões, peças e acessórios */
      o.dentro.pecas.forEach(function (q) {
        var p = q.p, pv = { x: p.x, y: p.y, z: p.z };
        if (q.o.corpo && isFinite(+q.o.corpo.base)) pv.y = (p.y + +q.o.corpo.base) / 2;
        if (!visivel(pv)) return;
        var papel = q.grupo === "conexoes" ? "conexao" : (q.grupo === "pecas" ? "peca" : "acessorio");
        var uid = "edit:" + q.o.id, t = nomeDe(uid, q.o, papel); if (!t) return;
        var cx = V.x(pv), cy = V.y(pv), r = raioDe(q.o.dn) * 1.3, frente = V.prof(pv) - r, am = [{ x: cx, y: cy, frente: frente }];
        [0.45, 0.8].forEach(function (f) { for (var a = 0; a < 8; a++) am.push({ x: cx + r * f * Math.cos(a * Math.PI / 4), y: cy + r * f * Math.sin(a * Math.PI / 4), frente: frente }); });
        if (pv.y < o.piso - 0.02) am.forEach(function (a) { a.baixo = true; });   /* sob o piso a louça não esconde nada */
        juntar(t, q.o.sistema, uid, q.o.id, am, -V.prof(pv));
      });
      /* tubos: ao longo do pedaço visível, de preferência no meio */
      o.dentro.trechos.forEach(function (s) {
        var m = { x: (s.a.x + s.b.x) / 2, y: (s.a.y + s.b.y) / 2, z: (s.a.z + s.b.z) / 2 };
        var lv = Math.abs(V.x(s.b) - V.x(s.a)) + s.ly;
        if (lv < 0.06 || !naFaixa(m)) return;
        var uid = "edit:" + s.t.id, t = nomeDe(uid, s.t, "tubo", self.nomeDoTubo(s, o, V)); if (!t) return;
        var r = raioDe(s.t.dn), ax = V.x(s.a), ay = V.y(s.a), bx = V.x(s.b), by = V.y(s.b), L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)) || 1;
        var nx = -(by - ay) / L, ny = (bx - ax) / L, am = [];
        [0.5, 0.35, 0.65, 0.22, 0.78, 0.1, 0.9].forEach(function (f) {
          var prof = V.prof(s.a) + (V.prof(s.b) - V.prof(s.a)) * f;
          [0, 0.5, -0.5].forEach(function (d) { am.push({ x: ax + (bx - ax) * f + nx * r * d, y: ay + (by - ay) * f + ny * r * d, frente: prof - r }); });
        });
        if (m.y < o.piso - 0.02) am.forEach(function (a) { a.baixo = true; });
        juntar(t, s.t.sistema, uid, s.t.id, am, lv);
      });
      /* parede, piso acabado e laje: a arquitetura também é explicada, num lugar sem tubo por cima */
      var paredes = o.iso ? [] : this.paredesCortadas(o.estado, o.linha).filter(function (w) { return w.x1 > rc.x0 + 0.01 && w.x0 < rc.x1 - 0.01; });
      function arqPts(uid, texto, pts) {
        var am = pts.map(function (q) { return { x: q[0], y: q[1], frente: 1e9 }; }), p = self.escolherPonto(am, sils, null, ja, rc, k) || [r4(pts[0][0]), r4(pts[0][1])];
        ja.push(p); out.push({ uid: uid, texto: texto, ponto: p });
      }
      function arq(uid, texto, xs, y) { arqPts(uid, texto, xs.map(function (x) { return [x, y]; })); }
      if (o.iso) o.iso.arquitetura(arqPts);
      if (paredes.length) {
        var w = paredes[0], x0 = Math.max(w.x0, rc.x0), x1 = Math.min(w.x1, rc.x1);
        var yTopoW = Math.max(rc.y0, -w.y1), yBaseW = Math.min(rc.y1, -o.piso);
        if (yBaseW > yTopoW) arq("edit:" + w.id, "PAREDE", [(x0 + x1) / 2, x0 + (x1 - x0) * 0.3, x0 + (x1 - x0) * 0.7], yTopoW + (yBaseW - yTopoW) * 0.45);
      }
      var amb = null;
      if (o.acabamento && !o.iso) amb = o.acabamento({ x: (o.ret.x0 + o.ret.x1) / 2, z: (o.ret.z0 + o.ret.z1) / 2 });
      function xsLivres(frac) {
        /* posições na laje que não caem dentro de parede, a partir da fração pedida */
        var xs = [];
        [0, 0.08, -0.08, 0.16, -0.16, 0.24, -0.24, 0.32].forEach(function (d) {
          var x = clamp(rc.x0 + (rc.x1 - rc.x0) * (frac + d), rc.x0 + 0.02, rc.x1 - 0.03);
          if (!paredes.some(function (w) { return x > w.x0 - 0.02 && x < w.x1 + 0.02; })) xs.push(x);
        });
        return xs.length ? xs : [rc.x1 - 0.03];
      }
      if (amb && txt(amb.acabPiso)) arq("piso", "PISO ACABADO", xsLivres(0.22), -o.piso + 0.0015);
      if (o.laje && !o.iso) arq("edit:" + o.laje.id, o.laje.contrapiso ? "CONTRAPISO" : "LAJE", xsLivres(0.72), -o.piso + 0.07);
      variosSis = o.comSistema != null ? !!o.comSistema : Object.keys(sistemas).length > 1;
      cands.forEach(function (c) {
        if (o.omitir && o.omitir[c.t.nome + "|" + c.t.sis]) return;   /* este tubo já vai numa chamada mais completa (nome + aparelho + pressão) */
        var texto = c.t.nome + (variosSis && c.t.sis ? " - " + c.t.sis : "") + (o.sufixo ? o.sufixo(c.uid) : "");   /* sufixo: a altura H da peça, na chamada dela */
        if (!por[texto]) { por[texto] = []; ordem.push(texto); }
        por[texto].push(c);
      });
      ordem.forEach(function (texto) {
        var l = por[texto].sort(function (a, b) { return b.peso - a.peso; });
        for (var i = 0; i < l.length; i++) {
          var p = self.escolherPonto(l[i].amostras, sils, l[i].id, ja, rc, k);
          if (!p) continue;
          ja.push(p); out.push({ uid: l[i].uid, texto: texto, ponto: p }); pecas.push(l[i].uid);
          break;
        }
      });
      return { chamadas: out, pecas: pecas };
    },

    /* quebra o nome em linhas de até ~22 letras, como na prancha: não separa a medida ("100 × 100 × 50MM"), o material ("PVC N") nem o sistema, que perde o traço quando
       abre a linha. No menor número de linhas, fica a divisão mais curta: "PROLONGAMENTO / PVC N Ø50MM", não "PROLONGAMENTO PVC N / Ø50MM". No desenho de várias redes todas
       quebram igual, o nome em cima e o sistema embaixo (o nome pode passar 4 letras do limite) */
    quebrarTexto: function (t, max) {
      /* quem escreve em linhas (a pressão: "Pm …" / "Pju …") fica em linhas */
      if (txt(t).indexOf("\n") >= 0) { var self = this, out = []; txt(t).split("\n").forEach(function (l) { out = out.concat(self.quebrarTexto(l, max)); }); return out; }
      var s = txt(t), i = s.indexOf(" - "), sis = i > 0 ? s.slice(i + 3) : "";
      function cola(p) { return p.replace(/ /g, "\u0001"); }
      s = (i > 0 ? s.slice(0, i) : s).replace(/ × /g, cola).replace(/PVC (N|R|SOLDÁVEL|DE DESCARGA|ENTERRADO)(?= |$)/, cola);
      var pal = s.split(" ").concat(sis ? [cola("- " + sis)] : []);
      function dividir(m) {
        var linhas = [], cur = "";
        pal.forEach(function (p) {
          if (cur && (cur + " " + p).length > m) { linhas.push(cur); cur = p.replace(/^-\u0001/, ""); }
          else cur = cur ? cur + " " + p : p;
        });
        return cur ? linhas.concat([cur]) : linhas;
      }
      function maior(l) { return l.reduce(function (v, x) { return Math.max(v, x.length); }, 0); }
      max = max || 22;
      if (sis && txt(t).length > max && i <= max + 4) return [txt(t).slice(0, i), sis];
      var best = dividir(max), g;
      for (var m = max - 1; m > 3 && (g = dividir(m)).length === best.length; m--) if (maior(g) < maior(best)) best = g;
      return best.map(function (l) { return l.replace(/\u0001/g, " "); });
    },

    /* a caixa de um texto de chamada (vista), a partir de x/y (linha de base da 1ª linha) */
    caixaTexto: function (c, escala) {
      var k = escala / 1000, h = H_TEXTO * k, ls = txt(c.texto).split("\n"), w = 0;
      ls.forEach(function (l) { w = Math.max(w, larguraLinha(l, h)); });
      var x0 = c.lado === "esq" ? c.x - w : c.x;
      return { x0: x0, x1: x0 + w, y0: c.y - h, y1: c.y + (ls.length - 1) * h * 1.45 + h * 0.2 };
    },

    /* o traçado da linha de chamada (vista): o mesmo do js/bimanot.js svgTexto */
    caminho: function (c, escala) {
      var k = escala / 1000, h = H_TEXTO * k, cx = this.caixaTexto(c, escala), des = 2 * k;
      var a = [c.lado === "esq" ? cx.x1 + des : cx.x0 - des, c.y - h * 0.35], p = c.ponto;
      var cot = c.cot === "d" ? [a[0] + (c.lado === "esq" ? 1 : -1) * 3 * k, a[1]] : [p[0], a[1]];
      return [a, cot, [p[0], p[1]]];
    },

    cruzam: function (A, B) {
      function o(p, q, r) { var v = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return v > 1e-12 ? 1 : v < -1e-12 ? -1 : 0; }
      function seg(a, b, c, d) { return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; }
      for (var i = 0; i + 1 < A.length; i++) for (var j = 0; j + 1 < B.length; j++) if (seg(A[i], A[i + 1], B[j], B[j + 1])) return true;
      return false;
    },

    /* a linha passa por cima de um texto? */
    cortaCaixa: function (P, cx) {
      for (var i = 0; i + 1 < P.length; i++) {
        for (var s = 0; s <= 40; s++) {
          var x = P[i][0] + (P[i + 1][0] - P[i][0]) * s / 40, y = P[i][1] + (P[i + 1][1] - P[i][1]) * s / 40;
          if (x > cx.x0 + 1e-6 && x < cx.x1 - 1e-6 && y > cx.y0 + 1e-6 && y < cx.y1 - 1e-6) return true;
        }
      }
      return false;
    },

    /* duas linhas correndo uma por cima da outra (mesma reta): o olho não sabe qual vai aonde */
    sobrepoe: function (A, B, tol) {
      for (var i = 0; i + 1 < A.length; i++) for (var j = 0; j + 1 < B.length; j++) {
        var a = A[i], b = A[i + 1], c = B[j], d = B[j + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
        if (L < tol) continue;
        var ux = dx / L, uy = dy / L;
        if (Math.abs((c[0] - a[0]) * uy - (c[1] - a[1]) * ux) > tol || Math.abs((d[0] - a[0]) * uy - (d[1] - a[1]) * ux) > tol) continue;
        var t0 = (c[0] - a[0]) * ux + (c[1] - a[1]) * uy, t1 = (d[0] - a[0]) * ux + (d[1] - a[1]) * uy;
        if (Math.min(L, Math.max(t0, t1)) - Math.max(0, Math.min(t0, t1)) > 2 * tol) return true;
      }
      return false;
    },

    /* a linha passa por cima da bolinha de outra peça? */
    pertoDe: function (P, q, dist) {
      for (var i = 0; i + 1 < P.length; i++) {
        var a = P[i], dx = P[i + 1][0] - a[0], dy = P[i + 1][1] - a[1], L2 = dx * dx + dy * dy;
        var t = L2 > 0 ? clamp(((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2, 0, 1) : 0;
        var ex = a[0] + dx * t - q[0], ey = a[1] + dy * t - q[1];
        if (Math.sqrt(ex * ex + ey * ey) < dist) return true;
      }
      return false;
    },

    /* DUAS COLUNAS fora do desenho. Cada texto fica o mais perto possível da altura da peça dele, sem texto sobre texto e sem linha cruzando.
     * ⚠ Até 24/12/2026 a ordem era a altura da peça e uma troca de pares olhava só o CRUZAMENTO: no isométrico a "luva" de baixo foi parar no alto
     *   da coluna e a "saída" de cima foi parar embaixo, com a linha atravessando a bacia inteira. O comprimento da linha agora entra na conta:
     *   a perna que sai da altura do texto custa 1 por mm de papel; linha que cruza outra, passa em cima de texto ou da bolinha de outra peça custa mais */
    /* obst (opcional, só o isométrico): [{a:[x,y], b:[x,y], r}] — tubos e textos que a linha de chamada não deve cruzar nem percorrer por cima */
    colunas: function (alvos, rc, escala, obst) {
      if (!alvos.length) return { chamadas: [], larguraEsq: 0, larguraDir: 0, custo: 0, contas: 0 };   /* sem chamada nenhuma a busca sorteava de uma lista vazia e quebrava */
      var self = this, k = escala / 1000, h = H_TEXTO * k, gap = 1.6 * k, meio = (rc.x0 + rc.x1) / 2, meiaLarg = Math.max(1e-6, (rc.x1 - rc.x0) / 2), lim = rc.y1 + 8 * k;
      /* a coluna que não cabe na altura do desenho alarga o texto (menos linhas por nome): com 40 nomes de três linhas a coluna passava 40 % do desenho, e a linha de quem
         sobrava atravessava tudo */
      function empilhado(letras) { var v = 0; alvos.forEach(function (a) { v += h * 1.45 * self.quebrarTexto(a.texto, letras).length + gap; }); return v / 2; }
      var letras = 22; [28, 34].forEach(function (q) { if (empilhado(letras) > 0.9 * (rc.y1 - rc.y0)) letras = q; });
      var todos = alvos.map(function (a) {
        var linhas = self.quebrarTexto(a.texto, letras), w = 0;
        linhas.forEach(function (l) { w = Math.max(w, larguraLinha(l, h)); });
        return { c: { uid: a.uid, texto: linhas.join("\n"), ponto: [a.ponto[0], a.ponto[1]], lado: a.ponto[0] < meio ? "esq" : "dir", x: 0, y: 0, cot: "o" },
          w: w, n: linhas.length, alt: h * 1.45 * linhas.length };
      });
      /* o texto e os dois trechos da linha, no lugar atual: a mesma conta de caixaTexto/caminho, em números soltos (a busca confere milhares de pares) */
      function lugar(t) {
        var c = t.c, s = c.lado === "esq" ? 1 : -1;
        c.x = s > 0 ? rc.x0 - 8 * k : rc.x1 + 8 * k;
        t.ax = c.x + s * 2 * k; t.ay = c.y - h * 0.35; t.px = c.ponto[0]; t.py = c.ponto[1]; t.bx = c.cot === "d" ? t.ax + s * 3 * k : t.px;
        t.x0 = s > 0 ? c.x - t.w : c.x; t.x1 = t.x0 + t.w; t.y0 = c.y - h; t.y1 = c.y + (t.n - 1) * h * 1.45 + h * 0.2;
        t.cy0 = Math.min(t.y0, t.py); t.cy1 = Math.max(t.y1, t.py); t.cx0 = Math.min(t.x0, t.px); t.cx1 = Math.max(t.x1, t.px);
      }
      function lado(ax, ay, bx, by, cx, cy) { var v = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); return v > 1e-12 ? 1 : v < -1e-12 ? -1 : 0; }
      /* dois trechos que se cruzam, ou que correm um por cima do outro */
      function trechos(ax, ay, bx, by, cx, cy, dx, dy) {
        if (Math.max(ax, bx) < Math.min(cx, dx) - k || Math.max(cx, dx) < Math.min(ax, bx) - k || Math.max(ay, by) < Math.min(cy, dy) - k || Math.max(cy, dy) < Math.min(ay, by) - k) return false;
        if (lado(ax, ay, bx, by, cx, cy) * lado(ax, ay, bx, by, dx, dy) < 0 && lado(cx, cy, dx, dy, ax, ay) * lado(cx, cy, dx, dy, bx, by) < 0) return true;
        var ex = bx - ax, ey = by - ay, L = Math.sqrt(ex * ex + ey * ey), tol = 0.5 * k; if (L < tol) return false;
        ex /= L; ey /= L;
        if (Math.abs((cx - ax) * ey - (cy - ay) * ex) > tol || Math.abs((dx - ax) * ey - (dy - ay) * ex) > tol) return false;
        var t0 = (cx - ax) * ex + (cy - ay) * ey, t1 = (dx - ax) * ex + (dy - ay) * ey;
        return Math.min(L, Math.max(t0, t1)) - Math.max(0, Math.min(t0, t1)) > 2 * tol;
      }
      function naCaixa(ax, ay, bx, by, t) {
        var u0 = 0, u1 = 1, dx = bx - ax, dy = by - ay, p = [-dx, dx, -dy, dy], q = [ax - t.x0, t.x1 - ax, ay - t.y0, t.y1 - ay];
        for (var i = 0; i < 4; i++) {
          if (Math.abs(p[i]) < 1e-12) { if (q[i] <= 0) return false; }
          else { var r = q[i] / p[i]; if (p[i] < 0) { if (r > u1) return false; if (r > u0) u0 = r; } else { if (r < u0) return false; if (r < u1) u1 = r; } }
        }
        return u1 - u0 > 1e-9;
      }
      function noPonto(ax, ay, bx, by, x, y) {
        var dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, f = L2 > 0 ? clamp(((x - ax) * dx + (y - ay) * dy) / L2, 0, 1) : 0, ex = ax + dx * f - x, ey = ay + dy * f - y;
        return ex * ex + ey * ey < 1.96 * k * k;
      }
      /* quanto duas chamadas se atrapalham (0 = limpas) */
      function par(a, b) {
        if (a.cy1 < b.cy0 - 2 * k || b.cy1 < a.cy0 - 2 * k || a.cx1 < b.cx0 - 2 * k || b.cx1 < a.cx0 - 2 * k) return 0;
        var pen = 0;
        if (trechos(a.ax, a.ay, a.bx, a.ay, b.ax, b.ay, b.bx, b.ay) || trechos(a.ax, a.ay, a.bx, a.ay, b.bx, b.ay, b.px, b.py) ||
            trechos(a.bx, a.ay, a.px, a.py, b.ax, b.ay, b.bx, b.ay) || trechos(a.bx, a.ay, a.px, a.py, b.bx, b.ay, b.px, b.py)) pen += 200;
        if (naCaixa(a.ax, a.ay, a.bx, a.ay, b) || naCaixa(a.bx, a.ay, a.px, a.py, b) || naCaixa(b.ax, b.ay, b.bx, b.ay, a) || naCaixa(b.bx, b.ay, b.px, b.py, a)) pen += 200;
        if (a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0) pen += 1000;
        if (noPonto(a.ax, a.ay, a.bx, a.ay, b.px, b.py) || noPonto(a.bx, a.ay, a.px, a.py, b.px, b.py)) pen += 60;
        if (noPonto(b.ax, b.ay, b.bx, b.ay, a.px, a.py) || noPonto(b.bx, b.ay, b.px, b.py, a.px, a.py)) pen += 60;
        return pen;
      }
      /* chamada que passa do meio para o lado mais longe custa meio milímetro por milímetro a mais: só vai se for para não cruzar */
      /* o trecho da linha de chamada atravessa o obstáculo, ou corre por cima dele (dentro da largura do tubo)? */
      function noObst(ax, ay, bx, by, o) {
        var cx = o.a[0], cy = o.a[1], dx = o.b[0], dy = o.b[1], tol = (o.r || 0) + 0.5 * k;
        if (Math.max(ax, bx) < Math.min(cx, dx) - tol || Math.max(cx, dx) < Math.min(ax, bx) - tol || Math.max(ay, by) < Math.min(cy, dy) - tol || Math.max(cy, dy) < Math.min(ay, by) - tol) return false;
        if (lado(ax, ay, bx, by, cx, cy) * lado(ax, ay, bx, by, dx, dy) < 0 && lado(cx, cy, dx, dy, ax, ay) * lado(cx, cy, dx, dy, bx, by) < 0) return true;
        var ex = bx - ax, ey = by - ay, L = Math.sqrt(ex * ex + ey * ey); if (L < tol) return false;
        ex /= L; ey /= L;
        if (Math.abs((cx - ax) * ey - (cy - ay) * ex) > tol || Math.abs((dx - ax) * ey - (dy - ay) * ex) > tol) return false;
        var t0 = (cx - ax) * ex + (cy - ay) * ey, t1 = (dx - ax) * ex + (dy - ay) * ey;
        return Math.min(L, Math.max(t0, t1)) - Math.max(0, Math.min(t0, t1)) > 2 * tol;
      }
      function cruzaObst(t) {
        var v = 0;
        for (var i = 0; i < obst.length; i++) if (noObst(t.ax, t.ay, t.bx, t.ay, obst[i]) || noObst(t.bx, t.ay, t.px, t.py, obst[i])) v += 150;
        return v;
      }
      function proprio(t) { return Math.abs(t.ay - t.py) / k + (t.c.cot === "d" ? 40 : 0) + Math.max(0, t.c.lado === "esq" ? t.px - meio : meio - t.px) * 0.5 / k + (obst ? cruzaObst(t) : 0); }
      function custoDe(t) { var v = proprio(t); for (var i = 0; i < todos.length; i++) if (todos[i] !== t) v += par(t, todos[i]); return v; }
      function total() { var v = 0; for (var i = 0; i < todos.length; i++) { v += proprio(todos[i]); for (var j = i + 1; j < todos.length; j++) v += par(todos[i], todos[j]); } return v; }
      /* as alturas de uma coluna numa dada ordem: cada texto na altura da peça; os que se encostariam andam juntos, metade para cada lado */
      function assentar(l) {
        var b = [], d = 0, desl = [], i, n = 0;
        for (i = 0; i < l.length; i++) {
          desl.push(d); b.push([l[i].c.ponto[1] + h * 0.35 - d, 1]); d += l[i].alt + gap;
          while (b.length > 1 && b[b.length - 2][0] / b[b.length - 2][1] > b[b.length - 1][0] / b[b.length - 1][1]) { var u = b.pop(); b[b.length - 1][0] += u[0]; b[b.length - 1][1] += u[1]; }
        }
        var zMax = lim - (d - gap), zMin = Math.min(rc.y0 + h, zMax);
        b.forEach(function (g) { var z = clamp(g[0] / g[1], zMin, zMax); for (var q = 0; q < g[1]; q++, n++) { l[n].c.y = z + desl[n]; lugar(l[n]); } });
      }
      var cols = { esq: [], dir: [] }, max = Math.ceil(todos.length / 2) + 1;
      todos.forEach(function (t) { cols[t.c.lado].push(t); });
      /* equilíbrio: uma coluna com muito mais que a outra passa os do meio para o outro lado */
      ["esq", "dir"].forEach(function (L) {
        var outro = L === "esq" ? "dir" : "esq";
        while (cols[L].length > max) {
          cols[L].sort(function (a, b) { return Math.abs(a.c.ponto[0] - meio) - Math.abs(b.c.ponto[0] - meio); });
          var t = cols[L].shift(); t.c.lado = outro; cols[outro].push(t);
        }
      });
      ["esq", "dir"].forEach(function (L) { cols[L].sort(function (a, b) { return a.c.ponto[1] - b.c.ponto[1] || a.c.ponto[0] - b.c.ponto[0]; }); assentar(cols[L]); });
      /* BUSCA POR TÊMPERA: troca duas chamadas, muda uma de lugar, de coluna ou de cotovelo; aceita piorar um pouco no começo e quase nada no fim, e guarda a melhor arrumação
         que viu. Melhorar sempre, uma de cada vez, parava com linha cruzada nas folhas de mais de 20 textos: desfazer um cruzamento pede mexer em duas ou três ao mesmo tempo.
         O acaso tem semente fixa: o mesmo desenho dá sempre a mesma arrumação. */
      var N = todos.length, M = [], pro = [], muda = [], semente = 20271, contas = 0, i, j;
      function acaso(n) { semente = (semente * 16807) % 2147483647; return n ? semente % n : semente / 2147483647; }
      for (i = 0; i < N; i++) { todos[i].i = i; muda[i] = false; }
      /* refaz a tabela de pares do lugar atual; devolve quantos pares ainda se cruzam ou se encostam */
      function medir() {
        var ruins = 0;
        for (i = 0; i < N; i++) { pro[i] = proprio(todos[i]); todos[i].ladoV = todos[i].c.lado; todos[i].cotV = todos[i].c.cot; for (j = 0; j < N; j++) { M[i * N + j] = i === j ? 0 : par(todos[i], todos[j]); if (j > i && M[i * N + j] >= 200) ruins++; } }
        return ruins;
      }
      function foto() { return { esq: cols.esq.slice(), dir: cols.dir.slice(), cot: todos.map(function (t) { return t.c.cot; }) }; }
      function montar(f) { ["esq", "dir"].forEach(function (L) { cols[L] = f[L].slice(); cols[L].forEach(function (t) { t.c.lado = L; t.c.cot = f.cot[t.i]; }); assentar(cols[L]); }); }
      /* a diferença de custo de uma arrumação nova das colunas dadas; só reconta os pares de quem saiu do lugar */
      function experimentar(listas) {
        var antes = [], mex = [], cand = [], d = 0, a, b, t, v;
        listas.forEach(function (l) { l.forEach(function (t) { antes.push([t, t.c.y, t.ladoV, t.cotV]); }); assentar(l); });
        antes.forEach(function (q) { var t = q[0]; if (Math.abs(t.c.y - q[1]) > 1e-9 || t.c.lado !== q[2] || t.c.cot !== q[3]) { mex.push(t); muda[t.i] = true; } });
        for (a = 0; a < mex.length; a++) {
          t = mex[a]; v = proprio(t); d += v - pro[t.i]; cand.push(t.i, -1, v);
          for (b = 0; b < N; b++) { if (b === t.i || (muda[b] && b < t.i)) continue; v = par(t, todos[b]); d += v - M[t.i * N + b]; cand.push(t.i, b, v); }
        }
        mex.forEach(function (t) { muda[t.i] = false; }); contas++;
        return { d: d, cand: cand, mex: mex };
      }
      function aceitar(e) {
        for (var q = 0; q < e.cand.length; q += 3) { var x = e.cand[q], y = e.cand[q + 1], v = e.cand[q + 2]; if (y < 0) pro[x] = v; else { M[x * N + y] = v; M[y * N + x] = v; } }
        e.mex.forEach(function (t) { t.ladoV = t.c.lado; t.cotV = t.c.cot; });
      }
      /* sempre duas rodadas (com uma só, um desenho de 12 nomes às vezes ficava com chamada no lado longe); sobrou linha cruzada: até quatro */
      function outraRodada() { montar(foi); if (!medir() && rodada > 1) return false; agora = melhor; volta = 0; rodada++; return true; }
      function encaixar(l, t) { var n = 0; while (n < l.length && l[n].c.ponto[1] < t.c.ponto[1]) n++; l.splice(clamp(n + acaso(5) - 2, 0, l.length), 0, t); }
      medir();
      var agora = total(), melhor = agora, foi = foto(), voltas = N < (obst ? 1 : 3) ? 0 : Math.min(14000, Math.max(8000, 380 * N));
      for (var volta = 0, rodada = 1; volta < voltas || (rodada < 4 && outraRodada()); volta++) {
        var temp = 90 * Math.pow(0.012, volta / voltas), t = todos[acaso(N)], L = t.c.lado, O = L === "esq" ? "dir" : "esq", de = cols[L], pos = de.indexOf(t), modo = acaso(10), nova = de.slice(), outra = null, para;
        if (modo < 4) { para = clamp(pos + (acaso(2) ? 1 : -1) * (1 + acaso(3)), 0, de.length - 1); if (para === pos) continue; nova[pos] = de[para]; nova[para] = t; }
        else if (modo < 7) { para = acaso(de.length); if (para === pos) continue; nova.splice(pos, 1); nova.splice(para, 0, t); }
        else if (modo < 8) t.c.cot = t.c.cot === "o" ? "d" : "o";
        else {
          /* passa para a outra coluna; na metade das vezes TROCANDO com uma de lá (duas peças vizinhas, cada uma chamada para o lado errado, só se desembaraçam juntas) */
          var u = modo === 9 && cols[O].length ? cols[O][acaso(cols[O].length)] : null;
          if (Math.abs(t.c.ponto[0] - meio) > 0.5 * meiaLarg || (u ? Math.abs(u.c.ponto[0] - meio) > 0.5 * meiaLarg : cols[O].length >= max)) continue;
          outra = cols[O].slice(); nova.splice(pos, 1); if (u) outra.splice(outra.indexOf(u), 1);
          encaixar(outra, t); t.c.lado = O; if (u) { encaixar(nova, u); u.c.lado = L; }
        }
        var ex = experimentar(outra ? [nova, outra] : [nova]);
        if (ex.d <= 0 || acaso() < Math.exp(-ex.d / temp)) {
          aceitar(ex); cols[L] = nova; if (outra) cols[O] = outra; agora += ex.d;
          if (agora < melhor - 0.01) { melhor = agora; foi = foto(); }
        } else { t.c.lado = t.ladoV; t.c.cot = t.cotV; if (outra) cols[O].forEach(function (q) { q.c.lado = O; }); assentar(de); if (outra) assentar(cols[O]); }
      }
      montar(foi);
      var larg = { esq: 0, dir: 0 };
      ["esq", "dir"].forEach(function (L) { cols[L].forEach(function (t) { t.c.x = r4(t.c.x); t.c.y = r4(t.c.y); larg[L] = Math.max(larg[L], t.w + 8 * k); }); });
      function soC(t) { return t.c; }
      return { chamadas: cols.esq.map(soC).concat(cols.dir.map(soC)), larguraEsq: larg.esq, larguraDir: larg.dir, custo: Math.round(melhor), contas: contas };
    },

    /* ------------------------------------------------------------ O QUE VAI POR CIMA DO DESENHO
     * o = { cortes (já recortados, js/bimmodelovista.js recortar), recorte, escala, estado, linha, piso, acabado:bool, estilos (p6 por chave) } */
    elementos: function (o) {
      var k = o.escala / 1000, rc = o.recorte, out = { quebras: [], pontas: [], faixa: [], camadas: [], bordas: [] };
      var EB = 1e-5;
      /* piso/laje e o resto (parede, pilar) quebram cada um por si: juntos, o zigue-zague da lateral caía no meio da parede */
      var iv = {}, tubos = [];
      ["topo", "base", "esq", "dir"].forEach(function (l) { iv[l] = { piso: [], resto: [] }; });
      arr(o.cortes).forEach(function (c) {
        if (!c || !c.fechado) return;
        var t = txt(c.t || c.ifc), arq = /WALL|SLAB|COLUMN|BEAM|ROOF/i.test(t), tubo = /PIPESEGMENT/i.test(t) && /\|inst:/.test(txt(c.k));
        if (!arq && !tubo) return;
        if (!c.semContorno) return;
        for (var i = 0; i < c.pts.length; i++) {
          var a = c.pts[i], b = c.pts[(i + 1) % c.pts.length], lado = null, e0, e1;
          if (Math.abs(a[1] - rc.y0) < EB && Math.abs(b[1] - rc.y0) < EB) { lado = "topo"; e0 = Math.min(a[0], b[0]); e1 = Math.max(a[0], b[0]); }
          else if (Math.abs(a[1] - rc.y1) < EB && Math.abs(b[1] - rc.y1) < EB) { lado = "base"; e0 = Math.min(a[0], b[0]); e1 = Math.max(a[0], b[0]); }
          else if (Math.abs(a[0] - rc.x0) < EB && Math.abs(b[0] - rc.x0) < EB) { lado = "esq"; e0 = Math.min(a[1], b[1]); e1 = Math.max(a[1], b[1]); }
          else if (Math.abs(a[0] - rc.x1) < EB && Math.abs(b[0] - rc.x1) < EB) { lado = "dir"; e0 = Math.min(a[1], b[1]); e1 = Math.max(a[1], b[1]); }
          if (!lado || e1 - e0 < 1e-4) continue;
          if (tubo) { tubos.push({ lado: lado, e0: e0, e1: e1, key: c.k, u: c.u }); continue; }
          iv[lado][/SLAB/i.test(t) ? "piso" : "resto"].push([e0, e1]);
        }
      });
      /* uma quebra por trecho contínuo de cada borda */
      ["topo", "base", "esq", "dir"].forEach(function (lado) {
        ["piso", "resto"].forEach(function (g) {
          var l = iv[lado][g].slice().sort(function (a, b) { return a[0] - b[0]; }), j = [];
          l.forEach(function (s) { var u = j[j.length - 1]; if (u && s[0] <= u[1] + 0.004) u[1] = Math.max(u[1], s[1]); else j.push([s[0], s[1]]); });
          j.forEach(function (s) { out.bordas.push({ lado: lado, a: s[0], b: s[1] }); out.quebras.push(DetalheCorte.quebraPontos(lado, s[0], s[1], rc, k)); });
        });
      });
      /* a ponta do tubo que continua: a curva em S com a meia elipse */
      var vistos = {};
      /* o alvo de clique do tubo vem em anéis (fora e dentro): UMA ponta por tubo e borda, a mais larga */
      tubos.sort(function (a, b) { return (b.e1 - b.e0) - (a.e1 - a.e0); });
      tubos.forEach(function (t) {
        var chave = t.lado + "|" + t.u;
        if (vistos[chave]) return; vistos[chave] = 1;
        var larg = t.e1 - t.e0; if (larg > 0.35) return;
        var meio = (t.e0 + t.e1) / 2, h = t.lado === "topo" || t.lado === "base";
        var q = h ? [meio, t.lado === "topo" ? rc.y0 : rc.y1] : [t.lado === "esq" ? rc.x0 : rc.x1, meio];
        var fora = t.lado === "topo" ? [0, -1] : t.lado === "base" ? [0, 1] : t.lado === "esq" ? [-1, 0] : [1, 0];
        var st = (o.estilos || {})[t.key] || {}, cor = o.corDe ? o.corDe(t.u) : null;
        out.pontas.push({ q: q, fora: fora, r: larg / 2, cor: DetalheCorte.corCheia(cor || st.corPreench || "#888888"), u: t.u });
      });
      /* paredes cortadas: camadas e o piso acabado */
      var paredes = o.estado && o.linha ? this.paredesCortadas(o.estado, o.linha) : [];
      var limites = {};
      arr(o.cortes).forEach(function (c) {
        if (!c || !c.fechado || !/WALL/i.test(txt(c.t || c.ifc))) return;
        var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
        c.pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
        paredes.forEach(function (w) {
          var a = Math.max(x0, w.x0), b = Math.min(x1, w.x1);
          if (b - a < 0.02) return;
          var lim = limites[w.id] || (limites[w.id] = { x0: a, x1: b, y0: y0, y1: y1, w: w });
          lim.y0 = Math.min(lim.y0, y0); lim.y1 = Math.max(lim.y1, y1); lim.x0 = Math.min(lim.x0, a); lim.x1 = Math.max(lim.x1, b);
        });
      });
      Object.keys(limites).forEach(function (id) {
        var l = limites[id];
        l.w.camadas.forEach(function (c) {
          var a = Math.max(c.x0, l.x0), b = Math.min(c.x1, l.x1);
          if (b - a < 0.003) return;
          out.camadas.push({ x0: a, x1: b, y0: l.y0, y1: l.y1, nucleo: c.face === "nucleo" });
        });
      });
      if (o.acabado) {
        var piso = -o.piso, esp = 2.2 * k;
        var segs = [];
        arr(o.cortes).forEach(function (c) {
          if (!c || !c.fechado || !/SLAB/i.test(txt(c.t || c.ifc))) return;
          var x0 = Infinity, x1 = -Infinity, y0 = Infinity;
          c.pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); });
          if (Math.abs(y0 - piso) < 0.01) segs.push([x0, x1]);
        });
        segs.sort(function (a, b) { return a[0] - b[0]; });
        segs.forEach(function (s) {
          var partes = [[s[0], s[1]]];
          paredes.forEach(function (w) {
            var nv = [];
            partes.forEach(function (p) {
              if (w.x1 <= p[0] || w.x0 >= p[1]) { nv.push(p); return; }
              if (w.x0 > p[0]) nv.push([p[0], w.x0]);
              if (w.x1 < p[1]) nv.push([w.x1, p[1]]);
            });
            partes = nv;
          });
          partes.forEach(function (p) { if (p[1] - p[0] > 0.01) out.faixa.push({ x0: p[0], x1: p[1], y0: piso, y1: piso + esp }); });
        });
      }
      return out;
    },

    /* a quebra: linha grossa que passa 3 mm de cada lado, com o zigue-zague (um N em pé) no meio */
    quebraPontos: function (lado, a, b, rc, k) {
      var horiz = lado === "topo" || lado === "base", fixo = lado === "topo" ? rc.y0 : lado === "base" ? rc.y1 : lado === "esq" ? rc.x0 : rc.x1;
      var ext = 3 * k, ini = a - ext, fim = b + ext, m = (a + b) / 2;
      var L = fim - ini, c = Math.min(2.0 * k, L * 0.18), v = Math.min(3.0 * k, L * 0.3);
      var pts = [[ini, 0], [m - c, 0], [m - c * 0.35, -v], [m + c * 0.35, v], [m + c, 0], [fim, 0]];
      return pts.map(function (p) { return horiz ? [p[0], fixo + p[1]] : [fixo + p[1], p[0]]; });
    },

    /* a cor do sistema no mesmo brilho do tubo sombreado (js/biminstsombra.js corBase: o canal mais forte a 0,80) */
    corCheia: function (hex) {
      var m = /^#?([0-9a-f]{6})$/i.exec(txt(hex)); if (!m) return "#888888";
      var v = [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4), 16)], mx = Math.max(v[0], v[1], v[2], 1);
      return "#" + v.map(function (c) { var x = Math.min(255, Math.round(c * 0.8 * 255 / mx)).toString(16); return x.length < 2 ? "0" + x : x; }).join("");
    },

    /* a curva em S de uma ponta: caminhos SVG (em coordenadas de vista) */
    pontaSVG: function (p) {
      var f = p.fora, n = [-f[1], f[0]], r = p.r, a = r * 0.75;
      function P(t, s) { return (p.q[0] + n[0] * t + f[0] * s).toFixed(5) + " " + (p.q[1] + n[1] * t + f[1] * s).toFixed(5); }
      /* metade de cima (t<0): bojo para fora, na cor do tubo */
      var lobo = "M" + P(-r, 0) + "C" + P(-r, a) + " " + P(0, a) + " " + P(0, 0) + "Z";
      /* metade de baixo: o tubo recua em curva e aparece a boca branca */
      var recuo = "M" + P(0, 0) + "C" + P(0, -a) + " " + P(r, -a) + " " + P(r, 0) + "Z";
      var boca = "M" + P(0, 0) + "C" + P(0, a) + " " + P(r, a) + " " + P(r, 0) + "C" + P(r, -a) + " " + P(0, -a) + " " + P(0, 0) + "Z";
      var contorno = "M" + P(-r, 0) + "C" + P(-r, a) + " " + P(0, a) + " " + P(0, 0) + "C" + P(0, -a) + " " + P(r, -a) + " " + P(r, 0);
      return { lobo: lobo, recuo: recuo, boca: boca, contorno: contorno };
    }
  };

  global.DetalheCorte = DetalheCorte;
  if (typeof module !== "undefined" && module.exports) module.exports = DetalheCorte;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
