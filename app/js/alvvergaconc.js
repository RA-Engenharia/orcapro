/* =====================================================================
 * alvvergaconc.js — VERGA QUE A CANALETA NÃO VENCE → VIGA DE CONCRETO (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (27/12/2026), com a porta de 3,00 m do projeto dele: "o próprio sistema vai acusar e a gente vai ter a opção de pedir
 * para o sistema corrigir, nem que ele corrija lançando uma viga de concreto. E ela tem que ter o transpasse. Mas verifica se dá para usar a
 * canaleta com ferro mais reforçado".
 *   A CANALETA vem primeiro: o js/alvestrutural.js já sobe de fiada em fiada até a laje e escolhe o ferro. Quando ela reprova por
 *   ESMAGAMENTO, mais ferro não resolve (o bloco rompe antes de o ferro trabalhar): limiteCanaleta() dá o número para a pessoa ver.
 *   A VIGA DE CONCRETO usa o motor de viga do sistema (js/concviga.js e js/concdetalhe.js: flexão, cortante, flecha, fissura e ancoragem).
 *
 *   dimensionar(o) → { ok, motivo, h, ap, L, Lef, Md, Vd, Rd, tramo, posicoes, barras, estribo, contato: { sigma, fd, graute }, v, arm }
 *     o = { a (vão livre), t (espessura), h, ap (apoio de cada lado), dist/conc (as cargas de AlvEstrutural, x a partir da face do vão, sem majorar),
 *           gg, gq, uso, fck, caa, sobAlvenaria, fd / fdG (resistência de cálculo da parede vazia e grauteada, MPa), esforcos (função), nome }
 *   propor(o, alturas, apoios) → a primeira que passa (menor altura, depois menor apoio), ou { ok:false, motivo }
 *   lerEscolhas(texto) / gravarEscolhas(mapa) → o que fica na parede: c.graute.vergas = '{"<id do vão>":{"h":0.4,"ap":0.4,"w":3,"arm":"…"}}'
 *
 * ⚠ VÃO DE CÁLCULO: vão livre + o comprimento de contato, isto é, a reação no MEIO do pedaço que apoia (nunca menor que o da NBR 6118 14.6.2.4). Antes a
 *   reação era posta perto da face e a tensão contava o apoio inteiro: as duas contas não se equilibravam (revisão de 27/12/2026).
 * ⚠ APOIO NA ALVENARIA: tensão no contato até a resistência de cálculo da parede, SEM o aumento que a NBR 16868-1:2020, 11.2.4, admite para carga
 *   concentrada: a favor da segurança. Apoio comprido não distribui por igual: conta no máximo a altura da viga, e nunca menos que 30 cm.
 *   O que a parede já trazia em cima do apoio soma: o.sobreApoio(ap) → kN de cálculo (o peso ali e a parte que o arco tira do vão e joga para os lados).
 * ⚠ O FERRO DE BAIXO VAI TODO DE PONTA A PONTA. O corte pelo diagrama de carga uniforme deixava a barra curta com carga concentrada fora do meio.
 * Teste: node tools/test-alvvergaconc.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function bit(f) { return String(f).replace(".", ","); }
  var PASSOS = [20, 17.5, 15, 12.5, 10, 7.5];         /* cm: passo que se marca na obra */
  var USO = { residencial: "residencial", escritorio: "comercial", loja: "comercial", deposito: "deposito" };
  /* ψ1 e ψ2 da carga de uso (NBR 6118 Tabela 11.2), os mesmos do js/concdadoscalc.js */
  var PSI = { residencial: [0.4, 0.3], comercial: [0.6, 0.4], deposito: [0.7, 0.6] };
  var FI_CIMA = 8;   /* os dois ferros de cima são os da cinta (2Ø8), que passa por dentro da viga */

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function dimensionar(o) {
    var V = dep("ConcViga", "./concviga.js"), D = dep("ConcDetalhe", "./concdetalhe.js"); if (!V || !D) return { ok: false, motivo: "o motor de viga de concreto não carregou" };
    var a = o.a, t = o.t, h = o.h, ap = o.ap, fck = num(o.fck, 25), caa = num(o.caa, 2), out = { ok: false, h: h, ap: ap, t: t, a: a, fck: fck, caa: caa };
    if (t < 0.12 - 1e-6) { out.motivo = "parede de " + br(t * 100, 1) + " cm: viga de concreto pede 12 cm de largura no mínimo"; return out; }
    if (!(ap >= 0.15 - 1e-6)) { out.motivo = "não há apoio para a viga"; return out; }
    if (a / h < 2) { out.motivo = "vão menor que duas alturas: é viga-parede, calcular à parte"; return out; }
    var c = Math.min(ap, Math.max(h, 0.30)), Lef = a + c, k = Lef / a, psi = PSI[USO[o.uso] || "residencial"], fE = o.esforcos;
    function caso(fg, fq) {
      return fE(Lef, arr(o.dist).map(function (r) { return { a: r.a * k, b: r.b * k, w: (fg * r.g + fq * r.q) / (r.local ? k : 1) }; }),
        arr(o.conc).map(function (r) { return { x: r.x * k, P: (fg * r.g + fq * r.q) * (r.ponto ? 1 : k) }; }));
    }
    var u = caso(num(o.gg, 1.4), num(o.gq, 1.4)), qp = caso(1, psi[1]), fr = caso(1, psi[0]), L = a + ap, pq = 8 * qp.M / (Lef * Lef), Nap = (typeof o.sobreApoio === "function" ? Math.max(0, num(o.sobreApoio(ap), 0)) : 0) + num(o.gg, 1.4) * 25 * t * h * ap, Rd = u.V + Nap;
    out.L = L; out.Lef = Lef; out.Md = u.M; out.Vd = u.V; out.Rd = Rd; out.comprimento = a + 2 * ap;
    var T = V.dimensionarTramo({ id: o.nome || "VC", L: L, bw: t, h: h, fck: fck, caa: caa, Mpos: u.M, MnegEsq: 0, MnegDir: 0, Vesq: u.V, Vdir: u.V, Vmeio: u.V / 2, MqpVao: qp.M, MfreqVao: fr.M,
      caso: { tipo: "biapoiada", p: pq }, limiteFlecha: o.sobAlvenaria ? "alvenaria" : "visual", apoios: { esq: { tipo: "extremo", larg: ap }, dir: { tipo: "extremo", larg: ap } } }, {});
    out.tramo = T; if (!T.ok || !T.atende) { out.motivo = T.motivo || ("não atende: " + String(T.governa || "").toLowerCase()); return out; }
    /* o apoio na alvenaria */
    var sg = (u.V / (t * c) + Nap / (t * ap)) / 1000, vazio = num(o.fd, 0), cheio = num(o.fdG, vazio);
    out.contato = { sigma: sg, comprimento: c, reacao: u.V, sobre: Nap, fd: sg <= vazio ? vazio : cheio, fdVazio: vazio, fdGrauteado: cheio, graute: sg > vazio };
    if (cheio > 0 && sg > cheio + 1e-9) { out.motivo = "a parede esmaga embaixo do apoio (" + br(sg, 2) + " MPa contra " + br(cheio, 2) + ")"; return out; }
    /* o detalhamento: as barras de baixo do motor; estribo na viga inteira, com passo de obra; em cima, os dois ferros da cinta de ponta a ponta */
    var X = [], M = [], Q = [], i; for (i = 0; i <= 20; i++) { var s = i / 20; X.push(L * s); M.push(4 * u.M * s * (1 - s)); Q.push(u.V * Math.abs(1 - 2 * s)); }
    var det = D.detalharTramo(T, { elemento: "viga " + (o.nome || "VC"), diag: { x: X, Mpos: M, Mneg: M.map(function () { return 0; }), V: Q } }); if (!det.ok) { out.motivo = det.motivo; return out; }
    var cob = T.entrada.cobrimento, Lcm = L * 100, ext = ap * 50 - cob, z = T.cisalhamento, sM = Math.min(z.esq.estribo.s, z.meio.estribo.s, z.dir.estribo.s), phiT = z.meio.estribo.phi, sP = PASSOS.filter(function (p) { return p <= sM + 1e-9; })[0] || Math.floor(sM), comp = Lcm + 2 * ext, nE = Math.ceil((comp - 1) / sP - 1e-9) + 1;
    var pos = det.posicoes.filter(function (p) { return p.tipo !== "estribo" && p.tipo !== "porta-estribo"; }).map(clone), Cb = Math.round(comp);
    var cor = pos.filter(function (p) { return p.tipo === "positiva-corrida"; })[0];
    pos = pos.filter(function (p) { if (!/^positiva/.test(p.tipo) || p === cor || !cor || p.phi !== cor.phi) return true; cor.qtd += p.qtd; return false; });
    pos.forEach(function (p) { if (!/^positiva/.test(p.tipo)) return; if (p !== cor && cor) p.ganchos = clone(arr(cor.ganchos)); p.trecho = [-ext, Lcm + ext]; p.comprimentoCm = Cb + arr(p.ganchos).reduce(function (s, g) { return s + num(g.pontaCm, 0); }, 0); });
    if (!pos.some(function (p) { return p.tipo === "armadura-comprimida"; })) pos.push({ elemento: "viga", tipo: "porta-estribo", nome: "Ferro de cima", phi: FI_CIMA, aco: "CA-50", qtd: 2, comprimentoCm: Cb, ganchos: [], trecho: [-ext, Lcm + ext] });
    var Ce = Math.round(D.comprimentoEstribo(t * 100, h * 100, cob, phiT, 135)), gE = D.ganchoEstribo(phiT, 135);
    pos.push({ elemento: "viga", tipo: "estribo", nome: "Estribo", phi: phiT, aco: phiT <= 5 ? "CA-60" : "CA-50", qtd: nE, comprimentoCm: Ce, s: sP, zonas: [{ nome: "viga inteira", x0: -ext, len: comp, n: nE }], ganchos: [{ angulo: 135, pontaCm: gE }, { angulo: 135, pontaCm: gE }] });
    pos.forEach(function (p, j) { p.id = "N" + (j + 1); p.elemento = "viga " + (o.nome || "VC"); p.totalM = p.qtd * p.comprimentoCm / 100; p.kg = p.totalM * D.massaLinear(p.phi); });
    var B = T.trechos.positivo.barras;
    out.ok = true; out.posicoes = pos; out.d = T.trechos.positivo.d / 100; out.barras = { n: B.n, fi: B.phi, area: B.AsEf, texto: B.n + "φ" + bit(B.phi) }; out.estribo = { fi: phiT, s: sP / 100, texto: "φ" + bit(phiT) + " c/" + bit(sP), n: nE };
    out.aproveitamento = T.aproveitamento; out.governa = T.governa; out.concreto = t * h * out.comprimento; out.forma = (2 * h * out.comprimento) + t * a; out.aco = pos.reduce(function (q, p) { return q + p.kg; }, 0);
    out.v = { nome: o.nome || "VC", b: t * 100, h: h * 100, L: Lcm, cob: cob, larg: { esq: ap * 100, dir: ap * 100 }, posicoes: pos, entrada: { phiEstribo: phiT }, tipoApoio: { esq: "extremo", dir: "extremo" } };
    out.arm = armadura(out.v, Lcm / 2);
    return out;
  }
  function propor(o, alturas, apoios) {
    var ult = null, i, j;
    for (i = 0; i < arr(alturas).length; i++) for (j = 0; j < arr(apoios).length; j++) {
      var q = clone({ a: o.a, t: o.t, gg: o.gg, gq: o.gq, uso: o.uso, fck: o.fck, caa: o.caa, sobAlvenaria: o.sobAlvenaria, fd: o.fd, fdG: o.fdG, nome: o.nome }); q.esforcos = o.esforcos; q.sobreApoio = o.sobreApoio; q.h = alturas[i]; q.ap = apoios[j];
      q.dist = o.dist.concat([{ a: 0, b: o.a, g: (25 * o.t + num(o.revest, 0) - num(o.gm, 0)) * alturas[i], q: 0 }]); q.conc = o.conc;   /* o concreto entra no lugar da parede que estava ali */
      var r = dimensionar(q); if (r.ok) return r; ult = r;
    }
    return ult || { ok: false, motivo: "não há apoio nem altura para uma viga" };
  }
  /* o que a canaleta aguenta, para dizer por que mais ferro não resolve: momento com a linha neutra em 0,45d (kN·m) */
  function limiteCanaleta(b, d, fd) { var x = 0.45 * d; return 0.8 * b * x * fd * 1000 * (d - 0.4 * x); }

  /* ---------------------------------------------------------------- a armadura no espaço (formato do js/bimarmadura.js)
   * v = a viga do desenho (medidas em cm); xc = onde fica o zero de x (cm, a partir do eixo do apoio esquerdo). Serve à verga e à viga baldrame. */
  var CIMA = { "porta-estribo": 1, negativa: 1, "armadura-comprimida": 1, superior: 1 };
  function armadura(v, xc) {
    var A = dep("BimArmadura", "./bimarmadura.js"); if (!A) return ""; var it = [], b = v.b * 10, h = v.h * 10, cob = v.cob * 10, est = v.posicoes.filter(function (p) { return p.tipo === "estribo"; }), fT = est.length ? est[0].phi : 0, util = b - 2 * (cob + fT);
    function lado(l, emCima) {
      var barras = [], fMax = 0; l.forEach(function (p) { fMax = Math.max(fMax, p.phi); for (var i = 0; i < p.qtd; i++) barras.push(p); }); if (!barras.length) return;
      var cap = Math.max(2, Math.floor((util - fMax) / (fMax + 20)) + 1), k = 0;
      while (barras.length) {
        var g = barras.splice(0, cap), y = cob + fT + fMax / 2 + k * (fMax + 20);
        g.forEach(function (p, i) {
          var zz = g.length > 1 ? -util / 2 + p.phi / 2 + (util - p.phi) * i / (g.length - 1) : 0, yy = emCima ? h - y : y, x0 = (p.trecho[0] - xc) * 10, x1 = (p.trecho[1] - xc) * 10, pts = [[x0, yy, zz], [x1, yy, zz]];
          arr(p.ganchos).forEach(function (q) { var dy = (q.pontaCm || 0) * 10 * (emCima ? -1 : 1); if (q.lado === "esq") pts.unshift([x0, yy + dy, zz]); else if (q.lado === "dir") pts.push([x1, yy + dy, zz]); });
          it.push(A.item(p.phi, emCima ? "S" : "L", pts));
        }); k++;
      }
    }
    lado(v.posicoes.filter(function (p) { return /^positiva|^inferior/.test(p.tipo); }), false); lado(v.posicoes.filter(function (p) { return CIMA[p.tipo]; }), true);
    v.posicoes.forEach(function (p) {
      if (p.tipo !== "pele") return; var n = Math.max(1, p.qtd / 2), pa = (h - 2 * cob) / (n + 1);
      it.push(A.item(p.phi, "P", [[(p.trecho[0] - xc) * 10, cob + pa, -util / 2 + p.phi / 2], [(p.trecho[1] - xc) * 10, cob + pa, -util / 2 + p.phi / 2]], [[n, 0, pa, 0], [2, 0, 0, util - p.phi]]));
    });
    est.forEach(function (p) { arr(p.zonas).forEach(function (z) { var pa = z.n > 1 ? z.len * 10 / (z.n - 1) : 0; it.push(A.estribo(p.phi, (z.x0 - xc) * 10, b - 2 * cob - p.phi, h - 2 * cob - p.phi, cob + p.phi / 2, 0, [[z.n, pa, 0, 0]], (arr(p.ganchos)[0] || {}).pontaCm * 10)); }); });
    return A.juntar(it);
  }

  /* ---------------------------------------------------------------- o que fica gravado na parede */
  function lerEscolhas(t) {
    var o = {}; if (!t) return o; try { o = typeof t === "string" ? JSON.parse(t) : t; } catch (e) { return {}; }
    var r = {}; Object.keys(o || {}).forEach(function (k) { var q = o[k]; if (q && num(q.h, 0) >= 0.10 && num(q.ap, 0) >= 0.10) r[k] = { h: r3(num(q.h, 0)), ap: r3(num(q.ap, 0)), w: r3(num(q.w, 0)), arm: String(q.arm || "") }; }); return r;
  }
  function gravarEscolhas(m) { var k = Object.keys(m || {}); return k.length ? JSON.stringify(m) : null; }

  var X = { dimensionar: dimensionar, propor: propor, limiteCanaleta: limiteCanaleta, armadura: armadura, lerEscolhas: lerEscolhas, gravarEscolhas: gravarEscolhas };
  global.AlvVergaConc = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
