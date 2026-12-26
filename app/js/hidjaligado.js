/* =====================================================================
 * hidjaligado.js — O ESGOTO QUE O USUÁRIO JÁ DESENHOU E LIGOU (22/12/2026). Motor PURO, ES5, Node-testável.
 *
 * ⚠ ROTEIRO DO DEFEITO: banheiro com o esgoto inteiro feito à mão — a bacia na caixa de inspeção, o ralo e as cubas na caixa sifonada
 * (família do catálogo), a saída dela no ramal da bacia. O Traçar automaticamente não olhava isso:
 *   · punha outra descida em cima de cada uma das do usuário (o DN 100 da bacia duas vezes no mesmo lugar);
 *   · trocava a caixa sifonada do catálogo pela peça genérica, que tem as bocas em outra posição: os três tubos do usuário que
 *     chegavam nas bocas ficavam soltos ("ponta solta de t464, t486, t454");
 *   · e recusava a bacia com "sem caminho livre até o destino" — o que ocupava o caminho era o próprio tubo dela, já ligado.
 * Regra: aparelho cujo ponto de esgoto chega, por tubo do usuário, a uma caixa de inspeção, caixa de gordura ou tubo de queda está
 * PRONTO: o Traçar não mexe no esgoto dele nem nas caixas do caminho, e faz o que falta (água, ventilação, os outros aparelhos).
 *
 *   analisar({ estado, avaliarFam, gerados }) → { aparelhos{id}, pecas{id}, tubos{id}, descidas{id}, trechos[], quase[] }
 *     gerados = { id: 1 } do que o próprio Traçar/kit pôs antes (vai ser refeito: não conta como desenho do usuário)
 *   corrigir(q) → ops que acertam a cota do ramal até a boca da caixa (o caminho em planta é o do usuário)
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = +v; return v == null || v === "" || !isFinite(n) ? d : n; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }   // hid:ok arredonda ao décimo de milímetro
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function d2(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)); }
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function dPtSeg(p, a, b) {
    var vx = b.x - a.x, vy = b.y - a.y, vz = b.z - a.z, L2 = vx * vx + vy * vy + vz * vz, t = L2 > 0 ? ((p.x - a.x) * vx + (p.y - a.y) * vy + (p.z - a.z) * vz) / L2 : 0;
    t = Math.max(0, Math.min(1, t)); return d3(p, { x: a.x + vx * t, y: a.y + vy * t, z: a.z + vz * t });
  }
  var EPS = 1e-6;          // hid:ok folga numérica
  var GEO = {
    pecaAltura: 1.5,     // hid:ok 1,5 m: meio pé-direito — o tubo é da caixa do andar dele, não da que está no mesmo prumo no andar de cima
    no: 0.03,            // hid:ok 3 cm: as pontas se encontram (o mesmo do conector de aparelho no biminst)
    quedaTQ: 1.5,        // hid:ok 1,5 m: vertical mais comprido que isto é tubo de queda; menor é a descida do aparelho
    bocaPlanta: 0.05,    // hid:ok 5 cm em planta: a ponta está em cima da boca
    bocaAltura: 0.45,    // hid:ok 45 cm: a ponta parou nesta distância, na vertical, da boca
    declMaxCorrige: 0.05 // hid:ok 5 %: o ramal corrigido não passa disto (critério de projeto; acima, separa a água do sólido)
  };
  var FIM = { caixa_inspecao: 1, caixa_gordura: 1 }, PASSA = { caixa_sifonada: 1, ralo_sifonado: 1, ralo_seco: 1 };

  function vertical(t) { return Math.abs(t.p1.y - t.p2.y) > d2(t.p1, t.p2); }
  function perto(p, a, b) { return d3(p, a) <= d3(p, b) ? a : b; }
  function outra(t, p) { return p === t.p1 ? t.p2 : t.p1; }

  function analisar(e) {
    e = e || {};
    var est = e.estado || {}, aval = e.avaliarFam, ger = e.gerados || {}, BI = dep("BimInst", "./biminst.js"), HA = dep("HidAmbiente", "./hidambiente.js");
    var out = { aparelhos: {}, pecas: {}, tubos: {}, descidas: {}, trechos: [], quase: [], sobe: {} };
    if (!BI || !HA || !HA.dispositivosFamilia || typeof aval !== "function") return out;
    var tr = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "esgoto" && t.p1 && t.p2 && !ger[String(t.id)]; });
    if (!tr.length) return out;
    var R = BI.rede(est, aval), porId = {}, disp = {}, ligT = {}, ligF = {}, porCon = {}, conDe = {};
    tr.forEach(function (t) { porId[String(t.id)] = t; });
    HA.dispositivosFamilia(est).forEach(function (q) { if (!ger[q.id]) disp[q.id] = q; });
    arr(R.conectores).forEach(function (k) { if (k.sistema !== "esgoto") return; porCon[String(k.id)] = k; (conDe[String(k.famInst)] = conDe[String(k.famInst)] || []).push(k); });
    arr(R.ligacoes).forEach(function (l) {
      if (!porId[String(l.trecho)] || l.famInst == null) return;
      (ligT[String(l.trecho)] = ligT[String(l.trecho)] || []).push(l); (ligF[String(l.famInst)] = ligF[String(l.famInst)] || []).push(l);
    });
    function cid(l) { return String(l.alvo || "").split(":").pop(); }
    function ehSaida(l) { return /^saida/.test(cid(l)); }
    /* as caixas postas como PEÇA (não família): o tubo que acaba dentro da captura delas */
    var pcs = arr(est.instalacoes && est.instalacoes.pecas).filter(function (k) { return k && k.sistema === "esgoto" && !ger[String(k.id)] && (FIM[k.peca] || PASSA[k.peca]); });
    function pecaEm(p) {
      return pcs.filter(function (k) { return d2(k, p) <= num((BI.PECAS[k.peca] || {}).captura, 0) && p.y <= num(k.y, 0) + GEO.no && num(k.y, 0) - p.y <= GEO.pecaAltura; })
        .sort(function (a, b) { return num(a.y, 0) - num(b.y, 0) || d2(a, p) - d2(b, p) || (String(a.id) < String(b.id) ? -1 : 1); })[0] || null;
    }
    /* segue a água a partir do ponto P: { ok, tubos[], cadeia[{t, entra, sai}], pecas[], fim, contra }.
       ⚠ o tubo desenhado com a queda ao CONTRÁRIO (6 mm subindo até a boca) está ligado do mesmo jeito: segue-se por ele só quando não há
       outro descendo, e a queda errada é corrigida depois (corrigir) — tratá-lo como solto punha um ramal novo por cima do dele */
    function segue(t0, P) {
      var vis = {}, res = { ok: false, via: [], sobe: [], tubos: [], cadeia: [], pecas: [], fim: null, contra: false, boca: null, parou: null };
      (function anda(t, entra, cad, via) {
        if (res.ok || vis[t.id]) return; vis[t.id] = 1; res.tubos.push(String(t.id));
        via = via.concat([{ t: t, sobe: outra(t, entra).y > entra.y + 0.001 }]);   // hid:ok 1 mm
        function chegou() { res.ok = true; res.via = via; }   /* ⚠ só o caminho que CHEGA na caixa conta: a busca também entra de ré nos ramais vizinhos, e ali o tubo certo parecia subir (2ª revisão, 22/12/2026) */
        var s = outra(t, entra), c = cad ? cad.concat([{ t: t, entra: entra, sai: s }]) : null, caixa = null, boca = null;
        if (vertical(t) && entra.y - s.y >= GEO.quedaTQ) { chegou(); res.fim = { tipo: "tubo_queda", id: String(t.id) }; if (c) res.cadeia = c; return; }
        arr(ligT[String(t.id)]).forEach(function (l) { var q = disp[String(l.famInst)]; if (q && !ehSaida(l) && d3(l, s) <= GEO.no * 2) { caixa = { id: q.id, tipo: q.tipo, fam: true }; boca = l; } });
        if (!caixa) { var k = pecaEm(s); if (k && pecaEm(entra) !== k) caixa = { id: String(k.id), tipo: k.peca, k: k }; }
        if (caixa) {
          if (c) { res.cadeia = c; res.boca = boca; if (!boca) res.naPeca = { id: caixa.id, p: s }; }
          res.pecas.push(caixa.id);
          if (FIM[caixa.tipo]) { chegou(); res.fim = { tipo: caixa.tipo, id: caixa.id }; return; }
          if (caixa.fam) arr(ligF[caixa.id]).filter(ehSaida).forEach(function (l) { var o = porId[String(l.trecho)]; if (o) anda(o, perto(l, o.p1, o.p2), null, via); });
          else tr.forEach(function (o) { if (vis[o.id]) return; [o.p1, o.p2].forEach(function (p) { if (pecaEm(p) === caixa.k && pecaEm(outra(o, p)) !== caixa.k) anda(o, p, null, via); }); });
          return;
        }
        var viz = tr.filter(function (o) { return !vis[o.id] && dPtSeg(s, o.p1, o.p2) <= GEO.no; }).map(function (o) {
          var en = perto(s, o.p1, o.p2); if (d3(en, s) > GEO.no) en = o.p1.y >= o.p2.y ? o.p1 : o.p2;   /* chegou no meio do tubo: segue para o lado de baixo */
          return { t: o, en: en, desce: outra(o, en).y <= en.y + 1e-4 };   // hid:ok 0,1 mm: em nível
        });
        var desc = viz.filter(function (v) { return v.desce; }), lista = desc.length ? desc : viz;
        if (!lista.length) { if (c) res.cadeia = c; res.parou = s; return; }
        if (viz.length > 1) { if (c) res.cadeia = c; c = null; }   /* a junção: dali para baixo o tubo não é só deste aparelho */
        lista.forEach(function (v) { anda(v.t, v.en, c, via); });
      })(t0, perto(P, t0.p1, t0.p2), [], []);
      res.sobe = res.via.filter(function (q) { return q.sobe; }).map(function (q) { return q.t; });
      res.contra = res.cadeia.some(function (q) { return q.sai.y > q.entra.y + 0.001; });   // hid:ok 1 mm
      return res;
    }
    /* ⚠ o tubo que SOBE depois da junção (o ramal comum) não é de um aparelho só: não dá para acertar a cota sozinho, mas o traçado não pode sair como pronto (revisão de 22/12/2026) */
    function marca(res, de) { res.sobe.forEach(function (t) { if (!res.cadeia.some(function (q) { return q.t === t; })) (out.sobe[String(t.id)] = out.sobe[String(t.id)] || []).push(String(de)); }); res.tubos.forEach(function (x) { out.tubos[x] = 1; }); res.pecas.forEach(function (p) { out.pecas[p] = 1; }); }
    Object.keys(conDe).forEach(function (id) {
      var q = disp[id]; if (q && FIM[q.tipo]) return;
      /* o aparelho pelos pontos de esgoto dele; o ralo e a caixa sifonada pela SAÍDA */
      var cons = conDe[id].filter(function (k) { return !q || ehSaida({ alvo: k.id }); }), rs = [];
      cons.forEach(function (k) {
        var l = arr(ligF[id]).filter(function (x) { return d3(x, k) <= GEO.no; })[0], t = l ? porId[String(l.trecho)] : null;
        /* ⚠ a ponta que ficou a 3,2 cm da saída do ralo (o ralo arrastado 2 cm depois do tubo pronto) não conta como ligação no modelo,
           mas é o tubo dele: vale até 5 cm e o corrigir encosta a ponta */
        if (!t) t = tr.filter(function (o) { return !arr(ligT[String(o.id)]).length && Math.min(d3(o.p1, k), d3(o.p2, k)) <= GEO.bocaPlanta; })[0];
        if (!t) return;
        var r = segue(t, k); r.con = k; r.longe = !l; rs.push(r);
        r.cadeia.forEach(function (c) { if (vertical(c.t) && Math.abs(c.t.p1.y - c.t.p2.y) < GEO.quedaTQ) out.descidas[String(c.t.id)] = 1; });
      });
      if (!rs.length) return;
      /* a bancada de 2 cubas: TODOS os pontos de esgoto ligados */
      if (rs.length === cons.length && rs.every(function (r) { return r.ok; })) {
        rs.forEach(function (r) { marca(r, id); }); if (q) out.pecas[id] = 1; else out.aparelhos[id] = { fim: rs[0].fim };
      }
      rs.forEach(function (r) {
        var b = r.boca, alvo = null, s = r.parou;
        if (r.ok && !r.contra && !r.longe) return;
        if (r.ok && b) { arr(conDe[String(b.famInst)]).forEach(function (k) { if (d3(k, b) <= GEO.no) alvo = { k: k, id: String(b.famInst) }; }); }
        else if (r.ok && r.contra && r.naPeca) alvo = { k: { id: r.naPeca.id, x: r.naPeca.p.x, y: r.naPeca.p.y, z: r.naPeca.p.z }, id: r.naPeca.id };   /* a caixa-peça não tem ficha de bocas: a chegada que a pessoa desenhou é a boca */
        else if (!r.ok && s) {
          /* QUASE LIGADO: a ponta parou em cima (em planta) de uma boca livre da caixa, na cota errada */
          Object.keys(disp).forEach(function (idC) {
            arr(conDe[idC]).forEach(function (k) {
              if (ehSaida({ alvo: k.id }) || arr(ligF[idC]).some(function (l) { return d3(l, k) <= GEO.no; })) return;
              var h = d2(k, s); if (h <= GEO.bocaPlanta && Math.abs(k.y - s.y) <= GEO.bocaAltura && (!alvo || h < alvo.h)) alvo = { h: h, k: k, id: idC };
            });
          });
        }
        if (alvo && r.cadeia.length) out.quase.push({ aparelho: id, ligado: r.ok, contra: r.contra, longe: r.longe, caixa: alvo.id, boca: { id: String(alvo.k.id), x: alvo.k.x, y: alvo.k.y, z: alvo.k.z }, de: { x: r.con.x, y: r.con.y, z: r.con.z }, cadeia: r.cadeia, falta: s ? r4(alvo.k.y - s.y) : 0,
          outros: arr(est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "ventilacao" && t.p1 && t.p2 && !ger[String(t.id)]; }).concat(tr).filter(function (o) { return !r.cadeia.some(function (c) { return c.t === o; }); }) });
      });
    });
    /* a caixa sifonada posta como PEÇA e só com a SAÍDA ligada (o lavatório ainda sem tubo): também é do usuário e está pronta — fora daqui o Traçar puxava dela
       uma 2ª saída até a caixa de inspeção e o esgoto se dividia (revisão de 22/12/2026) */
    pcs.forEach(function (k) {
      if (!PASSA[k.peca] || out.pecas[String(k.id)]) return;
      tr.some(function (t) {
        var p = pecaEm(t.p1) === k ? t.p1 : (pecaEm(t.p2) === k ? t.p2 : null); if (!p || pecaEm(outra(t, p)) === k || outra(t, p).y > p.y + 0.001) return false;   // hid:ok 1 mm
        var r = segue(t, p); if (!r.ok) return false; marca(r, k.id); out.pecas[String(k.id)] = 1; return true;
      });
    });
    /* a espera da máquina de lavar já emendada no ramal: sem isto o Traçar puxava dela uma 2ª saída (26/12/2026) */
    arr(est.instalacoes && est.instalacoes.pecas).forEach(function (k) {
      if (!k || k.peca !== "espera_maquina" || ger[String(k.id)]) return;
      tr.some(function (t) {
        var p = [t.p1, t.p2].filter(function (q) { return d2(q, k) <= GEO.bocaPlanta && Math.abs(q.y - num(k.y, 0)) <= GEO.pecaAltura && outra(t, q).y <= q.y + 0.001; })[0]; if (!p) return false;   // hid:ok 1 mm
        var r = segue(t, p); if (!r.ok) return false; marca(r, k.id); out.pecas[String(k.id)] = 1; return true;
      });
    });
    /* os tubos do usuário no sentido da água (p1 → p2): quem lê o grafo do esgoto (a ventilação) precisa deles assim */
    Object.keys(out.tubos).forEach(function (x) { var t = porId[x], c = {}; Object.keys(t).forEach(function (k) { c[k] = t[k]; }); c.op = "trecho"; if (t.p1.y < t.p2.y - EPS) { c.p1 = t.p2; c.p2 = t.p1; } out.trechos.push(c); });
    return out;
  }

  /* O PERFIL do ramal refeito, sem mudar o caminho em planta: do ponto do aparelho até a boca da caixa, sempre descendo, com a declividade do DN.
     A queda que sobra fica na descida vertical do aparelho. [] = não dá sozinho (sem descida para ajustar, ou outro ramal entra no trecho). */
  var LEVA = ["nivelId", "aplicacao", "aplicacaoAuto", "aparente", "comentarios", "faseCriada", "faseDemolida", "predio", "pecaIni", "pecaFim", "tag", "nome"];
  function corrigir(q) {
    var BI = dep("BimInst", "./biminst.js"), cad = arr(q && q.cadeia), n = cad.length; if (!BI || !n || !q.boca || !q.de) return [];
    var N = [{ x: q.de.x, y: q.de.y, z: q.de.z }], iV = -1, i;
    for (i = 0; i < n; i++) { N.push({ x: cad[i].sai.x, y: cad[i].sai.y, z: cad[i].sai.z }); if (vertical(cad[i].t)) iV = i; }
    N[n] = { x: q.boca.x, y: q.boca.y, z: q.boca.z };
    function dec(k) { return BI.declMinDn("esgoto", cad[k].t.dn) / 100 + 0.0005; }   // hid:ok % → fração; 0,05 % para o arredondamento da cota
    if (iV < 0) return [];
    /* antes do último vertical: nunca sobe */
    for (i = 0; i < iV; i++) N[i + 1].y = Math.min(N[i + 1].y, N[i].y - dec(i) * d2(N[i], N[i + 1]));   /* no vertical a distância em planta é zero */
    /* depois dele: a declividade que já está lá, se servir; senão a mínima do DN */
    var L = 0, queda = 0; for (i = iV + 1; i < n; i++) { L += d2(N[i], N[i + 1]); queda += dec(i) * d2(N[i], N[i + 1]); }
    var base = N[iV + 1].y, dy = base - N[n].y;
    if (!(dy >= queda && dy <= L * GEO.declMaxCorrige)) { dy = queda; base = N[n].y + dy; }
    if (base > N[iV].y + EPS) return [];   /* a boca é alta demais: o ramal subiria */
    N[iV + 1].y = base;
    var fr = queda > 0 ? dy / queda : 1; for (i = iV + 1; i < n - 1; i++) N[i + 1].y = N[i].y - dec(i) * fr * d2(N[i], N[i + 1]);
    N.forEach(function (p) { p.x = r4(p.x); p.y = r4(p.y); p.z = r4(p.z); });
    /* ⚠ outro ramal que entra num ponto que saiu do lugar ficaria solto: não corrige sozinho */
    function parado(v, k) { return d3(v, N[k]) <= 0.001; }   // hid:ok 1 mm
    for (i = 0; i < n; i++) {
      var c0 = cad[i], pE = parado(c0.entra, i), pS = parado(c0.sai, i + 1); if (pE && pS) continue;
      /* o que entra em QUALQUER lugar do tubo que mudou (também no meio: a tomada da ventilação), menos na ponta que não saiu do lugar */
      if (arr(q.outros).some(function (o) { return [o.p1, o.p2].some(function (p) {
        if ((pE && d3(p, c0.entra) <= GEO.no) || (pS && d3(p, c0.sai) <= GEO.no)) return false;
        return dPtSeg(p, c0.entra, c0.sai) <= GEO.no;
      }); })) return [];
    }
    var ops = [];
    cad.forEach(function (c, k) {
      if (d3(N[k], N[k + 1]) < 0.006) { ops.push({ op: "apagar", id: c.t.id }); N[k + 1] = N[k]; return; }   // hid:ok 6 mm: não há tubo entre os dois pontos
      if (d3(N[k], c.entra) <= 0.0005 && d3(N[k + 1], c.sai) <= 0.0005) return;   // hid:ok meio milímetro: já estava certo
      var o = { op: "trecho", id: c.t.id, sistema: c.t.sistema, material: c.t.material, dn: c.t.dn, p1: { x: N[k].x, y: N[k].y, z: N[k].z }, p2: { x: N[k + 1].x, y: N[k + 1].y, z: N[k + 1].z } };
      LEVA.forEach(function (x) { if (c.t[x] != null && c.t[x] !== "") o[x] = c.t[x]; });
      if (c.entra === c.t.p2 && (o.pecaIni != null || o.pecaFim != null)) { var a = o.pecaIni; o.pecaIni = o.pecaFim; o.pecaFim = a; if (o.pecaIni == null) delete o.pecaIni; if (o.pecaFim == null) delete o.pecaFim; }
      ops.push(o);
    });
    return ops;
  }

  /* A ÁGUA FRIA que a pessoa já ligou (26/12/2026, item C4): do ponto do aparelho, pelos tubos dela e pelos registros, até a caixa d'água, a coluna do
     prédio (vertical de pavimento) ou a espera que o barrilete pega (ponta "continua", coluna aberta no alto) — ou o próprio barrilete (e.barrilete{id}),
     que o Traçar refaz e liga de novo nela. Sem isto o Traçar punha outro ramal por cima do dela.
     → { aparelhos{id}, tubos{id} } */
  function agua(e) {
    e = e || {};
    var est = e.estado || {}, aval = e.avaliarFam, ger = e.gerados || {}, BI = dep("BimInst", "./biminst.js"), out = { aparelhos: {}, tubos: {} };
    if (!BI || typeof aval !== "function") return out;
    var tr = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "agua_fria" && t.p1 && t.p2 && !ger[String(t.id)]; }); if (!tr.length) return out;
    var R = BI.rede(est, aval), porId = {}, porAc = {}, acDe = {}, porCon = {}, caixa = {}, cons = {};
    tr.forEach(function (t) { porId[String(t.id)] = t; });
    var passa = {};   /* a válvula de descarga fica NO caminho da bacia: a água entra por um lado dela e sai pelo outro */
    arr(est.familias).forEach(function (f) { if (/^hid-caixa-dagua|reservatorio/.test(String(f.famId))) caixa[String(f.id)] = 1; if (/valvula-descarga/.test(String(f.famId))) passa[String(f.id)] = 1; });
    arr(R.ligacoes).forEach(function (l) {
      if (!porId[String(l.trecho)] || l.famInst == null) return;
      if (l.tipo === "acessorio" || passa[String(l.famInst)]) { (porAc[String(l.famInst)] = porAc[String(l.famInst)] || []).push(String(l.trecho)); (acDe[String(l.trecho)] = acDe[String(l.trecho)] || []).push(String(l.famInst)); }
      else (porCon[String(l.alvo)] = porCon[String(l.alvo)] || []).push(String(l.trecho));
    });
    arr(R.conectores).forEach(function (k) { if (k.sistema === "agua_fria" && k.origem !== "acessorio" && k.famInst != null && !caixa[String(k.famInst)] && !passa[String(k.famInst)]) (cons[String(k.famInst)] = cons[String(k.famInst)] || []).push(String(k.id)); });
    var naCaixa = {}; arr(R.ligacoes).forEach(function (l) { if (porId[String(l.trecho)] && caixa[String(l.famInst)]) naCaixa[String(l.trecho)] = 1; });
    var CV = BI.conectividade ? BI.conectividade(est, aval) : null, espera = {}, bar = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.p1 && t.p2 && e.barrilete && e.barrilete[String(t.id)]; });
    if (CV) arr(CV.esperas).concat(arr(CV.colunasSoltas)).forEach(function (q) { if (q.sistema === "agua_fria") espera[String(q.trecho)] = 1; });
    function noBarrilete(t) { return bar.some(function (b) { return [t.p1, t.p2].some(function (p) { return dPtSeg(p, b.p1, b.p2) <= GEO.no; }) || [b.p1, b.p2].some(function (p) { return dPtSeg(p, t.p1, t.p2) <= GEO.no; }); }); }
    function chega(t) { return !!naCaixa[String(t.id)] || !!t.continua || !!espera[String(t.id)] || noBarrilete(t) || (vertical(t) && Math.abs(t.p1.y - t.p2.y) >= GEO.quedaTQ && !!t.prumada); }
    function segueAgua(ini) {
      var vis = {}, fila = ini.slice(), de = {}, fim = null; ini.forEach(function (x) { vis[x] = 1; });
      while (fila.length && !fim) {
        var id = fila.shift(), t = porId[id]; if (!t) continue;
        if (chega(t)) { fim = id; break; }
        var viz = []; arr(acDe[id]).forEach(function (a) { porAc[a].forEach(function (x) { viz.push(x); }); });
        tr.forEach(function (o) { if (o !== t && ([t.p1, t.p2].some(function (p) { return dPtSeg(p, o.p1, o.p2) <= GEO.no; }) || [o.p1, o.p2].some(function (p) { return dPtSeg(p, t.p1, t.p2) <= GEO.no; }))) viz.push(String(o.id)); });
        viz.forEach(function (x) { if (!vis[x]) { vis[x] = 1; de[x] = id; fila.push(x); } });
      }
      if (fim == null) return null;
      var via = [], k = fim; while (k != null) { via.push(k); k = de[k]; } return via;
    }
    Object.keys(cons).forEach(function (id) {
      var vias = cons[id].map(function (c) { return porCon[c] ? segueAgua(porCon[c]) : null; });
      if (!vias.length || vias.some(function (v) { return !v; })) return;
      out.aparelhos[id] = { fim: vias[0][0] }; vias.forEach(function (v) { v.forEach(function (x) { out.tubos[x] = 1; }); });
    });
    return out;
  }

  var HidJaLigado = { analisar: analisar, agua: agua, corrigir: corrigir, GEO: GEO };
  global.HidJaLigado = HidJaLigado;
  if (typeof module !== "undefined" && module.exports) module.exports = HidJaLigado;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
