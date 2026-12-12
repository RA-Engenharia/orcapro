/* =====================================================================
 * infeixopranchas.js — PRANCHAS PLANTA-PERFIL DO EIXO (INF-3, NativBIM Infra). Motor PURO (ES5, Node-testável).
 * Mesmo caminho das pranchas da terraplenagem (js/infterrapranchas.js): o desenho do js/acopranchas.js (penas, letra, RomanS),
 * o carimbo RA do js/prancha.js INTOCADO e a saída em SVG por folha (o PDF vetorial é do js/svgpdf.js).
 *
 *   InfEixoPranchas.gerar(d, opcoes) → { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d.A (InfEixo.calcular)   d.G (InfEixoPerfil.greide)   d.via (InfEixoSecao.criarVia, opcional: bordas e superelevação)
 *   d.S (superfície do terreno, BimTerreno.superficie)   d.perfil (InfEixoPerfil.perfilTerreno, opcional)   d.nome
 *   opcoes: escalaH (padrão 1000), escalaV (padrão 100; sobe sozinha se o perfil não couber, e a folha declara), sobreposicao (m, 30),
 *           passoCurvas (m), obra, proprietario, local, codigo, revisao, data, responsavel, registro, empresa, logo
 *
 * FOLHAS (A1 paisagem), em série ao longo do eixo:
 *   cada folha = PLANTA em cima (o eixo girado para ficar na horizontal, norte indicado, curvas de nível do terreno, estacas a cada
 *   20 m e rótulo a cada 100 m, bordas da pista, PIs, PC/PT ou TS/SC/CS/ST, tangentes) e PERFIL embaixo (terreno, greide, PIVs,
 *   curvas verticais, rampas, régua de cotas), a FAIXA DE DADOS (estaca, cota do terreno, cota do greide, cota vermelha) e o QUADRO
 *   DE CURVAS da folha. As folhas se SOBREPÕEM (30 m) com a LINHA DE EMENDA tracejada e a estaca dela; a escala horizontal (1:1000) e
 *   a vertical (1:100, exagero 10×) estão declaradas em cada folha.
 *   última: QUADROS — curvas horizontais completas, tangentes, greide (PIVs, rampas, curvas verticais) e superelevação.
 * Nenhum texto nasce sobre outro: o desenho procura o lugar livre (D.textoLivre) e o teste confere as caixas.
 * Teste: node tools/test-infeixopranchas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function PF() { return dep("InfEixoPerfil", "./infeixoperfil.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000";
  var ESCALAS_V = [10, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 1000];

  /* recorta a polilinha pela caixa [x0, y0, x1, y1] → lista de polilinhas (o recortar da terraplenagem) */
  function recortar(pts, bb) {
    var T = dep("InfTerraPranchas", "./infterrapranchas.js");
    if (T && T.recortar) return T.recortar(pts, bb);
    return [pts];
  }

  /* as janelas (estaca inicial e final de cada folha), com sobreposição de ov metros */
  function janelas(A, escH, ov, larg) {
    var W = larg * escH / 1000, s0 = A.def.estacaInicial, s1 = A.sFim, L = s1 - s0, out = [];
    if (L <= W) return [{ a: s0, b: s1, W: W }];
    var passo = W - ov, k = 0;
    while (true) {
      var a = s0 + k * passo, b = Math.min(s1, a + W);
      out.push({ a: a, b: b, W: W });
      if (b >= s1 - 1e-9) break;
      k++;
    }
    return out;
  }
  function amostraGreide(G, a, b, passo) {
    var out = [], s;
    for (s = a; s <= b + 1e-9; s += passo) out.push(Math.min(s, b));
    G.notaveis.forEach(function (q) { if (q.s > a && q.s < b) out.push(q.s); });
    out.sort(function (p, q) { return p - q; });
    return out.filter(function (v, i) { return i === 0 || v - out[i - 1] > 1e-9; });
  }

  /* ---------------------------------------------------------------- UMA FOLHA */
  function desenhaFolha(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, A = d.A, G = d.G, S = d.S, X = EX(), P = PF(), B = BT(), area = geo.area, w = c.w, ordem = c.ordem, nF = c.nF, op = c.opcoes;
    var escH = c.escH, kH = 1000 / escH;
    var rotCol = 30, gx0 = area.x + rotCol + 2, gw = area.w - rotCol - 2 - 6, a = w.a, b = w.b, ov = c.ov;
    function XS(s) { return gx0 + (s - a) * kH; }
    /* texto no lugar livre mais perto, com a área de busca recortada pela caixa do desenho (o texto nunca sai do quadro) */
    function TL(pref, t, h, ar, box, o) { var a2 = [Math.max(ar[0], box[0] + 1), Math.max(ar[1], box[1] + 1), Math.min(ar[2], box[2] - 1), Math.min(ar[3], box[3] - 1)]; return D.textoLivre([Math.min(Math.max(pref[0], a2[0]), a2[2]), Math.min(Math.max(pref[1], a2[1]), a2[3])], t, h, a2, o); }
    /* títulos */
    D.texto(area.x + 4, area.y + 8, "PLANTA E PERFIL DO EIXO " + txt(d.nome || A.def.nome || "").toUpperCase() + " — FOLHA " + dois(ordem + 1) + " DE " + dois(nF), T.titulo, { peso: 0.3 });
    /* ----- PLANTA ----- */
    var py0 = area.y + 22, ph = 188, pcy = py0 + ph / 2;
    var poli = X.polilinha(A, 1), pa = X.coordenada(A, a, 0), pb = X.coordenada(A, b, 0);
    var cdx = pb.x - pa.x, cdz = pb.z - pa.z, cl = Math.sqrt(cdx * cdx + cdz * cdz) || 1, tx = cdx / cl, tz = cdz / cl, rx = -tz, rz = tx;
    var mx = (pa.x + pb.x) / 2, mz = (pa.z + pb.z) / 2;
    var wmin = Infinity, wmax = -Infinity;
    poli.forEach(function (q) { if (q.s >= a - 1e-9 && q.s <= b + 1e-9) { var ww = (q.x - mx) * rx + (q.z - mz) * rz; if (ww < wmin) wmin = ww; if (ww > wmax) wmax = ww; } });
    var wc = (wmin + wmax) / 2;
    if ((wmax - wmin) * kH > ph - 16) c.avisos.push("Folha " + dois(ordem + 1) + ": o eixo se afasta " + fm(wmax - wmin, 0) + " m da corda na planta e passa da faixa de " + fm(ph, 0) + " mm na escala 1:" + escH + ": a planta corta o eixo (usar escala menor ou mais folhas).");
    function U(x, z) { return (x - mx) * tx + (z - mz) * tz; }
    function WW(x, z) { return (x - mx) * rx + (z - mz) * rz; }
    var cx0 = gx0 + (b - a) / 2 * kH;   /* o ponto médio da corda cai no meio da faixa de estacas */
    function PXY(x, z) { return [cx0 + U(x, z) * kH, pcy + (WW(x, z) - wc) * kH]; }
    var caixaP = [gx0, py0, gx0 + gw, py0 + ph];
    D.ret(gx0, py0, gw, ph, "MET-TABELA");
    if (S && S.ok && B && B.curvas) {
      var passo = op.passoCurvas > 0 ? op.passoCurvas : Math.max(0.5, Math.round((S.zmax - S.zmin) / 25 * 2) / 2 || 1);
      c.passoCurvas = passo;
      B.curvas(S, passo).forEach(function (cv) {
        var pts = cv.pts.map(function (q) { return PXY(q[0], q[1]); });
        recortar(pts, caixaP).forEach(function (sg) { D.poli(sg, cv.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); });
      });
    }
    /* o eixo, as bordas da pista e as estacas */
    var emJ = poli.filter(function (q) { return q.s >= a - 1.5 && q.s <= b + 1.5; });
    recortar(emJ.map(function (q) { return PXY(q.x, q.z); }), caixaP).forEach(function (sg) { D.poli(sg, "MET-PRINCIPAL", false); });
    if (d.via && d.via.ok) {
      [-1, 1].forEach(function (lado) {
        var bp = [];
        for (var s = Math.max(a, A.def.estacaInicial); s <= Math.min(b, A.sFim) + 1e-9; s += 2) { var sc = d.via.secaoNoEixo(Math.min(s, b)), o = lado < 0 ? sc.bordaE : sc.bordaD; bp.push(PXY(o.x, o.z)); }
        recortar(bp, caixaP).forEach(function (sg) { D.poli(sg, "MET-SECUNDARIO", false); });
      });
    }
    X.estacas(A, A.estaca, false).forEach(function (e) {
      if (e.s < a - 1e-9 || e.s > b + 1e-9) return;
      var q = X.coordenada(A, e.s, 0), p0 = PXY(q.x, q.z), idx = Math.round(e.s / A.estaca), grande = idx % 5 === 0, L = grande ? 3.4 : 1.8;
      var nq = X.coordenada(A, e.s, 1), p1 = PXY(nq.x, nq.z), vx = p1[0] - p0[0], vy = p1[1] - p0[1], lv = Math.sqrt(vx * vx + vy * vy) || 1; vx /= lv; vy /= lv;
      if (p0[0] < caixaP[0] + 0.5 || p0[0] > caixaP[2] - 0.5 || p0[1] < caixaP[1] + 0.5 || p0[1] > caixaP[3] - 0.5) return;
      D.linha(p0[0] - vx * L, p0[1] - vy * L, p0[0] + vx * L, p0[1] + vy * L, "MET-EIXO");
      if (grande) {
        var pref = [p0[0] - vx * (L + 5), p0[1] - vy * (L + 5)];
        TL(pref, X.estacaTxt(e.s, A.estaca), T.nota * 0.9, [pref[0] - 16, pref[1] - 8, pref[0] + 16, pref[1] + 8], caixaP, { passo: 0.6 });
      }
    });
    /* tangentes (tracejadas entre PIs), PIs com R e Ls, e os pontos das curvas */
    A.pis.forEach(function (pi, k) {
      if (k + 1 >= A.pis.length) return;
      var n1 = A.pis[k + 1], p0 = PXY(pi.x, pi.z), p1 = PXY(n1.x, n1.z);
      recortar([p0, p1], caixaP).forEach(function (sg) { D.poli(sg, "MET-OCULTA", false); });
    });
    A.pis.forEach(function (pi, k) {
      var q = PXY(pi.x, pi.z);
      if (q[0] < caixaP[0] + 2 || q[0] > caixaP[2] - 2 || q[1] < caixaP[1] + 2 || q[1] > caixaP[3] - 2) return;
      D.circ(q[0], q[1], 1.2, "MET-EIXO");
      var cv = A.curvas.filter(function (c0) { return c0.pi === k && c0.tem; })[0];
      var rot = "PI" + k + (cv ? "  R=" + fm(cv.r, 2) + (cv.ls > 0 ? "  Ls=" + fm(cv.ls, 2) : "") + "  AC=" + X.azTxt(cv.ac, 0) + " " + cv.sentido : "");
      if (cv && cv.centro) {
        /* o rótulo vai para o lado de FORA da curva (convexo): na direção do centro para o PI, com linha de chamada */
        var qc = PXY(cv.centro[0], cv.centro[1]), ox = q[0] - qc[0], oy = q[1] - qc[1], lo = Math.sqrt(ox * ox + oy * oy) || 1; ox /= lo; oy /= lo;
        var Wt = rot.length * T.nota * 0.62, Ht = T.nota * 1.2, dist = 6 + Math.abs(ox) * Wt / 2 + Math.abs(oy) * Ht / 2;
        var pc = [q[0] + ox * dist, q[1] + oy * dist];
        D.linha(q[0] + ox * 1.6, q[1] + oy * 1.6, q[0] + ox * 5, q[1] + oy * 5, "MET-OCULTA");
        TL(pc, rot, T.nota, [pc[0] - Wt / 2 - 6, pc[1] - Ht / 2 - 6, pc[0] + Wt / 2 + 6, pc[1] + Ht / 2 + 6], caixaP, { passo: 0.7 });
      } else TL([q[0], q[1] + 10], rot, T.nota, [q[0] - 50, q[1] + 3, q[0] + 50, q[1] + 40], caixaP, { passo: 0.7 });
    });
    A.notaveis.forEach(function (nv) {
      if (nv.tipo === "INICIO" || nv.tipo === "FIM" || nv.s < a - 1e-9 || nv.s > b + 1e-9) return;
      var q = PXY(nv.x, nv.z);
      if (q[0] < caixaP[0] + 1 || q[0] > caixaP[2] - 1 || q[1] < caixaP[1] + 1 || q[1] > caixaP[3] - 1) return;
      D.ponto(q[0], q[1], 0.8, "#000");
      TL([q[0], q[1] - 7], nv.rotulo + "  " + nv.estaca, T.nota * 0.9, [q[0] - 40, q[1] - 30, q[0] + 40, q[1] - 2], caixaP, { passo: 0.6 });
    });
    /* norte */
    var nx0 = gx0 + gw - 14, ny0 = py0 + 26, nu = -tz, nw = -tx;
    D.linha(nx0, ny0, nx0 + nu * 12, ny0 + nw * 12, "MET-PRINCIPAL");
    D.cheio([[nx0 + nu * 14, ny0 + nw * 14], [nx0 + nu * 9 - nw * 2, ny0 + nw * 9 + nu * 2], [nx0 + nu * 9 + nw * 2, ny0 + nw * 9 - nu * 2]], "#000");
    D.texto(nx0 + nu * 18, ny0 + nw * 18, "N", T.cota, { al: "C", meio: true });
    D.texto(gx0 + 2, py0 - 1.2, "PLANTA  ·  CURVAS DE NÍVEL A CADA " + fm(c.passoCurvas || 0, 2) + " m  ·  A CORDA DA FOLHA FICA NA HORIZONTAL", T.nota * 0.9);
    /* ----- PERFIL ----- */
    var gy0 = py0 + ph + 14, gh = 142, gy1 = gy0 + gh;
    var perfil = d.perfil, pts = perfil && perfil.ok ? perfil.pontos.filter(function (q) { return q.s >= a - 1e-9 && q.s <= b + 1e-9; }) : [];
    var ss = amostraGreide(G, a, b, 2), ymin = Infinity, ymax = -Infinity;
    function acha(y) { if (y == null) return; if (y < ymin) ymin = y; if (y > ymax) ymax = y; }
    pts.forEach(function (q) { acha(q.y); }); ss.forEach(function (s) { acha(P.cota(G, s)); });
    if (!isFinite(ymin)) { ymin = 0; ymax = 1; }
    var yref = Math.floor(ymin - 0.5), alt = Math.max(ymax - yref + 0.8, 1), escV = ESCALAS_V[ESCALAS_V.length - 1], i;
    for (i = 0; i < ESCALAS_V.length; i++) if (ESCALAS_V[i] >= c.escVpedida && alt * 1000 / ESCALAS_V[i] <= gh - 10) { escV = ESCALAS_V[i]; break; }
    var kV = 1000 / escV;
    c.escVs.push("1:" + escV);
    function YC(y) { return gy1 - 4 - (y - yref) * kV; }
    D.ret(gx0, gy0, gw, gh, "MET-TABELA");
    D.texto(gx0 + 2, gy0 - 1.2, "PERFIL LONGITUDINAL  ·  H 1:" + escH + "  V 1:" + escV + "  (EXAGERO " + fm(escH / escV, 1) + " x)  ·  COTA DE REFERÊNCIA " + fm(yref, 2) + " m", T.nota * 0.9);
    D.texto(area.x + 4, area.y + 8 + T.escala * 1.5, "ESTACAS " + X.estacaTxt(a, A.estaca) + " A " + X.estacaTxt(b, A.estaca) + "   ·   ESCALA H 1:" + escH + "   V 1:" + escV + "   (EXAGERO VERTICAL " + fm(escH / escV, 1) + " x)   ·   ESTACAS DE " + fm(A.estaca, 0) + " m   ·   COTAS EM METROS", T.escala);
    var passoY = kV >= 7 ? 1 : (kV >= 3.5 ? 2 : 5);
    for (var yy = Math.ceil(yref / passoY) * passoY; yy <= ymax + 0.8 + 1e-9; yy += passoY) {
      if (YC(yy) < gy0 + 2) break;
      D.linha(gx0 - 1.6, YC(yy), gx0, YC(yy), "MET-COTA"); D.linha(gx0, YC(yy), gx0 + gw, YC(yy), "MET-HACHURA");
      D.texto(gx0 - 2.4, YC(yy), fm(yy, 2), T.nota * 0.85, { al: "D", meio: true });
    }
    var caixaG = [gx0, gy0, gx0 + gw, gy1];
    var tp = [], gaps = 0;
    function descarga() { if (tp.length > 1) D.poli(tp, "MET-OCULTA", false); tp = []; }
    pts.forEach(function (q) { if (q.y == null) { descarga(); gaps++; } else tp.push([XS(q.s), YC(q.y)]); });
    descarga();
    recortar(ss.map(function (s) { return [XS(s), YC(P.cota(G, s))]; }), [gx0, gy0, gx0 + gw, gy1]).forEach(function (sg) { D.poli(sg, "MET-PRINCIPAL", false); });
    G.notaveis.forEach(function (nv) {
      if (nv.s < a - 1e-9 || nv.s > b + 1e-9) return;
      var px = XS(nv.s), py = YC(nv.y);
      if (nv.tipo === "PIV") { D.linha(px, py - 3, px, py + 3, "MET-EIXO"); D.circ(px, py, 1.1, "MET-EIXO"); TL([px, py - 9], nv.rotulo + "  " + X.estacaTxt(nv.s, A.estaca) + "  COTA " + fm(nv.y, 3), T.nota * 0.9, [px - 60, py - 40, px + 60, py - 3], caixaG, { passo: 0.6 }); }
      else if (nv.tipo === "PCV" || nv.tipo === "PTV") { D.linha(px, py - 1.8, px, py + 1.8, "MET-EIXO"); TL([px, py + 8], nv.rotulo, T.nota * 0.85, [px - 14, py + 2, px + 14, py + 24], caixaG, { passo: 0.5 }); }
      else { D.ponto(px, py, 0.8, "#000"); TL([px, py - 8], nv.rotulo + " " + fm(nv.y, 3), T.nota * 0.85, [px - 30, py - 24, px + 30, py - 2], caixaG, { passo: 0.5 }); }
    });
    G.segmentos.forEach(function (sg) {
      if (sg.tipo !== "rampa" || sg.s1 < a || sg.s0 > b) return;
      var m0 = Math.max(a, sg.s0), m1 = Math.min(b, sg.s1), sm = (m0 + m1) / 2, px = XS(sm), py = YC(P.cota(G, sm));
      if ((m1 - m0) * kH < 28) return;
      TL([px, py + 9], fm(sg.g0 * 100, 3) + " %", T.nota * 0.9, [px - 30, py + 3, px + 30, py + 30], caixaG, { passo: 0.6 });
    });
    /* ----- FAIXA DE DADOS ----- */
    var ty0 = gy1 + 3, lh = 5.4;
    var linhas = [["ESTACA", null], ["COTA TERRENO", null], ["COTA GREIDE", null], ["COTA VERMELHA", VERMELHO]];
    linhas.forEach(function (l, k) { D.ret(gx0 - rotCol, ty0 + k * lh, rotCol, lh, "MET-TABELA"); D.ret(gx0, ty0 + k * lh, gw, lh, "MET-TABELA"); D.texto(gx0 - rotCol + 1.2, ty0 + k * lh + lh / 2, l[0], T.nota * 0.85, { meio: true }); });
    var est = X.estacas(A, A.estaca, false).filter(function (e) { return e.s >= a - 1e-9 && e.s <= b + 1e-9; });
    var larg = Ar().largTexto("000,00", T.nota * 0.85), esp = A.estaca * kH, stride = Math.max(1, Math.ceil((larg + 1.6) / esp));
    est.forEach(function (e, k) {
      var px = XS(e.s); D.linha(px, gy1, px, gy1 + 3, "MET-COTA"); D.linha(px, ty0, px, ty0 + 4 * lh, "MET-TABELA");
      var idx = Math.round(e.s / A.estaca);
      if (idx % stride !== 0) return;
      var yT = P.cotaTerreno(perfil, e.s), yG = P.cota(G, e.s), cv = yT != null ? yG - yT : null;
      var vals = [e.estaca.replace(/\+0,00$/, ""), yT != null ? fm(yT, 2) : "—", fm(yG, 2), cv != null ? (cv >= 0 ? "+" : "-") + fm(Math.abs(cv), 2) : "—"];
      vals.forEach(function (v, r) { D.texto(px, ty0 + r * lh + lh / 2, v, T.nota * 0.85, { al: "C", meio: true, cor: r === 3 ? VERMELHO : undefined }); });
    });
    /* ----- EMENDAS ----- */
    function emenda(s, rotulo, lado) {
      var px = XS(s);
      D.linha(px, py0 - 2, px, ty0 + 4 * lh + 2, "MET-OCULTA");
      D.texto(px + (lado > 0 ? -2 : 2), py0 + ph + 6.5, rotulo, T.nota * 0.85, { al: lado > 0 ? "D" : "E" });
    }
    if (ordem < nF - 1) emenda(b - ov / 2, "EMENDA - VER FOLHA " + dois(ordem + 2) + " (ESTACA " + X.estacaTxt(b - ov / 2, A.estaca) + ")", 1);
    if (ordem > 0) emenda(a + ov / 2, "EMENDA - VER FOLHA " + dois(ordem) + " (ESTACA " + X.estacaTxt(a + ov / 2, A.estaca) + ")", -1);
    /* ----- QUADRO DE CURVAS DA FOLHA ----- */
    var qy = ty0 + 4 * lh + 7;
    D.texto(gx0 - rotCol, qy + T.nota * 0.6, "QUADRO DE CURVAS DESTA FOLHA", T.nota * 1.1, { peso: 0.25 }); qy += T.nota * 1.6;
    var tab = X.tabelaCurvas(A).filter(function (t) { return t.st >= a && t.ts <= b; });
    var cols = [{ t: "CURVA", w: 18 }, { t: "ESTACA PI", w: 26 }, { t: "AC", w: 30 }, { t: "SENT.", w: 14 }, { t: "R (m)", w: 22 }, { t: "Ls (m)", w: 20 }, { t: "Tt (m)", w: 24 }, { t: "Dc (m)", w: 24 }, { t: "E (m)", w: 20 }, { t: "TS / PC", w: 30 }, { t: "SC", w: 28 }, { t: "CS", w: 28 }, { t: "ST / PT", w: 30 }];
    var rows = tab.map(function (t) { return ["C" + t.n, t.estacaPITxt, t.acTxt, t.sentido, fm(t.r, 2), t.ls > 0 ? fm(t.ls, 2) : "—", fm(t.tt, 3), fm(t.dc, 3), fm(t.e, 3), t.estacaTS, t.estacaSC || "—", t.estacaCS || "—", t.estacaST]; });
    var maxLin = Math.floor((area.y + area.h - 2 - qy - 8) / 4.8) - 1;
    if (!rows.length) rows = [["—", "SEM CURVA NESTA FOLHA", "", "", "", "", "", "", "", "", "", "", ""]];
    var mais = Math.max(0, rows.length - Math.max(1, maxLin));
    if (mais) rows = rows.slice(0, Math.max(1, maxLin));
    var tb = D.tabela(gx0 - rotCol, qy, cols, rows, { fs: T.nota * 0.9, fsc: T.nota * 0.9, hl: 4.8 });
    if (mais) D.texto(gx0 - rotCol + tb.w + 3, qy + 6, "+ " + mais + " CURVA(S): VER A FOLHA DE QUADROS", T.nota * 0.85, { cor: VERMELHO });
    c.gaps = gaps;
    return { escala: "H 1:" + escH + " V 1:" + escV };
  }

  /* ---------------------------------------------------------------- QUADROS */
  function folhaQuadros(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, A = d.A, G = d.G, X = EX(), area = geo.area, y = area.y + 10;
    D.texto(area.x + 4, y, "QUADROS DO EIXO " + txt(d.nome || A.def.nome || "").toUpperCase() + " — CURVAS HORIZONTAIS, GREIDE E SUPERELEVAÇÃO", T.titulo, { peso: 0.3 }); y += 8;
    D.texto(area.x + 4, y + T.quadro * 0.76, "CURVAS HORIZONTAIS", T.quadro, { peso: 0.28 }); y += T.quadro * 1.8;
    var tab = X.tabelaCurvas(A);
    var cols = [{ t: "CURVA", w: 17 }, { t: "PI", w: 12 }, { t: "ESTACA PI", w: 25 }, { t: "TIPO", w: 22 }, { t: "SENT.", w: 13 }, { t: "AC", w: 28 }, { t: "R (m)", w: 17 }, { t: "Ls (m)", w: 16 }, { t: ["θs", "(graus)"], w: 19 }, { t: "Xs (m)", w: 17 }, { t: "Ys (m)", w: 16 }, { t: "p (m)", w: 14 }, { t: "q (m)", w: 16 }, { t: "Tt (m)", w: 17 }, { t: "Dc (m)", w: 17 }, { t: "E (m)", w: 15 }, { t: "TS / PC", w: 24 }, { t: "SC", w: 22 }, { t: "CS", w: 22 }, { t: "ST / PT", w: 24 }];
    var rows = tab.map(function (t) { return ["C" + t.n, t.pi, t.estacaPITxt, t.tipo === "espiral" ? "TRANSIÇÃO" : "CIRCULAR", t.sentido, t.acTxt, fm(t.r, 2), t.ls > 0 ? fm(t.ls, 2) : "—", fm(t.thetaGraus, 4), fm(t.xs, 3), fm(t.ys, 3), fm(t.p, 3), fm(t.q, 3), fm(t.tt, 3), fm(t.dc, 3), fm(t.e, 3), t.estacaTS, t.estacaSC || "—", t.estacaCS || "—", t.estacaST]; });
    if (!rows.length) rows = [["—", "", "O EIXO NÃO TEM CURVA", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]];
    var tb = D.tabela(area.x + 4, y, cols, rows.slice(0, 14), { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 }); y += tb.h + 8;
    D.texto(area.x + 4, y + T.quadro * 0.76, "TANGENTES", T.quadro, { peso: 0.28 });
    var gx = area.x + 4 + 170 + 14;
    D.texto(gx, y + T.quadro * 0.76, "GREIDE: PIVs E RAMPAS", T.quadro, { peso: 0.28 }); y += T.quadro * 1.8;
    var colsT = [{ t: "DE", w: 14 }, { t: "A", w: 14 }, { t: "PI-PI (m)", w: 24 }, { t: "LIVRE (m)", w: 24 }, { t: "AZIMUTE", w: 30 }, { t: "RUMO", w: 36 }];
    var rt = A.tangentes.slice(0, 14).map(function (t) { return ["PI" + t.de, "PI" + t.ate, fm(t.comprimentoPI, 3), fm(t.livre, 3), t.azTxt, t.rumo]; });
    var t2 = D.tabela(area.x + 4, y, colsT, rt, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 });
    var colsG = [{ t: "PIV", w: 14 }, { t: "ESTACA", w: 28 }, { t: "COTA (m)", w: 24 }, { t: "RAMPA SEGUINTE (%)", w: 38 }, { t: "L (m)", w: 18 }, { t: "K (m/%)", w: 20 }];
    var rg = G.def.pivs.map(function (p, k) { var cv = G.curvas.filter(function (q) { return q.piv === k && q.tem; })[0], rp = G.rampas[k]; return [String(k), X.estacaTxt(p.s, A.estaca), fm(p.y, 3), rp ? fm(rp.pct, 3) : "—", cv ? fm(cv.l, 2) : "—", cv ? fm(cv.k, 2) : "—"]; });
    var t3 = D.tabela(gx, y, colsG, rg.slice(0, 14), { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 });
    y += Math.max(t2.h, t3.h) + 8;
    var cvs = G.curvas.filter(function (q) { return q.tem; });
    D.texto(area.x + 4, y + T.quadro * 0.76, "CURVAS VERTICAIS", T.quadro, { peso: 0.28 }); y += T.quadro * 1.8;
    var colsV = [{ t: "PIV", w: 14 }, { t: "TIPO", w: 22 }, { t: "A (%)", w: 20 }, { t: "L (m)", w: 18 }, { t: "K (m/%)", w: 18 }, { t: "PCV", w: 28 }, { t: "COTA PCV", w: 24 }, { t: "PTV", w: 28 }, { t: "COTA PTV", w: 24 }, { t: "FLECHA (m)", w: 22 }, { t: "MÁX / MÍN", w: 60 }];
    var rv = cvs.map(function (q) { return [String(q.piv), q.tipo.toUpperCase(), fm(q.Apct, 3), fm(q.l, 2), fm(q.k, 2), X.estacaTxt(q.pcv, A.estaca), fm(q.yPCV, 3), X.estacaTxt(q.ptv, A.estaca), fm(q.yPTV, 3), fm(q.flecha, 3), q.sExt != null ? q.extremo.toUpperCase() + " " + X.estacaTxt(q.sExt, A.estaca) + " COTA " + fm(q.yExt, 3) : "—"]; });
    if (!rv.length) rv = [["—", "SEM CURVA VERTICAL", "", "", "", "", "", "", "", "", ""]];
    var t4 = D.tabela(area.x + 4, y, colsV, rv.slice(0, 8), { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 }); y += t4.h + 8;
    if (d.via && d.via.ok) {
      D.texto(area.x + 4, y + T.quadro * 0.76, "SUPERELEVAÇÃO (GIRO EM TORNO DO EIXO; CAIMENTO NORMAL " + fm(d.via.secao.caimento * 100, 2) + " %)", T.quadro, { peso: 0.28 }); y += T.quadro * 1.8;
      var colsS = [{ t: "PI", w: 14 }, { t: "TIPO", w: 24 }, { t: "e (%)", w: 18 }, { t: "LT (m)", w: 18 }, { t: "INÍCIO DA TRANSIÇÃO", w: 40 }, { t: "FIM (e CHEIA)", w: 34 }, { t: "INÍCIO DA SAÍDA", w: 34 }, { t: "FIM DA SAÍDA", w: 34 }, { t: "SUPERLARG. (m)", w: 28 }];
      var rs = d.via.diagramas.map(function (q) { return ["PI" + q.pi, q.tipo === "espiral" ? "TRANSIÇÃO" : "CIRCULAR", fm(q.e * 100, 2), fm(q.lt, 2), X.estacaTxt(q.in0, A.estaca), X.estacaTxt(q.in1, A.estaca), X.estacaTxt(q.out0, A.estaca), X.estacaTxt(q.out1, A.estaca), fm(q.sl, 2)]; });
      if (!rs.length) rs = [["—", "NENHUMA CURVA COM SUPERELEVAÇÃO INFORMADA", "", "", "", "", "", "", ""]];
      D.tabela(area.x + 4, y, colsS, rs.slice(0, 8), { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 });
    }
    return { escala: "—" };
  }

  /* ---------------------------------------------------------------- NOTAS */
  function blocosNotas(d, opcoes, c) {
    var A = d.A, G = d.G, pend = [], norte = A.def.anguloNorte, X = EX();
    arr(A.pendencias).concat(arr(G.pendencias), d.via ? arr(d.via.pendencias) : [], arr(d.pendencias)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    arr(A.avisos).concat(d.via ? arr(d.via.avisos) : [], arr(G.avisos), arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    var vs = []; c.escVs.forEach(function (v) { if (vs.indexOf(v) < 0) vs.push(v); });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Estaqueamento contínuo de " + fm(A.estaca, 0) + " em " + fm(A.estaca, 0) + " m, a partir da estaca " + X.estacaTxt(A.def.estacaInicial, A.estaca) + ". Rótulo a cada 100 m na planta.",
        "Azimutes a partir do norte do projeto" + (norte ? ", somados " + fm(norte, 4) + " graus ao norte verdadeiro" : "") + ", no sentido horário. Afastamentos positivos à direita do estaqueamento.",
        "Curvas com transição em clotoide simétrica: θs = Ls/2R; Xs e Ys pela série de Fresnel; p = Ys - R(1 - cos θs); q = Xs - R sen θs; Tt = q + (R + p) tg(AC/2); E = (R + p)/cos(AC/2) - R. Curva circular simples: Ls = 0.",
        "Terreno: superfície triangulada do levantamento; cota em cada estaca e em cada cruzamento do eixo com uma aresta da triangulação (interpolação exata nos trechos retos).",
        "Cota vermelha = cota do greide - cota do terreno: positiva = aterro, negativa = corte. Curvas verticais parabólicas simétricas; rampas em %.",
        "Escalas: horizontal 1:" + c.escH + "; vertical " + (vs.length ? vs.join(", ") : "indicada") + " (declarada em cada folha). Folhas com sobreposição de " + fm(c.ov, 0) + " m e linha de emenda tracejada.",
        "Todas as cotas e dimensões em metros." ] },
      { titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendências registradas."] }
    ];
  }

  /* ---------------------------------------------------------------- GERAR */
  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR(), X = EX(), P = PF();
    if (!A_ || !Pr || !Pr.carimboRA || !X || !P) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) ou do eixo não carregado."] };
    if (!d || !d.A || !d.A.ok) return { ok: false, folhas: [], avisos: ["Sem eixo válido: não há pranchas de planta-perfil."] };
    if (!d.G || !d.G.ok) return { ok: false, folhas: [], avisos: ["Sem greide válido: não há perfil para desenhar (crie o greide)."] };
    var A = d.A, formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var larg = geo.area.w - 30 - 2 - 6;
    var escV = opcoes.escalaV > 0 ? Number(opcoes.escalaV) : 100, escH = opcoes.escalaH > 0 ? Number(opcoes.escalaH) : 0;
    if (!(escH > 0)) {
      /* ESCALA AUTOMÁTICA: a de maior ampliação da série (até 1:1000, que é o padrão das folhas em série) em que o eixo inteiro cabe na largura da folha e o afastamento lateral cabe na faixa da planta (eixo curto: escala maior, sem sobrar papel) */
      var pl0 = X.polilinha(A, 2), dx0 = pl0[pl0.length - 1].x - pl0[0].x, dz0 = pl0[pl0.length - 1].z - pl0[0].z, cl0 = Math.sqrt(dx0 * dx0 + dz0 * dz0) || 1, rx0 = -dz0 / cl0, rz0 = dx0 / cl0, w0 = Infinity, w1 = -Infinity;
      pl0.forEach(function (q) { var v = (q.x - pl0[0].x) * rx0 + (q.z - pl0[0].z) * rz0; if (v < w0) w0 = v; if (v > w1) w1 = v; });
      var SER = [100, 200, 250, 500, 750, 1000], Lx = A.sFim - A.def.estacaInicial;
      escH = SER[SER.length - 1];
      for (var ie = 0; ie < SER.length; ie++) if (Lx * 1000 / SER[ie] <= larg && (w1 - w0) * 1000 / SER[ie] <= 170) { escH = SER[ie]; break; }
    }
    var ov = opcoes.sobreposicao != null && opcoes.sobreposicao >= 0 ? Number(opcoes.sobreposicao) : 30;
    ov = Math.min(ov, larg * escH / 1000 / 3);
    if (!d.perfil && d.S && d.S.ok) d.perfil = P.perfilTerreno(A, d.S);
    if (!d.perfil || !d.perfil.ok) avisos.push("Sem terreno: a folha sai só com o greide (sem terreno, sem cota vermelha).");
    var jan = janelas(A, escH, ov, larg), nF = jan.length;
    var base = { escH: escH, escVpedida: escV, ov: ov, nF: nF, avisos: avisos, escVs: [] };
    var defs = jan.map(function (w, i) {
      return { id: "pp" + (i + 1), titulo: "PLANTA E PERFIL DO EIXO", fn: function (c) { return desenhaFolha(Object.assign({}, base, c, { w: w, ordem: i })); } };
    });
    defs.push({ id: "quadros", titulo: "QUADROS DO EIXO, GREIDE E SUPERELEVAÇÃO", fn: function (c) { return folhaQuadros(c); } });
    var codigo = txt(opcoes.codigo).trim() || "EIXO", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var D = new Desenho(E, null), c = { D: D, E: E, geo: geo, d: d, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); D.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), 3, { cor: VERMELHO }); }
      feitas.push({ def: df, D: D, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = blocosNotas(d, opcoes, base);
    var pr = Pr.normalizar({ id: "eixo", nome: "Eixo - planta e perfil", formato: formato, orientacao: "paisagem", origem: "eixo",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO EIXO", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-EIX-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": há valor inválido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos, janelas: jan, sobreposicao: ov };
  }

  var InfEixoPranchas = { VERSAO: 1, gerar: gerar, janelas: janelas };
  global.InfEixoPranchas = InfEixoPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEixoPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
