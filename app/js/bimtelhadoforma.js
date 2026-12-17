/* =====================================================================
 * bimtelhadoforma.js — TIPOS DE TELHADO PELA FORMA (arco, abóbada, cúpula, cone, shed, lanternim,
 * borboleta, mansarda, ondulado e 2 águas com beiral calandrado), motor PURO (ES5, sem DOM, Node-testável).
 *
 * Pedido do Rogério (17/12/2026): "parametriza tudo para ter telhado curvado, os telhados mais utilizados…
 * se for um telhado curvado, ele já vai trazer a estrutura também seguindo a curvatura… cúpula… aqueles
 * telhados que têm a lateral meio vazada para entrar circulação… e tudo tem que ser paramétrico".
 *
 * COMO ENTRA NO SISTEMA (nada do que existia muda de comportamento):
 *   · A op `telhado` ganha o campo `forma: { tipo, ...parâmetros }` e continua `modo: "extrusao"`.
 *     As formas de PERFIL (arco, shed…) são uma extrusão do sistema: `origem` = o pé do perfil (u = 0, w = 0),
 *     `ang` = a direção do VÃO (u), `inicio`/`fim` = o comprimento (w). As de REVOLUÇÃO (cúpula, cone) usam
 *     `origem` como o CENTRO. Assim mover, girar, planta, corte, quantitativo e Ctrl+Z seguem os caminhos da
 *     extrusão que já funcionam.
 *   · ⚠ O PERFIL É DERIVADO: `cadeias(forma)` gera as polilinhas a cada cálculo. Mudou um parâmetro, o telhado,
 *     a telha e a estrutura saem de novo — é isso que o torna paramétrico. O campo `perfil` da op recebe só a
 *     1ª cadeia (para os testes de "extrusão tem perfil" de quem já existia); a fonte da verdade é `forma`.
 *   · CADEIAS (lista de polilinhas): a abertura entre duas cadeias é VAZIA — é assim que o lanternim tem a
 *     lateral aberta (ventilação) e o shed tem a face vertical aberta (iluminação/ventilação).
 *   · Trecho vertical da cadeia (a perna do beiral calandrado) é telha no 3D e na área, mas não é "água" na
 *     planta (projeção zero) — o bimtelhado.js só faz água de trecho não vertical.
 *
 * O QUE DEVOLVE
 *   cadeias(forma) → { ok, cadeias:[[{u,y}]], verticais:bool, avisos }       (perfil; y a partir da cota de apoio)
 *   revolucao(forma) → { ok, aneis:[{r,y}] (do pé ao topo), gomos }            (cúpula e cone)
 *   facetas(t) → [{ pts:[{x,y,z}] }] (planas, para as águas da planta: cúpula/cone)
 *   geometria(t) → { grupos:[{ chave, material, pos, textura?, corRgb? }], estrutura:{ membros, kg, porGrupo } }
 *   estrutura(t) → membros da estrutura (treliça que SEGUE a curva + terças), com o perfil e o peso do
 *     catálogo de perfis do sistema (js/perfisaco.js: massa em kg/m). ⚠ É PRÉ-LANÇAMENTO: os perfis são os
 *     escolhidos nos parâmetros; o dimensionamento é do módulo Metálica — o resumo diz isso, nunca "dimensionada".
 *   CORES / corPara(...) — a paleta da telha (RAL → hex pela tabela RAL Classic; cor livre em hex).
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }

  /* ------------------------------------------------------------ OS TIPOS
     Cada parâmetro: { k, rotulo, un, def, min, max, passo, dica }. A tela (js/bimtelhadoformaui.js e a ferramenta
     Telhado do js/bimp3ui.js) monta os campos SÓ daqui — tipo novo entra só nesta lista. */
  var P_VAO = { k: "vao", rotulo: "Vão (largura)", un: "m", def: 10, min: 1, max: 80, passo: 0.1 };
  var P_BEIRAL = { k: "beiral", rotulo: "Beiral (cada lado)", un: "m", def: 0.5, min: 0, max: 3, passo: 0.05 };
  var P_INCL = { k: "inclinacao", rotulo: "Inclinação", un: "%", def: 15, min: 2, max: 200, passo: 1 };
  var P_ESPP = { k: "espPortico", rotulo: "Espaçamento das treliças", un: "m", def: 5, min: 1, max: 12, passo: 0.1 };
  var P_HTREL = { k: "alturaTrelica", rotulo: "Altura da treliça (banzos)", un: "m", def: 0.5, min: 0.15, max: 3, passo: 0.05, dica: "distância entre o banzo de cima e o de baixo, medida na normal da curva" };
  var P_ESPT = { k: "espTerca", rotulo: "Espaçamento máx. das terças (vazio = vão da telha)", un: "m", def: null, min: 0.4, max: 3, passo: 0.05 };

  var TIPOS = [
    { id: "arco", rotulo: "Curvo em arco", grupo: "perfil", icone: "arco",
      descricao: "Arco circular de um apoio ao outro (galpão, quadra, garagem). Telha calandrada ou autoportante; treliça em arco que segue a curva.",
      params: [P_VAO, { k: "flecha", rotulo: "Flecha (altura do arco)", un: "m", def: 1.5, min: 0.1, max: 40, passo: 0.05 }, P_BEIRAL, P_ESPP, P_HTREL, P_ESPT] },
    { id: "abobada", rotulo: "Abóbada (meio círculo)", grupo: "perfil", icone: "abobada",
      descricao: "Abóbada de berço: arco alto até meio círculo (flecha = metade do vão). Telha calandrada.",
      params: [P_VAO, { k: "flechaPct", rotulo: "Flecha em % do vão (50 = meio círculo)", un: "%", def: 50, min: 15, max: 50, passo: 1 }, P_ESPP, P_HTREL, P_ESPT] },
    { id: "calandrado", rotulo: "2 águas com beiral calandrado", grupo: "perfil", icone: "calandrado",
      descricao: "Duas águas e a ponta do beiral virando em curva para baixo (telha multidobra/calandrada).",
      params: [P_VAO, P_INCL, { k: "beiral", rotulo: "Beiral até a face da curva", un: "m", def: 1.5, min: 0.3, max: 3, passo: 0.05 },
               { k: "raio", rotulo: "Raio da curva", un: "m", def: 0.4, min: 0.3, max: 3, passo: 0.05, dica: "raio mínimo de calandragem ~0,30–0,35 m (Tuper, DPMA, Ananda) — confira com o fabricante" },
               { k: "perna", rotulo: "Descida reta depois da curva", un: "m", def: 0.1, min: 0, max: 2, passo: 0.05 }, P_ESPP, P_HTREL, P_ESPT] },
    { id: "lanternim", rotulo: "2 águas com lanternim (lateral vazada)", grupo: "perfil", icone: "lanternim",
      descricao: "Lanternim na cumeeira com a lateral aberta para a ventilação (galpão, indústria).",
      params: [P_VAO, P_INCL, P_BEIRAL, { k: "larguraLanternim", rotulo: "Largura da abertura", un: "m", def: 1.5, min: 0.3, max: 10, passo: 0.05 },
               { k: "alturaAbertura", rotulo: "Altura da abertura lateral", un: "m", def: 0.5, min: 0.1, max: 3, passo: 0.05 },
               { k: "balancoLanternim", rotulo: "Aba do lanternim além da abertura", un: "m", def: 0.3, min: 0, max: 1.5, passo: 0.05 }, P_ESPP, P_HTREL, P_ESPT] },
    { id: "shed", rotulo: "Shed (dente de serra)", grupo: "perfil", icone: "shed",
      descricao: "Dentes de serra com a face vertical aberta (iluminação e ventilação natural). Reto ou curvo.",
      params: [P_VAO, { k: "dentes", rotulo: "Número de dentes", un: "", def: 3, min: 1, max: 20, passo: 1 },
               { k: "alturaDente", rotulo: "Altura do dente (abertura)", un: "m", def: 1.2, min: 0.2, max: 6, passo: 0.05 },
               { k: "curvatura", rotulo: "Curvatura do dente (0 = reto)", un: "m", def: 0, min: 0, max: 3, passo: 0.05, dica: "flecha do arco de cada dente" }, P_BEIRAL, P_ESPP, P_HTREL, P_ESPT] },
    { id: "borboleta", rotulo: "Borboleta (V invertido)", grupo: "perfil", icone: "borboleta",
      descricao: "Duas águas caindo para o meio, com a calha central.",
      params: [P_VAO, P_INCL, P_BEIRAL, P_ESPP, P_HTREL, P_ESPT] },
    { id: "mansarda", rotulo: "Mansarda (quebrado)", grupo: "perfil", icone: "mansarda",
      descricao: "Duas águas quebradas: trecho de baixo íngreme e o de cima suave (celeiro, sótão).",
      params: [P_VAO, { k: "inclinacaoInferior", rotulo: "Inclinação de baixo", un: "%", def: 150, min: 30, max: 600, passo: 5 },
               { k: "inclinacao", rotulo: "Inclinação de cima", un: "%", def: 30, min: 5, max: 150, passo: 1 },
               { k: "larguraInferior", rotulo: "Largura em planta do trecho de baixo", un: "m", def: 1.5, min: 0.2, max: 20, passo: 0.05 }, P_BEIRAL, P_ESPP, P_HTREL, P_ESPT] },
    { id: "ondulado", rotulo: "Ondulado (ondas)", grupo: "perfil", icone: "ondulado",
      descricao: "Ondas sucessivas no sentido do vão; cada vale é uma calha.",
      params: [P_VAO, { k: "ondas", rotulo: "Número de ondas", un: "", def: 3, min: 1, max: 20, passo: 1 },
               { k: "amplitude", rotulo: "Altura da onda", un: "m", def: 0.8, min: 0.1, max: 10, passo: 0.05 }, P_BEIRAL, P_ESPP, P_HTREL, P_ESPT] },
    { id: "cupula", rotulo: "Cúpula", grupo: "revolucao", icone: "cupula",
      descricao: "Calota esférica sobre planta circular (o centro é a origem). Nervuras em arco seguindo a curva e anéis de terça.",
      params: [{ k: "raio", rotulo: "Raio da base", un: "m", def: 4, min: 0.5, max: 40, passo: 0.05 },
               { k: "altura", rotulo: "Altura da cúpula (= raio: meia esfera)", un: "m", def: 2.5, min: 0.2, max: 40, passo: 0.05 },
               { k: "gomos", rotulo: "Nervuras (gomos)", un: "", def: 16, min: 6, max: 64, passo: 1 }, P_HTREL, P_ESPT] },
    { id: "conico", rotulo: "Cônico (circular)", grupo: "revolucao", icone: "conico",
      descricao: "Cone sobre planta circular (torre, quiosque redondo).",
      params: [{ k: "raio", rotulo: "Raio da base", un: "m", def: 3, min: 0.5, max: 30, passo: 0.05 },
               { k: "altura", rotulo: "Altura do cone", un: "m", def: 2, min: 0.2, max: 30, passo: 0.05 },
               { k: "gomos", rotulo: "Caibros/nervuras", un: "", def: 12, min: 6, max: 64, passo: 1 }, P_HTREL, P_ESPT] }
  ];
  var MAPA = {}; TIPOS.forEach(function (t) { MAPA[t.id] = t; });
  function tipo(id) { return MAPA[String(id)] || null; }

  /* os parâmetros com os padrões preenchidos e as faixas aplicadas (valor fora da faixa vai para a borda + aviso) */
  function normalizar(forma) {
    var f = forma && typeof forma === "object" ? forma : {}, T = tipo(f.tipo), out = { tipo: T ? T.id : null }, avisos = [];
    if (!T) return { ok: false, forma: out, avisos: ["Forma de telhado desconhecida: " + String(f.tipo)] };
    T.params.forEach(function (p) {
      var v = f[p.k];
      if (v == null || v === "") { out[p.k] = p.def; return; }
      var n = Number(v);
      if (!isFinite(n)) { out[p.k] = p.def; avisos.push(p.rotulo + ": valor inválido, ficou o padrão."); return; }
      var c = clamp(n, p.min, p.max);
      if (c !== n) avisos.push(p.rotulo + ": " + n + " fora da faixa (" + p.min + " a " + p.max + "), ficou " + c + ".");
      out[p.k] = p.passo === 1 && p.un === "" ? Math.round(c) : c;
    });
    return { ok: true, forma: out, avisos: avisos, tipo: T };
  }
  /* o que gravar na op: só os parâmetros conhecidos (a nuvem recusa lista dentro de lista — aqui é objeto plano) */
  function paraOp(forma) {
    var n = normalizar(forma); if (!n.ok) return null;
    var o = { tipo: n.forma.tipo };
    n.tipo.params.forEach(function (p) { if (n.forma[p.k] != null) o[p.k] = r6(n.forma[p.k]); });
    TEXTO.forEach(function (k) { if (forma && typeof forma[k] === "string" && forma[k].length && forma[k].length <= 80) o[k] = forma[k]; });
    if (forma && (forma.estrutura === 0 || forma.estrutura === 1)) o.estrutura = forma.estrutura;
    return o;
  }
  /* campos de TEXTO da forma: os perfis escolhidos para a estrutura (nome do catálogo de perfis) */
  var TEXTO = ["perfilTerca", "perfilBanzo", "perfilDiagonal"];
  function valida(forma) {
    if (!forma || typeof forma !== "object" || Array.isArray(forma) || !tipo(forma.tipo)) return false;
    for (var k in forma) if (Object.prototype.hasOwnProperty.call(forma, k) && k !== "tipo") {
      var v = forma[k];
      if (TEXTO.indexOf(k) >= 0) { if (v !== null && !(typeof v === "string" && v.length <= 80)) return false; continue; }
      if (v !== null && !fin(v)) return false;
    }
    return true;
  }

  /* ------------------------------------------------------------ PERFIS (cadeias)
     u = ao longo do vão (0 = um apoio, vao = o outro), y = altura a partir da cota de apoio. */
  function arcoPts(cx, cy, R, a0, a1, passoM) {
    var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * R / (passoM || 0.12))), out = [];
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; out.push({ u: cx + R * Math.cos(a), y: cy + R * Math.sin(a) }); }
    return out;
  }
  function juntar(a, b) { if (!a.length) return b.slice(); var l = a[a.length - 1], f = b[0]; return a.concat(Math.abs(l.u - f.u) < 1e-9 && Math.abs(l.y - f.y) < 1e-9 ? b.slice(1) : b); }
  function espelhar(c, vao) { return c.slice().reverse().map(function (q) { return { u: vao - q.u, y: q.y }; }); }

  function cadeias(forma) {
    var n = normalizar(forma); if (!n.ok) return { ok: false, avisos: n.avisos };
    var f = n.forma, av = n.avisos.slice(), C = [], vao = f.vao, b = f.beiral || 0, i;
    if (f.tipo === "arco" || f.tipo === "abobada") {
      var fl = f.tipo === "abobada" ? vao * f.flechaPct / 100 : Math.min(f.flecha, vao / 2);
      if (f.tipo === "arco" && f.flecha > vao / 2) av.push("Flecha maior que meio vão: limitada a meio círculo (" + (vao / 2) + " m).");
      var R = (fl * fl + vao * vao / 4) / (2 * fl), cy = fl - R, aP = Math.atan2(0 - cy, 0 - vao / 2), aQ = Math.atan2(0 - cy, vao - vao / 2);
      var arc = arcoPts(vao / 2, cy, R, aP, aQ, 0.12);
      if (b > 0 && f.tipo === "arco") {   /* o beiral continua a TANGENTE do arco no pé */
        /* o arco anda de aP para aQ (ângulo DECRESCENTE); para trás, a tangente unitária é (−sen a, cos a): para fora e para baixo */
        var pe = { u: arc[0].u - b * Math.sin(aP), y: arc[0].y + b * Math.cos(aP) };
        arc.unshift(pe); arc.push({ u: vao - pe.u, y: pe.y });
      }
      C.push(arc); f.flechaEf = fl; f.raioEf = R;
    } else if (f.tipo === "calandrado") {
      var s = f.inclinacao / 100, Rr = f.raio, k = Math.sqrt(1 + s * s);
      /* a face externa da perna fica a `beiral` do apoio (u = −beiral). Centro da curva: (−b + R, cyc), tangente à perna
         vertical e à reta do telhado y = s·u (abaixo dela a distância R). */
      var cxc = -b + Rr, cyc = s * cxc - Rr * k;
      var aT = Math.atan2(1, -s);   /* direção do centro para o ponto de tangência na reta: normal (−s, 1)/k */
      var tU = cxc + Rr * (-s / k), tY = cyc + Rr * (1 / k);
      if (tU > 0) av.push("Raio grande para o beiral: a curva começa dentro do apoio.");
      var curva = arcoPts(cxc, cyc, Rr, Math.PI, aT, 0.04);   /* de 180° (ponto da perna) até a tangência */
      var esq = [];
      if (f.perna > 0) esq.push({ u: -b, y: cyc - f.perna });
      esq = juntar(esq, curva);
      esq = juntar(esq, [{ u: tU, y: tY }, { u: vao / 2, y: s * vao / 2 }]);
      C.push(juntar(esq, espelhar(esq, vao)));
      f.raioEf = Rr;
    } else if (f.tipo === "lanternim") {
      var s2 = f.inclinacao / 100, uL = vao / 2 - f.larguraLanternim / 2, yB = s2 * uL;
      if (uL <= 0.2) { av.push("Abertura do lanternim maior que o vão."); return { ok: false, avisos: av }; }
      var esq2 = [{ u: -b, y: -s2 * b }, { u: uL, y: yB }];
      C.push(esq2); C.push(espelhar(esq2, vao));
      var yTop = yB + f.alturaAbertura + s2 * f.larguraLanternim / 2, uE = uL - f.balancoLanternim;
      C.push([{ u: uE, y: yTop - s2 * (vao / 2 - uE) }, { u: vao / 2, y: yTop }, { u: vao - uE, y: yTop - s2 * (vao / 2 - uE) }]);
    } else if (f.tipo === "shed") {
      var nD = f.dentes, p = vao / nD, h = f.alturaDente, fc = f.curvatura || 0;
      for (i = 0; i < nD; i++) {
        var u0 = i * p, u1 = (i + 1) * p, dente;
        if (fc > 1e-6) {   /* arco pela corda (u0,0)→(u1,h) com flecha fc para cima */
          var cxm = (u0 + u1) / 2, cym = h / 2, Lc = Math.sqrt(p * p + h * h), Rd = (fc * fc + Lc * Lc / 4) / (2 * fc);
          var nx = -h / Lc, ny = p / Lc, ccx = cxm - nx * (Rd - fc), ccy = cym - ny * (Rd - fc);
          f.raioEf = f.raioEf ? Math.min(f.raioEf, Rd) : Rd;
          dente = arcoPts(ccx, ccy, Rd, Math.atan2(0 - ccy, u0 - ccx), Math.atan2(h - ccy, u1 - ccx), 0.12);
          if (dente[0].u > dente[dente.length - 1].u) dente.reverse();
        } else dente = [{ u: u0, y: 0 }, { u: u1, y: h }];
        if (i === 0 && b > 0) dente = juntar([{ u: -b, y: -b * h / p }], dente);
        C.push(dente);
      }
    } else if (f.tipo === "borboleta") {
      var s3 = f.inclinacao / 100;
      C.push([{ u: -b, y: s3 * (vao / 2 + b) }, { u: vao / 2, y: 0 }, { u: vao + b, y: s3 * (vao / 2 + b) }]);
    } else if (f.tipo === "mansarda") {
      var s1 = f.inclinacaoInferior / 100, su = f.inclinacao / 100, w1 = Math.min(f.larguraInferior, vao / 2 - 0.1), yq = s1 * w1;
      var esq3 = [{ u: -b, y: -s1 * b }, { u: w1, y: yq }, { u: vao / 2, y: yq + su * (vao / 2 - w1) }];
      C.push(juntar(esq3, espelhar(esq3, vao)));
    } else if (f.tipo === "ondulado") {
      var nO = f.ondas, A = f.amplitude, pts = [], N = Math.max(24, nO * 24);
      if (b > 0) pts.push({ u: -b, y: 0 });
      for (i = 0; i <= N; i++) { var uu = vao * i / N; pts.push({ u: uu, y: A * (1 - Math.cos(2 * Math.PI * nO * uu / vao)) / 2 }); }
      if (b > 0) pts.push({ u: vao + b, y: 0 });
      C.push(pts); av.push("Cada vale da onda é uma calha: confira o escoamento no sentido do comprimento.");
      /* y = A(1 − cos kx)/2 → y'' = A·k²/2 na crista e no vale: raio mínimo = 2 / (A·k²) */
      var kO = 2 * Math.PI * nO / vao; f.raioEf = A > 0 ? 2 / (A * kO * kO) : null;
    } else return { ok: false, avisos: av.concat(["Esta forma é de revolução: use revolucao()."]) };
    var temV = C.some(function (c) { for (var j = 0; j + 1 < c.length; j++) if (Math.abs(c[j + 1].u - c[j].u) < 1e-6) return true; return false; });
    return { ok: true, cadeias: C.map(function (c) { return c.map(function (q) { return { u: r6(q.u), y: r6(q.y) }; }); }), verticais: temV, avisos: av, forma: f };
  }

  /* cúpula: calota esférica; cone. aneis do pé (r = raio) ao topo (r = 0) */
  function revolucao(forma) {
    var n = normalizar(forma); if (!n.ok) return { ok: false, avisos: n.avisos };
    var f = n.forma, av = n.avisos.slice(), Rb = f.raio, h = f.altura, aneis = [], i;
    if (f.tipo === "cupula") {
      if (h > Rb) { av.push("Altura maior que o raio: limitada a meia esfera."); h = Rb; }
      var Rs = (Rb * Rb + h * h) / (2 * h), y0 = h - Rs, a0 = Math.asin(clamp(Rb / Rs, -1, 1)), nA = Math.max(4, Math.ceil(a0 * Rs / 0.35));
      for (i = 0; i <= nA; i++) { var a = a0 * (1 - i / nA); aneis.push({ r: r6(Rs * Math.sin(a)), y: r6(y0 + Rs * Math.cos(a)) }); }
      f.raioEsfera = Rs;
    } else if (f.tipo === "conico") {
      var nC = Math.max(2, Math.ceil(Math.sqrt(Rb * Rb + h * h) / 0.6));
      for (i = 0; i <= nC; i++) aneis.push({ r: r6(Rb * (1 - i / nC)), y: r6(h * i / nC) });
    } else return { ok: false, avisos: av.concat(["Esta forma é de perfil: use cadeias()."]) };
    return { ok: true, aneis: aneis, gomos: f.gomos, avisos: av, forma: f };
  }
  function eRevolucao(forma) { var T = tipo(forma && forma.tipo); return !!(T && T.grupo === "revolucao"); }

  /* ------------------------------------------------------------ COORDENADAS DO TELHADO
     extrusão: P(u, w) = origem + U·u + W·w; y = cotaApoio + y(u). Revolução: centro = origem. */
  function base(t) {
    var o = t && t.origem || {}, ang = num(t && t.ang, 0) * Math.PI / 180;
    return { ox: num(o.x, 0), oz: num(o.z, 0), U: [Math.cos(ang), Math.sin(ang)], W: [-Math.sin(ang), Math.cos(ang)],
             y0: num(t && t.cotaApoio, 0), w0: num(t && t.inicio, 0), w1: num(t && t.fim, 0) };
  }
  function pXYZ(B, u, y, w) { return [B.ox + B.U[0] * u + B.W[0] * w, B.y0 + y, B.oz + B.U[1] * u + B.W[1] * w]; }

  /* as FACETAS planas da cúpula/cone (para as águas da planta, a área e o corte): anel × gomo */
  function facetas(t) {
    var rv = revolucao(t.forma); if (!rv.ok) return [];
    var B = base(t), m = rv.gomos, out = [], A = rv.aneis;
    for (var i = 0; i + 1 < A.length; i++) for (var j = 0; j < m; j++) {
      var a0 = 2 * Math.PI * j / m, a1 = 2 * Math.PI * (j + 1) / m;
      var P = function (an, a) { return { x: r6(B.ox + an.r * Math.cos(a)), y: r6(B.y0 + an.y), z: r6(B.oz + an.r * Math.sin(a)) }; };
      var q = [P(A[i], a0), P(A[i], a1), P(A[i + 1], a1)];
      if (A[i + 1].r > 1e-6) q.push(P(A[i + 1], a0));
      out.push({ pts: q });
    }
    return out;
  }

  /* comprimento da cadeia e a área desenvolvida da telha (inclui a perna vertical — a planta não a vê) */
  function comprimentoCadeia(c) { var L = 0; for (var i = 0; i + 1 < c.length; i++) L += Math.sqrt(Math.pow(c[i + 1].u - c[i].u, 2) + Math.pow(c[i + 1].y - c[i].y, 2)); return L; }
  function areaDesenvolvida(t) {
    if (!t || !t.forma) return 0;
    if (eRevolucao(t.forma)) {
      var rv = revolucao(t.forma), A = 0, m = rv.gomos;
      if (!rv.ok) return 0;
      for (var i = 0; i + 1 < rv.aneis.length; i++) {   /* tronco de cone entre anéis, na poligonal de m lados (o que se modela) */
        var a = rv.aneis[i], b = rv.aneis[i + 1], s = Math.sin(Math.PI / m), l = Math.sqrt(Math.pow(a.r - b.r, 2) * Math.pow(Math.cos(Math.PI / m), 2) + Math.pow(a.y - b.y, 2));
        A += m * (a.r + b.r) * s * l;
      }
      return A;
    }
    var cd = cadeias(t.forma); if (!cd.ok) return 0;
    var L = num(t.fim, 0) - num(t.inicio, 0), S = 0;
    cd.cadeias.forEach(function (c) { S += comprimentoCadeia(c); });
    return S * L;
  }

  /* ------------------------------------------------------------ A ONDA DA TELHA
     A telha calandrada/trapezoidal tem as nervuras SEGUINDO a curva: a onda corre no sentido do comprimento (w)
     nas formas de perfil e ao longo do anel nas de revolução. perfil {passo, altura} vem do catálogo (BimTelhado.telha). */
  function ondaDe(tel) {
    var pf = tel && tel.perfil, forma = tel && tel.forma || (tel && /fibro/.test(String(tel.familia)) ? "ondulada" : "trapezoidal");
    var passo = pf && fin(pf.passo) && pf.passo > 0.02 ? pf.passo : 0.25, alt = pf && fin(pf.altura) ? pf.altura : 0.04;
    if (forma === "plana") alt = 0;
    return function (s) {
      var x = ((s % passo) + passo) % passo / passo;
      if (forma === "ondulada" || forma === "romana" || forma === "capa-canal") return alt * 0.5 * (1 - Math.cos(2 * Math.PI * x));
      /* trapezoidal: crista 20 %, rampas 15 % cada, vale 50 % */
      if (x < 0.5) return 0; if (x < 0.65) return alt * (x - 0.5) / 0.15; if (x < 0.85) return alt; return alt * (1 - (x - 0.85) / 0.15);
    };
  }

  /* ------------------------------------------------------------ CORES (paleta da telha)
     RAL Classic → sRGB pela tabela oficial de equivalência (valores RGB da RAL gGmbH, os mesmos publicados em
     ral-farben.de). "hexDeRal": a cor é a do RAL, não a amostra do fabricante (a tela avisa: confira no mostruário). */
  var RAL = { "RAL 1015": "#E6D2B5", "RAL 1013": "#E3D9C6", "RAL 3000": "#AF2B1E", "RAL 3009": "#642424", "RAL 3011": "#781F19", "RAL 5010": "#0E294B",
              "RAL 5012": "#3B83BD", "RAL 6005": "#2F4538", "RAL 6029": "#20603D", "RAL 7016": "#293133", "RAL 7035": "#D7D7D7", "RAL 7040": "#9DA1AA",
              "RAL 8017": "#45322E", "RAL 8004": "#8F4E35", "RAL 9002": "#E7EBDA", "RAL 9003": "#F4F4F4", "RAL 9006": "#A5A5A5", "RAL 9010": "#FFFFFF", "RAL 1021": "#F3DA0B" };
  var CORES = {
    metalica: [
      { id: "galvalume", nome: "Galvalume natural (sem pintura)", hex: "#B9BEC2", textura: "aluminio_escovado", obs: "aço sem pintura — tom de referência" },
      { id: "ral9003", nome: "Branco sinal", ral: "RAL 9003" }, { id: "ral9002", nome: "Branco acinzentado", ral: "RAL 9002" },
      { id: "ral7035", nome: "Cinza claro", ral: "RAL 7035" }, { id: "ral9006", nome: "Alumínio branco (prata)", ral: "RAL 9006" },
      { id: "ral7016", nome: "Cinza antracite", ral: "RAL 7016" }, { id: "ral1015", nome: "Marfim claro (bege)", ral: "RAL 1015" },
      { id: "ral3000", nome: "Vermelho fogo", ral: "RAL 3000" }, { id: "ral3009", nome: "Vermelho óxido (cerâmica)", ral: "RAL 3009" },
      { id: "ral8017", nome: "Marrom chocolate", ral: "RAL 8017" }, { id: "ral8004", nome: "Marrom cobre (terracota)", ral: "RAL 8004" },
      { id: "ral5010", nome: "Azul genciana", ral: "RAL 5010" }, { id: "ral5012", nome: "Azul claro", ral: "RAL 5012" },
      { id: "ral6005", nome: "Verde musgo", ral: "RAL 6005" }, { id: "ral6029", nome: "Verde menta", ral: "RAL 6029" }
    ],
    ceramica: [
      { id: "natural", nome: "Natural (terracota)", hex: "#B5643C", obs: "cerâmica sem esmalte — tom de referência" },
      { id: "resinada-vermelha", nome: "Resinada vermelha", hex: "#9A3B26", obs: "tom de referência" },
      { id: "esmaltada-grafite", nome: "Esmaltada grafite", hex: "#3B3B3D", obs: "tom de referência" },
      { id: "esmaltada-marrom", nome: "Esmaltada marrom", hex: "#5A3A2A", obs: "tom de referência" },
      { id: "esmaltada-branca", nome: "Esmaltada branca", hex: "#EDEBE6", obs: "tom de referência" },
      { id: "mesclada", nome: "Mesclada (envelhecida)", hex: "#8E5A3E", obs: "tom de referência" }
    ],
    concreto: [
      { id: "cinza", nome: "Cinza natural", hex: "#8A8D8F", obs: "tom de referência" }, { id: "grafite", nome: "Grafite", hex: "#3E4144", obs: "tom de referência" },
      { id: "vermelha", nome: "Vermelha", hex: "#8C3A2B", obs: "tom de referência" }, { id: "marrom", nome: "Marrom café", hex: "#4E3527", obs: "tom de referência" },
      { id: "areia", nome: "Areia", hex: "#C7B595", obs: "tom de referência" }, { id: "verde", nome: "Verde", hex: "#4B5E45", obs: "tom de referência" }
    ],
    fibrocimento: [
      { id: "natural", nome: "Natural (cimento)", hex: "#B9BCBE", obs: "tom de referência" }, { id: "pintada-branca", nome: "Pintada branca", ral: "RAL 9010" },
      { id: "pintada-ceramica", nome: "Pintada cerâmica", ral: "RAL 8004" }
    ],
    outros: [
      { id: "policarbonato-cristal", nome: "Policarbonato cristal", hex: "#DDEBF2", transparencia: 0.55, obs: "translúcido" },
      { id: "policarbonato-bronze", nome: "Policarbonato bronze", hex: "#8C6A4E", transparencia: 0.45, obs: "translúcido" },
      { id: "fibra-translucida", nome: "Fibra de vidro translúcida", hex: "#E8E2C8", transparencia: 0.45, obs: "translúcido" }
    ]
  };
  function hexDe(c) { if (!c) return null; if (c.hex) return String(c.hex).toUpperCase(); if (c.ral && RAL[c.ral]) return RAL[c.ral]; return null; }
  function grupoCorDaTelha(tel) {
    var fam = String(tel && tel.familia || "").toLowerCase();
    if (/ceram/.test(fam)) return "ceramica"; if (/concret/.test(fam)) return "concreto"; if (/fibro/.test(fam)) return "fibrocimento";
    if (/policarb|fibra|pvc|vidro/.test(fam)) return "outros";
    if (/shingle|ecolog/.test(fam)) return "concreto";   /* tons de cobertura asfáltica/fibra: os da paleta de concreto */
    return "metalica";
  }
  /* a paleta da telha: a do grupo + as cores que o catálogo do fabricante traz (BimTelhado.telha(id).cores, se houver) */
  function paleta(tel) {
    var fab = [], g = grupoCorDaTelha(tel), l = arr(CORES[g]).map(function (c) { var o = {}; for (var k in c) o[k] = c[k]; o.hex = hexDe(c); o.hexDeRal = !c.hex && !!c.ral; return o; });
    arr(tel && tel.cores).forEach(function (c) { var h = hexDe(c); if (h) fab.push({ id: "fab-" + (c.codigo || c.ral || c.nome), nome: (c.nome || c.ral) + (c.nome && c.ral ? " " + c.ral : "") + " (" + String(tel.fabricante || "fabricante").replace(/\s*\(.*\)\s*$/, "") + ")" + (c.aproximado ? " — tom aproximado" : ""), hex: h, ral: c.ral || null, codigo: c.codigo || null,
                                                                  hexDeRal: !!c.hexDeRal || (!c.hex && !!c.ral), aproximado: !!c.aproximado, transparencia: fin(c.transparencia) ? c.transparencia : undefined }); });
    return fab.concat(l);   /* as do FABRICANTE primeiro, na ordem do catálogo; depois a paleta genérica do grupo */
  }
  /* a op guarda { hex, nome, ral?, codigo? }: cor livre (hex) também vale */
  function corValida(c) { return !!(c && typeof c === "object" && !Array.isArray(c) && /^#[0-9A-Fa-f]{6}$/.test(String(c.hex || ""))); }
  function rgbDe(hex) { var h = String(hex).replace("#", ""); return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255].map(function (v) { return Math.round(v * 1000) / 1000; }); }

  /* ------------------------------------------------------------ A CURVA × A TELHA DO CATÁLOGO
     O menor raio de curvatura da forma (onde a chapa dobra mais) e a conferência contra o raio mínimo de calandragem /
     multidobra / arco da telha escolhida (BimTelhado.telha(tipoId).raioMinM, do catálogo do fabricante). */
  var CURVAS = { arco: 1, abobada: 1, calandrado: 1, ondulado: 1, cupula: 1 };
  function curvatura(forma) {
    if (!forma) return null;
    if (eRevolucao(forma)) { var rv = revolucao(forma); return rv.ok && rv.forma.raioEsfera ? { raioM: r6(rv.forma.raioEsfera), onde: "raio da esfera da cúpula" } : null; }
    var cd = cadeias(forma); if (!cd.ok || !fin(cd.forma.raioEf)) return null;
    var onde = { arco: "raio do arco", abobada: "raio da abóbada", calandrado: "raio da curva do beiral", shed: "raio do dente curvo", ondulado: "raio na crista da onda" }[forma.tipo] || "raio da curva";
    return { raioM: r6(cd.forma.raioEf), onde: onde };
  }
  /* telhas em PLACA (chapa longa) que só seguem curva quando o fabricante as calandra/dobra; telha miúda (cerâmica, concreto,
     shingle, ardósia) é assentada sobre a base curva peça a peça e não entra nesta conferência */
  var FAM_PLACA = /metal|fibro|sanduich|pvc|fibra|ecolog|policarb/;
  function compatTelha(t) {
    var av = [], f = t && t.forma; if (!f) return av;
    var BT = dep("BimTelhado", "./bimtelhado.js"), tel = null;
    try { tel = BT && BT.telha ? BT.telha(t.tipoId) : null; } catch (e) { tel = null; }
    if (!tel) return av;
    var cv = curvatura(f), curvo = !!CURVAS[f.tipo] || (f.tipo === "shed" && num(f.curvatura, 0) > 0);
    var nomeT = (tel.produto || "a telha") + (tel.fabricante ? " (" + tel.fabricante + ")" : "");
    if (curvo && FAM_PLACA.test(String(tel.familia || "")) && !tel.curvavel)
      av.push("A telha " + nomeT + " é reta: não segue curva. Para esta forma escolha uma telha calandrada, multidobra, autoportante ou policarbonato (grupos da lista Tipo).");
    if (curvo && cv && tel.curvavel) {
      var rMin = BT.raioMinDaTelha ? BT.raioMinDaTelha(t.tipoId, tel.espessuraMm) : (fin(tel.raioMinM) ? tel.raioMinM : null);
      if (fin(rMin)) {
        if (cv.raioM < rMin - 1e-9) av.push("Curva apertada demais para a telha: " + cv.onde + " " + cv.raioM.toFixed(2).replace(".", ",") + " m < raio mínimo " + rMin.toFixed(2).replace(".", ",") + " m de " + nomeT + " (" + (tel.raioFonte || "catálogo") + "). Aumente o raio (vão/flecha) ou troque a telha.");
      } else av.push("Raio mínimo de curvatura de " + nomeT + " não verificado no catálogo: confira com o fabricante (" + cv.onde + " = " + cv.raioM.toFixed(2).replace(".", ",") + " m).");
    }
    if (tel.autoportante) {
      var vaoF = num(f.vao, null);
      if (!(f.tipo === "arco" || f.tipo === "abobada")) av.push("Telha autoportante: o sistema modela o vão em ARCO (forma Arco ou Abóbada). Nesta forma ela vira telha comum sobre terças.");
      else if (fin(tel.vaoMaxEntreApoios) && fin(vaoF) && vaoF > tel.vaoMaxEntreApoios + 1e-9) av.push("Vão " + vaoF + " m maior que o vão máximo em arco de " + nomeT + " (" + tel.vaoMaxEntreApoios + " m na espessura " + tel.espessuraMm + " mm — " + tel.vaoFonte + ").");
    }
    return av;
  }
  function autoportanteEmArco(t, tel) { return !!(tel && tel.autoportante && t && t.forma && (t.forma.tipo === "arco" || t.forma.tipo === "abobada")); }

  /* ------------------------------------------------------------ ESTRUTURA QUE SEGUE A CURVA
     Formas de perfil: em cada posição de treliça (de `inicio` a `fim`, no máximo `espPortico`), uma TRELIÇA DE BANZOS
     PARALELOS que acompanha a cadeia (o banzo de cima fica sob as terças; o de baixo, `alturaTrelica` abaixo, na normal
     da curva) com montante em cada nó e diagonal alternada (Warren). As TERÇAS correm no comprimento, espaçadas no
     arco por no máximo o vão da telha (catálogo) ou `espTerca`. Cada cadeia é uma treliça própria; na abertura do
     lanternim/shed, um MONTANTE liga a ponta de uma cadeia à de baixo.
     Revolução: uma NERVURA treliçada em cada gomo (meridiano) e ANÉIS de terça nos anéis da malha; anel de compressão no topo.
     Perfis padrão (parâmetros perfilTerca / perfilBanzo / perfilDiagonal na forma; trocáveis): tirados do catálogo de
     perfis do sistema. ⚠ Pré-lançamento: o cálculo é do módulo Metálica. */
  var LIM_BARRAS = 20000;
  var PERFIS_PADRAO = { terca: "Ue 150 x 60 x 20 x 2,28", banzo: "Ue 100 x 50 x 17 x 2,28", diagonal: "TQ 50 x 50 x 2 Tuper" };
  function infoPerfil(nome) {
    var P = dep("PerfisAco", "./perfisaco.js"), o = null;
    try { o = P && P.obter ? P.obter(nome) : null; } catch (e) { o = null; }
    if (!o) return { nome: nome, kgm: null, bw: 0.1, bh: 0.05, fonte: null };
    var h = num(o.bw, num(o.h, num(o.d, num(o.b, 100)))) / 1000, b = num(o.bf, num(o.b, num(o.a, 50))) / 1000;
    return { nome: o.nome, kgm: fin(o.massa) ? o.massa : null, bh: h, bw: b, fonte: o.fonte || null };
  }
  function normal2(c, i) {   /* normal "para fora" (para cima) da cadeia no ponto i, no plano (u, y) */
    var a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], du = b.u - a.u, dy = b.y - a.y, L = Math.sqrt(du * du + dy * dy) || 1;
    var nu = -dy / L, ny = du / L;
    if (ny < 0 || (Math.abs(ny) < 1e-9 && nu < 0)) { nu = -nu; ny = -ny; }   /* trecho vertical: a normal aponta para fora do vão */
    return [nu, ny];
  }
  /* pontos ao longo da cadeia, igualmente espaçados no ARCO, com no máximo `passo` entre eles (inclui as pontas) */
  function pontosNoArco(c, passo) {
    var L = comprimentoCadeia(c), n = Math.max(1, Math.ceil(L / passo - 1e-9)), out = [], acc = 0, j = 0;
    var seg = []; for (var i = 0; i + 1 < c.length; i++) seg.push(Math.sqrt(Math.pow(c[i + 1].u - c[i].u, 2) + Math.pow(c[i + 1].y - c[i].y, 2)));
    for (var k = 0; k <= n; k++) {
      var s = L * k / n;
      while (j < seg.length - 1 && acc + seg[j] < s - 1e-12) { acc += seg[j]; j++; }
      var t = seg[j] > 0 ? clamp((s - acc) / seg[j], 0, 1) : 0, a = c[j], b = c[j + 1] || c[j];
      var q = { u: a.u + (b.u - a.u) * t, y: a.y + (b.y - a.y) * t };
      var nn = normal2(c, t < 0.5 ? j : j + 1); q.nu = nn[0]; q.ny = nn[1]; out.push(q);
    }
    return out;
  }
  function vaoTelha(t, f) {
    var BT = dep("BimTelhado", "./bimtelhado.js"), tel = null;
    try { tel = BT && BT.telha ? BT.telha(t.tipoId) : null; } catch (e) { tel = null; }
    var v = tel && fin(tel.vaoMaxEntreApoios) ? tel.vaoMaxEntreApoios : 1.5;
    if (fin(f.espTerca) && f.espTerca > 0) v = Math.min(v, f.espTerca);
    return { vao: v, fonte: tel && fin(tel.vaoMaxEntreApoios) ? (tel.vaoFonte || "catálogo da telha") : "1,50 m (telha sem vão no catálogo — valor de partida, confira)", tel: tel };
  }

  function estrutura(t) {
    if (!t || !t.forma) return { ok: false, membros: [] };
    var nf = normalizar(t.forma); if (!nf.ok) return { ok: false, membros: [], avisos: nf.avisos };
    var f = nf.forma, B = base(t), M = [], av = [], vt = vaoTelha(t, f), espTel = 0.06;
    var pT = infoPerfil(t.forma.perfilTerca || PERFIS_PADRAO.terca), pB = infoPerfil(t.forma.perfilBanzo || PERFIS_PADRAO.banzo), pD = infoPerfil(t.forma.perfilDiagonal || PERFIS_PADRAO.diagonal);
    var hT = pT.bh, H = f.alturaTrelica;
    function add(grupo, rot, a, b, perf, up) { M.push({ grupo: grupo, rotulo: rot, a: a, b: b, perfil: perf.nome, kgm: perf.kgm, bw: perf.bw, bh: perf.bh, up: up || [0, 1, 0] }); }
    if (!eRevolucao(f)) {
      var cd = cadeias(f); if (!cd.ok) return { ok: false, membros: [], avisos: cd.avisos };
      var L = B.w1 - B.w0, nP = Math.max(1, Math.ceil(L / f.espPortico - 1e-9)), ws = [];
      /* ⚠ TETO DE BARRAS (revisão 17/12): comprimento de 20 km ou terça a 0,4 m num galpão de 200 m geravam centenas de milhares de
         barras e travavam a tela. Estimativa ANTES de montar: nós por cadeia × (4 barras por treliça + a terça). Acima do teto, a
         estrutura não é montada e o aviso diz por quê (a telha continua). Um galpão real de 40 × 100 m dá ~2.500 barras. */
      var nEst = 0; cd.cadeias.forEach(function (c) { nEst += (Math.ceil(comprimentoCadeia(c) / vt.vao) + 1) * ((nP + 1) * 4 + 1); });
      if (nEst > LIM_BARRAS) return { ok: false, membros: [], avisos: ["Estrutura não desenhada: daria cerca de " + nEst + " barras (teto " + LIM_BARRAS + "). Divida o telhado em trechos ou aumente o espaçamento de pórticos/terças."] };
      for (var k = 0; k <= nP; k++) ws.push(B.w0 + L * k / nP);
      /* ⚠ AUTOPORTANTE em arco: a própria telha vence o vão — sem terça nem treliça. Ficam as VIGAS DE APOIO nas duas
         bordas (recebem o empuxo do arco) e os TIRANTES entre elas a cada espaçamento de pórtico (o manual da Telaport
         manda tirante e contraventamento). */
      if (autoportanteEmArco(t, vt.tel)) {
        cd.cadeias.forEach(function (c) {
          var p0 = c[0], p1 = c[c.length - 1], yv = function (q) { return q.y - espTel - pB.bh / 2; };
          add("apoio", "Viga de apoio do arco (lado 1)", pXYZ(B, p0.u, yv(p0), B.w0), pXYZ(B, p0.u, yv(p0), B.w1), pB);
          add("apoio", "Viga de apoio do arco (lado 2)", pXYZ(B, p1.u, yv(p1), B.w0), pXYZ(B, p1.u, yv(p1), B.w1), pB);
          ws.forEach(function (w, iw) { add("tirante", "Tirante " + (iw + 1), pXYZ(B, p0.u, yv(p0), w), pXYZ(B, p1.u, yv(p1), w), pD, [B.W[0], 0, B.W[1]]); });
        });
        av.push("Telha autoportante: sem terças nem treliças — vigas de apoio nas bordas e tirantes a cada " + f.espPortico + " m (empuxo do arco).");
      } else
      cd.cadeias.forEach(function (c, ic) {
        var nos = pontosNoArco(c, vt.vao);
        /* TERÇAS: sob a telha, centro a (espTel + hT/2) da face de cima da telha, na normal */
        nos.forEach(function (q, iq) {
          var d = espTel + hT / 2, uu = q.u - q.nu * d, yy = q.y - q.ny * d, up = [B.U[0] * q.nu, q.ny, B.U[1] * q.nu];
          add("terca", "Terça " + (ic + 1) + "." + (iq + 1), pXYZ(B, uu, yy, B.w0), pXYZ(B, uu, yy, B.w1), pT, up);
        });
        /* TRELIÇA em cada posição: banzo de cima sob as terças, banzo de baixo a H na normal */
        ws.forEach(function (w, iw) {
          var sup = [], inf = [];
          nos.forEach(function (q) {
            var d1 = espTel + hT, d2 = d1 + H;
            sup.push(pXYZ(B, q.u - q.nu * d1, q.y - q.ny * d1, w)); inf.push(pXYZ(B, q.u - q.nu * d2, q.y - q.ny * d2, w));
          });
          var upT = [B.W[0], 0, B.W[1]], rt = "Treliça " + (iw + 1) + (cd.cadeias.length > 1 ? " · trecho " + (ic + 1) : "");
          for (var i = 0; i + 1 < sup.length; i++) { add("banzoSup", rt + " — banzo superior", sup[i], sup[i + 1], pB, upT); add("banzoInf", rt + " — banzo inferior", inf[i], inf[i + 1], pB, upT); }
          for (var j = 0; j < sup.length; j++) add("montante", rt + " — montante", inf[j], sup[j], pD, upT);
          for (var m = 0; m + 1 < sup.length; m++) add("diagonal", rt + " — diagonal", m % 2 === 0 ? inf[m] : sup[m], m % 2 === 0 ? sup[m + 1] : inf[m + 1], pD, upT);
        });
      });
      /* abertura entre cadeias (lanternim, shed): montante ligando a ponta de cima da cadeia de baixo à ponta da de cima */
      if (cd.cadeias.length > 1) {
        /* ⚠ no lanternim o montante sai só pelo laço próprio abaixo: com aba (balanço) 0 as pontas coincidem e o laço genérico
           lançava a MESMA barra de novo (kg em dobro — revisão 17/12) */
        var ends = cd.cadeias.map(function (c) { return [c[0], c[c.length - 1]]; });
        ws.forEach(function (w) {
          for (var a = 0; a < ends.length; a++) for (var b2 = 0; b2 < ends.length; b2++) {
            if (a === b2 || f.tipo === "lanternim") continue;
            ends[a].forEach(function (pa) { ends[b2].forEach(function (pb) {
              if (Math.abs(pa.u - pb.u) < 0.05 && pb.y > pa.y + 0.05) add("montante", "Montante da abertura", pXYZ(B, pa.u, pa.y - espTel - hT, w), pXYZ(B, pb.u, pb.y - espTel - hT, w), pB, [B.W[0], 0, B.W[1]]);
            }); });
          }
          /* lanternim: o pé da aba fica atrás da abertura — montante do topo da cadeia de baixo até a aba de cima */
          if (f.tipo === "lanternim" && cd.cadeias.length === 3) {
            var lo = cd.cadeias[0][cd.cadeias[0].length - 1], tp = cd.cadeias[2], ylan = tp[1].y - f.inclinacao / 100 * (tp[1].u - lo.u);
            var lo2 = cd.cadeias[1][0];
            add("montante", "Montante do lanternim", pXYZ(B, lo.u, lo.y - espTel - hT, w), pXYZ(B, lo.u, ylan - espTel - hT, w), pB, [B.W[0], 0, B.W[1]]);
            add("montante", "Montante do lanternim", pXYZ(B, lo2.u, lo2.y - espTel - hT, w), pXYZ(B, lo2.u, ylan - espTel - hT, w), pB, [B.W[0], 0, B.W[1]]);
          }
        });
      }
    } else {
      var rv = revolucao(f); if (!rv.ok) return { ok: false, membros: [], avisos: rv.avisos };
      var A = rv.aneis, g = rv.gomos;
      /* a meridiana em (r, y) como cadeia para tirar a normal; nós a cada anel (a malha já respeita ~0,35/0,6 m) */
      var mer = A.map(function (q) { return { u: q.r, y: q.y }; }).reverse();   /* do topo (r=0) ao pé: u cresce */
      var nosM = mer.map(function (q, i) { var nn = normal2(mer, i); return { u: q.u, y: q.y, nu: nn[0], ny: nn[1] }; });
      /* anéis de terça: a cada vão da telha no arco (pelo menos o pé e o anel de compressão no topo) */
      var nosT = pontosNoArco(mer, vt.vao), nEstR = g * (nosM.length * 4 + nosT.length);
      if (nEstR > LIM_BARRAS) return { ok: false, membros: [], avisos: ["Estrutura não desenhada: daria cerca de " + nEstR + " barras (teto " + LIM_BARRAS + "). Reduza os gomos ou aumente o espaçamento das terças."] };
      function P3(r, y, a) { return [B.ox + r * Math.cos(a), B.y0 + y, B.oz + r * Math.sin(a)]; }
      for (var gi = 0; gi < g; gi++) {
        var a0 = 2 * Math.PI * gi / g, a1 = 2 * Math.PI * (gi + 1) / g, rg = "Nervura " + (gi + 1), upN = [-Math.sin(a0), 0, Math.cos(a0)];
        var sup2 = [], inf2 = [];
        nosM.forEach(function (q) {
          var d1 = espTel + hT, d2 = d1 + H, rs = Math.max(0, q.u - q.nu * d1), ri = Math.max(0, q.u - q.nu * d2);
          sup2.push(P3(rs, q.y - q.ny * d1, a0)); inf2.push(P3(ri, q.y - q.ny * d2, a0));
        });
        for (var i2 = 0; i2 + 1 < sup2.length; i2++) { add("banzoSup", rg + " — banzo superior", sup2[i2], sup2[i2 + 1], pB, upN); add("banzoInf", rg + " — banzo inferior", inf2[i2], inf2[i2 + 1], pB, upN); }
        for (var j2 = 0; j2 < sup2.length; j2++) add("montante", rg + " — montante", inf2[j2], sup2[j2], pD, upN);
        for (var m2 = 0; m2 + 1 < sup2.length; m2++) add("diagonal", rg + " — diagonal", m2 % 2 === 0 ? inf2[m2] : sup2[m2], m2 % 2 === 0 ? sup2[m2 + 1] : inf2[m2 + 1], pD, upN);
        nosT.forEach(function (q, iq) {
          var d = espTel + hT / 2, rr = q.u - q.nu * d, yy = q.y - q.ny * d;
          if (rr < 0.05) return;
          add("terca", (iq === 0 ? "Anel de compressão" : "Anel de terça " + iq) + " · gomo " + (gi + 1), P3(rr, yy, a0), P3(rr, yy, a1), pT, [Math.cos((a0 + a1) / 2) * q.nu, q.ny, Math.sin((a0 + a1) / 2) * q.nu]);
        });
      }
    }
    var kg = 0, porGrupo = {}, semPeso = 0;
    M.forEach(function (o) {
      var L = Math.sqrt(Math.pow(o.b[0] - o.a[0], 2) + Math.pow(o.b[1] - o.a[1], 2) + Math.pow(o.b[2] - o.a[2], 2)); o.comprimento = r6(L);
      var g2 = porGrupo[o.grupo] || (porGrupo[o.grupo] = { perfil: o.perfil, n: 0, m: 0, kg: 0, kgm: o.kgm });
      g2.n++; g2.m += L; if (fin(o.kgm)) { g2.kg += L * o.kgm; kg += L * o.kgm; } else semPeso++;
    });
    if (semPeso) av.push(semPeso + " peça(s) com perfil fora do catálogo: peso não somado.");
    av.push("Estrutura de PRÉ-LANÇAMENTO (perfis escolhidos nos parâmetros): o dimensionamento é do módulo Metálica.");
    return { ok: true, membros: M, kg: r6(kg), porGrupo: porGrupo, vaoTerca: vt.vao, vaoFonte: vt.fonte, avisos: av,
             perfis: { terca: pT.nome, banzo: pB.nome, diagonal: pD.nome } };
  }

  /* ------------------------------------------------------------ MALHA 3D
     A telha: superfície de uma face (o 3D desenha os dois lados) com a ONDA do catálogo na normal; acima de LIM_QUADS
     a onda sai (telha lisa) e o aviso diz isso — telhado enorme não trava a tela. */
  var LIM_QUADS = 90000;
  function tri(pos, a, b, c) { pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); }
  function quad(pos, a, b, c, d) { tri(pos, a, b, c); tri(pos, a, c, d); }
  function caixaMembro(pos, o) {
    var a = o.a, b = o.b, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]); if (!(L > 1e-6)) return;
    d = [d[0] / L, d[1] / L, d[2] / L];
    var up = o.up || [0, 1, 0], dotu = up[0] * d[0] + up[1] * d[1] + up[2] * d[2];
    var v = [up[0] - d[0] * dotu, up[1] - d[1] * dotu, up[2] - d[2] * dotu], lv = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    if (lv < 1e-6) { v = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; var dd = v[0] * d[0] + v[1] * d[1] + v[2] * d[2]; v = [v[0] - d[0] * dd, v[1] - d[1] * dd, v[2] - d[2] * dd]; lv = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); }
    v = [v[0] / lv, v[1] / lv, v[2] / lv];
    var w = [d[1] * v[2] - d[2] * v[1], d[2] * v[0] - d[0] * v[2], d[0] * v[1] - d[1] * v[0]], hh = (o.bh || 0.1) / 2, hw = (o.bw || 0.05) / 2;
    function P(p, sv, sw) { return [p[0] + v[0] * sv * hh + w[0] * sw * hw, p[1] + v[1] * sv * hh + w[1] * sw * hw, p[2] + v[2] * sv * hh + w[2] * sw * hw]; }
    var A = [P(a, -1, -1), P(a, 1, -1), P(a, 1, 1), P(a, -1, 1)], Bq = [P(b, -1, -1), P(b, 1, -1), P(b, 1, 1), P(b, -1, 1)];
    for (var i = 0; i < 4; i++) { var j = (i + 1) % 4; quad(pos, A[i], A[j], Bq[j], Bq[i]); }
    quad(pos, A[0], A[3], A[2], A[1]); quad(pos, Bq[0], Bq[1], Bq[2], Bq[3]);
  }

  function geometria(t, opc) {
    if (!t || !t.forma) return { grupos: [], avisos: [] };
    var B = base(t), av = [], BT = dep("BimTelhado", "./bimtelhado.js"), tel = null;
    try { tel = BT && BT.telha ? BT.telha(t.tipoId) : null; } catch (e) { tel = null; }
    var onda = ondaDe(tel), pos = [], i, j;
    if (!eRevolucao(t.forma)) {
      var cd = cadeias(t.forma); if (!cd.ok) return { grupos: [], avisos: cd.avisos };
      var L = B.w1 - B.w0, passoW = 0.25 / 6;
      var nU = 0; cd.cadeias.forEach(function (c) { nU += c.length; });
      var nW = Math.ceil(L / passoW), comOnda = nU * nW <= LIM_QUADS;
      if (!comOnda) { nW = Math.max(1, Math.ceil(L / 2)); av.push("Telhado grande: a onda da telha não foi desenhada no 3D (só a superfície)."); }
      cd.cadeias.forEach(function (c) {
        var N = c.map(function (q, k) { return normal2(c, k); });
        for (i = 0; i + 1 < c.length; i++) for (j = 0; j < nW; j++) {
          var w0 = B.w0 + L * j / nW, w1 = B.w0 + L * (j + 1) / nW, o0 = comOnda ? onda(w0 - B.w0) : 0, o1 = comOnda ? onda(w1 - B.w0) : 0;
          var a = pXYZ(B, c[i].u + N[i][0] * o0, c[i].y + N[i][1] * o0, w0), b = pXYZ(B, c[i + 1].u + N[i + 1][0] * o0, c[i + 1].y + N[i + 1][1] * o0, w0);
          var cc = pXYZ(B, c[i + 1].u + N[i + 1][0] * o1, c[i + 1].y + N[i + 1][1] * o1, w1), d = pXYZ(B, c[i].u + N[i][0] * o1, c[i].y + N[i][1] * o1, w1);
          quad(pos, a, b, cc, d);
        }
      });
    } else {
      var rv = revolucao(t.forma); if (!rv.ok) return { grupos: [], avisos: rv.avisos };
      var A = rv.aneis, nT = Math.max(rv.gomos * 8, Math.ceil(2 * Math.PI * A[0].r / (0.25 / 6)));
      if (nT * A.length > LIM_QUADS) nT = rv.gomos * 4;
      for (i = 0; i + 1 < A.length; i++) for (j = 0; j < nT; j++) {
        var a0 = 2 * Math.PI * j / nT, a1 = 2 * Math.PI * (j + 1) / nT;
        var P = function (an, a, s) { var oo = onda(s) * (an.r > 0.3 ? 1 : 0); return [B.ox + (an.r + oo * 0.5) * Math.cos(a), B.y0 + an.y + oo * 0.85, B.oz + (an.r + oo * 0.5) * Math.sin(a)]; };
        quad(pos, P(A[i], a0, A[i].r * a0), P(A[i], a1, A[i].r * a1), P(A[i + 1], a1, A[i + 1].r * a1), P(A[i + 1], a0, A[i + 1].r * a0));
      }
    }
    var grupos = [], cor = corValida(t.cor) ? t.cor : null, gT = { chave: "telha-forma", material: "telha", pos: pos };
    if (cor) { gT.corRgb = rgbDe(cor.hex); gT.textura = texturaDaTelha(tel); if (fin(cor.transparencia)) gT.transparencia = cor.transparencia; }
    grupos.push(gT);
    var est = null;
    if (!(opc && opc.semEstrutura) && t.forma.estrutura !== 0) {
      est = estrutura(t);
      if (est.ok) { var pe = []; est.membros.forEach(function (o) { caixaMembro(pe, o); }); grupos.push({ chave: "estrutura-forma", material: "aco", pos: pe }); }
    }
    return { grupos: grupos, estrutura: est, avisos: av };
  }
  function texturaDaTelha(tel) {
    var g = grupoCorDaTelha(tel);
    return { ceramica: "telha_ceramica", concreto: "cimento_queimado", fibrocimento: "concreto_liso_claro", outros: "aluminio_escovado" }[g] || "aluminio_escovado";
  }

  /* resumo legível do telhado de forma (Propriedades e o comando) */
  function resumo(t) {
    if (!t || !t.forma) return null;
    var T = tipo(t.forma.tipo), est = estrutura(t), A = areaDesenvolvida(t);
    return { tipo: T ? T.rotulo : t.forma.tipo, areaTelha: r6(A), kgEstrutura: est.ok ? est.kg : null, kgPorM2: est.ok && A > 0 ? r6(est.kg / A) : null,
             porGrupo: est.ok ? est.porGrupo : {}, vaoTerca: est.vaoTerca, vaoFonte: est.vaoFonte, curvatura: curvatura(t.forma), avisos: compatTelha(t).concat(est.avisos || []) };
  }

  var BimTelhadoForma = {
    TIPOS: TIPOS, tipo: tipo, normalizar: normalizar, paraOp: paraOp, valida: valida, cadeias: cadeias, revolucao: revolucao, eRevolucao: eRevolucao,
    facetas: facetas, areaDesenvolvida: areaDesenvolvida, estrutura: estrutura, geometria: geometria, resumo: resumo,
    CORES: CORES, RAL: RAL, paleta: paleta, corValida: corValida, rgbDe: rgbDe, hexDe: hexDe, grupoCorDaTelha: grupoCorDaTelha, texturaDaTelha: texturaDaTelha,
    PERFIS_PADRAO: PERFIS_PADRAO, infoPerfil: infoPerfil, curvatura: curvatura, compatTelha: compatTelha, ondaDe: ondaDe, comprimentoCadeia: comprimentoCadeia
  };
  global.BimTelhadoForma = BimTelhadoForma;
  if (typeof module !== "undefined" && module.exports) module.exports = BimTelhadoForma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
