/* =====================================================================
 * hidsubstituir.js — SUBSTITUIR A CONEXÃO POR OUTRA DO CATÁLOGO (motor puro, ES5, Node-testável; 26/12/2026). Global: HidSubstituir.
 *
 * Pedido 162 do RT da RA: "clico nele, aí ele vai aparecer o catálogo de opções que eu posso substituir, mostrando ali por foto"; "quando eu tiver um T de
 * esgoto e quiser que o T vire um Y, para não estrangular ali"; "quero que o joelho vire um joelho de visita".
 *
 *   opcoes(estado, famAval, no, { rede })       → { ok, no, itens:[{ id, tipo, nome, foto, ok, atual, motivo, faz }], auto }
 *   aplicar(estado, famAval, no, id, { rede })  → { ok, op, P, nome } | { ok:false, motivo }        (UMA op: um Ctrl+Z desfaz)
 *
 * Nada de regra nova aqui: cada opção é o motor que já existia, e ele mesmo simula a rede antes de oferecer —
 *   troca no lugar .... HidSelecao.compativeis / trocar (joelho, curva, joelho com visita, 2 × 45°, tê → Y);
 *   abrir uma saída ... HidLados.abrir (joelho → tê; na água, tê → cruzeta); no esgoto, o tê aberto já sai virado em Y;
 *   tê de inspeção .... na emenda, a própria peça do nó; no joelho e no tê, no tubo deitado ao lado (HidEditar.inspecao).
 * ⚠ A opção que não serve APARECE, apagada, com o motivo: some-la faria a pessoa procurar uma peça que ela sabe que existe.
 * Teste: node tools/test-hid-substituir.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HS() { return dep("HidSelecao", "./hidselecao.js"); }
  function HL() { return dep("HidLados", "./hidlados.js"); }
  function HE() { return dep("HidEditar", "./hideditar.js"); }
  function HC() { return dep("HidComponentes", "./biminstcomponentes.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function d3(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
  var TOL_NO = 0.021;      // hid:ok o raio de "mesmo nó" do motor (BimInst.TOL)
  var PERTO = 0.30;        // hid:ok distância de desenho do tê de inspeção até a conexão (m): cabe a mão e a peça do lado
  var GRAV = /^(esgoto|pluvial)$/;

  function foto(material, tipo) { var G = dep("HidGaleria", "./hidgaleria.js"), f = null; try { f = G ? G.foto({ material: material, tipo: tipo }) : null; } catch (e) { f = null; } return f ? { src: f.src, origem: f.origem } : null; }
  function lote(ops, pedido) { return { op: "lote", id: "sub" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "substituir", pedido: pedido, ops: ops }; }
  function opsDe(op) { return op && op.op === "lote" ? arr(op.ops) : (op ? [op] : []); }
  function minuscula(s) { s = txt(s); return s.charAt(0).toLowerCase() + s.slice(1); }

  /* joelho (ou curva) de esgoto → abre a entrada em linha com a saída e já vira Y */
  function abrirEmY(estado, famAval, no, i, o) {
    var a = HL().abrir(estado, no, i, 0, o); if (!a.ok) return a;
    var e2 = HS().simular(estado, [a.op]), R = null; try { R = BI().rede(e2, famAval || null); } catch (e) { R = null; }
    var n2 = R ? HC().noEm(R, no, 0.05) : null; if (!n2) return { ok: false, motivo: "a rede não montou o nó" };   // hid:ok 5 cm: o mesmo nó depois da op
    var y = HS().planoY(e2, famAval, n2); if (!y.ok) return y;
    return { ok: true, op: lote(opsDe(a.op).concat(y.ops), "Trocar o joelho por junção de 45°"), P: y.no, tipo: y.tipo, nome: y.nome };
  }
  /* o tê de inspeção no tubo deitado que chega (ou sai) da conexão */
  function inspecaoPerto(estado, famAval, no) {
    var ts = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return arr(no.ramos).some(function (r) { return String(r) === String(t.id); }) && !t.vertical && t.comprimentoH > PERTO; }), ult = "não há tubo deitado com espaço junto desta conexão", i, r;
    ts.sort(function (a, b) { return (d3(b.p2, no) <= TOL_NO ? 1 : 0) - (d3(a.p2, no) <= TOL_NO ? 1 : 0); });   /* primeiro o que CHEGA: a inspeção a montante alcança a peça */
    for (i = 0; i < ts.length; i++) {
      r = HE().inspecao(estado, ts[i].id, { distancia: Math.min(PERTO, ts[i].comprimento / 2), daPonta: d3(ts[i].p2, no) <= TOL_NO ? "p2" : "p1" }, { avaliarFam: famAval });
      if (r.ok) return { ok: true, op: lote(r.ops, "Tê de inspeção junto da conexão"), P: r.ponto };
      ult = r.motivo;
    }
    return { ok: false, motivo: ult };
  }

  function montar(estado, famAval, no, o) {
    var I = BI(), S = HS(), L = HL(), itens = [], mat = no.material, grav = GRAV.test(txt(no.sistema)), auto = false;
    function por(x) {
      var ja = itens.filter(function (y) { return y.tipo === x.tipo; })[0];
      if (ja) { if (ja.ok || !x.ok) return; itens.splice(itens.indexOf(ja), 1); }
      x.nome = x.nome || I.nomeConexao(x.tipo, mat); x.foto = foto(mat, x.foto || x.tipo); itens.push(x);
    }
    arr(S.compativeis(estado, famAval, no)).forEach(function (c) {
      if (c.tipo === "auto") { auto = true; return; }
      var y = c.tipo === "y", dois = c.tipo === "duplo45";
      /* ⚠ o ramal menor a 90° já se chama "junção de redução" na rede: o Y dele é outra opção, não a peça atual */
      por({ id: "tr:" + c.tipo, tipo: y && c.peca === no.tipo ? "y" : (y ? c.peca : c.tipo), foto: y ? c.peca : (dois ? "joelho45" : null), nome: dois ? "Dois joelhos de 45°" : (y ? I.nomeConexao(c.peca, mat) + (c.peca === no.tipo ? " a 45°" : "") : null), ok: c.ok, atual: c.atual, motivo: c.motivo,
        faz: c.atual ? "" : (y ? "O ramal passa a entrar a 45° (com um joelho de 45°). A linha não sai do lugar." : (dois ? "O canto vira dois desvios de 45° com um tubo entre eles." : (c.tipo === "joelho90_visita" ? "A boca de visita fica fechada com plug, contado na lista." : ""))) });
    });
    if (arr(no.ramos).length) {
      var La = null; try { La = L ? L.lados(estado, no, o) : null; } catch (eL) { La = null; }
      if (La && La.ok) La.saidas.forEach(function (s, i) {
        if (grav && /^te/.test(s.tipo)) {
          var y = abrirEmY(estado, famAval, no, i, o);
          por({ id: "aby:" + i, tipo: "juncao", ok: y.ok, motivo: y.motivo, faz: "Abre uma entrada em linha com a saída, e o tubo que chega entra a 45°." });
        }
        por({ id: "ab:" + i, tipo: s.tipo, ok: true, faz: "Abre mais uma saída, com um tubo curto para você continuar." });
      });
    }
    if (grav && txt(no.sistema) === "esgoto" && !/^te_inspecao$/.test(no.tipo)) {
      var ins = noInspecao(estado, famAval, no); por({ id: "insp", tipo: "te_inspecao", ok: ins.ok, motivo: ins.motivo, faz: ins.junto ? "Entra no tubo, a " + Math.round(PERTO * 100) + " cm desta conexão." : "" });
    }
    /* as peças do esgoto que a pessoa procura e que ali não servem: aparecem com o motivo */
    if (grav && no.dn) {
      if (/^(joelho|curva)/.test(no.tipo) && I.visitaDn) por({ id: "nao", tipo: "joelho90_visita", ok: false, motivo: I.visitaDn(mat, Number(no.dn)) ? "Serve no canto de 90°." : "No catálogo só existe em DN 100 (série normal, visita DN 50; série reforçada, visita DN 75)." });
      por({ id: "nao", tipo: "juncao", ok: false, motivo: "Serve onde um ramal entra na linha." });
      por({ id: "nao", tipo: "juncao_reducao", ok: false, motivo: "Serve quando o ramal tem diâmetro menor que o da linha." });
    }
    itens.sort(function (a, b) { return (b.atual ? 2 : 0) + (b.ok ? 1 : 0) - (a.atual ? 2 : 0) - (a.ok ? 1 : 0); });
    return { ok: true, no: no, itens: itens, auto: auto };
  }
  /* na emenda (dois tubos em linha) a peça do nó vira o tê de inspeção; nas outras, ele entra no tubo ao lado */
  function noInspecao(estado, famAval, no) {
    if (/^luva/.test(no.tipo) && no.juntaDe == null) {
      var I = BI(), r = I.pecaLinhaExiste("te_inspecao", no.material, no.dn) ? HC().opsForcar(estado, no, "te_inspecao") : { ok: false, motivo: "Não existe em DN " + no.dn + " no catálogo." };
      return r.ok ? { ok: true, op: r.op, P: no } : r;
    }
    var p = inspecaoPerto(estado, famAval, no); p.junto = true; return p;
  }
  function serve(no) {
    if (!no || !no.tipo) return "Clique numa conexão da rede.";
    if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(txt(no.sistema))) return "Vale para conexão hidrossanitária.";
    return BI() && HS() && HC() ? null : "O motor de conexões ainda não carregou.";
  }
  function opcoes(estado, famAval, no, o) { var m = serve(no); return m ? { ok: false, motivo: m, itens: [] } : montar(estado, famAval, no, o || {}); }
  function aplicar(estado, famAval, no, id, o) {
    var m = serve(no), q = txt(id).split(":"), r = null, I = BI(); if (m) return { ok: false, motivo: m };
    if (q[0] === "tr" || q[0] === "auto") { r = HS().trocar(estado, famAval, no, q[0] === "auto" ? "auto" : q[1]); if (r.ok) { r.P = r.P || no; r.nome = q[0] === "auto" ? "a conexão automática" : (r.tipoDepois ? I.nomeConexao(r.tipoDepois, no.material) : (q[1] === "duplo45" ? "dois joelhos de 45°" : I.nomeConexao(q[1], no.material))); } }
    else if (q[0] === "aby") { r = abrirEmY(estado, famAval, no, +q[1], o || {}); }
    else if (q[0] === "ab") { r = HL().abrir(estado, no, +q[1], 0, o || {}); if (r.ok) r.P = no; }
    else if (q[0] === "insp") { r = noInspecao(estado, famAval, no); if (r.ok) r.nome = I.nomeConexao("te_inspecao", no.material); }
    if (!r) return { ok: false, motivo: "Esta peça não serve neste ponto." };
    if (!r.ok) return { ok: false, motivo: r.motivo };
    return { ok: true, op: r.op, P: { x: r.P.x, y: r.P.y, z: r.P.z }, nome: minuscula(r.nome) };
  }
  var HidSubstituir = { VERSAO: 1, opcoes: opcoes, aplicar: aplicar };
  global.HidSubstituir = HidSubstituir;
  if (typeof module !== "undefined" && module.exports) module.exports = HidSubstituir;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
