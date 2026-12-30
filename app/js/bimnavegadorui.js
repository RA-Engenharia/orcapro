/* =====================================================================
 * bimnavegadorui.js — A ÁRVORE do Navegador de projeto (24/12/2026).
 *
 * Pedido do RT da RA: "ter esse controle aqui de como que elas estão
 * interligadas, as vistas ali… um mais assim pequenininho, eu clico nele,
 * ele expande, o menos ele retrai… lá do lado direito de eu ocultar as que eu
 * quiser fechar elas… as que tiver em pranchas ficar em azul… as que não,
 * preto… as que tiver aberta no sistema, ficar na cor verde".
 *
 *   · LINHAS: o tronco desce debaixo do ícone do pai e um ramal liga cada item
 *     (css/bimnavegador.css; nada de imagem nem de letra desenhada);
 *   · [+]/[−]: caixinha sobre o tronco. O que o usuário abriu ou recolheu fica
 *     guardado por OBRA — antes toda peça criada refazia a árvore no padrão e o
 *     ramo que ele tinha aberto fechava sozinho;
 *   · À DIREITA: × fecha a vista aberta (o mesmo da aba) e o olho oculta do
 *     Navegador; o que se oculta deixa uma linha "2 itens ocultos" no lugar,
 *     que traz de volta. Nada é apagado;
 *   · CORES do nome: verde aberta, azul em prancha, preto fora. A cor nunca
 *     fala sozinha: a aberta tem o ×, a que está em prancha mostra o número da
 *     folha, e a dica do nome diz as duas coisas por extenso.
 *
 * O que decide é o motor (js/bimnavegador.js: chaves, situacao, plano…); aqui
 * só se desenha e se liga o clique. Quem chama é js/bimshell.js (pintarArvore),
 * que entrega a `api` — este arquivo não conhece a Gestão nem o 3D.
 * ES5, sem framework.
 * ===================================================================== */
