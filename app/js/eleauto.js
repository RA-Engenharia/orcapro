/* =====================================================================
 * eleauto.js — "LANÇAR PONTOS ELÉTRICOS" (um clique por ambiente) — motor PURO, ES5, Node-testável (21/10/2026).
 *
 * Pedido: por AMBIENTE (o selecionado ou todos), pelo NOME/uso e pela área/perímetro, lançar os PONTOS — iluminação,
 * tomadas de uso geral (TUG), tomadas de uso específico (TUE) dos aparelhos que o modelo já tem e interruptores junto às
 * portas. Circuitos, quadro, eletroduto e condutor: js/elecircuitos.js (frente E2, "Circuitos e quadro").
 * Os números e o NÍVEL da fonte moram no js/eleregras.js (NBR 5410:2004 conferida no item, cópia não licenciada: só valores).
 *
 *   EleAuto.leitura(estado, avaliarFam) → { …EsqAuto.leitura, ambientes[{ …, cls, perimetro, alongado }], pontos[], caixas[],
 *                                            aparelhos[], fixos[], boxes[], pias[], lavatorios[] }
 *   EleAuto.gerar({ estado, avaliarFam, ambientes: [ids] | null (todos), criterios })
 *     → { ok, lote ({op:"lote"} — UM Ctrl+Z), ops, itens[], porAmbiente[], avisos[], pendencias[], criterios }
 *   EleAuto.verificar(L, C, cand, h, opcoes) → null (posição livre) | "motivo"   (o auditor usa a mesma régua de posição)
 *
 * O PONTO = a família do dispositivo (ra-tomada / ra-interruptor / ra-luminaria, js/familiasra.js) + a CAIXA elétrica
 *   (peça caixa_4x2 / caixa_octogonal das instalações, js/biminst.js). O orçamento já sabe orçar as duas: o dispositivo
 *   pela SINAPI da altura (js/biminst.js itemDispositivo — tomada baixa/média/alta, interruptor, plafon) e a caixa pela
 *   SINAPI da caixa (91939-91941 parede, 91936 laje). Nada aqui grava código: não há cobrança dupla, e trocar o tipo da
 *   tomada troca o código sozinho. A SINAPI MG 06/2026 NÃO tem composição "PONTO DE TOMADA/ILUMINAÇÃO" (conferido na
 *   base: nenhuma descrição "PONTO DE …" elétrica) — eletroduto e cabo do ponto entram com os circuitos (pendência).
 * IDEMPOTENTE: o que já existe conta (rodar de novo não duplica); ponto movido à mão não é tocado (nenhuma op sobre ele).
 * POSIÇÃO: nunca em vão de porta/janela (pela altura: tomada baixa sob a janela pode), atrás da folha aberta, atrás de
 *   móvel fixo, a < 0,60 m do box (banheiro), no canto ou colada noutro ponto. TUG distribuída "tão uniformemente quanto
 *   possível" (NBR 5410 9.5.2.2.1 d) pelo perímetro: a cada nova, a posição livre mais longe das que existem.
 * Teste: node tools/test-ele-pontos.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function RG() { return dep("EleRegras", "./eleregras.js"); }
  function EA() { return dep("EsqAuto", "./esqauto.js"); }
  function ER() { return dep("EsqRegras", "./esqregras.js"); }
  function VA() { return dep("BimVaoArr", "./bimvaoarr.js"); }
  function EM() { return dep("EleMobiliario", "./elemobiliario.js"); }   /* eletrica-v2 L3 */
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function add(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k]; }
  function dist(a, b) { var d = sub(a, b); return Math.sqrt(dot(d, d)); }
  function distSeg(p, a, b) { var e = sub(b, a), l2 = dot(e, e), k = l2 > 0 ? Math.max(0, Math.min(1, dot(sub(p, a), e) / l2)) : 0; return dist(p, add(a, e, k)); }
  function distPol(p, P, dentro) { if (dentro(p, P)) return 0; var m = Infinity; for (var i = 0; i < P.length; i++) m = Math.min(m, distSeg(p, P[i], P[(i + 1) % P.length])); return m; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function frente(f) { var r = num(f.rotY, 0); return [Math.sin(r), Math.cos(r)]; }
  function local(f, lx, lz) { var r = num(f.rotY, 0), c = Math.cos(r), s = Math.sin(r); return [num(f.x, 0) + lx * c + lz * s, num(f.z, 0) - lx * s + lz * c]; }
  var PREFIXO = /^ele[ltie]-/;

  /* ---------------------------------------------------------------- LEITURA */
  function leitura(estado, avaliarFam) {
    /* pavimento = cota com AMBIENTE (js/arqmodelo.js, pavimentosPor): platibanda e caixote não viram pavimento da elétrica */
    /* os pontos elétricos vão junto: o andar de cima ainda sem ambiente vira pavimento onde há ponto (js/arqmodelo.js, 18/12/2026) */
    var pontosEle = [];
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || f.id == null) return;
      var fid = String(f.famId || ""), pc = /^ra-(tomada|interruptor|luminaria)/.test(fid);
      if (!pc && typeof avaliarFam === "function") { try { var a0 = avaliarFam(f.famId, f.tipoId, f.inst), pk = a0 && a0.mep && a0.mep.peca; pc = pk === "tomada" || pk === "interruptor" || pk === "luminaria" || /^ra-(tomada|interruptor|luminaria)/.test(String((a0 && a0.famBase) || "")); } catch (eA) { pc = false; } }
      if (pc) pontosEle.push({ x: num(f.x, 0), y: num(f.y, 0), z: num(f.z, 0) });
    });
    var E = EA(), R = RG(), L = E.leitura(estado, avaliarFam, { pavimentosPor: "ambientes", pontosEle: pontosEle }), dentro = E.dentro;
    var famPorId = {}; arr(estado && estado.familias).forEach(function (f) { if (f && f.id != null) famPorId[String(f.id)] = f; });
    function aval(f) { try { return typeof avaliarFam === "function" ? avaliarFam(f.famId, f.tipoId, f.inst) : null; } catch (e) { return null; } }
    var forros = {}; arr(estado && estado.forros).forEach(function (f) { if (f && f.ambienteId != null) forros[String(f.ambienteId)] = true; });
    L.ambientes.forEach(function (a) {
      a.cls = R.classificar(a.nome);
      var P = a.pts, per = 0, best = null;
      for (var i = 0; i < P.length; i++) { var q = P[(i + 1) % P.length], l = dist(P[i], q); per += l; if (!best || l > best.l) best = { l: l, u: [(q[0] - P[i][0]) / (l || 1), (q[1] - P[i][1]) / (l || 1)] }; }
      a.perimetro = r4(per);
      var u = best ? best.u : [1, 0], v = [-u[1], u[0]], s0 = Infinity, s1 = -Infinity, t0 = Infinity, t1 = -Infinity;
      P.forEach(function (p) { var s = dot(p, u), t = dot(p, v); s0 = Math.min(s0, s); s1 = Math.max(s1, s); t0 = Math.min(t0, t); t1 = Math.max(t1, t); });
      a.quadro = { u: u, v: v, s0: s0, s1: s1, t0: t0, t1: t1 };
      var Ls = s1 - s0, Lt = t1 - t0, comp = Math.max(Ls, Lt), larg = Math.max(0.01, Math.min(Ls, Lt));
      a.comprimento = r4(comp);
      a.alongado = a.tipo.id === "circulacao" || a.tipo.id === "escada" || comp / larg >= R.CRITERIOS.alongado.valor - 1e-9;
      a.forro = !!forros[a.id];
      a._paredes = a.trechos.map(function (tr) { return L.porParede[tr.paredeId]; }).filter(Boolean);
      if (!(a.pe > 1.5)) a.pe = 2.6;
    });
    /* ⚠ o VÃO que a leitura da arquitetura não reconhece (18/12/2026): família de projeto hospedada na parede, com abertura, cujo nome
       não diz porta nem janela (o vão livre entre a cozinha e a área gourmet da casa de teste). Roteiro do defeito: fora da lista, o
       perímetro corria por dentro do vão, três tomadas nasceram no ar dentro dele e as descidas cruzavam o vão "na frente dos
       armários". Entra como tipo "vao" — não é porta nem janela (não ganha interruptor de porta nem conta como esquadria); só aqui. */
    var jaVao = {}; arr(L.vaos).forEach(function (v) { jaVao[String(v.id)] = 1; });
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || f.id == null || !f.host || jaVao[String(f.id)] || (f.faseDemolida && f.faseDemolida !== "Nenhum")) return;
      var w = L.porParede[String(f.host.id)]; if (!w) return;
      var av0 = null; try { av0 = typeof avaliarFam === "function" ? avaliarFam(f.famId, f.tipoId, f.inst) : null; } catch (eV) { av0 = null; }
      var ab = av0 && av0.abertura; if (!(ab && num(ab.largura, 0) > 0.3 && num(ab.altura, 0) > 0.3)) return;
      var lg = num(ab.largura, 0), al = num(ab.altura, 0), pt = num(ab.peitoril, 0);
      L.vaos.push({ id: String(f.id), tipo: "vao", famId: txt(f.famId), tipoId: txt(f.tipoId), parede: String(f.host.id), t: num(f.host.t, 0), largura: r4(lg), altura: r4(al), peitoril: r4(pt), topo: r4(pt + al), folha: r4(lg),
        abreFora: false, maoDireita: false, correr: false, pav: w.pav, auto: false, fixo: !!f.fixo, abre: 0, abreIncerto: true, abreInfo: "vão sem esquadria" });
    });
    function ambDe(p, pav) { for (var i = 0; i < L.ambientes.length; i++) { var b = L.ambientes[i]; if (b.pav === pav && dentro(p, b.pts)) return b.id; } return null; }
    function pavDe(y) { var k = 0; arr(L.pavimentos).forEach(function (p, i) { if (y >= p.cota - 0.3) k = i; }); return k; }
    L.ambDe = ambDe; L.pavDe = pavDe;
    /* pontos elétricos que já existem (famílias de dispositivo) */
    L.pontos = []; L.caixas = []; L.aparelhos = []; L.chuveirosIndef = []; L.fixos = []; L.boxes = []; L.chuveiros = []; L.pias = []; L.lavatorios = []; L.bancadas = []; L.bacias = []; L.banheiras = []; L.camas = [];
    var movPorId = {}; L.moveis.forEach(function (m) { movPorId[m.id] = m; });
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || f.id == null) return;
      var av = aval(f), va = (av && av.valores) || {}, ins = f.inst || {}, fid = String((av && av.famBase) || f.famId || ""), id = String(f.id);   /* a cópia de obra é lida pela família-base (js/familia.js famBase) */
      var peca = av && av.mep && av.mep.peca ? av.mep.peca : (/^ra-tomada/.test(fid) ? "tomada" : /^ra-interruptor/.test(fid) ? "interruptor" : /^ra-luminaria/.test(fid) ? "luminaria" : null);
      var y = num(f.y, 0), pav = pavDe(y);
      if (peca === "tomada" || peca === "interruptor" || peca === "luminaria") {
        var h = num(ins.Altura_montagem, num(va.Altura_montagem, peca === "luminaria" ? 2.6 : 0.3));
        var p = [num(f.x, 0), num(f.z, 0)], fr = frente(f), amb = peca === "luminaria" ? ambDe(p, pav) : (ambDe(add(p, fr, 0.08), pav) || ambDe(p, pav) || ambDe(add(p, fr, -0.08), pav));
        /* ⚠ o ponto de PAREDE acima do cômodo (a família a 5,40 m sobre um estar de 4,43 m — sobra do ambiente ignorado de cima) não é
           dele: contava como "o interruptor do estar", o lançador não punha o de verdade e a ligação ficava "comando sem interruptor" */
        if (amb && peca !== "luminaria") { var aO = L.ambientes.filter(function (x) { return x.id === amb; })[0]; if (aO && y + h > num(aO.base, 0) + num(aO.pe, 3) + 0.3) amb = null; }
        L.pontos.push({ id: id, kind: peca, famId: fid, tipoId: txt(f.tipoId), x: p[0], z: p[1], p: p, y: y, h: h, rotY: num(f.rotY, 0), dir: fr, amb: amb, pav: pav, auto: PREFIXO.test(id), corrente: num(va.Corrente_A, 10), fixo: !!f.fixo, sanca: R.FITA.test(fid) ? txt(ins.Sanca) : "" });
        return;
      }
      var m = movPorId[id];
      /* as alturas do móvel ficam DO PISO do pavimento dele (a régua de posição compara com a altura do ponto, que é do piso).
         Revisão 21/10/2026: antes eram a cota absoluta — no pavimento de cima o guarda-roupa "ficava" a 2,95 m, a tomada ia
         atrás dele, e a bancada da pia (tampo a 3,85 m) não era bancada: a cozinha de cima ficava sem as tomadas da 9.5.2.2.1 b). */
      var yRel = y - num((arr(L.pavimentos)[pav] || {}).cota, 0);
      var cx = av && av.caixa, y0 = yRel + (cx && isFinite(cx.y0) ? cx.y0 : 0), y1 = yRel + (cx && isFinite(cx.y1) ? cx.y1 : 2.2);
      var topo = null;
      if (m && R.BANCADA.test(fid)) {
        /* o TAMPO (a caixa da família sobe até a torneira): acima dele a tomada "sobre a bancada" pode */
        topo = yRel + num(va.Altura, num(va.Altura_borda, cx && isFinite(cx.y1) ? Math.min(cx.y1, 1.0) : 0.9));
        L.bancadas.push({ id: id, famId: fid, nome: m.nome, pts: m.pts, topo: topo, pav: m.pav });
      }
      if (m && R.FIXO.test(fid)) L.fixos.push({ id: id, famId: fid, nome: m.nome, pts: m.pts, y0: y0, y1: topo != null ? Math.min(y1, topo) : y1, pav: m.pav });
      if (m && R.BOX.test(fid)) L.boxes.push({ id: id, pts: m.pts, pav: m.pav });
      if (R.BACIA.test(fid)) L.bacias.push({ id: id, p: add([num(f.x, 0), num(f.z, 0)], frente(f), 0.2), pav: pav });
      if (R.BANHEIRA.test(fid)) L.banheiras.push({ id: id, p: [num(f.x, 0), num(f.z, 0)], pav: pav });
      if (R.CAMA.test(fid)) L.camas.push({ id: id, p: [num(f.x, 0), num(f.z, 0)], pav: pav });
      if (R.CHUVEIRO.test(fid)) L.chuveiros.push({ id: id, f: f, p: [num(f.x, 0), num(f.z, 0)], dir: frente(f), pav: pav });
      if (R.PIA.test(fid) && !(fid === "ra-coz-inferior" && va.Com_cuba === false)) {
        /* a cuba da bancada de cozinha: o desenho do js/familiasmobcoz.js põe a cuba no meio, ou a 0,55 m da ponta quando há cooktop */
        var Lb = num(va.Comprimento, 0), xc = fid === "ra-coz-inferior" ? (va.Com_cooktop ? -Lb / 2 + Math.min(0.55, Lb * 0.3) : 0) : 0;
        var zc = fid === "ra-coz-inferior" ? num(va.Profundidade, 0.6) / 2 : 0;   /* a pia de louça do Hidro: a origem já é o centro da cuba */
        L.pias.push({ id: id, p: local(f, xc, zc), pav: pav, estimada: fid !== "hid-pia-cozinha" });
      }
      if (R.LAVATORIO.test(fid)) {
        /* a TORNEIRA de cada cuba, na parede: a bancada de duas cubas tem uma a cada quarto do comprimento (js/familiasagua.js, a mesma regra do hidro) */
        var zL = cx && isFinite(cx.z0) ? cx.z0 : 0, qL = num(va.Comprimento, 0) / 4, xsL = Math.round(num(va.Cubas, 1)) >= 2 && qL > 0 ? [-qL, qL] : [0];
        /* a CUBA: na bancada, o centro dela no meio da profundidade; na louça solta, o centro e a meia largura da peça */
        var bancL = R.BANCADA.test(fid) && /bancada/.test(fid), ctL = m && m.pts.length ? m.pts.reduce(function (s0, q0) { return [s0[0] + q0[0] / m.pts.length, s0[1] + q0[1] / m.pts.length]; }, [0, 0]) : local(f, 0, 0.2);
        var rL = bancL || !m ? 0.22 : Math.min(0.30, m.pts.reduce(function (r0, q0) { return Math.max(r0, Math.abs(dot(sub(q0, ctL), [Math.cos(num(f.rotY, 0)), -Math.sin(num(f.rotY, 0))]))); }, 0));
        L.lavatorios.push({ id: id, cubas: xsL.map(function (x) { return { p: bancL ? local(f, x, num(va.Profundidade, 0.5) / 2) : ctL, r: rL }; }), nome: m ? m.nome : txt(av && av.nome), p: local(f, 0, cx && isFinite(cx.z0) && cx.z0 < -0.05 ? 0 : 0.2), costas: local(f, 0, zL), torneiras: xsL.map(function (x) { return local(f, x, zL); }), pav: pav });
      }
      var apsF = R.aparelhosDe(fid, va, ins);
      apsF.forEach(function (d) {
        var ax = d.lateral || 0, pc = d.posLocal === "cooktop" ? local(f, num(va.Comprimento, 0) / 2 - Math.min(0.55, num(va.Comprimento, 0) * 0.25), 0) : local(f, ax, 0);
        L.aparelhos.push({ chave: id + (d.sufixo ? "-" + d.sufixo : ""), id: id, def: d, irmaos: apsF.length, f: f, va: va, p: pc, dir: frente(f), pav: pav, amb: ambDe(add(pc, frente(f), 0.3), pav) || ambDe(pc, pav), pts: m ? m.pts : null });
      });
      if (R.chuveiroIndefinido(fid, ins)) L.chuveirosIndef.push({ id: id, p: [num(f.x, 0), num(f.z, 0)], pav: pav, amb: ambDe(add([num(f.x, 0), num(f.z, 0)], frente(f), 0.3), pav) });
    });
    /* M4 (revisão 07/11/2026): split com evaporadora E condensadora modeladas = UM ponto por conjunto, na evaporadora (TUE alta; decisão RA em PADRAO-PROJETO-ELETRICO-RA.md);
       a condensadora com uma evaporadora no mesmo pavimento a até 15 m (o mesmo sistema ou o ambiente vizinho — a família não traz o vínculo) não pede ponto; sozinha, continua pedindo */
    /* a pia SEM bancada modelada embaixo (a cuba do Hidro posta solta na parede): a bancada existe na obra, só não foi desenhada (18/12/2026) */
    L.pias.forEach(function (pp) { pp.semBancada = !L.bancadas.some(function (b) { return b.pav === pp.pav && dentro(pp.p, b.pts); }); });
    L.condensadorasSemPonto = [];
    var evaps = L.aparelhos.filter(function (q) { return q.def.id === "ar_condicionado"; });
    L.aparelhos = L.aparelhos.filter(function (q) {
      if (q.def.id !== "ar_condensadora") return true;
      var par = evaps.filter(function (e) { return e.pav === q.pav && dist(e.p, q.p) <= 15; })[0];
      if (par) L.condensadorasSemPonto.push({ id: q.id, evaporadora: par.id });
      return !par;
    });
    var inst = (estado && estado.instalacoes) || {};
    /* as pontas dos tubos de OUTRO sistema (água, esgoto, gás…): a caixa elétrica não nasce colada nelas (ver verificar) */
    L.pontasTubo = [];
    arr(inst.trechos).forEach(function (t) {
      if (!t || t.sistema === "eletrica" || !t.p1 || !t.p2) return;
      [t.p1, t.p2].forEach(function (q) { L.pontasTubo.push({ id: String(t.id), sistema: t.sistema, p: [num(q.x, 0), num(q.z, 0)], y: num(q.y, 0) }); });
    });
    arr(inst.pecas).forEach(function (k) {
      /* ⚠ 25/10/2026: só caixa ELÉTRICA — "caixa_sifonada" e "caixa_inspecao" do esgoto também começam com caixa_: com o hidro no
         modelo, o auditor dos pontos dava a caixa sifonada e as caixas de inspeção como "caixa elétrica sem ponto" (projeto exemplo) */
      if (!k || !/^caixa_/.test(String(k.peca)) || (k.sistema && k.sistema !== "eletrica")) return;
      L.caixas.push({ id: String(k.id), peca: k.peca, p: [num(k.x, 0), num(k.z, 0)], y: num(k.y, 0), h: num(k.alturaPiso, null), rotY: num(k.rotY, 0), dir: [Math.sin(num(k.rotY, 0)), Math.cos(num(k.rotY, 0))], pav: pavDe(num(k.y, 0) - 0.5), auto: PREFIXO.test(String(k.id)) });
    });
    /* a SANCA é um ponto só, no driver (o roteiro do defeito está em js/eleregras.js pontoDaSanca): os outros lados saem dos pontos e ficam em L.ladosSanca */
    var cxId = {}; L.caixas.forEach(function (k) { cxId[k.id] = 1; });
    var Sn = R.pontoDaSanca(L.pontos.filter(function (p) { return p.sanca; }), function (id) { return !!cxId[id + "-cx"]; });
    L.ladosSanca = {}; Object.keys(Sn.dono).forEach(function (id) { if (Sn.dono[id] !== id) L.ladosSanca[id] = Sn.dono[id]; });
    /* a caixa que a ligação ANTIGA pôs num lado que não é o driver (projeto gravado antes de 29/12/2026): o auditor avisa e o "Projeto elétrico completo" refaz */
    L.caixasLadoSanca = [];
    L.pontos = L.pontos.filter(function (p) {
      if (Sn.lados[p.id]) p.fitas = Sn.lados[p.id];
      if (!L.ladosSanca[p.id]) return true;
      L.caixas.forEach(function (k) { if (/^lig-/.test(k.id) && /octogonal/.test(String(k.peca)) && dist(p.p, k.p) <= 0.10 && Math.abs(p.y + p.h - k.y) <= 0.12) { k.ladoSanca = p.sanca; L.caixasLadoSanca.push({ id: k.id, sanca: p.sanca, amb: p.amb }); } });
      return false;
    });
    /* a caixa de cada ponto (a ≤ 10 cm, mesma altura) e a caixa SOLTA (sem dispositivo = ligação direta, ou ponto órfão) */
    /* UM ponto, UMA caixa: o par mais perto primeiro (revisão 21/10/2026 — antes duas caixas atrás da mesma tomada tinham as
       duas o mesmo "dono", o auditor ficava calado e o orçamento cobrava as duas) */
    var pares = [];
    L.caixas.forEach(function (c, ic) {
      c.dono = null;
      L.pontos.forEach(function (p, ip) { var d = dist(p.p, c.p); if (d <= 0.10 && Math.abs(p.y + p.h - c.y) <= 0.12) pares.push({ ic: ic, ip: ip, d: d + Math.abs(p.y + p.h - c.y) }); });
      c.amb = L.ambDe(add(c.p, c.dir, 0.1), c.pav) || L.ambDe(c.p, c.pav);
    });
    pares.sort(function (x, y) { return x.d - y.d || x.ic - y.ic; }).forEach(function (q) {
      var c = L.caixas[q.ic], p = L.pontos[q.ip];
      if (c.dono || p.caixa) return;
      c.dono = p.id; p.caixa = c.id;
    });
    /* o VOLUME 1 do banheiro: o box modelado (ou a banheira); sem box, o raio de 0,60 m em volta da saída do chuveiro
       (NBR 5410 9.1.2.1, Figura 18 — chuveiro sem piso-boxe). O volume 2 (mais 0,60 m) é o afastBox da régua de posição. */
    L.chuveiros.forEach(function (ch) {
      if (L.boxes.some(function (b) { return b.pav === ch.pav && distPol(ch.p, b.pts, dentro) < 0.5; })) return;
      var rv = R.CRITERIOS.raioVolume1.valor, c0 = add(ch.p, ch.dir, R.CRITERIOS.saidaChuveiro.valor), pts = [];
      for (var k = 0; k < 16; k++) { var an = Math.PI * 2 * k / 16; pts.push([c0[0] + rv / Math.cos(Math.PI / 16) * Math.cos(an), c0[1] + rv / Math.cos(Math.PI / 16) * Math.sin(an)]); }
      L.boxes.push({ id: ch.id, pts: pts, pav: ch.pav, estimado: true });
    });
    L.boxes.forEach(function (b) { var m = b.pts.reduce(function (s0, q) { return [s0[0] + q[0] / b.pts.length, s0[1] + q[1] / b.pts.length]; }, [0, 0]); b.amb = ambDe(m, b.pav); });
    /* ⚠ O USO DO AMBIENTE PELAS PEÇAS (28/12/2026 — o roteiro do defeito está em js/eleregras.js usoPelasPecas): troca a classificação AQUI, na leitura, porque
       é daqui que todos leem (lançador, auditores, circuitos, DR, quadro). O nome que a pessoa deu não muda. */
    function conta(lista, a) { return lista.filter(function (q) { return q.pav === a.pav && (q.amb || ambDe(q.p, q.pav)) === a.id; }).length; }
    L.chuveiros.forEach(function (ch) { ch.amb = ambDe(add(ch.p, ch.dir, 0.3), ch.pav) || ambDe(ch.p, ch.pav); });
    L.lavatorios.forEach(function (lv) { lv.amb = ambDe(lv.p, lv.pav); });
    var defAmb = ER();
    L.ambientes.forEach(function (a) {
      var q = { grupo: a.cls.grupo, area: a.area, chuveiros: conta(L.chuveiros, a) + (conta(L.chuveiros, a) ? 0 : L.boxes.filter(function (b) { return b.amb === a.id && !b.estimado; }).length), banheiras: conta(L.banheiras, a), bacias: conta(L.bacias, a), lavatorios: conta(L.lavatorios, a), camas: conta(L.camas, a) };
      if (q.banheiras && !conta(L.chuveiros, a)) q.chuveiros = 0;   /* (a banheira também está na lista dos boxes) */
      a.temBanho = q.chuveiros + q.banheiras > 0;   /* local com banheira ou chuveiro (5.1.3.2.2 a) */
      var u = R.usoPelasPecas(q); a.banhoIntegrado = !!u.integrado; a.usoPecas = u.id || u.integrado ? u.motivo : "";
      if (!u.id) return;
      var d = defAmb && defAmb.porId ? defAmb.porId(u.id) : null;
      a.clsNome = a.cls; a.cls = R.classeDe(u.id, u.motivo);
      if (d) a.tipo = { id: d.id, rotulo: d.rotulo, classe: d.classe, casou: true, termo: u.motivo, def: d };
      var ql = a.quadro, c1 = Math.max(ql.s1 - ql.s0, ql.t1 - ql.t0), l1 = Math.max(0.01, Math.min(ql.s1 - ql.s0, ql.t1 - ql.t0)); a.alongado = c1 / l1 >= R.CRITERIOS.alongado.valor - 1e-9;
    });
    return L;
  }

  /* ---------------------------------------------------------------- CANDIDATOS na parede (de 10 em 10 cm) */
  function candidatos(L, estado, avaliarFam, a, C) {
    var E = EA(), V = VA(), out = [], fc = C.folgaCanto.valor;
    a.trechos.forEach(function (tr, kt) {
      var w = L.porParede[tr.paredeId]; if (!w) return;
      var Rf = V ? V.referencias(estado, avaliarFam, tr.paredeId) : null, base = Rf ? Rf.livres.map(function (s) { return [s.a, s.b]; }) : [[tr.t0, tr.t1]];
      var n = E.eixoN(w.rotY), dirIn = [n[0] * tr.lado, n[1] * tr.lado], rotY = Math.atan2(dirIn[0], dirIn[1]);
      base.forEach(function (s) {
        var a0 = Math.max(s[0], tr.t0) + fc, b0 = Math.min(s[1], tr.t1) - fc; if (b0 - a0 < 0.02) return;
        var nP = Math.max(1, Math.round((b0 - a0) / 0.1));
        for (var k = 0; k <= nP; k++) {
          var t = a0 + (b0 - a0) * k / nP, P = E.ptParede(w, t, tr.lado * w.espessura / 2);
          out.push({ tr: tr, kt: kt, w: w, t: r4(t), P: P, dir: dirIn, rotY: r4(rotY), s: perimetroDe(a.pts, P) });
        }
      });
    });
    return out;
  }
  /* a coordenada do ponto ao longo do perímetro do ambiente (para distribuir por igual) */
  function perimetroDe(P, p) {
    var best = null, acc = 0;
    for (var i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length], e = sub(b, a), l = Math.sqrt(dot(e, e)), k = l > 0 ? clamp(dot(sub(p, a), e) / (l * l), 0, 1) : 0, d = dist(p, add(a, e, k));
      if (!best || d < best.d) best = { d: d, s: acc + k * l };
      acc += l;
    }
    return best ? best.s : 0;
  }

  /* ---------------------------------------------------------------- A RÉGUA DE POSIÇÃO (lançador e auditor)
     cand = { w (parede), t, P (ponto na face), dir (para dentro do ambiente), pav }; h = altura do centro (m do piso);
     opcoes = { exceto: id do aparelho dono (TUE atrás do próprio aparelho pode), semBox, novos: [pontos já escolhidos], ignorar: id } */
  function verificar(L, C, cand, h, o) {
    o = o || {};
    var E = EA(), dentro = E.dentro, w = cand.w, folga = C.folgaVao.valor, i;
    /* o ambiente do ponto: a folha da porta e o box só valem no ambiente DELES (revisão 21/10/2026 — antes a tomada do
       quarto, do outro lado da parede, era "atrás da folha" da porta do corredor ou "a menos de 0,60 m do box" do banheiro) */
    var ambC = L.ambDe ? L.ambDe(add(cand.P, cand.dir, 0.08), cand.pav) : null;
    for (i = 0; i < L.vaos.length; i++) {
      var v = L.vaos[i]; if (!w || v.parede !== w.id) continue;
      if (Math.abs(cand.t - v.t) < v.largura / 2 + folga + 0.0375 && h >= v.peitoril - folga - 1e-6 && h <= v.peitoril + v.altura + folga + 1e-6) return "no vão " + (v.tipo === "porta" ? "da porta " : (v.tipo === "vao" ? "livre " : "da janela ")) + v.id;
    }
    for (i = 0; i < L.vaos.length; i++) {
      var d = L.vaos[i]; if (d.tipo !== "porta" || d.correr || d.pav !== cand.pav) continue;
      var wd = L.porParede[d.parede]; if (!wd) continue;
      var u = E.eixoU(wd.rotY), n = E.eixoN(wd.rotY), sH = d.maoDireita ? 1 : -1, lado = d.abreFora ? 1 : -1;
      var H = E.ptParede(wd, d.t + sH * d.folha / 2, lado * wd.espessura / 2), dF = [-sH * u[0], -sH * u[1]], dA = [lado * n[0], lado * n[1]];
      var ambF = ambC && L.ambDe ? L.ambDe(add(add(H, dA, d.folha / 2), dF, d.folha / 2), d.pav) : null;
      if (ambC && ambF && ambF !== ambC) continue;
      var q = sub(cand.P, H), x = dot(q, dF), y = dot(q, dA);
      if (x >= -C.atrasPorta.valor && x <= 0.02 && y >= -0.02 && y <= d.folha + 0.05) return "atrás da folha aberta da porta " + d.id;
      if (x > 0.02 && y > 0.02 && x * x + y * y <= d.folha * d.folha) return "na varredura da porta " + d.id;
    }
    var pin = add(cand.P, cand.dir, 0.08);
    for (i = 0; i < L.fixos.length; i++) {
      var m = L.fixos[i]; if (m.pav !== cand.pav || m.id === o.exceto) continue;
      if (dentro(pin, m.pts) && h >= m.y0 - 0.06 && h <= m.y1 + 0.06) return "atrás de " + (m.nome || m.id);
    }
    /* ⚠ A TORNEIRA E A CUBA (28/12/2026): o interruptor do WC saía atrás da torneira da cuba de apoio e a tomada baixa embaixo do lavatório (projeto do
       Rogério). A distância vale na parede, para os dois lados de cada cuba, em qualquer altura acima do móvel; a baixa fica mais longe ainda. O próprio
       aparelho (o.exceto) pode: é o ponto dele. */
    for (i = 0; i < arr(L.lavatorios).length; i++) {
      var lv = L.lavatorios[i]; if (o.semTorneira || lv.pav !== cand.pav || lv.id === o.exceto || (ambC && lv.amb && lv.amb !== ambC)) continue;
      var dT = arr(lv.torneiras).reduce(function (m0, q0) { return Math.min(m0, dist(cand.P, q0)); }, Infinity);
      if (h < C.alturaTugBanheiro.valor - 0.30 + 1e-6 && dT < C.baixaLavatorio.valor - 1e-6) return "baixa (" + f2(h) + " m) junto do lavatório " + (lv.nome || lv.id);
      if (dT < C.afastTorneira.valor - 1e-6 || arr(lv.cubas).some(function (q0) { return dist(cand.P, q0.p) < q0.r + C.afastCuba.valor - 1e-6; })) return "junto da torneira do lavatório " + (lv.nome || lv.id);
    }
    /* ⚠ 25/10/2026: a caixa do chuveiro elétrico nascia a 4 cm da saída de água do chuveiro, na mesma altura (o lugar mais perto
       do aparelho): o tubo de água "terminava na caixa elétrica" e o Verificar das instalações dava sistemas misturados (projeto
       exemplo). A caixa fica a ≥ 0,15 m da ponta de qualquer tubo de outro sistema (critério RA de montagem: a caixa 4×2 tem
       10 cm e a conexão do tubo precisa da parede livre em volta) */
    for (i = 0; i < arr(L.pontasTubo).length; i++) {
      var pt = L.pontasTubo[i];
      if (Math.abs(pt.y - h) < 0.15 && dist(cand.P, pt.p) < 0.15) return "junto da ponta do tubo " + pt.id + " (" + pt.sistema + ")";
    }
    if (!o.semBox) for (i = 0; i < L.boxes.length; i++) {
      var b = L.boxes[i]; if (b.pav !== cand.pav || (ambC && b.amb && b.amb !== ambC)) continue;
      if (distPol(cand.P, b.pts, dentro) < C.afastBox.valor - 1e-6) return "a menos de " + f2(C.afastBox.valor) + " m do box";
    }
    /* colado noutro ponto da MESMA face (o das duas faces da parede, costas com costas, pode) */
    var outros = L.pontos.map(function (p) { return { id: p.id, P: p.p, y: p.kind === "luminaria" ? null : p.h, pav: p.pav, dir: p.dir }; }).concat(arr(o.novos));
    for (i = 0; i < outros.length; i++) {
      var p = outros[i]; if (p.y == null || p.pav !== cand.pav || p.id === o.ignorar || (p.dir && dot(p.dir, cand.dir) < 0.5)) continue;
      if (dist(p.P, cand.P) < C.entrePontos.valor - 1e-6 && Math.abs(p.y - h) < 0.15) return "colado no ponto " + p.id;
    }
    return null;
  }

  /* a face da parede do ambiente em volta do trecho: os trechos vizinhos da MESMA parede e do mesmo lado, emendados
     (o trecho se parte onde muda o ambiente do outro lado; a face do ambiente continua) */
  function faixaNaParede(a, tr) {
    var L = a.trechos.filter(function (x) { return x.paredeId === tr.paredeId && x.lado === tr.lado; }).sort(function (x, y) { return x.t0 - y.t0; });
    var t0 = tr.t0, t1 = tr.t1, mudou = true;
    while (mudou) { mudou = false; L.forEach(function (x) { if (x.t1 >= t0 - 0.03 && x.t0 < t0 - 1e-6) { t0 = x.t0; mudou = true; } if (x.t0 <= t1 + 0.03 && x.t1 > t1 + 1e-6) { t1 = x.t1; mudou = true; } }); }
    return { paredeId: tr.paredeId, lado: tr.lado, t0: t0, t1: t1, vizinho: tr.vizinho };
  }

  /* os lados do contorno SEM parede (a passagem do ambiente integrado): o lado que não tem candidato nenhum por perto */
  function passagens(a, cands) {
    var P = a.pts, out = [], acc = 0;
    for (var i = 0; i < P.length; i++) {
      var p = P[i], q = P[(i + 1) % P.length], l = dist(p, q), s0 = acc; acc += l; if (l < 0.3) continue;
      var m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      var k = Math.min(0.3, l / 3) / l, p2 = add(p, sub(q, p), k), q2 = add(q, sub(p, q), k);   /* o miolo do lado (o canto tem candidato da parede vizinha) */
      if (!a.trechos.length || !cands.some(function (c) { return distSeg(c.P, p2, q2) < 0.2; })) { var o = [p, q, m]; o.s0 = s0; o.s1 = s0 + l; out.push(o); }
    }
    return out;
  }
  /* o ponto do contorno não tem parede (nenhum trecho do ambiente passa por ele) */
  function semParede(a, m) {
    var E = EA();
    return !a.trechos.some(function (tr) {
      var w = null; arr(a._paredes).some(function (x) { if (x.id === tr.paredeId) { w = x; return true; } return false; });
      if (!w) return false;
      var u = E.eixoU(w.rotY), n = E.eixoN(w.rotY), q = sub(m, [w.cx, w.cz]), t = dot(q, u), s = dot(q, n);
      return t >= tr.t0 - 0.05 && t <= tr.t1 + 0.05 && Math.abs(s) <= w.espessura / 2 + 0.05;
    });
  }
  /* o maior trecho de perímetro COM PAREDE sem tomada: os lados abertos (passagem) não contam — lá não cabe tomada */
  function maiorTrecho(P, ss, abertos) {
    ss = ss.slice().sort(function (x, y) { return x - y; }); if (ss.length < 2) return 0;
    function aberto(a0, b0) { var t = 0; arr(abertos).forEach(function (o) { t += Math.max(0, Math.min(b0, o.s1) - Math.max(a0, o.s0)); }); return t; }
    var g = 0;
    for (var i = 0; i < ss.length; i++) {
      var d = i + 1 < ss.length ? (ss[i + 1] - ss[i]) - aberto(ss[i], ss[i + 1]) : (P - ss[i]) - aberto(ss[i], P) + ss[0] - aberto(0, ss[0]);
      g = Math.max(g, d);
    }
    return g;
  }

  /* o ponto que já existe SERVE ao aparelho? (revisão 21/10/2026) — aparelho de LIGAÇÃO DIRETA (chuveiro, forno, cooktop: NBR 5410
     9.5.2.3 e corrente acima de 20 A) só aceita a caixa sem dispositivo, nunca uma tomada; o de tomada aceita a caixa sem
     dispositivo ou a tomada de corrente ≥ a que ele pede (lavadora de 11,8 A não fica na tomada de 10 A).
     Antes, qualquer tomada a ≤ 1,50 m virava "o ponto do aparelho": a tomada 10 A perto do chuveiro de 6.000 W passava, o
     chuveiro ficava sem a caixa de ligação direta e o auditor não via nem o volume 2 nela. */
  /* ⚠ a CAIXA DE PASSAGEM (elecp-…, do eletroduto: a que o "Circuitos e quadro" põe e a que o Corrigir deixa no lugar de um ponto) não é
     ponto de aparelho (3ª revisão adversarial, 18/12/2026). Roteiro: uma lavadora posta perto dela adotava a elecp-elet-BX-cx — e, sem
     ela, a caixa de derivação do teto (elecp-d4, a 2,80 m) — como o "ponto" dela: o lançador não punha a tomada, o auditor não
     acusava a falta e os circuitos levavam o circuito da lavadora até a caixa de passagem. Esta régua é a única: o lançador, o
     auditor dos pontos, os circuitos e os aparelhos chamam serveTue. */
  function serveTue(Q, q) {
    if (!q) return false;
    if (/^elecp-/.test(String(q.id))) return false;
    var ehCaixa = q.peca != null && q.kind == null;
    if (Q.tom.ligacao === "direta") return ehCaixa;
    if (ehCaixa) return true;
    return num(q.corrente, 10) >= (Q.tom.tipoId === "t20" ? 20 : 10) - 1e-9;
  }

  /* ⚠ CHUVEIRO COM ÁGUA QUENTE NÃO É ELÉTRICO (25/12/2026): chega tubo de água quente no ponto do misturador, então quem aquece é o aquecedor
     (boiler, gás, solar). Roteiro do defeito: com "todo chuveiro é elétrico" ligado de fábrica, a casa de referência (boiler e dois chuveiros com
     misturador) saía do lançador com os dois marcados Eletrico = sim; a família perde o ponto de água quente, o tubo ficava solto na parede e o
     auditor do hidro acusava PONTA_SOLTA. Só o tubo LIGADO conta (10 cm do ponto): aquecedor no projeto, sozinho, não diz qual chuveiro ele serve. */
  function comAguaQuente(est, aval, f) {
    var BI = dep("BimInst", "./biminst.js"), T = arr(est && est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "agua_quente"; }), av = null;
    if (!T.length || !BI || !BI.conectoresDe) return false;
    try { av = typeof aval === "function" ? aval(f.famId, f.tipoId, f.inst || {}) : null; } catch (e) { av = null; }
    function perto(p, q) { return !!p && Math.abs(num(p.x, 0) - q.x) <= 0.1 && Math.abs(num(p.y, 0) - q.y) <= 0.1 && Math.abs(num(p.z, 0) - q.z) <= 0.1; }
    return arr(BI.conectoresDe(av, f)).some(function (q) { return q.sistema === "agua_quente" && T.some(function (t) { return perto(t.p1, q) || perto(t.p2, q); }); });
  }

  /* ---------------------------------------------------------------- AS LUMINÁRIAS NO CONTORNO
     ⚠ SALA EM L (29/12/2026, pedido #244). Roteiro do defeito: a grade saía no retângulo que envolve o cômodo e os pontos fora do contorno eram
     descartados — a sala integrada em L de 45 m² pedia 6 luminárias e recebia 4, todas na faixa de cima, com a perna de baixo no escuro. Quando
     a grade do retângulo não entrega as n, o contorno em esquadro é partido em retângulos nos cantos para dentro (de pé ou deitado), as n são
     repartidas pela área de cada um e fica a partição em que o ponto mais longe de uma luminária está mais perto. Contorno fora de esquadro:
     espalha por igual (cada luminária no centro da sua parte). Retângulo: a grade de sempre, no mesmo lugar.
     → [[x, z]…] */
  function gradeRet(r, n) {
    var Ls = r[1] - r[0], Lt = r[3] - r[2], pts = [], cols = Math.max(1, Math.round(Math.sqrt(n * Ls / Math.max(0.1, Lt)))), rows = Math.max(1, Math.ceil(n / cols));
    if (cols > n) cols = n;
    for (var ir = 0; ir < rows; ir++) { var nc = Math.min(cols, n - pts.length); for (var ic = 0; ic < nc; ic++) pts.push([r[0] + (ic + 0.5) * Ls / nc, r[2] + (ir + 0.5) * Lt / rows]); }
    return pts;
  }
  function posicoesLuz(a, n, dentro) {
    var Q = a.quadro, Ls = Q.s1 - Q.s0, Lt = Q.t1 - Q.t0, pts = [], k;
    function mundo(q) { return [Q.u[0] * q[0] + Q.v[0] * q[1], Q.u[1] * q[0] + Q.v[1] * q[1]]; }
    if (a.alongado) {
      var longoU = Ls >= Lt;
      for (k = 0; k < n; k++) { var f = (k + 0.5) / n; pts.push(longoU ? [Q.s0 + f * Ls, (Q.t0 + Q.t1) / 2] : [(Q.s0 + Q.s1) / 2, Q.t0 + f * Lt]); }
    } else {
      var cols = Math.max(1, Math.round(Math.sqrt(n * Ls / Math.max(0.1, Lt)))), rows = Math.max(1, Math.ceil(n / cols));
      for (var ir = 0; ir < rows; ir++) for (var ic = 0; ic < cols; ic++) if (pts.length < n) pts.push([Q.s0 + (ic + 0.5) * Ls / cols, Q.t0 + (ir + 0.5) * Lt / rows]);
    }
    var grade = pts.map(mundo).filter(function (p) { return dentro(p, a.pts); });
    if (grade.length >= n || n < 2) return grade;
    /* a malha de amostra do cômodo, para medir (o ponto mais longe de uma luminária) e para espalhar */
    var passo = Math.max(0.15, Math.sqrt(Math.max(1, num(a.area, 0))) / 30), AM = [];
    for (var s = Q.s0 + passo / 2; s < Q.s1; s += passo) for (var t = Q.t0 + passo / 2; t < Q.t1; t += passo) { var m = mundo([s, t]); if (dentro(m, a.pts)) AM.push([s, t, m]); }
    function pior(L) { return AM.reduce(function (mx, q) { return Math.max(mx, L.reduce(function (mn, p) { return Math.min(mn, dist(q[2], p)); }, Infinity)); }, 0); }
    var P = a.pts.map(function (p) { return [dot(p, Q.u), dot(p, Q.v)]; }), esq = P.every(function (p, i) { var q = P[(i + 1) % P.length]; return Math.abs(p[0] - q[0]) < 0.03 || Math.abs(p[1] - q[1]) < 0.03; });
    var cand = [];
    if (esq) [0, 1].forEach(function (ei) {
      /* faixas na direção ei (entre as cotas dos vértices), cada uma com os intervalos de dentro; faixas vizinhas de mesmo intervalo se juntam */
      function unicos(e) { return P.map(function (p) { return p[e]; }).sort(function (x, y) { return x - y; }).filter(function (v, i, L) { return !i || v - L[i - 1] > 0.03; }); }
      var A = unicos(ei), B = unicos(1 - ei), R = [];
      for (var i = 0; i + 1 < A.length; i++) {
        var ini = null, ca = (A[i] + A[i + 1]) / 2;
        for (var j = 0; j < B.length; j++) {
          var cb = j + 1 < B.length ? (B[j] + B[j + 1]) / 2 : null, dn = cb != null && dentro(mundo(ei ? [cb, ca] : [ca, cb]), a.pts);
          if (dn && ini == null) ini = B[j];
          if (!dn && ini != null) {
            var viz = null; R.forEach(function (r) { if (Math.abs(r[1] - A[i]) < 1e-6 && Math.abs(r[2] - ini) < 0.03 && Math.abs(r[3] - B[j]) < 0.03) viz = r; });
            if (viz) viz[1] = A[i + 1]; else R.push([A[i], A[i + 1], ini, B[j]]);
            ini = null;
          }
        }
      }
      var tot = R.reduce(function (x, r) { return x + (r[1] - r[0]) * (r[3] - r[2]); }, 0); if (!(tot > 0)) return;
      R.forEach(function (r) { r.q = n * (r[1] - r[0]) * (r[3] - r[2]) / tot; r.n = Math.floor(r.q + 1e-9); });
      var falta = n - R.reduce(function (x, r) { return x + r.n; }, 0);
      R.slice().sort(function (x, y) { return (y.q - y.n) - (x.q - x.n); }).slice(0, falta).forEach(function (r) { r.n++; });
      var L = []; R.forEach(function (r) { if (r.n) gradeRet(ei ? [r[2], r[3], r[0], r[1]] : r, r.n).forEach(function (q) { L.push(mundo(q)); }); });
      if (L.length === n && L.every(function (p) { return dentro(p, a.pts); })) cand.push(L);
    });
    if (!cand.length && AM.length >= n) {
      /* fora de esquadro: a 1ª no ponto mais perto do centro, as outras no mais longe das que já existem; e cada uma vai ao centro da sua parte */
      var E = [AM.slice().sort(function (x, y) { return dist(x[2], [a.cx, a.cz]) - dist(y[2], [a.cx, a.cz]); })[0][2]];
      while (E.length < n) { var lg = null, ld = -1; AM.forEach(function (q) { var d = E.reduce(function (mn, p) { return Math.min(mn, dist(q[2], p)); }, Infinity); if (d > ld) { ld = d; lg = q[2]; } }); E.push(lg); }
      for (var it = 0; it < 25; it++) {
        var soma = E.map(function () { return [0, 0, 0]; });
        AM.forEach(function (q) { var bi = 0, bd = Infinity; E.forEach(function (p, i) { var d = dist(q[2], p); if (d < bd) { bd = d; bi = i; } }); soma[bi][0] += q[2][0]; soma[bi][1] += q[2][1]; soma[bi][2]++; });
        E = soma.map(function (x, i) { var c = x[2] ? [x[0] / x[2], x[1] / x[2]] : E[i]; return dentro(c, a.pts) ? c : AM.slice().sort(function (y, z) { return dist(y[2], c) - dist(z[2], c); })[0][2]; });
      }
      cand.push(E);
    }
    if (!cand.length) return grade;
    var bom = cand.map(function (L) { return { L: L, d: pior(L) }; }).sort(function (x, y) { return x.d - y.d; })[0];
    /* as fileiras das duas partes com uma diferença pequena (até 0,45 m) ficam na mesma linha: no forro, 20 cm fora de alinhamento parece erro de execução */
    if (esq) [0, 1].forEach(function (e) {
      var LL = bom.L.map(function (p) { return [dot(p, Q.u), dot(p, Q.v)]; }), ord = LL.slice().sort(function (x, y) { return x[e] - y[e]; }), g = [];
      ord.forEach(function (p, i) { if (g.length && p[e] - g[g.length - 1][0][e] <= 0.45) g[g.length - 1].push(p); else g.push([p]); });
      g.forEach(function (x) { var v = x.reduce(function (m, p) { return m + p[e]; }, 0) / x.length; x.forEach(function (p) { p[e] = v; }); });
      var N = LL.map(mundo); if (N.every(function (p) { return dentro(p, a.pts); }) && pior(N) <= bom.d + 0.20) bom.L = N;
    });
    return bom.L;
  }

  /* ---------------------------------------------------------------- GERAR */
  function gerar(o) {
    o = o || {};
    var R = RG(), E = EA(), ESQ = ER(), est = o.estado, aval = o.avaliarFam, C = R.criterios(o.criterios), L = leitura(est, aval), dentro = E.dentro;
    var TRc = dep("EleTracado", "./eletracado.js"), TTr = TRc && TRc.tetos && est ? TRc.tetos(est) : null, semTetoLum = {};   /* o teto real (a luminária no teto) */
    C.mobiliario = !(o.criterios && (o.criterios.mobiliario === false || o.criterios.mobiliario === 0));   /* eletrica-v2 L3: lançar também pelo mobiliário (de fábrica: sim) */
    var ops = [], itens = [], avisos = [], pend = [], porAmb = [], usados = {}, novos = [];
    var luzExt = !(o.criterios && (o.criterios.luzExterna === false || o.criterios.luzExterna === 0)), extFeita = {};   /* iluminação externa (padrão RA) */
    var luzSanca = !(o.criterios && (o.criterios.fitaSanca === false || o.criterios.fitaSanca === 0)), sancaFeita = {};   /* fita de LED nas sancas (padrão RA) */
    /* ⚠ OPÇÃO "todo chuveiro do projeto é elétrico" (pedido do Rogério, 18/12/2026: "opção de lançar pontos de chuveiro"): o chuveiro do Hidro
       com Elétrico = não (ou o ra-chuveiro que não diz) ganha Eletrico = sim NA INSTÂNCIA, no mesmo lote, e o ponto sai pela régua do chuveiro
       elétrico. Gravar no modelo (e não só lançar o ponto) é o que mantém o "Circuitos e quadro", o auditor e o memorial lendo a MESMA carga:
       um ponto de chuveiro sem aparelho elétrico por trás sai do quadro com 0 W. */
    /* ⚠ LIGADA DE FÁBRICA (pedido do Rogério, 21/12/2026: "quando a gente estiver fazendo traçado automático da parte elétrica, ele pegar o
       chuveiro… dimensionar ali, pegar e já ligar"): antes só valia com a caixa marcada, e o chuveiro ficava sem ponto e fora do quadro.
       Agora só fica de fora quem desmarcar (chuveiro a gás ou solar): critérios.chuveiroTodos === false. O dimensionamento (circuito próprio,
       disjuntor, seção, DR) é o do js/elecircuitos.js — o mesmo de todo chuveiro elétrico (tools/test-ele-circuitos.js [2]). */
    if (!(o.criterios && (o.criterios.chuveiroTodos === false || o.criterios.chuveiroTodos === 0))) {
      var defCh = R.APARELHOS.filter(function (d) { return d.id === "chuveiro_220"; })[0], jaAp = {};
      L.aparelhos.forEach(function (q) { jaAp[q.id] = 1; });
      var comAq = [];
      L.chuveiros.forEach(function (ch) {
        if (jaAp[ch.id] || !defCh) return;
        if (comAguaQuente(est, aval, ch.f)) { comAq.push(ch.id); return; }
        ops.push({ op: "instancia", id: ch.id, inst: { Eletrico: true } });
        var pc = [num(ch.f.x, 0), num(ch.f.z, 0)];
        L.aparelhos.push({ chave: ch.id, id: ch.id, def: defCh, irmaos: 1, f: ch.f, va: {}, p: pc, dir: ch.dir, pav: ch.pav, amb: L.ambDe(add(pc, ch.dir, 0.3), ch.pav) || L.ambDe(pc, ch.pav), pts: null, porOpcao: true });
      });
      if (comAq.length) avisos.push((comAq.length > 1 ? comAq.length + " chuveiros recebem" : "O chuveiro " + comAq[0] + " recebe") + " água quente do aquecedor: não " + (comAq.length > 1 ? "viraram elétricos nem ganharam" : "virou elétrico nem ganhou") + " ponto de 220 V" + (comAq.length > 1 ? " (" + comAq.join(", ") + ")" : "") + ".");
      L.chuveirosIndef = L.chuveirosIndef.filter(function (q) { return !L.aparelhos.some(function (ap) { return ap.id === q.id; }); });
      /* o box sem chuveiro modelado: o ponto precisa do chuveiro (a posição do ponto d'água manda) */
      L.boxes.forEach(function (bx) {
        if (L.chuveiros.some(function (ch) { return ch.pav === bx.pav && dentro(ch.p, bx.pts); })) return;
        var c0 = bx.pts.reduce(function (m, q) { return [m[0] + q[0] / bx.pts.length, m[1] + q[1] / bx.pts.length]; }, [0, 0]), aB = L.ambDe(c0, bx.pav);
        pend.push({ ambiente: aB, texto: "box " + bx.id + " sem chuveiro modelado: coloque o chuveiro do Hidro no box (com a opção \"todo chuveiro é elétrico\" ligada, o ponto sai sozinho na próxima rodada)." });
      });
    }
    arr(est && est.familias).forEach(function (f) { if (f) usados[String(f.id)] = 1; });
    arr(est && est.caixas).forEach(function (c) { if (c) usados[String(c.id)] = 1; });
    arr(est && est.instalacoes && est.instalacoes.pecas).forEach(function (k) { if (k) usados[String(k.id)] = 1; });
    arr(est && est.instalacoes && est.instalacoes.trechos).forEach(function (k) { if (k) usados[String(k.id)] = 1; });
    function novoId(pref) { var k = 1, id = pref; while (usados[id] || usados[id + "-cx"]) id = pref + "-" + (++k); usados[id] = 1; usados[id + "-cx"] = 1; return id; }
    if (!L.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes (Arquitetura › Ambiente) e rode de novo.", ops: [], itens: [], avisos: [], pendencias: [], porAmbiente: [], criterios: C };
    var sel = o.ambientes ? o.ambientes.map(String) : null, alvo = L.ambientes.filter(function (a) { return !sel || sel.indexOf(String(a.id)) >= 0; });
    if (!alvo.length) return { ok: false, motivo: "Selecione um ambiente (ou use \"todos\").", ops: [], itens: [], avisos: [], pendencias: [], porAmbiente: [], criterios: C };
    var porId = {}; L.ambientes.forEach(function (a) { porId[a.id] = a; });

    /* põe o PONTO: família + caixa (ou só a caixa: ligação direta) */
    function lancar(kind, pref, a, cand, h, tipoId, extra) {
      var id = novoId(pref), base = a.base, pt = add(cand.P, cand.dir, 0.005), cx = add(cand.P, cand.dir, -0.025);
      var origem = extra && extra.origem ? extra.origem : null;   /* eletrica-v2 L3: cada ponto diz DE ONDE veio (rastreabilidade) */
      var inst0 = origem ? { Altura_montagem: r4(h), Origem: origem } : { Altura_montagem: r4(h) };
      if (extra && extra.inst) Object.keys(extra.inst).forEach(function (k) { inst0[k] = extra.inst[k]; });
      /* (extra.famId: a luminária de PAREDE da iluminação externa — arandela/refletor — nasce pela mesma régua: família + caixa 4×2 atrás) */
      if (kind !== "direta") ops.push({ op: "familia", id: id, famId: extra && extra.famId ? extra.famId : (kind === "tomada" ? "ra-tomada" : "ra-interruptor"), tipoId: tipoId, x: r4(pt[0]), y: r4(base), z: r4(pt[1]), rotY: cand.rotY, inst: inst0 });
      ops.push({ op: "peca", id: kind === "direta" ? id : id + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: r4(cx[0]), y: r4(base + h), z: r4(cx[1]), rotY: cand.rotY, alturaPiso: r4(h) });
      novos.push({ id: id, P: cand.P, y: h, pav: a.pav, kind: kind, t: cand.t, parede: cand.w.id, dir: cand.dir });
      var it = { id: id, tipo: kind, ambiente: a.id, ambienteNome: a.nome, tipoId: tipoId || null, altura: r4(h), parede: cand.w.id, caixa: kind === "direta" ? id : id + "-cx", regras: [] };
      Object.keys(extra || {}).forEach(function (k) { if (k !== "inst") it[k] = extra[k]; });
      itens.push(it);
      return it;
    }
    function rotAltura(h) { return Math.abs(h - C.alturaBaixa.valor) < 0.06 ? "baixa " + f2(h) + " m (" + R.rotuloNivel(C.alturaBaixa.nivel) + ")" : Math.abs(h - C.alturaAlta.valor) < 0.06 ? "alta " + f2(h) + " m (" + R.rotuloNivel(C.alturaAlta.nivel) + ")" : f2(h) + " m"; }

    /* os pontos existentes por ambiente */
    function pontosDe(a, kind) { return L.pontos.filter(function (p) { return p.amb === a.id && p.kind === kind; }); }
    function caixasSoltasDe(a) { return L.caixas.filter(function (c) { return c.amb === a.id && !c.dono; }); }

    alvo.forEach(function (a) {
      var cls = a.cls, g = cls.grupo, cands = candidatos(L, est, aval, a, C).map(function (c) { c.pav = a.pav; return c; });
      var res = { ambiente: a.id, nome: a.nome, grupo: g, grupoRotulo: cls.grupoRotulo, area: r4(a.area), perimetro: a.perimetro, luz: {}, tug: {}, tue: [], interruptores: {} };
      if (cls.porPecas) avisos.push("\"" + a.nome + "\": tem " + a.usoPecas + " em " + f2(a.area) + " m² — tratei como " + cls.rotulo.toLowerCase() + " (tomada a " + f2(C.alturaTugBanheiro.valor) + " m junto do lavatório, DR no circuito), e não pelo nome. Renomeie o ambiente para o nome sair certo nas folhas.");
      if (a.banhoIntegrado) avisos.push("\"" + a.nome + "\": tem " + a.usoPecas + " no mesmo ambiente do quarto (" + f2(a.area) + " m²) — as tomadas seguem a regra do quarto, longe do box e do lavatório, e os circuitos daqui levam DR (" + "NBR 5410 5.1.3.2.2 a). Se o banho é fechado, separe-o num ambiente próprio.");
      if (!cls.casou) avisos.push("\"" + a.nome + "\": nome sem tipo conhecido — usei a regra dos \"demais cômodos\". Nomeie o ambiente (Sala, Quarto, Cozinha, Banheiro…).");
      var semTorneira = false;   /* (o interruptor do lavabo apertado: ver a 2ª volta dos interruptores) */
      function livre(c, h, op) { return verificar(L, C, c, h, { exceto: op && op.exceto, semBox: op && op.semBox, novos: novos, semTorneira: semTorneira }); }

      /* ---------- TUE: os aparelhos do ambiente */
      var usadosTue = {};
      L.aparelhos.filter(function (ap) { return ap.amb === a.id; }).forEach(function (ap) {
        /* a PLACA do aparelho manda (R.comPlaca: a mesma régua do "Circuitos e quadro") */
        var d = R.comPlaca ? R.comPlaca(ap.def, ap.f && ap.f.inst, ap.va, ap.irmaos) : ap.def, btu = num(ap.f.inst && ap.f.inst.Capacidade_BTUh, num(ap.va.Capacidade_BTUh, 0)), Q = R.tueDe(d, btu, C), potW = Q.potW, pAr = Q.pAr;
        var tom = Q.tom, pref = "elee-" + ap.chave, dMax = C.distTue.valor;
        /* o ponto do próprio lançador (o id dele) também precisa estar a ≤ 1,50 m: aparelho movido para longe ganha ponto novo
           (revisão 21/10/2026 — antes o ponto velho, do outro lado da cozinha, "servia" para sempre: 4.2.1.2.3 d) */
        var perto = function (q) { return (q.id === pref || !q.auto) && dist(q.p, ap.p) <= dMax + 1e-6; };
        L.pontos.concat(L.caixas).filter(function (q) { return q.id === pref && dist(q.p, ap.p) > dMax + 1e-6; }).slice(0, 1).forEach(function (q) {
          avisos.push("\"" + a.nome + "\": o ponto " + q.id + " ficou a " + f2(dist(q.p, ap.p)) + " m de " + d.rotulo + " (o aparelho foi movido?) — lancei outro junto dele; apague o " + q.id + " se não for usado.");
        });
        var feito = L.pontos.filter(function (p) { return p.kind === "tomada" && p.pav === ap.pav && !usadosTue[p.id] && perto(p) && serveTue(Q, p); })[0] ||
                    L.caixas.filter(function (c) { return !c.dono && c.pav === ap.pav && !usadosTue[c.id] && perto(c) && serveTue(Q, c); })[0];
        var item = { aparelho: ap.id, nome: d.rotulo, potencia_W: potW, tensao_V: d.tensao, ligacao: tom.ligacao };
        res.tue.push(item);
        if (feito) { usadosTue[feito.id] = 1; item.existente = feito.id; return; }
        L.pontos.filter(function (p) { return p.kind === "tomada" && p.pav === ap.pav && !usadosTue[p.id] && perto(p) && !serveTue(Q, p); }).slice(0, 1).forEach(function (p) {
          avisos.push("\"" + a.nome + "\": a tomada " + p.id + " (" + num(p.corrente, 10) + " A) junto de " + d.rotulo + " não serve a ele (" + (tom.ligacao === "direta" ? "ligação direta, sem tomada" : "tomada de " + (tom.tipoId === "t20" ? "20" : "10") + " A") + "): lancei o ponto certo; a " + p.id + " ficou como tomada de uso geral.");
        });
        if (d.semParede) { pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": " + d.rotulo + " (" + ap.id + ") fica no meio do ambiente — o ponto vem pelo piso: lance à mão." }); return; }
        var h = R.alturaDe(d.altura, C), op = { exceto: ap.id, semBox: !!d.noVolume };   /* a caixa do próprio aparelho do volume pode (9.1.4.2.4) */
        var lista = cands.filter(function (c) { return dist(c.P, ap.p) <= dMax + 1e-6; }).sort(function (x, y) { return dist(x.P, ap.p) - dist(y.P, ap.p); });
        var esc = null, motivo = null;
        for (var i = 0; i < lista.length && !esc; i++) { var mv = livre(lista[i], h, op); if (!mv) esc = lista[i]; else if (!motivo) motivo = mv; }
        if (!esc) { pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": não achei parede livre a ≤ " + f2(dMax) + " m de " + d.rotulo + " (" + ap.id + ")" + (motivo ? " — " + motivo : "") + ". Lance o ponto à mão." }); return; }
        /* revisão A3 (07/11/2026): o ponto velho do aparelho movido (o id elee-<chave> ou o Lig = apar-<id>) sai e o novo nasce com o MESMO id (antes nascia "elee-GEL-2" e o velho sobrava) */
        var velhos = {}; velhos[pref] = 1; velhos[pref + "-cx"] = 1;
        arr(est && est.familias).forEach(function (f) { if (f && ((f.inst && String(f.inst.Lig) === "apar-" + ap.id) || String(f.lig) === "apar-" + ap.id)) velhos[String(f.id)] = 1; });
        arr(est && est.instalacoes && est.instalacoes.pecas).forEach(function (k) { if (k && String(k.lig) === "apar-" + ap.id) velhos[String(k.id)] = 1; });
        Object.keys(velhos).forEach(function (vid) {
          var vp = L.pontos.concat(L.caixas).filter(function (q) { return q.id === vid; })[0];
          if (!vp || !usados[vid] || dist(vp.p, ap.p) <= dMax + 1e-6) return;
          ops.push({ op: "apagar", id: vid }); usados[vid] = 0;
        });
        var it = lancar(tom.ligacao === "direta" ? "direta" : "tomada", pref, a, esc, h, tom.tipoId, { aparelho: ap.id, uso: "TUE", aparelhoNome: d.rotulo, origem: "aparelho " + d.rotulo.toLowerCase() });
        usadosTue[it.id] = 1; item.lancado = it.id;
        it.regras.push((Q.exclusivo ? "circuito independente do aparelho (acima de 10 A — " + R.citar(C.correnteExclusivo) + ")" : "ponto dedicado ao aparelho (" + R.rotuloNivel("C") + "; até 10 A a 9.5.3.1 não exige circuito independente)") + (tom.corrente ? "; I ≈ " + f2(tom.corrente) + " A" : ""));
        it.regras.push(potW && d.placa && d.placa.potW ? "potência " + potW + " W em " + d.tensao + " V: a PLACA informada no parâmetro Potencia_W do aparelho" : potW ? "potência típica " + potW + " W em " + d.tensao + " V (" + R.FONTES.CEMIG + ", " + d.cemig + (pAr ? ", " + pAr.btuTabela + " BTU/h" : "") + " — " + R.rotuloNivel("A") + "; a placa do aparelho manda)" : "potência: a da placa do aparelho (pendente)");
        if (ap.porOpcao) it.regras.push("chuveiro marcado como elétrico pela opção \"todo chuveiro do projeto é elétrico\" (Critérios dos pontos elétricos) — " + R.rotuloNivel("C"));
        it.regras.push(tom.ligacao === "direta" ? "ligação direta (sem tomada" + (/^(chuveiro|boiler|aquecedor)/.test(d.id) ? ": aquecedor elétrico de água, NBR 5410 9.5.2.3 — " + R.rotuloNivel("N") : "") + "): caixa 4×2 " + rotAltura(h) : "tomada 2P+T " + (tom.tipoId === "t20" ? "20" : "10") + " A, " + rotAltura(h) + " (corte 10/20 A: " + R.rotuloNivel(C.correnteT20.nivel) + ")");
        it.regras.push("a ≤ " + f2(dMax) + " m do aparelho (" + R.citar(C.distTue) + "); potência atribuída = a nominal do aparelho (NBR 5410 4.2.1.2.3 c — " + R.rotuloNivel("N") + ")");
        if (d.confirmar) pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": " + d.confirmar + " (" + it.id + ")." });
        if (!potW) pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": " + d.rotulo + " (" + ap.id + ") sem potência conhecida — informe a da placa." + (d.potW === "btu" ? " (Capacidade em BTU/h não informada: rode o dimensionamento da climatização.)" : "") });
      });
      L.chuveirosIndef.filter(function (ch) { return ch.amb === a.id; }).forEach(function (ch) {
        pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": o chuveiro " + ch.id + " não diz se é elétrico. Use o chuveiro do Hidro com \"Elétrico\" = sim (o ponto sai sozinho) ou lance o ponto à mão." });
      });

      /* ---------- TUG */
      var exist = pontosDe(a, "tomada").filter(function (p) { return !usadosTue[p.id] && !/^elee-/.test(p.id); });
      var nExig = R.nTug(g, a.area, a.perimetro, C), regra = R.regraTug(g, C), falta = Math.max(0, nExig - exist.length), escolhidos = [];
      res.tug = { exigido: nExig, existente: exist.length, lancado: 0, regra: regra.item, va: R.vaTug(g, Math.max(nExig, exist.length), C) };
      function alturaTug(c) {
        if (g !== "cozinha_servico" && g !== "banheiro") return { h: C.alturaBaixa.valor };
        var pin = add(c.P, c.dir, 0.08), bc = L.bancadas.filter(function (b) { return b.pav === a.pav && b.topo <= 1.05 && dentro(pin, b.pts); })[0];
        if (bc) return { h: r4(clamp(bc.topo + C.sobreBancada.valor, 1.10, C.alturaMedia.valor)), bancada: bc.id };
        /* cozinha com a cuba do Hidro sem a bancada desenhada (18/12/2026): a bancada é a da pia — tampo no padrão de 0,90 m. Antes o lançador
           só via bancada modelada e o auditor via a pia: ELE_TUG_BANCADA em erro com o "Corrigir" sem nada a lançar (casa térrea real, área gourmet). */
        if (g === "cozinha_servico") {
          var pz = L.pias.filter(function (pp) { return pp.pav === a.pav && pp.semBancada && dentro(pp.p, a.pts) && dist(c.P, pp.p) <= 2.0; })[0];
          if (pz) return { h: r4(clamp(0.9 + C.sobreBancada.valor, 1.10, C.alturaMedia.valor)), bancada: "pia " + pz.id };
        }
        /* banheiro: a tomada do lavatório fica na altura de bancada (faixa 1,10–1,30 da pesquisa), mesmo ao lado dele */
        if (g === "banheiro") return { h: C.alturaTugBanheiro.valor, lavatorio: true };
        return { h: C.alturaBaixa.valor };
      }
      var livres = [];
      cands.forEach(function (c) { var ah = alturaTug(c); if (!livre(c, ah.h)) livres.push({ c: c, h: ah.h, bancada: ah.bancada || null, lavatorio: !!ah.lavatorio }); });
      function tomarTug(x, uso, extra) {
        var it = lancar("tomada", "elet-" + a.id, a, x.c, x.h, "t10", { uso: "TUG", origem: (extra && extra.origem) || (x.bancada ? (g === "banheiro" ? "bancada do lavatório 9.5.2.2.1 a)" : "bancada da pia 9.5.2.2.1 b)") : x.lavatorio ? "lavatório 9.1.4.3" : "perímetro " + R.citar(regra).split(" — ")[0].replace("NBR 5410 ", "")) });
        escolhidos.push({ s: x.c.s, id: it.id }); res.tug.lancado++;
        it.regras.push("tomadas do ambiente (" + cls.grupoRotulo + "): mínimo " + nExig + " — " + R.citar(regra));
        it.regras.push(uso + "; " + (x.bancada || x.lavatorio ? (x.bancada ? "sobre a bancada, " : "na altura do lavatório, ") + f2(x.h) + " m (" + R.rotuloNivel(C.sobreBancada.nivel) + "; orçada como média — " + R.rotuloNivel("A") + ")" : rotAltura(x.h)));
        Object.keys(extra || {}).forEach(function (k) { it[k] = extra[k]; });
        livres = livres.filter(function (y) { return !verificarNovo(y); });
        function verificarNovo(y) { return y.c.w.id === x.c.w.id && Math.abs(y.c.t - x.c.t) < C.entrePontos.valor - 1e-6; }
        return it;
      }
      /* ---------- MOBILIÁRIO (eletrica-v2 L3): o móvel pede a tomada dele — cama, rack/painel de TV, sofá, escrivaninha. Contam no mínimo do
         ambiente; ambiente sem o móvel não pede nada (vale o perímetro). Ver js/elemobiliario.js e dados-fonte/eletrica/padrao-ambientes.json. */
      res.mobiliario = []; var movelPos = [];
      if (C.mobiliario && EM()) {
        var pm = EM().pedidos({ estado: est, aval: aval, L: L, a: a, dentro: dentro });
        pm.avisos.forEach(function (t) { avisos.push(t); });
        pm.pendencias.forEach(function (q) { pend.push(q); });
        pm.pedidos.forEach(function (pd) {
          var ja = exist.concat(novos.filter(function (n0) { return n0.kind === "tomada"; }).map(function (n0) { return { id: n0.id, p: n0.P, h: n0.y }; }))
            .filter(function (p) { return p.p && Math.abs(num(p.h, -9) - pd.h) <= 0.25 && pd.ancoras.some(function (an) { return dist(p.p, an) <= pd.alcance + 1e-6; }); })[0];
          if (ja) { res.mobiliario.push({ movel: pd.movel, origem: pd.origem, existente: ja.id }); return; }
          var esc0 = null, mot0 = null;
          pd.ancoras.forEach(function (an) {
            if (esc0) return;
            cands.filter(function (c) { return dist(c.P, an) <= pd.alcance + 1e-6; }).sort(function (x, y) { return dist(x.P, an) - dist(y.P, an); }).forEach(function (c) {
              if (esc0) return;
              var mv = livre(c, pd.h); if (!mv) esc0 = c; else if (!mot0) mot0 = mv;
            });
          });
          if (!esc0) { pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": não coube a tomada \"" + pd.origem + "\" a " + f2(pd.h) + " m" + (mot0 ? " — " + mot0 : " — sem parede perto") + ". Lance à mão." }); return; }
          var itM = tomarTug({ c: esc0, h: pd.h }, pd.texto, { origem: pd.origem.replace(/ \([^)]*\)$/, "") });
          itM.regras.push("pedida pelo móvel " + pd.movel + " (" + R.rotuloNivel(pd.nivel) + ")");
          res.mobiliario.push({ movel: pd.movel, origem: pd.origem, lancado: itM.id });
          /* M1 (revisão 07/11/2026): pontos do mesmo móvel a < 1 m um do outro (rack: 2 tomadas a 0,6 m) contam como UM para o mínimo do ambiente */
          if (!movelPos.some(function (q) { return dist(q, esc0.P) < 1.0; })) falta = Math.max(0, falta - 1);
          movelPos.push(esc0.P);
        });
      }
      /* cozinha: ≥ 2 acima da bancada da pia, longe do ponto d'água */
      if (g === "cozinha_servico" && a.tipo.id !== "area_servico") {
        var pias = L.pias.filter(function (pp) { return pp.pav === a.pav && dentro(pp.p, a.pts); });
        if (pias.length) {
          var pia = pias[0], sobre = exist.filter(function (p) { return p.h >= 1.0 && dist(p.p, pia.p) <= 2.0; }).length;
          var precisa = Math.max(0, C.tugMinBancadaPia.valor - sobre);
          res.tug.bancadaPia = { exigido: C.tugMinBancadaPia.valor, existente: sobre };
          for (var kb = 0; kb < precisa; kb++) {
            var op2 = livres.filter(function (x) { return x.bancada && dist(x.c.P, pia.p) >= C.afastAgua.valor - 1e-6 && dist(x.c.P, pia.p) <= 2.0; }).sort(function (x, y) { return dist(x.c.P, pia.p) - dist(y.c.P, pia.p); })[0];
            if (!op2) { pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": não coube a " + (kb + 1) + "ª tomada acima da bancada da pia (≥ " + f2(C.afastAgua.valor) + " m da torneira, sem janela) — " + R.citar(C.tugMinBancadaPia) + "." }); break; }
            var itB = tomarTug(op2, "acima da bancada da pia (mínimo " + C.tugMinBancadaPia.valor + " — " + R.citar(C.tugMinBancadaPia) + "), a " + f2(dist(op2.c.P, pia.p)) + " m da torneira (≥ " + f2(C.afastAgua.valor) + ", " + R.rotuloNivel(C.afastAgua.nivel) + ")" + (pia.estimada ? " — torneira no centro da cuba do desenho da bancada" : ""), { bancadaPia: true });
            falta = Math.max(0, falta - 1); void itB;
          }
        } else pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": sem bancada da pia modelada — as " + C.tugMinBancadaPia.valor + " tomadas acima dela (" + R.citar(C.tugMinBancadaPia) + ") ficam para quando a bancada for lançada (rode de novo)." });
      }
      /* banheiro: junto ao lavatório */
      if (g === "banheiro" && falta > 0) {
        /* (todos os lavatórios do ambiente — antes só o 1º: com dois, a tomada saía atrás da torneira do outro; a distância mínima da torneira está na régua de posição, verificar) */
        var lavs = L.lavatorios.filter(function (lv) { return lv.pav === a.pav && dentro(lv.p, a.pts); }), dLav = function (P0) { return lavs.reduce(function (m0, lv) { return lv.torneiras.reduce(function (m1, q0) { return Math.min(m1, dist(P0, q0)); }, m0); }, Infinity); };
        if (lavs.length) {
          var opL = livres.filter(function (x) { return dLav(x.c.P) <= C.distLavatorio.valor + 1e-6; }).sort(function (x, y) { return dLav(x.c.P) - dLav(y.c.P); })[0];
          if (opL) { var itL = tomarTug(opL, "próximo ao lavatório (" + R.citar(C.tugBanheiro) + "); fora dos volumes 0, 1 e 2 — ≥ " + f2(C.afastBox.valor) + " m do box/volume 1 (" + R.citar(C.afastBox) + ")"); itL.regras.push("no volume 3 a tomada pede DR ≤ 30 mA (NBR 5410 9.1.4.3.2 c) — entra com os circuitos"); falta--; }
          else pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": não coube a tomada junto ao lavatório (≥ " + f2(C.afastBox.valor) + " m do box, fora de vão). Lance à mão." });
        } else avisos.push("\"" + a.nome + "\": sem lavatório modelado — a tomada foi para a parede livre" + (L.boxes.some(function (b) { return b.pav === a.pav && b.amb === a.id; }) ? " mais longe do box" : "") + " (a norma pede junto ao lavatório: lance o lavatório e reveja).");
      }
      /* o resto: tão uniforme quanto possível pelo perímetro */
      var P = a.perimetro || 1, abertosA = a.aberto ? passagens(a, cands) : [];
      function dCirc(s1, s2) { var d = Math.abs(s1 - s2) % P; return Math.min(d, P - d); }
      var fixosS = exist.map(function (p) { return perimetroDe(a.pts, p.p); }).concat(escolhidos.map(function (e) { return e.s; }));
      /* sem ponto nenhum ainda: a grade de n posições iguais pelo perímetro, girada até cair nas paredes livres (a que deixa o
         maior trecho vazio MENOR); com pontos que já existem, uma a uma, a mais longe das outras */
      if (!fixosS.length && falta >= 2 && livres.length >= falta) {
        var melhorG = null, passoG = P / falta, nOff = Math.min(60, livres.length);
        for (var io = 0; io < nOff; io++) {
          var s0 = livres[Math.floor(io * livres.length / nOff)].c.s, usadosG = [], okG = true;
          for (var kg = 0; kg < falta && okG; kg++) {
            var alvoS = (s0 + kg * passoG) % P, bestG = null;
            livres.forEach(function (x, ix) { if (usadosG.indexOf(ix) >= 0) return; if (usadosG.some(function (j) { return livres[j].c.w.id === x.c.w.id && Math.abs(livres[j].c.t - x.c.t) < C.entrePontos.valor; })) return; var d = dCirc(x.c.s, alvoS); if (!bestG || d < bestG.d) bestG = { ix: ix, d: d }; });
            if (bestG) usadosG.push(bestG.ix); else okG = false;
          }
          if (!okG) continue;
          var gapG = maiorTrecho(P, usadosG.map(function (j) { return livres[j].c.s; }), abertosA);
          if (!melhorG || gapG < melhorG.gap - 1e-9) melhorG = { gap: gapG, ix: usadosG.slice() };
        }
        if (melhorG) {
          var escG = melhorG.ix.map(function (j) { return livres[j]; });
          escG.forEach(function (x) { tomarTug(x, "distribuída pelo perímetro em passos iguais (\"tão uniformemente quanto possível\" — " + R.citar(C.tugPerimSalaDorm) + ")"); fixosS.push(x.c.s); falta--; });
        }
      }
      while (falta > 0) {
        if (!livres.length) { pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": faltam " + falta + " tomada(s) (" + R.citar(regra) + ") e não há trecho livre de parede (vãos, móveis, box ou porta). Lance à mão ou reveja o layout." }); break; }
        var melhor = null;
        livres.forEach(function (x) {
          var sc;
          if (fixosS.length) { sc = Infinity; fixosS.forEach(function (s) { sc = Math.min(sc, dCirc(x.c.s, s)); }); }
          else if (g === "banheiro") { sc = 0; L.boxes.forEach(function (b) { if (b.pav === a.pav) sc += distPol(x.c.P, b.pts, dentro); }); }
          else sc = (x.c.tr.t1 - x.c.tr.t0) * 10 - Math.abs(x.c.t - (x.c.tr.t0 + x.c.tr.t1) / 2);   /* a primeira: o meio da parede mais comprida */
          if (!melhor || sc > melhor.sc + 1e-9) melhor = { x: x, sc: sc };
        });
        var itU = tomarTug(melhor.x, "distribuída pelo perímetro, o mais longe possível das outras (\"tão uniformemente quanto possível\" — " + R.citar(C.tugPerimSalaDorm) + ")");
        fixosS.push(melhor.x.c.s); falta--; void itU;
      }
      /* M1: depois dos pontos do móvel e do mínimo, nenhum trecho do perímetro de sala/dormitório fica com mais de 5 m (descontados os vãos abertos) sem tomada: completa com TUG do perímetro */
      if (g === "sala_dormitorio" && fixosS.length) for (var ig = 0; ig < 12; ig++) {
        var soG = fixosS.slice().sort(function (x, y) { return x - y; }), gapM = null;
        soG.forEach(function (s1, ix) {
          var s2 = ix + 1 < soG.length ? soG[ix + 1] : soG[0] + P, ab = 0;
          abertosA.forEach(function (o) { [0, P].forEach(function (off) { ab += Math.max(0, Math.min(s2, o.s1 + off) - Math.max(s1, o.s0 + off)); }); });
          var dG = s2 - s1 - ab; if (dG > C.tugPerimSalaDorm.valor + 1e-6 && (!gapM || dG > gapM.d)) gapM = { s1: s1, d: s2 - s1, mid: (s1 + (s2 - s1) / 2) % P };
        });
        if (!gapM) break;
        var cgM = livres.filter(function (x) { var d1 = (x.c.s - gapM.s1 + P) % P; return d1 > 0.5 && d1 < gapM.d - 0.5; }).sort(function (x, y) { return dCirc(x.c.s, gapM.mid) - dCirc(y.c.s, gapM.mid); })[0];
        if (!cgM) break;
        tomarTug(cgM, "completa o trecho do perímetro com mais de " + f2(C.tugPerimSalaDorm.valor) + " m sem tomada (\"tão uniformemente quanto possível\" — " + R.citar(C.tugPerimSalaDorm) + ")"); fixosS.push(cgM.c.s);
      }
      /* o maior trecho sem tomada (alerta, critério RA) */
      var ss = exist.map(function (p) { return perimetroDe(a.pts, p.p); }).concat(escolhidos.map(function (e) { return e.s; })).sort(function (x, y) { return x - y; });
      if (ss.length >= 2 && (g === "sala_dormitorio")) res.tug.maiorTrecho = r4(maiorTrecho(P, ss, abertosA));

      /* ---------- ILUMINAÇÃO */
      var luzEx = pontosDe(a, "luminaria"), nLuz = R.nLuminarias(a.area, a.alongado, a.comprimento, C), va = R.vaIluminacao(a.area, C);
      res.luz = { exigidoNorma: C.luzMinimo.valor, sugeridoRA: nLuz, existente: luzEx.length, lancado: 0, vaMinimo: va };
      /* ⚠ ÁREA EXTERNA ABERTA (padrão RA, 18/12/2026): quintal, jardim, piscina, calçada, área externa — ou o ambiente "descoberto" — SEM teto no
         modelo por cima não leva plafon: o plafon ficava boiando no pé-direito, sem laje nem telhado para segurar ("sem forro, laje nem telhado…").
         Leva REFLETOR LED na parede que delimita a área, virado para ela, espalhado pelo contorno. Só quando o modelo TEM teto em algum lugar
         (TTr.sup): a casa ainda sem laje nem telhado modelados não vira "tudo área externa". */
      var nomeN = String(a.nome || "").toLowerCase().normalize ? String(a.nome || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : String(a.nome || "").toLowerCase();
      var cEnt = dentro([a.cx, a.cz], a.pts) ? [a.cx, a.cz] : null;
      var abertoExt = luzExt && !luzEx.length && TTr && arr(TTr.sup).length && (g === "externa" || /descobert/.test(nomeN)) && !(cEnt && TTr.emAmb(cEnt[0], cEnt[1], num(a.base, 0), a));
      if (abertoExt) {
        var nR = Math.max(1, Math.ceil(num(a.area, 0) / C.luzExtAreaPorPonto.valor - 1e-9)), hR = C.alturaRefletor.valor, escR = [];
        var livresR = cands.filter(function (c) { return !livre(c, hR); });
        for (var kr = 0; kr < nR; kr++) {
          var alvoS = (kr + 0.5) * P / nR;
          var cR = livresR.filter(function (c) { return escR.every(function (q) { return dist(q.P, c.P) >= 2.0; }); }).sort(function (x, y) { return dCirc(x.s, alvoS) - dCirc(y.s, alvoS); })[0];
          if (cR) escR.push(cR);
        }
        escR.forEach(function (cR) {
          var itR = lancar("luminaria", "elel-" + a.id, a, cR, hR, "w50", { famId: "ele-lum-refletor", externa: true, origem: "iluminação externa (padrão RA)" });
          res.luz.lancado++;
          itR.regras.push("área externa sem teto no modelo: refletor LED 50 W na parede, virado para a área — " + R.rotuloNivel("C") + " (padrão RA: 1 a cada " + f2(C.luzExtAreaPorPonto.valor) + " m², espalhados pelo contorno, a " + f2(hR) + " m do piso)");
          itR.regras.push("carga mínima de iluminação: " + va + " VA para " + f2(a.area) + " m² (" + R.citar(C.luzVaPasso) + ")");
        });
        if (!escR.length) pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": área externa sem teto e sem parede livre para o refletor — lance balizadores de piso ou postes (Infraestrutura › Iluminação) à mão." });
        else if (escR.length < nR) avisos.push("\"" + a.nome + "\": couberam " + escR.length + " de " + nR + " refletores nas paredes livres da área externa.");
      }
      if (!luzEx.length && !abertoExt) {
        var mundo = posicoesLuz(a, nLuz, dentro);
        if (!mundo.length) mundo = [dentro([a.cx, a.cz], a.pts) ? [a.cx, a.cz] : a.pts.reduce(function (m, q) { return [m[0] + q[0] / a.pts.length, m[1] + q[1] / a.pts.length]; }, [0, 0])];
        if (mundo.length < nLuz) avisos.push("\"" + a.nome + "\": a grade de " + nLuz + " luminárias não cabe no contorno — lancei " + mundo.length + ".");
        var tipoL = a.forro ? "pq18e" : "pq24s";
        mundo.forEach(function (p) {
          var id = novoId("elel-" + a.id);
          /* ⚠ NO TETO REAL do ponto (18/12/2026): o forro por cima (pelo contorno), o fundo da laje ou a face de baixo do telhado. O
             a.pe (pé-direito do ambiente: o forro com o mesmo ambienteId ou a altura do ambiente) deixava a luminária da área gourmet a
             2,80 m sob um telhado de 3,20 a 3,49 m, boiando, e o eletroduto do teto ia para a altura dela (js/eletracado.js tetos) */
          var tR = TTr ? TTr.emAmb(p[0], p[1], num(a.base, 0), a) : null, peL = tR && tR.y > num(a.base, 0) + 1.5 ? tR.y - num(a.base, 0) : a.pe;
          /* (o teto do ambiente cobre só parte dele e a luminária ficou longe dele: no pé-direito, com aviso — js/eletracado.js estende) */
          if (TTr && !tR && !semTetoLum[a.id] && TTr.dominante(a, num(a.base, 0))) { semTetoLum[a.id] = 1; avisos.push("\"" + a.nome + "\": sem forro, laje nem telhado no modelo por cima de parte dele — a luminária " + id + " ficou no pé-direito (" + f2(a.pe) + " m); modele o teto para ela acompanhar."); }
          var opL = { op: "familia", id: id, famId: "ra-luminaria", tipoId: tipoL, x: r4(p[0]), y: r4(a.base), z: r4(p[1]), rotY: 0, inst: { Altura_montagem: r4(peL), Origem: "iluminação do ambiente 9.5.2.1.1" } };
          ops.push(opL);
          /* ⚠ a caixa NO CONECTOR elétrico da luminária (a canopla), não na face dela (revisão adversarial n23, 23/10/2026). Roteiro do
             defeito: no ambiente com forro o plafon de embutir tem o conector 3 cm acima da face; a caixa ficava na face, o
             "Circuitos e quadro" ligava os eletrodutos nela, e o conector ficava fora da caixa — "luminária sem ponto de luz" no
             auditor (C487, ordem pontos → circuitos → ligação). Só no FORRO (na laje a caixa fica no fundo da laje, a mesma regra
             da ligação da iluminação); sem o motor das instalações, a face (como antes). */
          var yCxL = a.base + peL, BIm = dep("BimInst", "./biminst.js");
          try { var avL = typeof aval === "function" ? aval(opL.famId, opL.tipoId, opL.inst) : null, cL = avL && BIm && BIm.conectoresDe ? BIm.conectoresDe(avL, opL).filter(function (q) { return q.sistema === "eletrica"; })[0] : null; if (a.forro && cL && isFinite(Number(cL.y)) && Math.abs(Number(cL.y) - yCxL) <= 0.10) yCxL = Number(cL.y); } catch (eC) {}
          ops.push({ op: "peca", id: id + "-cx", peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(p[0]), y: r4(yCxL), z: r4(p[1]), rotY: 0 });
          res.luz.lancado++;
          itens.push({ id: id, tipo: "luminaria", ambiente: a.id, ambienteNome: a.nome, tipoId: tipoL, altura: r4(peL), caixa: id + "-cx", origem: "iluminação do ambiente 9.5.2.1.1",
            regras: ["ao menos " + C.luzMinimo.valor + " ponto de luz no teto, comandado por interruptor (" + R.citar(C.luzMinimo) + ")",
                     "carga mínima de iluminação do ambiente: " + va + " VA para " + f2(a.area) + " m² (100 VA até 6 m² + 60 VA a cada 4 m² inteiros — " + R.citar(C.luzVaPasso) + "); é carga para o circuito, não a potência da lâmpada",
                     nLuz + " ponto(s) " + (a.alongado ? "ao longo do corredor (1 a cada " + f2(C.luzCorredorPasso.valor) + " m)" : (a.area <= C.luzAreaUmPonto.valor ? "central" : "em grade (1 a cada " + f2(C.luzAreaPorPonto.valor) + " m²)")) + " — " + R.rotuloNivel("C"),
                     (a.forro ? "plafon LED 18 W de embutir (forro)" : "plafon LED 24 W de sobrepor (laje)") + " — tipo orçado pela SINAPI (" + R.rotuloNivel("A") + "); caixa octogonal no teto"] });
        });
      }

      /* ---------- SANCA: FITA DE LED (padrão RA, 18/12/2026 — pedido do Rogério: "lançamento paramétrico de iluminação em sancas com fitas de
         LED"). A sanca (js/bimforrodrywall.js, op "sanca" com luz) só DESENHAVA uma faixa de LED: sem família, a fita não tinha ponto, driver,
         carga no circuito nem linha no orçamento. Agora cada lado da linha do recuo ganha uma família ra-ilum-fita (o mesmo lugar do desenho:
         3,5 cm para fora do recuo, logo abaixo da faixa de cima, acendendo para cima), com Sanca = o id dela, e UM ponto de luz (caixa
         octogonal acima da faixa) para o driver, no começo do 1º lado. A potência sai da família (W/m × comprimento). Rodar de novo não
         duplica (a fita com Sanca = id já serve). */
      if (luzSanca) arr(est && est.sancas).forEach(function (s) {
        if (!s || !s.ok || s.luzEf === false || sancaFeita[s.id]) return;
        var I = arr(s.interno); if (I.length < 3) return;
        var cS = I.reduce(function (m, p) { return [m[0] + num(p.x, 0) / I.length, m[1] + num(p.z, 0) / I.length]; }, [0, 0]);
        if (!dentro(cS, a.pts) || num(s.cota, 0) < num(a.base, 0) || num(s.cota, 0) > num(a.base, 0) + 8) return;
        sancaFeita[s.id] = 1;
        if (arr(est.familias).some(function (f) { return f && f.famId === "ra-ilum-fita" && f.inst && String(f.inst.Sanca) === String(s.id); })) return;
        var hF = r4(num(s.cotaFaixa, 0) - 0.015 - num(a.base, 0)), tipoF = "sinapi650-3000", idsF = [], Lt = 0, x00 = null, z00 = null;
        for (var kf = 0; kf < I.length; kf++) {
          var p0 = I[kf], p1 = I[(kf + 1) % I.length], dx = num(p1.x, 0) - num(p0.x, 0), dz = num(p1.z, 0) - num(p0.z, 0), Lr = Math.sqrt(dx * dx + dz * dz);
          if (!(Lr > 0.05)) continue;
          var nx = -dz / Lr, nz = dx / Lr, xf = num(p0.x, 0) - nx * 0.035, zf = num(p0.z, 0) - nz * 0.035, idF = novoId("elef-" + s.id);
          ops.push({ op: "familia", id: idF, famId: "ra-ilum-fita", tipoId: tipoF, x: r4(xf), y: r4(a.base), z: r4(zf), rotY: r4(Math.atan2(-dz, dx)),
            inst: { Comprimento: r4(Lr), Altura_montagem: hF, Direcao: "cima", Sanca: String(s.id), Origem: "fita de LED da sanca " + s.id + " (padrão RA)" } });
          if (x00 === null) { x00 = xf; z00 = zf; }
          idsF.push(idF); Lt += Lr;
        }
        if (!idsF.length) return;
        /* ⚠ 2 cm acima da ponta da fita (o conector dela), como na ligação (js/eletilum.js): a 2,75 cm a ponta ficava fora da caixa e a sanca saía "sem ponto de luz" */
        var yDrv = r4(num(a.base, 0) + hF + 0.02);
        ops.push({ op: "peca", id: idsF[0] + "-cx", peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(x00), y: yDrv, z: r4(z00), rotY: 0 });
        var avF = null; try { avF = typeof aval === "function" ? aval("ra-ilum-fita", tipoF, { Comprimento: 1 }) : null; } catch (eF) { avF = null; }
        var wm = num(avF && avF.valores && avF.valores.Potencia_W_m, 0), pF = wm * Lt;
        res.luz.lancado++; res.sanca = { id: s.id, fitas: idsF.length, metros: r4(Lt), potenciaW: r4(pF) };
        itens.push({ id: idsF[0], tipo: "luminaria", ambiente: a.id, ambienteNome: a.nome, tipoId: tipoF, altura: hF, caixa: idsF[0] + "-cx", origem: "sanca " + s.id, fitas: idsF,
          regras: ["sanca " + s.id + " com luz indireta: fita de LED em " + idsF.length + " lado(s), " + f2(Lt) + " m, atrás da testeira e acendendo para a faixa de cima — " + R.rotuloNivel("C") + " (padrão RA: fita LED 3000 K, 650 lm/m, 12 V, a da SINAPI 105547)",
                   wm ? "potência " + f2(wm) + " W/m × " + f2(Lt) + " m = " + f2(pF) + " W (na família); driver de no mínimo " + f2(pF * 1.2) + " W (folga de 20 % — " + R.rotuloNivel("C") + ")" : "potência (W/m): a SINAPI não publica — informe a da ficha na fita (Potencia_W_m) para contar os drivers 105549 (12 V, 72 W, um a cada 72 W com folga de 20 %)",
                   "o ponto do driver: caixa octogonal acima da faixa, no começo do 1º lado; driver slim 12 V, 72 W (SINAPI 105549); o comprimento máximo por alimentação vem da ficha da fita — confira antes de comprar",
                   "comando próprio (\"Ligar a iluminação\" faz o comando Sanca: uma tecla a mais no interruptor do ambiente)"] });
      });

      /* ---------- INTERRUPTORES (junto à porta, do lado da maçaneta) */
      var intEx = pontosDe(a, "interruptor");
      res.interruptores = { existente: intEx.length, lancado: 0 };
      if (!intEx.length) {
        var portas = [];
        a.trechos.forEach(function (tr) { L.vaos.forEach(function (v) { if (v.tipo === "porta" && v.parede === tr.paredeId && v.t >= tr.t0 - 0.02 && v.t <= tr.t1 + 0.02 && portas.every(function (q) { return q.v.id !== v.id; })) portas.push({ v: v, tr: tr, viz: tr.vizinho }); }); });
        if (!portas.length) {
          /* ambiente INTEGRADO (sem porta, aberto para outro): o interruptor junto à PASSAGEM — o lado do contorno sem parede */
          /* a passagem: o lado aberto para o outro ambiente (integrado) OU o lado SEM parede (varanda aberta para fora — revisão
             21/10/2026: antes a varanda de 3 paredes ficava sem interruptor) */
          var pass = passagens(a, cands).filter(function (q) { return a.aberto || semParede(a, q[2]); }), hP = C.alturaInterruptor.valor, escP = null;
          pass.forEach(function (q) {
            cands.forEach(function (cI) {
              var d0 = Math.min(dist(cI.P, q[0]), dist(cI.P, q[1]));
              if (d0 > 1.5 || (escP && d0 >= escP.d)) return;
              if (!livre(cI, hP)) escP = { c: cI, d: d0 };
            });
          });
          if (escP) {
            var itP = lancar("interruptor", "elei-" + a.id, a, escP.c, hP, "s1", { porta: null, passagem: true, origem: "passagem do ambiente" });
            res.interruptores.lancado++;
            itP.regras.push("comanda o ponto de luz do ambiente (" + R.citar(C.luzMinimo) + ")");
            itP.regras.push("ambiente integrado, sem porta: junto à passagem, a " + f2(escP.d) + " m dela (" + R.rotuloNivel("C") + ")");
            itP.regras.push("altura " + f2(hP) + " m (" + R.rotuloNivel(C.alturaInterruptor.nivel) + ")");
          } else if (a.aberto || a.tipo.def.semPortaPropria) pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": sem porta (integrado) e sem parede livre junto à passagem — lance o interruptor à mão." });
          else pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": sem porta — lance as portas (Portas e janelas automáticas) e rode de novo para o interruptor." });
        } else {
          portas.forEach(function (q) { var b = q.viz && porId[q.viz]; q.pub = b ? ESQ.privacidade(b.tipo.id) : 99; });
          portas.sort(function (x, y) { return y.pub - x.pub; });
          var passagem = ["circulacao", "escada", "sala_estar", "sala_jantar", "cozinha"].indexOf(a.tipo.id) >= 0 && portas.length >= 2;
          var nInt = passagem ? 2 : 1, hI = C.alturaInterruptor.valor;
          for (var kp = 0; kp < portas.length && res.interruptores.lancado < nInt; kp++) {
            var dv = portas[kp].v, tr = faixaNaParede(a, portas[kp].tr), sH = dv.maoDireita ? 1 : -1, off = dv.largura / 2 + C.distBatente.valor + 0.0375 + 0.005;
            /* 1º o lado da maçaneta; 2º o da dobradiça, ALÉM da faixa da folha aberta (critério RA) */
            var hinge = dv.t + sH * dv.folha / 2, tentar = dv.correr ? [dv.t - off, dv.t + off] : [dv.t - sH * off, hinge + sH * (C.atrasPorta.valor + 0.0375 + 0.02)], achou = null, motivoI = null;
            /* ⚠ duas voltas (28/12/2026): a 1ª longe da torneira e da cuba do lavatório; só se em volta da porta não sobrou parede nenhuma, a 2ª aceita junto do
               lavatório, com aviso — o cômodo sem interruptor é pior */
            for (var vz = 0; vz < 2 && !achou; vz++) {
            semTorneira = vz === 1;
            tentar.forEach(function (t, kl) {
              if (achou) return;
              var w = L.porParede[dv.parede];
              if (t < tr.t0 + C.folgaCanto.valor - 1e-6 || t > tr.t1 - C.folgaCanto.valor + 1e-6) { if (!motivoI) motivoI = "sem parede do lado da maçaneta"; return; }
              var Pp = E.ptParede(w, t, tr.lado * w.espessura / 2), n = E.eixoN(w.rotY), dirIn = [n[0] * tr.lado, n[1] * tr.lado];
              var c = { tr: tr, w: w, t: r4(t), P: Pp, dir: dirIn, rotY: r4(Math.atan2(dirIn[0], dirIn[1])), pav: a.pav };
              var mv = livre(c, hI); if (mv) { if (!motivoI) motivoI = mv; return; }
              achou = { c: c, lado: kl === 0 || dv.correr ? "maçaneta" : "dobradiça" };
            });
            /* 3º (revisão 21/10/2026) a parede AO LADO da porta, junto ao batente — o cômodo estreito com a porta no meio da parede
               curta (lavabo, closet, depósito, corredor de 1 m) não tem parede do lado da maçaneta nem além da folha; antes ficava
               sem interruptor (pendência e erro do auditor sem "Corrigir") */
            if (!achou) {
              var w0 = L.porParede[dv.parede], viz = null;
              (dv.correr ? [-1, 1] : [-sH, sH]).forEach(function (sg, kv) {
                if (viz && kv > 0) return;
                var J = E.ptParede(w0, dv.t + sg * dv.largura / 2, tr.lado * w0.espessura / 2);
                cands.forEach(function (cI) {
                  if (cI.w.id === dv.parede) return;
                  var d0 = dist(cI.P, J); if (d0 > C.intVizinha.valor + 1e-6 || (viz && d0 >= viz.d)) return;
                  if (!livre(cI, hI)) viz = { c: cI, d: d0, lado: kv === 0 ? "vizinha" : "vizinha-dobradica" };
                });
              });
              if (viz) achou = { c: viz.c, lado: viz.lado, d: viz.d };
            }
            /* 4º (18/12/2026) a parede livre MAIS PERTO da porta, até 1,50 m: o estar de pé-direito duplo com a porta de correr/vidro entre
               esquadrias não tinha nenhum dos três lugares — ficava sem interruptor e a ligação saía "comando sem interruptor" (erro) */
            if (!achou) {
              var Jd = E.ptParede(L.porParede[dv.parede], dv.t, tr.lado * L.porParede[dv.parede].espessura / 2), mp = null;
              cands.forEach(function (cI) { var d1 = dist(cI.P, Jd); if (d1 <= dv.largura / 2 + 1.5 && (!mp || d1 < mp.d) && !livre(cI, hI)) mp = { c: cI, d: d1 }; });
              if (mp) achou = { c: mp.c, lado: "perto", d: mp.d };
            }
            }
            semTorneira = false;
            if (achou && vz === 2) avisos.push("\"" + a.nome + "\": o interruptor da porta " + dv.id + " ficou junto do lavatório — não há outra parede livre perto da porta. Confira a posição.");
            if (!achou) { if (kp === portas.length - 1 && !res.interruptores.lancado) pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": não coube o interruptor junto à porta " + dv.id + " (" + motivoI + "). Lance à mão." }); continue; }
            var itI = lancar("interruptor", "elei-" + a.id, a, achou.c, hI, passagem ? "p1" : "s1", { porta: dv.id, origem: "porta " + dv.id });
            res.interruptores.lancado++;
            itI.regras.push("comanda o ponto de luz do ambiente (" + R.citar(C.luzMinimo) + ")");
            if (/^vizinha/.test(achou.lado)) itI.regras.push("junto à porta " + dv.id + ", na parede ao lado" + (achou.lado === "vizinha" ? " (lado da maçaneta)" : " (lado da dobradiça)") + ", a " + f2(achou.d) + " m do batente: a parede da porta não tinha espaço (" + R.citar(C.intVizinha) + ")");
            else if (achou.lado === "perto") itI.regras.push("na parede livre mais perto da porta " + dv.id + " (a " + f2(achou.d) + " m do meio dela): nem o lado da maçaneta, nem além da folha, nem a parede ao lado cabiam");
            else itI.regras.push("junto à porta " + dv.id + ", do lado " + (achou.lado === "maçaneta" ? "da maçaneta" : "da DOBRADIÇA (o da maçaneta não tinha parede livre)") + ", a " + f2(C.distBatente.valor) + " m do batente (" + R.rotuloNivel(C.distBatente.nivel) + ")");
            itI.regras.push("altura " + f2(hI) + " m (" + R.rotuloNivel(C.alturaInterruptor.nivel) + ")" + (passagem ? "; ambiente de passagem com 2 acessos: interruptor paralelo (three-way) nas 2 portas — " + R.rotuloNivel("C") : ""));
            if (achou.lado === "dobradiça" || achou.lado === "vizinha-dobradica") avisos.push("\"" + a.nome + "\": o interruptor " + itI.id + " ficou do lado da dobradiça da porta " + dv.id + ".");
          }
          /* passagem com 2 acessos mas só 1 interruptor coube: simples, não paralelo sem par */
          if (passagem && res.interruptores.lancado === 1) {
            var it1 = itens.filter(function (x) { return x.tipo === "interruptor" && x.ambiente === a.id; })[0];
            ops.forEach(function (op) { if (it1 && op.id === it1.id) op.tipoId = "s1"; });
            if (it1) { it1.tipoId = "s1"; it1.regras.push("só uma porta comportou interruptor: simples (o paralelo precisa do par)"); }
            avisos.push("\"" + a.nome + "\": é passagem com " + portas.length + " portas, mas só uma comportou interruptor — lancei um simples.");
          }
        }
      }
      /* ---------- ILUMINAÇÃO EXTERNA DA FACHADA (padrão RA, 18/12/2026 — "para não ficar escuro"): cada PORTA que dá para fora (o trecho do
         contorno sem ambiente do outro lado) ganha uma arandela externa do lado de FORA, ao lado da porta, do lado da maçaneta (ou do outro lado,
         ou acima dela). A arandela leva Ambiente_ligacao = este ambiente: o "Ligar a iluminação" (js/eletilum.js) a inclui como o comando
         "Externa" do cômodo, e o interruptor da porta vira de 2 teclas. Porta para varanda/quintal modelados como ambiente NÃO entra (a área
         externa tem a regra dela, acima). Rodar de novo não duplica: a luminária que já está do lado de fora perto da porta serve. */
      if (luzExt && g !== "externa") a.trechos.filter(E.externo).forEach(function (tr) {
        var w = L.porParede[tr.paredeId]; if (!w) return;
        L.vaos.filter(function (v) { return v.tipo === "porta" && v.parede === tr.paredeId && v.t >= tr.t0 - 0.02 && v.t <= tr.t1 + 0.02 && !extFeita[v.id]; }).forEach(function (dv) {
          extFeita[dv.id] = 1;
          var n = E.eixoN(w.rotY), dOut = [-n[0] * tr.lado, -n[1] * tr.lado], rOut = r4(Math.atan2(dOut[0], dOut[1])), sF = -tr.lado * w.espessura / 2, J = E.ptParede(w, dv.t, sF);
          var fora = function (p) { return dot(sub(p, J), dOut) >= -0.05; };
          /* (a luminária do modelo pela FAMÍLIA, não só pelo L.pontos: a arandela de parede que o avaliador não conhece também conta — senão
             rodar de novo lançava outra em cima) */
          var lumF = arr(est && est.familias).some(function (f) { return f && /^(ele-lum-|ra-luminaria|ra-ilum-)/.test(String(f.famId || "")) && Math.abs(num(f.y, 0) - num(a.base, 0)) < 1.5 && dist([num(f.x, 0), num(f.z, 0)], J) <= 1.5 && fora([num(f.x, 0), num(f.z, 0)]); });
          /* (a que o lançador pôs para ESTA porta, mesmo afastada dela: a origem diz a porta) */
          if (arr(est && est.familias).some(function (f) { return f && f.inst && String(f.inst.Origem || "").indexOf("iluminação externa da porta " + dv.id + " ") === 0; })) return;
          if (lumF || L.pontos.some(function (p) { return p.kind === "luminaria" && p.pav === a.pav && dist(p.p, J) <= 1.5 && fora(p.p); }) || novos.some(function (q) { return q.kind === "luminaria" && q.pav === a.pav && dist(q.P, J) <= 1.5 && fora(q.P); })) return;
          var hA = C.alturaArandelaExt.valor, sH = dv.maoDireita ? 1 : -1, off = dv.largura / 2 + C.afastArandela.valor, L2 = num(w.comprimento, 0) / 2 - 0.10, esc = null;
          var noVao = function (t, h) { return L.vaos.some(function (v2) { return v2.parede === dv.parede && Math.abs(v2.t - t) < v2.largura / 2 + 0.12 && h > v2.peitoril - 0.15 && h < v2.topo + 0.15; }); };
          [dv.t - sH * off, dv.t + sH * off].forEach(function (t, kl) { if (!esc && t >= -L2 && t <= L2 && !noVao(t, hA)) esc = { t: t, h: hA, lado: kl === 0 ? "do lado da maçaneta" : "do lado da dobradiça" }; });
          /* ⚠ ACIMA DA PORTA só a porta comum, e até alturaArandelaMax (28/12/2026). Roteiro do defeito: a porta de vidro de 2,40 m ocupava quase o pano de parede
             inteiro; sem lugar ao lado, a arandela ia para 2,70 m, em cima do vidro, onde não há como trocar a lâmpada nem parede para a caixa. Agora ela anda na
             mesma parede até 1,20 m além do batente; se nem assim couber, vira pendência */
          for (var kA = 1; kA <= 12 && !esc; kA++) [dv.t - sH * (off + kA * 0.1), dv.t + sH * (off + kA * 0.1)].forEach(function (t) { if (!esc && t >= -L2 && t <= L2 && !noVao(t, hA)) esc = { t: t, h: hA, lado: "na mesma parede, a " + f2(Math.abs(t - dv.t) - dv.largura / 2) + " m do batente" }; });
          var hAc = r4(num(dv.topo, 2.1) + 0.30), vidro = dv.correr || /vidro|correr|sacada/i.test(String(dv.famId || "") + " " + String(dv.tipoId || ""));
          if (!esc && !vidro && hAc <= C.alturaArandelaMax.valor + 1e-6 && hAc + 0.12 < num(w.altura, 2.8)) esc = { t: dv.t, h: hAc, lado: "acima da porta" };
          if (!esc) { pend.push({ ambiente: a.id, texto: "\"" + a.nome + "\": a porta " + dv.id + " dá para fora, mas não há parede livre para a arandela externa ao lado nem acima dela — lance à mão." }); return; }
          var itA = lancar("luminaria", "elel-ext-" + a.id, a, { w: w, t: r4(esc.t), P: E.ptParede(w, esc.t, sF), dir: dOut, rotY: rOut, s: 0 }, esc.h, "led6",
            { famId: "ele-lum-tartaruga", externa: true, porta: dv.id, origem: "iluminação externa da porta " + dv.id + " (padrão RA)", inst: { Ambiente_ligacao: String(a.id) } });
          res.externa = (res.externa || 0) + 1;
          itA.regras.push("porta " + dv.id + " dá para fora: arandela externa (tartaruga E27, LED 6 W — SINAPI 97607) do lado de fora, " + esc.lado + ", a " + f2(esc.h) + " m do piso — " + R.rotuloNivel("C") + " (padrão RA de iluminação externa)");
          itA.regras.push("comando: o interruptor do " + a.nome + " junto a esta porta, tecla própria (\"Ligar a iluminação\" faz o comando Externa)");
          /* o interruptor que o lançador acabou de pôr nesta porta ganha a 2ª tecla */
          var itI2 = itens.filter(function (x) { return x.tipo === "interruptor" && x.ambiente === a.id && x.porta === dv.id; })[0];
          if (itI2 && (itI2.tipoId === "s1" || itI2.tipoId === "s2")) {
            var novoT = itI2.tipoId === "s1" ? "s2" : "s3";
            ops.forEach(function (op) { if (op.op === "familia" && op.id === itI2.id) op.tipoId = novoT; });
            itI2.tipoId = novoT; itI2.regras.push("uma tecla a mais para a arandela externa " + itA.id + " (padrão RA)");
          }
        });
      });
      /* ---------- a CAIXA que o lançador pôs e ficou SEM o ponto (revisão 21/10/2026). Roteiro: o usuário apagava só a tomada
         (a caixa é outra peça) e rodava de novo — saía tomada nova com caixa nova e a velha ficava, cobrada no orçamento; ou
         arrastava a tomada e a caixa ficava para trás. Agora: ponto apagado → a caixa sai; ponto movido → a caixa vai para
         trás dele (o ponto não é tocado). Caixa posta à mão (sem o prefixo do lançador) não é tocada. */
      res.caixas = { retiradas: [], levadas: [] };
      L.caixas.filter(function (cx) { return cx.auto && !cx.dono && /-cx$/.test(cx.id) && cx.amb === a.id && !usadosTue[cx.id]; }).forEach(function (cx) {
        var dono = L.pontos.filter(function (p) { return p.id === cx.id.replace(/-cx$/, ""); })[0];
        if (dono && !dono.caixa) {
          var luz = dono.kind === "luminaria", q = luz ? dono.p : add(dono.p, dono.dir, -0.03);
          var opC = { op: "peca", id: cx.id, peca: cx.peca, sistema: "eletrica", material: "pvc", x: r4(q[0]), y: r4(dono.y + dono.h), z: r4(q[1]), rotY: luz ? 0 : r4(dono.rotY) };
          if (!luz) opC.alturaPiso = r4(dono.h);
          ops.push(opC); dono.caixa = cx.id; res.caixas.levadas.push(cx.id);
          avisos.push("\"" + a.nome + "\": a caixa " + cx.id + " foi para trás do ponto " + dono.id + " (o ponto tinha sido movido sem ela).");
        } else {
          ops.push({ op: "apagar", id: cx.id }); res.caixas.retiradas.push(cx.id);
          avisos.push("\"" + a.nome + "\": a caixa " + cx.id + " estava sem o ponto (apagado) — retirada, para não ser orçada à toa.");
        }
      });
      porAmb.push(res);
    });
    /* ⚠ o APARELHO FORA DE TODO AMBIENTE (18/12/2026): o boiler sobre a laje, na torre da caixa d'água, não cai em cômodo nenhum. O laço
       acima é por ambiente, então ele ficava SEM ponto e SEM aviso — e o auditor acusava ELE_TUE_FALTA depois (achado na casa de
       referência). O lançador não inventa parede fora de cômodo: diz o que falta e onde, com a potência da placa. */
    /* ⚠ cada ponto/caixa atende UM aparelho fora de cômodo (revisão Codex volta 2: dois boilers lado a lado e uma caixa só apagavam
       os dois avisos) — a mesma reserva que o laço dos ambientes faz com usadosTue */
    var usadosFora = {};
    L.aparelhos.filter(function (ap) { return !ap.amb; }).forEach(function (ap) {
      var d = R.comPlaca ? R.comPlaca(ap.def, ap.f && ap.f.inst, ap.va, ap.irmaos) : ap.def, Q = R.tueDe(d, num(ap.f.inst && ap.f.inst.Capacidade_BTUh, num(ap.va.Capacidade_BTUh, 0)), C), dMax = C.distTue.valor;
      /* os MESMOS filtros do laço dos ambientes (tomada que serve / caixa sem dono que serve, a ≤ 1,50 m): uma caixa de passagem ou uma
         luminária perto não escondem a pendência (revisão Codex 18/12/2026) */
      var pref0 = "elee-" + ap.chave, perto0 = function (q) { return (q.id === pref0 || !q.auto) && q.pav === ap.pav && dist(q.p, ap.p) <= dMax + 1e-6; };
      var ja = L.pontos.filter(function (p) { return p.kind === "tomada" && !usadosFora[p.id] && perto0(p) && serveTue(Q, p); })[0] ||
               L.caixas.filter(function (c) { return !c.dono && !usadosFora[c.id] && perto0(c) && serveTue(Q, c); })[0];
      if (ja) { usadosFora[ja.id] = 1; return; }
      pend.push({ ambiente: null, aparelho: ap.id, texto: d.rotulo + " (" + ap.id + ") fica fora de todo ambiente do modelo (sobre a laje, no telhado ou na área externa sem ambiente): o lançador não põe ponto fora de cômodo — lance à mão " +
        (Q.tom && Q.tom.ligacao === "direta" ? "a ligação direta" : "a tomada de uso específico") + " a até " + f2(dMax) + " m dele" + (Q.potW ? " (" + f2(Q.potW) + " W)" : "") + "." });
    });

    var lote = ops.length ? { op: "lote", id: "ele-" + (o.loteId || Date.now().toString(36)), origem: "pontos-eletricos", pedido: "Lançar pontos elétricos", ops: ops } : null;
    var resumo = { luminarias: 0, tug: 0, tue: 0, interruptores: 0, ambientes: alvo.length };
    itens.forEach(function (x) { if (x.tipo === "luminaria") resumo.luminarias++; else if (x.tipo === "interruptor") resumo.interruptores++; else if (x.uso === "TUE") resumo.tue++; else resumo.tug++; });
    pend.push({ ambiente: null, texto: "Circuitos, quadro de distribuição, eletroduto, cabo e disjuntor: rode Instalações › Circuitos e quadro (NBR 5410:2004). O orçamento dos pontos tem o dispositivo e a caixa; eletroduto, cabo, disjuntor, DR e DPS entram com os circuitos." });
    return { ok: true, lote: lote, ops: ops, itens: itens, porAmbiente: porAmb, avisos: avisos, pendencias: pend, criterios: C, leitura: L, resumo: resumo };
  }

  var EleAuto = { leitura: leitura, candidatos: candidatos, verificar: verificar, perimetroDe: perimetroDe, passagens: passagens, maiorTrecho: maiorTrecho, gerar: gerar, posicoesLuz: posicoesLuz, PREFIXO: PREFIXO, distPol: distPol, serveTue: serveTue };
  global.EleAuto = EleAuto;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAuto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
