/* =====================================================================
 * infcont.js — A SEÇÃO DE CONTENÇÃO E TALUDE: A OP, O MODELO E OS QUANTITATIVOS (INF-10, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 * A tela (janela, 3D, planta) é do js/infcontui.js. Estabilidade: js/infcontestab.js · empuxo: js/infcontempuxo.js · muros: js/infcontmuro.js · sugestões: js/infcontsug.js · dados com fonte: js/infcontdados.js.
 * A SEÇÃO: uma linha na planta (p0 → p1) ou uma estaca do eixo (a tela converte em p0/p1). X = distância ao longo da linha a partir de p0; Y = cota. O PERFIL do terreno EXISTENTE é amostrado do terreno ao criar
 *   (e pode ser editado); o PERFIL de PROJETO (opcional) é o que se analisa: vazio = analisa-se o existente. Camadas horizontais por cota com γ, γsat, c' e φ' INFORMADOS pela pessoa (a sondagem dá só a profundidade
 *   e o nome da camada): valor que ninguém informou é PENDÊNCIA, nunca um padrão inventado. Água (ru ou linha piezométrica) e sobrecarga em faixa.
 * AS OPS (prefixo inf + id; a última op de cada id vale; "…Apagar" remove — o mesmo contrato do js/infbueiro.js):
 *   infContencao       { id, nome?, p0:[x,z], p1:[x,z], eixoId?, estaca?, perfilExist:[X,Y,…] (achatado), perfilProj?:[X,Y,…], camadas:[{nome, topo, gamma, gsat, c, phi}], agua?:{modo:"ru"|"piezo", ru, pts:[X,Y,…]},
 *                        sobrecarga?:[{q, x0, x1}], fundo?, metodo?:"bishop"|"fellenius", comprimento?, premissas?:{ fsTalude, fsTomb, fsDesliz, fsGlobal, fonteFS, gammaConcreto, gammaGabiao, deltaBase, adesaoBase, sigAdm, delta, teoria },
 *                        muro?:{ tipo, xPe, sentido, cotaBase, H, B, tc, ar, bp, tb, ts, tsb, degraus, alinhar, D, beta, q, passivo }, precos?:{corte, aterro, concreto, gabiao}, sondagemFuro? }
 *   infContencaoApagar { id, alvo }
 * ⚠ Este arquivo se registra no replay do BimEdit e re-registra o js/infops.js no fim da fila (op malformada é descartada no sanear; a bem formada é preservada).
 * Teste: node tools/test-infcont.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function MU() { return dep("InfContMuro", "./infcontmuro.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r3(v) { return Math.round(v * 1e3) / 1e3; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function nn(v, f) { var n = num(v, null); return n == null ? null : f(n); }
  var LIMITE = 128 * 1024, OPS = ["infContencao", "infContencaoApagar"];
  function ehCont(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }

  /* ---------- as ops ---------- */
  function flat(v, max) { var o = [], L = arr(v), i; for (i = 0; i + 1 < L.length && o.length < max; i += 2) { var x = num(L[i], NaN), y = num(L[i + 1], NaN); if (fin(x) && fin(y)) o.push(r3(x), r3(y)); } return o; }
  function opContencao(def) {
    def = def || {}; if (def.id == null) return null;
    var p0 = arr(def.p0), p1 = arr(def.p1), x0 = num(p0[0], NaN), z0 = num(p0[1], NaN), x1 = num(p1[0], NaN), z1 = num(p1[1], NaN);
    if (![x0, z0, x1, z1].every(fin)) return null;
    var o = { op: "infContencao", id: String(def.id), p0: [r3(x0), r3(z0)], p1: [r3(x1), r3(z1)] };
    if (txt(def.nome)) o.nome = txt(def.nome).slice(0, 80);
    ["eixoId"].forEach(function (k) { if (def[k] != null && def[k] !== "") o[k] = String(def[k]).slice(0, 120); });
    var est = num(def.estaca, NaN); if (fin(est)) o.estaca = r3(est);
    o.perfilExist = flat(def.perfilExist, 1200); o.perfilProj = flat(def.perfilProj, 1200);
    o.camadas = arr(def.camadas).slice(0, 20).map(function (c) { return { nome: txt(c && c.nome).slice(0, 60), topo: nn(c && c.topo, r3), gamma: nn(c && c.gamma, r3), gsat: nn(c && c.gsat, r3), c: nn(c && c.c, r3), phi: nn(c && c.phi, r3) }; });
    var ag = def.agua || {}; o.agua = { modo: ag.modo === "piezo" ? "piezo" : (ag.modo === "ru" ? "ru" : "nenhum") }; if (o.agua.modo === "ru") o.agua.ru = nn(ag.ru, r4); if (o.agua.modo === "piezo") o.agua.pts = flat(ag.pts, 400);
    o.sobrecarga = arr(def.sobrecarga).slice(0, 4).map(function (s) { return { q: num(s && s.q, 0), x0: num(s && s.x0, NaN), x1: num(s && s.x1, NaN) }; }).filter(function (s) { return s.q > 0 && fin(s.x0) && fin(s.x1) && s.x1 > s.x0; }).map(function (s) { return { q: r3(s.q), x0: r3(s.x0), x1: r3(s.x1) }; });
    var fu = num(def.fundo, NaN); if (fin(fu)) o.fundo = r3(fu);
    o.metodo = def.metodo === "fellenius" ? "fellenius" : "bishop";
    var cp = num(def.comprimento, NaN); if (fin(cp) && cp > 0) o.comprimento = r3(Math.min(cp, 5000));
    if (def.premissas && typeof def.premissas === "object") { var pr = def.premissas, p = {};
      ["fsTalude", "fsTomb", "fsDesliz", "fsGlobal", "gammaConcreto", "gammaGabiao", "deltaBase", "adesaoBase", "sigAdm", "delta", "circuloMin"].forEach(function (k) { var v = num(pr[k], NaN); if (fin(v)) p[k] = r4(v); });
      if (txt(pr.fonteFS)) p.fonteFS = txt(pr.fonteFS).slice(0, 200); if (pr.teoria === "coulomb") p.teoria = "coulomb"; if (pr.trinca === "nao" || pr.trinca === "agua") p.trinca = pr.trinca; o.premissas = p; }
    if (def.muro && typeof def.muro === "object") { var mu = def.muro, m = { tipo: ["gravidade", "flexao", "gabiao"].indexOf(mu.tipo) >= 0 ? mu.tipo : "gravidade" };
      ["xPe", "cotaBase", "H", "B", "tc", "ar", "bp", "tb", "ts", "tsb", "D", "beta", "q", "passivoFator"].forEach(function (k) { var v = num(mu[k], NaN); if (fin(v)) m[k] = r3(v); });
      m.sentido = num(mu.sentido, 1) < 0 ? -1 : 1; if (mu.passivo === true) m.passivo = true; if (mu.passivoNoTombamento === true) m.passivoNoTombamento = true; if (mu.desprezarCoesao === true) m.desprezarCoesao = true; if (mu.alinhar === "frente") m.alinhar = "frente";
      m.degraus = arr(mu.degraus).slice(0, 12).map(function (d) { return { w: num(d && d.w, NaN), h: num(d && d.h, NaN) }; }).filter(function (d) { return fin(d.w) && fin(d.h) && d.w > 0 && d.h > 0; }).map(function (d) { return { w: r3(d.w), h: r3(d.h) }; });
      o.muro = m; }
    if (def.precos && typeof def.precos === "object") { var pc = {}; ["corte", "aterro", "concreto", "gabiao"].forEach(function (k) { var v = num(def.precos[k], NaN); if (fin(v) && v >= 0) pc[k] = r3(v); }); o.precos = pc; }
    if (txt(def.sondagemFuro)) o.sondagemFuro = txt(def.sondagemFuro).slice(0, 80);
    return o;
  }
  function opApagar(id) { return { op: "infContencaoApagar", id: "ap" + String(id) + "-" + Date.now().toString(36), alvo: String(id) }; }
  function valida(o) {
    if (!ehCont(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || o.id == null) return false;
    if (o.op === "infContencaoApagar") return o.alvo != null;
    if (!Array.isArray(o.p0) || !Array.isArray(o.p1) || ![o.p0[0], o.p0[1], o.p1[0], o.p1[1]].every(fin) || Math.abs(o.p0[0]) > 1e6 || Math.abs(o.p0[1]) > 1e6 || Math.abs(o.p1[0]) > 1e6 || Math.abs(o.p1[1]) > 1e6) return false;
    if (!Array.isArray(o.perfilExist) || o.perfilExist.length % 2 || o.perfilExist.length > 1200 || o.perfilExist.some(function (v) { return !fin(v); })) return false;
    if (o.perfilProj != null && (!Array.isArray(o.perfilProj) || o.perfilProj.length % 2 || o.perfilProj.length > 1200)) return false;
    if (o.camadas != null && (!Array.isArray(o.camadas) || o.camadas.length > 20)) return false;
    if (o.nome != null && (typeof o.nome !== "string" || o.nome.length > 80)) return false;
    if (o.muro != null && ["gravidade", "flexao", "gabiao"].indexOf(o.muro.tipo) < 0) return false;
    return true;
  }
  function ultimas(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infContencao" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infContencaoApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (q) { return q !== String(o.alvo); }); }
    });
    var v = {}; return ordem.filter(function (q) { if (v[q] || !M[q]) return false; v[q] = 1; return true; }).map(function (q) { return M[q]; });
  }

  /* ---------- perfil do terreno ao longo da linha ---------- */
  function secaoDe(op) {
    var dx = op.p1[0] - op.p0[0], dz = op.p1[1] - op.p0[1], L = Math.sqrt(dx * dx + dz * dz) || 1;
    return { L: L, ux: dx / L, uz: dz / L, nx: -dz / L, nz: dx / L, p0: op.p0, p1: op.p1 };
  }
  /* cotaFn(x, z) -> cota|null ; devolve [X, Y, …] achatado (pontos sem cota são pulados) */
  function perfilDoTerreno(cotaFn, p0, p1, passo) {
    var dx = p1[0] - p0[0], dz = p1[1] - p0[1], L = Math.sqrt(dx * dx + dz * dz), n = Math.max(2, Math.min(600, Math.ceil(L / (passo || 1)))), out = [], i;
    if (!(L > 0)) return out;
    for (i = 0; i <= n; i++) { var s = L * i / n, y = cotaFn(p0[0] + dx * i / n, p0[1] + dz * i / n); if (y != null && isFinite(y)) out.push(r3(s), r3(y)); }
    return out;
  }
  /* áreas entre dois perfis (m²/m): onde B < A (corte de A para B) e B > A (aterro). Perfis achatados, X crescente. */
  function areasEntre(A, B) {
    var Es = ES(), PA = Es.perfilDe(A), PB = Es.perfilDe(B); if (PA.n < 2 || PB.n < 2) return { corte: 0, aterro: 0 };
    var xs = PA.X.concat(PB.X).sort(function (a, b) { return a - b; }), x0 = Math.max(PA.xmin, PB.xmin), x1 = Math.min(PA.xmax, PB.xmax), i, corte = 0, aterro = 0, L = [];
    xs.forEach(function (x) { if (x >= x0 - 1e-9 && x <= x1 + 1e-9 && (!L.length || x - L[L.length - 1] > 1e-9)) L.push(x); });
    for (i = 0; i + 1 < L.length; i++) {
      var a0 = Es.yEm(PA, L[i]), a1 = Es.yEm(PA, L[i + 1]), b0 = Es.yEm(PB, L[i]), b1 = Es.yEm(PB, L[i + 1]), d0 = a0 - b0, d1 = a1 - b1, w = L[i + 1] - L[i];
      if (d0 * d1 >= 0) { var ar = (Math.abs(d0) + Math.abs(d1)) / 2 * w; if (d0 + d1 > 0) corte += ar; else aterro += ar; }
      else { var t = Math.abs(d0) / (Math.abs(d0) + Math.abs(d1)), a1_ = Math.abs(d0) * t * w / 2, a2_ = Math.abs(d1) * (1 - t) * w / 2; if (d0 > 0) { corte += a1_; aterro += a2_; } else { aterro += a1_; corte += a2_; } }
    }
    return { corte: corte, aterro: aterro };
  }

  /* ---------- modelo de análise a partir da op ---------- */
  function perfilAnalise(op) { return arr(op.perfilProj).length >= 4 ? op.perfilProj : op.perfilExist; }
  /* o muro da op como BLOCOS RÍGIDOS do modelo de estabilidade (o círculo não os atravessa): só com a geometria completa, a posição do pé e o peso específico informado; sem isso, não entra (nada é assumido) */
  function blocosDe(op) {
    if (!op.muro) return []; var m = muroEfetivo(op), Mu = MU(); if (!Mu || !fin(num(m.gamma, NaN)) || !fin(num(op.muro.xPe, NaN)) || !fin(num(op.muro.cotaBase, NaN))) return [];
    var G = Mu.geometria(m, op.muro.beta || 0); if (!G.ok) return []; var x0 = num(op.muro.xPe, 0), cb = num(op.muro.cotaBase, 0), sg = op.muro.sentido < 0 ? -1 : 1;
    return G.partes.filter(function (p) { return p.tipo === "muro"; }).map(function (p) { return { poly: p.poly.map(function (q) { return [x0 + sg * q[0], cb + q[1]]; }), gamma: num(m.gamma, null) }; });
  }
  /* o perfil do modelo COM o muro: o terreno da frente (no lado de fora do muro), o contorno do muro (frente em degraus, topo) e o terreno de trás; os pontos do terreno que caem DENTRO da pegada do muro saem
     (o muro ocupa o lugar). Sem muro verificável, devolve o perfil como veio. */
  function perfilComMuro(op, flat) {
    var Mu = MU(), Es = ES(); if (!op.muro || !Mu) return flat; var m = muroEfetivo(op); if (!fin(num(op.muro.xPe, NaN)) || !fin(num(op.muro.cotaBase, NaN))) return flat;
    var G = Mu.geometria(m, op.muro.beta || 0); if (!G.ok || !arr(G.contorno).length) return flat;
    var x0 = num(op.muro.xPe, 0), cb = num(op.muro.cotaBase, 0), sg = op.muro.sentido < 0 ? -1 : 1, P = Es.perfilDe(flat), ct = G.contorno.map(function (q) { return [x0 + sg * q[0], cb + q[1]]; }), xs = ct.map(function (q) { return q[0]; }), lo = Math.min.apply(null, xs), hi = Math.max.apply(null, xs), i, L = [], Rr = [], out = [];
    for (i = 0; i < P.n; i++) { if (P.X[i] < lo - 1e-9) L.push([P.X[i], P.Y[i]]); else if (P.X[i] > hi + 1e-9) Rr.push([P.X[i], P.Y[i]]); }
    var mid = sg > 0 ? ct : ct.slice().reverse();
    L.concat(mid, Rr).forEach(function (q) { out.push(q[0], q[1]); }); return out;
  }
  /* trinca de tração no topo: AUTOMÁTICA, salvo quando o projetista a desliga. ⚠ sem ela, um corte vertical em solo coesivo dava FS até uns 30% MAIOR que o real, e nada
     avisava (27/12/2026). Por isso seção salva antes desta escolha existir (sem a chave) também passa a ter a trinca. */
  function trincaDe(p) { return p && p.trinca === "nao" ? null : "auto"; }
  function modeloDe(op, perfilFlat) {
    var Es = ES(), bl = blocosDe(op), pf = perfilFlat || perfilAnalise(op); if (bl.length) pf = perfilComMuro(op, pf);
    return Es.modelo({ perfil: pf, camadas: op.camadas, agua: op.agua, sobrecarga: op.sobrecarga, fundo: op.fundo, blocos: bl, tamanhoMinCirculo: op.premissas && op.premissas.circuloMin, trinca: trincaDe(op.premissas), trincaAgua: !!(op.premissas && op.premissas.trinca === "agua") });
  }
  /* análise completa da seção (os dois métodos); o método de DESTAQUE é o da op. fsMin = premissa do projetista (op.premissas.fsTalude) */
  function analisar(op, opts) {
    var Es = ES(), M = modeloDe(op, opts && opts.perfil); opts = opts || {};
    var out = { ok: false, M: M, pendencias: M.pendencias.slice(), avisos: [], metodo: op.metodo || "bishop" };
    if (M.pendencias.length) return out;
    out.bishop = Es.buscar(M, "bishop", opts.busca); out.fellenius = Es.buscar(M, "fellenius", opts.busca);
    var r = out[out.metodo]; out.ok = !!(r && r.ok);
    if (!out.ok) { out.pendencias.push((r && r.motivo) || "análise sem resultado"); return out; }
    out.FS = r.FS; var prm = op.premissas || {}; out.fsMin = op.muro && fin(prm.fsGlobal) ? prm.fsGlobal : (fin(prm.fsTalude) ? prm.fsTalude : null); out.criterio = op.muro && fin(prm.fsGlobal) ? "global (com muro)" : "talude";
    out.status = out.fsMin == null ? "pendente" : (r.FS >= out.fsMin ? "atende" : "abaixo");
    if (out.fsMin == null) out.pendencias.push("pendente: FS mínimo exigido (premissa do projetista, com a fonte; a NBR 11682 não está na biblioteca).");
    /* o efeito da trinca é dito com número: o FS com ela e sem ela (só na análise completa; a busca rápida das sugestões não precisa) */
    out.trinca = r.trinca || null;
    if (prm.trinca === "nao") out.avisos.push("Trinca de tração DESLIGADA pelo projetista: em solo coesivo e corte íngreme o FS sai maior que o real.");
    else if (r.trinca && !opts.busca) {
      var M0 = modeloDe(op, opts.perfil); M0.trinca = 0; var r0 = Es.buscar(M0, out.metodo); out.fsSemTrinca = r0.ok ? r0.FS : null;
      out.avisos.push("Trinca de tração de " + r.trinca.z.toFixed(2).replace(".", ",") + " m no topo" + (prm.trinca === "agua" ? ", cheia d'água" : ", seca") + ": FS " + r.FS.toFixed(3).replace(".", ",") + (r0.ok ? " (sem a trinca seria " + r0.FS.toFixed(3).replace(".", ",") + ")" : "") + "." + (prm.trinca === "agua" ? "" : " Se a trinca puder encher na chuva, analise também com ela cheia d'água."));
    }
    ["bishop", "fellenius"].forEach(function (k) { if (out[k] && out[k].ok) out.avisos = out.avisos.concat(out[k].avisos.map(function (a) { return k + ": " + a; })); });
    return out;
  }


  /* ---------- a JANELA DE VISTA do desenho (canvas da tela e prancha): só a região que interessa — talude, círculo crítico e muro — com margem; o resto do perfil sai do desenho */
  function recorte(flat, x0, x1) {
    var Es = ES(), P = Es.perfilDe(flat), out = [], i; if (P.n < 2) return out;
    var a = Math.max(x0, P.xmin), b = Math.min(x1, P.xmax); if (b <= a) return out;
    out.push(a, Es.yEm(P, a));
    for (i = 0; i < P.n; i++) if (P.X[i] > a + 1e-9 && P.X[i] < b - 1e-9) out.push(P.X[i], P.Y[i]);
    out.push(b, Es.yEm(P, b)); return out;
  }
  function janelaVista(op, an, el) {
    var Es = ES(), Sg = global.InfContSug || (typeof require === "function" ? (function () { try { return require("./infcontsug.js"); } catch (e) { return null; } })() : null);
    var P = Es.perfilDe(perfilAnalise(op)), Pe = Es.perfilDe(op.perfilExist), xs = [], ys = [], dom0 = Math.min(P.n ? P.xmin : Infinity, Pe.n ? Pe.xmin : Infinity), dom1 = Math.max(P.n ? P.xmax : -Infinity, Pe.n ? Pe.xmax : -Infinity);
    if (!fin(dom0) || !fin(dom1)) return null;
    [perfilAnalise(op), op.perfilExist].forEach(function (f) { var T = Sg && Sg.taludePrincipal && arr(f).length >= 4 ? Sg.taludePrincipal(f) : null; if (T) { xs.push(T.crista[0], T.pe[0]); ys.push(T.crista[1], T.pe[1]); } });
    var met = op.metodo === "fellenius" ? "fellenius" : "bishop", r = an && an.ok ? an[met] : null;
    if (r && r.ok && r.circulo) { xs.push(r.xa, r.xb); ys.push(r.circulo.yLow); }
    if (el && el._g) arr(el._g.partes).forEach(function (p) { p.poly.forEach(function (q) { xs.push(q[0]); ys.push(q[1]); }); });
    if (!xs.length) { var yy = P.Y.concat(Pe.Y); return { x0: dom0, x1: dom1, y0: Math.min.apply(null, yy), y1: Math.max.apply(null, yy), recortado: false }; }
    var xa = Math.min.apply(null, xs), xb = Math.max.apply(null, xs), w = Math.max(xb - xa, 6), mg = 0.3 * w + 2, X0 = Math.max(dom0, xa - mg), X1 = Math.min(dom1, xb + mg);
    var tt = []; [P, Pe].forEach(function (Q) { if (Q.n > 1) { tt.push(Es.yEm(Q, Math.max(Q.xmin, X0)), Es.yEm(Q, Math.min(Q.xmax, X1))); Q.X.forEach(function (x, i) { if (x >= X0 && x <= X1) tt.push(Q.Y[i]); }); } });
    var ymax0 = Math.max.apply(null, tt.concat(ys)), ymin0 = Math.min.apply(null, ys.concat(tt)), h = Math.max(ymax0 - ymin0, 1);
    return { x0: X0, x1: X1, y0: ymin0 - 0.15 * h, y1: ymax0 + 0.15 * h, recortado: X0 > dom0 + 1e-9 || X1 < dom1 - 1e-9 };
  }

  /* ---------- a peça resolvida (o que o replay entrega ao estado) ---------- */
  function contexto(op) {
    var p = op.premissas || {}, m = op.muro || {}, ctx = { cotaBase: m.cotaBase, camadas: op.camadas, beta: m.beta || 0, q: m.q || 0, nivelAgua: op.agua && op.agua.modo === "piezo" ? yPiezoEm(op, m) : null, X0: m.xPe || 0, fundoGlobal: op.fundo, trinca: p.trinca };
    return ctx;
  }
  function yPiezoEm(op, m) { var Es = ES(), P = Es.perfilDe(op.agua.pts); return P.n ? Es.yEm(P, num(m.xPe, 0), true) : null; }
  function muroEfetivo(op) { var m = op.muro, p = op.premissas || {}; if (!m) return null; var o = {}, k; for (k in m) o[k] = m[k]; o.gamma = m.tipo === "gabiao" ? p.gammaGabiao : p.gammaConcreto; o.deltaBase = p.deltaBase; o.adesaoBase = p.adesaoBase; o.sigAdm = p.sigAdm; o.fsTomb = p.fsTomb; o.fsDesliz = p.fsDesliz; o.fsGlobal = p.fsGlobal; o.delta = p.delta; o.teoria = p.teoria; return o; }
  function resolver(op) {
    var S = secaoDe(op), el = { tipo: "contencao", id: String(op.id), nome: txt(op.nome) || "Contenção", ok: true, op: op, avisos: [], pendencias: [] };
    var flatP = perfilAnalise(op), P = ES().perfilDe(flatP); if (P.n < 2) { el.pendencias.push("pendente: perfil do terreno da seção."); }
    var comp = op.comprimento || null, q = { corteM2: 0, aterroM2: 0 }; if (arr(op.perfilProj).length >= 4) { var ar = areasEntre(op.perfilExist, op.perfilProj); q.corteM2 = ar.corte; q.aterroM2 = ar.aterro; }
    el.quantitativos = { corteM2: r3(q.corteM2), aterroM2: r3(q.aterroM2), comprimento: comp, corte: comp ? r3(q.corteM2 * comp) : null, aterro: comp ? r3(q.aterroM2 * comp) : null };
    var g = { S: S, p0: op.p0, X: S.L, perfilExist: op.perfilExist, perfilProj: arr(op.perfilProj).length >= 4 ? op.perfilProj : null, partes: [], comprimento: comp };
    if (op.muro) {
      var m = muroEfetivo(op), G = MU().geometria(m, op.muro.beta || 0);
      if (!G.ok) { el.pendencias = el.pendencias.concat(G.pendencias); }
      else {
        var cb = num(m.cotaBase, NaN), x0 = num(m.xPe, NaN), sg = m.sentido < 0 ? -1 : 1;
        if (!fin(cb) || !fin(x0)) el.pendencias.push("pendente: posição do pé do muro (X) e cota da base.");
        else {
          g.partes = G.partes.filter(function (p) { return p.tipo === "muro"; }).map(function (p) { return { tipo: p.tipo, poly: p.poly.map(function (c) { return [x0 + sg * c[0], cb + c[1]]; }) }; });
          var area = G.area, extra = null;
          el.quantitativos.muro = { tipo: m.tipo, area: r3(area), H: G.H, B: G.B, concretoM3m: m.tipo === "gabiao" ? 0 : r3(area), gabiaoM3m: m.tipo === "gabiao" ? r3(area) : 0, formaM2m: m.tipo === "gabiao" ? 0 : r3(G.forma) };
          if (comp) { el.quantitativos.muro.concreto = r3(el.quantitativos.muro.concretoM3m * comp); el.quantitativos.muro.gabiao = r3(el.quantitativos.muro.gabiaoM3m * comp); el.quantitativos.muro.forma = r3(el.quantitativos.muro.formaM2m * comp); }
          g.muro = { xPe: x0, cotaBase: cb, sentido: sg, tipo: m.tipo, B: G.B, H: G.H };
        }
      }
    }
    if (!comp) el.avisos.push("Comprimento do trecho não informado: quantitativos só por metro e o 3D usa 10 m de largura de desenho.");
    Object.defineProperty(el, "_g", { value: g, enumerable: false, writable: true, configurable: true }); el.ok = el.pendencias.length === 0; return el;   /* _g fica fora do JSON do estado */
  }
  function resolverTodas(ops) { return ultimas(ops).map(function (op) { var r; try { r = resolver(op); } catch (e) { r = { tipo: "contencao", id: String(op.id), nome: txt(op.nome) || "Contenção", ok: false, avisos: ["Falha ao resolver a contenção: " + (e && e.message ? e.message : e)], pendencias: [] }; } r.op = op; return r; }); }

  /* planilha de quantitativos (códigos SINAPI SEMPRE pendentes) */
  function linhas(el) {
    var q = el.quantitativos || {}, L = [], m = q.muro, c = q.comprimento;
    function add(item, un, qtd) { if (qtd != null && qtd > 0) L.push({ item: item, unidade: un, quantidade: r3(qtd), codigoSinapi: "", status: "pendente" }); }
    add("Escavação / corte do terreno", "m³", q.corte != null ? q.corte : q.corteM2); add("Aterro / reaterro", "m³", q.aterro != null ? q.aterro : q.aterroM2);
    if (m) { add(m.tipo === "gabiao" ? "Muro de gabião" : "Concreto do muro (" + (m.tipo === "flexao" ? "flexão" : "ciclópico") + ")", "m³", c ? (m.gabiao || m.concreto) : (m.gabiaoM3m || m.concretoM3m)); add("Fôrma do muro", "m²", c ? m.forma : m.formaM2m); }
    return L;
  }

  var Ext = {
    nome: "infContencao", valida: valida,
    aplicar: function (o, ctx) { if (!ehCont(o) || o.id == null || valida(o) !== true) return false; if (ctx) (ctx.__contOps = ctx.__contOps || []).push(o); return true; },
    fim: function (ctx, saida) { if (!ctx || !saida || !ctx.__contOps || !ctx.__contOps.length) return; try { saida.contencoes = resolverTodas(ctx.__contOps); } catch (e) { saida.contencoes = []; } }
  };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (!BE || !BE.estender) return false;
    BE.estender(Ext);
    var IO = global.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (e) { return null; } })() : null);
    if (IO && IO.registrar) IO.registrar();
    return true;
  }
  registrar();

  var InfCont = { VERSAO: 1, OPS: OPS, ehCont: ehCont, opContencao: opContencao, opApagar: opApagar, valida: valida, ultimas: ultimas, secaoDe: secaoDe, perfilDoTerreno: perfilDoTerreno, areasEntre: areasEntre, perfilAnalise: perfilAnalise, perfilComMuro: perfilComMuro, janelaVista: janelaVista, recorte: recorte,
    modeloDe: modeloDe, trincaDe: trincaDe, analisar: analisar, contexto: contexto, muroEfetivo: muroEfetivo, resolver: resolver, resolverTodas: resolverTodas, linhas: linhas, registrar: registrar, LIMITE: LIMITE };
  global.InfCont = InfCont;
  if (typeof module !== "undefined" && module.exports) module.exports = InfCont;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
