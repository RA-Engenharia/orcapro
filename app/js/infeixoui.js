/* =====================================================================
 * infeixoui.js — TELA DOS EIXOS E GREIDES (INF-3, NativBIM Infra). Fiação fina sobre os motores js/infeixo*.js.
 *
 * O QUE ESTÁ AQUI
 *   · A FERRAMENTA "Eixo" (sub p11-eixo do js/bimterrenoui.js): clique os PIs na planta ou no 3D, Enter cria. O raio e a transição
 *     dos PIs novos vêm das Propriedades da ferramenta; depois se edita tudo no PAINEL.
 *   · O PAINEL (janela flutuante): abas Perfil e greide (terreno + greide, PIV arrastável ou por tabela), Eixo e curvas (PIs, raio,
 *     transição, superelevação, seção, critério de projeto), Notas de serviço (CSV ; e ,) e Prancha (planta-perfil em PDF).
 *   · O DESENHO: na planta (estacas a cada 20 m, rótulo a cada 100 m, curvas, pontos notáveis) e no 3D (eixo e greide sobre o terreno).
 *   · A PERSISTÊNCIA: ops `infEixo` (PIs, seção, critério) e `infGreide` (PIVs), uma lista de objetos (nunca lista dentro de lista);
 *     a última op de cada id vale; `infEixoApagar` apaga. O js/infops.js as preserva; o replay do BimEdit as ignora.
 * A parte pura (opEixo, opGreide, eixosDasOps, dadosDe) roda no Node (tools/test-infeixoui.js).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function PF() { return dep("InfEixoPerfil", "./infeixoperfil.js"); }
  function SE() { return dep("InfEixoSecao", "./infeixosecao.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function fm(v, c) { return fin(Number(v)) && v != null ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var MAX_PTS = 500;

  /* ------------------------------------------------------------------ PURO: OPS */
  function critEixo(c) { c = c || {}; return { raioMin: num(c.raioMin, null), lsMin: num(c.lsMin, null), tangenteMin: num(c.tangenteMin, null), superelevMax: num(c.superelevMax, null), fonte: txt(c.fonte).slice(0, 200) }; }
  function opEixo(def) {
    def = def || {};
    var pis = arr(def.pis).slice(0, MAX_PTS).map(function (p) { return { x: r4(num(p && p.x, 0)), z: r4(num(p && p.z, 0)), r: Math.max(0, r4(num(p && p.r, 0))), ls: Math.max(0, r4(num(p && p.ls, 0))) }; });
    if (pis.length < 2 || !def.id) return null;
    var s = def.secao || {};
    return { op: "infEixo", id: String(def.id), nome: txt(def.nome).slice(0, 80), pis: pis, estacaInicial: num(def.estacaInicial, 0), estaca: num(def.estaca, 20) > 0 ? num(def.estaca, 20) : 20, anguloNorte: num(def.anguloNorte, 0),
      topoId: def.topoId == null ? undefined : String(def.topoId), fh: num(def.fh, null), passoNotas: num(def.passoNotas, null) > 0 ? num(def.passoNotas, null) : undefined, criterio: critEixo(def.criterio),
      secao: { larguraE: num(s.larguraE, 3.5), larguraD: num(s.larguraD, 3.5), caimento: num(s.caimento, 2), superelevMax: num(s.superelevMax, null),
        super: arr(s.super).slice(0, MAX_PTS).map(function (q) { return { pi: num(q && q.pi, 0), e: num(q && q.e, 0), lt: num(q && q.lt, 0), fracao: num(q && q.fracao, 0.5), sl: num(q && q.sl, 0) }; }) } };
  }
  function opGreide(def) {
    def = def || {};
    var pivs = arr(def.pivs).slice(0, MAX_PTS).map(function (p) { return { s: r4(num(p && p.s, 0)), y: r4(num(p && p.y, 0)), l: Math.max(0, r4(num(p && p.l, 0))), k: Math.max(0, r4(num(p && p.k, 0))) }; });
    if (pivs.length < 2 || !def.eixoId) return null;
    var c = def.criterio || {};
    return { op: "infGreide", id: String(def.id || ("g-" + def.eixoId)), eixoId: String(def.eixoId), pivs: pivs, criterio: { rampaMax: num(c.rampaMax, null), rampaMin: num(c.rampaMin, null), kMinConvexa: num(c.kMinConvexa, null), kMinConcava: num(c.kMinConcava, null), fonte: txt(c.fonte).slice(0, 200) } };
  }
  /* a lista de ops → { eixos: [{ eixo, greide }] } (a última op de cada id vale; apagar remove) */
  function eixosDasOps(ops) {
    var E = {}, G = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infEixo" && o.id != null) { if (!E[o.id]) ordem.push(String(o.id)); E[o.id] = o; }
      else if (o.op === "infGreide" && o.eixoId != null) G[o.eixoId] = o;
      else if (o.op === "infEixoApagar" && o.alvo != null) { delete E[o.alvo]; delete G[o.alvo]; ordem = ordem.filter(function (k) { return k !== String(o.alvo); }); }
    });
    var vistos = {};
    return ordem.filter(function (k) { if (vistos[k] || !E[k]) return false; vistos[k] = 1; return true; }).map(function (k) { return { eixo: E[k], greide: G[k] || null }; });
  }
  /* tudo que a tela precisa de um eixo: eixo, greide, via, terreno, perfil (sem notas: calculam sob demanda) */
  function dadosDe(par, st) {
    var X = EX(), P = PF(), SS = SE(), B = BT(), eixo = par.eixo, g = par.greide, S = null;
    var tr = st && st.terreno, topo = tr && arr(tr.topos).filter(function (t) { return eixo.topoId == null || String(t.id) === String(eixo.topoId); })[0];
    if (topo && B) { try { S = B.superficieDe(st, topo.id); } catch (e) { S = null; } }
    var A = X.calcular(eixo), G = g && arr(g.pivs).length >= 2 ? P.greide(g) : null;
    var via = A.ok && G && G.ok ? SS.criarVia(A, G, eixo.secao) : null;
    var perfil = A.ok && S && S.ok ? P.perfilTerreno(A, S) : null;
    return { eixo: eixo, greideOp: g, A: A, G: G, via: via, S: S && S.ok ? S : null, perfil: perfil, topoId: topo ? topo.id : null };
  }
  /* PIs clicados → op (raio e Ls iguais para os PIs de dentro; 0 = sem curva) */
  function opDeCliques(pts, r, ls, id, nome, topoId) {
    var p = arr(pts); if (p.length < 2) return null;
    return opEixo({ id: id, nome: nome, topoId: topoId, pis: p.map(function (q, i) { return { x: q.x, z: q.z, r: i > 0 && i < p.length - 1 ? num(r, 0) : 0, ls: i > 0 && i < p.length - 1 ? num(ls, 0) : 0 }; }) });
  }

  /* ------------------------------------------------------------------ DESENHO (planta e 3D) */
  /* RÓTULOS COMO TRAÇO (vetor): o texto do vínculo CAD do motor 2D tem corpo fixo de 2,2 mm de PAPEL (2,2·escala/1000 m): numa vista de 400 m em 1:200 dá
     ~1 px de altura e some (era a "largura 0" medida). O rótulo da estaca de 100 m, dos PIs e dos pontos notáveis é desenhado aqui em traços, com altura em
     METROS do terreno (proporcional ao tamanho do eixo), e portanto legível já na vista inteira; as estacas de 20 m seguem como texto do vínculo (aparecem com zoom). */
  var GLIFOS = { "0": [[[0, 0], [3, 0], [3, 5], [0, 5], [0, 0]]], "1": [[[1.5, 0], [1.5, 5], [0.5, 4]]], "2": [[[0, 5], [3, 5], [3, 2.5], [0, 2.5], [0, 0], [3, 0]]], "3": [[[0, 5], [3, 5], [3, 0], [0, 0]], [[0.8, 2.5], [3, 2.5]]],
    "4": [[[0, 5], [0, 2.5], [3, 2.5]], [[3, 5], [3, 0]]], "5": [[[3, 5], [0, 5], [0, 2.5], [3, 2.5], [3, 0], [0, 0]]], "6": [[[3, 5], [0, 5], [0, 0], [3, 0], [3, 2.5], [0, 2.5]]], "7": [[[0, 5], [3, 5], [1, 0]]],
    "8": [[[0, 0], [3, 0], [3, 5], [0, 5], [0, 0]], [[0, 2.5], [3, 2.5]]], "9": [[[3, 0], [3, 5], [0, 5], [0, 2.5], [3, 2.5]]], "+": [[[0.5, 2.5], [2.5, 2.5]], [[1.5, 1.5], [1.5, 3.5]]], ",": [[[1.3, 0.6], [1, -0.8]]], ".": [[[1, 0], [1.3, 0]]],
    "P": [[[0, 0], [0, 5], [3, 5], [3, 2.5], [0, 2.5]]], "I": [[[0.5, 5], [2.5, 5]], [[1.5, 5], [1.5, 0]], [[0.5, 0], [2.5, 0]]], "T": [[[0, 5], [3, 5]], [[1.5, 5], [1.5, 0]]], "S": [[[3, 5], [0, 5], [0, 2.5], [3, 2.5], [3, 0], [0, 0]]],
    "C": [[[3, 5], [0, 5], [0, 0], [3, 0]]], "R": [[[0, 0], [0, 5], [3, 5], [3, 2.5], [0, 2.5]], [[1.2, 2.5], [3, 0]]], "N": [[[0, 0], [0, 5], [3, 0], [3, 5]]], "E": [[[3, 5], [0, 5], [0, 0], [3, 0]], [[0, 2.5], [2.2, 2.5]]], " ": [] };
  /* texto em traços: ancora no ponto (x, z) pelo canto esquerdo da linha de base; z da planta cresce para baixo, o glifo cresce para cima */
  function glifos(t, x, z, h) {
    var sc = h / 5, seg = [], cx = x, ch, i, k, pl, a;
    String(t).toUpperCase().split("").forEach(function (c) {
      var g = GLIFOS[c]; if (g) { for (k = 0; k < g.length; k++) { pl = g[k]; for (i = 0; i + 1 < pl.length; i++) seg.push(cx + pl[i][0] * sc, z - pl[i][1] * sc, cx + pl[i + 1][0] * sc, z - pl[i + 1][1] * sc); } }
      cx += 4 * sc;
    });
    return seg;
  }
  function largura(t, h) { return String(t).length * 4 * h / 5; }
  function segsEixo(D, passoPoli) {
    var X = EX(), A = D.A, seg = [], tx = [], i;
    var xs = A.pis.map(function (p) { return p.x; }), zs = A.pis.map(function (p) { return p.z; });
    var ext = Math.max(Math.max.apply(null, xs) - Math.min.apply(null, xs), Math.max.apply(null, zs) - Math.min.apply(null, zs), 40), h = Math.min(Math.max(ext / 110, 1.2), 12);
    var pl = X.polilinha(A, passoPoli || 2);
    for (i = 0; i + 1 < pl.length; i++) seg.push(pl[i].x, pl[i].z, pl[i + 1].x, pl[i + 1].z);
    X.estacas(A, A.estaca, false).forEach(function (e) {
      var idx = Math.round(e.s / A.estaca), grande = idx % 5 === 0, L = grande ? 2.2 : 1.1, a = X.coordenada(A, e.s, -L), b = X.coordenada(A, e.s, L);
      seg.push(a.x, a.z, b.x, b.z);
      if (grande) { var t = X.coordenada(A, e.s, L + 1.5 + h * 0.6); seg = seg.concat(glifos(e.estaca, t.x - largura(e.estaca, h) / 2, t.z + h / 2, h)); }
      else { var t2 = X.coordenada(A, e.s, L + 1.2); tx.push([t2.x, t2.z, e.estaca]); }
    });
    A.pis.forEach(function (p, k) {
      seg.push(p.x - 0.8, p.z, p.x + 0.8, p.z, p.x, p.z - 0.8, p.x, p.z + 0.8);
      var cv = A.curvas.filter(function (c) { return c.pi === k && c.tem; })[0], dx = 1, dz = -1;
      if (cv && cv.centro) { dx = p.x - cv.centro[0]; dz = p.z - cv.centro[1]; var l = Math.sqrt(dx * dx + dz * dz) || 1; dx /= l; dz /= l; }
      var t = "PI" + k, w = largura(t, h), off = 1.5 + h * 0.4;
      seg = seg.concat(glifos(t, p.x + dx * (off + w / 2 * Math.abs(dx)) - w / 2, p.z + dz * (off + h / 2 * Math.abs(dz)) + h / 2, h));
    });
    A.notaveis.forEach(function (n) {
      if (n.tipo === "INICIO" || n.tipo === "FIM") return;
      var q = X.coordenada(A, n.s, 0), t = X.coordenada(A, n.s, -(2.2 + h * 0.6)), w = largura(n.rotulo, h * 0.8);
      seg = seg.concat(glifos(n.rotulo, t.x - w / 2, t.z + h * 0.4, h * 0.8));
      seg.push(q.x, q.z, X.coordenada(A, n.s, -2.2).x, X.coordenada(A, n.s, -2.2).z);
    });
    return { seg: seg, tx: tx, altura: h };
  }

  /* ------------------------------------------------------------------ UI */
  var InfEixoUI = {
    VERSAO: 1, opEixo: opEixo, opGreide: opGreide, eixosDasOps: eixosDasOps, dadosDe: dadosDe, opDeCliques: opDeCliques, segsEixo: segsEixo,
    _ui: null, _painel: null, _aba: "perfil", _id: null, _cache: null,
    cfg: { r: 100, ls: 40 },

    ativo: function () { return !!(global.document && this._ui && this._ui.ativo && this._ui.ativo()); },
    _estado: function () { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; },
    _ops: function () { var b = global.BIM; try { return b && b.editarOps ? b.editarOps() : []; } catch (e) { return []; } },
    lista: function () {
      var st = this._estado(), self = this;
      return eixosDasOps(this._ops()).map(function (p) { return dadosDe(p, st); });
    },
    atual: function () {
      var l = this.lista(), id = this._id, d = l.filter(function (x) { return String(x.eixo.id) === String(id); })[0];
      if (!d && l.length) { d = l[l.length - 1]; this._id = d.eixo.id; }
      return d || null;
    },
    novoId: function () { var ui = this._ui, e = "eix" + Date.now().toString(36); return e; },
    _enviar: function (o) { var b = global.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(o); return !!(b && b.instOp && b.instOp(o)); },
    salvarEixo: function (def) { var o = opEixo(def); if (!o) return false; this._enviar(o); return true; },
    salvarGreide: function (def) { var o = opGreide(def); if (!o) return false; this._enviar(o); return true; },
    apagar: function (id) { this._enviar({ op: "infEixoApagar", id: "ap" + Date.now().toString(36), alvo: String(id) }); if (String(this._id) === String(id)) this._id = null; },
    toast: function (m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} },

    /* ---------------- ferramenta */
    registrar: function (R, reg, ui) {
      this._ui = ui; var self = this;
      if (!R || !reg) return false;
      R.acrescentar("massa-terreno", "Massa e terreno", "Eixos e greides", [
        { id: "p11-eixo", rotulo: "Eixo", icone: "regua", grande: true, tipo: "alterna", dica: "Eixo por PIs: clique os pontos de interseção na planta (ou no 3D) e Enter. O raio e a transição dos PIs novos estão nas Propriedades; depois se edita tudo no painel (Eixo e curvas). Curva circular simples ou com transição em clotoide, estaqueamento de 20 m." },
        { id: "inf-greide", rotulo: "Perfil e\ngreide", icone: "planta", grande: true, dica: "Abre o perfil longitudinal: terreno sob o eixo e o greide por PIVs (arraste o PIV ou use a tabela), com curva vertical parabólica por L ou K, rampas e cota vermelha." },
        { id: "inf-curvas", rotulo: "Eixo e\ncurvas", icone: "tabela", grande: true, dica: "Tabela de PIs e curvas (raio, transição, superelevação, seção da pista, critério de projeto) com todos os elementos: AC, T, D, E, Ls, θs, Xs, Ys, p, q, TS, SC, CS, ST." },
        { id: "inf-notas", rotulo: "Notas de\nserviço", icone: "nota", grande: true, dica: "Notas de serviço por estaca (terreno, greide, cota vermelha, rampa, bordas), volumes de corte e aterro por seção e diagrama de Brückner pelo eixo. CSV com ; ou ,." },
        { id: "inf-prancha", rotulo: "Prancha\nplanta-perfil", icone: "importar", grande: true, dica: "Gera a prancha planta-perfil em série (A1, PDF): planta e perfil por folha com sobreposição e linha de emenda, quadro de curvas, greide e superelevação." }
      ]);
      reg["inf-greide"] = function () { self.abrirPainel("perfil"); return true; };
      reg["inf-curvas"] = function () { self.abrirPainel("eixo"); return true; };
      reg["inf-notas"] = function () { self.abrirPainel("notas"); return true; };
      reg["inf-prancha"] = function () { self.abrirPainel("prancha"); return true; };
      return true;
    },

    /* ---------------- planta 2D e 3D */
    anotarPlanta: function () {
      var out = [], X = EX(); if (!X) return out;
      try { this.lista().forEach(function (d) { if (!d.A.ok) return; var s = segsEixo(d, 2); out.push({ id: "inf-eixo-" + d.eixo.id, seg: s.seg, tx: s.tx });
        if (d.via && d.via.ok) { var bE = [], bD = [], A = d.A; for (var s0 = A.def.estacaInicial; s0 <= A.sFim + 1e-6; s0 += 2) { var sc = d.via.secaoNoEixo(Math.min(s0, A.sFim)); bE.push(sc.bordaE.x, sc.bordaE.z); bD.push(sc.bordaD.x, sc.bordaD.z); }
          var sg = []; [bE, bD].forEach(function (b) { for (var i = 0; i + 3 < b.length; i += 2) sg.push(b[i], b[i + 1], b[i + 2], b[i + 3]); }); out.push({ id: "inf-pista-" + d.eixo.id, seg: sg, tx: [] }); } }); } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },
    /* As linhas do eixo, do greide, da borda e as estacas ficam num grupo à parte (userData.infEixoLinhas) que só aparece com a ferramenta de eixo armada, o painel Eixo aberto ou o botão
       "Mostrar eixo" ligado: por padrão a vista da rua fica limpa, sem linha colorida por cima da pista. */
    _verEixo: false,
    verLinhas: function (armado) { return !!(this._verEixo || this._painel || armado); },
    ligarVer: function (v) { this._verEixo = !!v; return this._verEixo; },
    desenhar3d: function (grp0, T3, st, mat) {
      var X = EX(), P = PF(), B = BT(); if (!X || !grp0 || !T3) return;
      var grp = new T3.Group(); grp.name = "inf-eixo-linhas"; grp.userData.infEixoLinhas = true; grp.visible = this.verLinhas(!!(global.BimTerrenoUI && global.BimTerrenoUI._eixoArmado && global.BimTerrenoUI._eixoArmado())); grp0.add(grp);
      try {
        this.lista().forEach(function (d) {
          if (!d.A.ok) return;
          var A = d.A, pl = X.polilinha(A, 2), pos = [], pg = [], pv = [];
          function yT(x, z) { if (!d.S) return null; var y = B.cota(d.S, x, z); return y; }
          for (var i = 0; i < pl.length; i++) {
            var q = pl[i], y = yT(q.x, q.z); if (y == null) y = d.G && d.G.ok ? P.cota(d.G, q.s) : 0;
            pos.push([q.x, y + 0.15, q.z]);
            if (d.G && d.G.ok) pg.push([q.x, P.cota(d.G, q.s) + 0.05, q.z]);
          }
          function linha(P3, cor) { if (P3.length < 2) return; var a = []; for (var k = 0; k + 1 < P3.length; k++) a.push(P3[k][0], P3[k][1], P3[k][2], P3[k + 1][0], P3[k + 1][1], P3[k + 1][2]); var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(a, 3)); var ln = new T3.LineSegments(g, new T3.LineBasicMaterial({ color: cor, depthTest: false })); ln.raycast = function () {}; ln.renderOrder = 997; grp.add(ln); }
          linha(pos, 0xf2b01e); linha(pg, 0x1f6feb);
          if (d.via && d.via.ok) [-1, 1].forEach(function (lado) { var bp = []; for (var s = A.def.estacaInicial; s <= A.sFim + 1e-6; s += 2) { var sc = d.via.secaoNoEixo(Math.min(s, A.sFim)), o = lado < 0 ? sc.bordaE : sc.bordaD; bp.push([o.x, o.cota + 0.03, o.z]); } linha(bp, 0x16a34a); });
          /* estacas de 20 m: tracinho vertical */
          var tk = []; X.estacas(A, A.estaca, false).forEach(function (e) { var q = X.coordenada(A, e.s, 0), y = yT(q.x, q.z); if (y == null) return; var h = Math.round(e.s / A.estaca) % 5 === 0 ? 2.2 : 1.2; tk.push(q.x, y, q.z, q.x, y + h, q.z); });
          if (tk.length) { var g2 = new T3.BufferGeometry(); g2.setAttribute("position", new T3.Float32BufferAttribute(tk, 3)); var l2 = new T3.LineSegments(g2, new T3.LineBasicMaterial({ color: 0xf2b01e, depthTest: false })); l2.raycast = function () {}; l2.renderOrder = 997; grp.add(l2); }
        });
      } catch (e) { /* o desenho nunca derruba o 3D */ }
    },

    /* ---------------- painel */
    _el: function (tag, at, filhos) {
      var d = global.document, e = d.createElement(tag), k;
      if (at) for (k in at) { if (k === "style") e.style.cssText = at[k]; else if (k === "texto") e.textContent = at[k]; else if (k.indexOf("on") === 0) e[k] = at[k]; else e.setAttribute(k, at[k]); }
      arr(filhos).forEach(function (f) { if (f == null) return; e.appendChild(typeof f === "string" ? d.createTextNode(f) : f); });
      return e;
    },
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
    abrirPainel: function (aba, id) {
      var d = global.document; if (!d) return false;
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { if (aba) this._aba = aba; if (id != null) this._id = id; this.render(); try { this._painel.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada (js/infjanela.js): só se atualiza */
      if (aba) this._aba = aba; if (id != null) this._id = id;
      if (!this._painel) {
        var p = this._el("div", { id: "inf-eixo-painel", style: "position:fixed;right:14px;top:84px;width:980px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:99999;font:12px/1.35 Arial,Helvetica,sans-serif" });
        d.body.appendChild(p); this._painel = p;
      }
      this._posicionar(); this.render(); return true;
    },
    /* encaixa na ÁREA DE TRABALHO (abaixo da fita e da barra de abas), nunca sobre a fita */
    _posicionar: function () {
      var p = this._painel, d = global.document; if (!p || !d) return;
      var ar = d.querySelector(".rv-area") || d.querySelector(".rv-centro"), r = ar && ar.getBoundingClientRect ? ar.getBoundingClientRect() : null;
      if (!r || !(r.width > 200)) { p.style.top = "190px"; return; }
      var w = Math.min(980, r.width - 16);
      p.style.left = Math.max(r.right - w - 8, 0) + "px"; p.style.right = "auto"; p.style.top = (r.top + 6) + "px"; p.style.width = w + "px"; p.style.maxHeight = Math.max(r.height - 14, 240) + "px";
    },
    render: function () {
      var self = this, p = this._painel; if (!p) return;
      var rolagem = p.scrollTop; p.innerHTML = "";
      /* JANELA PADRÃO (js/infjanela.js): barra com arrastar, minimizar, ampliar e fechar; o cabeçalho próprio (abas) fica logo abaixo dela */
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-eixo", titulo: "Eixos e greides", rolar: true, aoFechar: function () { self.fechar(); } }); } catch (eJan) {}
      var lista = this.lista(), at = this.atual(), E = this._el.bind(this);
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;position:sticky;top:36px;z-index:2" });
      cab.appendChild(E("b", { texto: "Eixos e greides" }));
      var sel = E("select", { style: "margin-left:8px;max-width:220px", onchange: function () { self._id = sel.value; self.render(); } }, lista.map(function (x) { var o = E("option", { value: x.eixo.id, texto: x.eixo.nome || ("Eixo " + x.eixo.id) }); if (at && String(x.eixo.id) === String(at.eixo.id)) o.selected = true; return o; }));
      cab.appendChild(sel);
      [["perfil", "Perfil e greide"], ["eixo", "Eixo e curvas"], ["notas", "Notas de serviço"], ["prancha", "Prancha"]].forEach(function (t) {
        cab.appendChild(E("button", { type: "button", "data-aba": t[0], style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:" + (self._aba === t[0] ? "#f2b01e" : "#27425d") + ";color:" + (self._aba === t[0] ? "#111" : "#fff"), texto: t[1], onclick: function () { self._aba = t[0]; self.render(); } }));
      });
      cab.appendChild(E("span", { style: "flex:1" }));
      if (at) cab.appendChild(E("button", { type: "button", style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:#7f1d1d;color:#fff", texto: "Apagar eixo", onclick: function () { if (global.confirm && !global.confirm("Apagar este eixo e o greide dele?")) return; self.apagar(at.eixo.id); self.render(); } }));
      cab.appendChild(E("button", { type: "button", "data-fechar": "1", style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:#374151;color:#fff", texto: "Fechar", onclick: function () { self.fechar(); } }));
      p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      if (!at) { corpo.appendChild(E("p", { texto: "Nenhum eixo ainda. Use a ferramenta Eixo (aba Massa e terreno › Eixos e greides): clique os PIs na planta ou no 3D e tecle Enter." })); return; }
      try {
        if (this._aba === "perfil") this._abaPerfil(corpo, at); else if (this._aba === "eixo") this._abaEixo(corpo, at); else if (this._aba === "notas") this._abaNotas(corpo, at); else this._abaPrancha(corpo, at);
      } catch (e) { corpo.appendChild(E("p", { style: "color:#b00020", texto: "Falha ao montar a aba: " + (e && e.message ? e.message : e) })); }
      p.scrollTop = rolagem;
    },
    _msgs: function (corpo, lista, cor) {
      var E = this._el.bind(this);
      arr(lista).forEach(function (m) { corpo.appendChild(E("div", { style: "color:" + (cor || "#b00020") + ";margin:2px 0", texto: "• " + m })); });
    },
    _campo: function (rot, valor, aoMudar, largura, tipo) {
      var E = this._el.bind(this), i = E("input", { type: tipo || "text", value: valor == null ? "" : String(valor), style: "width:" + (largura || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px" });
      i.onchange = function () { aoMudar(i.value); };
      return E("label", { style: "display:inline-flex;flex-direction:column;margin:0 8px 6px 0;font-size:11px;color:#374151" }, [rot, i]);
    },
    _tabela: function (cab, linhas, estilo) {
      var E = this._el.bind(this);
      return E("table", { style: "border-collapse:collapse;margin:6px 0;" + (estilo || "") }, [E("thead", null, [E("tr", null, cab.map(function (c) { return E("th", { style: "border:1px solid #cbd5e1;padding:2px 6px;background:#eef2f7;text-align:center;font-weight:600", texto: c }); }))]),
        E("tbody", null, linhas.map(function (l) { return E("tr", null, l.map(function (c) { return E("td", { style: "border:1px solid #e2e8f0;padding:2px 6px;text-align:right" }, [c == null ? "" : (typeof c === "object" ? c : String(c))]); })); }))]);
    },
    _baixar: function (nome, dados, mime) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(nome, dados, mime); return false; },

    /* ---- aba: perfil e greide */
    _abaPerfil: function (corpo, d) {
      var self = this, E = this._el.bind(this), X = EX(), P = PF(), eixo = d.eixo;
      if (!d.A.ok) { this._msgs(corpo, [d.A.motivo || "Eixo inválido"].concat(d.A.avisos)); return; }
      var gdef = d.greideOp ? clone(d.greideOp) : { id: "g-" + eixo.id, eixoId: eixo.id, pivs: [], criterio: {} };
      var bar = E("div", { style: "margin-bottom:6px" });
      if (!arr(gdef.pivs).length) {
        bar.appendChild(E("button", { type: "button", "data-criar-greide": "1", style: "padding:4px 10px;cursor:pointer", texto: "Criar greide sobre o terreno (ponto de partida: reta entre as pontas)", onclick: function () {
          var pt = d.perfil && d.perfil.ok ? d.perfil.pontos.filter(function (q) { return q.y != null; }) : [], y0 = pt.length ? pt[0].y : 0, y1 = pt.length ? pt[pt.length - 1].y : 0;
          gdef.pivs = [{ s: d.A.def.estacaInicial, y: Math.round(y0 * 100) / 100, l: 0, k: 0 }, { s: Math.round(d.A.sFim * 100) / 100, y: Math.round(y1 * 100) / 100, l: 0, k: 0 }];
          self.salvarGreide(gdef); self.render();
        } }));
        bar.appendChild(E("span", { style: "margin-left:8px;color:#6b7280", texto: "É só um começo: arraste os PIVs ou edite a tabela." }));
        corpo.appendChild(bar); return;
      }
      var G = d.G; bar.appendChild(E("button", { type: "button", style: "padding:3px 9px;cursor:pointer", texto: "+ PIV", onclick: function () { var v = gdef.pivs, a = v[v.length - 2], b = v[v.length - 1], s = (a.s + b.s) / 2; gdef.pivs.splice(v.length - 1, 0, { s: Math.round(s * 100) / 100, y: Math.round(((a.y + b.y) / 2) * 100) / 100, l: 0, k: 0 }); self.salvarGreide(gdef); self.render(); } }));
      bar.appendChild(E("span", { style: "margin-left:10px;color:#6b7280", texto: "Arraste um PIV no gráfico (a estaca e a cota mudam) ou use a tabela." }));
      corpo.appendChild(bar);
      /* gráfico */
      var W = 940, H = 300, ml = 52, mr = 10, mt = 10, mb = 26, s0 = d.A.def.estacaInicial, s1 = d.A.sFim, ymin = Infinity, ymax = -Infinity;
      var pts = d.perfil && d.perfil.ok ? d.perfil.pontos : [];
      pts.forEach(function (q) { if (q.y != null) { ymin = Math.min(ymin, q.y); ymax = Math.max(ymax, q.y); } });
      gdef.pivs.forEach(function (q) { ymin = Math.min(ymin, q.y); ymax = Math.max(ymax, q.y); });
      if (!isFinite(ymin)) { ymin = 0; ymax = 10; } var pad = Math.max(1, (ymax - ymin) * 0.08); ymin -= pad; ymax += pad;
      function XS(s) { return ml + (s - s0) / Math.max(s1 - s0, 1e-6) * (W - ml - mr); } function YS(y) { return mt + (ymax - y) / (ymax - ymin) * (H - mt - mb); }
      function SX(x) { return s0 + (x - ml) / (W - ml - mr) * (s1 - s0); } function SY(y) { return ymax - (y - mt) / (H - mt - mb) * (ymax - ymin); }
      var NS = "http://www.w3.org/2000/svg", svg = global.document.createElementNS(NS, "svg"); svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("data-perfil", "1"); svg.style.cssText = "background:#fafafa;border:1px solid #cbd5e1;touch-action:none";
      function n(tag, at2) { var e = global.document.createElementNS(NS, tag), k; for (k in at2) e.setAttribute(k, at2[k]); svg.appendChild(e); return e; }
      var passoY = (ymax - ymin) > 40 ? 5 : ((ymax - ymin) > 15 ? 2 : 1);
      for (var yy = Math.ceil(ymin / passoY) * passoY; yy <= ymax; yy += passoY) { n("line", { x1: ml, x2: W - mr, y1: YS(yy), y2: YS(yy), stroke: "#e5e7eb" }); var t = n("text", { x: ml - 4, y: YS(yy) + 3, "text-anchor": "end", "font-size": 10, fill: "#4b5563" }); t.textContent = fm(yy, 0); }
      for (var ss = Math.ceil(s0 / 100) * 100; ss <= s1; ss += 100) { n("line", { x1: XS(ss), x2: XS(ss), y1: mt, y2: H - mb, stroke: "#eef0f3" }); var t2 = n("text", { x: XS(ss), y: H - 10, "text-anchor": "middle", "font-size": 10, fill: "#4b5563" }); t2.textContent = X.estacaTxt(ss, d.A.estaca); }
      var tp = []; pts.forEach(function (q) { if (q.y == null) { if (tp.length > 1) n("polyline", { points: tp.join(" "), fill: "none", stroke: "#8b6b3d", "stroke-width": 1.4 }); tp = []; } else tp.push(XS(q.s).toFixed(1) + "," + YS(q.y).toFixed(1)); });
      if (tp.length > 1) n("polyline", { points: tp.join(" "), fill: "none", stroke: "#8b6b3d", "stroke-width": 1.4 });
      var gl = n("polyline", { fill: "none", stroke: "#1f6feb", "stroke-width": 2 }), gpts = [];
      function redesenhaGreide(pivs) { var g2 = P.greide({ pivs: pivs, criterio: gdef.criterio }); if (!g2.ok) return g2; var a = []; for (var s = s0; s <= s1 + 1e-6; s += Math.max(1, (s1 - s0) / 600)) a.push(XS(s).toFixed(1) + "," + YS(P.cota(g2, Math.min(s, s1))).toFixed(1)); gl.setAttribute("points", a.join(" ")); return g2; }
      redesenhaGreide(gdef.pivs);
      var alças = [];
      gdef.pivs.forEach(function (q, i) {
        var c = n("circle", { cx: XS(q.s), cy: YS(q.y), r: 6, fill: "#f2b01e", stroke: "#111", "stroke-width": 1.2, "data-piv": i, style: "cursor:grab" });
        c.addEventListener("pointerdown", function (ev) {
          ev.preventDefault(); c.setPointerCapture(ev.pointerId);
          var mover = function (e2) { var r = svg.getBoundingClientRect(), x = (e2.clientX - r.left) * W / r.width, y = (e2.clientY - r.top) * H / r.height; var ns = i === 0 || i === gdef.pivs.length - 1 ? q.s : Math.min(Math.max(SX(x), gdef.pivs[i - 1].s + 1), gdef.pivs[i + 1].s - 1), ny = SY(y); q.s = Math.round(ns * 100) / 100; q.y = Math.round(ny * 100) / 100; c.setAttribute("cx", XS(q.s)); c.setAttribute("cy", YS(q.y)); redesenhaGreide(gdef.pivs); };
          var soltar = function () { c.removeEventListener("pointermove", mover); c.removeEventListener("pointerup", soltar); self.salvarGreide(gdef); self.render(); };
          c.addEventListener("pointermove", mover); c.addEventListener("pointerup", soltar);
        });
      });
      try { if (global.InfBueiroUI && global.InfBueiroUI.anotarPerfil) global.InfBueiroUI.anotarPerfil(n, XS, YS, d); } catch (eBu) {}   /* INF-13: os bueiros que cruzam o eixo, como seção */
      corpo.appendChild(svg);
      corpo.appendChild(E("div", { style: "color:#6b7280;margin:2px 0 6px", texto: "Marrom: terreno sob o eixo (exato: cada estaca e cada cruzamento com a triangulação). Azul: greide. Pontos amarelos: PIVs." }));
      /* tabela dos PIVs */
      var linhas = gdef.pivs.map(function (q, i) {
        var curva = G && G.curvas.filter(function (c) { return c.piv === i && c.tem; })[0], r = G && G.rampas[i];
        function inp(campo, v, desab) { var e = E("input", { type: "text", value: v, style: "width:70px;text-align:right" }); e.setAttribute("data-piv-" + campo, i); if (desab) e.disabled = true; e.onchange = function () { var nv = num(e.value, NaN); if (!isFinite(nv)) { self.render(); return; } var g3 = clone(gdef); g3.pivs[i][campo] = nv; if (campo === "l") g3.pivs[i].k = 0; if (campo === "k") g3.pivs[i].l = 0; self.salvarGreide(g3); self.render(); }; return e; }
        var ext = i === 0 || i === gdef.pivs.length - 1;
        return [String(i), inp("s", fm(q.s, 2).replace(",", "."), false), inp("y", fm(q.y, 3).replace(",", "."), false), ext ? "—" : inp("l", q.l ? q.l : (curva ? fm(curva.l, 2).replace(",", ".") : ""), false), ext ? "—" : inp("k", q.k ? q.k : "", false), curva ? fm(curva.k, 2) : "—", r ? fm(r.pct, 3) + " %" : "—", curva ? fm(curva.pcv, 2) + " / " + fm(curva.ptv, 2) : "—", curva && curva.sExt != null ? curva.extremo + " " + fm(curva.sExt, 2) + " (cota " + fm(curva.yExt, 3) + ")" : "—",
          ext || gdef.pivs.length <= 2 ? "" : E("button", { type: "button", texto: "×", title: "Remover o PIV", onclick: function () { var g4 = clone(gdef); g4.pivs.splice(i, 1); self.salvarGreide(g4); self.render(); } })];
      });
      corpo.appendChild(this._tabela(["PIV", "Estaca (m)", "Cota (m)", "L (m)", "K (m/%)", "K efetivo", "Rampa seguinte", "PCV / PTV (m)", "Máx/Mín", ""], linhas));
      var cr = gdef.criterio || {}, bx = E("div", { style: "margin:4px 0" }, [E("b", { texto: "Critério de projeto do greide (entrada; sem valor padrão): " })]);
      [["rampaMax", "Rampa máx. (%)"], ["rampaMin", "Rampa mín. (%)"], ["kMinConvexa", "K mín. convexa"], ["kMinConcava", "K mín. côncava"], ["fonte", "Fonte"]].forEach(function (c) {
        bx.appendChild(self._campo(c[1], cr[c[0]] == null ? "" : cr[c[0]], function (v) { var g5 = clone(gdef); g5.criterio = g5.criterio || {}; g5.criterio[c[0]] = c[0] === "fonte" ? v : (v === "" ? null : num(v, null)); self.salvarGreide(g5); self.render(); }, c[0] === "fonte" ? 190 : 80));
      });
      corpo.appendChild(bx);
      if (G) { this._msgs(corpo, G.avisos); this._msgs(corpo, G.pendencias, "#92400e"); if (!G.ok) this._msgs(corpo, [G.motivo]); }
    },

    /* ---- aba: eixo e curvas */
    _abaEixo: function (corpo, d) {
      var self = this, E = this._el.bind(this), X = EX(), eixo = d.eixo;
      function gravar(fn) { var def = clone(eixo); fn(def); self.salvarEixo(def); self.render(); }
      corpo.appendChild(E("div", { style: "margin-bottom:4px" }, [
        this._campo("Nome", eixo.nome || "", function (v) { gravar(function (q) { q.nome = v; }); }, 160),
        this._campo("Estaca inicial (m)", eixo.estacaInicial, function (v) { gravar(function (q) { q.estacaInicial = num(v, 0); }); }, 90),
        this._campo("Estaca (m)", eixo.estaca, function (v) { gravar(function (q) { q.estaca = num(v, 20); }); }, 60),
        this._campo("Ângulo p/ norte verdadeiro (°)", eixo.anguloNorte, function (v) { gravar(function (q) { q.anguloNorte = num(v, 0); }); }, 90)]));
      var linhas = eixo.pis.map(function (p, i) {
        var ext = i === 0 || i === eixo.pis.length - 1;
        function inp(campo, v, desab, w) { var e = E("input", { type: "text", value: v, style: "width:" + (w || 70) + "px;text-align:right", "data-pi-campo": campo + i }); if (desab) e.disabled = true; e.onchange = function () { var nv = num(e.value, NaN); if (!isFinite(nv)) { self.render(); return; } gravar(function (q) { q.pis[i][campo] = nv; }); }; return e; }
        var pi = d.A.pis && d.A.pis[i];
        return ["PI" + i, pi ? pi.estaca : "—", inp("x", p.x, false, 90), inp("z", p.z, false, 90), ext ? "—" : inp("r", p.r, false), ext ? "—" : inp("ls", p.ls, false),
          ext || eixo.pis.length <= 2 ? "" : E("button", { type: "button", texto: "×", title: "Remover o PI", onclick: function () { gravar(function (q) { q.pis.splice(i, 1); }); } })];
      });
      corpo.appendChild(this._tabela(["PI", "Estaca", "x (m)", "z (m)", "Raio R (m)", "Ls (m, 0 = circular)", ""], linhas));
      /* seção e superelevação */
      var sc = eixo.secao || {}, bx = E("div", { style: "margin:4px 0" }, [E("b", { texto: "Seção da pista: " })]);
      [["larguraE", "Largura esquerda (m)"], ["larguraD", "Largura direita (m)"], ["caimento", "Caimento normal (%)"], ["superelevMax", "Superelev. máx. (%)"]].forEach(function (c) {
        bx.appendChild(self._campo(c[1], sc[c[0]] == null ? "" : sc[c[0]], function (v) { gravar(function (q) { q.secao = q.secao || {}; q.secao[c[0]] = v === "" ? null : num(v, null); }); }, 90));
      });
      corpo.appendChild(bx);
      var curvas = X.tabelaCurvas(d.A), sup = arr(sc.super);
      if (curvas.length) {
        var ls2 = curvas.map(function (c) {
          var q = sup.filter(function (s) { return s.pi === c.pi; })[0] || {};
          function inp(campo, v) { var e = E("input", { type: "text", value: v == null || v === 0 ? "" : v, style: "width:60px;text-align:right" }); e.setAttribute("data-sup-" + campo, c.pi); e.onchange = function () { gravar(function (def) { def.secao = def.secao || {}; var l = arr(def.secao.super).filter(function (s) { return s.pi !== c.pi; }), o = clone(q) || {}; o.pi = c.pi; o[campo] = num(e.value, 0); if (o.fracao == null) o.fracao = 0.5; l.push(o); def.secao.super = l; }); }; return e; }
          return ["C" + c.n, "PI" + c.pi, c.sentido, c.estacaTS, c.estacaSC || "—", c.estacaCS || "—", c.estacaST, inp("e", q.e), c.ls > 0 ? "= Ls" : inp("lt", q.lt), c.ls > 0 ? "—" : inp("fracao", q.fracao == null ? 0.5 : q.fracao), inp("sl", q.sl)];
        });
        corpo.appendChild(E("div", { style: "margin-top:6px" }, [E("b", { texto: "Superelevação por curva (entrada do projetista): e em %; Lt só na curva circular simples; fração = parte de Lt antes do PC (0 a 1); superlargura em m" })]));
        corpo.appendChild(this._tabela(["Curva", "PI", "Sent.", "TS/PC", "SC", "CS", "ST/PT", "e (%)", "Lt (m)", "Fração", "Superlarg. (m)"], ls2));
      }
      /* critério do eixo */
      var cr = eixo.criterio || {}, bc = E("div", { style: "margin:4px 0" }, [E("b", { texto: "Critério de projeto geométrico (entrada; sem valor padrão): " })]);
      [["raioMin", "Raio mín. (m)"], ["lsMin", "Ls mín. (m)"], ["tangenteMin", "Tangente mín. (m)"], ["fonte", "Fonte"]].forEach(function (c) {
        bc.appendChild(self._campo(c[1], cr[c[0]] == null ? "" : cr[c[0]], function (v) { gravar(function (q) { q.criterio = q.criterio || {}; q.criterio[c[0]] = c[0] === "fonte" ? v : (v === "" ? null : num(v, null)); }); }, c[0] === "fonte" ? 220 : 90));
      });
      corpo.appendChild(bc);
      /* tabela de curvas calculada */
      if (d.A.ok && curvas.length) {
        corpo.appendChild(E("div", { style: "margin-top:6px" }, [E("b", { texto: "Elementos das curvas" })]));
        corpo.appendChild(this._tabela(["Curva", "Estaca PI", "AC", "R", "Ls", "θs (°)", "Xs", "Ys", "p", "q", "Tt", "Dc", "E", "TS/PC", "SC", "CS", "ST/PT"],
          curvas.map(function (c) { return ["C" + c.n, c.estacaPITxt, c.acTxt + " " + c.sentido, fm(c.r, 2), c.ls ? fm(c.ls, 2) : "—", fm(c.thetaGraus, 4), fm(c.xs, 3), fm(c.ys, 3), fm(c.p, 3), fm(c.q, 3), fm(c.tt, 3), fm(c.dc, 3), fm(c.e, 3), c.estacaTS, c.estacaSC || "—", c.estacaCS || "—", c.estacaST]; }), "font-size:11px"));
        corpo.appendChild(E("div", null, [E("button", { type: "button", "data-csv-curvas": "1", style: "padding:3px 9px;cursor:pointer;margin-right:6px", texto: "CSV (;)", onclick: function () { self._baixar("curvas-" + eixo.id + ".csv", "﻿" + X.csvCurvas(d.A, { sep: ";" }), "text/csv;charset=utf-8"); } }),
          E("button", { type: "button", style: "padding:3px 9px;cursor:pointer", texto: "CSV (,)", onclick: function () { self._baixar("curvas-" + eixo.id + "-virgula.csv", "﻿" + X.csvCurvas(d.A, { sep: "," }), "text/csv;charset=utf-8"); } })]));
      }
      this._msgs(corpo, d.A.avisos); if (!d.A.ok) this._msgs(corpo, [d.A.motivo]); this._msgs(corpo, d.A.pendencias, "#92400e"); if (d.via) { this._msgs(corpo, d.via.avisos); this._msgs(corpo, d.via.pendencias, "#92400e"); }
    },

    /* ---- aba: notas de serviço */
    notas: function (d) {
      if (!d || !d.via || !d.via.ok || !d.S) return null;
      var eixo = d.eixo; return SE().notasServico(d.via, d.S, { passo: eixo.passoNotas, fh: eixo.fh });
    },
    _abaNotas: function (corpo, d) {
      var self = this, E = this._el.bind(this), eixo = d.eixo;
      function gravar(fn) { var def = clone(eixo); fn(def); self.salvarEixo(def); self.render(); }
      corpo.appendChild(E("div", null, [this._campo("Fh (corte por m³ de aterro)", eixo.fh == null ? "" : eixo.fh, function (v) { gravar(function (q) { q.fh = v === "" ? null : num(v, null); }); }, 90),
        this._campo("Passo das estacas (m)", eixo.passoNotas == null ? "" : eixo.passoNotas, function (v) { gravar(function (q) { q.passoNotas = v === "" ? null : num(v, null); }); }, 90)]));
      if (!d.via) { this._msgs(corpo, ["Crie o greide (aba Perfil e greide) para ter notas de serviço."]); return; }
      if (!d.S) { this._msgs(corpo, ["Sem terreno (topossólido): as notas precisam da superfície."]); return; }
      var N = this.notas(d); if (!N || !N.ok) { this._msgs(corpo, [N ? N.motivo : "Sem notas."]); return; }
      var X = EX();
      corpo.appendChild(E("div", { "data-notas-resumo": "1", style: "margin:4px 0;font-weight:600", texto: "Corte " + fm(N.volCorte, 2) + " m³ · Aterro " + fm(N.volAterro, 2) + " m³" + (N.resumo && N.resumo.dmt_m != null ? " · DMT " + fm(N.resumo.dmt_m, 1) + " m · momento " + fm(N.linear.momentoKm, 3) + " m³·km" : "") + (N.linear && N.linear.ok ? (N.linear.fecha ? " · a obra fecha" : " · saldo " + fm(N.linear.saldo, 2) + " m³") : "") }));
      corpo.appendChild(E("div", null, [E("button", { type: "button", "data-csv-notas": "1", style: "padding:3px 9px;cursor:pointer;margin-right:6px", texto: "CSV (;)", onclick: function () { self._baixar("notas-servico-" + eixo.id + ".csv", "﻿" + SE().csvNotas(N, { sep: ";" }), "text/csv;charset=utf-8"); } }),
        E("button", { type: "button", style: "padding:3px 9px;cursor:pointer", texto: "CSV (,)", onclick: function () { self._baixar("notas-servico-" + eixo.id + "-virgula.csv", "﻿" + SE().csvNotas(N, { sep: "," }), "text/csv;charset=utf-8"); } })]));
      corpo.appendChild(this._tabela(["Estaca", "Ponto", "Terreno", "Greide", "C. vermelha", "Rampa %", "Superel. %", "Cota borda E", "Cota borda D", "Área corte", "Área aterro", "Vol. corte", "Vol. aterro"],
        N.linhas.slice(0, 300).map(function (l) { return [l.estaca, l.rotulo || "", fm(l.cotaTerreno, 3), fm(l.cotaGreide, 3), l.cotaVermelha == null ? "—" : (l.cotaVermelha >= 0 ? "+" : "-") + fm(Math.abs(l.cotaVermelha), 3), fm(l.rampaPct, 3), fm(l.superelevacaoPct, 2), fm(l.cotaBordaE, 3), fm(l.cotaBordaD, 3), fm(l.areaCorte, 3), fm(l.areaAterro, 3), fm(l.volCorte, 2), fm(l.volAterro, 2)]; }), "font-size:11px"));
      if (N.linhas.length > 300) corpo.appendChild(E("div", { texto: "(mostrando 300 de " + N.linhas.length + " linhas; o CSV leva todas)" }));
      this._msgs(corpo, N.avisos); this._msgs(corpo, N.pendencias, "#92400e");
      corpo.appendChild(E("div", { style: "color:#6b7280;margin-top:4px", texto: N.texto }));
    },

    /* ---- aba: prancha */
    pranchas: function (d, opc) {
      var PRA = global.InfEixoPranchas; if (!PRA) return { ok: false, avisos: ["O motor de pranchas do eixo não carregou."] };
      if (!d.A.ok || !d.G || !d.G.ok) return { ok: false, avisos: ["Eixo e greide válidos são necessários."] };
      return PRA.gerar({ nome: d.eixo.nome, A: d.A, G: d.G, via: d.via, S: d.S, perfil: d.perfil }, Object.assign({ obra: "", codigo: "EIXO-" + String(d.eixo.id).slice(-4).toUpperCase(), revisao: "R00" }, opc || {}));
    },
    _abaPrancha: function (corpo, d) {
      var self = this, E = this._el.bind(this), o = this._opcPr || (this._opcPr = { escalaH: 0, escalaV: 100, sobreposicao: 30 });
      corpo.appendChild(E("div", null, [this._campo("Escala horizontal 1: (0 = automática)", o.escalaH, function (v) { o.escalaH = num(v, 0); }, 120), this._campo("Escala vertical 1:", o.escalaV, function (v) { o.escalaV = num(v, 100); }, 80), this._campo("Sobreposição (m)", o.sobreposicao, function (v) { o.sobreposicao = num(v, 30); }, 80),
        this._campo("Obra", o.obra || "", function (v) { o.obra = v; }, 200), this._campo("Código", o.codigo || "", function (v) { o.codigo = v; }, 100)]));
      var info = E("div", { style: "margin:6px 0", "data-prancha-info": "1" });
      corpo.appendChild(E("button", { type: "button", "data-gerar-prancha": "1", style: "padding:5px 12px;cursor:pointer;font-weight:600", texto: "Gerar prancha planta-perfil (PDF, A1)", onclick: function () {
        var x = self.pranchas(d, o); info.textContent = ""; if (!x.ok) { info.textContent = "Não gerou: " + (x.avisos[0] || ""); return; }
        var PDF = global.SvgPdf; if (!PDF) { info.textContent = "O gerador de PDF (js/svgpdf.js) não carregou."; return; }
        self._baixar("pranchas-eixo-" + d.eixo.id + ".pdf", PDF.pdf(x.folhas.map(function (f) { return f.svg; }), { titulo: "Planta e perfil do eixo" }), "application/pdf");
        info.textContent = x.folhas.length + " folha(s) geradas (" + x.folhas.map(function (f) { return f.escala; }).join(" | ") + "). " + (x.avisos.length ? "Avisos: " + x.avisos.join(" / ") : "");
      } }));
      corpo.appendChild(info);
      corpo.appendChild(E("div", { style: "color:#6b7280", texto: "Folhas em série ao longo do eixo, com sobreposição e linha de emenda; planta em cima (curvas de nível, estacas, curvas) e perfil embaixo (terreno, greide, cota vermelha); última folha com os quadros de curvas, greide e superelevação." }));
    }
  };
  global.InfEixoUI = InfEixoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEixoUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
