/* =====================================================================
 * alvplanta.js — A FIADA VISTA DE CIMA: o perfil do bloco na planta 2D
 * (motor puro, ES5, Node-testável). Metros; saída no MUNDO (x, z), o mesmo
 * plano do desenho da planta.
 *
 * Para quem projeta: ver a espessura, os alvéolos e a primeira e a segunda
 * fiada na própria planta, para acertar a medida e saber por onde o tubo
 * passa. O motor NÃO assenta nada: as peças vêm do js/alvassentamento.js
 * (o mesmo do 3D e do orçamento) e a seção de cada uma vem do
 * js/alvunidades.js. Aqui só se escolhe a fiada e se gira para o mundo.
 *
 * Fiada 1 = a de baixo (k = 0); fiada 2 = a seguinte (as juntas alternam e
 * o canto troca de parede).
 *
 * Teste: node tools/test-alvplanta.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function num(v, d) { var n = Number(v); return v == null || v === "" || !isFinite(n) ? d : n; }
  function r5(v) { return Math.round(v * 100000) / 100000; }

  /* A ENTRADA DA PLANTA: o vão que a planta mostra aberto (porta, janela cortada pelo plano) vira vão do piso ao teto só
     aqui. Assim a fiada é a mesma que passa na altura do vão — meio bloco no requadro — sem serrar bloco no desenho e sem
     bloco por cima do símbolo da janela. Janela alta, acima do corte, a parede segue inteira. `hCorte` é a partir da base. */
  function entradaPlanta(entrada, hCorte) {
    var o = {}, H = num(entrada && entrada.H, 0);
    Object.keys(entrada || {}).forEach(function (k) { o[k] = entrada[k]; });
    var vs = [];
    ((entrada && entrada.vaos) || []).forEach(function (v) {
      var y0 = num(v.y0, 0);
      if (y0 < 0.05 || y0 < num(hCorte, 1.2)) vs.push({ tipo: "porta", x0: v.x0, x1: v.x1, y0: 0, y1: H });
    });
    o.vaos = vs;
    return o;
  }

  function tipoDe(p) {
    /* o meio bloco SERRADO do cerâmico sem meio bloco é a amarração normal, não "fora de modulação" */
    if (p.papel !== "meio-cortado" && !p.serrada && p.corte && /comprimento/.test(p.corte)) return "cortado";   /* serrada: a canaleta curta da verga e da cinta, prevista na paginação */
    if (p.papel === "meio-cortado") return "meio";
    if (p.papel === "canaleta-j") return "canaleta-j";   /* a J não se mistura com a U: é outra peça no quadro e no desenho */
    if (/canaleta/.test(p.papel)) return "canaleta";
    return p.papel;
  }

  /* retângulo local [x0,x1] × [z0,z1] com o canto levemente arredondado — só retas, para o DXF ler igual */
  function contornoArredondado(x0, z0, x1, z1) {
    var r = Math.min(0.012, (x1 - x0) / 4, (z1 - z0) / 4);
    if (!(r > 0.002)) return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    var k = r * 0.3;
    return [[x0 + r, z0], [x1 - r, z0], [x1 - k, z0 + k], [x1, z0 + r], [x1, z1 - r], [x1 - k, z1 - k], [x1 - r, z1],
            [x0 + r, z1], [x0 + k, z1 - k], [x0, z1 - r], [x0, z0 + r], [x0 + k, z0 + k]];
  }

  /* parede = a caixa do modelo (cx, cz, rotY); paginacao = o retorno de AlvAssentamento.paginar
     (x ao longo do eixo, 0 = ponta inicial); opts = { fiada: 1|2|"respaldo", wN: deslocamento do núcleo na espessura }.
     "respaldo" é a última fiada (a cinta): é nela que aparece a canaleta J, com o traço da aba baixa do lado da laje. */
  function planta(parede, paginacao, opts) {
    opts = opts || {};
    var U = dep("AlvUnidades", "./alvunidades.js");
    var resp = opts.fiada === "respaldo", fiada = resp ? "respaldo" : (opts.fiada === 2 ? 2 : 1), out = { id: String((parede && parede.id) || ""), fiada: fiada, blocos: [], fundos: [] };
    if (!U || !parede || !paginacao || !paginacao.ok) return out;
    var co = Math.cos(num(parede.rotY, 0)), si = Math.sin(num(parede.rotY, 0)), cx = num(parede.cx, 0), cz = num(parede.cz, 0);
    var meio = num(paginacao.L, 0) / 2, wN = num(opts.wN, 0), l = num(paginacao.espessura, 0);
    var k = resp ? (paginacao.pecas || []).reduce(function (m, p) { return Math.max(m, p.k); }, 0) : fiada - 1;
    function mundo(x, z) { var u = x - meio, w = wN + z; return [r5(cx + u * co + w * si), r5(cz - u * si + w * co)]; }
    function poli(pts) { return pts.map(function (q) { return mundo(q[0], q[1]); }); }
    (paginacao.argamassa || []).forEach(function (f) {
      if (f.k !== k) return;
      out.fundos.push(poli([[f.x0, -l / 2], [f.x1, -l / 2], [f.x1, l / 2], [f.x0, l / 2]]));
    });
    (paginacao.pecas || []).forEach(function (p) {
      if (p.k !== k) return;
      var u = U.unidade(p.u); if (!u) return;
      var g = U.geometria(u, { c: p.c, a: p.a, inv: p.inv }), vistos = {}, alv = [];
      ((g && g.furos) || []).forEach(function (h) {
        /* furo que corre ao longo da parede aparece empilhado na altura: na planta é um só */
        var x0 = Math.max(0, h.x), x1 = Math.min(p.c, h.x + h.w), z0 = h.z, z1 = h.z + h.d;
        var ch = Math.round(x0 * 1000) + "|" + Math.round(x1 * 1000) + "|" + Math.round(z0 * 1000) + "|" + Math.round(z1 * 1000);
        if (vistos[ch] || !(x1 - x0 > 0.003) || !(z1 - z0 > 0.003)) return;
        vistos[ch] = 1;
        alv.push({ w: r5(x1 - x0), d: r5(z1 - z0), pts: poli(contornoArredondado(p.x + x0, z0, p.x + x1, z1)) });
      });
      var junc = (opts.ini && p.x <= 0.2) || (opts.fim && p.x + p.c >= num(paginacao.L, 0) - 0.2);
      out.blocos.push({ u: p.u, tipo: tipoDe(p), c: p.c, l: p.l, a: u.a, x: p.x, amarra: !!junc,
                        pts: poli([[p.x, -p.l / 2], [p.x + p.c, -p.l / 2], [p.x + p.c, p.l / 2], [p.x, p.l / 2]]), alveolos: alv,
                        aba: p.papel === "canaleta-j" && p.lado ? poli([[p.x, p.lado * p.l / 2], [p.x + p.c, p.lado * p.l / 2]]) : null });
    });
    /* tela de amarração (js/alvtela.js): as juntas de cima repetem a mesma faixa, na planta é uma só */
    var vt = {}; out.telas = [];
    (paginacao.telas || []).forEach(function (t) { var ch = t.x0 + "|" + t.x1; if (vt[ch]) return; vt[ch] = 1; out.telas.push({ motivo: t.motivo, pts: poli([[t.x0, -t.larg / 2], [t.x1, -t.larg / 2], [t.x1, t.larg / 2], [t.x0, t.larg / 2]]) }); });
    return out;
  }

  /* "Bloco 14×19×39, 2 alvéolos de 14,5 × 9 cm" — a peça inteira da família */
  function descricao(familia) {
    var U = dep("AlvUnidades", "./alvunidades.js"), f = U && U.familia(familia), u = f && U.unidade(f.pecas.inteiro);
    if (!u) return "";
    function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }
    var g = U.geometria(u), furos = (g && g.furos) || [], s = (u.grupo === "concreto" || u.grupo === "ceramico_estrutural" ? "Bloco " : "Peça ") + cm(u.l) + "×" + cm(u.a) + "×" + cm(u.c);
    var h = furos[0];
    if (h && h.eixo === "y") s += ", " + furos.length + (furos.length === 1 ? " alvéolo" : " alvéolos") + " de " + cm(h.w) + " × " + cm(h.d) + " cm";
    else if (h && h.eixo === "x") s += ", furos na horizontal";
    return s;
  }

  /* COR POR PAPEL DA PEÇA — a mesma tabela da planta, da fiada avulsa e da elevação. A marca (traço sobre a peça) separa o
     que a impressão em cinza não separa: compensador "/", amarração em T "\\", cortado "X". */
  var CORES = {
    "inteiro":     { cor: "#9a9a9a", op: 0.30, marca: "" },
    "meio":        { cor: "#2f7fd0", op: 0.50, marca: "" },
    "amarracao-l": { cor: "#f2b705", op: 0.65, marca: "" },
    "amarracao-t": { cor: "#2e9e52", op: 0.65, marca: "\\" },
    "compensador": { cor: "#8b4fc8", op: 0.75, marca: "/" },
    "cortado":     { cor: "#e0312b", op: 0.75, marca: "X" },
    "canaleta":    { cor: "#0fa3a3", op: 0.50, marca: "" },
    "canaleta-j":  { cor: "#c2185b", op: 0.45, marca: "" }
  };
  var ORDEM = ["inteiro", "meio", "amarracao-l", "amarracao-t", "compensador", "canaleta", "canaleta-j", "cortado"];
  function nomePeca(tipo, c) {
    var n = String(Math.round(num(c, 0) * 100));
    if (tipo === "meio") return "Meio bloco " + n;
    if (tipo === "amarracao-l") return "Bloco " + n + " (canto)";
    if (tipo === "amarracao-t") return "Bloco " + n + " (T)";
    if (tipo === "compensador") return "Compensador " + n + " (bolacha)";
    if (tipo === "cortado") return "Cortado";
    if (tipo === "canaleta") return "Canaleta " + n;
    if (tipo === "canaleta-j") return "Canaleta J " + n;
    return "Bloco " + n;
  }
  /* as linhas da legenda: só o que aparece, com a contagem de cada fiada mostrada */
  function legendaDe(lista) {
    var mapa = {}, itens = [];
    (lista || []).forEach(function (w) {
      [w.f1, w.f2].forEach(function (f) {
        if (!f) return;
        (f.blocos || []).forEach(function (b) {
          var rot = nomePeca(b.tipo, b.c), it = mapa[rot];
          if (!it) { it = mapa[rot] = { tipo: b.tipo, rotulo: rot, c: b.c, n1: 0, n2: 0 }; itens.push(it); }
          if (f.fiada === 2) it.n2++; else it.n1++;
        });
      });
    });
    itens.sort(function (a, b) { return ORDEM.indexOf(a.tipo) - ORDEM.indexOf(b.tipo) || b.c - a.c; });
    return itens;
  }

  /* ---------------------------------------- onde fica o ALVÉOLO de um ponto (graute e ferragem) */
  function caixaDe(pts) {
    var x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    pts.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); });
    return { x0: x0, z0: z0, x1: x1, z1: z1, x: r5((x0 + x1) / 2), z: r5((z0 + z1) / 2) };
  }
  /* o alvéolo (de qualquer parede da lista, na primeira fiada mostrada) que contém o ponto; senão o mais perto até `tol` */
  function celulaDe(lista, x, z, tol) {
    var melhor = null, md = tol == null ? 0.11 : tol;
    (lista || []).forEach(function (w) {
      var f = w.f1 || w.f2; if (!f) return;
      (f.blocos || []).forEach(function (b) {
        (b.alveolos || []).forEach(function (a) {
          var q = caixaDe(a.pts), dentro = x >= q.x0 - 1e-6 && x <= q.x1 + 1e-6 && z >= q.z0 - 1e-6 && z <= q.z1 + 1e-6;
          var d = dentro ? -1 : Math.sqrt((q.x - x) * (q.x - x) + (q.z - z) * (q.z - z));
          if (d < md) { md = d; melhor = { parede: w.id, x: q.x, z: q.z, pts: a.pts, caixa: q }; }
        });
      });
    });
    return melhor;
  }
  /* os pontos calculados (BimGraute.calcular().paredes) viram um ponto por alvéolo desenhado */
  function pontosGraute(lista, porParede) {
    var out = [], visto = {};
    Object.keys(porParede || {}).forEach(function (id) {
      var r = porParede[id], cfg = r && r.cfg;
      ((r && r.pontos) || []).forEach(function (p) {
        var cel = celulaDe(lista, p.x, p.z); if (!cel) return;
        var k = cel.x + "|" + cel.z; if (visto[k]) return; visto[k] = 1;
        out.push({ parede: id, x: cel.x, z: cel.z, pts: cel.pts, tipo: p.tipo, compartilhado: !!p.compartilhado,
                   rotulo: cfg ? String(cfg.barras) + "\u03c6" + String(cfg.bitola).replace(".", ",") : "" });
      });
    });
    return out;
  }

  /* ---------------------------------------- VÃO OU PAREDE FORA DO MÓDULO: quanto mexer para fechar sem corte
     Não calcula "no papel": repagina pelo mesmo motor com o ajuste e conta os cortes. Só SUGERE. */
  function cortesDe(res) { return ((res && res.pecas) || []).filter(function (p) { return tipoDe(p) === "cortado" && p.k < 2; }); }
  function sugestao(entrada, opts) {
    opts = opts || {};
    var A = dep("AlvAssentamento", "./alvassentamento.js"); if (!A || !entrada) return null;
    var jj = opts.junta ? { junta: opts.junta } : null;
    /* a estrutural repete o mesmo par de fiadas: três bastam para julgar (e a conta é refeita dezenas de vezes) */
    var fE = dep("AlvUnidades", "./alvunidades.js"); fE = fE && fE.familia(entrada.familia);
    if (fE && fE.funcao === "estrutural") { var eC = {}; Object.keys(entrada).forEach(function (q) { eC[q] = entrada[q]; }); eC.H = Math.min(num(entrada.H, 0.61), 0.61); entrada = eC; }
    var base = A.paginar(entrada, jj);
    if (!base || !base.ok) return null;
    /* 26/12/2026: na estrutural a peça não é cortada; o que sobra aparece como junta fora de 10 ± 3 mm, e pede o mesmo recado */
    var cortes = cortesDe(base), fora = (base.juntasFora || []).filter(function (t) { return t.fiada <= 2; }); if (!cortes.length && !fora.length) return null;
    var pior = cortes[0] || { c: 0, x: (fora[0].x0 + fora[0].x1) / 2 };
    var out = { peca: Math.round(pior.c * 100), x: pior.x + pior.c / 2, n: cortes.length || fora.length, ajuste: null, texto: "" };
    var vaos = entrada.vaos || [], L = num(entrada.L, 0), max = opts.max || 20;
    function copia(o, k, v) { var n = {}; Object.keys(o).forEach(function (q) { n[q] = o[q]; }); n[k] = v; return n; }
    function fecha(ent) { var r = A.paginar(ent, jj); return !!(r && r.ok && !cortesDe(r).length && !(r.juntasFora || []).length); }
    function comVao(i, x0, x1) {
      if (x0 < -1e-6 || x1 > L + 1e-6 || x1 - x0 < 0.4) return null;
      return copia(entrada, "vaos", vaos.map(function (v, j) { return j === i ? copia(copia(v, "x0", x0), "x1", x1) : v; }));
    }
    var d, s, i, e, v;
    for (d = 1; d <= max && !out.ajuste; d++) {
      for (i = 0; i < vaos.length && !out.ajuste; i++) {
        v = vaos[i];
        for (s = 1; s >= -1 && !out.ajuste; s -= 2) {                      /* mover */
          e = comVao(i, v.x0 + s * d / 100, v.x1 + s * d / 100);
          if (e && fecha(e)) out.ajuste = { acao: "mover", vao: i, cm: s * d };
        }
        for (s = 1; s >= -1 && !out.ajuste; s -= 2) {                      /* largura, pelo lado final e pelo inicial */
          e = comVao(i, v.x0, v.x1 + s * d / 100);
          if (e && fecha(e)) out.ajuste = { acao: "largura", vao: i, cm: s * d, largura: Math.round((v.x1 - v.x0) * 100) + s * d };
          if (!out.ajuste) { e = comVao(i, v.x0 - s * d / 100, v.x1); if (e && fecha(e)) out.ajuste = { acao: "largura", vao: i, cm: s * d, largura: Math.round((v.x1 - v.x0) * 100) + s * d }; }
        }
      }
    }
    for (d = 1; d <= max && !out.ajuste; d++) for (s = 1; s >= -1 && !out.ajuste; s -= 2) {
      if (fecha(copia(entrada, "L", L + s * d / 100))) out.ajuste = { acao: "parede", cm: s * d, comprimento: Math.round(L * 100) + s * d };
    }
    var a = out.ajuste, t = cortes.length ? "Peça cortada de " + out.peca + " cm: " : "Junta de " + Math.round(fora[0].junta) + " mm: ";
    if (!a) t += "não fecha com ajuste de até " + max + " cm";
    else if (a.acao === "mover") t += "mover o vão " + Math.abs(a.cm) + " cm " + (a.cm > 0 ? "no sentido do fim" : "no sentido do início") + " da parede fecha";
    else if (a.acao === "largura") t += "vão com " + a.largura + " cm de largura fecha";
    else t += "parede com " + a.comprimento + " cm (" + (a.cm > 0 ? "+" : "") + a.cm + ") fecha";
    out.texto = t;
    return out;
  }

  /* ---------------------------------------- o desenho (planta da tela, folha e fiada avulsa usam ESTE)
     o = { k: metros por mm de papel, fina, pena: {linha}, ns, traco(mm[]) → atributos, cotas, legenda }
     lista = [{ id, f1?, f2?, sug? }], graute = retorno de pontosGraute. Devolve { svg, caixa } (a caixa do que sai das paredes). */
  function svgCorpo(lista, graute, o) {
    var k = o.k, ns = o.ns || "", fina = o.fina, s = "", cx = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }, todos = { x: 0, z: 0, n: 0 };
    var TINTA = 'stroke="#111111" style="stroke:var(--d2-tinta,#111111)"', PAPEL = 'fill="#ffffff" style="fill:var(--d2-papel,#ffffff)"';
    function n(v) { return Math.round(v * 100000) / 100000; }
    function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    function d(pts) { return "M" + pts.map(function (q) { return n(q[0]) + " " + n(q[1]); }).join("L") + "Z"; }
    function seg(a, b) { return "M" + n(a[0]) + " " + n(a[1]) + "L" + n(b[0]) + " " + n(b[1]); }
    function cresce(x, y) { cx.x0 = Math.min(cx.x0, x); cx.x1 = Math.max(cx.x1, x); cx.y0 = Math.min(cx.y0, y); cx.y1 = Math.max(cx.y1, y); }
    function texto(x, y, t, mm, cor, extra) {
      return '<text x="' + n(x) + '" y="' + n(y) + '" font-size="' + n(mm * k) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + cor + '"' + (extra || "") + ">" + esc(t) + "</text>";
    }
    (lista || []).forEach(function (w) {
      var f = w.f1 || w.f2; if (!f) return;
      (f.blocos || []).forEach(function (b) { b.pts.forEach(function (q) { todos.x += q[0]; todos.z += q[1]; todos.n++; cresce(q[0], q[1]); }); });
    });
    var mx = todos.n ? todos.x / todos.n : 0, mz = todos.n ? todos.z / todos.n : 0;
    /* a face de fora: a normal da peça que se afasta do meio do conjunto */
    function fora(b) {
      var p = b.pts, ux = p[1][0] - p[0][0], uz = p[1][1] - p[0][1], m = Math.sqrt(ux * ux + uz * uz) || 1;
      ux /= m; uz /= m;
      var c = caixaDe(p), nx = -uz, nz = ux; if ((c.x - mx) * nx + (c.z - mz) * nz < 0) { nx = -nx; nz = -nz; }
      var ang = Math.atan2(uz, ux) * 180 / Math.PI; if (ang > 90.5) ang -= 180; if (ang <= -89.5) ang += 180;
      return { x: c.x, z: c.z, ux: ux, uz: uz, nx: nx, nz: nz, ang: ang, meia: num(b.l, 0.14) / 2, comp: m };
    }
    (lista || []).forEach(function (w) {
      var base = w.f1 || w.f2; if (!base) return;
      var g = '<g class="d2-bloco-parede" data-bloco="' + esc(w.id) + '">';
      /* a junta: o papel por baixo tira a hachura do corte entre um bloco e outro */
      (base.fundos || []).forEach(function (pts) { g += '<path d="' + d(pts) + '" class="d2-bloco-fundo" ' + PAPEL + "/>"; });
      (base.blocos || []).forEach(function (b) {
        var cor = CORES[b.tipo] || CORES.inteiro, f = "", m = "";
        g += '<path d="' + d(b.pts) + '" class="d2-bloco d2-bloco-f' + base.fiada + '" data-tipo="' + esc(b.tipo) + '" fill="' + cor.cor + '" fill-opacity="' + cor.op + '" stroke="#111111" stroke-width="' + fina + '" ' + ns + ' style="stroke:var(--d2-tinta,#111111)"/>';
        (b.alveolos || []).forEach(function (a) { f += d(a.pts); });
        /* na peça especial o alvéolo deixa a cor transparecer: a casca sozinha some na escala da planta */
        if (f) g += '<path d="' + f + '" class="d2-bloco-alveolo" fill="#ffffff" fill-opacity="' + (b.tipo === "inteiro" ? "1" : "0.6") + '" stroke="#111111" stroke-width="' + fina + '" ' + ns + (o.traco ? o.traco([0.9, 0.45]) : "") + ' style="fill:var(--d2-papel,#ffffff);stroke:var(--d2-tinta,#111111)"/>';
        if (cor.marca === "/" || cor.marca === "X") m += seg(b.pts[0], b.pts[2]);
        if (cor.marca === "\\" || cor.marca === "X") m += seg(b.pts[1], b.pts[3]);
        if (m) g += '<path d="' + m + '" class="d2-bloco-marca" fill="none" stroke-width="' + fina + '" ' + ns + " " + TINTA + "/>";
      });
      if (w.f1 && w.f2) {
        var t = "";
        (w.f2.blocos || []).forEach(function (b) { t += d(b.pts); });
        if (t) g += '<path d="' + t + '" class="d2-bloco d2-bloco-f2" fill="none" stroke="#0b6fd6" stroke-width="' + n(o.pena * 2) + '" ' + ns + (o.traco ? o.traco([1.8, 1]) : "") + "/>";
      }
      if (o.cotas) (base.blocos || []).forEach(function (b) {
        if (!(b.tipo === "amarracao-l" || b.tipo === "amarracao-t" || (b.amarra && b.tipo === "inteiro"))) return;
        var q = fora(b), off = q.meia + 1.6 * k, h = q.comp / 2;
        var a = [q.x - q.ux * h + q.nx * off, q.z - q.uz * h + q.nz * off], z = [q.x + q.ux * h + q.nx * off, q.z + q.uz * h + q.nz * off];
        var tk = 0.8 * k, linha = seg(a, z);
        [a, z].forEach(function (p) { linha += seg([p[0] - q.nx * tk, p[1] - q.nz * tk], [p[0] + q.nx * tk, p[1] + q.nz * tk]); });
        var tx = q.x + q.nx * (off + 1.9 * k), tz = q.z + q.nz * (off + 1.9 * k);
        g += '<g class="d2-bloco-cota"><path d="' + linha + '" fill="none" stroke="#1a8f3c" stroke-width="' + fina + '" ' + ns + "/>" +
             texto(tx, tz + 0.7 * k, Math.round(b.c * 100), 2, "#1a8f3c", ' transform="rotate(' + n(q.ang) + " " + n(tx) + " " + n(tz) + ')"') + "</g>";
        cresce(tx - 2 * k, tz - 2 * k); cresce(tx + 2 * k, tz + 2 * k);
      });
      s += g + "</g>";
    });
    var nTela = 0;
    (lista || []).forEach(function (w) {
      var f = w.f1 || w.f2; ((f && f.telas) || []).forEach(function (t) { nTela++; s += '<path class="d2-tela" data-tela="' + esc(w.id) + '" d="' + d(t.pts) + '" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + n(o.pena * 2) + '" ' + ns + "/>"; });
    });
    (graute || []).forEach(function (p) {
      var c = caixaDe(p.pts), h = "", W = c.x1 - c.x0, H = c.z1 - c.z0, passo = Math.max(0.018, 1.1 * k), q;
      for (q = passo / 2; q < W + H; q += passo) h += seg([c.x0 + Math.min(q, W), c.z0 + Math.max(0, q - W)], [c.x0 + Math.max(0, q - H), c.z0 + Math.min(q, H)]);
      var r = Math.max(0.013, 0.75 * k);
      s += '<g class="d2-graute" data-graute="' + esc(p.parede) + '" data-tipo="' + esc(p.tipo) + '">' +
           '<path d="' + d(p.pts) + '" fill="#8c8c8c" stroke="#111111" stroke-width="' + fina + '" ' + ns + ' style="stroke:var(--d2-tinta,#111111)"/>' +
           '<path d="' + h + '" fill="none" stroke="#2b2b2b" stroke-width="' + fina + '" ' + ns + "/>" +
           '<circle cx="' + n(p.x) + '" cy="' + n(p.z) + '" r="' + n(r) + '" fill="#000000" stroke="#ffffff" stroke-width="' + n(0.15 * k) + '"/>' +
           (p.rotulo ? texto(p.x, p.z - H / 2 - 0.9 * k, p.rotulo, 1.8, "#111111", ' paint-order="stroke" stroke="#ffffff" stroke-width="' + n(0.6 * k) + '" style="fill:var(--d2-tinta,#111111);stroke:var(--d2-papel,#ffffff)"') : "") + "</g>";
    });
    (lista || []).forEach(function (w) {
      if (!w.sug || !w.sug.texto) return;
      var y = w.sug.z, x = w.sug.x, larg = w.sug.texto.length * 2 * k * 0.54, anc = w.sug.ancora || "middle";
      var x0 = anc === "start" ? x : (anc === "end" ? x - larg : x - larg / 2);
      var tx = texto(x, y, w.sug.texto, 2, "#d42a20", ' paint-order="stroke" stroke="#ffffff" stroke-width="' + n(0.7 * k) + '" style="stroke:var(--d2-papel,#ffffff)"').replace('text-anchor="middle"', 'text-anchor="' + anc + '"');
      s += '<g class="d2-bloco-sug" data-sug="' + esc(w.id) + '">' + tx + "</g>";
      cresce(x0, y - 2 * k); cresce(x0 + larg, y + k);
    });
    if (o.legenda !== false && todos.n) {
      var it = legendaDe(lista), f1 = lista.some(function (w) { return w.f1; }), f2 = lista.some(function (w) { return w.f2; });
      function cont(i) { return f1 && f2 ? "1\u00aa: " + i.n1 + "  2\u00aa: " + i.n2 : String(f2 ? i.n2 : i.n1); }
      var linhas = it.map(function (i) { return { cor: CORES[i.tipo] || CORES.inteiro, t: i.rotulo + " \u2014 " + cont(i) }; });
      /* no canto o quantitativo (js/bimgraute.js) conta um ponto por nó e o desenho mostra o furo das duas paredes: dizer os dois */
      if (graute && graute.length) {
        var um = graute.filter(function (p) { return !p.compartilhado; }).length;
        linhas.push({ graute: true, t: "Graute e ferragem \u2014 " + (um === graute.length ? um + " ponto(s)" : graute.length + " no desenho, " + um + " no quantitativo (canto conta 1)") });
      }
      if (nTela) linhas.push({ cor: { cor: "#B0127B", op: "0.45" }, t: "Tela de amarra\u00e7\u00e3o \u2014 " + nTela + (nTela > 1 ? " encontros" : " encontro") });
      var tit = "Blocos \u2014 " + (f1 && f2 ? "1\u00aa e 2\u00aa fiada" : (f2 ? "2\u00aa fiada" : "1\u00aa fiada"));
      var maior = linhas.reduce(function (a, l) { return Math.max(a, l.t.length); }, tit.length);
      var lx = cx.x0, ly = cx.y1 + 5 * k, passoL = 4 * k;
      var lg = '<g class="d2-bloco-legenda">' + texto(lx, ly + 2.4 * k, tit, 2.4, "#111111", ' text-anchor="start" font-weight="bold" style="fill:var(--d2-tinta,#111111)"').replace(' text-anchor="middle"', "");
      linhas.forEach(function (l, i) {
        var y = ly + 4 * k + i * passoL, q = [[lx, y], [lx + 5 * k, y], [lx + 5 * k, y + 3 * k], [lx, y + 3 * k]];
        lg += '<path d="' + d(q) + '" fill="' + (l.graute ? "#8c8c8c" : l.cor.cor) + '" fill-opacity="' + (l.graute ? "1" : l.cor.op) + '" stroke-width="' + fina + '" ' + ns + " " + TINTA + "/>";
        var m = "";
        if (l.cor && (l.cor.marca === "/" || l.cor.marca === "X")) m += seg(q[0], q[2]);
        if (l.cor && (l.cor.marca === "\\" || l.cor.marca === "X")) m += seg(q[1], q[3]);
        if (m) lg += '<path d="' + m + '" fill="none" stroke-width="' + fina + '" ' + ns + " " + TINTA + "/>";
        if (l.graute) lg += '<circle cx="' + n(lx + 2.5 * k) + '" cy="' + n(y + 1.5 * k) + '" r="' + n(0.75 * k) + '" fill="#000000"/>';
        lg += texto(lx + 6.5 * k, y + 2.4 * k, l.t, 2.2, "#111111", ' text-anchor="start" style="fill:var(--d2-tinta,#111111)"').replace(' text-anchor="middle"', "");
      });
      s += lg + "</g>";
      cresce(lx - k, ly); cresce(lx + 6.5 * k + maior * 2.2 * k * 0.56, ly + 4 * k + linhas.length * passoL);
    }
    return { svg: s, caixa: todos.n ? cx : null };
  }

  /* A FIADA AVULSA (prancha): paredes = [{ parede, paginacao, wN?, ini?, fim? }];
     opts = { fiada: 1|2|12, graute: BimGraute.calcular().paredes (ou o retorno inteiro), cotas, escala, legenda } */
  function svgFiada(paredes, opts) {
    opts = opts || {};
    var modo = String(opts.fiada || 1), k = num(opts.escala, 50) / 1000, lista = [];
    (paredes || []).forEach(function (w) {
      var o = { id: String((w.parede && w.parede.id) || "") }, a = { wN: w.wN, ini: w.ini, fim: w.fim };
      if (modo !== "2") { a.fiada = 1; o.f1 = planta(w.parede, w.paginacao, a); }
      if (modo !== "1") { a.fiada = 2; o.f2 = planta(w.parede, w.paginacao, a); }
      lista.push(o);
    });
    var g = opts.graute ? pontosGraute(lista, opts.graute.paredes || opts.graute) : [];
    var r = svgCorpo(lista, g, { k: k, fina: Math.round(0.13 * k * 100000) / 100000, pena: 0.13 * k, ns: "", cotas: !!opts.cotas, legenda: opts.legenda,
      traco: function (mm) { return ' stroke-dasharray="' + mm.map(function (v) { return Math.round(v * k * 100000) / 100000; }).join(" ") + '"'; } });
    var c = r.caixa || { x0: 0, y0: 0, x1: 1, y1: 1 }, m = 4 * k;
    function n(v) { return Math.round(v * 10000) / 10000; }
    return '<svg xmlns="http://www.w3.org/2000/svg" class="alv-fiada" style="text-rendering:geometricPrecision;letter-spacing:0;word-spacing:0" viewBox="' + n(c.x0 - m) + " " + n(c.y0 - m) + " " + n(c.x1 - c.x0 + 2 * m) + " " + n(c.y1 - c.y0 + 2 * m) + '" preserveAspectRatio="xMidYMid meet">' + r.svg + "</svg>";
  }

  var AlvPlanta = { planta: planta, entradaPlanta: entradaPlanta, descricao: descricao, tipoDe: tipoDe, CORES: CORES, ORDEM: ORDEM, nomePeca: nomePeca,
    legendaDe: legendaDe, celulaDe: celulaDe, pontosGraute: pontosGraute, sugestao: sugestao, svgCorpo: svgCorpo, svgFiada: svgFiada };
  global.AlvPlanta = AlvPlanta;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvPlanta;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
