/* =====================================================================
 * contmuro.js — MUROS DE CONTENÇÃO no padrão NATIV (NativCalc). Motor PURO (ES5, Node-testável), sem tela.
 *   ContMuro.calcular(e) → resultado NativCalc (verificações, armadura do muro de flexão, ruptura global)
 *   ContMuro.cena(res) → cena do Nativ3D · ContMuro.figuras(res) → [{titulo, svg}] · ContMuro.entradaDaOp(op) → e
 *
 * ⚠ A CONTA DE ESTABILIDADE E O EMPUXO SÃO DO js/infcontmuro.js e js/infcontempuxo.js (os mesmos da janela
 *   "Contenções e taludes"): aqui só se monta a entrada, se apresenta o resultado e se dimensiona o concreto.
 *   A mesma parede tem de dar o mesmo número nas duas janelas (tools/test-contmuro.js trava isso).
 *
 * e: { tipo, H, B, tc, ar, bp, tb, ts, tsb, degraus:[{w,h}], alinhar, D, gamma, deltaBase, adesaoBase, sigAdm,
 *      passivo, passivoFator, passivoNoTombamento, desprezarCoesao, fsTomb, fsDesliz, fsGlobal, fonteFS, teoria, delta,
 *      beta, q, na (altura da água acima da base ou null), camadas:[{nome, topo (altura acima da base), gamma, gsat, c, phi}],
 *      fundo (profundidade da busca global abaixo da base), comprimento (m), fck, cob (cm) }
 *   Alturas em METROS acima da BASE do muro; x do pé (frente) para o aterro.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function MU() { return dep("InfContMuro", "./infcontmuro.js"); }
  function EM() { return dep("InfContEmpuxo", "./infcontempuxo.js"); }
  function CV() { return dep("ConcViga", "./concviga.js"); }
  function CL() { return dep("ConcLaje", "./conclaje.js"); }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function IC() { return dep("InfCont", "./infcont.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r3(v) { return Math.round(v * 1e3) / 1e3; }
  function rad(g) { return g * Math.PI / 180; }
  var GW = 9.81, GF = 1.4, FYD = 500 / 1.15;
  var NOME = { gravidade: "Muro de gravidade", flexao: "Muro de flexão", gabiao: "Muro de gabião" };
  var BITOLAS = [8, 10, 12.5, 16, 20, 25];
  /* FS infinito (nada empurra) não é "sem dado": sai como 999 para a comparação continuar valendo */
  function teto(fs) { return fs > 999 || fs === Infinity ? 999 : fs; }
  function semPrefixo(t) { return String(t).replace(/^pendente:\s*/i, "").replace(/^./, function (c) { return c.toUpperCase(); }); }

  /* ------------------------------------------------------------ entrada → motor de estabilidade */
  function muroDe(e) {
    var m = { tipo: e.tipo, H: e.H, B: e.B, tc: e.tc, ar: e.ar, bp: e.bp, tb: e.tb, ts: e.ts, tsb: e.tsb, degraus: e.degraus, alinhar: e.alinhar, D: e.D,
      gamma: e.gamma, deltaBase: e.deltaBase, adesaoBase: e.adesaoBase, sigAdm: e.sigAdm, passivo: e.passivo === true, passivoFator: e.passivoFator,
      passivoNoTombamento: e.passivoNoTombamento === true, desprezarCoesao: e.desprezarCoesao === true, fsTomb: e.fsTomb, fsDesliz: e.fsDesliz, fsGlobal: e.fsGlobal, teoria: e.teoria, delta: e.delta };
    return m;
  }
  function ctxDe(e) {
    return { cotaBase: 0, camadas: e.camadas, beta: e.beta || 0, q: e.q || 0, nivelAgua: e.na == null || e.na === "" ? null : num(e.na, null), X0: 0,
      trinca: e.trinca, fundoGlobal: fin(num(e.fundo, NaN)) ? -num(e.fundo, 0) : null };
  }
  /* a op "infContencao" do modelo vira a entrada desta janela (alturas relativas à base do muro) */
  function entradaDaOp(op) {
    var C = IC(); if (!C || !op || !op.muro) return null;
    var m = C.muroEfetivo(op), cx = C.contexto(op), cb = num(m.cotaBase, NaN);
    if (!fin(cb)) return null;
    var rel = function (y) { return y == null ? null : Math.round((y - cb) * 1e6) / 1e6; };
    var e = {}, k; for (k in muroDe(m)) e[k] = muroDe(m)[k];
    e.beta = num(m.beta, 0); e.q = num(m.q, 0); e.na = cx.nivelAgua == null ? null : rel(cx.nivelAgua);
    e.camadas = arr(op.camadas).map(function (c) { return { nome: c.nome, topo: rel(c.topo), gamma: c.gamma, gsat: c.gsat, c: c.c, phi: c.phi }; });
    e.fundo = fin(num(op.fundo, NaN)) ? Math.round((cb - num(op.fundo, 0)) * 1e6) / 1e6 : null;
    e.comprimento = num(op.comprimento, null); e.fonteFS = (op.premissas && op.premissas.fonteFS) || ""; e.trinca = (op.premissas && op.premissas.trinca) || "";
    return e;
  }

  /* ------------------------------------------------------------ concreto do muro de flexão (faixa de 1 m) */
  function area(phi) { return Math.PI * phi * phi / 400; }
  /* bitola e espaçamento: a menor bitola que dá s ≥ 8 cm, com s ≤ min(20 cm, 2h) — a mesma regra de laje (NBR 6118 20.1) */
  function escolher(As, hCm) {
    var smax = Math.min(20, 2 * hCm), i, phi, s;
    for (i = 0; i < BITOLAS.length; i++) {
      phi = BITOLAS[i]; if (phi > hCm * 10 / 8 + 1e-9) continue;
      s = Math.floor(Math.min(100 * area(phi) / Math.max(As, 1e-9), smax) * 2 + 1e-9) / 2;
      if (s >= 8) return { ok: true, phi: phi, s: s, As: 100 * area(phi) / s };
    }
    return { ok: false, motivo: "As = " + fmt(As, 2) + " cm²/m não cabe (Ø ≤ h/8 e espaçamento ≥ 8 cm): aumente a espessura" };
  }
  /* peça em faixa de 1 m: M (kN·m/m) e V (kN/m) característicos; devolve armadura e cortante sem estribo */
  function peca(mat, nome, M, V, hCm, cob) {
    var d = hCm - cob - 0.8, P = { nome: nome, M: M, V: V, h: hCm, d: d };
    if (!(d > 3)) { P.ok = false; P.motivo = "espessura menor que o cobrimento"; return P; }
    var f = CV().flexao({ bw: 100, h: hCm, d: d, dl: cob + 0.8 }, GF * Math.max(0, M) * 100, mat);
    var mn = CV().asMin({ bw: 100, h: hCm, d: 0.8 * hCm, dl: cob + 0.8 }, mat, { mesaComprimida: false }).As;
    if (!f.ok) { P.ok = false; P.motivo = f.motivo; return P; }
    P.xd = f.xd; P.AsCalc = f.As; P.AsMin = mn; P.dupla = f.dupla; P.As = Math.max(f.As, mn);
    var b = escolher(P.As, hCm);
    if (!b.ok) { P.ok = false; P.motivo = b.motivo; return P; }
    P.barra = b; P.cort = CL().cortante(Math.abs(V), GF, 1, b.As, d, mat, {}); P.ok = true;
    return P;
  }
  function distribuicao(AsPrincipal, hCm) { return Math.max(0.2 * AsPrincipal, 0.9, 0.00075 * 100 * hCm); }
  function escolherDist(As, hCm) {
    var smax = Math.min(25, 3 * hCm), bit = [6.3, 8, 10, 12.5], i, s;
    for (i = 0; i < bit.length; i++) { s = Math.floor(Math.min(100 * area(bit[i]) / As, smax) * 2 + 1e-9) / 2; if (s >= 8) return { phi: bit[i], s: s, As: 100 * area(bit[i]) / s }; }
    return { phi: 12.5, s: 8, As: 100 * area(12.5) / 8 };
  }
  /* γ do solo na altura y (acima da base), saturado abaixo do nível d'água — para o peso sobre o talão */
  function gammaEm(cam, y, na) {
    var cs = arr(cam).slice().sort(function (a, b) { return num(b.topo, Infinity) - num(a.topo, Infinity); }), i, c = cs[0];
    for (i = cs.length - 1; i > 0; i--) if (y <= num(cs[i].topo, Infinity) + 1e-12) { c = cs[i]; break; }
    return na != null && y < na && fin(num(c.gsat, NaN)) ? num(c.gsat, 0) : num(c.gamma, 0);
  }
  function armadura(e, ver, ctx, g) {
    var mat = CV().material(num(e.fck, 25), 500), cob = num(e.cob, 4), out = { ok: false, pecas: [], pendencias: [] };
    if (!mat.ok) { out.pendencias.push(mat.motivo); return out; }
    var H = num(e.H, 0), B = g.B, tb = num(e.tb, 0), tsb = num(e.tsb, 0), bp = num(e.bp, 0), xs = bp + tsb, beta = ctx.beta || 0, na = ctx.nivelAgua, gC = num(e.gamma, 25), q = ctx.q || 0;
    /* fuste: empuxo ativo sobre a face de trás, do topo até o topo da sapata */
    var ef = EM().calcular({ teoria: "rankine", modo: "ativo", cotaTopo: H, cotaBase: tb, camadas: ctx.camadas, nivelAgua: na, q: q, beta: beta, desprezarCoesao: e.desprezarCoesao === true });
    if (!ef.ok) { out.pendencias = ef.pendencias; return out; }
    var fuste = peca(mat, "Fuste (face do aterro)", ef.momento, ef.Eh + ef.Ew, tsb * 100, cob);
    /* sapata: pressão do solo (efetiva) + subpressão, a mesma distribuição da verificação de estabilidade */
    var base = ver.base;
    if (!base.resultanteDentro || !fin(base.sigMax)) { out.pendencias.push("A resultante sai da base: acerte a geometria antes de armar a sapata."); out.fuste = fuste; out.pecas = [fuste]; return out; }
    var hPe = na != null ? Math.max(0, Math.min(na, num(e.D, 0))) : 0, hCal = na != null ? Math.max(0, na) : 0;
    function sig(x) {
      if (base.nucleo) return base.sigPe + (base.sigCalcanhar - base.sigPe) * x / B;
      if (base.e > 0) { var a = 3 * base.x; return x < a ? base.sigPe * (1 - x / a) : 0; }
      var b = 3 * (B - base.x); return B - x < b ? base.sigCalcanhar * (1 - (B - x) / b) : 0;
    }
    function sub(x) { return GW * (hPe + (hCal - hPe) * x / B); }
    function pesoSobre(x) {
      var top = H + Math.max(0, x - xs) * Math.tan(rad(beta)), n = 40, dy = (top - tb) / n, s = 0, i;
      for (i = 0; i < n; i++) s += gammaEm(ctx.camadas, tb + (i + 0.5) * dy, na) * dy;
      return s;
    }
    function integra(x0, x1, face, p) { var n = 80, M = 0, V = 0, i, dx = (x1 - x0) / n; if (!(dx > 0)) return { M: 0, V: 0 }; for (i = 0; i < n; i++) { var x = x0 + (i + 0.5) * dx, f = p(x) * dx; V += f; M += f * Math.abs(x - face); } return { M: M, V: V }; }
    var pe = integra(0, bp, bp, function (x) { return sig(x) + sub(x) - gC * tb; });                    /* positivo: empurra para cima */
    var ca = integra(xs, B, xs, function (x) { return pesoSobre(x) + q + gC * tb - sig(x) - sub(x); }); /* positivo: pesa para baixo */
    if (ver.empuxo && ver.empuxo.Ev > 0 && B - xs > 1e-9) { ca.M += ver.empuxo.Ev * (B - xs); ca.V += ver.empuxo.Ev; }
    var baixo = peca(mat, "Sapata, armadura de baixo", Math.max(pe.M, -ca.M), Math.abs(pe.V), tb * 100, cob);
    var cima = peca(mat, "Sapata, armadura de cima", Math.max(ca.M, -pe.M), Math.abs(ca.V), tb * 100, cob);
    out.fuste = fuste; out.baixo = baixo; out.cima = cima; out.pecas = [fuste, baixo, cima]; out.ponta = pe; out.talao = ca; out.empuxoFuste = ef; out.cob = cob; out.fck = mat.fck;
    if (fuste.ok) {
      var an = CV().ancoragemNecessaria(fuste.barra.phi, mat, fuste.AsCalc, fuste.barra.As, { gancho: true });
      out.ancoragem = { lbNec: an.lbNec, disponivel: tb * 100 - cob };
    }
    out.ok = fuste.ok && baixo.ok && cima.ok;
    return out;
  }
  /* posições de aço para o comprimento L (m); sem comprimento, por metro de muro */
  function posicoes(e, A, L) {
    if (!A || !A.fuste || !A.fuste.ok || !A.baixo || !A.baixo.ok || !A.cima || !A.cima.ok) return [];
    var cob = A.cob, H = num(e.H, 0) * 100, B = num(e.B, 0) * 100, tb = num(e.tb, 0) * 100, tsb = num(e.tsb, 0) * 100, bp = num(e.bp, 0) * 100, ts = num(e.ts, 0) * 100, Lc = L * 100;
    function q(s) { return Math.floor((Lc - 2 * cob) / s + 1e-9) + 1; }
    function qt(vao, s) { return Math.floor(Math.max(0, vao) / s + 1e-9) + 1; }
    var gancho = Math.max(15, 12 * A.fuste.barra.phi / 10), list = [];
    var dF = distribuicao(A.fuste.barra.As, tsb), df = escolherDist(dF, tsb), dS = escolherDist(distribuicao(Math.max(A.baixo.barra.As, A.cima.barra.As), tb), tb);
    function P(id, elem, nome, phi, qtd, comp) { if (qtd > 0 && comp > 0) list.push({ id: id, elemento: elem, nome: nome, aco: "CA-50", phi: phi, qtd: qtd, comprimentoCm: Math.ceil(comp - 1e-9) }); }
    P("N1", "Fuste", "vertical, face do aterro (com pé dobrado na sapata)", A.fuste.barra.phi, q(A.fuste.barra.s), (H - cob) - cob + gancho);
    P("N2", "Fuste", "vertical, face da frente (construtiva)", df.phi, q(df.s), H - 2 * cob + gancho);
    P("N3", "Fuste", "horizontal, face do aterro", df.phi, qt(H - tb - 2 * cob, df.s), Lc - 2 * cob);
    P("N4", "Fuste", "horizontal, face da frente", df.phi, qt(H - tb - 2 * cob, df.s), Lc - 2 * cob);
    P("N5", "Sapata", "de baixo (ponta)", A.baixo.barra.phi, q(A.baixo.barra.s), B - 2 * cob + 2 * Math.max(0, tb - 2 * cob));
    P("N6", "Sapata", "de cima (talão)", A.cima.barra.phi, q(A.cima.barra.s), B - 2 * cob + 2 * Math.max(0, tb - 2 * cob));
    P("N7", "Sapata", "distribuição, embaixo e em cima", dS.phi, 2 * qt(B - 2 * cob, dS.s), Lc - 2 * cob);
    A.dist = { fuste: df, sapata: dS }; A.gancho = gancho; A.bp = bp; A.ts = ts;
    return list;
  }

  /* ------------------------------------------------------------ cálculo */
  function calcular(e) {
    var Nc = NC(), Mu = MU(); e = e || {};
    var m = muroDe(e), ctx = ctxDe(e), v;
    try { v = Mu.verificar(m, ctx); } catch (err) { return Nc.invalido("contmuro", "Não foi possível calcular: " + (err && err.message ? err.message : err)); }
    if (!v.ok) return Nc.invalido("contmuro", arr(v.pendencias).map(semPrefixo).join(" "));
    var B = Nc.novo("contmuro"), g = v.geometria, f = v.forcas, t = v.tombamento, d = v.deslizamento, bs = v.base, fonteFS = e.fonteFS ? String(e.fonteFS) : "FS mínimo informado pelo projetista";
    B.ver("Tombamento: FS mínimo ≤ FS calculado", t.min == null ? NaN : t.min, teto(t.FS), "", { fonte: fonteFS, obs: "Momentos no pé: resistente " + fmt(t.Mres, 1) + " e solicitante " + fmt(t.Msol, 1) + " kN·m/m" });
    B.ver("Deslizamento: FS mínimo ≤ FS calculado", d.min == null ? NaN : d.min, teto(d.FS), "", { fonte: fonteFS, obs: "Na base: resistente " + fmt(d.Hres, 1) + " e solicitante " + fmt(d.Hsol, 1) + " kN/m" });
    B.ver("Resultante dentro da base: |e| ≤ B/2", Math.abs(bs.e), g.B / 2, "m", { ressalva: !bs.nucleo, obs: bs.nucleo ? "dentro do núcleo central (|e| ≤ B/6)" : "fora do núcleo central (|e| > B/6): parte da base não encosta no solo" });
    B.ver("Tensão máxima na base ≤ σ admissível", bs.resultanteDentro ? bs.sigMax : Infinity, bs.sigAdm == null ? NaN : bs.sigAdm, "kPa", { norma: "NBR 6122", fonte: "σ admissível do laudo (dado do projetista)", obs: "pé " + fmt(bs.sigPe, 0) + " · calcanhar " + fmt(bs.sigCalcanhar, 0) + " kPa" });
    var gl = null;
    try { gl = Mu.global(m, ctx, { metodo: "bishop" }); } catch (err2) { gl = { ok: false, pendencias: [String(err2 && err2.message || err2)] }; }
    if (gl && gl.ok) B.ver("Ruptura global (Bishop): FS mínimo ≤ FS calculado", m.fsGlobal == null || m.fsGlobal === "" ? NaN : num(m.fsGlobal, NaN), teto(gl.FS), "", { fonte: fonteFS, obs: "círculo passa por fora do muro; terreno da frente plano na cota D. Trinca de tração " + dep("InfContEstab", "./infcontestab.js").textoTrinca(e.trinca, gl) });
    else B.pendencia("Ruptura global não calculada: " + (gl ? arr(gl.pendencias).map(semPrefixo).join(" ") || gl.motivo || "sem círculo válido" : "sem motor"));
    arr(v.pendencias).forEach(function (p) { B.pendencia(semPrefixo(p)); });
    arr(v.avisos).forEach(function (a) { B.aviso(a); });
    B.aviso("Sem sismo e sem sobrecarga em faixa: q é uniforme sobre todo o aterro.");

    var A = null, L = num(e.comprimento, null), porMetro = !(L > 0), Lq = porMetro ? 1 : L, tab = null, pos = [];
    if (e.tipo === "flexao") {
      A = armadura(e, v, ctx, g);
      A.pendencias.forEach(function (p) { B.pendencia(semPrefixo(p)); });
      A.pecas.forEach(function (p) {
        if (!p.ok) { B.ver(p.nome + ": seção suficiente", 1, 0, "", { norma: "NBR 6118", obs: p.motivo }); return; }
        B.ver(p.nome + ": linha neutra x/d ≤ 0,45", p.xd, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3", obs: "Md = " + fmt(GF * Math.max(0, p.M), 1) + " kN·m/m (γf = 1,4), d = " + fmt(p.d, 1) + " cm" });
        B.ver(p.nome + ": As necessária ≤ As adotada", p.As, p.barra.As, "cm²/m", { norma: "NBR 6118", item: "17.3.5.2.1", obs: "Ø " + fmt(p.barra.phi, p.barra.phi % 1 ? 1 : 0) + " c/ " + fmt(p.barra.s, p.barra.s % 1 ? 1 : 0) + " cm" });
        B.ver(p.nome + ": cortante sem estribo", p.cort.Vsd, p.cort.Vrd1, "kN/m", { norma: "NBR 6118", item: "19.4.1" });
      });
      if (A.ancoragem) B.ver("Ancoragem da armadura do fuste na sapata (com gancho)", A.ancoragem.lbNec, A.ancoragem.disponivel, "cm", { norma: "NBR 6118", item: "9.4" });
      B.aviso("Abertura de fissuras do muro não verificada: confira em ambiente agressivo.");
      pos = posicoes(e, A, Lq);
      if (pos.length) tab = CD().tabelaAco(pos);
    } else if (e.tipo === "gravidade") {
      B.aviso("Tensões internas no corpo do muro de gravidade (tração e compressão) não verificadas aqui.");
    } else {
      B.aviso("Gabião: a tela, a amarração entre caixas e o deslizamento entre camadas seguem o fabricante (não verificados aqui).");
    }

    var cam = arr(e.camadas);
    B.premissa("Tipo", NOME[e.tipo] || e.tipo, "projetista");
    B.premissa("Geometria", "H = " + fmt(g.H, 2) + " m, base B = " + fmt(g.B, 2) + " m" + (e.tipo === "flexao" ? ", sapata " + fmt(num(e.tb, 0), 2) + " m, fuste " + fmt(num(e.ts, 0), 2) + " / " + fmt(num(e.tsb, 0), 2) + " m, ponta " + fmt(num(e.bp, 0), 2) + " m" : "") + ", pé enterrado D = " + fmt(num(e.D, 0), 2) + " m", "projetista");
    B.premissa("Peso específico do muro", fmt(num(e.gamma, NaN), 1) + " kN/m³", "projetista");
    B.premissa("Base", "δ = " + fmt(num(e.deltaBase, NaN), 1) + "°, adesão " + fmt(num(e.adesaoBase, 0), 1) + " kPa", "projetista");
    B.premissa("Empuxo", (v.teoria === "coulomb" ? "Coulomb, δ = " + fmt(num(e.delta, NaN), 1) + "°" : "Rankine no plano vertical do calcanhar") + (e.desprezarCoesao ? ", coesão desprezada" : ", com a coesão das camadas"), v.empuxo.fonte);
    B.premissa("Aterro", (num(e.beta, 0) ? "talude β = " + fmt(num(e.beta, 0), 1) + "°" : "horizontal") + ", sobrecarga q = " + fmt(num(e.q, 0), 1) + " kPa, " + (ctx.nivelAgua != null ? "água a " + fmt(ctx.nivelAgua, 2) + " m acima da base (γw = 9,81)" : "sem lençol"), "projetista");
    cam.forEach(function (c, i) { B.premissa("Camada " + (i + 1) + (c.nome ? " (" + c.nome + ")" : ""), (i ? "abaixo de " + fmt(num(c.topo, NaN), 2) + " m · " : "") + "γ " + fmt(num(c.gamma, NaN), 1) + (fin(num(c.gsat, NaN)) ? " / γsat " + fmt(num(c.gsat, 0), 1) : "") + " kN/m³ · c' " + fmt(num(c.c, NaN), 1) + " kPa · φ' " + fmt(num(c.phi, NaN), 1) + "°", "sondagem / projetista"); });
    if (e.tipo === "flexao") B.premissa("Concreto e aço", "fck " + fmt(num(e.fck, 25), 0) + " MPa, CA-50, cobrimento " + fmt(num(e.cob, 4), 1) + " cm, γf = 1,4", "projetista");

    var q = { concretoM3: g.area * Lq, formaM2: g.forma * Lq, acoKg: tab ? tab.totalKg : null, porMetro: porMetro, L: Lq };
    return B.fechar({ assinatura: Nc.assinatura(e), entrada: e, detalhe: { m: m, ctx: ctx, geometria: g, ver: v, empuxo: v.empuxo, global: gl, armadura: A, posicoes: pos, tabela: tab }, quantitativos: q });
  }

  /* ------------------------------------------------------------ cena 3D (cm; x do pé para o aterro, y para cima, z no comprimento) */
  var COR_SOLO = ["#b08a5a", "#9c7450", "#8a6a4e", "#a89070", "#7d5a3c", "#b59a76", "#6e533c", "#a07c5c"];
  function topoAterro(x, xbt, H, beta) { return H + Math.max(0, x - xbt) * Math.tan(rad(beta)); }
  function cena(res) {
    var D = res.detalhe, e = res.entrada, g = D.geometria, v = D.ver, ctx = D.ctx;
    var L = Math.min(3, Math.max(1.5, num(e.comprimento, 3) || 3)), z0 = -L * 50, z1 = L * 50, H = g.H, B = g.B, beta = ctx.beta || 0;
    var cm = function (p) { return [p[0] * 100, p[1] * 100]; };
    var solidos = [];
    var gabiao = e.tipo === "gabiao";
    g.partes.forEach(function (p) {
      if (p.tipo === "muro") solidos.push(gabiao ? { tipo: "perfil", pontos: p.poly.map(cm), z0: z0, z1: z1, grupo: "concreto", cor: "#8f918c", opacidade: 1 } : { tipo: "perfil", pontos: p.poly.map(cm), z0: z0, z1: z1, grupo: "concreto" });
    });
    /* solo atrás do muro, camada por camada, cortado no meio (z ≤ 0) para a seção aparecer */
    var xFim = B + Math.max(1, 0.45 * H), xFrente = -(0.3 * H + 0.4), fundo = -Math.max(0.5, 0.2 * H);
    var cs = arr(ctx.camadas).map(function (c, i) { return { c: c, i: i, topo: i ? num(c.topo, 0) : Infinity }; }).sort(function (a, b) { return b.topo - a.topo; });
    function faixa(x0, x1, yb, yt, cor, inclinado) {
      var pts = [[x0, yb], [x1, yb]];
      var ya = Math.min(yt, inclinado ? topoAterro(x1, g.xbt, H, beta) : yt), yc = Math.min(yt, inclinado ? topoAterro(x0, g.xbt, H, beta) : yt);
      pts.push([x1, ya]);
      if (inclinado && x0 < g.xbt && x1 > g.xbt && H < yt) pts.push([g.xbt, H]);
      pts.push([x0, yc]);
      if (ya - yb > 1e-6 || yc - yb > 1e-6) solidos.push({ tipo: "perfil", pontos: pts.map(cm), z0: z0, z1: 0, grupo: "solo", cor: cor, opacidade: 0.6 });
    }
    cs.forEach(function (s, k) {
      var yt = s.topo, yb = k + 1 < cs.length ? cs[k + 1].topo : fundo, cor = COR_SOLO[s.i % COR_SOLO.length];
      yt = yt === Infinity ? 1e3 : yt;
      /* de trás do calcanhar, do fundo até o terreno; e sobre o talão (as partes de solo da geometria) */
      faixa(B, xFim, Math.max(fundo, yb), yt, cor, true);
      if (yb < 0) faixa(xFrente, B, Math.max(fundo, yb), Math.min(0, yt), cor, false);
    });
    var corAterro = COR_SOLO[(cs.length ? cs[0].i : 0) % COR_SOLO.length];
    g.partes.forEach(function (p) { if (p.tipo === "solo" && MU().areaCentro(p.poly).a > 1e-4) solidos.push({ tipo: "perfil", pontos: p.poly.map(cm), z0: z0, z1: 0, grupo: "solo", cor: corAterro, opacidade: 0.6 }); });
    var Dp = num(e.D, 0);
    if (Dp > 0) solidos.push({ tipo: "perfil", pontos: [[xFrente * 100, 0], [0, 0], [0, Dp * 100], [xFrente * 100, Dp * 100]], z0: z0, z1: 0, grupo: "solo", cor: corAterro, opacidade: 0.6 });
    if (ctx.nivelAgua != null && ctx.nivelAgua > 0) solidos.push({ tipo: "perfil", pontos: [[B * 100, 0], [xFim * 100, 0], [xFim * 100, ctx.nivelAgua * 100], [B * 100, ctx.nivelAgua * 100]], z0: z0 + 1, z1: -1, grupo: "solo", cor: "#2e7dd1", opacidade: 0.35 });

    /* diagrama do empuxo sobre o plano do calcanhar (ou o tardoz, em Coulomb): largura proporcional à pressão */
    var emp = v.empuxo, dg = emp.diagrama, Hv = emp.H, pmax = 0, i;
    var tot = dg.map(function (p) { return { y: Hv - p.z, p: Math.max(0, p.sEf) + p.u }; });
    for (i = 0; i < tot.length; i++) pmax = Math.max(pmax, tot[i].p);
    if (pmax > 0) {
      var larg = Math.min(1.2, 0.35 * H + 0.3), pts = [[B, tot[tot.length - 1].y]];
      tot.slice().reverse().forEach(function (p) { pts.push([B + larg * p.p / pmax, p.y]); });
      pts.push([B, tot[0].y]);
      solidos.push({ tipo: "perfil", pontos: pts.map(cm), z0: 1, z1: 5, grupo: "pressao", cor: "#d9534f", opacidade: 0.55 });
    }
    var cargas = [], yTopo = function (x) { return topoAterro(x, g.xbt, H, beta); };
    if ((ctx.q || 0) > 0) for (i = 0; i < 3; i++) { var x = B + (xFim - B) * (i + 0.5) / 3; cargas.push({ x: x * 100, y: yTopo(x) * 100, z: 0, texto: i === 1 ? "q = " + fmt(ctx.q, 1) + " kPa" : "" }); }
    var rotulos = [{ x: (B + 0.9) * 100, y: (v.forcas.yE) * 100, z: 40, texto: "Ea = " + fmt(v.forcas.Eh + v.forcas.Ew, 1) + " kN/m" }];
    var barras = barrasCena(e, D, z0, z1);
    var bs = v.base, pressao = null;
    if (bs.resultanteDentro && fin(bs.sigMax) && bs.sigMax > 0) {
      var nx = 24, nz = 2, vals = [], k, j;
      for (j = 0; j <= nz; j++) for (k = 0; k <= nx; k++) {
        var xx = B * k / nx, s;
        if (bs.nucleo) s = bs.sigPe + (bs.sigCalcanhar - bs.sigPe) * xx / B;
        else if (bs.e > 0) s = xx < 3 * bs.x ? bs.sigPe * (1 - xx / (3 * bs.x)) : 0;
        else s = B - xx < 3 * (B - bs.x) ? bs.sigCalcanhar * (1 - (B - xx) / (3 * (B - bs.x))) : 0;
        vals.push(Math.max(0, s));
      }
      pressao = { p: { A: B, B: L, nx: nx, nz: nz, vals: vals, x0: B / 2 }, sigmaRef: bs.sigAdm || bs.sigMax, y: 0 };
    }
    return espelhar({ solidos: solidos, barras: barras, cargas: cargas, rotulos: rotulos, pressao: pressao, alturaPeca: H * 100 });
  }
  /* a câmera do visor olha de +x: com o aterro à esquerda ela vê a FACE do muro e o corte do terreno, não as costas do solo */
  function espelhar(c) {
    c.solidos.forEach(function (s) { s.pontos = s.pontos.map(function (p) { return [-p[0], p[1]]; }); });
    c.barras.forEach(function (b) { b.pontos = b.pontos.map(function (p) { return [-p[0], p[1], p[2]]; }); });
    c.cargas.concat(c.rotulos).forEach(function (p) { p.x = -p.x; });
    if (c.pressao) { var P = c.pressao.p, v = [], j; for (j = 0; j <= P.nz; j++) v = v.concat(P.vals.slice(j * (P.nx + 1), (j + 1) * (P.nx + 1)).reverse()); P.vals = v; P.x0 = -P.x0; }
    return c;
  }
  function barrasCena(e, D, z0, z1) {
    var A = D.armadura; if (!A || !A.dist || !D.posicoes.length) return [];
    var cob = A.cob, H = num(e.H, 0) * 100, B = num(e.B, 0) * 100, tb = num(e.tb, 0) * 100, tsb = num(e.tsb, 0) * 100, ts = num(e.ts, 0) * 100, bp = num(e.bp, 0) * 100;
    var xs = bp + tsb, out = [];
    function zs(s) { var l = [], z; for (z = z0 + cob; z <= z1 - cob + 1e-6; z += s) l.push(z); return l; }
    /* fuste: face de trás vertical em x = xs; face da frente inclinada de (bp, tb) a (xs − ts, H) */
    var xFrente = function (y) { return bp + (xs - ts - bp) * (y - tb) / (H - tb); };
    zs(A.fuste.barra.s).forEach(function (z) { out.push({ pontos: [[xs - cob - A.gancho, cob + 2, z], [xs - cob, cob + 2, z], [xs - cob, H - cob, z]], phi: A.fuste.barra.phi }); });
    zs(A.dist.fuste.s).forEach(function (z) { out.push({ pontos: [[xFrente(tb) + cob, cob + 2, z], [xFrente(tb) + cob, tb, z], [xFrente(H - cob) + cob, H - cob, z]], phi: A.dist.fuste.phi }); });
    var y; for (y = tb + cob; y <= H - cob + 1e-6; y += A.dist.fuste.s) { out.push({ pontos: [[xs - cob - 1, y, z0 + cob], [xs - cob - 1, y, z1 - cob]], phi: A.dist.fuste.phi }); out.push({ pontos: [[xFrente(y) + cob + 1, y, z0 + cob], [xFrente(y) + cob + 1, y, z1 - cob]], phi: A.dist.fuste.phi }); }
    zs(A.baixo.barra.s).forEach(function (z) { out.push({ pontos: [[cob, tb - cob, z], [cob, cob, z], [B - cob, cob, z], [B - cob, tb - cob, z]], phi: A.baixo.barra.phi }); });
    zs(A.cima.barra.s).forEach(function (z) { out.push({ pontos: [[cob + 2, cob + 2, z + 2], [cob + 2, tb - cob, z + 2], [B - cob - 2, tb - cob, z + 2], [B - cob - 2, cob + 2, z + 2]], phi: A.cima.barra.phi }); });
    var x; for (x = cob + 2; x <= B - cob - 2 + 1e-6; x += A.dist.sapata.s) { out.push({ pontos: [[x, cob + 1.5, z0 + cob], [x, cob + 1.5, z1 - cob]], phi: A.dist.sapata.phi }); out.push({ pontos: [[x, tb - cob - 1.5, z0 + cob], [x, tb - cob - 1.5, z1 - cob]], phi: A.dist.sapata.phi }); }
    return out;
  }

  /* ------------------------------------------------------------ desenhos 2D */
  function svgSecao(res) {
    var D = res.detalhe, e = res.entrada, g = D.geometria, v = D.ver, ctx = D.ctx, H = g.H, B = g.B, beta = ctx.beta || 0;
    var x0 = -Math.max(0.8, 0.3 * H), x1 = B + Math.max(2.2, 0.9 * H), y0 = -Math.max(0.6, 0.25 * H), y1 = Math.max(g.Hv, topoAterro(x1, g.xbt, H, beta)) + 0.6;
    var W = 640, k = W / (x1 - x0), Hpx = (y1 - y0) * k;
    var X = function (x) { return ((x - x0) * k).toFixed(1); }, Y = function (y) { return ((y1 - y) * k).toFixed(1); };
    var P = function (pts) { return pts.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" "); };
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + Hpx.toFixed(0) + '" width="' + W + '" height="' + Hpx.toFixed(0) + '" font-family="system-ui,sans-serif" font-size="12"><rect width="100%" height="100%" fill="#fff"/>';
    var cs = arr(ctx.camadas).map(function (c, i) { return { i: i, topo: i ? num(c.topo, 0) : Infinity }; }).sort(function (a, b) { return b.topo - a.topo; });
    cs.forEach(function (c, i) {
      var yt = c.topo === Infinity ? y1 : c.topo, yb = i + 1 < cs.length ? cs[i + 1].topo : y0;
      var clip = function (x) { return Math.min(yt, topoAterro(x, g.xbt, H, beta)); };
      var pol = [[B, Math.max(y0, yb)], [x1, Math.max(y0, yb)], [x1, clip(x1)], [B, clip(B)]];
      s += '<polygon points="' + P(pol) + '" fill="' + COR_SOLO[c.i % COR_SOLO.length] + '" fill-opacity="0.35" stroke="none"/>';
      if (yb < 0) s += '<polygon points="' + P([[x0, Math.max(y0, yb)], [B, Math.max(y0, yb)], [B, Math.min(0, yt)], [x0, Math.min(0, yt)]]) + '" fill="' + COR_SOLO[c.i % COR_SOLO.length] + '" fill-opacity="0.35"/>';
      if (i + 1 < cs.length && yb > y0) s += '<line x1="' + X(B) + '" x2="' + X(x1) + '" y1="' + Y(yb) + '" y2="' + Y(yb) + '" stroke="#8a6a4e" stroke-dasharray="6 4"/>';
    });
    g.partes.forEach(function (p) { s += '<polygon points="' + P(p.poly) + '" fill="' + (p.tipo === "muro" ? "#b9bec4" : COR_SOLO[(cs.length ? cs[0].i : 0) % 8]) + '"' + (p.tipo === "muro" ? "" : ' fill-opacity="0.35"') + ' stroke="#2b3138" stroke-width="' + (p.tipo === "muro" ? 1.4 : 0.5) + '"/>'; });
    var Dp = num(e.D, 0); if (Dp > 0) s += '<polygon points="' + P([[x0, 0], [0, 0], [0, Dp], [x0, Dp]]) + '" fill="' + COR_SOLO[0] + '" fill-opacity="0.4"/>';
    s += '<polyline points="' + P([[B, topoAterro(B, g.xbt, H, beta)], [x1, topoAterro(x1, g.xbt, H, beta)]]) + '" fill="none" stroke="#5a3f2a" stroke-width="1.5"/>';
    if (ctx.nivelAgua != null && ctx.nivelAgua > 0) s += '<line x1="' + X(B) + '" x2="' + X(x1) + '" y1="' + Y(ctx.nivelAgua) + '" y2="' + Y(ctx.nivelAgua) + '" stroke="#2e7dd1" stroke-width="1.5"/><text x="' + X(x1 - 0.05) + '" y="' + (Number(Y(ctx.nivelAgua)) - 4) + '" text-anchor="end" fill="#1b5fa8">nível d\'água</text>';
    var emp = v.empuxo, Hv = emp.H, pmax = 0, tot = emp.diagrama.map(function (p) { return { y: Hv - p.z, p: Math.max(0, p.sEf) + p.u }; });
    tot.forEach(function (p) { pmax = Math.max(pmax, p.p); });
    if (pmax > 0) {
      var w = Math.max(0.6, 0.45 * (x1 - B)), pts = [[B, tot[0].y]].concat(tot.map(function (p) { return [B + w * p.p / pmax, p.y]; })).concat([[B, tot[tot.length - 1].y]]);
      s += '<polygon points="' + P(pts) + '" fill="#d9534f" fill-opacity="0.18" stroke="#c0392b"/>';
      s += '<text x="' + X(B + w) + '" y="' + (Number(Y(0)) - 4) + '" text-anchor="end" fill="#a3201a">' + fmt(pmax, 1) + " kPa</text>";
    }
    var yE = v.forcas.yE, xe = B + Math.max(0.9, 0.5 * (x1 - B));
    s += '<line x1="' + X(xe) + '" x2="' + X(B + 0.06) + '" y1="' + Y(yE) + '" y2="' + Y(yE) + '" stroke="#a3201a" stroke-width="2"/><polygon points="' + P([[B, yE], [B + 0.14, yE + 0.06], [B + 0.14, yE - 0.06]]) + '" fill="#a3201a"/><text x="' + X(xe) + '" y="' + (Number(Y(yE)) - 5) + '" text-anchor="end" fill="#a3201a">Ea = ' + fmt(v.forcas.Eh + v.forcas.Ew, 1) + " kN/m</text>";
    if ((ctx.q || 0) > 0) s += '<text x="' + X((B + x1) / 2) + '" y="' + (Number(Y(topoAterro((B + x1) / 2, g.xbt, H, beta))) - 6) + '" text-anchor="middle" fill="#333">q = ' + fmt(ctx.q, 1) + " kPa</text>";
    s += '<text x="' + X(B / 2) + '" y="' + (Number(Y(0)) + 16) + '" text-anchor="middle">B = ' + fmt(B, 2) + " m</text>";
    s += '<text x="' + (Number(X(0)) - 8) + '" y="' + Y(H / 2) + '" text-anchor="middle" transform="rotate(-90 ' + (Number(X(0)) - 8) + " " + Y(H / 2) + ')">H = ' + fmt(H, 2) + " m</text>";
    return s + "</svg>";
  }
  function svgBase(res) {
    var D = res.detalhe, bs = D.ver.base, B = D.geometria.B;
    if (!bs.resultanteDentro || !fin(bs.sigMax)) return null;
    var W = 520, k = (W - 80) / B, hb = 110, m = Math.max(bs.sigMax, bs.sigAdm || 0);
    var x = function (v) { return (40 + v * k).toFixed(1); }, y = function (v) { return (30 + hb * v / m).toFixed(1); };
    var pts;
    if (bs.nucleo) pts = [[0, bs.sigPe], [B, bs.sigCalcanhar]];
    else if (bs.e > 0) pts = [[0, bs.sigPe], [3 * bs.x, 0]];
    else pts = [[B - 3 * (B - bs.x), 0], [B, bs.sigCalcanhar]];
    var pol = [[pts[0][0], 0]].concat(pts).concat([[pts[pts.length - 1][0], 0]]);
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' 170" width="' + W + '" height="170" font-family="system-ui,sans-serif" font-size="12"><rect width="100%" height="100%" fill="#fff"/><line x1="' + x(0) + '" x2="' + x(B) + '" y1="30" y2="30" stroke="#2b3138" stroke-width="3"/>';
    s += '<polygon points="' + pol.map(function (p) { return x(p[0]) + "," + y(p[1]); }).join(" ") + '" fill="#e67e22" fill-opacity="0.3" stroke="#c0660f"/>';
    if (bs.sigAdm) s += '<line x1="' + x(0) + '" x2="' + x(B) + '" y1="' + y(bs.sigAdm) + '" y2="' + y(bs.sigAdm) + '" stroke="#d93025" stroke-dasharray="5 4"/><text x="' + x(B) + '" y="' + (Number(y(bs.sigAdm)) + 14) + '" text-anchor="end" fill="#a3201a">σadm ' + fmt(bs.sigAdm, 0) + " kPa</text>";
    s += '<text x="' + x(0) + '" y="20">pé ' + fmt(bs.sigPe, 0) + ' kPa</text><text x="' + x(B) + '" y="20" text-anchor="end">calcanhar ' + fmt(bs.sigCalcanhar, 0) + " kPa</text>";
    return s + "</svg>";
  }
  function svgArmadura(res) {
    var D = res.detalhe, e = res.entrada, A = D.armadura; if (!A || !D.posicoes.length) return null;
    var H = num(e.H, 0) * 100, B = num(e.B, 0) * 100, tb = num(e.tb, 0) * 100, tsb = num(e.tsb, 0) * 100, ts = num(e.ts, 0) * 100, bp = num(e.bp, 0) * 100, c = A.cob, xs = bp + tsb;
    var mg = 120, W = 560, k = Math.min((W - 2 * mg) / B, 460 / H), Hpx = H * k + 60;
    var X = function (v) { return (mg + v * k).toFixed(1); }, Y = function (v) { return (30 + (H - v) * k).toFixed(1); };
    var P = function (p) { return p.map(function (q) { return X(q[0]) + "," + Y(q[1]); }).join(" "); };
    var lbl = function (x, y, t, anc) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anc || "start") + '">' + t + "</text>"; };
    var br = function (p, n) { return "N" + n + " Ø" + fmt(p.phi, p.phi % 1 ? 1 : 0) + " c/" + fmt(p.s, p.s % 1 ? 1 : 0); };
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + Hpx.toFixed(0) + '" width="' + W + '" height="' + Hpx.toFixed(0) + '" font-family="system-ui,sans-serif" font-size="11.5"><rect width="100%" height="100%" fill="#fff"/>';
    s += '<polygon points="' + P([[0, 0], [B, 0], [B, tb], [xs, tb], [xs, H], [xs - ts, H], [bp, tb], [0, tb]]) + '" fill="#e9ebee" stroke="#2b3138"/>';
    s += '<polyline points="' + P([[xs - c - A.gancho, c + 2], [xs - c, c + 2], [xs - c, H - c]]) + '" fill="none" stroke="#c0392b" stroke-width="2"/>';
    s += '<polyline points="' + P([[bp + c, c + 2], [bp + c, tb], [xs - ts + c, H - c]]) + '" fill="none" stroke="#1b4f8a" stroke-width="1.4"/>';
    s += '<polyline points="' + P([[c, tb - c], [c, c], [B - c, c], [B - c, tb - c]]) + '" fill="none" stroke="#8e44ad" stroke-width="2"/>';
    s += '<polyline points="' + P([[c + 2, c + 2], [c + 2, tb - c], [B - c - 2, tb - c], [B - c - 2, c + 2]]) + '" fill="none" stroke="#16803c" stroke-width="2"/>';
    s += lbl(Number(X(xs)) + 8, Y(H * 0.62), br(A.fuste.barra, 1)) + lbl(Number(X(xs - ts)) - 8, Y(H * 0.82), br(A.dist.fuste, 2), "end");
    s += lbl(Number(X(B)) + 8, Y(tb), br(A.cima.barra, 6)) + lbl(Number(X(B)) + 8, Number(Y(0)) - 1, br(A.baixo.barra, 5));
    s += lbl(Number(X(xs)) + 8, Y(H * 0.45), "horizontais N3/N4 Ø" + fmt(A.dist.fuste.phi, A.dist.fuste.phi % 1 ? 1 : 0) + " c/" + fmt(A.dist.fuste.s, A.dist.fuste.s % 1 ? 1 : 0));
    s += lbl(Number(X(0)) - 8, Y(tb / 2), "N7 Ø" + fmt(A.dist.sapata.phi, A.dist.sapata.phi % 1 ? 1 : 0) + " c/" + fmt(A.dist.sapata.s, A.dist.sapata.s % 1 ? 1 : 0), "end");
    return s + "</svg>";
  }
  function figuras(res) {
    var l = [{ titulo: "Seção com o empuxo", svg: svgSecao(res) }], b = svgBase(res), a = svgArmadura(res);
    if (b) l.push({ titulo: "Pressão na base (comprimento da base)", svg: b });
    if (a) l.push({ titulo: "Armadura (corte)", svg: a });
    return l;
  }

  var ContMuro = { calcular: calcular, cena: cena, figuras: figuras, entradaDaOp: entradaDaOp, muroDe: muroDe, ctxDe: ctxDe, armadura: armadura, posicoes: posicoes, escolher: escolher, NOME: NOME };
  global.ContMuro = ContMuro;
  if (typeof module !== "undefined" && module.exports) module.exports = ContMuro;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
