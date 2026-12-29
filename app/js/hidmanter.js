/* =====================================================================
 * hidmanter.js — O QUE A PESSOA AJUSTOU À MÃO FICA; O TRAÇAR COMPLETA O RESTO (26/12/2026, item C4). Motor PURO, ES5, Node-testável.
 *
 * ⚠ ROTEIRO DO DEFEITO: a pessoa trocava a posição de UM tubo de água do banheiro que o Traçar tinha feito e, no Traçar seguinte, só havia duas
 * saídas: "Refazer" (o ajuste dela sumia) ou "Não" (o cômodo inteiro ficava parado, sem o chuveiro que ela tinha acabado de pôr).
 * Regra: a trava vale por CÔMODO e por SISTEMA. Mexeu na água fria do banheiro → a água fria dele fica como está e o esgoto é refeito.
 *   · a ventilação ajustada segura também o esgoto do cômodo: ela nasce num tubo de esgoto;
 *   · do sistema travado fica o que está LIGADO (do aparelho até a caixa ou a coluna, e o que está emendado nisso: a espera da máquina, a saída da
 *     caixa de gordura) e tudo o que a pessoa mexeu; a sobra solta sai;
 *   · o aparelho que ficou sem ligação (o que ela apagou, o que acabou de entrar) é o que o Traçar completa.
 * Conta como ajuste à mão a edição feita FORA dos lotes do projeto inteligente (Traçar, kit, Corrigir, Dimensionar levam origem "hid…"): sem isso
 * o DN acertado pelo Dimensionar travava a casa inteira.
 *   · o barrilete, a rede externa e a água quente são de uma peça só: ajustou um tubo deles, ficam inteiros (e com a rede fica o esgoto dos cômodos).
 * A trava também se liga e desliga no tubo (travaTraco "1"/"0"): "0" solta até o tubo que foi ajustado.
 *
 *   editados({ ops, inteligente(l) }) → { amb{}, rede{}, bar{}, aq{}: id → "editado" | "travado"; livres{id}: soltos pela pessoa }
 *   manter({ ops, estado, avaliarFam, alvos, aparelhos, editados: o de cima }) → { algum, ids{} (não saem), conta{} (o kit e a rede: levam a água, mas não são
 *          travados), esperas{id: a ponta do cômodo como era antes de a rede externa emendar nela}, sistemas[{ sistema, mexidos[], apagados[], fica (nº de peças), soltos[] }], ventilacao[tubos que ficam], naRede{aparelho} }
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var MARCAS = ["amb", "kit", "rede", "bar", "aq", "predio", "lig"], EDITA = { instAlterar: 1, mover: 1, apagar: 1, acessorio: 1, trecho: 1 };
  function marcada(o) { return MARCAS.some(function (k) { return o[k] != null; }); }

  /* a lista plana, na ordem em que o editor aplica, com "mao" = a op veio da pessoa */
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function dPtSeg(p, a, b) { var ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, L2 = ux * ux + uy * uy + uz * uz, k = L2 ? Math.max(0, Math.min(1, ((p.x - a.x) * ux + (p.y - a.y) * uy + (p.z - a.z) * uz) / L2)) : 0; return d3(p, { x: a.x + ux * k, y: a.y + uy * k, z: a.z + uz * k }); }
  function toca(p, t) { return dPtSeg(p, t.p1, t.p2) <= 0.03; }   // hid:ok 3 cm: as pontas se encontram (o mesmo do js/hidjaligado.js)
  function plana(ops, inteligente) {
    var out = [];
    (function v(L, hid) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") { v(o.ops, hid || (inteligente ? !!inteligente(o) : /^hid/.test(String(o.origem || "")))); return; } out.push({ o: o, mao: !hid && !marcada(o) }); }); })(ops, false);
    return out;
  }
  function soTrava(o) { return o.op === "instAlterar" && o.travaTraco !== undefined && Object.keys(o).every(function (k) { return k === "op" || k === "id" || k === "travaTraco"; }); }

  /* quem está travado: vale a ÚLTIMA palavra sobre cada peça gerada (refeita pelo Traçar = começa de novo, sem trava) */
  function marcaDe(o) { return o.rede != null ? "rede" : (o.bar != null ? "bar" : (o.aq != null ? "aq" : (o.amb != null ? "amb" : null))); }
  function editados(e) {
    var st = {}, gerada = {}, dono = {}, livres = {};
    plana(e && e.ops, e && e.inteligente).forEach(function (x) {
      var o = x.o, id = o.id != null ? String(o.id) : null;
      if (o.op === "acessorio" && o.novoId != null) dono[String(o.novoId)] = String(o.trecho);
      if (!x.mao) {
        if (id == null || o.mist != null || o.mistDe != null) return;   /* o misturador (js/hidmistura.js) só apara o tubo: quem ajustou o ramal à mão continua com a trava dele */
        if (o.op === "apagar") { delete st[id]; delete livres[id]; return; }
        var m = marcaDe(o); if (m && (o.op === "trecho" || o.op === "peca")) { gerada[id] = m; delete st[id]; delete livres[id]; }
        return;
      }
      if (o.op === "instAlterar" && o.travaTraco !== undefined && id != null) { if (String(o.travaTraco) === "1") { st[id] = "travado"; delete livres[id]; } else { delete st[id]; livres[id] = 1; } if (soTrava(o)) return; }
      if (!EDITA[o.op]) return;
      if (o.op === "acessorio") { var t = o.trecho != null ? String(o.trecho) : null; t = dono[t] || t; if (t && gerada[t] && !st[t]) { st[t] = "editado"; delete livres[t]; } return; }
      if (id == null) return;
      var g = gerada[id] ? id : (dono[id] && gerada[dono[id]] ? dono[id] : null); if (g && st[id] !== "travado") { st[id] = "editado"; delete livres[id]; }
    });
    var out = { amb: {}, rede: {}, bar: {}, aq: {}, livres: livres };
    Object.keys(st).forEach(function (id) { var m = gerada[id] || gerada[dono[id]]; if (m) out[m][id] = st[id]; });
    return out;
  }

  /* o que fica, dos cômodos em `alvos` (ids de ambiente: a marca amb das peças) */
  function manter(e) {
    e = e || {};
    var out = { ids: {}, conta: {}, esperas: {}, sistemas: [], ventilacao: [], naRede: {}, algum: false }, K = dep("HidKit", "./hidkit.js"), HJL = dep("HidJaLigado", "./hidjaligado.js");
    var ed = (e.editados && e.editados.amb) || {}, redeAj = Object.keys((e.editados && e.editados.rede) || {}).length > 0, alvo = {}, doKit = {}, daRede = {}, doBar = {}, espera = {}; arr(e.alvos).forEach(function (a) { alvo[String(a)] = 1; });
    var apar = {}; arr(e.aparelhos).forEach(function (a) { apar[String(a)] = 1; });
    if (!K || !HJL || !(Object.keys(ed).length || redeAj)) return out;
    var est = e.estado || {}, I = est.instalacoes || {}, defs = {}, metade = {}, vivos = {};
    arr(I.trechos).concat(arr(I.pecas), arr(I.acessorios), arr(est.familias)).forEach(function (t) { if (t && t.id != null) vivos[String(t.id)] = t; });
    arr(K.achatar(e.ops)).forEach(function (o) {
      if (!o || o.id == null || o.op === "apagar") return;
      if (o.op === "acessorio" && o.novoId != null) metade[String(o.novoId)] = String(o.trecho);
      if (o.kit != null && apar[String(o.kit)]) [o.id, o.novoId].forEach(function (id) { if (id != null) doKit[String(id)] = 1; });
      if (o.bar != null) [o.id, o.novoId].forEach(function (id) { if (id != null) doBar[String(id)] = 1; });
      if (o.rede != null) [o.id, o.novoId].forEach(function (id) { if (id != null) daRede[String(id)] = 1; });
      if (o.amb != null && o.ambParte !== "reaproveitada" && alvo[String(o.amb)] && (o.op === "trecho" || o.op === "peca" || o.op === "acessorio" || o.op === "familia" || o.op === "anotar" || o.op === "criar")) defs[String(o.id)] = o;
      if (o.op === "trecho" && o.redeParte === "espera" && o.esperaOriginal) espera[String(o.id)] = o.esperaOriginal; else if (o.op === "trecho") delete espera[String(o.id)];
    });
    function sisDe(id) { var t = vivos[id] || defs[id]; if (!t) return null; if (t.sistema) return String(t.sistema); if (defs[id] && defs[id].op === "familia") return "esgoto";   /* a caixa de gordura que o Traçar propôs */
      var tr = t.trecho != null ? String(t.trecho) : null; tr = tr && (vivos[tr] || defs[tr] || vivos[metade[tr]]); return tr && tr.sistema ? String(tr.sistema) : null; }
    function meu(id) { return !!defs[id] || (metade[id] != null && !!defs[raiz(id)]); }
    function raiz(id) { var n = 0; while (metade[id] != null && n++ < 20) id = metade[id]; return id; }   // hid:ok teto do laço (metades de metades)
    /* o ventilador primário (o tubo da fachada) é refeito pelo Traçar no mesmo lugar: sozinho, não quer dizer que o cômodo tem ventilação */
    function ventViva(id) { return !!vivos[id] && sisDe(id) === "ventilacao" && defs[id].op === "trecho" && (defs[id].ambParte !== "ventilacao_primaria" || !!ed[id]); }
    var trava = {}; Object.keys(ed).forEach(function (id) { if (!meu(id)) return; var s = sisDe(id); if (s) (trava[s] = trava[s] || []).push(id); });
    if (redeAj && !trava.esgoto) trava.esgoto = [];   /* o ramal da rede nasce na ponta do esgoto do cômodo: um não anda sem o outro */
    if (!Object.keys(trava).length) return out;
    out.algum = true;
    if (trava.ventilacao && !trava.esgoto && Object.keys(defs).some(ventViva)) trava.esgoto = [];   /* apagou a ventilação toda: o esgoto não tem por que ficar preso */
    /* os tubos do sistema travado passam a valer como desenho da pessoa: quem está ligado por eles está pronto */
    var ger = {}; arr(K.achatar(e.ops)).forEach(function (o) {
      if (!o || o.id == null || o.op === "apagar" || o.ambParte === "reaproveitada" || !marcada(o)) return;
      [o.id, o.novoId].forEach(function (id) { if (id == null) return; id = String(id); var s = sisDe(id), conta = !!s && !!trava[s] && (meu(id) || !!doKit[id] || (s === "esgoto" && !!daRede[id])); if (!conta) ger[id] = 1; else if (!meu(id)) out.conta[id] = 1; });
    });
    var JL = HJL.analisar({ estado: est, avaliarFam: e.avaliarFam, gerados: ger }), AG = HJL.agua ? HJL.agua({ estado: est, avaliarFam: e.avaliarFam, gerados: ger, barrilete: doBar }) : { aparelhos: {}, tubos: {} };
    function fica(id) { id = String(id); if (!meu(id)) return; out.ids[id] = 1; out.ids[raiz(id)] = 1; }
    var R = null; function rede() { var BI = dep("BimInst", "./biminst.js"); if (!R) R = BI ? { lig: arr(BI.rede(est, e.avaliarFam).ligacoes), PC: BI.PECAS || {} } : { lig: [], PC: {} }; return R; }
    /* o que está emendado na cadeia entra junto; a ponta que ficou sem nada depois do que a pessoa apagou sai */
    function emendados(sis, cadeia) {
      var tr = arr(I.trechos).filter(function (t) { return t && t.p1 && t.p2 && t.sistema === sis; }), dentro = {}, mudou = true, pc = arr(I.pecas).filter(function (k) { return k && k.sistema === sis; }), fams = {}, porFam = {};
      tr.forEach(function (t) { var id = String(t.id); if (cadeia[id] || (out.ids[id] && meu(id))) dentro[id] = t; });
      rede().lig.forEach(function (l) { if (l.famInst == null) return; (porFam[String(l.famInst)] = porFam[String(l.famInst)] || []).push(String(l.trecho)); });
      function naPeca(k, p) { return Math.sqrt((k.x - p.x) * (k.x - p.x) + (k.z - p.z) * (k.z - p.z)) <= Number((R.PC[k.peca] || {}).captura || 0) && Math.abs(Number(k.y || 0) - p.y) <= 1.5; }   // hid:ok 1,5 m: a peça do andar dele (o mesmo do js/hidjaligado.js)
      while (mudou) {
        mudou = false;
        pc.forEach(function (k) { var id = String(k.id); if (out.ids[id] || !meu(id)) return; if (Object.keys(dentro).some(function (x) { return naPeca(k, dentro[x].p1) || naPeca(k, dentro[x].p2); })) { fica(id); mudou = true; } });
        Object.keys(porFam).forEach(function (f) { if (fams[f] || !(meu(f) || out.conta[f]) || !porFam[f].some(function (x) { return dentro[x]; })) return; fams[f] = 1; fica(f); mudou = true; });
        tr.forEach(function (t) {
          var id = String(t.id); if (dentro[id] || !(meu(id) || out.conta[id])) return;
          var liga = Object.keys(dentro).some(function (x) { var o = dentro[x]; return toca(t.p1, o) || toca(t.p2, o) || toca(o.p1, t) || toca(o.p2, t); }) || pc.some(function (k) { return out.ids[String(k.id)] && (naPeca(k, t.p1) || naPeca(k, t.p2)); }) || Object.keys(fams).some(function (f) { return porFam[f].indexOf(id) >= 0; });
          if (liga) { dentro[id] = t; if (meu(id)) fica(id); mudou = true; }
        });
      }
      mudou = true;
      while (mudou) {
        mudou = false;
        Object.keys(dentro).forEach(function (id) {
          var t = dentro[id]; if (cadeia[id] || !meu(id) || ed[id] || ed[raiz(id)]) return;
          var solta = [t.p1, t.p2].some(function (p, i) {
            if (t.continua === (i ? "p2" : "p1") || t.continua === true) return false;
            return !tr.some(function (o) { return o !== t && (dentro[String(o.id)] || !ger[String(o.id)] || doBar[String(o.id)]) && (toca(p, o) || (toca(o.p1, t) && d3(o.p1, p) <= 0.03) || (toca(o.p2, t) && d3(o.p2, p) <= 0.03)); })   // hid:ok 3 cm: as pontas se encontram
              && !rede().lig.some(function (l) { return String(l.trecho) === id && d3(l, p) <= 0.06; }) && !pc.some(function (k) { return naPeca(k, p); });   // hid:ok 6 cm: a boca da peça
          });
          if (solta) { delete dentro[id]; delete out.ids[id]; mudou = true; }
        });
      }
    }
    if (trava.esgoto) {
      Object.keys(JL.tubos).forEach(fica); Object.keys(JL.pecas).forEach(fica); emendados("esgoto", JL.tubos);
      Object.keys(defs).forEach(function (id) { if (defs[id].op === "anotar" || defs[id].op === "criar") out.ids[id] = 1; });   /* o furo no baldrame e o shaft são deste esgoto */
      Object.keys(espera).forEach(function (id) { if (out.ids[id] && !ed[id]) out.esperas[id] = espera[id]; });
      Object.keys(JL.aparelhos).forEach(function (a) { var f = JL.aparelhos[a].fim; if (f && daRede[String(f.id)]) out.naRede[a] = 1; });   /* o destino é da rede externa, que o Traçar refaz */
    }
    if (trava.agua_fria) { Object.keys(AG.tubos).forEach(fica); emendados("agua_fria", AG.tubos); }
    if (trava.ventilacao) { out.ventilacao = Object.keys(defs).filter(ventViva); if (out.ventilacao.length) Object.keys(defs).forEach(function (id) { if (vivos[id] && sisDe(id) === "ventilacao" && defs[id].ambParte !== "ventilacao_primaria") fica(id); }); }   /* apagou a ventilação toda: não há o que manter, o Traçar faz outra */
    Object.keys(trava).forEach(function (s) { trava[s].forEach(function (id) { if (vivos[id]) fica(id); }); });
    /* o registro e o ralo que estão num tubo que fica, ficam */
    Object.keys(defs).forEach(function (id) { var o = defs[id]; if (o.op === "acessorio" && vivos[id] && (out.ids[String(o.trecho)] || out.ids[raiz(String(o.trecho))])) out.ids[id] = 1; });
    ["agua_fria", "esgoto", "ventilacao"].concat(Object.keys(trava)).filter(function (s, i, L) { return trava[s] && L.indexOf(s) === i; }).forEach(function (s) {
      var lig = s === "agua_fria" ? AG : (s === "esgoto" ? JL : null), dentro = lig ? lig.tubos : null;
      out.sistemas.push({ sistema: s, mexidos: trava[s].filter(function (id) { return !!vivos[id]; }), apagados: trava[s].filter(function (id) { return !vivos[id]; }),
        fica: Object.keys(out.ids).filter(function (id) { return !!vivos[id] && sisDe(id) === s; }).length, soltos: dentro ? trava[s].filter(function (id) { return vivos[id] && (I.trechos || []).indexOf(vivos[id]) >= 0 && !dentro[id]; }) : [] });
    });
    return out;
  }

  /* ⚠ A PEÇA NOVA NUNCA LEVA O NOME DE UMA QUE FICOU (26/12/2026). Roteiro do defeito: a pessoa trocou o DN do ramal do chuveiro (…-af-1) e apagou o do lavatório; o Traçar
     fazia o do lavatório numerando de novo a partir do 1, e gravar um tubo com id que já existe SUBSTITUI o que está lá: o ramal ajustado sumia e o do lavatório tomava o
     lugar dele. A nova passa ao próximo número livre, e o que a cita dali em diante (registro, metade do tubo, avisos) vai junto. */
  var CRIA = { trecho: 1, peca: 1, acessorio: 1, familia: 1, anotar: 1, criar: 1 };
  function desencontrar(r, ids, ops) {
    var mapa = {}, algum = false, usados = {}, K = dep("HidKit", "./hidkit.js");
    if (!r || !ids || !arr(r.ops).length || !K) return mapa;
    arr(K.achatar(arr(ops).concat(r.ops))).forEach(function (o) { if (o) [o.id, o.novoId].forEach(function (id) { if (id != null) usados[String(id)] = 1; }); });
    function livre(id) { var m = /^(.*?)(\d+)([a-z]*)$/.exec(id), n = m ? Number(m[2]) : 1, q; do { n++; q = m ? m[1] + n + m[3] : id + "-" + n; } while (usados[q]); usados[q] = 1; return q; }   // hid:ok grupos da expressão: nome, número, letra
    function troca(x) { if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) x[i] = troca(x[i]); return x; } if (x && typeof x === "object") { Object.keys(x).forEach(function (k) { x[k] = troca(x[k]); }); return x; } return typeof x === "string" && mapa[x] ? mapa[x] : x; }
    (function v(L) { arr(L).forEach(function (o) {
      if (!o) return; if (o.op === "lote") { v(o.ops); return; }
      if (CRIA[o.op] && o.ambParte !== "reaproveitada") ["id", "novoId"].forEach(function (k) { var id = o[k] != null ? String(o[k]) : null; if (id && ids[id] && !mapa[id]) { mapa[id] = livre(id); algum = true; } });
      if (algum && o.ambParte !== "reaproveitada") troca(o);
    }); })(r.ops);
    if (algum) [r.avisos, r.pendencias].forEach(function (L) { arr(L).forEach(function (p) { if (p) { troca(p.elementos); troca(p.acao); } }); });
    return mapa;
  }

  var HidManter = { VERSAO: 1, editados: editados, manter: manter, desencontrar: desencontrar, soTrava: soTrava };   // hid:ok número da versão do módulo
  global.HidManter = HidManter;
  if (typeof module !== "undefined" && module.exports) module.exports = HidManter;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
