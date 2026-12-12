/* =====================================================================
 * infdrengaleriadim.js - DIMENSIONAMENTO ASSISTIDO DA GALERIA (INF-6). Motor puro ES5.                       global InfDrenGaleriaDim
 * Mesma ideia do esgoto (js/infesgotodim.js), com o criterio da galeria pluvial (IPR-724 6.5, p. 297-301): para cada trecho, de montante para jusante,
 * o menor diametro (serie comercial; nunca menor que o maior diametro que chega ao PV nem que o diametro minimo) cuja declividade mais baixa fecha:
 *   y/D <= yDmax na vazao de projeto ; V >= velMin ; recobrimento minimo a jusante (o tubo acompanha o terreno) ; V <= velMax (se nao fecha, passa ao diametro maior).
 * Escolha entre os que fecham: o menor diametro cuja declividade nao passa da do terreno (opc.seguirTerreno !== false); sem nenhum assim (terreno plano), o menor que fecha.
 * Secoes retangulares (celulas) entram em opc.celulas = [{B,H}] (ordenadas por area depois dos circulares). NUNCA decide sozinho: devolve o modelo PROPOSTO e as mudancas.
 * ===================================================================== */
(function (global) {
  "use strict";
  function GL() { return global.InfDrenGaleria || (typeof require === "function" ? require("./infdrengaleria.js") : null); }
  function Tab() { return global.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function teto(v) { return Math.ceil(v * 1e5 - 1e-7) / 1e5; }

  function dimensionar(m, crit, opc) {
    opc = opc || {};
    var G = GL(), novo = clone(m); novo.criterio = Object.assign({}, m.criterio || {}, crit || {});
    var c = novo.criterio, o = novo.opcoes || {}, faltas = ["velMax", "velMin", "yDmax", "diamMin", "recobMin"].filter(function (k) { return num(c[k], null) == null; });
    if (faltas.length) return { ok: false, motivo: "Sem criterio informado: " + faltas.join(", ") + " (IPR-724 6.5 ou norma municipal; InfDrenGaleria.criterioPadrao()).", pendencias: faltas.map(function (k) { return "Informar " + k; }) };
    var dns = arr(opc.diametros).length ? arr(opc.diametros).map(function (d) { return num(d.interno, num(d.dn, 0)); }) : Tab().dados.serieDN.slice();
    var serie = dns.filter(function (d) { return d > 0; }).sort(function (a, b) { return a - b; }).map(function (d) { return { forma: "circular", diam: d, alt: d / 1000 }; });
    arr(opc.celulas).slice().sort(function (a, b) { return a.B * a.H - b.B * b.H; }).forEach(function (s) { serie.push({ forma: "retangular", B: s.B, H: s.H, diam: s.H * 1000, alt: s.H }); });
    var velMax = num(c.velMax, 4.5), velMin = num(c.velMin, 1), yDmax = num(c.yDmax, 0.85), diamMin = num(c.diamMin, 400), recobMin = num(c.recobMin, 0.6), esp = Math.max(0, num(o.espParede, 0));
    var nPad = num(opc.nPadrao, null), IMAXABS = num(opc.declMaxAbsoluta, 0.5), IMIN = num(opc.declMinima, 0.0005);
    var orig = {}; arr(novo.trechos).forEach(function (t) { orig[String(t.id)] = { forma: t.forma, diam: t.diam, B: t.B, H: t.H, decl: t.decl }; });
    arr(novo.trechos).forEach(function (t) { if (!(num(t.n, 0) > 0) && nPad != null) t.n = nPad; if (!t.travado) { var s0 = serie.filter(function (s) { return s.forma !== "circular" || s.diam >= diamMin; })[0] || serie[0]; t.forma = s0.forma; t.diam = s0.diam; t.B = s0.B; t.H = s0.H; t.decl = Math.max(IMIN, 0.001); } });
    var N = G.normalizar(novo); if (!N.ok) return { ok: false, motivo: N.erros[0], erros: N.erros };
    var antes = G.calcular(m), mud = {}, avisos = [], naoFechou = {}, ixT = {}, ixN = {};
    arr(novo.trechos).forEach(function (t) { ixT[String(t.id)] = t; }); arr(novo.nos).forEach(function (n) { ixN[String(n.id)] = n; });
    for (var oi = 0; oi < N.ordem.length; oi++) {
      var nid = N.ordem[oi], tid = N.saida[nid]; if (!tid) continue; var t = ixT[tid]; if (t.travado) continue;
      var r0 = G.calcular(novo); if (!r0.ok) return { ok: false, motivo: r0.motivo, erros: r0.erros, pendencias: r0.pendencias || [] };
      var rt = r0.trechos[tid], Q = rt.qFim, L = rt.comp, nM = Number(t.n), zJus = Number(ixN[String(t.para)].cota);
      var altEnt = 0; N.entra[nid].forEach(function (e) { altEnt = Math.max(altEnt, num(ixT[e].diam, 0)); });
      var antT = orig[tid], escolhido = null, motivos = [];
      var cands = [], zMont = Number(ixN[String(t.de)].cota), Ld = (zMont - zJus) / L;
      for (var q = 0; q < serie.length; q++) {
        var s = serie[q]; if (s.diam < altEnt - 1e-9 || (s.forma === "circular" && s.diam < diamMin - 1e-9)) continue;
        var sec = G.secDe({ forma: s.forma, diam: s.diam, B: s.B, H: s.H });
        var Ilam = G.declParaLamina(sec, nM, Q, yDmax); if (Ilam == null) Ilam = 0;
        var Vfn = function (I) { return G.estado(sec, nM, I, Q).V; };
        var Ivel = Q > 0 ? G.declParaMonotona(Vfn, velMin, IMIN, IMAXABS) : IMIN; if (Ivel == null) continue;
        var Inec = Math.max(IMIN, Ilam, Ivel), I = Inec, k, Cup = null;
        for (k = 0; k < 4; k++) {
          t.forma = s.forma; t.diam = s.diam; t.B = s.B; t.H = s.H; t.decl = teto(I);
          var rr = G.calcular(novo); if (!rr.ok) break; Cup = rr.nos[nid].cotaFundoSaida;
          var Icob = (Cup - (zJus - recobMin - s.alt - esp)) / L, In = Math.max(Inec, Icob);
          if (Math.abs(In - I) < 1e-9) { I = In; break; } I = In;
        }
        var Icobf = Cup != null ? (Cup - (zJus - recobMin - s.alt - esp)) / L : 0;
        if (I > IMAXABS) continue;
        if (G.estado(sec, nM, teto(I), Q).V > velMax + 1e-9) continue;     /* veloz demais: tenta o diametro maior (mais lento para a mesma vazao) */
        cands.push({ s: s, I: teto(I), Ilam: Ilam, Ivel: Ivel, Icob: Icobf });
      }
      /* escolha: por padrao o menor diametro cuja declividade NAO passa da do terreno (o tubo acompanha o terreno, sem aprofundar a vala); se nenhum cabe (terreno plano), o menor que fecha */
      escolhido = cands.length ? cands[0] : null;
      if (opc.seguirTerreno !== false && Ld > 0) { var seg = cands.filter(function (x) { return x.I <= Ld + 1e-9; })[0]; if (seg) escolhido = seg; }
      if (!escolhido) {
        var d = serie[serie.length - 1]; t.forma = d.forma; t.diam = Math.max(d.diam, altEnt); t.B = d.B; t.H = d.H; t.decl = Math.max(IMIN, 0.001); naoFechou[tid] = 1;
        avisos.push("Trecho " + tid + ": nenhuma secao da serie fecha o criterio (lamina, velocidades): fica a maior e o trecho segue FORA do criterio.");
      } else {
        t.forma = escolhido.s.forma; t.diam = escolhido.s.diam; t.B = escolhido.s.B; t.H = escolhido.s.H; t.decl = escolhido.I;
        if (escolhido.Icob > Math.max(escolhido.Ilam, escolhido.Ivel, IMIN) + 1e-9) motivos.push("recobrimento minimo (o tubo acompanha o terreno)");
        else if (escolhido.Ivel >= escolhido.Ilam && escolhido.Ivel > IMIN + 1e-12) motivos.push("velocidade minima (auto-limpeza)");
        else if (escolhido.Ilam > IMIN + 1e-12) motivos.push("lamina maxima y/D");
        else motivos.push("declividade minima");
      }
      if (Math.abs(num(antT.diam, 0) - t.diam) > 1e-9 || Math.abs(num(antT.decl, 0) - t.decl) > 1e-12 || antT.forma !== t.forma) mud[tid] = { trecho: tid, de: { forma: antT.forma, diam: antT.diam, decl: antT.decl }, para: { forma: t.forma, diam: t.diam, B: t.B, decl: t.decl }, motivos: motivos };
    }
    var depois = G.calcular(novo), rest = depois.ok ? depois.foraCriterio : [];
    return { ok: true, modelo: novo, mudancas: Object.keys(mud).map(function (k) { return mud[k]; }), antes: antes.ok ? { foraCriterio: antes.foraCriterio } : null, depois: depois.ok ? { foraCriterio: rest, resultado: depois } : null,
      converge: depois.ok && rest.length === 0, foraCriterio: rest, avisos: avisos.concat(depois.ok ? depois.avisos : []), pendencias: depois.ok ? depois.pendencias : [], serie: serie, fonteSerie: Tab().dados.serieFonte };
  }
  var API = { VERSAO: 1, dimensionar: dimensionar };
  global.InfDrenGaleriaDim = API; if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
