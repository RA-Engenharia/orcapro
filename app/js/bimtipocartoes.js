/* =====================================================================
 * bimtipocartoes.js (BimTipoCartoes) — TROCAR O TIPO DA PEÇA COLOCADA, EM CARTÕES (26/12/2026).
 *
 * Pedido do Rogério (print): com a parede selecionada, na planta ou no 3D, o seletor de Propriedades abria uma listinha
 * da largura do painel, só com texto cortado ("Bloco de concreto estrutural 1…"). São ~790 tipos: sem ver a parede não
 * dá para escolher. Agora abre ao lado do painel uma janela com um cartão por tipo: a MINIATURA da parede com as camadas
 * descascadas, o nome inteiro embaixo, a espessura e o que vai em cada face; em cima, qual peça está sendo trocada.
 *
 *   PURO (Node-testável): ler(item, AlvTipos) → leitura; miniatura(leitura) → SVG; nomeCurto, resumo, faces,
 *                         material(leitura), filtrar(lista, filtro), bate(texto, busca)
 *   TELA: abrir(cfg) → { fechar }     (quem escolhe e grava é js/bimpropsui.js; aqui nada muda no modelo)
 *
 * ⚠ As classes bp1-tipos, bp1-tipos-busca, bp1-tipos-grupo e bp1-tipos-item (com data-bp1-tipo) são contrato: a conversão
 *   para Wood Frame (js/bimselinst.js) escreve na busca, e as e2e do hidro e das paredes clicam nos itens.
 * Teste: node tools/test-bimtipocartoes.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function norm(s) { s = txt(s).toLowerCase(); return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function n1(v) { return (Math.round(v * 10) / 10).toString().replace(".", ","); }
  function f1(v) { return (Math.round(v * 10) / 10).toString(); }

  /* ------------------------------------------------------------------ LEITURA: o item do seletor → o que a miniatura e a descrição usam */
  var FAMILIA_NUCLEO = [
    [/^(bloco_concreto|alv_bc)/, "concreto"], [/^(bloco_ceramico|cer_|alv_c[ev])/, "ceramico"], [/^(tijolo|tijolinho|solo_cimento|alv_tm)/, "macico"],
    [/^(drywall|dw_|sf_)/, "seco"], [/^wf_/, "madeira"], [/^concreto_/, "moldado"]
  ];
  var MATERIAIS = [["concreto", "Bloco de concreto"], ["ceramico", "Bloco cerâmico"], ["macico", "Tijolo maciço e ecológico"], ["seco", "Drywall e steel frame"],
                   ["madeira", "Wood frame"], ["moldado", "Concreto moldado"], ["outros", "Outros"]];
  function material(l) {
    var id = txt(l && l.nucleo && l.nucleo.id);
    for (var i = 0; i < FAMILIA_NUCLEO.length; i++) if (FAMILIA_NUCLEO[i][0].test(id)) return FAMILIA_NUCLEO[i][1];
    return "outros";
  }
  function camada(c, emMetros) { return { id: txt(c.id), rotulo: txt(c.rotulo), e: (+(emMetros ? c.e : c.espessura) || 0) * (emMetros ? 1000 : 1), material: txt(c.material) }; }
  /* o BLOCO DE VERDADE deste tipo (js/alvunidades.js): medidas e furos da peça inteira da família, os mesmos do 3D assentado e do quantitativo */
  function pecaDe(t, AT, AU) {
    AU = AU || global.AlvUnidades; var n = (AT && AT.NUCLEOS && AT.NUCLEOS[t.nucleo.id]) || {}, f = n.alv || (n.alvPorFuncao && (n.alvPorFuncao[t.funcao] || n.alvPorFuncao.estrutural)), F = f && AU && AU.familia ? AU.familia(f) : null;
    var id = F && F.pecas ? F.pecas.inteiro : "", u = id ? AU.unidade(id) : null, g = u ? AU.geometria(u) : null;
    return g ? { c: u.c * 1000, a: u.a * 1000, l: u.l * 1000, furos: g.furos.map(function (h) { return { eixo: h.eixo, x: h.x * 1000, y: h.y * 1000, z: (h.z + u.l / 2) * 1000, w: h.w * 1000, h: h.h * 1000, d: h.d * 1000, redondo: !!h.oculto }; }) } : null;
  }
  /* o tipo do catálogo vem inteiro do AlvTipos; o que só existe na obra (tipo do projeto) vem da foto das camadas que ele leva */
  function ler(item, AT, AU) {
    item = item || {};
    var t = null, l = { id: txt(item.id), nome: txt(item.nome), grupo: txt(item.familia), nucleo: null, fora: [], dentro: [], camadas: [], e: 0, funcao: "", nota: "" };
    try { t = AT && AT.tipo ? AT.tipo(item.id) : null; } catch (e) { t = null; }
    if (t && t.ok) {
      l.nucleo = { id: t.nucleo.id, rotulo: t.nucleo.rotulo, e: +t.nucleo.espessura || 0, peca: pecaDe(t, AT, AU) };
      l.fora = arr(t.fora).map(function (c) { return camada(c); }); l.dentro = arr(t.dentro).map(function (c) { return camada(c); });
      l.e = +t.espessura || 0; l.funcao = txt(t.funcao); l.nota = txt(t.nota); l.la = !!(t.seco && t.seco.la);
      return l;
    }
    var c0 = item.campos || item.valores || {}, tp = c0.tipoParede;
    if (tp && arr(tp.camadas).length) {   /* camadas de fora para dentro; em cada face, a leitura vai do núcleo para a pele */
      arr(tp.camadas).forEach(function (c) {
        var x = camada(c, true);
        if (c.face === "nucleo") l.nucleo = { id: x.id, rotulo: x.rotulo, e: x.e }; else if (c.face === "fora") l.fora.unshift(x); else l.dentro.push(x);
      });
      l.e = (+tp.espessura || 0) * 1000; l.funcao = txt(tp.funcao);
    }
    return l;
  }

  /* ------------------------------------------------------------------ TEXTOS */
  /* o título do grupo já diz o bloco: no cartão fica o que distingue um do outro ("Fachada, massa e pintura acrílica / interna PVA") */
  function nomeCurto(l) {
    var n = l.nome, g = l.grupo;
    if (g && n.indexOf(g + " · ") === 0) { n = n.slice(g.length + 3); n = n.charAt(0).toUpperCase() + n.slice(1); }
    return n;
  }
  function resumo(l) {
    var p = []; if (l.e > 0) p.push(n1(l.e / 10) + " cm");
    if (l.funcao === "estrutural") p.push("estrutural"); else if (l.funcao === "vedacao") p.push("vedação");
    return p.join(", ");
  }
  function lista(cs) {
    /* "Chapa de gesso ST 12,5 mm" duas vezes seguidas = "2 × chapa…" */
    var o = []; cs.forEach(function (c) { var r = c.rotulo.replace(/\s*\([^)]*\)/g, ""), u = o[o.length - 1]; r = r.charAt(0).toLowerCase() + r.slice(1); if (u && u.r === r) u.n++; else o.push({ r: r, n: 1 }); });
    o = o.map(function (x) { return (x.n > 1 ? x.n + " × " : "") + x.r; });
    return o.length > 1 ? o.slice(0, -1).join(", ") + " e " + o[o.length - 1] : (o[0] || "");
  }
  function faces(l) {
    if (!l.nucleo) return [];
    var a = lista(l.fora), b = lista(l.dentro);
    if (!a && !b) return ["Sem revestimento nas faces."];
    if (a === b) return ["Nas duas faces: " + a + "."];
    return ["Por fora: " + (a || "sem revestimento") + ".", "Por dentro: " + (b || "sem revestimento") + "."];
  }

  /* ------------------------------------------------------------------ BUSCA E FILTRO */
  /* todas as palavras, em qualquer ordem e sem acento: "14 fachada estrutural" acha; o trecho exato de antes também */
  function bate(texto, busca) { var t = norm(texto); return norm(busca).split(/\s+/).every(function (p) { return !p || t.indexOf(p) >= 0; }); }
  function filtrar(ls, f) {
    f = f || {};
    return arr(ls).filter(function (l) {
      if (f.material && material(l) !== f.material) return false;
      if (f.estrutural && l.funcao !== "estrutural") return false;
      if (f.nucleo && !(l.nucleo && Math.abs(l.nucleo.e - f.nucleo) < 0.5)) return false;
      return true;
    });
  }

  /* ------------------------------------------------------------------ MINIATURA: um pedaço da parede em perspectiva isométrica. À esquerda, o
     revestimento descascado camada por camada; à direita, o BLOCO COMO ELE É (medidas, furos, juntas e amarração), com a ponta em dentes.
     26/12/2026: a 1ª versão desenhava a face lisa com riscos e um retângulo escuro no topo; o Rogério: "tem que mostrar também o bloco como ele é". */
  var LARG = 176, ALT = 132, TINTA = "#0b0e13";
  var COR_NUCLEO = { concreto: "#b4b8bd", ceramico: "#cb7a55", macico: "#b9603f", moldado: "#a9adb1" };
  function corNucleo(id, rot) {
    if (/celular/.test(id) || /_cc_/.test(id)) return "#e4e6e6";
    if (/_gs_/.test(id)) return "#f0f0ec";
    if (/vidro|_bv_/.test(id)) return "#bfe3ea";
    if (/cob_conc/.test(id)) return "#b4b8bd";
    if (/cob_cer/.test(id)) return "#cb7a55";
    if (/solo/.test(id)) return "#b98a5e";
    if (/tijolinho/.test(id)) return "#a9502f";
    if (/^blocok/.test(id)) return "#eef3f6";
    if (/painel|wallboard|div_/.test(id)) return "#d9d2c3";
    return COR_NUCLEO[material({ nucleo: { id: id, rotulo: rot } })] || "#c4c7ca";
  }
  function corCamada(c) {
    var id = c.id, m = c.material;
    if (/chapa_ru|acart_ru/.test(id)) return "#bfe0c4"; if (/chapa_rf/.test(id)) return "#efc3c6"; if (/glasroc/.test(id)) return "#f0dc8c"; if (/gesso_acartonado/.test(m)) return "#eceae4";
    if (/chapisco/.test(id)) return "#8f9396"; if (/emboco|massa_unica/.test(id)) return "#c8bfae"; if (/reboco|basecoat|estucamento/.test(id)) return "#d8d1c2";
    if (/massa_/.test(id)) return "#ece7da"; if (/latex/.test(id)) return "#fdfcf8"; if (/acril/.test(id)) return "#f3dfae"; if (/textura/.test(id)) return "#e6c98f";
    if (/porcelanato/.test(id)) return "#d6d0c8"; if (/pastilha/.test(id)) return "#8fc0cf"; if (m === "ceramica") return "#cfe4ee";
    if (/imper/.test(id)) return "#5b7f9f"; if (/membrana|barreira/.test(id)) return "#9fb9cf"; if (m === "osb") return "#d9ac6c"; if (/siding/.test(id)) return "#dfe5ea";
    if (m === "cimenticia") return "#bfc6c8"; if (/ripa/.test(id)) return "#c79a62"; if (m === "eps") return "#f4f7f9"; if (m === "ar") return "#e8edf1"; if (m === "gesso") return "#f6f5f0";
    return "#e4e2dc";
  }
  /* bloco: altura da fiada e comprimento da peça, tirados das medidas do próprio nome ("14×19×39", "5×10×20 deitado"): a que é igual à espessura sai da conta */
  function medidas(nuc) {
    var m = /(\d+(?:,\d+)?)\s*×\s*(\d+(?:,\d+)?)\s*×\s*(\d+(?:,\d+)?)/.exec(txt(nuc.rotulo)), e = nuc.e / 10;
    if (!m) return { alt: 190, comp: 390 };
    var v = [1, 2, 3].map(function (i) { return parseFloat(m[i].replace(",", ".")); });
    for (var i = 0; i < 3; i++) if (Math.abs(v[i] - e) < 0.6) { v.splice(i, 1); return { alt: v[0] * 10, comp: v[1] * 10 }; }
    return { alt: v[1] * 10, comp: v[2] * 10 };
  }
  function hex(c) { var n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mist(c, d, t) { var a = hex(c), b = hex(d), s = "#", i, v; for (i = 0; i < 3; i++) { v = Math.round(a[i] + (b[i] - a[i]) * t).toString(16); s += v.length < 2 ? "0" + v : v; } return s; }
  /* a vista: 32° para o lado e 30° de cima. x = ao longo da parede, y = altura, t = para dentro da parede. Tudo em mm; o encaixe no quadro é no fim */
  var VX = [0.848, 0.265], VT = [0.53, -0.424], VY = 0.866;
  function Desenho() { this.l = []; }
  Desenho.prototype.p = function (x, y, t) { return [x * VX[0] + t * VT[0], x * VX[1] + t * VT[1] - y * VY]; };
  Desenho.prototype.pol = function (ps, cor, sw, op) { this.l.push({ p: ps, cor: cor, sw: sw == null ? 0.8 : sw, op: op }); };
  Desenho.prototype.lin = function (ps, sw, op, cor) { this.l.push({ p: ps, aberto: true, sw: sw || 0.6, op: op == null ? 1 : op, tr: cor }); };
  /* caixa com luz de cima: topo claro, frente na cor, ponta mais escura */
  Desenho.prototype.caixa = function (x0, x1, y0, y1, t0, t1, cor, sw) {
    this.pol([this.p(x0, y1, t0), this.p(x1, y1, t0), this.p(x1, y1, t1), this.p(x0, y1, t1)], mist(cor, "#ffffff", 0.22), sw);
    this.pol([this.p(x1, y0, t0), this.p(x1, y1, t0), this.p(x1, y1, t1), this.p(x1, y0, t1)], mist(cor, TINTA, 0.24), sw);
    this.pol([this.p(x0, y0, t0), this.p(x0, y1, t0), this.p(x1, y1, t0), this.p(x1, y0, t0)], cor, sw);
  };
  Desenho.prototype.svg = function () {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, M = 5;
    this.l.forEach(function (o) { o.p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }); });
    var k = Math.min((LARG - 2 * M) / (x1 - x0), (ALT - 2 * M) / (y1 - y0)), dx = (LARG - (x1 - x0) * k) / 2 - x0 * k, dy = (ALT - (y1 - y0) * k) / 2 - y0 * k;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + LARG + " " + ALT + '" aria-hidden="true" focusable="false"><g stroke="' + TINTA + '" stroke-linejoin="round" stroke-linecap="round" fill="none">' + this.l.map(function (o) {
      return '<path d="M' + o.p.map(function (q) { return f1(q[0] * k + dx) + " " + f1(q[1] * k + dy); }).join("L") + (o.aberto ? "" : "Z") + '"' + (o.cor ? ' fill="' + o.cor + '"' : "") + (o.tr ? ' stroke="' + o.tr + '"' : "") +
        (o.sw ? ' stroke-width="' + o.sw + '"' : ' stroke="none"') + (o.op != null && o.op < 1 ? ' stroke-opacity="' + o.op + '"' : "") + "/>";
    }).join("") + "</g></svg>";
  };
  /* boca de furo com o canto arredondado: `f(a, b)` leva as duas medidas do plano ao desenho */
  function boca(f, a0, a1, b0, b1, raio) {
    var o = [], r = Math.min(raio, (a1 - a0) / 2, (b1 - b0) / 2);
    [[a1 - r, b0 + r, -90], [a1 - r, b1 - r, 0], [a0 + r, b1 - r, 90], [a0 + r, b0 + r, 180]].forEach(function (c) {
      for (var i = 0; i <= 3; i++) { var g = (c[2] + i * 30) * Math.PI / 180; o.push(f(c[0] + r * Math.cos(g), c[1] + r * Math.sin(g))); }
    });
    return o;
  }
  /* espalhado sem fileira: com passo fixo os pontos do chapisco saíam em diagonal */
  function sorte(i, k) { var v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }
  /* UM bloco na posição dele, com os furos do catálogo. `topo`: o de cima está à vista; `ponta`: a testa está à vista */
  function bloco(D, pc, cor, x, x1, y, t, topo, ponta, id) {
    var y1 = y + pc.a, w = x1 - x, inteiro = w > pc.c - 1, escuro = mist(cor, TINTA, 0.52), fundo = mist(cor, TINTA, 0.74), i, k;
    D.caixa(x, x1, y, y1, t, t + pc.l, cor, 0.8);
    pc.furos.forEach(function (h) {
      if (h.eixo === "y" && topo) {
        /* bloco cortado (o meio da amarração): só os vazados que cabem no pedaço */
        var a0 = x + h.x, a1 = a0 + h.w; if (a1 > x1 - 5) return;
        var f = function (a, b) { return D.p(a, y1, b); }, b0 = t + h.z, b1 = b0 + h.d;
        D.pol(boca(f, a0, a1, b0, b1, h.redondo ? 99 : 16), h.redondo ? fundo : escuro, 0.7);
        if (h.redondo) return;
        /* dentro do furo se veem a parede do fundo e a da esquerda: a quina entre elas desce reta do canto */
        var FL = D.p(a0, y1, b0), BL = D.p(a0, y1, b1), q = (BL[0] - FL[0]) / VX[0]; if (q > h.w - 4) return;
        D.pol([[FL[0] + 2, FL[1] - 1], [BL[0], BL[1] + 3], D.p(a0 + q, y1, b0).map(function (v, n) { return n ? v - 3 : v; }), D.p(a0 + 6, y1, b0 + 3)], fundo, 0);
      } else if (h.eixo === "x" && ponta) {
        var c0 = y + h.y, c1 = c0 + h.h, d0 = t + h.z, d1 = d0 + h.d;
        D.pol(boca(function (a, b) { return D.p(x1, b, a); }, d0, d1, c0, c1, 9), fundo, 0.5);
        /* o chão do furo pega luz */
        var A = D.p(x1, c0, d0), B = D.p(x1, c0, d1), v = (B[0] - A[0]) / VX[0];
        D.pol([[A[0] + 3, A[1] - 3], [B[0] - 3, B[1] - 3], [A[0] + 3, B[1] - v * VX[1]]], mist(cor, TINTA, 0.42), 0);
      } else if (h.eixo === "z") {
        /* cobogó: atravessa a parede; pelo vão se vê o outro lado, e nas bordas a grossura da peça */
        var e0 = x + h.x, e1 = e0 + h.w, g0 = y + h.y, g1 = g0 + h.h, sx = pc.l * VT[0] / VX[0], sy = (-pc.l * VT[1] + sx * VX[1]) / VY; if (e1 > x1) return;
        D.pol([D.p(e0, g0, t), D.p(e0, g1, t), D.p(e1, g1, t), D.p(e1, g0, t)], mist(cor, "#ffffff", 0.18), 0.6);
        D.pol([D.p(e0, g0, t), D.p(e0, g1, t), D.p(e0 + sx, g1, t), D.p(e0 + sx, g0 + sy, t)], mist(cor, TINTA, 0.4), 0.4);
        D.pol([D.p(e0 + sx, g0 + sy, t), D.p(e0 + sx, g1, t), D.p(e1, g1, t), D.p(e1, g0 + sy, t)], "#f3f5f7", 0.4);
      }
    });
    if (/^(cer_|bloco_ceramico|alv_c[ev])/.test(id)) {   /* as ranhuras da cerâmica, que seguram o chapisco */
      var deitado = pc.furos.some(function (h) { return h.eixo === "x"; }), n = deitado ? Math.round(pc.a / 21) : Math.round(w / 21);
      for (i = 1; i < n; i++) { k = i / n; D.lin(deitado ? [D.p(x + 3, y + pc.a * k, t), D.p(x1 - 3, y + pc.a * k, t)] : [D.p(x + w * k, y + 3, t), D.p(x + w * k, y1 - 3, t)], 0.45, 0.35); }
    } else if (/vidro|_bv_/.test(id)) {
      [22, 34].forEach(function (m) { D.lin([D.p(x + m, y + m, t), D.p(x + m, y1 - m, t), D.p(x1 - m, y1 - m, t), D.p(x1 - m, y + m, t), D.p(x + m, y + m, t)], 0.6, 0.45, "#2c6d7d"); });
    } else if (inteiro && /concreto|_bc_|celular|_cc_|solo/.test(id)) {   /* o grão do bloco */
      for (i = 0; i < 9; i++) { var gx = x + 14 + sorte(i, x + y) * (w - 28), gy = y + 10 + sorte(i, x + y + 7) * (pc.a - 20), c = D.p(gx, gy, t); D.lin([c, [c[0] + 3, c[1] + 1]], 0.8, 0.32); }
    }
  }
  /* o pano de blocos: fiadas amarradas a meio bloco, junta de 10 mm e a ponta em dentes. Devolve até onde vai a fiada mais curta */
  function pano(D, pc, cor, id, xCob, t) {
    var J = 10, mod = pc.c + J, nf = Math.max(2, Math.min(7, Math.round(400 / (pc.a + J)))), n = Math.max(1, Math.ceil(330 / mod)), i, x, x1, y, fim = [], arg = /celular|_cc_|_gs_/.test(id) ? mist(cor, "#ffffff", 0.3) : "#d9d5cb";
    var base = Math.ceil(xCob / mod) * mod + n * mod; if (base - xCob < 1.3 * pc.c) base += mod / 2;
    for (i = 0; i < nf; i++) fim.push(base - (i % 2 ? mod / 2 : 0) - (nf < 4 ? 0 : Math.floor(i / 3) * mod / 2));
    for (i = 0; i < nf; i++) {
      y = i * (pc.a + J); var ult = i === nf - 1, acima = ult ? 0 : fim[i + 1];
      if (i) D.caixa(0, Math.min(fim[i], fim[i - 1]) - J, y - J, y, t + 4, t + pc.l - 4, arg, 0.4);
      for (x = fim[i] - mod; x > -mod; x -= mod) x = +x.toFixed(3);
      for (; x < fim[i] - 1; x += mod) {
        x1 = Math.min(x + pc.c, fim[i]); var ini = Math.max(0, x); if (x1 - ini < 8) continue;
        if (x1 < xCob - mod && !ult) continue;   /* tapado pelo revestimento */
        if (ini > 0) D.caixa(ini - J, ini, y, y + pc.a, t + 4, t + pc.l - 4, arg, 0.3);
        var corta = ini > x, p2 = pc;
        if (corta) p2 = { c: pc.c, a: pc.a, l: pc.l, furos: pc.furos.filter(function (h) { return h.eixo === "x" || x + h.x + h.w > 22; }).map(function (h) { var hx = Math.max(12, x + h.x); return h.eixo === "x" ? h : { eixo: h.eixo, x: hx, y: h.y, z: h.z, w: x + h.x + h.w - hx, h: h.h, d: h.d, redondo: h.redondo }; }) };
        bloco(D, p2, cor, ini, x1, y, t, x1 > acima - J, x1 > fim[i] - J - 1, id);
      }
    }
    return { topo: nf * (pc.a + J) - J, fim: Math.min.apply(null, fim) };
  }
  /* quadro seco: guia, montantes de pé e a lã entre eles; perfil de aço em C, montante de madeira maciço */
  function quadro(D, l, xCob, t, H) {
    var e = l.nucleo.e, mad = material(l) === "madeira", cor = mad ? "#d9ad74" : "#b8c2cc", la = mad || l.la, passo = 300, wM = mad ? 38 : 36, fim = Math.ceil((xCob + 330) / passo) * passo + wM, x;
    D.caixa(0, fim, 0, mad ? 38 : 22, t, t + e, cor, 0.8);
    var y0 = mad ? 38 : 22;
    for (x = 0; x < fim; x += passo) {
      if (x) {
        if (la) {
          D.caixa(x - passo + wM, x, y0, H - 70, t + 5, t + e - 5, "#f0d583", 0.6);
          for (var i = 1; i < 7; i++) { var yy = y0 + (H - 70 - y0) * i / 7, a = [], j; for (j = 0; j <= 8; j++) a.push(D.p(x - passo + wM + (passo - wM) * j / 8, yy + (j % 2 ? 9 : -9), t + 5)); D.lin(a, 0.5, 0.35); }
        } else D.pol([D.p(x - passo + wM, y0, t + e), D.p(x - passo + wM, H, t + e), D.p(x, H, t + e), D.p(x, y0, t + e)], "#e6eaee", 0.4);
      }
      D.caixa(x, x + wM, y0, H, t, t + e, cor, 0.8);
      if (!mad) D.pol([D.p(x + 7, H, t + 9), D.p(x + wM, H, t + 9), D.p(x + wM, H, t + e - 9), D.p(x + 7, H, t + e - 9)], "#59636d", 0.5);   /* a alma do C, vista de cima */
      else D.lin([D.p(x + 8, H, t + e / 2), D.p(x + wM - 8, H, t + e / 2)], 0.5, 0.4);
    }
    return { topo: H, fim: fim };
  }
  function miniatura(l) {
    if (!l || !l.nucleo) return "";
    /* o hidrofugante é incolor: desenhado, taparia justamente o bloco aparente */
    function visiveis(cs) { return cs.filter(function (c) { return !/hidrofugante/.test(c.id); }); }
    var nuc = l.nucleo, id = nuc.id, mat = material(l), fora = visiveis(l.fora), dentro = visiveis(l.dentro), D = new Desenho(), cor = corNucleo(id, nuc.rotulo), e = nuc.e || 100;
    l = { nucleo: nuc, la: l.la };
    /* a camada fina tem um mínimo de 5 mm no desenho, senão a pintura e o chapisco somem do corte */
    function esp(c) { return Math.max(5, c.e); }
    var passo = fora.length > 4 ? 62 : 78, x0 = 70, xCob = fora.length ? x0 + passo * (fora.length - 1) : 0, H = 430, t, i, c, xf, d, k, r, D2 = new Desenho();
    t = 0;
    if (mat === "seco" || mat === "madeira") r = quadro(D, l, xCob, t, H);
    else if (mat === "moldado" || /^blocok|painel|wallboard|div_/.test(id)) {
      r = { topo: H, fim: xCob + 430 };
      /* painel de miolo leve com duas faces: o Blocok tem 1,5 cm de microconcreto de cada lado e EPS no meio (js/blocok.js) */
      var fc = mat === "moldado" || /div_/.test(id) ? 0 : (/^blocok/.test(id) ? 15 : 5), miolo = /painel_wall/.test(id) ? "#d3a56a" : "#f4f8fb", face = "#b9bec2";
      if (fc) { D.caixa(0, r.fim, 0, H, e - fc, e, face, 0.6); D.caixa(0, r.fim, 0, H, fc, e - fc, miolo, 0.4); D.caixa(0, r.fim, 0, H, 0, fc, face, 0.6); } else D.caixa(0, r.fim, 0, H, 0, e, cor, 0.8);
      if (mat === "moldado") for (i = 0; i < 60; i++) { c = D.p(xCob + 12 + sorte(i, 1) * 400, 10 + sorte(i, 2) * (H - 20), 0); D.lin([c, [c[0] + 4 + i % 4, c[1] + 2]], 0.9, 0.45); }
      else D.lin([D.p(xCob + 220, 0, 0), D.p(xCob + 220, H, 0), D.p(xCob + 220, H, e)], 0.7, 0.7);
    } else {
      var md = medidas(nuc), pc = nuc.peca && Math.abs(nuc.peca.l - e) < 6 ? nuc.peca : { c: md.comp, a: md.alt, l: e, furos: [] };
      r = pano(D, pc, cor, id, xCob, 0);
    }
    H = r.topo;
    /* as camadas de dentro, atrás do bloco: pintadas antes, aparecem no corte de cima */
    t = e; var trasFim = dentro.length ? Math.max(120, (fora.length ? xCob : r.fim * 0.45)) : 0, tras = [];
    dentro.forEach(function (c) { tras.push([c, t, t + esp(c)]); t += esp(c); });
    tras.reverse().forEach(function (q) { D2.caixa(0, trasFim, 0, H, q[1], q[2], corCamada(q[0]), 0.4); });
    D.l = D2.l.concat(D.l);
    /* as da frente, do bloco para a pele: cada uma termina antes da de baixo, como numa amostra */
    t = 0;
    fora.forEach(function (c, i) {
      xf = x0 + passo * (fora.length - 1 - i); t -= esp(c); cor = corCamada(c); D.caixa(0, xf, 0, H, t, t + esp(c), cor, 0.5);
      var de = i < fora.length - 1 ? xf - passo : 0, ps = /pastilha/.test(c.id) ? 25 : (/porcelanato/.test(c.id) ? 215 : (c.material === "ceramica" ? 72 : 0)), j;
      if (ps) { for (j = de + ps; j < xf - 1; j += ps) D.lin([D.p(j, 0, t), D.p(j, H, t)], 0.55, 0.55); for (k = ps; k < H; k += ps) D.lin([D.p(de, k, t), D.p(xf, k, t)], 0.55, 0.55); }
      else if (/siding/.test(c.id)) for (k = 60; k < H; k += 60) D.lin([D.p(de, k, t), D.p(xf, k, t)], 0.6, 0.6);
      else if (/chapisco|textura/.test(c.id)) for (j = 0; j < 34; j++) { d = D.p(de + 6 + sorte(j, i + 1) * (xf - de - 14), 10 + (j + sorte(j, 9)) / 34 * (H - 20), t); D.lin([d, [d[0] + 3, d[1] + 1]], 1, 0.5); }
      else if (c.material === "osb") for (j = 0; j < 16; j++) { d = D.p(de + 6 + sorte(j, 3) * (xf - de - 24), 14 + (j + sorte(j, 5)) / 16 * (H - 28), t); D.lin([d, [d[0] + 14, d[1] + (j % 2 ? 10 : -6)]], 0.6, 0.45); }
    });
    return D.svg();
  }

  /* ------------------------------------------------------------------ TELA */
  function el(doc, tag, cls, t) { var e = doc.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; }
  /* cfg: { doc, host (dentro do painel), ancora, titulo, rotuloLista, tipoAtual, itens(busca) → [item], ler(item) → leitura, foto(item, img) → bool,
            fotos(ul, itens), escolher(item), aoFechar(foco) } */
  function abrir(cfg) {
    var doc = cfg.doc, win = doc.defaultView || global, cx = el(doc, "div", "bp1-tipos"), cache = {}, vivos = [], ativo = 0, obs = null, fechado = false, fl = { material: "", estrutural: false, nucleo: 0 };
    function lei(t) { return cache[t.id] || (cache[t.id] = cfg.ler(t)); }
    cx.setAttribute("role", "dialog"); cx.setAttribute("aria-label", cfg.titulo); cx.tabIndex = -1;

    var cab = el(doc, "div", "bp1-tipos-cab"), tit = el(doc, "div", "bp1-tipos-tit"), x = el(doc, "button", "bp1-tipos-x", "×");
    x.type = "button"; x.setAttribute("aria-label", "Fechar"); x.onclick = function () { fechar(true); };
    tit.appendChild(el(doc, "b", null, cfg.titulo)); if (cfg.tipoAtual) tit.appendChild(el(doc, "span", null, "Hoje: " + cfg.tipoAtual));
    cab.appendChild(tit); cab.appendChild(x); cx.appendChild(cab);

    var bus = el(doc, "input", "bp1-tipos-busca"); bus.type = "search"; bus.placeholder = cfg.dicaBusca || "Buscar tipo"; bus.setAttribute("aria-label", "Buscar tipo"); bus.setAttribute("aria-controls", "bp1-tipos-lista");
    cx.appendChild(bus);
    var todos = cfg.itens(""), leituras = todos.map(lei), temNucleo = leituras.some(function (l) { return l.nucleo; }), barra = null;
    if (temNucleo && todos.length > 12) barra = filtros();
    var ul = el(doc, "ul", "bp1-tipos-lista"); ul.id = "bp1-tipos-lista"; ul.setAttribute("role", "listbox"); ul.setAttribute("aria-label", cfg.rotuloLista); cx.appendChild(ul);
    var pe = el(doc, "div", "bp1-tipos-pe"); pe.setAttribute("aria-live", "polite"); cx.appendChild(pe);

    function filtros() {
      var b = el(doc, "div", "bp1-tipos-filtros"), tem = {}, esp = {};
      leituras.forEach(function (l) { if (!l.nucleo) return; tem[material(l)] = 1; esp[Math.round(l.nucleo.e * 10) / 10] = 1; });
      function chip(rot, on, fn) { var c = el(doc, "button", "bp1-tipos-chip", rot); c.type = "button"; c.setAttribute("aria-pressed", on ? "true" : "false"); c.onclick = function () { fn(c); ativo = 0; pintar(); }; b.appendChild(c); return c; }
      var cs = [];
      [["", "Todas"]].concat(MATERIAIS.filter(function (m) { return tem[m[0]]; })).forEach(function (m) {
        cs.push(chip(m[1], !m[0], function (c) { fl.material = m[0]; cs.forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); }); }));
      });
      var se = el(doc, "select", "bp1-tipos-esp"); se.setAttribute("aria-label", "Espessura do bloco ou do quadro");
      [["0", "Qualquer espessura"]].concat(Object.keys(esp).map(Number).sort(function (p, q) { return p - q; }).map(function (e) { return [String(e), n1(e / 10) + " cm sem revestimento"]; }))
        .forEach(function (o) { var op = el(doc, "option", null, o[1]); op.value = o[0]; se.appendChild(op); });
      se.onchange = function () { fl.nucleo = +se.value || 0; ativo = 0; pintar(); };
      if (leituras.some(function (l) { return l.funcao === "estrutural"; }) && leituras.some(function (l) { return l.funcao === "vedacao"; })) {
        var ce = chip("Só estrutural", false, function (c) { fl.estrutural = !fl.estrutural; c.setAttribute("aria-pressed", fl.estrutural ? "true" : "false"); }); ce.className += " bp1-tipos-chip-sep";
      }
      b.appendChild(se); cx.appendChild(b); return b;
    }
    function detalhe(t) {
      pe.textContent = ""; if (!t) { pe.hidden = true; return; }
      var l = lei(t), fs = faces(l); pe.hidden = !fs.length && !l.nota; if (pe.hidden) return;
      pe.appendChild(el(doc, "b", null, l.nome)); fs.forEach(function (f) { pe.appendChild(el(doc, "div", null, f)); }); if (l.nota) pe.appendChild(el(doc, "div", "bp1-tipos-nota", l.nota));
    }
    /* a miniatura só do cartão que chega à tela: desenhar as ~790 na abertura travaria o painel */
    function desenhar(im) { if (im._feito) return; im._feito = 1; var t = vivos[+im.getAttribute("data-bp1-mini")]; if (t) im.innerHTML = miniatura(lei(t)); }
    function vigiar() {
      if (obs) obs.disconnect(); obs = null;
      var ims = [].slice.call(ul.querySelectorAll("[data-bp1-mini]"));
      if (!win.IntersectionObserver) { ims.forEach(desenhar); return; }
      obs = new win.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { desenhar(e.target); obs.unobserve(e.target); } }); }, { root: ul, rootMargin: "240px" });
      ims.forEach(function (i) { obs.observe(i); });
    }
    function marcar(i, rolar) {
      var v = ul.querySelector(".bp1-ativo"); if (v) v.classList.remove("bp1-ativo"); ativo = i;
      var li = doc.getElementById("bp1-t-" + i); if (!li || !ul.contains(li)) { bus.removeAttribute("aria-activedescendant"); detalhe(null); return; }
      li.classList.add("bp1-ativo"); bus.setAttribute("aria-activedescendant", li.id); detalhe(vivos[i]);
      if (rolar && li.scrollIntoView) li.scrollIntoView({ block: rolar === "centro" ? "center" : "nearest" });
    }
    function pintar(rolar) {
      var base = cfg.itens(bus.value), grupo = null, grade = null, n = {};
      vivos = barra ? base.filter(function (t) { return filtrar([lei(t)], fl).length; }) : base;
      vivos.forEach(function (t) { n[t.familia] = (n[t.familia] || 0) + 1; });
      ul.textContent = ""; ul.scrollTop = 0;
      vivos.forEach(function (t, i) {
        if (!grade || t.familia !== grupo) {
          grupo = t.familia; var gh = el(doc, "li", "bp1-tipos-grupo", grupo || ""); gh.setAttribute("role", "presentation"); if (n[grupo] > 1) gh.setAttribute("data-n", n[grupo]); ul.appendChild(gh); grade = ul;
        }
        var l = lei(t), atual = t.id === cfg.atualId, li = el(doc, "li", "bp1-tipos-item" + (atual ? " bp1-atual" : "")), im = null;
        li.setAttribute("role", "option"); li.setAttribute("aria-selected", atual ? "true" : "false"); li.id = "bp1-t-" + i; li.setAttribute("data-bp1-tipo", t.id); li.title = l.nome;
        if (l.nucleo) { im = el(doc, "span", "bp1-tipos-img"); im.setAttribute("data-bp1-mini", i); li.appendChild(im); }
        else if (cfg.temFoto(t)) { im = doc.createElement("img"); im.className = "bp1-tipos-img"; im.alt = ""; im.setAttribute("data-bp1-foto", String(i)); li.appendChild(im); }
        if (!im) li.className += " bp1-sem-img";
        li.appendChild(el(doc, "span", "bp1-tipos-nome", nomeCurto(l)));
        var r = resumo(l); if (r) li.appendChild(el(doc, "span", "bp1-tipos-res", r));
        if (atual) li.appendChild(el(doc, "span", "bp1-tipos-hoje", "Em uso"));
        li.onmouseenter = function () { marcar(i); };
        /* mousedown, e não click: o blur da busca fecha a janela antes do click chegar */
        li.onmousedown = function (ev) { if (ev.button) return; ev.preventDefault(); escolher(t); };
        grade.appendChild(li);
      });
      if (!vivos.length) { var v = el(doc, "li", "bp1-tipos-vazio", bus.value ? "Nenhum tipo com \"" + bus.value + "\"" + (fl.material || fl.estrutural || fl.nucleo ? " neste filtro." : ".") : "Nenhum tipo neste filtro."); v.setAttribute("role", "presentation"); ul.appendChild(v); }
      vigiar(); cfg.fotos(ul, vivos); marcar(Math.min(ativo, Math.max(0, vivos.length - 1)), rolar || "perto");
    }
    function fechar(foco) {
      if (fechado) return; fechado = true; if (obs) obs.disconnect(); win.removeEventListener("resize", lugar);
      if (cx.parentNode) cx.parentNode.removeChild(cx); cfg.aoFechar(!!foco);
    }
    function escolher(t) { fechar(false); cfg.escolher(t); }
    /* setas em grade: direita e esquerda andam um; para cima e para baixo, o cartão da linha vizinha mais perto */
    function vizinho(dir) {
      var a = doc.getElementById("bp1-t-" + ativo); if (!a) return ativo;
      var ra = a.getBoundingClientRect(), i = ativo, linha = null, melhor = ativo, dist = 1e9;
      while (vivos[i + dir]) {
        i += dir; var r = doc.getElementById("bp1-t-" + i).getBoundingClientRect();
        if (Math.abs(r.top - ra.top) < 4) continue; if (linha == null) linha = r.top; if (Math.abs(r.top - linha) > 4) break;
        if (Math.abs(r.left - ra.left) < dist) { dist = Math.abs(r.left - ra.left); melhor = i; }
      }
      return melhor;
    }
    bus.oninput = function () { ativo = 0; pintar(); };
    cx.onkeydown = function (ev) {
      if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); fechar(true); return; }
      ev.stopPropagation();   /* letra digitada na busca não é atalho do modelador */
      if (ev.target !== bus) return;
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { ev.preventDefault(); marcar(vizinho(ev.key === "ArrowDown" ? 1 : -1), "perto"); }
      else if ((ev.key === "ArrowRight" || ev.key === "ArrowLeft") && !bus.value) { ev.preventDefault(); marcar(Math.max(0, Math.min(vivos.length - 1, ativo + (ev.key === "ArrowRight" ? 1 : -1))), "perto"); }
      else if (ev.key === "Enter") { ev.preventDefault(); if (vivos[ativo]) escolher(vivos[ativo]); }
    };
    cx.addEventListener("focusout", function () { setTimeout(function () { if (!fechado && cx.parentNode && !cx.contains(doc.activeElement)) fechar(false); }, 150); });

    /* ao lado do painel e na altura dele: a peça que está sendo trocada continua à vista e nada fica cortado pela largura do painel */
    function lugar() {
      var r = cfg.ancora.getBoundingClientRect(), doca = cfg.ancora.closest ? cfg.ancora.closest(".rv-doca") : null, d = doca ? doca.getBoundingClientRect() : r;
      var W = doc.documentElement.clientWidth || 1200, H = doc.documentElement.clientHeight || 800, grande = todos.length > 12 || temNucleo, larg = Math.min(grande ? 760 : 420, W - 16), topo = Math.max(8, Math.min(d.top, H - 420));
      var esq = d.right + 6 + larg <= W - 8 ? d.right + 6 : (d.left - larg - 6 >= 8 ? d.left - larg - 6 : Math.max(8, W - larg - 8));
      cx.style.left = Math.round(esq) + "px"; cx.style.top = Math.round(topo) + "px"; cx.style.width = larg + "px"; cx.style.maxHeight = Math.min(780, H - topo - 10) + "px";
    }
    cfg.host.appendChild(cx); lugar(); win.addEventListener("resize", lugar);
    ativo = Math.max(0, todos.map(function (t) { return t.id; }).indexOf(cfg.atualId));
    pintar("centro"); bus.focus({ preventScroll: true });
    return { fechar: fechar, no: cx };
  }

  var BimTipoCartoes = { ler: ler, miniatura: miniatura, nomeCurto: nomeCurto, resumo: resumo, faces: faces, material: material, medidas: medidas, bate: bate, filtrar: filtrar, abrir: abrir };
  global.BimTipoCartoes = BimTipoCartoes;
  if (typeof module !== "undefined" && module.exports) module.exports = BimTipoCartoes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
