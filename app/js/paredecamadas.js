/* =====================================================================
 * paredecamadas.js — A PAREDE EM CAMADAS no 3D e na planta (motor puro,
 * ES5, Node-testável). Metros.
 *
 * Pedido do Rogério (29/11/2026): "toda vez que a gente estiver modelando
 * paredes — fechamento externo, interno, estrutural — eu quero que ela tenha
 * as camadas: vê-las na planta, no corte e no 3D".
 *
 * ANTES: o tipo da parede (js/alvtipos.js) já tinha as camadas com a espessura
 * real, mas o 3D desenhava UMA casca com um material e a planta UM polígono —
 * só o wood frame (js/woodframequadro.js) mostrava as camadas.
 *
 * COMO: este motor NÃO refaz a geometria da parede. Ele parte das peças que o
 * js/bimarq.js (pecasParede) já entrega — com o canto, o vão, o topo inclinado
 * e o X resolvidos — e FATIA cada peça em faixas paralelas ao eixo, uma por
 * camada. Cada faixa é um prisma com o material da camada.
 *
 * O CANTO (L em topo), como o Revit une as camadas: cada camada DOBRA o canto.
 *   · a parede que PASSA leva o acabamento de fora até o canto de fora (o corte
 *     de sempre), o núcleo até o NÚCLEO da outra (passa por baixo do acabamento
 *     de fora da outra) e o acabamento de dentro até a face de dentro da outra;
 *   · a que PARA estende o acabamento de fora até o fim do acabamento de fora da
 *     que passa, e o núcleo e o acabamento de dentro até a face de dentro do
 *     núcleo da que passa.
 *   Com tipos iguais as faixas cobrem o canto sem vão e sem sobra (o teste
 *   confere a área). Meia-esquadria, esquadrar e T: o corte de sempre para todas
 *   as camadas (a linha de esquadria já é a bissetriz das faces).
 *   Antes, com uma casca só, o canto em topo deixava o bloco da parede que passa
 *   aparecer na fachada da outra, numa faixa da largura do núcleo.
 *
 * CAMADA DE 0 mm (pintura) e de 1 mm (massa corrida): ganham espessura VISUAL
 * mínima (MIN_VIS) tirada da camada vizinha em direção ao núcleo — a face que se
 * vê é a da pintura. A espessura total, o quantitativo e o peso NÃO mudam (eles
 * vêm do tipo, não daqui).
 *
 * Teste: node tools/test-paredecamadas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { var n = typeof v === "number" ? v : parseFloat(v); return isFinite(n) ? n : (d == null ? 0 : d); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r6(v) { return Math.round(num(v) * 1e6) / 1e6; }

  var MIN_VIS = 0.001;     /* 1 mm: a menor faixa desenhada no 3D */
  var MIN_PLANTA = 0.003;  /* < 3 mm não vira polígono na planta (a 1:50 é 0,06 mm de papel) */

  /* --------------------------------------------- referencial da parede (o mesmo do js/bimarq.js frameDe) */
  function frameDe(c) {
    var co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0));
    return { cx: num(c.cx, 0), cz: num(c.cz, 0), co: co, si: si, L: num(c.comprimento, 0), t: num(c.espessura, 0), H: num(c.altura, 0),
             y0: num(c.cy, 0) - num(c.altura, 0) / 2, y1: num(c.cy, 0) + num(c.altura, 0) / 2 };
  }
  function aMundo(f, u, w) { return [f.cx + u * f.co + w * f.si, f.cz - u * f.si + w * f.co]; }
  function aLocal(f, x, z) { var dx = x - f.cx, dz = z - f.cz; return [dx * f.co - dz * f.si, dx * f.si + dz * f.co]; }
  function retaLocal(f, P, Q) {
    var a = aLocal(f, P[0], P[1]), b = aLocal(f, Q[0], Q[1]), dw = b[1] - a[1];
    if (Math.abs(dw) < 1e-9) return null;
    var c1 = (b[0] - a[0]) / dw;
    return { c0: a[0] - c1 * a[1], c1: c1 };
  }
  function uEm(l, w) { return l.c0 + l.c1 * w; }

  /* --------------------------------------------- material (3D) e hachura (planta) de cada camada
   * A foto nova do tipo (js/bimarq.js tipoParede) já traz `mat3d` e `hach`; a foto antiga (obras de antes) não —
   * aí vale a regra pelo id/material, que é a mesma do catálogo. */
  function mat3dDe(k) {
    if (k && k.mat3d) return String(k.mat3d);
    var id = String((k && k.id) || ""), m = String((k && k.material) || "");
    if (k && k.face === "nucleo") {
      if (/drywall|seco|steel|^dw|^sf/.test(id + " " + m)) return "cavidade";
      if (/woodframe|^wf/.test(id + " " + m)) return "la";
      if (/blocok/.test(id)) return "eps";
      if (/celular/.test(id)) return "celular";
      if (/vidro/.test(id)) return "vidro";
      if (/solo/.test(id)) return "soloCimento";
      if (/concreto_armado|concreto$|^concreto_/.test(id) && !/bloco/.test(id)) return "concreto";
      if (/bloco_concreto|^bc|concreto/.test(id + " " + m)) return "blocoConcreto";
      if (/tijol|tm_|tl_/.test(id)) return "tijolo";
      return "ceramico";
    }
    if (/^chapisco/.test(id)) return "chapisco";
    if (/^(emboco|reboco|massa_unica)/.test(id)) return "reboco";
    if (/gesso_acart_rf|_rf$/.test(id)) return "chapaRF";
    if (/gesso_acart_ru|_ru$/.test(id)) return "chapaRU";
    if (/gesso_acart|chapa_st|_st$/.test(id)) return "chapaST";
    if (/^gesso/.test(id)) return "gesso";
    if (/massa_corrida/.test(id)) return "massa";
    if (/massa_acrilica/.test(id)) return "massaAcrilica";
    if (/textura/.test(id)) return "textura";
    if (/pintura_acril/.test(id)) return "pinturaExt";
    if (/pintura/.test(id)) return "pintura";
    if (/porcelanato/.test(id)) return "porcelanato";
    if (/ceramica|pastilha/.test(id)) return "ceramica";
    if (/cimenticia|siding/.test(id)) return "cimenticia";
    if (/glass|viu|veu/.test(id)) return "glassmat";
    if (/^osb/.test(id)) return "osb";
    if (/membrana/.test(id)) return "membrana";
    if (/vapor/.test(id)) return "membrana";
    if (/imper/.test(id)) return "imper";
    if (/^la_|^la$|lã/.test(id)) return "la";
    if (/ripa|camara/.test(id)) return "madeira";
    return "reboco";
  }
  function hachDe(k) {
    if (k && k.hach) return String(k.hach);
    var m = mat3dDe(k);
    var H = { cavidade: "la", la: "la", eps: "eps", celular: "celular", vidro: "solido", soloCimento: "bloco", concreto: "concreto", blocoConcreto: "bloco",
              tijolo: "alvenaria", ceramico: "alvenaria", chapisco: "argamassa", reboco: "argamassa", gesso: "gesso", chapaST: "gesso", chapaRU: "gesso",
              chapaRF: "gesso", massa: "fino", massaAcrilica: "fino", textura: "fino", pintura: "fino", pinturaExt: "fino", porcelanato: "ceramica",
              ceramica: "ceramica", cimenticia: "cimenticia", glassmat: "cimenticia", osb: "osb", membrana: "membrana", imper: "imper", madeira: "ripa",
              gessoBloco: "gesso", pastilha: "ceramica", divisoria: "solido" };
    return H[m] || "solido";
  }

  /* --------------------------------------------- quem é parede com camadas aqui
   * Wood frame NÃO: ele tem o quadro dele (js/woodframequadro.js) e a planta dele. Parede sem tipo ou só com o núcleo
   * (parede crua): a casca de sempre — e a alvenaria assentada (js/alvassentamento3d.js) cuida da crua. */
  function ehCamadas(c) {
    if (!c || c.tipo !== "parede" || !c.tipoParede || c.tipoParede.wf) return false;
    var cam = arr(c.tipoParede.camadas);
    if (cam.length < 2) return false;
    var soma = 0; cam.forEach(function (k) { soma += num(k.e, 0); });
    return soma > 0.005;
  }

  /* --------------------------------------------- as camadas na espessura
   * w de "camada": −T/2 na face "fora" (a 1ª da lista) a +T/2 na "dentro" (a última) — a convenção do
   * js/woodframequadro.js posCamadas. No referencial da parede (o do pecasParede), wF = w · sgn, sgn = −1 com as
   * faces invertidas. Devolve as fronteiras REAIS (w0, w1) e as VISUAIS (v0, v1). */
  function layout(c) {
    var tp = c && c.tipoParede, cam = arr(tp && tp.camadas);
    var sgn = c && c.inverterFaces ? -1 : 1;
    if (!cam.length) { var t0 = num(c && c.espessura, 0); return { T: t0, sgn: sgn, nucleo: 0, camadas: [{ id: "nucleo", rotulo: "Núcleo", face: "nucleo", e: t0, w0: -t0 / 2, w1: t0 / 2, v0: -t0 / 2, v1: t0 / 2, mat3d: "ceramico", hach: "alvenaria" }] }; }
    var soma = 0; cam.forEach(function (k) { soma += Math.max(0, num(k.e, 0)); });
    var T = soma > 0 ? soma : num(c.espessura, 0), b = [-T / 2], i;
    cam.forEach(function (k, j) { b.push(b[j] + Math.max(0, num(k.e, 0))); });
    b[b.length - 1] = T / 2;
    var iN = -1; cam.forEach(function (k, j) { if (k.face === "nucleo" && iN < 0) iN = j; });
    if (iN < 0) { var mx = -1; cam.forEach(function (k, j) { if (num(k.e, 0) > mx) { mx = num(k.e, 0); iN = j; } }); }
    /* fronteiras VISUAIS: a camada fina rouba MIN_VIS da vizinha em direção ao núcleo (fora: a de depois; dentro: a de antes) */
    /* ⚠ EM CADEIA: massa acrílica (1 mm) + pintura (0 mm) seguidas — a 1ª versão limitava a fronteira pela de depois e a
       pintura ficava com 0 mm visual (o teste [reta] pegou). Aqui cada fronteira empurra a seguinte até o núcleo, que é grosso. */
    var v = b.slice();
    for (i = 0; i < iN; i++) if (v[i + 1] - v[i] < MIN_VIS) v[i + 1] = v[i] + MIN_VIS;
    for (i = cam.length - 1; i > iN; i--) if (v[i + 1] - v[i] < MIN_VIS) v[i] = v[i + 1] - MIN_VIS;
    if (v[iN + 1] - v[iN] < MIN_VIS) v = b.slice();   /* núcleo mais fino que as camadas finas somadas: sem espessura visual */
    var out = cam.map(function (k, j) {
      return { id: String(k.id || ("c" + j)), rotulo: k.rotulo || "", face: k.face || (j < iN ? "fora" : (j > iN ? "dentro" : "nucleo")), e: Math.max(0, num(k.e, 0)),
               w0: r6(b[j]), w1: r6(b[j + 1]), v0: r6(v[j]), v1: r6(v[j + 1]), mat3d: mat3dDe(k), hach: hachDe(k), idx: j };
    });
    return { T: T, sgn: sgn, nucleo: iN, camadas: out };
  }
  /* intervalo da camada no referencial da parede (frame) — visual ou real */
  function noFrame(L, k, visual) {
    var a = (visual ? k.v0 : k.w0) * L.sgn, z = (visual ? k.v1 : k.w1) * L.sgn;
    return a < z ? [a, z] : [z, a];
  }

  /* --------------------------------------------- o CANTO por camada
   * A reta (u = c0 + c1·w, no local da parede c) onde a camada `k` termina na ponta `ponta` ("ini"/"fim"), ou null =
   * o corte de sempre. porId: { id: parede } do estado (para achar a outra parede do canto). */
  function profundidades(L, f, sOut) {
    /* profundidade a partir da face de FORA DO CANTO (sOut = lado do frame dessa face) de cada fronteira do núcleo */
    var kN = L.camadas[L.nucleo], iv = noFrame(L, kN, false);
    var d = [f.t / 2 - sOut * iv[0], f.t / 2 - sOut * iv[1]].sort(function (a, b) { return a - b; });
    return { f: d[0], c: d[1], T: f.t };
  }
  function pontaDaJunta(c, f, J) {
    /* qual ponta de c encosta em J: a mais perto do EIXO de J */
    var fj = frameDe(J), best = null;
    ["ini", "fim"].forEach(function (p) {
      var P = aMundo(f, p === "ini" ? -f.L / 2 : f.L / 2, 0), q = aLocal(fj, P[0], P[1]);
      var du = Math.max(0, Math.abs(q[0]) - fj.L / 2), d = Math.sqrt(du * du + q[1] * q[1]);
      if (!best || d < best.d) best = { p: p, d: d };
    });
    return best && best.d < fj.t + 0.15 ? best.p : null;
  }
  function linhasCanto(c, f, L, porId) {
    var un = c.uniao || {}, out = { ini: null, fim: null };
    arr(un.juntas).forEach(function (j) {
      if (!j || j.tipo !== "L" || j.modo !== "topo") return;   /* esquadria, esquadrar e T: o corte de sempre */
      /* ⚠ A OUTRA também tem de ser fatiada (revisão 29/11, A1): parede sem tipo, crua, wood frame ou curva continua cortada do jeito de
         sempre — a regra por camada contra ela abria vão de até 9.600 mm² ou sobrepunha no canto. Aí vale o corte de sempre para todas. */
      var J = porId && porId[j.com]; if (!J || J.tipo !== "parede" || !ehCamadas(J) || J.arco || c.arco) return;
      var ponta = pontaDaJunta(c, f, J); if (!ponta || !(ponta === "ini" ? un.ini : un.fim) || out[ponta]) return;
      var fj = frameDe(J); if (!(fj.t > 0)) return;
      var Lj = layout(J);
      /* o lado de FORA do canto de cada uma: o oposto ao lado onde está o corpo da outra */
      var wJc = aLocal(f, fj.cx, fj.cz)[1], wCc = aLocal(fj, f.cx, f.cz)[1];
      var sC = wJc > 0 ? -1 : 1, sJ = wCc > 0 ? -1 : 1;
      var pC = profundidades(L, f, sC), pJ = profundidades(Lj, fj, sJ);
      function retaNaProfJ(d) {
        var wj = sJ * (fj.t / 2 - d), Q = aMundo(fj, 0, wj);
        return retaLocal(f, Q, [Q[0] + fj.co, Q[1] - fj.si]);
      }
      var porCamada = {};
      L.camadas.forEach(function (k, i) {
        var grupo = i === L.nucleo ? "nucleo" : null;
        if (!grupo) {
          var iv = noFrame(L, k, false), d0 = Math.min(f.t / 2 - sC * iv[0], f.t / 2 - sC * iv[1]);
          grupo = d0 < pC.f - 1e-9 ? "fora" : "dentro";
        }
        var l = null;
        if (j.passa) {
          if (grupo === "nucleo") l = retaNaProfJ(pJ.f);
          else if (grupo === "dentro") l = retaNaProfJ(pJ.T);
        } else {
          /* a que para: a "outra" é a que passa — as profundidades são as DELA */
          if (grupo === "fora") l = retaNaProfJ(pJ.f);
          else l = retaNaProfJ(pJ.c);
        }
        porCamada[k.id + "#" + i] = l;
      });
      out[ponta] = porCamada;
    });
    /* T POR CAMADA (30/11/2026 — pendência da noite): a ponta que ENCOSTA na face de outra parede fatiada. O NÚCLEO entra até o
       núcleo da outra (bloco encontra bloco, como no Revit); os acabamentos param na face acabada da outra (o corte de sempre).
       Quem encosta é quem NÃO tem o `abut`: o `abut` com o id desta parede fica na outra (js/bimarq.js juntas, bloco "T"). */
    arr(un.juntas).forEach(function (j) {
      if (!j || j.tipo !== "T") return;
      var J = porId && porId[j.com]; if (!J || J.tipo !== "parede" || !ehCamadas(J) || J.arco || c.arco || !parT(c, J)) return;
      var ab = arr(J.uniao && J.uniao.abut).filter(function (x) { return x && x.com === c.id; })[0]; if (!ab) return;
      var ponta = pontaDaJunta(c, f, J); if (!ponta || !(ponta === "ini" ? un.ini : un.fim) || out[ponta]) return;
      var fj = frameDe(J); if (!(fj.t > 0)) return;
      var s = ab.lado > 0 ? 1 : -1, pJ = profundidades(layout(J), fj, s);
      var Q = aMundo(fj, 0, s * (fj.t / 2 - pJ.f)), l = retaLocal(f, Q, [Q[0] + fj.co, Q[1] - fj.si]);
      if (!l) return;
      var pc2 = {}, kN = L.camadas[L.nucleo]; pc2[kN.id + "#" + L.nucleo] = l;
      out[ponta] = pc2;
      /* M1 (revisão 30/11): o núcleo só entra na faixa de ALTURA da que passa — acima/abaixo dela não há bloco onde entrar */
      out[ponta === "ini" ? "bandaIni" : "bandaFim"] = { y0: fj.y0, y1: fj.y1 };
    });
    return out;
  }
  /* T POR CAMADA — a parede que PASSA: na face do encosto, os acabamentos dela são cortados na largura do NÚCLEO da que encosta
     (é por ali que o bloco dela entra), e só na altura dela. Fora disso o reboco continua até o reboco da outra (o canto de dentro). */
  /* o par é um T DE VERDADE: `quem` encosta em `em` (junta T dos dois lados, o abut fica só em `em`). Fora: X (o bimarq também grava
     abut no X — revisão 30/11, A5: abria vazio de 140 × 26 mm), e o T MÚTUO perto da ponta (cada uma com abut da outra, M1). */
  function parT(quem, em) {
    if (!quem || !em) return false;
    var jq = arr(quem.uniao && quem.uniao.juntas).some(function (j) { return j && j.tipo === "T" && j.com === em.id; });
    var je = arr(em.uniao && em.uniao.juntas).some(function (j) { return j && j.tipo === "T" && j.com === quem.id; });
    var aEm = arr(em.uniao && em.uniao.abut).some(function (x) { return x && x.com === quem.id; });
    var aQuem = arr(quem.uniao && quem.uniao.abut).some(function (x) { return x && x.com === em.id; });
    var xis = arr(quem.uniao && quem.uniao.juntas).concat(arr(em.uniao && em.uniao.juntas)).some(function (j) { return j && j.tipo === "X" && (j.com === em.id || j.com === quem.id); });
    return jq && je && aEm && !aQuem && !xis;
  }
  function vaosT(c, f, porId) {
    var out = [];
    if (c.arco) return out;
    arr(c.uniao && c.uniao.abut).forEach(function (ab) {
      var J = porId && porId[ab.com]; if (!J || J.tipo !== "parede" || !ehCamadas(J) || J.arco || !parT(J, c)) return;
      var fj = frameDe(J), Lj = layout(J), kN = Lj.camadas[Lj.nucleo]; if (!kN || !(fj.t > 0)) return;
      /* só abre se a ponta da que encosta REALMENTE estende o núcleo (a mesma condição do linhasCanto dela) */
      var pj = pontaDaJunta(J, fj, c), uj = J.uniao || {}; if (!pj || !(pj === "ini" ? uj.ini : uj.fim)) return;
      var iv = noFrame(Lj, kN, false);
      function borda(w) { return retaLocal(f, aMundo(fj, 0, w), aMundo(fj, 1, w)); }
      var G0 = borda(iv[0]), G1 = borda(iv[1]); if (!G0 || !G1) return;
      if (uEm(G0, 0) > uEm(G1, 0)) { var tr = G0; G0 = G1; G1 = tr; }
      out.push({ lado: ab.lado > 0 ? 1 : -1, G0: G0, G1: G1, base: num(ab.base, -1e9), topo: num(ab.topo, 1e9), com: ab.com });
    });
    return out;
  }

  /* --------------------------------------------- FATIAS: as peças do corpo → um prisma por camada
   * pecas = BimArq.pecasParede(c, vaos).pecas: { pts:[4×[x,z]] na ordem [A,−t/2] [B,−t/2] [B,+t/2] [A,+t/2], y0, ytopo[4], lin }.
   * Devolve [{ camada, idx, mat3d, hach, face, pts:[4×[x,z]], y0, ytopo[4] }]. visual=true usa as fronteiras visuais. */
  function fatias(c, pecas, porId, visual) {
    if (!ehCamadas(c)) return [];
    var f = frameDe(c), L = layout(c), t = f.t, un = c.uniao || {};
    if (!(t > 0)) return [];
    var cantos = linhasCanto(c, f, L, porId), gapsT = vaosT(c, f, porId), out = [];
    var kNuc = L.camadas[L.nucleo], chaveNuc = kNuc ? kNuc.id + "#" + L.nucleo : null;
    /* ⚠ compara o u nas DUAS faces, não c0/c1 soltos (revisão 29/11, A2): as peças vêm arredondadas a 1e-6 m e, numa parede fina
       girada, c1 = Δu/t desviava 1,5e-5 — o canto falhava em 1 de 6 e as camadas sobrepunham ~1.500 mm² */
    function mesma(l1, l2) { return !!(l1 && l2) && Math.abs(uEm(l1, -t / 2) - uEm(l2, -t / 2)) < 2e-5 && Math.abs(uEm(l1, t / 2) - uEm(l2, t / 2)) < 2e-5; }
    arr(pecas).forEach(function (pc) {
      var P = arr(pc.pts); if (P.length !== 4) return;
      var q = P.map(function (p) { return aLocal(f, p[0], p[1]); });
      var lA = { c0: (q[0][0] + q[3][0]) / 2, c1: (q[3][0] - q[0][0]) / t }, lB = { c0: (q[1][0] + q[2][0]) / 2, c1: (q[2][0] - q[1][0]) / t };
      var ehIni = mesma(lA, un.ini), ehFim = mesma(lB, un.fim);
      var lin = pc.lin || null, y0 = num(pc.y0, f.y0), yt0 = arr(pc.ytopo);
      function yTopo(u) {
        if (lin) return Math.max(y0, num(lin.a, 0) + num(lin.b, 0) * u);
        return num(yt0[0], f.y1);
      }
      L.camadas.forEach(function (k, i) {
        var iv = noFrame(L, k, visual), a = iv[0], z = iv[1];
        if (!(z - a > 1e-7)) return;
        var A = lA, B = lB, chave = k.id + "#" + i;
        if (ehIni && cantos.ini && cantos.ini[chave]) A = cantos.ini[chave];
        if (ehFim && cantos.fim && cantos.fim[chave]) B = cantos.fim[chave];
        function quad(A2, B2) {
          var us = [uEm(A2, a), uEm(B2, a), uEm(B2, z), uEm(A2, z)];
          if (us[1] - us[0] < 1e-6 || us[2] - us[3] < 1e-6) return null;
          return us;
        }
        var ws = [a, a, z, z];
        function emitir(us2, yb, ytMax) {
          var ya = yb != null ? yb : y0, yt = us2.map(function (u) { var v = yTopo(u); return ytMax != null ? Math.min(ytMax, v) : v; });
          if (!(Math.max.apply(null, yt) > ya + 1e-4)) return;
          out.push({ camada: k.id, idx: i, mat3d: k.mat3d, hach: k.hach, face: k.face, rotulo: k.rotulo, e: k.e,
                     pts: us2.map(function (u, n) { var m = aMundo(f, u, ws[n]); return [r6(m[0]), r6(m[1])]; }),
                     y0: r6(ya), ytopo: yt.map(function (v) { return r6(Math.max(ya, v)); }) });
        }
        /* T: a camada de acabamento na face de um encosto é cortada na largura do núcleo da que encosta (na altura dela) */
        var wm = (a + z) / 2, lado = wm > 0 ? 1 : -1;
        var gs = i === L.nucleo ? [] : gapsT.filter(function (g) {
          if (g.lado !== lado) return false;
          var uA = uEm(A, wm), uB = uEm(B, wm);
          return uEm(g.G1, wm) > uA + 1e-6 && uEm(g.G0, wm) < uB - 1e-6;
        }).sort(function (g1, g2) { return uEm(g1.G0, wm) - uEm(g2.G0, wm); });
        if (gs.length) {
          var cur = A;
          gs.forEach(function (g) {
            var e0 = uEm(g.G0, wm) > uEm(cur, wm) ? g.G0 : cur, e1 = uEm(g.G1, wm) < uEm(B, wm) ? g.G1 : B;
            var u1 = quad(cur, e0); if (u1) emitir(u1);
            var ug = quad(e0, e1);
            if (ug) {   /* o trecho do encosto: só acima e abaixo da parede que encosta */
              if (g.base > y0 + 0.01) emitir(ug, y0, g.base);
              if (g.topo < Math.max.apply(null, ug.map(yTopo)) - 0.01) emitir(ug, g.topo, null);
            }
            cur = e1;
          });
          var uz = quad(cur, B); if (uz) emitir(uz);
          return;
        }
        /* M1: núcleo com o T numa ponta — dentro da faixa de altura da que passa usa a reta do T; fora dela, o corte de sempre */
        var bI = ehIni && i === L.nucleo && cantos.bandaIni && A !== lA ? cantos.bandaIni : null, bF = ehFim && i === L.nucleo && cantos.bandaFim && B !== lB ? cantos.bandaFim : null;
        if (bI || bF) {
          var cortes = [y0];
          [bI, bF].forEach(function (b) { if (b) { if (b.y0 > y0 + 1e-4) cortes.push(b.y0); cortes.push(b.y1); } });
          cortes = cortes.sort(function (p, q) { return p - q; }).filter(function (v, n, a2) { return n === 0 || v - a2[n - 1] > 1e-4; });
          cortes.forEach(function (ya, n) {
            var yb = n + 1 < cortes.length ? cortes[n + 1] : null, ym = yb != null ? (ya + yb) / 2 : ya + 1e-3;
            function dentroDe(b) { return b && ym > b.y0 && ym < b.y1; }
            var uq = quad(dentroDe(bI) ? A : lA, dentroDe(bF) ? B : lB);
            if (uq) emitir(uq, ya, yb);
          });
          return;
        }
        var us = quad(A, B);
        if (!us && (A !== lA || B !== lB)) us = quad(lA, lB);   /* a reta do canto não cabe (parede curta): o corte de sempre */
        if (!us) return;
        emitir(us);
      });
    });
    return out;
  }

  /* --------------------------------------------- REQUADRO do vão (só o desenho)
   * No batente, na verga e no peitoril o revestimento DOBRA para dentro do vão (o "requadro" do pedreiro). Sem isto o 3D mostrava
   * o núcleo de lado — o bloco entre os rebocos na lateral da janela. Aqui é uma lâmina de 0,8 mm do acabamento da face de dentro
   * cobrindo a espessura inteira; o QUANTITATIVO do requadro não sai daqui (já existe: P4 "virar camadas" no js/bimarq.js camadasDe).
   * vaos = os aceitos do BimEdit.vaosDasParedes (local: x de −L/2 a L/2, y a partir da base). */
  var REQ = 0.0008;
  function requadros(c, vaos) {
    if (!ehCamadas(c) || !arr(vaos).length) return [];
    var f = frameDe(c), L = layout(c), T = f.t, out = [];
    var kd = L.camadas.filter(function (k) { return k.face === "dentro"; }), ult = kd.length ? kd[kd.length - 1] : L.camadas[L.camadas.length - 1];
    var mat = ult.mat3d === "ar" ? "pintura" : ult.mat3d;
    function caixa(u0, u1, y0, y1) {
      var pts = [[u0, -T / 2], [u1, -T / 2], [u1, T / 2], [u0, T / 2]].map(function (q) { var m = aMundo(f, q[0], q[1]); return [r6(m[0]), r6(m[1])]; });
      out.push({ camada: "requadro", idx: -1, mat3d: mat, hach: "fino", face: "requadro", rotulo: "Requadro", e: 0, pts: pts, y0: r6(f.y0 + y0), ytopo: [r6(f.y0 + y1), r6(f.y0 + y1), r6(f.y0 + y1), r6(f.y0 + y1)] });
    }
    arr(vaos).forEach(function (v) {
      var x0 = num(v.x0), x1 = num(v.x1), y0 = num(v.y0), y1 = Math.min(num(v.y1), f.H);
      if (!(x1 - x0 > 0.02 && y1 - y0 > 0.02)) return;
      if (x0 > -f.L / 2 + 0.01) caixa(x0, x0 + REQ, y0, y1);          /* batente da esquerda (a face olha para dentro do vão) */
      if (x1 < f.L / 2 - 0.01) caixa(x1 - REQ, x1, y0, y1);           /* batente da direita */
      if (y1 < f.H - 0.01) caixa(x0, x1, y1 - REQ, y1);               /* verga (a face de baixo) */
      if (y0 > 0.01) caixa(x0, x1, y0, y0 + REQ);                     /* peitoril */
    });
    return out;
  }

  function area4(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }

  /* --------------------------------------------- PLANTA: o corte horizontal à altura h (mundo)
   * No formato da planta do wood frame (js/desenho2d.js svgWoodFrame): { id, itens:[{k:"camada", hach, camada, rotulo, e, pts}], cotas:[],
   * n, metade }. Camada fina (< MIN_PLANTA) não vira polígono: pintura e massa corrida não se desenham na planta. */
  function planta(c, pecas, h, porId) {
    if (!ehCamadas(c)) return null;
    var fs = fatias(c, pecas, porId, false), itens = [];
    fs.forEach(function (fa) {
      if (fa.e < MIN_PLANTA) return;
      var yTop = Math.max.apply(null, fa.ytopo);
      if (!(h > fa.y0 + 1e-6 && h < yTop - 1e-6)) return;
      itens.push({ k: "camada", hach: fa.hach, camada: fa.camada, rotulo: fa.rotulo, e: fa.e, face: fa.face, pts: fa.pts });   /* face: "fora" | "nucleo" | "dentro" — o desenho do caderno traça o núcleo mais grosso que as camadas (js/desenho2d.js) */
    });
    if (!itens.length) return null;
    var f = frameDe(c), sg = c.inverterFaces ? -1 : 1;
    return { id: String(c.id), itens: itens, cotas: [], n: [r6(sg * f.si), r6(sg * f.co)], metade: f.t / 2, camadas: true };
  }

  var ParedeCamadas = {
    MIN_VIS: MIN_VIS, MIN_PLANTA: MIN_PLANTA,
    ehCamadas: ehCamadas, layout: layout, fatias: fatias, planta: planta, requadros: requadros,
    mat3dDe: mat3dDe, hachDe: hachDe, area4: area4,
    _linhasCanto: function (c, porId) { var f = frameDe(c); return linhasCanto(c, f, layout(c), porId); }
  };

  global.ParedeCamadas = ParedeCamadas;
  if (typeof module !== "undefined" && module.exports) module.exports = ParedeCamadas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
