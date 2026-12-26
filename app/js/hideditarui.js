/* =====================================================================
 * hideditarui.js — EDITAR O TUBO na tela (fiação FINA do js/hideditar.js; 01/12/2026, noite do fluxo à mão, frente F3).
 *
 * Onde o usuário acha:
 *  · aba contextual do tubo, painel "Editar" (js/bimfita.js): Dividir · Unir · Estender até · Desvio 45° · Alinhar cota · Inspeção;
 *  · botão direito no tubo (js/gestao.js): os mesmos, e "Dividir aqui" no PONTO clicado na planta.
 * Todo comando abre a MESMA prévia do Traçar automaticamente (js/hidkitui.js): os tubos novos aparecem translúcidos, o cartão diz o que muda
 * e os avisos; Tab troca a opção (desvio: lado A / lado B / por cima / por baixo), Enter aplica num lote (UM Ctrl+Z desfaz), Esc cancela.
 * Seleção: Estender = o 1º tubo selecionado cresce até o 2º (Ctrl+clique); Alinhar cota = o ÚLTIMO selecionado é a referência.
 * UNIR À CONEXÃO (18/12/2026): 1º clique no que fica ESTÁTICO (caixa, ralo, conexão ou aparelho), 2º no tubo — ele vem até a boca mantendo a inclinação (HidEditar.unirConexao).
 * Com ligados (ou se A mexer na inclinação de algum tubo): pergunta A (mover tudo junto) ou B (só o tubo, que muda a inclinação dele) — num DIÁLOGO com um botão por opção
 * (a impossível desabilitada, com o motivo) e Cancelar; Esc cancela, Enter não escolhe. Na descida com o tubo abaixo da mínima a pergunta é "manter" × "ir à mínima".
 * Esc cancela; a prévia mostra o resumo e um Ctrl+Z desfaz tudo. Os testes respondem pelo gancho HidEditarUI.escolher(pergunta) → modo | null.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n) { return global[n] || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function tirar(uid) { return String(uid == null ? "" : uid).replace(/^edit:/, ""); }
  var PREVIA = { porCima: true, destaque: true, cor: 0xff6d00, emissivo: 0xb34700 };   /* a prévia do desvio: laranja forte, visível de longe */
  function cmTxt(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa

  var U = {
    VERSAO: 1, afastCm: null, compCm: 30,   // hid:ok o padrão da parte deslocada (HidEditar.COMP_DESLOCADO)
    ultimo: null, perguntar: null,
    /* GANCHO dos testes (Node, e2e sem clique): function (pergunta) → o modo escolhido ("tudo" | "tubo" | "manter" | "minima") ou null (cancela). Sem ele abre o diálogo com botões. */
    escolher: null,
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
      if (typeof U.perguntar !== "function" && global.document && global.document.body) return U._desvioJanela(c, id, t, ponto);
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
    /* A JANELA DO DESVIO (26/12/2026): antes eram duas perguntas do navegador e o Tab. Agora os quatro lados à vista (o que não dá aparece apagado, com o
       motivo), as duas medidas digitadas e a prévia refeita a cada mudança. Enter aplica num lote (um Ctrl+Z desfaz), Esc cancela. */
    MODOS_DESVIO: [["lateral", 1, "Pelo lado A"], ["lateral", -1, "Pelo lado B"], ["cima", 1, "Por cima"], ["baixo", 1, "Por baixo"]],
    _desvioSimular: function (c, id, ponto, afCm, compCm) {
      var E = dep("HidEditar"), t = U._trechoDe(c, id);
      return U.MODOS_DESVIO.map(function (m) {
        var r = E.desvio(c.estado, id, ponto ? { ponto: ponto } : {}, { modo: m[0], lado: m[1], afastamento: isFinite(afCm) ? afCm / 100 : undefined, comprimento: compCm / 100, avaliarFam: c.avaliarFam, ops: U._hist() });   // hid:ok cm → m
        var mot = r.ok ? "" : r.motivo;
        if (!r.ok && m[0] !== "lateral" && t && (t.sistema === "esgoto" || t.sistema === "pluvial")) mot += " Por cima ou por baixo, um dos dois trechos a 45° teria de subir e o caimento deixaria de valer.";
        return { modo: m[0], lado: m[1], rotulo: m[2], r: r, motivo: mot };
      });
    },
    _desvioFechar: function () {
      var j = U._dv; U._dv = null; if (!j) return;
      U._garras(true);
      var K = dep("HidKitUI"); if (K && K._previa) K._previa(null);
      try { global.removeEventListener("keydown", j.tecla, true); } catch (e) {}
      if (j.el && j.el.parentNode) j.el.parentNode.removeChild(j.el);
    },
    /* os pegadores da seleção ficam no meio do tubo, bem em cima do desvio: saem enquanto a janela está aberta */
    _garras: function (ver) { var d = global.document; if (!d || !d.querySelectorAll) return; [].slice.call(d.querySelectorAll(".bim-inst-con")).forEach(function (e) { e.style.visibility = ver ? "" : "hidden"; }); },
    /* "Água fria DN 25": na tela o tubo se chama pelo sistema e pelo diâmetro, nunca pelo código interno */
    _nomeTubo: function (t) { var B = dep("BimInst"), s = B && B.SISTEMAS ? B.SISTEMAS[t.sistema] : null; return (s && s.nome ? s.nome : String(t.sistema)) + " DN " + t.dn; },
    /* o lado dito por quem olha a tela: projeta o tubo e o deslocamento na vista ativa (planta/corte ou 3D) */
    _ladoNaTela: function (t, lado) {
      var L = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2)), reserva = lado > 0 ? "Por um lado" : "Pelo outro lado";
      if (!(L > 0)) return reserva;
      var m = { x: (t.p1.x + t.p2.x) / 2, y: (t.p1.y + t.p2.y) / 2, z: (t.p1.z + t.p2.z) / 2 };
      var n = { x: m.x - (t.p2.z - t.p1.z) / L * 0.3 * lado, y: m.y, z: m.z + (t.p2.x - t.p1.x) / L * 0.3 * lado };
      var a = null, b = null, d = global.document;
      try {
        var tela = d && d.querySelector ? d.querySelector('.bim-tela[data-ativa="1"]') : null, vid = tela ? tela.getAttribute("data-vista") : null;
        if (vid && vid !== "3d" && global.Bim2D && global.BimInstCon && BimInstCon.noDesenho) { var def = Bim2D.def(vid); a = BimInstCon.noDesenho(def, m); b = BimInstCon.noDesenho(def, n); }
        else if (global.BIM && BIM.telaDe) { a = BIM.telaDe(m.x, m.y, m.z); b = BIM.telaDe(n.x, n.y, n.z); }
      } catch (e) {}
      if (!a || !b) return reserva;
      var dx = b.x - a.x, dy = b.y - a.y;
      if (!(Math.abs(dx) + Math.abs(dy) > 0)) return reserva;
      if (Math.abs(dx) >= Math.abs(dy)) return dx < 0 ? "Pela esquerda" : "Pela direita";
      if (vid && vid !== "3d") return dy < 0 ? "Para o alto da folha" : "Para o pé da folha";
      return dy < 0 ? "Por trás" : "Pela frente";
    },
    _desvioJanela: function (c, id, t, ponto) {
      var E = dep("HidEditar"), K = dep("HidKitUI"), d = global.document; if (!E || !K) { U._aviso("Desvio 45°: a prévia do hidro não carregou."); return null; }
      if (K._plano) K.cancelarTracado();
      U._desvioFechar();
      /* sem medida digitada, cada lado usa o SEU mínimo (por cima pede mais que pelo lado): o campo mostra o do lado escolhido */
      var digitado = U.afastCm != null, af = digitado ? U.afastCm : Math.round(E._int.afastamentoPadrao(t) * 1000) / 10;   // hid:ok m → cm com 1 casa
      var el = d.createElement("div"); el.id = "hid-desvio"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Desvio de 45°");
      el.style.cssText = "position:fixed;right:16px;top:170px;z-index:100000;width:min(320px,calc(100vw - 32px));max-height:70vh;overflow:auto;background:var(--rv-painel-bg,var(--card,#fff));color:var(--rv-painel-tx,var(--texto,#1a1a1a));border:1px solid var(--rv-linha-forte,#b4b4b4);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.22);padding:10px 12px;font-size:12.5px";
      var campo = function (k, rot, v) { return '<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px">' + rot + '<input type="text" inputmode="decimal" data-dv-campo="' + k + '" value="' + String(v).replace(".", ",") + '" style="width:72px;text-align:right;padding:3px 6px;font:inherit"></label>'; };
      el.innerHTML = '<div style="font-weight:700;margin-bottom:6px">Desvio de 45° — ' + String(U._nomeTubo(t)).replace(/[<>&"]/g, "") + '</div><div data-dv="modos" style="display:grid;grid-template-columns:1fr 1fr;gap:6px"></div>' +
        campo("af", "Afastamento do eixo (cm)", af) + campo("cp", "Parte deslocada (cm)", U.compCm) +
        '<div data-dv="texto" aria-live="polite" style="margin-top:8px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px"><button type="button" class="btn btn-sm" data-dv="cancelar">Cancelar</button><button type="button" class="btn btn-sm btn-primary" data-dv="aplicar">Aplicar</button></div>';
      d.body.appendChild(el);
      var j = { el: el, c: c, id: id, ponto: ponto, idx: 0, lista: [], t: null };
      /* as frases do motor na língua da janela: sem o código do tubo, sem "Tab" (o lado se troca no botão) e sem "lado A/B" */
      var nome = U._nomeTubo(t), nomeMin = nome.charAt(0).toLowerCase() + nome.slice(1), lados = { A: U._ladoNaTela(t, 1), B: U._ladoNaTela(t, -1) };
      var fala = function (m) {
        return String(m).replace("; Tab troca de lado", "").replace(/pelo lado ([AB])/g, function (x, k) { return lados[k].toLowerCase(); })
          .split("tubo " + id + " ").join("tubo de " + nomeMin + " ").split("tubo " + id + ":").join("tubo de " + nomeMin + ":");
      };
      var q = function (s) { return el.querySelector(s); };
      var pintar = function () {
        var a = U._num(q('[data-dv-campo="af"]').value), cp = U._num(q('[data-dv-campo="cp"]').value), caixa = q('[data-dv="modos"]'), tx = q('[data-dv="texto"]');
        caixa.innerHTML = ""; tx.textContent = ""; j.lista = [];
        if (!digitado) a = NaN;
        if ((digitado && !(a > 0)) || !(cp > 0)) { K._previa(null); tx.textContent = "Informe o afastamento e a parte deslocada em cm (maior que zero)."; q('[data-dv="aplicar"]').disabled = true; return; }
        if (digitado) U.afastCm = a;
        U.compCm = cp;
        j.lista = U._desvioSimular(j.c, id, ponto, a, cp);
        if (!j.lista[j.idx].r.ok) { for (var k = 0; k < j.lista.length; k++) if (j.lista[k].r.ok) { j.idx = k; break; } }
        var motivos = {};
        lados = { A: U._ladoNaTela(t, 1), B: U._ladoNaTela(t, -1) };
        j.lista.forEach(function (m, k) { if (m.modo === "lateral") m.rotulo = lados[m.lado > 0 ? "A" : "B"]; });
        j.lista.forEach(function (m, k) {
          var b = d.createElement("button"); b.type = "button"; b.className = "btn btn-sm" + (k === j.idx && m.r.ok ? " btn-primary" : ""); b.setAttribute("data-dv-modo", m.modo + (m.modo === "lateral" ? (m.lado > 0 ? "A" : "B") : ""));
          b.textContent = m.rotulo; b.setAttribute("aria-pressed", k === j.idx && m.r.ok ? "true" : "false");
          if (!m.r.ok) { var mot = fala(m.motivo); b.disabled = true; b.title = mot; b.style.opacity = ".45"; (motivos[mot] = motivos[mot] || []).push(m.rotulo); }
          b.addEventListener("click", function () { j.idx = k; pintar(); });
          /* passar o mouse (ou o foco) num lado mostra por onde ele vai, antes de escolher */
          var ver = function (q) { return function () { if (q.r.ok) K._previa(q.r.ops, PREVIA); }; };
          var volta = function () { var s = j.lista[j.idx]; if (s && s.r.ok) K._previa(s.r.ops, PREVIA); };
          b.addEventListener("mouseenter", ver(m)); b.addEventListener("focus", ver(m)); b.addEventListener("mouseleave", volta); b.addEventListener("blur", volta);
          caixa.appendChild(b);
        });
        var sel = j.lista[j.idx];
        if (!digitado && sel.r.ok) q('[data-dv-campo="af"]').value = String(Math.round(sel.r.afastamento * 1000) / 10).replace(".", ",");   // hid:ok m → cm com 1 casa
        var linha = function (txt, cor) { var p = d.createElement("div"); p.style.marginTop = "4px"; if (cor) p.style.color = cor; p.textContent = txt; tx.appendChild(p); };
        if (sel.r.ok) { linha(fala(sel.r.mensagem) + "."); arr(sel.r.avisos).forEach(function (w) { linha(fala(w), "var(--erro,#b42318)"); }); K._previa(sel.r.ops, PREVIA); }
        else K._previa(null);
        Object.keys(motivos).forEach(function (m) { linha(motivos[m].join(" e ") + ": " + m, "var(--texto-fraco,#5b6b7c)"); });
        q('[data-dv="aplicar"]').disabled = !sel.r.ok;
      };
      var aplicar = function () {
        var sel = j.lista[j.idx]; if (!sel || !sel.r.ok) return false;
        var r = sel.r, c2 = U._ctx() || j.c, P = K._planoCorrigir(j.c, { ops: r.ops, textos: [fala(r.mensagem)], mudados: r.ids, apagados: r.apagados, restam: [] }, "Desvio de 45° — " + nome);
        P.prefixo = "hideditar"; U.ultimo = r; U._desvioFechar(); K._plano = P; K._planoUids = [];
        K.aplicarTracado(); return !!c2;
      };
      j.tecla = function (e) {
        if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); U._desvioFechar(); status("Desvio cancelado: nada mudou."); }
        else if (e.key === "Enter" && !(e.target && e.target.tagName === "BUTTON")) { e.preventDefault(); e.stopImmediatePropagation(); aplicar(); }
      };
      global.addEventListener("keydown", j.tecla, true);
      el.addEventListener("input", function (e) { if (e.target && e.target.getAttribute("data-dv-campo") === "af") digitado = true; if (j.t) clearTimeout(j.t); j.t = setTimeout(pintar, 250); });
      q('[data-dv="cancelar"]').addEventListener("click", function () { U._desvioFechar(); status("Desvio cancelado: nada mudou."); });
      q('[data-dv="aplicar"]').addEventListener("click", aplicar);
      U._dv = j; U._garras(false); pintar();
      return j;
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
    /* O 1º CLIQUE ACEITA TUDO que tem ponto de ligação: peça do traçado (caixa sifonada, ralo), caixa/ralo/aparelho de FAMÍLIA com conector hidráulico e a CONEXÃO
       deduzida da rede (joelho, tê, junção, luva…; o uid dela é "edit:cx…"). Devolve os ids selecionados que servem. */
    _selPecas: function (c) {
      var b = dep("BIM"), uids = []; try { uids = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { uids = []; }
      var ins = (c && c.estado.instalacoes) || {}, pecas = arr(ins.pecas).map(function (k) { return String(k.id); }), fams = arr(c && c.estado.familias).map(function (f) { return String(f.id); });
      var ids = uids.map(tirar).filter(function (id, i, a) { return a.indexOf(id) === i && !U._trechoDe(c, id); });
      return ids.filter(function (id) {
        if (pecas.indexOf(id) >= 0) return true;
        if (fams.indexOf(id) >= 0) return U._conectoresDe(c, id).length > 0;
        return /^cx/.test(id) && !!U._conexaoDe(c, id);
      });
    },
    /* os pontos de ligação hidráulicos (água/esgoto/pluvial/ventilação) da família */
    _conectoresDe: function (c, id) {
      var B = dep("BimInst"); if (!B || !B.conectoresDoEstado) return [];
      var cs = []; try { cs = B.conectoresDoEstado(c.estado, c.avaliarFam) || []; } catch (e) { cs = []; }
      return cs.filter(function (k) { return String(k.famInst) === String(id) && k.sistema && ((B.SISTEMAS || {})[k.sistema] || {}).grupo !== "eletrica"; });
    },
    _conexaoDe: function (c, id) {
      var UI = dep("BimInstUI"), B = dep("BimInst"), R = UI ? UI._ultimaRede : null;
      if (!R && B && B.rede) { try { R = B.rede(c.estado, c.avaliarFam); } catch (e) { R = null; } }
      return R ? arr(R.conexoes).filter(function (x) { return String(x.id) === String(id); })[0] || null : null;
    },
    /* o elemento que NÃO tem onde ligar tubo: recusa no 1º clique, não no 2º */
    _semBoca: function (c, idC) {
      var HB = dep("HidBocas"), ins = (c && c.estado.instalacoes) || {}, pk = arr(ins.pecas).filter(function (k) { return String(k.id) === String(idC); })[0];
      if (!pk) return false;   // família (já filtrada por ter conector) e conexão: sempre têm onde ligar
      if (!HB || !HB.bocas) return false;
      var bs = []; try { bs = HB.bocas(c.estado, pk) || []; } catch (e) { bs = []; }
      if (bs.length) return false;
      U._aviso("Unir à conexão: a peça " + idC + " não tem bocas de catálogo (a caixa de inspeção 600/300 não tem). Para a cota dela use Ajustar caixa ao tubo (AJ).");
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
        var ps = U._selPecas(c), ts = U._sel(c);
        if (!a.conexao) {
          if (ps.length === 1 && !ts.length) { if (U._semBoca(c, ps[0])) { U._desarmar(); return; } a.conexao = ps[0]; status("Elemento " + a.conexao + " fixo (estático). Agora clique no TUBO que vem até ele. Esc cancela."); }
          return;
        }
        if (ts.length >= 1) { var idC2 = a.conexao, idT = ts[0]; U._desarmar(); U.unirConexao(idC2, idT); }
      };
      a.timer = setInterval(a.passo, 150);   // hid:ok 150 ms: a seleção não tem evento, lê-se ao vivo
      U._arm = a;
      status(idC ? "Elemento " + idC + " fixo (estático). Agora clique no TUBO que vem até ele. Esc cancela." : "Unir à conexão: clique na caixa, ralo, conexão ou aparelho (fica estático); depois no TUBO. Esc cancela.");
      return a;
    },
    /* A PERGUNTA A/B (UB, 19/12/2026): um DIÁLOGO com a mensagem (com os números), um botão por opção (a impossível fica desabilitada e mostra o motivo) e Cancelar.
       Esc cancela; Enter NÃO escolhe (o foco nasce no corpo da janela, nunca num botão). A janela é a do gerenciador único (js/janflut.js): arrasta e redimensiona.
       cb(modo | null) — com o gancho U.escolher (testes) responde na hora; com o diálogo, quando a pessoa clicar. */
    _escolher: function (r0, cb) {
      var ops = arr(r0.opcoes);
      if (typeof U.escolher === "function") { var m = null; try { m = U.escolher(r0); } catch (e) { m = null; } cb(m == null ? null : String(m)); return; }
      var d = global.document, JF = global.JanelasFlut;
      if (!d || !JF || typeof JF.abrir !== "function") {   /* sem janela (ambiente sem tela): o texto A/B de antes */
        var rots = ops.map(function (o) { return String(o.texto || "").split(" ")[0].toUpperCase(); });
        var v = U._pedir(r0.mensagem + "\n\n" + ops.map(function (o) { return o.texto; }).join("\n") + "\n\nDigite " + rots.join(", ") + ". Cancelar não faz nada.", "");   /* U3: nenhuma resposta vem escrita: quem escolhe é a pessoa */
        if (v == null) { cb(null); return; }
        var i = rots.indexOf(String(v).trim().toUpperCase());
        if (i < 0 || !ops[i] || !ops[i].ok) { U._aviso("Unir à conexão: responda " + rots.join(", ") + " (a opção que dá)."); cb(null); return; }
        cb(ops[i].modo); return;
      }
      U._fecharDialogo();
      var feito = false, el = null;
      /* ⚠ Esc fecha ESTA janela mesmo que outra flutuante esteja por cima na lista do gerenciador (ele fecha só a do topo: a e2e viu o Esc cair noutra e a pergunta ficar aberta) */
      var aoEsc = function (ev) { if (ev && (ev.key === "Escape" || ev.keyCode === 27)) { try { ev.stopPropagation(); } catch (eS) {} fim(null); } };   // hid:ok 27 = código da tecla Esc
      function fim(modo) { if (feito) return; feito = true; try { global.removeEventListener("keydown", aoEsc, true); } catch (eR) {} var e2 = el; el = null; U._dlg = null; try { if (e2 && JF.fechar) JF.fechar("hid-unirconexao-escolha"); } catch (e0) {} cb(modo); }
      function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); }
      if (!d.getElementById("hu-ab-css")) {
        var st = d.createElement("style"); st.id = "hu-ab-css";
        st.textContent = ".hu-ab{outline:none;padding:4px 2px}.hu-ab p{margin:0 0 10px}.hu-ab .hu-op{display:block;width:100%;text-align:left;white-space:normal;margin:0 0 8px;line-height:1.35}" +
          ".hu-ab .hu-op[disabled]{opacity:.55;cursor:not-allowed}.hu-ab .hu-bt{display:flex;justify-content:flex-end;margin-top:4px}";
        d.head.appendChild(st);
      }
      var html = '<div class="hu-ab" tabindex="-1" data-hu-ab><p>' + esc(r0.mensagem) + "</p>" +
        ops.map(function (o) { return '<button type="button" class="btn hu-op" data-hu-modo="' + esc(o.modo) + '"' + (o.ok ? "" : ' disabled aria-disabled="true"') + ">" + esc(o.texto) + "</button>"; }).join("") +
        '<div class="hu-bt"><button type="button" class="btn ghost" data-hu-cancelar>Cancelar</button></div></div>';
      el = JF.abrir({ tipo: "hid-unirconexao-escolha", id: "hid-unirconexao-escolha", titulo: "Unir à conexão — escolha", html: html, largura: 540, destacavel: false, aoFechar: function () { fim(null); } });   // hid:ok 540 px: largura da janela
      if (!el) { cb(null); return; }   /* a janela não abriu: nenhum ouvinte de Esc foi registrado (antes ele ficava preso na janela do navegador para sempre) */
      global.addEventListener("keydown", aoEsc, true);   /* na JANELA (fase de captura): chega antes de qualquer atalho do BIM que trate o Esc; só DEPOIS de a janela abrir */
      if (feito) { try { global.removeEventListener("keydown", aoEsc, true); } catch (eR2) {} return; }
      U._dlg = el;
      el.addEventListener("click", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest("button") : null; if (!b || b.disabled) return;
        if (b.hasAttribute("data-hu-cancelar")) { fim(null); return; }
        var m = b.getAttribute("data-hu-modo"); if (m) fim(m);
      });
      /* Enter não escolhe sozinho (só o botão que a pessoa focou de propósito) e não vaza para a prévia/atalhos do BIM */
      el.addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter" && ev.keyCode !== 13) return;   // hid:ok 13 = código da tecla Enter
        var alvo = ev.target && ev.target.tagName ? String(ev.target.tagName).toLowerCase() : "";
        if (alvo !== "button") ev.preventDefault();
        ev.stopPropagation();
      }, true);
      var corpo = el.querySelector("[data-hu-ab]"); try { if (corpo && corpo.focus) corpo.focus(); } catch (eF) {}
      status("Unir à conexão: escolha A ou B na janela. Esc cancela.");
    },
    _dlg: null,
    _fecharDialogo: function () {
      var e = U._dlg; if (!e) return;
      try { if (global.JanelasFlut && global.JanelasFlut.fechar) global.JanelasFlut.fechar("hid-unirconexao-escolha"); } catch (e0) {}
      U._dlg = null;
    },
    unirConexao: function (idC, idT) {
      var c = U._ctx(), E = dep("HidEditar"); if (!c || !E) { U._aviso("Unir à conexão: abra o BIM."); return null; }
      idC = tirar(idC); idT = tirar(idT);
      var ops = function (cx, modo, boca) { return { modo: modo || "auto", boca: boca || null, avaliarFam: cx.avaliarFam, ops: U._hist() }; };
      function abrirPrevia(cx, modo, boca) {
        return U._abrir(cx, "Unir à conexão " + idC, function () { return E.unirConexao(cx.estado, idC, idT, ops(cx, modo, boca)); }, 1);
      }
      var r0 = E.unirConexao(c.estado, idC, idT, ops(c, "auto"));
      if (!(r0 && r0.pergunta)) return abrirPrevia(c, "auto", null);
      var saida = null, boca = r0.boca;
      U._escolher(r0, function (modo) {
        if (modo == null) { status("Unir à conexão: cancelado."); return; }
        var c2 = U._ctx(); if (!c2) { U._aviso("Unir à conexão: abra o BIM."); return; }   /* o modelo pode ter mudado enquanto a janela esteve aberta */
        saida = abrirPrevia(c2, modo, boca);
      });
      return saida;
    },
    unirConexaoFita: function () {
      var c = U._ctx(); if (!c) { U._aviso("Unir à conexão: abra o BIM."); return true; }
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
    /* há um tubo DEITADO na seleção? (o botão Desvio 45° da aba Hidrossanitário fica apagado sem ele) */
    temTuboDeitado: function () {
      var b = dep("BIM"), uids = []; try { uids = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { uids = []; }
      if (!uids.length) return false;
      var c = U._ctx(); if (!c) return false;
      return uids.some(function (u) { var t = U._trechoDe(c, tirar(u)); return !!t && !t.vertical && !/^(eletrica|ar|frigorigeno|bandeja)$/.test(t.sistema); });
    },
    registrar: function (reg, R) {
      R = R || global.BimRibbon; if (!R || !reg) return false;
      var ID = "hid-desvio45";
      if (!(R.comando && R.comando(ID))) try {
        R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: ID, rotulo: "Desvio 45°", icone: "angulo",
          dica: "Com um tubo deitado selecionado: desvia de um obstáculo com 45° + reta paralela + 45°. Abre a janela com lado A, lado B, por cima e por baixo, as medidas para digitar e a prévia; Enter aplica, um Ctrl+Z desfaz." }]);
      } catch (e) {}
      reg[ID] = function () { U.fita("desvio"); return true; };
      try { var BD = global.BimDisciplinas; if (BD && BD.declarar) BD.declarar([ID], "hidraulica"); } catch (eD) {}
      return true;
    },
    _registrarTarde: function () {
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || (R.comando && R.comando("hid-desvio45"))) return false;
        var reg = {}; U.registrar(reg, R); Cm.registrar(reg);
        var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita();
        return true;
      } catch (e) { return false; }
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
  /* o mesmo gancho do js/hidparede.js: o registrar do projeto inteligente chama o meu */
  (function embrulhar() {
    var K = global.HidKitUI; if (!K || K._hidDesvioEmbrulho) return;
    K._hidDesvioEmbrulho = true;
    var origR = K.registrar;
    if (typeof origR === "function") K.registrar = function (reg, R) { var r = origR.apply(this, arguments); try { U.registrar(reg, R); } catch (e) {} return r; };
  })();
  global.HidEditarUI = U;
  if (global.document && global.setTimeout) global.setTimeout(function () { U._registrarTarde(); }, 0);
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
