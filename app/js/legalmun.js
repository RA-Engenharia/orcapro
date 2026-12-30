/* =====================================================================
 * legalmun.js — PROJETO LEGAL NO PADRÃO DA PREFEITURA (motor puro, ES5, sem DOM, Node-testável)
 *
 *   LegalMun.gerar(modelo, opcoes) → { ok, folhas[], formato, legal: { perfil, modalidade, areas, conferencia[] }, avisos[], verificacao, ... }
 *       o MESMO formato de resultado de ArqPranchas.gerar: exportar (PDF, SVG, DXF, CAD), abas de folha e ZIP servem sem mudar nada.
 *       ArqPranchas.gerar chama daqui quando opcoes.jogo = "legal" e opcoes.legal.prefeitura = um perfil de js/legalmundados.js.
 *   LegalMun.areas(c)            fechada e aberta por pavimento, ocupação e permeável, tudo do modelo
 *   LegalMun.selo(D, x, y, perfil, campos)   o selo oficial (Anexo V) campo a campo
 *   LegalMun.conferirArquivo(bytes, perfil)  { ok, mb, limiteMB, texto }: acima do limite a tela NÃO entrega o arquivo
 *   LegalMun.documentos(perfil, numero)      a lista de documentos do Anexo I, com a letra e o texto do Diário
 *   LegalMun.reduzirPdf(pdf, comprimir)      o mesmo PDF com os desenhos comprimidos (nada é redesenhado nem perde qualidade)
 *
 * SIMPLIFICADO (Anexo IV): uma A1 com implantação, locação de cada piso superior, cobertura, corte transversal, fachada e situação. A planta mostra SÓ O PERÍMETRO:
 *   nenhuma parede interna, nenhuma esquadria, nenhum nome de ambiente.
 * COMPLETO: plantas de todos os pavimentos, cortes, fachadas, cobertura, locação e situação, em quantas A1 precisar, todas com o selo.
 *
 * ÁREA COBERTA FECHADA x ABERTA: quem decide é a PAREDE. Ambiente com 85 % ou mais do contorno encostado em parede é fechado (o vão de porta e janela conta como parede);
 *   abaixo disso é aberto (varanda, garagem), menos o cômodo de planta livre, que se abre só para outro cômodo (ver ehAberto). Ambiente aberto SEM telhado nem laje por cima é descoberto e não entra na área. Telhado que passa das paredes sem ambiente embaixo é área aberta
 *   (o beiral não conta).
 * ⚠ TUDO QUE APARECE VEM DO MODELO OU DO QUE A PESSOA INFORMOU. O que falta NÃO vai escrito na prancha (nada de "informe aqui" em folha de prefeitura): vai em r.legal.conferencia, que a tela mostra.
 * Teste: tools/test-legal-prefeitura.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DD() { return dep("LegalMunDados", "./legalmundados.js"); }
  function AQ() { return dep("ArqPranchas", "./arqpranchas.js"); }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function PL() { return dep("ArqPlantas", "./arqplantas.js"); }
  function CT() { return dep("ArqCortes", "./arqcortes.js"); }
  function G() { return dep("ArqGeo", "./arqgeo.js"); }
  function DG() { return dep("ArqDiagrama", "./arqdiagrama.js"); }
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function IX() { return dep("ArqIndices", "./arqindices.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function dois(k) { return ("0" + k).slice(-2); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return v == null || !isFinite(v) ? "-" : (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function m2(v) { return br(v, 2).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " m²"; }
  function hip(x, y) { return Math.sqrt(x * x + y * y); }
  function vivo(x) { return x && x.status !== "demolido"; }

  function perfil(id) { var d = DD(); return d && Object.prototype.hasOwnProperty.call(d.PERFIS, txt(id)) ? d.PERFIS[txt(id)] : null; }
  function modalidade(pf, id) { var L = pf ? pf.modalidades : []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return L[0] || null; }

  /* ------------------------------------------------------------ CONFIGURAÇÃO (o que a tela guarda por obra) */
  var CAMPOS = ["titulo", "local", "lote", "quadra", "bairro", "proprietario", "projeto", "rt", "desenho", "data", "nota"];
  function normalizar(o) {
    o = o && typeof o === "object" ? o : {};
    var pf = perfil(o.prefeitura), r = { prefeitura: pf ? pf.id : "", modalidade: pf ? modalidade(pf, txt(o.modalidade)).id : "" };
    CAMPOS.forEach(function (k) { r[k] = txt(o[k]).trim().slice(0, 300); });
    r.rua = txt(o.rua).trim(); r.ruaLateral = txt(o.ruaLateral).trim();
    ["distanciaEsquina", "calcada", "faixaServico", "lixeira", "rebaixoDe", "rebaixoAte"].forEach(function (k) { var v = num(typeof o[k] === "string" ? o[k].replace(",", ".") : o[k], null); r[k] = v != null && v >= 0 ? v : null; });
    r.arvores = (Array.isArray(o.arvores) ? o.arvores : txt(o.arvores).split(/[;\s]+/)).map(function (v) { return num(txt(v).replace(",", "."), null); }).filter(function (v) { return v != null && v >= 0; });
    r.assinaturaNativ = o.assinaturaNativ === true; if (o.hachuraAberta === true) r.hachuraAberta = true;   /* arquivo menor: a mesma folha com menos traço de hachura */
    r.documento = txt(o.documento); r.entregues = {}; Object.keys(o.entregues && typeof o.entregues === "object" ? o.entregues : {}).forEach(function (k) { if (o.entregues[k]) r.entregues[k] = true; });
    return r;
  }

  /* ------------------------------------------------------------ GEOMETRIA: contorno e hachura da UNIÃO de polígonos
     O perímetro da casa é a borda da união de paredes e ambientes. Em vez de montar o polígono da união (que falha em contorno encostado), cada aresta é partida nos cruzamentos e só fica o trecho
     que tem casa de um lado e nada do outro. FOLGA 12 mm: a parede e o ambiente se encostam com fresta de milímetro, que não é borda. */
  var FOLGA = 0.012;
  function dentroDe(L, p) { var g = G(); for (var i = 0; i < L.length; i++) if (g.pontoEmPol(p, L[i])) return true; return false; }
  function caixaDe(P) { return G().bbox(P); }
  function contornoUniao(polys) {
    var L = arr(polys).filter(function (P) { return P && P.length >= 3; }), bx = L.map(caixaDe), out = [], vistos = {};
    L.forEach(function (P, ip) {
      var perto = []; L.forEach(function (Q, iq) { var a = bx[ip], b = bx[iq]; if (a[0] - 0.05 <= b[2] && a[2] + 0.05 >= b[0] && a[1] - 0.05 <= b[3] && a[3] + 0.05 >= b[1]) perto.push(Q); });
      for (var i = 0; i < P.length; i++) {
        var a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], C = hip(dx, dz); if (C < 1e-6) continue;
        var ux = dx / C, uz = dz / C, ts = [0, C];
        perto.forEach(function (Q) {
          if (Q === P) return;
          for (var j = 0; j < Q.length; j++) {
            var c = Q[j], d = Q[(j + 1) % Q.length], h0 = (c[0] - a[0]) * -uz + (c[1] - a[1]) * ux, h1 = (d[0] - a[0]) * -uz + (d[1] - a[1]) * ux, t0 = (c[0] - a[0]) * ux + (c[1] - a[1]) * uz, t1 = (d[0] - a[0]) * ux + (d[1] - a[1]) * uz;
            if (Math.abs(h0) < FOLGA * 1.5) ts.push(t0);
            if (Math.abs(h1) < FOLGA * 1.5) ts.push(t1);
            if (h0 * h1 < 0) ts.push(t0 + (t1 - t0) * h0 / (h0 - h1));
          }
        });
        ts = ts.filter(function (t) { return t >= -1e-9 && t <= C + 1e-9; }).sort(function (p, q) { return p - q; });
        var ini = null, fim = null;
        for (var k = 0; k + 1 < ts.length; k++) {
          if (ts[k + 1] - ts[k] < 1e-4) continue;
          var tm = (ts[k] + ts[k + 1]) / 2, mx = a[0] + ux * tm, mz = a[1] + uz * tm;
          var e = dentroDe(perto, [mx - uz * FOLGA, mz + ux * FOLGA]), d2 = dentroDe(perto, [mx + uz * FOLGA, mz - ux * FOLGA]);
          if (e !== d2) { if (ini == null) ini = ts[k]; fim = ts[k + 1]; }
          else if (ini != null) { solta(a, ux, uz, ini, fim); ini = null; }
        }
        if (ini != null) solta(a, ux, uz, ini, fim);
      }
    });
    function solta(a, ux, uz, t0, t1) {
      if (t1 - t0 < 0.02) return;
      var p = [a[0] + ux * t0, a[1] + uz * t0], q = [a[0] + ux * t1, a[1] + uz * t1], ch = [p, q].map(function (v) { return Math.round(v[0] * 50) + "," + Math.round(v[1] * 50); }).sort().join("|");
      if (vistos[ch]) return; vistos[ch] = 1; out.push([p, q]);
    }
    return emendar(out);
  }
  /* trechos na mesma reta que se encostam viram um só: linha tracejada desenhada em dobro vira linha cheia, e a pena grossa em dobro borra o canto */
  function emendar(S) {
    var L = S.map(function (s) { var dx = s[1][0] - s[0][0], dz = s[1][1] - s[0][1], C = hip(dx, dz), ux = dx / C, uz = dz / C; if (ux < -1e-3 || (Math.abs(ux) <= 1e-3 && uz < 0)) { ux = -ux; uz = -uz; }
      var a = s[0][0] * ux + s[0][1] * uz, b = s[1][0] * ux + s[1][1] * uz; return { ux: ux, uz: uz, h: -s[0][0] * uz + s[0][1] * ux, a: Math.min(a, b), b: Math.max(a, b) }; }), out = [];
    L.sort(function (p, q) { return p.a - q.a; });
    L.forEach(function (q) {
      for (var i = 0; i < out.length; i++) { var o = out[i]; if (Math.abs(o.ux * q.uz - o.uz * q.ux) < 1e-3 && Math.abs(o.h - q.h) < FOLGA && q.a <= o.b + FOLGA * 2) { o.b = Math.max(o.b, q.b); return; } }
      out.push(q);
    });
    return out.map(function (q) { function P(t) { return [q.ux * t - q.uz * q.h, q.uz * t + q.ux * q.h]; } return [P(q.a), P(q.b)]; });
  }
  /* as voltas fechadas do contorno (as pontas se encontram a menos de 5 cm) */
  function voltas(S) {
    var L = S.map(function (s) { return [s[0], s[1]]; }), out = [];
    while (L.length) {
      var s = L.shift(), P = [s[0], s[1]], achou = true;
      while (achou && hip(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) > 0.05) {
        var f = P[P.length - 1], m = null, i; achou = false;
        for (i = 0; i < L.length; i++) for (var j = 0; j < 2; j++) { var e = hip(L[i][j][0] - f[0], L[i][j][1] - f[1]); if (e < 0.05 && (!m || e < m.e)) m = { i: i, j: j, e: e }; }
        if (m) { P.push(L[m.i][1 - m.j]); L.splice(m.i, 1); achou = true; }
      }
      if (P.length > 3 && hip(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) <= 0.05) { P.pop(); out.push(P); }
    }
    return out;
  }
  /* os vazios de dentro da união: o que as paredes cercam e nenhum polígono cobre */
  function buracos(polys) {
    var V = voltas(contornoUniao(polys)), L = arr(polys);
    return V.filter(function (P) {
      for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], C = hip(b[0] - a[0], b[1] - a[1]); if (C < 0.03) continue; var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ox = (b[1] - a[1]) / C * FOLGA * 1.5, oz = -(b[0] - a[0]) / C * FOLGA * 1.5, p = [m[0] + ox, m[1] + oz]; if (!G().pontoEmPol(p, P)) p = [m[0] - ox, m[1] - oz]; return !dentroDe(L, p); }
      return false;
    });
  }
  /* parede que encontra parede de topo deixa um dente do tamanho da espessura na quina de fora; na folha o canto da casa sai cheio */
  function cantos(polys) {
    var out = [];
    voltas(contornoUniao(polys)).forEach(function (P) {
      var N = P.length, g = G(); if (N < 6) return;
      for (var i = 0; i < N; i++) {
        var a = P[i], b = P[(i + 1) % N], c = P[(i + 2) % N], d = P[(i + 3) % N], e = P[(i + 4) % N], l1 = hip(c[0] - b[0], c[1] - b[1]), l2 = hip(d[0] - c[0], d[1] - c[1]);
        if (l1 > 0.3 || l2 > 0.3 || l1 < 0.02 || l2 < 0.02 || hip(b[0] - a[0], b[1] - a[1]) < 0.6 || hip(e[0] - d[0], e[1] - d[1]) < 0.6) continue;
        if (Math.abs((c[0] - b[0]) * (d[0] - c[0]) + (c[1] - b[1]) * (d[1] - c[1])) > 0.05 * l1 * l2) continue;
        var x = [b[0] + d[0] - c[0], b[1] + d[1] - c[1]], m = [(b[0] + d[0]) / 2 * 0.5 + x[0] * 0.5, (b[1] + d[1]) / 2 * 0.5 + x[1] * 0.5]; if (!g.pontoEmPol(m, P)) out.push([b, c, d, x]);
      }
    });
    return out;
  }
  /* sem os farelos: pedacinho de contorno que não chega a 35 cm (fresta entre três paredes) vira um ponto preto na folha */
  function semFarelo(S) {
    var L = S.map(function (s, i) { return { s: s, g: i }; }), i, j; function r(k) { while (L[k].g !== k) k = L[k].g; return k; }
    function toca(a, b) { return a.some(function (p) { return b.some(function (q) { return hip(p[0] - q[0], p[1] - q[1]) < 0.05; }); }); }
    for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++) if (r(i) !== r(j) && toca(L[i].s, L[j].s)) L[r(j)].g = r(i);
    var m = {}; L.forEach(function (q, k) { var z = r(k); (m[z] = m[z] || []).push(q.s); });
    return Object.keys(m).reduce(function (o, k) { var b = caixaDe([].concat.apply([], m[k])); return Math.max(b[2] - b[0], b[3] - b[1]) < 0.35 ? o : o.concat(m[k]); }, []);
  }
  /* hachura da união (menos os polígonos de `fora`), em metros; a grade é a mesma para todos (a linha atravessa de um ambiente ao outro sem quebrar) */
  function hachuraUniao(polys, fora, passo, ang) {
    var L = arr(polys).filter(function (P) { return P && P.length >= 3; }), F = arr(fora), a = ang * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), out = [], c0 = Infinity, c1 = -Infinity;
    function rot(P) { return P.map(function (p) { return [p[0] * cs + p[1] * sn, -p[0] * sn + p[1] * cs]; }); }
    var RL = L.map(rot), RF = F.map(rot);
    RL.forEach(function (P) { P.forEach(function (p) { c0 = Math.min(c0, p[1]); c1 = Math.max(c1, p[1]); }); });
    function cortes(P, y) { var xs = []; for (var i = 0; i < P.length; i++) { var p = P[i], q = P[(i + 1) % P.length]; if ((p[1] > y) !== (q[1] > y)) xs.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); } xs.sort(function (u, v) { return u - v; }); var r = []; for (var j = 0; j + 1 < xs.length; j += 2) r.push([xs[j], xs[j + 1]]); return r; }
    function junta(I, tol) { I.sort(function (u, v) { return u[0] - v[0]; }); var r = []; I.forEach(function (q) { var u = r[r.length - 1]; if (u && q[0] <= u[1] + tol) u[1] = Math.max(u[1], q[1]); else r.push(q.slice()); }); return r; }
    for (var k = Math.ceil(c0 / passo); k * passo < c1; k++) {
      var y = k * passo + 1e-7, I = [], O = [];
      RL.forEach(function (P) { I = I.concat(cortes(P, y)); }); RF.forEach(function (P) { O = O.concat(cortes(P, y)); });
      I = junta(I, 0.03); O = junta(O, 0.03);
      I.forEach(function (q) {
        var ini = q[0];
        O.forEach(function (o) { if (o[1] <= ini || o[0] >= q[1]) return; if (o[0] - ini > 0.01) solta(ini, o[0], y); ini = Math.max(ini, o[1]); });
        if (q[1] - ini > 0.01) solta(ini, q[1], y);
      });
    }
    function solta(x0, x1, y0) { out.push([x0 * cs - y0 * sn, x0 * sn + y0 * cs, x1 * cs - y0 * sn, x1 * sn + y0 * cs]); }
    return out;
  }
  /* separa em partes que não se encostam (a casa e a edícula ganham cada uma a sua área) */
  function partes(polys) {
    var g = G(), L = arr(polys), dono = L.map(function (q, i) { return i; }), bx = L.map(caixaDe);
    function raiz(i) { while (dono[i] !== i) i = dono[i]; return i; }
    function toca(A, B) {
      var i, j; for (i = 0; i < A.length; i++) if (g.distPolSeg(B, A[i], A[(i + 1) % A.length]) < FOLGA * 2) return true;
      for (j = 0; j < B.length; j++) if (g.pontoEmPol(B[j], A)) return true;
      return g.pontoEmPol(A[0], B);
    }
    for (var i = 0; i < L.length; i++) for (var j = i + 1; j < L.length; j++) {
      if (raiz(i) === raiz(j)) continue;
      var a = bx[i], b = bx[j]; if (a[0] - 0.05 > b[2] || a[2] + 0.05 < b[0] || a[1] - 0.05 > b[3] || a[3] + 0.05 < b[1]) continue;
      if (toca(L[i], L[j])) dono[raiz(j)] = raiz(i);
    }
    var m = {}; L.forEach(function (P, k) { var r = raiz(k); (m[r] = m[r] || []).push(P); });
    return Object.keys(m).map(function (k) { return m[k]; });
  }

  /* ------------------------------------------------------------ ÁREAS */
  function fracaoComParede(pts, paredes) {
    var g = G(), tot = 0, com = 0;
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i], b = pts[(i + 1) % pts.length], C = hip(b[0] - a[0], b[1] - a[1]), N = Math.max(1, Math.round(C / 0.1)); tot += C;
      for (var k = 0; k < N; k++) {
        var t = (k + 0.5) / N, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        if (paredes.some(function (w) { return g.pontoEmPol(p, w.pts) || w.pts.some(function (q, j) { return g.distPontoSeg(p, q, w.pts[(j + 1) % w.pts.length]) < 0.06; }); })) com += C / N;
      }
    }
    return tot > 0 ? com / tot : 0;
  }
  /* ⚠ planta livre: a sala que se abre para a cozinha (linha de separação, sem parede) tem pouca parede e NÃO é varanda. Só é aberto o ambiente que dá para FORA sem parede: o lado que encosta em
     outro ambiente não conta como abertura. Varanda e garagem (pelo nome) ligadas à sala sem parede continuam abertas. Sem isto, a casa de referência saía com 151 m² "abertos" no térreo. */
  var ABERTO_RE = /(varanda|garagem|sacada|alpendre|abrigo|terra[cç]o|pergolad|area aberta|área aberta|p[oó]rtico|marquise|deck)/i;
  function ehAberto(a, paredes, todos) {
    if (fracaoComParede(a.pts, paredes) >= 0.85) return false;
    if (ABERTO_RE.test(txt(a.nome))) return true;
    return fracaoComParede(a.pts, paredes.concat(todos.filter(function (b) { return b !== a; }))) < 0.85;
  }
  function interArea(A, B) { var g = G(); return B.length ? Math.max(0, g.uniaoArea(A) + g.uniaoArea(B) - g.uniaoArea(A.concat(B))) : 0; }
  function permeavelPorNome(a) { var R = IX().PERMEAVEL_RE, p = a.params || {}; return p.permeavel === true || p.permeavel === "true" || p.permeavel === 1 || p.permeavel === "1" || R.test(txt(a.piso)) || R.test(txt(a.nome)); }
  /* c = o contexto do gerador (ArqPranchas._cad). Devolve, por pavimento, os polígonos e as áreas */
  function areas(c) {
    var g = G(), d = c.dados, dep0 = c.depois || d, nP = Math.max(1, arr(d.pavimentos).length), pavs = [], avisos = [], op = c.legal || {};
    var tel = arr(d.telhados).filter(vivo).map(function (t) { return t.pts; }).filter(function (P) { return arr(P).length >= 3; });
    var ambs = arr(dep0.ambientes).filter(vivo).filter(function (a) { return !permeavelPorNome(a); });
    for (var p = 0; p < nP; p++) {
      var par = arr(d.paredes).filter(function (w) { return vivo(w) && !w.muro && (w.pav || 0) === p; }), A = ambs.filter(function (a) { return (a.pav || 0) === p; });
      /* o que cobre este pavimento: telhado, laje de cima e os ambientes de cima */
      var cobre = tel.concat(arr(d.lajes).filter(function (l) { return vivo(l) && (!l.piso || (l.pav || 0) > p); }).map(function (l) { return l.pts; }), ambs.filter(function (a) { return (a.pav || 0) > p; }).map(function (a) { return a.pts; }));
      var fech = [], abt = [], desc = [], usadas = {};
      A.forEach(function (a) {
        var abre = op.abertos && op.abertos[a.id] != null ? !!op.abertos[a.id] : ehAberto(a, par, A);
        if (!abre) { fech.push(a); return; }
        if (cobre.length && interArea([a.pts], cobre) < 0.5 * g.areaPol(a.pts)) desc.push(a); else abt.push(a);
      });
      var PF = fech.map(function (a) { return a.pts; }), soltas = [];
      par.forEach(function (w) { if (PF.length ? fech.some(function (a) { return encosta(w.pts, a.pts); }) : true) { usadas[w.id] = 1; } });
      var paredesF = par.filter(function (w) { return usadas[w.id]; }).map(function (w) { return w.pts; });
      if (PF.length) PF = PF.concat(paredesF);
      var PA = abt.map(function (a) { return a.pts; });
      /* ⚠ parede que não encosta em cômodo nenhum (o muro da divisa que ninguém marcou como muro, o revestimento por fora, a parede solta do jardim) NÃO é área coberta: contada, o muro da casa de
         referência somava 11,92 m² de "área coberta aberta" e aumentava a taxa de ocupação. Ela sai na implantação só como linha fina. */
      par.forEach(function (w) { if (usadas[w.id] || !PF.length) return; if (abt.some(function (a) { return encosta(w.pts, a.pts); })) PA.push(w.pts); else soltas.push(w); });
      if (abt.length) arr(d.pilares).forEach(function (w) { if (vivo(w) && (w.pav || 0) === p && abt.some(function (a) { return encosta(w.pts, a.pts); })) PA.push(w.pts); });
      /* o que as paredes cercam sem ambiente criado: com piso e cobertura é área fechada (o closet sem nome não some do quadro); sem um dos dois é pátio ou pé-direito duplo e fica de fora */
      var semNome = 0, vazio = 0, vaos = [];
      if (PF.length) buracos(PF.concat(soltas.map(function (w) { return w.pts; }), PA)).forEach(function (Q) {
        var aq = g.areaPol(Q); if (aq < 0.3) { PF.push(Q); return; }
        var piso = p === 0 ? [Q] : arr(d.lajes).filter(function (l) { return vivo(l) && l.piso && (l.pav || 0) === p; }).map(function (l) { return l.pts; });
        if (interArea([Q], piso) >= 0.5 * aq && (!cobre.length || interArea([Q], cobre) >= 0.5 * aq)) { PF.push(Q); semNome += aq; } else { vazio += aq; vaos.push(Q); }
      });
      if (semNome > 0) { soltas = soltas.filter(function (w) { if (!encostaEmAlgum(w.pts, PF.slice(fech.length + paredesF.length))) return true; PF.push(w.pts); return false; }); avisos.push((txt((arr(d.pavimentos)[p] || {}).nome) || "Térreo") + ": contei como área fechada " + m2(r2(semNome)) + " cercados por parede e sem ambiente criado. Crie os ambientes para conferir."); }
      /* a parede que cerca o vazio continua no contorno (sem hachura): sem isto a planta mostrava só tocos de parede saindo do corredor */
      var cerca = vaos.length ? soltas.filter(function (w) { return encostaEmAlgum(w.pts, vaos); }).map(function (w) { return w.pts; }) : []; if (cerca.length) soltas = soltas.filter(function (w) { return cerca.indexOf(w.pts) < 0; });
      if (vazio > 0) avisos.push((txt((arr(d.pavimentos)[p] || {}).nome) || "Térreo") + ": " + m2(r2(vazio)) + " cercados por parede, sem piso ou sem cobertura no modelo, ficaram fora da área construída.");
      PF = PF.concat(PF.length ? cantos(PF) : []);
      /* telhado além das paredes, sem ambiente desenhado embaixo: só no pavimento mais alto daquele ponto, isto é, onde nada mais acima ou ao lado o explica */
      if (p === 0 && tel.length) {
        var tudo = PF.concat(PA, desc.map(function (a) { return a.pts; }), ambs.filter(function (a) { return (a.pav || 0) > 0; }).map(function (a) { return a.pts; }), arr(d.paredes).filter(function (w) { return vivo(w) && !w.muro && (w.pav || 0) > 0; }).map(function (w) { return w.pts; }));
        var sobra = g.uniaoArea(tel.concat(tudo)) - g.uniaoArea(tudo);
        if (PF.length && sobra > 1) { PA = PA.concat(tel); avisos.push("O telhado cobre " + m2(r2(sobra)) + " sem ambiente desenhado embaixo: contei como área coberta aberta. Desenhe o ambiente (varanda, garagem) para a área sair pelo contorno certo."); }
      }
      var aF = g.uniaoArea(PF), aT = g.uniaoArea(PF.concat(PA));
      if (desc.length) avisos.push("Sem cobertura no modelo, não contei como área construída: " + desc.map(function (a) { return a.nome + " (" + m2(r2(g.areaPol(a.pts))) + ")"; }).join(", ") + ".");
      pavs.push({ pav: p, nome: txt((arr(d.pavimentos)[p] || {}).nome) || (p ? "Pavimento " + (p + 1) : "Térreo"), fechada: r2(aF), aberta: r2(Math.max(0, aT - aF)), total: r2(aF) + r2(Math.max(0, aT - aF)), polF: PF, polA: PA, soltas: soltas, vazios: vaos, cerca: cerca, ambF: fech, ambA: abt });
    }
    var tot = { fechada: 0, aberta: 0 }; pavs.forEach(function (q) { tot.fechada += q.fechada; tot.aberta += q.aberta; });
    var ix = c.idx || {}, soma = r2(tot.fechada + tot.aberta), doModelo = ix.areas ? ix.areas.total : null;
    if (!pavs.some(function (q) { return q.polF.length; })) avisos.push("O modelo não tem ambiente fechado delimitado: sem ele não dá para medir a área coberta. Crie os ambientes (sala, quarto...).");
    if (doModelo != null && soma && Math.abs(doModelo - soma) > 0.05 * Math.max(1, soma) * 0.2) avisos.push("Área construída do quadro: " + m2(soma) + "; pela conta geral do modelo (com piso descoberto e sem telhado solto): " + m2(doModelo) + ". A diferença vem de piso sem cobertura ou de telhado sem ambiente.");
    /* a projeção do modelo conta toda parede que não é muro: tira daqui as soltas, que não são edificação */
    var casa = [], fora = []; pavs.forEach(function (q) { casa = casa.concat(q.polF, q.polA); fora = fora.concat(q.soltas.map(function (w) { return w.pts; })); });
    var mais = fora.length && casa.length ? g.uniaoArea(casa.concat(fora)) - g.uniaoArea(casa) : 0;
    /* o muro da divisa sem nome já saiu da projeção em js/arqindices.js (murosDivisa): descontado aqui de novo, a taxa saía menor que a verdadeira */
    var jaFora = {}; arr(ix.murosDivisa).forEach(function (id) { jaFora[id] = 1; });
    var aTirar = []; pavs.forEach(function (q) { q.soltas.forEach(function (w) { if (!jaFora[w.id]) aTirar.push(w.pts); }); });
    var tira = aTirar.length && casa.length ? g.uniaoArea(casa.concat(aTirar)) - g.uniaoArea(casa) : 0, ocup = ix.projecao ? r2(ix.projecao.depois - tira) : null;
    if (mais > 0.5 && ocup != null) avisos.push("Paredes que não encostam em cômodo nenhum (muro da divisa ou revestimento por fora), " + m2(r2(mais)) + ", não entraram na área construída nem na taxa de ocupação.");
    return { pavimentos: pavs, fechada: r2(tot.fechada), aberta: r2(tot.aberta), total: soma, terreno: ix.terreno ? ix.terreno.area : null, ocupacao: ocup, ocupacaoPct: ocup != null && ix.terreno && ix.terreno.area ? r2(ocup / ix.terreno.area * 100) : ix.ocupacaoPct,
      permeavel: ix.permeavel ? ix.permeavel.area : null, permeavelPct: ix.permeavelPct, aproveitamento: ix.terreno && ix.terreno.area ? r2(soma / ix.terreno.area) : null, avisos: avisos };
  }
  function encostaEmAlgum(W, L) { return L.some(function (A) { return encosta(W, A); }); }
  function encosta(W, A) { var g = G(), i; for (i = 0; i < W.length; i++) if (g.distPolSeg(A, W[i], W[(i + 1) % W.length]) < 0.06) return true; return W.some(function (p) { return g.pontoEmPol(p, A); }); }
  function regioesPermeaveis(c) {
    var R = [], RX = /(grama|gramado|jardim|canteiro|terra|solo|vegeta|seixo|brita drenante)/i;
    arr(c.dados.terreno.subregioes).forEach(function (s) { if (RX.test(txt(s.material)) || IX().PERMEAVEL_RE.test(txt(s.nome))) R.push({ nome: txt(s.nome) || txt(s.material), material: txt(s.material), pts: s.pts }); });
    arr((c.depois || c.dados).ambientes).filter(vivo).forEach(function (a) { if (permeavelPorNome(a)) R.push({ nome: a.nome, material: txt(a.piso), pts: a.pts }); });
    return R.filter(function (r) { return arr(r.pts).length >= 3; });
  }

  /* ------------------------------------------------------------ PENAS E TÍTULOS */
  function estilo(padrao) {
    var E = DS().estilo(padrao);
    E.camadas["LEG-PERIMETRO"] = { mm: 0.5, dash: null, cor: "#000" }; E.camadas["LEG-FIO"] = { mm: 0.18, dash: null, cor: "#000" }; E.camadas["LEG-DIVISA"] = { mm: 0.35, dash: null, cor: "#000" }; E.camadas["LEG-SUAVE"] = { mm: 0.18, dash: null, cor: "#000" };
    E.camadas["LEG-FAIXA"] = { mm: 0.18, dash: "3 1", cor: "#000" }; E.camadas["LEG-PROJECAO"] = { mm: 0.25, dash: "1.6 1", cor: "#000" }; E.camadas["ARQ-HACHURA-LEG"] = { mm: 0.13, dash: null, cor: "#7d7d7d" }; E.camadas["ARQ-HACHURA-GRAMA"] = { mm: 0.18, dash: null, cor: "#5b7a4c" }; E.camadas["LEG-VERDE"] = { mm: 0.18, dash: null, cor: "#3c7a2a" };
    return E;
  }
  /* o título embaixo do desenho, à esquerda, com a escala na linha de baixo: como na prancha modelo da prefeitura */
  function tituloEmbaixo(D, x, y, nome, escala) {
    D.texto(x, y + 4, nome, 4, { peso: 0.12 });
    if (escala) D.texto(x, y + 8.2, "ESCALA: 1/" + escala, 2.5);
  }
  /* desenha e põe o título sob a tinta */
  function comTitulo(D, nome, escala, fn) {
    var g = DG(), m0 = g.marca(D), r = fn(), rec = g.recorte(D, m0, g.marca(D));
    if (rec.box) tituloEmbaixo(D, rec.box[0], rec.box[3] + 5, nome, escala);
    return r;
  }
  function linhaP(D, M, a, b, cam) { var p = M.Pp(a), q = M.Pp(b); D.linha(p[0], p[1], q[0], q[1], cam); }
  /* o texto da área em cima da hachura, com o papel branco por baixo; deitado quando a região é mais alta que larga e o texto não cabe */
  /* o ponto da região mais longe da borda e do que está em `fora` (o gramado que dá a volta na casa: o meio dele é dentro da casa) */
  function miolo(P, fora) {
    var g = G(), b = g.bbox(P), m = null, px = Math.max((b[2] - b[0]) / 40, (b[3] - b[1]) / 40, 0.05);
    for (var x = b[0] + px / 2; x < b[2]; x += px) for (var z = b[1] + px / 2; z < b[3]; z += px) {
      var p = [x, z]; if (!g.pontoEmPol(p, P) || dentroDe(fora, p)) continue; var e = Infinity;
      [P].concat(fora).forEach(function (Q) { for (var i = 0; i < Q.length; i++) e = Math.min(e, g.distPontoSeg(p, Q[i], Q[(i + 1) % Q.length])); });
      if (!m || e > m.e) m = { p: p, e: e };
    }
    return m && m.p;
  }
  function rotulo(D, M, P, linhas, h, centro) {
    var d = DS(), g = G(), b = g.bbox(P.map(function (p) { return M.Pp(p); })), w = 0, cc = M.Pp(g.centroide(P));
    if (centro) cc = M.Pp(centro);
    else if (!g.pontoEmPol(g.centroide(P), P)) cc = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
    linhas.forEach(function (s) { w = Math.max(w, d.largTexto(s, h)); });
    var alt = linhas.length * h * 1.35, rot = w + 2 > b[2] - b[0] && b[3] - b[1] > b[2] - b[0], W = rot ? alt : w, H = rot ? w : alt;
    var tent = [[0, 0]], i; for (i = 1; i <= 8; i++) tent.push([0, i * 2.5], [0, -i * 2.5], [i * 2.5, 0], [-i * 2.5, 0], [i * 2.5, i * 2.5], [-i * 2.5, -i * 2.5]);
    var ok = null; tent.some(function (t) {
      var x = cc[0] + t[0], y = cc[1] + t[1], q = [x - W / 2 - 0.8, y - H / 2 - 0.6, x + W / 2 + 0.8, y + H / 2 + 0.6];
      if (q[0] < b[0] || q[2] > b[2] || q[1] < b[1] || q[3] > b[3] || !D.livre(q, 0.2)) return false; ok = [x, y]; return true;
    });
    var fora = !ok; if (!ok) ok = cc;
    d.mascara(D, [ok[0] - W / 2 - 0.8, ok[1] - H / 2 - 0.5, ok[0] + W / 2 + 0.8, ok[1] + H / 2 + 0.5]);
    linhas.forEach(function (s, k) {
      var o = -alt / 2 + h * 1.35 * (k + 0.5);
      if (rot) D.texto(ok[0] + o + h * 0.36, ok[1], s, h, { al: "C", rot: -90 }); else D.texto(ok[0], ok[1] + o + h * 0.36, s, h, { al: "C" });
    });
    return !fora;
  }
  function pontilhado(D, M, P, fora, hx) {
    /* a grama: tracinhos soltos numa grade deslocada, sempre os mesmos para o mesmo desenho (nada de sorteio: a prancha gerada duas vezes é a mesma) */
    var g = G(), Q = P.map(function (p) { return M.Pp(p); }), b = g.bbox(Q), area = g.areaPol(Q), passo = Math.max(1.7, Math.sqrt(area / 5000)) * (hx || 1), i = 0, j = 0, F = fora.map(function (R) { return R.map(function (p) { return M.Pp(p); }); });
    for (var y = b[1] + passo / 2; y < b[3]; y += passo, j++) for (var x = b[0] + (j % 2 ? passo : passo / 2), k = 0; x < b[2]; x += passo, k++) {
      i = (k * 7 + j * 13) % 8; var a = i * Math.PI / 8 + 0.3, px = x + ((k * 5 + j * 3) % 7 - 3) * passo * 0.08, py = y + ((k * 3 + j * 5) % 7 - 3) * passo * 0.08, dx = Math.cos(a) * 0.35, dy = Math.sin(a) * 0.35;
      if (!g.pontoEmPol([px, py], Q) || dentroDe(F, [px, py])) continue;
      D.linha(px - dx, py - dy, px + dx, py + dy, "ARQ-HACHURA-GRAMA");
    }
  }

  /* ------------------------------------------------------------ O LOTE: a frente, a rua e o que fica na calçada */
  function frente(c) {
    var idx = c.idx, lote = idx.terreno && idx.terreno.contorno, i = idx.ladoFrente; if (!lote || i == null || i < 0) return null;
    var a = lote[i], b = lote[(i + 1) % lote.length], C = hip(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / C, (b[1] - a[1]) / C], v = [u[1], -u[0]], m = [(a[0] + b[0]) / 2 + v[0] * 0.05, (a[1] + b[1]) / 2 + v[1] * 0.05];
    if (G().pontoEmPol(m, lote)) v = [-v[0], -v[1]];
    /* as medidas ao longo da calçada contam da ESQUERDA de quem está na rua olhando o lote: a direita dessa pessoa é (-v)×... = girar o olhar -v */
    var dir = [v[1], -v[0]]; if (dir[0] * u[0] + dir[1] * u[1] < 0) { var t = a; a = b; b = t; u = [-u[0], -u[1]]; }
    return { a: a, b: b, u: u, v: v, L: C, P: function (s, o) { return [a[0] + u[0] * s + v[0] * o, a[1] + u[1] * s + v[1] * o]; } };
  }
  /* o rebaixo do meio-fio sai do PORTÃO do modelo: o vão mais largo que 2,20 m paralelo à frente, até 12 m dela */
  function portao(c, fr) {
    var melhor = null, pid = {}; arr(c.dados.paredes).forEach(function (w) { pid[w.id] = w; });
    arr(c.dados.vaos).forEach(function (v) {
      if (!vivo(v) || !(v.largura >= 2.2)) return; var w = pid[v.parede]; if (!w) return;
      var ex = Math.cos(num(w.rotY, 0)), ez = -Math.sin(num(w.rotY, 0)); if (Math.abs(ex * fr.u[0] + ez * fr.u[1]) < 0.95) return;
      var s = (v.x - fr.a[0]) * fr.u[0] + (v.z - fr.a[1]) * fr.u[1], o = -((v.x - fr.a[0]) * fr.v[0] + (v.z - fr.a[1]) * fr.v[1]);
      if (o < -0.5 || o > 12) return; if (!melhor || o < melhor.o) melhor = { o: o, de: s - v.largura / 2, ate: s + v.largura / 2 };
    });
    return melhor;
  }
  function larguraCalcada(c) { var L = c.legal, v = num(L.calcada, num(c.op.passeio, null)); return v != null && v > 0 ? v : 2; }

  /* cadeia de cotas em volta do lote: as divisas e as quinas da edificação naquele eixo */
  function cotasLote(D, M, lote, blocos, o) {
    var d = DS(), g = G(), L = g.bbox(lote), a1 = d.S.afastamento1(), entre = d.S.entreCadeias(M.den); d.escalaCota(D, M.den);
    var xs = [L[0], L[2]], zs = [L[1], L[3]]; blocos.forEach(function (B) { var b = g.bbox([].concat.apply([], B)); xs.push(b[0], b[2]); zs.push(b[1], b[3]); });
    function uni(V, lo, hi) { V = V.filter(function (v) { return v >= lo - 1e-6 && v <= hi + 1e-6; }).sort(function (p, q) { return p - q; }); var r = []; V.forEach(function (v) { if (!r.length || v - r[r.length - 1] > 0.06) r.push(v); }); if (hi - r[r.length - 1] > 1e-6 && r.length > 1) r[r.length - 1] = hi; return r; }
    xs = uni(xs, L[0], L[2]); zs = uni(zs, L[1], L[3]);
    function cad(P, off, vals) { return D.cadeia(P, off, vals, { offs: [off + (off > 0 ? 1 : -1) * 4.5, off + (off > 0 ? 1 : -1) * 7], desde: P.map(function () { return d.S.COTA.linha_de_chamada.do_objeto_mm; }) }); }
    function h(V, z, sg, of) { var P = V.map(function (x) { return M.P(x, z); }), v = []; for (var i = 0; i + 1 < V.length; i++) v.push(d.cotaTxt(V[i + 1] - V[i])); var r = cad(P, sg * of, v); return typeof r === "number" ? Math.abs(r) : of; }
    function vv(V, x, sg, of) { var W = V.slice().reverse(), P = W.map(function (z) { return M.P(x, z); }), v = []; for (var i = 0; i + 1 < W.length; i++) v.push(d.cotaTxt(W[i] - W[i + 1])); var r = cad(P, sg * of, v); return typeof r === "number" ? Math.abs(r) : of; }
    var topo = o.topo !== false, of;
    if (topo) { of = xs.length > 2 ? h(xs, L[1], 1, a1) + entre : a1; h([L[0], L[2]], L[1], 1, of); }
    else { of = xs.length > 2 ? h(xs, L[3], -1, a1) + entre : a1; h([L[0], L[2]], L[3], -1, of); }
    if (o.esq !== false) { of = zs.length > 2 ? vv(zs, L[0], 1, a1) + entre : a1; vv([L[1], L[3]], L[0], 1, of); }
    else { of = zs.length > 2 ? vv(zs, L[2], -1, a1) + entre : a1; vv([L[1], L[3]], L[2], -1, of); }
  }
  function mapa(c, escala) { var lote = c.idx.terreno.contorno, b = G().bbox(lote), M = DS().mapa(b, 60, 60, 1000 / escala); M.den = escala; return M; }
  /* o lado da folha em que a rua aparece: as cotas do lote vão para os lados sem rua */
  function ladosCota(fr) { if (!fr) return {}; return Math.abs(fr.v[1]) >= Math.abs(fr.v[0]) ? { topo: fr.v[1] > 0 } : { esq: fr.v[0] > 0 }; }

  function rua(D, M, c, fr, completa) {
    if (!fr) return; var d = DS(), L = c.legal, lg = larguraCalcada(c), k = M.k, ext = 1.0;
    function T(s, o, t, h) { var p = M.Pp(fr.P(s, o)), a = M.Pp(fr.a), b = M.Pp(fr.b), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (ang > 90.5) ang -= 180; if (ang <= -90) ang += 180; if (Math.abs(Math.abs(ang) - 90) < 1) ang = -90; D.texto(p[0], p[1], t, h, { al: "C", rot: ang, meio: true }); }
    linhaP(D, M, fr.P(-ext, lg), fr.P(fr.L + ext, lg), "LEG-DIVISA");   /* o meio-fio */
    if (!completa) { T(fr.L * 0.5, lg / 2, "Calçada", 2.5); T(fr.L * 0.5, lg + 4.5 / k, L.rua || "Rua", 3); return; }
    var fx = L.faixaServico, reb = L.rebaixoDe != null && L.rebaixoAte > L.rebaixoDe ? { de: L.rebaixoDe, ate: L.rebaixoAte } : portao(c, fr), ocup = [];
    if (c.corteAA) { var ec = c.corteAA.eixo === "x" ? [fr.a[0], c.corteAA.coord] : [c.corteAA.coord, fr.a[1]], sc = (ec[0] - fr.a[0]) * fr.u[0] + (ec[1] - fr.a[1]) * fr.u[1]; ocup.push([sc - 0.3, sc + 0.3]); }   /* a linha do corte atravessa a calçada: nome nenhum em cima dela */
    if (fx > 0 && fx < lg) linhaP(D, M, fr.P(-ext, lg - fx), fr.P(fr.L + ext, lg - fx), "LEG-FAIXA");
    var fs = fx > 0 && fx < lg ? fx : Math.min(0.7, lg / 2);
    if (reb) {   /* o rebaixo com as duas abas inclinadas (0,50 m cada) */
      var aba = 0.5; linhaP(D, M, fr.P(reb.de, lg - fs), fr.P(reb.de, lg), "LEG-SUAVE"); linhaP(D, M, fr.P(reb.ate, lg - fs), fr.P(reb.ate, lg), "LEG-SUAVE"); linhaP(D, M, fr.P(reb.de, lg - fs), fr.P(reb.ate, lg - fs), "LEG-SUAVE");
      linhaP(D, M, fr.P(reb.de, lg - fs), fr.P(reb.de - aba, lg), "LEG-SUAVE"); linhaP(D, M, fr.P(reb.ate, lg - fs), fr.P(reb.ate + aba, lg), "LEG-SUAVE");
      ocup.push([reb.de - aba, reb.ate + aba]);
      var p0 = M.Pp(fr.P(reb.de, lg)), p1 = M.Pp(fr.P(reb.ate, lg)), s = cotaFora(D, M, fr, lg, reb.de, reb.ate); void p0; void p1; void s;
      T((reb.de + reb.ate) / 2, lg - fs / 2, "Rebaixo", Math.min(2.5, fs * k * 0.5));
      c.legalFeito.rebaixo = true;
    }
    if (L.lixeira != null && L.lixeira <= fr.L) {
      var q = [fr.P(L.lixeira - 0.4, lg - 0.5), fr.P(L.lixeira + 0.4, lg - 0.5), fr.P(L.lixeira + 0.4, lg - 0.05), fr.P(L.lixeira - 0.4, lg - 0.05)].map(M.Pp); D.poli(q, "LEG-SUAVE", true);
      T(L.lixeira, fx > 0.55 ? lg - fx - 1.9 / k : lg - 0.5 - 1.9 / k, "Lixeira", 2.5); if (reb && L.lixeira + 0.4 > reb.de - 0.5 && L.lixeira - 0.4 < reb.ate + 0.5) c.legalFeito.lixeiraNoRebaixo = true; ocup.push([L.lixeira - 0.5, L.lixeira + 0.5]); c.legalFeito.lixeira = true;
    }
    var av = L.arvores.slice(); arr(c.dados.terreno.componentes).forEach(function (cp) { var s = (cp.x - fr.a[0]) * fr.u[0] + (cp.z - fr.a[1]) * fr.u[1], o = (cp.x - fr.a[0]) * fr.v[0] + (cp.z - fr.a[1]) * fr.v[1]; if (o > 0 && o <= lg && s >= 0 && s <= fr.L && !/arbusto/i.test(txt(cp.tipo || cp.tipoComp))) av.push(s); });
    av.forEach(function (s) {
      var p = M.Pp(fr.P(s, lg - fs / 2)), R = 0.75 * k, i; D.circ(p[0], p[1], R, "LEG-VERDE"); for (i = 0; i < 12; i++) { var a = i * Math.PI / 6, f = i % 2 ? 0.45 : 0.62; D.linha(p[0] + Math.cos(a) * R * f, p[1] + Math.sin(a) * R * f, p[0] + Math.cos(a) * R, p[1] + Math.sin(a) * R, "LEG-VERDE"); }
      var e = 0.25 * k; D.poli([[p[0] - e, p[1] - e], [p[0] + e, p[1] - e], [p[0] + e, p[1] + e], [p[0] - e, p[1] + e]], "LEG-SUAVE", true); ocup.push([s - 0.8, s + 0.8]);
    });
    c.legalFeito.arvores = av.length;
    /* os nomes nos trechos livres da calçada */
    function livre(larg) { var melhor = null, x; for (x = larg / 2 + 0.1; x <= fr.L - larg / 2 - 0.1; x += 0.25) { var a = x - larg / 2, b = x + larg / 2; if (!ocup.some(function (q) { return q[0] < b && q[1] > a; })) { var e = Math.abs(x - fr.L / 2); if (!melhor || e < melhor.e) melhor = { x: x, e: e }; } } return melhor ? melhor.x : null; }
    var yC = (lg - (fx > 0 && fx < lg ? fx : 0)) / 2, tC = "Calçada " + br(lg, 2) + " m", wC = d.largTexto(tC, 2.5) / k; T(livre(wC) != null ? livre(wC) : fr.L / 2, fx > 0 && fx < lg ? yC : lg * 0.3, tC, 2.5);
    if (fx > 0 && fx < lg) { var tF = "Faixa de serviço", hF = Math.min(2.5, fx * k * 0.55), xF = livre(d.largTexto(tF, hF) / k); if (xF != null) T(xF, lg - fx / 2, tF, hF); }
    var oc0 = ocup; ocup = ocup.slice(0, c.corteAA ? 1 : 0); var wR = d.largTexto(L.rua || "Rua", 3.5) / k, xRu = livre(wR); ocup = oc0;
    T(xRu != null ? xRu : fr.L / 2, lg + (reb ? 17 : 8) / k, L.rua || "Rua", 3.5);
  }
  function cotaFora(D, M, fr, lg, s0, s1) {
    var d = DS(), P = [0, s0, s1, fr.L].filter(function (v, i, A) { return v >= -1e-6 && v <= fr.L + 1e-6 && (i === 0 || v - A[i - 1] > 0.06); }), pp = P.map(function (s) { return M.Pp(fr.P(s, lg)); }), v = [], horiz = Math.abs(pp[1][0] - pp[0][0]) > Math.abs(pp[1][1] - pp[0][1]);
    var fora = M.Pp(fr.P(0, lg + 1)), dentro = M.Pp(fr.P(0, lg)), sg;
    /* a cota horizontal lê da esquerda para a direita e a vertical de baixo para cima; o desvio positivo sobe (horizontal) ou vai para a esquerda (vertical) */
    if (horiz ? pp[0][0] > pp[pp.length - 1][0] : pp[0][1] < pp[pp.length - 1][1]) { pp.reverse(); P.reverse(); }
    sg = horiz ? (fora[1] < dentro[1] ? 1 : -1) : (fora[0] < dentro[0] ? 1 : -1);
    for (var i = 0; i + 1 < P.length; i++) v.push(d.cotaTxt(Math.abs(P[i + 1] - P[i])));
    D.cadeia(pp, sg * 6, v, { offs: [sg * 10, sg * 13], desde: pp.map(function () { return 1; }) });
  }

  /* ------------------------------------------------------------ OS DESENHOS */
  function desenharPav(D, M, c, q, o) {
    var PF = partes(q.polF), falta = [], hx = c.legal.hachuraAberta ? 2 : 1;
    hachuraUniao(q.polA, q.polF, 2.6 * hx / M.k, -45).forEach(function (s) { linhaP(D, M, [s[0], s[1]], [s[2], s[3]], "ARQ-HACHURA-LEG"); });
    hachuraUniao(q.polF, [], 1.7 * hx / M.k, 45).forEach(function (s) { linhaP(D, M, [s[0], s[1]], [s[2], s[3]], "ARQ-HACHURA-LEG"); });
    var ext = q.polA.concat(q.vazios, q.cerca); semFarelo(emendar(contornoUniao(q.polF).concat(ext.length ? contornoUniao(q.polF.concat(ext)) : []))).forEach(function (s) { linhaP(D, M, s[0], s[1], "LEG-PERIMETRO"); });
    var g = G();
    function maior(L) { var m = null; L.forEach(function (P) { var a = g.areaPol(P); if (!m || a > m.a) m = { a: a, P: P }; }); return m && m.P; }
    o.depois = function () {
      PF.forEach(function (Q) { var bq = g.bbox([].concat.apply([], Q)), ce = [(bq[0] + bq[2]) / 2, (bq[1] + bq[3]) / 2], P = dentroDe(Q, ce) ? [[bq[0], bq[1]], [bq[2], bq[1]], [bq[2], bq[3]], [bq[0], bq[3]]] : maior(Q); if (P.length !== 4 || !dentroDe(Q, ce)) ce = null; if (P && !rotulo(D, M, P, ["Área coberta fechada", m2(r2(g.uniaoArea(Q)))], 2.5, ce)) falta.push("área fechada"); });
      partes(q.polA).forEach(function (Q) {   /* com as paredes e pilares da varanda dentro: a soma dos rótulos é a do quadro do selo */
        var a0 = r2(g.uniaoArea(Q.concat(q.polF)) - q.fechada); if (a0 < 0.5) return;
        var nome = [], P = maior(Q); q.ambA.forEach(function (a) { var nm = txt(a.nome).toLowerCase(); if (Q.indexOf(a.pts) >= 0 && nm && nome.indexOf(nm) < 0) nome.push(nm); });
        q.ambA.forEach(function (a) { if (Q.indexOf(a.pts) >= 0 && (P == null || Q.indexOf(P) < 0 || !q.ambA.some(function (z) { return z.pts === P; }))) P = a.pts; });
        if (P && !rotulo(D, M, P, ["Área coberta aberta", nome.length && nome.length < 3 ? "(" + nome.join(" e ") + ")" : "", m2(a0)].filter(Boolean), 2.5)) falta.push("área aberta");
      });
      q.vazios.forEach(function (Q) { if (g.areaPol(Q) * M.k * M.k > 60) rotulo(D, M, Q, ["Vazio"], 2.5); });
      if (falta.length) c.avisos.push("Rótulo sem lugar livre na planta: " + falta.join(", ") + ".");
    };
    return partes(q.polF.concat(ext));   /* para as cotas: a casa inteira é um bloco, a edícula é outro */
  }
  function implantacao(c, ar) {
    var D = c.D, esc0 = c.pf.escalas.implantacao, lote = c.idx.terreno.contorno, M = mapa(c, esc0), fr = frente(c), q = ar.pavimentos[0], o = {}, g = G();
    comTitulo(D, "Implantação", esc0, function () {
      var perm = regioesPermeaveis(c), casa = q.polF.concat(q.polA);
      perm.forEach(function (r) { pontilhado(D, M, r.pts, casa, c.legal.hachuraAberta ? 2 : 1); });
      contornoUniao(perm.map(function (r) { return r.pts; })).forEach(function (s) { linhaP(D, M, s[0], s[1], "LEG-SUAVE"); });
      var B = desenharPav(D, M, c, q, o);
      contornoUniao(q.soltas.map(function (w) { return w.pts; })).forEach(function (s) { linhaP(D, M, s[0], s[1], "LEG-SUAVE"); });
      D.poli(lote.map(M.Pp), "LEG-DIVISA", true);
      cotasLote(D, M, lote, B, ladosCota(fr));
      rua(D, M, c, fr, true);
      if (c.corteAA) marcaCorte(D, M, c, fr);
      o.depois();
      /* com uma região só, o número é o do selo (a conta dele desconta também o balanço do piso de cima e as paredes soltas) */
      perm.forEach(function (r) { var a = perm.length === 1 && ar.permeavel != null ? ar.permeavel : interArea([r.pts], [lote]) - interArea([r.pts], casa); if (a > 0.5) rotulo(D, M, r.pts, ["Área 100% permeável", (/grama/i.test(r.nome + r.material) ? "Gramado " : "") + m2(r2(a))], g.areaPol(r.pts) * M.k * M.k < 260 ? 2 : 2.5, miolo(r.pts, casa)); });
      niveis(D, M, c, q, fr);
    });
    DS().norte(D, M.ox + M.larg + 26, M.oy - 18, c.dados.terreno.norte, 7);
  }
  /* o nível do piso da casa e o da calçada (este só quando o terreno do modelo tem cota ali) */
  function niveis(D, M, c, q, fr) {
    var d = DS(), a = q.ambF[0] || q.ambA[0]; if (!a) return;
    var y = num(a.base, num(a.nivel, 0)), b = G().bbox(a.pts.map(M.Pp)), pos = null;
    for (var x = b[0] + 8; x < b[2] - 8 && !pos; x += 3) for (var z = b[3] - 6; z > b[1] + 6 && !pos; z -= 3) if (D.livre([x - 6, z - 4, x + 9, z + 2], 0.3)) pos = [x, z];
    if (!pos) return;
    marcaNivel(D, pos[0], pos[1], d.nivelTxt(y));
    var BT = dep("BimTerreno", "./bimterreno.js"), T = arr(c.dados.terreno.topos)[0];
    if (fr && T && BT && BT.superficie) { var S = BT.superficie(T.pontos), p = fr.P(fr.L * 0.08, -0.4), yt = S && S.ok ? BT.cota(S, p[0], p[1]) : null; if (yt != null) { var pp = M.Pp(p); if (D.livre([pp[0] - 4, pp[1] - 5, pp[0] + 12, pp[1] + 1], 0.2)) marcaNivel(D, pp[0], pp[1], d.nivelTxt(yt)); } }
  }
  function marcaNivel(D, x, y, t) {
    var w = DS().largTexto(t, 2.5); DS().mascara(D, [x - 2, y - 2.2, x + w + 3.6, y + 2]);
    D.circ(x, y, 1.5, "LEG-SUAVE"); D.cheio([[x, y], [x + 1.5, y], [x, y - 1.5]], "#000"); D.cheio([[x, y], [x - 1.5, y], [x, y + 1.5]], "#000"); D.texto(x + 2.6, y + 0.9, t, 2.5);
  }
  function marcaCorte(D, M, c, fr) {
    var ct = c.corteAA, b = G().bbox(c.idx.terreno.contorno), lg = fr ? larguraCalcada(c) : 0, ex = 10 / M.k, a, z;
    /* passa do lote inteiro: a marca fica FORA das cotas nos dois lados */
    if (ct.eixo === "x") { a = M.P(b[0], ct.coord); z = M.P(b[2], ct.coord); } else { a = M.P(ct.coord, b[1]); z = M.P(ct.coord, b[3]); }
    var L = hip(z[0] - a[0], z[1] - a[1]), ux = (z[0] - a[0]) / L, uy = (z[1] - a[1]) / L, sai = [c.saiuCorte && c.saiuCorte[0] || 30, 30];
    void ex;
    if (fr) { var pv = [fr.v[0], fr.v[1]], noFim = pv[0] * ux + pv[1] * uy; if (noFim > 0.5) sai[1] = lg * M.k + 26; else if (noFim < -0.5) sai[0] = lg * M.k + 26; }
    [[a, -1, sai[0]], [z, 1, sai[1]]].forEach(function (q) {
      var p = q[0], s = q[1], x0 = p[0] - s * ux * 6, y0 = p[1] - s * uy * 6, cx = p[0] + s * ux * q[2], cy = p[1] + s * uy * q[2], R = 3.4, ox = -uy, oy = ux, nx = -ct.olhar * ox, ny = -ct.olhar * oy;   /* a rua à direita do corte = quem olha para +x (planta com z para baixo): conferido com a marca das plantas do completo */
      /* a linha só nas pontas: um trecho na divisa e outro junto do símbolo, para não passar por cima das cotas nem dos nomes da calçada */
      D.linha(x0, y0, p[0] + s * ux * 2, p[1] + s * uy * 2, "ARQ-CORTE"); D.linha(cx - s * ux * (R + 7), cy - s * uy * (R + 7), cx - s * ux * R, cy - s * uy * R, "ARQ-CORTE");
      D.cheio([[cx - ux * R * 1.45, cy - uy * R * 1.45], [cx + ux * R * 1.45, cy + uy * R * 1.45], [cx + nx * R * 1.45, cy + ny * R * 1.45]], "#000");
      D.add('<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(R * 0.86) + '" fill="#fff" stroke="none"/>'); D.circ(cx, cy, R * 0.86, "LEG-SUAVE");
      DS().mascara(D, [cx - 1.6, cy - 1.8, cx + 1.6, cy + 1.8]); D.texto(cx, cy + 1.2, "A", 3.2, { al: "C" });
    });
  }
  function locacao(c, ar, i) {
    var D = c.D, e = c.pf.escalas.locacao, lote = c.idx.terreno.contorno, M = mapa(c, e), fr = frente(c), q = ar.pavimentos[i], o = {}, sup = ar.pavimentos.length === 2 ? "Locação piso superior" : "Locação " + q.nome;
    comTitulo(D, sup, e, function () { var B = desenharPav(D, M, c, q, o); D.poli(lote.map(M.Pp), "LEG-DIVISA", true); cotasLote(D, M, lote, B, ladosCota(fr)); rua(D, M, c, fr, false); o.depois(); });
  }
  function cobertura(c, ar) {
    var D = c.D, e = c.pf.escalas.cobertura, lote = c.idx.terreno.contorno, M = mapa(c, e), fr = frente(c), g = G(), Pl = PL(), d = DS();
    comTitulo(D, "Planta de Cobertura", e, function () {
      var T = arr(c.dados.telhados).filter(vivo), B = [], tudo = [];
      ar.pavimentos.forEach(function (q) { tudo = tudo.concat(q.polF, q.vazios, q.cerca, q.polA.filter(function (P) { return T.every(function (t) { return t.pts !== P; }); })); });
      var rs = T.map(function (t) { return { t: t, r: Pl.desenharTelhado(D, M, t, {}) }; });
      rs.forEach(function (q) {
        q.r.aguas.forEach(function (a) {
          var P = a.pts.map(M.Pp); if (g.areaPol(P) < 12) return;
          var dx = a.seta && a.seta.dir ? a.seta.dir[0] : (a.seta && a.seta.para ? a.seta.para[0] - a.seta.de[0] : 1), dy = a.seta && a.seta.dir ? a.seta.dir[1] : (a.seta && a.seta.para ? a.seta.para[1] - a.seta.de[1] : 0);
          g.hachuraLinhas(P, c.legal.hachuraAberta ? 4.4 : 2.2, Math.atan2(dy, dx) * 180 / Math.PI).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA-LEG"); });
        });
        B.push([q.t.pBeiral || q.t.pts]);
      });
      if (!T.length) { ar.pavimentos.forEach(function (q) { B = B.concat(partes(q.polF.concat(q.vazios, q.cerca))); }); semFarelo(contornoUniao(tudo)).forEach(function (s) { linhaP(D, M, s[0], s[1], "LEG-PERIMETRO"); }); c.avisos.push("O modelo não tem telhado: a planta de cobertura saiu só com o contorno da casa. Se a cobertura não for laje, modele o telhado."); }
      else semFarelo(contornoUniao(tudo)).forEach(function (s) { linhaP(D, M, s[0], s[1], "LEG-PROJECAO"); });
      D.poli(lote.map(M.Pp), "LEG-DIVISA", true);
      cotasLote(D, M, lote, B, ladosCota(fr)); rua(D, M, c, fr, false);
      rs.forEach(function (q) { Pl.setasCaimento(D, M, q.r.aguas); });
      rs.forEach(function (q) {
        var m = null; q.r.aguas.forEach(function (a) { var ar0 = g.areaPol(a.pts); if (!m || ar0 > m.a) m = { a: ar0, P: a.pts }; });
        if (!m) return; var tipo = txt(q.t.material || q.t.tipo).trim(), pr = "Projeção da alvenaria", w = d.largTexto(pr, 2.5);
        if (m.a * M.k * M.k > 400) rotulo(D, M, m.P, [/telha/i.test(tipo) ? tipo : ("Telha" + (tipo ? " " + tipo : ""))], 2.5);
        void pr; void w;
      });
      if (!T.length && arr(c.dados.lajes).some(function (l) { return vivo(l) && !l.piso; })) rotulo(D, M, caixaPol(tudo), ["Cobertura em laje"], 2.5, miolo(caixaPol(tudo), []));
      rotuloProjecao(D, M, tudo);
    });
  }
  function caixaPol(L) { var b = caixaDe([].concat.apply([], L)); return [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]]; }
  function rotuloProjecao(D, M, polys) {
    var t = "Projeção da alvenaria", d = DS(), S = contornoUniao(polys).map(function (s) { return [M.Pp(s[0]), M.Pp(s[1])]; }).sort(function (a, b) { return hip(b[1][0] - b[0][0], b[1][1] - b[0][1]) - hip(a[1][0] - a[0][0], a[1][1] - a[0][1]); }), w = d.largTexto(t, 2.5);
    for (var i = 0; i < S.length; i++) {
      var a = S[i][0], b = S[i][1], L = hip(b[0] - a[0], b[1] - a[1]); if (L < w + 4) return false; var hz = Math.abs(b[1] - a[1]) < 0.5, vt = Math.abs(b[0] - a[0]) < 0.5; if (!hz && !vt) continue;
      for (var f = 0.5, k = 0; k < 7; k++, f = 0.5 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 0.12) for (var sg = -1; sg <= 1; sg += 2) {
        var cx = a[0] + (b[0] - a[0]) * f, cy = a[1] + (b[1] - a[1]) * f, off = 2.2 * sg, q = hz ? [cx - w / 2, cy + off - 1.4, cx + w / 2, cy + off + 1.4] : [cx + off - 1.4, cy - w / 2, cx + off + 1.4, cy + w / 2];
        if (!D.livre(q, 0.1)) continue;
        d.mascara(D, [q[0] - 0.4, q[1], q[2] + 0.4, q[3]]);
        if (hz) D.texto(cx, cy + off + 0.9, t, 2.5, { al: "C" }); else D.texto(cx + off + 0.9, cy, t, 2.5, { al: "C", rot: -90 });
        return true;
      }
    }
    return false;
  }
  function situacao(c) {
    var D = c.D, d = DS(), g = G(), e = c.pf.escalas.situacao, lote = c.idx.terreno.contorno, M = mapa(c, e), fr = frente(c), L = c.legal, k = M.k;
    comTitulo(D, "Planta de Situação", e, function () {
      var P = lote.map(M.Pp), b = g.bbox(P), nl = lote.length, idxFrente = c.idx.ladoFrente, i;
      g.hachuraLinhas(P, 1.6, 45).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA-LEG"); });
      D.poli(P, "LEG-PERIMETRO", true);
      for (i = 0; i < nl; i++) {   /* a medida de cada divisa, do lado de fora */
        var a = P[i], z = P[(i + 1) % nl], C = hip(z[0] - a[0], z[1] - a[1]), nx = (z[1] - a[1]) / C, ny = -(z[0] - a[0]) / C, mx = (a[0] + z[0]) / 2, my = (a[1] + z[1]) / 2; if (g.pontoEmPol([mx + nx * 0.3, my + ny * 0.3], P)) { nx = -nx; ny = -ny; }
        var ang = Math.atan2(z[1] - a[1], z[0] - a[0]) * 180 / Math.PI; if (ang > 90.5) ang -= 180; if (ang <= -90) ang += 180; if (Math.abs(Math.abs(ang) - 90) < 1) ang = -90;
        /* a medida da frente fica dentro do lote (fora dela passa o meio-fio) */
        var of = fr && i === idxFrente ? -2.4 : 2.6, tm = d.cotaTxt(hip(lote[(i + 1) % nl][0] - lote[i][0], lote[(i + 1) % nl][1] - lote[i][1])), wm = d.largTexto(tm, 2.5) / 2, px = mx + nx * of, py = my + ny * of, vt = Math.abs(ang) > 45;
        if (of < 0) d.mascara(D, vt ? [px - 1.5, py - wm - 0.4, px + 1.5, py + wm + 0.4] : [px - wm - 0.4, py - 1.5, px + wm + 0.4, py + 1.5]);
        D.texto(px, py, tm, 2.5, { al: "C", rot: ang, meio: true });
      }
      var tA = [(L.lote ? "Lote " + L.lote : "Lote"), m2(c.idx.terreno.area)], yy = (b[1] + b[3]) / 2 - 2; tA.forEach(function (t, j) { D.texto(b[2] + 8, yy + j * 4, t, 2.5); });
      if (!fr) return;
      var lg = larguraCalcada(c), dl = Math.max(20 / k, fr.L * 1.2), pa = fr.P(-dl, lg), pb = fr.P(fr.L + dl, lg), qa = fr.P(-dl, lg + 9), qb = fr.P(fr.L + dl, lg + 9);
      linhaP(D, M, pa, pb, "LEG-SUAVE"); linhaP(D, M, qa, qb, "LEG-SUAVE");
      var p = M.Pp(fr.P(fr.L / 2, lg + 4.5)), hz = Math.abs(fr.u[1]) < Math.abs(fr.u[0]); D.texto(p[0], p[1], L.rua || "Rua", 3, { al: "C", rot: hz ? 0 : -90, meio: true });
      if (L.ruaLateral || L.distanciaEsquina != null) {
        var de = num(L.distanciaEsquina, 0), s0 = -de - lg, t0 = M.Pp(fr.P(s0, lg)), t1 = M.Pp(fr.P(s0, -Math.max(30, 14 / k))), t2 = M.Pp(fr.P(s0 - 9, lg)), t3 = M.Pp(fr.P(s0 - 9, -Math.max(30, 14 / k)));
        D.linha(t0[0], t0[1], t1[0], t1[1], "LEG-SUAVE"); D.linha(t2[0], t2[1], t3[0], t3[1], "LEG-SUAVE");
        if (L.ruaLateral) { var pl = [(t0[0] + t3[0]) / 2, (t0[1] + t3[1]) / 2]; D.texto(pl[0], pl[1], L.ruaLateral, 3, { al: "C", rot: hz ? -90 : 0, meio: true }); }
        if (de > 0) { var u0 = M.Pp(fr.P(-de, 0)), u1 = M.Pp(fr.P(0, 0)); D.linha(u0[0], u0[1], u1[0], u1[1], "LEG-SUAVE"); D.texto((u0[0] + u1[0]) / 2, (u0[1] + u1[1]) / 2 - (hz ? 1 : 0), d.cotaTxt(de), 2.5, { al: "C", rot: hz ? 0 : -90 }); }
      }
      d.norte(D, b[2] + 16, b[1] - 8, c.dados.terreno.norte, 7);
    });
  }
  /* cortes e fachadas são os do gerador de arquitetura, na escala da prefeitura e com o título embaixo */
  function comRegras(c, extra, fn) {
    var D = c.D, g = DG(), cc = {}; Object.keys(c).forEach(function (k) { cc[k] = c[k]; }); Object.keys(extra).forEach(function (k) { cc[k] = extra[k]; });
    cc.tituloAbaixo = function () { /* o título é posto por aqui, sob a tinta */ }; cc.tituloEmbaixo = true; cc.semNotas = true; cc.vaosNoMuro = true; cc.semNomes = c.simples; cc.D = D; cc.avisos = c.avisos; cc.A = { x: 0, y: 0, w: 4000, h: 4000 };
    cc.bloco = function (nome, f, tit) { var m0 = g.marca(D), r = f(), rec = g.recorte(D, m0, g.marca(D)); if (rec.box) extra.titulo(nome, tit, rec.box); return r; };
    return fn(cc);
  }
  function corte(c, ct, nome) {
    var e = c.pf.escalas.corte;
    comRegras(c, { cortes: [ct], escCorte: e, titulo: function (a, b, box) { tituloEmbaixo(c.D, box[0], box[3] + 5, nome, e); } }, function (cc) { return CT().cortes(cc); });
  }
  function fachada(c, i, nome) {
    var e = c.pf.escalas.fachada;
    comRegras(c, { soFachadas: [i], escFachada: e, titulo: function (a, b, box) { tituloEmbaixo(c.D, box[0], box[3] + 5, nome, e); } }, function (cc) { return CT().fachadas(cc); });
  }
  function plantaCompleta(c, ar, i) {
    var e = c.pf.escalas.planta, q = ar.pavimentos[i], D = c.D, cc = {}, cx = AQ()._int.caixaPlano(c.dados, true); Object.keys(c).forEach(function (k) { cc[k] = c[k]; });
    cc.A = { x: 0, y: 0, w: 4000, h: 4000 }; cc.tituloAbaixo = function () { }; cc.D = D;
    /* o muro da divisa que ninguém marcou como muro também sai da planta: com ele a planta 1:50 de um lote de 30 m passava da folha */
    var lote = c.idx.terreno.contorno, g = G(), nd = copia(c.dados); nd.paredes = c.dados.paredes.map(function (w) { if (w.muro || !ar.pavimentos.some(function (z) { return arr(z.soltas).indexOf(w) >= 0; })) return w; if (!w.pts.every(function (p) { return lote.some(function (a, j) { return g.distPontoSeg(p, a, lote[(j + 1) % lote.length]) < 0.35; }); })) return w; var z = copia(w); z.muro = true; return z; }); cc.dados = nd; cx = AQ()._int.caixaPlano(nd, true);
    arr(c.cortes).forEach(function (ct) { var j = ct.eixo === "x" ? 0 : 1; ct.pu0 = cx[j]; ct.pu1 = cx[j + 2]; });   /* ⚠ no próprio corte, não em cópia: a planta ajusta a linha dele para desviar do texto e o corte desenhado depois tem de passar no mesmo lugar */ cc.def = { pav: i }; cc.plano = { k: 1000 / e, escala: e, caixa: cx, semMuros: true };
    comTitulo(D, "Planta " + (/pav|t[ée]rreo|superior/i.test(q.nome) ? q.nome : "- " + q.nome), e, function () { return PL().planta(cc, { modo: "layout", pav: i, titulo: q.nome, cotas: true, cotasInt: true, completo: true, cortes: true, semMuros: true }); });
  }

  /* ------------------------------------------------------------ SELO OFICIAL */
  function textoCabe(D, x, y, s, h, larg, min) { var d = DS(), hh = h; s = txt(s); while (hh > (min || 2) && d.largTexto(s, hh) > larg) hh -= 0.1; if (d.largTexto(s, hh) > larg) { while (s.length > 1 && d.largTexto(s + "…", hh) > larg) s = s.slice(0, -1); s += "…"; } D.texto(x, y, s, hh); return hh; }
  function selo(D, x, y, pf, v) {
    var S = pf.selo, R = S.rotulos, d = DS(), A = AP(), h = 2.5, M = "LEG-MOLDURA", C = "LEG-SELO"; v = v || {};
    function L(x1, y1, x2, y2) { D.linha(x + x1, y + y1, x + x2, y + y2, C); }
    function T(px, py, s, hh, o) { D.texto(x + px, y + py, s, hh || h, o); }
    function V(px, py, rot, val, xMax, hh) { T(px, py, rot); var w = d.largTexto(rot, h) + 1.5; if (txt(val)) textoCabe(D, x + px + w, y + py, val, hh || 2.8, xMax - px - w - 1); }
    if (S.contorno) { D.fundo(x - S.contorno, y - S.contorno, S.w + 2 * S.contorno, S.h + 2 * S.contorno, "#fff"); D.ret(x - S.contorno, y - S.contorno, S.w + 2 * S.contorno, S.h + 2 * S.contorno, "LEG-FIO"); }
    D.ret(x, y, S.w, S.h, M);
    [S.yPrefeitura, S.yDeclaracao, S.yLogo, S.yAssinaturas].forEach(function (q) { L(0, q, S.w, q); });
    L(0, S.yTitulo, S.xAreas, S.yTitulo); L(S.xDeclaracao, S.yPrefeitura, S.xDeclaracao, S.yDeclaracao); L(S.xAreas, S.yLogo, S.xAreas, S.yAssinaturas);
    L(S.xData, S.yAssinaturas, S.xData, S.h); L(S.xEscala, S.yAssinaturas, S.xEscala, S.h); L(S.xData, S.yData, S.w, S.yData);
    T(2, 4.6, R.prefeitura);
    /* DECLARAÇÃO: o texto literal, na maior letra em que cabe no quadro */
    var larg = S.w - S.xDeclaracao - 4, alt = S.yDeclaracao - S.yPrefeitura - 3, hd = 2.5, linhas;
    do { linhas = []; S.declaracao.forEach(function (p) { A.quebrar(p, hd * 1.06, larg).forEach(function (s) { linhas.push(s); }); }); if (linhas.length * hd * 1.3 <= alt) break; hd -= 0.05; } while (hd > 1.2);
    linhas.forEach(function (s, i) { T(S.xDeclaracao + 2, S.yPrefeitura + 1.5 + hd * 1.3 * (i + 0.85), s, hd); });
    /* logomarca: a imagem da empresa ou o texto do modelo */
    if (v.logo) D.add('<image href="' + esc(v.logo) + '" x="' + n(x + 20) + '" y="' + n(y + S.yDeclaracao + 3) + '" width="' + n(S.w - 40) + '" height="' + n(S.yLogo - S.yDeclaracao - 6) + '" preserveAspectRatio="xMidYMid meet"/>');
    else if (v.empresa) { var he = 6; while (he > 2.5 && d.largTexto(v.empresa, he) > S.w - 20) he -= 0.2; T(S.w / 2, (S.yDeclaracao + S.yLogo) / 2 + he * 0.36, v.empresa, he, { al: "C" }); }
    var y1 = S.yLogo;
    V(2, y1 + 4.8, R.titulo, v.titulo, S.xAreas, 3.2); V(2, y1 + 9.6, R.modalidade, v.modalidade, S.xAreas); V(2, y1 + 14.2, R.local, v.local, S.xAreas);
    V(2, y1 + 19.2, R.lote, v.lote, 38); V(38, y1 + 19.2, R.quadra, v.quadra, S.xAreas); V(2, y1 + 24.4, R.bairro, v.bairro, 68); V(68, y1 + 24.4, R.cidade, v.cidade || pf.cidadeSelo, S.xAreas);
    T(1.5, S.yTitulo + 4, R.assinaturas);
    [[R.proprietario, v.proprietario], [R.projeto, v.projeto], [R.rt, v.rt]].forEach(function (q, i) { var yl = S.linhasAssinatura[i]; L(2, yl, S.xLinhaAssinatura, yl); V(2, yl + 4, q[0], txt(q[1]).split("\n")[0], S.xAreas - 1); if (txt(q[1]).split("\n")[1]) textoCabe(D, x + 2, y + yl + 8, txt(q[1]).split("\n")[1], 2.5, S.xAreas - 6); });
    T(S.xAreas + 2, y1 + 6, R.areas);
    var yA = y1 + 14, passo = Math.min(6, (S.yAssinaturas - yA - 2) / Math.max(1, arr(v.areas).length));
    arr(v.areas).forEach(function (q) { if (!q) { yA += passo * 0.6; return; } var xr = S.xAreas + 2 + num(q.rec, 0), wT = S.w - xr - 1.5; if (!q.v) { textoCabe(D, x + xr, y + yA, q.r, 2.5, wT); yA += passo; return; }
      if (d.largTexto(q.r + " = " + q.v, 2.5) <= wT) T(xr, yA, q.r + " = " + q.v, 2.5); else { textoCabe(D, x + xr, y + yA, q.r, 2.5, wT); yA += Math.min(3.8, passo); T(xr + 2, yA, "= " + q.v, 2.5); } yA += passo; });
    T(1.5, S.yAssinaturas + 4, R.conteudo);
    var CL = arr(v.conteudo), colW = (S.xData - 4) / 2, porCol = Math.max(3, Math.ceil(CL.length / 2)), pH = Math.min(8, (S.h - S.yAssinaturas - 9) / porCol); if (CL.length > 0 && CL.length <= 3) colW = S.xData - 4;
    CL.forEach(function (s, i) { textoCabe(D, x + 3 + Math.floor(i / porCol) * colW, y + S.yAssinaturas + 11 + (i % porCol) * pH, "- " + s + ";", 2.5, colW - 2); });
    [[S.xData, S.yAssinaturas, R.data, v.data, S.xEscala], [S.xEscala, S.yAssinaturas, R.escala, v.escala, S.w], [S.xData, S.yData, R.desenho, v.desenho, S.xEscala], [S.xEscala, S.yData, R.folha, v.folha, S.w]].forEach(function (q) {
      T(q[0] + 1.8, q[1] + 4, q[2]); if (txt(q[3])) { var hh = 3.4, w = q[4] - q[0] - 4; while (hh > 2 && d.largTexto(txt(q[3]), hh) > w) hh -= 0.1; T((q[0] + q[4]) / 2, q[1] + 11.5, txt(q[3]), hh, { al: "C" }); }
    });
  }
  function linhasDeArea(ar) {
    var L = [{ r: "TERRENO", v: ar.terreno != null ? m2(ar.terreno) : "" }, null, { r: "CONSTRUÇÃO:" }], nP = ar.pavimentos.filter(function (q) { return q.total > 0; });
    if (nP.length > 1) nP.forEach(function (q) { L.push({ r: q.nome.toUpperCase(), v: m2(q.total), rec: 3 }); });
    L.push({ r: "COBERTA ABERTA", v: m2(ar.aberta), rec: 3 }, { r: "COBERTA FECHADA", v: m2(ar.fechada), rec: 3 }, { r: "TOTAL", v: m2(ar.total), rec: 3 }, null);
    L.push({ r: "TAXA DE OCUPAÇÃO", v: ar.ocupacaoPct != null ? m2(ar.ocupacao) + " = " + br(ar.ocupacaoPct, 2) + "%" : "" }, { r: "ÁREA PERMEÁVEL", v: ar.permeavelPct != null ? m2(ar.permeavel) + " = " + br(ar.permeavelPct, 2) + "%" : "" });
    if (ar.aproveitamento != null) L.push({ r: "COEF. APROVEITAMENTO", v: br(ar.aproveitamento, 2) });
    return L.filter(function (q, i) { return !q || q.v || /:$/.test(q.r); });
  }

  /* ------------------------------------------------------------ ARRUMAR NAS FOLHAS */
  var GAP = 12;
  /* linhas de desenhos por cima e ao lado do selo, na ordem da prancha modelo: as plantas do lote, depois corte, fachada e situação. null = não coube numa folha só */
  function arrumarUma(B, W, H, seloW, seloH) {
    var lote = B.filter(function (b) { return b.g === "lote"; }), resto = B.filter(function (b) { return b.g !== "lote"; }), deit = lote.length && lote[0].w > lote[0].h * 1.15, pos = [];
    function soma(L, k) { return L.reduce(function (s, b) { return s + b[k]; }, 0) + GAP * Math.max(0, L.length - 1); }
    function max(L, k) { return L.reduce(function (s, b) { return Math.max(s, b[k]); }, 0); }
    if (deit) {   /* lote mais largo que fundo: as plantas empilhadas à esquerda e o resto à direita, como no modelo */
      var hA = soma(lote, "h"), wA = max(lote, "w"), xR = wA + GAP * 1.6, wR = W - xR; if (hA > H) return null;
      var y = 0, vao = Math.min(22, (H - hA) / Math.max(1, lote.length)); lote.forEach(function (b) { pos.push({ b: b, x: 4, y: y + vao / 2 }); y += b.h + GAP + vao; });
      var yR = 0, ok = true; resto.forEach(function (b) { var lim = yR + b.h > H - seloH - GAP ? wR - seloW - GAP : wR; if (b.w > lim || yR + b.h > H) ok = false; pos.push({ b: b, x: xR, y: yR + vao / 2 }); yR += b.h + GAP + 4; });
      return ok && !cobertos(pos, W, H, seloW, seloH).length ? pos : null;
    }
    /* lote mais fundo que largo: as plantas lado a lado em cima; o resto embaixo delas e sobre o selo. ⚠ a situação sozinha sobre o selo é a prancha modelo; quando não fecha, a fachada sobe também */
    var h1 = max(lote, "h"), w1 = soma(lote, "w"), xL = W - seloW - GAP, hS = H - seloH - GAP, melhor = null;
    if (w1 > W || (w1 > xL && h1 > hS)) return null;
    var sobraX = Math.max(0, (w1 <= xL ? xL : W) - w1) / (lote.length + 1), y2 = h1 + GAP, m, nR = resto.length, ordemM = [];
    for (m = 0; m < 1 << nR; m++) ordemM.push(m);
    function custo(k) { var s = 0; resto.forEach(function (b, i) { var sobe = !!(k & (1 << i)); if (b.id === "situacao") s += sobe ? 0 : 3; else s += sobe ? (b.id === "fachada" ? 2 : 4) : 0; }); return s; }
    ordemM.sort(function (p, q) { return custo(p) - custo(q); });
    ordemM.some(function (k) {
      var cima = resto.filter(function (b, i) { return k & (1 << i); }), baixo = resto.filter(function (b, i) { return !(k & (1 << i)); }), p2 = [];
      if (cima.length) { if (w1 > xL || max(cima, "w") > seloW || soma(cima, "h") > hS) return false; var sC = (hS - soma(cima, "h")) / (cima.length + 1), yC = 0; cima.forEach(function (b) { yC += sC; p2.push({ b: b, x: xL + GAP + (seloW - b.w) / 2, y: yC }); yC += b.h + GAP; }); }
      if (baixo.length) {
        var h2 = max(baixo, "h"), w2 = soma(baixo, "w"), hV = soma(baixo, "h");
        if (y2 + h2 <= H && w2 <= xL) { var s2 = (xL - w2) / (baixo.length + 1), sy = (H - y2 - h2) / 2, x2 = 0; baixo.forEach(function (b) { x2 += s2; p2.push({ b: b, x: x2, y: y2 + sy + h2 - b.h }); x2 += b.w + GAP; }); }
        else if (y2 + hV <= H && max(baixo, "w") <= xL) { var yy = y2, s3 = (H - y2 - hV) / (baixo.length + 1); baixo.forEach(function (b) { yy += s3; p2.push({ b: b, x: (xL - b.w) / 2, y: yy }); yy += b.h + GAP; }); }
        else return false;
      }
      melhor = p2; return true;
    });
    if (!melhor) return null;
    var x = 0; lote.forEach(function (b) { x += sobraX; pos.push({ b: b, x: x, y: h1 - b.h }); x += b.w + GAP; });
    return pos.concat(melhor);
  }
  /* o selo nunca cobre desenho e desenho nunca cobre desenho: o que cobrir vai para verificacao (e a conferência avisa) */
  function cobertos(L, W, H, seloW, seloH) {
    var R = L.map(function (q) { return { id: q.b.id, x: q.x, y: q.y, w: q.b.w, h: q.b.h }; }).concat([{ id: "selo", x: W - seloW, y: H - seloH, w: seloW, h: seloH }]), out = [];
    R.forEach(function (a, i) { R.slice(i + 1).forEach(function (b) { if (a.x + a.w > b.x + 0.5 && b.x + b.w > a.x + 0.5 && a.y + a.h > b.y + 0.5 && b.y + b.h > a.y + 0.5) out.push(a.id + " x " + b.id); }); if (i < L.length && (a.x < -0.5 || a.y < -0.5 || a.x + a.w > W + 0.5 || a.y + a.h > H + 0.5)) out.push(a.id + " x borda"); });
    return out;
  }
  /* várias folhas: o motor de diagramação da arquitetura, com o selo fixo no canto de todas */
  /* ⚠ encaixe próprio, do primeiro lugar livre: o empacotador da arquitetura cria de saída todas as folhas que têm selo e espalhava dois quadrinhos numa folha só deles. Aqui uma folha nova só
     nasce quando o desenho não cabe em nenhuma das anteriores; as ordens tentadas são três e vence a de menos folhas (empate: a ordem da prancha: plantas, lote, vistas, quadros) */
  function arrumarVarias(B, W, H, seloW, seloH) {
    var ids = B.map(function (b, i) { return i; }), melhor = null, peso = { planta: 0, lote: 1, vista: 2, quadro: 3 };
    function gr(i) { var p = peso[B[i].g]; return p == null ? 2 : p; }
    [function (p, q) { return gr(p) - gr(q) || p - q; }, function (p, q) { return gr(p) - gr(q) || B[q].h - B[p].h || p - q; }, function (p, q) { return B[q].w * B[q].h - B[p].w * B[p].h || p - q; }].forEach(function (cmp) {
      var F = []; ids.slice().sort(cmp).forEach(function (i) {
        var b = B[i], k = 0, pos = null;
        for (; !pos; k++) { if (!F[k]) { F[k] = []; pos = lugar(F[k], b) || { x: 0, y: 0 }; } else pos = lugar(F[k], b); if (pos) F[k].push({ b: b, x: pos.x, y: pos.y, i: i }); }
      });
      if (!melhor || F.length < melhor.length) melhor = F;
    });
    function lugar(f, b) {
      var R = f.map(function (q) { return [q.x, q.y, q.x + q.b.w + GAP, q.y + q.b.h + GAP]; }).concat([[W - seloW - GAP, H - seloH - GAP, W + GAP, H + GAP]]), X = [0], Y = [0], m = null;
      f.forEach(function (q) { X.push(q.x + q.b.w + GAP); Y.push(q.y + q.b.h + GAP); });
      Y.forEach(function (y) { X.forEach(function (x) { if (x + b.w > W + 0.01 || y + b.h > H + 0.01) return; if (R.some(function (r) { return x < r[2] - 0.01 && x + b.w > r[0] - (r[2] > W ? 0 : GAP) + 0.01 && y < r[3] - 0.01 && y + b.h > r[1] - (r[3] > H ? 0 : GAP) + 0.01; })) return; if (!m || y < m.y - 0.01 || (Math.abs(y - m.y) < 0.02 && x < m.x)) m = { x: x, y: y }; }); });
      return m;
    }
    melhor.forEach(function (f) { f.min = Math.min.apply(null, f.map(function (q) { return gr(q.i) * 100 + q.i; })); });
    return melhor.sort(function (p, q) { return p.min - q.min; }).map(function (f) { return f.map(function (q) { return { b: q.b, x: q.x, y: q.y }; }); });
  }

  /* ------------------------------------------------------------ GERAR */
  var A1 = { w: 841, h: 594 }, A0 = { w: 1189, h: 841 };
  function gerar(modelo, opcoes) {
    var op = opcoes || {}, L = normalizar(op.legal), pf = perfil(L.prefeitura), Aq = AQ();
    if (!pf) return { ok: false, folhas: [], avisos: ["Escolha a prefeitura: sem o perfil do município não há selo."] };
    if (!Aq || !Aq._cad || !DS() || !DG() || !CT() || !PL()) return { ok: false, folhas: [], avisos: ["Os motores das pranchas de arquitetura não carregaram (js/arq*.js)."] };
    var md = modalidade(pf, L.modalidade), mg = pf.folha.margens, fmt = pf.folha.formato, feitas = null;
    if (!L.rua && op.rua) L.rua = txt(op.rua).trim();
    var r = Aq._cad(modelo, op, { area: { x: 0, y: 0, w: A1.w - mg.esquerda - mg.direita, h: A1.h - mg.topo - mg.base } }, function (c) { feitas = montar(c, op, L, pf, md, mg, fmt); return feitas; });
    if (!feitas) return { ok: false, folhas: [], avisos: arr(r && r.avisos) };
    feitas.avisos = arr(r.avisos).filter(function (a) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao/.test(a); })
      /* sem o código interno da folha nem o id da peça, e cada aviso uma vez: quem lê é a pessoa */
      .map(function (a) { a = a.replace(/^ARQ-\d+: /, "").replace(/\(id [^,)]+(?:, )?/, "(").replace(/ \(\)/, ""); return a.charAt(0).toUpperCase() + a.slice(1); }).filter(function (a, i, T) { return T.indexOf(a) === i; }); feitas.imagensPorChave = r.imagensPorChave || {}; feitas.jogo = "legal"; feitas.cliente = txt(op.proprietario || op.contratante);
    return feitas;
  }
  function montar(c, op, L, pf, md, mg, fmt) {
    var idx = c.idx, g = DG(), E = estilo(op.padrao), conf = [], blocos = [], simples = md.prancha === "simplificado";
    if (!idx.terreno || !idx.terreno.contorno) return { ok: false, folhas: [], conferencia: [] , _: c.avisos.push("Sem a divisa do lote no modelo não há implantação nem taxa de ocupação: desenhe a divisa do terreno e gere de novo.") };
    c.E = E; c.legal = L; c.pf = pf; c.legalFeito = {}; c.simples = simples; c.op.passeio = larguraCalcada(c); c.numeroDe = function () { return "(não gerada)"; };
    var ar = areas(c), fr = frente(c); ar.avisos.forEach(function (a) { c.avisos.push(a); });
    /* o corte A-A da prefeitura é o que mostra a rua, os recuos e a casa: perpendicular à frente */
    var ruaH = fr ? Math.abs(fr.u[0]) >= Math.abs(fr.u[1]) : true, eixo = ruaH ? "z" : "x", ctA = null, ctB = null; arr(c.cortes).forEach(function (ct) { if (ct.eixo === eixo) ctA = ct; else ctB = ct; });
    var letA = ctA.letra; ctA = copia(ctA); ctA.letra = "A"; ctA.olhar = 1; if (ctB) { ctB = copia(ctB); ctB.letra = "B"; } void letA; c.corteAA = ctA; if (!simples) c.cortes = [ctA, ctB].filter(Boolean);
    function bloco(id, grupo, titulo, fn) {
      var D = DS().novo(E, true), b; c.D = D; c.def = { id: id, pav: 0, numero: "" };
      try { b = g.capturar(D, fn); } catch (e) { c.avisos.push(titulo + ": " + (e && e.message ? e.message : String(e))); return; }
      if (b.box) blocos.push({ id: id, g: grupo, titulo: titulo, w: b.box[2] - b.box[0], h: b.box[3] - b.box[1], bloco: b });
    }
    var i, nP = ar.pavimentos.length;
    if (!simples) for (i = 0; i < nP; i++) (function (k) { bloco("planta-" + (k + 1), "planta", "PLANTA " + ar.pavimentos[k].nome.toUpperCase(), function () { plantaCompleta(c, ar, k); }); })(i);
    bloco("implantacao", "lote", "IMPLANTAÇÃO", function () { implantacao(c, ar); });
    for (i = 1; i < nP; i++) (function (k) { if (ar.pavimentos[k].total > 0) bloco("locacao-" + k, "lote", nP === 2 ? "LOCAÇÃO PISO SUPERIOR" : "LOCAÇÃO " + ar.pavimentos[k].nome.toUpperCase(), function () { locacao(c, ar, k); }); })(i);
    bloco("cobertura", "lote", "PLANTA DE COBERTURA", function () { cobertura(c, ar); });
    bloco("corte-a", "vista", "CORTE TRANSVERSAL A-A", function () { corte(c, ctA, "Corte Transversal A - A"); });
    if (!simples && ctB) bloco("corte-b", "vista", "CORTE LONGITUDINAL B-B", function () { corte(c, ctB, "Corte Longitudinal B - B"); });
    bloco("fachada", "vista", simples ? "FACHADA" : "FACHADA FRONTAL", function () { fachada(c, 0, simples ? "Fachada" : "Fachada Frontal"); });
    if (!simples) ["Fachada Lateral Direita", "Fachada Posterior", "Fachada Lateral Esquerda"].forEach(function (nm, k) { bloco("fachada-" + (k + 2), "vista", nm.toUpperCase(), function () { fachada(c, k + 1, nm); }); });
    bloco("situacao", "vista", "PLANTA DE SITUAÇÃO", function () { situacao(c); });
    if (!simples) ar.pavimentos.forEach(function (q, k) { var am = arr((c.depois || c.dados).ambientes).filter(function (a) { return vivo(a) && (a.pav || 0) === k; }); if (am.length && QD().quadroAreasAmbientes) bloco("quadro-" + (k + 1), "quadro", "QUADRO DE ÁREAS", function () { QD().quadroAreasAmbientes(c.D, 0, 0, 128, am, "QUADRO DE ÁREAS" + (nP > 1 ? " - " + q.nome.toUpperCase() : "")); }); });

    var dim = fmt === "A0" ? A0 : A1, W = dim.w - mg.esquerda - mg.direita - 8, H = dim.h - mg.topo - mg.base - 8, bS = num(pf.selo.contorno, 0), sW = pf.selo.w, sH = pf.selo.h, lista = null;
    if (simples) { var uma = arrumarUma(blocos, W, H, sW + bS + 4, sH + bS + 4); if (uma) lista = [uma]; }
    if (!lista) lista = arrumarVarias(blocos, W, H, sW + bS + 4, sH + bS + 4);
    var tampa = []; lista.forEach(function (f) { tampa = tampa.concat(cobertos(f, W, H, sW + bS + 4, sH + bS + 4)); });
    var sobrou = blocos.filter(function (b) { return !lista.some(function (f) { return f.some(function (q) { return q.b === b; }); }); });
    sobrou.forEach(function (b) { conf.push({ nivel: "erro", texto: b.titulo + " não cabe na folha " + fmt + " na escala pedida pela prefeitura." }); });
    if (tampa.length) conf.push({ nivel: "erro", texto: "Desenho encoberto na folha (" + tampa.join(", ") + "): a escala pedida não deixa lugar. Use a modalidade completa." });
    if (simples && lista.length > 1) conf.push({ nivel: "aviso", texto: "O lote não coube numa folha só: o simplificado saiu em " + lista.length + " folhas A1." });

    var hojeD = new Date(), data = L.data || txt(op.data).trim() || dois(hojeD.getMonth() + 1) + "/" + hojeD.getFullYear(), emp = op.empresa, nomeE = emp && typeof emp === "object" ? txt(emp.nome) : txt(emp), rt = L.rt || [txt(op.responsavel), txt(op.registro)].filter(Boolean).join("\n");
    var campos = { titulo: L.titulo, modalidade: md.nome, local: L.local || txt(op.local), lote: L.lote, quadra: L.quadra, bairro: L.bairro, cidade: pf.cidadeSelo, proprietario: L.proprietario || txt(op.proprietario), projeto: L.projeto || rt, rt: rt, desenho: L.desenho, data: data, logo: op.logo || null, empresa: nomeE, areas: linhasDeArea(ar) };
    var verif = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: tampa.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] };
    var X0 = mg.esquerda + 4, Y0 = mg.topo + 4, prefixo = "LEG", folhas = lista.map(function (f, k) {
      var D = DS().novo(E, true), rot = dois(k + 1), num0 = prefixo + "-" + rot, mapaB = {}, esc0 = {}; f.forEach(function (q) { mapaB[q.b.id] = q.b.bloco; var t = q.b.id; esc0[t] = "1:" + (/^planta/.test(t) ? pf.escalas.planta : t === "situacao" ? pf.escalas.situacao : 100); });
      g.compor(D, { itens: f.map(function (q) { return { id: q.b.id, x: q.x, y: q.y, w: q.b.w, h: q.b.h }; }) }, mapaB, { x: X0, y: Y0 }, { escalas: esc0, numerar: false });
      var cf = DS().conferir(D, [mg.esquerda, mg.topo, dim.w - mg.direita, dim.h - mg.base]);
      verif.textoTexto += cf.textoTexto.length; verif.textoLinha += cf.textoLinha.length; verif.foraJanela += cf.foraJanela.length; verif.total += cf.total; verif.porFolha.push({ numero: num0, textoTexto: cf.textoTexto, textoLinha: cf.textoLinha, foraJanela: cf.foraJanela });
      var F = DS().novo(E, false), v = {}; Object.keys(campos).forEach(function (q) { v[q] = campos[q]; });
      E.camadas["LEG-MOLDURA"] = { mm: pf.selo.penaQuadro, dash: null, cor: "#000" }; E.camadas["LEG-SELO"] = { mm: pf.selo.penaLinha, dash: null, cor: "#000" };
      F.ret(mg.esquerda, mg.topo, dim.w - mg.esquerda - mg.direita, dim.h - mg.topo - mg.base, "LEG-MOLDURA");
      var ordem = blocos.filter(function (b) { return f.some(function (q) { return q.b === b; }); }).map(function (b) { return b.titulo; }).filter(function (t, q, A) { return A.indexOf(t) === q; });
      v.conteudo = simples || ordem.length <= 8 ? ordem : resumo(ordem); v.escala = "INDICADA"; v.folha = lista.length === 1 ? "ÚNICA" : rot + "/" + dois(lista.length);
      selo(F, dim.w - mg.direita - sW, dim.h - mg.base - sH, pf, v);
      if (L.nota) F.texto(mg.esquerda + 6, dim.h - mg.base - 4, L.nota, 2.5);
      if (L.assinaturaNativ) F.texto(mg.esquerda, dim.h - mg.base + 4.5, "Gerado com NativBIM", 2);   /* fora do quadro e longe do selo, e só quando a pessoa liga */
      var tit = simples ? "PROJETO " + md.nome : ordem.slice(0, 3).join(", "), svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(dim.w) + 'mm" height="' + n(dim.h) + 'mm" viewBox="0 0 ' + n(dim.w) + " " + n(dim.h) + '" font-family="' + esc(dep("ArqEstilo", "./arqestilo.js").FONTE.css) + '" data-folha="legal-' + rot + '" data-numero="' + num0 + '"><title>' + esc(num0 + " - " + tit) + '</title><rect x="0" y="0" width="' + n(dim.w) + '" height="' + n(dim.h) + '" fill="#fff"/><g data-corpo="1">' + D.svg() + '</g><g data-folha-moldura="1">' + F.svg() + "</g></svg>";
      if (/NaN|undefined/.test(svg)) c.avisos.push("Folha " + num0 + ": há valor inválido (NaN/undefined) no desenho.");
      return { id: "legal-" + rot, tipo: "legal", tipos: ["legal"], rotulo: rot, numero: num0, titulo: tit, formato: fmt, escala: "INDICADA", svg: svg, blocos: f.map(function (q) { return q.b.id; }) };
    });
    conferencia(c, ar, L, pf, md, campos, fr, conf);
    return { ok: folhas.length > 0, folhas: folhas, formato: fmt, escalaPlanta: simples ? pf.escalas.implantacao : pf.escalas.planta, indices: idx, lista: folhas.map(function (f) { return { numero: f.numero, titulo: f.titulo, formato: f.formato, escala: f.escala }; }), verificacao: verif, prefixo: prefixo, revisao: txt(op.revisao) || "R00",
      legal: { perfil: pf.id, modalidade: md.id, areas: ar, campos: campos, conferencia: conf } };
  }
  function copia(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = o[k]; }); return r; }
  function resumo(L) { var fa = L.filter(function (t) { return /^FACHADA/.test(t); }), r = L.filter(function (t) { return !/^FACHADA/.test(t); }); if (fa.length > 1) r.push("FACHADAS"); else r = r.concat(fa); return r; }
  /* o que falta para protocolar: nada disto vai escrito na folha */
  function conferencia(c, ar, L, pf, md, v, fr, conf) {
    function falta(t) { conf.push({ nivel: "falta", texto: t }); }
    [["titulo", "o título do projeto (ex.: Projeto arquitetônico residencial unifamiliar)"], ["local", "o local da obra"], ["lote", "o lote"], ["quadra", "a quadra"], ["bairro", "o bairro"], ["proprietario", "o proprietário"], ["rt", "o responsável técnico"]].forEach(function (q) { if (!txt(v[q[0]]).trim()) falta("Preencha " + q[1] + ": o campo do selo saiu em branco."); });
    if (!L.rua) falta("Informe o nome da rua: saiu só \"Rua\" na implantação e na situação.");
    if (L.calcada == null && !(c.op && c.op._passeioInformado)) falta("Informe a largura da calçada: usei 2,00 m.");
    if (!c.legalFeito.rebaixo) falta("Rebaixo de veículos: não achei portão no modelo e a medida não foi informada, então ele não saiu na implantação.");
    if (!c.legalFeito.lixeira) falta("Lixeira: informe a posição na calçada para ela sair na implantação.");
    if (c.legalFeito.lixeiraNoRebaixo) conf.push({ nivel: "erro", texto: "A lixeira está em cima do rebaixo de veículos: mude a posição dela na calçada." });
    if (fr) { var pede = Math.max(1, Math.floor(fr.L / pf.calcada.metrosPorArvore)), tem = c.legalFeito.arvores || 0; if (tem < pede) falta("Árvores na calçada: a declaração do selo pede 1 a cada 10 m de passeio. A frente tem " + br(fr.L, 2) + " m (" + pede + " no mínimo) e o projeto mostra " + tem + "."); }
    if (!regioesPermeaveis(c).length) falta("Área permeável: o modelo não tem gramado nem jardim. Desenhe a região no terreno para a taxa sair.");
    if (ar.ocupacaoPct == null) falta("Sem a área do terreno, as taxas não saem.");
    if (md.conferir) conf.push({ nivel: "conferir", texto: md.conferir });
    pf.conferir.forEach(function (t) { conf.push({ nivel: "conferir", texto: t }); });
  }

  /* ------------------------------------------------------------ ARQUIVOS: 6 MB */
  function tamanho(d) { return d == null ? 0 : d.byteLength != null ? d.byteLength : d.length; }
  function conferirArquivo(dados, pf, nome) {
    var p = typeof pf === "string" ? perfil(pf) : pf, t = typeof dados === "number" ? dados : tamanho(dados), lim = p.arquivos.bytes, ok = t > 0 && t <= lim;
    return { ok: ok, bytes: t, mb: t / 1048576, limiteMB: p.arquivos.limiteMB, texto: (nome ? nome + ": " : "") + br(t / 1048576, 2) + " MB" + (ok ? " (o limite da prefeitura é " + p.arquivos.limiteMB + " MB)" : ". Passa do limite de " + p.arquivos.limiteMB + " MB da prefeitura: use o botão Reduzir.") };
  }
  /* PDF do js/svgpdf.js (texto, uma string por byte) → o mesmo PDF com cada desenho comprimido. `comprimir(textoBinario)` devolve o zlib (Promise ou valor).
     ⚠ Só mexe em stream SEM filtro; imagem, fonte já comprimida, anexo e link passam intactos. Os deslocamentos da tabela xref são refeitos. */
  function paraTexto(d) { if (typeof d === "string") return d; var u = d instanceof Uint8Array ? d : new Uint8Array(d), s = [], i; for (i = 0; i < u.length; i += 8192) s.push(String.fromCharCode.apply(null, u.subarray(i, i + 8192))); return s.join(""); }
  function paraBytes(s) { var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255; return u; }
  function reduzirPdf(pdf, comprimir) {
    var s = paraTexto(pdf), re = /(\d+) 0 obj\s/g, objs = [], m, pos = 0, tr = /trailer\s*(<<[\s\S]*?>>)\s*startxref/.exec(s.slice(s.lastIndexOf("trailer")));
    if (!tr || s.slice(0, 5) !== "%PDF-") return Promise.resolve(null);
    var cab = null;
    for (;;) {
      re.lastIndex = pos; m = re.exec(s); if (!m) break;
      if (cab == null) cab = s.slice(0, m.index);
      var ini = m.index + m[0].length, iS = s.indexOf("stream", ini), iE = s.indexOf("endobj", ini);
      if (iE < 0) break;
      if (iS >= 0 && iS < iE && s.slice(iS - 3, iS).indexOf(">>") >= 0) {
        var dic = s.slice(ini, iS), lm = /\/Length (\d+)(?!\s+\d+\s+R)/.exec(dic); if (!lm) return Promise.resolve(null);
        var b0 = iS + 6; if (s.charCodeAt(b0) === 13) b0++; if (s.charCodeAt(b0) === 10) b0++;
        var corpo = s.substr(b0, +lm[1]); iE = s.indexOf("endobj", b0 + corpo.length); objs.push({ n: +m[1], dic: dic, corpo: corpo });
      } else objs.push({ n: +m[1], txt: s.slice(ini, iE) });
      pos = iE + 6;
    }
    if (!objs.length) return Promise.resolve(null);
    var fila = Promise.resolve();
    objs.forEach(function (o) { if (o.corpo == null || /\/Filter/.test(o.dic) || o.corpo.length < 200) return; fila = fila.then(function () { return comprimir(o.corpo); }).then(function (z) { if (z == null) return; var t = paraTexto(z); if (t.length < o.corpo.length) { o.corpo = t; o.dic = o.dic.replace(/\/Length \d+/, "/Length " + t.length + " /Filter /FlateDecode"); } }); });
    return fila.then(function () {
      var out = [cab], p = cab.length, off = {}, mx = 0; objs.forEach(function (o) { off[o.n] = p; mx = Math.max(mx, o.n); var t = o.n + " 0 obj\n" + (o.txt != null ? o.txt : o.dic + "stream\n" + o.corpo + "\nendstream\n") + "endobj\n"; out.push(t); p += t.length; });
      var x = ["xref\n0 " + (mx + 1) + "\n0000000000 65535 f \n"]; for (var i = 1; i <= mx; i++) x.push(off[i] == null ? "0000000000 65535 f \n" : ("000000000" + off[i]).slice(-10) + " 00000 n \n");
      return paraBytes(out.join("") + x.join("") + "trailer\n" + tr[1] + "\nstartxref\n" + p + "\n%%EOF\n");
    });
  }
  /* o compressor do navegador (zlib); null = navegador sem CompressionStream */
  function compressorDoNavegador() {
    if (typeof global.CompressionStream !== "function" || !global.Response || !global.Blob) return null;
    return function (t) { return new global.Response(new global.Blob([paraBytes(t)]).stream().pipeThrough(new global.CompressionStream("deflate"))).arrayBuffer(); };
  }

  /* ------------------------------------------------------------ DOCUMENTOS (Anexo I) */
  function documentos(id, numero) {
    var pf = perfil(id), T = DD().TEXTOS; if (!pf || !pf.documentos) return null;
    var L = pf.documentos.tipos.map(function (t) { return { numero: t[0], nome: t[1], itens: t[2].map(function (q, i) { return { id: t[0] + "-" + i, letra: q[0], texto: T[q[1]] }; }) }; });
    if (numero == null) return L; for (var i = 0; i < L.length; i++) if (L[i].numero === numero) return L[i]; return null;
  }

  var LegalMun = { VERSAO: 1, gerar: gerar, normalizar: normalizar, perfil: perfil, modalidade: modalidade, areas: areas, selo: selo, estilo: estilo, linhasDeArea: linhasDeArea, documentos: documentos, conferirArquivo: conferirArquivo, reduzirPdf: reduzirPdf, compressorDoNavegador: compressorDoNavegador,
    _int: { contornoUniao: contornoUniao, hachuraUniao: hachuraUniao, partes: partes, fracaoComParede: fracaoComParede, arrumarUma: arrumarUma, cobertos: cobertos, buracos: buracos, arrumarVarias: arrumarVarias, frente: frente,
      mapa: mapa, implantacao: implantacao, situacao: situacao, corte: corte, fachada: fachada, larguraCalcada: larguraCalcada } };
  global.LegalMun = LegalMun;
  if (typeof module !== "undefined" && module.exports) module.exports = LegalMun;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
