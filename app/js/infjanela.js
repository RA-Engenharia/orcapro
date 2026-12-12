/* =====================================================================
 * infjanela.js — PADRÃO DE JANELA da casa para as telas da INFRAESTRUTURA (NativBIM Infra, 05/12/2026).
 * Pedido do dono (regra permanente): "toda tela tem que ter opção de ampliar, puxar para o lado / para outra tela". As 9 janelas da infra
 * (mapa, superfícies, água, drenagem, esgoto, rede, tanque, eixos, vias) tinham só o X. Agora todas passam pelo gerenciador único
 * (js/janflut.js, JanelasFlut.adotar): arrastar pela barra, minimizar (pílula), maximizar/restaurar, fechar, redimensionar pela quina e posição/tamanho
 * lembrados por tipo. Este arquivo é só a COLA: tira a barra própria da janela (que só tinha o X), põe o elemento onde ele já estava (o
 * JanelasFlut lê o retângulo atual) e avisa a janela quando o tamanho muda (o canvas precisa se redesenhar, senão ampliar deixa o mapa esticado).
 * ABRIR EM OUTRA JANELA (2º monitor): o botão ⧉ da barra move o NÓ da janela para uma janela do navegador (JanelaDestacavel — o mesmo nó, com os mesmos
 * ouvintes e o mesmo estado) e traz de volta ao fechar. Para os canvas e botões seguirem o nó, os módulos NÃO podem buscar nada por `global.document`: usam o
 * documento do próprio nó (DOC() = raiz.ownerDocument) e registram mousemove/mouseup/resize por `InfJanela.ouvir`, que liga o mesmo ouvinte à janela nova.
 * O ResizeObserver é recriado pela janela dona do nó (o da janela principal não vê o layout do outro documento).
 * Motor puro: ajustar(rect) e titulo — Node-testável (tools/test-infjanela.js). A fiação de DOM é fina.
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = global.document || null;

  /* título da janela = o texto do <span> da barra própria que vai sair; sem barra, o que o chamador deu */
  function tituloDe(topoTexto, dado) { var t = String(topoTexto == null ? "" : topoTexto).replace(/\s+/g, " ").trim(); return t || String(dado || "Janela"); }
  /* a barra própria é o 1º filho cuja classe termina em "-topo" (im-topo, ia-topo, id-topo, ie-topo, ir-topo, is-topo, it-topo) */
  function ehTopo(cls) { return /(^|\s)[a-z]{1,3}-topo(\s|$)/.test(String(cls || "")); }

  function css() {
    if (!doc || !doc.head || doc.getElementById("inf-jan-css")) return;
    var st = doc.createElement("style"); st.id = "inf-jan-css";
    /* ⚠ o JanelasFlut foi feito para cartões de bloco (margem negativa na barra, display:block): estas janelas são colunas flex que NÃO rolam por fora */
    st.textContent = ".jn-janela.jn-adotada.inf-jan{overflow:hidden;transform:none!important}" +
      ".jn-janela.inf-jan>.jn-barra{margin:0!important;border-radius:9px 9px 0 0;z-index:6;position:relative;flex:0 0 auto}" +
      ".jn-janela.jn-adotada.inf-jan.inf-jan-rolar{overflow:auto}.jn-janela.inf-jan.inf-jan-rolar>.jn-barra{position:sticky;top:0}";
    /* ⚠ especificidade de propósito (3 classes): a folha do JanelasFlut entra DEPOIS desta e tem 2 */
    doc.head.appendChild(st);
  }

  /* ouvintes de janela (mousemove/mouseup/resize): ficam na principal e, enquanto a janela estiver separada, também na janela nova */
  var registro = {}, separadas = {};
  function ouvir(tipo, ev, fn) { (registro[tipo] = registro[tipo] || []).push({ ev: ev, fn: fn }); global.addEventListener(ev, fn); if (separadas[tipo]) { try { separadas[tipo].addEventListener(ev, fn); } catch (e) {} } }
  function observar(el, win) {
    var inf = el.__infJan; if (!inf) return;
    if (inf.ro) { try { inf.ro.disconnect(); } catch (e) {} inf.ro = null; }
    var RO = (win && win.ResizeObserver) || global.ResizeObserver;
    if (!inf.cb || !RO) return;
    var ag = null;
    inf.ro = new RO(function () {
      if (ag) return;
      var fn = function () { ag = null; try { inf.cb(); } catch (e) {} };
      ag = (win && win.requestAnimationFrame) ? win.requestAnimationFrame(fn) : global.setTimeout(fn, 30);
    });
    inf.ro.observe(el);
  }
  function destacada(el) { return !!(el && global.JanelaDestacavel && global.JanelaDestacavel.destacada(el)); }
  /* devolve a janela ao app (idempotente) — os módulos chamam antes de ligar a cena 3D e ao fechar */
  function voltar(el) { var d = el && global.JanelaDestacavel ? global.JanelaDestacavel.destacada(el) : null; return d ? d.voltar() : false; }
  function separar(el, tipo, titulo) {
    var JD = global.JanelaDestacavel;
    if (!el || !JD) return { ok: false, motivo: "sem-janela-destacavel" };
    var ja = JD.destacada(el); if (ja) { ja.focar(); return ja; }
    var guardado = { left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height };
    var inf = el.__infJan || (el.__infJan = { ro: null, cb: null });
    return JD.destacar(el, {
      titulo: titulo || tipo, nome: "orcapro-" + tipo, chaveArmazem: "orcapro:janela:" + tipo,
      /* na janela nova ela ocupa tudo (a barra do gerenciador não faz sentido lá: a janela do sistema já tem a dela e o "Voltar") */
      css: ".jd-conteudo>.jn-janela{position:absolute!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;resize:none!important;transform:none!important;margin:0!important}.jd-conteudo>.jn-janela>.jn-barra{display:none!important}.jd-conteudo{overflow:hidden}",
      aoMudarDocumento: function (d, w) {
        if (w && w !== global) {
          separadas[tipo] = w;
          (registro[tipo] || []).forEach(function (r) { try { w.addEventListener(r.ev, r.fn); } catch (e) {} });
          observar(el, w);
          global.setTimeout(function () { try { if (inf.cb) inf.cb(); } catch (e) {} }, 120);
        } else {
          var antiga = separadas[tipo]; separadas[tipo] = null;
          if (antiga) (registro[tipo] || []).forEach(function (r) { try { antiga.removeEventListener(r.ev, r.fn); } catch (e) {} });
          observar(el, global);
        }
      },
      aoVoltar: function (no) {
        var alvo = no || el;
        alvo.style.left = guardado.left; alvo.style.top = guardado.top; alvo.style.width = guardado.width; alvo.style.height = guardado.height;
        global.setTimeout(function () { try { if (inf.cb) inf.cb(); } catch (e) {} }, 60);
      }
    });
  }
  function botaoSeparar(el, tipo, titulo) {
    var bar = el.querySelector(".jn-barra"), bts = bar && bar.querySelector(".jn-botoes");
    if (!bts || bts.querySelector("[data-inf-acao=separar]")) return;
    var b = el.ownerDocument.createElement("button"); b.type = "button"; b.className = "jn-bt"; b.setAttribute("data-inf-acao", "separar");
    b.title = "Abrir em outra janela (segundo monitor)"; b.setAttribute("aria-label", b.title); b.textContent = "⧉";
    b.addEventListener("click", function (e) { e.stopPropagation(); separar(el, tipo, titulo); });
    bts.insertBefore(b, bts.firstChild);
  }

  /* opc: { tipo, titulo, aoFechar, aoRedimensionar, rolar (a janela rola por fora: eixos e vias) }. Idempotente: pode ser chamada a cada abertura/redesenho.
     ⚠ chame com a janela JÁ VISÍVEL (display ≠ none): o retângulo atual é o ponto de partida do JanelasFlut. */
  function adotar(el, opc) {
    opc = opc || {};
    var d = el && el.ownerDocument;
    if (!d || !global.JanelasFlut || !global.JanelasFlut.adotar) return null;
    css();
    var primeira = !el.__infJan || !el.__infJan.adotada;
    if (primeira) {
      el.__infJan = el.__infJan || { ro: null, cb: null }; el.__infJan.adotada = true;
      var k, topo = null;
      for (k = 0; k < el.children.length; k++) { if (ehTopo(el.children[k].className)) { topo = el.children[k]; break; } }
      var sp = topo && topo.querySelector("span");
      if (topo) { opc.titulo = tituloDe(sp ? sp.textContent : topo.textContent, opc.titulo); topo.parentNode.removeChild(topo); }
      var r = el.getBoundingClientRect();
      if (r && r.width > 50) { el.style.transform = "none"; el.style.left = Math.round(r.left) + "px"; el.style.top = Math.round(r.top) + "px"; el.style.width = Math.round(r.width) + "px"; }
      el.classList.add("inf-jan"); if (opc.rolar) el.classList.add("inf-jan-rolar");
      el.__infJan.cb = opc.aoRedimensionar || null; observar(el, global);
    }
    var res = global.JanelasFlut.adotar(el, { tipo: opc.tipo, titulo: opc.titulo, aoFechar: opc.aoFechar });
    botaoSeparar(el, opc.tipo, opc.titulo);
    return res;
  }

  var InfJanela = { adotar: adotar, separar: separar, voltar: voltar, destacada: destacada, ouvir: ouvir, tituloDe: tituloDe, ehTopo: ehTopo };
  global.InfJanela = InfJanela;
  if (typeof module !== "undefined" && module.exports) module.exports = InfJanela;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
