/* =====================================================================
 * BimRadar — notícias e eventos de BIM na tela inicial do NativBIM, e o
 * LEITOR que abre tudo na mesma tela (pedido do RT da RA, 26/12/2026)
 * ---------------------------------------------------------------------
 * Pedido: "os links, seria bom se pudesse abrir daí mesmo, nessa mesma tela"
 * e "coloca uma API para ela ficar trazendo as informações e os eventos".
 *
 * De onde vem: um robô diário no repositório público do site lê as fontes
 * oficiais e grava bim-radar.json, servido com CORS aberto. O programa traz
 * uma cópia de fábrica (js/bimmundodados.js) e soma o que chegou de novo:
 * sem internet a tela continua cheia, só não fica mais nova.
 *
 * ⚠ O QUE VEM DE FORA É TEXTO, NUNCA HTML. limpar() só deixa passar texto,
 *   data e endereço https de fonte conhecida; a tela escapa tudo de novo.
 *   Um arquivo adulterado no meio do caminho não vira código aqui dentro.
 * ⚠ gov.br e o CertamePRO mandam o navegador recusar a página dentro de outra
 *   (X-Frame-Options). Não há jeito honesto de furar isso: a notícia do
 *   governo abre com o texto que o robô trouxe, com a fonte e o botão para o
 *   original; o nosso site, que é nosso, abre embutido.
 * ===================================================================== */
