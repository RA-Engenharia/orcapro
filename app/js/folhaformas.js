/* =====================================================================
 * folhaformas.js — FORMAS DA FOLHA (26/12/2026): polilinha, arco, elipse, polígono regular, seta e hachura, registradas no
 * FolhaDesenho (js/folhadesenho.js). Cada forma só diz duas coisas: como NORMALIZAR (a lista branca do que vai para o registro)
 * e quais PRIMITIVAS desenha. O SVG sai das primitivas (svgPrim) e o DXF também: tela = PDF vetorial = DXF.
 * ⚠ Formas por pontos guardam `pts` RELATIVOS a x,y: mover o bloco (setas, arraste, prender no papel ao trocar de folha)
 * só muda x,y e o desenho vai junto.
 * Teste: node tools/test-folha-formas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var FD = global.FolhaDesenho, G = global.FolhaGeom;
  if (!FD || !G) return;
  var r3 = G.r3, TETO_PTS = 600;

  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var n = +v; return isFinite(n) ? n : d; }
  function cor(v, d) { v = txt(v); return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : d; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function n3(v) { return String(r3(v)); }
  function lerPts(a) {
    var out = [];
    (a && a.length ? a : []).forEach(function (p) { if (out.length < TETO_PTS && p && isFinite(+p[0]) && isFinite(+p[1])) out.push([+p[0], +p[1]]); });
    return out;
  }
  function estiloBase(b, o) { o.esp = r3(lim(num(b.esp, 0.35), 0.05, 5)); o.cor = cor(b.cor, "#000000"); o.trac = b.trac === true; }
  /* pontos absolutos (x+pts) → x,y = canto da caixa, pts relativos a ele (idempotente) */
  function assentar(o, abs, cx) {
    var c = cx || G.caixa(abs);
    o.x = r3(c.x); o.y = r3(c.y); o.w = r3(c.w); o.h = r3(c.h); o.pts = abs.map(function (p) { return [r3(p[0] - c.x), r3(p[1] - c.y)]; });
    return o;
  }
  function absPts(b) { return (b.pts || []).map(function (p) { return [r3(b.x + p[0]), r3(b.y + p[1])]; }); }
  function deB(b) { var x = num(b.x, 0), y = num(b.y, 0); return lerPts(b.pts).map(function (p) { return [x + p[0], y + p[1]]; }); }
  function pontosDistintos(a) { var out = []; a.forEach(function (p) { var u = out[out.length - 1]; if (!u || G.dist(u, p) > 0.01) out.push(p); }); return out; }

  var FORMAS = {};

  FORMAS.polilinha = {
    rotulo: "Polilinha",
    normalizar: function (b, o) {
      var a = pontosDistintos(deB(b)); if (a.length < 2) return null;
      estiloBase(b, o); o.fechada = b.fechada === true && a.length > 2; o.preench = o.fechada ? cor(b.preench, "") : "";
      return assentar(o, a);
    },
    primitivas: function (b) { return [{ t: "poli", pts: absPts(b), fechada: !!b.fechada, preench: b.preench || "" }]; }
  };

  FORMAS.arco = {
    rotulo: "Arco",
    normalizar: function (b, o) {
      var a = deB(b); if (a.length !== 3) return null;
      var q = G.arco3(a[0], a[1], a[2]); if (!q) return null;
      estiloBase(b, o);
      return assentar(o, a, G.caixaArco(q));
    },
    primitivas: function (b) { var a = absPts(b), q = G.arco3(a[0], a[1], a[2]); return q ? [{ t: "arco", x: q.x, y: q.y, r: q.r, a0: q.a0, a1: q.a1 }] : []; }
  };

  /* elipse: raios e giro (anti-horário). A caixa é a da elipse girada; o centro é o meio da caixa. */
  function meiaCaixa(rx, ry, ang) { var a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [Math.sqrt(rx * rx * c * c + ry * ry * s * s), Math.sqrt(rx * rx * s * s + ry * ry * c * c)]; }
  function elipsePontos(cx, cy, rx, ry, ang, n) {
    var a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), out = [];
    for (var i = 0; i < n; i++) { var t = 2 * Math.PI * i / n, u = rx * Math.cos(t), v = ry * Math.sin(t); out.push([r3(cx + u * ca - v * sa), r3(cy - (u * sa + v * ca))]); }
    return out;
  }
  FORMAS.elipse = {
    rotulo: "Elipse",
    normalizar: function (b, o) {
      var rx = num(b.rx, num(b.w, 0) / 2), ry = num(b.ry, num(b.h, 0) / 2); if (!(rx >= 0.5 && ry >= 0.5)) return null;
      estiloBase(b, o); o.rx = r3(rx); o.ry = r3(ry); o.ang = r3(G.volta(num(b.ang, 0))); o.preench = cor(b.preench, "");
      var m = meiaCaixa(o.rx, o.ry, o.ang), cx = b.cx != null ? num(b.cx, 0) : num(b.x, 0) + num(b.w, 2 * m[0]) / 2, cy = b.cy != null ? num(b.cy, 0) : num(b.y, 0) + num(b.h, 2 * m[1]) / 2;
      o.x = r3(cx - m[0]); o.y = r3(cy - m[1]); o.w = r3(2 * m[0]); o.h = r3(2 * m[1]);
      return o;
    },
    primitivas: function (b) {
      var cx = b.x + b.w / 2, cy = b.y + b.h / 2, P = elipsePontos(cx, cy, b.rx, b.ry, b.ang || 0, 96);
      return [{ t: "poli", pts: P, fechada: true, preench: b.preench || "", curva: true, centro: [r3(cx), r3(cy)] }];
    }
  };

  FORMAS.poligono = {
    rotulo: "Polígono regular",
    normalizar: function (b, o) {
      var r = num(b.r, Math.max(num(b.w, 0), num(b.h, 0)) / 2); if (!(r >= 0.5)) return null;
      estiloBase(b, o); o.lados = Math.round(lim(num(b.lados, 6), 3, 64)); o.r = r3(r); o.ang = r3(G.volta(num(b.ang, 90))); o.preench = cor(b.preench, "");
      var cx = b.cx != null ? num(b.cx, 0) : num(b.x, 0) + num(b.w, 2 * r) / 2, cy = b.cy != null ? num(b.cy, 0) : num(b.y, 0) + num(b.h, 2 * r) / 2;
      o.x = r3(cx - r); o.y = r3(cy - r); o.w = o.h = r3(2 * r);
      return o;
    },
    primitivas: function (b) {
      var c = [b.x + b.w / 2, b.y + b.h / 2], P = [];
      for (var i = 0; i < b.lados; i++) P.push(G.polar(c, b.r, (b.ang || 0) + 360 * i / b.lados));
      return [{ t: "poli", pts: P, fechada: true, preench: b.preench || "" }];
    }
  };

  /* a ponta cheia de uma seta: o triângulo em `ponta`, vindo de `de` */
  function cabeca(de, ponta, tam, corP) {
    var d = G.dist(de, ponta); if (d < 0.01) return null;
    var ux = (ponta[0] - de[0]) / d, uy = (ponta[1] - de[1]) / d, bx = ponta[0] - ux * tam, by = ponta[1] - uy * tam, m = tam * 0.3;
    return { t: "poli", pts: [[r3(ponta[0]), r3(ponta[1])], [r3(bx - uy * m), r3(by + ux * m)], [r3(bx + uy * m), r3(by - ux * m)]], fechada: true, preench: corP, trac: false, ponta: true };
  }
  FORMAS.seta = {
    rotulo: "Seta",
    normalizar: function (b, o) {
      var a = pontosDistintos(deB(b)); if (a.length < 2) return null;
      estiloBase(b, o); o.cab = r3(lim(num(b.cab, 3), 0.8, 15)); o.ambas = b.ambas === true;
      return assentar(o, a);
    },
    primitivas: function (b) {
      var P = absPts(b), n = P.length, out = [{ t: "poli", pts: P, fechada: false }], k = cabeca(P[n - 2], P[n - 1], b.cab, b.cor || "#000000");
      if (k) out.push(k);
      if (b.ambas) { var k2 = cabeca(P[1], P[0], b.cab, b.cor || "#000000"); if (k2) out.push(k2); }
      return out;
    }
  };

  FORMAS.hachura = {
    rotulo: "Hachura",
    normalizar: function (b, o) {
      var a = pontosDistintos(deB(b)); if (a.length < 3) return null;
      estiloBase(b, o); o.esp = r3(lim(num(b.esp, 0.13), 0.05, 2));
      o.padrao = G.PADROES[b.padrao] ? b.padrao : "Diagonal ascendente"; o.fator = r3(lim(num(b.fator, 1), 0.25, 8)); o.angulo = r3(lim(num(b.angulo, 0), -180, 180));
      o.borda = b.borda !== false; o.trac = false;
      return assentar(o, a);
    },
    primitivas: function (b) {
      var pol = absPts(b), H = G.hachura(b.padrao, pol, b.fator, b.angulo), out = [], c = b.cor || "#000000";
      if (H.solido || H.cinza) out.push({ t: "poli", pts: pol, fechada: true, preench: H.cinza ? "#c8c8c8" : c, semTraco: true });
      H.linhas.forEach(function (l) { out.push({ t: "linha", p: l, motivo: true }); });
      H.polis.forEach(function (p) { out.push({ t: "poli", pts: p, fechada: false, motivo: true }); });
      H.pontos.forEach(function (p) { out.push({ t: "circulo", x: p.x, y: p.y, r: p.r, cheio: true, motivo: true }); });
      if (b.borda) out.push({ t: "poli", pts: pol, fechada: true, esp: Math.max(0.25, b.esp) });
      else out.push({ t: "poli", pts: pol, fechada: true, so: "encaixe" });   /* sem borda: o contorno só serve para clicar e encaixar */
      return out;
    }
  };

  /* ------------------------------------------------------------ SVG das primitivas (mm). o = { x, y (origem), editor } */
  function svgPrim(b, P, o) {
    o = o || {}; var ox = o.x || 0, oy = o.y || 0, s = "", hit = "", c = b.cor || "#000000", esp = b.esp || 0.35;
    function pts(a) { return a.map(function (p) { return n3(p[0] - ox) + "," + n3(p[1] - oy); }).join(" "); }
    function traco(q) {
      if (q.semTraco) return ' stroke="none"';
      var w = q.esp || esp, t = b.trac && q.trac !== false;
      /* a primitiva pode trazer a própria cor e o próprio tracejado (detalhes da biblioteca) */
      if (q.dash) return ' stroke="' + (q.cor || c) + '" stroke-width="' + n3(w) + '" stroke-dasharray="' + esc(q.dash) + '"';
      return ' stroke="' + (q.cor || c) + '" stroke-width="' + n3(q.ponta ? Math.min(w, 0.25) : w) + '"' + (t ? ' stroke-dasharray="' + n3(Math.max(2, w * 6)) + " " + n3(Math.max(1, w * 3)) + '"' : "") + ' stroke-linejoin="round" stroke-linecap="butt"';
    }
    var H = ' stroke="transparent" stroke-width="3" style="pointer-events:stroke"';
    P.forEach(function (q) {
      var fill = q.preench ? q.preench : "none";
      if (q.t === "linha") {
        s += '<line x1="' + n3(q.p[0] - ox) + '" y1="' + n3(q.p[1] - oy) + '" x2="' + n3(q.p[2] - ox) + '" y2="' + n3(q.p[3] - oy) + '"' + traco(q) + "/>";
        if (o.editor && !q.motivo) hit += '<line x1="' + n3(q.p[0] - ox) + '" y1="' + n3(q.p[1] - oy) + '" x2="' + n3(q.p[2] - ox) + '" y2="' + n3(q.p[3] - oy) + '" fill="none"' + H + "/>";
      } else if (q.t === "poli") {
        var tag = q.fechada ? "polygon" : "polyline";
        if (q.so !== "encaixe") s += "<" + tag + ' points="' + pts(q.pts) + '" fill="' + fill + '"' + traco(q) + "/>";
        if (o.editor && !q.motivo) hit += "<" + tag + ' points="' + pts(q.pts) + '" fill="' + (q.so === "encaixe" || q.preench || b.forma === "hachura" ? "transparent" : "none") + '"' + (q.so === "encaixe" || q.preench || b.forma === "hachura" ? ' stroke="transparent" stroke-width="3" style="pointer-events:all"' : H) + "/>";
      } else if (q.t === "circulo") {
        s += '<circle cx="' + n3(q.x - ox) + '" cy="' + n3(q.y - oy) + '" r="' + n3(q.r) + '"' + (q.cheio ? ' fill="' + (q.cor || c) + '" stroke="none"' : ' fill="' + fill + '"' + traco(q)) + "/>";
        if (o.editor && !q.motivo) hit += '<circle cx="' + n3(q.x - ox) + '" cy="' + n3(q.y - oy) + '" r="' + n3(q.r) + '" fill="none"' + H + "/>";
      } else if (q.t === "arco") {
        var a = G.polar([q.x, q.y], q.r, q.a0), z = G.polar([q.x, q.y], q.r, q.a1), sw = G.volta(q.a1 - q.a0);
        var d = "M" + n3(a[0] - ox) + " " + n3(a[1] - oy) + " A" + n3(q.r) + " " + n3(q.r) + " 0 " + (sw > 180 ? 1 : 0) + " 0 " + n3(z[0] - ox) + " " + n3(z[1] - oy);
        s += '<path d="' + d + '" fill="none"' + traco(q) + "/>";
        if (o.editor) hit += '<path d="' + d + '" fill="none"' + H + "/>";
      } else if (q.t === "texto") {
        var x = n3(q.x - ox), y = n3(q.y - oy);
        s += '<text x="' + x + '" y="' + y + '" font-size="' + n3(q.h) + '" text-anchor="' + (q.ancora || "middle") + '"' + (q.negrito ? ' font-weight="bold"' : "") + (q.italico ? ' font-style="italic"' : "") + ' fill="' + (q.cor || c) + '"' + (q.ang ? ' transform="rotate(' + n3(-q.ang) + " " + x + " " + y + ')"' : "") + ">" + esc(q.s) + "</text>";
      }
    });
    return s + hit;
  }

  function registrar(nome, def) {
    FD.registrar(nome, { rotulo: def.rotulo, normalizar: def.normalizar, primitivas: def.primitivas, svg: def.svg || function (b, o) { return svgPrim(b, def.primitivas(b), o); }, porPontos: def.porPontos });
  }
  Object.keys(FORMAS).forEach(function (k) { FORMAS[k].porPontos = k === "polilinha" || k === "arco" || k === "seta" || k === "hachura"; registrar(k, FORMAS[k]); });

  var API = { NOMES: Object.keys(FORMAS), svgPrim: svgPrim, registrar: registrar, absPts: absPts, elipsePontos: elipsePontos, cabeca: cabeca };
  global.FolhaFormas = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
