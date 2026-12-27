/* =====================================================================
 * fundrecalque.js — RECALQUE de sapatas (e da distorção entre duas). Motor PURO (ES5).
 *  - acréscimo de tensão: Newmark (1935), integração de Boussinesq sob retângulo, com a sapata vizinha somada;
 *  - imediato: Σ Δσ·H/Es por fatias (com ν = 0 reproduz Schleicher; ignorar o confinamento lateral é a favor
 *    da segurança);
 *  - adensamento: Terzaghi, com pré-adensamento opcional.
 *
 *   FundRecalque.calcular({ Df (m), NA (m, ou ""), alivio (bool), admissivel (mm, ou 0),
 *       sapatas:[{ B, L (m), N (kN) }, (2ª opcional)], dist (m entre centros, na direção de B),
 *       camadas:[{ H (m), E (MPa), g (kN/m³), Cc, e0, Cr, sp (kPa) }] a partir da base })
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  var GW = 10, FATIA = 0.25, DIST_LIM = 1 / 500, KPP = 1.1;

  /* fator de influência sob o CANTO de um retângulo a × b na profundidade z */
  function newmark(a, b, z) {
    if (!(a > 0 && b > 0)) return 0;
    if (!(z > 0)) return 0.25;
    var m = a / z, n = b / z, s = m * m + n * n + 1, mn = m * m * n * n, r = Math.sqrt(s);
    return (2 * m * n * r / (s + mn) * (s + 1) / s + Math.atan2(2 * m * n * r, s - mn)) / (4 * Math.PI);
  }
  /* acréscimo de tensão no ponto (px, py, z) por um retângulo [x1,x2]×[y1,y2] carregado com q */
  function sigmaRet(q, x1, x2, y1, y2, px, py, z) {
    function canto(x, y) { return (x < 0 ? -1 : 1) * (y < 0 ? -1 : 1) * newmark(Math.abs(x), Math.abs(y), z); }
    return q * (canto(x2 - px, y2 - py) - canto(x1 - px, y2 - py) - canto(x2 - px, y1 - py) + canto(x1 - px, y1 - py));
  }

  /* "3 20 18; 4 8 16 0,3 1,1" → H E g [Cc e0 Cr σp] */
  function lerCamadas(t) {
    return String(t || "").split(/[;\n]+/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var v = l.split(/\s+/).map(function (x) { return num(x, NaN); });
      return { H: v[0], E: v[1], g: v[2] == null ? 18 : v[2], Cc: v[3] || 0, e0: v[4] || 0, Cr: v[5] || 0, sp: v[6] || 0 };
    });
  }

  function calcular(e) {
    e = e || {};
    var N = NC(), Df = num(e.Df, 0), cam = e.camadas || [], sap = (e.sapatas || []).filter(function (s) { return s && s.N > 0; }), NA = e.NA === "" || e.NA == null ? null : num(e.NA, null);
    if (!sap.length) return N.invalido("recalque", "Informe a carga e os lados da sapata.");
    if (sap.some(function (s) { return !(s.B > 0 && s.L > 0); })) return N.invalido("recalque", "Informe os lados B e L da sapata.");
    if (!cam.length) return N.invalido("recalque", "Informe as camadas de solo abaixo da base (espessura, Es, peso específico).");
    if (cam.some(function (c) { return !(c.H > 0 && c.H <= 60) || !(c.g > 0) || !(c.E > 0 || c.Cc > 0) || (c.Cc > 0 && !(c.e0 > 0)); })) return N.invalido("recalque", "Camada incompleta: espessura, peso específico e Es (ou Cc com e0).");
    var dist = num(e.dist, 0);
    if (sap.length > 1 && !(dist >= (sap[0].B + sap[1].B) / 2)) return N.invalido("recalque", "Informe a distância entre os centros das sapatas (maior que a soma das meias larguras).");
    var g0 = cam[0].g, alivio = e.alivio ? g0 * Df : 0;
    sap = sap.map(function (s, i) { return { B: s.B, L: s.L, N: s.N, x: i ? dist : 0, q: Math.max(0, KPP * s.N / (s.B * s.L) - alivio) }; });
    function sigma0(prof) { /* tensão efetiva inicial na profundidade `prof` abaixo do terreno */
      var z = 0, s = 0, i = 0, resto = prof, d = Math.min(resto, Df); s += g0 * d; resto -= d;
      while (resto > 1e-9 && i < cam.length) { d = Math.min(resto, cam[i].H); s += cam[i].g * d; resto -= d; i++; }
      if (resto > 1e-9) s += cam[cam.length - 1].g * resto;
      z = NA == null ? 0 : Math.max(0, prof - NA);
      return s - GW * z;
    }
    function dsig(px, z) { return sap.reduce(function (t, s) { return t + sigmaRet(s.q, s.x - s.B / 2, s.x + s.B / 2, -s.L / 2, s.L / 2, px, 0, z); }, 0); }
    var res = N.novo("recalque");
    res.norma("ABNT NBR 6122 (recalques)");
    var saida = sap.map(function (s) {
      var z = 0, ri = 0, rc = 0, camadas = [], perfil = [];
      cam.forEach(function (c) {
        var n = Math.max(1, Math.ceil(c.H / FATIA)), dz = c.H / n, i, ci = 0, cc = 0, ds = 0;
        for (i = 0; i < n; i++) {
          var zm = z + (i + 0.5) * dz, d = dsig(s.x, zm), s0 = sigma0(Df + zm), sf = s0 + d;
          ds = Math.max(ds, d); perfil.push({ z: zm, ds: d, s0: s0 });
          if (c.E > 0) ci += d * dz / (c.E * 1000);
          if (c.Cc > 0 && s0 > 0) {
            var k = 1 / (1 + c.e0);
            if (c.sp > s0 && c.Cr > 0) cc += dz * k * (c.Cr * Math.log(Math.min(sf, c.sp) / s0) + (sf > c.sp ? c.Cc * Math.log(sf / c.sp) : 0)) / Math.LN10;
            else cc += dz * k * c.Cc * Math.log(sf / s0) / Math.LN10;
          }
        }
        camadas.push({ de: z, ate: z + c.H, imediato: ci * 1000, adensamento: cc * 1000, dsMax: ds }); ri += ci; rc += cc; z += c.H;
      });
      return { B: s.B, L: s.L, N: s.N, x: s.x, q: s.q, imediato: ri * 1000, adensamento: rc * 1000, total: (ri + rc) * 1000, camadas: camadas, perfil: perfil, fundo: dsig(s.x, z) };
    });
    res.premissa("Pressão líquida", saida.map(function (s) { return fmt(s.q, 0) + " kPa"; }).join(" e ") + " (carga × 1,1 de peso próprio" + (e.alivio ? ", menos o solo escavado" : "") + ")", "projetista");
    res.premissa("Tensões", "Newmark (Boussinesq), " + (sap.length > 1 ? "com a influência da sapata vizinha" : "sapata isolada") + "; ponto no centro", "Newmark (1935)");
    res.premissa("Recalque imediato", "Σ Δσ·H/Es, sem o confinamento lateral", "a favor da segurança");
    if (saida.some(function (s) { return s.adensamento > 0; })) res.premissa("Adensamento", "primário (Terzaghi), sem a evolução no tempo", "Terzaghi");
    res.pendencia("Es, Cc e e0 são do laudo ou de ensaio: o app não os tira do SPT.");
    res.pendencia("Rigidez da estrutura e recalque secundário não considerados.");
    var adm = num(e.admissivel, 0);
    saida.forEach(function (s, i) {
      var nome = saida.length > 1 ? "Sapata " + (i + 1) : "Sapata";
      /* sem o limite informado a linha fica "pendente": o número aparece, o veredito não */
      res.ver(nome + ": recalque total", s.total, adm > 0 ? adm : null, "mm", { fonte: adm > 0 ? "limite informado pelo projetista" : "" });
      if (s.fundo > 0.1 * s.q) res.pendencia(nome + ": abaixo da última camada o acréscimo ainda é " + fmt(100 * s.fundo / s.q, 0) + " % da pressão: informe camadas mais fundas (ou o impenetrável).");
    });
    if (!(adm > 0)) res.pendencia("Informe o recalque admissível da obra para o app conferir.");
    var distorcao = null;
    if (saida.length > 1) {
      var dr = Math.abs(saida[0].total - saida[1].total) / 1000 / dist;
      distorcao = { dr: Math.abs(saida[0].total - saida[1].total), v: dr, L: dist };
      res.ver("Distorção angular entre as sapatas (×1000)", dr * 1000, DIST_LIM * 1000, "", { soAviso: true, fonte: "limite usual 1/500 (Bjerrum, 1963)" });
    }
    return res.fechar({ assinatura: N.assinatura(e), Df: Df, NA: NA, camadas: cam, sapatas: saida, dist: dist, distorcao: distorcao, admissivel: adm });
  }

  var FundRecalque = { calcular: calcular, lerCamadas: lerCamadas, newmark: newmark, sigmaRet: sigmaRet };
  global.FundRecalque = FundRecalque;
  if (typeof module !== "undefined" && module.exports) module.exports = FundRecalque;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
