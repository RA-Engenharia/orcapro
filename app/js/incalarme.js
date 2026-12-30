/* =====================================================================
 * incalarme.js — LANÇAR O ALARME DE INCÊNDIO (Fase 3 das folhas nas normas, 29/12/2026). Motor puro, ES5.
 *
 *   IncAlarme.gerar({ estado, avaliarFam, dados }) → { ok, lote, ops, itens, avisos, pendencias, resumo }
 *   IncAlarme.conferir({ estado, avaliarFam }) → [ { codigo, gravidade, texto, fonte, ids } ]
 *
 * FONTE (nível N, texto lido no site do CBMMG): IT 14, 2ª ed., portaria 61 de 28/12/2020:
 *   5.8  a distância máxima a percorrer até um acionador é 30 m      5.11 pelo menos um acionador por pavimento
 *   5.9  o acionador fica perto de rota de fuga, extintor e hidrante  5.10 entre 0,90 e 1,35 m do piso
 *   5.7  o alarme tem de ser audível em toda a edificação             5.6.1 central vigiada ou de fácil acesso
 *   5.6.3 interface da central entre 1,40 e 1,60 m do piso, em pé     5.6.6 1,0 m² livre em frente à central
 *
 * ⚠ DETECTOR NÃO É LANÇADO SOZINHO: o espaçamento é da NBR 17240, que não foi lida. A conferência diz "PENDENTE: conferir" —
 *   lançar com número de memória daria um projeto que parece pronto e reprova no Bombeiro.
 * Um lote só (um Ctrl+Z) e idempotente: o que já existe conta na cobertura; rodar de novo não duplica.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function add(p, d, k) { return [p[0] + d[0] * k, p[1] + d[1] * k]; }
  function f2(v) { return Number(v).toFixed(2).replace(".", ","); }
  var IT = "CBMMG IT 14, 2ª ed. (portaria 61/2020), ";
  var REG = {
    distancia: { valor: 30, un: "m", fonte: IT + "5.8", nivel: "N" }, alturaMin: { valor: 0.9, un: "m", fonte: IT + "5.10", nivel: "N" }, alturaMax: { valor: 1.35, un: "m", fonte: IT + "5.10", nivel: "N" },
    alturaAcionador: { valor: 1.2, un: "m", fonte: "critério RA, dentro da faixa do 5.10", nivel: "C" }, centralMin: { valor: 1.4, un: "m", fonte: IT + "5.6.3", nivel: "N" }, centralMax: { valor: 1.6, un: "m", fonte: IT + "5.6.3", nivel: "N" },
    alturaCentral: { valor: 1.5, un: "m", fonte: "critério RA, dentro da faixa do 5.6.3", nivel: "C" }, frenteCentral: { valor: 1.0, un: "m²", fonte: IT + "5.6.6", nivel: "N" },
    alturaSirene: { valor: 2.3, un: "m", fonte: "critério RA (acima das portas)", nivel: "C" }, raioSirene: { valor: 15, un: "m", fonte: "critério RA de lançamento; a IT 14 5.7 pede alarme audível em toda a edificação, sem dar distância", nivel: "C" }
  };
  var PEND = [{ codigo: "INC_ALARME_NBR17240", texto: "PENDENTE: conferir. Espaçamento dos detectores, laços e nível sonoro são da NBR 17240, que não foi lida. Os detectores não são lançados sozinhos.", fonte: "NBR 17240 (não lida)" }];

  function existentes(L, est, aval) {
    var o = { acionador: [], sirene: [], central: [], detector: [] };
    arr(est && est.familias).forEach(function (f) {
      var k = { "inc-acionador": "acionador", "inc-avisador": "sirene", "inc-central": "central", "inc-detector": "detector" }[f && f.famId]; if (!k) return;
      var av = null; try { av = aval ? aval(f.famId, f.tipoId, f.inst) : null; } catch (e) { av = null; }
      var va = (av && av.valores) || {}, rot = num(f.rotY, 0); if (k === "acionador" && va.Funcao === "Bomba") return; if (k === "central" && va.Equipamento && va.Equipamento !== "Central") return;
      o[k].push({ id: String(f.id), p: [num(f.x, 0), num(f.z, 0)], dir: [Math.sin(rot), Math.cos(rot)], pav: L.pavDe(num(f.y, 0)), h: num(va.Altura_montagem, num((f.inst || {}).Altura_montagem, null)), va: va });
    });
    return o;
  }
  function gerar(o) {
    o = o || {}; var A = dep("IncAuto", "./incauto.js"), G = dep("IncGeo", "./incgeo.js"); if (!A || !G) return { ok: false, motivo: "O lançador de incêndio não carregou.", ops: [], itens: [], avisos: [], pendencias: [] };
    var est = o.estado, aval = o.avaliarFam, L = o.L || A.leitura(est, aval, o.dados || {}), ops = [], itens = [], avisos = [], usados = {};
    if (!L.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes e rode de novo.", ops: [], itens: [], avisos: [], pendencias: [] };
    var med = A.medidasDoModelo(L), ex = existentes(L, est, aval);
    arr(est && est.familias).concat(arr(est && est.caixas)).forEach(function (f) { if (f) usados[String(f.id)] = 1; });
    function id(p) { var k = 1; while (usados[p + "-" + k]) k++; usados[p + "-" + k] = 1; return p + "-" + k; }
    function por(tipo, pref, fam, tipoId, c, h, regra) {
      var i = id(pref), q = add(c.P, c.dir, 0.005); ops.push({ op: "familia", id: i, famId: fam, tipoId: tipoId, x: r4(q[0]), y: r4(c.amb.base), z: r4(q[1]), rotY: c.rotY, inst: { Altura_montagem: h } });
      itens.push({ id: i, tipo: tipo, tipoId: tipoId, ambiente: c.amb.id, ambienteNome: c.amb.nome, altura: h, regras: [regra] });
    }
    var FORA = { banheiro: 1, lavabo: 1, poco: 1, despensa: 1 };
    function serve(a) { return !(FORA[a.tipo.id] && (a.tipo.id === "poco" || A.pequeno(a))) && !a.especial; }
    function porta(c, ip) { var m = Infinity; arr(L.saidas[ip]).forEach(function (s) { if (s.interno) m = Math.min(m, dist(s.interno, c.P)); }); return m; }
    med.pavimentos.forEach(function (ip) {
      var Rd = L.rede(ip), nome = L.pavs[ip] ? L.pavs[ip].nome : "pavimento " + (ip + 1); if (!Rd) { avisos.push(nome + ": sem ambiente delimitado, nada lançado."); return; }
      var alvo = Rd.lista.slice(), dq = function (e) { return add(e.p, e.dir, 0.15); };
      var exA = ex.acionador.filter(function (e) { return e.pav === ip; }), hA = REG.alturaAcionador.valor;
      var perto = L.extintores.filter(function (e) { return e.pav === ip; });
      var cands = A.candidatos(L, est, aval, ip, serve, hA - 0.07, hA + 0.07).filter(function (c) { return !perto.some(function (e) { return dist(e.p, c.P) < 0.25; }); });   /* não em cima do extintor */
      /* 5.9: perto da rota de fuga e do extintor: esses candidatos pesam mais */
      var peso = function (c) { var p = 1; if (porta(c, ip) <= 2) p += 0.5; if (c.amb.tipo.id === "circulacao") p += 0.25; if (perto.some(function (e) { return dist(e.p, c.P) <= 1.5; })) p += 0.25; return p; };
      var cob = A.cobrir(Rd, alvo, exA.map(dq), cands, REG.distancia.valor, { peso: peso }), novos = cob.escolhidos;
      if (!exA.length && !novos.length && cands.length) novos = [cands[0]];
      novos.forEach(function (c) { por("acionador", "inc-aci", "inc-acionador", "alarme", c, hA, IT + "5.8 e 5.10: todo ponto a até 30 m de um acionador, a " + f2(hA) + " m do piso"); });
      if (cob.descobertas.length) avisos.push(nome + ": " + cob.descobertas.length + " ponto(s) ainda a mais de 30 m de um acionador, sem parede livre perto.");
      var hS = REG.alturaSirene.valor, exS = ex.sirene.filter(function (e) { return e.pav === ip; }), cS = A.candidatos(L, est, aval, ip, serve, hS - 0.07, hS + 0.07);
      var cs = A.cobrir(Rd, alvo, exS.map(dq), cS, REG.raioSirene.valor, { peso: function (c) { return c.amb.tipo.id === "circulacao" ? 1.5 : 1; } });
      cs.escolhidos.forEach(function (c) { por("avisador", "inc-sir", "inc-avisador", "audiovisual", c, hS, IT + "5.7: alarme audível em toda a edificação (um a cada " + REG.raioSirene.valor + " m de percurso é critério RA)"); });
    });
    if (!ex.central.length) {
      var ipE = med.pavimentos[0], best = null, bd = Infinity, h = REG.alturaCentral.valor;
      med.pavimentos.some(function (ip) { if (arr(L.saidas[ip]).some(function (s) { return s.principal && !s.escada; })) { ipE = ip; return true; } return false; });
      var pr = arr(L.saidas[ipE]).filter(function (s) { return s.principal; })[0];
      A.candidatos(L, est, aval, ipE, serve, h - 0.2, h + 0.2).forEach(function (c) {
        if (ops.some(function (p) { return Math.abs(p.y - c.amb.base) < 0.5 && dist([p.x, p.z], c.P) < 0.4; }) || L.extintores.some(function (e) { return e.pav === ipE && dist(e.p, c.P) < 0.45; })) return;
        var d = pr && pr.interno ? dist(pr.interno, c.P) + (pr.amb && pr.amb.id === c.amb.id ? 0 : 5) : 0; if (d < bd) { bd = d; best = c; }
      });
      if (best) por("central", "inc-cen", "inc-central", "central", best, h, IT + "5.6.1 e 5.6.3: central junto da entrada principal, interface a " + f2(h) + " m do piso; manter 1,0 m² livre à frente (5.6.6)");
      else avisos.push("Sem parede livre perto da entrada para a central de alarme.");
    }
    function q(t) { return itens.filter(function (i) { return i.tipo === t; }).length; }
    return { ok: true, L: L, lote: ops.length ? { op: "lote", id: "inc-alarme-" + (o.loteId || Date.now().toString(36)), origem: "inc-alarme", pedido: "Lançar o alarme de incêndio", ops: ops } : null, ops: ops, itens: itens, avisos: avisos, pendencias: PEND.slice(), criterios: REG, resumo: { acionadores: q("acionador"), avisadores: q("avisador"), centrais: q("central") } };
  }
  /* conferência do alarme que está no modelo. Sem nenhuma peça de alarme não diz nada (quem diz se o alarme é exigido é a IT 01) */
  function conferir(o) {
    o = o || {}; var A = dep("IncAuto", "./incauto.js"), G = dep("IncGeo", "./incgeo.js"), out = []; if (!A || !G) return out;
    var L = o.L || A.leitura(o.estado, o.avaliarFam, o.dados || {}), ex = existentes(L, o.estado, o.avaliarFam);
    if (!ex.acionador.length && !ex.sirene.length && !ex.central.length && !ex.detector.length) return out;
    function p(cod, g, t, f, ids) { out.push({ codigo: cod, gravidade: g, texto: t, fonte: f, ids: ids || [] }); }
    ex.acionador.forEach(function (a) { if (a.h != null && (a.h < REG.alturaMin.valor - 1e-6 || a.h > REG.alturaMax.valor + 1e-6)) p("INC_ALARME_ALTURA", "erro", "Acionador a " + f2(a.h) + " m do piso; o permitido é de 0,90 a 1,35 m.", REG.alturaMin.fonte, [a.id]); });
    ex.central.forEach(function (a) { if (a.h != null && (a.h < REG.centralMin.valor - 1e-6 || a.h > REG.centralMax.valor + 1e-6)) p("INC_CENTRAL_ALTURA", "aviso", "Central a " + f2(a.h) + " m do piso; para operar em pé, de 1,40 a 1,60 m.", REG.centralMin.fonte, [a.id]); });
    if (L.ambientes.length) A.medidasDoModelo(L).pavimentos.forEach(function (ip) {
      var nome = L.pavs[ip] ? L.pavs[ip].nome : "pavimento " + (ip + 1), ac = ex.acionador.filter(function (e) { return e.pav === ip; }), Rd = L.rede(ip);
      if (!ac.length) { p("INC_ALARME_SEM_ACIONADOR", "erro", nome + " sem acionador manual.", IT + "5.11"); return; } if (!Rd) return;
      var d = G.distancias(Rd, ac.map(function (e) { return add(e.p, e.dir, 0.15); })), mx = 0; Rd.lista.forEach(function (c) { if (isFinite(d[c])) mx = Math.max(mx, d[c]); });
      if (mx > REG.distancia.valor + 1e-6) p("INC_ALARME_DISTANCIA", "erro", nome + ": há ponto a " + f2(mx) + " m do acionador mais próximo; o máximo é 30 m.", REG.distancia.fonte, ac.map(function (e) { return e.id; }));
    });
    if (!ex.central.length) p("INC_ALARME_SEM_CENTRAL", "erro", "Há peças de alarme no modelo e nenhuma central.", IT + "5.6");
    if (!ex.sirene.length) p("INC_ALARME_SEM_AVISADOR", "erro", "Há peças de alarme no modelo e nenhum avisador sonoro.", IT + "5.7");
    if (ex.detector.length) p("INC_ALARME_NBR17240", "pendente", PEND[0].texto, PEND[0].fonte, ex.detector.map(function (e) { return e.id; }));
    return out;
  }
  var IncAlarme = { gerar: gerar, conferir: conferir, REGRAS: REG };
  global.IncAlarme = IncAlarme;
  if (typeof module !== "undefined" && module.exports) module.exports = IncAlarme;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
