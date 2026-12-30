/* =====================================================================
 * hidseguirparede.js — A PAREDE PUXADA LEVA AS PEÇAS E OS TUBOS (27/12/2026). Motor PURO, ES5, Node-testável.
 * Global: HidSeguirParede. A fiação é do js/bimvinculosui.js (o ponto único por onde passam os arrastes de parede).
 *
 * POR QUE. O Rogério: "quando puxar uma parede que já tenha peças e tubos hidrossanitários, ter a opção de eles virem juntos também,
 * paramétrico, com inclinação e tudo que precisa ajustar". Antes só as paredes do canto acompanhavam (js/bimvinculos.js): a bacia, o
 * lavatório, o registro e os tubos embutidos ficavam no ar, onde a parede estava.
 *
 *   HidSeguirParede.presos(estado, avaliarFam, paredes)            → { familias, trechos, pecas, vazio } — os ids presos nas paredes
 *   HidSeguirParede.seguir(estado, avaliarFam, paredes, d, o)      → { ok, vazio, erro, ops, avisos, presos, ajustados, texto }
 *     paredes = [caixas, ANTES do movimento]; d = { x, z } em metros.
 *
 * O QUE VAI JUNTO, inteiro: a louça encostada (costas na face) ou com o ponto dentro da parede; o que está pendurado nela; a cuba e a torneira
 * em cima da bancada que vai; o tubo embutido; a descida que sai da louça; a caixa 4×2.
 * O QUE SE AJUSTA: o tubo de fora estica ou encurta NA DIREÇÃO DELE. Quando o arraste é de lado, a linha inteira anda paralela até achar um
 * tubo atravessado em que a ponta possa deslizar. Só gira o tubo que liga duas pontas sem direção própria (pé de descida → caixa sifonada).
 * Sem saída melhor, nasce uma perna (45° no esgoto, 90° na água).
 * A INCLINAÇÃO de cada tubo do esgoto é a que ele tinha: quem se ajusta é a altura da descida. Se não couber, recusa com o motivo e nada muda.
 * Nenhum valor de norma aqui: a declividade mínima é a do BimInst.declMinDn.
 *
 * QUALQUER PEÇA QUE ANDA (pedido 276, 30/12/2026, js/hidligado.js): a mesma conta serve para a louça, a caixa e o tubo movidos sem parede nenhuma. Aí o
 * seguir recebe o.presos (o que andou) e o.ligado = { desloc(no), famNova, pecaNova, moveis, aprofunda }:
 *   · desloc: quanto ESTE nó andou (a boca de uma peça girada anda diferente da outra); sem ele, todos andam o mesmo d;
 *   · moveis: as caixas de inspeção/gordura que acompanham o tubo que anda de lado, em vez de o tubo entortar na boca delas;
 *   · famNova / pecaNova: a peça já na posição que a pessoa pôs (a op dela entra no lote; aqui só confere a rede);
 *   · o caimento de cada tubo é exatamente o desenhado, nem mais nem menos: se as duas pontas são fixas e ele teria de mudar, a conta recusa.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function ARR() { return dep("BimInstArr", "./biminstarr.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function cp(p) { return { x: p.x, y: p.y, z: p.z }; }
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function hz(a, b) { var x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }
  function outra(k) { return k === "p1" ? "p2" : "p1"; }
  function cm(v) { return (Math.round(v * 1000) / 10).toFixed(1).replace(".", ",") + " cm"; }
  function pct(v) { return (Math.round(v * 1e4) / 100).toFixed(2).replace(".", ",") + " %"; }   // hid:ok fração → %, 2 casas
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  var FOLGA = 0.03;        // hid:ok 3 cm: a louça colocada está "encostada" até esta distância da face (a mesma do biminstcolocar)
  var FOLGA_TUBO = 0.02;   // hid:ok 2 cm: o eixo do tubo a mais que isto da face já não está dentro da parede
  var PENDURADA = 0.15;    // hid:ok peça sem ponto de ligação só vai junto se está pendurada (a base a mais de 15 cm do piso da parede)
  var ALTO_TAMPO = 1.3;    // hid:ok acima de 1,30 m do piso não é tampo de bancada
  var MINIMO = 0.02;       // hid:ok 2 cm: tubo menor que isto é tubo que sumiu
  var PERNA_MIN = 0.03;    // hid:ok 3 cm: desvio menor que isto não se monta (a boca aceita a mesma folga, TOL_CONECTOR do js/biminst.js)
  var PARAL = 0.01;        // hid:ok ~0,6°: a mesma tolerância de "mesma direção" do biminstarr
  var TORTO = 0.02;        // hid:ok ~1,1°: tubo desenhado à mão, um nada fora do esquadro da parede, ainda conta como atravessado nela
  var NAO_VAI = /^(hid-caixa-|hid-pisc|ra-piscina|ra-casa-maquinas|hid-reservatorio)/;   /* caixa de piso, caixa d'água e piscina não são da parede */
  var PECA_PISO = /^(ralo_|caixa_sifonada|caixa_inspecao|espera_maquina|caixa_octogonal|reservatorio_ar|registro_recalque)/;

  /* ================================================================ O QUE ESTÁ PRESO NA PAREDE */
  function eixo(c) { var r = num(c.rotY, 0); return { a: { x: Math.cos(r), z: -Math.sin(r) }, n: { x: Math.sin(r), z: Math.cos(r) }, meia: num(c.espessura, 0) / 2, L2: num(c.comprimento, 0) / 2,
    y0: num(c.cy, 0) - num(c.altura, 0) / 2, y1: num(c.cy, 0) + num(c.altura, 0) / 2, cx: num(c.cx, 0), cz: num(c.cz, 0) }; }
  function local(E, p) { var dx = p.x - E.cx, dz = p.z - E.cz; return { u: dx * E.a.x + dz * E.a.z, w: dx * E.n.x + dz * E.n.z }; }
  function dentro(E, p, f) { var q = local(E, p); return Math.abs(q.w) <= E.meia + f && Math.abs(q.u) <= E.L2 + f; }
  function dentroAlt(E, p, f) { return dentro(E, p, f) && p.y >= E.y0 - f && p.y <= E.y1 + f; }
  /* a caixa da família no mundo: os 4 cantos em planta e a faixa de altura */
  function corpo(f, av) {
    var c = av && (av.caixaObstaculo || av.caixa); if (!c || !isFinite(c.x0) || !isFinite(c.z0)) return null;
    var r = num(f.rotY, 0), co = Math.cos(r), si = Math.sin(r);
    function P(x, z) { return { x: num(f.x, 0) + x * co + z * si, z: num(f.z, 0) - x * si + z * co }; }
    return { c: c, P: P, co: co, si: si, y0: num(f.y, 0) + num(c.y0, 0), y1: num(f.y, 0) + num(c.y1, 0) };
  }
  function sobre(f, b) {   /* a origem de f cai em cima do corpo b, em planta? */
    var dx = num(f.x, 0) - b.f.x, dz = num(f.z, 0) - b.f.z, x = dx * b.k.co - dz * b.k.si, z = dx * b.k.si + dz * b.k.co;
    return x >= b.k.c.x0 && x <= b.k.c.x1 && z >= b.k.c.z0 && z <= b.k.c.z1 && num(f.y, 0) >= b.k.y0 - 0.1 && num(f.y, 0) <= b.k.y1 + 0.5;   // hid:ok a torneira de parede fica até 50 cm acima do tampo
  }
  function presos(estado, avaliarFam, paredes) {
    var I = BI(), Ws = arr(paredes).filter(function (c) { return c && c.tipo === "parede" && num(c.comprimento, 0) > 0; }).map(eixo), ins = (estado && estado.instalacoes) || {};
    var out = { familias: [], trechos: [], pecas: [], vazio: true }; if (!I || !Ws.length) return out;
    var vai = {}, info = [];
    arr(estado.familias).forEach(function (f) {
      if (!f || f.host || f.id == null || f.fixo || NAO_VAI.test(String(f.famId || ""))) return;
      var av = null; try { av = avaliarFam(f.famId, f.tipoId, f.inst || {}); } catch (e) { av = null; }
      if (!av || av.ok === false) return;
      var k = corpo(f, av), con = arr(av.conectores).length ? I.conectoresDe(av, f) : [], x = { f: f, k: k, con: con, flush: false }; info.push(x);
      Ws.forEach(function (E) {
        if (k && !(k.y1 >= E.y0 - FOLGA && k.y0 <= E.y1 + FOLGA)) return;
        if (k) {   /* as COSTAS na face, de frente para fora */
          var mx = (k.c.x0 + k.c.x1) / 2, q = local(E, k.P(mx, k.c.z0)), sg = q.w >= 0 ? 1 : -1;
          if (Math.abs(q.u) <= E.L2 && Math.abs(Math.abs(q.w) - E.meia) <= FOLGA && sg * (E.n.x * k.si + E.n.z * k.co) >= 0.9) {
            x.flush = true; x.piso = E.y0; x.solta = k.y0 - E.y0 >= PENDURADA;
          }
        }
        if (con.length && con.some(function (c) { return dentroAlt(E, c, FOLGA); })) vai[f.id] = 1;   /* o ponto dela mora na parede */
        if (con.length && dentroAlt(E, { x: num(f.x, 0), y: num(f.y, 0) + 0.01, z: num(f.z, 0) }, FOLGA) && k && k.c.z1 - k.c.z0 < 0.6) vai[f.id] = 1;
      });
      if (x.flush && (con.length || x.solta)) vai[f.id] = 1;
    });
    /* só apoia peça o que tem altura de tampo: o box do chuveiro, encostado no canto, não leva o chuveiro da outra parede */
    function tampo(b) { return b.flush && b.k && b.k.y1 - num(b.f.y, 0) <= ALTO_TAMPO && b.k.y1 - b.piso <= ALTO_TAMPO; }
    /* a bancada encostada com a cuba em cima vai; e o que está em cima do que vai, também */
    info.forEach(function (b) { if (tampo(b) && !vai[b.f.id] && info.some(function (x) { return x !== b && x.con.length && sobre(x.f, b); })) vai[b.f.id] = 1; });
    for (var m = 0, mudou = true; mudou && m < 5; m++) {
      mudou = false;
      info.forEach(function (b) { if (!vai[b.f.id] || !tampo(b)) return; info.forEach(function (x) { if (!vai[x.f.id] && x.con.length && x !== b && sobre(x.f, b)) { vai[x.f.id] = 1; mudou = true; } }); });
    }
    out.familias = Object.keys(vai);
    var pts = []; info.forEach(function (x) { if (vai[x.f.id]) x.con.forEach(function (c) { pts.push(c); }); });
    /* os tubos: embutidos; depois os que ligam duas coisas que vão e a descida da louça */
    var T = {}, TS = arr(ins.trechos);
    function vert(t) { return hz(t.p1, t.p2) <= I.TOL; }
    TS.forEach(function (t) {
      if (Ws.some(function (E) {
        if (!dentro(E, t.p1, FOLGA_TUBO) || !dentro(E, t.p2, FOLGA_TUBO)) return false;
        var a = Math.min(t.p1.y, t.p2.y), b = Math.max(t.p1.y, t.p2.y);
        return vert(t) ? Math.min(b, E.y1) - Math.max(a, E.y0) > 0.05 : a >= E.y0 - 0.02 && b <= E.y1 + 0.02;   // hid:ok o vertical precisa correr ao menos 5 cm dentro dela; o deitado, estar na altura dela (o ramal sob o piso não é da parede)
      })) T[t.id] = 1;
    });
    function noQueVai(t, k) {
      return pts.some(function (c) { return c.sistema === t.sistema && d3(c, t[k]) <= I.TOL_CONECTOR; }) ||
        TS.some(function (o) { return T[o.id] && o.id !== t.id && o.sistema === t.sistema && (d3(o.p1, t[k]) <= I.TOL || d3(o.p2, t[k]) <= I.TOL); });
    }
    for (var n = 0, mais = true; mais && n < 6; n++) {
      mais = false;
      TS.forEach(function (t) {
        if (T[t.id]) return;
        var a = noQueVai(t, "p1"), b = noQueVai(t, "p2");
        if ((a && b) || ((a || b) && vert(t) && pts.some(function (c) { return c.sistema === t.sistema && (d3(c, t.p1) <= I.TOL_CONECTOR || d3(c, t.p2) <= I.TOL_CONECTOR); }))) { T[t.id] = 1; mais = true; }
      });
    }
    out.trechos = Object.keys(T);
    arr(ins.pecas).forEach(function (p) {
      if (PECA_PISO.test(String(p.peca || ""))) return;
      var naParede = Ws.some(function (E) { return dentroAlt(E, p, FOLGA); }), noTubo = /^terminal/.test(String(p.peca)) && TS.some(function (t) { return T[t.id] && vert(t) && hz(t.p1, p) <= I.TOL && Math.min(Math.abs(t.p1.y - p.y), Math.abs(t.p2.y - p.y)) <= 0.1; });
      if (naParede || noTubo) out.pecas.push(String(p.id));
    });
    out.vazio = !(out.familias.length || out.trechos.length || out.pecas.length);
    return out;
  }

  /* ================================================================ A REDE SE AJUSTA (chamado pelo BimInstArr.arrastar, opts.seguir) */
  function ajustar(x, P, D, Ws, avisos, LG) {
    LG = LG || {};
    var I = x.I, TS = x.TS, PS = x.PS, R0 = x.R0, TOL = x.TOL, M = {}, MF = {}, MP = {};
    P.trechos.forEach(function (id) { M[id] = 1; }); P.familias.forEach(function (id) { MF[id] = 1; }); P.pecas.forEach(function (id) { MP[id] = 1; });
    var nos = [], pontaNo = {}, porT = {};
    TS.forEach(function (t) { porT[t.id] = t; });
    function chave(t, k) { return t.id + "|" + k; }
    function continua(t, k) { return t.continua === "ambos" || t.continua === k; }
    /* --- os NÓS: pontas do mesmo sistema no mesmo lugar (a ventilação que nasce na ponta do esgoto também é o mesmo nó) */
    TS.forEach(function (t) {
      ["p1", "p2"].forEach(function (k) {
        var n = null, i;
        for (i = 0; i < nos.length && !n; i++) {
          if (d3(nos[i].P, t[k]) > TOL) continue;
          if (nos[i].sis[t.sistema] || (t.sistema === "ventilacao" && nos[i].sis.esgoto && continua(t, k)) || (t.sistema === "esgoto" && nos[i].ventCont)) n = nos[i];
        }
        if (!n) { n = { i: nos.length, P: cp(t[k]), sis: {}, pontas: [], d: null, meio: null, fixo: null }; nos.push(n); }
        n.sis[t.sistema] = 1; if (t.sistema === "ventilacao" && continua(t, k)) n.ventCont = true;
        n.pontas.push({ t: t, k: k }); pontaNo[chave(t, k)] = n;
      });
    });
    function no(t, k) { return pontaNo[chave(t, k)]; }
    function dir(t) { var L = hz(t.p1, t.p2); return L > TOL ? { x: (t.p2.x - t.p1.x) / L, z: (t.p2.z - t.p1.z) / L } : null; }
    function grav(t) { return !!(I.SISTEMAS[t.sistema] && I.SISTEMAS[t.sistema].gravidade); }
    function cruz(a, b) { return a.x * b.z - a.z * b.x; }
    var Z = { x: 0, z: 0 };
    /* --- o que segura cada nó */
    nos.forEach(function (n) {
      n.pontas.forEach(function (p) {
        var l = R0.ligacoes.filter(function (q) { return q.trecho === p.t.id && d3(q, p.t[p.k]) <= TOL + I.TOL_CONECTOR; })[0];
        if (l) {
          if (l.tipo === "peca") n.fixo = { tipo: "peca", id: l.alvo, vai: !!MP[l.alvo], livre: true };
          else { var fi = l.famInst != null ? String(l.famInst) : ""; n.fixo = { tipo: l.tipo, id: fi || l.alvo, vai: !!MF[fi], livre: false }; }
        }
        if (!n.fixo && R0.continuacoes.some(function (c) { return c.trecho === p.t.id && c.ponta === p.k; }) && !n.ventCont) n.fixo = { tipo: "continua", id: p.t.id, vai: !!M[p.t.id], livre: false };
      });
      /* no MEIO de outro tubo (tê/junção): a ponta mora nele */
      TS.forEach(function (h) {
        if (n.meio || n.pontas.some(function (p) { return p.t.id === h.id; })) return;
        if (!(n.sis[h.sistema] || (h.sistema === "esgoto" && n.ventCont))) return;
        var s = x.interior(n.P, h.p1, h.p2, TOL); if (s != null) n.meio = { h: h, s: s, u: dir(h) };
      });
    });
    /* --- 1. A PLANTA: o deslocamento de cada nó */
    var fila = [], erro = null, pernas = {}, giros = {};
    function por(n, dd, quem) {
      if (n.d) { if (Math.abs(n.d.x - dd.x) + Math.abs(n.d.z - dd.z) > 2e-3) { return false; } return true; }
      n.d = { x: dd.x, z: dd.z }; n.quem = quem || ""; fila.push(n); return true;
    }
    function deNo(n) { return (LG.desloc && LG.desloc(n)) || D; }
    nos.forEach(function (n) {
      if (n.fixo && n.fixo.vai) { por(n, deNo(n)); return; }
      if (LG.puxa && LG.puxa(n)) { por(n, deNo(n)); return; }   /* a ponta solta puxada até a boca (js/hidpontas.js) */
      if (n.fixo && LG.moveis && LG.moveis[n.fixo.id]) { n.movel = LG.moveis[n.fixo.id]; if (n.pontas.some(function (p) { return M[p.t.id]; })) por(n, deNo(n)); return; }   /* a caixa que acompanha: só anda se o tubo precisar */
      if (n.fixo) { por(n, Z); return; }
      if (n.pontas.some(function (p) { return M[p.t.id]; })) por(n, deNo(n));
    });
    var semSaida = null;
    var presas = {};
    TS.forEach(function (t) { if (M[t.id]) ["p1", "p2"].forEach(function (k) {
      var n = no(t, k); if (!n.fixo || n.fixo.vai) return;
      if (!LG.desloc || n.movel) { delete M[t.id]; return; }
      /* o tubo movido pela pessoa com a ponta numa boca que não anda (louça): ele vai para onde ela pôs, e um desvio curto liga a boca a ele */
      var dt = LG.doTubo(t, k); if (Math.abs(dt.x) + Math.abs(dt.z) > 1e-4) { presas[t.id] = presas[t.id] || {}; presas[t.id][k] = dt; }   // hid:ok 0,1 mm: não andou
    }); });
    fila = nos.filter(function (n) { return n.d && (n.d.x || n.d.z); });   /* os parados não empurram ninguém */
    function perp(dd, u) { var a = dd.x * u.x + dd.z * u.z; return { x: dd.x - a * u.x, z: dd.z - a * u.z }; }
    /* o deslocamento na direção u2 que, visto de lado pelo tubo de direção u, é o mesmo de dd */
    function obliquo(dd, u, u2) { var c = cruz(u2, u); if (Math.abs(c) <= PARAL) return null; var a = cruz(dd, u) / c; return { x: u2.x * a, z: u2.z * a }; }
    function semDirecao(n, menos) {   /* o tubo pode girar em planta neste nó? (só tem descida, ou é a boca de uma caixa/ralo) */
      if (n.fixo && !n.fixo.livre) return false;
      if (n.meio) return !n.meio.u;
      var ot = n.pontas.filter(function (p) { return p.t.id !== menos.id; });
      return n.fixo ? true : ot.length > 0 && ot.every(function (p) { return !dir(p.t); });
    }
    function emParedeParada(t, dd) { return x.paredes.some(function (E) {
      if (LG.desloc && dd && (Math.abs(dd.x) + Math.abs(dd.z) < PERNA_MIN || dentro(E, { x: t.p1.x + dd.x, z: t.p1.z + dd.z }, 0) && dentro(E, { x: t.p2.x + dd.x, z: t.p2.z + dd.z }, 0))) return false;   /* corre dentro da mesma parede (ou andou menos que um desvio): não precisa ficar para trás */
      return dentro(E, t.p1, 0) && dentro(E, t.p2, 0) && Math.min(Math.max(t.p1.y, t.p2.y), E.y1) - Math.max(Math.min(t.p1.y, t.p2.y), E.y0) > 0.05; }); }   // hid:ok os mesmos 5 cm de cima
    /* a ponta k do tubo v (deitado, direção u) quando ele anda de lado o tanto de dd → deslocamento, ou null (não há como sem mudar ângulo) */
    function ladoDe(v, k, u, dd) {
      var n = no(v, k), p = perp(dd, u); if (Math.abs(p.x) + Math.abs(p.z) <= 1e-5) return Z;
      if (n.d) return Math.abs(cruz(n.d, u) - cruz(dd, u)) <= 1e-3 ? n.d : null;
      if (n.movel) return p;
      if (n.meio) return n.meio.u ? obliquo(dd, u, n.meio.u) : null;
      var ot = n.pontas.filter(function (q) { return q.t.id !== v.id; }), u2 = null, nv = 0, preso = false;
      ot.forEach(function (q) { var w = dir(q.t); if (!w) { nv++; if (emParedeParada(q.t, dd)) preso = true; return; } if (!u2 && Math.abs(cruz(w, u)) > PARAL) u2 = w; });
      if (!ot.length) return dd;
      if (nv && preso) return u2 ? null : null;
      if (nv) return p;
      return u2 ? obliquo(dd, u, u2) : p;
    }
    function perna(v, k, dd) {   /* o tubo v não acompanha: fica onde está e uma perna nova liga a ponta dele ao nó que andou */
      if (M[v.id]) return false;
      pernas[v.id] = pernas[v.id] || {}; pernas[v.id][k] = dd; return true;
    }
    for (var g = 0; fila.length && g < 4000 && !erro; g++) {
      var n = fila.shift();
      if (n.movel) {   /* a caixa anda inteira: as outras bocas dela andam o mesmo tanto */
        if (!n.movel.d) { n.movel.d = { x: n.d.x, z: n.d.z }; }
        nos.forEach(function (q) { if (q.movel === n.movel && q !== n && !por(q, n.movel.d, n.quem)) erro = "a caixa " + n.fixo.id + " teria de ir a dois lugares ao mesmo tempo"; });
        if (erro) break;
      }
      /* o nó que mora no meio de um tubo que ainda não andou: escorrega nele, ou leva o tubo de lado */
      if (n.meio && !M[n.meio.h.id]) {
        var h = n.meio.h, uh = n.meio.u;
        if (uh && Math.abs(cruz(n.d, uh)) > 1e-4) {
          var a1 = ladoDe(h, "p1", uh, n.d), a2 = ladoDe(h, "p2", uh, n.d);
          if (a1 && a2) { por(no(h, "p1"), a1, h.id); por(no(h, "p2"), a2, h.id); }
          else n.solta = true;
        } else if (!uh && (n.d.x || n.d.z)) n.solta = true;   /* mora num tubo de queda que não vai: a ligação pede perna */
      }
      n.pontas.forEach(function (p) {
        var v = p.t, f = outra(p.k), nf = no(v, f), u = dir(v), lado;
        if (M[v.id] || pernas[v.id]) return;
        if (!u) {   /* descida fora da parede */
          if (nf.d) { if (Math.abs(nf.d.x - n.d.x) + Math.abs(nf.d.z - n.d.z) > 2e-3) perna(v, p.k, n.d); return; }
          if (emParedeParada(v, n.d) || nf.meio) { perna(v, p.k, n.d); return; }
          por(nf, n.d, v.id); return;
        }
        lado = Math.abs(cruz(n.d, u));
        if (nf.d) {
          if (Math.abs(cruz(n.d, u) - cruz(nf.d, u)) <= 1e-3 + TORTO * Math.sqrt(n.d.x * n.d.x + n.d.z * n.d.z)) return;   /* só estica */
          if (semDirecao(n, v) && semDirecao(nf, v)) { giros[v.id] = 1; return; }
          perna(v, p.k, n.d); return;
        }
        if (lado <= 1e-4 + TORTO * Math.sqrt(n.d.x * n.d.x + n.d.z * n.d.z)) return;   /* só estica: a outra ponta nem sente */
        /* água, peça movida pela pessoa: a outra resposta é deixar a linha onde está e ligar por um desvio só, junto da peça (quem escolhe é o js/hidligado.js: a de menos conexões) */
        if (LG.perto && !grav(v)) { perna(v, p.k, n.d); return; }
        var df = ladoDe(v, f, u, n.d);
        if (df) { por(nf, df, v.id); return; }
        if (semDirecao(n, v) && (nf.meio ? !nf.meio.u : semDirecao(nf, v))) { giros[v.id] = 1; por(nf, Z, v.id); return; }
        perna(v, p.k, n.d);
      });
      /* quem mora no meio dos tubos deste nó anda com eles */
      n.pontas.forEach(function (p) {
        var v = p.t; if (pernas[v.id]) return;
        var na = no(v, "p1"), nb = no(v, "p2"), da = na.d || Z, db = nb.d || Z, u = dir(v);
        nos.forEach(function (q) {
          if (!q.meio || q.meio.h.id !== v.id) return;
          var s = q.meio.s, w = { x: da.x * (1 - s) + db.x * s, z: da.z * (1 - s) + db.z * s }, dd = u ? perp(w, u) : w;
          if (Math.abs(dd.x) + Math.abs(dd.z) <= 1e-5) return;
          if (q.d) return;
          if (u) for (var j = 0; j < q.pontas.length; j++) { var ur = dir(q.pontas[j].t); if (ur) { var ob = obliquo(w, u, ur); if (ob) { dd = ob; break; } } }
          por(q, dd, v.id);
        });
      });
    }
    if (fila.length) return { erro: "a rede não fechou o ajuste" };
    /* ESGOTO, peça movida pela pessoa: o desvio que sai do pé da descida faz 45° com o tubo, nunca 90° na planta (a mesma regra do arraste, js/biminstarr.js): a ponta do
       tubo recua no próprio eixo o tanto que andou de lado */
    if (LG.desloc) Object.keys(pernas).forEach(function (id) {
      var t = porT[id]; if (dir(t) || !grav(t)) return;
      ["p1", "p2"].forEach(function (k) {
        var dd = pernas[id][k]; if (!dd) return; var n = no(t, k), ot = n.pontas.filter(function (p) { return p.t.id !== id && dir(p.t); });
        if (n.meio || n.fixo || ot.length !== 1) return;
        var w = ot[0], u = dir(w.t), sg = w.k === "p1" ? 1 : -1, p = perp(dd, u), rec = Math.sqrt(p.x * p.x + p.z * p.z); if (rec < 1e-4) return;   // hid:ok 0,1 mm: não andou de lado
        n.d = { x: p.x + u.x * sg * rec, z: p.z + u.z * sg * rec }; pernas[id][k] = n.d;
      });
    });
    /* --- as posições novas em planta */
    var N = {}, novas = [];
    TS.forEach(function (t) { N[t.id] = {}; ["p1", "p2"].forEach(function (k) { var d = no(t, k).d || Z; N[t.id][k] = { x: t[k].x + d.x, y: t[k].y, z: t[k].z + d.z }; }); });
    Object.keys(pernas).forEach(function (id) {
      var t = porT[id], u = dir(t);
      ["p1", "p2"].forEach(function (k) {
        var dd = pernas[id][k]; if (!dd) { return; }
        var f = outra(k), base = cp(t[k]);
        N[id][k] = base;
        if (u && grav(t)) {   /* esgoto: a perna sai a 45° — a ponta do tubo recua o tanto que o nó andou de lado */
          var p = perp(dd, u), rec = Math.sqrt(p.x * p.x + p.z * p.z), sg = k === "p1" ? 1 : -1, al = (dd.x * u.x + dd.z * u.z);
          base.x += u.x * (al + sg * rec); base.z += u.z * (al + sg * rec);
        } else if (u && LG.perto) { var al2 = dd.x * u.x + dd.z * u.z; base.x += u.x * al2; base.z += u.z * al2; }   /* a linha estica no eixo dela e o desvio só cobre o lado: 90°, sem diagonal */
        var alvo = { x: t[k].x + dd.x, y: t[k].y, z: t[k].z + dd.z };
        novas.push({ base: t, k: k, p1: k === "p1" ? alvo : cp(base), p2: k === "p1" ? cp(base) : alvo, no: no(t, k) });
      });
    });
    Object.keys(presas).forEach(function (id) {
      var t = porT[id], u = dir(t);
      ["p1", "p2"].forEach(function (k) {
        var dt = presas[id][k]; if (!dt) return; var base = { x: t[k].x + dt.x, y: t[k].y, z: t[k].z + dt.z }, boca = cp(t[k]), rec = Math.sqrt(dt.x * dt.x + dt.z * dt.z);
        if (u && grav(t)) { var sg = k === "p1" ? 1 : -1; base.x += u.x * sg * rec; base.z += u.z * sg * rec; }
        N[id][k] = base;
        novas.push({ base: t, k: k, p1: k === "p1" ? boca : cp(base), p2: k === "p1" ? cp(base) : boca, no: no(t, k) });
      });
    });
    /* conferências da planta: ninguém inverte nem some; quem mora no meio continua no meio */
    TS.forEach(function (t) {
      if (erro) return; var u = dir(t), a = N[t.id].p1, b = N[t.id].p2; if (!u || giros[t.id]) return;
      var av = (b.x - a.x) * u.x + (b.z - a.z) * u.z;
      /* o toco de água que cruza para o outro lado da linha pode virar (a ligação é a mesma); o que escoa, não: inverteria o fluxo */
      if (grav(t) ? av < MINIMO : Math.abs(av) < MINIMO) erro = "o tubo " + t.id + " ficaria sem comprimento (a parede andou mais do que ele comporta)";
      else if (Math.abs(cruz({ x: b.x - a.x, z: b.z - a.z }, u)) > 2e-3 + 1.5 * TORTO * hz(a, b)) erro = "o tubo " + t.id + " mudaria de ângulo";
    });
    if (erro) return { erro: erro };
    nos.forEach(function (n) {
      if (erro || !n.meio || !n.d) return;
      var h = n.meio.h, a = N[h.id].p1, b = N[h.id].p2, q = { x: n.P.x + n.d.x, z: n.P.z + n.d.z };
      if (!n.meio.u) { if (hz(a, q) > TOL) erro = "a ligação no tubo vertical " + h.id + " se soltaria"; return; }
      var L = hz(a, b), s = ((q.x - a.x) * (b.x - a.x) + (q.z - a.z) * (b.z - a.z)) / (L * L), px = a.x + (b.x - a.x) * s, pz = a.z + (b.z - a.z) * s;
      if (hz({ x: px, z: pz }, q) > TOL) erro = "a ligação no meio do tubo " + h.id + " se soltaria";
      else if (s * L < MINIMO || (1 - s) * L < MINIMO) erro = "a ligação escorregaria para fora do tubo " + h.id;
      else n.meio.s2 = s;
    });
    if (erro) return { erro: erro };
    /* --- 2. AS COTAS do que escoa: cada tubo fica com a inclinação dele, a partir de JUSANTE; a descida é que muda de altura */
    var Y = {}, fazendo = {};
    function altura(n) { return Y[n.i] != null ? Y[n.i] : n.P.y; }
    function inc(t) {
      var L = hz(t.p1, t.p2), i0 = L > TOL ? (t.p1.y - t.p2.y) / L : 0; if (!(L > TOL)) return 0;
      return LG.desloc && i0 > 0 ? i0 : Math.max(i0, I.declMinDn(t.sistema, t.dn) / 100);   /* peça movida pela pessoa: o caimento é o desenhado (abaixo do mínimo quem fala é o auditor) */
    }
    /* os trechos que SAEM deste nó (deitados), com a perna no meio do caminho quando nasceu uma */
    function sai(n) {
      var r = null;
      n.pontas.forEach(function (p) { if (!r && grav(p.t) && p.t.sistema !== "ventilacao" && p.k === "p1" && dir(p.t)) r = p.t; });
      return r;
    }
    function temDescidaSaindo(n) { return n.pontas.some(function (p) { return !dir(p.t) && grav(p.t) && p.t[p.k].y > p.t[outra(p.k)].y; }); }
    function comprimento(t) {
      var L = hz(N[t.id].p1, N[t.id].p2);
      novas.forEach(function (q) { if (q.base.id === t.id) L += hz(q.p1, q.p2); });
      return L;
    }
    function cota(n) {
      if (Y[n.i] != null) return Y[n.i];
      if (fazendo[n.i]) return n.P.y; fazendo[n.i] = 1;
      var t = sai(n), y = n.P.y;
      if (n.meio && n.meio.u && (n.sis.esgoto || n.sis.pluvial || n.ventCont) && grav(n.meio.h)) {
        var h = n.meio.h, a = cota(no(h, "p1")), b = cota(no(h, "p2")), s = n.meio.s2 != null ? n.meio.s2 : n.meio.s;
        y = a + (b - a) * s;
      } else if (t && !temDescidaSaindo(n)) {
        var jus = cota(no(t, "p2")), L0 = hz(t.p1, t.p2), L1 = comprimento(t);
        y = Math.abs(L1 - L0) <= 1e-4 && Math.abs(jus - t.p2.y) <= 1e-6 ? n.P.y : jus + inc(t) * L1;
      }
      Y[n.i] = y; fazendo[n.i] = 0; return y;
    }
    /* o tubo passou a chegar mais baixo do que sai da caixa: a saída desce junto, senão o esgoto subiria dentro dela */
    function saiAcima(n, visto) {
      return nos.every(function (q) {
        if (q === n || !q.fixo || String(q.fixo.id) !== String(n.fixo.id)) return true;
        var t = sai(q), falta = altura(q) - altura(n); if (!t || falta <= 1e-4 || q.P.y < n.P.y - 1e-4 && altura(q) <= altura(n)) return true;   // hid:ok 0,1 mm: mesma altura
        if (n.pontas.some(function (p) { return p.k === "p1"; })) return true;
        return cede(q, falta, visto) && (cede(no(t, "p2"), falta, visto) || true);
      });
    }
    var baixar = [], prof = {};
    nos.forEach(function (n) {
      if (!(n.sis.esgoto || n.sis.pluvial || n.ventCont)) return;
      var y = cota(n);
      if (Math.abs(y - n.P.y) <= 1e-4) { return; }
      /* a ponta que NÃO muda de altura: a boca da louça e a da caixa (a caixa aceita dentro do corpo dela) */
      if (n.fixo) baixar.push(n);
    });
    /* a boca é fixa e a conta pede outra altura: quem cede é a JUSANTE, até uma descida, um tubo de queda ou o corpo de uma caixa */
    function cede(n, dl, visto) {
      if (visto[n.i]) return true; visto[n.i] = 1;
      var pc = n.fixo && n.fixo.tipo === "peca" ? PS.filter(function (q) { return String(q.id) === String(n.fixo.id); })[0] : null;
      if (pc && pc.hub && altura(n) - dl >= pc.hub.yBot - 1e-6 && altura(n) - dl <= pc.hub.yTop + 1e-6) { Y[n.i] = altura(n) - dl; return LG.desloc ? saiAcima(n, visto) : true; }
      if (pc && pc.hub && dl > 0 && LG.aprofunda && LG.aprofunda[pc.id]) {   /* o tubo chega mais fundo que a caixa: ela ganha profundidade (prolongador) */
        prof[pc.id] = Math.max(prof[pc.id] || 0, pc.hub.yBot - (altura(n) - dl)); Y[n.i] = altura(n) - dl; return saiAcima(n, visto);
      }
      if (n.fixo) return false;
      if (n.meio && n.meio.u) return false;
      Y[n.i] = altura(n) - dl;
      if (n.meio) return true;                   /* tubo de queda: a entrada desce nele */
      if (temDescidaSaindo(n)) return true;
      var t = sai(n); if (!t) return true;
      return cede(no(t, "p2"), dl, visto);
    }
    baixar.forEach(function (n) {
      if (erro) return;
      var y = Y[n.i], pc = n.fixo.tipo === "peca" ? PS.filter(function (q) { return String(q.id) === String(n.fixo.id); })[0] : null, t = sai(n);
      if (pc && pc.hub && y >= pc.hub.yBot - 1e-6 && y <= pc.hub.yTop + 1e-6) return;   /* a boca da caixa aceita */
      Y[n.i] = n.P.y; if (!t) return;
      var dl = y - n.P.y, L = comprimento(t), nj = no(t, "p2");
      if (dl < 0 && LG.desloc) {   /* sobrou queda: a jusante sobe o mesmo tanto (dentro da caixa) e o caimento fica o desenhado; se não puder, recusa: a inclinação de tubo desenhado só muda com o sim de quem desenhou (a oferta é do js/hidpontas.js) */
        var guarda = {}; Object.keys(Y).forEach(function (k) { guarda[k] = Y[k]; });
        if (!cede(nj, dl, {})) { Y = guarda; if ((-dl) / L > 5e-4) erro = "o caimento do tubo " + t.id + " iria de " + pct(inc(t)) + " para " + pct((n.P.y - altura(nj)) / L) + ", e as duas pontas dele são fixas"; }   // hid:ok 0,05 ponto: abaixo disso não aparece na prancha
        return;
      }
      if (dl < 0) return;                                   /* sobrou queda: o tubo fica um pouco mais inclinado */
      if ((n.P.y - altura(nj)) / L >= inc(t) - 1e-6) return;
      if (!cede(nj, dl, {})) erro = "não há altura para manter a inclinação do tubo " + t.id + " (faltam " + cm(dl) + ")";
    });
    if (erro) return { erro: erro };
    /* quem recebe a nova altura; a descida não pode sumir */
    TS.forEach(function (t) { ["p1", "p2"].forEach(function (k) { if (grav(t) || t.sistema === "ventilacao") N[t.id][k].y = altura(no(t, k)); }); });
    novas.forEach(function (q) {
      var t = q.base, id = t.id, f = outra(q.k); if (!grav(t)) return;
      var yNo = altura(q.no), i = inc(t), L = hz(q.p1, q.p2);
      if (!dir(t)) i = I.declMinDn(t.sistema, t.dn) / 100;
      if (q.k === "p1") { q.p1.y = yNo; q.p2.y = yNo - i * L; } else { q.p2.y = yNo; q.p1.y = yNo + i * L; }
      N[id][q.k].y = q.k === "p1" ? q.p2.y : q.p1.y;
    });
    TS.forEach(function (t) {
      if (erro || !grav(t)) return; var a = N[t.id].p1, b = N[t.id].p2;
      if (!dir(t)) { if ((a.y - b.y) * (t.p1.y - t.p2.y) <= 0 || Math.abs(a.y - b.y) < MINIMO) erro = "a descida " + t.id + " ficaria sem altura para a inclinação do ramal"; return; }
      var L = hz(a, b), im = I.declMinDn(t.sistema, t.dn) / 100, i0 = (t.p1.y - t.p2.y) / hz(t.p1, t.p2);
      if (t.sistema !== "ventilacao" && (a.y - b.y) / L < Math.min(im, i0) - 2e-4) erro = "o tubo " + t.id + " ficaria com inclinação menor que a mínima";
    });
    if (erro) return { erro: erro };
    var res = { trechos: {}, novas: [], familias: {}, pecas: {}, prof: prof, giros: Object.keys(giros) };
    Object.keys(LG.moveis || {}).forEach(function (id) { var m = LG.moveis[id]; if (m.d && Math.abs(m.d.x) + Math.abs(m.d.z) > 1e-4) res[m.peca ? "pecas" : "familias"][id] = { x: m.d.x, z: m.d.z }; });   // hid:ok 0,1 mm: a caixa não andou
    TS.forEach(function (t) {
      var a = N[t.id].p1, b = N[t.id].p2; if (d3(a, t.p1) > 1e-5 || d3(b, t.p2) > 1e-5) res.trechos[t.id] = { p1: a, p2: b };
    });
    res.novas = novas.map(function (q) { return { base: q.base, k: q.k, p1: q.p1, p2: q.p2 }; });
    return res;
  }

  /* ================================================================ REGISTRO NO MEIO DO TUBO: as duas metades viram um tubo só durante a conta */
  function juntarRegistros(estado) {
    var A = ARR(), I = BI(), ins = estado.instalacoes || {}, acs = arr(ins.acessorios), lista = [];
    var TS = arr(ins.trechos).map(function (t) { var c = {}; Object.keys(t).forEach(function (k) { c[k] = t[k]; }); return c; }), mapa = {};
    function raizDe(id) { while (mapa[id] != null) id = mapa[id]; return id; }
    A.registrosAfetados(estado, TS.map(function (t) { return t.id; })).forEach(function (r) {
      if (!r.antes || !r.depois) return;
      var ac = acs.filter(function (a) { return a.id === r.id; })[0], ia = raizDe(r.antes), ib = raizDe(r.depois); if (!ac || ia === ib) return;
      var ta = TS.filter(function (t) { return t.id === ia; })[0], tb = TS.filter(function (t) { return t.id === ib; })[0]; if (!ta || !tb) return;
      ta.p2 = cp(tb.p2); if (tb.continua) ta.continua = ta.continua ? "ambos" : tb.continua; mapa[ib] = ia; TS.splice(TS.indexOf(tb), 1);
      lista.push({ ac: ac, antes: r.antes, depois: r.depois });
    });
    var fora = {}; lista.forEach(function (q) { fora[q.ac.id] = 1; q.raiz = raizDe(q.antes); });
    var E1 = {}, i1 = {}; Object.keys(estado).forEach(function (k) { E1[k] = estado[k]; }); Object.keys(ins).forEach(function (k) { i1[k] = ins[k]; });
    i1.trechos = TS; i1.acessorios = acs.filter(function (a) { return !fora[a.id]; }); if (!i1.acessorios.length) delete i1.acessorios;
    E1.instalacoes = i1;
    return { estado: lista.length ? E1 : estado, lista: lista, raizDe: raizDe };
  }

  /* o ângulo (graus) entre dois tubos que se tocam na ponta; null se não se tocam */
  function angulo(estado, ids) {
    var T = arr(estado.instalacoes.trechos), a = T.filter(function (t) { return t.id === ids[0]; })[0], b = T.filter(function (t) { return t.id === ids[1]; })[0], tol = BI().TOL, r = null;
    if (!a || !b) return null;
    ["p1", "p2"].forEach(function (i) { ["p1", "p2"].forEach(function (j) {
      if (r != null || d3(a[i], b[j]) > tol) return;
      var p = a[outra(i)], q = b[outra(j)], la = d3(p, a[i]), lb = d3(q, b[j]);
      var c = ((p.x - a[i].x) * (q.x - b[j].x) + (p.y - a[i].y) * (q.y - b[j].y) + (p.z - a[i].z) * (q.z - b[j].z)) / (la * lb);
      r = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI;
    }); });
    return r;
  }
  function unicos(L) { return L.filter(function (v, i) { return L.indexOf(v) === i; }); }
  function recusa(e, P) { return { ok: false, vazio: false, erro: e, ops: [], avisos: [], presos: P, ajustados: 0, texto: "" }; }
  function seguir(estado, avaliarFam, paredes, d, o) {
    o = o || {};
    var I = BI(), A = ARR(), D = { x: num(d && d.x, 0), z: num(d && d.z, 0) };
    var P = o.presos || presos(estado, avaliarFam, paredes);
    if (P.vazio || Math.abs(D.x) + Math.abs(D.z) < 1e-4) return { ok: true, vazio: true, ops: [], avisos: [], presos: P, ajustados: 0, texto: "" };
    if (!I || !A || !A.arrastar || !A.registrosAfetados) return recusa("o motor das instalações não carregou", P);
    var J = juntarRegistros(estado), E1 = J.estado, avisos = [], Ws = {}, parados = [];
    arr(paredes).forEach(function (c) { Ws[String(c.id)] = 1; });
    arr(estado.caixas).forEach(function (c) { if (c && c.tipo === "parede" && num(c.comprimento, 0) > 0 && !Ws[String(c.id)]) parados.push(eixo(c)); });
    var LG = o.ligado || null, P1 = !J.lista.length ? P : (LG ? { familias: P.familias, pecas: P.pecas, trechos: unicos(P.trechos.map(J.raizDe)) } : presos(E1, avaliarFam, paredes)), sg = null;
    if (LG) { LG.raizDe = J.raizDe; Object.keys(LG.moveis || {}).forEach(function (id) { LG.moveis[id].d = null; }); }
    var r = A.arrastar(E1, avaliarFam, [], { x: D.x, y: 0, z: D.z }, { confirmar: true, seguir: function (x) {
      x.paredes = parados; sg = ajustar(x, P1, D, null, avisos, LG); if (sg.erro) return sg;
      if (LG) { sg.famNova = LG.famNova; sg.pecaNova = LG.pecaNova; return sg; }
      sg.familias = {}; P1.familias.forEach(function (id) { sg.familias[id] = 1; }); sg.pecas = {}; P1.pecas.forEach(function (id) { sg.pecas[id] = 1; });
      return sg;
    } });
    if (!r.ok) return recusa(String(r.erro || "não deu para ajustar os tubos").replace(/\.$/, ""), P);
    if (!LG && r.quebras && r.quebras.length) return recusa("a ligação do tubo " + r.quebras[0] + " se desfaria", P);
    /* ângulo sem conexão que já estava no desenho não é culpa do movimento */
    var angN = arr(r.angulos).filter(function (a) { var g0 = angulo(E1, a.ramos); return g0 == null || Math.abs(g0 - a.angulo) > 1.5; });   // hid:ok 1,5°
    r.angulos = angN;
    if (LG && r.angulos.length) avisos.push("ângulo de " + (180 - r.angulos[0].angulo).toFixed(1).replace(".", ",") + "° entre " + r.angulos[0].ramos.join(" e ") + ": não existe conexão que o faça");   // hid:ok ângulo raso, graus
    else if (r.angulos.length) return recusa("ficaria um ângulo sem conexão entre " + r.angulos[0].ramos.join(" e "), P);
    if (r.curtos && r.curtos.length) avisos.push("o tubo " + r.curtos[0].id + " ficou curto entre as conexões (" + cm(r.curtos[0].comprimento) + "): confira" + (r.curtos.length > 1 ? " (+" + (r.curtos.length - 1) + ")" : ""));
    /* os registros voltam para o tubo novo: o que está na parede anda com ela, o de fora fica onde estava */
    var ops = arr(r.ops), volta = [], erroR = null, W = arr(paredes).map(eixo);
    var mexidos = {}; ops.forEach(function (q) { if (q.op === "trecho") mexidos[q.id] = q; });
    var tocados = J.lista.filter(function (q) { return mexidos[q.raiz]; });
    var apagar = tocados.slice().sort(function (a, b) { return ordem(b) - ordem(a); }).map(function (q) { return { op: "apagar", id: q.ac.id }; });
    function ordem(q) { return d3(q.ac.centro, arr(E1.instalacoes.trechos).filter(function (t) { return t.id === q.raiz; })[0].p1); }
    tocados.sort(function (a, b) { return ordem(a) - ordem(b); }).forEach(function (q) {
      var t = mexidos[q.raiz], L = d3(t.p1, t.p2), u = { x: (t.p2.x - t.p1.x) / L, y: (t.p2.y - t.p1.y) / L, z: (t.p2.z - t.p1.z) / L }, c = q.ac.centro, vai = W.some(function (E) { return dentroAlt(E, c, FOLGA); }) || P1.trechos.indexOf(q.raiz) >= 0;   /* no tubo que andou, o registro anda com ele */
      var alvo = { x: c.x + (vai ? D.x : 0), y: c.y, z: c.z + (vai ? D.z : 0) }, s = (alvo.x - t.p1.x) * u.x + (alvo.y - t.p1.y) * u.y + (alvo.z - t.p1.z) * u.z, m = num(q.ac.comprimento, 0) / 2 + MINIMO;
      if (L < 2 * m) { erroR = "o registro " + (q.ac.nome || q.ac.id) + " não cabe no tubo ajustado"; return; }
      s = Math.max(m, Math.min(L - m, s));
      var op = { op: "acessorio", id: q.ac.id, famId: q.ac.famId, tipoId: q.ac.tipoId, x: r4(t.p1.x + u.x * s), y: r4(t.p1.y + u.y * s), z: r4(t.p1.z + u.z * s), comprimento: q.ac.comprimento, trecho: q.antes, novoId: q.depois };
      if (q.ac.giro) op.giro = q.ac.giro; volta.push(op);
    });
    if (erroR) return recusa(erroR, P);
    ops = apagar.concat(ops, volta);
    var nT = Object.keys(sg.trechos).length, nP = P1.trechos.length, giros = sg.giros.length, pernas = sg.novas.length;
    var partes = [];
    if (P.familias.length + P.pecas.length) partes.push(plural(P.familias.length + P.pecas.length, "peça", "peças"));
    if (nP) partes.push(plural(nP, "tubo", "tubos"));
    if (pernas) avisos.push(pernas === 1 ? "nasceu 1 perna de tubo para religar" : "nasceram " + pernas + " pernas de tubo para religar");
    return { ok: true, vazio: false, erro: "", ops: ops, avisos: avisos, presos: P, ajustados: Math.max(0, nT - nP), giros: giros, pernas: pernas, novas: sg.novas, andaram: LG ? { familias: sg.familias, pecas: sg.pecas } : null, prof: sg.prof, curtos: r.curtos, texto: partes.join(" e ") + (partes.length ? " junto" : ""), estado1: r.estado1 };
  }

  /* o contorno do que vai junto, para a prévia do arraste: [{ a: [x, y, z], b: [x, y, z] }] na posição de ANTES */
  function desenho(estado, avaliarFam, P) {
    var out = [], F = {}, T = {};
    arr(P && P.familias).forEach(function (id) { F[id] = 1; }); arr(P && P.trechos).forEach(function (id) { T[id] = 1; });
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || !F[String(f.id)]) return;
      var k = null; try { k = corpo(f, avaliarFam(f.famId, f.tipoId, f.inst || {})); } catch (e) { k = null; } if (!k) return;
      var c = [k.P(k.c.x0, k.c.z0), k.P(k.c.x1, k.c.z0), k.P(k.c.x1, k.c.z1), k.P(k.c.x0, k.c.z1)];
      c.forEach(function (p, i) { var q = c[(i + 1) % 4]; out.push({ a: [p.x, k.y1, p.z], b: [q.x, k.y1, q.z] }); });
    });
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { if (T[t.id]) out.push({ a: [t.p1.x, t.p1.y, t.p1.z], b: [t.p2.x, t.p2.y, t.p2.z] }); });
    return out;
  }

  var HidSeguirParede = { VERSAO: 1, presos: presos, seguir: seguir, desenho: desenho };
  global.HidSeguirParede = HidSeguirParede;
  if (typeof module !== "undefined" && module.exports) module.exports = HidSeguirParede;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
