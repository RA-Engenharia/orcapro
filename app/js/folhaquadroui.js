/* =====================================================================
 * folhaquadroui.js — TABELA NA FOLHA, a fiação (26/12/2026): tabela nova e colar do Excel, quantitativos do modelo,
 * editar a célula com dois cliques, juntar, dividir, larguras e a atualização das tabelas ligadas ao modelo.
 * A conta e o desenho são o js/folhaquadro.js. A ligação só LÊ o modelo: nada é gravado nele.
 * Teste: node tools/test-folha-quadro.js e node tools/e2e-folha-manual-quadro.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function Q() { return global.FolhaQuadro; }
  function FD() { return global.FolhaDesenho; }
  function arr(a) { return a && a.length ? a : []; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function num(v) { var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.status) global.UI.status(t); } catch (e) {} }
  function aviso(t) { try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} status(t); }
  var NOMES_LISTA = { folhas: "Lista de folhas", vistas: "Lista de vistas", revisoes: "Lista de revisões", esquadrias: "Portas e janelas", cobertura: "Quadro da cobertura", demolicao: "Tabela de demolição", construcao: "Tabela de construção" };

  var F = {
    _cache: {},
    /* a tabela do modelo para uma ligação ({cabecalho, linhas, titulo}) ou null se não há como ler agora */
    dados: function (U, fonte) {
      var k = fonte.tipo + "|" + (fonte.id || fonte.cat || fonte.qual) + "|" + (U.obraKey ? U.obraKey() : ""), c = this._cache[k], agora = Date.now();
      if (c && agora - c.em < 1500) return c.v;
      var v = null;
      try { v = this._ler(U, fonte); } catch (e) { v = null; }
      this._cache[k] = { em: agora, v: v };
      return v;
    },
    _ler: function (U, fonte) {
      var TU = global.BimTabelaUI, T = global.BimTabela, saida, st;
      if (fonte.tipo === "bim" || fonte.tipo === "cat") {
        if (!TU || !T) return null;
        var cx = TU.contexto(); if (!cx) return null;
        if (fonte.tipo === "bim") { saida = TU.gerar(fonte.id); if (!saida || !saida.tabela) return null; }
        else { var p = Q().PRONTAS[fonte.cat]; if (!p) return null; saida = T.gerar(p.def, cx); }
        var t = Q().deSaida(saida); if (!t) return null;
        t.titulo = fonte.tipo === "bim" ? String(saida.tabela.nome || "").toUpperCase() : Q().PRONTAS[fonte.cat].titulo;
        t.pecas = saida.contagem;
        return t;
      }
      var qual = fonte.qual;
      if (qual === "folhas" || qual === "vistas" || qual === "revisoes") return U.tabela(qual);
      st = U._estadoBim(); if (!st) return null;
      if (qual === "cobertura") return global.BimTelhado && global.BimTelhado.quadroCobertura ? global.BimTelhado.quadroCobertura(st, {}) : null;
      var CD = global.BimConstruirDemolir; return CD && CD.TABELAS && CD.TABELAS[qual] ? CD.TABELAS[qual](st, U._opcCD()) : null;
    },
    /* troca as células das tabelas ligadas pelo que o modelo diz AGORA; devolve true se alguma mudou. Sem modelo, fica a foto. */
    atualizar: function (U, folha) {
      var self = this, mudou = false;
      if (!folha || !Q() || !FD()) return false;
      arr(folha.blocos).forEach(function (b, i) {
        if (b.tipo !== "desenho" || b.forma !== "quadro" || !b.fonte) return;
        var t = self.dados(U, b.fonte); if (!t) return;
        var cel = Q().celulasDe(b.fonte, t);
        if (JSON.stringify(cel) === JSON.stringify(b.cel)) return;
        var n = clone(b); n.cel = cel;
        if (!cel.length || cel[0].length !== b.larg.length) delete n.larg;
        var v = FD().normalizar(n); if (v) { folha.blocos[i] = v; mudou = true; }
      });
      return mudou;
    },

    /* ------------------------------------------------------------ pôr na folha */
    por: function (U, id, dados) {
      var a = U.achar(id); if (!a || !FD()) return false;
      var ar = a.geo.area, b = FD().criar("quadro", dados); if (!b) { aviso("A tabela ficou vazia."); return false; }
      /* mais larga que a área de desenho: as colunas encolhem juntas até caber */
      if (b.w > ar.w - 10) { var k = (ar.w - 10) / b.w; b.larg = b.larg.map(function (w) { return w * k; }); b = FD().normalizar(b); }
      var lv = global.FolhaEditar.lugarLivre(a.folha.blocos, ar, b.w, b.h); b.x = lv.x; b.y = lv.y;
      var f = clone(a.folha); f.blocos.push(b); U.gravarFolha(a, f);
      var ix = f.blocos.length - 1; U._sel = { id: id, ix: ix, ixs: [ix] }; U.pintar(id); U._pintarProps();
      status("Tabela posta na folha: arraste para o lugar; dois cliques numa célula editam; o resto está em Propriedades.");
      return true;
    },
    dialogo: function (titulo, html, rotulo, ok) {
      if (!global.UI || !global.UI.modal) return false;
      global.UI.modal(titulo, html, [{ texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: rotulo, classe: "primary", onClick: function () { var v = {}; [].forEach.call(document.querySelectorAll("[data-pv-campo]"), function (e) { v[e.getAttribute("data-pv-campo")] = e.value; }); global.UI.fecharModal(); ok(v); } }]);
      return true;
    },
    nova: function (U, id) {
      var self = this, c = function (k, r, v, larg) { return '<label style="display:inline-block;width:' + larg + ';margin:4px 1%;font-size:12.5px">' + r + '<br><input data-pv-campo="' + k + '" value="' + esc(v) + '" style="width:100%"></label>'; };
      return this.dialogo("Tabela na folha", c("tit", "Título (opcional)", "", "98%") + c("nl", "Linhas (com o cabeçalho)", 4, "31%") + c("nc", "Colunas", 3, "31%") +
        '<label style="display:block;margin:6px 1%;font-size:12.5px">Ou cole aqui do Excel (a primeira linha é o cabeçalho)<br><textarea data-pv-campo="colado" rows="7" style="width:100%;font-family:monospace;white-space:pre" wrap="off"></textarea></label>', "Pôr na folha", function (v) {
        var cel = Q().deTexto(v.colado);
        if (!cel.length) {
          var nl = Math.round(num(v.nl)), nc = Math.round(num(v.nc));
          if (!(nl >= 1 && nl <= 100 && nc >= 1 && nc <= 20)) { aviso("Linhas de 1 a 100 e colunas de 1 a 20."); return; }
          cel = Q().vazia(nl, nc);
          self.por(U, id, { cel: cel, tit: v.tit, larg: cel[0].map(function () { return 30; }) });
        } else self.por(U, id, { cel: cel, tit: v.tit });
      });
    },
    doModelo: function (U, id, fonte) {
      var t = this.dados(U, fonte);
      if (!t) { aviso("Abra o modelo da obra primeiro."); return false; }
      if (!arr(t.linhas).length || (fonte.tipo === "cat" && !t.pecas)) { aviso("O modelo não tem o que listar em " + String(t.titulo || "").toLowerCase() + ": a tabela não foi posta."); return false; }
      return this.por(U, id, { cel: Q().celulasDe(fonte, t), tit: t.titulo, fonte: fonte });
    },
    escolher: function (U, id) {
      var self = this, TU = global.BimTabelaUI, salvas = [];
      try { salvas = TU && TU.ativo() ? TU.tabelas() : []; } catch (e) { salvas = []; }
      var op = salvas.map(function (t) { return ["bim|" + t.id, "Tabela do modelo: " + t.nome]; })
        .concat(Object.keys(NOMES_LISTA).map(function (k) { return ["lista|" + k, NOMES_LISTA[k]]; }));
      return this.dialogo("Tabela do modelo na folha", '<label style="display:block;font-size:12.5px">Qual tabela<br><select data-pv-campo="qual" style="width:100%">' + op.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + "</option>"; }).join("") + "</select></label>" +
        '<p class="muted" style="font-size:12px;margin:8px 0 0">Fica ligada ao modelo: muda junto com ele.</p>', "Pôr na folha", function (v) {
        var p = String(v.qual).split("|");
        self.doModelo(U, id, p[0] === "bim" ? { tipo: "bim", id: p[1] } : { tipo: "lista", qual: p[1] });
      });
    },

    /* ------------------------------------------------------------ editar */
    _bloco: function (U, id, ix) { var a = U.achar(id), b = a && a.folha.blocos[ix]; return b && b.tipo === "desenho" && b.forma === "quadro" ? { a: a, b: b } : null; },
    trocar: function (U, id, ix, f, msg) {
      var q = this._bloco(U, id, ix); if (!q) return false;
      var n = clone(q.b); if (f(n) === false) return false;
      var v = FD().normalizar(n); if (!v) return false;
      var fl = clone(q.a.folha); fl.blocos[ix] = v; U.gravarFolha(q.a, fl); U.pintar(id); U._pintarProps(); if (msg) status(msg);
      return true;
    },
    editarCelula: function (U, id, ix, xmm, ymm) {
      var self = this, q = this._bloco(U, id, ix); if (!q) return false;
      if (q.b.fonte) { aviso("Tabela ligada ao modelo: os valores vêm dele. Para escrever à mão, use Propriedades › Desligar do modelo."); return false; }
      var c = Q().celulaEm(q.b, xmm, ymm); if (!c) return false;
      return this.dialogo("Célula " + Q().nomeRef(c.l, c.c), '<input data-pv-campo="v" value="' + esc(q.b.cel[c.l][c.c]) + '" style="width:100%">', "Aplicar", function (v) {
        self.trocar(U, id, ix, function (n) { n.cel[c.l][c.c] = v.v; }, "Célula " + Q().nomeRef(c.l, c.c) + " alterada.");
      });
    },
    editarTudo: function (U, id, ix) {
      var self = this, q = this._bloco(U, id, ix); if (!q) return false;
      return this.dialogo("Editar a tabela", '<p class="muted" style="font-size:12px;margin:0 0 6px">Uma linha da tabela por linha; colunas separadas por Tab (cole direto do Excel).</p><textarea data-pv-campo="v" rows="14" wrap="off" style="width:100%;font-family:monospace;white-space:pre">' + esc(Q().paraTexto(q.b.cel)) + "</textarea>", "Aplicar", function (v) {
        var cel = Q().deTexto(v.v); if (!cel.length) { aviso("A tabela ficou vazia: nada foi mudado."); return; }
        self.trocar(U, id, ix, function (n) { if (n.cel[0].length !== cel[0].length) delete n.larg; n.cel = cel; }, "Tabela alterada.");
      });
    },
    dividir: function (U, id, ix, linhas) {
      var q = this._bloco(U, id, ix); if (!q) return false;
      var par = Q().dividir(q.b, linhas), corpo = q.b.cel.length - (q.b.cab ? 1 : 0);
      if (!par) { aviso("Digite quantas linhas ficam na primeira parte (de 1 a " + Math.max(1, corpo - 1) + ")."); return false; }
      var fl = clone(q.a.folha); fl.blocos.splice(ix, 1, FD().normalizar(par[0]), FD().normalizar(par[1])); U.gravarFolha(q.a, fl);
      U._sel = { id: id, ix: ix + 1, ixs: [ix + 1] }; U.pintar(id); U._pintarProps(); status("Tabela dividida: a segunda parte está ao lado (arraste para o lugar).");
      return true;
    },

    /* os parâmetros em Propriedades e o que cada um faz (chamados por js/folhaferramentasui.js) */
    params: function (U, id, ix, b) {
      var self = this, sn = function (v) { return String(v).replace(".", ","); };
      var botao = function (pid, rot, fn) { return { id: pid, rotulo: "", tipo: "botao", rotuloBotao: rot, fn: fn }; };
      var P = [
        { id: "d:tit", rotulo: "Título", tipo: "texto", valor: b.tit || "" },
        { id: "d:alt", rotulo: "Altura da letra (mm)", tipo: "texto", valor: sn(b.alt) },
        { id: "d:rh", rotulo: "Altura da linha (mm)", tipo: "texto", valor: sn(b.rh) },
        { id: "d:larg", rotulo: "Larguras das colunas (mm; ;)", tipo: "texto", valor: b.larg.map(function (w) { return sn(Math.round(w * 10) / 10); }).join("; ") },
        { id: "d:cab", rotulo: "Primeira linha é cabeçalho", tipo: "sim-nao", valor: !!b.cab },
        { id: "d:bordas", rotulo: "Bordas", tipo: "lista", valor: b.bordas, opcoes: [{ id: "todas", rotulo: "Todas" }, { id: "externas", rotulo: "Só por fora" }, { id: "nenhuma", rotulo: "Nenhuma" }] },
        { id: "d:alin", rotulo: "Alinhamento das células", tipo: "lista", valor: b.alin, opcoes: [{ id: "centro", rotulo: "Centro" }, { id: "esq", rotulo: "Esquerda" }, { id: "dir", rotulo: "Direita" }] },
        { id: "d:fundo", rotulo: "Fundo do cabeçalho", tipo: "lista", valor: b.fundo, opcoes: [{ id: "#eef2f5", rotulo: "Cinza claro" }, { id: "#d6e6f5", rotulo: "Azul claro" }, { id: "#fff2cc", rotulo: "Amarelo claro" }, { id: "", rotulo: "Sem fundo" }] },
        { id: "d:juntar", rotulo: "Juntar células (ex.: A1:C1)", tipo: "texto", valor: "" }
      ];
      if (b.juntas.length) P.push({ id: "d:juntas", rotulo: "Juntas", leitura: true, valor: Q().faixas(b.juntas) }, botao("d:separar", "Separar as células juntas", function () { self.trocar(U, id, ix, function (n) { n.juntas = []; }, "Células separadas."); }));
      P.push({ id: "d:dividir", rotulo: "Dividir: linhas na 1ª parte", tipo: "texto", valor: "" });
      P.push(botao("d:larguras", "Ajustar larguras ao texto", function () { self.trocar(U, id, ix, function (n) { delete n.larg; }, "Larguras ajustadas."); }));
      if (b.fonte) {
        P.push({ id: "d:fonte", rotulo: "Ligada ao modelo", leitura: true, valor: b.fonte.tipo === "lista" ? NOMES_LISTA[b.fonte.qual] : "Quantitativo (atualiza sozinha)" });
        P.push(botao("d:desligar", "Desligar do modelo (editar à mão)", function () { self.trocar(U, id, ix, function (n) { delete n.fonte; }, "Desligada: os valores agora são seus."); }));
      } else P.push(botao("d:editar", "Editar ou colar do Excel", function () { self.editarTudo(U, id, ix); }));
      return P;
    },
    /* true = mudou n; false = não é daqui; null = valor recusado */
    mudar: function (U, id, ix, n, pid, valor) {
      var k = String(pid).slice(2), v = num(valor);
      if (k === "tit") n.tit = String(valor);
      else if (k === "alt") { if (!(v >= 1.2 && v <= 10)) { aviso("Altura da letra de 1,2 a 10 mm."); return null; } n.rh = v * 2.4; n.alt = v; }
      else if (k === "rh") { if (!(v > 0 && v <= 40)) { aviso("Altura da linha inválida."); return null; } n.rh = v; }
      else if (k === "larg") { var L = String(valor).split(";").map(function (s) { return num(s); }).filter(function (x) { return x > 0; }); if (L.length !== n.cel[0].length) { aviso("Digite " + n.cel[0].length + " larguras, separadas por ponto e vírgula."); return null; } n.larg = L; }
      else if (k === "cab") n.cab = !!valor && valor !== "false";
      else if (k === "bordas" || k === "alin" || k === "fundo") n[k] = String(valor);
      else if (k === "juntar") {
        var j = Q().lerFaixa(valor); if (!j) { aviso("Digite a faixa como no Excel: A1:C1 (colunas A a C da 1ª linha)."); return null; }
        var antes = Q().juntasValidas(n.juntas, n.cel.length, n.cel[0].length), dep = Q().juntasValidas(antes.concat([j]), n.cel.length, n.cel[0].length);
        if (dep.length === antes.length) { aviso("Essa faixa sai da tabela ou cruza outra junção."); return null; }
        n.juntas = dep;
      }
      else if (k === "dividir") { if (valor !== "") global.setTimeout(function () { F.dividir(U, id, ix, v); }, 0); return null; }
      else return false;
      return true;
    }
  };

  global.FolhaQuadroUI = F;
  if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
