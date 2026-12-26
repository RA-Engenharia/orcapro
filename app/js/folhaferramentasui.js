/* =====================================================================
 * folhaferramentasui.js — DESENHAR CLICANDO NA FOLHA (26/12/2026): a fiação das ferramentas manuais da prancha sobre o
 * BimFolhaUI (js/bimfolhaui.js chama FolhaFerramentas.ligar ANTES dos próprios ouvintes; o que é tratado aqui não passa adiante).
 * Clicar põe pontos; o ponteiro mostra a prévia, o encaixe e a medida; a medida pode ser DIGITADA (Enter); Orto (F8) e
 * Encaixe (F3) ligam e desligam. As alças dos vértices deixam editar a forma já desenhada.
 * A geometria é o js/folhageom.js e as formas são o js/folhaformas.js: aqui só há evento, tela e gravação.
 * Teste: node tools/test-folha-formas.js (o que é puro) e node tools/e2e-folha-manual.js (na tela)
 * ===================================================================== */
(function (global) {
  "use strict";
  var MM_PX = 96 / 25.4;
  function arr(a) { return a && a.length ? a : []; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function G() { return global.FolhaGeom; }
  function FD() { return global.FolhaDesenho; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.status) global.UI.status(t); } catch (e) {} if (F.aoStatus) F.aoStatus(t); }
  function aviso(t) { try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} status(t); }

  /* ------------------------------------------------------------ as ferramentas de clique
     min/max de pontos; bloco(pts, opt) devolve o que o FolhaDesenho.criar recebe (pontos ABSOLUTOS em mm de papel) */
  var FERR = {};
  function ferramenta(nome, def) { FERR[nome] = def; }
  ferramenta("polilinha", { rotulo: "Polilinha", min: 2, livre: true, fecha: true,
    dica: "clique os pontos; C ou clique no 1º ponto fecha; Enter, 2 cliques ou botão direito termina",
    bloco: function (p, o) { return ["polilinha", { pts: p, fechada: !!o.fechada }]; } });
  ferramenta("arco", { rotulo: "Arco", min: 3, max: 3, dica: "clique o começo, um ponto por onde passa e o fim",
    bloco: function (p) { return p.length < 3 ? ["polilinha", { pts: p }] : ["arco", { pts: p }]; } });
  ferramenta("elipse", { rotulo: "Elipse", min: 2, max: 2, dica: "clique o centro e depois o canto (ou digite os raios: 40;25 e Enter)",
    bloco: function (p) { var rx = Math.abs(p[1][0] - p[0][0]), ry = Math.abs(p[1][1] - p[0][1]); if (rx < 0.5) rx = ry; if (ry < 0.5) ry = rx; return ["elipse", { cx: p[0][0], cy: p[0][1], rx: rx, ry: ry, ang: 0 }]; },
    digitado: function (m, base) { return [base[0] + m.v, base[1] + (m.v2 != null ? m.v2 : m.v)]; } });
  ferramenta("poligono", { rotulo: "Polígono regular", min: 2, max: 2, dica: "clique o centro e depois um vértice (ou digite o raio e Enter)",
    bloco: function (p, o) { return ["poligono", { cx: p[0][0], cy: p[0][1], r: G().dist(p[0], p[1]), ang: G().angulo(p[0], p[1]), lados: o.lados }]; } });
  ferramenta("seta", { rotulo: "Seta", min: 2, livre: true, dica: "clique do começo até a ponta; Enter, 2 cliques ou botão direito termina",
    bloco: function (p) { return ["seta", { pts: p }]; } });
  ferramenta("hachura", { rotulo: "Hachura", min: 3, livre: true, fecha: true, dica: "clique os cantos da área; clique no 1º, Enter ou 2 cliques termina",
    bloco: function (p, o) { return p.length < 3 ? ["polilinha", { pts: p }] : ["hachura", { pts: p, padrao: o.padrao }]; } });

  /* ---------------- cotas: a escala é a da vista embaixo do 1º ponto (sem vista, mm de papel) */
  function cota(modo, pts, pos, o) {
    var FC = global.FolhaCota, P = pts.slice(), at = pos || pts[pts.length - 1];
    if (!FC) return ["polilinha", { pts: P }];
    return ["cota", { modo: modo, pts: P, pos: at, dir: FC.direcao(modo === "alinhada" ? "alinhada" : modo, P, at), escala: o.escala || 0 }];
  }
  ferramenta("cota-linear", { rotulo: "Cota linear", min: 3, max: 3, cota: true, dica: "clique os dois pontos e depois onde passa a linha de cota (acima/abaixo = horizontal; ao lado = vertical)",
    bloco: function (p, o) { return p.length < 3 ? ["polilinha", { pts: p }] : cota("linear", p.slice(0, 2), p[2], o); } });
  ferramenta("cota-alinhada", { rotulo: "Cota alinhada", min: 3, max: 3, cota: true, dica: "clique os dois pontos e depois onde passa a linha de cota (paralela a eles)",
    bloco: function (p, o) { return p.length < 3 ? ["polilinha", { pts: p }] : cota("alinhada", p.slice(0, 2), p[2], o); } });
  ferramenta("cota-cadeia", { rotulo: "Cota em cadeia", min: 2, livre: true, cota: true, duasFases: true, dica: "clique todos os pontos; Enter ou botão direito; depois clique onde passa a linha",
    bloco: function (p, o, pos) { return pos ? cota("cadeia", p, pos, o) : ["polilinha", { pts: p }]; } });
  ferramenta("chamada", { rotulo: "Chamada", min: 3, max: 3, dica: "clique a ponta da seta, a dobra e onde fica o texto",
    bloco: function (p) { return p.length < 3 ? ["polilinha", { pts: p.slice().reverse() }] : ["chamada", { pts: [p[2], p[1], p[0]], linhas: ["Texto"] }]; },
    depois: function (U, id, ix) { F.editarTextoChamada(U, id, ix); } });
  ferramenta("seta-extra", { rotulo: "Nova seta na chamada", min: 1, max: 1, fora: true, dica: "clique onde a nova seta aponta",
    bloco: function (p) { return ["polilinha", { pts: p }]; } });

  var F = {
    FERR: FERR, ferramenta: ferramenta,
    ortoLigado: false, encaixeLigado: true,
    opt: { lados: 6, padrao: "Diagonal ascendente" },
    ultima: "",

    eClique: function (nome) { return !!FERR[nome]; },

    armar: function (U, id, nome) {
      var def = FERR[nome]; if (!def) return false;
      if (U._ferr && U._ferr.id === id && U._ferr.qual === nome) { this.cancelar(U, id); return true; }
      this.limpar(U, id);
      U._ferr = { id: id, qual: nome, pts: [], txt: "", hover: null, snap: null }; this.ultima = nome;
      U.selecionar(id, -1); U._pintarBarra(id);
      var t = U._telas[id]; if (t && t.el) { try { t.el.focus({ preventScroll: true }); } catch (e) {} }
      status(def.rotulo + ": " + def.dica + " · digite a medida e Enter · F8 orto, F3 encaixe, Esc cancela.");
      return true;
    },
    cancelar: function (U, id) { this.limpar(U, id); U._ferr = null; U._pintarBarra(id); status("Ferramenta encerrada."); },
    limpar: function (U, id) {
      var t = U._telas[id]; if (!t || !t.el) return;
      U._tirarPrevia(id);
      [].forEach.call(t.el.querySelectorAll("[data-pv-medida]"), function (e) { e.parentNode.removeChild(e); });
    },

    /* a escala da vista que está embaixo do ponto (1:N → N) ou null */
    escalaNoPonto: function (U, id, p) {
      var a = U.achar(id); if (!a) return null;
      var bl = arr(a.folha.blocos);
      for (var i = bl.length - 1; i >= 0; i--) {
        var b = bl[i]; if (b.tipo !== "viewport" || p[0] < b.x || p[0] > b.x + b.w || p[1] < b.y || p[1] > b.y + b.h) continue;
        if (b.escalaPropria) return +b.escala || null;
        var dz = U.desenho(b.vistaId); return dz && dz.escala ? +dz.escala : (+b.escala || null);
      }
      /* folha gerada (a vista é imagem): a escala única do carimbo; "indicada"/"várias" não serve */
      var m = a.folha.imagemInteira ? /^\s*1\s*:\s*(\d+)\s*$/.exec(String(a.folha.escala || "")) : null;
      return m ? +m[1] : null;
    },

    /* os alvos do encaixe: os desenhos da folha (menos o que se edita), as bordas dos quadros e a margem */
    alvos: function (U, id, fora) {
      var a = U.achar(id), al = { pts: [], segs: [] }, g = G(), f = FD(); if (!a || !g || !f) return al;
      arr(a.folha.blocos).forEach(function (b, i) {
        if (i === fora) return;
        if (b.tipo === "desenho" && b.forma !== "imagem" && b.forma !== "norte" && b.forma !== "escala" && b.forma !== "nuvem") f.primitivas(b).forEach(function (q) { if (!q.motivo && !q.ponta && q.t !== "texto") g.alvosPrim(al, q); });
        else g.alvosRet(al, b.x, b.y, b.w, b.h);
      });
      if (a.geo && a.geo.area) g.alvosRet(al, a.geo.area.x, a.geo.area.y, a.geo.area.w, a.geo.area.h);
      return al;
    },
    /* o ponto do clique/ponteiro: encaixe (se ligado) e, sem encaixe, orto (se ligado, ou Shift) a partir da base */
    ponto: function (U, id, ev, base, al) {
      var p = U._mm(id, ev); if (!p) return null;
      var q = [p.x, p.y], t = U._telas[id], tol = 9 / ((t && t.escalaTela || 1) * MM_PX), snap = null;
      var orto = base && (this.ortoLigado !== !!ev.shiftKey);
      if (orto) q = G().orto(base, q);
      if (this.encaixeLigado && al) {
        var s = G().encaixar(q, al, tol);
        /* com orto, o encaixe só vale se não tirar o traço do eixo */
        if (s && (!orto || Math.abs(s.p[0] - base[0]) < 0.01 || Math.abs(s.p[1] - base[1]) < 0.01)) { q = s.p; snap = s.t; }
      }
      return { p: [G().r3(q[0]), G().r3(q[1])], snap: snap, tol: tol };
    },

    /* clique com a ferramenta armada */
    clique: function (U, id, ev) {
      var fe = U._ferr, def = FERR[fe.qual]; if (!def) return;
      /* cadeia, 2ª fase: este clique é onde passa a linha de cota (sem encaixe: é posição, não ponto medido) */
      if (fe.fase === "pos") { var m0 = U._mm(id, ev); if (m0) this.concluirCadeia(U, id, [G().r3(m0.x), G().r3(m0.y)]); return; }
      var al = this.alvos(U, id), base = fe.pts.length ? fe.pts[fe.pts.length - 1] : null;
      /* o próprio traço em andamento também é alvo (fechar no 1º ponto) */
      fe.pts.forEach(function (p) { al.pts.push({ p: p, t: "ponta" }); });
      var r = this.ponto(U, id, ev, base, al); if (!r) return;
      fe.txt = "";
      if (base && G().dist(base, r.p) <= r.tol / 2) { if (def.livre) this.terminar(U, id); return; }   /* 2º clique no mesmo lugar (duplo clique) termina */
      if (def.fecha && fe.pts.length >= 3 && G().dist(fe.pts[0], r.p) <= r.tol) { this.terminar(U, id, true); return; }
      fe.pts.push(r.p);
      if (def.max && fe.pts.length >= def.max) { this.terminar(U, id); return; }
      this.previa(U, id, r);
    },

    /* termina e grava. fechada = a polilinha volta ao começo */
    terminar: function (U, id, fechada) {
      var fe = U._ferr, def = fe && FERR[fe.qual]; if (!def) return null;
      if (fe.pts.length < def.min) { aviso(def.rotulo + " precisa de pelo menos " + def.min + " pontos."); return null; }
      if (def.duasFases) { if (fe.fase !== "pos") { fe.fase = "pos"; fe.txt = ""; status(def.rotulo + ": agora clique onde passa a linha de cota."); this.previa(U, id, null); } return null; }
      if (fe.qual === "seta-extra") return this.porSeta(U, id, fe.alvo, fe.pts[0]);
      var opt = this.opcoes(U, id, fe), q = def.bloco(fe.pts, opt); opt.fechada = !!fechada; q = def.bloco(fe.pts, opt);
      return this.gravarNovo(U, id, def, q);
    },
    opcoes: function (U, id, fe) { return { lados: this.opt.lados, padrao: this.opt.padrao, escala: fe && fe.pts.length ? this.escalaNoPonto(U, id, fe.pts[0]) : null }; },
    gravarNovo: function (U, id, def, q) {
      this.limpar(U, id);
      var b = U.criarDesenho(id, q[0], q[1]);
      if (!b) { U._ferr = null; U._pintarBarra(id); aviso("Não deu para desenhar " + def.rotulo.toLowerCase() + " com esses pontos (pequeno demais ou alinhados)."); }
      else { U._pintarBarra(id); if (def.depois) def.depois(U, id, U._sel.ix); }
      return b;
    },
    concluirCadeia: function (U, id, pos) {
      var fe = U._ferr, def = FERR[fe.qual];
      return this.gravarNovo(U, id, def, def.bloco(fe.pts, this.opcoes(U, id, fe), pos));
    },

    /* ------------------------------------------------------------ chamada: texto e setas */
    editarTextoChamada: function (U, id, ix) {
      var a = U.achar(id), b = a && a.folha.blocos[ix], FE = global.FolhaEditarUI; if (!b || b.forma !== "chamada" || !FE) return false;
      var self = this, atual = (b.linhas || []).join("\n");
      return FE.dialogo("Texto da chamada", '<textarea data-pv-campo="texto" rows="4" style="width:100%;font-size:13px">' + atual.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</textarea>", function (v) {
        self.mudarBloco(U, id, ix, function (n) { n.linhas = String(v.texto || "").split(/\r?\n/).filter(function (l, i, l2) { return l || i < l2.length - 1; }); if (!n.linhas.length) n.linhas = ["Texto"]; });
      });
    },
    mudarBloco: function (U, id, ix, f) {
      var a = U.achar(id), b = a && a.folha.blocos[ix]; if (!b) return false;
      var n = clone(b); f(n); var limpo = FD().normalizar(n); if (!limpo) return false;
      var fl = clone(a.folha); fl.blocos[ix] = limpo; U.gravarFolha(a, fl); U.pintar(id); U._pintarProps(); return true;
    },
    armarSetaExtra: function (U, id, ix) {
      if (!this.armar(U, id, "seta-extra")) return false;
      U._ferr.alvo = ix; return true;
    },
    porSeta: function (U, id, ix, p) {
      this.limpar(U, id); U._ferr = null;
      var ok = this.mudarBloco(U, id, ix, function (n) { n.pts = n.pts.concat([[p[0] - n.x, p[1] - n.y]]); });
      U._pintarBarra(id); if (ok) { U.selecionar(id, ix); status("Seta acrescentada à chamada."); }
      return ok;
    },

    /* a medida digitada → o próximo ponto */
    digitar: function (U, id) {
      var fe = U._ferr, def = FERR[fe.qual], m = G().lerMedida(fe.txt);
      if (!m) { aviso("Não entendi a medida \"" + fe.txt + "\". Exemplos: 25 · 25,5 · 25<45 · 2,5m"); return false; }
      if (!fe.pts.length) { aviso("Clique o primeiro ponto; a medida vale a partir dele."); return false; }
      var base = fe.pts[fe.pts.length - 1], v = m.v, v2 = m.v2;
      if (m.real) {
        var esc = this.escalaNoPonto(U, id, base);
        if (!esc) { aviso("Não há vista com escala embaixo do ponto: digite a medida em mm do papel."); return false; }
        v = G().emPapel(m.v, true, esc); if (v2 != null) v2 = G().emPapel(v2, true, esc);
      }
      var p;
      if (def.digitado) p = def.digitado({ v: v, v2: v2, ang: m.ang }, base);
      else {
        var ang = m.ang;
        if (ang == null) { var h = fe.hover || [base[0] + 1, base[1]]; if (this.ortoLigado) h = G().orto(base, h); ang = G().dist(base, h) < 0.01 ? 0 : G().angulo(base, h); }
        p = G().polar(base, v, ang);
      }
      fe.txt = ""; fe.pts.push(p); fe.hover = p;
      if (def.max && fe.pts.length >= def.max) { this.terminar(U, id); return true; }
      this.previa(U, id, { p: p });
      return true;
    },

    /* a prévia: o que já foi clicado + o ponto sob o ponteiro, o marcador do encaixe e a medida */
    previa: function (U, id, r) {
      var fe = U._ferr, t = U._telas[id]; if (!fe || !t || !t.papel || !t.P) return;
      var def = FERR[fe.qual], p = r && r.p || fe.hover; if (!p) return;
      var el = t.papel.querySelector(".pv-previa");
      if (!el) { el = document.createElementNS("http://www.w3.org/2000/svg", "svg"); el.setAttribute("class", "pv-previa"); el.setAttribute("viewBox", "0 0 " + t.P.w + " " + t.P.h); el.style.cssText = "position:absolute;left:0;top:0;width:" + t.P.w + "mm;height:" + t.P.h + "mm;pointer-events:none;overflow:visible"; t.papel.appendChild(el); }
      var s = "", px = 1 / ((t.escalaTela || 1) * MM_PX), pts = fe.pts.concat([p]);
      if (fe.pts.length) {
        var opt = this.opcoes(U, id, fe), noPos = fe.fase === "pos";
        var q = noPos ? def.bloco(fe.pts, opt, p) : def.bloco(pts.length >= 2 ? pts : fe.pts, opt);
        var b = noPos || pts.length >= def.min || q[0] === "polilinha" ? FD().criar(q[0], q[1]) : FD().criar("polilinha", { pts: pts });
        if (b) s += FD().svg(b, {});
        var u = fe.pts[fe.pts.length - 1];
        s += '<line x1="' + u[0] + '" y1="' + u[1] + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#1a6cb5" stroke-width="' + px + '" stroke-dasharray="' + 4 * px + " " + 3 * px + '" fill="none"/>';
        fe.pts.forEach(function (v) { s += '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="' + 2.5 * px + '" fill="#1a6cb5"/>'; });
      }
      if (r && r.snap) s += '<rect data-pv-snap="' + r.snap + '" x="' + (p[0] - 5 * px) + '" y="' + (p[1] - 5 * px) + '" width="' + 10 * px + '" height="' + 10 * px + '" fill="none" stroke="#0a8a3a" stroke-width="' + 1.6 * px + '"/>';
      el.innerHTML = s;
      this.medida(U, id, p, r && r.snap);
    },
    medida: function (U, id, p, snap) {
      var fe = U._ferr, t = U._telas[id]; if (!t || !t.papel) return;
      var el = t.papel.querySelector("[data-pv-medida]");
      if (!el) { el = document.createElement("div"); el.setAttribute("data-pv-medida", "1"); el.className = "pv-medida"; t.papel.appendChild(el); }
      var s = [], g = G(), base = fe.pts[fe.pts.length - 1];
      if (base) {
        var d = g.dist(base, p), esc = this.escalaNoPonto(U, id, base);
        s.push(g.fmt(d, 1) + " mm · " + g.fmt(g.angulo(base, p), 0) + "°");
        if (esc) s.push(g.fmt(d * esc / 1000, 2) + " m (1:" + esc + ")");
      }
      if (snap) s.push(g.TIPO_ENCAIXE[snap]);
      if (fe.txt) s.push("digitado: " + fe.txt);
      el.textContent = s.join(" · "); el.style.display = s.length ? "block" : "none";
      var k = 1 / (t.escalaTela || 1);
      el.style.left = "calc(" + p[0] + "mm + " + 14 * k + "px)"; el.style.top = "calc(" + p[1] + "mm + " + 14 * k + "px)";
      el.style.fontSize = 12 * k + "px"; el.style.padding = 2 * k + "px " + 6 * k + "px"; el.style.borderWidth = k + "px";
    },

    tecla: function (U, id, ev) {
      var k = ev.key, fe = U._ferr && U._ferr.id === id && FERR[U._ferr.qual] ? U._ferr : null;
      if (k === "F8") { this.alternar(U, id, "orto"); return true; }
      if (k === "F3") { this.alternar(U, id, "encaixe"); return true; }
      if (!fe) return false;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return false;
      var def = FERR[fe.qual];
      if (k === "Escape") { if (fe.txt) { fe.txt = ""; this.previa(U, id, null); } else this.cancelar(U, id); return true; }
      if (k === "Enter") { if (fe.txt) this.digitar(U, id); else this.terminar(U, id); return true; }
      if (k === "Backspace") {
        if (fe.txt) fe.txt = fe.txt.slice(0, -1); else if (fe.pts.length) fe.pts.pop();
        if (!fe.pts.length) this.limpar(U, id); else this.previa(U, id, null);
        return true;
      }
      if ((k === "c" || k === "C") && !fe.txt && def.fecha) { if (fe.pts.length >= 3) this.terminar(U, id, true); else aviso("Para fechar são precisos 3 pontos."); return true; }
      if (k.length === 1 && /[0-9.,;<mc\- ]/i.test(k)) { fe.txt += k; this.previa(U, id, null); if (!fe.pts.length) status("Medida digitada: " + fe.txt + " (clique o 1º ponto antes do Enter)."); return true; }
      return k.length === 1;   /* com a ferramenta armada, letra solta não dispara atalho do programa */
    },

    alternar: function (U, id, qual) {
      if (qual === "orto") { this.ortoLigado = !this.ortoLigado; status(this.ortoLigado ? "Orto LIGADO: só na horizontal e na vertical (Shift inverte)." : "Orto desligado."); }
      else { this.encaixeLigado = !this.encaixeLigado; status(this.encaixeLigado ? "Encaixe LIGADO: pontas, meios, centros, interseções e bordas." : "Encaixe desligado: o ponto fica onde clicar."); }
      U._pintarBarra(id);
    },

    /* ------------------------------------------------------------ barra da folha */
    botoesBarra: function (ferr) {
      var on = !!FERR[ferr];
      return '<button type="button" data-pv-acao="formas"' + (on ? ' class="on"' : "") + ' title="Polilinha, arco, elipse, polígono, seta e hachura">&#10022;&#8202;<small>' + (on ? FERR[ferr].rotulo : "Formas") + ' &#9662;</small></button>' +
        '<button type="button" data-pv-acao="orto"' + (this.ortoLigado ? ' class="on"' : "") + ' title="Orto (F8): trava na horizontal e na vertical; Shift inverte">&#8735;&#8202;<small>Orto</small></button>' +
        '<button type="button" data-pv-acao="encaixe"' + (this.encaixeLigado ? ' class="on"' : "") + ' title="Encaixe (F3): ponta, meio, centro, interseção e borda">&#9678;&#8202;<small>Encaixe</small></button>';
    },
    acaoBarra: function (U, id, q, bt) {
      if (q === "formas") { this.menuFormas(U, id, bt); return true; }
      if (q === "orto" || q === "encaixe") { this.alternar(U, id, q); return true; }
      return false;
    },
    menuFormas: function (U, id, bt) {
      var t = U._telas[id], self = this; if (!t) return null;
      U._fecharMenu();
      var m = document.createElement("div"); m.className = "pv-menu"; m.setAttribute("data-pv-menu", "formas");
      m.innerHTML = Object.keys(FERR).filter(function (k) { return !FERR[k].fora; }).map(function (k) { return '<button type="button" data-pv-forma-ferr="' + k + '">' + FERR[k].rotulo + "</button>"; }).join("") +
        (global.FolhaQuadroUI ? [["nova", "Tabela nova ou do Excel…"], ["tubo", "Quantitativo de tubos"], ["conexao_tubo", "Quantitativo de conexões"], ["acessorio_tubo", "Quantitativo de acessórios"], ["modelo", "Outra tabela do modelo…"]].map(function (o) { return '<button type="button" data-pv-tabela-cmd="' + o[0] + '">' + o[1] + "</button>"; }).join("") : "") +
        (global.FolhaBiblioteca ? '<button type="button" data-pv-tabela-cmd="biblioteca">Biblioteca de detalhes e símbolos…</button><button type="button" data-pv-tabela-cmd="salvar-bloco">Salvar seleção como bloco…</button>' : "") +
        (global.FolhaExtras ? '<button type="button" data-pv-tabela-cmd="legenda">Legenda na folha…</button><button type="button" data-pv-tabela-cmd="notas">Notas gerais…</button><button type="button" data-pv-tabela-cmd="png">Exportar a folha em PNG…</button>' : "");
      var rc = t.el.getBoundingClientRect(), rb = bt ? bt.getBoundingClientRect() : rc;
      m.style.left = (rb.left - rc.left + t.el.scrollLeft) + "px"; m.style.top = (rb.bottom - rc.top + t.el.scrollTop + 2) + "px";
      t.el.appendChild(m); U._menu = m;
      m.addEventListener("click", function (ev) {
        var tb = ev.target.closest("[data-pv-tabela-cmd]"); if (tb) { U._fecharMenu(); self.tabela(U, id, tb.getAttribute("data-pv-tabela-cmd")); return; }
        var b = ev.target.closest("[data-pv-forma-ferr]"); if (!b) return; var k = b.getAttribute("data-pv-forma-ferr"); U._fecharMenu(); self.armar(U, id, k); });
      return m;
    },

    /* tabelas na folha (js/folhaquadroui.js): "nova", "modelo" ou o quantitativo de uma categoria */
    tabela: function (U, id, qual) {
      var Qu = global.FolhaQuadroUI, Bib = global.FolhaBiblioteca; if (!Qu) return false;
      this.cancelar(U);
      if (global.FolhaExtras && (qual === "legenda" || qual === "notas" || qual === "png")) return global.FolhaExtras.UI.comando(U, id, qual);
      if (qual === "biblioteca") return !!Bib && Bib.UI.abrir(U, id);
      if (qual === "salvar-bloco") return !!Bib && Bib.UI.salvarSelecao(U, id);
      if (qual === "nova") return Qu.nova(U, id);
      if (qual === "modelo") return Qu.escolher(U, id);
      return Qu.doModelo(U, id, { tipo: "cat", cat: qual });
    },

    /* ------------------------------------------------------------ alças dos vértices */
    /* os pontos que a alça move, em mm de papel */
    vertices: function (b) {
      if (!b || b.tipo !== "desenho" || b.fixa) return [];
      if (b.pts) { var v = b.pts.map(function (p) { return [b.x + p[0], b.y + p[1]]; }); if (b.pos) v.push([b.x + b.pos[0], b.y + b.pos[1]]); return v; }   /* cota: a última alça é a linha */
      var cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      if (b.forma === "elipse") return [G().polar([cx, cy], b.rx, b.ang || 0), G().polar([cx, cy], b.ry, (b.ang || 0) + 90)];
      if (b.forma === "poligono") return [G().polar([cx, cy], b.r, b.ang || 0)];
      return [];
    },
    /* o bloco com o vértice k levado até p */
    moverVertice: function (b, k, p) {
      var n = clone(b);
      if (n.pts) { var abs = this.vertices(n); abs[k] = p; n.x = 0; n.y = 0; if (b.pos) { n.pos = abs.pop(); if (n.modo === "alinhada") n.dir = G().angulo(abs[0], abs[abs.length - 1]); } n.pts = abs; }
      else {
        var c = [n.x + n.w / 2, n.y + n.h / 2], d = G().dist(c, p); if (d < 0.5) return null;
        n.cx = c[0]; n.cy = c[1];
        if (n.forma === "elipse") { if (k === 0) { n.rx = d; n.ang = G().angulo(c, p); } else n.ry = d; }
        else if (n.forma === "poligono") { n.r = d; n.ang = G().angulo(c, p); }
        else return null;
      }
      return FD().normalizar(n);
    },
    alcas: function (U, id, ix) {
      var t = U._telas[id], a = U.achar(id), b = a && a.folha.blocos[ix]; if (!t || !t.papel || !b || t.ativa) return;
      var v = this.vertices(b); if (!v.length || v.length > 200) return;
      var k = 1 / (t.escalaTela || 1), lado = 9 * k;
      v.forEach(function (p, i) {
        var h = document.createElement("div"); h.setAttribute("data-pv-alca", "vert"); h.setAttribute("data-pv-v", String(i)); h.className = "pv-vert";
        h.style.left = "calc(" + p[0] + "mm - " + lado / 2 + "px)"; h.style.top = "calc(" + p[1] + "mm - " + lado / 2 + "px)"; h.style.width = h.style.height = lado + "px"; h.style.borderWidth = 1.5 * k + "px";
        h.title = "Arraste para mover este ponto"; t.papel.appendChild(h);
      });
    },
    aplicarVertice: function (U, id, ix, k, p) {
      var a = U.achar(id), b = a && a.folha.blocos[ix]; if (!b) return false;
      var n = this.moverVertice(b, k, p); if (!n) { aviso("Esse ponto deixaria a forma sem tamanho."); return false; }
      var f = clone(a.folha); f.blocos[ix] = n;
      U.gravarFolha(a, f); U.pintar(id); U._pintarProps(); return true;
    },

    /* ------------------------------------------------------------ propriedades próprias das formas */
    propsForma: function (b) {
      var out = [], g = G(), op = function (l) { return l.map(function (v) { return { id: String(v), rotulo: String(v).replace(".", ",") }; }); };
      if (b.forma === "quadro" && global.FolhaQuadroUI) return global.FolhaQuadroUI.params(F.u, F.uid, F.uix, b);
      if (b.forma === "detalhe") return [{ id: "d:nome", rotulo: "Item", leitura: true, valor: b.nome || "Bloco" }, { id: "d:k", rotulo: "Tamanho (1 = o das pranchas)", tipo: "texto", valor: String(b.k).replace(".", ",") }];
      if (b.forma === "cota") {
        out.push({ id: "d:escala", rotulo: "Escala 1: (0 = mm de papel)", tipo: "texto", valor: String(b.escala || 0) });
        out.push({ id: "d:un", rotulo: "Unidade", tipo: "lista", valor: b.un, opcoes: [{ id: "m", rotulo: "metros" }, { id: "cm", rotulo: "centímetros" }, { id: "mm", rotulo: "milímetros" }] });
        out.push({ id: "d:casas", rotulo: "Casas decimais", tipo: "lista", valor: String(b.casas != null ? b.casas : b.escala > 0 ? (b.un === "m" ? 2 : 0) : 1), opcoes: op([0, 1, 2, 3]) });
        out.push({ id: "d:alt", rotulo: "Altura do número (mm)", tipo: "texto", valor: g.fmt(b.alt, 1) });
        out.push({ id: "d:ponta", rotulo: "Ponta", tipo: "lista", valor: b.ponta, opcoes: [{ id: "traco", rotulo: "Traço a 45°" }, { id: "seta", rotulo: "Seta" }] });
        out.push({ id: "d:prefixo", rotulo: "Antes do número", tipo: "texto", valor: b.prefixo || "" });
        out.push({ id: "d:sufixo", rotulo: "Depois do número", tipo: "texto", valor: b.sufixo || "" });
        out.push({ id: "d:texto", rotulo: "Texto no lugar (<> = número)", tipo: "texto", valor: b.texto || "" });
      }
      if (b.forma === "chamada") {
        out.push({ id: "d:editar", rotulo: "Texto", tipo: "botao", rotuloBotao: (b.linhas || []).join(" / ").slice(0, 26) + " — editar…", fn: function () { F.editarTextoChamada(F.u, F.uid, F.uix); } });
        out.push({ id: "d:alt", rotulo: "Altura da letra (mm)", tipo: "texto", valor: g.fmt(b.alt, 1) });
        out.push({ id: "d:negrito", rotulo: "Negrito", tipo: "sim-nao", valor: !!b.negrito });
        out.push({ id: "d:italico", rotulo: "Itálico", tipo: "sim-nao", valor: !!b.italico });
        out.push({ id: "d:ponta", rotulo: "Ponta", tipo: "lista", valor: b.ponta, opcoes: [{ id: "seta", rotulo: "Seta" }, { id: "ponto", rotulo: "Ponto" }, { id: "nada", rotulo: "Sem ponta" }] });
        out.push({ id: "d:cab", rotulo: "Tamanho da ponta (mm)", tipo: "texto", valor: g.fmt(b.cab, 1) });
        out.push({ id: "d:maisseta", rotulo: "Setas: " + ((b.pts || []).length - 2), tipo: "botao", rotuloBotao: "Acrescentar seta", fn: function () { F.armarSetaExtra(F.u, F.uid, F.uix); } });
        if ((b.pts || []).length > 3) out.push({ id: "d:menosseta", rotulo: "", tipo: "botao", rotuloBotao: "Tirar a última seta", fn: function () { F.mudarBloco(F.u, F.uid, F.uix, function (n) { n.pts = n.pts.slice(0, -1); }); } });
      }
      if (b.forma === "polilinha") out.push({ id: "d:fechada", rotulo: "Fechada", tipo: "sim-nao", valor: !!b.fechada });
      if (b.forma === "seta") { out.push({ id: "d:cab", rotulo: "Tamanho da ponta (mm)", tipo: "texto", valor: g.fmt(b.cab, 1) }); out.push({ id: "d:ambas", rotulo: "Ponta nos dois lados", tipo: "sim-nao", valor: !!b.ambas }); }
      if (b.forma === "elipse") { out.push({ id: "d:rx", rotulo: "Raio horizontal (mm)", tipo: "texto", valor: g.fmt(b.rx, 2) }); out.push({ id: "d:ry", rotulo: "Raio vertical (mm)", tipo: "texto", valor: g.fmt(b.ry, 2) }); out.push({ id: "d:ang", rotulo: "Giro (graus)", tipo: "texto", valor: g.fmt(b.ang || 0, 1) }); }
      if (b.forma === "poligono") { out.push({ id: "d:lados", rotulo: "Lados", tipo: "texto", valor: String(b.lados) }); out.push({ id: "d:r", rotulo: "Raio (mm)", tipo: "texto", valor: g.fmt(b.r, 2) }); out.push({ id: "d:ang", rotulo: "Giro (graus)", tipo: "texto", valor: g.fmt(b.ang || 0, 1) }); }
      if (b.forma === "hachura") {
        out.push({ id: "d:padrao", rotulo: "Padrão", tipo: "lista", valor: b.padrao, opcoes: Object.keys(g.PADROES).map(function (n) { return { id: n, rotulo: n }; }) });
        out.push({ id: "d:fator", rotulo: "Espaçamento (×)", tipo: "lista", valor: String(b.fator), opcoes: op([0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8]) });
        out.push({ id: "d:angulo", rotulo: "Giro do padrão (graus)", tipo: "texto", valor: g.fmt(b.angulo, 1) });
        out.push({ id: "d:borda", rotulo: "Contorno", tipo: "sim-nao", valor: !!b.borda });
      }
      return out;
    },
    /* true = o pid era daqui (n já alterado) · false = não é daqui · null = valor recusado */
    mudarForma: function (n, pid, valor) {
      var k = String(pid).slice(2), num = function (v) { return parseFloat(String(v).replace(",", ".")); };
      if (n.forma === "quadro" && global.FolhaQuadroUI) return global.FolhaQuadroUI.mudar(F.u, F.uid, F.uix, n, pid, valor);
      if (n.forma === "detalhe") { var kk = num(valor); if (k !== "k") return false; if (!(kk >= 0.3 && kk <= 5)) { aviso("Tamanho de 0,3 a 5."); return null; } n.k = kk; return true; }
      if (n.forma === "cota" || n.forma === "chamada") {
        if (k === "negrito" || k === "italico") { n[k] = !!valor && valor !== "false"; return true; }
        if (k === "un" || k === "ponta") { n[k] = String(valor); if (k === "un") delete n.casas; return true; }
        if (k === "prefixo" || k === "sufixo" || k === "texto") { n[k] = String(valor || ""); return true; }
        if (k === "escala" || k === "casas" || k === "alt" || k === "cab") {
          var x = num(valor); if (!isFinite(x) || x < 0 || ((k === "alt" || k === "cab") && x < 0.8)) { aviso("Valor inválido: digite um número."); return null; }
          n[k] = x; return true;
        }
      }
      if (k === "fechada" || k === "ambas" || k === "borda") { n[k] = !!valor && valor !== "false"; return true; }
      if (k === "padrao") { n.padrao = String(valor); this.opt.padrao = n.padrao; return true; }
      if (/^(cab|rx|ry|ang|r|lados|fator|angulo)$/.test(k) && pid.indexOf("d:") === 0) {
        if (k === "ang" && n.forma !== "elipse" && n.forma !== "poligono") return false;
        var v = num(valor), minimo = k === "ang" || k === "angulo" ? -360 : k === "lados" ? 3 : 0.25;
        if (!isFinite(v) || v < minimo) { aviso("Valor inválido: digite um número" + (minimo > 0 ? " a partir de " + String(minimo).replace(".", ",") : "") + "."); return null; }
        if ((n.forma === "elipse" || n.forma === "poligono") && (k === "rx" || k === "ry" || k === "r" || k === "ang")) { n.cx = n.x + n.w / 2; n.cy = n.y + n.h / 2; }
        n[k] = v; if (k === "lados") this.opt.lados = Math.round(v);
        return true;
      }
      return false;
    },

    /* ------------------------------------------------------------ eventos (antes dos do bimfolhaui) */
    /* ⚠ F3 e F8 são do snap/orto do MODELO, ouvidos no document: com uma folha na frente eles ligavam o encaixe da planta
       (escondida) e a folha não via nada. No window a captura chega antes, só quando a folha é a aba ativa. */
    teclasFn: function (U) {
      var self = this; if (this._fn || !global.addEventListener) return; this._fn = true;
      global.addEventListener("keydown", function (e) {
        if ((e.key !== "F3" && e.key !== "F8") || e.ctrlKey || e.altKey || e.metaKey) return;
        var g = U.G && U.G(), st = g && g._bimVxEst && g._bimVxEst(), id = st && st.ativa, t = id && U._telas[id];
        if (!t || !t.el || !t.el.offsetWidth || !U.ehFolha(id)) return;
        e.preventDefault(); e.stopImmediatePropagation();
        self.alternar(U, id, e.key === "F8" ? "orto" : "encaixe");
      }, true);
    },

    ligar: function (U, c, id) {
      var self = this, arrasto = null;
      this.teclasFn(U);
      function comFerr() { return U._ferr && U._ferr.id === id && FERR[U._ferr.qual]; }
      function fora(ev) { return ev.target && ev.target.closest && (ev.target.closest(".pv-barra") || ev.target.closest(".pv-menu") || ev.target.closest(".pv-edit")); }
      function parar(ev) { ev.preventDefault(); ev.stopImmediatePropagation(); }
      c.addEventListener("pointerdown", function (ev) {
        if (ev.button !== 0 || U._editor || fora(ev)) return;
        if (comFerr()) { parar(ev); U._fecharMenu(); try { c.focus({ preventScroll: true }); } catch (e) {} self.clique(U, id, ev); return; }
        var h = ev.target && ev.target.closest ? ev.target.closest('[data-pv-alca="vert"]') : null;
        if (h && U._sel && U._sel.id === id) {
          parar(ev);
          arrasto = { ix: U._sel.ix, k: +h.getAttribute("data-pv-v"), el: h, al: self.alvos(U, id, U._sel.ix), p: null };
          try { c.setPointerCapture(ev.pointerId); } catch (e2) {}
        }
      }, true);
      c.addEventListener("pointermove", function (ev) {
        if (arrasto) {
          var a = U.achar(id), b = a && a.folha.blocos[arrasto.ix]; if (!b) return;
          var v = self.vertices(b), viz = v.length > 1 ? v[arrasto.k ? arrasto.k - 1 : 1] : null;
          var r = self.ponto(U, id, ev, b.pts ? viz : null, arrasto.al); if (!r) return;
          arrasto.p = r.p;
          var n = self.moverVertice(b, arrasto.k, r.p), t = U._telas[id];
          if (n && t && t.papel) {
            var el = t.papel.querySelector(".pv-previa");
            if (!el) { el = document.createElementNS("http://www.w3.org/2000/svg", "svg"); el.setAttribute("class", "pv-previa"); el.setAttribute("viewBox", "0 0 " + t.P.w + " " + t.P.h); el.style.cssText = "position:absolute;left:0;top:0;width:" + t.P.w + "mm;height:" + t.P.h + "mm;pointer-events:none;overflow:visible"; t.papel.appendChild(el); }
            el.innerHTML = FD().svg(n, {});
          }
          ev.stopImmediatePropagation(); return;
        }
        if (!comFerr()) return;
        var fe = U._ferr, base = fe.pts.length ? fe.pts[fe.pts.length - 1] : null, al = self.alvos(U, id);
        fe.pts.forEach(function (p) { al.pts.push({ p: p, t: "ponta" }); });
        var q = self.ponto(U, id, ev, base, al); if (!q) return;
        fe.hover = q.p; self.previa(U, id, q);
      }, true);
      c.addEventListener("pointerup", function (ev) {
        if (!arrasto) return;
        var m = arrasto; arrasto = null; ev.stopImmediatePropagation();
        U._tirarPrevia(id);
        if (m.p) self.aplicarVertice(U, id, m.ix, m.k, m.p);
      }, true);
      c.addEventListener("contextmenu", function (ev) {
        if (!comFerr() || fora(ev)) return;
        parar(ev);
        var def = FERR[U._ferr.qual];
        if (U._ferr.pts.length >= def.min) self.terminar(U, id); else self.cancelar(U, id);
      }, true);
      c.addEventListener("dblclick", function (ev) { if (comFerr()) ev.stopImmediatePropagation(); }, true);
      c.addEventListener("keydown", function (ev) {
        var tg = ev.target; if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable)) return;
        if (self.tecla(U, id, ev)) parar(ev);
      }, true);
    }
  };
  global.FolhaFerramentas = F;
  if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
