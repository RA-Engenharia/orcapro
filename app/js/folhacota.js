/* =====================================================================
 * folhacota.js — COTA E CHAMADA NA FOLHA (26/12/2026), registradas no FolhaDesenho.
 * COTA: linear, alinhada ou em cadeia. Guarda os pontos medidos, onde passa a linha (`pos`), a direção e a ESCALA usada
 * (a da vista que estava embaixo do 1º ponto; 0 = mm de papel). O número é CALCULADO do desenho, nunca digitado, a não
 * ser que a pessoa escreva um texto por cima (e aí ela o escreveu sabendo). Vírgula decimal.
 * CHAMADA: texto com uma dobra e quantas setas quiser (pts = [apoio do texto, dobra, ponta, ponta…]).
 * Teste: node tools/test-folha-cota.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var G = global.FolhaGeom, FF = global.FolhaFormas;
  if (!G || !FF) return;
  var r3 = G.r3, TETO_PTS = 60;

  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var n = +v; return isFinite(n) ? n : d; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function cor(v, d) { v = txt(v); return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : d; }
  function lerPts(a, x, y) {
    var out = [];
    (a && a.length ? a : []).forEach(function (p) { if (out.length < TETO_PTS && p && isFinite(+p[0]) && isFinite(+p[1])) out.push([x + +p[0], y + +p[1]]); });
    return out;
  }
  /* largura estimada de um texto (mm) — a mesma tabela do PDF quando ela está carregada */
  function largura(s, h, negrito) { var SP = global.SvgPdf; return SP && SP.largura ? SP.largura(txt(s), h, !!negrito) : txt(s).length * h * (negrito ? 0.6 : 0.55); }

  /* ------------------------------------------------------------ cota */
  var UNID = { m: { f: 1, casas: 2 }, cm: { f: 100, casas: 0 }, mm: { f: 1000, casas: 0 } };
  /* os pontos absolutos → { q: pontos na linha de cota (em ordem), u (direção), t (ângulo do texto), up (normal para cima) } */
  function geometria(P, pos, dir) {
    var a = dir * Math.PI / 180, u = [Math.cos(a), -Math.sin(a)];
    var q = P.map(function (p, i) { var t = (p[0] - pos[0]) * u[0] + (p[1] - pos[1]) * u[1]; return { t: t, p: p, q: [pos[0] + u[0] * t, pos[1] + u[1] * t], i: i }; });
    q.sort(function (x, y) { return x.t - y.t; });
    var ta = G.volta(dir); if (ta > 90 && ta <= 270) ta -= 180; else if (ta > 270) ta -= 360;
    var r = ta * Math.PI / 180;
    return { q: q, u: u, ang: r3(ta), up: [-Math.sin(r), -Math.cos(r)] };
  }
  function valorTexto(b, mmPapel) {
    var s;
    if (b.escala > 0) { var U = UNID[b.un] || UNID.m; s = G.fmt(mmPapel * b.escala / 1000 * U.f, b.casas != null ? b.casas : U.casas); }
    else s = G.fmt(mmPapel, b.casas != null ? b.casas : 1) + " mm";
    s = txt(b.prefixo) + s + txt(b.sufixo);
    return b.texto ? txt(b.texto).replace(/<>/g, s) : s;
  }
  function primCota(b) {
    var P = (b.pts || []).map(function (p) { return [b.x + p[0], b.y + p[1]]; }); if (P.length < 2) return [];
    var pos = [b.x + b.pos[0], b.y + b.pos[1]], g = geometria(P, pos, b.dir), out = [], h = b.alt, tk = h * 0.55;
    var q = g.q, cheia = b.cor || "#000000", usados = null;
    function lin(a, c) { out.push({ t: "linha", p: [r3(a[0]), r3(a[1]), r3(c[0]), r3(c[1])] }); }
    q.forEach(function (e) {   /* linhas de chamada: folga de 1 mm no ponto e 1,5 mm além da linha de cota */
      var dx = e.q[0] - e.p[0], dy = e.q[1] - e.p[1], d = Math.sqrt(dx * dx + dy * dy); if (d < 1.2) return;
      lin([e.p[0] + dx / d, e.p[1] + dy / d], [e.q[0] + dx / d * 1.5, e.q[1] + dy / d * 1.5]);
    });
    lin(q[0].q, q[q.length - 1].q);
    q.forEach(function (e, i) {
      if (b.ponta === "seta") {
        var alvo = i === 0 ? q[1] : q[i - 1], k = FF.cabeca(alvo.q, e.q, h * 0.9, cheia); if (k) out.push(k);
      } else {   /* traço inclinado a 45°, mais grosso */
        var c = Math.cos((b.dir + 45) * Math.PI / 180) * tk, s = -Math.sin((b.dir + 45) * Math.PI / 180) * tk;
        out.push({ t: "linha", p: [r3(e.q[0] - c), r3(e.q[1] - s), r3(e.q[0] + c), r3(e.q[1] + s)], esp: Math.max(0.35, (b.esp || 0.18) * 2) });
      }
    });
    for (var i = 0; i + 1 < q.length; i++) {
      var d0 = q[i + 1].t - q[i].t; if (d0 < 0.05) continue;
      var s = valorTexto(b, d0), mx = (q[i].q[0] + q[i + 1].q[0]) / 2, my = (q[i].q[1] + q[i + 1].q[1]) / 2;
      /* trecho menor que o número: sobe o texto para não cobrir o vizinho (alternado) */
      var sobe = 0.8; if (largura(s, h) > d0 - 0.6 && usados === false) { sobe = 0.8 + h * 1.25; usados = true; } else usados = false;
      out.push({ t: "texto", x: r3(mx + g.up[0] * sobe), y: r3(my + g.up[1] * sobe), h: h, s: s, ang: g.ang, ancora: "middle" });
    }
    return out;
  }
  FF.registrar("cota", {
    rotulo: "Cota",
    normalizar: function (b, o) {
      var x = num(b.x, 0), y = num(b.y, 0), P = lerPts(b.pts, x, y), pos = b.pos ? [x + num(b.pos[0], 0), y + num(b.pos[1], 0)] : null;
      if (P.length < 2 || !pos) return null;
      o.modo = b.modo === "alinhada" || b.modo === "cadeia" ? b.modo : "linear";
      o.dir = r3(G.volta(num(b.dir, 0)));
      o.escala = Math.max(0, Math.min(100000, num(b.escala, 0))); o.un = UNID[b.un] ? b.un : "m";
      if (b.casas != null && isFinite(+b.casas)) o.casas = Math.round(lim(+b.casas, 0, 4));
      if (b.prefixo) o.prefixo = txt(b.prefixo).slice(0, 20); if (b.sufixo) o.sufixo = txt(b.sufixo).slice(0, 20); if (b.texto) o.texto = txt(b.texto).slice(0, 60);
      o.alt = r3(lim(num(b.alt, 2.2), 1, 10)); o.ponta = b.ponta === "seta" ? "seta" : "traco";
      o.esp = r3(lim(num(b.esp, 0.18), 0.05, 2)); o.cor = cor(b.cor, "#000000"); o.trac = false;
      var g = geometria(P, pos, o.dir), soma = P.concat(g.q.map(function (e) { return e.q; }), [pos]), c = G.caixa(soma);
      if (g.q[g.q.length - 1].t - g.q[0].t < 0.05) return null;   /* os pontos coincidem nessa direção: não há o que medir */
      o.x = r3(c.x); o.y = r3(c.y); o.w = r3(c.w); o.h = r3(c.h);
      o.pts = P.map(function (p) { return [r3(p[0] - c.x), r3(p[1] - c.y)]; }); o.pos = [r3(pos[0] - c.x), r3(pos[1] - c.y)];
      return o;
    },
    primitivas: primCota
  });

  /* a direção de uma cota nova: alinhada segue o par; linear/cadeia é horizontal ou vertical conforme o lado onde se clicou a linha */
  function direcao(modo, P, pos) {
    var a = P[0], z = P[P.length - 1];
    if (modo === "alinhada") return G.angulo(a, z);
    var c = G.caixa(P), fx = pos[0] < c.x ? c.x - pos[0] : pos[0] > c.x + c.w ? pos[0] - c.x - c.w : 0, fy = pos[1] < c.y ? c.y - pos[1] : pos[1] > c.y + c.h ? pos[1] - c.y - c.h : 0;
    var dir = fy >= fx ? 0 : 90;
    if (!fx && !fy) dir = c.w >= c.h ? 0 : 90;
    if (dir === 0 && c.w < 0.05) dir = 90; else if (dir === 90 && c.h < 0.05) dir = 0;
    return dir;
  }

  /* ------------------------------------------------------------ chamada */
  function linhasDe(b) { return (b.linhas && b.linhas.length ? b.linhas : [""]); }
  function caixaTexto(shoulder, dobra, linhas, alt, negrito) {
    var fs = alt / 0.716, w = 4;
    linhas.forEach(function (l) { w = Math.max(w, largura(l, fs, negrito) + 1); });
    var direita = dobra[0] <= shoulder[0] + 1e-6;   /* a dobra à esquerda: o texto corre para a direita */
    return { x0: direita ? shoulder[0] : shoulder[0] - w, w: w, direita: direita, fs: fs, topo: shoulder[1] - 0.8 - linhas.length * fs * 1.2 };
  }
  function primChamada(b) {
    var P = (b.pts || []).map(function (p) { return [b.x + p[0], b.y + p[1]]; }); if (P.length < 3) return [];
    var sh = P[0], db = P[1], L = linhasDe(b), c = caixaTexto(sh, db, L, b.alt, b.negrito), out = [], corB = b.cor || "#000000";
    out.push({ t: "linha", p: [r3(sh[0] + (c.direita ? c.w : -c.w)), sh[1], sh[0], sh[1]] });   /* apoio sob o texto */
    out.push({ t: "linha", p: [sh[0], sh[1], db[0], db[1]] });
    for (var i = 2; i < P.length; i++) {
      out.push({ t: "linha", p: [db[0], db[1], P[i][0], P[i][1]] });
      if (b.ponta === "ponto") out.push({ t: "circulo", x: P[i][0], y: P[i][1], r: r3(b.cab * 0.22), cheio: true });
      else if (b.ponta !== "nada") { var k = FF.cabeca(db, P[i], b.cab, corB); if (k) out.push(k); }
    }
    L.forEach(function (l, i) {
      if (!l) return;
      out.push({ t: "texto", x: r3(c.direita ? sh[0] + 0.5 : sh[0] - 0.5), y: r3(sh[1] - 0.8 - (L.length - 1 - i) * c.fs * 1.2), h: r3(c.fs), s: l, ancora: c.direita ? "start" : "end", negrito: b.negrito, italico: b.italico });
    });
    return out;
  }
  FF.registrar("chamada", {
    rotulo: "Chamada",
    normalizar: function (b, o) {
      var x = num(b.x, 0), y = num(b.y, 0), P = lerPts(b.pts, x, y); if (P.length < 3) return null;
      o.linhas = (b.linhas && b.linhas.length ? b.linhas : ["Texto"]).slice(0, 12).map(function (l) { return txt(l).slice(0, 200); });
      o.alt = r3(lim(num(b.alt, 2.5), 1, 20)); if (b.negrito) o.negrito = true; if (b.italico) o.italico = true;
      o.cab = r3(lim(num(b.cab, 2.5), 0.8, 10)); o.ponta = b.ponta === "ponto" || b.ponta === "nada" ? b.ponta : "seta";
      o.esp = r3(lim(num(b.esp, 0.25), 0.05, 2)); o.cor = cor(b.cor, "#000000"); o.trac = false;
      var t = caixaTexto(P[0], P[1], o.linhas, o.alt, o.negrito), c = G.caixa(P.concat([[t.x0, t.topo], [t.x0 + t.w, P[0][1]]]));
      o.x = r3(c.x); o.y = r3(c.y); o.w = r3(c.w); o.h = r3(c.h); o.pts = P.map(function (p) { return [r3(p[0] - c.x), r3(p[1] - c.y)]; });
      return o;
    },
    primitivas: primChamada
  });

  var API = { geometria: geometria, valorTexto: valorTexto, direcao: direcao, UNIDADES: UNID };
  global.FolhaCota = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
