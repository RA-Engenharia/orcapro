/* =====================================================================
 * hidsugestao.js — O ÍMÃ DO TRAÇO À MÃO (pedido do Rogério, 19/12/2026, noite). Motor PURO, ES5, Node-testável. Global: HidSugestao.
 *
 * O pedido: "quero linhas que vão mostrando traçados paramétricos inteligentes na hora que eu estiver criando traçados com tubos
 * manualmente — no esgoto ele fica me mostrando o melhor caminho com linhas tracejadas, sempre em curvas de 45° para não fazer curva
 * de 90° na planta"; e, às 22h20: "vai ter tipo um ÍMÃ que vai identificar as possibilidades. Sempre que vamos sair de uma caixa
 * sifonada para onde vamos jogar no tubo de 100, precisa antes de conectar sair o tubo de VENTILAÇÃO… o ímã vai estar ajudando. Tudo
 * liso, sem travamento."
 *
 * O QUE ESTE MOTOR FAZ (só a escolha, barata — cabe no movimento do mouse):
 *   candidatos(estado, A, o)  → os destinos VÁLIDOS do traço que saiu de A (o ponto de partida do traço em curso):
 *       · ramal de descarga (DN do aparelho até o maior DN de ramal de descarga da caixa — js/hidbocas.js) → caixa sifonada com ENTRADA
 *         LIVRE do DN (1º lugar); depois o tubo de esgoto horizontal de DN ≥ o do traço (entra pela junção a 45° do HidLigar), o tubo de
 *         queda e a caixa de inspeção;
 *       · saindo da CAIXA SIFONADA → o tubo de esgoto de DN maior (o "tubo de 100") em 1º lugar, depois tubo de queda e caixa de
 *         inspeção. A VENTILAÇÃO da caixa NÃO é inventada aqui: o HidLigar.ligar já a deriva sozinho quando A é caixa sifonada
 *         (ventilacaoDaCaixa — DN da regra da casa, até a parede mais perto); a sugestão é a rota DELE, então chega com a ventilação;
 *       · bacia e ramal DN ≥ 100 → ramal/subcoletor, tubo de queda, caixa de inspeção.
 *     Nunca o próprio traço em curso, nunca um destino mais ALTO que a partida (esgoto não sobe).
 *   escolher(cands, A, cursor) → o candidato que o projetista está "puxando": perto do cursor e na direção dele, com peso pela
 *     prioridade da regra. É o ÍMÃ: o cursor perto de um destino válido o escolhe.
 *   chave(A, alvo)            → a identidade da sugestão (a rota só é refeita quando ela muda: a conta cara — o HidRota — roda UMA vez
 *     por destino, não a cada movimento).
 *   segmentos(ops)            → o desenho da sugestão: [{ a, b, sistema, dn, vertical }] dos trechos das ops (lotes achatados).
 *   enterLivre(ev, doc)       → o Enter é do ímã? (evento e foco fora de campo de digitação, nenhum diálogo aberto).
 * A ROTA em si (45°, declividade mínima do DN, desvio de parede/pilar/louça, ventilação da caixa) é a do HidLigar/HidRota — o mesmo
 * motor do "Ligar A → B" (js/biminstui.js _opcoesLigacao). ⚠ Nenhum valor de norma aqui: DN de ramal de descarga vem da caixa (HidBocas)
 * e o resto do HidRota/HidNormas.
 *
 * Teste: node tools/test-hid-sugestao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function HB() { return dep("HidBocas", "./hidbocas.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm (formatação)
  function hyp(x, z) { return Math.sqrt(x * x + z * z); }
  var EPS = 1e-6;   // hid:ok tolerância numérica (geometria)
  /* GEOMETRIA DA ESCOLHA (não é norma): margem das pontas do tubo onde a junção não cai, passo do ponto no tubo (a chave só muda a cada
     passo — sem isso a rota seria refeita a cada pixel), folga de cota "esgoto não sobe" e os pesos do ímã */
  var G = {
    margemPonta: 0.25,    // hid:ok m: a junção no corpo do tubo fica a pelo menos 25 cm de cada ponta (bolsas + conexão)
    passoMeio: 0.10,      // hid:ok m: o ponto da junção anda em passos de 10 cm (cache da rota por passo)
    folgaCota: 0.02,      // hid:ok m: destino até 2 cm acima da partida ainda é tentado (o HidLigar confere a declividade de verdade)
    pesoPrio: 0.6,        // hid:ok m equivalentes por nível de prioridade da regra
    pesoA: 0.3,           // hid:ok peso da distância da partida (o mais perto ganha quando o cursor está parado na partida)
    raioIma: 0.35,        // hid:ok m: cursor a menos disto de um destino → ele ganha (o ímã "puxa")
    vertical: 0.02,       // hid:ok m: projeção horizontal abaixo disto = tubo vertical (tubo de queda)
    descidaPonto: 0.15,   // hid:ok m: tubo em pé a menos disto (em planta e na cota) de um ponto de louça é a descida dele, não coluna
    pontoLigado: 0.03     // hid:ok m: ponta de tubo a menos disto (soma |dx|+|dy|+|dz|) do ponto da louça = o ponto já está ligado
  };

  function ehCaixaSif(peca) { return /^caixa_sifonada/.test(txt(peca)); }
  function ehRaloSif(peca) { return /^ralo_sifonado/.test(txt(peca)); }

  /* o maior DN de entrada de ramal de descarga que uma caixa sifonada do modelo aceita (da ficha, js/hidbocas.js) — null sem caixa/sem ficha */
  function dnEntradaCaixa(estado) {
    var H = HB(), m = null;
    arr(estado && estado.instalacoes && estado.instalacoes.pecas).forEach(function (k) {
      if (!ehCaixaSif(k.peca) || !H || !H.bocas) return;
      try { H.bocas(estado, k).forEach(function (b) { if (b.papel !== "saida" && num(b.dn, 0) > 0) m = Math.max(m || 0, num(b.dn, 0)); }); } catch (e) {}
    });
    return m;
  }

  /* ÍMÃ DA ÁGUA FRIA E DA QUENTE (20/12/2026, requisito de uso: ímã da água fria e da quente). Na água a curva de 90° é a de
     sempre e a água não tem declividade: o que muda é QUEM liga em quem.
       · saindo do PONTO DA LOUÇA (aparelho) ou de uma peça → o tubo do MESMO sistema: deitado (o ramal — entra com tê, 1º lugar) ou em pé (a
         coluna, 2º lugar). A rota é a do Ligar A → B da água (js/biminstui.js _opcoesLigacao → HidMao.ligarParede: embutida pela parede).
       · saindo da PONTA de um tubo → os PONTOS DAS LOUÇAS ainda livres do mesmo sistema (o sub-ramal que vai a cada aparelho). E os outros
         tubos do sistema (abaixo).
     Os pontos das louças vêm de fora (o = { conectores: BimInst.conectoresDoEstado(...) }): o motor não avalia família. Ponto "livre" = sem
     ponta de tubo do mesmo sistema a menos de G.pontoLigado dele.
     23/12/2026 — TUBO → TUBO também: a ponta aberta de outro tubo, o ramal (tê) e a coluna do mesmo sistema, fora da rede em que a partida já está
     (ligar nela fecharia um anel). A rota é a do HidMao.ligarTubos. */
  var SIS_AGUA = { agua_fria: 1, agua_quente: 1 };
  function ehAgua(sis) { return SIS_AGUA[txt(sis)] === 1; }
  function pontoLigado(ins, c, sis) {
    return arr(ins.trechos).some(function (t) {
      if (!t || t.sistema !== sis || !t.p1 || !t.p2) return false;
      return [t.p1, t.p2].some(function (p) { return Math.abs(p.x - c.x) + Math.abs(p.y - c.y) + Math.abs(p.z - c.z) <= G.pontoLigado; });
    });
  }
  /* os tubos já ligados ao tubo `id` (ponta com ponta, ponta no corpo do outro ou pelas duas faces do mesmo registro): { idTrecho: 1 }
     ⚠ O REGISTRO CONTINUA A REDE (revisão de 23/12/2026): ele ocupa o vão entre as duas metades do tubo. Sem unir pelas faces, a rede "acabava"
     nele e o tracejado oferecia ligar do outro lado: um anel que contorna o registro, e ele deixa de isolar o trecho. */
  function redeDe(trs, id, sis, acs) {
    var l = trs.filter(function (t) { return t && t.sistema === sis && t.p1 && t.p2; }), em = {}, fila = l.filter(function (t) { return String(t.id) === String(id); }), T = G.pontoLigado;
    fila.forEach(function (t) { em[t.id] = 1; });
    function noTubo(q, t) {
      var dx = t.p2.x - t.p1.x, dy = t.p2.y - t.p1.y, dz = t.p2.z - t.p1.z, L2 = dx * dx + dy * dy + dz * dz; if (!(L2 > 0)) return false;
      var s = Math.max(0, Math.min(1, ((q.x - t.p1.x) * dx + (q.y - t.p1.y) * dy + (q.z - t.p1.z) * dz) / L2));
      return Math.abs(t.p1.x + dx * s - q.x) + Math.abs(t.p1.y + dy * s - q.y) + Math.abs(t.p1.z + dz * s - q.z) <= T;
    }
    acs = arr(acs).filter(function (k) { return k && k.sistema === sis && k.a && k.b; });
    while (fila.length) { var a = fila.pop();
      acs.forEach(function (k) { if (noTubo(k.a, a) || noTubo(k.b, a)) l.forEach(function (t) { if (!em[t.id] && (noTubo(k.a, t) || noTubo(k.b, t))) { em[t.id] = 1; fila.push(t); } }); });
       l.forEach(function (t) { if (em[t.id] || !(noTubo(a.p1, t) || noTubo(a.p2, t) || noTubo(t.p1, a) || noTubo(t.p2, a))) return; em[t.id] = 1; fila.push(t); }); }
    return em;
  }
  function candidatosAgua(estado, A, o, sis) {
    var out = [], ins = (estado && estado.instalacoes) || {}, excl = o.excluir || {}, cur = o.cursor || null;
    var deTubo = A.tipo === "ponta" || A.tipo === "meio" || A.tipo === "vertical";
    if (deTubo) {
      /* da ponta do tubo → os pontos livres das louças do mesmo sistema */
      arr(o.conectores).forEach(function (c) {
        if (!c || c.sistema !== sis || c.famInst == null || !isFinite(c.x) || !isFinite(c.z)) return;
        if (c.papel === "saida" || c.papel === "respiro") return;   /* a água ENTRA no aparelho: a saída (dreno, ladrão) não é destino */
        if (pontoLigado(ins, c, sis)) return;
        out.push({ alvo: { tipo: "aparelho", famInst: c.famInst, x: c.x, y: c.y, z: c.z, dn: c.dn, parede: c.parede || null, sistema: c.sistema, nome: c.nome },
                   P: { x: c.x, y: num(c.y, 0), z: c.z }, prio: 0, rot: "ponto " + txt(c.nome || "do aparelho") + " (" + txt(c.famInst) + ")" });
      });
    }
    /* de tubo: a rede de onde o traço sai não é destino — uma conta por versão do modelo (o.cache), nunca por movimento */
    var rede = {}, chR = "rede|" + sis + "|" + txt(A.trecho);
    if (deTubo) { rede = (o.cache && o.cache[chR]) || redeDe(arr(ins.trechos), A.trecho, sis, ins.acessorios); if (o.cache) o.cache[chR] = rede; }
    /* ponta sem outro tubo, ponto de louça, peça (caixa) nem FACE DE ACESSÓRIO. ⚠ o registro não está em ins.pecas, está em ins.acessorios: a face dele
       contava como ponta aberta, e o Espaço punha um joelho ali: a rede ficava cortada no registro e a barra dizia "Ligado" (revisão de 23/12/2026) */
    function aberta(t, q) {
      function perto(p, d) { return p && Math.abs(p.x - q.x) + Math.abs(num(p.y, q.y) - q.y) + Math.abs(p.z - q.z) <= d; }
      return !arr(ins.trechos).some(function (x) { return x && x !== t && x.sistema === sis && (perto(x.p1, G.pontoLigado) || perto(x.p2, G.pontoLigado)); }) &&
        !arr(o.conectores).some(function (c) { return c && c.sistema === sis && perto(c, G.pontoLigado); }) && !arr(ins.pecas).some(function (k) { return perto(k, G.raioIma); }) &&
        !arr(ins.acessorios).some(function (k) { return k && k.sistema === sis && (perto(k.a, G.pontoLigado) || perto(k.b, G.pontoLigado)); });
    }
    /* do ponto da louça (ou de uma peça) → o ramal (tê no corpo) e a coluna do mesmo sistema */
    arr(ins.trechos).forEach(function (t) {
      if (!t || t.sistema !== sis || excl[t.id] || !t.p1 || !t.p2) return;
      if (rede[t.id]) return;
      var dnTb = num(t.dn, 0), dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, Lh = hyp(dx, dz);
      if (deTubo) [t.p1, t.p2].forEach(function (q) {   /* a ponta aberta: emenda — só quando o cursor está nela (longe, o tê no corpo é que vale) */
        if (hyp(q.x - (cur || A).x, q.z - (cur || A).z) > G.raioIma || !aberta(t, q)) return;
        out.push({ alvo: { tipo: "ponta", trecho: t.id, x: q.x, y: q.y, z: q.z, dn: dnTb }, P: { x: q.x, y: q.y, z: q.z }, prio: 0, ponta: true, rot: "ponta do tubo " + t.id + " (DN " + dnTb + ")" });
      });
      if (Lh <= G.vertical) {   /* COLUNA (tubo em pé) — um toco curto (a descida embutida de outro ponto) não é coluna */
        if (Math.abs(t.p2.y - t.p1.y) < 0.5) return;   // hid:ok 0,5 m: toco vertical de ponto não é coluna
        var yB = Math.min(t.p1.y, t.p2.y), yT = Math.max(t.p1.y, t.p2.y), yP = Math.max(yB, Math.min(yT, num(A.y, yB)));
        /* a DESCIDA EMBUTIDA de um ponto (o tê no ramal desce pela parede até a louça) não é coluna: ela termina num ponto de louça —
           achado na suíte: a descida de 62 cm do lavatório recém-ligado virava "coluna" para o chuveiro */
        var desce = arr(o.conectores).some(function (c) { return c && c.sistema === sis && hyp(c.x - t.p1.x, c.z - t.p1.z) <= G.descidaPonto && num(c.y, 0) >= yB - G.descidaPonto && num(c.y, 0) <= yT + G.descidaPonto; });
        if (desce) return;
        out.push({ alvo: { tipo: "vertical", trecho: t.id, x: t.p1.x, y: yP, z: t.p1.z, dn: dnTb }, P: { x: t.p1.x, y: yP, z: t.p1.z }, prio: 1, rot: "coluna " + t.id + " (DN " + dnTb + ")", yBase: yB });
        return;
      }
      if (Lh < 2 * G.margemPonta + G.passoMeio) return;
      var ux = dx / Lh, uz = dz / Lh, ref = cur || A, s = (ref.x - t.p1.x) * ux + (ref.z - t.p1.z) * uz;
      s = Math.max(G.margemPonta, Math.min(Lh - G.margemPonta, s)); s = Math.round(s / G.passoMeio) * G.passoMeio;
      s = Math.max(G.margemPonta, Math.min(Lh - G.margemPonta, s));
      if (deTubo) { var sA = (A.x - t.p1.x) * ux + (A.z - t.p1.z) * uz; if (Math.abs(sA - s) <= G.raioIma && sA >= G.margemPonta && sA <= Lh - G.margemPonta) s = sA; }   /* em frente à partida: o tê alinha com ela (ligação reta) */
      var f = s / Lh, P = { x: r4(t.p1.x + dx * f), y: r4(t.p1.y + (t.p2.y - t.p1.y) * f), z: r4(t.p1.z + dz * f) };
      out.push({ alvo: { tipo: "meio", trecho: t.id, x: P.x, y: P.y, z: P.z, dn: dnTb }, P: P, prio: 0, rot: "ramal " + t.id + " (DN " + dnTb + ")" });
    });
    return out;
  }

  /* A = { tipo, x, y, z, dn, peca?, id?, trecho? } (o ponto de partida do traço); o = { sistema, dn, excluir: {idTrecho:1}, cursor:{x,z}, conectores? } */
  function candidatos(estado, A, o) {
    o = o || {}; var out = [], sis = txt(o.sistema || "esgoto"), ins = (estado && estado.instalacoes) || {}, H = HB();
    if (A && ehAgua(sis)) return candidatosAgua(estado, A, o, sis);
    if (!A || sis !== "esgoto") return out;   /* pluvial fica no traço de sempre */
    var dnT = num(o.dn, num(A.dn, 0)), saiDaCaixa = A.tipo === "peca" && (ehCaixaSif(A.peca) || ehRaloSif(A.peca));
    var dnCx = dnEntradaCaixa(estado), ramalDescarga = !saiDaCaixa && dnT > 0 && dnCx != null && dnT <= dnCx;
    var excl = o.excluir || {}, yA = num(A.y, 0), cur = o.cursor || null;
    function cabe(y) { return y <= yA + G.folgaCota; }
    /* 1) caixas sifonadas com entrada livre do DN do traço (só o ramal de descarga entra nelas) */
    if (ramalDescarga) arr(ins.pecas).forEach(function (k) {
      if (!ehCaixaSif(k.peca) || (A.tipo === "peca" && String(A.id) === String(k.id))) return;
      var livres = []; try { var el = H && H.entradasLivres ? H.entradasLivres(estado, k, { x: A.x, y: A.y, z: A.z }, dnT) : null; livres = Array.isArray(el) ? el : arr(el && el.ok !== false ? el.bocas : null); } catch (e) { livres = []; }
      if (H && H.bocas && !livres.length) return;
      var y = livres[0] ? num(livres[0].y, num(k.y, 0)) : num(k.y, 0);
      if (!cabe(y)) return;
      out.push({ alvo: { tipo: "peca", id: k.id, peca: k.peca, x: k.x, y: k.y, z: k.z, hub: k.hub || null, sistema: k.sistema }, P: { x: k.x, y: y, z: k.z }, prio: 0, rot: "caixa sifonada " + k.id });
    });
    /* 2) tubos de esgoto: horizontais (o corpo — junção a 45°) e verticais (tubo de queda) */
    arr(ins.trechos).forEach(function (t) {
      if (!t || t.sistema !== "esgoto" || excl[t.id] || !t.p1 || !t.p2) return;
      var dnTb = num(t.dn, 0), dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, Lh = hyp(dx, dz);
      if (Lh <= G.vertical) {   /* TUBO DE QUEDA */
        /* tubo de queda: vertical comprido e de DN MAIOR que o do traço (a descida embutida de uma louça, do mesmo DN, não é destino) */
        if (Math.abs(t.p2.y - t.p1.y) < 0.5 || dnTb <= dnT) return;   // hid:ok 0,5 m: um toco vertical (descida da louça) não é tubo de queda
        var yB = Math.min(t.p1.y, t.p2.y), yT = Math.max(t.p1.y, t.p2.y);
        out.push({ alvo: { tipo: "vertical", trecho: t.id, x: t.p1.x, y: Math.min(yT, yA), z: t.p1.z, dn: dnTb }, P: { x: t.p1.x, y: Math.min(yT, yA), z: t.p1.z }, prio: 1, rot: "tubo de queda " + t.id, yBase: yB });
        return;
      }
      /* o ramal de descarga vai à caixa: só entra direto num tubo se não houver caixa no modelo para ele (ou se for DN de ramal de esgoto) */
      if (dnTb < dnT || (saiDaCaixa && dnTb <= dnT)) return;
      if (Lh < 2 * G.margemPonta + G.passoMeio) return;
      var ux = dx / Lh, uz = dz / Lh, ref = cur || A, s = (ref.x - t.p1.x) * ux + (ref.z - t.p1.z) * uz;
      s = Math.max(G.margemPonta, Math.min(Lh - G.margemPonta, s)); s = Math.round(s / G.passoMeio) * G.passoMeio;
      s = Math.max(G.margemPonta, Math.min(Lh - G.margemPonta, s));
      var f = s / Lh, P = { x: r4(t.p1.x + dx * f), y: r4(t.p1.y + (t.p2.y - t.p1.y) * f), z: r4(t.p1.z + dz * f) };
      if (!cabe(P.y)) return;
      var prio = saiDaCaixa ? 0 : (ramalDescarga ? 2 : 0);
      out.push({ alvo: { tipo: "meio", trecho: t.id, x: P.x, y: P.y, z: P.z, dn: dnTb }, P: P, prio: prio, rot: "tubo " + t.id + " (DN " + dnTb + ")" });
    });
    /* 3) caixas de inspeção */
    arr(ins.pecas).forEach(function (k) {
      if (txt(k.peca) !== "caixa_inspecao" || !cabe(num(k.y, 0))) return;
      out.push({ alvo: { tipo: "peca", id: k.id, peca: k.peca, x: k.x, y: k.y, z: k.z, hub: k.hub || null, sistema: k.sistema }, P: { x: k.x, y: num(k.y, 0), z: k.z }, prio: ramalDescarga ? 3 : 1, rot: "caixa de inspeção " + k.id });   // hid:ok prioridade da regra (ordem), não norma
    });
    return out;
  }

  /* o ÍMÃ: o candidato que o cursor está puxando. Pontuação (menor ganha) = distância do cursor + peso da partida + peso da prioridade;
     o cursor a menos de raioIma de um destino o escolhe na hora (encaixe). */
  function escolher(cands, A, cursor) {
    var c = cursor && isFinite(cursor.x) && isFinite(cursor.z) ? cursor : { x: A.x, z: A.z }, melhor = null, ms = Infinity;
    arr(cands).forEach(function (k) {
      var dc = hyp(k.P.x - c.x, k.P.z - c.z), da = hyp(k.P.x - A.x, k.P.z - A.z);
      var sc = dc <= G.raioIma ? dc - (k.ponta ? 200 : 100) : dc + G.pesoA * da + G.pesoPrio * k.prio;   // hid:ok −100: dentro do raio do ímã ganha de qualquer outro; a ponta aberta (−200) ganha do corpo do mesmo tubo
      if (sc < ms - EPS) { ms = sc; melhor = k; }
    });
    return melhor;
  }

  function chave(A, alvo) {
    if (!A || !alvo) return "";
    function k(p) { return [txt(p.tipo), txt(p.id != null ? p.id : p.trecho), r4(num(p.x, 0)), r4(num(p.y, 0)), r4(num(p.z, 0))].join(","); }
    return k(A) + ">" + k(alvo);
  }

  function segmentos(ops) {
    var out = [];
    (function achata(l) { arr(l).forEach(function (o) { if (!o) return; if (o.op === "lote") achata(o.ops); else if (o.op === "trecho" && o.p1 && o.p2) {
      out.push({ id: o.id, a: { x: o.p1.x, y: o.p1.y, z: o.p1.z }, b: { x: o.p2.x, y: o.p2.y, z: o.p2.z }, sistema: o.sistema, dn: o.dn, vertical: hyp(o.p2.x - o.p1.x, o.p2.z - o.p1.z) <= G.vertical });
    } }); })(ops);
    return out;
  }

  /* as mudanças de direção EM PLANTA de uma rota (graus) entre trechos horizontais consecutivos do mesmo sistema — a prova do "45°, nunca 90°" */
  function angulosPlanta(segs) {
    var hs = arr(segs).filter(function (s) { return !s.vertical; }), out = [];
    hs.forEach(function (s) {
      hs.forEach(function (t) {
        if (s === t || s.sistema !== t.sistema) return;
        /* ⚠ em 3D, não só em planta: a saída embutida do lavatório entra na parede, desce e volta pelo piso — os dois horizontais se tocam em
           planta mas estão em cotas diferentes (a vertical entre eles); medidos como vizinhos davam um falso "180°" (e2e-hid-ima, 19/12) */
        if (hyp(s.b.x - t.a.x, s.b.z - t.a.z) > 0.01 || Math.abs(s.b.y - t.a.y) > 0.01) return;   // hid:ok 1 cm: a ponta de um é o começo do outro
        var ax = s.b.x - s.a.x, az = s.b.z - s.a.z, bx = t.b.x - t.a.x, bz = t.b.z - t.a.z, la = hyp(ax, az), lb = hyp(bx, bz);
        if (la < EPS || lb < EPS) return;
        var cs = Math.max(-1, Math.min(1, (ax * bx + az * bz) / (la * lb)));
        out.push(Math.round(Math.acos(cs) * 1800 / Math.PI) / 10);   // hid:ok graus com 1 casa
      });
    });
    return out;
  }

  /* ⚠ O ENTER É DO ÍMÃ? (revisão cruzada do Codex, 20/12/2026, item 6). A guarda antiga só soltava INPUT/SELECT/TEXTAREA COM VALOR: Enter num
     campo vazio (a cota apagada para digitar outra) ou num texto editável (contenteditable — nota, anotação) gravava a rota inteira no modelo.
     Agora o Enter só é do ímã com o evento E o foco fora de qualquer campo de digitação (com ou sem conteúdo) e sem diálogo aberto por cima
     (#modal-bg do UI.modal, <dialog open>, [aria-modal="true"] visível). Puro: recebe o evento e o documento (Node testa com objetos falsos). */
  function campoDigitacao(el) {
    if (!el) return false;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(txt(el.tagName).toUpperCase())) return true;
    return el.isContentEditable === true || txt(el.contentEditable) === "true" || txt(el.contentEditable) === "plaintext-only";
  }
  function visivel(el) { try { return !el.getClientRects || el.getClientRects().length > 0; } catch (e) { return true; } }
  /* ESPAÇO (pedido de 23/12/2026: "se o usuário clicar no espaço, ele já vai jogar o tubo na sugestão"): `espaco` = a mesma guarda, mas a LISTA
     (o DN escolhido nas Propriedades deixa o foco nela) e a caixa de marcar não são campo de digitar — sem isto o Espaço abria a lista em vez de ligar. */
  function semTexto(el) { return !!el && (/^SELECT$/i.test(txt(el.tagName)) || (/^INPUT$/i.test(txt(el.tagName)) && /^(checkbox|radio|range|button)$/i.test(txt(el.type)))); }
  function enterLivre(ev, doc, espaco) {
    function campo(el) { return campoDigitacao(el) && !(espaco && semTexto(el)); }
    if (!ev || campo(ev.target)) return false;
    if (doc) {
      if (campo(doc.activeElement)) return false;
      try { if (doc.getElementById && doc.getElementById("modal-bg")) return false; } catch (e1) {}
      try { if (doc.querySelectorAll && arr([].slice.call(doc.querySelectorAll('dialog[open], [aria-modal="true"]') || [])).some(visivel)) return false; } catch (e2) {}
    }
    return true;
  }

  var HidSugestao = { G: G, SIS_AGUA: SIS_AGUA, candidatos: candidatos, escolher: escolher, chave: chave, segmentos: segmentos, angulosPlanta: angulosPlanta, dnEntradaCaixa: dnEntradaCaixa, enterLivre: enterLivre };
  global.HidSugestao = HidSugestao;
  if (typeof module !== "undefined" && module.exports) module.exports = HidSugestao;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
