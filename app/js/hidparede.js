/* =====================================================================
 * hidparede.js — MODELAR NA PAREDE, no 3D (pedido do Rogério, 25/12/2026: "em vez dele modelar em um corte ele vai escolher a parede e daí ele vai ser
 * capaz de modelar vendo em isométrico"). Global: HidParede. ES5.
 *
 * O que faz: a parede clicada vira o PLANO DE TRABALHO, na profundidade em que o tubo fica embutido (a mesma do traçado na planta: BimInstUI.EMBUTIR, e nunca
 * menos que o raio + 1 cm de reboco). Os pontos saem do raio do mouse nesse plano e entram no clique de SEMPRE do tubo: vertical/horizontal/45° são os do
 * corte (pontoCorte), a guia é a do traço (hidguias), e a conexão, o caimento e a gravação são os que já existem. Esta ferramenta só dá o plano e o ponto.
 *   · passar o canto: clicar na parede vizinha leva o traço até o canto e segue nela;
 *   · tecla P: segue deitado na altura do último ponto (piso ou teto); P de novo volta à parede;
 *   · tecla F: vista de frente ↔ isométrica;
 *   · Esc sem traço em curso: sai e devolve a câmera e as paredes como estavam.
 * ⚠ Só muda o que se VÊ (opacidade, visível, câmera). Nada de refazer a cena a cada movimento do mouse.
 * Teste: tools/test-hidparede.js
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — só geometria de tela e de plano (m, px, graus de câmera); nenhum valor de norma */
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function fmt(v) { return (Math.round(num(v, 0) * 100) / 100).toFixed(2).replace(".", ","); }
  var SIS_NOME = "Modelar na parede";

  /* ------------------------------------------------ motor (puro) */
  /* a profundidade do EIXO atrás da face: a mesma conta do traço em planta (BimInstUI.chegada) */
  function profundidade(dn, embutir) { return Math.max(num(embutir, 0.05), num(dn, 0) / 2000 + 0.01); }
  /* o referencial da parede (o mesmo do js/bimplano.js deElemento): u ao longo do eixo, n perpendicular */
  function eixos(c) { var co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0)); return { u: [co, 0, -si], n: [si, 0, co] }; }
  /* a parede clicada → o plano de trabalho. ponto = onde se clicou (ou a posição de quem olha, para o topo/ponta); o lado é o do clique */
  function plano(c, ponto, olho, dn, embutir) {
    if (!c || c.tipo !== "parede" || !(num(c.comprimento, 0) > 0)) return null;
    var e = eixos(c), cx = num(c.cx, 0), cz = num(c.cz, 0), esp = num(c.espessura, 0.15), H = num(c.altura, 2.8);
    var s = ponto ? (ponto.x - cx) * e.n[0] + (ponto.z - cz) * e.n[2] : 0;
    if (!(Math.abs(s) > esp * 0.25) && olho) s = (olho.x - cx) * e.n[0] + (olho.z - cz) * e.n[2];   /* clique no topo ou na ponta: vale o lado de quem olha */
    var lado = s < 0 ? -1 : 1, prof = profundidade(dn, embutir), off = esp / 2 - prof, yb = num(c.cy, H / 2) - H / 2;
    var o = [r4(cx + e.n[0] * lado * off), r4(yb), r4(cz + e.n[2] * lado * off)];
    return { tipo: "parede", id: String(c.id), o: o, u: e.u, v: [0, 1, 0], n: [e.n[0] * lado, 0, e.n[2] * lado], lado: lado, prof: prof, esp: esp,
      L: num(c.comprimento, 0), H: H, yb: yb, cabe: prof + num(dn, 0) / 2000 <= esp + 1e-9 };
  }
  /* a FACE clicada num modelo aberto (BIM.faceNoRaio) → o mesmo plano. ⚠ A espessura não é conhecida e NÃO se inventa: o eixo fica na profundidade padrão,
     medida a partir da face que se clicou, e não há como dizer se o diâmetro cabe (cabe = null). yb = o piso do pavimento */
  function planoFace(f, piso, dn, embutir) {
    if (!f || !f.n || !(f.s1 > f.s0)) return null;
    var n = [num(f.n[0], 0), 0, num(f.n[2], 0)], u = [n[2], 0, -n[0]], meio = (f.s0 + f.s1) / 2, prof = profundidade(dn, embutir);
    var yb = isFinite(piso) && piso <= f.p.y + 0.01 ? piso : f.y0;
    return { tipo: "parede", id: String(f.uid), ref: true, o: [r4(f.p.x + u[0] * meio - n[0] * prof), r4(yb), r4(f.p.z + u[2] * meio - n[2] * prof)], u: u, v: [0, 1, 0], n: n,
      lado: 1, prof: prof, esp: null, L: r4(f.s1 - f.s0), H: r4(f.y1 - yb), yb: r4(yb), cabe: true };
  }
  /* o que do modelo aberto sai da frente: paredes, portas, janelas, fachadas e pilares do lado de quem olha; lajes, telhado e forro acima */
  function escondidasRef(elems, pl) {
    var ids = [];
    arr(elems).forEach(function (e) {
      if (e.uid === pl.id) return;
      var cx = (e.min[0] + e.max[0]) / 2, cz = (e.min[2] + e.max[2]) / 2, s = (cx - pl.o[0]) * pl.n[0] + (cz - pl.o[2]) * pl.n[2];
      if (/^IFC(SLAB|ROOF|COVERING)/.test(e.tipo) && e.min[1] > pl.yb + 1) ids.push(e.uid);
      else if (/^IFC(WALL|DOOR|WINDOW|CURTAINWALL|COLUMN|MEMBER|PLATE|COVERING)/.test(e.tipo) && s > 0.3) ids.push(e.uid);
    });
    return ids;
  }
  var NAO_E_PAREDE = "Modelar na parede: isso não é a face de uma parede. Clique numa face EM PÉ de parede (ou pilar) — não no piso, no teto, no topo, num tubo ou numa louça.";
  /* o plano deitado na altura y (piso ou teto do trecho) */
  function deitado(y, base) { return { tipo: "piso", o: [0, r4(y), 0], u: [1, 0, 0], v: [0, 0, -1], n: [0, 1, 0], yb: num(base, y) }; }
  function noRaio(pl, ray) {
    var den = pl.n[0] * ray.d.x + pl.n[1] * ray.d.y + pl.n[2] * ray.d.z; if (Math.abs(den) < 1e-6) return null;
    var t = (pl.n[0] * (pl.o[0] - ray.o.x) + pl.n[1] * (pl.o[1] - ray.o.y) + pl.n[2] * (pl.o[2] - ray.o.z)) / den; if (t < 0) return null;
    return { x: r4(ray.o.x + ray.d.x * t), y: r4(ray.o.y + ray.d.y * t), z: r4(ray.o.z + ray.d.z * t) };
  }
  /* onde o ponto está na face: altura do piso e distância ao canto mais perto */
  function naFace(pl, p) {
    var s = (p.x - pl.o[0]) * pl.u[0] + (p.z - pl.o[2]) * pl.u[2], c = s + pl.L / 2;
    return { s: s, altura: p.y - pl.yb, canto: Math.min(c, pl.L - c), fora: c < -0.02 || c > pl.L + 0.02 };
  }
  /* a parede que o raio do mouse acerta primeiro (caixa orientada), sem as que foram tiradas da frente → { c, p, t } | null. A conta é sobre o
     estado, não sobre a cena: a malha escondida ainda "pega" clique */
  function paredeNoRaio(estado, ray, fora) {
    var best = null, ign = {}; arr(fora).forEach(function (id) { ign[id] = 1; });
    arr(estado && estado.caixas).forEach(function (c) {
      if (c.tipo !== "parede" || ign[String(c.id)] || !(num(c.comprimento, 0) > 0)) return;
      var e = eixos(c), H = num(c.altura, 2.8), cy = num(c.cy, H / 2), dx = ray.o.x - num(c.cx, 0), dy = ray.o.y - cy, dz = ray.o.z - num(c.cz, 0);
      var O = [dx * e.u[0] + dz * e.u[2], dy, dx * e.n[0] + dz * e.n[2]], D = [ray.d.x * e.u[0] + ray.d.z * e.u[2], ray.d.y, ray.d.x * e.n[0] + ray.d.z * e.n[2]];
      var M = [num(c.comprimento, 0) / 2, H / 2, num(c.espessura, 0.15) / 2], t0 = 0, t1 = Infinity, k;
      for (k = 0; k < 3; k++) {
        if (Math.abs(D[k]) < 1e-9) { if (Math.abs(O[k]) > M[k]) return; continue; }
        var a = (-M[k] - O[k]) / D[k], b = (M[k] - O[k]) / D[k]; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
      }
      if (t0 > t1) return;
      if (!best || t0 < best.t) best = { c: c, t: t0, p: { x: r4(ray.o.x + ray.d.x * t0), y: r4(ray.o.y + ray.d.y * t0), z: r4(ray.o.z + ray.d.z * t0) } };
    });
    return best;
  }
  /* o CANTO: onde os dois planos de parede se cruzam em planta. null = paralelas */
  function canto(a, b) {
    var den = a.u[0] * b.u[2] - a.u[2] * b.u[0]; if (Math.abs(den) < 0.05) return null;
    var t = ((b.o[0] - a.o[0]) * b.u[2] - (b.o[2] - a.o[2]) * b.u[0]) / den;
    return { x: r4(a.o[0] + a.u[0] * t), z: r4(a.o[2] + a.u[2] * t) };
  }
  /* a câmera: isométrica (35° de lado, 28° de cima) ou de frente */
  function camera(pl, frente) {
    var az = frente ? 0 : 35 * Math.PI / 180, el = frente ? 0 : 28 * Math.PI / 180, d = Math.max(pl.L, pl.H * 1.6) * 1.15 + 0.8;
    var c = Math.cos(az), s = Math.sin(az), dx = pl.n[0] * c + pl.u[0] * s, dz = pl.n[2] * c + pl.u[2] * s, ce = Math.cos(el);
    var alvo = [r4(pl.o[0]), r4(pl.yb + pl.H * 0.45), r4(pl.o[2])];
    return { pos: [r4(alvo[0] + dx * ce * d), r4(alvo[1] + Math.sin(el) * d), r4(alvo[2] + dz * ce * d)], alvo: alvo, up: [0, 1, 0], fov: 40 };
  }
  /* o que sai da frente: paredes do lado de quem olha (e as portas/janelas delas), laje, telhado e forro acima */
  function escondidas(estado, pl) {
    var ids = [], por = {};
    arr(estado && estado.caixas).forEach(function (c) {
      if (String(c.id) === pl.id) return;
      if (c.tipo === "parede") { var s = (num(c.cx, 0) - pl.o[0]) * pl.n[0] + (num(c.cz, 0) - pl.o[2]) * pl.n[2]; if (s > 0.3) { ids.push(String(c.id)); por[c.id] = 1; } }
      else if (/^(laje|cobertura|telhado|forro)/.test(String(c.tipo)) && num(c.cy, 0) > pl.yb + 1) ids.push(String(c.id));
    });
    arr(estado && estado.familias).forEach(function (f) { var h = f.paredeId != null ? f.paredeId : f.host; if (h != null && por[h]) ids.push(String(f.id)); });
    return ids;
  }

  /* ISOLAR O CÔMODO (26/12/2026, pedido do Rogério): com o AMBIENTE da face escolhida definido, o que está fora do contorno dele (e de outro pavimento) some;
     as outras paredes do cômodo ficam quase transparentes; a louça ganha contorno. Sem ambiente não se inventa cômodo: só as paredes ficam quase transparentes.
     o = { amb (ambiente do BIM ou null), ehLouca(familia), elems (modelo aberto), fora (o que já saiu da frente) } → { fora, quase, louca } */
  var MARGEM_COMODO = 0.35;   /* m: a parede do cômodo tem o eixo até meia espessura fora do contorno (que é na face) */
  function noContorno(C, x, z) {
    var dentro = false, i, j;
    for (i = 0, j = C.length - 1; i < C.length; j = i++) {
      var a = C[i], b = C[j], dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / L2)) : 0;
      var px = a.x + dx * t - x, pz = a.z + dz * t - z;
      if (px * px + pz * pz <= MARGEM_COMODO * MARGEM_COMODO) return true;
      if ((a.z > z) !== (b.z > z) && x < (b.x - a.x) * (z - a.z) / (b.z - a.z) + a.x) dentro = !dentro;
    }
    return dentro;
  }
  function isolar(estado, pl, o) {
    o = o || {};
    var out = { fora: [], quase: [], louca: [] }, C = o.amb && o.amb.calc ? arr(o.amb.calc.contorno) : [], tem = C.length >= 3, ja = {};
    arr(o.fora).forEach(function (id) { ja[String(id)] = 1; });
    var y0 = pl.yb - 0.5, y1 = pl.yb + Math.max(pl.H, 2.4) + 0.3;
    var noAlto = function (y) { return !isFinite(y) || (y >= y0 && y <= y1); };
    var poe = function (lista, id) { if (!ja[id]) lista.push(id); };
    /* a parede DO CÔMODO fica quase transparente mesmo quando está do lado de quem olha (antes ela sumia e o cômodo perdia as paredes) */
    var poeParede = function (id) { if (tem || !ja[id]) out.quase.push(id); };
    arr(estado && estado.caixas).forEach(function (c) {
      var id = String(c.id); if (id === pl.id) return;
      if (c.tipo === "parede") {
        if (tem) {
          var e = eixos(c), L = num(c.comprimento, 0), n = Math.max(1, Math.ceil(L / 0.25)), k, perto = 0;
          for (k = 0; k <= n; k++) { var s = -L / 2 + L * k / n; if (noContorno(C, num(c.cx, 0) + e.u[0] * s, num(c.cz, 0) + e.u[2] * s)) perto++; }
          /* encostar numa ponta não faz a parede ser do cômodo: pede 40% dela (ou 1 m) junto ao contorno */
          if (!noAlto(num(c.cy, 1.4)) || (perto / (n + 1) < 0.4 && perto * L / n < 1)) { poe(out.fora, id); return; }
        }
        poeParede(id);
      } else if (tem && (!noContorno(C, num(c.cx, 0), num(c.cz, 0)) || !noAlto(num(c.cy, 1)))) poe(out.fora, id);
    });
    arr(estado && estado.familias).forEach(function (f) {
      var id = String(f.id), dentro = !tem || (noContorno(C, num(f.x, 0), num(f.z, 0)) && noAlto(num(f.y, pl.yb)));
      if (!dentro) poe(out.fora, id);
      else if (o.ehLouca && o.ehLouca(f)) poe(out.louca, id);
    });
    if (tem) {
      var ins = (estado && estado.instalacoes) || {};
      var dentroP = function (p) { return p && noContorno(C, p.x, p.z) && noAlto(p.y); };
      arr(ins.trechos).forEach(function (t) { if (!dentroP(t.p1) && !dentroP(t.p2)) poe(out.fora, String(t.id)); });
      arr(ins.pecas).forEach(function (k) { if (!noContorno(C, num(k.x, 0), num(k.z, 0)) || !noAlto(num(k.y, pl.yb))) poe(out.fora, String(k.id)); });
    }
    arr(o.elems).forEach(function (e) {
      if (e.uid === pl.id) return;
      var cx = (e.min[0] + e.max[0]) / 2, cz = (e.min[2] + e.max[2]) / 2, parede = /^IFC(WALL|CURTAINWALL)/.test(e.tipo);
      if (tem) {
        var mx = Math.min.apply(null, C.map(function (p) { return p.x; })) - MARGEM_COMODO, Mx = Math.max.apply(null, C.map(function (p) { return p.x; })) + MARGEM_COMODO;
        var mz = Math.min.apply(null, C.map(function (p) { return p.z; })) - MARGEM_COMODO, Mz = Math.max.apply(null, C.map(function (p) { return p.z; })) + MARGEM_COMODO;
        var fora = parede ? (e.max[0] < mx || e.min[0] > Mx || e.max[2] < mz || e.min[2] > Mz) : !noContorno(C, cx, cz);
        if (fora || e.min[1] > y1 || e.max[1] < y0) { poe(out.fora, e.uid); return; }
      }
      if (parede) poeParede(e.uid);
      else if (/^IFCSANITARY/.test(e.tipo)) poe(out.louca, e.uid);
    });
    return out;
  }

  /* "Lavatório suspenso" → "lavatório": o rótulo da altura tem de ser curto */
  function nomeCurto(nome) {
    var w = String(nome || "").toLowerCase().split(/\s+/); if (!w[0]) return "";
    if (/^(caixa|ponto|máquina|aquecedor)$/.test(w[0]) && w[1]) return w.slice(0, w[1] === "de" && w[2] ? 3 : 2).join(" ");
    return w[0];
  }
  /* os rótulos das alturas de ponto: os que ficariam a menos de tol px um do outro viram um só ("lavatório 0,50 / 0,58"). lista = [{x, y (tela), h (m), nomes[]}] */
  function juntarRotulos(lista, tol) {
    var ord = arr(lista).slice().sort(function (a, b) { return a.h - b.h; }), grupos = [];
    ord.forEach(function (q) {
      var g = grupos[grupos.length - 1];
      if (g && Math.abs(q.y - g.ult) < tol) { g.hs.push(q.h); g.ult = q.y; }
      else grupos.push(g = { x: q.x, y0: q.y, ult: q.y, hs: [q.h], nomes: [] });
      arr(q.nomes).forEach(function (n) { if (n && g.nomes.indexOf(n) < 0) g.nomes.push(n); });
    });
    return grupos.map(function (g) {
      return { x: g.x, y: (g.y0 + g.ult) / 2, txt: (g.nomes.length ? g.nomes.join(", ") : "ponto") + " " + g.hs.map(fmt).join(" / ") };
    });
  }
  /* a caixa de digitar fica por cima: o rótulo que cairia embaixo dela sai enquanto ela estiver ali. textos = [[x, y da linha de base, texto, âncora]] */
  function foraDaCaixa(textos, cx) {
    if (!cx) return textos;
    return textos.filter(function (t) {
      var larg = String(t[2]).length * 6.4, x0 = t[3] === "end" ? t[0] - larg : t[0];
      return x0 + larg < cx.left - 2 || x0 > cx.right + 2 || t[1] + 3 < cx.top - 2 || t[1] - 10 > cx.bottom + 2;
    });
  }
  function nomesPorInstancia(est) {
    var bib = null; try { bib = global.FamiliaUI && global.FamiliaUI.biblioteca ? global.FamiliaUI.biblioteca() : null; } catch (e) {}
    var porId = {}, out = {}; arr(bib).forEach(function (f) { if (f && f.id) porId[f.id] = f.nome; });
    arr(est && est.familias).forEach(function (f) { if (porId[f.famId]) out[f.id] = nomeCurto(porId[f.famId]); });
    return out;
  }

  /* ------------------------------------------------ a ferramenta (só no navegador) */
  var S = null;   /* { pl, parede, frente, camAntes, vistos, ultima:{p1,p}, el, raf, sig, xy } */
  function B() { return global.BIM || null; }
  function U() { return global.BimInstUI || null; }
  function hint(t) { try { var x = U() && U()._ctx(); if (x && x.hint) x.hint(t); } catch (e) {} try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e2) {} }
  function toast(t) { try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} }
  function ctx() { try { return U() && U()._ctx(); } catch (e) { return null; } }
  function estado() { var x = ctx(); return (x && x.edit && x.edit.estado) || (B() && B().editarEstado && B().editarEstado().estado) || { caixas: [], familias: [] }; }
  function p1() { var x = ctx(); return x && x.edit && x.edit.p1 ? x.edit.p1 : null; }
  function aplicarVista(fundir) {
    if (!S || !S.pl || S.pl.tipo !== "parede" || !B()) return;
    var est = estado(), elems = B().elementosRef ? B().elementosRef() : [], K = global.HidKit, amb = null;
    try { if (K && K._int && K._int.ambienteDe) amb = K._int.ambienteDe(est, { x: S.pl.o[0] + S.pl.n[0] * 0.3, y: S.pl.yb + 0.5, z: S.pl.o[2] + S.pl.n[2] * 0.3 }); } catch (eA) { amb = null; }
    var frente = escondidas(est, S.pl).concat(escondidasRef(elems, S.pl));
    var iso = isolar(est, S.pl, { amb: amb, elems: elems, fora: frente, ehLouca: function (f) { try { return !!(K && K.tipoDaFamilia(f.famId, f.tipoId)); } catch (eT) { return false; } } });
    var vulto = {}; iso.quase.forEach(function (id) { vulto[id] = 1; });
    S.ignora = frente.concat(iso.fora);   /* o clique atravessa o que saiu da frente, inclusive a parede que só virou vulto */
    S.fora = frente.filter(function (id) { return !vulto[String(id)]; }).concat(iso.fora); S.iso = { comodo: amb ? (amb.nome || String(amb.id)) : null, fora: iso.fora, quase: iso.quase, louca: iso.louca };
    B().paredeVista(S.fora, S.pl.id, { quase: iso.quase, contorno: iso.louca });
    S.versao = B().versaoCena ? B().versaoCena() : 0;
    if (!fundir) B().irCamera(camera(S.pl, S.frente));
  }
  /* a parede sob o mouse: a do editor (pela caixa) ou a face em pé de um modelo aberto, a que estiver na frente. → { id, p, t, c } | { id, p, t, f } | { recusa } | null */
  function acertar(e, ray, fora) {
    var c = paredeNoRaio(estado(), ray, fora), f = B() && B().faceNoRaio && e && isFinite(e.clientX) ? B().faceNoRaio(e.clientX, e.clientY) : null;
    if (f && f.uid != null && fora && fora.indexOf(f.uid) >= 0) f = null;
    if (f && !f.recusa && (!c || f.t < c.t - 0.02)) return { id: f.uid, p: f.p, t: f.t, f: f };
    if (c) return { id: String(c.c.id), p: c.p, t: c.t, c: c.c };
    return f ? { recusa: true, t: f.t } : null;
  }
  function planoDe(w, olho) {
    var cfg = U().cfg;
    if (w.c) return plano(w.c, w.p, olho, cfg && cfg.dn, U().EMBUTIR);
    return planoFace(w.f, B().pisoSob ? B().pisoSob(w.p.y, w.f.y0) : w.f.y0, cfg && cfg.dn, U().EMBUTIR);
  }
  function olhoAtual() { var cam = B().cameraAtual(); return cam && cam.pos ? { x: cam.pos[0], y: cam.pos[1], z: cam.pos[2] } : null; }
  function escolher(w, semCamera) {
    var x = ctx(), pl = planoDe(w, olhoAtual()); if (!pl) return false;
    S.pl = pl; S.parede = pl; aplicarVista(semCamera);
    hint(SIS_NOME + ": parede " + (pl.ref ? "do modelo aberto " : "") + "escolhida (" + fmt(pl.L) + " m, eixo a " + fmt(pl.prof * 100) + " cm da face" + (pl.ref ? "; espessura não conhecida" : "") + "). " + (x && x.edit && x.edit.p1 ? "Siga o traço." : "Clique o 1º ponto.") +
      " Clique na parede vizinha para passar o canto · P = piso/teto · F = de frente/isométrico · Esc sai." + (S.iso && S.iso.comodo ? " Mostrando só o cômodo " + S.iso.comodo + "." : " Defina o ambiente (Arquitetura › Ambiente) para isolar o cômodo.") + (pl.cabe ? "" : " ATENÇÃO: este diâmetro não cabe embutido nesta parede."));
    if (!pl.cabe) toast("O diâmetro escolhido não cabe embutido nesta parede de " + fmt(pl.esp * 100) + " cm.");
    return true;
  }
  /* o ponto do cursor no plano, já travado em vertical/horizontal/45° e alinhado. → { p, alvo } | null */
  function ponto(e, ray, desenhar) {
    if (!S || !S.pl) return null;
    var UI = U(), a = p1(), pk = null;
    try { var SU = global.HidSelecaoUI; pk = SU && SU.encaixeDoClique && UI.cfg ? SU.encaixeDoClique(UI.cfg.sistema) : null; } catch (eE) { pk = null; }
    if (pk && pk.P && Math.abs((pk.P.x - S.pl.o[0]) * S.pl.n[0] + (pk.P.y - S.pl.o[1]) * S.pl.n[1] + (pk.P.z - S.pl.o[2]) * S.pl.n[2]) <= 0.25) return { p: { x: pk.P.x, y: pk.P.y, z: pk.P.z }, alvo: true };
    var w = noRaio(S.pl, ray); if (!w) return null;
    if (a) {
      var trava = UI.travaCorte ? UI.travaCorte() : null, r;
      if (S.pl.tipo === "piso") r = { tipo: "horizontal", p: UI.travar ? (function () { var q = e && e.altKey ? w : UI.travar(a, w, !!(e && e.shiftKey)); return { x: q.x, y: a.y, z: q.z }; })() : { x: w.x, y: a.y, z: w.z } };
      else r = UI.pontoCorte(a, w, !!(e && e.altKey), trava);
      r = UI.alinharCorte(a, r, e, { desenhar: !!desenhar });
      return { p: r.p, alvo: false };
    }
    /* 1º ponto: na altura de uma boca ou de outro tubo, se estiver perto */
    var H = global.HidGuias;
    if (H && S.pl.tipo === "parede" && !H.suspenso(e)) {
      var refs = UI._refsGuias(ctx()), q = refs ? H.cota(w.y, refs, UI.tolGuia(w, w.y)) : null;
      if (q) { w.y = r4(q.y); if (desenhar) H.desenhar([{ a: q.anc, b: { x: w.x, y: q.y, z: w.z }, tipo: "cota", rotulo: q.rotulo }], q.y, function () { return !!S; }); }
      else if (desenhar) H.limpar();
    }
    return { p: w, alvo: false };
  }

  var API = {
    planoFace: planoFace, isolar: isolar, escondidasRef: escondidasRef, NAO_E_PAREDE: NAO_E_PAREDE,
    nomeCurto: nomeCurto, juntarRotulos: juntarRotulos, foraDaCaixa: foraDaCaixa, profundidade: profundidade, plano: plano, deitado: deitado, noRaio: noRaio, naFace: naFace, canto: canto, camera: camera, escondidas: escondidas, paredeNoRaio: paredeNoRaio,
    ativo: function () { return !!S; },
    plano3d: function () { return S && S.pl; },
    isolado: function () { return (S && S.iso) || null; },
    /* botão da aba Hidrossanitário */
    ligar: function () {
      var b = B(), Sh = global.BimShell; if (!b || !b.paredeVista || !U()) return false;
      if (S) { API.sair(); return true; }
      if (!arr(estado().caixas).some(function (c) { return c.tipo === "parede"; }) && !(b.temModeloAberto && b.temModeloAberto())) { toast("Não há parede no modelo. Lance as paredes em Arquitetura › Parede ou abra um modelo IFC."); return false; }
      try { if (global.Gestao && global.Gestao._bimVxAtivar) global.Gestao._bimVxAtivar("3d"); } catch (e) {}
      try { Sh.executar("tubo"); } catch (e2) {}
      var cam = b.cameraAtual ? b.cameraAtual() : null;
      S = { pl: null, parede: null, frente: false, camAntes: cam, ultima: null, el: null, raf: null, sig: "", xy: null };
      setTimeout(function () { if (S && !S.pl) hint(SIS_NOME + ": clique na face da parede onde o tubo vai passar. Esc sai."); }, 400);
      if (typeof requestAnimationFrame === "function") { var passo = function () { if (!S) return; API._quadro(); S.raf = requestAnimationFrame(passo); }; S.raf = requestAnimationFrame(passo); }
      return true;
    },
    sair: function () {
      if (!S) return false;
      var s = S; S = null;
      if (s.raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(s.raf);
      if (s.el && s.el.parentNode) s.el.parentNode.removeChild(s.el);
      if (global.HidGuias) global.HidGuias.limpar();
      try { B().paredeVista(null); if (s.camAntes) B().irCamera(s.camAntes); } catch (e) {}
      hint("Saiu de Modelar na parede: a vista voltou como estava.");
      return true;
    },
    /* js/bim.js editClique: o clique do tubo passa por aqui. → false = clique consumido (escolha de parede) · null = segue o clique de sempre · {p, alvo} */
    clique: function (e, ray) {
      if (!S) return null;
      var w = acertar(e, ray, S.pl ? S.ignora : null), achou = w && !w.recusa;
      if (!S.pl) { if (!achou || !escolher(w, false)) { hint(NAO_E_PAREDE); toast(NAO_E_PAREDE); } return false; }
      var aqui = noRaio(S.pl, ray), longe = aqui ? Math.sqrt(Math.pow(aqui.x - ray.o.x, 2) + Math.pow(aqui.y - ray.o.y, 2) + Math.pow(aqui.z - ray.o.z, 2)) : Infinity;
      /* outra parede (mais perto que o plano, ou o clique passou do fim da escolhida): vai até o canto e segue nela */
      if (achou && S.pl.tipo === "parede" && w.id !== S.pl.id && (!aqui || w.t < longe - 0.02 || naFace(S.pl, aqui).fora)) {
        var nova = planoDe(w, olhoAtual()), k = nova ? canto(S.pl, nova) : null, a = p1();
        var daFrente = k && a ? Math.abs(naFace(S.pl, { x: k.x, y: a.y, z: k.z }).canto) < 0.6 : false;
        if (nova && (!a || daFrente)) {
          escolher(w, !!a);
          if (a && k && Math.sqrt(Math.pow(k.x - a.x, 2) + Math.pow(k.z - a.z, 2)) > 0.05) { hint(SIS_NOME + ": canto — o trecho foi até ele e o traço segue na outra parede."); return { p: { x: k.x, y: a.y, z: k.z }, alvo: false, canto: true }; }
          return false;
        }
      }
      var r = ponto(e, ray, false); if (!r) { hint(SIS_NOME + ": a vista está de lado para a parede. Gire um pouco (F volta à frente)."); return false; }
      return r;
    },
    /* js/bim.js no movimento do mouse: → o ponto da prévia, ou null (nada a mostrar) */
    mover: function (e, ray) {
      if (!S || !S.pl) return null;
      S.xy = { x: e.clientX, y: e.clientY };
      var r = ponto(e, ray, true); if (!r) return null;
      S.ultima = { p: r.p, p1: p1() };
      return r.p;
    },
    /* o comprimento digitado anda na direção que a prévia mostra */
    direcao: function () {
      var a = p1(), u = S && S.ultima; if (!a || !u) return null;
      var dx = u.p.x - a.x, dy = u.p.y - a.y, dz = u.p.z - a.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
      return L > 1e-4 ? { x: dx / L, y: dy / L, z: dz / L } : null;
    },
    piso: function () {
      if (!S || !S.pl) return false;
      if (S.pl.tipo === "piso") { S.pl = S.parede; hint(SIS_NOME + ": de volta à parede."); return true; }
      var a = p1(); if (!a) { hint(SIS_NOME + ": clique um ponto antes de seguir pelo piso ou pelo teto."); return false; }
      S.pl = deitado(a.y, S.parede.yb);
      hint(SIS_NOME + ": deitado a " + fmt(a.y - S.parede.yb) + " m do pé da parede (90° e 45°). P volta à parede.");
      return true;
    },
    frente: function () { if (!S || !S.parede) return false; S.frente = !S.frente; B().irCamera(camera(S.parede, S.frente)); return true; },
    /* a grade na face, as alturas e a cota viva junto do cursor: SVG por cima, redesenhado só quando algo mudou */
    _quadro: function () {
      if (!S || typeof document === "undefined") return;
      var x = ctx();
      if (!x || !x.edit || x.edit.sub !== "inst") { if (S.pl) API.sair(); return; }   /* outra ferramenta armada: sai e devolve a vista */
      /* o modelo do editor é refeito a cada tubo gravado: as malhas novas nascem opacas e à vista — tira da frente de novo */
      if (S.pl && S.pl.tipo === "parede" && B().versaoCena && B().versaoCena() !== S.versao) aplicarVista(true);
      var pl = S.pl, K = global.BimInstCon, pr = K && K._projetor ? K._projetor() : null; if (!pl || !pr) { if (S.el) S.el.style.display = "none"; return; }
      var NS = "http://www.w3.org/2000/svg", linhas = [], textos = [];
      if (!S.el) { S.el = document.createElementNS(NS, "svg"); S.el.setAttribute("class", "hid-parede"); S.el.setAttribute("aria-hidden", "true"); S.el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:37;pointer-events:none"; document.body.appendChild(S.el); }
      S.el.style.display = "";
      var par = S.parede, ux = par.u[0], uz = par.u[2], x0 = par.o[0] - ux * par.L / 2, z0 = par.o[2] - uz * par.L / 2;
      var P = function (s, h) { return pr({ x: x0 + ux * s, y: par.yb + h, z: z0 + uz * s }); };
      var seg = function (a, b, cls) { if (a && b && !a.atras && !b.atras) linhas.push([Math.round(a.x), Math.round(a.y), Math.round(b.x), Math.round(b.y), cls]); };
      var i, h;
      for (i = 0; i <= par.L + 1e-6; i += 0.5) seg(P(i, 0), P(i, par.H), "g");
      for (h = 0; h <= par.H + 1e-6; h += 0.5) { seg(P(0, h), P(par.L, h), "g"); var t = P(0, h); if (t && !t.atras && h > 0) textos.push([Math.round(t.x) - 4, Math.round(t.y) + 3, fmt(h), "end"]); }
      var refs = U()._refsGuias(x), vistas = {}, marcas = [];
      if (S.nomesDe !== refs) { S.nomesDe = refs; S.nomes = nomesPorInstancia(estado()); }
      arr(refs && refs.cotas).forEach(function (c) {
        if (c.prio !== 0) return; var h2 = c.y - par.yb, k = Math.round(h2 * 100); if (h2 < 0 || h2 > par.H) return;
        if (!vistas[k]) { var tm = P(par.L, h2); seg(P(0, h2), tm, "m"); vistas[k] = { x: tm && !tm.atras ? Math.round(tm.x) + 6 : null, y: tm ? Math.round(tm.y) : 0, h: h2, nomes: [] }; if (vistas[k].x !== null) marcas.push(vistas[k]); }
        var nm = c.inst != null ? S.nomes[c.inst] : ""; if (nm && vistas[k].nomes.indexOf(nm) < 0) vistas[k].nomes.push(nm);
      });
      juntarRotulos(marcas, 14).forEach(function (r) { textos.push([r.x, Math.round(r.y) + 3, r.txt, "start"]); });   // hid:ok 14 px: a altura de uma linha de texto
      var cxD = document.querySelector('input[data-edd="inp"]'), bx = cxD && cxD.parentNode && cxD.parentNode.offsetParent ? cxD.parentNode.getBoundingClientRect() : null;
      textos = foraDaCaixa(textos, bx);
      /* ⚠ a cota do cursor é um texto à parte: refazer a grade inteira a cada movimento do mouse pesava (19,9 ms medidos no e2e-hid-parede) */
      var vivo = function () {
        var f = S.ultima && S.xy ? naFace(par, S.ultima.p) : null;
        if (!f) { if (S.cota) S.cota.style.display = "none"; return; }
        if (!S.cota) { S.cota = document.createElementNS(NS, "text"); var at = { "class": "hp-cota", fill: "#21445f", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "font-size": 11, "font-family": "sans-serif" }; Object.keys(at).forEach(function (k) { S.cota.setAttribute(k, at[k]); }); S.el.appendChild(S.cota); }
        var tx = "altura " + fmt(S.ultima.p.y - par.yb) + " m" + (f.fora ? "" : " · " + fmt(f.canto) + " m do canto");
        S.cota.style.display = ""; S.cota.setAttribute("x", S.xy.x + 16); S.cota.setAttribute("y", S.xy.y - 14); if (S.cota.textContent !== tx) S.cota.textContent = tx;
      };
      var sig = JSON.stringify([linhas, textos, pl.tipo]); if (sig === S.sig) { vivo(); return; } S.sig = sig;
      while (S.el.firstChild) S.el.removeChild(S.el.firstChild);
      S.cota = null;
      var cria = function (tag, at, txt) { var el = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { el.setAttribute(k, at[k]); }); if (txt != null) el.textContent = txt; S.el.appendChild(el); };
      linhas.forEach(function (l) { cria("line", { x1: l[0], y1: l[1], x2: l[2], y2: l[3], stroke: l[4] === "m" ? "#d6007e" : "#5b7c99", "stroke-width": l[4] === "m" ? 1 : 0.7, "stroke-opacity": l[4] === "m" ? 0.7 : 0.35, "stroke-dasharray": l[4] === "m" ? "5 4" : "", "class": l[4] === "m" ? "hp-ponto" : "hp-grade" }); });
      textos.forEach(function (t2) { cria("text", { x: t2[0], y: t2[1], fill: "#21445f", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "font-size": 11, "font-family": "sans-serif", "text-anchor": t2[3] }, t2[2]); });
      vivo();
    },
    _tecla: function (ev) {
      if (!S || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var t = ev.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable || (typeof document !== "undefined" && document.getElementById("modal-bg"))) return;
      var k = String(ev.key || "").toLowerCase();
      if (k === "escape") { if (!p1()) API.sair(); return; }   /* a tecla segue: o 1º Esc encerra o traço (o de sempre); sem traço, sai daqui e desarma o tubo */
      if (k === "p" && API.piso()) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
      if (k === "f" && API.frente()) { ev.preventDefault(); ev.stopImmediatePropagation(); }
    },
    /* a fita */
    registrar: function (reg, R) {
      R = R || global.BimRibbon; if (!R || !reg) return false;
      var ID = "hid-parede";
      if (!(R.comando && R.comando(ID))) try {
        R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [
          { id: ID, rotulo: "Modelar na\nparede", icone: "cubo", grande: true,
            dica: "Modela o tubo direto na parede, vendo em 3D: clique na face da parede e ela vira o plano de trabalho, na profundidade em que o tubo fica embutido. Vertical, horizontal e 45°; clique na parede vizinha para passar o canto; P segue pelo piso ou pelo teto; F alterna de frente e isométrico; dá para digitar o comprimento. Esc sai e devolve a vista como estava." }
        ]);
      } catch (e) {}
      reg[ID] = function () { return API.ligar(); };
      try { var BD = global.BimDisciplinas; if (BD && BD.declarar) BD.declarar([ID], "hidraulica"); } catch (eD) {}
      return true;
    },
    _registrarTarde: function () {
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || (R.comando && R.comando("hid-parede"))) return false;
        var reg = {}; API.registrar(reg, R); Cm.registrar(reg);
        var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita();
        return true;
      } catch (e) { return false; }
    }
  };
  /* o mesmo gancho do js/hidcadtuboui.js: o registrar do projeto inteligente chama o meu */
  (function embrulhar() {
    var K = global.HidKitUI; if (!K || K._hidParedeEmbrulho) return;
    K._hidParedeEmbrulho = true;
    var origR = K.registrar;
    if (typeof origR === "function") K.registrar = function (reg, R) { var r = origR.apply(this, arguments); try { API.registrar(reg, R); } catch (e) {} return r; };
  })();
  global.HidParede = API;
  if (typeof window !== "undefined" && window.addEventListener && global.document) { window.addEventListener("keydown", API._tecla, true); global.setTimeout(function () { API._registrarTarde(); }, 0); }
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
