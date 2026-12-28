/* =====================================================================
 * hidperfilui.js — A VISTA DO PERFIL LONGITUDINAL NA TELA (28/12/2026). ES5. Global: HidPerfilUI.
 * Pedido do Rogério: "no perfil longitudinal que for traçado manual, ao clicar nele duas vezes, ele abrir em uma vista na tela".
 * Duplo clique na linha (planta ou 3D) → o perfil em escala, a planta do caminho e os quadros, sem carimbo, com a roda do mouse aproximando e o arrasto
 * movendo. O desenho é o MESMO da folha (js/hidpranchas.js gerar com soPerfil), recortado na área de desenho: a vista e a prancha nunca se contradizem.
 * Lê o modelo do momento: mexeu no tubo e abriu de novo, o perfil acompanha. Nada é gravado no projeto.
 * ===================================================================== */
(function (global) {
  "use strict";
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  var T = null;   /* a vista aberta: { raiz, svg, base, vb, tecla } */
  var ZOOM = { min: 0.05, max: 1.5, passo: 1.15, folga: 6 };   // hid:ok zoom da tela (razão) e margem em mm de papel

  function linhaDe(id) {
    id = txt(id).replace(/^edit:/, ""); var e = null; try { e = global.BIM && global.BIM.editarEstado ? global.BIM.editarEstado() : null; } catch (x) { e = null; }
    var I = e && e.estado && e.estado.instalacoes; return arr(I && I.referencias).filter(function (r) { return txt(r.id) === id && r.perfil; })[0] || null;
  }
  function fechar() {
    if (!T) return false;
    global.removeEventListener("keydown", T.tecla, true); if (T.raiz.parentNode) T.raiz.parentNode.removeChild(T.raiz); T = null; return true;
  }
  function pintarVb() { if (T && T.svg) T.svg.setAttribute("viewBox", [T.vb.x, T.vb.y, T.vb.w, T.vb.h].join(" ")); }
  function enquadrar() { if (!T) return; T.vb = { x: T.base.x, y: T.base.y, w: T.base.w, h: T.base.h }; pintarVb(); }
  /* o ponto do papel (mm) sob o cursor */
  function noPapel(ev) { var m = T.svg.getScreenCTM(); if (!m) return { x: T.vb.x + T.vb.w / 2, y: T.vb.y + T.vb.h / 2 }; var p = T.svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; p = p.matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
  function roda(ev) {
    if (!T || !T.svg) return; ev.preventDefault();
    var f = ev.deltaY > 0 ? ZOOM.passo : 1 / ZOOM.passo, w = Math.max(T.base.w * ZOOM.min, Math.min(T.base.w * ZOOM.max, T.vb.w * f)); f = w / T.vb.w;
    var p = noPapel(ev); T.vb = { x: p.x - (p.x - T.vb.x) * f, y: p.y - (p.y - T.vb.y) * f, w: T.vb.w * f, h: T.vb.h * f }; pintarVb();
  }
  function arrastar(area) {
    var de = null;
    area.addEventListener("pointerdown", function (ev) { if (!T || !T.svg || (ev.button !== 0 && ev.button !== 1)) return; ev.preventDefault(); de = { x: ev.clientX, y: ev.clientY, vb: { x: T.vb.x, y: T.vb.y } }; area.setPointerCapture(ev.pointerId); area.style.cursor = "grabbing"; });
    area.addEventListener("pointermove", function (ev) { if (!de || !T) return; var m = T.svg.getScreenCTM(), k = m && m.a ? 1 / m.a : 1; T.vb.x = de.vb.x - (ev.clientX - de.x) * k; T.vb.y = de.vb.y - (ev.clientY - de.y) * k; pintarVb(); });
    function solta() { de = null; area.style.cursor = "grab"; } area.addEventListener("pointerup", solta); area.addEventListener("pointercancel", solta);
    area.addEventListener("dblclick", enquadrar);
    area.addEventListener("wheel", roda, { passive: false });
  }
  /* a folha k do perfil (caminho comprido sai em mais de uma) */
  function pagina(k) {
    var f = T.folhas[k], area = T.raiz.querySelector('[data-hpf="desenho"]'), a = f.areaDes; T.k = k;
    area.innerHTML = txt(f.svg).replace(/ width="[\d.]+mm" height="[\d.]+mm"/, ' width="100%" height="100%" style="display:block"');
    T.svg = area.querySelector("svg"); if (!T.svg) return;
    if (!a) { var v = T.svg.viewBox.baseVal; a = { x: v.x, y: v.y, w: v.width, h: v.height }; }
    T.svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    T.base = { x: a.x - ZOOM.folga, y: a.y - ZOOM.folga, w: a.w + 2 * ZOOM.folga, h: a.h + 2 * ZOOM.folga }; enquadrar();
    /* ⚠ só a área de desenho: a tela é mais larga que ela, e o carimbo da folha aparecia ao lado mesmo com o viewBox recortado */
    if (f.areaDes) {
      var NS = "http://www.w3.org/2000/svg", d = global.document, cp = d.createElementNS(NS, "clipPath"), rc = d.createElementNS(NS, "rect"), g = d.createElementNS(NS, "g"); cp.id = "hpf-recorte";
      rc.setAttribute("x", a.x); rc.setAttribute("y", a.y); rc.setAttribute("width", a.w); rc.setAttribute("height", a.h); cp.appendChild(rc);
      while (T.svg.firstChild) g.appendChild(T.svg.firstChild);
      g.setAttribute("clip-path", "url(#hpf-recorte)"); T.svg.appendChild(cp); T.svg.appendChild(g);
    }
    var pg = T.raiz.querySelector('[data-hpf="pag"]'); if (pg) pg.textContent = T.folhas.length > 1 ? (k + 1) + " de " + T.folhas.length : "";
  }
  function abrir(id) {
    var d = global.document, r = linhaDe(id), P = global.HidPranchasUI, ele = !!(r && r.perfil.ele), ED = global.ElePranchasDet; if (!d || !d.body || !r || (ele ? !ED : !P || !P.perfilDesenho)) return false;
    fechar();
    var R = null; try { R = ele ? ED.perfilDesenho(global.BIM.editarEstado().estado, txt(r.id), analiseEle()) : P.perfilDesenho(txt(r.id)); } catch (e) { toast("O perfil não abriu: " + (e && e.message || e), "erro"); return false; }
    if (!R || !arr(R.folhas).length) { toast("O perfil não abriu: " + (arr(R && R.avisos).join(" ") || "sem desenho para mostrar."), "aviso"); return false; }
    var raiz = d.createElement("div"), h = global.HidPerfil, res = ""; raiz.id = "hpf-tela"; raiz.setAttribute("role", "dialog"); raiz.setAttribute("aria-label", "Perfil longitudinal");
    try { if (ele) res = R.resumo; else { var o = { id: r.id, nome: r.nome, pontos: r.pts }, q; for (q in r.perfil) o[q] = r.perfil[q]; res = h ? h.resumo(h.montar(global.BIM.editarEstado().estado, null, o)) : ""; } } catch (e2) { res = ""; }
    raiz.setAttribute("style", "position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;background:var(--bg,#eef1f5);color:var(--text,#1b1f24);font:13px system-ui,Segoe UI,Arial,sans-serif");
    raiz.innerHTML = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 12px;background:var(--surface,#fff);border-bottom:1px solid var(--border,#d0d5dc)">' +
      '<b style="font-size:14px;margin-right:4px">Perfil longitudinal: ' + esc(r.nome || r.id) + '</b><span class="muted" style="flex:1 1 200px">' + esc(res) + "</span>" +
      (R.folhas.length > 1 ? '<button type="button" class="btn sm" data-hpf="ant">Anterior</button><span data-hpf="pag"></span><button type="button" class="btn sm" data-hpf="prox">Próxima</button>' : "") +
      '<button type="button" class="btn sm" data-hpf="enq" title="Duplo clique no desenho faz o mesmo">Enquadrar</button>' + (ele ? "" : '<button type="button" class="btn sm" data-hpf="folha" title="Abre a folha com o carimbo, pronta para imprimir ou exportar">Abrir a folha</button>') +   /* a folha elétrica sai no pacote das pranchas elétricas */
      '<button type="button" class="btn sm primary" data-hpf="fechar">Fechar (Esc)</button></div>' +
      '<div data-hpf="desenho" style="flex:1;min-height:0;margin:10px;background:#fff;border:1px solid var(--border,#d0d5dc);overflow:hidden;cursor:grab;touch-action:none"></div>';
    d.body.appendChild(raiz);
    T = { raiz: raiz, folhas: R.folhas, k: 0, id: txt(r.id), tecla: function (ev) { if (ev.key !== "Escape") return; ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); fechar(); } };
    global.addEventListener("keydown", T.tecla, true);
    raiz.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("button[data-hpf]") : null, a = b && b.getAttribute("data-hpf"); if (!a || !T) return;
      if (a === "fechar") fechar(); else if (a === "enq") enquadrar();
      else if (a === "ant" || a === "prox") pagina((T.k + (a === "ant" ? T.folhas.length - 1 : 1)) % T.folhas.length);
      else if (a === "folha") { var i = T.id; fechar(); P.perfilNaFolha(i); }
    });
    arrastar(raiz.querySelector('[data-hpf="desenho"]')); pagina(0);
    return true;
  }
  /* circuitos e paredes para o perfil elétrico; sem a análise o desenho sai só com o que o modelo diz */
  function analiseEle() { try { var EC = global.EleCircuitos, B = global.BIM; return EC ? EC.analisar({ estado: B.editarEstado().estado, avaliarFam: B.familiaAvaliar ? function (f, t, i) { return B.familiaAvaliar(f, t, i); } : null }) : null; } catch (e) { return null; } }
  /* o duplo clique numa peça: true = era a linha de um perfil e a vista abriu */
  function duplo(uid) { return !!(uid && linhaDe(uid)) && abrir(uid); }

  global.HidPerfilUI = { abrir: abrir, duplo: duplo, fechar: fechar, aberta: function () { return T ? { id: T.id, folhas: T.folhas.length, k: T.k, vb: T.vb, base: T.base } : null; } };
})(typeof window !== "undefined" ? window : globalThis);
