/* =====================================================================
 * biminstgeo.js (HidGeo) — GEOMETRIA PARAMÉTRICA de tubos, conexões, caixas, ralos e
 * registros (motor puro, Node-testável; sem three.js).
 *
 * Pedido do Rogério (17/10/2026): "tem que ficar igual ao projeto de
 * hidrossanitário — famílias idênticas à modelagem real". As conexões eram
 * bolotas, os tubos cilindros lisos sem bolsa e as pontas soltas esferas
 * vermelhas. Aqui cada peça sai com a forma de verdade e as COTAS da norma
 * ou da ficha técnica (js/biminstgeodados.js, gerado de dados-fonte/hidro/).
 *
 * ⚠ ORIGEM DE CADA COTA (vai junto na saída, campo `origem`):
 *   "norma"     — tabela de norma transcrita (NBR 5648/5688/7362/5590/13206);
 *   "catalogo"  — ficha técnica com cotas (regra de leitura no gerador);
 *   "proporcao" — NEM norma NEM catálogo trazem a cota: PROP abaixo, cada
 *                 uma declarada e ajustada às peças que TÊM cota. A saída
 *                 leva aConferir:true. Nunca se pega a cota "parecida" de
 *                 outro DN ou de outro material.
 *   Leitura de desenho que não fecha por conta (ex.: perna do joelho de
 *   esgoto) também sai com aConferir:true (`interpretacao` no gerador).
 *
 * SAÍDA: malhas em coordenadas do MUNDO (metros, Y para cima, a convenção do
 *   viewer), como listas puras { pos:[x,y,z…], nrm:[…], idx:[…], cascas:[[i0,i1]…] }.
 *   Cada casca é um sólido FECHADO (o teste solda as posições e confere que toda
 *   aresta tem exatamente dois triângulos). A tela (js/biminstui.js) só copia
 *   as listas para um BufferGeometry. `partes` separa o que tem acabamento
 *   diferente (corpo de PVC × bucha de latão × canopla cromada × grelha).
 *
 * API para as outras frentes (traçado, louças): tubo(), no(), conexao(),
 *   peca(), registro(), aparencia(), cotasTubo(), cotasConexao(), eixosDoNo().
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arquivo); } catch (e) {} }
    return null;
  }
  function dados() { return dep("HidGeoDados", "./biminstgeodados.js") || { tubos: {}, conexoes: {}, pecas: {}, fontes: {} }; }
  /* a MEDIDA DO PRODUTO (rodada 4 da paridade, 18/10/2026): as conexões de esgoto série normal com as cotas da tabela de
     dimensões da peça de verdade, conferidas contra a ficha (dados-fonte/hidro/geometria/produto-esgoto-serie-normal.json) */
  function produto() { return dep("HidProdutoDados", "./biminstprodutodados.js") || { joelho: {}, linha: {} }; }

  /* ⚠ A MARCA GRAVADA SEGUE A FICHA DA PEÇA (26/12/2026). A marca era fixa por material: o tubo CPVC saía "AMANCO WAVIN" com a lista de material
     citando o código Tigre, e a conexão série R saía "TIGRE" desenhada pela cota Amanco e listada pela Amanco. Vale o fabricante que a ficha lista:
     o da cota que desenha a peça (preferida) quando ela o tem; senão o primeiro dela. Sem ficha, a preferida. */
  var MARCA_DESENHO = { pvc_esgoto: "Tigre", pvc_serie_r: "Amanco Wavin", ppr: "Amanco Wavin", cpvc: "Amanco Wavin" };
  var marcaMemo = {};
  function marcaFicha(classe, material, tipo, dn, preferida) {
    var pref = preferida || MARCA_DESENHO[material] || "", k = classe + "|" + material + "|" + tipo + "|" + dn + "|" + pref;
    if (marcaMemo[k]) return marcaMemo[k];
    var P = dep("HidPecas", "./hidpecas.js"); if (!P || !P.todas) return pref.toUpperCase();
    var nomes = [], f = { classe: classe, material: material };
    if (tipo) f.tipo = tipo;
    P.todas(f).forEach(function (x) { if (x.dn === dn && !nomes.length) nomes = ((x.comercial || {}).fabricante || []).map(function (y) { return String(y.fabricante); }); });
    var r = !nomes.length || nomes.indexOf(pref) >= 0 ? pref : nomes[0];
    return (marcaMemo[k] = r.toUpperCase());
  }
  function real() { return dep("HidGeoReal", "./biminstgeoreal.js"); }   /* marcação do fabricante (js/biminstgeoreal.js) */
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  var MM = 0.001;

  /* ------------------------------------------------------------ vetores */
  function V(x, y, z) { return [x, y, z]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function nrmz(a) { var l = len(a); return l > 1e-12 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 0, 0]; }
  function pv(p) { return Array.isArray(p) ? p : [num(p.x, 0), num(p.y, 0), num(p.z, 0)]; }
  /* um vetor perpendicular a d, sempre o mesmo para o mesmo d (o anel não "gira" de uma peça para a outra) */
  function perp(d) { var ref = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return nrmz(cross(ref, d)); }

  /* ========================================================= MALHA */
  function Malha() { this.pos = []; this.nrm = []; this.idx = []; this.cascas = []; }
  Malha.prototype.v = function (p, n) { this.pos.push(p[0], p[1], p[2]); this.nrm.push(n[0], n[1], n[2]); return this.pos.length / 3 - 1; };
  Malha.prototype.t = function (a, b, c) { this.idx.push(a, b, c); };
  Malha.prototype.abrir = function () { this._i0 = this.idx.length; };
  Malha.prototype.fechar = function () { if (this.idx.length > this._i0) this.cascas.push([this._i0, this.idx.length]); };
  Malha.prototype.tri = function () { return this.idx.length / 3; };

  /* ----------------------------------------------------------- caminhos
   * em(s) → { p, t, u, v } com u × v = t (o anel do perfil vive no plano u,v).
   * estacoes: onde o caminho dobra (o perfil é subdividido ali). */
  function reta(a, d) {
    var u = perp(d), v = cross(d, u);
    return { estacoes: [], em: function (s) { return { p: add(a, mul(d, s)), t: d, u: u, v: v }; } };
  }
  /* cotovelo: chega na face 1 (C + d1·z1), dobra com raio Rb em torno do vértice C e sai pela face 2 (C + d2·z2).
     d1, d2 = direções que SAEM do vértice. Devolve também o comprimento total. */
  function cotovelo(C, d1, d2, z1, z2, Rb, passoAng) {
    var ent = mul(d1, -1), cosd = Math.max(-1, Math.min(1, dot(ent, d2))), del = Math.acos(cosd);
    if (del < 1e-4) { var r0 = reta(add(C, mul(d1, z1)), ent); r0.L = z1 + z2; return r0; }
    var np = nrmz(cross(ent, d2));
    if (len(np) < 0.5) np = perp(d1);
    var tl = Rb * Math.tan(del / 2), lim = 0.92 * Math.min(z1, z2);
    if (tl > lim) { tl = lim; Rb = tl / Math.tan(del / 2); }
    var l1 = z1 - tl, la = Rb * del, l2 = z2 - tl, F1 = add(C, mul(d1, z1)), T1 = add(C, mul(d1, tl));
    var bis = nrmz(add(d1, d2)), O = add(C, mul(bis, Rb / Math.cos(del / 2))), a0 = sub(T1, O);
    var est = [], n = Math.max(2, Math.ceil(del / (passoAng || Math.PI / 12)));
    for (var k = 0; k <= n; k++) est.push(l1 + la * k / n);
    function rot(vv, ang) {   /* Rodrigues em torno de np */
      var c = Math.cos(ang), s = Math.sin(ang);
      return add(add(mul(vv, c), mul(cross(np, vv), s)), mul(np, dot(np, vv) * (1 - c)));
    }
    return { L: l1 + la + l2, Rb: Rb, estacoes: est, em: function (s) {
      var p, t;
      if (s <= l1) { p = add(F1, mul(ent, s)); t = ent; }
      else if (s >= l1 + la) { p = add(add(C, mul(d2, tl)), mul(d2, s - l1 - la)); t = d2; }
      else { var ang = (s - l1) / Rb, r = rot(a0, ang); p = add(O, r); t = nrmz(cross(np, r)); }
      return { p: p, t: t, u: np, v: cross(t, np) };
    } };
  }

  /* --------------------------------------------------------- varredura
   * O perfil é uma lista de pontos [s, r] percorrida SEMPRE no mesmo sentido
   * (do eixo, subindo, ao longo, descendo de volta ao eixo — ou um laço fechado
   * para o tubo oco): com essa regra a normal de cada faixa é (−dr, ds) e os
   * triângulos saem com a face para FORA. Cada segmento do perfil é uma faixa
   * com normais próprias (aresta viva entre faixas, suave na volta). */
  /* ⚠ SEM LISTA POR VÉRTICE (03/12/2026). Abrir a obra de 19 mil peças alocava 21 GB para montar 1,4 GB, e o pico passava de 3,9 GB
     (o js/memvigia.js recarregava o sistema na cara do usuário); mais da metade era daqui: 6 vetores de 3 números por vértice,
     jogados fora na hora. As contas são AS MESMAS, na mesma ordem (a malha sai igual bit a bit: tools/test-pico-abrir.js). */
  var COSSEN = {};
  function cossen(segs) {
    var c = COSSEN[segs]; if (c) return c;
    c = { c: new Float64Array(segs), s: new Float64Array(segs) };
    for (var j = 0; j < segs; j++) { var th = 2 * Math.PI * j / segs; c.c[j] = Math.cos(th); c.s[j] = Math.sin(th); }
    return (COSSEN[segs] = c);
  }
  /* O ACABAMENTO DA CONEXÃO (27/12/2026, js/hidpecamotor.js): 0 = como o perfil vem; 1 = 3D da obra (um passo no canto da borda); 2 = miniatura, folha e bancada (arco inteiro).
     Ligado só enquanto uma conexão é construída (conexaoFeita): tubo, caixa e louça que usam o mesmo varrer não mudam. */
  var PELE = 0;
  function varrer(m, cam, perfil, segs, fechado) {
    if (PELE) { var PMt = dep("HidPecaMotor", "./hidpecamotor.js"); if (PMt) perfil = PMt.arredondar(perfil, fechado, PELE === 2); }
    var cs = segs > 0 && segs < 4096 && segs === Math.floor(segs) ? cossen(segs) : null; if (!cs) return varrerLento(m, cam, perfil, segs, fechado);
    var n = perfil.length, lim = fechado ? n : n - 1, pos = m.pos, nrm = m.nrm, idx = m.idx, CO = cs.c, SE = cs.s;
    m.abrir();
    for (var k = 0; k < lim; k++) {
      var a = perfil[k], b = perfil[(k + 1) % n];
      var ds = b[0] - a[0], dr = b[1] - a[1], L = Math.sqrt(ds * ds + dr * dr); if (L < 1e-9) continue;
      var ns = -dr / L, nr = ds / L, est = cam.estacoes, ss = [a[0]], e, i, nsF = ns, nrF = nr, curvo = a.length > 2 || b.length > 2, sA = a.length > 2 ? a[2] : ns, rA = a.length > 2 ? a[3] : nr, sB = b.length > 2 ? b[2] : ns, rB = b.length > 2 ? b[3] : nr;   /* ponto de arco traz a normal dele */
      for (e = 0; e < est.length; e++) if ((est[e] - a[0]) * (est[e] - b[0]) < -1e-12) ss.push(est[e]);
      ss.push(b[0]);
      if (ss.length > 2) { var asc = b[0] > a[0]; ss = [a[0]].concat(ss.slice(1, -1).sort(function (x, y) { return asc ? x - y : y - x; })).concat([b[0]]); }
      var antV = -1, antC = false;   /* o anel anterior: o 1º vértice (os do anel são seguidos) e se é ponta */
      for (i = 0; i < ss.length; i++) {
        var s = ss[i], f = ss.length === 2 ? i : (Math.abs(ds) > 1e-12 ? (s - a[0]) / ds : i / (ss.length - 1));
        var r = a[1] + dr * f, fr = cam.em(s), o = cam.desloc ? cam.desloc(s) : null, P = o ? add(fr.p, o) : fr.p;
        if (curvo) { ns = sA + (sB - sA) * f; nr = rA + (rB - rA) * f; var lnC = Math.sqrt(ns * ns + nr * nr) || 1; ns /= lnC; nr /= lnC; } else { ns = nsF; nr = nrF; }
        var v0 = pos.length / 3, ponta = r < 1e-9, t = fr.t, t0 = t[0] * ns, t1 = t[1] * ns, t2 = t[2] * ns, j, j3;
        if (ponta) { pos.push(P[0], P[1], P[2]); nrm.push(t0 + 0, t1 + 0, t2 + 0); }
        else {
          var u = fr.u, w = fr.v, u0 = u[0], u1 = u[1], u2 = u[2], w0 = w[0], w1 = w[1], w2 = w[2], P0 = P[0], P1 = P[1], P2 = P[2];
          for (j = 0; j < segs; j++) {
            var co = CO[j], se = SE[j], x0 = u0 * co + w0 * se, x1 = u1 * co + w1 * se, x2 = u2 * co + w2 * se;
            pos.push(P0 + x0 * r, P1 + x1 * r, P2 + x2 * r);
            nrm.push(t0 + x0 * nr, t1 + x1 * nr, t2 + x2 * nr);
          }
        }
        ss[i] = v0 * 2 + (ponta ? 1 : 0);   /* os triângulos saem DEPOIS dos vértices de todos os anéis (a ordem de antes) */
      }
      for (i = 0; i < ss.length; i++) {
        var vB = Math.floor(ss[i] / 2), cB = ss[i] % 2 === 1;
        if (i) for (j = 0; j < segs; j++) {
          j3 = (j + 1) % segs;
          if (!antC && !cB) idx.push(antV + j, antV + j3, vB + j, antV + j3, vB + j3, vB + j);
          else if (!cB) idx.push(antV, vB + j3, vB + j);
          else if (!antC) idx.push(antV + j, antV + j3, vB);
        }
        antV = vB; antC = cB;
      }
    }
    m.fechar();
  }
  function nervura(m, C, d, rad, tg, o) { var PMt = PELE ? dep("HidPecaMotor", "./hidpecamotor.js") : null; if (PMt) PMt.nervura(m, C, d, rad, tg, o); return !!PMt; }   /* só com o acabamento ligado: na conta de colisão e de longe a peça é lisa */
  /* fecha o perfil da peça pelo lado de dentro. ini/fim = { prof, rTubo, parede } quando aquela ponta é BOLSA; null = ponta ou furo direto. Sem o acabamento (PELE 0) sai o furo liso de antes.
     aloj[0|1] = onde o anel de borracha mora, medido da face */
  function comMiolo(ext, L, furo, ini, fim, lod) {
    var PMt = PELE ? dep("HidPecaMotor", "./hidpecamotor.js") : null, fino = lod === "perto" || lod === "icone", s0 = ext[0][0], A = null, B = null, aloj = [null, null];
    if (PMt && ini) A = PMt.bolsa(ext.map(function (q) { return [q[0] - s0, q[1]]; }), { prof: ini.prof, rTubo: ini.rTubo, parede: ini.parede, furo: furo, fino: fino });
    if (PMt && fim) B = PMt.bolsa(ext.slice().reverse().map(function (q) { return [L - q[0], q[1]]; }), { prof: fim.prof, rTubo: fim.rTubo, parede: fim.parede, furo: furo, fino: fino });
    /* ⚠ luva curta (DN 150): as duas bolsas da ficha se encontram no meio e o batente saía com espessura zero (duas faces no mesmo plano). Ele fica com 1,2 mm; a porta não muda */
    if (A && B && ini.prof + fim.prof > L - s0 - 1.2) [A, B].forEach(function (Q) { var np = Q.pts.length, tira = (ini.prof + fim.prof - (L - s0 - 1.2)) / 2; if (np > 2 && Q.pts[np - 1][1] !== Q.pts[np - 2][1]) { Q.pts[np - 1][0] -= tira; Q.pts[np - 2][0] -= tira; } });
    var pA = A ? A.pts.slice().reverse().map(function (q) { return [s0 + q[0], q[1]]; }) : [[s0, furo]], pB = B ? B.pts.map(function (q) { return [L - q[0], q[1]]; }) : [[L, furo]];
    if (A) aloj[0] = A.aloj; if (B) aloj[1] = B.aloj; return { loop: pA.concat(ext, pB), aloj: aloj };
  }
  /* o filete do encontro ramal × linha (HidPecaMotor.filete). liso = até onde o perfil medido guarda o raio do 1º ponto */
  function liso(pts) { for (var i = 1; i < pts.length; i++) if (Math.abs(pts[i][1] - pts[0][1]) > 0.25) return pts[i - 1][0]; return pts[pts.length - 1][0]; }
  function filete(m, P, a, d, rL, rR, atR, atA, atB, segs, kT, bolsas, nasce, arco) {
    var PMt = PELE ? dep("HidPecaMotor", "./hidpecamotor.js") : null; if (!PMt) return;
    PMt.filete(m, P, a, d, rL * MM, rR * MM, { arco: arco ? arco.ang : 0, desde: arco ? arco.desde * MM : 0, rFim: arco ? arco.rFim * MM : 0, nasce: nasce > 0 ? nasce * MM : 0, bolsas: bolsas ? { rL: bolsas.rL * MM, rR: bolsas.rR * MM, de: bolsas.de * MM, atRamal: bolsas.atRamal * MM, atA: bolsas.atA * MM, atB: bolsas.atB * MM } : null, T: Math.max(1.2, (kT || (rR > 0.98 * rL ? 0.04 : 0.075)) * 2 * rR) * MM, atRamal: atR * MM, atA: atA * MM, atB: atB * MM, n: PELE === 2 ? segs : Math.max(16, Math.round(segs / 2)), passos: PELE === 2 ? 5 : 2 });
  }
  function varrerLento(m, cam, perfil, segs, fechado) {
    var n = perfil.length, lim = fechado ? n : n - 1;
    m.abrir();
    for (var k = 0; k < lim; k++) {
      var a = perfil[k], b = perfil[(k + 1) % n];
      var ds = b[0] - a[0], dr = b[1] - a[1], L = Math.sqrt(ds * ds + dr * dr); if (L < 1e-9) continue;
      var ns = -dr / L, nr = ds / L;
      var ss = [a[0]];
      cam.estacoes.forEach(function (e) { if ((e - a[0]) * (e - b[0]) < -1e-12) ss.push(e); });
      ss.push(b[0]);
      if (ss.length > 2) { var asc = b[0] > a[0]; ss = [a[0]].concat(ss.slice(1, -1).sort(function (x, y) { return asc ? x - y : y - x; })).concat([b[0]]); }
      var aneis = ss.map(function (s, i) {
        var f = ss.length === 2 ? i : (Math.abs(ds) > 1e-12 ? (s - a[0]) / ds : i / (ss.length - 1));
        var r = a[1] + dr * f, fr = cam.em(s), o = cam.desloc ? cam.desloc(s) : null, P = o ? add(fr.p, o) : fr.p;
        if (r < 1e-9) return { c: m.v(P, add(mul(fr.t, ns), [0, 0, 0])) };
        var ids = [];
        for (var j = 0; j < segs; j++) {
          var th = 2 * Math.PI * j / segs, rad = add(mul(fr.u, Math.cos(th)), mul(fr.v, Math.sin(th)));
          ids.push(m.v(add(P, mul(rad, r)), add(mul(fr.t, ns), mul(rad, nr))));
        }
        return { a: ids };
      });
      for (var q = 0; q < aneis.length - 1; q++) {
        var A = aneis[q], B = aneis[q + 1];
        for (var j2 = 0; j2 < segs; j2++) {
          var j3 = (j2 + 1) % segs;
          if (A.a && B.a) { m.t(A.a[j2], A.a[j3], B.a[j2]); m.t(A.a[j3], B.a[j3], B.a[j2]); }
          else if (B.a) m.t(A.c, B.a[j3], B.a[j2]);
          else if (A.a) m.t(A.a[j2], A.a[j3], B.c);
        }
      }
    }
    m.fechar();
  }

  /* toro fechado (volante do registro, marcador discreto): centro, eixo, raio maior R, raio do tubo r */
  function toro(m, C, eixo, R, r, sR, sr) {
    var u = perp(eixo), w = cross(eixo, u), ids = [];
    m.abrir();
    for (var i = 0; i < sR; i++) {
      var a = 2 * Math.PI * i / sR, dirR = add(mul(u, Math.cos(a)), mul(w, Math.sin(a))), cen = add(C, mul(dirR, R)), linha = [];
      for (var j = 0; j < sr; j++) { var b = 2 * Math.PI * j / sr, nn = add(mul(dirR, Math.cos(b)), mul(eixo, Math.sin(b))); linha.push(m.v(add(cen, mul(nn, r)), nn)); }
      ids.push(linha);
    }
    for (var i2 = 0; i2 < sR; i2++) for (var j2 = 0; j2 < sr; j2++) {
      var A = ids[i2], B = ids[(i2 + 1) % sR], j3 = (j2 + 1) % sr;
      m.t(A[j2], B[j2], A[j3]); m.t(A[j3], B[j2], B[j3]);
    }
    m.fechar();
  }

  /* =============================================== FAMÍLIAS DE MATERIAL
   * junta: como o tubo entra na peça — muda o desenho da bolsa.
   *   soldavel: bolsa lisa com um friso na boca (PVC soldável, CPVC);
   *   anel:     bolsa alargada com o alojamento do anel (esgoto, pluvial, ocre);
   *   termo:    bolsa de termofusão com colarinho (PPR, PEAD);
   *   capilar:  bolsa fina de soldar (cobre);
   *   rosca:    conexão de ferro maleável com reforço (aço);
   *   eletro:   curva longa de eletroduto. */
  var JUNTA = { pvc_descarga: "anel", pvc_soldavel: "soldavel", cpvc: "soldavel", pvc_esgoto: "anel", pvc_serie_r: "anel", pvc_esgoto_enterrado: "anel", ppr: "termo", pead: "termo",
                cobre: "capilar", cobre_frigorigeno: "capilar", aco_galvanizado: "rosca", aco_preto: "rosca", aco_carbono: "rosca", inox: "rosca",
                elet_roscavel: "eletro", elet_soldavel: "eletro", elet_corrugado: "eletro", elet_corrugado_ref: "eletro", elet_aco: "eletro", elet_pead: "eletro", elet_pvc_enterrado: "eletro" };

  /* ⚠ PROPORÇÕES DECLARADAS — só quando norma e catálogo não trazem a cota.
     Ajustadas às peças de PVC soldável que TÊM cota (DN 20 e DN 110 da ficha):
       bolsa  pb = 0,5·de + 6        (20 → 16 × norma 16; 110 → 61 × norma 61)
       externo   = 1,22·de + 3        (20 → 27,4 × 28; 110 → 137 × 136)
       joelho 90 z = pb + 0,45·de + 2 (20 → 27 × 27,5; 110 → 112,5 × 116)
       joelho 45 z = pb + 0,2·de + 2  (20 → 22 × 22,3; 110 → 85 × 85,5)
     Bolsa de anel (esgoto) sem cota: externo = 1,13·de + 4 (40 → 49 × 45; 100 → 119 × 116,3).
     Toda cota daqui sai com aConferir: true. */
  var PROP = {
    pb: function (de) { return 0.5 * de + 6; },
    od: function (de, junta) { return junta === "anel" ? 1.13 * de + 4 : (junta === "capilar" ? 1.06 * de + 2.4 : (junta === "rosca" ? 1.28 * de + 6 : 1.22 * de + 3)); },
    z90: function (de, pb) { return pb + 0.45 * de + 2; },
    z45: function (de, pb) { return pb + 0.2 * de + 2; },
    e: function (de) { return Math.max(0.6, 0.06 * de); },
    raioCurvaEletro: function (de) { return 3 * de; }   /* curva longa de eletroduto (3·DE) */
  };

  /* ---------------------------------------------------------- COTAS */
  /* a fonte por extenso de um código do gerador ("n5648" → "ABNT NBR 5648:2018 — Tabela 2…") */
  function fonte(cod, pag) { var F = dados().fontes || {}; return (F[cod] || cod || "") + (pag ? ", pág. " + pag : ""); }

  /* o tubo: { de, e, pb, barra (m), origem {de, e, pb}, aConferir, fontes } (mm) */
  function cotasTubo(material, dn, classe) {
    var T = (dados().tubos || {})[material], d = T && T.dns ? T.dns[String(dn)] : null, junta = JUNTA[material] || "soldavel";
    if (material === "pvc_esgoto") { var SNj = dep("HidCatalogoSN", "./hidcatalogosn.js"); if (SNj && num(dn, 0) > 0 && SNj.DADOS.luva.A[String(num(dn, 0))] != null) junta = SNj.junta(dn); }   /* DN 40 SN: soldável (sem anel), pela ficha */
    var o = { material: material, dn: num(dn, 0), junta: junta, barra: T ? T.barra_m : null, origem: {}, fontes: [], aConferir: false };
    if (d && d.de) { o.de = d.de; o.origem.de = "norma"; o.fontes.push(fonte(d.f)); }
    else { o.de = num(dn, 20); o.origem.de = "proporcao"; o.aConferir = true; }   /* PPR, CPVC, PEAD, eletroduto e cobre frigorígeno: a série é designada pelo DE */
    var eCl = d && d.classes && classe && d.classes[classe] != null ? d.classes[classe] : null;
    if (eCl != null) { o.e = eCl; o.origem.e = "norma"; }
    else if (d && d.e) { o.e = d.e; o.origem.e = "norma"; }
    else { o.e = PROP.e(o.de); o.origem.e = "proporcao"; o.aConferir = true; }
    if (d && d.pn) o.pn = d.pn;   /* PPR: a classe de pressão adotada no modelo (a marcação impressa a mostra) */
    if (d && d.classes) o.classe = eCl != null ? classe : "E";
    if (d && d.pag) o.fontes[o.fontes.length - 1] += ", pág. " + d.pag;
    if (d && d.pb) { o.pb = d.pb; o.origem.pb = d.fpb && d.fpb !== d.f ? "catalogo" : "norma"; if (d.fpb && d.fpb !== d.f) o.fontes.push(fonte(d.fpb)); o.pbMin = d.pbMin || null; }
    else { o.pb = PROP.pb(o.de); o.origem.pb = "proporcao"; o.aConferir = true; }
    return o;
  }

  /* série normal: a mesma redução excêntrica 100 × 75 (cód. 26357470) tem as MESMAS cotas da tabela do produto (A 122, C 77,4, anéis Ø100 e Ø88,4, desnível 12,5) — a ponta Ø100 sai com o anel da tabela (antes pegava a folga genérica: caixa 112,3 × 110 contra 106,7 × 100 do fabricante) */
  var TIGRE_RED_N = { "100x75": "26357470" };
  var TIGRE_RED_R = { "100x75": "26752205" };   /* série R: redução excêntrica com código Tigre e cotas conferidas na tabela do produto */
  /* a conexão: devolve as cotas que a geometria usa (mm) e de onde vieram */
  /* junção simples 45° (esgoto série normal), tabela de dimensões do produto Tigre — A altura, B bolsa do topo, C largura, F bolsa do ramal, G ponta (mm) */
  var TIGRE_JUNCAO = { "75x75": { cod: "26277299", A: 172.5, B: 44, C: 150.6, F: 39, G: 51.1 }, "100x50": { cod: "26277469", A: 179, B: 50, C: 175.5, F: 39, G: 54.6 }, "100x75": { cod: "26277477", A: 218, B: 50, C: 175.5, F: 44, G: 55.4 }, "150x100": { cod: "26277540", A: 296, B: 60, C: 284.8, F: 50, G: 63.5 } };
  /* TÊ CURTO SN (esgoto série normal), família do fabricante do MESMO código (29/11/2026, frente F8; dados-fonte/hidro/tigre-cotas-rfa.json): o tê SN 50 × 50 (cód. 26366941) é BOLSA × BOLSA — A1 = C1 = 26,1 + bolsa B1 40 = 66,1 de cada lado do eixo (caixa 132,2) — e o ramal sai a C 38,1 + chanfro 1,3 + bolsa 40 = 79,4. A tabela PR.linha["50x50"] (a1 84,6, ponta × bolsa) é a da peça série REFORÇADA (cód. 100001318): desenhava 152 mm em vez de 132,2. Só o DN 50 tem o tê SN no pacote do fabricante; os outros DN seguem como estavam (sem fonte). */
  /* 40 × 40 (23/12/2026, o RT da RA: "luvas, tês, os de 40 mm não estão bem modelados"): FT Tigre Esgoto Série Normal p.8 — A 18 (bolsa), B = C = 39 (eixo → boca), h 78: TRÊS bolsas
     curtas SOLDÁVEIS (o DN 40 não tem anel); saía ponta × bolsa com anel de borracha */
  var TIGRE_TE_SN = { "40x40": { cod: "27690408", A1: 21, C1: 21, B1: 18, C: 21, chan: 0, B2: 18, anel: 22.8 }, "50x50": { cod: "26366941", A1: 26.1, C1: 26.1, B1: 40, C: 38.1, chan: 1.3, B2: 40, anel: 31.7 } };
  function teSN(material, tipo, dn, dn2, dnRamal, cruzeta) { return material === "pvc_esgoto" && tipo === "te" && !dn2 && !cruzeta ? TIGRE_TE_SN[String(num(dn, 0)) + "x" + String(num(dnRamal || dn, 0))] || null : null; }
  function cotasConexao(material, tipo, dn, dn2, dnRamal, cruzeta) {
    var tb = cotasTubo(material, dn), junta = tb.junta, C = ((dados().conexoes || {})[material]) || {};
    var k = dn2 ? dn + "x" + dn2 : String(dn), reg = C[tipo] && C[tipo][k];
    var lv = C.luva && C.luva[String(dn)];
    var o = { tipo: tipo, material: material, dn: num(dn, 0), dn2: num(dn2, 0), junta: junta, de: tb.de, e: tb.e, origem: {}, fontes: [], aConferir: false };
    /* bolsa da conexão: esgoto = a da LUVA da ficha (D); soldável = a da norma (Tabela 3, a mesma da bolsa do tubo) */
    if (reg && reg.pb) { o.pb = reg.pb; o.origem.pb = "catalogo"; }
    else if (lv && lv.pb) { o.pb = lv.pb; o.origem.pb = "catalogo"; }
    else if (junta === "soldavel" && tb.origem.pb === "norma") { o.pb = tb.pb; o.origem.pb = "norma"; }
    else { o.pb = PROP.pb(tb.de); o.origem.pb = "proporcao"; o.aConferir = true; }
    var odCat = reg && reg.od ? reg.od : (lv && lv.od ? lv.od : (C.joelho90 && C.joelho90[String(dn)] ? C.joelho90[String(dn)].od : null));
    if (odCat) { o.od = odCat; o.origem.od = "catalogo"; } else { o.od = PROP.od(tb.de, junta); o.origem.od = "proporcao"; o.aConferir = true; }
    function cat(campos) { campos.forEach(function (c) { if (reg[c] != null) { o[c] = reg[c]; o.origem[c] = "catalogo"; } }); o.fontes.push(fonte(reg.f, reg.pag)); if (reg.interpretacao) { o.aConferir = true; o.interpretacao = true; } }
    if (reg) cat(Object.keys(reg).filter(function (c) { return ["f", "pag", "interpretacao", "pb", "od"].indexOf(c) < 0; }));
    /* MEDIDA DO PRODUTO (rodada 4 da bancada, 18/10/2026) — esgoto série normal: joelho 45/90, tê e junção com as cotas
       da tabela de dimensões da peça de verdade (a ficha dá o comprimento da linha, mas não a posição do ramal nem a perna
       do joelho 45; onde as duas divergem, vale o produto e a divergência fica em cotas.divergencia).
       Joelho: perna = rCentral·tan(θ/2) + ajuste + b1 + c1 + b2 + b3; raio da curva = rCentral; corpo no deCorpo (a
       diferença para o DN somada ao DE do tubo); bolsa no raioBolsa, funda b1.
       Tê: ponta = a1 + chan1; bolsa da linha = c1 + chan1 + b1; ramal = c + chan2 + b2. Junção: ponta = le1 + chan1;
       bolsa = ld1 + chan1 + b1; ramal (45°) = e + chan2 + b2. Anel da bolsa = raioAnel. */
    var PR = material === "pvc_esgoto" ? produto() : null;
    if (PR && (tipo === "joelho90" || tipo === "joelho45") && PR.joelho && PR.joelho[String(dn)]) {
      var pj = PR.joelho[String(dn)], th = tipo === "joelho90" ? Math.PI / 2 : Math.PI / 4;
      var Lj = Math.round((pj.rCentral * Math.tan(th / 2) + (pj.ajuste || 0) + pj.b1 + pj.c1 + pj.b2 + pj.b3) * 100) / 100;
      if (o.z != null && Math.abs(o.z - Lj) > 1) o.divergencia = "perna do produto " + Lj + " mm × " + o.z + " mm da ficha";
      o.z = Lj; o.zp = Lj; o.pb = pj.b1; o.od = 2 * pj.raioBolsa; o.rCentral = pj.rCentral; o.deCorpo = o.de + (pj.deCorpo - pj.de1);
      o.origem.z = o.origem.zp = o.origem.pb = o.origem.od = "produto"; o.produto = true;
    }
    if (PR && (tipo === "curva90" || tipo === "curva45") && PR.curva && PR.curva[String(dn)]) {
      /* CURVA LONGA: PONTA × BOLSA, raio rCentral e o trecho reto da tangência ('ajuste') */
      var pcv = PR.curva[String(dn)], thc = tipo === "curva90" ? Math.PI / 2 : Math.PI / 4, tc = pcv.rCentral * Math.tan(thc / 2) + (pcv.ajuste || 0);
      o.R = pcv.rCentral; o.rCentral = pcv.rCentral; o.z = Math.round((tc + pcv.b1 + pcv.c1 + pcv.c2 + pcv.c3 + pcv.b3) * 100) / 100; o.zp = Math.round((tc + pcv.b1) * 100) / 100;
      o.pb = pcv.b1; o.od = 2 * pcv.raioBolsa; o.deCorpo = o.de + (pcv.deCorpo - pcv.de1); o.ponta = Math.round(Math.min(o.zp - pcv.rCentral * Math.tan(thc / 2) - 2, pcv.b1 + 6) * 100) / 100;
      ["R", "z", "zp", "pb", "od", "ponta"].forEach(function (c) { o.origem[c] = "produto"; }); o.produto = true;
    }
    /* SÉRIE R (16/11/2026): a redução EXCÊNTRICA Tigre 26752205 (100 × 75; ficha p.24 do catálogo série reforçada) tem as mesmas cotas da tabela do
       produto (A 122, C 77,4, anéis Ø100 e Ø88,4, desnível 12,5): lado maior PONTA, lado menor BOLSA — antes saía bolsa × bolsa de 129,3 mm e Ø117,7.
       Só as combinações com código Tigre conferido entram (TIGRE_RED_R); as demais seguem a ficha. */
    var PRred = PR || (material === "pvc_serie_r" && dn2 && TIGRE_RED_R[String(dn) + "x" + String(dn2)] ? produto() : null);
    if (PRred && tipo === "reducao" && PRred.reducao && dn2 && PRred.reducao[String(dn) + "x" + String(dn2)]) {
      /* REDUÇÃO EXCÊNTRICA: o lado maior é PONTA, o menor BOLSA; geratriz de baixo reta (o esgoto não acumula) */
      var prd = PRred.reducao[String(dn) + "x" + String(dn2)];
      if (PRred === PR && material === "pvc_esgoto" && TIGRE_RED_N[String(dn) + "x" + String(dn2)]) { o.tigre = TIGRE_RED_N[String(dn) + "x" + String(dn2)]; o.fontes.push("Tigre cód. " + o.tigre + " (redução excêntrica série normal; cotas A/C/anéis/desnível da tabela do produto)"); }
      if (PRred !== PR) { o.tigre = TIGRE_RED_R[String(dn) + "x" + String(dn2)]; o.fontes.push("Tigre cód. " + o.tigre + " (redução excêntrica série reforçada; cotas A/C/anéis/desnível da tabela do produto)"); }
      o.L = prd.a; o.zg = prd.c; o.zq = Math.round((prd.a - prd.c) * 100) / 100; o.excentrica = true; o.ponta = Math.round(prd.c * 0.45 * 100) / 100;
      o.odPeq = 2 * prd.raioAnel2; o.origem.L = o.origem.zg = o.origem.zq = "produto"; o.produto = true;
    }
    if (PR && (tipo === "te" || tipo === "te_reducao" || tipo === "juncao") && PR.linha) {
      var kl = String(dn) + "x" + String(dn2 || dnRamal || dn), pl = PR.linha[kl];
      if (pl) {
        var antes = o.zb;
        if (tipo === "juncao") { o.zp = pl.le1 + pl.chan1; o.zr = pl.ld1 + pl.chan1 + pl.b1; o.zb = pl.e + pl.chan2 + pl.b2; }
        else { o.zp = pl.a1 + pl.chan1; o.zr = pl.c1 + pl.chan1 + pl.b1; o.zb = pl.c + pl.chan2 + pl.b2; }
        ["zp", "zr", "zb"].forEach(function (c) { o[c] = Math.round(o[c] * 100) / 100; o.origem[c] = "produto"; });
        o.pb = pl.b1; o.od = 2 * pl.raioAnel1; o.origem.pb = o.origem.od = "produto"; o.produto = true;
        if (antes != null && Math.abs(antes - o.zb) > 1) o.divergencia = "ramal a " + o.zb + " mm (produto) × " + antes + " mm (ficha)";
      }
    }
    var tsn = teSN(material, tipo, dn, dn2, dnRamal, cruzeta);
    if (tsn) {
      o.zp = o.zr = Math.round((tsn.A1 + tsn.B1) * 100) / 100; o.zb = Math.round((tsn.C + tsn.chan + tsn.B2) * 100) / 100; o.pb = tsn.B1; o.od = 2 * tsn.anel;
      delete o.ponta; delete o.origem.ponta; delete o.faceLuva; delete o.luvaIni; delete o.divergencia;
      ["zp", "zr", "zb", "pb", "od"].forEach(function (c) { o.origem[c] = "catalogo Tigre (cód. " + tsn.cod + ")"; });
      o.produto = true; o.tigre = tsn.cod; o.aConferir = false; o.fontes.push("Tigre, tê curto SN " + String(dn) + " × " + String(dnRamal || dn) + " (cód. " + tsn.cod + "): bolsa × bolsa, A1 " + tsn.A1 + " = C1 " + tsn.C1 + ", B1 " + tsn.B1 + ", C " + tsn.C + ", chanfro " + tsn.chan + " mm");
    }
    function prop(c, v) { if (o[c] == null) { o[c] = v; o.origem[c] = "proporcao"; o.aConferir = true; } }
    if (tipo === "joelho90") prop("z", PROP.z90(o.de, o.pb));
    else if (tipo === "joelho45") prop("z", PROP.z45(o.de, o.pb));
    else if (tipo === "te" || tipo === "te_reducao" || tipo === "cruzeta") {
      var j90 = C.joelho90 && C.joelho90[String(dn)];
      prop("zr", j90 ? j90.z : PROP.z90(o.de, o.pb)); prop("zb", o.zr);
      if (tipo === "te_reducao" && dn2) { var cb = cotasTubo(material, dn2); o.deb = cb.de; prop("odb", PROP.od(cb.de, junta)); o.pbb = cotasConexao(material, "luva", dn2).pb; }
    } else if (tipo === "juncao") prop("L", 2 * PROP.z90(o.de, o.pb));
    else if (tipo === "luva" || tipo === "luva_correr") prop("L", 2 * o.pb + 2);
    /* PENDÊNCIAS FINAIS (18/10/2026): UNIÃO soldável (A = face a face, B = Ø da porca, ficha pág. 29) e TÊ DE INSPEÇÃO
       de esgoto (ficha pág. 24: bolsa E, comprimento E + F, tampa de Ø A com a face a B − C/2 do eixo). Sem a cota: a
       proporção declarada (a conferir). A ponta do tê de inspeção não é cotada: a do TÊ comum do mesmo DN (catálogo). */
    else if (tipo === "uniao") { prop("L", 2 * o.pb + 0.55 * o.de + 6); prop("odPorca", o.od * 1.3); }
    else if (tipo === "te_inspecao") {
      var tcI = C.te && C.te[String(dn)];
      if (o.ponta == null && tcI && tcI.ponta) { o.ponta = tcI.ponta; o.origem.ponta = "catalogo"; o.fontes.push(fonte(tcI.f, tcI.pag)); }
      if (o.ponta == null && junta === "anel") { o.ponta = Math.max(20, 0.5 * o.de); o.origem.ponta = "proporcao"; o.aConferir = true; }   /* hid:ok proporção declarada da ponta */
      prop("L", 2 * o.pb + 1.4 * o.de); prop("odTampa", 0.85 * o.de); prop("faceTampa", 0.8 * o.de);
    }
    else if (tipo === "cap") prop("L", o.pb + 0.15 * o.de + 3);
    else if (tipo === "curva90" || tipo === "curva45") prop("R", junta === "eletro" ? PROP.raioCurvaEletro(o.de) : 2 * o.de);
    else if (tipo === "reducao" || tipo === "luva_reducao") { var cp = cotasTubo(material, dn2); o.de2 = cp.de; o.pb2 = cotasConexao(material, "luva", dn2).pb; o.od2 = cotasConexao(material, "luva", dn2).od; prop("L", o.pb + o.pb2 + 0.3 * (o.de - cp.de) + 8); }
    else if (tipo === "bucha") { var cq = cotasTubo(material, dn2); o.de2 = cq.de; o.pb2 = cotasConexao(material, "luva", dn2).pb; prop("L", o.pb2 + 2); }
    if (junta === "eletro" && (tipo === "joelho90" || tipo === "joelho45")) { o.R = PROP.raioCurvaEletro(o.de); o.origem.R = "proporcao"; o.aConferir = true; }
    /* JUNÇÃO SIMPLES 45° DE ESGOTO SÉRIE NORMAL — CATÁLOGO TIGRE (17/11/2026, defeito do Rogério: a junção saía com a ponta curta e o ramal
       "esticado" por cotas de outra ficha — 150 × 100 era um toco —, lendo como curva/luva torta). A tabela de dimensões do produto traz, por
       bitola (DN da linha × DN do ramal): A = altura total (ponta até a boca da bolsa), B = bolsa do topo, C = largura total (da parede
       oposta até a boca do ramal), G = ponta (do fundo ao eixo do ramal), F = bolsa do ramal. Daí: ponta zp = G; linha até a boca zr = A − G;
       o ramal a 45° sai do eixo e a boca (disco de Ø externo da bolsa do ramal) afasta-se da parede oposta de R + zb·sen45° + rb·cos45° = C
       ⇒ zb = (C − R − rb·sen45°) / sen45°. Só as quatro bitolas da tabela entram; a de perfil medido (100 × 50, cotasDoPerfil abaixo) segue
       valendo por cima (confere com C e G dentro de 1 mm). 75 × 75: a tabela da loja traz E = DN 50, mas o nome da bitola e o produto são 75 — usa-se 75. */
    if (material === "pvc_esgoto" && tipo === "juncao" && junta === "anel") {
      var kJt = String(dn) + "x" + String(dn2 || dnRamal || dn), tj = TIGRE_JUNCAO[kJt];
      if (tj) {
        var dnRj = Number(kJt.split("x")[1]), cRj = cotasConexao(material, "luva", dnRj), rb = (cRj.od || cRj.de) / 2, S45 = Math.SQRT1_2;
        o.L = tj.A; o.zp = tj.G; o.zr = Math.round((tj.A - tj.G) * 100) / 100; o.pb = tj.B; o.ponta = Math.round(Math.min(o.ponta != null ? o.ponta : tj.G, tj.G - 2) * 100) / 100;
        o.zb = Math.round(((tj.C - o.de / 2 - rb * S45) / S45) * 100) / 100;
        ["L", "zp", "zr", "pb", "ponta", "zb"].forEach(function (c) { o.origem[c] = "catalogo Tigre (cód. " + tj.cod + ")"; });
        o.produto = true; o.tigre = tj.cod; delete o.divergencia; o.aConferir = false; o.fontes.push("Tigre, junção simples 45° esgoto série normal " + kJt + " (cód. " + tj.cod + "): A " + tj.A + ", B " + tj.B + ", C " + tj.C + ", G " + tj.G + ", F " + tj.F + " mm");
      }
    }
    cotasDoPerfil(o, material, tipo, dn, dnRamal, cruzeta);
    /* JUNÇÃO 40 × 40 SN (23/12/2026): FT Tigre Esgoto Série Normal p.7 — A 95 (boca a boca), B = b = 18 (bolsas), C 27 (eixo → boca de baixo): TRÊS bolsas soldáveis. A tabela do
       produto dá a perna de baixo sem a bolsa (10 + 1) e a peça saía sem ela, cortada junto do ramal, com anel de borracha */
    if (material === "pvc_esgoto" && tipo === "juncao" && num(dn, 0) === 40 && num(dn2 || dnRamal || dn, 0) === 40) {
      var SNq = dep("HidCatalogoSN", "./hidcatalogosn.js"), Jq = SNq && SNq.DADOS && SNq.DADOS.juncao && SNq.DADOS.juncao.cotas;
      if (Jq && Jq.A["40"] != null) {
        o.L = Jq.A["40"]; o.zp = Jq.C["40"]; o.zr = Math.round((Jq.A["40"] - Jq.C["40"]) * 100) / 100; o.pb = Jq.B["40"]; o.duasBolsas = true; o.tigre = "27710409";
        delete o.ponta; delete o.origem.ponta; delete o.faceLuva; delete o.luvaIni; delete o.divergencia;
        ["L", "zp", "zr", "pb"].forEach(function (c) { o.origem[c] = "catalogo Tigre (cód. 27710409)"; });
        o.produto = true; o.aConferir = false; o.fontes.push("Tigre, junção simples 40 × 40 (cód. 27710409), FT Esgoto Série Normal p.7: A " + Jq.A["40"] + ", B " + Jq.B["40"] + ", C " + Jq.C["40"] + " mm; três bolsas soldáveis");
      }
    }
    return o;
  }
  /* PERFIL MEDIDO (paridade, 18/10/2026): quando a peça é desenhada pelo perfil medido do produto (conexaoProduto), as
     cotas saem DELE — a face, a profundidade e o externo de cada boca são os da peça desenhada (uma fonte só para o 3D, a
     planta e as cotas). O que a ficha dizia e diverge 0,5 mm ou mais fica em cotas.divergencia. */
  function cotasDoPerfil(o, material, tipo, dn, dnRamal, cruzeta) {
    var pp = perfilProduto(material, tipo, dn); if (!pp) return;
    if (material === "pvc_esgoto" && tipo === "juncao" && TIGRE_JUNCAO[String(dn) + "x" + String(dnRamal || dn)]) return;
    if (teSN(material, tipo, dn, 0, dnRamal, cruzeta)) return;   /* o tê SN 50 vale pela tabela do fabricante (bolsa × bolsa), não pelo perfil medido da peça reforçada */   /* a tabela Tigre vale (acima), não o perfil medido */
    var div = [];
    function poe(c, v, rotulo) { v = Math.round(v * 100) / 100; if (o[c] != null && Math.abs(o[c] - v) >= 0.5) div.push(rotulo + " " + v + " mm (peça medida) × " + o[c] + " mm (antes)"); o[c] = v; o.origem[c] = "produto (perfil medido)"; }
    /* o externo da BOCA (na face): o anel/friso mais para dentro não é o externo da boca */
    function odBoca(pe) { var ex = pe.ext || []; return ex.length ? 2 * ex[ex.length - 1][1] : 0; }
    var pernas = pp.pernas, luva = pernas.filter(function (x) { return x.luva; })[0] || null;
    if (pp.tipo === "cotovelo") {
      var ang0 = (pp.angulo || 90) * Math.PI / 180, th = /90/.test(tipo) ? Math.PI / 2 : (/45/.test(tipo) ? Math.PI / 4 : ang0);
      var sh = function (v) { return v - (pp.rCentral || 0) * Math.tan(ang0 / 2) + (pp.rCentral || 0) * Math.tan(th / 2); };
      var bolsa = pernas.filter(function (x) { return x !== luva; })[0] || pernas[0];
      poe("z", sh(bolsa.face), "face da bolsa"); poe("pb", bolsa.face - bolsa.conector, "bolsa"); poe("od", odBoca(bolsa), "externo da bolsa");
      /* a perna da LUVA: a peça termina na PONTA (no conector, dentro da luva simples que a abraça desde o luvaIni) */
      if (luva && luva.luvaIni > 0) { poe("zp", sh(pontaFim(luva)), "ponta"); poe("ponta", pontaFim(luva) - luva.luvaIni, "comprimento da ponta"); o.faceLuva = Math.round(sh(luva.face) * 100) / 100; o.luvaIni = Math.round(sh(luva.luvaIni) * 100) / 100; }
      else poe("zp", sh(bolsa.face), "face");
      if (pp.rCentral) { o.rCentral = pp.rCentral; o.R = pp.rCentral; }
    } else if (pp.tipo === "derivacao") {
      /* a derivação medida vale só para o ramal medido (o 100 × 100 não é o 100 × 50 da família) */
      var pRm = pernas.filter(function (x) { return !pernas.some(function (y) { return y !== x && x.d[0] * y.d[0] + x.d[1] * y.d[1] + x.d[2] * y.d[2] < -0.99; }); })[0];
      if (pp.ramalForaDoCatalogo || !pRm || !(pRm.ext || []).length || Math.abs((dnRamal || dn) - pRm.dn) > 0.5) return;
      var linha = pernas.filter(function (x) { return pernas.some(function (y) { return y !== x && x.d[0] * y.d[0] + x.d[1] * y.d[1] + x.d[2] * y.d[2] < -0.99; }); });
      var pA = linha.filter(function (x) { return x.luva; })[0] || linha[0], pB = linha.filter(function (x) { return x !== pA; })[0], pR = pernas.filter(function (x) { return linha.indexOf(x) < 0; })[0];
      if (!pA || !pB || !pR) return;
      if (pA.luva && pA.luvaIni > 0) { poe("zp", pontaFim(pA), "ponta"); poe("ponta", pontaFim(pA) - pA.luvaIni, "comprimento da ponta"); o.faceLuva = pA.face; o.luvaIni = pA.luvaIni; }
      else poe("zp", pA.face, "face da linha"); poe("zr", pB.face, "face da linha"); poe("pb", pB.face - pB.conector, "bolsa"); poe("od", odBoca(pB), "externo da bolsa");
      if (!pp.ramalForaDoCatalogo && (pR.ext || []).length && Math.abs((dnRamal || dn) - pR.dn) < 0.5) poe("zb", pR.face, "face do ramal");
    } else if (pp.tipo === "reta") {
      var ls = pernas.filter(function (x) { return x.face > 1; });
      if (ls.length === 1) { poe("L", ls[0].face, "comprimento"); poe("pb", Math.abs(ls[0].conector), "bolsa"); if (o.pb2 == null && pp.lote) { o.pb2 = Math.round((ls[0].face - Math.abs(ls[0].conector)) * 100) / 100; o.origem.pb2 = "produto (perfil medido)"; } }
      else if (ls.length >= 2) { poe("L", ls[0].face + ls[1].face, "comprimento"); poe("pb", ls[0].face - ls[0].conector, "bolsa"); poe("od", odBoca(ls[0]), "externo"); if (pp.lote && Math.abs((ls[1].face - ls[1].conector) - o.pb) >= 0.5) { o.pb2 = Math.round((ls[1].face - ls[1].conector) * 100) / 100; o.origem.pb2 = "produto (perfil medido)"; } }
    }
    /* DN 40 SN (16/11/2026, prints do Rogério): o perfil medido não tem perna de LUVA (bolsa nas duas pernas, ficha: soldável) mas a cota mantinha a `ponta` do catálogo —
       temPonta dizia que tinha e juntasDaPonta somava uma luva DN 40 em cima da bolsa (bolsa duplicada, anéis sobrepostos). Sem perna de luva: sem ponta. */
    if (pp.tipo === "cotovelo" && !pernas.some(function (x) { return x.luva; }) && o.ponta != null) { delete o.ponta; if (o.origem) delete o.origem.ponta; div.push("sem ponta: o perfil medido tem bolsa em todas as pernas (a ponta do catálogo não existe nesta peça)"); }
    o.produto = true; o.perfilMedido = pp.familia; o.aConferir = false;
    if (div.length) o.divergencia = (o.divergencia ? o.divergencia + "; " : "") + div.join("; ");
  }

  /* ======================================================= APARÊNCIA
   * PBR do three r150 (MeshPhysicalMaterial): cor sRGB, rugosidade, metálico e
   * verniz (clearcoat).
   * ⚠ PVC É PLÁSTICO (pedido do Rogério, 17/10/2026: "o marrom está parecendo metálico, igual cobre polido"):
   *   metálico 0, rugosidade 0,5–0,58, SEM verniz e reflexo do ambiente reduzido (env 0,45–0,6). O verniz 0,35 com
   *   rugosidade 0,42 e o ambiente PMREM a 100 % faziam o reflexo especular longo e alaranjado do metal polido.
   *   A cor é a do PRODUTO, tirada das fotos das fichas (campo fonteCor); metal (cobre, aço, latão, cromado) segue metal.
   * Cor por MATERIAL (como a peça é de verdade). A cor por SISTEMA é um modo de
   * vista da tela, não a aparência da peça. */
  var APAR = {
    pvc_soldavel: { cor: "#81705F", rug: 0.5, met: 0, verniz: 0, env: 0.5, nome: "PVC soldável marrom",
                    fonteCor: "mediana dos pixels marrons das fotos: catálogo predial (soldável, págs. 12-13) #885D36 e ficha de água fria soldável (joelho, pág. 19) #8F7664; 06/11/2026: o render ao lado da foto do catálogo saía alaranjado (cobre) — tom menos saturado, entre as duas fotos, levemente brilhante (rug 0,5). 26/12/2026: ainda saía alaranjado ao lado da foto Amanco (#887360; o #8A5E37 aparecia como #956332) — trocado pelo tom que, iluminado, fica como a foto" },
    /* ESGOTO REAL (06/11/2026): a peça é a do perfil medido da família Tigre — a cor é a da foto do catálogo Tigre; acabamento
       levemente brilhante (rugosidade 0,42, ainda plástico: metálico 0, sem verniz) */
    pvc_esgoto: { cor: "#E2E2DE", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "PVC esgoto série normal branco",
                  fonteCor: "foto do catálogo Tigre Predial 2025 (esgoto série normal, págs. 22-23): mediana #E7E7E7 sob a luz da foto — branco frio, nunca o branco puro (antes: ficha Amanco, junção pág. 18, #E6DECC)" },
    pvc_serie_r: { cor: "#9DA39C", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "PVC série reforçada cinza",
                   fonteCor: "foto do catálogo Tigre Predial 2025 (esgoto série reforçada, pág. 24): mediana #A8ADA7 em 12 peças — cinza levemente esverdeado; NBR 5688:2018: série R cinza" },
    /* tubo de descarga da válvula (15/11/2026): AZUL de fábrica — não o azul do sistema de água fria da tela (#1E6FD9); tom a conferir com a foto do produto */
    /* tubo de descida da válvula (revisto 15/11/2026): o TUBO é de PVC BRANCO e só o JOELHO do pé é azul (papel "azulDescarga") — peça de catálogo "tubo de descida com joelho azul"
       (aecweb, produto TVDV 120798; Krona, catálogo técnico de acessórios 01/2023): tom do branco e do azul a conferir com a foto do produto */
    pvc_descarga: { cor: "#E6E6E1", rug: 0.45, met: 0, verniz: 0, env: 0.5, nome: "PVC branco (tubo de descida da válvula)", fonteCor: "tubo branco da peça de catálogo 'tubo de descida com joelho azul' (aecweb TVDV 120798; Krona acessórios 01/2023); tom a conferir com a foto do produto" },
    pvc_esgoto_enterrado: { cor: "#BF7638", rug: 0.58, met: 0, verniz: 0, env: 0.45, nome: "PVC ocre enterrado", fonteCor: "NBR 7362:2025, tubo ocre (tom a conferir com foto do produto)" },
    ppr: { cor: "#1FA374", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "PPR verde", fonteCor: "verde das fotos das fichas Amanco PPR (26/12/2026)" },
    cpvc: { cor: "#E0D2AA", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "CPVC creme", fonteCor: "bege/creme da linha CPVC (tom a conferir com foto da ficha)" },
    cobre: { cor: "#B9733F", rug: 0.3, met: 1, verniz: 0, nome: "cobre" },
    cobre_frigorigeno: { cor: "#2E2F31", rug: 0.85, met: 0, verniz: 0, nome: "cobre isolado (espuma elastomérica)" },
    aco_galvanizado: { cor: "#AAB0B4", rug: 0.45, met: 0.85, verniz: 0, nome: "aço galvanizado" },
    aco_preto: { cor: "#3C3D40", rug: 0.5, met: 0.7, verniz: 0, nome: "aço preto" },
    aco_carbono: { cor: "#4A4C50", rug: 0.5, met: 0.7, verniz: 0, nome: "aço carbono" },
    inox: { cor: "#C9CDD0", rug: 0.22, met: 1, verniz: 0, nome: "aço inox" },
    pead: { cor: "#232427", rug: 0.6, met: 0, verniz: 0, env: 0.5, nome: "PEAD preto" },
    elet_corrugado: { cor: "#E5C21F", rug: 0.6, met: 0, verniz: 0, env: 0.5, nome: "eletroduto corrugado amarelo" },
    elet_corrugado_ref: { cor: "#E0782A", rug: 0.6, met: 0, verniz: 0, env: 0.5, nome: "eletroduto corrugado reforçado laranja" },
    elet_roscavel: { cor: "#3E3F42", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "eletroduto rígido preto" },
    elet_pvc_enterrado: { cor: "#3F4042", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "eletroduto rígido preto (rede enterrada)" },
    elet_pead: { cor: "#31353D", rug: 0.3, met: 0, verniz: 0, env: 1.1, nome: "eletroduto corrugado de PEAD (rede enterrada)" },
    elet_soldavel: { cor: "#9EA3A7", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "eletroduto rígido cinza" },
    elet_aco: { cor: "#B4B9BD", rug: 0.42, met: 0.8, verniz: 0, nome: "eletroduto de aço galvanizado" },
    duto_chapa: { cor: "#B7BCC0", rug: 0.4, met: 0.8, verniz: 0, nome: "chapa galvanizada" },
    duto_flex: { cor: "#CDD0D2", rug: 0.5, met: 0.9, verniz: 0, nome: "alumínio flexível" },
    eletrocalha: { cor: "#B4B9BD", rug: 0.42, met: 0.8, verniz: 0, nome: "eletrocalha galvanizada" },
    /* CAIXA DE INSPEÇÃO de 0,60 m (pendências finais, 18/10/2026): a alvenaria revestida de argamassa e o concreto pré-moldado */
    alvenaria: { cor: "#9C9890", rug: 0.92, met: 0, verniz: 0, env: 0.35, nome: "alvenaria revestida (argamassa)" },
    concreto: { cor: "#B3B1AB", rug: 0.88, met: 0, verniz: 0, env: 0.35, nome: "concreto pré-moldado" }
  };
  var PAPEL = {
    /* ⚠ A COR É DA MARCA (26/12/2026): a série reforçada Tigre é cinza (APAR.pvc_serie_r); a da Amanco é creme nas fotos das fichas. Só a peça
       desenhada pela ficha Amanco (js/biminstgeoreal-linhas.js) leva este papel; é CORPO (o modo "cor por sistema" vale para ela) */
    corpoCreme: { cor: "#E3DCCA", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "PVC série reforçada creme (Amanco)", fonteCor: "mediana das fotos das fichas Amanco da série reforçada (#E1DAC8)" },
    latao: { cor: "#C9A44C", rug: 0.3, met: 1, verniz: 0, nome: "latão" },
    bronze: { cor: "#8A5634", rug: 0.8, met: 0.45, verniz: 0, nome: "bronze fundido (corpo da base Deca, superfície áspera)" },
    latao_fundido: { cor: "#94703E", rug: 0.6, met: 0.75, verniz: 0, nome: "latão fundido (corpo do registro, superfície jateada)" },
    volantePreto: { cor: "#1B1C1E", rug: 0.32, met: 0, verniz: 0.5, env: 0.7, nome: "volante preto do registro de pressão (Docol)" },
    porca: { cor: "#3B3632", rug: 0.6, met: 0.3, verniz: 0, nome: "porca do castelo (escura)" },
    cromado: { cor: "#F2F4F6", rug: 0.3, met: 0.85, verniz: 0, nome: "cromado" },   /* LOTE 3-5: rug 0,1 / met 1 espelhava o chão escuro do ambiente e o cromado saía PRETO no print; rug 0,3 / met 0,85 = cromado polido com o reflexo difuso */
    cromadoAcetinado: { cor: "#DADBDA", rug: 0.46, met: 0.7, verniz: 0, nome: "cromado acetinado (volante do acabamento DocolBase)" },   /* na foto da pág. 44 o volante é fosco e a canopla espelha: com um material só a estrela sumia contra a canopla */
    /* ⚠ VERMELHO-ALARANJADA, a cor da foto do catálogo (Rogério, 27/12/2026: "tem que colocar igual tá no catálogo"; em 16/11 ela era vermelho puro). O tom é o mesmo do material
       'alavanca laranja' das famílias (js/bim.js, js/hidacabamento.js): o registro posto no tubo e o posto como família têm de sair iguais. */
    alavanca: { cor: "#E0482A", rug: 0.42, met: 0, verniz: 0.35, env: 0.7, acabamento: "plastico", nome: "alavanca vermelho-alaranjada do registro de esfera (PVC)" },
    corpoRegistro: { cor: "#7E6456", rug: 0.34, met: 0, verniz: 0.55, env: 0.55, acabamento: "plastico", nome: "PVC marrom polido (corpo do registro monobloco)" },
    esferaPvc: { cor: "#D9D6CF", rug: 0.3, met: 0, verniz: 0.4, env: 0.7, nome: "esfera de PVC do registro" },
    vedacao: { cor: "#F2F0EA", rug: 0.5, met: 0, verniz: 0, env: 0.5, nome: "anel de vedação do registro" },
    vedacaoVermelha: { cor: "#6E1F1A", rug: 0.7, met: 0, verniz: 0, env: 0.4, nome: "junta de vedação vermelha da válvula de retenção (Docol)" },
    corpoBranco: { cor: "#EDEEEC", rug: 0.36, met: 0, verniz: 0.2, env: 0.6, acabamento: "plastico", nome: "PVC branco do registro soldável (Docol BaseTec)" },
    volanteAmarelo: { cor: "#F0B90B", rug: 0.38, met: 0, verniz: 0.3, env: 0.6, nome: "volante de alumínio pintado de amarelo (Docol)" },
    adaptador: { cor: "#81705F", rug: 0.5, met: 0, verniz: 0, env: 0.5, nome: "adaptador curto soldável × rosca (PVC marrom)" },
    volante: { cor: "#8E2B2B", rug: 0.5, met: 0.2, verniz: 0, env: 0.6, nome: "volante pintado" },
    azulDescarga: { cor: "#2F7FC8", rug: 0.45, met: 0, verniz: 0, env: 0.5, nome: "joelho azul do tubo de descida da válvula (com anéis)" },
    azul: { cor: "#2A8FD9", rug: 0.52, met: 0, verniz: 0, env: 0.5, nome: "conexão com bucha de latão (azul)" },
    grelha: { cor: "#DADDE0", rug: 0.2, met: 1, verniz: 0, nome: "grelha inox" },
    pintura_incendio: { cor: "#B3201F", rug: 0.45, met: 0.1, verniz: 0.15, nome: "aço pintado de vermelho (IT 17 5.16.5)" },
    anel: { cor: "#1F2023", rug: 0.85, met: 0, verniz: 0, nome: "anel de borracha" },
    fenda: { cor: "#2B2D30", rug: 0.9, met: 0, verniz: 0, nome: "fenda da grelha (vão escuro)" },
    marcador: { cor: "#E0262B", rug: 0.5, met: 0, verniz: 0, nome: "marcador de problema", emissivo: 0.35 },
    marca: { cor: "#E2E2DE", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "marcação do fabricante (textura sobre a peça)" },
    ligacao: { cor: "#5B6B7A", rug: 0.5, met: 0, verniz: 0, nome: "ponto de ligação", emissivo: 0.2 },
    ferro: { cor: "#35383C", rug: 0.6, met: 0.7, verniz: 0, nome: "tampão de ferro fundido" },
    tijolo: { cor: "#A5603F", rug: 0.92, met: 0, verniz: 0, env: 0.35, nome: "tijolo maciço cerâmico" },
    tampaConcreto: { cor: "#BDBBB5", rug: 0.9, met: 0, verniz: 0, env: 0.35, nome: "tampa de concreto" }
  };
  function aparencia(material, sistema, papel) {
    if (papel && papel !== "corpo" && PAPEL[papel]) return clone(PAPEL[papel], papel);
    if (sistema === "incendio" && /^aco_/.test(material || "")) return clone(PAPEL.pintura_incendio, "pintura_incendio");
    var a = APAR[material]; return a ? clone(a, material) : clone({ cor: "#9AA0A6", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "genérico" }, "generico");
  }
  function clone(a, chave) { var o = { chave: chave }; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); return o; }

  /* ========================================================= PERFIS (mm → m na hora de varrer)
   * boca(s0, sentido, c): o trecho do perfil de UMA bolsa, da face para dentro.
   *   devolve os pontos [s, r] em mm já no sentido do perfil.
   * Bolsa soldável: friso na boca (externo do catálogo), corpo da bolsa 2,5 % menor.
   * Bolsa de anel: alojamento do anel na boca (externo do catálogo) afinando para o corpo. */
  var FOLGA = 1.012;   /* a parede interna da bolsa fica 1,2 % maior que o tubo: o tubo aparece ENTRANDO, sem brigar com a face */
  function rIn(de, junta) { return junta === "anel" ? de / 2 + Math.max(1.4, 0.035 * de) : de / 2 * FOLGA; }
  /* o ANEL DE BORRACHA da junta elástica (esgoto, pluvial, ocre): visível na boca, entre o tubo e a bolsa — a
     folga da bolsa de anel é maior (3,5 % do DE, proporção declarada) justamente para ele aparecer */
  function anelW(c) { return Math.max(2, 0.05 * c.de); }
  /* a PONTA de uma conexão de esgoto (sai a jusante e entra na bolsa do tubo seguinte): do eixo, com chanfro, no
     diâmetro externo do tubo (ela cabe na bolsa), até Lp; s = 0 na ponta, crescendo para dentro da peça */
  /* a ponta é OCA (o furo do tubo aparece na boca, como na peça de verdade — antes era um disco maciço) */
  function pontaPerfil(p, Lp, c) { var r = c.de / 2, ch = Math.min(1.5, c.e * 0.7), ri = Math.max(r * 0.6, r - Math.max(c.e, 1.2)); p.push([Math.min(Lp * 0.8, 0.5 * c.de), 0], [0, ri], [0, r - ch], [ch * 3.7, r], [Lp, r]); }
  /* o perfil do CORPO DO RAMAL (do eixo da linha até o começo da bolsa), mm: na JUNÇÃO ele nasce largo da linha e afina em
     curva de cosseno até o corpo (o "Y" moldado); no tê e na cruzeta, cilindro (a peça de verdade não tem a saia) */
  function perfilRamal(tipo, cbx, rRun, sen, zc) {
    var rcB = raioCorpo(cbx), sSai = rRun / Math.max(0.3, sen), fim = zc - cbx.pb - transicao(cbx);
    var p = [[0, 0]];
    /* rodada final (18/10/2026): o "bulbo" saía de uma saia de 1,3 × o raio; a peça de verdade tem o ramal TUBO reto com uma
       concordância curta e rasa junto da linha */
    var rF = Math.min(rcB * 1.1, rRun * 1.1), sA = sSai * 0.8, sB = Math.min(sSai + 0.22 * cbx.de, fim - 0.5);
    if (tipo === "juncao" && sB > sA + 2 && rF > rcB + 0.2) {
      p.push([0, rF]);
      for (var kf = 0; kf <= 6; kf++) { var tf = kf / 6; p.push([sA + (sB - sA) * tf, rcB + (rF - rcB) * (0.5 + 0.5 * Math.cos(Math.PI * tf))]); }
    } else p.push([0, rcB]);
    p.push([fim, rcB]);
    return p;
  }
  /* o COLAR onde a ponta encontra o corpo (o friso saliente da peça moldada, visível no modelo do fabricante): sobe da
     ponta a um anel um pouco acima do corpo e desce no corpo. Proporção declarada (friso ≤ 1,5 % do DE). */
  /* A BOLSA COMO ELA É (23/12/2026, o RT da RA: "quero que fique real"): tê, junção, redução e a bolsa da barra de esgoto SEM perfil medido próprio saíam com uma boca de PROPORÇÃO (anel
     fininho na borda, corpo mais grosso que a bolsa). A bolsa de esgoto do fabricante é a MESMA em todas as peças do mesmo DN — é a da luva simples, que está medida: a borda lisa, o ressalto
     do anel recuado e o corpo da bolsa (no DN 40, soldável, o friso fino da borda). Daqui sai o externo [distância da face, raio]; sem a luva medida do DN fica a proporção de antes. */
  var MEDIDA_BOCA = {};
  function bocaDaLuva(c) {
    if (!c || !PERFIS_NOVOS.ligado || (c.material !== "pvc_esgoto" && c.material !== "pvc_serie_r")) return null;
    var k = c.material + ":" + c.dn; if (MEDIDA_BOCA[k] !== undefined) return MEDIDA_BOCA[k];
    var pl = perfilProduto(c.material, "luva", num(c.dn, 0)), r = null;
    if (pl && pl.pernas && pl.pernas.length === 2) {
      var zero = pl.pernas.filter(function (q) { return q.face === 0; })[0], cand = [];
      pl.pernas.forEach(function (q) {
        var e = q.ext || []; if (e.length < 3) return;
        cand.push(zero && q !== zero ? e.map(function (x) { return [x[0], x[1]]; }) : e.map(function (x) { return [q.face - x[0], x[1]]; }).reverse());
      });
      var gorda = function (l) { return Math.max.apply(null, l.map(function (x) { return x[1]; })) - Math.min.apply(null, l.map(function (x) { return x[1]; })); };
      cand.sort(function (a, b) { return gorda(b) - gorda(a); });
      var l0 = cand[0];
      if (l0 && gorda(l0) > 0.5) {
        /* do começo ao fim do ressalto: depois dele a bolsa segue no raio do corpo dela */
        var rB = l0.filter(function (x) { return x[0] > 1; }).reduce(function (m0, x) { return Math.min(m0, x[1]); }, 1e9), ult = -1;
        l0.forEach(function (x, i) { if (x[0] < 0.6 * l0[l0.length - 1][0] && x[1] > rB + 0.3) ult = i; });
        var pts = l0.slice(0, ult + 2).map(function (x) { return [Math.max(0, x[0]), x[1]]; });
        if (ult >= 0 && pts.length > 1) r = { pts: pts, rB: pts[pts.length - 1][1], rLabio: pts[0][1] };
      }
    }
    MEDIDA_BOCA[k] = r; return r;
  }
  /* as cotas da peça que sai com a bolsa medida: o externo da BOCA é o da borda lisa (o ressalto do anel fica recuado), como nas peças do perfil medido; e o teto de triângulos é o delas */
  function cotaDaBoca(cot) {
    var bm = bocaDaLuva(cot); if (!bm) return cot;
    var od = Math.round(2 * bm.rLabio * 100) / 100;
    if (cot.od != null && Math.abs(cot.od - od) >= 0.5) cot.divergencia = (cot.divergencia ? cot.divergencia + "; " : "") + "externo da boca " + od + " mm (bolsa medida) × " + cot.od + " mm (ficha)";
    cot.od = od; cot.origem.od = "produto (bolsa medida da luva)"; if (!cot.perfilMedido) cot.perfilMedido = "bolsa da luva simples (bocas)";
    return cot;
  }
  function pontaColar(p, c, curto, rcX) {
    if (bocaDaLuva(c)) { p.push([p[p.length - 1][0] + 0.4, rcX || raioCorpo(c)]); return; }   /* na peça de verdade a ponta segue lisa até o corpo */
    var Lp = p[p.length - 1][0], rc = rcX || raioCorpo(c), g = Math.max(0.8, 0.013 * c.de), t = transicao(c), w = Math.max(1.6, 0.025 * c.de);
    p.push([Lp + 0.4, rc + g], [Lp + 0.4 + w, rc + g], [Lp + 0.8 + w, rc], [Lp + (curto ? 1.5 + w : Math.max(t, 1.2 + w)), rc]);
  }
  function anelBorracha(mA, cam, s0, sg, c, segs) {
    if (!mA || c.junta !== "anel") return;
    /* com o alojamento desenhado (comMiolo), o anel mora nele, como na peça: encosta no fundo do rasgo e a aba aparece preta para dentro da boca */
    if (c.aloj) {
      var g = c.aloj, x0 = s0 + sg * (g.a + 0.4), x1 = s0 + sg * (g.b - 0.4), xa = Math.min(x0, x1), xb = Math.max(x0, x1), rD = c.de / 2 + 0.45, rm = (rD + g.r) / 2, w1 = (xb - xa) * 0.3;
      /* no 3D da obra só as faces que se enxergam (a do lado da boca, o lábio e a de trás), com menos lados: três anéis inteiros eram um quarto da peça */
      if (PELE === 1) { varrer(mA, cam, escala([[xb, g.r - 0.15], [xb - w1, rD], [xa + w1, rD], [xa, g.r - 0.15]]), Math.min(segs, 24), false); return; }
      varrer(mA, cam, escala([[xa, rm], [xa, g.r - 0.15], [xb, g.r - 0.15], [xb, rm], [xb - w1, rD], [xa + w1, rD]]), segs, true); return;
    }
    /* RODADA 2: o anel ficava rente à face da boca e ao tubo (briga de profundidade, borda serrilhada). Agora ele fica
       RECUADO 2,5 mm dentro do furo da bolsa e com folga dos dois lados (0,45 mm do tubo, 0,35 mm da parede): nenhuma
       face dele coincide com outra — aparece como uma faixa escura limpa no fundo da folga */
    var w = anelW(c), a = s0 + sg * 2.5, b = s0 + sg * (2.5 + w), lo = Math.min(a, b), hi = Math.max(a, b);
    var bmA = bocaDaLuva(c), rO = Math.min(rIn(c.de, "anel") - 0.35, c.rMaxAnel || (bmA ? bmA.rLabio - 1 : Infinity)); if (!(rO > c.de / 2 + 0.6)) rO = c.de / 2 + 0.6;
    /* ⚠ na bolsa medida o anel mora DENTRO da parede (boca()): com menos lados que ela, o meio de cada face dele furava a parede e a boca da redução reforçada saía com uma volta de tracinhos pretos */
    var nA = bmA ? Math.min(segs, 24) : segs, rA = bmA ? (c.de / 2 + 0.3) / Math.cos(Math.PI / nA) + 0.1 : c.de / 2 + 0.45; if (rO < rA + 0.4) rO = rA + 0.4;
    varrer(mA, cam, escala([[lo, rA], [lo, rO], [hi, rO], [hi, rA]]), nA, true);
  }

  /* perfil de uma peça reta/curva com bolsa nas DUAS pontas (s = 0 … L, mm) */
  function perfilDuasBocas(L, c1, c2, rCorpo) {
    var p = [];
    boca(p, 0, +1, c1);
    p.push([c1.pb + transicao(c1), rCorpo]);
    p.push([L - c2.pb - transicao(c2), rCorpo]);
    var q = []; boca(q, L, -1, c2); q.reverse();
    return p.concat(q);
  }
  function transicao(c) { if (bocaDaLuva(c)) return Math.max(1.5, 0.02 * c.de); return c.junta === "anel" ? Math.max(4, 0.15 * c.de) : Math.max(1.5, 0.05 * c.de); }
  /* boca em s0 (face), entrando no sentido sg: pontos do EIXO até o corpo (para sg=+1);
     para sg=−1 a lista é invertida por quem chama */
  function boca(p, s0, sg, c) {
    var ro = c.od / 2, ri = rIn(c.de, c.junta), rec = Math.min(c.pb * 0.85, Math.max(4, 0.55 * c.de)), w, bm = bocaDaLuva(c);
    if (bm) {   /* a bolsa medida do fabricante (bocaDaLuva); c.lisa = a bolsa curta da luva, sem o ressalto do anel */
      ri = c.de / 2 + 0.3;   /* o anel (raio do tubo + 0,45) fica DENTRO da parede: na foto do produto ele não aparece na boca */
      p.push([s0 + sg * rec, 0], [s0 + sg * rec, ri], [s0, ri]);
      if (c.lisa) p.push([s0, bm.rLabio]); else bm.pts.forEach(function (q) { if (q[0] < c.pb - 1) p.push([s0 + sg * q[0], q[1]]); });
      p.push([s0 + sg * c.pb, c.lisa ? bm.rLabio : bm.rB]);
      return;
    }
    if (c.junta === "anel") { rec = Math.max(rec, Math.min(c.pb * 0.9, anelW(c) + 6)); p.push([s0 + sg * rec, 0], [s0 + sg * rec, ri], [s0, ri]); }
    else p.push([s0 + sg * rec, 0], [s0, ri]);   /* o fundo da boca é um cone raso (o tubo o cobre; poupa uma faixa) */
    /* PARIDADE VISUAL (18/10/2026, bancada contra o modelo do fabricante): a boca da peça comprada tem a BORDA
       chanfrada, o RESSALTO (anel saliente na boca) e, no esgoto, o friso logo atrás dele (o alojamento do anel); no
       soldável, o ressalto da boca e o friso no fim da bolsa, onde começa o corpo. Sem eles a bolsa lia como um
       cilindro liso ("as conexões não parecem iguais às conexões como elas são"). Medidas de desenho (proporção
       declarada, ressalto ≤ 5 % do DE); o externo e a profundidade da bolsa continuam os da ficha. */
    var ch = Math.min(1.2, 0.35 + 0.01 * c.de);
    if (c.junta === "anel") {
      var rAnel = ro, rB = Math.max(ri + c.e * 1.4, ro - (ro - ri) * 0.45), g = Math.max(0.7, 0.011 * c.de);
      var w1 = Math.max(2.4, 0.045 * c.de), wg = Math.max(1.2, 0.018 * c.de);
      w = Math.max(w1 + wg + 2, Math.min(c.pb * 0.42, 0.35 * c.de + 6));
      p.push([s0, rAnel - ch], [s0 + sg * ch, rAnel], [s0 + sg * w1, rAnel], [s0 + sg * (w1 + 0.5), rAnel - g], [s0 + sg * (w1 + 0.5 + wg), rAnel - g],
             [s0 + sg * (w1 + 1 + wg), rAnel - 0.3 * g], [s0 + sg * w, rAnel - 0.3 * g], [s0 + sg * Math.min(c.pb - 1, w + Math.max(3, 0.08 * c.de)), rB], [s0 + sg * c.pb, rB]);
    } else if (c.junta === "rosca") {
      w = Math.max(2.5, 0.12 * c.de);
      p.push([s0, ro], [s0 + sg * w, ro], [s0 + sg * w, ro * 0.95], [s0 + sg * c.pb, ro * 0.95]);
    } else if (c.material === "cpvc" || c.material === "ppr") {
      /* água quente: nas fotos do produto a bolsa é lisa, sem o ressalto nem o friso do soldável marrom */
      p.push([s0, ro - ch], [s0 + sg * ch, ro], [s0 + sg * c.pb, ro]);
    } else {
      w = Math.max(1.6, 0.07 * c.de);
      var rc = ro * 0.955, rf = ro * 0.972, fim = Math.max(w + 2.5, c.pb - 1.4);
      p.push([s0, ro - ch], [s0 + sg * ch, ro], [s0 + sg * w, ro], [s0 + sg * (w + 0.6), rc], [s0 + sg * (fim - 0.5), rc], [s0 + sg * fim, rf], [s0 + sg * c.pb, rf]);
    }
  }
  function raioCorpo(c) {
    if (bocaDaLuva(c)) return c.de / 2;   /* o corpo da peça de esgoto tem o externo do TUBO; quem é mais larga é a bolsa */
    if (c.material === "cpvc" || c.material === "ppr") return c.od / 2;   /* água quente: na foto o corpo segue a bolsa, sem degrau */
    if (c.junta === "anel") return Math.max(c.de / 2 + c.e * 1.6, c.de / 2 + 1.5);
    if (c.junta === "capilar") return c.de / 2 + Math.max(0.8, c.e * 1.5);
    return c.od / 2 * 0.94;
  }
  function escala(p) { return p.map(function (x) { return x.length > 2 ? [x[0] * MM, x[1] * MM, x[2], x[3]] : [x[0] * MM, x[1] * MM]; }); }
  function cascaSaida(m, papel) { return { papel: papel || "corpo", malha: m }; }
  /* segmentos na volta: o orçamento de triângulos (TETO_CONEXAO) manda — peça de 3+ bocas usa menos */
  /* RODADA 2: na junta de anel (DE >= 70) a folga entre o tubo e a bolsa é de ~3,5 mm; com 12 a 14 lados o polígono do
     tubo e o da boca (fases diferentes no joelho) "mordiam" essa folga e a faixa escura saía serrilhada. Peça grande
     usa 24 lados (o mesmo número no tubo e na conexão) — teto próprio, TETO_CONEXAO_GRANDE */
  /* PARIDADE VISUAL (18/10/2026): com 12 lados a conexão de água DN 25 saía FACETADA ao lado da peça de verdade (a
     bancada mostrou o polígono na silhueta) — perto, 20 lados (16 com 3 bocas, 14 com 4); o teto acompanha */
  function segsDe(lod, de, bocas) { if (lod === "icone") return 48; /* ícone de catálogo (tools/hid-icones.html): silhueta lisa em 512 px */ if (lod === "longe") return 8; if (de >= 70) return 24; if (bocas >= 4) return 16; if (bocas === 3) return 18; return 20; }
  /* a peça do PERFIL MEDIDO (paridade, 18/10/2026) tem 10–17 quebras por perna e o arco pela corda: teto próprio — com
     mais de 700 elementos a cena já usa o LOD "longe" (8 lados) */
  function tetoConexao(de, produto) { return produto ? (de >= 70 ? 4800 : 3200) : (de >= 70 ? 2800 : 2000); }
  function segsNoTeto(segs, estacoes, de, lod) {
    if (lod === "longe" || lod === "icone") return segs;
    var s2 = Math.floor(tetoConexao(de, true) / (2 * Math.max(1, estacoes)) / 4) * 4;
    return Math.max(16, Math.min(segs, s2));
  }

  /* ============================================================== TUBO
   * t = { p1, p2, material, dn, classe?, sistema }
   * o = { recuo1, recuo2 (m, encurta a ponta para entrar na bolsa), livre1, livre2
   *       (ponta solta: chanfrada), lod }
   * Desenha o tubo OCO com o DE e a espessura da norma, a ponta chanfrada onde
   * ela aparece e, a cada BARRA comercial, a luva (soldável) ou a bolsa do
   * próprio tubo (junta de anel), voltada para montante. */
  function tuboBruto(t, o) {
    o = o || {};
    var c = cotasTubo(t.material, t.dn, t.classe), P1 = pv(t.p1), P2 = pv(t.p2);
    if (o.desloc1) P1 = add(P1, pv(o.desloc1)); if (o.desloc2) P2 = add(P2, pv(o.desloc2));   /* redução excêntrica: o eixo encontra a bolsa deslocada */
    var d = nrmz(sub(P2, P1)), Ltot = len(sub(P2, P1));
    var r1 = Math.max(0, num(o.recuo1, 0)), r2 = Math.max(0, num(o.recuo2, 0));
    if (r1 + r2 > Ltot - 0.002) { var k = (Ltot - 0.002) / Math.max(1e-9, r1 + r2); r1 *= Math.max(0, k); r2 *= Math.max(0, k); }
    var A = add(P1, mul(d, r1)), L = (Ltot - r1 - r2) / MM, ro = c.de / 2, ri = ro - c.e, segs = segsDe(o.lod, c.de);
    var m = new Malha(), mA = new Malha(), ch = Math.min(c.e * 0.6, 2.5), lc = ch / Math.tan(15 * Math.PI / 180);
    if (lc > L / 3) { lc = L / 3; ch = lc * Math.tan(15 * Math.PI / 180); }
    var pf = [[0, ri]];
    if (o.livre1) pf.push([0, ro - ch], [lc, ro]); else pf.push([0, ro]);
    if (o.livre2) pf.push([L - lc, ro], [L, ro - ch]); else pf.push([L, ro]);
    pf.push([L, ri]);
    varrer(m, reta(A, d), escala(pf), segs, true);
    if (o.bolsaIntegral2 && c.junta === "anel" && o.bolsaAtras2 == null) { o = semCampos(o, []); var cxI = cotasConexao(t.material, "luva", t.dn); o.bolsaAtras2 = (c.pb + transicao({ material: t.material, dn: t.dn, de: c.de, e: c.e, pb: c.pb, od: cxI.od, junta: c.junta })) * MM; }
    /* bolsa PRÓPRIA numa ponta (o tubo de jusante de um joelho/tê/junção de esgoto recebe a ponta da conexão nela):
       a boca fica bolsaAtras ANTES do começo do tubo, voltada para a conexão */
    [[o.bolsaAtras1, A, d], [o.bolsaAtras2, add(A, mul(d, L * MM)), mul(d, -1)]].forEach(function (bx) {
      if (bx[0] == null || c.junta !== "anel") return;
      var cxb = cotasConexao(t.material, "luva", t.dn), bc0 = { material: t.material, dn: t.dn, de: c.de, e: c.e, pb: c.pb, od: cxb.od, junta: c.junta }, pfb0 = [];
      boca(pfb0, 0, +1, bc0);
      pfb0.push([c.pb + transicao(bc0), ro * 0.999], [c.pb + transicao(bc0) + 1, ro * 0.999], [c.pb + transicao(bc0) + 1, 0]);
      var camB0 = reta(add(bx[1], mul(bx[2], -bx[0])), bx[2]);
      varrer(m, camB0, escala(pfb0), segs, false); anelBorracha(mA, camB0, 0, +1, bc0, segs);
    });
    /* FAMÍLIAS REAIS (07/11/2026): a BOLSA DO PRÓPRIO TUBO na ponta 2, como a barra sai da fábrica (só a ficha/ícone e a bancada
       pedem: o.bolsaIntegral2 — o traçado do modelo não usa, a emenda dele continua a de antes). PVC soldável: NBR 5648:2018,
       Tabela 3 (profundidade da bolsa do tubo = c.pb) e a parede da bolsa = a do tubo (a bolsa é o próprio tubo alargado);
       esgoto e série R: a bolsa com o alojamento do anel, profundidade do catálogo (c.pb), a mesma da emenda de barra. */
    if (o.bolsaIntegral2 && t.material === "pvc_soldavel" && c.pb > 0) {   /* CPVC e PPR saem de fábrica com as pontas lisas */
      var E2 = add(A, mul(d, L * MM)), tI = Math.max(1.5 * c.e, 0.12 * c.de), chI = Math.min(0.6, c.e * 0.3), roB = ro + c.e;
      varrer(m, reta(E2, d), escala([[0, ro], [tI, roB], [tI + c.pb - chI, roB], [tI + c.pb, roB - chI], [tI + c.pb, ro + 0.03]]), segs, true);
    }
    var juntas = [];
    if (c.barra && Ltot / MM > c.barra * 1000 + 1) {
      var cx = cotasConexao(t.material, "luva", t.dn);
      for (var s = c.barra; s < Ltot - 0.05; s += c.barra) {
        var J = add(P1, mul(d, s));
        if (s < r1 + 0.05 || s > Ltot - r2 - 0.05) continue;
        /* EMENDA DA BARRA (15/11/2026, pedido do Rogério: "deixe as bolsas nos tubos quando a gente for usar a própria bolsa, de acordo com o
           catálogo"): o parâmetro do trecho t.emenda = "bolsa" (PADRÃO — a bolsa da própria barra, sem luva no orçamento) ou "luva" (luva de
           emenda; a contagem em biminst.rede.luvasQto). Esgoto: bolsa com alojamento do anel (boca()); soldável: a bolsa soldável do tubo
           (NBR 5648:2018, Tabela 3: profundidade c.pb, parede = a do tubo alargado, transição cônica curta) */
        if (t.emenda === "luva" && (c.junta === "soldavel" || c.junta === "anel")) {
          var Lm = cx.L / 2;
          varrer(m, reta(add(J, mul(d, -Lm * MM)), d), escala(perfilDuasBocas(cx.L, cx, cx, raioCorpo(cx))), segs, false);
        } else if (c.junta === "soldavel") {   /* a bolsa soldável do próprio tubo, boca para montante */
          var tS = Math.max(1.5 * c.e, 0.12 * c.de), chS = Math.min(0.6, c.e * 0.3), roS = ro + c.e;
          varrer(m, reta(add(J, mul(d, -c.pb * MM)), d), escala([[0, 0], [0, ro + 0.03], [0, roS - chS], [chS, roS], [c.pb, roS], [c.pb + tS, ro], [c.pb + tS, 0], [0, 0]]), segs, false);
        } else {   /* bolsa do próprio tubo, boca para montante (a ponta da barra de cima entra nela) */
          var bc = { material: t.material, dn: t.dn, de: c.de, e: c.e, pb: c.pb, od: cx.od, junta: c.junta }, pfb = [];
          boca(pfb, 0, +1, bc);
          pfb.push([c.pb + transicao(bc), ro * 0.999], [c.pb + transicao(bc) + 1, ro * 0.999], [c.pb + transicao(bc) + 1, 0]);
          var camB = reta(add(J, mul(d, -c.pb * MM)), d);
          varrer(m, camB, escala(pfb), segs, false); anelBorracha(mA, camB, 0, +1, bc, segs);
        }
        juntas.push({ s: s, tipo: t.emenda === "luva" ? "luva" : "bolsa" });
      }
    }
    var partesT = [cascaSaida(m)]; if (mA.idx.length) partesT.push(cascaSaida(mA, "anel"));
    /* MARCAÇÃO IMPRESSA DO TUBO de esgoto (06/11/2026): a tinta do fabricante ao longo do corpo, no meio do trecho, voltada para a
       vista isométrica — só no Alto; 16 triângulos por tubo (js/biminstgeoreal.js) */
    var RLt = real();
    /* FAMÍLIAS REAIS (07/11/2026): a impressão também no PPR e no CPVC (a linha da ficha Amanco Wavin) e no cobre (classe e norma);
       o.marcaIcone: o ícone da ficha mostra a marcação como o produto */
    var MARCA_IMPRESSA = { pvc_esgoto: "TIGRE", pvc_serie_r: "TIGRE", ppr: "AMANCO WAVIN", cpvc: "AMANCO WAVIN", cobre: "" };
    if (RLt && (o.lod === "perto" || o.marcaIcone) && MARCA_IMPRESSA[t.material] != null && L > 4 * c.de) {
      var hT = Math.min(16, Math.max(5, 0.16 * c.de)), asp8 = Math.max(8, Math.floor(Math.min(L * 0.6, 520) / hT / 8) * 8), Lm = asp8 * hT, s0m = (L - Lm) / 2, PREFt = nrmz([1, 0.72, 1.18]), refT = sub(PREFt, mul(d, dot(PREFt, d)));
      refT = len(refT) > 0.2 ? nrmz(refT) : perp(d);
      var fxT = RLt.faixa(A, d, refT, (ro + Math.max(0.3, 0.004 * ro)) * MM, s0m * MM, (s0m + Lm) * MM, hT / ro, 8, 1), mT = new Malha();
      mT.pos = fxT.pos; mT.nrm = fxT.nrm; mT.idx = fxT.idx; mT.uv = fxT.uv; mT.cascas = [];
      partesT.push({ papel: "marca", malha: mT, texto: RLt.textoMarca(t.material === "cobre" ? "" : marcaFicha("tubo", t.material, null, t.dn), t.material, t.dn, false, c), aspecto: asp8, cor: (APAR[t.material] || {}).cor, impressa: true });
    }
    /* a gravação do fabricante ao longo do tubo soldável (só o 3D Alto pede: o.marcacao; js/biminstgeoreal-agua.js) */
    if ((o.marcacao || o.marcaIcone) && t.material === "pvc_soldavel" && o.lod !== "longe") { var RAt = dep("HidGeoRealAgua", "./biminstgeoreal-agua.js"), mT = RAt && RAt.marcaTubo ? RAt.marcaTubo(HidGeo, t, A, add(A, mul(d, L * MM)), c.de) : null; if (mT) partesT.push(mT); }
    return { partes: partesT, cotas: c, juntas: juntas, inicio: A, fim: add(A, mul(d, L * MM)), aConferir: c.aConferir };
  }

  /* ====================================================== CACHE POR PEÇA (FLUIDEZ, rodada 4, 18/10/2026)
   * Cada troca de parâmetro refazia a geometria de TODOS os tubos e conexões (varrer o perfil, anéis, bolsas) — ~40 a
   * 70 ms no modelo médio. A forma de um tubo depende só do tipo, do DN, da classe, do vetor p1 → p2 e das opções
   * (recuos, pontas livres, bolsas, deslocamentos, nível de detalhe); a de uma conexão, do tipo, do material, dos DN e
   * das DIREÇÕES dos ramos. Então a chave é isso (relativo à âncora: p1 do tubo, o ponto da conexão) e a "matriz por
   * instância" é a translação até a âncora: a mesma peça em outro lugar (os banheiros copiados) e a peça que não mudou
   * entre duas reconstruções saem do cache, só transladadas (cópia das listas — quem recebe pode mexer nelas).
   * As portas da conexão levam o trecho/lado do nó ATUAL (o índice do eixo fica guardado).
   * TETO EM BYTES (16/11/2026, no molde do tetoCena do js/biminstsombra.js): peça grande custa muito mais memória que
   * pequena, então o limite é a SOMA estimada dos bytes (listas de números = 8 bytes por valor + ~200 por parte), não a
   * contagem; 4% do jsHeapSizeLimit entre 64 e 192 MB (128 MB sem a medida). Passou do teto saem as menos usadas (a
   * usada vai para o fim). Segurança: no máximo 6000 formas. O despejo NÃO dá dispose (aqui são só listas, a geometria
   * de quem recebeu é cópia). HidGeo.cache: { ligado, acertos, faltas, bytes, teto, limpar() }. */
  function tetoCache() {
    var lim = 0; try { lim = (typeof performance !== "undefined" && performance.memory && performance.memory.jsHeapSizeLimit) || 0; } catch (e) { lim = 0; }
    var MB = 1048576; if (!lim) return 128 * MB;
    return Math.max(64 * MB, Math.min(192 * MB, Math.floor(lim * 0.04)));
  }
  var CACHE = { m: new Map(), b: new Map(), bytes: 0, teto: tetoCache(), ligado: true, acertos: 0, faltas: 0, despejos: 0, MAX: 6000 };
  function bytesDeLista(a) { return Array.isArray(a) ? 8 * a.length + 32 : 0; }
  function bytesDeValor(v) {
    var n = 256;
    (v.partes || []).forEach(function (pt) {
      n += 200; var ml = pt && pt.malha; if (!ml) return;
      Object.keys(ml).forEach(function (k) { var x = ml[k]; if (k === "cascas") (x || []).forEach(function (c) { n += bytesDeLista(c); }); else n += bytesDeLista(x); });
    });
    n += 160 * ((v.portas || []).length + (v.juntas || []).length);
    return n;
  }
  function zerarCache() { CACHE.m.clear(); CACHE.b.clear(); CACHE.bytes = 0; }
  function rq(v) { return typeof v === "number" ? Math.round(v * 1e6) / 1e6 : v; }
  function chaveDe(obj) { return JSON.stringify(obj, function (k, v) { return typeof v === "number" ? rq(v) : (typeof v === "function" ? "fn" : v); }); }
  function semCampos(o, fora) { var r = {}; Object.keys(o || {}).forEach(function (k) { if (fora.indexOf(k) < 0) r[k] = o[k]; }); return r; }
  function malhaTransl(ml, T) {
    var n = Object.create(Malha.prototype);
    Object.keys(ml).forEach(function (k) { if (k === "pos" || k === "cascas") { n[k] = null; return; } var v = ml[k]; n[k] = Array.isArray(v) ? v.slice() : v; });   /* a posição e as cascas são refeitas abaixo (a ordem das chaves fica) */
    var ps = ml.pos, q = new Array(ps.length);
    for (var i = 0; i < ps.length; i += 3) { q[i] = ps[i] + T[0]; q[i + 1] = ps[i + 1] + T[1]; q[i + 2] = ps[i + 2] + T[2]; }
    n.pos = q; n.cascas = (ml.cascas || []).map(function (c) { return c.slice(); });
    return n;
  }
  /* ⚠ MEMÓRIA DO BARRILETE (26/12/2026, medido no Traçar da casa com caixa d'água): noMemo() guardava, por nó medido, a peça 3D INTEIRA no lugar dela (uma cópia
     da malha por posição tentada, até 5.000 nós), e quem usa noMemo só lê recuos, faces e bolsas: metade da memória viva do Traçar era malha que ninguém lia.
     SO_MEDIDA ligada (medirNo: noMemo, facesNo e a regra das juntas do biminst) = a conexão entra no cache SEM a malha, com chave própria ("m"), e as partes não são
     copiadas para a posição; quem desenha (no()) nunca acha essa entrada. A conta dos recuos não passa pela malha. */
  var SO_MEDIDA = false;
  function partesTransl(partes, T) { return (partes || []).map(function (pt) { var o = {}; Object.keys(pt).forEach(function (k) { o[k] = pt[k]; }); if (pt.malha) o.malha = malhaTransl(pt.malha, T); return o; }); }
  function semMalha(partes) { return (partes || []).map(function (pt) { var o = {}; Object.keys(pt).forEach(function (k) { if (k !== "malha") o[k] = pt[k]; }); return o; }); }
  function guardar(k, v) {
    var nb = bytesDeValor(v), ant = CACHE.b.get(k); if (ant != null) CACHE.bytes -= ant;
    CACHE.m.set(k, v); CACHE.b.set(k, nb); CACHE.bytes += nb;
    while ((CACHE.bytes > CACHE.teto || CACHE.m.size > CACHE.MAX) && CACHE.m.size) {
      var k0 = CACHE.m.keys().next().value; CACHE.bytes -= CACHE.b.get(k0) || 0; CACHE.m.delete(k0); CACHE.b.delete(k0); CACHE.despejos++;
    }
  }
  function achar(k) { var v = CACHE.m.get(k); if (v) { CACHE.m.delete(k); CACHE.m.set(k, v); } return v; }   /* a usada vai para o fim (sai por último) */
  function tubo(t, o) {
    // eletrica-v2: eletroduto de verdade (js/elegeo.js: corrugado ondulado, rígido com luva, flexível metálico em espiral). Sem EleGeo, ou null = o desenho de antes.
    if (t && t.p1 && t.p2 && global.EleGeo && /^elet_/.test(t.material || "")) { var geEle = null; try { geEle = global.EleGeo.tubo(t, o); } catch (eEle) { geEle = null; } if (geEle) return geEle; }
    if (!CACHE.ligado || !t || !t.p1 || !t.p2) return tuboBruto(t, o);
    var P1 = pv(t.p1), P2 = pv(t.p2), k = "t" + chaveDe({ t: semCampos(t, ["p1", "p2", "id", "avisos", "comprimento", "comprimentoH", "desnivel", "inclinacao"]), d: sub(P2, P1), o: o || {} });
    var c = achar(k);
    if (c) {
      CACHE.acertos++;
      var r = {}; Object.keys(c).forEach(function (x) { r[x] = c[x]; });
      r.partes = partesTransl(c.partes, P1); r.inicio = add(c.inicio, P1); r.fim = add(c.fim, P1); r.juntas = (c.juntas || []).map(function (j) { return { s: j.s, tipo: j.tipo }; });
      return r;
    }
    CACHE.faltas++;
    var g = tuboBruto(t, o); if (!g) return g;
    var mP = mul(P1, -1), rel = {}; Object.keys(g).forEach(function (x) { rel[x] = g[x]; });
    rel.partes = partesTransl(g.partes, mP); rel.inicio = add(g.inicio, mP); rel.fim = add(g.fim, mP);
    guardar(k, rel);
    return g;
  }
  /* JOELHO/CURVA DO TUBO DE DESCIDA DA VÁLVULA (15/11/2026): o tubo é BRANCO e a curva do pé é AZUL de fábrica, com anéis (peça de catálogo "tubo de descida com
     joelho azul"): as peças do material pvc_descarga ganham o papel "azulDescarga" (o anel de borracha e as marcas ficam como estão) */
  /* JOELHO 90° COM VISITA (pedido 162, 26/12/2026). A boca de visita sai no eixo da PONTA (a perna de jusante), do lado oposto a ela, como na foto do catálogo
     (Amanco 11653, Tigre 26257468). Face a 102 mm do eixo: a altura total 202 mm da tabela Tigre (js/hidcatalogosn.js, joelho90Visita H) menos os 100 mm da ponta; a série R
     100 × 75 (Amanco 14151) sai a 106 mm. O disco é o plug que a fecha (a peça vai na lista: BimInst.partesConexao). */
  var VISITA_Z = { 50: 102.3, 75: 106 };
  /* ⚠ JUNÇÃO 26/12/2026: quando a peça já vem da ficha com a boca de visita (js/biminstgeoreal-linhas.js, `faceV` = a face dela em mm), aqui entra SÓ o plug, nessa face:
     sem isto o joelho saía com duas bocas, uma dentro da outra. */
  function bocaDeVisita(c, eixos, o, faceV) {
    var dnV = num(c.dn2, 0), ex = (eixos || []).filter(function (e) { return e && e.dir; }); if (!dnV || ex.length !== 2) return [];
    var jus = jusante(ex) || ex[0], d = mul(jus.dir, -1), lv = cotasConexao(c.material, "luva", dnV), linha = cotasConexao(c.material, "joelho90", c.dn);
    var b = { material: c.material, dn: dnV, de: lv.de, od: lv.od, pb: lv.pb, e: lv.e, junta: lv.junta }, z = faceV || VISITA_Z[dnV] || (linha.z || 100), q = [], lod = (o || {}).lod;
    var m = new Malha(), mA = new Malha(), mT = new Malha(), cam = reta(pv(c), d), segs = segsDe(lod, lv.de);
    if (!faceV) {
      boca(q, z, -1, b); q.reverse();
      varrer(m, cam, escala(perfilRamal("te", b, raioCorpo(linha), 1, z).concat(q)), segs, false);
      anelBorracha(mA, cam, z, -1, b, segs);
    }
    var rP = lv.de / 2, rA = Math.min(lv.od / 2, rP + 3);
    varrer(mT, cam, escala([[z - lv.pb * 0.6, 0], [z - lv.pb * 0.6, rP], [z + 1, rP], [z + 1, rA], [z + 5, rA], [z + 5, 0]]), segs, false);
    return (faceV ? [] : [cascaSaida(m)]).concat(mA.idx.length ? [cascaSaida(mA, "anel")] : []).concat([cascaSaida(mT)]);
  }
  function conexao(c, eixos, o) {
    /* a curva do eletroduto roscável é a peça da ficha (curva longa macho + luvas), no js/elegeo.js; null = a construção de sempre */
    if (c && global.EleGeo && global.EleGeo.conexao && /^elet_/.test(c.material || "")) { var gE = null; try { gE = global.EleGeo.conexao(c, eixos, o); } catch (eE) { gE = null; } if (gE) return gE; }
    var g = conexaoCaching(c, eixos, o);
    if (g && c && c.tipo === "joelho90_visita" && g.partes) { var gv = {}; Object.keys(g).forEach(function (k) { gv[k] = g[k]; }); gv.partes = g.partes.concat(bocaDeVisita(c, eixos, o, g.faces && g.faces.V)); g = gv; }
    if (g && c && c.material === "pvc_descarga" && g.partes) g.partes = g.partes.map(function (pt) {
      if (pt.papel && pt.papel !== "corpo") return pt;
      var q = {}; Object.keys(pt).forEach(function (k) { q[k] = pt[k]; }); q.papel = "azulDescarga"; return q;
    });
    return g;
  }
  /* a conexão com o acabamento (canto arredondado e boca escura por dentro). ⚠ a peça de longe e a que só vai ser medida ficam cruas: lá o acabamento só custa */
  function conexaoFeita(c, eixos, o) {
    var lod = o && o.lod, ant = PELE, g; PELE = SO_MEDIDA || lod === "longe" || (o && o.semPele) ? 0 : (lod === "icone" || (o && o.fino) ? 2 : 1);
    try { g = conexaoBruta(c, eixos, o); } finally { var p = PELE; PELE = ant; }
    if (g && p && g.partes) { var PMt = dep("HidPecaMotor", "./hidpecamotor.js"); if (PMt) PMt.interior(g.partes, g.portas, pv(c), Number(g.cotas && (g.cotas.rCentral || g.cotas.R)) * MM || 0); }
    return g;
  }
  function conexaoCaching(c, eixos, o) {
    if (!CACHE.ligado || !c || !eixos) return conexaoFeita(c, eixos, o);
    /* o.trechos (o no() passa TODOS os trechos, com posição) só serve à redução excêntrica: entra na chave só a
       orientação dela em cada ramo — com o mapa inteiro a chave era única por lugar e enorme */
    var oo = o || {}, TR = oo.trechos || null;
    var P = pv(c), ex = eixos.map(function (e) { var tr = TR && TR[e.trecho]; return { l: e.lado, d: e.dir, dn: e.dn, m: e.material, p: !!e.passante, x: tr && tr.excentrica ? tr.excentrica : null }; });
    var k = "c" + chaveDe({ c: semCampos(c, ["x", "y", "z", "id", "ramos", "juntaDe", "nome", "sinapi", "codigo"]), e: ex, o: semCampos(oo, ["trechos"]) });
    var h = achar(k) || (SO_MEDIDA ? achar("m" + k) : null);
    if (h) {
      CACHE.acertos++;
      var r = {}; Object.keys(h).forEach(function (x) { r[x] = h[x]; });
      r.partes = SO_MEDIDA ? h.partes : partesTransl(h.partes, P);   /* na medida só se lê */
      r.portas = h.portas.map(function (pt) { var q = {}; Object.keys(pt).forEach(function (x) { q[x] = pt[x]; }); var e = eixos[pt._eixo]; if (e) { q.trecho = e.trecho; q.lado = e.lado; } delete q._eixo; return q; });
      return r;
    }
    CACHE.faltas++;
    var g = conexaoFeita(c, eixos, o); if (!g) return g;
    var portasRel = (g.portas || []).map(function (pt) {
      var q = {}; Object.keys(pt).forEach(function (x) { q[x] = pt[x]; });
      for (var i = 0; i < eixos.length; i++) if (eixos[i].trecho === pt.trecho && eixos[i].lado === pt.lado) { q._eixo = i; break; }
      return q;
    });
    if (portasRel.some(function (q) { return q._eixo == null; })) return g;   /* porta sem eixo conhecido: não guarda */
    var rel = {}; Object.keys(g).forEach(function (x) { rel[x] = g[x]; });
    rel.partes = SO_MEDIDA ? semMalha(g.partes) : partesTransl(g.partes, mul(P, -1)); rel.portas = portasRel;
    guardar(SO_MEDIDA ? "m" + k : k, rel);
    return g;
  }

  /* ============================================================ CONEXÕES */
  /* as direções de cada ramo que chega ao nó (saindo dele), com o trecho e a ponta (0 = p1, 1 = p2) */
  function eixosDoNo(P, ramosIds, trechosPorId, tol) {
    var Pv = pv(P), out = [], T = tol || 0.02;
    (ramosIds || []).forEach(function (id) {
      var t = trechosPorId[id]; if (!t) return;
      var a = pv(t.p1), b = pv(t.p2);
      if (len(sub(a, Pv)) <= T) out.push({ trecho: id, lado: 0, dir: nrmz(sub(b, a)), dn: t.dn, material: t.material, sistema: t.sistema });
      else if (len(sub(b, Pv)) <= T) out.push({ trecho: id, lado: 1, dir: nrmz(sub(a, b)), dn: t.dn, material: t.material, sistema: t.sistema });
      else { var d = nrmz(sub(b, a)); out.push({ trecho: id, lado: -1, dir: d, dn: t.dn, material: t.material, sistema: t.sistema, passante: true }, { trecho: id, lado: -1, dir: mul(d, -1), dn: t.dn, material: t.material, sistema: t.sistema, passante: true }); }
    });
    return out;
  }
  /* o ramo de JUSANTE no nó: o trecho que COMEÇA nele (o esgoto escoa de p1 para p2), com pelo menos um que chega */
  /* ⚠ 13/11/2026 — JUSANTE PELA GRAVIDADE: o trecho desenhado da caixa de inspeção PARA TRÁS (p1 a jusante) invertia a peça —
     a ponta do joelho ia para montante e a bolsa verde do tubo aparecia POR CIMA da conexão; na junção, a bolsa do tubo caía no
     meio da peça (prints do Rogério: "tem que ser o que é real"). Esgoto escoa para baixo: com caimento visível (o ramo que
     DESCE saindo do nó, único), ele é o de jusante; nivelado, vale o sentido p1 → p2 como antes. */
  var CAIMENTO_MIN = 1e-4;
  var SEM_GRAVIDADE = 0;
  function jusante(lista) {
    var ns = lista.filter(function (e) { return e && !e.passante && e.dir; });
    /* só no ESGOTO (água desce). Na VENTILAÇÃO o ar sobe e o tubo nasce no topo do TQ: a regra lá invertia a peça e o auditor
       via ventilação terminando na caixa sifonada (test-hid-predio, 14/11/2026) — lá vale o sentido do desenho */
    if (!SEM_GRAVIDADE && ns.length >= 2 && ns.every(function (e) { return e.sistema === "esgoto"; })) {
      var ord = ns.slice().sort(function (a, b) { return a.dir[1] - b.dir[1]; });
      if (ord[0].dir[1] < -CAIMENTO_MIN && ord[1].dir[1] > ord[0].dir[1] + CAIMENTO_MIN) return ord[0];
    }
    var j = lista.filter(function (e) { return e && !e.passante && e.lado === 0; }), mo = lista.filter(function (e) { return e && !e.passante && e.lado === 1; }); return j.length === 1 && mo.length >= 1 ? j[0] : null;
  }
  function desvio(d1, d2) { return Math.acos(Math.max(-1, Math.min(1, -dot(d1, d2)))) * 180 / Math.PI; }

  /* a PEÇA PRINCIPAL de um nó: joelho, curva, tê, junção, luva, redução, cruzeta.
     c = { tipo, material, dn, dn2, x, y, z, sistema }, eixos = eixosDoNo(...).
     Devolve { partes, portas:[{trecho, lado, recuo (m)}], cotas, aConferir } ou null. */

  /* ======================================================== PEÇA PELO PERFIL MEDIDO DO PRODUTO
   * (paridade, 18/10/2026 — "a conexão tem que ficar igualzinha à peça"). Cada perna é a revolução do PERFIL medido na
   * peça de verdade (dados-fonte/hidro/geometria/produto-perfis.json: raio externo ao longo do eixo, do fim da zona de
   * encontro até a face, e o furo): no joelho/curva o caminho é a curva do raio central, na derivação a linha reta e o
   * ramal. O tubo começa no CONECTOR da perna (ele entra na luva/bolsa da peça e fica escondido nela); do lado da LUVA
   * (a ponta da peça) a luva simples do produto abraça a ponta e o tubo começa na face dela. */
  var CHAVE_PERFIL = { pvc_esgoto: { joelho90: "esg-joelho", joelho45: "esg-joelho", curva90: "esg-curva", curva45: "esg-curva", juncao: "esg-juncao", te: "esg-te", te_reducao: "esg-te", luva: "esg-luva",
                                     /* ESGOTO REAL (06/11/2026): tipos novos pelo perfil medido (lote "esgoto-2026-11") */
                                     curva90_curta: "esg-curvacurta", juncao_dupla: "esg-juncaodupla", cruzeta: "esg-cruzeta", luva_correr: "esg-luvacorrer", cap: "esg-cap", joelho90_anel_labial: "esg-joelhoanel" },
                       pvc_serie_r: { joelho90: "esgr-joelho", joelho45: "esgr-joelho", curva90: "esgr-curva", curva45: "esgr-curva", curva90_curta: "esgr-curvacurta", juncao: "esgr-juncao",
                                      juncao_dupla: "esgr-juncaodupla", te: "esgr-te", te_reducao: "esgr-te", te_inspecao: "esgr-teinsp", luva: "esgr-luva", luva_correr: "esgr-luvacorrer", cap: "esgr-cap" },
                       pvc_soldavel: { joelho90: "af-joelho", joelho45: "af-joelho", te: "af-te", te_reducao: "af-te", luva: "af-luva", joelho_bucha: "af-joelhoazul" } };
  /* o lote de esgoto de 06/11/2026 pode ser desligado (HidGeo.perfisNovos = false): a peça volta à construção de antes */
  var PERFIS_NOVOS = { ligado: true };
  function segsProduto(lod, dn) { if (lod === "longe") return 8; if (lod === "icone") return 64; return dn >= 100 ? 40 : (dn >= 75 ? 32 : (dn >= 40 ? 24 : 20)); }
  /* o FIM DA PONTA na perna da luva: o conector da família quando ele fica dentro da luva (tê/junção: a ponta entra até o
     meio dela); no joelho/curva a família põe o conector no começo da luva — a ponta vai então até o meio da luva */
  function pontaFim(pe) { return pe.conector - pe.luvaIni >= 10 ? pe.conector : pe.luvaIni + (pe.face - pe.luvaIni) / 2; }
  /* ⚠ 2ª PRIORIDADE de 21/10/2026 (print do Rogério): a ventilação saía do tê do ramal e o JOELHO seguinte ficava a 8–12 cm do centro
     do tê — menos que a face da derivação do tê (DN 50: 79,4 mm) + a face do joelho (DN 50: 71,2 mm): as duas peças se sobrepunham, o
     joelho "descia" para dentro do tê e a ponta do tubo não entrava em bolsa nenhuma. alcanceDerivacao = a distância mínima, no eixo da
     derivação, do centro do tê/junção até o vértice da próxima conexão (m): face da derivação (perna 3 do perfil medido) + face da
     perna da conexão seguinte que recebe o tubo (a de bolsa; com luva, a maior). Sem o perfil medido: null (o traçado decide como antes) */
  function alcanceDerivacao(material, tipoNo, dnNo, tipoProx, dnProx) {
    var pN = perfilProduto(material, tipoNo, dnNo), pP = perfilProduto(material, tipoProx, dnProx); if (!pN || !pP) return null;
    var d = (pN.pernas || []).filter(function (x) { return Number(x.id) === 3; })[0]; if (!d) return null;   /* a derivação dos perfis de tê/junção */
    var bolsa = (pP.pernas || []).filter(function (x) { return !x.luva; }).map(function (x) { return Number(x.face) || 0; }), todas = (pP.pernas || []).map(function (x) { return Number(x.face) || 0; });
    var fP = bolsa.length ? Math.min.apply(null, bolsa) : Math.max.apply(null, todas.concat([0]));
    /* o joelho/curva de 45° usa o perfil medido de 90° com a tangência do ângulo (a mesma conta do desenho: sh = s − tl0 + tl) */
    var ang = /45$/.test(String(tipoProx)) ? 45 : 90, a0 = (Number(pP.angulo) || 90) * Math.PI / 180, rc = Number(pP.rCentral) || 0;
    if (rc > 0 && ang !== Number(pP.angulo || 90)) fP = fP - rc * Math.tan(a0 / 2) + rc * Math.tan(ang * Math.PI / 180 / 2);
    return (Number(d.face) + fP) * MM;
  }
  /* a FACE de uma perna da peça medida (m), do centro (tê/junção) ou do vértice (joelho/curva) até a boca: papel "derivacao" (perna 3
     do tê/junção), "bolsa" (a perna sem luva — o tubo que CHEGA no joelho) ou "luva" (a perna com luva — o tubo que SAI); no joelho, a
     tangência do ângulo real (desvio em graus) entra como no desenho. Sem o perfil: null */
  function faceProduto(material, tipo, dn, papel, desvioGraus) {
    var pp = perfilProduto(material, tipo, dn); if (!pp) return null;
    var ps = pp.pernas || [], pe = null;
    if (papel === "derivacao") pe = ps.filter(function (x) { return Number(x.id) === 3; })[0];
    else if (papel === "luva") pe = ps.filter(function (x) { return x.luva; })[0] || ps.slice().sort(function (a, b) { return b.face - a.face; })[0];
    else pe = ps.filter(function (x) { return !x.luva; }).sort(function (a, b) { return a.face - b.face; })[0] || ps[0];
    if (!pe) return null;
    var f = Number(pe.face) || 0, rc = Number(pp.rCentral) || 0;
    if (pp.tipo === "cotovelo" && rc > 0 && desvioGraus != null) f = f - rc * Math.tan((Number(pp.angulo) || 90) * Math.PI / 360) + rc * Math.tan(Number(desvioGraus) * Math.PI / 360);
    return f * MM;
  }
  /* a FACE pela MESMA conta do 3D (conexao): um nó sintético com os tubos nas direções dadas — ramos [{ d: [x,y,z] (do nó para fora),
     chega: true = o tubo TERMINA no nó (montante), false = COMEÇA nele (jusante), passante: true = atravessa (o ramal do tê), dn }];
     devolve a face (m) de cada ramo, na ordem (null onde a peça não deu porta). É o que o traçado usa para medir o encaixe — a peça
     medida, a luva, a bucha e o ramal fora do catálogo saem exatamente como no desenho */
  /* perf 16/11/2026: as faces de um nó sintético são uma conta pura de (peça, ramos) — o Traçar a repete milhares de vezes; memória curta (esvazia sozinha em 60 s parada e ao passar de 3000) */
  var FN = { m: {}, n: 0, t: 0 };
  function facesNo(c, ramos) {
    var ag = Date.now(), k; if (ag - FN.t > 60000 || FN.n > 3000) { FN.m = {}; FN.n = 0; } FN.t = ag;
    try { k = JSON.stringify([c, ramos]); } catch (eK) { return facesNo0(c, ramos); }
    var h = FN.m[k]; if (h === undefined) { h = facesNo0(c, ramos); FN.m[k] = h; FN.n++; }
    return h && h.slice ? h.slice() : h;
  }
  function facesNo0(c, ramos) {
    var T = {}, ids = [];
    ramos.forEach(function (r, i) {
      var id = "s" + i, d = nrmz(pv(r.d)), L = 1, a, b;
      if (r.passante) { a = [-d[0] * L, -d[1] * L, -d[2] * L]; b = [d[0] * L, d[1] * L, d[2] * L]; }
      else if (r.chega) { a = [d[0] * L, d[1] * L, d[2] * L]; b = [0, 0, 0]; }
      else { a = [0, 0, 0]; b = [d[0] * L, d[1] * L, d[2] * L]; }
      T[id] = { id: id, p1: { x: a[0], y: a[1], z: a[2] }, p2: { x: b[0], y: b[1], z: b[2] }, dn: r.dn, material: c.material, sistema: c.sistema || "esgoto" }; ids.push(id);
    });
    var cc = {}; Object.keys(c).forEach(function (k) { cc[k] = c[k]; }); cc.x = 0; cc.y = 0; cc.z = 0; cc.ramos = ids;
    /* a peça sintética do traçado já DECLARA quem chega e quem sai (ramos[i].chega): o caimento não manda aqui — sem isso o
       prédio inteiro descia 13 cm e a ventilação caía dentro da caixa sifonada (test-hid-predio, 14/11/2026) */
    var r0 = null; SEM_GRAVIDADE++; try { r0 = medirNo([cc], T, { tol: 1e-6 }); } catch (e) { r0 = null; } finally { SEM_GRAVIDADE--; }
    return ids.map(function (id, i) { if (!r0) return null; var f = ramos[i].passante ? null : (r0.faces || {})[id + ":" + (ramos[i].chega ? 1 : 0)]; return f == null ? null : f; });
  }
  /* JOELHO DN 40 SN pela ficha (Tigre FT Esgoto Série Normal p.7: A = 39, B = 18, C = 21): o perfil medido tinha a bolsa de 15 mm (conector em 23,8) e a face em 38,8. A bolsa passa a ter
     a profundidade B da ficha e a face = A; a boca é o raio da bolsa do próprio perfil. Cópia: o dado medido não é alterado. */
  var J40 = null, FRISO40 = 23;   /* o friso da borda da bolsa curta de 40: raio 23 e 4 mm de largura, medidos na bolsa soldável do joelho 40 com anel (perfil esg-joelhoanel-40) */
  function joelho40Ficha(pf) {
    if (J40 && J40.orig === pf) return J40.novo;
    var SN = dep("HidCatalogoSN", "./hidcatalogosn.js"), D = SN && SN.DADOS && SN.DADOS.joelho90; if (!D || D.A["40"] == null) return pf;
    var n = JSON.parse(JSON.stringify(pf));
    n.pernas.forEach(function (pe) { var rb = pe.ext[pe.ext.length - 1][1]; pe.face = D.A["40"]; pe.conector = Math.round((D.A["40"] - D.B["40"]) * 100) / 100; pe.ext = [[pe.sIni, rb], [pe.face - 5, rb], [pe.face - 4, FRISO40], [pe.face, FRISO40]]; });
    n.fichaSN = "Tigre FT Esgoto Série Normal, p.7 (A 39, B 18, C 21)";
    J40 = { orig: pf, novo: n }; return n;
  }
  function perfilProduto(material, tipo, dn) {
    var PR = produto(), base = (CHAVE_PERFIL[material] || {})[tipo]; if (!base || !PR || !PR.perfis) return null;
    var pf = PR.perfis[base + "-" + dn] || null;
    if (pf && PERFIS_NOVOS.ligado && material === "pvc_esgoto" && base === "esg-joelho" && Number(dn) === 40) pf = joelho40Ficha(pf);   /* com o lote desligado: a peça de antes (base 1.2.253) */
    return pf && pf.lote && !PERFIS_NOVOS.ligado ? null : pf;
  }
  /* o perfil de UMA perna no eixo dela (mm): pontos [s, r] do fim da zona de encontro à face; antes do 1º ponto, o 1º raio */
  function pernaPts(pe) {   /* fecha na FACE (o último raio vai até ela: sem chanfro falso entre a última seção e a face) */
    var p = (pe.ext || []).map(function (q) { return [q[0], q[1]]; });
    if (p.length && pe.face > p[p.length - 1][0] + 1e-6) p.push([pe.face, p[p.length - 1][1]]);
    return p;
  }
  /* DERIVAÇÃO SEM A COMBINAÇÃO MEDIDA (ESGOTO REAL, 07/11/2026): o tê/junção 100 × 100, 75 × 75… — o fabricante vende, mas a
     família da biblioteca só traz a combinação 100 × 50. As FACES e as PORTAS são as de antes (cotasConexao: a tabela do produto,
     PR.linha, ou a ficha — o traçado não muda); a FORMA das bocas é a medida: a bolsa e a ponta da linha do perfil do mesmo DN e a
     bolsa do ramal do perfil do DN dele, com o corpo liso entre elas. Sem a ponta nas cotas (duas bolsas) ou sem perfil do ramal:
     null (fica a construção da ficha). Não é medida desta combinação: a ficha segue com realismo pelo tipo, e as cotas, aConferir
     como antes. */
  function bocaMedida(pe, rCorpo) {
    /* o trecho da BOCA de uma perna medida (do 1º ponto acima do corpo até a face), em s da peça medida */
    var pts = pernaPts(pe), i0 = -1;
    for (var i = 0; i < pts.length; i++) if (pts[i][1] > rCorpo + 0.5) { i0 = i; break; }
    if (i0 < 0) return null;
    return pts.slice(Math.max(0, i0 - 1));
  }
  function derivacaoHibrida(c, eixos, o, pp) {
    if (!PERFIS_NOVOS.ligado || !(c.material === "pvc_esgoto" || c.material === "pvc_serie_r") || !/^(te|te_reducao|juncao)$/.test(c.tipo) || eixos.length !== 3) return null;
    var P = pv(c), lod = o.lod, m = new Malha(), mA = new Malha(), portas = [], segs = segsProduto(lod, c.dn);
    var par = null, best = 1e9;
    for (var i = 0; i < 3; i++) for (var j = i + 1; j < 3; j++) { var dv = desvio(eixos[i].dir, eixos[j].dir); if (dv < best) { best = dv; par = [i, j]; } }
    var ra = eixos[par[0]], rb = eixos[par[1]], ram = eixos.filter(function (_, k) { return k !== par[0] && k !== par[1]; })[0];
    var cot = desenhoDerivacao(cotasConexao(c.material, c.tipo, c.dn, c.tipo === "te_reducao" ? (c.dn2 || ram.dn) : 0, ram.dn), c, ram.dn);
    var jusR = cot.ponta && cot.zp ? jusante([ra, rb]) : null, duas = !jusR;   /* sem a ponta nas cotas: as DUAS bocas da linha são bolsa (como na ficha) */
    if (jusR && jusR !== ra) { var tmp = ra; ra = rb; rb = tmp; }
    var linha = pp.pernas.filter(function (x) { return !x.tampa && pp.pernas.some(function (y) { return y !== x && dot(x.d, y.d) < -0.99; }); });
    /* a BOLSA da linha: a perna sem luva de bolsa mais curta (face − conector) — a da ponta/luva é a mais funda */
    var curta = function (L0) { return L0.slice().sort(function (x, y) { return (x.face - x.conector) - (y.face - y.conector); })[0]; };
    var pA = linha.filter(function (x) { return x.luva; })[0], pB = curta(linha.filter(function (x) { return x !== pA; })); if (!pB || (!duas && (!pA || !(pA.luvaIni > 0)))) return null;
    var ppR = perfilProduto(c.material, c.tipo === "juncao" ? "juncao" : "te", ram.dn) || perfilProduto(c.material, "juncao", ram.dn) || perfilProduto(c.material, "te", ram.dn); if (!ppR) return null;
    /* o ramal tem de vir de uma perna de BOLSA: o alargamento junto da face. A perna de ponta (anel longe da face, depois tubo liso) era a
       "mais curta" no perfil DN 50 da série reforçada e o ramal saía como ponta (26/12/2026) */
    var ehBolsa = function (x) { var e = pernaPts(x), rM = 0, sM = 0; e.forEach(function (q) { if (q[1] >= rM) { rM = q[1]; sM = q[0]; } }); return x.face - sM <= 20; };
    var candR = ppR.pernas.filter(function (x) { return !x.tampa && !x.luva && ppR.pernas.some(function (y) { return y !== x && dot(x.d, y.d) < -0.99; }); });
    var lR = curta(candR.filter(ehBolsa)) || curta(candR); if (!lR) return null;
    var za = cot.zp, zb = cot.zr, zc = cot.zb, Lp = cot.ponta, tb = cotasTubo(c.material, c.dn), rT = tb.de / 2;
    if (duas) {   /* as faces da construção da ficha (conexaoBruta), as mesmas portas */
      if (c.tipo === "juncao") { var ladoA = dot(ram.dir, ra.dir) > dot(ram.dir, rb.dir); za = cot.L * (ladoA ? 0.6 : 0.4); zb = cot.L - za; zc = cot.L * 0.6; }
      else { za = zb = cot.zr; zc = cot.zb; }
      Lp = 0;
    }
    if (!(za > Lp + 2) || !(zb > 0) || !(zc > 0)) return null;
    var rCorpo = pernaPts(duas ? pB : pA)[0][1], bB = bocaMedida(pB, pernaPts(pB)[0][1]), rCorpoR = pernaPts(lR)[0][1], bR = bocaMedida(lR, rCorpoR);
    if (!bB || !bR) return null;
    /* a LINHA, de u = 0 (a ponta, face A) a u = za + zb (a face da bolsa B) */
    var L = za + zb, ch = Math.min(1.5, tb.e * 0.7), ext = duas ? [] : [[0, rT - ch], [ch * 3.7, rT], [Lp, rT], [Lp + 0.3, rCorpo]];
    var uB = function (s) { return L - (pB.face - s); }, b0 = uB(bB[0][0]);
    if (duas) { bB.slice().reverse().forEach(function (q) { ext.push([pB.face - q[0], q[1]]); }); Lp = pB.face - bB[0][0]; }
    if (!(b0 > Lp + 1)) return null;
    ext.push([b0, rCorpo]); bB.forEach(function (q) { ext.push([uB(q[0]), q[1]]); });
    ext = ext.filter(function (q, k) { return k === 0 || q[0] >= ext[k - 1][0] - 1e-6; });
    var furo = Math.min((pA && pA.furo) || rT - tb.e, pB.furo || rT - tb.e, rT - tb.e);
    segs = segsNoTeto(segs, ext.length + bR.length + 8, tb.de, lod);
    var bolH = function (pe, dn) { var ct = cotasTubo(c.material, dn); return { prof: pe.face - pe.conector, rTubo: ct.de / 2, parede: ct.e }; };
    var miH = comMiolo(ext, L, furo, duas ? bolH(pB, c.dn) : null, bolH(pB, c.dn), lod);
    varrer(m, reta(add(P, mul(ra.dir, za * MM)), mul(ra.dir, -1)), escala(miH.loop), segs, true);
    /* o RAMAL: de dentro da linha até a face zc, com a bolsa medida do DN dele */
    var uR = function (s) { return zc - (lR.face - s); }, r0 = uR(bR[0][0]), s0R = Math.max(1, rCorpo * 0.5);
    if (!(r0 > s0R + 1)) return null;
    /* o ramal nasce no raio do CORPO e só abre na bolsa, no tê e na junção: a foto do tê (img/hid-fotos/sn-te.jpg) mostra o pescoço com o degrau da bolsa a meio caminho e os dois corpos se
       cortando em quina a 45°. Com o raio da bolsa desde a linha (como era até 28/12/2026) o ramal ficava mais largo que o tubo que ele corta. A face, a bolsa e o conector não mudam */
    /* o pescoço é o trecho liso mais comprido antes da bolsa: junto da linha a medida pega o cruzamento dos dois corpos e desce até o raio do furo */
    var kP = 0, cP = 0; bR.forEach(function (q, iq) { var q2 = bR[iq + 1]; if (q2 && Math.abs(q2[1] - q[1]) < 0.3 && q[1] < bR[0][1] * 1.045 && q2[0] - q[0] > cP) { cP = q2[0] - q[0]; kP = iq; } }); if (kP) { bR = bR.slice(kP); r0 = uR(bR[0][0]); }
    var rIniR = Math.max(rCorpoR, bR[0][1]), rPesc = bR[0][1];
    /* ⚠ ramal e linha do mesmo raio: 0,1 mm a mais no ramal já punha o começo dele (escondido dentro da linha) para fora e aparecia um risco em pé no meio da peça */
    if (rIniR > rCorpo * 0.985 && rIniR < rCorpo * 1.03) { rIniR = rCorpo - 0.15; bR = bR.map(function (q) { return Math.abs(q[1] - rPesc) < 0.3 ? [q[0], rIniR] : q; }); }
    var extR = [[s0R, rIniR, 0, 1], [r0, rIniR]], nV = lod === "icone" ? Math.floor((r0 - s0R) / (0.22 * rCorpo)) : 0; for (var kV = 1; kV < nV; kV++) extR.splice(kV, 0, [s0R + (r0 - s0R) * kV / nV, rIniR, 0, 1]); if (nV > 1) extR.splice(1, 0, [s0R + 0.6, rIniR, 0, 1]);   /* na miniatura, voltas de vértices no pescoço: a sombra do canto fica no canto */
    bR.forEach(function (q) { extR.push([uR(q[0]), q[1]]); });
    var furoR = Math.min(lR.furo || rCorpoR * 0.9, cotasTubo(c.material, ram.dn).de / 2 - cotasTubo(c.material, ram.dn).e);
    var miHR = comMiolo(extR, zc, furoR, null, bolH(lR, ram.dn), lod);
    varrer(m, reta(P, ram.dir), escala(miHR.loop), segs, true);
    filete(m, P, ra.dir, ram.dir, rCorpo, rIniR, liso(extR), duas ? za - Lp : za - Lp - 0.3, b0 - za, segs, 0, null, rIniR > 0.98 * rCorpo ? s0R : 0);
    /* as PORTAS: as mesmas da construção da ficha (conexaoBruta) */
    var pbR = ram.dn < c.dn - 0.5 ? cotasConexao(c.material, "luva", ram.dn).pb : cot.pb;
    if (!ra.passante && duas) portas.push({ trecho: ra.trecho, lado: ra.lado, dir: ra.dir, recuo: Math.max(0, za - cot.pb) * MM, z: za * MM, pb: cot.pb * MM, dn: ra.dn, ramal: false });
    else if (!ra.passante) portas.push({ trecho: ra.trecho, lado: ra.lado, dir: ra.dir, recuo: za * MM, z: za * MM, pb: 0, dn: ra.dn, ponta: Lp * MM, bolsaAtras: Math.max(0, Lp - 1) * MM });
    if (!rb.passante) portas.push({ trecho: rb.trecho, lado: rb.lado, dir: rb.dir, recuo: Math.max(0, zb - cot.pb) * MM, z: zb * MM, pb: cot.pb * MM, dn: rb.dn, ramal: false });
    if (!ram.passante) portas.push({ trecho: ram.trecho, lado: ram.lado, dir: ram.dir, recuo: Math.max(0, zc - pbR) * MM, z: zc * MM, pb: pbR * MM, dn: ram.dn, ramal: true });
    /* o anel de borracha dentro das DUAS bolsas (a ponta não tem) */
    [[rb, zb, c.dn, bB[bB.length - 1][1], miH.aloj[1]], [ram, zc, ram.dn, bR[bR.length - 1][1], miHR.aloj[1]]].concat(duas ? [[ra, za, c.dn, bB[bB.length - 1][1], miH.aloj[0]]] : []).forEach(function (b) {
      anelBorracha(mA, reta(add(P, mul(b[0].dir, b[1] * MM)), mul(b[0].dir, -1)), 0, +1, { de: cotasTubo(c.material, b[2]).de, junta: "anel", rMaxAnel: b[3] - 1.0, aloj: b[4] }, segs);
    });
    var partes = [cascaSaida(m)]; if (mA.idx.length) partes.push(cascaSaida(mA, "anel"));
    /* a marcação na bolsa da linha (o mesmo critério das peças medidas) */
    var RL = real();
    if (RL && (lod === "perto" || lod === "icone")) {
      var melhor = null; for (var im = 0; im + 1 < bB.length; im++) { var la = bB[im + 1][0] - bB[im][0]; if (la > 0 && Math.abs(bB[im + 1][1] - bB[im][1]) <= 0.12 && (!melhor || la > melhor.L)) melhor = { a: uB(bB[im][0]), b: uB(bB[im + 1][0]), r: Math.max(bB[im][1], bB[im + 1][1]), L: la }; }
      if (melhor && melhor.L >= Math.max(8, 0.18 * tb.de)) {
        var txM = RL.textoMarca(marcaFicha("conexao", c.material, c.tipo, c.dn), c.material, c.dn, true), mg = Math.max(1, 0.08 * melhor.L), hB = Math.min(14, Math.max(3, 0.12 * tb.de)), Lb = melhor.L - 2 * mg, kT = 0.37 * txM.length;
        var hA = Math.min(Lb, hB * 1.3), angB = Math.min(2.2, kT * hA / 0.94 / melhor.r), dM = mul(ra.dir, -1), Cm = add(P, mul(ra.dir, za * MM)), PREF = nrmz([1, 0.72, 1.18]), refM = sub(PREF, mul(dM, dot(PREF, dM)));
        refM = len(refM) > 0.2 ? nrmz(refM) : perp(dM);
        var fx = RL.faixa(Cm, dM, refM, (melhor.r + Math.max(0.3, 0.004 * melhor.r)) * MM, (melhor.a + mg + (Lb - hA) / 2) * MM, (melhor.b - mg - (Lb - hA) / 2) * MM, angB, 28, 1, null, true), mM = new Malha();
        mM.pos = fx.pos; mM.nrm = fx.nrm; mM.idx = fx.idx; mM.uv = fx.uv; mM.cascas = [];
        partes.push({ papel: "marca", malha: mM, texto: txM, aspecto: angB * melhor.r / hA, cor: (APAR[c.material] || {}).cor });
      }
    }
    cot.formaMedida = pp.familia + " (bocas) — faces da tabela do produto/ficha" + (duas ? " (duas bolsas)" : ""); cot.perfilMedido = pp.familia + " (bocas)";
    /* o externo da BOCA (cotas da peça): o da bolsa medida junto da face (a ficha segue nas cotas da luva para o resto) */
    var sF = pB.face - Math.min(cot.pb * 0.5, 3), odB = 0; bB.forEach(function (q, k) { if (q[0] >= sF - 1e-6) odB = Math.max(odB, 2 * q[1]); var q2 = bB[k + 1]; if (q2 && q[0] < sF && q2[0] > sF) odB = Math.max(odB, 2 * (q[1] + (q2[1] - q[1]) * (sF - q[0]) / (q2[0] - q[0]))); });
    if (odB > 0) { if (cot.od != null && Math.abs(cot.od - odB) >= 0.5) cot.divergencia = (cot.divergencia ? cot.divergencia + "; " : "") + "externo da boca " + Math.round(odB * 100) / 100 + " mm (bolsa medida) × " + cot.od + " mm (ficha)"; cot.od = Math.round(odB * 100) / 100; cot.origem.od = "produto (bolsa medida)"; }
    return { partes: partes, portas: portas, cotas: cot, aConferir: !!cot.aConferir };
  }
  function conexaoProduto(c, eixos, o, pp) {
    /* lados múltiplos de 4 (a silhueta tem vértice nos quatro eixos) e mais lados no DN grande: a peça medida não pode sair facetada */
    var P = pv(c), lod = o.lod, m = new Malha(), portas = [], segs = segsProduto(lod, c.dn);
    var pernas = pp.pernas.slice(), luvaP = pernas.filter(function (x) { return x.luva; })[0] || null;
    /* as portas na semântica de sempre: BOLSA = face em z, o tubo entra até o conector (recuo = z − pb); PONTA (a perna da
       luva) = o tubo começa na face dela e a bolsa do tubo, ou a luva simples, a cobre (bolsaAtras = ponta − 1) */
    function portaB(e, face, conector, extra) { if (e.passante) return; var q = { trecho: e.trecho, lado: e.lado, dir: e.dir, recuo: conector * MM, z: face * MM, pb: (face - conector) * MM, dn: e.dn }; for (var k in (extra || {})) q[k] = extra[k]; portas.push(q); }
    /* a perna da LUVA (perfis: luva + luvaIni): a peça vai até o conector com a PONTA no raio do corpo; a luva simples que a
       abraça (do luvaIni à face, medida na mesma família) sai como parte própria (luvaEixo) — o nó (no) entrega essa parte à
       luva da regra das juntas (biminst.juntasDaPonta) ou a tira, quando a bolsa do tubo cobre a ponta */
    /* a BOLSA de uma perna para o comMiolo: face → conector é onde o tubo entra */
    function eixoDn(e, c0) { return e && e.dn ? e.dn : c0.dn; }
    function bolsaDe(pe, dn) { if (!pe || pe.tampa || !(pe.face > pe.conector)) return null; var ct = cotasTubo(c.material, dn); return { prof: pe.face - pe.conector, rTubo: ct.de / 2, parede: ct.e }; }
    var alojs = [null, null], partesLuva = [], rTuboP = cotasTubo(c.material, c.dn).de / 2, odReta = 0, marcaInfo = null;
    function rBoca(pe) { var ex = (pe && pe.ext) || []; return ex.length ? ex[ex.length - 1][1] : null; }
    function pernaSemLuva(pe) {
      var pts = pernaPts(pe); if (!pe.luva || !(pe.luvaIni > 0)) return pts;
      /* a PONTA (no DE do tubo: cabe na luva e na bolsa do tubo) do começo da luva até o fim dela (pontaFim) */
      return pts.filter(function (q) { return q[0] < pe.luvaIni - 1e-6; }).concat([[pe.luvaIni, pts[0][1]], [pe.luvaIni + 0.3, rTuboP], [pontaFim(pe), rTuboP]]);
    }
    function luvaDaPerna(pe, dir, desl, iE) {
      if (!pe.luva || !(pe.luvaIni > 0)) return;
      var rC = pernaPts(pe)[0][1], rIn = rC + 0.3, pts = pernaPts(pe).filter(function (q) { return q[0] >= pe.luvaIni - 1e-6 && q[1] > rIn; });
      if (pts.length < 2) return;
      var ml = new Malha(), lp = [[pe.luvaIni + desl, rIn]].concat(pts.map(function (q) { return [q[0] + desl, q[1]]; })).concat([[pe.face + desl, rIn]]);
      varrer(ml, reta(P, dir), escala(lp), segs, true);
      var pt = cascaSaida(ml); pt.luvaEixo = iE; partesLuva.push(pt);
    }
    /* o tubo de jusante começa no FIM DA PONTA (dentro da luva; sem a luva, a bolsa dele cobre a ponta: bolsaAtras) */
    function portaP(e, face, fim, luvaIni, rB) { if (e.passante) return; var ponta = Math.max(0, fim - luvaIni);
      portas.push({ trecho: e.trecho, lado: e.lado, dir: e.dir, recuo: fim * MM, z: face * MM, pb: (face - fim) * MM, dn: e.dn, ponta: ponta * MM, bolsaAtras: Math.max(0, ponta - 1) * MM, faceProduto: face * MM, produto: true, rBoca: rB }); }
    if (pp.tipo === "cotovelo") {
      if (eixos.length < 2) return null;
      var jus = jusante(eixos) || eixos[0], mon = jus === eixos[0] ? eixos[1] : eixos[0];
      var pJ = luvaP || (o.pernaJus != null ? pernas.filter(function (x) { return String(x.id) === String(o.pernaJus); })[0] : null) || pernas[0], pM = pernas.filter(function (x) { return x !== pJ; })[0] || pJ;
      var rc = pp.rCentral || 0, ang0 = (pp.angulo || 90) * Math.PI / 180, del = desvio(jus.dir, mon.dir) * Math.PI / 180;
      var tl0 = rc * Math.tan(ang0 / 2), tl = rc * Math.tan(del / 2);
      /* a perna reta do produto não muda com o ângulo: os s medidos andam junto com a tangência */
      var sh = function (sv) { return sv - tl0 + tl; };
      var ptsJ = pernaSemLuva(pJ), ptsM = pernaPts(pM), zJ = sh(ptsJ[ptsJ.length - 1][0]), zM = sh(pM.face);
      var rb = pp.rArco || Math.min(ptsJ[0][1], ptsM[0][1]), furo = Math.min(pJ.furo || rb * 0.9, pM.furo || rb * 0.9);
      /* o ARCO: a linha de centro e o raio do corpo medidos no próprio arco (rcArco/rArco: o joelho soldável tem o lado de
         fora mais chato que o toro do raio central nominal); as pernas continuam no lugar medido */
      var rcA = pp.rcArco || rc;
      /* estações do arco pela CORDA (≤ 0,08 mm do lado de fora): o joelho de 20 não precisa das 24 da curva longa de 100;
         a curva longa tem no mínimo 24 (pedido da rodada final) */
      var rOut = Math.max(1, rcA + rb), nArc = Math.max(8, Math.min(48, Math.ceil(del / (2 * Math.acos(Math.max(-1, 1 - 0.08 / rOut))))));
      if (/curva/.test(c.tipo)) nArc = Math.max(nArc, 24);
      nArc = lod === "icone" ? 40 : Math.min(nArc, 32);   /* DN 150/200 (06/11/2026): 32 estações no arco já dão corda < 0,06 mm — mais que isso só estoura o teto */
      var cam = cotovelo(P, jus.dir, mon.dir, zJ * MM, zM * MM, Math.max(1, rcA) * MM, o.passoArco || (lod === "longe" ? Math.PI / 4 : del / nArc * 1.0001));
      var Lc = cam.L / MM, tlA = (cam.Rb / MM) * Math.tan(del / 2), l1 = zJ - tlA, la = Lc - l1 - (zM - tlA);
      var ext = [];
      ptsJ.slice().reverse().forEach(function (q) { ext.push([zJ - sh(q[0]), q[1]]); });            /* da face J até a tangência */
      if (pp.arco && pp.arco.length) {                                                          /* o corpo que afina no arco */
        pp.arco.forEach(function (q) { var fr = pJ.id === pp.arcoDe ? q[0] : 1 - q[0]; ext.push([l1 + la * fr, q[1]]); });
      } else ext.push([l1, rb], [l1 + la, rb]);                                                  /* a curva no raio do corpo */
      ptsM.forEach(function (q) { ext.push([Lc - (zM - sh(q[0])), q[1]]); });                   /* da tangência à face M */
      ext = ext.filter(function (q) { return q[0] >= -1e-6 && q[0] <= Lc + 1e-6; }).sort(function (x, y) { return x[0] - y[0]; });
      var mi = comMiolo(ext, Lc, furo, pJ.luva ? null : bolsaDe(pJ, eixoDn(jus, c)), bolsaDe(pM, eixoDn(mon, c)), lod), loop = mi.loop;
      if (!pJ.luva && mi.aloj[0]) alojs[0] = mi.aloj[0]; if (mi.aloj[1]) alojs[1] = mi.aloj[1];
      segs = segsNoTeto(segs, loop.length + cam.estacoes.length, cotasTubo(c.material, c.dn).de, lod);
      varrer(m, cam, escala(loop), segs, true);
      /* o teto vale para a malha que SAIU (DN 150/200: o arco e as pernas dão mais faixas que a estimativa): refaz com menos lados */
      var tetoC = tetoConexao(cotasTubo(c.material, c.dn).de, true), nTri = m.idx.length / 3;
      if (lod !== "icone" && lod !== "longe" && nTri > tetoC && segs > 16) { segs = Math.max(16, Math.floor(segs * tetoC / nTri / 4) * 4); m = new Malha(); varrer(m, cam, escala(loop), segs, true); }
      marcaInfo = { pts: ptsM, C: add(P, mul(mon.dir, (tl - tl0) * MM)), d: mon.dir, ref: cross(mon.dir, jus.dir) };
      if (pJ.luva && pJ.luvaIni > 0) { luvaDaPerna(pJ, jus.dir, tl - tl0, eixos.indexOf(jus)); portaP(jus, sh(pJ.face), sh(pontaFim(pJ)), sh(pJ.luvaIni), rBoca(pJ)); }
      else portaB(jus, zJ, sh(pJ.conector), { rBoca: rBoca(pJ), alojamento: alojs[0] });
      portaB(mon, zM, sh(pM.conector), { rBoca: rBoca(pM), alojamento: alojs[1] });
    } else if (pp.tipo === "derivacao") {
      /* TAMPA (a boca de inspeção/visita: o conector na face, sem tubo) não precisa de eixo; cada perna com tubo, sim */
      var tampas = pernas.filter(function (x) { return x.tampa; }), comTubo = pernas.filter(function (x) { return !x.tampa; });
      if (eixos.length < Math.max(2, comTubo.length) || (!tampas.length && eixos.length < 3)) return null;
      var par = null, best = 1e9;
      for (var i = 0; i < eixos.length; i++) for (var j = i + 1; j < eixos.length; j++) { var dv = desvio(eixos[i].dir, eixos[j].dir); if (dv < best) { best = dv; par = [i, j]; } }
      var ra = eixos[par[0]], rbE = eixos[par[1]], ramsE = eixos.filter(function (_, k) { return k !== par[0] && k !== par[1]; });
      var jR = jusante([ra, rbE]); if (jR && jR !== ra) { var tmp = ra; ra = rbE; rbE = tmp; }
      var linha = comTubo.filter(function (x) { return comTubo.some(function (y) { return y !== x && dot(x.d, y.d) < -0.99; }); });
      /* CRUZETA (dois pares opostos): a linha é o par da luva (ou o da perna mais longa); o outro par são os ramais */
      if (linha.length > 2) { var l0 = linha.filter(function (x) { return x.luva; })[0] || linha.slice().sort(function (a, b) { return b.face - a.face; })[0]; linha = [l0].concat(linha.filter(function (y) { return y !== l0 && dot(l0.d, y.d) < -0.99; })); }
      var pA = linha.filter(function (x) { return x.luva; })[0] || linha[0], pB = linha.filter(function (x) { return x !== pA; })[0], pRs = comTubo.filter(function (x) { return linha.indexOf(x) < 0; });
      if (!pA || !pB || pRs.length !== ramsE.length) return null;
      /* só a COMBINAÇÃO MEDIDA (linha × ramal da família): o tê/junção 100 × 100 tem outra linha (mais comprida, o ramal
         maior pede mais corpo) — com o ramal de outro DN a peça sai pela construção da ficha/produto (conexaoBruta).
         Com 2 ramais (junção dupla, cruzeta), cada um com a perna medida do mesmo DN e do ângulo mais parecido */
      if (pp.ramalForaDoCatalogo) return null;
      var usadas = [], pares = [];
      for (var iR = 0; iR < ramsE.length; iR++) {
        var eR = ramsE[iR], cE = dot(eR.dir, ra.dir), esc = null, dm = 1e9;
        for (var iq = 0; iq < pRs.length; iq++) { var q0 = pRs[iq]; if (usadas.indexOf(q0) >= 0 || !(q0.ext || []).length || Math.abs((eR.dn || c.dn) - q0.dn) > 0.5) continue; var dd = Math.abs(dot(q0.d, pA.d) - cE); if (dd < dm) { dm = dd; esc = q0; } }
        if (!esc) return derivacaoHibrida(c, eixos, o, pp);   /* sem a combinação medida: as bocas medidas nas faces de antes */
        usadas.push(esc); pares.push([eR, esc]);
      }
      var A = pernaSemLuva(pA), B = pernaPts(pB), zA = A[A.length - 1][0], zB = pB.face, LR = zA + zB;
      var ext2 = [];
      A.slice().reverse().forEach(function (q) { ext2.push([zA - q[0], q[1]]); });
      ext2.push([zA - A[0][0], A[0][1]], [zA + B[0][0], B[0][1]]);
      B.forEach(function (q) { ext2.push([zA + q[0], q[1]]); });
      ext2.sort(function (x, y) { return x[0] - y[0]; });
      var furoL = Math.min(pA.furo || A[0][1] * 0.9, pB.furo || B[0][1] * 0.9), nPt = 0;
      pernas.forEach(function (q) { if (q !== pA && q !== pB) nPt += (q.ext || []).length + 4; });
      segs = segsNoTeto(segs, ext2.length + 2 + nPt, cotasTubo(c.material, c.dn).de, lod);
      var miL = comMiolo(ext2, LR, furoL, pA.luva ? null : bolsaDe(pA, eixoDn(ra, c)), bolsaDe(pB, eixoDn(rbE, c)), lod);
      varrer(m, reta(add(P, mul(ra.dir, zA * MM)), mul(ra.dir, -1)), escala(miL.loop), segs, true);
      /* o RAMAL: de dentro da linha (o corpo cobre) até a face, no perfil medido; antes do 1º ponto, o 1º raio */
      var s0R = Math.max(1, Math.min(A[0][1], B[0][1]) * 0.5);
      pares.forEach(function (pr) {
        var R = pernaPts(pr[1]), extR = [[s0R, R[0][1]], [R[0][0], R[0][1]]].concat(R), furoR = pr[1].furo || R[0][1] * 0.9;
        var miR = comMiolo(extR, pr[1].face, furoR, null, bolsaDe(pr[1], eixoDn(pr[0], c)), lod); pr[2] = miR.aloj[1];
        varrer(m, reta(P, pr[0].dir), escala(miR.loop), segs, true);
        filete(m, P, ra.dir, pr[0].dir, Math.min(A[0][1], B[0][1]), R[0][1], liso(R), liso(A), liso(B), segs);
      });
      /* a TAMPA de inspeção: a direção dela no modelo pelo referencial da peça (linha + ramal, ou o lado pedido) */
      if (tampas.length) {
        var u0 = pA.d, pv0 = pares.length ? pares[0][1].d : tampas[0].d, v0 = nrmz(sub(pv0, mul(u0, dot(pv0, u0)))), w0 = cross(u0, v0);
        var U = ra.dir, Vr = pares.length ? pares[0][0].dir : (o.lado ? pv(o.lado) : perp(U)), V1 = nrmz(sub(Vr, mul(U, dot(Vr, U)))); if (len(V1) < 0.5) V1 = perp(U);
        var W1 = cross(U, V1);
        tampas.forEach(function (t) {
          var dT = nrmz(add(add(mul(U, dot(t.d, u0)), mul(V1, dot(t.d, v0))), mul(W1, dot(t.d, w0)))), Rt = pernaPts(t); if (!Rt.length) return;
          varrer(m, reta(P, dT), escala([[s0R, 0], [s0R, Rt[0][1]]].concat(Rt).concat([[t.face, 0]])), segs, true);
          /* a ABA DE APERTO da tampa rosqueada (a barra em relevo na face, como na peça) — só no Alto e no ícone */
          if (lod === "perto" || lod === "icone") { var rTp = Rt[Rt.length - 1][1], aT = nrmz(perp(dT)); caixaM(m, add(P, mul(dT, (t.face + 2.5) * MM)), [dT, aT, cross(dT, aT)], [2.5 * MM, rTp * 0.62 * MM, Math.max(2.5, rTp * 0.09) * MM]); }
        });
      }
      if (pA.luva && pA.luvaIni > 0) { luvaDaPerna(pA, ra.dir, 0, eixos.indexOf(ra)); portaP(ra, pA.face, pontaFim(pA), pA.luvaIni, rBoca(pA)); }
      else portaB(ra, zA, pA.conector, { rBoca: rBoca(pA), alojamento: miL.aloj[0] });
      portaB(rbE, zB, pB.conector, { rBoca: rBoca(pB), alojamento: miL.aloj[1] });
      pares.forEach(function (pr) { portaB(pr[0], pr[1].face, pr[1].conector, { ramal: true, rBoca: rBoca(pr[1]), alojamento: pr[2] }); });
      marcaInfo = { pts: B, C: P, d: rbE.dir, ref: pares.length ? cross(rbE.dir, pares[0][0].dir) : perp(rbE.dir) };
    } else if (pp.tipo === "reta" && (c.material === "pvc_esgoto" || c.material === "pvc_serie_r") && PERFIS_NOVOS.ligado) {
      /* LUVA de esgoto (simples e de correr) pelo perfil medido: as PORTAS ficam as da construção de antes (as faces a z1
         e z2 do centro, pelas cotas da peça); o perfil vai de uma face à outra */
      if (eixos.length < 2) return null;
      var f1 = eixos[0], f2 = eixos[1], ctL = cotasConexao(c.material, c.tipo === "luva_correr" ? "luva_correr" : "luva", c.dn);
      var pb2L = ctL.pb2 && ctL.pb2 !== ctL.pb ? ctL.pb2 : ctL.pb, zL1 = ctL.L * ctL.pb / (ctL.pb + pb2L), zL2 = ctL.L - zL1;
      var qa = pernas[0], qb = pernas[1] || pernas[0], Pa = pernaPts(qa), Pb = pernaPts(qb), ext4 = [];
      Pa.slice().reverse().forEach(function (q) { ext4.push([qa.face - q[0], q[1]]); });
      Pb.forEach(function (q) { ext4.push([qa.face + q[0], q[1]]); });
      ext4.sort(function (x, y) { return x[0] - y[0]; });
      var Lg = ext4.length ? ext4[ext4.length - 1][0] - ext4[0][0] : 0, s00 = ext4.length ? ext4[0][0] : 0;
      if (!(Lg > 1)) return null;
      var kL = (zL1 + zL2) / Lg;   /* = 1 quando as cotas saíram do mesmo perfil (cotasDoPerfil) */
      ext4 = ext4.map(function (q) { return [(q[0] - s00) * kL, q[1]]; });
      var fuL = Math.min(qa.furo || ext4[0][1] * 0.9, qb.furo || ext4[0][1] * 0.9, cotasTubo(c.material, c.dn).de / 2 + 0.3);
      var F1 = add(P, mul(f1.dir, zL1 * MM));
      marcaInfo = { pts: ext4, C: F1, d: mul(f1.dir, -1), ref: perp(f1.dir) };
      /* a luva simples tem o batente no meio (entre os dois fundos de bolsa); a de correr não tem: o tubo atravessa */
      var bat = zL1 + zL2 - ctL.pb - pb2L, fuM = bat > 0.5 && c.tipo !== "luva_correr" ? Math.min(fuL, (cotasTubo(c.material, c.dn).de / 2) - cotasTubo(c.material, c.dn).e * 0.6) : fuL;
      var rTl = cotasTubo(c.material, c.dn), miU = comMiolo(ext4, zL1 + zL2, PELE ? fuM : fuL, { prof: ctL.pb, rTubo: rTl.de / 2, parede: rTl.e }, { prof: pb2L, rTubo: rTl.de / 2, parede: rTl.e }, lod);
      varrer(m, reta(F1, mul(f1.dir, -1)), escala(miU.loop), segs, true);
      /* o externo da boca (cotas da peça): o maior raio da malha nos 3 mm junto da face 1 */
      var sOd = Math.min(ctL.pb * 0.5, 3) * MM;
      for (var iv = 0; iv < m.pos.length; iv += 3) { var w = sub([m.pos[iv], m.pos[iv + 1], m.pos[iv + 2]], F1), sa = -dot(w, f1.dir); if (sa < -1e-7 || sa > sOd + 1e-7) continue; var rr = len(sub(w, mul(f1.dir, -sa))) / MM; if (2 * rr > odReta) odReta = 2 * rr; }
      if (!f1.passante) portas.push({ trecho: f1.trecho, lado: f1.lado, dir: f1.dir, recuo: Math.max(0, zL1 - ctL.pb) * MM, z: zL1 * MM, pb: ctL.pb * MM, dn: f1.dn, ramal: false, rBoca: ext4[0][1], alojamento: miU.aloj[0] });
      if (!f2.passante) portas.push({ trecho: f2.trecho, lado: f2.lado, dir: f2.dir, recuo: Math.max(0, zL2 - pb2L) * MM, z: zL2 * MM, pb: pb2L * MM, dn: f2.dn, ramal: false, rBoca: ext4[ext4.length - 1][1], alojamento: miU.aloj[1] });
    } else if (pp.tipo === "tampa") {
      /* CAP (06/11/2026): a ponta do tubo fica no CONECTOR da peça (o tubo não muda: nenhuma porta); a peça cobre a ponta */
      if (eixos.length < 1) return null;
      var et = eixos[0], pt = pernas[0], extT = pernaPts(pt); if (extT.length < 2) return null;
      var O = add(P, mul(et.dir, -pt.conector * MM)), s0T = pt.fundo != null ? pt.fundo : extT[0][0], rInT = cotasTubo(c.material, et.dn || c.dn).de / 2 + 0.3;
      var loopT = [[s0T, 0]].concat(extT.filter(function (q) { return q[0] > s0T; })).concat([[pt.face, rInT], [pt.conector, rInT], [pt.conector, 0]]);
      /* com o acabamento ligado, a boca do cap é a bolsa de sempre por dentro (rebaixo do anel, batente e fundo): o cilindro liso deixava a peça parecendo um copo. O loop fecha no eixo, no fundo */
      if (PELE) loopT = comMiolo([[s0T, 0]].concat(extT.filter(function (q) { return q[0] > s0T; })), pt.face, 0, null, bolsaDe(pt, et.dn || c.dn), lod).loop;
      varrer(m, reta(O, et.dir), escala(loopT), segs, true);
      marcaInfo = { pts: extT, C: O, d: et.dir, ref: perp(et.dir) };
    } else if (pp.tipo === "reta" && c.material !== "pvc_esgoto") {
      /* LUVA (soldável): as duas pernas medidas, de face a face pelo centro */
      if (eixos.length < 2) return null;
      var e1 = jusante(eixos) || eixos[0], e2 = e1 === eixos[0] ? eixos[1] : eixos[0];
      var q1 = pernas[0], q2 = pernas[1] || pernas[0], P1 = pernaPts(q1), P2 = pernaPts(q2), z1 = q1.face, z2 = q2.face, ext3 = [];
      P1.slice().reverse().forEach(function (q) { ext3.push([z1 - q[0], q[1]]); });
      P2.forEach(function (q) { ext3.push([z1 + q[0], q[1]]); });
      ext3.sort(function (x, y) { return x[0] - y[0]; });
      var fu = Math.min(q1.furo || P1[0][1] * 0.9, q2.furo || P2[0][1] * 0.9);
      varrer(m, reta(add(P, mul(e1.dir, z1 * MM)), mul(e1.dir, -1)), escala([[0, fu]].concat(ext3).concat([[z1 + z2, fu]])), segs, true);
      portaB(e1, z1, q1.conector, { rBoca: rBoca(q1) }); portaB(e2, z2, q2.conector, { rBoca: rBoca(q2) });
    } else return null;
    /* as cotas da peça: as do perfil medido (cotasDoPerfil), com a ficha no que não foi medido */
    /* o ANEL DE BORRACHA da junta elástica em cada boca (o mesmo de sempre: recuado 2,5 mm, com folga do tubo e da parede);
       na boca da luva da família ele vai junto com a luva (luvaEixo) */
    var partesAnel = [], tbA = cotasTubo(c.material, c.dn);
    if (tbA.junta === "anel") portas.forEach(function (q) {
      var e = eixos.filter(function (x) { return x.trecho === q.trecho && x.lado === q.lado; })[0]; if (!e) return;
      /* o anel fica DENTRO da bolsa medida (a do produto é mais fina que a da ficha): no máximo a 1 mm da face externa */
      var ca = { de: cotasTubo(c.material, e.dn || c.dn).de, junta: "anel", rMaxAnel: q.rBoca ? q.rBoca - 1.0 : null, aloj: q.alojamento || null }, mA = new Malha();
      anelBorracha(mA, reta(add(P, mul(q.dir, q.z)), mul(q.dir, -1)), 0, +1, ca, segs);
      if (!mA.idx.length) return;
      var pa = cascaSaida(mA, "anel"); if (q.produto && partesLuva.some(function (pl) { return pl.luvaEixo === eixos.indexOf(e); })) pa.luvaEixo = eixos.indexOf(e);
      partesAnel.push(pa);
    });
    /* MARCAÇÃO DO FABRICANTE (06/11/2026, liberada pelo Rogério): a gravação da peça (fabricante · DN · norma) numa faixa fina
       sobre o trecho LISO mais longo da perna escolhida — só no Alto (perto) e no ícone; a peça medida é a da família do
       fabricante (Tigre), então a marca é a dele. 12 triângulos; a textura sai do js/biminstgeoreal.js */
    var partesMarca = [], RL = real();
    if (RL && marcaInfo && (lod === "perto" || lod === "icone") && (c.material === "pvc_esgoto" || c.material === "pvc_serie_r")) {
      var mp = marcaInfo.pts || [], melhor = null;
      for (var im = 0; im + 1 < mp.length; im++) { var la = mp[im + 1][0] - mp[im][0]; if (la > 0 && Math.abs(mp[im + 1][1] - mp[im][1]) <= 0.12 && (!melhor || la > melhor.L)) melhor = { a: mp[im][0], b: mp[im + 1][0], r: Math.max(mp[im][1], mp[im + 1][1]), L: la }; }
      var deM = cotasTubo(c.material, c.dn).de;
      if (melhor && melhor.L >= Math.max(8, 0.18 * deM)) {
        var mg = Math.max(1, 0.08 * melhor.L), hB = Math.min(14, Math.max(3, 0.12 * deM)), rr0 = (melhor.r + Math.max(0.3, 0.004 * melhor.r)) * MM, txM = RL.textoMarca(marcaFicha("conexao", c.material, c.tipo, c.dn), c.material, c.dn, true);
        /* o meio da faixa voltado para a vista isométrica de catálogo (1; 0,72; 1,18) — o lado que aparece no ícone e na vista 3D inicial */
        var PREF = nrmz([1, 0.72, 1.18]), refM = sub(PREF, mul(marcaInfo.d, dot(PREF, marcaInfo.d)));
        refM = len(refM) > 0.2 ? nrmz(refM) : (len(marcaInfo.ref) > 1e-6 ? nrmz(marcaInfo.ref) : perp(marcaInfo.d));
        /* o texto ao longo do eixo ou EM VOLTA da peça: o que der a letra maior (largura do texto ≈ 0,37 × altura da faixa × nº de letras) */
        var Lb = melhor.L - 2 * mg, kT = 0.37 * txM.length, fAx = Math.min(1, Lb * 0.94 / (kT * hB)) * hB, hA = Math.min(Lb, hB * 1.3), arc = melhor.r * 2.2, fAr = Math.min(1, arc * 0.94 / (kT * hA)) * hA;
        var girar = fAr > fAx * 1.1, angB = girar ? Math.min(2.2, kT * hA / 0.94 / melhor.r) : hB / melhor.r;
        var fx = RL.faixa(marcaInfo.C, marcaInfo.d, refM, rr0, (melhor.a + mg + (girar ? (Lb - hA) / 2 : 0)) * MM, (melhor.b - mg - (girar ? (Lb - hA) / 2 : 0)) * MM, angB, girar ? 28 : 8, 1, null, girar), mM = new Malha();
        mM.pos = fx.pos; mM.nrm = fx.nrm; mM.idx = fx.idx; mM.uv = fx.uv; mM.cascas = [];
        partesMarca.push({ papel: "marca", malha: mM, texto: txM, aspecto: girar ? angB * melhor.r / hA : Lb / hB, cor: (APAR[c.material] || {}).cor });
      }
    }
    var ramD = 0; if (pp.tipo === "derivacao") eixos.forEach(function (e) { if (portas.some(function (q) { return q.ramal && q.trecho === e.trecho && q.lado === e.lado; })) ramD = e.dn; });
    var ct = cotasConexao(c.material, c.tipo, c.dn, c.dn2 || 0, ramD || undefined); ct.chave = pp.familia; ct.aConferir = false;
    /* a luva de esgoto do perfil medido: o externo da boca é o da peça desenhada (a ficha segue nas cotas da luva para o resto) */
    if (pp.tipo === "reta" && odReta > 0) { if (ct.od != null && Math.abs(ct.od - odReta) >= 0.5) ct.divergencia = (ct.divergencia ? ct.divergencia + "; " : "") + "externo da boca " + Math.round(odReta * 100) / 100 + " mm (peça medida) × " + ct.od + " mm (ficha)"; ct.od = Math.round(odReta * 100) / 100; ct.origem.od = "produto (perfil medido)"; }
    return { partes: [cascaSaida(m)].concat(partesLuva).concat(partesAnel).concat(partesMarca), portas: portas, cotas: ct, aConferir: false };
  }
  /* a LUVA SIMPLES do produto na ponta: o conector dela (no meio do comprimento) coincide com a face da ponta; o tubo
     começa ali (dentro da luva). Devolve null sem o perfil — fica a luva de antes. */
  function luvaProduto(material, dn, P, dir, zFace, lod) {
    var pl = perfilProduto(material, "luva", dn); if (!pl) return null;
    var pe = pl.pernas.filter(function (x) { return x.face > 1; })[0]; if (!pe) return null;
    var L = pe.face, cn = Math.abs(pe.conector), s0 = zFace - cn, m = new Malha(), segs = segsProduto(lod, dn);
    var ext = pernaPts(pe); if (ext[0][0] > 0) ext.unshift([0, ext[0][1]]);
    varrer(m, reta(add(pv(P), mul(dir, s0 * MM)), dir), escala([[0, pe.furo || ext[0][1] * 0.9]].concat(ext).concat([[L, pe.furo || ext[0][1] * 0.9]])), segs, true);
    return { partes: [cascaSaida(m)], recuo: zFace * MM, cotas: { produto: true, chave: pl.familia }, aConferir: false };
  }
  /* ⚠ TIPOS NOVOS DA FRENTE 1b (27/10/2026): onde a geometria não tem perfil nem cota próprios, a peça cai no desenho do tipo-base
     (a junção de redução é a junção com o ramal de DN menor — o ramal já sai com o DN do trecho; a curva curta/de pé de coluna, o
     joelho/curva do mesmo ângulo; a união mista/flangeada, a união; o plug, o cap; a luva de correr, a luva). Nada de peça sumida
     nem de NaN: o que não tem base cai na conexão simbólica do nó, como antes. js/biminstportas.js tem as portas de cada um. */
  var BASE_GEO = { juncao_reducao: "juncao", juncao_dupla: "juncao", juncao_invertida: "juncao", curva90_curta: "joelho90", curva45_curta: "joelho45", curva_pe_coluna: "curva90",
                   joelho90_reducao: "joelho90", joelho90_bolsa_curta: "joelho90", joelho90_anel_labial: "joelho90", joelho90_az_anel: "joelho90", joelho90_visita: "joelho90",
                   joelho45_misto: "joelho45", te_bucha: "te_reducao", te_rosca: "te_reducao", te_transicao: "te_reducao", uniao_mista: "uniao", uniao_flangeada: "uniao",
                   plug: "cap", luva_correr: "luva", luva_reducao: "reducao", bucha_longa: "bucha" };
  function tipoBaseGeo(tipo) { return BASE_GEO[tipo] || tipo; }
  /* ⚠ PÉ DE COLUNA SÉRIE R (26/12/2026): a peça que a lista de material nomeia (Amanco 18309/11981/14873, FT Esgoto SR p.10/11) tem BOLSA NAS DUAS PONTAS.
     Pelo tipo-base ela caia no perfil medido da CURVA (ponta × bolsa, da peça Tigre) no DN 100: o desenho tinha ponta e o quantitativo somava uma
     LUVA que na obra não existe. Ela não herda o perfil nem a ponta da curva; a decisão de 07/11 (ponta × bolsa com luva) segue nas OUTRAS peças série R.
     A escolha de fabricante por conexão ainda não existe (anotado em docs/hidro/FALTA-CATALOGO.md). */
  function peDeColunaBB(material, tipo) { return material === "pvc_serie_r" && tipo === "curva_pe_coluna"; }
  /* qual leitura vale para a derivação: pelo DN da linha e o do ramal (a invertida e a dupla têm desenho próprio: ficam como estão) */
  function desenhoDerivacao(cot, c, dnRamal) {
    var t = c.tipoOrig || c.tipo, dnL = num(c.dn, 0), dnR = c.tipo === "te_reducao" ? num(c.dn2 || dnRamal, 0) : num(dnRamal, 0);
    if (t === "juncao_dupla" || t === "juncao_invertida") return cot;
    if (c.tipo === "juncao") return comDesenho(cot, c.material, dnR < dnL ? "juncao_reducao" : "juncao", dnR < dnL ? dnL + "x" + dnR : String(dnL));
    if (c.tipo === "te_reducao") return comDesenho(cot, c.material, "te_reducao", dnL + "x" + dnR);
    if (c.tipo === "te" && dnR === dnL) return comDesenho(cot, c.material, "te", String(dnL));
    return cot;
  }
  /* MEDIDAS DO DESENHO COTADO (26/12/2026, lote 2 do catálogo; HidGeoDados.desenho, gerado por tools/gerar-hidgeo-dados.js): só
     valem na construção genérica (a peça com perfil medido do produto já saiu antes). Sem leitura da bitola, a cota fica como estava. */
  function comDesenho(cot, material, tipo, chave) {
    var d = ((((dados().desenho || {})[material] || {})[tipo]) || {})[chave];
    if (!cot || !d || cot.produto) return cot;   /* a cota do produto medido manda */
    Object.keys(d).forEach(function (c) { if (["f", "pag", "interpretacao", "codigo"].indexOf(c) < 0) { cot[c] = d[c]; cot.origem[c] = "catalogo"; } });
    cot.desenho = d.codigo; cot.fontes = (cot.fontes || []).concat([fonte(d.f, d.pag)]);
    delete cot.origem.divisao; delete cot.odb; delete cot.origem.odb;   /* o ramal usa a bolsa da luva do DN dele */
    cot.interpretacao = !!d.interpretacao;
    cot.aConferir = cot.interpretacao || Object.keys(cot.origem).some(function (c) { return cot.origem[c] === "proporcao" && c !== "odb"; });
    return cot;
  }
  /* BUCHA DE REDUÇÃO SOLDÁVEL: no catálogo Tigre (RA Brain/Pesquisas/Tigre BIM, "Catálogo de famílias") a bitola 32 × 20 só existe LONGA (cód. 22076752, 44 mm no .rfa) — não há a curta, que começa em 25 × 20, 32 × 25, 40 × 32… (29/11/2026, frente F8). Onde o fabricante só vende a longa, a peça desenhada é a longa (o tipo da conexão e o preço seguem como estavam; só a forma). Mesmas bitolas sem curta no catálogo: 40 × 25, 50 × 32, 50 × 25, 60 × 25, 60 × 32, 75 × 50, 85 × 60. */
  var BUCHA_SO_LONGA = { "32x20": 1, "40x25": 1, "50x32": 1, "50x25": 1, "60x25": 1, "60x32": 1, "75x50": 1, "85x60": 1 };
  function conexaoBruta(c, eixos, o) {
    o = o || {};
    var tipoOrig = c && c.tipo;
    /* ESGOTO E ÁGUA FRIA PELA FICHA (26/12/2026, js/biminstgeoreal-linhas.js): curva curta, plug, visita, junção invertida… com a forma própria */
    var RLn = c && (c.material === "pvc_soldavel" || (PERFIS_NOVOS.ligado && (c.material === "pvc_esgoto" || c.material === "pvc_serie_r"))) && !o.semReal ? dep("HidGeoRealLinhas", "./biminstgeoreal-linhas.js") : null;
    if (RLn && RLn.conexao) { var rLn = RLn.conexao(HidGeo, c, eixos, o); if (rLn) return rLn; }
    /* ÁGUA FRIA REAL (06/11/2026): a peça de PVC soldável com a volumetria do produto (js/biminstgeoreal-agua.js) — as portas são as desta construção */
    if (c && c.material === "pvc_soldavel" && c.tipo === "bucha" && eixos && eixos.length === 2) {
      var dgB = Math.max(num(eixos[0].dn, 0), num(eixos[1].dn, 0)), dpB = Math.min(num(eixos[0].dn, 0), num(eixos[1].dn, 0));
      if (BUCHA_SO_LONGA[dgB + "x" + dpB]) { var cbL = {}; Object.keys(c).forEach(function (k) { cbL[k] = c[k]; }); cbL.tipo = "bucha_longa"; c = cbL; }
    }
    var RAg = c && c.material === "pvc_soldavel" && !o.semReal ? dep("HidGeoRealAgua", "./biminstgeoreal-agua.js") : null;
    if (RAg && RAg.conexao) { var rAg = RAg.conexao(HidGeo, c, eixos, o); if (rAg) return rAg; }
    /* ÁGUA QUENTE (26/12/2026): bucha, transição rosca fêmea e luva de correr com a forma da ficha (js/biminstgeoreal-quente.js) */
    var RQg = c && (c.material === "cpvc" || c.material === "ppr") && !o.semReal ? dep("HidGeoRealQuente", "./biminstgeoreal-quente.js") : null;
    if (RQg && RQg.conexao) { var rQg = RQg.conexao(HidGeo, c, eixos, o); if (rQg) return rQg; }
    if (c && BASE_GEO[c.tipo]) { var cb = {}; Object.keys(c).forEach(function (k) { cb[k] = c[k]; }); cb.tipo = BASE_GEO[c.tipo]; cb.tipoOrig = c.tipo; c = cb; }
    /* ⚠ JOELHO/CURVA ENTRE DOIS TUBOS QUE SAEM DO NÓ PARA O MESMO LADO (24/10/2026, obra 176 teste): os drenos de dois
       ar-condicionados desciam pela MESMA prumada e terminavam no mesmo ponto — o "joelho" entre eles dobraria 180°. A
       tangente da curva é R·tan(180°/2) = R·1,6·10¹⁶: a peça saiu com 15 trilhões de metros e y = 1,85·10¹⁴ m, e foi ela
       que pôs a origem da agregação no espaço e apagou as faces do modelo inteiro. Não existe peça física para isso
       (são tubos sobrepostos): sem geometria — o nó fica com o símbolo, como qualquer conexão que não se desenha. */
    if (c && /^(joelho|curva)/.test(c.tipo) && eixos && eixos.length >= 2 && desvio(eixos[0].dir, eixos[1].dir) > 179) return null;
    /* a peça medida do produto, quando há o perfil (esgoto série normal e soldável); senão, a construção de antes */
    /* o tipo PRÓPRIO tem perfil medido (curva curta, junção dupla, luva de correr…)? senão o do tipo-base — menos o plug, que não é o cap */
    var ppP = null, cP = c;
    if (c && tipoOrig !== c.tipo && perfilProduto(c.material, tipoOrig, c.dn)) { cP = {}; Object.keys(c).forEach(function (k) { cP[k] = c[k]; }); cP.tipo = tipoOrig; }
    /* LUVA DN 40 DO ESGOTO SN (15/11/2026): a ficha (Tigre FT Esgoto Série Normal, p.7) dá a junta do DN 40 SOLDÁVEL — sem anel de borracha, sem canaleta —; o perfil
       medido tinha frisos de anel. Fica a construção genérica da luva com as cotas da ficha (A 39 · B 18), boca soldável */
    var luva40SN = !!(c && c.material === "pvc_esgoto" && c.tipo === "luva" && tipoOrig !== "luva_correr" && num(c.dn, 0) === 40);   /* a LUVA DE CORRER 40 não é a luva soldável: tem o perfil medido (45 × Ø50,2, Tigre cód. 27580459) */
    var peBB = !!(c && peDeColunaBB(c.material, tipoOrig));
    if (c && tipoOrig !== "plug" && !luva40SN && !peBB) ppP = perfilProduto(cP.material, cP.tipo, cP.dn);
    /* JUNÇÃO SIMPLES SN NA TABELA TIGRE (17/11/2026, decisão: vale a tabela do catálogo, não o perfil medido): 100 x 50 sai pela construção paramétrica com A/B/C/G */
    if (ppP && c && c.material === "pvc_esgoto" && c.tipo === "juncao" && eixos && eixos.length === 3 && TIGRE_JUNCAO[String(num(c.dn, 0)) + "x" + Math.min.apply(null, eixos.map(function (x) { return x.dn; }))]) ppP = null;
    if (ppP && c && c.tipo === "te" && eixos && eixos.length === 3 && teSN(c.material, "te", num(c.dn, 0), 0, Math.min.apply(null, eixos.map(function (x) { return x.dn; })))) ppP = null;   /* tê SN 50: bolsa × bolsa da tabela Tigre, não o perfil medido (ponta × bolsa) */
    if (ppP && eixos && eixos.length) { var rP = conexaoProduto(cP, eixos, o, ppP); if (rP) return rP; }
    var P = pv(c), tipo = c.tipo, mat = c.material, J = JUNTA[mat];
    if (!J || !eixos || !eixos.length) return null;
    var lod = o.lod, m = new Malha(), mA = new Malha(), portas = [], cot;
    /* a ponta: o tubo de jusante começa no fim dela e ganha a BOLSA PRÓPRIA cobrindo-a (boca a 1 mm da raiz) */
    function portaPonta(e, z, Lp) { if (!e.passante) portas.push({ trecho: e.trecho, lado: e.lado, dir: e.dir, recuo: z * MM, z: z * MM, pb: 0, dn: e.dn, ponta: Lp * MM, bolsaAtras: Math.max(0, Lp - 1) * MM }); }
    function porta(e, z, pb, ramal) { if (!e.passante) portas.push({ trecho: e.trecho, lado: e.lado, dir: e.dir, recuo: Math.max(0, (z - pb)) * MM, z: z * MM, pb: pb * MM, dn: e.dn, ramal: !!ramal }); }
    if (tipo === "joelho90" || tipo === "joelho45" || tipo === "curva90" || tipo === "curva45") {
      if (eixos.length < 2) return null;
      var a = eixos[0], b = eixos[1];
      cot = comDesenho(cotasConexao(mat, peBB ? tipoOrig : tipo, c.dn), mat, tipoOrig, String(num(c.dn, 0)));
      var de = cot.de, z, Rb;
      if (cot.R != null && !cot.produto) { var del = desvio(a.dir, b.dir) * Math.PI / 180; Rb = cot.R; z = Rb * Math.tan(del / 2) + cot.pb + 2; }
      else if (cot.R != null) { z = cot.z; Rb = cot.R; }
      else { z = cot.z; Rb = Math.max(cot.od / 2 * 1.05, (z - cot.pb) * 0.9); }
      var jus = cot.ponta ? jusante([a, b]) : null;
      if (jus) {   /* esgoto: a perna de JUSANTE é ponta (desenho cotado da ficha) — o caminho começa nela */
        var mon = jus === a ? b : a, zp = cot.zp || z, zq = cot.z || z;
        /* RODADA 3 da bancada (18/10/2026): o joelho moldado tem a curva CURTA (raio ~ o do corpo) e a PONTA sai RETA da
           curva, no diâmetro do tubo; com o raio grande de antes a ponta sumia dentro da curva e as duas bocas liam
           iguais e largas (o 45 parecia um 90). Sem a cota da perna na ficha (joelho 45), a perna da ponta é a ponta + a
           tangente da curva (proporção, aConferir). */
        var delJ = desvio(jus.dir, mon.dir) * Math.PI / 180, rcJ = cot.deCorpo ? cot.deCorpo / 2 : raioCorpo(cot);
        Rb = cot.rCentral || raioCorpo(cot) * 0.8;
        var tlJ = Rb * Math.tan(delJ / 2);
        if (zp < cot.ponta + tlJ + 1) { zp = cot.ponta + tlJ + 1; cot.aConferir = true; cot.origem.zp = "proporcao"; }
        if (zq < cot.pb + tlJ + 1) { zq = cot.pb + tlJ + 1; cot.aConferir = true; }
        /* a CURVA LONGA no Alto/ícone: o arco em passos de 3,75° (24 no de 90°) — com 8 a curvatura saía em gomos (18/10/2026) */
        var passoC = lod === "longe" ? Math.PI / 4 : (/^curva/.test(tipo) ? Math.PI / 48 : Math.PI / 8);
        var camP = cotovelo(P, jus.dir, mon.dir, zp * MM, zq * MM, Rb * MM, passoC), LP = camP.L / MM, pfP = [], qP = [];
        /* o colar só no trecho reto da perna (no joelho curto a ponta chega à curva: lá fica a transição de sempre) */
        pontaPerfil(pfP, cot.ponta, cot);
        if (camP.estacoes.length && cot.ponta + 5 < camP.estacoes[0] / MM) pontaColar(pfP, cot, true, rcJ); else pfP.push([cot.ponta + transicao(cot), rcJ]);
        pfP.push([LP - cot.pb - transicao(cot), rcJ]);
        boca(qP, LP, -1, cot); qP.reverse();
        varrer(m, camP, escala(pfP.concat(qP)), segsDe(lod, de), false);
        anelBorracha(mA, camP, LP, -1, cot, segsDe(lod, de));
        portaPonta(jus, zp, cot.ponta); porta(mon, zq, cot.pb);
      } else {
        var cam = cotovelo(P, a.dir, b.dir, z * MM, z * MM, Rb * MM, lod === "longe" ? Math.PI / 4 : (/^curva/.test(tipo) ? Math.PI / 48 : Math.PI / 8));
        var Lmm = cam.L / MM;
        varrer(m, cam, escala(perfilDuasBocas(Lmm, cot, cot, raioCorpo(cot))), segsDe(lod, de), false);
        anelBorracha(mA, cam, 0, +1, cot, segsDe(lod, de)); anelBorracha(mA, cam, Lmm, -1, cot, segsDe(lod, de));
        porta(a, z, cot.pb); porta(b, z, cot.pb);
      }
    } else if (tipo === "te" || tipo === "te_reducao" || tipo === "juncao" || tipo === "cruzeta") {
      if (eixos.length < 3) return null;
      /* o par MAIS alinhado é a linha (a mesma regra do biminst.decidir) */
      var par = null, best = 1e9, i, j;
      for (i = 0; i < eixos.length; i++) for (j = i + 1; j < eixos.length; j++) { var dv = desvio(eixos[i].dir, eixos[j].dir); if (dv < best) { best = dv; par = [i, j]; } }
      var ra = eixos[par[0]], rb = eixos[par[1]], ramais = eixos.filter(function (_, k) { return k !== par[0] && k !== par[1]; });
      var dnRamal = Math.min.apply(null, ramais.map(function (x) { return x.dn; }));
      cot = cotasConexao(mat, tipo === "cruzeta" ? "te" : tipo, c.dn, tipo === "te_reducao" ? (c.dn2 || dnRamal) : 0, dnRamal, tipo === "cruzeta");
      if (ramais.length === 1) cot = desenhoDerivacao(cot, c, dnRamal);
      cot = cotaDaBoca(cot);
      var jusR = cot.ponta && cot.zp ? jusante([ra, rb]) : null;
      if (jusR && jusR !== ra) { var tmp = ra; ra = rb; rb = tmp; }   /* ra = a de jusante (a ponta) */
      var ax = nrmz(sub(rb.dir, ra.dir)), za, zb, zc;
      if (jusR) { za = cot.zp; zb = cot.zr; zc = cot.zb; }
      else if (tipo === "juncao") {
        /* ⚠ proporção declarada (a ficha dá só o comprimento da linha): 60 % do lado para onde o ramal aponta (montante),
           40 % do outro; a face do ramal à mesma distância do lado longo */
        var rm = ramais[0], ladoA = dot(rm.dir, ra.dir) > dot(rm.dir, rb.dir);
        za = cot.L * (ladoA ? 0.6 : 0.4); zb = cot.L - za; zc = cot.L * 0.6; cot.aConferir = true; cot.origem.divisao = "proporcao";
      } else { za = zb = cot.zr; zc = cot.zb; }
      if (!jusR && cot.duasBolsas) { var lA = dot(ramais[0].dir, ra.dir) > dot(ramais[0].dir, rb.dir); za = lA ? cot.zr : cot.zp; zb = lA ? cot.zp : cot.zr; zc = cot.zb; cot.aConferir = false; delete cot.origem.divisao; }   /* junção 40: a boca de cima (montante, para onde o ramal aponta) mais longe do eixo que a de baixo */
      var Fa = add(P, mul(ax, -za * MM));
      var cr = cot, segs = bocaDaLuva(cot) && lod !== "longe" ? segsNoTeto(Math.max(32, segsProduto(lod, c.dn)), 34, cot.de, lod) : segsDe(lod, cot.de, eixos.length);   /* a bolsa medida pede os lados da peça medida: com os 16 do genérico o tê de 40 saía facetado */
      var camR = reta(Fa, ax);
      if (jusR) {
        var pfR = [], qR = [], LR = za + zb;
        pontaPerfil(pfR, cot.ponta, cr); pontaColar(pfR, cr); pfR.push([LR - cr.pb - transicao(cr), raioCorpo(cr)]);
        boca(qR, LR, -1, cr); qR.reverse();
        varrer(m, camR, escala(pfR.concat(qR)), segs, false);
        anelBorracha(mA, camR, LR, -1, cr, segs);
        portaPonta(ra, za, cot.ponta); porta(rb, zb, cr.pb);
      } else {
        varrer(m, camR, escala(perfilDuasBocas(za + zb, cr, cr, raioCorpo(cr))), segs, false);
        anelBorracha(mA, camR, 0, +1, cr, segs); anelBorracha(mA, camR, za + zb, -1, cr, segs);
        porta(ra, za, cr.pb); porta(rb, zb, cr.pb);
      }
      ramais.forEach(function (rm2) {
        var cbx = { material: mat, dn: c.dn, de: cot.de, od: cot.od, pb: cot.pb, e: cot.e, junta: cot.junta || J };   /* a junta é a da COTA: o esgoto DN 40 é soldável, não de anel */
        if (rm2.dn < c.dn - 0.5) { var cbt = cotasConexao(mat, "luva", rm2.dn); cbx = { material: mat, dn: rm2.dn, de: cbt.de, od: tipo === "te_reducao" && cot.odb ? cot.odb : cbt.od, pb: cbt.pb, e: cbt.e, junta: cbt.junta || J }; }
        /* O CORPO DO RAMAL NASCE DO CORPO DA LINHA EM CONCORDÂNCIA (PARIDADE VISUAL, 18/10/2026): na peça de verdade a
           junção é um "Y" moldado — o ramal sai largo da linha e afina até a bolsa (no tê, um colarinho curto); dois
           cilindros que só se cruzam liam como peça montada. Do eixo da linha até onde o ramal deixa a superfície dela
           (rLinha / sen θ), o raio sai alargado e afina em curva de cosseno até o do corpo. Proporção declarada. */
        var rcB = raioCorpo(cbx), q = []; boca(q, zc, -1, cbx); q.reverse();
        var pfr = perfilRamal(tipo, cbx, raioCorpo(cr), len(cross(rm2.dir, ax)), zc);
        var camb = reta(P, rm2.dir);
        varrer(m, camb, escala(pfr.concat(q)), segs, false); anelBorracha(mA, camb, zc, -1, cbx, segs);
        porta(rm2, zc, cbx.pb, true);
      });
    } else if (tipo === "reducao" && eixos.length === 1) {
      /* aparelho com DN diferente do tubo: a redução sai do PONTO do aparelho no eixo do tubo */
      var et = eixos[0], dnA = Math.abs(et.dn - c.dn) < 0.5 ? c.dn2 : c.dn;
      var ct = cotasConexao(mat, "luva", et.dn), ca = cotasConexao(mat, "luva", dnA);
      cot = cotasConexao(mat, J === "anel" ? "reducao" : "luva_reducao", c.dn, c.dn2);
      var L1 = Math.max(cot.L, ct.pb + ca.pb + 6), p1 = [], q1 = [];
      boca(p1, 0, +1, ca); p1.push([ca.pb + transicao(ca), raioCorpo(ca)], [L1 - ct.pb - transicao(ct), raioCorpo(ct)]);
      boca(q1, L1, -1, ct); q1.reverse();
      var cam1 = reta(P, et.dir);
      varrer(m, cam1, escala(p1.concat(q1)), segsDe(lod, Math.max(ct.de, ca.de)), false); anelBorracha(mA, cam1, L1, -1, ct, 12);
      porta(et, L1, ct.pb);
    } else if (tipo === "uniao") {
      /* UNIÃO soldável (PENDÊNCIAS FINAIS, 18/10/2026): as duas bolsas soldáveis nas pontas (as da norma) e a PORCA no meio, com
         o Ø B da ficha; face a face = A da ficha (os tubos param no fundo das bolsas). Os frisos da porca: forma de desenho. */
      if (eixos.length < 2) return null;
      var u1 = eixos[0], u2 = eixos[1];
      cot = cotasConexao(mat, "uniao", c.dn);
      var Lu = Math.max(cot.L, 2 * cot.pb + 4), hu = Lu / 2, rPo = Math.max(cot.odPorca / 2, cot.od / 2 + 1), segU = segsDe(lod, cot.de);
      var camU = reta(add(P, mul(u1.dir, hu * MM)), u2.dir);
      varrer(m, camU, escala(perfilDuasBocas(Lu, cot, cot, raioCorpo(cot))), segU, false);
      /* a porca: do fim da bolsa de um lado ao fim da do outro (o miolo da peça), com os chanfros e as nervuras de aperto */
      var p0 = Math.min(cot.pb * 0.75, hu * 0.8), p1u = Lu - p0, ch = Math.min(2.5, (p1u - p0) * 0.1);
      varrer(m, reta(add(P, mul(u1.dir, (hu - p0) * MM)), u2.dir), escala([[0, 0], [0, rPo - ch], [ch, rPo], [p1u - p0 - ch, rPo], [p1u - p0, rPo - ch], [p1u - p0, 0]]), segU, false);
      if (lod !== "longe") [0.32, 0.68].forEach(function (fr) {   /* nervuras (forma de desenho) */
        varrer(m, reta(add(P, mul(u1.dir, (hu - p0 - fr * (p1u - p0) + 1.2) * MM)), u2.dir), escala([[0, 0], [0, rPo + 1.2], [2.4, rPo + 1.2], [2.4, 0]]), segU, false);
      });
      porta(u1, hu, cot.pb); porta(u2, hu, cot.pb);
    } else if (tipo === "curva_transposicao") {
      /* CURVA DE TRANSPOSIÇÃO soldável (06/11/2026; FT Amanco FTC000001 pág. 17): as duas bolsas nas pontas, em linha, e um ARCO no meio que
         passa por cima do tubo cruzado. Comprimento total L = 2·A, bolsas as da norma (tubo), Ø externo da bolsa = B (od). O desenho marca a
         altura C do arco mas a tabela não a traz: a CRISTA fica a R + D/2 do eixo (R = raio do arco central lido; forma de desenho, a conferir
         com a peça — cot.interpretacao deixa o aConferir ligado). O arco é para CIMA (+y) quando a peça é horizontal. */
      if (eixos.length < 2) return null;
      var tr1 = eixos[0], tr2 = eixos[1];
      cot = cotasConexao(mat, "curva_transposicao", c.dn);
      var Lt = Math.max(cot.L || 2 * cot.A || 0, 2 * cot.pb + 8), Ht = (cot.R != null ? cot.R : cot.de) + cot.de / 2, pbT = cot.pb, segT = segsDe(lod, cot.de);
      var axT = nrmz(sub(tr2.dir, tr1.dir)), upT = Math.abs(axT[1]) < 0.9 ? [0, 1, 0] : perp(axT), sideT;
      if (c.cima) { var cuT = c.cima, cqT = sub(cuT, mul(axT, dot(cuT, axT))); if (Math.sqrt(dot(cqT, cqT)) > 0.5) upT = nrmz(cqT); }   /* o arco passa ATRÁS de uma subida: o lado vem do traçado (transpLado) */
      sideT = nrmz(cross(axT, upT));
      var Fa0 = add(P, mul(tr1.dir, (Lt / 2) * MM)), s0T = pbT * MM, s1T = (Lt - pbT) * MM, estT = [], nT = lod === "longe" ? 4 : 16;
      for (var iT = 0; iT <= nT; iT++) estT.push(s0T + (s1T - s0T) * iT / nT);
      var camT = { estacoes: estT, em: function (s) {
        var uu = s <= s0T ? 0 : (s >= s1T ? 1 : (s - s0T) / (s1T - s0T)), h = Ht * MM * (1 - Math.cos(2 * Math.PI * uu)) / 2, dh = uu <= 0 || uu >= 1 ? 0 : Ht * MM * Math.PI * Math.sin(2 * Math.PI * uu) / (s1T - s0T);
        var tt = nrmz(add(axT, mul(upT, dh)));
        return { p: add(add(Fa0, mul(axT, s)), mul(upT, h)), t: tt, u: sideT, v: cross(tt, sideT) };
      } };
      varrer(m, camT, escala(perfilDuasBocas(Lt, cot, cot, raioCorpo(cot))), segT, false);
      porta(tr1, Lt / 2, cot.pb); porta(tr2, Lt / 2, cot.pb);
    } else if (tipo === "te_inspecao") {
      /* TÊ DE INSPEÇÃO de esgoto (PENDÊNCIAS FINAIS, 18/10/2026): ponta a jusante (dem C), bolsa a montante (E), comprimento
         E + F e a TAMPA de inspeção de lado (Ø A, face a B − C/2 do eixo), como o produto da ficha (pág. 24). A tampa sai no
         meio do corpo (a altura dela não é cotada: forma de desenho, a conferir). Sem nó ponta-bolsa: duas bolsas. */
      if (eixos.length < 2) return null;
      cot = comDesenho(cotasConexao(mat, "te_inspecao", c.dn), mat, "te_inspecao", String(num(c.dn, 0)));
      var jI = cot.ponta != null ? jusante(eixos.slice(0, 2)) : null, ia = jI || eixos[0], ib = ia === eixos[0] ? eixos[1] : eixos[0];
      var LI = Math.max(cot.L, cot.pb + (cot.ponta || cot.pb) + 10), hI = LI / 2, axI = nrmz(sub(ib.dir, ia.dir)), segI = segsDe(lod, cot.de, 3);
      var camI = reta(add(P, mul(ia.dir, hI * MM)), axI);
      if (jI) {
        var pfI = [], qI = [];
        pontaPerfil(pfI, cot.ponta, cot); pontaColar(pfI, cot); pfI.push([LI - cot.pb - transicao(cot), raioCorpo(cot)]);
        boca(qI, LI, -1, cot); qI.reverse();
        varrer(m, camI, escala(pfI.concat(qI)), segI, false);
        anelBorracha(mA, camI, LI, -1, cot, segI);
        portaPonta(ia, hI, cot.ponta); porta(ib, hI, cot.pb);
      } else {
        varrer(m, camI, escala(perfilDuasBocas(LI, cot, cot, raioCorpo(cot))), segI, false);
        anelBorracha(mA, camI, 0, +1, cot, segI); anelBorracha(mA, camI, LI, -1, cot, segI);
        porta(ia, hI, cot.pb); porta(ib, hI, cot.pb);
      }
      /* a tampa: pescoço do corpo até a face (Ø A), a borda da rosca e a tampa com a aba de aperto */
      var ladoI = o.lado ? nrmz(pv(o.lado)) : perp(axI); ladoI = nrmz(sub(ladoI, mul(axI, dot(ladoI, axI)))); if (len(ladoI) < 0.5) ladoI = perp(axI);
      var rT = cot.odTampa / 2, fT = Math.max(cot.faceTampa, raioCorpo(cot) + 6), Cc = add(P, mul(axI, ((cot.ponta || cot.pb) - cot.pb) / 2 * MM));   /* o meio do corpo, entre a ponta e a bolsa */
      varrer(m, reta(Cc, ladoI), escala([[0, 0], [0, rT * 0.82], [fT - 9, rT * 0.82], [fT - 9, rT], [fT - 2, rT], [fT, rT * 0.9], [fT, 0]]), segI, false);
      if (lod !== "longe") caixaM(m, add(Cc, mul(ladoI, (fT + 2) * MM)), [ladoI, axI, cross(ladoI, axI)], [2 * MM, rT * 0.55 * MM, 2.5 * MM]);   /* a aba de aperto da tampa */
    } else if (tipo === "luva" || tipo === "reducao") {
      if (eixos.length < 2) return null;
      var e1 = eixos[0], e2 = eixos[1];
      if (tipo === "luva") {
        cot = cotasConexao(mat, "luva", c.dn);
        if (mat === "pvc_esgoto" && num(c.dn, 0) === 40) { var fl = dep("HidCatalogoSN", "./hidcatalogosn.js"), lf = fl && fl.luva(40); if (lf) { var cs = {}; Object.keys(cot).forEach(function (kk) { cs[kk] = cot[kk]; }); cs.junta = fl.junta(40); cs.L = lf.A; cs.pb = lf.B; cs.pb2 = lf.B; cs.origem = { L: "catalogo", pb: "catalogo", od: cot.origem && cot.origem.od, junta: "catalogo" }; cs.fontes = [lf.fonte]; cs.produto = false; cs.aConferir = false; cot = cs; } }
        cot = cotaDaBoca(cot);
        /* luva de esgoto com bolsas diferentes (anel × curta, ver o gerador): cada uma do seu lado, a junta no meio das duas */
        var c2 = cot.pb2 && cot.pb2 !== cot.pb ? { material: mat, dn: c.dn, lisa: true, de: cot.de, od: cot.od, pb: cot.pb2, e: cot.e, junta: J } : cot, z1 = cot.L * cot.pb / (cot.pb + c2.pb), z2 = cot.L - z1;
        var camL = reta(add(P, mul(e1.dir, z1 * MM)), e2.dir);
        var bmL = bocaDaLuva(cot), sgL = bmL && lod !== "longe" ? segsNoTeto(Math.max(32, segsProduto(lod, c.dn)), 16, cot.de, lod) : segsDe(lod, cot.de);
        varrer(m, camL, escala(perfilDuasBocas(cot.L, cot, c2, bmL ? bmL.rB : raioCorpo(cot))), sgL, false);   /* a luva medida é lisa entre as bolsas */
        anelBorracha(mA, camL, 0, +1, cot, segsDe(lod, cot.de)); anelBorracha(mA, camL, cot.L, -1, c2, segsDe(lod, cot.de));
        porta(e1, z1, cot.pb); porta(e2, z2, c2.pb);
      } else if (J === "anel" && (function () { var cc = cotasConexao(mat, "reducao", c.dn, c.dn2); return cc.excentrica; })()) {
        /* REDUÇÃO EXCÊNTRICA (produto): do lado menor a BOLSA, do maior a PONTA (com a luva pela regra das juntas); o lado menor
           se desloca a diferença dos raios para a geratriz SUPERIOR ficar reta (padrão; abaixo). O tubo menor recebe o
           deslocamento na ponta dele (portas[].desloc) e encontra a bolsa. Tubo vertical: concêntrica (sem "baixo"). */
        var gX = e1.dn >= e2.dn ? e1 : e2, pX = gX === e1 ? e2 : e1;
        cot = cotasConexao(mat, "reducao", c.dn, c.dn2);
        var cgX = cotasConexao(mat, "luva", gX.dn), cpX = cotasConexao(mat, "luva", pX.dn), Lx = cot.L, zgX = cot.zg, zqX = cot.zq;
        var cpqX = { material: mat, dn: pX.dn, de: cpX.de, od: cot.odPeq || cpX.od, pb: Math.min(cpX.pb, zqX - 3), e: cpX.e, junta: J };
        var rGb = cot.tigre ? cgX.de / 2 + 0.4 : cgX.de / 2 + Math.max(1.2, cgX.e * 1.6), frG = cot.tigre ? 0 : Math.max(0.8, 0.013 * cgX.de), rPb = raioCorpo(cpqX), Lp = cot.ponta;
        /* GERATRIZ SUPERIOR reta (o produto e a prática do esgoto por gravidade: as geratrizes de CIMA alinhadas na mudança de
           diâmetro, para não represar a montante) — o lado menor SOBE; "inferior" no trecho de jusante (excentrica) inverte */
        var trX = o.trechos && o.trechos[gX.trecho], sentidoX = trX && trX.excentrica === "inferior" ? -1 : 1;
        var dirP = gX.dir, baixo = sub([0, sentidoX, 0], mul(dirP, dot([0, sentidoX, 0], dirP))), exc = len(baixo) > 0.5;
        baixo = exc ? nrmz(baixo) : [0, 0, 0];
        var dz = (cgX.de - cpX.de) / 2, s1 = cpqX.pb + transicao(cpqX), s2 = Lx - Lp - 6;
        var pfr = []; boca(pfr, 0, +1, cpqX); pfr.push([s1, rPb], [s2, rGb]);
        var qp = [], rT = cgX.de / 2, chP = Math.min(1.5, cgX.e * 0.7), riP = Math.max(rT * 0.6, rT - Math.max(cgX.e, 1.2));
        pfr.push([Lx - Lp - 1.5, rGb + frG], [Lx - Lp, rGb + frG], [Lx - Lp + 0.6, rT], [Lx - chP * 3.7, rT], [Lx, rT - chP], [Lx, riP], [Lx - Math.min(Lp * 0.8, 0.5 * cgX.de), 0]);
        var camX = reta(add(P, mul(pX.dir, zqX * MM)), dirP);
        camX.desloc = function (sm) { var sx = sm / MM, f = sx <= s1 ? 1 : (sx >= s2 ? 0 : (s2 - sx) / (s2 - s1)); return mul(baixo, dz * f * MM); };   /* s do perfil já em metros */
        if (PELE) {
          /* COMO NO CORTE DA FICHA (Amanco FTC000021 p. 23): o tubo da bolsa menor desce RETO até a borda do corpo maior, encostado na geratriz alinhada; do outro lado sai um cone raso
             de inclinação constante. O encontro dos dois é a meia-lua que a foto mostra. O cone único de círculo a círculo (acima, que segue valendo sem o acabamento) dava um funil.
             O cone cai uns 32° nas duas fotos (sn-reducao e sr-reducao): na 100 x 75 ele acaba antes da bolsa e o tubo menor aparece liso entre os dois.
             C/A da ficha: 0,44 a 0,45 na série normal, 0,36 a 0,38 na reforçada. O comprimento, as portas e o desnível são os mesmos. */
          var sB = Lx * (1 - (mat === "pvc_serie_r" ? 0.375 : 0.445)), rN = cpX.de / 2, rc0 = Math.min(rT * 0.8, Math.abs(2 * rN - rT)), sT = Math.min(Math.max(s1 + 0.4, sB - 0.63 * (rT - rc0)), sB - 2), pfn = [], pfg = [[sT, 0]];
          boca(pfn, 0, +1, cpqX); pfn.push([s1, rN], [sB + 1.5, rN], [sB + 1.5, 0]);
          if (rc0 > 0.5) pfg.push([sT, rc0]); pfg.push([sB, rT], [Lx - chP * 3.7, rT], [Lx, rT - chP], [Lx, riP], [Lx - Math.min(Lp * 0.8, 0.5 * cgX.de), 0]);
          varrer(m, reta(add(add(P, mul(pX.dir, zqX * MM)), mul(baixo, dz * MM)), dirP), escala(pfn), segsDe(lod, cgX.de), false); varrer(m, reta(add(P, mul(pX.dir, zqX * MM)), dirP), escala(pfg), segsDe(lod, cgX.de), false);
        } else varrer(m, camX, escala(pfr), segsDe(lod, cgX.de), false);
        var camA = reta(add(add(P, mul(pX.dir, zqX * MM)), mul(baixo, dz * MM)), dirP); anelBorracha(mA, camA, 0, +1, cpqX, segsDe(lod, cgX.de));
        portaPonta(gX, zgX, Lp);
        porta(pX, zqX, cpqX.pb);
        if (portas.length) portas[portas.length - 1].desloc = mul(baixo, dz * MM);
      } else {
        var grande = e1.dn >= e2.dn ? e1 : e2, peq = grande === e1 ? e2 : e1;
        cot = cotaDaBoca(cotasConexao(mat, J === "anel" ? "reducao" : "luva_reducao", c.dn, c.dn2));
        if (cot.de2 == null) { var cq = cotasTubo(mat, c.dn2); cot.de2 = cq.de; cot.pb2 = cotasConexao(mat, "luva", c.dn2).pb; cot.od2 = cotasConexao(mat, "luva", c.dn2).od; }
        var cg = { material: mat, dn: grande.dn, de: cot.de, od: cot.od, pb: cot.pb, e: cot.e, junta: J }, cpq = { material: mat, dn: peq.dn, de: cot.de2, od: cot.od2, pb: cot.pb2, e: cot.e, junta: J };
        var L2 = Math.max(cot.L, cot.pb + cot.pb2 + 6), zg = Math.max(L2 / 2, cot.pb + 3), zq = Math.max(L2 - zg, cot.pb2 + 3);
        L2 = zg + zq;
        var Fg = add(P, mul(grande.dir, zg * MM));
        var pfx = [], qx = [];
        boca(pfx, 0, +1, cg); pfx.push([cot.pb + transicao(cg), raioCorpo(cg)], [L2 - cot.pb2 - transicao(cpq), raioCorpo(cpq)]);
        boca(qx, L2, -1, cpq); qx.reverse();
        var camQ = reta(Fg, peq.dir);
        varrer(m, camQ, escala(pfx.concat(qx)), segsDe(lod, cot.de), false);
        anelBorracha(mA, camQ, 0, +1, cg, segsDe(lod, cot.de)); anelBorracha(mA, camQ, L2, -1, cpq, segsDe(lod, cot.de));
        porta(grande, zg, cot.pb); porta(peq, zq, cot.pb2);
      }
    } else if (tipo === "cap" && tipoOrig !== "plug" && eixos.length === 1) {
      /* CAP sem perfil medido (26/12/2026): a bolsa cobre a ponta do tubo, que para no nó; o fundo fica depois do nó */
      var ek = eixos[0];
      cot = comDesenho(cotasConexao(mat, "cap", c.dn), mat, "cap", String(num(c.dn, 0)));
      var Lk = Math.max(cot.L, cot.pb + 4), pk = [], Fk = add(P, mul(ek.dir, cot.pb * MM)), camK = reta(Fk, mul(ek.dir, -1)), segK = segsDe(lod, cot.de);
      var rk = raioCorpo(cot);
      boca(pk, 0, +1, cot); pk.push([Math.max(Lk - 3, cot.pb + 0.5), rk], [Lk, rk * 0.85], [Lk, 0]);
      varrer(m, camK, escala(pk), segK, false); anelBorracha(mA, camK, 0, +1, cot, segK);
      porta(ek, cot.pb, cot.pb);
    } else if (tipo === "cap" && tipoOrig === "plug" && eixos.length === 1) {
      /* PLUG (macho; ficha SN p.22: A altura, C o que entra, D a aba): entra C na bolsa da ponta do tubo e a aba encosta nela */
      var eg = eixos[0];
      cot = cotasConexao(mat, "cap", c.dn);
      var Cg = cot.pb * 0.8, Dg = cot.od * 0.95;
      cot = comDesenho({ tipo: "plug", material: mat, dn: cot.dn, de: cot.de, pb: cot.pb, od: cot.od, C: Cg, odAba: Dg, L: Cg + 0.25 * cot.od, origem: { C: "proporcao", odAba: "proporcao", L: "proporcao" }, fontes: [], aConferir: true }, mat, "plug", String(num(c.dn, 0)));
      var rg = cot.de / 2, rA = cot.odAba / 2, fora = Math.max(cot.L - cot.C, 6), eA = Math.min(4, fora * 0.35), camG = reta(add(P, mul(eg.dir, cot.C * MM)), mul(eg.dir, -1)), Cg2 = cot.C;
      /* s = 0 no fim que entra; cresce para fora: corpo oco no DE, a aba na face, o pescoço e o topo de pega */
      varrer(m, camG, escala([[2, rg - 3], [0, rg - 1.5], [0, rg - 0.5], [1.5, rg], [Cg2, rg], [Cg2, rA], [Cg2 + eA, rA], [Cg2 + eA, rA * 0.38], [Cg2 + fora - eA, rA * 0.38], [Cg2 + fora - eA, rA * 0.6], [Cg2 + fora, rA * 0.6], [Cg2 + fora, 0]]), segsDe(lod, cot.de), false);
      porta(eg, 0, 0);
    } else if (tipo === "bucha" && eixos.length === 2) {
      /* BUCHA colocada sozinha: a mesma peça da bucha do nó, encaixada na bolsa do tubo maior (os dois tubos param no nó) */
      var gB = eixos[0].dn >= eixos[1].dn ? eixos[0] : eixos[1], pB = gB === eixos[0] ? eixos[1] : eixos[0];
      var bu = bucha(mat, gB.dn, pB.dn, P, pB.dir, 0, lod);
      porta(gB, 0, 0); porta(pB, 0, 0);
      return { partes: bu.partes, portas: portas, cotas: bu.cotas, aConferir: true };
    } else return null;
    var partesC = [cascaSaida(m)]; if (mA.idx.length) partesC.push(cascaSaida(mA, "anel"));
    return { partes: partesC, portas: portas, cotas: cot, aConferir: !!(cot && cot.aConferir) };
  }

  /* BUCHA de redução encaixada na bolsa de uma peça maior (o biminst deduz "joelho DN maior + redução" no mesmo nó):
     ela ocupa a bolsa grande e recebe o tubo menor. porta = a do ramo menor (com z e pb da bolsa grande, m). */
  function bucha(material, dnG, dnP, P, dir, zFace, lod) {
    var cg = cotasConexao(material, "luva", dnG), cp = cotasConexao(material, "bucha", dnG, dnP), tp = cotasTubo(material, dnP);
    var m = new Malha(), ri = rIn(tp.de), ro = cg.de / 2 * 0.999, sai = 1.2, pbP = Math.min(cp.pb2 || cp.pb, cg.pb * 0.95);
    var rec = Math.min(pbP * 0.85, Math.max(4, 0.55 * tp.de));
    /* perfil do eixo para fora: fundo, parede, face (saliente sai mm), corpo dentro da bolsa grande */
    var pf = [[cg.pb * 0.95, 0], [cg.pb * 0.95, ro], [-sai + 0.6, ro], [-sai, ro - 0.6], [-sai, ri], [-sai + rec, ri], [-sai + rec, 0]];
    pf = pf.map(function (x) { return [zFace - x[0], x[1]]; });   /* s medido do centro do nó, crescendo para fora (a ordem já sai com as faces para fora) */
    varrer(m, reta(pv(P), dir), escala(pf), segsDe(lod, tp.de), false);
    return { partes: [cascaSaida(m)], recuo: (zFace + sai - pbP) * MM, cotas: cp, aConferir: true };
  }

  /* o NÓ inteiro: as conexões deduzidas no mesmo ponto (joelho + redução, tê + redução…) viram UMA peça
     principal + buchas. lista = conexões do biminst.rede() com o mesmo x,y,z; trechosPorId = {id: trecho}.
     Devolve { pecas: [{id, partes, aConferir}], recuos: {"<trecho>:<lado>": m} } */
  var GARANTIA = { ligada: true };
  /* perf 16/11/2026: o MESMO nó (as mesmas conexões, os mesmos trechos que ele toca, as mesmas opções) é medido milhares de vezes pelo Traçar (encaixe/folga a cada passada): 84% das chamadas repetiam um nó já medido.
     noMemo = no() com memória por CONTEÚDO (a chave leva as conexões, os trechos que elas citam e as opções — qualquer op que mude o nó muda a chave, então nunca devolve conta velha). Só para quem LÊ recuos/faces/bolsas
     (o objeto é compartilhado e vem SEM as partes: quem desenha o 3D continua chamando no()). */
  var NM = { m: {}, n: 0, t: 0 };
  function noMemo(lista, trechosPorId, o) {
    var ag = Date.now(), k = null; if (ag - NM.t > 60000 || NM.n > 5000) { NM.m = {}; NM.n = 0; } NM.t = ag;
    try {
      var refs = {}; (lista || []).forEach(function (c) { (c.ramos || []).forEach(function (r) { var id = r !== null && typeof r === "object" ? r.trecho : r; if (id != null && trechosPorId && trechosPorId[id] && !refs[id]) refs[id] = trechosPorId[id]; }); });
      k = JSON.stringify([lista, refs, o || null, CACHE.ligado]);
    } catch (eK) { return no(lista, trechosPorId, o); }
    var h = NM.m[k]; if (h !== undefined) return h.r;
    var r = medirNo(lista, trechosPorId, o); NM.m[k] = { r: r }; NM.n++; return r;
  }
  /* o nó só MEDIDO: os mesmos recuos, faces e bolsas do no(), sem as partes 3D (nem no resultado nem no cache) */
  function medirNo(lista, trechosPorId, o) {
    var r, antes = SO_MEDIDA; SO_MEDIDA = true;
    try { r = no(lista, trechosPorId, o); } finally { SO_MEDIDA = antes; }
    if (r) r.pecas = r.pecas.map(function (p) { return { id: p.id, aConferir: p.aConferir, cotas: p.cotas }; });
    return r;
  }
  function no(lista, trechosPorId, o) {
    o = o || {};
    if (!lista || !lista.length) return null;
    var c0 = lista[0], P = [c0.x, c0.y, c0.z], ramos = [];
    lista.forEach(function (c) { (c.ramos || []).forEach(function (r) { if (ramos.indexOf(r) < 0) ramos.push(r); }); });
    var eixos = eixosDoNo(P, ramos, trechosPorId, o.tol), out = { pecas: [], recuos: {}, bolsas: {}, recuosPorta: {} };   /* recuosPorta: o recuo da PRÓPRIA bolsa da conexão (o fundo dela), antes de qualquer luva/bucha — a conferência TUBO_NAO_TERMINA_EM_PORTA do auditor */
    /* a LUVA da ponta (biminst.juntasDaPonta: c.juntaDe) não é a peça principal do nó: ela abraça a ponta da principal */
    var princ = lista.filter(function (c) { return c.tipo !== "reducao" && !c.juntaDe; })[0], reds = lista.filter(function (c) { return c.tipo === "reducao"; });
    var luvas = lista.filter(function (c) { return c.juntaDe != null; }), gPrinc = null;
    function recuo(p) { var k = p.trecho + ":" + p.lado; out.recuos[k] = Math.max(out.recuos[k] || 0, p.recuo); if (p.z != null) { out.faces = out.faces || {}; out.faces[k] = Math.max(out.faces[k] || 0, p.z); } if (p.bolsaAtras != null) out.bolsas[k] = p.bolsaAtras; if (p.desloc) { out.deslocs = out.deslocs || {}; out.deslocs[k] = p.desloc; } }
    var oT = {}; Object.keys(o).forEach(function (k) { oT[k] = o[k]; }); oT.trechos = trechosPorId;   /* a redução excêntrica lê a orientação no trecho */
    if (princ) {
      var g = conexao(princ, eixos, oT);
      if (!g) return null;
      gPrinc = g;
      /* a luva da família (luvaEixo) não é da peça principal: vai para a luva da regra das juntas ou sai */
      out.pecas.push({ id: princ.id, partes: g.partes.filter(function (pt) { return pt.luvaEixo == null; }), aConferir: g.aConferir, cotas: g.cotas });
      g.portas.forEach(function (p) {
        var e = eixos.filter(function (x) { return x.trecho === p.trecho && x.lado === p.lado; })[0];
        var red = reds.filter(function (r) { return e && e.dn < princ.dn - 0.5 && Math.abs(r.dn2 - e.dn) < 0.5; })[0];
        var lv = p.ponta != null ? luvas.filter(function (c) { return String(c.juntaDe) === String(p.trecho); })[0] : null;
        /* a peça do PERFIL MEDIDO já traz a luva da família como parte própria (luvaEixo): ela vira a peça da luva */
        var iE = eixos.indexOf(e), pLuva = g.partes.filter(function (pt) { return pt.luvaEixo != null && pt.luvaEixo === iE; });
        if (lv) {   /* PONTA + LUVA (padrão): a luva recebe a ponta e o tubo que segue — sem bolsa do tubo */
          var lg = pLuva.length ? { partes: lv.invertida && !SO_MEDIDA ? espelharLuva(pLuva, P, p.dir) : pLuva, recuo: p.recuo, cotas: cotasConexao(princ.material, "luva", e ? e.dn : princ.dn), aConferir: false }
            : (p.produto && luvaProduto(princ.material, e ? e.dn : princ.dn, P, p.dir, p.z / MM, o.lod)) || luvaNaPonta(princ.material, e ? e.dn : princ.dn, P, p.dir, p.z / MM, !!lv.invertida, o.lod);
          out.pecas.push({ id: lv.id, partes: lg.partes, aConferir: lg.aConferir, cotas: lg.cotas });
          recuo({ trecho: p.trecho, lado: p.lado, recuo: lg.recuo, z: Math.max(num(p.z, 0), lg.recuo) });   /* z: até onde a peça vai no eixo (a luva) — a conferência do encaixe */
        } else if (red && !(princ.tipo === "te_reducao" && p.ramal)) {
          var bu = bucha(princ.material, princ.dn, e.dn, P, p.dir, p.z / MM, o.lod);
          out.pecas.push({ id: red.id, partes: bu.partes, aConferir: true, cotas: bu.cotas });
          recuo({ trecho: p.trecho, lado: p.lado, recuo: bu.recuo, z: Math.max(num(p.z, 0), bu.recuo) });
        } else { out.recuosPorta[p.trecho + ":" + p.lado] = p.recuo; recuo(p); }
      });
      /* LUVA SEM PERNA DE PONTA NO PERFIL (19/10/2026, "pecinhas quadradas" do Rogério): o biminst deduz a luva pela ficha
         (HidGeo.temPonta) e o perfil medido do DN 40 (joelho/curva/tê/junção) não tem a perna da luva — a conexão saía sem a
         porta de ponta, ninguém desenhava a luva e o 3D punha um BLOCO no lugar dela. Agora a luva de verdade (luvaNaPonta) abraça a
         face da perna do trecho de jusante, e o tubo começa depois dela. Forma com cota a conferir (o perfil não mede esta perna) */
      luvas.forEach(function (lv) {
        if (out.pecas.some(function (q) { return q.id === lv.id; })) return;
        var pj = g.portas.filter(function (x) { return String(x.trecho) === String(lv.juntaDe); })[0]; if (!pj) return;
        if (pj.ponta == null) out.recuosPorta[pj.trecho + ":" + pj.lado] = pj.recuo;
        var ej = eixos.filter(function (x) { return x.trecho === pj.trecho && x.lado === pj.lado; })[0], dnL = ej ? ej.dn : princ.dn;
        var lg3 = luvaNaPonta(princ.material, dnL, P, pj.dir, pj.z / MM, !!lv.invertida, o.lod);
        out.pecas.push({ id: lv.id, partes: lg3.partes, aConferir: true, cotas: lg3.cotas });
        recuo({ trecho: pj.trecho, lado: pj.lado, recuo: lg3.recuo, z: Math.max(num(pj.z, 0), lg3.recuo) });
      });
    } else if (reds.length) {
      var g2 = conexao(reds[0], eixos, oT); if (!g2) return null;
      out.pecas.push({ id: reds[0].id, partes: g2.partes, aConferir: g2.aConferir, cotas: g2.cotas });
      g2.portas.forEach(function (p) {
        /* a redução excêntrica entrega PONTA no lado maior: a luva da regra das juntas abraça a ponta */
        var lv2 = p.ponta ? luvas.filter(function (c) { return String(c.juntaDe) === String(p.trecho); })[0] : null;
        if (lv2) { var lg2 = luvaNaPonta(reds[0].material, p.dn, P, p.dir, p.z / MM, !!lv2.invertida, o.lod); out.pecas.push({ id: lv2.id, partes: lg2.partes, aConferir: lg2.aConferir, cotas: lg2.cotas }); recuo({ trecho: p.trecho, lado: p.lado, recuo: lg2.recuo }); }
        else recuo(p);
      });
    }
    /* ⚠ GARANTIA DE PEÇA (15/11/2026, print do Rogério: "cubo cinza no nó de três tubos"): toda conexão do nó que a rede deduziu (e não é só de
       contagem) sai com PEÇA de catálogo — o 3D desenha o que o orçamento conta. Antes só a principal e as reduções casadas com uma PORTA da principal
       tinham peça: a redução que cai sobre um tubo que PASSA pelo nó (DN 100 que termina no meio de uma linha DN 50: o eixo passante não tem porta) e
       uma segunda principal no mesmo ponto ficavam sem forma, e a tela punha um BLOCO no lugar. Agora: redução órfã = bucha no eixo de DN menor
       (a conferir); outra principal = a peça dela pelos mesmos eixos. O que ainda não tiver forma vai em out.semPeca (a tela avisa, nunca cala).
       HidGeo.garantiaPeca = false liga o desenho de antes (controle negativo do teste). */
    out.semPeca = [];
    lista.forEach(function (c) {
      if (c.soQto || c.juntaDe != null || out.pecas.some(function (q) { return q.id === c.id; })) return;
      if (!GARANTIA.ligada) { out.semPeca.push(c.id); return; }
      var pOrf = null;
      try {
        if (c.tipo === "reducao") {
          var eR = princ ? eixos.filter(function (x) { return x.dn < princ.dn - 0.5 && Math.abs((c.dn2 || x.dn) - x.dn) < 0.5; })[0] : null;
          if (eR) {
            var zF = gPrinc && gPrinc.portas && gPrinc.portas.length ? gPrinc.portas[0].z / MM : cotasConexao(princ.material, "luva", princ.dn).pb;
            var bu2 = bucha(princ.material, princ.dn, eR.dn, P, eR.dir, zF, o.lod);
            pOrf = { id: c.id, partes: bu2.partes, aConferir: true, cotas: bu2.cotas };
            if (!eR.passante) recuo({ trecho: eR.trecho, lado: eR.lado, recuo: bu2.recuo, z: Math.max(0, bu2.recuo) });
          }
        } else if (c.tipo !== "luva") {
          var g3 = conexao(c, eixos, oT);
          if (g3 && g3.partes && g3.partes.length) { pOrf = { id: c.id, partes: g3.partes, aConferir: true, cotas: g3.cotas }; g3.portas.forEach(function (p3) { recuo(p3); }); }
        }
      } catch (eG) { pOrf = null; }
      if (pOrf) out.pecas.push(pOrf); else out.semPeca.push(c.id);
    });
    return out;
  }

  /* a luva da família INVERTIDA (contra o fluxo): espelhada no plano do meio dela — a bolsa de anel passa para jusante */
  function espelharLuva(partes, P, d) {
    var smin = Infinity, smax = -Infinity, Pv = pv(P);
    partes.forEach(function (pt) { var v = pt.malha.pos; for (var i = 0; i < v.length; i += 3) { var sv = (v[i] - Pv[0]) * d[0] + (v[i + 1] - Pv[1]) * d[1] + (v[i + 2] - Pv[2]) * d[2]; if (sv < smin) smin = sv; if (sv > smax) smax = sv; } });
    var sm = (smin + smax) / 2;
    return partes.map(function (pt) {
      var v = pt.malha.pos, nv = new Array(v.length), ix = pt.malha.idx, ni = new Array(ix.length);
      for (var i = 0; i < v.length; i += 3) { var sv = (v[i] - Pv[0]) * d[0] + (v[i + 1] - Pv[1]) * d[1] + (v[i + 2] - Pv[2]) * d[2], k = 2 * (sv - sm); nv[i] = v[i] - k * d[0]; nv[i + 1] = v[i + 1] - k * d[1]; nv[i + 2] = v[i + 2] - k * d[2]; }
      for (var j = 0; j < ix.length; j += 3) { ni[j] = ix[j]; ni[j + 1] = ix[j + 2]; ni[j + 2] = ix[j + 1]; }   /* espelho inverte a orientação */
      var nr = pt.malha.nrm, nn = nr ? new Array(nr.length) : null;
      if (nr) for (var r = 0; r < nr.length; r += 3) { var dn = nr[r] * d[0] + nr[r + 1] * d[1] + nr[r + 2] * d[2]; nn[r] = nr[r] - 2 * dn * d[0]; nn[r + 1] = nr[r + 1] - 2 * dn * d[1]; nn[r + 2] = nr[r + 2] - 2 * dn * d[2]; }
      var ml = {}; Object.keys(pt.malha).forEach(function (kk) { ml[kk] = pt.malha[kk]; }); ml.pos = nv; ml.idx = ni; if (nn) ml.nrm = nn;
      var q = {}; Object.keys(pt).forEach(function (kk) { q[kk] = pt[kk]; }); q.malha = ml; return q;
    });
  }
  /* a LUVA sobre a ponta de uma conexão de esgoto (QV1, juntas): a luva da ficha tem bolsas diferentes — a de ANEL
     (pb, mais funda) e a curta (pb2). Pelo escoamento, a bolsa de anel RECEBE A PONTA que vem de montante (a conexão) e
     a curta recebe o tubo de jusante; "invertida" troca as duas (contra o fluxo). zp = a ponta (mm do vértice).
     Devolve o recuo do tubo de jusante (m): ele começa no fundo da bolsa de lá. */
  function luvaNaPonta(material, dn, P, dir, zp, invertida, lod) {
    var cl = cotasConexao(material, "luva", dn), J = cl.junta, m = new Malha(), mA = new Malha();
    var cAnel = { material: material, dn: dn, de: cl.de, od: cl.od, pb: cl.pb, e: cl.e, junta: J }, cCurta = { material: material, dn: dn, lisa: num(cl.pb2, 0) > 0 && Math.abs(cl.pb2 - cl.pb) > 0.5, de: cl.de, od: cl.od, pb: cl.pb2 || cl.pb, e: cl.e, junta: J };
    var cUp = invertida ? cCurta : cAnel, cDn = invertida ? cAnel : cCurta, L = Math.max(cl.L, cUp.pb + cDn.pb + 2);
    var s0 = zp - cUp.pb, segs = segsDe(lod, cl.de), cam = reta(add(pv(P), mul(dir, s0 * MM)), dir);
    varrer(m, cam, escala(perfilDuasBocas(L, cUp, cDn, raioCorpo(cl))), segs, false);
    anelBorracha(mA, cam, 0, +1, cUp, segs); anelBorracha(mA, cam, L, -1, cDn, segs);
    var partes = [cascaSaida(m)]; if (mA.idx.length) partes.push(cascaSaida(mA, "anel"));
    return { partes: partes, recuo: (s0 + L - cDn.pb) * MM, faceMontante: s0 * MM, faceJusante: (s0 + L) * MM, bolsaMontante: cUp.pb, bolsaJusante: cDn.pb, cotas: cl, aConferir: !!cl.aConferir };
  }
  /* a conexão sai de fábrica com PONTA a jusante? (o biminst usa para deduzir a luva) */
  function temPonta(material, tipo, dn) {
    if (peDeColunaBB(material, tipo)) return false;   /* bolsa × bolsa: não entra luva */
    tipo = tipoBaseGeo(tipo);   /* a junção de redução tem a ponta da junção do DN da linha */
    if (JUNTA[material] !== "anel") return false;
    if (tipo === "reducao") { var PRr = material === "pvc_esgoto" || (material === "pvc_serie_r" && String(dn) === "100") ? produto() : null; return !!(PRr && PRr.reducao && Object.keys(PRr.reducao).some(function (k) { return k.split("x")[0] === String(dn); })); }
    /* DECISÃO DO ROGÉRIO (07/11/2026): na obra o pluvial de PVC série R leva LUVA nas emendas com joelho, curva e tê (a peça Tigre série R é ponta-bolsa) — a série R lê a ponta do perfil medido como as demais */
    try { return cotasConexao(material, tipo, dn).ponta != null; } catch (e) { return false; }
  }

  /* ============================================================ PEÇAS
   * Caixa sifonada e ralos: corpo, porta-grelha, grelha, entradas e saída.
   * k = peça do biminst (x,y,z = topo no piso, dn "150x185x75"); ligados = [{trecho, dir (do centro
   * para fora, horizontal ou não), dn, ponto (a ponta do tubo na peça)}].
   * As entradas/saída LIGADAS saem na direção e na altura do tubo real (a caixa gira na obra); as que
   * sobram ficam fechadas, no ângulo declarado (o catálogo dá o número e o DN, não o ângulo). */
  /* as cotas da peça pela ficha (ou pelo nome do DN, a conferir) */
  function cotasPeca(k) {
    var tab = (dados().pecas || {})[k.peca] || {}, ct = tab[String(k.dn)], o = { aConf: false, fontes: [] };
    if (ct) { o.alt = ct.alt; o.diam = ct.diam; o.topo = ct.topo || null; o.dnS = ct.dnSaida; o.dnE = ct.dnEntrada || ct.dnSaida; o.nE = ct.entradas || 0; o.hS = ct.hSaida || null; o.fontes.push(fonte(ct.f, ct.pag)); if (ct.interpretacao) o.aConf = true; }
    else {
      var ps = String(k.dn || "").split("x").map(Number); if (!(ps[0] > 0)) return null;
      o.diam = ps[0]; o.alt = ps.length > 2 ? ps[1] : 100; o.dnS = ps[ps.length - 1]; o.dnE = 40; o.nE = k.peca === "caixa_sifonada" ? 3 : 0; o.aConf = true;
    }
    return o;
  }
  /* ⚠ PRIORIDADE 21/10/2026 (print do Rogério): o CORPO da caixa sifonada / do ralo ficava junto do piso (topo da grelha no piso e o
     corpo logo abaixo) e os tubos na profundidade certa — as bocas eram "puxadas" para dentro do corpo e o tubo ficava solto. Na obra o
     CORPO DESCE e acompanha a cota da tubulação (a saída do corpo alinhada com o tubo de saída; as entradas com os ramais) e entre o
     corpo e o piso entra o PROLONGADOR do diâmetro da caixa (cortado na medida); no topo fica só o porta-grelha com a grelha, rente ao
     piso acabado. Aqui: a cota do corpo pela tubulação ligada. A saída: o tubo mais baixo (horizontal) — a boca de saída do corpo fica
     a hSaida (ficha) do fundo; o tubo que sai PELO FUNDO (vertical para baixo) — o fundo do corpo na ponta dele. O corpo nunca SOBE
     acima da posição de catálogo (grelha no piso). prolongador = o quanto o corpo desceu (m). */
  var TOL_SAIDA_MM = 5;   // hid:ok critério de desenho (revisão H6): o tubo até 5 mm abaixo da saída da ficha acomoda na declividade do ramal, sem prolongador (a cota do traçado é arredondada em cm; prolongador de 1–2 mm não existe na obra)
  var PORTA_GRELHA_MM = 12;   /* altura do porta-grelha (desenho: a mesma faixa do corpo de antes) */
  function corpoPeca(k, ligados) {
    var ct = cotasPeca(k); if (!ct) return null;
    var top = num(k.y, 0), H = ct.alt, baseCat = top - H * MM, base = baseCat, quem = null;
    var cs = cotasConexao("pvc_esgoto", "luva", ct.dnS), od = cs && cs.od ? cs.od : ct.dnS;
    (ligados || []).forEach(function (l) {
      var d = pv(l.dir), pt = pv(l.ponto), b;
      if (Math.abs(d[1]) > 0.9) { if (d[1] < 0) b = pt[1]; else return; }   /* pelo fundo: o fundo do corpo na ponta do tubo; por cima: passa pela grelha */
      else {
        /* REVISÃO H6 (21/10/2026): a SAÍDA da peça tem altura fixa (hSaida da ficha) — o tubo abaixo dela (mais que TOL_SAIDA_MM) faz o corpo descer
           com a saída na cota do tubo. Antes só descia abaixo de meio diâmetro + 2 mm do fundo: entre isso e a hSaida (2,6 cm na caixa
           100, 7,5 cm na 150) a boca era desenhada na cota do tubo, abaixo da saída real, sem prolongador — o mesmo tubo solto do print.
           Sem hSaida na ficha (o ralo): a boca vai até meio diâmetro + 2 mm do fundo, como antes */
        var hRef = ct.hS != null ? ct.hS : od / 2 + 2;
        if ((pt[1] - baseCat) / MM >= hRef - TOL_SAIDA_MM) return;
        b = pt[1] - hRef * MM;
      }
      if (b < base - 1e-6) { base = b; quem = l.trecho; }
    });
    /* REBAIXO DE PROJETO (13/11/2026, js/hidbocas.js / js/hidligar.js): o corpo desce pelo menos `rebaixo` (a ligação pôs as bocas nessa cota) —
       o 3D desenha o corpo rebaixado com o prolongador e o orçamento conta o prolongador (BimInst.prolongadorDe) */
    var rbx = Math.max(0, num(k.rebaixo, 0)); if (rbx > 0 && baseCat - rbx < base - 1e-6) { base = baseCat - rbx; quem = quem || "rebaixo"; }
    var desce = Math.max(0, baseCat - base);
    return { top: top, base: base, baseCatalogo: baseCat, desce: desce, prolongador: desce > 1e-4 ? desce : 0, porTrecho: quem, cotas: ct, diam: ct.diam };
  }
  function peca(k, ligados, o) {
    o = o || {};
    var ct0 = cotasPeca(k); if (!ct0) return null;
    var aConf = ct0.aConf, fontes = ct0.fontes, alt = ct0.alt, diam = ct0.diam, topo = ct0.topo, dnS = ct0.dnS, dnE = ct0.dnE, nE = ct0.nE, hS = ct0.hS;
    /* FAMÍLIA (18/12/2026, o.bocasFicha): o Ø do corpo é o PARÂMETRO da família (Diametro_corpo), não o da tabela — as bocas ficam no raio dele e o desenho segue o conector */
    if (o.bocasFicha && o.bocasFicha.length && o.diam > 0) diam = o.diam;
    var mat = "pvc_esgoto", seg = o.lod === "longe" ? 12 : 24, C = [num(k.x, 0), num(k.y, 0), num(k.z, 0)], Y = [0, 1, 0];
    var m = new Malha(), mb = new Malha(), mg = new Malha(), mA = new Malha(), mF = new Malha(), mP = new Malha(), H = alt, rb = diam / 2, rf = Math.max(rb + 4, (topo || diam) / 2 + 2), hf = PORTA_GRELHA_MM;
    /* corpo: fundo levemente menor (a caixa é injetada com saída de molde) — na cota da tubulação (corpoPeca); o.semDescer = o
       desenho de antes (o controle negativo do teste) */
    var CP = o.semDescer ? null : corpoPeca(k, ligados), desce = CP ? CP.desce : 0;
    var base = sub(C, [0, H * MM + desce, 0]);
    var topoG = sub(C, [0, H * MM, 0]);   /* a base de referência do PORTA-GRELHA e da grelha: ficam no piso */
    /* PARIDADE VISUAL (18/10/2026, bancada contra o modelo do fabricante): a caixa sifonada tem o PORTA-GRELHA
       QUADRADO (a planta já a desenha quadrada) e a grelha de FENDAS paralelas; o ralo tem o corpo CÔNICO (afina para
       a saída) e a grelha redonda de fendas. Antes: corpo cilíndrico e disco de frisos concêntricos nos dois. */
    var ehCx = k.peca === "caixa_sifonada", rot = num(k.rotY, 0), eX = [Math.cos(rot), 0, -Math.sin(rot)], eZ = [Math.sin(rot), 0, Math.cos(rot)];
    var rFundo = ehCx ? rb * 0.94 : rb * 0.78;
    if (ehCx && diam >= 240) {
      /* DN 250 = "com Tampa": tampa cega redonda, sem grelha (foto do catálogo Tigre p.28; 26/12/2026 — saía com grelha quadrada) */
      varrer(m, reta(base, Y), escala([[0, 0], [0, rFundo], [4, rb * 0.97], [H - hf, rb], [H - hf, 0]]), seg, false);
      varrer(m, reta(topoG, Y), escala([[H - hf, 0], [H - hf, rb + 3], [H - 2, rb + 3], [H, rb + 1], [H, 0]]), Math.max(seg, o.lod === "longe" ? seg : 32), false);
    } else if (ehCx) {
      varrer(m, reta(base, Y), escala([[0, 0], [0, rFundo], [4, rb * 0.97], [H - hf, rb], [H - hf, 0]]), seg, false);
      var Lq = rf;   /* meio lado do porta-grelha */
      caixaM(m, add(topoG, [0, (H - hf / 2 - 0.75) * MM, 0]), [eX, Y, eZ], [Lq * MM, (hf / 2 - 0.75) * MM, Lq * MM]);
      grelhaFendas(mg, mF, add(topoG, [0, (H - 1.5) * MM, 0]), eX, eZ, Lq - 7, null, o.lod);
    } else {
      varrer(m, reta(base, Y), escala([[0, 0], [0, rFundo], [4, rFundo + (rb - rFundo) * 4 / Math.max(8, H - hf)], [H - hf, rb]].concat(desce > 0 ? [[H - hf, 0]] : [[H - hf, rf], [H - 1, rf], [H, rf - 1], [H, rf - 7], [H - 5, rf - 7], [H - 5, 0]])), seg, false);
      if (desce > 0) varrer(m, reta(topoG, Y), escala([[H - hf, rb], [H - hf, rf], [H - 1, rf], [H, rf - 1], [H, rf - 7], [H - 5, rf - 7], [H - 5, rb * 0.9]]), seg, false);
      grelhaFendas(mg, mF, add(topoG, [0, (H - 5) * MM, 0]), eX, eZ, rf - 7.5, rf - 7.5, o.lod);
    }
    /* o PROLONGADOR: tubo do diâmetro da caixa (parede de 2 mm, desenho) do topo do corpo baixado até o porta-grelha no piso */
    if (desce > 0) {
      var eP = 2, y0P = (H - hf) * MM;
      varrer(mP, reta(add(base, [0, y0P, 0]), Y), escala([[0, rb - eP], [0, rb + 0.5], [desce / MM, rb + 0.5], [desce / MM, rb - eP]]), seg, true);
    }
    /* bocas: as ligadas na direção do tubo; as que faltam, fechadas */
    var portas = [], usadas = [], bocasLig = [];
    var lig = (ligados || []).map(function (l) { return l; });
    var cs = cotasConexao(mat, "luva", dnS), ce = cotasConexao(mat, "luva", dnE);
    /* org = [x, z] do ponto da boca no mundo (o CONECTOR da família: boca fora do raio ou na diagonal) e livre = sem a trava de altura: o desenho da FAMÍLIA vai exatamente onde o conector está,
       com qualquer valor dos parâmetros (18/12/2026: antes a boca era presa à faixa do corpo e ficava nas cotas fixas da tabela, longe do conector que o parâmetro movia). O eixo começa rb antes do ponto,
       como se viesse do centro do corpo — assim o comprimento da bolsa é o mesmo da boca radial. */
    function bocaRadial(dir, h, c, fechada, org, livre, bolsa) {
      var dh = nrmz([dir[0], 0, dir[2]]); if (len(dh) < 0.5) return null;
      var y0 = livre ? h : Math.max(c.od / 2 + 2, Math.min(H - hf - c.od / 2 - (fechada ? 2 : 0), h));   /* a boca LIGADA vai até a borda do corpo (a saída da ficha fica a meio diâmetro do topo) */
      var C0 = add(base, [0, y0 * MM, 0]), Lb = rb + c.pb + 8;
      if (org) C0 = [org[0] - dh[0] * rb * MM, C0[1], org[1] - dh[2] * rb * MM];
      var pf = [[0, 0], [0, raioCorpo(c)], [Lb - c.pb - transicao(c), raioCorpo(c)]], q = [];
      /* entrada LIVRE (rodada 3, 18/10/2026): tubinho liso e curto, ABERTO, com a borda na boca, como a peça de verdade;
         antes era um toco maciço de 10 lados que lia como octógono grande */
      if (fechada) { var rcF = c.de / 2 + Math.max(1.2, c.e), riF = c.de / 2 - Math.max(0.6, c.e * 0.5), Lf = rb + Math.max(10, 0.4 * c.de); Lb = Lf;
        pf = [[Lf - 9, 0], [Lf - 9, riF], [Lf, riF], [Lf, rcF + 0.9], [Lf - 1.6, rcF + 0.9], [Lf - 2.2, rcF], [rb * 0.5, rcF], [rb * 0.5, 0]].reverse();
        /* a SAÍDA é uma bolsa: o aro largo da foto do catálogo, na mesma face (não muda onde o tubo liga) */
        if (bolsa && Lf - 10 > rb) pf = [[Lf - 9, 0], [Lf - 9, riF], [Lf, riF], [Lf, rcF + 3.2], [Lf - 7, rcF + 3.2], [Lf - 8.5, rcF], [rb * 0.5, rcF], [rb * 0.5, 0]].reverse(); }
      else { boca(q, Lb, -1, c); q.reverse(); pf = pf.concat(q); }
      var camR = reta(C0, dh);
      varrer(mb, camR, escala(pf), o.lod === "longe" ? 8 : 24, false);
      if (!fechada) anelBorracha(mA, camR, Lb, -1, c, 14);
      return { face: Lb, y: y0, dir: dh };
    }
    lig.forEach(function (l, ix) {
      var d = pv(l.dir), vertical = Math.abs(d[1]) > 0.9, c = l.dn >= dnS - 0.5 && !usadas.some(function (u) { return u === "s"; }) && (l.saida || ix === 0 && lig.length === 1) ? cs : (Math.abs(l.dn - dnS) < 0.5 ? cs : ce);
      if (vertical) {   /* tubo pelo fundo: saída para baixo; por cima: passa pela grelha (traçado), nada a desenhar */
        if (d[1] < 0) { varrer(mb, reta(base, [0, -1, 0]), escala([[0, 0], [0, raioCorpo(c)], [c.pb, raioCorpo(c)]].concat((function () { var q = []; boca(q, c.pb + 8, -1, c); q.reverse(); return q; })())), Math.max(10, seg - 8), false); portas.push({ trecho: l.trecho, lado: l.lado, recuoAbs: add(base, [0, -(8) * MM, 0]) }); }
        return;
      }
      var pt0 = pv(l.ponto), h = (pt0[1] - base[1]) / MM;
      var b = bocaRadial(d, h, c, false); if (!b) return;
      /* a boca desenhada × a ponta do tubo: o teste da prioridade de 21/10 confere que a boca fica NA cota do tubo (não puxada para o corpo) */
      bocasLig.push({ trecho: l.trecho, yTubo: pt0[1], yBoca: Math.round((base[1] + b.y * MM) * 10000) / 10000 });
      usadas.push(c === cs ? "s" : "e");
      /* a ponta do tubo vai até o fundo da bolsa: distância horizontal (b.face − pb) do eixo da caixa */
      portas.push({ trecho: l.trecho, lado: l.lado, raio: (b.face - c.pb) * MM, centro: C });
    });
    var nLivres = Math.max(0, nE - usadas.filter(function (u) { return u === "e"; }).length);
    var temSaida = usadas.indexOf("s") >= 0 || (lig.some(function (l) { return pv(l.dir)[1] < -0.9; }));
    /* as entradas livres em VOLTA do corpo, em passos iguais a partir da saída (o desenho da caixa de 7 entradas) */
    var angs = [], angS = 0, lS = lig.filter(function (l) { return Math.abs(pv(l.dir)[1]) < 0.9; })[0];
    if (lS) angS = Math.atan2(pv(lS.dir)[2], pv(lS.dir)[0]);
    for (var a = 0; a < nLivres; a++) angs.push(angS + 2 * Math.PI * (a + 1) / (nLivres + 1));
    /* FAMÍLIA DA FICHA (16/11/2026, print do Rogério: o tubo terminava no ar ao lado da boca): as entradas livres ficam onde o motor de bocas (js/hidbocas.js — a MESMA
       posição dos conectores da família) as põe — ângulo e altura —, não em passos iguais; o.entradasFicha = [{ dir:[x,0,z], y (m, relativo ao ponto da peça) }] */
    /* BOCAS DA FAMÍLIA (18/12/2026): a lista vem dos CONECTORES (posição, direção, DN): cada boca é desenhada no ponto e na direção do conector, na altura dele (sem a trava do corpo) e com o DN dele.
       o.bocasFicha = [{ pos:[x,y,z] (m, relativo ao ponto da peça), dir:[x,0,z], dn }] */
    /* ⚠ SÓ as bocas cuja bolsa cabe no corpo vêm em bocasFicha (js/hidlouca.js): as entradas que ficam de fora seguem o desenho de antes (entradasFicha / passos iguais) e a saída também */
    var bFE = o.bocasFicha && o.bocasFicha.some(function (e) { return e.papel === "entrada"; }), bFS = o.bocasFicha && o.bocasFicha.some(function (e) { return e.papel === "saida"; });
    if (o.bocasFicha) o.bocasFicha.forEach(function (e) {
      var cb; try { cb = cotasConexao(mat, "luva", e.dn > 0 ? e.dn : dnE); } catch (eC) { cb = null; }
      bocaRadial(pv(e.dir), (num(k.y, 0) + e.pos[1] - base[1]) / MM, cb || ce, true, [C[0] + e.pos[0], C[2] + e.pos[2]], true, e.papel === "saida");
    });
    if (o.entradasFicha && o.entradasFicha.length) { if (!bFE) o.entradasFicha.forEach(function (e) { bocaRadial(pv(e.dir), (num(k.y, 0) + e.y - base[1]) / MM, ce, true); }); }
    else if (!bFE) angs.forEach(function (an) { bocaRadial([Math.cos(an), 0, Math.sin(an)], H - hf - ce.od / 2 - 6, ce, true); });
    if (!temSaida && k.peca === "caixa_sifonada" && !bFS) bocaRadial([1, 0, 0], hS || H * 0.5, cs, true, null, false, true);
    if (hS == null) aConf = true;
    var partesP = [cascaSaida(m), cascaSaida(mb), cascaSaida(mg, "grelha")]; if (mA.idx.length) partesP.push(cascaSaida(mA, "anel"));
    /* O SIFÃO POR DENTRO (14/11/2026 — o Rogério: "a sifonada tem um sifão dentro, tem que ter tudo"): o COPO do sifão pendurado sob a grelha,
       mergulhado abaixo da geratriz de cima da saída (o fecho hídrico: o ar do esgoto não sobe), e o anel de apoio dele. Fica dentro do corpo:
       aparece no corte e no modo translúcido. Proporção do desenho da ficha (copo Ø ≈ metade do corpo) — aConferir. */
    if (ehCx) {
      /* ⚠ 28/12/2026 (o corte do detalhe mostrou): o copo ficava na altura de catálogo quando o corpo descia com o prolongador — solto lá em cima, sem tocar a água — e, mesmo sem descer,
         a borda dele ficava ACIMA da geratriz de baixo da saída, onde a água para: fecho hídrico nenhum. O copo é do CORPO (desce com ele) e a borda entra na água */
      var mS = new Malha(), yCopo1 = H - hf - 2, yCopo0 = hS != null ? Math.max(H * 0.12, (hS - dnS / 2) * 0.6) : H * 0.25, rCo = rb * 0.55;   // hid:ok forma do copo (desenho da ficha)
      varrer(mS, reta(add(base, [0, yCopo0 * MM, 0]), Y), escala([[0, rCo - 1.6], [0, rCo], [yCopo1 - yCopo0, rCo], [yCopo1 - yCopo0, rCo - 1.6]]), seg, true);
      varrer(mS, reta(add(base, [0, (yCopo1 - 2) * MM, 0]), Y), escala([[0, rCo], [0, rb * 0.92], [2, rb * 0.92], [2, rCo]]), seg, true);   /* o anel de apoio do copo */
      partesP.push(cascaSaida(mS, "sifao"));
    }
    if (mF.idx.length) partesP.push(cascaSaida(mF, "fenda"));
    if (mP.idx.length) partesP.push(cascaSaida(mP, "prolongador"));
    return { partes: partesP, portas: portas, aConferir: aConf, fontes: fontes, cotas: { alt: alt, diam: diam, dnSaida: dnS, dnEntrada: dnE, entradas: nE, hSaida: hS }, corpo: CP, bocas: bocasLig };
  }
  /* caixa (paralelepípedo) FECHADA: centro, eixos [ex, ey, ez] (destros, unitários), meias medidas (m) */
  function caixaM(m, C, ax, hs) {
    m.abrir();
    for (var i = 0; i < 3; i++) for (var sgn = -1; sgn <= 1; sgn += 2) {
      var j = (i + 1) % 3, kk = (i + 2) % 3, n = mul(ax[i], sgn), Fc = add(C, mul(n, hs[i])), q = [];
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (ab) { q.push(m.v(add(add(Fc, mul(ax[j], ab[0] * hs[j])), mul(ax[kk], ab[1] * hs[kk])), n)); });
      if (sgn > 0) { m.t(q[0], q[1], q[2]); m.t(q[0], q[2], q[3]); } else { m.t(q[0], q[2], q[1]); m.t(q[0], q[3], q[2]); }
    }
    m.fechar();
  }
  /* a GRELHA DE FENDAS: placa fina com barras paralelas por cima (as fendas são o vão entre elas); meia (mm) = meio lado
     da quadrada, ou raio da redonda (raio != null: as barras são cortadas no círculo). F = centro da face de baixo. */
  function grelhaFendas(mg, mF, F, eX, eZ, meia, raio, lod) {
    /* RODADA 3: as FENDAS CURVAS da grelha da peça de verdade (o "S" alongado e inclinado, em fila): a placa e, por cima,
       cada fenda como uma faixa escura em curva (8 trechos), cortada no círculo na grelha redonda. Proporção declarada. */
    var Y = [0, 1, 0], nb = lod === "longe" ? 5 : 9, passo = 2 * meia / (nb + 0.6), wf = Math.max(1.4, passo * 0.24), amp = passo * 0.26;
    if (raio != null) varrer(mg, reta(F, Y), escala([[0, 0], [0, raio], [1.2, raio], [1.2, 0]]), lod === "longe" ? 12 : 32, false);
    else caixaM(mg, add(F, [0, 0.6 * MM, 0]), [eX, Y, eZ], [meia * MM, 0.6 * MM, meia * MM]);
    var nT = lod === "longe" ? 4 : 8;
    for (var b = 0; b < nb; b++) {
      var x0 = -meia + passo * (0.8 + b), hz = raio != null ? Math.sqrt(Math.max(0, raio * raio - x0 * x0)) - 4 : meia - 4;
      if (hz < 4) continue;
      var pts = [];
      for (var k = 0; k <= nT; k++) { var t = -1 + 2 * k / nT; pts.push([x0 + amp * Math.sin(Math.PI * t * 0.85) + 0.25 * passo * t, t * hz * 0.86]); }
      for (var q = 0; q < nT; q++) {
        var a2 = pts[q], b2 = pts[q + 1], dx = b2[0] - a2[0], dz = b2[1] - a2[1], Ls = Math.sqrt(dx * dx + dz * dz); if (Ls < 0.2) continue;
        var ex = nrmz(add(mul(eX, dx / Ls), mul(eZ, dz / Ls))), ez = nrmz(cross(ex, Y)), mid = add(add(F, mul(eX, (a2[0] + b2[0]) / 2 * MM)), mul(eZ, (a2[1] + b2[1]) / 2 * MM));
        caixaM(mF, add(mid, [0, 1.35 * MM, 0]), [ex, Y, ez], [(Ls / 2 + wf * 0.3) * MM, 0.18 * MM, wf / 2 * MM]);
      }
    }
  }
  /* a grelha: disco de baixo para cima, a face de cima com FENDAS concêntricas (frisos de 1,2 mm) — de fora para o eixo */
  function perfilGrelha(gR, H, nfr) {
    var top = H - 2.2, fundo = H - 4.6, p = [[fundo, 0], [fundo, gR], [top, gR]];
    for (var i = nfr; i >= 1; i--) {
      var r1 = gR * i / nfr, r0 = gR * (i - 0.45) / nfr;
      if (i < nfr) p.push([top, r1]);
      p.push([top - 1.2, r1 - 0.4], [top - 1.2, r0 + 0.4], [top, r0]);
    }
    p.push([top, 0]);
    return p;
  }

  /* ========================================================== REGISTRO
   * a = acessório do biminst (centro, dir, comprimento face a face, dn, variante, material).
   * ⚠ Só o face a face vem da família (os conectores dela). Corpo, castelo, canopla e volante são
   *   PROPORÇÃO DECLARADA (aConferir): as fichas de metais não estão transcritas com cotas.
   * frente = para onde o castelo aponta (sai da parede). Sem ela: tubo horizontal → horizontal, perpendicular
   *   ao tubo; tubo vertical → +Z. */

  /* ======================================================== REGISTRO PELA MEDIDA DA FAMÍLIA
   * (pedido da coordenação, 18/10/2026: "cada tipo com a referência certa") — esfera de PVC soldável (aparente), gaveta
   * bruto de latão e pressão com acabamento (embutido) pela família do fabricante da biblioteca do escritório, só os
   * números (dados-fonte/hidro/geometria/produto-registros.json): o CORPO é a revolução do perfil medido no eixo do tubo,
   * o CASTELO a revolução no eixo da haste, os SEXTAVADOS prismas de 6 lados com o canto e a fase medidos e a PLACA
   * (borboleta, chave) o contorno medido extrudado na espessura. O meio dos conectores fica no centro do registro. */
  function triangularPoligono(P) {   /* ear clipping, P = [[u,w]…] no sentido anti-horário → índices */
    var idx = P.map(function (_, i) { return i; }), out = [], g = 0;
    function cruz(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    function dentro(p, a, b, c) { return cruz(a, b, p) >= 0 && cruz(b, c, p) >= 0 && cruz(c, a, p) >= 0; }
    while (idx.length > 3 && g++ < 20000) {
      var cortou = false;
      for (var i = 0; i < idx.length; i++) {
        var ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length], A = P[ia], B = P[ib], C = P[ic];
        if (cruz(A, B, C) <= 1e-12) continue;
        var ok = true; for (var j = 0; j < idx.length && ok; j++) { var k = idx[j]; if (k !== ia && k !== ib && k !== ic && dentro(P[k], A, B, C)) ok = false; }
        if (!ok) continue;
        out.push([ia, ib, ic]); idx.splice(i, 1); cortou = true; break;
      }
      if (!cortou) break;
    }
    if (idx.length === 3) out.push([idx[0], idx[1], idx[2]]);
    return out;
  }
  /* prisma reto: o polígono (pontos 3D na base, em ordem) extrudado pelo vetor e; faces com normal própria (aresta viva) */
  function prismaPoligono(m, base, e, P2, topoX) {
    var n = base.length; if (n < 3) return;
    var tris = triangularPoligono(P2), topo = topoX || base.map(function (q) { return add(q, e); });
    var nE = nrmz(e), nb = mul(nE, -1);
    m.abrir();
    tris.forEach(function (t) {   /* a base olha para −e, o topo para +e */
      var a = m.v(base[t[0]], nb), b = m.v(base[t[1]], nb), c = m.v(base[t[2]], nb); m.t(a, c, b);
      var a2 = m.v(topo[t[0]], nE), b2 = m.v(topo[t[1]], nE), c2 = m.v(topo[t[2]], nE); m.t(a2, b2, c2);
    });
    for (var i = 0; i < n; i++) {
      var j = (i + 1) % n, A = base[i], B = base[j], nl = nrmz(cross(sub(B, A), nE));
      var q0 = m.v(A, nl), q1 = m.v(B, nl), q2 = m.v(topo[j], nl), q3 = m.v(topo[i], nl);
      m.t(q0, q1, q2); m.t(q0, q2, q3);
    }
    m.fechar();
  }
  function registroProduto(a, o, C, d, fr) {
    var PR = produto(), D = PR && PR.registros && PR.registros[a.acessorio + ":" + a.variante], rg = D && D[String(a.dn)];
    /* FAMÍLIAS REAIS (07/11/2026): o registro de PRESSÃO BRUTO (só a base de latão, sem o acabamento) — o corpo é o da família
       medida do registro de pressão; o castelo é o da BASE medida (a do registro de gaveta bruto: porca sextavada, pescoço e
       haste), com o topo na altura da ficha da base Deca de pressão (Catálogo Geral Deca 2013, pág. 404: 100 mm do fundo do
       corpo ao topo da haste, corpo ø 42). Antes saía a forma de reserva (volante de roda). */
    if (!rg && PR && PR.registros && a.acessorio === "registro_pressao" && a.variante === "bruto" && !/^(aco|inox|cobre)/.test(a.material || "")) {   /* no aço/industrial segue a válvula de volante de roda */
      var rgP = (PR.registros["registro_pressao:acabamento"] || {})[String(a.dn)], rgG = (PR.registros["registro_gaveta:bruto"] || {})[String(a.dn)];
      var fP = (((dados().pecas || {}).registro || {}).registro_pressao || {})[String(a.dn)];
      if (rgP && rgG && fP && fP.altura && fP.corpo && rgG.castelo && rgG.castelo.ext && rgP.castelo && rgP.castelo.ext) {
        var eG = rgG.castelo.ext, g0 = eG[0][0], g1 = eG[eG.length - 1][0], p0 = rgP.castelo.ext[0][0], alvo = fP.altura - fP.corpo / 2, kS = (alvo - p0) / (g1 - g0);
        rg = {}; Object.keys(rgP).forEach(function (k) { rg[k] = rgP[k]; });
        rg.castelo = { xc: rgP.castelo.xc, zc: rgP.castelo.zc, ext: eG.map(function (q) { return [Math.round((p0 + (q[0] - g0) * kS) * 100) / 100, q[1]]; }), hex: [] };
        rg.tipo = (rgP.tipo || "") + " — base sem acabamento"; rg.baseDe = "castelo da base medida (" + rgG.familia + ") no topo da ficha Deca de pressão (" + fP.altura + " mm)";
      }
    }
    if (!rg) return null;
    var zz = cross(d, fr), segs = o.lod === "longe" ? 10 : 32, xm = rg.conectores.length >= 2 ? (rg.conectores[0].x + rg.conectores[1].x) / 2 : 0;
    function W(x, y, z) { return add(C, add(mul(d, (x - xm) * MM), add(mul(fr, y * MM), mul(zz, z * MM)))); }
    var mc = new Malha(), mk = new Malha(), mp = new Malha();
    function revol(m, ext, origem, eixo) {
      if (!ext || ext.length < 2) return;
      var s0 = ext[0][0], L = ext[ext.length - 1][0] - s0, pf = [[0, 0]].concat(ext.map(function (q) { return [q[0] - s0, q[1]]; })).concat([[L, 0]]);
      varrer(m, reta(origem(s0), eixo), escala(pf), segs, false);
    }
    function hexes(m, lista, ponto, eu, ew, eixo) {
      (lista || []).forEach(function (h) {
        var f0 = h.fase * Math.PI / 180, base = [], P2 = [];
        for (var k = 0; k < 6; k++) { var an = f0 + k * Math.PI / 3, cu = Math.cos(an) * h.rc, cw = Math.sin(an) * h.rc; P2.push([cu, cw]); base.push(add(ponto(h.s0), add(mul(eu, cu * MM), mul(ew, cw * MM)))); }
        /* o sentido dos pontos pede a base girando em volta de +eixo (eu × ew = eixo) */
        if (dot(cross(eu, ew), eixo) < 0) { base.reverse(); P2.reverse(); }
        prismaPoligono(m, base, mul(eixo, (h.s1 - h.s0) * MM), P2);
      });
    }
    /* corpo: eixo x (o do tubo); fase medida em volta de x a partir de y (u = y, w = z) */
    var pC = function (s) { return W(s, 0, 0); };
    revol(mc, rg.corpo.ext, pC, d); hexes(mc, rg.corpo.hex, pC, fr, zz, d);
    /* castelo: eixo da haste (+y) em (xc, zc); fase em volta de y a partir de z (u = z, w = x) */
    var cs = rg.castelo || {}, pK = function (s) { return W(cs.xc || 0, s, cs.zc || 0); };
    var mCast = /acabamento/.test(a.variante) ? mk : mc;
    /* LOTE 3-5 (13/11/2026, prints do Rogério img 9/10): no ACABAMENTO a família medida termina num CILINDRO liso Ø41 (o "volante" simplificado
       do objeto BIM) e traz placas de contorno quebrado (a grade escura no print). O acabamento real (Docol/Deca, linha de pressão 3/4") é a
       canopla cônica (já no perfil medido, Ø74) + o VOLANTE de 6 gomos com a tampa abaulada. Fica o perfil medido ATÉ a canopla (topo da base
       + canopla, as cotas da família) e o volante vem por cima, no mesmo comprimento total (até o topo medido da haste). */
    var extCast = cs.ext, volante = null;
    if (/acabamento/.test(a.variante) && cs.ext && cs.ext.length > 4) {
      var iV = -1; for (var iq = 1; iq < cs.ext.length; iq++) if (cs.ext[iq][1] > cs.ext[iq - 1][1] + 4 && cs.ext[iq][0] > (cs.ext[0][0] + cs.ext[cs.ext.length - 1][0]) / 2) { iV = iq; break; }
      if (iV > 0) { volante = { s0: cs.ext[iV][0], s1: cs.ext[cs.ext.length - 1][0], r: Math.max(cs.ext[iV][1], 16) }; extCast = cs.ext.slice(0, iV).concat([[cs.ext[iV][0], cs.ext[iV - 1][1] * 0.6]]); }
    }
    revol(mCast, extCast, pK, fr); hexes(mCast, cs.hex, pK, zz, d, fr);
    var mb = new Malha();
    if (volante) {
      /* CRUZETA cromada (img 9/10 do Rogério: acabamento Docol/Deca de pressão): cubo central, 4 alavancas com a ponta abaulada e o BOTÃO
         indicador azul no centro. Ocupa o mesmo comprimento medido do "volante" da família (do topo da canopla ao topo da haste). */
      var V0 = volante.s0, V1 = volante.s1, Lv = V1 - V0, rCub = Math.max(volante.r * 0.62, 11), rBr = Math.max(volante.r * 1.55, 30), eBr = 5.5;
      varrer(mk, reta(pK(V0), fr), escala([[0, 0], [0, rCub * 0.8], [Lv * 0.15, rCub], [Lv * 0.78, rCub], [Lv * 0.9, rCub * 0.86], [Lv * 0.9, 0]]), segs, false);   /* cubo */
      var w1 = zz, w2 = d;
      [0, 1, 2, 3].forEach(function (k) {
        var an = Math.PI / 4 + k * Math.PI / 2, u = add(mul(w1, Math.cos(an)), mul(w2, Math.sin(an))), base = pK(V0 + Lv * 0.5);
        varrer(mk, reta(base, u), escala([[0, 0], [0, eBr], [rBr * 0.82, eBr * 1.15], [rBr * 0.93, eBr * 1.05], [rBr, eBr * 0.55], [rBr, 0]]), o.lod === "longe" ? 8 : 14, false);   /* alavanca */
      });
      varrer(mb, reta(pK(V0 + Lv * 0.9), fr), escala([[0, 0], [0, rCub * 0.7], [Lv * 0.06, rCub * 0.66], [Lv * 0.1, rCub * 0.4], [Lv * 0.1, 0]]), segs, false);   /* botão indicador */
    }
    /* placa (borboleta / chave): o contorno no plano (u, w) e a espessura no eixo da placa */
    (volante ? [] : (rg.placas || [])).forEach(function (pl) {   /* acabamento: as placas de contorno quebrado da família medida saem (ver acima) */
      if (!pl.contorno || pl.contorno.length < 3) return;
      var ax = pl.eixo, EIX = [d, fr, zz], ua = (ax + 1) % 3, wa = (ax + 2) % 3, P2 = pl.contorno.map(function (q) { return [q[0], q[1]]; });
      var area = 0; for (var i = 0; i < P2.length; i++) { var j = (i + 1) % P2.length; area += P2[i][0] * P2[j][1] - P2[j][0] * P2[i][1]; }
      if (area < 0) P2.reverse();
      /* a espessura por ponto (q[2]..q[3]: a borboleta afina para a ponta); sem ela, a da placa */
      var Q = pl.contorno.map(function (q) { return q; }); if (area < 0) Q.reverse();
      var ponto = function (q, lado) { var c3 = [0, 0, 0]; c3[ax] = q.length > 3 ? q[lado ? 3 : 2] : (lado ? pl.e1 : pl.e0); c3[ua] = q[0]; c3[wa] = q[1]; return W(c3[0], c3[1], c3[2]); };
      var base = Q.map(function (q) { return ponto(q, 0); }), topo = Q.map(function (q) { return ponto(q, 1); });
      if (dot(cross(EIX[ua], EIX[wa]), EIX[ax]) < 0) { base.reverse(); topo.reverse(); P2.reverse(); }
      prismaPoligono(mp, base, mul(EIX[ax], (pl.e1 - pl.e0) * MM), P2, topo);
    });
    var latao = /bruto|acabamento/.test(a.variante), partes = [cascaSaida(mc, latao ? "latao" : "corpo")];
    if (mk.idx.length) partes.push(cascaSaida(mk, "cromado"));
    if (mp.idx.length) partes.push(cascaSaida(mp, latao ? "latao" : (a.acessorio === "registro_esfera" ? "alavanca" : "corpo")));   /* a borboleta do registro de esfera tem cor própria, nunca a do tubo */
    if (mb.idx.length) partes.push(cascaSaida(mb, "azul"));
    var Lc = rg.conectores.length >= 2 ? Math.abs(rg.conectores[1].x - rg.conectores[0].x) : 0;
    /* as cotas da peça MEDIDA (corpo = o maior diâmetro no meio; altura = do fundo do corpo ao topo) e, onde a ficha da base
       cota diferente, a divergência registrada (decisão da coordenação: vale a família, que é o produto) */
    var rMeio = 0; (rg.corpo.ext || []).forEach(function (q) { if (Math.abs(q[0] - xm) <= 20) rMeio = Math.max(rMeio, q[1]); });
    var topo = (cs.ext && cs.ext.length) ? cs.ext[cs.ext.length - 1][0] : rMeio;
    (rg.placas || []).forEach(function (pl) { (pl.contorno || []).forEach(function (q) { var yv = pl.eixo === 1 ? (q.length > 3 ? q[3] : pl.e1) : ((pl.eixo + 1) % 3 === 1 ? q[0] : q[1]); if (yv > topo) topo = yv; }); });   /* a borboleta/chave pode passar da haste */
    var cot = { origem: "produto (família medida)", familia: rg.familia, tipo: rg.tipo, faceAFace: Lc, corpo: Math.round(2 * rMeio * 10) / 10, altura: Math.round((topo + rMeio) * 10) / 10, topoHaste: Math.round(topo * 10) / 10, aConferir: false };
    var tabF = ((dados().pecas || {}).registro || {})[a.acessorio === "registro_pressao" ? "registro_pressao" : "registro_gaveta"] || {}, f0 = tabF[String(a.dn)];
    if (f0 && a.acessorio !== "registro_esfera") {
      var dv = [];
      if (f0.corpo && Math.abs(f0.corpo - cot.corpo) >= 0.5) dv.push("corpo ø" + cot.corpo + " (família) × ø" + f0.corpo + " (ficha)");
      if (f0.altura && Math.abs(f0.altura - cot.altura) >= 0.5) dv.push("altura " + cot.altura + " (família) × " + f0.altura + " mm (ficha)");
      if (dv.length) cot.divergencia = dv.join("; ");
    }
    return { partes: partes, frente: fr, aConferir: false, comprimento: Lc * MM, cotas: cot, medida: true };
  }
  /* o MONOBLOCO no lugar: a malha da ficha girada para o tubo. ⚠ o face a face da REDE (a.comprimento) manda onde o tubo termina e não muda aqui: quando ele é maior que a peça
     (tubo cortado antes da bolsa), dois tocos de tubo fecham o vão, senão o registro ficava solto no ar */
  function registroMonobloco(a, o, C, d, fr) {
    var F = dep("HidPecaFoto", "./hidpecafoto.js"), dn = num(a.dn, 25); if (!F) return null;
    var r = F.monobloco(a.variante === "soldavel" ? "soldavel" : "borboleta", dn, { lod: o.lod, detalhe: o.detalhe }); if (!r) return null;
    var Z = cross(d, fr), partes = r.partes.map(function (p) { var co = p.papel === "corpoRegistro"; return { papel: co ? "corpo" : p.papel, acab: co ? "corpoRegistro" : p.papel, malha: F.por(p.malha, C, d, fr, Z) }; });
    var h = num(a.comprimento, 0) / 2, face = r.cotas.A / 2 * MM;
    if (!a.base && h > face + 0.0005) [1, -1].forEach(function (sg) {
      var m = new Malha(), g = r.medidas, e = Math.max(1.5, dn * 0.06), x0 = face - g.pb * MM * 0.9;
      varrer(m, reta(add(C, mul(d, sg * x0)), mul(d, sg)), [[0, dn / 2 * MM], [h - x0, dn / 2 * MM], [h - x0, (dn / 2 - e) * MM], [0, (dn / 2 - e) * MM]], o.lod === "longe" ? 8 : 20, true);
      partes.push(cascaSaida(m));
    });
    return { partes: partes, frente: fr, aConferir: !!r.cotas.aConferir, comprimento: r.cotas.A * MM, cotas: r.cotas };
  }
  function registro(a, o) {
    o = o || {};
    var C = pv(a.centro), d = nrmz(pv(a.dir)), Lff = num(a.comprimento, 0.06) / MM, de = cotasTubo(a.material || "pvc_soldavel", a.dn).de;
    var fr = o.frente ? nrmz(pv(o.frente)) : null;
    if (!fr || Math.abs(dot(fr, d)) > 0.5) fr = Math.abs(d[1]) > 0.9 ? [0, 0, 1] : nrmz(cross([0, 1, 0], d));
    fr = nrmz(sub(fr, mul(d, dot(fr, d))));
    /* a peça MEDIDA na família do fabricante, quando há (esfera de PVC, gaveta bruto, pressão com acabamento) */
    /* ⚠ REGISTRO DE GAVETA BRUTO (14/11/2026 — o Rogério, foto do ícone: "o registro de gaveta não é assim, está muito amador"): a família
       medida saía com o castelo num CONE CROMADO liso (cara de canopla de acabamento) numa peça que é só a BASE de latão. Agora é a base
       como se compra: corpo de latão com as duas pontas SEXTAVADAS roscadas (fêmea, com a rosca à vista na boca), o bojo da gaveta, o
       castelo com a PORCA sextavada grande, o pescoço roscado com os filetes, a porca do engaxetamento e a HASTE com a ponta quadrada
       (onde entra o acabamento). Cotas da ficha da base (corpo e altura) quando há; o resto em proporção declarada (aConferir). */
    /* REGISTRO DE ESFERA (16/11/2026, print do Rogério: "saiu como disco com pino no meio do tubo"): qualquer esfera (soldável, roscável, borboleta; qualquer DN) tem a forma do
       produto — corpo, porcas de união, bolsas e a BORBOLETA vermelha. Com a família medida (DN 20, 25, 32, 60) vale a medida; nos outros DN a forma paramétrica, a conferir. */
    /* 27/12/2026 (o Rogério: "o registro também, tem que colocar igual tá no catálogo"): a esfera de PVC é o MONOBLOCO da foto e da ficha (js/hidpecafoto.js), em todo DN; a forma com
       porcas de união (família medida e paramétrica) fica só como reserva de quem abre sem aquele módulo. */
    if (a.acessorio === "registro_esfera" && !/^(aco|inox|cobre)/.test(a.material || "")) { var rE = o.semProduto ? null : registroMonobloco(a, o, C, d, fr) || registroProduto(a, o, C, d, fr); return rE || registroEsfera(a, o, C, d, fr, de); }
    if (a.acessorio === "registro_gaveta" && a.variante === "bruto" && !a.base && !o.semProduto && !/^(aco|inox|cobre)/.test(a.material || "")) return registroGavetaVolante(a, o, C, d, fr, de);
    if ((a.acessorio === "registro_gaveta" || a.acessorio === "registro_pressao") && a.variante === "bruto" && !o.semProduto && !/^(aco|inox|cobre)/.test(a.material || ""))
      return registroDocol(a.acessorio === "registro_gaveta" ? "gaveta_base" : (a.base ? "pressao_base" : "pressao_volante"), a, o, C, d, fr);
    var baseDocol = (a.acessorio === "registro_gaveta" || a.acessorio === "registro_pressao") && a.variante === "acabamento" && !o.semProduto && !/^(aco|inox|cobre)/.test(a.material || "");
    var rP = o.semProduto ? null : registroProduto(a, o, C, d, fr); if (rP) return baseDocol ? comBaseDocol(rP, a, o, C, d, fr) : rP;
    if (a.acessorio === "valvula_retencao" && a.variante !== "pvc" && !o.semProduto && !/^(aco|inox|cobre)/.test(a.material || "")) return retencaoDocol(a, o, C, d, fr);
    var latao = /latao|bronze/.test(a.varMaterial || "") || a.variante === "bruto" || a.variante === "acabamento" || a.acessorio === "registro_gaveta" || a.acessorio === "valvula_retencao";
    /* RODADA 3 da bancada (18/10/2026): no tubo PLÁSTICO (PVC soldável, CPVC, PPR) o registro é o de PVC soldável da
       referência: corpo plástico com as bolsas soldáveis nas pontas, porcas sextavadas, castelo de PVC e a haste com a
       chave chata no topo, sem volante. A válvula de gaveta de latão com volante de roda fica para o aço/industrial. */
    /* PENDÊNCIAS FINAIS (18/10/2026, coerência 3D × orçamento): o CORPO segue o TIPO escolhido, não o tubo — o registro de
       BASE DE LATÃO (bruto ou com acabamento: o embutido na parede, SINAPI de latão) sai de latão mesmo no tubo de PVC, com o
       acabamento cromado por cima; o de PVC (esfera/pressão soldável, gaveta de PVC opcional, retenção de PVC) sai de PVC.
       Antes, todo registro no tubo plástico saía de PVC e o orçamento cobrava latão. */
    var matTubo = a.material || "pvc_soldavel", vm = a.varMaterial || ({ bruto: "latao", acabamento: "latao", bronze: "bronze", pe_crivo: "bronze" })[a.variante] || "pvc_soldavel";
    var pvcR = /^pvc/.test(vm) && !/^(aco|inox|cobre)/.test(matTubo);
    if (/^pvc/.test(vm) && /^(aco|inox|cobre)/.test(matTubo)) latao = true;   /* PVC no tubo de metal não casa (pendente no orçamento): o desenho fica o de metal */
    if (pvcR && !o.semProduto && matTubo === "pvc_soldavel" && (a.acessorio === "registro_pressao" && a.variante === "soldavel" || a.acessorio === "registro_gaveta" && a.variante === "pvc")) return registroBasetec(a, o, C, d, fr);
    if (pvcR) return registroPvc(a, o, C, d, de, matTubo);
    var seg = o.lod === "longe" ? 8 : 16, mc = new Malha(), mv = new Malha(), mk = new Malha();
    /* REGISTRO GRANDE (15/11/2026, print do Rogério: "blocos amorfos colados no tubo"): sem ficha cotada (só há DN 20 e 25), o bojo saía com
       raio 0,78 DE + 6 — no DE 50 um barril de Ø 90 que engolia o castelo e deixava a canopla de DE 25 minúscula. Agora o bojo cresce
       com 0,6 DE + 9 (DE 50: Ø 78) e o ACABAMENTO (canopla + volante) escala com ele; proporção a conferir com o catálogo do DN. */
    var rHex = de * 0.62 + 4, rBojo = Math.min(de * 0.78 + 6, de * 0.6 + 9), h = Lff / 2;
    /* RODADA 2: com a ficha do registro BASE (vista frontal cotada: corpo ø42, altura do fundo do corpo ao topo da haste
       105 na gaveta e 100 na pressão), o bojo e a altura do castelo saem dela; o resto do castelo (degraus e porca) é a
       forma do desenho, em proporção da altura cotada */
    var tab = ((dados().pecas || {}).registro || {})[a.acessorio === "registro_pressao" ? "registro_pressao" : "registro_gaveta"] || {}, rc0 = tab[String(a.dn)] || null;
    if (rc0) { rBojo = rc0.corpo / 2; rHex = Math.min(rBojo * 0.92, Math.max(de / 2 + 3, rHex)); }
    /* corpo no eixo do tubo: sextavados nas pontas, bojo no meio */
    var pfC = [[0, 0], [0, rHex * 0.82], [Math.min(h * 0.32, 10), rHex * 0.82]];
    pfC.push([Math.min(h * 0.32, 10), rBojo * 0.8], [h * 0.65, rBojo], [Lff - h * 0.65, rBojo], [Lff - Math.min(h * 0.32, 10), rBojo * 0.8], [Lff - Math.min(h * 0.32, 10), rHex * 0.82], [Lff, rHex * 0.82], [Lff, 0]);
    varrer(mc, reta(add(C, mul(d, -h * MM)), d), escala(pfC), seg, false);
    var sx = [[0, 0], [0, rHex], [Math.min(h * 0.3, 9), rHex], [Math.min(h * 0.3, 9), 0]];
    varrer(mc, reta(add(C, mul(d, -h * MM)), d), escala(sx), 6, false);
    varrer(mc, reta(add(C, mul(d, (h - Math.min(h * 0.3, 9)) * MM)), d), escala(sx), 6, false);
    /* LOTE 3-5 (13/11/2026, print do Rogério): a VÁLVULA DE RETENÇÃO saía com castelo e VOLANTE DE RODA (cara de registro de gaveta) — a retenção
       de portinhola não tem comando: é o corpo com a TAMPA (bujão sextavado) por cima, onde fica a portinhola. Proporção do desenho
       (sem ficha cotada da retenção de bronze no catálogo: a conferir). */
    if (a.acessorio === "valvula_retencao" && a.variante !== "pe_crivo") {
      var hT = rBojo + 16, rT = rBojo * 0.82, fr0 = fr;
      if (Math.abs(d[1]) < 0.9) fr = [0, 1, 0];   /* no tubo deitado a tampa fica PARA CIMA (a portinhola abre por gravidade), não para a frente */
      varrer(mc, reta(C, fr), escala([[0, 0], [0, rT * 0.9], [hT - 6, rT * 0.9], [hT - 6, 0]]), seg, false);   /* pescoço da tampa */
      varrer(mc, reta(add(C, mul(fr, (hT - 6) * MM)), fr), escala([[0, 0], [0, rT * 1.08], [7, rT * 1.08], [7, 0]]), 6, false);   /* bujão sextavado */
      varrer(mc, reta(add(C, mul(fr, (hT + 1) * MM)), fr), escala([[0, 0], [0, rT * 0.5], [2.5, rT * 0.45], [3, 0]]), seg, false);
      return { partes: [cascaSaida(mc, "latao")], frente: fr0, aConferir: true, cotas: { origem: "desenho", aConferir: "retenção de portinhola: corpo e tampa em proporção do DE (sem ficha cotada da de bronze)" } };
    }
    /* castelo (perpendicular), porca de aperto sextavada, haste */
    var hc = rc0 ? rc0.altura - rc0.corpo / 2 : de * 1.1 + 22, rc = rc0 ? rBojo * 0.8 : de * 0.42 + 6;
    if (rc0) {   /* castelo da base: pescoço, porca sextavada larga, bucha e a haste estriada até o topo cotado */
      varrer(mc, reta(C, fr), escala([[0, 0], [0, rc], [hc * 0.42, rc], [hc * 0.42, rBojo * 0.95], [hc * 0.56, rBojo * 0.95], [hc * 0.56, rc * 0.62], [hc * 0.7, rc * 0.62], [hc * 0.7, 5.5], [hc, 5.5], [hc, 0]]), seg, false);
      varrer(mc, reta(add(C, mul(fr, hc * 0.42 * MM)), fr), escala([[0, 0], [0, rBojo], [hc * 0.14, rBojo], [hc * 0.14, 0]]), 6, false);
    } else
    varrer(mc, reta(C, fr), escala([[0, 0], [0, rc], [hc * 0.55, rc], [hc * 0.55, rc * 1.18], [hc * 0.75, rc * 1.18], [hc * 0.75, rc * 0.62], [hc, rc * 0.62], [hc, 0]]), seg, false);
    var acab = a.variante === "acabamento";
    if (acab) {
      /* ACABAMENTO DocolBase: a peça da ficha (acabamentoDocol). A canopla fica onde sempre ficou nos DN com ficha da base; ela só recua quando a haste da base (cota H)
         não caberia dentro do volante — no DN 32 a 50 a canopla nascia DENTRO do corpo de latão. */
      var hCan = Math.max(hc * 0.55, hc - 32), DCb = DOCOL_REG[a.acessorio === "registro_gaveta" ? "gaveta_base" : "pressao_base"], kD = Object.keys(DCb).filter(function (q) { return +q >= a.dn - 0.5; })[0], Ab = acabamentoDe(a.dn);
      if (o.canopla > 0) hCan = o.canopla; else if (kD) hCan = Math.max(hCan, DCb[kD].H - (Ab.T - FORMA_ACAB.sobraHaste));
      acab = acabamentoDocol(C, d, fr, hCan, a.dn, o.lod);
    } else {   /* volante de roda */
      var Rv = de * 0.75 + 16, Cv = add(C, mul(fr, (hc + 4) * MM));
      toro(mv, Cv, fr, Rv * MM, 2.6 * MM, o.lod === "longe" ? 12 : 24, 8);
      var w1 = perp(fr), w2 = cross(fr, w1);
      [0, 1, 2].forEach(function (k) { var an = k * 2 * Math.PI / 3, u = add(mul(w1, Math.cos(an)), mul(w2, Math.sin(an))); varrer(mv, reta(Cv, u), escala([[0, 0], [0, 2], [Rv, 2], [Rv, 0]]), 8, false); });
      varrer(mv, reta(add(Cv, mul(fr, -6 * MM)), fr), escala([[0, 0], [0, 7], [12, 7], [12, 0]]), 12, false);
    }
    var corpoPapel = latao && !pvcR ? "latao" : "corpo";
    var partes = [cascaSaida(mc, corpoPapel)];
    /* FAMÍLIAS R2 (14/11/2026): a gravação "DOCOL" em relevo no bojo da base com acabamento DocolBase (a ficha do acabamento é Docol,
       catálogo geral pág. 44; a base de latão da linha traz a marca fundida no corpo — fotos do Rogério, img 9). Só no nível Alto. */
    var RLg = real();
    if (acab && RLg && (o.lod === "perto" || o.lod === "icone" || !o.lod)) {
      var Lb0 = Lff - 2 * h * 0.65, hAg = Math.max(4, Math.min(Lb0 * 0.9, rBojo * 0.55)), txG = "DOCOL", angG = Math.min(2.2, 0.37 * txG.length * hAg / 0.94 / rBojo);
      var fxG = RLg.faixa(C, d, fr, (rBojo + Math.max(0.3, 0.004 * rBojo)) * MM, -hAg / 2 * MM, hAg / 2 * MM, angG, 28, 1, null, true), mG = new Malha();
      mG.pos = fxG.pos; mG.nrm = fxG.nrm; mG.idx = fxG.idx; mG.uv = fxG.uv; mG.cascas = [];
      partes.push({ papel: "marca", malha: mG, texto: txG, aspecto: angG * rBojo / hAg, cor: (APAR.latao || {}).cor || "#C9A44C" });
    }
    if (mv.idx.length) partes.push(cascaSaida(mv, latao ? "volante" : "corpo"));
    if (acab) partes = partes.concat(acab);
    var rA = { partes: partes, frente: fr, aConferir: true, cotas: rc0 ? { corpo: rc0.corpo, altura: rc0.altura, origem: "catalogo", fonte: fonte(rc0.f, rc0.pag), aConferir: "degraus do castelo (não cotados na ficha da base) e a distância da canopla ao eixo do tubo (depende da parede)" } : null };
    if (acab) rA.cotas = cotaAcabamento(rA.cotas || {}, a.dn, hCan);
    return baseDocol ? comBaseDocol(rA, a, o, C, d, fr) : rA;
  }

  /* ⚠ AS BASES DECA (14/11/2026 — o Rogério mandou as fotos e as fichas: base de registro de GAVETA 3/4" 4509.202 e base de registro de
     PRESSÃO DN 20 — "o de gaveta você meio que acertou; o de pressão ficou feio, por isso te mandei o catálogo").
     COTAS DA FICHA (mm, do EIXO do tubo): gaveta — face a face 52, anel de vedação a 36, colar a 46, topo da haste a 100;
     pressão — face a face 56, marcas a 30/40 (MIN/MAX do protetor), topo da haste a 96, castelo Ø 44, ponta Ø 35.
     A FORMA (fotos): corpo de BRONZE fundido com as pontas sextavadas roscadas (a de pressão tem uma ponta FÊMEA e a outra MACHO de latão),
     castelo redondo com os anéis, a PORCA sextavada escura, a haste de latão ROSCADA e a ponta ESTRIADA (onde entra o acabamento).
     O que a ficha não cota (raios dos degraus, passo dos filetes, nº de estrias) é proporção das fotos — aConferir. */
  var BASE_DECA = {   // hid:ok cotas da ficha Deca (mm) — produto, não norma
    registro_gaveta: { L: 52, topo: 100, aneis: [36, 46], rEnd: 17, rCorpo: 14, rCast: 21, rColar: 22.4, cone: [47, 58], nut: [58, 67], rNut: 13, rosca: [67, 87], rHaste: 7.2, ponta: [87, 100], rPonta: 5.6, femeaMacho: false, ficha: "Deca 4509.202 (base de registro de gaveta 3/4\")" },
    registro_pressao: { L: 56, topo: 96, aneis: [30, 40], rEnd: 17.5, rCorpo: 15, rCast: 22, rColar: 22, cone: [52, 55], nut: [55, 63], rNut: 13, rosca: [63, 83], rHaste: 7.2, ponta: [83, 96], rPonta: 5.6, femeaMacho: true, ficha: "Deca base de registro de pressão DN 20 (ficha: 56 × 96, castelo Ø 44)" }
  };
  /* o CASTELO da base Deca (comum à gaveta e à pressão; o corpo é de quem chama): anéis, colar, cone, porca, haste roscada, ponta estriada */
  function casteloDeca(mc, mn, mh, C, fr, K, z0, segs) {
    function cil(m, za, zb, ra, rb, lados) { varrer(m, reta(add(C, mul(fr, za * MM)), fr), escala([[0, 0], [0, ra], [zb - za, rb == null ? ra : rb], [zb - za, 0]]), lados || segs, false); }
    var a1 = K.aneis[0], a2 = K.aneis[1];
    cil(mc, z0, a1 - 0.6, K.rCast);                                   /* o castelo até o anel de vedação */
    cil(mn, a1 - 0.6, a1 + 0.6, K.rCast + 0.5);                       /* anel de vedação (borracha escura) */
    cil(mc, a1 + 0.6, a2 - 0.5, K.rColar);                            /* o colar */
    cil(mh, a2 - 0.5, a2 + 0.5, K.rColar + 0.4);                      /* o anel de latão do colar */
    cil(mc, a2 + 0.5, K.cone[0], K.rColar * 0.96);
    cil(mc, K.cone[0], K.cone[1], K.rColar * 0.96, K.rNut * 1.02);    /* o cone até a porca */
    cil(mn, K.nut[0], K.nut[1], K.rNut, null, 6);                     /* a porca sextavada escura */
    cil(mn, K.nut[1], K.nut[1] + 1.2, K.rNut * 0.82, K.rNut * 0.7);   /* o chanfro da porca */
    var pr = [[0, 0], [0, K.rHaste]], Lr = K.rosca[1] - K.rosca[0], nF = Math.round(Lr / 1.2);
    for (var q = 0; q < nF; q++) pr.push([Lr * (q + 0.5) / nF, K.rHaste * 0.9], [Lr * (q + 1) / nF, K.rHaste]);
    pr.push([Lr, 0]); varrer(mh, reta(add(C, mul(fr, K.rosca[0] * MM)), fr), escala(pr), segs, false);   /* a haste ROSCADA */
    var Lp = K.ponta[1] - K.ponta[0];
    cil(mh, K.ponta[0], K.ponta[0] + Lp * 0.35, K.rPonta * 1.08);     /* o pescoço liso */
    cil(mh, K.ponta[0] + Lp * 0.35, K.ponta[1] - 0.8, K.rPonta);      /* a ponta */
    cil(mh, K.ponta[1] - 0.8, K.ponta[1], K.rPonta, K.rPonta * 0.8);
    /* as ESTRIAS da ponta (onde o acabamento encaixa): filetes retos em volta */
    var e1 = perp(fr), e2 = cross(e1, fr), nE = 16;   // hid:ok nº de estrias (forma da foto)
    for (var k = 0; k < nE; k++) {
      var an = k * 2 * Math.PI / nE, u = add(mul(e1, Math.cos(an)), mul(e2, Math.sin(an))), t = cross(u, fr);
      caixaM(mh, add(C, add(mul(u, K.rPonta * MM), mul(fr, (K.ponta[0] + Lp * 0.67) * MM))), [u, fr, t], [0.35 * MM, Lp * 0.28 * MM, 0.45 * MM]);
    }
  }
  /* ---------- REGISTRO DE GAVETA APARENTE, com volante (24/12/2026) ----------
     O RT da RA: "registro de gaveta, coloca igual ao catálogo". O tipo "bruto" é o que o projeto usa onde o registro fica À VISTA (caixa d'água,
     barrilete, cavalete — js/biminst.js varianteAuto) e saía como a BASE de embutir da Deca, sem volante e do tamanho do 3/4" em qualquer DN. Agora é a
     peça da foto (img/hid-fotos/docol-registro-gaveta-bruto.jpg): Docol, Catálogo Geral, pág. 237, Registro de Gaveta ABNT. Letras do desenho (mm):
     A Ø do volante · B face a face · C altura total (fundo do corpo ao topo do volante) · D fundo do corpo ao topo do colar · H eixo do tubo ao topo do
     volante. Raio da ponta = C − H. Degraus do castelo, porcas e volante: medidos no desenho da ficha, em fração da cota.
     ⚠ a base de EMBUTIR (registroDocol, "gaveta_base") continua para quem pede a.base (família "acionamento restrito") — não apagar. */
  var GAVETA_DOCOL = {   // hid:ok cotas da ficha Docol (mm) — produto, não norma
    20: { A: 47, B: 44, C: 84, D: 43, H: 70.1 }, 25: { A: 47, B: 47, C: 96, D: 50, H: 79.7 }, 32: { A: 61, B: 58, C: 117, D: 66, H: 95 },
    40: { A: 70.4, B: 66.2, C: 136.5, D: 80.7, H: 109.8 }, 50: { A: 70.4, B: 66, C: 145, D: 90, H: 115 }, 60: { A: 70.4, B: 77, C: 172.9, D: 111, H: 136.9 }
  };
  var ROSCA_INT = { 20: 9.4, 25: 12, 32: 15.1, 40: 19.5, 50: 22.4, 60: 28.2 };   // hid:ok raio interno da rosca (mm), NBR ISO 7-1: 1/2", 3/4", 1", 1 1/4", 1 1/2", 2"
  function achata(m, i0, C, eixo, f) {   /* estica a malha (a partir do vértice i0) ao longo de `eixo` pelo fator f: o corpo da gaveta é oval, não redondo */
    for (var i = i0; i < m.pos.length; i += 3) {
      var h = (m.pos[i] - C[0]) * eixo[0] + (m.pos[i + 1] - C[1]) * eixo[1] + (m.pos[i + 2] - C[2]) * eixo[2], n = [m.nrm[i], m.nrm[i + 1], m.nrm[i + 2]], hn = dot(n, eixo), k;
      for (k = 0; k < 3; k++) { m.pos[i + k] += eixo[k] * h * (f - 1); n[k] += eixo[k] * hn * (1 / f - 1); }
      n = nrmz(n); m.nrm[i] = n[0]; m.nrm[i + 1] = n[1]; m.nrm[i + 2] = n[2];
    }
  }
  function volanteGomos(m, C, eixo, R, r, sR, sr, gomos, onda, kv) {   /* aro do volante com os gomos da foto: o raio ondula (`onda`, fração); a seção é redonda ou oval (`kv` = altura / largura) */
    onda = onda || 0.055; kv = kv || 1;
    var u = perp(eixo), w = cross(eixo, u), ids = [];
    m.abrir();
    for (var i = 0; i < sR; i++) {
      var t = 2 * Math.PI * i / sR, dR = add(mul(u, Math.cos(t)), mul(w, Math.sin(t))), Ri = R * (1 - onda * (1 - Math.cos(gomos * t)) / 2), cen = add(C, mul(dR, Ri)), linha = [];
      for (var j = 0; j < sr; j++) { var b = 2 * Math.PI * j / sr, cb = Math.cos(b), sb = Math.sin(b); linha.push(m.v(add(cen, add(mul(dR, cb * r), mul(eixo, sb * r * kv))), nrmz(add(mul(dR, cb), mul(eixo, sb / kv))))); }
      ids.push(linha);
    }
    for (var i2 = 0; i2 < sR; i2++) for (var j2 = 0; j2 < sr; j2++) { var P = ids[i2], Q = ids[(i2 + 1) % sR], j3 = (j2 + 1) % sr; m.t(P[j2], Q[j2], P[j3]); m.t(P[j3], Q[j2], Q[j3]); }
    m.fechar();
  }
  function registroGavetaVolante(a, o, C, d, fr, de) {
    var dn = +a.dn || 25, k = null, K, e = 1, x;
    Object.keys(GAVETA_DOCOL).forEach(function (q) { if (k == null && +q >= dn - 0.5) k = +q; });
    if (k == null) { k = 60; e = dn / 60; }   /* DN 75 para cima não está na ficha: o de 60 na escala do tubo, a conferir */
    K = {}; for (x in GAVETA_DOCOL[k]) K[x] = GAVETA_DOCOL[k][x] * e;
    var longe = o.lod === "longe", segs = longe ? 10 : o.lod === "icone" ? 44 : o.lod === "medio" ? 18 : 24, m = new Malha(), mu = new Malha(), mv = new Malha(), ma = new Malha(), zz = cross(d, fr);   /* m = fundido, mu = usinado */
    var Lff = num(a.comprimento, 0) > 0 ? num(a.comprimento, 0) / MM : K.B, B = Math.min(K.B, Lff), h = B / 2, rE = K.C - K.H, Lp = B * 0.15, topo = K.D - rE, S = K.H - topo, i0;
    function eixoFr(z) { return add(C, mul(fr, z * MM)); }
    function rev(ml, z0, pf, n) { varrer(ml, reta(eixoFr(z0), fr), escala(pf), n || segs, false); }
    var FR = FORMA_REG.gaveta, H0 = topo + rE * 0.96, fund = fundidoGaveta(m, C, d, fr, { rE: rE, h: h, L0: Lp, L1: Lp, topo: topo, H: H0, rc: B * FR.colar }, FR, o.lod); if (fund) colarGaveta(m, C, fr, topo, H0 * FR.colarH, B * FR.colar, segs);
    /* as pontas roscadas: aro de 8 faces (a peça fundida), a boca escura da rosca e o pescoço até o corpo */
    [1, -1].forEach(function (sg) {
      var F = add(C, mul(d, sg * h * MM)), dIn = mul(d, -sg);
      bolsaRoscada(m, mu, F, dIn, rE, Lp, (K.rI || ROSCA_INT[k] * e), segs, longe, 8, Math.max(Lp, Math.min(h * 0.7, DOCOL_REG.gaveta_base[k] ? DOCOL_REG.gaveta_base[k].E * 1.4 * e : 0)), o.lod === "icone"); if (fund) return;
      varrer(m, reta(add(F, mul(dIn, (Lp - 0.3) * MM)), dIn), escala([[0, 0], [0, rE * 0.93], [h * 0.5, rE * 0.86], [h - Lp, rE * 0.84], [h - Lp, 0]]), segs, false);
    });
    /* o corpo oval da gaveta: mais largo que comprido, do fundo arredondado ao colar */
    var rb = B * 0.36, rc = B * 0.393, zf = -rE * 0.96;
    i0 = m.pos.length;
    if (!fund) rev(m, zf, [[0, 0], [0, rb * 0.55], [rE * 0.12, rb * 0.86], [rE * 0.35, rb], [topo - zf - K.D * 0.22, rb], [topo - zf - K.D * 0.16, rc], [topo - zf - 0.8, rc], [topo - zf, rc * 0.97], [topo - zf, 0]]);
    rev(m, topo - 0.2, [[0, 0], [0, rc * 0.94], [S * 0.045, rc * 0.94], [S * 0.06, rc * 0.88], [S * 0.06, 0]]);
    achata(m, i0, C, zz, Math.max(1, Math.min(1.3, rE * 1.04 / rb)));
    /* castelo: a porca sextavada da tampa, o pescoço, a porca do engaxetamento e a haste */
    var y = function (f) { return topo + S * f; };
    var V = FORMA_REG.volante_gaveta, z1 = 0.06, z2 = z1 + V.tampaH, z3 = z2 + V.golaH, z4 = z3 + V.porcaH, ct6 = longe ? 0 : 0.5;
    facetado(m, eixoFr(y(z1) - 0.2), fr, [[0, 0], [0, B * V.tampa], [S * V.tampaH * 0.8, B * V.tampa], [S * V.tampaH, B * V.tampa * 0.88], [S * V.tampaH, 0]], 6, 0, ct6, o.lod === "icone");
    rev(m, y(z2) - 0.2, [[0, 0], [0, B * V.gola * 1.12], [S * V.golaH * 0.45, B * V.gola * 0.95], [S * V.golaH + 0.4, B * V.gola * 0.88], [S * V.golaH + 0.4, 0]]);
    facetado(mu, eixoFr(y(z3)), fr, [[0, 0], [0, B * V.porca * 0.9], [S * V.porcaH * 0.1, B * V.porca], [S * V.porcaH * 0.88, B * V.porca], [S * V.porcaH, B * V.porca * 0.86], [S * V.porcaH, 0]], 6, 0, ct6, o.lod === "icone");
    rev(mu, y(z4 - 0.005), [[0, 0], [0, B * V.haste], [S * (V.cuboZ - z4 + 0.025), B * V.haste], [S * (V.cuboZ - z4 + 0.025), 0]], longe ? 8 : 14);
    /* o volante amarelo: cubo em copo, 6 raios que sobem e o aro com gomos; a porca da haste no meio */
    var ra = K.A * V.aro, Ra = K.A / 2 - ra, zA = K.H - ra, zC = y(V.cuboZ), hC = S * V.cuboH, rC = B * V.cubo;
    rev(mv, zC, [[0, 0], [0, rC * 0.76], [hC * 0.15, rC * 0.91], [hC * 0.77, rC], [hC, rC * 0.88], [hC, 0]], longe ? 8 : 18);
    volanteGomos(mv, eixoFr(zA), fr, Ra * MM, ra * MM, longe ? 16 : 64, longe ? 5 : 8, 8, V.onda);
    for (var q = 0; q < 6; q++) {
      var an = Math.PI * q / 3, u = add(mul(d, Math.cos(an)), mul(zz, Math.sin(an))), p0 = add(eixoFr(zC + hC * 0.73), mul(u, rC * 0.59 * MM)), p1 = add(eixoFr(zA - ra * 0.2), mul(u, Ra * 0.86 * MM)), v = sub(p1, p0), Lr = Math.sqrt(dot(v, v)) / MM;
      varrer(mv, reta(p0, nrmz(v)), escala([[0, 0], [0, ra * 1.05], [Lr * 0.6, ra * 0.72], [Lr, ra * 0.85], [Lr, 0]]), longe ? 5 : 8, false);
    }
    facetado(mu, eixoFr(zC + hC * 0.98), fr, [[0, 0], [0, B * 0.1], [S * 0.05, B * 0.1], [S * 0.06, B * 0.08], [S * 0.06, 0]], 6, 0, ct6, o.lod === "icone");
    /* no PVC soldável o registro é ligado por dois ADAPTADORES CURTOS com rosca (a rede já os conta — js/biminst.js): a bolsa abraça o tubo nas duas faces */
    if (a.material === "pvc_soldavel") adaptadoresDoRegistro(ma, C, d, a.dn, h, Lff / 2, rE, segs);
    else niplesDoRegistro(mu, C, d, h, Lff / 2, ROSCA_INT[k] * e, segs);
    var partes = [cascaSaida(m, "latao_fundido"), cascaSaida(mu, "latao"), cascaSaida(mv, "volanteAmarelo")];
    if (ma.idx.length) partes.push(cascaSaida(ma, "adaptador"));
    return { partes: partes, frente: fr, aConferir: e !== 1, comprimento: Lff * MM,
             cotas: { origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. 237 — Registro de Gaveta ABNT", faceAFace: K.B, topoHaste: K.H, volante: K.A, corpo: 2 * rE, altura: K.C,
                      aConferir: e !== 1 ? "DN fora da ficha: proporção do DN 60" : "degraus do castelo e volante em proporção do desenho da ficha" } };
  }
  /* ---------- REGISTROS DOCOL: a base de embutir (gaveta e pressão) e o de pressão com volante (24/12/2026) ----------
     O RT da RA pediu o registro de pressão e o de gaveta iguais ao catálogo. A ficha do detalhamento mostra a foto Docol e o 3D mostrava outra peça (a base Deca,
     com a capa de proteção no lugar do latão fundido). A forma agora sai das fotos (img/hid-fotos/docol-registro-*.jpg) e as cotas das fichas do Catálogo Geral Docol:
     pág. 225 (gaveta DocolBase), 226 (pressão DocolBase) e 240 (pressão 1.403 com volante). Letras do desenho, em mm: B face a face · C altura total · D fundo do
     corpo ao assento do castelo · E e F fundo das roscas · H eixo ao topo · J eixo ao topo da haste. O raio de baixo do corpo é C − H.
     O que a ficha não cota (degraus do castelo, passo dos filetes, gomos) foi medido na foto, em fração da cota: vai em aConferir. */
  var DOCOL_REG = {   // hid:ok cotas da ficha Docol (mm) — produto, não norma
    pressao_volante: { 20: { A: 50, B: 52, C: 91.4, D: 37.4, E: 12, F: 12, H: 76.5, rI: 9.4 }, 25: { A: 50, B: 52, C: 91.4, D: 37.4, E: 12, F: 12, H: 76.5, rI: 12 }, pag: 240, nome: "Registro de Pressão 1.403" },
    pressao_base: { 20: { B: 61, C: 106.1, D: 52.1, E: 12, F: 12, H: 91, J: 88.5, rI: 9.4 }, 25: { B: 62, C: 107.7, D: 53.7, E: 13, F: 13, H: 90, J: 87.5, rI: 12 }, pag: 226, nome: "Registro de Pressão DocolBase" },
    gaveta_base: { 20: { B: 48, C: 103, D: 49, E: 9, F: 8.2, H: 88, J: 86, rI: 9.4 }, 25: { B: 47, C: 105, D: 50, E: 10, F: 8.2, H: 88, J: 84, rI: 12 }, 32: { B: 58, C: 122, D: 66, E: 11, F: 9, H: 100, J: 96, rI: 15.1 },
      40: { B: 64, C: 141, D: 84, E: 16, F: 10, H: 114, J: 110, rI: 19.5 }, 50: { B: 69, C: 151, D: 90, E: 14, F: 13, H: 121, J: 117, rI: 22.4 }, pag: 225, nome: "Registro de Gaveta DocolBase" }
  };
  /* revolução de n lados com FACE PLANA (porca, bolsa facetada): a varredura comum alisa a volta e o sextavado lia como cilindro */
  /* corte (0 a 1): a quina da porca é TORNEADA na peça de verdade — o círculo corta as pontas do polígono. 0 = ponta viva; 0,5 = metade da sobra tirada. A face continua no mesmo lugar */
  function facetado(m, O, eixo, pf, n, fase, corte, fino) {
    var u = perp(eixo), w = cross(eixo, u), i, j;
    if (corte > 0) { facetadoTorneado(m, O, eixo, u, w, pf, n, fase || 0, corte, fino ? 2 : 1); return; }
    function pt(q, k) { var an = (fase || 0) + 2 * Math.PI * (k % n) / n; return add(O, add(mul(eixo, q[0] * MM), add(mul(u, Math.cos(an) * q[1] * MM), mul(w, Math.sin(an) * q[1] * MM)))); }
    m.abrir();
    for (i = 0; i < pf.length - 1; i++) {
      var a = pf[i], b = pf[i + 1]; if (a[1] === 0 && b[1] === 0) continue;
      for (j = 0; j < n; j++) {
        var A = pt(a, j), B = pt(a, j + 1), Cc = pt(b, j + 1), D = pt(b, j), nn = nrmz(a[1] === 0 ? cross(sub(Cc, A), sub(D, A)) : cross(sub(B, A), sub(b[1] === 0 ? Cc : D, A))), ia = m.v(A, nn);
        if (a[1] === 0) m.t(ia, m.v(Cc, nn), m.v(D, nn));
        else if (b[1] === 0) m.t(ia, m.v(B, nn), m.v(Cc, nn));
        else { var ic = m.v(Cc, nn); m.t(ia, m.v(B, nn), ic); m.t(ia, ic, m.v(D, nn)); }
      }
    }
    m.fechar();
  }
  function facetadoTorneado(m, O, eixo, u, w, pf, n, fase, corte, nq) {   /* nq = passos na quina: 2 na miniatura e na folha, 1 no 3D da obra */
    var ap = Math.cos(Math.PI / n), Rc = 1 - (1 - ap) * corte, al = Math.acos(ap / Rc), V = [], i, j, k, meio = Math.PI / n;   /* V = volta: { a: ângulo, r: raio ÷ raio da quina, n: ângulo da normal } */
    for (j = 0; j < n; j++) { var c = fase + (2 * j + 1) * meio; V.push([{ a: c - al, r: Rc, n: c }, { a: c + al, r: Rc, n: c }]); for (k = 0; k < nq; k++) { var a0 = c + al + (2 * meio - 2 * al) * k / nq, a1 = c + al + (2 * meio - 2 * al) * (k + 1) / nq; V.push([{ a: a0, r: Rc, n: a0 }, { a: a1, r: Rc, n: a1 }]); } }
    m.abrir();
    for (i = 0; i < pf.length - 1; i++) {
      var A = pf[i], B = pf[i + 1], ds = B[0] - A[0], dr = B[1] - A[1], L = Math.sqrt(ds * ds + dr * dr); if (L < 1e-6 || (A[1] === 0 && B[1] === 0)) continue;
      V.forEach(function (q) {
        var ids = [[A, q[0]], [A, q[1]], [B, q[1]], [B, q[0]]].map(function (x) { var co = Math.cos(x[1].a) * x[1].r * x[0][1] * MM, se = Math.sin(x[1].a) * x[1].r * x[0][1] * MM, nr = ds / L, ns = -dr / L; return m.v(add(O, add(mul(eixo, x[0][0] * MM), add(mul(u, co), mul(w, se)))), nrmz(add(mul(eixo, ns), add(mul(u, Math.cos(x[1].n) * nr), mul(w, Math.sin(x[1].n) * nr))))); });
        if (A[1] !== 0) m.t(ids[0], ids[1], ids[2]); if (B[1] !== 0) m.t(ids[0], ids[2], ids[3]);
      });
    }
    m.fechar();
  }
  /* a fase que põe o MEIO DE UMA FACE do polígono de n lados virado para a direção v (o prisma nasce com uma quina no perp do eixo) */
  function faseFace(eixo, v, n) { var u = perp(eixo), w = cross(eixo, u); return Math.atan2(dot(v, w), dot(v, u)) + Math.PI / n; }
  function passoG(rI) { return rI < 13.5 ? 1.814 : 2.309; }   // hid:ok passo da rosca de tubo (mm): 14 fios por polegada até 3/4", 11 daí para cima (NBR NM ISO 7-1)
  function filetes(pf, z0, z1, r, prof, passo) {   /* a rosca à vista: dentes no perfil, de z0 a z1 (z1 < z0 = rosca de dentro) */
    var n = Math.max(1, Math.round(Math.abs(z1 - z0) / passo)), dz = (z1 - z0) / n;
    for (var i = 0; i < n; i++) pf.push([z0 + dz * i, r], [z0 + dz * (i + 0.5), r - prof]);
    pf.push([z1, r]);
  }
  /* a ponta de rosca FÊMEA: aro de 8 faces da peça fundida, aberto, com os filetes à vista. F = centro da face, dIn = para dentro da peça */
  function bolsaRoscada(mf, ml, F, dIn, rE, L, rI, segs, longe, lados, furo, fino, fase, corte, cara) {   /* furo = fundo da rosca, quando vai além do aro (gaveta à vista: a ficha não cota; vale o da base do mesmo DN) */
    if (!fino) furo = 0;   /* no 3D da obra o furo para no aro: mais fundo ele só existe com a ponta do pescoço aberta (miniatura), e a malha da obra é fechada */
    var ri = Math.min(rI, rE * 0.84), dp = (furo || L) * 0.97, pf = [], b = FORMA_REG.ponta, rb = rE * b.quina, La = L * b.aro, anel = dp > La, nl = lados || 8, kd = Math.max(1.09, 1.01 / Math.cos(Math.PI / nl));   /* kd: com 6 lados o meio da face de dentro cortava a rosca */
    facetado(mf, F, dIn, (anel ? [[La, ri * kd]] : [[dp, 0], [dp, ri * kd]]).concat([[0, ri * kd]], fino || longe ? [[0, rb * 0.93], [La * 0.08, rb * 0.985], [La * 0.16, rb], [La * 0.86, rb], [La * 0.95, rb * 0.985], [La, rb * 0.93]] : [[0, rb * 0.95], [La * 0.12, rb], [La * 0.9, rb], [La, rb * 0.95]], [ [La, anel ? ri * kd : 0]]), nl, fase == null ? Math.PI / nl : fase, longe ? 0 : corte == null ? b.corte : corte, fino);
    /* cara = a face da boca usinada (clara na foto da válvula): um anel fino de latão por cima da fundição */
    if (cara && !longe) facetado(ml, F, dIn, [[0.5, ri * kd * 1.01], [-0.04, ri * kd * 1.01], [-0.04, rb * 0.9], [0.5, rb * 0.915], [0.5, ri * kd * 1.01]], nl, fase == null ? Math.PI / nl : fase, corte == null ? b.corte : corte, fino);
    pf.push([dp - 0.15, 0]); if (longe) pf.push([dp - 0.15, ri], [0.25, ri]); else filetes(pf, dp - 0.15, 0.25, ri, -0.6 * Math.max(1, ri / 12), fino ? passoG(rI) : Math.max(2, dp / 5));
    var rF = furo ? ri + 0.6 * Math.max(1, ri / 12) + 0.35 : ri * 1.1; pf.push([0.25, rF], [dp - 0.05, rF], [dp - 0.05, 0]); var iv = ml.pos.length / 3, nv;   /* ⚠ além do aro a parede de fora da rosca tem de caber no pescoço: com 1,1 × o furo ela aparecia por fora */
    varrer(ml, reta(F, dIn), escala(pf), segs, false);
    if (cara && fino) for (nv = ml.pos.length / 3; iv < nv; iv++) { var qx = sub([ml.pos[iv * 3], ml.pos[iv * 3 + 1], ml.pos[iv * 3 + 2]], F), qh = dot(qx, dIn) / MM; if (dot([ml.nrm[iv * 3], ml.nrm[iv * 3 + 1], ml.nrm[iv * 3 + 2]], dIn) < -0.8 && qh > dp - 0.4) sombreia(ml, iv, 0.93); }   /* o fundo do furo: quase preto na foto */
  }
  /* sombra de contato de um vértice (0 aberto a 1 tapado), guardada na malha até a peça ficar pronta; fechaSombra a põe na malha */
  function sombreia(m, i, v) { (m.sombra = m.sombra || {})[i] = v; }
  function fechaSombra(m) { if (!m.sombra) return; var n = m.pos.length / 3, i; m.esc = []; for (i = 0; i < n; i++) m.esc.push(m.sombra[i] || 0); m.escFixa = true; delete m.sombra; }
  /* o corpo do registro de PRESSÃO (globo): ventre redondo, torre do castelo com a raiz abaulada. rosca macho na saída (sg = -1) na base de embutir */
  function corpoPressao(mf, ml, C, d, fr, K, B, torre, macho, segs, longe, lod) {
    var Rb = K.C - K.H, h = B / 2, rN = Rb * 0.8, z, k, apP = FORMA_REG.ponta.aro;
    [1, -1].forEach(function (sg) {
      var F = add(C, mul(d, sg * h * MM)), dIn = mul(d, -sg);
      if (macho && sg < 0) {
        var rM = K.rI * 1.09, pm = [[0, 0], [0, rM * 0.9]]; if (longe) pm.push([1, rM], [K.F, rM]); else filetes(pm, 0.9, K.F, rM, 1, lod === "icone" ? passoG(K.rI) : Math.max(2, K.F / 6));
        pm.push([K.F + 0.6, 0]); varrer(ml, reta(F, dIn), escala(pm), segs, false);
      } else bolsaRoscada(mf, ml, F, dIn, Rb, K.E, K.rI, segs, longe, macho ? 6 : 8, 0, lod === "icone");
    });
    var fund; if ((fund = fundidoPressao(mf, C, d, fr, { rE: Rb, e0: h - K.E * apP + 0.8, e1: h - (macho ? K.F : K.E * apP) + 0.8, topo: torre.z }, macho ? FORMA_REG.pressao_base : FORMA_REG.pressao, longe ? "longe" : lod))) return fund;
    var z0 = -(h - (macho ? K.F : K.E) * 0.97), z1 = h - K.E * 0.97, pf = [[z0, 0]], nz = longe ? 5 : 10;   /* o ventre: esfera no meio, pescoço nas pontas */
    for (k = 0; k <= nz; k++) { z = z0 + (z1 - z0) * k / nz; pf.push([z, Math.max(rN, Math.sqrt(Math.max(0, Rb * Rb - z * z)))]); }
    pf.push([z1, 0]); varrer(mf, reta(C, d), escala(pf), segs, false);
    var rT = torre.r, zT = torre.z;   /* a torre: a raiz abre para o ventre (a peça é fundida numa só) */
    var pt = [[0, 0], [0, Rb * 0.9]], zA = Rb * 0.45, zB = Math.min(Rb * 1.3, zT - 2), nr = longe ? 2 : 7, f;
    for (k = 0; k <= nr; k++) { f = 1 - k / nr; pt.push([zA + (zB - zA) * k / nr, rT + (Rb * 0.9 - rT) * f * f]); }
    pt.push([zT - 0.8, rT], [zT, rT * 0.96], [zT, 0]); varrer(mf, reta(C, fr), escala(pt), segs, false);
  }
  /* O CORPO FUNDIDO da gaveta (28/12/2026): pescoço redondo de boca a boca + torre de faces planas + colar, numa peça só, com a raiz em curva — a forma da foto da ficha. Antes eram um
     cilindro em pé e dois canos encostados, e a foto acusava as linhas vivas e a frente redonda onde a peça é plana. A conta mora em HidPecaMotor.fundido.
     FORMA_REG = proporções lidas pela conferência com a foto (tools/escaner/ajustar.js): pescoco e fundo × raio da ponta · torreX × meia peça · torreZ × raio da ponta · quina e raiz × raio
     da ponta · colar, tampa × face a face · colarH × altura do corpo. A ficha não cota nada disso: seguem em aConferir. */
  var FORMA_REG = {
    pressao: { pescoco: 0.82, torre: 0.84, gola: 1.018, golaH: 0.103, raiz: 0.42, pino: 0.17 },
    pressao_base: { pescoco: 0.955, torre: 0.88, gola: 0.955, golaH: 0.5, raiz: 0.25 },
    /* do assento ao topo da haste (S): raios ÷ raio de referência (11 mm no 3/4") · z = altura ÷ S */
    /* com volante, do assento ao topo do volante (S): raios ÷ face a face (gaveta) ou ÷ 11 mm (pressão) · alturas ÷ S */
    volante_gaveta: { tampa: 0.274, tampaH: 0.131, gola: 0.181, golaH: 0.081, porca: 0.207, porcaH: 0.22, haste: 0.077, cubo: 0.178, cuboZ: 0.662, cuboH: 0.261, aro: 0.085, onda: 0.138 },
    volante_pressao: { sext: 0.898, sextH: 0.204, cone: 0.865, coneH: 0.154, porca: 0.798, porcaH: 0.064, haste: 0.394, cubo: 0.635, cuboZ: 0.674, aroH: 0.074, aro: 0.073, onda: 0.17 },
    castelo_gaveta: { rosca: 1.111, zFim: 0.383, porca: 0.665, porcaH: 0.084, haste: 0.429, ponta: 0.319, pontaH: 0.158, tampa: 1.3, tampaH: 0.13, passo: 1.25 },
    castelo_pressao: { rosca: 1.111, zFim: 0.27, porca: 0.599, porcaH: 0.089, haste: 0.445, ponta: 0.291, pontaH: 0.187, tampa: 1.263, tampaH: 0.2, passo: 0.95 },
    ponta: { quina: 1.04, aro: 1.08, corte: 0.5 },   /* aro de 8 faces da rosca fêmea: quina × raio da ponta · aro × fundo da rosca · corte da quina (0 = viva) */
    gaveta: { pescoco: 0.83, torreX: 0.55, torreZ: 0.66, quina: 0.24, raiz: 0.24, fundo: 0.769, colar: 0.362, colarH: 0.206 },
    gaveta_base: { pescoco: 0.86, torreX: 0.5, torreZ: 0.8, quina: 0.2, raiz: 0.22, fundo: 0.7, colar: 0.401, colarH: 0.179 }
  };
  var PASSO_FUNDIDO = 0.26, PASSO_EMBUTIDO = 0.34;   /* o passo maior vale também na distância média: registro da caixa d'água, tablet e celular */   /* malha do corpo fundido no 3D da obra ÷ raio da ponta. ⚠ a casca vai inteira, também onde outra parte cobre: sem essas faces a malha ficava aberta */
  /* só na miniatura as pontas do pescoço ficam sem tampa: o furo com a rosca segue por dentro dele (a tampa taparia a vista do fundo) */
  function pontas(lod, e0, e1, rE) { return lod === "icone" ? { esconde: function (x, y, z) { return (x > e0 - 0.3 || x < 0.3 - e1) && y * y + z * z < rE * rE * 0.8; } } : null; }
  function fundidoGaveta(mf, C, d, fr, q, F, lod) {
    var PMt = dep("HidPecaMotor", "./hidpecamotor.js"); if (!PMt || lod === "longe") return false;
    var zz = cross(d, fr), rE = q.rE, h = q.h, rP = rE * F.pescoco, a = h * F.torreX, c = rE * F.torreZ, y0 = -rE * F.fundo, y1 = q.topo - q.H * F.colarH * 0.5, r = Math.min(a, c) * F.quina, k = rE * F.raiz, e0 = h - q.L0 + 0.8, e1 = h - q.L1 + 0.8;
    function conta(x, y, z) { return PMt.junta(PMt.cilindro(x - (e0 - e1) / 2, Math.sqrt(y * y + z * z), (e0 + e1) / 2, rP, 0.4), PMt.caixaArr(x, y - (y0 + y1) / 2, z, a, (y1 - y0) / 2, c, r), k); }
    var g = PMt.fundido(conta, [-e1 - 2, Math.min(y0, -rP) - 2 - k / 3, -Math.max(rP, c) - 3 - k / 3, e0 + 2, y1 + 2, Math.max(rP, c) + 3 + k / 3], rE * (lod === "icone" ? 0.075 : lod === "embutido" || lod === "medio" ? PASSO_EMBUTIDO : PASSO_FUNDIDO), pontas(lod, e0, e1, rE));
    poeFundido(mf, g, C, d, fr, zz); return { conta: conta, zMax: Math.max(rP, c) + 4, yFace: (y0 + y1) / 2, meia: Math.min(a, e0) };
  }
  function poeFundido(mf, g, C, d, fr, zz) {
    var i, P, N, i0 = mf.pos.length / 3; mf.abrir(); for (i = 0; i < g.pos.length; i += 3) { P = add(C, add(add(mul(d, g.pos[i] * MM), mul(fr, g.pos[i + 1] * MM)), mul(zz, g.pos[i + 2] * MM))); N = add(add(mul(d, g.nrm[i]), mul(fr, g.nrm[i + 1])), mul(zz, g.nrm[i + 2])); mf.v(P, N); }
    for (i = 0; i < g.idx.length; i += 3) mf.t(g.idx[i] + i0, g.idx[i + 1] + i0, g.idx[i + 2] + i0); mf.fechar();
  }
  /* o corpo fundido da PRESSÃO: pescoço de ponta a ponta + torre redonda em pé com um degrau perto do assento, numa peça só. e0, e1 = até onde vai o pescoço de cada lado (mm) */
  function fundidoPressao(mf, C, d, fr, q, F, lod) {
    var PMt = dep("HidPecaMotor", "./hidpecamotor.js"); if (!PMt || lod === "longe") return false;
    var zz = cross(d, fr), rE = q.rE, rP = rE * F.pescoco, rT = rE * F.torre, r2 = rT * F.gola, y1 = q.topo, yG = q.topo - rE * F.golaH, k = rE * F.raiz, y0 = -rE * 0.3, y2 = y1 - 0.4, rq = lod === "icone" ? 1.3 : rP * 0.22;   /* rq = a quina da ponta do pescoço: mais viva que a malha, ela saía serrilhada */
    function conta(x, y, z) {
      var ra = Math.sqrt(x * x + z * z), c = PMt.cilindro(x - (q.e0 - q.e1) / 2, Math.sqrt(y * y + z * z), (q.e0 + q.e1) / 2, rP, rq);
      var base = PMt.junta(c, PMt.junta(PMt.cilindro(y - (y0 + yG) / 2, ra, (yG - y0) / 2, rT, 0.8), PMt.cilindro(y - (y0 + y2) / 2, ra, (y2 - y0) / 2, r2, 0.5), 0.8), k);
      if (F.pino) { var px = x - rT * 1.02, py = y - (y1 - rE * 0.3); base = PMt.junta(base, PMt.cilindro(z + rT * 0.12, Math.sqrt(px * px + py * py), rT * 0.36, rE * F.pino, 0.5), rE * 0.12); }   /* o pino do batente, ao lado do assento (foto da ficha) */
      return base;
    }
    var R = Math.max(rP, rT) + 3 + k / 3, g = PMt.fundido(conta, [-Math.max(q.e1, R) - 2, -rP - 3 - k / 3, -R, Math.max(q.e0, R) + 2, y1 + 2, R], rE * (lod === "icone" ? 0.075 : lod === "embutido" || lod === "medio" ? PASSO_EMBUTIDO : PASSO_FUNDIDO), pontas(lod, q.e0, q.e1, rE));
    poeFundido(mf, g, C, d, fr, zz); return { conta: conta, zMax: R + 1, yTorre: (rP + yG) / 2, rP: rP, rT: rT };
  }
  /* as letras da fundição no lado que a foto da ficha mostra (−zz: com a ponta macho, a saída, à direita), só de perto e na miniatura: [{ t: palavra | b: bitola | seta: comprimento, h: altura da letra, u, v: centro (mm) }] */
  var BITOLA = { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 60: "2" };   // hid:ok nome da rosca de cada DN (NBR ISO 7-1), escrito na peça
  function gravaFundido(mf, fund, itens, C, d, fr) {
    var PMt = dep("HidPecaMotor", "./hidpecamotor.js"), zz = cross(d, fr), L = [], hm = 0;
    itens.forEach(function (q) { var l = q.linhas ? q.linhas : q.t ? PMt.palavra(q.t, q.h) : q.b ? PMt.bitola(q.b, q.h) : [[[-q.seta / 2, 0], [q.seta / 2, 0]], [[q.seta / 2 - q.h * 0.75, q.h * 0.3], [q.seta / 2, 0], [q.seta / 2 - q.h * 0.75, -q.h * 0.3], [q.seta / 2 - q.h * 0.75, q.h * 0.3]]]; hm = Math.max(hm, q.h); l.forEach(function (s) { L.push(s.map(function (p) { return [p[0] + q.u, p[1] + q.v]; })); }); });
    var g = PMt.relevo(function (x, y, z) { return fund.conta(-x, y, -z); }, L, fund.zMax, { larg: hm * 0.2, alt: hm * 0.11, passo: hm * 0.45 }); if (g.idx.length) poeFundido(mf, g, C, mul(d, -1), fr, mul(zz, -1));
  }
  /* o colar do corpo: dois aros com o friso entre eles, a borda de cima chanfrada (foto da ficha) */
  function colarGaveta(mf, C, fr, topo, Hc, rc, segs) {
    varrer(mf, reta(add(C, mul(fr, (topo - Hc) * MM)), fr), escala(segs > 30 ? [[0, 0], [0, rc * 0.9], [Hc * 0.1, rc * 0.97], [Hc * 0.36, rc * 0.97], [Hc * 0.4, rc * 0.92], [Hc * 0.47, rc * 0.92], [Hc * 0.51, rc], [Hc * 0.86, rc], [Hc, rc * 0.93], [Hc, 0]]
      : [[0, 0], [0, rc * 0.95], [Hc * 0.4, rc * 0.95], [Hc * 0.48, rc], [Hc * 0.88, rc], [Hc, rc * 0.94], [Hc, 0]]), segs, false);
  }
  /* o corpo oval do registro de GAVETA, do fundo ao colar (a mesma forma da gaveta à vista, registroGavetaVolante) */
  function corpoGaveta(mf, ml, C, d, fr, K, B, topo, segs, longe, lod) {
    var zz = cross(d, fr), h = B / 2, rE = K.C - K.H, i0, rb = B * 0.345, rc = B * 0.375, zf = -rE * 0.96, H0 = topo - zf, FR = FORMA_REG.gaveta_base;
    var fund = fundidoGaveta(mf, C, d, fr, { rE: rE, h: h, L0: K.E, L1: K.F, topo: topo, H: H0, rc: B * FR.colar }, FR, longe ? "longe" : lod);
    if (fund) colarGaveta(mf, C, fr, topo, H0 * FR.colarH, B * FR.colar, segs);
    [1, -1].forEach(function (sg) {
      var F = add(C, mul(d, sg * h * MM)), dIn = mul(d, -sg), L = sg > 0 ? K.E : K.F;
      bolsaRoscada(mf, ml, F, dIn, rE, L, K.rI, segs, longe, 8, 0, lod === "icone");
      if (fund) return;
      varrer(mf, reta(add(F, mul(dIn, (L - 0.3) * MM)), dIn), escala([[0, 0], [0, rE * 0.93], [h * 0.4, rE * 0.86], [h - L + 0.3, rE * 0.84], [h - L + 0.3, 0]]), segs, false);
    });
    if (fund) return fund; i0 = mf.pos.length;
    varrer(mf, reta(add(C, mul(fr, zf * MM)), fr), escala([[0, 0], [0, rb * 0.55], [rE * 0.12, rb * 0.86], [rE * 0.35, rb], [H0 * 0.8, rb], [H0 * 0.85, rc * 0.98], [H0 * 0.87, rc], [H0 * 0.94, rc], [H0 * 0.985, rc * 0.95], [H0, rc * 0.86], [H0, 0]]), segs, false);
    achata(mf, i0, C, zz, Math.max(1, Math.min(1.3, rE * 1.04 / rb)));
  }
  /* o castelo da base de embutir: o anel roscado (onde a canopla aperta), a haste lisa e a ponta de 16 dentes (onde o acabamento encaixa). z0 = assento, J = topo da haste */
  function casteloDocol(ml, C, fr, z0, J, r, comPorca, segs, longe, coberto, FC, lod) {
    var S = J - z0, e = r / 11, rr0 = r * FC.rosca, pf = [[0, 0], [0, rr0 * 0.93]];
    function eixoFr(z) { return add(C, mul(fr, z * MM)); }
    var zR = z0 + S * 0.02, zF = z0 + S * FC.zFim, i, P2 = [], base = [], u = perp(fr), w = cross(fr, u);
    if (longe) pf.push([0.4, rr0], [zF - zR, rr0]); else filetes(pf, 0.4, zF - zR, rr0, (lod === "icone" ? 0.5 * FC.passo : 0.8) * e, (lod === "icone" ? FC.passo : 1.6) * e);
    pf.push([zF - zR + 0.6, rr0 * 0.86], [zF - zR + S * 0.035, rr0 * 0.8], [zF - zR + S * 0.035, 0]);
    varrer(ml, reta(eixoFr(zR), fr), escala(pf), segs, false);
    if (coberto) return;   /* sob a canopla do acabamento a haste não aparece: não gasta malha */
    var zP = zF + S * 0.03;
    if (comPorca) { facetado(ml, eixoFr(zP), fr, [[0, 0], [0, r * FC.porca], [S * FC.porcaH * 0.85, r * FC.porca], [S * FC.porcaH, r * FC.porca * 0.9], [S * FC.porcaH, 0]], 6, 0, longe ? 0 : 0.5, lod === "icone"); zP += S * FC.porcaH * 0.95; }   /* a gaveta tem a porca do engaxetamento */
    var zS = J - S * FC.pontaH;
    varrer(ml, reta(eixoFr(zP - 0.2), fr), escala([[0, 0], [0, r * FC.haste], [zS - zP - 0.4, r * FC.haste], [zS - zP + 0.2, r * FC.haste * 0.88], [zS - zP + 0.2, 0]]), segs, false);
    if (longe) { varrer(ml, reta(eixoFr(zS - 0.1), fr), escala([[0, 0], [0, r * FC.ponta * 0.97], [J - zS + 0.1, r * FC.ponta * 0.97], [J - zS + 0.1, 0]]), segs, false); return; }
    for (i = 0; i < 32; i++) { var an = Math.PI * i / 16, rr = r * FC.ponta * (i % 2 ? 0.86 : 1); P2.push([Math.cos(an) * rr, Math.sin(an) * rr]); base.push(add(eixoFr(zS - 0.1), add(mul(u, P2[i][0] * MM), mul(w, P2[i][1] * MM)))); }
    prismaPoligono(ml, base, mul(fr, (J - zS + 0.1) * MM), P2);
  }
  /* o volante preto da pressão: 8 gomos, seção mais alta que grossa, prato rebaixado, 4 braços e a porca da haste */
  function volantePreto(mv, ml, C, fr, d, A, zTopo, zCubo, rCubo, longe, V) {
    var zz = cross(d, fr), hA = A * V.aroH, rs = A * V.aro, Ra = A / 2 - rs, zA = zTopo - hA, k;
    function eixoFr(z) { return add(C, mul(fr, z * MM)); }
    volanteGomos(mv, eixoFr(zA), fr, Ra * MM, rs * MM, longe ? 16 : 64, longe ? 5 : 10, 8, V.onda, hA / rs);
    varrer(mv, reta(eixoFr(zCubo), fr), escala([[0, 0], [0, rCubo * 0.92], [1, rCubo], [(zA - zCubo) * 0.62, rCubo * 1.06], [(zA - zCubo) * 0.78, rCubo * 1.3], [(zA - zCubo) * 1.02, rCubo * 1.3], [(zA - zCubo) * 1.02, 0]]), longe ? 8 : 24, false);
    for (k = 0; k < 4; k++) {
      var an = Math.PI * (k / 2 + 0.25), u = add(mul(d, Math.cos(an)), mul(zz, Math.sin(an))), p0 = add(eixoFr(zCubo + (zA - zCubo) * 0.86), mul(u, rCubo * MM)), p1 = add(eixoFr(zA), mul(u, Ra * MM)), v = sub(p1, p0), L = Math.sqrt(dot(v, v)) / MM;
      caixaM(mv, add(p0, mul(v, 0.46)), [nrmz(v), nrmz(cross(cross(v, fr), v)), nrmz(cross(v, fr))], [L * 0.44 * MM, hA * 0.55 * MM, rCubo * 0.42 * MM]);
    }
    facetado(ml, eixoFr(zA - hA * 0.2), fr, [[0, 0], [0, A * 0.088], [hA * 1.15, A * 0.088], [hA * 1.3, A * 0.078], [hA * 1.3, 0]], 6, 0, longe ? 0 : 0.5, false);
  }
  /* no PVC soldável o registro roscável é ligado por dois ADAPTADORES CURTOS (a rede já os conta): a bolsa abraça o tubo nas duas faces. h = meia peça, hT = onde o tubo para */
  function adaptadoresDoRegistro(ma, C, d, dn, h, hT, rE, segs) {
    var cs = cotasConexao("pvc_soldavel", "luva", dn), rA = cs.od / 2, Lb = Math.min(cs.pb, 30), folga = hT - h, rF = Math.min(rA * 1.12, rE * 0.97);
    [1, -1].forEach(function (sg) {
      var F = add(C, mul(d, sg * (h - 0.4) * MM)), n8 = Math.max(3, Math.min(7, Lb * 0.25));
      varrer(ma, reta(F, mul(d, sg)), escala([[0, 0], [0, rF], [n8, rF], [n8 + 0.6, rA * 0.97], [folga + Lb - 3.4, rA * 0.97], [folga + Lb - 2.8, rA], [folga + Lb - 0.6, rA], [folga + Lb, rA * 0.97], [folga + Lb, 0]]), segs, false);
    });
  }
  /* ---------- ACABAMENTO DocolBase: canopla, pino e volante em estrela (28/12/2026) ----------
     Saía um CONE com um DISCO por cima. A peça é a da pág. 44 do Catálogo Geral Docol ("Acabamento para registro DocolBase"), com duas fichas: 00501906 (1/2", 3/4" e 1") e
     00502106 (1 1/4" e 1 1/2"). Cotado: Ø da canopla, 40 de altura, projeção total T e Ø 57 do volante. O resto é lido no desenho (vetor da página, em mm): a aba reta, a saia
     CÔNCAVA, o rebaixo do topo, o pino, a emenda e o parafuso dele, e a estrela de três pontas de 10 de espessura. DN fora da ficha: a peça maior, a conferir. */
  var ACAB_DOCOL = [   // hid:ok cotas da ficha Docol (mm) — produto, não norma
    { dns: [20, 25, 32], cod: "00501906", D: 58, H: 40, T: 64.9, V: 57, saia: [[4.7, 28.5], [8, 26.1], [11.5, 23.8], [18.2, 19.9], [26.6, 15.7], [33, 12.9], [38.6, 10.6]], emenda: 46.3, parafuso: 49.3 },
    { dns: [40, 50], cod: "00502106", D: 68, H: 40, T: 67.6, V: 57, saia: [[4.6, 33.5], [8, 30.6], [11.8, 27.9], [18.4, 23.6], [26.7, 18.4], [33, 14.4], [38.7, 10.9]], emenda: 49.1, parafuso: 52.1 }];
  var FORMA_ACAB = { aba: 3.4, pino: 6.65, espVolante: 10, pontaMeia: 3.65, ventre: 8.4, quina: 1.5, furo: 8.6, rebaixo: 5, sobraHaste: 16.3, giro: 0.36 };   /* mm (giro em rad): lidos no desenho; `ventre` (o meio do arco entre duas pontas), pela foto */
  function acabamentoDe(dn) { var i; for (i = 0; i < ACAB_DOCOL.length; i++) if (ACAB_DOCOL[i].dns.indexOf(+dn) >= 0) return ACAB_DOCOL[i]; return ACAB_DOCOL[+dn > 32 ? 1 : 0]; }
  function cotaAcabamento(cot, dn, h) {
    var A = acabamentoDe(dn), fora = A.dns.indexOf(+dn) < 0;
    cot.acabamento = { codigo: A.cod, canopla: A.D, alturaCanopla: A.H, projecao: A.T, volante: A.V, fonte: "Docol, Catálogo Geral, pág. 44 — Acabamento para registro DocolBase" }; if (fora) cot.acabamento.aConferir = "o acabamento da ficha vai até 1 1/2\"";
    cot.canopla = h; cot.topoHaste = Math.round((h + A.T) * 10) / 10; if (cot.corpo) cot.altura = Math.round((h + A.T + cot.corpo / 2) * 10) / 10; if (cot.divergencia) delete cot.divergencia;
    return cot;
  }
  /* o contorno do volante (mm, no plano da parede): três pontas chatas ligadas por arcos côncavos. n = passos de cada arco */
  function contornoEstrela(R, w, ventre, n) {
    var am = Math.PI / 3 - Math.atan2(w, R), rc = Math.sqrt(R * R + w * w), fx = rc * Math.cos(am), fy = rc * Math.sin(am), s = fx - ventre, ra = (fy * fy + s * s) / (2 * s), cx = ventre + ra, ab = Math.asin(Math.min(1, fy / ra)), P = [], k, i;
    for (k = 0; k < 3; k++) { var b = Math.PI / 3 + k * 2 * Math.PI / 3, cb = Math.cos(b), sb = Math.sin(b); for (i = 0; i <= n; i++) { var t = -ab + 2 * ab * i / n, x = cx - ra * Math.cos(t), y = ra * Math.sin(t); P.push([x * cb - y * sb, x * sb + y * cb]); } }
    return P;
  }
  /* placa de contorno estrelado com as quinas boleadas: anéis recuados para dentro (quarto de volta de raio r). O arco sai liso e a ponta chata, viva */
  function placaBoleada(m, O, u, w, eixo, P, e, r, passos, vivo) {
    var n = P.length, N = [], i, j, k, niv = [];
    function un(x, y) { var L = Math.sqrt(x * x + y * y) || 1; return [x / L, y / L]; }
    var F = P.map(function (p, q) { var s = P[(q + 1) % n]; return un(s[1] - p[1], p[0] - s[0]); });
    for (i = 0; i < n; i++) { var f0 = F[(i + n - 1) % n], f1 = F[i], b = un(f0[0] + f1[0], f0[1] + f1[1]), c = Math.max(0.5, b[0] * f0[0] + b[1] * f0[1]); N.push({ d: [b[0] / c, b[1] / c], a: f0, b: f1, v: f0[0] * f1[0] + f0[1] * f1[1] < vivo, m: b }); }
    for (k = 0; k <= passos; k++) { var a = Math.PI / 2 * k / passos; niv.push([r * (1 - Math.cos(a)), r * (1 - Math.sin(a)), -Math.cos(a), Math.sin(a)]); }
    for (k = passos; k >= 0; k--) niv.push([e - niv[k][0], niv[k][1], -niv[k][2], niv[k][3]]);
    function pt(p, z) { return add(O, add(mul(eixo, z * MM), add(mul(u, p[0] * MM), mul(w, p[1] * MM)))); }
    function dir(q, s, c) { return add(mul(eixo, s), mul(add(mul(u, q[0]), mul(w, q[1])), c)); }
    m.abrir();
    var A = niv.map(function (v) { return N.map(function (q, i) { var p = pt([P[i][0] - q.d[0] * v[1], P[i][1] - q.d[1] * v[1]], v[0]); return q.v ? [m.v(p, dir(q.a, v[2], v[3])), m.v(p, dir(q.b, v[2], v[3]))] : (p = m.v(p, dir(q.m, v[2], v[3])), [p, p]); }); });
    for (k = 0; k + 1 < A.length; k++) for (i = 0; i < n; i++) { j = (i + 1) % n; m.t(A[k][i][1], A[k][j][0], A[k + 1][j][0]); m.t(A[k][i][1], A[k + 1][j][0], A[k + 1][i][1]); }
    var c0 = m.v(O, mul(eixo, -1)), c1 = m.v(add(O, mul(eixo, e * MM)), eixo), z = A.length - 1;
    for (i = 0; i < n; i++) { j = (i + 1) % n; m.t(c0, A[0][j][0], A[0][i][1]); m.t(c1, A[z][i][1], A[z][j][0]); }
    m.fechar();
  }
  function acabamentoDocol(C, d, fr, h, dn, lod) {
    var A = acabamentoDe(dn), F = FORMA_ACAB, longe = lod === "longe", medio = lod === "medio", fino = lod === "icone", mc = new Malha(), mv = new Malha(), ms = new Malha(), sg = longe ? 14 : medio ? 20 : fino ? 64 : 28, sp = longe ? 8 : fino ? 32 : 18;
    var O = add(C, mul(fr, h * MM)), R0 = A.D / 2, S = fino ? A.saia : A.saia.filter(function (q, i) { return i % 2 === 0; }), L = A.T - F.espVolante, zz = nrmz(cross(d, fr)), top = S[S.length - 1], rP = F.pino;
    function eixoFr(z) { return add(O, mul(fr, z * MM)); }
    /* canopla: chapa cromada OCA (a boca encosta na parede), com o rebaixo por onde o pino entra */
    var lado = [[0, R0 - 1.3], [0, R0], [F.aba, R0], [F.aba + 0.55, R0 - 0.14]].concat(S, [[A.H - 0.5, top[1] - 0.75], [A.H, top[1] - 1.7], [A.H, F.furo], [A.H - F.rebaixo, F.furo]]);
    lado = lado.map(function (q, i) {   /* a saia côncava sai lisa: a normal de cada ponto de dentro dela é a média dos dois trechos */
      if (i < 5 || i > 2 + S.length) return q;
      var a = lado[i - 1], b = lado[i + 1], x1 = -(q[1] - a[1]), y1 = q[0] - a[0], l1 = Math.sqrt(x1 * x1 + y1 * y1), x2 = -(b[1] - q[1]), y2 = b[0] - q[0], l2 = Math.sqrt(x2 * x2 + y2 * y2), nx = x1 / l1 + x2 / l2, ny = y1 / l1 + y2 / l2, ln = Math.sqrt(nx * nx + ny * ny);
      return [q[0], q[1], nx / ln, ny / ln];
    });
    varrer(mc, reta(O, fr), escala(lado.concat([[A.H - F.rebaixo, rP * 0.7], [A.H - F.rebaixo - 1.2, rP * 0.7], [F.aba + 1, R0 - 2.2]])), sg, true);
    /* pino: a luva da canopla e o cubo do volante, com a emenda entre os dois. Acetinado como o volante (na foto ele é claro; no espelho da canopla saía preto) */
    var z0 = A.H - F.rebaixo + 0.1; varrer(mv, reta(eixoFr(z0), fr), escala([[0, 0], [0, rP], [A.emenda - z0 - 0.35, rP], [A.emenda - z0, rP - 0.35], [A.emenda - z0 + 0.35, rP], [L - z0 + 0.3, rP * 1.015], [L - z0 + 0.3, 0]]), sp, false);
    if (!longe) varrer(ms, reta(add(eixoFr(A.parafuso), mul(zz, -(rP - 0.7) * MM)), mul(zz, -1)), escala([[0, 0], [0, 2.1], [0.75, 2.1], [0.75, 0]]), 12, false);   /* o parafuso allen que prende o volante no cubo */
    var Re = Math.sqrt(A.V * A.V / 4 - F.pontaMeia * F.pontaMeia), P = contornoEstrela(Re, F.pontaMeia, F.ventre, longe ? 5 : medio ? 8 : fino ? 20 : 12), cg = Math.cos(F.giro), sn = Math.sin(F.giro);
    var u = add(mul(d, cg), mul(zz, sn)), w = cross(fr, u); placaBoleada(mv, eixoFr(L), u, w, fr, P, F.espVolante, F.quina, longe ? 1 : fino ? 4 : 2, 0.8);
    /* por dentro da canopla é escuro; no rebaixo do topo, a sombra leve da foto; e a emenda do pino, um risco */
    if (!longe) [mc, mv].forEach(function (m, qual) { for (var i = 0; i < m.pos.length / 3; i++) { var p = sub([m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]], O), z = dot(p, fr) / MM, r = Math.sqrt(Math.max(0, dot(p, p) / MM / MM - z * z)), nm = [m.nrm[i * 3], m.nrm[i * 3 + 1], m.nrm[i * 3 + 2]], nr = dot(nm, p) - dot(nm, fr) * z * MM;
      if (qual) sombreia(m, i, z < z0 + 0.2 ? 0.5 : Math.abs(z - A.emenda) < 0.1 && r < rP - 0.2 ? 0.7 : 0);
      else sombreia(m, i, z > 1 && z < A.H - F.rebaixo - 0.5 ? (nr < -1e-9 ? 1 : 0) : z > 1 && z < A.H - F.rebaixo + 0.2 && r < F.furo + 0.1 ? 0.6 : 0); } });
    fechaSombra(mv);
    fechaSombra(mc);
    var out = [cascaSaida(mc, "cromado"), cascaSaida(mv, "cromadoAcetinado")]; if (ms.idx.length) out.push(cascaSaida(ms, "fenda")); return out;
  }
  /* o registro COM ACABAMENTO: o corpo é a base de embutir da ficha (latão fundido, sextavado, anel roscado); a canopla e o volante cromados ficam os de quem chama */
  function comBaseDocol(r, a, o, C, d, fr) {
    var b = registroDocol(a.acessorio === "registro_gaveta" ? "gaveta_base" : "pressao_base", a, { lod: o.lod, coberto: true }, C, d, fr);
    /* ⚠ o acabamento é o da FICHA (pág. 44, "Acabamento para registro DocolBase": serve à base de gaveta e à de pressão), no lugar da canopla medida em outra família e da cruzeta
       desenhada de memória; e fica no MEIO da peça: a família medida trazia a canopla 7 mm fora do centro e ela saía do lado do anel roscado */
    var cromo = r.partes.filter(function (p) { return p.papel !== "latao" && p.papel !== "marca"; });
    if (r.medida) { var tb = (((dados().pecas || {}).registro || {})[a.acessorio] || {})[String(a.dn)], hT = tb ? tb.altura - tb.corpo / 2 : b.cotas.topoHaste, hc = o.canopla > 0 ? o.canopla : Math.max(hT * 0.55, hT - 32); cromo = acabamentoDocol(C, d, fr, hc, a.dn, o.lod); r.cotas = cotaAcabamento(r.cotas || {}, a.dn, hc); }
    r.partes = b.partes.concat(cromo);
    if (r.cotas) { r.cotas.corpo = b.cotas.corpo; r.cotas.fonteCorpo = b.cotas.fonte; }
    return r;
  }
  /* nos outros materiais (PPR, CPVC) a rede entrega o tubo na face da família, mais longe que a peça da ficha: o niple de latão fecha o vão, senão o registro ficava solto no ar */
  function niplesDoRegistro(ml, C, d, h, hT, rI, segs) {
    if (hT - h < 0.5) return;
    [1, -1].forEach(function (sg) { varrer(ml, reta(add(C, mul(d, sg * (h - 1) * MM)), mul(d, sg)), escala([[0, 0], [0, rI * 1.04], [hT - h + 1, rI * 1.04], [hT - h + 1, 0]]), segs, false); });
  }
  function registroDocol(tipo, a, o, C, d, fr) {
    var T = DOCOL_REG[tipo], dn = +a.dn || 25, k = null, e = 1, K = {}, x;
    Object.keys(T).forEach(function (q) { if (+q > 0 && (k == null ? +q >= dn - 0.5 : false)) k = +q; });
    if (k == null) { Object.keys(T).forEach(function (q) { if (+q > 0) k = +q; }); e = Math.max(1, dn / k); }   /* DN acima da ficha: a maior peça na escala do tubo, a conferir */
    for (x in T[k]) K[x] = T[k][x] * e;
    var longe = o.lod === "longe", segs = longe ? 10 : o.lod === "icone" ? 44 : o.lod === "medio" ? 18 : 22, mf = new Malha(), ml = new Malha(), mv = new Malha(), ma = new Malha();
    var Lff = num(a.comprimento, 0) > 0 ? num(a.comprimento, 0) / MM : K.B, B = Math.min(K.B, Lff), rE = K.C - K.H, z0 = K.D - rE, topo, fund = null, lodF = a.variante === "acabamento" && o.lod !== "icone" ? "embutido" : o.lod;   /* com acabamento o corpo fica dentro da parede: malha mais larga */
    function eixoFr(z) { return add(C, mul(fr, z * MM)); }
    if (tipo === "gaveta_base") {
      fund = corpoGaveta(mf, ml, C, d, fr, K, B, z0, segs, longe, lodF);
      var rc = 11 * Math.max(1, K.B / 48), S = K.J - z0;
      var FG = FORMA_REG.castelo_gaveta, tH = S * FG.tampaH; facetado(mf, eixoFr(z0 - 0.3), fr, [[0, 0], [0, rc * FG.tampa], [tH * 0.7, rc * FG.tampa * 0.96], [tH, rc * FG.tampa * 0.82], [tH, 0]], 6, 0, longe ? 0 : 0.5, o.lod === "icone");   /* a tampa sextavada do corpo */
      casteloDocol(ml, C, fr, z0 + tH * 0.85, K.J, rc, true, segs, longe || o.coberto, o.coberto, FG, o.lod); topo = K.J;
    } else if (tipo === "pressao_base") {
      fund = corpoPressao(mf, ml, C, d, fr, K, B, { r: 12.9 * e, z: z0 }, true, segs, longe, lodF);
      var Sp = K.J - z0;
      var FP = FORMA_REG.castelo_pressao, rT6 = 11 * e * FP.tampa, tP = Sp * FP.tampaH; facetado(ml, eixoFr(z0 - 0.3), fr, [[0, 0], [0, rT6 * 0.95], [0.5, rT6], [tP * 0.95, rT6], [tP, rT6 * 0.95], [tP, 0]], 6, 0, longe ? 0 : 0.5, o.lod === "icone");   /* o sextavado do castelo */
      casteloDocol(ml, C, fr, z0 + tP, K.J, 11 * e, false, segs, longe || o.coberto, o.coberto, FP, o.lod); topo = K.J;
    } else {
      fund = corpoPressao(mf, ml, C, d, fr, K, B, { r: 11.5 * e, z: z0 - 1.8 * e }, false, segs, longe, o.lod);
      var G = K.H - z0, y = function (f) { return z0 + G * f; }, V = FORMA_REG.volante_pressao, u11 = 11 * e, zC = y(V.cuboZ), w1 = 0.025, w2 = w1 + V.sextH - 0.015, w3 = w2 + V.coneH - 0.01, w4 = w3 + 0.04, ct6 = longe ? 0 : 0.5;
      varrer(ml, reta(eixoFr(z0 - 2 * e), fr), escala([[0, 0], [0, 12.4 * e], [0.5, 12.8 * e], [2.9 * e, 12.8 * e], [3.4 * e, 12.2 * e], [3.4 * e, 0]]), segs, false);   /* o aro usinado do assento */
      facetado(mf, eixoFr(y(w1)), fr, [[0, 0], [0, u11 * V.sext], [G * V.sextH * 0.9, u11 * V.sext], [G * V.sextH, u11 * V.sext * 0.9], [G * V.sextH, 0]], 6, 0, ct6, o.lod === "icone");   /* castelo: sextavado, cone, colar e porca do engaxetamento */
      varrer(mf, reta(eixoFr(y(w2)), fr), escala([[0, 0], [0, u11 * V.cone], [G * V.coneH * 0.9, u11 * V.cone * 0.925], [G * V.coneH, u11 * V.cone * 0.83], [G * V.coneH, 0]]), segs, false);
      varrer(ml, reta(eixoFr(y(w3)), fr), escala([[0, 0], [0, u11 * V.porca * 0.82], [G * 0.045, u11 * V.porca * 0.82], [G * 0.045, 0]]), segs, false);
      facetado(ml, eixoFr(y(w4)), fr, [[0, 0], [0, u11 * V.porca * 0.94], [0.5, u11 * V.porca], [G * V.porcaH * 0.85, u11 * V.porca], [G * V.porcaH, u11 * V.porca * 0.92], [G * V.porcaH, 0]], 6, 0, ct6, o.lod === "icone");
      varrer(ml, reta(eixoFr(y(w4 + V.porcaH * 0.9)), fr), escala([[0, 0], [0, u11 * V.haste], [K.H - y(w4 + V.porcaH * 0.9) - 1, u11 * V.haste], [K.H - y(w4 + V.porcaH * 0.9) - 1, 0]]), longe ? 8 : 18, false);
      volantePreto(mv, ml, C, fr, d, K.A, K.H, zC, u11 * V.cubo, longe, V); topo = K.H;
    }
    if (a.material === "pvc_soldavel" && !a.base) adaptadoresDoRegistro(ma, C, d, a.dn, B / 2, Lff / 2, rE, segs);
    else if (!a.base) niplesDoRegistro(ml, C, d, B / 2, Lff / 2, K.rI, segs);
    var partes = [cascaSaida(mf, "latao_fundido"), cascaSaida(ml, "latao")];
    /* a marca em relevo no corpo, como na foto: textura no nível perto (na pressão corre ao longo do tubo; na gaveta, em volta do corpo oval) */
    var RL = real();
    if (fund && (o.lod === "perto" || o.lod === "icone") && !o.coberto) {
      var bt = BITOLA[k] && e === 1 ? BITOLA[k] : null, hL = rE * 0.29, it = [];
      if (tipo === "gaveta_base") { it.push({ t: "DOCOL", h: hL, u: 0, v: -rE * 0.02 }); if (bt) it.push({ b: bt, h: hL * 1.5, u: 0, v: rE * 0.75 }); }
      else if (tipo === "pressao_base") { it.push({ seta: rE * 1.3, h: hL * 1.1, u: 0, v: -rE * 0.02 }); if (bt) it.push({ b: bt, h: hL * 1.9, u: 0, v: rE * 0.86 }); }
      else it.push({ t: "DOCOL", h: hL * 0.8, u: 0, v: rE * 0.3 }, { t: "BRAZIL", h: hL * 0.8, u: 0, v: -rE * 0.12 });
      gravaFundido(mf, fund, it, C, d, fr); partes[0] = cascaSaida(mf, "latao_fundido");
    } else if (!fund && RL && !longe && o.lod !== "medio") {
      var hM = rE * 0.42, lM = hM * 3, zz = cross(d, fr), fx, mG = new Malha();
      if (tipo === "gaveta_base") fx = RL.faixa(eixoFr(rE * 0.1), fr, zz, (Math.max(B * 0.345, rE * 1.04) + 0.35) * MM, -hM / 2 * MM, hM / 2 * MM, lM / rE, 12, 1, null, true);
      else fx = RL.faixa(C, d, zz, rE * MM, -lM / 2 * MM, lM / 2 * MM, hM / rE, 6, 10, function (q) { var t = q / MM; return (Math.max(rE * 0.8, Math.sqrt(Math.max(0, rE * rE - t * t))) + 0.35) * MM; });
      mG.pos = fx.pos; mG.nrm = fx.nrm; mG.idx = fx.idx; mG.uv = fx.uv; mG.cascas = [];
      partes.push({ papel: "marca", malha: mG, texto: "DOCOL", aspecto: lM / hM, cor: "#B58D55" });
    }
    if (mv.idx.length) partes.push(cascaSaida(mv, "volantePreto"));
    if (ma.idx.length) partes.push(cascaSaida(ma, "adaptador"));
    return { partes: partes, frente: fr, aConferir: e !== 1, comprimento: Lff * MM,
             cotas: { origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. " + T.pag + " — " + T.nome, faceAFace: K.B, topoHaste: topo, volante: K.A || null, corpo: 2 * rE, altura: rE + topo,
                      aConferir: e !== 1 ? "DN fora da ficha: proporção do DN " + k : "degraus do castelo, filetes e gomos em proporção da foto (a ficha cota face a face, alturas e volante)" } };
  }

  /* ---------- VÁLVULAS DE RETENÇÃO DE BRONZE: horizontal, vertical e de pé com crivo (28/12/2026) ----------
     O traçado punha um cilindro com tampa sextavada na horizontal, a MESMA peça deitada na vertical e um registro de gaveta com volante no lugar da de pé com crivo. Agora
     é a peça do Catálogo Geral Docol: pág. 247 (horizontal), 248 (vertical) e 249 (sucção, de pé com crivo); fotos img/hid-fotos/docol-valvula-retencao-*.jpg. Cotas da ficha (mm):
       horizontal  A entre faces do sextavado · B comprimento · C altura total · D Ø dos discos da tampa
       vertical    A Ø do bojo · B comprimento · C entre faces do oitavado
       de pé       A Ø do bojo · B comprimento (com o crivo) · C entre faces do oitavado
     O resto (onde o bojo começa e acaba, discos, parafuso do eixo, janelas do crivo) é lido no DESENHO da ficha, em fração da cota: FORMA_RET.
     ⚠ a retenção só passa num sentido: `dir` do tubo vai da entrada para a saída, a seta gravada aponta para ele, e o crivo fica na ENTRADA. */
  var RETENCAO_DOCOL = {   // hid:ok cotas da ficha Docol (mm) — produto, não norma
    horizontal: { 20: { A: 27, B: 64, C: 57, D: 33 }, 25: { A: 32, B: 68, C: 63, D: 39 }, 32: { A: 41, B: 87, C: 79, D: 44 }, 40: { A: 51, B: 97, C: 94, D: 52 }, 50: { A: 60, B: 110, C: 109, D: 58 },
      60: { A: 70, B: 130, C: 125, D: 79 }, 75: { A: 86, B: 155, C: 154, D: 100 }, 85: { A: 100, B: 176, C: 169, D: 118 }, 110: { A: 128, B: 210, C: 198, D: 139 }, pag: 247, nome: "Válvula de Retenção Horizontal" },
    vertical: { 25: { A: 34, B: 54, C: 30 }, 32: { A: 43, B: 67, C: 38 }, 40: { A: 56, B: 74, C: 48 }, 50: { A: 65, B: 80, C: 54 }, 60: { A: 80, B: 110, C: 68 }, 75: { A: 102, B: 106, C: 86 },
      85: { A: 122, B: 118, C: 98 }, 110: { A: 156, B: 154, C: 122 }, pag: 248, nome: "Válvula de Retenção Vertical" },
    pe_crivo: { 25: { A: 34, B: 66, C: 30 }, 32: { A: 43, B: 86, C: 38 }, 40: { A: 56, B: 96, C: 48 }, 50: { A: 65, B: 107, C: 54 }, 60: { A: 80, B: 125, C: 68 }, 75: { A: 102, B: 142, C: 86 },
      85: { A: 122, B: 174, C: 98 }, 110: { A: 156, B: 220, C: 122 }, pag: 249, nome: "Válvula de Sucção (de pé com crivo)" }
  };
  /* frações lidas no desenho. horizontal: ponta × B · ventre (o fundo do corpo) × C · pescoço × meia face · alturas do eixo ao topo da tampa (0 a 1) · torre, sextavado × D/2 · parafuso do eixo × B e altura.
     vertical e de pé: alturas ao longo do comprimento (0 = saída, em cima; 1 = entrada) · raios × meia cota */
  var FORMA_RET = {
    horizontal: { ponta: 0.2, ventre: 0.271, pescoco: 0.86, torre: 0.93, raiz: 0.29, disco0: 0.535, disco1: 0.645, disco2: 0.665, disco3: 0.772, sext0: 0.795, sext: 0.829, eixoX: 0.2254, eixoY: 0.385, eixoR: 0.08, eixoPino: 0.064 },
    vertical: { oit: 0.2, bojo0: 0.29, bojo1: 0.46, cinta0: 0.575, cinta1: 0.672, junta: 0.694, oit2: 0.724, cinta: 0.98 },
    pe_crivo: { oit: 0.155, bojo0: 0.24, bojo1: 0.353, cinta0: 0.443, cinta1: 0.511, junta: 0.527, aba: 0.555, abaR: 0.93, cesto0: 0.58, cestoR: 0.767, cinta: 0.99, linhas: 5, colunas: 5, janela0: 0.629, passo: 0.074, janelaH: 0.044, janelaA: 31 }   /* altura e largura da janela pela FOTO (a linha do desenho, fina, dava 0,037 e 29,4°) */
  };
  /* O CRIVO: cano de parede e, fechado no fundo, com linhas × colunas de janelas. Tudo numa casca só (a parede das janelas incluída): volume e corte saem certos. z0 = começo do cesto; alturas ao longo de `eixo` (mm) */
  function crivo(m, O, eixo, ref, R, e, z0, z1, J, nA) {
    var i0 = m.pos.length / 3, u = nrmz(sub(ref, mul(eixo, dot(ref, eixo)))), w = cross(eixo, u), Z = [z0], i, j, k, meia = J.meia * Math.PI / 180, A = [], cheio = [], pa = 2 * Math.PI / J.colunas, nv = Math.max(1, Math.round(nA / J.colunas / 2)), ri = R - e, zf = z1 - e;
    for (i = 0; i < J.linhas; i++) Z.push(J.z[i] - J.h / 2, J.z[i] + J.h / 2); Z.push(zf);
    var dq = J.h * 0.42 / R;   /* a ponta da janela é redonda (fresa): a última fatia fecha para o meio dela */
    for (j = 0; j < J.colunas; j++) { var cj = (j + 0.5) * pa; A.push([cj - meia, true, 0.3]); for (k = 0; k < nv; k++) A.push([cj - meia + dq + 2 * (meia - dq) * k / Math.max(1, nv - 1), true, 1]); A.push([cj + meia, false, 0.3]); A.push([cj + pa / 2, false, 1]); }
    var n = A.length, nz = Z.length;
    function zt(ia, iz) { var f = A[(ia + n) % n][2], z = Z[iz]; if (f === 1 || iz < 1 || iz > nz - 2) return z; var c = J.z[(iz - 1) >> 1]; return c + (z - c) * f; }
    function pt(a, r, z) { return add(O, add(mul(eixo, z * MM), add(mul(u, Math.cos(a) * r * MM), mul(w, Math.sin(a) * r * MM)))); }
    function nr(a, s) { return add(mul(u, Math.cos(a) * s), mul(w, Math.sin(a) * s)); }
    function q4(p0, p1, p2, p3, n0, n1, n2, n3) { var a = m.v(p0, n0), b = m.v(p1, n1), c = m.v(p2, n2), d0 = m.v(p3, n3); m.t(a, b, c); m.t(a, c, d0); }
    function vazio(ia, iz) { return iz > 0 && iz < nz - 2 && iz % 2 === 1 && A[(ia + n) % n][1]; }
    m.abrir();
    for (j = 0; j < n; j++) {
      var a0 = A[j][0], a1 = j + 1 < n ? A[j + 1][0] : A[0][0] + 2 * Math.PI, o0 = nr(a0, 1), o1 = nr(a1, 1), d0 = nr(a0, -1), d1 = nr(a1, -1), nm = nr((a0 + a1) / 2, 1);
      for (i = 0; i < nz - 1; i++) {
        var za0 = zt(j, i), zb0 = zt(j, i + 1), za1 = zt(j + 1, i), zb1 = zt(j + 1, i + 1); if (vazio(j, i)) {
          /* as paredes da janela: as duas pontas, só na divisa com o cheio, e as de cima e de baixo */
          if (!vazio(j - 1, i)) { var t0 = nr(a0 + Math.PI / 2, 1); q4(pt(a0, R, za0), pt(a0, ri, za0), pt(a0, ri, zb0), pt(a0, R, zb0), t0, t0, t0, t0); }
          if (!vazio(j + 1, i)) { var t1 = nr(a1 - Math.PI / 2, 1); q4(pt(a1, ri, za1), pt(a1, R, za1), pt(a1, R, zb1), pt(a1, ri, zb1), t1, t1, t1, t1); }
          var ne = mul(eixo, -1); q4(pt(a0, ri, za0), pt(a0, R, za0), pt(a1, R, za1), pt(a1, ri, za1), eixo, eixo, eixo, eixo); q4(pt(a0, R, zb0), pt(a0, ri, zb0), pt(a1, ri, zb1), pt(a1, R, zb1), ne, ne, ne, ne);
          continue;
        }
        q4(pt(a0, R, za0), pt(a1, R, za1), pt(a1, R, zb1), pt(a0, R, zb0), o0, o1, o1, o0); q4(pt(a1, ri, za1), pt(a0, ri, za0), pt(a0, ri, zb0), pt(a1, ri, zb1), d1, d0, d0, d1);
      }
      /* fundo: a quina arredondada, o lado de fora e o de dentro; e a borda de cima, que entra na aba */
      var zq = z1 - e * 0.45, rq = R - e * 0.45, nq = nrmz(add(nm, eixo)); q4(pt(a0, R, zf), pt(a1, R, zf), pt(a1, R, zq), pt(a0, R, zq), o0, o1, o1, o0); q4(pt(a0, R, zq), pt(a1, R, zq), pt(a1, rq, z1), pt(a0, rq, z1), nq, nq, nq, nq);
      var c0 = m.v(pt(0, 0, z1), eixo); m.t(c0, m.v(pt(a0, rq, z1), eixo), m.v(pt(a1, rq, z1), eixo)); var me = mul(eixo, -1), c1 = m.v(pt(0, 0, zf), me); m.t(c1, m.v(pt(a1, ri, zf), me), m.v(pt(a0, ri, zf), me));
      q4(pt(a0, ri, z0), pt(a1, ri, z0), pt(a1, R, z0), pt(a0, R, z0), me, me, me, me);
    }
    m.fechar();
    /* por dentro o cesto é um copo quase fechado: escuro na foto. Devolve os vértices de dentro para a sombra de contato */
    var dentro = [], nTot = m.pos.length / 3; for (i = i0; i < nTot; i++) { var x = [m.pos[i * 3] - O[0], m.pos[i * 3 + 1] - O[1], m.pos[i * 3 + 2] - O[2]], h = dot(x, eixo), rd = sub(x, mul(eixo, h)), nn = [m.nrm[i * 3], m.nrm[i * 3 + 1], m.nrm[i * 3 + 2]]; if (dot(rd, nn) < -1e-6 || (dot(nn, eixo) < -0.9 && dot(rd, rd) < ri * ri * MM * MM * 1.001 && h > (z1 - e * 1.5) * MM)) dentro.push([i, 1]);
      else if (h > (z0 + 1) * MM && h < (zf - 0.5) * MM && dot(rd, nn) < 0.3 * Math.sqrt(dot(rd, rd))) dentro.push([i, 0.88]); }   /* as paredes das janelas: na foto só a face de fora do cesto pega luz */
    return dentro;
  }
  /* a cota da ficha no DN pedido; fora da ficha, a do DN mais perto na escala do tubo (a conferir) */
  function daFicha(T, dn) {
    var ks = Object.keys(T).filter(function (q) { return +q > 0; }).map(Number).sort(function (a, b) { return a - b; }), k = ks.filter(function (q) { return q >= dn - 0.5; })[0] || ks[ks.length - 1], e = T[dn] ? 1 : dn / k, K = {}, x;
    for (x in T[k]) K[x] = T[k][x] * e; return { K: K, e: e, k: k };
  }
  function retencaoDocol(a, o, C, d, fr) {
    var dn = +a.dn || 25, tipo = a.variante === "pe_crivo" ? "pe_crivo" : Math.abs(d[1]) > 0.9 ? "vertical" : "horizontal", T = RETENCAO_DOCOL[tipo], fi = daFicha(T, dn), K = fi.K, V = FORMA_RET[tipo], PMt = dep("HidPecaMotor", "./hidpecamotor.js");
    var longe = o.lod === "longe" || !PMt, ico = o.lod === "icone", segs = longe ? 10 : ico ? 48 : o.lod === "medio" ? 18 : 24, mf = new Malha(), mu = new Malha(), mj = new Malha(), ma = new Malha(), ct = longe ? 0 : 0.5;
    var Lff = num(a.comprimento, 0) > 0 ? num(a.comprimento, 0) / MM : K.B, B = K.B, h = B / 2, partes, rI, topo, i, escuro = null;
    function em(p, z, e2) { return add(p, mul(e2, z * MM)); }
    if (tipo === "horizontal") {
      if (Math.abs(d[1]) < 0.9) fr = nrmz(sub([0, 1, 0], mul(d, d[1])));   /* a tampa fica PARA CIMA: a portinhola fecha com o peso dela */
      var zz = cross(d, fr), rA = K.A / 2, rN = rA * V.pescoco, rb = Math.max(K.C * V.ventre, rN * 1.03), S = K.C - Math.max(rb, rA), rT = K.D / 2 * V.torre, Lp = B * V.ponta, xE = -B * V.eixoX, yE = S * V.eixoY, rP = B * V.eixoR, e0 = h - Lp + 0.8; topo = S; rI = Math.min(ROSCA_INT[dn] || rA * 0.84, rA * 0.86);
      /* S = do eixo ao topo: a altura C da ficha conta do ponto mais baixo, que nas de 3" e 4" é o sextavado da ponta e não o ventre */
      var rk = rA * V.raiz, zB = K.D / 2 * 1.0, R2 = (e0 * e0 + (rb - rN) * (rb - rN)) / (2 * (rb - rN));   /* R2 = raio do arco do ventre no comprimento */
      var conta = function (x, y, z) {
        var r = Math.sqrt(y * y + z * z), ax = Math.min(Math.abs(x), e0), rx = rb - R2 + Math.sqrt(Math.max(0, R2 * R2 - ax * ax)), c = Math.max(r - rx, Math.abs(x) - e0), t = PMt.cilindro(y - S * V.disco0 / 2 - 0.4, Math.sqrt(x * x + z * z), S * V.disco0 / 2 + 0.4, rT, 0.4);
        var s = PMt.junta(c, t, rk), px = x - xE, py = y - yE; return PMt.junta(s, PMt.cilindro(z + zB / 2, Math.sqrt(px * px + py * py), zB / 2, rP, 0.6), rk * 0.5);
      };
      if (!longe) {
        var ps = rA * (ico ? 0.075 : o.lod === "medio" ? PASSO_EMBUTIDO : PASSO_FUNDIDO), fo = Math.max(3, ps * 0.8), R = Math.max(rb, rT, zB) + fo, g = PMt.fundido(conta, [-e0 - fo, -rb - fo, -R, e0 + fo, S * V.disco0 + fo, R], ps, pontas(ico ? "icone" : "", e0, e0, rA)); poeFundido(mf, g, C, d, fr, zz);
      } else { varrer(mf, reta(em(C, -e0, d), d), escala([[0, 0], [0, rN], [e0, rb], [2 * e0, rN], [2 * e0, 0]]), segs, false); varrer(mf, reta(C, fr), escala([[0, 0], [0, rT], [S * V.disco0, rT], [S * V.disco0, 0]]), segs, false); }
      [1, -1].forEach(function (sg) { bolsaRoscada(mf, mu, em(C, sg * h, d), mul(d, -sg), rA / Math.cos(Math.PI / 6) / FORMA_REG.ponta.quina, Lp / FORMA_REG.ponta.aro, rI, segs, longe, 6, ico ? Lp * 1.7 : 0, ico, faseFace(mul(d, -sg), fr, 6), 0.16, true); });
      /* os dois discos usinados com a fresta da junta, o cone e o sextavado da tampa */
      var y0 = S * V.disco0, y1 = S * V.disco1, y2 = S * V.disco2, y3 = S * V.disco3, y4 = S * V.sext0, rD = K.D / 2;
      varrer(mu, reta(em(C, y0 - 0.3, fr), fr), escala([[0, 0], [0, rD * 0.985], [0.5, rD], [y1 - y0 + 0.1, rD], [y1 - y0 + 0.3, rD * 0.99], [y1 - y0 + 0.3, 0]]), segs, false);
      varrer(mj, reta(em(C, y1 - 0.1, fr), fr), escala([[0, 0], [0, rD * 0.93], [y2 - y1 + 0.2, rD * 0.93], [y2 - y1 + 0.2, 0]]), segs, false);
      varrer(mu, reta(em(C, y2, fr), fr), escala([[0, 0], [0, rD], [(y3 - y2) * 0.45, rD], [(y3 - y2) * 0.45, 0]]), segs, false);   /* a cinta usinada do disco de cima; daí para cima é fundição áspera */
      varrer(mf, reta(em(C, y2 + (y3 - y2) * 0.43, fr), fr), escala([[0, 0], [0, rD * 0.998], [(y3 - y2) * 0.32, rD * 0.99], [(y3 - y2) * 0.52, rD * 0.94], [(y3 - y2) * 0.6, rD * 0.86], [y4 - y2 - (y3 - y2) * 0.4, rD * V.sext * 0.92], [y4 - y2 - (y3 - y2) * 0.4, 0]]), segs, false);
      facetado(mf, em(C, y3 + (y4 - y3) * 0.3, fr), fr, [[0, 0], [0, rD * V.sext], [(S - y4) * 0.94, rD * V.sext * 0.97], [S - y3 - (y4 - y3) * 0.3, rD * V.sext * 0.88], [S - y3 - (y4 - y3) * 0.3, 0]], 6, faseFace(fr, d, 6), ct * 0.35, ico);
      /* o parafuso do eixo da portinhola: a face usinada do ressalto e a cabeça sextavada, no lado da entrada */
      var Pe = add(add(em(C, xE, d), mul(fr, yE * MM)), mul(zz, -zB * MM)), nz = mul(zz, -1); varrer(mu, reta(em(Pe, -0.6, nz), nz), escala([[0, 0], [0, rP * 0.98], [1.1, rP * 0.98], [1.4, rP * 0.9], [1.4, 0]]), longe ? 8 : segs, false);
      facetado(mu, em(Pe, 0.8, nz), nz, [[0, 0], [0, B * V.eixoPino], [B * 0.05, B * V.eixoPino], [B * 0.062, B * V.eixoPino * 0.86], [B * 0.062, 0]], 6, faseFace(nz, fr, 6), ct, ico);
      if (!longe && (ico || o.lod === "perto") && fi.e === 1) {
        var hL = rA * 0.44, it = [{ linhas: setaVazada(rA * 1.15, rA * 0.4), h: hL, u: 0, v: rA * 0.12 }]; if (BITOLA[dn]) it.push({ b: BITOLA[dn], h: rA * 0.72, u: 0, v: Math.min(yE, S * 0.36) }); gravaFundido(mf, { conta: conta, zMax: R }, it, C, d, fr);
      }
    } else {
      /* ⚠ o furo da rosca da saída vai além do oitavado (na foto é fundo e escuro): o corpo começa em anel (rf), não em disco, senão ele tampava a rosca no meio */
      /* vertical e de pé: peça de revolução no eixo do tubo, oitavado na saída. A malha é lançada da SAÍDA (0) para a ENTRADA (B). ⚠ a de pé prende na ponta do tubo: a face roscada fica onde o tubo da saída termina */
      var ex = mul(d, -1), O = tipo === "pe_crivo" ? em(C, Lff / 2, d) : em(C, h, d), rM = K.A / 2, rO = K.C / 2, rq = rO / Math.cos(Math.PI / 8), Lo = B * V.oit; topo = rM; rI = Math.min(ROSCA_INT[dn] || rO * 0.86, rO * 0.88);
      var fu = longe ? 0 : Lo * 1.5, rf = rI + 0.6 * Math.max(1, rI / 12) + 0.45, pf = longe ? [[Lo * 0.7, 0], [Lo * 0.7, rO * 0.9], [Lo * 0.92, rO]] : [[fu + 0.3, 0], [fu + 0.3, rf], [Lo * 0.7, rf], [Lo * 0.7, Math.max(rf + 0.2, rO * 0.96)], [Lo * 0.92, rO]], nb = longe ? 2 : ico ? 8 : 4, zb0 = B * V.bojo0, zb1 = B * V.bojo1, zc0 = B * V.cinta0, zc1 = B * V.cinta1, rC = rO * V.cinta, t;
      for (i = 1; i <= nb; i++) { t = i / nb; pf.push([Lo * 0.92 + (zb0 - Lo * 0.92) * (1 - Math.cos(t * Math.PI / 2)) * 0.6 + (zb0 - Lo * 0.92) * 0.4 * t, rO + (rM - rO) * Math.sin(t * Math.PI / 2)]); }
      for (i = 0; i <= nb; i++) { t = i / nb; pf.push([zb1 + (zc0 - zb1) * (0.75 * t + 0.25 * t * t), rM - (rM - rC) * (1 - Math.cos(t * Math.PI / 2))]); }
      pf.push([zc1, rC], [zc1, 0]);
      varrer(mf, reta(O, ex), escala(pf), segs + 6, false);
      bolsaRoscada(mf, mu, O, ex, rq / FORMA_REG.ponta.quina, Lo / FORMA_REG.ponta.aro, rI, segs, longe, 8, fu, ico, faseFace(ex, fr, 8) + Math.PI / 8, 0.2, true);
      var rJ = tipo === "vertical" ? rC * 1.03 : (rC + rM * V.abaR) / 2; varrer(mj, reta(em(O, zc1 - 0.1, ex), ex), escala([[0, 0], [0, rJ], [B * V.junta - zc1 + 0.2, rJ], [B * V.junta - zc1 + 0.2, 0]]), segs, false);   /* a junta vermelha entre as duas metades */
      if (tipo === "vertical") {
        var z5 = B * V.junta, z6 = B * V.oit2; varrer(mf, reta(em(O, z5, ex), ex), escala([[0, 0], [0, rC * 0.985], [(z6 - z5) * 0.5, rC * 0.97], [z6 - z5 + 0.4, rO * 0.985], [z6 - z5 + 0.4, 0]]), segs, false);
        bolsaRoscada(mf, mu, em(O, B, ex), d, rq / FORMA_REG.ponta.quina, (B - z6) / FORMA_REG.ponta.aro, rI, segs, longe, 8, 0, ico, faseFace(d, fr, 8) + Math.PI / 8, 0.2, true);
      } else {
        var rAb = rM * V.abaR, rCe = rM * V.cestoR, za0 = B * V.junta, za1 = B * V.aba, zc = B * V.cesto0, zs = []; varrer(mf, reta(em(O, za0, ex), ex), escala([[0, 0], [0, rAb * 0.985], [0.4, rAb], [za1 - za0, rAb], [zc - za0 + 0.5, rCe * 1.02], [zc - za0 + 0.5, 0]]), segs, false);
        for (i = 0; i < V.linhas; i++) zs.push(B * (V.janela0 + V.passo * i));
        if (longe) varrer(mf, reta(em(O, zc, ex), ex), escala([[0, 0], [0, rCe], [B - zc, rCe], [B - zc, 0]]), segs, false); else escuro = crivo(mf, O, ex, fr, rCe, Math.max(1.6, rCe * 0.13), zc + 0.2, B, { linhas: V.linhas, colunas: V.colunas, z: zs, h: B * V.janelaH, meia: V.janelaA }, ico ? 60 : o.lod === "medio" ? 20 : 30);
      }
      if (!longe && (ico || o.lod === "perto") && fi.e === 1) {
        /* DOCOL em volta do bojo, lido de pé, com a saída para cima */
        var zM = B * (V.bojo0 + V.bojo1) / 2 - B * 0.004, ladoV = cross(d, fr), hD = rM * 0.29;
        var g2 = PMt.relevo(function (x, y, z) { return Math.sqrt(x * x + z * z) - rBojo(pf, zM - y); }, PMt.palavra("DOCOL", hD), rM + 4, { larg: hD * 0.2, alt: hD * 0.11, passo: hD * 0.45 });
        if (g2.idx.length) poeFundido(mf, g2, em(O, zM, ex), ladoV, d, fr);
      }
    }
    if (tipo !== "pe_crivo") { if (a.material === "pvc_soldavel" && !a.base) adaptadoresDoRegistro(ma, C, d, a.dn, h, Lff / 2, (tipo === "horizontal" ? K.A : K.C) / 2, segs); else if (!a.base) niplesDoRegistro(mu, C, d, h, Lff / 2, rI, segs); }
    if (escuro) escuro.forEach(function (q) { sombreia(mf, q[0], q[1]); }); fechaSombra(mf); fechaSombra(mu);
    partes = [cascaSaida(mf, "latao_fundido"), cascaSaida(mu, "latao")]; if (mj.idx.length) partes.push(cascaSaida(mj, tipo === "horizontal" ? "anel" : "vedacaoVermelha")); if (ma.idx.length) partes.push(cascaSaida(ma, "adaptador"));
    return { partes: partes, frente: fr, aConferir: fi.e !== 1, comprimento: Lff * MM,
             cotas: { origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. " + T.pag + " — " + T.nome, faceAFace: K.B, corpo: tipo === "horizontal" ? K.A : K.A, altura: tipo === "horizontal" ? K.C : K.A, topoHaste: topo, sextavado: tipo === "horizontal" ? K.A : K.C,
                      aConferir: fi.e !== 1 ? "DN " + dn + " fora da ficha: proporção do DN " + fi.k : "discos, bojo, parafuso do eixo e janelas do crivo lidos no desenho da ficha (ela cota comprimento, altura, bojo e faces)" } };
  }
  function rBojo(pf, z) { for (var i = 1; i < pf.length; i++) if (pf[i][0] >= z && pf[i][0] > pf[i - 1][0]) { var t = (z - pf[i - 1][0]) / (pf[i][0] - pf[i - 1][0]); return pf[i - 1][1] + (pf[i][1] - pf[i - 1][1]) * Math.max(0, t); } return 0; }
  /* a seta do sentido do fluxo como a fundição grava: só o contorno. Aponta para −u do plano da gravação, que é o sentido do tubo (gravaFundido escreve com u ao contrário de d) */
  function setaVazada(L, h) { var a = -L / 2, b = L / 2, c = a + h * 0.95, t = h * 0.2; return [[[a, 0], [c, h / 2], [c, t], [b, t], [b, -t], [c, -t], [c, -h / 2], [a, 0]]]; }

  /* o REGISTRO DE PVC SOLDÁVEL (rodada 3): bolsas soldáveis da ficha do soldável nas pontas, porcas sextavadas, bojo; o
     castelo (base sextavada, colar, coluna, degrau) e a haste com a CHAVE chata; a altura e o bojo da ficha da base
     (registros-base-cotas) quando há; o resto em proporção declarada (aConferir). Com acabamento, a canopla e a cruzeta
     cromadas por cima (a base embutida). */
  /* Amanco Wavin FTC000021 (rev. fev/2025), pág. 4 — válvula de retenção soldável: A comprimento, B Ø máximo (mm) */
  var RETENCAO_AMANCO = { "25": { A: 86.5, B: 65.5, cod: "98934" }, "32": { A: 96, B: 73.7, cod: "98935" } };
  /* REGISTRO DE ESFERA paramétrico (DN sem família medida): corpo cilíndrico central, porca de união sextavada de cada lado (maior que o corpo), bolsas soldáveis nas pontas,
     haste curta e a alavanca BORBOLETA (cubo + duas asas inclinadas) perpendicular ao tubo, para a frente (face acabada). Proporções do desenho do produto: a conferir com o catálogo do DN. */
  function registroEsfera(a, o, C, d, fr, de) {
    var seg = o.lod === "longe" ? 8 : 20, mc = new Malha(), ml = new Malha(), mw = new Malha(), zz = cross(d, fr);
    var cs = cotasConexao("pvc_soldavel", "luva", a.dn), od = cs.od, rB = od / 2 * 1.55;   /* o corpo do produto é ~1,5× o Ø externo do tubo (foto Tigre) */
    var Lff = num(a.comprimento, 0) > 0 ? num(a.comprimento, 0) / MM : rB * 3.7, h = Lff / 2;   /* comprimento total ≈ 1,85× o Ø do corpo (foto Tigre) */
    var Lend = Math.min(cs.pb + 4, Lff * 0.3), rNut = rB * 1.12, Ln = Math.min(Math.max(rB * 0.6, 8), Lff * 0.17);
    var X0 = add(C, mul(d, -h * MM));
    [1, -1].forEach(function (sg) {   /* pontas: a bolsa soldável para fora e a porca de união sextavada */
      var Fp = add(C, mul(d, sg * h * MM)), dirIn = mul(d, -sg), pf = [];
      boca(pf, 0, +1, cs); pf.push([cs.pb + transicao(cs), od / 2 * 0.98], [Lend, od / 2 * 0.98], [Lend, 0]);
      varrer(mc, reta(Fp, dirIn), escala(pf), seg, false);
      varrer(mc, reta(add(Fp, mul(dirIn, (Lend - 0.5) * MM)), dirIn), escala([[0, 0], [0, rNut * 0.96], [rNut * 0.06, rNut], [Ln - rNut * 0.06, rNut], [Ln, rNut * 0.96], [Ln, 0]]), o.lod === "longe" ? 8 : 16, false);   /* porca de união ranhurada (16 gomos) */
      varrer(mc, reta(add(Fp, mul(dirIn, (Lend + Ln - 0.5) * MM)), dirIn), escala([[0, 0], [0, rNut * 0.9], [rB * 0.18, rNut * 0.9], [rB * 0.18, 0]]), seg, false);   /* o anel da junta de união */
    });
    var x1 = Lend + Ln + rB * 0.18, Lb = Lff - 2 * x1;   /* o corpo central entre as porcas */
    varrer(mc, reta(add(X0, mul(d, x1 * MM)), d), escala([[0, 0], [0, rB * 0.86], [Lb * 0.08, rB], [Lb * 0.92, rB], [Lb, rB * 0.86], [Lb, 0]]), seg + 6, false);
    /* a haste curta e o cubo da borboleta, na normal da face acabada */
    var hH = rB * 0.4, rH = rB * 0.34, rC = rB * 0.46, hC = rB * 0.42, Q0 = rB * 0.95;
    varrer(mc, reta(C, fr), escala([[0, 0], [0, rH * 1.15], [Q0, rH * 1.15], [Q0 + hH, rH], [Q0 + hH, 0]]), seg, false);
    varrer(ml, reta(add(C, mul(fr, (Q0 + hH * 0.6) * MM)), fr), escala([[0, 0], [0, rC], [hC, rC], [hC, 0]]), seg + 4, false);
    /* as duas asas inclinadas, abertas ao longo do tubo como no produto (perfil no plano d × fr, espessura na direção zz) */
    var yb = Q0 + hH * 0.6, W = rB * 0.95, rise = rB * 0.55, tk = rB * 0.42, e = rB * 0.5;
    [1, -1].forEach(function (sg) {
      var P2 = [[0, 0], [rC * 0.9, 0], [rC + W, rise], [rC + W, rise + tk], [rC * 0.9, hC]].map(function (q) { return [q[0] * sg, q[1]]; });
      var area = 0, i, j; for (i = 0; i < P2.length; i++) { j = (i + 1) % P2.length; area += P2[i][0] * P2[j][1] - P2[j][0] * P2[i][1]; }
      var base = P2.map(function (q) { return add(add(C, mul(fr, (yb + q[1]) * MM)), add(mul(d, q[0] * MM), mul(zz, -e / 2 * MM))); });
      if (area < 0) { base.reverse(); P2.reverse(); }
      if (dot(cross(d, fr), zz) < 0) { base.reverse(); P2.reverse(); }
      prismaPoligono(mw, base, mul(zz, e * MM), P2);
    });
    return { partes: [cascaSaida(mc, "corpo"), cascaSaida(ml, "alavanca"), cascaSaida(mw, "alavanca")], frente: fr, aConferir: true, comprimento: Lff * MM,
             cotas: { corpo: rB * 2, altura: Q0 + hH + hC + rise + tk, bolsa: cs.pb, origem: "proporcao", fonte: null, aConferir: "registro de esfera sem família medida neste DN: corpo, porcas e borboleta em proporção do desenho do produto; confira no catálogo" } };
  }
  /* ---------- BaseTec: os registros de PVC SOLDÁVEL de 25 (28/12/2026) ----------
     O de pressão saía com o castelo da base de latão espetado num corpo de PVC, e o "tipo gaveta", com uma porca sextavada e uma chave chata. As peças são as do Catálogo Geral
     Docol: pág. 232 (00494700, cerâmico 1/2 volta) e pág. 235 (00536100, tipo gaveta 1/4 de volta), brancas, com a haste de latão. Cotados: comprimento B, bolsa de 18,5 no tubo
     de 25, altura da haste J (e o fim do liso, S), Ø do pescoço e o assento da canopla. O resto é lido no desenho da ficha, em mm:
       corpo   anéis ovais [altura, meio eixo ao longo do tubo, meio eixo de través] · torno: [altura, raio] do pescoço para cima.
     ⚠ a peça é mais comprida que o vão da rede (25 + 1,4 DE): o tubo entra na bolsa, como na obra, e o vão continua mandando em onde ele termina. */
  var BASETEC = {   // hid:ok cotas da ficha Docol (mm) — produto, não norma
    registro_pressao: { B: 88, S: 85, J: 95, rb: 16, pag: 232, cod: "00494700", nome: "Registro BaseTec PVC cerâmico 1/2 volta", haste: 4.8, ponta: 3.9, z0: 69, rosca: [53.6, 68.6, 11.7],
      meio: 14.3,
      corpo: [[-14.6, 9, 6], [-14.2, 13, 9], [-12.6, 16.4, 12], [-9.6, 19.2, 14.8], [-5.6, 21.3, 16.8], [-1, 22.6, 17.9], [3, 23.4, 18.3], [10, 24.6, 18.4], [15.5, 24.2, 18.5], [18, 22.6, 18.6], [21, 20.9, 18.8], [25, 19.8, 19.1], [29, 19.4, 19.3], [31, 19.4, 19.4]],
      torno: [[30.5, 19.4], [31.5, 19.5], [42, 19.5], [42.8, 19.2], [43, 18.7], [43, 18.2], [45.4, 18.2], [46, 17.6], [46, 0]], sext: [45.8, 53.8, 14], marca: [22, 19.2, 0.9] },
    registro_gaveta: { B: 84, S: 86.5, J: 99, rb: 17.6, pag: 235, cod: "00536100", nome: "Registro tipo gaveta BaseTec PVC 1/4 de volta", haste: 4.9, ponta: 4, z0: 74.5, rosca: null,
      corpo: [[-23.6, 20, 19.5], [-23.5, 21.5, 21], [-22.6, 22.6, 22.2], [-20, 23.2, 22.9], [-17, 24.3, 23.2], [-14, 25.6, 23.4], [-8, 26.4, 23.6], [0, 26.6, 23.7], [8, 26.4, 23.8], [14, 25.7, 23.9], [18, 24.9, 24], [23, 24.5, 24.2], [28, 24.6, 24.6]],
      torno: [[27.5, 24.6], [29.4, 24.9], [30.4, 24.6], [30.6, 24], [51.6, 24], [53, 23.4], [53.8, 22], [54, 20], [54, 13.4], [54.4, 12.9], [58, 12.4], [73, 12.2], [74.3, 11.6], [74.8, 10.4], [74.8, 0]], sext: null, marca: [21, 24.4, 0.75] }
  };
  /* anéis ovais empilhados em `fr`, com a normal pela inclinação dos dois trechos vizinhos (o corpo de PVC é todo adoçado) */
  function aneisOvais(m, C, d, fr, L, segs) {
    var w = cross(fr, d), n = L.length, ant = -1, k, j, t;
    function un(q) { var l = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2]) || 1; return [q[0] / l, q[1] / l, q[2] / l]; }
    var T = L.map(function (q, i) { var a = i ? un([q[0] - L[i - 1][0], q[1] - L[i - 1][1], q[2] - L[i - 1][2]]) : null, b = i < n - 1 ? un([L[i + 1][0] - q[0], L[i + 1][1] - q[1], L[i + 1][2] - q[2]]) : a; a = a || b; return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; });
    m.abrir();
    var c0 = m.v(add(C, mul(fr, L[0][0] * MM)), mul(fr, -1));
    for (k = 0; k < n; k++) {
      var q = L[k], v0 = m.pos.length / 3;
      for (j = 0; j < segs; j++) { t = 2 * Math.PI * j / segs; var co = Math.cos(t), se = Math.sin(t); m.v(add(C, add(mul(fr, q[0] * MM), add(mul(d, q[1] * co * MM), mul(w, q[2] * se * MM)))), nrmz(add(add(mul(d, q[2] * co * T[k][0]), mul(w, q[1] * se * T[k][0])), mul(fr, -(T[k][1] * q[2] * co * co + T[k][2] * q[1] * se * se))))); }
      for (j = 0; j < segs; j++) { var j2 = (j + 1) % segs; if (!k) m.t(c0, v0 + j2, v0 + j); else { m.t(ant + j, ant + j2, v0 + j2); m.t(ant + j, v0 + j2, v0 + j); } }
      ant = v0;
    }
    var c1 = m.v(add(C, mul(fr, L[n - 1][0] * MM)), fr); for (j = 0; j < segs; j++) m.t(c1, ant + j, ant + (j + 1) % segs);
    m.fechar();
  }
  function registroBasetec(a, o, C, d, fr) {
    var T = BASETEC[a.acessorio], e = num(a.dn, 25) / 25, longe = o.lod === "longe", fino = o.lod === "icone", sg = longe ? 12 : fino ? 48 : o.lod === "medio" ? 20 : 28, mc = new Malha(), mh = new Malha(), h = T.B / 2, i, P2 = [], base = [];
    var Lff = num(a.comprimento, 0) > 0 ? num(a.comprimento, 0) / MM : T.B * e, zz = cross(d, fr);
    function E(p) { return p.map(function (q) { return q.map(function (x) { return x * e; }); }); }
    function eixoFr(z) { return add(C, mul(fr, z * e * MM)); }
    aneisOvais(mc, C, d, fr, E(longe ? T.corpo.filter(function (q, k) { return k % 2 === 0 || k === T.corpo.length - 1; }) : T.corpo), sg);
    /* as duas bolsas soldáveis: 18,5 de fundo no Ø do tubo, com a boca quebrada */
    var L0 = h - 20, n0 = mc.pos.length / 3;
    [1, -1].forEach(function (s) {
      varrer(mc, reta(add(C, mul(d, s * L0 * e * MM)), mul(d, s)), escala(E([[0, 0], [0, T.rb - 0.5], [19.2, T.rb - 0.1], [19.8, T.rb - 0.4], [20, T.rb - 0.9], [20, 13.3], [19.4, 12.6], [1.5, 12.5], [1.5, 0]])), sg, false);
    });
    if (T.meio) varrer(mc, reta(add(C, mul(d, -(L0 + 0.5) * e * MM)), d), escala(E([[0, 0], [0, T.meio], [2 * L0 + 1, T.meio], [2 * L0 + 1, 0]])), sg, false);   /* o cano corrido entre as bolsas, um degrau abaixo delas */
    if (!longe) for (i = n0; i < mc.pos.length / 3; i++) { var q = sub([mc.pos[i * 3], mc.pos[i * 3 + 1], mc.pos[i * 3 + 2]], C), x = Math.abs(dot(q, d)) / MM / e, y = add(q, mul(d, -dot(q, d))), r = Math.sqrt(dot(y, y)) / MM / e; if (r < 12.7 && x < h - 0.3) sombreia(mc, i, x < h - 17 ? 0.45 : 0.22); }
    varrer(mc, reta(C, fr), escala([[T.torno[0][0] * e, 0]].concat(E(T.torno))), sg, false);
    if (T.sext) facetado(mc, eixoFr(T.sext[0]), fr, E([[0, 0], [0, T.sext[2]], [T.sext[1] - T.sext[0] - 0.8, T.sext[2]], [T.sext[1] - T.sext[0], T.sext[2] * 0.93], [T.sext[1] - T.sext[0], 0]]), 6, 0, longe ? 0 : 0.5, fino);
    if (T.rosca) {   /* a rosca de plástico do castelo, onde a canopla aperta */
      var Rr = T.rosca, pf = [[0, 0], [0, Rr[2] * 0.92]]; if (longe) pf.push([0.4, Rr[2]], [Rr[1] - Rr[0], Rr[2]]); else filetes(pf, 0.4, Rr[1] - Rr[0], Rr[2], 0.8, 1.6);
      pf.push([Rr[1] - Rr[0] + 0.5, Rr[2] * 0.9], [Rr[1] - Rr[0] + 1, Rr[2] * 0.86], [Rr[1] - Rr[0] + 1, 0]); varrer(mc, reta(eixoFr(Rr[0]), fr), escala(E(pf)), sg, false);
    }
    /* a haste de latão: o liso e a ponta estriada com o furo do parafuso */
    varrer(mh, reta(eixoFr(T.z0), fr), escala(E([[0, 0], [0, T.haste], [T.S - T.z0 - 0.5, T.haste], [T.S - T.z0, T.haste * 0.9], [T.S - T.z0 + 1.2, T.ponta * 0.84], [T.S - T.z0 + 1.2, 0]])), longe ? 8 : 24, false);
    if (longe) varrer(mh, reta(eixoFr(T.S + 1), fr), escala(E([[0, 0], [0, T.ponta], [T.J - T.S - 1, T.ponta], [T.J - T.S - 1, 0]])), 8, false);
    else {
      var u = perp(fr), w = cross(fr, u); for (i = 0; i < 32; i++) { var an = Math.PI * i / 16, rr = T.ponta * e * (i % 2 ? 0.86 : 1); P2.push([Math.cos(an) * rr, Math.sin(an) * rr]); base.push(add(eixoFr(T.S + 1), add(mul(u, P2[i][0] * MM), mul(w, P2[i][1] * MM)))); }
      prismaPoligono(mh, base, mul(fr, (T.J - T.S - 1) * e * MM), P2);
    }
    fechaSombra(mc);
    var partes = [cascaSaida(mc, "corpoBranco"), cascaSaida(mh, "latao")], RL = real();
    if (RL && !longe && o.lod !== "medio") {   /* "DOCOL" em relevo, da cor do corpo: na foto só a sombra da letra aparece */
      var hM = 4.4 * e, lM = hM * 3.1, rm = T.marca[1] * e, fx = RL.faixa(eixoFr(T.marca[0]), fr, zz, (rm + 0.25) * MM, -hM / 2 * MM, hM / 2 * MM, lM / rm, 12, 1, null, true), mG = new Malha();
      mG.pos = fx.pos; mG.nrm = fx.nrm; mG.idx = fx.idx; mG.uv = fx.uv; mG.cascas = []; partes.push({ papel: "marca", malha: mG, texto: "DOCOL", aspecto: lM / hM, cor: "#CFD1CF" });
    }
    if (!a.base && Lff > T.B * e + 0.5) {   /* a peça mais curta que o vão (DN 20): os tocos do tubo fecham, senão o registro ficava solto no ar */
      var mt = new Malha(); [1, -1].forEach(function (s) { varrer(mt, reta(add(C, mul(d, s * (h - 17) * e * MM)), mul(d, s)), [[0, 0], [0, 12.45 * e * MM], [(Lff / 2 - (h - 17) * e) * MM, 12.45 * e * MM], [(Lff / 2 - (h - 17) * e) * MM, 0]], longe ? 8 : 20, false); }); partes.push(cascaSaida(mt));
    }
    return { partes: partes, frente: fr, aConferir: e !== 1, comprimento: Lff * MM,
             cotas: { corpo: 2 * T.rb * e, altura: (T.rb + T.J) * e, topoHaste: T.J * e, bolsa: 18.5 * e, faceAFace: T.B * e, origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. " + T.pag + " — " + T.nome + " (" + T.cod + ")", aConferir: e !== 1 ? "a ficha só tem o de 25 mm: proporção do DE" : "curvas do corpo lidas no desenho da ficha" } };
  }
  function registroPvc(a, o, C, d, de, matTubo) {
    var fr = o.frente ? nrmz(pv(o.frente)) : null;
    if (!fr || Math.abs(dot(fr, d)) > 0.5) fr = Math.abs(d[1]) > 0.9 ? [0, 0, 1] : nrmz(cross([0, 1, 0], d));
    fr = nrmz(sub(fr, mul(d, dot(fr, d))));
    var seg = o.lod === "longe" ? 8 : 20, mc = new Malha(), mk = new Malha();
    var mS = JUNTA[matTubo] === "soldavel" ? matTubo : "pvc_soldavel", cs = cotasConexao(mS, "luva", a.dn);
    var tab = ((dados().pecas || {}).registro || {})[a.acessorio === "registro_pressao" ? "registro_pressao" : "registro_gaveta"] || {}, rc0 = tab[String(a.dn)] || null;
    var rB = rc0 ? rc0.corpo / 2 : cs.od / 2 * 1.2, hc = rc0 ? rc0.altura - rc0.corpo / 2 : de * 1.1 + 22;
    var Lff = num(a.comprimento, 0) > 0 ? num(a.comprimento, 0) / MM : 2 * (cs.pb + 5 + 0.22 * cs.od) + rB * 1.5, h = Lff / 2;   /* o face a face é o da família (os tubos param nele) */
    var Lend = Math.min(cs.pb + 5, Lff * 0.3), nut = Math.min(Math.max(6, 0.22 * cs.od), Lff * 0.1);
    /* as duas pontas: bolsa soldável voltada para fora */
    [1, -1].forEach(function (sg) {
      var Fp = add(C, mul(d, sg * h * MM)), dirIn = mul(d, -sg), pf = [];
      boca(pf, 0, +1, cs); pf.push([cs.pb + transicao(cs), cs.od / 2 * 0.94], [Lend, cs.od / 2 * 0.94], [Lend, 0]);
      varrer(mc, reta(Fp, dirIn), escala(pf), seg, false);
      /* a porca sextavada logo depois da ponta */
      varrer(mc, reta(add(Fp, mul(dirIn, (Lend - 0.5) * MM)), dirIn), escala([[0, 0], [0, cs.od / 2 * 1.12], [nut, cs.od / 2 * 1.12], [nut, 0]]), 6, false);
    });
    /* o bojo no meio */
    var Lb2 = Lff - 2 * (Lend + nut) + 2;
    varrer(mc, reta(add(C, mul(d, -Lb2 / 2 * MM)), d), escala([[0, 0], [0, rB * 0.8], [Lb2 * 0.18, rB], [Lb2 * 0.82, rB], [Lb2, rB * 0.8], [Lb2, 0]]), seg, false);
    /* RETENÇÃO de PVC pela FICHA da Amanco Wavin (FTC000021, rev. fev/2025, pág. 4: DN25 e DN32 soldável; A = comprimento, B = Ø máximo): corpo tipo união com a
       porca estriada, sem castelo. O face a face vem do `comprimento` da peça (o da família: o tubo para nele) — quando é o da ficha o desenho é exato; senão as
       proporções axiais se escalam e vai `aConferir`. Outros DN seguem a forma de reserva abaixo. */
    var RA0 = a.acessorio === "valvula_retencao" ? RETENCAO_AMANCO[String(a.dn)] : null;
    if (RA0) {
      var rO = RA0.B / 2, rBd = rO * 0.83, rS = cs.od / 2 * 1.1, LA = Lff, ribs = [], kz;
      var pfR = [[0, 0], [0, rS], [LA * 0.1, rS], [LA * 0.1, rBd], [LA * 0.14, rO * 0.9]];
      for (kz = 0; kz < 7; kz++) { var z0 = LA * (0.17 + kz * 0.055); pfR.push([z0, rO], [z0 + LA * 0.03, rO], [z0 + LA * 0.03, rO * 0.955], [z0 + LA * 0.055, rO * 0.955]); }
      pfR.push([LA * 0.56, rO], [LA * 0.6, rBd], [LA * 0.78, rBd * 0.97], [LA * 0.86, rS * 1.04], [LA * 0.9, rS], [LA, rS], [LA, 0]);
      varrer(mc, reta(add(C, mul(d, -h * MM)), d), escala(pfR), seg + 8, false);
      return { partes: [cascaSaida(mc, "corpo")], frente: fr, comprimento: Lff * MM, aConferir: Math.abs(Lff - RA0.A) > 1 ? "o face a face da peça (" + Lff.toFixed(1) + " mm) não é o da ficha (" + RA0.A + " mm)" : false,
               cotas: { corpo: RA0.B, comprimento: RA0.A, origem: "catalogo", fonte: "Amanco Wavin FTC000021, pág. 4, cód. " + RA0.cod } };
    }
    /* RETENÇÃO de PVC (pressurização, 18/10/2026): o corpo é o mesmo; no lugar do castelo, a TAMPA sextavada da portinhola */
    if (a.acessorio === "valvula_retencao") {
      varrer(mc, reta(C, fr), escala([[0, 0], [0, rB * 0.75], [rB * 1.25, rB * 0.75], [rB * 1.25, 0]]), 6, false);
      return { partes: [cascaSaida(mc, "corpo")], frente: fr, aConferir: true, comprimento: Lff * MM, cotas: { corpo: rB * 2, altura: rB * 2.25, bolsa: cs.pb, origem: "proporcao", fonte: null, aConferir: "retenção de PVC: tampa em proporção declarada" } };
    }
    /* o castelo e a haste */
    var castAntigo = a.acessorio !== "registro_pressao" || a.variante === "acabamento";   /* o de pressão leva o castelo da base Deca (abaixo) */
    if (castAntigo) varrer(mc, reta(C, fr), escala([[0, 0], [0, rB * 0.9], [hc * 0.3, rB * 0.9], [hc * 0.3, 0]]), 6, false);   /* a base sextavada */
    if (castAntigo) varrer(mc, reta(add(C, mul(fr, hc * 0.3 * MM)), fr), escala([[0, 0], [0, rB * 1.05], [hc * 0.03, rB * 1.15], [hc * 0.1, rB * 1.15], [hc * 0.13, rB * 0.95], [hc * 0.13, rB * 0.68],
      [hc * 0.48, rB * 0.68], [hc * 0.51, rB * 0.5], [hc * 0.56, rB * 0.5], [hc * 0.56, rB * 0.3], [hc * 0.6, rB * 0.3], [hc * 0.6, 0]]), seg, false);   /* colar, coluna, degrau e haste */
    var acab = a.variante === "acabamento";
    if (!acab && a.acessorio === "registro_pressao") {
      /* 14/11/2026 — o Rogério: "o de pressão ficou feio" (o volante redondo): o corpo soldável de PVC com o CASTELO da base Deca de pressão
         (anéis, porca escura, haste roscada e ponta estriada — o mesmo da base de latão), na escala do corpo */
      var mn2 = new Malha(), mh2 = new Malha(), Kp = BASE_DECA.registro_pressao, kE = (rB * 2) / (Kp.rCast * 2), K2 = {};
      Object.keys(Kp).forEach(function (q) { var v = Kp[q]; K2[q] = typeof v === "number" ? v * kE : (Array.isArray(v) ? v.map(function (x) { return x * kE; }) : v); });
      casteloDeca(mc, mn2, mh2, C, fr, K2, rB * 0.7, seg);
      var partesP = [cascaSaida(mc, "corpo"), cascaSaida(mn2, "porca"), cascaSaida(mh2, "latao")];
      return { partes: partesP, frente: fr, aConferir: true, comprimento: Lff * MM,
               cotas: { corpo: rB * 2, altura: K2.topo + rB, bolsa: cs.pb, origem: rc0 ? "catalogo" : "proporcao", fonte: rc0 ? fonte(rc0.f, rc0.pag) : null, aConferir: "castelo na forma da base Deca de pressão, na escala do corpo de PVC" } };
    } else if (!acab) {   /* a CHAVE chata no topo da haste */
      var w1 = perp(fr), w2 = cross(w1, fr);
      caixaM(mc, add(C, mul(fr, hc * 0.88 * MM)), [w1, fr, w2], [rB * 0.62 * MM, hc * 0.12 * MM, rB * 0.13 * MM]);   /* o topo da chave = o topo cotado da haste */
    } else {   /* canopla e cruzeta cromadas */
      var rCan = de * 0.6 + 22, hCan = hc * 0.6;
      varrer(mk, reta(add(C, mul(fr, hCan * MM)), fr), escala([[0, 0], [0, rCan], [2.5, rCan], [8, rCan * 0.72], [14, rB * 0.6], [14, 0]]), seg + 8, false);
      var Cc = add(C, mul(fr, (hCan + 14) * MM));
      varrer(mk, reta(Cc, fr), escala([[0, 0], [0, 7], [18, 6], [24, 0]]), seg, false);
      var u1 = perp(fr), u2 = cross(fr, u1);
      [u1, mul(u1, -1), u2, mul(u2, -1)].forEach(function (u) { varrer(mk, reta(add(Cc, mul(fr, 14 * MM)), u), escala([[0, 0], [0, 3.2], [17, 3.2], [19, 2.2], [19, 0]]), 8, false); });
    }
    var partes = [cascaSaida(mc, "corpo")]; if (mk.idx.length) partes.push(cascaSaida(mk, "cromado"));
    return { partes: partes, frente: fr, aConferir: true, comprimento: Lff * MM,
             cotas: { corpo: rB * 2, altura: hc + rB, bolsa: cs.pb, origem: rc0 ? "catalogo" : "proporcao", fonte: rc0 ? fonte(rc0.f, rc0.pag) : null, aConferir: "castelo, porcas e chave em proporção declarada" } };
  }

  /* ====================================== PEÇAS SÓ DE API (traçado e louças usam)
   * cap, adaptador soldável curto, joelho 90 com bucha de latão (ponto de água azul), luva de correr,
   * TIL. Recebem o ponto da face e a direção para DENTRO da peça. */
  /* a peça de ponto (cap, adaptador, luva de correr, joelho e luva com bucha) com o MESMO acabamento da conexão: canto redondo, nervura e boca escura. ⚠ Até 28/12/2026 ela não passava por
     aqui e saía com todas as quinas vivas, do lado de um joelho arredondado */
  function pecaSimples(tipo, material, dn, F, dir, o) {
    var lod = o && o.lod, ant = PELE, g; PELE = SO_MEDIDA || lod === "longe" || (o && o.semPele) ? 0 : (lod === "icone" || (o && o.fino) ? 2 : 1);
    try { g = pecaSimplesBruta(tipo, material, dn, F, dir, o); } finally { var p = PELE; PELE = ant; }
    var cs = g && g.cotas, L = cs && Number(cs.L), pb = cs && Number(cs.pb);
    if (p && g && g.partes && L > 0 && pb > 0 && tipo !== "joelho_bucha" && tipo !== "adaptador_caixa") {
      var PMt = dep("HidPecaMotor", "./hidpecamotor.js"), d = nrmz(pv(dir)), z = L / 2 * MM, bocaS = { dir: mul(d, -1), z: z, pb: pb * MM, dn: dn, rBoca: cs.od / 2 };
      if (PMt) PMt.interior(g.partes, tipo === "cap" ? [bocaS] : [bocaS, { dir: d, z: z, pb: Math.min(pb, L - pb) * MM, dn: dn, rBoca: cs.od / 2 }], add(pv(F), mul(d, z)), 0);
    }
    return g;
  }
  function pecaSimplesBruta(tipo, material, dn, F, dir, o) {
    o = o || {};
    /* ÁGUA FRIA REAL (06/11/2026): cap, adaptador, luva de correr, joelho/luva azuis e adaptador de caixa com a volumetria do produto (js/biminstgeoreal-agua.js) */
    var RAs = material === "pvc_soldavel" && !o.semReal ? dep("HidGeoRealAgua", "./biminstgeoreal-agua.js") : null;
    if (RAs && RAs.simples) { var rAs = RAs.simples(HidGeo, tipo, material, dn, F, dir, o); if (rAs) return rAs; }
    var d = nrmz(pv(dir)), Fv = pv(F), m = new Malha(), mk = new Malha(), cot, seg = segsDe(o.lod, 20), parts = [];
    if (tipo === "cap") {
      cot = cotasConexao(material, "cap", dn); var p = [], L = cot.L;
      boca(p, 0, +1, cot);
      if (material === "cpvc" || material === "ppr") {   /* o cap de água quente da foto tem o fundo abaulado */
        var rK = cot.od / 2, sK = Math.max(cot.pb + 0.5, L - rK * 0.4), hK = L - sK;
        p.push([sK, rK], [sK + hK * 0.5, rK * 0.92], [sK + hK * 0.82, rK * 0.72], [sK + hK * 0.96, rK * 0.42], [L, 0]);
      } else p.push([L - 3, cot.od / 2 * 0.975], [L, cot.od / 2 * 0.8], [L, 0]);
      varrer(m, reta(Fv, d), escala(p), segsDe(o.lod, cot.de), false); parts.push(cascaSaida(m));
    } else if (tipo === "luva_correr") {
      cot = cotasConexao(material, "luva_correr", dn);
      varrer(m, reta(Fv, d), escala(perfilDuasBocas(cot.L, cot, cot, cot.od / 2 * 0.96)), segsDe(o.lod, cot.de), false); parts.push(cascaSaida(m));
    } else if (tipo === "adaptador" || tipo === "joelho_bucha" || tipo === "luva_bucha") {
      var C = (dados().conexoes || {})[material] || {}, k = Object.keys(C[tipo] || {}).filter(function (x) { return x.split("x")[0] === String(dn); })[0];
      var reg = k ? C[tipo][k] : null, base0 = cotasConexao(material, "luva", dn);
      cot = { de: base0.de, e: base0.e, pb: base0.pb, od: reg ? reg.od : base0.od, junta: "soldavel", origem: { od: reg ? "catalogo" : "proporcao" }, aConferir: !reg, rosca: reg ? reg.rosca : null };
      if (tipo === "luva_bucha") {
        /* A4 (frente 1c): a LUVA SOLDÁVEL COM BUCHA DE LATÃO do ponto de utilização (rosca FÊMEA): a silhueta da luva (duas bocas) em azul, a bucha de latão no fundo da boca da rosca. A ficha do
           fabricante (conexoesBrutas) ainda não tem as letras lidas: cota em proporção declarada (aConferir). */
        var Lb = base0.pb * 2 + 6, F2b = add(Fv, mul(d, Lb * MM)), riL = rIn(cot.de, "soldavel"), recL = Math.min(cot.pb * 0.85, Math.max(4, 0.55 * cot.de)), rBL = Math.min(riL - 2, 20.9 / 2 * 0.86);
        varrer(m, reta(Fv, d), escala(perfilDuasBocas(Lb, cot, cot, cot.od / 2 * 0.96)), seg, false);
        varrer(mk, reta(F2b, mul(d, -1)), escala([[recL - 5, rBL], [recL - 5, riL - 0.12], [recL - 0.3, riL - 0.12], [recL - 0.3, rBL]]), seg, true);
        parts.push(cascaSaida(m, "azul")); parts.push(cascaSaida(mk, "latao"));
        cot.aConferir = true; cot.L = Lb;
      } else if (tipo === "adaptador") {
        var La = reg ? reg.L : base0.pb * 2 + 6, q = [];
        boca(q, 0, +1, cot); q.push([cot.pb + 2, cot.od / 2 * 0.975], [cot.pb + 2, cot.od / 2 * 1.08], [cot.pb + 8, cot.od / 2 * 1.08], [cot.pb + 8, cot.de / 2 * 0.98], [La, cot.de / 2 * 0.98], [La, 0]);
        varrer(m, reta(Fv, d), escala(q), seg, false); parts.push(cascaSaida(m));
      } else if (perfilProduto(material, "joelho_bucha", dn) && !o.semPerfil) {
        /* PARIDADE (18/10/2026): o joelho azul pelo PERFIL MEDIDO (a família do fabricante: a perna 2 é a da rosca ½"); a
           face da boca soldável fica em F, como antes; a bucha de latão no fundo da boca de rosca */
        var ppA = perfilProduto(material, "joelho_bucha", dn), pS = ppA.pernas.filter(function (x) { return String(x.id) !== "2"; })[0] || ppA.pernas[0], pR2 = ppA.pernas.filter(function (x) { return String(x.id) === "2"; })[0] || ppA.pernas[1];
        var upA = o.saida ? nrmz(pv(o.saida)) : perp(d), VA = add(Fv, mul(d, pS.face * MM));
        var gA = conexaoProduto({ tipo: "joelho_bucha", material: material, dn: dn, x: VA[0], y: VA[1], z: VA[2] },
          [{ trecho: "r", lado: 0, dir: upA, dn: pR2.dn }, { trecho: "s", lado: 1, dir: mul(d, -1), dn: dn }], { lod: o.lod, pernaJus: pR2.id }, ppA);
        if (gA) {
          var FA = add(VA, mul(upA, pR2.face * MM)), deR = cotasTubo(material, pR2.dn).de, riA = rIn(deR, "soldavel"), recA = Math.min((pR2.face - pR2.conector) * 0.85, Math.max(4, 0.55 * deR));
          var rBA = Math.min(riA - 2, (reg && reg.rosca === "3/4" ? 26.4 : 20.9) / 2 * 0.86);
          varrer(mk, reta(FA, mul(upA, -1)), escala([[recA - 5, rBA], [recA - 5, riA - 0.12], [recA - 0.3, riA - 0.12], [recA - 0.3, rBA]]), seg, true);
          parts.push({ papel: "azul", malha: gA.partes[0].malha }); parts.push(cascaSaida(mk, "latao"));
          cot.aConferir = false; cot.origem.od = "produto (perfil medido)"; cot.perfilMedido = ppA.familia;
        } else return pecaSimplesBruta(tipo, material, dn, F, dir, Object.assign({}, o, { semPerfil: true }));
      } else {   /* joelho azul: a MESMA silhueta do joelho soldável (as duas bocas iguais, curva curta) e a BUCHA DE LATÃO no
                    FUNDO da boca de rosca (rodada 3 da bancada, 18/10/2026: antes um anel dourado grande no topo e a boca
                    afinada mudavam a forma da peça) */
        var z = reg ? reg.z : PROP.z90(cot.de, cot.pb), zr = reg ? Math.max(reg.zr, z) : z, up = o.saida ? nrmz(pv(o.saida)) : perp(d);
        var V0 = add(Fv, mul(d, z * MM));
        var cam = cotovelo(V0, mul(d, -1), up, z * MM, zr * MM, cot.od / 2 * 0.8 * MM);
        varrer(m, cam, escala(perfilDuasBocas(cam.L / MM, cot, cot, cot.od / 2 * 0.94)), seg, false);
        var F2 = add(V0, mul(up, zr * MM)), riS = rIn(cot.de, "soldavel"), recS = Math.min(cot.pb * 0.85, Math.max(4, 0.55 * cot.de));
        var rBi = Math.min(riS - 2, (reg && reg.rosca === "3/4" ? 26.4 : 20.9) / 2 * 0.86);
        varrer(mk, reta(F2, mul(up, -1)), escala([[recS - 5, rBi], [recS - 5, riS - 0.12], [recS - 0.3, riS - 0.12], [recS - 0.3, rBi]]), seg, true);
        parts.push(cascaSaida(m, "azul")); parts.push(cascaSaida(mk, "latao"));
      }
    } else if (tipo === "til") {   /* tubo de inspeção e limpeza (rede enterrada): corpo, entrada, saída e haste de inspeção — proporção declarada */
      cot = cotasConexao(material, "luva", dn); var Lt = cot.de * 3;
      varrer(m, reta(Fv, d), escala(perfilDuasBocas(Lt, cot, cot, raioCorpo(cot))), seg, false);
      var Ct = add(Fv, mul(d, Lt / 2 * MM));
      var hv = [[0, 0], [0, raioCorpo(cot)]], qv = []; boca(qv, cot.de * 2.2, -1, cot); qv.reverse();
      hv.push([cot.de * 2.2 - cot.pb - transicao(cot), raioCorpo(cot)]);
      varrer(m, reta(Ct, [0, 1, 0]), escala(hv.concat(qv)), seg, false); parts.push(cascaSaida(m));
      cot.aConferir = true;
    } else return null;
    return { partes: parts, cotas: cot, aConferir: !!(cot && cot.aConferir) };
  }

  /* marcador DISCRETO de problema (ponta solta, ponto sem tubo): anel fino em volta da ponta. Só a tela decide
     quando mostrar (a vista "problemas" ligada). */
  function marcador(P, dir, raioTubo, o) {
    var m = new Malha(), d = dir ? nrmz(pv(dir)) : [0, 1, 0]; if (len(d) < 0.5) d = [0, 1, 0];
    var R = Math.max(0.01, raioTubo * 1.25 + 0.005);
    toro(m, pv(P), d, R, Math.max(0.0018, R * 0.09), (o && o.lod === "longe") ? 12 : 20, 6);
    return { partes: [cascaSaida(m, "marcador")] };
  }

  var HidGeo = {
    cache: { get ligado() { return CACHE.ligado; }, set ligado(v) { CACHE.ligado = !!v; }, get acertos() { return CACHE.acertos; }, get faltas() { return CACHE.faltas; },
             get tamanho() { return CACHE.m.size; }, get bytes() { return CACHE.bytes; }, get teto() { return CACHE.teto; }, set teto(v) { CACHE.teto = v > 0 ? +v : tetoCache(); }, get despejos() { return CACHE.despejos; }, limpar: function () { zerarCache(); CACHE.acertos = 0; CACHE.faltas = 0; CACHE.despejos = 0; } },
    get garantiaPeca() { return GARANTIA.ligada; }, set garantiaPeca(v) { GARANTIA.ligada = !!v; zerarCache(); },
    get perfisNovos() { return PERFIS_NOVOS.ligado; }, set perfisNovos(v) { PERFIS_NOVOS.ligado = !!v; zerarCache(); },
    VERSAO: 1, PROP: PROP, JUNTA: JUNTA, APAR: APAR, PAPEL: PAPEL, FORMA_REG: FORMA_REG, FORMA_RET: FORMA_RET, RETENCAO_DOCOL: RETENCAO_DOCOL, FOLGA: FOLGA,
    Malha: Malha, varrer: varrer, filete: filete, nervura: nervura, _boca: { daLuva: bocaDaLuva, comMiolo: comMiolo, anel: anelBorracha }, _varrerLento: varrerLento, reta: reta, cotovelo: cotovelo, toro: toro, caixaM: caixaM,   /* caixaM: a caixa de inspeção de alvenaria (js/hidcigeo.js) */
    cotasTubo: cotasTubo, cotasConexao: cotasConexao, aparencia: aparencia,
    conexaoBruta: conexaoBruta, tipoBaseGeo: tipoBaseGeo, dados: dados,   /* js/biminstgeoreal-agua.js */
    tubo: tubo, eixosDoNo: eixosDoNo, conexao: conexao, conexaoProduto: conexaoProduto, perfilProduto: perfilProduto, luvaProduto: luvaProduto, bucha: bucha, no: no, noMemo: noMemo, medirNo: medirNo, luvaNaPonta: luvaNaPonta, temPonta: temPonta, peca: peca, corpoPeca: corpoPeca, cotasPeca: cotasPeca, alcanceDerivacao: alcanceDerivacao, faceProduto: faceProduto, facesNo: facesNo, registro: registro, pecaSimples: pecaSimples, marcador: marcador, perfilRamal: perfilRamal,
    TETO_CONEXAO: 2000, TETO_CONEXAO_GRANDE: 2800, tetoConexao: tetoConexao, TETO_PRODUTO: 3200, TETO_PRODUTO_GRANDE: 4800, TETO_ANEL: 200, TETO_TUBO: 400, TETO_PECA: 4200, TETO_REGISTRO: 5400
  };
  global.HidGeo = HidGeo;
  if (typeof module !== "undefined" && module.exports) module.exports = HidGeo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
