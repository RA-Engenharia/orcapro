/* =====================================================================
 * bimrevestcena.js (BimRevestCena) — O REVESTIMENTO COM VOLUME NO MODELO
 * (24/12/2026, motor PURO, ES5, sem DOM e sem three.js)
 *
 * Pedido do RT da RA: "vou aplicar na parede. Ela já vai colocar as pedras
 * irregulares… vai entrar como uma volumetria… para parede, para piso…
 * revestimentos que aplica em paredes e muros". O js/bimrevest.js sabe
 * desenhar cada revestimento num plano (u, y, w); este arquivo sabe ONDE cada
 * um vai no modelo e entrega a malha pronta para a cena e para o desenho 2D.
 *
 * DE ONDE VEM: cada APLICAÇÃO da face (c.revests, js/bimpintar.js) traz o
 * material, a receita do volume (`rev`), a altura (de/ate) e o contorno que a
 * pessoa delimitou (`forma`, js/bimdelimita.js). Nada aqui cria elemento: o
 * revestimento é da peça, sai da parede de AGORA (vãos, topo inclinado,
 * encontros) e acompanha a parede quando ela muda. O piso e o forro do ambiente
 * (acabPiso, acabForro) com o nome de um item do catálogo também entram.
 *
 * AS APLICAÇÕES SE EMPILHAM: a de `ordem` maior passa por cima e a de baixo é
 * recortada ali. Nenhum pedaço de parede tem duas pedras, nem no 3D nem no m².
 *
 * CADA TRECHO (`trechos`) é um plano com o referencial PRÓPRIO dele: u para a
 * direita de quem olha a face, y para cima, w para fora da parede, com a
 * origem na face da peça. `M` = { x, y, z, ry, rx } leva para o mundo (rotação
 * 'YXZ'). ⚠ A geometria não sabe onde a parede está: mover a parede não refaz
 * nenhuma pedra (só a posição da malha muda), e a chave do cache só muda quando
 * a FORMA da região, a receita ou a semente mudam.
 *
 * CANTOS (parede reta, 90°). A face de fora termina na quina da alvenaria; com
 * 3 cm de pedra nas duas paredes sobrava um dente vazio de 3 × 3 cm na quina.
 * Uma das duas passa por cima da outra (a de id menor avança a espessura da
 * vizinha) — é como o pedreiro faz a quina. No canto de dentro a outra recua,
 * para as duas não se atravessarem. Só quando a vizinha TEM revestimento na
 * mesma altura: sozinha, a pedra termina rente à quina.
 *
 * PAREDE CURVA: a peça é gerada na face aberta (o comprimento da FACE, não o do
 * eixo: a pedra não estica) e dobrada no arco; os triângulos longos são partidos
 * antes, senão a tábua corrida viraria uma corda atravessando a parede.
 *
 * NO DESENHO 2D (`linhas`): o contorno de cada peça para a elevação, a borda da
 * espessura para a planta, e um corpo simples para o corte das plantas (hera,
 * grama), que têm milhares de folhas e nenhuma seção que se leia.
 *
 *   PURO: aplicacoes(peca, aceitos), areaEm(aplic, ya, yb), trechos(estado, vaos, op),
 *         montar(trecho, op), chave(trecho), capa(trecho), descobertas(arestas, matriz, capas), vizinhas(...), teto(n)
 * Teste: node tools/test-bimrevestcena.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function RV() { return dep("BimRevest", "./bimrevest.js"); }
  function BA() { return dep("BimArq", "./bimarq.js"); }
  function BC() { return dep("BimCurva", "./bimcurva.js"); }
  function BP() { return dep("BimPintar", "./bimpintar.js"); }
  function DL() { return dep("BimDelimita", "./bimdelimita.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function uEm(l, w) { return l.c0 + l.c1 * w; }

  /* quantos triângulos cada trecho pode ter: a obra toda cabe em ~1 milhão, seja 1 muro ou 60 paredes */
  function teto(n) { return n <= 12 ? 90000 : (n <= 30 ? 42000 : (n <= 80 ? 18000 : 9000)); }

  /* a película lisa (azulejo ou tinta delimitados) é o revestimento de 3 mm com a cor do catálogo do Pintar */
  var PELE = { tipo: "pele", esp: 0.003 };
  function semFaixas(c) { if (!c.divFaces) return c; var r = {}, k; for (k in c) r[k] = c[k]; r.divFaces = null; return r; }   /* a aplicação ignora o "Dividir face": a altura é a dela */

  /* ------------------------------------------- a face inteira da peça
   * { poli, furos, m (o referencial da forma), larga (a face com folga nas pontas), … } no plano da própria face (u do eixo, y absoluto) */
  function baseDaFace(c, face, aceitos) {
    var P = BP(), A = BA(), C = BC(), t = P.tipoDe(c), f, d, H;
    if (t === "parede" && c.arco && C && C.modelo) return baseCurva(c, face, aceitos);
    if (t === "parede") {
      d = P.desenhoRegiao(semFaixas(c), face, 0, aceitos); if (!d || !d.poli) return null; f = A.frameDe(c); H = P.alturaDaParede(c);
      var a = d.poli[0][0], b = d.poli[1][0], larga = d.poli.map(function (q) { return [q[0] === a ? a - 1 : (q[0] === b ? b + 1 : q[0]), q[1]]; });
      return { poli: d.poli, larga: larga, furos: d.furos.concat(tapados(c, f, d.w > 0 ? 1 : -1, face)), m: { u0: a, u1: b, L: f.L, y0: f.y0, H: H }, f: f, s: d.w > 0 ? 1 : -1 };
    }
    if (t === "laje" || face === "fundo-viga") return basePlana(c, face, aceitos);
    if (t !== "pilar" && t !== "viga") return null;
    d = P.desenhoRegiao(c, face, 0, null); if (!d || !d.poli) return null; f = d.frame;
    return { poli: d.poli, larga: d.poli, furos: d.furos || [], m: { u0: d.poli[0][0], u1: d.poli[1][0], L: f.L, y0: f.y0, H: f.H }, f: f, s: d.w > 0 ? 1 : -1 };
  }
  function baseCurva(c, face, aceitos) {
    var W = BC().modelo(c); if (!W || !W.ok) return null;
    var s = ladoDaFace(c, face), k = W.rho(s * W.t / 2) / W.R, u0 = -W.L / 2 * k, u1 = W.L / 2 * k, furos = arr(aceitos).map(function (v) {
      if (v.nicho && v.nicho.face !== face) return null;
      var a = W.y0 + num(v.y0, 0), b = W.y0 + num(v.y1, 0), x0 = num(v.x0, 0) * k, x1 = num(v.x1, 0) * k;
      return b - a > 1e-6 ? [[x0, a], [x1, a], [x1, b], [x0, b]] : null;
    }).filter(Boolean), p = [[u0, W.y0], [u1, W.y0], [u1, W.y1], [u0, W.y1]];
    return { poli: p, larga: p, furos: furos, m: { u0: u0, u1: u1, L: W.L, y0: W.y0, H: W.y1 - W.y0, k: k }, s: s, W: W, k: k };
  }
  /* laje (em cima e embaixo) e fundo da viga: a forma é a planta, com a origem no 1º vértice do contorno */
  function basePlana(c, face, aceitos) {
    var A = BA(), f = A.frameDe(c), cima = face === "topo", ct;
    if (c.contorno) { var C = BC(); ct = C && C.temArco && C.temArco(c.contorno) && C.pontosContorno ? C.pontosContorno(c.contorno).map(function (q) { return Array.isArray(q) ? q : [q.x, q.z]; }) : xz(c.contorno); }
    else ct = [[-f.L / 2, -f.t / 2], [f.L / 2, -f.t / 2], [f.L / 2, f.t / 2], [-f.L / 2, f.t / 2]].map(function (q) { return A.aMundo(f, q[0], q[1]); });
    if (!ct || ct.length < 3) return null;
    var d = deitado(ct, arr(c.furos).map(function (F) { return xz(F.pts); }).concat(ralosEm(ct, f.y1, aceitos && aceitos.ralos)), cima ? f.y1 : f.y0, cima); if (!d) return null;
    d.larga = d.poli; d.m = { plano: true, dx: ct[0][0] - d.M.x, dy: cima ? d.M.z - ct[0][1] : ct[0][1] - d.M.z, vira: cima }; d.origem = ct[0]; return d;
  }

  /* as aplicações de UMA peça, de cima para baixo: [{ face, camada, p, base, lims, R, area }]. ⚠ O recorte pela de cima usa a face COM folga nas
     pontas: a pedra avança no canto, e a de baixo não pode aparecer nesse dente */
  function aplicacoes(c, aceitos, op) {
    var R = RV(), D = DL(), P = BP(), out = [], porFace = {}; if (!R || !D || !P || !c || !c.revests) return out;
    if (P.tipoDe(c) === "platibanda") return aplicPlatibanda(c);
    Object.keys(c.revests).forEach(function (k) { var pr = k.split("|"); if (P.faceOk(c, pr[0])) (porFace[pr[0]] = porFace[pr[0]] || []).push({ k: pr[1], p: c.revests[k] }); });
    Object.keys(porFace).sort().forEach(function (face) {
      var b = baseDaFace(c, face, P.tipoDe(c) === "parede" ? aceitos : op), acima = []; if (!b) return;
      porFace[face].sort(function (x, y) { return num(y.p.ordem, 0) - num(x.p.ordem, 0) || (x.k < y.k ? 1 : -1); }).forEach(function (q) {
        var lims = D.limites(q.p, b.m).concat(acima), reg = R.regiao(b.poli, b.furos, lims);
        var larga = porFace[face].length > 1 ? R.regiao(b.larga, [], lims) : null;
        out.push({ face: face, camada: q.k, p: q.p, base: b, lims: lims, R: reg, area: reg.area });
        if (larga) larga.partes.forEach(function (pt) { acima.push({ s: -1, p: pt.p }); });
      });
    });
    return out;
  }
  function aplicPlatibanda(p) {
    var D = DL(), R = RV(), out = [];
    Object.keys(p.revests).forEach(function (k) {
      var pr = k.split("|"), q = p.revests[k], tr = dePlatibanda(p, pr[0], espDe(q)).map(function (z) { var L = z.poli[1][0], H = z.poli[2][1]; z.lims = D.limites({ de: q.de, ate: q.ate }, { u0: 0, u1: L, L: L, y0: 0, H: H }).map(function (l) { return l; }); z.R = R.regiao(z.poli, [], z.lims); return z; }), a = 0;
      tr.forEach(function (z) { a += z.R.area; }); out.push({ face: pr[0], camada: pr[1], p: q, trechos: tr, area: a });
    });
    return out;
  }
  /* o que SOBRA da pintura de uma faixa da face depois das aplicações: { pos: [u, y…], idx } no plano da face, ou null (nada em cima dela: desenha como
     sempre). ⚠ Sem o recorte a tinta e o azulejo delimitado ficavam na mesma lâmina de 3 mm e piscavam um por cima do outro */
  function resto(c, face, d, aceitos) {
    var L = aplicacoes(c, aceitos).filter(function (q) { return q.face === face && q.R; }); if (!L.length || !d || !d.poli) return null;
    var lims = []; L.forEach(function (q) { q.R.partes.forEach(function (pt) { lims.push({ s: -1, p: pt.p }); }); });
    return triang(RV().regiao(d.poli, d.furos, lims));
  }
  function triang(R) {
    var G = RV()._g, pos = [], idx = [];
    R.partes.forEach(function (pt) { G.recortar(pt.p, R).forEach(function (z) { var b = pos.length / 2, i; z.forEach(function (q) { pos.push(q[0], q[1]); }); for (i = 1; i + 1 < z.length; i++) idx.push(b, b + i, b + i + 1); }); });
    return { pos: pos, idx: idx };
  }
  /* a área da aplicação entre duas cotas absolutas (o que ela tapa de uma faixa da parede); sem cotas, ela inteira */
  /* A FORMA INTEIRA da área coberta, para quem não quer pedra por pedra (IFC): [{ p: contorno, furos: [contornos] }] no plano do trecho.
     As bordas de js/bimrevest.js são segmentos soltos: aqui eles viram laços fechados. Laço que não fecha volta em pedaços convexos (a área não se perde) */
  function formasDe(q) {
    var V = RV(), R = V.regiao(q.poli, q.furos, q.limites), nos = {}, lacos = [], sobra = 0, K = 2e3, k;
    function no(x, y) {   /* o mesmo ponto vindo de dois segmentos difere no último dígito: casa também com a casa vizinha da grade */
      var i = Math.round(x * K), j = Math.round(y * K), a, b, c; for (a = -1; a < 2; a++) for (b = -1; b < 2; b++) { c = nos[(i + a) + "," + (j + b)]; if (c && Math.abs(c.p[0] - x) < 4e-4 && Math.abs(c.p[1] - y) < 4e-4) return c; }
      return (nos[i + "," + j] = { p: [x, y], viz: [] });
    }
    R.linhas.forEach(function (s) { var a = no(s[0], s[1]), b = no(s[2], s[3]); if (a !== b) { a.viz.push(b); b.viz.push(a); } });
    function tira(a, b) { a.viz.splice(a.viz.indexOf(b), 1); b.viz.splice(b.viz.indexOf(a), 1); }
    for (k in nos) while (nos[k].viz.length) {
      var ini = nos[k], a = ini, b = a.viz[0], L = [a.p], guarda = 0; tira(a, b);
      while (b !== ini && guarda++ < 20000) {
        L.push(b.p); if (!b.viz.length) break;
        var dx = b.p[0] - a.p[0], dy = b.p[1] - a.p[1], m = null, mv = Infinity;   /* num encontro de quatro linhas, vira sempre para a esquerda: os dois laços que se tocam num ponto saem separados */
        b.viz.forEach(function (c) { var ex = c.p[0] - b.p[0], ey = c.p[1] - b.p[1], g = Math.atan2(dx * ey - dy * ex, dx * ex + dy * ey); if (-g < mv) { mv = -g; m = c; } });
        a = b; b = m; tira(a, b);
      }
      if (b === ini && L.length > 2) lacos.push(reto(L)); else sobra++;
    }
    lacos = lacos.filter(function (p) { return p.length > 2 && Math.abs(areaDe(p)) > 1e-5; });
    var fora = [], dentroL = []; lacos.forEach(function (p) {
      var n = 0, c = meioDe(p); lacos.forEach(function (o) { if (o !== p && D2(o, c)) n++; }); (n % 2 ? dentroL : fora).push(p);
    });
    var out = fora.map(function (p) { return { p: areaDe(p) < 0 ? p.slice().reverse() : p, furos: [] }; }), tot = 0;
    dentroL.forEach(function (p) { var c = meioDe(p), m = null; out.forEach(function (o) { if (D2(o.p, c) && (!m || Math.abs(areaDe(o.p)) < Math.abs(areaDe(m.p)))) m = o; }); if (m) m.furos.push(p); });
    out.forEach(function (o) { tot += Math.abs(areaDe(o.p)); o.furos.forEach(function (f) { tot -= Math.abs(areaDe(f)); }); });
    if (!sobra && Math.abs(tot - R.area) < Math.max(0.002, R.area * 0.002)) return out;
    return V.pedacos(R).map(function (p) { return { p: p, furos: [] }; });
  }
  function areaDe(p) { var s = 0, n = p.length, i, b; for (i = 0; i < n; i++) { b = p[(i + 1) % n]; s += p[i][0] * b[1] - b[0] * p[i][1]; } return s / 2; }
  function D2(p, c) { return DL().dentroDe(p, c[0], c[1]); }
  /* um ponto garantidamente dentro do laço: logo ao lado do meio do lado mais comprido */
  function meioDe(p) {
    var n = p.length, m = -1, r = null, i, a, b, L; for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; L = Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2); if (L > m) { m = L; r = [a, b]; } }
    L = Math.sqrt(m) || 1; var x = (r[0][0] + r[1][0]) / 2, y = (r[0][1] + r[1][1]) / 2, nx = -(r[1][1] - r[0][1]) / L * 1e-4, ny = (r[1][0] - r[0][0]) / L * 1e-4; return D2(p, [x + nx, y + ny]) ? [x + nx, y + ny] : [x - nx, y - ny];
  }
  /* tira os pontos no meio de um lado reto */
  function reto(p) { var n = p.length; return p.filter(function (b, i) { var a = p[(i + n - 1) % n], c = p[(i + 1) % n], ux = b[0] - a[0], uy = b[1] - a[1], vx = c[0] - b[0], vy = c[1] - b[1], L = Math.sqrt((ux * ux + uy * uy) * (vx * vx + vy * vy)) || 1; return Math.abs(ux * vy - uy * vx) / L > 1e-4 || ux * vx + uy * vy < 0; }); }
  function areaEm(q, ya, yb) {
    if (!q.R || ya == null || yb == null || (ya < -1e8 && yb > 1e8)) return q.area;
    var G = RV()._g, s = 0;
    q.R.partes.forEach(function (pt) {
      if (pt.bb[1] >= yb || pt.bb[3] <= ya) return;
      var z = G.corta(G.corta(pt.p, 0, 1, yb), 0, -1, -ya); if (z.length < 3) return;
      G.recortar(z, q.R).forEach(function (r) { s += Math.abs(G.area(r)); });
    });
    return s;
  }
  /* o u (do início da parede) do ponto clicado na parede curva; e de que lado ele está */
  function uDoPonto(c, p) { var W = BC() && BC().modelo ? BC().modelo(c) : null; return W && W.ok && W.arco ? W.local([num(p.x, 0), num(p.z, 0)])[0] + W.L / 2 : null; }
  function wDoPonto(c, p) { var W = BC() && BC().modelo ? BC().modelo(c) : null; return W && W.ok && W.arco ? W.local([num(p.x, 0), num(p.z, 0)])[1] : null; }

  /* ------------------------------------------- os vizinhos dos cantos
   * { idParede: { face: { ini: [{ ya, yb, esp }], fim: […], tudo: [{ u0, u1, ya, yb, esp }] } } } — só o revestimento com volume */
  function vizinhas(estado, vaos, guarda) {
    var m = {}, R = RV(), P = BP(); if (!R || !P) return m;
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== "parede" || !c.revests) return;
      var L = aplicacoes(c, vaos && vaos[c.id] ? vaos[c.id].aceitos : null); if (guarda) guarda[c.id] = L;
      L.forEach(function (q) {
        if (!R.valido(q.p.rev) || !(q.area > 1e-4)) return;
        var o = m[c.id] || (m[c.id] = {}), z = o[q.face] || (o[q.face] = { ini: [], fim: [], tudo: [] }), e = R.receita(q.p.rev).esp;
        [["ini", q.base.m.u0], ["fim", q.base.m.u1]].forEach(function (d) { var t = naPonta(q.R, d[1]); if (t) z[d[0]].push({ ya: t[0], yb: t[1], esp: e }); });
        q.R.partes.forEach(function (pt) { z.tudo.push({ u0: pt.bb[0], u1: pt.bb[2], ya: pt.bb[1], yb: pt.bb[3], esp: e }); });
      });
    });
    return m;
  }
  /* de que altura a que altura a região encosta na ponta u da face (null = não encosta) */
  function naPonta(R, u) {
    var a = Infinity, b = -Infinity;
    R.partes.forEach(function (pt) { pt.p.forEach(function (q, i) { var z = pt.p[(i + 1) % pt.p.length]; if (Math.abs(q[0] - u) < 1e-4 && Math.abs(z[0] - u) < 1e-4) { a = Math.min(a, q[1], z[1]); b = Math.max(b, q[1], z[1]); } }); });
    return b - a > 0.005 ? [a, b] : null;
  }
  function ladoDaFace(c, face) { return (face === "dentro") !== !!c.inverterFaces ? 1 : -1; }
  function faceDoLado(c, s) { return (s > 0) !== !!c.inverterFaces ? "dentro" : "fora"; }

  /* quanto a ponta da face avança (+) ou recua (−) por causa da vizinha, POR ALTURA: [{ ya, yb, d }].
     ⚠ Por altura porque as duas pedras nem sempre têm a mesma: com a vizinha só até 1,10 m, a de cima ficava 4 cm para fora da quina até o teto. */
  function avanco(c, f, s, ponta, esp, ctx) {
    var A = BA(), un = c.uniao || {}, lf = ponta ? un.faceFim : un.faceIni, l = ponta ? un.fim : un.ini, wF = s * f.t / 2, out = [];
    if (lf) {
      var u = uEm(lf, wF), P = A.aMundo(f, u, wF), abre = (ponta ? 1 : -1) * lf.c1 * s, achou = false;
      arr(un.juntas).forEach(function (j) {
        var B = ctx.porId[j.com]; if (!B || achou || !ctx.viz[j.com]) return;
        var fB = A.frameDe(B), uB = B.uniao || {}, minha = txt(c.id) < txt(j.com);
        [1, -1].forEach(function (sB) {
          var vB = ctx.viz[j.com][faceDoLado(B, sB)]; if (!vB) return;
          [uB.faceIni, uB.faceFim].forEach(function (lB, qual) {
            if (!lB || achou) return;
            var Q = A.aMundo(fB, uEm(lB, sB * fB.t / 2), sB * fB.t / 2); if (Math.abs(Q[0] - P[0]) + Math.abs(Q[1] - P[1]) > 0.02) return;
            var L = qual ? vB.fim : vB.ini; if (!L.length) return; achou = true;
            L.forEach(function (q) {
              var d = Math.abs(Math.abs(abre) - 1) < 0.12 ? (abre > 0 ? (minha ? q.esp : 0) : (minha ? 0 : -q.esp)) : abre * esp;   /* canto que não é de 90°: as duas vão até a linha do canto */
              if (d) out.push({ ya: q.ya, yb: q.yb, d: d });
            });
          });
        });
      });
      return out;
    }
    if (l) {   /* T: a ponta morre na face da outra — recua o revestimento dela */
      var P2 = A.aMundo(f, uEm(l, 0), 0);
      arr(un.juntas).forEach(function (j) {
        var B = ctx.porId[j.com]; if (!B || out.length || !ctx.viz[j.com]) return;
        var fB = A.frameDe(B), lB = A.aLocal(fB, P2[0], P2[1]); if (Math.abs(Math.abs(lB[1]) - fB.t / 2) > 0.02) return;
        var vT = ctx.viz[j.com][faceDoLado(B, lB[1] < 0 ? -1 : 1)]; if (!vT) return;
        vT.tudo.forEach(function (q) { if (lB[0] > q.u0 - 0.05 && lB[0] < q.u1 + 0.05) out.push({ ya: q.ya, yb: q.yb, d: -q.esp }); });
      });
    }
    return out;
  }
  /* o que tapa a face: a parede que encosta (T), o vão do cruzamento (X), o pilar unido */
  function tapados(c, f, s, face) {
    var un = c.uniao || {}, wF = s * f.t / 2, out = [];
    function r(u0, u1, y0, y1) { if (u1 - u0 > 1e-4 && y1 - y0 > 1e-4) out.push([[u0, y0], [u1, y0], [u1, y1], [u0, y1]]); }
    arr(un.abut).forEach(function (a) { if ((a.lado > 0 ? 1 : -1) === s) r(a.u0, a.u1, num(a.base, f.y0) - 0.01, num(a.topo, f.y1) + 0.01); });
    arr(un.cruz).forEach(function (g) { r(uEm(g.a, wF), uEm(g.b, wF), f.y0 - 0.01, f.y1 + 5); });
    arr(c.cortesFace).forEach(function (ct) { arr(ct.trechos).forEach(function (q) { if (q.face === face) r(q.u0, q.u1, num(q.base, f.y0) - 0.01, num(q.topo, f.y1) + 0.01); }); });
    return out;
  }
  function espelhar(L, s) { return s > 0 ? L : L.map(function (p) { return p.map(function (q) { return [-q[0], q[1]]; }).reverse(); }); }
  function descer(L, y0) { return L.map(function (p) { return p.map(function (q) { return [r4(q[0]), r4(q[1] - y0)]; }); }); }

  /* a aplicação na parede reta: as pontas avançam ou recuam por causa da vizinha, só na altura em que a pedra chega lá */
  function deParede(c, q, ctx) {
    var b = q.base, esp = espDe(q.p), poli = b.poli.map(function (z) { return z.slice(); }), furos = b.furos.slice(), ext = [0, 0];
    [b.m.u0, b.m.u1].forEach(function (u, k) {
      var T = naPonta(q.R, u), sg = k ? 1 : -1; if (!T) return;   /* o contorno não chega nesta ponta */
      var L = avanco(c, b.f, b.s, k, esp, ctx).map(function (z) { return { ya: Math.max(z.ya, T[0]), yb: Math.min(z.yb, T[1]), d: z.d }; }).filter(function (z) { return z.yb - z.ya > 0.02; }); if (!L.length) return;
      function r(a, d, y0, y1) { furos.push([[Math.min(a, d), y0], [Math.max(a, d), y0], [Math.max(a, d), y1], [Math.min(a, d), y1]]); }
      var m = 0; L.forEach(function (z) { m = Math.max(m, z.d); if (z.d < 0) r(u + sg * 1, u + sg * z.d, z.ya <= T[0] + 0.02 ? z.ya - 5 : z.ya, z.yb >= T[1] - 0.02 ? z.yb + 5 : z.yb); });
      if (!(m > 0)) return;
      ext[k] = m; var y = T[0] - 5; L.filter(function (z) { return z.d > 0; }).sort(function (x, z) { return x.ya - z.ya; }).forEach(function (z) { var lo = z.ya <= T[0] + 0.02 ? T[0] - 5 : z.ya; if (lo - y > 1e-6) r(u, u + sg * (m + 1), y, lo); y = Math.max(y, z.yb >= T[1] - 0.02 ? T[1] + 50 : z.yb); });
      if (y < T[1] + 40) r(u, u + sg * (m + 1), y, T[1] + 50);
    });
    poli.forEach(function (z) { if (Math.abs(z[0] - b.m.u0) < 1e-9) z[0] = b.m.u0 - ext[0]; else if (Math.abs(z[0] - b.m.u1) < 1e-9) z[0] = b.m.u1 + ext[1]; });
    return plano(poli, furos, q.lims, b.f, b.s);
  }
  function espDe(p) { return RV().valido(p.rev) ? RV().receita(p.rev).esp : PELE.esp; }
  /* o plano da face no referencial próprio + como ele volta para o mundo */
  function plano(poli, furos, lims, f, s) {
    return { poli: descer(espelhar([poli], s), f.y0)[0], furos: descer(espelhar(furos, s), f.y0), limites: descerL(lims, s, f.y0),
             M: { x: f.cx + s * f.t / 2 * f.si, y: f.y0, z: f.cz + s * f.t / 2 * f.co, ry: Math.atan2(f.si, f.co) + (s < 0 ? Math.PI : 0), rx: 0 } };
  }
  function descerL(lims, s, y0) { return arr(lims).map(function (l) { return { s: l.s, p: descer(espelhar([l.p], s), y0)[0] }; }); }
  function deCurva(q) {
    var b = q.base, W = b.W, s = b.s;
    return { poli: descer(espelhar([b.poli], s), W.y0)[0], furos: descer(espelhar(b.furos, s), W.y0), limites: descerL(q.lims, s, W.y0),
             M: { x: 0, y: W.y0, z: 0, ry: 0, rx: 0 }, arco: { cx: W.C[0], cz: W.C[1], R: W.R, sg: W.sg, tm: W.tm, s: s, k: b.k, t: W.t } };
  }
  /* plano deitado: o contorno em [x, z] do mundo. cima = piso (w para cima); senão, forro (w para baixo) */
  function deitado(contorno, furos, y, cima) {
    if (!contorno || contorno.length < 3) return null;
    var ox = Infinity, oz = Infinity; contorno.forEach(function (q) { ox = Math.min(ox, q[0]); oz = Math.min(oz, q[1]); });
    function p(l) { return l.map(function (q) { return [r4(q[0] - ox), r4(cima ? oz - q[1] : q[1] - oz)]; }); }
    return { poli: p(contorno), furos: arr(furos).filter(function (F) { return F && F.length > 2; }).map(p), deitado: true, M: { x: ox, y: y, z: oz, ry: 0, rx: cima ? -Math.PI / 2 : Math.PI / 2 } };
  }
  function xz(l) { return arr(l).map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }); }
  function dentro(P, x, z) { var d = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if (((P[i][1] > z) !== (P[j][1] > z)) && (x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) d = !d; return d; }
  /* os ralos furam o piso acabado (os mesmos furos da laje, BimEdit.furosDosRalos), uma vez cada */
  function ralosEm(contorno, y, ralos) {
    var visto = {}, out = [];
    arr(ralos).forEach(function (r) { if (!r || visto[r.ralo] || Math.abs(num(r.y, 0) - y) > 0.5 || !r.pts || r.pts.length < 3 || !dentro(contorno, num(r.x, 0), num(r.z, 0))) return; visto[r.ralo] = 1; out.push(xz(r.pts)); });
    return out;
  }
  /* ⚠ A normal sai do PRÓPRIO trecho (a perpendicular do lado), nunca da diagonal do quadrilátero: os cantos da platibanda são cortados em esquadria e a diagonal
     punha o tijolinho torto, atravessando o telhado (24/12/2026). Na quina, um dos dois lados avança a espessura da pedra e fecha o canto; na quina reentrante, o
     vizinho recua. `poli` é a face medida; `poliV`, a que recebe as pedras */
  function dePlatibanda(p, face, esp) {
    var dentroF = face === "dentro", L = [], out = [];
    arr(p.segs).forEach(function (sg) {
      var q = sg.quad; if (!q || q.length < 4) return;
      var a = dentroF ? q[0] : q[3], b = dentroF ? q[1] : q[2], dx = b.x - a.x, dz = b.z - a.z, c = Math.sqrt(dx * dx + dz * dz), H = num(p.topo, 0) - num(p.base, 0); if (!(c > 0.02) || !(H > 0.02)) return;
      dx /= c; dz /= c;
      var nx = dz, nz = -dx, fx = q[3].x + q[2].x - q[0].x - q[1].x, fz = q[3].z + q[2].z - q[0].z - q[1].z; if ((nx * fx + nz * fz < 0) !== dentroF) { nx = -nx; nz = -nz; }
      L.push({ a: a, b: b, c: c, H: H, d: [dx, dz], n: [nx, nz], ext: [0, 0] });
    });
    function junto(P, Q) { return Math.abs(P.x - Q.x) + Math.abs(P.z - Q.z) < 0.02; }
    if (esp > 0) L.forEach(function (t, i) {   /* a ponta final de um com a inicial do seguinte */
      L.forEach(function (v, k) {
        if (k === i || !junto(t.b, v.a)) return;
        var dn = t.d[0] * v.n[0] + t.d[1] * v.n[1], nn = t.n[0] * v.n[0] + t.n[1] * v.n[1]; if (Math.abs(dn) < 0.05) return;   /* em linha: não há quina */
        if (Math.abs(nn) < 0.12) { if (dn > 0) t.ext[1] = esp; else v.ext[0] = -esp; return; }
        var m = Math.max(-0.2, Math.min(0.2, esp * (1 - nn) / dn)); t.ext[1] = m; v.ext[0] = m;   /* canto que não é de 90°: os dois vão até a linha do canto */
      });
    });
    L.forEach(function (t) {
      /* u cresce para a direita de quem olha a face de frente: Y × n */
      var inv = t.d[0] * t.n[1] - t.d[1] * t.n[0] < 0, o = inv ? t.b : t.a, e0 = inv ? t.ext[1] : t.ext[0], e1 = inv ? t.ext[0] : t.ext[1];
      function r(u0, u1) { return [[r4(u0), 0], [r4(u1), 0], [r4(u1), r4(t.H)], [r4(u0), r4(t.H)]]; }
      out.push({ poli: r(0, t.c), poliV: r(-e0, t.c + e1), furos: [], M: { x: o.x, y: num(p.base, 0), z: o.z, ry: Math.atan2(t.n[0], t.n[1]), rx: 0 } });
    });
    return out;
  }

  /* ------------------------------------------------ PARTE DO PISO (25/12/2026)
   * Pedido do RT da RA: delimitar só uma parte do piso de um cômodo e aplicar ali outro revestimento; o resto fica como estava.
   * `partesPiso` do ambiente = [{ id, material, forma?, rev? (texto JSON), codigo? }], na ordem: a de depois passa por cima.
   * A forma é o mesmo texto da parede (js/bimdelimita.js), no plano do próprio piso: u = x − menor x do cômodo, y = menor z − z
   * (as mesmas coordenadas do trecho, ver `deitado`). Forma vazia = o piso inteiro.
   * ⚠ A origem é o canto do CÔMODO, não o ponto do ambiente: arrastar a etiqueta dentro do cômodo não pode mover o desenho.
   * ⚠ Nenhum m² é contado duas vezes: cada parte perde o que está por cima dela e o piso de baixo perde todas. */
  function partesDe(a) { return arr(a && a.partesPiso).filter(function (p) { return p && p.id && txt(p.material); }); }
  function limDaForma(forma) { return forma ? DL().limites({ forma: forma }, { plano: true, dx: 0, dy: 0 }) : []; }
  function revDaParte(p) { var r = null; if (p && p.rev) { try { r = typeof p.rev === "string" ? JSON.parse(p.rev) : p.rev; } catch (e) { r = null; } } return r && RV().valido(r) ? r : null; }
  /* base = planoDoComodo (com os furos) → { partes: [{ p, lims, area }] de baixo para cima, resto: os limites "−" do piso de baixo, areaResto } */
  function regioesDoPiso(a, base) {
    var R = RV(), acima = [], out = [], ps = partesDe(a), i;
    for (i = ps.length - 1; i >= 0; i--) {
      var lims = limDaForma(ps[i].forma).concat(acima), cheio = R.regiao(base.poli, [], lims);
      out.unshift({ p: ps[i], lims: lims, area: R.regiao(base.poli, base.furos, lims).area });
      cheio.partes.forEach(function (pt) { acima.push({ s: -1, p: pt.p }); });
    }
    return { partes: out, resto: acima, areaResto: R.regiao(base.poli, base.furos, acima).area };
  }
  /* os m² que o ORÇAMENTO usa: { total, resto, partes: [{ id, material, codigo, area }] } ou null (cômodo sem parte ou sem contorno).
     ⚠ Sem os ralos, como a área de piso do js/bimacabamento.js: senão a soma das partes não fecharia com o total do cômodo. */
  function areasDoPiso(a) {
    var base = partesDe(a).length ? planoDoComodo(a, "acabPiso", []) : null; if (!base) return null;
    var g = regioesDoPiso(a, base);
    return { total: RV().regiao(base.poli, base.furos, []).area, resto: g.areaResto, partes: g.partes.map(function (z) { return { id: txt(z.p.id), material: txt(z.p.material), codigo: txt(z.p.codigo), area: z.area }; }) };
  }
  /* em qual parte o ponto do mundo caiu (a de cima primeiro) — o id, ou "" no piso de baixo */
  function parteNoPonto(a, x, z) {
    var ps = partesDe(a), base = ps.length ? planoDoComodo(a, "acabPiso", []) : null, D = DL(), i; if (!base) return "";
    var u = x - base.M.x, v = base.M.z - z;
    for (i = ps.length - 1; i >= 0; i--) {
      var F = ps[i].forma ? D.ler(ps[i].forma) || [] : [], ok = !F.length || F[0].s < 0;
      F.forEach(function (f) { if (D.dentroDe(D.contorno(f), u, v)) ok = f.s > 0; });
      if (ok) return txt(ps[i].id);
    }
    return "";
  }
  /* o piso de baixo que sobra, em polígonos convexos no mundo [[{x, z}…]…] — a película lisa é recortada por aqui. null = sem parte: vale o contorno inteiro */
  function pisoLivre(a, ralos) {
    var base = partesDe(a).length ? planoDoComodo(a, "acabPiso", ralos) : null; if (!base) return null;
    var R = RV(), G = R._g, reg = R.regiao(base.poli, base.furos, regioesDoPiso(a, base).resto), out = [];
    reg.partes.forEach(function (pt) { G.recortar(pt.p, reg).forEach(function (q) { if (q.length > 2) out.push(q.map(function (c) { return { x: base.M.x + c[0], z: base.M.z - c[1] }; })); }); });
    return out;
  }

  /* todos os trechos revestidos do modelo. vaos = BimEdit.vaosDasParedes(estado); op.ralos = BimEdit.furosDosRalos(estado) */
  function trechos(estado, vaos, op) {
    var R = RV(), P = BP(), A = BA(), out = []; if (!R || !P || !A || !estado) return out;
    op = op || {};
    var ctx = { porId: {}, viz: null }, feitas = {};
    function poe(q, base, n) {
      if (!q) return;
      if (!q.limites) q.limites = [];
      q.id = base.id; q.peca = base.peca; q.face = base.face; q.camada = base.camada || ""; q.material = base.material; q.liso = !R.valido(base.rev); q.rev = q.liso ? PELE : base.rev; q.n = n || 0;
      if (base.ambiente) q.ambiente = base.ambiente;
      /* ⚠ a semente sai da peça e da aplicação, nunca da altura nem do contorno: digitar outra altura não pode embaralhar a parede */
      q.semente = R.semDe(txt(base.id) + "|" + base.face + "|" + q.camada + "|" + q.n);
      out.push(q);
    }
    arr(estado.caixas).forEach(function (c) { if (c && c.id != null) ctx.porId[c.id] = c; });
    arr(estado.caixas).forEach(function (c) {
      if (!c || !c.revests) return;
      if (c.tipo === "parede" && !ctx.viz) ctx.viz = vizinhas(estado, vaos, feitas);
      (feitas[c.id] || aplicacoes(c, vaos && vaos[c.id] ? vaos[c.id].aceitos : null, op)).forEach(function (q) {
        if (!(q.area > 1e-4)) return;   /* toda embaixo de outra */
        var b = { id: c.id, peca: c.tipo, face: q.face, camada: q.camada, material: txt(q.p.material), rev: q.p.rev };
        if (q.base.arco || q.base.W) poe(deCurva(q), b);
        else if (q.base.deitado) poe({ poli: q.base.poli, furos: q.base.furos, limites: q.lims, deitado: true, M: q.base.M }, b);
        else poe(c.tipo === "parede" ? deParede(c, q, ctx) : plano(q.base.poli, q.base.furos, q.lims, q.base.f, q.base.s), b);
      });
    });
    arr(estado.platibandas).forEach(function (p) {
      if (!p || !p.ok || !p.revests) return;
      aplicacoes(p).forEach(function (q) { q.trechos.forEach(function (z, i) { if (z.R.area > 1e-4) poe({ poli: z.poliV, furos: [], limites: z.lims, M: z.M }, { id: p.id, peca: "platibanda", face: q.face, camada: q.camada, material: txt(q.p.material), rev: q.p.rev }, i); }); });
    });
    /* piso e forro do AMBIENTE */
    arr(estado.ambientes).forEach(function (a) {
      var plano = partesDe(a).length ? planoDoComodo(a, "acabPiso", op.ralos) : null, pp = plano ? regioesDoPiso(a, plano) : null;
      ["acabPiso", "acabForro"].forEach(function (campo) {
        var v = volumeDoComodo(a, campo); if (!v) return;
        var q = planoDoComodo(a, campo, op.ralos);
        if (q && pp && campo === "acabPiso") { if (!(pp.areaResto > 1e-4)) return; q.limites = pp.resto; }
        poe(q, { id: a.id, peca: "ambiente", ambiente: a.id, face: campo === "acabPiso" ? "topo" : "fundo", material: v.item.nome, rev: v.rev });
      });
      if (pp) pp.partes.forEach(function (z) {
        if (!(z.area > 1e-4)) return;
        var q = planoDoComodo(a, "acabPiso", op.ralos); q.limites = z.lims; q.parte = true;
        poe(q, { id: a.id, peca: "ambiente", ambiente: a.id, face: "topo", camada: txt(z.p.id), material: txt(z.p.material), rev: revDaParte(z.p) });
      });
    });
    return out;
  }
  /* o piso (ou o forro) do ambiente tem volume? { item, rev } ou null. ⚠ Só com a receita gravada pela ferramenta (params.revPiso / revForro) E o nome do
     acabamento ainda sendo o do item: o piso que alguém escreveu com um nome parecido não pode ganhar volume sozinho, e trocar o texto em Propriedades tira a pedra */
  var PARAM = { acabPiso: "revPiso", acabForro: "revForro" };
  function volumeDoComodo(a, campo) {
    var R = RV(), it = R && a ? R.porNome(a[campo]) : null, rev = null, s = a && a.params ? a.params[PARAM[campo]] : null; if (!it || !s) return null;
    try { rev = typeof s === "string" ? JSON.parse(s) : s; } catch (e) { rev = null; }
    return R.valido(rev) && rev.item === it.id ? { item: it, rev: rev } : null;
  }
  function planoDoComodo(a, campo, ralos) {
    var c = a && a.calc, piso = campo === "acabPiso", y; if (!c || !c.contorno || c.contorno.length < 3) return null;
    y = piso ? num(c.base, 0) : num(c.topo, NaN); if (!isFinite(y)) return null;
    var ct = xz(c.contorno); return deitado(ct, arr(c.furos).map(xz).concat(piso ? ralosEm(ct, y, ralos) : []), y, piso);
  }
  function chave(q, op) { return JSON.stringify([q.poli, q.furos, arr(q.limites).map(function (l) { return [l.s, l.p.map(function (z) { return [r4(z[0]), r4(z[1])]; })]; }), q.rev, q.semente, q.deitado ? 1 : 0, q.arco ? [q.arco.R, q.arco.sg, q.arco.s, q.arco.t, q.arco.tm, q.arco.cx, q.arco.cz] : 0, op && op.teto || 0]); }

  /* ------------------------------------------------ a linha da parede que a pedra tapa
   * ⚠ No desenho técnico a tolerância da profundidade é de 2 pixels: num modelo de 60 m são 5 cm, mais que a espessura da pedra, e as divisas dos vãos da
   * parede apareciam riscando a elevação por cima das pedras. Aqui a linha é recortada pela REGIÃO do revestimento, na medida exata, em qualquer escala.
   * A linha que corre em cima da borda fica: na planta é ela que separa a parede da pedra. */
  function capa(q) {
    if (q.liso || q.arco) return null;
    var G = RV()._g, R = RV().regiao(q.poli, q.furos, q.limites), L = []; R.partes.forEach(function (pt) { G.recortar(pt.p, R).forEach(function (z) { if (z.length > 2) L.push(z); }); });
    if (!L.length) return null;
    var cy = Math.cos(q.M.ry || 0), sy = Math.sin(q.M.ry || 0), cx = Math.cos(q.M.rx || 0), sx = Math.sin(q.M.rx || 0);
    return { conv: L, bb: L.map(caixa), x: q.M.x, y: q.M.y, z: q.M.z, cy: cy, sy: sy, cx: cx, sx: sx };
  }
  function caixa(p) { var b = [Infinity, Infinity, -Infinity, -Infinity]; p.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); }); return b; }
  function naCapa(k, x, y, z) {   /* mundo → (u, y, w) da capa: a inversa de Ry·Rx */
    var a = x - k.x, b = y - k.y, c = z - k.z, u = k.cy * a - k.sy * c, q = k.sy * a + k.cy * c;
    return [u, k.cx * b + k.sx * q, -k.sx * b + k.cx * q];
  }
  /* os pedaços [t0, t1] do segmento a–b que caem dentro dos polígonos convexos */
  function trechosDentro(k, a, b) {
    var out = [], x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]);
    k.conv.forEach(function (p, i) {
      var B = k.bb[i]; if (B[0] > x1 || B[2] < x0 || B[1] > y1 || B[3] < y0) return;
      var s = RV()._g.area(p) >= 0 ? 1 : -1, t0 = 0, t1 = 1, j;
      for (j = 0; j < p.length && t0 <= t1; j++) {
        var q = p[j], r = p[(j + 1) % p.length], nx = -(r[1] - q[1]) * s, ny = (r[0] - q[0]) * s, L = Math.sqrt(nx * nx + ny * ny); if (L < 1e-9) continue;
        var da = ((a[0] - q[0]) * nx + (a[1] - q[1]) * ny) / L + 1e-5, db = ((b[0] - q[0]) * nx + (b[1] - q[1]) * ny) / L + 1e-5;   /* folga de 0,01 mm: a divisa entre dois convexos não vira fresta */
        if (da < 0 && db < 0) { t0 = 1; t1 = 0; } else if (da < 0) t0 = Math.max(t0, da / (da - db)); else if (db < 0) t1 = Math.min(t1, da / (da - db));
      }
      if (t1 - t0 > 1e-9) out.push([t0, t1]);
    });
    return unir(out);
  }
  function unir(L) { L.sort(function (a, b) { return a[0] - b[0]; }); var o = []; L.forEach(function (q) { var u = o[o.length - 1]; if (u && q[0] <= u[1] + 1e-6) u[1] = Math.max(u[1], q[1]); else o.push(q.slice()); }); return o; }
  function comum(A, B) { var o = []; A.forEach(function (a) { B.forEach(function (b) { var x = Math.max(a[0], b[0]), y = Math.min(a[1], b[1]); if (y - x > 1e-9) o.push([x, y]); }); }); return o; }
  /* as arestas de uma malha (6 números cada, no espaço dela; e = matriz do mundo) sem os trechos que as capas tapam */
  function descobertas(A, e, capas) {
    var out = [], mudou = false, i, k;
    for (i = 0; i + 5 < A.length; i += 6) {
      var P = [0, 3].map(function (d) { var x = A[i + d], y = A[i + d + 1], z = A[i + d + 2]; return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; }), tapa = [];
      for (k = 0; k < capas.length; k++) {
        var a = naCapa(capas[k], P[0][0], P[0][1], P[0][2]), b = naCapa(capas[k], P[1][0], P[1][1], P[1][2]); if (Math.abs(a[2]) > 0.0045 || Math.abs(b[2]) > 0.0045) continue;
        var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy); if (L < 1e-6) continue;
        var nx = -dy / L * 0.0012, ny = dx / L * 0.0012;   /* 1,2 mm de cada lado: só some a linha com pedra DOS DOIS lados */
        tapa = tapa.concat(comum(trechosDentro(capas[k], [a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny]), trechosDentro(capas[k], [a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny])));
      }
      if (!tapa.length) { out.push(A[i], A[i + 1], A[i + 2], A[i + 3], A[i + 4], A[i + 5]); continue; }
      mudou = true; var t = 0; unir(tapa).concat([[1, 1]]).forEach(function (q) { if (q[0] - t > 1e-5) [t, q[0]].forEach(function (v) { for (k = 0; k < 3; k++) out.push(A[i + k] + (A[i + 3 + k] - A[i + k]) * v); }); t = Math.max(t, q[1]); });
    }
    return mudou ? f32(out) : A;
  }

  /* ------------------------------------------------ dobrar no arco */
  /* parte os triângulos compridos em u: a decisão é POR ARESTA (sempre no meio), então dois triângulos vizinhos partem a aresta comum no mesmo ponto e não abre fresta */
  function partir(m, passo) {
    var P = m.pos.slice(), N = m.nor.slice(), T = m.uv.slice(), C = m.cor.slice(), I = [], meio = {}, pilha = [], i;
    function mid(a, b) {
      var k = a < b ? a + "_" + b : b + "_" + a; if (meio[k] != null) return meio[k];
      var n = P.length / 3, j; for (j = 0; j < 3; j++) { P.push((P[a * 3 + j] + P[b * 3 + j]) / 2); N.push((N[a * 3 + j] + N[b * 3 + j]) / 2); C.push((C[a * 3 + j] + C[b * 3 + j]) / 2); }
      T.push((T[a * 2] + T[b * 2]) / 2, (T[a * 2 + 1] + T[b * 2 + 1]) / 2); return (meio[k] = n);
    }
    for (i = 0; i < m.idx.length; i += 3) pilha.push([m.idx[i], m.idx[i + 1], m.idx[i + 2]]);
    while (pilha.length && I.length < 1200000) {
      var t = pilha.pop(), d = [Math.abs(P[t[0] * 3] - P[t[1] * 3]), Math.abs(P[t[1] * 3] - P[t[2] * 3]), Math.abs(P[t[2] * 3] - P[t[0] * 3])], k = d[0] >= d[1] ? (d[0] >= d[2] ? 0 : 2) : (d[1] >= d[2] ? 1 : 2);
      if (d[k] <= passo) { I.push(t[0], t[1], t[2]); continue; }
      var a = t[k], b = t[(k + 1) % 3], c = t[(k + 2) % 3], q = mid(a, b); pilha.push([a, q, c], [q, b, c]);
    }
    return { pos: P, nor: N, uv: T, cor: C, idx: I };
  }
  function noArco(A, u, y, w) {
    var U = u / (A.s * A.k), W = A.s * (A.t / 2 + w), th = A.tm + A.sg * U / A.R, r = A.R - A.sg * W, co = Math.cos(th), si = Math.sin(th);
    return { p: [A.cx + r * co, y, A.cz + r * si], n: [-A.sg * A.s * co, -A.sg * A.s * si], t: A.sg > 0 ? [-si * A.s, co * A.s] : [si * A.s, -co * A.s] };
  }
  function dobrar(m, A) {
    var q = partir(m, Math.max(0.08, Math.min(0.3, 2 * Math.sqrt(2 * A.R * 0.002)))), n = q.pos.length / 3, i, w = [];
    for (i = 0; i < n; i++) {
      var j = i * 3, z = noArco(A, q.pos[j], q.pos[j + 1], q.pos[j + 2]), nu = q.nor[j], nw = q.nor[j + 2]; w.push(q.pos[j + 2]);
      q.pos[j] = z.p[0]; q.pos[j + 1] = z.p[1]; q.pos[j + 2] = z.p[2];
      q.nor[j] = nu * z.t[0] + nw * z.n[0]; q.nor[j + 2] = nu * z.t[1] + nw * z.n[1];
    }
    q.w = w; return q;
  }

  /* ------------------------------------------------ o desenho 2D */
  /* o contorno de uma peça com menos pontos (Douglas-Peucker no polígono fechado): a pedra na elevação não precisa dos dentes de 2 mm */
  function enxugar(p, tol) {
    var n = p.length; if (n < 7) return p;
    var a = 0, b = 0, d = -1, i; for (i = 1; i < n; i++) { var q = Math.pow(p[i][0] - p[0][0], 2) + Math.pow(p[i][1] - p[0][1], 2); if (q > d) { d = q; b = i; } }
    function corre(i0, i1, out) {
      var A = p[i0 % n], B = p[i1 % n], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy) || 1e-9, m = 0, k = -1, j;
      for (j = i0 + 1; j < i1; j++) { var Q = p[j % n], h = Math.abs((Q[0] - A[0]) * dy - (Q[1] - A[1]) * dx) / L; if (h > m) { m = h; k = j; } }
      if (m > tol && k > 0) { corre(i0, k, out); out.push(p[k % n]); corre(k, i1, out); }
    }
    var out = [p[a]]; corre(a, b, out); out.push(p[b]); corre(b, a + n, out);
    return out.length > 2 ? out : p;
  }
  function segs(P, w, out) { P.forEach(function (a, i) { if (P.tp && P.tp[i] === 2) return; var b = P[(i + 1) % P.length]; out.push(a[0], a[1], w, b[0], b[1], w); }); }   /* a costura (recorte dentro da mesma peça) não é linha */
  /* a borda da espessura: a frente e os cantos de cada polígono (o fundo é a linha da própria parede) */
  function borda(P, w0, w1, out) { segs(P, w1, out); P.forEach(function (a) { out.push(a[0], a[1], w0, a[0], a[1], w1); }); }
  var MAX_SEG = 24000;
  function contornos(L) {
    var n = 0, tol = 0; L.forEach(function (p) { n += p.length; });
    if (n <= MAX_SEG && L.length < 60) return L;
    [0.004, 0.009, 0.018].some(function (t) { tol = t; n = 0; L = L.map(function (p) { var q = p.tp ? p : enxugar(p, t); n += q.length; return q; }); return n <= MAX_SEG; });
    return L;
  }
  /* o corpo simples das plantas, só para o CORTE do desenho: a região com a frente ondulada (a moita), sem as milhares de folhas */
  function corpoPlanta(g, semente) {
    var R = RV(), G = R._g, Rg = g.regiao, e = g.esp, a = Math.max(0.05, Math.min(0.16, Math.max(Rg.u1 - Rg.u0, Rg.y1 - Rg.y0) / 60)), nx = Math.max(1, Math.round((Rg.u1 - Rg.u0) / a)), ny = Math.max(1, Math.round((Rg.y1 - Rg.y0) / a)), M = new G.Malha(), i, j;
    var dx = (Rg.u1 - Rg.u0) / nx, dy = (Rg.y1 - Rg.y0) / ny, cor = [1, 1, 1], uv = function () { return [0, 0]; };
    function w(x, y) { return e * (0.72 + 0.3 * G.ruido(semente, x / (a * 2.2), y / (a * 2.2))); }
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
      G.recortar([[Rg.u0 + i * dx, Rg.y0 + j * dy], [Rg.u0 + (i + 1) * dx, Rg.y0 + j * dy], [Rg.u0 + (i + 1) * dx, Rg.y0 + (j + 1) * dy], [Rg.u0 + i * dx, Rg.y0 + (j + 1) * dy]], Rg).forEach(function (z) {
        G.face(M, z, w, 0, 0, cor, uv, 1);
        z.forEach(function (p, k) { var q = z[(k + 1) % z.length]; if (G.naBorda(Rg, p, q)) G.lateral(M, p, q, w(p[0], p[1]), w(q[0], q[1]), 0, cor, uv, 1, 1); });
      });
    }
    return { pos: M.p, idx: M.i };
  }
  function f32(a) { return new Float32Array(a); }

  /* a malha pronta: arranjos do WebGL + as linhas do desenho 2D e do contorno do 3D (no referencial do trecho; no arco, no mundo) */
  function montar(q, op) {
    var R = RV(), g = R && R.gerar({ poli: q.poli, furos: q.furos, limites: q.limites }, q.rev, { semente: q.semente, deitado: !!q.deitado, teto: op && op.teto }); if (!g) return null;
    var tipo = g.rev.tipo, folha = g.malhas.some(function (m) { return m.papel === "folha"; }), e = g.esp, out = { malhas: [], tri: 0, pecas: g.pecas, esp: e, area: g.area, tipo: tipo };
    g.malhas.forEach(function (m) {
      var v = q.arco ? dobrar(m, q.arco) : m, nV = v.pos.length / 3;
      out.malhas.push({ papel: m.papel, slug: m.slug, rug: m.rug, met: m.met, ns: m.ns, dupla: m.dupla, pos: f32(v.pos), nor: f32(v.nor), uv: f32(v.uv), cor: f32(v.cor), idx: nV > 65535 ? new Uint32Array(v.idx) : new Uint16Array(v.idx), w: v.w ? f32(v.w) : null });
      out.tri += v.idx.length / 3;
    });
    var bor = [], pec = [], perfil = [], L = contornos(g.contornos), Rg = g.regiao;
    Rg.linhas.forEach(function (s) { bor.push(s[0], s[1], e, s[2], s[3], e, s[0], s[1], 0, s[0], s[1], e); });
    if (!g.simbolo) L.forEach(function (p) { segs(p, e * 1.02, pec); }); else L.forEach(function (p) { segs(p, e * 1.1, pec); });
    if (tipo === "ripado") L.forEach(function (p) { borda(p, num(g.rev.base, 0.006), e, perfil); });
    function mundo(a) {
      if (!q.arco) return f32(a);
      var r = [], i, k; for (i = 0; i < a.length; i += 6) {   /* a linha comprida vira a corda do arco: parte antes de dobrar */
        var n = Math.max(1, Math.ceil(Math.abs(a[i + 3] - a[i]) / 0.12)); for (k = 0; k < n; k++) { var t0 = k / n, t1 = (k + 1) / n, p = noArco(q.arco, a[i] + (a[i + 3] - a[i]) * t0, a[i + 1] + (a[i + 4] - a[i + 1]) * t0, a[i + 2] + (a[i + 5] - a[i + 2]) * t0).p, z = noArco(q.arco, a[i] + (a[i + 3] - a[i]) * t1, a[i + 1] + (a[i + 4] - a[i + 1]) * t1, a[i + 2] + (a[i + 5] - a[i + 2]) * t1).p; r.push(p[0], p[1], p[2], z[0], z[1], z[2]); }
      }
      return f32(r);
    }
    out.borda = mundo(bor); out.pecasLinhas = mundo(pec);
    /* de cima: o piso mostra a paginação; a parede, a espessura (e cada ripa) */
    /* a parte do piso mostra o contorno dela na planta (o porcelanato liso não tem junta para desenhar a divisa) */
    out.planta = q.deitado ? (q.parte ? mundo(pec.concat(bor)) : out.pecasLinhas) : mundo(perfil.length ? bor.concat(perfil) : bor);
    out.vista = q.deitado ? out.borda : mundo(bor.concat(pec));
    if (folha) { var cp = corpoPlanta(g, q.semente); out.corpo = { pos: f32(cp.pos), idx: cp.idx }; if (q.arco) { var z = dobrar({ pos: cp.pos, nor: cp.pos, uv: cp.pos.map(function () { return 0; }), cor: cp.pos, idx: cp.idx }, q.arco); out.corpo = { pos: f32(z.pos), idx: z.idx, w: f32(z.w) }; } }
    return out;
  }

  var BimRevestCena = { aplicacoes: aplicacoes, formasDe: formasDe, areaEm: areaEm, resto: resto, uDoPonto: uDoPonto, wDoPonto: wDoPonto, baseDaFace: baseDaFace, PELE: PELE, PARAM: PARAM, volumeDoComodo: volumeDoComodo, planoDoComodo: planoDoComodo, partesDe: partesDe, revDaParte: revDaParte, regioesDoPiso: regioesDoPiso, areasDoPiso: areasDoPiso, parteNoPonto: parteNoPonto, pisoLivre: pisoLivre, trechos: trechos, montar: montar, chave: chave, capa: capa, descobertas: descobertas, vizinhas: vizinhas, teto: teto, MAX_SEG: MAX_SEG,
    _g: { avanco: avanco, tapados: tapados, partir: partir, dobrar: dobrar, noArco: noArco, enxugar: enxugar, deitado: deitado, plano: plano, corpoPlanta: corpoPlanta } };
  if (typeof module !== "undefined" && module.exports) module.exports = BimRevestCena;
  global.BimRevestCena = BimRevestCena;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
