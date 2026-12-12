/* =====================================================================
 * inflotesui.js - LOTEAMENTO (INF-5, NativBIM Infra; previa `?previa=visual,modelador`). JANELA padrao da casa (InfJanela.adotar: arrasta, amplia, abre em outra janela).
 *   Fiacao FINA: o calculo e do js/inflote.js (+ js/infloteregiao.js), o memorial do js/infloterelatorio.js, as pranchas do js/inflotepranchas.js, KML/SHP/GeoJSON do
 *   js/infloteexport.js e as ops (loteamento + fluxo integrado nas ferramentas existentes) do js/infloteops.js. Aqui so: desenhar a gleba/curso/faixa/area na planta,
 *   formularios, ler o terreno e os eixos do projeto, mostrar o resultado e disparar as saidas.
 *   Nada e inventado: percentual, lote minimo maior que o federal e recuos entram so quando a pessoa informa ("parametro do municipio - informe").
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o no raiz pode estar em OUTRO documento. DOC() e o documento do proprio no; mousemove/mouseup passam por OUVIR.
     ⚠ Voltar a usar global.document aqui quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-lote", ev, fn); else global.addEventListener(ev, fn); }
  function IL() { return global.InfLote || null; }
  function GR() { return global.InfLoteRegiao || null; }
  function LO() { return global.InfLoteOps || null; }
  function B() { return global.BIM || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n2(v, c) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "—"; }
  function pnum(s) { var t = String(s == null ? "" : s).trim(); if (t === "") return null; var v = Number(t.replace(",", ".")); return isFinite(v) ? v : null; }
  function el(id) { return DOC().getElementById(id); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function opsAtuais() { var b = B(); try { return b && b.editarOps ? b.editarOps() : []; } catch (e) { return []; } }
  function enviar(o) { var b = B(); if (U.ui && U.ui._enviar) return U.ui._enviar(o); return !!(b && b.instOp && b.instOp(o)); }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }

  var CORES = { gleba: "#1f2937", app: "#2e7d32", faixa: "#8d6e63", decl: "#e67e22", via: "#b0b7c0", lote: "#1565c0", loteRuim: "#c62828", quadra: "#64748b", verde: "#66bb6a", institucional: "#ab47bc", viario: "#90a4ae" };

  function defVazia() {
    return { id: "lote1", nome: "Loteamento", gleba: [], cursos: [], faixas: [], areas: [], ruas: [], urbanaConsolidada: false,
      declividade: { ativa: true, limite: 30, ilhaMin: 100 }, parcelamento: { modo: "frente", frente: null, prof: null, n: null }, municipio: { base: "gleba" } };
  }
  var U = {
    aberto: false, ui: null, aba: "gleba", ferr: "nav", rasc: [], areaTipo: "verde", def: defVazia(), R: null, ctx: null,
    vista: { cx: 0, cz: 0, esc: 1, w: 800, h: 600 }, mouse: null, msg: [], sujo: false, avisosCtx: [], arrasto: null, folhas: null, eixosLista: [], secoesLista: [], ajustou: false
  };

  /* ---------------------------------------------------------- o projeto: terreno, eixos, seccoes */
  function superficie() {
    var st = estado(), BT = global.BimTerreno; try { var t = st && st.terreno; if (t && arr(t.topos).length && BT && BT.superficieDe) { var S = BT.superficieDe(st, t.topos[0].id); return S && S.ok ? S : null; } } catch (e) {}
    return null;
  }
  function norteProjeto() { var st = estado(), im = st && st.terreno && st.terreno.implantacao; return im && fin(Number(im.anguloNorte)) ? Number(im.anguloNorte) : 0; }
  function geoProjeto() { var st = estado(), im = st && st.terreno && st.terreno.implantacao; if (!im || im.lat == null || im.lon == null || im.lat === "" || im.lon === "") return null; return { lat: Number(im.lat), lon: Number(im.lon), anguloNorte: Number(im.anguloNorte) || 0 }; }
  /* divisa da superficie: o contorno desenhado (limite) se houver; senao a borda da malha */
  function glebaDaSuperficie() {
    var S = superficie(), G = GR(); if (!S) return null;
    var P = null, st = estado(), topo = st.terreno.topos[0];
    if (arr(topo.limite).length >= 3) P = topo.limite.map(function (q) { return { x: q.x, z: q.z }; });
    else if (arr(S.borda).length >= 3) P = S.borda.map(function (i) { return { x: S.P[i][0], z: S.P[i][1] }; });
    if (!P) return null;
    if (P.length > 400 && G && G.simplificar) { var q = G.simplificar(P.map(function (a) { return [a.x, a.z]; }).concat([[P[0].x, P[0].z]]), 0.5); q.pop(); P = q.map(function (a) { return { x: a[0], z: a[1] }; }); }
    /* vértice alinhado com os vizinhos (a borda da malha tem um ponto a cada nó da grade) não é vértice da gleba: sem ele o quadro de rumos e o memorial saem com 4 lados, não com 120 */
    var Q = P.slice(), mudou = true;
    while (mudou && Q.length > 3) {
      mudou = false;
      for (var i = 0; i < Q.length && Q.length > 3; i++) {
        var a0 = Q[(i + Q.length - 1) % Q.length], b0 = Q[i], c0 = Q[(i + 1) % Q.length], dx = c0.x - a0.x, dz = c0.z - a0.z, L0 = Math.sqrt(dx * dx + dz * dz);
        if (L0 > 0 && Math.abs(dx * (a0.z - b0.z) - (a0.x - b0.x) * dz) / L0 < 0.02) { Q.splice(i, 1); i--; mudou = true; }
      }
    }
    return Q;
  }
  function declividadeCtx() {
    var S = superficie(), BT = global.BimTerreno; if (!S || !BT || !BT.plano) return null;
    var tris = [], pct = [];
    S.T.forEach(function (t, k) { var a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]], p = BT.plano(S, k); if (!p || !isFinite(p.b) || !isFinite(p.c)) return; tris.push([[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]]); pct.push(100 * Math.sqrt(p.b * p.b + p.c * p.c)); });
    return tris.length ? { tris: tris, pct: pct } : null;
  }
  function lerEixos() {
    var EU = global.InfEixoUI, EX = global.InfEixo, VS = global.InfViaSecao, st = estado(), IL_ = IL(), eixos = {}, lista = [], secoes = {}, slista = [];
    if (VS && IL_) {
      var bib = VS.biblioteca ? VS.biblioteca() : {}; Object.keys(bib).forEach(function (k) { var r = IL_.resumoSecao(bib[k]); if (r) { secoes[k] = r; } });
      arr(VS.tiposDasOps ? VS.tiposDasOps(opsAtuais()) : []).forEach(function (t) { var r = IL_.resumoSecao(t); if (r) secoes[t.id] = r; });
      Object.keys(secoes).forEach(function (k) { slista.push({ id: k, nome: secoes[k].nome || k, largura: secoes[k].largura }); });
    }
    if (EU && EX && st) arr(EU.eixosDasOps(opsAtuais())).forEach(function (par) {
      try {
        var d = EU.dadosDe(par, st); if (!d.A || !d.A.ok) return;
        var pl = EX.polilinha(d.A, 2).map(function (q) { return { x: q.x, z: q.z }; });
        eixos[String(par.eixo.id)] = { nome: par.eixo.nome || ("Eixo " + par.eixo.id), pts: pl };
        lista.push({ id: String(par.eixo.id), nome: par.eixo.nome || ("Eixo " + par.eixo.id), pts: pl.length });
      } catch (e) {}
    });
    U.eixosLista = lista; U.secoesLista = slista; return { eixos: eixos, secoes: secoes };
  }
  function montarCtx() { var e = lerEixos(); return { eixos: e.eixos, secoes: e.secoes, declividade: declividadeCtx(), anguloNorte: norteProjeto() }; }

  /* ---------------------------------------------------------- calculo */
  function recalcular() {
    var L = IL(); if (!L) { U.R = null; return; }
    U.ctx = montarCtx();
    try { U.R = L.calcular(U.def, U.ctx); } catch (e) { U.R = { ok: false, motivo: "Falha no cálculo: " + (e && e.message || e), avisos: [], pendencias: [] }; }
    if (U.R && U.R.ok && !U.ajustou) { U.ajustou = true; enquadrar(); }
    U.folhas = null;
  }
  function msg(m) { U.msg = m ? (Array.isArray(m) ? m : [m]) : []; var e = el("il-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function mudou(refazer) { U.sujo = true; if (refazer !== false) recalcular(); painel(); desenhar(); }

  /* ---------------------------------------------------------- vista */
  function enquadrar() {
    var P = U.def.gleba; if (P.length < 3) return;
    var x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity; P.forEach(function (q) { x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); z0 = Math.min(z0, q.z); z1 = Math.max(z1, q.z); });
    var w = Math.max(U.vista.w, 100), h = Math.max(U.vista.h, 100), e = Math.min((w - 40) / Math.max(x1 - x0, 1), (h - 40) / Math.max(z1 - z0, 1));
    U.vista.esc = e > 0 && isFinite(e) ? e : 1; U.vista.cx = (x0 + x1) / 2; U.vista.cz = (z0 + z1) / 2;
  }
  function paraTela(x, z) { var v = U.vista; return [v.w / 2 + (x - v.cx) * v.esc, v.h / 2 + (z - v.cz) * v.esc]; }
  function paraMundo(px, py) { var v = U.vista; return [v.cx + (px - v.w / 2) / v.esc, v.cz + (py - v.h / 2) / v.esc]; }

  /* ---------------------------------------------------------- planta (canvas) */
  function trilha(c, p, fechar) { p.forEach(function (q, i) { var s = paraTela(q[0], q[1]); if (i) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); if (fechar) c.closePath(); }
  function pintar(c, regs, cor, alfa) {
    c.save(); c.globalAlpha = alfa; c.fillStyle = cor; c.beginPath();
    arr(regs).forEach(function (a) { if (a.p && a.p.length >= 3) trilha(c, a.p, true); });
    c.fill("evenodd"); c.restore();
  }
  function desenhar() {
    var cv = el("il-cv"); if (!cv) return;
    var r = cv.parentNode.getBoundingClientRect(), dpr = 1;
    if (r.width < 10 || r.height < 10) return;
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); U.vista.w = r.width; U.vista.h = r.height;
    var c = cv.getContext("2d"); c.clearRect(0, 0, cv.width, cv.height); c.fillStyle = "#f7faf7"; c.fillRect(0, 0, cv.width, cv.height);
    var R = U.R, d = U.def, v = U.vista;
    function linha(pts, cor, larg, fechar, trac) { if (pts.length < 2) return; c.save(); c.strokeStyle = cor; c.lineWidth = larg; if (trac) c.setLineDash(trac); c.beginPath(); trilha(c, pts.map(function (q) { return Array.isArray(q) ? q : [q.x, q.z]; }), fechar); c.stroke(); c.restore(); }
    if (R && R.ok) {
      pintar(c, R.regioes.leito, "#1565c0", 0.45); pintar(c, R.regioes.dominio, "#795548", 0.3); pintar(c, R.regioes.app, CORES.app, 0.35); pintar(c, R.regioes.faixa, CORES.faixa, 0.35); pintar(c, R.regioes.decl, CORES.decl, 0.35); pintar(c, R.regioes.via, CORES.via, 0.7);
      arr(R.publicas).forEach(function (pb) { pintar(c, pb.regiao || (pb.anel ? [pb.anel] : []), CORES[pb.tipo] || CORES.verde, 0.45); });
      R.quadras.forEach(function (b) { b.regiao.forEach(function (a) { c.save(); c.strokeStyle = CORES.quadra; c.lineWidth = 1.5; c.beginPath(); trilha(c, a.p, true); c.stroke(); c.restore(); }); });
      R.lotes.forEach(function (l) { c.save(); c.fillStyle = l.ok ? "rgba(21,101,192,.10)" : "rgba(198,40,40,.25)"; c.strokeStyle = l.ok ? CORES.lote : CORES.loteRuim; c.lineWidth = 1; c.beginPath(); trilha(c, l.anel.p, true); c.fill(); c.stroke(); c.restore(); });
      if (v.esc > 2.2) { var G = GR(); c.save(); c.font = "11px Segoe UI,Arial"; c.textAlign = "center"; c.textBaseline = "middle"; R.lotes.forEach(function (l) { var ce = G.centroide(l.anel.p), s = paraTela(ce[0], ce[1]); c.fillStyle = l.ok ? "#0d3b73" : "#a00"; c.fillText(String(l.num), s[0], s[1]); }); c.restore(); }
      R.ruas.forEach(function (ru) { linha(ru.pts, "#455a64", 1, false, [6, 4]); });
    }
    if (d.gleba.length >= 2) linha(d.gleba, CORES.gleba, 2.2, d.gleba.length >= 3);
    if (R && R.ok) { c.save(); c.font = "bold 11px Segoe UI,Arial"; c.fillStyle = "#1f2937"; R.gleba.anel.p.forEach(function (q, i) { var s = paraTela(q[0], q[1]); c.beginPath(); c.arc(s[0], s[1], 3, 0, 6.2832); c.fill(); c.fillText("V" + (i + 1), s[0] + 5, s[1] - 5); }); c.restore(); }   /* numerados pelo anel normalizado (o do memorial) */
    d.cursos.forEach(function (cu) { linha(cu.pts, "#1565c0", 2.5, false); });
    d.faixas.forEach(function (fx) { linha(fx.pts, "#6d4c41", 2, false, [8, 4]); });
    d.areas.forEach(function (a) { linha(a.pts, CORES[a.tipo] || CORES.verde, 2, true, [3, 3]); });
    U.eixosLista.forEach(function (e) { var em = U.ctx && U.ctx.eixos[e.id]; if (em && !d.ruas.some(function (r) { return r.eixoId === e.id; })) linha(em.pts, "#9aa5ad", 1, false, [2, 4]); });
    if (U.rasc.length) { linha(U.rasc.map(function (q) { return [q.x, q.z]; }).concat(U.mouse ? [U.mouse] : []), "#d81b60", 2, false, [5, 3]); U.rasc.forEach(function (q) { var s = paraTela(q.x, q.z); c.fillStyle = "#d81b60"; c.fillRect(s[0] - 3, s[1] - 3, 6, 6); }); }
    var e = el("il-coord"); if (e) e.textContent = U.mouse ? "x " + n2(U.mouse[0], 1) + "  z " + n2(U.mouse[1], 1) + "  |  1 px = " + n2(1 / v.esc, 2) + " m" : "";
  }

  /* ---------------------------------------------------------- acoes de desenho */
  function iniciarFerr(f) { U.ferr = f; U.rasc = []; var cv = el("il-cv"); if (cv) cv.style.cursor = f === "nav" ? "grab" : "crosshair"; painel(); }
  function concluirDesenho() {
    var f = U.ferr, p = U.rasc.map(function (q) { return { x: Math.round(q.x * 1000) / 1000, z: Math.round(q.z * 1000) / 1000 }; });
    if (f === "gleba") { if (p.length < 3) { msg("A gleba precisa de 3 vértices ou mais."); return; } U.def.gleba = p; U.ajustou = false; }
    else if (f === "curso") { if (p.length < 2) { msg("O curso d'água precisa de 2 pontos ou mais."); return; } U.def.cursos.push({ id: "c" + Date.now().toString(36), nome: "Curso d'água " + (U.def.cursos.length + 1), largura: null, regime: "perene", pts: p }); }
    else if (f === "faixa") { if (p.length < 2) { msg("A faixa precisa de 2 pontos ou mais."); return; } U.def.faixas.push({ id: "f" + Date.now().toString(36), nome: "Faixa " + (U.def.faixas.length + 1), tipo: "rodovia", dominio: null, pts: p }); }
    else if (f === "area") { if (p.length < 3) { msg("A área precisa de 3 vértices ou mais."); return; } U.def.areas.push({ id: "a" + Date.now().toString(36), tipo: U.areaTipo, nome: (IL().TIPOS_AREA[U.areaTipo] || "Área") + " " + (U.def.areas.length + 1), pts: p }); }
    else return;
    U.rasc = []; U.ferr = "nav"; msg(""); mudou();
  }
  function gleba_divisa() { var P = glebaDaSuperficie(); if (!P) { msg("O projeto não tem terreno com contorno. Desenhe a gleba na planta ou crie o terreno (Terreno pelo mapa / Superfícies)."); return; } U.def.gleba = P; U.ajustou = false; msg("Gleba = divisa do terreno do projeto (" + P.length + " vértices)."); mudou(); }
  function gleba_digitada() {
    var t = (el("il-gtxt") || {}).value || "", p = [];
    t.split(/\n/).forEach(function (ln) { var m = ln.replace(/;/g, " ").trim().split(/[\s]+/); if (m.length >= 2) { var x = pnum(m[0]), z = pnum(m[1]); if (x != null && z != null) p.push({ x: x, z: z }); } });
    if (p.length < 3) { msg("Digite um vértice por linha: x z (metros do projeto, x leste, z sul)."); return; }
    U.def.gleba = p; U.ajustou = false; msg("Gleba com " + p.length + " vértices."); mudou();
  }
  function lerCursosDoMapa() {
    var M = global.InfMapaUI, cs = M && M.cursosMarcados ? M.cursosMarcados() : [];
    if (!cs.length) { msg("Nenhum curso d'água marcado no Terreno pelo mapa. Marque lá ou desenhe aqui."); return; }
    cs.forEach(function (cu, i) { U.def.cursos.push({ id: "m" + Date.now().toString(36) + i, nome: "Curso d'água (mapa) " + (i + 1), largura: null, regime: "perene", pts: cu.pts }); });
    msg(cs.length + " curso(s) d'água trazido(s) do mapa. Informe a largura de cada um."); mudou();
  }

  /* ---------------------------------------------------------- painel (formularios) */
  var ABAS = [["gleba", "Gleba"], ["restr", "Restrições"], ["ruas", "Ruas"], ["parc", "Parcelamento"], ["mun", "Município"], ["res", "Resultado"], ["saidas", "Saídas"]];
  function campo(rot, caminho, val, tit, larg) { return "<div class='il-l'><label title='" + esc(tit || "") + "'>" + esc(rot) + "</label><input type='text' style='width:" + (larg || 90) + "px' data-ilc='" + caminho + "' value='" + esc(val == null ? "" : String(val).replace(".", ",")) + "'></div>"; }
  function painel() {
    var e = el("il-lado"); if (!e) return;
    var ab = el("il-abas"); if (ab) ab.innerHTML = ABAS.map(function (a) { return "<button class='il-bt" + (U.aba === a[0] ? " on" : "") + "' data-il='aba' data-v='" + a[0] + "'>" + a[1] + "</button>"; }).join("");
    var h = [], d = U.def, R = U.R, L = IL();
    if (U.aba === "gleba") {
      h.push("<h4>Gleba</h4><div class='il-n'>A gleba é o terreno a lotear. Traga a divisa do terreno do projeto, desenhe o polígono na planta ou digite os vértices.</div>");
      h.push("<button class='il-bt' data-il='divisa'>Usar a divisa do terreno</button><button class='il-bt" + (U.ferr === "gleba" ? " on" : "") + "' data-il='ferr' data-v='gleba'>Desenhar na planta</button>");
      h.push("<div class='il-n'>Ou digite (x z por linha, em metros):</div><textarea id='il-gtxt' rows='4' style='width:96%'>" + esc(d.gleba.map(function (q) { return q.x + " " + q.z; }).join("\n")) + "</textarea><br><button class='il-bt' data-il='gdigitada'>Aplicar vértices</button>");
      if (R && R.ok) {
        h.push("<h4>Medidas</h4><div class='il-n'>Área: <b>" + n2(R.gleba.area, 2) + " m²</b> (" + n2(R.gleba.area / 10000, 4) + " ha) · Perímetro: <b>" + n2(R.gleba.perimetro, 2) + " m</b> · Vértices: " + R.gleba.vertices + "</div>");
        h.push("<table class='il-t'><tr><th>Lado</th><th>Rumo / azimute</th><th>Distância</th></tr>" + R.gleba.lados.map(function (l, i) { return "<tr><td>" + (i + 1) + "</td><td>" + esc(l.rumo || "") + (l.azimute != null ? " (" + esc(l.az || n2(l.azimute, 4)) + ")" : "") + "</td><td>" + n2(l.dist, 2) + " m</td></tr>"; }).join("") + "</table>");
        h.push("<div class='il-n'>Vértices numerados no sentido <b>horário</b> (planta com o norte para cima), a partir do 1. " + arr(R.notasTecnicas).map(esc).join(" ") + "</div>");
      }
    } else if (U.aba === "restr") {
      h.push("<h4>Cursos d'água (APP — Lei 12.651/2012, art. 4º, I)</h4>");
      d.cursos.forEach(function (cu, i) {
        h.push("<div class='il-cx'><b>" + esc(cu.nome) + "</b> <button class='il-bt' data-il='del' data-k='cursos' data-i='" + i + "'>Apagar</button>" +
          campo("Largura do curso (m)", "cursos." + i + ".largura", cu.largura, "A faixa de APP depende da largura: <10 m = 30 m de cada lado...") +
          "<div class='il-l'><label title='Lei 12.651, art. 4º, IV: raio mínimo de 50 m em volta de nascente ou olho d&#39;água PERENE'><input type='checkbox' data-ilc='cursos." + i + ".nasce'" + (cu.nasce ? " checked" : "") + "> A nascente fica no 1º ponto</label></div>" +
          "<div class='il-l'><label>Regime</label><select data-ilc='cursos." + i + ".regime'><option value='perene'" + (cu.regime === "perene" ? " selected" : "") + ">perene</option><option value='intermitente'" + (cu.regime === "intermitente" ? " selected" : "") + ">intermitente</option><option value='efemero'" + (cu.regime === "efemero" ? " selected" : "") + ">efêmero (não gera APP)</option></select></div></div>");
      });
      h.push("<button class='il-bt" + (U.ferr === "curso" ? " on" : "") + "' data-il='ferr' data-v='curso'>Desenhar curso d'água</button><button class='il-bt' data-il='cursosmapa'>Trazer do mapa</button>");
      h.push("<div class='il-l'><label><input type='checkbox' data-ilc='urbanaConsolidada'" + (d.urbanaConsolidada ? " checked" : "") + "> Área urbana consolidada</label></div>");
      h.push(campo("Faixa marginal do município (m)", "municipio.faixaMarginalUrbana", d.municipio.faixaMarginalUrbana, "Parâmetro do município — informe (art. 4º, §10)"));
      h.push("<h4>Faixa não edificável (Lei 6.766/1979, art. 4º, III rodovia e III-A ferrovia)</h4>");
      d.faixas.forEach(function (fx, i) {
        h.push("<div class='il-cx'><b>" + esc(fx.nome) + "</b> <button class='il-bt' data-il='del' data-k='faixas' data-i='" + i + "'>Apagar</button>" +
          "<div class='il-l'><label>Tipo</label><select data-ilc='faixas." + i + ".tipo'><option value='rodovia'" + (fx.tipo === "rodovia" ? " selected" : "") + ">rodovia</option><option value='ferrovia'" + (fx.tipo === "ferrovia" ? " selected" : "") + ">ferrovia</option></select></div>" +
          campo("Faixa de domínio (m)", "faixas." + i + ".dominio", fx.dominio, "Largura total da faixa de domínio (documento do órgão). Os 15 m não edificáveis são medidos da BORDA dela; a área do domínio é do órgão e aparece à parte no quadro") + "</div>");
      });
      h.push("<button class='il-bt" + (U.ferr === "faixa" ? " on" : "") + "' data-il='ferr' data-v='faixa'>Desenhar rodovia/ferrovia</button>");
      h.push("<h4>Declividade (Lei 6.766/1979, art. 3º, parágrafo único, III)</h4><div class='il-l'><label><input type='checkbox' data-ilc='declividade.ativa'" + (d.declividade.ativa ? " checked" : "") + "> Descontar terreno íngreme</label></div>");
      h.push(campo("Limite (%)", "declividade.limite", d.declividade.limite, "A lei fala em 30 % ou mais") + campo("Mancha mínima (m²)", "declividade.ilhaMin", d.declividade.ilhaMin, "Manchas menores não são descontadas (o projetista decide)"));
      h.push("<h4>Áreas públicas desenhadas</h4>");
      d.areas.forEach(function (a, i) { h.push("<div class='il-cx'>" + esc(a.nome) + " <button class='il-bt' data-il='del' data-k='areas' data-i='" + i + "'>Apagar</button></div>"); });
      h.push("<select id='il-atipo' data-il='atipo'>" + Object.keys(L.TIPOS_AREA).map(function (k) { return "<option value='" + k + "'" + (U.areaTipo === k ? " selected" : "") + ">" + esc(L.TIPOS_AREA[k]) + "</option>"; }).join("") + "</select> <button class='il-bt" + (U.ferr === "area" ? " on" : "") + "' data-il='ferr' data-v='area'>Desenhar área</button>");
    } else if (U.aba === "ruas") {
      h.push("<h4>Ruas do loteamento</h4><div class='il-n'>As ruas são os eixos da ferramenta Eixos e greides (INF-3) com a seção-tipo da ferramenta Vias (INF-4). Marque os eixos que são ruas deste loteamento.</div>");
      if (!U.eixosLista.length) h.push("<div class='il-av'>O projeto não tem eixos. Crie-os em Eixos e greides e volte aqui.</div>");
      U.eixosLista.forEach(function (ex, i) {
        var r = d.ruas.filter(function (q) { return q.eixoId === ex.id; })[0], sel = r ? r.secaoId : "";
        h.push("<div class='il-cx'><label><input type='checkbox' data-il='rua' data-v='" + esc(ex.id) + "'" + (r ? " checked" : "") + "> <b>" + esc(ex.nome) + "</b></label>" + (r ?
          "<div class='il-l'><label>Seção-tipo</label><select data-ilc='ruas." + d.ruas.indexOf(r) + ".secaoId'><option value=''>— escolha —</option>" + U.secoesLista.map(function (s) { return "<option value='" + esc(s.id) + "'" + (sel === s.id ? " selected" : "") + ">" + esc(s.nome) + " (" + n2(s.largura, 2) + " m)</option>"; }).join("") + "</select></div>" +
          campo("Largura total (m)", "ruas." + d.ruas.indexOf(r) + ".largura", r.largura, "Vazio = a da seção-tipo") + campo("Nome da rua", "ruas." + d.ruas.indexOf(r) + ".nome", r.nome, "", 140) : "") + "</div>");
      });
    } else if (U.aba === "parc") {
      var P = d.parcelamento;
      h.push("<h4>Parcelamento</h4><div class='il-l'><label>Modo</label><select data-ilc='parcelamento.modo'><option value='frente'" + (P.modo === "frente" ? " selected" : "") + ">Frente × profundidade</option><option value='numero'" + (P.modo === "numero" ? " selected" : "") + ">Número de lotes por quadra</option></select></div>");
      if (P.modo === "frente") h.push(campo("Frente do lote (m)", "parcelamento.frente", P.frente, "Largura do lote voltada para a rua") + campo("Profundidade (m)", "parcelamento.prof", P.prof, "Distância da rua ao fundo"));
      else h.push(campo("Lotes por quadra", "parcelamento.n", P.n, "") + campo("Profundidade (m)", "parcelamento.prof", P.prof, "Distância da rua ao fundo"));
      h.push("<div class='il-n'>Lote mínimo federal: " + L.MIN_FEDERAL.area + " m² e " + L.MIN_FEDERAL.frente + " m de frente (Lei 6.766/1979, art. 4º, II). Lote abaixo do mínimo fica VERMELHO, com o motivo.</div>");
    } else if (U.aba === "mun") {
      h.push("<h4>Parâmetros do município</h4><div class='il-n'>Nenhum valor é pré-preenchido: o que o município fixa em lei, você informa. Vazio = “parâmetro do município — informe” e a comparação fica pendente.</div>");
      L.PARAM_MUNICIPIO.forEach(function (p) { h.push(campo(p.rot, "municipio." + p.k, d.municipio[p.k], p.dica, 80)); });
      h.push("<div class='il-l'><label>Base dos percentuais</label><select data-ilc='municipio.base'><option value='gleba'" + (d.municipio.base !== "loteavel" ? " selected" : "") + ">área da gleba</option><option value='loteavel'" + (d.municipio.base === "loteavel" ? " selected" : "") + ">área loteável</option></select></div>");
    } else if (U.aba === "res") {
      if (!R) h.push("<div class='il-av'>Sem cálculo.</div>");
      else if (!R.ok) h.push("<div class='il-av'>" + esc(R.motivo || "Sem resultado.") + "</div>");
      else {
        var Q = R.quadro;
        h.push("<h4>Quadro de áreas</h4><table class='il-t'><tr><th>Item</th><th>m²</th><th>% gleba</th></tr>" + Q.linhas.map(function (l) { return "<tr><td>" + esc(l.nome) + "</td><td>" + n2(l.area, 2) + "</td><td>" + n2(l.pctGleba, 2) + "</td></tr>"; }).join("") + "</table>");
        h.push(Q.fecha ? "<div class='il-ok'>O quadro fecha com a área da gleba (erro " + n2(Q.erro, 4) + " m²).</div>" : "<div class='il-av'>⚠ O QUADRO NÃO FECHA: diferença de " + n2(Q.erro, 4) + " m². Resultado reprovado.</div>");
        h.push("<h4>Comparação com o município</h4><table class='il-t'>" + Q.comparacao.map(function (c) { return "<tr><td>" + esc(c.nome) + "</td><td class='" + (c.ok === false ? "ruim" : "") + "'>" + esc(c.situacao) + "</td></tr>"; }).join("") + "</table>");
        h.push("<h4>Lotes (" + R.lotes.length + ")</h4><div class='il-n'>Quadras: " + R.quadras.length + " · Lotes abaixo do mínimo: " + R.lotes.filter(function (l) { return !l.ok; }).length + "</div>");
        h.push("<div class='il-tab'><table class='il-t'><tr><th>Q</th><th>Lote</th><th>Área</th><th>Frente</th><th>Situação</th></tr>" + R.lotes.map(function (l) { return "<tr class='" + (l.ok ? "" : "ruim") + "'><td>" + esc(l.quadraNum != null ? l.quadraNum : l.quadra) + "</td><td>" + l.num + (l.esquina ? " (esq.)" : "") + "</td><td>" + n2(l.area, 2) + "</td><td>" + n2(l.frente, 2) + "</td><td>" + (l.ok ? "atende" : esc(arr(l.motivos).join("; "))) + "</td></tr>"; }).join("") + "</table></div>");
        arr(R.avisos).forEach(function (a) { h.push("<div class='il-av'>⚠ " + esc(a) + "</div>"); });
        arr(R.pendencias).forEach(function (a) { h.push("<div class='il-pe'>Pendente: " + esc(a) + "</div>"); });
      }
    } else if (U.aba === "saidas") {
      var ok = !!(R && R.ok);
      h.push("<h4>Documentos</h4><div class='il-n'>Só saem de um cálculo que fecha. " + (ok ? "" : "<b>Calcule o loteamento primeiro.</b>") + "</div>");
      h.push("<button class='il-bt pri' data-il='memorial'>Memorial (HTML)</button><button class='il-bt' data-il='pranchas'>Pranchas (PDF)</button><button class='il-bt' data-il='pranchasvg'>Pranchas (SVG)</button>");
      h.push("<h4>Georreferenciado</h4><button class='il-bt' data-il='kml'>KML</button><button class='il-bt' data-il='geojson'>GeoJSON</button><button class='il-bt' data-il='shp'>Shapefile (.zip)</button>" + (geoProjeto() ? "" : "<div class='il-av'>A implantação do projeto não tem latitude/longitude: sem isso o KML/SHP não sai georreferenciado. Ligue a obra ao mapa.</div>"));
      h.push("<h4>Salvar no projeto</h4><button class='il-bt pri' data-il='salvar'>Salvar o loteamento</button><button class='il-bt' data-il='excluir'>Excluir do projeto</button>");
      h.push("<h4>Fluxo integrado</h4><div class='il-n'>Cria operações nas ferramentas que já existem (nada é recalculado aqui). Cada botão acrescenta o que ainda não existe.</div>");
      h.push("<button class='il-bt' data-il='fx-terra'>Terraplenagem das ruas</button><button class='il-bt' data-il='fx-plato'>Platôs dos lotes</button><button class='il-bt' data-il='fx-dren'>Rede de drenagem</button><button class='il-bt' data-il='fx-esgoto'>Rede de esgoto</button><button class='il-bt' data-il='fx-agua'>Rede de água</button>");
      h.push("<h4>Base legal</h4><div class='il-n'>" + arr(R && R.fontes).map(esc).join("<br>") + "</div>");
    }
    e.innerHTML = h.join("");
    var fe = el("il-ferr"); if (fe) fe.innerHTML = [["nav", "Navegar"], ["gleba", "Gleba"], ["curso", "Curso d'água"], ["faixa", "Rodovia/ferrovia"], ["area", "Área pública"]].map(function (a) { return "<button class='il-bt" + (U.ferr === a[0] ? " on" : "") + "' data-il='ferr' data-v='" + a[0] + "'>" + a[1] + "</button>"; }).join("") +
      (U.rasc.length ? " <button class='il-bt pri' data-il='concluir'>Concluir (" + U.rasc.length + " pts)</button><button class='il-bt' data-il='desfazer'>Desfazer ponto</button>" : "") + " <button class='il-bt' data-il='enq'>Enquadrar</button>";
  }
  function guardar(caminho, valor, el0) {
    var p = caminho.split("."), o = U.def, i;
    if (/\.nasce$/.test(caminho)) { U.def.cursos[+p[1]].nasce = !!el0.checked; return; }
    if (caminho === "urbanaConsolidada" || caminho === "declividade.ativa") { var b = !!el0.checked; if (p.length === 1) o[p[0]] = b; else o[p[0]][p[1]] = b; return; }
    for (i = 0; i < p.length - 1; i++) o = o[p[i]]; var ult = p[p.length - 1];
    if (/\.(regime|tipo|secaoId|modo|base|nome)$/.test("." + caminho)) o[ult] = valor;
    else o[ult] = pnum(valor);
  }

  /* ---------------------------------------------------------- saidas */
  function baixar(nome, dados, tipo) {
    try { var blob = new global.Blob([dados], { type: tipo || "text/plain;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }
  function precisa() { if (!U.R || !U.R.ok) { msg("Calcule o loteamento antes (aba Gleba)."); return false; } var soma = U.R.quadro.linhas.reduce(function (t, l) { return l.id === "gleba" ? t : t + (Number(l.area) || 0); }, 0); if (!U.R.quadro.fecha || !(Math.abs(U.R.gleba.area - soma) <= (U.R.quadro.tolerancia || 0.01))) { msg("O quadro de áreas NÃO fecha: corrija antes de emitir documentos."); return false; } return true; }
  function obra() { var st = estado(); return { nome: (st && st.projeto && st.projeto.nome) || "", local: "" }; }
  function memorial() {
    if (!precisa()) return; var M = global.InfLoteRelatorio; if (!M) { msg("O módulo do memorial não carregou."); return; }
    var r = M.gerar(U.R, { obra: obra() }); if (!r.ok) { msg(r.motivo || "Memorial não gerado."); return; }
    baixar("memorial-loteamento.html", r.html, "text/html;charset=utf-8"); msg("Memorial gerado" + (r.pendencias && r.pendencias.length ? " com " + r.pendencias.length + " pendência(s) em vermelho." : "."));
  }
  function pranchas(svg) {
    if (!precisa()) return; var P = global.InfLotePranchas, PDF = global.SvgPdf; if (!P) { msg("O módulo das pranchas não carregou."); return; }
    var r = P.gerar(U.R, { obra: obra().nome }); if (!r.ok) { msg(arr(r.avisos).join(" ") || "Pranchas não geradas."); return; } U.folhas = r.folhas;
    if (svg || !PDF) { r.folhas.forEach(function (f, i) { baixar("loteamento-" + (i + 1) + ".svg", f.svg, "image/svg+xml"); }); }
    else baixar("pranchas-loteamento.pdf", PDF.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Loteamento" }), "application/pdf");
    msg(["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)));
  }
  function exportar(tipo) {
    if (!precisa()) return; var X = global.InfLoteExport; if (!X) { msg("O módulo de exportação não carregou."); return; }
    var geo = geoProjeto(); if (!geo) { msg("A implantação do projeto não tem latitude/longitude: ligue a obra ao mapa (Terreno pelo mapa) para georreferenciar."); return; }
    var r = tipo === "kml" ? X.kml(U.R, geo) : tipo === "geojson" ? X.geojson(U.R, geo) : X.shapefileZip(U.R, geo);
    if (!r.ok) { msg(r.motivo || "Exportação falhou."); return; }
    if (tipo === "kml") baixar("loteamento.kml", r.kml, "application/vnd.google-earth.kml+xml"); else if (tipo === "geojson") baixar("loteamento.geojson", r.json, "application/geo+json");
    else baixar("loteamento-shp.zip", r.zip, "application/zip");
    painel();   /* o aviso da implantação pode ter mudado desde que a aba foi desenhada */
    msg("Arquivo " + tipo.toUpperCase() + " gravado (datum SIRGAS 2000, lido como WGS84 — diferença de poucos centímetros).");
  }
  function salvar() {
    var O = LO(); if (!O) return false; if (U.def.gleba.length < 3) { msg("Defina a gleba antes de salvar."); return false; }
    var op = O.opLoteamento(U.def); if (!op) { msg("Loteamento incompleto: não salvou."); return false; }
    enviar(op); U.sujo = false; msg("Loteamento salvo no projeto (op infLoteamento)."); return true;
  }
  function excluir() { var O = LO(); if (!O) return; enviar(O.opApagar(U.def.id)); msg("Loteamento excluído do projeto."); }
  function fluxo(que) {
    if (!precisa()) return; var O = LO(); if (!O) return; salvar();
    var ctxF = { ops: opsAtuais(), eixos: U.ctx.eixos, S: superficie(), passo: 40 }, r;
    if (que === "terra") r = O.opsTerraplenagemRuas(U.R, ctxF); else if (que === "plato") r = O.opsPlataformas(U.R, ctxF); else r = O.opsRede(que, U.R, ctxF);
    arr(r.ops).forEach(function (o) { enviar(o); });
    msg([r.ops.length + " operação(ões) criada(s)." + (r.criados != null ? " Corredores novos: " + r.criados + " (já existiam " + r.jaExistiam + ")." : "")].concat(arr(r.avisos)));
  }

  /* ---------------------------------------------------------- eventos */
  function acao(a, t) {
    var v = t.getAttribute("data-v");
    if (a === "aba") { U.aba = v; painel(); }
    else if (a === "ferr") iniciarFerr(v);
    else if (a === "concluir") concluirDesenho();
    else if (a === "desfazer") { U.rasc.pop(); painel(); desenhar(); }
    else if (a === "enq") { enquadrar(); desenhar(); }
    else if (a === "divisa") gleba_divisa();
    else if (a === "gdigitada") gleba_digitada();
    else if (a === "cursosmapa") lerCursosDoMapa();
    else if (a === "del") { U.def[t.getAttribute("data-k")].splice(+t.getAttribute("data-i"), 1); mudou(); }
    else if (a === "rua") { if (t.checked) { var ex = U.eixosLista.filter(function (e) { return e.id === v; })[0]; U.def.ruas.push({ eixoId: v, nome: ex ? ex.nome : "", secaoId: "", largura: null }); } else U.def.ruas = U.def.ruas.filter(function (r) { return r.eixoId !== v; }); mudou(); }
    else if (a === "atipo") { U.areaTipo = t.value; }
    else if (a === "memorial") memorial(); else if (a === "pranchas") pranchas(false); else if (a === "pranchasvg") pranchas(true);
    else if (a === "kml") exportar("kml"); else if (a === "geojson") exportar("geojson"); else if (a === "shp") exportar("shp");
    else if (a === "salvar") salvar(); else if (a === "excluir") excluir();
    else if (a === "fx-terra") fluxo("terra"); else if (a === "fx-plato") fluxo("plato"); else if (a === "fx-dren") fluxo("dren"); else if (a === "fx-esgoto") fluxo("esgoto"); else if (a === "fx-agua") fluxo("agua");
    else if (a === "fechar") fechar();
  }
  function css() {
    if (el("inf-lote-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-lote-css";
    st.textContent =
      "#inf-lote{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1380px,calc(100vw - 20px));height:min(840px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #8aa88a;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-lote .il-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#2c5d2a,#4f9a4a);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-lote .il-topo span{flex:1}#inf-lote .il-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-lote .il-corpo{flex:1;display:flex;min-height:0}#inf-lote .il-esq{flex:1;display:flex;flex-direction:column;min-width:0}#inf-lote .il-dir{width:400px;border-left:1px solid #cfe0cf;display:flex;flex-direction:column;background:#f5faf5}" +
      "#inf-lote .il-abas,#inf-lote .il-ferr{display:flex;gap:4px;padding:6px 8px;flex-wrap:wrap;border-bottom:1px solid #d6e4d6;background:#fbfdfb}" +
      "#inf-lote .il-lado{flex:1;overflow:auto;padding:4px 12px 14px}#inf-lote .il-vista{flex:1;position:relative;min-height:0;overflow:hidden;background:#f7faf7}#inf-lote canvas{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}" +
      "#inf-lote h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#2c5d2a}#inf-lote .il-n{color:#44614a;font-size:12px;margin:3px 0}" +
      "#inf-lote .il-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #8fb08f;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1c3a1f}#inf-lote .il-bt:hover{background:#e4f1e4}#inf-lote .il-bt.on,#inf-lote .il-bt.pri{background:#2c5d2a;color:#fff;border-color:#2c5d2a}" +
      "#inf-lote .il-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-lote .il-l label{width:170px;flex:none;font-size:12px;color:#2f4f33}#inf-lote input[type=text],#inf-lote select,#inf-lote textarea{font:inherit;padding:2px 4px;border:1px solid #9bbd9b;border-radius:4px;background:#fff;color:#1c2733;box-sizing:border-box}" +
      "#inf-lote .il-cx{border:1px solid #cfe0cf;background:#fff;border-radius:6px;padding:5px 8px;margin:5px 0}#inf-lote .il-av{background:#fdecea;border:1px solid #e5b4b4;color:#8a1c1c;padding:5px 8px;border-radius:6px;margin:4px 0;font-size:12px}#inf-lote .il-pe{color:#8a5a00;font-size:12px;margin:3px 0}#inf-lote .il-ok{background:#eaf6ea;border:1px solid #b7d6b3;color:#1e5a21;padding:5px 8px;border-radius:6px;margin:4px 0}" +
      "#inf-lote .il-t{border-collapse:collapse;width:100%;font-size:12px}#inf-lote .il-t th,#inf-lote .il-t td{border:1px solid #d3e0d3;padding:2px 6px;text-align:left}#inf-lote .il-t tr.ruim td,#inf-lote .il-t td.ruim{background:#fdecea;color:#8a1c1c}#inf-lote .il-tab{max-height:260px;overflow:auto}" +
      "#inf-lote .il-msg{border-top:1px solid #d6e4d6;padding:5px 12px;font-size:12px;color:#2f4f33;white-space:pre-wrap;min-height:18px;max-height:90px;overflow:auto}#inf-lote .il-coord{position:absolute;left:8px;bottom:6px;font-size:11px;color:#44614a;background:rgba(255,255,255,.85);padding:1px 6px;border-radius:4px}";
    DOC().head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var e = el("inf-lote"); if (e) return e;
    e = d.createElement("div"); e.id = "inf-lote"; RAIZ = e;
    e.innerHTML = "<div class='il-topo'><span>Loteamento — gleba, restrições, ruas, lotes, quadro de áreas e memorial</span><button class='il-x' data-il='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='il-corpo'><div class='il-esq'><div class='il-ferr' id='il-ferr'></div><div class='il-vista'><canvas id='il-cv'></canvas><div class='il-coord' id='il-coord'></div></div></div>" +
      "<div class='il-dir'><div class='il-abas' id='il-abas'></div><div class='il-lado' id='il-lado'></div></div></div><div class='il-msg' id='il-msg'></div>";
    d.body.appendChild(e);
    e.addEventListener("click", function (ev) {
      var t = ev.target; if (t && (t.tagName === "SELECT" || t.tagName === "OPTION" || t.tagName === "CANVAS" || t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && t.type === "text"))) return;
      while (t && t !== e && !(t.getAttribute && t.getAttribute("data-il"))) t = t.parentNode;
      if (t && t !== e && t.getAttribute) acao(t.getAttribute("data-il"), t);
    });
    e.addEventListener("change", function (ev) {
      var t = ev.target; if (!t || !t.getAttribute) return;
      if (t.getAttribute("data-il") === "atipo") { U.areaTipo = t.value; return; }
      var cam = t.getAttribute("data-ilc"); if (cam) { guardar(cam, t.value, t); mudou(); }
    });
    var cv = e.querySelector("#il-cv");
    function pos(ev) { var r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }
    cv.addEventListener("mousedown", function (ev) { if (ev.button !== 0) return; var p = pos(ev); if (U.ferr === "nav" || ev.altKey) { U.arrasto = { x: p[0], y: p[1], cx: U.vista.cx, cz: U.vista.cz, mov: false }; cv.style.cursor = "grabbing"; } });
    OUVIR("mousemove", function (ev) {
      if (!U.aberto || !el("il-cv")) return; var r = el("il-cv").getBoundingClientRect(), px = ev.clientX - r.left, py = ev.clientY - r.top;
      if (U.arrasto) { U.vista.cx = U.arrasto.cx - (px - U.arrasto.x) / U.vista.esc; U.vista.cz = U.arrasto.cz - (py - U.arrasto.y) / U.vista.esc; U.arrasto.mov = true; desenhar(); }
      else if (px >= 0 && py >= 0 && px <= r.width && py <= r.height) { U.mouse = paraMundo(px, py); if (U.rasc.length) desenhar(); else { var c = el("il-coord"); if (c) c.textContent = "x " + n2(U.mouse[0], 1) + "  z " + n2(U.mouse[1], 1); } }
    });
    OUVIR("mouseup", function () { if (U.arrasto) { U.arrasto = null; var c = el("il-cv"); if (c) c.style.cursor = U.ferr === "nav" ? "grab" : "crosshair"; } });
    cv.addEventListener("click", function (ev) {
      if (U.ferr === "nav") return; var p = pos(ev), m = paraMundo(p[0], p[1]); U.rasc.push({ x: m[0], z: m[1] }); painel(); desenhar();
    });
    cv.addEventListener("dblclick", function () { if (U.rasc.length > 1) { U.rasc.pop(); concluirDesenho(); } });
    cv.addEventListener("contextmenu", function (ev) { ev.preventDefault(); if (U.rasc.length) { U.rasc.pop(); painel(); desenhar(); } });
    cv.addEventListener("wheel", function (ev) { ev.preventDefault(); var p = pos(ev), a = paraMundo(p[0], p[1]), f = ev.deltaY < 0 ? 1.2 : 1 / 1.2; U.vista.esc = Math.min(Math.max(U.vista.esc * f, 0.02), 400); var b = paraMundo(p[0], p[1]); U.vista.cx += a[0] - b[0]; U.vista.cz += a[1] - b[1]; desenhar(); });
    e.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && U.rasc.length) { U.rasc = []; painel(); desenhar(); } else if (ev.key === "Enter" && U.rasc.length) concluirDesenho(); });
    return e;
  }
  function carregarSalvo() {
    var O = LO(); if (!O) return; var l = O.dasOps(opsAtuais());
    if (l.length) { var o = l[0], d = defVazia(); Object.keys(o).forEach(function (k) { if (k !== "op") d[k] = clone(o[k]); }); d.municipio = d.municipio || { base: "gleba" }; d.declividade = d.declividade || defVazia().declividade; d.parcelamento = d.parcelamento || defVazia().parcelamento; U.def = d; }
  }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }
    if (!IL() || !GR()) return false;
    carregarSalvo(); U.aberto = true; U.ajustou = false; montar(); el("inf-lote").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-lote"), { tipo: "inf-lote", aoFechar: fechar, aoRedimensionar: function () { desenhar(); } }); } catch (eJan) {}
    recalcular(); painel(); global.setTimeout(function () { desenhar(); if (U.def.gleba.length >= 3) { enquadrar(); desenhar(); } }, 60); return true;
  }
  function fechar() { if (global.InfJanela && RAIZ) global.InfJanela.voltar(RAIZ); U.aberto = false; var e = el("inf-lote"); if (e) e.style.display = "none"; }

  var InfLoteUI = {
    VERSAO: 1, ativo: previa, abrir: abrir, fechar: fechar, recalcular: recalcular, _U: U, _acao: acao, _salvar: salvar, _fluxo: fluxo, _def: function (d) { U.def = d; U.ajustou = false; recalcular(); painel(); desenhar(); },
    registrar: function (reg, ui) {
      var Rb = global.BimRibbon; if (!previa() || !Rb || !Rb.acrescentar || !reg) return false; U.ui = ui;
      Rb.acrescentar("massa-terreno", "Massa e terreno", "Loteamento", [
        { id: "inf-lote-abrir", rotulo: "Loteamento", icone: "planta", grande: true, dica: "Loteamento: a gleba (da divisa do terreno ou desenhada), as restrições descontadas com a lei citada (APP, faixa não edificável, declividade), as ruas dos seus eixos e seções-tipo, as quadras, os lotes por frente × profundidade (lote abaixo do mínimo fica vermelho, com o motivo), o quadro de áreas, memorial, pranchas, KML e Shapefile. Os percentuais do município não são presumidos: você informa." }
      ], "anotar");
      reg["inf-lote-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfLoteUI = InfLoteUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLoteUI;
})(typeof window !== "undefined" ? window : globalThis);
