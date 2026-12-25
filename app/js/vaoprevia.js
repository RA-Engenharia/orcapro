/* =====================================================================
 * vaoprevia.js — A PORTA E A JANELA ANTES DO CLIQUE (24/12/2026) — motor puro
 *
 * Pedido do engenheiro: com a porta escolhida, passar o mouse na parede mostrava só um quadradinho. A planta precisa mostrar
 * a peça como ela vai ficar (o batente ou o caixilho cortado, a folha aberta, o arco, a maçaneta), e o corte e a elevação, a
 * frente dela. O Espaço dá a volta nas quatro posições (js/vaoinverter.js).
 *
 * ⚠ O desenho sai das MESMAS funções da planta pronta (js/simboloporta.js e js/esquadriareal.js). Prévia com desenho próprio
 *   mente: a pessoa clica no que viu e a planta sai com outra coisa.
 *
 *   planta(fam, av, inst, pose) → { vao, cortes: [{ pts, vidro }], folhas, arcos, linhas, ferragem } em metros, no plano (x, z)
 *     do modelo. pose = { x, z, rotY } (BimEdit.posicaoHospedada: o meio do vão, no eixo da parede)
 *   caminhos(planta) → os mesmos traços prontos para o `d` do SVG
 *   frente(fam, av, lado) → [{ d, linhas, vidro }] de trás para a frente, no plano da peça (X para a direita de quem olha, Y para
 *     cima); lado = +1 quem olha está do lado de fora (z+ da peça), −1 do lado de dentro
 * O LUGAR na parede (encaixe, distância de cada lado, sobreposição) é do js/bimvaoarr.js (colocar), o mesmo motor do arraste.
 * Teste: node tools/test-vaoprevia.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(n, arq) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function ER() { return dep("EsquadriaReal", "./esquadriareal.js"); }
  function SP() { return dep("SimboloPorta", "./simboloporta.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = +v; return v != null && v !== "" && isFinite(n) ? n : d; }
  function r5(v) { return Math.round(v * 1e5) / 1e5; }

  /* ------------------------------------------------------- A PLANTA */
  /* o corte de uma caixa da família (a peça sem desenho real) na altura h */
  function corteDaCaixa(s, h) {
    if (!(s.y <= h && s.y + s.dy >= h)) return null;
    var a = num(s.rot, 0) * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), x = s.dx / 2, z = s.dz / 2;
    return [[-x, -z], [x, -z], [x, z], [-x, z]].map(function (p) { return [s.x + p[0] * c + p[1] * n, s.z - p[0] * n + p[1] * c]; });
  }
  var feito = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  /* a peça no sistema dela: x ao longo da parede, z na espessura, a origem no meio do vão */
  function local(fam, av, inst) {
    var k = JSON.stringify(inst || {}), g = feito ? feito.get(av) : null; if (g && g.k === k) return g.o;
    var E = ER(), S = SP(), ab = av.abertura || {}, lv = num(ab.largura, 0.8) / 2, ep = num(inst && inst.Espessura_parede, num(av.valores && av.valores.Espessura_parede, 0.15)) / 2;
    var fundo = num(ab.profundidade, 0) > 0 && 2 * ep - ab.profundidade >= 0.005 ? ep - ab.profundidade : -ep;   /* NICHO: não atravessa, a boca é na frente (z+) da peça */
    var dx = num(ab.deslocX, 0), va = dx - lv, vb = dx + lv;   /* família importada: o recorte real pode ficar fora do centro dela */
    var o = { vao: [[va, fundo], [vb, fundo], [vb, ep], [va, ep]], cortes: [], folhas: [], arcos: [], linhas: fundo > -ep ? [[va, fundo, vb, fundo]] : [], ferragem: [] };
    if (arr(av.linhasPlanta).length) {   /* família importada: ela traz as linhas de planta dela */
      for (var i = 0; i + 3 < av.linhasPlanta.length; i += 4) o.linhas.push(av.linhasPlanta.slice(i, i + 4));
    } else {
      var real = E && av.esquadria ? E.planta(av) : null, sp = null, ids = {};
      if (fam && fam.categoria === "porta" && S) {
        var pf = S.daFamilia(fam, av, inst || {});
        sp = S.gerar({ centro: [0, 0], dir: [1, 0], largura: pf.largura, espParede: pf.espParede, espFolha: pf.espFolha, dobradica: pf.dobradica, abre: pf.abre, tipo: pf.tipo, folhas: pf.folhas, pivo: pf.pivo, correm: pf.correm });
        if (sp.ok) pf.folhaIds.forEach(function (x) { ids[x] = 1; }); else sp = null;
      }
      if (real) { o.cortes = real.cortes.map(function (c) { return { pts: c.pts, vidro: !!c.vidro }; }); o.linhas = o.linhas.concat(real.linhas); }
      else {
        var y0 = num(ab.peitoril, 0), h = y0 + num(ab.altura, 2.1) * (y0 > 0.05 ? 0.4 : 0.57);
        arr(av.solidos).forEach(function (s) {
          if (ids[s.id] || s.marca) return;
          var v = /vidro/i.test(String(s.material || ""));
          if (s.forma === "caixa") { var q = corteDaCaixa(s, h); if (q) o.cortes.push({ pts: q, vidro: v }); }
          else if (s.forma === "malha" && E) E.cortar({ v: s.v, f: s.f, x: num(s.x, 0), y: num(s.y, 0), z: num(s.z, 0) }, h).forEach(function (l) { o.cortes.push({ pts: l, vidro: v }); });
        });
      }
      if (sp) {
        if (!(real && sp.tipo === "correr")) o.folhas = sp.folhas;   /* na de correr o corte da própria peça já mostra as folhas nos trilhos */
        o.arcos = sp.arcos; o.linhas = o.linhas.concat(sp.linhas);
        if (real) o.ferragem = E.aberta(av) || [];
      }
    }
    if (feito) feito.set(av, { k: k, o: o });
    return o;
  }
  function planta(fam, av, inst, pose) {
    if (!av || !pose) return null;
    var o = local(fam, av, inst), c = Math.cos(pose.rotY || 0), s = Math.sin(pose.rotY || 0);
    function P(q) { return [pose.x + q[0] * c + q[1] * s, pose.z - q[0] * s + q[1] * c]; }
    return {
      vao: o.vao.map(P), folhas: o.folhas.map(function (f) { return f.map(P); }), ferragem: o.ferragem.map(function (f) { return f.map(P); }),
      cortes: o.cortes.map(function (k) { return { pts: k.pts.map(P), vidro: k.vidro }; }),
      arcos: o.arcos.map(function (a) { return { c: P(a.c), r: a.r, de: P(a.de), ate: P(a.ate) }; }),
      linhas: o.linhas.map(function (l) { return P([l[0], l[1]]).concat(P([l[2], l[3]])); })
    };
  }
  function fechado(l) { return "M" + l.map(function (q) { return r5(q[0]) + " " + r5(q[1]); }).join("L") + "Z"; }
  function caminhos(p) {
    if (!p) return null;
    var S = SP();
    return {
      vao: fechado(p.vao), ombreiras: "M" + [p.vao[0], p.vao[3]].map(function (q) { return r5(q[0]) + " " + r5(q[1]); }).join("L") + "M" + [p.vao[1], p.vao[2]].map(function (q) { return r5(q[0]) + " " + r5(q[1]); }).join("L"),
      corte: p.cortes.filter(function (k) { return !k.vidro; }).map(function (k) { return fechado(k.pts); }).join(""),
      vidro: p.cortes.filter(function (k) { return k.vidro; }).map(function (k) { return fechado(k.pts); }).join(""),
      folha: p.folhas.map(fechado).join(""), ferragem: p.ferragem.map(fechado).join(""),
      arco: p.arcos.map(function (a) { return "M" + r5(a.de[0]) + " " + r5(a.de[1]) + "A" + r5(a.r) + " " + r5(a.r) + " 0 0 " + (S.positivo(a) ? 1 : 0) + " " + r5(a.ate[0]) + " " + r5(a.ate[1]); }).join(""),
      linha: p.linhas.map(function (l) { return "M" + r5(l[0]) + " " + r5(l[1]) + "L" + r5(l[2]) + " " + r5(l[3]); }).join("")
    };
  }

  /* ------------------------------------------------------- A FRENTE */
  var deFrente = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function frente(fam, av, lado) {
    lado = lado < 0 ? -1 : 1;
    var g = deFrente ? deFrente.get(av) : null; if (g && g[lado]) return g[lado];
    var E = ER(), real = E && av && av.esquadria ? E.solidos(av) : null, out = [];
    (real || arr(av && av.solidos)).forEach(function (s) {
      var vidro = /vidro/i.test(String(s.material || "")), d = "", l = "", topo = -Infinity, fundo = Infinity, i;
      if (s.marca) return;
      if (s.forma === "caixa") {
        var a = num(s.rot, 0) * Math.PI / 180, w = (Math.abs(s.dx * Math.cos(a)) + Math.abs(s.dz * Math.sin(a))) / 2, e = (Math.abs(s.dx * Math.sin(a)) + Math.abs(s.dz * Math.cos(a))) / 2, x = s.x * lado;
        topo = s.z * lado + e; d = fechado([[x - w, s.y], [x + w, s.y], [x + w, s.y + s.dy], [x - w, s.y + s.dy]]); l = d;
      } else if (s.forma === "malha" && s.v && s.f) {
        var v = s.v, f = s.f, ox = num(s.x, 0), oy = num(s.y, 0), oz = num(s.z, 0);
        for (i = 2; i < v.length; i += 3) { var z = (v[i] + oz) * lado; if (z > topo) topo = z; if (z < fundo) fundo = z; }
        for (i = 0; i < f.length; i += 3) {
          var A = f[i] * 3, B = f[i + 1] * 3, C = f[i + 2] * 3;
          var nz = (v[B] - v[A]) * (v[C + 1] - v[A + 1]) - (v[B + 1] - v[A + 1]) * (v[C] - v[A]);
          if (nz * lado < 1e-7) continue;   /* a face virada para trás ou de perfil não se vê de frente */
          d += fechado([[(v[A] + ox) * lado, v[A + 1] + oy], [(v[B] + ox) * lado, v[B + 1] + oy], [(v[C] + ox) * lado, v[C + 1] + oy]]);
        }
        /* só as quinas da metade da frente: as de trás cairiam por cima da folha */
        var meio = (topo + fundo) / 2, L = s.linhas || [];
        for (i = 0; i + 5 < L.length; i += 6) {
          if ((L[i + 2] + oz) * lado < meio - 1e-6 || (L[i + 5] + oz) * lado < meio - 1e-6) continue;
          if (Math.abs(L[i] - L[i + 3]) + Math.abs(L[i + 1] - L[i + 4]) < 0.001) continue;
          l += "M" + r5((L[i] + ox) * lado) + " " + r5(L[i + 1] + oy) + "L" + r5((L[i + 3] + ox) * lado) + " " + r5(L[i + 4] + oy);
        }
      } else return;
      if (d) out.push({ id: s.id, d: d, linhas: l, vidro: vidro, topo: topo });
    });
    out.sort(function (p, q) { return p.topo - q.topo; });
    if (deFrente) { g = g || {}; g[lado] = out; deFrente.set(av, g); }
    return out;
  }

  var VaoPrevia = { planta: planta, caminhos: caminhos, frente: frente, local: local };
  global.VaoPrevia = VaoPrevia;
  if (typeof module !== "undefined" && module.exports) module.exports = VaoPrevia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
