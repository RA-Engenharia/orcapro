/* =====================================================================
 * hidperfil.js: PERFIL LONGITUDINAL PELO CAMINHO QUE O USUÁRIO RISCA NA PLANTA (28/12/2026). Motor PURO, ES5, Node-testável. Global: HidPerfil.
 * Pedido do Rogério, sobre a folha da rede externa: "gostei muito dessa ideia do perfil longitudinal sair assim e você pode implementar para os
 * usuários também conseguirem criar esses perfis através de um perímetro traçado manual em uma planta, onde vai sair nesse modelo já com cotas".
 *
 * O caminho é uma LINHA DE REFERÊNCIA com ficha de perfil (op instRef, js/biminst.js: { id, nome, pts, perfil: { dn?, decl?, prof?, terreno? } }): o desenho na
 * planta e no 3D, o encaixe, a seleção e o Delete são os dela. O Ligar A → B não segue linha de perfil (js/hidlinharef.js).
 * montar(estado, ix, perfil) devolve a MESMA ficha de redeExterna (js/hidpranchasanalista.js), para sair na mesma folha:
 *   · passando por cima de tubo do projeto: lê os tubos e as caixas que estão no caminho (cota, DN, caimento e profundidade do modelo);
 *   · sem tubo embaixo: PROPÕE a rede (caixa nos vértices e a cada 25 m no máximo, DN, caimento e profundidade inicial do usuário). Nada disso
 *     entra no modelo: a folha diz "PROPOSTA" e o desenho do projeto não muda (gerar documento nunca altera o desenho).
 * ⚠ O perfil é lido sempre no sentido do ESCOAMENTO: riscado ao contrário, o caminho é invertido, senão a distância zero cairia na saída.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento e folga da conta
  function dois(n) { return (n < 10 ? "0" : "") + n; }   // hid:ok arredondamento e folga da conta
  /* hid:geometria-inicio - busca no desenho (m): a folga do risco à mão até o eixo do tubo e da caixa, o passo da leitura */
  var K = { tol: 0.45, passo: 0.05, minimo: 0.15, paralelo: 0.94, dobra: 0.12, casa: 0.06, ponta: 0.6 };
  /* a proposta: DN e profundidade de partida (editáveis nas Propriedades). O caimento parte do mínimo do DN (BimInst.declMinDn) */
  var PADRAO = { dn: 100, prof: 0.4, fundo: 0.04 };
  /* hid:geometria-fim */
  var CAIXAS = /^caixa_(inspecao|gordura|passagem|areia)/, GRUPOS = [["esgoto"], ["pluvial"], ["ventilacao"], ["agua_fria", "agua_quente"]];

  function linha(P) { var s = [0]; for (var i = 1; i < P.length; i++) s.push(s[i - 1] + Math.sqrt(Math.pow(P[i].x - P[i - 1].x, 2) + Math.pow(P[i].z - P[i - 1].z, 2))); return { P: P, s: s, L: s[s.length - 1] }; }
  function projetar(L, p) {
    var m = null; for (var i = 1; i < L.P.length; i++) {
      var a = L.P[i - 1], b = L.P[i], dx = b.x - a.x, dz = b.z - a.z, c = Math.sqrt(dx * dx + dz * dz); if (!(c > 0)) continue;
      var t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / (c * c))), qx = a.x + dx * t, qz = a.z + dz * t, d = Math.sqrt(Math.pow(p.x - qx, 2) + Math.pow(p.z - qz, 2));
      if (!m || d < m.d - 1e-9) m = { d: d, s: L.s[i - 1] + c * t, ux: dx / c, uz: dz / c, i: i };   // hid:ok arredondamento e folga da conta
    } return m;
  }
  function ponto(L, s) { for (var i = 1; i < L.P.length; i++) if (s <= L.s[i] + 1e-9 || i === L.P.length - 1) { var c = L.s[i] - L.s[i - 1], t = c > 0 ? Math.max(0, Math.min(1, (s - L.s[i - 1]) / c)) : 0; return { x: L.P[i - 1].x + (L.P[i].x - L.P[i - 1].x) * t, z: L.P[i - 1].z + (L.P[i].z - L.P[i - 1].z) * t }; } }   // hid:ok arredondamento e folga da conta
  function limpa(pontos) { var out = []; arr(pontos).forEach(function (p) { if (!p || !fin(p.x) || !fin(p.z)) return; var u = out[out.length - 1]; if (!u || Math.abs(u.x - p.x) + Math.abs(u.z - p.z) > 1e-3) out.push({ x: p.x, z: p.z }); }); return out; }   // hid:ok 1 mm: ponto repetido

  /* a parte do tubo que corre junto do caminho: { s0, s1, y0, y1, d } ou null */
  function juntoDoCaminho(L, t) {
    if (!t.p1 || !t.p2) return null; var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, c = Math.sqrt(dx * dx + dz * dz); if (c < K.minimo || Math.abs(t.p2.y - t.p1.y) > c) return null;   /* o tubo em pé é um ponto no perfil: quem mostra é a caixa ou o corte */
    var n = Math.max(2, Math.ceil(c / K.passo)), at = null, bom = null, sinal = 0; for (var i = 0; i <= n; i++) {
      var f = i / n, q = projetar(L, { x: t.p1.x + dx * f, z: t.p1.z + dz * f }), cs = q ? (dx * q.ux + dz * q.uz) / c : 0, ok = q && q.d <= K.tol && Math.abs(cs) >= K.paralelo;
      if (ok) { if (!at) at = { f0: f, sA: q.s, soma: 0, n: 0 }; at.f1 = f; at.sB = q.s; at.soma += q.d; at.n++; sinal += cs; }
      if ((!ok || i === n) && at) { if (!bom || at.f1 - at.f0 > bom.f1 - bom.f0) bom = at; at = null; }
    }
    if (!bom || Math.abs(bom.sB - bom.sA) < K.minimo) return null; var Y = function (f) { return t.p1.y + (t.p2.y - t.p1.y) * f; };
    return bom.sA <= bom.sB ? { s0: bom.sA, s1: bom.sB, y0: Y(bom.f0), y1: Y(bom.f1), f0: bom.f0, f1: bom.f1, d: bom.soma / bom.n, dir: 1, t: t } : { s0: bom.sB, s1: bom.sA, y0: Y(bom.f1), y1: Y(bom.f0), f0: bom.f0, f1: bom.f1, d: bom.soma / bom.n, dir: -1, t: t };
  }
  function tubosDoCaminho(L, trs) {
    for (var g = 0; g < GRUPOS.length; g++) {
      var c = trs.filter(function (t) { return GRUPOS[g].indexOf(t.sistema) >= 0; }).map(function (t) { return juntoDoCaminho(L, t); }).filter(Boolean); if (!c.length) continue;   // eslint-disable-line no-loop-func
      /* dois tubos lado a lado no mesmo pedaço: fica o mais perto do risco (o mais comprido desempata) */
      c.sort(function (p, q) { return Math.abs(p.d - q.d) > K.casa ? p.d - q.d : (q.s1 - q.s0) - (p.s1 - p.s0); }); var out = [];
      c.forEach(function (q) { if (!out.some(function (u) { return Math.min(u.s1, q.s1) - Math.max(u.s0, q.s0) > K.dobra; })) out.push(q); });
      return out.sort(function (p, q) { return p.s0 - q.s0; });
    } return [];
  }
  /* ⚠ A DISTÂNCIA É A DO TUBO, NÃO A DO RISCO: riscado à mão, o caminho passa torto a uns centímetros do eixo e o trecho de 2,66 m saía com 2,68 m. O risco só diz QUAIS tubos entram e em
     que ordem; o comprimento sai do eixo deles. O risco que para um pouco antes da ponta do tubo pega o tubo inteiro. null = os tubos não formam um caminho seguido: vale o risco */
  function eixoReal(tubos) {
    var out = [], S = 0, novos = tubos.map(function (q) {
      var ss = [], dx = q.t.p2.x - q.t.p1.x, dz = q.t.p2.z - q.t.p1.z, c = Math.sqrt(dx * dx + dz * dz), a = q.f0 * c <= K.ponta ? 0 : q.f0, b = (1 - q.f1) * c <= K.ponta ? 1 : q.f1, A = { x: q.t.p1.x + dx * a, z: q.t.p1.z + dz * a }, B = { x: q.t.p1.x + dx * b, z: q.t.p1.z + dz * b };
      [q.dir > 0 ? A : B, q.dir > 0 ? B : A].forEach(function (p) { var u = out[out.length - 1]; var h = u ? Math.sqrt(Math.pow(u.x - p.x, 2) + Math.pow(u.z - p.z, 2)) : 0; if (!u || h > 1e-3) { S += h; out.push(p); } ss.push(S); });   // hid:ok 1 mm
      /* a cota anda junto com a ponta: a leitura de 5 em 5 cm para antes do canto e o caimento de 1,0 % saía menor */
      var ya = q.t.p1.y + (q.t.p2.y - q.t.p1.y) * a, yb = q.t.p1.y + (q.t.p2.y - q.t.p1.y) * b; return { s0: ss[0], s1: ss[1], y0: q.dir > 0 ? ya : yb, y1: q.dir > 0 ? yb : ya, d: q.d, dir: q.dir, t: q.t };
    });
    return out.length > 1 ? { P: out, tubos: novos } : null;
  }
  function minimoDe(dn, sis) { var B = dep("BimInst", "./biminst.js"), v = null; try { v = B && B.declMinDn ? B.declMinDn(sis || "esgoto", dn) : null; } catch (e) { v = null; } return fin(v) ? v : null; }
  function espacoMax() { return 25; }   // hid:ok m entre dispositivos de inspeção (NBR 8160, 4.2.6.2), o mesmo de js/hides.js

  function montar(estado, ix, pf) {
    var P = limpa(pf && pf.pontos); if (P.length < 2) return null; var L = linha(P); if (!(L.L >= K.minimo)) return null;
    var ins = (estado && estado.instalacoes) || {}, tubos = tubosDoCaminho(L, arr(ins.trechos)); if (!tubos.length) return propor(P, pf);
    /* o sentido: o da queda das cotas; sem queda, o do desenho dos tubos */
    var queda = 0, dir = 0; tubos.forEach(function (q) { queda += q.y0 - q.y1; dir += q.dir * (q.s1 - q.s0); });
    if (tubos[0].t.sistema !== "agua_fria" && tubos[0].t.sistema !== "agua_quente" && (Math.abs(queda) > 1e-3 ? queda < 0 : dir < 0)) { P.reverse(); L = linha(P); tubos = tubosDoCaminho(L, arr(ins.trechos)); }   // hid:ok 1 mm
    var eixo = eixoReal(tubos); if (eixo) { P = eixo.P; L = linha(P); tubos = eixo.tubos; }
    var sis = tubos[0].t.sistema, caixas = arr(ins.pecas).filter(function (p) { return CAIXAS.test(txt(p.peca)); }).map(function (p) { var q = projetar(L, p), pr = fin(p.prof) ? p.prof : null; return { id: p.id, peca: p.peca, nome: txt(p.nome) || txt(p.id), x: p.x, z: p.z, s: q.s, d: q.d, tampa: p.y, prof: pr, fundo: pr == null ? null : p.y - pr }; })
      .filter(function (q) { return q.d <= K.tol; }).sort(function (a, b) { return a.s - b.s; });
    /* a ponta do tubo no centro da caixa: o risco à mão passa a uns centímetros do eixo e a caixa tem de cair em cima do encontro */
    tubos.forEach(function (q) { caixas.forEach(function (cx) { ["s0", "s1"].forEach(function (k) { if (Math.abs(q[k] - cx.s) < K.tol) q[k] = cx.s; }); }); });
    var trechos = tubos.filter(function (q) { return q.s1 - q.s0 > K.casa; }).map(function (q) {
      var inf = (ix && ix[sis] && ix[sis][q.t.id]) || {}, c = q.s1 - q.s0, grav = /esgoto|pluvial/.test(sis), dc = fin(inf.declividade_pct) ? inf.declividade_pct : grav ? (q.y0 - q.y1) / c * 100 : null, dn = inf.dn != null ? inf.dn : q.t.dn, dm = fin(inf.declividadeMin_pct) ? inf.declividadeMin_pct : grav ? minimoDe(dn, sis) : null;   // hid:ok razão em %
      return { id: q.t.id, sistema: sis, sit: !grav ? "ok" : !fin(dc) || !fin(dm) ? "pendente" : dc < dm - 0.005 ? "abaixo" : "ok", dn: dn, decl_pct: dc, declMin_pct: dm, comp_m: c, yMont: q.y0, yJus: q.y1, s0: q.s0, s1: q.s1, saida: false, p1: ponto(L, q.s0), p2: ponto(L, q.s1) };   // hid:ok meio centésimo de por cento: arredondamento
    });
    if (!trechos.length) return null; var ult = trechos[trechos.length - 1], ter = caixas.length ? null : fin(pf.terreno) ? pf.terreno : 0;
    /* só o pedaço com rede: o risco que passa da última caixa não vira terreno vazio na folha */
    var s0 = Math.min.apply(null, trechos.map(function (t) { return t.s0; }).concat(caixas.map(function (q) { return q.s; })));
    trechos.forEach(function (t) { t.s0 -= s0; t.s1 -= s0; }); caixas.forEach(function (q) { q.s -= s0; });
    trechos.forEach(function (t, i) { t.nome = "T" + (i + 1); });
    var fim = Math.max(ult.s1, caixas.length ? caixas[caixas.length - 1].s : 0), pU = ult.p2;
    return ficha(pf, { caixas: caixas, trechos: trechos, vertices: P.map(function (p, i) { return { x: p.x, z: p.z, s: L.s[i] - s0 }; }), comprimento_m: fim, terreno: ter, sistema: sis, ligacao: { x: pU.x, z: pU.z, y: ult.yJus, s: ult.s1, livre: true, dn: ult.dn, cotaPublica: null } });
  }
  function ficha(pf, R) { R.id = pf.id; R.nome = txt(pf.nome) || "PERFIL"; R.manual = true; return R; }

  /* sem tubo no caminho: a rede proposta. O caimento é o do usuário ou o mínimo do DN */
  function propor(P, pf) {
    var L = linha(P), dn = fin(pf.dn) ? pf.dn : PADRAO.dn, dm = minimoDe(dn, "esgoto"), i = fin(pf.decl) ? pf.decl : dm, ter = fin(pf.terreno) ? pf.terreno : 0, prof = fin(pf.prof) ? pf.prof : PADRAO.prof; if (!fin(i)) return null;
    var ss = [0]; for (var k = 1; k < L.s.length; k++) { var a = L.s[k - 1], c = L.s[k] - a, n = Math.ceil(c / espacoMax() - 1e-9); for (var j = 1; j <= n; j++) ss.push(a + c * j / n); }   // hid:ok arredondamento e folga da conta
    function eixo(s) { return ter - prof + PADRAO.fundo + dn / 2000 - i / 100 * s; }   /* a geratriz de dentro fica no fundo da caixa mais a espessura da calha */   // hid:ok mm para m e %
    var caixas = ss.map(function (s, k2) { var p = ponto(L, s), pr = r4(prof + i / 100 * s); return { id: pf.id + "-ci" + (k2 + 1), peca: "caixa_inspecao", nome: "CI-" + dois(k2 + 1), x: p.x, z: p.z, s: s, tampa: ter, prof: pr, fundo: ter - pr }; }), trechos = [];   // hid:ok %
    for (k = 1; k < ss.length; k++) trechos.push({ id: pf.id + "-c" + k, nome: "T" + k, sistema: "esgoto", sit: fin(dm) ? (i < dm - 0.005 ? "abaixo" : "ok") : "pendente", dn: dn, decl_pct: i, declMin_pct: dm, comp_m: ss[k] - ss[k - 1], yMont: eixo(ss[k - 1]), yJus: eixo(ss[k]), s0: ss[k - 1], s1: ss[k], saida: false, p1: ponto(L, ss[k - 1]), p2: ponto(L, ss[k]) });   // hid:ok arredondamento
    var u = trechos[trechos.length - 1];
    return ficha(pf, { proposta: true, caixas: caixas, trechos: trechos, vertices: P.map(function (p, i2) { return { x: p.x, z: p.z, s: L.s[i2] }; }), comprimento_m: L.L, terreno: ter, sistema: "esgoto", ligacao: { x: u.p2.x, z: u.p2.z, y: u.yJus, s: u.s1, livre: true, dn: dn, cotaPublica: null } });
  }
  /* a rede de mentira da proposta, para a folha desenhar tubo e caixa de verdade sem pôr nada no modelo: a rede do projeto (em tom claro) mais o que foi proposto */
  function redeDaProposta(rede, R) {
    var o = {}, k; for (k in rede || {}) o[k] = rede[k];
    o.trechos = arr(o.trechos).concat(R.trechos.map(function (t) { return { id: t.id, sistema: "esgoto", material: "pvc_esgoto", dn: t.dn, p1: { x: t.p1.x, y: t.yMont, z: t.p1.z }, p2: { x: t.p2.x, y: t.yJus, z: t.p2.z } }; }));
    o.pecas = arr(o.pecas).concat(R.caixas.map(function (q) { return { id: q.id, peca: "caixa_inspecao", sistema: "esgoto", x: q.x, y: q.tampa, z: q.z, prof: q.prof, nome: q.nome, tipoCaixa: q.prof <= 1 ? "tigre" : "alvenaria", rotY: 0 }; }));   // hid:ok 1,00 m: o limite da caixa plástica (ficha Tigre)
    o.ligacoes = arr(o.ligacoes).slice(); R.caixas.forEach(function (q) { R.trechos.forEach(function (t) { [[t.p1, t.yMont, t.s0], [t.p2, t.yJus, t.s1]].forEach(function (e) { if (Math.abs(e[2] - q.s) < 1e-6) o.ligacoes.push({ tipo: "peca", alvo: q.id, trecho: t.id, x: e[0].x, y: e[1], z: e[0].z }); }); }); });   // hid:ok arredondamento e folga da conta
    return o;
  }
  /* CAMINHO COMPRIDO: 60 m numa folha só saíam em 1:500 e o tubo virava um fio. Reparte nas caixas (ou no fim do trecho) para cada folha ficar em escala de obra; a distância do quadro
     continua contada desde a primeira caixa (sIni). O trecho mais comprido que a folha fica inteiro */
  function partes(R, maxM) {
    if (!R || !(maxM > 0) || R.comprimento_m <= maxM || R.trechos.length < 2) return [R];
    var grupos = [], g = null; R.trechos.forEach(function (t) { if (!g || t.s1 - g[0].s0 > maxM + 1e-6) { g = []; grupos.push(g); } g.push(t); }); if (grupos.length < 2) return [R];   // hid:ok arredondamento e folga da conta
    return grupos.map(function (ts, k) {
      var a = ts[0].s0, b = ts[ts.length - 1].s1, o = {}, c; for (c in R) o[c] = R[c]; function desl(q, novo) { var z = {}, j; for (j in q) z[j] = q[j]; for (j in novo) z[j] = novo[j]; return z; }
      o.parte = { k: k + 1, n: grupos.length }; o.sIni = a; o.comprimento_m = b - a; o.trechos = ts.map(function (t) { return desl(t, { s0: t.s0 - a, s1: t.s1 - a }); });
      o.caixas = R.caixas.filter(function (q) { return q.s >= a - K.casa && q.s <= b + K.casa; }).map(function (q) { return desl(q, { s: q.s - a }); });
      o.vertices = [{ x: ts[0].p1.x, z: ts[0].p1.z, s: 0 }].concat(R.vertices.filter(function (v) { return v.s > a + 1e-3 && v.s < b - 1e-3; }).map(function (v) { return { x: v.x, z: v.z, s: v.s - a }; }), [{ x: ts[ts.length - 1].p2.x, z: ts[ts.length - 1].p2.z, s: b - a }]);   // hid:ok 1 mm: vértice na ponta
      var u = ts[ts.length - 1]; o.ligacao = { x: u.p2.x, z: u.p2.z, y: u.yJus, s: b - a, livre: true, dn: u.dn, cotaPublica: null }; return o;
    });
  }
  /* as linhas de perfil do projeto, na ordem em que foram riscadas */
  function linhas(estado) { return arr(estado && estado.instalacoes && estado.instalacoes.referencias).filter(function (r) { return !!(r && r.perfil && !r.perfil.ele); }).map(function (r) { var o = { id: r.id, nome: r.nome, pontos: arr(r.pts).map(function (p) { return { x: p.x, z: p.z }; }) }; for (var k in r.perfil) o[k] = r.perfil[k]; return o; }); }
  function proximoNome(estado) { var usados = {}, n = 1; linhas(estado).forEach(function (l) { usados[l.nome] = 1; }); while (usados["PERFIL " + n]) n++; return "PERFIL " + n; }
  function todos(estado, ix) { return linhas(estado).map(function (p) { return montar(estado, ix, p); }).filter(Boolean); }
  /* o recado da ferramenta: o que o perfil achou no caminho */
  function resumo(R) {
    if (!R) return "O caminho é curto demais para um perfil."; var c = R.comprimento_m.toFixed(2).replace(".", ","), abaixo = R.trechos.filter(function (t) { return t.sit === "abaixo"; }).length;
    return R.nome + ": " + c + " m, " + R.trechos.length + " trecho(s), " + R.caixas.length + " caixa(s)" + (R.proposta ? ". Não há tubo nesse caminho: a folha sai como PROPOSTA, com DN " + R.trechos[0].dn + " e caimento de " + R.trechos[0].decl_pct.toFixed(1).replace(".", ",") + " %" : " do projeto") + (abaixo ? "; " + abaixo + " trecho(s) com caimento abaixo do mínimo" : "") + ".";
  }
  var HidPerfil = { VERSAO: 1, K: K, PADRAO: PADRAO, montar: montar, todos: todos, partes: partes, linhas: linhas, proximoNome: proximoNome, minimoDe: minimoDe, resumo: resumo, redeDaProposta: redeDaProposta, _int: { linha: linha, projetar: projetar, juntoDoCaminho: juntoDoCaminho } };
  global.HidPerfil = HidPerfil;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPerfil;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
