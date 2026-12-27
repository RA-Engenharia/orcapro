/* =====================================================================
 * alvmodulo.js — o painel "Alvenaria estrutural" da aba Alvenaria (26/12/2026). Fiação fina: nada é calculado aqui.
 *   Pedido do Rogério: "é até bom criar um módulo para parte de alvenaria estrutural" — ele não achava o bloco de 14, a
 *   canaleta J nem onde configurar. Este módulo junta, num lugar, o que já existe e mostra o que o assentamento faz:
 *     alv-pecas   → a biblioteca filtrada nas peças soltas de bloco estrutural (js/familiasalv.js)
 *     alv-vergas  → as vergas e contravergas de cada vão, como js/alvassentamento.js as monta
 *     alv-cinta   → a fiada de respaldo de cada parede: canaleta U ou J, metros e avisos
 *     alv-caderno → calcula com os dados guardados e gera o caderno de montagem (js/alvestruturalui.js)
 *   (graute/armadura e o cálculo continuam nos comandos de sempre: `graute` e `alv-estrutural`.)
 * ⚠ As janelas LEEM o mesmo assentamento que o 3D e o caderno usam (paredesDoEstado → paginar). Fazer outra conta aqui
 *   mostraria na janela uma coisa e na parede outra.
 * Teste: node tools/test-alvmodulo.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : (d || 0); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(v, c) { var n = Number(v); return isFinite(n) ? n.toFixed(c == null ? 2 : c).replace(".", ",") : "-"; }
  function toast(t, k, ms) { try { if (global.UI && UI.toast) UI.toast(t, k || "info", ms); } catch (e) {} }
  function estado() { var b = global.BIM, s = b && b.editarEstado ? b.editarEstado() : null; return s ? s.estado : { caixas: [] }; }
  function vaosDe(st) { var b = global.BIM; try { return global.BimEdit && b && b.familiaAvaliar ? BimEdit.vaosDasParedes(st, function (f, t, i) { return b.familiaAvaliar(f, t, i); }) : {}; } catch (e) { return {}; } }

  /* as peças soltas: só as famílias geradas pelo js/familiasalv.js */
  var FILTRO_PECAS = /^ra-alv-/;

  /* lê o modelo e devolve, por parede de bloco ESTRUTURAL, o que o assentamento monta sobre os vãos e no respaldo.
     Puro: recebe o estado, os vãos e as duas funções de geometria do BimArq (no teste, as da casa de prova). */
  function levantar(st, vaos, frameDe, aMundo) {
    var A = global.AlvAssentamento, A3 = global.AlvAssentamento3D, U = global.AlvUnidades, out = { paredes: [], marcadas: 0, total: 0, graute: { verga: 0, contraverga: 0, cinta: 0 } };
    if (!A || !A3 || !U || !frameDe || !aMundo) return out;
    var L = A3.paredesDoEstado(st, vaos || {}, true, frameDe, aMundo);
    /* o MESMO nome (P1, P2…) do cálculo e do caderno: quem lê a janela procura a parede na folha por ele */
    var nomes = {}, fora = 0; try { var mod = global.AlvEstrutural && AlvEstrutural.doModelo(st, vaos || {}, {}); nomes = (mod && mod.paredes) || {}; } catch (e) {}
    arr(L).forEach(function (w) {
      var F = U.familia(w.fam); if (!F || F.funcao !== "estrutural") return;
      var r = A.paginar(w.entrada, w.junta ? { junta: w.junta } : null);
      var p = { id: w.id, nome: nomes[w.id] ? nomes[w.id].nome : "não marcada " + (++fora), familia: F.rotulo || w.fam, marcada: !!(w.c && w.c.graute && w.c.graute.ativo), L: w.entrada.L, ok: !!(r && r.ok), motivo: (r && r.motivo) || "", vergas: [], lajeNoTopo: arr(w.entrada.apoios).length > 0, mU: 0, mJ: 0, canaletaJ: null, avisos: arr(r && r.avisos).slice() };
      out.total++; if (p.marcada) out.marcadas++;
      if (p.ok) {
        arr(r.vergas).forEach(function (v) {
          var vao = arr(w.entrada.vaos)[v.vao] || {};
          p.vergas.push({ tipo: v.tipo, vao: vao.tipo || "vão", largura: num(vao.x1) - num(vao.x0), comprimento: v.comprimento, apoio: v.apoio, modo: v.modo, viga: !!v.viga, fonte: typeof v.fonte === "string" ? v.fonte : "" });
        });
        /* metros de cinta pela peça assentada (o que se vê na parede), não pelo comprimento do eixo */
        arr(r.pecas).forEach(function (x) { if (!x.cinta) return; if (x.papel === "canaleta-j") p.mJ += num(x.c); else p.mU += num(x.c); });
        p.canaletaJ = r.canaletaJ || null;
        var g = r.grauteM3Por || {}; out.graute.verga += num(g.verga); out.graute.contraverga += num(g.contraverga); out.graute.cinta += num(g.cinta);
      }
      out.paredes.push(p);
    });
    return out;
  }

  /* ---------------------------------------------------------------- as duas tabelas (puras: recebem o levantamento) */
  function cabeca(d) {
    if (!d.total) return '<p data-alvmod="vazio"><b>Nenhuma parede de bloco estrutural no modelo.</b> Desenhe a parede em Arquitetura › Parede e escolha um tipo dos grupos "Bloco de concreto estrutural" (ou cerâmico estrutural).</p>';
    return '<p class="muted" style="margin:0 0 8px">' + d.total + " parede(s) de bloco estrutural; " + d.marcadas + " marcada(s) para o cálculo e o caderno (botão Paredes e graute).</p>";
  }
  function htmlVergas(d) {
    var h = cabeca(d); if (!d.total) return h;
    var linhas = [];
    d.paredes.forEach(function (p) {
      p.vergas.forEach(function (v) {
        linhas.push("<tr><td>" + esc(p.nome) + "</td><td>" + esc(v.vao) + " de " + fmt(v.largura) + " m</td><td>" + (v.tipo === "verga" ? "Verga" : "Contraverga") + '</td><td class="n">' + fmt(v.comprimento) + '</td><td class="n">' + fmt(v.apoio * 100, 0) + "</td><td>" + (v.modo === "concreto" ? "Viga de concreto, escolhida no cálculo" : v.viga ? "Vão grande: é viga, calcule" : v.modo === "canaleta" ? "Canaleta grauteada" : "Pré-moldada") + "</td></tr>");
      });
    });
    if (!linhas.length) return h + '<p data-alvmod="sem-vaos">Essas paredes não têm porta nem janela: não há verga nem contraverga.</p>';
    h += '<p class="muted" style="margin:0 0 8px">Saem sozinhas sobre e sob cada vão, na elevação, no 3D e no caderno.</p>';
    h += '<div style="max-height:46vh;overflow:auto"><table class="tbl" data-alvmod="vergas"><thead><tr><th>Parede</th><th>Vão</th><th>Elemento</th><th class="n">Comprimento (m)</th><th class="n">Apoio (cm)</th><th>Como sai</th></tr></thead><tbody>' + linhas.join("") + "</tbody></table></div>";
    h += "<p>Graute das canaletas: verga " + fmt(d.graute.verga, 3) + " m³; contraverga " + fmt(d.graute.contraverga, 3) + " m³. O ferro e a verificação saem em Calcular alvenaria.</p>";
    return h;
  }
  function htmlCinta(d) {
    var h = cabeca(d); if (!d.total) return h;
    h += '<p class="muted" style="margin:0 0 8px">A última fiada é a cinta, toda em canaleta grauteada. Laje de um lado só no topo (parede de borda): canaleta J, aba alta para fora. Laje dos dois lados ou sem laje: canaleta U. A laje lida é a do modelo.</p>';
    h += '<div style="max-height:46vh;overflow:auto"><table class="tbl" data-alvmod="cinta"><thead><tr><th>Parede</th><th>Bloco</th><th>Laje no topo</th><th class="n">Canaleta J (m)</th><th>Peça J</th><th class="n">Canaleta U (m)</th></tr></thead><tbody>';
    d.paredes.forEach(function (p) {
      h += "<tr><td>" + esc(p.nome) + "</td><td>" + esc(p.familia) + "</td><td>" + (p.lajeNoTopo ? "De um lado (borda)" : "Não é borda") + '</td><td class="n">' + fmt(p.mJ) + "</td><td>" + (p.canaletaJ ? esc(p.canaletaJ.nome) : "-") + '</td><td class="n">' + fmt(p.mU) + "</td></tr>";
    });
    h += "</tbody></table></div>";
    var av = [];
    d.paredes.forEach(function (p) { if (!p.ok) av.push(p.nome + ": " + (p.motivo || "não paginou")); p.avisos.forEach(function (a) { if (/canaleta|laje|cinta/i.test(a)) av.push(p.nome + ": " + a); }); });
    if (av.length) h += '<div data-alvmod="avisos" style="margin-top:8px"><b>Conferir</b><ul>' + av.slice(0, 12).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div>";
    h += "<p>Graute da cinta: " + fmt(d.graute.cinta, 3) + " m³.</p>";
    return h;
  }

  var M = {
    FILTRO_PECAS: FILTRO_PECAS, levantar: levantar, htmlVergas: htmlVergas, htmlCinta: htmlCinta, _G: null,
    registrar: function (reg, G) {
      var self = this; this._G = G || null;
      reg["alv-pecas"] = function () { self.pecas(); return true; };
      reg["alv-vergas"] = function () { self.janela("vergas"); return true; };
      reg["alv-cinta"] = function () { self.janela("cinta"); return true; };
      reg["alv-caderno"] = function () { self.caderno(); return true; };
    },
    pecas: function () {
      var G = this._G, FU = global.FamiliaUI;
      if (!FU || !G || !G._famAbrir) { toast("A biblioteca de famílias não carregou. Recarregue a página.", "erro"); return false; }
      try { if (G._famSync) G._famSync(true); G._famAbrir("biblioteca"); } catch (e) { toast("Não consegui abrir a biblioteca de famílias.", "erro"); return false; }
      /* o mesmo filtro que a Elétrica usa (FamiliaUI._filtroId): o chip "Mostrar tudo" da biblioteca o desliga */
      FU._filtroId = FILTRO_PECAS; FU._filtroRotulo = "Alvenaria estrutural (peças)"; FU._busca = "";
      try { FU.render(); } catch (e2) {}
      return true;
    },
    ler: function () {
      var st = estado(), Q = global.BimArq;
      return levantar(st, vaosDe(st), Q && Q.frameDe, Q && Q.aMundo);
    },
    janela: function (qual) {
      var self = this;
      if (!global.UI || !global.AlvAssentamento3D || !global.BimArq) { toast("O assentamento da alvenaria não carregou. Recarregue a página.", "erro"); return false; }
      var d = this.ler(), corpo = '<div data-alvmod="' + qual + '-janela" data-modal-largo="1">' + (qual === "cinta" ? htmlCinta(d) : htmlVergas(d)) + "</div>";
      var botoes = [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }];
      if (d.total) botoes.unshift({ texto: "Ver no 3D", classe: "ghost", onClick: function () { UI.fecharModal(); self.ver3d(); } }, { texto: "Calcular alvenaria", classe: "ghost", onClick: function () { UI.fecharModal(); setTimeout(function () { if (global.AlvEstruturalUI) AlvEstruturalUI.abrir(); }, 60); } });
      UI.modal(qual === "cinta" ? "Cinta e canaleta J" : "Vergas e contravergas", corpo, botoes);
      return true;
    },
    ver3d: function () {
      var A3 = global.AlvAssentamento3D; if (!A3) return false;
      var r = A3.alternar(true), n = r && r.resumo ? r.resumo.paredes : 0;
      toast(n ? "Alvenaria assentada ligada: aproxime para ver bloco a bloco (o botão Alvenaria assentada desliga)." : "Nenhuma parede de alvenaria do modelo para assentar.", n ? "ok" : "alerta");
      return true;
    },
    /* calcula com o que está guardado nesta obra e gera o caderno. Se faltar dado ou parede marcada, a tela do cálculo
       fica aberta dizendo o que falta — gerar folha vazia seria recado mudo. */
    caderno: function () {
      var UIA = global.AlvEstruturalUI;
      if (!UIA) { toast("O cálculo da alvenaria não carregou. Recarregue a página.", "erro"); return false; }
      if (UIA.abrir() === false) return false;
      UIA.acao("calcular");
      if (!UIA._x || !UIA._x.r) { toast("O caderno sai depois do cálculo: veja na janela o que falta.", "aviso", 8000); return false; }
      UIA.acao("caderno");
      return true;
    }
  };
  global.AlvModulo = M;
  if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
