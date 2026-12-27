/* =====================================================================
 * bimrevestui.js (BimRevestUI) — A ABA REVESTIMENTOS: AS TEXTURAS EM BOLAS
 * QUE SE PUXAM ATÉ A PAREDE (24/12/2026, ES5, fiação fina)
 *
 * Pedido do RT da RA: "vai ter a aba que vai mostrar as texturas em uma bola,
 * daí o usuário vai puxar ela até a parede e automaticamente vai pintar, e daí se
 * ele quiser muda a altura ou até delimita com ferramentas de delimitação".
 *
 * Aqui só mora a TELA. A conta é de outros:
 *   js/bimrevest.js    a receita de cada revestimento e as peças (pedra, ripa, folha)
 *   js/bimpintarcat.js a lista (com volume e lisos) e qual é a foto de cada bola
 *   js/bimaplicar.js   a face sob o cursor, os m² e a op que grava
 *   js/bimprecisaoui.js BIM.precisao().revest: realçar, soltar, mudar, remover no 3D
 *
 * Dois jeitos de aplicar, a mesma op (um Ctrl+Z desfaz):
 *   PUXAR   aperta na bola, arrasta até a face e solta. Não arma ferramenta nenhuma.
 *   CLICAR  clica na bola (arma o Pintar) e depois em quantas faces quiser. Esc termina.
 * Depois de aplicar, a ficha e a barrinha mexem NAQUELA face ao vivo: altura,
 * medidas da peça, embaralhar, delimitar, remover.
 * Teste: node tools/test-bimrevestui.js (contas) e tools/e2e-bim-revest.js (a tela)
 * ===================================================================== */
