/* =====================================================================
 * hidmistura.js (HidMistura) — TODO PONTO QUE RECEBE ÁGUA FRIA E ÁGUA QUENTE GANHA O MISTURADOR. ES5, puro. 29/12/2026.
 *
 * Pedido do Rogério: "Sempre que tem água quente e água fria, tem um misturador. (...) E para não acontecer de uma tubulação ficar topando
 * na outra, tem que ter a curva de transposição. Isso aqui tem que ser automático, tá? Sempre que tiver água quente, tem que ficar certinho."
 *
 * Como era: a fria subia sozinha até o chuveiro, com o registro de pressão no caminho, e a quente parava num ponto a +1,00 m, sem se juntar.
 * Como fica: a peça de js/hidmistfam.js entra na parede, centrada no braço do chuveiro; a quente chega pela ESQUERDA e a fria pela DIREITA de
 * quem olha, na mesma altura e no entre eixos do catálogo; da peça sai UM tubo, o da água misturada, até o braço. O registro de pressão avulso
 * sai, porque os dois registros (ou o monocomando) são da própria peça.
 *
 *   precisa(estado, aval)              os pontos com as duas águas → [{ famInst, famId, cenario, montado, motivo }]
 *   montar(ctx, famInst, o)            as ops que montam o misturador deste ponto → { ok, ops, texto, avisos, curvas, folga, motivo }
 *                                      ctx = { estado, avaliarFam, ops } · o.forma = "dois" (padrão) | "mono" | "ppr" · o.validar(ops) → false recusa a solução
 *   montarTodos(ctx, o)                o mesmo para todos (ou o.escopo = [ids]); cada um no modelo já montado do anterior
 *   cruzamentos(estado, o)             os cruzamentos de tubos de água que se tocam e estão sem a curva de transposição
 *   transpor(ctx, c)                   as ops que resolvem um deles (a curva; sem peça no DN, o motivo)
 *   folgas(estado, filtro)             a folga entre cada par de tubos de água (distância entre os eixos menos os raios), do menor para o maior
 *   desfazer(ops, estado, ids)         as ops que tiram o que este motor pôs e devolvem a rede como era antes (o Traçar de novo usa)
 *   desfeito(ops, estado, ids)         o mesmo, com { ops, pontos, semVolta: [os pontos em que a rede foi mexida depois e não dá para devolver] }
 *   cruzarTodos(ctx, o)                resolve em série os cruzamentos dos tubos de o.escopo → { ops, curvas, desvios, recusas }
 *
 * ⚠ DECISÃO: a ÁGUA MISTURADA é do sistema "agua_quente". Um sistema novo entraria em cerca de 80 arquivos (cálculo, cor, prancha, orçamento, IFC) e
 * o tubo é o mesmo: PPR ou CPVC, porque pode passar água quente pura. O cálculo não a confunde com a rede quente: js/hidgrafo.js tira do grafo os
 * trechos depois da boca "mist" (a perda deles entra na pressão exigida na entrada do misturador, js/hidaf.js).
 *
 * ⚠ GERAR PRANCHA NUNCA CHAMA ISTO. Quem chama é o Traçar (js/hidkitui.js) e o Corrigir (js/hidcriterios.js), sempre com a prévia e um Ctrl+Z.
 *
 * O PLANO DE CÁLCULO. Tudo é pensado na parede: u para a direita de quem olha, v para cima, w para dentro da parede, a partir do ponto do chuveiro.
 * Cada água chega por um tubo que já existe (o ramal deitado ou a descida); o fim dele é aparado ou esticado no próprio eixo e um caminho curto, só com
 * joelhos de 90°, leva até a boca da peça. Como a rede e a peça quase nunca estão na mesma profundidade, uma das pernas do caminho vai de uma profundidade
 * à outra: girar os dois joelhos em volta do tubo faz isso sem peça nenhuma. Testam-se as alturas e as posições e fica a de menor custo.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, arq) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HMF() { return dep("HidMistFam", "./hidmistfam.js"); }
  function HT() { return dep("HidTransp", "./biminsttransp.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok décimo de milímetro
  function fm(v, c) { return v.toFixed(c == null ? 2 : c).replace(".", ","); }

  /* hid:geometria-inicio — folgas de montagem e alcances da busca (m); nenhum é valor de norma */
  var GEO = {
    perna: 0.07,            /* a menor perna entre dois joelhos: do centro à face 32,5 mm no DN 25 (js/biminstgeodados.js, joelho90), duas vezes, e 5 mm de tubo */
    entrada: 0.075,         /* da boca da peça ao joelho: o joelho mais o adaptador de rosca */
    folga: 0.005,           /* o mínimo entre as paredes de dois tubos que não se ligam (menos que isto é interferência na obra) */
    folgaBoa: 0.010,        /* abaixo disto o caminho custa mais: a conexão é 9 mm mais larga que o tubo */
    corpo: 0.006,           /* entre um tubo e o corpo da peça */
    mesmaProf: 0.002,       /* diferença de profundidade que o tubo vence sem joelho */
    face: 0.004,            /* cobertura mínima entre o tubo e a face da parede */
    raio: 2.5,              /* só entram na conferência os tubos a até esta distância do ponto */
    margemCurva: 0.02,      /* tubo reto que sobra entre a curva de transposição e a conexão vizinha */
    desvio: [[0.07, 90], [0.05, 45]],   /* sem a curva no material: o quanto o tubo sai do eixo e o ângulo dos quatro joelhos (a de 45° cabe na parede em que a de 90° não cabe) */
    meioDesvio: 0.045,      /* do cruzamento ao joelho do desvio, no mínimo (o trecho do meio tem duas vezes isto) */
    descer: [0.75, 1.20],   /* o misturador fica entre 0,75 e 1,20 m abaixo do braço do chuveiro (braço a 2,10: comando entre 0,90 e 1,35) */
    alvo: 1.00,             /* o meio dessa faixa: 1,10 m do piso com o braço a 2,10; a tabela da Tigre (Manual Técnico 2025, p. 40) dá registro a 1,10 m */
    alcance: [0.075, 0.09, 0.11, 0.14, 0.18, 0.24, 0.32],
    tomada: [0.10, 0.12, 0.15, 0.20, 0.28, 0.40]
  };
  /* `torto`: a perna comprida que troca de profundidade aparece inclinada no corte e no 3D. Passar por trás assim economiza a curva de transposição, mas o encanador faz
     o tubo no prumo e põe a curva: por isso custa mais que ela */
  var CUSTO = { joelho: 1, te: 0.6, curva: 1.4, metro: 1.2, torto: 2.0, apertado: 0.8, altura: 2.0 };
  /* hid:geometria-fim */
  var CURVA = "cx:curva_transposicao", CH = "hid-chuveiro";

  /* ---------------------------------------------------------------- vetores */
  function V(a, b) { return { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }; }
  function pe(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function d3(a, b) { var v = V(a, b); return Math.sqrt(pe(v, v)); }
  function uni(v) { var L = Math.sqrt(pe(v, v)) || 1; return { x: v.x / L, y: v.y / L, z: v.z / L }; }
  function mais(a, d, s) { return { x: a.x + d.x * s, y: a.y + d.y * s, z: a.z + d.z * s }; }
  /* a menor distância entre dois segmentos (onde.P recebe o meio do ponto mais próximo) */
  function segSeg(p1, q1, p2, q2, onde) {
    var d1 = V(p1, q1), d2 = V(p2, q2), r = V(p2, p1), a = pe(d1, d1), e = pe(d2, d2), f = pe(d2, r), s, t;
    if (a <= 1e-12 && e <= 1e-12) return d3(p1, p2);                         // hid:ok segmento sem comprimento
    if (a <= 1e-12) { s = 0; t = Math.max(0, Math.min(1, f / e)); }          // hid:ok idem
    else {
      var c = pe(d1, r);
      if (e <= 1e-12) { t = 0; s = Math.max(0, Math.min(1, -c / a)); }       // hid:ok idem
      else {
        var b = pe(d1, d2), den = a * e - b * b;
        s = den > 1e-12 ? Math.max(0, Math.min(1, (b * f - c * e) / den)) : 0;   // hid:ok paralelos
        t = (b * s + f) / e;
        if (t < 0) { t = 0; s = Math.max(0, Math.min(1, -c / a)); } else if (t > 1) { t = 1; s = Math.max(0, Math.min(1, (b - c) / a)); }
      }
    }
    var A = mais(p1, d1, s), Bq = mais(p2, d2, t); if (onde) onde.P = { x: (A.x + Bq.x) / 2, y: (A.y + Bq.y) / 2, z: (A.z + Bq.z) / 2 };
    return d3(A, Bq);
  }

  /* ---------------------------------------------------------------- o modelo */
  function trechosDe(e) { return arr(e && e.instalacoes && e.instalacoes.trechos); }
  function acessoriosDe(e) { return arr(e && e.instalacoes && e.instalacoes.acessorios); }
  function agua(t) { return !!t && (t.sistema === "agua_fria" || t.sistema === "agua_quente"); }
  function deM(t) { var T = HT(); return (T && T.deDe ? T.deDe(t) : num(t.dn, 0)) / 1000; }   // hid:ok mm → m
  function famDe(e, id) { return arr(e && e.familias).filter(function (f) { return String(f.id) === String(id); })[0] || null; }
  function avalDe(aval, fi) { try { return typeof aval === "function" ? aval(fi.famId, fi.tipoId, fi.inst || {}) : null; } catch (e) { return null; } }
  /* o estado depois das ops: as instalações pelo motor (HidSelecao.simular) e as famílias aqui, porque o simular só trata as instalações */
  function simular(estado, ops) {
    var HS = dep("HidSelecao", "./hidselecao.js"), e = HS && HS.simular ? HS.simular(estado, ops) : estado, fams = arr(e.familias).map(function (f) { return f; }), mudou = false;
    (function rec(L) {
      arr(L).forEach(function (o) {
        if (!o) return; if (o.op === "lote") { rec(o.ops); return; }
        if (o.op === "familia") { fams = fams.filter(function (f) { return String(f.id) !== String(o.id); }); fams.push({ id: o.id, famId: o.famId, tipoId: o.tipoId || "", x: num(o.x, 0), y: num(o.y, 0), z: num(o.z, 0), rotY: num(o.rotY, 0), inst: cp(o.inst || {}), host: null, nivelId: o.nivelId }); mudou = true; }
        else if (o.op === "instancia") { fams = fams.map(function (f) { if (String(f.id) !== String(o.id)) return f; var g = cp(f); if (o.tipoId != null) g.tipoId = String(o.tipoId); Object.keys(o.inst || {}).forEach(function (k) { g.inst[k] = o.inst[k]; }); return g; }); mudou = true; }
        else if (o.op === "apagar" && famDe({ familias: fams }, o.id)) { fams = fams.filter(function (f) { return String(f.id) !== String(o.id); }); mudou = true; }
      });
    })(ops);
    if (!mudou) return e;
    var out = {}; Object.keys(e).forEach(function (k) { out[k] = e[k]; }); out.familias = fams; return out;
  }

  /* ---------------------------------------------------------------- quem precisa */
  /* CENÁRIOS. O chuveiro (e a banheira com ducha) leva a peça de embutir. O lavatório, a pia e a cuba têm o misturador DENTRO da própria família (de mesa ou de parede, com os
     dois engates): quando a família tem o ponto quente, a peça desenhada já é o misturador (js/familiasagua.js, js/familiasmobcoz.js) e não há tubo misturado na parede. */
  function cenarioDe(fi, av) {
    if (!fi) return null;
    if (fi.famId === CH) { var v = (av && av.valores) || {}; return v.Eletrico ? null : "chuveiro"; }
    if (HMF() && HMF().ehMisturador(fi.famId)) return null;
    if (fi.famId === "hid-ducha-higienica") return "ducha_higienica";
    if (/bancada|cuba|lavatorio|pia|misturador|tanque/.test(String(fi.famId))) return "metal_proprio";
    return "outro";
  }
  function doisSistemas(av) {
    var c = arr(av && av.conectores); return { af: c.filter(function (k) { return k.sistema === "agua_fria"; })[0] || null, aq: c.filter(function (k) { return k.sistema === "agua_quente"; })[0] || null };
  }
  /* os misturadores que servem o aparelho `id` */
  function servindo(estado, id) { var M = HMF(); return arr(estado && estado.familias).filter(function (f) { return M && M.ehMisturador(f.famId) && f.inst && String(f.inst.Ponto || "") === String(id); }); }
  function comTubo(estado, p, sis) { var B = BI(), tol = B ? B.TOL_CONECTOR : 0.03; return trechosDe(estado).some(function (t) { return t.sistema === sis && (d3(t.p1, p) <= tol || d3(t.p2, p) <= tol); }); }   // hid:ok tolerância de ponta (m)
  function precisa(estado, aval) {
    var B = BI(), out = []; if (!B) return out;
    var con = B.conectoresDoEstado(estado, aval), porFam = {};
    con.forEach(function (k) { var o = porFam[k.famInst] = porFam[k.famInst] || { af: [], aq: [] }; if (k.sistema === "agua_fria") o.af.push(k); else if (k.sistema === "agua_quente") o.aq.push(k); });
    arr(estado && estado.familias).forEach(function (fi) {
      var o = porFam[fi.id]; if (!o || !o.af.length || !o.aq.length) return;
      var cen = cenarioDe(fi, avalDe(aval, fi)); if (!cen || cen === "outro") return;
      var af = o.af.some(function (k) { return comTubo(estado, k, "agua_fria"); }), aq = o.aq.some(function (k) { return comTubo(estado, k, "agua_quente"); });
      out.push({ famInst: String(fi.id), famId: fi.famId, cenario: cen, comAF: af, comAQ: aq, montado: cen === "metal_proprio", ponto: { x: o.aq[0].x, y: o.aq[0].y, z: o.aq[0].z } });
    });
    return out;
  }

  /* ---------------------------------------------------------------- a parede do ponto */
  function quadro(fi) {
    var r = num(fi.rotY, 0), c = Math.cos(r), s = Math.sin(r), U = { x: c, y: 0, z: -s }, W = { x: -s, y: 0, z: -c };   /* u = X local (direita de quem olha); w = −Z local (para dentro da parede) */
    return {
      U: U, W: W,
      L: function (p) { var d = { x: p.x - fi.x, y: p.y - fi.y, z: p.z - fi.z }; return { x: d.x * U.x + d.z * U.z, y: d.y, z: d.x * W.x + d.z * W.z }; },
      M: function (q) { return { x: r4(fi.x + U.x * q.x + W.x * q.z), y: r4(fi.y + q.y), z: r4(fi.z + U.z * q.x + W.z * q.z) }; }
    };
  }
  /* a parede em cuja face o ponto está: espessura e até onde ela vai para cada lado (null = parede não modelada) */
  function paredeDe(estado, fi, Q) {
    var melhor = null;
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== "parede" || !(c.comprimento > 0) || !(c.espessura > 0)) return;
      var r = num(c.rotY, 0), a = { x: Math.cos(r), y: 0, z: -Math.sin(r) }, n = { x: Math.sin(r), y: 0, z: Math.cos(r) };
      if (Math.abs(a.x * Q.U.x + a.z * Q.U.z) < 0.99) return;                                                         // hid:ok parede na direção do ponto (cosseno)
      var d = { x: fi.x - c.cx, y: 0, z: fi.z - c.cz }, uu = pe(d, a), ww = Math.abs(pe(d, n)) - c.espessura / 2, longe = Math.abs(uu) - c.comprimento / 2;
      if (longe > 0 || Math.abs(ww) > 0.05) return;                                                                   // hid:ok o ponto na face, com 5 cm de tolerância
      if (melhor && Math.abs(ww) >= melhor.d) return;
      var sg = a.x * Q.U.x + a.z * Q.U.z > 0 ? 1 : -1;
      melhor = { d: Math.abs(ww), esp: c.espessura, u0: sg > 0 ? -c.comprimento / 2 - uu : uu - c.comprimento / 2, u1: sg > 0 ? c.comprimento / 2 - uu : uu + c.comprimento / 2, id: c.id };
    });
    return melhor;
  }

  /* ---------------------------------------------------------------- a rede que chega no ponto */
  /* A CAUDA: do ponto do aparelho para trás, o que sai junto com ele (o toco na parede e, na fria, a subida com o registro de pressão), e o tubo que alimenta.
     `serve`: o tubo que alimenta continua servindo outro ponto? (então não se apara: tira-se um tê dele) */
  function cauda(estado, P, sis, Q, sobe, o) {
    o = o || {}; var ign = o.ignorar || {};
    var B = BI(), tol = B.TOL, tolC = B.TOL_CONECTOR, ts = trechosDe(estado).filter(function (t) { return t.sistema === sis && !ign[t.id]; }), acs = acessoriosDe(estado).filter(function (a) { return a.sistema === sis; });
    var tira = {}, acTira = [], cur = P, ult = null, n = 0, dnP = null, matP = null;
    function emP(p, q, k) { return d3(p, q) <= k; }
    function pontasEm(p, k) { return ts.filter(function (t) { return !tira[t.id] && (emP(t.p1, p, k) || emP(t.p2, p, k)); }); }
    function passa(p) { return ts.filter(function (t) { return !tira[t.id] && !emP(t.p1, p, tol) && !emP(t.p2, p, tol) && segSeg(p, p, t.p1, t.p2) <= tol; }); }
    function acEm(p) { return acs.filter(function (a) { return acTira.indexOf(a) < 0 && a.a && a.b && (emP(a.a, p, tol) || emP(a.b, p, tol)); })[0] || null; }
    var T0 = pontasEm(P, tolC)[0]; if (!T0) return { ok: false, motivo: "nenhum tubo chega neste ponto" };
    var t = T0;
    while (t && n++ < 12) {                                                                                          // hid:ok trava de repetição
      var q1 = emP(t.p1, cur, n === 1 ? tolC : tol), perto = q1 ? t.p1 : t.p2, longe = q1 ? t.p2 : t.p1, d = Q.L({ x: longe.x, y: longe.y, z: longe.z }), a = Q.L(perto), dl = uni(V(a, d));
      if (n === 1) { dnP = t.dn; matP = t.material; }
      var toco = Math.abs(dl.z) > 0.9, subida = sobe && Math.abs(dl.y) > 0.9 && dl.y < 0;                              // hid:ok cosseno com o eixo: perpendicular à parede; descendo do ponto
      if (!toco && !subida) return { ok: true, tira: Object.keys(tira), acTira: acTira, T: t, livre: perto, fonte: longe, dn: ult ? ult.dn : t.dn, dnPonto: dnP, material: t.material, serve: false, ts: ts };
      tira[t.id] = 1; ult = t; cur = longe; dnP = Math.max(num(dnP, 0), t.dn);
      var ac = acEm(cur), outros = pontasEm(cur, tol), pas = passa(cur);
      if (ac && !outros.length && !pas.length) {
        /* o registro no caminho: o de pressão da fria sai (o misturador já tem os dele); o de gaveta fica onde está, e o tubo depois dele é o que alimenta */
        if (!/pressao/.test(String(ac.acessorio || ac.famId))) return { ok: false, motivo: "há um registro (" + ac.id + ") entre o ponto e o ramal: tire-o ou mude-o de lugar" };
        acTira.push(ac); cur = emP(ac.a, cur, tol) ? ac.b : ac.a; outros = pontasEm(cur, tol); pas = passa(cur);
      }
      var todos = outros.concat(pas);
      /* BANHEIROS DE COSTAS: a descida que servia os dois já foi aparada para o primeiro; o segundo sai de um tê nela (o.fonte = o tubo que alimentava os dois) */
      if (!todos.length && o.fonte) { var tf = ts.filter(function (q) { return String(q.id) === String(o.fonte); })[0]; if (tf) return { ok: true, tira: Object.keys(tira), acTira: acTira, T: null, no: null, candidatos: [tf], dn: ult.dn, dnPonto: dnP, material: ult.material, serve: true, ts: ts }; }
      if (!todos.length) return { ok: false, motivo: "o tubo que alimenta o ponto termina solto" };
      if (todos.length === 1 && outros.length === 1) { t = outros[0]; continue; }
      return { ok: true, tira: Object.keys(tira), acTira: acTira, T: null, no: cur, candidatos: todos, dn: ult.dn, dnPonto: dnP, material: ult.material, serve: true, dirNo: { x: a.x - d.x, y: a.y - d.y, z: a.z - d.z }, ts: ts };
    }
    return { ok: false, motivo: "não achei o tubo que alimenta o ponto" };
  }
  /* as linhas de onde dá para sair: { t, eixo "u"|"v", S (o lado da fonte), E (a ponta), livre (a ponta se apara ou estica) } no referencial da parede */
  function linhas(K, Q) {
    var out = [];
    function eixoDe(a, b) { var d = uni(V(a, b)); return Math.abs(d.x) > 0.999 ? "u" : (Math.abs(d.y) > 0.999 ? "v" : null); }   // hid:ok ao longo da parede ou na vertical (cosseno)
    if (!K.serve) { var S = Q.L(K.fonte), E = Q.L(K.livre), ex = eixoDe(S, E); if (ex) out.push({ t: K.T, eixo: ex, S: S, E: E, livre: true, pontaP1: d3(K.T.p1, K.livre) <= d3(K.T.p2, K.livre) }); return out; }
    K.candidatos.forEach(function (t) { var a = Q.L(t.p1), b = Q.L(t.p2), ex2 = eixoDe(a, b); if (ex2) out.push({ t: t, eixo: ex2, S: a, E: b, livre: false, no: K.no ? Q.L(K.no) : null }); });
    return out;
  }

  /* ---------------------------------------------------------------- os caminhos até a boca */
  /* lado = +1 (fria, à direita) ou −1 (quente, à esquerda) · I = a boca da peça. Cada caminho: { pts:[…] a partir da tomada, linha, novoE (a ponta aparada), te, torto } */
  function caminhos(ls, I, lado) {
    var out = [];
    function eps(a, b) { return Math.abs(a - b) <= GEO.mesmaProf; }
    ls.forEach(function (l) {
      var S = l.S, E = l.E, s;
      /* onde a tomada pode cair no eixo do tubo que já existe. Livre: qualquer lugar depois de uma perna a partir da fonte (apara ou estica). Tubo que serve outro: só dentro dele */
      function pode(c, k) {
        var s0 = k === "u" ? S.x : S.y, e0 = k === "u" ? E.x : E.y, sen = e0 >= s0 ? 1 : -1;
        if (l.livre) return (c - s0) * sen >= GEO.perna;
        if (l.no && Math.abs(c - (k === "u" ? l.no.x : l.no.y)) <= 0.001) return true;                               // hid:ok o próprio nó (o tê que já existia)
        return (c - s0) * sen >= GEO.perna && (e0 - c) * sen >= GEO.perna;
      }
      if (l.eixo === "u") {
        /* o ramal já na altura e na profundidade da boca, vindo do lado certo: entra reto */
        if (l.livre && eps(S.y, I.y) && eps(S.z, I.z) && (S.x - I.x) * lado > GEO.entrada && (E.x - S.x) * lado < 0) out.push({ linha: l, novoE: { x: I.x, y: S.y, z: S.z }, pts: [], joelhos: 0 });
        if (Math.abs(S.y - I.y) >= GEO.perna) GEO.alcance.forEach(function (al) {
          var uj = I.x + lado * al; if (!pode(uj, "u")) return;
          var A = { x: uj, y: S.y, z: S.z }, J = { x: uj, y: I.y, z: I.z };
          out.push({ linha: l, novoE: l.livre ? A : null, te: !l.livre, pts: [A, J, I], joelhos: 1 + (l.livre ? 1 : 0) });
        });
      } else {
        /* a descida já no lado certo e na profundidade da boca: desce até a altura dela e vira */
        if ((S.x - I.x) * lado >= GEO.entrada - 1e-6 && eps(S.z, I.z) && pode(I.y, "v")) { var J0 = { x: S.x, y: I.y, z: S.z }; out.push({ linha: l, novoE: l.livre ? J0 : null, te: !l.livre, pts: [J0, I], joelhos: l.livre ? 1 : 0 }); }   // hid:ok tolerância numérica
        var sinal = l.livre ? (S.y > E.y ? 1 : -1) : 0;
        GEO.tomada.forEach(function (tm) {
          for (s = -1; s <= 1; s += 2) {
            if (sinal && s !== sinal) continue;
            var vt = I.y + s * tm; if (!pode(vt, "v")) continue;
            GEO.alcance.forEach(function (al2) {
              var uj2 = I.x + lado * al2, A2 = { x: S.x, y: vt, z: S.z }, B2 = { x: uj2, y: vt, z: I.z }, J2 = { x: uj2, y: I.y, z: I.z };
              if (d3(A2, B2) < GEO.perna) return;
              out.push({ linha: l, novoE: l.livre ? A2 : null, te: !l.livre, pts: [A2, B2, J2, I], joelhos: 2 + (l.livre ? 1 : 0) });
            });
          }
        });
      }
    });
    out.forEach(function (c) { c.comp = 0; c.torto = 0; for (var i = 1; i < c.pts.length; i++) { var a = c.pts[i - 1], b = c.pts[i], dz = Math.abs(a.z - b.z), L = d3(a, b); c.comp += L; if (dz > 0.012 && L > 0.2) c.torto++; else if (dz > 0.012) c.torto += 0.15; } });   // hid:ok perna de mais de 20 cm com mais de 12 mm de desvio; a curta é o joelho girado
    return out;
  }

  /* os segmentos de um caminho, com a ponta aparada ou esticada do tubo que o alimenta */
  function segsDe(c, sis, dn, mat, pre) {
    var out = [], l = c.linha, i;
    if (l.livre && c.novoE) out.push({ id: String(l.t.id), base: true, sistema: sis, material: l.t.material, dn: l.t.dn, p1: l.S, p2: c.novoE });
    for (i = 1; i < c.pts.length; i++) out.push({ id: pre + i, sistema: sis, material: mat, dn: dn, p1: c.pts[i - 1], p2: c.pts[i] });
    return out;
  }
  function raioDe(t) { return deM(t) / 2; }
  function vizinhas(a, b) { return d3(a.p1, b.p1) < 1e-6 || d3(a.p1, b.p2) < 1e-6 || d3(a.p2, b.p1) < 1e-6 || d3(a.p2, b.p2) < 1e-6; }   // hid:ok as pontas coincidem
  /* a curva de transposição resolve este par? Tenta nos dois tubos; o arco vai para dentro da parede se couber, senão para a face */
  function curvaPara(a, b, lista, esp) {
    var T = HT(); if (!T || !agua(a) || !agua(b)) return null;
    var tent = [[a, b], [b, a]], k, i;
    for (k = 0; k < 2; k++) {
      var t = tent[k][0], x = tent[k][1], R = T.regra(t.dn, t.material); if (!R) continue;
      var c = T.cruzamento3(t, x); if (!c) continue;
      var lados = [c.n.z >= 0 ? 1 : -1]; lados.push(-lados[0]);                                                       /* primeiro para dentro da parede (+w) */
      for (i = 0; i < 2; i++) {
        var v = T.par(lista, t, x, { lado: lados[i], margem: GEO.margemCurva }); if (!v.ok) continue;
        var topo = v.P.z + v.dir.z * R.hArco, r = raioDe(t);
        if (Math.abs(v.dir.z) > 0.7 && ((v.dir.z > 0 && esp != null && topo + r > esp - GEO.face) || (v.dir.z < 0 && topo - r < GEO.face))) continue;   // hid:ok arco perpendicular à parede (cosseno)
        return { t: t, x: x, P: v.P, dir: v.dir, R: R, lado: lados[i] };
      }
    }
    return null;
  }

  /* SEM A CURVA (29/12/2026): o PPR não tem a altura do arco no catálogo e o PVC acima de DN 32 não tem a peça. O tubo sai do eixo com quatro joelhos, passa em outra profundidade da
     parede e volta. → { t, x, P, desvio: [A, A', B', B], h, ang } no mesmo referencial de `a` e `b`, ou null. `cabe(P, dir, h, r)` diz se a saída fica dentro da parede */
  function desvioPara(a, b, cabe) {
    var T = HT(); if (!T || !agua(a) || !agua(b)) return null; var tent = [[a, b], [b, a]], k, i, j;
    for (j = 0; j < GEO.desvio.length; j++) for (k = 0; k < 2; k++) {
      var t = tent[k][0], x = tent[k][1], c = T.cruzamento3(t, x); if (!c) continue;
      var h = GEO.desvio[j][0], ang = GEO.desvio[j][1], r = raioDe(t), rx = raioDe(x), s = Math.max(GEO.meioDesvio, r + rx + GEO.folgaBoa), av = ang === 45 ? h : 0, d = uni(V(t.p1, t.p2));   // hid:ok graus
      if (h - r - rx < GEO.folga || d3(t.p1, c.P) < s + av + GEO.perna || d3(t.p2, c.P) < s + av + GEO.perna) continue;
      for (i = 0; i < 2; i++) {
        var sg = (c.n.z >= 0 ? 1 : -1) * (i ? -1 : 1), n = { x: c.n.x * sg, y: c.n.y * sg, z: c.n.z * sg }; if (cabe && !cabe(c.P, n, h, r)) continue;
        return { t: t, x: x, P: c.P, dir: n, h: h, ang: ang, folga: Math.min(h, ang === 45 ? (s + h) * Math.SQRT1_2 : s) - r - rx,   /* o trecho do meio e as duas pernas */ // hid:ok graus
                 desvio: [mais(c.P, d, -(s + av)), mais(mais(c.P, d, -s), n, h), mais(mais(c.P, d, s), n, h), mais(c.P, d, s + av)] };
      }
    }
    return null;
  }

  /* ---------------------------------------------------------------- montar */
  function opsBase(ctx, t) { var C = dep("BimInstColocar", "./biminstcolocar.js"), o = BI().opDoTrecho(t), m = C && C.marcasDe ? C.marcasDe(ctx.ops, t.id) : {}; Object.keys(m).forEach(function (k) { if (o[k] === undefined) o[k] = m[k]; }); return o; }
  function idLivre(usados, base) { var id = base, i = 2; while (usados[id]) id = base + "-" + i++; usados[id] = 1; return id; }   // hid:ok sufixo a partir de 2
  function usadosDe(estado) { var u = {}; trechosDe(estado).concat(acessoriosDe(estado), arr(estado.instalacoes && estado.instalacoes.pecas), arr(estado.familias), arr(estado.caixas)).forEach(function (x) { if (x && x.id != null) u[String(x.id)] = 1; }); return u; }
  function falha(m, extra) { var o = { ok: false, ops: [], avisos: [], motivo: m }; Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; }); return o; }

  function montar(ctx, famInst, o) {
    o = o || {}; var B = BI(), M = HMF(), estado = ctx.estado, aval = ctx.avaliarFam; if (!B || !M || !HT()) return falha("o motor do misturador não carregou");
    var fi = famDe(estado, famInst); if (!fi) return falha("aparelho " + famInst + " não encontrado");
    var av = avalDe(aval, fi), cen = cenarioDe(fi, av), dois = doisSistemas(av);
    if (cen !== "chuveiro") return falha(cen === "metal_proprio" ? "a própria peça já é o misturador (dois pontos com engate)" : "este aparelho não usa misturador de embutir");
    if (!dois.af || !dois.aq) return falha("o ponto não recebe as duas águas");
    if (av.valores && av.valores.No_teto) return falha("chuveiro de teto: escolha a parede do misturador à mão (o braço não está na parede)");
    var Q = quadro(fi), PW = paredeDe(estado, fi, Q), con = B.conectoresDoEstado({ familias: [fi] }, aval);
    var Paf = con.filter(function (k) { return k.sistema === "agua_fria"; })[0], Paq = con.filter(function (k) { return k.sistema === "agua_quente"; })[0];
    var fnt = o.fonte || {}, KF = cauda(estado, Paf, "agua_fria", Q, true, { ignorar: o.ignorar, fonte: fnt.af }), KQ = cauda(estado, Paq, "agua_quente", Q, false, { ignorar: o.ignorar, fonte: fnt.aq });
    if (!KF.ok) return falha("água fria: " + KF.motivo); if (!KQ.ok) return falha("água quente: " + KQ.motivo);
    var LF = linhas(KF, Q), LQ = linhas(KQ, Q);
    if (!LF.length) return falha("água fria: o tubo que alimenta o chuveiro não corre pela parede dele"); if (!LQ.length) return falha("água quente: o tubo que alimenta o chuveiro não corre pela parede dele");

    var ppr = KF.material === "ppr" && KQ.material === "ppr", forma = o.forma || (ppr ? "ppr" : "dois");
    var mod = o.modelo ? M.modelo(o.modelo) : M.escolher({ cenario: o.cenario || "chuveiro", dn: Math.max(num(KF.dn, 0), 0), forma: forma }); if (!mod) return falha("não há misturador no catálogo para este ponto");
    var FAM = dep("HidFamilias", "./hidfamilias.js").porId(M.FAM_ID), avM = avalDe(aval, { famId: M.FAM_ID, tipoId: mod.id, inst: {} }); if (!FAM || !avM) return falha("a família do misturador não carregou");
    var VM = avM.valores, meia = VM.Face_a_face / 2, Rc = VM.Raio_corpo, Ha = VM.Saida_acima, dnMist = VM.DN_saida, matMist = KQ.material, dnF = KF.dn, dnQ = Math.max(num(KQ.dnPonto, 0), 0) || KQ.dn;
    if (/^cpvc$/.test(String(matMist)) && dnMist === 20) dnMist = 22;                                                 // hid:ok CPVC: a bitola comercial de 3/4" é 22 mm

    /* o que está perto, sem a cauda que sai e sem os dois tubos que alimentam (esses entram com a ponta nova) */
    var fora = {}; KF.tira.concat(KQ.tira, Object.keys(o.ignorar || {})).forEach(function (id) { fora[id] = 1; });
    LF.concat(LQ).forEach(function (l) { if (l.livre) fora[l.t.id] = 1; });
    var perto = trechosDe(estado).filter(function (t) { return !fora[t.id] && t.dn > 0 && segSeg({ x: fi.x, y: fi.y - GEO.alvo, z: fi.z }, { x: fi.x, y: fi.y, z: fi.z }, t.p1, t.p2) <= GEO.raio; })
      .map(function (t) { return { id: String(t.id), sistema: t.sistema, material: t.material, dn: t.dn, p1: Q.L(t.p1), p2: Q.L(t.p2), r: raioDe(t) }; });
    /* os corpos dos outros misturadores (o do banheiro de costas fica na mesma parede) */
    var corpos = arr(estado.familias).filter(function (f) { return M.ehMisturador(f.famId) && Math.hypot(f.x - fi.x, f.z - fi.z) < GEO.raio; }).map(function (f) {
      var a = avalDe(aval, f), q2 = quadro(f), v = a && a.valores; if (!v) return null;
      return { p1: Q.L(q2.M({ x: -v.Face_a_face / 2, y: 0, z: v.Embutimento })), p2: Q.L(q2.M({ x: v.Face_a_face / 2, y: 0, z: v.Embutimento })), r: v.Raio_corpo };
    }).filter(Boolean);

    /* alturas: a do ramal da fria (entra reto), a do registro que sai, a do ponto quente e uma escada no meio da faixa */
    var alturas = [], y0 = -GEO.descer[1], y1 = -GEO.descer[0];
    function poeY(y) { if (y < y0 - 1e-6 || y > y1 + 1e-6 || alturas.some(function (q) { return Math.abs(q - y) < 0.004; })) return; alturas.push(r4(y)); }   // hid:ok alturas a menos de 4 mm são a mesma
    LF.concat(LQ).forEach(function (l) { if (l.eixo === "u") { poeY(l.S.y); GEO.tomada.forEach(function (d) { poeY(l.S.y + d); poeY(l.S.y - d); }); } });
    if (num(o.altura, null) != null) { alturas = [r4(o.altura)]; y0 = 1; y1 = 0; }                                  /* a altura que a pessoa escolheu: só ela */   // hid:ok faixa vazia
    KF.acTira.forEach(function (a) { poeY(Q.L(a.centro).y); }); poeY(Q.L(Paq).y); poeY(-GEO.alvo); for (var yy = y0; yy <= y1; yy += 0.05) poeY(yy);   // hid:ok passo de 5 cm
    /* profundidades: a do tubo que já está na parede, se cair no campo do catálogo; senão a mais próxima dentro dele, e o meio */
    var profs = []; function poeW(w) { w = r4(Math.max(VM.Embutimento_minimo, Math.min(VM.Embutimento_maximo, w))); if (PW && w + Rc > PW.esp - GEO.face) return; if (!profs.some(function (q) { return Math.abs(q - w) < 0.0015; })) profs.push(w); }   // hid:ok profundidades a menos de 1,5 mm são a mesma
    LF.concat(LQ).forEach(function (l) { poeW(l.S.z); }); poeW((VM.Embutimento_minimo + VM.Embutimento_maximo) / 2); poeW(VM.Embutimento_minimo);
    if (!profs.length) return falha("a parede (" + fm(PW.esp * 100, 0) + " cm) não comporta o misturador embutido");   // hid:ok m → cm

    /* os dois tubos se topam: a curva de transposição; sem a peça no material, o desvio de quatro joelhos em outra profundidade */
    function cabeLocal(P, n, h, r) { return Math.abs(n.z) <= 0.7 || ((!PW || P.z + n.z * h + r <= PW.esp - GEO.face) && P.z + n.z * h - r >= GEO.face); }   // hid:ok saída perpendicular à parede (cosseno)
    function passar(a, b, lista) {
      var c = curvaPara(a, b, lista, PW ? PW.esp : null); if (c) return { t: c.t.id, x: c.x.id, P: c.P, dir: c.dir, R: c.R, custo: CUSTO.curva };
      c = desvioPara(a, b, cabeLocal); return c ? { t: c.t.id, x: c.x.id, P: c.P, dir: c.dir, desvio: c.desvio, folga: c.folga, custo: CUSTO.joelho * 4 } : null;   // hid:ok os quatro joelhos
    }
    /* um conjunto de segmentos contra os tubos da obra: null = não serve; senão { custo, curvas } */
    function contraObra(segs, junto, tapa) {
      var custo = 0, curvas = [], i, j;
      for (i = 0; i < segs.length; i++) {
        var s = segs[i], r = raioDe(s), lim = [s.p1, s.p2], k;
        for (k = 0; k < 2; k++) {
          if (lim[k].z < r + GEO.face - 1e-6 && !s.toco) return null;                                                 /* sairia da parede */   // hid:ok idem
          if (PW && !s.base && (lim[k].z + r > PW.esp - GEO.face || lim[k].x < PW.u0 + r + GEO.face || lim[k].x > PW.u1 - r - GEO.face)) return null;
        }
        for (j = 0; j < perto.length; j++) {
          var x = perto[j]; if (tapa && tapa[x.id] && (tapa[x.id] === s.id || s.sistema === x.sistema && ligado(s, x))) continue;
          if (s.base && s.sistema === x.sistema && ligado(s, x)) continue;                                            /* o tubo que alimenta continua ligado ao dele */
          var f = segSeg(s.p1, s.p2, x.p1, x.p2) - r - x.r; if (f >= GEO.folgaBoa) continue;
          if (f >= GEO.folga) { custo += CUSTO.apertado; continue; }
          var cv = passar(s, x, perto.concat(junto)); if (!cv) return null;
          curvas.push(cv); custo += cv.custo;
        }
        for (j = 0; j < corpos.length; j++) if (segSeg(s.p1, s.p2, corpos[j].p1, corpos[j].p2) - r - corpos[j].r < GEO.corpo) return null;
      }
      return { custo: custo, curvas: curvas };
    }
    function ligado(s, x) { return segSeg(s.p1, s.p1, x.p1, x.p2) < 0.002 || segSeg(s.p2, s.p2, x.p1, x.p2) < 0.002 || segSeg(x.p1, x.p1, s.p1, s.p2) < 0.002 || segSeg(x.p2, x.p2, s.p1, s.p2) < 0.002; }   // hid:ok pontas no mesmo eixo
    function entreSi(A, Bq, junto) {
      var custo = 0, curvas = [], i, j;
      for (i = 0; i < A.length; i++) for (j = 0; j < Bq.length; j++) {
        if (A[i].sistema === Bq[j].sistema && vizinhas(A[i], Bq[j])) continue;
        var f = segSeg(A[i].p1, A[i].p2, Bq[j].p1, Bq[j].p2) - raioDe(A[i]) - raioDe(Bq[j]); if (f >= GEO.folgaBoa) continue;
        if (f >= GEO.folga) { custo += CUSTO.apertado; continue; }
        var cv = passar(A[i], Bq[j], perto.concat(junto)); if (!cv) return null;
        curvas.push(cv); custo += cv.custo;
      }
      return { custo: custo, curvas: curvas };
    }
    /* o arco da curva também ocupa a parede: a crista contra todos os outros tubos e corpos */
    function arcoLivre(curvas, todos) {
      return curvas.every(function (c) {
        if (c.desvio) { var tD = todos.concat(perto).filter(function (q) { return q.id === c.t; })[0]; return !!tD && [0, 1, 2].every(function (i) { return todos.concat(perto).every(function (q) { return q.id === c.t || segSeg(c.desvio[i], c.desvio[i + 1], q.p1, q.p2) - raioDe(tD) - raioDe(q) >= GEO.folga; }) && corpos.every(function (q) { return segSeg(c.desvio[i], c.desvio[i + 1], q.p1, q.p2) - raioDe(tD) - q.r >= GEO.folga; }); }); }   // hid:ok os três lados do desvio
        var ap = mais(c.P, c.dir, c.R.hArco), t = todos.concat(perto).filter(function (q) { return q.id === c.t; })[0]; if (!t) return false;
        var d = uni(V(t.p1, t.p2)), a = mais(ap, d, -c.R.raio), b = mais(ap, d, c.R.raio), r = c.R.meioDe / 1000;      // hid:ok mm → m
        return todos.concat(perto).every(function (q) { return q.id === c.t || q.id === c.x || segSeg(a, b, q.p1, q.p2) - r - raioDe(q) >= GEO.folga; }) && corpos.every(function (q) { return segSeg(a, b, q.p1, q.p2) - r - q.r >= GEO.folga; });
      });
    }
    var sols = [];
    alturas.forEach(function (y) {
      profs.forEach(function (w) {
        var IF = { x: meia, y: y, z: w }, IQ = { x: -meia, y: y, z: w }, corpo = { p1: { x: -meia, y: y, z: w }, p2: { x: meia, y: y, z: w }, r: Rc };
        if (corpos.some(function (q) { return segSeg(q.p1, q.p2, corpo.p1, corpo.p2) - q.r - Rc < GEO.corpo; })) return;
        var sobe = [{ id: "mi-1", sistema: "agua_quente", material: matMist, dn: dnMist, p1: { x: 0, y: y + Ha, z: w }, p2: { x: 0, y: 0, z: w } }, { id: "mi-2", toco: true, sistema: "agua_quente", material: matMist, dn: dnMist, p1: { x: 0, y: 0, z: w }, p2: { x: 0, y: 0, z: 0 } }];
        /* o corpo contra os tubos da obra (o que passa por trás dele, na mesma parede) */
        if (perto.some(function (x) { return segSeg(corpo.p1, corpo.p2, x.p1, x.p2) - Rc - x.r < GEO.corpo; })) return;
        var c0 = contraObra(sobe, sobe, null);
        function lista(ls, I, lado, sis, dn, mat, pre) {
          return caminhos(ls, I, lado).map(function (c) {
            var segs = segsDe(c, sis, dn, mat, pre), i, tapa = {}, j;
            for (i = 0; i < segs.length; i++) { if (i === segs.length - 1) continue; if (segSeg(segs[i].p1, segs[i].p2, corpo.p1, corpo.p2) - raioDe(segs[i]) - Rc < GEO.corpo) return null; }
            for (i = 0; i < segs.length; i++) for (j = i + 2; j < segs.length; j++) if (segSeg(segs[i].p1, segs[i].p2, segs[j].p1, segs[j].p2) - raioDe(segs[i]) - raioDe(segs[j]) < GEO.folga) return null;
            if (!c.linha.livre) tapa[String(c.linha.t.id)] = pre + "1";
            var k = contraObra(segs, segs.concat(sobe), tapa); if (!k) return null;
            var m = entreSi(segs, sobe, segs.concat(sobe)); if (!m) return null;
            return { c: c, segs: segs, curvas: k.curvas.concat(m.curvas), custo: k.custo + m.custo + c.joelhos * CUSTO.joelho + (c.te ? CUSTO.te : 0) + c.comp * CUSTO.metro + c.torto * CUSTO.torto };
          }).filter(Boolean).sort(function (a, b) { return a.custo - b.custo; }).slice(0, 14);                      // hid:ok os 14 melhores de cada água bastam
        }
        if (!c0) return;
        var cf = lista(LF, IF, 1, "agua_fria", dnF, KF.material, "af-"), cq = lista(LQ, IQ, -1, "agua_quente", dnQ, KQ.material, "aq-");
        cf.forEach(function (f) { cq.forEach(function (q) {
          var j = entreSi(f.segs, q.segs, f.segs.concat(q.segs, sobe)); if (!j) return;
          var curvas = c0.curvas.concat(f.curvas, q.curvas, j.curvas), tot = f.custo + q.custo + j.custo + c0.custo + CUSTO.altura * Math.max(0, Math.abs(y + GEO.alvo) - 0.1);   // hid:ok 10 cm para cada lado sem custo
          if (sols.length >= 40 && tot >= sols[sols.length - 1].custo) return;                                        // hid:ok guarda as 40 melhores
          if (curvas.length && !arcoLivre(curvas, f.segs.concat(q.segs, sobe))) return;
          sols.push({ custo: tot, y: y, w: w, f: f, q: q, sobe: sobe, curvas: curvas }); sols.sort(function (a, b) { return a.custo - b.custo; }); if (sols.length > 40) sols.length = 40;   // hid:ok idem
        }); });
      });
    });
    if (!sols.length) return falha("não achei caminho livre para as duas águas chegarem ao misturador nesta parede (" + (PW ? "parede de " + fm(PW.esp * 100, 0) + " cm" : "parede não modelada") + "): afaste os tubos que passam atrás do chuveiro ou mude a altura do ramal");   // hid:ok m → cm

    var ultimo = null;
    for (var iS = 0; iS < sols.length && iS < (o.tentativas || 6); iS++) {                                            // hid:ok quantas soluções passam pela conferência inteira
      var r = escrever(ctx, fi, mod, sols[iS], { Q: Q, KF: KF, KQ: KQ, dnF: dnF, dnQ: dnQ, dnMist: dnMist, matMist: matMist });
      if (!r.ok) { ultimo = r.motivo; continue; }
      if (o.validar) { var vd = o.validar(r.ops); if (vd !== true) { ultimo = vd || "a conferência recusou"; continue; } }
      r.candidatas = sols.length; return r;
    }
    return falha("nenhum dos caminhos testados passou na conferência: " + (ultimo || "sem motivo"));
  }

  /* as ops de uma solução: tira a cauda, apara os tubos, põe a peça e os tubos novos, e a curva onde o caminho cruza */
  function escrever(ctx, fi, mod, S, D) {
    var M = HMF(), Q = D.Q, us = usadosDe(ctx.estado), ops = [], novos = {}, avisos = [], ptF = String(fi.id), marca = { mist: ptF };
    D.KF.acTira.forEach(function (a) { ops.push({ op: "apagar", id: String(a.id), mist: ptF }); });
    /* ⚠ apagar o registro EMENDA as duas metades do tubo (a 2ª some): só se apaga o que ainda existe depois disso */
    var metade = {}; D.KF.acTira.forEach(function (a) { if (a.novoId != null) metade[String(a.novoId)] = 1; });
    D.KF.tira.concat(D.KQ.tira).forEach(function (id) { if (!metade[id]) ops.push({ op: "apagar", id: String(id), mist: ptF }); });
    var idM = idLivre(us, ptF + "-misturador"), pos = Q.M({ x: 0, y: S.y, z: 0 });
    var fam = { op: "familia", id: idM, famId: M.FAM_ID, tipoId: mod.id, x: pos.x, y: pos.y, z: pos.z, rotY: num(fi.rotY, 0), inst: { Embutimento: S.w, Ponto: ptF, Uso: "chuveiro" }, mist: ptF };
    if (fi.nivelId != null) fam.nivelId = fi.nivelId;
    /* COMO ERA: o desfazer devolve a rede de antes (o Traçar de novo parte dela, como partia quando o misturador não existia) */
    var era = comoEra(ctx, S, D); if (era) fam.mistAntes = era;
    ops.push(fam, { op: "instancia", id: ptF, inst: { Misturador_externo: true }, mist: ptF });
    [[S.f, D.KF, "af"], [S.q, D.KQ, "aq"], [{ segs: S.sobe }, D.KQ, "mi"]].forEach(function (g) {
      var modelo = null;
      g[0].segs.forEach(function (s) {
        if (s.base) {
          var t = g[0].c.linha.t, oB = opsBase(ctx, t), pB = Q.M(s.p2), k = g[0].c.linha.pontaP1 ? "p1" : "p2";
          oB[k] = pB; delete oB[k === "p1" ? "pecaIni" : "pecaFim"]; oB.mistDe = ptF; ops.push(oB);   /* mistDe: o tubo é do Traçar e continua dele; quem o aparou foi o misturador (não é edição da pessoa) */ novos[s.id] = String(t.id); return;
        }
        modelo = modelo || g[1].T || trechosDe(ctx.estado).filter(function (t2) { return String(t2.id) === String(g[1].tira[0]); })[0];
        var nT = { op: "trecho", id: idLivre(us, ptF + "-" + s.id), sistema: s.sistema, material: s.material, dn: s.dn, p1: Q.M(s.p1), p2: Q.M(s.p2) };
        ["pn", "classe", "serie", "nivelId"].forEach(function (c) { if (modelo && modelo[c] != null) nT[c] = modelo[c]; });
        if (g[2] !== "af" && modelo && modelo.isolamento) nT.isolamento = true;
        nT.mist = marca.mist; novos[s.id] = nT.id; ops.push(nT);
      });
    });
    var e = simular(ctx.estado, ops), postas = [], desvios = 0;
    /* CURVAS DE TRANSPOSIÇÃO: a peça de verdade, pelo mesmo motor da ferramenta (divide o tubo no cruzamento e grava o lado do arco) */
    for (var i = 0; i < S.curvas.length; i++) {
      var c = S.curvas[i], cE = { estado: e, avaliarFam: ctx.avaliarFam, ops: arr(ctx.ops).concat(ops) }, r = c.desvio ? porDesvio(cE, novos[c.t] || c.t, Q.M(c.P), c.desvio.map(Q.M), ptF) : porCurva(cE, novos[c.t] || c.t, novos[c.x] || c.x, Q.M(c.P), dirMundo(c.dir, Q));
      if (!r.ok) return { ok: false, motivo: (c.desvio ? "o desvio" : "a curva de transposição") + " não entrou: " + r.motivo };
      /* os pedaços novos do tubo partido também são deste misturador: o Traçar de novo tem de tirá-los junto */
      r.ops.forEach(function (q) { if (q.op === "trecho" && r.novos.indexOf(String(q.id)) >= 0) q.mist = ptF; });
      ops = ops.concat(r.ops); e = simular(e, r.ops); if (c.desvio) { desvios++; avisos.push("o tubo " + (novos[c.t] || c.t) + " cruza outro e não há curva de transposição com medida para ele: desvio de quatro joelhos, a " + fm(c.folga * 1000, 0) + " mm do outro tubo"); } else postas.push(r.P);   // hid:ok m → mm
    }
    if (fam.mistAntes) fam.mistDepois = geoDe(e, fam.mistAntes);
    var F = folgas(e, perto(S, novos)), pior = F.length ? F[0] : null, ruim = F.filter(function (f) { return f.folga < (f.sobArco ? 0 : GEO.folga - 1e-6); })[0];   // hid:ok tolerância numérica; debaixo do arco a folga é a da peça
    if (ruim) { pior = ruim; return { ok: false, motivo: "os tubos " + pior.a + " e " + pior.b + " ficariam a " + fm(pior.folga * 1000, 0) + " mm" }; }   // hid:ok m → mm
    return { ok: true, ops: ops, estado: e, id: idM, tipo: mod.id, altura: S.y, folga: pior ? pior.folga : null, curvas: postas, desvios: desvios, avisos: avisos,
             mudados: [ptF].concat(ops.filter(function (q) { return q.op === "trecho"; }).map(function (q) { return String(q.id); })), apagados: ops.filter(function (q) { return q.op === "apagar"; }).map(function (q) { return String(q.id); }),
             texto: "misturador Docol " + mod.codigo + " em " + ptF + ": água quente à esquerda, água fria à direita e um tubo só de água misturada até o chuveiro" + (postas.length ? ", com " + postas.length + " curva(s) de transposição" : "") + (desvios ? ", com " + desvios + " desvio(s) de quatro joelhos" : "") };
  }
  /* as ops que refazem o que a montagem tira e apara: os tubos (inteiros, como eram sem o registro), depois o registro. null = o registro não tem op própria e não dá para devolver */
  function comoEra(ctx, S, D) {
    var todas = achatar(ctx.ops), acs = [], out = [], metade = {}, falta = false;
    D.KF.acTira.forEach(function (a) { var u = null; todas.forEach(function (o) { if (o.op === "acessorio" && String(o.id) === String(a.id)) u = o; }); if (!u) { falta = true; return; } acs.push(cp(u)); if (u.novoId != null) metade[String(u.novoId)] = 1; });
    if (falta) return null;
    var e = acs.length ? simular(ctx.estado, acs.map(function (a) { return { op: "apagar", id: String(a.id) }; })) : ctx.estado, T = {}; trechosDe(e).forEach(function (t) { T[String(t.id)] = t; });
    function poe(id, base) { if (metade[id] || !T[id]) return; var o = opsBase(ctx, T[id]); if (base) o._base = 1; out.push(o); }
    [S.f, S.q].forEach(function (g) { if (g.c.linha.livre) poe(String(g.c.linha.t.id), true); });
    D.KF.tira.concat(D.KQ.tira).forEach(function (id) { poe(String(id), false); });
    var bases = out.filter(function (o) { return o._base; }).map(function (o) { delete o._base; return String(o.id); });
    return { bases: bases, ops: out.concat(acs) };
  }
  /* onde ficaram os tubos aparados: se estiverem em outro lugar na hora de desfazer, alguém mexeu neles e o desfazer não passa por cima */
  function geoDe(e, era) { var o = {}; trechosDe(e).forEach(function (t) { if (era.bases.indexOf(String(t.id)) >= 0) o[String(t.id)] = [cp(t.p1), cp(t.p2)]; }); return o; }
  function perto(S, novos) { var ids = {}; Object.keys(novos).forEach(function (k) { ids[novos[k]] = 1; }); return function (a, b) { return ids[a.id] || ids[b.id]; }; }
  function dirMundo(d, Q) { return { x: Q.U.x * d.x + Q.W.x * d.z, y: d.y, z: Q.U.z * d.x + Q.W.z * d.z }; }

  /* ---------------------------------------------------------------- a curva de transposição */
  function porCurva(ctx, idT, idX, P, dir) {
    var C = dep("BimInstColocar", "./biminstcolocar.js"), T = HT(), ts = trechosDe(ctx.estado);
    /* o tubo pode ter sido partido por outra curva: vale o pedaço que passa no ponto */
    function pedaco(id) { return ts.filter(function (t) { return String(t.id) === String(id) && segSeg(P, P, t.p1, t.p2) <= 0.03; })[0] || null; }   // hid:ok 3 cm em volta do cruzamento
    var t = pedaco(idT), x = pedaco(idX), sisT = ts.filter(function (q) { return String(q.id) === String(idT); })[0], sisX = ts.filter(function (q) { return String(q.id) === String(idX); })[0];
    if (!t && sisT) t = ts.filter(function (q) { return q.sistema === sisT.sistema && q.dn === sisT.dn && segSeg(P, P, q.p1, q.p2) <= 0.003; })[0] || null;                                        // hid:ok no eixo
    if (!x && sisX) x = ts.filter(function (q) { return q.sistema === sisX.sistema && q.dn === sisX.dn && (!t || q.id !== t.id) && segSeg(P, P, q.p1, q.p2) <= 0.03; })[0] || null;               // hid:ok idem
    if (!C || !T || !t || !x) return { ok: false, motivo: "o tubo do cruzamento não está no modelo" };
    var c = T.cruzamento3(t, x); if (!c) return { ok: false, motivo: "os tubos " + t.id + " e " + x.id + " não se cruzam" };
    var lado = dir ? (pe(c.n, dir) >= 0 ? 1 : -1) : 0;
    var r = C.inserir(ctx.estado, ctx.avaliarFam, ctx.ops, { trecho: t.id }, { famId: CURVA, outro: x.id, lado: lado, margem: GEO.margemCurva });
    if (!r.ok) return { ok: false, motivo: r.motivo || "a peça não cabe" };
    return { ok: true, ops: r.op.ops, P: r.q, t: String(t.id), x: String(x.id), novos: [String(r.novoTrecho)] };
  }
  /* o desvio: o tubo vira cinco pedaços; o primeiro fica com o id, os outros ganham id novo e levam as marcas do tubo */
  function porDesvio(ctx, idT, P, pts, dono) {
    var ts = trechosDe(ctx.estado), sisT = ts.filter(function (q) { return String(q.id) === String(idT); })[0], t = sisT && segSeg(P, P, sisT.p1, sisT.p2) <= 0.003 ? sisT : null;   // hid:ok no eixo
    if (!t && sisT) t = ts.filter(function (q) { return q.sistema === sisT.sistema && q.dn === sisT.dn && segSeg(P, P, q.p1, q.p2) <= 0.003; })[0] || null;                          // hid:ok idem
    if (!t) return { ok: false, motivo: "o tubo do cruzamento não está no modelo" };
    var us = usadosDe(ctx.estado), base = opsBase(ctx, t), q4 = pts.map(function (q) { return { x: r4(q.x), y: r4(q.y), z: r4(q.z) }; }), nos, ops, pass = arr(base.passantes);
    if (d3(t.p1, q4[0]) > d3(t.p1, q4[3])) q4.reverse();                                                             // hid:ok índice
    nos = [base.p1].concat(q4, [base.p2]);
    ops = [0, 1, 2, 3, 4].map(function (i) {                                                                         // hid:ok os cinco pedaços
      var o = cp(base); o.p1 = nos[i]; o.p2 = nos[i + 1]; if (i) o.id = idLivre(us, (dono || t.id) + "-dv-" + i); delete o.passantes;
      if (i) { delete o.pecaIni; delete o.partidoIni; } if (i < 4) { delete o.pecaFim; delete o.partidoFim; }         // hid:ok o último pedaço
      var cont = base.continua; delete o.continua; if (i === 0 && (cont === "p1" || cont === "ambos")) o.continua = "p1"; if (i === 4 && (cont === "p2" || cont === "ambos")) o.continua = "p2";   // hid:ok idem
      var ps = pass.filter(function (k) { return segSeg(k, k, o.p1, o.p2) <= 0.02; }); if (ps.length) o.passantes = ps;   // hid:ok o passante fica no pedaço em que está (2 cm)
      return o;
    });
    return { ok: true, ops: ops, P: P, t: String(t.id), novos: ops.slice(1).map(function (o) { return String(o.id); }) };
  }

  /* ---------------------------------------------------------------- folgas e cruzamentos */
  function ligados(estado) {
    /* pares que se ligam (têm a ponta de um no eixo do outro, no mesmo sistema): a distância zero ali é a conexão, não interferência */
    return function (a, b, tol) { return a.sistema === b.sistema && (segSeg(a.p1, a.p1, b.p1, b.p2) <= tol || segSeg(a.p2, a.p2, b.p1, b.p2) <= tol || segSeg(b.p1, b.p1, a.p1, a.p2) <= tol || segSeg(b.p2, b.p2, a.p1, a.p2) <= tol); };
  }
  function folgas(estado, filtro) {
    var B = BI(), ts = trechosDe(estado).filter(function (t) { return agua(t) && t.dn > 0; }), lig = ligados(estado), tol = B ? B.TOL : 0.02, out = [], i, j;   // hid:ok tolerância de ponta
    /* os dois lados de um registro em linha também não são interferência */
    var par = {}; acessoriosDe(estado).forEach(function (a) { if (a.trecho != null && a.novoId != null) { par[a.trecho + "|" + a.novoId] = 1; par[a.novoId + "|" + a.trecho] = 1; } });
    var cx = ts.map(function (t) { return [Math.min(t.p1.x, t.p2.x), Math.max(t.p1.x, t.p2.x), Math.min(t.p1.y, t.p2.y), Math.max(t.p1.y, t.p2.y), Math.min(t.p1.z, t.p2.z), Math.max(t.p1.z, t.p2.z)]; }), alc = 0.12;   // hid:ok só importa quem está a menos de 12 cm
    for (i = 0; i < ts.length; i++) for (j = i + 1; j < ts.length; j++) {
      var a = ts[i], b = ts[j], A = cx[i], C = cx[j];
      if (A[0] - alc > C[1] || C[0] - alc > A[1] || A[2] - alc > C[3] || C[2] - alc > A[3] || A[4] - alc > C[5] || C[4] - alc > A[5]) continue;   // hid:ok índice da caixa
      if (filtro && !filtro(a, b)) continue;
      if (par[a.id + "|" + b.id] || lig(a, b, tol)) continue;
      var d = segSeg(a.p1, a.p2, b.p1, b.p2), f = d - raioDe(a) - raioDe(b), T = HT(), c = f < GEO.folga && T ? T.cruzamento3(a, b) : null;
      /* debaixo da curva de transposição os eixos se cruzam de propósito: a folga ali é a do arco (raio interno menos o raio do tubo que passa) */
      var arco = false; if (f < GEO.folga) { var k = curvaSobre(estado, a, b); if (k) { f = k; c = null; arco = true; } }
      out.push({ sobArco: arco, a: String(a.id), b: String(b.id), sisA: a.sistema, sisB: b.sistema, folga: f, cruza: !!c, P: c ? c.P : null });
    }
    return out.sort(function (p, q) { return p.folga - q.folga; });
  }
  /* a folga debaixo do arco, quando o par está resolvido por uma curva: o raio interno do arco (R da ficha) menos o raio do tubo que passa */
  function curvaSobre(estado, a, b) {
    var T = HT(), ts = trechosDe(estado), achou = null;
    [[a, b], [b, a]].forEach(function (p) {
      var t = p[0], x = p[1]; if (achou != null) return;
      [["pecaFim", "p2"], ["pecaIni", "p1"]].forEach(function (k) {
        /* a marca está num dos dois pedaços do tubo transposto; o outro pedaço encosta nela */
        ts.forEach(function (m) {
          if (achou != null || m[k[0]] !== "curva_transposicao" || m.sistema !== t.sistema) return; var N = m[k[1]];
          if (d3(t.p1, N) > 0.003 && d3(t.p2, N) > 0.003) return;                                                     // hid:ok a mesma ponta
          if (segSeg(N, N, x.p1, x.p2) > 0.006) return;                                                               // hid:ok o tubo cruzado passa no centro da peça
          var R = T && T.regra ? T.regra(m.dn, m.material) : null; if (R) achou = R.raio - raioDe(x);
        });
      });
    });
    return achou;
  }
  /* os pontos em que dois tubos de água ocupam o mesmo lugar e não há a curva. o.escopo = { id: 1 } só os que envolvem estes tubos.
     `sobreposto`: encostam mas não é um cruzamento no meio dos dois (correm um em cima do outro, ou um deles termina ali): a curva não resolve, é preciso afastar */
  function cruzamentos(estado, o) {
    o = o || {}; var out = [], ts = {}; trechosDe(estado).forEach(function (t) { ts[String(t.id)] = t; });
    folgas(estado, o.escopo ? function (a, b) { return o.escopo[a.id] || o.escopo[b.id]; } : null).forEach(function (f) {
      if (f.folga >= -0.0005) return;                                                                                 // hid:ok meio milímetro, a mesma tolerância do js/biminsttransp.js
      var a = ts[f.a], b = ts[f.b], c = HT().cruzamento3(a, b), onde = {}; if (!c) segSeg(a.p1, a.p2, b.p1, b.p2, onde);
      out.push({ a: f.a, b: f.b, sisA: f.sisA, sisB: f.sisB, dnA: a.dn, dnB: b.dn, P: c ? c.P : onde.P, folga: f.folga, sobreposto: !c });
    });
    return out;
  }
  function transpor(ctx, c) {
    var T = HT(), ts = trechosDe(ctx.estado), a = ts.filter(function (t) { return String(t.id) === c.a; })[0], b = ts.filter(function (t) { return String(t.id) === c.b; })[0], motivo = null, k, i;
    if (!a || !b) return falha("os tubos do cruzamento não estão mais no modelo");
    if (c.sobreposto) return falha("os tubos " + c.a + " e " + c.b + " ocupam o mesmo lugar por " + fm(-c.folga * 1000, 0) + " mm sem se cruzar no meio dos dois: a curva de transposição não resolve, leve um deles para outra profundidade ou altura");   // hid:ok m → mm
    /* a parede em volta do cruzamento: a peça tem de ficar dentro dela */
    var cx = T.cruzamento3(a, b), PE = cx ? paredeEm(ctx.estado, cx.P, cx.n) : null;
    function dentro(P, n, h, r) { if (!PE) return true; var w = pe(V(PE.c, P), PE.n) + pe(n, PE.n) * h; return Math.abs(w) + r <= PE.esp / 2 - GEO.face; }
    function limpo(ops, ids) { var m = {}; ids.forEach(function (i) { m[i] = 1; }); return !cruzamentos(simular(ctx.estado, ops), { escopo: m }).length; }
    /* a fria é a que leva a curva (o PVC tem a peça com medida); depois a quente. Os dois lados do arco */
    var ordem = a.sistema === "agua_fria" || b.sistema !== "agua_fria" ? [[a, b], [b, a]] : [[b, a], [a, b]];
    for (k = 0; k < 2; k++) for (i = 0; i < 2; i++) {
      var x = T.cruzamento3(ordem[k][0], ordem[k][1]); if (!x) continue;
      var s = i ? -1 : 1, nS = { x: x.n.x * s, y: x.n.y * s, z: x.n.z * s }, R = T.regra(ordem[k][0].dn, ordem[k][0].material); if (R && !dentro(x.P, nS, R.hArco, raioDe(ordem[k][0]))) { motivo = motivo || "o arco da curva sairia da parede."; continue; }
      var r = porCurva(ctx, ordem[k][0].id, ordem[k][1].id, x.P, nS);
      if (r.ok && limpo(r.ops, [r.t, r.x].concat(r.novos))) return { ok: true, ops: r.ops, curvas: [r.P], desvios: 0, texto: "curva de transposição no tubo " + r.t + " onde ele cruza o " + r.x, mudados: [r.t].concat(r.novos), apagados: [], avisos: [] };
      motivo = motivo || r.motivo || "o arco encosta em outro tubo.";
    }
    /* sem a peça (PPR, ou PVC acima de DN 32), ou sem lugar para ela: quatro joelhos e o tubo passa em outra profundidade */
    var dv = desvioPara(ordem[0][0], ordem[0][1], dentro), rd = dv ? porDesvio(ctx, dv.t.id, dv.P, dv.desvio, null) : null;
    if (rd && rd.ok && limpo(rd.ops, [rd.t].concat(rd.novos))) return { ok: true, ops: rd.ops, curvas: [], desvios: 1, mudados: [rd.t].concat(rd.novos), apagados: [], avisos: [motivo || ""].filter(Boolean),
      texto: "desvio de quatro joelhos no tubo " + rd.t + " onde ele cruza o " + dv.x.id + " (não há curva de transposição com medida para este tubo): os dois ficam a " + fm(dv.folga * 1000, 0) + " mm um do outro" };   // hid:ok m → mm
    return falha("cruzamento de " + c.a + " com " + c.b + ": " + (motivo || "não há peça para este diâmetro") + " Os tubos se sobrepõem " + fm(-c.folga * 1000, 0) + " mm: leve um deles para outra profundidade da parede.");   // hid:ok m → mm
  }

  /* a parede que contém o ponto P e tem a normal na direção n: { c (no meio da espessura), n, esp } ou null */
  function paredeEm(estado, P, n) {
    var achou = null; arr(estado && estado.caixas).forEach(function (c) {
      if (achou || !c || c.tipo !== "parede" || !(c.espessura > 0) || !(c.comprimento > 0)) return; var r = num(c.rotY, 0), a = { x: Math.cos(r), y: 0, z: -Math.sin(r) }, nn = { x: Math.sin(r), y: 0, z: Math.cos(r) };
      if (Math.abs(pe(nn, n)) < 0.99) return; var d = { x: P.x - c.cx, y: 0, z: P.z - c.cz };                           // hid:ok normal da parede (cosseno)
      if (Math.abs(pe(d, a)) <= c.comprimento / 2 && Math.abs(pe(d, nn)) <= c.espessura / 2 && (c.cy == null || !(c.altura > 0) || Math.abs(P.y - c.cy) <= c.altura / 2)) achou = { c: { x: c.cx, y: P.y, z: c.cz }, n: nn, esp: c.espessura };
    });
    return achou;
  }

  /* ---------------------------------------------------------------- todos os pontos */
  /* BANHEIROS DE COSTAS: dois chuveiros que tiram a água do MESMO nó (a descida entre eles, com um tê para cada lado). Montados um por vez, o primeiro desviava do toco do segundo,
     que ia sair logo depois, e o misturador descia para +0,95. Os do mesmo nó são um grupo: o toco dos outros não conta e a descida é aparada uma vez. */
  function grupos(ctx, ids) {
    var B = BI(), e = ctx.estado, info = ids.map(function (id) {
      var fi = famDe(e, id), Q = quadro(fi), con = B.conectoresDoEstado({ familias: [fi] }, ctx.avaliarFam), g = { id: id, nos: {}, tira: [] };
      [["af", "agua_fria", true], ["aq", "agua_quente", false]].forEach(function (s) {
        var P = con.filter(function (k) { return k.sistema === s[1]; })[0], K = P ? cauda(e, P, s[1], Q, s[2]) : { ok: false };
        if (!K.ok) return; g.tira = g.tira.concat(K.tira); g[s[0]] = K;
      });
      return g;
    });
    var fora = {}; info.forEach(function (g) { g.tira.forEach(function (t) { fora[t] = g.id; }); });
    /* o tubo que sobra no nó quando se tiram os tocos do grupo é a fonte comum */
    info.forEach(function (g) {
      ["af", "aq"].forEach(function (s) {
        var K = g[s]; if (!K || !K.serve) return; var resta = K.candidatos.filter(function (t) { return !fora[t.id]; }), dosOutros = K.candidatos.filter(function (t) { return fora[t.id] && fora[t.id] !== g.id; });
        if (resta.length === 1 && dosOutros.length) g.nos[s] = { fonte: String(resta[0].id), com: dosOutros.map(function (t) { return fora[t.id]; }) };
      });
    });
    var feito = {}, out = [];
    info.forEach(function (g) {
      if (feito[g.id]) return; var L = [g], i; feito[g.id] = 1;
      for (i = 0; i < L.length; i++) ["af", "aq"].forEach(function (s) { var n = L[i].nos[s]; if (n) n.com.forEach(function (c) { if (!feito[c]) { feito[c] = 1; L.push(info.filter(function (x) { return x.id === c; })[0]); } }); });
      out.push(L);
    });
    return out;
  }
  function montarGrupo(ctx, L, o) {
    var e = ctx.estado, hist = arr(ctx.ops).slice(), out = { ok: true, ops: [], montados: [], curvas: 0 }, i;
    for (i = 0; i < L.length; i++) {
      var ign = {}, k; L.slice(i + 1).forEach(function (g) { g.tira.forEach(function (t) { ign[t] = 1; }); });
      var fonte = {}; ["af", "aq"].forEach(function (s) { if (L[i].nos[s]) fonte[s] = L[i].nos[s].fonte; });
      var pf = (o.preferidos || {})[L[i].id] || {}, cM = { estado: e, avaliarFam: ctx.avaliarFam, ops: hist }, oM = { forma: o.forma, modelo: pf.modelo || o.modelo, altura: pf.altura, ignorar: ign, fonte: fonte, validar: L.length === 1 ? o.validar : null };
      var r = montar(cM, L[i].id, oM), mo = r.motivo;
      if (!r.ok && (pf.modelo || pf.altura != null)) { oM.modelo = o.modelo; oM.altura = null; r = montar(cM, L[i].id, oM); if (r.ok) r.avisos.push("o misturador de " + L[i].id + " não coube no modelo ou na altura que você tinha escolhido (" + mo + "): voltou ao que o traçado escolhe"); }
      if (!r.ok) return { ok: false, famInst: L[i].id, motivo: r.motivo };
      out.ops = out.ops.concat(r.ops); hist = hist.concat(r.ops); e = r.estado; out.curvas += r.curvas.length;
      out.montados.push({ famInst: L[i].id, id: r.id, tipo: r.tipo, altura: r.altura, folga: r.folga, curvas: r.curvas.length, desvios: r.desvios, avisos: r.avisos, texto: r.texto });
    }
    if (L.length > 1) out.ops.forEach(function (q) { if (q.op === "familia" && q.mist != null) q.mistGrupo = L.map(function (g) { return g.id; }); });
    if (L.length > 1 && o.validar) { k = o.validar(out.ops); if (k !== true) return { ok: false, famInst: L[0].id, motivo: k || "a conferência recusou" }; }
    out.estado = e; return out;
  }
  function montarTodos(ctx, o) {
    o = o || {}; var out = { ops: [], montados: [], recusas: [], avisos: [], curvas: 0, desvios: 0 }, e = ctx.estado, hist = arr(ctx.ops).slice(), quer = o.escopo ? {} : null;
    arr(o.escopo).forEach(function (id) { quer[String(id)] = 1; });
    var ids = precisa(e, ctx.avaliarFam).filter(function (p) { return !p.montado && p.cenario === "chuveiro" && p.comAF && p.comAQ; }).map(function (p) { return p.famInst; });
    function soma(r) { out.ops = out.ops.concat(r.ops); hist = hist.concat(r.ops); e = r.estado; out.montados = out.montados.concat(r.montados); out.curvas += r.curvas; r.montados.forEach(function (m) { out.desvios += m.desvios || 0; arr(m.avisos).forEach(function (a) { out.avisos.push({ texto: a, elementos: [m.famInst] }); }); }); }
    /* a conferência de quem chama vê tudo o que já foi montado antes deste */
    var o2 = {}; Object.keys(o).forEach(function (k) { o2[k] = o[k]; }); if (o.validar) o2.validar = function (ops) { return o.validar(out.ops.concat(ops)); };
    grupos({ estado: e, avaliarFam: ctx.avaliarFam }, ids).forEach(function (L) {
      if (quer && !L.some(function (g) { return quer[g.id]; })) return;                                               /* o grupo vai inteiro: aparar a descida mexe nos dois */
      var r = montarGrupo({ estado: e, avaliarFam: ctx.avaliarFam, ops: hist }, L, o2); if (r.ok) { soma(r); return; }
      if (L.length === 1) { out.recusas.push({ famInst: r.famInst, motivo: r.motivo }); return; }
      /* junto não deu: cada um por si, no modelo já montado do anterior */
      L.forEach(function (g) { if (quer && !quer[g.id]) return; var s = montarGrupo({ estado: e, avaliarFam: ctx.avaliarFam, ops: hist }, [{ id: g.id, nos: {}, tira: g.tira }], o2); if (s.ok) soma(s); else out.recusas.push({ famInst: g.id, motivo: s.motivo }); });
    });
    /* o tubo aparado por um pode ter ganho a curva por causa do outro: vale onde ele ficou no fim */
    out.ops.forEach(function (q) { if (q.op === "familia" && q.mistAntes) q.mistDepois = geoDe(e, q.mistAntes); });
    out.estado = e; return out;
  }
  function cruzarTodos(ctx, o) {
    o = o || {}; var out = { ops: [], curvas: 0, desvios: 0, recusas: [], textos: [] }, e = ctx.estado, hist = arr(ctx.ops).slice(), esc = o.escopo ? {} : null, ruim = {}, n = 0;
    arr(o.escopo).forEach(function (id) { esc[String(id)] = 1; });
    while (n++ < 60) {                                                                                               // hid:ok trava de repetição
      var c = cruzamentos(e, { escopo: esc }).filter(function (x) { return !ruim[x.a + "|" + x.b]; })[0]; if (!c) break;
      var r = transpor({ estado: e, avaliarFam: ctx.avaliarFam, ops: hist }, c);
      if (!r.ok) { ruim[c.a + "|" + c.b] = 1; out.recusas.push({ a: c.a, b: c.b, motivo: r.motivo }); continue; }
      out.ops = out.ops.concat(r.ops); hist = hist.concat(r.ops); e = simular(e, r.ops); out.curvas += r.curvas.length; out.desvios += r.desvios; out.textos.push(r.texto); if (esc) r.mudados.forEach(function (id) { esc[id] = 1; });
    }
    out.estado = e; return out;
  }

  /* o que este motor pôs e ainda está no modelo (a op leva a marca `mist`): o Traçar de novo tira tudo e o chuveiro volta a pedir as duas águas */
  function anteriores(opsPlanas, ids) {
    var vivos = {}, ordem = [], quer = null; if (ids) { quer = {}; ids.forEach(function (i) { quer[String(i)] = 1; }); }
    arr(opsPlanas).forEach(function (o) {
      if (!o || o.id == null) return; var id = String(o.id);
      if (o.op === "apagar") { delete vivos[id]; return; }
      if ((o.op === "trecho" || o.op === "familia") && o.mist != null) { if (!vivos[id]) ordem.push(id); vivos[id] = String(o.mist); }
    });
    return ordem.filter(function (id) { return vivos[id] && (!quer || quer[vivos[id]]); }).map(function (id) { return { id: id, ponto: vivos[id] }; });
  }
  function achatar(ops) { var o = []; arr(ops).forEach(function rec(x) { if (!x) return; if (x.op === "lote") arr(x.ops).forEach(rec); else o.push(x); }); return o; }
  function desfeito(ops, estado, ids) {
    var todas = achatar(ops), peca = {}, quer = null, pontos = {}, out = [], semVolta = [], volta = [], preferidos = {}, T = {}, i, L;
    todas.forEach(function (o) { if (o.op === "familia" && o.mist != null) peca[String(o.mist)] = o; });
    /* os de costas na mesma descida se desfazem juntos: devolver a descida de um deixa o outro sem água */
    if (ids) { L = arr(ids).map(String); quer = []; for (i = 0; i < L.length; i++) { if (quer.indexOf(L[i]) >= 0) continue; quer.push(L[i]); L = L.concat(arr(peca[L[i]] && peca[L[i]].mistGrupo)); } }
    anteriores(todas, quer).forEach(function (a) { out.push({ op: "apagar", id: a.id, mist: a.ponto }); pontos[a.ponto] = 1; });
    trechosDe(estado).forEach(function (t) { T[String(t.id)] = t; });
    Object.keys(pontos).forEach(function (p) {
      var f = famDe(estado, p), m = peca[p]; if (f && f.inst && f.inst.Misturador_externo) out.push({ op: "instancia", id: p, inst: { Misturador_externo: false }, mist: p });
      var igual = !!(f && m && m.mistAntes) && Object.keys(m.mistDepois || {}).every(function (id) { var t = T[id], g = m.mistDepois[id]; return t && d3(t.p1, g[0]) <= 0.002 && d3(t.p2, g[1]) <= 0.002; });   // hid:ok 2 mm: o tubo está onde a montagem deixou
      if (igual) volta = volta.concat(cp(m.mistAntes.ops).map(function (o) { o.mistDe = p; return o; })); else semVolta.push(p);
      /* o modelo e a altura que a pessoa trocou no misturador valem na próxima montagem */
      var fm0 = m && famDe(estado, m.id), dy = f && fm0 ? num(fm0.y, 0) - num(f.y, 0) : null;
      if (fm0 && (String(fm0.tipoId) !== String(m.tipoId) || Math.abs(num(fm0.y, 0) - num(m.y, 0)) > 0.001)) preferidos[p] = { modelo: String(fm0.tipoId), altura: Math.abs(num(fm0.y, 0) - num(m.y, 0)) > 0.001 ? r4(dy) : null };   // hid:ok 1 mm
    });
    return { ops: out.concat(volta), pontos: Object.keys(pontos), semVolta: semVolta, preferidos: preferidos };
  }
  /* O DIÂMETRO CALCULADO MUDOU A BITOLA (o Traçar monta antes de calcular): a fria que sobe para DN 25 pede o corpo de 3/4", não o de 1/2". Troca o modelo nas próprias ops do plano e
     leva as pontas dos tubos para as bocas novas (2 mm de cada lado). Só sobe de bitola: descer de volta deixaria o plano oscilando entre os dois. → [{ famInst, de, para }] */
  function acertarTipo(ops, estado, aval) {
    var M = HMF(), B = BI(), todas = achatar(ops), trocas = [];
    todas.forEach(function (o) {
      if (o.op !== "familia" || o.mist == null || !M.ehMisturador(o.famId)) return; var atual = M.modelo(o.tipoId), f = famDe(estado, o.id); if (!atual || !f || atual.forma > 2) return;   // hid:ok só o corpo de dois registros com rosca tem as duas bitolas
      var ant = B.conectoresDoEstado({ familias: [f] }, aval), bAF = ant.filter(function (k) { return k.sistema === "agua_fria"; })[0], tAF = bAF && trechosDe(estado).filter(function (t) { return t.sistema === "agua_fria" && (d3(t.p1, bAF) <= 0.002 || d3(t.p2, bAF) <= 0.002); })[0];   // hid:ok 2 mm: a ponta na boca
      var novo = tAF && num(tAF.dn, 0) > atual.dn ? M.escolher({ cenario: atual.cenario, dn: tAF.dn, forma: "dois" }) : null; if (!novo || novo.dn <= atual.dn) return;
      var f2 = cp(f); f2.tipoId = novo.id; var dep2 = B.conectoresDoEstado({ familias: [f2] }, aval);
      ant.forEach(function (k) { var n = dep2.filter(function (q) { return q.id === k.id; })[0]; if (!n) return; todas.forEach(function (q) { if (q.op === "trecho") ["p1", "p2"].forEach(function (p) { if (q[p] && d3(q[p], k) <= 0.002) q[p] = { x: r4(n.x), y: r4(n.y), z: r4(n.z) }; }); }); });   // hid:ok idem
      trocas.push({ famInst: String(o.mist), de: atual.id, para: novo.id }); o.tipoId = novo.id;
    });
    return trocas;
  }
  function desfazer(ops, estado, ids) { return desfeito(ops, estado, ids).ops; }

  var HidMistura = { VERSAO: 1, GEO: GEO, precisa: precisa, montar: montar, montarTodos: montarTodos, cruzamentos: cruzamentos, transpor: transpor, folgas: folgas, anteriores: anteriores, desfazer: desfazer, desfeito: desfeito, cruzarTodos: cruzarTodos, acertarTipo: acertarTipo, servindo: servindo, simular: simular,
                     _int: { segSeg: segSeg, quadro: quadro, cauda: cauda, caminhos: caminhos } };
  global.HidMistura = HidMistura;
  if (typeof module !== "undefined" && module.exports) module.exports = HidMistura;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
