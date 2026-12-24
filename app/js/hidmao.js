/* =====================================================================
 * hidmao.js — O MOTOR DO DESENHO À MÃO do hidrossanitário (26/11/2026). Motor PURO, ES5, Node-testável. Global: HidMao.
 * A fiação é a ferramenta Tubo (js/biminstui.js clique / tentarLigacao).
 *
 * POR QUE. Pedido do Rogério (26/11/2026, antes de fechar o hidro de um projeto à mão): "clicar numa peça e na outra e já funcionar certinho:
 * descer pela parede, seguir certinho, nada bugado, tudo conectado; se eu continuar à mão, ele identificar a peça e encaixar certinho nela,
 * pegar a linha onde eu cliquei e seguir com a inclinação que precisa". A bancada tools/hid-bancada-mao.js repetiu esses cliques no banheiro
 * do kit e achou, no master 1.2.448:
 *   1. ÁGUA ponto ↔ tubo pelo Ligar A → B: "sem caminho livre (parede 1,20 m)" — o motor do traçado automático procura a faixa do ramal da
 *      parede e o próprio ramal clicado a ocupa. A volta ponto a ponto deixava toco + sobe 2 cm + desce 2 cm + toco (CRUZETA) no ponto.
 *   2. ÁGUA ponto → ponto (lavatório → chuveiro): "tubo atravessando louça × chu" — a família de DESTINO bloqueava a própria chegada.
 *   3. DEGRAU DE 2 CM: a altura de trabalho da água (0,60 m) contra o ponto do lavatório (0,58 m) punha dois joelhos a 2 cm um do outro.
 *   4. ESGOTO à mão terminando na caixa sifonada: o traço chegava a −0,056 m e subia para −0,022 m (o topo da entrada), CONTRA o escoamento —
 *      embora a entrada possa ficar mais baixa no corpo (até o fecho hídrico), como o Ligar A → B já fazia.
 *   5. O DN do traço à mão era o da ferramenta (esgoto DN 100 saindo do lavatório).
 * Este motor resolve 1, 2 e 3 (rota direta por dentro da parede, que é como se executa) e dá à tela as contas de 3, 4 e 5.
 *
 *   ligarParede(estado, famAval, A, B, o)   rota direta, ÁGUA: ponto de parede ↔ tubo deitado (tê), ↔ coluna (tê), ↔ outro ponto (mesma parede
 *                                           ou parede do canto). → { ok, ops, comprimento, nome, avisos } | { ok:false, erro }
 *   nivelPonto(yTrab, yPonto)               a altura que o traço da ÁGUA adota saindo/chegando num ponto: o do ponto, se a diferença for menor que
 *                                           LIMIAR_DEGRAU (um degrau tão curto não comporta dois joelhos); senão a de trabalho.
 *   renivelar(trechos, dy, fixos, o)        sobe/desce o traço inteiro (mantém a declividade): devolve as ops de substituição | { erro }.
 *   entradaCaixa(estado, pk, de, dn, yChega) a cota da entrada da caixa sifonada/ralo para um tubo que chega em yChega: no corpo, entre o topo da
 *                                           entrada e o fecho hídrico; abaixo dele, o rebaixo (prolongador) que falta.
 *   dnDoPonto(estado, alvo, sistema)        o DN do ramal pelo APARELHO do ponto (as mesmas tabelas do traçado automático) | null.
 * ⚠ Nenhum valor de norma aqui: o DN vem do js/hidnormas.js; declividade e conexões são do js/biminst.js.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HR() { return dep("HidRota", "./hidrota.js"); }
  function HB() { return dep("HidBocas", "./hidbocas.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm (formatação)
  function r6(v) { return Math.round(v * 1e6) / 1e6; }   // hid:ok cota com 6 casas (a mesma do traço à mão)
  function txt(v) { return v == null ? "" : String(v); }
  function d3(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
  function hz(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2)); }
  var EPS = 1e-6;   // hid:ok tolerância numérica (geometria)

  /* GEOMETRIA DO DESENHO (não é norma): */
  var LIMIAR_DEGRAU = 0.15;   // hid:ok 15 cm: abaixo disso o degrau vertical entre a altura de trabalho e o ponto não comporta dois joelhos com folga (perna DN 20–32 + bolsa) — o traço adota a cota do ponto
  var EMBUTIR = 0.05;         // hid:ok eixo do tubo embutido atrás da face da parede (o mesmo do js/biminstui.js e do traçado automático)
  var ALINHADO = 0.025;       // hid:ok 2,5 cm: um tubo a menos que isso da linha embutida está NELA (o toco cresce até ele, nenhum desvio curto)
  var PERTO_LINHA = 0.60;     // hid:ok 60 cm: coluna/tubo a até isso da linha da parede (shaft encostado) ainda liga pela parede, com um trecho a 90°
  var FOLGA_PONTA = 0.05;     // hid:ok 5 cm da ponta do tubo para o tê nascer no meio (a bolsa da ponta)

  function sisAgua(s) { return s === "agua_fria" || s === "agua_quente"; }
  function tol() { var I = BI(); return (I && I.TOL) || 0.02; }   // hid:ok geometria do desenho / tolerância (não é norma)

  /* o eixo embutido do ponto de parede: o ponto + a normal da parede × (embutir, no mínimo o raio + 1 cm de reboco) + a distância à face */
  function embutido(A, dn) {
    var n = A.parede, e = Math.max(EMBUTIR, num(dn, 25) / 2000 + 0.01) + Math.max(0, num(n.d, 0));   // hid:ok 1 cm de reboco sobre o tubo (o mesmo do js/biminstui.js chegada)
    return { x: r4(A.x + n.x * e), y: A.y, z: r4(A.z + n.z * e), e: e };
  }
  function unit(x, z) { var L = Math.sqrt(x * x + z * z); return L > EPS ? { x: x / L, z: z / L, L: L } : null; }

  /* --------------------------------------------------------------- DN do ponto pelo aparelho */
  function dnDoPonto(estado, alvo, sistema) {
    if (!alvo) return null;
    if (num(alvo.dn, 0) > 0) return num(alvo.dn, 0);
    if (alvo.famInst == null) return null;
    var K = dep("HidKit", "./hidkit.js"), N = dep("HidNormas", "./hidnormas.js");
    var fi = arr(estado && estado.familias).filter(function (f) { return String(f.id) === String(alvo.famInst); })[0];
    if (!K || !N || !fi || !K.tipoDaFamilia || !N.consulta) return null;
    var ap = null; try { ap = K.tipoDaFamilia(fi.famId, fi.tipoId); if (ap && K.aparelhoNorma) ap = K.aparelhoNorma(ap); } catch (e) { ap = null; }
    /* família de aparelho SEM kit (o kit é do traçado automático): só o nome do aparelho na norma, para o DN do traço — a ducha elétrica (Tabela A.1 da 5626:1998, "chuveiro elétrico") */
    if (!ap) ap = { "hid-ducha-eletrica": "chuveiro_eletrico" }[fi.famId] || null;
    /* ⚠ MICTÓRIO (15/12/2026, print do Rogério: o traço saía DN 100): a NBR 8160 não tem a linha "mictorio" — tem uma por tipo de descarga
       (válvula, caixa, automática, calha). Sem isto a consulta voltava vazia e o tubo ficava no DN da ferramenta. O mesmo HidES.mictorioDe do cálculo. */
    if (ap === "mictorio" && sistema === "esgoto") { var HE = dep("HidES", "./hides.js"); try { var md = HE && HE.mictorioDe ? HE.mictorioDe(fi.inst) : null; if (md) ap = md.aparelho; } catch (eM) {} }
    if (!ap) return null;
    var chaves = sistema === "esgoto" ? ["es.aparelhos"] : (sisAgua(sistema) ? ["af.aparelhos.dn_min", "af.aparelhos.dn_min_fabricante", "af.aparelhos"] : []);
    for (var i = 0; i < chaves.length; i++) {
      var c = null; try { c = N.consulta(chaves[i], { aparelho: ap }, "dn_min"); } catch (e2) { c = null; }
      if (c && c.ok && num(c.valor, 0) > 0) return num(c.valor, 0);
    }
    return null;
  }

  /* --------------------------------------------------------------- nível do ponto (água) */
  function nivelPonto(yTrab, yPonto) {
    return Math.abs(num(yTrab, 0) - num(yPonto, 0)) < LIMIAR_DEGRAU ? num(yPonto, 0) : num(yTrab, 0);
  }

  /* --------------------------------------------------------------- conferência de colisão da rota direta
     Só o que a rota PODE bater dentro da parede: outro tubo (de qualquer sistema) e o volume de louça/equipamento — fora as famílias dos dois
     pontos (a chegada no ponto é dela). Parede não conta: a rota corre embutida por construção. */
  function colide(estado, famAval, segs, dn, ignorarTrechos, ignorarFam) {
    var I = BI(), H = HR(), G = H && H._int, r = num(dn, 25) / 2000, motivo = null;   // hid:ok raio = DN/2000 (mm → m)
    var ign = {}; arr(ignorarTrechos).forEach(function (id) { ign[String(id)] = 1; });
    var pontas = []; segs.forEach(function (s) { pontas.push(s.a, s.b); });
    function tocaNasPontas(t) { return pontas.some(function (q) { return d3(q, t.p1) <= tol() + EPS || d3(q, t.p2) <= tol() + EPS; }); }
    if (G && G.segSeg3) arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (motivo || ign[String(t.id)] || !t.p1 || !t.p2) return;
      var rt = num(t.dn, 0) / 2000;   // hid:ok raio (mm → m)
      segs.forEach(function (s) {
        if (motivo) return;
        if (tocaNasPontas(t) && t.sistema === s.sistema) return;   /* encosta numa ponta da rota (é a ligação), não cruza */
        if (G.segSeg3(s.a, s.b, t.p1, t.p2) < r + rt - 0.002) motivo = "cruza o tubo " + txt(t.id) + " (" + txt(t.sistema).replace("_", " ") + ")";   // hid:ok 2 mm de folga de desenho
      });
    });
    var vols = []; try { vols = I && I.volumesFamilias ? I.volumesFamilias(estado, famAval) : []; } catch (eV) { vols = []; }
    var ignF = {}; arr(ignorarFam).forEach(function (id) { if (id != null) ignF[String(id)] = 1; });
    vols.forEach(function (v) {
      if (motivo || ignF[String(v.id)]) return;
      segs.forEach(function (s) {
        if (motivo) return;
        var L = d3(s.a, s.b), n = Math.max(2, Math.ceil(L / 0.01));   // hid:ok amostra a cada 1 cm
        for (var i = 1; i < n; i++) {
          var q = { x: s.a.x + (s.b.x - s.a.x) * i / n, y: s.a.y + (s.b.y - s.a.y) * i / n, z: s.a.z + (s.b.z - s.a.z) * i / n };
          var dx = q.x - v.cx, dz = q.z - v.cz, u = dx * v.ux + dz * v.uz, w = -dx * v.uz + dz * v.ux;
          if (Math.abs(u) < v.hl + r - 0.002 && Math.abs(w) < v.hw + r - 0.002 && q.y > v.y0 - r + 0.002 && q.y < v.y1 + r - 0.002) { motivo = "atravessa " + txt(v.famId || v.id); return; }   // hid:ok 2 mm de folga
        }
      });
    });
    return motivo;
  }

  /* --------------------------------------------------------------- FUROS DE PASSAGEM (27/11/2026)
     Um trecho deitado que CRUZA o eixo de uma parede em planta (de um lado ao outro dela) precisa de furo de passagem na obra: o aviso diz qual
     parede e o DN, para o projetista ver na planta. Correr DENTRO da parede (ao longo dela) não é furo. */
  function furos(estado, famAval, segs, dn) {
    var H = HR(), obs = null; try { obs = H && H.obstaculosDoBim ? H.obstaculosDoBim(estado, famAval) : null; } catch (eO) { obs = null; }
    var out = [], vistos = {};
    arr(obs && obs.paredes).forEach(function (w) {
      if (!w || !w.p1 || !w.p2) return;
      var y0 = num(w.base, 0), y1 = y0 + num(w.altura, 99);   // hid:ok parede sem altura = do piso ao teto (sem limite)
      segs.forEach(function (sg) {
        if (vistos[w.id] || Math.abs(sg.a.y - sg.b.y) > 0.01) return;   // hid:ok 1 cm: só o trecho deitado atravessa a parede
        var y = (sg.a.y + sg.b.y) / 2; if (y < y0 || y > y1) return;
        var d1 = lado(w.p1, w.p2, sg.a), d2 = lado(w.p1, w.p2, sg.b), d3_ = lado(sg.a, sg.b, w.p1), d4 = lado(sg.a, sg.b, w.p2);
        if (d1 * d2 < -1e-12 && d3_ * d4 < -1e-12) { vistos[w.id] = 1; out.push("a rota atravessa a parede " + txt(w.id) + ": furo de passagem para o tubo DN " + num(dn, 25)); }   // hid:ok tolerância numérica · DN de reserva
      });
    });
    return out;
    function lado(p, q, r) { return (q.x - p.x) * (r.z - p.z) - (q.z - p.z) * (r.x - p.x); }
  }

  /* --------------------------------------------------------------- LIGAÇÃO PELA PAREDE (água)
     A = ponto de parede do aparelho { tipo:"aparelho"|"conector", x,y,z, parede:{x,z,d}, famInst } ; B = { tipo: "meio"|"ponta"|"vertical"|
     "aparelho"|"conector", ... }. A ordem não importa na água (sem escoamento). o = { sistema, material, dn, prefixo, opTrecho(p1,p2) } */
  function ligarParede(estado, famAval, A, B, o) {
    o = o || {}; var I = BI(); if (!I) return { ok: false, erro: "motor das instalações não carregado" };
    var sis = o.sistema || A.sistema || B.sistema;
    if (!sisAgua(sis)) return { ok: false, erro: "a rota direta pela parede é da água (fria/quente)" };
    function ehPonto(p) { return p && (p.tipo === "aparelho" || p.tipo === "conector") && p.parede; }
    if (!ehPonto(A) && ehPonto(B)) { var tx = A; A = B; B = tx; }
    if (!ehPonto(A)) return { ok: false, erro: "nenhum dos dois é ponto de parede" };
    var dn = num(o.dn, 25), n = { x: A.parede.x, z: A.parede.z }, u = { x: -n.z, z: n.x }, Pa = embutido(A, dn);   // hid:ok geometria do desenho / tolerância (não é norma)
    var TS = arr(estado && estado.instalacoes && estado.instalacoes.trechos), pts = [], ign = [], extras = [], nome = "", avisos = [];
    function tr(id) { return TS.filter(function (t) { return String(t.id) === String(id); })[0] || null; }
    function caminho(lista) { var out = []; lista.forEach(function (q) { var ult = out[out.length - 1]; if (!ult || d3(ult, q) > 0.005) out.push({ x: r4(q.x), y: r6(q.y), z: r4(q.z) }); }); return out; }   // hid:ok 5 mm: ponto repetido
    var Ap = { x: A.x, y: A.y, z: A.z }, ppMeio = null;
    /* ponto ↔ ponto: toco no ponto A, (sobe/desce até a altura do trecho deitado), os vértices do meio nessa altura, a vertical no ponto B, o toco dele */
    function rotaPP(yR) {
      var l = [Ap, Pa, { x: Pa.x, y: yR, z: Pa.z }];
      ppMeio.forEach(function (q) { l.push({ x: q.x, y: yR, z: q.z }); });
      l.push({ x: Pb.x, y: yR, z: Pb.z }, { x: Pb.x, y: B.y, z: Pb.z }, { x: B.x, y: B.y, z: B.z });
      return caminho(l);
    }

    if (B.tipo === "meio" || B.tipo === "ponta") {
      var T = tr(B.trecho); if (!T) return { ok: false, erro: "não achei o tubo " + txt(B.trecho) };
      if (T.sistema !== sis) return { ok: false, erro: "o tubo " + T.id + " é de outro sistema" };
      var d = unit(T.p2.x - T.p1.x, T.p2.z - T.p1.z); if (!d || Math.abs(T.p1.y - T.p2.y) > 0.01) return { ok: false, erro: "o tubo " + T.id + " não é deitado" };   // hid:ok 1 cm: tubo de água deitado
      /* a PONTA de um tubo que está NA linha embutida (o toco de outro ponto desta parede, um ramal que chega de frente): a rota corre pela parede até ela */
      if (B.tipo === "ponta" && Math.abs(d.x * n.x + d.z * n.z) > 0.05) {   // hid:ok geometria do desenho / tolerância (não é norma)
        var Pp = d3({ x: B.x, y: B.y, z: B.z }, T.p1) <= d3({ x: B.x, y: B.y, z: B.z }, T.p2) ? T.p1 : T.p2, oP = (Pp.x - Pa.x) * n.x + (Pp.z - Pa.z) * n.z;
        if (Math.abs(oP) > ALINHADO) return { ok: false, erro: "o tubo " + T.id + " não corre ao longo da parede do ponto e a ponta dele está fora da parede" };
        var Lp = { x: r4(Pa.x + n.x * oP), z: r4(Pa.z + n.z * oP) };
        pts = caminho([Ap, { x: Lp.x, y: A.y, z: Lp.z }, { x: Lp.x, y: Pp.y, z: Lp.z }, { x: Pp.x, y: Pp.y, z: Pp.z }]);
        ign.push(T.id); nome = "pela parede até a ponta do tubo " + T.id;
        return fechar();
      }
      if (Math.abs(d.x * n.x + d.z * n.z) > 0.05) return { ok: false, erro: "o tubo " + T.id + " não corre ao longo da parede do ponto" };   // hid:ok ~3°
      var yT = T.p1.y, off = (T.p1.x - Pa.x) * n.x + (T.p1.z - Pa.z) * n.z;   /* quanto o tubo está além (+) ou aquém (−) da linha embutida */
      if (Math.abs(off) > PERTO_LINHA) return { ok: false, erro: "o tubo " + T.id + " está longe da parede do ponto (" + Math.round(Math.abs(off) * 100) + " cm)" };
      var linha = Math.abs(off) <= ALINHADO && Pa.e + off > 0.01 ? { x: r4(Pa.x + n.x * off), z: r4(Pa.z + n.z * off) } : { x: Pa.x, z: Pa.z };   // hid:ok o toco nunca menor que 1 cm
      /* o pé da perpendicular no tubo (o tê): o ponto do tubo na direção do ponto; fora do tubo → a ponta mais perto (o tubo cresce até lá) */
      var s = (linha.x - T.p1.x) * d.x + (linha.z - T.p1.z) * d.z, X = null, ponta = null;
      if (B.tipo === "ponta") ponta = d3({ x: B.x, y: B.y, z: B.z }, T.p1) <= d3({ x: B.x, y: B.y, z: B.z }, T.p2) ? T.p1 : T.p2;
      else if (s > FOLGA_PONTA && s < d.L - FOLGA_PONTA) X = { x: r4(T.p1.x + d.x * s), y: yT, z: r4(T.p1.z + d.z * s) };
      else ponta = s <= FOLGA_PONTA ? T.p1 : T.p2;
      var Lin = { x: linha.x, y: A.y, z: linha.z }, Lt = { x: linha.x, y: yT, z: linha.z };
      if (X) {
        /* o tê no tubo, bem acima/abaixo do ponto: toco no ponto, vertical embutida até o tubo; se o tubo está fora da linha, o trecho curto a 90° */
        pts = caminho([Ap, Lin, Lt].concat(hz(Lt, X) > 0.005 ? [X] : []));   // hid:ok 5 mm
        if (hz(Lt, X) <= 0.005) pts[pts.length - 1] = { x: X.x, y: r6(yT), z: X.z };   // hid:ok geometria do desenho / tolerância (não é norma)
        extras = I.dividirTrecho ? I.dividirTrecho(estado, T.id, pts[pts.length - 1]) : [];
        nome = "pela parede: tê no tubo " + T.id + " e descida embutida até o ponto";
      } else {
        /* o tubo acaba antes do ponto: ele cresce pela parede (mesma cota) até a vertical do ponto */
        var E = { x: ponta.x, y: ponta.y, z: ponta.z }, oE = (E.x - linha.x) * n.x + (E.z - linha.z) * n.z;
        /* a ponta fora da linha embutida: a quina na linha, em frente à ponta (a 90°) */
        var quina = Math.abs(oE) <= ALINHADO ? null : { x: r4(E.x - n.x * oE), y: yT, z: r4(E.z - n.z * oE) };
        pts = caminho([Ap, Lin, Lt].concat(quina ? [quina] : []).concat([E]));
        ign.push(T.id);
        nome = "pela parede: o tubo " + T.id + " continua até a descida do ponto";
      }
      ign.push(T.id);
    } else if (B.tipo === "vertical") {
      var V = tr(B.trecho); if (!V) return { ok: false, erro: "não achei a coluna " + txt(B.trecho) };
      var y0 = Math.min(V.p1.y, V.p2.y), y1 = Math.max(V.p1.y, V.p2.y), yL = A.y;
      if (!(yL > y0 + FOLGA_PONTA && yL < y1 - FOLGA_PONTA)) return { ok: false, erro: "a coluna " + V.id + " não passa na altura do ponto" };
      var w = { x: V.p1.x - Pa.x, z: V.p1.z - Pa.z }, on = w.x * n.x + w.z * n.z, ou = w.x * u.x + w.z * u.z;
      if (Math.abs(on) > PERTO_LINHA) return { ok: false, erro: "a coluna " + V.id + " está longe da parede do ponto" };
      var Pv = { x: V.p1.x, y: yL, z: V.p1.z };
      if (Math.abs(on) <= ALINHADO && Pa.e + on > 0.01) pts = caminho([Ap, { x: r4(Pa.x + n.x * on), y: yL, z: r4(Pa.z + n.z * on) }, Pv]);   // hid:ok o toco nunca menor que 1 cm
      else { var Q = { x: r4(Pa.x + u.x * ou), y: yL, z: r4(Pa.z + u.z * ou) }; pts = caminho([Ap, Pa, Q, Pv]); }
      if (Math.abs(ou) < 0.005 && Math.abs(on) <= ALINHADO) return { ok: false, erro: "a coluna está no próprio ponto" };   // hid:ok
      ign.push(V.id);
      nome = "pela parede até a coluna " + V.id + " (tê na coluna)";
    } else if (ehPonto(B)) {
      var nB = { x: B.parede.x, z: B.parede.z }, Pb = embutido(B, dn), cosN = n.x * nB.x + n.z * nB.z;
      var yH = nivelPonto(A.y, B.y), mesma = cosN > 0.99 && Math.abs((Pb.x - Pa.x) * n.x + (Pb.z - Pa.z) * n.z) <= ALINHADO;   // hid:ok paralelas
      if (mesma) {
        ppMeio = [];
        nome = "pela parede: corre embutido e sobe/desce no ponto de destino";
        void yH;
      } else if (cosN < -0.99) {   // hid:ok paralelas, de frente uma para a outra
        /* 27/11/2026 — AS DUAS FACES DA MESMA PAREDE (banheiro de costas para a cozinha, lavatório × pia): a rota corre embutida até a frente do
           outro ponto e ATRAVESSA a parede a 90° (furo de passagem), na altura do ponto de origem; depois sobe/desce embutida até o destino. */
        var sep = (Pb.x - Pa.x) * n.x + (Pb.z - Pa.z) * n.z;
        if (!(sep > -ALINHADO) || sep > PERTO_LINHA) return { ok: false, erro: "os pontos estão em paredes paralelas que não são as duas faces da mesma parede (" + Math.round(Math.abs(sep) * 100) + " cm)" };
        var ouB = (Pb.x - Pa.x) * u.x + (Pb.z - Pa.z) * u.z, Qf = { x: r4(Pa.x + u.x * ouB), y: A.y, z: r4(Pa.z + u.z * ouB) };
        ppMeio = [Qf];
        nome = "pela parede até a frente do ponto, atravessa a parede (furo de passagem) e sobe/desce embutido";
      } else if (cosN < 0.99) {   // hid:ok não paralelas
        /* paredes do canto (90°) ou em ângulo (27/11/2026: a 45°): o encontro das duas linhas embutidas. A virada no canto precisa de conexão de
           catálogo — joelho de 90° ou de 45° (as de água do PVC soldável); outro ângulo de parede não tem peça e a rota é recusada com o ângulo. */
        var uB = { x: -nB.z, z: nB.x }, den = u.x * uB.z - u.z * uB.x; if (Math.abs(den) < EPS) return { ok: false, erro: "paredes paralelas fora de linha" };
        var t0 = ((Pb.x - Pa.x) * uB.z - (Pb.z - Pa.z) * uB.x) / den, Cq = { x: r4(Pa.x + u.x * t0), y: A.y, z: r4(Pa.z + u.z * t0) };
        if (Math.abs(t0) > 8 || hz(Cq, Pb) > 8) return { ok: false, erro: "o canto entre as paredes fica longe" };   // hid:ok 8 m de alcance
        var dIda = unit(Cq.x - Pa.x, Cq.z - Pa.z), dVolta = unit(Pb.x - Cq.x, Pb.z - Cq.z);
        if (dIda && dVolta) {
          var cosV = dIda.x * dVolta.x + dIda.z * dVolta.z, angV = Math.round(Math.acos(Math.max(-1, Math.min(1, cosV))) * 180 / Math.PI);   // hid:ok rad → graus
          if (!(Math.abs(cosV) < 0.05 || Math.abs(cosV - Math.SQRT1_2) < 0.05)) return { ok: false, erro: "no encontro das paredes a rota viraria " + angV + "°: só há joelho de 90° e de 45° (desenhe à mão)" };   // hid:ok ~3°: 90° ou 45°
          if (Math.abs(cosV - Math.SQRT1_2) < 0.05) avisos.push("as paredes se encontram em ângulo: a virada no canto é um joelho de 45°");   // hid:ok ~3°
        }
        ppMeio = [Cq];
        nome = "pela parede até o canto e pela outra parede até o ponto";
      } else return { ok: false, erro: "os pontos estão em paredes paralelas fora de linha" };
      /* 27/11/2026 — ÁGUA QUENTE × ÁGUA FRIA NA MESMA FAIXA: a rota corre na altura do ponto de origem; se ali ela bate num tubo (a água fria do
         mesmo aparelho, que corre na mesma parede), o trecho deitado passa ACIMA ou ABAIXO dele — subindo/descendo embutido no ponto de origem —
         com o afastamento de dois raios + a folga entre tubos do traçado automático (HidRota GEO.folga). Até 3 passos para cada lado. */
      var GH = HR() && HR().GEO, passo = r4(num(dn, 25) / 1000 + num(GH && GH.folga, 0.03)), yRs = [A.y];   // hid:ok raio = DN/2000 × 2 · folga de reserva = a do HidRota
      for (var kD = 1; kD <= 3; kD++) yRs.push(A.y + passo * kD, A.y - passo * kD);   // hid:ok até 3 passos
      var escolhido = null;
      for (var iY = 0; iY < yRs.length && !escolhido; iY++) {
        var cand = rotaPP(yRs[iY]); if (iY === 0) pts = cand;
        var sgC = []; for (var jC = 1; jC < cand.length; jC++) sgC.push({ a: cand[jC - 1], b: cand[jC], sistema: sis });
        var curtoC = sgC.some(function (sg, k) { return k > 0 && k < sgC.length - 1 && d3(sg.a, sg.b) < tol() + 0.005; });   // hid:ok o mesmo limite do fechar()
        if (!curtoC && !colide(estado, famAval, sgC.slice(1), dn, ign, [A.famInst, B.famInst])) escolhido = { pts: cand, y: yRs[iY] };
      }
      if (escolhido) {
        pts = escolhido.pts;
        if (Math.abs(escolhido.y - A.y) > 0.001) avisos.push("na altura do ponto a rota bateria noutro tubo: o trecho deitado passa " + Math.round(Math.abs(escolhido.y - A.y) * 100) + " cm " + (escolhido.y > A.y ? "acima" : "abaixo") + " (sobe/desce embutido no ponto de origem)");   // hid:ok m → cm
      }
    } else return { ok: false, erro: "destino sem ligação direta pela parede" };

    return fechar();
    function fechar() {
    if (pts.length < 2) return { ok: false, erro: "pontos coincidentes" };
    var segs = []; for (var i = 1; i < pts.length; i++) segs.push({ a: pts[i - 1], b: pts[i], sistema: sis });
    /* ⚠ nenhum trecho menor que o nó do biminst (2 cm) entre duas conexões: vira cruzeta / joelho colado (o defeito 1 da bancada) */
    var curto = segs.filter(function (s, k) { return k > 0 && k < segs.length - 1 && d3(s.a, s.b) < tol() + 0.005; })[0];   // hid:ok
    if (curto) return { ok: false, erro: "a rota direta teria um trecho de " + Math.round(d3(curto.a, curto.b) * 1000) + " mm entre duas conexões" };
    var famIgn = [A.famInst, B.famInst];
    var bate = colide(estado, famAval, segs.slice(1), dn, ign, famIgn);   /* o 1º trecho é o toco do próprio ponto */
    if (bate) return { ok: false, erro: "a rota pela parede " + bate };
    furos(estado, famAval, segs, dn).forEach(function (f) { avisos.push(f); });
    var ops = [], seq = 0, pref = txt(o.prefixo || ("mao" + Date.now().toString(36) + "-"));   // hid:ok geometria do desenho / tolerância (não é norma)
    segs.forEach(function (s) {
      var op = o.opTrecho ? o.opTrecho(s.a, s.b) : { op: "trecho", sistema: sis, material: o.material, dn: dn, p1: s.a, p2: s.b };
      op.id = pref + (++seq); ops.push(op);
    });
    var comp = segs.reduce(function (acc, s) { return acc + d3(s.a, s.b); }, 0);
    return { ok: true, ops: extras.concat(ops), comprimento: r4(comp), nome: nome, avisos: avisos, pontos: pts };
    }
  }

  /* --------------------------------------------------------------- LIGAÇÃO DE TUBO A TUBO (água, 23/12/2026)
     A ponta/o meio de um tubo ou a coluna ↔ a ponta/o meio de outro tubo ou a coluna, do mesmo sistema. É a rota que o ímã desenha tracejada: antes
     a água de tubo a tubo ficava calada e o desenho seguia clique a clique. Corre em linha reta ou em L (nas direções dos dois tubos), na altura de
     um dos dois, e sobe/desce uma vez só; ganha a de menos curvas e, no empate, a mais curta.
     ⚠ Nunca força o que não se monta: degrau ou trecho entre duas conexões menor que o mínimo, tê fora de 90°, volta por cima do próprio tubo,
     pilar, viga, vão de porta/janela, louça e outro tubo derrubam a rota, e o motivo da melhor vai para a tela. A parede atravessada só avisa o furo. */
  function minimoEntre(dn) { return Math.max(LIMIAR_DEGRAU, 3 * num(dn, 25) / 1000); }   // hid:ok geometria do desenho: 3 diâmetros entre dois joelhos (as bolsas crescem com o DN)
  function dSeg(q, a, b) {
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, L2 = dx * dx + dy * dy + dz * dz;
    var s = L2 > 0 ? Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy + (q.z - a.z) * dz) / L2)) : 0;
    return d3(q, { x: a.x + dx * s, y: a.y + dy * s, z: a.z + dz * s });
  }
  /* as caixas (em planta, giradas) que o tubo não atravessa: pilar, viga e vão de porta/janela */
  function caixasObra(estado, famAval) {
    var H = HR(), o = null, out = []; try { o = H && H.obstaculosDoBim ? H.obstaculosDoBim(estado, famAval) : null; } catch (e) { o = null; }
    function linha(nome, p1, p2, larg, y0, y1) { var u = unit(p2.x - p1.x, p2.z - p1.z); if (u) out.push({ nome: nome, x: (p1.x + p2.x) / 2, z: (p1.z + p2.z) / 2, ux: u.x, uz: u.z, hl: u.L / 2, hw: larg / 2, y0: y0, y1: y1 }); }
    arr(o && o.pilares).forEach(function (p) { var b = num(p.base, 0), g = num(p.rotY, 0); out.push({ nome: "atravessa o pilar " + txt(p.id), x: p.x, z: p.z, ux: Math.cos(g), uz: -Math.sin(g), hl: num(p.largura, 0) / 2, hw: num(p.profundidade, 0) / 2, y0: b, y1: b + num(p.altura, 0) }); });
    arr(o && o.vigas).forEach(function (v) { linha("atravessa a viga " + txt(v.id), v.p1, v.p2, num(v.largura, 0), num(v.topo, 0) - num(v.altura, 0), num(v.topo, 0)); });
    arr(o && o.aberturas).forEach(function (a) { linha("passa no vão da " + txt(a.tipo) + " " + txt(a.id), a.p1, a.p2, num(a.espessura, 0), num(a.y0, 0), num(a.y1, 0)); });
    return out;
  }
  function ligarTubos(estado, famAval, A, B, o) {
    o = o || {}; var I = BI(); if (!I || !I.dividirTrecho) return { ok: false, erro: "motor das instalações não carregado" };
    var sis = o.sistema, dn = num(o.dn, 25), TUBO = { ponta: 1, meio: 1, vertical: 1 };   // hid:ok DN de reserva
    if (!sisAgua(sis) || !A || !B || !TUBO[A.tipo] || !TUBO[B.tipo]) return { ok: false, erro: "a ligação de tubo a tubo é da água (fria/quente)" };
    var TS = arr(estado && estado.instalacoes && estado.instalacoes.trechos);
    function tr(id) { return TS.filter(function (t) { return String(t.id) === String(id); })[0] || null; }
    /* a ponta: { t, tipo, y, x, z, y0, y1 (coluna), u (direção em planta), T (tubo) } */
    function lado(p) {
      var t = tr(p.trecho); if (!t) return { erro: "não achei o tubo " + txt(p.trecho) };
      if (t.sistema !== sis) return { erro: "o tubo " + txt(t.id) + " é de outro sistema" };
      var u = hz(t.p1, t.p2) > tol() ? unit(t.p2.x - t.p1.x, t.p2.z - t.p1.z) : null, q = { tipo: p.tipo, T: t, u: u, x: p.x, y: num(p.y, t.p1.y), z: p.z };
      if (p.tipo === "ponta") { var e = d3(q, t.p1) <= d3(q, t.p2) ? t.p1 : t.p2; q.x = e.x; q.y = e.y; q.z = e.z; q.outra = e === t.p1 ? t.p2 : t.p1; }
      else if (!u) { q.tipo = "coluna"; q.x = t.p1.x; q.z = t.p1.z; q.y0 = Math.min(t.p1.y, t.p2.y) + FOLGA_PONTA; q.y1 = Math.max(t.p1.y, t.p2.y) - FOLGA_PONTA; }
      else { var s = ((p.x - t.p1.x) * u.x + (p.z - t.p1.z) * u.z) / u.L; s = Math.max(0, Math.min(1, s)); q.x = t.p1.x + (t.p2.x - t.p1.x) * s; q.y = t.p1.y + (t.p2.y - t.p1.y) * s; q.z = t.p1.z + (t.p2.z - t.p1.z) * s; }
      return q;
    }
    var a = lado(A), b = lado(B); if (a.erro || b.erro) return { ok: false, erro: a.erro || b.erro };
    if (a.T === b.T) return { ok: false, erro: "os dois pontos são do mesmo tubo" };
    /* as alturas em que o trecho deitado pode correr: a de cada ponta; a coluna aceita qualquer uma dentro dela */
    function serve(q, y) { return q.tipo !== "coluna" || (y >= q.y0 && y <= q.y1); }
    var ys = []; [a, b].forEach(function (q) { if (q.tipo !== "coluna" && serve(a, q.y) && serve(b, q.y)) ys.push(q.y); });
    if (a.tipo === "coluna" && b.tipo === "coluna") { var y2 = Math.max(a.y0, b.y0, Math.min(a.y1, b.y1, a.y)); if (serve(a, y2) && serve(b, y2)) ys.push(y2); }
    if (!ys.length) return { ok: false, erro: "a coluna não passa na altura do tubo (" + [a, b].map(function (q) { return txt(q.T.id) + (q.tipo === "coluna" ? " vai de " + cm(q.y0) + " a " + cm(q.y1) : " está a " + cm(q.y)); }).join("; ") + ")" };
    var minE = minimoEntre(dn), dy = a.tipo === "coluna" || b.tipo === "coluna" ? 0 : Math.abs(a.y - b.y);
    if (dy > 0.005 && dy < minE) return { ok: false, erro: "os tubos estão quase na mesma altura (" + txt(a.T.id) + " a " + cm(a.y) + " e " + txt(b.T.id) + " a " + cm(b.y) + "): não cabem dois joelhos em " + cm(dy) + ". Iguale as alturas ou deixe " + cm(minE) + " ou mais entre elas" };   // hid:ok 5 mm: mesma altura
    /* as direções possíveis do L: as dos dois tubos; duas colunas usam a reta entre elas e os eixos da planta */
    var eixos = [a.u, b.u].filter(Boolean); if (!eixos.length) eixos.push({ x: 1, z: 0 });
    var dx = b.x - a.x, dz = b.z - a.z, plantas = [[]];
    eixos.forEach(function (u) { var p = dx * u.x + dz * u.z; plantas.push([{ x: a.x + u.x * p, z: a.z + u.z * p }], [{ x: b.x - u.x * p, z: b.z - u.z * p }]); });
    var obra = null, melhor = null, erro = null, vistos = {}, cands = [];
    ys.forEach(function (y, iy) { plantas.forEach(function (m) {
      var pts = [], k; [{ x: a.x, y: a.tipo === "coluna" ? y : a.y, z: a.z }, { x: a.x, y: y, z: a.z }].concat(m.map(function (q) { return { x: q.x, y: y, z: q.z }; }), [{ x: b.x, y: y, z: b.z }, { x: b.x, y: b.tipo === "coluna" ? y : b.y, z: b.z }])
        .forEach(function (q) { var u0 = pts[pts.length - 1]; q = { x: r4(q.x), y: r6(q.y), z: r4(q.z) }; if (!u0 || d3(u0, q) > 0.005) pts.push(q); });   // hid:ok 5 mm: ponto repetido
      if (pts.length < 2) return;
      k = JSON.stringify(pts); if (vistos[k]) return; vistos[k] = 1;
      var comp = 0; for (var i = 1; i < pts.length; i++) comp += d3(pts[i - 1], pts[i]);
      cands.push({ pts: pts, comp: comp, iy: iy });
    }); });
    if (!cands.length) return { ok: false, erro: "os dois tubos já se tocam nesse ponto" };
    cands.sort(function (p, q) { return p.pts.length - q.pts.length || (Math.abs(p.comp - q.comp) > 0.01 ? p.comp - q.comp : p.iy - q.iy); });   // hid:ok 1 cm: empate de comprimento
    for (var ic = 0; ic < cands.length && !melhor; ic++) {
      var ruim = reprova(cands[ic].pts); if (!ruim) melhor = cands[ic]; else if (!erro || (erro.forma && !ruim.forma)) erro = ruim;   /* o motivo que ajuda é o do obstáculo, não o da forma que nem se monta */
    }
    if (!melhor) return { ok: false, erro: "a ligação do tubo " + txt(a.T.id) + " ao " + txt(b.T.id) + " " + erro.txt };
    var segs = trechos(melhor.pts), avisos = furos(estado, famAval, segs, dn), ops = [], seq = 0, pref = txt(o.prefixo || ("mao" + Date.now().toString(36) + "-"));   // hid:ok base do identificador
    [[a, melhor.pts[0]], [b, melhor.pts[melhor.pts.length - 1]]].forEach(function (q) { if (q[0].tipo !== "ponta") ops = ops.concat(I.dividirTrecho(estado, q[0].T.id, q[1])); });
    segs.forEach(function (s) { var op = o.opTrecho ? o.opTrecho(s.a, s.b) : { op: "trecho", sistema: sis, material: o.material, dn: dn, p1: s.a, p2: s.b }; op.id = pref + (++seq); ops.push(op); });
    var como = { ponta: "à ponta do tubo ", meio: "ao tubo ", coluna: "à coluna " }[b.tipo] + txt(b.T.id) + (b.tipo === "ponta" ? "" : " (tê)");
    return { ok: true, ops: ops, comprimento: r4(melhor.comp), nome: "direto " + como + (dy > 0.005 ? ", " + (b.y > a.y ? "subindo " : "descendo ") + cm(dy) : ""), avisos: avisos, pontos: melhor.pts };   // hid:ok 5 mm: mesma altura

    function cm(v) { return (Math.round(v * 1000) / 10).toString().replace(".", ",") + " cm"; }   // hid:ok m → cm com 1 casa
    function trechos(pts) { var l = []; for (var i = 1; i < pts.length; i++) l.push({ a: pts[i - 1], b: pts[i], sistema: sis }); return l; }
    /* o encontro do trecho com o tubo existente: no meio/coluna só o tê (90°); na ponta, reto, 45° ou 90° e nunca voltando sobre o tubo */
    function encontro(q, s, saindo) {
      var P = saindo ? s.a : s.b, Q = saindo ? s.b : s.a, L = d3(P, Q), t1 = q.tipo === "ponta" ? q.outra : q.T.p1, t2 = q.tipo === "ponta" ? { x: q.x, y: q.y, z: q.z } : q.T.p2, Lt = d3(t1, t2);
      var c = ((Q.x - P.x) * (t2.x - t1.x) + (Q.y - P.y) * (t2.y - t1.y) + (Q.z - P.z) * (t2.z - t1.z)) / (L * Lt);
      if (q.tipo === "ponta" && c < -0.05) return "volta por cima do próprio tubo " + txt(q.T.id);   // hid:ok ~3°
      if (Math.abs(c) < 0.05 || (q.tipo === "ponta" && (c > 0.998 || Math.abs(c - Math.SQRT1_2) < 0.05))) return null;   // hid:ok ~3°: 90°, reto ou 45°
      return "não tem conexão de catálogo: o ângulo com o tubo " + txt(q.T.id) + " não é de " + (q.tipo === "ponta" ? "0, 45 ou 90°" : "90°");
    }
    function reprova(pts) {
      var sg = trechos(pts), n = sg.length, i, m, f = encontro(a, sg[0], true) || encontro(b, sg[n - 1], false); if (f) return { txt: f, forma: true };
      for (i = 0; i < n; i++) {
        var reto = n === 1 && a.tipo === "ponta" && b.tipo === "ponta";   /* emenda reta de duas pontas: luva, sem par de joelhos */
        if (!reto && d3(sg[i].a, sg[i].b) < minE) return { txt: "teria um trecho de " + cm(d3(sg[i].a, sg[i].b)) + " entre duas conexões (mínimo " + cm(minE) + ")", forma: true };
        if (i) { var va = sg[i - 1], vb = sg[i], ca = ((va.b.x - va.a.x) * (vb.b.x - vb.a.x) + (va.b.y - va.a.y) * (vb.b.y - vb.a.y) + (va.b.z - va.a.z) * (vb.b.z - vb.a.z)) / (d3(va.a, va.b) * d3(vb.a, vb.b));
          if (Math.abs(ca) > 0.05) return { txt: "não fecha com joelho de 90°", forma: true }; }   // hid:ok ~3°
      }
      /* sobre o próprio tubo de origem/destino, longe do encontro */
      var r = dn / 2000;   // hid:ok raio (mm → m)
      if (!obra) obra = caixasObra(estado, famAval);
      for (i = 0; i < n; i++) {
        var s = sg[i], L = d3(s.a, s.b), nn = Math.max(2, Math.ceil(L / 0.02));   // hid:ok amostra a cada 2 cm
        for (m = 0; m <= nn; m++) {
          var q = { x: s.a.x + (s.b.x - s.a.x) * m / nn, y: s.a.y + (s.b.y - s.a.y) * m / nn, z: s.a.z + (s.b.z - s.a.z) * m / nn };
          var so = [[a, pts[0]], [b, pts[n]]].filter(function (e) { var R = r + num(e[0].T.dn, 0) / 2000; return d3(q, e[1]) > R + 0.02 && dSeg(q, e[0].T.p1, e[0].T.p2) < R - 0.002; })[0];   // hid:ok raio (mm → m) · 2 cm além do encontro · 2 mm de folga
          if (so) return { txt: "passaria por dentro do próprio tubo " + txt(so[0].T.id) };
          var cx = obra.filter(function (k) { var ex = q.x - k.x, ez = q.z - k.z; return Math.abs(ex * k.ux + ez * k.uz) < k.hl + r - 0.002 && Math.abs(ez * k.ux - ex * k.uz) < k.hw + r - 0.002 && q.y > k.y0 - r + 0.002 && q.y < k.y1 + r - 0.002; })[0];   // hid:ok 2 mm de folga
          if (cx) return { txt: cx.nome };
        }
      }
      /* um canto da rota em cima da ponta de um terceiro tubo criaria uma ligação que ninguém pediu */
      for (i = 1; i < n; i++) { var enc = TS.filter(function (t) { return t !== a.T && t !== b.T && t.p1 && t.p2 && (d3(t.p1, pts[i]) <= tol() + EPS || d3(t.p2, pts[i]) <= tol() + EPS); })[0]; if (enc) return { txt: "encostaria no tubo " + txt(enc.id) }; }
      var bate = colide(estado, famAval, sg, dn, [a.T.id, b.T.id], []); return bate ? { txt: bate } : null;
    }
  }

  /* --------------------------------------------------------------- RENIVELAR o traço
     trechos = os trechos do traço em curso (do 1º clique até agora), dy = quanto subir (+) ou descer (−); fixos = os pontos que NÃO andam (o ponto
     do aparelho e o toco dele: a vertical embutida só estica/encolhe). o = { piso, cobrimento, gravidade }: com o traço sob o piso, nenhum tubo
     deitado pode passar a cobrir menos que `cobrimento` (o esgoto não sobe para dentro do contrapiso). */
  function renivelar(trechos, dy, fixos, o) {
    o = o || {}; dy = num(dy, 0); if (Math.abs(dy) < EPS) return { ops: [] };
    function fixo(q) { return arr(fixos).some(function (f) { return d3(f, q) <= 0.001; }); }   // hid:ok 1 mm
    var ops = [], erro = null;
    arr(trechos).forEach(function (t) {
      if (erro) return;
      var a = { x: t.p1.x, y: fixo(t.p1) ? t.p1.y : r6(t.p1.y + dy), z: t.p1.z }, b = { x: t.p2.x, y: fixo(t.p2) ? t.p2.y : r6(t.p2.y + dy), z: t.p2.z };
      var deitado = hz(t.p1, t.p2) > 0.005, eraVert = !deitado;   // hid:ok 5 mm
      if (deitado && (fixo(t.p1) !== fixo(t.p2))) { erro = "o trecho " + t.id + " tem uma ponta presa (no aparelho) e outra que andaria"; return; }
      if (eraVert) {
        var L0 = t.p1.y - t.p2.y, L1 = a.y - b.y;
        if (Math.abs(L1) < tol() + 0.005 && Math.abs(L0) >= tol()) { erro = "a vertical " + t.id + " ficaria com " + Math.round(Math.abs(L1) * 1000) + " mm"; return; }   // hid:ok
        if (L0 * L1 < 0) { erro = "a vertical " + t.id + " inverteria"; return; }
      }
      if (deitado && o.piso != null && o.cobrimento != null) {
        var r = num(t.dn, 50) / 2000, lim = num(o.piso, 0) - num(o.cobrimento, 0);   // hid:ok raio (mm → m)
        var acima = Math.max(a.y, b.y) + r;
        if (Math.max(t.p1.y, t.p2.y) < num(o.piso, 0) && acima > lim + 0.0005) { erro = "o tubo " + t.id + " subiria para dentro do contrapiso (cobrimento " + Math.round(num(o.cobrimento, 0) * 1000) + " mm)"; return; }   // hid:ok 0,5 mm
      }
      var nt = JSON.parse(JSON.stringify(t)); nt.op = "trecho"; nt.p1 = a; nt.p2 = b; delete nt.comprimento;
      ops.push(nt);
    });
    return erro ? { erro: erro } : { ops: ops };
  }

  /* --------------------------------------------------------------- ENTRADA DA CAIXA na altura da chegada
     → { ok, boca, y, rebaixo (m, a mais no corpo), erro } — boca = a entrada (js/hidbocas.js) já com a cota escolhida; a cota fica entre o topo
     da entrada e o fecho hídrico; o tubo que chega abaixo do fecho pede o corpo mais fundo (rebaixo, até BimInst.limiteRebaixo). */
  function entradaCaixa(estado, pk, de, dn, yChega, bocaId) {
    var H = HB(); if (!H || !pk) return { ok: false, erro: "sem catálogo de bocas" };
    var e = H.entradasLivres(estado, pk, de, dn); if (!e.ok) return { ok: false, erro: e.erro, dnDiferente: e.dnDiferente, dnBoca: e.dnBoca, semBoca: e.semBoca };
    var b = e.bocas[0]; if (bocaId != null) { var bs = e.bocas.filter(function (q) { return String(q.id) === String(bocaId); }); if (bs.length) b = bs[0]; }
    var yTop = num(b.y, 0), yMin = H.yMinEntrada(estado, pk, dn), y = Math.min(yTop, num(yChega, yTop));
    if (y >= yMin - EPS) return { ok: true, boca: copiaB(b, y), y: r6(y), rebaixo: 0 };
    var lim = Math.max(0, num(H.limiteRebaixo(pk), 0) - num(pk.rebaixo, 0)), falta = Math.ceil((yMin - y) * 200 - 1e-6) / 200;   // hid:ok o rebaixo em passos de 5 mm (corte do prolongador)
    if (falta > lim + EPS) return { ok: false, erro: "o tubo chega " + Math.round((yMin - y) * 1000) + " mm abaixo do fecho hídrico da " + txt(pk.id) + (lim > EPS ? " e o prolongador de catálogo só desce " + Math.round(lim * 1000) + " mm" : " e ela não tem prolongador no catálogo"), falta: yMin - y };
    var bb = copiaB(b, y); bb.dRebaixo = falta;
    return { ok: true, boca: bb, y: r6(y), rebaixo: r4(falta) };
  }
  function copiaB(b, y) { var c = JSON.parse(JSON.stringify(b)); c.y = r6(y); return c; }

  /* --------------------------------------------------------------- CANTO DO RAMAL → CORPO DO TUBO A JUSANTE (27/11/2026)
     Esgoto terminando no NÓ em que dois tubos já se encontram (o canto de um ramal): o nó virava um TÊ sem dois tubos alinhados (o verificador
     avisa "tê assumido") e, no Ligar A → B, até cruzeta. O certo é a derivação entrar no corpo do tubo que SAI do canto (a jusante), logo depois
     da bolsa da conexão, onde a ferramenta já põe a junção a 45° a favor do fluxo. → alvo { tipo: "meio", trecho, x, y, z, dn, doCanto: true } ou null
     (ponta livre, tubo a jusante vertical ou curto: fica como está). */
  var DESLOC_CANTO = 0.20;   // hid:ok 20 cm do nó: a bolsa da conexão do canto + a folga até a junção (geometria, o mesmo da perna lateral do HidLigar)
  function cantoParaMeio(estado, alvo, sistema, de) {
    if (!alvo || alvo.tipo !== "ponta" || alvo.trecho == null) return null;
    var tr = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t && t.p1 && t.p2 && (!sistema || t.sistema === sistema); });
    var no = { x: num(alvo.x, 0), y: num(alvo.y, 0), z: num(alvo.z, 0) }, juntos = tr.filter(function (t) { return d3(t.p1, no) <= tol() || d3(t.p2, no) <= tol(); });
    if (juntos.length !== 2) return null;
    function ponta(t) { var a = d3(t.p1, no) <= tol() ? t.p1 : t.p2; return { no: a, outra: a === t.p1 ? t.p2 : t.p1 }; }
    var sai = juntos.filter(function (t) { var q = ponta(t); return q.outra.y <= q.no.y + EPS; }), chega = juntos.filter(function (t) { return sai.indexOf(t) < 0; });
    if (sai.length !== 1 || chega.length !== 1) { sai = juntos.filter(function (t) { var q = ponta(t); return q.outra.y <= q.no.y + EPS; }).slice(0, 1); chega = juntos.filter(function (t) { return t !== sai[0]; }); }
    function no2(t, longe) {   /* o ponto a DESLOC_CANTO do canto, no tubo t (deitado e comprido o bastante) */
      if (!t || hz(t.p1, t.p2) <= 0.005) return null;   // hid:ok 5 mm: deitado
      var q = ponta(t), L = d3(q.no, q.outra); if (L < 2 * DESLOC_CANTO) return null;
      var u = DESLOC_CANTO / L;
      return { tipo: "meio", trecho: t.id, dn: t.dn, doCanto: true, lado: longe, x: r6(q.no.x + (q.outra.x - q.no.x) * u), y: r6(q.no.y + (q.outra.y - q.no.y) * u), z: r6(q.no.z + (q.outra.z - q.no.z) * u) };
    }
    /* o traço que vem de  até o ponto não pode cruzar o OUTRO tubo do canto em planta (senão: o tubo a montante, do lado de quem chega) */
    function cruza(pt, outro) {
      if (!de || !outro) return false;
      var a = de, b = pt, c = outro.p1, d = outro.p2;
      function o(p, q, r) { return (q.x - p.x) * (r.z - p.z) - (q.z - p.z) * (r.x - p.x); }
      var d1 = o(c, d, a), d2 = o(c, d, b), d3_ = o(a, b, c), d4 = o(a, b, d);
      return ((d1 > 1e-9 && d2 < -1e-9) || (d1 < -1e-9 && d2 > 1e-9)) && ((d3_ > 1e-9 && d4 < -1e-9) || (d3_ < -1e-9 && d4 > 1e-9));   // hid:ok tolerância numérica da interseção
    }
    var jus = no2(sai[0], "jusante"), mon = no2(chega[0], "montante");
    if (jus && !cruza(jus, chega[0])) return jus;
    if (mon && !cruza(mon, sai[0])) return mon;
    return jus || mon || null;
  }
  /* O TUBO CLICADO MANDA (23/12/2026): "apertei PI e saí desenhando" — com a ferramenta no automático, o 1º clique em cima de um tubo dá ao traço o
     sistema, o material, o DN e a classe DELE. Antes a busca só enxergava o sistema já escolhido na lista: o clique no esgoto com a ferramenta em água fria
     era ponto solto, e o traço de água saía sempre no DN da ferramenta. O DN escolhido ANTES do clique (dnEsc) vence, se o material do tubo o tem.
     → { sistema, material, dn, pn, classe, iso, trecho, aviso } | null (o alvo não é tubo nem peça, ou o sistema não é o de tubo) */
  function sistemasTubo() {
    var S = BI() ? BI().SISTEMAS : {};
    return Object.keys(S).filter(function (k) { return !/^(eletrica|ar|bandeja)$/.test(S[k].grupo); });
  }
  function herdar(est, alvo, sistemaAlvo, c, dnEsc) {
    var I = BI(); if (!I || !alvo || !c) return null;
    var ins = (est && est.instalacoes) || {}, t = null, sis = sistemaAlvo || null;
    if (/^(ponta|meio|vertical)$/.test(alvo.tipo) && alvo.trecho != null) t = arr(ins.trechos).filter(function (x) { return String(x.id) === String(alvo.trecho); })[0] || null;
    if (t) sis = t.sistema;
    else if (alvo.tipo === "peca") { var k = arr(ins.pecas).filter(function (x) { return String(x.id) === String(alvo.id); })[0]; if (k) sis = k.sistema; }
    var S = sis ? I.SISTEMAS[sis] : null; if (!S || sistemasTubo().indexOf(sis) < 0) return null;
    var mat = t && I.MATERIAIS[t.material] ? t.material : (S.materiais.indexOf(c.material) >= 0 ? c.material : S.material), M = I.MATERIAIS[mat], dns = arr(M.dns), aviso = "";
    var dn = t ? Number(t.dn) || c.dn : (mat === c.material ? c.dn : M.dn);
    if (dnEsc > 0 && dnEsc !== dn) {
      if (dns.indexOf(dnEsc) >= 0) dn = dnEsc;
      else aviso = "O DN " + dnEsc + " não existe em " + M.nome + ": ficou o DN " + dn + (t ? " do tubo." : ".");
    }
    var mesmo = mat === c.material;
    return { sistema: sis, material: mat, dn: dn, trecho: t ? t.id : null, aviso: aviso,
             pn: t && t.pn ? t.pn : (mesmo ? c.pn : M.pn || ""), classe: t && t.classe ? t.classe : (mesmo ? c.classe : M.classe || ""), iso: t && t.iso ? t.iso : (mesmo ? c.iso : M.iso || "") };
  }

  var HidMao = { VERSAO: 1, sistemasTubo: sistemasTubo, herdar: herdar, LIMIAR_DEGRAU: LIMIAR_DEGRAU, dnDoPonto: dnDoPonto, nivelPonto: nivelPonto, ligarParede: ligarParede, ligarTubos: ligarTubos, furos: furos, renivelar: renivelar, entradaCaixa: entradaCaixa, cantoParaMeio: cantoParaMeio, DESLOC_CANTO: DESLOC_CANTO, _int: { colide: colide, embutido: embutido } };
  global.HidMao = HidMao;
  if (typeof module !== "undefined" && module.exports) module.exports = HidMao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
