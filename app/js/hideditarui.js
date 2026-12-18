/* =====================================================================
 * hideditarui.js — EDITAR O TUBO na tela (fiação FINA do js/hideditar.js; 01/12/2026, noite do fluxo à mão, frente F3).
 *
 * Onde o usuário acha:
 *  · aba contextual do tubo, painel "Editar" (js/bimfita.js): Dividir · Unir · Estender até · Desvio 45° · Alinhar cota · Inspeção;
 *  · botão direito no tubo (js/gestao.js): os mesmos, e "Dividir aqui" no PONTO clicado na planta.
 * Todo comando abre a MESMA prévia do Traçar automaticamente (js/hidkitui.js): os tubos novos aparecem translúcidos, o cartão diz o que muda
 * e os avisos; Tab troca a opção (desvio: lado A / lado B / por cima / por baixo), Enter aplica num lote (UM Ctrl+Z desfaz), Esc cancela.
 * Seleção: Estender = o 1º tubo selecionado cresce até o 2º (Ctrl+clique); Alinhar cota = o ÚLTIMO selecionado é a referência.
 * UNIR À CONEXÃO (18/12/2026): 1º clique na caixa/ralo (fica estática), 2º no tubo — ele vem até a boca mantendo a inclinação (HidEditar.unirConexao).
 * Caixa com ligados: pergunta A (mover tudo junto) ou B (só o tubo). Esc cancela; a prévia mostra o resumo e um Ctrl+Z desfaz tudo.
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
    /* ---- UNIR À CONEXÃO: a seleção ao vivo (o clique da caixa e o do tubo são só mudanças de seleção, na planta e no 3D) ---- */
    _selPecas: function (c) {
      var b = dep("BIM"), uids = []; try { uids = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { uids = []; }
      var pecas = arr(c && c.estado.instalacoes && c.estado.instalacoes.pecas).map(function (k) { return String(k.id); });
      return uids.map(tirar).filter(function (id, i, a) { return a.indexOf(id) === i && pecas.indexOf(id) >= 0; });
    },
    /* a caixa/ralo que vem como FAMÍLIA (hid-caixa-gordura, hid-caixa-inspecao…) não tem boca de catálogo no motor: avisa NA HORA, não deixa esperando */
    _famCaixaSel: function (c) {
      var b = dep("BIM"), uids = []; try { uids = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { uids = []; }
      var ids = uids.map(tirar);
      return arr(c && c.estado.familias).filter(function (f) { return f && ids.indexOf(String(f.id)) >= 0 && /caixa|ralo/.test(String(f.famId)); }).map(function (f) { return String(f.id); });
    },
    _avisoFamilia: function (ids) {
      U._aviso("Unir à conexão: " + ids.join(", ") + " é caixa de família (gordura/inspeção do catálogo): esta ferramenta une só caixa sifonada e ralo do traçado. Use Ajustar caixa ao tubo (AJ): a caixa desce pelo prolongador até a boca ficar na cota do tubo.");
    },
    /* a peça do traçado que NÃO tem bocas de catálogo (caixa de inspeção 600/300, p.ex.): recusa no 1º clique, não no 2º */
    _semBoca: function (c, idC) {
      var HB = dep("HidBocas"), pk = arr(c && c.estado.instalacoes && c.estado.instalacoes.pecas).filter(function (k) { return String(k.id) === String(idC); })[0];
      if (!pk || !HB || !HB.bocas) return false;
      var bs = []; try { bs = HB.bocas(c.estado, pk) || []; } catch (e) { bs = []; }
      if (bs.length) return false;
      U._aviso("Unir à conexão: a peça " + idC + " não tem bocas de catálogo (só caixa sifonada e ralo têm). Ligue o tubo por Conectar a, ou use Ajustar caixa ao tubo (AJ) para a cota.");
      return true;
    },
    _arm: null,
    _desarmar: function (msg) {
      var a = U._arm; U._arm = null; if (!a) return;
      try { clearInterval(a.timer); } catch (e) {}
      try { if (a.doc) a.doc.removeEventListener("keydown", a.tecla, true); } catch (e2) {}
      if (msg) status(msg);
    },
    _armar: function (idC) {
      U._desarmar();
      var a = { conexao: idC || null, doc: global.document || null };
      a.t0 = Date.now();
      a.tecla = function (ev) { if (ev && (ev.key === "Escape" || ev.keyCode === 27)) U._desarmar("Unir à conexão cancelado."); };   // hid:ok 27 = código da tecla Esc
      try { if (a.doc) a.doc.addEventListener("keydown", a.tecla, true); } catch (e) {}
      a.passo = function () {
        var c = U._ctx(); if (!c) { U._desarmar("Unir à conexão: abra o BIM."); return; }
        if (Date.now() - a.t0 > 180000) { U._desarmar("Unir à conexão: tempo esgotado (3 min) — comece de novo."); return; }   // hid:ok 3 min: tempo-limite da espera pelo 2º clique
        var fs = U._famCaixaSel(c); if (fs.length) { U._desarmar(); U._avisoFamilia(fs); return; }
        var ps = U._selPecas(c), ts = U._sel(c);
        if (!a.conexao) {
          if (ps.length === 1 && !ts.length) { if (U._semBoca(c, ps[0])) { U._desarmar(); return; } a.conexao = ps[0]; status("Conexão " + a.conexao + " fixa (estática). Agora clique no TUBO que vem até ela. Esc cancela."); }
          return;
        }
        if (ts.length >= 1) { var idC2 = a.conexao, idT = ts[0]; U._desarmar(); U.unirConexao(idC2, idT); }
      };
      a.timer = setInterval(a.passo, 150);   // hid:ok 150 ms: a seleção não tem evento, lê-se ao vivo
      U._arm = a;
      status(idC ? "Conexão " + idC + " fixa (estática). Agora clique no TUBO que vem até ela. Esc cancela." : "Unir à conexão: clique na CAIXA ou RALO (ela fica estática); depois no TUBO. Esc cancela.");
      return a;
    },
    unirConexao: function (idC, idT) {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Unir à conexão: abra o BIM."); return null; }
      idC = tirar(idC); idT = tirar(idT);
      var ops = function (modo, boca) { return { modo: modo || "auto", boca: boca || null, avaliarFam: c.avaliarFam, ops: U._hist() }; };
      var r0 = E.unirConexao(c.estado, idC, idT, ops("auto"));
      var modo = "auto", boca = null;
      if (r0 && r0.pergunta) {
        boca = r0.boca;
        var v = U._pedir(r0.mensagem + "\n\n" + r0.opcoes.map(function (o) { return o.texto; }).join("\n") + "\n\nDigite A (mover tudo junto) ou B (ajustar só o tubo). Cancelar não faz nada.", r0.opcoes[0].ok ? "A" : "B");
        if (v == null) { status("Unir à conexão: cancelado."); return null; }
        v = String(v).trim().toUpperCase().charAt(0);
        if (v !== "A" && v !== "B") { U._aviso("Unir à conexão: responda A ou B."); return null; }
        modo = v === "A" ? "tudo" : "tubo";
      }
      return U._abrir(c, "Unir à conexão " + idC, function () { return E.unirConexao(c.estado, idC, idT, ops(modo, boca)); }, 1);
    },
    unirConexaoFita: function () {
      var c = U._ctx(); if (!c) { U._aviso("Unir à conexão: abra o BIM."); return true; }
      var fs = U._famCaixaSel(c); if (fs.length) { U._avisoFamilia(fs); return true; }
      var ps = U._selPecas(c), ts = U._sel(c);
      if (ps.length === 1 && U._semBoca(c, ps[0])) return true;
      if (ps.length === 1 && ts.length === 1) { U.unirConexao(ps[0], ts[0]); return true; }
      U._armar(ps.length === 1 ? ps[0] : null); return true;
    },
    /* a fita: o painel "Editar" da aba do tubo */
    fita: function (acao) {
      var c = U._ctx(); if (!c) return false;
      var sel = U._sel(c);
      if (acao === "estender") { U.estender(); return true; }
      if (acao === "alinhar") { U.alinhar(); return true; }
      if (acao === "unir") { U.unir(null, null); return true; }
      if (acao === "unirconexao") return U.unirConexaoFita();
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
      var psSel = U._selPecas(c); if (psSel.length === 1 && !t.vertical) it.push({ id: "hid-ed-unirconexao", rotulo: "Unir à conexão " + psSel[0], fn: function () { U.unirConexao(psSel[0], id); } });
      if (t.sistema === "esgoto" && !t.vertical) it.push({ id: "hid-ed-inspecao", rotulo: "Ponto de inspeção (tê)", fn: function () { U.inspecao(id, o.ponto || null); } });
      return it;
    }
  };
  global.HidEditarUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
