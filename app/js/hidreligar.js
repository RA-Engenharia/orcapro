/* =============================================================================
   hidreligar.js — RELIGAR O TUBO FEITO À MÃO NA REDE REFEITA (pedido 261, 29/12/2026).

   ⚠ Roteiro do defeito: a pessoa ligou um ramal dela (t60, t61, t62) no meio do coletor que o Traçar tinha feito. O editor partiu o coletor em dois
   (rede-auto-c1 e rede-auto-c1b), os dois já sem a marca da rede. Ao "Refazer também", a rede nova nasceu 8,5 cm mais rasa:
     - o ramal da pessoa ficou na altura velha, sem encostar em nada, e o cartão dizia "o tubo atravessa o tubo, não achei passagem";
     - a metade velha (rede-auto-c1b) ficou no modelo, por cima da rede nova.
   O sistema sabia dos dois erros e mandava a pessoa apagar o que ela desenhou. Aqui ele conserta: tira a sobra da linha velha e leva a cadeia
   da pessoa até a rede nova, com o caimento que ela tinha.

   PURO: recebe as listas, devolve ops. Nada é gravado; quem chama é o planejar (js/hidkitui.js), dentro da prévia e do mesmo Ctrl+Z.
   ============================================================================= */
(function (global) {
  "use strict";
  var TOCA = 0.03;        // hid:ok 3 cm = pontas que se encontram (a mesma régua do _conflitosManuais)
  var IGUAL = 0.0015;     // hid:ok 1,5 mm: já está ligado, nada a mexer
  var ESTICA_MAX = 1.0;   // hid:ok até 1 m a mais no próprio eixo do tubo da pessoa; além disso é outro traçado
  var PRUMO = 0.01;       // hid:ok 1 cm em planta = tubo de prumada
  var PRUMO_MIN = 0.10;   // hid:ok a prumada que absorve a diferença não fica com menos de 10 cm
  var DERIVADOS = ["comprimento", "comprimentoH", "desnivel", "inclinacao", "vertical", "diametro", "avisos"];   /* o editor calcula: gravados na op eles ficariam velhos */
  var GRAV = { esgoto: 1, pluvial: 1, ventilacao: 1 };

  function arr(a) { return Array.isArray(a) ? a : []; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }   // hid:ok arredondamento
  function r6(v) { return Math.round(v * 1e6) / 1e6; }   // hid:ok arredondamento
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function d3(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
  function dP(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2)); }
  function pt(p) { return { x: +p.x, y: +p.y, z: +p.z }; }
  function vert(t) { return dP(t.p1, t.p2) <= PRUMO; }
  /* o caimento mínimo de cada DN: o do motor (js/hidrede.js / HidDim); sem ele, os 2 % até DN 75 e 1 % de DN 100 em diante (NBR 8160:1999, 4.2.3.2) */
  function declMin(dn) { return Number(dn) >= 100 ? 0.01 : 0.02; }   // hid:ok NBR 8160:1999 4.2.3.2
  /* ponto do eixo de t mais perto de p, medido EM PLANTA (a altura é a do eixo ali) */
  function noEixo(p, t) {
    var vx = t.p2.x - t.p1.x, vz = t.p2.z - t.p1.z, L2 = vx * vx + vz * vz; if (L2 < PRUMO * PRUMO) return null;
    var k = Math.max(0, Math.min(1, ((p.x - t.p1.x) * vx + (p.z - t.p1.z) * vz) / L2));
    return { x: t.p1.x + vx * k, y: t.p1.y + (t.p2.y - t.p1.y) * k, z: t.p1.z + vz * k, k: k };
  }
  function encosta(p, t) {   /* p está no eixo de t (ponta ou meio), em 3D */
    var vx = t.p2.x - t.p1.x, vy = t.p2.y - t.p1.y, vz = t.p2.z - t.p1.z, L2 = vx * vx + vy * vy + vz * vz; if (!L2) return d3(p, t.p1) <= TOCA;
    var k = Math.max(0, Math.min(1, ((p.x - t.p1.x) * vx + (p.y - t.p1.y) * vy + (p.z - t.p1.z) * vz) / L2));
    return d3(p, { x: t.p1.x + vx * k, y: t.p1.y + vy * k, z: t.p1.z + vz * k }) <= TOCA;
  }
  /* a reta do tubo da pessoa (de f para p) encontra o eixo novo t em planta: o ponto no eixo, ou null */
  function cruza(f, p, t) {
    var ax = p.x - f.x, az = p.z - f.z, bx = t.p2.x - t.p1.x, bz = t.p2.z - t.p1.z, det = ax * bz - az * bx, La = Math.sqrt(ax * ax + az * az);
    if (La < PRUMO || Math.abs(det) < 1e-9) return null;   // hid:ok zero numérico
    var cx = t.p1.x - f.x, cz = t.p1.z - f.z, u = (cx * bz - cz * bx) / det, w = (cx * az - cz * ax) / det;
    if (w < 0 || w > 1 || u <= 0 || (u - 1) * La > ESTICA_MAX) return null;
    return { x: f.x + ax * u, y: t.p1.y + (t.p2.y - t.p1.y) * w, z: f.z + az * u };
  }
  function cm(v) { return (Math.round(Math.abs(v) * 1000) / 10).toString().replace(".", ","); }   // hid:ok m para cm com uma casa

  /* e = { antes:[trechos do modelo], depois:[trechos com o lote], novos:{id:1} (o que o lote desenhou), saiu:{id:1} (o que o lote apagou ou refez),
           pecas:[peças do modelo com o lote], fixos:[pontos dos aparelhos], manuais:{id:1}? }
     devolve { ops, religados:[{ids, dy, junto}], sobras:[id], falhas:[{id, motivo, ponto}] } */
  function propor(e) {
    var out = { ops: [], religados: [], sobras: [], falhas: [] }, antes = arr(e && e.antes), depois = arr(e && e.depois), novos = (e && e.novos) || {}, saiu = (e && e.saiu) || {};
    var velhos = antes.filter(function (t) { return saiu[String(t.id)]; }), nov = depois.filter(function (t) { return novos[String(t.id)]; });
    var man = depois.filter(function (t) { return !novos[String(t.id)] && !saiu[String(t.id)] && (!e.manuais || e.manuais[String(t.id)]); });
    if (!velhos.length || !nov.length || !man.length) return out;

    /* 1) a SOBRA da linha velha: a metade que o editor criou ao partir o tubo (<id>b…), na mesma reta do que saiu e coberta em planta pela rede nova */
    var sobra = {}, mudou = true;
    while (mudou) {
      mudou = false;
      man.forEach(function (m) {
        if (sobra[m.id]) return;
        var mae = velhos.concat(man.filter(function (x) { return sobra[x.id]; })).filter(function (v) {
          if (String(m.id).indexOf(String(v.id)) !== 0 || !/^[b-z0-9_-]{1,4}$/.test(String(m.id).slice(String(v.id).length)) || v.sistema !== m.sistema || Number(v.dn) !== Number(m.dn)) return false;   // hid:ok tamanho do sufixo do id
          return [v.p1, v.p2].some(function (a) { return [m.p1, m.p2].some(function (b) { return d3(a, b) <= TOCA; }); });
        })[0];
        if (!mae) return;
        /* nada da pessoa preso nela: era só o resto do que o Traçar tinha feito, mesmo que o caminho novo passe por outro lugar (a limpeza da caixa d'água) */
        var usada = man.some(function (x) { return x !== m && !sobra[x.id] && x.sistema === m.sistema && ([x.p1, x.p2].some(function (p) { return encosta(p, m); }) || [m.p1, m.p2].some(function (p) { return encosta(p, x); })); });
        if (!usada) { sobra[m.id] = 1; mudou = true; return; }
        if (vert(m)) return;
        var coberto = [m.p1, m.p2].every(function (p) { return nov.some(function (n) { var q = n.sistema === m.sistema && noEixo(p, n); return !!q && dP(p, q) <= TOCA; }); });
        if (coberto) { sobra[m.id] = 1; mudou = true; }
      });
    }
    man.forEach(function (m) { if (sobra[m.id]) { out.sobras.push(String(m.id)); out.ops.push({ op: "apagar", id: String(m.id) }); } });
    man = man.filter(function (m) { return !sobra[m.id]; });

    /* 2) as PONTAS que encostavam no que saiu e agora não encostam em nada da rede */
    var tirados = velhos.concat(antes.filter(function (t) { return sobra[t.id]; })), feito = {};
    man.forEach(function (m) {
      if (vert(m)) return;
      ["p1", "p2"].forEach(function (k) {
        if (feito[m.id]) return;
        var P = m[k], F = m[k === "p1" ? "p2" : "p1"];
        if (!tirados.some(function (v) { return v.sistema === m.sistema && encosta(P, v); })) return;
        if (nov.some(function (n) { return n.sistema === m.sistema && encosta(P, n) && Math.abs((noEixo(P, n) || P).y - P.y) <= IGUAL; })) return;
        /* se outro tubo que ficou ainda recebe esta ponta, ela não está solta (quem se solta é o último da cadeia) */
        var Q = null, dQ = Infinity;
        nov.forEach(function (n) {
          if (n.sistema !== m.sistema || vert(n)) return;
          var q = noEixo(P, n), d = q ? dP(P, q) : Infinity; if (d > TOCA) { q = cruza(F, P, n); d = q ? dP(P, q) : Infinity; }
          if (q && d < dQ) { dQ = d; Q = q; }
        });
        if (!Q) { out.falhas.push({ id: String(m.id), motivo: "a rede nova não passa mais no caminho deste tubo", ponto: pt(P) }); feito[m.id] = 1; return; }
        var R = levar(m, k, Q, man, nov, arr(e.pecas), arr(e.fixos));
        R.ids.forEach(function (id) { feito[id] = 1; });
        if (R.falha) { out.falhas.push({ id: String(m.id), motivo: R.falha, ponto: pt(P) }); return; }
        R.ops.forEach(function (o) { out.ops.push(o); });
        out.religados.push({ ids: R.ids, dy: R.dy, ponto: { x: r4(Q.x), y: r4(Q.y), z: r4(Q.z) }, caimento: R.caimento });
      });
    });
    return out;
  }

  /* leva a ponta k de m até Q e acerta a cadeia da pessoa atrás dela: sobe ou desce inteira; a prumada absorve; presa dos dois lados, muda o caimento */
  function levar(m, k, Q, man, nov, pecas, fixos) {
    var outra = k === "p1" ? "p2" : "p1", T = {}, visto = {}, preso = null, alt = {}, ids = [], falha = null;
    var mN = { p1: pt(m.p1), p2: pt(m.p2) }, L0 = dP(m.p1, m.p2), i0 = L0 > PRUMO ? (m[outra].y - m[k].y) / L0 : 0;
    /* a ponta anda no eixo do tubo até Q; a altura da outra ponta sai do MESMO caimento no comprimento novo */
    var L1 = dP(Q, m[outra]); mN[k] = { x: r4(Q.x), y: r6(Q.y), z: r4(Q.z) }; mN[outra].y = r6(Q.y + i0 * L1);
    var dy = mN[outra].y - m[outra].y; T[m.id] = mN; visto[m.id] = 1; ids.push(String(m.id));
    function ehPreso(p) {
      if (fixos.some(function (q) { return d3(p, q) <= TOCA; })) return "aparelho";
      if (nov.some(function (n) { return n.sistema === m.sistema && encosta(p, n); })) return "rede";
      return null;
    }
    function caixaEm(p) { return pecas.filter(function (c) { return /^caixa_(inspecao|gordura|areia|passagem)/.test(String(c.peca || c.tipoCaixa || "")) && dP(c, p) <= 0.35; })[0] || null; }   // hid:ok 0,35 m = meia caixa de 60 com folga (a boca do tubo na caixa)
    var fila = [{ p: pt(m[outra]), dy: dy, vem: m.id, trilha: [{ id: m.id, k: k }] }], caminho = null;
    while (fila.length && !falha) {
      var f = fila.shift(); if (Math.abs(f.dy) <= 1e-6) continue;   // hid:ok zero numérico
      if (caixaEm(f.p)) continue;   /* na caixa o tubo chega em qualquer altura dentro dela */
      var pr = ehPreso(f.p); if (pr) { preso = f; caminho = f.trilha; break; }
      man.forEach(function (t) {
        if (visto[t.id] || t.sistema !== m.sistema) return;
        var kt = d3(t.p1, f.p) <= TOCA ? "p1" : d3(t.p2, f.p) <= TOCA ? "p2" : null;
        if (!kt) { if (encosta(f.p, t)) preso = f; return; }
        visto[t.id] = 1; ids.push(String(t.id));
        var ko = kt === "p1" ? "p2" : "p1", n = { p1: pt(t.p1), p2: pt(t.p2) }; n[kt].y = r6(n[kt].y + f.dy);
        if (vert(t)) {   /* a prumada fica mais curta ou mais comprida; o que está acima dela não se mexe */
          if ((n[kt].y - n[ko].y) * (t[kt].y - t[ko].y) <= 0 || Math.abs(n[kt].y - n[ko].y) < PRUMO_MIN) falha = "a descida " + t.id + " ficaria curta demais";
          T[t.id] = n; return;
        }
        n[ko].y = r6(n[ko].y + f.dy); T[t.id] = n;
        fila.push({ p: pt(t[ko]), dy: f.dy, vem: t.id, trilha: f.trilha.concat([{ id: t.id, k: kt }]) });
      });
    }
    if (falha) return { falha: falha, ids: ids, ops: [] };
    if (preso) {
      /* a outra ponta não pode se mexer (vaso, ralo, outra rede): a diferença se distribui no caimento da cadeia */
      if (!caminho) return { falha: "outro tubo entra no meio dele", ids: ids, ops: [] };
      var por = {}; man.forEach(function (t) { por[t.id] = t; });
      var Lt = 0, comp = caminho.map(function (x, i) { var l = i ? dP(por[x.id].p1, por[x.id].p2) : L1; Lt += l; return l; }), d0 = Q.y - (m[outra].y - i0 * L1), s = 0; T = {}; ids = [];
      for (var i = 0; i < caminho.length; i++) {
        var t = por[caminho[i].id], ka = caminho[i].k, kb = ka === "p1" ? "p2" : "p1", n = { p1: pt(t.p1), p2: pt(t.p2) };
        var ya = i ? t[ka].y : m[outra].y - i0 * L1; if (!i) { n[ka].x = r4(Q.x); n[ka].z = r4(Q.z); }
        n[ka].y = r6(ya + d0 * (1 - s / Lt)); s += comp[i]; n[kb].y = r6(t[kb].y + d0 * (1 - s / Lt));
        if (GRAV[t.sistema]) {
          var cai = (n[kb].y - n[ka].y) / Math.max(comp[i], PRUMO), era = (t[kb].y - ya) / Math.max(comp[i], PRUMO), min = Math.min(declMin(t.dn), Math.abs(era));
          if (cai * era < 0 || Math.abs(cai) < min - 1e-6) return { falha: "não sobra caimento entre a rede nova e a ponta presa", ids: caminho.map(function (x) { return String(x.id); }), ops: [] };   // hid:ok zero numérico
        }
        T[t.id] = n; ids.push(String(t.id));
      }
      dy = d0;
    }
    /* o tubo enterrado continua enterrado */
    var de = {}; man.forEach(function (t) { de[t.id] = t; });
    Object.keys(T).forEach(function (id) { var t = de[id], r = Number(t.dn) / 2000; if (vert(t)) return; ["p1", "p2"].forEach(function (q) { if (t[q].y + r < 0 && T[id][q].y + r >= 0) falha = "ele sairia do chão"; }); });   // hid:ok DN em mm → raio em m
    if (falha) return { falha: falha, ids: ids, ops: [] };
    return {
      ids: ids, dy: r4(dy), caimento: !!preso,
      ops: ids.filter(function (id) { return T[id]; }).map(function (id) { var o = copia(de[id]); DERIVADOS.forEach(function (c) { delete o[c]; }); if (o.aplicacaoAuto) delete o.aplicacao; delete o.aplicacaoAuto; o.op = "trecho"; o.p1 = T[id].p1; o.p2 = T[id].p2; o.religado = 1; return o; })
    };
  }

  function textos(R) {
    var l = [];
    arr(R.religados).forEach(function (r) {
      var n = r.ids.length, q = r.ids.slice(0, 4).join(", ") + (n > 4 ? " e mais " + (n - 4) : "");   // hid:ok até 4 tubos citados
      l.push({ texto: "Religuei à rede nova " + (n > 1 ? "os tubos que você desenhou (" : "o tubo que você desenhou (") + q + "): " + (Math.abs(r.dy) < 0.001 ? "a ponta andou até o eixo da rede" : (n > 1 ? (r.dy > 0 ? "subiram " : "desceram ") : (r.dy > 0 ? "subiu " : "desceu ")) + cm(r.dy) + " cm") + (r.caimento ? ", com o caimento acertado até a ponta presa." : ", com o mesmo caimento."), elementos: r.ids.slice() });   // hid:ok zero numérico
    });
    if (arr(R.sobras).length) l.push({ texto: "Tirei " + (R.sobras.length > 1 ? "os pedaços" : "o pedaço") + " da rede antiga que tinha" + (R.sobras.length > 1 ? "m" : "") + " sobrado (" + R.sobras.join(", ") + ").", elementos: [] });
    return l;
  }

  var HidReligar = { propor: propor, textos: textos };
  global.HidReligar = HidReligar;
  if (typeof module !== "undefined" && module.exports) module.exports = HidReligar;
})(typeof window !== "undefined" ? window : this);
