/* =====================================================================
 * infdrenviz.js - VISTAS DA DRENAGEM (INF-6, NativBIM Infra): planta com bacias, sarjetas, bocas de lobo, galeria colorida (lamina, velocidade, profundidade) e alagamento;
 * perfil do coletor e cena 3D (galeria enterrada, PVs, bocas de lobo na rua com a agua entrando). ES5. Reaproveita InfEsgotoViz (a galeria tem o mesmo formato de resultado
 * da rede de esgoto) e acrescenta o que e da drenagem. Calculo (limites, legenda, valores) puro e testado em Node; desenhar* usam so o contexto 2D recebido; cena3d so o THREE da cena.
 *  opc.bacias: [{ id, poligono:[[x,z]] }]   opc.bocas: [{ id, x, z, tipo, local, excede }]   opc.calhas: [{ pts:[{x,z}] }]   opc.rua: [[{x,z}]] (eixos)
 * ===================================================================== */
(function (global) {
  "use strict";
  function EV() { return global.InfEsgotoViz || (typeof require === "function" ? require("./infesgotoviz.js") : null); }
  function RV() { return global.InfRedeViz || (typeof require === "function" ? require("./infredeviz.js") : null); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  var MODOS = { lamina: EV() && EV().MODOS ? EV().MODOS.lamina : { titulo: "Lamina y/D", un: "", dec: 2 }, velocidade: { titulo: "Velocidade (vazao de projeto)", un: "m/s", dec: 2 }, profundidade: { titulo: "Profundidade do PV", un: "m", dec: 2 } };
  function limites(res, modo) { return EV().limites(res, modo); }
  function valor(r, modo) { return EV().valor(r, modo); }
  function legenda(res, modo, crit) { return EV().legenda(res, modo, crit); }
  function vista(m, w, h, pad, extra) { return EV().vista(m, w, h, pad, extra); }
  function capturar(m, v, px, py, opc) { return EV().capturar(m, v, px, py, opc); }
  function trechoEm(m, v, px, py, r) { return EV().trechoEm(m, v, px, py, r); }
  function desenharPerfil(c, w, h, dados, titulo) { return EV().desenharPerfil(c, w, h, dados, titulo || "Perfil da galeria"); }

  function desenharPlano(c, m, res, v, opc) {
    opc = opc || {}; var z = RV(), reg = opc.registro || EV().novoRegistro(), rotB = [];
    c.save();
    arr(opc.bacias).forEach(function (b) {   /* bacias de contribuicao: fundo translucido com o numero (poligono) ou so o contorno (segmentos da borda da malha) */
      if (arr(b.segmentos).length && b.centro) {
        c.strokeStyle = "rgba(59,130,246,.7)"; c.lineWidth = 1.5; c.beginPath(); b.segmentos.forEach(function (sg) { var a = z.paraTela(v, sg[0][0], sg[0][1]), e = z.paraTela(v, sg[1][0], sg[1][1]); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); }); c.stroke();
        var sc0 = z.paraTela(v, b.centro[0], b.centro[1]); rotB.push({ s: sc0, tx: String(b.id) + (b.areaHa != null ? " " + (Math.round(b.areaHa * 100) / 100).toString().replace(".", ",") + " ha" : "") }); return;
      }
      var p = arr(b.poligono); if (p.length < 3) return; c.beginPath();
      p.forEach(function (q, j) { var s = z.paraTela(v, q[0], q[1]); if (j) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); c.closePath();
      c.fillStyle = "rgba(59,130,246,.10)"; c.fill(); c.strokeStyle = "rgba(59,130,246,.55)"; c.lineWidth = 1; c.setLineDash([4, 3]); c.stroke(); c.setLineDash([]);
      var cx = 0, cz = 0; p.forEach(function (q) { cx += q[0]; cz += q[1]; }); var s0 = z.paraTela(v, cx / p.length, cz / p.length);
      rotB.push({ s: s0, tx: String(b.id) + (b.areaHa != null ? " " + (Math.round(b.areaHa * 100) / 100).toString().replace(".", ",") + " ha" : "") });
    });
    arr(opc.calhas).forEach(function (k) {   /* sarjetas: linha azul fina; trecho que alaga em vermelho */
      var pts = arr(k.pts); if (pts.length < 2) return; c.beginPath(); pts.forEach(function (q, j) { var s = z.paraTela(v, q.x, q.z); if (j) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); });
      c.strokeStyle = k.excede ? "#c00000" : "rgba(37,99,235,.8)"; c.lineWidth = k.excede ? 3 : 1.5; c.stroke();
    });
    c.restore();
    arr(opc.bocas).forEach(function (b) { var s = z.paraTela(v, b.x, b.z); reg.marcador(s[0], s[1], 6); });   /* a boca ja e marcador antes dos rotulos dos PVs e dos trechos */
    arr(opc.calhas).forEach(function (k) { var pts = arr(k.pts), j; for (j = 1; j < pts.length; j++) { var a0 = z.paraTela(v, pts[j - 1].x, pts[j - 1].z), b0 = z.paraTela(v, pts[j].x, pts[j].z); reg.segmento(a0[0], a0[1], b0[0], b0[1]); } });
    EV().desenharPlano(c, m, res, v, Object.assign({}, opc, { registro: reg }));
    c.save();
    arr(opc.bocas).forEach(function (b) {   /* boca de lobo: quadrado azul (vermelho se a captacao nao da conta); grelha com listras */
      var s = z.paraTela(v, b.x, b.z); c.lineWidth = 1.5; c.strokeStyle = "#111"; c.fillStyle = b.excede ? "#c00000" : "#2563eb"; c.fillRect(s[0] - 5, s[1] - 5, 10, 10); c.strokeRect(s[0] - 5, s[1] - 5, 10, 10);
      if (b.tipo === "grelha" || b.tipo === "combinada") { c.strokeStyle = "#fff"; c.beginPath(); c.moveTo(s[0] - 3, s[1] - 3); c.lineTo(s[0] + 3, s[1] + 3); c.moveTo(s[0] + 3, s[1] - 3); c.lineTo(s[0] - 3, s[1] + 3); c.stroke(); }
    });
    if (opc.rotulos !== false && opc.rotulosBocas !== false) arr(opc.bocas).forEach(function (b) { var s = z.paraTela(v, b.x, b.z); reg.rotular(c, String(b.id), function (w, h) { return EV().aoRedor(s[0], s[1], w, h); }, { fonte: "9px sans-serif", h: 10, cor: "#1e3a8a" }); });
    rotB.forEach(function (r) { reg.rotular(c, r.tx, function (w, h) { return [{ x: r.s[0], y: r.s[1], lider: null }].concat([-30, 30, -48, 48, -66, 66, -84, 84, -104, 104].map(function (dy) { return { x: r.s[0], y: r.s[1] + dy, lider: null }; }), EV().aoRedor(r.s[0], r.s[1], w, h));   /* o nome da bacia fica dentro dela (acima/abaixo do eixo) antes de ir para fora com linha de chamada */ }, { cor: "rgba(30,64,175,.95)" }); });
    arr(res && res.extravasam).forEach(function (id) { var n = res.nos[id]; if (!n) return; var s = z.paraTela(v, n.x, n.z); c.strokeStyle = "#c00000"; c.lineWidth = 2; c.beginPath(); c.arc(s[0], s[1], 11, 0, Math.PI * 2); c.stroke(); });
    c.restore();
    return reg;
  }

  function cena3d(cena, m, res, opc) {
    opc = opc || {}; var T = cena && cena.THREE, sc = cena && cena.scene;
    var base = EV().cena3d(cena, m, res, Object.assign({}, opc, { sistemaSolidos: "dren" })); if (!base.ok) return base;   /* INF-R2: com sólidos a galeria celular e a boca de lobo vêm de js/infcenasolidos.js */
    var g = new T.Group(), jatos = [], aguas = [], raioX = opc.raioX !== false; g.name = "inf-drenagem";
    /* celulas retangulares: caixa no lugar do cilindro */
    if (T.BoxGeometry && !base.solidos) {
      var esc = []; base.grupo.traverse(function (o) { if (o.userData && o.userData.trecho) esc.push(o); });
      arr(res.listaTrechos).forEach(function (r) {
        if (r.forma !== "retangular") return; var a = res.nos[r.de], b = res.nos[r.para], H = r.diam / 1000;
        esc.forEach(function (o) { if (o.userData.trecho === r.id) o.visible = false; });
        var A = new T.Vector3(a.x, r.cotaFundoMont + H / 2, a.z), B = new T.Vector3(b.x, r.cotaFundoJus + H / 2, b.z), d = new T.Vector3().subVectors(B, A), L = d.length(); if (!(L > 0)) return;
        var me = new T.Mesh(new T.BoxGeometry(r.B, H, L), new T.MeshBasicMaterial({ color: 0x9ca3af })); me.material.depthTest = !raioX; me.renderOrder = raioX ? 999 : 0;
        me.position.copy(A).add(B).multiplyScalar(0.5); if (me.lookAt) me.lookAt(B.x, B.y, B.z); me.raycast = function () {}; me.userData.celula = r.id; g.add(me); jatos.push(me);
      });
    }
    /* bocas de lobo: caixa escura na cota do greide e coluna de agua (escala = vazao captada) */
    arr(opc.bocas).forEach(function (b) {
      var y = num(b.y, 0), cor = b.tipo === "grelha" ? 0x374151 : 0x1f2937;
      if (!base.solidos) { var cx = new T.Mesh(new T.BoxGeometry(num(b.L, 1), 0.12, 0.5), new T.MeshBasicMaterial({ color: cor })); cx.position.set(b.x, y + 0.02, b.z); cx.raycast = function () {}; cx.userData.boca = b.id; g.add(cx); }
      var ag = new T.Mesh(new T.CylinderGeometry(0.35, 0.35, 1, 12, 1, false), new T.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.55 })); ag.position.set(b.x, y + 0.1, b.z); ag.scale.set(1, 0.001, 1); ag.raycast = function () {}; ag.userData.agua = b.id; g.add(ag); aguas.push({ id: b.id, me: ag, y: y });
    });
    sc.add(g);
    var ext = base.solidos ? base : Object.assign({}, base);   /* com sólidos o controlador é o mesmo objeto (porResultado, corte) */
    ext.bocas3d = g;
    /* vazao captada por boca (m3/s) -> altura da coluna (0 a 1,5 m para o maior valor informado) */
    ext.aguaNasBocas = function (captado) {
      var mx = 1e-9; aguas.forEach(function (a) { mx = Math.max(mx, num(captado && captado[a.id], 0)); });
      aguas.forEach(function (a) { var q = num(captado && captado[a.id], 0), hh = Math.max(0.001, 1.5 * q / mx * (q > 0 ? 1 : 0)); a.me.scale.set(1, hh, 1); a.me.position.y = a.y + 0.1 + hh / 2; a.me.visible = q > 0; });
    };
    var destruirBase = base.destruir;
    ext.destruir = function () { destruirBase(); sc.remove(g); g.traverse(function (o) { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); };
    var raioXBase = base.raioX; ext.raioX = function (on) { raioXBase(on); jatos.forEach(function (o) { o.material.depthTest = !on; o.renderOrder = on ? 999 : 0; }); };
    return ext;
  }
  var Viz = { VERSAO: 1, MODOS: MODOS, valor: valor, limites: limites, legenda: legenda, vista: vista, capturar: capturar, trechoEm: trechoEm, desenharPlano: desenharPlano, desenharPerfil: desenharPerfil, cena3d: cena3d };
  global.InfDrenViz = Viz; if (typeof module !== "undefined" && module.exports) module.exports = Viz;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