(function (global) {
  "use strict";

  var URL_RADAR = "https://ra-engenharia.github.io/orcapro/bim-radar.json", CHAVE = "orcapro:bimradar:v1", VALE = 12 * 3600 * 1000;
  /* só fonte oficial ou de entidade do setor. O robô usa a mesma lista (ferramentas/bim-radar.js, no repositório do site) */
  var FONTES = ["gov.br", "planalto.gov.br", "bimforum.org.br", "cbic.org.br", "abdi.com.br", "caubr.gov.br", "confea.org.br", "buildingsmart.org", "ibge.gov.br", "orcaprogestao.com.br", "certamepro.com.br"];
  var EMBUTE = ["orcaprogestao.com.br", "bimforum.org.br", "cbic.org.br"];      /* conferido em 26/12/2026: não mandam X-Frame-Options nem frame-ancestors */

  /* ==================================================== PURO */
  function hostDe(u) { var m = /^https:\/\/([a-z0-9.-]+)(?::\d+)?(?:[\/?#]|$)/i.exec(String(u || "")); return m ? m[1].toLowerCase() : ""; }
  function ehDe(u, lista) { var h = hostDe(u); return !!h && lista.some(function (d) { return h === d || h.slice(-(d.length + 1)) === "." + d; }); }
  function txt(s, n) { return typeof s === "string" ? s.replace(/<[^>]*>/g, " ").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function dia(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); if (!m) return ""; var d = new Date(+m[1], +m[2] - 1, +m[3]); return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? m[0] : ""; }
  function limpar(j) {
    var o = { em: dia(j && j.em), noticias: [], eventos: [] };
    if (!j || typeof j !== "object") return o;
    (Array.isArray(j.noticias) ? j.noticias : []).slice(0, 60).forEach(function (n) {
      if (!n || !ehDe(n.url, FONTES)) return;
      var t = txt(n.t, 180); if (t.length < 8) return;
      o.noticias.push({ t: t, f: txt(n.f, 60), data: dia(n.data), url: String(n.url), resumo: txt(n.resumo, 320), corpo: (Array.isArray(n.corpo) ? n.corpo : []).slice(0, 40).map(function (p) { return txt(p, 1800); }).filter(function (p) { return p; }), licenca: txt(n.licenca, 160) });
    });
    (Array.isArray(j.eventos) ? j.eventos : []).slice(0, 60).forEach(function (e) {
      /* evento pode ser de qualquer organizador; por isso aqui só exige https, e o endereço aparece escrito no cartão */
      if (!e || !hostDe(e.url) || !dia(e.inicio)) return;
      var t = txt(e.nome, 140); if (t.length < 4) return;
      o.eventos.push({ nome: t, inicio: dia(e.inicio), fim: dia(e.fim) || dia(e.inicio), local: txt(e.local, 90), organizador: txt(e.organizador, 90), url: String(e.url) });
    });
    return o;
  }
  /* o que chegou soma com o de fábrica, sem repetir endereço; o mais novo primeiro */
  function juntar(base, novo) {
    var v = {}, n = [], e = [];
    (novo.noticias || []).concat(base.noticias || []).forEach(function (x) { if (v[x.url]) return; v[x.url] = 1; n.push(x); });
    v = {}; (novo.eventos || []).concat(base.eventos || []).forEach(function (x) { var k = x.nome.toLowerCase() + x.inicio; if (v[k]) return; v[k] = 1; e.push(x); });
    n.sort(function (a, b) { return String(b.data || "").localeCompare(String(a.data || "")); });
    e.sort(function (a, b) { return a.inicio.localeCompare(b.inicio); });
    return { em: novo.em || base.em || "", noticias: n, eventos: e };
  }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  /* evento que já acabou sai sozinho, mesmo que o robô pare */
  function proximos(l, hoje) { var h = iso(hoje); return (l || []).filter(function (e) { return (e.fim || e.inicio) >= h; }); }
  var MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  function partes(s) { return s.split("-").map(Number); }
  function porExtenso(s) { if (!dia(s)) return ""; var p = partes(s); return p[2] + (p[2] === 1 ? "º" : "") + " de " + MES[p[1] - 1] + " de " + p[0]; }
  function periodo(a, b) {
    var p = partes(a), q = partes(b || a);
    if (a === b || !b) return porExtenso(a);
    if (p[0] === q[0] && p[1] === q[1]) return p[2] + " a " + q[2] + " de " + MES[p[1] - 1] + " de " + p[0];
    return p[2] + " de " + MES[p[1] - 1] + " a " + porExtenso(b);
  }

  /* ==================================================== BUSCAR */
  function guardado() { try { var g = JSON.parse(global.localStorage.getItem(CHAVE) || "null"); return g && g.quando ? g : null; } catch (e) { return null; } }
  /* devolve na hora o que já se tem e chama `depois` se chegar coisa nova */
  function carregar(base, depois) {
    var g = guardado(), tem = juntar(base, g ? limpar(g.dados) : { noticias: [], eventos: [] });
    if (g && Date.now() - g.quando < VALE) return tem;
    if (!global.fetch || (global.navigator && global.navigator.onLine === false)) return tem;
    var ctl = global.AbortController ? new global.AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
    global.fetch(URL_RADAR, { cache: "no-cache", credentials: "omit", referrerPolicy: "no-referrer", signal: ctl ? ctl.signal : undefined }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
      clearTimeout(t); var n = limpar(j); if (!n.noticias.length && !n.eventos.length) return;
      try { global.localStorage.setItem(CHAVE, JSON.stringify({ quando: Date.now(), dados: n })); } catch (e) {}
      if (depois) depois(juntar(base, n));
    })["catch"](function () { clearTimeout(t); });       /* sem rede ou fora do ar: a tela fica com o que tem */
    return tem;
  }

  /* ==================================================== O LEITOR */
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var aberto = null;
  function fechar() {
    if (!aberto) return; var a = aberto; aberto = null;
    document.removeEventListener("keydown", a.tecla, true); global.removeEventListener("resize", a.mede);
    if (a.no.parentNode) a.no.parentNode.removeChild(a.no);
    try { if (a.volta && document.contains(a.volta)) a.volta.focus({ preventScroll: true }); } catch (e) {}
  }
  /* o = { titulo, fonte, url, corpo:[parágrafos], html, licenca }. `sobre` = a tela inicial, que o leitor cobre */
  function ler(sobre, o) {
    fechar();
    var no = document.createElement("div"), emb = !o.corpo && !o.html && ehDe(o.url, EMBUTE), volta = document.activeElement;
    no.className = "bi-leitor"; no.setAttribute("role", "dialog"); no.setAttribute("aria-modal", "true"); no.setAttribute("aria-label", o.titulo);
    no.innerHTML = '<div class="bi-l-folha' + (emb ? " bi-l-larga" : "") + '"><header><button type="button" class="bi-l-volta" data-bi-fecha>Voltar</button><p>' + esc(o.fonte || "") + "</p>" +
      (o.url ? '<a href="' + esc(o.url) + '" target="_blank" rel="noopener noreferrer">Abrir no navegador</a>' : "") + '</header><div class="bi-l-corpo" tabindex="0">' +
      (emb ? '<iframe title="' + esc(o.titulo) + '" src="' + esc(o.url) + '" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer"></iframe><p class="bi-l-espera">Carregando a página. Sem internet ela não aparece.</p>'
        : "<article><h2>" + esc(o.titulo) + "</h2>" + (o.html || (o.corpo || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("")) + (o.licenca ? '<p class="bi-l-licenca">' + esc(o.licenca) + "</p>" : "") + "</article>") + "</div></div>";
    function mede() { var r = sobre.getBoundingClientRect(); no.style.left = r.left + "px"; no.style.top = r.top + "px"; no.style.width = r.width + "px"; no.style.height = r.height + "px"; }
    function tecla(e) {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); fechar(); return; }
      if (e.key !== "Tab") return;
      var f = [].slice.call(no.querySelectorAll("button,a[href],iframe,[tabindex='0']")), i = f.indexOf(document.activeElement);      /* o Tab não sai do leitor */
      if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    }
    no.addEventListener("click", function (e) { if (e.target === no || (e.target.closest && e.target.closest("[data-bi-fecha]"))) fechar(); });
    sobre.parentNode.appendChild(no); mede(); document.addEventListener("keydown", tecla, true); global.addEventListener("resize", mede);
    aberto = { no: no, volta: volta, tecla: tecla, mede: mede };
    var fr = no.querySelector("iframe"); if (fr) fr.addEventListener("load", function () { no.classList.add("bi-l-pronto"); });
    no.querySelector("[data-bi-fecha]").focus();
    return no;
  }

  var BimRadar = { URL: URL_RADAR, FONTES: FONTES, hostDe: hostDe, ehDe: ehDe, limpar: limpar, juntar: juntar, proximos: proximos, porExtenso: porExtenso, periodo: periodo, carregar: carregar, ler: ler, fechar: fechar, embute: function (u) { return ehDe(u, EMBUTE); }, aberto: function () { return !!aberto; } };
  global.BimRadar = BimRadar;
  if (typeof module !== "undefined" && module.exports) module.exports = BimRadar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
