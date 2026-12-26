/* =========================================================================
 * detalheiso.js — DETALHE ISOMÉTRICO PARAMÉTRICO do hidrossanitário (motor puro, sem tela)
 *
 * planejar(o): do retângulo marcado na planta e dos AJUSTES da vista (giro,
 * inclinação, sistemas, paredes, corte das paredes, grupos de anotação e o que a
 * pessoa mexeu à mão) sai tudo o que a vista precisa: a câmera, a caixa do que
 * aparece, o quadro, a escala e as anotações.
 *
 * ⚠ NADA DAS ANOTAÇÕES É GRAVADO: elas são refeitas a cada desenho, sempre do
 * modelo em 3D (comprimento, altura e caimento NUNCA vêm da projeção). Só fica
 * gravado o que a PESSOA mexeu (aj[chave] = {dx, dy, texto, apagada}). Gravar as
 * anotações a cada mudança do modelo quebraria o Desfazer (cada edição de tubo
 * viraria duas) e deixaria número velho no papel.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(g, mod) {
    if (global[g]) return global[g];
    if (typeof require === "function") { try { return require(mod); } catch (e) { return null; } }
    return null;
  }
  function DC() { return dep("DetalheCorte", "./detalhecorte.js"); }

  var E = 1e-6, H_TEXTO = 2.5, FOLGA = 0.12;
  var INCL_ISO = 35.2644;   /* a isométrica de verdade: atan(1/√2) */
  var CANTOS = [{ giro: 45, rotulo: "Sudeste" }, { giro: 135, rotulo: "Nordeste" }, { giro: 225, rotulo: "Noroeste" }, { giro: 315, rotulo: "Sudoeste" }];
  var SIS = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"];
  var NOME_SIS = { agua_fria: "água fria", agua_quente: "água quente", esgoto: "esgoto", ventilacao: "ventilação", pluvial: "pluvial" };
  var OPCOES = [{ id: "", rotulo: "Tudo junto" }, { id: "agua_fria", rotulo: "Água fria" }, { id: "agua_quente", rotulo: "Água quente" }, { id: "esgoto", rotulo: "Esgoto" },
    { id: "ventilacao", rotulo: "Ventilação" }, { id: "esgoto+ventilacao", rotulo: "Esgoto e ventilação" }, { id: "pluvial", rotulo: "Pluvial" }];
  var GRUPOS = [{ id: "nomes", rotulo: "Nomes e diâmetros" }, { id: "comprimentos", rotulo: "Comprimentos" }, { id: "alturas", rotulo: "Alturas do piso" },
    { id: "caimento", rotulo: "Caimento (esgoto e pluvial)" }, { id: "pressao", rotulo: "Pressão (água fria e quente)" }];

  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function txt(v) { return v == null ? "" : String(v); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function br(v, casas) { return Number(v).toFixed(casas).replace(".", ","); }
  function normRet(r) { return { x0: Math.min(+r.x0, +r.x1), x1: Math.max(+r.x0, +r.x1), z0: Math.min(+r.z0, +r.z1), z1: Math.max(+r.z0, +r.z1) }; }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }

  var DetalheIso = {
    INCL_ISO: INCL_ISO, CANTOS: CANTOS, SIS: SIS, OPCOES: OPCOES, GRUPOS: GRUPOS,

    /* ------------------------------------------------------------ AJUSTES DA VISTA */
    listaDe: function (id) {
      var l = Array.isArray(id) ? id : txt(id).split("+"), out = [];
      SIS.forEach(function (s) { if (l.indexOf(s) >= 0) out.push(s); });
      return out.length === SIS.length ? [] : out;
    },
    idDe: function (lista) { return this.listaDe(lista).join("+"); },
    nomeSistemas: function (lista) {
      var n = this.listaDe(lista).map(function (s) { return NOME_SIS[s]; });
      return n.length > 1 ? n.slice(0, -1).join(", ") + " e " + n[n.length - 1] : (n[0] || "");
    },
    /* "Detalhe 3 - Isométrico água fria" */
    nomeVista: function (numero, lista) { var s = this.nomeSistemas(lista); return "Detalhe " + numero + " - Isométrico" + (s ? " " + s : ""); },

    /* o que a vista guarda dos ajustes, limpo (é o que o js/bimmodelovista.js normVista deixa passar) */
    normAjustes: function (q) {
      q = obj(q);
      var o = { giro: r4(((num(q.giro, 45) % 360) + 360) % 360), incl: r4(clamp(num(q.incl, INCL_ISO), 0, 90)), sis: this.listaDe(q.sis), par: {}, corte: null, grupos: {}, aj: {} };
      var par = obj(q.par);
      Object.keys(par).slice(0, 80).forEach(function (k) { o.par[k] = par[k] ? 1 : 0; });
      if (q.corte) {
        var c = {}, qc = obj(q.corte), tem = false;
        ["h", "o", "l", "n", "s"].forEach(function (k) { if (qc[k] != null && qc[k] !== "" && isFinite(+qc[k])) { c[k] = r4(k === "h" ? clamp(+qc[k], 0.05, 30) : clamp(+qc[k], -20, 20)); tem = true; } });
        if (tem) o.corte = c;
      }
      var g = obj(q.grupos);
      GRUPOS.forEach(function (x) { o.grupos[x.id] = g[x.id] === false || g[x.id] === 0 ? 0 : 1; });
      var aj = obj(q.aj);
      Object.keys(aj).slice(0, 400).forEach(function (k) {
        var a = obj(aj[k]), v = {}, tem2 = false;
        if (a.dx != null && isFinite(+a.dx) && a.dy != null && isFinite(+a.dy) && (+a.dx || +a.dy)) { v.dx = r4(+a.dx); v.dy = r4(+a.dy); tem2 = true; }
        if (a.texto != null && a.texto !== "") { v.texto = txt(a.texto).slice(0, 200); tem2 = true; }
        if (a.apagada) { v.apagada = 1; tem2 = true; }
        if (tem2) o.aj[k] = v;
      });
      return o;
    },

    /* ------------------------------------------------------------ CÂMERA
     * giro 0..360 em volta do prumo (0 = olhando do sul para o norte; 45 = do sudeste); inclinação 0 (de frente) .. 90 (de cima).
     * u = R·p, v = −U·p (o papel do BIM.fotoIso). */
    camara: function (giro, incl) {
      var th = num(giro, 45) * Math.PI / 180, ph = clamp(num(incl, INCL_ISO), 0, 90) * Math.PI / 180;
      var V = [Math.cos(ph) * Math.sin(th), Math.sin(ph), Math.cos(ph) * Math.cos(th)], R = [Math.cos(th), 0, -Math.sin(th)];
      var U = [V[1] * R[2] - V[2] * R[1], V[2] * R[0] - V[0] * R[2], V[0] * R[1] - V[1] * R[0]];
      return { giro: giro, incl: incl, sx: V[0] >= 0 ? 1 : -1, sz: V[2] >= 0 ? 1 : -1, V: V, R: R, U: U, Vh: [Math.sin(th), Math.cos(th)],
        x: function (p) { return p.x * R[0] + p.y * R[1] + p.z * R[2]; },
        y: function (p) { return -(p.x * U[0] + p.y * U[1] + p.z * U[2]); },
        prof: function (p) { return -(p.x * V[0] + p.y * V[1] + p.z * V[2]); } };
    },
    /* o canto de partida: o mesmo que o detalhe isométrico sempre escolheu (só as paredes do fundo; o "Olhar" manda no eixo dele) */
    giroInicial: function (estado, ret, olhar) {
      var c = DC().camaraIso(estado, normRet(ret), olhar);
      return r4(((Math.atan2(c.sx, c.sz) * 180 / Math.PI) + 360) % 360);
    },

    /* ------------------------------------------------------------ SISTEMAS */
    /* a rede só com os sistemas pedidos (vazio = tudo). Peça sem sistema só entra no "tudo junto" */
    filtrarRede: function (R, lista) {
      var sis = this.listaDe(lista);
      if (!sis.length || !R) return R;
      function quer(x) { return x && sis.indexOf(x.sistema) >= 0; }
      var tr = {}; arr(R.trechos).forEach(function (t) { tr[t.id] = t.sistema; });
      return { trechos: arr(R.trechos).filter(quer), conexoes: arr(R.conexoes).filter(quer), pecas: arr(R.pecas).filter(quer), acessorios: arr(R.acessorios).filter(quer),
        ligacoes: arr(R.ligacoes).filter(function (l) { return sis.indexOf(tr[l.trecho]) >= 0; }) };
    },
    /* quais sistemas existem dentro do retângulo (entre os do hidrossanitário) */
    sistemasNaRegiao: function (R, ret) {
      var d = DC().pecasNoRet(R, ret), tem = {};
      d.trechos.forEach(function (s) { tem[s.t.sistema] = 1; });
      d.pecas.forEach(function (q) { tem[q.o.sistema] = 1; });
      return SIS.filter(function (s) { return tem[s]; });
    },

    /* ------------------------------------------------------------ PAREDES */
    /* as paredes retas que encostam na região (com 15 cm de folga), com o lado em que estão */
    paredesPerto: function (estado, ret, area) {
      ret = normRet(ret);
      var a = area ? normRet(area) : ret, mx = (ret.x0 + ret.x1) / 2, mz = (ret.z0 + ret.z1) / 2, out = [];
      arr(estado && estado.caixas).forEach(function (c) {
        if (!c || c.tipo !== "parede" || c.arco) return;
        var emX = Math.abs(Math.cos(num(c.rotY, 0))) > 0.7, L = num(c.comprimento, 0) / 2, T = num(c.espessura, 0) / 2;
        var x0 = c.cx - (emX ? L : T), x1 = c.cx + (emX ? L : T), z0 = c.cz - (emX ? T : L), z1 = c.cz + (emX ? T : L);
        var ox = Math.min(x1, a.x1) - Math.max(x0, a.x0), oz = Math.min(z1, a.z1) - Math.max(z0, a.z0);
        if (emX ? !(ox > 0.05 && c.cz > a.z0 - 0.15 && c.cz < a.z1 + 0.15) : !(oz > 0.05 && c.cx > a.x0 - 0.15 && c.cx < a.x1 + 0.15)) return;
        var dif = emX ? c.cz - mz : c.cx - mx, meia = (emX ? ret.z1 - ret.z0 : ret.x1 - ret.x0) / 2;
        var lado = Math.abs(dif) < meia - 0.25 ? "do meio" : (emX ? (dif < 0 ? "norte" : "sul") : (dif < 0 ? "oeste" : "leste"));
        out.push({ id: c.id, emX: emX, lado: lado, fora: emX ? [0, dif < 0 ? -1 : 1] : [dif < 0 ? -1 : 1, 0], x0: x0, x1: x1, z0: z0, z1: z1,
          y0: num(c.cy, 0) - num(c.altura, 0) / 2, y1: num(c.cy, 0) + num(c.altura, 0) / 2, comprimento: num(c.comprimento, 0) });
      });
      return out;
    },
    /* aparece sozinha a parede do FUNDO (e a que fica de topo para quem olha); a escolha manual vence */
    paredesVistas: function (paredes, cam, manual) {
      manual = obj(manual);
      return arr(paredes).map(function (w) {
        var auto = w.fora[0] * cam.Vh[0] + w.fora[1] * cam.Vh[1] < 0.05 || cam.incl > 89;
        var vis = manual[w.id] == null ? auto : !!manual[w.id];
        var q = {}; Object.keys(w).forEach(function (k) { q[k] = w[k]; }); q.auto = auto; q.vis = vis; q.manual = manual[w.id] != null;
        return q;
      });
    },

    /* folga automática de cada lado: 12 cm só no fundo, para a parede encostada na borda entrar com a espessura */
    folgaAuto: function (cam) {   /* a das PAREDES */
      var x = cam.Vh[0], z = cam.Vh[1];
      return { o: x > -0.05 ? 0.12 : 0, l: x < 0.05 ? 0.12 : 0, n: z > -0.05 ? 0.12 : 0, s: z < 0.05 ? 0.12 : 0 };
    },

    /* ------------------------------------------------------------ PLANEJAR
     * o = { estado, R (rede inteira), ret, piso, teto, escala, loucas, fichaDe, acabamento,
     *       aj (normAjustes), vista (id, para os ids das anotações),
     *       dados: { pressao(famInst, sistema) → "Pm …\nPju …"|null, semPressao: "por que não há", minimo(trechoId, sistema) → pct|null },
     *       semAnotacoes: true (a prévia do giro) } */
    planejar: function (o) {
      o = o || {};
      var D = DC();
      if (!D) return { ok: false, motivo: "O desenho do detalhe não carregou." };
      if (!o.ret) return { ok: false, motivo: "Desenhe o retângulo na planta." };
      var ret = normRet(o.ret);
      if (ret.x1 - ret.x0 < 0.1 || ret.z1 - ret.z0 < 0.1) return { ok: false, motivo: "Região pequena demais: marque dois cantos mais afastados." };
      var aj = this.normAjustes(o.aj), cam = this.camara(aj.giro, aj.incl);
      var R = this.filtrarRede(o.R, aj.sis), inteiro = D.pecasNoRet(R, ret);
      if (aj.sis.length && !inteiro.trechos.length && !inteiro.pecas.length) {
        var ha = this.sistemasNaRegiao(o.R, ret);
        return { ok: false, semSistema: true, motivo: "Nesta região não há tubulação de " + this.nomeSistemas(aj.sis) + ". " +
          (ha.length ? "Aqui há " + this.nomeSistemas(ha) + ": marque outra região ou escolha outro sistema." : "Marque a região onde passam os tubos.") };
      }
      var laje = D.lajeSob(o.estado, ret, Number(o.piso)), piso = laje ? laje.topo : num(o.piso, 0), teto = num(o.teto, piso + 3);
      var F = D.faixaDe({ piso: piso, teto: teto, loucas: o.loucas }, ret, inteiro), base = F.base;
      /* o PONTO de utilização (a ligação do tubo no aparelho: chuveiro a 2,10 m, por exemplo) entra inteiro, para ter a altura H escrita */
      arr(R && R.ligacoes).forEach(function (l) {
        if (!l || l.tipo !== "aparelho" || !(l.x >= ret.x0 && l.x <= ret.x1 && l.z >= ret.z0 && l.z <= ret.z1)) return;
        if (l.y <= teto && l.y + 0.15 > F.topo) F.topo = Math.min(teto, l.y + 0.15);
      });
      /* ⚠ o RAMAL QUE ALIMENTA aparece: numa região só com torneira baixa (cozinha) o desenho era cortado a 1,25 m e a água que vem por cima sumia. Só quando, naquele
         sistema de água, não sobra nenhum trecho deitado dentro do desenho; sobe até o mais baixo deles, nunca acima das paredes (o barrilete continua fora) */
      var comFolga = D.pecasNoRet(R, { x0: ret.x0 - FOLGA, x1: ret.x1 + FOLGA, z0: ret.z0 - FOLGA, z1: ret.z1 + FOLGA });   /* o ramal corre dentro da parede, fora do retângulo */
      var altoPar = this.paredesPerto(o.estado, ret, ret).reduce(function (m, w) { return Math.max(m, w.y1); }, -Infinity), limite = Math.min(teto, altoPar > piso ? altoPar : teto);
      ["agua_fria", "agua_quente"].forEach(function (sis) {
        /* o toco que sai da parede para a torneira também é deitado, mas não é ramal: só conta o que corre 20 cm ou mais */
        var hs = arr(comFolga.trechos).filter(function (s) { return !s.vertical && s.t.sistema === sis && Math.abs(s.b.x - s.a.x) + Math.abs(s.b.z - s.a.z) >= 0.2; }).map(function (s) { return Math.max(s.a.y, s.b.y); });
        if (!hs.length || hs.some(function (y) { return y <= F.topo; })) return;
        var y = Math.min.apply(null, hs); if (y <= limite) F.topo = Math.min(teto, y + 0.15);
      });
      /* CORTE DA PAREDE: separado do limite da tubulação (baixar a parede não corta tubo nem peça). Subir a parede acima do limite
         automático sobe o limite junto — quem pede parede até o teto quer ver o que sobe por ela */
      var c = aj.corte || {}, altura = c.h != null ? c.h : F.topo - piso, topo = Math.max(F.topo, piso + altura);
      var fa = this.folgaAuto(cam);
      /* parede que aparece (inclusive a ligada à mão, de frente) entra com a espessura: sem a folga do lado dela a caixa a cortava inteira */
      var area = { x0: ret.x0 - (c.o > 0 ? c.o : 0), x1: ret.x1 + (c.l > 0 ? c.l : 0), z0: ret.z0 - (c.n > 0 ? c.n : 0), z1: ret.z1 + (c.s > 0 ? c.s : 0) };
      var paredes = this.paredesVistas(this.paredesPerto(o.estado, ret, area), cam, aj.par);
      paredes.forEach(function (w) { if (w.vis && w.lado !== "do meio") fa[w.fora[0] < 0 ? "o" : w.fora[0] > 0 ? "l" : w.fora[1] < 0 ? "n" : "s"] = 0.12; });
      /* ⚠ o TUBO tem a folga dos quatro lados, seja qual for o giro: ele corre embutido na parede da borda. Com a folga só no fundo, olhando do outro lado a
         prumada e o ramal inteiros saíam do desenho (26/12, giro 200°: sobravam só as bolinhas dos registros) */
      var tubo = { x0: ret.x0 - FOLGA, x1: ret.x1 + FOLGA, z0: ret.z0 - FOLGA, z1: ret.z1 + FOLGA };
      var par = { x0: ret.x0 - (c.o != null ? c.o : fa.o), x1: ret.x1 + (c.l != null ? c.l : fa.l), z0: ret.z0 - (c.n != null ? c.n : fa.n), z1: ret.z1 + (c.s != null ? c.s : fa.s) };
      if (par.x1 - par.x0 < 0.05) par.x1 = par.x0 + 0.05;
      if (par.z1 - par.z0 < 0.05) par.z1 = par.z0 + 0.05;
      var tMin = [tubo.x0, base, tubo.z0], tMax = [tubo.x1, topo, tubo.z1];
      var pMin = [par.x0, base, par.z0], pMax = [par.x1, piso + altura, par.z1];
      var min = [Math.min(tMin[0], pMin[0]), base, Math.min(tMin[2], pMin[2])], max = [Math.max(tMax[0], pMax[0]), Math.max(tMax[1], pMax[1]), Math.max(tMax[2], pMax[2])];

      paredes.forEach(function (w) {
        var b = { x0: Math.max(w.x0, par.x0), x1: Math.min(w.x1, par.x1), z0: Math.max(w.z0, par.z0), z1: Math.min(w.z1, par.z1), y0: Math.max(w.y0, base), y1: Math.min(w.y1, piso + altura) };
        w.caixa = b.x1 - b.x0 > 0.005 && b.z1 - b.z0 > 0.005 && b.y1 - b.y0 > 0.005 ? b : null;
        w.poly = w.caixa ? DetalheIso.contorno(w.caixa, cam) : null;
      });
      var vistas = paredes.filter(function (w) { return w.vis && w.caixa; });

      var caixa = { x0: tubo.x0, x1: tubo.x1, z0: tubo.z0, z1: tubo.z1 }, dentro = D.naAltura(D.pecasNoRet(R, caixa), base, topo);
      var us = [], vs = [];
      function cabe(x, y, z, f) { var q = { x: x, y: y, z: z }, u = cam.x(q), v = cam.y(q); us.push(u - f, u + f); vs.push(v - f, v + f); }
      function caixaCabe(x0, x1, y0, y1, z0, z1) { [x0, x1].forEach(function (x) { [y0, y1].forEach(function (y) { [z0, z1].forEach(function (z) { cabe(x, y, z, 0); }); }); }); }
      caixaCabe(min[0], max[0], base, piso, min[2], max[2]);
      vistas.forEach(function (w) { var b = w.caixa; caixaCabe(b.x0, b.x1, b.y0, b.y1, b.z0, b.z1); });
      dentro.trechos.forEach(function (t) { cabe(t.a.x, t.a.y, t.a.z, 0.08); cabe(t.b.x, t.b.y, t.b.z, 0.08); });
      dentro.pecas.forEach(function (q) { cabe(q.p.x, q.p.y, q.p.z, 0.1); });
      D.loucasNoRet(o.loucas, caixa).forEach(function (l) {
        caixaCabe(clamp(l.x0, tubo.x0, tubo.x1), clamp(l.x1, tubo.x0, tubo.x1), clamp(l.y0, base, topo), clamp(l.y1, base, topo), clamp(l.z0, tubo.z0, tubo.z1), clamp(l.z1, tubo.z0, tubo.z1));
      });
      var rc = { x0: r4(Math.min.apply(null, us) - 0.02), y0: r4(Math.min.apply(null, vs) - 0.02), x1: r4(Math.max.apply(null, us) + 0.02), y1: r4(Math.max.apply(null, vs) + 0.02) };
      var escala = D.escalaDe(o.escala, rc.x1 - rc.x0, rc.y1 - rc.y0);

      var p = { ok: true, motivo: "", piso: r4(piso), base: r4(base), topo: r4(topo), alturaParede: r4(altura), recorte: rc, escala: escala,
        cam: cam, ajustes: aj, ret: ret, paredes: paredes, caixaPar: par, caixaTubo: tubo, dentro: dentro,
        parCortes: vistas.map(function (w) { var b = w.caixa; return { x0: r4(b.x0), x1: r4(b.x1), y0: r4(b.y0), y1: r4(b.y1), z0: r4(b.z0), z1: r4(b.z1) }; }),
        iso: { sx: cam.sx, sz: cam.sz, V: cam.V, R: cam.R, U: cam.U, min: min.map(r4), max: max.map(r4), tMin: tMin.map(r4), tMax: tMax.map(r4), pMin: pMin.map(r4), pMax: pMax.map(r4),
          paredes: vistas.map(function (w) { return w.id; }), sis: aj.sis },
        itens: [], faltas: [] };
      if (!o.semAnotacoes) this.anotar(o, p, R, laje);
      return p;
    },

    /* o contorno (envoltória convexa) de uma caixa projetada: para clicar na parede e para o desenho do corte */
    contorno: function (b, cam) {
      var pts = [];
      [b.x0, b.x1].forEach(function (x) { [b.y0, b.y1].forEach(function (y) { [b.z0, b.z1].forEach(function (z) { var q = { x: x, y: y, z: z }; pts.push([cam.x(q), cam.y(q)]); }); }); });
      pts.sort(function (a, c) { return a[0] - c[0] || a[1] - c[1]; });
      function lado(o, a, c) { return (a[0] - o[0]) * (c[1] - o[1]) - (a[1] - o[1]) * (c[0] - o[0]); }
      function meia(l) { var h = []; l.forEach(function (p) { while (h.length > 1 && lado(h[h.length - 2], h[h.length - 1], p) <= 1e-12) h.pop(); h.push(p); }); h.pop(); return h; }
      return meia(pts).concat(meia(pts.slice().reverse())).map(function (p) { return [r4(p[0]), r4(p[1])]; });
    },

    /* ------------------------------------------------------------ ANOTAÇÕES (derivadas) */
    hash: function (s) { var h = 5381; s = txt(s); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); },
    idItem: function (vista, chave) { return "di|" + vista + "|" + this.hash(chave); },

    anotar: function (o, p, R, laje) {
      var self = this, D = DC(), cam = p.cam, rc = p.recorte, escala = p.escala, k = escala / 1000, h = H_TEXTO * k, G = p.ajustes.grupos, aj = p.ajustes.aj;
      var dentro = p.dentro, piso = p.piso, dados = o.dados || {}, caixa = p.caixaTubo;
      function XY(q) { return [cam.x(q), cam.y(q)]; }
      function apagada(ch) { return !!(aj[ch] && aj[ch].apagada); }
      function textoDe(ch, t) { return aj[ch] && aj[ch].texto ? aj[ch].texto : t; }

      /* 1) os PONTOS de utilização dentro do desenho (a ligação do tubo no aparelho). Cada um ganha UMA chamada no tubo que o alimenta: nome do tubo, aparelho,
         altura H do piso e pressão. ⚠ Altura ou pressão soltas não diziam de quê (26/12) */
      var colunas = [], porChave = {}, ditos = {}, omitir = {};
      function chamada(ch, texto, ponto, uid) {
        if (apagada(ch) || porChave[ch] != null) return;
        if (ditos[texto]) return; ditos[texto] = 1;   /* dois pontos iguais em tudo: uma chamada só */
        porChave[ch] = uid || ""; colunas.push({ uid: ch, texto: textoDe(ch, texto), ponto: ponto });
      }
      var sisTr = {}, trecho = {}; arr(R && R.trechos).forEach(function (t) { sisTr[t.id] = t.sistema; trecho[t.id] = t; });
      var tem = {}; dentro.trechos.forEach(function (s) { tem[s.t.sistema] = 1; });
      var variosSis = Object.keys(tem).length > 1;
      function noDesenho(q) { return q.x >= caixa.x0 - E && q.x <= caixa.x1 + E && q.z >= caixa.z0 - E && q.z <= caixa.z1 + E && q.y >= p.base - E && q.y <= p.topo + E; }
      var pontos = arr(R && R.ligacoes).filter(function (l) { return l && l.famInst != null && l.tipo === "aparelho" && noDesenho(l) && /^(agua_fria|agua_quente|esgoto|pluvial)$/.test(sisTr[l.trecho]); })
        .map(function (l) { return { id: l.famInst, sis: sisTr[l.trecho], tr: l.trecho, x: +l.x, y: +l.y, z: +l.z }; });
      function ficha(uid) { var f = o.fichaDe ? o.fichaDe(uid) : null; return f && f.titulo ? f : null; }
      function nomeSis(f) { return f && f.sistema && f.sistema.nome ? f.sistema.nome.toUpperCase() : ""; }
      var deAgua = pontos.filter(function (q) { return /^agua_/.test(q.sis); }), semValor = 0, negativas = 0;
      pontos.forEach(function (q) {
        var agua = /^agua_/.test(q.sis), pr = null, H = q.y - piso;
        if (G.pressao && agua) { pr = dados.pressao ? dados.pressao(q.id, q.sis) : null; if (!pr) semValor++; else if (/-\d/.test(pr)) negativas++; }
        var alt = G.alturas && H >= 0.03 ? "H = " + br(H, 2) : "";
        if (!pr && !alt) return;   /* só o nome do tubo: a chamada comum dele já diz */
        var t = trecho[q.tr], f = t && ficha("edit:" + q.tr), nomeT = "", sn = nomeSis(f);
        if (G.nomes && f) { nomeT = D.nomeChamada(t, "tubo", f.titulo, "TUBO"); omitir[nomeT + "|" + sn] = 1; if (variosSis && sn) nomeT += " - " + sn; }
        var apar = o.aparelho ? txt(o.aparelho(q.id)).replace(/\s*\([^)]*\)/g, "").toUpperCase() : "";   /* o complemento entre parênteses do catálogo só alonga a chamada */
        chamada("p:" + q.id + ":" + q.sis, [nomeT, apar, alt, pr].filter(function (x) { return !!x; }).join("\n"), XY(q), "edit:" + q.id);
      });
      if (semValor) p.faltas.push(semValor === deAgua.length
        ? "Pressão não escrita: " + (dados.semPressao || "o resultado do cálculo não traz estes pontos.")
        : "Pressão escrita em " + (deAgua.length - semValor) + " de " + deAgua.length + " pontos: os outros não estão no resultado do cálculo.");
      /* o número sai como o cálculo deu, preto, sem carimbo no papel; o aviso fica aqui, para quem está montando a folha */
      if (negativas) p.faltas.push("Item a confirmar: pressão abaixo de zero em " + negativas + " ponto(s). Confira a altura da caixa d'água e o traçado antes de emitir.");

      /* 2) nomes (tipo + material + Ø) e, na chamada da peça, a altura do registro. Parede e laje não são explicadas: o assunto é o hidro */
      var registros = dentro.pecas.filter(function (q) { return q.grupo === "acessorios" && /^(registro|valvula)/.test(txt(q.o.acessorio)); });
      var alturaReg = {};
      if (G.alturas) registros.forEach(function (q) { var H = q.p.y - piso; if (H >= 0.03) alturaReg["edit:" + q.o.id] = "\nH = " + br(H, 2); });
      var citados = {};
      if (G.nomes) {
        var ret = p.ret, amb = o.acabamento ? o.acabamento({ x: (ret.x0 + ret.x1) / 2, z: (ret.z0 + ret.z1) / 2 }) : null;
        var frenteZ = cam.sz > 0 ? ret.z1 : ret.z0;
        var iso = { arquitetura: function (por) {
          if (amb && txt(amb.acabPiso)) por("piso", "PISO ACABADO", [0.25, 0.4, 0.6, 0.75, 0.12, 0.88].map(function (f) { return XY({ x: ret.x0 + (ret.x1 - ret.x0) * f, y: piso, z: frenteZ - cam.sz * (ret.z1 - ret.z0) * 0.12 }); }));
        } };
        var al = D.alvos({ estado: o.estado, linha: { prof: 0 }, V: cam, iso: iso, recorte: rc, escala: escala, dentro: dentro, piso: piso, laje: laje, fichaDe: o.fichaDe, ret: caixa, topo: p.topo, base: p.base, loucas: o.loucas, frente: 0,
          semSaida: true, omitir: omitir, comSistema: variosSis, sufixo: function (uid) { return alturaReg[uid] || ""; } });
        /* ⚠ a chave da chamada com altura é a PEÇA: pelo texto, mudar a altura no modelo perdia o que a pessoa tinha movido ou apagado */
        al.chamadas.forEach(function (q) { citados[q.uid] = 1; chamada(alturaReg[q.uid] ? "r:" + q.uid : "n:" + q.texto, q.texto, q.ponto, q.uid); });
        p.pecas = al.pecas;
      }
      /* registro que não ganhou chamada (escondido atrás de outra peça, ou nomes desligados): a altura dele não se perde */
      registros.forEach(function (q) {
        var uid = "edit:" + q.o.id, f = alturaReg[uid] && !citados[uid] ? ficha(uid) : null; if (!f) return;
        var nome = D.nomeChamada(q.o, "acessorio", f.titulo), sn = nomeSis(f);
        chamada("r:" + uid, nome + (variosSis && sn ? " - " + sn : "") + alturaReg[uid], XY(q.p), uid);
      });

      /* 3) comprimento e caimento: só ao longo do tubo. Tubo menor que o texto não ganha número (solto na lateral ninguém sabia de qual era) */
      var rotulos = [];
      var gravidade = function (s) { return s === "esgoto" || s === "pluvial"; };
      dentro.trechos.forEach(function (s) {
        var t = s.t, a = t.p1, b = t.p2, dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz), hz = Math.sqrt(dx * dx + dz * dz);
        var comp = G.comprimentos && L >= 0.1 - E ? br(L, 2) + " m" : "", caim = "";
        if (G.caimento && gravidade(t.sistema) && !s.vertical && hz >= 0.1 && Math.abs(dy) < hz) {
          var pct = Math.abs(dy) / hz * 100, mn = dados.minimo ? dados.minimo(t.id, t.sistema) : null;
          caim = "i=" + br(pct, 1) + "%" + (mn != null && pct < mn - 0.05 ? " (mín. " + br(mn, 1) + "%)" : "");
        }
        var ch = "c:" + t.id;
        if ((!comp && !caim) || apagada(ch)) return;
        var A = XY(s.a), B = XY(s.b), op = [];
        if (comp && caim) op.push(comp + "  " + caim);
        if (caim) op.push(caim);   /* no esgoto, sem lugar para os dois, o caimento vale mais que o comprimento */
        if (comp) op.push(comp);
        var mexido = aj[ch] && (aj[ch].texto || aj[ch].dx != null);
        rotulos.push({ chave: ch, opcoes: aj[ch] && aj[ch].texto ? [aj[ch].texto] : op, a: A, b: B, r: D_raio(t.dn), uid: "edit:" + t.id, fica: !!mexido, caim: !!caim });
      });

      var arrumado = this.arrumar({ colunas: colunas, rotulos: rotulos, dentro: dentro, cam: cam, rc: rc, escala: escala, loucas: D.loucasNoRet(o.loucas, caixa) });
      if (arrumado.semCaimento) p.faltas.push("Caimento não escrito em " + arrumado.semCaimento + " trecho(s): o tubo é curto demais para o texto. Marque uma região menor ou use uma escala maior.");

      /* 4) o que a pessoa moveu à mão: o TEXTO anda, a ponta continua na peça */
      var vista = o.vista || "";
      p.itens = arrumado.itens.map(function (it) {
        var ch = it.chave, a = aj[ch], q = { op: "anot2d", id: self.idItem(vista, ch), vista: vista, chaveIso: ch, uid: porChave[ch] || it.uid || "" };
        Object.keys(it.item).forEach(function (k2) { q[k2] = it.item[k2]; });
        if (a && a.dx != null) { q.x = r4(q.x + a.dx); q.y = r4(q.y + a.dy); }
        return q;
      });
      return p;
    },

    /* NADA EM CIMA DE NADA: primeiro os números ao longo dos tubos (só onde o retângulo do texto não toca tubo, peça nem outro número); depois as chamadas em duas
       colunas fora do desenho, com as linhas fugindo dos tubos e desses números */
    arrumar: function (o) {
      var D = DC(), self = this, escala = o.escala, k = escala / 1000, h = H_TEXTO * k, cam = o.cam;
      var base = [], obst = [];   /* o que já está desenhado: tubos e peças */
      o.dentro.trechos.forEach(function (s) {
        var A = [cam.x(s.a), cam.y(s.a)], B = [cam.x(s.b), cam.y(s.b)];
        base.push({ tubo: s.t.id, pts: faixa(A, B, D_raio(s.t.dn) + 0.2 * k) }); obst.push({ a: A, b: B, r: D_raio(s.t.dn) });
      });
      o.dentro.pecas.forEach(function (q) { var x = cam.x(q.p), y = cam.y(q.p), r = D_raio(q.o.dn) * 1.3; base.push({ peca: q.o.id, pts: [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]] }); });
      var loucas = o.loucas.map(function (l) {
        var xs = [], ys = [];
        [l.x0, l.x1].forEach(function (x) { [l.y0, l.y1].forEach(function (y) { [l.z0, l.z1].forEach(function (z) { var q = { x: x, y: y, z: z }; xs.push(cam.x(q)); ys.push(cam.y(q)); }); }); });
        var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), ex = (x1 - x0) * 0.18, ey = (y1 - y0) * 0.18;
        return { pts: [[x0 + ex, y0 + ey], [x1 - ex, y0 + ey], [x1 - ex, y1 - ey], [x0 + ex, y1 - ey]] };
      });
      var postos = [], semCaimento = 0;
      function livre(pol, comLouca) {
        var i;
        for (i = 0; i < base.length; i++) if (toca(pol, base[i].pts)) return false;
        for (i = 0; i < postos.length; i++) if (toca(pol, postos[i].pol)) return false;
        if (comLouca) for (i = 0; i < loucas.length; i++) if (toca(pol, loucas[i].pts)) return false;
        return true;
      }
      /* forcado: a pessoa escreveu ou moveu este número — ele não some porque o tubo encolheu */
      function tentar(r, texto, comLouca, forcado) {
        var A = r.a, B = r.b, dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), w = self.largura(texto, escala);
        if (!forcado && L < w) return null;
        var ang = L > 1e-9 ? Math.atan2(dy, dx) * 180 / Math.PI : 0; if (ang > 90 - 0.5) ang -= 180; else if (ang <= -90 - 0.5) ang += 180;
        if (Math.abs(ang - 90) < 0.5) ang = -90;
        var rd = ang * Math.PI / 180, ux = Math.cos(rd), uy = Math.sin(rd), upx = uy, upy = -ux, f = [0.5, 0.33, 0.67, 0.2, 0.8], d = [r.r + 0.7 * k, r.r + 1.8 * k, r.r + 3.2 * k];
        for (var i = 0; i < d.length; i++) for (var j = 0; j < f.length; j++) for (var s = 0; s < 2; s++) {
          var m = [A[0] + dx * f[j], A[1] + dy * f[j]], sobe = s === 0 ? d[i] : -(d[i] + h);
          var x = m[0] + upx * sobe, y = m[1] + upy * sobe, pol = [];
          [[-w / 2, -h], [w / 2, -h], [w / 2, 0.2 * h], [-w / 2, 0.2 * h]].forEach(function (c) { pol.push([x + c[0] * ux - c[1] * uy, y + c[0] * uy + c[1] * ux]); });
          if (forcado || livre(pol, comLouca)) return { item: { tipo: "texto", x: r4(x), y: r4(y), texto: texto, tipoTexto: "tdet", alinhH: "Centro", rot: r4(ang) }, pol: pol };
        }
        return null;
      }
      /* os mais curtos primeiro: têm menos lugares para escolher */
      var ordem = o.rotulos.slice().sort(function (a, b) { return comprimento(a) - comprimento(b); });
      function comprimento(r) { return Math.abs(r.b[0] - r.a[0]) + Math.abs(r.b[1] - r.a[1]); }
      ordem.forEach(function (r) {
        var q = null;
        for (var i = 0; i < r.opcoes.length && !q; i++) q = tentar(r, r.opcoes[i], true) || tentar(r, r.opcoes[i], false);
        if (!q && r.fica) q = tentar(r, r.opcoes[0], false, true);
        if (!q) { if (r.caim) semCaimento++; return; }
        if (r.caim && q.item.texto.indexOf("i=") < 0) semCaimento++;
        q.chave = r.chave; q.uid = r.uid; postos.push(q);
      });
      postos.forEach(function (q) { for (var i = 0; i < 4; i++) obst.push({ a: q.pol[i], b: q.pol[(i + 1) % 4], r: 0 }); });
      var col = D.colunas(o.colunas, o.rc, escala, obst);
      var itens = col.chamadas.map(function (c) {
        return { chave: c.uid, item: { tipo: "texto", x: c.x, y: c.y, texto: c.texto, tipoTexto: "tdet", comLider: true, lx: r4(c.ponto[0]), ly: r4(c.ponto[1]), alinhH: c.lado === "esq" ? "Direita" : "Esquerda", cot: c.cot } };
      });
      postos.forEach(function (q) { itens.push({ chave: q.chave, uid: q.uid, item: q.item }); });
      return { itens: itens, semCaimento: semCaimento };
    },
    largura: function (texto, escala) {
      var D = DC(), b = D.caixaTexto({ texto: texto, lado: "dir", x: 0, y: 0 }, escala);
      return b.x1 - b.x0;
    },
    toca: toca
  };

  function D_raio(dn) { var d = parseFloat(txt(dn).split(/[x×]/)[0]); return (d > 0 ? d : 50) / 2000; }
  /* o retângulo estreito em volta de um segmento */
  function faixa(A, B, r) {
    var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy);
    var ux = L > 1e-9 ? dx / L : 1, uy = L > 1e-9 ? dy / L : 0, nx = -uy * r, ny = ux * r;
    return [[A[0] + nx - ux * r, A[1] + ny - uy * r], [B[0] + nx + ux * r, B[1] + ny + uy * r], [B[0] - nx + ux * r, B[1] - ny + uy * r], [A[0] - nx - ux * r, A[1] - ny - uy * r]];
  }
  /* dois polígonos convexos se sobrepõem? (eixos separadores) */
  function toca(A, B) {
    function separa(P) {
      for (var i = 0; i < P.length; i++) {
        var a = P[i], b = P[(i + 1) % P.length], nx = b[1] - a[1], ny = a[0] - b[0];
        if (!nx && !ny) continue;
        var a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity, j, v;
        for (j = 0; j < A.length; j++) { v = A[j][0] * nx + A[j][1] * ny; if (v < a0) a0 = v; if (v > a1) a1 = v; }
        for (j = 0; j < B.length; j++) { v = B[j][0] * nx + B[j][1] * ny; if (v < b0) b0 = v; if (v > b1) b1 = v; }
        if (a1 <= b0 + 1e-9 || b1 <= a0 + 1e-9) return true;
      }
      return false;
    }
    return !separa(A) && !separa(B);
  }

  global.DetalheIso = DetalheIso;
  if (typeof module !== "undefined" && module.exports) module.exports = DetalheIso;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
