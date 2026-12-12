/* =====================================================================
 * infsinal.js — SINALIZAÇÃO VIÁRIA: A OP, A PINTURA, AS PLACAS E OS DISPOSITIVOS (INF-12, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 * A tela é do js/infsinalui.js; os dados com fonte (MBST do CONTRAN, Res. 973/2022), do js/infsinaldados.js.
 * A OP (prefixo inf + id; a última de cada id vale; "…Apagar" remove — o mesmo contrato do js/infbueiro.js):
 *   infSinalizacao { id, nome?, eixoId, v (km/h REGULAMENTADA, informada), via "urbana"|"estrada"|"rodovia", criterioPlaca "minima"|"recomendada", sentido "duplo"|"unico",
 *     trechos:[{ s0, s1, eixo "LFO-1"|"LFO-2"|"LFO-3"|"nenhum", t?, e?, l?, d? }]   (a pessoa escolhe a marca de eixo POR TRECHO; LFO-2 leva o traço t e o espaço e do quadro do manual)
 *     bordo:{ ativo, dist? (m do limite da pista; padrão 0,10) }, ftp:{ l?, d?, ext? }, lre:{ l? },
 *     intersecoes:[{ id, s, hw2 (meia largura da pista transversal, m), papel "secundaria"|"principal"|"", apr "I"|"S"|"IS" (aproximações com marcação: I = vindo das estacas menores, S = das maiores), ftp, lre, pare, placa (bool) }],
 *     setas:[{ id, s, off, sent (+1 | −1), a (5 | 7,5) }], pareAreaM2? (área do estêncil do "PARE" informada pelo fornecedor),
 *     placas:[{ id, cod, s, lado "D"|"E", valor? (km/h da R-19) }],
 *     tachas:{ eixo, bordo, situacao "normal"|"especial" },
 *     lombadas:[{ id, s, tipo "A"|"B" }], faixasElevadas:[{ id, s, L1?, rampa? (%), H? (m) }], pintLombada:{ l?, e? } }
 * RESULTADO (resolver): elementos (polígonos em planta, para 3D, planta e prancha), quadro de pintura (m², m, un por tipo), quadro de placas, tachas, lombadas e faixas elevadas, avisos e pendências.
 * NENHUMA medida é de cabeça: o que o manual não traz (área do estêncil das letras do PARE) vira pendência; o que o manual dá como INTERVALO (ex.: largura da LFO-3, 0,10 a 0,15 m) é escolha do projetista,
 * validada contra o intervalo, e começa no valor MÍNIMO do intervalo, com a fonte.
 * ⚠ Este arquivo se registra no replay do BimEdit e põe o js/infops.js de novo no fim da fila; o replay guarda as ops em `saida.infSinal.ops` (não enumerável).
 * Teste: node tools/test-infsinal.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function DD() { return dep("InfSinalDados", "./infsinaldados.js"); }
  function PF() { return dep("InfEixoPerfil", "./infeixoperfil.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  var LIMITE = 256 * 1024;
  var OPS = ["infSinalizacao", "infSinalizacaoApagar"];
  function ehSinal(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }
  var TIPOS_EIXO = ["LFO-1", "LFO-2", "LFO-3", "nenhum"];

  /* ---------- a op ---------- */
  function lista(v, max) { return arr(v).slice(0, max || 500).filter(function (x) { return x && typeof x === "object"; }); }
  function opSinal(def) {
    def = def || {}; if (def.id == null || def.eixoId == null || def.eixoId === "") return null;
    var o = { op: "infSinalizacao", id: String(def.id), eixoId: String(def.eixoId), via: def.via === "estrada" || def.via === "rodovia" ? def.via : "urbana", criterioPlaca: def.criterioPlaca === "recomendada" ? "recomendada" : "minima", sentido: def.sentido === "unico" ? "unico" : "duplo" };
    if (txt(def.nome)) o.nome = txt(def.nome).slice(0, 80);
    var v = num(def.v, NaN); if (fin(v) && v > 0 && v <= 130) o.v = v;
    ["s0", "s1"].forEach(function (k) { var x = num(def[k], NaN); if (fin(x)) o[k] = r4(x); });
    o.trechos = lista(def.trechos).map(function (t) {
      var q = { s0: r4(num(t.s0, 0)), s1: r4(num(t.s1, 0)), eixo: TIPOS_EIXO.indexOf(t.eixo) >= 0 ? t.eixo : "nenhum" };
      ["t", "e", "l", "d"].forEach(function (k) { var x = num(t[k], NaN); if (fin(x) && x > 0) q[k] = r4(x); }); return q;
    }).filter(function (t) { return t.s1 > t.s0; });
    var b = def.bordo || {}; o.bordo = { ativo: !!b.ativo }; if (fin(num(b.dist, NaN))) o.bordo.dist = r4(num(b.dist, 0));
    ["ftp", "lre"].forEach(function (k) { var q = def[k]; if (q && typeof q === "object") { var r = {}; ["l", "d", "ext"].forEach(function (c) { var x = num(q[c], NaN); if (fin(x) && x > 0) r[c] = r4(x); }); o[k] = r; } });
    o.intersecoes = lista(def.intersecoes).map(function (q, i) {
      return { id: txt(q.id) || ("x" + (i + 1)), s: r4(num(q.s, 0)), hw2: r4(Math.max(0, num(q.hw2, 3.5))), papel: q.papel === "secundaria" || q.papel === "principal" ? q.papel : "", apr: q.apr === "I" || q.apr === "S" || q.apr === "IS" ? q.apr : "IS", ftp: !!q.ftp, lre: !!q.lre, pare: !!q.pare, placa: !!q.placa };
    });
    o.setas = lista(def.setas).map(function (q, i) { return { id: txt(q.id) || ("sa" + (i + 1)), s: r4(num(q.s, 0)), off: r4(num(q.off, 0)), sent: num(q.sent, 1) < 0 ? -1 : 1, a: num(q.a, 5) >= 7 ? 7.5 : 5 }; });
    if (fin(num(def.pareAreaM2, NaN)) && num(def.pareAreaM2, 0) > 0) o.pareAreaM2 = r4(num(def.pareAreaM2, 0));
    o.placas = lista(def.placas).filter(function (q) { return DD() && DD().PLACAS[q.cod]; }).map(function (q, i) { var r = { id: txt(q.id) || ("pl" + (i + 1)), cod: q.cod, s: r4(num(q.s, 0)), lado: q.lado === "E" ? "E" : "D" }; if (fin(num(q.valor, NaN))) r.valor = num(q.valor, 0); return r; });
    var t = def.tachas || {}; o.tachas = { eixo: !!t.eixo, bordo: !!t.bordo, situacao: t.situacao === "especial" ? "especial" : "normal" };
    o.lombadas = lista(def.lombadas).map(function (q, i) { return { id: txt(q.id) || ("lo" + (i + 1)), s: r4(num(q.s, 0)), tipo: q.tipo === "B" ? "B" : "A" }; });
    o.faixasElevadas = lista(def.faixasElevadas).map(function (q, i) { var r = { id: txt(q.id) || ("fe" + (i + 1)), s: r4(num(q.s, 0)) }; ["L1", "rampa", "H"].forEach(function (k) { var x = num(q[k], NaN); if (fin(x) && x > 0) r[k] = r4(x); }); return r; });
    var pl = def.pintLombada || {}; o.pintLombada = {}; ["l", "e"].forEach(function (k) { var x = num(pl[k], NaN); if (fin(x) && x > 0) o.pintLombada[k] = r4(x); });
    return o;
  }
  function opApagar(id) { return { op: "infSinalizacaoApagar", id: "ap" + String(id) + "-" + Date.now().toString(36), alvo: String(id) }; }
  function valida(o) {
    if (!ehSinal(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || o.id == null) return false;
    if (o.op === "infSinalizacaoApagar") return o.alvo != null;
    if (o.eixoId == null || o.eixoId === "") return false;
    if (o.v != null && !(fin(o.v) && o.v > 0 && o.v <= 130)) return false;
    if (["urbana", "estrada", "rodovia"].indexOf(o.via) < 0) return false;
    var ok = true;
    ["trechos", "intersecoes", "setas", "placas", "lombadas", "faixasElevadas"].forEach(function (k) { if (o[k] != null && !Array.isArray(o[k])) ok = false; });
    if (!ok) return false;
    if (arr(o.trechos).some(function (t) { return !t || !(fin(t.s0) && fin(t.s1) && t.s1 > t.s0) || TIPOS_EIXO.indexOf(t.eixo) < 0; })) return false;
    if (arr(o.placas).some(function (p) { var D = DD(); return !p || !D || !D.PLACAS[p.cod] || !fin(p.s); })) return false;
    if (arr(o.intersecoes).concat(arr(o.setas), arr(o.lombadas), arr(o.faixasElevadas)).some(function (p) { return !p || !fin(p.s); })) return false;
    if (o.nome != null && (typeof o.nome !== "string" || o.nome.length > 80)) return false;
    return true;
  }
  function ultimas(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infSinalizacao" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infSinalizacaoApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (q) { return q !== String(o.alvo); }); }
    });
    var v = {}; return ordem.filter(function (q) { if (v[q] || !M[q]) return false; v[q] = 1; return true; }).map(function (q) { return M[q]; });
  }
  function ajustar(opAtual, campos) { var d = {}, k; for (k in opAtual) d[k] = opAtual[k]; for (k in campos) d[k] = campos[k]; return opSinal(d); }

  /* ---------- eixo e vizinhos ---------- */
  function ultimoEixo(ops, id) { var e = null; arr(ops).forEach(function (o) { if (!o || typeof o.op !== "string") return; if (o.op === "infEixo" && String(o.id) === String(id)) e = o; else if (o.op === "infEixoApagar" && String(o.alvo) === String(id)) e = null; }); return e; }
  function eixoDe(ops, id) { var X = EX(), e = ultimoEixo(ops, id); if (!e || !X) return null; var A = X.calcular(e); return A && A.ok ? A : null; }
  /* o greide (cota do eixo por estaca) do eixo, se houver: function(s) -> cota, ou null */
  function greideDe(ops, id) {
    var P = PF(), g = null; arr(ops).forEach(function (o) { if (o && o.op === "infGreide" && String(o.eixoId) === String(id)) g = o; }); if (!g || !P) return null;
    var G = P.greide(g); return G && G.ok ? function (s) { return P.cota(G, s); } : null;
  }
  function semiPista(e) { var s = (e && e.secao) || {}; return { E: num(s.larguraE, 3.5), D: num(s.larguraD, 3.5) }; }
  function eixosDasOps(ops) {
    var E = {}, ordem = [];
    arr(ops).forEach(function (o) { if (!o || typeof o.op !== "string") return; if (o.op === "infEixo") { if (!E[o.id]) ordem.push(String(o.id)); E[o.id] = o; } else if (o.op === "infEixoApagar") { delete E[o.alvo]; ordem = ordem.filter(function (k) { return k !== String(o.alvo); }); } });
    return ordem.filter(function (k, i) { return E[k] && ordem.indexOf(k) === i; }).map(function (k) { return E[k]; });
  }
  function cruza(a, b, c, d) {
    var r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0]; if (Math.abs(den) < 1e-12) return null;
    var t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
    var tol = 1e-9; return t >= -tol && t <= 1 + tol && u >= -tol && u <= 1 + tol ? { x: a[0] + t * r[0], z: a[1] + t * r[1] } : null;
  }
  /* as interseções deste eixo com os OUTROS eixos da lista; o papel vem das ops infIntersecao (corredorA = principal, corredorB = secundária); sem elas fica vazio (a pessoa decide) */
  function sugerirIntersecoes(ops, eixoId) {
    var X = EX(), A = eixoDe(ops, eixoId), out = [];
    if (!X || !A) return out;
    var pl = X.polilinha(A, 1), cor = {}, inter = [];
    arr(ops).forEach(function (o) { if (o && o.op === "infCorredor") cor[o.id] = o; else if (o && o.op === "infIntersecao") inter.push(o); });
    eixosDasOps(ops).forEach(function (e2) {
      if (String(e2.id) === String(eixoId)) return;
      var B = X.calcular(e2); if (!B || !B.ok) return; var pb = X.polilinha(B, 1), achou = null, i, j;
      for (i = 0; i + 1 < pl.length && !achou; i++) for (j = 0; j + 1 < pb.length && !achou; j++) { var q = cruza([pl[i].x, pl[i].z], [pl[i + 1].x, pl[i + 1].z], [pb[j].x, pb[j].z], [pb[j + 1].x, pb[j + 1].z]); if (q) achou = q; }
      /* T: o eixo da outra via termina neste eixo (a menos de 1 m) */
      if (!achou) [pb[0], pb[pb.length - 1]].forEach(function (p) { var q2 = X.estacaDe(A, p.x, p.z); if (!achou && q2 && q2.dist < 1.0) achou = { x: q2.x, z: q2.z }; });
      if (!achou) return;
      var q3 = X.estacaDe(A, achou.x, achou.z), papel = "", sp = semiPista(e2);
      inter.forEach(function (it) {
        var a = cor[it.corredorA], b = cor[it.corredorB];
        if (a && b) { if (String(a.eixoId) === String(eixoId) && String(b.eixoId) === String(e2.id)) papel = "principal"; else if (String(b.eixoId) === String(eixoId) && String(a.eixoId) === String(e2.id)) papel = "secundaria"; }
      });
      /* aproximações que CABEM no eixo (FTP + LRE + legenda precisam de ~ hw2 + 8 m de cada lado): num T o eixo que termina na outra via só tem a aproximação de um lado */
      var margem = Math.max(sp.E, sp.D) + 8, temI = q3.s - A.def.estacaInicial > margem, temS = A.sFim - q3.s > margem, apr = temI && temS ? "IS" : (temI ? "I" : (temS ? "S" : "IS"));
      out.push({ id: "x" + String(e2.id), eixo2Id: String(e2.id), eixo2Nome: txt(e2.nome), s: r3(q3.s), x: achou.x, z: achou.z, hw2: Math.max(sp.E, sp.D), papel: papel, apr: apr, ftp: papel === "secundaria", lre: papel === "secundaria", pare: papel === "secundaria", placa: papel === "secundaria" });
    });
    out.sort(function (a, b) { return a.s - b.s; });
    return out;
  }

  /* ---------- geometria das marcas ---------- */
  function Q(X, A, s0, s1, off, l) { var a = X.coordenada(A, s0, off - l / 2), b = X.coordenada(A, s0, off + l / 2), c = X.coordenada(A, s1, off + l / 2), d = X.coordenada(A, s1, off - l / 2); return [[a.x, a.z], [b.x, b.z], [c.x, c.z], [d.x, d.z]]; }
  function fita(X, A, s0, s1, off, l, passo) {
    var n = Math.max(1, Math.ceil((s1 - s0) / passo)), i, pe = [], pd = [];
    for (i = 0; i <= n; i++) { var s = s0 + (s1 - s0) * i / n, c1 = X.coordenada(A, s, off - l / 2), c2 = X.coordenada(A, s, off + l / 2); pe.push([c1.x, c1.z]); pd.push([c2.x, c2.z]); }
    return pe.concat(pd.reverse());
  }
  function compOffset(X, A, s0, s1, off) {
    var n = Math.max(1, Math.ceil(s1 - s0)), t = 0, i, p = X.coordenada(A, s0, off), q;
    for (i = 1; i <= n; i++) { q = X.coordenada(A, s0 + (s1 - s0) * i / n, off); t += Math.sqrt((q.x - p.x) * (q.x - p.x) + (q.z - p.z) * (q.z - p.z)); p = q; }
    return t;
  }
  /* a seta PEM em frente (MBST Vol. IV, p. 83): haste e e × d, cabeça b × c, comprimento total a; (s, off) = o centro da seta, sent = sentido de marcha */
  function seta2d(X, A, s, off, sent, a) {
    var D = DD(), S = a >= 7 ? D.SETAS["7,50"] : D.SETAS["5,00"], c0 = X.coordenada(A, s, off), u = X.dirDe(c0.az), nr = X.dirDireita(c0.az), sg = sent < 0 ? -1 : 1;
    var base = [c0.x - sg * u[0] * S.a / 2, c0.z - sg * u[1] * S.a / 2];
    function P(along, across) { return [base[0] + sg * u[0] * along + nr[0] * across, base[1] + sg * u[1] * along + nr[1] * across]; }
    return { haste: [P(0, -S.e / 2), P(0, S.e / 2), P(S.d, S.e / 2), P(S.d, -S.e / 2)], cabeca: [P(S.d, -S.b / 2), P(S.d, S.b / 2), P(S.a, 0)], dim: S };
  }

  /* ---------- o resultado ---------- */
  function resolver(op, ops) {
    var X = EX(), D = DD(), r = { tipo: "sinalizacao", id: String(op.id), nome: txt(op.nome) || "Sinalização", op: op, ok: false, avisos: [], pendencias: [], elementos: [], textos: [] }, A = eixoDe(ops, op.eixoId), pend = r.pendencias, av = r.avisos;
    if (!A || !X || !D) { pend.push("pendente: eixo " + txt(op.eixoId) + " não existe ou não calcula (INF-3)."); return r; }
    r.A = A; var e = ultimoEixo(ops, op.eixoId), sp = semiPista(e), s0 = fin(op.s0) ? op.s0 : A.def.estacaInicial, s1 = fin(op.s1) ? op.s1 : A.sFim, v = op.v;
    r.semiPista = sp;
    if (!fin(v)) pend.push("pendente: velocidade regulamentada da via (km/h): a largura das linhas, as cadências e o espaçamento das tachas dependem dela (MBST Vol. IV e VI).");
    var el = r.elementos, quadro = {}, W = sp.E + sp.D;
    function acum(tipo, cor, un, qtd, area, fonte, extra) { var q = quadro[tipo] || (quadro[tipo] = { tipo: tipo, cor: cor, un: un, qtd: 0, m2: 0, fonte: fonte, notas: [] }); q.qtd += qtd; q.m2 += area; if (extra) q.notas.push(extra); }

    /* onde NÃO se pinta a marca de eixo nem a linha de bordo: a boca da via transversal (|s - x.s| <= hw2) e as FTP das aproximações; sem isso a tinta conta em dobro (MBST Vol. IV, p. 47) */
    var cortes = [];
    arr(op.intersecoes).forEach(function (x) {
      if (!fin(x.s)) return;
      var hw = fin(x.hw2) ? x.hw2 : 0, extX = fin((op.ftp || {}).ext) ? op.ftp.ext : D.FTP1.extRec;
      cortes.push([x.s - hw, x.s + hw]);
      if (x.ftp) (x.apr === "I" ? ["I"] : (x.apr === "S" ? ["S"] : ["I", "S"])).forEach(function (lado) {
        var g = lado === "I" ? 1 : -1, e1 = x.s - g * (hw + D.FTP1.recuoTransv), e0 = e1 - g * extX;
        cortes.push([Math.min(e0, e1), Math.max(e0, e1)]);
      });
    });
    arr(op.lombadas).forEach(function (lo) { var T0 = D.ONDULACAO[lo.tipo]; if (T0 && fin(lo.s)) cortes.push([lo.s - T0.C / 2, lo.s + T0.C / 2]); });
    arr(op.faixasElevadas).forEach(function (fe) { if (fin(fe.s) && fin(fe.L1)) cortes.push([fe.s - fe.L1 / 2, fe.s + fe.L1 / 2]); });
    function livres(a, b) {
      var res = [[a, b]];
      cortes.forEach(function (c) {
        var nx = [];
        res.forEach(function (q) {
          if (c[1] <= q[0] || c[0] >= q[1]) nx.push(q);
          else { if (c[0] > q[0]) nx.push([q[0], c[0]]); if (c[1] < q[1]) nx.push([c[1], q[1]]); }
        });
        res = nx;
      });
      return res.filter(function (q) { return q[1] - q[0] > 1e-9; });
    }
    if (cortes.length) av.push("Marca de eixo e linha de bordo interrompidas na boca das vias transversais e sobre as FTP, para a tinta não contar em dobro (premissa: a boca é a largura da via transversal; em T a linha de bordo também é interrompida nos dois lados da boca).");

    /* marca de eixo por trecho */
    arr(op.trechos).forEach(function (t, i) {
      var a = Math.max(s0, t.s0), b = Math.min(s1, t.s1); if (b <= a || t.eixo === "nenhum") return;
      if (!fin(v)) return;
      if (op.sentido === "unico") av.push("Trecho " + (i + 1) + ": a marca de eixo " + t.eixo + " é AMARELA e separa movimentos de sentidos OPOSTOS; a via está como sentido único (nela a divisão de faixas de mesmo sentido é branca) — confirme o sentido ou troque a marca — " + D.FONTE.sentidoUnico + ".");
      var lw = D.larguraLinha(v), Lt = b - a;
      if (t.eixo === "LFO-1") {
        var l1 = fin(t.l) ? t.l : lw;
        if (l1 < lw - 1e-9 || l1 > 0.15 + 1e-9) av.push("Trecho " + (i + 1) + " (LFO-1): largura " + r3(l1) + " m fora do que o manual admite (" + r2(lw) + " m; até 0,15 m com estudo de engenharia) — " + D.FONTE.lfo1 + ".");
        var Lc = 0; livres(a, b).forEach(function (q) { el.push({ tipo: "LFO-1", cor: "#f2c200", pts: fita(X, A, q[0], q[1], 0, l1, 2), s0: q[0], s1: q[1] }); Lc += compOffset(X, A, q[0], q[1], 0); }); acum("LFO-1", "amarela", "m", Lc, Lc * l1, D.FONTE.lfo1);
        if (W >= 7) av.push("Trecho " + (i + 1) + ": a LFO-1 vale para pista com menos de 7,00 m e/ou baixo volume; esta pista tem " + r2(W) + " m — confirme o volume (MBST Vol. IV, p. 12 [PDF 15]).");
      } else if (t.eixo === "LFO-3") {
        var lo = D.LFO3, l3 = fin(t.l) ? t.l : lo.lMin, d3 = fin(t.d) ? t.d : lo.dMin;
        if (l3 < lo.lMin - 1e-9 || l3 > lo.lMax + 1e-9 || d3 < lo.dMin - 1e-9 || d3 > lo.dMax + 1e-9) av.push("Trecho " + (i + 1) + " (LFO-3): l = " + r3(l3) + " m e d = " + r3(d3) + " m fora de 0,10 a 0,15 m — " + D.FONTE.lfo3 + ".");
        var o1 = -(d3 / 2 + l3 / 2), o2 = d3 / 2 + l3 / 2, Lc1 = 0, Lc2 = 0;
        livres(a, b).forEach(function (q) { Lc1 += compOffset(X, A, q[0], q[1], o1); Lc2 += compOffset(X, A, q[0], q[1], o2); el.push({ tipo: "LFO-3", cor: "#f2c200", pts: fita(X, A, q[0], q[1], o1, l3, 2), s0: q[0], s1: q[1] }, { tipo: "LFO-3", cor: "#f2c200", pts: fita(X, A, q[0], q[1], o2, l3, 2), s0: q[0], s1: q[1] }); });
        acum("LFO-3", "amarela", "m", Lc1 + Lc2, (Lc1 + Lc2) * l3, D.FONTE.lfo3, "duas linhas de " + r3(l3) + " m, afastadas " + r3(d3) + " m");
        if (W < 7) av.push("Trecho " + (i + 1) + ": a LFO-3 é para pista com 7,00 m ou mais e/ou volume significativo; esta tem " + r2(W) + " m (MBST Vol. IV, p. 15 [PDF 18]).");
      } else if (t.eixo === "LFO-2") {
        var tab = D.lfo2(v), row = null; tab.forEach(function (q) { if (fin(t.t) && fin(t.e) && Math.abs(q.t - t.t) < 1e-9 && Math.abs(q.e - t.e) < 1e-9) row = q; });
        if (!fin(t.t) || !fin(t.e)) { pend.push("pendente: trecho " + (i + 1) + " (LFO-2): escolha o traço e o espaçamento do quadro do manual (" + tab.map(function (q) { return q.t + "/" + q.e; }).join(", ") + " m para v = " + v + " km/h)."); return; }
        if (!row) av.push("Trecho " + (i + 1) + " (LFO-2): traço " + t.t + " m e espaço " + t.e + " m NÃO constam no quadro para v = " + v + " km/h (" + tab.map(function (q) { return q.t + "/" + q.e; }).join(", ") + ") — " + D.FONTE.lfo2 + ".");
        var l2 = row ? row.l : lw, ciclo = t.t + t.e, n = Math.floor(Lt / ciclo + 1e-9), resto = Lt - n * ciclo, k, pintado = 0;
        function traco(s_a, s_b) { livres(s_a, s_b).forEach(function (q) { el.push({ tipo: "LFO-2", cor: "#f2c200", pts: Q(X, A, q[0], q[1], 0, l2), s0: q[0], s1: q[1] }); pintado += q[1] - q[0]; }); }
        for (k = 0; k < n; k++) { var sa = a + k * ciclo; traco(sa, sa + t.t); }
        if (resto > 1e-9) { var sb = a + n * ciclo, ts = Math.min(resto, t.t); traco(sb, sb + ts); }
        acum("LFO-2", "amarela", "m", pintado, pintado * l2, D.FONTE.lfo2, "traço " + t.t + " m, espaço " + t.e + " m, cadência " + (row ? row.cad : "?"));
      }
    });
    if (arr(op.trechos).length === 0) pend.push("pendente: marca de eixo por trecho (LFO-1, LFO-2, LFO-3 ou nenhuma) — escolha da pessoa.");

    /* bordas */
    if (op.bordo && op.bordo.ativo && fin(v)) {
      var lb = D.larguraLinha(v), dist = fin(op.bordo.dist) ? op.bordo.dist : D.LBO.distMin, tot = 0;
      if (dist < D.LBO.distMin - 1e-9 || dist > D.LBO.distMax + 1e-9) av.push("Linha de bordo a " + r3(dist) + " m do limite da pista: o manual recomenda de 0,10 a 0,20 m — " + D.FONTE.lbo + ".");
      [-1, 1].forEach(function (sg) {
        var off = sg * ((sg < 0 ? sp.E : sp.D) - dist - lb / 2); livres(s0, s1).forEach(function (q) { el.push({ tipo: "LBO", cor: "#ffffff", pts: fita(X, A, q[0], q[1], off, lb, 2), s0: q[0], s1: q[1] }); tot += compOffset(X, A, q[0], q[1], off); });
      });
      acum("LBO", "branca", "m", tot, tot * lb, D.FONTE.lbo);
    }

    /* interseções: FTP, LRE, legenda PARE */
    var ftpC = D.FTP1, ftp = op.ftp || {}, lreC = D.LRE, lre = op.lre || {};
    var lF = fin(ftp.l) ? ftp.l : ftpC.lMin, dF = fin(ftp.d) ? ftp.d : ftpC.dMin, extF = fin(ftp.ext) ? ftp.ext : ftpC.extRec, lR = fin(lre.l) ? lre.l : lreC.lMin, nPare = 0;
    if (lF < ftpC.lMin - 1e-9 || lF > ftpC.lMax + 1e-9 || dF < ftpC.dMin - 1e-9 || dF > ftpC.dMax + 1e-9) av.push("FTP-1: l = " + r3(lF) + " m, d = " + r3(dF) + " m fora de l 0,30 a 0,40 e d 0,30 a 0,80 — " + D.FONTE.ftp + ".");
    if (extF < ftpC.extMin - 1e-9) av.push("FTP-1: extensão " + r3(extF) + " m abaixo do mínimo de 3,00 m — " + D.FONTE.ftp + ".");
    if (lR < lreC.lMin - 1e-9 || lR > lreC.lMax + 1e-9) av.push("LRE: largura " + r3(lR) + " m fora de 0,30 a 0,60 m — " + D.FONTE.lre + ".");
    r.intersecoes = [];
    arr(op.intersecoes).forEach(function (x) {
      var apr = x.apr === "I" ? ["I"] : (x.apr === "S" ? ["S"] : ["I", "S"]), info = { id: x.id, s: x.s, aproximacoes: [] };
      apr.forEach(function (lado) {
        var sg = lado === "I" ? 1 : -1;     /* quem chega pelas estacas menores (I) anda para +s: o lado direito dele é o D do eixo; quem chega pelas maiores (S) anda para −s: o direito é o E */
        var sFt1 = x.s - sg * (x.hw2 + ftpC.recuoTransv), sFt0 = sFt1 - sg * extF;
        var sLre1 = x.ftp ? sFt0 - sg * lreC.distFTP : x.s - sg * (x.hw2 + lreC.distPistaTransv), sLre0 = sLre1 - sg * lR, ap = { lado: lado, ftp: null, lre: null, pare: null };
        var sLonge = x.lre ? sLre0 : (x.ftp ? sFt0 : sFt1);
        if ((sg > 0 && sLonge < s0 - 1e-9) || (sg < 0 && sLonge > s1 + 1e-9)) { av.push("Interseção " + x.id + ": a aproximação " + lado + " não cabe no trecho do eixo; marcação dessa aproximação omitida."); return; }
        if (x.ftp) {
          var nF = Math.max(0, Math.floor((W + dF) / (lF + dF) + 1e-9)), offIni = -sp.E + (W - (nF * lF + (nF - 1) * dF)) / 2 + lF / 2, k, fa = Math.min(sFt0, sFt1), fb = Math.max(sFt0, sFt1);
          /* a FTP ocupa toda a largura da pista (MBST Vol. IV, p. 47): as nF listras ficam centradas nela, l + d uma da outra */
          for (k = 0; k < nF; k++) el.push({ tipo: "FTP-1", cor: "#ffffff", pts: Q(X, A, fa, fb, offIni + k * (lF + dF), lF), s0: fa, s1: fb });
          acum("FTP-1", "branca", "un", 1, nF * lF * extF, D.FONTE.ftp, nF + " listras de " + r3(lF) + " × " + r3(extF) + " m"); ap.ftp = { n: nF, l: lF, d: dF, ext: extF, s0: fa, s1: fb };
          if (nF === 0) av.push("Interseção " + x.id + ": a pista não comporta nenhuma listra da FTP-1.");
        }
        if (x.lre) {
          var unico = op.sentido === "unico", oa = unico ? -sp.E : (sg > 0 ? 0 : -sp.E), ob = unico ? sp.D : (sg > 0 ? sp.D : 0), offC = (oa + ob) / 2, wL = ob - oa, ssa = Math.min(sLre0, sLre1), ssb = Math.max(sLre0, sLre1);
          el.push({ tipo: "LRE", cor: "#ffffff", pts: Q(X, A, ssa, ssb, offC, wL), s0: ssa, s1: ssb }); acum("LRE", "branca", "un", 1, wL * lR, D.FONTE.lre + "; " + D.FONTE.lreAbrange, (unico ? "pista inteira (sentido único) de " : "meia pista de ") + r2(wL) + " m"); ap.lre = { s0: ssa, s1: ssb, off0: oa, off1: ob, l: lR };
          if (x.pare) {
            var h = D.alturaLegenda(op.via, fin(v) ? v : 40), sPare = sLre0 - sg * (lreC.distFTP + h / 2), cp = X.coordenada(A, sPare, offC); nPare++;
            r.textos.push({ tipo: "PARE", x: cp.x, z: cp.z, s: sPare, off: offC, h: h, az: cp.az, apr: lado, sentido: sg }); ap.pare = { s: sPare, off: offC, h: h };
            if (!fin(v)) av.push("Altura da legenda PARE sem a velocidade informada: usado o caso de velocidade baixa (" + r2(h) + " m) — " + (op.via === "urbana" ? D.FONTE.legenda : D.FONTE.legendaRural) + ".");
          }
        } else if (x.pare) av.push("Interseção " + x.id + ": a legenda PARE exige a LRE (MBST Vol. IV, p. 120): ative a linha de retenção.");
        info.aproximacoes.push(ap);
      });
      r.intersecoes.push(info);
    });
    if (nPare) {
      var aPare = fin(op.pareAreaM2) ? op.pareAreaM2 : 0; acum("Legenda PARE", "branca", "un", nPare, aPare * nPare, D.FONTE.legenda, fin(op.pareAreaM2) ? "área do estêncil informada: " + op.pareAreaM2 + " m²" : "área de tinta pendente");
      if (!fin(op.pareAreaM2)) pend.push("pendente: área de tinta do estêncil da legenda \"PARE\" (m² por legenda): o manual dá a altura da letra e o desenho, não a área; informe a do fornecedor. " + nPare + " legenda(s) entram só em unidades.");
    }

    /* setas */
    arr(op.setas).forEach(function (sa) { var g = seta2d(X, A, sa.s, sa.off, sa.sent, sa.a); el.push({ tipo: "Seta", cor: "#ffffff", pts: g.haste, s0: sa.s, s1: sa.s }, { tipo: "Seta", cor: "#ffffff", pts: g.cabeca, s0: sa.s, s1: sa.s }); acum("Seta (PEM, em frente)", "branca", "un", 1, D.areaSeta(sa.a), D.FONTE.seta, "a = " + (sa.a >= 7 ? "7,50" : "5,00") + " m"); });

    /* placas */
    r.placas = []; var qp = {};
    arr(op.placas).forEach(function (pl) {
      var P = D.PLACAS[pl.cod], dm = D.dimensao(pl.cod, op.via, op.criterioPlaca); if (!P || !dm) return;
      var PP = D.posicaoPlaca(op.via), sg = pl.lado === "D" ? 1 : -1, afast = PP.afast, off = sg * ((pl.lado === "D" ? sp.D : sp.E) + afast + dm.dim / 2), c = X.coordenada(A, pl.s, off);
      if (dm.semRecomendada) av.push("Placa " + pl.cod + ": o manual não traz dimensão recomendada; usada a mínima — " + P.fonte + ".");
      if (P.comValor && !fin(pl.valor)) pend.push("pendente: velocidade da placa " + pl.cod + " " + pl.id + " (km/h).");
      r.placas.push({ id: pl.id, cod: pl.cod, nome: P.nome, forma: P.forma, dim: dm.dim, criterio: dm.criterio, s: pl.s, lado: pl.lado, valor: pl.valor, x: c.x, z: c.z, az: c.az, cor: P.cor, afast: afast, alturaBorda: PP.altura || null, fonte: P.fonte });
      var ch = pl.cod + "|" + dm.dim + "|" + (pl.valor || ""), q = qp[ch] || (qp[ch] = { cod: pl.cod, nome: P.nome, forma: P.forma, dim: dm.dim, criterio: dm.criterio, valor: pl.valor, qtd: 0, area: D.areaPlaca(P.forma, dm.dim), fonte: P.fonte }); q.qtd++;
    });
    r.quadroPlacas = Object.keys(qp).sort().map(function (k) { return qp[k]; });
    if (r.placas.length) {
      if (op.via === "urbana") av.push("Placas: altura livre da borda inferior de 2,0 a 2,5 m e afastamento lateral ≥ 0,30 m em trecho reto (0,40 m em curva), em via urbana — " + D.FONTE.placaPos + ". O afastamento usado é 0,30 m; confira nos trechos em curva.");
      else av.push("Placas em via rural: borda inferior a 1,2 m e afastamento de 1,2 m do bordo externo — " + D.FONTE.placaPosRural + ". A seção do eixo não tem acostamento: o afastamento foi medido a partir da borda da PISTA; havendo acostamento, ele soma à distância. Com defensa contínua o afastamento é 0,80 m a contar do dispositivo (não modelado).");
    }

    /* tachas */
    r.tachas = [];
    if (op.tachas && (op.tachas.eixo || op.tachas.bordo)) {
      if (!fin(v)) pend.push("pendente: a velocidade define o espaçamento das tachas (tabela 4.6).");
      else {
        var tc = D.tacha(v), dT = op.tachas.situacao === "especial" ? tc.especial : tc.normal;
        if (op.tachas.eixo) arr(op.trechos).forEach(function (t) {
          var a = Math.max(s0, t.s0), b = Math.min(s1, t.s1); if (b <= a || t.eixo === "nenhum") return; var n2;
          if (t.eixo === "LFO-2") { if (fin(t.t) && fin(t.e)) { n2 = Math.floor((b - a) / (t.t + t.e) + 1e-9); r.tachas.push({ onde: "eixo (LFO-2, uma no meio de cada intervalo)", cor: "amarela", qtd: n2, fonte: D.FONTE.tacha }); } }
          else { n2 = Math.floor((b - a) / dT + 1e-9) + 1; r.tachas.push({ onde: "eixo (" + t.eixo + ", d = " + dT + " m)", cor: "amarela", qtd: n2, fonte: D.FONTE.tacha }); }
        });
        if (op.tachas.bordo && op.bordo && op.bordo.ativo) r.tachas.push({ onde: "linhas de bordo (2 lados, d = " + dT + " m)", cor: "branca", qtd: 2 * (Math.floor((s1 - s0) / dT + 1e-9) + 1), fonte: D.FONTE.tacha });
        else if (op.tachas.bordo) av.push("Tachas de bordo pedidas sem a linha de bordo ativa: nada contado.");
        av.push("Tachas: uso obrigatório só em rodovia e túnel; em via urbana a escolha é de estudo de engenharia de tráfego (" + D.FONTE.tacha + ").");
      }
    }

    /* lombadas e faixas elevadas */
    var OND = D.ONDULACAO, FE = D.FAIXA_ELEVADA, plM = op.pintLombada || {}, lbd = fin(plM.l) ? plM.l : OND.faixaPintura.lMin, ebd = fin(plM.e) ? plM.e : OND.faixaPintura.eMax;
    r.lombadas = []; r.obra = [];
    arr(op.lombadas).forEach(function (lo) {
      var T = OND[lo.tipo], area = W * T.C, tinta = area * lbd / (lbd + ebd);
      r.lombadas.push({ id: lo.id, s: lo.s, tipo: lo.tipo, C: T.C, Hmin: T.Hmin, Hmax: T.Hmax, L: W, area: area, tintaAmarela: tinta, vMax: T.vMax, volumeMax: W * T.C * T.Hmax });
      r.obra.push({ chave: "ond-" + lo.id + "-area", desc: "ondulação transversal Tipo " + lo.tipo + " (estaca " + r2(lo.s) + "): pavimento da lombada, " + r2(W) + " × " + T.C + " m", un: "m²", qtd: area, re: "pav", unids: ["M2"] });
      r.obra.push({ chave: "ond-" + lo.id + "-vol", desc: "ondulação transversal Tipo " + lo.tipo + " (estaca " + r2(lo.s) + "): volume do corpo da lombada — LIMITE SUPERIOR (prisma L × C × H máx. = " + r2(W) + " × " + T.C + " × " + T.Hmax + " m); o perfil real está nas Figuras 6.2 e 6.3 do manual, que não estão em texto", un: "m³", qtd: W * T.C * T.Hmax, re: "pav", unids: ["M3"] });
      acum("Ondulação transversal Tipo " + lo.tipo + " (pintura amarela)", "amarela", "un", 1, tinta, D.FONTE.ondulacao, "estimativa: faixas de " + lbd + " m a cada " + r2(lbd + ebd) + " m (45°) sobre " + r2(area) + " m²");
      el.push({ tipo: "Ondulação " + lo.tipo, cor: "#f2c200", pts: Q(X, A, lo.s - T.C / 2, lo.s + T.C / 2, (sp.D - sp.E) / 2, W), s0: lo.s - T.C / 2, s1: lo.s + T.C / 2 });
      arr(op.intersecoes).forEach(function (x) { var dEsq = Math.abs(lo.s - x.s) - x.hw2 - T.C / 2; if (op.via === "urbana" && dEsq < OND.esquinaMin) av.push("Ondulação " + lo.id + " a " + r2(dEsq) + " m do alinhamento da via transversal em " + x.id + ": mínimo " + OND.esquinaMin + " m em via urbana — " + D.FONTE.ondulacao + "."); });
    });
    var rural = op.via !== "urbana", mind = rural ? OND.entreRodovia : (op.sentido === "unico" ? OND.entreUnica : OND.entreDupla), ord = r.lombadas.slice().sort(function (a, b) { return a.s - b.s; }), i2;
    for (i2 = 0; i2 + 1 < ord.length; i2++) if (ord[i2 + 1].s - ord[i2].s < mind - 1e-9) av.push("Ondulações " + ord[i2].id + " e " + ord[i2 + 1].id + " a " + r2(ord[i2 + 1].s - ord[i2].s) + " m uma da outra: o mínimo é " + mind + " m (" + (rural ? "via rural: 100 m; os 50 m só valem para rodovia de pista simples e sentido duplo inserida em área urbana, não assumido" : (op.sentido === "unico" ? "sentido único" : "sentido duplo")) + ") — " + D.FONTE.ondulacao + ".");
    if (r.lombadas.length) {
      pend.push("pendente: confirmar a classe da via e o transporte coletivo (Tipo A em via coletora/local; Tipo B só em via local sem linhas de transporte coletivo) e a autorização da autoridade de trânsito — " + D.FONTE.ondulacao + ".");
      av.push("Cada ondulação pede a placa R-19 (" + OND.A.vMax + " km/h no Tipo A, " + OND.B.vMax + " km/h no Tipo B) e a A-18 antes dela: o programa NÃO as inclui sozinho (a distância de antecedência não foi lida); acrescente-as na lista de placas.");
    }
    r.faixasElevadas = [];
    arr(op.faixasElevadas).forEach(function (fe) {
      var L1 = fin(fe.L1) ? fe.L1 : null, rp = fin(fe.rampa) ? fe.rampa : null, H = fin(fe.H) ? fe.H : null;
      if (L1 == null || rp == null || H == null) { pend.push("pendente: faixa elevada " + fe.id + " — informe a largura da plataforma L1, a inclinação da rampa e a altura H (a da calçada)."); r.faixasElevadas.push({ id: fe.id, s: fe.s, ok: false }); return; }
      if (L1 < FE.L1min - 1e-9 || L1 > FE.L1max + 1e-9) av.push("Faixa elevada " + fe.id + ": L1 = " + L1 + " m fora de 4,0 a 7,0 m (admite mais com justificativa) — " + D.FONTE.faixaElevada + ".");
      if (rp < FE.rampaMin - 1e-9 || rp > FE.rampaMax + 1e-9) av.push("Faixa elevada " + fe.id + ": rampa de " + rp + " % fora de 5 a 10 % — " + D.FONTE.faixaElevada + ".");
      if (H > FE.Hmax + 1e-9) av.push("Faixa elevada " + fe.id + ": H = " + H + " m maior que 0,15 m: pede rebaixamento da calçada (ABNT) — " + D.FONTE.faixaElevada + ".");
      var L2 = H / (rp / 100), nTri = Math.max(0, Math.floor((W + FE.trianguloEsp) / (FE.trianguloBase + FE.trianguloEsp) + 1e-9)) * 2, aTri = nTri * 0.5 * FE.trianguloBase * FE.trianguloAltura;
      r.faixasElevadas.push({ id: fe.id, s: fe.s, ok: true, L1: L1, rampa: rp, H: H, L2: L2, plataforma_m2: W * L1, rampas_m2: 2 * W * L2, triangulos: nTri, trianguloM2: aTri });
      acum("Faixa elevada: triângulos brancos das rampas", "branca", "un", 1, aTri, D.FONTE.faixaElevada, nTri + " triângulos de 0,80 × 0,90 m, a cada 0,20 m");
      /* faixa de pedestres sobre a plataforma: listras de l × d (as da FTP-1), com a extensão = L1 (a plataforma); premissa declarada */
      var nFe = Math.max(0, Math.floor((W + dF) / (lF + dF) + 1e-9)), offFe = -sp.E + (W - (nFe * lF + (nFe - 1) * dF)) / 2 + lF / 2, kf;
      for (kf = 0; kf < nFe; kf++) el.push({ tipo: "FTP-1", cor: "#ffffff", pts: Q(X, A, fe.s - L1 / 2, fe.s + L1 / 2, offFe + kf * (lF + dF), lF), s0: fe.s - L1 / 2, s1: fe.s + L1 / 2 });
      acum("Faixa elevada: faixa de pedestres sobre a plataforma", "branca", "un", 1, nFe * lF * L1, D.FONTE.faixaElevada + "; " + D.FONTE.ftp, nFe + " listras de " + r3(lF) + " × " + r3(L1) + " m (l e d da FTP-1)");
      r.faixasElevadas[r.faixasElevadas.length - 1].listras = nFe; r.faixasElevadas[r.faixasElevadas.length - 1].listrasM2 = nFe * lF * L1;
      r.obra.push({ chave: "fe-" + fe.id + "-plat", desc: "faixa elevada " + fe.id + " (estaca " + r2(fe.s) + "): plataforma, " + r2(W) + " × " + r2(L1) + " m", un: "m²", qtd: W * L1, re: "pav", unids: ["M2"] });
      r.obra.push({ chave: "fe-" + fe.id + "-ramp", desc: "faixa elevada " + fe.id + ": 2 rampas de " + r2(W) + " × " + r2(L2) + " m (" + rp + " %)", un: "m²", qtd: 2 * W * L2, re: "pav", unids: ["M2"] });
      r.obra.push({ chave: "fe-" + fe.id + "-vol", desc: "faixa elevada " + fe.id + ": volume de pavimento elevado (plataforma " + r2(W) + " × " + r2(L1) + " × " + H + " m + 2 rampas em cunha)", un: "m³", qtd: W * H * (L1 + L2), re: "pav", unids: ["M3"] });
      el.push({ tipo: "Faixa elevada", cor: "#ffffff", pts: Q(X, A, fe.s - L1 / 2, fe.s + L1 / 2, (sp.D - sp.E) / 2, W), s0: fe.s - L1 / 2, s1: fe.s + L1 / 2 });
      pend.push("pendente: faixa elevada " + fe.id + " — a extensão das listras sobre a plataforma foi tomada igual a L1 (premissa; o desenho-tipo da Figura 6.12 não está em texto) e o material do pavimento (asfalto, concreto ou blocos) e a camada não são do programa: as linhas de m² e m³ saem pendentes.");
      pend.push("pendente: faixa elevada " + fe.id + " — conferir declividade longitudinal ≤ 6 %, esquina ≥ 12 m, iluminação pública e as demais restrições (" + D.FONTE.faixaElevada + ").");
    });

    r.quadro = Object.keys(quadro).map(function (k) { var q = quadro[k]; q.qtd = r2(q.qtd); q.m2 = r3(q.m2); return q; });
    av.push("Cores: LFO amarela; LBO, LRE, FTP e setas brancas (MBST Vol. IV). Quantidades de pintura por área geométrica (sem perdas nem sobreposição).");
    pend.push("SINAPI: composições pendentes (nenhum código é escolhido pelo programa).");
    pend.push("Vigência: o Regulamento de Sinalização Viária é a Resolução CONTRAN nº 973/2022 (vigente desde 01/08/2022), alterada nos Anexos I e IV pela Res. 1.012/2024 (e no Anexo I pela Res. 986/2022): o conteúdo dessas alterações NÃO foi conferido contra as medidas dos Volumes I e IV usadas aqui (edição 2022).");
    r.ok = true; return r;
  }
  function resolverTodas(ops) {
    return ultimas(ops).map(function (op) {
      try { return resolver(op, ops); }
      catch (e) { return { tipo: "sinalizacao", id: String(op.id), nome: txt(op.nome) || "Sinalização", op: op, ok: false, avisos: ["Falha ao calcular: " + (e && e.message ? e.message : e)], pendencias: [], elementos: [] }; }
    });
  }

  /* ---------- registro no replay ---------- */
  var AUX = ["infEixo", "infEixoApagar", "infGreide", "infCorredor", "infIntersecao"];
  var Ext = {
    nome: "infSinal",
    valida: valida,
    aplicar: function (o, ctx) {
      if (!ehSinal(o)) { if (o && ctx && AUX.indexOf(o.op) >= 0 && o.id != null) (ctx.__sinalAux = ctx.__sinalAux || []).push(o); return false; }
      if (o.id == null || valida(o) !== true) return false;
      if (ctx) (ctx.__sinalOps = ctx.__sinalOps || []).push(o); return true;
    },
    fim: function (ctx, saida) {
      if (!ctx || !saida || !ctx.__sinalOps || !ctx.__sinalOps.length) return;
      try { Object.defineProperty(saida, "infSinal", { value: { ops: ctx.__sinalOps.concat(arr(ctx.__sinalAux)) }, enumerable: false, configurable: true, writable: true }); } catch (e) {}
    }
  };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (!BE || !BE.estender) return false;
    BE.estender(Ext);
    var IO = global.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (e) { return null; } })() : null);
    if (IO && IO.registrar) IO.registrar();
    return true;
  }
  registrar();

  /* ---------- orçamento (linhas PENDENTES) ---------- */
  var RE_ORC = { pav: /^(PAVIMENTA[CÇ][AÃ]O|CONCRETO BETUMINOSO|CBUQ|REVESTIMENTO|CONCRETO)/, pintura: /^(PINTURA DE FAIXA|SINALIZA[CÇ][AÃ]O HORIZONTAL|DEMARCA[CÇ][AÃ]O)/, placa: /^PLACA\b/, tacha: /^TACHA|^TACH[AÃ]O/, poste: /^(POSTE|SUPORTE)\b.*(PLACA|SINALIZA)/ };
  function candidatos(base, re, unids) {
    return arr(base).filter(function (c) { return c && re.test(String(c.descricao || "").toUpperCase()) && unids.indexOf(String(c.unidade || "").toUpperCase()) >= 0; })
      .map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: String(c.unidade || ""), grupo: String(c.grupo || "") }; }).sort(function (a, b) { return Number(a.codigo) - Number(b.codigo); }).slice(0, 40);
  }
  function linhasOrc(els, base) {
    var out = [];
    arr(els).forEach(function (e) {
      if (!e || !e.ok) return;
      function add(chave, desc, un, qtd, re, unids) {
        if (!(qtd > 0)) return; var cands = candidatos(base, re, unids), av = ["escolha a composição entre os candidatos da base SINAPI carregada; nada foi escolhido automaticamente"]; if (!cands.length) av.push("pendente: sem composição SINAPI na base carregada");
        out.push({ codigo: "", medida: "sinalizacao", chave: "sinalizacao:" + e.id + ":" + chave, atributos: { sinalizacao: e.id }, descricao: "Sinalização " + (e.nome || "") + ": " + desc, unidade: "", unidadeQto: un, quantidade: qtd, avisos: av, status: "pendente", candidatos: cands });
      }
      arr(e.quadro).forEach(function (q, i) { if (q.m2 > 0) add("pintura-" + i, "pintura " + q.tipo + " (" + q.cor + ")", "m²", q.m2, RE_ORC.pintura, ["M2"]); });
      arr(e.quadroPlacas).forEach(function (q, i) { add("placa-" + i, "placa " + q.cod + " (" + q.nome + ", " + q.dim + " m)", "un", q.qtd, RE_ORC.placa, ["UN"]); });
      arr(e.obra).forEach(function (o) { add(o.chave, o.desc, o.un, o.qtd, RE_ORC[o.re] || RE_ORC.pintura, o.unids); });
      add("poste-placa", "suportes de placa", "un", arr(e.placas).length, RE_ORC.poste, ["UN"]);
      var nT = 0; arr(e.tachas).forEach(function (t) { nT += t.qtd; }); add("tacha", "tachas", "un", nT, RE_ORC.tacha, ["UN"]);
    });
    return out;
  }
  function linhasOrcDe(estado, base) {
    var ops = estado && estado.infSinal && estado.infSinal.ops; if (!ops || !ops.length) return [];
    return linhasOrc(resolverTodas(ops), base);
  }

  var InfSinal = { VERSAO: 1, OPS: OPS, TIPOS_EIXO: TIPOS_EIXO, ehSinal: ehSinal, opSinal: opSinal, opApagar: opApagar, valida: valida, ultimas: ultimas, ajustar: ajustar, eixoDe: eixoDe, greideDe: greideDe, semiPista: semiPista, sugerirIntersecoes: sugerirIntersecoes,
    resolver: resolver, resolverTodas: resolverTodas, linhasOrc: linhasOrc, linhasOrcDe: linhasOrcDe, registrar: registrar, LIMITE: LIMITE };
  global.InfSinal = InfSinal;
  if (typeof module !== "undefined" && module.exports) module.exports = InfSinal;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
