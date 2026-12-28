/* =====================================================================
 * elepadrao.js (ElePadrao) — DO PADRÃO DE ENTRADA ATÉ O QUADRO (motor puro, ES5, Node-testável; 28/12/2026).
 *
 * Pedido do Rogério: "o cabo vai sair dele". Com a família `ele-padrao-entrada` (js/elefamilias4.js) no modelo, o comprimento do alimentador deixa de ser o
 * provisório: é o caminho do disjuntor da entrada até o quadro, medido no modelo. Quem chama é o js/elecircuitos.js (analisar), que continua dono da conta
 * da seção, da queda, do cabo e do orçamento. Aqui não se calcula circuito nenhum e nada é gravado.
 *
 *   ElePadrao.medir({ estado, quadro, avaliarFam }) → null (não há padrão no modelo, ou não há quadro) |
 *     { id, tipoId, nome, faixa, disjuntor_A, fases, quantos, saida, comprimento, interno, semDuto, tracado, trechos[], pedacos[{trecho, L}], dns[], estimado }
 *       interno  = do disjuntor à boca de saída, por dentro da peça (parâmetro Saida_interna)
 *       semDuto  = o que é cabo sem eletroduto a cobrar: dentro das caixas, e a saída pela parede que a própria família já mede
 *       tracado  = eletroduto do modelo no caminho: as instalações já o contam, o alimentador só soma o cabo
 *       estimado = não há eletroduto contínuo até o quadro: o que falta sai em L (planta + desnível)
 *   ElePadrao.conselho(entrada, padrao) → { ok, texto } — compara a faixa que a demanda pede com a do padrão do modelo
 *
 * ⚠ SUGESTÃO, NUNCA TROCA SOZINHA: quem escolhe o tipo do padrão é a pessoa. Este arquivo não devolve operação nenhuma.
 * ⚠ A CAIXA EM VALA É FAMÍLIA, NÃO PEÇA: o grafo do js/eletracado.js só atravessa as peças `caixa_*`. Sem ligar aqui as bocas da caixa enterrada, o duto
 *   que passa por uma caixa no meio do terreno parecia interrompido e o alimentador voltava à estimativa em L.
 * Teste: node tools/test-ele-alimentador-modelo.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function txt(v) { return v == null ? "" : String(v); }
  function d3(a, b) { var x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return Math.sqrt(x * x + y * y + z * z); }
  function br(v) { return v.toFixed(2).replace(".", ","); }
  var ID = "ele-padrao-entrada", CAIXAS = /^ele-caixa-(enterrada|passagem-pvc)$/, CAPT = 0.12;   /* CAPT: a mesma captura de ponta do js/eletracado.js */
  /* a ordem de porte das faixas da ND-5.1 (tabelas 1 e 2) */
  var ORDEM = ["A1", "B1", "C1", "C2", "C3", "C4", "C5", "C6"], FASES = { A: "monofásico", B: "bifásico", C: "trifásico" };

  function avalia(fn, f) { try { return typeof fn === "function" ? fn(f.famId, f.tipoId, f.inst || {}) : null; } catch (e) { return null; } }
  function noMundo(av, f) { var BI = dep("BimInst", "./biminst.js"); return BI && BI.conectoresDe ? BI.conectoresDe(av, f).filter(function (k) { return k.sistema === "eletrica"; }) : []; }
  function achar(estado, avaliarFam) {
    return arr(estado && estado.familias).filter(function (f) { return f && f.famId === ID && !(f.faseDemolida && f.faseDemolida !== "Nenhum"); }).map(function (f) {
      var av = avalia(avaliarFam, f), v = av && av.valores; if (!v || av.ok === false) return null;
      var saidas = noMundo(av, f).filter(function (k) { return /:saida_/.test(k.id); }); return saidas.length ? { f: f, v: v, saidas: saidas } : null;
    }).filter(Boolean);
  }
  /* as bocas de cada caixa em vala, ligadas pelo meio dela (o cabo atravessa a caixa; eletroduto não há) */
  function ligarCaixas(G, estado, avaliarFam) {
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || !CAIXAS.test(txt(f.famId))) return;
      var av = avalia(avaliarFam, f), bocas = av ? noMundo(av, f) : []; if (!bocas.length) return;
      var c = [num(f.x, 0), bocas.reduce(function (s, b) { return s + b.y; }, 0) / bocas.length, num(f.z, 0)], k = G.nos.length, perto = [];
      G.nos.forEach(function (n) { if (n.tipo === "ponta" && bocas.some(function (b) { return d3(n.p, [b.x, b.y, b.z]) <= CAPT + 1e-9; })) perto.push(n.k); });
      if (perto.length < 1) return;
      G.nos.push({ k: k, p: c, tipo: "caixa", ref: txt(f.id) }); G.adj[k] = [];
      perto.forEach(function (n) { var L = d3(G.nos[n].p, c); G.adj[k].push({ b: n, L: L, trecho: null }); G.adj[n].push({ b: k, L: L, trecho: null }); });
    });
  }
  /* o que já está traçado a partir da saída, mesmo sem chegar ao quadro: conta como eletroduto do modelo (as instalações já o somam) */
  function soltoDe(G, n0) {
    var visto = {}, fila = [n0], L = 0, ids = {}, usados = {}; if (n0 == null) return { L: 0, ids: [] }; visto[n0] = 1;
    while (fila.length) { var u = fila.shift(); arr(G.adj[u]).forEach(function (e) { var a = u < e.b ? u + "|" + e.b : e.b + "|" + u; if (e.trecho && !usados[a + e.trecho]) { usados[a + e.trecho] = 1; L += e.L; ids[e.trecho] = 1; } if (!visto[e.b]) { visto[e.b] = 1; fila.push(e.b); } }); }
    return { L: L, ids: Object.keys(ids) };
  }
  function medir(o) {
    var est = o && o.estado, qd = o && o.quadro, Tr = dep("EleTracado", "./eletracado.js"); if (!qd || !qd.p || !Tr) return null;
    var P = achar(est, o.avaliarFam); if (!P.length) return null;
    var pts = []; P.forEach(function (p, i) { p.saidas.forEach(function (s, j) { pts.push({ id: i + "|" + j, no: [s.x, s.y, s.z] }); }); });
    var G = Tr.grafo(est, { id: qd.id || "QD", p: qd.p, raio: qd.raio, u: qd.u, dir: qd.dir, largura: qd.largura, altura: qd.altura }, pts); ligarCaixas(G, est, o.avaliarFam);
    var R = Tr.rotas(G, { pontos: pts.map(function (q) { return q.id; }) }), melhor = null;
    pts.forEach(function (q) {
      var ij = q.id.split("|"), p = P[+ij[0]], s = p.saidas[+ij[1]], r = R[q.id], c = { p: p, s: s, no: G.noDePonto[q.id], estimado: !r, trechos: [], pedacos: [], tracado: 0 };
      if (r) {
        var cx = 0; r.passos.forEach(function (x) { if (!x.trecho && (G.nos[x.de].tipo === "caixa" || G.nos[x.para].tipo === "caixa")) cx += d3(G.nos[x.de].p, G.nos[x.para].p); });
        c.trechos = r.trechos; c.pedacos = r.pedacos; c.tracado = r.comprimento; c.fora = r.comprimento + cx; c.emCaixa = cx;
      } else c.fora = Math.abs(s.x - qd.p[0]) + Math.abs(s.z - qd.p[2]) + Math.abs(s.y - qd.p[1]);
      /* com eletroduto vence o estimado; entre iguais, o caminho mais curto */
      if (!melhor || (melhor.estimado && !c.estimado) || (melhor.estimado === c.estimado && c.fora < melhor.fora - 1e-9)) melhor = c;
    });
    /* onde não há eletroduto a cobrar: dentro das caixas do caminho, na caixa de passagem do próprio padrão (0,46 m por fora), na curva que desce dela até a vala e na saída pela parede: as duas a família já mede e cobra */
    var v = melhor.p.v, interno = num(v.Saida_interna, 0), semDuto = num(melhor.emCaixa, 0) + (num(v.Cod_montagem, 0) > 1 ? interno : num(v.Caixa_passagem, 0) > 0 ? 0.46 + num(v.Descida_comprimento, 0) : 0);
    if (melhor.estimado) { var so = soltoDe(G, melhor.no); melhor.trechos = so.ids; melhor.tracado = Math.min(so.L, melhor.fora); }
    var dns = {}; melhor.trechos.forEach(function (t) { var tt = G.trechos[t]; if (tt) dns[num(tt.dn, 0)] = 1; });
    return { id: txt(melhor.p.f.id), tipoId: txt(melhor.p.f.tipoId), faixa: txt(v.Faixa), disjuntor_A: num(v.Disjuntor_A, null), fases: num(v.Fases, null), quantos: P.length, saida: melhor.s.id.split(":").pop(),
      comprimento: r2(interno + melhor.fora), interno: r2(interno), semDuto: r2(semDuto), tracado: r2(melhor.tracado), trechos: melhor.trechos, pedacos: melhor.pedacos, dns: Object.keys(dns).map(Number).sort(function (a, b) { return a - b; }), estimado: melhor.estimado };
  }

  /* o tipo que a demanda do projeto pede (faixa da ND-5.1) × o padrão do modelo */
  function nomeFaixa(fx, A) { return (FASES[fx.charAt(0)] || "") + (A ? " de " + A + " A" : "") + ", faixa " + fx; }
  function temNaBiblioteca(fx) { var E4 = dep("EleFamilias4", "./elefamilias4.js"); return !!(E4 && E4.familias[0].tipos.some(function (t) { return t.valores.Faixa === fx; })); }
  function conselho(entrada, padrao) {
    var fx = txt(entrada && entrada.faixa), a = ORDEM.indexOf(fx), b = padrao ? ORDEM.indexOf(padrao.faixa) : -1; if (a < 0) return null;
    var pede = "a demanda calculada pede o padrão " + nomeFaixa(fx, entrada.disjuntor_A) + " (CEMIG ND-5.1, " + txt(entrada.tabela).replace(" (", ", ").replace(")", "") + ")", sem = temNaBiblioteca(fx) ? "" : ". A biblioteca não tem esse tipo: a norma pede projeto da entrada à parte";
    if (!padrao) return { ok: true, texto: "Sugestão: ponha no modelo a família \"Padrão de entrada de energia\"; " + pede + sem };
    if (b >= a) return { ok: true, texto: "" };
    return { ok: false, texto: "Padrão de entrada do modelo (" + nomeFaixa(padrao.faixa, padrao.disjuntor_A) + ") menor que o necessário: " + pede + sem + ". O tipo não é trocado sozinho: selecione o padrão e escolha o tipo" };
  }

  var ElePadrao = { VERSAO: 1, ID: ID, ORDEM: ORDEM, achar: achar, medir: medir, conselho: conselho, br: br };
  global.ElePadrao = ElePadrao;
  if (typeof module !== "undefined" && module.exports) module.exports = ElePadrao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