(function (global) {
  "use strict";
  var ANDA = 6, MAX_LISTA = 160;
  function PC() { return global.BimPintarCat || (typeof require === "function" ? require("./bimpintarcat.js") : null); }
  function RV() { return global.BimRevest || (typeof require === "function" ? require("./bimrevest.js") : null); }
  function prec() { try { return global.BIM && global.BIM.precisao ? global.BIM.precisao() : null; } catch (e) { return null; } }
  function api() { var p = prec(); return p ? p.revest : null; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function num(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }
  function metro(v) { return v == null ? "" : (Math.round(v * 1000) / 1000).toFixed(2).replace(".", ","); }
  function ico(n, t) { return global.Icones && global.Icones.solo ? global.Icones.solo(n, t || 16) : ""; }
  function status(t) { try { if (global.BimShell) global.BimShell.status(t); } catch (e) {} }

  /* os dois lados da chave e os filtros de cada um (id, botão, título na grade), na ordem em que se procura um acabamento */
  var LADOS = [
    { id: "vol", rotulo: "Com volume", chips: [["rev-pedra", "Pedras", "Pedras naturais"], ["rev-madeira", "Madeira", "Ripado e madeira"], ["rev-tijolo", "Cerâmica", "Tijolinho e cerâmica"], ["rev-placa", "Gesso", "Concreto e gesso 3D"], ["rev-verde", "Plantas", "Grama e plantas de muro"]] },
    { id: "liso", rotulo: "Lisos e tintas", chips: [["tintas", "Tintas", "Tintas"], ["ceramicos", "Porcelanato", "Porcelanato e cerâmica"], ["pedras", "Mármore", "Mármore, granito e quartzo"], ["madeira", "MDF", "MDF"], ["metais", "Metais", "Metais"], ["outros", "Outros", "Vidro, papel de parede e cimento"], ["padrao", "Padrão RA", "Padrão RA"]] }
  ];
  var E = { no: null, lado: "vol", chip: "", tinta: "", busca: "", item: null, rev: null, ref: null, barra: null, ajuste: {}, tempo: 0 }, D = null, semClique = 0;

  /* ------------------------------------------------------------ a lista (PURO) */
  /* "Tinta acrílica fosco — Branco neve (RA-C01)" embaixo de uma bola de 60 px: só o nome da cor cabe, e o acabamento já está no título */
  function curto(t) { var i = t.nome.indexOf(" — "); return i < 0 ? t.nome : t.nome.slice(i + 3).replace(/ \(RA-\w+\)$/, ""); }
  function tintasDe(sub) { return PC().grupoItens("tintas").filter(function (t) { return t.sub === sub; }); }
  function subsTinta() { var v = {}, L = []; PC().grupoItens("tintas").forEach(function (t) { if (!v[t.sub]) { v[t.sub] = 1; L.push(t.sub); } }); return L; }
  /* → [{ titulo, itens, tintas?, sub?, corte? }] */
  function secoes(o) {
    var lado = LADOS.filter(function (l) { return l.id === o.lado; })[0] || LADOS[0], L;
    if (o.busca && o.busca.trim()) {
      L = PC().pesquisar(o.busca); L.sort(function (a, b) { return (b.volume ? 1 : 0) - (a.volume ? 1 : 0); });   /* quem tem volume vem antes */
      return [{ titulo: L.length === 1 ? "1 encontrado" : L.length + " encontrados", itens: L.slice(0, MAX_LISTA), corte: L.length > MAX_LISTA, busca: true }];
    }
    return lado.chips.filter(function (c) { return !o.chip || o.chip === c[0]; }).map(function (c) {
      if (c[0] !== "tintas") return { titulo: c[2], itens: PC().grupoItens(c[0]) };
      var subs = subsTinta(), sub = subs.indexOf(o.tinta) >= 0 ? o.tinta : subs[0]; return { titulo: c[2], itens: tintasDe(sub), tintas: subs, sub: sub };
    });
  }

  /* -------------------------------------------------------------- o desenho */
  function esfera(t) {
    var b = PC().bolaDe(t);
    if (b.charAt(0) === "_") return '<span class="rvt-esf rvt-tinta' + (b === "_rugoso" ? " rvt-rugoso" : "") + '" style="--c:' + esc(t.cor) + '"></span>';
    return '<span class="rvt-esf"><img src="img/revest/' + b + '.webp" alt="" draggable="false" loading="lazy" decoding="async"></span>';
  }
  function bola(t) {
    return '<button type="button" class="rvt-bola" data-id="' + esc(t.id) + '" aria-pressed="' + (E.item && E.item.id === t.id ? "true" : "false") + '" title="' + esc(t.nome) + '">' + esfera(t) + '<span class="rvt-nome">' + esc(curto(t)) + "</span></button>";
  }
  function q(s) { return E.no ? E.no.querySelector(s) : null; }
  function grade() {
    var g = q(".rvt-grade"); if (!g) return;
    g.innerHTML = secoes(E).map(function (s) {
      return '<section class="rvt-sec"><div class="rvt-sec-tit"><h4>' + esc(s.titulo) + "</h4>" +
        (s.tintas ? '<select data-rvt="tinta" aria-label="Tipo de tinta">' + s.tintas.map(function (x) { return "<option" + (x === s.sub ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select>" : "") + "</div>" +
        (s.itens.length ? '<div class="rvt-bolas' + (s.tintas ? " rvt-miudas" : "") + '">' + s.itens.map(bola).join("") + "</div>" : '<p class="rvt-vazio">Nada com esse nome. Tente a cor ou o tipo: pedra, ripado, hera, cinza.</p>') +
        (s.corte ? '<p class="rvt-vazio">Mostrando os ' + MAX_LISTA + " primeiros. Escreva mais uma palavra para fechar a lista.</p>" : "") + "</section>";
    }).join("");
  }
  function chips() {
    var lado = LADOS.filter(function (l) { return l.id === E.lado; })[0], c = q(".rvt-chips"); if (!c) return;
    [].forEach.call(E.no.querySelectorAll("[data-lado]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lado") === E.lado ? "true" : "false"); });
    c.innerHTML = [["", "Todos"]].concat(lado.chips).map(function (x) { return '<button type="button" data-chip="' + x[0] + '" aria-pressed="' + (x[0] === E.chip ? "true" : "false") + '" title="' + esc(x[2] || "") + '">' + esc(x[1]) + "</button>"; }).join("");
  }
  function marcar() { if (E.no) [].forEach.call(E.no.querySelectorAll(".rvt-bola"), function (b) { b.setAttribute("aria-pressed", E.item && b.getAttribute("data-id") === E.item.id ? "true" : "false"); }); }
  function altura() {
    var a = api(), v = a ? a.atual() : null; if (!v || !E.no) return;
    ["de", "ate"].forEach(function (k) { var i = q('.rvt-alt [data-prox="' + k + '"]'); if (i && i !== document.activeElement) i.value = metro(v[k]); });
  }

  /* a ficha: o que foi escolhido, as medidas dele e, depois de aplicado, a face em que ele está */
  function campo(a) {
    var id = "rvt-c-" + a.campo, c;
    if (a.un === "cor") c = '<input type="color" id="' + id + '" data-campo="' + a.campo + '" value="' + esc(a.valor || "#888888") + '">';
    else if (a.un === "op") c = '<select id="' + id + '" data-campo="' + a.campo + '">' + a.opcoes.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === a.valor ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
    else c = '<span class="rvt-med"><input id="' + id + '" data-campo="' + a.campo + '" inputmode="decimal" value="' + num(a.valor) + '"><i>' + a.un + "</i></span>";
    return "<label>" + esc(a.rotulo) + c + "</label>";
  }
  function detalhe(t) { return t.volume ? (t.sub || "") : (t.codigo ? "Composição SINAPI " + t.codigo : (t.aOrcar ? "A orçar: ainda sem composição" : "")); }
  function botao(ac, ic, rot, dica, cls) { return '<button type="button" class="rvt-bt' + (cls ? " " + cls : "") + '" data-rvt="' + ac + '" title="' + esc(dica) + '">' + ico(ic, 14) + "<span>" + esc(rot) + "</span></button>"; }
  /* o pedaço que vale para a face já revestida; a ficha e a barrinha mostram o mesmo */
  function naFace() {
    var a = api(), r = E.ref, d = a && r ? a.dados(r) : null, p = d ? a.previa(r, {}) : null; if (!d) return null;
    return { comodo: !!r.comodo, parte: !!(r.comodo && r.camada), piso: !!(r.comodo && r.face === "topo"), de: d.de != null ? d.de : null, ate: d.ate != null ? d.ate : null, rev: d.rev || null, forma: d.forma || "", material: d.material, texto: p && !p.erro ? p.area.toFixed(2).replace(".", ",") + " m² " + p.onde : "" };
  }
  function linhaAltura(f) {
    if (f.comodo) return "";
    return '<span class="rvt-alt">De <input data-alt="de" inputmode="decimal" placeholder="base" aria-label="De que altura, em metros" value="' + metro(f.de) + '"> até <input data-alt="ate" inputmode="decimal" placeholder="topo" aria-label="Até que altura, em metros" value="' + metro(f.ate) + '"> m</span>';
  }
  /* no cômodo, só o piso: a parte que já existe, ou o material que acabou de cair (dele se sabe como o piso estava) */
  function podeDelimitar(f) { return (!f.comodo || (f.piso && (f.parte || !!(E.ref && E.ref.antes)))) && !!(global.BimDelimitaUI && global.BimDelimitaUI.abrir); }
  function dicaDelimitar(f) { return f.comodo ? "Só numa parte do piso: desenhe a área; o resto fica como estava" : "Abre a parede de frente para desenhar onde o revestimento fica: retas, arcos, curvas"; }
  function dicaRemover(f) { return f.parte ? "Tira esta parte: o piso de baixo aparece ali" : "Tira o revestimento desta face"; }
  function ficha() {
    var el = q(".rvt-ficha"), t = E.item, h, f; if (!el) return;
    if (!t) { el.innerHTML = '<p class="rvt-dica">Puxe uma bola até a parede, o muro ou o piso e solte: já sai revestido. Ou clique na bola e depois na parede.</p>'; return; }
    f = naFace();
    h = '<div class="rvt-fi-tit">' + esfera(t) + "<div><b>" + esc(t.nome) + "</b><span>" + esc(detalhe(t)) + "</span></div></div>";
    if (E.rev) {
      h += '<div class="rvt-fi-campos">' + RV().ajustes(E.rev).map(campo).join("") + "</div>";
      h += '<div class="rvt-fi-bts">' + (RV().embaralha(E.rev) ? botao("embaralhar", "ciclo", "Embaralhar", "Sorteia de novo: as peças mudam de lugar") : "") + (mudou() ? botao("padrao", "restaurar", "Voltar ao padrão", "As medidas de fábrica deste revestimento") : "") + "</div>";
    }
    if (f) h += '<div class="rvt-fi-face"><b>' + esc(f.texto) + "</b>" + linhaAltura(f) + '<div class="rvt-fi-bts">' + (podeDelimitar(f) ? botao("delimitar", "editar", "Delimitar", dicaDelimitar(f), "rvt-bt-forte") : "") + botao("remover", "lixeira", "Remover", dicaRemover(f)) + "</div></div>";
    el.innerHTML = h;
  }
  function mudou() { var p = E.item && E.item.rev, k; if (!p || !E.rev) return false; for (k in E.rev) if (k !== "semente" && String(E.rev[k]) !== String(p[k])) return true; return false; }

  /* ------------------------------------------------------- escolher e ajustar */
  function escolher(t, armar) {
    E.item = t; E.rev = t.rev ? (E.ajuste[t.id] || t.rev) : null; E.ref = null; fecharBarra();
    if (armar && global.BIM && global.BIM.editarArmar) global.BIM.editarArmar("pintar");
    if (PC().host && PC().host.escolher) PC().host.escolher(t, E.rev);
    marcar(); ficha();
  }
  function itemAtual() { var r = { material: E.item.material, codigo: E.item.codigo || "" }; if (E.rev) r.rev = E.rev; return r; }
  function alturaAtual() { var a = api(), v = a ? a.atual() : null; return v ? { de: v.de, ate: v.ate } : {}; }
  /* a medida mudou: vale para a face que acabou de receber e para as próximas */
  function usarRev(rev, msg) {
    var a = api(), f = naFace(), p = prec();
    E.rev = rev; E.ajuste[E.item.id] = rev; if (p && p.p4) p.p4({ rev: rev });
    if (f && f.rev && a) { var r = a.mudar(E.ref, { rev: rev }); if (r.ok) guardarRef(r.ref); }
    else if (msg) status(msg);
    ficha(); barraPintar();
  }
  function trocarCampo(el) {
    var c = el.getAttribute("data-campo"), a = RV().ajustes(E.rev).filter(function (x) { return x.campo === c; })[0], r = RV().comAjuste(E.rev, c, el.value);
    if (!r) { if (a) status(a.rotulo + ": use um número de " + num(a.min) + " a " + num(a.max) + " " + a.un + "."); ficha(); return; }
    usarRev(r, "A medida vale para as próximas faces.");
  }
  function embaralhar() { var r = {}, k; for (k in E.rev) r[k] = E.rev[k]; r.semente = 1 + Math.floor(Math.random() * 99998); usarRev(r, "Embaralhado: vale para as próximas faces."); }
  function lerMetro(v) { var P = global.BimPrecisao, t = String(v || "").trim(), n; if (!t) return null; n = P && P.lerNumero ? P.lerNumero(t) : parseFloat(t.replace(",", ".")); return n != null && isFinite(n) && n >= 0 && n <= 100 ? (n > 0 ? n : null) : NaN; }
  function trocarAltura(el) {
    var k = el.getAttribute("data-alt"), v = lerMetro(el.value), a = api(), m = {};
    if (v !== v) { status("Altura inválida: escreva em metros (1,10) ou em centímetros (110 cm). Vazio vale " + (k === "ate" ? "até o topo." : "da base.")); ficha(); barraPintar(); return; }
    m[k] = v; if (a && E.ref) { var r = a.mudar(E.ref, m); if (r.ok) guardarRef(r.ref); else status(r.erro); }
    ficha(); barraPintar();
  }
  function trocarProxima(el) {
    var k = el.getAttribute("data-prox"), v = lerMetro(el.value), p = prec(), m = {};
    if (v !== v) status("Altura inválida: escreva em metros (1,10) ou em centímetros (110 cm). Vazio vale " + (k === "ate" ? "até o topo." : "da base."));
    else if (p && p.p4) { m[k] = v; p.p4(m); }
    el.blur(); altura();
  }
  function remover() { var a = api(); if (a && E.ref) a.remover(E.ref); E.ref = null; fecharBarra(); ficha(); }
  function delimitar() {
    if (!E.ref || !global.BimDelimitaUI || !global.BimDelimitaUI.abrir) return;
    var r = E.ref, a; fecharBarra();
    if (r.comodo && !r.camada) {   /* piso do cômodo: primeiro o material vira uma parte (uma op), depois se desenha onde ela fica */
      a = api(); var p = a && a.parcial ? a.parcial(r) : null;
      if (!p || !p.ok) { if (p && p.erro) status(p.erro); return; }
      guardarRef(p.ref); r = E.ref; ficha();
    }
    global.BimDelimitaUI.abrir(r);
  }
  function guardarRef(r) {
    var v = r ? { id: r.id, face: r.face, camada: r.camada, regiao: r.regiao, comodo: !!r.comodo } : null;
    if (v && r.antes) { v.antes = r.antes; v.codigo = r.codigo || ""; }   /* como o piso estava antes da bola: o "só numa parte" devolve o resto */
    if (v && r.voltar) { v.voltar = r.voltar; v.original = r.original; }
    E.ref = v;
  }

  /* ----------------------------------------------- puxar a bola até a parede */
  function descer(e) {
    var b = e.target && e.target.closest ? e.target.closest(".rvt-bola") : null; if (!b || (e.button != null && e.button !== 0)) return;
    if (D) largar(null, true);
    var t = PC().porId(b.getAttribute("data-id")); if (!t) return;
    D = { b: b, t: t, id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, on: false, q: 0, el: null };
    /* ⚠ prende o ponteiro já no aperto: num puxão rápido o 1º movimento cai fora do painel, a bola não saía do lugar e a seguinte também não */
    try { b.setPointerCapture(e.pointerId); } catch (x) {}
  }
  function comecar() {
    D.on = true;
    if (!E.item || E.item.id !== D.t.id) { E.item = D.t; E.rev = D.t.rev ? (E.ajuste[D.t.id] || D.t.rev) : null; }
    E.ref = null; fecharBarra(); marcar(); ficha();
    D.el = document.createElement("div"); D.el.className = "rvt-fantasma"; D.el.innerHTML = esfera(D.t); document.body.appendChild(D.el);
    document.documentElement.classList.add("rvt-puxando");
  }
  function mover(e) {
    if (!D || e.pointerId !== D.id) return;
    D.x = e.clientX; D.y = e.clientY;
    if (!D.on) { if (Math.abs(D.x - D.x0) + Math.abs(D.y - D.y0) < ANDA) return; comecar(); }
    e.preventDefault(); if (!D.q) D.q = global.requestAnimationFrame(quadro);
  }
  /* um quadro por vez: o mouse manda 100 posições por segundo e o realce mira o modelo inteiro em cada uma */
  function quadro() {
    if (!D) return; D.q = 0;
    if (D.el) D.el.style.transform = "translate(" + D.x + "px," + D.y + "px)";
    var a = api(), em = !!a && a.sobre(D.x, D.y), r = null;
    if (em) r = a.realce(D.x, D.y, itemAtual(), alturaAtual()); else if (a) a.limpar();
    if (D.el) D.el.setAttribute("data-em", em && r && !r.erro ? "1" : "0");
  }
  function largar(e, cancela) {
    if (!D || (e && e.pointerId != null && e.pointerId !== D.id)) return;
    var d = D, a = api(), r; D = null;
    if (d.q) global.cancelAnimationFrame(d.q);
    if (!d.on) return;   /* não andou: foi um clique na bola, e quem trata é o clique */
    semClique = Date.now(); document.documentElement.classList.remove("rvt-puxando");
    if (d.el && d.el.parentNode) d.el.parentNode.removeChild(d.el);
    try { d.b.releasePointerCapture(d.id); } catch (x) {}
    if (a) a.limpar(); if (cancela) return;
    if (!a) { status("Abra um projeto com o modelo 3D para aplicar o revestimento."); return; }
    if (!a.sobre(e.clientX, e.clientY)) { status("Solte a bola em cima de uma parede, muro, piso, pilar ou laje na vista 3D."); return; }
    r = a.soltar(e.clientX, e.clientY, itemAtual(), alturaAtual());
    if (r.ok) { guardarRef(r.ref); ficha(); abrirBarra(e.clientX, e.clientY); }
  }

  /* ------------------------------------------------- a barrinha ao lado da face */
  function abrirBarra(x, y) {
    var a = api(), h = a && a.host(); fecharBarra(); if (!h || !naFace()) return;
    var b = document.createElement("div"); b.className = "rvt-barra"; b.setAttribute("role", "group"); b.setAttribute("aria-label", "Revestimento aplicado"); h.appendChild(b); E.barra = b;
    ["pointerdown", "pointerup", "wheel", "dblclick"].forEach(function (n) { b.addEventListener(n, function (e) { e.stopPropagation(); }); });   /* por cima do 3D: o clique nela não gira nem seleciona */
    b.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.key === "Escape") fecharBarra(); else if (e.key === "Enter" && e.target.tagName === "INPUT") e.target.blur(); });
    b.addEventListener("click", clicou); b.addEventListener("change", trocou);
    barraPintar();
    var r = h.getBoundingClientRect(), p = lugarBarra(a.naTela(E.ref), { w: b.offsetWidth, h: b.offsetHeight }, { w: r.width, h: r.height }, { x: x - r.left, y: y - r.top });
    b.style.left = p.x + "px"; b.style.top = p.y + "px";
  }
  /* PURO: a barrinha fica FORA da face que acabou de ser revestida — embaixo, em cima, à direita, à esquerda; sem lugar, no pé da vista */
  function lugarBarra(f, b, v, p) {
    var G = 14, M = 8, cx = f ? (Math.max(f.x0, 0) + Math.min(f.x1, v.w)) / 2 : p.x, cy = f ? (Math.max(f.y0, 0) + Math.min(f.y1, v.h)) / 2 : p.y;
    function lim(n, max) { return Math.round(Math.max(M, Math.min(max, n))); }
    var x = lim(cx - b.w / 2, v.w - b.w - M), y = lim(cy - b.h / 2, v.h - b.h - M);
    if (!f) return { x: x, y: lim(p.y + 20, v.h - b.h - M) };
    if (f.y1 + G + b.h <= v.h - M) return { x: x, y: Math.round(Math.max(M, f.y1 + G)) };
    if (f.y0 - G - b.h >= M) return { x: x, y: Math.round(f.y0 - G - b.h) };
    if (f.x1 + G + b.w <= v.w - M) return { x: Math.round(f.x1 + G), y: y };
    if (f.x0 - G - b.w >= M) return { x: Math.round(f.x0 - G - b.w), y: y };
    return { x: x, y: Math.round(Math.max(M, v.h - b.h - M)) };
  }
  function barraPintar() {
    var b = E.barra, f = b ? naFace() : null; if (!b) return; if (!f) { fecharBarra(); return; }
    b.innerHTML = '<div class="rvt-ba-tit">' + (E.item ? esfera(E.item) : "") + "<div><b>" + esc(f.material) + "</b><span>" + esc(f.texto) + '</span></div><button type="button" class="rvt-x" data-rvt="fechar-barra" title="Fechar (Esc)" aria-label="Fechar">' + ico("fechar", 14) + "</button></div>" +
      '<div class="rvt-ba-lin">' + linhaAltura(f) + (podeDelimitar(f) ? botao("delimitar", "editar", "Delimitar", dicaDelimitar(f), "rvt-bt-forte") : "") +
      (f.rev && RV().embaralha(f.rev) ? botao("embaralhar", "ciclo", "Embaralhar", "Sorteia de novo: as peças mudam de lugar") : "") + botao("remover", "lixeira", "Remover", dicaRemover(f)) + "</div>";
  }
  function fecharBarra() { var b = E.barra; E.barra = null; if (b && b.parentNode) b.parentNode.removeChild(b); }

  /* ---------------------------------------------------------------- eventos */
  function clicou(e) {
    var t = e.target && e.target.closest ? e.target.closest("button") : null; if (!t) return;
    if (t.classList.contains("rvt-bola")) { if (Date.now() - semClique < 300) return; var it = PC().porId(t.getAttribute("data-id")); if (it) escolher(it, true); return; }
    if (t.hasAttribute("data-lado")) { E.lado = t.getAttribute("data-lado"); E.chip = ""; chips(); grade(); q(".rvt-grade").scrollTop = 0; return; }
    if (t.hasAttribute("data-chip")) { E.chip = t.getAttribute("data-chip"); chips(); grade(); q(".rvt-grade").scrollTop = 0; return; }
    var ac = t.getAttribute("data-rvt");
    if (ac === "fechar") fechar(); else if (ac === "fechar-barra") fecharBarra(); else if (ac === "embaralhar") embaralhar(); else if (ac === "remover") remover(); else if (ac === "delimitar") delimitar();
    else if (ac === "padrao") { delete E.ajuste[E.item.id]; usarRev(E.item.rev, "Medidas de fábrica de volta."); delete E.ajuste[E.item.id]; }
  }
  function trocou(e) {
    var t = e.target; if (!t || !t.getAttribute) return;
    if (t.hasAttribute("data-campo")) trocarCampo(t); else if (t.hasAttribute("data-alt")) trocarAltura(t); else if (t.hasAttribute("data-prox")) trocarProxima(t);
    else if (t.getAttribute("data-rvt") === "tinta") { E.tinta = t.value; grade(); }
  }
  function teclaGlobal(e) { if (e.key !== "Escape") return; if (D && D.on) { e.preventDefault(); e.stopPropagation(); largar(null, true); } else if (E.barra) fecharBarra(); }
  /* clique no 3D fora da barrinha a recolhe; girar a vista (arrastar) não */
  function solto3d(e) { if (!E.barra || E.barra.contains(e.target)) return; var a = api(), h = a && a.host(); if (!h || !h.contains(e.target)) return; if (e.type === "pointerdown") E._pd = { x: e.clientX, y: e.clientY }; else if (E._pd && e.button === 0 && Math.abs(e.clientX - E._pd.x) + Math.abs(e.clientY - E._pd.y) < ANDA) fecharBarra(); }

  function montar(no) {
    if (!no) return; E.no = no; if (no.__rvt) { sincronizar(); return; } no.__rvt = 1;
    no.innerHTML = '<div class="rv-doca-cab"><span>Revestimentos</span><button type="button" class="rv-x" data-rvt="fechar" title="Fechar o painel" aria-label="Fechar o painel">' + (ico("fechar", 14) || "×") + "</button></div>" +
      '<div class="rvt"><div class="rvt-topo"><input type="search" class="rvt-busca" placeholder="Buscar pedra, ripado, hera, azul" aria-label="Buscar revestimento">' +
      '<div class="rvt-lados" role="group" aria-label="Com volume ou liso">' + LADOS.map(function (l) { return '<button type="button" data-lado="' + l.id + '">' + l.rotulo + "</button>"; }).join("") + '</div><div class="rvt-chips" role="group" aria-label="Filtrar"></div>' +
      '<label class="rvt-alt" title="Vale para a próxima face. Vazio: da base ao topo da parede.">Aplicar de <input data-prox="de" inputmode="decimal" placeholder="base" aria-label="De que altura, em metros"> até <input data-prox="ate" inputmode="decimal" placeholder="topo" aria-label="Até que altura, em metros"> m</label></div>' +
      '<div class="rvt-grade"></div><div class="rvt-ficha"></div></div>';
    no.addEventListener("click", clicou); no.addEventListener("change", trocou);
    no.addEventListener("input", function (e) { if (!e.target.classList.contains("rvt-busca")) return; E.busca = e.target.value; clearTimeout(E.tempo); E.tempo = setTimeout(grade, 120); });
    no.addEventListener("keydown", function (e) { if (/^(INPUT|SELECT)$/.test(e.target.tagName)) { e.stopPropagation(); if (e.key === "Enter" && e.target.tagName === "INPUT") e.target.blur(); } });   /* a letra digitada na busca não é atalho do modelador */
    no.addEventListener("pointerdown", descer); no.addEventListener("pointermove", mover); no.addEventListener("pointerup", function (e) { largar(e); }); no.addEventListener("pointercancel", function (e) { largar(e, true); });
    no.addEventListener("dragstart", function (e) { e.preventDefault(); });
    if (!E.global) { E.global = 1; document.addEventListener("keydown", teclaGlobal, true); document.addEventListener("pointerdown", solto3d, true); document.addEventListener("pointerup", solto3d, true); }
    chips(); grade(); ficha(); altura();
  }

  /* -------------------------------------------------------- abrir, fechar, avisos */
  function casca() { return global.BimShell && global.BimShell.painelRevest ? global.BimShell : null; }
  function aberto() { var c = casca(); return !!(c && c.revestAberto && c.revestAberto()); }
  function abrir() { var c = casca(); return c ? c.painelRevest(true) : false; }
  function fechar() { fecharBarra(); if (D) largar(null, true); var c = casca(); return c ? c.painelRevest(false) : false; }
  /* o modelo mudou, a ferramenta mudou ou a altura foi digitada na barra do Pintar */
  function sincronizar() {
    if (!E.no) return; var a = api();
    if (E.ref && (!a || !a.dados(E.ref))) { E.ref = null; fecharBarra(); ficha(); } else if (E.barra) barraPintar();
    var v = a ? a.atual() : null, t = v && v.armado ? PC().porNome(v.material) : null;
    if (t && (!E.item || E.item.id !== t.id)) { E.item = t; E.rev = v.rev || t.rev || null; marcar(); ficha(); }
    altura();
  }
  /* o Pintar gravou uma face (clique na parede): a ficha passa a mexer nela */
  function aoAplicar(ref) { if (!E.no || !E.item) return; guardarRef(ref); ficha(); }
  /* clique simples no 3D com o painel aberto e nenhuma ferramenta armada: a face já revestida abre a aba de delimitar. true = o clique foi usado */
  function cliqueEm(x, y) {
    var a = aberto() ? api() : null, v = a && a.atual(), r, t; if (!a || !v || v.ferramenta) return false;
    r = a.alvoEm(x, y); if (!r || r.erro || r.vao != null) return false;   /* numa parte do piso, r.camada é o id dela: o clique abre o desenho dela */   /* clique na porta ou na janela é para selecionar a peça, não a parede dela */
    /* a parede em que a textura foi lançada abre em qualquer ponto da face, também onde a delimitação deixou a parede nua */
    if (!r.dados && r.tipo !== "ambiente") { r.camada = a.camadaDe(r); if (r.camada) r.dados = a.dados(r); }
    if (!r.dados) return false;
    t = PC().porNome(r.dados.material); if (t) { E.item = t; E.rev = r.dados.rev ? RV().receita(r.dados.rev) : null; marcar(); }
    guardarRef({ id: r.id, face: r.face, camada: r.camada, regiao: r.regiao, comodo: r.tipo === "ambiente" }); ficha();
    if (!naFace() || !podeDelimitar(naFace())) { abrirBarra(x, y); return true; }
    delimitar(); return true;
  }

  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !PC() || !RV()) return false;
    R.acrescentar("acabamentos", "Acabamentos", "Pintar", [
      { id: "revestimentos", rotulo: "Revestimentos", icone: "revestimento", grande: true, tipo: "alterna",
        dica: "Abre a aba com as texturas em bolas: pedras naturais, ripado e madeira, tijolinho, gesso 3D, grama e plantas de muro, tintas e porcelanatos. Puxe a bola até a parede, o muro ou o piso e solte: ele sai com as peças em volume. Depois mude a altura ou delimite com retas, arcos e curvas." }
    ]);
    reg["revestimentos"] = function () { var c = casca(); return c ? (c.painelRevest(), true) : false; };
    return true;
  }

  var BimRevestUI = {
    bola: esfera,   /* a foto do item, para a aba de delimitar */
    registrar: registrar, montar: montar, abrir: abrir, fechar: fechar, aberto: aberto, sincronizar: sincronizar, aoAplicar: aoAplicar, cliqueEm: cliqueEm, escolher: escolher,
    estado: function () { return { lado: E.lado, chip: E.chip, item: E.item ? E.item.id : null, rev: E.rev, ref: E.ref, barra: !!E.barra, puxando: !!(D && D.on) }; },
    _p: { secoes: secoes, lugarBarra: lugarBarra, curto: curto, LADOS: LADOS, MAX_LISTA: MAX_LISTA }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = BimRevestUI;
  global.BimRevestUI = BimRevestUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
