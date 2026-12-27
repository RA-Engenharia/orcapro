/* =====================================================================
 * biminstgeoreal-quente.js (HidGeoRealQuente) — A FORMA PRÓPRIA DAS PEÇAS DE ÁGUA QUENTE (motor PURO, ES5). 26/12/2026.
 *
 * Pedido do RT da RA: o 3D de cada peça igual à foto do catálogo. Sem estas formas a bucha, a transição
 * rosca fêmea e o tê de transição saíam como redução, ou não saíam. Só desenha quando a ficha tem as medidas: os números vêm de
 * HidGeoDados (campo `det`, gerado por tools/gerar-hidgeo-dados.js a partir dos desenhos da FT/manual Amanco); o que o desenho não
 * cota (nervura, degrau interno, chanfro) é forma de desenho e não muda nenhuma face nem diâmetro.
 *
 *   conexao(G, c, eixos, o) → { partes, portas, cotas } ou null (null = a construção de sempre segue)
 * ⚠ PORTA só onde entra tubo: a ponta roscada não tem porta.
 * Teste: node tools/test-hid-geo-quente.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  var MM = 0.001;
  function n(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function nrmz(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); return l > 1e-12 ? mul(a, 1 / l) : [0, 0, 0]; }
  function pv(p) { return Array.isArray(p) ? p : [n(p.x), n(p.y), n(p.z)]; }
  var BSP = { "1/2": [20.955, 1.814], "3/4": [26.441, 1.814], "1": [33.249, 2.309], "1 1/4": [41.910, 2.309], "1 1/2": [47.803, 2.309], "2": [59.614, 2.309],
              "2 1/2": [75.184, 2.309], "3": [87.884, 2.309], "4": [113.030, 2.309] };
  function normRosca(r) { return String(r || "").replace(/[”"″]/g, "").replace(/\./g, " ").replace(/\s+/g, " ").trim(); }

  /* a linha da ficha deste DN: "22x15" (bucha) ou "15x1/2" (rosca) — as chaves trazem aspas como no catálogo */
  function cota(G, material, tipo, dn, dn2, rosca) {
    var reg = ((((G.dados ? G.dados() : {}).conexoes || {})[material] || {})[tipo]) || {};
    var alvo = String(dn) + "x" + (tipo === "bucha" ? String(dn2) : normRosca(rosca));
    var k = Object.keys(reg).filter(function (x) { return normRosca(x).replace(/ /g, "") === alvo.replace(/ /g, ""); })[0];
    return k && reg[k].det ? { v: reg[k], k: k } : null;
  }

  function varrer(G, m, F, d, ext, int, segs) {
    var p = ext.concat(int.slice().reverse()).map(function (q) { return [q[0] * MM, q[1] * MM]; });
    G.varrer(m, G.reta(F, d), p, segs, true);
  }
  function parte(G, papel, F, d, ext, int, segs) { var m = new G.Malha(); varrer(G, m, F, d, ext, int, segs); return { papel: papel, malha: m }; }
  function porta(dir, z, pb, dn, ramal) { return { trecho: null, lado: 0, dir: dir, recuo: (z - pb) * MM, z: z * MM, pb: pb * MM, dn: dn, ramal: !!ramal }; }
  /* a bucha de latão com os filetes: entra `prof` mm a partir da face F, andando em d (para dentro da peça) */
  function latao(G, F, d, rosca, prof, segs, papel) {
    var rs = BSP[normRosca(rosca)]; if (!rs) return null;
    var p = rs[1], rM = rs[0] / 2, rm = rM - 0.640327 * p, rL = rM + 1.6, int = [[0.3, rM + 0.2]];
    for (var k = 0; 0.8 + k * p / 2 < prof - 0.4; k++) int.push([0.8 + k * p / 2, k % 2 ? rM : rm]);
    int.push([prof, rm]);
    return parte(G, papel || "latao", F, d, [[0.3, rL - 0.3], [0.6, rL], [prof, rL]], int, segs);
  }

  /* BUCHA DE REDUÇÃO macho/fêmea: a face da boca (do tubo menor) em -L/2, a espiga vai até +L/2 */
  function bucha(G, det, L, dP, dnP, dnG, dirP, segs) {
    var rE = det.espiga / 2, rB = det.boca / 2, rP = rB - Math.min(2.2, Math.max(1, rE - rB)), F = mul(dP, L / 2 * MM), d = mul(dP, -1), ext;
    if (det.aro) ext = [[0, det.aro / 2 - 0.6], [0.6, det.aro / 2], [Math.min(4, L * 0.12), det.aro / 2], [Math.min(4, L * 0.12) + 0.8, rE], [L - 0.8, rE], [L, rE - 0.8]];
    else if (det.colar) ext = det.colar > det.espiga ? [[0, det.colar / 2 - 0.6], [0.6, det.colar / 2], [det.prof, det.colar / 2], [det.prof + 1.5, rE], [L - 0.8, rE], [L, rE - 0.8]]
      : [[0, det.colar / 2 - 0.6], [0.6, det.colar / 2], [Math.max(1, L - det.prof - 2), det.colar / 2], [Math.max(2, L - det.prof - 1), rE], [L - 0.8, rE], [L, rE - 0.8]];
    else ext = [[0, rE - 0.8], [0.8, rE], [L - 0.8, rE], [L, rE - 0.8]];
    var int = [[0, rB + 0.4], [0.4, rB], [det.prof, rB], [det.prof, rP], [L, rP]];
    return { partes: [parte(G, "corpo", F, d, ext, int, segs)], portas: [porta(dP, L / 2, det.prof, dnP, false), porta(mul(dP, -1), L / 2, 0, dnG, false)] };
  }

  /* TRANSIÇÃO ROSCA FÊMEA: bolsa soldável de um lado, rosca com latão do outro (desenho cpvc-luva-transicao-d) */
  function transicao(G, det, rosca, dS, dn, segs) {
    var L = det.L, rS = det.odBolsa / 2, rR = det.odRosca / 2, rb = det.boca / 2, lr = Math.min(det.profRosca, L - det.prof - 1.5);
    var rs = BSP[normRosca(rosca)]; if (!rs || !(lr > 4)) return null;
    var u1 = L - lr - Math.min(5, (L - lr) * 0.25);   /* onde a bolsa começa a abrir para o lado da rosca */
    var F = mul(dS, L / 2 * MM), d = mul(dS, -1), rInsert = rs[0] / 2 + 1.55, furo = Math.min(rb - 1.2, rs[0] / 2 - 1.5);
    var ext = [[0, rS - 0.6], [0.6, rS], [u1, rS], [u1 + Math.max(1.5, (rR - rS) * 0.7), rR], [L - 0.8, rR], [L, rR - 0.8]];
    var int = [[0, rb + 0.4], [0.4, rb], [det.prof, rb], [det.prof, furo], [L - lr, furo], [L - lr, rInsert], [L, rInsert]];
    var partes = [parte(G, "corpo", F, d, ext, int, segs)], lt = latao(G, mul(dS, -L / 2 * MM), dS, rosca, lr, segs);
    if (lt) partes.push(lt);
    return { partes: partes, portas: [porta(dS, L / 2, det.prof, dn, false)] };
  }

  /* TÊ DE TRANSIÇÃO: corrida soldável e saída central com rosca (desenho cpvc-te-transicao-d) */
  function teTransicao(G, det, rosca, dA, dB, dR, dn, segs) {
    var L = det.L, rC = det.odBolsa / 2, rb = det.boca / 2, rR = det.odRosca / 2, H = det.alt - rC, rs = BSP[normRosca(rosca)];
    if (!rs || !(H > rC + 4)) return null;
    var lr = Math.min(16.5, H - rC - 1), furo = Math.min(rb - 1.2, rs[0] / 2 - 1.5), rInsert = rs[0] / 2 + 1.55;
    var F = mul(dA, L / 2 * MM), d = mul(dA, -1);
    var ext = [[0, rC - 0.6], [0.6, rC], [L - 0.6, rC], [L, rC - 0.6]];
    var int = [[0, rb + 0.4], [0.4, rb], [det.prof, rb], [det.prof, rb - 1.5], [L - det.prof, rb - 1.5], [L - det.prof, rb], [L - 0.4, rb], [L, rb + 0.4]];
    var partes = [parte(G, "corpo", F, d, ext, int, segs)];
    var rBase = Math.min(rC, rR);
    partes.push(parte(G, "corpo", mul(dR, (rb - 1) * MM), dR, [[0, rBase], [H - lr - 2 - (rb - 1), rBase], [H - lr - (rb - 1), rR], [H - 0.8 - (rb - 1), rR], [H - (rb - 1), rR - 0.8]],
      [[0, furo], [H - lr - (rb - 1), furo], [H - lr - (rb - 1), rInsert], [H - (rb - 1), rInsert]], segs));
    var lt = latao(G, mul(dR, H * MM), mul(dR, -1), rosca, lr, segs); if (lt) partes.push(lt);
    return { partes: partes, portas: [porta(dA, L / 2, det.prof, dn, false), porta(dB, L / 2, det.prof, dn, false)] };
  }

  /* LUVA DE CORRER CPVC: corpo, colar nas duas bocas e o anel de borracha (desenho cpvc-luva-correr-d; corpo e colar do manual) */
  function luvaCorrer(G, det, dA, dn, segs) {
    var L = det.L, rA = det.colarOd / 2, rC = det.corpo / 2, b = det.colarL, rb = det.boca / 2, F = mul(dA, L / 2 * MM), d = mul(dA, -1);
    var ext = [[0, rA - 0.8], [0.8, rA], [b, rA], [b + 1.5, rC], [L - b - 1.5, rC], [L - b, rA], [L - 0.8, rA], [L, rA - 0.8]];
    var gr = Math.max(1.5, (rC - rb) * 0.5), int = [[0, rb + 1], [2, rb + 1], [2, rb + gr], [6, rb + gr], [6, rb], [L - 6, rb], [L - 6, rb + gr], [L - 2, rb + gr], [L - 2, rb + 1], [L, rb + 1]];
    var partes = [parte(G, "corpo", F, d, ext, int, segs)];
    [[F, d], [mul(dA, -L / 2 * MM), dA]].forEach(function (q) { partes.push(parte(G, "anel", q[0], q[1], [[1.6, rb + gr], [5.6, rb + gr]], [[1.6, rb + 0.2], [5.6, rb + 0.2]], segs)); });
    return { partes: partes };
  }

  /* ================= PPR: peças cotadas só na ficha técnica (dados em HidGeoDados.ft, por código) ================= */
  function perp(d) { var a = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; var k = a[0] * d[0] + a[1] * d[1] + a[2] * d[2]; return nrmz(add(a, mul(d, -k))); }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function em(C, d, s) { return add(C, mul(d, s * MM)); }   /* ponto a s mm de C na direção d */
  /* trecho de parede entre s0 e s1 a partir de C, raio externo re e interno ri, com as quinas externas quebradas */
  function tubo(G, papel, C, d, s0, s1, re, ri, segs, ch) {
    var c = ch == null ? 0.8 : ch;
    return parte(G, papel, C, d, [[s0, re - c], [s0 + c, re], [s1 - c, re], [s1, re - c]], [[s0, Math.max(0.05, ri)], [s1, Math.max(0.05, ri)]], segs);
  }
  /* boca soldável: a face fica em F, a peça segue em d por `len` mm */
  function boca(G, F, d, re, rb, prof, len, segs) {
    return parte(G, "corpo", F, d, [[0, re - 0.7], [0.7, re], [len, re]], [[0, rb + 0.4], [0.4, rb], [Math.min(prof, len - 0.2), rb], [Math.min(prof, len - 0.2), rb - 2], [len, rb - 2]], segs);
  }
  function bola(G, C, d, r, segs) {
    var ext = [], i, a;
    for (i = 1; i < 12; i++) { a = Math.PI * i / 12; ext.push([-r * Math.cos(a), r * Math.sin(a)]); }
    return parte(G, "corpo", C, d, ext, [[ext[0][0], 0.05], [ext[10][0], 0.05]], segs);
  }
  /* as nervuras de aperto da foto: frisos ao longo do anel */
  function frisos(G, partes, C, d, s0, s1, r, qt) {
    var u = perp(d), v = cruz(d, u), k, a, o;
    for (k = 0; k < qt; k++) {
      a = 2 * Math.PI * k / qt; o = add(mul(u, Math.cos(a) * r), mul(v, Math.sin(a) * r));
      partes.push(tubo(G, "corpo", add(C, mul(o, MM)), d, s0, s1, 1.4, 0, 8, 0.5));
    }
  }
  function sextavado(G, papel, C, d, s0, s1, r, ri) { return tubo(G, papel || "cromado", C, d, s0, s1, r, ri, 6, 1.2); }
  /* rosca macho: a ponta fica em F, os filetes entram `len` mm na direção d */
  function macho(G, F, d, rosca, len, segs) {
    var rs = BSP[normRosca(rosca)]; if (!rs) return null;
    var p = rs[1], rM = rs[0] / 2, rm = rM - 0.640327 * p, ext = [[0, rm - 0.8]], k;
    for (k = 1; k * p / 2 < len - 0.4; k++) ext.push([k * p / 2, k % 2 ? rM : rm]);
    ext.push([len, rm]);
    return parte(G, "cromado", F, d, ext, [[0, rm - 2.2], [len, rm - 2.2]], segs);
  }
  /* saída com rosca fêmea: anel nervurado de PPR com o inserto de metal; a face fica a `face` mm do eixo, na direção d */
  function saidaRosca(G, partes, C, d, de, face, rCorpo, rAnel, rosca, segs, machoLen) {
    var rs = BSP[normRosca(rosca)]; if (!rs) return false;
    var ri = rs[0] / 2 + 1.55, prof = Math.max(6, Math.min(15, face - de - 1)), u = face - Math.max(8, (face - de) * 0.65);
    rAnel = Math.max(rAnel, ri + 2);
    partes.push(tubo(G, "corpo", C, d, 0, u + 1, rCorpo, rs[0] / 2 - 1.5, segs));
    partes.push(tubo(G, "corpo", C, d, u, face, rAnel, ri, segs, 1.5));
    frisos(G, partes, C, d, u + 1.5, face - 1.5, rAnel - 0.2, 6);
    if (machoLen) { partes.push(tubo(G, "cromado", C, d, face - 0.3, face + 2, ri, rs[0] / 2 - 2.5, segs)); partes.push(macho(G, em(C, d, face + 2 + machoLen), mul(d, -1), rosca, machoLen, segs)); }
    else partes.push(latao(G, em(C, d, face), mul(d, -1), rosca, prof, segs, "cromado"));
    return true;
  }

  var FT = {};
  FT.trans_f = function (G, t, e, dirs, segs) {   /* bolsa de um lado, rosca fêmea do outro */
    var S = dirs[0], R = mul(S, -1), h = t.L / 2, rS = t.odBolsa / 2, rR = Math.max(t.od / 2, rS), rb = t.boca / 2, rs = BSP[normRosca(e.rosca)];
    if (!rs) return null;
    var F = mul(S, h * MM), ri = rs[0] / 2 + 1.55, pr = Math.min(t.rosca, t.L - t.prof - 2), u = Math.max(t.prof - 2, t.L - pr - 8), partes = [];
    partes.push(boca(G, F, R, rS, rb, t.prof, u + 1, segs));
    partes.push(parte(G, "corpo", F, R, [[u, rS], [u + 2, rR], [t.L - 1.5, rR], [t.L, rR - 1.5]], [[u, rs[0] / 2 - 1.5], [t.L - pr, rs[0] / 2 - 1.5], [t.L - pr, ri], [t.L, ri]], segs));
    frisos(G, partes, F, R, u + 3, t.L - 3, rR - 0.2, 6);
    partes.push(latao(G, mul(R, h * MM), S, e.rosca, pr, segs, "cromado"));
    return { partes: partes, portas: [porta(S, h, t.prof, e.dn, false)] };
  };
  FT.trans_m = function (G, t, e, dirs, segs) {   /* bolsa de um lado, rosca macho do outro */
    var S = dirs[0], R = mul(S, -1), h = t.L / 2, rS = t.odBolsa / 2, rR = rS * 1.32, rb = t.boca / 2, rs = BSP[normRosca(e.rosca)];
    if (!rs) return null;
    var corpo = t.L - t.rosca, u = Math.max(t.prof - 1, corpo * 0.45), F = mul(S, h * MM), partes = [], fu = Math.max(3, Math.min(t.furo / 2, rs[0] / 2 - 2.5));
    partes.push(boca(G, F, R, rS, rb, t.prof, u + 1, segs));
    partes.push(parte(G, "corpo", F, R, [[u, rS], [u + 2, rR], [corpo - 3.5, rR], [corpo - 2, rS * 0.9]], [[u, fu], [corpo - 2, fu]], segs));
    frisos(G, partes, F, R, u + 3, corpo - 5, rR - 0.2, 6);
    partes.push(tubo(G, "cromado", F, R, corpo - 2.5, corpo + 0.5, rs[0] / 2 + 1, fu, segs));
    partes.push(macho(G, mul(R, h * MM), S, e.rosca, t.rosca - 0.5, segs));
    return { partes: partes, portas: [porta(S, h, t.prof, e.dn, false)] };
  };
  FT.drywall = function (G, t, e, dirs, segs) {   /* ponta de tubo, corpo com rosca fêmea e a aba de fixação */
    var S = dirs[0], R = mul(S, -1), h = t.L / 2, rB = t.od / 2, rP = t.ponta / 2, rs = BSP[normRosca(e.rosca)];
    if (!rs) return null;
    var F = mul(S, h * MM), boss = Math.min(t.L * 0.55, t.rosca + 10), u = t.L - boss, partes = [], ri = rs[0] / 2 + 1.55, v = perp(S);
    partes.push(tubo(G, "corpo", F, R, 0, u + 0.5, rP, t.furo / 2, segs));
    partes.push(tubo(G, "corpo", F, R, u, t.L, rB, ri, segs, 1.2));
    partes.push(latao(G, mul(R, h * MM), S, e.rosca, t.rosca, segs, "cromado"));
    partes.push(tubo(G, "corpo", F, R, u, u + 4.5, rB * 1.45, rP, segs, 1));
    partes.push(tubo(G, "corpo", add(F, mul(v, -rB * 1.35 * MM)), R, u, t.L, 4, 0, 4, 0.5));
    return { partes: partes, portas: [porta(S, h, 0, e.dn, false)] };
  };
  FT.porca_f = function (G, t, e, dirs, segs) {   /* bolsa + corpo de PPR, pescoço de metal e porca louca com rosca fêmea */
    var S = dirs[0], R = mul(S, -1), h = t.L / 2, rS = t.odBolsa / 2, rC = t.od / 2, rb = t.boca / 2, rs = BSP[normRosca(e.rosca)];
    if (!rs) return null;
    var F = mul(S, h * MM), u = t.prof + 1, nut = Math.min(t.rosca + 8, (t.L - t.corpo) * 0.75), ri = rs[0] / 2, partes = [];
    partes.push(boca(G, F, R, rS, rb, t.prof, u + 1, segs));
    partes.push(tubo(G, "corpo", F, R, u, t.corpo, rC, rb - 3, segs, 1.5));
    frisos(G, partes, F, R, u + 2, t.corpo - 2, rC - 0.2, 6);
    partes.push(tubo(G, "cromado", F, R, t.corpo - 0.5, t.L - nut + 0.5, Math.min(rC * 0.62, ri + 3), ri - 3, segs));
    partes.push(sextavado(G, "cromado", F, R, t.L - nut, t.L - nut * 0.35, Math.min(rC * 0.95, ri + 8), ri));
    partes.push(tubo(G, "cromado", F, R, t.L - nut * 0.4, t.L, ri + 3, ri, segs));
    return { partes: partes, portas: [porta(S, h, t.prof, e.dn, false)] };
  };
  FT.joelho_f = function (G, t, e, dirs, segs, ehMacho) {
    var S = dirs[0], Q = dirs[1], rS = t.od / 2, rb = t.boca / 2, partes = [];
    if (!Q) return null;
    partes.push(boca(G, mul(S, t.face * MM), mul(S, -1), rS, rb, t.prof, t.face, segs));
    partes.push(bola(G, [0, 0, 0], S, rS, segs));
    if (!saidaRosca(G, partes, [0, 0, 0], Q, rS * 0.6, t.rosca, rS, rS * 1.28, e.rosca, segs, ehMacho ? 14 : 0)) return null;
    return { partes: partes, portas: [porta(S, t.face, t.prof, e.dn, false)] };
  };
  FT.joelho_m = function (G, t, e, dirs, segs) { return FT.joelho_f(G, t, e, dirs, segs, true); };
  FT.joelho_porca = function (G, t, e, dirs, segs) {
    var S = dirs[0], Q = dirs[1], rS = t.odBolsa / 2, rb = t.boca / 2, rs = BSP[normRosca(e.rosca)], partes = [];
    if (!Q || !rs) return null;
    var face = t.larg - rS, topo = t.alt - rS, ri = rs[0] / 2, nut = 14, u = Math.max(rS + 6, topo - nut - 7);
    if (!(face > rS * 0.6 && topo - nut > u)) return null;
    partes.push(boca(G, mul(S, face * MM), mul(S, -1), rS, rb, t.prof, face, segs));
    partes.push(bola(G, [0, 0, 0], S, rS, segs));
    partes.push(tubo(G, "corpo", [0, 0, 0], Q, 0, rS + 2, rS, rb - 3, segs, 0.3));
    partes.push(tubo(G, "corpo", [0, 0, 0], Q, rS, u, rS * 1.2, rb - 3, segs, 1.5));
    frisos(G, partes, [0, 0, 0], Q, rS + 2, u - 2, rS * 1.2 - 0.2, 6);
    partes.push(tubo(G, "cromado", [0, 0, 0], Q, u - 0.5, topo - nut + 0.5, Math.min(rS * 0.75, ri + 3), ri - 3, segs));
    partes.push(sextavado(G, "cromado", [0, 0, 0], Q, topo - nut, topo - nut * 0.35, Math.max(rS * 1.05, ri + 4), ri));
    partes.push(tubo(G, "cromado", [0, 0, 0], Q, topo - nut * 0.4, topo, ri + 3, ri, segs));
    return { partes: partes, portas: [porta(S, face, t.prof, e.dn, false)] };
  };
  FT.misto90 = function (G, t, e, dirs, segs) {   /* bolsa de um lado, ponta do outro */
    var S = dirs[0], Q = dirs[1], rS = t.od / 2, rb = t.boca / 2, rP = t.dePonta / 2, partes = [];
    if (!Q) return null;
    var ombro = Math.max(rS * 0.9, t.ponta - t.prof - 1);
    partes.push(boca(G, mul(S, t.face * MM), mul(S, -1), rS, rb, t.prof, t.face, segs));
    partes.push(bola(G, [0, 0, 0], S, rS, segs));
    partes.push(tubo(G, "corpo", [0, 0, 0], Q, 0, ombro, rS, rP * 0.66, segs, 0.6));
    partes.push(tubo(G, "corpo", [0, 0, 0], Q, ombro - 0.5, t.ponta, rP, rP * 0.66, segs));
    return { partes: partes, portas: [porta(S, t.face, t.prof, e.dn, false), porta(Q, t.ponta, 0, e.dn, false)] };
  };
  FT.misto45 = function (G, t, e, dirs, segs) {
    var face = t.face; if (!(face > 0)) return null;
    var S = dirs[0], Q = dirs[1], rS = t.od / 2, rb = t.boca / 2, rP = t.dePonta / 2, partes = [];
    if (!Q) return null;
    var ombro = Math.max(rS * 0.55, face - t.prof + 2), fim = ombro + t.ponta;
    partes.push(boca(G, mul(S, face * MM), mul(S, -1), rS, rb, t.prof, face, segs));
    partes.push(bola(G, [0, 0, 0], S, rS, segs));
    partes.push(tubo(G, "corpo", [0, 0, 0], Q, 0, ombro, rS, rP * 0.66, segs, 0.6));
    partes.push(tubo(G, "corpo", [0, 0, 0], Q, ombro - 0.5, fim, rP, rP * 0.66, segs));
    return { partes: partes, portas: [porta(S, face, t.prof, e.dn, false), porta(Q, fim, 0, e.dn, false)] };
  };
  function teRosca(G, t, e, dirs, segs, ehMacho) {
    var A = dirs[0], B = dirs[1], Q = dirs[2], h = t.L / 2, rS = t.od / 2, rb = t.boca / 2, partes = [];
    if (!Q) return null;
    var face = rS + Math.max(10, t.odSaida * 0.32);   /* a ficha não cota a altura da saída */
    partes.push(boca(G, mul(A, h * MM), mul(A, -1), rS, rb, t.prof, h + 0.3, segs));
    partes.push(boca(G, mul(B, h * MM), mul(B, -1), rS, rb, t.prof, h + 0.3, segs));
    if (!saidaRosca(G, partes, [0, 0, 0], Q, rb, face, Math.min(rS, t.odSaida / 2) * 0.92, t.odSaida / 2, e.rosca, segs, ehMacho ? 14 : 0)) return null;
    return { partes: partes, portas: [porta(A, h, t.prof, e.dn, false), porta(B, h, t.prof, e.dn, false)], zr: h, zb: face };
  }
  FT.te_f = function (G, t, e, dirs, segs) { return teRosca(G, t, e, dirs, segs, false); };
  FT.te_m = function (G, t, e, dirs, segs) { return teRosca(G, t, e, dirs, segs, true); };
  FT.te_red = function (G, t, e, dirs, segs) {
    var A = dirs[0], B = dirs[1], Q = dirs[2], h = t.L / 2, rS = t.od / 2, rb = t.boca / 2, rR = t.odRam / 2, partes = [];
    if (!Q) return null;
    partes.push(boca(G, mul(A, h * MM), mul(A, -1), rS, rb, t.prof, h + 0.3, segs));
    partes.push(boca(G, mul(B, h * MM), mul(B, -1), rS, rb, t.prof, h + 0.3, segs));
    partes.push(boca(G, mul(Q, t.zb * MM), mul(Q, -1), rR, t.bocaRam / 2, t.profRam, t.zb - rb + 1, segs));
    return { partes: partes, portas: [porta(A, h, t.prof, e.dn, false), porta(B, h, t.prof, e.dn, false), porta(Q, t.zb, t.profRam, e.dn2, true)], zr: h, zb: t.zb };
  };
  function uniaoDe(G, t, e, dirs, segs, mista) {
    var S = dirs[0], R = mul(S, -1), h = t.L / 2, rS = t.odBolsa / 2, rN = t.odPorca / 2, rb = t.boca / 2, F = mul(S, h * MM), partes = [];
    var a = t.saliencia, b = a + t.porca;
    partes.push(boca(G, F, R, rS, rb, t.prof, a + 2, segs));
    partes.push(tubo(G, "corpo", F, R, a, b, rN, rb - 2, segs, 2.5));
    frisos(G, partes, F, R, a + 2.5, b - 2.5, rN - 0.2, 8);
    partes.push(tubo(G, "anel", F, R, b - 1, b + 0.8, rS * 1.12, rb - 2, segs, 0.2));
    if (mista && BSP[normRosca(e.rosca)]) {
      var ri = BSP[normRosca(e.rosca)][0] / 2 + 1.55;
      partes.push(tubo(G, "corpo", F, R, b + 0.8, t.L, Math.max(rS, ri + 2.5), ri, segs, 1));
      partes.push(latao(G, mul(R, h * MM), S, e.rosca, Math.max(6, t.L - b - 1), segs, "cromado"));
      return { partes: partes, portas: [porta(S, h, t.prof, e.dn, false)] };
    }
    partes.push(boca(G, mul(R, h * MM), S, rS, rb, t.prof, t.L - b, segs));
    return { partes: partes, portas: [porta(S, h, t.prof, e.dn, false), porta(R, h, t.prof, e.dn, false)] };
  }
  FT.uniao = function (G, t, e, dirs, segs) { return uniaoDe(G, t, e, dirs, segs, false); };
  FT.uniao_mista = function (G, t, e, dirs, segs) { return uniaoDe(G, t, e, dirs, segs, true); };
  function flangeDe(G, t, e, dirs, segs, mista) {
    var S = dirs[0], R = mul(S, -1), h = t.L / 2, rS = t.odBolsa / 2, rF = t.odFlange / 2, rb = t.boca / 2, F = mul(S, h * MM), partes = [];
    var esp = Math.max(8, Math.min(16, t.L * 0.14)), a = Math.max(esp + 2, t.face), b = t.L - a, qt = t.odFlange > 150 ? 8 : 4;
    partes.push(boca(G, F, R, rS, rb, t.prof || t.face, h + 0.3, segs));
    if (mista && BSP[normRosca(e.rosca)]) {
      var ri = BSP[normRosca(e.rosca)][0] / 2 + 1.55;
      partes.push(tubo(G, "cromado", F, R, h, t.L, Math.max(rS * 0.92, ri + 3), ri, segs, 1));
      partes.push(latao(G, mul(R, h * MM), S, e.rosca, Math.min(t.face, h - 2), segs, "cromado"));
    } else partes.push(boca(G, mul(R, h * MM), S, rS, rb, t.prof || t.face, h + 0.3, segs));
    partes.push(tubo(G, "anel", F, R, h - 2.5, h + 2.5, rS * 1.08, rb - 2, segs, 0.5));
    [a - esp, b].forEach(function (s0) { partes.push(tubo(G, mista ? "cromado" : "grelha", F, R, s0, s0 + esp, rF, rS * 0.98, segs, 1.5)); });
    var u = perp(S), v = cruz(S, u), rc = (rS + rF) / 2, rp = esp * 0.34, k, g, o, C;
    for (k = 0; k < qt; k++) {
      g = 2 * Math.PI * (k + 0.5) / qt; o = add(mul(u, Math.cos(g) * rc), mul(v, Math.sin(g) * rc)); C = add(F, mul(o, MM));
      partes.push(tubo(G, "porca", C, R, a - esp - 9, b + esp + 9, rp, 0, 10, 0.6));
      partes.push(sextavado(G, "porca", C, R, a - esp - 5.5, a - esp, rp * 1.8, 0));
      partes.push(sextavado(G, "porca", C, R, b + esp, b + esp + 5.5, rp * 1.8, 0));
    }
    var portas = [porta(S, h, t.prof || t.face, e.dn, false)];
    if (!mista) portas.push(porta(R, h, t.prof || t.face, e.dn, false));
    return { partes: partes, portas: portas };
  }
  FT.flange = function (G, t, e, dirs, segs) { return flangeDe(G, t, e, dirs, segs, false); };
  FT.flange_mista = function (G, t, e, dirs, segs) { return flangeDe(G, t, e, dirs, segs, true); };
  FT.sela = function (G, t, e, dirs, segs) {   /* a bolsa em pé sobre a aba curva que abraça o tubo (de = DN maior) */
    var S = dirs[0], R = mul(S, -1), rS = t.od / 2, rb = t.boca / 2, rE = t.odSela / 2, rF = t.odFuro / 2, rT = e.dn / 2, alt = t.alt;
    var F = mul(S, (rT + alt * 0.85) * MM), aba = alt * 0.55, partes = [];
    partes.push(boca(G, F, R, rS, rb, t.prof, alt - aba + 0.5, segs));
    var saia = parte(G, "corpo", F, R, [[alt - aba, rE - 1], [alt - aba + 1, rE], [alt, rE]], [[alt - aba, rb - 2], [alt - 0.5, rb - 2], [alt - 0.5, rF], [alt, rF]], segs < 24 ? 24 : segs);
    var u = perp(S), v = saia.malha.pos, i, x, s, k;
    for (i = 0; i + 2 < v.length; i += 3) {   /* a borda de baixo desce pelos lados do tubo */
      s = (F[0] - v[i]) * S[0] + (F[1] - v[i + 1]) * S[1] + (F[2] - v[i + 2]) * S[2];
      if (s / MM < alt - aba / 2) continue;
      x = Math.min(rT * 0.98, Math.abs(v[i] * u[0] + v[i + 1] * u[1] + v[i + 2] * u[2]) / MM);
      k = (rT - Math.sqrt(rT * rT - x * x)) * MM;
      v[i] += R[0] * k; v[i + 1] += R[1] * k; v[i + 2] += R[2] * k;
    }
    partes.push(saia);
    return { partes: partes, portas: [porta(S, rT + alt * 0.85, t.prof, e.dn2, true)] };
  };
  FT.curva = function (G, t, e, dirs, segs, c) {   /* curva de transposição M/M: tubo dobrado, sem bolsa */
    var A = dirs[0], B = dirs[1] || mul(dirs[0], -1), ax = nrmz(add(B, mul(A, -1))), up = perp(ax), h = t.L / 2;
    if (c && c.cima) { var cu = pv(c.cima), k = cu[0] * ax[0] + cu[1] * ax[1] + cu[2] * ax[2], q = add(cu, mul(ax, -k)); if (Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2]) > 0.5) up = nrmz(q); }
    var R = t.R, sobe = Math.max(2 * R * (1 - Math.cos(40 * Math.PI / 180)), t.de + 4), th = Math.acos(1 - sobe / (2 * R)), x1 = R * Math.sin(th);
    var lado = cruz(ax, up), F = mul(A, h * MM), est = [0], i;
    for (i = 0; i <= 48; i++) est.push(h - 2 * x1 + 4 * x1 * i / 48);
    est.push(t.L);
    function alt(x) { var a = Math.abs(x); if (a <= x1) return sobe - R + Math.sqrt(R * R - a * a); if (a >= 2 * x1) return 0; return R - Math.sqrt(R * R - (a - 2 * x1) * (a - 2 * x1)); }
    var cam = { estacoes: est.map(function (s) { return s * MM; }), em: function (s) {
      var x = s / MM - h, y = alt(x), dy = (alt(x + 0.5) - alt(x - 0.5)), tg = nrmz(add(ax, mul(up, dy)));
      return { p: add(add(F, mul(ax, s)), mul(up, y * MM)), t: tg, u: lado, v: cruz(tg, lado) };
    } };
    var m = new G.Malha(), re = t.de / 2, ri = t.di / 2;
    var laco = [[0, re - 0.6], [0.6, re]].concat(est.slice(1, -1).map(function (s) { return [s, re]; }), [[t.L - 0.6, re], [t.L, re - 0.6], [t.L, ri]], est.slice(1, -1).reverse().map(function (s) { return [s, ri]; }), [[0, ri]]);
    G.varrer(m, cam, laco.map(function (p) { return [p[0] * MM, p[1] * MM]; }), segs < 24 ? segs : 24, true);
    return { partes: [{ papel: "corpo", malha: m }], portas: [porta(A, h, 0, e.dn, false), porta(B, h, 0, e.dn, false)] };
  };

  /* qual forma o projeto quer quando a peça não traz o código (o traçado só sabe tipo, DN e rosca): a de rosca fêmea, a do ponto de água */
  var PADRAO = { transicao: "trans_f", joelho90_transicao: "joelho_f", te_transicao: "te_f", uniao: "uniao", uniao_mista: "uniao_mista", uniao_flangeada: "flange",
                 joelho90_misto: "misto90", joelho45_misto: "misto45", curva_transposicao: "curva", te_reducao: "te_red", sela_derivacao: "sela" };
  var TIPO_DA = { trans_f: "transicao", trans_m: "transicao", drywall: "transicao", porca_f: "transicao", joelho_f: "joelho90_transicao", joelho_m: "joelho90_transicao",
                  joelho_porca: "joelho90_transicao", te_f: "te_transicao", te_m: "te_transicao", uniao: "uniao", uniao_mista: "uniao_mista", flange: "uniao_flangeada",
                  flange_mista: "uniao_flangeada", misto90: "joelho90_misto", misto45: "joelho45_misto", curva: "curva_transposicao", te_red: "te_reducao", sela: "sela_derivacao" };
  function daFicha(G, c) {
    var T = (((G.dados ? G.dados() : {}).ft || {})[c.material]) || {}, k, e;
    if (c.variante && T[c.variante] && TIPO_DA[T[c.variante].forma] === c.tipo) return { cod: c.variante, e: T[c.variante] };
    if (c.variante && T[c.variante]) return null;
    var rs = c.rosca ? normRosca(c.rosca).replace(/ /g, "") : null;
    for (k in T) {
      e = T[k];
      if (e.forma !== PADRAO[c.tipo] || e.dn !== n(c.dn)) continue;
      if (e.rosca && (!rs || normRosca(e.rosca).replace(/ /g, "") !== rs)) continue;
      if (e.dn2 && n(c.dn2) !== e.dn2) continue;
      return { cod: k, e: e };
    }
    return null;
  }
  function pecaFicha(G, c, eixos, o, segs) {
    var a = daFicha(G, c); if (!a) return null;
    var e = a.e, t = e.det, dirs = eixos.map(function (x) { return nrmz(pv(x.dir)); });
    var r = FT[e.forma] ? FT[e.forma](G, t, e, dirs, segs, c) : null; if (!r) return null;
    /* ⚠ o traçado já corta o tubo pela construção de sempre: quando ela existe, as PORTAS são as dela (projeto salvo não muda de metragem) */
    var oo = {}; Object.keys(o || {}).forEach(function (k) { oo[k] = o[k]; }); oo.semReal = true;
    var velho = null; try { velho = G.conexao(c, eixos, oo); } catch (x) { velho = null; }
    var cq = {}; Object.keys((velho && velho.cotas) || {}).forEach(function (k) { cq[k] = velho.cotas[k]; });
    cq.tipo = c.tipo; cq.material = c.material; cq.dn = n(c.dn); cq.codigo = a.cod; cq.L = t.L || t.alt || cq.L; cq.od = t.od || t.odBolsa; cq.pb = t.prof; cq.junta = "soldavel";
    var og = { L: "catalogo", od: "catalogo", pb: "catalogo" };
    if (/^joelho/.test(c.tipo)) { cq.z = t.face || t.rosca || t.larg; og.z = "catalogo"; }
    if (/^te_/.test(c.tipo)) { cq.zr = r.zr; cq.zb = r.zb; og.zr = "catalogo"; og.zb = e.forma === "te_red" && !t.zbForma ? "catalogo" : "proporcao"; }
    cq.origem = og; cq.fontes = [e.f];
    return { partes: r.partes, portas: velho && velho.portas ? velho.portas : r.portas, cotas: cq, aConferir: og.zb === "proporcao", real: true };
  }

  /* ⚠ as formas são montadas em volta da ORIGEM; a peça do projeto está em c (x, y, z). Sem esta mudança a bucha e a transição saíam
     no canto do modelo, e o retrato da ficha (que usa c na origem) não mostrava o defeito */
  function mover(partes, P) {
    partes.forEach(function (q) { var v = q.malha.pos, i; for (i = 0; i + 2 < v.length; i += 3) { v[i] += P[0]; v[i + 1] += P[1]; v[i + 2] += P[2]; } });
    return partes;
  }

  function conexao(G, c, eixos, o) {
    if (!c || (c.material !== "cpvc" && c.material !== "ppr") || !eixos || eixos.length < 1) return null;
    var tipo = c.tipo, dn = n(c.dn), lod = (o || {}).lod, segs = lod === "longe" ? 10 : (lod === "icone" ? 64 : 32);
    var dirs = eixos.map(function (e) { return nrmz(pv(e.dir)); }), q = null, fc = null, r = null;
    if (c.material === "ppr") {
      var pf = pecaFicha(G, c, eixos, o, segs);
      if (pf) { mover(pf.partes, pv(c)); return pf; }
    }
    if (tipo === "uniao" && c.material === "cpvc" && dirs.length >= 2) {
      /* união CPVC: a porca lisa com frisos de aperto da foto. ⚠ Só o desenho muda: cotas e portas são as de sempre */
      var ou = {}; Object.keys(o || {}).forEach(function (k) { ou[k] = o[k]; }); ou.semReal = true;
      var v = G.conexao(c, eixos, ou); if (!v || !v.cotas || !(v.cotas.L > 0 && v.cotas.pb > 0)) return null;
      var k = v.cotas, tu = { L: k.L, porca: k.L * 0.56, saliencia: k.L * 0.22, odPorca: k.odPorca || k.od * 1.3, odBolsa: k.od, prof: k.pb, boca: k.de };
      var ru = uniaoDe(G, tu, { dn: dn }, dirs, segs, false), pa = ru.partes.filter(function (p) { return p.papel !== "anel"; });
      var nv = {}; Object.keys(v).forEach(function (x) { nv[x] = v[x]; }); nv.partes = mover(pa, pv(c)); return nv;
    }
    if (tipo === "bucha" && eixos.length === 2) {
      var iP = n(eixos[0].dn) <= n(eixos[1].dn) ? 0 : 1, dnP = n(eixos[iP].dn) || n(c.dn2), dnG = n(eixos[1 - iP].dn) || dn;
      fc = cota(G, c.material, "bucha", Math.max(dnG, dnP), Math.min(dnG, dnP));
      if (!fc) return null;
      r = bucha(G, fc.v.det, fc.v.L, dirs[iP], Math.min(dnP, dnG), Math.max(dnP, dnG), dirs[iP], segs);
    } else if (tipo === "transicao" && c.material === "cpvc") {
      fc = cota(G, "cpvc", "transicao", dn, null, c.rosca); if (!fc) return null;
      r = transicao(G, fc.v.det, c.rosca, dirs[0], dn, segs);
    } else if (tipo === "te_transicao" && c.material === "cpvc" && eixos.length === 3) {
      fc = cota(G, "cpvc", "te_transicao", dn, null, c.rosca); if (!fc) return null;
      r = teTransicao(G, fc.v.det, c.rosca, dirs[0], dirs[1], dirs[2], dn, segs);
    } else if (tipo === "luva_correr" && c.material === "cpvc" && eixos.length >= 1) {
      var reg = ((((G.dados ? G.dados() : {}).conexoes || {}).cpvc || {}).luva_correr || {})[String(dn)];
      if (!reg || !reg.det) return null;
      /* ⚠ o traçado já encaixa nesta luva: o CORTE DO TUBO (recuo) e as cotas são os de sempre, a metragem não muda. Só a face da boca acompanha
         o desenho: a luva de correr da ficha é mais comprida que a antiga e o tubo passa por dentro dela */
      var oo = {}; Object.keys(o || {}).forEach(function (k) { oo[k] = o[k]; }); oo.semReal = true;
      q = G.conexao(c, eixos, oo); if (!q) return null;
      r = luvaCorrer(G, reg.det, dirs[0], dn, segs);
      var cq = {}; Object.keys(q.cotas || {}).forEach(function (k) { cq[k] = q.cotas[k]; }); cq.tipo = tipo; cq.codigo = reg.codigo; cq.L = reg.det.L; cq.od = reg.det.colarOd;
      cq.origem = { L: "catalogo", od: "catalogo", pb: "catalogo" };
      var meio = reg.det.L / 2000, bocas = q.portas.map(function (b) { var p = {}; Object.keys(b).forEach(function (k) { p[k] = b[k]; }); if (meio >= p.recuo) { p.z = meio; p.pb = meio - p.recuo; } return p; });
      return { partes: mover(r.partes, pv(c)), portas: bocas, cotas: cq, aConferir: !!q.aConferir, real: true };
    }
    if (!r) return null;
    var cot = { tipo: tipo, material: c.material, dn: dn, codigo: fc.v.codigo, L: fc.v.det.L || fc.v.L, od: fc.v.det.odRosca || fc.v.det.aro || fc.v.det.colar || fc.v.det.espiga, pb: fc.v.det.prof,
                junta: "soldavel", origem: { L: "catalogo", od: "catalogo", pb: "catalogo" }, fontes: [fc.v.f] };
    if (tipo === "te_transicao") { cot.zr = fc.v.det.L / 2; cot.zb = fc.v.det.alt - fc.v.det.odBolsa / 2; cot.origem.zr = "catalogo"; cot.origem.zb = "catalogo"; }
    return { partes: mover(r.partes, pv(c)), portas: r.portas, cotas: cot, aConferir: false, real: true };
  }

  /* as ferramentas de desenho também servem às linhas de esgoto e água fria (js/biminstgeoreal-linhas.js) */
  var HidGeoRealQuente = { VERSAO: 1, conexao: conexao, ferramentas: { parte: parte, porta: porta, tubo: tubo, perp: perp, cruz: cruz, em: em, mover: mover, add: add, mul: mul, nrmz: nrmz, pv: pv, n: n } };
  global.HidGeoRealQuente = HidGeoRealQuente;
  if (typeof module !== "undefined" && module.exports) module.exports = HidGeoRealQuente;
})(typeof window !== "undefined" ? window : this);
