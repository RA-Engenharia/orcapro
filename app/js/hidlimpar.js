/* =====================================================================
 * hidlimpar.js — TIRAR O TRAÇADO E DEIXAR AS PEÇAS (28/12/2026). Motor PURO, ES5, Node-testável. Global: HidLimpar.
 * Pedido do Rogério: "uma opção para o traçado automático já saber que é para desconsiderar o existente" e "se eu quiser deletar o traçado, seleciono
 * tudo e ele desconsidera as louças e metais".
 *
 * limpar({ estado, ops, avaliarFam, uids?, ambientes?, manterAMao? }) → { ops[], resumo: { tubos, metros, acessorios, pecas, linhas, aMao[] }, vazio }
 *   sem `uids` nem `ambientes` = o projeto inteiro; com `uids` = só o que está na seleção; com `ambientes` = os tubos de dentro desses cômodos.
 * SAI: tubo (e com ele a conexão, que é deduzida da rede), registro do tubo e a peça que o sistema gerou (caixa, ralo, terminal, misturador de embutir, linha da rede).
 * FICA: louça, metal, reservatório, aquecedor, caixa e ralo que a pessoa pôs (são o destino do próximo traçado), a linha de rede que ela desenhou e as
 *   outras disciplinas (elétrica, ar, incêndio, piscina).
 * ⚠ O registro sai ANTES do tubo: tirar o registro emenda as duas metades do tubo; ao contrário, a metade ficava solta no modelo (o mesmo cuidado de
 *   HidAmbiente.limpeza).
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var MARCAS = ["amb", "kit", "rede", "bar", "aq", "predio", "lig"], SIS = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1 };
  function marcada(o) { return MARCAS.some(function (k) { return o[k] != null; }); }
  function idDe(u) { return String(u).replace(/^edit:/, ""); }

  /* quem nasceu de motor (Traçar, kit, rede, barrilete, Ligar): o id e a metade que o registro ou o "partir" criou */
  function origem(ops) {
    var g = {}, pai = {};
    (function v(L, hid) {
      arr(L).forEach(function (o) {
        if (!o) return;
        if (o.op === "lote") { v(o.ops, hid || /^hid/.test(String(o.origem || ""))); return; }
        if (o.op === "acessorio" && o.novoId != null) pai[String(o.novoId)] = String(o.trecho);
        if (o.id == null || o.op === "apagar" || o.op === "desanotar" || o.op === "mover" || o.op === "instAlterar") return;
        g[String(o.id)] = marcada(o) || hid ? 1 : 0;
      });
    })(ops, false);
    function auto(id) { var n = 0; id = String(id); while (g[id] == null && pai[id] != null && n++ < 20) id = pai[id]; return g[id] === 1; }   // hid:ok teto do laço (metade de metade)
    return { auto: auto, marcas: g };
  }
  function reservatorio(estado, avaliarFam) { var m = {}, H = dep("HidBarrilete", "./hidbarrilete.js"); try { arr(H && H.caixas(estado, avaliarFam)).forEach(function (c) { m[String(c.id)] = 1; }); } catch (e) { m.erro = 1; } return m; }

  function limpar(e) {
    e = e || {};
    var est = e.estado || {}, I = est.instalacoes || {}, K = dep("HidKit", "./hidkit.js"), BE = dep("BimEdit", "./bimedit.js"), O = origem(e.ops), ops = [], aMao = [];
    var so = null; if (arr(e.uids).length) { so = {}; e.uids.forEach(function (u) { so[idDe(u)] = 1; }); }
    var ambs = arr(e.ambientes).length ? {} : null; arr(e.ambientes).forEach(function (a) { ambs[idDe(a)] = 1; });
    var aps = {}; arr(e.aparelhos).forEach(function (a) { aps[idDe(a)] = 1; });
    function dentro(p) { var a = null; try { a = K && K._int.ambienteDe(est, p); } catch (x) { a = null; } return !!(a && ambs[String(a.id)]); }
    /* o tubo do cômodo: o meio dele está dentro. ⚠ A coluna que só passa pelo cômodo (vertical de mais de 1,5 m) atende outros: fica */
    function doComodo(t) {
      var dx = t.p1.x - t.p2.x, dz = t.p1.z - t.p2.z, dy = Math.abs(t.p1.y - t.p2.y);
      if (dy > 1.5 && Math.sqrt(dx * dx + dz * dz) < 0.05) return false;   // hid:ok coluna que passa (m)
      return dentro({ x: (t.p1.x + t.p2.x) / 2, y: (t.p1.y + t.p2.y) / 2, z: (t.p1.z + t.p2.z) / 2 });
    }
    function meuSis(o) { return !!SIS[o.sistema] || O.auto(o.id); }
    function vale(o, ehTubo) {
      var id = String(o.id); if (!meuSis(o)) return false;
      if (so) { if (!so[id]) return false; } else if (ambs) { if (!(ehTubo ? doComodo(o) : dentro(o))) return false; }
      return !(e.manterAMao && !O.auto(id));
    }
    /* 1) os tubos que vão sair e os registros deles */
    var sai = {}, metros = 0;
    arr(I.trechos).forEach(function (t) { if (t && t.p1 && t.p2 && vale(t, true)) sai[String(t.id)] = t; });
    var quando = {}, n = 0; (function v(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") v(o.ops); else if (o.op === "acessorio") quando[String(o.id)] = n++; }); })(e.ops);
    var acs = arr(I.acessorios).filter(function (a) { return a && ((so && so[String(a.id)]) || (a.trecho != null && sai[String(a.trecho)])); });
    acs.sort(function (a, b) { return (quando[String(b.id)] || 0) - (quando[String(a.id)] || 0); }).forEach(function (a) { ops.push({ op: "apagar", id: String(a.id) }); });   /* o último posto sai primeiro */
    /* 2) com os registros fora as metades se emendaram: os tubos que sobraram são os que saem */
    var est2 = acs.length && BE ? BE.aplicar(arr(e.ops).concat([{ op: "lote", id: "previa", ops: ops.slice() }])) : est, nT = 0;
    arr(est2.instalacoes && est2.instalacoes.trechos).forEach(function (t) {
      if (!t || !(sai[String(t.id)] || (!so && vale(t, true)))) return;
      var L = Math.sqrt(Math.pow(t.p1.x - t.p2.x, 2) + Math.pow(t.p1.y - t.p2.y, 2) + Math.pow(t.p1.z - t.p2.z, 2));   // hid:ok potência da distância
      ops.push({ op: "apagar", id: String(t.id) }); nT++; metros += L; if (!O.auto(t.id)) aMao.push(String(t.id));
    });
    /* 3) a peça que o sistema gerou; a que a pessoa pôs só sai se for enfeite do tubo (terminal), nunca a caixa nem o ralo dela */
    var nP = 0, CAIXA = /^(caixa_|ralo_|reservatorio|espera)/;
    arr(I.pecas).forEach(function (p) {
      if (!p || !vale(p, false)) return; if (!O.auto(p.id) && CAIXA.test(String(p.peca))) return;
      ops.push({ op: "apagar", id: String(p.id) }); nP++;
    });
    /* 4) a família que o sistema pôs (caixa de gordura, de inspeção): nunca louça, metal nem reservatório */
    var res = reservatorio(est, e.avaliarFam);
    arr(est.familias).forEach(function (f) {
      var id = String(f.id); if (O.marcas[id] !== 1 || res[id] || res.erro || !/^hid-(caixa-(sifonada|gordura|inspecao)|ralo)/.test(String(f.famId))) return;
      if (so ? !so[id] : ambs ? !dentro(f) : false) return;
      ops.push({ op: "apagar", id: id }); nP++;
    });
    /* 4b) o misturador de embutir que o sistema montou (js/hidmistura.js): sai com os tubos dele e o chuveiro volta a ter os dois pontos de água. Ficando, ele prendia o chuveiro no
       ponto de água misturada e o próximo traçado não achava onde ligar. O que a pessoa pôs à mão (sem a marca) fica, como todo metal */
    var HMF = dep("HidMistFam", "./hidmistfam.js"), doMist = {}; (function v(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") v(o.ops); else if (o.op === "trecho" && o.mist != null) doMist[String(o.id)] = String(o.mist); }); })(e.ops);
    arr(est.familias).forEach(function (f) {
      var id = String(f.id), pt = f.inst && f.inst.Ponto; if (!HMF || !HMF.ehMisturador(f.famId) || O.marcas[id] !== 1 || !pt) return;
      var meus = arr(I.trechos).filter(function (t) { return doMist[String(t.id)] === String(pt); }); if (meus.length ? !meus.every(function (t) { return sai[String(t.id)]; }) : !!(so || ambs)) return;
      ops.push({ op: "apagar", id: id, mist: String(pt) }); nP++; if (arr(est.familias).some(function (g) { return String(g.id) === String(pt); })) ops.push({ op: "instancia", id: String(pt), inst: { Misturador_externo: false }, mist: String(pt) });
    });
    /* 5) a linha da rede externa que o Traçar propôs (a desenhada à mão leva "redeN" e fica) */
    var nL = 0; if (!ambs) arr(est.hidRedes).forEach(function (r) { var id = String(r.id); if (/^rede-auto/.test(id) && (!so || so[id])) { ops.push({ op: "apagar", id: id }); nL++; } });
    return { ops: ops, vazio: !ops.length, resumo: { tubos: nT, metros: Math.round(metros * 100) / 100, acessorios: acs.length, pecas: nP, linhas: nL, aMao: aMao } };   // hid:ok arredondamento a cm
  }

  var HidLimpar = { limpar: limpar, origem: origem };
  if (typeof module !== "undefined" && module.exports) module.exports = HidLimpar;
  global.HidLimpar = HidLimpar;
})(typeof window !== "undefined" ? window : globalThis);
