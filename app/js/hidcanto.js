/* =====================================================================
 * hidcanto.js — APARAR, ESTENDER E PUXAR TUBO (motor puro, ES5, Node-testável; 22/12/2026). Global: HidCanto.
 *
 * Pedido de 22/12/2026: "quero ligar um tubo ao outro: clico num, clico no outro, aparece a linha tracejada até o encontro e ele cria o joelho; se os
 * diâmetros são diferentes, joelho com redução; se um dos tubos continua descendo, tê"; "não quero que toda vez que eu aumentar o comprimento do tubo ele
 * crie uma luva". O "Aparar para canto" e o "Aparar/estender vários" da fita só conheciam parede e viga: com tubo não acontecia nada.
 *
 *   ligar(estado, idA, idB, o)       leva os dois eixos até o encontro. o.modo:
 *       "canto" (padrão)             os DOIS vão até o ponto;
 *       "estender"                   só o A anda, o B é a referência e fica parado.
 *     Quem PASSA do ponto não é cortado: é partido ali e o nó vira tê. Sobra de até SOBRA_MAX com a ponta solta é aparada (vira joelho).
 *     ESGOTO E PLUVIAL deitados: a chegada a 90° vira 45° a favor do fluxo (junção no meio do tubo, dois joelhos de 45° no canto) — tê reto e joelho de 90°
 *     deitados não existem na NBR 8160. Se o escoamento não fecha (dois chegando, sem saída), recusa e diz.
 *     Nada se solta calado: a ligação que tiraria um registro, aparelho ou tubo do lugar é recusada com o nome dele.
 *     As conexões NÃO são criadas aqui: a rede (biminst.js) deduz o joelho, a redução ou o tê dos tubos que chegam no nó.
 *   esticar(estado, id, ponta, comp) a ponta solta anda no PRÓPRIO eixo: é o mesmo tubo, mais comprido ou mais curto. Nenhuma peça.
 *   noEixo(longe, perto, P)          P continua o tubo longe→perto? (até ANG_MESMO graus) → o ponto já em cima do eixo | null.
 *
 * PARALELOS desencontrados ganham um trecho de ligação (água no esquadro; esgoto a 45°); o clicado primeiro fica parado.
 * Devolve { ok, ops, mensagem, avisos, ids, estado, ponto, conexoes, previa:[{a,b}] } | { ok:false, motivo }. As ops vão num lote só (um Ctrl+Z).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HE() { return dep("HidEditar", "./hideditar.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok o biminst grava x e z com 4 casas (0,1 mm)
  function r6(v) { return Math.round(v * 1e6) / 1e6; }       // hid:ok e a cota com 6
  function rp(p) { return { x: r4(p.x), y: r6(p.y), z: r4(p.z) }; }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
  function mais(a, u, s) { return { x: a.x + u.x * s, y: a.y + u.y * s, z: a.z + u.z * s }; }
  function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function d3(a, b) { return len(sub(a, b)); }
  function tirarId(id) { return String(id == null ? "" : id).replace(/^edit:/, ""); }
  function cm(v) { return String(Math.round(Math.abs(v) * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa
  function pct(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }            // hid:ok % com 2 casas
  function recusa(m) { return { ok: false, motivo: m, ops: [], avisos: [], ids: [], conexoes: [], previa: [] }; }

  /* GEOMETRIA DE DESENHO (não é norma) */
  var SOBRA_MAX = 0.10;      // hid:ok sobra de até 10 cm além do canto, com a ponta solta, é aparada em vez de virar tê
  var DESENCONTRO_MAX = 1.0; // hid:ok eixos que não se cruzam (profundidades diferentes): até 1 m um tubo todo solto anda para alinhar
  var DEGRAU = 0.10;         // hid:ok dois tubos deitados em alturas diferentes: acima de 10 cm a ligação é um tubo vertical
  var DESVIO_MAX = 0.03;     // hid:ok tubo já ligado: a ponta pode sair do eixo até 3 cm por metro para fechar o encontro
  var SEN_PARALELO = 0.26;   // hid:ok menos de ~15° entre os eixos: não há canto
  var ANG_MESMO = 3;         // hid:ok até 3° de diferença, quem continua a ponta quer o MESMO tubo mais comprido
  var COMP_MIN = 0.05;       // hid:ok menor pedaço de tubo que sobra (o mesmo do Dividir)
  var CAMPOS = ["junta", "peca", "partido"];
  var VERTICAL_MAX = 4;      // hid:ok tubo vertical entre dois deitados: até 4 m (um pé-direito); acima disso é clique em outro pavimento
  var PERNA_45 = 0.15;       // hid:ok perna do desvio de 45° do esgoto (o chanfro do js/hidrota.js); em DN grande, 2,5 × o DN
  var TOL_ANG = 10;          // hid:ok folga (graus) para ler o encontro como 45° ou 90°
  var EM_PE_MAX = 0.05;  // hid:ok em pé: menos de 5 cm de deslocamento em planta por metro

  function eixo(t) { var v = sub(t.p2, t.p1), L = len(v); return { u: { x: v.x / L, y: v.y / L, z: v.z / L }, L: L }; }
  function emPe(e) { return Math.sqrt(e.u.x * e.u.x + e.u.z * e.u.z) < EM_PE_MAX; }
  function deitado(e) { return Math.abs(e.u.y) < 0.35; }   // hid:ok até ~20° de inclinação
  function escoa(s) { return /^(esgoto|pluvial)$/.test(String(s)); }
  function angPlanta(a, b) { var c = (a.x * b.x + a.z * b.z) / (Math.sqrt(a.x * a.x + a.z * a.z) * Math.sqrt(b.x * b.x + b.z * b.z)); return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; }   // hid:ok radianos para graus
  /* ESGOTO: o escoamento é de p1 para p2. O tubo TODO SOLTO que não desce no sentido gravado pode ser virado — quem desenhou de baixo para cima não deve
     ganhar um esgoto que sobe. O que já desce fica: virar seria fazê-lo subir */
  function virar(P, on, k) {
    if (on.tipo !== "ponta" || on.k === k) return true;
    if (!P.solto || P.t.p2.y < P.t.p1.y - 1e-6) return false;   // hid:ok zero numérico
    var q = P.t.p1; P.t.p1 = P.t.p2; P.t.p2 = q; if (P.t.continua === "p1" || P.t.continua === "p2") P.t.continua = outra(P.t.continua);
    CAMPOS.forEach(function (c) { var i = P.t[c + "Ini"], f = P.t[c + "Fim"]; delete P.t[c + "Ini"]; delete P.t[c + "Fim"]; if (f != null) P.t[c + "Ini"] = f; if (i != null) P.t[c + "Fim"] = i; });
    P.e = eixo(P.t); P.andou = true; on.k = k; return true;
  }
  var SEM_SAIDA = "Os dois tubos escoam para o mesmo ponto: o encontro ficaria sem saída. Inverta o sentido de um deles antes.", SEM_CHEGADA = "O escoamento sai do encontro pelos dois lados: nenhum tubo chega nele. Inverta o sentido de um deles antes.";
  function outra(k) { return k === "p1" ? "p2" : "p1"; }
  function gravidade(s) { var B = BI(); return !!(B && B.SISTEMAS[s] && B.SISTEMAS[s].gravidade); }
  function nomeSis(s) { var B = BI(); return (B && B.SISTEMAS[s] && B.SISTEMAS[s].nome ? B.SISTEMAS[s].nome : String(s)).toLowerCase(); }
  function serve(t, id) {
    if (!t) return "Tubo " + id + " não encontrado.";
    if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(t.sistema)) return "Vale para tubo hidrossanitário (este é de " + nomeSis(t.sistema) + ").";
    var M = (BI().MATERIAIS || {})[t.material]; if (M && (M.flexivel || M.secao)) return "Vale para tubo rígido redondo.";
    return null;
  }
  function livresDe(R, id, t) {
    var f = { p1: false, p2: false };
    arr(R.pontasLivres).forEach(function (l) { if (String(l.trecho) !== String(id)) return; ["p1", "p2"].forEach(function (k) { if (d3(l, t[k]) <= 0.02) f[k] = true; }); });   // hid:ok o TOL do biminst
    return f;
  }
  /* a op do tubo com as pontas novas; a ponta que ANDOU perde o que era do nó antigo (junta, peça em linha, marca de divisão) */
  function opDe(t, p1, p2, andou) {
    var o = HE()._int.opCompleta(t, rp(p1), rp(p2));
    arr(andou).forEach(function (k) { CAMPOS.forEach(function (c) { delete o[c + (k === "p1" ? "Ini" : "Fim")]; }); });
    return o;
  }

  /* onde o encontro cai no tubo: além/na ponta ("ponta") ou no meio ("meio") */
  function onde(P, s) {
    var L = P.e.L;
    if (s <= 0.02) return { tipo: "ponta", k: "p1", falta: -s };              // hid:ok o TOL do biminst
    if (s >= L - 0.02) return { tipo: "ponta", k: "p2", falta: s - L };       // hid:ok
    var k = s <= L - s ? "p1" : "p2", sobra = Math.min(s, L - s);
    if (sobra <= SOBRA_MAX && P.livre[k]) return { tipo: "ponta", k: k, falta: -sobra, apara: sobra };
    return { tipo: "meio", k: null, falta: 0, perto: sobra < COMP_MIN ? sobra : null };
  }

  var NOMES = { joelho90: "joelho de 90°", joelho45: "joelho de 45°", curva90: "curva de 90°", curva45: "curva de 45°", te: "tê", te_reducao: "tê de redução", juncao: "junção", juncao_reducao: "junção de redução",
                reducao: "redução", luva: "luva", cruzeta: "cruzeta" };
  function nomeCx(c) { var B = BI(), n = NOMES[c.tipo] || c.nome || String(c.tipo).replace(/_/g, " "); return n + (c.dn ? " DN " + c.dn + (c.dn2 ? " × " + c.dn2 : "") : ""); }

  function ligar(estado, idA, idB, o) {
    o = o || {}; idA = tirarId(idA); idB = tirarId(idB);
    var B = BI(), E = HE(); if (!B || !E) return recusa("O motor das instalações não está carregado.");
    var por = {}; arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { por[t.id] = t; });
    var tA = por[idA], tB = por[idB], m = serve(tA, idA) || serve(tB, idB); if (m) return recusa(m);
    if (idA === idB) return recusa("Clique em dois tubos diferentes.");
    if (tA.sistema !== tB.sistema) return recusa("Os tubos são de sistemas diferentes (" + nomeSis(tA.sistema) + " e " + nomeSis(tB.sistema) + "): não se ligam.");
    var estender = o.modo === "estender", gr = gravidade(tA.sistema), R0 = B.rede(estado, o.avaliarFam || null);
    var A = { t: cp(tA), id: idA, livre: livresDe(R0, idA, tA) }, C = { t: cp(tB), id: idB, livre: livresDe(R0, idB, tB) };
    A.e = eixo(A.t); C.e = eixo(C.t); A.solto = A.livre.p1 && A.livre.p2; C.solto = C.livre.p1 && C.livre.p2;
    var notas = [], cosAC = dot(A.e.u, C.e.u), sen = Math.sqrt(Math.max(0, 1 - cosAC * cosAC));
    if (sen < SEN_PARALELO) return emLinha(estado, A, C, o, R0, estender);

    /* o ponto de cada eixo mais perto do outro eixo */
    function encontro() {
      var w = sub(A.t.p1, C.t.p1), b = cosAC, dd = dot(A.e.u, w), ee = dot(C.e.u, w), den = 1 - b * b;
      var s = (b * ee - dd) / den, q = (ee - b * dd) / den;
      return { s: s, q: q, PA: mais(A.t.p1, A.e.u, s), PC: mais(C.t.p1, C.e.u, q) };
    }
    var X = encontro(), w = sub(X.PC, X.PA), dist = len(w), vert = null;
    function andar(P, v) { P.t.p1 = rp(mais(P.t.p1, v, 1)); P.t.p2 = rp(mais(P.t.p2, v, 1)); P.e = eixo(P.t); P.andou = true; }
    /* ⚠ OS EIXOS QUASE NUNCA SE CRUZAM DE VERDADE: no corte os dois tubos parecem se encontrar, mas um está mais para o fundo; na planta, um está mais alto.
       Recusar deixava a ferramenta inútil justamente nas vistas em que se trabalha. O tubo SOLTO anda; o ligado nunca sai do lugar. */
    if (dist > 0.0005) {   // hid:ok meio milímetro
      var deitados = !emPe(A.e) && !emPe(C.e), alturas = deitados && Math.abs(w.y) > 0.9 * dist;   // hid:ok diferença só de altura
      if (alturas && Math.abs(w.y) > DEGRAU) {
        if (Math.abs(w.y) > VERTICAL_MAX) return recusa("Os dois tubos têm " + cm(w.y) + " cm de diferença de altura: parecem de pavimentos diferentes. Desenhe a prumada antes.");
        vert = true;
        /* o vertical nasce no cruzamento dos eixos EM PLANTA: o ponto mais próximo no espaço, com os tubos inclinados, entortava o outro tubo */
        var dn2 = A.e.u.x * C.e.u.z - A.e.u.z * C.e.u.x;
        if (Math.abs(dn2) > 1e-6) {   // hid:ok zero numérico
          var gx = C.t.p1.x - A.t.p1.x, gz = C.t.p1.z - A.t.p1.z; X.s = (gx * C.e.u.z - gz * C.e.u.x) / dn2; X.q = (gx * A.e.u.z - gz * A.e.u.x) / dn2;
          X.PA = mais(A.t.p1, A.e.u, X.s); X.PC = mais(C.t.p1, C.e.u, X.q);
        }
      }
      else {
        if (dist > DESENCONTRO_MAX) return recusa("Os dois tubos parecem se cruzar nesta vista, mas passam a " + cm(dist) + " cm um do outro. Alinhe um deles antes (Alinhar, AL).");
        var anda = A.solto ? A : (!estender && C.solto ? C : null);
        if (anda) {
          andar(anda, anda === A ? w : { x: -w.x, y: -w.y, z: -w.z });
          if (dist > 0.02) notas.push("o tubo " + anda.id + " andou " + cm(dist) + " cm " + (Math.abs(w.y) > 0.9 * dist ? "na altura" : "para o lado") + " para alinhar com o " + (anda === A ? C.id : A.id));   // hid:ok até 2 cm é arredondamento de desenho
        } else {
          /* nenhum está solto: a ponta que se move sai do eixo só um pouco */
          var L0 = Math.max(Math.abs(X.s), Math.abs(A.e.L - X.s));   /* da ponta que fica até o encontro */
          if (dist > 0.02 && dist / Math.max(L0, 0.01) > DESVIO_MAX) return recusa("Os eixos passam a " + cm(dist) + " cm um do outro e os dois tubos já estão ligados a outras peças. Alinhe um deles antes (Alinhar, AL).");   // hid:ok
        }
        X = encontro();
      }
    }
    var oa = onde(A, X.s), oc = onde(C, X.q), J, JA, JC;
    if (estender && oc.tipo === "ponta" && oc.falta > 0.02) return recusa("A reta do tubo passa " + cm(oc.falta) + " cm além da ponta da referência. Para levar os dois até o canto, use Aparar para canto (TR).");   // hid:ok o TOL
    if (estender && oc.apara) oc = { tipo: "meio", k: null, falta: 0 };   /* a referência não se apara */
    /* os dois passam do ponto: no Estender o lado clicado do A fica e o resto sai; no canto seriam 4 tubos no nó */
    if (oa.tipo === "meio" && oc.tipo === "meio" && !vert) {   /* com o vertical entre eles são dois tês, não cruzeta */
      var kf = null;
      if (estender && o.cliqueA) { var sc = dot(sub(o.cliqueA, A.t.p1), A.e.u); kf = sc < X.s ? "p2" : "p1"; }
      if (kf && A.livre[kf]) { oa = { tipo: "ponta", k: kf, falta: 0, apara: kf === "p1" ? X.s : A.e.L - X.s }; }
      else return recusa("Os dois tubos passam do ponto de encontro: a ligação teria 4 saídas (cruzeta). " + (estender ? "O pedaço que sairia já está ligado a outra peça." : "Para aparar um deles no outro, use Aparar/estender vários."));
    }
    /* a ponta que precisa andar tem de estar solta */
    function presa(P, on) { return on.tipo === "ponta" && Math.abs(on.falta) > 0.02 && !P.livre[on.k]; }   // hid:ok o TOL
    if (presa(A, oa)) return recusa("A ponta do tubo " + idA + " do lado do encontro já está ligada a outra peça.");
    if (presa(C, oc)) return recusa("A ponta do tubo " + idB + " do lado do encontro já está ligada a outra peça.");

    var toco = oa.perto != null ? A : (oc.perto != null ? C : null);
    if (toco) return recusa("O encontro cai a " + cm(toco === A ? oa.perto : oc.perto) + " cm de uma ponta já ligada do tubo " + toco.id + ": não cabe a conexão. Ligue na própria ponta.");
    /* ESGOTO E PLUVIAL: o sentido do escoamento fecha no encontro (um só tubo sai dele) */
    var esg = escoa(tA.sistema), chega = null, sai = null, d45 = null;
    if (esg) {
      if (vert) {
        var alA = X.PA.y > X.PC.y, Al = alA ? A : C, oAl = alA ? oa : oc, Bx = alA ? C : A, oBx = alA ? oc : oa;
        if (oAl.tipo === "meio") return recusa("O tubo mais alto passa direto: o esgoto dele se dividiria para descer. Leve a ponta dele até o encontro.");
        if (!virar(Al, oAl, "p2")) return recusa(SEM_CHEGADA);
        if (!virar(Bx, oBx, "p1")) return recusa(SEM_SAIDA);
      } else if (oa.tipo === "ponta" && oc.tipo === "ponta") {
        if (oa.k === oc.k) { var kq = outra(oa.k); if (!virar(C, oc, kq) && !virar(A, oa, kq)) return recusa(oa.k === "p2" ? SEM_SAIDA : SEM_CHEGADA); }
        chega = oa.k === "p2" ? A : C; sai = chega === A ? C : A;
      } else {
        chega = oa.tipo === "ponta" ? A : C; sai = chega === A ? C : A;
        if (!virar(chega, chega === A ? oa : oc, "p2")) return recusa("O tubo " + chega.id + " sai do " + sai.id + " em vez de chegar: o esgoto se dividiria. Inverta o sentido dele antes.");
      }
    }
    if (vert) { JA = rp(X.PA); JC = rp(X.PC); JC.x = JA.x; JC.z = JA.z; }
    else {
      /* o nó cai em cima de quem não anda: a ponta já ligada, o tubo partido ou o tubo em pé (que não pode entortar) */
      var naC = estender || oc.tipo === "meio" || (oa.tipo !== "meio" && (emPe(C.e) || !emPe(A.e)));
      J = rp(naC ? X.PC : X.PA);
      [[A, oa], [C, oc]].forEach(function (q) { if (q[1].tipo === "ponta" && !q[0].livre[q[1].k]) J = rp(q[0].t[q[1].k]); });
      JA = J; JC = J;
      /* deitado com deitado, perto de 90°: a perna de 45° a favor do fluxo */
      if (chega && deitado(A.e) && deitado(C.e)) {
        var oCh = chega === A ? oa : oc, oSa = chega === A ? oc : oa, longeCh = chega.t[outra(oCh.k)], vv = sub(J, longeCh), Lch = len(vv), uC = { x: vv.x / Lch, y: vv.y / Lch, z: vv.z / Lch };
        var ang = angPlanta(uC, sai.e.u), perna = Math.max(PERNA_45, 2.5 * Math.max(num0(chega.t.dn), num0(sai.t.dn)) / 1000);   // hid:ok mm → m
        if (oSa.tipo === "meio" && ang > 90 + TOL_ANG) return recusa("O tubo " + chega.id + " chega contra o escoamento do " + sai.id + " (" + Math.round(ang) + "°). A entrada tem de ser a favor do fluxo.");   // hid:ok 90 graus: contra o escoamento
        if (Math.abs(ang - 90) <= TOL_ANG) {   // hid:ok esquadro
          if (!chega.livre[oCh.k]) return recusa("A ponta do tubo " + chega.id + " já está ligada a outra peça: não há como fazer a entrada de 45°.");
          if (oSa.tipo === "ponta" && !sai.livre[oSa.k]) return recusa("A ponta do tubo " + sai.id + " já está ligada: a chegada a 90° faria um tê deitado. Chegue no meio do tubo.");
          var resta = d3(J, sai.t.p2) - perna;
          if (resta < COMP_MIN) return recusa("Faltam " + cm(COMP_MIN - resta) + " cm de tubo depois do encontro para a entrada de 45° no " + sai.id + ".");
          if (Lch - perna < COMP_MIN) return recusa("O tubo " + chega.id + " ficaria curto demais para a entrada de 45° (a perna pede " + cm(perna) + " cm).");
          d45 = { de: rp(mais(J, uC, -perna)), para: rp(mais(J, sai.e.u, perna)) };
          if (oSa.tipo === "ponta") { var us = sub(sai.t.p2, J), Ls = len(us); d45.para = rp(mais(J, { x: us.x / Ls, y: us.y / Ls, z: us.z / Ls }, perna)); }
          if (chega === A) { JA = d45.de; JC = d45.para; } else { JC = d45.de; JA = d45.para; }
        } else if (oSa.tipo === "meio" && Math.abs(ang - 45) > TOL_ANG) return recusa("O tubo " + chega.id + " chega a " + Math.round(ang) + "° no " + sai.id + ": não existe junção para esse ângulo. Chegue a 45° ou a 90°.");   // hid:ok a junção de 45 graus do catálogo
      }
    }
    var usados = {}; Object.keys(por).forEach(function (k) { usados[k] = 1; });
    var ins = estado.instalacoes || {}; arr(ins.pecas).concat(arr(ins.acessorios)).forEach(function (k) { usados[k.id] = 1; });
    var hist = B.idsCitados && arr(o.ops).length ? B.idsCitados(null, o.ops) : {}; Object.keys(hist).forEach(function (k) { usados[k] = 1; });
    var ops = [], ids = [], previa = [], erro = null, mexidos = [];
    function gravar(P, on, Q) {
      if (on.tipo === "meio") {
        var dv = E._int.partir(estado, P.t, Q, usados); if (dv.erro) { erro = dv.erro; return; }
        dv.ops.forEach(function (x) { ops.push(x); ids.push(x.id); });
        return;
      }
      var antes = P.t[on.k], novo = cp(P.t); novo[on.k] = Q;
      if (d3(novo.p1, novo.p2) < COMP_MIN) { erro = "O tubo " + P.id + " ficaria com menos de " + cm(COMP_MIN) + " cm."; return; }
      if (d3(antes, Q) > 0.0005 || P.andou) {   // hid:ok meio milímetro
        ops.push(opDe(P.t, novo.p1, novo.p2, [on.k])); mexidos.push({ P: P, novo: novo, k: on.k });
        if (on.apara) notas.push("aparou " + cm(on.apara) + " cm do tubo " + P.id);
      }
      ids.push(P.id);
      previa.push({ a: on.apara ? novo[outra(on.k)] : antes, b: Q });
    }
    gravar(A, oa, JA); gravar(C, oc, JC); if (erro) return recusa(erro);
    if (vert) {
      var alto = JA.y > JC.y ? JA : JC, baixo = alto === JA ? JC : JA, idV = B.idLivre ? B.idLivre(estado, idA, { sufixo: "-v", usados: usados }) : idA + "-v";
      var tv = cp(A.t.dn >= C.t.dn ? A.t : C.t), ov = opDe(tv, alto, baixo, ["p1", "p2"]); ov.id = idV; delete ov.continua; delete ov.tomada;
      ops.push(ov); ids.push(idV); previa.push({ a: JA, b: JC });
      notas.push("os tubos estão em alturas diferentes: entrou um tubo vertical de " + cm(alto.y - baixo.y) + " cm");
    }
    if (d45) {
      var maior = num0(sai.t.dn) >= num0(chega.t.dn) && oc.tipo === "ponta" && oa.tipo === "ponta" ? sai : chega, idD = B.idLivre ? B.idLivre(estado, chega.id, { sufixo: "-d", usados: usados }) : chega.id + "-d";
      var od = opDe(cp(maior.t), d45.de, d45.para, ["p1", "p2"]); od.id = idD; delete od.continua; delete od.tomada; ops.push(od); ids.push(idD); previa.push({ a: d45.de, b: d45.para });
      notas.push("esgoto deitado: a chegada a 90° virou 45° a favor do fluxo");
    }
    if (!ops.length) return recusa("Os dois tubos já estão ligados neste ponto.");
    return fechar(estado, ops, ids, previa, notas, d45 ? d45.para : JA, R0, o, gr, por, { soltos: soltosDe(A, C), novo45: d45 ? idD : null });
  }
  function num0(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function soltosDe(A, C) { var m = {}; [A, C].forEach(function (P) { if (P.solto) m[P.id] = 1; }); return m; }

  /* ⚠ PARALELOS DESENCONTRADOS (B5, 26/12/2026): não há canto — entra um TRECHO DE LIGAÇÃO entre as duas pontas. O tubo clicado primeiro fica PARADO (no
     Estender, a referência); o outro só anda no PRÓPRIO eixo, até a frente da ponta parada: DN e caimento de ninguém mudam.
     Água: trecho no esquadro (dois joelhos de 90°; se há diferença de lado E de altura, um deitado e um em pé). Esgoto e pluvial: trecho a 45° a favor do
     fluxo (dois joelhos de 45°), só se a cota dos dois tubos já dá o caimento mínimo nele — senão recusa e diz quantos centímetros faltam. */
  function paralelos(estado, A, C, o, R0, estender) {
    var B = BI(), P = estender ? C : A, M = P === A ? C : A, esg = escoa(A.t.sistema);
    /* nas frases, o tubo pelo papel dele, nunca pelo código interno */
    var nP = estender ? "o tubo de referência" : "o tubo clicado primeiro", nM = estender ? "o tubo puxado até ele" : "o segundo tubo";
    if (esg) {
      if (!deitado(A.e) || !deitado(C.e)) return recusa("Dois tubos de esgoto em pé não se ligam por aqui: a passagem de um para o outro é um desvio da coluna — desenhe-o à mão.");
      if (dot(P.e.u, M.e.u) < 0 && !virar(M, { tipo: "ponta", k: "p1" }, "p2")) return recusa("Os dois tubos escoam em sentidos contrários e " + nM + " não pode ser invertido (está ligado ou tem caimento). Inverta o sentido dele antes.");
    }
    var pares = [];
    ["p1", "p2"].forEach(function (p) { ["p1", "p2"].forEach(function (m) { if (P.livre[p] && M.livre[m]) pares.push({ p: p, m: m, d: d3(P.t[p], M.t[m]) }); }); });
    if (!pares.length) return recusa("Para ligar tubos paralelos, os dois precisam de uma ponta solta.");
    pares.sort(function (x, y) { return x.d - y.d; });
    var motivo = "", i;
    for (i = 0; i < pares.length; i++) {
      var par = pares[i], a = P.t[par.p], u = M.e.u, s = dot(sub(a, M.t.p1), u), f = mais(M.t.p1, u, s), off = sub(a, f), dist = len(off);
      var fica = M.t[outra(par.m)], dirM = sub(M.t[par.m], fica);
      if (dist > VERTICAL_MAX) return recusa("Os dois tubos estão a " + cm(dist) + " cm um do outro: longe demais para um trecho de ligação. Desenhe o caminho.");
      if (dist < COMP_MIN) return recusa("Os dois tubos estão desencontrados por " + cm(dist) + " cm, pouco para um trecho com duas conexões. Alinhe um deles antes (Alinhar, AL).");
      var g = null, h = null, segs = [], novoM, andaM;
      if (esg) {
        /* quem chega (p2) e quem sai (p1) */
        if (par.p === par.m) continue;
        var chega = par.p === "p2" ? P : M, sai = chega === P ? M : P, v = chega.e.u, Lv = Math.sqrt(v.x * v.x + v.z * v.z), uf = { x: v.x / Lv, y: 0, z: v.z / Lv };
        var w0 = sub(sai.t.p1, chega.t.p1), along = w0.x * uf.x + w0.z * uf.z, nl = { x: w0.x - uf.x * along, y: 0, z: w0.z - uf.z * along }, d = len(nl);
        if (d < COMP_MIN) return recusa("Os dois tubos estão um por cima do outro (só a altura muda): no esgoto, desenhe a descida à mão.");
        var naLinha = function (T, x, z) { var t = ((x - T.p1.x) * (T.p2.x - T.p1.x) + (z - T.p1.z) * (T.p2.z - T.p1.z)) / (Math.pow(T.p2.x - T.p1.x, 2) + Math.pow(T.p2.z - T.p1.z, 2)); return { x: x, y: T.p1.y + (T.p2.y - T.p1.y) * t, z: z }; };
        if (chega === P) { g = a; h = naLinha(sai.t, a.x + nl.x + uf.x * d, a.z + nl.z + uf.z * d); andaM = h; }
        else { h = a; g = naLinha(chega.t, a.x - nl.x - uf.x * d, a.z - nl.z - uf.z * d); andaM = g; }
        var Lp = d * Math.SQRT2, imin = B.declMinDn(A.t.sistema, Math.max(num0(A.t.dn), num0(C.t.dn))), queda = g.y - h.y, precisa = imin / 100 * Lp;
        if (queda < precisa - 0.0005) { motivo = motivo || "O trecho de ligação a 45° precisa descer " + cm(precisa) + " cm (mínimo de " + pct(imin) + "%) e a cota dos dois tubos só dá " + (queda >= 0 ? cm(queda) + " cm" : "uma subida de " + cm(-queda) + " cm") + ". O tubo que sai tem de estar mais baixo: ajuste a cota dele e ligue de novo."; continue; }   // hid:ok folga de meio milímetro no arredondamento
        segs = [[rp(g), rp(h)]];
      } else {
        andaM = f;
        var lado = Math.sqrt(off.x * off.x + off.z * off.z), alto = Math.abs(off.y);
        if (lado > 0.02 && alto > 0.02) segs = [[rp(a), rp({ x: f.x, y: a.y, z: f.z })], [rp({ x: f.x, y: a.y, z: f.z }), rp(f)]];   // hid:ok o TOL
        else segs = [[rp(a), rp(f)]];
      }
      if (segs.some(function (sg) { return d3(sg[0], sg[1]) < COMP_MIN; })) { motivo = motivo || "O desencontro de lado ou de altura é pequeno demais para um trecho com duas conexões. Alinhe os tubos antes (Alinhar, AL)."; continue; }
      novoM = rp(andaM);
      var vn = sub(novoM, fica);
      if (dot(vn, dirM) <= 0 || len(vn) < COMP_MIN) { motivo = motivo || nM.charAt(0).toUpperCase() + nM.slice(1) + " ficaria com menos de " + cm(COMP_MIN) + " cm ao andar até a frente da ponta d" + nP + "."; continue; }
      var usados = {}, por = {}; arr(estado.instalacoes.trechos).forEach(function (t) { usados[t.id] = 1; por[t.id] = t; });
      arr(estado.instalacoes.pecas).concat(arr(estado.instalacoes.acessorios)).forEach(function (k) { usados[k.id] = 1; });
      var hist = B.idsCitados && arr(o.ops).length ? B.idsCitados(null, o.ops) : {}; Object.keys(hist).forEach(function (k) { usados[k] = 1; });
      var ops = [], ids = [P.id, M.id], previa = [], notas = [], antes = M.t[par.m];
      if (d3(antes, novoM) > 0.0005 || M.andou) {   // hid:ok meio milímetro
        var p1n = par.m === "p1" ? novoM : M.t.p1, p2n = par.m === "p2" ? novoM : M.t.p2;
        ops.push(opDe(M.t, p1n, p2n, [par.m])); previa.push({ a: antes, b: novoM });
      }
      segs.forEach(function (sg) {
        var id = B.idLivre ? B.idLivre(estado, P.id, { sufixo: "-p", usados: usados }) : P.id + "-p" + ids.length; usados[id] = 1;
        var op = opDe(cp(P.t), sg[0], sg[1], ["p1", "p2"]); op.id = id; delete op.continua; delete op.tomada; ops.push(op); ids.push(id); previa.push({ a: sg[0], b: sg[1] });
      });
      notas.push("os tubos são paralelos: entrou um trecho de ligação de " + cm(segs.reduce(function (t, sg) { return t + d3(sg[0], sg[1]); }, 0)) + " cm" + (esg ? " a 45°, a favor do fluxo" : "") + "; " + nP + " ficou parado");
      return fechar(estado, ops, ids, previa, notas, segs[0][0], R0, o, gravidade(A.t.sistema), por, { soltos: soltosDe(A, C) });
    }
    return recusa(motivo || (esg ? "No esgoto, um tubo tem de chegar (ponta final) e o outro sair (ponta inicial), com as duas soltas." : "Não achei um par de pontas soltas que se liguem."));
  }

  /* mesmo eixo: a ponta de um vai até a do outro e viram UM tubo (iguais) ou ficam com a redução (DN diferente). Nunca luva. */
  function emLinha(estado, A, C, o, R0, estender) {
    var v = sub(C.t.p1, A.t.p1), s = dot(v, A.e.u), fora = len(sub(v, { x: A.e.u.x * s, y: A.e.u.y * s, z: A.e.u.z * s }));
    if (Math.abs(dot(A.e.u, C.e.u)) < 0.998) return recusa("Os tubos são quase paralelos: não há ponto de encontro entre eles. Deixe os dois paralelos (Alinhar, AL) ou em ângulo.");   // hid:ok ~3,6°
    if (fora > 0.02) return paralelos(estado, A, C, o, R0, estender);   // hid:ok o TOL
    var best = null;
    ["p1", "p2"].forEach(function (a) { ["p1", "p2"].forEach(function (c) { var d = d3(A.t[a], C.t[c]); if (!best || d < best.d) best = { a: a, c: c, d: d }; }); });
    /* sobrepostos: o encontro não é "entre" os dois */
    if (dot(sub(A.t[outra(best.a)], A.t[best.a]), sub(C.t[outra(best.c)], C.t[best.c])) > 0) return recusa("Os dois tubos estão um por cima do outro.");
    if (best.d > 0.02 && !A.livre[best.a]) return recusa("A ponta do tubo " + A.id + " do lado do encontro já está ligada a outra peça.");   // hid:ok
    var virou = null;
    if (escoa(A.t.sistema) && best.a === best.c) {
      var oA2 = { tipo: "ponta", k: best.a }, oC2 = { tipo: "ponta", k: best.c }, kv = outra(best.a);
      if (virar(C, oC2, kv)) { best.c = kv; virou = C; } else if (virar(A, oA2, kv)) best.a = kv; else return recusa(best.a === "p2" ? SEM_SAIDA : SEM_CHEGADA);
    }
    var novo = cp(A.t), J = rp(C.t[best.c]); novo[best.a] = J;
    var ops = best.d > 0.0005 || A.andou ? [opDe(A.t, novo.p1, novo.p2, [best.a])] : [], E = HE(), notas = [];   // hid:ok
    if (virou) ops.push(opDe(C.t, C.t.p1, C.t.p2, []));
    var e1 = ops.length ? E._int.estadoCom(estado, ops) : estado, u = e1 ? E.unir(e1, A.id, C.id, { avaliarFam: o.avaliarFam, ops: o.ops }) : null;
    if (u && u.ok) { ops = u.ops; notas.push("os dois viraram um tubo só"); }
    else if (Number(A.t.dn) === Number(C.t.dn)) return recusa("Os dois tubos não viram um só" + (u && u.motivo ? ": " + u.motivo : " e a emenda pediria uma luva."));
    if (!ops.length) return recusa("Os dois tubos já estão ligados neste ponto.");
    var por = {}; por[A.id] = A.t; por[C.id] = C.t;
    return fechar(estado, ops, [A.id, C.id], [{ a: A.t[best.a], b: J }], notas, J, R0, o, gravidade(A.t.sistema), por, { soltos: soltosDe(A, C), unido: !!(u && u.ok) });
  }

  /* ⚠ O QUE A MUDANÇA SOLTARIA (revisão de 23/12/2026): a ponta em cima da boca de um registro tirava o registro da rede, e o tubo com uma derivação no meio andava
     sem ela — tudo com "avisos: []". Compara a rede antes e depois: ligação de aparelho/registro/peça que sumiu, ponta que era ligada e ficou solta.
     fora = { soltos: ids que já estavam soltos dos dois lados, livre: ponto da ponta que está sendo puxada } */
  function soltou(R0, R1, fora) {
    var ha = {}, falta = null; arr(R1.ligacoes).forEach(function (l) { ha[l.tipo + "|" + l.alvo] = 1; });
    arr(R0.ligacoes).some(function (l) { if (ha[l.tipo + "|" + l.alvo]) return false; falta = (l.tipo === "acessorio" ? "o registro/acessório " : l.tipo === "peca" ? "a peça " : "o aparelho ") + String(l.famInst || l.alvo).split(":")[0]; return true; });
    if (falta) return falta;
    arr(R1.pontasLivres).some(function (l) {
      if (fora.soltos && fora.soltos[l.trecho]) return false;
      if (fora.livre && d3(l, fora.livre) <= 0.02) return false;   // hid:ok o TOL do biminst
      if (arr(R0.pontasLivres).some(function (q) { return d3(q, l) <= 0.02; })) return false;   // hid:ok
      falta = "o tubo " + l.trecho; return true;
    });
    return falta;
  }

  function fechar(estado, ops, ids, previa, notas, J, R0, o, gr, por, fx) {
    var B = BI(), novo = HE()._int.estadoCom(estado, ops); if (!novo) return recusa("O editor recusou a geometria (tubo curto demais).");
    var R1 = B.rede(novo, o.avaliarFam || null), pts = [J]; previa.forEach(function (p) { if (d3(p.b, J) > 0.02) pts.push(p.b); });   // hid:ok
    var cxs = arr(R1.conexoes).filter(function (c) { return c.juntaDe == null && pts.some(function (p) { return d3(c, p) <= 0.03; }); });   // hid:ok 1,5 × o TOL
    /* o tubo todo solto que andou para o alinhamento e foi cortado no tê: o pedaço novo (V-e1) tem a ponta solta que o V já tinha, só que em outro lugar */
    var eram = {}, livres = {}, k0; for (k0 in fx.soltos) if (fx.soltos[k0]) livres[k0] = 1;
    arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { eram[t.id] = 1; });
    arr(novo.instalacoes && novo.instalacoes.trechos).forEach(function (t) { if (!eram[t.id]) for (var k in fx.soltos) if (fx.soltos[k] && String(t.id).indexOf(k + "-") === 0) livres[t.id] = 1; });
    var perdeu = soltou(R0, R1, { soltos: livres }); if (perdeu) return recusa("Esta ligação soltaria " + perdeu + ", que está ligado ali. Mude o ponto de encontro.");
    var antes = {}, avisos = []; arr(R0.avisos).forEach(function (a) { antes[String(a.texto || a)] = 1; });
    arr(R1.avisos).forEach(function (a) { var t = String(a.texto || a); if (!antes[t]) avisos.push(t); });
    /* o encontro sem peça de catálogo (DN 40 no DN 100, ângulo sem conexão) não se grava: antes saía "Tubos ligados, sem peça nenhuma no ponto" */
    var trs1 = arr(novo.instalacoes && novo.instalacoes.trechos), semPeca = null, teDeitado = false;
    pts.forEach(function (p) {
      var no = trs1.filter(function (t) { return d3(t.p1, p) <= 0.02 || d3(t.p2, p) <= 0.02; }), cx = cxs.filter(function (c) { return d3(c, p) <= 0.03; });   // hid:ok o TOL do biminst
      if (no.length < 2) return;
      if (!cx.length) semPeca = no;
      if (no.length > 2 && escoa(no[0].sistema) && no.every(function (t) { return deitado(eixo(t)); }) && cx.some(function (c) { return /^(te|cruzeta)/.test(c.tipo); })) teDeitado = true;
    });
    if (semPeca && !fx.unido) return recusa("Não existe conexão para este encontro (" + semPeca.map(function (t) { return "DN " + t.dn; }).join(" com ") + ")" + (avisos.length ? ": " + avisos[0] : "") + ".");
    if (teDeitado) return recusa("No esgoto deitado o tê reto não é permitido (NBR 8160): chegue no meio do tubo, longe da conexão que já existe, para entrar a 45°.");
    /* a declividade que a ligação PIOROU: avisa com o número, não trava (a pessoa vê a prévia e decide) */
    if (gr) ops.forEach(function (op) {
      var t0 = por[op.id] || (fx.novo45 === op.id ? op : null); if (op.op !== "trecho" || !t0) return;
      function decl(t) { var h = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2)); return h > 0.05 ? (t.p1.y - t.p2.y) / h * 100 : null; }   // hid:ok tubo em pé não tem declividade
      var i0 = decl(t0), i1 = decl(op), im = B.declMinDn ? B.declMinDn(op.sistema, op.dn) : 0;
      if (i1 != null && i1 < im - 0.01 && (i0 == null || t0 === op || i1 < i0 - 0.01)) avisos.push("o tubo " + op.id + " ficou com " + pct(i1) + "% de declividade (mínimo " + pct(im) + "%)");   // hid:ok
    });
    var lista = cxs.map(nomeCx);
    return { ok: true, motivo: null, ops: ops, avisos: avisos, ids: ids, estado: novo, ponto: J, conexoes: cxs, previa: previa, notas: notas,
             rotulo: lista.join(" + ") || "um tubo só", mensagem: (lista.length ? "Ligados com " + lista.join(" + ") : "Tubos ligados, sem peça nenhuma no ponto") + (notas.length ? " — " + notas.join("; ") : "") };
  }

  /* PUXAR A PONTA: o comprimento novo vale da ponta que fica até a que anda */
  function esticar(estado, id, ponta, comp, o) {
    o = o || {}; id = tirarId(id);
    var B = BI(), t = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (x) { return String(x.id) === id; })[0], m = serve(t, id); if (m) return recusa(m);
    if (ponta !== "p1" && ponta !== "p2") return recusa("Ponta inválida.");
    if (!(comp >= COMP_MIN)) return recusa("O tubo ficaria com menos de " + cm(COMP_MIN) + " cm.");
    var R0 = B.rede(estado, o.avaliarFam || null);
    if (!livresDe(R0, id, t)[ponta]) return recusa("Esta ponta já está ligada a outra peça: solte a ligação antes de puxar.");
    var e = eixo(t), F = t[outra(ponta)], s = ponta === "p2" ? 1 : -1, Q = rp(mais(F, e.u, s * comp));
    var op = opDe(t, ponta === "p1" ? Q : t.p1, ponta === "p2" ? Q : t.p2, [ponta]), novo = HE()._int.estadoCom(estado, [op]);
    if (!novo) return recusa("O editor recusou a geometria.");
    var perdeu = soltou(R0, B.rede(novo, o.avaliarFam || null), { livre: Q }); if (perdeu) return recusa("Puxar até aí soltaria " + perdeu + ", que está ligado neste tubo.");
    return { ok: true, motivo: null, ops: [op], avisos: [], ids: [id], estado: novo, ponto: Q, conexoes: [], previa: [{ a: t[ponta], b: Q }], notas: [], rotulo: "",
             mensagem: "Tubo " + id + " com " + String(Math.round(comp * 1000) / 1000).replace(".", ",") + " m" };   // hid:ok mm
  }

  /* o ponto P continua (ou encurta) o tubo longe→perto? Antes a comparação era de 0,1°: um clique a olho no corte nunca batia, nascia um segundo tubo
     em linha e a rede punha LUVA entre os dois (print de 22/12/2026) */
  function noEixo(longe, perto, P) {
    var u = sub(perto, longe), L = len(u), v = sub(P, perto), Lv = len(v); if (!(L > 1e-6) || !(Lv > 1e-6)) return null;   // hid:ok zero numérico e conversão de grau (geometria)
    u = { x: u.x / L, y: u.y / L, z: u.z / L };
    var c = dot(u, v) / Lv; if (Math.abs(c) < Math.cos(ANG_MESMO * Math.PI / 180)) return null;   // hid:ok zero numérico e conversão de grau (geometria)
    var s = L + dot(u, v); if (s < COMP_MIN) return null;
    return { P: rp(mais(longe, u, s)), comp: s, encurta: c < 0 };
  }

  /* a ponta está solta? (o traço à mão pergunta antes de encurtar o tubo: js/biminstui.js) */
  function solta(estado, id, ponta, avaliarFam) {
    id = tirarId(id); var t = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (x) { return String(x.id) === id; })[0];
    return !!t && !!livresDe(BI().rede(estado, avaliarFam || null), id, t)[ponta];
  }

  var HidCanto = { VERSAO: 2, solta: solta, SOBRA_MAX: SOBRA_MAX, DESENCONTRO_MAX: DESENCONTRO_MAX, DEGRAU: DEGRAU, ligar: ligar, esticar: esticar, noEixo: noEixo };
  global.HidCanto = HidCanto;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCanto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
