/* =====================================================================
 * alvprevia.js — OS BLOCOS ENQUANTO A PAREDE É PUXADA (26/12/2026, pedido do Rogério: "quando a gente estiver modelando,
 * na planta baixa, ele vai mostrando os blocos").
 *
 * Motor puro: recebe a parede que o clique vai criar e as que já existem, devolve a 1ª fiada em planta e o recado do módulo.
 * Quem desenha é o js/bimplantamodelar.js. Só vale para parede de bloco ESTRUTURAL.
 *
 * Com o traço ENCADEADO a ponta solta conta como canto: a próxima parede nasce dela. Sem isso a prévia fechava a ponta livre
 * e os blocos mudavam todos assim que a parede seguinte era puxada.
 *
 * Teste: node tools/test-alvprevia.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function num(v, d) { var n = Number(v); return v == null || v === "" || !isFinite(n) ? d : n; }
  function fmt(v) { return v.toFixed(2).replace(".", ","); }
  var ult = { chave: "", r: null };

  function pontas(c) { var L = num(c.comprimento, 0) / 2, co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0)); return [{ x: c.cx - L * co, z: c.cz + L * si }, { x: c.cx + L * co, z: c.cz - L * si }]; }
  function distSeg(p, a, b) { var vx = b.x - a.x, vz = b.z - a.z, q = vx * vx + vz * vz, t = q > 1e-12 ? Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.z - a.z) * vz) / q)) : 0, dx = p.x - a.x - t * vx, dz = p.z - a.z - t * vz; return Math.sqrt(dx * dx + dz * dz); }

  /* a parede encosta nesta outra? (uma ponta de uma perto do eixo da outra, ou os eixos se cruzam) */
  function encosta(c, o) {
    var a = pontas(c), b = pontas(o), m = (num(c.espessura, 0.14) + num(o.espessura, 0.14)) / 2 + 0.05;
    if (Math.min(distSeg(a[0], b[0], b[1]), distSeg(a[1], b[0], b[1]), distSeg(b[0], a[0], a[1]), distSeg(b[1], a[0], a[1])) < m) return true;
    function lado(p, q, r) { return (q.x - p.x) * (r.z - p.z) - (q.z - p.z) * (r.x - p.x); }
    return lado(a[0], a[1], b[0]) * lado(a[0], a[1], b[1]) < 0 && lado(b[0], b[1], a[0]) * lado(b[0], b[1], a[1]) < 0;
  }

  function foraDoModulo(r) { return r.juntasFora.length > 0 || r.pecas.some(function (p) { return p.k < 2 && (p.papel === "compensador" || p.papel === "cortado"); }); }
  /* fecha só com 39 e meio bloco no pano (34 só na amarração): é a medida que vale sugerir */
  function redonda(r) { return !foraDoModulo(r) && !r.pecas.some(function (p) { return p.k < 2 && p.papel === "amarracao-l" && p.pano; }); }
  function copia(o, k, v) { var n = {}; Object.keys(o).forEach(function (q) { n[q] = o[q]; }); n[k] = v; return n; }

  /* c = a caixa que o clique vai criar; caixas = as do modelo; o = { encadeado, frameDe, aMundo, vaos }.
     Devolve null (não é bloco estrutural) ou { blocos, noModulo, texto, familia, medidas } */
  function calcular(c, caixas, o) {
    var U = dep("AlvUnidades", "./alvunidades.js"), A = dep("AlvAssentamento", "./alvassentamento.js"), A3 = dep("AlvAssentamento3D", "./alvassentamento3d.js"), P = dep("AlvPlanta", "./alvplanta.js"), PC = global.ParedeCamadas;
    if (!c || !U || !A || !A3 || !P || c.arco || !(num(c.comprimento, 0) >= 0.4)) return null;
    var fam = A3.familiaDe(c, false), F = fam && U.familia(fam); if (!F || F.funcao !== "estrutural") return null;
    var nova = copia(copia(c, "id", "~nova"), "tipo", "parede"), viz = (caixas || []).filter(function (k) { return k && k.tipo === "parede" && !k.arco && A3.familiaDe(k, false) && encosta(nova, k); });
    var chave = JSON.stringify([c.cx, c.cz, c.rotY, c.comprimento, fam, !!o.encadeado, viz.map(function (k) { return [k.id, k.cx, k.cz, k.rotY, k.comprimento]; })]);
    if (ult.chave === chave) return ult.r;
    var todas = [nova].concat(viz), pp = pontas(nova);
    /* a ponta solta do traço encadeado: uma parede curta, em esquadro, faz o papel da próxima */
    var solta = pp.map(function (q) { return !viz.some(function (k) { var b = pontas(k); return distSeg(q, b[0], b[1]) < (num(k.espessura, 0.14)) / 2 + 0.04; }); });
    if (o.encadeado) pp.forEach(function (q, i) {
      if (!solta[i]) return;
      var r = num(c.rotY, 0) + Math.PI / 2, L = 1.15;
      todas.push(copia(copia(copia(copia(copia(nova, "id", "~canto" + i), "rotY", r), "comprimento", L), "cx", q.x + Math.cos(r) * L / 2), "cz", q.z - Math.sin(r) * L / 2));
    });
    var w = A3.paredesDoEstado({ caixas: todas }, o.vaos || {}, true, o.frameDe, o.aMundo, false).filter(function (x) { return x.id === "~nova"; })[0]; if (!w) return null;
    var jj = w.junta ? { junta: w.junta } : null, ent = copia(copia(w.entrada, "H", 0.61), "apoios", []), r = A.paginar(ent, jj); if (!r.ok) return null;
    var wN = 0; if (PC && PC.ehCamadas && PC.ehCamadas(c)) { var Lc = PC.layout(c), k = Lc.camadas[Lc.nucleo]; if (k) wN = (k.w0 + k.w1) / 2 * Lc.sgn; }
    var out = { familia: fam, blocos: P.planta(nova, r, { fiada: 1, wN: wN }).blocos, noModulo: redonda(r), medidas: [], texto: "" };
    if (out.noModulo) out.texto = "blocos no módulo";
    else {
      /* com outra medida o canto da ponta pode trocar a fiada que passa: vale a que fechar */
      var f = ent.fim, troca = f && f.fiadas ? copia(ent, "fim", copia(copia(f, "fiadas", [f.fiadas[1], f.fiadas[0]]), "passa", f.passa === "par" ? "impar" : (f.passa === "impar" ? "par" : f.passa))) : null;
      if (solta[1]) [-1, 1].forEach(function (s) {   /* a medida mais perto que fecha só com bloco de linha, para menos e para mais */
        var L0 = s < 0 ? Math.ceil(w.entrada.L / 0.05 - 1e-6) * 0.05 : Math.floor(w.entrada.L / 0.05 + 1e-6) * 0.05;
        for (var q = 1; q <= 5; q++) { var L1 = Math.round((L0 + s * q * 0.05) * 100) / 100; if (L1 < 0.5) return; if ([ent, troca].some(function (e) { var r1 = e && A.paginar(copia(e, "L", L1), jj); return r1 && r1.ok && redonda(r1); })) { out.medidas.push(L1); return; } }
      });
      var comp = r.pecas.some(function (p) { return p.k < 2 && p.papel === "compensador"; });
      out.texto = (comp ? "com compensador" : (foraDoModulo(r) ? "junta fora de 1 cm" : "com bloco 34 no pano")) + (out.medidas.length ? " (no módulo: " + out.medidas.map(fmt).join(" ou ") + " m)" : "");
    }
    ult = { chave: chave, r: out };
    return out;
  }

  var AlvPrevia = { calcular: calcular, encosta: encosta };
  global.AlvPrevia = AlvPrevia;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvPrevia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
