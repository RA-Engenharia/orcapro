/* =====================================================================
 * concreservatorio.js — RESERVATÓRIO retangular de concreto armado (uma célula): paredes, fundo e tampa como PLACAS
 * por elementos finitos (js/fundplaca.js), com empuxo de água e de terra. Motor PURO (ES5). Cálculo de apoio — o
 * engenheiro responsável confere e assina (ART).
 *
 * Esquema: parede engastada no fundo e nas quinas; no alto, apoiada na tampa (ou livre, sem tampa). Fundo elevado
 * engastado nas paredes; no chão, só recebe o momento do pé da parede e a reação ou a subpressão com ele vazio.
 * Tração nas paredes pela água na parede vizinha, somada à flexão. As barras saem juntas do aço que resiste (ELU) e
 * da abertura de fissura com o reservatório cheio (wk, NBR 6118 17.3.3.2).
 *
 * Elevado sobre pilares nos cantos: cada parede também é VIGA-PAREDE entre dois pilares (tirante no pé, biela e o fundo
 * pendurado nela). Com viga ou parede por baixo de todo o contorno, essa parcela não existe: por isso o apoio é pedido.
 *
 * ⚠ A placa (engaste, Timoshenko) é conferida em tools/test-conc-reservatorio.js; não há exemplo resolvido de
 * reservatório inteiro nas fontes lidas. O conjunto foi comparado, fora do app, com casca 3D por elementos finitos.
 *
 *   ConcReservatorio.calcular({ tipo "elevado"|"apoiado"|"enterrado", apoio "cantos"|"continuo" (só elevado; sem ele vale
 *       "cantos", o mais desfavorável), a, b, H (m, internos), hw (m, lâmina),
 *       t, tf, tc (cm; tc = 0 sem tampa), fck, cob (cm), wk (mm), gs (kN/m³), phi (°), qs (kN/m²),
 *       terra (m, sobre a tampa), na (m, do nível do terreno até a água; vazio = sem água) })
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function FP() { return dep("FundPlaca", "./fundplaca.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  var PI = Math.PI, BITOLAS = [6.3, 8, 10, 12.5, 16], N = 20, GW = 10, GF = 1.4;
  function area(phi) { return PI * phi * phi / 400; }

  /* placa A×B (m) engastada/apoiada/livre por borda; devolve os extremos de Mx e My (kN·m/m) */
  function placa(A, B, h, E, bordas, q, qf) {
    var fix = [], i, j, c = N + 1;
    for (j = 0; j <= N; j++) for (i = 0; i <= N; i++) {
      var no = null, lados = [];
      if (i === 0) lados.push(["x", bordas.x0]); if (i === N) lados.push(["x", bordas.x1]);
      if (j === 0) lados.push(["y", bordas.y0]); if (j === N) lados.push(["y", bordas.y1]);
      lados.forEach(function (l) {
        if (l[1] === "livre") return;
        no = no || { no: j * c + i, rx: false, ry: false };
        /* apoiada: w = 0 ao longo da borda, então a derivada NA borda também; engastada: as duas */
        if (l[1] === "engaste") { no.rx = true; no.ry = true; }
        else if (l[0] === "x") no.ry = true; else no.rx = true;
      });
      if (no) fix.push(no);
    }
    var r = FP().resolver({ A: A, B: B, nx: N, ny: N, E: E, nu: 0.2, h: h, kv: 0, q: q || 0, qf: qf, semDescolar: true, fixos: fix });
    if (!r.ok) return null;
    var o = { Mxp: 0, Mxn: 0, Myp: 0, Myn: 0, My0: 0, Mx0: 0, centroX: r.nos[(N / 2) * c + N / 2].Mx, centroY: r.nos[(N / 2) * c + N / 2].My, w: r.wMax, r: r };
    r.nos.forEach(function (n) { o.Mxp = Math.max(o.Mxp, n.Mx); o.Mxn = Math.min(o.Mxn, n.Mx); o.Myp = Math.max(o.Myp, n.My); o.Myn = Math.min(o.Myn, n.My); });
    for (i = 0; i <= N; i++) o.My0 = Math.min(o.My0, r.nos[i].My);                     /* momento no pé (borda y = 0) */
    for (j = 0; j <= N; j++) o.Mx0 = Math.min(o.Mx0, r.nos[j * c].Mx);                 /* nas quinas (borda x = 0) */
    return o;
  }

  /* barras de uma face: a combinação de menor área que resiste (As) e não abre mais que wkLim sob Ms, Ns de serviço */
  function barras(sec, mat, As, Ms, Ns, wkLim, bitolas) {
    var melhor = null, i, s, lista = bitolas || BITOLAS;
    for (i = 0; i < lista.length; i++) {
      var phi = lista[i]; if (phi / 10 > sec.h / 8 + 1e-9) break;
      for (s = 20; s >= 7; s -= 0.5) {
        var Asp = 100 * area(phi) / s; if (Asp < As - 1e-9) continue;
        var w = abertura(sec, mat, Asp, phi, s, Ms, Ns);
        if (w > wkLim + 1e-9) continue;
        if (!melhor || Asp < melhor.As - 1e-9) melhor = { phi: phi, s: s, As: Asp, wk: w };
        break;
      }
    }
    return melhor;
  }
  /* wk (mm) sob momento Ms (kN·m/m) e tração Ns (kN/m), estádio II */
  function abertura(sec, mat, As, phi, s, Ms, Ns) {
    var V = VG(), ii = V.estadioII(sec, As, 0, mat.alphaE), z = sec.d - ii.x / 3, ys = sec.d - sec.h / 2;
    var Me = Math.abs(Ms) * 100 - Ns * ys, sig = Me > 0 ? (Me / z + Ns) / As : Ns / As;  /* kN/cm² */
    if (!(sig > 0)) return 0;
    var f = phi / 10, hc = Math.min(sec.h / 2, sec.h - sec.d + 7.5 * f), acr = Math.min(s, 15 * f) * hc;
    return V.abertura(f, sig, area(phi) / acr, mat.fctm, mat.Es).wk * 10;
  }

  /* parede como viga-parede entre os dois pilares dos cantos. w = carga de pico (kN/m) das peças que descarregam nela em
     trapézio (rampa `r` em cada ponta), g = carga uniforme; L e h em m, t em cm. Braço do CEB: 0,6·L na parede mais alta que
     o vão, 0,2·(L + 2h) até o dobro e 0,8·h daí em diante. ⚠ usar 0,8·h na parede alta daria menos aço que o necessário */
  function vigaParede(L, h, t, w, r, g, mat) {
    var M = w * (3 * L * L - 4 * r * r) / 24 + g * L * L / 8, R = (w * (L - r) + g * L) / 2, z = L <= h ? 0.6 * L : Math.min(0.2 * (L + 2 * h), 0.8 * h);
    var T = GF * M / z, As = Math.max(T / mat.fyd, M / z / 20), /* em serviço o tirante fica em 200 MPa: ele está no pé, junto da água, e abre fissura */
      Vd = GF * R, VRd = 0.10 * t * Math.min(L, h) * 100 * mat.fcd, arm = null, i, n;
    [10, 12.5, 16, 20].some(function (phi) { n = Math.max(4, 2 * Math.ceil(As / area(phi) / 2 - 1e-9)); arm = { n: n, phi: phi, As: n * area(phi) }; return n <= 8; });
    return { L: L, h: h, M: M, R: R, z: z, T: T, As: As, arm: arm, Vd: Vd, VRd: VRd, faixa: Math.min(0.25 * h - 0.05 * L, 0.2 * L) > 0.1 ? Math.min(0.25 * h - 0.05 * L, 0.2 * L) : 0.1 };
  }

  function calcular(e) {
    var Nc = NC(), V = VG(); e = e || {};
    var tipo = e.tipo === "apoiado" || e.tipo === "enterrado" ? e.tipo : "elevado";
    var a = num(e.a, 0), b = num(e.b, 0), H = num(e.H, 0), hw = num(e.hw, 0), t = num(e.t, 0), tf = num(e.tf, 0), tc = Math.max(0, num(e.tc, 0)), fck = num(e.fck, 30), cob = num(e.cob, 3), wkLim = num(e.wk, 0.2);
    var cantos = tipo === "elevado" && e.apoio !== "continuo";
    var gs = num(e.gs, 18), phi = num(e.phi, 30), qs = Math.max(0, num(e.qs, 0)), terra = Math.max(0, num(e.terra, 0)), na = e.na == null || e.na === "" ? null : num(e.na, null);
    if (!(a > 0 && b > 0 && H > 0)) return Nc.invalido("reservatorio", "Informe o comprimento, a largura e a altura internos.");
    if (!(hw > 0)) return Nc.invalido("reservatorio", "Informe a lâmina d'água.");
    if (hw > H + 1e-9) return Nc.invalido("reservatorio", "A lâmina d'água não pode passar da altura interna.");
    if (!(t > 0 && tf > 0)) return Nc.invalido("reservatorio", "Informe as espessuras da parede e do fundo.");
    if (!(fck >= 20 && fck <= 50)) return Nc.invalido("reservatorio", "fck fora do intervalo do motor (C20 a C50).");
    if (!(cob >= 1.5 && t - cob - 0.5 >= 5 && tf - cob - 0.5 >= 5 && (!tc || tc - cob - 0.5 >= 4) && Math.min(t, tf) - cob >= 7)) return Nc.invalido("reservatorio", "Espessura pequena demais para o cobrimento.");
    if (Math.max(a, b) / H > 4 || H / Math.min(a, b) > 4) return Nc.invalido("reservatorio", "Proporção fora do que este motor cobre (lados e altura com razão de no máximo 4).");
    var mat = V.material(fck); if (!mat.ok) return Nc.invalido("reservatorio", mat.motivo);
    var tm = t / 100, tfm = tf / 100, tcm = tc / 100, La = a + tm, Lb = b + tm, Hv = H + tfm / 2 + (tc ? tcm / 2 : 0), E = mat.Ecs * 1e4;
    var zw = tfm / 2 + hw, p0 = GW * zw, K0 = 1 - Math.sin(phi * PI / 180);
    var agua = function (x, y) { return GW * Math.max(0, zw - y); };
    /* ⚠ empuxo em REPOUSO, não ativo: o fundo, a tampa e as quinas não deixam a parede andar, e sem andar o solo não chega ao
       ativo de Rankine. Com φ = 30° o ativo dava 33 % a menos */
    var solo = function (x, y) {
      var prof = Hv + tcm / 2 + terra - y, p = K0 * (gs * prof + qs);
      if (na != null && prof > na) p = K0 * (gs * na + (gs - GW) * (prof - na) + qs) + GW * (prof - na);
      return Math.max(0, p);
    };
    var bordas = { x0: "engaste", x1: "engaste", y0: "engaste", y1: tc ? "apoio" : "livre" };

    var res = Nc.novo("reservatorio");
    res.norma("ABNT NBR 6118 (17.3.3, 19)");
    res.premissa("Água", "γ = 10 kN/m³, lâmina " + fmt(hw, 2) + " m", "projetista");
    res.premissa("Paredes", "placas engastadas no fundo e nas quinas, " + (tc ? "apoiadas na tampa" : "livres no alto"), "modelo");
    res.premissa("Materiais", "C" + fck + ", CA-50, cobrimento " + fmt(cob, 1) + " cm", "projetista");
    res.premissa("Abertura de fissura admitida", fmt(wkLim, 2) + " mm com o reservatório cheio", num(e.wk, null) == null ? "adotado para estanqueidade — não conferido na norma" : "projetista");
    if (tipo === "enterrado") res.premissa("Solo", "γ = " + fmt(gs, 1) + " kN/m³, φ = " + fmt(phi, 0) + "°, K0 = 1 − sen φ = " + fmt(K0, 3) + " (repouso, a parede não anda)" + (na != null ? ", água a " + fmt(na, 2) + " m" : ", sem lençol freático"), "projetista");
    if (cob < 3) res.ver("Cobrimento para peça em contato com água ou solo (pelo menos 3 cm)", 3, cob, "cm", { soAviso: true, fonte: "adotado — conferir a classe de agressividade" });

    var elems = [], faltou = [];
    /* dimensiona uma face para TODOS os casos [{ M, N, agu }] (característicos; `agu` = vale a fissura): a armadura é a do pior.
       ⚠ não basta o caso de maior M: menos momento com a tração da água pode pedir mais aço.
       ⚠ a altura útil é a da própria barra: `fora` = bitola da camada de fora, quando esta é a de dentro */
    function face(el, i, nome, casos, h, fora) {
      var melhor = null, coube = false;
      casos = casos.filter(function (c, k2) { return k2 === 0 || c.M > 0 || c.N > 0; });
      BITOLAS.forEach(function (phi) {
        if (phi / 10 > h / 8 + 1e-9) return;
        var eixo = cob + (fora || 0) / 10 + phi / 20, s = { bw: 100, h: h, d: h - eixo, dl: eixo }, mn = V.asMin(s, mat).As, As = mn, pior = casos[0], maior = -1, ruim = false;
        casos.forEach(function (c) {
          var Md = GF * c.M, Nd = GF * c.N, Me = Md - Nd * (s.d - h / 2) / 100, a1;
          if (Me > 0) { var f = V.flexao(s, Me * 100, mat); if (!f.ok || f.dupla) { ruim = true; return; } a1 = f.As + Nd / mat.fyd; } else a1 = Nd / mat.fyd;
          if (a1 > maior) { maior = a1; pior = c; } As = Math.max(As, a1);
        });
        if (ruim) return; coube = true;
        var ar = null, min = As, w, volta;
        /* a barra tem de passar na fissura de cada caso com água: sobe a área até o pior caber */
        for (volta = 0; volta < 6; volta++) {
          var novo = null; w = 0;
          casos.forEach(function (c) { var a2 = barras(s, mat, min, c.agu ? c.M : 0, c.agu ? c.N : 0, c.agu ? wkLim : 1e9, [phi]); if (!a2) { novo = false; return; } if (novo !== false && (!novo || a2.As > novo.As)) novo = a2; if (c.agu) w = Math.max(w, a2.wk); });
          if (!novo) { ar = null; break; }
          var igual = ar && Math.abs(novo.As - ar.As) < 1e-9; ar = novo; min = novo.As; if (igual) break;
        }
        if (!ar) return;
        if (!melhor || ar.As < melhor.arm.As - 1e-9) melhor = { face: nome, M: pior.M, N: pior.N, As: As, AsMin: mn, arm: ar, wk: casos.some(function (c) { return c.agu; }) ? w : null, d: s.d, eixo: eixo };
      });
      if (!melhor) faltou.push(el.nome + " (" + nome + "): " + (coube ? "nenhuma barra atende o aço e a fissura — aumente a espessura" : "a espessura não resiste à flexão"));
      el.faces[i] = melhor || { face: nome, M: casos[0].M, N: casos[0].N, As: null, arm: null };
      return melhor ? melhor.arm.phi : 0;
    }
    /* cortante sem estribo (19.4.1), por metro. ⚠ V = metade da maior pressão no menor vão cobre a reação de pico da placa
       (conferido com casca 3D); a tração da água DESCONTA da resistência (σcp negativo) */
    var cortes = [];
    function cortante(el, pMax, menorVao, Nt) {
      var arms = el.faces.filter(function (f) { return f && f.arm; }); if (!arms.length) return;
      var dm = Math.min.apply(null, arms.map(function (f) { return f.d; })), Asm = Math.min.apply(null, arms.map(function (f) { return f.arm.As; }));
      var Vd = GF * pMax * menorVao / 2, scp = -GF * Nt / (100 * el.h);
      var VRd = (0.25 * mat.fctd * Math.max(1, 1.6 - dm / 100) * (1.2 + 40 * Math.min(0.02, Asm / (100 * dm))) + 0.15 * scp) * 100 * dm;
      el.V = { Vd: Vd, VRd1: VRd }; cortes.push(el);
    }

    var paredes = [["Parede de " + fmt(a, 2) + " m", La, b, "a"], ["Parede de " + fmt(b, 2) + " m", Lb, a, "b"]], placas = [], pes = [], pesTerra = 0, k;
    for (k = 0; k < 2; k++) {
      var pw = paredes[k], cheio = placa(pw[1], Hv, tm, E, bordas, 0, agua), terraP = tipo === "enterrado" ? placa(pw[1], Hv, tm, E, bordas, 0, solo) : null;
      if (!cheio || (tipo === "enterrado" && !terraP)) return Nc.invalido("reservatorio", "A placa da parede não fechou: confira as medidas.");
      placas.push({ pw: pw, cheio: cheio, terra: terraP }); pes.push(-cheio.My0);
      if (terraP) pesTerra = Math.max(pesTerra, -terraP.My0);
    }
    var Mpe = Math.max(pes[0], pes[1]);
    var Lext = a + 2 * tm, Bext = b + 2 * tm, Gp = 25 * tm * 2 * (La + Lb) * (H + tcm), Gf = 25 * tfm * Lext * Bext, Gt = 25 * tcm * Lext * Bext, Gs = terra * gs * Lext * Bext;
    /* fundo elevado: na quina parede-fundo vale o MAIOR dos dois momentos, para os dois lados dela */
    var pl = null, apoio = 0, qf2 = GW * hw + 25 * tfm + 1;
    if (tipo === "elevado") {
      pl = placa(La, Lb, tfm, E, { x0: "engaste", x1: "engaste", y0: "engaste", y1: "engaste" }, qf2);
      apoio = Math.max(-pl.My0, -pl.Mx0, Mpe);
    }
    placas.forEach(function (w) {
      var c = w.cheio, tp = w.terra || { Mxp: 0, Mxn: 0, Myp: 0, Myn: 0 };
      var Na = p0 * w.pw[2] / 2;                                 /* tração horizontal: água na parede vizinha (a favor) */
      var el = { nome: w.pw[0], tipo: "parede", lado: w.pw[3], L: w.pw[1], H: Hv, h: t, N: Na, cheio: { Mxp: c.Mxp, Mxn: c.Mxn, Myp: c.Myp, Myn: c.Myn, My0: c.My0 },
        mapa: { n: N, Mx: c.r.nos.map(function (q) { return q.Mx; }), My: c.r.nos.map(function (q) { return q.My; }) }, terra: w.terra ? { Mxp: tp.Mxp, Mxn: tp.Mxn, Myp: tp.Myp, Myn: tp.Myn } : null, faces: [] };
      /* M positivo traciona a face oposta à carga: água → fora; terra → dentro. Vale o pior, cheio ou vazio com terra */
      /* sobre pilares, o fundo fica PENDURADO na parede: tração vertical no pé dela (sem viga por baixo para receber) */
      var Nv = cantos ? qf2 * Math.min(La, Lb) / 2 : 0;
      var casos = function (mAgua, Nn, mTerra) { return [{ M: mAgua, N: Nn, agu: true }].concat(w.terra ? [{ M: mTerra, N: 0, agu: false }] : []); };
      var f1 = face(el, 0, "horizontal, por dentro", casos(-c.Mxn, Na, tp.Mxp), t), f2 = face(el, 1, "horizontal, por fora", casos(c.Mxp, Na, -tp.Mxn), t);
      face(el, 2, "vertical, por dentro", casos(Math.max(-c.Myn, apoio), Nv, tp.Myp), t, f1); face(el, 3, "vertical, por fora", casos(c.Myp, Nv, -tp.Myn), t, f2);
      cortante(el, Math.max(p0, w.terra ? solo(0, 0) : 0), Math.min(Hv, w.pw[1]), Math.max(Na, Nv));
      if (cantos) el.vp = vigaParede(w.pw[1], H + tfm, t, (qf2 + (tc ? 25 * tcm + 1.5 : 0)) * Math.min(La, Lb) / 2, Math.min(La, Lb) / 2, 25 * tm * H, mat);
      elems.push(el);
    });

    /* fundo */
    var fundo = { nome: "Fundo", tipo: "fundo", L: La, B: Lb, h: tf, faces: [] }, Nf = p0 * Hv / 2;
    var aFora = La <= Lb;                                       /* a direção do vão menor, a mais solicitada, vai na camada de fora */
    function duasDirecoes(el, ca, ia, cb2, ib, h, nomes) {
      var pf = 0, dirs = [[ca, ia, nomes[0]], [cb2, ib, nomes[1]]]; if (!aFora) dirs.reverse();
      dirs.forEach(function (q) { pf = face(el, q[1], q[2], q[0], h, pf); });
    }
    var NA1 = "direção do lado de " + fmt(a, 2) + " m, ", NB1 = "direção do lado de " + fmt(b, 2) + " m, ";
    if (tipo === "elevado") {
      var extraY = Math.max(0, -pl.My0 - pes[0]) / 2, extraX = Math.max(0, -pl.Mx0 - pes[1]) / 2;   /* o nó gira mais que o engaste perfeito: o meio ganha a metade da diferença */
      fundo.q = qf2; fundo.borda = apoio; fundo.N = Nf;
      duasDirecoes(fundo, [{ M: apoio, N: Nf, agu: true }], 0, [{ M: apoio, N: Nf, agu: true }], 2, tf, [NA1 + "em cima (junto às paredes)", NB1 + "em cima (junto às paredes)"]);
      duasDirecoes(fundo, [{ M: pl.centroX + extraX, N: Nf, agu: true }], 1, [{ M: pl.centroY + extraY, N: Nf, agu: true }], 3, tf, [NA1 + "embaixo (meio)", NB1 + "embaixo (meio)"]);
    } else {
      /* no chão: a água passa direto ao solo; vazio, o peso das paredes e o que a tampa recebe (terra e sobrecarga inclusive), ou a
         subpressão, empurra o fundo para cima */
      var naTampa = tc ? (25 * tcm + 0.5 + (tipo === "enterrado" ? gs * terra + qs : 1)) * Lext * Bext : 0;
      var subpressao = na != null ? Math.max(0, GW * (Hv + tcm / 2 + tfm / 2 + terra - na)) - 25 * tfm : 0, reac = (Gp + naTampa) / (Lext * Bext), qUp = Math.max(reac, subpressao);
      var sa = placa(La, Lb, tfm, E, { x0: "apoio", x1: "apoio", y0: "apoio", y1: "apoio" }, qUp), en = placa(La, Lb, tfm, E, { x0: "engaste", x1: "engaste", y0: "engaste", y1: "engaste" }, qUp);
      fundo.q = qUp; fundo.borda = Mpe; fundo.N = 0;
      duasDirecoes(fundo, [{ M: Math.max(sa.centroX, Mpe), N: Nf, agu: true }], 0, [{ M: Math.max(sa.centroY, Mpe), N: Nf, agu: true }], 2, tf, [NA1 + "em cima", NB1 + "em cima"]);
      duasDirecoes(fundo, [{ M: Math.max(-en.Mx0, pesTerra, Mpe), N: 0, agu: false }], 1, [{ M: Math.max(-en.My0, pesTerra, Mpe), N: 0, agu: false }], 3, tf, [NA1 + "embaixo", NB1 + "embaixo"]);
      res.pendencia("Fundo no chão: conferir a tensão no terreno (" + fmt((Gp + Gf + Math.max(naTampa, Gt + Gs)) / (Lext * Bext) + GW * hw, 1) + " kPa cheio) com a admissível da sondagem, e o recalque.");
    }
    cortante(fundo, fundo.q, Math.min(La, Lb), Nf);
    elems.push(fundo);
    if (tc) {
      var sob = tipo === "enterrado" ? gs * terra + qs : 1, qt = 25 * tcm + 0.5 + sob, pt = placa(La, Lb, tcm, E, { x0: "apoio", x1: "apoio", y0: "apoio", y1: "apoio" }, qt);
      var tampa = { nome: "Tampa", tipo: "tampa", L: La, B: Lb, h: tc, q: qt, faces: [] };
      duasDirecoes(tampa, [{ M: pt.centroX, N: 0, agu: false }], 0, [{ M: pt.centroY, N: 0, agu: false }], 1, tc, [NA1 + "embaixo", NB1 + "embaixo"]);
      cortante(tampa, qt, Math.min(La, Lb), 0);
      elems.push(tampa);
      res.premissa("Carga na tampa", fmt(qt, 2) + " kN/m² (peso próprio, 0,5 de revestimento e " + (tipo === "enterrado" ? "terra e sobrecarga informadas" : "1,0 de manutenção, NBR 6120 Tabela 10") + ")", "projetista");
      res.pendencia("Tampa calculada apoiada nas paredes: prever em cima, junto a elas, a armadura mínima para a fissura da continuidade.");
      res.pendencia("Abertura de inspeção na tampa: reforçar as bordas (não calculado).");
    }

    cortes.forEach(function (q) { res.ver(q.nome + ": cortante sem estribo", q.V.Vd, q.V.VRd1, "kN/m", { norma: "NBR 6118", item: "19.4.1", obs: q.V.Vd > q.V.VRd1 ? "aumente a espessura" : "" }); });
    elems.forEach(function (q) {
      if (!q.vp) return;
      res.ver(q.nome + " como viga-parede: tirante no pé", q.vp.As, q.vp.arm.As, "cm²", { norma: "NBR 6118", item: "22.4", fonte: "As = Md/(z·fyd), z = " + fmt(q.vp.z, 2) + " m (CEB); até 200 MPa em serviço, pela fissura" });
      res.ver(q.nome + " como viga-parede: compressão da biela", q.vp.Vd, q.vp.VRd, "kN", { fonte: "Vd ≤ 0,10·t·h·fcd, com h até o vão (CEB, adotado)" });
    });
    var piorW = 0, onde = "";
    elems.forEach(function (el3) { el3.faces.forEach(function (f) { if (f.wk != null && f.wk >= piorW) { piorW = f.wk; onde = el3.nome + ", " + f.face; } }); });
    res.ver("Aço e espessura resolvem todas as faces", faltou.length, 0, "", faltou.length ? { obs: faltou.join("; ") } : {});
    res.ver("Maior abertura de fissura (" + onde + ")", piorW, wkLim, "mm", { norma: "NBR 6118", item: "17.3.3.2" });
    res.ver("Parede com pelo menos 15 cm (para concretar e vedar)", 15, t, "cm", { soAviso: true, fonte: "adotado" });

    var vol = a * b * hw, G = Gp + Gf + Gt, out = { tipo: tipo, a: a, b: b, H: H, hw: hw, t: t, tf: tf, tc: tc, fck: fck, cob: cob, wkLim: wkLim, terra: terra, na: na, volume: vol, peso: G, agua: GW * vol, elementos: elems, wkMax: piorW, faltou: faltou };
    if (tipo !== "elevado" && na != null) {
      var U = GW * Lext * Bext * Math.max(0, Hv + tcm / 2 + tfm / 2 + terra - na), Gtot = G + Gs;
      out.empuxo = U;
      res.ver("Flutuação com o reservatório vazio (peso ≥ 1,2 × subpressão)", 1.2 * U, Gtot, "kN", { fonte: "coeficiente adotado" });
    }
    out.apoio = tipo === "elevado" ? (cantos ? "cantos" : "continuo") : null;
    if (tipo === "elevado") {
      res.premissa("Apoio do reservatório", cantos ? "quatro pilares, um em cada canto: as paredes vencem o vão como viga-parede" : "viga ou parede por baixo de todo o contorno, que recebe a carga direto", "projetista");
      res.pendencia("A estrutura de apoio recebe " + fmt(G + GW * vol, 0) + " kN (peso próprio e água)" + (cantos ? ", " + fmt((G + GW * vol) / 4, 0) + " kN por pilar" : "") + ". Pilares, vento e fundação não são calculados aqui.");
      if (cantos) res.pendencia("Viga-parede: ancorar o tirante inteiro além da face do pilar (gancho ou laço) e conferir o esmagamento no topo do pilar; pilar fora do canto não é tratado.");
      else res.pendencia("As vigas sob o contorno precisam ser calculadas com a carga das paredes, do fundo e da água; se forem só pilares, trocar o apoio.");
    }
    res.pendencia("Passagens de tubulação, juntas de concretagem, impermeabilização e retração não são calculadas.");
    out.assinatura = Nc.assinatura(e);
    return res.fechar(out);
  }

  var ConcReservatorio = { calcular: calcular, placa: placa, barras: barras, vigaParede: vigaParede, abertura: abertura };
  global.ConcReservatorio = ConcReservatorio;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcReservatorio;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
