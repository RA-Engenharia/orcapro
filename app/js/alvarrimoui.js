/* =====================================================================
 * alvarrimoui.js — a janela "Contenção e reservatório" (comando `alv-arrimo`, Alvenaria estrutural). 27/12/2026, pedido do Rogério: paredes de contenção em
 * bloco de concreto estrutural, com o empuxo conforme o solo escolhido pelo nome ou reconhecido na sondagem; no reservatório a água empurra de dentro para fora.
 * Só fiação: conta em js/alvarrimo.js, solo em js/solosprontos.js, desenho em js/alvarrimodes.js, memorial em js/alvarrimomem.js.
 *   AlvArrimoUI.resolver(f, furos) → { ok, R, origemSolo, origemBase, avisos }   puro, testável: f = os campos guardados
 *   AlvArrimoUI.ops(R, ctx)        → as peças do editor (parede e base) com a armadura   ctx = { y0, x, z, ang, id, parede, comp, lado, peca (a parede
 *                                    que já existe), vaos (quantos vãos ela tem) }
 * ⚠ O programa nunca desenha sozinho: só o botão "Desenhar no projeto", num passo do desfazer.
 * Teste: node tools/test-alvarrimoui.js · e2e: tools/e2e-alvarrimo.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function ler(s) { var t = String(s == null ? "" : s).trim().replace(/\s/g, ""); if (!t) return null; if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", "."); var n = Number(t); return isFinite(n) ? n : NaN; }
  function toast(t, k, ms) { try { if (global.UI && UI.toast) UI.toast(t, k || "info", ms); } catch (e) {} }
  function estado() { var b = global.BIM, s = b && b.editarEstado ? b.editarEstado() : null; return s ? s.estado : { caixas: [] }; }
  function UE() { return global.AlvEstruturalUI; }
  /* campo: padrão (null = vazio, o programa decide ou pede), mínimo, máximo, rótulo */
  var NUM = { H: [2, 0.4, 6, "Altura da parede (m)"], terra: [null, 0, 6, "Altura de terra (m)"], comprimento: [5, 0.8, 200, "Comprimento do muro (m)"], L: [3, 0.8, 12, "Distância entre contrafortes (m)"], q: [5, 0, 100, "Sobrecarga no terreno (kPa)"], na: [null, 0, 6, "Água no solo, acima da base (m)"], N: [0, 0, 1000, "Carga que chega por cima (kN/m)"],
    A: [3, 0.6, 12, "Comprimento por dentro (m)"], B: [2, 0.6, 12, "Largura por dentro (m)"], agua: [null, 0.1, 6, "Altura da água (m)"], gama: [18, 10, 24, "Peso do solo (kN/m³)"], gsat: [20, 10, 25, "Peso saturado (kN/m³)"], phi: [null, 10, 45, "Ângulo de atrito (graus)"], sigAdm: [null, 20, 1000, "Tensão admissível da base (kPa)"], phiBase: [null, 10, 45, "Atrito do solo da base (graus)"],
    fck: [25, 20, 50, "fck da base (MPa)"], cob: [4, 2.5, 7, "Cobrimento da base (cm)"], fsTomb: [2, 1.2, 4, "Segurança ao tombamento"], fsDesliz: [1.5, 1.2, 4, "Segurança ao deslizamento"], bp: [null, 0, 6, "Base para fora (m)"], bt: [null, 0, 10, "Base sob a terra (m)"], hb: [null, 0.15, 1.5, "Altura da base (m)"] };
  var LISTA = { uso: ["arrimo", "reservatorio"], topo: ["livre", "travado"], lados: ["livres", "presos"], forma: ["t", "dentro", "fora"], material: ["concreto", "ceramico"], solo: ["nome", "spt", "valor"], t: ["", "0.14", "0.19"], lado: ["1", "-1"] };
  function campos(f) {
    var o = {}, er = [], k; f = f || {}; for (k in LISTA) o[k] = LISTA[k].indexOf(String(f[k])) >= 0 ? String(f[k]) : LISTA[k][0]; ["soloTipo", "soloEstado", "baseTipo", "baseEstado", "furo", "fbk"].forEach(function (q) { o[q] = f[q] || ""; });
    for (k in NUM) { var n = f[k] === undefined ? NUM[k][0] : (typeof f[k] === "number" ? f[k] : ler(f[k])); if (n == null) { o[k] = NUM[k][0]; continue; } if (!isFinite(n) || n < NUM[k][1] || n > NUM[k][2]) { er.push(NUM[k][3] + ": use de " + String(NUM[k][1]).replace(".", ",") + " a " + String(NUM[k][2]).replace(".", ",") + "."); o[k] = NUM[k][0]; } else o[k] = n; }
    /* a parede sobe de fiada em fiada: 20 cm com a junta */
    var H = r3(Math.ceil(o.H / 0.2 - 1e-6) * 0.2); o.Hpedida = o.H; o.H = H; return { v: o, erros: er };
  }
  function furosDaObra() { var l = []; try { arr(global.Gestao && Gestao._sdRegs ? Gestao._sdRegs() : []).forEach(function (r) { arr(r.furos).forEach(function (f) { l.push({ id: r.id + "|" + f.id, nome: (r.nome || "Sondagem") + ", " + (f.nome || f.id), furo: f }); }); }); } catch (e) {} return l; }

  function resolver(f, furos) {
    var S = global.SolosProntos, A = global.AlvArrimo, c = campos(f), v = c.v, tq = v.uso === "reservatorio", av = [], origem = "", origemB = "", e, s, b, i, R, q, k; if (!A || !S) return { ok: false, erros: ["O cálculo não carregou. Recarregue a página."], avisos: [], v: v };
    function falta(m, a2) { return { ok: false, falta: true, erros: arr(m), avisos: arr(a2), v: v }; } if (c.erros.length) return { ok: false, erros: c.erros, avisos: [], v: v };
    if (v.H > v.Hpedida + 0.005) av.push("A altura foi para " + br(v.H) + " m, que dá " + Math.round(v.H / 0.2) + " fiadas inteiras.");
    e = { uso: v.uso, H: v.H, material: v.material, q: v.q, fck: v.fck, cob: v.cob, fsTomb: v.fsTomb, fsDesliz: v.fsDesliz, forma: v.forma, base: { bp: v.bp, bt: v.bt, h: v.hb } }; if (v.t) e.t = Number(v.t); if (ler(v.fbk) > 0) e.fbk = ler(v.fbk);
    if (tq) { e.A = v.A; e.B = v.B; e.agua = v.agua == null ? r3(v.H - 0.2) : v.agua; e.terra = v.terra || 0; e.base = { bp: v.bp, h: v.hb }; }
    else { e.terra = v.terra == null ? v.H : v.terra; if (e.terra > v.H) return falta(["A terra não pode passar do topo da parede (" + br(v.H) + " m)."]); e.topo = v.topo; e.lados = v.lados; e.comprimento = v.comprimento; e.L = v.lados === "presos" ? v.L : null; e.N = v.N; }
    e.na = e.terra > 0 ? v.na : null;
    /* o solo que empurra e o solo que apoia */
    if (v.solo === "valor") {
      if (!(v.sigAdm > 0)) return falta(["Informe a tensão admissível do solo da base."]); if (e.terra > 0 && !(v.phi > 0)) return falta(["Informe o ângulo de atrito do solo atrás da parede."]);
      e.solo = { nome: "Solo informado", gama: v.gama, gsat: v.gsat, phi: v.phi }; e.sigAdm = v.sigAdm; e.phiBase = v.phiBase; origem = origemB = "valores informados pelo projetista"; R = A.calcular(e);
    } else if (v.solo === "spt") {
      q = arr(furos).filter(function (x) { return x.id === v.furo; })[0] || arr(furos)[0]; if (!q) return falta(["Esta obra não tem sondagem. Importe a sondagem em Terreno ou escolha o solo pelo nome."]);
      if (e.terra > 0) { s = S.perfil(q.furo, e.terra); if (!s.ok) return falta([s.motivo]); e.camadas = s.camadas; av = av.concat(s.avisos); origem = "sondagem, " + q.nome; if (e.na == null && s.na != null) { e.na = s.na; av.push("Nível d'água da sondagem: " + br(s.na) + " m acima da base. Informe 0 se o dreno baixar a água."); } }
      /* a tensão da base sai da cota de apoio, com o bulbo da largura que a própria conta der: repete até a largura parar */
      var B = tq ? Math.min(v.A, v.B) + 0.5 : 0.6 * v.H + 0.5, prof; for (i = 0; i < 6; i++) {
        prof = r3((e.terra || 0) + (R && R.base && R.base.g ? R.base.g.h : 0.25)); s = S.doSPT(q.furo, prof, B); if (!s.ok) return falta([s.motivo], s.avisos); if (!(s.sigAdm > 0)) return falta(["Na cota " + br(prof) + " m o solo da sondagem não aceita base rasa sem ensaio. Aprofunde, troque o solo ou informe a tensão de um ensaio."], s.avisos);
        e.sigAdm = s.sigAdm; b = arr(q.furo.camadas).filter(function (x) { return prof >= x.de - 1e-6 && prof < x.ate + 1e-6; })[0]; b = b && S.empuxo(b.tipo, s.N); e.phiBase = b && b.ok ? b.phi : 20; R = A.calcular(e); if (tq || !R.base || !R.base.est || Math.abs(R.base.est.B - B) < 0.051) break; B = Math.max(B, R.base.est.B);
      }
      av = av.concat(arr(s.avisos)); origemB = "sondagem, " + q.nome + ", apoio a " + br(prof) + " m, N " + br(s.N, 0);
    } else {
      if (e.terra > 0) { if (!v.soloTipo || !v.soloEstado) return falta(["Escolha o solo atrás da parede e o estado dele."]); s = S.empuxoPorNome(v.soloTipo, v.soloEstado); if (!s.ok) return falta([s.motivo]); e.solo = { nome: s.nome + ", " + s.estado, gama: s.gama, gsat: s.gsat, phi: s.phi }; av = av.concat(s.avisos); origem = "pelo nome, " + s.nome.toLowerCase() + " " + s.estado; }
      var bt = v.baseTipo || v.soloTipo, be = v.baseTipo ? v.baseEstado : v.soloEstado; if (!bt || !be) return falta(["Escolha o solo embaixo da base e o estado dele."]); b = S.porNome(bt, be); if (!b.ok) return falta([b.motivo]); if (!(b.sigAdm > 0)) return falta([b.nome + " " + b.estado + " não aceita base rasa sem ensaio. Escolha o solo embaixo da base, ou digite a tensão de um ensaio."], b.avisos);
      e.sigAdm = b.sigAdm; k = S.empuxoPorNome(bt, be); e.phiBase = k.ok ? k.phi : 20; origemB = "pelo nome, " + b.nome.toLowerCase() + " " + b.estado; av = av.concat(arr(b.avisos)); R = A.calcular(e);
    }
    if (R.falta) return falta(R.erros, av); var vis = {}; av = av.concat(arr(R.avisos)).filter(function (t) { if (vis[t]) return false; vis[t] = 1; return true; });
    return { ok: R.ok, R: R, erros: arr(R.erros), avisos: av, origemSolo: origem, origemBase: origemB, v: v };
  }

  /* ---------------------------------------------------------------- as peças no projeto */
  function ops(R, ctx) {
    var X = global.AlvArrimoDes, AT = global.AlvTipos, BA = global.BimArq, BE = global.BimEdit, o = R && R.e, L = [], id = ctx.id, y0 = Number(ctx.y0) || 0, g, dx = Math.cos(ctx.ang || 0), dz = Math.sin(ctx.ang || 0), T = null, nome;
    if (!X || !X.pronto(R) || !R.ok) return { ok: false, motivo: "Só dá para desenhar o que passa no cálculo.", ops: [] }; g = R.base.g;
    nome = o.material === "ceramico" ? (o.t < 0.16 ? "alv-cer_est_14-crua" : null) : (o.t < 0.16 ? "alv-bloco_concreto_est_14-crua" : "alv-bloco_concreto_est_19-crua"); if (!nome) return { ok: false, motivo: "Não há parede de bloco cerâmico estrutural de 19 cm no catálogo. Use bloco de concreto.", ops: [] };
    function pt(a, b) { return { x: r3(ctx.x + a * dx - b * dz), z: r3(ctx.z + a * dz + b * dx) }; }
    var planta = { paredes: [], base: null }, pecas = [], sem = "", baseOp = null;
    function eixo(p, q, mais) { var e = { p0: [p.x, p.z], p1: [q.x, q.z] }, k; for (k in mais) e[k] = mais[k]; return e; }
    function parede(n, p, q, mais) { var t = AT && AT.tipo(nome), cx; T = T || (t && t.ok !== false && BA ? BA.tipoParede(t) : null); cx = BE.parede(p, q, o.t, o.H, y0); L.push({ op: "criar", id: id + n, caixa: cx }); if (T) L.push({ op: "ajustar", id: id + n, campos: { tipoParede: T } }); mais.esp = o.t; planta.paredes.push(eixo(p, q, mais)); pecas.push({ id: id + n, el: cx }); }
    function base(c) { var x = { op: "fundacao", id: id + "b", x: null, z: null, x1: null, z1: null, giro: null, contorno: null, largura: null, comprimento: null, altura: g.h, lastro: 0.05, fck: Number(o.fck) || 25, nivelId: null, base: r3(y0), deslocTopo: 0, taxaAco: Math.round(R.quant.acoBase / R.quant.concreto * 10) / 10 }, k; for (k in c) x[k] = c[k]; L.push(x); baseOp = x; }
    if (o.tanque) {
      var a = o.A + o.t, b = o.B + o.t, p = [pt(0, 0), pt(a, 0), pt(a, b), pt(0, b)], ab = g.aba + o.t / 2, meio = pt(a / 2, b / 2); [0, 1, 2, 3].forEach(function (i) {
        /* a face "fora" é a que olha para longe do centro; o furo do canto é das paredes da medida A, para o ferro não dobrar ali */
        var q = p[(i + 1) % 4], ux = q.x - p[i].x, uz = q.z - p[i].z, fora = -uz * ((p[i].x + q.x) / 2 - meio.x) + ux * ((p[i].z + q.z) / 2 - meio.z) > 0 ? 1 : -1;
        parede("p" + (i + 1), p[i], q, { k: R.paredes.length > 1 && i % 2 ? 1 : 0, fora: fora, ini: o.t / 2, canto: i % 2 === 1 }); });
      base({ tipoFundacao: "radier", contorno: [pt(-ab, -ab), pt(a + ab, -ab), pt(a + ab, b + ab), pt(-ab, b + ab)] });
      planta.base = { tipo: "radier", centro: [meio.x, meio.z], u: [dx, dz] };
    } else {
      /* a sapata é a faixa toda, com o eixo deslocado da parede para o lado da terra */
      var C = ctx.parede ? ctx.comp : (Number(o.comprimento) || 5), s = ctx.lado === -1 ? -1 : 1, d = s * (g.bt - g.bp) / 2; if (!ctx.parede) parede("p1", pt(0, 0), pt(C, 0), { fora: s }); var i0 = pt(0, d), i1 = pt(C, d); base({ tipoFundacao: "corrida", x: i0.x, z: i0.z, x1: i1.x, z1: i1.z, largura: R.base.est.B });
      planta.base = { tipo: "corrida", p0: [i0.x, i0.z], p1: [i1.x, i1.z], fora: s };
      /* a parede que já existe só leva o ferro se for a parede da conta: mesma altura e sem vão. Senão o ferro apareceria furando o concreto ou a porta */
      if (ctx.parede) {
        var w = ctx.peca; if (w && Math.abs(Number(w.altura) - o.H) > 0.05) sem = "A parede selecionada tem " + br(Number(w.altura)) + " m e o cálculo é para " + br(o.H) + " m"; else if (w && ctx.vaos > 0) sem = "A parede selecionada tem porta ou janela, e o cálculo é de parede cheia";
        if (w && !sem) { planta.paredes.push(eixo(pt(0, 0), pt(C, 0), { esp: Number(w.espessura) || o.t, fora: s })); pecas.push({ id: ctx.parede, el: w }); }
      }
    }
    var arm = armar(R, planta, pecas, baseOp), armas = arm.ops;
    /* o ferro de um cálculo anterior não pode ficar na parede que deixou de receber o deste */
    if (sem && ctx.peca && ctx.peca.armadura && global.BimArmadura) armas.push(global.BimArmadura.op(ctx.parede, null));
    return { ok: true, ops: L.concat(armas), novas: L.filter(function (q) { return q.op !== "ajustar"; }).length, armadas: arm.n, semArmadura: sem ? sem + ": ela ficou sem a armadura desenhada." : "", paredes: L.filter(function (q) { return q.op === "criar"; }).map(function (q) { return q.id; }), base: id + "b" };
  }
  /* A ARMADURA VAI JUNTO, no mesmo passo do desfazer (mesmo padrão da fundação, js/alvfundacao.js). Texto que o editor recusa não entra: um item
     recusado derrubaria o desenho inteiro */
  function armar(R, planta, pecas, baseOp) {
    var A = global.BimArmadura, X = global.AlvArrimoDes, out = { ops: [], n: 0 }; if (!A || !X || !X.armadura) return out;
    var t = X.armadura(R, planta), m = {}, k; for (k in baseOp) m[k] = baseOp[k]; m.tipo = "fundacao";
    function poe(id, arm, el) { if (!arm) return; var q = A.op(id, arm, A.medidas(el)); if (A.validaOp(q) === true) { out.ops.push(q); out.n++; } }
    pecas.forEach(function (p, i) { poe(p.id, t.paredes[i], p.el); });
    poe(baseOp.id, t.base, m);
    return out;
  }

  var CSS = ".arr-u{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}.arr-u button{font:inherit;font-weight:600;color:inherit;background:none;border:1px solid var(--borda,#ccd);border-radius:8px;padding:9px 8px;cursor:pointer;display:flex;gap:8px;align-items:center;justify-content:center;text-align:left}.arr-u svg{width:34px;height:34px;flex:none}.arr-u button:hover{border-color:currentColor}.arr-u button[aria-checked=true]{box-shadow:inset 0 0 0 2px #1463C7;border-color:#1463C7}.arr-u button:focus-visible{outline:2px solid #1463C7;outline-offset:2px}.arr-d{background:#fff;border:1px solid var(--borda,#ccd);border-radius:8px;padding:6px;margin:0 0 8px}.arr-d svg{display:block;max-width:760px;margin:0 auto}.arr-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px}.alvest details{margin:0 0 10px}.alvest details summary{cursor:pointer;font-weight:600;padding:4px 2px}";
  var IC = { arrimo: '<svg viewBox="0 0 34 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M15 7h17v20H15z" fill="#dcc7a2" stroke="none"/><path d="M10 4h5v23h-5z" fill="#9db7dd"/><path d="M10 12h5M10 19h5"/><path d="M5 27h25v4H5z" fill="#9aa3af"/><path d="M27 13h-8m3-3l-3 3 3 3M27 21h-8m3-3l-3 3 3 3"/></svg>', reservatorio: '<svg viewBox="0 0 34 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 10h20v17H7z" fill="#8fc3ea" stroke="none"/><path d="M3 4h4v23H3zM27 4h4v23h-4z" fill="#9db7dd"/><path d="M2 27h30v4H2z" fill="#9aa3af"/><path d="M15 18H9m3-3l-3 3 3 3M19 18h6m-3-3l3 3-3 3"/></svg>' };

  var U = {
    NUM: NUM, campos: campos, resolver: resolver, ops: ops, _f: null, _x: null, _aba: "corte", _par: 0, _caso: 0,
    registrar: function (reg) { var self = this; reg["alv-arrimo"] = function () { self.abrir(); return true; }; },
    _chave: function () { var g = global.Gestao; return "raerp:alvarrimo:" + ((g && g._bimSel) || "avulso"); },
    _carregar: function () { try { var j = JSON.parse(global.localStorage.getItem(this._chave()) || "null"); return j && typeof j === "object" ? j : {}; } catch (e) { return {}; } },
    _gravar: function () { try { global.localStorage.setItem(this._chave(), JSON.stringify(this._f)); } catch (e) {} },
    _sel: function () { var b = global.BIM, u; try { u = arr(b && b.selecao ? b.selecao().uids : []); } catch (e) { u = []; } var ids = {}; u.forEach(function (q) { ids[String(q)] = 1; }); return arr(estado().caixas).filter(function (c) { return c && c.tipo === "parede" && !c.arco && ids["edit:" + c.id]; }); },
    abrir: function () {
      if (!global.UI || !global.AlvArrimo || !global.AlvArrimoDes) { toast("O cálculo da contenção não carregou. Recarregue a página.", "erro"); return false; }
      var E = UE(), self = this, mini = document.querySelector('.modal-bg-min [data-arr="raiz"]'), JF = global.JanelasFlut; if (E && E.css) E.css(); if (!document.getElementById("alvarr-css")) { var s = document.createElement("style"); s.id = "alvarr-css"; s.textContent = CSS; document.head.appendChild(s); }
      if (mini && JF && JF.restaurar) { UI.fecharModal(); if (JF.restaurar(mini.closest(".modal-bg-min"))) { this.calcular(); return true; } }
      this._f = this._carregar(); this._par = this._caso = 0;
      UI.modal("Contenção e reservatório em bloco estrutural", '<div class="alvest" data-arr="raiz" data-modal-largo="1"><div data-arr="form"></div><div data-arr="res"></div></div>', [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
      var z = document.querySelector('[data-arr="raiz"]'); if (!z) return false;
      z.addEventListener("click", function (ev) { var a = ev.target && ev.target.closest ? ev.target.closest("[data-arr-ac]") : null; if (a && !a.disabled) self.acao(a.getAttribute("data-arr-ac")); });
      z.addEventListener("change", function (ev) { var k = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-arr-c"); if (k) { self._f[k] = ev.target.value; if (k === "soloTipo") self._f.soloEstado = ""; if (k === "baseTipo") self._f.baseEstado = ""; self._gravar(); if (ev.target.tagName === "SELECT") { self.form(); var q = document.querySelector('[data-arr-c="' + k + '"]'); if (q) q.focus({ preventScroll: true }); } self.calcular(); return; } k = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-arr-v"); if (k) { self["_" + k] = Number(ev.target.value) || 0; self.resultado(); } });
      this.form(); this.calcular(); return true;
    },
    form: function () {
      var z = document.querySelector('[data-arr="form"]'), f = this._f, v = campos(f).v, S = global.SolosProntos, tq = v.uso === "reservatorio", fs = furosDaObra(), h, ab = z && z.querySelector("details"), av = ab ? ab.open : false; if (!z) return;
      function n(k, ph, rot) { return '<label class="cp"><span>' + esc(rot || NUM[k][3]) + '</span><input class="inp" inputmode="decimal" data-arr-c="' + k + '" value="' + esc(f[k] != null ? String(f[k]).replace(".", ",") : (NUM[k][0] == null ? "" : String(NUM[k][0]).replace(".", ","))) + '" placeholder="' + esc(ph || "") + '"></label>'; }
      function s(k, rot, l, lg) { return '<label class="cp' + (lg ? " lg" : "") + '"><span>' + esc(rot) + '</span><select class="inp" data-arr-c="' + k + '">' + l.map(function (q) { return '<option value="' + esc(q[0]) + '"' + (String(q[0]) === String(v[k]) ? " selected" : "") + ">" + esc(q[1]) + "</option>"; }).join("") + "</select></label>"; }
      function solo(pre, rot, vazio) { return s(pre + "Tipo", rot, [["", vazio]].concat(S.tipos().map(function (t) { return [t.id, t.nome]; })), true) + (v[pre + "Tipo"] ? s(pre + "Estado", "Estado", [["", "Escolha"]].concat(S.estados(v[pre + "Tipo"]).map(function (t) { return [t.id, t.nome]; })), true) : ""); }
      h = '<div class="arr-u" role="radiogroup" aria-label="O que calcular">' + [["arrimo", "Parede que segura terra"], ["reservatorio", "Reservatório de água"]].map(function (t) { return '<button type="button" role="radio" aria-checked="' + (v.uso === t[0]) + '" data-arr-ac="uso:' + t[0] + '">' + IC[t[0]] + "<span>" + esc(t[1]) + "</span></button>"; }).join("") + "</div>";
      h += "<fieldset><legend>Medidas</legend>" + (tq ? n("A") + n("B") + n("H") + n("agua", br(v.H - 0.2)) + n("terra", "sem terra", "Terra por fora (m)") : n("H") + n("terra", "até o topo") + n("comprimento") + s("topo", "Em cima", [["livre", "Livre"], ["travado", "Laje segura o topo"]]) + s("lados", "Nos lados", [["livres", "Livres"], ["presos", "Contrafortes ou paredes"]]) + (v.lados === "presos" ? n("L") : "") + n("N")) + (!tq || v.terra > 0 ? n("q") + n("na", v.solo === "spt" ? "o da sondagem" : "sem água") : "") + "</fieldset>";
      h += "<fieldset><legend>Solo</legend>" + s("solo", "De onde vem o solo", [["nome", "Escolher pelo nome"], ["spt", "Usar a sondagem (SPT)"], ["valor", "Digitar os valores"]], true);
      if (v.solo === "nome") h += (!tq || v.terra > 0 ? solo("solo", tq ? "Solo do lado de fora" : "Solo atrás da parede", "Escolha") + solo("base", "Solo embaixo da base", "O mesmo") : solo("base", "Solo embaixo da base", "Escolha"));
      else if (v.solo === "spt") h += fs.length ? s("furo", "Furo", fs.map(function (q) { return [q.id, q.nome]; }), true) + '<p class="muted" style="margin:2px 0">A boca do furo vale como o topo da terra atrás da parede.</p>' : '<p class="muted" style="margin:2px 0">Esta obra não tem sondagem. Importe em Terreno, Sondagem.</p>';
      else h += (!tq || v.terra > 0 ? n("gama") + n("gsat") + n("phi") : "") + n("sigAdm") + (tq ? "" : n("phiBase", "o mesmo")); h += "</fieldset>";
      h += "<details" + (av ? " open" : "") + "><summary>Bloco, base e segurança</summary><fieldset>" + s("material", "Bloco", [["concreto", "Concreto"], ["ceramico", "Cerâmico"]]) + s("t", "Largura do bloco", [["", "O programa escolhe"], ["0.14", "14 cm"], ["0.19", "19 cm"]]) + s("fbk", "fbk do bloco (MPa)", [["", "O programa escolhe"]].concat(global.AlvEstrutural ? AlvEstrutural.classes(v.material).filter(function (c) { return c.fbk >= (v.material === "ceramico" ? 4 : 8) && c.fbk <= 24; }).map(function (c) { return [String(c.fbk), br(c.fbk, 0)]; }) : [])) +
        (tq ? n("bp", "0,10", "Aba da laje além da parede (m)") : s("forma", "Forma da base", [["t", "Para os dois lados"], ["dentro", "Só debaixo da terra"], ["fora", "Só para fora"]]) + n("bp", "o programa escolhe") + n("bt", "o programa escolhe")) + n("hb", "o programa escolhe") + n("fck") + n("cob") + (tq ? "" : n("fsTomb") + n("fsDesliz")) + "</fieldset></details>";
      z.innerHTML = h;
    },
    calcular: function () { var x; try { x = resolver(this._f, furosDaObra()); } catch (e) { x = { ok: false, erros: ["O cálculo parou: " + (e && e.message) + "."], avisos: [] }; } this._x = x; this.resultado(); return x; },
    resultado: function () {
      var z = document.querySelector('[data-arr="res"]'), x = this._x, X = global.AlvArrimoDes, self = this, R = x && x.R, h, b = R && R.base, at; if (!z || !x) return; at = X.pronto(R) ? "" : " disabled";
      h = '<div class="st' + (x.ok ? "" : x.falta ? " av" : " ruim") + '" data-arr="situacao">' + (x.ok ? "<b>" + esc(resumo(R)) + "</b>" : "<b>" + (x.falta ? "Falta um dado" : R ? "Não passa" : "Corrigir antes de calcular") + '</b><ul data-arr="erros">' + x.erros.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>") + "</div>";
      if (!R || at) { z.innerHTML = h + avisos(x); return; }
      var sl = R.e.tanque ? [] : this._sel(); if (sl.length !== 1) sl = [];
      h += '<div class="rs"><button type="button" class="btn sm primary" data-arr-ac="memorial">Memorial de cálculo</button><button type="button" class="btn sm primary" data-arr-ac="prancha">Prancha</button><button type="button" class="btn sm" data-arr-ac="dxf">Prancha em DXF</button><button type="button" class="btn sm" data-arr-ac="desenhar"' + (x.ok ? "" : " disabled") + ">" + (sl.length ? "Desenhar a base na parede selecionada" : "Desenhar no projeto") + "</button>" + (sl.length ? ladoSel(sl[0], this._f.lado) : "") + "</div>";
      var abas = [{ id: "corte", nome: "Corte" }, { id: "elev", nome: R.e.tanque ? "Planta e paredes" : "Elevação" }].concat(X.modos(R), [{ id: "num", nome: "Números" }]), aba = abas.some(function (a) { return a.id === self._aba; }) ? this._aba : "corte"; if (this._par >= R.paredes.length) this._par = 0; if (this._caso >= R.paredes[0].casos.length) this._caso = 0;
      h += '<div class="mp-abas" role="tablist">' + abas.map(function (a) { return '<button type="button" role="tab" data-arr-ac="aba:' + a.id + '" aria-selected="' + (a.id === aba) + '">' + esc(a.nome) + "</button>"; }).join("") + '</div><div role="tabpanel" data-arr="painel">';
      if (aba === "corte") h += '<div class="arr-d">' + X.corte(R, { w: 760, h: 470 }) + "</div>" + lista(R);
      else if (aba === "elev") h += '<div class="arr-2">' + (R.e.tanque ? '<div class="arr-d">' + X.planta(R, { w: 520, h: 360 }) + "</div>" : "") + R.paredes.map(function (w, i) { return '<div class="arr-d">' + X.elevacao(R, i, { w: 520, h: 380 }) + "</div>"; }).join("") + '<div class="arr-d">' + X.detalhe(R, { w: 520, h: 380 }) + "</div></div>" + lista(R);
      else if (aba === "num") h += tabela(R);
      else { var m = X.mapa(R, { modo: aba, parede: this._par, caso: this._caso, w: 760, h: 420 }); h += '<div class="mp-t"><b>' + esc(m.titulo) + '</b><span class="mp-ss">' + (R.paredes.length > 1 ? sel("par", "Paredes", R.paredes.map(function (w) { return w.nome; }), this._par) : "") + (R.paredes[0].casos.length > 1 ? sel("caso", "Situação", R.paredes[0].casos.map(function (c) { return c.nome; }), this._caso) : "") + '</span></div><div class="arr-d">' + m.svg + '</div><p class="muted">Maior valor: ' + br(m.max, m.casas) + " " + esc(m.un) + (aba === "Mv" ? ". É ele que pede o ferro em pé." : aba === "Mh" ? ". É ele que pede o ferro deitado." : aba === "w" ? ", com a parede já fissurada." : ".") + "</p>"; }
      z.innerHTML = h + "</div>" + avisos(x);
    },
    acao: function (a) {
      var p = String(a).split(":"), x = this._x, E = UE(), X = global.AlvArrimoDes, em, ob, op, r;
      if (p[0] === "uso") { this._f.uso = p[1]; this._gravar(); this._par = this._caso = 0; this.form(); this.calcular(); var q = document.querySelector('[data-arr-ac="' + a + '"]'); if (q) q.focus({ preventScroll: true }); return; }
      if (p[0] === "aba") { this._aba = p[1]; this.resultado(); return; }
      if (!x || !X.pronto(x.R)) { toast("Complete os dados primeiro.", "aviso"); return; } if (a === "desenhar") return this.desenhar();
      if (global.LicencaFuncao && LicencaFuncao.guarda && !LicencaFuncao.guarda("estrutura", a === "memorial" ? "gerar o memorial" : a === "dxf" ? "exportar a prancha em DXF" : "gerar a prancha")) return;
      em = E.empresaApp(); ob = E.obraApp(); var cli = ob.clienteNome || ob.cliente || "", nome = x.R.uso === "reservatorio" ? "reservatorio-bloco-estrutural" : "contencao-bloco-estrutural";
      if (a === "memorial") { r = global.AlvArrimoMem.gerar(x.R, { obra: { nome: ob.nome || "", local: ob.endereco || ob.local || "", proprietario: cli }, responsavel: { nome: em.d.responsavel || "", registro: em.d.crea || "", titulo: em.d.titulo || "" }, origemSolo: x.origemSolo, origemBase: x.origemBase, avisos: x.avisos.filter(function (t) { return x.R.avisos.indexOf(t) < 0; }), fonteSolo: x.v.solo === "valor" ? "" : global.SolosProntos.FONTE_EMPUXO }); if (!r.ok) { toast(r.motivo, "erro"); return; } E._abrir(r.html, "memorial-" + nome); return; }
      op = { obra: ob.nome || "", local: ob.endereco || ob.local || "", contratante: cli, proprietario: cli, empresa: em.d && em.d.nome ? em.d : "", logo: em.logo || null, responsavel: em.d.responsavel || "", registro: em.d.crea || "", tituloProfissional: em.d.titulo || "" }; r = X.prancha(x.R, op); if (!r.ok) { toast("A prancha não saiu: " + (r.avisos[0] || "sem folhas") + ".", "erro", 9000); return; }
      if (a === "prancha") { E._abrir(global.AlvCaderno.html(r.folhas, x.R.uso === "reservatorio" ? "Reservatório em bloco estrutural" : "Contenção em bloco estrutural"), "prancha-" + nome); return; }
      var P = global.PranchasDxf, Z = global.BimBcf, d = P && Z && Z.zipEscrever ? P.arquivos(r) : null; if (!d || !d.nomes.length) { toast("O DXF não saiu: " + ((d && d.avisos[0]) || "o gerador não carregou") + ".", "erro", 9000); return; } if (E._baixar("prancha-" + nome + "-dxf.zip", Z.zipEscrever(d.arquivos), "application/zip")) toast("Prancha em DXF, num arquivo .zip.", "ok", 7000);
    },
    /* onde desenhar: na parede selecionada (só a base entra) ou ao lado do que já existe */
    lugar: function (R) {
      var o = R.e, st = estado(), l = o.tanque ? [] : this._sel(), c, ctx = { id: "alvar-" + Date.now().toString(36) + "-", ang: 0 };   /* a base de uma parede tem id fixo: desenhar de novo troca a anterior */
      if (l.length > 1) return { ok: false, motivo: "Selecione uma parede só." }; if (l.length) {
        c = l[0]; if (Math.abs(Number(c.espessura) - o.t) > 0.015) return { ok: false, motivo: "A parede selecionada tem " + br(c.espessura * 100, 0) + " cm e o cálculo é para bloco de " + br(o.t * 100, 0) + " cm. Troque o tipo da parede, ou solte a seleção para o programa criar uma nova." }; if (Number(c.altura) > o.H + 0.05) return { ok: false, motivo: "A parede selecionada tem " + br(c.altura) + " m de altura e o cálculo é para " + br(o.H) + " m. Corrija a altura e calcule de novo." };
        var r = Number(c.rotY) || 0, L = Number(c.comprimento), co = Math.cos(r), si = -Math.sin(r); ctx.peca = c; ctx.vaos = vaosDe(st, c.id); ctx.parede = c.id; ctx.id = "alvar-" + c.id + "-"; ctx.comp = L; ctx.ang = Math.atan2(si, co); ctx.x = c.cx - co * L / 2; ctx.z = c.cz - si * L / 2; ctx.y0 = Number(c.cy) - Number(c.altura) / 2; return { ok: true, ctx: ctx };
      }
      var x1 = -1e9, z0 = 1e9, y0 = 1e9; arr(st.caixas).forEach(function (q) { if (!q || q.tipo !== "parede") return; var a = Number(q.rotY) || 0, m = Math.abs(Math.cos(a)) * q.comprimento / 2 + 0.2, n = Math.abs(Math.sin(a)) * q.comprimento / 2 + 0.2; x1 = Math.max(x1, q.cx + m); z0 = Math.min(z0, q.cz - n); y0 = Math.min(y0, q.cy - q.altura / 2); }); if (x1 < -1e8) { x1 = -3; z0 = 0; y0 = 0; }
      ctx.x = r3(x1 + 3); ctx.z = r3(z0); ctx.y0 = r3(y0); return { ok: true, ctx: ctx, novo: true };
    },
    desenhar: function () {
      var x = this._x, b = global.BIM, R = x && x.R, l, o, self = this; if (!R || !x.ok || !b || !b.editarLote) { toast("Só dá para desenhar o que passa no cálculo.", "aviso"); return false; } l = this.lugar(R); if (!l.ok) { toast(l.motivo, "aviso", 9000); return false; }
      function vai(lado) {
        l.ctx.lado = lado; o = ops(R, l.ctx); if (!o.ok) { toast(o.motivo, "aviso", 8000); return false; }
        if (!b.editarLote({ op: "lote", id: l.ctx.id + "l" + Date.now().toString(36), origem: "alvarrimo", pedido: R.uso === "reservatorio" ? "Reservatório em bloco estrutural" : "Contenção em bloco estrutural", ops: o.ops })) { toast("O editor não aceitou o desenho.", "erro"); return false; }
        var E = UE(), ids = o.paredes.length ? o.paredes : [l.ctx.parede]; if (E && E.verPecas && document.querySelector('[data-arr="raiz"]')) { self._minimizar(); try { if (global.Gestao && Gestao._bimVxAtivar) Gestao._bimVxAtivar("3d"); } catch (e1) {} setTimeout(function () { try { b.selecionar(ids.map(function (i) { return "edit:" + i; }), "trocar"); b.enquadrarUids(ids.map(function (i) { return "edit:" + i; })); } catch (e2) {} }, 250); }
        toast((l.novo ? "Desenhado ao lado do projeto: arraste para o lugar, com a base junto." : "Base desenhada embaixo da parede.") + (o.armadas ? " A armadura do cálculo vai junto: veja no 3D, comando Armadura." : "") + " Ctrl+Z desfaz.", "ok", 9000); if (o.semArmadura) toast(o.semArmadura, "aviso", 12000); return true;
      }
      return vai(Number(campos(this._f).v.lado));
    },
    _minimizar: function () { var z = document.querySelector('#modal-bg [data-arr="raiz"]'), m = z && z.closest("#modal-bg"), b = m && m.querySelector('[data-jn-acao="minimizar"]'); if (b) b.click(); return !!b; }
  };
  /* quantos vãos a parede selecionada tem (porta, janela): parede furada não recebe o ferro da parede cheia */
  function vaosDe(st, id) { var b = global.BIM, BE = global.BimEdit; try { if (!BE || !BE.vaosDasParedes || !b || !b.familiaAvaliar) return 0; var v = BE.vaosDasParedes(st, function (f, t, i) { return b.familiaAvaliar(f, t, i); })[id]; return arr(v && v.aceitos).length; } catch (e) { return 0; } }
  /* de que lado da parede selecionada está a terra: pelo que se vê na planta (z cresce para baixo) */
  function ladoSel(c, v) { var r = Number(c.rotY) || 0, nx = Math.sin(r), nz = Math.cos(r), hor = Math.abs(nx) > Math.abs(nz), a = hor ? (nx > 0 ? "à direita" : "à esquerda") : (nz > 0 ? "embaixo" : "em cima"), b = hor ? (nx > 0 ? "à esquerda" : "à direita") : (nz > 0 ? "em cima" : "embaixo"); return '<label class="mp-s"><span>Terra, vista na planta</span><select class="inp" data-arr-c="lado"><option value="1"' + (String(v) !== "-1" ? " selected" : "") + ">" + a + '</option><option value="-1"' + (String(v) === "-1" ? " selected" : "") + ">" + b + "</option></select></label>"; }
  function sel(k, rot, l, v) { return '<label class="mp-s"><span>' + rot + '</span><select class="inp" data-arr-v="' + k + '">' + l.map(function (q, i) { return '<option value="' + i + '"' + (i === v ? " selected" : "") + ">" + esc(q) + "</option>"; }).join("") + "</select></label>"; }
  function resumo(R) { var o = R.e, b = R.base, w = R.paredes[0]; return "Passa: bloco de " + br(o.t * 100, 0) + " cm, fbk " + br(R.classe.fbk, 0) + " MPa, " + (o.tanque ? "laje de fundo de " + br(b.g.h * 100, 0) + " cm e " + br(o.A * o.B * o.agua, 1) + " m³ de água." : "base de " + br(b.est.B) + " m por " + br(b.g.h * 100, 0) + " cm, ferro em pé " + w.v[w.face].texto + "."); }
  function lista(R) { return '<div class="rol"><table class="tbl" data-arr="ferros"><thead><tr><th>Posição</th><th>Ferro CA-50</th></tr></thead><tbody>' + global.AlvArrimoDes.ferros(R).map(function (f) { return "<tr><td>" + f.n + "</td><td>" + esc(f.texto) + "</td></tr>"; }).join("") + "</tbody></table></div>"; }
  function tabela(R) {
    var q = R.quant, o = R.e; return '<div class="rol"><table class="tbl" data-arr="conf"><thead><tr><th>Verificação</th><th class="n">Calculado</th><th class="n">Limite</th><th>Resultado</th></tr></thead><tbody>' + global.AlvArrimoDes.conferencia(R).map(function (k) { return "<tr" + (k[3] ? "" : ' class="x"') + "><td>" + esc(k[0]) + '</td><td class="n">' + esc(k[1]) + '</td><td class="n">' + esc(k[2]) + "</td><td>" + (k[2] === "-" ? "-" : k[3] ? "passa" : "não passa") + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<h4>Materiais</h4><p data-arr="quant">Para ' + br(q.comprimento) + " m de parede: " + q.blocos + " blocos, graute " + br(q.graute) + " m³, concreto " + br(q.concreto) + " m³, lastro " + br(q.lastro) + " m³, fôrma " + br(q.forma, 1) + " m², aço " + br(q.aco, 0) + " kg.</p>" + (o.terra > 0 ? "<h4>Empuxo</h4><p>" + (R.repouso ? "Em repouso" : "Ativo") + ", coeficiente " + br(R.K) + ". Resultante de " + br(R.empuxo.E, 1) + " kN em cada metro de parede.</p>" : "");
  }
  function avisos(x) { var f = arr(x.R ? x.R.fonte : []); return (arr(x.avisos).length ? '<h4>Conferir</h4><div class="st av"><ul data-arr="avisos">' + x.avisos.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" : "") + (x.origemBase ? '<p class="muted" data-arr="origem">' + (x.origemSolo ? "Solo atrás da parede: " + esc(x.origemSolo) + ". " : "") + "Base: " + br(x.R.e.sigAdm, 0) + " kPa, " + esc(x.origemBase) + ".</p>" : "") + '<p class="muted">Não faz: ruptura geral do talude, recalque, sismo' + (x.R && x.R.e.lados === "presos" && !x.R.e.tanque ? ", cálculo dos contrafortes" : "") + (x.R && x.R.e.tanque ? ", laje de tampa" : "") + ". Os critérios da NBR 16868-1 vêm de material de ensino: o responsável técnico confere na norma antes de assinar.</p>"; }
  global.AlvArrimoUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
