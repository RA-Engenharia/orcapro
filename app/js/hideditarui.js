/* =====================================================================
 * hideditarui.js — EDITAR O TUBO na tela (fiação FINA do js/hideditar.js; 01/12/2026, noite do fluxo à mão, frente F3).
 *
 * Onde o usuário acha:
 *  · aba contextual do tubo, painel "Editar" (js/bimfita.js): Dividir · Unir · Estender até · Desvio 45° · Alinhar cota · Inspeção;
 *  · botão direito no tubo (js/gestao.js): os mesmos, e "Dividir aqui" no PONTO clicado na planta.
 * Todo comando abre a MESMA prévia do Traçar automaticamente (js/hidkitui.js): os tubos novos aparecem translúcidos, o cartão diz o que muda
 * e os avisos; Tab troca a opção (desvio: lado A / lado B / por cima / por baixo), Enter aplica num lote (UM Ctrl+Z desfaz), Esc cancela.
 * Seleção: Estender = o 1º tubo selecionado cresce até o 2º (Ctrl+clique); Alinhar cota = o ÚLTIMO selecionado é a referência.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n) { return global[n] || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function tirar(uid) { return String(uid == null ? "" : uid).replace(/^edit:/, ""); }
  function cmTxt(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa

  var U = {
    VERSAO: 1, afastCm: null, compCm: 30,   // hid:ok o padrão da parte deslocada (HidEditar.COMP_DESLOCADO)
    ultimo: null, perguntar: null,
    /* só com a prévia hidro — o mesmo critério do Subir/descer trecho */
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _ctx: function () { var K = dep("HidKitUI"); return K && K._ctx ? K._ctx() : null; },
    /* o histórico de ops do editor: o id de um tubo apagado não pode voltar num pedaço novo (BimInst.idLivre) */
    _hist: function () { try { return global.BIM && global.BIM.editarOps ? global.BIM.editarOps() : []; } catch (e) { return []; } },
    _trechoDe: function (c, id) { return c ? arr(c.estado.instalacoes && c.estado.instalacoes.trechos).filter(function (t) { return String(t.id) === String(id); })[0] || null : null; },
    /* os tubos selecionados, NA ORDEM da seleção (só os que são trechos) */
    _sel: function (c) {
      var b = dep("BIM"), uids = []; try { uids = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { uids = []; }
      return uids.map(tirar).filter(function (id, i, a) { return a.indexOf(id) === i && !!U._trechoDe(c, id); });
    },
    /* pergunta um texto (a e2e e o teste trocam por uma função) */
    _pedir: function (texto, padrao) {
      if (typeof U.perguntar === "function") return U.perguntar(texto, padrao);
      try { return global.prompt ? global.prompt(texto, String(padrao == null ? "" : padrao)) : null; } catch (e) { return null; }
    },
    _num: function (v) { if (v == null) return NaN; var n = Number(String(v).replace(",", ".").trim()); return isFinite(n) ? n : NaN; },
    _aviso: function (t) { status(t); toast(t, "aviso"); },

    /* abre a PRÉVIA de um resultado do motor. gerar(i) devolve o resultado da opção i (ou null); n = quantas opções o Tab alterna */
    _abrir: function (c, titulo, gerar, n, i0) {
      var K = dep("HidKitUI"); if (!K || !K._planoCorrigir) { U._aviso(titulo + ": a prévia do hidro não carregou."); return null; }
      n = n || 1; var idx = i0 || 0, r = gerar(idx);
      /* a 1ª opção não serve: tenta as outras; se nenhuma serve, diz o motivo da primeira */
      var primeira = r, k = 0;
      while ((!r || !r.ok) && ++k < n) { idx = (idx + 1) % n; r = gerar(idx); }
      if (!r || !r.ok) { var m = (primeira && primeira.motivo) || "não foi possível."; U.ultimo = primeira; U._aviso(titulo + ": " + m); return null; }
      U.ultimo = r;
      var P = K._planoCorrigir(c, { ops: r.ops, textos: [r.mensagem], mudados: r.ids, apagados: r.apagados, restam: [] }, titulo);
      P.prefixo = "hideditar";
      arr(r.avisos).forEach(function (t) { P.avisos.push({ texto: t, elementos: r.ids }); });
      if (n > 1) {
        P.opcoes = n; P.indice = idx;
        P.alternar = function () {
          var j = idx, rj = null, t = 0;
          do { j = (j + 1) % n; rj = gerar(j); t++; } while ((!rj || !rj.ok) && t < n);
          if (!rj || !rj.ok || j === idx) { status(titulo + ": não há outra opção que sirva."); return false; }
          var c2 = U._ctx() || c; U._abrir(c2, titulo, gerar, n, j); return true;
        };
      }
      if (K._plano) K.cancelarTracado();   // uma prévia por vez
      K._plano = P; K._planoUids = [];
      K._previa(P.ops); K._cardMostrar(P);
      status("Prévia: " + r.mensagem + "." + (n > 1 ? " Tab troca a opção (" + (idx + 1) + " de " + n + ")." : "") + " Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
      return P;
    },

    /* ---------------------------------------------------------------- os comandos */
    dividir: function (uid, ponto, distCm) {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Dividir tubo: abra o BIM."); return null; }
      var id = tirar(uid), t = U._trechoDe(c, id); if (!t) { U._aviso("Dividir tubo: selecione um tubo."); return null; }
      var onde;
      if (distCm != null) { var d = Number(distCm); onde = d < 0 ? { distancia: -d / 100, daPonta: "p2" } : { distancia: d / 100, daPonta: "p1" }; }   // hid:ok cm → m
      else if (ponto) onde = { ponto: ponto };
      else {
        var v = U._pedir("Dividir o tubo " + id + " (tem " + cmTxt(t.comprimento) + " cm) a quantos cm da ponta inicial? (valor negativo conta da ponta final)", cmTxt(t.comprimento / 2));
        if (v == null || v === "") return null;
        var n = U._num(v); if (!isFinite(n) || n === 0) { U._aviso("Dividir tubo: informe os cm (maior que zero)."); return null; }
        onde = n < 0 ? { distancia: -n / 100, daPonta: "p2" } : { distancia: n / 100, daPonta: "p1" };   // hid:ok cm → m
      }
      return U._abrir(c, "Dividir tubo " + id, function () { return E.dividir(c.estado, id, onde, { avaliarFam: c.avaliarFam, ops: U._hist() }); }, 1);
    },
    unir: function (uid, uid2) {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Unir tubos: abra o BIM."); return null; }
      var sel = U._sel(c), a = tirar(uid), b = uid2 != null ? tirar(uid2) : null;
      if (!a && sel.length) a = sel[0];
      if (b == null && sel.length >= 2) b = sel.filter(function (x) { return x !== a; })[0] || null;
      if (!a) { U._aviso("Unir tubos: selecione os dois tubos (o 2º com Ctrl+clique) ou um tubo que encosta noutro."); return null; }
      return U._abrir(c, "Unir tubos", function () { return E.unir(c.estado, a, b, { avaliarFam: c.avaliarFam }); }, 1);
    },
    estender: function () {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Estender até: abra o BIM."); return null; }
      var sel = U._sel(c); if (sel.length < 2) { U._aviso("Estender até: selecione o tubo que cresce e, com Ctrl+clique, o tubo até onde ele vai; depois use Estender até."); return null; }
      return U._abrir(c, "Estender " + sel[0] + " até " + sel[1], function () { return E.estender(c.estado, sel[0], sel[1], { avaliarFam: c.avaliarFam, ops: U._hist() }); }, 1);
    },
    desvio: function (uid, ponto) {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Desvio 45°: abra o BIM."); return null; }
      var id = tirar(uid) || U._sel(c)[0], t = U._trechoDe(c, id); if (!t) { U._aviso("Desvio 45°: selecione um tubo deitado."); return null; }
      var padrao = E._int.afastamentoPadrao(t), af = U.afastCm == null ? Math.round(padrao * 1000) / 10 : U.afastCm;   // hid:ok m → cm com 1 casa
      var v1 = U._pedir("Desvio de 45° no tubo " + id + ": afastamento do eixo, em cm (padrão: 2 raios + folga)", String(af).replace(".", ","));
      if (v1 == null) return null;
      var a = v1 === "" ? af : U._num(v1); if (!isFinite(a) || !(a > 0)) { U._aviso("Desvio 45°: informe o afastamento em cm (maior que zero)."); return null; }
      var v2 = U._pedir("Comprimento da parte deslocada (reta paralela), em cm", String(U.compCm).replace(".", ","));
      if (v2 == null) return null;
      var cc = v2 === "" ? U.compCm : U._num(v2); if (!isFinite(cc) || !(cc > 0)) { U._aviso("Desvio 45°: informe o comprimento em cm (maior que zero)."); return null; }
      U.afastCm = a; U.compCm = cc;
      var pressao = t.sistema === "agua_fria" || t.sistema === "agua_quente";
      var modos = [["lateral", 1, "pelo lado A"], ["lateral", -1, "pelo lado B"]].concat(pressao ? [["cima", 1, "por cima"], ["baixo", 1, "por baixo"]] : []);
      var onde = ponto ? { ponto: ponto } : {};
      return U._abrir(c, "Desvio de 45° — " + id, function (i) {
        var m = modos[i]; return E.desvio(c.estado, id, onde, { modo: m[0], lado: m[1], afastamento: a / 100, comprimento: cc / 100, avaliarFam: c.avaliarFam, ops: U._hist() });   // hid:ok cm → m
      }, modos.length);
    },
    alinhar: function () {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Alinhar cota: abra o BIM."); return null; }
      var sel = U._sel(c); if (sel.length < 2) { U._aviso("Alinhar cota: selecione os tubos de água e, por último (Ctrl+clique), o tubo de referência; depois use Alinhar cota."); return null; }
      var ref = sel[sel.length - 1], lista = sel.slice(0, sel.length - 1), modos = ["centro", "topo", "fundo"], rot = ["pelo eixo", "pelo topo", "pelo fundo"];
      return U._abrir(c, "Alinhar cota ao " + ref, function (i) { return E.alinharCota(c.estado, lista, ref, { modo: modos[i], avaliarFam: c.avaliarFam }); }, 3);
    },
    inspecao: function (uid, ponto) {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Ponto de inspeção: abra o BIM."); return null; }
      var id = tirar(uid) || U._sel(c)[0], t = U._trechoDe(c, id); if (!t) { U._aviso("Ponto de inspeção: selecione um tubo de esgoto deitado."); return null; }
      var onde = ponto ? { ponto: ponto } : {};
      return U._abrir(c, "Ponto de inspeção — " + id, function () { return E.inspecao(c.estado, id, onde, { avaliarFam: c.avaliarFam }); }, 1);
    },
    /* a fita: o painel "Editar" da aba do tubo */
    fita: function (acao) {
      var c = U._ctx(); if (!c) return false;
      var sel = U._sel(c);
      if (acao === "estender") { U.estender(); return true; }
      if (acao === "alinhar") { U.alinhar(); return true; }
      if (acao === "unir") { U.unir(null, null); return true; }
      if (!sel.length) { U._aviso("Selecione um tubo antes (aba Tubo › Editar)."); return true; }
      if (acao === "dividir") U.dividir(sel[0]);
      else if (acao === "desvio") U.desvio(sel[0]);
      else if (acao === "inspecao") U.inspecao(sel[0]);
      else return false;
      return true;
    },
    /* o botão direito no tubo: o = { uid, ponto: {x, z} (planta) } */
    itensMenu: function (o) {
      o = o || {}; if (!o.uid || !U._ativo()) return [];
      var c = U._ctx(); if (!c) return [];
      var id = tirar(o.uid), t = U._trechoDe(c, id), E = dep("HidEditar"); if (!t || !E) return [];
      if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(t.sistema)) return [];
      var sel = U._sel(c), nSel = sel.indexOf(id) >= 0 ? sel.length : 1, it = [];
      it.push({ id: "hid-ed-dividir", rotulo: o.ponto ? "Dividir tubo aqui" : "Dividir tubo…", fn: function () { U.dividir(id, o.ponto || null); } });
      it.push({ id: "hid-ed-unir", rotulo: nSel >= 2 ? "Unir os tubos selecionados" : "Unir com o tubo vizinho", fn: function () { U.unir(id, null); } });
      if (nSel >= 2 && sel.indexOf(id) === 0) it.push({ id: "hid-ed-estender", rotulo: "Estender até o outro tubo selecionado", fn: function () { U.estender(); } });
      if (!t.vertical) it.push({ id: "hid-ed-desvio", rotulo: "Desvio de 45°…", fn: function () { U.desvio(id, o.ponto || null); } });
      if (nSel >= 2) it.push({ id: "hid-ed-alinhar", rotulo: "Alinhar cota (referência: o último selecionado)", fn: function () { U.alinhar(); } });
      if (t.sistema === "esgoto" && !t.vertical) it.push({ id: "hid-ed-inspecao", rotulo: "Ponto de inspeção (tê)", fn: function () { U.inspecao(id, o.ponto || null); } });
      return it;
    }
  };
  global.HidEditarUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
