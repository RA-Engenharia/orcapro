/* =====================================================================
 * hidpontas.js (HidPontas) — O ÍMÃ QUE FECHA A CONTA e LIGAR PONTAS SOLTAS (pedido 276, 30/12/2026). Motor PURO, ES5, Node-testável.
 *
 * O pedido do Rogério: "sempre nenhum tubo para ficar desconectado a uma conexão. Tem que ter o ímã. O cara vem com o tubo, aí vem a inclinação, não bateu na
 * entrada: ele vai saber o que precisa mexer para que isso dê certo. Se precisa colocar um prolongador, se precisa baixar a conexão, etc."
 *
 *   fechar(ctx, ponta, alvo, o)  UMA ponta solta e UMA boca (ou caixa, ou outro tubo). Tenta nesta ordem e para na primeira que fecha:
 *       comprimento  o tubo só estica ou encurta no próprio eixo
 *       peca         só no ímã da peça recém-posta: ela corre de lado até a espera (bem mais simples que levar a rede inteira até ela)
 *       altura       a peça desce: a boca acompanha o caimento do tubo; na caixa de piso a tampa fica no piso e quem desce é o PROLONGADOR (ou a profundidade)
 *       curvas       desvio curto junto da boca: par de curvas de 45° (esgoto) ou descida/subida curta (água)
 *       rede         o tubo anda até a boca e leva o que está ligado nele, cada trecho com o caimento dele
 *       caimento     ⚠ muda o caimento de tubo desenhado: NUNCA é aplicado, só oferecido (sim: true), e nunca abaixo da mínima do DN
 *     → { ok, como, ops, texto, avisos, opcoes: [{ como, ok, sim, ops, texto, motivo }] }
 *   propor(ctx, o)               o projeto todo, ou o.ids (a seleção): cada ponta com o que a liga, ou o motivo de não ligar
 *   aoPor(ctx, op, o)            a peça que a pessoa acabou de pôr (ou a ponta que acabou de puxar) perto do que falta: o lote com a ligação junto
 *
 * COMO AS REGRAS SE MEXEM:
 *  · Quem diz o que é ponta solta é o BimInst.conectividade: ventilação aberta em cima, lançamento do esgoto, espera de alimentação e espera de prédio não contam.
 *  · A conta de cada ligação é dos motores que já existem: HidEditar.unirConexao (boca), HidCanto.ligar (tubo com tubo) e HidLigado (a rede que acompanha).
 *    Aqui se escolhe a ordem, se faz o desvio curto e se confere o resultado.
 *  · Toda proposta passa pela mesma conferência: a ponta fechou, nenhuma outra abriu, nenhum DN mudou, e o caimento que mudou está dito. A que muda caimento só entra
 *    com o sim da pessoa.
 *  · Uma ligação pode fechar a ponta seguinte: cada ponta é conferida de novo no modelo que já tem as anteriores.
 * Valor de norma: a declividade mínima vem do BimInst.declMinDn; a profundidade máxima da caixa, de PROF_MAX. Teste: node tools/test-hid-pontas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function BE() { return dep("BimEdit", "./bimedit.js"); }
  function HE() { return dep("HidEditar", "./hideditar.js"); }
  function HC() { return dep("HidCanto", "./hidcanto.js"); }
  function HL() { return dep("HidLigado", "./hidligado.js"); }
  function HB() { return dep("HidBocas", "./hidbocas.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }   // hid:ok arredondamento (0,1 mm)
  function r6(v) { return Math.round(v * 1e6) / 1e6; }   // hid:ok a cota é gravada com 6 casas
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function hz(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)); }
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function outra(k) { return k === "p1" ? "p2" : "p1"; }
  function cm(v) { return String(Math.round(Math.abs(v) * 1000) / 10).replace(".", ","); }   // hid:ok m → cm, 1 casa
  function pct(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }   // hid:ok % com 2 casas
  function hidra(s) { return !!s && s !== "eletrica" && s !== "bandeja"; }
  function gravidade(s) { var I = BI(); return !!(I.SISTEMAS[s] && I.SISTEMAS[s].gravidade); }
  function semEdit(id) { return txt(id).replace(/^edit:/, ""); }

  /* ⚠ GEOMETRIA DE DESENHO (não é norma) */
  var GEO = {
    alcance: 1.5,      // hid:ok m: "Ligar pontas soltas" procura até aqui da ponta
    altura: 1.0,       // hid:ok m: e até esta diferença de altura
    espera: 0.15,      // hid:ok m: boca livre a até isto, no prolongamento, não é fim da rede (a mesma distância do BimInst.esperaPermitida)
    ima: 0.30,         // hid:ok m: a peça recém-posta puxa a ponta que está a até isto da boca
    encosta: 0.06,     // hid:ok m: a ponta puxada só entra sozinha noutro TUBO se quase encostou nele (ao lado de um tubo não é o mesmo que ligar nele)
    noEixo: 0.005,     // hid:ok m: a boca está no eixo do tubo
    lado: 0.02,        // hid:ok m: desvio de lado que ainda é o mesmo eixo
    vertical: 0.02,    // hid:ok m em planta: tubo em pé
    reta: 0.05,        // hid:ok m: menor pedaço reto de tubo
    tentativas: 4,     // hid:ok por ponta: as peças mais perto
    grade: 0.02        // hid:ok %: diferença de caimento que é só o arredondamento da cota
  };
  var PROF_MAX = 1.0;  // hid:ok NBR 8160:1999, 5.1.5.3: caixa de inspeção com profundidade máxima de 1,00 m
  var ORDEM = ["comprimento", "peca", "altura", "curvas", "rede", "caimento"];
  var NOME = { comprimento: "Esticar o tubo", peca: "Levar a peça à espera", altura: "Descer a peça", curvas: "Desvio curto", rede: "Levar o tubo e a rede", caimento: "Mudar o caimento" };

  /* ================================================================ o modelo, e a conferência */
  function aplicar(ctx, ops) { return ops.length ? BE().aplicar(copia(arr(ctx.ops).concat([{ op: "lote", id: "hp-prova", ops: ops }]))) : ctx.estado; }
  function porId(L) { var m = {}; arr(L).forEach(function (q) { if (q && q.id != null) m[txt(q.id)] = q; }); return m; }
  function trechos(e) { return arr(e && e.instalacoes && e.instalacoes.trechos); }
  function caimento(t) { var L = hz(t.p1, t.p2); return L > GEO.vertical ? (t.p1.y - t.p2.y) / L * 100 : null; }   // hid:ok %
  /* ⚠ O QUE É FIM DE VERDADE SEM NINGUÉM MARCAR (o conectividade só perdoa a ponta com "Continua fora do modelo", e quem desenha à mão não marca):
     a ventilação aberta em cima; o tubo que sai da última caixa para a rede da rua; a queda pluvial (em cima, a boca da calha; embaixo, a descarga). Só vale com nada por
     perto para ligar: a um passo de uma boca, o mesmo tubo é o que parou antes dela. Reclamar do que está certo ensina a pessoa a ignorar a marca. */
  function fimDeVerdade(s, R) {
    var t = arr(R.trechos).filter(function (q) { return q.id === s.trecho; })[0]; if (!t) return false; var k = pontaDe(t, s), P = t[k], Q = t[outra(k)], sobe = P.y - Q.y > hz(P, Q);
    if (t.sistema === "ventilacao") return sobe; if (t.sistema !== "esgoto" && t.sistema !== "pluvial") return false;
    function junto(q) { return hz(q, P) <= GEO.alcance && Math.abs(q.y - P.y) <= GEO.altura; }
    if (arr(R.conectoresLivres).some(function (c) { return c.sistema === t.sistema && junto(c); }) || arr(R.pontasLivres).some(function (l) { return l.trecho !== t.id && l.sistema === t.sistema && junto(l); }) ||
      arr(R.pecas).some(function (p) { return p.hub && arr((BI().PECAS[p.peca] || {}).sistemas).indexOf(t.sistema) >= 0 && hz(p.hub, P) <= GEO.alcance + p.hub.r; })) return false;
    if (t.sistema === "pluvial" && hz(P, Q) <= GEO.vertical) return true;
    if (k !== "p2" || P.y > Q.y + 1e-4) return false;   // hid:ok 0,1 mm: a jusante é a ponta de baixo
    if (t.sistema === "pluvial") return true;
    /* rio acima há caixa (CI, gordura, fossa)? Sem ela é o ramal que perdeu a sequência, não a saída para a rua */
    var visto = {}, fila = [t]; visto[t.id] = 1;
    while (fila.length) {
      var u = fila.pop(), a = u.p1; if (arr(R.ligacoes).some(function (l) { return l.trecho === u.id && d3(l, a) <= d3(l, u.p2) && ((l.tipo === "peca" && !!arr(R.pecas).filter(function (p) { return txt(p.id) === txt(l.alvo) && p.peca === "caixa_inspecao"; })[0]) || (l.famInst != null && ehCaixa(R, l.famInst))); })) return true;
      arr(R.trechos).forEach(function (v) { if (!visto[v.id] && v.sistema === t.sistema && d3(v.p2, a) <= BI().TOL) { visto[v.id] = 1; fila.push(v); } });
    }
    return false;
  }
  function ehCaixa(R, id) { return !!(R._cx || {})[txt(id)]; }
  function soltas(e, aval, R0) {
    var R = R0 || BI().rede(e, aval), L = arr(BI().conectividade(e, aval, R).soltas).filter(function (s) { return hidra(s.sistema); }), R2; if (!L.length) return L;
    R2 = Object.create(R); R2.pecas = arr(e.instalacoes && e.instalacoes.pecas); R2._cx = {}; arr(e.familias).forEach(function (f) { if (f && /^hid-(caixa-(inspecao|gordura|areia)|fossa|filtro|sumidouro|tanque)/.test(txt(f.famId))) R2._cx[txt(f.id)] = 1; });
    return L.filter(function (s) { return !fimDeVerdade(s, R2); });
  }
  function pontaDe(t, s) { return s.ponta || (d3(t.p1, s) <= d3(t.p2, s) ? "p1" : "p2"); }
  function chaves(e, L) { var T = porId(trechos(e)), m = {}; L.forEach(function (s) { var t = T[txt(s.trecho)]; if (t) m[txt(s.trecho) + "|" + pontaDe(t, s)] = 1; }); return m; }
  function contar(L) { var m = {}; L.forEach(function (s) { m[txt(s.trecho)] = (m[txt(s.trecho)] || 0) + 1; }); return m; }
  /* a proposta serve? { ok, motivo, mudou: [{ id, de, para }] } */
  function conferir(ctx, ops, s, S0) {
    var e = null; try { e = aplicar(ctx, ops); } catch (x) { return { ok: false, motivo: "o editor recusou a ligação" }; } if (!e) return { ok: false, motivo: "o editor recusou a ligação" };
    var S1 = soltas(e, ctx.avaliarFam), a = contar(S0), b = contar(S1), I = BI(), T0 = porId(trechos(ctx.estado)), T1 = porId(trechos(e)), nova = Object.keys(b).filter(function (id) { return b[id] > (a[id] || 0); })[0], mudou = [], ruim = null;
    if (S1.length >= S0.length) return { ok: false, motivo: "a ponta não fechou" };
    if (nova) return { ok: false, motivo: "abriria a ponta do tubo " + nova };
    Object.keys(T0).forEach(function (id) {
      var t = T0[id], u = T1[id], c0, c1; if (!u || ruim) return;
      if (u.dn !== t.dn || u.sistema !== t.sistema) { ruim = "mudaria o diâmetro do tubo " + id; return; }
      if (!gravidade(t.sistema)) return; c0 = caimento(t); c1 = caimento(u); if (c0 == null || c1 == null || Math.abs(c1 - c0) <= Math.max(GEO.grade, 0.1 / Math.max(hz(u.p1, u.p2), 0.1) * 0.1)) return;   // hid:ok 0,1 mm de cota no comprimento do tubo, em %
      if (c1 < I.declMinDn(t.sistema, t.dn) - 1e-3 && c1 < c0) { ruim = "o tubo " + id + " ficaria com " + pct(c1) + "%, abaixo da mínima de " + pct(I.declMinDn(t.sistema, t.dn)) + "% do DN " + t.dn; return; }   // hid:ok folga numérica
      mudou.push({ id: id, de: c0, para: c1 });
    });
    return ruim ? { ok: false, motivo: ruim } : { ok: true, mudou: mudou, estado: e, soltas: S1 };
  }

  /* ================================================================ OS JEITOS DE FECHAR, um por um. Devolvem { ops, texto, avisos } ou { motivo } */
  function opDe(t, k, Q, tira) {   /* o tubo com a ponta k em Q; a ponta que ligou deixa de ser espera */
    var o = HE()._int.opCompleta(t, k === "p1" ? Q : t.p1, k === "p2" ? Q : t.p2); ["junta", "peca", "partido"].forEach(function (c) { if (tira !== false) delete o[c + (k === "p1" ? "Ini" : "Fim")]; });
    if (o.continua === k) delete o.continua; else if (o.continua === "ambos") o.continua = outra(k); if (!o.continua) delete o.saidaLivre; return o;
  }
  function pedaco(t, id, a, b) { var o = opDe(t, "p1", a); o.id = id; o.p1 = a; o.p2 = b; ["continua", "saidaLivre", "tomada", "juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim", "kitParte", "ambParte"].forEach(function (c) { delete o[c]; }); return o; }
  function P3(x, y, z) { return { x: r4(x), y: r6(y), z: r4(z) }; }
  /* a boca está no próprio eixo do tubo: só o comprimento */
  function reto(t, k, b) {
    var Q = t[outra(k)], v = { x: t[k].x - Q.x, y: t[k].y - Q.y, z: t[k].z - Q.z }, L = d3(t[k], Q); if (!(L > 0)) return { motivo: "tubo sem comprimento" };
    var w = { x: b.x - Q.x, y: b.y - Q.y, z: b.z - Q.z }, s = (w.x * v.x + w.y * v.y + w.z * v.z) / L, f = { x: Q.x + v.x / L * s, y: Q.y + v.y / L * s, z: Q.z + v.z / L * s }, fora = d3(f, b);
    if (fora > GEO.noEixo) return { motivo: "a boca está a " + cm(fora) + " cm do eixo do tubo" };
    if (s < GEO.reta) return { motivo: "a boca fica atrás da outra ponta do tubo" };
    return { ops: [opDe(t, k, P3(b.x, b.y, b.z))], texto: "o tubo " + t.id + " " + (s > L ? "esticou " : "encurtou ") + cm(s - L) + " cm até a boca" };
  }
  /* o desvio curto: esgoto, par de curvas de 45°; água, um toco em pé. A boca precisa estar no eixo do tubo em planta */
  function curvas(ctx, t, k, b) {
    if (!b.dir) return { motivo: "a boca é vertical" };
    var Q = t[outra(k)], dn = num(t.dn, 0) / 1000, gr = gravidade(t.sistema), sQ = (Q.x - b.x) * b.dir.x + (Q.z - b.z) * b.dir.z, sP = (t[k].x - b.x) * b.dir.x + (t[k].z - b.z) * b.dir.z;   // hid:ok mm → m
    function lado(p) { return Math.abs((p.x - b.x) * b.dir.z - (p.z - b.z) * b.dir.x); }
    if (hz(t.p1, t.p2) <= GEO.vertical) return { motivo: "o tubo está em pé" };
    if (Math.max(lado(Q), lado(t[k])) > GEO.lado) return { motivo: "o tubo está " + cm(Math.max(lado(Q), lado(t[k]))) + " cm fora do eixo da boca" };
    if (sQ < sP) return { motivo: "o tubo está virado para o outro lado" };
    var i = gr ? (t.p1.y - t.p2.y) / hz(t.p1, t.p2) : 0, jus = k === "p2"; if (gr && i <= 0) return { motivo: "o tubo está sem caimento" };
    function noTubo(s) { return jus ? Q.y - i * (sQ - s) : Q.y + i * (sQ - s); }
    var e = GEO.reta + dn, y1 = jus ? b.y + i * e : b.y - i * e, dif = noTubo(e) - y1;   /* > 0: o tubo passa acima da boca */
    if (gr && (jus ? dif < 0 : dif > 0)) return { motivo: "o esgoto teria de subir " + cm(dif) + " cm para " + (jus ? "entrar na" : "sair da") + " boca" };
    var x = gr ? Math.abs(dif) / (1 - i) : 0, min = Math.max(GEO.reta, 0.9 * dn);   // hid:ok duas curvas encostadas já descem perto de um diâmetro (geometria da peça)
    if (Math.abs(dif) < min) return { motivo: "a diferença de " + cm(dif) + " cm é menor que o desvio pede (" + cm(min) + " cm)" };
    if (sQ - e - x < GEO.reta) return { motivo: "não há comprimento de tubo para o desvio" };
    var A = P3(b.x + b.dir.x * e, y1, b.z + b.dir.z * e), J = P3(b.x + b.dir.x * (e + x), noTubo(e + x), b.z + b.dir.z * (e + x)), Bb = P3(b.x, b.y, b.z), us = {}, I = BI();
    var id1 = I.idLivre(ctx.estado, t.id, { sufixo: "-dv", usados: us, ops: ctx.ops }); us[id1] = 1; var id2 = I.idLivre(ctx.estado, t.id, { sufixo: "-bc", usados: us, ops: ctx.ops });
    var q = [opDe(t, k, J)]; if (jus || !gr && k === "p2") q.push(pedaco(t, id1, J, A), pedaco(t, id2, A, Bb)); else q.push(pedaco(t, id1, A, J), pedaco(t, id2, Bb, A));
    return { ops: q, texto: gr ? "o tubo " + t.id + " chega " + cm(dif) + " cm " + (dif > 0 ? "acima" : "abaixo") + " da boca: entrou um par de curvas de 45°" : "o tubo " + t.id + " está " + cm(dif) + " cm " + (dif > 0 ? "acima" : "abaixo") + " da boca: entrou " + (dif > 0 ? "uma descida curta" : "uma subida curta") };
  }
  /* o tubo vai até a boca e a rede ligada nele vai junto (js/hidligado.js) */
  function levar(ctx, t, k, b) {
    var H = HL(); if (!H || !H.puxarPonta) return { motivo: "o motor da rede não carregou" };
    var r = H.puxarPonta({ estado: ctx.estado, ops: ctx.ops, avaliar: ctx.avaliarFam }, t.id, k, { x: b.x, y: b.y, z: b.z }, b.famInst != null ? txt(b.famInst) : null);
    return r.ok ? { ops: r.ops, texto: r.texto, avisos: r.avisos } : { motivo: r.motivo };
  }
  /* a caixa de inspeção do traçado (sem boca fixa): o tubo entra no corpo dela, na reta dele; falta fundo → ela aprofunda */
  function naCaixa(ctx, t, k, p) {
    var h = p.hub, Q = t[outra(k)], L = hz(t.p1, t.p2), nome = p.nome || p.id; if (!h) return { motivo: "a peça não tem corpo" }; if (L <= GEO.vertical) return { motivo: "o tubo está em pé" };
    var u = { x: (t[k].x - Q.x) / L, z: (t[k].z - Q.z) / L }, s = (h.x - Q.x) * u.x + (h.z - Q.z) * u.z, lado = Math.abs((h.x - Q.x) * u.z - (h.z - Q.z) * u.x);
    if (s < GEO.reta) return { motivo: "a caixa fica atrás da outra ponta do tubo" };
    if (lado > h.r * 0.5) return { motivo: "o eixo do tubo passa a " + cm(lado) + " cm do centro da caixa" };   // hid:ok metade do raio: o tubo ainda entra inteiro no corpo
    var i = (t.p1.y - t.p2.y) / L, y = k === "p2" ? Q.y - i * s : Q.y + i * s, ops = [opDe(t, k, P3(Q.x + u.x * s, y, Q.z + u.z * s))], tx = "o tubo " + t.id + " " + (s > L ? "esticou " : "encurtou ") + cm(s - L) + " cm até a caixa " + nome, falta = h.yBot - y, av = [];
    if (y > h.yTop - num(t.dn, 0) / 2000) return { motivo: "o tubo " + t.id + " passaria da tampa da caixa" };   // hid:ok meio diâmetro, mm → m
    if (gravidade(t.sistema) && k === "p1") { var R = BI().rede(ctx.estado, ctx.avaliarFam), T = porId(trechos(ctx.estado)), baixa = Infinity; arr(R.ligacoes).forEach(function (l) { var v = T[txt(l.trecho)]; if (l.tipo === "peca" && txt(l.alvo) === txt(p.id) && v && d3(v.p2, l) <= d3(v.p1, l)) baixa = Math.min(baixa, v.p2.y); }); if (y > baixa + 1e-4) return { motivo: "a saída ficaria " + cm(y - baixa) + " cm acima do tubo que chega na caixa" }; }   // hid:ok zero numérico
    if (falta > 1e-6) {   // hid:ok zero numérico
      if (p.fixo) return { motivo: "a caixa " + nome + " está fixada e o tubo chega abaixo do fundo dela" };
      var pf = r4(num(p.prof, 0) + falta); ops.push({ op: "instAlterar", id: p.id, prof: pf }); tx += "; ela ficou " + cm(falta) + " cm mais funda";
      if (pf > PROF_MAX) av.push("a caixa " + nome + " passa de 1,00 m de profundidade (NBR 8160:1999, 5.1.5.3)");
    }
    return { ops: ops, texto: tx, avisos: av, como: falta > 1e-6 ? "altura" : "comprimento" };   // hid:ok zero numérico
  }

  /* ================================================================ UMA PONTA, UM ALVO. alvo = { tipo: "boca"|"caixa"|"tubo", … } (de `alvos`) */
  function fechar(ctx, ponta, alvo, o) {
    o = o || {}; var S0 = ctx._soltas || (ctx._soltas = soltas(ctx.estado, ctx.avaliarFam)), t = porId(trechos(ctx.estado))[txt(ponta.trecho)], k = ponta.ponta || (t && pontaDe(t, ponta)), op = [], E = HE(); if (!t) return { ok: false, motivo: "o tubo " + ponta.trecho + " não existe", opcoes: [] };
    function mais(como, r, extra) {
      if (!r) return null; var q = { como: como, nome: NOME[como], ok: false, sim: false, ops: [], texto: r.texto || "", avisos: arr(r.avisos), motivo: r.motivo || "" }; op.push(q); if (!r.ops) return q;
      var c = conferir(ctx, r.ops, ponta, S0); if (!c.ok) { q.motivo = c.motivo; return q; }
      q.ok = true; q.ops = r.ops; q.mudou = c.mudou; q.estado = c.estado; q.soltas = c.soltas; if (c.mudou.length) { q.sim = true; q.como = "caimento"; q.nome = NOME.caimento; q.texto = r.textoSim || (r.texto + " (" + c.mudou.map(function (m) { return "o tubo " + m.id + " iria de " + pct(m.de) + "% para " + pct(m.para) + "%"; }).join("; ") + ")"); }
      return q;
    }
    function fechou() { return op.some(function (q) { return q.ok && !q.sim; }); }
    function basta() { return fechou() && !o.todas; }
    if (alvo.tipo === "tubo") {
      var C = HC(); if (!C || !C.ligar) return { ok: false, motivo: "o motor de ligar tubos não carregou", opcoes: [] };
      [alvo.solto ? "canto" : "estender", alvo.solto ? "estender" : null].forEach(function (m) { if (!m || basta()) return; var r = C.ligar(ctx.estado, t.id, alvo.id, { modo: m, avaliarFam: ctx.avaliarFam, ops: ctx.ops }); mais("comprimento", r.ok ? { ops: r.ops, texto: minuscula(r.mensagem), avisos: r.avisos } : { motivo: minuscula(r.motivo) }); });
    } else if (alvo.tipo === "caixa") { var n = naCaixa(ctx, t, k, alvo.peca); mais(n.como || "comprimento", n); }
    else {
      var b = alvo.boca; mais("comprimento", reto(t, k, b)); var pg = null;
      if (!basta() && E && hz(t.p1, t.p2) > GEO.vertical) {
        var u = E.unirConexao(ctx.estado, alvo.id, t.id, { modo: "auto", boca: b.id, avaliarFam: ctx.avaliarFam, ops: ctx.ops }); pg = u;
        if (u.ok) mais(Math.abs(num(u.resumo && u.resumo.deslocamento, 0)) > 5e-4 || (u.resumo && u.resumo.descida) ? (u.resumo.descida ? "curvas" : "altura") : "comprimento", { ops: u.ops, texto: minuscula(u.mensagem), avisos: [] });   // hid:ok meio milímetro
        else if (!u.pergunta) mais("altura", { motivo: minuscula(u.motivo || u.erro) });
      }
      if (!basta() && pg && pg.pergunta && o.recem) unir("tudo", "altura");
      if (!basta()) mais("curvas", curvas(ctx, t, k, b));
      if (!basta() && pg && pg.pergunta && !o.recem) unir("tudo", "rede");
      if (!basta()) mais("rede", levar(ctx, t, k, b));
      if ((o.todas || !fechou()) && pg && pg.pergunta) unir("tubo", "caimento");
    }
    function unir(modo, como) { var r = E.unirConexao(ctx.estado, alvo.id, t.id, { modo: modo, boca: alvo.boca.id, avaliarFam: ctx.avaliarFam, ops: ctx.ops }); mais(como, r.ok ? { ops: r.ops, texto: minuscula(r.mensagem) } : { motivo: minuscula(r.motivo || r.erro) }); }
    op.sort(function (a, c) { return ORDEM.indexOf(a.como) - ORDEM.indexOf(c.como); });
    var boa = op.filter(function (q) { return q.ok && !q.sim; })[0] || null, sim = op.filter(function (q) { return q.ok && q.sim; })[0] || null, ruim = op.filter(function (q) { return !q.ok && q.motivo; });
    if (boa) return { ok: true, como: boa.como, ops: boa.ops, texto: boa.texto, avisos: boa.avisos, estado: boa.estado, soltas: boa.soltas, opcoes: op, alvo: alvo };
    return { ok: false, sim: sim, motivo: ruim.length ? ruim[ruim.length - 1].motivo : "não há como ligar sem mudar o caimento", opcoes: op, alvo: alvo };
  }
  function minuscula(s) { s = txt(s).replace(/\.$/, ""); return s.charAt(0).toLowerCase() + s.slice(1); }

  /* ================================================================ O QUE HÁ PERTO DA PONTA */
  function alvos(ctx, s, t, k, o) {
    var I = BI(), R = ctx._rede || (ctx._rede = I.rede(ctx.estado, ctx.avaliarFam)), P = t[k], ALC = num(o.alcance, GEO.alcance), L = [], usadas = {}, ins = ctx.estado.instalacoes || {};
    function perto(p) { return hz(p, P) <= ALC && Math.abs(p.y - P.y) <= GEO.altura; }
    function dirDe(c) { var v = c.dirTubo, h = v ? Math.sqrt(v.x * v.x + v.z * v.z) : 0; return h > 0.05 ? { x: v.x / h, z: v.z / h } : null; }   // hid:ok direção sem componente horizontal
    arr(R.ligacoes).forEach(function (l) { usadas[txt(l.alvo)] = 1; });
    arr(ctx._cons || (ctx._cons = I.conectoresDoEstado(ctx.estado, ctx.avaliarFam))).forEach(function (c) {
      if (c.sistema !== t.sistema || usadas[txt(c.id)] || !perto(c)) return; if (o.so && !o.so[txt(c.famInst)] && !o.so[txt(t.id)]) return;
      L.push({ tipo: "boca", id: txt(c.famInst), nome: txt(c.nome), d: d3(c, P), boca: { id: c.id, x: c.x, y: c.y, z: c.z, dn: num(c.dn, 0), papel: c.papel, famInst: c.famInst, dir: dirDe(c) } });
    });
    arr(ins.pecas).forEach(function (p) {
      var D = I.PECAS && I.PECAS[p.peca]; if (!D || arr(D.sistemas).indexOf(t.sistema) < 0 || (o.so && !o.so[txt(p.id)] && !o.so[txt(t.id)])) return;
      var bs = []; try { bs = HB() ? HB().bocas(ctx.estado, p) : []; } catch (e) { bs = []; }
      if (!arr(bs).length) { if (p.hub && hz(p.hub, P) <= ALC + p.hub.r) L.push({ tipo: "caixa", id: txt(p.id), nome: txt(p.nome || p.id), d: Math.max(0, hz(p.hub, P) - p.hub.r), peca: p }); return; }
      bs.forEach(function (b) { if (b.ocupada || !perto(b)) return; L.push({ tipo: "boca", id: txt(p.id), nome: txt(p.nome || p.id), d: d3(b, P), boca: { id: b.id, x: b.x, y: b.y, z: b.z, dn: num(b.dn, 0), papel: b.papel, dir: b.dir ? { x: b.dir.x, z: b.dir.z } : null } }); });
    });
    var sol = chaves(ctx.estado, ctx._soltas || (ctx._soltas = soltas(ctx.estado, ctx.avaliarFam)));
    trechos(ctx.estado).forEach(function (v) {
      if (v.id === t.id || v.sistema !== t.sistema || (o.so && !o.so[txt(v.id)] && !o.so[txt(t.id)])) return;
      var q = noSegmento(P, v), d = d3(q, P), sp = ["p1", "p2"].filter(function (w) { return sol[v.id + "|" + w]; })[0] || null; if (d > ALC || Math.abs(q.y - P.y) > GEO.altura) return;
      L.push({ tipo: "tubo", id: txt(v.id), d: d, solto: sp });
    });
    return L.sort(function (a, b) { return a.d - b.d; });
  }
  function noSegmento(P, v) { var a = v.p1, b = v.p2, u = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, L2 = u.x * u.x + u.y * u.y + u.z * u.z, s = L2 > 0 ? Math.max(0, Math.min(1, ((P.x - a.x) * u.x + (P.y - a.y) * u.y + (P.z - a.z) * u.z) / L2)) : 0; return { x: a.x + u.x * s, y: a.y + u.y * s, z: a.z + u.z * s }; }

  /* ================================================================ LIGAR PONTAS SOLTAS */
  /* a mesma família é avaliada dezenas de vezes numa proposta só (medido: 4,1 s dos 4,5 s sem a memória) */
  function contexto(ctx) {
    var f = ctx.avaliarFam || ctx.avaliar, m = {};
    return { estado: ctx.estado, ops: arr(ctx.ops), avaliarFam: function (a, b, i) { var k = a + "|" + b + "|" + JSON.stringify(i || {}); return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : (m[k] = f(a, b, i)); } };
  }
  function iniciar(ctx, o) {
    o = o || {}; var c = contexto(ctx), ids = null, S, T; if (!c.estado || !BI() || !BE()) return null; S = c._soltas = soltas(c.estado, c.avaliarFam); T = porId(trechos(c.estado));
    if (arr(o.ids).length) { ids = {}; o.ids.forEach(function (i) { ids[semEdit(i)] = 1; }); }
    var fila = S.map(function (s) { var t = T[txt(s.trecho)]; return { trecho: txt(s.trecho), sistema: s.sistema, ponta: t ? pontaDe(t, s) : null, x: s.x, y: s.y, z: s.z }; }).filter(function (s) {
      if (!s.ponta) return false; if (!ids || ids[s.trecho]) return true;
      return alvos(c, s, T[s.trecho], s.ponta, { so: ids }).length > 0;   /* a peça selecionada: as pontas soltas em volta dela */
    });
    return { c: c, o: o, ids: ids, fila: fila, total: fila.length, n: 0, itens: [], ops: [], mudou: {} };
  }
  function passo(st) {
    if (!st || !st.fila.length) return false; var s = st.fila.shift(), c = st.c, T = porId(trechos(c.estado)), t = T[s.trecho], it = { trecho: s.trecho, ponta: s.ponta, sistema: s.sistema, x: s.x, y: s.y, z: s.z, ok: false, texto: "", motivo: "", avisos: [] }, sim = null, mot = null; st.n++; st.itens.push(it);
    if (!t || !c._soltas.some(function (q) { return txt(q.trecho) === s.trecho && pontaDe(t, q) === s.ponta; })) { it.ok = true; it.junto = true; it.texto = "a ponta do tubo " + s.trecho + " fechou junto com outra"; return st.fila.length > 0; }
    var L = alvos(c, s, t, s.ponta, { so: st.ids, alcance: st.o.alcance }), n = 0;
    for (var i = 0; i < L.length && n < GEO.tentativas; i++) {
      var r = fechar(c, s, L[i], { recem: st.o.recem && st.o.recem[L[i].id] }); n++;
      if (r.ok) {
        it.ok = true; it.como = r.como; it.texto = r.texto; it.avisos = arr(r.avisos); it.alvo = L[i].id; st.ops = st.ops.concat(r.ops);
        st.c = { estado: r.estado, avaliarFam: c.avaliarFam, ops: c.ops.concat([{ op: "lote", id: "hp-" + st.n, ops: r.ops }]), _soltas: r.soltas }; return st.fila.length > 0;
      }
      if (!sim && r.sim) sim = r.sim; if (!mot) mot = (L[i].tipo === "tubo" ? "com o tubo " + L[i].id : "com " + (L[i].nome || L[i].id)) + ": " + r.motivo;
    }
    if (sim) { it.sim = { texto: sim.texto, ops: sim.ops }; it.motivo = "só liga mudando o caimento de tubo desenhado: " + sim.texto; }
    else it.motivo = mot || "nenhuma boca nem tubo de " + (BI().SISTEMAS[s.sistema] || { nome: s.sistema }).nome.toLowerCase() + " a até " + txt(num(st.o.alcance, GEO.alcance)).replace(".", ",") + " m";
    return st.fila.length > 0;
  }
  function fim(st) {
    var liga = st.itens.filter(function (i) { return i.ok; }), resta = st.itens.filter(function (i) { return !i.ok; });
    return { ok: liga.length > 0, total: st.total, ligam: liga.length, resta: resta, itens: st.itens, ops: st.ops, estado: st.c.estado,
      texto: !st.total ? "nenhuma ponta solta" : (liga.length ? (liga.length === 1 ? "1 ponta ligada" : liga.length + " pontas ligadas") : "nenhuma ponta ligada") + (resta.length ? "; " + (resta.length === 1 ? "1 continua solta" : resta.length + " continuam soltas") : "") };
  }
  /* "ali a rede acaba": continua fora do modelo + saída livre (os dois campos que já existem, os mesmos do barrilete e da espera da máquina). ⚠ Só o "continua" não bastava: o
     conectividade aceita essa marca apenas onde a espera é provável (o topo da água, a jusante do esgoto), e a ponta que a pessoa declarou continuava em vermelho. */
  function fimDaRede(ctx, id) {
    var c = contexto(ctx), S = soltas(c.estado, c.avaliarFam).filter(function (q) { return txt(q.trecho) === txt(id); }), t = porId(trechos(c.estado))[txt(id)], o, k; if (!S.length || !t) return { ok: false, motivo: "o tubo " + id + " não tem ponta solta" };
    k = S.length > 1 ? "ambos" : pontaDe(t, S[0]); if (t.continua && t.continua !== k) k = "ambos"; o = HE()._int.opCompleta(t, t.p1, t.p2); o.continua = k; o.saidaLivre = "fim da rede";
    /* a mesma régua da espera (BimInst.esperaPermitida): boca livre a até 15 cm, no prolongamento do tubo, é tubo que não chegou. Lá só entra a primeira boca livre de cada caixa; aqui, todas */
    var falta = S.some(function (s) { var kk = pontaDe(t, s), P = t[kk], Q = t[outra(kk)], L = d3(P, Q) || 1; return alvos(c, s, t, kk, { alcance: GEO.espera }).some(function (a) { var b = a.boca, d = b && d3(b, P); return b && (d <= BI().TOL || (d <= GEO.espera && ((b.x - P.x) * (P.x - Q.x) + (b.y - P.y) * (P.y - Q.y) + (b.z - P.z) * (P.z - Q.z)) / (d * L) >= 0.9)); }); });   // hid:ok cosseno do prolongamento
    c._soltas = null;
    if (falta || soltas(aplicar(c, [o]), c.avaliarFam).some(function (q) { return txt(q.trecho) === txt(id); })) return { ok: false, motivo: "há uma boca ou outro tubo do mesmo sistema logo à frente dela: use Ligar a ponta solta" };
    return { ok: true, ops: [o], ponta: k };
  }
  function propor(ctx, o) { var st = iniciar(ctx, o); if (!st) return { ok: false, total: 0, ligam: 0, resta: [], itens: [], ops: [], texto: "o motor das instalações não carregou" }; while (passo(st)) {} return fim(st); }

  /* ================================================================ O ÍMÃ DE QUEM ACABOU DE PÔR A PEÇA (ou puxar a ponta)
   * ctx = o modelo ANTES da op. → null | { op (lote com a ligação), texto, como, opcoes, ponta, alvo } */
  function aoPor(ctx, op, o) {
    var c0 = contexto(ctx), r = aoPorEm(c0, op), t, v, q, L, k, bom; if (!r || !op || op.op !== "familia" || !r.ligou) return r;
    /* ⚠ A PEÇA VAI À ESPERA, E NÃO A REDE À PEÇA (medido na tela, 30/12/2026): a bacia posta 10 cm ao lado da espera arrastava seis tubos e a caixa de inspeção lá fora. A peça
       acabou de ser posta e ainda não tem nada preso nela: ela corre de lado, rente à parede, e o que sobra (para a frente ou para trás) é do tubo. Só entra quando mexe em menos coisa. */
    v = aoLado(c0, op, r); if (!v) return r; q = aoPorEm(c0, v.op); L = mexe(r); if (q && !q.ligou) return r;
    if (!q) q = { op: v.op, texto: "", avisos: [], n: r.n, restam: soltas(BE().aplicar(copia(c0.ops.concat([v.op]))), c0.avaliarFam).length };   /* no lugar novo a peça já nasce ligada */
    k = q.op === v.op ? 0 : mexe(q); if (q.restam > r.restam || k >= L) return r;
    t = "a peça andou " + cm(v.d) + " cm para o lado, até a espera" + (q.texto ? "; " + q.texto : ""); bom = { como: "peca", nome: NOME.peca, ok: true, sim: false, base: v.op, ops: q.op === v.op ? [] : q.op.ops.slice(1), texto: t, avisos: q.avisos };
    return { op: { op: "lote", id: "ima-" + op.id, origem: "hid-ima", pedido: t, ops: [v.op].concat(bom.ops) }, ligou: true, texto: t, como: "peca", n: q.n, restam: q.restam, opcoes: [bom].concat(r.opcoes.map(function (x) { if (x.como === "todas") x.nome = NOME.rede; return x; })), ponta: r.ponta, alvo: r.alvo, base: op, avisos: q.avisos };
  }
  /* quantas peças e tubos que já estavam ali a ligação mexe */
  function mexe(r) { var m = {}; arr(r.op.ops).slice(1).forEach(function (q) { arr(q.ids).concat(q.id != null ? [q.id] : []).forEach(function (i) { m[txt(i)] = 1; }); }); return Object.keys(m).length; }
  /* a peça ao lado: de lado = atravessado à boca (ou à largura da peça, na boca que olha para baixo). Não entra em parede nem em outra peça */
  function aoLado(c0, op, r) {
    var b = r.alvo && r.alvo.tipo === "boca" ? r.alvo.boca : null, a = num(op.rotY, 0), u, s, N, I = BI(); if (!b || b.famInst == null) return null; u = b.dir ? { x: -b.dir.z, z: b.dir.x } : { x: Math.cos(a), z: -Math.sin(a) };
    s = (r.ponta.x - b.x) * u.x + (r.ponta.z - b.z) * u.z; if (Math.abs(s) < GEO.noEixo || Math.abs(s) > GEO.ima) return null; N = copia(op); N.x = r4(num(op.x, 0) + u.x * s); N.z = r4(num(op.z, 0) + u.z * s);
    function vol(q) { return I.volumesFamilias({ familias: [q] }, c0.avaliarFam)[0]; }
    var A = vol(op), B2 = vol(N), H = dep("HidImplantacao", "./hidimplantacao.js"), V = [], ruim; if (!A || !B2) return { op: N, d: s };
    try { V = arr(H && H._int.paredes(c0.estado, {})).filter(function (w) { return !(w.altura > 0) || (w.base < A.y1 && w.base + w.altura > A.y0); }).map(function (w) { var L = hz(w.p1, w.p2) || 1; return { cx: (w.p1.x + w.p2.x) / 2, cz: (w.p1.z + w.p2.z) / 2, ux: (w.p2.x - w.p1.x) / L, uz: (w.p2.z - w.p1.z) / L, hl: L / 2, hw: w.esp / 2 }; }); } catch (e) { V = []; }
    V = V.concat(I.volumesFamilias(c0.estado, c0.avaliarFam).filter(function (w) { return w.y0 < A.y1 && w.y1 > A.y0; })); ruim = V.some(function (w) { return entra(B2, w) > entra(A, w) + GEO.lado; });
    return ruim ? null : { op: N, d: s };
  }
  /* o quanto dois retângulos em planta entram um no outro (0 = não se tocam) */
  function entra(a, b) {
    var m = Infinity; [a, b].forEach(function (q) { [[q.ux, q.uz], [-q.uz, q.ux]].forEach(function (e) {
      function meia(w) { return w.hl * Math.abs(w.ux * e[0] + w.uz * e[1]) + w.hw * Math.abs(-w.uz * e[0] + w.ux * e[1]); }
      m = Math.min(m, meia(a) + meia(b) - Math.abs((a.cx - b.cx) * e[0] + (a.cz - b.cz) * e[1]));
    }); }); return Math.max(0, m);
  }
  function aoPorEm(c0, op) {
    var ins = c0.estado && c0.estado.instalacoes, id = op && op.id != null ? txt(op.id) : "", novo, puxou; if (!ins || !id || !trechos(c0.estado).length) return null;
    var T0 = porId(trechos(c0.estado)); novo = (op.op === "familia" && !porId(c0.estado.familias)[id]) || (op.op === "peca" && !porId(ins.pecas)[id]); puxou = op.op === "trecho" && !!T0[id];
    if (!novo && !puxou) return null; if (["kit", "kitParte", "amb", "rede", "predio"].some(function (m) { return op[m] != null; })) return null;
    var S = c0._soltas = soltas(c0.estado, c0.avaliarFam); if (!S.length && !puxou) return null;
    if (novo && !S.some(function (s) { return hz(s, op) <= GEO.ima + 1; })) return null;   // hid:ok 1 m: a maior peça, do centro à boca
    var c = { estado: BE().aplicar(copia(c0.ops.concat([op]))), avaliarFam: c0.avaliarFam, ops: c0.ops.concat([op]) }, so = {}, rec = {}, feitos = [], oferta = null, tentou = {}; so[id] = 1; rec[id] = 1; c._soltas = soltas(c.estado, c.avaliarFam);
    function perto() {   /* as pontas soltas a até GEO.ima da peça (ou a ponta puxada), da mais perto para a mais longe */
      var T = porId(trechos(c.estado)), L = []; c._soltas.forEach(function (s) {
        var t = T[txt(s.trecho)], k = t && pontaDe(t, s); if (!t || (puxou && (txt(t.id) !== id || d3(t[k], T0[id][k]) < 1e-4))) return;   // hid:ok zero numérico
        alvos(c, s, t, k, { so: so, alcance: GEO.ima }).forEach(function (a) { var ch = t.id + k + a.tipo + a.id + (a.boca ? a.boca.id : ""); if ((a.tipo !== "tubo" || (puxou && a.d <= GEO.encosta)) && !tentou[ch]) L.push({ s: { trecho: txt(t.id), ponta: k, x: s.x, y: s.y, z: s.z }, a: a, ch: ch }); });
      });
      return L.sort(function (a, b) { return a.a.d - b.a.d; });
    }
    /* a bacia tem esgoto e água: liga todas as pontas que estão ali, uma por vez, cada uma no modelo que já tem as anteriores */
    for (var v = 0; v < GEO.tentativas * 2; v++) {   // hid:ok duas voltas por ponta possível
      var q = perto()[0], r; if (!q) break; tentou[q.ch] = 1; r = fechar(c, q.s, q.a, { recem: !puxou, todas: true });
      if (r.ok) { feitos.push({ r: r, q: q }); c = { estado: r.estado, avaliarFam: c.avaliarFam, ops: c.ops.concat([{ op: "lote", id: "hp-ima" + v, ops: r.ops }]), _soltas: r.soltas }; } else if (r.sim && !oferta) oferta = { r: r, q: q };
    }
    if (!feitos.length && !oferta) return null;
    if (!feitos.length) return { op: op, ligou: false, texto: oferta.r.sim.texto, como: null, opcoes: oferta.r.opcoes, ponta: oferta.q.s, alvo: oferta.q.a, base: op, avisos: [] };
    var p0 = feitos[0], ops = [], tx = [], av = []; feitos.forEach(function (f) { ops = ops.concat(f.r.ops); tx.push(f.r.texto); av = av.concat(arr(f.r.avisos)); }); tx = tx.join("; ");
    return { op: { op: "lote", id: "ima-" + id, origem: "hid-ima", pedido: tx, ops: [op].concat(ops) }, ligou: true, texto: tx, como: feitos.length > 1 ? "todas" : p0.r.como, n: feitos.length, restam: c._soltas.length,
      opcoes: feitos.length > 1 ? [{ como: "todas", nome: "Ligar as " + feitos.length + " pontas", ok: true, sim: false, ops: ops, texto: tx, avisos: av }] : p0.r.opcoes, ponta: p0.q.s, alvo: p0.q.a, base: op, avisos: av };
  }

  var HidPontas = { VERSAO: 1, GEO: GEO, ORDEM: ORDEM, NOME: NOME, PROF_MAX: PROF_MAX, soltas: soltas, fechar: fechar, alvos: function (ctx, s, o) { var c = contexto(ctx), t = porId(trechos(c.estado))[txt(s.trecho)]; return t ? alvos(c, s, t, s.ponta || pontaDe(t, s), o || {}) : []; },
    iniciar: iniciar, passo: passo, fim: fim, propor: propor, aoPor: aoPor, fimDaRede: fimDaRede, _int: { curvas: curvas, reto: reto, naCaixa: naCaixa, conferir: conferir, contexto: contexto } };
  global.HidPontas = HidPontas;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPontas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