(function (global) {
  "use strict";

  function NV() { return global.BimNavegador; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  var TRACO = {
    fechar: '<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>',
    olho: '<path d="M1.5 8c1.7-2.9 3.9-4.3 6.5-4.3s4.8 1.4 6.5 4.3c-1.7 2.9-3.9 4.3-6.5 4.3S3.2 10.9 1.5 8z"/><circle cx="8" cy="8" r="2"/>',
    olhoNao: '<path d="M1.5 8c1.7-2.9 3.9-4.3 6.5-4.3s4.8 1.4 6.5 4.3c-1.7 2.9-3.9 4.3-6.5 4.3S3.2 10.9 1.5 8z"/><path d="M3 13L13 3"/>',
    abrirTudo: '<path d="M5.5 2.5h8v8"/><path d="M2.5 5.5h8v8h-8z"/><path d="M6.5 7.5v4M4.5 9.5h4"/>',
    recolherTudo: '<path d="M5.5 2.5h8v8"/><path d="M2.5 5.5h8v8h-8z"/><path d="M4.5 9.5h4"/>'
  };
  function traco(nome, tam) {
    return '<svg viewBox="0 0 16 16" width="' + (tam || 13) + '" height="' + (tam || 13) + '" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + TRACO[nome] + "</svg>";
  }
  var SITS = [["aberta", "Abertas", "Aberta no sistema"], ["folha", "Em prancha", "Colocada em uma folha"], ["fora", "Fora", "Ainda fora de prancha"]];
  function itensOcultos(n) { return n === 1 ? "1 item oculto" : n + " itens ocultos"; }

  /* `E` = o que está pintado. `sit` (filtro da legenda) e `ver` (mostrar as ocultas) valem só enquanto a tela está aberta:
     abrir o projeto com metade da árvore escondida por um clique de ontem pareceria perda de vista. */
  var E = { corpo: null, arvore: null, api: null, texto: "", sit: "", ver: false, sel: "", ctx: null, linhas: [], itens: [], ul: null, ass: "", pe: "" };

  function obra() { try { return String((E.api && E.api.obra && E.api.obra()) || "geral"); } catch (e) { return "geral"; } }
  function filtro() { try { return NV().filtro(); } catch (e) { return "tudo"; } }
  function dizer(t) { try { if (E.api && E.api.status) E.api.status(t); } catch (e) { /* sem barra de status */ } }

  /* as abas abertas → { abertas: { aba: 1 }, ativa, donos: { aba: id da aba na casca }, fixas: { aba: 1 } } */
  function contexto(arvore) {
    var c = { abertas: {}, ativa: "", donos: {}, fixas: {}, folhas: NV().folhasDe(arvore) };
    arr(E.api && E.api.docs ? E.api.docs() : []).forEach(function (d) {
      [d.id, d.pvId ? "pv:" + d.pvId : ""].forEach(function (k) {
        if (!k) return;
        c.abertas[k] = 1; c.donos[k] = d.id; if (d.fechavel === false || d.id === "3d") c.fixas[k] = 1; if (d.ativo) c.ativa = k;
      });
      if (d.ativo && d.pvId) { c.ativa = d.id; c.ativaPv = "pv:" + d.pvId; }
    });
    return c;
  }
  function situacao(no) {
    var s = NV().situacao(no, E.ctx);
    if (s && !s.ativa && E.ctx.ativaPv && s.aba === E.ctx.ativaPv) s.ativa = true;   /* a vista salva aberta numa aba própria: os dois nós dela ficam em destaque */
    return s;
  }
  /* as abas abertas DENTRO de um grupo (as que se pode fechar) */
  function abertasEm(no) {
    var ids = {};
    NV().andar(no.filhos, function (n) { var s = NV().situacao(n, E.ctx); if (s && s.est === "aberta" && s.tipo !== "quadro" && !E.ctx.fixas[s.aba]) ids[E.ctx.donos[s.aba]] = 1; });
    return Object.keys(ids);
  }
  function fechar(ids) { ids.forEach(function (id) { try { E.api.onDoc("fechar", id); } catch (e) { /* a aba já saiu */ } }); }

  function botao(cls, nome, titulo, fn) {
    var b = el("button", cls); b.type = "button"; b.innerHTML = traco(nome); b.title = titulo; b.setAttribute("aria-label", titulo);
    b.onclick = function (ev) { ev.stopPropagation(); ev.preventDefault(); fn(ev); };
    b.ondblclick = function (ev) { ev.stopPropagation(); };
    return b;
  }

  /* ⚠ SÓ O QUE APARECE (medido: 118 ms para refazer a árvore com 311 linhas, 105 deles do navegador medindo desenho que ninguém via —
     e ela se refaz a cada peça criada). O olho e o × do grupo nascem quando o ponteiro entra na linha; o ícone colorido (uns dez traços
     cada), quando o ramo dele abre. A LINHA existe sempre no documento, mesmo recolhida: é por ela que se acha o nó. */
  var MOLDE = {};
  function icone(nome) { var m = MOLDE[nome]; if (!m) { m = MOLDE[nome] = el("span", "rv-no-ico"); m.innerHTML = E.api.ico(nome, 16); } return m.cloneNode(true); }
  function porIcones(ul) {
    for (var li = ul.firstChild; li; li = li.nextSibling) {
      var L = li.firstChild && li.firstChild._nv; if (!L) continue;
      if (!L.ico) { L.ico = icone(L.item.no.icone || (L.item.tem ? "pasta" : "planta")); L.d.insertBefore(L.ico, L.tx); }
      if (L.sub && L.aberto) porIcones(L.sub);
    }
  }
  function dirDe(L) { if (!L.dir) { L.dir = el("span", "rv-no-dir"); L.d.appendChild(L.dir); } return L.dir; }
  function armar(L) {
    if (!L.olho) {
      L.olho = L.item.oculto ? botao("rv-no-bt rv-no-olho", "olhoNao", "Mostrar de novo no Navegador", function () { ocultar(L.item.no, false); })
                             : botao("rv-no-bt rv-no-olho", "olho", "Ocultar do Navegador (não apaga nada)", function () { ocultar(L.item.no, true); });
      L.d.appendChild(L.olho);
    }
    if (L.item.tem && !L.x && L.d.hasAttribute("data-nv-dentro")) {
      var n = abertasEm(L.item.no).length;
      if (n) { L.x = botao("rv-no-bt rv-no-x", "fechar", n === 1 ? "Fechar a vista aberta deste grupo" : "Fechar as " + n + " vistas abertas deste grupo", function () { fechar(abertasEm(L.item.no)); }); dirDe(L).appendChild(L.x); }
    }
  }

  /* a cor do nome, a folha em que está e o × — também chamada quando só a aba mudou, sem refazer a árvore */
  function pintarSituacao(L) {
    var no = L.item.no, d = L.d, s = situacao(no), rot = String(no.rotulo == null ? "" : no.rotulo), dica = rot;
    var ab = !!s && s.est === "aberta", dentro = L.item.tem && !ab ? abertasEm(no).length : 0;   /* a folha aberta já está verde: não precisa do ponto do grupo */
    var ass = [s ? s.est + (s.ativa ? "*" : "") + s.aba + "@" + (E.ctx.donos[s.aba] || "") + "#" + s.folhas.map(function (f) { return f.id + f.nome; }).join() : "", dentro].join("|");
    if (L.ass === ass) return; L.ass = ass;
    if (s && s.est) d.setAttribute("data-nv-sit", s.est); else d.removeAttribute("data-nv-sit");
    if (s && s.ativa && s.tipo !== "quadro") d.setAttribute("data-nv-ativa", "1"); else d.removeAttribute("data-nv-ativa");
    var folhas = s && s.tipo !== "quadro" ? s.folhas : [];
    if (folhas.length) {
      if (!L.fl) { L.fl = el("span", "rv-no-fl"); L.fl.setAttribute("aria-hidden", "true"); dirDe(L).insertBefore(L.fl, L.dir.firstChild); }
      L.fl.setAttribute("data-fl", String(folhas[0].numero || "folha") + (folhas.length > 1 ? " +" + (folhas.length - 1) : ""));   /* attr() no CSS: o número não entra no texto do item (a pesquisa e a leitura do nome continuam limpas) */
    } else if (L.fl) { L.fl.parentNode.removeChild(L.fl); L.fl = null; }
    if (s && s.est) {
      dica += "\n" + (s.est === "aberta" ? (s.ativa ? "Aberta, na frente" : "Aberta") : "");
      if (folhas.length) dica += (s.est === "aberta" ? " · " : "") + "Em prancha: " + folhas.map(function (f) { return f.nome || f.numero; }).join("; ");
      else if (s.tipo === "vista") dica += (s.est === "aberta" ? " · " : "") + "Fora de prancha";
    }
    L.tx.title = dica.replace(/\n$/, "");
    if (L.x) { L.x.parentNode.removeChild(L.x); L.x = null; }
    if (dentro) d.setAttribute("data-nv-dentro", String(dentro)); else d.removeAttribute("data-nv-dentro");
    if (ab && s.tipo !== "quadro" && !E.ctx.fixas[s.aba]) {
      var dono = E.ctx.donos[s.aba];
      L.x = botao("rv-no-bt rv-no-x", "fechar", "Fechar " + (s.tipo === "folha" ? "a folha" : s.tipo === "tabela" ? "a tabela" : "a vista"), function () { fechar([dono]); });
      dirDe(L).appendChild(L.x);
    }
  }

  function ocultar(no, sim) {
    NV().ocultar(obra(), no.id, sim);
    repintar();
    dizer(sim ? "“" + no.rotulo + "” ficou oculto só no Navegador (continua no projeto). A linha “itens ocultos” traz de volta." : "“" + no.rotulo + "” voltou ao Navegador.");
  }
  function alternar(L, abrir) {
    var ab = abrir == null ? !L.aberto : !!abrir;
    L.aberto = ab; if (ab) porIcones(L.sub); L.sub.style.display = ab ? "" : "none"; if (ab) L.d.setAttribute("data-nv-aberto", "1"); else L.d.removeAttribute("data-nv-aberto");
    L.exp.setAttribute("aria-expanded", ab ? "true" : "false");
    var t = (ab ? "Recolher " : "Expandir ") + L.item.no.rotulo; L.exp.title = t; L.exp.setAttribute("aria-label", t);
    NV().definirAberto(obra(), L.item.chave, ab);
    L.item.aberto = ab; E.ass = assinatura(E.itens);
  }
  function menuDe(L) {
    var no = L.item.no, it = arr(no.menu).slice(), s = situacao(no);
    if (L.item.tem) {
      it.push({ id: "nv-expandir", rotulo: "Expandir este ramo", fn: function () { NV().definirTodos(obra(), [no], true, ""); NV().definirAberto(obra(), L.item.chave, true); repintar(); } });
      it.push({ id: "nv-recolher", rotulo: "Recolher este ramo", fn: function () { NV().definirTodos(obra(), [no], false, ""); NV().definirAberto(obra(), L.item.chave, false); repintar(); } });
    }
    var ids = s && s.est === "aberta" && s.tipo !== "quadro" && !E.ctx.fixas[s.aba] ? [E.ctx.donos[s.aba]] : L.item.tem ? abertasEm(no) : [];
    if (ids.length) it.push({ id: "nv-fechar", rotulo: ids.length === 1 ? "Fechar a vista" : "Fechar as " + ids.length + " vistas abertas", fn: function () { fechar(ids); } });
    it.push(L.item.oculto ? { id: "nv-mostrar", rotulo: "Mostrar no Navegador", fn: function () { ocultar(no, false); } } : { id: "nv-ocultar", rotulo: "Ocultar do Navegador", fn: function () { ocultar(no, true); } });
    return it;
  }
  function selecionar(d, id) {
    E.linhas.forEach(function (x) { x.d.removeAttribute("aria-selected"); });
    d.setAttribute("aria-selected", "true"); E.sel = id;
  }

  function linhaDe(item, nivel) {
    var no = item.no, li = el("li"), d = el("div", "rv-no"), L = { item: item, d: d, aberto: item.aberto, sub: null, ico: null, dir: null, olho: null, fl: null, x: null };
    d._nv = L;
    d.setAttribute("data-rv-no", no.id);
    if (item.tem) d.setAttribute("data-nv-grupo", String(nivel));
    if (no.disc) d.setAttribute("data-nb-disc", no.disc);
    if (item.oculto) d.setAttribute("data-nv-oculto", "1");
    if (E.sel ? E.sel === String(no.id) : no.selecionado) d.setAttribute("aria-selected", "true");   /* um só: o F2 renomeia a PRIMEIRA linha marcada */
    var exp = L.exp = el(item.tem ? "button" : "span", "rv-no-exp");
    if (item.tem) {
      exp.type = "button"; exp.setAttribute("aria-expanded", item.aberto ? "true" : "false");
      exp.title = (item.aberto ? "Recolher " : "Expandir ") + no.rotulo; exp.setAttribute("aria-label", exp.title);
      exp.onclick = function (ev) { ev.stopPropagation(); alternar(L); };
      exp.ondblclick = function (ev) { ev.stopPropagation(); };
      if (item.aberto) d.setAttribute("data-nv-aberto", "1");
    }
    d.appendChild(exp);
    L.tx = el("span", "rv-no-tx", no.rotulo); d.appendChild(L.tx);
    if (no.n != null) d.appendChild(el("span", "rv-no-n", "(" + no.n + ")"));
    if (item.oculto) armar(L);   /* a oculta à mostra tem sempre o olho riscado: é a porta de volta dela */
    /* P8: nó com `arrastar` (id da vista) vai para a folha arrastando (js/bimfolhaui.js) */
    if (no.arrastar && E.api.arrastar) { d.draggable = true; d.setAttribute("data-rv-arrasta", no.arrastar); d.ondragstart = function (ev) { E.api.arrastar(ev, L.item.no.arrastar, L.item.no.rotulo); }; }
    li.appendChild(d);
    if (item.tem) {
      L.sub = ramo(item.filhos, item.ocultas, nivel + 1);
      if (!item.aberto) L.sub.style.display = "none";   /* ⚠ recolhido = display none no <ul>: as provas e quem procura um nó contam com ele no documento */
      li.appendChild(L.sub);
    }
    /* ⚠ SEMPRE `L.item.no`, nunca o `no` daqui: quando a árvore volta igual, as linhas ficam e só o item é trocado pelo novo (pintar) — o `fn` antigo
       abriria a vista com o estado de quando ela foi desenhada */
    d.onclick = function () { selecionar(d, String(L.item.no.id)); E.api.onNo(L.item.no); };
    d.ondblclick = function () { var n = L.item.no; if (L.item.tem && !n.fn && !n.acao) alternar(L); };
    if (no.menu && no.menu.length) d.setAttribute("data-rv-menu", "1");
    d.oncontextmenu = function (ev) { ev.preventDefault(); ev.stopPropagation(); selecionar(d, String(L.item.no.id)); E.api.menu(ev.clientX, ev.clientY, menuDe(L)); };
    E.linhas.push(L);
    return li;
  }
  function ramo(itens, ocultas, nivel) {
    var ul = el("ul", nivel === 0 ? "rv-arv" : null);
    itens.forEach(function (it) { ul.appendChild(linhaDe(it, nivel)); });
    if (ocultas) {   /* a porta de volta fica no LUGAR de onde o item saiu */
      var li = el("li", "rv-no-ocl"), b = el("button", "rv-no-oclb"); b.type = "button";
      b.innerHTML = traco(E.ver ? "olho" : "olhoNao"); b.appendChild(el("span", null, E.ver ? "Esconder os ocultos" : itensOcultos(ocultas)));
      b.title = E.ver ? "Voltar a esconder os itens ocultos" : "Mostrar os itens ocultos (apagados, com o olho para trazer cada um de volta)";
      b.onclick = function () { E.ver = !E.ver; repintar(); };
      li.appendChild(b); ul.appendChild(li);
    }
    return ul;
  }

  function vazio(t) { return el("div", "rv-arv-vazio", t); }
  /* a árvore desenhada, na ordem das linhas (os filhos antes do pai, como a linhaDe empilha): igual = não redesenha */
  function emFila(itens, fila) { itens.forEach(function (it) { emFila(it.filhos, fila); fila.push(it); }); return fila; }
  function assinatura(itens) {
    return emFila(itens, []).map(function (i) { var n = i.no; return [n.id, n.rotulo, n.n, n.icone, n.disc || "", i.tem ? (i.aberto ? "-" : "+") : "", i.oculto ? "o" : "", i.ocultas, n.selecionado ? "s" : "", n.arrastar || "", n.menu ? n.menu.length : 0, i.filhos.length].join("\u0001"); }).join("\u0002");
  }
  function pintarLegenda() {
    var nav = E.corpo && E.corpo.parentNode, lg = nav && nav.querySelector(".rv-nav-leg"); if (!lg) return;
    var n = NV().contar(E.arvore, E.ctx);
    lg.querySelectorAll("[data-nv-leg]").forEach(function (b) {
      /* ⚠ só escreve se mudou: trocar um texto pelo mesmo texto faz o navegador remedir a página inteira (12 ms ou mais) */
      var q = b.getAttribute("data-nv-leg"), ap = E.sit === q ? "true" : "false", c = b.querySelector("b"), t = String(n[q]);
      if (b.getAttribute("aria-pressed") !== ap) b.setAttribute("aria-pressed", ap);
      if (c.textContent !== t) c.textContent = t;
    });
  }
  function repintar() { if (E.corpo && E.api) UI.pintar(E.corpo, E.arvore, E.api); }

  var UI = {
    /* arvore = [{ id, rotulo, icone, n, filhos, aberto, selecionado, menu, arrastar, fn, acao }] (Gestao._nivArvore) */
    pintar: function (corpo, arvore, api) {
      var N = NV(), mesma = E.corpo === corpo;
      E.corpo = corpo; E.arvore = arvore; E.api = api; E.ctx = contexto(arvore || []);
      var f = filtro(), mostra = arvore && arvore.length ? N.filtrar(arvore, f) : [];
      var p = N.plano(mostra, { estado: N.estadoArvore(obra()), ctx: E.ctx, texto: E.texto, sit: E.sit, verOcultas: E.ver, filtro: f });
      /* NADA MUDOU NA ÁRVORE (é o caso de quase toda peça criada): troca os itens das linhas e acerta as cores — 1 ms no lugar de 35 */
      var ass = assinatura(p.itens), pe = p.ocultas + (E.ver ? "v" : "") + f;
      E.itens = p.itens;
      if (mesma && E.ul && corpo.firstChild === E.ul && ass === E.ass && pe === E.pe) {
        var fila = emFila(p.itens, []); E.linhas.forEach(function (L, i) { L.item = fila[i]; });
        E.linhas.forEach(pintarSituacao); pintarLegenda(); return;
      }
      E.ass = ass; E.pe = pe;
      var topo = corpo.scrollTop; E.linhas = []; E.ul = null;
      corpo.innerHTML = "";
      if (!mostra.length) corpo.appendChild(vazio(arvore && arvore.length ? "Nada em “" + (N.FILTROS[f] || f) + "” ainda. Clique em Tudo para ver o projeto inteiro."
                                                                          : "Nenhuma vista ainda. Abra um modelo ou gere a volumetria de um desenho."));
      else if (!p.itens.length && !p.ocultas) corpo.appendChild(vazio(E.texto ? "Nada com “" + E.texto + "” no Navegador." : "Nenhuma vista nesta situação. Clique de novo na legenda para ver todas."));
      else {
        var ul = ramo(p.itens, p.ocultas, 0);
        porIcones(ul); E.linhas.forEach(pintarSituacao);   /* tudo pronto ANTES de entrar no documento: uma medição só */
        corpo.appendChild(ul); E.ul = ul;
      }
      corpo.onpointerover = corpo.onfocusin = function (ev) { var d = ev.target && ev.target.closest ? ev.target.closest(".rv-no") : null; if (d && d._nv) armar(d._nv); };
      if (mesma) corpo.scrollTop = topo;   /* a árvore é refeita a cada peça criada: sem isto a lista voltava ao começo no meio do uso */
      pintarLegenda();
    },
    /* só as abas mudaram (abriu, fechou, trocou a da frente): acerta as cores no lugar */
    marcar: function () {
      if (!E.corpo || !E.arvore || !E.api) return;
      if (E.sit) { repintar(); return; }
      E.ctx = contexto(E.arvore); E.linhas.forEach(pintarSituacao); pintarLegenda();
    },
    pesquisar: function (t) { E.texto = String(t || "").trim(); repintar(); },
    /* os dois botões ao lado da pesquisa */
    ferramentas: function (busca) {
      var ex = botao("rv-nav-bt", "abrirTudo", "Expandir tudo", function () { NV().definirTodos(obra(), E.arvore, true, filtro()); repintar(); });
      var rc = botao("rv-nav-bt", "recolherTudo", "Recolher tudo", function () { NV().definirTodos(obra(), E.arvore, false, filtro()); repintar(); });
      ex.setAttribute("data-nv-tudo", "abrir"); rc.setAttribute("data-nv-tudo", "recolher");
      busca.appendChild(ex); busca.appendChild(rc);
    },
    /* a legenda das cores, no pé do painel; clicar numa delas mostra só as vistas daquela situação */
    legenda: function () {
      var lg = el("div", "rv-nav-leg"); lg.setAttribute("role", "group"); lg.setAttribute("aria-label", "Cores das vistas");
      SITS.forEach(function (s) {
        var b = el("button", "rv-nav-legb"); b.type = "button"; b.setAttribute("data-nv-leg", s[0]); b.setAttribute("aria-pressed", "false");
        b.appendChild(el("i")); b.appendChild(el("span", null, s[1])); b.appendChild(el("b", null, "0"));
        b.title = s[2] + ". Clique para ver só estas; clique de novo para ver todas.";
        b.onclick = function () { E.sit = E.sit === s[0] ? "" : s[0]; repintar(); };
        lg.appendChild(b);
      });
      return lg;
    },
    /* painel baixo (o Navegador dividindo a coluna com Propriedades): a legenda sai e deixa as linhas para a árvore */
    medir: function (nav) {
      if (!nav || typeof global.ResizeObserver !== "function") return;
      var ro = new global.ResizeObserver(function () { nav.setAttribute("data-nv-baixo", nav.clientHeight > 0 && nav.clientHeight < 250 ? "1" : "0"); });
      ro.observe(nav);
    },
    _estado: E
  };

  global.BimNavegadorUI = UI;
  if (typeof module !== "undefined" && module.exports) module.exports = UI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
